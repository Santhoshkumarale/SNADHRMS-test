import { getStoryblokApi, useStoryblokState } from '@storyblok/react'
import { useEffect, useState } from 'react'
import type { ISbStoryData, SbBlokData } from '@storyblok/react'
import { DEFAULT_LANGUAGE } from '../i18n/language'
import type { PageStatus, SiteSettings, StoryblokAsset } from '../types/storyblok'
import { getDemoBlogPosts, getDemoStory } from './demoContent'

const DEMO_SITE: SiteSettings = {
  name: 'Northline',
  tagline:
    'A simple company website powered by React and Storyblok. Content lives in the CMS. Components live in the frontend.',
  description: 'Northline is a simple company website built with React, Vite, and Storyblok CMS.',
  languageCodes: ['es', 'de'],
  story: null,
  header: null,
  headerStory: null,
  footer: null,
  footerStory: null,
  linkGroupStory: null,
}

type StoryQuery = {
  version: 'draft' | 'published'
  resolve_links: 'url'
  language?: string
  fallback_lang?: string
  starts_with?: string
  is_startpage?: boolean
  sort_by?: string
}

export class CmsError extends Error {
  status: number

  constructor(message: string, status = 500) {
    super(message)
    this.name = 'CmsError'
    this.status = status
  }
}

export function hasStoryblokToken(): boolean {
  return Boolean(import.meta.env.VITE_STORYBLOK_ACCESS_TOKEN)
}

export function getStoryVersion(): 'draft' | 'published' {
  if (typeof window !== 'undefined' && window.location.search.includes('_storyblok')) {
    return 'draft'
  }

  return import.meta.env.DEV ? 'draft' : 'published'
}

export function storyQuery(language = DEFAULT_LANGUAGE): StoryQuery {
  const query: StoryQuery = {
    version: getStoryVersion(),
    resolve_links: 'url',
  }

  if (language) {
    query.language = language
    query.fallback_lang = 'default'
  }

  return query
}

export async function loadSpaceLanguages(): Promise<string[]> {
  if (!hasStoryblokToken()) {
    return DEMO_SITE.languageCodes
  }

  try {
    const api = requireApi()
    const { data } = await api.get('cdn/spaces/me', {
      version: getStoryVersion(),
    })
    const codes = data?.space?.language_codes
    if (!Array.isArray(codes)) return []
    return codes
      .map((code: unknown) => String(code).trim().toLowerCase())
      .filter(Boolean)
  } catch (error) {
    console.error('Unable to load Storyblok languages', error)
    return []
  }
}

export function getAssetUrl(asset?: StoryblokAsset | string): string {
  if (!asset) return ''
  if (typeof asset === 'string') return asset
  const filename = asset.filename ?? ''
  if (!filename.trim()) return ''
  if (filename.startsWith('//')) return `https:${filename}`
  return filename
}

export function getAssetAlt(asset?: StoryblokAsset | string, fallback = ''): string {
  if (!asset) return fallback
  if (typeof asset === 'string') return fallback
  return asset.alt || asset.title || asset.name || fallback
}

function normalizeKey(key: string): string {
  return key.toLowerCase().replace(/[\s_]/g, '')
}

export function cmsValue(blok: Record<string, unknown>, ...names: string[]): unknown {
  const entries = Object.entries(blok)
  for (const name of names) {
    const wanted = normalizeKey(name)
    const match = entries.find(([key]) => normalizeKey(key) === wanted)
    if (!match) continue
    const value = match[1]
    if (typeof value === 'string' && !value.trim()) continue
    if (value == null || value === '') continue
    return value
  }
  return undefined
}

export function cmsText(blok: Record<string, unknown>, ...names: string[]): string {
  const value = cmsValue(blok, ...names)
  return typeof value === 'string' ? value.trim() : ''
}

export function cmsBlocks(blok: Record<string, unknown>, ...names: string[]): SbBlokData[] {
  const value = cmsValue(blok, ...names)
  if (!Array.isArray(value)) return []
  return value.filter((item) => item && typeof item === 'object') as SbBlokData[]
}

export function cmsHref(value: unknown): string {
  if (typeof value === 'string' && value.trim()) return value.trim()
  if (!value || typeof value !== 'object') return ''

  const record = value as Record<string, unknown>
  if (typeof record.url === 'string' && record.url.trim()) return record.url.trim()

  const cached = typeof record.cached_url === 'string' ? record.cached_url.trim() : ''
  if (!cached) return ''
  if (/^https?:\/\//.test(cached) || cached.startsWith('mailto:') || cached.startsWith('#')) {
    return cached
  }

  const slug = cached.replace(/^\/+|\/+$/g, '')
  if (!slug || slug === 'home') return '/'
  return `/${slug}`
}

export function formatDate(value?: string, language = DEFAULT_LANGUAGE): string {
  if (!value) return ''
  const parsed = new Date(value.replace(' ', 'T'))
  if (Number.isNaN(parsed.getTime())) return value
  const locale = language || 'en'
  return parsed.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function getHttpStatus(error: unknown): number {
  if (error instanceof CmsError) return error.status
  if (typeof error === 'object' && error) {
    const record = error as { status?: number; response?: { status?: number } }
    if (typeof record.status === 'number') return record.status
    if (typeof record.response?.status === 'number') return record.response.status
  }
  return 500
}

export function statusFromError(error: unknown): Exclude<PageStatus, 'loading' | 'ready'> {
  return getHttpStatus(error) === 404 ? 'notfound' : 'error'
}

function requireApi() {
  const api = getStoryblokApi()
  if (!api) {
    throw new CmsError('Storyblok API is not available.', 500)
  }
  return api
}

function pickString(content: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = content[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return ''
}

function componentKey(content: Record<string, unknown> | undefined): string {
  return String(content?.component ?? '')
    .toLowerCase()
    .replace(/[\s_]/g, '')
}

function isHeaderComponent(content: Record<string, unknown> | undefined): boolean {
  return componentKey(content) === 'header'
}

function isFooterComponent(content: Record<string, unknown> | undefined): boolean {
  return componentKey(content) === 'footer'
}

function hasFooterFields(content: Record<string, unknown>): boolean {
  return Boolean(
    cmsValue(content, 'logo') ||
      cmsValue(content, 'link_groups') ||
      cmsText(content, 'contact') ||
      cmsText(content, 'copyright') ||
      cmsText(content, 'description'),
  )
}

function nestedObject(content: Record<string, unknown>, ...names: string[]): Record<string, unknown> | null {
  const nested = cmsValue(content, ...names)
  if (Array.isArray(nested)) {
    const match = nested.find((item) => item && typeof item === 'object') as Record<string, unknown> | undefined
    return match ?? null
  }
  if (nested && typeof nested === 'object') {
    return nested as Record<string, unknown>
  }
  return null
}

function replaceBlocks(blok: SbBlokData, fieldNames: string[], next: SbBlokData[]): SbBlokData {
  const content = { ...(blok as Record<string, unknown>) }
  const wanted = fieldNames.map((name) => name.toLowerCase().replace(/[\s_]/g, ''))
  for (const key of Object.keys(content)) {
    if (wanted.includes(key.toLowerCase().replace(/[\s_]/g, ''))) {
      delete content[key]
    }
  }
  content[fieldNames[0]] = next
  return content as SbBlokData
}

function rootLinkGroup(content: Record<string, unknown>): SbBlokData | null {
  const links = cmsBlocks(content, 'links')
  const title = cmsText(content, 'title') || (links.length ? cmsText(content, 'label') : '')
  if (!title && links.length === 0) return null

  return {
    _uid: `${String(content._uid || 'group')}-root-group`,
    component: 'link_group',
    title,
    links,
  } as SbBlokData
}

export function extraLinkGroups(story: ISbStoryData | null): SbBlokData[] {
  if (!story?.content) return []
  const content = story.content as Record<string, unknown>
  if (isFooterComponent(content) || isHeaderComponent(content)) return []
  const group = rootLinkGroup(content)
  return group ? [group] : []
}

export function footerFromStory(story: ISbStoryData | null, extraGroups: SbBlokData[] = []): SbBlokData | null {
  if (!story?.content) {
    return extraGroups.length ? mergeFooterGroups({ component: 'footer', _uid: 'footer' } as SbBlokData, extraGroups) : null
  }

  const content = story.content as Record<string, unknown>
  let footer: SbBlokData | null = null

  if (isFooterComponent(content) || hasFooterFields(content)) {
    footer = story.content as SbBlokData
  } else {
    const nested = nestedObject(content, 'footer')
    if (nested && (isFooterComponent(nested) || hasFooterFields(nested))) {
      footer = nested as SbBlokData
    } else if (Array.isArray(content.body)) {
      const fromBody = content.body.find(
        (item) => item && typeof item === 'object' && isFooterComponent(item as Record<string, unknown>),
      )
      footer = (fromBody as SbBlokData | undefined) ?? null
    }
  }

  const extras = [...extraGroups]
  if (footer) {
    const nestedGroups = cmsBlocks(footer as Record<string, unknown>, 'link_groups')
    const rootGroup = rootLinkGroup(footer as Record<string, unknown>)
    if (rootGroup && nestedGroups.length > 0) {
      extras.unshift(rootGroup)
    }
  }

  if (!footer && extras.length === 0) return null
  return mergeFooterGroups(footer ?? ({ component: 'footer', _uid: 'footer' } as SbBlokData), extras)
}

function mergeFooterGroups(footer: SbBlokData, extraGroups: SbBlokData[]): SbBlokData {
  if (extraGroups.length === 0) return footer

  const existing = cmsBlocks(footer as Record<string, unknown>, 'link_groups')
  const usedTitles = new Set(
    existing.map((group) => cmsText(group as Record<string, unknown>, 'title', 'label').toLowerCase()).filter(Boolean),
  )
  const usedIds = new Set(existing.map((group) => group._uid).filter(Boolean))
  const extras = extraGroups.filter((group) => {
    if (usedIds.has(group._uid)) return false
    const title = cmsText(group as Record<string, unknown>, 'title', 'label').toLowerCase()
    if (title && usedTitles.has(title)) return false
    return true
  })

  if (extras.length === 0) return footer
  return replaceBlocks(footer, ['link_groups', 'LinkGroups'], [...existing, ...extras])
}

function attachFooter(
  settings: SiteSettings,
  footerStory?: ISbStoryData | null,
  linkGroupStory?: ISbStoryData | null,
): SiteSettings {
  return {
    ...settings,
    footer: footerFromStory(footerStory ?? null, extraLinkGroups(linkGroupStory ?? null)),
    footerStory: footerStory ?? null,
    linkGroupStory: linkGroupStory ?? null,
  }
}

export function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim())
}

export function headerFromStory(story: ISbStoryData | null): SbBlokData | null {
  if (!story?.content) return null
  const content = story.content as Record<string, unknown>
  if (isHeaderComponent(content)) return story.content as SbBlokData

  const nested = cmsValue(content, 'header')
  if (Array.isArray(nested)) {
    const match =
      nested.find(
        (item) => item && typeof item === 'object' && isHeaderComponent(item as Record<string, unknown>),
      ) ?? nested.find((item) => item && typeof item === 'object')
    return (match as SbBlokData | undefined) ?? null
  }
  if (nested && typeof nested === 'object' && isHeaderComponent(nested as Record<string, unknown>)) {
    return nested as SbBlokData
  }

  const body = content.body
  if (Array.isArray(body)) {
    const fromBody = body.find(
      (item) => item && typeof item === 'object' && isHeaderComponent(item as Record<string, unknown>),
    )
    if (fromBody) return fromBody as SbBlokData
  }

  return null
}

function headerDisplayName(header: Record<string, unknown>, fallback: string): string {
  const raw = cmsText(
    header,
    'site_name',
    'siteName',
    'website_name',
    'websiteName',
    'title',
    'name',
  )
  if (!raw || isHttpUrl(raw)) return fallback
  return raw
}

function settingsFromStory(story: ISbStoryData, spaceName: string, headerStory?: ISbStoryData | null): SiteSettings {
  const content = (story.content ?? {}) as Record<string, unknown>
  const header = headerFromStory(headerStory ?? null) ?? headerFromStory(story)
  const headerContent = (header ?? {}) as Record<string, unknown>
  const name =
    headerDisplayName(headerContent, '') ||
    pickString(content, ['site_name', 'siteName', 'title']) ||
    spaceName
  const tagline = pickString(content, ['tagline', 'footer_text', 'footerText', 'description'])
  const description =
    pickString(content, ['seo_description', 'seoDescription', 'meta_description', 'description']) ||
    (name ? `${name} website.` : '')
  const logo =
    (cmsValue(headerContent, 'logo', 'image') as StoryblokAsset | string | undefined) ||
    (content.logo as StoryblokAsset | string | undefined)

  return {
    name,
    tagline:
      tagline || `${name} helps organizations manage employees, leave, and everyday HR operations.`,
    description,
    logo,
    languageCodes: [],
    story,
    header,
    headerStory: headerStory ?? (isHeaderComponent(content) ? story : null),
    footer: null,
    footerStory: null,
    linkGroupStory: null,
  }
}

async function getOptionalStory(slug: string, language = DEFAULT_LANGUAGE): Promise<ISbStoryData | null> {
  try {
    const api = requireApi()
    const { data } = await api.get(`cdn/stories/${slug}`, storyQuery(language))
    return data.story ?? null
  } catch {
    return null
  }
}

export async function getSiteSettings(language = DEFAULT_LANGUAGE): Promise<SiteSettings> {
  if (!hasStoryblokToken()) {
    return DEMO_SITE
  }

  try {
    const api = requireApi()
    const [spaceResult, configStory, headerStory, footerStory, linkGroupStory] = await Promise.all([
      api.get('cdn/spaces/me', { version: getStoryVersion() }),
      getOptionalStory('config', language),
      getOptionalStory('header', language),
      getOptionalStory('footer', language),
      getOptionalStory('link_group', language),
    ])
    const spaceName = (spaceResult.data?.space?.name as string | undefined)?.trim() || 'Website'
    const languageCodes = Array.isArray(spaceResult.data?.space?.language_codes)
      ? spaceResult.data.space.language_codes
          .map((code: unknown) => String(code).trim().toLowerCase())
          .filter(Boolean)
      : []

    const withCodes = (settings: SiteSettings): SiteSettings => ({
      ...settings,
      languageCodes,
    })

    if (configStory) {
      return withCodes(attachFooter(settingsFromStory(configStory, spaceName, headerStory), footerStory, linkGroupStory))
    }

    if (headerStory) {
      return withCodes(attachFooter(settingsFromStory(headerStory, spaceName, headerStory), footerStory, linkGroupStory))
    }

    return withCodes(
      attachFooter(
        {
          name: spaceName,
          tagline: `${spaceName} helps organizations manage employees, leave, and everyday HR operations.`,
          description: `${spaceName} website.`,
          languageCodes,
          story: null,
          header: null,
          headerStory: null,
          footer: null,
          footerStory: null,
          linkGroupStory: null,
        },
        footerStory,
        linkGroupStory,
      ),
    )
  } catch (error) {
    console.error('Unable to load site settings from Storyblok space', error)
    throw new CmsError('Unable to load content.', getHttpStatus(error))
  }
}

export async function getStory(slug: string, language = DEFAULT_LANGUAGE): Promise<ISbStoryData> {
  const normalized = slug.replace(/^\/+|\/+$/g, '')

  if (!hasStoryblokToken()) {
    const demo = getDemoStory(normalized)
    if (!demo) throw new CmsError('Page not found.', 404)
    return demo
  }

  try {
    const api = requireApi()
    const { data } = await api.get(`cdn/stories/${normalized}`, storyQuery(language))
    return data.story
  } catch (error) {
    console.error(`Unable to load story "${normalized}"`, error)
    throw new CmsError('Unable to load content.', getHttpStatus(error))
  }
}

export async function getBlogPosts(language = DEFAULT_LANGUAGE): Promise<ISbStoryData[]> {
  if (!hasStoryblokToken()) {
    return getDemoBlogPosts()
  }

  try {
    const api = requireApi()
    const { data } = await api.get('cdn/stories', {
      ...storyQuery(language),
      starts_with: 'blog/',
      is_startpage: false,
      sort_by: 'content.publishedDate:desc',
    })
    return data.stories ?? []
  } catch (error) {
    console.error('Unable to load blog posts', error)
    throw new CmsError('Unable to load content.', getHttpStatus(error))
  }
}

export async function getBlogPost(slug: string, language = DEFAULT_LANGUAGE): Promise<ISbStoryData> {
  const cleaned = slug.replace(/^\/+|\/+$/g, '')
  try {
    return await getStory(`blog/${cleaned}`, language)
  } catch (error) {
    if (statusFromError(error) === 'notfound') {
      return getStory(cleaned, language)
    }
    throw error
  }
}

export function useSiteSettings(language = DEFAULT_LANGUAGE) {
  const [settings, setSettings] = useState<SiteSettings>({
    name: hasStoryblokToken() ? '' : DEMO_SITE.name,
    tagline: hasStoryblokToken() ? '' : DEMO_SITE.tagline,
    description: hasStoryblokToken() ? '' : DEMO_SITE.description,
    languageCodes: hasStoryblokToken() ? [] : DEMO_SITE.languageCodes,
    story: null,
    header: null,
    headerStory: null,
    footer: null,
    footerStory: null,
    linkGroupStory: null,
  })

  useEffect(() => {
    let cancelled = false

    getSiteSettings(language)
      .then((result) => {
        if (cancelled) return
        setSettings(result)
      })
      .catch((error: unknown) => {
        if (cancelled) return
        console.error('Unable to load site settings', error)
      })

    return () => {
      cancelled = true
    }
  }, [language])

  const liveStory = useStoryblokState(settings.story)
  const headerStory: ISbStoryData | null = settings.headerStory
  const liveHeader = useStoryblokState(headerStory)
  const liveFooter = useStoryblokState(settings.footerStory)
  const liveLinkGroup = useStoryblokState(settings.linkGroupStory)

  const withLiveFooter = (base: SiteSettings): SiteSettings =>
    attachFooter(base, liveFooter ?? settings.footerStory, liveLinkGroup ?? settings.linkGroupStory)

  if (liveStory?.content) {
    const next = settingsFromStory(liveStory, settings.name, liveHeader ?? settings.headerStory)
    next.languageCodes = settings.languageCodes
    if (liveHeader) {
      const header = headerFromStory(liveHeader)
      if (header) {
        next.header = header
        next.headerStory = liveHeader
        next.logo =
          (cmsValue(header as Record<string, unknown>, 'logo', 'image') as StoryblokAsset | string | undefined) ||
          next.logo
        next.name = headerDisplayName(header as Record<string, unknown>, next.name)
      }
    }
    return withLiveFooter(next)
  }

  if (liveHeader) {
    const header = headerFromStory(liveHeader)
    if (!header) return withLiveFooter(settings)
    return withLiveFooter({
      ...settings,
      header,
      headerStory: liveHeader,
      name: headerDisplayName(header as Record<string, unknown>, settings.name),
      logo:
        (cmsValue(header as Record<string, unknown>, 'logo', 'image') as StoryblokAsset | string | undefined) ||
        settings.logo,
    })
  }

  return withLiveFooter(settings)
}

export function useCmsStory(slug: string | undefined, language = DEFAULT_LANGUAGE) {
  const [story, setStory] = useState<ISbStoryData | null>(null)
  const [status, setStatus] = useState<PageStatus>('loading')

  useEffect(() => {
    if (!slug) {
      setStory(null)
      setStatus('notfound')
      return
    }

    let cancelled = false
    setStatus('loading')

    getStory(slug, language)
      .then((result) => {
        if (cancelled) return
        setStory(result)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setStory(null)
        setStatus(statusFromError(error))
      })

    return () => {
      cancelled = true
    }
  }, [slug, language])

  const liveStory = useStoryblokState(story)
  return { story: liveStory ?? story, status }
}

export function useBlogPosts(language = DEFAULT_LANGUAGE) {
  const [posts, setPosts] = useState<ISbStoryData[]>([])
  const [status, setStatus] = useState<PageStatus>('loading')

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    getBlogPosts(language)
      .then((result) => {
        if (cancelled) return
        setPosts(result)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setPosts([])
        setStatus(statusFromError(error))
      })

    return () => {
      cancelled = true
    }
  }, [language])

  return { posts, status }
}

export function useBlogPost(slug: string | undefined, language = DEFAULT_LANGUAGE) {
  const [story, setStory] = useState<ISbStoryData | null>(null)
  const [status, setStatus] = useState<PageStatus>('loading')

  useEffect(() => {
    if (!slug) {
      setStory(null)
      setStatus('notfound')
      return
    }

    let cancelled = false
    setStatus('loading')

    getBlogPost(slug, language)
      .then((result) => {
        if (cancelled) return
        setStory(result)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setStory(null)
        setStatus(statusFromError(error))
      })

    return () => {
      cancelled = true
    }
  }, [slug, language])

  const liveStory = useStoryblokState(story)
  return { story: liveStory ?? story, status }
}

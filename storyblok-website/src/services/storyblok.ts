import { getStoryblokApi, useStoryblokState } from '@storyblok/react'
import { useEffect, useState } from 'react'
import type { ISbStoryData, SbBlokData } from '@storyblok/react'
import type { PageStatus, SiteSettings, StoryblokAsset } from '../types/storyblok'
import { getDemoBlogPosts, getDemoStory } from './demoContent'

const DEMO_SITE: SiteSettings = {
  name: 'Northline',
  tagline:
    'A simple company website powered by React and Storyblok. Content lives in the CMS. Components live in the frontend.',
  description: 'Northline is a simple company website built with React, Vite, and Storyblok CMS.',
  story: null,
  header: null,
  headerStory: null,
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

export function getAssetUrl(asset?: StoryblokAsset | string): string {
  if (!asset) return ''
  if (typeof asset === 'string') return asset
  const filename = asset.filename ?? ''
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

export function formatDate(value?: string): string {
  if (!value) return ''
  const parsed = new Date(value.replace(' ', 'T'))
  if (Number.isNaN(parsed.getTime())) return value
  return parsed.toLocaleDateString('en-US', {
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

function isHeaderComponent(content: Record<string, unknown> | undefined): boolean {
  const name = String(content?.component ?? '')
    .toLowerCase()
    .replace(/[\s_]/g, '')
  return name === 'header'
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
    story,
    header,
    headerStory: headerStory ?? (isHeaderComponent(content) ? story : null),
  }
}

async function getOptionalStory(slug: string): Promise<ISbStoryData | null> {
  try {
    const api = requireApi()
    const { data } = await api.get(`cdn/stories/${slug}`, {
      version: getStoryVersion(),
      resolve_links: 'url',
    })
    return data.story ?? null
  } catch {
    return null
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!hasStoryblokToken()) {
    return DEMO_SITE
  }

  try {
    const api = requireApi()
    const [spaceResult, configStory, headerStory] = await Promise.all([
      api.get('cdn/spaces/me'),
      getOptionalStory('config'),
      getOptionalStory('header'),
    ])
    const spaceName = (spaceResult.data?.space?.name as string | undefined)?.trim() || 'Website'

    if (configStory) {
      return settingsFromStory(configStory, spaceName, headerStory)
    }

    if (headerStory) {
      return settingsFromStory(headerStory, spaceName, headerStory)
    }

    return {
      name: spaceName,
      tagline: `${spaceName} helps organizations manage employees, leave, and everyday HR operations.`,
      description: `${spaceName} website.`,
      story: null,
      header: null,
      headerStory: null,
    }
  } catch (error) {
    console.error('Unable to load site settings from Storyblok space', error)
    throw new CmsError('Unable to load content.', getHttpStatus(error))
  }
}

export async function getStory(slug: string): Promise<ISbStoryData> {
  const normalized = slug.replace(/^\/+|\/+$/g, '')

  if (!hasStoryblokToken()) {
    const demo = getDemoStory(normalized)
    if (!demo) throw new CmsError('Page not found.', 404)
    return demo
  }

  try {
    const api = requireApi()
    const { data } = await api.get(`cdn/stories/${normalized}`, {
      version: getStoryVersion(),
      resolve_links: 'url',
    })
    return data.story
  } catch (error) {
    console.error(`Unable to load story "${normalized}"`, error)
    throw new CmsError('Unable to load content.', getHttpStatus(error))
  }
}

export async function getBlogPosts(): Promise<ISbStoryData[]> {
  if (!hasStoryblokToken()) {
    return getDemoBlogPosts()
  }

  try {
    const api = requireApi()
    const { data } = await api.get('cdn/stories', {
      version: getStoryVersion(),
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

export async function getBlogPost(slug: string): Promise<ISbStoryData> {
  const cleaned = slug.replace(/^\/+|\/+$/g, '')
  try {
    return await getStory(`blog/${cleaned}`)
  } catch (error) {
    if (statusFromError(error) === 'notfound') {
      return getStory(cleaned)
    }
    throw error
  }
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>({
    name: hasStoryblokToken() ? '' : DEMO_SITE.name,
    tagline: hasStoryblokToken() ? '' : DEMO_SITE.tagline,
    description: hasStoryblokToken() ? '' : DEMO_SITE.description,
    story: null,
    header: null,
    headerStory: null,
  })

  useEffect(() => {
    let cancelled = false

    getSiteSettings()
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
  }, [])

  const liveStory = useStoryblokState(settings.story)
  const headerStory: ISbStoryData | null = settings.headerStory
  const liveHeader = useStoryblokState(headerStory)

  if (liveStory?.content) {
    const next = settingsFromStory(liveStory, settings.name, liveHeader ?? settings.headerStory)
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
    return next
  }

  if (liveHeader) {
    const header = headerFromStory(liveHeader)
    if (!header) return settings
    return {
      ...settings,
      header,
      headerStory: liveHeader,
      name: headerDisplayName(header as Record<string, unknown>, settings.name),
      logo:
        (cmsValue(header as Record<string, unknown>, 'logo', 'image') as StoryblokAsset | string | undefined) ||
        settings.logo,
    }
  }

  return settings
}

export function useCmsStory(slug: string | undefined) {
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

    getStory(slug)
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
  }, [slug])

  const liveStory = useStoryblokState(story)
  return { story: liveStory ?? story, status }
}

export function useBlogPosts() {
  const [posts, setPosts] = useState<ISbStoryData[]>([])
  const [status, setStatus] = useState<PageStatus>('loading')

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    getBlogPosts()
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
  }, [])

  return { posts, status }
}

export function useBlogPost(slug: string | undefined) {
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

    getBlogPost(slug)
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
  }, [slug])

  const liveStory = useStoryblokState(story)
  return { story: liveStory ?? story, status }
}

import { getStoryblokApi, useStoryblokState } from '@storyblok/react'
import { useEffect, useState } from 'react'
import type { ISbStoryData } from '@storyblok/react'
import type { PageStatus, StoryblokAsset } from '../types/storyblok'
import { getDemoBlogPosts, getDemoStory } from './demoContent'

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

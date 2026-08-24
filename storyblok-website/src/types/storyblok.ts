import type { ISbStoryData, SbBlokData } from '@storyblok/react'

export type PageStatus = 'loading' | 'ready' | 'error' | 'notfound'

export interface StoryblokAsset {
  id?: number
  alt?: string
  name?: string
  title?: string
  filename?: string
  copyright?: string
  fieldtype?: string
}

export interface PageBlok extends SbBlokData {
  component: 'page'
  body?: SbBlokData[]
}

export interface HeroBlok extends SbBlokData {
  component: 'hero'
  title?: string
  subtitle?: string
  description?: string
  image?: StoryblokAsset
  buttonText?: string
  buttonLink?: string
}

export interface ServiceBlok extends SbBlokData {
  component: 'service'
  title?: string
  description?: string
  image?: StoryblokAsset
  buttonText?: string
  buttonLink?: string
}

export interface ServicesGridBlok extends SbBlokData {
  component: 'services_grid'
  title?: string
  services?: ServiceBlok[]
}

export interface TeamMemberBlok extends SbBlokData {
  component: 'team_member'
  name?: string
  designation?: string
  image?: StoryblokAsset
  description?: string
}

export interface TeamGridBlok extends SbBlokData {
  component: 'team_grid'
  title?: string
  members?: TeamMemberBlok[]
}

export interface BlogPostBlok extends SbBlokData {
  component: 'blog_post'
  title?: string
  slug?: string
  featuredImage?: StoryblokAsset
  excerpt?: string
  author?: string
  publishedDate?: string
  content?: object | string
  category?: string
}

export interface CtaBlok extends SbBlokData {
  component: 'cta'
  title?: string
  description?: string
  buttonText?: string
  buttonLink?: string
}

export interface TextSectionBlok extends SbBlokData {
  component: 'text_section'
  title?: string
  description?: string
}

export interface FeatureBlok extends SbBlokData {
  component: 'feature'
  title?: string
  description?: string
}

export interface WhyChooseUsBlok extends SbBlokData {
  component: 'why_choose_us'
  title?: string
  items?: FeatureBlok[]
}

export type CmsStory = ISbStoryData

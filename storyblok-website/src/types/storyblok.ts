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
  heading?: string
  hero?: string
  subtitle?: string
  sub_heading?: string
  subHeading?: string
  description?: string
  image?: StoryblokAsset
  buttonText?: string
  button_text?: string
  buttonLink?: string | Record<string, unknown>
  button_link?: string | Record<string, unknown>
  link?: string | Record<string, unknown>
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

export interface TeaserBlok extends SbBlokData {
  component: 'teaser'
  headline?: string
}

export interface FeatureBlok extends SbBlokData {
  component: 'feature'
  name?: string
  title?: string
  description?: string
  image?: StoryblokAsset
  icon?: StoryblokAsset
}

export interface RichTextBlok extends SbBlokData {
  component: 'richtext' | 'rich_text'
  title?: string
  heading?: string
  content?: object | string
  text?: object | string
  body?: object | string
}

export interface ImageBlok extends SbBlokData {
  component: 'image'
  image?: StoryblokAsset
  asset?: StoryblokAsset
  caption?: string
  alt?: string
  title?: string
}

export interface WhyChooseUsBlok extends SbBlokData {
  component: 'why_choose_us'
  title?: string
  items?: FeatureBlok[]
}

export interface HeaderBlok extends SbBlokData {
  component: 'header'
  site_name?: string
  siteName?: string
  website_name?: string
  websiteName?: string
  title?: string
  name?: string
  logo?: StoryblokAsset
  image?: StoryblokAsset
  nav_items?: SbBlokData[]
  navItems?: SbBlokData[]
  links?: SbBlokData[]
  navigation?: SbBlokData[]
}

export interface FooterLinkBlok extends SbBlokData {
  component: 'footer_link' | 'Footer Link'
  label?: string
  link?: string | Record<string, unknown>
}

export interface LinkGroupBlok extends SbBlokData {
  component: 'link_group' | 'Title'
  title?: string
  label?: string
  links?: FooterLinkBlok[]
}

export interface FooterBlok extends SbBlokData {
  component: 'footer' | 'page'
  logo?: StoryblokAsset
  description?: string
  company_name?: string
  link_groups?: LinkGroupBlok[]
  contact?: string
  copyright?: string
}

export type CmsStory = ISbStoryData

export type SiteSettings = {
  name: string
  tagline: string
  description: string
  logo?: StoryblokAsset | string
  languageCodes: string[]
  story: ISbStoryData | null
  header: SbBlokData | null
  headerStory: ISbStoryData | null
  footer: SbBlokData | null
  footerStory: ISbStoryData | null
  linkGroupStory: ISbStoryData | null
}

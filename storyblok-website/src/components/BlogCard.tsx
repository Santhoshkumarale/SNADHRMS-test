import type { ISbStoryData } from '@storyblok/react'
import { formatDate, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { BlogPostBlok, StoryblokAsset } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  story: ISbStoryData
}

export default function BlogCard({ story }: Props) {
  const content = story.content as BlogPostBlok
  const slug = content.slug || story.slug
  const imageUrl = getAssetUrl(content.featuredImage as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.featuredImage as StoryblokAsset | undefined, content.title ?? 'Article')
  const date = formatDate(content.publishedDate || story.first_published_at || undefined)

  return (
    <article className="card blog-card">
      {imageUrl ? (
        <div className="card-media">
          <img src={imageUrl} alt={imageAlt} />
        </div>
      ) : null}
      <div className="card-body">
        {date ? <p className="meta">{date}</p> : null}
        {content.title ? <h3>{content.title}</h3> : null}
        {content.excerpt ? <p>{content.excerpt}</p> : null}
        <CmsLink href={`/blog/${slug}`} className="button button-secondary">
          Read More
        </CmsLink>
      </div>
    </article>
  )
}

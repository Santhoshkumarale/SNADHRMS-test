import { StoryblokRichText, storyblokEditable } from '@storyblok/react'
import type { SbBlokData, StoryblokRichTextInput } from '@storyblok/react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageProvider'
import { formatDate, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { BlogPostBlok, StoryblokAsset } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function BlogPost({ blok }: Props) {
  const { language, localize } = useLanguage()
  const content = blok as BlogPostBlok
  const imageUrl = getAssetUrl(content.featuredImage as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.featuredImage as StoryblokAsset | undefined, content.title ?? 'Article')
  const date = formatDate(content.publishedDate, language)
  const richText = content.content

  return (
    <article className="blog-details" {...storyblokEditable(blok)}>
      <div className="container narrow">
        <Link to={localize('/blog')} className="text-link back-link">
          All articles
        </Link>
        {content.category ? <p className="eyebrow">{content.category}</p> : null}
        {content.title ? <h1>{content.title}</h1> : null}
        <p className="meta">
          {content.author ? <span>{content.author}</span> : null}
          {content.author && date ? <span aria-hidden="true"> · </span> : null}
          {date ? <time dateTime={content.publishedDate}>{date}</time> : null}
        </p>
      </div>
      {imageUrl ? (
        <div className="container">
          <div className="details-media">
            <img src={imageUrl} alt={imageAlt} />
          </div>
        </div>
      ) : null}
      <div className="container narrow">
        {typeof richText === 'string' ? (
          <div className="richtext">
            <p>{richText}</p>
          </div>
        ) : richText ? (
          <div className="richtext">
            <StoryblokRichText document={richText as StoryblokRichTextInput} />
          </div>
        ) : null}
      </div>
    </article>
  )
}

import type { ISbStoryData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { easeOut, viewportOnce } from '../animations/variants'
import { useLanguage } from '../i18n/LanguageProvider'
import { formatDate, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { BlogPostBlok, StoryblokAsset } from '../types/storyblok'
import MotionButton from './MotionButton'

type Props = {
  story: ISbStoryData
  index?: number
}

export default function BlogCard({ story, index = 0 }: Props) {
  const { language } = useLanguage()
  const content = story.content as BlogPostBlok
  const slug = content.slug || story.slug
  const imageUrl = getAssetUrl(content.featuredImage as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.featuredImage as StoryblokAsset | undefined, content.title ?? 'Article')
  const date = formatDate(content.publishedDate || story.first_published_at || undefined, language)
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="card blog-card"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        delay: reduceMotion ? 0 : index * 0.15,
        ease: easeOut,
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
    >
      {imageUrl ? (
        <div className="card-media">
          <img src={imageUrl} alt={imageAlt} />
        </div>
      ) : null}
      <div className="card-body">
        {date ? <p className="meta">{date}</p> : null}
        {content.title ? <h3>{content.title}</h3> : null}
        {content.excerpt ? <p>{content.excerpt}</p> : null}
        <MotionButton href={`/blog/${slug}`} className="button button-secondary">
          Read More
        </MotionButton>
      </div>
    </motion.article>
  )
}

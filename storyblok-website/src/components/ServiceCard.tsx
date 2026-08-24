import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { easeOut, viewportOnce } from '../animations/variants'
import { getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { ServiceBlok, StoryblokAsset } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
  index?: number
}

export default function ServiceCard({ blok, index = 0 }: Props) {
  const content = blok as ServiceBlok
  const imageUrl = getAssetUrl(content.image as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.image as StoryblokAsset | undefined, content.title ?? 'Service')
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="card service-card"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        delay: reduceMotion ? 0 : index * 0.15,
        ease: easeOut,
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      {...storyblokEditable(blok)}
    >
      {imageUrl ? (
        <div className="card-media">
          <img src={imageUrl} alt={imageAlt} />
        </div>
      ) : null}
      <div className="card-body">
        {content.title ? <h3>{content.title}</h3> : null}
        {content.description ? <p>{content.description}</p> : null}
        {content.buttonText && content.buttonLink ? (
          <CmsLink href={content.buttonLink} className="text-link">
            {content.buttonText}
          </CmsLink>
        ) : null}
      </div>
    </motion.article>
  )
}

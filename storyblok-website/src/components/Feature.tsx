import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { easeOut, viewportOnce } from '../animations/variants'
import { cmsText, cmsValue, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { FeatureBlok, StoryblokAsset } from '../types/storyblok'

type Props = {
  blok: SbBlokData
  index?: number
}

export default function Feature({ blok, index = 0 }: Props) {
  const content = blok as FeatureBlok & Record<string, unknown>
  const heading = cmsText(content, 'title', 'name', 'heading')
  const description = cmsText(content, 'description', 'text')
  const image = cmsValue(content, 'image', 'icon') as StoryblokAsset | undefined
  const imageUrl = getAssetUrl(image)
  const imageAlt = getAssetAlt(image, heading || 'Feature')
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="card feature-card"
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
        {heading ? <h3>{heading}</h3> : null}
        {description ? <p>{description}</p> : null}
      </div>
    </motion.article>
  )
}

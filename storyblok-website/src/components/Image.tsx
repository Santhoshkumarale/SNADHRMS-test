import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { easeOut, viewportOnce } from '../animations/variants'
import { cmsText, cmsValue, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { ImageBlok, StoryblokAsset } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function Image({ blok }: Props) {
  const content = blok as ImageBlok & Record<string, unknown>
  const asset = cmsValue(content, 'image', 'asset', 'src', 'file') as StoryblokAsset | string | undefined
  const caption = cmsText(content, 'caption', 'title')
  const imageUrl = getAssetUrl(asset)
  const imageAlt = getAssetAlt(asset, cmsText(content, 'alt', 'altText') || caption || 'Image')
  const reduceMotion = useReducedMotion()

  if (!imageUrl) return null

  return (
    <motion.figure
      className="section cms-image"
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewportOnce}
      transition={{ duration: reduceMotion ? 0.2 : 0.6, ease: easeOut }}
      {...storyblokEditable(blok)}
    >
      <div className="container">
        <div className="cms-image-frame">
          <img src={imageUrl} alt={imageAlt} />
        </div>
        {caption ? <figcaption className="cms-image-caption">{caption}</figcaption> : null}
      </div>
    </motion.figure>
  )
}

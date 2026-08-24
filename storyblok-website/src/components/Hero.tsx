import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { easeOut } from '../animations/variants'
import { cmsHref, cmsText, cmsValue, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { HeroBlok, StoryblokAsset } from '../types/storyblok'
import MotionButton from './MotionButton'

type Props = {
  blok: SbBlokData
}

export default function Hero({ blok }: Props) {
  const content = blok as HeroBlok & Record<string, unknown>
  const title = cmsText(content, 'heading', 'title', 'hero')
  const subtitle = cmsText(content, 'sub_heading', 'subHeading', 'subtitle')
  const description = cmsText(content, 'description')
  const buttonText = cmsText(content, 'button_text', 'buttonText')
  const buttonLink = cmsHref(cmsValue(content, 'button_link', 'buttonLink', 'link')) || '/contact'
  const image = cmsValue(content, 'image') as StoryblokAsset | undefined
  const imageUrl = getAssetUrl(image)
  const imageAlt = getAssetAlt(image, title || 'Hero image')
  const reduceMotion = useReducedMotion()
  const shift = reduceMotion ? 0 : 32
  const duration = reduceMotion ? 0.2 : 0.6

  return (
    <section className="hero" {...storyblokEditable(blok)}>
      <div className="container hero-grid">
        <div className="hero-copy">
          {subtitle ? (
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, x: -shift }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration, delay: reduceMotion ? 0 : 0.1, ease: easeOut }}
            >
              {subtitle}
            </motion.p>
          ) : null}
          {title ? (
            <motion.h1
              initial={{ opacity: 0, x: -shift }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration, delay: reduceMotion ? 0 : 0.2, ease: easeOut }}
            >
              {title}
            </motion.h1>
          ) : null}
          {description ? (
            <motion.p
              className="lede"
              initial={{ opacity: 0, x: -shift }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration, delay: reduceMotion ? 0 : 0.3, ease: easeOut }}
            >
              {description}
            </motion.p>
          ) : null}
          {buttonText ? (
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration, delay: reduceMotion ? 0 : 0.4, ease: easeOut }}
            >
              <MotionButton href={buttonLink} className="button">
                {buttonText}
              </MotionButton>
            </motion.div>
          ) : null}
        </div>
        {imageUrl ? (
          <motion.div
            className="hero-media"
            initial={{ opacity: 0, x: shift, scale: reduceMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.7, delay: reduceMotion ? 0 : 0.2, ease: easeOut }}
          >
            <img src={imageUrl} alt={imageAlt} />
          </motion.div>
        ) : null}
      </div>
    </section>
  )
}

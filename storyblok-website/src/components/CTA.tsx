import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, reducedFade, viewportOnce } from '../animations/variants'
import { cmsHref, cmsText, cmsValue } from '../services/storyblok'
import type { CtaBlok } from '../types/storyblok'
import MotionButton from './MotionButton'

type Props = {
  blok: SbBlokData
}

export default function CTA({ blok }: Props) {
  const content = blok as CtaBlok & Record<string, unknown>
  const title = cmsText(content, 'title', 'heading')
  const description = cmsText(content, 'description', 'text')
  const buttonText = cmsText(content, 'button_text', 'buttonText')
  const buttonLink = cmsHref(cmsValue(content, 'button_link', 'buttonLink', 'link'))
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="cta"
      variants={reduceMotion ? reducedFade : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...storyblokEditable(blok)}
    >
      <div className="container cta-inner">
        {title ? <h2>{title}</h2> : null}
        {description ? <p>{description}</p> : null}
        {buttonText && buttonLink ? (
          <MotionButton href={buttonLink} className="button button-light">
            {buttonText}
          </MotionButton>
        ) : null}
      </div>
    </motion.section>
  )
}

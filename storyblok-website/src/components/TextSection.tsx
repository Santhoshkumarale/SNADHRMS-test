import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, reducedFade, viewportOnce } from '../animations/variants'
import type { TextSectionBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function TextSection({ blok }: Props) {
  const content = blok as TextSectionBlok
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="section text-section"
      variants={reduceMotion ? reducedFade : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...storyblokEditable(blok)}
    >
      <div className="container narrow">
        {content.title ? <h2 className="section-title">{content.title}</h2> : null}
        {content.description ? <p className="section-copy">{content.description}</p> : null}
      </div>
    </motion.section>
  )
}

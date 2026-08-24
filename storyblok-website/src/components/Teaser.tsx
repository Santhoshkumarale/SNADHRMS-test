import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, reducedFade, viewportOnce } from '../animations/variants'
import type { TeaserBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function Teaser({ blok }: Props) {
  const content = blok as TeaserBlok
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="section teaser"
      variants={reduceMotion ? reducedFade : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...storyblokEditable(blok)}
    >
      <div className="container narrow">
        {content.headline ? <h1 className="section-title">{content.headline}</h1> : null}
      </div>
    </motion.section>
  )
}

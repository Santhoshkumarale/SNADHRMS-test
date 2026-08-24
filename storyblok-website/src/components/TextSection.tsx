import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { TextSectionBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function TextSection({ blok }: Props) {
  const content = blok as TextSectionBlok

  return (
    <section className="section text-section" {...storyblokEditable(blok)}>
      <div className="container narrow">
        {content.title ? <h2 className="section-title">{content.title}</h2> : null}
        {content.description ? <p className="section-copy">{content.description}</p> : null}
      </div>
    </section>
  )
}

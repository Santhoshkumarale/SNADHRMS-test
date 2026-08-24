import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { TeaserBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function Teaser({ blok }: Props) {
  const content = blok as TeaserBlok

  return (
    <section className="section teaser" {...storyblokEditable(blok)}>
      <div className="container narrow">
        {content.headline ? <h1 className="section-title">{content.headline}</h1> : null}
      </div>
    </section>
  )
}

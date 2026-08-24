import { StoryblokComponent, storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { cmsValue } from '../services/storyblok'
import Hero from './Hero'

type Props = {
  blok: SbBlokData
}

function hasHeroContent(blok: SbBlokData) {
  const record = blok as Record<string, unknown>
  return Boolean(
    cmsValue(record, 'hero', 'heading', 'title', 'sub_heading', 'subHeading', 'subtitle') ||
      cmsValue(record, 'description', 'button_text', 'buttonText', 'image'),
  )
}

export default function Grid({ blok }: Props) {
  const columns = (blok.columns as SbBlokData[] | undefined) ?? []
  const showHero = hasHeroContent(blok)

  if (showHero && columns.length === 0) {
    return <Hero blok={blok} />
  }

  return (
    <section className="section" {...storyblokEditable(blok)}>
      {showHero ? <Hero blok={blok} /> : null}
      <div className="container card-grid">
        {columns.map((nestedBlok) => (
          <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
        ))}
      </div>
    </section>
  )
}

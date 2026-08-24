import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { WhyChooseUsBlok } from '../types/storyblok'
import Feature from './Feature'

type Props = {
  blok: SbBlokData
}

export default function WhyChooseUs({ blok }: Props) {
  const content = blok as WhyChooseUsBlok
  const items = content.items ?? []

  return (
    <section className="section why-section" {...storyblokEditable(blok)}>
      <div className="container">
        {content.title ? <h2 className="section-title">{content.title}</h2> : null}
        <div className="feature-grid">
          {items.map((item, index) => (
            <Feature blok={item} index={index} key={item._uid} />
          ))}
        </div>
      </div>
    </section>
  )
}

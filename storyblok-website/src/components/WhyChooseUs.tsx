import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { FeatureBlok, WhyChooseUsBlok } from '../types/storyblok'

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
        <div className="why-grid">
          {items.map((item) => {
            const feature = item as FeatureBlok
            return (
              <article className="why-card" key={feature._uid} {...storyblokEditable(feature)}>
                {feature.title ? <h3>{feature.title}</h3> : null}
                {feature.description ? <p>{feature.description}</p> : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

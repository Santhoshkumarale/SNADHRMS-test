import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { ServicesGridBlok } from '../types/storyblok'
import ServiceCard from './ServiceCard'

type Props = {
  blok: SbBlokData
}

export default function ServicesGrid({ blok }: Props) {
  const content = blok as ServicesGridBlok
  const services = content.services ?? []

  return (
    <section className="section" {...storyblokEditable(blok)}>
      <div className="container">
        {content.title ? <h2 className="section-title">{content.title}</h2> : null}
        <div className="card-grid">
          {services.map((service, index) => (
            <ServiceCard blok={service} index={index} key={service._uid} />
          ))}
        </div>
      </div>
    </section>
  )
}

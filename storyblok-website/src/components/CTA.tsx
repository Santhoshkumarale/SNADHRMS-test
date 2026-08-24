import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { CtaBlok } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
}

export default function CTA({ blok }: Props) {
  const content = blok as CtaBlok

  return (
    <section className="cta" {...storyblokEditable(blok)}>
      <div className="container cta-inner">
        {content.title ? <h2>{content.title}</h2> : null}
        {content.description ? <p>{content.description}</p> : null}
        {content.buttonText && content.buttonLink ? (
          <CmsLink href={content.buttonLink} className="button button-light">
            {content.buttonText}
          </CmsLink>
        ) : null}
      </div>
    </section>
  )
}

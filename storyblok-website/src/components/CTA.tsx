import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { cmsHref, cmsText, cmsValue } from '../services/storyblok'
import type { CtaBlok } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
}

export default function CTA({ blok }: Props) {
  const content = blok as CtaBlok & Record<string, unknown>
  const title = cmsText(content, 'title', 'heading')
  const description = cmsText(content, 'description', 'text')
  const buttonText = cmsText(content, 'button_text', 'buttonText')
  const buttonLink = cmsHref(cmsValue(content, 'button_link', 'buttonLink', 'link'))

  return (
    <section className="cta" {...storyblokEditable(blok)}>
      <div className="container cta-inner">
        {title ? <h2>{title}</h2> : null}
        {description ? <p>{description}</p> : null}
        {buttonText && buttonLink ? (
          <CmsLink href={buttonLink} className="button button-light">
            {buttonText}
          </CmsLink>
        ) : null}
      </div>
    </section>
  )
}

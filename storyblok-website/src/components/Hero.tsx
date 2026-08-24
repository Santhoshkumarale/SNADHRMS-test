import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { cmsHref, cmsText, cmsValue, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { HeroBlok, StoryblokAsset } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
}

export default function Hero({ blok }: Props) {
  const content = blok as HeroBlok & Record<string, unknown>
  const title = cmsText(content, 'heading', 'title', 'hero')
  const subtitle = cmsText(content, 'sub_heading', 'subHeading', 'subtitle')
  const description = cmsText(content, 'description')
  const buttonText = cmsText(content, 'button_text', 'buttonText')
  const buttonLink = cmsHref(cmsValue(content, 'button_link', 'buttonLink', 'link')) || '/contact'
  const image = cmsValue(content, 'image') as StoryblokAsset | undefined
  const imageUrl = getAssetUrl(image)
  const imageAlt = getAssetAlt(image, title || 'Hero image')

  return (
    <section className="hero" {...storyblokEditable(blok)}>
      <div className="container hero-grid">
        <div className="hero-copy">
          {subtitle ? <p className="eyebrow">{subtitle}</p> : null}
          {title ? <h1>{title}</h1> : null}
          {description ? <p className="lede">{description}</p> : null}
          {buttonText ? (
            <CmsLink href={buttonLink} className="button">
              {buttonText}
            </CmsLink>
          ) : null}
        </div>
        {imageUrl ? (
          <div className="hero-media">
            <img src={imageUrl} alt={imageAlt} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

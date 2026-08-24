import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { HeroBlok, StoryblokAsset } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
}

export default function Hero({ blok }: Props) {
  const content = blok as HeroBlok
  const imageUrl = getAssetUrl(content.image as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.image as StoryblokAsset | undefined, content.title ?? 'Hero image')

  return (
    <section className="hero" {...storyblokEditable(blok)}>
      <div className="container hero-grid">
        <div className="hero-copy">
          {content.subtitle ? <p className="eyebrow">{content.subtitle}</p> : null}
          {content.title ? <h1>{content.title}</h1> : null}
          {content.description ? <p className="lede">{content.description}</p> : null}
          {content.buttonText && content.buttonLink ? (
            <CmsLink href={content.buttonLink} className="button">
              {content.buttonText}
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

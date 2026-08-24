import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { ServiceBlok, StoryblokAsset } from '../types/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
}

export default function ServiceCard({ blok }: Props) {
  const content = blok as ServiceBlok
  const imageUrl = getAssetUrl(content.image as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.image as StoryblokAsset | undefined, content.title ?? 'Service')

  return (
    <article className="card service-card" {...storyblokEditable(blok)}>
      {imageUrl ? (
        <div className="card-media">
          <img src={imageUrl} alt={imageAlt} />
        </div>
      ) : null}
      <div className="card-body">
        {content.title ? <h3>{content.title}</h3> : null}
        {content.description ? <p>{content.description}</p> : null}
        {content.buttonText && content.buttonLink ? (
          <CmsLink href={content.buttonLink} className="text-link">
            {content.buttonText}
          </CmsLink>
        ) : null}
      </div>
    </article>
  )
}

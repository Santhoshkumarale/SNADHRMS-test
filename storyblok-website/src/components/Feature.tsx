import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { cmsText, cmsValue, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { FeatureBlok, StoryblokAsset } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function Feature({ blok }: Props) {
  const content = blok as FeatureBlok & Record<string, unknown>
  const heading = cmsText(content, 'title', 'name', 'heading')
  const description = cmsText(content, 'description', 'text')
  const image = cmsValue(content, 'image', 'icon') as StoryblokAsset | undefined
  const imageUrl = getAssetUrl(image)
  const imageAlt = getAssetAlt(image, heading || 'Feature')

  return (
    <article className="card feature-card" {...storyblokEditable(blok)}>
      {imageUrl ? (
        <div className="card-media">
          <img src={imageUrl} alt={imageAlt} />
        </div>
      ) : null}
      <div className="card-body">
        {heading ? <h3>{heading}</h3> : null}
        {description ? <p>{description}</p> : null}
      </div>
    </article>
  )
}

import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { StoryblokAsset, TeamMemberBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function TeamMember({ blok }: Props) {
  const content = blok as TeamMemberBlok
  const imageUrl = getAssetUrl(content.image as StoryblokAsset | undefined)
  const imageAlt = getAssetAlt(content.image as StoryblokAsset | undefined, content.name ?? 'Team member')

  return (
    <article className="card team-card" {...storyblokEditable(blok)}>
      {imageUrl ? (
        <div className="card-media team-media">
          <img src={imageUrl} alt={imageAlt} />
        </div>
      ) : null}
      <div className="card-body">
        {content.name ? <h3>{content.name}</h3> : null}
        {content.designation ? <p className="meta">{content.designation}</p> : null}
        {content.description ? <p>{content.description}</p> : null}
      </div>
    </article>
  )
}

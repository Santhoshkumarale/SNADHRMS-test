import { StoryblokComponent, storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'

type Props = {
  blok: SbBlokData
}

export default function Page({ blok }: Props) {
  const body = (blok.body as SbBlokData[] | undefined) ?? []

  return (
    <div className="page-body" {...storyblokEditable(blok)}>
      {body.map((nestedBlok) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  )
}

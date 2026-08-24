import { StoryblokComponent, storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import type { TeamGridBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

export default function TeamGrid({ blok }: Props) {
  const content = blok as TeamGridBlok
  const members = content.members ?? []

  return (
    <section id="team" className="section" {...storyblokEditable(blok)}>
      <div className="container">
        {content.title ? <h2 className="section-title">{content.title}</h2> : null}
        <div className="card-grid team-grid">
          {members.map((member) => (
            <StoryblokComponent blok={member} key={member._uid} />
          ))}
        </div>
      </div>
    </section>
  )
}

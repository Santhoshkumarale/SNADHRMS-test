import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { cmsBlocks, cmsText } from '../services/storyblok'
import FooterLink from './FooterLink'

type Props = {
  blok: SbBlokData
}

export default function LinkGroup({ blok }: Props) {
  const content = blok as Record<string, unknown>
  const title = cmsText(content, 'title', 'label')
  const links = cmsBlocks(content, 'links')

  if (!title && links.length === 0) return null

  return (
    <nav className="footer-group" aria-label={title || 'Footer links'} {...storyblokEditable(blok)}>
      {title ? <h3 className="footer-heading">{title}</h3> : null}
      {links.length > 0 ? (
        <div className="footer-links">
          {links.map((link) => (
            <FooterLink blok={link} key={link._uid} />
          ))}
        </div>
      ) : null}
    </nav>
  )
}

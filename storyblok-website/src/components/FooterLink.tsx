import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { cmsHref, cmsText, cmsValue } from '../services/storyblok'
import CmsLink from './CmsLink'

type Props = {
  blok: SbBlokData
}

export default function FooterLink({ blok }: Props) {
  const content = blok as Record<string, unknown>
  const label = cmsText(content, 'label')
  const href = cmsHref(cmsValue(content, 'link'))

  if (!label) return null

  if (!href) {
    return (
      <span className="footer-link is-disabled" {...storyblokEditable(blok)}>
        {label}
      </span>
    )
  }

  return (
    <span {...storyblokEditable(blok)}>
      <CmsLink href={href} className="footer-link">
        {label}
      </CmsLink>
    </span>
  )
}

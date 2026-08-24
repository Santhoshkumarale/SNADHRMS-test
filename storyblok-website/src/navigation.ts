import { cmsHref, cmsText, cmsValue } from './services/storyblok'

export type SiteLink = {
  to: string
  label: string
}

export const DEFAULT_LINKS: SiteLink[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export function linksFromBlok(blok?: Record<string, unknown> | null): SiteLink[] {
  if (!blok) return DEFAULT_LINKS

  const raw = cmsValue(
    blok,
    'nav_items',
    'navItems',
    'links',
    'navigation',
    'menu',
    'items',
    'nav',
  )
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_LINKS

  const items: SiteLink[] = []
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const item = entry as Record<string, unknown>
    const to = cmsHref(cmsValue(item, 'link', 'url', 'href', 'to')) || cmsHref(item)
    const label = cmsText(item, 'label', 'name', 'title', 'text')
    if (!to && !label) continue
    items.push({
      to: to || '/',
      label: label || to.replace(/^\//, '') || 'Page',
    })
  }

  return items.length ? items : DEFAULT_LINKS
}

export function splitContactLink(links: SiteLink[]) {
  const contact = links.find((link) => link.to === '/contact') ?? {
    to: '/contact',
    label: 'Contact us',
  }
  const menu = links.filter((link) => link.to !== '/contact')
  return { menu, contact }
}

export function publicTagline(tagline: string, name: string) {
  if (!tagline.trim() || /content lives in the cms/i.test(tagline)) {
    return `${name || 'We'} help organizations manage employees, leave, and everyday HR operations.`
  }
  return tagline
}

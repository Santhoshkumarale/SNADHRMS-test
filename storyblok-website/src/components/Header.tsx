import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import {
  cmsHref,
  cmsText,
  cmsValue,
  getAssetAlt,
  getAssetUrl,
  isHttpUrl,
} from '../services/storyblok'
import type { HeaderBlok, StoryblokAsset } from '../types/storyblok'

const DEFAULT_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

type NavItem = {
  to: string
  label: string
}

type Props = {
  blok?: SbBlokData
  siteName?: string
  logo?: StoryblokAsset | string
}

function linksFromBlok(blok?: Record<string, unknown>): NavItem[] {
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

  const items: NavItem[] = []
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

export default function Header({ blok, siteName = '', logo }: Props) {
  const content = (blok ?? {}) as HeaderBlok & Record<string, unknown>
  const rawName = cmsText(
    content,
    'site_name',
    'siteName',
    'website_name',
    'websiteName',
    'title',
    'name',
  )
  const cmsLogo = cmsValue(content, 'logo', 'image') as StoryblokAsset | string | undefined
  const logoSource = cmsLogo || logo
  const logoUrl = getAssetUrl(logoSource)
  const displayName = rawName && !isHttpUrl(rawName) ? rawName : logoUrl ? '' : siteName
  const logoAlt = getAssetAlt(logoSource, displayName || siteName || 'Logo')
  const links = linksFromBlok(blok ? content : undefined)
  const mark = (displayName || siteName).trim().charAt(0).toUpperCase()
  const [open, setOpen] = useState(false)
  const editable = blok?._uid ? storyblokEditable(blok) : {}

  useEffect(() => {
    const close = () => {
      if (window.innerWidth > 768) setOpen(false)
    }
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header className="site-header" {...editable}>
      <div className="container header-inner">
        <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
          {logoUrl ? (
            <img className="logo-image" src={logoUrl} alt={logoAlt} />
          ) : (
            <span className="logo-mark" aria-hidden="true">
              {mark || 'H'}
            </span>
          )}
          {displayName ? <span className="logo-text">{displayName}</span> : null}
        </NavLink>

        <button
          type="button"
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>

        <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={`${link.to}-${link.label}`}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              onClick={() => setOpen(false)}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

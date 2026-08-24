import { Link } from 'react-router-dom'
import type { SbBlokData } from '@storyblok/react'
import { linksFromBlok, publicTagline } from '../navigation'
import { getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { StoryblokAsset } from '../types/storyblok'
import AnimatedSection from './AnimatedSection'
import MotionButton from './MotionButton'

type Props = {
  siteName: string
  tagline: string
  description?: string
  logo?: StoryblokAsset | string
  header?: SbBlokData | null
}

export default function Footer({ siteName, tagline, description, logo, header }: Props) {
  const year = new Date().getFullYear()
  const links = linksFromBlok(header ? (header as Record<string, unknown>) : undefined)
  const logoUrl = getAssetUrl(logo)
  const logoAlt = getAssetAlt(logo, siteName || 'Logo')
  const copy = publicTagline(tagline || description || '', siteName)
  const mark = siteName.trim().charAt(0).toUpperCase()

  return (
    <AnimatedSection animation="fade" as="div">
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              {logoUrl ? (
                <img src={logoUrl} alt={logoAlt} />
              ) : (
                <>
                  <span className="footer-mark" aria-hidden="true">
                    {mark || 'H'}
                  </span>
                  {siteName ? <span>{siteName}</span> : null}
                </>
              )}
            </Link>
            <p className="footer-copy">{copy}</p>
          </div>

          <div>
            <p className="footer-heading">Explore</p>
            <nav className="footer-links">
              {links.map((link) => (
                <Link key={`${link.to}-${link.label}`} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-contact">
            <p className="footer-heading">Get in touch</p>
            <p className="footer-copy">
              Tell us what you need. We will come back with a clear plan for your HR website.
            </p>
            <MotionButton href="/contact" className="button header-cta">
              Contact us
            </MotionButton>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>© {year} {siteName || 'Website'}. All rights reserved.</p>
            <p className="footer-bottom-note">Built for modern HR teams.</p>
          </div>
        </div>
      </footer>
    </AnimatedSection>
  )
}

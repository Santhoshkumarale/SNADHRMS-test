import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { easeOut, navItem, navStagger } from '../animations/variants'
import { useLanguage } from '../i18n/LanguageProvider'
import { linksFromBlok, splitContactLink } from '../navigation'
import { cmsText, cmsValue, getAssetAlt, getAssetUrl, isHttpUrl } from '../services/storyblok'
import type { HeaderBlok, StoryblokAsset } from '../types/storyblok'
import LanguageSwitcher from './LanguageSwitcher'
import MotionButton from './MotionButton'

type Props = {
  blok?: SbBlokData
  siteName?: string
  logo?: StoryblokAsset | string
}

export default function Header({ blok, siteName = '', logo }: Props) {
  const { localize } = useLanguage()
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
  const { menu, contact } = splitContactLink(linksFromBlok(blok ? content : undefined))
  const mark = (displayName || siteName).trim().charAt(0).toUpperCase()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const editable = blok?._uid ? storyblokEditable(blok) : {}
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <motion.header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.55, ease: easeOut }}
      {...editable}
    >
      <motion.div
        className="container header-inner"
        initial={{ y: reduceMotion ? 0 : -16 }}
        animate={{ y: 0 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.55, ease: easeOut }}
      >
        <NavLink to={localize('/')} className="logo" onClick={() => setOpen(false)}>
          <motion.span
            className="logo-anim"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : 0.08, ease: easeOut }}
          >
            {logoUrl ? (
              <img className="logo-image" src={logoUrl} alt={logoAlt} />
            ) : (
              <span className="logo-mark" aria-hidden="true">
                {mark || 'H'}
              </span>
            )}
            {displayName ? <span className="logo-text">{displayName}</span> : null}
          </motion.span>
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

        <div className={`header-panel ${open ? 'is-open' : ''}`}>
          <motion.nav
            id="site-nav"
            className="site-nav"
            variants={reduceMotion ? undefined : navStagger}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
          >
            {menu.map((link) => {
              const to = localize(link.to)
              return (
                <motion.span
                  key={`${to}-${link.label}`}
                  className="nav-item"
                  variants={reduceMotion ? undefined : navItem}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <NavLink
                    to={to}
                    className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                    onClick={() => setOpen(false)}
                    end={link.to === '/'}
                  >
                    {link.label}
                  </NavLink>
                </motion.span>
              )
            })}
          </motion.nav>

          <LanguageSwitcher />

          <MotionButton href={contact.to} className="button header-cta">
            {contact.label === 'Contact' ? 'Contact us' : contact.label}
          </MotionButton>
        </div>
      </motion.div>
    </motion.header>
  )
}

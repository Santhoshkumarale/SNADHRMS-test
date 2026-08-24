import { storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { easeOut } from '../animations/variants'
import { useLanguage } from '../i18n/LanguageProvider'
import { cmsBlocks, cmsText, cmsValue, getAssetAlt, getAssetUrl } from '../services/storyblok'
import type { FooterBlok, StoryblokAsset } from '../types/storyblok'
import LinkGroup from './LinkGroup'

type Props = {
  blok?: SbBlokData | null
}

export default function Footer({ blok }: Props) {
  const { localize } = useLanguage()
  const reduceMotion = useReducedMotion()

  if (!blok) return null

  const content = blok as FooterBlok & Record<string, unknown>
  const logo = cmsValue(content, 'logo') as StoryblokAsset | string | undefined
  const logoUrl = getAssetUrl(logo)
  const companyName = cmsText(content, 'company_name', 'site_name', 'name')
  const logoAlt = getAssetAlt(logo, companyName || 'Rightly HR')
  const description = cmsText(content, 'description')
  const groups = cmsBlocks(content, 'link_groups')
  const contact = cmsText(content, 'contact')
  const copyright = cmsText(content, 'copyright')

  const hasBrand = Boolean(logoUrl || description)
  if (!hasBrand && groups.length === 0 && !contact && !copyright) return null

  const columnCount = Math.min((hasBrand ? 1 : 0) + groups.length + (contact ? 1 : 0), 5) || 1

  return (
    <motion.footer
      {...storyblokEditable(blok)}
      className="site-footer"
      aria-label="Site footer"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.55, ease: easeOut }}
    >
      <div className={`container footer-grid footer-cols-${columnCount}`}>
        {hasBrand ? (
          <div className="footer-brand">
            {logoUrl ? (
              <Link to={localize('/')} className="footer-logo">
                <img src={logoUrl} alt={logoAlt} />
              </Link>
            ) : null}
            {description ? <p className="footer-copy">{description}</p> : null}
          </div>
        ) : null}

        {groups.map((group, index) => (
          <LinkGroup blok={group} key={group._uid || `footer-group-${index}`} />
        ))}

        {contact ? (
          <section className="footer-contact" aria-label="Contact">
            <p className="footer-copy footer-contact-copy">{contact}</p>
          </section>
        ) : null}
      </div>

      {copyright ? (
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>{copyright}</p>
          </div>
        </div>
      ) : null}
    </motion.footer>
  )
}

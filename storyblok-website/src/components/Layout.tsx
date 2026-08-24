import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { easeOut } from '../animations/variants'
import { useLanguage } from '../i18n/LanguageProvider'
import Footer from './Footer'
import Header from './Header'
import { hasStoryblokToken, useSiteSettings } from '../services/storyblok'

export default function Layout() {
  const { language } = useLanguage()
  const settings = useSiteSettings(language)
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (settings.name) {
      document.title = settings.name
    }
    if (settings.description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', settings.description)
    }
  }, [settings.name, settings.description])

  return (
    <div className="app-shell">
      {!hasStoryblokToken() && (
        <p className="demo-banner">
          Showing local demo content. Add <code>VITE_STORYBLOK_ACCESS_TOKEN</code> in{' '}
          <code>.env</code> to load live CMS stories.
        </p>
      )}
      <Header blok={settings.header ?? undefined} siteName={settings.name} logo={settings.logo} />
      <div className="page-wrap">
        <motion.div
          key={`${location.pathname}:${language}`}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.3, ease: easeOut }}
        >
          <Outlet />
        </motion.div>
      </div>
      <Footer blok={settings.footer} />
    </div>
  )
}

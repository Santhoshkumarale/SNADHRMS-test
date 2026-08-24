import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import { hasStoryblokToken, useSiteSettings } from '../services/storyblok'

export default function Layout() {
  const settings = useSiteSettings()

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
        <Outlet />
      </div>
      <Footer siteName={settings.name} tagline={settings.tagline} />
    </div>
  )
}

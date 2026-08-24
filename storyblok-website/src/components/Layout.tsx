import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import { hasStoryblokToken } from '../services/storyblok'

export default function Layout() {
  return (
    <div className="app-shell">
      {!hasStoryblokToken() && (
        <p className="demo-banner">
          Showing local demo content. Add <code>VITE_STORYBLOK_ACCESS_TOKEN</code> in{' '}
          <code>.env</code> to load live CMS stories.
        </p>
      )}
      <Header />
      <div className="page-wrap">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

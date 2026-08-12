import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import Button from '../ui/Button'
import Logo from '../ui/Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (path: string) => {
    if (path.includes('#')) return location.pathname === path.split('#')[0]
    if (path === '/modules') return location.pathname.startsWith('/modules')
    if (path === '/mobile-app') return location.pathname === '/mobile-app'
    return location.pathname === path
  }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md shadow-slate-900/5' : 'bg-white/90 backdrop-blur-md'}`}>
      <div className="h-1 bg-gradient-to-r from-slate-900 via-primary-600 to-violet-600" />
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-[4.25rem]">
          <Link to="/" className="flex items-center shrink-0" aria-label="Rightly HR Home">
            <Logo height={32} />
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-slate-600 hover:text-primary-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Button to="/request-demo" size="sm" className="btn-shimmer">Request a Demo</Button>
            <Button to="/contact" variant="outline" size="sm">Get Started</Button>
          </div>

          <button
            type="button"
            className="lg:hidden p-2.5 rounded-xl text-slate-600 hover:bg-slate-50"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 border-t border-slate-100">
            <div className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-700 rounded-xl"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-3 px-2">
                <Button to="/request-demo" size="sm" className="w-full btn-shimmer">Request a Demo</Button>
                <Button to="/contact" variant="outline" size="sm" className="w-full">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

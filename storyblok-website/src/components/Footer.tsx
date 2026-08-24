import { Link } from 'react-router-dom'

type Props = {
  siteName: string
  tagline: string
}

export default function Footer({ siteName, tagline }: Props) {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          {siteName ? <p className="footer-name">{siteName}</p> : null}
          {tagline ? <p className="footer-copy">{tagline}</p> : null}
        </div>
        <div>
          <p className="footer-heading">Pages</p>
          <nav className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {siteName || 'Website'}. All rights reserved.</p>
      </div>
    </footer>
  )
}

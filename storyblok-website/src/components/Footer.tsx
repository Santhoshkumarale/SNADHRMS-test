import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">Northline</p>
          <p className="footer-copy">
            A simple company website powered by React and Storyblok. Content lives in the CMS.
            Components live in the frontend.
          </p>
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
        <p>© {year} Northline. All rights reserved.</p>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="status-page">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>That address is not part of this website.</p>
      <Link to="/" className="button">
        Back to home
      </Link>
    </section>
  )
}

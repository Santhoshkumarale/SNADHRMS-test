import { Link } from 'react-router-dom'
import type { PageStatus } from '../types/storyblok'

type Props = {
  status: PageStatus
}

export default function PageStatus({ status }: Props) {
  if (status === 'loading') {
    return (
      <section className="status-page">
        <p>Loading...</p>
      </section>
    )
  }

  if (status === 'notfound') {
    return (
      <section className="status-page">
        <p>Page not found.</p>
        <Link to="/" className="button">
          Back to home
        </Link>
      </section>
    )
  }

  return (
    <section className="status-page">
      <p>Unable to load content.</p>
      <Link to="/" className="button button-secondary">
        Back to home
      </Link>
    </section>
  )
}

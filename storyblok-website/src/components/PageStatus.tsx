import type { PageStatus } from '../types/storyblok'
import MotionButton from './MotionButton'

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
        <MotionButton href="/" className="button">
          Back to home
        </MotionButton>
      </section>
    )
  }

  return (
    <section className="status-page">
      <p>Unable to load content.</p>
      <MotionButton href="/" className="button button-secondary">
        Back to home
      </MotionButton>
    </section>
  )
}

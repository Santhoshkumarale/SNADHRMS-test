import AnimatedSection from '../components/AnimatedSection'
import MotionButton from '../components/MotionButton'

export default function NotFound() {
  return (
    <AnimatedSection animation="fade-up" as="section" className="status-page">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>That address is not part of this website.</p>
      <MotionButton href="/" className="button">
        Back to home
      </MotionButton>
    </AnimatedSection>
  )
}

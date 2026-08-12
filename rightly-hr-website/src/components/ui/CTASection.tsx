import AnimateOnScroll from '../animations/AnimateOnScroll'
import FloatingOrbs from '../animations/FloatingOrbs'
import Button from './Button'

interface CTASectionProps {
  title?: string
  subtitle?: string
}

export default function CTASection({
  title = 'Ready to Simplify Your HR Operations?',
  subtitle = 'Discover how Rightly HR can transform the way your organization manages its workforce.',
}: CTASectionProps) {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-[#0f2d6a] via-[#1a52c4] to-[#4338ca] text-white">
      <FloatingOrbs />
      <div className="absolute inset-0 module-hero-pattern opacity-40" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none cta-glow-pulse" />
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <AnimateOnScroll variant="fade-up">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">{title}</h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="fade-up" delay={150}>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">{subtitle}</p>
        </AnimateOnScroll>
        <AnimateOnScroll variant="zoom-in" delay={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/request-demo" variant="white" size="lg" className="btn-shimmer">Request a Demo</Button>
            <Button to="/contact" size="lg" className="border-2 border-white/50 text-white bg-white/10 hover:bg-white/20 backdrop-blur">
              Contact Us
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

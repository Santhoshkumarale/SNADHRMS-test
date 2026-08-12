import { useEffect } from 'react'
import DemoForm from '../components/ui/DemoForm'
import PageHero from '../components/ui/PageHero'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import HRAssistantMascot from '../components/mascot/HRAssistantMascot'
import { pageHeroes } from '../data/heroConfig'
import { CheckCircle } from 'lucide-react'

const demoBenefits = [
  'Personalized walkthrough of Rightly HR modules',
  'See how the platform fits your organization',
  'Ask questions to our product specialists',
  'Explore employee lifecycle management features',
  'Understand integration and deployment options',
]

export default function RequestDemo() {
  useEffect(() => {
    document.title = 'Request a Demo – Rightly HR'
  }, [])

  return (
    <>
      <PageHero
        title="Request a Demo"
        subtitle="See Rightly HR in action with a personalized demo"
        badge="Free Demo"
        variant={pageHeroes.demo.variant}
        heroImage={pageHeroes.demo.image}
        heroImageAlt={pageHeroes.demo.imageAlt}
        showMascot
        mascotVariant="demo"
        showMascotBubble
      />

      <section className="py-24 bg-surface-cool">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <AnimateOnScroll variant="fade-right">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
                  <HRAssistantMascot variant="demo" size="compact" showBubble />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">What to Expect</h2>
                    <p className="text-gray-600">Schedule a demo to explore how Rightly HR can transform your HR operations.</p>
                  </div>
                </div>
              </AnimateOnScroll>
              <ul className="space-y-4">
                {demoBenefits.map((b, i) => (
                  <AnimateOnScroll key={b} variant="fade-up" delay={i * 80}>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                      <span className="text-gray-700">{b}</span>
                    </li>
                  </AnimateOnScroll>
                ))}
              </ul>
            </div>
            <AnimateOnScroll variant="fade-left">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute -top-2 -right-2 hidden sm:block pointer-events-none">
                  <HRAssistantMascot variant="demo" size="mini" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Schedule Your Demo</h3>
                <DemoForm />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  )
}

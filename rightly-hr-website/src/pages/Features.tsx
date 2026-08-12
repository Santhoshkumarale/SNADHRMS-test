import { useEffect } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import PageHero from '../components/ui/PageHero'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import SectionBackdrop from '../components/animations/SectionBackdrop'
import AnimatedCounter from '../components/animations/AnimatedCounter'
import { pageHeroes } from '../data/heroConfig'
import { featureCategories } from '../data/features'
import { CheckCircle } from 'lucide-react'

const dashboardMetrics = [
  { label: 'Total Employees', value: 1240 },
  { label: 'Active Employees', value: 1186 },
  { label: 'New Joiners', value: 48 },
  { label: 'On Leave', value: 62 },
  { label: 'Pending Approvals', value: 23 },
  { label: 'Open Positions', value: 14 },
  { label: 'Upcoming Birthdays', value: 9 },
]

export default function Features() {
  useEffect(() => {
    document.title = 'Features – Rightly HR HRMS Platform'
  }, [])

  return (
    <>
      <PageHero
        title="Platform Features"
        subtitle="Comprehensive capabilities to transform your HR operations"
        badge="Capabilities"
        variant={pageHeroes.features.variant}
        heroImage={pageHeroes.features.image}
        heroImageAlt={pageHeroes.features.imageAlt}
        showMascot
        mascotVariant="features"
      />

      <section className="py-20 bg-white relative overflow-hidden">
        <SectionBackdrop variant="cool" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Feature Categories"
            subtitle="Explore the full breadth of Rightly HR platform capabilities."
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureCategories.map((cat, i) => (
              <AnimateOnScroll key={cat.name} variant="blur-up" delay={i * 80}>
                <div className="card-glow bg-gray-50 rounded-2xl p-8 border border-gray-100 h-full group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200 group-hover:text-primary-700 transition-colors">
                    {cat.name}
                  </h2>
                  <ul className="space-y-3">
                    {cat.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle className="w-5 h-5 text-primary-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <SectionBackdrop variant="violet" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="HR Dashboard Capabilities"
            subtitle="Real-time visibility into your workforce with comprehensive dashboard metrics."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {dashboardMetrics.map((card, i) => (
              <AnimateOnScroll key={card.label} variant="zoom-in" delay={i * 60}>
                <div className="card-glow bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-2xl font-bold text-primary-600 mb-1">
                    <AnimatedCounter end={card.value} duration={1800} />
                  </p>
                  <p className="text-xs text-gray-600">{card.label}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

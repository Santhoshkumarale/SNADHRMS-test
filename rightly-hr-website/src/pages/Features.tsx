import { useEffect } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import PageHero from '../components/ui/PageHero'
import { pageHeroes } from '../data/heroConfig'
import { featureCategories } from '../data/features'
import { CheckCircle } from 'lucide-react'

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

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureCategories.map((cat) => (
              <div key={cat.name} className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md transition-shadow">
                <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">{cat.name}</h2>
                <ul className="space-y-3">
                  {cat.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-primary-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="HR Dashboard Capabilities"
            subtitle="Real-time visibility into your workforce with comprehensive dashboard metrics."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {['Total Employees', 'Active Employees', 'New Joiners', 'On Leave', 'Pending Approvals', 'Open Positions', 'Upcoming Birthdays'].map((card) => (
              <div key={card} className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
                <p className="text-2xl font-bold text-primary-600 mb-1">—</p>
                <p className="text-xs text-gray-600">{card}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

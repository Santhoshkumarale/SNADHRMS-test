import { useEffect } from 'react'
import PageHero from '../components/ui/PageHero'
import { BenefitCard } from '../components/ui/Cards'
import { pageHeroes } from '../data/heroConfig'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import SectionBackdrop from '../components/animations/SectionBackdrop'
import LifecycleSection from '../components/sections/LifecycleSection'
import { benefits } from '../data/benefits'

export default function Benefits() {
  useEffect(() => {
    document.title = 'Benefits – Why Choose Rightly HR'
  }, [])

  return (
    <>
      <PageHero
        title="Why Choose Rightly HR"
        subtitle="Benefits that transform how your organization manages HR"
        badge="Benefits"
        variant={pageHeroes.benefits.variant}
        heroImage={pageHeroes.benefits.image}
        heroImageAlt={pageHeroes.benefits.imageAlt}
        showMascot
        mascotVariant="benefits"
      />

      <section id="why-rightly-hr" className="py-20 bg-white relative overflow-hidden">
        <SectionBackdrop variant="warm" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Organizations Choose Rightly HR"
            subtitle="Centralize HR operations, reduce manual work, and empower your workforce with a unified platform."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <BenefitCard key={b.title} title={b.title} description={b.description} delay={i * 80} index={i} />
            ))}
          </div>
        </div>
      </section>

      <LifecycleSection />
      <CTASection />
    </>
  )
}

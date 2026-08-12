import { useEffect } from 'react'
import PageHero from '../components/ui/PageHero'
import { ModuleCard } from '../components/ui/Cards'
import CTASection from '../components/ui/CTASection'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import SectionBackdrop from '../components/animations/SectionBackdrop'
import { modules, moduleCategories } from '../data/modules'
import { categoryCardIcon } from '../data/categoryColors'
import { pageHeroes } from '../data/heroConfig'

export default function ModulesPage() {
  useEffect(() => {
    document.title = 'HRMS Modules – Rightly HR'
  }, [])

  const hero = pageHeroes.modules

  return (
    <>
      <PageHero
        title="HRMS Modules"
        subtitle="Every stage of the employee lifecycle — beautifully connected"
        badge="18 Powerful Modules"
        variant={hero.variant}
        heroImage={hero.image}
        heroImageAlt={hero.imageAlt}
        showMascot
        mascotVariant="modules"
        showMascotBubble
      />

      <section className="py-24 bg-surface-cool relative overflow-hidden">
        <SectionBackdrop variant="cool" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {moduleCategories.map((category, catIndex) => {
            const categoryModules = modules.filter((m) => m.category === category)
            if (categoryModules.length === 0) return null
            return (
              <div key={category} className="mb-20 last:mb-0">
                <AnimateOnScroll variant="fade-right" delay={catIndex * 50}>
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`h-10 w-1.5 rounded-full ${categoryCardIcon[category] ?? categoryCardIcon['Core HR']}`} />
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{category}</h2>
                      <p className="text-sm text-slate-500">{categoryModules.length} modules</p>
                    </div>
                  </div>
                </AnimateOnScroll>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryModules.map((mod, i) => (
                    <ModuleCard
                      key={mod.id}
                      moduleId={mod.id}
                      category={mod.category}
                      name={mod.name}
                      description={mod.description}
                      icon={<mod.icon className="w-6 h-6" />}
                      features={mod.features}
                      delay={i * 80}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <CTASection />
    </>
  )
}

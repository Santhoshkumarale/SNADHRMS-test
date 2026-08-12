import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import Button from './Button'
import HumanGuideCharacter from '../mascot/HumanGuideCharacter'
import ModuleSceneCharacter from '../animations/ModuleSceneCharacter'
import { isFeaturedModule } from '../../data/featuredModules'
import { getCategoryTheme } from '../../data/categoryColors'

interface ModuleHeroProps {
  moduleId: string
  category: string
  moduleName: string
  overview: string
  stats: { label: string; value: string }[]
  icon: LucideIcon
}

export default function ModuleHero({ moduleId, category, moduleName, overview, stats, icon: Icon }: ModuleHeroProps) {
  const theme = getCategoryTheme(category)
  const showMascot = isFeaturedModule(moduleId)

  return (
    <section className={`relative overflow-hidden ${theme.heroBg} text-white`}>
      <div className="absolute inset-0 module-hero-pattern opacity-40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/10" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <AnimateOnScroll variant="fade-up">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-white/75 mb-8" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/50">/</span>
            <Link to="/modules" className="hover:text-white transition-colors">Modules</Link>
            <span className="text-white/50">/</span>
            <span className="text-white font-medium">{moduleName}</span>
          </nav>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <AnimateOnScroll variant="fade-up" delay={100}>
              <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 border backdrop-blur-sm ${theme.badge}`}>
                <Icon className="w-4 h-4" /> {category}
              </span>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-up" delay={200}>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight drop-shadow-sm">{moduleName}</h1>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-up" delay={300}>
              <p className="text-lg text-white/90 leading-relaxed mb-6 max-w-xl">{overview}</p>
              <div className="grid grid-cols-3 gap-3 mb-8 max-w-md">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-white/15 rounded-xl border border-white/25 backdrop-blur-sm">
                    <p className="text-xl font-bold">{stat.value}</p>
                    <p className="text-[10px] text-white/75 mt-1 font-semibold uppercase tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-up" delay={400}>
              <div className="flex flex-wrap gap-4">
                <Button to="/request-demo" size="lg" variant="white" className="btn-shimmer">Request a Demo</Button>
                <Button to="/modules" size="lg" className="border-2 border-white/60 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm">
                  All Modules
                </Button>
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll variant="scale" delay={300} className="hidden lg:block">
            <div className="relative flex items-end justify-center gap-4 min-h-[260px]">
              <div className="relative flex-1">
                <div className="absolute -inset-6 bg-white/10 rounded-3xl blur-2xl" aria-hidden="true" />
                <img
                  src={theme.heroImage}
                  alt={`${moduleName} illustration`}
                  className="relative w-full max-w-md mx-auto drop-shadow-2xl animate-dashboard-float"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 z-10">
                {showMascot ? (
                  <HumanGuideCharacter variant={moduleId} category={category} size="module" showBubble />
                ) : (
                  <ModuleSceneCharacter category={category} moduleName={moduleName} />
                )}
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll variant="fade-up" delay={350} className="lg:hidden flex justify-center pt-4">
            {showMascot ? (
              <HumanGuideCharacter variant={moduleId} category={category} size="compact" showBubble />
            ) : (
              <ModuleSceneCharacter category={category} moduleName={moduleName} />
            )}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}

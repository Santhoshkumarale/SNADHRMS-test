import AnimateOnScroll from '../animations/AnimateOnScroll'
import HumanGuideCharacter from '../mascot/HumanGuideCharacter'
import { heroBackgrounds, type HeroVariant } from '../../data/heroConfig'

interface PageHeroProps {
  title: string
  subtitle: string
  badge?: string
  variant?: HeroVariant
  heroImage?: string
  heroImageAlt?: string
  mascotVariant?: string
  mascotCategory?: string
  showMascot?: boolean
  showMascotBubble?: boolean
}

export default function PageHero({
  title,
  subtitle,
  badge,
  variant = 'brand',
  heroImage,
  heroImageAlt = 'Hero illustration',
  mascotVariant,
  mascotCategory,
  showMascot = false,
  showMascotBubble = true,
}: PageHeroProps) {
  const bg = heroBackgrounds[variant]
  const hasVisual = heroImage || showMascot

  return (
    <section className={`relative overflow-hidden ${bg} text-white`}>
      <div className="absolute inset-0 module-hero-pattern opacity-40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/10" aria-hidden="true" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className={`grid gap-12 items-center ${hasVisual ? 'lg:grid-cols-2' : ''}`}>
          <div className={hasVisual ? 'text-center lg:text-left' : 'text-center max-w-4xl mx-auto'}>
            {badge && (
              <AnimateOnScroll variant="zoom-in">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-sm font-semibold mb-6 backdrop-blur-sm hero-badge-pop">
                  {badge}
                </span>
              </AnimateOnScroll>
            )}
            <AnimateOnScroll variant="blur-up" delay={badge ? 100 : 0}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight leading-tight drop-shadow-sm">
                {title}
              </h1>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-up" delay={badge ? 200 : 100}>
              <p className="text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {subtitle}
              </p>
            </AnimateOnScroll>
          </div>

          {hasVisual && (
            <AnimateOnScroll variant="scale" delay={200} className="hidden lg:block">
              <div className="relative flex items-end justify-center min-h-[280px]">
                {heroImage && (
                  <div className="relative flex-1">
                    <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-2xl" aria-hidden="true" />
                    <img
                      src={heroImage}
                      alt={heroImageAlt}
                      className="relative w-full max-w-lg mx-auto drop-shadow-2xl animate-dashboard-float"
                    />
                  </div>
                )}
                {showMascot && mascotVariant && (
                  <div className={`${heroImage ? 'absolute -bottom-6 -right-4' : 'mx-auto'} z-10`}>
                    <HumanGuideCharacter
                      variant={mascotVariant}
                      category={mascotCategory}
                      size="module"
                      showBubble={showMascotBubble}
                    />
                  </div>
                )}
              </div>
            </AnimateOnScroll>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />
    </section>
  )
}

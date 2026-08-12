import AnimateOnScroll from '../animations/AnimateOnScroll'
import { statItems } from '../../data/categoryColors'

export default function StatsBar() {
  return (
    <section className="relative py-14 overflow-hidden bg-gradient-to-r from-[#0f2d6a] via-[#1a52c4] to-[#4338ca]">
      <div className="absolute inset-0 module-hero-pattern opacity-30" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statItems.map((stat, i) => (
            <AnimateOnScroll key={stat.label} variant="fade-up" delay={i * 100}>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-blue-100 font-medium">{stat.label}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

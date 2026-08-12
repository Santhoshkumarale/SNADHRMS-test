import { categoryCardIcon } from '../../data/categoryColors'

interface ModuleCardAccentProps {
  category: string
}

const accentGlow: Record<string, string> = {
  'Core HR': 'from-blue-400/30 via-cyan-300/20 to-blue-500/10',
  'Talent Acquisition': 'from-violet-400/30 via-fuchsia-300/20 to-purple-500/10',
  'Workforce Management': 'from-emerald-400/30 via-teal-300/20 to-green-500/10',
  'Performance & Growth': 'from-amber-400/30 via-orange-300/20 to-rose-500/10',
  'Employee Lifecycle': 'from-rose-400/30 via-pink-300/20 to-red-500/10',
  'Intelligence & Insights': 'from-indigo-400/30 via-violet-300/20 to-purple-500/10',
}

export default function ModuleCardAccent({ category }: ModuleCardAccentProps) {
  const glow = accentGlow[category] ?? accentGlow['Core HR']
  const ring = categoryCardIcon[category] ?? categoryCardIcon['Core HR']

  return (
    <div className="absolute -top-8 -right-8 w-28 h-28 pointer-events-none" aria-hidden="true">
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${glow} module-accent-glow blur-xl`} />
      <div className="absolute inset-3 rounded-full border border-white/60 module-accent-orbit" />
      <span className={`absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${ring} module-accent-dot`} />
      <span className={`absolute bottom-2 right-3 w-1.5 h-1.5 rounded-full ${ring} module-accent-dot-delay`} />
      <span className={`absolute top-1/2 left-1 w-1.5 h-1.5 rounded-full ${ring} module-accent-dot-delay-2`} />
    </div>
  )
}

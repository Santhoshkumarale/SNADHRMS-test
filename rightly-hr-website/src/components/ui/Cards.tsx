import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import HRAssistantMascot from '../mascot/HRAssistantMascot'
import { categoryCardBadge, categoryCardIcon, categoryCardAccent, categoryCardDot } from '../../data/categoryColors'

interface FeatureCardProps {
  title: string
  description: string
  icon?: React.ReactNode
  delay?: number
  colorIndex?: number
}

export default function FeatureCard({ title, description, icon, delay = 0, colorIndex = 0 }: FeatureCardProps) {
  const gradients = [
    'bg-gradient-to-br from-blue-500 to-cyan-400',
    'bg-gradient-to-br from-violet-500 to-purple-400',
    'bg-gradient-to-br from-emerald-500 to-teal-400',
    'bg-gradient-to-br from-amber-500 to-orange-400',
  ]
  const gradient = gradients[colorIndex % gradients.length]

  return (
    <AnimateOnScroll variant="fade-up" delay={delay}>
      <div className="card-glow bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 h-full group relative overflow-hidden">
        {icon && (
          <div className={`w-12 h-12 ${gradient} rounded-xl flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-all duration-300`}>
            {icon}
          </div>
        )}
        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>
    </AnimateOnScroll>
  )
}

interface ModuleCardProps {
  moduleId: string
  name: string
  description: string
  category: string
  icon: React.ReactNode
  features?: string[]
  showExplore?: boolean
  delay?: number
}

export function ModuleCard({ moduleId, name, description, category, icon, features, showExplore = true, delay = 0 }: ModuleCardProps) {
  const badge = categoryCardBadge[category] ?? categoryCardBadge['Core HR']
  const iconBg = categoryCardIcon[category] ?? categoryCardIcon['Core HR']
  const accent = categoryCardAccent[category] ?? categoryCardAccent['Core HR']
  const dot = categoryCardDot[category] ?? categoryCardDot['Core HR']

  return (
    <AnimateOnScroll variant="fade-up" delay={delay}>
      <Link to={`/modules/${moduleId}`} className="card-glow block bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 h-full group relative overflow-hidden">
        <div className="absolute top-3 right-3 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
          <HRAssistantMascot variant={moduleId} category={category} size="mini" />
        </div>
        <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-4 ${badge}`}>
          {category}
        </span>
        <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-all duration-300`}>
          {icon}
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-700 transition-colors">{name}</h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">{description}</p>
        {features && (
          <ul className="space-y-1.5 mb-4">
            {features.slice(0, 3).map((f) => (
              <li key={f} className="text-xs text-slate-500 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                {f}
              </li>
            ))}
          </ul>
        )}
        {showExplore && (
          <span className={`inline-flex items-center gap-1 text-sm font-semibold ${accent} group-hover:gap-2 transition-all`}>
            Explore Module <ArrowRight className="w-4 h-4" />
          </span>
        )}
      </Link>
    </AnimateOnScroll>
  )
}

interface BenefitCardProps {
  title: string
  description: string
  delay?: number
  index?: number
}

const benefitGradients = [
  'bg-gradient-to-br from-blue-500 to-cyan-400',
  'bg-gradient-to-br from-violet-500 to-fuchsia-400',
  'bg-gradient-to-br from-emerald-500 to-teal-400',
  'bg-gradient-to-br from-amber-500 to-orange-400',
  'bg-gradient-to-br from-rose-500 to-pink-400',
  'bg-gradient-to-br from-indigo-500 to-blue-400',
  'bg-gradient-to-br from-teal-500 to-emerald-400',
  'bg-gradient-to-br from-orange-500 to-red-400',
]

export function BenefitCard({ title, description, delay = 0, index = 0 }: BenefitCardProps) {
  const grad = benefitGradients[index % benefitGradients.length]
  return (
    <AnimateOnScroll variant="scale" delay={delay}>
      <div className="card-glow bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 h-full group">
        <div className={`w-11 h-11 ${grad} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
          <span className="text-white font-bold">✓</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>
    </AnimateOnScroll>
  )
}

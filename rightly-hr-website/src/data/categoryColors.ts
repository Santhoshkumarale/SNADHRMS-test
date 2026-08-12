import { moduleCategories } from './modules'
import { publicUrl } from '../utils/publicUrl'

/** Full Tailwind class strings — must NOT be built via string concatenation (Tailwind purge). */

export interface CategoryTheme {
  heroBg: string
  featuresBg: string
  iconBg: string
  barBg: string
  badge: string
  accent: string
  heroImage: string
}

export const categoryThemes: Record<string, CategoryTheme> = {
  'Core HR': {
    heroBg: 'bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#0e7490]',
    featuresBg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
    iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-400',
    barBg: 'bg-gradient-to-r from-blue-500 to-cyan-400',
    badge: 'bg-blue-500/20 text-blue-100 border-blue-300/30',
    accent: 'text-blue-600',
    heroImage: publicUrl('/hero/hero-core-hr.svg'),
  },
  'Talent Acquisition': {
    heroBg: 'bg-gradient-to-br from-[#4c1d95] via-[#6b21a8] to-[#a21caf]',
    featuresBg: 'bg-gradient-to-br from-violet-50 to-fuchsia-50',
    iconBg: 'bg-gradient-to-br from-violet-500 to-fuchsia-400',
    barBg: 'bg-gradient-to-r from-violet-500 to-fuchsia-400',
    badge: 'bg-violet-500/20 text-violet-100 border-violet-300/30',
    accent: 'text-violet-600',
    heroImage: publicUrl('/hero/hero-talent.svg'),
  },
  'Workforce Management': {
    heroBg: 'bg-gradient-to-br from-[#065f46] via-[#0f766e] to-[#0891b2]',
    featuresBg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-400',
    barBg: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    badge: 'bg-emerald-500/20 text-emerald-100 border-emerald-300/30',
    accent: 'text-emerald-600',
    heroImage: publicUrl('/hero/hero-workforce.svg'),
  },
  'Performance & Growth': {
    heroBg: 'bg-gradient-to-br from-[#b45309] via-[#c2410c] to-[#e11d48]',
    featuresBg: 'bg-gradient-to-br from-amber-50 to-orange-50',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-400',
    barBg: 'bg-gradient-to-r from-amber-500 to-orange-400',
    badge: 'bg-amber-500/20 text-amber-100 border-amber-300/30',
    accent: 'text-amber-600',
    heroImage: publicUrl('/hero/hero-performance.svg'),
  },
  'Employee Lifecycle': {
    heroBg: 'bg-gradient-to-br from-[#be123c] via-[#db2777] to-[#e11d48]',
    featuresBg: 'bg-gradient-to-br from-rose-50 to-pink-50',
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-400',
    barBg: 'bg-gradient-to-r from-rose-500 to-pink-400',
    badge: 'bg-rose-500/20 text-rose-100 border-rose-300/30',
    accent: 'text-rose-600',
    heroImage: publicUrl('/hero/hero-lifecycle.svg'),
  },
  'Intelligence & Insights': {
    heroBg: 'bg-gradient-to-br from-[#312e81] via-[#1e3a8a] to-[#5b21b6]',
    featuresBg: 'bg-gradient-to-br from-indigo-50 to-violet-50',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-400',
    barBg: 'bg-gradient-to-r from-indigo-500 to-violet-400',
    badge: 'bg-indigo-500/20 text-indigo-100 border-indigo-300/30',
    accent: 'text-indigo-600',
    heroImage: publicUrl('/hero/hero-insights.svg'),
  },
}

export function getCategoryTheme(category: string): CategoryTheme {
  return categoryThemes[category] ?? categoryThemes['Core HR']
}

/** Card badge styles (light background pages) */
export const categoryCardBadge: Record<string, string> = {
  'Core HR': 'bg-blue-500/15 text-blue-700 border-blue-200',
  'Talent Acquisition': 'bg-violet-500/15 text-violet-700 border-violet-200',
  'Workforce Management': 'bg-emerald-500/15 text-emerald-700 border-emerald-200',
  'Performance & Growth': 'bg-amber-500/15 text-amber-800 border-amber-200',
  'Employee Lifecycle': 'bg-rose-500/15 text-rose-700 border-rose-200',
  'Intelligence & Insights': 'bg-indigo-500/15 text-indigo-700 border-indigo-200',
}

export const categoryCardIcon: Record<string, string> = {
  'Core HR': 'bg-gradient-to-br from-blue-500 to-cyan-400',
  'Talent Acquisition': 'bg-gradient-to-br from-violet-500 to-fuchsia-400',
  'Workforce Management': 'bg-gradient-to-br from-emerald-500 to-teal-400',
  'Performance & Growth': 'bg-gradient-to-br from-amber-500 to-orange-400',
  'Employee Lifecycle': 'bg-gradient-to-br from-rose-500 to-pink-400',
  'Intelligence & Insights': 'bg-gradient-to-br from-indigo-500 to-violet-400',
}

export const categoryCardAccent: Record<string, string> = {
  'Core HR': 'text-blue-600',
  'Talent Acquisition': 'text-violet-600',
  'Workforce Management': 'text-emerald-600',
  'Performance & Growth': 'text-amber-600',
  'Employee Lifecycle': 'text-rose-600',
  'Intelligence & Insights': 'text-indigo-600',
}

export const categoryCardDot: Record<string, string> = {
  'Core HR': 'bg-gradient-to-r from-blue-500 to-cyan-400',
  'Talent Acquisition': 'bg-gradient-to-r from-violet-500 to-fuchsia-400',
  'Workforce Management': 'bg-gradient-to-r from-emerald-500 to-teal-400',
  'Performance & Growth': 'bg-gradient-to-r from-amber-500 to-orange-400',
  'Employee Lifecycle': 'bg-gradient-to-r from-rose-500 to-pink-400',
  'Intelligence & Insights': 'bg-gradient-to-r from-indigo-500 to-violet-400',
}

export const featureIconColors = [
  'bg-gradient-to-br from-blue-500 to-cyan-400',
  'bg-gradient-to-br from-violet-500 to-purple-400',
  'bg-gradient-to-br from-emerald-500 to-teal-400',
  'bg-gradient-to-br from-amber-500 to-orange-400',
]

export const statItems = [
  { value: '18+', label: 'HR Modules' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '40%', label: 'Less Manual HR Work' },
  { value: '500+', label: 'Organizations Ready' },
]

export { moduleCategories }

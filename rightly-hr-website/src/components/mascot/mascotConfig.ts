export type MascotProp =
  | 'clipboard'
  | 'search'
  | 'clock'
  | 'chart'
  | 'cycle'
  | 'brain'
  | 'sparkle'
  | 'mail'
  | 'demo'
  | 'mobile'
  | 'document'
  | 'calendar'
  | 'users'
  | 'gift'
  | 'laptop'
  | 'shield'
  | 'logout'
  | 'dollar'
  | 'target'
  | 'trending'
  | 'spreadsheet'
  | 'home'

export type MascotCategory =
  | 'default'
  | 'Core HR'
  | 'Talent Acquisition'
  | 'Workforce Management'
  | 'Performance & Growth'
  | 'Employee Lifecycle'
  | 'Intelligence & Insights'

export interface MascotTheme {
  primary: string
  secondary: string
  glow: string
  badge: string
  prop: MascotProp
  label: string
  bubbleText?: string
}

export const mascotThemes: Record<MascotCategory, MascotTheme> = {
  default: {
    primary: '#2563eb',
    secondary: '#8b5cf6',
    glow: 'rgba(37, 99, 235, 0.35)',
    badge: 'AI',
    prop: 'sparkle',
    label: 'Righty — Your AI HR Assistant',
    bubbleText: "Hi! I'm Righty ✨",
  },
  'Core HR': {
    primary: '#2563eb',
    secondary: '#06b6d4',
    glow: 'rgba(37, 99, 235, 0.4)',
    badge: 'HR',
    prop: 'clipboard',
    label: 'Core HR Assistant',
  },
  'Talent Acquisition': {
    primary: '#7c3aed',
    secondary: '#d946ef',
    glow: 'rgba(124, 58, 237, 0.4)',
    badge: 'TA',
    prop: 'search',
    label: 'Talent Scout AI',
  },
  'Workforce Management': {
    primary: '#059669',
    secondary: '#14b8a6',
    glow: 'rgba(5, 150, 105, 0.4)',
    badge: 'WF',
    prop: 'clock',
    label: 'Workforce Guide',
  },
  'Performance & Growth': {
    primary: '#d97706',
    secondary: '#f97316',
    glow: 'rgba(217, 119, 6, 0.4)',
    badge: 'PG',
    prop: 'chart',
    label: 'Performance Coach',
  },
  'Employee Lifecycle': {
    primary: '#e11d48',
    secondary: '#ec4899',
    glow: 'rgba(225, 29, 72, 0.4)',
    badge: 'EL',
    prop: 'cycle',
    label: 'Lifecycle Guide',
  },
  'Intelligence & Insights': {
    primary: '#4f46e5',
    secondary: '#8b5cf6',
    glow: 'rgba(79, 70, 229, 0.4)',
    badge: 'AI',
    prop: 'brain',
    label: 'Insights Analyst',
  },
}

/** Page-specific mascot guides */
export const pageMascots = {
  contact: {
    primary: '#0f766e',
    secondary: '#06b6d4',
    glow: 'rgba(15, 118, 110, 0.4)',
    badge: 'Hi',
    prop: 'mail' as MascotProp,
    label: 'Righty Support',
    bubbleText: 'How can we help you?',
  },
  demo: {
    primary: '#7c3aed',
    secondary: '#d946ef',
    glow: 'rgba(124, 58, 237, 0.45)',
    badge: 'Go',
    prop: 'demo' as MascotProp,
    label: 'Demo Guide Righty',
    bubbleText: "Let's explore Rightly HR!",
  },
  about: {
    primary: '#4338ca',
    secondary: '#8b5cf6',
    glow: 'rgba(67, 56, 202, 0.4)',
    badge: 'RH',
    prop: 'users' as MascotProp,
    label: 'Our Story Guide',
    bubbleText: 'Built for modern HR',
  },
  features: {
    primary: '#059669',
    secondary: '#14b8a6',
    glow: 'rgba(5, 150, 105, 0.4)',
    badge: 'FX',
    prop: 'sparkle' as MascotProp,
    label: 'Feature Explorer',
    bubbleText: 'See what we offer',
  },
  benefits: {
    primary: '#d97706',
    secondary: '#f97316',
    glow: 'rgba(217, 119, 6, 0.4)',
    badge: 'Win',
    prop: 'chart' as MascotProp,
    label: 'Value Guide',
    bubbleText: 'Why teams choose us',
  },
  modules: {
    primary: '#1a52c4',
    secondary: '#6366f1',
    glow: 'rgba(26, 82, 196, 0.4)',
    badge: '18',
    prop: 'clipboard' as MascotProp,
    label: 'Module Navigator',
    bubbleText: 'Pick your module!',
  },
  'mobile-app': {
    primary: '#4f46e5',
    secondary: '#06b6d4',
    glow: 'rgba(79, 70, 229, 0.4)',
    badge: 'App',
    prop: 'mobile' as MascotProp,
    label: 'Mobile Righty',
    bubbleText: 'HR in your pocket',
  },
} satisfies Record<string, MascotTheme>

export function getMascotCategory(category?: string): MascotCategory {
  if (!category) return 'default'
  return (category in mascotThemes ? category : 'default') as MascotCategory
}

export type PageMascotKey = keyof typeof pageMascots

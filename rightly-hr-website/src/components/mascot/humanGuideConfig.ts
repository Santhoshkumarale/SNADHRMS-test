import type { PageMascotKey } from '../mascot/mascotConfig'

export interface HumanGuideConfig {
  label: string
  bubbleText: string
  shirt: string
  shirtShadow: string
  pants: string
  hair: string
  skin: string
  skinShadow: string
  /** Use photographic 3D-style asset instead of SVG */
  photo?: string
  headset?: boolean
  glasses?: boolean
  prop?: 'wave' | 'tablet' | 'clipboard' | 'phone' | 'chart'
}

export const humanGuideConfigs: Record<string, HumanGuideConfig> = {
  default: {
    label: 'HR Success Partner',
    bubbleText: 'Welcome to Rightly HR!',
    shirt: '#7c3aed',
    shirtShadow: '#5b21b6',
    pants: '#1e293b',
    hair: '#3d2314',
    skin: '#f5c9a8',
    skinShadow: '#e8a882',
    photo: '/guides/guide-support.png',
    headset: true,
    glasses: true,
    prop: 'wave',
  },
  contact: {
    label: 'Support Specialist',
    bubbleText: 'How can we help you?',
    shirt: '#7c3aed',
    shirtShadow: '#5b21b6',
    pants: '#1e293b',
    hair: '#3d2314',
    skin: '#f5c9a8',
    skinShadow: '#e8a882',
    photo: '/guides/guide-support.png',
    headset: true,
    glasses: true,
  },
  demo: {
    label: 'Demo Specialist',
    bubbleText: "Let's explore Rightly HR!",
    shirt: '#7c3aed',
    shirtShadow: '#5b21b6',
    pants: '#1e293b',
    hair: '#3d2314',
    skin: '#f5c9a8',
    skinShadow: '#e8a882',
    photo: '/guides/guide-support.png',
    headset: true,
    glasses: true,
    prop: 'tablet',
  },
  about: {
    label: 'Our Story Guide',
    bubbleText: 'Built for modern HR teams',
    shirt: '#4338ca',
    shirtShadow: '#312e81',
    pants: '#1e293b',
    hair: '#2c1810',
    skin: '#f0b896',
    skinShadow: '#d4956f',
    glasses: true,
    prop: 'clipboard',
  },
  features: {
    label: 'Feature Explorer',
    bubbleText: 'See what we offer',
    shirt: '#059669',
    shirtShadow: '#047857',
    pants: '#1e293b',
    hair: '#1a1a2e',
    skin: '#c68642',
    skinShadow: '#a66d32',
    glasses: true,
    headset: true,
    prop: 'chart',
  },
  benefits: {
    label: 'Value Advisor',
    bubbleText: 'Why teams choose us',
    shirt: '#ea580c',
    shirtShadow: '#c2410c',
    pants: '#1e293b',
    hair: '#4a3728',
    skin: '#f5c9a8',
    skinShadow: '#e8a882',
    glasses: true,
    prop: 'wave',
  },
  modules: {
    label: 'Module Navigator',
    bubbleText: 'Pick your module!',
    shirt: '#1a52c4',
    shirtShadow: '#1e3a8a',
    pants: '#1e293b',
    hair: '#2c1810',
    skin: '#f0b896',
    skinShadow: '#d4956f',
    headset: true,
    glasses: true,
    prop: 'clipboard',
  },
  'mobile-app': {
    label: 'Mobile HR Guide',
    bubbleText: 'HR in your pocket',
    shirt: '#4f46e5',
    shirtShadow: '#3730a3',
    pants: '#1e293b',
    hair: '#3d2314',
    skin: '#f5c9a8',
    skinShadow: '#e8a882',
    glasses: true,
    prop: 'phone',
  },
}

const categoryGuides: Record<string, Partial<HumanGuideConfig>> = {
  'Core HR': { shirt: '#2563eb', shirtShadow: '#1d4ed8', bubbleText: 'Your HR records ally!' },
  'Talent Acquisition': { shirt: '#7c3aed', shirtShadow: '#6d28d9', bubbleText: 'Find top talent!' },
  'Workforce Management': { shirt: '#059669', shirtShadow: '#047857', bubbleText: 'Track time with ease' },
  'Performance & Growth': { shirt: '#d97706', shirtShadow: '#b45309', bubbleText: 'Grow with clarity' },
  'Employee Lifecycle': { shirt: '#e11d48', shirtShadow: '#be123c', bubbleText: 'Every stage covered' },
  'Intelligence & Insights': { shirt: '#4f46e5', shirtShadow: '#4338ca', bubbleText: 'Data-driven HR' },
}

export function resolveHumanGuide(variant?: string, category?: string): HumanGuideConfig {
  const key = variant ?? 'default'
  const base = humanGuideConfigs[key] ?? humanGuideConfigs.default
  if (category && categoryGuides[category]) {
    return { ...base, ...categoryGuides[category], label: `${category} Guide` }
  }
  return base
}

export type HumanGuideKey = PageMascotKey | 'default'

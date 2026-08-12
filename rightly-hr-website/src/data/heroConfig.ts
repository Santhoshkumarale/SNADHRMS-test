import { publicUrl } from '../utils/publicUrl'

export type HeroVariant = 'brand' | 'violet' | 'emerald' | 'amber' | 'dark' | 'teal'

export interface HeroConfig {
  variant: HeroVariant
  image: string
  imageAlt: string
}

export const heroBackgrounds: Record<HeroVariant, string> = {
  brand: 'bg-gradient-to-br from-[#0f2d6a] via-[#1a52c4] to-[#4338ca]',
  violet: 'bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#a21caf]',
  emerald: 'bg-gradient-to-br from-[#065f46] via-[#0d9488] to-[#0891b2]',
  amber: 'bg-gradient-to-br from-[#b45309] via-[#ea580c] to-[#e11d48]',
  dark: 'bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#312e81]',
  teal: 'bg-gradient-to-br from-[#134e4a] via-[#0f766e] to-[#1d4ed8]',
}

export const pageHeroes: Record<string, HeroConfig> = {
  modules: { variant: 'brand', image: publicUrl('/hero/hero-modules.svg'), imageAlt: 'HRMS modules dashboard illustration' },
  about: { variant: 'violet', image: publicUrl('/hero/hero-about.svg'), imageAlt: 'About Rightly HR team illustration' },
  features: { variant: 'emerald', image: publicUrl('/hero/hero-features.svg'), imageAlt: 'Platform features illustration' },
  benefits: { variant: 'amber', image: publicUrl('/hero/hero-benefits.svg'), imageAlt: 'HR benefits illustration' },
  contact: { variant: 'teal', image: publicUrl('/hero/hero-contact.svg'), imageAlt: 'Contact us illustration' },
  demo: { variant: 'violet', image: publicUrl('/hero/hero-demo.svg'), imageAlt: 'Request a demo illustration' },
  mobileApp: { variant: 'dark', image: publicUrl('/hero/hero-mobile-app.svg'), imageAlt: 'Rightly HR mobile app illustration' },
}

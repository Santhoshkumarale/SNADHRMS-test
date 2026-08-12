import type { MascotProp, MascotTheme } from './mascotConfig'
import { getMascotCategory, mascotThemes, pageMascots } from './mascotConfig'

export interface ModuleMascotOverride {
  badge: string
  label: string
  prop: MascotProp
  bubbleText?: string
}

/** Unique mascot identity per HRMS module (18 modules) */
export const moduleMascotOverrides: Record<string, ModuleMascotOverride> = {
  'employee-management': { badge: 'EM', label: 'Profile Pal', prop: 'users', bubbleText: 'Your HR records ally!' },
  'organization-management': { badge: 'ORG', label: 'Org Architect', prop: 'clipboard', bubbleText: 'Structure made simple' },
  recruitment: { badge: 'ATS', label: 'Hire Helper', prop: 'search', bubbleText: 'Find top talent!' },
  onboarding: { badge: 'OB', label: 'Welcome Guide', prop: 'users', bubbleText: 'Great first day ahead!' },
  attendance: { badge: 'IN', label: 'Time Keeper', prop: 'clock', bubbleText: 'Clock in with ease' },
  timesheet: { badge: 'TS', label: 'Hours Tracker', prop: 'spreadsheet', bubbleText: 'Log every hour' },
  leave: { badge: 'LV', label: 'Leave Buddy', prop: 'calendar', bubbleText: 'Plan time off smartly' },
  wfh: { badge: 'WFH', label: 'Remote Guide', prop: 'home', bubbleText: 'Work from anywhere' },
  'comp-off': { badge: 'CO', label: 'Comp-Off Pal', prop: 'gift', bubbleText: 'Fair time, tracked' },
  compensation: { badge: 'PAY', label: 'Pay Advisor', prop: 'dollar', bubbleText: 'Secure comp data' },
  performance: { badge: 'PM', label: 'Goal Coach', prop: 'target', bubbleText: 'Grow with clarity' },
  appraisal: { badge: 'APR', label: 'Review Guide', prop: 'trending', bubbleText: 'Reviews made fair' },
  documents: { badge: 'DOC', label: 'Doc Keeper', prop: 'document', bubbleText: 'Files always safe' },
  assets: { badge: 'AST', label: 'Asset Tracker', prop: 'laptop', bubbleText: 'Track every device' },
  'no-due': { badge: 'ND', label: 'Clearance Bot', prop: 'shield', bubbleText: 'Smooth exits' },
  offboarding: { badge: 'EX', label: 'Exit Guide', prop: 'logout', bubbleText: 'Respectful farewells' },
  reports: { badge: 'RPT', label: 'Insight Scout', prop: 'chart', bubbleText: 'Data tells the story' },
  ai: { badge: 'AI', label: 'Smart Analyst', prop: 'brain', bubbleText: 'Ask me anything!' },
}

export function resolveMascotTheme(variant?: string, category?: string): MascotTheme & { themeKey: string } {
  const key = variant ?? 'default'

  if (key in pageMascots) {
    return { ...pageMascots[key as keyof typeof pageMascots], themeKey: key }
  }

  if (key in moduleMascotOverrides) {
    const base = mascotThemes[getMascotCategory(category)]
    return { ...base, ...moduleMascotOverrides[key], themeKey: key }
  }

  const cat = getMascotCategory(key in mascotThemes ? key : category)
  return { ...mascotThemes[cat], themeKey: cat }
}

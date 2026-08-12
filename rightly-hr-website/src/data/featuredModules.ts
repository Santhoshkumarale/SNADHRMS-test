/** Modules that use the Righty mascot on their detail-page hero header. */
export const featuredModuleIds = new Set([
  'recruitment',
  'onboarding',
  'attendance',
  'leave',
  'performance',
  'ai',
])

export function isFeaturedModule(moduleId: string): boolean {
  return featuredModuleIds.has(moduleId)
}

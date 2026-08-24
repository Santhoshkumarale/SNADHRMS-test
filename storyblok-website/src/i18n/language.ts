/** Storyblok default language has no code in `language_codes`. */
export const DEFAULT_LANGUAGE = ''

export type SiteLanguage = {
  code: string
  label: string
}

const LANGUAGE_LABELS: Record<string, string> = {
  '': 'EN',
  en: 'EN',
  es: 'ES',
  de: 'DE',
  fr: 'FR',
  it: 'IT',
  pt: 'PT',
  nl: 'NL',
  pl: 'PL',
  ja: 'JA',
  zh: 'ZH',
  ar: 'AR',
}

export function languageLabel(code: string): string {
  const key = code.trim().toLowerCase()
  return LANGUAGE_LABELS[key] || key.toUpperCase() || 'EN'
}

export function buildLanguages(codes: string[] = []): SiteLanguage[] {
  const extras = codes
    .map((code) => code.trim().toLowerCase())
    .filter(Boolean)
    .filter((code, index, list) => list.indexOf(code) === index)

  return [
    { code: DEFAULT_LANGUAGE, label: languageLabel(DEFAULT_LANGUAGE) },
    ...extras.map((code) => ({ code, label: languageLabel(code) })),
  ]
}

export function isSupportedLanguage(code: string | undefined, languages: SiteLanguage[]): boolean {
  if (!code) return false
  return languages.some((item) => item.code === code)
}

/** Strip a leading locale segment (`/es/about` → `/about`). */
export function stripLanguagePrefix(pathname: string, languages: SiteLanguage[]): string {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return '/'

  const first = parts[0].toLowerCase()
  if (!isSupportedLanguage(first, languages) || first === DEFAULT_LANGUAGE) {
    return pathname.startsWith('/') ? pathname : `/${pathname}`
  }

  const rest = parts.slice(1).join('/')
  return rest ? `/${rest}` : '/'
}

/** Read locale from the first path segment when it matches a configured language. */
export function languageFromPath(pathname: string, languages: SiteLanguage[]): string {
  const first = pathname.split('/').filter(Boolean)[0]?.toLowerCase()
  if (!first || first === 'en') return DEFAULT_LANGUAGE
  return isSupportedLanguage(first, languages) ? first : DEFAULT_LANGUAGE
}

/** Prefix an internal path with the active language (`es` + `/about` → `/es/about`). */
export function localizePath(path: string, language: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) return path
  if (path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) return path

  const [pathnamePart, hash = ''] = path.split('#')
  const [pathname, search = ''] = pathnamePart.split('?')
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  let clean = normalized.replace(/\/+$/, '') || '/'
  const hashSuffix = hash ? `#${hash}` : ''
  const searchSuffix = search ? `?${search}` : ''

  // Idempotent: `/es/about` + language `es` stays `/es/about`
  if (language && (clean === `/${language}` || clean.startsWith(`/${language}/`))) {
    return `${clean}${searchSuffix}${hashSuffix}`
  }

  if (!language) {
    return `${clean === '/' ? '/' : clean}${searchSuffix}${hashSuffix}`
  }

  if (clean === '/') {
    return `/${language}${searchSuffix}${hashSuffix}`
  }

  return `/${language}${clean}${searchSuffix}${hashSuffix}`
}

export function languageFromSearch(search: string): string | null {
  const params = new URLSearchParams(search)
  const fromEditor = params.get('_storyblok_lang')
  if (fromEditor != null) {
    const code = fromEditor.trim().toLowerCase()
    return code === 'default' || code === 'en' ? DEFAULT_LANGUAGE : code
  }

  const fromQuery = params.get('language') || params.get('lang')
  if (fromQuery != null) {
    const code = fromQuery.trim().toLowerCase()
    return code === 'default' || code === 'en' ? DEFAULT_LANGUAGE : code
  }

  return null
}

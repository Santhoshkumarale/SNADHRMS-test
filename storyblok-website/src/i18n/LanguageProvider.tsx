import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { hasStoryblokToken, loadSpaceLanguages } from '../services/storyblok'
import {
  DEFAULT_LANGUAGE,
  buildLanguages,
  isSupportedLanguage,
  languageFromPath,
  languageFromSearch,
  localizePath,
  stripLanguagePrefix,
  type SiteLanguage,
} from './language'

type LanguageContextValue = {
  language: string
  languages: SiteLanguage[]
  ready: boolean
  localize: (path: string) => string
  setLanguage: (code: string) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const FALLBACK_LANGUAGES = buildLanguages(['es', 'de'])

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [languages, setLanguages] = useState<SiteLanguage[]>(FALLBACK_LANGUAGES)
  const [ready, setReady] = useState(!hasStoryblokToken())

  useEffect(() => {
    let cancelled = false

    loadSpaceLanguages()
      .then((codes) => {
        if (cancelled) return
        setLanguages(codes.length ? buildLanguages(codes) : FALLBACK_LANGUAGES)
        setReady(true)
      })
      .catch(() => {
        if (cancelled) return
        setLanguages(FALLBACK_LANGUAGES)
        setReady(true)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const languageFromUrl = useMemo(() => {
    const fromSearch = languageFromSearch(location.search)
    if (fromSearch != null && (fromSearch === DEFAULT_LANGUAGE || isSupportedLanguage(fromSearch, languages))) {
      return fromSearch
    }
    return languageFromPath(location.pathname, languages)
  }, [languages, location.pathname, location.search])

  const [language, setLanguageState] = useState(languageFromUrl)

  useEffect(() => {
    setLanguageState(languageFromUrl)
  }, [languageFromUrl])

  useEffect(() => {
    document.documentElement.lang = language || 'en'
  }, [language])

  const localize = useCallback((path: string) => localizePath(path, language), [language])

  const setLanguage = useCallback(
    (code: string) => {
      const next = code === 'en' ? DEFAULT_LANGUAGE : code
      if (next !== DEFAULT_LANGUAGE && !isSupportedLanguage(next, languages)) return

      const barePath = stripLanguagePrefix(location.pathname, languages)
      const nextPath = localizePath(barePath, next)
      setLanguageState(next)
      navigate(`${nextPath}${location.search}${location.hash}`, { replace: false })
    },
    [languages, location.hash, location.pathname, location.search, navigate],
  )

  const value = useMemo(
    () => ({
      language,
      languages,
      ready,
      localize,
      setLanguage,
    }),
    [language, languages, localize, ready, setLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

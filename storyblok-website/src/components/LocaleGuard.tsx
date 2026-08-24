import { Navigate, Outlet, useParams } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageProvider'
import { DEFAULT_LANGUAGE, isSupportedLanguage } from '../i18n/language'
import NotFound from '../pages/NotFound'

/** Guards `/:lang/...` so only Storyblok language codes (e.g. es, de) match. */
export default function LocaleGuard() {
  const { lang } = useParams()
  const { languages, ready } = useLanguage()
  const code = (lang || '').toLowerCase()

  if (!ready) {
    return null
  }

  if (!code || code === 'en' || code === DEFAULT_LANGUAGE) {
    return <Navigate to="/" replace />
  }

  if (!isSupportedLanguage(code, languages)) {
    return <NotFound />
  }

  return <Outlet />
}

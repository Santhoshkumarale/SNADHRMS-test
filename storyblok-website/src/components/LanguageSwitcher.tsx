import { useLanguage } from '../i18n/LanguageProvider'

export default function LanguageSwitcher() {
  const { language, languages, setLanguage } = useLanguage()

  if (languages.length < 2) return null

  return (
    <div className="language-switcher" role="group" aria-label="Language">
      {languages.map((item) => {
        const active = item.code === language
        return (
          <button
            key={item.code || 'default'}
            type="button"
            className={`language-option ${active ? 'is-active' : ''}`}
            aria-pressed={active}
            onClick={() => setLanguage(item.code)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

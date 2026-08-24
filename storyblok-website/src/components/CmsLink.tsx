import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageProvider'

type Props = {
  href?: string
  className?: string
  children: ReactNode
}

export default function CmsLink({ href, className, children }: Props) {
  const { localize } = useLanguage()

  if (!href) return null

  if (href.startsWith('http://') || href.startsWith('https://')) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link to={localize(href)} className={className}>
      {children}
    </Link>
  )
}

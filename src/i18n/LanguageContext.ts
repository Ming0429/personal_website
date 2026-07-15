import { createContext, useContext } from 'react'
import type { Locale, SiteContent } from './siteContent'

export interface LanguageValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  content: SiteContent
}

export const LanguageContext = createContext<LanguageValue | null>(null)

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used within LanguageProvider')
  return value
}

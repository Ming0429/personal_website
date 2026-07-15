import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'
import { siteContent, type Locale, type SiteContent } from './siteContent'

const STORAGE_KEY = 'portfolio-locale'

interface LanguageValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  content: SiteContent
}

const LanguageContext = createContext<LanguageValue | null>(null)

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh' || saved === 'en') return saved
  } catch {
    return 'zh'
  }
  try {
    return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'zh'
  } catch {
    return 'zh'
  }
}

export function LanguageProvider({ children }: PropsWithChildren) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)
  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The in-memory selection still works when storage is unavailable.
    }
  }
  const value = useMemo(() => ({ locale, setLocale, content: siteContent[locale] }), [locale])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used within LanguageProvider')
  return value
}

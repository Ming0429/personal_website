import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { LanguageContext } from './LanguageContext'
import { siteContent, type Locale } from './siteContent'

const STORAGE_KEY = 'portfolio-locale'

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
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
  }, [locale])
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

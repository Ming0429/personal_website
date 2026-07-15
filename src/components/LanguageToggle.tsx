import { useLanguage } from '../i18n/LanguageContext'

export function LanguageToggle() {
  const { locale, setLocale, content } = useLanguage()

  return (
    <div className="language-toggle" role="group" aria-label={content.languageLabel}>
      <button type="button" aria-pressed={locale === 'zh'} onClick={() => setLocale('zh')}>
        中文
      </button>
      <button type="button" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>
        EN
      </button>
    </div>
  )
}

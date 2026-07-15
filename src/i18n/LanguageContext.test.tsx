import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useLanguage } from './LanguageContext'
import { LanguageProvider } from './LanguageProvider'

function Probe() {
  const { locale, setLocale, content } = useLanguage()
  return (
    <div>
      <span>{locale}</span>
      <span>{content.hero.role}</span>
      <button onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}>switch</button>
    </div>
  )
}

describe('LanguageProvider', () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('uses English for an English browser and persists a manual switch', () => {
    vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('en-US')
    render(<LanguageProvider><Probe /></LanguageProvider>)
    expect(screen.getByText('en')).toBeInTheDocument()
    expect(screen.getByText('AI Full-Stack Engineer, Frontend Focus')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'switch' }))
    expect(screen.getByText('zh')).toBeInTheDocument()
    expect(localStorage.getItem('portfolio-locale')).toBe('zh')
  })

  it('falls back to Chinese when storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('fr-FR')
    render(<LanguageProvider><Probe /></LanguageProvider>)
    expect(screen.getByText('zh')).toBeInTheDocument()
    expect(screen.getByText('AI 全栈工程师（偏前端）')).toBeInTheDocument()
  })

  it('falls back to Chinese when browser-language detection throws', () => {
    vi.spyOn(window.navigator, 'language', 'get').mockImplementation(() => { throw new Error('blocked') })
    render(<LanguageProvider><Probe /></LanguageProvider>)
    expect(screen.getByText('zh')).toBeInTheDocument()
    expect(screen.getByText('AI 全栈工程师（偏前端）')).toBeInTheDocument()
  })

  it('keeps a manual switch in memory when storage writes throw', () => {
    vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('en-US')
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    render(<LanguageProvider><Probe /></LanguageProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'switch' }))
    expect(screen.getByText('zh')).toBeInTheDocument()
    expect(screen.getByText('AI 全栈工程师（偏前端）')).toBeInTheDocument()
  })
})

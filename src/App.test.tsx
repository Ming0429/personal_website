import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'

class IntersectionObserverStub {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

describe('App recruiter landing page', () => {
  beforeEach(() => {
    localStorage.setItem('portfolio-locale', 'zh')
    vi.stubGlobal('IntersectionObserver', IntersectionObserverStub)
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
  })

  function renderApp() {
    return render(
      <LanguageProvider>
        <App />
      </LanguageProvider>,
    )
  }

  it('renders the recruiter headline immediately without a canvas', () => {
    const { container } = renderApp()

    expect(container.querySelector('canvas')).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '让 AI 视频能力成为稳定、可交付的产品。' }),
    ).toBeVisible()
  })

  it('provides five recruiter navigation links and direct hero actions', () => {
    renderApp()

    const navigation = screen.getByRole('navigation')
    expect(within(navigation).getAllByRole('link')).toHaveLength(5)
    expect(screen.getByText('AI 全栈工程师（偏前端）')).toBeVisible()
    expect(screen.getByRole('link', { name: '查看项目' })).toHaveAttribute('href', '#work')
    expect(screen.getByRole('link', { name: '联系我' })).toHaveAttribute(
      'href',
      'mailto:17611768486@163.com',
    )
  })
})

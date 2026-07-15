import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { LanguageProvider } from './i18n/LanguageProvider'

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

  it('renders desensitized case studies with only the public product link', () => {
    const { container } = renderApp()

    expect(
      screen.getByRole('heading', { name: 'AI 创意内容生产与信息流运营平台' }),
    ).toBeVisible()
    expect(screen.getByRole('heading', { name: '素材智能分析平台' })).toBeVisible()

    const productLink = screen.getByRole('link', { name: '访问在线产品' })
    expect(productLink).toHaveAttribute('href', 'https://material.minlya.com')
    expect(productLink).toHaveAttribute('target', '_blank')
    expect(productLink).toHaveAttribute('rel', expect.stringContaining('noreferrer'))

    expect(container).not.toHaveTextContent('17611768486')
    expect(container).not.toHaveTextContent('guojiaming0429@gmail.com')
    expect(container).not.toHaveTextContent('下载简历')
    expect(container).not.toHaveTextContent('Download Resume')
  })

  it('presents four factual capability groups without progress bars', () => {
    renderApp()

    expect(screen.getByRole('heading', { name: '前端工程' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Node.js 后端' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'AI 与多媒体' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Python 后端' })).toBeVisible()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('shows the current role and education in the experience timeline', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        name: '北京亿玛在线｜前端工程师 · AI 视频与信息流业务',
      }),
    ).toBeVisible()
    expect(
      screen.getByRole('heading', { name: '黑龙江科技大学｜计算机科学与技术｜本科' }),
    ).toBeVisible()
  })

  it('uses only the approved email address and offers no phone, social, or resume action', () => {
    const { container } = renderApp()
    const mailLinks = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]'))

    expect(mailLinks.length).toBeGreaterThan(0)
    expect(mailLinks.every((link) => link.getAttribute('href') === 'mailto:17611768486@163.com')).toBe(true)
    expect(screen.getByRole('link', { name: '发送邮件' })).toHaveAttribute(
      'href',
      'mailto:17611768486@163.com',
    )
    expect(container).not.toHaveTextContent('17611768486')
    expect(container).not.toHaveTextContent('guojiaming0429@gmail.com')
    expect(container).not.toHaveTextContent('下载简历')
    expect(container).not.toHaveTextContent('Download Resume')
  })
})

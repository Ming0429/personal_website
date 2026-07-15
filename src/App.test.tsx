import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import entryDocument from '../index.html?raw'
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
    const workSection = container.querySelector('#work')

    expect(
      screen.getByRole('heading', { name: 'AI 创意内容生产与信息流运营平台' }),
    ).toBeVisible()
    expect(screen.getByRole('heading', { name: '素材智能分析平台' })).toBeVisible()

    const productLink = screen.getByRole('link', { name: '访问在线产品' })
    expect(productLink).toHaveAttribute('href', 'https://material.minlya.com')
    expect(productLink).toHaveAttribute('target', '_blank')
    expect(productLink).toHaveAttribute('rel', expect.stringContaining('noreferrer'))

    expect(workSection).not.toHaveTextContent('17611768486')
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
    expect(screen.getByRole('link', { name: '17611768486@163.com' })).toHaveAttribute(
      'href',
      'mailto:17611768486@163.com',
    )
    expect(container).toHaveTextContent('17611768486@163.com')
    expect(container).not.toHaveTextContent('guojiaming0429@gmail.com')
    expect(container).not.toHaveTextContent('下载简历')
    expect(container).not.toHaveTextContent('Download Resume')
  })

  it('rejects phone, social, placeholder, resume, and download link targets', () => {
    const { container } = renderApp()
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>('a'))
    const hrefs = links.map((link) => link.getAttribute('href') ?? '')
    const forbiddenTarget = /^(?:$|tel:|javascript:|#$)|(?:example|linkedin|github|twitter|weibo|zhihu|xiaohongshu|douyin)\.com|(?:^|\/\/)(?:www\.)?x\.com|(?:resume|cv|download)(?:[./?#_-]|$)/i

    expect(hrefs.some((href) => forbiddenTarget.test(href))).toBe(false)
    expect(links.some((link) => link.hasAttribute('download'))).toBe(false)

    const externalLinks = links.filter((link) => /^https?:\/\//.test(link.getAttribute('href') ?? ''))
    expect(externalLinks).toHaveLength(1)
    expect(externalLinks[0]).toHaveAttribute('href', 'https://material.minlya.com')
    expect(externalLinks[0]).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
    expect(externalLinks[0]).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })

  it('switches every recruiter-facing section to English and back to Chinese', () => {
    renderApp()

    const chineseButton = screen.getByRole('button', { name: '中文' })
    const englishButton = screen.getByRole('button', { name: 'EN' })
    expect(chineseButton).toHaveAttribute('aria-pressed', 'true')
    expect(englishButton).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(englishButton)

    expect(englishButton).toHaveAttribute('aria-pressed', 'true')
    expect(chineseButton).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    expect(screen.getByRole('heading', { name: 'Turning AI video capabilities into reliable, shippable products.' })).toBeVisible()
    expect(within(screen.getByRole('navigation')).getByRole('link', { name: 'Work' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'View Live Product' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'What I Build With' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Eclicks｜Frontend Engineer · AI Video & Performance Marketing' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Let’s build the next AI product' })).toBeVisible()

    fireEvent.click(chineseButton)

    expect(chineseButton).toHaveAttribute('aria-pressed', 'true')
    expect(englishButton).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement).toHaveAttribute('lang', 'zh-CN')
    expect(screen.getByText('AI 全栈工程师（偏前端）')).toBeVisible()
  })

  it('loads no remote scripts, stylesheets, images, or fonts', () => {
    expect(entryDocument).not.toMatch(
      /<(?:link|script|img)\b[^>]*(?:href|src)=["']https?:\/\//i,
    )
  })

  it('keeps the compact navigation on one row without overlapping controls', () => {
    const { container } = renderApp()
    const navbar = container.querySelector('.navbar')
    const links = container.querySelector('.navbar__links')

    expect(navbar).toHaveStyle({ flexDirection: 'row' })
    expect(links).toHaveStyle({ minWidth: '0', overflowX: 'auto' })
    expect(links).toHaveAttribute(
      'style',
      expect.stringContaining('flex-wrap: nowrap'),
    )
  })

  it('keeps the navigation fixed at narrow viewport widths', () => {
    const { container } = renderApp()

    expect(container.querySelector('.site-header')).toHaveStyle({ position: 'fixed' })
  })

  it('does not give the single page navigation a stale English-only label', () => {
    renderApp()

    expect(screen.getByRole('navigation')).not.toHaveAttribute('aria-label')
  })
})

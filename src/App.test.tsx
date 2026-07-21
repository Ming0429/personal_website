import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import entryDocument from '../index.html?raw'
import App from './App'
import { PUBLIC_EMAIL } from './lib/contact'

class IntersectionObserverStub {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

describe('App recruiter landing page', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', IntersectionObserverStub)
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
  })

  function renderApp() {
    document.documentElement.lang = 'zh-CN'
    return render(<App />)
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
    expect(screen.getByText('全栈工程师（偏前端）')).toBeVisible()
    expect(screen.getByRole('link', { name: '查看项目' })).toHaveAttribute('href', '#work')
    expect(
      screen.getByRole('button', { name: `联系我 · ${PUBLIC_EMAIL}` }),
    ).toBeVisible()
  })

  it('copies the approved email from both contact actions and announces the exact address', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })
    renderApp()

    const heroCopy = screen.getByRole('button', {
      name: `联系我 · ${PUBLIC_EMAIL}`,
    })
    const contactCopy = screen.getByRole('button', {
      name: `复制邮箱 ${PUBLIC_EMAIL}`,
    })

    expect(heroCopy.querySelector('svg')).toBeInTheDocument()
    expect(contactCopy.querySelector('svg')).toBeInTheDocument()

    fireEvent.click(heroCopy)

    expect(writeText).toHaveBeenCalledWith(PUBLIC_EMAIL)
    expect(
      await screen.findByRole('status'),
    ).toHaveTextContent(`邮箱已复制：${PUBLIC_EMAIL}`)
    expect(await screen.findByRole('status')).toHaveClass('copy-toast')
    expect(screen.getByRole('button', { name: `复制邮箱 ${PUBLIC_EMAIL}` })).toHaveClass(
      'contact__copy-button',
    )
    expect(document.querySelector('.capability--featured')).toBeInTheDocument()

    fireEvent.click(contactCopy)
    expect(writeText).toHaveBeenCalledTimes(2)
  })

  it('falls back to a temporary text area when the Clipboard API rejects', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) },
    })
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn().mockReturnValue(true),
    })
    renderApp()

    fireEvent.click(
      screen.getByRole('button', { name: `联系我 · ${PUBLIC_EMAIL}` }),
    )

    expect(await screen.findByRole('status')).toHaveTextContent(
      `邮箱已复制：${PUBLIC_EMAIL}`,
    )
    expect(document.execCommand).toHaveBeenCalledWith('copy')
  })

  it('keeps the exact email visible when every copy method fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) },
    })
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn().mockReturnValue(false),
    })
    renderApp()

    fireEvent.click(
      screen.getByRole('button', { name: `联系我 · ${PUBLIC_EMAIL}` }),
    )

    expect(await screen.findByRole('status')).toHaveTextContent(
      `复制失败，请手动复制：${PUBLIC_EMAIL}`,
    )
  })

  it('falls back when the Clipboard API never settles', async () => {
    vi.useFakeTimers()
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn(() => new Promise<void>(() => undefined)) },
    })
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn().mockReturnValue(true),
    })
    renderApp()

    fireEvent.click(
      screen.getByRole('button', { name: `联系我 · ${PUBLIC_EMAIL}` }),
    )
    await vi.advanceTimersByTimeAsync(1000)

    expect(document.execCommand).toHaveBeenCalledWith('copy')
    expect(screen.getByRole('status')).toHaveTextContent(
      `邮箱已复制：${PUBLIC_EMAIL}`,
    )
    vi.useRealTimers()
  })

  it('renders desensitized case studies with only the public product link', () => {
    const { container } = renderApp()
    const workSection = container.querySelector('#work')

    expect(
      screen.getByRole('heading', { name: 'AI 创意内容生产与信息流运营平台' }),
    ).toBeVisible()
    expect(screen.getByRole('heading', { name: '素材智能分析平台' })).toBeVisible()

    const productLink = screen.getByRole('link', {
      name: '访问在线产品 material.minlya.com',
    })
    expect(productLink).toHaveAttribute('href', 'https://material.minlya.com')
    expect(productLink).toHaveAttribute('target', '_blank')
    expect(productLink).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(productLink).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
    expect(within(productLink).getByText('material.minlya.com')).toHaveClass(
      'case-study__link-domain',
    )

    expect(workSection).not.toHaveTextContent('17611768486')
    expect(container).not.toHaveTextContent('guojiaming0429@gmail.com')
    expect(container).not.toHaveTextContent('下载简历')
    expect(container).not.toHaveTextContent('Download Resume')
  })

  it('positions frontend engineering as the primary capability from the updated resume', () => {
    renderApp()

    const capabilities = screen.getAllByRole('article').filter((article) =>
      article.classList.contains('capability'),
    )

    expect(capabilities).toHaveLength(5)
    expect(within(capabilities[0]).getByRole('heading', { name: '前端工程' })).toBeVisible()
    expect(capabilities[0]).toHaveClass('capability--featured')
    expect(screen.getByRole('heading', { name: 'AI 编程工程' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Next.js / Python 实践（AI 辅助）' })).toBeVisible()
  })

  it('uses resume-accurate project positioning without full-stack overclaims', () => {
    const { container } = renderApp()

    expect(container).toHaveTextContent('公司核心项目 · 前端核心研发')
    expect(container).toHaveTextContent('个人项目 · AI 协作开发')
    expect(container).toHaveTextContent('代码主要由 AI 辅助生成')
    expect(container).not.toHaveTextContent('独立全栈开发')
    expect(container).not.toHaveTextContent('独立完成产品设计、前端、FastAPI 后端')
    expect(container).not.toHaveTextContent('13796837809')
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
    expect(screen.getByLabelText(`邮箱 ${PUBLIC_EMAIL}`)).toHaveTextContent(PUBLIC_EMAIL)
    expect(document.querySelector('a[href^="mailto:"]')).not.toBeInTheDocument()
    expect(container).toHaveTextContent(PUBLIC_EMAIL)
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

  it('loads no remote scripts, stylesheets, images, or fonts', () => {
    expect(entryDocument).not.toMatch(
      /<(?:link|script|img)\b[^>]*(?:href|src)=["']https?:\/\//i,
    )
  })

  it('describes the portfolio as Chinese-only in page metadata', () => {
    const entryPage = new DOMParser().parseFromString(entryDocument, 'text/html')
    const expectedDescription =
      '郭家铭的中文招聘作品集，聚焦 AI 全栈、前端工程与 AI 视频产品交付，展示核心项目、技术能力和工作经历。'

    expect(entryDocument).not.toContain('中英双语')
    expect(
      entryPage.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toBe(expectedDescription)
    expect(
      entryPage.querySelector('meta[property="og:description"]')?.getAttribute('content'),
    ).toBe(expectedDescription)
    expect(entryPage.title).toBe('郭家铭｜全栈工程师（偏前端）')
    expect(
      entryPage.querySelector('meta[property="og:title"]')?.getAttribute('content'),
    ).toBe('郭家铭｜全栈工程师（偏前端）')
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

  it('renders as a Chinese-only site without language controls', () => {
    renderApp()

    expect(document.documentElement).toHaveAttribute('lang', 'zh-CN')
    expect(screen.queryByRole('button', { name: '中文' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'EN' })).not.toBeInTheDocument()
    expect(screen.queryByText('郭家铭｜全栈工程师（偏前端）')).not.toBeInTheDocument()
    expect(screen.getByText('全栈工程师（偏前端）')).toBeVisible()
  })

  it('enables scroll reveal only after the observer is available', () => {
    const { container } = renderApp()
    const work = container.querySelector('#work')

    expect(document.documentElement).toHaveClass('reveal-enabled')
    expect(work).toHaveClass('reveal-pending')
  })

  it('keeps every section immediately visible when reduced motion is requested', () => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
    const { container } = renderApp()

    expect(document.documentElement).not.toHaveClass('reveal-enabled')
    expect(container.querySelector('#work')).not.toHaveClass('reveal-pending')
  })
})

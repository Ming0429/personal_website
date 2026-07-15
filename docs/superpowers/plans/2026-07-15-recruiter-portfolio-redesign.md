# Recruiter Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current dark, WebGL-heavy example portfolio with a fast bilingual recruiter portfolio using the approved glacier-glass visual system and resume-based content.

**Architecture:** Keep the site as a single Vite/React page. Store all Chinese and English content in one typed local content module, expose locale state through a small context, and render focused section components over a CSS-only ambient background. Remove the unused query abstraction and the complete Three.js stack so the first paint never waits for WebGL.

**Tech Stack:** React 19, TypeScript 6, Vite 8, Tailwind CSS 4, Framer Motion 12, Vitest 4, Testing Library.

## Global Constraints

- The audience is recruiters; the page must communicate role fit within 20 seconds.
- Use the approved glacier-glass palette: mist white, pale ice blue, soft violet, cobalt blue, and dark blue-gray text. Do not use a black theme.
- Remove Three.js, React Three Fiber, Drei, postprocessing, WebGL Canvas, and mouse-driven 3D card tilt.
- The first paint must show readable content on a light background without waiting for a dynamic import.
- Provide complete Chinese and English copy with an instant language toggle and remembered selection.
- Default from the browser language; fall back to Chinese when detection or storage fails.
- Company project content must be text-only and desensitized; no internal screenshots, customer data, internal URLs, or sensitive configuration.
- The public personal project must link to `https://material.minlya.com` in a new tab.
- The only public contact address is `17611768486@163.com`.
- Do not render a phone number, the old email address, or a resume download link.
- Respect `prefers-reduced-motion`; core content must never depend on animation to become visible.
- Support 375px, 768px, 1024px, and 1440px widths without horizontal scrolling.
- Keep every interactive target at least 44px high and provide visible keyboard focus.

---

## File Map

### Create

- `src/i18n/siteContent.ts` - locale types and all recruiter-facing Chinese/English copy.
- `src/i18n/LanguageContext.tsx` - locale detection, persistence, provider, and hook.
- `src/i18n/LanguageContext.test.tsx` - locale detection, switching, and storage fallback tests.
- `src/components/AmbientBackdrop.tsx` - CSS-only glacier background decoration.
- `src/components/LanguageToggle.tsx` - accessible Chinese/English switch.
- `src/components/ProofStrip.tsx` - three recruiter proof points.
- `src/components/CaseStudyCard.tsx` - semantic case-study presentation.
- `src/sections/CaseStudies.tsx` - company and personal project cases.
- `src/sections/Capabilities.tsx` - four factual skill groups.
- `src/sections/Experience.tsx` - concise work and education timeline.
- `src/App.test.tsx` - bilingual, privacy, external-link, navigation, and reduced-motion integration tests.

### Modify

- `src/main.tsx` - replace React Query provider with `LanguageProvider`.
- `src/App.tsx` - assemble the new recruiter funnel.
- `src/styles/index.css` - replace dark tokens and glass utilities with the glacier design system and responsive rules.
- `src/components/Navbar.tsx` - new five-section navigation and language switch.
- `src/sections/Hero.tsx` - immediate light first paint and recruiter-focused content.
- `src/sections/Contact.tsx` - email-only recruiter contact.
- `src/lib/useMediaPref.ts` - keep reduced-motion behavior and use a pointer-capability query for optional parallax.
- `index.html` - Chinese-first metadata and bilingual recruiter description.
- `package.json` / `package-lock.json` - remove Three.js, React Query, and related packages no longer used.
- `README.md` - describe the new recruiter portfolio and current verification commands.

### Delete

- `src/three/GlassGeometry.tsx`
- `src/three/HeroScene.tsx`
- `src/components/GlassCard.tsx`
- `src/components/ProjectCard.tsx`
- `src/sections/Projects.tsx`
- `src/sections/About.tsx`
- `src/data/projects.json`
- `src/data/skills.ts`
- `src/data/socials.ts`
- `src/hooks/useProjects.ts`
- `src/hooks/useProjects.test.tsx`
- `src/services/projectsService.ts`
- `src/services/projectsService.test.ts`
- `src/types/project.ts`
- `src/assets/hero.png`

---

### Task 1: Typed bilingual content and locale state

**Files:**
- Create: `src/i18n/siteContent.ts`
- Create: `src/i18n/LanguageContext.tsx`
- Create: `src/i18n/LanguageContext.test.tsx`
- Modify: `src/main.tsx`

**Interfaces:**
- Produces: `Locale = 'zh' | 'en'`
- Produces: `siteContent: Record<Locale, SiteContent>`
- Produces: `LanguageProvider({ children }: PropsWithChildren): JSX.Element`
- Produces: `useLanguage(): { locale: Locale; setLocale(locale: Locale): void; content: SiteContent }`

- [ ] **Step 1: Write failing locale tests**

Create `src/i18n/LanguageContext.test.tsx` with tests that stub `navigator.language`, render a probe under `LanguageProvider`, switch languages, and simulate unavailable storage:

```tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LanguageProvider, useLanguage } from './LanguageContext'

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
})
```

- [ ] **Step 2: Run the test and verify the missing-module failure**

Run: `npm test -- --run src/i18n/LanguageContext.test.tsx`

Expected: FAIL because `./LanguageContext` does not exist.

- [ ] **Step 3: Create the typed content model and complete copy**

Create `src/i18n/siteContent.ts`. Use these exact public data boundaries and define every translatable field in both locales:

```ts
export type Locale = 'zh' | 'en'

export interface SiteContent {
  nav: Record<'home' | 'work' | 'capabilities' | 'experience' | 'contact', string>
  hero: { eyebrow: string; name: string; role: string; headline: string; summary: string; workCta: string; contactCta: string }
  proofs: Array<{ value: string; label: string }>
  work: {
    eyebrow: string
    title: string
    detailLabels: { challenge: string; solution: string; outcome: string }
    companyCase: { label: string; title: string; summary: string; challenge: string; solution: string; outcome: string; tags: string[] }
    personalCase: { label: string; title: string; summary: string; outcome: string; linkLabel: string; tags: string[] }
  }
  capabilities: { eyebrow: string; title: string; groups: Array<{ title: string; description: string; items: string[] }> }
  experience: { eyebrow: string; title: string; job: string; period: string; summary: string; education: string; educationPeriod: string }
  contact: { eyebrow: string; title: string; body: string; emailLabel: string }
  languageLabel: string
}

export const siteContent: Record<Locale, SiteContent> = {
  zh: {
    nav: { home: '首页', work: '项目', capabilities: '能力', experience: '经历', contact: '联系' },
    hero: {
      eyebrow: 'AI Full-Stack Engineer · Frontend Focus',
      name: '郭家铭',
      role: 'AI 全栈工程师（偏前端）',
      headline: '让 AI 视频能力成为稳定、可交付的产品。',
      summary: '4 年大型业务系统研发经验，覆盖 React/Next.js、Node.js/FastAPI、AI 视频任务编排、Redis 并发控制、SSE 与 FFmpeg 多媒体处理。',
      workCta: '查看项目',
      contactCta: '联系我',
    },
    proofs: [
      { value: '4 年', label: '大型业务系统研发' },
      { value: 'AI 全栈', label: '前端、后端、模型与部署' },
      { value: 'AI 视频', label: '异步任务、实时状态与媒体处理' },
    ],
    work: {
      eyebrow: 'Selected Work',
      title: '核心项目',
      detailLabels: { challenge: '技术难点', solution: '解决方式', outcome: '交付结果' },
      companyCase: {
        label: '公司核心项目 · 已脱敏',
        title: 'AI 创意内容生产与信息流运营平台',
        summary: '负责 React/Vue 前端、Node.js 服务、接口联调、异常处理与上线交付，打通 AI 视频生成、片段加工和结果管理链路。',
        challenge: '多供应商协议、长任务阻塞、并发冲突、取消竞态与浏览器端长视频处理。',
        solution: '拆分独立 Worker，使用 Redis 锁与信号量、任务状态机、SSE、FFmpeg、Web Worker、OffscreenCanvas 和 OPFS。',
        outcome: '形成从任务创建、实时进度到视频加工和前端交互的完整交付闭环。',
        tags: ['React', 'Node.js', 'Redis', 'SSE', 'FFmpeg'],
      },
      personalCase: {
        label: '个人项目 · 独立全栈开发',
        title: '素材智能分析平台',
        summary: '支持抖音、小红书、直链和本地文件输入，统一处理视频与图文笔记，并通过 Gemini 与 Qwen-VL 输出结构化分析报告。',
        outcome: '独立完成产品设计、前端、FastAPI 后端、数据库、模型接入、Docker 容器化和腾讯云部署。',
        linkLabel: '访问在线产品',
        tags: ['Next.js', 'FastAPI', 'Gemini', 'Qwen-VL', 'Docker'],
      },
    },
    capabilities: {
      eyebrow: 'Capabilities', title: '能力矩阵',
      groups: [
        { title: '前端工程', description: '复杂平台、视频交互与浏览器性能工程。', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Web Worker', 'OffscreenCanvas', 'OPFS'] },
        { title: 'Node.js 后端', description: 'API、异步任务、并发控制与实时状态。', items: ['Node.js', 'Express', 'MySQL', 'Sequelize', 'Redis', 'SSE', 'PM2'] },
        { title: 'AI 与多媒体', description: '多供应商模型任务与视频加工链路。', items: ['AI 任务编排', 'Prompt', 'FFmpeg', 'Sharp', 'yt-dlp', '字幕处理'] },
        { title: 'Python 后端', description: '多模态分析服务与结构化数据管线。', items: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'pytest', 'Gemini', 'Qwen-VL'] },
      ],
    },
    experience: { eyebrow: 'Experience', title: '工作与教育经历', job: '北京亿玛在线｜前端工程师 · AI 视频与信息流业务', period: '2022.07 — 至今', summary: '负责 React/Vue 前端、Node.js 服务、数据库、Redis 任务编排及媒体处理，业务覆盖 AI 视频生产、素材运营、批量投放、报表和预警。', education: '黑龙江科技大学｜计算机科学与技术｜本科', educationPeriod: '2018.09 — 2022.06' },
    contact: { eyebrow: 'Contact', title: '一起构建下一款 AI 产品', body: '关注 AI 全栈、前端工程与 AI 视频方向的工作机会。', emailLabel: '发送邮件' },
    languageLabel: '切换语言',
  },
  en: {
    nav: { home: 'Home', work: 'Work', capabilities: 'Capabilities', experience: 'Experience', contact: 'Contact' },
    hero: { eyebrow: 'AI Full-Stack Engineer · Frontend Focus', name: 'Guo Jiaming', role: 'AI Full-Stack Engineer, Frontend Focus', headline: 'Turning AI video capabilities into reliable, shippable products.', summary: 'Four years of large-scale product engineering across React/Next.js, Node.js/FastAPI, AI video orchestration, Redis concurrency, SSE, and FFmpeg media workflows.', workCta: 'View Work', contactCta: 'Contact Me' },
    proofs: [{ value: '4 Years', label: 'Large-scale product engineering' }, { value: 'Full Stack', label: 'Frontend, backend, models, deployment' }, { value: 'AI Video', label: 'Async workflows, live status, media processing' }],
    work: {
      eyebrow: 'Selected Work', title: 'Case Studies',
      detailLabels: { challenge: 'Challenge', solution: 'Solution', outcome: 'Outcome' },
      companyCase: { label: 'Core company project · Desensitized', title: 'AI Creative Production & Performance Marketing Platform', summary: 'Owned React/Vue interfaces, Node.js services, integration, failure handling, and delivery across AI video generation, segment processing, and result management.', challenge: 'Multiple provider protocols, long-running jobs, concurrency conflicts, cancellation races, and long-video processing in the browser.', solution: 'Separated workers with Redis locks and semaphores, a task state machine, SSE, FFmpeg, Web Workers, OffscreenCanvas, and OPFS.', outcome: 'Delivered an end-to-end workflow from task creation and live progress to media processing and product interaction.', tags: ['React', 'Node.js', 'Redis', 'SSE', 'FFmpeg'] },
      personalCase: { label: 'Personal product · Independent full-stack delivery', title: 'Material Intelligence Platform', summary: 'Analyzes Douyin, Xiaohongshu, direct links, and local files across video and image posts, using Gemini and Qwen-VL for structured reports.', outcome: 'Independently designed, built, containerized, and deployed the product across Next.js, FastAPI, data storage, model integration, Docker, and Tencent Cloud.', linkLabel: 'View Live Product', tags: ['Next.js', 'FastAPI', 'Gemini', 'Qwen-VL', 'Docker'] },
    },
    capabilities: { eyebrow: 'Capabilities', title: 'What I Build With', groups: [
      { title: 'Frontend Engineering', description: 'Complex platforms, video interaction, and browser performance.', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Web Worker', 'OffscreenCanvas', 'OPFS'] },
      { title: 'Node.js Backend', description: 'APIs, async jobs, concurrency control, and live status.', items: ['Node.js', 'Express', 'MySQL', 'Sequelize', 'Redis', 'SSE', 'PM2'] },
      { title: 'AI & Media', description: 'Multi-provider model tasks and video processing workflows.', items: ['AI orchestration', 'Prompting', 'FFmpeg', 'Sharp', 'yt-dlp', 'Subtitles'] },
      { title: 'Python Backend', description: 'Multimodal analysis services and structured pipelines.', items: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'pytest', 'Gemini', 'Qwen-VL'] },
    ] },
    experience: { eyebrow: 'Experience', title: 'Work & Education', job: 'Eclicks｜Frontend Engineer · AI Video & Performance Marketing', period: 'Jul 2022 — Present', summary: 'Builds React/Vue interfaces, Node.js services, database and Redis workflows, and media processing for AI video production, asset operations, campaign delivery, reporting, and alerts.', education: 'Heilongjiang University of Science and Technology｜B.S. in Computer Science', educationPeriod: 'Sep 2018 — Jun 2022' },
    contact: { eyebrow: 'Contact', title: 'Let’s build the next AI product', body: 'Open to AI full-stack, frontend engineering, and AI video opportunities.', emailLabel: 'Send Email' },
    languageLabel: 'Change language',
  },
}
```

- [ ] **Step 4: Implement guarded locale state**

Create `src/i18n/LanguageContext.tsx` with `portfolio-locale` as the only storage key. Catch both read and write failures, and default unknown browser languages to `zh`.

```tsx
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
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'zh'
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
```

- [ ] **Step 5: Replace the React Query provider**

Modify `src/main.tsx` so `<LanguageProvider>` is the only application provider inside `<StrictMode>`.

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider><App /></LanguageProvider>
  </StrictMode>,
)
```

- [ ] **Step 6: Run locale tests**

Run: `npm test -- --run src/i18n/LanguageContext.test.tsx`

Expected: 2 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/i18n src/main.tsx
git commit -m "feat: add bilingual recruiter content"
```

---

### Task 2: Glacier design system and CSS-only ambient background

**Files:**
- Create: `src/components/AmbientBackdrop.tsx`
- Modify: `src/styles/index.css`
- Modify: `src/lib/useMediaPref.ts`
- Test: `src/App.test.tsx`

**Interfaces:**
- Produces: `AmbientBackdrop(): JSX.Element`
- Produces: `useSupportsFinePointer(): boolean`

- [ ] **Step 1: Add a failing no-Canvas test**

Create the first test in `src/App.test.tsx`: render `App` under `LanguageProvider`, assert that `document.querySelector('canvas')` is null, and assert that the recruiter headline is immediately visible.

- [ ] **Step 2: Verify the test fails against the current app**

Run: `npm test -- --run src/App.test.tsx`

Expected: FAIL because the current Hero lazy-loads a Canvas and does not contain the recruiter headline.

- [ ] **Step 3: Create the decorative background component**

Implement `AmbientBackdrop` as an `aria-hidden="true"` wrapper with three CSS shapes. Do not import Three.js or Framer Motion. Optional desktop parallax may update CSS custom properties, but the static first render must already look complete.

```tsx
export function AmbientBackdrop() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient__orb ambient__orb--blue" />
      <span className="ambient__orb ambient__orb--violet" />
      <span className="ambient__glass" />
    </div>
  )
}
```

- [ ] **Step 4: Replace the global dark tokens**

Rewrite `src/styles/index.css` with semantic light tokens such as `--page`, `--surface`, `--ink`, `--muted`, `--line`, `--cobalt`, and `--violet`. Include reusable `.surface`, `.focus-ring`, `.section-shell`, and `.eyebrow` utilities. Set `color-scheme: light`, a solid light fallback background, visible focus styles, and a reduced-motion media query.

```css
@import "tailwindcss";

:root {
  color-scheme: light;
  --page: #f7faff;
  --surface: rgba(255, 255, 255, 0.72);
  --ink: #17213a;
  --muted: #56627a;
  --line: rgba(87, 110, 154, 0.18);
  --cobalt: #315bd6;
  --violet: #8b78d7;
  --focus: #174dcc;
}

html { scroll-behavior: smooth; background: var(--page); }
body { margin: 0; overflow-x: hidden; background: var(--page); color: var(--ink); }
a:focus-visible, button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
.surface { background: var(--surface); border: 1px solid var(--line); box-shadow: 0 20px 70px rgba(53, 77, 128, 0.12); backdrop-filter: blur(20px); }
.section-shell { width: min(1120px, calc(100% - 32px)); margin-inline: auto; padding-block: 96px; }
.eyebrow { color: var(--cobalt); font-size: .75rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
```

- [ ] **Step 5: Add pointer capability detection**

Extend `src/lib/useMediaPref.ts` with:

```ts
export function useSupportsFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}
```

- [ ] **Step 6: Run the focused test**

Run: `npm test -- --run src/App.test.tsx`

Expected: the Canvas assertion passes after the new Hero is integrated in Task 3; until then the test remains red for the missing recruiter headline. Do not weaken the assertion.

- [ ] **Step 7: Commit the visual foundation together with Task 3**

Do not commit a broken intermediate app. Stage these files in Task 3 after the new Hero is connected.

---

### Task 3: Recruiter navigation, Hero, and proof strip

**Files:**
- Create: `src/components/LanguageToggle.tsx`
- Create: `src/components/ProofStrip.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/sections/Hero.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes: `useLanguage()` and `AmbientBackdrop()`
- Produces: stable section IDs `home`, `work`, `capabilities`, `experience`, `contact`

- [ ] **Step 1: Add failing navigation and CTA assertions**

Extend `src/App.test.tsx` to assert five navigation links, the role heading, `href="#work"`, and `href="mailto:17611768486@163.com"`.

- [ ] **Step 2: Verify the assertions fail**

Run: `npm test -- --run src/App.test.tsx`

Expected: FAIL because current navigation uses four old anchors and the Hero contains example copy.

- [ ] **Step 3: Implement the language toggle**

Render one labeled button group with `中文` and `EN`. Use `aria-pressed`, a 44px minimum target, and `useLanguage().setLocale`.

```tsx
import { useLanguage } from '../i18n/LanguageContext'

export function LanguageToggle() {
  const { locale, setLocale, content } = useLanguage()
  return (
    <div className="language-toggle" role="group" aria-label={content.languageLabel}>
      <button type="button" aria-pressed={locale === 'zh'} onClick={() => setLocale('zh')}>中文</button>
      <button type="button" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>EN</button>
    </div>
  )
}
```

- [ ] **Step 4: Rebuild the Navbar**

Use the five typed labels, preserve smooth scrolling with reduced-motion fallback, keep active-section observation, and include `LanguageToggle`. Avoid a mobile menu until actual width testing proves the compact wrapped layout insufficient.

- [ ] **Step 5: Rebuild the Hero and proof strip**

The Hero must render content immediately and contain no `lazy`, `Suspense`, `Canvas`, or dynamic import. Use `AmbientBackdrop`, the typed content, two semantic links, and the `ProofStrip` directly below the main copy.

```tsx
import { AmbientBackdrop } from '../components/AmbientBackdrop'
import { ProofStrip } from '../components/ProofStrip'
import { useLanguage } from '../i18n/LanguageContext'

export function Hero() {
  const { content } = useLanguage()
  return (
    <section id="home" className="hero section-shell">
      <AmbientBackdrop />
      <div className="hero__content">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <p className="hero__name">{content.hero.name}</p>
        <h1>{content.hero.headline}</h1>
        <p className="hero__role">{content.hero.role}</p>
        <p className="hero__summary">{content.hero.summary}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#work">{content.hero.workCta}</a>
          <a className="button button--secondary" href="mailto:17611768486@163.com">{content.hero.contactCta}</a>
        </div>
        <ProofStrip items={content.proofs} />
      </div>
    </section>
  )
}
```

Create `ProofStrip` with the exact interface used above:

```tsx
interface ProofStripProps {
  items: Array<{ value: string; label: string }>
}

export function ProofStrip({ items }: ProofStripProps) {
  return (
    <div className="proof-strip">
      {items.map((item) => (
        <div className="proof-strip__item" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 6: Connect temporary section shells in App**

Update `App.tsx` to render the new Hero and temporary empty semantic `<section>` elements with the final IDs until later tasks replace their bodies. These structural shells contain no user-facing copy.

- [ ] **Step 7: Run focused tests**

Run: `npm test -- --run src/App.test.tsx`

Expected: no Canvas, recruiter headline, five navigation links, work CTA, and email CTA assertions PASS.

- [ ] **Step 8: Commit Tasks 2 and 3**

```bash
git add src/App.tsx src/App.test.tsx src/styles/index.css src/lib/useMediaPref.ts src/components/AmbientBackdrop.tsx src/components/LanguageToggle.tsx src/components/ProofStrip.tsx src/components/Navbar.tsx src/sections/Hero.tsx
git commit -m "feat: build light recruiter hero"
```

---

### Task 4: Desensitized case studies and public product link

**Files:**
- Create: `src/components/CaseStudyCard.tsx`
- Create: `src/sections/CaseStudies.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`
- Delete: old project/query files listed in the File Map

**Interfaces:**
- Consumes: `content.work`
- Produces: `CaseStudyCard({ kind, label, title, summary, details, tags, href, linkLabel })`

- [ ] **Step 1: Write failing case-study and privacy tests**

Assert that the company and personal case titles are visible, the live product link has `target="_blank"` and `rel` containing `noreferrer`, and the rendered document does not contain the phone number, old email, “下载简历”, or “Download Resume”.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- --run src/App.test.tsx`

Expected: FAIL because the current app still renders example projects and the wrong contact data.

- [ ] **Step 3: Implement semantic case-study cards**

Use headings, paragraphs, definition-style detail labels, and tag lists. Render the external CTA only when `href` exists. Do not add an image to the company case. Use a CSS product-preview motif for the personal case so no fake screenshot or image failure path is introduced.

```tsx
interface CaseStudyCardProps {
  kind: 'company' | 'personal'
  label: string
  title: string
  summary: string
  details: Array<{ label: string; value: string }>
  tags: string[]
  href?: string
  linkLabel?: string
}

export function CaseStudyCard({ kind, label, title, summary, details, tags, href, linkLabel }: CaseStudyCardProps) {
  return (
    <article className={`case-study surface case-study--${kind}`}>
      <div className="case-study__visual" aria-hidden="true"><span /><span /><span /></div>
      <div className="case-study__body">
        <p className="eyebrow">{label}</p>
        <h3>{title}</h3>
        <p>{summary}</p>
        <dl>{details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}</dl>
        <ul>{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {href && linkLabel ? <a href={href} target="_blank" rel="noreferrer">{linkLabel}</a> : null}
      </div>
    </article>
  )
}
```

- [ ] **Step 4: Render both approved cases**

Create `CaseStudies` from `content.work`. Pass no URL to the company card. Pass exactly `https://material.minlya.com` to the personal card.

```tsx
const companyDetails = [
  { label: work.detailLabels.challenge, value: work.companyCase.challenge },
  { label: work.detailLabels.solution, value: work.companyCase.solution },
  { label: work.detailLabels.outcome, value: work.companyCase.outcome },
]

<CaseStudyCard
  kind="company"
  label={work.companyCase.label}
  title={work.companyCase.title}
  summary={work.companyCase.summary}
  details={companyDetails}
  tags={work.companyCase.tags}
/>
<CaseStudyCard
  kind="personal"
  label={work.personalCase.label}
  title={work.personalCase.title}
  summary={work.personalCase.summary}
  details={[{ label: work.detailLabels.outcome, value: work.personalCase.outcome }]}
  tags={work.personalCase.tags}
  href="https://material.minlya.com"
  linkLabel={work.personalCase.linkLabel}
/>
```

- [ ] **Step 5: Remove example project/query code**

Delete `ProjectCard`, `Projects`, example JSON, project types, project service/hook, and their tests. Remove all imports from `App` and `main`.

- [ ] **Step 6: Run the focused integration test**

Run: `npm test -- --run src/App.test.tsx`

Expected: case titles, privacy assertions, and external-link assertions PASS.

- [ ] **Step 7: Commit**

```bash
git add src/App.tsx src/App.test.tsx src/components/CaseStudyCard.tsx src/sections/CaseStudies.tsx src/components/ProjectCard.tsx src/sections/Projects.tsx src/data/projects.json src/hooks src/services src/types/project.ts
git commit -m "feat: add recruiter case studies"
```

---

### Task 5: Capabilities, experience, and email-only contact

**Files:**
- Create: `src/sections/Capabilities.tsx`
- Create: `src/sections/Experience.tsx`
- Modify: `src/sections/Contact.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`
- Delete: `src/sections/About.tsx`, `src/data/skills.ts`, `src/data/socials.ts`, `src/components/GlassCard.tsx`

**Interfaces:**
- Consumes: `content.capabilities`, `content.experience`, and `content.contact`

- [ ] **Step 1: Add failing content assertions**

Assert that all four capability headings are present, the current job and education are visible, the only `mailto:` link is `mailto:17611768486@163.com`, and no element uses a progressbar role.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- --run src/App.test.tsx`

Expected: FAIL because the current About renders percentage bars and the current Contact uses example social data.

- [ ] **Step 3: Implement Capabilities**

Render four factual groups as semantic articles with descriptions and technology lists. Do not render numeric levels or progress bars.

```tsx
export function Capabilities() {
  const { content } = useLanguage()
  const copy = content.capabilities
  return (
    <section id="capabilities" className="section-shell">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2>{copy.title}</h2>
      <div className="capability-grid">
        {copy.groups.map((group) => (
          <article className="capability surface" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Implement Experience**

Render one work item and one education item in a concise timeline. Keep case-study technical details out of this section.

```tsx
export function Experience() {
  const { content } = useLanguage()
  const copy = content.experience
  return (
    <section id="experience" className="section-shell">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2>{copy.title}</h2>
      <div className="timeline">
        <article><time>{copy.period}</time><h3>{copy.job}</h3><p>{copy.summary}</p></article>
        <article><time>{copy.educationPeriod}</time><h3>{copy.education}</h3></article>
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Rebuild Contact**

Render the typed recruiter message and one `mailto:17611768486@163.com` button. Do not read from social data and do not render a phone or resume action.

```tsx
export function Contact() {
  const { content } = useLanguage()
  return (
    <section id="contact" className="section-shell contact surface">
      <p className="eyebrow">{content.contact.eyebrow}</p>
      <h2>{content.contact.title}</h2>
      <p>{content.contact.body}</p>
      <a className="button button--primary" href="mailto:17611768486@163.com">{content.contact.emailLabel}</a>
    </section>
  )
}
```

- [ ] **Step 6: Delete superseded sections and data**

Delete the old About, skills, socials, and GlassCard implementation after all imports have been removed.

- [ ] **Step 7: Run focused tests**

Run: `npm test -- --run src/App.test.tsx`

Expected: capability, experience, email-only, privacy, and no-progressbar assertions PASS.

- [ ] **Step 8: Commit**

```bash
git add src/App.tsx src/App.test.tsx src/sections/Capabilities.tsx src/sections/Experience.tsx src/sections/Contact.tsx src/sections/About.tsx src/data/skills.ts src/data/socials.ts src/components/GlassCard.tsx
git commit -m "feat: add recruiter capabilities and experience"
```

---

### Task 6: Remove the 3D/query stacks and finalize metadata

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `index.html`
- Modify: `README.md`
- Delete: `src/three/GlassGeometry.tsx`, `src/three/HeroScene.tsx`, `src/assets/hero.png`

**Interfaces:**
- Produces: a dependency graph without `three`, `@react-three/*`, `@react-three/postprocessing`, or `@tanstack/react-query`

- [ ] **Step 1: Confirm obsolete imports are gone**

Run:

```bash
rg -n "@react-three|@tanstack/react-query|from 'three'|from \"three\"|HeroScene|GlassGeometry|useProjects|projectsService" src
```

Expected: no matches before dependency removal. If matches exist, remove the remaining obsolete call sites instead of leaving compatibility shims.

- [ ] **Step 2: Remove unused dependencies**

Run:

```bash
npm uninstall @react-three/drei @react-three/fiber @react-three/postprocessing @tanstack/react-query three
```

Expected: `package.json` and `package-lock.json` no longer contain those direct dependencies.

- [ ] **Step 3: Delete obsolete 3D files and asset**

Delete the two `src/three` files and `src/assets/hero.png`. Remove the empty `src/three` directory after file deletion.

- [ ] **Step 4: Update metadata**

Set `<html lang="zh-CN">`, title `郭家铭｜AI 全栈工程师（偏前端）`, and a recruiter-focused meta description. Add an Open Graph title and description without exposing phone or resume data.

- [ ] **Step 5: Update README**

Describe the bilingual recruiter portfolio, glacier-glass design, CSS-only ambient background, exact test/build commands, and existing static Nginx deployment flow. Remove wording that claims heavy 3D is a current feature.

- [ ] **Step 6: Run the complete automated suite**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

Expected: all tests PASS; lint and typecheck exit 0; production build exits 0; no `HeroScene-*.js` chunk is emitted.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json index.html README.md src/three src/assets/hero.png
git commit -m "refactor: remove obsolete 3d portfolio stack"
```

---

### Task 7: Responsive, accessibility, and final visual verification

**Files:**
- Modify as needed: `src/styles/index.css`, `src/components/Navbar.tsx`, `src/components/LanguageToggle.tsx`, section components
- Test: `src/App.test.tsx`

**Interfaces:**
- No new public interfaces; this task verifies the completed site against the approved design.

- [ ] **Step 1: Add keyboard and language integration coverage**

In `src/App.test.tsx`, click `EN`, assert the English Hero, navigation, case CTA, capabilities, experience, and contact copy, then click `中文` and assert the Chinese role returns. Verify the language buttons expose `aria-pressed`.

- [ ] **Step 2: Run the integration test**

Run: `npm test -- --run src/App.test.tsx`

Expected: all bilingual, privacy, navigation, link, and semantic assertions PASS.

- [ ] **Step 3: Start a production preview**

Run:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Expected: preview is available at `http://127.0.0.1:4173/`.

- [ ] **Step 4: Inspect four viewport widths**

Inspect 375px, 768px, 1024px, and 1440px. At each width verify: no horizontal scroll, no wrapped/clipped navigation, no overlapping ambient shapes, readable case details, 44px controls, and complete Chinese and English layouts.

- [ ] **Step 5: Inspect failure and preference modes**

Enable reduced motion and verify static content remains visible with no parallax. Disable local storage and verify Chinese fallback. Throttle the network and reload: the first visible frame must remain light and readable, with no black screen.

- [ ] **Step 6: Run final verification**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
git status --short
```

Expected: tests, lint, typecheck, and build pass; Git shows only intentional final QA adjustments.

- [ ] **Step 7: Commit final QA adjustments**

```bash
git add src
git commit -m "fix: polish recruiter portfolio responsiveness"
```

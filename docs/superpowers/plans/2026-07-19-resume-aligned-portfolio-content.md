# Resume-Aligned Portfolio Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the Chinese recruiter portfolio to match the 2026-07-19 resume, make frontend engineering the primary capability, and improve email-copy and product-link presentation.

**Architecture:** Keep all recruiter-facing copy in `siteContent`, keep `PUBLIC_EMAIL` and `useCopyEmail()` as the single email source and behavior, and add one reusable inline SVG icon component for both copy affordances. Existing section components remain responsible for semantic markup; the current CSS design system handles hierarchy, responsive layout, toast placement, and interaction states.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4 entry stylesheet with project CSS, Vitest, Testing Library.

## Global Constraints

- The public site remains Chinese-only and recruiter-oriented.
- Frontend engineering is the primary capability; AI coding, Node.js, Python, and multimedia are supporting or practice capabilities.
- The personal project label is exactly `个人项目 · AI 协作开发`; do not use `独立全栈开发` or claim the frontend/backend code was independently handwritten.
- Public email remains exactly `17611768486@163.com` and must come from `PUBLIC_EMAIL`.
- Do not expose `13796837809`, any other phone number, the resume PDF, internal screenshots, or social links.
- The only public external URL remains `https://material.minlya.com`.
- Do not add npm dependencies, remote fonts, remote images, routes, or deployment changes.
- Preserve reduced-motion behavior, fixed single-row navigation, and responsive support at 375px, 768px, 1024px, and 1440px.

---

### Task 1: Align recruiter copy and capability hierarchy with the updated resume

**Files:**
- Modify: `src/i18n/siteContent.ts`
- Modify: `src/i18n/siteContent.test.ts`
- Modify: `src/sections/Capabilities.tsx`
- Modify: `src/App.test.tsx`

**Interfaces:**
- `SiteContent.work.personalCase` adds `linkDomain: string` with value `material.minlya.com` for Task 3.
- `SiteContent.contact` removes `emailLabel`; components consume `PUBLIC_EMAIL` in Task 2.
- `Capabilities` assigns `capability--featured` only to the first group, which is always `前端工程`.

- [ ] **Step 1: Write failing content and hierarchy tests**

Add assertions that lock the resume-aligned wording and prevent overclaiming:

```tsx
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
```

Update `src/i18n/siteContent.test.ts` to assert `siteContent.capabilities.groups.map(({ title }) => title)` exactly equals:

```ts
[
  '前端工程',
  'AI 编程工程',
  'AI 与多媒体',
  'Node.js 后端',
  'Next.js / Python 实践（AI 辅助）',
]
```

- [ ] **Step 2: Run focused tests and verify failure**

Run:

```bash
npm test -- --run src/i18n/siteContent.test.ts src/App.test.tsx
```

Expected: FAIL because the current content has four capability groups, `独立全栈开发`, no AI coding group, and no featured capability class.

- [ ] **Step 3: Replace the content with resume-accurate copy**

Keep the existing type shape except for `linkDomain` and removal of `emailLabel`. Use these exact content decisions:

```ts
hero: {
  eyebrow: '前端工程 · AI 视频交互 · AI 协作开发',
  name: '郭家铭',
  role: 'AI 全栈工程师（偏前端）',
  headline: '让 AI 视频能力成为稳定、可交付的产品。',
  summary: '4 年大型业务系统前端研发经验，核心技术栈为 React、Vue 及相关生态，擅长复杂业务平台、AI 视频交互、状态管理、性能优化与工程化交付。',
  workCta: '查看项目',
  contactCta: '联系我',
},
proofs: [
  { value: '4 年', label: '大型业务系统前端研发' },
  { value: 'React / Vue', label: '复杂平台、状态管理与性能优化' },
  { value: 'AI 视频', label: '编辑交互、任务状态与媒体处理' },
],
```

Set the company case to:

```ts
{
  label: '公司核心项目 · 前端核心研发',
  title: 'AI 创意内容生产与信息流运营平台',
  summary: '在大型 React/MobX 平台中负责 AI 视频与信息流业务模块，完成页面架构、复杂表单、状态管理、接口联调、异常兜底和上线交付。',
  challenge: '浏览器端长视频抽帧与缓存、复杂编辑状态同步、多级业务校验，以及生成任务的取消、重试和异常恢复。',
  solution: '建设视频复刻编辑器与时间轴胶片轨道，使用 Web Worker、OffscreenCanvas、OPFS 和 MP4 分段读取降低主线程与内存压力。',
  outcome: '交付从素材选择、提示词编辑、演员与场景配置到片段生成管理的完整链路，并支撑多账户投放、报表和预警业务。',
  tags: ['React', 'MobX', 'Web Worker', 'OffscreenCanvas', 'OPFS'],
}
```

Set the personal case to:

```ts
{
  label: '个人项目 · AI 协作开发',
  title: '素材智能分析平台',
  summary: '支持抖音、小红书、直链和本地文件输入，统一处理视频与图文笔记，并通过 Gemini 与 Qwen-VL 输出结构化分析报告。',
  outcome: 'Next.js 与 FastAPI 代码主要由 AI 辅助生成；本人负责产品需求、任务拆解、Prompt 与上下文设计、结果验收、前后端联调和腾讯云部署。',
  linkLabel: '访问在线产品',
  linkDomain: 'material.minlya.com',
  tags: ['Next.js', 'React 19', 'FastAPI', 'Gemini', 'Qwen-VL', 'Docker'],
}
```

Use these five capability groups in order:

```ts
[
  {
    title: '前端工程',
    description: '4 年复杂业务平台、AI 视频编辑交互、状态管理、性能优化与工程化交付经验。',
    items: ['React', 'Vue', 'TypeScript', 'JavaScript', 'MobX / Dva / Vuex', 'Ant Design', 'ECharts', 'Web Worker', 'OffscreenCanvas', 'OPFS'],
  },
  {
    title: 'AI 编程工程',
    description: '熟练使用 Claude Code、Codex 等 AI Coding 工具完成任务拆解、上下文组织、约束设计、调试、测试、代码审查与结果校验。',
    items: ['Claude Code', 'Codex', 'Prompt Engineering', '任务拆解', '上下文组织', '代码审查'],
  },
  {
    title: 'AI 与多媒体',
    description: '参与多供应商模型接入、AI 图像与视频任务编排及媒体加工链路。',
    items: ['AI 任务编排', 'FFmpeg', 'Sharp', 'yt-dlp', '字幕处理', '剪映草稿'],
  },
  {
    title: 'Node.js 后端',
    description: '按项目需要参与 API、异步 Worker、任务状态、并发控制和实时进度能力建设。',
    items: ['Node.js', 'Express', 'MySQL', 'Sequelize', 'Redis', 'SSE', 'PM2'],
  },
  {
    title: 'Next.js / Python 实践（AI 辅助）',
    description: '通过 AI 协作完成多模态分析服务，负责需求拆解、联调、验收与部署。',
    items: ['Next.js 16', 'React 19', 'FastAPI', 'Pydantic v2', 'SQLAlchemy 2.0', 'pytest', 'Gemini', 'Qwen-VL'],
  },
]
```

Update experience summary to:

```ts
'在多人协作的大型平台中承担前端模块方案、页面与交互开发、接口联调、异常处理和上线交付；负责 AI 视频与信息流运营需求，并按项目需要参与 Node.js 服务、Redis 任务编排及媒体处理。'
```

- [ ] **Step 4: Mark the first capability as featured**

Render the capability cards with the index and apply the class deterministically:

```tsx
{copy.groups.map((group, index) => (
  <article
    className={`capability surface${index === 0 ? ' capability--featured' : ''}`}
    key={group.title}
  >
```

- [ ] **Step 5: Run focused tests and commit**

Run:

```bash
npm test -- --run src/i18n/siteContent.test.ts src/App.test.tsx
```

Expected: PASS.

Commit:

```bash
git add src/i18n/siteContent.ts src/i18n/siteContent.test.ts src/sections/Capabilities.tsx src/App.test.tsx
git commit -m "feat: align portfolio content with updated resume"
```

---

### Task 2: Add consistent email copy affordances

**Files:**
- Create: `src/components/CopyIcon.tsx`
- Modify: `src/sections/Hero.tsx`
- Modify: `src/sections/Contact.tsx`
- Modify: `src/App.test.tsx`

**Interfaces:**
- `CopyIcon({ className?: string }): JSX.Element` renders a decorative inline SVG with `aria-hidden="true"` and `focusable="false"`.
- `Hero` and `Contact` continue consuming `onCopyEmail: () => Promise<void>`.
- Both sections import `PUBLIC_EMAIL`; no email address is duplicated in `siteContent`.

- [ ] **Step 1: Write failing interaction and accessibility tests**

Import the shared constant and replace the old two-button lookup with explicit expectations:

```tsx
import { PUBLIC_EMAIL } from './lib/contact'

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
expect(await screen.findByRole('status')).toHaveTextContent(
  `邮箱已复制：${PUBLIC_EMAIL}`,
)

fireEvent.click(contactCopy)
expect(writeText).toHaveBeenCalledTimes(2)
```

Also lock the contact presentation and absence of mail links:

```tsx
expect(screen.getByLabelText(`邮箱 ${PUBLIC_EMAIL}`)).toHaveTextContent(PUBLIC_EMAIL)
expect(document.querySelector('a[href^="mailto:"]')).not.toBeInTheDocument()
```

- [ ] **Step 2: Run the focused test and verify failure**

Run:

```bash
npm test -- --run src/App.test.tsx
```

Expected: FAIL because the Hero button lacks the email/icon and the Contact button is not an icon-only copy action.

- [ ] **Step 3: Create the reusable copy icon**

Create `src/components/CopyIcon.tsx`:

```tsx
interface CopyIconProps {
  className?: string
}

export function CopyIcon({ className }: CopyIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <rect x="8" y="8" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}
```

- [ ] **Step 4: Update Hero and Contact markup**

In `Hero`, import `CopyIcon` and `PUBLIC_EMAIL`, then render:

```tsx
<button
  aria-label={`${hero.contactCta} · ${PUBLIC_EMAIL}`}
  className="button button--secondary hero__contact-button"
  type="button"
  onClick={onCopyEmail}
>
  <span>{hero.contactCta}</span>
  <span className="hero__contact-email">{PUBLIC_EMAIL}</span>
  <CopyIcon className="copy-icon" />
</button>
```

In `Contact`, replace the full-width email button with a text-and-icon row:

```tsx
<div className="contact__email" aria-label={`邮箱 ${PUBLIC_EMAIL}`}>
  <span>{PUBLIC_EMAIL}</span>
  <button
    aria-label={`复制邮箱 ${PUBLIC_EMAIL}`}
    className="contact__copy-button"
    type="button"
    onClick={onCopyEmail}
  >
    <CopyIcon className="copy-icon" />
  </button>
</div>
```

- [ ] **Step 5: Run the focused test and commit**

Run:

```bash
npm test -- --run src/App.test.tsx
```

Expected: PASS for both copy actions, Clipboard fallback, exact Toast message, and privacy assertions.

Commit:

```bash
git add src/components/CopyIcon.tsx src/sections/Hero.tsx src/sections/Contact.tsx src/App.test.tsx
git commit -m "feat: add accessible email copy controls"
```

---

### Task 3: Highlight the product domain and finish responsive presentation

**Files:**
- Modify: `src/components/CaseStudyCard.tsx`
- Modify: `src/sections/CaseStudies.tsx`
- Modify: `src/styles/index.css`
- Modify: `src/App.test.tsx`

**Interfaces:**
- `CaseStudyCardProps` adds optional `linkDomain?: string`.
- `CaseStudies` passes `work.personalCase.linkDomain` together with the existing URL and link label.
- The link remains one semantic `<a>` whose accessible name contains both `访问在线产品` and `material.minlya.com`.

- [ ] **Step 1: Write failing product-link and layout tests**

Update the product link expectation:

```tsx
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
```

After clicking the copy button in the same test, add class assertions that do not depend on computed viewport layout in jsdom:

```tsx
expect(await screen.findByRole('status')).toHaveClass('copy-toast')
expect(screen.getByRole('button', { name: `复制邮箱 ${PUBLIC_EMAIL}` })).toHaveClass(
  'contact__copy-button',
)
expect(document.querySelector('.capability--featured')).toBeInTheDocument()
```

- [ ] **Step 2: Run the focused test and verify failure**

Run:

```bash
npm test -- --run src/App.test.tsx
```

Expected: FAIL because the domain is not rendered and the new presentation classes do not exist yet.

- [ ] **Step 3: Render the link label and domain as one anchor**

Add `linkDomain` to `CaseStudyCardProps`, pass it from `CaseStudies`, and render:

```tsx
{href && linkLabel && linkDomain ? (
  <a
    className="case-study__link"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    <span>{linkLabel}</span>
    <span className="case-study__link-domain">{linkDomain}</span>
  </a>
) : null}
```

- [ ] **Step 4: Add visual hierarchy, top-center Toast, and responsive rules**

In `src/styles/index.css`:

- Make `.capability--featured` span `grid-column: 1 / -1` on desktop and return to one column below 768px.
- Style `.hero__contact-button`, `.hero__contact-email`, and `.copy-icon` as a stable inline row with a 20px icon and no layout shift.
- Style `.contact__email` as an inline-flex glass control; `.contact__copy-button` is exactly 44×44px or larger, has a visible hover/focus state, and uses the existing cobalt colors.
- Replace the old bottom-right Toast positioning with `top: 92px; left: 50%; transform: translateX(-50%)`; update `@keyframes toast-enter` to animate from `transform: translate(-50%, -10px)` so centering is preserved.
- Style `.case-study__link` as a two-level inline-flex link container, and `.case-study__link-domain` with cobalt color and underline. Keep a visible focus ring and 48px minimum height.
- At 480px, keep Hero actions full width, allow the contact email text to wrap safely, make `.contact__email` fit `calc(100vw - 48px)`, and keep the copy button fixed-size.
- Under `prefers-reduced-motion`, keep the Toast centered while removing its entrance animation.

- [ ] **Step 5: Run focused tests and inspect the diff**

Run:

```bash
npm test -- --run src/App.test.tsx
git diff --check
```

Expected: tests PASS and `git diff --check` prints no errors.

- [ ] **Step 6: Run the complete verification suite**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

Expected: all tests pass, ESLint reports no errors, TypeScript reports no errors, and Vite creates a production `dist/` build.

- [ ] **Step 7: Perform browser acceptance checks**

Run the local app and inspect 375px, 768px, 1024px, and 1440px widths. Confirm:

- fixed navigation remains one row;
- Hero shows the full email and copy icon without horizontal scrolling;
- Contact shows the email followed by a 44px copy icon button;
- the Toast appears centered below the navigation and never clips;
- the frontend capability card is visually primary;
- the product link visibly includes `material.minlya.com` and opens the correct URL;
- no phone number, resume action, internal image, or forbidden overclaim appears.

- [ ] **Step 8: Commit the completed presentation**

```bash
git add src/components/CaseStudyCard.tsx src/sections/CaseStudies.tsx src/styles/index.css src/App.test.tsx
git commit -m "feat: refine portfolio contact and product links"
```

---

### Task 4: Final privacy and release verification

**Files:**
- Verify only: repository working tree and production output

**Interfaces:**
- No new interfaces; this task verifies the completed public contract.

- [ ] **Step 1: Search source and built output for forbidden public data**

Run:

```bash
rg -n "13796837809|独立全栈开发|下载简历|mailto:|郭家铭-AI全栈工程师-简历\.pdf" dist
```

Expected: no matches.

- [ ] **Step 2: Verify repository state and commit history**

Run:

```bash
git status --short
git log -4 --oneline
```

Expected: clean working tree and the three feature commits above the design/plan commits.

- [ ] **Step 3: Record deployment handoff without deploying**

Report the final commit SHA and remind the operator to push GitHub/Gitee, then pull and rebuild `/home/ubuntu/personal_website` using the established server workflow. Do not change Nginx or execute server commands from this implementation task.

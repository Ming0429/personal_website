# 个人网站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个玻璃拟态 + 重度 3D 的综合门户型个人网站（首页/作品/关于/联系），作品数据走可切换的数据层。

**Architecture:** Vite + React + TypeScript 单页应用（SPA），纯静态产物由 nginx 托管。3D 用 React Three Fiber + drei + postprocessing；动画用 Framer Motion；样式用 Tailwind CSS v4（玻璃拟态工具类）。作品数据经 `projectsService → useProjects (React Query) → 组件` 三层，现读本地 JSON，未来仅改 service 即可切远程 API。

**Tech Stack:** Vite, React 19, TypeScript, React Three Fiber, @react-three/drei, @react-three/postprocessing, three, Framer Motion, Tailwind CSS v4 (@tailwindcss/vite), React Router, @tanstack/react-query, Vitest + @testing-library/react。

## Global Constraints

- 包管理器：npm。
- Tailwind v4：用 `@tailwindcss/vite` 插件 + `@import "tailwindcss";`，CSS-first 配置（`@theme`），**不创建 `tailwind.config.js`**。
- 渲染方式：纯静态 SPA，无 Node 服务端运行时；前端可在浏览器 `fetch` API。
- 数据层规则：界面/hook 不直接读数据源；切换数据源只允许改 `src/services/projectsService.ts` 一个文件。
- 配色基底：深色 `#0a0a12`；品牌渐变光晕（紫 `#8b5cf6` → 青 `#22d3ee`）。
- 标题字体：Space Grotesk；尊重 `prefers-reduced-motion`，低端/移动端降级 3D。
- 范围之外（不实现）：博客、时间线、后端 API、CMS。

---

### Task 1: 项目脚手架与依赖

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`

**Interfaces:**
- Produces: 可运行的 Vite + React + TS 工程；`npm run dev` 启动，`npm run build` 产出 `dist/`。

- [ ] **Step 1: 用 Vite 官方模板初始化（在当前目录）**

```bash
npm create vite@latest . -- --template react-ts
# 若提示目录非空，选择 "Ignore files and continue"（保留已有 docs/ 与 .git）
```

- [ ] **Step 2: 安装运行时与开发依赖**

```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing framer-motion react-router-dom @tanstack/react-query
npm install -D tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom jsdom @types/three
```

- [ ] **Step 3: 配置 vite.config.ts（加入 Tailwind 插件 + Vitest）**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
})
```

- [ ] **Step 4: 在 package.json 的 scripts 中加入 test 脚本**

确保 `scripts` 含：`"test": "vitest run"`，`"test:watch": "vitest"`（保留 Vite 默认的 `dev` / `build` / `preview`）。

- [ ] **Step 5: 创建测试 setup 文件 `src/test/setup.ts`**

```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 6: 验证开发服务器启动**

Run: `npm run dev`
Expected: 输出 `Local: http://localhost:5173/`，无报错。手动 Ctrl-C 退出。

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite + React + TS project with deps"
```

---

### Task 2: 主题与玻璃拟态样式基底

**Files:**
- Create: `src/styles/index.css`
- Modify: `src/main.tsx`（引入新 css，移除模板默认 css 引用）
- Delete: `src/App.css`, `src/index.css`（Vite 模板默认样式）

**Interfaces:**
- Produces: 全局深色背景与字体；可复用工具类 `.glass`（玻璃面板）、`.glass-strong`、CSS 变量 `--brand-from` / `--brand-to`。

- [ ] **Step 1: 写 `src/styles/index.css`**

```css
@import "tailwindcss";

@theme {
  --color-base: #0a0a12;
  --color-brand-from: #8b5cf6;
  --color-brand-to: #22d3ee;
  --font-display: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  html, body, #root {
    height: 100%;
  }
  body {
    margin: 0;
    background-color: var(--color-base);
    color: rgb(237 237 245);
    font-family: ui-sans-serif, system-ui, sans-serif;
    overflow-x: hidden;
  }
  h1, h2, h3 {
    font-family: var(--font-display);
  }
}

@layer utilities {
  .glass {
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
  }
  .glass-strong {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
  }
}
```

- [ ] **Step 2: 在 index.html `<head>` 引入 Space Grotesk 字体**

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

- [ ] **Step 3: 更新 `src/main.tsx` 引入样式，删除模板 css**

`src/main.tsx` 顶部 import 改为 `import './styles/index.css'`，删除 `./index.css` 引用；删除 `src/App.css`、`src/index.css` 文件，并移除 `src/App.tsx` 中对 `./App.css` 的引用。

- [ ] **Step 4: 临时验证：App.tsx 放一个玻璃卡片**

把 `src/App.tsx` 内容临时替换为：

```tsx
function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass rounded-2xl p-10">
        <h1 className="text-3xl">玻璃拟态测试</h1>
      </div>
    </div>
  )
}
export default App
```

- [ ] **Step 5: 验证渲染**

Run: `npm run dev`，浏览器打开 `http://localhost:5173/`
Expected: 深色背景上出现一个半透明毛玻璃卡片，标题为 Space Grotesk 字体。Ctrl-C 退出。

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: dark theme base and glassmorphism utilities"
```

---

### Task 3: 作品数据类型与数据源

**Files:**
- Create: `src/types/project.ts`, `src/data/projects.json`

**Interfaces:**
- Produces:
  - `interface Project { id: string; title: string; description: string; tags: string[]; url?: string; repo?: string; image?: string }`
  - `src/data/projects.json`：`Project[]` 的静态数据。

- [ ] **Step 1: 写类型定义 `src/types/project.ts`**

```typescript
export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  url?: string
  repo?: string
  image?: string
}
```

- [ ] **Step 2: 写示例数据 `src/data/projects.json`（至少 3 条）**

```json
[
  {
    "id": "p1",
    "title": "示例项目一",
    "description": "一句话描述这个项目做了什么、用到的核心技术。",
    "tags": ["React", "TypeScript", "Three.js"],
    "url": "https://example.com",
    "repo": "https://github.com/yourname/p1"
  },
  {
    "id": "p2",
    "title": "示例项目二",
    "description": "一句话描述这个项目做了什么、用到的核心技术。",
    "tags": ["Node", "API"],
    "repo": "https://github.com/yourname/p2"
  },
  {
    "id": "p3",
    "title": "示例项目三",
    "description": "一句话描述这个项目做了什么、用到的核心技术。",
    "tags": ["Vite", "Tailwind"],
    "url": "https://example.com"
  }
]
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: project type and seed data"
```

---

### Task 4: 数据抽象层 projectsService（TDD）

**Files:**
- Create: `src/services/projectsService.ts`, `src/services/projectsService.test.ts`

**Interfaces:**
- Consumes: `Project` from `src/types/project.ts`；数据 `src/data/projects.json`。
- Produces: `async function getProjects(): Promise<Project[]>` —— 当前从本地 JSON 返回；未来改此文件即可切 API。

- [ ] **Step 1: 写失败测试 `src/services/projectsService.test.ts`**

```typescript
import { describe, it, expect } from 'vitest'
import { getProjects } from './projectsService'

describe('getProjects', () => {
  it('returns an array of projects with required fields', async () => {
    const projects = await getProjects()
    expect(Array.isArray(projects)).toBe(true)
    expect(projects.length).toBeGreaterThan(0)
    for (const p of projects) {
      expect(typeof p.id).toBe('string')
      expect(typeof p.title).toBe('string')
      expect(Array.isArray(p.tags)).toBe(true)
    }
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/services/projectsService.test.ts`
Expected: FAIL（`getProjects` 未定义 / 模块不存在）。

- [ ] **Step 3: 写实现 `src/services/projectsService.ts`**

```typescript
import type { Project } from '../types/project'
import data from '../data/projects.json'

// 当前数据源：本地 JSON。
// 未来切远程 API 时，只改本函数实现，例如：
//   const res = await fetch(`${import.meta.env.VITE_API_BASE}/projects`)
//   return (await res.json()) as Project[]
export async function getProjects(): Promise<Project[]> {
  return data as Project[]
}
```

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/services/projectsService.test.ts`
Expected: PASS。

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: projectsService data abstraction layer"
```

---

### Task 5: React Query 接入与 useProjects hook（TDD）

**Files:**
- Create: `src/hooks/useProjects.ts`, `src/hooks/useProjects.test.tsx`
- Modify: `src/main.tsx`（包裹 `QueryClientProvider`）

**Interfaces:**
- Consumes: `getProjects` from `src/services/projectsService.ts`。
- Produces: `function useProjects(): UseQueryResult<Project[], Error>`（queryKey 为 `['projects']`）。

- [ ] **Step 1: 写失败测试 `src/hooks/useProjects.test.tsx`**

```tsx
import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useProjects } from './useProjects'

function wrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe('useProjects', () => {
  it('loads projects via the service', async () => {
    const { result } = renderHook(() => useProjects(), { wrapper })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data!.length).toBeGreaterThan(0)
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/hooks/useProjects.test.tsx`
Expected: FAIL（`useProjects` 未定义）。

- [ ] **Step 3: 写实现 `src/hooks/useProjects.ts`**

```typescript
import { useQuery } from '@tanstack/react-query'
import { getProjects } from '../services/projectsService'

export function useProjects() {
  return useQuery({ queryKey: ['projects'], queryFn: getProjects })
}
```

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/hooks/useProjects.test.tsx`
Expected: PASS。

- [ ] **Step 5: 在 `src/main.tsx` 包裹 QueryClientProvider**

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './styles/index.css'
import App from './App.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: useProjects hook with React Query"
```

---

### Task 6: 复用组件 GlassCard 与 useReducedMotion 工具

**Files:**
- Create: `src/components/GlassCard.tsx`, `src/lib/useMediaPref.ts`

**Interfaces:**
- Produces:
  - `GlassCard`: `React.FC<{ className?: string; children: React.ReactNode }>` —— 输出带 `.glass rounded-2xl` 的容器。
  - `usePrefersReducedMotion(): boolean`、`useIsLowPower(): boolean`（依据 `prefers-reduced-motion` 与窄屏宽度判断是否降级 3D）。

- [ ] **Step 1: 写 `src/lib/useMediaPref.ts`**

```typescript
import { useEffect, useState } from 'react'

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])
  return matches
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useIsLowPower(): boolean {
  return useMediaQuery('(max-width: 768px)')
}
```

- [ ] **Step 2: 写 `src/components/GlassCard.tsx`**

```tsx
interface GlassCardProps {
  className?: string
  children: React.ReactNode
}

export function GlassCard({ className = '', children }: GlassCardProps) {
  return <div className={`glass rounded-2xl ${className}`}>{children}</div>
}
```

- [ ] **Step 3: 验证类型检查通过**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: GlassCard component and media preference hooks"
```

---

### Task 7: 悬浮玻璃导航栏

**Files:**
- Create: `src/components/Navbar.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: 无（导航锚点为各 section 的 id）。
- Produces: `Navbar` 组件，固定顶部居中，玻璃拟态，含锚点链接「首页/作品/关于/联系」（href 指向 `#hero` `#projects` `#about` `#contact`）。

- [ ] **Step 1: 写 `src/components/Navbar.tsx`**

```tsx
const links = [
  { href: '#hero', label: '首页' },
  { href: '#projects', label: '作品' },
  { href: '#about', label: '关于' },
  { href: '#contact', label: '联系' },
]

export function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-full px-2 py-1 flex gap-1">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className="px-4 py-2 rounded-full text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        >
          {l.label}
        </a>
      ))}
    </nav>
  )
}
```

- [ ] **Step 2: 在 `src/App.tsx` 渲染 Navbar 与四个占位 section**

```tsx
import { Navbar } from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="hero" className="min-h-screen" />
        <section id="projects" className="min-h-screen" />
        <section id="about" className="min-h-screen" />
        <section id="contact" className="min-h-screen" />
      </main>
    </>
  )
}
export default App
```

- [ ] **Step 3: 验证**

Run: `npm run dev`
Expected: 顶部出现毛玻璃胶囊导航栏，点击链接平滑跳转到对应 section（HTML 锚点）。Ctrl-C 退出。

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: floating glass navbar"
```

---

### Task 8: Hero 3D 场景（漂浮玻璃几何体）

**Files:**
- Create: `src/three/GlassGeometry.tsx`, `src/three/HeroScene.tsx`, `src/sections/Hero.tsx`
- Modify: `src/App.tsx`（用 `<Hero />` 替换 `#hero` 占位）

**Interfaces:**
- Consumes: `usePrefersReducedMotion`, `useIsLowPower` from `src/lib/useMediaPref.ts`。
- Produces: `Hero` section 组件（id="hero"），含 R3F Canvas 背景层 + 前景玻璃文字层。

- [ ] **Step 1: 写 `src/three/GlassGeometry.tsx`（单个漂浮玻璃体）**

```tsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float } from '@react-three/drei'
import type { Mesh } from 'three'

interface GlassGeometryProps {
  position: [number, number, number]
  geometry: 'ico' | 'torus' | 'box'
  scale?: number
}

export function GlassGeometry({ position, geometry, scale = 1 }: GlassGeometryProps) {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15
      ref.current.rotation.y += delta * 0.2
    }
  })
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry === 'ico' && <icosahedronGeometry args={[1, 0]} />}
        {geometry === 'torus' && <torusGeometry args={[0.8, 0.3, 32, 64]} />}
        {geometry === 'box' && <boxGeometry args={[1.2, 1.2, 1.2]} />}
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0.1}
          transmission={1}
          ior={1.4}
          chromaticAberration={0.4}
          backside
        />
      </mesh>
    </Float>
  )
}
```

- [ ] **Step 2: 写 `src/three/HeroScene.tsx`（Canvas + 灯光 + 后期辉光）**

```tsx
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { GlassGeometry } from './GlassGeometry'

export function HeroScene({ reduced }: { reduced: boolean }) {
  const count = reduced ? 1 : 3
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={['#0a0a12']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#8b5cf6" />
      <directionalLight position={[-5, -3, 2]} intensity={1} color="#22d3ee" />
      <GlassGeometry position={[-2.2, 0.4, 0]} geometry="ico" scale={1.1} />
      {count > 1 && <GlassGeometry position={[2.2, -0.3, -1]} geometry="torus" scale={1} />}
      {count > 2 && <GlassGeometry position={[0, 1.4, -2]} geometry="box" scale={0.8} />}
      <Environment preset="city" />
      {!reduced && (
        <EffectComposer>
          <Bloom intensity={0.8} luminanceThreshold={0.2} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  )
}
```

- [ ] **Step 3: 写 `src/sections/Hero.tsx`（3D 背景 + 前景文字）**

```tsx
import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { HeroScene } from '../three/HeroScene'
import { usePrefersReducedMotion, useIsLowPower } from '../lib/useMediaPref'

export function Hero() {
  const reduced = usePrefersReducedMotion() || useIsLowPower()
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        {reduced ? (
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_40%,#8b5cf655,transparent_60%),radial-gradient(circle_at_70%_60%,#22d3ee44,transparent_60%)]" />
        ) : (
          <Suspense fallback={<div className="h-full w-full bg-base" />}>
            <HeroScene reduced={false} />
          </Suspense>
        )}
      </div>
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold"
        >
          你的名字
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-white/70 max-w-xl"
        >
          一句话标语：我做什么、擅长什么。
        </motion.p>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: 在 `src/App.tsx` 用 `<Hero />` 替换 `#hero` 占位 section**

```tsx
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="projects" className="min-h-screen" />
        <section id="about" className="min-h-screen" />
        <section id="contact" className="min-h-screen" />
      </main>
    </>
  )
}
export default App
```

- [ ] **Step 5: 验证 3D 渲染与降级**

Run: `npm run dev`
Expected: 首页出现 3 个缓慢漂浮、折射光的玻璃几何体 + 辉光，前景文字淡入；系统开启「减少动态效果」或窄屏时退化为静态渐变背景。Ctrl-C 退出。

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: hero 3D scene with floating glass geometry"
```

---

### Task 9: 作品板块（玻璃卡片网格 + 鼠标倾斜）

**Files:**
- Create: `src/sections/Projects.tsx`, `src/components/ProjectCard.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `useProjects` from `src/hooks/useProjects.ts`；`GlassCard`；`Project` 类型。
- Produces: `Projects` section（id="projects"），`ProjectCard` 组件（props: `{ project: Project }`）。

- [ ] **Step 1: 写 `src/components/ProjectCard.tsx`（hover 跟随鼠标 3D 倾斜）**

```tsx
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../types/project'

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  function onMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ rx: -py * 10, ry: px * 10 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      className="glass rounded-2xl p-6 transition-shadow hover:shadow-[0_0_40px_-8px_#8b5cf6] will-change-transform"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-white/70 text-sm">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/80">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">访问</a>}
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="text-violet-300 hover:underline">源码</a>}
      </div>
    </motion.div>
  )
}
```

- [ ] **Step 2: 写 `src/sections/Projects.tsx`（消费 useProjects，处理 loading/error）**

```tsx
import { useProjects } from '../hooks/useProjects'
import { ProjectCard } from '../components/ProjectCard'

export function Projects() {
  const { data, isLoading, isError } = useProjects()
  return (
    <section id="projects" className="min-h-screen px-6 py-24 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12">作品</h2>
      {isLoading && <p className="text-white/60">加载中…</p>}
      {isError && <p className="text-red-400">加载失败，请稍后重试。</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  )
}
```

- [ ] **Step 3: 在 `src/App.tsx` 用 `<Projects />` 替换占位**

把 `<section id="projects" ... />` 替换为 `<Projects />`，并 `import { Projects } from './sections/Projects'`。

- [ ] **Step 4: 验证**

Run: `npm run dev`
Expected: 作品板块显示 3 张玻璃卡片，滚动进入时上浮淡入，鼠标在卡片上移动时卡片随之 3D 倾斜并发出品牌色光晕。Ctrl-C 退出。

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: projects section with tilting glass cards"
```

---

### Task 10: 关于板块（介绍 + 技能可视化）

**Files:**
- Create: `src/sections/About.tsx`, `src/data/skills.ts`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `GlassCard`。
- Produces: `About` section（id="about"）；`skills` 数据 `{ name: string; level: number }[]`（level 0–100）。

- [ ] **Step 1: 写 `src/data/skills.ts`**

```typescript
export interface Skill {
  name: string
  level: number
}

export const skills: Skill[] = [
  { name: 'React / TypeScript', level: 92 },
  { name: 'Three.js / R3F', level: 80 },
  { name: 'CSS / 动效', level: 85 },
  { name: 'Node / API', level: 75 },
]
```

- [ ] **Step 2: 写 `src/sections/About.tsx`（玻璃技能条，滚动进入动画）**

```tsx
import { motion } from 'framer-motion'
import { GlassCard } from '../components/GlassCard'
import { skills } from '../data/skills'

export function About() {
  return (
    <section id="about" className="min-h-screen px-6 py-24 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold mb-12">关于我</h2>
      <div className="grid gap-8 md:grid-cols-2">
        <GlassCard className="p-8">
          <p className="text-white/80 leading-relaxed">
            这里写一段个人介绍：你是谁、专注的方向、做过什么、想找什么样的机会或合作。
          </p>
        </GlassCard>
        <GlassCard className="p-8">
          <div className="space-y-5">
            {skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm mb-2 text-white/80">
                  <span>{s.name}</span>
                  <span>{s.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: 在 `src/App.tsx` 用 `<About />` 替换占位**

替换 `<section id="about" ... />` 为 `<About />`，并 `import { About } from './sections/About'`。

- [ ] **Step 4: 验证**

Run: `npm run dev`
Expected: 关于板块显示介绍卡 + 技能条，滚动进入时技能条从 0 增长到对应百分比。Ctrl-C 退出。

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: about section with skill bars"
```

---

### Task 11: 联系板块（玻璃面板 + 社交链接）

**Files:**
- Create: `src/sections/Contact.tsx`, `src/data/socials.ts`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `GlassCard`。
- Produces: `Contact` section（id="contact"）；`socials` 数据 `{ label: string; href: string }[]`。

- [ ] **Step 1: 写 `src/data/socials.ts`**

```typescript
export interface Social {
  label: string
  href: string
}

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/yourname' },
  { label: 'Gitee', href: 'https://gitee.com/yourname' },
  { label: 'Email', href: 'mailto:guojiaming0429@gmail.com' },
]
```

- [ ] **Step 2: 写 `src/sections/Contact.tsx`**

```tsx
import { GlassCard } from '../components/GlassCard'
import { socials } from '../data/socials'

export function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-24">
      <GlassCard className="p-12 text-center max-w-xl w-full">
        <h2 className="text-4xl font-bold mb-4">联系我</h2>
        <p className="text-white/70 mb-8">有合作或机会，欢迎通过以下方式找到我。</p>
        <div className="flex justify-center gap-4 flex-wrap">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="glass-strong rounded-full px-6 py-3 text-white/90 hover:shadow-[0_0_30px_-6px_#22d3ee] transition-shadow"
            >
              {s.label}
            </a>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
```

- [ ] **Step 3: 在 `src/App.tsx` 用 `<Contact />` 替换占位**

替换 `<section id="contact" ... />` 为 `<Contact />`，并 `import { Contact } from './sections/Contact'`。

- [ ] **Step 4: 验证**

Run: `npm run dev`
Expected: 联系板块显示居中玻璃面板与三个社交按钮，hover 发光。Ctrl-C 退出。

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: contact section with social links"
```

---

### Task 12: 导航高亮、构建验证与部署说明

**Files:**
- Modify: `src/components/Navbar.tsx`（滚动高亮当前板块）
- Create: `README.md`, `deploy/nginx.conf.example`

**Interfaces:**
- Consumes: 各 section 的 id。
- Produces: 高亮逻辑；构建/部署文档。

- [ ] **Step 1: 在 Navbar 加入 IntersectionObserver 高亮当前 section**

把 `src/components/Navbar.tsx` 改为带高亮状态：

```tsx
import { useEffect, useState } from 'react'

const links = [
  { href: '#hero', label: '首页' },
  { href: '#projects', label: '作品' },
  { href: '#about', label: '关于' },
  { href: '#contact', label: '联系' },
]

export function Navbar() {
  const [active, setActive] = useState('#hero')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-full px-2 py-1 flex gap-1">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={`px-4 py-2 rounded-full text-sm transition-colors ${
            active === l.href ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {l.label}
        </a>
      ))}
    </nav>
  )
}
```

- [ ] **Step 2: 跑全部测试**

Run: `npm test`
Expected: 全部 PASS。

- [ ] **Step 3: 类型检查与生产构建**

Run: `npx tsc --noEmit && npm run build`
Expected: 无类型错误；构建成功，产出 `dist/`。

- [ ] **Step 4: 本地预览构建产物**

Run: `npm run preview`
Expected: 输出预览地址，打开后整站正常（3D、卡片、导航高亮均工作）。Ctrl-C 退出。

- [ ] **Step 5: 写 `deploy/nginx.conf.example`（SPA 托管）**

```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /var/www/personal_website/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location ~* \.(js|css|png|jpg|jpeg|gif|svg|woff2?)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
  }
}
```

- [ ] **Step 6: 写 `README.md`（开发与部署流程）**

包含：技术栈、`npm install` / `npm run dev` / `npm run build`、数据层切换 API 的说明（改 `src/services/projectsService.ts`）、腾讯云部署链路（GitHub→Gitee→服务器拉代码→`npm ci && npm run build`→nginx 指向 `dist/`，参考 `deploy/nginx.conf.example`）。

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: nav active highlight, build verification, deploy docs"
```

---

## Self-Review

**Spec coverage：**
- 技术栈 → Task 1（依赖）、Task 3-5（数据层/React Query）。
- 玻璃拟态样式规范 → Task 2。
- 数据层可切换 → Task 3/4/5（service 单点切换）。
- 站点结构四板块 → Task 7-11。
- Hero 漂浮玻璃几何体 + 后期辉光 → Task 8。
- 作品卡片 hover 3D 倾斜 → Task 9。
- 关于技能可视化 → Task 10。
- 联系社交链接 → Task 11。
- 导航高亮、性能降级、`prefers-reduced-motion` → Task 6（hooks）、Task 8（降级）、Task 12（高亮）。
- 部署链路 → Task 12。
- 范围之外（博客/时间线/后端/CMS）未出现在任何任务，符合 YAGNI。

**Placeholder scan：** 无 TBD/TODO；所有代码步骤含完整代码。数据文件中的「你的名字/示例项目」属于用户需自行替换的内容占位，非计划占位。

**Type consistency：** `Project`（types/project.ts）在 service/hook/card 中一致；`getProjects` / `useProjects` 名称在各任务一致；`usePrefersReducedMotion` / `useIsLowPower` 定义于 Task 6、消费于 Task 8。

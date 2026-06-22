# 个人网站 — 设计文档

日期：2026-06-22

## 1. 目标与定位

一个**综合门户型**个人网站，第一眼追求高级感与炫酷的视觉冲击力。

- 受众：招聘方、潜在客户、同行。
- 风格：**玻璃拟态（Glassmorphism）+ 重度 3D/动画**。
- 暂不做：博客、时间线板块。
- 面向未来：作品数据通过可切换的数据层抽象，便于后续从本地 JSON 切换到远程 API。

## 2. 技术栈

| 类别 | 选型 | 理由 |
|---|---|---|
| 构建/框架 | Vite + React + TypeScript | 纯静态产物，适配 nginx 托管；HMR 快，重 3D 调试体验好 |
| 3D | React Three Fiber + @react-three/drei + @react-three/postprocessing | 玻璃折射 + 辉光后期，玻璃拟态高级感的核心 |
| 动画 | Framer Motion（+ GSAP ScrollTrigger 按需） | 页面过渡、滚动触发、微交互 |
| 样式 | Tailwind CSS | backdrop-blur + 渐变光晕做玻璃拟态顺手 |
| 路由 | React Router | SPA 多板块切换 + 过渡动画 |
| 数据请求层 | TanStack Query (React Query) | 缓存/loading/error/重试；现在包本地数据，未来无缝切 API |

### 渲染方式
纯静态（SPA）。`vite build` 产出 `dist/`，由腾讯云 nginx 托管。前端在浏览器中可直接 `fetch` 后端 API，不依赖 Node 服务端运行时。

### 部署链路
代码 push 到 GitHub，Gitee 同步；腾讯云服务器从 Gitee 拉代码 → `vite build` → nginx 托管 `dist/`。

## 3. 站点结构

```
首页 Hero    — 3D 漂浮玻璃几何体主视觉 + 名字/标语
作品 Projects — 玻璃卡片网格，数据走可切换数据层
关于 About    — 个人介绍 + 技能可视化
联系 Contact  — 社交链接 + 联系方式
```

悬浮玻璃拟态导航栏串联各板块，滚动时高亮当前板块。

## 4. 数据层设计（面向未来的 API）

界面不直接碰数据源，中间隔一层 service：

```
组件 (ProjectsGrid)
  → useProjects()                React Query hook（缓存/loading/error）
  → projectsService.getProjects() 抽象层（唯一需改处）
     · 现在：读 src/data/projects.json
     · 未来：fetch('https://api.<域名>/projects')
```

切换到 API 时只改 `projectsService` 一个文件的实现，上层组件与 hook 不动。

## 5. 视觉设计

- **配色**：深色基底（深空蓝/近黑 `#0a0a12`），玻璃体折射 1–2 个品牌渐变色（紫→青 或 蓝→粉）光晕。
- **玻璃拟态规范**：半透明面板 + `backdrop-blur` + 1px 高光描边 + 柔和投影，统一所有卡片/导航/弹层。
- **排版**：大字号无衬线标题（Space Grotesk / Sora）+ 克制正文，留白充足。

## 6. 各板块与交互

- **Hero**：R3F 场景中 3–5 个缓慢漂浮、自转的半透明玻璃几何体（`MeshTransmissionMaterial` 真实折射）+ postprocessing 辉光。鼠标移动产生轻微视差。前景叠玻璃文字层。
- **作品 Projects**：玻璃卡片网格，hover 时卡片随鼠标轻微 3D 倾斜 + 光晕增强 + 内容浮起。
- **关于 About**：左侧个人介绍，右侧技能可视化（玻璃质感技能条/漂浮标签）。滚动进入 Framer Motion 渐显上浮。
- **联系 Contact**：玻璃面板 + 社交图标（GitHub/Gitee/邮箱），hover 发光。
- **导航**：悬浮玻璃导航栏，滚动高亮当前板块。
- **页面过渡**：路由切换玻璃模糊淡入淡出。

### 性能兜底
移动端/低端设备自动降级 3D（减少几何体数量或换静态渐变背景）；尊重 `prefers-reduced-motion`。

## 7. 工程结构

```
src/
  components/   通用组件（GlassCard、Navbar…）
  three/        R3F 场景与几何体
  sections/     Hero / Projects / About / Contact
  services/     projectsService.ts ← 数据抽象层
  hooks/        useProjects.ts (React Query)
  data/         projects.json（当前数据源）
  styles/       Tailwind 配置 + 玻璃拟态工具类
```

## 8. 范围之外（YAGNI）

- 博客 / 文章系统
- 时间线 / 经历板块
- 后端 API（数据层已为其预留接口，但本期不实现）
- CMS 接入

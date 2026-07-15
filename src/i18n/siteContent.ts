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
    contact: { eyebrow: 'Contact', title: '一起构建下一款 AI 产品', body: '关注 AI 全栈、前端工程与 AI 视频方向的工作机会。', emailLabel: '17611768486@163.com' },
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
    contact: { eyebrow: 'Contact', title: 'Let’s build the next AI product', body: 'Open to AI full-stack, frontend engineering, and AI video opportunities.', emailLabel: '17611768486@163.com' },
    languageLabel: 'Change language',
  },
}

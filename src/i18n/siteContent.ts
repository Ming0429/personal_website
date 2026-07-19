export interface SiteContent {
  nav: Record<'home' | 'work' | 'capabilities' | 'experience' | 'contact', string>
  hero: { eyebrow: string; name: string; role: string; headline: string; summary: string; workCta: string; contactCta: string }
  proofs: Array<{ value: string; label: string }>
  work: {
    eyebrow: string
    title: string
    detailLabels: { challenge: string; solution: string; outcome: string }
    companyCase: { label: string; title: string; summary: string; challenge: string; solution: string; outcome: string; tags: string[] }
    personalCase: { label: string; title: string; summary: string; outcome: string; linkLabel: string; linkDomain: string; tags: string[] }
  }
  capabilities: { eyebrow: string; title: string; groups: Array<{ title: string; description: string; items: string[] }> }
  experience: { eyebrow: string; title: string; job: string; period: string; summary: string; education: string; educationPeriod: string }
  contact: { eyebrow: string; title: string; body: string; emailLabel: string }
}

export const siteContent: SiteContent = {
  nav: { home: '首页', work: '项目', capabilities: '能力', experience: '经历', contact: '联系' },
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
  work: {
    eyebrow: '代表项目',
    title: '核心项目',
    detailLabels: { challenge: '技术难点', solution: '解决方式', outcome: '交付结果' },
    companyCase: {
      label: '公司核心项目 · 前端核心研发',
      title: 'AI 创意内容生产与信息流运营平台',
      summary: '在大型 React/MobX 平台中负责 AI 视频与信息流业务模块，完成页面架构、复杂表单、状态管理、接口联调、异常兜底和上线交付。',
      challenge: '浏览器端长视频抽帧与缓存、复杂编辑状态同步、多级业务校验，以及生成任务的取消、重试和异常恢复。',
      solution: '建设视频复刻编辑器与时间轴胶片轨道，使用 Web Worker、OffscreenCanvas、OPFS 和 MP4 分段读取降低主线程与内存压力。',
      outcome: '交付从素材选择、提示词编辑、演员与场景配置到片段生成管理的完整链路，并支撑多账户投放、报表和预警业务。',
      tags: ['React', 'MobX', 'Web Worker', 'OffscreenCanvas', 'OPFS'],
    },
    personalCase: {
      label: '个人项目 · AI 协作开发',
      title: '素材智能分析平台',
      summary: '支持抖音、小红书、直链和本地文件输入，统一处理视频与图文笔记，并通过 Gemini 与 Qwen-VL 输出结构化分析报告。',
      outcome: 'Next.js 与 FastAPI 代码主要由 AI 辅助生成；本人负责产品需求、任务拆解、Prompt 与上下文设计、结果验收、前后端联调和腾讯云部署。',
      linkLabel: '访问在线产品',
      linkDomain: 'material.minlya.com',
      tags: ['Next.js', 'React 19', 'FastAPI', 'Gemini', 'Qwen-VL', 'Docker'],
    },
  },
  capabilities: {
    eyebrow: '技术能力',
    title: '能力矩阵',
    groups: [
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
    ],
  },
  experience: {
    eyebrow: '个人经历',
    title: '工作与教育经历',
    job: '北京亿玛在线｜前端工程师 · AI 视频与信息流业务',
    period: '2022.07 — 至今',
    summary: '在多人协作的大型平台中承担前端模块方案、页面与交互开发、接口联调、异常处理和上线交付；负责 AI 视频与信息流运营需求，并按项目需要参与 Node.js 服务、Redis 任务编排及媒体处理。',
    education: '黑龙江科技大学｜计算机科学与技术｜本科',
    educationPeriod: '2018.09 — 2022.06',
  },
  contact: {
    eyebrow: '保持联系',
    title: '一起构建下一款 AI 产品',
    body: '关注 AI 全栈、前端工程与 AI 视频方向的工作机会。',
    emailLabel: '17611768486@163.com',
  },
}

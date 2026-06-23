# Personal Website

一个基于 React 和 Vite 的个人网站静态站点，包含 Hero、作品、关于、联系四个板块，以及玻璃拟态和 3D/动效体验。

## 技术栈

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- React Query
- React Three Fiber / Drei / Postprocessing
- Vitest + Testing Library

## 本地开发

Node.js 版本要求：`>=22.12.0`。如果使用 nvm：

```bash
nvm use
```

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

运行测试：

```bash
npm test
```

类型检查与生产构建：

```bash
npx tsc --noEmit
npm run build
```

本地预览构建产物：

```bash
npm run preview
```

## 数据层切换 API

作品数据当前由 `src/services/projectsService.ts` 统一提供，默认读取本地 `src/data/projects.json`。

如果要切换到远程 API，只改 `src/services/projectsService.ts` 里的 `getProjects()` 实现即可，例如改为请求 `VITE_API_BASE/projects`；其余 `useProjects`、列表渲染和卡片组件无需调整。

## 部署流程

目标环境为腾讯云服务器上的 nginx 静态站点部署，推荐链路如下：

1. 本地开发完成后推送到 GitHub。
2. 通过 GitHub → Gitee 同步仓库。
3. 服务器从 Gitee 拉取最新代码。
4. 确认服务器 Node.js 版本满足 `.nvmrc` / `package.json` 的要求：

```bash
node -v
# 如使用 nvm：
nvm install
nvm use
```

5. 在服务器项目目录执行：

```bash
npm ci
npm run build
```

6. 将 nginx 站点根目录指向项目的 `dist/`。
7. nginx 配置可参考 `deploy/nginx.conf.example`，其中 `try_files` 已按 SPA 刷新场景配置。

## 构建产物

`npm run build` 会输出静态文件到 `dist/`，该目录即为 nginx 需要托管的内容。

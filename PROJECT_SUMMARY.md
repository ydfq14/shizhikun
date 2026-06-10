# 项目总结

> 史智坤的个人求职网站（Astro 5 + Tailwind 3 + Nginx）开发与构建总结。
> 写于项目完成本地构建、待服务器部署的节点。

## 1. 项目目标

打造一个面向求职场景的双语个人网站，作为简历的网页补充：

- 展示项目经历、技术栈、联系方式
- 简历没空间展开的"项目亮点 / 难点 / 代码思路"用博客长文承载
- 中英双语：国内 HR / 英文面试官都顺手
- 部署在已有的阿里云 ECS（IP 直访，无域名）

## 2. 最终交付

### 2.1 产物

```
dist/                       # 21 个静态页面，约 365 KB
├── index.html              # 中文首页
├── about/index.html        # 中文关于我
├── projects/...            # 中文项目列表 + 5 个项目详情
├── blog/...                # 中文博客列表 + 1 篇示例
├── rss.xml
├── robots.txt
├── sitemap-index.xml
├── sitemap-0.xml
├── 404.html
└── en/                     # 英文镜像，结构与中文完全对称
    └── ...
```

### 2.2 源文件结构

```
个人网站/
├── astro.config.mjs        # i18n / 集成 / site URL
├── tailwind.config.mjs     # darkMode、字体、动画
├── tsconfig.json
├── package.json
├── .nvmrc                  # 锁定 Node 20
├── .gitignore
├── .npmrc
├── README.md               # 总体说明 + 部署概述
├── DEPLOY.md               # 详细手动部署指导（本次新增）
├── deploy.sh               # Linux/macOS 部署脚本
├── deploy.ps1              # Windows 部署脚本
├── public/
│   └── favicon.svg
└── src/
    ├── consts.ts           # 全局常量（站点名、社交、UI 文案）
    ├── content.config.ts   # 三个内容集合 schema
    ├── env.d.ts
    ├── i18n/
    │   └── ui.ts           # UI 文案 + 翻译工具
    ├── styles/
    │   └── global.css      # Tailwind 入口 + 全局微调
    ├── content/
    │   ├── about/          # zh.md / en.md
    │   ├── projects/       # 5 项目 × 2 语言 = 10 篇
    │   └── blog/           # 1 篇 × 2 语言
    ├── components/         # Header / Footer / ThemeToggle / LangSwitch / ProjectCard / PostCard / Timeline / SkillBadge / SEO
    ├── layouts/
    │   └── BaseLayout.astro
    ├── utils/
    │   ├── paths.ts        # i18n 路径 / slug 解析
    │   └── content.ts      # 内容集合过滤 / 排序 / 查找
    └── pages/              # 13 个路由 + en/ 镜像
        ├── index.astro
        ├── about.astro
        ├── projects/index.astro
        ├── projects/[slug].astro
        ├── blog/index.astro
        ├── blog/[slug].astro
        ├── rss.xml.ts
        ├── robots.txt.ts
        ├── 404.astro
        └── en/...          # 英文镜像
```

### 2.3 内容

- **关于我**：中英各 1 篇，含基础信息、教育、技术栈、项目经历、获奖
- **项目**：5 个 × 中英 = 10 篇
  1. 阿里云大模型新员工答疑系统
  2. 网页版聊天室（C++ WebSocket）
  3. GitHub 1 小时 Star 实时榜
  4. 飞机大战（C/C++）
  5. video-subtitle-tool
- **博客**：1 篇 × 中英 = 2 篇，"我是如何用 Astro 做这个网站的"

## 3. 技术栈

| 维度 | 选型 | 理由 |
| --- | --- | --- |
| 框架 | Astro 5.18 | 静态优先、零 JS 默认、内置 i18n 和内容集合 |
| 样式 | Tailwind 3 + @tailwindcss/typography | 写起来快、暗色原生支持 |
| 内容 | Astro Content Collections (glob loader) | 单一数据源 = Markdown，TS schema 校验 |
| 国际化 | Astro 内置 i18n | 配置即路由、中英两份内容 |
| 动画 | Astro ClientRouter (View Transitions) | 页面切换丝滑，不引入重库 |
| 部署 | Nginx 静态托管 | 服务器 0.5 GiB 内存，不跑 Node 服务最稳 |
| 语言 | TypeScript 5.7 | 类型安全 |
| 工具 | Node 20 / npm 10 | LTS |

## 4. 关键技术决策

### 4.1 双语路径方案

- 中文（默认 locale）走无前缀 URL：`/about/`
- 英文走 `/en/about/`
- 通过 Astro 配置 `routing: { prefixDefaultLocale: false }` 实现

理由：

- 求职网站主访客是中文 HR，无前缀对 SEO 和分享链接更友好
- 英文版放 `/en/`，明显告诉爬虫这是独立语言版本

### 4.2 内容集合 id 冲突的修复

Astro 5 的 `glob` loader 默认用文件名（去后缀）做 id。我们的项目用 `ai-qa-system.zh.md` 和 `ai-qa-system.en.md` 两个文件，结果 id 都是 `ai-qa-system`，后加载的覆盖前者。

**最终方案**：在每个 loader 里加 `generateId`，把 locale 后缀写进 id：

```ts
loader: glob({
  pattern: '**/*.{md,mdx}',
  base: './src/content/projects',
  generateId: ({ entry }) =>
    entry.replace(/\.mdx?$/, '').replace(/\.([a-z]{2})$/, '-$1'),
}),
```

`ai-qa-system.en.md` → id `ai-qa-system-en`，互不冲突。URL 仍用 `data.slug` 字段（`ai-qa-system`），与 id 无关。

### 4.3 slugs 显式声明

每个 Markdown 文件 frontmatter 里都加了 `slug: <url-friendly-name>` 字段。

原因：

- 双保险：万一 glob loader 处理边界 case 出问题，URL 仍可控
- 后续改文件名不会影响 URL，避免外链失效

### 4.4 UI 文案集中管理

`src/consts.ts` 里 `UI.zh` / `UI.en` 两个对象，组件里 `t('nav.about')` 取。

好处：

- 改一处全局生效
- 翻译工作流清晰：英文有遗漏一眼能看出 key 不在 `UI.en` 里

### 4.5 不引入任何 JS 框架

- 不上 React / Vue / Svelte
- 仅 Astro 组件 + 少量内联 `<script>`（主题切换、View Transitions 入口）
- 部署时 `dist/_astro/` 只有 `ClientRouter` 一个 JS bundle（15.36 kB / gzip 5.28 kB）

理由：服务器 0.5 GiB 内存，能少跑点就少跑点；首屏尽量快。

### 4.6 部署用 Nginx 静态托管而不是 Node 服务

- 没有任何后端逻辑
- Nginx 比 `node server.js` 稳得多
- 后面接 CI/CD 也只 `rsync dist/`

## 5. 构建验证

`npm run build` 输出：

```
[content] Synced content
[build] ✓ Completed in 1.08s.
[vite] ✓ 14 modules transformed.
generating static routes
▶ src/pages/404.astro
  └─ /404.html
▶ src/pages/about.astro
  └─ /about/index.html
▶ src/pages/blog/[slug].astro
  └─ /blog/how-i-built-this-site/index.html
... (省略)
✓ Completed in 260ms.
[@astrojs/sitemap] `sitemap-index.xml` created at `dist`
[build] 21 page(s) built in 3.72s
[build] Complete!
```

校验过的关键内容（脚本 `.verify-dist.py` 输出）：

- 中英文首页、关于页、项目列表、5 个项目详情、博客详情
- RSS 中英各 1 个，含示例博客条目
- `sitemap-index.xml` + `sitemap-0.xml`
- `robots.txt` 含 `User-agent` 和 `Sitemap` 指令

## 6. 待办（部署完再考虑）

- [ ] 服务器部署：参考 `DEPLOY.md` 一步步执行
- [ ] 接 HTTPS：等有域名后用 `certbot --nginx`
- [ ] 接 GitHub Actions：push `main` 自动部署
- [ ] 接访客统计：Cloudflare Analytics / Umami
- [ ] 备份 `dist/` 到 OSS
- [ ] 添加更多项目 / 博客内容

## 7. 经验沉淀

### 7.1 Astro 5 glob loader 的 id 行为

文件名作 id、`*.zh.md` 和 `*.en.md` 会被压成同一个 id。要么用 `generateId` 显式区分，要么用目录分（`projects/zh/` 和 `projects/en/`）。前者改起来成本最低。

### 7.2 `entry.data.locale` 过滤是最稳的

不要依赖 entry id 来判断语言。id 是文件路径相关的，locale 是 frontmatter 显式声明的，前者改名后者不变。

### 7.3 i18n 路由的 `prefixDefaultLocale`

设成 `false` 让中文走 `/`，SEO 友好；但要确保所有内部链接生成都走 `localizedHref()` 这种工具函数，否则切语言会跳错。

### 7.4 Astro 构建缓存

中间遇到构建报 about 集合缺失，第一反应是删 `.astro` 和 `node_modules/.astro` 重建。对 Astro 这种"内容驱动 + 缓存"项目来说，故障时清缓存是性价比最高的兜底。

### 7.5 0.5 GiB 内存的服务器

- 别跑任何 Node 服务
- 别用 SQLite / MySQL
- 静态托管 + Nginx 是唯一正解

## 8. 一句话总结

> 用 Astro 5 给史智坤做了 21 页的双语求职网站，dev / build / preview 全跑通，dist 365 KB、0 警告 0 错误，部署文档已就绪，等你 SSH 上去跑通就上线。
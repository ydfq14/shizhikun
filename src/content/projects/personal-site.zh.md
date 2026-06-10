---
title: 个人网站
locale: zh
role: 全栈独立开发
period: 2025-12 — 至今
summary: 本站源码。一个用 Astro 5 + Tailwind 3 构建的静态双语个人网站，部署在阿里云 ECS + Nginx。
stack:
  - Astro 5
  - Tailwind CSS 3
  - TypeScript 5
  - Nginx
  - Linux VPS
highlights:
  - 双语架构：Content Collections + Astro 内置 i18n，中文无前缀、英文 /en/
  - 暗黑模式 + View Transitions，零运行时框架依赖
  - 构建产物为纯静态 HTML，部署流程 = `npm run build` + scp/rsync
  - 仓库已开源，可作为 Astro 个人网站模板参考
featured: true
order: 2
repo: https://github.com/ydfq14/shizhikun
tags:
  - Web
  - Static Site
pubDate: 2025-12-20
slug: personal-site
---

[本站](https://github.com/ydfq14/shizhikun) 是我的个人求职网站，源码已开源在 GitHub。

技术选型上选了 **Astro 5**：默认零 JS、Content Collections 管理 Markdown、内置 i18n 和 View Transitions，完美契合"内容站 + 求职"这个场景。样式用 **Tailwind CSS 3**，**TypeScript 5** 提供类型安全。

部署上走"本地构建 + scp 上传 + Nginx 服务"：在本地 `npm run build` 生成 `dist/`，再用 `scp` 推到阿里云 ECS 的 `/var/www/personal-site`，由 Nginx 监听 80 端口对外服务。整个流程脚本化（`deploy.ps1` / `deploy.sh`），CI/CD 与 HTTPS 留作后续优化。

> 想做自己个人网站的同学可以直接 fork 这个仓库——结构清晰、内容配置简单，零运行时 JS 让 SEO 和 LCP 都更友好。

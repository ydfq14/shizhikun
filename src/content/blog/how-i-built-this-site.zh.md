---
title: 我是如何用 Astro 做这个个人网站的
locale: zh
description: 用 Astro 5 + Tailwind + Nginx 把一份简历变成一个能直接面试时拿出来给面试官看的双语个人网站。
pubDate: 2025-12-20
tags:
  - Astro
  - 教程
  - 部署
slug: how-i-built-this-site
---

## 起因

求职季想做一个**能直接被面试官点开的网站**——比 PDF 简历更直观、可以放项目截图和跳转链接，顺便用上自己 C/C++ 后端之外的全栈能力。

最后选了 **Astro 5**：默认零 JS、Content Collections 处理 Markdown、内置 i18n 和 View Transitions，完美契合"内容站 + 求职"这个场景。

## 技术选型

| 维度       | 选择                          |
| ---------- | ----------------------------- |
| 框架       | Astro 5                       |
| 样式       | Tailwind CSS 3                |
| 内容       | Content Collections (Markdown) |
| 国际化     | Astro 内置 i18n               |
| 部署       | Nginx（静态文件）             |
| 内容来源   | 自己写的简历 + 一些项目复盘    |

## 双语策略

中英两版，URL 上中文走 `/about/`，英文走 `/en/about/`，靠 Astro 5 的 `routing.prefixDefaultLocale: false` 实现。

UI 文案统一放在 `src/i18n/ui.ts`，按 `locale` 拉一个 `t(key)` 函数。

## 暗黑模式

最朴素也最有效的方案：

1. Tailwind `darkMode: 'class'`
2. `<head>` 里加一段**同步**的小脚本，读 `localStorage.theme` 给 `<html>` 加 `dark` 类，避免页面闪烁
3. 切换按钮写 `data-theme-toggle`，在 `astro:after-swap` 重新挂事件（因为 View Transitions 会替换 DOM）

## 部署

`npm run build` → 拿到 `dist/` → `rsync` 到 Linux 服务器的 `/var/www/personal-site/` → Nginx 监听 80 端口。

配置文件在 README 里都有，照着抄就行。

## 后续

- 接 GitHub Actions 实现 push 触发自动部署
- 加访客统计（自建 Umami 或用 Cloudflare Analytics）
- 写更多项目复盘博客
---
title: Personal Site
locale: en
role: Solo Full-Stack Developer
period: 2025-12 — Present
summary: The source of this site. A static bilingual personal website built with Astro 5 + Tailwind 3, deployed on Alibaba Cloud ECS + Nginx.
stack:
  - Astro 5
  - Tailwind CSS 3
  - TypeScript 5
  - Nginx
  - Linux VPS
highlights:
  - Bilingual architecture — Content Collections + Astro's built-in i18n, with Chinese as the default locale and English under /en/
  - Dark mode + View Transitions; zero runtime JavaScript framework
  - Build output is pure static HTML; deploy = `npm run build` + scp/rsync
  - Open-sourced on GitHub as an Astro personal-site template
featured: true
order: 2
repo: https://github.com/ydfq14/shizhikun
tags:
  - Web
  - Static Site
pubDate: 2025-12-20
slug: personal-site
---

[This site](https://github.com/ydfq14/shizhikun) is my personal portfolio. The source is open-sourced on GitHub.

I picked **Astro 5** for the technical foundation: zero JS by default, Content Collections for managing Markdown, and built-in i18n plus View Transitions — a great fit for a content-driven resume site. Styling uses **Tailwind CSS 3**, with **TypeScript 5** for type safety.

Deployment follows a simple "build locally + scp to server + serve with Nginx" pattern: `npm run build` produces `dist/`, which is pushed via `scp` to `/var/www/personal-site` on an Alibaba Cloud ECS instance, served by Nginx on port 80. The workflow is scripted in `deploy.ps1` / `deploy.sh`; CI/CD and HTTPS are planned for later.

> Feel free to fork this repo if you want to build your own personal site — the structure is clean, content is configured through Markdown, and the zero-runtime-JS approach keeps both SEO and LCP friendly.

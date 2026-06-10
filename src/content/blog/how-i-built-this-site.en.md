---
title: How I built this site with Astro
locale: en
description: Turning a resume into a bilingual personal site with Astro 5 + Tailwind + Nginx — something you can open in an interview.
pubDate: 2025-12-20
tags:
  - Astro
  - Tutorial
  - Deployment
slug: how-i-built-this-site
---

## Why

Hiring season. I wanted a site an interviewer could open directly — more interactive than a PDF resume, with project screenshots and live links — and a chance to exercise the full-stack side of me beyond C/C++ backend.

I picked **Astro 5**: zero-JS by default, Content Collections for Markdown, built-in i18n and View Transitions. A perfect fit for a content-driven job-seeker site.

## Stack

| Concern   | Choice                            |
| --------- | --------------------------------- |
| Framework | Astro 5                           |
| Styling   | Tailwind CSS 3                    |
| Content   | Content Collections (Markdown)    |
| i18n      | Astro built-in                    |
| Deploy    | Nginx (static files)              |
| Sources   | My resume + project post-mortems   |

## i18n Strategy

Bilingual (zh / en). URLs: Chinese lives at `/about/`, English at `/en/about/`, via `routing.prefixDefaultLocale: false` in `astro.config.mjs`.

UI strings live in `src/i18n/ui.ts`. A `t(key)` function picks the right dict by `locale`.

## Dark Mode

The boring approach that just works:

1. Tailwind `darkMode: 'class'`
2. Inline synchronous script in `<head>` reads `localStorage.theme` and adds `dark` to `<html>` to avoid flash
3. Toggle button uses `data-theme-toggle`; re-bind on `astro:after-swap` (View Transitions replace the DOM)

## Deploy

`npm run build` → `dist/` → `rsync` to `/var/www/personal-site/` on the Linux VPS → Nginx on port 80.

Config snippets are in the README. Copy-paste friendly.

## Next

- GitHub Actions to auto-deploy on push
- Visitor analytics (self-hosted Umami or Cloudflare Analytics)
- More post-mortems
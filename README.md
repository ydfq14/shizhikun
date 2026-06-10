# 个人求职网站

史智坤的双语个人网站（Astro 5 + Tailwind 3 + Nginx），主要用于求职时展示项目经历、技术栈和联系方式。

> 在线简历 · GitHub: [ydfq14](https://github.com/ydfq14)

## 功能特性

- **双语**：中文（默认，无 URL 前缀）+ 英文（`/en/` 前缀），通过 Astro 内置 i18n 路由
- **内容驱动**：所有"项目"和"博客"都是 Markdown 文件，由 Astro Content Collections 校验
- **暗黑模式**：基于 `localStorage` 记忆 + Tailwind `dark:` 类，`<head>` 内联脚本避免闪烁
- **页面切换动画**：Astro ClientRouter（View Transitions）
- **SEO**：自动 sitemap、robots.txt、Open Graph、Twitter Card、JSON-LD Person
- **RSS**：中英两版博客订阅
- **零 JS 默认**：所有交互都通过 `<script>` 内联 + Astro 岛屿按需注入

## 技术栈

| 维度       | 选型                                       |
| ---------- | ------------------------------------------ |
| 框架       | Astro 5.18                                 |
| 样式       | Tailwind CSS 3 + @tailwindcss/typography  |
| 内容       | Astro Content Collections（glob loader）  |
| 国际化     | Astro 内置 i18n                            |
| 部署       | Nginx（静态文件）                          |
| 语言       | TypeScript 5.7                              |

## 本地开发

环境要求：Node.js 20+、npm 10+。

```bash
# 安装依赖
npm install

# 本地开发（默认 http://localhost:4321）
npm run dev

# 构建生产产物到 dist/
npm run build

# 本地预览生产产物
npm run preview
```

### 目录结构（节选）

```
.
├── astro.config.mjs         # i18n / 集成 / site URL
├── tailwind.config.mjs      # darkMode、字体、动画
├── src/
│   ├── consts.ts            # 全局常量（SITE / UI 文案）
│   ├── content.config.ts    # 内容集合 schema
│   ├── content/             # Markdown 内容
│   │   ├── about/           # 关于我（zh.md / en.md）
│   │   ├── projects/        # 项目
│   │   └── blog/            # 博客
│   ├── i18n/                # UI 文案
│   ├── components/          # Astro 组件
│   ├── layouts/             # 布局
│   ├── pages/               # 路由（中文）
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── projects/        # 项目列表 + [slug] 详情
│   │   ├── blog/            # 博客列表 + [slug] 详情
│   │   ├── rss.xml.ts
│   │   ├── robots.txt.ts
│   │   ├── 404.astro
│   │   └── en/              # 英文镜像路由
│   ├── styles/global.css    # Tailwind 入口 + 全局微调
│   └── utils/               # 内容/路径工具
└── public/                  # 直接拷贝到 dist/ 的静态资源
    ├── favicon.svg
    └── resume.pdf
```

## 添加一篇新博客

1. 在 `src/content/blog/` 下创建 `my-post.zh.md`（中文）和 `my-post.en.md`（英文）
2. frontmatter 至少包含：
   ```yaml
   ---
   title: 文章标题
   locale: zh         # 或 en
   description: 摘要
   pubDate: 2025-12-20
   tags: [Astro]
   draft: false       # true 时不会出现在生产构建
   ---
   ```
3. 写正文（标准 Markdown / MDX）
4. `npm run dev` 即可在 `/blog/my-post/` 看到

## 添加一个新项目

在 `src/content/projects/` 下创建 `slug.zh.md` 和 `slug.en.md`：

```yaml
---
title: 项目标题
locale: zh
role: 你的角色
period: 2025.01 - 2025.06
summary: 一句话简介
stack: [C++, Epoll, MySQL]      # 技术栈数组
highlights:                      # 亮点数组
  - 高并发架构设计
  - 毫秒级延迟
featured: true                   # 是否在首页展示
order: 1                         # 排序，数字越小越靠前
repo: https://github.com/...     # 可选
tags: [C++]
pubDate: 2025-06-15
---
```

## 部署到 Linux 云服务器

### 一次性：服务器初始化（Ubuntu/Debian）

```bash
# SSH 登录
ssh user@YOUR_SERVER_IP

# 装 Nginx
sudo apt update && sudo apt install -y nginx

# 站点目录
sudo mkdir -p /var/www/personal-site
sudo chown -R $USER:$USER /var/www/personal-site

# 写配置
sudo tee /etc/nginx/sites-available/personal-site <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name _;
    root /var/www/personal-site;
    index index.html;
    server_tokens off;
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml+rss image/svg+xml;
    location / {
        try_files $uri $uri/ $uri.html /index.html;
    }
    location ~* \.(woff2|svg|png|jpg|jpeg|gif|webp|ico)$ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000";
    }
}
EOF

# 启用并重载
sudo ln -s /etc/nginx/sites-available/personal-site /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### 每次：手动部署

把 `SERVER_IP` 和 `SERVER_USER` 换成你的实际值。

**Windows（PowerShell）**：
```powershell
$env:SERVER_USER = "admin"
$env:SERVER_IP = "1.2.3.4"
.\deploy.ps1
```

**Linux / macOS / Git Bash / WSL**：
```bash
SERVER_USER=admin SERVER_IP=1.2.3.4 ./deploy.sh
```

脚本会做两件事：
1. `npm run build` 生成 `dist/`
2. 用 `scp`（PowerShell）或 `rsync`（bash）把 `dist/` 整个传到服务器的 `/var/www/personal-site/`

## 后续优化（待办）

- [ ] 接入 GitHub Actions，实现 push 自动部署
- [ ] 接 Cloudflare Analytics / Umami 做访客统计
- [ ] 补充更多项目博客与项目详情
- [ ] 接入 HTTPS（待有域名后用 Let's Encrypt）

## License

源码 MIT，简历内容（`src/content/about/*`、`src/content/projects/*`）归史智坤所有。
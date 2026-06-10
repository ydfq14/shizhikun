/**
 * 全局常量：站点基本信息、社交链接、导航
 * 中英文版本分别维护，避免运行时重复翻译
 */

export const SITE = {
  zh: {
    lang: 'zh-CN',
    title: '史智坤 | 个人网站',
    description:
      '史智坤的个人网站：西北农林科技大学计算机科学与技术本科生，求职 C/C++ 开发工程师方向。展示项目经历、技术栈、联系方式。',
    author: '史智坤',
    authorShort: '史智坤',
    location: '杭州',
    intent: 'C/C++ 开发',
    email: '158182345@qq.com',
    phone: '15211650872',
    github: 'https://github.com/ydfq14',
    ogImage: '/og-image.png',
    nav: [
      { href: '/', label: '首页' },
      { href: '/about/', label: '关于' },
      { href: '/projects/', label: '项目' },
      { href: '/blog/', label: '博客' },
    ],
  },
  en: {
    lang: 'en',
    title: 'Shi Zhikun | Personal Site',
    description:
      'Personal site of Shi Zhikun, undergraduate in Computer Science at Northwest A&F University, seeking C/C++ development roles. Projects, skills, and contact.',
    author: 'Shi Zhikun',
    authorShort: 'Zhikun',
    location: 'Hangzhou, China',
    intent: 'C/C++ Developer',
    email: '158182345@qq.com',
    phone: '+86 15211650872',
    github: 'https://github.com/ydfq14',
    ogImage: '/og-image.png',
    nav: [
      { href: '/en/', label: 'Home' },
      { href: '/en/about/', label: 'About' },
      { href: '/en/projects/', label: 'Projects' },
      { href: '/en/blog/', label: 'Blog' },
    ],
  },
};

export type Locale = keyof typeof SITE;
export type SiteConfig = (typeof SITE)[Locale];

export const DEFAULT_LOCALE: Locale = 'zh';

export const UI = {
  zh: {
    'site.tagline': 'C/C++ Developer · Backend & Systems',
    'site.summary':
      '西北农林科技大学（985）计算机科学与技术本科生，2027 届。专注 C/C++、Linux 后端与高并发网络编程，同时在 LLM 应用与 RAG 方向有完整落地经验。',
    'nav.theme.toggle': '切换主题',
    'nav.lang.switch': 'English',
    'nav.resume.download': '下载简历 PDF',
    'home.greeting': '你好，我是',
    'home.cta.projects': '查看项目',
    'home.cta.blog': '阅读博客',
    'home.featured': '精选项目',
    'home.recent': '最新文章',
    'home.viewAll': '查看全部',
    'about.title': '关于我',
    'about.basics': '基础信息',
    'about.education': '教育经历',
    'about.skills': '专业技能',
    'about.projects': '项目经历',
    'projects.title': '项目经历',
    'projects.role': '角色',
    'projects.period': '时间',
    'projects.stack': '技术栈',
    'projects.highlights': '亮点',
    'projects.links': '相关链接',
    'blog.title': '博客',
    'blog.empty': '暂无文章，敬请期待。',
    'blog.readMore': '阅读全文',
    'footer.builtWith': '使用 Astro 构建',
    'footer.deployedOn': '部署于 Nginx + Linux 云服务器',
    '404.title': '页面走丢了',
    '404.back': '返回首页',
    'theme.light': '浅色',
    'theme.dark': '深色',
    'theme.system': '跟随系统',
  },
  en: {
    'site.tagline': 'C/C++ Developer · Backend & Systems',
    'site.summary':
      'Undergraduate in Computer Science at Northwest A&F University (985), class of 2027. Focused on C/C++, Linux backend, and high-concurrency network programming, with hands-on experience shipping LLM-powered applications and RAG systems.',
    'nav.theme.toggle': 'Toggle theme',
    'nav.lang.switch': '中文',
    'nav.resume.download': 'Download Resume PDF',
    'home.greeting': "Hi, I'm",
    'home.cta.projects': 'View Projects',
    'home.cta.blog': 'Read Blog',
    'home.featured': 'Featured Projects',
    'home.recent': 'Recent Posts',
    'home.viewAll': 'View all',
    'about.title': 'About',
    'about.basics': 'Basics',
    'about.education': 'Education',
    'about.skills': 'Skills',
    'about.projects': 'Projects',
    'projects.title': 'Projects',
    'projects.role': 'Role',
    'projects.period': 'Period',
    'projects.stack': 'Tech Stack',
    'projects.highlights': 'Highlights',
    'projects.links': 'Links',
    'blog.title': 'Blog',
    'blog.empty': 'No posts yet. Stay tuned.',
    'blog.readMore': 'Read more',
    'footer.builtWith': 'Built with Astro',
    'footer.deployedOn': 'Deployed on Nginx + Linux VPS',
    '404.title': 'Page not found',
    '404.back': 'Back to home',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',
  },
} as const;

export type UIKey = keyof (typeof UI)['zh'];
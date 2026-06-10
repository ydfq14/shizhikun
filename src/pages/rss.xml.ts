import rss from '@astrojs/rss';
import { getEntriesByLocale, sortPosts } from '../utils/content';
import { SITE } from '../consts';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getEntriesByLocale('blog', 'zh');
  const sorted = sortPosts(posts);
  const site = SITE.zh;
  const origin = context.site?.toString().replace(/\/$/, '') ?? context.url.origin;

  return rss({
    title: site.title,
    description: site.description,
    site: origin,
    items: sorted.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.data.slug}/`,
      categories: post.data.tags,
    })),
    customData: `<language>zh-CN</language>`,
    trailingSlash: true,
  });
}
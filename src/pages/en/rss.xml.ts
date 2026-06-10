import rss from '@astrojs/rss';
import { getEntriesByLocale, sortPosts } from '../../utils/content';
import { SITE } from '../../consts';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getEntriesByLocale('blog', 'en');
  const sorted = sortPosts(posts);
  const site = SITE.en;
  const origin = context.site?.toString().replace(/\/$/, '') ?? context.url.origin;

  return rss({
    title: site.title,
    description: site.description,
    site: origin,
    items: sorted.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/en/blog/${post.data.slug}/`,
      categories: post.data.tags,
    })),
    customData: `<language>en-US</language>`,
    trailingSlash: true,
  });
}
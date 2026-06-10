import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../consts';
import { resolveSlug } from './paths';

/** 按 locale 过滤内容集合，过滤掉 draft */
export async function getEntriesByLocale<C extends 'projects' | 'blog' | 'about'>(
  collection: C,
  locale: Locale,
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection, (entry) => {
    if (entry.data.locale !== locale) return false;
    if (collection === 'blog' && (entry.data as CollectionEntry<'blog'>['data']).draft) return false;
    return true;
  });
  return entries;
}

/** 把项目按 order 字段升序，再按 pubDate 降序 */
export function sortProjects(entries: CollectionEntry<'projects'>[]): CollectionEntry<'projects'>[] {
  return [...entries].sort((a, b) => {
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return b.data.pubDate.getTime() - a.data.pubDate.getTime();
  });
}

/** 博客按 pubDate 降序 */
export function sortPosts(entries: CollectionEntry<'blog'>[]): CollectionEntry<'blog'>[] {
  return [...entries].sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** 获取精选项目 */
export async function getFeaturedProjects(locale: Locale, limit = 3): Promise<CollectionEntry<'projects'>[]> {
  const all = await getEntriesByLocale('projects', locale);
  const featured = all.filter((p) => p.data.featured);
  return sortProjects(featured).slice(0, limit);
}

/** 获取最近博客 */
export async function getRecentPosts(locale: Locale, limit = 3): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getEntriesByLocale('blog', locale);
  return sortPosts(posts).slice(0, limit);
}

/** 通过 slug 找项目 */
export async function findProjectBySlug(
  slug: string,
  locale: Locale,
): Promise<CollectionEntry<'projects'> | undefined> {
  const all = await getEntriesByLocale('projects', locale);
  return all.find((p) => resolveSlug(p) === slug);
}

/** 通过 slug 找博客 */
export async function findPostBySlug(
  slug: string,
  locale: Locale,
): Promise<CollectionEntry<'blog'> | undefined> {
  const all = await getEntriesByLocale('blog', locale);
  return all.find((p) => resolveSlug(p) === slug);
}
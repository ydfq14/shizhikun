/**
 * 通用工具：处理 i18n 路径、id / slug 归一化
 */

/** 去掉 content collection id 末尾的 .zh / .en 标记（兜底使用） */
export function stripLocale(id: string): string {
  return id.replace(/\.(zh|en)$/, '');
}

/** 解析 entry 的有效 slug：优先用 frontmatter.slug，否则从 id 去 locale */
export function resolveSlug(entry: { id: string; data: { slug?: string } }): string {
  return (entry.data.slug && entry.data.slug.length > 0) ? entry.data.slug : stripLocale(entry.id);
}
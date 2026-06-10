import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localeEnum = z.enum(['zh', 'en']);

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, '').replace(/\.([a-z]{2})$/, '-$1'),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().default(''),
    locale: localeEnum,
    role: z.string(),
    period: z.string(),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    pubDate: z.coerce.date(),
  }),
});

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, '').replace(/\.([a-z]{2})$/, '-$1'),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().default(''),
    locale: localeEnum,
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
  }),
});

const about = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/about',
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, '').replace(/\.([a-z]{2})$/, '-$1'),
  }),
  schema: z.object({
    slug: z.string().default(''),
    locale: localeEnum,
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { projects, blog, about };
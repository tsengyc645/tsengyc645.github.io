import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import categories from './data/categories.json';

const known = categories.map((c) => c.path);

const posts = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/posts',
    // 檔名就是網址：2026-12-27-msk14.md → /2026/12/27/msk14/
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    description: z.string().optional(),
    socialDescription: z.string().optional(),
    excerpt: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    coverWidth: z.number().default(1200),
    coverHeight: z.number().default(630),
    /** 列表小圖；沒填就用封面 */
    thumb: z.string().optional(),
    categories: z
      .array(z.string().refine((c) => known.includes(c), { message: '沒有這個分類，請對照 src/data/categories.json' }))
      .min(1),
    tags: z.array(z.string()).default([]),
    readingMinutes: z.number().optional(),
    /** 置頂：顯示在「所有文章」和「衛教文章」最上面 */
    sticky: z.boolean().default(false),
    protected: z.boolean().default(false),
    summary: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { posts };

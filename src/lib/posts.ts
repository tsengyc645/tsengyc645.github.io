import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import categories from '../data/categories.json';
import { TOPICS } from '../site.config';

export type Post = CollectionEntry<'posts'>;
export type Category = { path: string; name: string; description?: string; seoDescription?: string; parent?: string };

export const allCategories = categories as Category[];
export const categoryOf = (p: string) => allCategories.find((c) => c.path === p)!;
export const categoryUrl = (p: string) => `/category/${p}/`;
export const tagUrl = (t: string) => `/tag/${t}/`;

/** 2026-12-27-msk14 → /2026/12/27/msk14/ */
export function postParams(post: Post) {
  const m = post.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!m) throw new Error(`文章檔名要像 2026-12-27-msk14.md，目前是：${post.id}.md`);
  return { year: m[1], month: m[2], day: m[3], slug: m[4] };
}
export function postUrl(post: Post) {
  const { year, month, day, slug } = postParams(post);
  return `/${year}/${month}/${day}/${slug}/`;
}

export async function getPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const inCategory = (post: Post, cat: string) =>
  post.data.categories.some((c) => c === cat || c.startsWith(`${cat}/`));

export const displayTitle = (post: Post) => (post.data.protected ? `受保護的內容: ${post.data.title}` : post.data.title);
export const displayExcerpt = (post: Post) =>
  post.data.protected ? '受密碼保護的文章不會產生內容摘要。' : (post.data.excerpt ?? post.data.description ?? '');

const tw = (d: Date) => new Date(d.valueOf() + 8 * 3600_000);
const pad = (n: number) => String(n).padStart(2, '0');
export const isoTaipei = (d: Date) => tw(d).toISOString().slice(0, 19) + '+08:00';
export const isoUtc = (d: Date) => d.toISOString().slice(0, 19) + '+00:00';
export const longDate = (d: Date) => `${tw(d).getUTCDate()} ${tw(d).getUTCMonth() + 1} 月, ${tw(d).getUTCFullYear()}`;
export const dotDate = (d: Date) => `${tw(d).getUTCFullYear()}.${pad(tw(d).getUTCMonth() + 1)}.${pad(tw(d).getUTCDate())}`;

/** 找出同一張圖的其他尺寸，給手機載入較小的圖。 */
export function imageSet(src: string, fullWidth: number, fullHeight: number) {
  const dir = path.join(process.cwd(), 'public', path.dirname(src));
  const ext = path.extname(src);
  const base = path.basename(src, ext).normalize('NFC').replace(/-scaled$/, '');
  if (!fs.existsSync(dir)) return {};
  const out = [`${src} ${fullWidth}w`];
  for (const f of fs.readdirSync(dir)) {
    const n = f.normalize('NFC');
    if (!n.startsWith(`${base}-`) || !n.endsWith(ext)) continue;
    const m = n.slice(base.length, -ext.length).match(/^-(\d+)x(\d+)$/);
    if (m && Math.abs(+m[1] / +m[2] - fullWidth / fullHeight) < 0.02) out.push(`${path.dirname(src)}/${n} ${m[1]}w`);
  }
  return out.length > 1 ? { srcSet: out.join(', '), sizes: `(max-width: ${fullWidth}px) 100vw, ${fullWidth}px` } : {};
}

/** 列表用的小圖；沒有裁好的小圖時，直接用封面。 */
export function thumbOf(post: Post) {
  const { cover, thumb } = post.data;
  if (thumb) return thumb;
  if (!cover) return undefined;
  const small = cover.replace(/(\.\w+)$/, '-300x150$1');
  return fs.existsSync(path.join(process.cwd(), 'public', small)) ? small : cover;
}

/** 給 React 元件用的簡化資料 */
export function toCard(post: Post) {
  return {
    url: postUrl(post),
    title: displayTitle(post),
    excerpt: displayExcerpt(post),
    date: dotDate(post.data.date),
    thumb: thumbOf(post),
    thumbAlt: post.data.coverAlt,
    cover: post.data.cover,
    coverWidth: post.data.coverWidth,
    coverHeight: post.data.coverHeight,
    coverSet: post.data.cover ? imageSet(post.data.cover, post.data.coverWidth, post.data.coverHeight) : {},
    categories: post.data.categories.map((c) => ({ name: categoryOf(c).name, url: categoryUrl(c) })),
  };
}
export type Card = ReturnType<typeof toCard>;

export const topicsWithStatus = (posts: Post[]) =>
  TOPICS.map((t) => ({ ...t, url: categoryUrl(t.category), ready: posts.some((p) => inCategory(p, t.category)) }));

export const ERGO = 'blogpost/human-factors-engineering-musculoskeletal';
export const latestErgo = (posts: Post[], n: number) =>
  posts.filter((p) => !p.data.protected && inCategory(p, ERGO)).slice(0, n);

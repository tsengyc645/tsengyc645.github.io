import { AUTHOR_PATH } from '../site.config';
import { allCategories, categoryUrl, getPosts, inCategory, isoUtc, postUrl, tagUrl } from './posts';

export const sitemapNames = ['post', 'page', 'category', 'post_tag', 'author'] as const;
type Entry = { url: string; modified?: string };

export async function sitemapEntries(name: (typeof sitemapNames)[number]): Promise<Entry[]> {
  const posts = (await getPosts()).filter((p) => !p.data.protected);
  switch (name) {
    case 'post':
      return [{ url: '/news/' }, ...posts.map((p) => ({ url: postUrl(p), modified: isoUtc(p.data.updated ?? p.data.date) }))];
    case 'page':
      return ['/', '/關於healthergo/', '/blog/', '/物理治療職業發展/', '/en/'].map((url) => ({ url }));
    case 'category':
      return allCategories.filter((c) => posts.some((p) => inCategory(p, c.path))).map((c) => ({ url: categoryUrl(c.path) }));
    case 'post_tag':
      return [...new Set(posts.flatMap((p) => p.data.tags))].map((t) => ({ url: tagUrl(t) }));
    case 'author':
      return [{ url: AUTHOR_PATH }];
  }
}

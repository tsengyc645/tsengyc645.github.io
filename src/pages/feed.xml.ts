import { displayExcerpt, getPosts, postUrl } from '../lib/posts';
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from '../site.config';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET = async () => {
  const posts = (await getPosts()).filter((p) => !p.data.protected).slice(0, 20);
  const items = posts
    .map((p) => {
      const link = SITE_URL + postUrl(p);
      return `<item><title>${esc(p.data.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(displayExcerpt(p))}</description></item>`;
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(SITE_NAME)}</title><link>${SITE_URL}/</link><description>${esc(SITE_TAGLINE)}</description><language>zh-TW</language>\n${items}\n</channel></rss>\n`,
    { headers: { 'Content-Type': 'application/rss+xml' } },
  );
};

import { SITE_URL } from '../site.config';
import { sitemapNames } from '../lib/sitemap';

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapNames
      .map((n) => `<sitemap><loc>${SITE_URL}/${n}-sitemap.xml</loc></sitemap>`)
      .join('\n')}\n</sitemapindex>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );

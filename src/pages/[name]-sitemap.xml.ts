import type { APIRoute } from 'astro';
import { SITE_URL } from '../site.config';
import { sitemapEntries, sitemapNames } from '../lib/sitemap';

export const getStaticPaths = () => sitemapNames.map((name) => ({ params: { name } }));

export const GET: APIRoute = async ({ params }) => {
  const entries = await sitemapEntries(params.name as (typeof sitemapNames)[number]);
  const body = entries
    .map((e) => `<url><loc>${SITE_URL}${encodeURI(e.url)}</loc>${e.modified ? `<lastmod>${e.modified}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};

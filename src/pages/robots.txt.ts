import type { APIRoute } from 'astro';
import { siteBase } from '@/data/paths';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${siteBase}sitemap-index.xml`, site);
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap.href}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

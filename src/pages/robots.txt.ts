import type { APIRoute } from 'astro';

// robots.txt: le dice a Google que puede leer toda la web y dónde está el sitemap.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);

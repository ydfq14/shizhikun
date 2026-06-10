import type { APIRoute } from 'astro';

const SITE_URL = (import.meta.env.SITE ?? 'https://example.com').replace(/\/$/, '');

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? SITE_URL).replace(/\/$/, '');
  const body = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap-index.xml
`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
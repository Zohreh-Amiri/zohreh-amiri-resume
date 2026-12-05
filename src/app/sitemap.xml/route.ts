import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSiteUrl } from '@/lib/site-url';

export async function GET() {
  const db = getDatabase();
  const baseUrl = getSiteUrl();

  const staticRoutes = [
    '',
    '/analytics',
    '/about',
    '/academic',
    '/research',
    '/publications',
    '/projects',
    '/experience',
    '/skills',
    '/blog',
    '/gallery',
    '/cv',
    '/contact',
  ];

  const blogUrls = db.blogPosts
    .filter((p) => p.status === 'published')
    .map((p) => `/blog/${p.slug}`);

  const projectUrls = db.projects
    .filter((p) => p.status === 'published')
    .map((p) => `/projects/${p.slug}`);

  const allUrls = [...staticRoutes, ...blogUrls, ...projectUrls];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allUrls
    .map(
      (path) => `
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${path === '' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '' ? '1.0' : path.startsWith('/blog') || path.startsWith('/research') ? '0.8' : '0.6'}</priority>
  </url>`
    )
    .join('')}
</urlset>`;

  return new NextResponse(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate',
    },
  });
}

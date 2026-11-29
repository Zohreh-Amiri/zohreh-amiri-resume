import { NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/site-url';

export async function GET() {
  const baseUrl = getSiteUrl();

  const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}

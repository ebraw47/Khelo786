import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://khelo786apk.com.pk';

  const robotsTxt = `# robots.txt for khelo786apk.com.pk
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${baseUrl}/sitemap-index.xml
Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/image-sitemap.xml
`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

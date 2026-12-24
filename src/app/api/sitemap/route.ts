import { NextResponse } from 'next/server';

const baseUrl = 'https://khelo786apk.com.pk';

const blogSlugs = [
  'khelo786-app-review-2026',
  'how-to-download-install-khelo786-apk-pakistan',
  'create-khelo786-account-and-login',
  'khelo786-deposit-jazzcash-easypaisa-guide',
  'khelo786-withdraw-money-guide',
  'khelo786-welcome-bonus-guide',
  'is-khelo786-safe-legal-pakistan',
  'how-to-use-khelo786-app-pakistan-guide',
  'ways-to-earn-money-with-khelo786-2026',
];

export async function GET() {
  type PageType = {
    url: string;
    lastMod: string;
    changeFreq: string;
    priority: number;
    images?: Array<{ loc: string; title: string; caption: string }>;
  };

  const now = new Date().toISOString();

  const mainPages: PageType[] = [
    {
      url: '/',
      lastMod: now,
      changeFreq: 'daily',
      priority: 1.0,
      images: [
        {
          loc: '/KHELO786-GAME-HERO-LOGO.webp',
          title: 'Khelo786 Hero Image',
          caption: 'Khelo786 gaming platform showcase',
        },
      ],
    },
    {
      url: '/download-khelo786',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/KHELO786-GAME-HERO-LOGO.webp',
          title: 'Download Khelo786',
          caption: 'Download Khelo786 APK for Android',
        },
      ],
    },
    {
      url: '/register',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/khelo786-game-register.webp',
          title: 'Khelo786 Register',
          caption: 'Khelo786 register screen with OTP',
        },
      ],
    },
    {
      url: '/login',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/KHELO786-GAME-LOGIN.webp',
          title: 'Khelo786 Login',
          caption: 'Khelo786 login screen',
        },
      ],
    },
    { url: '/deposit-money-in-khelo786', lastMod: now, changeFreq: 'weekly', priority: 0.9 },
    { url: '/withdraw-money-from-khelo786', lastMod: now, changeFreq: 'weekly', priority: 0.9 },
    {
      url: '/khelo786-for-pc',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/KHELO786-GAME-HERO-LOGO.webp',
          title: 'Khelo786 for PC',
          caption: 'Play Khelo786 on PC using Android Emulator',
        },
      ],
    },
    {
      url: '/about-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/KHELO786-GAME-HERO-LOGO.webp',
          title: 'About Khelo786',
          caption: 'Learn about Khelo786 gaming platform',
        },
      ],
    },
    {
      url: '/blog',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.8,
      images: [
        {
          loc: '/KHELO786-GAME-HERO-LOGO.webp',
          title: 'Khelo786 Blog',
          caption: 'Guides and tutorials for Khelo786',
        },
      ],
    },
    { url: '/contact-us', lastMod: now, changeFreq: 'monthly', priority: 0.7 },
    { url: '/privacy', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
    { url: '/disclaimer', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
  ];

  const blogPosts: PageType[] = blogSlugs.map((slug) => ({
    url: `/blog/${slug}`,
    lastMod: now,
    changeFreq: 'monthly',
    priority: 0.8,
  }));

  const allPages = [...mainPages, ...blogPosts];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastMod}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
    <mobile:mobile/>
    ${
      page.images
        ?.map(
          (img) => `
    <image:image>
      <image:loc>${baseUrl}${img.loc}</image:loc>
      <image:title>${img.title}</image:title>
      <image:caption>${img.caption}</image:caption>
    </image:image>`
        )
        .join('') || ''
    }
  </url>`
    )
    .join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

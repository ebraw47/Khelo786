import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Khelo786 Blog - Guides, Tips, Reviews & Tutorials 2026',
  description:
    'Khelo786 blog for Pakistan: app review, APK install, JazzCash & EasyPaisa deposits, withdrawals, bonuses, safety, and responsible 18+ gaming guides.',
  keywords: [
    'Khelo786 blog',
    'Khelo786 guide',
    'Khelo786 review',
    'Khelo786 tips',
    'Khelo786 tutorial',
    'Khelo786 bonuses',
    'Khelo786 safe',
    'Khelo786 Pakistan 2026',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://khelo786apk.com.pk/blog',
  },
  openGraph: {
    title: 'Khelo786 Blog - Guides, Tips & Reviews 2026',
    description: 'Official Khelo786 guides for download, payments, bonuses, and safe play in Pakistan.',
    url: 'https://khelo786apk.com.pk/blog',
    siteName: 'Khelo786',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://khelo786apk.com.pk/KHELO786-GAME-HERO-LOGO.webp',
        width: 1200,
        height: 630,
        alt: 'Khelo786 Blog',
      },
    ],
  },
};

const posts = [
  {
    slug: 'khelo786-app-review-2026',
    title: 'Khelo786 App Review 2026',
    description:
      'Complete honest review: lobby features, slots and sports-style markets, JazzCash & EasyPaisa, pros, cons, and payout notes.',
    readTime: '18 min read',
    featured: true,
  },
  {
    slug: 'how-to-download-install-khelo786-apk-pakistan',
    title: 'How to Download & Install Khelo786 APK in Pakistan',
    description: 'Step-by-step Android install: official APK, unknown sources, and troubleshooting.',
    readTime: '10 min read',
    featured: false,
  },
  {
    slug: 'create-khelo786-account-and-login',
    title: 'How to Create a Khelo786 Account and Login',
    description: 'Register with OTP, set a password, and log in safely on your Pakistani number.',
    readTime: '5 min read',
    featured: false,
  },
  {
    slug: 'khelo786-deposit-jazzcash-easypaisa-guide',
    title: 'Khelo786 Deposit Guide: JazzCash & EasyPaisa',
    description: 'Add balance with local wallets, fix delayed credits, and avoid common deposit mistakes.',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'khelo786-withdraw-money-guide',
    title: 'Khelo786 Withdraw Money Guide',
    description: 'Cash out to JazzCash or EasyPaisa and understand why withdrawals sometimes fail.',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'khelo786-welcome-bonus-guide',
    title: 'Khelo786 Welcome Bonus & Daily Rewards Guide',
    description: 'Welcome offers, daily missions, referrals, and wagering rules explained clearly.',
    readTime: '12 min read',
    featured: false,
  },
  {
    slug: 'is-khelo786-safe-legal-pakistan',
    title: 'Is Khelo786 Safe and Legal in Pakistan?',
    description: 'Official download tips, scam warnings, legal ambiguity, and responsible play.',
    readTime: '14 min read',
    featured: false,
  },
  {
    slug: 'how-to-use-khelo786-app-pakistan-guide',
    title: 'How to Use Khelo786 App in Pakistan: Beginner Guide',
    description: 'End-to-end: download, register, deposit, play, withdraw, and stay in control.',
    readTime: '15 min read',
    featured: false,
  },
  {
    slug: 'ways-to-earn-money-with-khelo786-2026',
    title: 'Ways to Earn Money with Khelo786 in 2026',
    description: 'Gameplay, bonuses, and referrals—realistic expectations for Pakistani players.',
    readTime: '8 min read',
    featured: false,
  },
] as const;

const quickGuides = [
  {
    href: '/download-khelo786',
    title: 'Download APK',
    text: 'Install the latest Khelo786 build safely on Android.',
    img: '/KHELO786-GAME-DOWNLOAD-BONUS.webp',
  },
  {
    href: '/deposit-money-in-khelo786',
    title: 'Deposit Guide',
    text: 'Add funds with JazzCash or EasyPaisa step by step.',
    img: '/khelo786-game-deposit.webp',
  },
  {
    href: '/withdraw-money-from-khelo786',
    title: 'Withdraw Guide',
    text: 'Cash out winnings to your local wallet.',
    img: '/KHELO786-GAME-WITHDRAWL.webp',
  },
] as const;

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-accent">Khelo786 Blog</h1>
      <p className="text-gray-300 mb-8 text-lg">
        Guides, payment help, and responsible gaming tips for Khelo786 players in Pakistan
      </p>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Quick Guides</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {quickGuides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="khelo786-guide-card bg-primary rounded-xl overflow-hidden border border-gray-800 hover:border-accent group block"
            >
              <Image
                src={g.img}
                alt={g.title}
                width={720}
                height={1280}
                sizes="33vw"
                className="w-full h-48 object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-accent mb-2 group-hover:underline">{g.title}</h3>
                <p className="text-gray-300 text-sm">{g.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div
            key={post.slug}
            className={`bg-secondary px-8 py-8 rounded-lg hover:shadow-lg transition-all border-2 ${
              post.featured ? 'border-[#FFA500]' : 'border-gray-700 hover:border-accent'
            }`}
          >
            {post.featured && (
              <div className="inline-block bg-[#FFA500] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                ⭐ FEATURED
              </div>
            )}
            <h2 className="text-2xl font-bold mb-4 text-white">{post.title}</h2>
            <p className="text-gray-300 mb-4">{post.description}</p>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <span>📅 September 2026</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <Link href={`/blog/${post.slug}`} className="text-accent hover:underline font-semibold">
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

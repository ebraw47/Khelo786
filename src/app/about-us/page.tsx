import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DOWNLOAD_APP_URL } from '@/lib/constants';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'About Khelo786 - Pakistan Gaming APK Guide',
  description: 'Learn about Khelo786 on khelo786apk.com.pk — casino games, VIP rewards, JazzCash & EasyPaisa guides for Pakistani players.',
  keywords: ['Khelo786 about', 'about us', 'Khelo786 Pakistan', 'Khelo786 APK', 'gaming platform Pakistan', 'Khelo786'],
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
    canonical: "https://khelo786apk.com.pk/about-us",
  },
  openGraph: {
    title: 'About Khelo786 - Pakistan Gaming APK Guide',
    description: 'Learn about Khelo786 on khelo786apk.com.pk — casino games, VIP rewards, JazzCash & EasyPaisa guides for Pakistani players.',
    url: "https://khelo786apk.com.pk/about-us",
    siteName: "Khelo786",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://khelo786apk.com.pk/KHELO786-GAME-HERO-LOGO.webp",
        width: 1200,
        height: 630,
        alt: "About Khelo786 Pakistan gaming APK guide",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'About Khelo786 - Pakistan Gaming APK Guide',
    description: 'Learn about Khelo786 on khelo786apk.com.pk — casino games, VIP rewards, JazzCash & EasyPaisa guides for Pakistani players.',
    images: ["https://khelo786apk.com.pk/KHELO786-GAME-HERO-LOGO.webp"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About Khelo786</h1>
          </div>
          
          {/* Main Content */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 mb-8">
              <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-start">
                <Link href="/" className="block">
                  <div className="relative w-[280px] h-[280px] md:w-[320px] md:h-[320px] mx-auto md:mx-0 rounded-lg overflow-hidden bg-[#0a1614]">
                    <Image 
                      src="/KHELO786-GAME-HERO-LOGO.webp" 
                      alt="Khelo786 Logo" 
                      width={320}
                      height={320}
                      sizes="(max-width: 768px) 280px, 320px"
                      className="object-contain p-4 w-full h-full"
                      priority
                    />
                  </div>
                </Link>
              </div>
              <div className="w-full md:w-2/3 md:pl-4">
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    Welcome to <Link href="/" className="text-accent hover:underline font-semibold">khelo786apk.com.pk</Link>, the official guide for <Link href="/" className="text-accent hover:underline font-semibold">Khelo786</Link> players in Pakistan. This site explains how to download the Android APK, register, log in, deposit, and withdraw with JazzCash or EasyPaisa. <a href={DOWNLOAD_APP_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">Download Khelo786</a> only from the official button, and play only if you are 18 or older.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Khelo786 is a real-money gaming app. Wins are never guaranteed, bonuses have wagering rules, and you should treat play as entertainment with a budget you can afford to lose.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Our Aim Section */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white text-center">Our Aim!</h2>
            <p className="text-lg md:text-xl text-white leading-relaxed text-center">
              Our aim is to provide the users with the latest and updated information and earning tips about Khelo786. For any type of information or query, you can visit our <Link href="/contact-us" className="underline hover:text-orange-100 font-semibold">contact us page</Link>.
            </p>
          </div>
          
          {/* Contact CTA */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Have Questions?</h2>
            <p className="text-gray-300 mb-6 text-lg">
              We're here to help! Contact our team for any information or queries about Khelo786.
            </p>
            <Link 
              href="/contact-us" 
              className="inline-block bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Khelo786",
              "alternateName": "Khelo786",
              "url": "https://khelo786apk.com.pk",
              "logo": "https://khelo786apk.com.pk/KHELO786-GAME-HERO-LOGO.webp",
              "description": "Khelo786 is a Pakistan-focused gaming APK guide covering download, register, login, deposits, and withdrawals.",
              "foundingDate": "2024",
              "foundingLocation": {
                "@type": "Country",
                "name": "Pakistan"
              },
              "sameAs": [
                "https://www.facebook.com/share/1C1XW5hdAv/?mibextid=wwXIfr"
              ],
              "founder": {
                "@type": "Person",
                "name": "Khelo786 Dev"
              }
            },
            "about": {
              "@type": "Thing",
              "name": "Khelo786 gaming APK",
              "description": "Android gaming app guide for Pakistani players covering casino-style games and local wallets"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://khelo786apk.com.pk/about-us"
            }
          })
        }}
      />
    </div>
  );
} 
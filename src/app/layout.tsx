import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DeferredStyles from "@/components/DeferredStyles";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { BRAND_NAME, LOGO_PATH, SITE_URL, SUPPORT_EMAIL, FACEBOOK_URL } from "@/lib/constants";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#050b0a",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Khelo786 Pakistan Free Download Official APK 2026",
    template: "%s | Khelo786"
  },
  description: "Khelo786 2026 — Download Khelo786 APK for Android. Casino games, VIP rewards, JazzCash & EasyPaisa deposits and withdrawals in Pakistan.",
  keywords: [
    "Khelo786",
    "Khelo786 APK",
    "Khelo786 download",
    "Khelo786 Pakistan",
    "Khelo786 game",
    "Khelo786 app",
    "Khelo786 JazzCash",
    "Khelo786 EasyPaisa",
    "Khelo786 2026",
    "khelo786apk.com.pk"
  ],
  authors: [{ name: "Khelo786 Team" }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  verification: {
    google: "8a7c21f6e90a89ef",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Khelo786 Pakistan Free Download Official APK 2026",
    description: "Download Khelo786 APK. Play casino games, claim VIP & attendance rewards, deposit via JazzCash & EasyPaisa.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: "Khelo786 - Official Gaming APK Pakistan",
      },
      {
        url: `${SITE_URL}/feature/og-image-square.webp`,
        width: 512,
        height: 512,
        alt: "Khelo786 - Official Gaming APK Pakistan",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khelo786 Pakistan Free Download Official APK 2026",
    description: "Download Khelo786 APK. Casino games, VIP rewards, JazzCash & EasyPaisa.",
    creator: "@khelo786",
    images: [
      {
        url: `${SITE_URL}/feature/twitter-card.webp`,
        width: 512,
        height: 512,
        alt: "Khelo786 - Official Gaming APK Pakistan",
      }
    ],
  },
  applicationName: BRAND_NAME,
  category: "Gaming",
  classification: "Real-Money Gaming Platform Pakistan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <meta name="geo.region" content="PK" />
        <meta name="geo.placename" content="Pakistan" />
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" sizes="180x180" />
        <link rel="shortcut icon" href="/favicon.ico?v=2" />

        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        <Script id="deferred-manifest" strategy="lazyOnload">
          {`(function(){var l=document.createElement('link');l.rel='manifest';l.href='/manifest.json';document.head.appendChild(l);})();`}
        </Script>
        {typeof process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID === 'string' &&
         process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
         !/^G-XXXXXXXXXX$/i.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: false,
                  transport_type: 'beacon'
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${poppins.className} antialiased bg-primary text-white min-h-screen flex flex-col`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(255, 165, 0, 0.06) 0%, transparent 42%), radial-gradient(circle at 85% 0%, rgba(0, 80, 71, 0.18) 0%, transparent 45%)",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
          backgroundColor: "#050b0a",
        }}
        suppressHydrationWarning
      >
        <div className="stars-bg fixed inset-0 z-0 opacity-20"></div>
        <Header />
        <main className="flex-grow relative z-10">
        {children}
        </main>
        <DeferredStyles />
        <Footer />
        <ScrollToTopWrapper />
        <WebVitalsTracker />
        
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              "name": BRAND_NAME,
              "url": SITE_URL,
              "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}${LOGO_PATH}`,
                "width": 512,
                "height": 512
              },
              "description": "Khelo786 is Pakistan's real-money gaming APK with casino games, VIP rewards, attendance bonuses, and JazzCash & EasyPaisa deposits and withdrawals.",
              "areaServed": { "@type": "Country", "name": "Pakistan", "alternateName": "PK" },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Customer Support",
                "email": SUPPORT_EMAIL,
                "areaServed": "PK",
                "availableLanguage": ["English", "Urdu"]
              },
              "sameAs": [
                FACEBOOK_URL
              ]
            })
          }}
        />
      </body>
    </html>
  );
}

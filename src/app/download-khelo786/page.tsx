import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { APP_OS, APP_SIZE, SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const TITLE = 'Download Khelo786 APK for Android | Official Install Guide 2026';
const DESCRIPTION =
  'Download Khelo786 APK for Android in Pakistan. Official install steps, unknown-source settings, file checks, and what to do after the APK opens.';
const CANONICAL = `${SITE_URL}/download-khelo786`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Download Khelo786',
    'Khelo786 APK download',
    'Khelo786 Android',
    'Khelo786 APK Pakistan',
    'Khelo786 latest version',
    'install Khelo786 APK',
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
    canonical: CANONICAL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'Khelo786',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/KHELO786-GAME-HERO-LOGO.webp`,
        width: 1200,
        height: 630,
        alt: 'Download Khelo786 APK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/KHELO786-GAME-HERO-LOGO.webp`],
  },
};

const schemaData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Khelo786',
  operatingSystem: APP_OS,
  applicationCategory: 'GameApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'PKR',
    availability: 'https://schema.org/InStock',
  },
  downloadUrl: CANONICAL,
  softwareVersion: 'Latest 2026',
  fileSize: APP_SIZE,
  description: DESCRIPTION,
  screenshot: [
    `${SITE_URL}/khelo786-game-register.webp`,
    `${SITE_URL}/khelo786-game-deposit.webp`,
    `${SITE_URL}/KHELO786-GAME-HERO-LOGO.webp`,
  ],
  image: `${SITE_URL}/KHELO786-GAME-HERO-LOGO.webp`,
  author: {
    '@type': 'Organization',
    name: 'Khelo786',
    url: SITE_URL,
  },
  inLanguage: ['en', 'ur'],
  countriesSupported: 'PK',
};

export default function DownloadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <HowToSchema
        name="How to download and install the Khelo786 APK"
        description={DESCRIPTION}
        url={CANONICAL}
        totalTime="PT8M"
        steps={[
          {
            name: 'Open the official download page',
            text: `Visit ${SITE_DOMAIN}/download-khelo786 and tap the official Download button. Avoid Telegram, WhatsApp, or random APK mirrors.`,
          },
          {
            name: 'Wait for the APK file',
            text: 'Keep the browser open until the .apk file finishes. A file of a few kilobytes is usually an error page, not the app.',
          },
          {
            name: 'Allow install from this source',
            text: 'On Android, open the downloaded file. If prompted, allow Install unknown apps for that browser only, then continue.',
          },
          {
            name: 'Install and open Khelo786',
            text: 'Tap Install, wait for completion, then open the app. Register with OTP or log in with the same mobile number.',
          },
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Download Khelo786 APK', url: CANONICAL },
        ]}
      />

      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-sm text-gray-400 mb-4">
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-300">Download Khelo786 APK</span>
          </p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-white">Download </span>
            <span className="text-[#FFA500]">Khelo786 APK</span>
            <span className="text-white"> for Android</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            This page is the official install guide for the{' '}
            <Link href="/" className="text-accent hover:underline font-semibold">
              Khelo786
            </Link>{' '}
            Android package. Use it when you need the APK file, unknown-source settings, and a
            clean first launch — not a repeat of the homepage overview.
          </p>
        </div>

        <div className="flex justify-center my-10">
          <DownloadButton size="lg" label="DOWNLOAD KHELO786 APK" />
        </div>

        <div className="flex justify-center mb-8">
          <span className="bg-[#0a1614] text-[#4ade80] px-6 py-2 rounded-full text-sm font-semibold">
            Official APK · {APP_SIZE} · {APP_OS}
          </span>
        </div>

        <div className="flex justify-center mb-12">
          <div className="relative" style={{ width: '320px', height: '320px', maxWidth: '100%' }}>
            <Image
              src="/KHELO786-GAME-DOWNLOAD-BONUS.webp"
              alt="Download Khelo786 APK for Android in Pakistan"
              width={320}
              height={320}
              className="object-contain drop-shadow-2xl"
              priority={true}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFA500] text-center">
          Khelo786 APK download details
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                <tr className="bg-[#0a1614]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">App name</td>
                  <td className="py-4 px-6 text-left text-white">Khelo786</td>
                </tr>
                <tr className="bg-[#050b0a]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Package type</td>
                  <td className="py-4 px-6 text-left text-white">Android APK (sideload)</td>
                </tr>
                <tr className="bg-[#0a1614]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Version</td>
                  <td className="py-4 px-6 text-left text-white">Latest 2026</td>
                </tr>
                <tr className="bg-[#050b0a]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Size</td>
                  <td className="py-4 px-6 text-left text-white">{APP_SIZE}</td>
                </tr>
                <tr className="bg-[#0a1614]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Required OS</td>
                  <td className="py-4 px-6 text-left text-white">{APP_OS}</td>
                </tr>
                <tr className="bg-[#050b0a]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Price</td>
                  <td className="py-4 px-6 text-left text-white">Free to download</td>
                </tr>
                <tr className="bg-[#0a1614]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Official source</td>
                  <td className="py-4 px-6 text-left text-white">{SITE_DOMAIN}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <DownloadButton />
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
          Why Khelo786 is installed as an APK
        </h2>
        <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
          <p>
            Real-money gaming apps aimed at Pakistani players are often missing from Google Play.
            That is why Khelo786 is distributed as an Android APK. Sideloading is normal for this
            category, but it also means cloned files circulate on social apps. The only download
            path this site stands behind is the button on {SITE_DOMAIN}.
          </p>
          <p>
            Before you tap Download, confirm you are on this domain, the connection is HTTPS, and
            you have at least 500 MB free storage. The installer itself is compact ({APP_SIZE});
            cache grows after you open the lobby and download game assets.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFA500] text-center">
            How to download and install Khelo786 APK
          </h2>

          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-[#0a1614] rounded-lg p-6 border-l-4 border-[#FFA500]">
              <h3 className="text-xl font-bold text-[#FFA500] mb-3">Step 1: Start from this page</h3>
              <p className="text-gray-300 leading-relaxed">
                Tap Download Khelo786 APK. The button opens the official referral install link.
                Stay on Wi-Fi or a stable 4G connection until the browser shows the file as
                complete. If Chrome asks whether to keep a potentially harmful file, only continue
                when you started the download from {SITE_DOMAIN}.
              </p>
            </div>

            <div className="bg-[#0a1614] rounded-lg p-6 border-l-4 border-[#4ade80]">
              <h3 className="text-xl font-bold text-[#4ade80] mb-3">
                Step 2: Confirm the file is a real APK
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Open Downloads and look for a file ending in .apk. A tiny file of a few KB is
                usually an HTML error page saved with the wrong name. Delete it and download again.
                Do not rename random ZIP files to .apk.
              </p>
            </div>

            <div className="bg-[#0a1614] rounded-lg p-6 border-l-4 border-[#60a5fa]">
              <h3 className="text-xl font-bold text-[#60a5fa] mb-3">
                Step 3: Allow install from this source only
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Tap the APK. Android 8 and newer asks you to allow Install unknown apps for the
                browser or file manager that opened the file. Turn that permission on for that app
                only, finish the install, then you can turn it off again in Settings → Apps →
                Special access. Older Android versions use a single Unknown sources toggle under
                Security.
              </p>
            </div>

            <div className="bg-[#0a1614] rounded-lg p-6 border-l-4 border-[#f97316]">
              <h3 className="text-xl font-bold text-[#f97316] mb-3">
                Step 4: Install, open, then register or log in
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Tap Install and wait until Android reports the app is ready. Open Khelo786. New
                players should follow the{' '}
                <Link href="/register" className="text-accent hover:underline font-semibold">
                  Khelo786 register
                </Link>{' '}
                steps. Returning players should use the{' '}
                <Link href="/login" className="text-accent hover:underline font-semibold">
                  Khelo786 login
                </Link>{' '}
                guide with the same mobile number used at signup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
          Install problems and quick fixes
        </h2>
        <div className="space-y-4">
          <div className="bg-secondary rounded-xl p-6 border border-gray-800">
            <h3 className="text-lg font-bold text-accent mb-2">App not installed</h3>
            <p className="text-gray-300 leading-relaxed">
              Uninstall any older Khelo786 copy first, free storage, and retry with a freshly
              downloaded APK. A signature clash with a previous unofficial build is a common cause.
            </p>
          </div>
          <div className="bg-secondary rounded-xl p-6 border border-gray-800">
            <h3 className="text-lg font-bold text-accent mb-2">Parse error</h3>
            <p className="text-gray-300 leading-relaxed">
              The file is incomplete or not an APK. Delete it, check the download finished, and
              fetch the package again from this page.
            </p>
          </div>
          <div className="bg-secondary rounded-xl p-6 border border-gray-800">
            <h3 className="text-lg font-bold text-accent mb-2">Play Protect warning</h3>
            <p className="text-gray-300 leading-relaxed">
              Google Play Protect often flags sideloaded apps. Only proceed if you started from {SITE_DOMAIN}. If the warning names a different package or publisher than you expect, cancel and re-download.
            </p>
          </div>
          <div className="bg-secondary rounded-xl p-6 border border-gray-800">
            <h3 className="text-lg font-bold text-accent mb-2">iPhone or PC</h3>
            <p className="text-gray-300 leading-relaxed">
              This APK is for Android. On a computer, follow the{' '}
              <Link href="/khelo786-for-pc" className="text-accent hover:underline">
                Khelo786 for PC
              </Link>{' '}
              emulator guide. Some players also open the mobile web lobby in a phone browser.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFA500] text-center">
          After the APK is on your phone
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/register"
            className="bg-secondary px-8 py-8 rounded-lg text-center border border-gray-800 hover:border-accent block"
          >
            <h3 className="text-xl font-semibold mb-3 text-[#FFA500]">Register</h3>
            <p className="text-gray-300">Create a Khelo786 account with a Pakistani mobile OTP.</p>
          </Link>
          <Link
            href="/login"
            className="bg-secondary px-8 py-8 rounded-lg text-center border border-gray-800 hover:border-accent block"
          >
            <h3 className="text-xl font-semibold mb-3 text-[#FFA500]">Login</h3>
            <p className="text-gray-300">Sign in with the number and password from registration.</p>
          </Link>
          <Link
            href="/deposit-money-in-khelo786"
            className="bg-secondary px-8 py-8 rounded-lg text-center border border-gray-800 hover:border-accent block"
          >
            <h3 className="text-xl font-semibold mb-3 text-[#FFA500]">Deposit</h3>
            <p className="text-gray-300">Add funds with JazzCash or EasyPaisa after you log in.</p>
          </Link>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">Safe download checklist</h2>
        <ul className="space-y-3 text-gray-300">
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Download only from {SITE_DOMAIN}. Ignore APK files forwarded on WhatsApp.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Players must be 18+. Real-money games can lose money; set a budget first.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Never share OTP, password, or wallet PIN with anyone offering “install help”.</span>
          </li>
        </ul>
        <p className="mt-6 text-gray-300">
          For a longer walkthrough with screenshots, read the{' '}
          <Link
            href="/blog/how-to-download-install-khelo786-apk-pakistan"
            className="text-accent hover:underline"
          >
            Khelo786 APK install tutorial
          </Link>
          .
        </p>
      </section>

      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <Link href="/" className="text-[#0ea5e9] hover:text-[#6366f1] font-medium transition-colors">
          ← Back to Khelo786 homepage
        </Link>
      </section>
    </>
  );
}

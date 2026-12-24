import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import FaqList from '@/components/FaqList';
import ScreenshotGallery from '@/components/ScreenshotGallery';
import PromoVideo from '@/components/PromoVideo';
import {
  APP_OS,
  APP_SIZE,
  APP_VERSION,
  BRAND_NAME,
  LOGO_PATH,
  SITE_DOMAIN,
  SITE_URL,
  SUPPORT_EMAIL,
} from '@/lib/constants';

const HOME_TITLE = 'Khelo786 APK Download Pakistan 2026';
const HOME_DESCRIPTION =
  'Khelo786 APK download for Pakistan: official Android install, register and login steps, casino lobby, VIP rewards, and JazzCash & EasyPaisa wallets.';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    'Khelo786',
    'Khelo786 APK',
    'Khelo786 download',
    'Khelo786 Pakistan',
    'Khelo786 game',
    'Khelo786 register',
    'Khelo786 login',
    'Khelo786 JazzCash',
    'Khelo786 EasyPaisa',
    'khelo786apk.com.pk',
    'Khelo786 2026',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: 'Khelo786 APK Download Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [`${SITE_URL}/feature/og-image.webp`],
  },
};

const appInfo = [
  { label: 'App Name', value: 'Khelo786' },
  { label: 'Category', value: 'Casino, Cards, Slots, Sports' },
  { label: 'Size', value: APP_SIZE },
  { label: 'Latest Version', value: APP_VERSION },
  { label: 'Required OS', value: APP_OS },
  { label: 'Update', value: '2026' },
  { label: 'Players', value: '18+ only' },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Payments', value: 'JazzCash, EasyPaisa' },
  { label: 'Price', value: 'Free' },
];

const screenshots = [
  { src: '/khelo786-game-register.webp', alt: 'Khelo786 register screen', title: 'Register' },
  { src: '/KHELO786-GAME-LOGIN.webp', alt: 'Khelo786 login screen', title: 'Login' },
  { src: '/khelo786-game-deposit.webp', alt: 'Khelo786 deposit JazzCash EasyPaisa', title: 'Deposit' },
  { src: '/KHELO786-GAME-FIRST-DEPOSIT-BONUS.webp', alt: 'Khelo786 first deposit bonus', title: 'First Deposit Bonus' },
  { src: '/KHELO786-GAME-AVAILABLE-BONUS.webp', alt: 'Khelo786 available bonuses', title: 'Bonuses' },
  { src: '/KHELO786-GAME-VIP.webp', alt: 'Khelo786 VIP rewards', title: 'VIP' },
  { src: '/KHELO786-GAME-ATTENDENCE-REWARDS.webp', alt: 'Khelo786 attendance rewards', title: 'Attendance' },
  { src: '/KHELO786-GAME-WITHDRAWL.webp', alt: 'Khelo786 withdraw wallet', title: 'Withdraw' },
  { src: '/KHELO786-GAME-INVITATION-CHALLANGE.webp', alt: 'Khelo786 invitation challenge', title: 'Invite Friends' },
  { src: '/KHELO786-GAME-REBATE.webp', alt: 'Khelo786 rebate rewards', title: 'Rebate' },
];

const features = [
  {
    title: 'Casino Games in One APK',
    text: 'Browse cards, slots, crash-style titles, fishing games, and sports markets from a single Android lobby built for quick sessions.',
  },
  {
    title: 'JazzCash & EasyPaisa',
    text: 'Fund and cash out with the wallets Pakistani players already use. Always verify the number on screen before confirming a transfer.',
  },
  {
    title: 'Welcome & First Deposit Offers',
    text: 'New accounts can claim signup and first-deposit promotions inside the Bonus centre — read wagering rules before you treat bonus funds as cash.',
  },
  {
    title: 'VIP, Attendance & Rescue Rewards',
    text: 'Daily attendance, VIP deposit tasks, weekly rescue, and rebate campaigns reward consistent play when you meet the stated conditions.',
  },
  {
    title: 'Invite & Agent Commission',
    text: 'Share your referral link, track subordinates, and unlock invitation-challenge rewards when friends register and stay active.',
  },
  {
    title: 'Lightweight Android Install',
    text: `Compact APK (${APP_SIZE}) for ${APP_OS} devices. Download only from ${SITE_DOMAIN} to avoid fake copies.`,
  },
];

const faqs = [
  {
    q: 'Is Khelo786 free to download?',
    a: `Yes. The APK is free from ${SITE_DOMAIN}. Always use the official download button so you avoid modified or fake copies. Full install steps are on the download page.`,
  },
  {
    q: 'How do I register a Khelo786 account?',
    a: 'Install the official APK, open Register, enter a Pakistani mobile number, confirm the OTP, and set a password you do not reuse elsewhere. See the Khelo786 register guide for the full flow.',
  },
  {
    q: 'How do I log in to Khelo786?',
    a: 'Open the app, choose Login, enter the same mobile number used at registration, and type your password. Reset access only from the in-app forgot-password screen. See the Khelo786 login guide.',
  },
  {
    q: 'Which games can I play on Khelo786?',
    a: 'Casino-style cards, slots, crash games, fishing titles, and sports markets may appear in the lobby. Availability can change with each app update.',
  },
  {
    q: 'How do I deposit money on Khelo786?',
    a: 'Open Wallet / Deposit, choose JazzCash or EasyPaisa, enter the amount, complete payment in your wallet app, then confirm the balance update. See our deposit guide for details.',
  },
  {
    q: 'How do I withdraw winnings?',
    a: 'Open Withdraw, bind JazzCash or EasyPaisa in your own name, meet any turnover rules, enter the amount, and submit. Never pay a “release fee” to a private number.',
  },
  {
    q: 'Does Khelo786 have bonuses and VIP rewards?',
    a: 'Yes. First deposit, attendance, VIP tasks, rebates, rescue rewards, promo codes, and invitation challenges may appear under Activity / Bonus. Terms and wagering apply.',
  },
  {
    q: 'Can I earn from inviting friends?',
    a: 'The Invitation Challenge and agent commission tools let you share a link and track invites. Rewards usually require successful registration and qualifying activity.',
  },
  {
    q: 'Is Khelo786 available on iPhone or PC?',
    a: 'Primary install is Android APK. Some players open the mobile web lobby in a browser; on PC use an Android emulator — see our PC guide.',
  },
  {
    q: 'Is Khelo786 safe and legal in Pakistan?',
    a: 'Download only from trusted sources, never share OTP/PIN, and play 18+. Online gaming rules in Pakistan can be complex — treat play as entertainment and check current local guidance.',
  },
];

export default function HomePage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${LOGO_PATH}`,
        description:
          'Khelo786 official Pakistan APK guide — casino games, VIP rewards, JazzCash & EasyPaisa.',
        areaServed: { '@type': 'Country', name: 'Pakistan', alternateName: 'PK' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: SUPPORT_EMAIL,
          areaServed: 'PK',
          availableLanguage: ['English', 'Urdu'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'ur'],
      },
      {
        '@type': 'SoftwareApplication',
        name: BRAND_NAME,
        operatingSystem: APP_OS,
        applicationCategory: 'GameApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
        downloadUrl: `${SITE_URL}/download-khelo786`,
        softwareVersion: APP_VERSION,
        fileSize: APP_SIZE,
        image: `${SITE_URL}${LOGO_PATH}`,
        author: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero */}
      <section className="relative py-10 md:py-16 px-4 overflow-visible">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 70% 20%, rgba(255,165,0,0.18), transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(14,165,233,0.12), transparent 50%)',
          }}
        />
        <div className="container mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight">
                Khelo786 APK Download Pakistan 2026
              </h1>
              <p className="text-xl md:text-2xl font-semibold mb-6 text-[#FFA500]">
                Official Android install, register, and login guide
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                Casino games, VIP rewards, attendance bonuses, and JazzCash &amp; EasyPaisa wallets —
                download the official Khelo786 APK only from the button below.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center lg:items-start justify-center lg:justify-start mb-4">
                <DownloadButton size="lg" label="DOWNLOAD KHELO786" />
              </div>
              <p className="text-sm text-gray-400 mb-8">
                New here? Follow{' '}
                <Link href="/register" className="text-accent hover:underline font-semibold">
                  Khelo786 register
                </Link>{' '}
                or{' '}
                <Link href="/login" className="text-accent hover:underline font-semibold">
                  Khelo786 login
                </Link>
                .
              </p>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                {[
                  { n: APP_SIZE, l: 'App Size' },
                  { n: APP_OS, l: 'Android' },
                  { n: '18+', l: 'Players Only' },
                ].map((s) => (
                  <div key={s.l} className="text-center lg:text-left">
                    <div className="text-2xl font-bold text-accent">{s.n}</div>
                    <div className="text-sm text-gray-400">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">*Available for Android devices</p>
            </div>
            <div className="flex-shrink-0">
              <div className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px]">
                <Image
                  src={LOGO_PATH}
                  alt="Khelo786 Official Logo — khelo786apk.com.pk"
                  width={640}
                  height={640}
                  className="object-contain w-full h-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 260px, 340px"
                  quality={80}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PromoVideo />

      {/* App info */}
      <section className="py-10 px-4 bg-secondary/40">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
            Khelo786 Download Info
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-800">
            <table className="w-full text-left">
              <tbody>
                {appInfo.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-primary' : 'bg-secondary'}>
                    <th className="py-3 px-4 md:px-6 text-accent font-semibold w-1/3">{row.label}</th>
                    <td className="py-3 px-4 md:px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-6">
            <DownloadButton />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">What is Khelo786?</h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              <Link href="/" className="text-accent hover:underline font-semibold">
                Khelo786
              </Link>{' '}
              is a Pakistan-focused real-money gaming app that brings casino-style entertainment onto
              Android phones. Players open one lobby for cards, slots, crash titles, fishing games,
              and sports markets — then manage balance with JazzCash or EasyPaisa.
            </p>
            <p>
              Beyond gameplay, Khelo786 highlights an Activity centre with first-deposit offers, daily
              attendance, VIP deposit tasks, rebates, rescue rewards, promo codes, and invitation
              challenges. Features can change by version, so always check what the current build shows
              before depositing.
            </p>
            <p>
              This site ({SITE_DOMAIN}) is the official guide for safe download, registration,
              deposits, withdrawals, and bonus terms — with responsible play for adults 18+ only.
            </p>
          </div>
        </div>
      </section>

      {/* Why popular */}
      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Why Players Choose Khelo786 in Pakistan
          </h2>
          <ul className="space-y-3 text-lg text-gray-300">
            {[
              'Local payments: JazzCash & EasyPaisa for deposits and withdrawals in PKR.',
              'Game mix: cards, slots, crash, fishing, and sports in one mobile lobby.',
              'Reward stack: welcome, attendance, VIP, rebate, rescue, and invite campaigns.',
              'Mobile-first APK sized for mid-range Android phones on 3G/4G or Wi‑Fi.',
              'Account tools: wallet, message centre, promo codes, and team/agent tracking.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How to start */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">How to Start with Khelo786</h2>
          <ol className="space-y-4">
            {[
              `Open ${SITE_DOMAIN} and tap Download, or read the download Khelo786 APK guide first.`,
              'Allow install from that source if Android asks, open the APK, and finish setup.',
              'Launch Khelo786, register with OTP, or log in with the same mobile number.',
              'Open Activity / Bonus to claim welcome, attendance, or download rewards shown.',
              'Optional: deposit via JazzCash or EasyPaisa, then pick a game from the lobby.',
              'Play responsibly (18+) and withdraw only when turnover and wallet rules are met.',
            ].map((step, i) => (
              <li key={step} className="flex gap-4 bg-secondary rounded-xl p-4 border border-gray-800">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-primary font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-gray-300 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
            <DownloadButton size="lg" label="DOWNLOAD KHELO786 NOW" />
          </div>
          <p className="mt-6 text-center text-gray-300">
            After install, use the{' '}
            <Link href="/register" className="text-accent hover:underline font-semibold">
              Khelo786 register guide
            </Link>{' '}
            or the{' '}
            <Link href="/login" className="text-accent hover:underline font-semibold">
              Khelo786 login guide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Rewards spotlight — content gap vs competitors */}
      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Khelo786 Bonuses, VIP & Rewards
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
            Competitors mention “promotions” vaguely — here is what players actually look for inside
            Khelo786 Activity. Bonuses are not free cash; wagering and expiry rules apply.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'First Deposit Bonus',
                text: 'Boost your first top-up when the offer is active.',
                img: '/KHELO786-GAME-FIRST-DEPOSIT-BONUS.webp',
              },
              {
                title: 'Attendance Rewards',
                text: 'Check in daily to unlock streak-style gifts.',
                img: '/KHELO786-GAME-ATTENDENCE-REWARDS.webp',
              },
              {
                title: 'VIP Deposit Tasks',
                text: 'Climb VIP levels with deposit and play tasks.',
                img: '/KHELO786-GAME-VIP-DEPOSIT-TASK.webp',
              },
              {
                title: 'Rebate & Cash Everyday',
                text: 'Claim rebate and everyday cashback-style rewards.',
                img: '/KHELO786-GAME-REBATE.webp',
              },
              {
                title: 'Rescue Rewards',
                text: 'Daily and weekly rescue help after tough sessions.',
                img: '/KHELO786-GAME-WEEKLY-RESCUE-REWARD.webp',
              },
              {
                title: 'Invitation Challenge',
                text: 'Invite friends and track team / agent commissions.',
                img: '/KHELO786-GAME-INVITATION-CHALLANGE.webp',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-primary rounded-xl overflow-hidden border border-gray-800"
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  width={720}
                  height={1280}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-accent mb-2">{card.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link
              href="/blog/khelo786-welcome-bonus-guide"
              className="text-accent hover:underline font-semibold"
            >
              Full Khelo786 bonus & VIP guide →
            </Link>
          </p>
        </div>
      </section>

      {/* Payments */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            JazzCash & EasyPaisa on Khelo786
          </h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              Pakistani players search heavily for <strong className="text-white">Khelo786 JazzCash</strong>{' '}
              and <strong className="text-white">Khelo786 EasyPaisa</strong>. Deposits move funds from
              your wallet into the app balance; withdrawals send eligible winnings back to a number in
              your name.
            </p>
            <p>
              Before any transfer: confirm the recipient details shown in-app, save the transaction ID,
              never share your PIN or OTP, and ignore anyone who asks for an extra “tax” or “release”
              payment on WhatsApp.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <Link
              href="/deposit-money-in-khelo786"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Deposit Guide</h3>
              <p className="text-gray-300 text-sm">
                Step-by-step JazzCash & EasyPaisa top-ups, limits, and delayed-credit tips.
              </p>
            </Link>
            <Link
              href="/withdraw-money-from-khelo786"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Withdraw Guide</h3>
              <p className="text-gray-300 text-sm">
                Bind your wallet, meet turnover, and cash out safely without scam fees.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-12 md:py-16 bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-3">
            Khelo786 App Screenshots
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-8">
            Use the arrows to browse login, deposit, bonuses, VIP, withdraw, invite, and more.
          </p>
        </div>
        <ScreenshotGallery shots={screenshots} />
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Top Features of Khelo786
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div key={f.title} className="bg-secondary rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold text-accent mb-2">
                  {i + 1}. {f.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pros / cons — competitor gap */}
      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Khelo786 Pros & Cons
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-accent mb-4">Pros</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Mobile lobby with many casino-style categories</li>
                <li>• JazzCash & EasyPaisa wallet flows for Pakistan</li>
                <li>• Rich Activity centre (VIP, attendance, rescue, invite)</li>
                <li>• Lightweight APK and simple account navigation</li>
                <li>• Referral / agent tools for inviting friends</li>
              </ul>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-accent mb-4">Cons</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Real-money play always risks financial loss</li>
                <li>• Bonuses usually carry wagering and expiry rules</li>
                <li>• Features and payment options can change by version</li>
                <li>• Withdrawal speed depends on verification and rules</li>
                <li>• APKs from random sites may be fake or unsafe</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Stay Safe on Khelo786
          </h2>
          <ul className="space-y-3 text-gray-300">
            {[
              `Download only via ${SITE_DOMAIN} — ignore random Telegram/WhatsApp APK links.`,
              'Never share password, OTP, or JazzCash / EasyPaisa PIN with anyone.',
              'Withdraw only to a wallet registered in your own name.',
              'Treat gaming as entertainment; set a budget and stop when it is gone.',
              'Adults 18+ only. If play stops being fun, take a break and seek help.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/blog/is-khelo786-safe-legal-pakistan" className="text-accent hover:underline">
              Is Khelo786 safe & legal in Pakistan? →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 px-4 overflow-visible">
        <div className="container mx-auto max-w-3xl overflow-visible">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Frequently Asked Questions
          </h2>
          <FaqList faqs={faqs} />
          <p className="text-center text-gray-500 text-sm mt-8">
            Need help? Visit{' '}
            <Link href="/contact-us" className="text-accent hover:underline">
              Contact Us
            </Link>{' '}
            or email {SUPPORT_EMAIL}
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 px-4 bg-secondary/40">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Play Khelo786?</h2>
          <p className="text-gray-300 mb-8">
            Get the official APK from {SITE_DOMAIN} — play responsibly, 18+ only.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
            <DownloadButton size="lg" label="DOWNLOAD KHELO786 APK" />
          </div>
        </div>
      </section>
    </>
  );
}

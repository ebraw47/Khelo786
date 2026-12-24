import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const TITLE = 'Khelo786 Login Pakistan 2026 | Sign In to Your Account';
const DESCRIPTION =
  'Khelo786 login guide for Pakistan: sign in with your registered mobile number, reset a forgotten password, and avoid fake login pages that steal OTPs.';
const CANONICAL = `${SITE_URL}/login`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Khelo786 login',
    'Khelo786 sign in',
    'Khelo786 account login',
    'Khelo786 forgot password',
    'Khelo786 Pakistan login',
    'Khelo786 app login',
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
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'Khelo786',
    locale: 'en_US',
    type: 'article',
    images: [
      {
        url: `${SITE_URL}/KHELO786-GAME-LOGIN.webp`,
        width: 720,
        height: 1280,
        alt: 'Khelo786 login screen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/KHELO786-GAME-LOGIN.webp`],
  },
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-primary">
      <HowToSchema
        name="How to log in to Khelo786"
        description={DESCRIPTION}
        url={CANONICAL}
        totalTime="PT3M"
        image={`${SITE_URL}/KHELO786-GAME-LOGIN.webp`}
        steps={[
          {
            name: 'Open the official Khelo786 app',
            text: `Install or update the APK from ${SITE_DOMAIN}, then launch the app. Do not type your password into a random browser page.`,
          },
          {
            name: 'Tap Login',
            text: 'On the welcome screen choose Login, not Register, if the account already exists.',
          },
          {
            name: 'Enter mobile number and password',
            text: 'Use the same Pakistani mobile number from registration and the password you set. Submit only inside the app.',
          },
          {
            name: 'Recover access if needed',
            text: 'If the password is wrong, use the in-app forgot-password flow and the SMS OTP. Never send that OTP to anyone.',
          },
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Khelo786 Login', url: CANONICAL },
        ]}
      />

      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm text-gray-400 mb-6">
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-300">Khelo786 Login</span>
            </p>
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/KHELO786-GAME-LOGIN.webp"
                alt="Khelo786 login screen with mobile number and password"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Khelo786 Login Pakistan 2026
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Sign in with your registered mobile number and password inside the official app
            </p>
            <DownloadButton label="OPEN OFFICIAL APP" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                <strong className="text-white">Khelo786 login</strong> is the step after you already
                created an account. This website cannot sign you in. The live form lives in the
                Android app (or the official mobile lobby). If a search result opens a page that
                asks for your password and then your SMS code, treat it as a clone.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Use the number from{' '}
                <Link href="/register" className="text-accent hover:underline font-semibold">
                  Khelo786 register
                </Link>
                . Changing SIMs without updating the account is the usual reason a returning player
                cannot receive a reset OTP.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              How to log in to Khelo786
            </h2>
            <div className="space-y-6">
              {[
                {
                  n: '1',
                  title: 'Open the installed Khelo786 app',
                  body: `If the icon is missing, download the APK again from ${SITE_DOMAIN} and install it over a clean copy. Then launch the app from the home screen.`,
                },
                {
                  n: '2',
                  title: 'Choose Login',
                  body: 'Tap Login on the welcome screen. Register is only for a number that has never been used on Khelo786.',
                },
                {
                  n: '3',
                  title: 'Enter the registered mobile number',
                  body: 'Type the same digits you used at signup. A new SIM needs the old number’s account recovery, not a second registration.',
                },
                {
                  n: '4',
                  title: 'Enter your password and submit',
                  body: 'Type the password carefully, including capital letters. After several failed tries the app may pause login — wait, then try once more or reset.',
                },
                {
                  n: '5',
                  title: 'Confirm you reached the lobby',
                  body: 'A successful login shows the game lobby, wallet balance, and profile. If you still see a web page asking for OTP, you are not inside the official app.',
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="bg-primary rounded-xl p-6 border border-gray-800 flex gap-4"
                >
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-primary font-bold flex items-center justify-center">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-10">
              <DownloadButton size="lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Forgot password on Khelo786
          </h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              On the login screen, tap the forgot-password or reset option if it is shown. Enter the
              registered mobile number, request the SMS code, and set a new password. Keep the new
              password different from your wallet PIN.
            </p>
            <p>
              If the reset SMS never arrives, the account may be tied to a number you no longer
              hold. Contact support from the in-app help centre or the{' '}
              <Link href="/contact-us" className="text-accent hover:underline">
                contact page
              </Link>{' '}
              on this site. Do not pay a stranger who claims they can “unlock” the account.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary/40">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Khelo786 login errors
          </h2>
          <div className="space-y-4">
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">Wrong password</h3>
              <p className="text-gray-300 leading-relaxed">
                Check caps lock and extra spaces. If you recently changed the password on another
                phone, use the latest one. Reset only through the official app flow.
              </p>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">Account not found</h3>
              <p className="text-gray-300 leading-relaxed">
                The number may never have finished OTP registration. Complete{' '}
                <Link href="/register" className="text-accent hover:underline">
                  Khelo786 register
                </Link>{' '}
                if this SIM is new to the app.
              </p>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">Logged out on a new device</h3>
              <p className="text-gray-300 leading-relaxed">
                Installing the APK on a second phone does not copy the session. Log in again with
                the same number and password. Avoid staying signed in on a shared device.
              </p>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">Fake login page</h3>
              <p className="text-gray-300 leading-relaxed">
                Official login does not happen on a random “khelo786 login” clone that asks you to
                pay a verification fee. Close the page and use the app from the{' '}
                <Link href="/download-khelo786" className="text-accent hover:underline">
                  download guide
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay signed in safely</h2>
          <ul className="space-y-3 text-gray-300 text-lg mb-8">
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>Never share OTP, password, or JazzCash / EasyPaisa PIN in chat.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>Log out on phones you lend to someone else.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>After login, deposits and withdrawals stay on the wallet screens — see those guides next.</span>
            </li>
          </ul>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/deposit-money-in-khelo786"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Deposit after login</h3>
              <p className="text-gray-300 text-sm">JazzCash and EasyPaisa top-up steps.</p>
            </Link>
            <Link
              href="/withdraw-money-from-khelo786"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Withdraw after login</h3>
              <p className="text-gray-300 text-sm">Bind a wallet in your own name, then cash out.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

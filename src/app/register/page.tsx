import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const TITLE = 'Khelo786 Register Pakistan 2026 | Create Account with OTP';
const DESCRIPTION =
  'Khelo786 register guide for Pakistan: install the official APK, verify a mobile number with OTP, set a password, and avoid fake signup pages.';
const CANONICAL = `${SITE_URL}/register`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Khelo786 register',
    'Khelo786 registration',
    'Khelo786 sign up',
    'Khelo786 OTP',
    'Khelo786 account Pakistan',
    'create Khelo786 account',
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
        url: `${SITE_URL}/khelo786-game-register.webp`,
        width: 720,
        height: 1280,
        alt: 'Khelo786 register screen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/khelo786-game-register.webp`],
  },
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-primary">
      <HowToSchema
        name="How to register a Khelo786 account"
        description={DESCRIPTION}
        url={CANONICAL}
        totalTime="PT5M"
        image={`${SITE_URL}/khelo786-game-register.webp`}
        steps={[
          {
            name: 'Install the official Khelo786 APK',
            text: `Download the APK from ${SITE_DOMAIN} and install it on Android before you open Register.`,
          },
          {
            name: 'Open Register',
            text: 'Launch Khelo786 and tap Register. Use only the in-app form, not a website that asks for your OTP.',
          },
          {
            name: 'Enter mobile number and OTP',
            text: 'Type a Pakistani mobile number you control, request the SMS code, and enter the OTP before it expires.',
          },
          {
            name: 'Set a password and finish',
            text: 'Choose a unique password, confirm any invite code if you have one, and submit. Then log in with the same number.',
          },
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Khelo786 Register', url: CANONICAL },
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
              <span className="text-gray-300">Khelo786 Register</span>
            </p>
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/khelo786-game-register.webp"
                alt="Khelo786 register screen with mobile number and OTP"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Khelo786 Register Pakistan 2026
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Create a new account with your mobile number, OTP, and a password you control
            </p>
            <DownloadButton label="DOWNLOAD TO REGISTER" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                <strong className="text-white">Khelo786 register</strong> happens inside the Android
                app after you install the official APK. This site does not host a live signup form.
                If a page asks you to type an OTP into a browser form that is not the Khelo786 app,
                close it. Use the download button, install the package, then register on the phone.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                You need a Pakistani mobile number that can receive SMS, a connection stable enough
                for the code to arrive, and you must be 18 or older. Keep the same number for later{' '}
                <Link href="/login" className="text-accent hover:underline font-semibold">
                  Khelo786 login
                </Link>{' '}
                and for JazzCash or EasyPaisa wallets you bind in your own name.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              How to register on Khelo786
            </h2>
            <div className="space-y-6">
              {[
                {
                  n: '1',
                  title: 'Install the official APK first',
                  body: `Open the download Khelo786 APK page on ${SITE_DOMAIN}, install the file, and launch the app. Registration cannot finish on a phone that still has only a browser shortcut.`,
                },
                {
                  n: '2',
                  title: 'Tap Register on the welcome screen',
                  body: 'The first screen offers Login and Register. Choose Register. If you already created an account, do not register a second number — go to login instead.',
                },
                {
                  n: '3',
                  title: 'Enter the mobile number you will keep',
                  body: 'Type the number without sharing it with agents who offer “help registering”. The SMS OTP is proof that you control that SIM. Wait for the code; do not request it ten times in a row or the app may pause SMS.',
                },
                {
                  n: '4',
                  title: 'Submit the OTP before it expires',
                  body: 'Enter the digits exactly as received. If the SMS is delayed, check signal, disable SMS filters, and request a new code after the timer ends. Never forward the OTP to anyone on WhatsApp.',
                },
                {
                  n: '5',
                  title: 'Set a unique password',
                  body: 'Use a password you do not reuse on JazzCash, EasyPaisa, or email. Confirm it, add an invite or referral code only if a friend actually gave you one, and submit.',
                },
                {
                  n: '6',
                  title: 'Log in and check the wallet screen',
                  body: 'After success, sign in with the same number and password. Open the profile and wallet once so you know the account is live before any deposit.',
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
            Before you create the account
          </h2>
          <ul className="space-y-3 text-gray-300 text-lg">
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>One person, one number. Extra accounts can trigger bonus or withdrawal checks.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>
                Register only after you{' '}
                <Link href="/download-khelo786" className="text-accent hover:underline">
                  download the Khelo786 APK
                </Link>{' '}
                from this domain.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>Write the password down offline. Support will not ask for it in chat.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">•</span>
              <span>Invite codes are optional. Skip any “agent” who demands a fee to register you.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary/40">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Khelo786 register problems
          </h2>
          <div className="space-y-4">
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">OTP not received</h3>
              <p className="text-gray-300 leading-relaxed">
                Confirm the number, wait for the resend timer, and check that SMS is not blocked by
                a spam filter. Switch from Wi-Fi calling issues by using the SIM’s normal SMS path.
              </p>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">Number already registered</h3>
              <p className="text-gray-300 leading-relaxed">
                That SIM already has an account. Open{' '}
                <Link href="/login" className="text-accent hover:underline">
                  Khelo786 login
                </Link>{' '}
                and use forgot password if you no longer remember the credentials.
              </p>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-accent mb-2">Invite code rejected</h3>
              <p className="text-gray-300 leading-relaxed">
                Leave the field blank and finish registration. A wrong code should not block a
                genuine new player from creating the account.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">After Khelo786 register</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Once the account exists, log in, review Activity bonuses, and only then consider a
            deposit. Read the{' '}
            <Link href="/deposit-money-in-khelo786" className="text-accent hover:underline">
              deposit guide
            </Link>{' '}
            before sending JazzCash or EasyPaisa funds. For extra account-safety notes, see the{' '}
            <Link
              href="/blog/create-khelo786-account-and-login"
              className="text-accent hover:underline"
            >
              account and login article
            </Link>
            .
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/login"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Khelo786 Login</h3>
              <p className="text-gray-300 text-sm">Sign in with the number you just registered.</p>
            </Link>
            <Link
              href="/download-khelo786"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Download APK</h3>
              <p className="text-gray-300 text-sm">Install steps if the app is not on the phone yet.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

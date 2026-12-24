'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileNavigation from './MobileNavigation';
import { BRAND_NAME, HEADER_LOGO_PATH } from '@/lib/constants';

export default function Header() {
  return (
    <header className="bg-primary py-3 px-4 md:px-8 sticky top-0 z-30 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <div className="relative h-9 w-[140px] md:h-10 md:w-[160px] mr-1">
            <Image
              src={HEADER_LOGO_PATH}
              alt={`${BRAND_NAME} Logo`}
              width={160}
              height={40}
              className="object-contain object-left w-full h-full"
              priority={true}
              fetchPriority="high"
            />
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-x-3 xl:gap-x-4 text-sm">
          <Link href="/" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Home
          </Link>
          <Link href="/download-khelo786" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Download
          </Link>
          <Link href="/register" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Register
          </Link>
          <Link href="/login" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Login
          </Link>
          <Link href="/deposit-money-in-khelo786" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Deposit
          </Link>
          <Link href="/withdraw-money-from-khelo786" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Withdraw
          </Link>
          <Link href="/khelo786-for-pc" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            PC Version
          </Link>
          <Link href="/about-us" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            About Us
          </Link>
          <Link href="/blog" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Blog
          </Link>
          <Link href="/contact-us" className="text-white hover:text-accent font-medium transition-colors whitespace-nowrap">
            Contact Us
          </Link>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}

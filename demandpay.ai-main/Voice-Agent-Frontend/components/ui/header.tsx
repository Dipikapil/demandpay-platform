'use client';

import Image from 'next/image';
import logo from '@/public/logo.png';

// 🔁 Update path if your logo is in a different location

export default function Header() {
  return (
    <header className="fixed top-0 left-0 z-50 hidden w-full flex-row justify-between p-6 md:flex">
      {/* Logo (left) */}
      <a
        target="_blank"
        href="https://demandpay.in/"
        rel="noopener noreferrer"
        className="scale-100 transition-transform duration-300 hover:scale-110"
      >
        <Image src={logo} alt="companyLogo" className="block size-16 dark:hidden" />
      </a>

      {/* DemandPay text (right) */}
      <span className="text-foreground font-mono text-xs font-bold tracking-wider uppercase">
        <a
          target="_blank"
          href="https://demandpay.in/"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          DemandPay
        </a>
      </span>
    </header>
  );
}

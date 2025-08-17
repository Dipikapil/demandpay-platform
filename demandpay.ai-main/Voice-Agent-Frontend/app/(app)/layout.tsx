import Image from 'next/image';
import logo from '../../public/logo.png';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default async function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <header className="fixed top-0 left-0 z-50 hidden w-full flex-row justify-between p-6 md:flex">
        <a
          target="_blank"
          href="https://demandpay.in/"
          className="scale-100 transition-transform duration-300 hover:scale-110"
        >
          <Image src={logo} alt={`companyLogo`} className="block size-16 dark:hidden" />
        </a>
        <span className="text-foreground font-mono text-xs font-bold tracking-wider uppercase">
          <a target="_blank" href="https://demandpay.in/" className="underline underline-offset-4">
            DemandPay
          </a>
        </span>
      </header>
      {children}
    </>
  );
}

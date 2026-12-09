import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { InquiryProvider } from '@/components/InquiryContext';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'SP Vet Care Limited — Veterinary Vaccines & Cold-Chain Distribution in Bangladesh',
    template: '%s | SP Vet Care Limited',
  },
  description:
    'Dhaka-based veterinary vaccine manufacturer and cold-chain animal health enterprise delivering live attenuated and inactivated poultry vaccines (+2°C to +8°C) across Bangladesh since 2000.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    shortcut: ['/favicon.ico'],
  },
  openGraph: {
    title: 'SP Vet Care Limited — Veterinary Vaccines & Cold-Chain Distribution in Bangladesh',
    description:
      'Dhaka-based veterinary vaccine manufacturer and cold-chain animal health enterprise delivering live attenuated and inactivated poultry vaccines (+2°C to +8°C) across Bangladesh since 2000.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SP Vet Care Limited — Veterinary Vaccines & Cold-Chain Distribution in Bangladesh',
    description:
      'Dhaka-based veterinary vaccine manufacturer and cold-chain animal health enterprise delivering live attenuated and inactivated poultry vaccines (+2°C to +8°C) across Bangladesh since 2000.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#172B45] font-[var(--font-body)] antialiased selection:bg-[#EAF5FF] selection:text-[#073B75]"
      >
        <InquiryProvider>
          <Navbar />
          <main id="top" className="flex-1">
            {children}
          </main>
          <Footer />
        </InquiryProvider>
      </body>
    </html>
  );
}

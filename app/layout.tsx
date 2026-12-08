import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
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
  title: 'SP Vet Care Limited — Advancing Animal Health Through Quality & Innovation',
  description:
    'Dhaka-based animal health and veterinary distribution enterprise delivering targeted poultry, livestock, and nutrition solutions across Bangladesh.',
  openGraph: {
    title: 'SP Vet Care Limited — Advancing Animal Health Through Quality & Innovation',
    description:
      'Dhaka-based animal health and veterinary distribution enterprise delivering targeted poultry, livestock, and nutrition solutions across Bangladesh.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SP Vet Care Limited — Advancing Animal Health Through Quality & Innovation',
    description:
      'Dhaka-based animal health and veterinary distribution enterprise delivering targeted poultry, livestock, and nutrition solutions across Bangladesh.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-[#172B45] font-[var(--font-body)] antialiased selection:bg-[#EAF5FF] selection:text-[#073B75]"
      >
        {children}
      </body>
    </html>
  );
}

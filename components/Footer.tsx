'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldPlus } from 'lucide-react';
import { COMPANY_CONTACT } from '@/lib/vet-data';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-[#073B75] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-3 self-start">
              <div className="w-10 h-10 rounded-lg bg-[#1266B3] flex items-center justify-center text-white shrink-0">
                <ShieldPlus className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-[var(--font-display)] text-[18px] font-semibold text-white">
                {COMPANY_CONTACT.companyName}
              </span>
            </Link>
            <p className="text-[14px] leading-[1.6] text-white/85 max-w-sm">
              Since 2000, enhancing animal health and well-being across Bangladesh with contemporary, affordable veterinary vaccines and strict +2°C to +8°C cold-chain integrity.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-[13px] font-semibold tracking-wider text-white/95">Navigation</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/cold-chain" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Cold Chain
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[13px] font-semibold tracking-wider text-white/95">
              Vaccine Categories
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/products" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  All Poultry Vaccines
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Live Attenuated (SPF-Egg)
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Inactivated Oil Emulsion
                </Link>
              </li>
              <li>
                <Link href="/cold-chain" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  +2°C to +8°C Cold Chain
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[13px] font-semibold tracking-wider text-white/95">Our Offices</h4>
            <p className="text-[14px] leading-[1.6] text-white/85">
              <span className="font-semibold text-white">Company Office:</span>{' '}
              {COMPANY_CONTACT.companyOffice.address}
            </p>
            <p className="text-[14px] leading-[1.6] text-white/85">
              <span className="font-semibold text-white">Head Office:</span>{' '}
              {COMPANY_CONTACT.headOffice.address}
            </p>
            <p className="text-[14px] text-white/85 tabular-nums">
              Tel: {COMPANY_CONTACT.phones.join(', ')}
            </p>
            <p className="text-[14px] text-white/85">
              Email: {COMPANY_CONTACT.emails.join(' / ')}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[14px] text-white/80">
            © 2026 SP Vet Care Limited. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <Link href="/cold-chain" className="text-[14px] text-white/80 hover:text-white transition-colors">
              Cold Chain (+2°C to +8°C)
            </Link>
            <Link href="/cold-chain#knowledge" className="text-[14px] text-white/80 hover:text-white transition-colors">
              Technical Briefs
            </Link>
            <Link href="/admin" className="text-[14px] text-white/60 hover:text-white transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

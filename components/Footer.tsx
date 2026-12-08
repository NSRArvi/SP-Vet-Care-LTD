import React from 'react';
import { ShieldPlus } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/vet-data';

export default function Footer() {
  return (
    <footer className="bg-[#073B75] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1266B3] flex items-center justify-center text-white shrink-0">
                <ShieldPlus className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-[var(--font-display)] text-[18px] font-semibold text-white">
                SP Vet Care Limited
              </span>
            </div>
            <p className="text-[14px] leading-[1.6] text-white/85 max-w-sm">
              Advancing animal health, veterinary healthcare, and livestock nutrition solutions across Bangladesh through scientific quality and dependable distribution.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-[13px] font-semibold tracking-wider text-white/95">Navigation</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#top" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#partners" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Partners
                </a>
              </li>
              <li>
                <a href="#knowledge" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Resources
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[14px] text-white/80 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[13px] font-semibold tracking-wider text-white/95">
              Product Categories
            </h4>
            <ul className="flex flex-col gap-2">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#products"
                    className="text-[14px] text-white/80 hover:text-white transition-colors"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[13px] font-semibold tracking-wider text-white/95">Head Office</h4>
            <p className="text-[14px] leading-[1.6] text-white/85">
              382, H/3 E Nakhalpara Rd, Dhaka 1215, Bangladesh
            </p>
            <p className="text-[14px] text-white/85 tabular-nums">Tel: +880 2-3429830440</p>
            <p className="text-[14px] text-white/85">Email: info@spvet-bd.com</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[14px] text-white/80">
            © 2026 SP Vet Care Limited. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <a href="#contact" className="text-[14px] text-white/80 hover:text-white transition-colors">
              Partner Desk
            </a>
            <a href="#knowledge" className="text-[14px] text-white/80 hover:text-white transition-colors">
              Technical Briefs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

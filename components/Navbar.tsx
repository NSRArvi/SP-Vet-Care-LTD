'use client';

import React, { useEffect, useState } from 'react';
import { Menu, ShieldPlus, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const NAV_LINKS = [
  { href: '#about', label: 'About Us' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#products', label: 'Products' },
  { href: '#supply-chain', label: 'Cold Chain' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-50 bg-white border-b border-[#E2EAF2] transition-shadow duration-150 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single-line, no secondary subtitle clutter) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg bg-[#073B75] flex items-center justify-center text-white shrink-0">
            <ShieldPlus className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-[var(--font-display)] text-[18px] font-bold tracking-tight text-[#073B75] whitespace-nowrap shrink-0">
            SP Vet Care Limited
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-semibold text-[#172B45] hover:text-[#1266B3] hover:underline underline-offset-4 decoration-2 decoration-[#1266B3]/40 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get in Touch
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E2EAF2] bg-white text-[#172B45] hover:bg-[#EAF5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#E2EAF2] bg-white px-5 py-4"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-[15px] font-semibold text-[#172B45] hover:bg-[#EAF5FF] hover:text-[#1266B3] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] transition-colors"
              >
                Get in Touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

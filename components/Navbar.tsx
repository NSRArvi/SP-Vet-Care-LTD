'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, ShieldPlus, X } from 'lucide-react';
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

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E2EAF2] shadow-[0_4px_24px_-4px_rgba(7,59,117,0.08)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-6 transition-[height] duration-300 ${
            scrolled ? 'h-[70px]' : 'h-[82px]'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 ${
              scrolled
                ? 'focus-visible:ring-[#1266B3]'
                : 'focus-visible:ring-white'
            }`}
          >
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                scrolled
                  ? 'bg-[#073B75] text-white shadow-xs'
                  : 'bg-white/15 backdrop-blur-md border border-white/25 text-white'
              }`}
            >
              <ShieldPlus className="w-5 h-5" aria-hidden="true" />
            </span>
            <span
              className={`font-[var(--font-display)] text-[18px] font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-300 ${
                scrolled ? 'text-[#073B75]' : 'text-white drop-shadow-sm'
              }`}
            >
              SP Vet Care Limited
            </span>
          </a>

          {/* Zone 2: Desktop Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-1 rounded-full px-1.5 py-1.5 transition-all duration-300 ${
              scrolled
                ? 'bg-[#F4F8FC] border border-[#E2EAF2]'
                : 'bg-white/12 backdrop-blur-md border border-white/20 shadow-[0_4px_20px_rgba(6,28,53,0.12)]'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-[14px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
                  scrolled
                    ? 'text-[#172B45] hover:text-[#1266B3] hover:bg-white hover:shadow-xs focus-visible:ring-[#1266B3]'
                    : 'text-white/95 hover:text-white hover:bg-white/20 focus-visible:ring-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                scrolled
                  ? 'bg-[#1266B3] text-white hover:bg-[#073B75] shadow-xs focus-visible:ring-[#1266B3]'
                  : 'bg-white text-[#073B75] hover:bg-[#EAF5FF] shadow-md focus-visible:ring-white focus-visible:ring-offset-transparent'
              }`}
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 ${
                scrolled
                  ? 'bg-[#F4F8FC] border border-[#E2EAF2] text-[#172B45] hover:bg-[#EAF5FF] hover:text-[#1266B3] focus-visible:ring-[#1266B3]'
                  : 'bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 focus-visible:ring-white'
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] h-dvh w-full md:hidden bg-gradient-to-br from-[#061C35] via-[#073B75] to-[#0D4F94] text-white flex flex-col justify-between overflow-y-auto"
          >
            {/* Ambient decorative glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -top-24 -right-24 w-72 h-72 rounded-full bg-[#39A7E8]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#1266B3]/30 blur-3xl"
            />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-5 h-[82px] border-b border-white/10 shrink-0">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
              >
                <span className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-white shrink-0">
                  <ShieldPlus className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-[var(--font-display)] text-[18px] font-bold tracking-tight text-white">
                  SP Vet Care Limited
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Navigation Links */}
            <nav
              aria-label="Mobile Navigation Links"
              className="relative z-10 flex-1 flex flex-col justify-center px-6 py-8 gap-2"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: prefersReducedMotion ? 0 : 0.04 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex items-center justify-between py-4 px-4 rounded-2xl border border-transparent hover:bg-white/10 hover:border-white/15 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[12px] font-semibold tracking-wider text-[#39A7E8] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-[var(--font-display)] text-[26px] font-bold tracking-tight text-white group-hover:text-[#EAF5FF] transition-colors">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </nav>

            {/* Bottom CTA & Brand Note */}
            <div className="relative z-10 px-6 pb-8 pt-4 border-t border-white/10 flex flex-col gap-4 shrink-0">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-[#073B75] text-[16px] font-semibold hover:bg-[#EAF5FF] shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-center text-[13px] text-white/65">
                Veterinary Vaccines &amp; Cold-Chain Excellence
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

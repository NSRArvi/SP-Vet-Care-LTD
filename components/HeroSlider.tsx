'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HERO_SLIDES, type HeroSlide } from '@/lib/vet-data';

interface HeroSliderProps {
  slides?: HeroSlide[];
}

export default function HeroSlider({ slides = HERO_SLIDES }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeSlides = slides.length > 0 ? slides : HERO_SLIDES;
  const totalSlides = activeSlides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const safeIndex = currentSlide % totalSlides;
  const activeSlide = activeSlides[safeIndex];

  return (
    <section
      className="bg-white border-b border-[#E2EAF2]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goToSlide(safeIndex - 1);
        if (e.key === 'ArrowRight') goToSlide(safeIndex + 1);
      }}
    >
      <div className="relative w-full overflow-hidden bg-[#073B75]">
        {/* Slides Container */}
        <div className="relative w-full h-[560px] md:h-[620px] overflow-hidden">
          {activeSlides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073B75]/95 via-[#073B75]/55 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#061C35]/60 via-[#061C35]/25 to-transparent" />
              </div>
            );
          })}

          {/* Overlay Caption & Primary CTA */}
          <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-5 md:px-8 pb-10 md:pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-3 max-w-2xl"
              >
                <p className="text-[13px] font-semibold tracking-wide text-white/95 drop-shadow-sm">
                  {activeSlide.kicker}
                </p>
                <h1 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3.25rem)] leading-[1.12] tracking-tight font-bold text-white text-balance">
                  {activeSlide.title}
                </h1>
                <p className="text-[16px] md:text-[18px] leading-[1.6] text-white/90 max-w-prose">
                  {activeSlide.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={activeSlide.ctaHref || '/products'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#39A7E8] hover:text-[#061C35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150 whitespace-nowrap shrink-0 shadow-md"
              >
                <span>{activeSlide.ctaLabel || 'Explore Our Products'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Slider Controls (Prev / Next) */}
          <div className="absolute top-24 right-5 md:top-24 md:right-8 flex items-center gap-2 z-20">
            <button
              type="button"
              onClick={() => goToSlide(safeIndex - 1)}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 text-[#172B45] border border-[#E2EAF2] shadow-sm hover:bg-[#EAF5FF] hover:text-[#1266B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors duration-150"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(safeIndex + 1)}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 text-[#172B45] border border-[#E2EAF2] shadow-sm hover:bg-[#EAF5FF] hover:text-[#1266B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors duration-150"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Slide Selector Bar */}
        <div className="bg-white border-t border-[#E2EAF2]">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto" role="tablist" aria-label="Animal sectors">
              {activeSlides.map((slide, idx) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => goToSlide(idx)}
                    className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] ${
                      selected
                        ? 'bg-[#1266B3] text-white'
                        : 'bg-[#EAF5FF] text-[#172B45] hover:bg-[#E2EAF2]'
                    }`}
                  >
                    {slide.tabLabel}
                  </button>
                );
              })}
            </div>
            <span className="text-[13px] font-semibold text-[#475569] tabular-nums shrink-0">
              {String(safeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

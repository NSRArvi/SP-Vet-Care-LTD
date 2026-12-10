'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { type HeroSlide } from '@/lib/vet-data';

interface HeroSliderProps {
  slides?: HeroSlide[];
}

export default function HeroSlider({ slides = [] }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeSlides = slides;
  const totalSlides = activeSlides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  useEffect(() => {
    if (isPaused || prefersReducedMotion || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const safeIndex = totalSlides > 0 ? currentSlide % totalSlides : 0;

  if (totalSlides === 0) {
    return null;
  }

  return (
    <section
      aria-label="Featured Visual Highlights"
      className="bg-[#061C35] border-b border-[#E2EAF2]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goToSlide(safeIndex - 1);
        if (e.key === 'ArrowRight') goToSlide(safeIndex + 1);
      }}
    >
      {/* 64% viewport height on mobile (matching 1080x1350 4:5 portrait) & 72–78% on desktop (1920x820 landscape) */}
      <div className="relative w-full h-[64dvh] min-h-[450px] md:h-[72dvh] md:min-h-[560px] lg:h-[78dvh] max-h-[820px] overflow-hidden bg-[#061C35]">
        {activeSlides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* DESKTOP IMAGE (>= 768px) */}
              <div className="hidden md:block absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.alt || `Slide ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>

              {/* MOBILE IMAGE (< 768px) */}
              {slide.mobileImage ? (
                <div className="md:hidden absolute inset-0">
                  <Image
                    src={slide.mobileImage}
                    alt={slide.alt || `Slide ${idx + 1}`}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </div>
              ) : (
                /* Fallback when a slide only has a desktop banner uploaded */
                <div className="md:hidden absolute inset-0">
                  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      priority={idx === 0}
                      sizes="100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center scale-115 blur-xl brightness-[0.8] saturate-125"
                    />
                  </div>
                  <div className="relative z-[2] w-full h-full pt-16 pb-9 flex items-center justify-center">
                    <Image
                      src={slide.image}
                      alt={slide.alt || `Slide ${idx + 1}`}
                      width={1920}
                      height={1080}
                      priority={idx === 0}
                      sizes="100vw"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto max-h-full object-contain drop-shadow-md block"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Subtle top gradient scrim so transparent white navbar stays crisp at scroll 0 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061C35]/55 via-[#061C35]/20 to-transparent z-10"
        />

        {/* Prev / Next Controls */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToSlide(safeIndex - 1)}
              aria-label="Previous slide"
              className="absolute left-3 sm:left-4 md:left-7 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md text-white border border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(safeIndex + 1)}
              aria-label="Next slide"
              className="absolute right-3 sm:right-4 md:right-7 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md text-white border border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            </button>

            {/* Minimal Dot Indicators */}
            <div
              className="absolute bottom-3.5 sm:bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20"
              role="tablist"
              aria-label="Slide indicators"
            >
              {activeSlides.map((slide, idx) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      selected ? 'w-6 sm:w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

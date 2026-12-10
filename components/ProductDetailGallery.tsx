'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useInquiryCategory } from './InquiryContext';

interface ProductDetailGalleryProps {
  productName: string;
  category: 'live' | 'inactivated';
  categoryLabel: string;
  images: string[];
  alt: string;
}

export default function ProductDetailGallery({
  productName,
  category,
  categoryLabel,
  images,
  alt,
}: ProductDetailGalleryProps) {
  const router = useRouter();
  const { setSelectedCategory } = useInquiryCategory();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const gallery = images.filter(Boolean).slice(0, 3);
  const activeImage = gallery[selectedIdx] || gallery[0];

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setSelectedIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setSelectedIdx((prev) => (prev + 1) % gallery.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, gallery.length]);

  const handleRequestInquiry = () => {
    setSelectedCategory(productName);
    router.push('/contact#inquiry-form');
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        {/* Main Image Frame (Click to open fullscreen gallery) */}
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2EAF2] bg-white shadow-xs flex items-center justify-center group">
          {activeImage ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open fullscreen product image gallery"
              className="relative w-full h-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3]"
            >
              <Image
                src={activeImage}
                alt={`${alt} — View ${selectedIdx + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border border-[#E2EAF2] text-[#172B45] text-[11px] font-semibold shadow-2xs opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3 text-[#1266B3]" aria-hidden="true" />
                <span>Fullscreen</span>
              </span>
            </button>
          ) : (
            <div className="flex flex-col items-center gap-2 text-[#64748B]">
              {category === 'live' ? (
                <FlaskConical className="w-10 h-10 text-[#1266B3]" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-10 h-10 text-[#1266B3]" aria-hidden="true" />
              )}
              <span className="text-[13px] font-medium">{categoryLabel}</span>
            </div>
          )}

          <span className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-[#061C35]/85 backdrop-blur-md text-white text-[11px] font-semibold">
            {categoryLabel}
          </span>

          {gallery.length > 1 && (
            <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E2EAF2] text-[#172B45] text-[11px] font-semibold tabular-nums shadow-2xs">
              {selectedIdx + 1} / {gallery.length}
            </span>
          )}
        </div>

        {/* Thumbnail Strip (up to 3 images: Box, Vials, Leaflet) */}
        {gallery.length > 1 && (
          <div className="grid grid-cols-3 gap-3" role="tablist" aria-label="Product image views">
            {gallery.map((imgUrl, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View product image ${idx + 1}`}
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border bg-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] ${
                    isSelected
                      ? 'border-[#1266B3] ring-2 ring-[#1266B3]/25 shadow-xs'
                      : 'border-[#E2EAF2] opacity-80 hover:opacity-100 hover:border-[#CBD5E1]'
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`${alt} thumbnail ${idx + 1}`}
                    fill
                    sizes="150px"
                    referrerPolicy="no-referrer"
                    className="object-contain p-1.5"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Primary Inquiry CTA */}
        <button
          type="button"
          onClick={handleRequestInquiry}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] focus-visible:ring-offset-2 transition-colors"
        >
          <span>Request Product Inquiry</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Fullscreen Lightbox Gallery Modal (Portaled to document.body so it sits above Navbar & all stacking contexts) */}
      {lightboxOpen &&
        activeImage &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} fullscreen gallery`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[9999] bg-[#061C35]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-6"
          >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto"
          >
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] font-semibold text-[#39A7E8]">{categoryLabel}</span>
              <span className="font-[var(--font-display)] text-[16px] md:text-[18px] font-bold truncate">
                {productName}
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {gallery.length > 1 && (
                <span className="px-3 py-1 rounded-full bg-white/15 text-[12px] font-semibold tabular-nums">
                  {selectedIdx + 1} / {gallery.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen gallery"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Center Image + Prev/Next */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 w-full max-w-5xl mx-auto my-4 flex items-center justify-center"
          >
            <div className="relative w-full h-full min-h-[300px] max-h-[72dvh] rounded-2xl overflow-hidden bg-white/5 border border-white/15">
              <Image
                src={activeImage}
                alt={`${alt} — Fullscreen View ${selectedIdx + 1}`}
                fill
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-contain p-3 md:p-6"
              />
            </div>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 hover:bg-black/75 border border-white/25 text-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next image"
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 hover:bg-black/75 border border-white/25 text-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {gallery.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-3 pb-1"
            >
              {gallery.map((imgUrl, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={`lb-${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`relative w-16 h-12 md:w-20 md:h-14 rounded-xl overflow-hidden border bg-white transition-all ${
                      isSelected
                        ? 'border-[#39A7E8] ring-2 ring-[#39A7E8] opacity-100'
                        : 'border-white/25 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${alt} thumbnail ${idx + 1}`}
                      fill
                      sizes="80px"
                      referrerPolicy="no-referrer"
                      className="object-contain p-1"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>,
          document.body
        )}
    </>
  );
}

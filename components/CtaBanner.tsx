import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import MotionReveal from './MotionReveal';
import { IMAGES } from '@/lib/vet-data';

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CtaBanner({
  title = 'Let’s Build a Healthier Future for Animals Together.',
  description = 'Connect with SP Vet Care Limited for veterinary vaccine orders, cold-chain supply coordination, or growth and distribution partnerships across Bangladesh.',
  primaryLabel = 'Contact Our Team',
  primaryHref = '/contact',
  secondaryLabel = 'Browse 13 Vaccines',
  secondaryHref = '/products',
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#073B75] text-white py-16 md:py-20">
      <div className="absolute inset-0">
        <Image
          src={IMAGES.poultry}
          alt="Commercial poultry facility protected by SP Vet Care immunization programs"
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061C35]/80 via-[#073B75]/55 to-[#073B75]/20" />
      </div>

      <MotionReveal className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-white text-balance drop-shadow-xs">
            {title}
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-white/95 drop-shadow-2xs">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#073B75] text-[15px] font-semibold hover:bg-[#EAF5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150 shrink-0 whitespace-nowrap shadow-md"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{primaryLabel}</span>
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-white text-[15px] font-semibold hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150 shrink-0 whitespace-nowrap"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </MotionReveal>
    </section>
  );
}

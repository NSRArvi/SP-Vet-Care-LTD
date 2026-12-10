import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

interface PageHeroProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  stats?: { label: string; value: string }[];
}

export default function PageHero({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  stats,
}: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#061C35] border-b border-[#E2EAF2]">
      {/* Background Photograph */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {/* Primary directional scrim for crisp typography & clear background image visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061C35]/72 via-[#073B75]/45 to-[#073B75]/15" />
        {/* Top scrim for transparent fixed Navbar legibility at scroll 0 */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061C35]/50 via-[#061C35]/20 to-transparent" />
      </div>

      {/* Compact Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 pt-28 pb-10 md:pt-32 md:pb-12 flex flex-col gap-5">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-medium text-white/80">
          <Link
            href="/"
            className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
          <span className="text-white font-semibold" aria-current="page">
            {breadcrumbLabel}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="inline-flex items-center self-start px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[12px] font-semibold tracking-wide text-[#EAF5FF]">
              {eyebrow}
            </span>

            <h1 className="font-[var(--font-display)] text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15] tracking-tight font-bold text-white text-balance drop-shadow-xs">
              {title}
            </h1>

            <p className="text-[15px] md:text-[17px] leading-[1.6] text-white/95 max-w-2xl drop-shadow-2xs">
              {description}
            </p>

            {(ctaLabel && ctaHref) || (secondaryCtaLabel && secondaryCtaHref) ? (
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {ctaLabel && ctaHref && (
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#073B75] text-[15px] font-semibold hover:bg-[#EAF5FF] shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
                {secondaryCtaLabel && secondaryCtaHref && (
                  <Link
                    href={secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-white text-[15px] font-semibold hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                  >
                    <span>{secondaryCtaLabel}</span>
                  </Link>
                )}
              </div>
            ) : null}
          </div>

          {stats && stats.length > 0 && (
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-4 flex flex-col gap-1"
                >
                  <span className="font-[var(--font-display)] text-[22px] md:text-[24px] font-bold text-white tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-[12px] font-medium text-white/80 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Eye, Flag, FlaskConical, MapPin, ShieldCheck } from 'lucide-react';
import MotionReveal from './MotionReveal';
import { ABOUT_DATA, IMAGES } from '@/lib/vet-data';

interface AboutSectionProps {
  showExtendedGallery?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
}

const OPERATIONAL_GALLERY = [
  {
    title: 'Vaccine Formulation & Quality Labs',
    caption:
      'Dedicated research laboratories and SPF-egg / mineral-oil production lines calibrated for consistent viral and bacterial titers.',
    image: IMAGES.nutrition,
    alt: 'Veterinary vaccine research laboratory formulations and quality control testing',
    badge: 'Research & Production',
  },
  {
    title: 'Field Veterinary & Breeder Support',
    caption:
      'District-level technical sales and after-sales veterinary specialists guiding flock priming, booster timing, and farm biosecurity.',
    image: IMAGES.poultryFlockHealth,
    alt: 'Veterinary specialist inspecting healthy commercial poultry flock inside ventilated poultry house',
    badge: 'Nationwide Field Care',
  },
  {
    title: 'Livestock & Agricultural Impact',
    caption:
      'Supporting Bangladesh’s poultry and dairy sectors with contemporary, affordable animal health biologicals since the mid-2000s.',
    image: IMAGES.dairy,
    alt: 'Healthy Holstein dairy cattle in a bright ventilated modern livestock barn',
    badge: 'Agricultural Growth',
  },
];

export default function AboutSection({
  showExtendedGallery = false,
  ctaHref = '/products',
  ctaLabel = 'Explore Our Vaccines',
}: AboutSectionProps) {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-16">
        {/* Main Split Editorial Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <MotionReveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-12 sm:col-span-8 relative min-h-[320px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-sm">
                <Image
                  src={IMAGES.aboutLivestock}
                  alt="Veterinary nutrition and animal health specialist assessing livestock care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#061C35]/80 backdrop-blur-md border border-white/15 px-4 py-2.5 text-white flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold">Established Heritage</span>
                  <span className="text-[12px] font-bold text-[#39A7E8] tabular-nums">
                    Since 2000
                  </span>
                </div>
              </div>

              <div className="col-span-12 sm:col-span-4 flex sm:flex-col gap-4">
                <div className="relative flex-1 min-h-[150px] rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-sm">
                  <Image
                    src={IMAGES.healthcare}
                    alt="Sterile veterinary vaccine glass vials ready for immunization"
                    fill
                    sizes="(max-width: 1024px) 50vw, 18vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="relative flex-1 min-h-[150px] rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-sm">
                  <Image
                    src={IMAGES.poultry}
                    alt="Modern biosecure commercial poultry layer facility"
                    fill
                    sizes="(max-width: 1024px) 50vw, 18vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center gap-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
              {ABOUT_DATA.eyebrow}
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              {ABOUT_DATA.headline}
            </h2>
            <div className="flex flex-col gap-4">
              {ABOUT_DATA.historyParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-[16px] leading-[1.65] text-[#475569] max-w-prose">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-[#F4F8FC] border border-[#E2EAF2] px-4 py-3 flex items-center gap-2.5">
                <FlaskConical className="w-4 h-4 text-[#1266B3] shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#172B45]">R&amp;D Labs</span>
              </div>
              <div className="rounded-xl bg-[#F4F8FC] border border-[#E2EAF2] px-4 py-3 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#1266B3] shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#172B45]">13 Vaccines</span>
              </div>
              <div className="rounded-xl bg-[#F4F8FC] border border-[#E2EAF2] px-4 py-3 flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#1266B3] shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#172B45]">Nationwide Reach</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors duration-150 whitespace-nowrap"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              {!showExtendedGallery && (
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#CBD5E1] bg-white text-[#172B45] text-[15px] font-semibold hover:bg-[#F4F8FC] hover:border-[#1266B3] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Read Full Story</span>
                </Link>
              )}
            </div>
          </MotionReveal>
        </div>

        {/* Vision, Mission, Quality Policy Triad */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <MotionReveal delay={0.04} className="h-full">
            <div className="bg-[#EAF5FF] rounded-2xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
              <div className="flex items-center gap-2.5 text-[#073B75]">
                <Eye className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
                  Our Vision
                </h3>
              </div>
              <p className="text-[14px] leading-[1.65] text-[#334155]">{ABOUT_DATA.vision}</p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="h-full">
            <div className="bg-[#EAF5FF] rounded-2xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
              <div className="flex items-center gap-2.5 text-[#073B75]">
                <Flag className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
                  Our Mission
                </h3>
              </div>
              <p className="text-[14px] leading-[1.65] text-[#334155]">{ABOUT_DATA.mission}</p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.16} className="h-full">
            <div className="bg-[#EAF5FF] rounded-2xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
              <div className="flex items-center gap-2.5 text-[#073B75]">
                <Award className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
                  Quality Policy
                </h3>
              </div>
              <p className="text-[14px] leading-[1.65] text-[#334155]">
                {ABOUT_DATA.qualityPolicy}
              </p>
            </div>
          </MotionReveal>
        </div>

        {/* Extended Visual Operations Showcase (Rendered on dedicated About page) */}
        {showExtendedGallery && (
          <div className="pt-4 flex flex-col gap-8">
            <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
                  Industrial Infrastructure &amp; Field Presence
                </p>
                <h3 className="font-[var(--font-display)] text-[24px] md:text-[30px] leading-[1.25] font-bold text-[#172B45]">
                  Inside Our Research, Production &amp; Farm Support Ecosystem
                </h3>
              </div>
              <p className="text-[15px] text-[#475569] max-w-md">
                From sterile vaccine formulation laboratories to multi-district farm visits across Bangladesh.
              </p>
            </MotionReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {OPERATIONAL_GALLERY.map((card, idx) => (
                <MotionReveal key={card.title} delay={idx * 0.06} className="h-full">
                  <article className="bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden shadow-xs flex flex-col h-full">
                    <div className="relative w-full aspect-[16/10] bg-[#F4F8FC]">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#061C35]/80 backdrop-blur-md text-[11px] font-semibold text-white">
                        {card.badge}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col gap-2 flex-1">
                      <h4 className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
                        {card.title}
                      </h4>
                      <p className="text-[14px] leading-[1.6] text-[#475569]">{card.caption}</p>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

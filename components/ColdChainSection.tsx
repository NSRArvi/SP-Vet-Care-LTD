import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Snowflake, Thermometer } from 'lucide-react';
import MotionReveal from './MotionReveal';
import { COLD_CHAIN_DATA, IMAGES } from '@/lib/vet-data';

interface ColdChainSectionProps {
  showExtendedVisuals?: boolean;
  showExploreLink?: boolean;
}

export default function ColdChainSection({
  showExtendedVisuals = false,
  showExploreLink = false,
}: ColdChainSectionProps) {
  const pillarImages = [IMAGES.healthcare, IMAGES.vetSpecialist, IMAGES.coldChainFridge];

  return (
    <section
      id="supply-chain"
      className="scroll-mt-24 bg-[#F4F8FC] py-20 border-t border-[#E2EAF2]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        {/* Top Visual + Headline Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <MotionReveal className="lg:col-span-6 flex flex-col gap-4">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
              {COLD_CHAIN_DATA.eyebrow}
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              {COLD_CHAIN_DATA.headline}
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#334155]">{COLD_CHAIN_DATA.intro}</p>

            <div className="rounded-2xl bg-white border border-[#E2EAF2] p-4 flex flex-col gap-2.5 shadow-2xs">
              <div className="flex items-center justify-between text-[12px] font-semibold text-[#073B75]">
                <span>Safe Cold-Chain Window</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EAF5FF] text-[#1266B3] tabular-nums">
                  Target: +5.0°C Optimal
                </span>
              </div>
              <div className="relative h-3 rounded-full bg-gradient-to-r from-[#39A7E8] via-[#1266B3] to-[#073B75] overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1.5 bg-white shadow-xs"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between text-[12px] font-medium text-[#475569] tabular-nums">
                <span>+2°C Min (Do Not Freeze)</span>
                <span className="font-bold text-[#073B75]">+5°C Midpoint</span>
                <span>+8°C Max</span>
              </div>
            </div>

            {showExploreLink && (
              <div className="pt-1">
                <Link
                  href="/cold-chain"
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#1266B3] hover:text-[#073B75] transition-colors"
                >
                  <span>Explore Full Cold-Chain Standards &amp; Briefs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-md bg-[#061C35]">
              <Image
                src={IMAGES.coldChainFridge}
                alt="Purpose-built pharmaceutical vaccine refrigerator holding sterile vaccine vials at +5.0°C"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061C35]/90 via-[#061C35]/40 to-transparent p-5 flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-2.5">
                  <Snowflake className="w-5 h-5 text-[#39A7E8] shrink-0" aria-hidden="true" />
                  <span className="text-[14px] font-semibold">
                    Purpose-Built Vaccine Refrigeration (+2°C to +8°C)
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[12px] font-bold tabular-nums shrink-0">
                  +5.0°C
                </span>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* Cold Chain Quantitative Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {COLD_CHAIN_DATA.metrics.map((metric, idx) => (
            <MotionReveal key={metric.label} delay={idx * 0.05} className="h-full">
              <div className="bg-white rounded-2xl border border-[#E2EAF2] p-6 flex flex-col justify-between gap-3 h-full shadow-2xs">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#475569]">{metric.label}</span>
                  <span className="font-[var(--font-display)] text-[24px] font-bold text-[#073B75] tabular-nums">
                    {metric.value}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.55] text-[#475569] pt-3 border-t border-[#E2EAF2]">
                  {metric.detail}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* Cold Chain Pillars with Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {COLD_CHAIN_DATA.pillars.map((pillar, idx) => (
            <MotionReveal key={pillar.title} delay={idx * 0.06} className="h-full">
              <article className="bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden flex flex-col h-full shadow-2xs">
                <div className="relative w-full aspect-[16/9] bg-[#EAF5FF]">
                  <Image
                    src={pillarImages[idx % pillarImages.length]}
                    alt={pillar.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                    {idx === 0 ? (
                      <Thermometer className="w-5 h-5" aria-hidden="true" />
                    ) : idx === 1 ? (
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Snowflake className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#475569]">{pillar.body}</p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>

        {/* Extended Chain-of-Custody Checklist (Shown on dedicated Cold Chain page) */}
        {showExtendedVisuals && (
          <MotionReveal delay={0.1}>
            <div className="bg-white rounded-2xl border border-[#E2EAF2] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
              <div className="lg:col-span-5 relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E2EAF2]">
                <Image
                  src={IMAGES.poultryFlockHealth}
                  alt="On-farm vaccine handling and flock administration biosecurity"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-[#1266B3]">
                    Point-of-Administration Handling Protocol
                  </span>
                  <h3 className="font-[var(--font-display)] text-[24px] md:text-[28px] leading-[1.25] font-bold text-[#172B45]">
                    Protecting Live &amp; Inactivated Formulations Until Flock Inoculation
                  </h3>
                </div>

                <ul className="flex flex-col gap-3">
                  {[
                    'Never freeze vaccines: sub-zero exposure breaks mineral-oil and aluminium-hydroxide emulsions (OL-Vac, Set Vac, HG-GEL Vac-3, EDS-VAC).',
                    'Allow inactivated oil-emulsion vials to equilibrate to ambient room temperature and shake thoroughly before and during injection.',
                    'Reconstitute freeze-dried SPF-egg live vaccines (BIO-VAC, IBA-Vac, BIO-MAREK HVT) in cool, chlorine-free water or supplied sterile diluent immediately prior to administration.',
                    'Store reserve vials strictly inside purpose-built vaccine refrigerators calibrated to +5°C rather than domestic refrigerators.',
                  ].map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#334155]"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#1266B3] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>
        )}
      </div>
    </section>
  );
}

import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Quote, ShieldCheck } from 'lucide-react';
import MotionReveal from './MotionReveal';
import { BOARD_OF_DIRECTORS, CEO_MESSAGE, IMAGES } from '@/lib/vet-data';

const DIRECTOR_VISUALS: Record<
  string,
  { image: StaticImageData; alt: string; pillarLabel: string }
> = {
  'parvin-sultana': {
    image: IMAGES.corporateOffice,
    alt: 'SP Vet Care Limited Dhaka corporate leadership headquarters',
    pillarLabel: 'Corporate Strategy & Expansion',
  },
  'mustafijur-rahman': {
    image: IMAGES.nutrition,
    alt: 'Veterinary vaccine regulatory quality control and laboratory governance',
    pillarLabel: 'Governance & Quality Compliance',
  },
  'kamrul-hasan': {
    image: IMAGES.coldChainFridge,
    alt: 'Temperature-controlled +5°C cold-chain vaccine distribution infrastructure',
    pillarLabel: 'Supply Chain & Breeder Network',
  },
};

interface LeadershipSectionProps {
  showFounderTribute?: boolean;
  showLearnMoreLink?: boolean;
}

export default function LeadershipSection({
  showFounderTribute = false,
  showLearnMoreLink = false,
}: LeadershipSectionProps) {
  return (
    <section id="leadership" className="scroll-mt-24 bg-[#F4F8FC] py-20 border-t border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-14">
        <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
              Board of Directors · Our Management Team
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Executive Leadership Driving Animal Healthcare Excellence
            </h2>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3 max-w-md">
            <p className="text-[15px] leading-[1.6] text-[#475569] lg:text-right">
              Stewarding the legacy of founder Late Dr. Salimul Haque Siddique with transparent governance and disciplined industry growth.
            </p>
            {showLearnMoreLink && (
              <Link
                href="/leadership"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1266B3] hover:text-[#073B75] transition-colors"
              >
                <span>View Full Leadership Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </MotionReveal>

        {/* Visual Management Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {BOARD_OF_DIRECTORS.map((member, idx) => {
            const visual = DIRECTOR_VISUALS[member.id] ?? {
              image: IMAGES.corporateOffice,
              alt: member.name,
              pillarLabel: 'Executive Governance',
            };

            return (
              <MotionReveal key={member.id} delay={idx * 0.06} className="h-full">
                <article className="bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden shadow-xs flex flex-col h-full hover:border-[#1266B3]/50 transition-colors">
                  <div className="relative w-full h-40 bg-[#073B75]">
                    <Image
                      src={visual.image}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/85 via-[#073B75]/35 to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-semibold text-white">
                      {visual.pillarLabel}
                    </span>
                  </div>

                  <div className="px-6 pb-6 pt-0 flex flex-col gap-4 flex-1">
                    <div className="-mt-7 relative z-10 flex items-end justify-between gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-[#073B75] ring-4 ring-white text-white font-[var(--font-display)] text-[17px] font-bold flex items-center justify-center shrink-0 shadow-sm">
                        {member.initials}
                      </div>
                      <ShieldCheck className="w-5 h-5 text-[#1266B3] mb-1" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-[var(--font-display)] text-[19px] font-bold text-[#172B45]">
                        {member.name}
                      </h3>
                      <span className="text-[13px] font-semibold text-[#1266B3]">{member.role}</span>
                    </div>

                    <p className="text-[14px] leading-[1.6] text-[#475569] pt-3 border-t border-[#E2EAF2]">
                      {member.focus}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {/* Message of CEO with Editorial Visual */}
        <MotionReveal delay={0.1}>
          <div className="bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[#073B75] flex flex-col justify-end p-6 md:p-8 text-white">
              <Image
                src={IMAGES.corporateOffice}
                alt="SP Vet Care Limited executive boardroom in Dhaka"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/95 via-[#073B75]/75 to-[#073B75]/30" />

              <div className="relative z-10 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shrink-0">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <p className="text-[12px] font-semibold tracking-wider uppercase text-[#39A7E8]">
                    {CEO_MESSAGE.eyebrow}
                  </p>
                  <h3 className="font-[var(--font-display)] text-[22px] md:text-[24px] leading-[1.3] font-bold text-white">
                    Advancing Affordable Veterinary Vaccines for Bangladesh’s Livestock Sector
                  </h3>
                </div>
                <div className="pt-3 border-t border-white/20 flex flex-col gap-0.5">
                  <span className="font-[var(--font-display)] text-[16px] font-semibold text-white">
                    {CEO_MESSAGE.author}
                  </span>
                  <span className="text-[13px] text-white/80">{CEO_MESSAGE.role}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                {CEO_MESSAGE.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-[15px] leading-[1.7] text-[#334155]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-xl bg-[#EAF5FF] border border-[#E2EAF2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#CBD5E1] shrink-0">
                    <Image
                      src={IMAGES.dairy}
                      alt="Healthy dairy livestock sector in Bangladesh"
                      fill
                      sizes="64px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-[#073B75]">
                      Investor &amp; Partnership Readiness
                    </span>
                    <span className="text-[13px] text-[#475569]">
                      Scaling national vaccine manufacturing &amp; distribution capacity.
                    </span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1266B3] text-white text-[13px] font-semibold hover:bg-[#073B75] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Founder Tribute Section (Shown on dedicated Leadership page) */}
        {showFounderTribute && (
          <MotionReveal delay={0.12}>
            <div className="bg-white rounded-2xl border border-[#E2EAF2] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#EAF5FF] text-[#073B75] text-[12px] font-semibold">
                  <Award className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
                  <span>Founder’s Vision &amp; Institutional Heritage</span>
                </span>
                <h3 className="font-[var(--font-display)] text-[24px] md:text-[28px] leading-[1.25] font-bold text-[#172B45]">
                  Honoring Late Dr. Salimul Haque Siddique
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#334155]">
                  Emerging from Speed Care Limited’s mid-2000s veterinary vaccine initiative, SP Vet Care Limited took its dedicated corporate identity after 2017 under the founding vision of Late Dr. Salimul Haque Siddique.
                </p>
                <p className="text-[15px] leading-[1.7] text-[#475569]">
                  His commitment to scientific rigor, ethical accountability, and accessible immunization continues to guide our research laboratories, production lines, and veterinary field teams across every district we serve.
                </p>
              </div>

              <div className="lg:col-span-5 relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#E2EAF2]">
                <Image
                  src={IMAGES.vetSpecialist}
                  alt="Veterinary specialist upholding clinical biosecurity and immunization standards"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </MotionReveal>
        )}
      </div>
    </section>
  );
}

import React from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Eye,
  Flag,
  FlaskConical,
  Globe,
  Handshake,
  Headphones,
  HeartHandshake,
  Mail,
  PackageCheck,
  Pill,
  Quote,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Truck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSlider from '@/components/HeroSlider';
import { InquiryProvider } from '@/components/InquiryContext';
import ProductPortfolio from '@/components/ProductPortfolio';
import KnowledgeCenter from '@/components/KnowledgeCenter';
import ContactSection from '@/components/ContactSection';
import MotionReveal from '@/components/MotionReveal';
import Footer from '@/components/Footer';
import {
  ABOUT_DATA,
  BOARD_OF_DIRECTORS,
  CEO_MESSAGE,
  COLD_CHAIN_DATA,
  COMPANY_HIGHLIGHTS,
  IMAGES,
  WHY_CHOOSE_PILLARS,
  type HighlightItem,
  type WhyChooseItem,
} from '@/lib/vet-data';

function HighlightIcon({ name }: { name: HighlightItem['iconName'] }) {
  switch (name) {
    case 'history':
      return <BookOpenCheck className="w-5 h-5" aria-hidden="true" />;
    case 'pill':
      return <Pill className="w-5 h-5" aria-hidden="true" />;
    case 'truck':
      return <Truck className="w-5 h-5" aria-hidden="true" />;
    case 'handshake':
      return <Handshake className="w-5 h-5" aria-hidden="true" />;
  }
}

function WhyChooseIcon({ name }: { name: WhyChooseItem['iconName'] }) {
  switch (name) {
    case 'verified':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'biotech':
      return <FlaskConical className="w-5 h-5" aria-hidden="true" />;
    case 'support':
      return <Headphones className="w-5 h-5" aria-hidden="true" />;
    case 'health':
      return <HeartHandshake className="w-5 h-5" aria-hidden="true" />;
    case 'inventory':
      return <PackageCheck className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function HomePage() {
  const whyChooseSection = (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <MotionReveal className="flex flex-col gap-3 max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
            Why Choose SP Vet Care
          </p>
          <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
            Built on Scientific Integrity &amp; Dependable Supply
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.id} delay={idx * 0.05} className="h-full">
              <div className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
                <div className="w-11 h-11 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                  <WhyChooseIcon name={pillar.iconName} />
                </div>
                <h3 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#475569]">{pillar.description}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );

  const coldChainSection = (
    <section id="supply-chain" className="scroll-mt-20 bg-[#F4F8FC] py-20 border-t border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
              {COLD_CHAIN_DATA.eyebrow}
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              {COLD_CHAIN_DATA.headline}
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#334155] max-w-lg">
            {COLD_CHAIN_DATA.intro}
          </p>
        </MotionReveal>

        {/* Cold Chain Quantitative Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {COLD_CHAIN_DATA.metrics.map((metric, idx) => (
            <MotionReveal key={metric.label} delay={idx * 0.05} className="h-full">
              <div className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col justify-between gap-3 h-full">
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

        {/* Cold Chain Operational Standards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {COLD_CHAIN_DATA.pillars.map((pillar, idx) => (
            <MotionReveal key={pillar.title} delay={idx * 0.06} className="h-full">
              <div className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
                <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                  {idx === 0 ? (
                    <Thermometer className="w-5 h-5" aria-hidden="true" />
                  ) : idx === 1 ? (
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Snowflake className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <h3 className="font-[var(--font-display)] text-[18px] leading-[1.35] font-semibold text-[#172B45]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#475569]">{pillar.body}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );

  const ctaBannerSection = (
    <section className="bg-[#073B75] text-white py-16">
      <MotionReveal className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-white text-balance">
            Let&apos;s Build a Healthier Future for Animals Together.
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-white/90">
            Connect with SP Vet Care Limited for veterinary vaccine orders, cold-chain supply coordination, or growth and distribution partnerships across Bangladesh.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-white text-[#073B75] text-[15px] font-semibold hover:bg-[#EAF5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150 shrink-0 whitespace-nowrap"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Contact Our Team</span>
        </a>
      </MotionReveal>
    </section>
  );

  return (
    <>
      <Navbar />

      <main id="top">
        {/* Hero Slider Section */}
        <HeroSlider />

        {/* Company Highlights Strip */}
        <section className="bg-[#EAF5FF] py-12 border-b border-[#E2EAF2]">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {COMPANY_HIGHLIGHTS.map((item, idx) => (
                <MotionReveal key={item.id} delay={idx * 0.05} className="h-full">
                  <div className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
                    <div className="w-11 h-11 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                      <HighlightIcon name={item.iconName} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h2 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                        {item.title}
                      </h2>
                      <p className="text-[14px] leading-[1.6] text-[#475569]">{item.description}</p>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* About SP Vet Care (History, Vision, Mission, Quality Policy) */}
        <section id="about" className="scroll-mt-20 bg-white py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <MotionReveal className="lg:col-span-5">
                <div className="relative w-full h-full min-h-[320px] aspect-[4/3] rounded-xl overflow-hidden border border-[#E2EAF2] shadow-sm">
                  <Image
                    src={IMAGES.aboutLivestock}
                    alt="Veterinary nutrition and animal health specialist assessing livestock care"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </MotionReveal>

              <MotionReveal delay={0.08} className="lg:col-span-7 flex flex-col justify-center gap-5">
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
                <div className="pt-2">
                  <a
                    href="#products"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Explore Our Vaccines</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </MotionReveal>
            </div>

            {/* Vision, Mission, Quality Policy Triad */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <MotionReveal delay={0.04} className="h-full">
                <div className="bg-[#EAF5FF] rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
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
                <div className="bg-[#EAF5FF] rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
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
                <div className="bg-[#EAF5FF] rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full">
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
          </div>
        </section>

        {/* Board of Directors & Message of CEO */}
        <section id="leadership" className="scroll-mt-20 bg-[#F4F8FC] py-20 border-t border-[#E2EAF2]">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
            <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col gap-3 max-w-2xl">
                <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
                  Board of Directors · Our Management Team
                </p>
                <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
                  Executive Leadership Driving Animal Healthcare Excellence
                </h2>
              </div>
              <p className="text-[15px] leading-[1.6] text-[#475569] max-w-md">
                Stewarding the legacy of founder Late Dr. Salimul Haque Siddique with transparent governance and disciplined industry growth.
              </p>
            </MotionReveal>

            {/* Management Team Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {BOARD_OF_DIRECTORS.map((member, idx) => (
                <MotionReveal key={member.id} delay={idx * 0.06} className="h-full">
                  <div className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-4 h-full">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#073B75] text-white font-[var(--font-display)] text-[16px] font-bold flex items-center justify-center shrink-0">
                        {member.initials}
                      </div>
                      <div className="flex flex-col">
                        <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
                          {member.name}
                        </h3>
                        <span className="text-[13px] font-semibold text-[#1266B3]">
                          {member.role}
                        </span>
                      </div>
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[#475569] pt-3 border-t border-[#E2EAF2]">
                      {member.focus}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>

            {/* Message of CEO */}
            <MotionReveal delay={0.1}>
              <div className="bg-white rounded-xl border border-[#E2EAF2] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                    <Quote className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
                      {CEO_MESSAGE.eyebrow}
                    </p>
                    <h3 className="font-[var(--font-display)] text-[22px] leading-[1.3] font-bold text-[#172B45]">
                      Advancing Affordable Veterinary Vaccines for Bangladesh’s Livestock Sector
                    </h3>
                  </div>
                  <div className="pt-3 border-t border-[#E2EAF2] flex flex-col gap-0.5">
                    <span className="font-[var(--font-display)] text-[16px] font-semibold text-[#073B75]">
                      {CEO_MESSAGE.author}
                    </span>
                    <span className="text-[13px] text-[#475569]">{CEO_MESSAGE.role}</span>
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-4">
                  {CEO_MESSAGE.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-[15px] leading-[1.7] text-[#334155]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* Product Portfolio (13 Vaccines), Why Choose, Cold Chain System, Knowledge Center, CTA Banner, Contact */}
        <InquiryProvider>
          <ProductPortfolio />
          {whyChooseSection}
          {coldChainSection}
          <KnowledgeCenter />
          {ctaBannerSection}
          <ContactSection />
        </InquiryProvider>
      </main>

      <Footer />
    </>
  );
}

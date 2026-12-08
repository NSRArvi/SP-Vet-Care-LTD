import React from 'react';
import Image from 'next/image';
import {
  ArrowRight,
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
  ShieldCheck,
  Truck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSlider from '@/components/HeroSlider';
import HomeClientSections from '@/components/HomeClientSections';
import Footer from '@/components/Footer';
import {
  COMPANY_HIGHLIGHTS,
  IMAGES,
  REGIONAL_HUBS,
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
        <div className="flex flex-col gap-3 max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
            Why Choose SP Vet Care
          </p>
          <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
            Built on Scientific Integrity &amp; Dependable Supply
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full"
            >
              <div className="w-11 h-11 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                <WhyChooseIcon name={pillar.iconName} />
              </div>
              <h3 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                {pillar.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#475569]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const partnersSection = (
    <section id="partners" className="bg-[#F4F8FC] py-20 border-t border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
              Our Partners &amp; Distribution Reach
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Connecting Global Formulators With Bangladesh’s Livestock Corridors
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#475569] max-w-md">
            Batch-traceable import logistics from Dhaka to regional integrators, veterinary clinics, and commercial feed mills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {REGIONAL_HUBS.map((hub) => (
            <div
              key={hub.region}
              className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col justify-between gap-4 h-full"
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
                    {hub.region}
                  </h3>
                  <span className="text-[13px] font-semibold text-[#1266B3] tabular-nums">
                    {hub.dispatchWindow}
                  </span>
                </div>
                <p className="text-[13px] font-medium text-[#475569]">{hub.coverage}</p>
              </div>
              <p className="text-[15px] leading-[1.6] text-[#334155] pt-3 border-t border-[#E2EAF2]">
                {hub.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ctaBannerSection = (
    <section className="bg-[#073B75] text-white py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-white text-balance">
            Let&apos;s Build a Healthier Future for Animals Together.
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-white/90">
            Connect with SP Vet Care Limited for product inquiries, technical consultation, or regional distribution partnerships across Bangladesh.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-white text-[#073B75] text-[15px] font-semibold hover:bg-[#EAF5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150 shrink-0 whitespace-nowrap"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Contact Our Team</span>
        </a>
      </div>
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
              {COMPANY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full"
                >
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
              ))}
            </div>
          </div>
        </section>

        {/* About SP Vet Care */}
        <section id="about" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="relative w-full h-full min-h-[320px] aspect-[4/3] rounded-xl overflow-hidden border border-[#E2EAF2] shadow-sm">
                <Image
                  src={IMAGES.aboutLivestock}
                  alt="Veterinary nutrition specialist assessing dairy livestock feed quality"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center gap-6">
              <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
                About SP Vet Care
              </p>
              <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
                Dedicated to Scientific Animal Healthcare &amp; Sustainable Livestock Productivity
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#475569] max-w-prose">
                Headquartered in Dhaka, SP Vet Care Limited is a specialized animal-health and veterinary product distribution enterprise. We partner with commercial poultry and livestock operations to deliver consistent, quality-verified health and nutrition solutions across Bangladesh.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-[#EAF5FF] rounded-xl border border-[#E2EAF2] p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#073B75]">
                    <Flag className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-[var(--font-display)] text-[17px] font-semibold text-[#172B45]">
                      Our Mission
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#334155]">
                    To supply safe, effective veterinary products and nutritional expertise that strengthen farm biosecurity and animal welfare.
                  </p>
                </div>

                <div className="bg-[#EAF5FF] rounded-xl border border-[#E2EAF2] p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#073B75]">
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-[var(--font-display)] text-[17px] font-semibold text-[#172B45]">
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#334155]">
                    To be Bangladesh&apos;s most trusted bridge between global veterinary innovation and local agricultural prosperity.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Product Portfolio, Why Choose, Partners, Knowledge Center, CTA Banner, Contact */}
        <HomeClientSections
          whyChooseSection={whyChooseSection}
          partnersSection={partnersSection}
          ctaBannerSection={ctaBannerSection}
        />
      </main>

      <Footer />
    </>
  );
}

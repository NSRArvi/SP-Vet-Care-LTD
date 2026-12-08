import React from 'react';
import Image from 'next/image';
import {
  FlaskConical,
  Globe,
  Headphones,
  HeartHandshake,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import MotionReveal from './MotionReveal';
import { IMAGES, WHY_CHOOSE_PILLARS, type WhyChooseItem } from '@/lib/vet-data';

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

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-20 border-t border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        {/* Header + Visual Banner Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <MotionReveal className="lg:col-span-6 flex flex-col gap-3">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">
              Why Choose SP Vet Care
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Trusted Standards in Veterinary Vaccine Manufacturing &amp; Delivery
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#475569] max-w-xl">
              Every batch of live attenuated and inactivated oil-emulsion vaccine is backed by laboratory quality assurance, unbroken +2°C to +8°C storage, and hands-on veterinary field guidance.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-xs">
              <Image
                src={IMAGES.poultryFlockHealth}
                alt="Veterinary field specialist inspecting healthy poultry flock"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061C35]/85 to-transparent p-3">
                <span className="text-[12px] font-semibold text-white">
                  On-Farm Veterinary Support
                </span>
              </div>
            </div>
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-xs">
              <Image
                src={IMAGES.coldChainFridge}
                alt="Purpose-built +5.0°C cold-chain vaccine refrigerator"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061C35]/85 to-transparent p-3">
                <span className="text-[12px] font-semibold text-white">
                  +5°C Calibrated Cold Chain
                </span>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.id} delay={idx * 0.05} className="h-full">
              <div className="bg-[#F4F8FC] rounded-2xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full hover:border-[#1266B3]/40 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E2EAF2] text-[#1266B3] flex items-center justify-center shrink-0 shadow-2xs">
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
}

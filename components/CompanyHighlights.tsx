import React from 'react';
import { BookOpenCheck, Handshake, Pill, Truck } from 'lucide-react';
import MotionReveal from './MotionReveal';
import { COMPANY_HIGHLIGHTS, type HighlightItem } from '@/lib/vet-data';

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

export default function CompanyHighlights() {
  return (
    <section className="bg-[#EAF5FF] py-12 border-b border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {COMPANY_HIGHLIGHTS.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.05} className="h-full">
              <div className="bg-white rounded-xl border border-[#E2EAF2] p-6 flex flex-col gap-3 h-full shadow-2xs">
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
  );
}

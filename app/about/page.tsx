import React from 'react';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CompanyHighlights from '@/components/CompanyHighlights';
import AboutSection from '@/components/AboutSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import CtaBanner from '@/components/CtaBanner';
import { IMAGES } from '@/lib/vet-data';

export const metadata: Metadata = {
  title: 'About Us — Our History, Vision, Mission & Quality Policy',
  description:
    'Learn about SP Vet Care Limited, serving Bangladesh’s veterinary vaccine and poultry healthcare sector since 2000 with dedicated research laboratories, production lines, and multi-district field support.',
  openGraph: {
    title: 'About Us — Our History, Vision, Mission & Quality Policy | SP Vet Care Limited',
    description:
      'Discover SP Vet Care Limited’s history since 2000, founding heritage under Late Dr. Salimul Haque Siddique, research laboratories, vision, mission, and quality policy.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us — Our History, Vision, Mission & Quality Policy | SP Vet Care Limited',
    description:
      'Discover SP Vet Care Limited’s history since 2000, research laboratories, vision, mission, and quality policy.',
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbLabel="About Us"
        eyebrow="Serving Animal Health Since 2000"
        title="Industrial-Scale Veterinary Vaccine Heritage & Quality Governance"
        description="Established in the mid-2000s as a subsidiary of Speed Care Limited and operating as SP Vet Care Limited since 2017, delivering contemporary and affordable animal vaccines across Bangladesh."
        image={IMAGES.aboutLivestock}
        imageAlt="Veterinary specialist assessing livestock health and nutrition inside a modern farm facility"
        ctaLabel="Explore Our 13 Vaccines"
        ctaHref="/products"
        secondaryCtaLabel="Meet Our Leadership"
        secondaryCtaHref="/leadership"
        stats={[
          { value: '2000s', label: 'Veterinary Vaccine Heritage' },
          { value: '2017', label: 'SP Vet Care Incorporation' },
          { value: '13+', label: 'Specialized Poultry Vaccines' },
          { value: '+5°C', label: 'Optimal Cold-Chain Target' },
        ]}
      />

      <CompanyHighlights />
      <AboutSection showExtendedGallery ctaHref="/products" ctaLabel="Browse Product Portfolio" />
      <WhyChooseSection />
      <CtaBanner
        title="Partner With a Trusted Bangladeshi Vaccine Enterprise."
        description="Speak with our Dhaka technical and commercial teams about flock immunization schedules, district distribution, or long-term partnerships."
        primaryLabel="Contact Our Offices"
        primaryHref="/contact"
        secondaryLabel="Executive Leadership"
        secondaryHref="/leadership"
      />
    </>
  );
}

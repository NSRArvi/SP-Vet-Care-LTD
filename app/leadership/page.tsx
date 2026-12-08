import React from 'react';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import LeadershipSection from '@/components/LeadershipSection';
import CtaBanner from '@/components/CtaBanner';
import { IMAGES } from '@/lib/vet-data';

export const metadata: Metadata = {
  title: 'Leadership & Board of Directors — Executive Governance & CEO Message',
  description:
    'Meet the Board of Directors and Chief Executive Officer Parvin Sultana at SP Vet Care Limited, advancing affordable veterinary vaccines and animal healthcare excellence across Bangladesh.',
  openGraph: {
    title: 'Leadership & Board of Directors | SP Vet Care Limited',
    description:
      'Executive governance, Board of Directors, CEO message from Parvin Sultana, and founding tribute to Late Dr. Salimul Haque Siddique.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leadership & Board of Directors | SP Vet Care Limited',
    description:
      'Executive governance, Board of Directors, and CEO message at SP Vet Care Limited.',
  },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        breadcrumbLabel="Leadership"
        eyebrow="Board of Directors · Corporate Governance"
        title="Disciplined Leadership Advancing Bangladesh’s Animal Health Sector"
        description="Guided by transparent governance, regulatory compliance, and the founding vision of Late Dr. Salimul Haque Siddique to expand affordable veterinary immunization nationwide."
        image={IMAGES.corporateOffice}
        imageAlt="SP Vet Care Limited Dhaka corporate headquarters and executive boardroom"
        ctaLabel="Connect for Partnerships"
        ctaHref="/contact"
        secondaryCtaLabel="Our Story & Mission"
        secondaryCtaHref="/about"
        stats={[
          { value: '3', label: 'Board Directors' },
          { value: '2', label: 'Dhaka Corporate Offices' },
          { value: '100%', label: 'Regulatory Compliance Focus' },
          { value: '64', label: 'District Service Ambition' },
        ]}
      />

      <LeadershipSection showFounderTribute />

      <CtaBanner
        title="Interested in Growth, Distribution, or Institutional Partnership?"
        description="Connect directly with SP Vet Care Limited’s Dhaka management office regarding commercial distribution or investment opportunities."
        primaryLabel="Inquire With Management"
        primaryHref="/contact"
        secondaryLabel="Explore Cold Chain"
        secondaryHref="/cold-chain"
      />
    </>
  );
}

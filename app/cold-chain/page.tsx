import React from 'react';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ColdChainSection from '@/components/ColdChainSection';
import KnowledgeCenter from '@/components/KnowledgeCenter';
import CtaBanner from '@/components/CtaBanner';
import { IMAGES } from '@/lib/vet-data';
import { getPublicKnowledgeArticles } from '@/lib/cms-queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Cold Chain System (+2°C to +8°C) — Vaccine Storage & Distribution Standards',
  description:
    'Discover how SP Vet Care Limited safeguards veterinary vaccine potency with unbroken +2°C to +8°C cold-chain transport, +5°C optimal purpose-built vaccine refrigeration, and National Vaccine Storage Guidelines.',
  openGraph: {
    title: 'Cold Chain System (+2°C to +8°C) & Vaccine Storage | SP Vet Care Limited',
    description:
      'Purpose-built +5°C optimal vaccine refrigeration and temperature-controlled transport from manufacture to farm administration across Bangladesh.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cold Chain System (+2°C to +8°C) & Vaccine Storage | SP Vet Care Limited',
    description:
      'Purpose-built +5°C optimal vaccine refrigeration and temperature-controlled transport from manufacture to farm administration.',
  },
};

export default async function ColdChainPage() {
  const articles = await getPublicKnowledgeArticles();

  return (
    <>
      <PageHero
        breadcrumbLabel="Cold Chain"
        eyebrow="Supply Chain Management · +2°C to +8°C Integrity"
        title="Precision +5°C Optimal Cold Chain From Manufacture to Farm"
        description="Safeguarding live attenuated viral titers and inactivated oil-emulsion stability with purpose-built vaccine refrigerators and temperature-controlled distribution."
        image={IMAGES.coldChainFridge}
        imageAlt="Purpose-built pharmaceutical vaccine refrigerator displaying +5.0°C with sterile glass vaccine vials"
        ctaLabel="Request Cold-Chain Delivery"
        ctaHref="/contact"
        secondaryCtaLabel="Browse Vaccine Catalog"
        secondaryCtaHref="/products"
        stats={[
          { value: '+2–8°C', label: 'Required Thermal Window' },
          { value: '+5.0°C', label: 'Optimal Storage Setpoint' },
          { value: '100%', label: 'Purpose-Built Refrigeration' },
          { value: '0°C', label: 'Zero-Freeze Protection' },
        ]}
      />

      <ColdChainSection showExtendedVisuals />
      <KnowledgeCenter articles={articles} />

      <CtaBanner
        title="Coordinate Temperature-Controlled Vaccine Delivery to Your District."
        description="Speak with our supply-chain and veterinary technical specialists for farm storage audits and cold-chain order dispatch."
        primaryLabel="Schedule Cold-Chain Order"
        primaryHref="/contact"
        secondaryLabel="View All Vaccines"
        secondaryHref="/products"
      />
    </>
  );
}

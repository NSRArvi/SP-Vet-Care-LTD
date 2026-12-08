import React from 'react';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ProductPortfolio from '@/components/ProductPortfolio';
import KnowledgeCenter from '@/components/KnowledgeCenter';
import CtaBanner from '@/components/CtaBanner';
import { IMAGES } from '@/lib/vet-data';

export const metadata: Metadata = {
  title: 'Veterinary Vaccines & Products — Live Attenuated & Inactivated Poultry Vaccines',
  description:
    'Explore SP Vet Care Limited’s 13 poultry vaccines including BIO-VAC LSH-120, BIO-VAC LA SOTA, OL-Vac B+G, IBA-Vac, BIO-MAREK HVT, HG-GEL Vac-3, Set Vac, EDS-VAC, GUMB-VAC, and MYC-VAC.',
  openGraph: {
    title: 'Veterinary Vaccines & Product Portfolio | SP Vet Care Limited',
    description:
      'Complete specifications, dosage, composition, and +2°C to +8°C storage guidelines for 6 live attenuated SPF-egg vaccines and 7 inactivated oil-emulsion poultry vaccines.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary Vaccines & Product Portfolio | SP Vet Care Limited',
    description:
      'Explore 13 live attenuated and inactivated oil-emulsion veterinary poultry vaccines from SP Vet Care Limited.',
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        breadcrumbLabel="Products"
        eyebrow="13 Specialized Formulations · Live & Inactivated"
        title="Clinical-Grade Veterinary Vaccines for Commercial Poultry & Breeders"
        description="SPF-egg live attenuated primers and mineral-oil / aluminium-hydroxide inactivated boosters engineered for potent seroconversion and lasting flock protection."
        image={IMAGES.poultryFlockHealth}
        imageAlt="Veterinary specialist inspecting healthy commercial poultry flock inside a modern poultry house"
        ctaLabel="Request Vaccine Quote"
        ctaHref="/contact"
        secondaryCtaLabel="Cold-Chain Guidelines"
        secondaryCtaHref="/cold-chain"
        stats={[
          { value: '13', label: 'Total Vaccine Formulations' },
          { value: '06', label: 'Live Attenuated (SPF-Egg)' },
          { value: '07', label: 'Inactivated Oil & Gel' },
          { value: '+2–8°C', label: 'Validated Storage Range' },
        ]}
      />

      <ProductPortfolio />
      <KnowledgeCenter />

      <CtaBanner
        title="Need Flock Vaccination Scheduling or Bulk Dose Availability?"
        description="Our veterinary technical team assists hatcheries, layer farms, and breeders across Bangladesh with tailored priming and booster protocols."
        primaryLabel="Request Product Inquiry"
        primaryHref="/contact"
        secondaryLabel="Verify Cold-Chain Standards"
        secondaryHref="/cold-chain"
      />
    </>
  );
}

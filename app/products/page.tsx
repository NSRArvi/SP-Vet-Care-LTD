import React from 'react';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ProductPortfolio from '@/components/ProductPortfolio';
import KnowledgeCenter from '@/components/KnowledgeCenter';
import CtaBanner from '@/components/CtaBanner';
import { IMAGES } from '@/lib/vet-data';
import { getPublicKnowledgeArticles, getPublicVaccineProducts } from '@/lib/cms-queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Veterinary Vaccines & Products — Live Attenuated & Inactivated Poultry Vaccines',
  description:
    'Explore SP Vet Care Limited’s poultry vaccines including BIO-VAC LSH-120, BIO-VAC LA SOTA, OL-Vac B+G, IBA-Vac, BIO-MAREK HVT, HG-GEL Vac-3, Set Vac, EDS-VAC, GUMB-VAC, and MYC-VAC.',
  openGraph: {
    title: 'Veterinary Vaccines & Product Portfolio | SP Vet Care Limited',
    description:
      'Complete specifications, dosage, composition, and +2°C to +8°C storage guidelines for live attenuated SPF-egg vaccines and inactivated oil-emulsion poultry vaccines.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary Vaccines & Product Portfolio | SP Vet Care Limited',
    description:
      'Explore live attenuated and inactivated oil-emulsion veterinary poultry vaccines from SP Vet Care Limited.',
  },
};

export default async function ProductsPage() {
  const [products, articles] = await Promise.all([
    getPublicVaccineProducts(),
    getPublicKnowledgeArticles(),
  ]);

  const liveCount = products.filter((p) => p.category === 'live').length;
  const inactivatedCount = products.filter((p) => p.category === 'inactivated').length;

  return (
    <>
      <PageHero
        breadcrumbLabel="Products"
        eyebrow={`${products.length} Specialized Formulations · Live & Inactivated`}
        title="Clinical-Grade Veterinary Vaccines for Commercial Poultry & Breeders"
        description="SPF-egg live attenuated primers and mineral-oil / aluminium-hydroxide inactivated boosters engineered for potent seroconversion and lasting flock protection."
        image={IMAGES.poultryFlockHealth}
        imageAlt="Veterinary specialist inspecting healthy commercial poultry flock inside a modern poultry house"
        ctaLabel="Request Vaccine Quote"
        ctaHref="/contact"
        secondaryCtaLabel="Cold-Chain Guidelines"
        secondaryCtaHref="/cold-chain"
        stats={[
          { value: String(products.length).padStart(2, '0'), label: 'Total Vaccine Formulations' },
          { value: String(liveCount).padStart(2, '0'), label: 'Live Attenuated (SPF-Egg)' },
          { value: String(inactivatedCount).padStart(2, '0'), label: 'Inactivated Oil & Gel' },
          { value: '+2–8°C', label: 'Validated Storage Range' },
        ]}
      />

      <ProductPortfolio products={products} />
      <KnowledgeCenter articles={articles} />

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

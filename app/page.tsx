import React from 'react';
import type { Metadata } from 'next';
import HeroSlider from '@/components/HeroSlider';
import CompanyHighlights from '@/components/CompanyHighlights';
import AboutSection from '@/components/AboutSection';
import LeadershipSection from '@/components/LeadershipSection';
import ProductPortfolio from '@/components/ProductPortfolio';
import WhyChooseSection from '@/components/WhyChooseSection';
import ColdChainSection from '@/components/ColdChainSection';
import KnowledgeCenter from '@/components/KnowledgeCenter';
import CtaBanner from '@/components/CtaBanner';
import ContactSection from '@/components/ContactSection';
import {
  getPublicHeroSliders,
  getPublicKnowledgeArticles,
  getPublicVaccineProducts,
} from '@/lib/cms-queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'SP Vet Care Limited — Advancing Animal Health Through Quality & Innovation',
  description:
    'SP Vet Care Limited delivers contemporary, affordable live attenuated and inactivated poultry vaccines with strict +2°C to +8°C (+5°C optimal) cold-chain integrity across Bangladesh since 2000.',
  openGraph: {
    title: 'SP Vet Care Limited — Advancing Animal Health Through Quality & Innovation',
    description:
      'Dhaka-based veterinary vaccine manufacturer and cold-chain distribution enterprise serving veterinarians, breeders, and commercial farms across Bangladesh.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SP Vet Care Limited — Advancing Animal Health Through Quality & Innovation',
    description:
      'Dhaka-based veterinary vaccine manufacturer and cold-chain distribution enterprise serving veterinarians, breeders, and commercial farms across Bangladesh.',
  },
};

export default async function HomePage() {
  const [slides, products, articles] = await Promise.all([
    getPublicHeroSliders(),
    getPublicVaccineProducts(),
    getPublicKnowledgeArticles(),
  ]);

  return (
    <>
      <HeroSlider slides={slides} />
      <CompanyHighlights />
      <AboutSection ctaHref="/products" ctaLabel="Explore Our Vaccines" />
      <ProductPortfolio products={products} limit={6} showViewAllLink />
      <WhyChooseSection />
      <ColdChainSection showExploreLink />
      <LeadershipSection showLearnMoreLink />
      <KnowledgeCenter articles={articles} />
      <CtaBanner />
      <ContactSection products={products} />
    </>
  );
}

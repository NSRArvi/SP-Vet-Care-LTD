import React from 'react';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';
import CompanyHighlights from '@/components/CompanyHighlights';
import { COMPANY_CONTACT, IMAGES } from '@/lib/vet-data';
import { getPublicVaccineProducts } from '@/lib/cms-queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us — Dhaka Offices, Vaccine Orders & Veterinary Support',
  description:
    'Contact SP Vet Care Limited at our Tejgaon Company Office or Baridhara Head Office in Dhaka for veterinary poultry vaccine inquiries, cold-chain orders, and technical farm support.',
  openGraph: {
    title: 'Contact SP Vet Care Limited — Dhaka Offices & Business Inquiries',
    description:
      'Reach our Company Office (East Nakhalpara, Tejgaon, Dhaka) and Head Office (Baridhara Corner Point, Joarsahara, Dhaka) for vaccine orders and partnerships.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact SP Vet Care Limited — Dhaka Offices & Business Inquiries',
    description:
      'Reach our Dhaka offices for veterinary vaccine specifications, cold-chain orders, and distribution inquiries.',
  },
};

export default async function ContactPage() {
  const products = await getPublicVaccineProducts();

  return (
    <>
      <PageHero
        breadcrumbLabel="Contact"
        eyebrow="Dhaka Offices · Nationwide Distribution Support"
        title="Connect With Our Commercial & Veterinary Support Team"
        description={`Reach ${COMPANY_CONTACT.companyName} for vaccine specifications, district cold-chain dispatch, farm immunization consultations, or investor and distribution partnerships.`}
        image={IMAGES.vetSpecialist}
        imageAlt="Veterinary technical specialist supporting commercial farm operations"
        ctaLabel="Browse Vaccine Catalog"
        ctaHref="/products"
        secondaryCtaLabel="Cold-Chain Standards"
        secondaryCtaHref="/cold-chain"
        stats={[
          { value: '2', label: 'Dhaka Office Locations' },
          { value: '<24h', label: 'Business Day Response' },
          { value: String(products.length), label: 'Vaccines Available' },
          { value: '+5°C', label: 'Cold-Chain Dispatch' },
        ]}
      />

      <ContactSection products={products} />
      <CompanyHighlights />
    </>
  );
}

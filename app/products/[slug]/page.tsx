import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Droplets,
  FlaskConical,
  Info,
  ShieldCheck,
  Syringe,
  Thermometer,
} from 'lucide-react';
import { getPublicVaccineProductBySlug } from '@/lib/cms-queries';
import { IMAGES } from '@/lib/vet-data';
import ProductDetailGallery from '@/components/ProductDetailGallery';
import CtaBanner from '@/components/CtaBanner';

export const dynamic = 'force-dynamic';

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getPublicVaccineProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
      description: 'The requested veterinary vaccine specification could not be found.',
    };
  }

  return {
    title: `${product.name} — ${product.categoryLabel}`,
    description: `${product.indications} ${product.dosePack} for ${product.targetSpecies}. ${product.storage}`,
    openGraph: {
      title: `${product.name} | SP Vet Care Limited`,
      description: product.indications,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | SP Vet Care Limited`,
      description: product.indications,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const { product, relatedProducts } = await getPublicVaccineProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : typeof product.featuredImage === 'string'
        ? [product.featuredImage]
        : [];

  return (
    <>
      {/* Compact Top Banner */}
      <section className="relative w-full overflow-hidden bg-[#061C35] border-b border-[#E2EAF2]">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.poultryFlockHealth}
            alt="Commercial poultry health and veterinary immunization"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061C35]/72 via-[#073B75]/45 to-[#073B75]/15" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061C35]/50 via-[#061C35]/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 pt-28 pb-10 md:pt-32 md:pb-12 flex flex-col gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-white/80"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
            <Link href="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
            <span className="text-white font-semibold truncate max-w-xs sm:max-w-md" aria-current="page">
              {product.name}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[12px] font-semibold text-[#EAF5FF]">
              {product.categoryLabel}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[12px] font-semibold text-white tabular-nums">
              {product.dosePack}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[12px] font-semibold text-white">
              {product.targetSpecies}
            </span>
          </div>

          <h1 className="font-[var(--font-display)] text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15] tracking-tight font-bold text-white text-balance">
            {product.name}
          </h1>
        </div>
      </section>

      {/* Main Two-Column Product Specifications + Gallery */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="mb-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1266B3] hover:text-[#073B75] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Veterinary Vaccines</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Clinical Specifications */}
            <div className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1">
              {/* Indications */}
              <div className="rounded-2xl border border-[#E2EAF2] bg-[#F4F8FC] p-6 flex flex-col gap-2">
                <span className="text-[12px] font-bold tracking-wider uppercase text-[#1266B3]">
                  Indications
                </span>
                <p className="text-[16px] leading-[1.65] font-medium text-[#172B45]">
                  {product.indications}
                </p>
              </div>

              {/* Composition */}
              <div className="rounded-2xl border border-[#E2EAF2] bg-white p-6 flex flex-col gap-3 shadow-2xs">
                <div className="flex items-center gap-2 text-[#073B75]">
                  <FlaskConical className="w-5 h-5 text-[#1266B3]" aria-hidden="true" />
                  <h2 className="font-[var(--font-display)] text-[18px] font-bold text-[#172B45]">
                    Composition (Per Dose)
                  </h2>
                </div>
                <ul className="flex flex-col gap-2 text-[15px] text-[#334155]">
                  {product.composition.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 leading-[1.6]">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1266B3] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Biological Properties */}
              <div className="rounded-2xl border border-[#E2EAF2] bg-white p-6 flex flex-col gap-2.5 shadow-2xs">
                <div className="flex items-center gap-2 text-[#073B75]">
                  <ShieldCheck className="w-5 h-5 text-[#1266B3]" aria-hidden="true" />
                  <h2 className="font-[var(--font-display)] text-[18px] font-bold text-[#172B45]">
                    Properties &amp; Immunity
                  </h2>
                </div>
                <p className="text-[15px] leading-[1.7] text-[#334155]">{product.properties}</p>
              </div>

              {/* Administration & Dosage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-[#E2EAF2] bg-white p-6 flex flex-col gap-2 shadow-2xs">
                  <div className="flex items-center gap-2 text-[#073B75]">
                    <Droplets className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
                    <h2 className="font-[var(--font-display)] text-[16px] font-bold text-[#172B45]">
                      Administration
                    </h2>
                  </div>
                  <p className="text-[14px] leading-[1.65] text-[#475569]">
                    {product.administration}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E2EAF2] bg-white p-6 flex flex-col gap-2 shadow-2xs">
                  <div className="flex items-center gap-2 text-[#073B75]">
                    <Syringe className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
                    <h2 className="font-[var(--font-display)] text-[16px] font-bold text-[#172B45]">
                      Dosage &amp; Schedule
                    </h2>
                  </div>
                  <p className="text-[14px] leading-[1.65] text-[#475569]">{product.dosage}</p>
                </div>
              </div>

              {/* Cold Chain Storage */}
              <div className="rounded-2xl bg-[#EAF5FF] border border-[#BFDBFE] p-6 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white text-[#1266B3] flex items-center justify-center shrink-0 shadow-2xs">
                  <Thermometer className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-[var(--font-display)] text-[16px] font-bold text-[#073B75]">
                    Cold-Chain Storage &amp; Handling
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-[#172B45]">{product.storage}</p>
                  {product.note && (
                    <div className="mt-1 flex items-start gap-2 text-[13px] text-[#334155] bg-white/75 rounded-xl px-3.5 py-2.5 border border-[#E2EAF2]">
                      <Info className="w-4 h-4 text-[#1266B3] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{product.note}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky 3-Image Gallery & Inquiry CTA */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 order-1 lg:order-2">
              <div className="rounded-3xl border border-[#E2EAF2] bg-[#F4F8FC] p-5 md:p-6 shadow-xs">
                <ProductDetailGallery
                  productName={product.name}
                  category={product.category}
                  categoryLabel={product.categoryLabel}
                  images={galleryImages}
                  alt={product.featuredImageAlt || product.name}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#EAF5FF] py-16 border-t border-[#E2EAF2]">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-[#073B75]">
                  More Formulations
                </span>
                <h2 className="font-[var(--font-display)] text-[24px] md:text-[30px] font-bold text-[#172B45]">
                  Related Veterinary Vaccines
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1266B3] hover:text-[#073B75] transition-colors"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="group bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden hover:border-[#1266B3] hover:shadow-md transition-all flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative w-full aspect-[16/10] bg-[#F4F8FC] border-b border-[#E2EAF2] overflow-hidden">
                      {rel.featuredImage && (
                        <Image
                          src={rel.featuredImage}
                          alt={rel.featuredImageAlt || rel.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          referrerPolicy="no-referrer"
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      )}
                    </div>
                    <div className="p-5 flex flex-col gap-2">
                      <span className="text-[11px] font-semibold text-[#1266B3]">
                        {rel.categoryLabel} · {rel.dosePack}
                      </span>
                      <h3 className="font-[var(--font-display)] text-[16px] leading-[1.35] font-bold text-[#172B45] group-hover:text-[#1266B3] transition-colors">
                        {rel.name}
                      </h3>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-[#E2EAF2] flex items-center justify-between text-[13px] font-semibold text-[#1266B3]">
                    <span>Read Specifications</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner
        title="Need Flock Vaccination Scheduling or Cold-Chain Delivery?"
        description="Contact our Dhaka veterinary technical team for bulk dose availability and district cold-chain dispatch."
        primaryLabel="Request Product Quote"
        primaryHref="/contact"
        secondaryLabel="Cold-Chain Standards"
        secondaryHref="/cold-chain"
      />
    </>
  );
}

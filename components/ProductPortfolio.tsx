'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, FlaskConical, Search, ShieldCheck, Thermometer, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { VACCINE_PRODUCTS, type VaccineProduct } from '@/lib/vet-data';
import { filterVaccines, type VaccineFilter } from '@/lib/catalog-helpers';
import MotionReveal from './MotionReveal';
import { useInquiryCategory } from './InquiryContext';

interface ProductPortfolioProps {
  products?: VaccineProduct[];
  limit?: number;
  showViewAllLink?: boolean;
}

export default function ProductPortfolio({
  products = VACCINE_PRODUCTS,
  limit,
  showViewAllLink = false,
}: ProductPortfolioProps) {
  const router = useRouter();
  const { setSelectedCategory } = useInquiryCategory();
  const [filter, setFilter] = useState<VaccineFilter>('all');
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<VaccineProduct | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filterTabs: { id: VaccineFilter; label: string }[] = useMemo(() => {
    const liveCount = products.filter((p) => p.category === 'live').length;
    const inactivatedCount = products.filter((p) => p.category === 'inactivated').length;
    return [
      { id: 'all', label: `All Vaccines (${products.length})` },
      { id: 'live', label: `Live Attenuated (${liveCount})` },
      { id: 'inactivated', label: `Inactivated & Oil Emulsion (${inactivatedCount})` },
    ];
  }, [products]);

  const filteredProducts = useMemo(
    () => filterVaccines(products, filter, query),
    [products, filter, query]
  );

  const visibleProducts = useMemo(
    () => (limit && !query && filter === 'all' ? filteredProducts.slice(0, limit) : filteredProducts),
    [filteredProducts, limit, query, filter]
  );

  const handleRequestInquiry = (productName: string) => {
    setActiveProduct(null);
    setSelectedCategory(productName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/contact#inquiry-form');
    }
  };

  return (
    <section id="products" className="scroll-mt-24 bg-[#EAF5FF] py-20 border-y border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
        {/* Section Heading & Controls */}
        <MotionReveal className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#073B75]">
                Product Portfolio
              </p>
              <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
                Veterinary Poultry Vaccines &amp; Immunization Formulations
              </h2>
            </div>

            <p className="text-[15px] leading-[1.6] text-[#334155] max-w-md lg:text-right">
              SPF-egg live attenuated and mineral-oil inactivated vaccines manufactured for clinical safety, potency, and field reliability.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#E2EAF2] overflow-x-auto max-w-full"
              role="group"
              aria-label="Filter vaccine categories"
            >
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] ${
                      isActive
                        ? 'bg-[#1266B3] text-white'
                        : 'text-[#475569] hover:text-[#172B45] hover:bg-[#F4F8FC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search vaccines by name or disease"
                placeholder="Search vaccine or disease..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[14px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </MotionReveal>

        {/* Vaccines Grid */}
        {visibleProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2EAF2] p-10 text-center flex flex-col items-center gap-3">
            <p className="font-[var(--font-display)] text-[18px] font-semibold text-[#172B45]">
              No matching vaccines found
            </p>
            <p className="text-[14px] text-[#475569]">
              Try clearing your search term or switching back to all vaccines.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-1 px-5 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleProducts.map((product, index) => (
              <motion.article
                key={product.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(index * 0.035, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden hover:border-[#1266B3] hover:shadow-md transition-all duration-200 h-full"
              >
                <div>
                  {product.featuredImage && (
                    <div className="relative w-full aspect-[16/10] border-b border-[#E2EAF2] bg-[#F4F8FC] overflow-hidden">
                      <Image
                        src={product.featuredImage}
                        alt={product.featuredImageAlt || product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#061C35]/80 backdrop-blur-md text-[11px] font-semibold text-white">
                        {product.categoryLabel}
                      </span>
                    </div>
                  )}

                  <div className="p-6 flex flex-col gap-3">
                    {!product.featuredImage && (
                      <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                        {product.category === 'live' ? (
                          <FlaskConical className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#475569]">
                      <span className="font-semibold text-[#1266B3] tabular-nums">
                        {product.dosePack}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{product.targetSpecies}</span>
                    </div>

                    <h3 className="font-[var(--font-display)] text-[18px] leading-[1.35] font-semibold text-[#172B45]">
                      {product.name}
                    </h3>

                    <p className="text-[14px] leading-[1.6] text-[#475569]">
                      {product.indications}
                    </p>
                  </div>
                </div>

                <footer className="px-6 py-4 border-t border-[#E2EAF2] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1266B3] hover:text-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] rounded-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-[12px] font-medium text-[#64748B] tabular-nums whitespace-nowrap">
                    +2°C to +8°C
                  </span>
                </footer>
              </motion.article>
            ))}
          </div>
        )}

        {showViewAllLink && (
          <div className="pt-2 flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#073B75] text-white text-[15px] font-semibold hover:bg-[#1266B3] shadow-sm transition-colors"
            >
              <span>View All {products.length} Veterinary Vaccines</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* Product Specification Modal */}
      <AnimatePresence>
        {activeProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#073B75]/50 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            onClick={() => setActiveProduct(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-2xl border border-[#E2EAF2] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-6 py-5 border-b border-[#E2EAF2] flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#475569]">
                    <span className="font-semibold text-[#1266B3]">
                      {activeProduct.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeProduct.dosePack}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProduct.targetSpecies}</span>
                  </div>
                  <h3
                    id="product-modal-title"
                    className="font-[var(--font-display)] text-[22px] font-bold text-[#172B45]"
                  >
                    {activeProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  aria-label="Close product specification modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2EAF2] text-[#475569] hover:text-[#172B45] hover:bg-[#F4F8FC] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex flex-col gap-5">
                {activeProduct.featuredImage && (
                  <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-[#E2EAF2] bg-[#F4F8FC] shrink-0">
                    <Image
                      src={activeProduct.featuredImage}
                      alt={activeProduct.featuredImageAlt || activeProduct.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <h4 className="text-[13px] font-semibold text-[#073B75]">Indications</h4>
                  <p className="text-[15px] leading-[1.6] text-[#172B45]">
                    {activeProduct.indications}
                  </p>
                </div>

                <div className="flex flex-col gap-2 bg-[#F4F8FC] border border-[#E2EAF2] rounded-xl p-4">
                  <h4 className="text-[13px] font-semibold text-[#073B75]">
                    Composition (Per Dose)
                  </h4>
                  <ul className="flex flex-col gap-1.5 text-[14px] text-[#172B45]">
                    {activeProduct.composition.map((line) => (
                      <li key={line} className="leading-[1.5]">
                        • {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h4 className="text-[13px] font-semibold text-[#073B75]">Properties</h4>
                  <p className="text-[14px] leading-[1.65] text-[#334155]">
                    {activeProduct.properties}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-[#E2EAF2] rounded-xl p-4 flex flex-col gap-1">
                    <h4 className="text-[13px] font-semibold text-[#073B75]">Administration</h4>
                    <p className="text-[14px] leading-[1.55] text-[#334155]">
                      {activeProduct.administration}
                    </p>
                  </div>
                  <div className="border border-[#E2EAF2] rounded-xl p-4 flex flex-col gap-1">
                    <h4 className="text-[13px] font-semibold text-[#073B75]">Dosage</h4>
                    <p className="text-[14px] leading-[1.55] text-[#334155]">
                      {activeProduct.dosage}
                    </p>
                  </div>
                </div>

                <div className="bg-[#EAF5FF] border border-[#E2EAF2] rounded-xl p-4 flex items-start gap-3">
                  <Thermometer
                    className="w-5 h-5 text-[#1266B3] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] font-semibold text-[#073B75]">
                      Cold Chain Storage &amp; Handling
                    </span>
                    <p className="text-[14px] text-[#172B45]">{activeProduct.storage}</p>
                    {activeProduct.note && (
                      <p className="text-[13px] text-[#334155]">{activeProduct.note}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F4F8FC] border-t border-[#E2EAF2] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="px-5 py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[14px] font-semibold text-[#172B45] hover:bg-[#F4F8FC] transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestInquiry(activeProduct.name)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors"
                >
                  <span>Request Product Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

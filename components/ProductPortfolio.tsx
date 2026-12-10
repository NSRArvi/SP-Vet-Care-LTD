'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, FlaskConical, Search, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type VaccineProduct } from '@/lib/vet-data';
import { filterVaccines, type VaccineFilter } from '@/lib/catalog-helpers';
import MotionReveal from './MotionReveal';

interface ProductPortfolioProps {
  products?: VaccineProduct[];
  limit?: number;
  showViewAllLink?: boolean;
}

export default function ProductPortfolio({
  products = [],
  limit,
  showViewAllLink = false,
}: ProductPortfolioProps) {
  const [filter, setFilter] = useState<VaccineFilter>('all');
  const [query, setQuery] = useState('');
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
                    <Link
                      href={`/products/${product.slug}`}
                      className="block relative w-full aspect-[16/10] border-b border-[#E2EAF2] bg-[#F4F8FC] overflow-hidden"
                    >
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
                    </Link>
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
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-[#1266B3] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    <p className="text-[14px] leading-[1.6] text-[#475569]">
                      {product.indications}
                    </p>
                  </div>
                </div>

                <footer className="px-6 py-4 border-t border-[#E2EAF2] flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1266B3] hover:text-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] rounded-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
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
    </section>
  );
}

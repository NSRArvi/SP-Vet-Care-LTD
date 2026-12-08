'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, FlaskConical, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/vet-data';

type FilterGroup = 'all' | 'nutrition' | 'healthcare' | 'species';

interface ProductPortfolioProps {
  onSelectCategoryForInquiry: (categoryTitle: string) => void;
}

const FILTER_TABS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'nutrition', label: 'Nutrition & Supplements' },
  { id: 'healthcare', label: 'Veterinary & Biosecurity' },
  { id: 'species', label: 'Species Programs' },
];

export default function ProductPortfolio({ onSelectCategoryForInquiry }: ProductPortfolioProps) {
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories = useMemo(() => {
    if (filter === 'all') return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter((cat) => cat.group === filter);
  }, [filter]);

  const handleRequestSheet = (categoryTitle: string) => {
    setActiveCategory(null);
    onSelectCategoryForInquiry(categoryTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="bg-[#EAF5FF] py-20 border-y border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
        {/* Section Heading & Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#073B75]">
              Product Portfolio
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Comprehensive Animal Health &amp; Nutrition Categories
            </h2>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <p className="text-[16px] leading-[1.6] text-[#334155] max-w-md lg:text-right">
              Structured solutions for commercial integrators, veterinary professionals, and livestock producers.
            </p>
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-[#E2EAF2] overflow-x-auto max-w-full"
              role="group"
              aria-label="Filter product categories"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-md text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] ${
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
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className={`flex flex-col justify-between bg-white rounded-xl border border-[#E2EAF2] overflow-hidden hover:border-[#1266B3] transition-colors duration-200 h-full ${
                category.image ? '' : 'p-6 gap-6'
              }`}
            >
              {category.image ? (
                <div>
                  <div className="relative w-full aspect-[4/3] border-b border-[#E2EAF2] bg-[#F4F8FC]">
                    <Image
                      src={category.image}
                      alt={category.imageAlt || category.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                      {category.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#475569]">
                      {category.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                    {category.iconName === 'flask' ? (
                      <FlaskConical className="w-6 h-6" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                      {category.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#475569]">
                      {category.description}
                    </p>
                  </div>
                </div>
              )}

              <footer
                className={
                  category.image
                    ? 'px-6 py-4 border-t border-[#E2EAF2]'
                    : 'pt-4 border-t border-[#E2EAF2]'
                }
              >
                <button
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1266B3] hover:text-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] rounded-sm transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>

      {/* Category Specification Modal */}
      <AnimatePresence>
        {activeCategory && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#073B75]/50 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
            onClick={() => setActiveCategory(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-xl border border-[#E2EAF2] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-6 py-5 border-b border-[#E2EAF2] flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold tracking-wide text-[#1266B3]">
                    Product Portfolio Specification
                  </span>
                  <h3
                    id="category-modal-title"
                    className="font-[var(--font-display)] text-[22px] font-bold text-[#172B45]"
                  >
                    {activeCategory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  aria-label="Close specification modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2EAF2] text-[#475569] hover:text-[#172B45] hover:bg-[#F4F8FC] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex flex-col gap-6">
                <p className="text-[15px] leading-[1.6] text-[#334155]">
                  {activeCategory.technicalSummary}
                </p>

                <div className="flex flex-col gap-1 text-[13px] text-[#475569] bg-[#F4F8FC] border border-[#E2EAF2] rounded-lg px-4 py-3">
                  <span className="font-semibold text-[#172B45]">Standard Commercial Packaging</span>
                  <span>{activeCategory.packSizes}</span>
                </div>

                <div className="flex flex-col gap-3">
                  <h4 className="text-[14px] font-semibold text-[#172B45]">
                    Representative Formulations
                  </h4>
                  <div className="divide-y divide-[#E2EAF2] border border-[#E2EAF2] rounded-lg">
                    {activeCategory.formulations.map((item) => (
                      <div key={item.name} className="p-4 flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-[15px] text-[#073B75]">
                            {item.name}
                          </span>
                          <span className="text-[12px] font-medium text-[#475569]">
                            {item.target} · {item.format}
                          </span>
                        </div>
                        <p className="text-[14px] leading-[1.5] text-[#475569]">{item.purpose}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F4F8FC] border-t border-[#E2EAF2] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  className="px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[14px] font-semibold text-[#172B45] hover:bg-[#F4F8FC] transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestSheet(activeCategory.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors"
                >
                  <span>Request Technical Data Sheet</span>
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

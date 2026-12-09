'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KNOWLEDGE_ARTICLES, type KnowledgeArticle } from '@/lib/vet-data';
import MotionReveal from './MotionReveal';
import { useInquiryCategory } from './InquiryContext';

interface KnowledgeCenterProps {
  articles?: KnowledgeArticle[];
}

export default function KnowledgeCenter({
  articles = KNOWLEDGE_ARTICLES,
}: KnowledgeCenterProps) {
  const router = useRouter();
  const { setSelectedCategory, setPrefillNote } = useInquiryCategory();
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleConsultTeam = (articleTitle: string) => {
    setActiveArticle(null);
    setSelectedCategory('Cold Chain & Storage Support');
    setPrefillNote(`Requesting technical consultation regarding: ${articleTitle}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/contact#inquiry-form');
    }
  };

  return (
    <section id="knowledge" className="scroll-mt-24 bg-[#EAF5FF] py-20 border-t border-[#E2EAF2]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#073B75]">
              Knowledge Center
            </p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Animal Health Insights &amp; Industry Updates
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#334155] max-w-md">
            Field-tested technical briefs and cold-chain guidance prepared for veterinarians, breeders, and commercial farms.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {articles.map((article, idx) => (
            <MotionReveal key={article.id} delay={idx * 0.06} className="h-full">
              <article className="flex flex-col justify-between bg-white rounded-2xl border border-[#E2EAF2] overflow-hidden shadow-xs hover:border-[#1266B3] transition-colors duration-200 h-full">
                <div>
                  <div className="relative w-full aspect-video border-b border-[#E2EAF2] bg-[#F4F8FC]">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#475569]">
                      <span className="font-semibold text-[#1266B3]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.type}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-[var(--font-display)] text-[18px] leading-[1.4] font-semibold text-[#172B45]">
                      {article.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#475569]">{article.summary}</p>
                  </div>
                </div>
                <footer className="px-6 py-4 border-t border-[#E2EAF2]">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1266B3] hover:text-[#073B75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] rounded-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Technical Brief Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#073B75]/50 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            onClick={() => setActiveArticle(null)}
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
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#475569]">
                    <span className="font-semibold text-[#1266B3]">{activeArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeArticle.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeArticle.readTime}</span>
                  </div>
                  <h3
                    id="article-modal-title"
                    className="font-[var(--font-display)] text-[22px] leading-[1.3] font-bold text-[#172B45]"
                  >
                    {activeArticle.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close technical brief"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2EAF2] text-[#475569] hover:text-[#172B45] hover:bg-[#F4F8FC] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex flex-col gap-5">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#E2EAF2]">
                  <Image
                    src={activeArticle.image}
                    alt={activeArticle.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>

                <div className="bg-[#EAF5FF] border border-[#E2EAF2] rounded-xl p-4 flex flex-col gap-2.5">
                  <h4 className="text-[13px] font-semibold text-[#073B75]">
                    Key Operational Takeaways
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {activeArticle.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] text-[#172B45]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#1266B3] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4">
                  {activeArticle.bodyParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-[15px] leading-[1.7] text-[#334155]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F4F8FC] border-t border-[#E2EAF2] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[14px] font-semibold text-[#172B45] hover:bg-[#F4F8FC] transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleConsultTeam(activeArticle.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors"
                >
                  <span>Consult Our Veterinary Team</span>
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

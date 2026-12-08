'use client';

import React from 'react';
import ProductPortfolio from './ProductPortfolio';
import KnowledgeCenter from './KnowledgeCenter';
import ContactSection from './ContactSection';
import { InquiryProvider, useInquiryCategory } from './InquiryContext';

function InteractiveProductWrapper() {
  const { setSelectedCategory } = useInquiryCategory();
  return <ProductPortfolio onSelectCategoryForInquiry={setSelectedCategory} />;
}

export default function HomeClientSections({
  whyChooseSection,
  partnersSection,
  ctaBannerSection,
}: {
  whyChooseSection: React.ReactNode;
  partnersSection: React.ReactNode;
  ctaBannerSection: React.ReactNode;
}) {
  return (
    <InquiryProvider>
      <InteractiveProductWrapper />
      {whyChooseSection}
      {partnersSection}
      <KnowledgeCenter />
      {ctaBannerSection}
      <ContactSection />
    </InquiryProvider>
  );
}

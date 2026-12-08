'use client';

import React, { createContext, useContext, useState } from 'react';

interface InquiryContextValue {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const InquiryContext = createContext<InquiryContextValue | undefined>(undefined);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('General Inquiry');

  return (
    <InquiryContext.Provider value={{ selectedCategory, setSelectedCategory }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiryCategory() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error('useInquiryCategory must be used inside InquiryProvider');
  }
  return ctx;
}

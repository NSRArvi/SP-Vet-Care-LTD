import type { VaccineCategory, VaccineProduct } from './vet-data';

export type VaccineFilter = 'all' | VaccineCategory;

export function filterVaccines(
  products: VaccineProduct[],
  filter: VaccineFilter,
  query: string
): VaccineProduct[] {
  const normalizedQuery = query.trim().toLowerCase();

  return products.filter((product) => {
    if (filter !== 'all' && product.category !== filter) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      product.name,
      product.indications,
      product.categoryLabel,
      product.targetSpecies,
      ...product.composition,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export interface InquiryValidationInput {
  fullName: string;
  email: string;
  details: string;
}

export function validateInquiryInput(input: InquiryValidationInput): string | null {
  if (input.fullName.trim().length < 2) {
    return 'Please provide your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    return 'Please enter a valid business email address.';
  }
  if (input.details.trim().length < 10) {
    return 'Please share a brief summary of your inquiry (at least 10 characters).';
  }
  return null;
}

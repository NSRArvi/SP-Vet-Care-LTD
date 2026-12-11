import type { StaticImageData } from 'next/image';

import heroPoultryImg from '@/src/assets/images/hero_poultry_house_1796726534857.jpg';
import heroDairyImg from '@/src/assets/images/hero_dairy_barn_1796726537042.jpg';
import heroVetImg from '@/src/assets/images/hero_vet_specialist_1796726537132.jpg';
import aboutLivestockImg from '@/src/assets/images/about_livestock_nutrition_1796726536596.jpg';
import catNutritionImg from '@/src/assets/images/cat_animal_nutrition_1796726536559.jpg';
import catHealthcareImg from '@/src/assets/images/cat_vet_healthcare_1796726536477.jpg';
import coldChainFridgeImg from '@/src/assets/images/cold_chain_refrigeration.jpg';
import poultryFlockHealthImg from '@/src/assets/images/poultry_flock_health.jpg';
import dhakaCorporateOfficeImg from '@/src/assets/images/dhaka_corporate_office.jpg';

/**
 * Static institutional & company profile constants for SP Vet Care Limited.
 * Dynamic CMS entities (Hero Sliders, Vaccine Products, News/Knowledge Articles,
 * and Contact Inquiries) are stored in and fetched live from Supabase.
 */

export const IMAGES = {
  poultry: heroPoultryImg,
  dairy: heroDairyImg,
  vetSpecialist: heroVetImg,
  aboutLivestock: aboutLivestockImg,
  nutrition: catNutritionImg,
  healthcare: catHealthcareImg,
  coldChainFridge: coldChainFridgeImg,
  poultryFlockHealth: poultryFlockHealthImg,
  corporateOffice: dhakaCorporateOfficeImg,
};

export const COMPANY_CONTACT = {
  companyName: 'SP Vet Care Limited',
  companyOffice: {
    label: 'Company Office',
    shortArea: 'East Nakhalpara, Tejgaon, Dhaka',
    address: '382/H/3, East Nakhalpara, Tejgaon, Dhaka',
  },
  headOffice: {
    label: 'Head Office',
    shortArea: 'Baridhara Corner Point, Joarsahara',
    address: '80/Ka, Baridhara Corner Point, Joarsahara, Dhaka',
  },
  phones: ['+880 2-8411144', '01720-385178'],
  emails: ['spvetcarelimited17@gmail.com', 'info@spvetbd.com'],
};

export interface HeroSlide {
  id: number;
  image: StaticImageData | string;
  mobileImage?: StaticImageData | string;
  alt: string;
}

export type VaccineCategory = 'live' | 'inactivated';

export interface VaccineProduct {
  id: string;
  slug: string;
  name: string;
  category: VaccineCategory;
  categoryLabel: string;
  dosePack: string;
  targetSpecies: string;
  indications: string;
  composition: string[];
  properties: string;
  administration: string;
  dosage: string;
  storage: string;
  note?: string;
  images?: string[];
  featuredImage?: StaticImageData | string;
  featuredImageAlt?: string;
}

export interface KnowledgeArticle {
  id: string;
  category: string;
  type: string;
  readTime: string;
  title: string;
  summary: string;
  image: StaticImageData | string;
  imageAlt: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  iconName: 'history' | 'pill' | 'truck' | 'handshake';
}

export const COMPANY_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'heritage',
    title: 'Serving Since 2000',
    description:
      'Established as a subsidiary of Speed Care Limited in the mid-2000s and operating as SP Vet Care Limited since 2017.',
    iconName: 'history',
  },
  {
    id: 'vaccines',
    title: 'Specialized Poultry Vaccines',
    description:
      'Live attenuated SPF-egg vaccines and inactivated oil-emulsion formulations protecting commercial poultry flocks.',
    iconName: 'pill',
  },
  {
    id: 'cold-chain',
    title: '+2°C to +8°C Cold Chain',
    description:
      'Purpose-built vaccine refrigeration maintained at an optimal +5°C across our district distribution chain.',
    iconName: 'truck',
  },
  {
    id: 'service',
    title: 'After-Sales Veterinary Care',
    description:
      'Dedicated sales and after-sales technical service supporting veterinarians and breeders across Bangladesh.',
    iconName: 'handshake',
  },
];

export const ABOUT_DATA = {
  eyebrow: 'About Us · Our History',
  headline: 'Since 2000, Serving Customer Needs to Reach Their Goals',
  historyParagraphs: [
    'SP Vet Care Limited was established as a subsidiary of Speed Care Limited in the mid-2000s and has been working in veterinary vaccines ever since. After 2017, it emerged as SP Vet Care Limited, founded by Late Dr. Salimul Haque Siddique.',
    'Our products became increasingly appreciated as the poultry industry expanded rapidly across Bangladesh. The organization grew to industrial scale with research laboratories, dedicated production lines, and a multi-district chain delivering sales and after-sales services to veterinarians and breeders.',
  ],
  vision:
    'We will be one of the most trusted, admired, and successful vaccine companies in Bangladesh. Our core value is to provide the best vaccines for animals with social responsibility, transparency, accountability, and the highest ethical standards.',
  mission:
    'We are committed to enhancing animal health and well-being by providing contemporary and affordable vaccines. SP Vet Care Limited pursues excellence through world-class products, innovative processes, and empowered employees to achieve the highest level of customer satisfaction.',
  qualityPolicy:
    'Commitment to produce and service products with quality and safety in accordance with regulations and laws, continuously developing work systems and personnel to create a high level of customer satisfaction.',
};

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  focus: string;
}

export const BOARD_OF_DIRECTORS: BoardMember[] = [
  {
    id: 'parvin-sultana',
    name: 'Parvin Sultana',
    role: 'Chief Executive Officer (CEO)',
    initials: 'PS',
    focus:
      'Leading corporate strategy, vaccine production expansion, and national animal-health partnerships.',
  },
  {
    id: 'mustafijur-rahman',
    name: 'Mustafijur Rahman',
    role: 'Director',
    initials: 'MR',
    focus:
      'Overseeing operational governance, regulatory compliance, and institutional quality policy.',
  },
  {
    id: 'kamrul-hasan',
    name: 'Kamrul Hasan',
    role: 'Director',
    initials: 'KH',
    focus:
      'Guiding commercial distribution, supply-chain reliability, and breeder network development.',
  },
];

export const CEO_MESSAGE = {
  eyebrow: 'Message of Chief Executive Officer (CEO)',
  author: 'Parvin Sultana',
  role: 'Chief Executive Officer (CEO), SP Vet Care Limited',
  paragraphs: [
    'Bangladesh is an agricultural country, and livestock plays a vital role in developing our agricultural sector. Animal healthcare vaccines of top quality at an affordable price are the prime need of the hour to strengthen the livestock sector.',
    'Analyzing the scale and ever-increasing market demand for veterinary medicines, feed additives (vitamins, minerals, amino acids, and related supplements), biologicals, and implants for livestock and companion animals, it is clearly evident that animal health products hold a bright prospect in Bangladesh.',
    'The promoters of SP Vet Care Limited envisioned exploring these opportunities and investing in this sector to meet the rising local demand for veterinary drugs and nutritional supplements. With this aim in sight, SP Vet Care Limited went into operation as a dedicated enterprise for the production and supply of animal healthcare vaccines.',
    'Today, the company has moved well beyond its initial start-up phase and is now positioned to welcome broader public investment to finance its next stage of growth.',
  ],
};

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'verified' | 'globe' | 'biotech' | 'support' | 'health' | 'inventory';
}

export const WHY_CHOOSE_PILLARS: WhyChooseItem[] = [
  {
    id: 'quality-policy',
    title: 'Regulatory Quality & Safety',
    description:
      'Committed to producing and servicing products with strict quality and safety in compliance with applicable regulations and laws.',
    iconName: 'verified',
  },
  {
    id: 'research-lines',
    title: 'Research Labs & Production Lines',
    description:
      'Industrial-scale operations combining dedicated research laboratories and specialized vaccine production lines.',
    iconName: 'biotech',
  },
  {
    id: 'cold-chain-control',
    title: 'Unbroken Cold Chain (+2°C to +8°C)',
    description:
      'Purpose-built vaccine refrigerators maintain an optimal +5°C from manufacture through final administration.',
    iconName: 'inventory',
  },
  {
    id: 'after-sales',
    title: 'Veterinary After-Sales Service',
    description:
      'Field-oriented sales and after-sales technical guidance supporting veterinarians and poultry breeders nationwide.',
    iconName: 'support',
  },
  {
    id: 'ethical-standards',
    title: 'Transparency & Social Responsibility',
    description:
      'Accountable governance adhering to the highest ethical standards and affordable animal healthcare access.',
    iconName: 'health',
  },
  {
    id: 'district-network',
    title: 'Multi-District Reach',
    description:
      'An established supply network spanning key livestock and poultry districts across Bangladesh.',
    iconName: 'globe',
  },
];

export const COLD_CHAIN_DATA = {
  eyebrow: 'Supply Chain Management · Cold Chain System',
  headline: 'Maintaining Vaccine Potency From Manufacture to Administration',
  intro:
    'The cold chain describes the system of transporting and storing vaccines within the temperature range of +2°C to +8°C from the place of manufacture to the point of administration. The optimal storage temperature for vaccines is +5°C.',
  metrics: [
    {
      label: 'Required Temperature Band',
      value: '+2°C to +8°C',
      detail: 'Maintained continuously from manufacturing plant through farm administration.',
    },
    {
      label: 'Optimal Storage Target',
      value: '+5°C',
      detail: 'Calibrated midpoint preserving live attenuated and inactivated antigen potency.',
    },
    {
      label: 'Storage Equipment Standard',
      value: 'Purpose-Built',
      detail:
        'Dedicated vaccine refrigerators engineered specifically for +2°C to +8°C (never domestic units).',
    },
    {
      label: 'Compliance Protocol',
      value: 'National Guidelines',
      detail: 'Strict adherence to National Vaccine Storage Guidelines and safe storage management.',
    },
  ],
  pillars: [
    {
      title: 'Why Strict Temperature Control Matters',
      body: 'Failure to store and handle vaccines properly can result in reduced vaccine potency, inadequate immune responses, and poor protection against disease across commercial flocks.',
    },
    {
      title: 'National Vaccine Storage Guidelines',
      body: 'To ensure every veterinarian and breeder receives effective, potent vaccines, immunization providers must follow established principles of safe vaccine storage management and adhere to National Vaccine Storage Guidelines.',
    },
    {
      title: 'Purpose-Built Vaccine Refrigeration',
      body: 'Purpose-built vaccine refrigerators are strictly preferred because they are designed and constructed specifically for vaccine storage between +2°C and +8°C. Domestic refrigerators are not suitable for vaccine storage.',
    },
  ],
};

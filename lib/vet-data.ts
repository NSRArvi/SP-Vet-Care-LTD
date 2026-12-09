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
  phones: ['029830440', '01719782623'],
  emails: ['spvetcarelimited17@gmail.com', 'info@spvetbd.com'],
};

export interface HeroSlide {
  id: number;
  tabLabel: string;
  kicker: string;
  title: string;
  desc: string;
  image: StaticImageData | string;
  alt: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    tabLabel: 'Poultry Vaccines',
    kicker: 'Serving Bangladesh Since 2000',
    title: 'Contemporary & Affordable Veterinary Vaccines',
    desc: 'Established in the mid-2000s and operating as SP Vet Care Limited since 2017, delivering trusted live attenuated and inactivated poultry vaccines across Bangladesh.',
    image: heroPoultryImg,
    alt: 'Modern biosecure commercial poultry and layer hen house with automated feeding lines',
  },
  {
    id: 1,
    tabLabel: 'Livestock Health',
    kicker: 'Advancing Agricultural Growth',
    title: 'Quality Animal Healthcare & Livestock Solutions',
    desc: 'Supporting veterinarians, breeders, and commercial farms with reliable biologicals, medicines, and nutritional supplements tailored for local conditions.',
    image: heroDairyImg,
    alt: 'Healthy Holstein dairy cows inside a bright modern ventilated livestock barn',
  },
  {
    id: 2,
    tabLabel: 'Cold Chain (+2°C to +8°C)',
    kicker: 'National Vaccine Storage Standards',
    title: 'Precision Cold Chain Integrity at +5°C Optimal',
    desc: 'Purpose-built vaccine refrigerators and temperature-controlled transport safeguard vaccine potency from manufacture to the point of administration.',
    image: coldChainFridgeImg,
    alt: 'Purpose-built pharmaceutical vaccine refrigerator displaying +5.0°C with sterile veterinary vaccine vials',
  },
  {
    id: 3,
    tabLabel: 'Research & Service',
    kicker: 'Founded by Late Dr. Salimul Haque Siddique',
    title: 'Dedicated Research, Production & Field Support',
    desc: 'Backed by research laboratories, specialized production lines, and district-level sales and after-sales service for breeders and veterinarians.',
    image: aboutLivestockImg,
    alt: 'Veterinary specialist reviewing livestock health and feed quality inside a modern barn',
  },
];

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
    description: 'Established as a subsidiary of Speed Care Limited in the mid-2000s and operating as SP Vet Care Limited since 2017.',
    iconName: 'history',
  },
  {
    id: 'vaccines',
    title: '13 Specialized Vaccines',
    description: 'Live attenuated SPF-egg vaccines and inactivated oil-emulsion formulations protecting commercial poultry flocks.',
    iconName: 'pill',
  },
  {
    id: 'cold-chain',
    title: '+2°C to +8°C Cold Chain',
    description: 'Purpose-built vaccine refrigeration maintained at an optimal +5°C across our district distribution chain.',
    iconName: 'truck',
  },
  {
    id: 'service',
    title: 'After-Sales Veterinary Care',
    description: 'Dedicated sales and after-sales technical service supporting veterinarians and breeders across Bangladesh.',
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
    focus: 'Leading corporate strategy, vaccine production expansion, and national animal-health partnerships.',
  },
  {
    id: 'mustafijur-rahman',
    name: 'Mustafijur Rahman',
    role: 'Director',
    initials: 'MR',
    focus: 'Overseeing operational governance, regulatory compliance, and institutional quality policy.',
  },
  {
    id: 'kamrul-hasan',
    name: 'Kamrul Hasan',
    role: 'Director',
    initials: 'KH',
    focus: 'Guiding commercial distribution, supply-chain reliability, and breeder network development.',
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
  featuredImage?: StaticImageData | string;
  featuredImageAlt?: string;
}

export const VACCINE_PRODUCTS: VaccineProduct[] = [
  {
    id: 'bio-vac-lsh-120',
    slug: 'bio-vac-lsh-120-ndib-1000-dose-1',
    name: 'BIO-VAC LSH-120 (ND+IB) — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose',
    targetSpecies: 'Poultry',
    indications: 'Prophylaxis of Newcastle disease and Infectious Bronchitis.',
    composition: [
      'La Sota strain of NDV: not less than 10⁶.⁵ EID₅₀ per dose',
      'H120 strain of IBV: not less than 10³.⁵ EID₅₀ per dose',
    ],
    properties:
      'Prepared using the attenuated La Sota strain of Newcastle disease virus and the attenuated Massachusetts H120 strain of Infectious Bronchitis virus, cultured on embryonated SPF eggs, freeze-dried and vacuum-sealed. Peak immunity is reached 10–15 days after administration with early protection via viral interference.',
    administration: 'Oculonasal drop (dissolve in appropriate diluent, one drop in eye and nostril) or drinking water route.',
    dosage: 'Administer 1 reconstituted dose per bird according to flock vaccination schedule.',
    storage: 'Store in a purpose-built vaccine refrigerator at +2°C to +8°C (avoid freezing).',
    featuredImage: catHealthcareImg,
    featuredImageAlt: 'Sterile veterinary vaccine glass vials for poultry immunization',
  },
  {
    id: 'bio-vac-la-sota',
    slug: 'bio-vac-la-sota-nd-1000-dose',
    name: 'BIO-VAC LA SOTA (ND) — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose',
    targetSpecies: 'Poultry',
    indications: 'Prophylaxis of Newcastle disease in commercial poultry.',
    composition: ['Attenuated La Sota strain of Newcastle disease virus: not less than 10⁶.⁵ EID₅₀ per dose'],
    properties:
      'Cultured on embryonated SPF eggs, freeze-dried and vacuum-sealed. Within the lentogenic group, La Sota provides stronger antibody response and longer immunity duration than F or B1 strains while maintaining high safety. Immunity establishes 10–15 days post-vaccination.',
    administration: 'Drinking water administration after dissolving vial contents cleanly and rinsing the vial thoroughly.',
    dosage: '1 dose per bird mixed in clean, chlorine-free drinking water sufficient for rapid flock uptake.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    featuredImage: heroPoultryImg,
    featuredImageAlt: 'Commercial layer hen house protected by Newcastle disease vaccination programs',
  },
  {
    id: 'ol-vac-bg',
    slug: 'ol-vac-bg-5001000',
    name: 'OL-Vac B+G — (500+1000)',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: '500 / 1000 Dose',
    targetSpecies: 'Poultry (Breeders)',
    indications: 'Prophylaxis of Newcastle disease, Infectious Bronchitis, and Infectious Bursal disease.',
    composition: [
      'Inactivated Newcastle disease virus: not less than 10⁸.⁵ EID₅₀ per dose',
      'Inactivated Infectious Bronchitis virus (Massachusetts + 2 variant strains): not less than 3×10⁷.⁵ EID₅₀',
      'Inactivated IBD virus: not less than 10⁵.⁵ EID₅₀ per dose',
    ],
    properties:
      'An associated trivalent vaccine manufactured from highly immunogenic antigens of ND, IBD, and IB (Massachusetts plus two variant strains), inactivated and adjuvanted by emulsion in light mineral oil.',
    administration: 'Intramuscular (IM) or subcutaneous (SC) injection.',
    dosage: 'Recommended for vaccination of breeders at approximately 18 weeks of age following prior live priming against ND, IBD (at 6 weeks), and IB.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: catNutritionImg,
    featuredImageAlt: 'Quality-controlled veterinary laboratory formulations and vaccine batches',
  },
  {
    id: 'iba-vac-intermediate',
    slug: 'iba-vac-intermediate-1000-dose',
    name: 'IBA-Vac (Intermediate) — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose',
    targetSpecies: 'Poultry',
    indications: 'Prophylaxis of Infectious Bursal disease (Gumboro).',
    composition: ['Intermediate attenuated Infectious Bursal disease virus: not less than 10³ EID₅₀ per dose'],
    properties:
      'Prepared from an intermediate IBDV strain cultured on embryonated SPF eggs, freeze-dried and vacuum-sealed. Permanently devoid of pathogenic and immunosuppressive activity while inducing reliable active immunity.',
    administration: 'Drinking water route using 10–20 ml per bird depending on age, season, and ambient temperature after brief water withdrawal.',
    dosage: '1 dose per bird uniformly distributed in clean drinking water.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    featuredImage: poultryFlockHealthImg,
    featuredImageAlt: 'Veterinary specialist inspecting healthy poultry flock protected against Gumboro disease',
  },
  {
    id: 'vaiol-vac-fowl-pox',
    slug: 'vaiol-vac-diluent-fowl-pox-1000-dose',
    name: 'Vaiol-Vac + Diluent (Fowl Pox) — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose + Diluent',
    targetSpecies: 'Poultry',
    indications: 'Prophylaxis of Fowl Pox.',
    composition: ['Attenuated Fowl Pox virus cultured on embryonated SPF eggs: not less than 10⁴ EID₅₀ per dose'],
    properties:
      'Freeze-dried, vacuum-sealed Fowl Pox vaccine supplied with diluent. Immunity establishes approximately 10 days after inoculation with partial protection within days. A nodular swelling ("take") at day 6 confirms successful vaccination.',
    administration: 'Wing-web stab using the supplied applicator needle.',
    dosage: 'Reconstitute completely in diluent; pierce the wing cutaneous fold (use single needle for birds under 6 weeks).',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    featuredImage: catHealthcareImg,
    featuredImageAlt: 'Freeze-dried Fowl Pox vaccine vial with sterile diluent for wing-web administration',
  },
  {
    id: 'bio-marek-hvt',
    slug: 'bio-marek-hvt-diluent-mareks-1000-dose',
    name: 'BIO-MAREK HVT + Diluent (Marek’s) — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose + Diluent',
    targetSpecies: 'Poultry (Day-Old Chicks)',
    indications: 'Prophylaxis of Marek’s disease in newly hatched chicks.',
    composition: ['Turkey Herpesvirus (HVT) FC-126 strain: not less than 1500 PFU per dose'],
    properties:
      'Cultured on SPF chick-embryo fibroblasts, stabilized, freeze-dried, and vacuum-sealed for practical field handling. One single early vaccination yields significant immunity by day 15 and complete protection by days 20–25.',
    administration: 'Subcutaneous or intramuscular hatchery inoculation in the first days of life.',
    dosage: '1 reconstituted dose per day-old chick; house chicks in a clean, disinfected environment isolated from older birds for 2–3 weeks.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    featuredImage: heroVetImg,
    featuredImageAlt: 'Hatchery biosecurity and day-old chick immunization monitoring',
  },
  {
    id: 'bio-vac-ndv-610',
    slug: 'bio-vac-ndv-610-1000-dose',
    name: 'Bio-Vac NDV 6/10 — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose',
    targetSpecies: 'Poultry',
    indications: 'Vaccinal prophylaxis of Newcastle disease in chickens with minimal respiratory reaction.',
    composition: ['Newcastle disease virus strain NDV 6/10: not less than 10⁶.⁵ EID₅₀ per dose'],
    properties:
      'Endowed with notably low residual respiratory and intracerebral pathogenic potential compared to common lentogenic strains—well tolerated even via spray application without significant respiratory stress.',
    administration: 'Spray method (distilled water), oculonasal drop (1 drop in eye/nostril), or drinking water route.',
    dosage: '1 dose per bird following standard hatchery or farm respiratory vaccination protocols.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    featuredImage: poultryFlockHealthImg,
    featuredImageAlt: 'Ventilated commercial poultry flock receiving low-reaction respiratory NDV protection',
  },
  {
    id: 'ol-vac-nd-ib',
    slug: 'ol-vac-5001000-nd',
    name: 'OL-Vac (ND+IB) — (500+1000)',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: '500 / 1000 Dose',
    targetSpecies: 'Poultry (Breeders & Layers)',
    indications: 'Prophylaxis of Newcastle disease and Infectious Bronchitis.',
    composition: [
      'Inactivated Newcastle disease virus: not less than 10⁸.⁵ EID₅₀ per dose',
      'Inactivated Infectious Bronchitis virus (Massachusetts + 2 variant strains): not less than 3×10⁷.⁵ EID₅₀',
    ],
    properties:
      'Associated bivalent inactivated vaccine adjuvanted by emulsion in light mineral oil for sustained antibody titers throughout the laying cycle.',
    administration: 'Intramuscular (IM) or subcutaneous (SC) injection.',
    dosage: 'Recommended for breeder hens and layers at approximately 18 weeks of age following live priming against ND and IB.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: coldChainFridgeImg,
    featuredImageAlt: 'Temperature-controlled +5°C refrigerated storage of bivalent inactivated ND+IB vaccine vials',
  },
  {
    id: 'hg-gel-vac-3',
    slug: 'hg-gel-vac-3-5001000-coryza',
    name: 'HG-GEL Vac-3 (Coryza) — 500+1000',
    category: 'inactivated',
    categoryLabel: 'Inactivated Adsorbed Vaccine',
    dosePack: '500 / 1000 Dose',
    targetSpecies: 'Poultry (Breeders & Layers)',
    indications: 'Prophylaxis of Infectious Coryza.',
    composition: [
      'Inactivated Haemophilus paragallinarum serotype A: not less than 3×10⁹ CFU per dose',
      'Inactivated Haemophilus paragallinarum serotype C: not less than 3×10⁹ CFU per dose',
    ],
    properties:
      'Prepared from highly immunogenic Haemophilus paragallinarum serotypes A and C, inactivated and adsorbed onto aluminium hydroxide gel to strengthen and prolong immunity.',
    administration: 'Subcutaneous (SC) injection in the back of the neck.',
    dosage: '0.5 ml per bird: first vaccination at 4–5 weeks of age, followed by a booster dose at 16–18 weeks before start of lay.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: catNutritionImg,
    featuredImageAlt: 'Aluminium-hydroxide adsorbed Infectious Coryza vaccine laboratory batch',
  },
  {
    id: 'set-vac',
    slug: 'set-vac-5001000',
    name: 'Set Vac — (500+1000)',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: '500 / 1000 Dose',
    targetSpecies: 'Poultry (Layer & Breeder Pullets)',
    indications: 'Prophylactic vaccination against Salmonella enteritidis and Salmonella typhimurium infections.',
    composition: [
      'Inactivated culture of Salmonella enteritidis: not less than 10⁹ CFU per dose',
      'Inactivated culture of Salmonella typhimurium: not less than 10⁹ CFU per dose',
    ],
    properties:
      'Prepared using inactivated S. enteritidis and S. typhimurium antigens emulsified in light mineral oil to boost and extend immunogenic protection.',
    administration: 'Subcutaneous (neck) or intramuscular (breast) injection.',
    dosage: '0.5 ml per pullet at 6–8 weeks of age, with a second vaccination administered between 14 and 16 weeks of age.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: heroPoultryImg,
    featuredImageAlt: 'Biosecure commercial layer pullet house protected against Salmonella infections',
  },
  {
    id: 'eds-vac',
    slug: 'eds-vac',
    name: 'EDS-VAC',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: 'Commercial Multi-Dose',
    targetSpecies: 'Poultry (Breeders & Layers)',
    indications: 'Prophylaxis of Egg Drop Syndrome ‘76.',
    composition: ['Inactivated Adenovirus 127: not less than 80 PD₅₀ per dose'],
    properties:
      'Inactivated Adenovirus 127 emulsified with mineral oil, generating high, persistent antibody responses across the first 30 high-risk weeks of laying.',
    administration: 'Subcutaneous (neck) or intramuscular (breast) injection.',
    dosage: '0.5 ml per bird administered at least 3 weeks before the beginning of the laying period.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: catHealthcareImg,
    featuredImageAlt: 'Inactivated mineral-oil emulsion vaccine vials for Egg Drop Syndrome protection',
  },
  {
    id: 'gumb-vac',
    slug: 'gumb-vac',
    name: 'GUMB-VAC',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: 'Commercial Multi-Dose',
    targetSpecies: 'Poultry (Breeder Hens)',
    indications: 'Prophylaxis of Infectious Bursal disease (Gumboro) and maternal antibody transfer.',
    composition: ['Inactivated Infectious Bursal disease virus: not less than 10⁵.⁵ EID₅₀ per dose'],
    properties:
      'Contains highly immunogenic inactivated IBD virus strains adjuvanted by emulsion in light mineral oil.',
    administration: 'Subcutaneous (neck) or intramuscular (breast) injection.',
    dosage: '0.5 ml per breeder hen at approximately 18 weeks of age.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: coldChainFridgeImg,
    featuredImageAlt: 'Precision +2°C to +8°C cold-chain vaccine vials for breeder maternal antibody transfer',
  },
  {
    id: 'myc-vac',
    slug: 'myc-vac',
    name: 'MYC-VAC',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: 'Commercial Multi-Dose',
    targetSpecies: 'Chickens & Turkeys',
    indications: 'Prophylaxis of Mycoplasma gallisepticum infection in breeders and layers.',
    composition: ['Inactivated Mycoplasma gallisepticum: not less than 3×10¹⁰ CFU per dose'],
    properties:
      'Manufactured from highly immunogenic Mycoplasma gallisepticum strains, inactivated and emulsified in light mineral oil to enhance and prolong protective immunity.',
    administration: 'Subcutaneous (back of neck) or intramuscular (breast) injection.',
    dosage: '0.5 ml per bird: first vaccination at 10–12 weeks of age, booster dose 4 weeks before point of lay.',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: 'Allow vaccine to reach room temperature before use. Shake vials well before and during use.',
    featuredImage: heroVetImg,
    featuredImageAlt: 'Veterinary specialist verifying breeder flock Mycoplasma immunization records',
  },
];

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
      detail: 'Dedicated vaccine refrigerators engineered specifically for +2°C to +8°C (never domestic units).',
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

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'cold-chain-guidelines',
    category: 'Supply Chain & Storage',
    type: 'Technical Brief',
    readTime: '3 min read',
    title: 'Safe Vaccine Storage Management: Holding +2°C to +8°C Without Compromise',
    summary:
      'Why purpose-built vaccine refrigerators and +5°C optimal handling protect immunization outcomes at commercial farms.',
    image: coldChainFridgeImg,
    imageAlt: 'Purpose-built pharmaceutical vaccine refrigerator displaying +5.0°C with sterile veterinary vaccine vials',
    keyTakeaways: [
      'Maintain continuous storage and transport strictly within +2°C to +8°C, targeting +5°C optimal.',
      'Use purpose-built vaccine refrigerators rather than domestic units to avoid freezing or thermal drift.',
      'Allow inactivated oil-emulsion vaccines (such as OL-Vac, Set Vac, EDS-VAC) to reach room temperature and shake well before injection.',
    ],
    bodyParagraphs: [
      'The cold chain encompasses every stage of transporting and storing veterinary vaccines between +2°C and +8°C from manufacture to the point of administration. Even brief freezing damages inactivated adjuvanted emulsions, while heat excursions rapidly erode live attenuated SPF-egg viral titers.',
      'Purpose-built vaccine refrigerators are engineered specifically to maintain stable airflow and temperature uniformity between +2°C and +8°C. Domestic refrigerators exhibit wide temperature swings and freezer-plate cold spots, making them unsuitable for vaccine storage.',
      'Following National Vaccine Storage Guidelines ensures full vaccine potency, reliable seroconversion, and dependable herd and flock protection.',
    ],
  },
  {
    id: 'live-and-inactivated-programs',
    category: 'Poultry Immunization',
    type: 'Vaccination Guide',
    readTime: '4 min read',
    title: 'Coordinating Live Priming & Inactivated Boosters in Breeder & Layer Flocks',
    summary:
      'Integrating BIO-VAC live attenuated primers with OL-Vac, HG-GEL Vac-3, and Set Vac boosters for lasting flock immunity.',
    image: heroVetImg,
    imageAlt: 'Veterinary specialist reviewing commercial poultry immunization schedules',
    keyTakeaways: [
      'Early priming with live vaccines (BIO-VAC LSH-120, BIO-VAC LA SOTA, IBA-Vac) builds rapid mucosal immunity.',
      'Pre-lay inactivated oil-emulsion boosters (OL-Vac B+G, EDS-VAC, GUMB-VAC, MYC-VAC) deliver sustained high antibody titers.',
      'Verify Fowl Pox wing-web vaccination success by inspecting for nodular take at day 6 post-inoculation.',
    ],
    bodyParagraphs: [
      'Commercial layer and breeder schedules achieve maximum disease resilience when live attenuated vaccines establish mucosal defense early in rearing, followed by inactivated mineral-oil or aluminium-hydroxide vaccines prior to point of lay.',
      'For example, priming chicks with live Newcastle disease (BIO-VAC LA SOTA or NDV 6/10), Infectious Bronchitis (BIO-VAC LSH-120), and IBD (IBA-Vac) prepares the immune system for an elevated booster response with OL-Vac B+G at approximately 18 weeks of age.',
      'SP Vet Care Limited provides technical after-sales support to veterinarians and farm supervisors to align vaccination timing with local disease pressure.',
    ],
  },
  {
    id: 'farm-biosecurity-hatchery',
    category: 'Animal Health Insights',
    type: 'Biosecurity Protocol',
    readTime: '4 min read',
    title: 'Early Chick Protection: Hatchery Hygiene & First-Week Biosecurity',
    summary:
      'Maximizing BIO-MAREK HVT and early drinking-water vaccine efficacy through clean brooding environments.',
    image: aboutLivestockImg,
    imageAlt: 'Veterinary specialist evaluating farm hygiene and animal health standards',
    keyTakeaways: [
      'Isolate BIO-MAREK HVT vaccinated day-old chicks in disinfected sheds away from older birds during the first 2–3 weeks.',
      'Use clean, chlorine-free water at 10–20 ml per bird when administering drinking-water vaccines like IBA-Vac.',
      'Combine scheduled immunization with rigorous footbath sanitation and visitor control.',
    ],
    bodyParagraphs: [
      'Vaccination outcomes depend directly on early brooding hygiene. For Marek’s disease protection with BIO-MAREK HVT, immunity reaches significant levels at 15 days and completes by days 20–25—making strict separation from older flocks during the first 2–3 weeks essential.',
      'Similarly, drinking-water administration of live attenuated vaccines requires brief controlled water withdrawal and uniform mixing so every bird receives an accurate immunizing dose without residual sanitizer interference.',
      'Our district technical network partners with breeders across Bangladesh to strengthen both immunization delivery and everyday farm biosecurity.',
    ],
  },
];

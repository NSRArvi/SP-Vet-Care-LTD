import type { StaticImageData } from 'next/image';

import heroPoultryImg from '@/src/assets/images/hero_poultry_house_1796726534857.jpg';
import heroDairyImg from '@/src/assets/images/hero_dairy_barn_1796726537042.jpg';
import heroVetImg from '@/src/assets/images/hero_vet_specialist_1796726537132.jpg';
import aboutLivestockImg from '@/src/assets/images/about_livestock_nutrition_1796726536596.jpg';
import catNutritionImg from '@/src/assets/images/cat_animal_nutrition_1796726536559.jpg';
import catHealthcareImg from '@/src/assets/images/cat_vet_healthcare_1796726536477.jpg';

export const IMAGES = {
  poultry: heroPoultryImg,
  dairy: heroDairyImg,
  vetSpecialist: heroVetImg,
  aboutLivestock: aboutLivestockImg,
  nutrition: catNutritionImg,
  healthcare: catHealthcareImg,
};

export interface HeroSlide {
  id: number;
  tabLabel: string;
  kicker: string;
  title: string;
  desc: string;
  image: StaticImageData;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    tabLabel: 'Poultry & Hens',
    kicker: 'Animal Health & Nutrition Solutions',
    title: 'Poultry & Layer Hen Solutions',
    desc: 'Targeted broiler and layer hen health programs supporting flock immunity, biosecurity, and feed conversion across Bangladesh.',
    image: heroPoultryImg,
    alt: 'Modern biosecure commercial poultry and layer hen house with automated feeding lines',
  },
  {
    id: 1,
    tabLabel: 'Dairy & Cows',
    kicker: 'Ruminant Health & Herd Vitality',
    title: 'Dairy & Cattle Care',
    desc: 'Comprehensive cow and livestock health formulations engineered for reproductive vitality, milk yield, and seasonal resilience.',
    image: heroDairyImg,
    alt: 'Healthy Holstein dairy cows inside a bright modern ventilated livestock barn',
  },
  {
    id: 2,
    tabLabel: 'Veterinary Care',
    kicker: 'Quality-Verified Distribution',
    title: 'Science-Led Distribution',
    desc: 'Committed to vetted global sourcing, temperature-monitored storage, and responsive field support across Bangladesh.',
    image: heroVetImg,
    alt: 'Veterinary animal health specialist inspecting commercial poultry biosecurity logs',
  },
  {
    id: 3,
    tabLabel: 'Livestock Nutrition',
    kicker: 'Precision Feed Formulation',
    title: 'Livestock & Feed Nutrition',
    desc: 'Balanced vitamin-mineral premixes, amino acids, and metabolic supplements designed for commercial feed mills and farms.',
    image: aboutLivestockImg,
    alt: 'Veterinary nutritionist examining mineral premix feed samples beside dairy cattle',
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
    id: 'experience',
    title: 'Industry Experience',
    description: "Established corporate presence serving Bangladesh's commercial animal-health sector.",
    iconName: 'history',
  },
  {
    id: 'portfolio',
    title: 'Focused Portfolio',
    description: 'Targeted veterinary healthcare, feed supplements, and nutrition formulations.',
    iconName: 'pill',
  },
  {
    id: 'distribution',
    title: 'Distribution Network',
    description: 'Reliable supply channels reaching farms, integrators, and regional partners.',
    iconName: 'truck',
  },
  {
    id: 'partnerships',
    title: 'Trusted Partnerships',
    description: 'Long-term collaboration with international manufacturers and local professionals.',
    iconName: 'handshake',
  },
];

export interface FormulationSpec {
  name: string;
  target: string;
  format: string;
  purpose: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  group: 'nutrition' | 'healthcare' | 'species';
  description: string;
  image?: StaticImageData;
  imageAlt?: string;
  iconName?: 'flask' | 'shield';
  technicalSummary: string;
  packSizes: string;
  formulations: FormulationSpec[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'animal-nutrition',
    title: 'Animal Nutrition',
    group: 'nutrition',
    description:
      'Precision vitamin-mineral premixes, amino acids, and metabolic support formulations for optimal growth.',
    image: catNutritionImg,
    imageAlt: 'Veterinary vitamin-mineral feed premix powder and balanced pellets in lab glassware',
    technicalSummary:
      'Formulated to bridge micronutrient gaps in commercial broiler, layer, and ruminant rations under South Asian climatic conditions.',
    packSizes: '1 kg / 5 kg / 25 kg multi-wall moisture-barrier bags',
    formulations: [
      {
        name: 'SP-Premix Layer Plus',
        target: 'Commercial Layer Hens',
        format: 'Micro-granulated premix',
        purpose: 'Supports eggshell strength, sustained peak lay, and vitamin stability.',
      },
      {
        name: 'SP-Broiler Grower Blend',
        target: 'Broiler Flocks',
        format: 'Water-dispersible & feed-grade',
        purpose: 'Enhances early skeletal development and feed conversion ratio.',
      },
      {
        name: 'Chelated Trace Mineral Complex',
        target: 'Dairy Cattle & Breeders',
        format: 'Organic chelated powder',
        purpose: 'Improves mineral bioavailability, hoof integrity, and fertility metrics.',
      },
    ],
  },
  {
    id: 'veterinary-healthcare',
    title: 'Veterinary Healthcare',
    group: 'healthcare',
    description:
      'Evidence-based therapeutic formulations and preventive care products sourced for clinical reliability.',
    image: catHealthcareImg,
    imageAlt: 'Sterile veterinary pharmaceutical glass vials and preventive care bottles',
    technicalSummary:
      'Manufactured under GMP-certified protocols with batch-level certificates of analysis and cold-chain warehousing in Dhaka.',
    packSizes: '100 ml / 500 ml / 1 L HDPE bottles & sterile amber vials',
    formulations: [
      {
        name: 'Hepato-Renal Support Solution',
        target: 'Poultry & Livestock',
        format: 'Oral liquid concentrate',
        purpose: 'Aids hepatic recovery and metabolic clearance during stress or post-therapy.',
      },
      {
        name: 'Electrolyte & Heat-Stress Guard',
        target: 'Commercial Flocks & Herds',
        format: 'Soluble powder',
        purpose: 'Restores osmotic balance during peak summer humidity and transport.',
      },
      {
        name: 'Respiratory Comfort Essential',
        target: 'Broilers & Layers',
        format: 'Oral / nebulization liquid',
        purpose: 'Supports upper respiratory tract clearance in high-density housing.',
      },
    ],
  },
  {
    id: 'poultry-solutions',
    title: 'Poultry Solutions',
    group: 'species',
    description:
      'Targeted broiler and layer health programs supporting flock immunity, gut health, and feed conversion.',
    image: heroPoultryImg,
    imageAlt: 'Modern biosecure commercial poultry house with healthy white layer hens',
    technicalSummary:
      'Integrated flock lifecycle protocols covering chick placement, gut maturation, vaccination support, and laying persistence.',
    packSizes: '500 g sachets / 1 L / 5 L commercial farm canisters',
    formulations: [
      {
        name: 'Chick-Start Immunity Booster',
        target: 'Day-Old Chicks (0–14 days)',
        format: 'Water-soluble tonic',
        purpose: 'Accelerates yolk-sac absorption and early gut villi maturation.',
      },
      {
        name: 'Gut-Balance Phytogenic Blend',
        target: 'Broilers & Breeders',
        format: 'Coated feed additive',
        purpose: 'Stabilizes intestinal microflora and reduces wet-litter incidence.',
      },
      {
        name: 'Calcium-D3 Shell Fortifier',
        target: 'Mid-to-Late Cycle Layers',
        format: 'Oral liquid',
        purpose: 'Reduces cracked and soft-shelled eggs in high-output layer flocks.',
      },
    ],
  },
  {
    id: 'livestock-solutions',
    title: 'Livestock Solutions',
    group: 'species',
    description:
      'Dairy and cattle care solutions engineered for reproductive vitality, milk yield, and herd resilience.',
    image: heroDairyImg,
    imageAlt: 'Healthy Holstein dairy cows in a bright ventilated livestock barn',
    technicalSummary:
      'Tailored for Bangladesh dairy cooperatives, commercial fattening farms, and transition-cow management.',
    packSizes: '1 kg tubs / 5 kg / 20 kg herd buckets & oral drenches',
    formulations: [
      {
        name: 'Rumen-Buffer & Yeast Culture',
        target: 'High-Yield Dairy Cows',
        format: 'Top-dress feed powder',
        purpose: 'Maintains optimal rumen pH and maximizes fiber digestibility.',
      },
      {
        name: 'Post-Calving Energy & Calcium Gel',
        target: 'Transition Dairy Cattle',
        format: 'Oral drench / gel',
        purpose: 'Rapidly replenishes blood calcium and supports early lactation energy.',
      },
      {
        name: 'Bovine Growth & Muscle Premix',
        target: 'Beef & Fattening Bulls',
        format: 'Feed-grade premix',
        purpose: 'Supports balanced daily weight gain and efficient protein utilization.',
      },
    ],
  },
  {
    id: 'feed-supplements',
    title: 'Feed Supplements',
    group: 'nutrition',
    iconName: 'flask',
    description:
      'Specialized toxin binders, probiotics, acidifiers, and enzyme blends that safeguard feed quality and nutrient absorption.',
    technicalSummary:
      'Tested against common feed-mill raw material challenges including monsoon moisture and mycotoxin contamination.',
    packSizes: '25 kg craft bags & bulk feed-mill totes',
    formulations: [
      {
        name: 'Broad-Spectrum Mycotoxin Binder',
        target: 'Poultry & Cattle Feed Mills',
        format: 'Synergistic clay + yeast cell wall',
        purpose: 'Adsorbs aflatoxins and polar mycotoxins without binding essential vitamins.',
      },
      {
        name: 'Multi-Enzyme NSP Complex',
        target: 'Corn-Soy & Wheat Rations',
        format: 'Heat-stable granulate',
        purpose: 'Unlocks bound dietary energy and lowers digesta viscosity.',
      },
      {
        name: 'Buffered Organic Acidifier',
        target: 'Drinking Water & Mash Feed',
        format: 'Liquid / powder blend',
        purpose: 'Controls feed pathogen load and lowers gastric pH in young stock.',
      },
    ],
  },
  {
    id: 'biosecurity-hygiene',
    title: 'Biosecurity & Hygiene',
    group: 'healthcare',
    iconName: 'shield',
    description:
      'Farm-grade disinfectants, water sanitizers, and environmental hygiene solutions for disease prevention.',
    technicalSummary:
      'Formulated for terminal shed disinfection, footbath sanitation, and continuous drinking-line biofilm control.',
    packSizes: '1 L / 5 L / 20 L UN-approved chemical jerrycans',
    formulations: [
      {
        name: 'Quad-Aldehyde Terminal Disinfectant',
        target: 'Poultry Houses & Hatcheries',
        format: 'Concentrated liquid',
        purpose: 'Broad-spectrum virucidal, bactericidal, and fungicidal surface sanitation.',
      },
      {
        name: 'Stabilized Hydrogen Peroxide + Silver',
        target: 'Nipple Drinker Water Lines',
        format: 'Water-line sanitizer',
        purpose: 'Eliminates organic biofilm and maintains clean drinking water at farm level.',
      },
      {
        name: 'Litter Dry-Care Mineral Sanitiser',
        target: 'Broiler & Dairy Bedding',
        format: 'Absorbent dry powder',
        purpose: 'Controls ammonia emissions and moisture buildup in high-humidity sheds.',
      },
    ],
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
    id: 'sourcing',
    title: 'Quality-Focused Sourcing',
    description:
      'Every product is selected for consistent formulation, regulatory compliance, and proven field performance.',
    iconName: 'verified',
  },
  {
    id: 'partnerships',
    title: 'Global Partnerships',
    description:
      'Direct collaboration with established international animal-health manufacturers and technical suppliers.',
    iconName: 'globe',
  },
  {
    id: 'expertise',
    title: 'Professional Expertise',
    description:
      'Technical guidance grounded in veterinary science, nutrition protocols, and commercial farm realities.',
    iconName: 'biotech',
  },
  {
    id: 'support',
    title: 'Customer-Focused Support',
    description:
      'Responsive account coordination for distributors, feed mills, veterinarians, and commercial farms.',
    iconName: 'support',
  },
  {
    id: 'commitment',
    title: 'Commitment to Animal Health',
    description:
      'Prioritizing preventive care, responsible stewardship, and healthier outcomes across every species.',
    iconName: 'health',
  },
  {
    id: 'distribution',
    title: 'Reliable Distribution',
    description:
      'Organized inventory management and timely logistics across Bangladesh’s key agricultural regions.',
    iconName: 'inventory',
  },
];

export interface RegionalHub {
  region: string;
  coverage: string;
  dispatchWindow: string;
  focus: string;
}

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    region: 'Dhaka & Gazipur Corridor',
    coverage: 'Central Hub · Tejgaon & Sreepur',
    dispatchWindow: 'Same-day / 24h dispatch',
    focus: 'Commercial layer belts, hatcheries, and major feed mills',
  },
  {
    region: 'Bogura & Rajshahi Belt',
    coverage: 'Northern Distribution · 14 districts',
    dispatchWindow: '24–36h scheduled linehaul',
    focus: 'Intensive broiler clusters and smallholder dairy cooperatives',
  },
  {
    region: 'Chattogram & Cumilla Zone',
    coverage: 'Port & Eastern Corridor · 11 districts',
    dispatchWindow: '24–48h climate-monitored fleet',
    focus: 'Integrated poultry farms and commercial cattle operations',
  },
  {
    region: 'Khulna & Jashore Region',
    coverage: 'Southwestern Hub · 10 districts',
    dispatchWindow: '36–48h regional fulfillment',
    focus: 'Mixed livestock, dairy herds, and regional veterinary dealers',
  },
];

export interface KnowledgeArticle {
  id: string;
  category: string;
  type: string;
  readTime: string;
  title: string;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'farm-biosecurity-poultry',
    category: 'Animal Health Insights',
    type: 'Technical Brief',
    readTime: '4 min read',
    title: 'Strengthening Farm Biosecurity in Commercial Poultry Operations',
    summary:
      'Key sanitation checkpoints, water quality management, and preventive health routines for high-density poultry houses.',
    image: heroVetImg,
    imageAlt: 'Veterinary specialist reviewing commercial poultry biosecurity checklists',
    keyTakeaways: [
      'Enforce strict perimeter footbaths and dedicated shed-level boots with daily disinfectant rotation.',
      'Sanitize nipple drinker lines between batches using stabilized peroxide to eliminate microbial biofilm.',
      'Standardize downtime cleaning: dry sweep, detergent wash, rinse, and terminal broad-spectrum disinfection.',
    ],
    bodyParagraphs: [
      'In high-density commercial poultry zones such as Gazipur and Bogura, pathogen pressure rises rapidly between consecutive flock cycles. Preventive biosecurity remains the highest-return operational discipline for lowering mortality and stabilizing feed conversion ratios.',
      'Effective biosecurity requires separating structural barriers (fencing, vehicle wheel dips, visitor logs) from operational hygiene (water-line sanitation, litter moisture control, and vector management). Water lines in particular often harbor hidden biofilm that neutralizes vaccines and water-soluble supplements if left untreated.',
      'SP Vet Care Limited works with commercial farm managers to standardize batch-turnaround checklists and verify disinfectant dilution protocols suited for local water hardness.',
    ],
  },
  {
    id: 'trace-minerals-dairy',
    category: 'Educational Article',
    type: 'Nutrition Guide',
    readTime: '5 min read',
    title: 'Balancing Trace Minerals & Enzymes for Dairy Herd Productivity',
    summary:
      'How targeted feed supplementation supports metabolic health, feed efficiency, and seasonal stress resilience.',
    image: aboutLivestockImg,
    imageAlt: 'Veterinary nutritionist inspecting dairy cattle feed premix quality',
    keyTakeaways: [
      'Organic chelated zinc, copper, and manganese improve uterine involution and hoof durability.',
      'Pair live yeast cultures with rumen buffers during summer heat stress to prevent sub-acute acidosis.',
      'Consistent premix mixing uniformity ensures every cow receives balanced daily micronutrient intake.',
    ],
    bodyParagraphs: [
      'High-yielding crossbred dairy cattle face acute metabolic demands during the transition window from three weeks pre-calving through early lactation. Variations in roughage quality across Bangladesh seasons can create silent mineral deficiencies that surface weeks later as silent heat or elevated somatic cell counts.',
      'Supplementing rations with bioavailable trace minerals alongside heat-stable exogenous enzymes helps unlock dry-matter digestibility even when forage fiber increases. The result is steadier milk solids and improved body condition scores through peak lactation.',
      'Our nutrition specialists assist dairy cooperatives and feed formulators in calibrating premix inclusion rates based on local silage, straw, and concentrate availability.',
    ],
  },
  {
    id: 'supply-chain-integrity',
    category: 'Industry Updates',
    type: 'Distribution',
    readTime: '3 min read',
    title: 'Maintaining Quality & Storage Integrity Across Veterinary Supply Chains',
    summary:
      'Best practices in warehouse handling, batch traceability, and timely regional delivery across Bangladesh.',
    image: catHealthcareImg,
    imageAlt: 'Sterile veterinary pharmaceutical bottles and vials in controlled storage',
    keyTakeaways: [
      'Monitor ambient warehouse temperature and relative humidity continuously to protect vitamin potency.',
      'Maintain strict FEFO (First-Expired, First-Out) lot tracking from Dhaka port clearance to regional dealers.',
      'Use sealed moisture-barrier secondary packaging during monsoon transit to prevent premix caking.',
    ],
    bodyParagraphs: [
      'Even the most scientifically validated formulation loses efficacy if exposed to excessive heat, humidity, or erratic handling between port arrival and farm gate. Veterinary biologicals, enzymes, and fat-soluble vitamins require disciplined warehousing from day one.',
      'At our Dhaka distribution center, incoming shipments undergo lot verification, shelf-life logging, and segregated storage based on temperature sensitivity. Dispatch manifests tie every carton to its manufacturer batch number for full downstream traceability.',
      'By coordinating scheduled regional linehauls to major agricultural hubs, SP Vet Care Limited helps feed mills and veterinary practitioners maintain lean, fresh inventory year-round.',
    ],
  },
];

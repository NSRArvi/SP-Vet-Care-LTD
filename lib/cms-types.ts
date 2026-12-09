export interface DbHeroSlider {
  id: number;
  tab_label: string;
  kicker: string;
  title: string;
  description: string;
  image_url: string;
  image_alt: string;
  cta_label: string;
  cta_href: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DbVaccineProduct {
  id: number;
  slug: string;
  name: string;
  category: 'live' | 'inactivated';
  category_label: string;
  dose_pack: string;
  target_species: string;
  indications: string;
  composition: string[];
  properties: string;
  administration: string;
  dosage: string;
  storage: string;
  note: string | null;
  image_url: string;
  image_alt: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DbKnowledgeArticle {
  id: number;
  slug: string;
  category: string;
  article_type: string;
  read_time: string;
  title: string;
  summary: string;
  image_url: string;
  image_alt: string;
  key_takeaways: string[];
  body_paragraphs: string[];
  sort_order: number;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface DbContactInquiry {
  id: number;
  reference_id: string;
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  category: string;
  details: string;
  status: 'new' | 'in_review' | 'resolved';
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

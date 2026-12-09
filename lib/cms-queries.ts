import { createClient as createSupabaseJsClient } from '@supabase/supabase-js';
import {
  HERO_SLIDES,
  KNOWLEDGE_ARTICLES,
  VACCINE_PRODUCTS,
  type HeroSlide,
  type KnowledgeArticle,
  type VaccineProduct,
} from './vet-data';
import type { DbHeroSlider, DbKnowledgeArticle, DbVaccineProduct } from './cms-types';

function createPublicReadClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createSupabaseJsClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getPublicHeroSliders(): Promise<HeroSlide[]> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return HERO_SLIDES;

    const { data, error } = await supabase
      .from('hero_sliders')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });

    if (error || !data || data.length === 0) {
      return HERO_SLIDES;
    }

    return (data as DbHeroSlider[]).map((row) => ({
      id: row.id,
      tabLabel: row.tab_label,
      kicker: row.kicker,
      title: row.title,
      desc: row.description,
      image: row.image_url,
      alt: row.image_alt || row.title,
      ctaLabel: row.cta_label || 'Explore Our Products',
      ctaHref: row.cta_href || '/products',
    }));
  } catch {
    return HERO_SLIDES;
  }
}

export async function getPublicVaccineProducts(): Promise<VaccineProduct[]> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return VACCINE_PRODUCTS;

    const { data, error } = await supabase
      .from('vaccine_products')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });

    if (error || !data || data.length === 0) {
      return VACCINE_PRODUCTS;
    }

    return (data as DbVaccineProduct[]).map((row) => ({
      id: String(row.id),
      slug: row.slug,
      name: row.name,
      category: row.category,
      categoryLabel: row.category_label,
      dosePack: row.dose_pack,
      targetSpecies: row.target_species,
      indications: row.indications,
      composition: Array.isArray(row.composition) ? row.composition : [],
      properties: row.properties,
      administration: row.administration,
      dosage: row.dosage,
      storage: row.storage,
      note: row.note ?? undefined,
      featuredImage: row.image_url,
      featuredImageAlt: row.image_alt || row.name,
    }));
  } catch {
    return VACCINE_PRODUCTS;
  }
}

export async function getPublicKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return KNOWLEDGE_ARTICLES;

    const { data, error } = await supabase
      .from('knowledge_articles')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return KNOWLEDGE_ARTICLES;
    }

    return (data as DbKnowledgeArticle[]).map((row) => ({
      id: String(row.id),
      category: row.category,
      type: row.article_type,
      readTime: row.read_time,
      title: row.title,
      summary: row.summary,
      image: row.image_url,
      imageAlt: row.image_alt || row.title,
      keyTakeaways: Array.isArray(row.key_takeaways) ? row.key_takeaways : [],
      bodyParagraphs: Array.isArray(row.body_paragraphs) ? row.body_paragraphs : [],
    }));
  } catch {
    return KNOWLEDGE_ARTICLES;
  }
}

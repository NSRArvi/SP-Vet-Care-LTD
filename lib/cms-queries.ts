import { createClient as createSupabaseJsClient } from '@supabase/supabase-js';
import type { HeroSlide, KnowledgeArticle, VaccineProduct } from './vet-data';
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

function mapDbProductToVaccineProduct(row: DbVaccineProduct): VaccineProduct {
  const gallery =
    Array.isArray(row.images) && row.images.filter(Boolean).length > 0
      ? row.images.filter(Boolean).slice(0, 3)
      : row.image_url
        ? [row.image_url]
        : [];

  return {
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
    images: gallery,
    featuredImage: gallery[0] || row.image_url,
    featuredImageAlt: row.image_alt || row.name,
  };
}

export async function getPublicHeroSliders(): Promise<HeroSlide[]> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('hero_sliders')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });

    if (error || !data) {
      return [];
    }

    return (data as DbHeroSlider[]).map((row, idx) => ({
      id: row.id,
      image: row.image_url,
      mobileImage: row.mobile_image_url || undefined,
      alt: row.image_alt || `SP Vet Care Limited Slide ${idx + 1}`,
    }));
  } catch {
    return [];
  }
}

export async function getPublicVaccineProducts(): Promise<VaccineProduct[]> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('vaccine_products')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });

    if (error || !data) {
      return [];
    }

    return (data as DbVaccineProduct[]).map(mapDbProductToVaccineProduct);
  } catch {
    return [];
  }
}

export async function getPublicVaccineProductBySlug(slug: string): Promise<{
  product: VaccineProduct | null;
  relatedProducts: VaccineProduct[];
}> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return { product: null, relatedProducts: [] };

    const { data: row, error } = await supabase
      .from('vaccine_products')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .maybeSingle();

    if (error || !row) {
      return { product: null, relatedProducts: [] };
    }

    const product = mapDbProductToVaccineProduct(row as DbVaccineProduct);

    const { data: othersData } = await supabase
      .from('vaccine_products')
      .select('*')
      .eq('is_active', true)
      .neq('slug', slug)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true });

    const allOthers = ((othersData as DbVaccineProduct[]) ?? []).map(mapDbProductToVaccineProduct);

    // Prioritize same category (e.g., Live Attenuated with Live Attenuated), then fill up to 4
    const sameCategory = allOthers.filter((p) => p.category === product.category);
    const otherCategory = allOthers.filter((p) => p.category !== product.category);
    const relatedProducts = [...sameCategory, ...otherCategory].slice(0, 4);

    return { product, relatedProducts };
  } catch {
    return { product: null, relatedProducts: [] };
  }
}

export async function getPublicKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  try {
    const supabase = createPublicReadClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('knowledge_articles')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false });

    if (error || !data) {
      return [];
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
    return [];
  }
}

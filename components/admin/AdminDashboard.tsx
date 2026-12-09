'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  Package,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldPlus,
  Trash2,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type {
  DbContactInquiry,
  DbHeroSlider,
  DbKnowledgeArticle,
  DbVaccineProduct,
} from '@/lib/cms-types';
import ImageUploader from './ImageUploader';

type AdminTab = 'sliders' | 'products' | 'articles' | 'inquiries';

interface AdminDashboardProps {
  adminEmail: string;
  initialSliders: DbHeroSlider[];
  initialProducts: DbVaccineProduct[];
  initialArticles: DbKnowledgeArticle[];
  initialInquiries: DbContactInquiry[];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

export default function AdminDashboard({
  adminEmail,
  initialSliders,
  initialProducts,
  initialArticles,
  initialInquiries,
}: AdminDashboardProps) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [activeTab, setActiveTab] = useState<AdminTab>('sliders');
  const [sliders, setSliders] = useState<DbHeroSlider[]>(initialSliders);
  const [products, setProducts] = useState<DbVaccineProduct[]>(initialProducts);
  const [articles, setArticles] = useState<DbKnowledgeArticle[]>(initialArticles);
  const [inquiries, setInquiries] = useState<DbContactInquiry[]>(initialInquiries);

  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // Filters
  const [productSearch, setProductSearch] = useState('');
  const [articleSearch, setArticleSearch] = useState('');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'new' | 'in_review' | 'resolved'>(
    'all'
  );
  const [inquirySearch, setInquirySearch] = useState('');

  // Slider Modal State
  const [sliderModalOpen, setSliderModalOpen] = useState(false);
  const [editingSliderId, setEditingSliderId] = useState<number | null>(null);
  const [sliderForm, setSliderForm] = useState({
    tab_label: '',
    kicker: '',
    title: '',
    description: '',
    image_url: '',
    image_alt: '',
    cta_label: 'Explore Our Products',
    cta_href: '/products',
    sort_order: 1,
    is_active: true,
  });
  const [savingSlider, setSavingSlider] = useState(false);

  // Product Modal State
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    slug: '',
    category: 'live' as 'live' | 'inactivated',
    category_label: 'Live Attenuated Vaccine',
    dose_pack: '1000 Dose',
    target_species: 'Poultry',
    indications: '',
    composition_text: '',
    properties: '',
    administration: '',
    dosage: '',
    storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
    note: '',
    image_url: '',
    image_alt: '',
    sort_order: 1,
    is_active: true,
  });
  const [savingProduct, setSavingProduct] = useState(false);

  // Article Modal State
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<number | null>(null);
  const [articleForm, setArticleForm] = useState({
    title: '',
    slug: '',
    category: 'Animal Health Insights',
    article_type: 'News & Update',
    read_time: '3 min read',
    summary: '',
    key_takeaways_text: '',
    body_paragraphs_text: '',
    image_url: '',
    image_alt: '',
    sort_order: 1,
    is_published: true,
  });
  const [savingArticle, setSavingArticle] = useState(false);

  // Inquiry notes draft map
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});
  const [savingInquiryId, setSavingInquiryId] = useState<number | null>(null);

  const showNotice = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const refreshAll = async () => {
    setRefreshing(true);
    try {
      const [sRes, pRes, aRes, iRes] = await Promise.all([
        supabase
          .from('hero_sliders')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('id', { ascending: true }),
        supabase
          .from('vaccine_products')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('id', { ascending: true }),
        supabase
          .from('knowledge_articles')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('published_at', { ascending: false }),
        supabase
          .from('contact_inquiries')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (sRes.data) setSliders(sRes.data as DbHeroSlider[]);
      if (pRes.data) setProducts(pRes.data as DbVaccineProduct[]);
      if (aRes.data) setArticles(aRes.data as DbKnowledgeArticle[]);
      if (iRes.data) setInquiries(iRes.data as DbContactInquiry[]);
    } finally {
      setRefreshing(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  // ---------------- SLIDERS CRUD ----------------
  const openCreateSlider = () => {
    setEditingSliderId(null);
    setSliderForm({
      tab_label: '',
      kicker: '',
      title: '',
      description: '',
      image_url: '',
      image_alt: '',
      cta_label: 'Explore Our Products',
      cta_href: '/products',
      sort_order: sliders.length + 1,
      is_active: true,
    });
    setSliderModalOpen(true);
  };

  const openEditSlider = (slider: DbHeroSlider) => {
    setEditingSliderId(slider.id);
    setSliderForm({
      tab_label: slider.tab_label,
      kicker: slider.kicker,
      title: slider.title,
      description: slider.description,
      image_url: slider.image_url,
      image_alt: slider.image_alt,
      cta_label: slider.cta_label,
      cta_href: slider.cta_href,
      sort_order: slider.sort_order,
      is_active: slider.is_active,
    });
    setSliderModalOpen(true);
  };

  const handleSaveSlider = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sliderForm.image_url.trim()) {
      showNotice('error', 'Please upload a slider image to the Supabase bucket first.');
      return;
    }
    setSavingSlider(true);
    try {
      const payload = {
        tab_label: sliderForm.tab_label.trim(),
        kicker: sliderForm.kicker.trim(),
        title: sliderForm.title.trim(),
        description: sliderForm.description.trim(),
        image_url: sliderForm.image_url.trim(),
        image_alt: sliderForm.image_alt.trim() || sliderForm.title.trim(),
        cta_label: sliderForm.cta_label.trim() || 'Explore Our Products',
        cta_href: sliderForm.cta_href.trim() || '/products',
        sort_order: Number(sliderForm.sort_order) || 0,
        is_active: sliderForm.is_active,
      };

      if (editingSliderId) {
        const { error } = await supabase
          .from('hero_sliders')
          .update(payload)
          .eq('id', editingSliderId);
        if (error) throw error;
        showNotice('success', 'Hero slider updated.');
      } else {
        const { error } = await supabase.from('hero_sliders').insert(payload);
        if (error) throw error;
        showNotice('success', 'New hero slider created.');
      }

      setSliderModalOpen(false);
      await refreshAll();
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to save slider.');
    } finally {
      setSavingSlider(false);
    }
  };

  const handleToggleSliderActive = async (slider: DbHeroSlider) => {
    const { error } = await supabase
      .from('hero_sliders')
      .update({ is_active: !slider.is_active })
      .eq('id', slider.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice('success', `Slider "${slider.tab_label}" ${!slider.is_active ? 'activated' : 'hidden'}.`);
    await refreshAll();
  };

  const handleDeleteSlider = async (slider: DbHeroSlider) => {
    if (!window.confirm(`Delete slider "${slider.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('hero_sliders').delete().eq('id', slider.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice('success', 'Hero slider deleted.');
    await refreshAll();
  };

  // ---------------- PRODUCTS CRUD ----------------
  const openCreateProduct = () => {
    setEditingProductId(null);
    setProductForm({
      name: '',
      slug: '',
      category: 'live',
      category_label: 'Live Attenuated Vaccine',
      dose_pack: '1000 Dose',
      target_species: 'Poultry',
      indications: '',
      composition_text: '',
      properties: '',
      administration: '',
      dosage: '',
      storage: 'Store in a refrigerator at +2°C to +8°C (avoid freezing).',
      note: '',
      image_url: '',
      image_alt: '',
      sort_order: products.length + 1,
      is_active: true,
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (product: DbVaccineProduct) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      slug: product.slug,
      category: product.category,
      category_label: product.category_label,
      dose_pack: product.dose_pack,
      target_species: product.target_species,
      indications: product.indications,
      composition_text: (product.composition || []).join('\n'),
      properties: product.properties,
      administration: product.administration,
      dosage: product.dosage,
      storage: product.storage,
      note: product.note || '',
      image_url: product.image_url,
      image_alt: product.image_alt,
      sort_order: product.sort_order,
      is_active: product.is_active,
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.image_url.trim()) {
      showNotice('error', 'Please upload a product image to the Supabase bucket first.');
      return;
    }
    setSavingProduct(true);
    try {
      const generatedSlug =
        productForm.slug.trim() || `${slugify(productForm.name)}-${Date.now().toString().slice(-4)}`;
      const compositionLines = productForm.composition_text
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      const payload = {
        name: productForm.name.trim(),
        slug: generatedSlug,
        category: productForm.category,
        category_label: productForm.category_label.trim(),
        dose_pack: productForm.dose_pack.trim(),
        target_species: productForm.target_species.trim(),
        indications: productForm.indications.trim(),
        composition: compositionLines,
        properties: productForm.properties.trim(),
        administration: productForm.administration.trim(),
        dosage: productForm.dosage.trim(),
        storage: productForm.storage.trim(),
        note: productForm.note.trim() || null,
        image_url: productForm.image_url.trim(),
        image_alt: productForm.image_alt.trim() || productForm.name.trim(),
        sort_order: Number(productForm.sort_order) || 0,
        is_active: productForm.is_active,
      };

      if (editingProductId) {
        const { error } = await supabase
          .from('vaccine_products')
          .update(payload)
          .eq('id', editingProductId);
        if (error) throw error;
        showNotice('success', 'Vaccine product updated.');
      } else {
        const { error } = await supabase.from('vaccine_products').insert(payload);
        if (error) throw error;
        showNotice('success', 'New vaccine product added.');
      }

      setProductModalOpen(false);
      await refreshAll();
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to save product.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleToggleProductActive = async (product: DbVaccineProduct) => {
    const { error } = await supabase
      .from('vaccine_products')
      .update({ is_active: !product.is_active })
      .eq('id', product.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice('success', `Product "${product.name}" ${!product.is_active ? 'published' : 'hidden'}.`);
    await refreshAll();
  };

  const handleDeleteProduct = async (product: DbVaccineProduct) => {
    if (!window.confirm(`Delete product "${product.name}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('vaccine_products').delete().eq('id', product.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice('success', 'Vaccine product deleted.');
    await refreshAll();
  };

  // ---------------- ARTICLES / NEWS / BLOGS CRUD ----------------
  const openCreateArticle = () => {
    setEditingArticleId(null);
    setArticleForm({
      title: '',
      slug: '',
      category: 'Company News & Updates',
      article_type: 'News & Update',
      read_time: '3 min read',
      summary: '',
      key_takeaways_text: '',
      body_paragraphs_text: '',
      image_url: '',
      image_alt: '',
      sort_order: articles.length + 1,
      is_published: true,
    });
    setArticleModalOpen(true);
  };

  const openEditArticle = (article: DbKnowledgeArticle) => {
    setEditingArticleId(article.id);
    setArticleForm({
      title: article.title,
      slug: article.slug,
      category: article.category,
      article_type: article.article_type,
      read_time: article.read_time,
      summary: article.summary,
      key_takeaways_text: (article.key_takeaways || []).join('\n'),
      body_paragraphs_text: (article.body_paragraphs || []).join('\n\n'),
      image_url: article.image_url,
      image_alt: article.image_alt,
      sort_order: article.sort_order,
      is_published: article.is_published,
    });
    setArticleModalOpen(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleForm.image_url.trim()) {
      showNotice('error', 'Please upload an article image to the Supabase bucket first.');
      return;
    }
    setSavingArticle(true);
    try {
      const generatedSlug =
        articleForm.slug.trim() || `${slugify(articleForm.title)}-${Date.now().toString().slice(-4)}`;
      const keyTakeaways = articleForm.key_takeaways_text
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const bodyParagraphs = articleForm.body_paragraphs_text
        .split(/\n\s*\n|\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      const payload = {
        title: articleForm.title.trim(),
        slug: generatedSlug,
        category: articleForm.category.trim(),
        article_type: articleForm.article_type.trim(),
        read_time: articleForm.read_time.trim() || '3 min read',
        summary: articleForm.summary.trim(),
        key_takeaways: keyTakeaways,
        body_paragraphs: bodyParagraphs,
        image_url: articleForm.image_url.trim(),
        image_alt: articleForm.image_alt.trim() || articleForm.title.trim(),
        sort_order: Number(articleForm.sort_order) || 0,
        is_published: articleForm.is_published,
      };

      if (editingArticleId) {
        const { error } = await supabase
          .from('knowledge_articles')
          .update(payload)
          .eq('id', editingArticleId);
        if (error) throw error;
        showNotice('success', 'Article updated.');
      } else {
        const { error } = await supabase.from('knowledge_articles').insert(payload);
        if (error) throw error;
        showNotice('success', 'New article published.');
      }

      setArticleModalOpen(false);
      await refreshAll();
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to save article.');
    } finally {
      setSavingArticle(false);
    }
  };

  const handleToggleArticlePublished = async (article: DbKnowledgeArticle) => {
    const { error } = await supabase
      .from('knowledge_articles')
      .update({ is_published: !article.is_published })
      .eq('id', article.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice(
      'success',
      `Article "${article.title}" ${!article.is_published ? 'published' : 'set to draft'}.`
    );
    await refreshAll();
  };

  const handleDeleteArticle = async (article: DbKnowledgeArticle) => {
    if (!window.confirm(`Delete article "${article.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('knowledge_articles').delete().eq('id', article.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice('success', 'Article deleted.');
    await refreshAll();
  };

  // ---------------- INQUIRIES MANAGEMENT ----------------
  const handleUpdateInquiry = async (
    inquiry: DbContactInquiry,
    nextStatus: DbContactInquiry['status'],
    nextNotes?: string
  ) => {
    setSavingInquiryId(inquiry.id);
    try {
      const notesToSave = nextNotes !== undefined ? nextNotes : inquiry.admin_notes;
      const { error } = await supabase
        .from('contact_inquiries')
        .update({
          status: nextStatus,
          admin_notes: notesToSave,
        })
        .eq('id', inquiry.id);

      if (error) throw error;
      showNotice('success', `Inquiry ${inquiry.reference_id} updated.`);
      await refreshAll();
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to update inquiry.');
    } finally {
      setSavingInquiryId(null);
    }
  };

  const handleDeleteInquiry = async (inquiry: DbContactInquiry) => {
    if (!window.confirm(`Delete inquiry ${inquiry.reference_id} from ${inquiry.full_name}?`)) {
      return;
    }
    const { error } = await supabase.from('contact_inquiries').delete().eq('id', inquiry.id);
    if (error) {
      showNotice('error', error.message);
      return;
    }
    showNotice('success', 'Inquiry deleted.');
    await refreshAll();
  };

  // Filtered views
  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.category_label, p.indications, p.target_species].join(' ').toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const filteredArticles = useMemo(() => {
    const q = articleSearch.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((a) =>
      [a.title, a.category, a.article_type, a.summary].join(' ').toLowerCase().includes(q)
    );
  }, [articles, articleSearch]);

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      if (inquiryFilter !== 'all' && inq.status !== inquiryFilter) return false;
      const q = inquirySearch.trim().toLowerCase();
      if (!q) return true;
      return [
        inq.reference_id,
        inq.full_name,
        inq.organization,
        inq.email,
        inq.phone,
        inq.category,
        inq.details,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [inquiries, inquiryFilter, inquirySearch]);

  const newInquiriesCount = useMemo(
    () => inquiries.filter((i) => i.status === 'new').length,
    [inquiries]
  );

  return (
    <div className="min-h-dvh bg-[#F4F8FC] text-[#172B45] flex flex-col">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#073B75] text-white border-b border-white/15 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <ShieldPlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-[var(--font-display)] text-[17px] font-bold tracking-tight truncate">
                SP Vet Care Admin Portal
              </span>
              <span className="text-[12px] text-white/75 truncate">{adminEmail}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={refreshAll}
              disabled={refreshing}
              title="Refresh data from Supabase"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-[13px] font-semibold transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-[13px] font-semibold transition-colors"
            >
              <span className="hidden sm:inline">Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#073B75] hover:bg-[#EAF5FF] text-[13px] font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{signingOut ? 'Signing Out...' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl w-full mx-auto px-5 md:px-8 py-8 flex flex-col gap-7 flex-1">
        {/* Toast Banner */}
        {toast && (
          <div
            role="status"
            className={`px-4 py-3 rounded-2xl border text-[14px] font-semibold flex items-center justify-between gap-3 shadow-xs ${
              toast.type === 'success'
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="p-1 rounded-lg hover:bg-black/5"
              aria-label="Dismiss message"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Quick Overview Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('sliders')}
            className={`text-left rounded-2xl border p-5 transition-all ${
              activeTab === 'sliders'
                ? 'bg-white border-[#1266B3] ring-2 ring-[#1266B3]/15 shadow-xs'
                : 'bg-white border-[#E2EAF2] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#475569]">Hero Sliders</span>
              <Images className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-[var(--font-display)] text-[26px] font-bold text-[#073B75] tabular-nums">
              {sliders.length}
            </p>
            <p className="text-[12px] text-[#64748B]">
              {sliders.filter((s) => s.is_active).length} active on homepage
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`text-left rounded-2xl border p-5 transition-all ${
              activeTab === 'products'
                ? 'bg-white border-[#1266B3] ring-2 ring-[#1266B3]/15 shadow-xs'
                : 'bg-white border-[#E2EAF2] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#475569]">Vaccine Products</span>
              <Package className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-[var(--font-display)] text-[26px] font-bold text-[#073B75] tabular-nums">
              {products.length}
            </p>
            <p className="text-[12px] text-[#64748B]">
              {products.filter((p) => p.is_active).length} published in catalog
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('articles')}
            className={`text-left rounded-2xl border p-5 transition-all ${
              activeTab === 'articles'
                ? 'bg-white border-[#1266B3] ring-2 ring-[#1266B3]/15 shadow-xs'
                : 'bg-white border-[#E2EAF2] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#475569]">
                News, Blogs &amp; Briefs
              </span>
              <FileText className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-[var(--font-display)] text-[26px] font-bold text-[#073B75] tabular-nums">
              {articles.length}
            </p>
            <p className="text-[12px] text-[#64748B]">
              {articles.filter((a) => a.is_published).length} live in Knowledge Center
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`text-left rounded-2xl border p-5 transition-all ${
              activeTab === 'inquiries'
                ? 'bg-white border-[#1266B3] ring-2 ring-[#1266B3]/15 shadow-xs'
                : 'bg-white border-[#E2EAF2] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#475569]">Contact Inquiries</span>
              <Inbox className="w-4 h-4 text-[#1266B3]" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="font-[var(--font-display)] text-[26px] font-bold text-[#073B75] tabular-nums">
                {inquiries.length}
              </p>
              {newInquiriesCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#1266B3] text-white text-[11px] font-semibold tabular-nums">
                  {newInquiriesCount} new
                </span>
              )}
            </div>
            <p className="text-[12px] text-[#64748B]">Public contact form submissions</p>
          </button>
        </div>

        {/* Navigation Pill Bar */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-full border border-[#E2EAF2] self-start">
          {(
            [
              { id: 'sliders', label: 'Hero Sliders', icon: Images },
              { id: 'products', label: 'Vaccine Products', icon: Package },
              { id: 'articles', label: 'News / Blogs / Knowledge', icon: FileText },
              {
                id: 'inquiries',
                label: `Contact Inquiries${newInquiriesCount ? ` (${newInquiriesCount})` : ''}`,
                icon: Inbox,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all ${
                  selected
                    ? 'bg-[#073B75] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#172B45] hover:bg-[#F4F8FC]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ================= TAB 1: SLIDERS ================= */}
        {activeTab === 'sliders' && (
          <section className="bg-white rounded-3xl border border-[#E2EAF2] p-6 md:p-8 flex flex-col gap-6 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-[var(--font-display)] text-[22px] font-bold text-[#172B45]">
                  Homepage Hero Sliders
                </h2>
                <p className="text-[14px] text-[#475569]">
                  Create, reorder, edit, or hide hero carousel slides displayed at the top of the homepage.
                </p>
              </div>
              <button
                type="button"
                onClick={openCreateSlider}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add New Slide</span>
              </button>
            </div>

            {sliders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] p-10 text-center text-[#64748B]">
                No hero sliders yet. Click &ldquo;Add New Slide&rdquo; to create one.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {sliders.map((slider) => (
                  <article
                    key={slider.id}
                    className="rounded-2xl border border-[#E2EAF2] overflow-hidden flex flex-col justify-between bg-[#F4F8FC]/50"
                  >
                    <div>
                      <div className="relative aspect-[16/8] bg-[#073B75]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={slider.image_url}
                          alt={slider.image_alt || slider.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/80 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#061C35]/80 backdrop-blur-md text-white text-[11px] font-semibold tabular-nums">
                            #{slider.sort_order} · {slider.tab_label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleSliderActive(slider)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                              slider.is_active
                                ? 'bg-[#ECFDF5] text-[#065F46]'
                                : 'bg-white/90 text-[#64748B]'
                            }`}
                          >
                            {slider.is_active ? 'Active' : 'Hidden'}
                          </button>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-2">
                        <span className="text-[12px] font-semibold text-[#1266B3]">
                          {slider.kicker}
                        </span>
                        <h3 className="font-[var(--font-display)] text-[18px] font-bold text-[#172B45]">
                          {slider.title}
                        </h3>
                        <p className="text-[13px] leading-[1.55] text-[#475569] line-clamp-2">
                          {slider.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-white border-t border-[#E2EAF2] flex items-center justify-between gap-3">
                      <span className="text-[12px] text-[#64748B] truncate">
                        CTA: {slider.cta_label} → {slider.cta_href}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditSlider(slider)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#CBD5E1] bg-white hover:bg-[#EAF5FF] hover:border-[#1266B3] text-[12px] font-semibold text-[#172B45] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSlider(slider)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[12px] font-semibold text-[#991B1B] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= TAB 2: PRODUCTS ================= */}
        {activeTab === 'products' && (
          <section className="bg-white rounded-3xl border border-[#E2EAF2] p-6 md:p-8 flex flex-col gap-6 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-[var(--font-display)] text-[22px] font-bold text-[#172B45]">
                  Veterinary Vaccine Products ({products.length})
                </h2>
                <p className="text-[14px] text-[#475569]">
                  Manage live attenuated and inactivated vaccines shown on the Homepage, Products catalog, and Contact dropdown.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search vaccines..."
                    className="w-full pl-9 pr-4 py-2 rounded-full bg-[#F4F8FC] border border-[#CBD5E1] text-[13px] focus:bg-white focus:border-[#1266B3] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={openCreateProduct}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors shrink-0"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Vaccine</span>
                </button>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] p-10 text-center text-[#64748B]">
                No matching vaccine products found.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-[#E2EAF2] overflow-hidden flex flex-col justify-between bg-white"
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-[#F4F8FC] border-b border-[#E2EAF2]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image_url}
                          alt={product.image_alt || product.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#061C35]/80 backdrop-blur-md text-white text-[11px] font-semibold">
                            {product.category_label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleProductActive(product)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                              product.is_active
                                ? 'bg-[#ECFDF5] text-[#065F46]'
                                : 'bg-white/90 text-[#64748B]'
                            }`}
                          >
                            {product.is_active ? 'Published' : 'Hidden'}
                          </button>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-1.5 text-[12px] text-[#475569]">
                          <span className="font-semibold text-[#1266B3]">{product.dose_pack}</span>
                          <span>·</span>
                          <span>{product.target_species}</span>
                        </div>
                        <h3 className="font-[var(--font-display)] text-[17px] font-bold text-[#172B45]">
                          {product.name}
                        </h3>
                        <p className="text-[13px] text-[#475569] line-clamp-2">
                          {product.indications}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-[#F4F8FC] border-t border-[#E2EAF2] flex items-center justify-between gap-2">
                      <span className="text-[12px] text-[#64748B] tabular-nums">
                        Order #{product.sort_order}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProduct(product)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#CBD5E1] bg-white hover:bg-[#EAF5FF] hover:border-[#1266B3] text-[12px] font-semibold text-[#172B45] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[12px] font-semibold text-[#991B1B] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= TAB 3: NEWS / BLOGS / KNOWLEDGE CENTER ================= */}
        {activeTab === 'articles' && (
          <section className="bg-white rounded-3xl border border-[#E2EAF2] p-6 md:p-8 flex flex-col gap-6 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-[var(--font-display)] text-[22px] font-bold text-[#172B45]">
                  News, Blogs &amp; Knowledge Center ({articles.length})
                </h2>
                <p className="text-[14px] text-[#475569]">
                  Publish company news, poultry health blog posts, and cold-chain technical briefs.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={articleSearch}
                    onChange={(e) => setArticleSearch(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full pl-9 pr-4 py-2 rounded-full bg-[#F4F8FC] border border-[#CBD5E1] text-[13px] focus:bg-white focus:border-[#1266B3] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={openCreateArticle}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] transition-colors shrink-0"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>New Article / News</span>
                </button>
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] p-10 text-center text-[#64748B]">
                No articles yet. Click &ldquo;New Article / News&rdquo; to publish one.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="rounded-2xl border border-[#E2EAF2] overflow-hidden flex flex-col justify-between bg-white"
                  >
                    <div>
                      <div className="relative aspect-video bg-[#F4F8FC] border-b border-[#E2EAF2]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={article.image_url}
                          alt={article.image_alt || article.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#061C35]/80 backdrop-blur-md text-white text-[11px] font-semibold">
                            {article.article_type}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleArticlePublished(article)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                              article.is_published
                                ? 'bg-[#ECFDF5] text-[#065F46]'
                                : 'bg-white/90 text-[#64748B]'
                            }`}
                          >
                            {article.is_published ? 'Published' : 'Draft'}
                          </button>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-1.5 text-[12px] text-[#475569]">
                          <span className="font-semibold text-[#1266B3]">{article.category}</span>
                          <span>·</span>
                          <span>{article.read_time}</span>
                        </div>
                        <h3 className="font-[var(--font-display)] text-[17px] font-bold text-[#172B45]">
                          {article.title}
                        </h3>
                        <p className="text-[13px] text-[#475569] line-clamp-3">{article.summary}</p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-[#F4F8FC] border-t border-[#E2EAF2] flex items-center justify-between gap-2">
                      <span className="text-[12px] text-[#64748B] tabular-nums">
                        Order #{article.sort_order}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditArticle(article)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#CBD5E1] bg-white hover:bg-[#EAF5FF] hover:border-[#1266B3] text-[12px] font-semibold text-[#172B45] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteArticle(article)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[12px] font-semibold text-[#991B1B] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= TAB 4: CONTACT INQUIRIES ================= */}
        {activeTab === 'inquiries' && (
          <section className="bg-white rounded-3xl border border-[#E2EAF2] p-6 md:p-8 flex flex-col gap-6 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-[var(--font-display)] text-[22px] font-bold text-[#172B45]">
                  Public Contact &amp; Product Inquiries ({inquiries.length})
                </h2>
                <p className="text-[14px] text-[#475569]">
                  Every form submitted from the public Contact page or Homepage arrives here in real time.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F4F8FC] border border-[#E2EAF2]">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'new', label: 'New' },
                      { id: 'in_review', label: 'In Review' },
                      { id: 'resolved', label: 'Resolved' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setInquiryFilter(st.id)}
                      className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                        inquiryFilter === st.id
                          ? 'bg-[#1266B3] text-white'
                          : 'text-[#475569] hover:text-[#172B45]'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder="Search name, email, ref..."
                    className="w-full pl-9 pr-4 py-2 rounded-full bg-[#F4F8FC] border border-[#CBD5E1] text-[13px] focus:bg-white focus:border-[#1266B3] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] p-12 text-center flex flex-col items-center gap-2 text-[#64748B]">
                <Inbox className="w-8 h-8 text-[#94A3B8]" aria-hidden="true" />
                <p className="font-semibold text-[#172B45]">No contact inquiries match this view</p>
                <p className="text-[13px]">
                  Submit an inquiry from the public Contact page and it will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredInquiries.map((inq) => {
                  const noteValue =
                    noteDrafts[inq.id] !== undefined ? noteDrafts[inq.id] : inq.admin_notes;

                  return (
                    <article
                      key={inq.id}
                      className="rounded-2xl border border-[#E2EAF2] bg-[#F4F8FC]/60 p-5 md:p-6 flex flex-col gap-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#073B75] text-white text-[11px] font-bold tabular-nums">
                              {inq.reference_id}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#EAF5FF] text-[#1266B3] text-[12px] font-semibold">
                              {inq.category}
                            </span>
                            <span className="text-[12px] text-[#64748B]">
                              {new Date(inq.created_at).toLocaleString()}
                            </span>
                          </div>
                          <h3 className="font-[var(--font-display)] text-[18px] font-bold text-[#172B45]">
                            {inq.full_name}
                            {inq.organization ? (
                              <span className="font-normal text-[15px] text-[#475569]">
                                {' '}
                                — {inq.organization}
                              </span>
                            ) : null}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            disabled={savingInquiryId === inq.id}
                            onChange={(e) =>
                              handleUpdateInquiry(
                                inq,
                                e.target.value as DbContactInquiry['status'],
                                noteValue
                              )
                            }
                            aria-label="Inquiry status"
                            className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border focus:outline-none ${
                              inq.status === 'new'
                                ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                                : inq.status === 'in_review'
                                  ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]'
                                  : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                            }`}
                          >
                            <option value="new">Status: New</option>
                            <option value="in_review">Status: In Review</option>
                            <option value="resolved">Status: Resolved</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(inq)}
                            aria-label="Delete inquiry"
                            className="p-2 rounded-full border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#334155]">
                        <a
                          href={`mailto:${inq.email}`}
                          className="inline-flex items-center gap-1.5 font-medium text-[#1266B3] hover:underline"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{inq.email}</span>
                        </a>
                        {inq.phone && (
                          <a
                            href={`tel:${inq.phone}`}
                            className="inline-flex items-center gap-1.5 font-medium text-[#334155] hover:text-[#1266B3] tabular-nums"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{inq.phone}</span>
                          </a>
                        )}
                      </div>

                      <div className="bg-white rounded-xl border border-[#E2EAF2] p-4 text-[14px] leading-[1.65] text-[#172B45] whitespace-pre-wrap">
                        {inq.details}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                        <input
                          type="text"
                          value={noteValue}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))
                          }
                          placeholder="Add internal admin note (e.g. quoted 5,000 doses via phone)..."
                          className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-[13px] text-[#172B45] focus:border-[#1266B3] focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={savingInquiryId === inq.id}
                          onClick={() => handleUpdateInquiry(inq, inq.status, noteValue)}
                          className="px-4 py-2 rounded-full bg-[#073B75] text-white text-[12px] font-semibold hover:bg-[#1266B3] transition-colors shrink-0 disabled:opacity-60"
                        >
                          {savingInquiryId === inq.id ? 'Saving...' : 'Save Note'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>

      {/* ================= MODAL: CREATE / EDIT SLIDER ================= */}
      {sliderModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#061C35]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingSliderId ? 'Edit Hero Slider' : 'Add Hero Slider'}
        >
          <div className="bg-white rounded-3xl border border-[#E2EAF2] shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2EAF2] flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[#172B45]">
                {editingSliderId ? 'Edit Hero Slider' : 'Create New Hero Slider'}
              </h3>
              <button
                type="button"
                onClick={() => setSliderModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F4F8FC] text-[#475569]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveSlider} className="p-6 overflow-y-auto flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Tab Selector Label</span>
                  <input
                    type="text"
                    required
                    value={sliderForm.tab_label}
                    onChange={(e) => setSliderForm({ ...sliderForm, tab_label: e.target.value })}
                    placeholder="e.g. Poultry Vaccines"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Eyebrow Kicker</span>
                  <input
                    type="text"
                    required
                    value={sliderForm.kicker}
                    onChange={(e) => setSliderForm({ ...sliderForm, kicker: e.target.value })}
                    placeholder="e.g. Serving Bangladesh Since 2000"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">Main Headline Title</span>
                <input
                  type="text"
                  required
                  value={sliderForm.title}
                  onChange={(e) => setSliderForm({ ...sliderForm, title: e.target.value })}
                  placeholder="Contemporary & Affordable Veterinary Vaccines"
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">Description</span>
                <textarea
                  rows={3}
                  required
                  value={sliderForm.description}
                  onChange={(e) => setSliderForm({ ...sliderForm, description: e.target.value })}
                  placeholder="Supporting veterinarians, breeders, and commercial farms..."
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <ImageUploader
                folder="sliders"
                label="Slider Image (Supabase Bucket)"
                value={sliderForm.image_url}
                onChange={(url) => setSliderForm({ ...sliderForm, image_url: url })}
              />

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">Image Alt Text</span>
                <input
                  type="text"
                  value={sliderForm.image_alt}
                  onChange={(e) => setSliderForm({ ...sliderForm, image_alt: e.target.value })}
                  placeholder="Descriptive alt text for accessibility"
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">CTA Button Text</span>
                  <input
                    type="text"
                    value={sliderForm.cta_label}
                    onChange={(e) => setSliderForm({ ...sliderForm, cta_label: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">CTA Link</span>
                  <input
                    type="text"
                    value={sliderForm.cta_href}
                    onChange={(e) => setSliderForm({ ...sliderForm, cta_href: e.target.value })}
                    placeholder="/products"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Sort Order</span>
                  <input
                    type="number"
                    value={sliderForm.sort_order}
                    onChange={(e) =>
                      setSliderForm({ ...sliderForm, sort_order: Number(e.target.value) })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sliderForm.is_active}
                  onChange={(e) => setSliderForm({ ...sliderForm, is_active: e.target.checked })}
                  className="w-4 h-4 accent-[#1266B3]"
                />
                <span className="text-[14px] font-medium">Show this slide on the live homepage</span>
              </label>

              <div className="pt-4 border-t border-[#E2EAF2] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSliderModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#CBD5E1] text-[14px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingSlider}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] disabled:opacity-60"
                >
                  {savingSlider && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{editingSliderId ? 'Update Slider' : 'Create Slider'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: CREATE / EDIT PRODUCT ================= */}
      {productModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#061C35]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingProductId ? 'Edit Vaccine Product' : 'Add Vaccine Product'}
        >
          <div className="bg-white rounded-3xl border border-[#E2EAF2] shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2EAF2] flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[#172B45]">
                {editingProductId ? 'Edit Vaccine Product' : 'Add New Vaccine Product'}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F4F8FC] text-[#475569]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 overflow-y-auto flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Vaccine Name</span>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        name: e.target.value,
                        slug: editingProductId ? productForm.slug : slugify(e.target.value),
                      })
                    }
                    placeholder="e.g. BIO-VAC LSH-120 (ND+IB) — 1000 Dose"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Slug (Unique ID)</span>
                  <input
                    type="text"
                    required
                    value={productForm.slug}
                    onChange={(e) => setProductForm({ ...productForm, slug: slugify(e.target.value) })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Category Group</span>
                  <select
                    value={productForm.category}
                    onChange={(e) => {
                      const cat = e.target.value as 'live' | 'inactivated';
                      setProductForm({
                        ...productForm,
                        category: cat,
                        category_label:
                          cat === 'live' ? 'Live Attenuated Vaccine' : 'Inactivated Oil Emulsion',
                      });
                    }}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px] bg-white"
                  >
                    <option value="live">Live Attenuated</option>
                    <option value="inactivated">Inactivated</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Badge Label</span>
                  <input
                    type="text"
                    required
                    value={productForm.category_label}
                    onChange={(e) =>
                      setProductForm({ ...productForm, category_label: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Dose Pack</span>
                  <input
                    type="text"
                    required
                    value={productForm.dose_pack}
                    onChange={(e) => setProductForm({ ...productForm, dose_pack: e.target.value })}
                    placeholder="1000 Dose"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Target Species</span>
                  <input
                    type="text"
                    required
                    value={productForm.target_species}
                    onChange={(e) =>
                      setProductForm({ ...productForm, target_species: e.target.value })
                    }
                    placeholder="Poultry"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">Indications</span>
                <input
                  type="text"
                  required
                  value={productForm.indications}
                  onChange={(e) => setProductForm({ ...productForm, indications: e.target.value })}
                  placeholder="Prophylaxis of Newcastle disease and Infectious Bronchitis."
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">
                  Composition Per Dose (One strain / line per row)
                </span>
                <textarea
                  rows={3}
                  required
                  value={productForm.composition_text}
                  onChange={(e) =>
                    setProductForm({ ...productForm, composition_text: e.target.value })
                  }
                  placeholder={'La Sota strain of NDV: not less than 10⁶.⁵ EID₅₀ per dose\nH120 strain of IBV: not less than 10³.⁵ EID₅₀ per dose'}
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">Biological Properties</span>
                <textarea
                  rows={3}
                  required
                  value={productForm.properties}
                  onChange={(e) => setProductForm({ ...productForm, properties: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Administration Route</span>
                  <textarea
                    rows={2}
                    required
                    value={productForm.administration}
                    onChange={(e) =>
                      setProductForm({ ...productForm, administration: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Dosage &amp; Schedule</span>
                  <textarea
                    rows={2}
                    required
                    value={productForm.dosage}
                    onChange={(e) => setProductForm({ ...productForm, dosage: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Cold-Chain Storage</span>
                  <input
                    type="text"
                    required
                    value={productForm.storage}
                    onChange={(e) => setProductForm({ ...productForm, storage: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Handling Note (Optional)</span>
                  <input
                    type="text"
                    value={productForm.note}
                    onChange={(e) => setProductForm({ ...productForm, note: e.target.value })}
                    placeholder="Allow vaccine to reach room temperature before use..."
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <ImageUploader
                folder="products"
                label="Product Image (Supabase Bucket)"
                value={productForm.image_url}
                onChange={(url) => setProductForm({ ...productForm, image_url: url })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Image Alt Text</span>
                  <input
                    type="text"
                    value={productForm.image_alt}
                    onChange={(e) => setProductForm({ ...productForm, image_alt: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Sort Order</span>
                  <input
                    type="number"
                    value={productForm.sort_order}
                    onChange={(e) =>
                      setProductForm({ ...productForm, sort_order: Number(e.target.value) })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.is_active}
                  onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })}
                  className="w-4 h-4 accent-[#1266B3]"
                />
                <span className="text-[14px] font-medium">Publish in public vaccine catalog</span>
              </label>

              <div className="pt-4 border-t border-[#E2EAF2] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#CBD5E1] text-[14px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] disabled:opacity-60"
                >
                  {savingProduct && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{editingProductId ? 'Update Product' : 'Create Product'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: CREATE / EDIT ARTICLE (NEWS / BLOG / KNOWLEDGE) ================= */}
      {articleModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#061C35]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingArticleId ? 'Edit Article' : 'New Article'}
        >
          <div className="bg-white rounded-3xl border border-[#E2EAF2] shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2EAF2] flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[#172B45]">
                {editingArticleId ? 'Edit News / Knowledge Article' : 'Create News, Blog or Brief'}
              </h3>
              <button
                type="button"
                onClick={() => setArticleModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F4F8FC] text-[#475569]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="p-6 overflow-y-auto flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Article Title</span>
                  <input
                    type="text"
                    required
                    value={articleForm.title}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        title: e.target.value,
                        slug: editingArticleId ? articleForm.slug : slugify(e.target.value),
                      })
                    }
                    placeholder="Headline for news, blog post, or technical brief"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Slug</span>
                  <input
                    type="text"
                    required
                    value={articleForm.slug}
                    onChange={(e) => setArticleForm({ ...articleForm, slug: slugify(e.target.value) })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Content Type</span>
                  <select
                    value={articleForm.article_type}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, article_type: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px] bg-white"
                  >
                    <option value="News & Update">News &amp; Update</option>
                    <option value="Blog Article">Blog Article</option>
                    <option value="Technical Brief">Technical Brief</option>
                    <option value="Vaccination Guide">Vaccination Guide</option>
                    <option value="Biosecurity Protocol">Biosecurity Protocol</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Topic Category</span>
                  <input
                    type="text"
                    required
                    value={articleForm.category}
                    onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                    placeholder="e.g. Poultry Immunization"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Read Time</span>
                  <input
                    type="text"
                    value={articleForm.read_time}
                    onChange={(e) => setArticleForm({ ...articleForm, read_time: e.target.value })}
                    placeholder="3 min read"
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">Short Summary (Card Preview)</span>
                <textarea
                  rows={2}
                  required
                  value={articleForm.summary}
                  onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">
                  Key Takeaways (One takeaway bullet per line)
                </span>
                <textarea
                  rows={3}
                  value={articleForm.key_takeaways_text}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, key_takeaways_text: e.target.value })
                  }
                  placeholder={'Maintain +2°C to +8°C throughout transport.\nUse purpose-built vaccine refrigerators.'}
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold">
                  Full Article Body (Separate paragraphs with a new line)
                </span>
                <textarea
                  rows={5}
                  required
                  value={articleForm.body_paragraphs_text}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, body_paragraphs_text: e.target.value })
                  }
                  className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                />
              </label>

              <ImageUploader
                folder="articles"
                label="News / Blog / Knowledge Image (Supabase Bucket)"
                value={articleForm.image_url}
                onChange={(url) => setArticleForm({ ...articleForm, image_url: url })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Image Alt Text</span>
                  <input
                    type="text"
                    value={articleForm.image_alt}
                    onChange={(e) => setArticleForm({ ...articleForm, image_alt: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold">Sort Order</span>
                  <input
                    type="number"
                    value={articleForm.sort_order}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, sort_order: Number(e.target.value) })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-[14px]"
                  />
                </label>
              </div>

              <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={articleForm.is_published}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, is_published: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#1266B3]"
                />
                <span className="text-[14px] font-medium">
                  Publish immediately in Knowledge Center
                </span>
              </label>

              <div className="pt-4 border-t border-[#E2EAF2] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setArticleModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#CBD5E1] text-[14px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingArticle}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1266B3] text-white text-[14px] font-semibold hover:bg-[#073B75] disabled:opacity-60"
                >
                  {savingArticle && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{editingArticleId ? 'Update Article' : 'Publish Article'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

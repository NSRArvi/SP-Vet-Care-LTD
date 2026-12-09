import React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AdminDashboard from '@/components/admin/AdminDashboard';
import type {
  DbContactInquiry,
  DbHeroSlider,
  DbKnowledgeArticle,
  DbVaccineProduct,
} from '@/lib/cms-types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard — Content & Inquiry Management',
  description:
    'Protected administration dashboard for managing SP Vet Care Limited hero sliders, veterinary vaccine products, news and technical briefs, and public contact inquiries.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect('/admin/login');
  }

  const { data: adminRecord } = await supabase
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!adminRecord) {
    redirect('/admin/login');
  }

  const [slidersRes, productsRes, articlesRes, inquiriesRes] = await Promise.all([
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

  return (
    <AdminDashboard
      adminEmail={adminRecord.email}
      initialSliders={(slidersRes.data as DbHeroSlider[]) ?? []}
      initialProducts={(productsRes.data as DbVaccineProduct[]) ?? []}
      initialArticles={(articlesRes.data as DbKnowledgeArticle[]) ?? []}
      initialInquiries={(inquiriesRes.data as DbContactInquiry[]) ?? []}
    />
  );
}

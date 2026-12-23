import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sb } from '@/lib/supabase/server';
import CaseStudyView from '@/components/CaseStudyView';

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const s = await sb();
  const { data, error } = await s.from('projects').select('*, project_sections(*), project_categories(categories(name,slug))').eq('slug', slug).eq('status', 'published').maybeSingle();
  if (error) console.error('Failed to load case study:', error.message);
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load((await params).slug);
  if (!p) return {};
  const og = p.og_image || p.cover_url;
  return { title: p.seo_title || p.title, description: p.seo_description || p.summary, alternates: { canonical: `/work/${p.slug}` }, openGraph: og ? { images: [og] } : undefined };
}

export default async function CaseStudy({ params }: Props) {
  const p = await load((await params).slug);
  if (!p) notFound();
  return <main id="main" className="page-shell"><CaseStudyView p={p} /></main>;
}

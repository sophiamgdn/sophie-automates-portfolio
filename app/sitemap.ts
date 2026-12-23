import type { MetadataRoute } from 'next';
import { sb } from '@/lib/supabase/server';
import { SITE } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/services', '/work', '/about', '/contact'].map((p) => ({ url: `${SITE}${p}` }));
  try {
    const s = await sb();
    const { data } = await s.from('projects').select('slug,updated_at').eq('status', 'published');
    return [...pages, ...(data ?? []).map((p: any) => ({ url: `${SITE}/work/${p.slug}`, lastModified: p.updated_at }))];
  } catch { return pages; }
}

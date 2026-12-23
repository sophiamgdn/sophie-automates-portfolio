import { notFound } from 'next/navigation';
import { sb } from '@/lib/supabase/server';
import CaseStudyView from '@/components/CaseStudyView';
export const metadata = { title: 'Preview', robots: { index: false } };

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const s = await sb();
  const { data: p } = await s.from('projects').select('*, project_sections(*), project_categories(categories(name,slug))').eq('id', (await params).id).maybeSingle();
  if (!p) notFound();
  return (
    <div className="preview-frame">
      <p className="preview-bar" role="status">Preview · status: <strong>{p.status}</strong> · <a href={`/admin/projects/${p.id}`}>Back to editor</a></p>
      <div className="page-shell"><CaseStudyView p={p} /></div>
    </div>
  );
}

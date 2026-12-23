import CtaBand from '@/components/CtaBand';
import type { Metadata } from 'next';
import { sb } from '@/lib/supabase/server';
import WorkRow from '@/components/WorkRow';

export const metadata: Metadata = {
  title: 'Selected Work & Case Studies',
  description: 'A collection of workflow automation, application integration, and digital product projects.',
  alternates: { canonical: '/work' },
};
export const revalidate = 60;

export default async function Work({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const s = await sb();
  const [{ data: cats }, { data: all }] = await Promise.all([
    s.from('categories').select('name,slug').order('sort'),
    s.from('projects').select('*, project_categories(categories(name,slug))').eq('status', 'published').order('project_date', { ascending: false }),
  ]);
  const list = (all ?? []).filter((p: any) => !c || p.project_categories?.some((x: any) => x.categories?.slug === c));
  return (
    <main id="main" className="page-shell">
      <section className="page-intro">
        <div className="page-intro-grid">
          <div><p className="eyebrow">Portfolio / 2026</p><h1 className="display-lg mt-5 max-w-4xl">Selected work,<br /><em className="serif-italic">built to be used.</em></h1></div>
          <p className="page-intro-copy">A collection of workflows, integrations, and digital projects. Each case study explores the problem, the thinking behind the solution, and how the pieces work together.</p>
        </div>
      </section>
      <nav aria-label="Filter projects" className="filter-row">
        <a href="/work" aria-current={!c ? 'page' : undefined} className={`filter-pill ${!c ? 'active' : ''}`}>All projects <span className="ml-2 opacity-60">({all?.length ?? 0})</span></a>
        {(cats ?? []).map((k: any) => (
          <a key={k.slug} href={`/work?c=${k.slug}`} aria-current={c === k.slug ? 'page' : undefined} className={`filter-pill ${c === k.slug ? 'active' : ''}`}>{k.name}</a>
        ))}
      </nav>
      <div className="work-list">
        {list.map((p: any, i: number) => <WorkRow key={p.id} p={p} index={i + 1} />)}
      </div>
      {list.length === 0 && <p className="work-empty">{all?.length ? 'No projects in this category yet.' : 'Case studies are being prepared. Please check back soon.'}</p>}
      <CtaBand eyebrow="Have a similar challenge?" heading="Let’s work through it." body="Tell me about the process you want to improve and we’ll find a practical way forward." label="Start a conversation" />
    </main>
  );
}

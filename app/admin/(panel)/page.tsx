import { sb } from '@/lib/supabase/server';
export const metadata = { title: 'Dashboard', robots: { index: false } };

export default async function Dashboard() {
  const s = await sb();
  const head = { count: 'exact' as const, head: true };
  const n = async (q: any) => (await q).count ?? 0;
  const [total, published, drafts, featured, fresh] = await Promise.all([
    n(s.from('projects').select('*', head)),
    n(s.from('projects').select('*', head).eq('status', 'published')),
    n(s.from('projects').select('*', head).eq('status', 'draft')),
    n(s.from('projects').select('*', head).eq('featured', true)),
    n(s.from('inquiries').select('*', head).eq('status', 'new')),
  ]);
  const { data: inquiries } = await s.from('inquiries').select('id,name,email,kind,created_at,status').order('created_at', { ascending: false }).limit(5);
  const stats: [string, number][] = [['Projects', total], ['Published', published], ['Drafts', drafts], ['Featured', featured], ['New inquiries', fresh]];
  return (
    <main className="py-8">
      <h1 className="font-serif text-4xl">Welcome back, Sophia.</h1>
      <p className="mt-2 text-muted">Manage your case studies, pages and inquiries from one place.</p>
      <div className="admin-stats">{stats.map(([l, v]) => <div key={l} className="admin-stat"><strong>{v}</strong><span>{l}</span></div>)}</div>
      <div className="admin-actions">
        <a className="btn btn-primary" href="/admin/projects/new">New case study</a>
        <a className="btn btn-ghost" href="/admin/projects">All projects</a>
        <a className="btn btn-ghost" href="/admin/content">Edit pages &amp; SEO</a>
        <a className="btn btn-ghost" href="/api/admin/export">Download backup</a>
      </div>
      <h2 className="mt-10 font-serif text-2xl">Recent inquiries</h2>
      <ul className="admin-list mt-3">
        {(inquiries ?? []).length === 0 && <li className="text-muted">No inquiries yet. Contact form submissions will appear here.</li>}
        {(inquiries ?? []).map((i: any) => (
          <li key={i.id}><span><strong>{i.name}</strong> <span className="text-muted">{i.kind}</span></span><a className="text-link" href={`mailto:${i.email}`}>Reply by email</a></li>))}
      </ul>
    </main>
  );
}

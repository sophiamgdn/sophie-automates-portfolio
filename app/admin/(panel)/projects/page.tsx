import { sb } from '@/lib/supabase/server';
import { duplicateProject, archiveProject } from '../../actions';
export const metadata = { title: 'Projects', robots: { index: false } };

export default async function Projects() {
  const s = await sb();
  const { data } = await s.from('projects').select('id,title,slug,status,verified,featured,updated_at').order('updated_at', { ascending: false });
  return (
    <main className="py-8">
      <div className="admin-head"><h1 className="font-serif text-4xl">Projects &amp; case studies</h1><a className="btn btn-primary" href="/admin/projects/new">New case study</a></div>
      <ul className="admin-list mt-6">
        {(data ?? []).length === 0 && <li className="text-muted">No projects yet. Create your first case study.</li>}
        {(data ?? []).map((p: any) => (
          <li key={p.id}>
            <span>
              <a href={`/admin/projects/${p.id}`} className="font-medium">{p.title}</a>
              <span className="admin-badges">
                <span className={`badge badge-${p.status}`}>{p.status}</span>
                {p.verified ? <span className="badge">verified</span> : <span className="badge badge-warn">not verified</span>}
                {p.featured && <span className="badge">featured</span>}
              </span>
            </span>
            <span className="admin-row-actions">
              <a className="text-link" href={`/admin/preview/${p.id}`}>Preview</a>
              <a className="text-link" href={`/admin/projects/${p.id}`}>Edit</a>
              <form action={duplicateProject}><input type="hidden" name="id" value={p.id} /><button className="text-link">Duplicate</button></form>
              {p.status !== 'archived' && <form action={archiveProject}><input type="hidden" name="id" value={p.id} /><button className="text-link">Archive</button></form>}
            </span>
          </li>))}
      </ul>
    </main>
  );
}

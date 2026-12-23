import { notFound } from 'next/navigation';
import { sb } from '@/lib/supabase/server';
import CaseStudyEditor from '@/components/CaseStudyEditor';
import { saveProject, deleteProject, convertSections } from '../../../actions';
export const metadata = { title: 'Edit project', robots: { index: false } };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> };

export default async function EditProject({ params, searchParams }: Props) {
  const { id } = await params;
  const q = await searchParams;
  const s = await sb();
  const isNew = id === 'new';
  const [{ data: p }, { data: cats }, { data: pc }, { data: media }, { data: secs }] = await Promise.all([
    isNew ? Promise.resolve({ data: null }) : s.from('projects').select('*').eq('id', id).maybeSingle(),
    s.from('categories').select('id,name').order('sort'),
    isNew ? Promise.resolve({ data: [] }) : s.from('project_categories').select('category_id').eq('project_id', id),
    s.from('media').select('path,alt').order('created_at', { ascending: false }),
    isNew ? Promise.resolve({ data: [] }) : s.from('project_sections').select('id').eq('project_id', id),
  ]);
  if (!isNew && !p) notFound();
  const chosen = new Set((pc ?? []).map((x: any) => x.category_id));
  const blocks = Array.isArray(p?.content_blocks) ? p!.content_blocks : [];
  const urls = (media ?? []).map((m: any) => ({ url: s.storage.from('media').getPublicUrl(m.path).data.publicUrl, alt: m.alt }));
  return (
    <main className="py-8">
      <a href="/admin/projects" className="text-link">← All projects</a>
      <div className="admin-head mt-3">
        <h1 className="font-serif text-4xl">{isNew ? 'New case study' : p!.title}</h1>
        {!isNew && <span className="admin-row-actions"><a className="btn btn-ghost" href={`/admin/preview/${id}`}>Preview</a>{p!.status === 'published' && <a className="btn btn-ghost" href={`/work/${p!.slug}`}>View live</a>}</span>}
      </div>
      {q.saved && <p role="status" className="notice notice-ok">{q.saved === '1' ? 'Saved.' : q.saved}</p>}
      {q.error && <p role="alert" className="notice notice-error">{q.error}</p>}

      {!isNew && blocks.length === 0 && (secs ?? []).length > 0 && (
        <form action={convertSections} className="notice">
          <input type="hidden" name="id" value={id} />
          This project still uses the older fixed sections. <button className="text-link">Convert them into editable blocks</button> to use the visual builder.
        </form>)}

      <datalist id="media-urls">{urls.map((m: any) => <option key={m.url} value={m.url}>{m.alt}</option>)}</datalist>
      <form action={saveProject} encType="multipart/form-data" className="admin-form">
        <input type="hidden" name="id" value={isNew ? '' : id} />
        <fieldset>
          <legend>Basics</legend>
          <label>Project title<input className="field" name="title" required defaultValue={p?.title ?? ''} /></label>
          <label>URL slug <small>(the page address: /work/this-text)</small><input className="field" name="slug" defaultValue={p?.slug ?? ''} placeholder="auto-generated from the title" /></label>
          <label className="span-2">Short description<textarea className="field" name="summary" rows={3} defaultValue={p?.summary ?? ''} /></label>
          <label>Project type<input className="field" name="project_type" defaultValue={p?.project_type ?? ''} placeholder="e.g. Self-initiated portfolio project" /></label>
          <label>Project date<input className="field" type="date" name="project_date" defaultValue={p?.project_date ?? ''} /></label>
          <label className="span-2">Tools &amp; technologies <small>(comma separated)</small><input className="field" name="tools" defaultValue={(p?.tools ?? []).join(', ')} /></label>
          <div className="span-2 check-group" role="group" aria-label="Categories">
            {(cats ?? []).map((c: any) => <label key={c.id} className="check"><input type="checkbox" name="cats" value={c.id} defaultChecked={chosen.has(c.id)} /> {c.name}</label>)}
          </div>
        </fieldset>

        <fieldset>
          <legend>Cover image</legend>
          <label>Upload a new image<input className="field" type="file" name="cover_file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" /></label>
          <label>…or choose from your media library<input className="field" name="cover_url" list="media-urls" defaultValue={p?.cover_url ?? ''} placeholder="Start typing or paste an image URL" /></label>
          <label className="span-2">Image description for screen readers<input className="field" name="cover_alt" defaultValue={p?.cover_alt ?? ''} /></label>
        </fieldset>

        <fieldset className="stack">
          <legend>Case study content</legend>
          <p className="hint">Build the page from blocks. Add, reorder or remove blocks to fit each project. Only add metrics you can prove: outcomes should be results you actually measured.</p>
          <CaseStudyEditor initialBlocks={blocks} />
        </fieldset>

        <fieldset>
          <legend>Publishing</legend>
          <label>Status<select className="field" name="status" defaultValue={p?.status ?? 'draft'}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
          <div className="check-group">
            <label className="check"><input type="checkbox" name="verified" defaultChecked={p?.verified} /> Content verified (required to publish)</label>
            <label className="check"><input type="checkbox" name="featured" defaultChecked={p?.featured} /> Show on homepage</label>
          </div>
        </fieldset>

        <details className="admin-details"><summary>SEO &amp; social sharing</summary>
          <fieldset>
            <label>SEO title<input className="field" name="seo_title" defaultValue={p?.seo_title ?? ''} /></label>
            <label>Open Graph image<input className="field" name="og_image" list="media-urls" defaultValue={p?.og_image ?? ''} /></label>
            <label className="span-2">Meta description<textarea className="field" name="seo_description" rows={2} defaultValue={p?.seo_description ?? ''} /></label>
          </fieldset>
        </details>
        <div className="admin-savebar"><button className="btn btn-primary">Save project</button></div>
      </form>

      {!isNew && (
        <form action={deleteProject} className="admin-danger">
          <input type="hidden" name="id" value={id} />
          <button className="text-link danger">Delete this project permanently</button>
        </form>)}
    </main>
  );
}

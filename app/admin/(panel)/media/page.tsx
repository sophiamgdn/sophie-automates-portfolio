import { sb } from '@/lib/supabase/server';
import { uploadMedia, updateMediaAlt, deleteMedia } from '../../actions';
export const metadata = { title: 'Media library', robots: { index: false } };

export default async function MediaAdmin({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const q = await searchParams;
  const s = await sb();
  const { data } = await s.from('media').select('*').order('created_at', { ascending: false });
  const rows = (data ?? []).map((m: any) => ({ ...m, url: s.storage.from('media').getPublicUrl(m.path).data.publicUrl }));
  return (
    <main className="py-8">
      <h1 className="font-serif text-4xl">Media library</h1>
      <p className="mt-2 text-muted">Upload screenshots, diagrams and photos. In the project editor, start typing in any image field to pick from this library.</p>
      {q.error && <p role="alert" className="notice notice-error">{q.error}</p>}
      {q.saved && <p role="status" className="notice notice-ok">Saved.</p>}
      <form action={uploadMedia} encType="multipart/form-data" className="admin-form">
        <fieldset>
          <legend>Upload an image</legend>
          <label>Image file <small>(PNG, JPG, WebP, GIF or AVIF, up to 8 MB)</small><input className="field" type="file" name="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" required /></label>
          <label>Description for screen readers<input className="field" name="alt" placeholder="Describe what the image shows" /></label>
        </fieldset>
        <div className="admin-savebar"><button className="btn btn-primary">Upload image</button></div>
      </form>
      <div className="media-grid">
        {rows.map((m: any) => (
          <article key={m.id} className="media-card">
            <img src={m.url} alt={m.alt ?? ''} loading="lazy" />
            <label className="sr-label">Image URL<input readOnly className="field" value={m.url} /></label>
            <form action={updateMediaAlt}><input type="hidden" name="id" value={m.id} />
              <label className="sr-label">Description<input className="field" name="alt" defaultValue={m.alt ?? ''} /></label>
              <button className="text-link">Save description</button></form>
            <form action={deleteMedia}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="path" value={m.path} /><button className="text-link danger">Delete</button></form>
          </article>))}
      </div>
      {rows.length === 0 && <p className="mt-6 text-muted">No images yet.</p>}
    </main>
  );
}

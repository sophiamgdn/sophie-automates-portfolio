'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sb } from '@/lib/supabase/server';
import { uploadImage, slugify } from '@/lib/media';

async function requireAdmin() {
  const s = await sb();
  const { data: { user } } = await s.auth.getUser();
  if (!user) redirect('/admin/login');
  const { data: admin, error } = await s.from('admins').select('id').eq('id', user.id).maybeSingle();
  if (error || !admin) redirect('/admin/login?error=1');
  return s;
}
const str = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim();

export async function login(fd: FormData) {
  const s = await sb();
  const { error } = await s.auth.signInWithPassword({ email: str(fd, 'email'), password: str(fd, 'password') });
  if (error) redirect('/admin/login?error=1');
  redirect('/admin');
}
export async function logout() {
  const s = await sb();
  await s.auth.signOut();
  redirect('/admin/login');
}

function back(id: string, key: 'saved' | 'error', msg = '1'): never {
  redirect(`/admin/projects/${id || 'new'}?${key}=${encodeURIComponent(msg)}`);
}

export async function saveProject(fd: FormData) {
  const s = await requireAdmin();
  const id = str(fd, 'id');
  const title = str(fd, 'title');
  if (!title) back(id, 'error', 'Add a project title.');
  const slug = slugify(str(fd, 'slug') || title);
  const status = str(fd, 'status') || 'draft';
  const verified = fd.get('verified') === 'on';
  if (status === 'published' && !verified) back(id, 'error', 'Tick "Content verified" before publishing, so nothing unchecked goes live.');

  let blocks: any[] | undefined;
  const raw = String(fd.get('content_blocks') ?? '').trim();
  if (raw) {
    try { blocks = JSON.parse(raw); } catch { back(id, 'error', 'The case study content could not be read. Reload the page and try again.'); }
    if (!Array.isArray(blocks)) back(id, 'error', 'The case study content is not in the expected format.');
  }

  const payload: any = {
    title, slug, summary: str(fd, 'summary'), status, verified, featured: fd.get('featured') === 'on',
    project_type: str(fd, 'project_type') || null, project_date: str(fd, 'project_date') || null,
    tools: str(fd, 'tools').split(',').map((x) => x.trim()).filter(Boolean),
    cover_url: str(fd, 'cover_url') || null, cover_alt: str(fd, 'cover_alt'),
    seo_title: str(fd, 'seo_title') || null, seo_description: str(fd, 'seo_description') || null, og_image: str(fd, 'og_image') || null,
    updated_at: new Date().toISOString(),
    ...(blocks !== undefined && { content_blocks: blocks }),
  };

  const file = fd.get('cover_file');
  if (file instanceof File && file.size > 0) {
    const up = await uploadImage(s, file, payload.cover_alt);
    if (up.error) back(id, 'error', up.error);
    payload.cover_url = up.url;
  }

  const res: any = id
    ? await s.from('projects').update(payload).eq('id', id).select('id').single()
    : await s.from('projects').insert(payload).select('id').single();
  if (res.error) back(id, 'error', res.error.code === '23505' ? 'That URL slug is already used by another project.' : 'Could not save: ' + res.error.message.slice(0, 120));
  const pid: string = res.data.id;

  await s.from('project_categories').delete().eq('project_id', pid);
  const cats = fd.getAll('cats').map(String).filter(Boolean);
  if (cats.length) await s.from('project_categories').insert(cats.map((category_id) => ({ project_id: pid, category_id })));

  revalidatePath('/'); revalidatePath('/work'); revalidatePath(`/work/${slug}`); revalidatePath('/admin/projects');
  redirect(`/admin/projects/${pid}?saved=1`);
}

export async function duplicateProject(fd: FormData) {
  const s = await requireAdmin();
  const id = str(fd, 'id');
  const { data: p } = await s.from('projects').select('*').eq('id', id).single();
  if (!p) redirect('/admin/projects');
  const { id: _i, created_at, updated_at, ...rest } = p;
  const { data: n } = await s.from('projects').insert({ ...rest, title: `${p.title} (copy)`, slug: `${p.slug}-copy-${Math.random().toString(36).slice(2, 6)}`, status: 'draft', verified: false, featured: false }).select('id').single();
  if (!n) redirect('/admin/projects');
  const { data: pc } = await s.from('project_categories').select('category_id').eq('project_id', id);
  if (pc?.length) await s.from('project_categories').insert(pc.map((x: any) => ({ project_id: n.id, category_id: x.category_id })));
  const { data: secs } = await s.from('project_sections').select('key,title,body,sort,visible').eq('project_id', id);
  if (secs?.length) await s.from('project_sections').insert(secs.map((x: any) => ({ ...x, project_id: n.id })));
  redirect(`/admin/projects/${n.id}?saved=1`);
}

export async function archiveProject(fd: FormData) {
  const s = await requireAdmin();
  await s.from('projects').update({ status: 'archived', featured: false }).eq('id', str(fd, 'id'));
  revalidatePath('/'); revalidatePath('/work'); redirect('/admin/projects');
}

// Turns the older fixed sections into editable blocks (an "A → B → C" line becomes a workflow block).
export async function convertSections(fd: FormData) {
  const s = await requireAdmin();
  const id = str(fd, 'id');
  const { data } = await s.from('project_sections').select('title,body,sort,visible').eq('project_id', id).order('sort');
  const blocks: any[] = [];
  for (const x of (data ?? []).filter((r: any) => r.visible)) {
    const parts = String(x.body ?? '').split(/\n{2,}/).map((t) => t.trim()).filter(Boolean);
    const first = parts[0] ?? '';
    if (!first.includes('\n') && first.includes('\u2192')) {
      blocks.push({ type: 'workflow', title: x.title, steps: first.split('\u2192').map((t) => ({ label: t.trim() })) });
      if (parts.slice(1).length) blocks.push({ type: 'text', title: '', body: parts.slice(1).join('\n\n') });
    } else blocks.push({ type: 'text', title: x.title, body: parts.join('\n\n') });
  }
  await s.from('projects').update({ content_blocks: blocks, updated_at: new Date().toISOString() }).eq('id', id);
  back(id, 'saved', 'Converted. Review each block, then save.');
}

export async function deleteProject(fd: FormData) {
  const s = await requireAdmin();
  const { error } = await s.from('projects').delete().eq('id', str(fd, 'id'));
  if (error) throw new Error(error.message);
  revalidatePath('/'); revalidatePath('/work'); redirect('/admin/projects');
}
export async function saveService(fd: FormData) {
  const s = await requireAdmin();
  const id = str(fd, 'id');
  const payload = { title: str(fd, 'title'), description: str(fd, 'description'), features: str(fd, 'features').split('\n').map(x => x.trim()).filter(Boolean), cta: str(fd, 'cta'), sort: Number(str(fd, 'sort') || 0), visible: fd.get('visible') === 'on' };
  if (!payload.title) throw new Error('Service title is required.');
  const r = id ? await s.from('services').update(payload).eq('id', id) : await s.from('services').insert(payload);
  if (r.error) throw new Error(r.error.message);
  revalidatePath('/services'); revalidatePath('/admin/services');
}
export async function deleteService(fd: FormData) {
  const s = await requireAdmin();
  const { error } = await s.from('services').delete().eq('id', str(fd, 'id'));
  if (error) throw new Error(error.message);
  revalidatePath('/services'); revalidatePath('/admin/services');
}
export async function saveContentFields(fd: FormData) {
  const s = await requireAdmin();
  const key = str(fd, 'key');
  const value: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === 'string' && k !== 'key' && !k.startsWith('$')) value[k] = v.trim();
  const { error } = await s.from('site_content').upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) redirect(`/admin/content?error=${encodeURIComponent(error.message.slice(0, 100))}`);
  revalidatePath('/', 'layout');
  redirect(`/admin/content?saved=${key}`);
}
export async function updateInquiry(fd: FormData) {
  const s = await requireAdmin();
  const { error } = await s.from('inquiries').update({ status: str(fd, 'status') }).eq('id', str(fd, 'id'));
  if (error) throw new Error(error.message);
  revalidatePath('/admin/inquiries'); revalidatePath('/admin');
}
export async function uploadMedia(fd: FormData) {
  const s = await requireAdmin();
  const file = fd.get('file');
  if (!(file instanceof File) || file.size === 0) redirect('/admin/media?error=' + encodeURIComponent('Choose an image to upload.'));
  const up = await uploadImage(s, file as File, str(fd, 'alt'));
  if (up.error) redirect('/admin/media?error=' + encodeURIComponent(up.error));
  revalidatePath('/admin/media'); redirect('/admin/media?saved=1');
}
export async function updateMediaAlt(fd: FormData) {
  const s = await requireAdmin();
  await s.from('media').update({ alt: str(fd, 'alt') }).eq('id', str(fd, 'id'));
  revalidatePath('/admin/media'); redirect('/admin/media?saved=1');
}
export async function deleteMedia(fd: FormData) {
  const s = await requireAdmin();
  await s.storage.from('media').remove([str(fd, 'path')]);
  await s.from('media').delete().eq('id', str(fd, 'id'));
  revalidatePath('/admin/media'); redirect('/admin/media');
}

export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']; // no SVG: it can carry scripts
export const MAX_BYTES = 8 * 1024 * 1024;
export const slugify = (t: string) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'untitled';

export async function uploadImage(s: any, file: File, alt = ''): Promise<{ url?: string; error?: string }> {
  if (!IMAGE_TYPES.includes(file.type)) return { error: 'Use a PNG, JPG, WebP, GIF or AVIF image.' };
  if (file.size > MAX_BYTES) return { error: 'Images must be 8 MB or smaller.' };
  const ext = file.type.split('/')[1].replace('jpeg', 'jpg');
  const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ''))}.${ext}`;
  const { error } = await s.storage.from('media').upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { error: 'Upload failed. Check that the "media" storage bucket exists.' };
  await s.from('media').insert({ path, alt });
  return { url: s.storage.from('media').getPublicUrl(path).data.publicUrl };
}

import { sb } from '@/lib/supabase/server';

export async function getContent<T extends object>(key: string, fallback: T): Promise<T> {
  try {
    const s = await sb();
    const { data } = await s.from('site_content').select('value').eq('key', key).maybeSingle();
    return { ...fallback, ...((data?.value as object) ?? {}) };
  } catch { return fallback; }
}
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

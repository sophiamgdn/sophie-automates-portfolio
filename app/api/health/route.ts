import { sb } from '@/lib/supabase/server';
export const dynamic = 'force-dynamic';
export async function GET() {
  const s = await sb();
  const { error } = await s.from('categories').select('id', { head: true, count: 'exact' });
  return Response.json({ ok: !error });
}

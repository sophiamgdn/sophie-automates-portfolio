import { NextResponse } from 'next/server';
import { sb } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export async function GET() {
  const s = await sb();
  const { data: { user } } = await s.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { data: admin, error: adminError } = await s.from('admins').select('id').eq('id', user.id).maybeSingle();
  if (adminError || !admin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const tables = ['projects','project_sections','categories','project_categories','services','site_content','media','inquiries'];
  const entries = await Promise.all(tables.map(async (table) => {
    const { data, error } = await s.from(table).select('*');
    if (error) throw new Error(`Export failed for ${table}: ${error.message}`);
    return [table, data ?? []] as const;
  }));
  const payload = { exportedAt: new Date().toISOString(), exportedBy: user.email ?? user.id, data: Object.fromEntries(entries) };
  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="sophia-portfolio-export-${new Date().toISOString().slice(0,10)}.json"`,
      'Cache-Control': 'no-store'
    }
  });
}

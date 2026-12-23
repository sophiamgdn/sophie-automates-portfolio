import { redirect } from 'next/navigation';
import { sb } from '@/lib/supabase/server';
import { logout } from '../actions';

export const dynamic = 'force-dynamic';
const nav = [['Overview','/admin'],['Projects','/admin/projects'],['Services','/admin/services'],['Pages & SEO','/admin/content'],['Media','/admin/media'],['Inquiries','/admin/inquiries']];

export default async function Panel({ children }: { children: React.ReactNode }) {
  const s = await sb();
  const { data: { user } } = await s.auth.getUser();
  if (!user) redirect('/admin/login');
  const { data: admin, error } = await s.from('admins').select('id').eq('id', user.id).maybeSingle();
  if (error || !admin) { await s.auth.signOut(); redirect('/admin/login?error=1'); }
  return <div className="admin-shell">
    <header className="admin-top">
      <a href="/admin" className="admin-brand">SK. <span className="text-muted text-xs font-sans tracking-[.12em]">/ STUDIO CMS</span></a>
      <div className="admin-top-links"><a href="/">View website ↗</a><form action={logout}><button className="text-muted hover:text-ink">Sign out</button></form></div>
    </header>
    <nav className="admin-nav" aria-label="Admin navigation">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    {children}
  </div>;
}

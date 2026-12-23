import { sb } from '@/lib/supabase/server';
import { updateInquiry } from '../../actions';
export const metadata = { title: 'Inquiries', robots: { index: false } };
export default async function InquiriesAdmin() {
  const s = await sb(); const { data } = await s.from('inquiries').select('*').order('created_at', {ascending:false});
  return <main className="py-8"><h1 className="font-serif text-4xl">Inquiries</h1><p className="mt-2 text-muted">Review messages and keep track of follow-up status.</p>
    <div className="mt-7 space-y-4">{(data ?? []).map((x: any)=><article key={x.id} className="rounded-card border border-line bg-card p-5">
      <div className="flex flex-wrap justify-between gap-3"><div><h2 className="text-xl">{x.name}</h2><a className="text-sm text-accent underline" href={`mailto:${x.email}`}>{x.email}</a>{x.company && <p className="text-sm text-muted">{x.company}</p>}</div><time className="text-xs text-muted">{new Date(x.created_at).toLocaleString()}</time></div>
      <p className="mt-4 text-sm"><strong>Request:</strong> {x.kind} {x.budget ? `· ${x.budget}` : ''}</p><p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{x.message}</p>
      <form action={updateInquiry} className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4"><input type="hidden" name="id" value={x.id}/><label className="text-sm">Status<select name="status" className="field ml-2 inline-block w-auto" defaultValue={x.status}><option value="new">New</option><option value="in_progress">In progress</option><option value="replied">Replied</option><option value="archived">Archived</option></select></label><button className="btn btn-ghost">Update status</button></form>
    </article>)}</div>
    {(data ?? []).length===0 && <p className="mt-6 text-muted">No inquiries received yet.</p>}
  </main>;
}

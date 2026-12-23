import { sb } from '@/lib/supabase/server';
import { saveService, deleteService } from '../../actions';
export const metadata = { title: 'Services editor', robots: { index: false } };
export default async function ServicesAdmin() {
  const s = await sb(); const { data } = await s.from('services').select('*').order('sort');
  return <main className="py-8"><h1 className="font-serif text-4xl">Services editor</h1><p className="mt-2 text-muted">Manage the services displayed on your public Services page.</p>
    <ServiceForm/>
    <div className="mt-6 space-y-4">{(data ?? []).map((x: any)=><details key={x.id} className="rounded-card border border-line bg-card p-5"><summary className="cursor-pointer font-medium">{x.title} <span className="text-sm text-muted">{x.visible ? 'Visible' : 'Hidden'}</span></summary><ServiceForm item={x}/><form action={deleteService} className="mt-3"><input type="hidden" name="id" value={x.id}/><button className="text-sm text-red-700 underline">Delete service</button></form></details>)}</div>
  </main>;
}
function ServiceForm({item}: {item?: any}) { return <form action={saveService} className="mt-4 grid gap-3 md:grid-cols-2">
  <input type="hidden" name="id" value={item?.id ?? ''}/>
  <label className="text-sm">Title<input className="field mt-1" name="title" required defaultValue={item?.title}/></label>
  <label className="text-sm">Sort order<input className="field mt-1" name="sort" type="number" defaultValue={item?.sort ?? 0}/></label>
  <label className="text-sm md:col-span-2">Description<textarea className="field mt-1" rows={3} name="description" defaultValue={item?.description ?? ''}/></label>
  <label className="text-sm md:col-span-2">Features (one per line)<textarea className="field mt-1" rows={4} name="features" defaultValue={(item?.features ?? []).join('\n')}/></label>
  <label className="text-sm">CTA label<input className="field mt-1" name="cta" defaultValue={item?.cta ?? 'Discuss this service'}/></label>
  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="visible" defaultChecked={item ? item.visible : true}/> Visible on website</label>
  <div className="md:col-span-2"><button className="btn btn-primary">Save service</button></div>
</form>; }

export default function WorkRow({ p, index }: { p: any; index: number }) {
  const cats = (p.project_categories ?? []).map((c: any) => c.categories?.name).filter(Boolean);
  return (
    <a href={`/work/${p.slug}`} className="work-row">
      <span className="mono work-num">{String(index).padStart(2, '0')}</span>
      <span>
        <span className="work-title">{p.title}</span>
        <span className="work-sum">{p.summary}</span>
      </span>
      <span className="mono work-meta">{[p.project_type, cats.join(', '), (p.tools ?? []).slice(0, 4).join(', ')].filter(Boolean).map((x: string) => <span key={x} className="block">{x}</span>)}</span>
      <span className="work-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

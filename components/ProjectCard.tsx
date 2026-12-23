import Image from 'next/image';

export default function ProjectCard({ p, index }: { p: any; index?: number }) {
  const cats = (p.project_categories ?? []).map((c: any) => c.categories?.name).filter(Boolean);
  const initials = String(p.title ?? 'SK').split(/\s+/).slice(0, 2).map((x: string) => x[0]).join('').toUpperCase();
  return (
    <a href={`/work/${p.slug}`} className="project-card group">
      <div className="project-card-media">
        {p.cover_url ? (
          <Image src={p.cover_url} alt={p.cover_alt ?? p.title ?? 'Project preview'} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" loading="lazy" />
        ) : (
          <div className="project-card-placeholder"><span>{initials}</span></div>
        )}
        <span className="absolute bottom-4 right-4 border border-white/60 bg-[#24231f]/75 px-3 py-2 text-[9px] uppercase tracking-[.15em] text-white backdrop-blur-sm">
          View case study ↗
        </span>
      </div>
      <div className="pt-5">
        <div className="project-meta"><span>{String(index ?? 1).padStart(2, '0')} / {p.project_type || 'Selected work'}</span><span>{cats.join(' · ')}</span></div>
        <h3 className="project-card-title">{p.title}</h3>
        <p className="project-card-summary">{p.summary}</p>
        {p.tools?.length > 0 && <div className="tag-list mt-4">{p.tools.slice(0, 4).map((tool: string) => <span className="tag" key={tool}>{tool}</span>)}</div>}
      </div>
    </a>
  );
}

import CtaBand from '@/components/CtaBand';
import Image from 'next/image';
import RichBody from '@/components/RichBody';
import CaseRail from '@/components/CaseRail';
import CaseStudyBlocks from '@/components/CaseStudyBlocks';

export default function CaseStudyView({ p }: { p: any }) {
  const sections = [...(p.project_sections ?? [])].filter((x: any) => x.visible).sort((a: any, b: any) => a.sort - b.sort);
  const blocks: any[] = Array.isArray(p.content_blocks) ? p.content_blocks : [];
  const useBlocks = blocks.length > 0;
  const categories = (p.project_categories ?? []).map((x: any) => x.categories?.name).filter(Boolean);
  const rail = useBlocks
    ? blocks.map((b, i) => ({ id: `block-${i}`, title: b?.title || '' })).filter((x, i) => x.title && blocks[i].type !== 'callout')
    : sections.map((x: any, i: number) => ({ id: `sec-${i}`, title: x.title }));

  return (
    <>
      <section className="case-hero">
        <a href="/work" className="text-link">← All work</a>
        <div className="case-hero-grid">
          <div>
            <p className="eyebrow">Case study · {p.project_type || 'Selected work'}</p>
            <h1 className="display-lg mt-5">{p.title}</h1>
          </div>
          <p className="page-intro-copy">{p.summary}</p>
        </div>
        <div className="case-details">
          {p.tools?.length > 0 && <dl className="case-detail"><dt>Tools &amp; platforms</dt><dd>{p.tools.join(' · ')}</dd></dl>}
          {categories.length > 0 && <dl className="case-detail"><dt>Category</dt><dd>{categories.join(' · ')}</dd></dl>}
          {p.project_date && <dl className="case-detail"><dt>Year</dt><dd>{new Date(p.project_date).getFullYear()}</dd></dl>}
        </div>
        {p.cover_url && (
          <div className="case-cover">
            <Image src={p.cover_url} alt={p.cover_alt || ''} fill priority sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover" unoptimized />
          </div>)}
      </section>

      <article className={`case-body${rail.length > 1 ? '' : ' no-rail'}`}>
        {rail.length > 1 && <CaseRail items={rail} />}
        <div>
          {useBlocks ? <CaseStudyBlocks blocks={blocks} /> : (
            <>
              {sections.map((x: any, i: number) => (
                <section key={x.id} id={`sec-${i}`} className="case-section">
                  <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
                  <h2 className="mt-3">{x.title}</h2>
                  <RichBody text={x.body} />
                </section>))}
              {sections.length === 0 && <p className="body-copy">This case study is being documented. Please check back soon.</p>}
            </>)}
        </div>
      </article>

      <CtaBand eyebrow="Have a similar workflow?" heading="Let’s make it work better." body="Tell me about the process you’re looking to improve." label="Discuss your project" />
    </>
  );
}

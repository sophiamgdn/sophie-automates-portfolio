import { sb } from '@/lib/supabase/server';
import { getContent } from '@/lib/content';
import CtaBand from '@/components/CtaBand';
import WorkRow from '@/components/WorkRow';
import FlowHero from '@/components/FlowHero';
import ProblemSolver from '@/components/ProblemSolver';
import HeroGraphic from '@/components/HeroGraphic';
import Icon from '@/components/Icons';

export const revalidate = 60;

const HOME = {
  eyebrow: 'AI Automation & Workflow Specialist',
  heading: 'Better workflows. Less busywork. More room to grow.',
  description: 'I help businesses simplify operations, automate repetitive processes, and connect the tools they already use through practical workflow automation and AI-powered solutions.',
  cta1: 'Let’s work together', cta2: 'Explore my work',
  availability: 'Available for freelance projects, remote opportunities, and long-term collaborations.',
  closingHeading: 'Have a process that could work better?',
  closingText: 'Tell me what you’re trying to improve and we can work out how to make it happen.',
};

export default async function Home() {
  const c = await getContent('home', HOME);
  let featured: any[] = [];
  try {
    const s = await sb();
    const { data } = await s.from('projects').select('*, project_categories(categories(name,slug))')
      .eq('status', 'published').eq('featured', true)
      .order('project_date', { ascending: false, nullsFirst: false }).order('created_at').limit(4);
    featured = data ?? [];
  } catch {}
  const lines = String(c.heading).split(/(?<=[.!?])\s+/);

  return (
    <main id="main">
      <section className="page-shell hero-section">
        <div className="hero-split">
          <div>
            <p className="page-kicker">{c.eyebrow}</p>
            <h1 className="display-xl hero-title">
              {lines.map((l, i) => <span key={i} className={i === 1 ? 'hero-line-accent' : undefined}>{l}</span>)}
            </h1>
          </div>
          <HeroGraphic />
        </div>
        <div className="hero-row">
          <p className="lead hero-copy">{c.description}</p>
          <div className="hero-actions">
            <a href="/contact" className="btn btn-primary">{c.cta1} <span aria-hidden="true">↗</span></a>
            <a href="/work" className="text-link">{c.cta2} <span>→</span></a>
          </div>
        </div>
        <p className="hero-index">{c.availability}</p>
        <FlowHero />
      </section>

      <section className="page-shell py-16">
        <p className="eyebrow">Where the busywork hides</p>
        <h2 className="display-md mt-4 max-w-2xl">Pick a process. See what changes.</h2>
        <ProblemSolver />
      </section>

      <section className="page-shell py-16">
        <div className="section-heading-row">
          <div><p className="eyebrow">Selected work</p><h2 className="display-md mt-4">Systems I&rsquo;ve designed and built.</h2></div>
          <a href="/work" className="text-link">All projects <span>↗</span></a>
        </div>
        {featured.length > 0
          ? <div className="work-list">{featured.map((p, i) => <WorkRow key={p.id} p={p} index={i + 1} />)}</div>
          : <p className="body-copy mt-8">Case studies are being prepared. Please check back soon.</p>}
      </section>

      <section className="page-shell py-12">
        <div className="section-rule pt-10">
          <p className="eyebrow">How I work</p>
          <div className="process-row mt-6">
            {[['01', 'Understand', 'Learn the current process, the people, and the pain points.', 'understand'], ['02', 'Map', 'Find the right steps, decisions, and handoffs.', 'map'], ['03', 'Build & test', 'Connect the tools, then check the edge cases.', 'build'], ['04', 'Document', 'Hand over something that is easy to maintain.', 'document']].map(([n, t, d, icon]) => (
              <article className="process-step" key={n}><span className="process-icon"><Icon name={icon} /></span><span className="section-number">{n}</span><h3>{t}</h3><p>{d}</p></article>))}
          </div>
        </div>
      </section>

      <div className="page-shell"><CtaBand eyebrow="Ready when you are" heading={c.closingHeading} body={c.closingText} label="Start a conversation" /></div>
    </main>
  );
}

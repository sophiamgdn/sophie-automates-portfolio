import CtaBand from '@/components/CtaBand';
import type { Metadata } from 'next';
import { sb } from '@/lib/supabase/server';
import { getContent } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Workflow automation, application integrations, and practical digital solutions.',
  alternates: { canonical: '/services' },
};
export const revalidate = 60;

const fallback = {
  eyebrow: 'What I can help with',
  heading: 'Make the work behind your business work better.',
  intro: 'Practical systems that reduce repetitive work, connect the tools you already use, and make everyday processes easier to manage.',
  closingHeading: 'Not sure where to start?',
  closingText: 'Tell me about the process you want to improve. We can work out a practical next step together.'
};

export default async function Services() {
  const [content, result] = await Promise.all([
    getContent('services_page', fallback),
    (async () => { try { const s = await sb(); return await s.from('services').select('*').eq('visible', true).order('sort'); } catch { return { data: [] as any[] }; } })()
  ]);
  const services = result.data ?? [];
  return <main id="main" className="page-shell">
    <section className="page-intro">
      <div className="page-intro-grid">
        <div><p className="eyebrow">{content.eyebrow}</p><h1 className="display-lg mt-5 max-w-4xl">{content.heading}</h1></div>
        <p className="page-intro-copy">{content.intro}</p>
      </div>
    </section>
    <section className="service-list">
      {services.map((service: any, i: number) => <article key={service.id} className="service-item">
        <span className="section-number">0{i + 1}</span>
        <h2>{service.title}</h2>
        <div><p>{service.description}</p>{service.features?.length > 0 && <div className="service-features">{service.features.map((f: string) => <span key={f} className="service-feature">{f}</span>)}</div>}</div>
        <a href="/contact" className="service-cta">{service.cta || 'Discuss this service'} ↗</a>
      </article>)}
      {services.length === 0 && <div className="py-12"><p className="body-copy max-w-xl">Service details are being prepared. Get in touch to discuss workflow automation, connected systems, and practical digital solutions.</p><a href="/contact" className="text-link mt-6">Discuss a project <span>↗</span></a></div>}
    </section>
    <CtaBand eyebrow="A good place to begin" heading={content.closingHeading} body={content.closingText} label="Tell me about it" />
  </main>;
}

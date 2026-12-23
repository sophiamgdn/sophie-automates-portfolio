import type { Metadata } from 'next';
import { getContent } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Sophia Magadan, her approach to workflow automation, and the tools she works with.',
  alternates: { canonical: '/about' },
};
export const revalidate = 60;

const fallback = {
  eyebrow: 'A little about me',
  heading: 'I enjoy making complicated work feel simpler.',
  intro: 'I’m Sophia, an automation and workflow specialist with a background in computer engineering and a strong interest in building thoughtful, practical digital systems.',
  storyHeading: 'How I approach the work',
  story: 'I start by understanding the process: what happens, where information gets stuck, and which repetitive steps can be improved. From there, I design workflows that are clear, maintainable, and useful to the people who rely on them.',
  toolsHeading: 'Tools I work with',
  tools: 'Zapier, Make.com, Asana, Gmail, Google Sheets, Google Workspace, Xero, Gemini AI, Figma',
  closing: 'I’m open to remote opportunities, freelance projects, and long-term collaborations.'
};

export default async function About() {
  const c = await getContent('about_page', fallback);
  const tools = (c.tools || '').split(',').map((x: string) => x.trim()).filter(Boolean);
  return <main id="main" className="page-shell">
    <section className="about-hero">
      <div>
        <p className="eyebrow">{c.eyebrow}</p>
        <h1 className="display-lg mt-5">{c.heading}</h1>
        <p className="lead mt-7">{c.intro}</p>
        <p className="mt-8 text-sm text-muted">Cebu, Philippines · Working remotely</p>
      </div>
      <div className="about-monogram" aria-label="Sophia Kyla Magadan monogram"><span>SK.</span></div>
    </section>
    <section className="about-story-grid">
      <div><p className="eyebrow">01 / Philosophy</p><h2 className="mt-4 text-4xl">{c.storyHeading}</h2></div>
      <p>{c.story}</p>
    </section>
    <section className="about-story-grid">
      <div><p className="eyebrow">02 / Toolkit</p><h2 className="mt-4 text-4xl">{c.toolsHeading}</h2></div>
      <div><div className="tools-cloud">{tools.map((tool: string) => <span key={tool} className="tool-chip">{tool}</span>)}</div><p className="mt-6 text-sm leading-6 text-muted">The tools are only part of the work. Understanding the process, designing clear logic, and documenting the result matter just as much.</p></div>
    </section>
    <section className="about-note">{c.closing}</section>
    <div className="mt-8"><a href="/contact" className="text-link">Let&rsquo;s work together <span>↗</span></a></div>
  </main>;
}

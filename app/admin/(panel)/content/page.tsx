import { sb } from '@/lib/supabase/server';
import { saveContentFields } from '../../actions';
export const metadata = { title: 'Page content & SEO', robots: { index: false } };
const defaults: Record<string, any> = {
  home: {eyebrow:'AI Automation & Workflow Specialist',heading:'Better workflows. Less busywork. More room to grow.',description:'I help businesses simplify operations, automate repetitive processes, and connect the tools they already use through practical workflow automation and AI-powered solutions.',cta1:'Let’s work together',cta2:'Explore my work',availability:'Available for freelance projects, remote opportunities, and long-term collaborations.',closingHeading:'Have a process that could work better?',closingText:'Tell me what you’re trying to improve and we can work out how to make it happen.'},
  about_page: {eyebrow:'A little about me',heading:'I enjoy making complicated work feel simpler.',intro:'I’m Sophia, an automation and workflow specialist with a background in computer engineering and a strong interest in building thoughtful, practical digital systems.',storyHeading:'How I approach the work',story:'I start by understanding the process: what happens, where information gets stuck, and which repetitive steps can be improved. From there, I design workflows that are clear, maintainable, and useful to the people who rely on them.',toolsHeading:'Tools I work with',tools:'Zapier, Make.com, Asana, Gmail, Google Sheets, Google Workspace, Xero, Gemini AI, Figma',closing:'I’m open to remote opportunities, freelance projects, and long-term collaborations.'},
  services_page: {eyebrow:'What I can help with',heading:'Make the work behind your business work better.',intro:'Practical systems that reduce repetitive work, connect the tools you already use, and make everyday processes easier to manage.',closingHeading:'Not sure where to start?',closingText:'Tell me about the process you want to improve. We can work out a practical next step together.'},
  seo: {siteTitle:'Sophia Kyla Magadan | AI Automation & Workflow Specialist',description:'I help businesses automate repetitive tasks, connect applications, and build practical workflow solutions.',ogImage:'',twitterHandle:''}
};
const TITLES: Record<string, string> = { home: 'Homepage', about_page: 'About page', services_page: 'Services page', seo: 'SEO & social sharing' };
const human = (k: string) => k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

export default async function ContentAdmin({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const q = await searchParams;
  const s = await sb();
  const { data } = await s.from('site_content').select('key,value');
  const saved = Object.fromEntries((data ?? []).map((x: any) => [x.key, x.value]));
  return (
    <main className="py-8">
      <h1 className="font-serif text-4xl">Pages &amp; SEO</h1>
      <p className="mt-2 text-muted">Edit the words on your public pages. Changes appear after you save.</p>
      {q.error && <p role="alert" className="notice notice-error">{q.error}</p>}
      <div className="mt-6 space-y-6">
        {Object.entries(defaults).map(([key, fallback]) => {
          const values: Record<string, any> = { ...fallback, ...(saved[key] ?? {}) };
          return (
            <form key={key} action={saveContentFields} className="admin-form">
              <input type="hidden" name="key" value={key} />
              <fieldset className="stack">
                <legend>{TITLES[key] ?? key}</legend>
                {Object.keys(fallback).map((f) => {
                  const v = String(values[f] ?? '');
                  const long = v.length > 90 || /intro|text|story|description/i.test(f);
                  return <label key={f}>{human(f)}{long ? <textarea className="field" name={f} rows={4} defaultValue={v} /> : <input className="field" name={f} defaultValue={v} />}</label>;
                })}
              </fieldset>
              <div className="admin-savebar"><button className="btn btn-primary">Save {TITLES[key] ?? key}</button>{q.saved === key && <span role="status" className="notice-inline">Saved.</span>}</div>
            </form>);
        })}
      </div>
    </main>
  );
}

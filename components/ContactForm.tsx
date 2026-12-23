'use client';
import { useEffect, useState } from 'react';
import Script from 'next/script';

const KINDS = ['Business workflow automation', 'AI-powered automation', 'CRM and lead management', 'Application integrations', 'Workflow audit and optimization', 'UI/UX design', 'Software development', 'Freelance collaboration', 'Remote employment opportunity', 'Other'];
const BUDGETS = ['Under $100', '$100–$300', '$300–$500', '$500–$1,000', '$1,000+', 'Not sure yet'];
const SITEKEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const [token, setToken] = useState('');
  useEffect(() => { (window as any).onTurnstile = (t: string) => setToken(t); }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, token }) });
      if (r.ok) setState('done');
      else { setMsg((await r.json().catch(() => ({}))).error ?? 'Something went wrong. Please email me directly.'); setState('error'); }
    } catch {
      setMsg('Unable to send right now. Please email me directly.');
      setState('error');
    }
  }
  if (state === 'done') return <div role="status" className="contact-form"><p className="eyebrow">Message received</p><h2 className="mt-4 font-serif text-3xl">Thank you for reaching out.</h2><p className="body-copy mt-3">I&rsquo;ll review your inquiry and get back to you as soon as possible.</p></div>;
  return (
    <form onSubmit={submit} className="contact-form space-y-4">
      <h2 className="contact-form-heading">A few details to get us started.</h2>
      <label className="block text-xs uppercase tracking-[.1em] text-muted">Name<input name="name" required className="field mt-2 normal-case tracking-normal" placeholder="Your name" autoComplete="name" /></label>
      <label className="block text-xs uppercase tracking-[.1em] text-muted">Email address<input name="email" type="email" required className="field mt-2 normal-case tracking-normal" placeholder="Your email address" autoComplete="email" /></label>
      <label className="block text-xs uppercase tracking-[.1em] text-muted">Company or business · optional<input name="company" className="field mt-2 normal-case tracking-normal" /></label>
      <label className="block text-xs uppercase tracking-[.1em] text-muted">What are you looking for?
        <select name="kind" required className="field mt-2 normal-case tracking-normal" defaultValue="">
          <option value="" disabled>Choose one</option>{KINDS.map((k) => <option key={k}>{k}</option>)}</select></label>
      <label className="block text-xs uppercase tracking-[.1em] text-muted">Estimated budget · optional
        <select name="budget" className="field mt-2 normal-case tracking-normal" defaultValue="">
          <option value="">Not specified</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select></label>
      <label className="block text-xs uppercase tracking-[.1em] text-muted">Tell me about your project
        <textarea name="message" required minLength={10} rows={5} className="field mt-2 normal-case tracking-normal" placeholder="Describe the business, process, or kind of support you have in mind." /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {SITEKEY && (<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer /><div className="cf-turnstile" data-sitekey={SITEKEY} data-callback="onTurnstile" /></>)}
      {state === 'error' && <p role="alert" className="text-sm text-red-700">{msg}</p>}
      <button disabled={state === 'sending'} className="btn btn-primary w-full">{state === 'sending' ? 'Sending…' : 'Send inquiry'} <span>↗</span></button>
      <p className="text-[10px] leading-5 text-muted">Your details are used only to respond to this inquiry.</p>
    </form>
  );
}

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { serviceClient } from '@/lib/supabase/server';

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(200).optional().default(''),
  kind: z.string().trim().min(1).max(100),
  budget: z.string().trim().max(50).optional().default(''),
  message: z.string().trim().min(10).max(5000),
  website: z.string().optional(),
  token: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please check the form fields and try again.' }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  const secret = process.env.TURNSTILE_SECRET;
  if (secret) {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: d.token ?? '' }) });
    if (!(await r.json()).success) return NextResponse.json({ error: 'Spam check failed. Please try again.' }, { status: 400 });
  }
  const { error } = await serviceClient().from('inquiries').insert({ name: d.name, email: d.email, company: d.company, kind: d.kind, budget: d.budget, message: d.message });
  if (error) return NextResponse.json({ error: 'Could not save your message. Please email me directly.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}

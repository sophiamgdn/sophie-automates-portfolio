# What changed in this version
Redesign + real content. Database schema, admin, auth, contact API and SEO are unchanged.
1. Copy these files over your project (keep your .env.local). Run `npm install` then `npm run dev`.
2. In Supabase SQL Editor run `supabase/seed-content.sql` once (safe to re-run).
3. Open /admin/projects. Every project is Draft + unverified. Review each one, tick "Content verified", set Published.
4. Search the text for "[TO CONFIRM BEFORE PUBLISHING" and replace each note with what you actually tested.
New/changed: components/FlowHero, ProblemSolver, WorkRow, RichBody, CaseRail; app/page.tsx, app/work/*, app/globals.css, tailwind.config.ts.

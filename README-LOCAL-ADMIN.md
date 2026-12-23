# Local development and admin notes

## Run locally
1. Copy `.env.example` to `.env.local` and fill in the Supabase URL, publishable/anon key, and server-only service role key.
2. Set `NEXT_PUBLIC_SITE_URL=http://localhost:3000` for local development.
3. Run `npm install`, then `npm run dev`.
4. Open http://localhost:3000.

## Supabase setup
- If this is a fresh project, run `supabase/schema.sql` in the Supabase SQL Editor.
- If the original schema was already applied, run `supabase/admin-fix.sql` once to add the admin self-read policy.
- Create an Auth user in Supabase Authentication.
- Add that user's UUID to `public.admins` using the SQL comment/example at the bottom of `schema.sql`.
- Optional: run `supabase/seed-drafts.sql` to create five unverified draft project records. It does not publish them.

## Admin pages
- `/admin` dashboard
- `/admin/projects` project and case-study editor
- `/admin/services` service editor
- `/admin/content` homepage, About, Services page copy, and SEO defaults
- `/admin/media` image uploads
- `/admin/inquiries` inquiry status management
- `/api/admin/export` authenticated JSON export

The service role key must only exist in `.env.local` on the server and in your hosting provider's server environment. Never commit `.env.local` or expose the service role key in browser code.

## Important
The five starter records are deliberately `draft` and `verified = false`. Review and substantiate every project detail before changing either flag or publishing.

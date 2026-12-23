# v3 upgrade notes

## 1. Database (do this first)
In Supabase > SQL Editor run `supabase/migrations/003_content_blocks.sql`. It adds the `content_blocks` column the visual case study builder needs.
(New installs: `schema.sql` already includes it.) Optionally run `supabase/seed-content.sql` for starter content.

## 2. Run
`npm install` then `npm run dev` (keep your `.env.local`).

## 3. What changed
- Admin: dashboard restored at /admin; Projects list; one editor per project (/admin/projects/new and /admin/projects/<id>) with categories, cover upload, media suggestions, SEO, preview, duplicate, archive, delete.
- Fixed: the project form had two fields named `content_blocks` (a JSON box and the visual builder), so builder edits could be ignored. There is now only the visual builder.
- Fixed: categories were never saved, so the Work filters could not work for new projects.
- Publishing requires "Content verified". Errors show on the page instead of a crash screen.
- Older fixed sections can be converted into blocks with one click.
- Pages & SEO and Media now use real form fields (no JSON). Uploads allow PNG/JPG/WebP/GIF/AVIF only (SVG blocked for safety).
- About page no longer lists n8n as a current tool.
- Design: new system (floating pill header, iOS-style bottom tab bar on mobile, inset grouped lists, segmented controls, dark workflow console). Contrast verified for WCAG 2.2 AA; body text 17px, minimum UI text 12-13px, 44px touch targets, visible focus rings, reduced-motion support.

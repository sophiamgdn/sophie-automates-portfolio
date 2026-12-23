# Portfolio redesign notes

This archive contains a visual redesign of the existing Sophia portfolio application.

## Design direction
Editorial luxury meets modern technology:
- Warm ivory, charcoal, stone, muted blue, and restrained dusty-pink accents
- Editorial serif headlines paired with clean sans-serif body typography
- Asymmetric grids, thin rules, refined labels, and more deliberate whitespace
- Custom CSS workflow illustration (no external image dependency)
- Responsive navigation and page layouts

## Updated areas
- Shared public site chrome: navigation, responsive mobile navigation, footer
- Homepage
- Work archive and project cards
- Individual case-study pages
- Services page
- About page
- Contact page and contact form presentation
- Admin shell and sign-in presentation
- Global design tokens and responsive styles

## Preserved
- Supabase server integration and queries
- Authentication and admin authorization
- Admin server actions and content editors
- Contact API and inquiry submission
- Supabase Storage media upload flow
- SEO metadata, sitemap, robots, JSON-LD, and existing database schema
- Existing Next.js Server Action body size configuration (10 MB)

## Important
No database migrations or seed changes are included. Your `.env.local` is intentionally excluded; keep your existing local environment file.

The archive was inspected and edited, but a production build was not run here because this ZIP does not include `node_modules`. After extracting into your working folder, install dependencies if needed and run:

```powershell
npm install
npx tsc --noEmit
npm run dev
```

Review the public pages and admin pages locally. Then run `npm run build` once the visual review is complete.

-- Run once in Supabase: SQL Editor > New query > paste > Run
create extension if not exists pgcrypto;

create table admins (id uuid primary key references auth.users on delete cascade);
create function is_admin() returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from admins where id = auth.uid()) $$;

create table categories (id uuid primary key default gen_random_uuid(), name text unique not null, slug text unique not null, sort int default 0);
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text unique not null, summary text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  featured boolean default false, verified boolean default false,
  project_type text, project_date date, tools text[] default '{}',
  cover_url text, cover_alt text, video_url text, external_url text,
  content_blocks jsonb not null default '[]'::jsonb,
  seo_title text, seo_description text, og_image text,
  created_at timestamptz default now(), updated_at timestamptz default now());
create table project_categories (
  project_id uuid references projects on delete cascade,
  category_id uuid references categories on delete cascade,
  primary key (project_id, category_id));
create table project_sections (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects on delete cascade,
  key text not null, title text not null, body text default '',
  sort int default 0, visible boolean default true);
create table services (
  id uuid primary key default gen_random_uuid(), title text not null, description text,
  features text[] default '{}', cta text, sort int default 0, visible boolean default true);
create table site_content (key text primary key, value jsonb not null default '{}', updated_at timestamptz default now());
create table media (id uuid primary key default gen_random_uuid(), path text not null, alt text, created_at timestamptz default now());
create table inquiries (
  id uuid primary key default gen_random_uuid(), name text not null, email text not null,
  company text, kind text, budget text, message text not null,
  status text not null default 'new' check (status in ('new','in_progress','replied','archived')),
  created_at timestamptz default now());
create table audit_log (id bigserial primary key, actor uuid, action text, detail jsonb, created_at timestamptz default now());

-- Row-level security: everything locked, then opened deliberately
alter table admins enable row level security;
create policy "admins can read own membership" on admins for select to authenticated using (id = auth.uid());
do $$ declare t text; begin
  foreach t in array array['categories','projects','project_categories','project_sections','services','site_content','media','inquiries','audit_log'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "admin all" on %I for all using (is_admin()) with check (is_admin())', t);
  end loop; end $$;

create policy "public read categories" on categories for select using (true);
create policy "public read published projects" on projects for select using (status = 'published');
create policy "public read project_categories" on project_categories for select
  using (exists (select 1 from projects p where p.id = project_id and p.status = 'published'));
create policy "public read visible sections" on project_sections for select
  using (visible and exists (select 1 from projects p where p.id = project_id and p.status = 'published'));
create policy "public read services" on services for select using (visible);
create policy "public read content" on site_content for select using (true);
create policy "public read media" on media for select using (true);
-- inquiries: NO public policy. The contact API inserts with the server-only service key.

-- Image storage
insert into storage.buckets (id, name, public) values ('media','media',true) on conflict do nothing;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media admin write" on storage.objects for all
  using (bucket_id = 'media' and is_admin()) with check (bucket_id = 'media' and is_admin());

insert into categories (name, slug, sort) values
 ('Business Automation','business-automation',1),('AI Automation','ai-automation',2),
 ('CRM & Lead Management','crm-lead-management',3),('Application Integrations','application-integrations',4),
 ('UI/UX Design','ui-ux-design',5),('Software Development','software-development',6),
 ('Engineering & Research','engineering-research',7);

-- After creating your user in Authentication > Users, run (with your email):
-- insert into admins (id) select id from auth.users where email = 'YOUR-EMAIL';

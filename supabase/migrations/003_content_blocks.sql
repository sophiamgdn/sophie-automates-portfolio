-- Run once in the Supabase SQL Editor (safe to re-run). Needed by the visual case study builder.
alter table projects add column if not exists content_blocks jsonb not null default '[]'::jsonb;

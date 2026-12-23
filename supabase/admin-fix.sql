-- Run this once in Supabase SQL Editor if schema.sql has already been applied.
-- Allows an authenticated user to read only their own admin membership row.
-- All other admin table operations remain restricted by RLS.
create policy "admins can read own membership"
on public.admins for select
to authenticated
using (id = auth.uid());

-- If you already ran a version of schema.sql that did not include this policy,
-- this migration adds the minimum permission required by the admin layout and export.

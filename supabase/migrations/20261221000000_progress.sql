-- Sync: one row of progress per signed-in learner. Recorded from the live database, 21 Dec 2026.
-- Additive only: creates what is missing. Nothing existing is altered, dropped or
-- deleted, and nothing here deletes a row. Safe to run twice. On the live database it changes nothing.
-- Compared with the live database on: 22 Dec 2026 (check file: hard_stops_pass true, 1 row, 64,900 bytes).
-- Live also has: the foreign key ON DELETE CASCADE (an account deleted in Auth takes its row along),
-- no default on state, and trigger progress_touch (BEFORE INSERT OR UPDATE, touch_progress()) that sets
-- updated_at. The trigger is not created here; it exists live and this file does not touch it.
-- Applied 22 Dec 2026 after Push B (v757): changed nothing; the re-run check was identical. Security advisor:
-- only "leaked password protection disabled" (Auth setting; sign-in is by emailed code).
--
-- pg_policies prints the source expression ((select auth.uid()) = user_id) as
-- (( SELECT auth.uid() AS uid) = user_id); supabase/checks/progress.sql expects that form.
-- Supabase's default table grants to anon, authenticated and service_role are expected.
-- Row level security gives anon zero rows: no policy here is for anon. Nothing is granted or revoked.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' and cmd in ('SELECT', 'ALL')) then
    create policy "own progress: select" on public.progress for select to authenticated
      using ((select auth.uid()) = user_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' and cmd in ('INSERT', 'ALL')) then
    create policy "own progress: insert" on public.progress for insert to authenticated
      with check ((select auth.uid()) = user_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' and cmd in ('UPDATE', 'ALL')) then
    create policy "own progress: update" on public.progress for update to authenticated
      using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
  end if;
end $$;

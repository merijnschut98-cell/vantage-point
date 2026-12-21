-- Sync: one row of progress per signed-in learner. Recorded from the live database, 21 Dec 2026.
-- Additive only: creates what is missing. Nothing existing is altered, dropped or
-- deleted, and nothing here deletes a row. Safe to run twice. On the live database it changes nothing.
-- Compared with the live database on: NOT YET (integrator fills this in)

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id),
  state jsonb not null default '{}'::jsonb,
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

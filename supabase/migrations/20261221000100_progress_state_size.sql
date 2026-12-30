-- A size limit on a synced row, so that one account cannot fill the database.
-- Applied 22 Dec 2026 after Push B (v757). Before: no progress_state_size, largest row 64,900 bytes. After: the
-- only change in the check is CHECK ((octet_length((state)::text) <= 8388608)).
-- Limits octet_length(state::text) to 8388608 bytes (8 MiB). jsonb::text is about 10 percent
-- longer than the JSON the app sends.
-- Additive and safe to run twice: the constraint is added only when none has this name. No row is
-- changed or deleted; if a row is already over the limit, the statement fails and changes nothing.
-- The only way back is a manual change by hand, which this repo's lint forbids in a migration:
--   alter table public.progress drop constraint progress_state_size

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'progress_state_size' and conrelid = 'public.progress'::regclass) then
    alter table public.progress add constraint progress_state_size check (octet_length(state::text) <= 8388608);
  end if;
end $$;

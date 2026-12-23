-- Read-only: what the live database says about public.progress. One statement, one row,
-- so an SQL editor or an execute_sql call shows all of it. Catalogue facts, plus one
-- row count and size. No row content.
--
-- Run it inside a read-only transaction: begin read only; ... rollback;
--
-- hard_stops_pass  must be true, or nothing is applied. checks shows which part failed.
-- must_be_identical  run before and after a migration: this part must not change.
-- may_differ  live numbers that move whenever a learner syncs. Not part of the comparison.
--
-- Expected policy expressions are written the way pg_policies prints them: the source
-- ((select auth.uid()) = user_id) comes back as (( SELECT auth.uid() AS uid) = user_id).
--
-- Grants: Supabase gives anon, authenticated and service_role table privileges by
-- default. Those pass. A PUBLIC entry, another grantee, another grantor, or a grant
-- option held by anon or authenticated does not.

select jsonb_build_object(
  'hard_stops_pass',
    k.three_policies and k.policies_as_expected and k.no_anon_or_public_policy
    and k.no_delete_or_all_policy and k.rls_enabled and k.no_bypass_rls and k.grants_as_expected
    and k.updated_at_renewed,

  'checks', jsonb_build_object(
    'exactly_three_policies', k.three_policies,
    'every_policy_as_expected', k.policies_as_expected,
    'no_policy_names_anon_or_public', k.no_anon_or_public_policy,
    'no_delete_or_all_policy', k.no_delete_or_all_policy,
    'row_level_security_enabled', k.rls_enabled,
    'anon_and_authenticated_cannot_bypass_rls', k.no_bypass_rls,
    'grants_as_expected', k.grants_as_expected,
    'updated_at_renewed', k.updated_at_renewed
  ),

  'must_be_identical', jsonb_build_object(
    'policy_items', k.policy_items,

    'policies', (
      select jsonb_agg(jsonb_build_object('policyname', policyname, 'permissive', permissive,
        'cmd', cmd, 'roles', roles, 'qual', qual, 'with_check', with_check) order by cmd, policyname)
      from pg_policies
      where schemaname = 'public' and tablename = 'progress'),

    'rls', (
      select jsonb_build_object('relrowsecurity', relrowsecurity, 'relforcerowsecurity', relforcerowsecurity)
      from pg_class
      where oid = 'public.progress'::regclass),

    'roles', (
      select jsonb_agg(jsonb_build_object('rolname', rolname, 'rolbypassrls', rolbypassrls) order by rolname)
      from pg_roles
      where rolname in ('anon', 'authenticated')),

    'grants', (
      select jsonb_agg(jsonb_build_object(
        'grantor', pg_get_userbyid(a.grantor),
        'grantee', case when a.grantee = 0 then 'PUBLIC' else pg_get_userbyid(a.grantee)::text end,
        'privilege', a.privilege_type,
        'grant_option', a.is_grantable)
        order by a.grantee, a.privilege_type, a.grantor)
      from pg_class c, lateral aclexplode(coalesce(c.relacl, acldefault('r', c.relowner))) a
      where c.oid = 'public.progress'::regclass),

    'relacl', (
      select relacl::text
      from pg_class
      where oid = 'public.progress'::regclass),

    'columns', (
      select jsonb_agg(jsonb_build_object('column_name', column_name, 'data_type', data_type,
        'is_nullable', is_nullable, 'column_default', column_default) order by ordinal_position)
      from information_schema.columns
      where table_schema = 'public' and table_name = 'progress'),

    'constraints', (
      select jsonb_agg(jsonb_build_object('conname', conname, 'contype', contype,
        'definition', pg_get_constraintdef(oid)) order by conname)
      from pg_constraint
      where conrelid = 'public.progress'::regclass),

    'triggers', (
      select jsonb_agg(jsonb_build_object('tgname', tgname, 'tgenabled', tgenabled,
        'definition', pg_get_triggerdef(oid), 'function', pg_get_functiondef(tgfoid)) order by tgname)
      from pg_trigger
      where tgrelid = 'public.progress'::regclass and not tgisinternal)
  ),

  'may_differ', (
    select jsonb_build_object('rows', count(*), 'largest_state_bytes', max(octet_length(state::text)))
    from public.progress)
) as progress_check
from (
  select
    (select count(*) = 3
      from pg_policies
      where schemaname = 'public' and tablename = 'progress') as three_policies,

    i.items as policy_items,

    (select bool_and((item ->> 'pass')::boolean)
      from jsonb_array_elements(i.items) as item) as policies_as_expected,

    not exists (
      select 1 from pg_policies
      where schemaname = 'public' and tablename = 'progress'
        and roles && array['anon', 'public']::name[]) as no_anon_or_public_policy,

    not exists (
      select 1 from pg_policies
      where schemaname = 'public' and tablename = 'progress'
        and cmd in ('DELETE', 'ALL')) as no_delete_or_all_policy,

    (select relrowsecurity
      from pg_class
      where oid = 'public.progress'::regclass) as rls_enabled,

    -- The app writes only onto the updated_at it saw, and never sends one itself: without this
    -- trigger (for each row, before, insert and update: tgtype 23) a write could replace newer progress.
    -- Its function must only set updated_at to the time and return the row. Strict on purpose: another
    -- harmless wording stops here too; read the function under triggers, then add that wording.
    exists (
      select 1 from pg_trigger t
      where t.tgrelid = 'public.progress'::regclass and t.tgname = 'progress_touch'
        and t.tgenabled in ('O', 'A') and t.tgtype = 23
        and t.tgqual is null and t.tgattr::text = ''
        and (select p.prosrc ~* '^\s*begin\s+new\.updated_at\s*:?=\s*(now|clock_timestamp)\(\)\s*\u003b\s*return\s+new\s*\u003b\s*end\s*\u003b?\s*$'
          from pg_proc p where p.oid = t.tgfoid))
    -- A later trigger could put the old value back.
    and (select count(*) = 1 from pg_trigger t
      where t.tgrelid = 'public.progress'::regclass and not t.tgisinternal) as updated_at_renewed,

    (select count(*) = 2
      from pg_roles
      where rolname in ('anon', 'authenticated') and not rolbypassrls) as no_bypass_rls,

    not exists (
      select 1
      from pg_class c, lateral aclexplode(coalesce(c.relacl, acldefault('r', c.relowner))) a
      where c.oid = 'public.progress'::regclass
        and (
          a.grantee = 0
          or pg_get_userbyid(a.grantee) not in ('postgres', 'supabase_admin', 'anon', 'authenticated', 'service_role')
          or pg_get_userbyid(a.grantor) not in ('postgres', 'supabase_admin')
          or a.privilege_type not in ('SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER', 'MAINTAIN')
          or (a.is_grantable and pg_get_userbyid(a.grantee) in ('anon', 'authenticated'))
        )) as grants_as_expected
  from (
    select jsonb_agg(jsonb_build_object(
      'policy', e.name,
      'expected_qual', e.qual,
      'expected_with_check', e.with_check,
      'pass', coalesce(
        p.cmd = e.cmd
        and p.permissive = 'PERMISSIVE'
        and p.roles = array['authenticated']::name[]
        and p.qual is not distinct from e.qual
        and p.with_check is not distinct from e.with_check, false))
      order by e.name) as items
    from (values
      ('own progress: select', 'SELECT', '(( SELECT auth.uid() AS uid) = user_id)', null),
      ('own progress: insert', 'INSERT', null, '(( SELECT auth.uid() AS uid) = user_id)'),
      ('own progress: update', 'UPDATE', '(( SELECT auth.uid() AS uid) = user_id)', '(( SELECT auth.uid() AS uid) = user_id)')
    ) as e(name, cmd, qual, with_check)
    left join pg_policies p
      on p.schemaname = 'public' and p.tablename = 'progress' and p.policyname = e.name
  ) as i
) as k;

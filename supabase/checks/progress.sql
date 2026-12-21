-- Read-only: what the live database says about public.progress. Catalogue queries
-- and one size summary, no row content. Run before and after a migration and compare.

-- Columns and defaults
select column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public' and table_name = 'progress'
order by ordinal_position;

-- Row level security: enabled, and forced for the owner too
select relrowsecurity, relforcerowsecurity
from pg_class
where oid = 'public.progress'::regclass;

-- Every policy
select policyname, permissive, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public' and tablename = 'progress'
order by cmd, policyname;

-- Table grants per role
select grantee, privilege_type, is_grantable
from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'progress'
order by grantee, privilege_type;

-- The same grants as stored (the view above leaves out grants to PUBLIC)
select relacl
from pg_class
where oid = 'public.progress'::regclass;

-- Constraints, including the foreign key's delete rule
select conname, contype, pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid = 'public.progress'::regclass
order by conname;

-- Triggers
select tgname, tgenabled, pg_get_triggerdef(oid) as definition
from pg_trigger
where tgrelid = 'public.progress'::regclass and not tgisinternal
order by tgname;

-- Rows and the largest state in bytes
select count(*), max(octet_length(state::text))
from public.progress;

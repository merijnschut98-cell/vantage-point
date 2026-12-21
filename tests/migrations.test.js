import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// Database changes are applied to a live project, so the SQL is linted here:
// migrations only add, new tables are locked down, and the check files only read.
const root = new URL('../supabase/', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
// Comments may talk about what the SQL does not do, so they are not linted.
const code = (sql) => sql.replace(/--.*$/gm, '').toLowerCase();
const flat = (sql) => code(sql).replace(/\s+/g, ' ').trim();
const migrations = () => {
  const files = readdirSync(new URL('migrations/', root)).filter((f) => f.endsWith('.sql')).sort();
  assert.ok(files.length, 'no migration found');
  return files;
};

const forbidden = [
  /\bdrop\b/, /\btruncate\b/, /\bdelete\s+from\b/, /\balter\s+policy\b/,
  /\bdisable\s+row\s+level\b/, /\bno\s+force\s+row\s+level\b/, /\bcreate\s+or\s+replace\s+table\b/,
  /\bto\s+[^;()]*\b(anon|public)\b/, // also catches "to authenticated, anon"
  /\balter\s+table\b[^;]*\balter\s+column\b/,
  /\busing\s*\(\s*true\s*\)/, /\bwith\s+check\s*\(\s*true\s*\)/,
  /\bupdate\b[^;]*\bset\b/, /\brename\b/, /\bgrant\b/,
];

// What is wrong with a migration's SQL text; empty when nothing is.
function problems(text) {
  const sql = code(text);
  const found = forbidden.filter((rule) => rule.test(sql)).map(String);
  for (const [policy] of sql.matchAll(/\bcreate\s+policy\b[^;]*/g)) {
    if (!policy.includes('auth.uid()')) found.push(`policy without auth.uid(): ${policy}`);
  }
  return found;
}

// A check file is one SELECT that writes nothing.
function checkProblems(text) {
  const statements = code(text).split(';').map((s) => s.trim()).filter(Boolean);
  const found = [];
  if (statements.length !== 1) found.push(`${statements.length} statements, not 1`);
  for (const s of statements) {
    if (!/^select\b/.test(s)) found.push(`not a select: ${s}`);
    if (/\binto\b/.test(s)) found.push(`select into: ${s}`);
  }
  return found;
}

test('migrations only add', () => {
  for (const file of migrations()) assert.deepEqual(problems(read(`migrations/${file}`)), [], file);
});

test('the lint catches what a migration must not do', () => {
  const own = '(select auth.uid()) = user_id';
  for (const sql of [
    'drop table public.progress;',
    'truncate public.progress;',
    'delete from public.progress;',
    `alter policy "x" on public.progress using (${own});`,
    'alter table public.progress disable row level security;',
    'alter table public.progress no force row level security;',
    'create or replace table public.progress (id int);',
    `create policy "x" on public.progress for select to authenticated, anon using (${own});`,
    'alter table public.progress alter column state drop default;',
    'create policy "x" on public.progress for select to authenticated using (true);',
    'create policy "x" on public.progress for select to authenticated using (\n  TRUE );',
    'create policy "x" on public.progress for insert to authenticated with check ( true );',
    'create policy "x" on public.progress for select to authenticated using (user_id is not null);',
    "update public.progress set state = '{}'::jsonb;",
    "update only public.progress as p\n  set state = '{}'::jsonb;",
    'alter table public.progress rename to progress_old;',
    'grant all on public.progress to authenticated;',
  ]) assert.notDeepEqual(problems(sql), [], `not caught: ${sql}`);
});

test('the progress migration passes the lint', () => {
  assert.deepEqual(problems(read('migrations/20261221000000_progress.sql')), []);
});

test('every table a migration creates has row level security enabled in the same file', () => {
  for (const file of migrations()) {
    const sql = flat(read(`migrations/${file}`));
    for (const [, table] of sql.matchAll(/create table (?:if not exists )?((?:public\.)?\w+)/g)) {
      assert.ok(table.startsWith('public.'), `${file}: name the schema of ${table}`);
      assert.ok(sql.includes(`alter table ${table} enable row level security`), `${file}: ${table} has no row level security`);
    }
  }
});

test('no key in a migration or a check file', () => {
  const files = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.sql'));
  assert.ok(files.length, 'no SQL found');
  for (const file of files) {
    const sql = read(file);
    for (const key of [/eyJ[A-Za-z0-9_-]{20,}/, /sb_secret_/, /sk-ant-/]) assert.doesNotMatch(sql, key, `${file} holds a key`);
  }
});

test('every check file is one select that only reads', () => {
  const files = readdirSync(new URL('checks/', root)).filter((f) => f.endsWith('.sql'));
  assert.ok(files.includes('progress.sql'), 'no progress check');
  for (const file of files) assert.deepEqual(checkProblems(read(`checks/${file}`)), [], file);
});

test('the check lint catches a second statement, a write and select into', () => {
  for (const sql of [
    'select 1; select 2;',
    'select * into public.copy from public.progress;',
    'delete from public.progress;',
    'with x as (select 1) select * from x;',
    '-- nothing',
  ]) assert.notDeepEqual(checkProblems(sql), [], `not caught: ${sql}`);
});

test('the progress migration records own-row rules for signed-in users only', () => {
  const file = migrations().find((f) => f.endsWith('_progress.sql'));
  assert.ok(file, 'no progress migration');
  const sql = flat(read(`migrations/${file}`));
  assert.ok(sql.includes('create table if not exists public.progress'));
  assert.ok(sql.includes('alter table public.progress enable row level security'));

  // Names and expressions as the live database has them.
  const own = '((select auth.uid()) = user_id)';
  const block = (sql.match(/do \$\$(.*)end \$\$/) || [])[1] || '';
  for (const [cmd, clauses] of [
    ['select', `using ${own}`],
    ['insert', `with check ${own}`],
    ['update', `using ${own} with check ${own}`],
  ]) {
    // Guarded by command, so a second policy for a command is never created.
    const guarded = "if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' "
      + `and cmd in ('${cmd}', 'all')) then create policy "own progress: ${cmd}" on public.progress `
      + `for ${cmd} to authenticated ${clauses}; end if;`;
    assert.ok(block.includes(guarded), `missing or different: ${cmd} policy`);
  }
  assert.equal(sql.match(/create policy/g).length, 3);
  assert.equal(block.match(/create policy/g).length, 3);
  for (const rule of [/for delete/, /for all/, /\bgrant\b/, /\brevoke\b/, /force row level security/, /create or replace/]) {
    assert.doesNotMatch(sql, rule);
  }
});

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

test('migrations only add', () => {
  const forbidden = [
    /\bdrop\b/, /\btruncate\b/, /\bdelete\s+from\b/, /\balter\s+policy\b/,
    /\bdisable\s+row\s+level\b/, /\bcreate\s+or\s+replace\s+table\b/,
    /\bto\s+[^;()]*\b(anon|public)\b/, // also catches "to authenticated, anon"
    /\balter\s+table\b[^;]*\balter\s+column\b/,
  ];
  for (const file of migrations()) {
    const sql = code(read(`migrations/${file}`));
    for (const rule of forbidden) assert.doesNotMatch(sql, rule, `${file} matches ${rule}`);
  }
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

test('the progress check file only reads', () => {
  const statements = code(read('checks/progress.sql')).split(';').map((s) => s.trim()).filter(Boolean);
  assert.ok(statements.length, 'no query found');
  for (const s of statements) assert.match(s, /^select\b/, `not a select: ${s}`);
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

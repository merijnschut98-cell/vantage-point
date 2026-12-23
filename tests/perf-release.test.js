// Release guard (perf wiring plan, F1): the alias table, the module list, the fields and the bank list
// move together, so a release or a rollback cannot be half done.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ALIAS_WAVES } from '../src/content/courses/aliases.js';
import { MODULES, FIELDS, BANKS } from '../src/content/courses/index.js';

const PLAN = JSON.parse(fs.readFileSync(new URL('./fixtures/perf-alias-plan.json', import.meta.url), 'utf8')).rows;
const PERF = ['goals', 'kpis', 'data', 'variation', 'dashboards', 'rhythm', 'behaviour', 'conversation'].map((s) => `perf.${s}`);

// Every problem, each starting with the number of the rule it breaks.
function releaseProblems(waves, modules, plan, banks) {
  const out = [];
  const byId = new Map(modules.map((m) => [m.id, m]));
  const blocks = waves.filter((b) => b && typeof b.wave === 'number' && !b.withdrawn);
  const perform = byId.get('pm.perform');
  for (const row of plan) {
    const mod = byId.get(row.module);
    const block = blocks.find((b) => b.module === row.module);
    if (!mod) { out.push(`1: ${row.module} is not in MODULES`); continue; }
    if ((mod.coming !== true) !== !!block) out.push(`1: ${row.module} is ${mod.coming === true ? 'coming' : 'live'} but ${block ? 'has' : 'has no'} alias block`);
    const inOld = !!perform && perform.lessons.includes(row.old);
    if (block) {
      const target = block.lessons && block.lessons[row.old];
      if (inOld) out.push(`2: ${row.old} is still in pm.perform`);
      if (!target || !(mod.lessons || []).includes(target)) out.push(`2: the target of ${row.old} is not in ${row.module}`);
    } else if (!inOld) out.push(`2: ${row.old} has no block and is not in pm.perform`);
  }
  const all = new Set(plan.map((r) => r.wave)).size;
  const shipped = new Set(blocks.map((b) => b.wave)).size;
  if (!perform !== (shipped === all)) out.push(`3: pm.perform is ${perform ? 'in' : 'not in'} MODULES with ${shipped} of ${all} blocks`);
  if (perform && (perform.retiring === true) !== (shipped > 0)) out.push(`3: pm.perform retiring does not match ${shipped} blocks`);
  if (!byId.has('perf.data')) out.push('4: perf.data is not in MODULES');
  if (plan.some((r) => r.module === 'perf.data')) out.push('4: the alias plan names perf.data');
  const ids = modules.filter((m) => m.subject === 'perf').map((m) => m.id);
  if (ids.join() !== PERF.join()) out.push(`5: the perf modules are ${ids.join(', ') || 'none'}`);
  for (const id of banks) {
    const mod = byId.get(id);
    if (!mod) out.push(`6: bank ${id} has no module`);
    else if (mod.coming === true || mod.retiring === true) out.push(`6: bank ${id} belongs to a module that is ${mod.coming ? 'coming' : 'retiring'}`);
  }
  return out;
}

const problems = (rule, { waves = ALIAS_WAVES, modules = MODULES, plan = PLAN, banks = BANKS } = {}) =>
  releaseProblems(waves, modules, plan, banks).filter((p) => p.startsWith(`${rule}:`));
const edit = (id, change) => MODULES.map((m) => (m.id === id ? { ...m, ...change } : m));
const block1 = { wave: 1, module: 'perf.kpis', seedDue: '2027-01-04', lessons: Object.fromEntries(PLAN.filter((r) => r.wave === 1).map((r) => [r.old, r.new])) };

test('release guard: the shipped lists agree', () => {
  assert.deepEqual(releaseProblems(ALIAS_WAVES, MODULES, PLAN, BANKS), []);
  assert.equal(PLAN.length, 16);
});

test('release guard 1: a module is live exactly when its block ships', () => {
  assert.ok(problems(1, { modules: edit('perf.kpis', { coming: false }) }).some((p) => /perf\.kpis is live but has no/.test(p)));
  assert.ok(problems(1, { waves: [block1] }).some((p) => /perf\.kpis is coming but has/.test(p)));
});

test('release guard 2: a lesson is in pm.perform or in its new module', () => {
  const lessons = MODULES.find((m) => m.id === 'pm.perform').lessons.filter((l) => l !== 'pm.perform.kpis');
  assert.ok(problems(2, { modules: edit('pm.perform', { lessons }) }).some((p) => /pm\.perform\.kpis has no block/.test(p)));
  const early = problems(2, { waves: [block1] });
  assert.ok(early.some((p) => /still in pm\.perform/.test(p)) && early.some((p) => /target of pm\.perform\.kpis/.test(p)), early.join('; '));
});

test('release guard 3: pm.perform is retiring from the first block and gone after the last', () => {
  assert.ok(problems(3, { waves: [block1] }).some((p) => /retiring/.test(p)));
  assert.ok(problems(3, { modules: edit('pm.perform', { retiring: true }) }).length === 1);
  assert.ok(problems(3, { modules: MODULES.filter((m) => m.id !== 'pm.perform') }).some((p) => /not in MODULES with 0/.test(p)));
});

test('release guard 4: perf.data is there and moves no old lesson', () => {
  assert.ok(problems(4, { modules: MODULES.filter((m) => m.id !== 'perf.data') }).some((p) => /not in MODULES/.test(p)));
  assert.ok(problems(4, { plan: [...PLAN, { wave: 1, module: 'perf.data', old: 'pm.perform.kpis', new: 'perf.data.x' }] }).some((p) => /names perf\.data/.test(p)));
});

test('release guard 5: exactly the eight perf modules', () => {
  assert.equal(problems(5, { modules: MODULES.filter((m) => m.id !== 'perf.rhythm') }).length, 1);
  assert.equal(problems(5, { modules: [...MODULES, { id: 'perf.extra', subject: 'perf', coming: true }] }).length, 1);
});

test('release guard 6: a bank belongs to a live module', () => {
  assert.ok(problems(6, { banks: [...BANKS, 'perf.kpis'] }).some((p) => /perf\.kpis belongs to a module that is coming/.test(p)));
  assert.ok(problems(6, { modules: edit('pm.perform', { retiring: true }) }).some((p) => /pm\.perform belongs to a module that is retiring/.test(p)));
  assert.equal(problems(6, { banks: [...BANKS, 'perf.nope'] }).length, 1);
});

test('release guard: the three perf fields hold the eight modules', () => {
  assert.deepEqual(FIELDS.filter((f) => f.subject === 'perf').flatMap((f) => f.modules).sort(), [...PERF].sort());
});

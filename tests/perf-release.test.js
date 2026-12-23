// Release guard (perf wiring plan, F1): the alias table, the module list, the fields and the bank list
// move together, so a release or a rollback cannot be half done.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ALIAS_WAVES } from '../src/content/courses/aliases.js';
import { MODULES, FIELDS, BANKS } from '../src/content/courses/index.js';

const fixture = (name) => JSON.parse(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8'));
const PLAN = fixture('perf-alias-plan.json').rows;
const SHIPPED = fixture('alias-shipped.json').blocks; // every block that ever shipped, the withdrawn ones too
const PERF = ['goals', 'kpis', 'data', 'variation', 'dashboards', 'rhythm', 'behaviour', 'conversation'].map((s) => `perf.${s}`);

// Every problem, each starting with the number of the rule it breaks.
function releaseProblems(waves, modules, plan, banks, shippedEver = waves) {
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
  for (const m of modules) if (m.subject === 'perf' && m.coming !== true && !banks.includes(m.id)) out.push(`6: ${m.id} is live but has no bank`);
  // The number of a block is the plan's number for its module, and waves ship in order: 1, 2, 3, without a gap.
  // A withdrawn wave still counts as shipped, so waves 1, 2, 4, 5 may be live after a rollback of 3.
  for (const b of blocks) {
    const row = plan.find((r) => r.module === b.module);
    if (!row || row.wave !== b.wave) out.push(`7: the block of ${b.module} has number ${b.wave}, the plan says ${row ? row.wave : 'none'}`);
  }
  const order = shippedEver.filter((b) => b && typeof b.wave === 'number').map((b) => b.wave);
  if (order.some((w, i) => w !== i + 1)) out.push(`7: the waves shipped in the order ${order.join(', ')}`);
  return out;
}

const problems = (rule, { waves = ALIAS_WAVES, modules = MODULES, plan = PLAN, banks = BANKS, shippedEver = waves } = {}) =>
  releaseProblems(waves, modules, plan, banks, shippedEver).filter((p) => p.startsWith(`${rule}:`));
const edit = (id, change, modules = MODULES) => modules.map((m) => (m.id === id ? { ...m, ...change } : m));
// The failing cases start from the lists before wave 1, made from the plan, so they hold after every release.
const before = () => releaseAt([]);
const early = (rule, change = {}) => problems(rule, { ...before(), ...change });
const block1 = { wave: 1, module: 'perf.kpis', seedDue: '2027-01-04', lessons: Object.fromEntries(PLAN.filter((r) => r.wave === 1).map((r) => [r.old, r.new])) };

test('release guard: the shipped lists agree', () => {
  assert.deepEqual(releaseProblems(ALIAS_WAVES, MODULES, PLAN, BANKS, SHIPPED), []);
  assert.equal(PLAN.length, 16);
});

test('release guard 1: a module is live exactly when its block ships', () => {
  assert.ok(early(1, { modules: edit('perf.kpis', { coming: false }, before().modules) }).some((p) => /perf\.kpis is live but has no/.test(p)));
  assert.ok(early(1, { waves: [block1] }).some((p) => /perf\.kpis is coming but has/.test(p)));
});

test('release guard 2: a lesson is in pm.perform or in its new module', () => {
  const lessons = before().modules.find((m) => m.id === 'pm.perform').lessons.filter((l) => l !== 'pm.perform.kpis');
  assert.ok(early(2, { modules: edit('pm.perform', { lessons }, before().modules) }).some((p) => /pm\.perform\.kpis has no block/.test(p)));
  const found = early(2, { waves: [block1] });
  assert.ok(found.some((p) => /still in pm\.perform/.test(p)) && found.some((p) => /target of pm\.perform\.kpis/.test(p)), found.join('; '));
});

test('release guard 3: pm.perform is retiring from the first block and gone after the last', () => {
  assert.ok(early(3, { waves: [block1] }).some((p) => /retiring/.test(p)));
  assert.ok(early(3, { modules: edit('pm.perform', { retiring: true }, before().modules) }).length === 1);
  assert.ok(early(3, { modules: before().modules.filter((m) => m.id !== 'pm.perform') }).some((p) => /not in MODULES with 0/.test(p)));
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
  const { modules, banks } = before();
  assert.ok(early(6, { banks: [...banks, 'perf.kpis'] }).some((p) => /perf\.kpis belongs to a module that is coming/.test(p)));
  assert.ok(early(6, { modules: edit('pm.perform', { retiring: true }, modules), banks: [...banks, 'pm.perform'] }).some((p) => /pm\.perform belongs to a module that is retiring/.test(p)));
  assert.equal(early(6, { banks: [...banks, 'perf.nope'] }).length, 1);
});

// The lists as they must be once the modules of `slugs` are live (made up from the plan, not from today's lists).
const WAVE_ORDER = [...new Map(PLAN.map((r) => [r.wave, r.module])).values()];
function releaseAt(live) {
  const rows = PLAN.filter((r) => live.includes(r.module));
  const open = (m) => { const { coming, comingTopics, ...rest } = m; return { ...rest, lessons: PLAN.filter((r) => r.module === m.id).map((r) => r.new) }; };
  const perform = { id: 'pm.perform', subject: 'pm', lessons: PLAN.filter((r) => !rows.includes(r)).map((r) => r.old), ...(live.length ? { retiring: true } : {}) };
  const perf = PERF.map((id) => { const m = { id, subject: 'perf', coming: true, lessons: [] }; return live.includes(id) || id === 'perf.data' ? open(m) : m; });
  return {
    waves: live.map((module) => { const own = rows.filter((r) => r.module === module); return { wave: own[0].wave, module, seedDue: '2027-01-04', lessons: Object.fromEntries(own.map((r) => [r.old, r.new])) }; }),
    modules: [...(live.length === WAVE_ORDER.length ? [] : [perform]), ...perf],
    banks: ['perf.data', ...live],
  };
}
const all = ({ waves, modules, banks }, shippedEver = waves) => releaseProblems(waves, modules, PLAN, banks, shippedEver);

test('release guard: every release of the plan passes, and a rollback of one wave', () => {
  for (let n = 0; n <= WAVE_ORDER.length; n++) assert.deepEqual(all(releaseAt(WAVE_ORDER.slice(0, n))), [], `after wave ${n}`);
  const ever = releaseAt(WAVE_ORDER.slice(0, 5)).waves;
  const back = releaseAt(WAVE_ORDER.slice(0, 5).filter((m) => m !== 'perf.variation'));
  assert.deepEqual(all(back, ever.map((b) => (b.wave === 3 ? { ...b, withdrawn: true } : b))), []);
  assert.ok(all(back).some((p) => /^7: the waves shipped in the order 1, 2, 4, 5/.test(p)));
});

test('release guard 6: a live perf module has a bank', () => {
  const one = releaseAt(['perf.kpis']);
  assert.deepEqual(all({ ...one, banks: ['perf.data'] }), ['6: perf.kpis is live but has no bank']);
  assert.deepEqual(all({ ...one, banks: ['perf.kpis'] }), ['6: perf.data is live but has no bank']);
});

test('release guard 7: the block carries the number of the plan and the waves ship in order', () => {
  const one = releaseAt(['perf.kpis']);
  assert.ok(all({ ...one, waves: [{ ...one.waves[0], wave: 3 }] }).some((p) => /perf\.kpis has number 3, the plan says 1/.test(p)));
  assert.deepEqual(all(releaseAt(['perf.goals'])), ['7: the waves shipped in the order 2']);
  const two = releaseAt(['perf.kpis', 'perf.goals']);
  assert.deepEqual(all({ ...two, waves: [...two.waves].reverse() }), ['7: the waves shipped in the order 2, 1']);
});

test('release guard: the three perf fields hold the eight modules', () => {
  assert.deepEqual(FIELDS.filter((f) => f.subject === 'perf').flatMap((f) => f.modules).sort(), [...PERF].sort());
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ALIAS_WAVES, lessonAlias, slotTargets, canonical } from '../src/content/courses/aliases.js';
import { MODULES } from '../src/content/courses/index.js';
import { tableProblems } from './fixtures/perf-table-rules.js';
import { ENTRY } from './fixtures/pm-perform-at.js';

const read = (name) => JSON.parse(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8'));
const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const T = [
  { wave: 1, module: 'perf.kpis', seedDue: '2027-01-15', lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree' },
    slots: { 'pm.perform.tree': { r0: { seed: 'r0' }, r1: 'r3', r3: 'r1' } } },
  { wave: 2, module: 'perf.goals', seedDue: '2027-02-01', lessons: { 'pm.perform.smart': 'perf.goals.smart' } },
  { wave: '1-fix1', seedDue: '2027-03-01', slots: { 'pm.perform.tree': { r0: { seed: 'r4' } } } }];
const Q = { 'pm.perform.kpis': 4, 'pm.perform.tree': 4, 'pm.perform.smart': 4 };

test('the helpers read a table given as an argument', () => {
  assert.deepEqual(lessonAlias(T.slice(0, 1)), { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree' });
  assert.equal(canonical(T, 'pm.perform.smart'), 'perf.goals.smart');
  assert.equal(canonical(T, 'pm.plan.x'), 'pm.plan.x');
  assert.deepEqual(slotTargets(T, 'pm.perform.kpis#r2'), [{ id: 'perf.kpis.steer#r2', carry: true }]);
  assert.deepEqual(slotTargets(T, 'pm.perform.tree#r1'), [{ id: 'perf.kpis.tree#r3', carry: true }]);
  assert.deepEqual(slotTargets(T, 'pm.perform.tree#r0'), [{ id: 'perf.kpis.tree#r0', seed: '2027-01-15' }, { id: 'perf.kpis.tree#r4', seed: '2027-03-01' }]);
  assert.deepEqual(slotTargets(T.slice(0, 2), 'pm.perform.tree#r0'), [{ id: 'perf.kpis.tree#r0', seed: '2027-01-15' }]);
  for (const id of ['pm.plan.x#r0', 'pm.perform.tree#b1', 'pm.perform.tree']) assert.deepEqual(slotTargets(T, id), []);
});

test('a fix block on a lesson its wave block does not list keeps the carry pair (rule 9)', () => {
  const W = [{ wave: 1, module: 'perf.kpis', seedDue: '2027-01-15', lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.kpicard': 'perf.kpis.kpicard' },
    slots: { 'pm.perform.kpis': { r0: { seed: 'r0' } } } }];
  const before = slotTargets(W, 'pm.perform.kpicard#r2');
  assert.deepEqual(before, [{ id: 'perf.kpis.kpicard#r2', carry: true }]);
  const fixed = [...W, { wave: '1-fix1', seedDue: '2027-03-01', slots: { 'pm.perform.kpicard': { r2: { seed: 'r5' } } } }];
  assert.deepEqual(slotTargets(fixed, 'pm.perform.kpicard#r2'), [...before, { id: 'perf.kpis.kpicard#r5', seed: '2027-03-01' }]);
});

test('hostile ids do not reach the prototype', () => {
  for (const id of ['__proto__#r0', 'constructor#r0', 'toString#r1']) assert.deepEqual(slotTargets(T, id), []);
  for (const id of ['__proto__', 'constructor', 'toString']) assert.equal(canonical(T, id), id);
  assert.deepEqual(slotTargets(T, null), []);
  assert.deepEqual(slotTargets(undefined, 'pm.perform.tree#r0'), []);
});

test('design test 18: the table rules hold on a good table and each rule has a failing case', () => {
  assert.deepEqual(tableProblems(T, { oldQuestions: Q }), []);
  const bad = (change, re) => assert.match(tableProblems(change(structuredClone(T)), { oldQuestions: Q }).join('\n'), re);
  bad((t) => { t[1].lessons['eng.flow.takt'] = 'perf.goals.takt'; return t; }, /rule 2/);
  bad((t) => { t[1].lessons['pm.perform.smart'] = 'perf.kpis.smart'; return t; }, /rule 2/);
  bad((t) => { t[1].lessons['pm.perform.hoshin'] = 'perf.goals.smart'; return t; }, /rule 3/);
  bad((t) => { delete t[0].slots['pm.perform.tree'].r3; return t; }, /rule 3/);
  bad((t) => { t[1].lessons['perf.kpis.tree'] = 'perf.goals.tree'; return t; }, /rule 4/);
  bad((t) => { delete t[1].seedDue; return t; }, /rule 7/);
  bad((t) => { t[2].slots['pm.perform.tree'].r0 = { seed: 'r3' }; return t; }, /rule 9/);
  bad((t) => { t[2].lessons = {}; return t; }, /rule 9/);
  assert.match(tableProblems(T, { shipped: { blocks: T.slice(0, 2) } }).join(), /rule 1/);
  assert.match(tableProblems(T.slice(0, 2), { plan: { rows: [{ wave: 2, module: 'perf.goals', old: 'pm.perform.smart', new: 'perf.goals.smart' }, { wave: 2, module: 'perf.goals', old: 'pm.perform.hoshin', new: 'perf.goals.hoshin' }] } }).join(), /rule 5/);
  assert.match(tableProblems(T.slice(0, 1), { shipped: { blocks: [{ ...T[0], lessons: { 'pm.perform.kpis': 'perf.kpis.tree' }, slots: undefined, withdrawn: true }, T[0]] } }).join(), /rule 6/);
});

test('rules 2, 6 and 9 with module lists per release', () => {
  const mk = (n, q) => [{ id: 'perf.kpis', lessons: ['perf.kpis.steer', 'perf.kpis.tree'].slice(0, n), questions: q }];
  const modulesAt = (i) => (i >= 1 ? mk(2, { 'perf.kpis.steer': 4, 'perf.kpis.tree': 4 }) : []).concat(i >= 2 ? [{ id: 'perf.goals', lessons: ['perf.goals.smart'], questions: { 'perf.goals.smart': 4 } }] : []);
  assert.deepEqual(tableProblems(T, { oldQuestions: Q, modulesAt }), []);
  assert.match(tableProblems(T, { oldQuestions: Q, modulesAt: () => [] }).join(), /rule 2/);
  assert.match(tableProblems(T, { oldQuestions: Q, modulesAt: () => mk(2, {}) }).join(), /rule 6/);
  const low = (i) => (i >= 1 ? mk(2, { 'perf.kpis.steer': 4, 'perf.kpis.tree': 6 }) : []);
  assert.match(tableProblems(T.slice(0, 1).concat(T[2]), { oldQuestions: Q, modulesAt: (i) => (i >= 2 ? low(1) : low(i)) }).join(), /rule 9/);
});

test('design tests 18 and 19: the real table is the shipped blocks and the plan', () => {
  const shipped = read('alias-shipped.json');
  const plan = read('perf-alias-plan.json');
  assert.equal(JSON.stringify(ALIAS_WAVES), JSON.stringify(shipped.blocks.filter((b) => !b.withdrawn)));
  // the old lessons' question counts come from the frozen entry: the index loses them with every wave
  assert.deepEqual(tableProblems(ALIAS_WAVES, { shipped, plan, oldQuestions: ENTRY.questions }), []);
  assert.equal(plan.rows.length, 16);
  const still = (MODULES.find((m) => m.id === 'pm.perform') || { lessons: [] }).lessons;
  assert.deepEqual(new Set(plan.rows.map((r) => r.old)), new Set([...still, ...Object.keys(lessonAlias())]));
  const count = {};
  for (const r of plan.rows) count[r.module] = (count[r.module] || 0) + 1;
  assert.deepEqual(count, { 'perf.kpis': 4, 'perf.goals': 4, 'perf.variation': 1, 'perf.dashboards': 1, 'perf.rhythm': 2, 'perf.behaviour': 2, 'perf.conversation': 2 });
  for (const r of plan.rows) assert.ok(r.new.startsWith(`${r.module}.`));
  assert.equal(Object.isFrozen(ALIAS_WAVES), true);
  assert.deepEqual(ALIAS_WAVES.map((b) => b.wave), shipped.blocks.filter((b) => !b.withdrawn).map((b) => b.wave));
});

test('the table file is in the service worker shell', () => {
  assert.ok(src('sw.js').includes("'src/content/courses/aliases.js'"));
});

test('the checker reports what it cannot check instead of throwing or skipping', () => {
  const run = (t, o = {}) => tableProblems(t, { oldQuestions: Q, ...o }).join('\n');
  const c = () => structuredClone(T);
  // M1: a numeric-wave block without lessons
  const m1 = c(); delete m1[1].lessons;
  assert.doesNotThrow(() => tableProblems(m1, { oldQuestions: Q }));
  assert.match(run(m1), /rule 2.*no lessons/);
  // M2: a source missing from oldQuestions
  assert.match(tableProblems(T, { oldQuestions: { 'pm.perform.kpis': 4, 'pm.perform.tree': 4 } }).join('\n'), /cannot check.*pm\.perform\.smart/);
  // M3: modulesAt given, question count of a fix target absent
  const full = { id: 'perf.kpis', lessons: ['perf.kpis.steer', 'perf.kpis.tree'], questions: { 'perf.kpis.tree': 4 } };
  const mods = (q) => (i) => (i >= 1 ? [{ ...full, questions: q }] : []);
  assert.doesNotMatch(run(c().slice(0, 1).concat(c()[2]), { modulesAt: mods({ 'perf.kpis.tree': 4 }) }), /cannot check/);
  assert.match(run(c().slice(0, 1).concat(c()[2]), { modulesAt: mods({}) }), /cannot check.*perf\.kpis\.tree/);
  assert.match(run(c().slice(0, 1).concat(c()[2]), { modulesAt: mods(undefined) }), /cannot check.*perf\.kpis\.tree/);
  assert.match(run(c().slice(0, 1).concat(c()[2]), { modulesAt: () => [] }), /cannot check.*perf\.kpis\.tree/);
  // M4: two wave blocks for one module
  const m4 = c(); m4[1].module = 'perf.kpis'; m4[1].lessons = { 'pm.perform.smart': 'perf.kpis.smart' };
  assert.match(run(m4), /rule 5.*two wave blocks/);
  // M5: a fix names a source no earlier wave moved, and a bad wave name
  const m5 = c(); m5[2].slots = { 'pm.perform.board': { r0: { seed: 'r4' } } };
  assert.match(run(m5), /rule 9.*no earlier wave moved/);
  const m5b = c(); m5b[2].wave = 'fix-1';
  assert.match(run(m5b), /rule 9.*neither a wave nor a fix/);
});

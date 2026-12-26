// Perf id migration, release 0, Task 5: the synthetic seven-wave table and the state from before the move.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPPED, WAVES, RELEASES, wavesAt, modulesAt, withdrawnEra, OLD_QUESTIONS } from './fixtures/perf-waves-synthetic.js';
import { BEFORE, mem, mulberry32, SEEDS, variant, withNewWork, addDays } from './fixtures/perf-gen.js';
import { tableProblems } from './fixtures/perf-table-rules.js';
import { lessonAlias } from '../src/content/courses/aliases.js';
import { MODULES } from '../src/content/courses/index.js';
import { load as oldLoad, save as oldSave } from './fixtures/perf-w0-client/storage.js';
import fs from 'node:fs';

const plan = JSON.parse(fs.readFileSync(new URL('./fixtures/perf-alias-plan.json', import.meta.url), 'utf8'));
const OLD = Object.keys(OLD_QUESTIONS);

test('the synthetic table: nine shipped blocks, one withdrawn, and it obeys the table rules (design test 18, synthetic)', () => {
  assert.equal(SHIPPED.length, 9);
  assert.equal(SHIPPED.filter((b) => b.withdrawn).length, 1);
  assert.equal(JSON.stringify(WAVES), JSON.stringify(SHIPPED.filter((b) => !b.withdrawn)));
  assert.equal(WAVES.length, 8);
  assert.ok(Object.isFrozen(WAVES) && Object.isFrozen(WAVES[0]) && Object.isFrozen(WAVES[0].lessons));
  assert.equal(RELEASES, 8);
  assert.equal(OLD.length, 16);
  assert.deepEqual(tableProblems(WAVES, { shipped: { blocks: SHIPPED }, plan, modulesAt, oldQuestions: OLD_QUESTIONS }), []);
  assert.deepEqual(wavesAt(0), []);
  assert.equal(wavesAt(8).length, 8);
  assert.equal(Object.keys(lessonAlias(wavesAt(8))).length, 16);
});

test('the modules of each release', () => {
  for (let k = 0; k <= RELEASES; k++) {
    const mods = modulesAt(k); const pm = mods.find((m) => m.id === 'pm.perform');
    const moved = Object.keys(lessonAlias(wavesAt(k)));
    assert.equal(!!pm, k < 7);
    if (pm) {
      assert.equal(pm.retiring === true, k >= 1);
      assert.equal(Array.isArray(pm.topics), k === 0);
      assert.deepEqual(new Set(pm.lessons), new Set(OLD.filter((o) => !moved.includes(o))));
      assert.deepEqual(new Set(Object.keys(pm.questions)), new Set(pm.lessons));
    }
    for (const n of Object.values(lessonAlias(wavesAt(k)))) assert.ok(mods.some((m) => m.subject === 'perf' && m.lessons.includes(n) && m.questions[n] >= 4), n);
    assert.ok(mods.find((m) => m.id === 'pm.plan').lessons.length === 8);
    assert.notEqual(modulesAt(k), modulesAt(k), 'a fresh list each call');
  }
  assert.equal(modulesAt(1).find((m) => m.id === 'perf.kpis').questions['perf.kpis.steer'], 5);
  assert.deepEqual(modulesAt(1).find((m) => m.id === 'perf.kpis').parts, { 'perf.kpis.steer': ['a', 'b', 'c'] });
  assert.equal(modulesAt(7).find((m) => m.id === 'perf.kpis').questions['perf.kpis.strategymap'], 4);
  assert.equal(modulesAt(8).find((m) => m.id === 'perf.kpis').questions['perf.kpis.strategymap'], 5);
  const live = MODULES.find((m) => m.id === 'pm.perform');
  assert.deepEqual(modulesAt(0).find((m) => m.id === 'pm.perform').topics, live.topics);
  assert.deepEqual(modulesAt(0).find((m) => m.id === 'pm.perform').questions, live.questions);
  assert.equal(modulesAt(1).find((m) => m.id === 'perf.kpis').track, 'direction');
});

test('the withdrawn era: the noise lesson was live and signals was not yet moved', () => {
  assert.equal(withdrawnEra.waves.length, 3);
  assert.equal('withdrawn' in withdrawnEra.waves[2], false);
  assert.deepEqual(withdrawnEra.waves[2].lessons, { 'pm.perform.signals': 'perf.variation.noise' });
  const pm = withdrawnEra.modules.find((m) => m.id === 'pm.perform');
  assert.equal(pm.lessons.includes('pm.perform.signals'), false);
  assert.equal(pm.questions['pm.perform.signals'], undefined);
  const v = withdrawnEra.modules.find((m) => m.id === 'perf.variation');
  assert.deepEqual(v.lessons, ['perf.variation.noise']);
  assert.equal(v.questions['perf.variation.noise'], 4);
});

test('perf-before.json is what a w0 client holds: its own load keeps every synced key', () => {
  const b = mem(); oldSave(b, BEFORE.state); const back = oldLoad(b, modulesAt(0));
  for (const key of ['courses', 'courseReviews', 'events', 'titles', 'history', 'xp', 'xpDays', 'days', 'streak']) assert.deepEqual(back[key], BEFORE.state[key], key);
  assert.deepEqual(back.ui, BEFORE.state.ui);
});

test('perf-before.json: boxes, dues and the pins later tasks rest on', () => {
  const rv = BEFORE.state.courseReviews; const les = BEFORE.state.courses.pm.lessons;
  const boxes = (lang) => new Set(Object.entries(rv).filter(([key]) => key.startsWith(`${lang}|pm.perform.`)).map(([, r]) => r.box));
  assert.deepEqual([...boxes('nl')].sort(), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual([...boxes('en')].sort(), [1, 2, 3, 4, 5, 6]);
  assert.equal(BEFORE.today, '2027-01-10');
  assert.equal(BEFORE.now, Date.UTC(2027, 0, 10, 12, 0, 0)); // a fixed instant, the same in every zone
  const local = new Date(BEFORE.now); // and its day is `today` in every zone from Los Angeles to Amsterdam
  assert.equal(`${local.getFullYear()}-${String(local.getMonth() + 1).padStart(2, '0')}-${String(local.getDate()).padStart(2, '0')}`, BEFORE.today);
  const old = Object.entries(rv).filter(([key]) => key.includes('|pm.perform.'));
  const dues = old.map(([, r]) => r.due).filter(Boolean).sort();
  assert.ok(dues[0] >= addDays(BEFORE.today, -10) && dues[dues.length - 1] <= addDays(BEFORE.today, 40));
  assert.ok(old.filter(([, r]) => r.due > addDays(BEFORE.today, 3) && r.box >= 3).length >= 12);
  assert.equal(old.filter(([key]) => key.startsWith('nl|')).length, 52);
  assert.equal(old.filter(([key]) => key.startsWith('en|')).length, 24);
  assert.equal('lastSure' in rv['nl|pm.perform.kpis#r1'], false);
  for (const [key, r] of Object.entries(rv)) if (key !== 'nl|pm.perform.kpis#r1') assert.equal(typeof r.lastSure, 'boolean', key);
  for (const [, r] of Object.entries(rv)) assert.equal(r.subject, 'pm');
  assert.equal(Object.keys(rv).filter((key) => key.includes('|pm.plan.')).length, 4);
  assert.deepEqual([rv['nl|pm.perform.kpicard#r0'].box, rv['nl|pm.perform.kpicard#r0'].due], [4, '2027-01-25']);
  assert.deepEqual([rv['nl|pm.perform.board#r1'].box, rv['nl|pm.perform.board#r1'].due], [3, '2027-01-20']);
  assert.equal(Object.keys(rv).filter((key) => key.startsWith('nl|pm.perform.signals#')).length, 4);
  assert.ok(rv['nl|pm.perform.signals#r0'].due < BEFORE.today);
  for (const r of [1, 2, 3]) assert.ok(rv[`nl|pm.perform.signals#r${r}`].due > BEFORE.today);
  assert.ok(les['pm.perform.signals'].passed);
  assert.equal(les['pm.perform.coach'], undefined);
  assert.ok(les['pm.perform.targets'].opened && !les['pm.perform.targets'].passed);
  assert.ok(les['pm.perform.dialogue'].read && !les['pm.perform.dialogue'].passed);
  assert.equal(Object.keys(rv).some((key) => /pm\.perform\.(targets|dialogue|coach)#/.test(key)), false);
  assert.equal('due' in rv['nl|pm.perform.smart#r2'], false);
  const passed = OLD.filter((o) => les[o] && les[o].passed);
  assert.equal(passed.length, 13);
  assert.equal(passed.filter((o) => les[o].perfect).length, 6);
  assert.equal(Object.keys(les).filter((k) => k.startsWith('pm.plan.')).length, 8);
  for (const k of Object.keys(les).filter((x) => x.startsWith('pm.plan.'))) assert.ok(les[k].passed && les[k].perfect);
  assert.ok(les['pm.perform.kpis'].situation && les['pm.perform.tree'].situation);
  for (const lang of ['nl', 'en']) for (const o of passed) if (lang === 'nl' || passed.indexOf(o) < 6) for (let i = 0; i < 4; i++) assert.ok(rv[`${lang}|${o}#r${i}`], `${lang}|${o}#r${i}`);
});

test('perf-before.json: plans, sessions, medals, checks, tests, seen lists, events, title, draft', () => {
  const c = BEFORE.state.courses.pm; const s = BEFORE.state;
  assert.deepEqual(c.plans.map((p) => [p.id, p.lessonId, !!p.outcome]), [['p1', 'pm.perform.tree', false], ['p2', 'pm.perform.smart', true], ['p3', 'pm.plan.a1', false]]);
  assert.equal(c.plans[0].due, '2027-01-09');
  assert.deepEqual(c.sessions.map((x) => [x.kind, x.lessonId]), [['situation', 'pm.perform.kpis'], ['situation', 'pm.perform.tree'], ['due', undefined]]);
  assert.deepEqual(Object.keys(c.medals).sort(), ['pm.perform', 'pm.plan']);
  assert.ok(c.medals['pm.perform'].tier === 'gold' && c.medals['pm.plan'].tier === 'gold');
  assert.ok(c.checks['pm.perform']);
  assert.equal(c.tests['pm.perform/level/4'].best, 95);
  assert.ok(c.tests['pm.perform/topic/indicators']);
  assert.deepEqual(c.seenIntros, ['pm.perform', 'pm.plan']);
  assert.deepEqual(c.seenLevels, ['pm.perform/indicators#2']);
  assert.deepEqual(c.prepped, ['e1']);
  assert.deepEqual(s.events.map((e) => [e.id, e.date, e.topics]), [['e1', '2027-01-11', ['pm.perform']], ['e2', '2027-01-11', ['pm.plan']]]);
  assert.deepEqual(s.titles, { pm: { rank: 2, ts: 4500 } });
  assert.deepEqual(s.ui.planDraft, { subject: 'pm', lessonId: 'pm.perform.hoshin', text: 'Try the X-matrix' });
  assert.ok(s.xp > 0 && Object.keys(s.xpDays).length && Object.keys(s.days).length && s.streak.count > 0);
  assert.equal(s.history.length, 1);
  assert.equal(s.history[0].promptId, 'course:pm.perform.kpis');
  assert.deepEqual(Object.keys(s.unclear || {}), []);
  for (const l of Object.values(c.lessons)) assert.equal('parts' in l, false);
  assert.equal(s.courses.perf, undefined);
});

test('the generators are seeded', () => {
  assert.deepEqual(variant(3), variant(3));
  assert.notDeepEqual(variant(3), variant(5));
  assert.deepEqual(SEEDS, [1, 2, 3, 5, 8, 13, 21, 34]);
  const a = mulberry32(7); const b = mulberry32(7);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  for (const seed of SEEDS) {
    const v = variant(seed);
    assert.equal(Object.keys(v.courseReviews).length < Object.keys(BEFORE.state.courseReviews).length, true);
    assert.ok(Object.keys(v.courseReviews).length > 20);
    for (const r of Object.values(v.courseReviews)) assert.ok(r.box >= 1 && r.box <= 6);
    assert.ok(Object.keys(v.courses.pm.lessons).filter((k) => k.startsWith('pm.plan.')).length === 8);
  }
  assert.equal(JSON.stringify(BEFORE.state), JSON.stringify(JSON.parse(JSON.stringify(BEFORE.state))));
  const w = withNewWork(BEFORE.state, 3, 3);
  assert.deepEqual(withNewWork(BEFORE.state, 3, 3), w);
  assert.equal(BEFORE.state.courses.perf, undefined, 'the input is not changed');
  const targets = Object.values(lessonAlias(wavesAt(3)));
  const done = Object.keys(w.courses.perf.lessons);
  assert.ok(done.length >= 1 && done.length < targets.length, `${done.length} of ${targets.length}`);
  for (const n of done) { assert.ok(targets.includes(n)); assert.ok(w.courses.perf.lessons[n].passed); assert.ok(w.courseReviews[`nl|${n}#r0`].subject === 'perf'); }
  assert.equal(w.courses.perf.folded, undefined);
  assert.equal(addDays('2027-01-30', 3), '2027-02-02');
  assert.equal(addDays('2027-03-01', -1), '2027-02-28');
});

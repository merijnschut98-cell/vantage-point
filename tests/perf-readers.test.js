// Perf id migration, release 0, Task 8: readers show only what this version can open (design 5.4, tests 15 and 22).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load, save, defaultState } from '../src/core/storage.js';
import { liveLessons, isLive } from '../src/core/idalias.js';
import { dueCourseQuestions, dueCount, dueSession, maintenanceQuestion, mapNextModule } from '../src/core/coursereview.js';
import { dueNow, dueWaiting, dueSignal, livePlansOf, openPlans, planStats, courseSummary, courseTodayPick, prepQuestions, moduleMastery } from '../src/core/course.js';
import { newMedals, titleFor } from '../src/core/flair.js';
import { newBadges } from '../src/core/badges.js';
import { MODULES, moduleOf } from '../src/content/courses/index.js';
import { BEFORE, SEEDS, mem, mulberry32, variant, withNewWork } from './fixtures/perf-gen.js';
import { wavesAt, modulesAt, RELEASES } from './fixtures/perf-waves-synthetic.js';

const read = (name) => fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');
const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const loadK = (k) => (s) => { const b = mem(); save(b, s); return load(b, modulesAt(k), wavesAt(k)); };
const load1 = loadK(1);
const load8 = loadK(8);

// A deep copy without every box, lesson record and plan that this version cannot open.
function strip(state, modules) {
  const s = JSON.parse(JSON.stringify(state));
  const keep = (sub, lessonId, questionId) => isLive({ lessonId, questionId }, sub, modules);
  s.courseReviews = Object.fromEntries(Object.entries(s.courseReviews || {}).filter(([key, r]) => {
    const id = key.slice(key.indexOf('|') + 1);
    return keep(r && r.subject, id.split('#')[0], id);
  }));
  for (const [sub, c] of Object.entries(s.courses || {})) {
    c.lessons = Object.fromEntries(Object.entries(c.lessons || {}).filter(([id]) => keep(sub, id)));
    c.plans = (c.plans || []).filter((p) => keep(sub, p.lessonId));
  }
  return s;
}

const readers = (s, k) => {
  const mods = modulesAt(k); const w = wavesAt(k); const d = BEFORE.today; const out = {};
  for (const sub of ['pm', 'perf']) {
    for (const lang of ['nl', 'en']) {
      out[`${sub}.${lang}`] = {
        due: dueCourseQuestions(s.courseReviews, d, sub, lang, mods), count: dueCount(s.courseReviews, d, sub, lang, Infinity, mods),
        now: dueNow(s, sub, lang, d, mods), waiting: dueWaiting(s, sub, lang, d, mods), signal: dueSignal(s, sub, lang, d, mods),
        session: dueSession(s.courseReviews, d, sub, lang, mulberry32(7), { modules: mods, trackOf: () => null }),
        keep: maintenanceQuestion(s.courseReviews, d, sub, lang, null, mods),
        light: mapNextModule({ reason: 'due' }, s.courseReviews, d, sub, lang, moduleOf, mods),
        plans: livePlansOf(s, sub, mods), open: openPlans(s, sub, d, mods), stats: planStats(s, sub, '2026-12-01', mods),
        summary: courseSummary(s, sub, lang, d, mods, w), pick: courseTodayPick(s, sub, lang, d, mods, w),
        mastery: mods.filter((m) => m.subject === sub).map((m) => moduleMastery(s, m, lang)),
        medals: newMedals(s, sub, mods), title: titleFor(s, sub, BEFORE.now, mods),
      };
    }
  }
  out.badges = newBadges(s, BEFORE.now, { modules: mods });
  return out;
};

test('readers show only what this version can open (design test 15, Focus 4)', () => {
  for (let k = 0; k <= RELEASES; k++) {
    for (const seed of SEEDS.slice(0, 4)) {
      const s = load8(withNewWork(variant(seed), seed, 8));
      assert.deepEqual(readers(s, k), readers(strip(s, modulesAt(k)), k), `k=${k} seed=${seed}`);
    }
  }
});

test('the default path filters on the live index, never relaxed (Focus 4)', () => {
  const box = (lesson) => ({ box: 5, due: '2027-01-01', lesson, subject: 'eng', lastSure: true });
  const rv0 = { 'nl|eng.nope.x#r0': box('eng.nope.x'), 'nl|eng.flow.takt#r5': box('eng.flow.takt'), 'nl|eng.flow.takt#r4': box('eng.flow.takt') };
  assert.equal(MODULES.find((m) => m.id === 'eng.flow').questions['eng.flow.takt'], 5);
  assert.deepEqual(dueCourseQuestions(rv0, '2027-01-10', 'eng', 'nl').map((q) => q.questionId), ['eng.flow.takt#r4']);
  assert.equal(dueCount(rv0, '2027-01-10', 'eng', 'nl'), 1);
  assert.equal(maintenanceQuestion(rv0, '2027-01-10', 'eng', 'nl', null), 'eng.flow.takt#r4');
  const { 'nl|eng.flow.takt#r4': live, ...ghosts } = rv0;
  assert.ok(live);
  assert.equal(maintenanceQuestion(ghosts, '2027-01-10', 'eng', 'nl', null), null);
  const d = defaultState();
  const s0 = { ...d, courseReviews: rv0, courses: { ...d.courses, eng: { ...d.courses.eng,
    plans: [{ id: 'g1', lessonId: 'eng.nope.x', text: 'x', day: '2027-01-01', due: '2027-01-05', asked: 0, outcome: null }],
    sessions: [{ kind: 'situation', lessonId: 'eng.nope.x', ts: 5, date: '2027-01-02' }] } } };
  assert.deepEqual(livePlansOf(s0, 'eng'), []);
  assert.deepEqual(openPlans(s0, 'eng', '2027-01-10'), []);
  assert.deepEqual(courseSummary(s0, 'eng', 'nl', '2027-01-10').situations, []);
  assert.equal(dueNow(s0, 'eng', 'nl', '2027-01-10'), dueNow({ ...s0, courseReviews: { 'nl|eng.flow.takt#r4': rv0['nl|eng.flow.takt#r4'] } }, 'eng', 'nl', '2027-01-10'));
  assert.equal(dueNow(s0, 'eng', 'nl', '2027-01-10'), 1);
  assert.deepEqual(dueSession(rv0, '2027-01-10', 'eng', 'nl', mulberry32(1)), ['eng.flow.takt#r4']);
  assert.equal(mapNextModule({ reason: 'due' }, rv0, '2027-01-10', 'eng', 'nl', moduleOf), 'eng.flow');
});

test('the slot bound: a slot beyond the lesson size is hidden', () => {
  const rv = { 'nl|perf.kpis.steer#r4': { box: 2, due: '2027-01-01', lesson: 'perf.kpis.steer', subject: 'perf' }, 'nl|perf.kpis.steer#r5': { box: 2, due: '2027-01-01', lesson: 'perf.kpis.steer', subject: 'perf' } };
  assert.deepEqual(dueCourseQuestions(rv, '2027-01-10', 'perf', 'nl', modulesAt(1)).map((q) => q.questionId), ['perf.kpis.steer#r4']);
  assert.deepEqual([...liveLessons('perf', modulesAt(1)).keys()].sort(), ['perf.kpis.kpicard', 'perf.kpis.steer', 'perf.kpis.strategymap', 'perf.kpis.tree']);
  assert.equal(isLive({ lessonId: 'perf.kpis.steer', questionId: 'perf.kpis.steer#r04' }, 'perf', modulesAt(1)), false);
  assert.equal(isLive({ lessonId: 'perf.kpis.steer', questionId: 'perf.kpis.tree#r1' }, 'perf', modulesAt(1)), false);
  assert.equal(isLive({ lessonId: 'pm.perform.kpis' }, 'pm', modulesAt(1)), false);
});

test('a moved lesson is due, planned and shown only in its new subject (design test 22)', () => {
  const f = load1(BEFORE.state);
  assert.equal(dueCourseQuestions(f.courseReviews, '2027-03-01', 'pm', 'nl', modulesAt(1)).some((q) => /pm\.perform\.(kpis|tree|kpicard|strategymap)#/.test(q.questionId)), false);
  assert.ok(dueCourseQuestions(f.courseReviews, '2027-03-01', 'perf', 'nl', modulesAt(1)).some((q) => q.questionId.startsWith('perf.kpis.tree#')));
  assert.ok(dueCourseQuestions(f.courseReviews, '2027-03-01', 'pm', 'nl', modulesAt(1)).some((q) => q.questionId.startsWith('pm.perform.smart#')));
  assert.equal(openPlans(f, 'pm', BEFORE.today, modulesAt(1)).some((p) => p.id === 'p1'), false);
  assert.equal(openPlans(f, 'perf', BEFORE.today, modulesAt(1))[0].lessonId, 'perf.kpis.tree');
  const shown = courseSummary(f, 'pm', 'nl', BEFORE.today, modulesAt(1), wavesAt(1)).situations.map((x) => x.lessonId);
  assert.deepEqual(shown, ['pm.perform.kpis', 'pm.perform.tree'].map((x) => (x === 'pm.perform.kpis' ? 'perf.kpis.steer' : 'perf.kpis.tree')));
});

test('on live content nothing is hidden (Focus 5)', () => {
  for (const m of MODULES) if (!m.coming) for (const id of m.lessons) assert.ok(Number.isInteger(m.questions[id]) && m.questions[id] > 0, id);
  for (const name of ['v18-state-before-micro.json']) {
    const st = load({ getItem: () => read(name), setItem() {} });
    for (const sub of ['eng', 'pm', 'speak']) {
      assert.equal(dueCourseQuestions(st.courseReviews, '2030-01-01', sub, 'nl').length,
        Object.entries(st.courseReviews).filter(([key, r]) => key.startsWith('nl|') && r.subject === sub && MODULES.some((m) => m.lessons.includes(key.slice(3).split('#')[0]))).length);
    }
  }
});

test('prepQuestions asks only live questions', () => {
  const d = defaultState();
  const now = 1;
  const s = { ...d, courses: { ...d.courses, pm: { ...d.courses.pm, lessons: { 'pm.perform.kpis': { passed: now }, 'pm.perform.tree': { passed: now } } } } };
  const mods = modulesAt(1);
  assert.deepEqual(prepQuestions(s, { topics: ['pm.perform'] }, 'nl', '2027-01-10', 5, mods), []);
  assert.ok(prepQuestions(s, { topics: ['pm.perform'] }, 'nl', '2027-01-10', 5, modulesAt(0)).length > 0);
});

test('the screens call the filtered readers (gap 9)', () => {
  assert.match(src('src/ui/apply.js'), /livePlansOf\(/);
  assert.doesNotMatch(src('src/core/coursereview.js'), /\.filter\(\(\[key, r\]\) => key\.startsWith\(`\$\{lang\}\|`\) && r && r\.subject === subject && r\.due <= today\)\s*\.map/);
});

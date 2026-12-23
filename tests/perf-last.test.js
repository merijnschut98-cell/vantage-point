// Perf wiring, wave 7: the old module pm.perform leaves the app. A learner of v780 who left one of its last two
// lessons half done, with everything else that can name the module, loses nothing and sees no raw id.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { defaultState, load, save, parseBackup } = await import('../src/core/storage.js');
const { mergeStates, syncable } = await import('../src/core/sync.js');
const { MODULES, FIELDS, moduleOf } = await import('../src/content/courses/index.js');
const { ALIAS_WAVES } = await import('../src/content/courses/aliases.js');
const { BANKS } = await import('../src/content/courses/banklist.js');
const { resumeLesson, courseTodayPick, courseSummary, livePlansOf, openPlans } = await import('../src/core/course.js');
const { dueCourseQuestions } = await import('../src/core/coursereview.js');
const { newMedals } = await import('../src/core/flair.js');
const { translator } = await import('../src/i18n.js');
const { renderHome } = await import('../src/ui/home.js');
const { renderProgress } = await import('../src/ui/progress.js');
const { renderModule } = await import('../src/ui/modulescreen.js');
const { renderRealweek } = await import('../src/ui/realweek.js');
const { loadModule } = await import('../src/content/courses/index.js');
const { ENTRY, pmPerformAt } = await import('./fixtures/pm-perform-at.js');
const { mem } = await import('./fixtures/perf-gen.js');

const copy = (o) => JSON.parse(JSON.stringify(o));
const TODAY = '2027-01-12', T = Date.parse('2027-01-10T12:00:00Z');
const HALF = 'pm.perform.dialogue', DONE = 'pm.perform.coach';
const NEW = { [HALF]: 'perf.conversation.dialogue', [DONE]: 'perf.conversation.coach' };
const box = (o, r) => ({ box: r + 2, due: `2027-01-0${r + 1}`, lesson: o, subject: 'pm', lastSure: true });

// A phone on v780: it opened the dialogue lesson last and left it; the coach lesson it passed without a flaw.
function v780() {
  const d = defaultState();
  const pm = { lessons: { [HALF]: { opened: T, read: T - 5 }, [DONE]: { opened: T - 9000, passed: T - 8000, perfect: T - 8000 } },
    sessions: [{ day: '2027-01-10', kind: 'situation', lessonId: DONE, correct: 3, total: 3, ts: T - 8000 }],
    plans: [{ id: 'p1', lessonId: DONE, text: 'Ask the leader first', day: '2027-01-01', due: '2027-01-11', asked: 0, outcome: null }],
    prepped: ['e1'], medals: { 'pm.perform': { tier: 'gold', ts: T } }, checks: { 'pm.perform/behaviour': { last: '2027-01-09', best: 8, total: 8, perfect: T } },
    tests: Object.fromEntries(['pm.perform/level/4', 'pm.perform/topic/behaviour'].map((k) => [k, { best: 90, last: 90, attempts: 1, lastDay: '2027-01-09', byTopic: {}, items: [] }])),
    seenIntros: ['pm.perform'], seenLevels: ['pm.perform/behaviour#2'] };
  return { ...d, xp: 700, courses: { ...d.courses, pm },
    courseReviews: Object.fromEntries(['nl', 'en'].flatMap((l) => [0, 1, 2, 3].map((r) => [`${l}|${DONE}#r${r}`, box(DONE, r)]))),
    titles: { ...d.titles, pm: { rank: 2, ts: T } },
    events: [{ id: 'e1', type: 'meeting', date: '2027-01-13', text: 'Monthly talk', reflection: null, topics: ['pm.perform'] }],
    ui: { ...d.ui, subject: 'pm', planDraft: { subject: 'pm', lessonId: HALF, text: 'Start with the facts' }, levelUpPending: { 'pm.perform': true } } };
}
const stored = (s) => { const b = mem(); save(b, s); return load(b); };
// What must still be there, byte for byte, after any fold, save or sync.
const OLD = (s) => { const c = s.courses.pm; return { lessons: c.lessons, sessions: c.sessions, plans: c.plans, medals: c.medals, checks: c.checks, tests: c.tests,
  seenIntros: c.seenIntros, seenLevels: c.seenLevels, title: s.titles.pm, events: s.events,
  boxes: Object.fromEntries(Object.entries(s.courseReviews).filter(([k]) => k.includes('pm.perform.'))) }; };
const appOf = (state, lang, went) => {
  const app = { state, lang, t: translator(lang), today: () => TODAY, navSeq: 0, go: (...a) => went.push(a), setSubject: (x) => went.push(['subject', x]),
    setState: (s) => { app.state = s; }, openModule: (subject, id) => loadModule(subject, id, lang), openModuleTerms: (subject, id) => loadModule(subject, id, lang) };
  return app;
};

test('the old module is gone everywhere it could be opened, and the eighth is wired', () => {
  assert.equal(MODULES.some((m) => m.id === 'pm.perform'), false);
  assert.equal(pmPerformAt(new Set(ALIAS_WAVES.map((b) => b.wave))), null);
  assert.equal(FIELDS.some((f) => f.modules.includes('pm.perform')), false);
  assert.equal(BANKS.includes('pm.perform'), false);
  assert.equal(MODULES.some((m) => m.subject === 'perf' && m.coming), false, 'no "komt nog" on the Prestaties map');
});

test('v780, half done and last opened: nothing under the old ids changes, and the lesson resumes under its new id', () => {
  const before = v780(), s = stored(before);
  assert.deepEqual(OLD(s), OLD(before));
  assert.deepEqual(stored(s), s);
  assert.deepEqual(parseBackup(JSON.stringify(before)).state.courses, s.courses);
  const rec = s.courses.perf.lessons[NEW[HALF]];
  assert.deepEqual([rec.opened, rec.read, rec.passed], [T, T - 5, undefined]);
  assert.deepEqual([s.courses.perf.lessons[NEW[DONE]].passed, s.courses.perf.lessons[NEW[DONE]].perfect], [T - 8000, T - 8000]);
  for (const lang of ['nl', 'en']) for (let r = 0; r < 4; r++) assert.deepEqual([s.courseReviews[`${lang}|${NEW[DONE]}#r${r}`].box, s.courseReviews[`${lang}|${NEW[DONE]}#r${r}`].due], [r + 2, `2027-01-0${r + 1}`]);
  assert.deepEqual(resumeLesson(s, 'perf'), { moduleId: 'perf.conversation', lessonId: NEW[HALF] });
  assert.equal(resumeLesson(s, 'pm'), null);
  assert.deepEqual(s.ui.planDraft, { subject: 'perf', lessonId: NEW[HALF], text: 'Start with the facts' });
  // no next step, review, plan or medal points at the old module
  for (const subject of ['pm', 'perf']) for (const lang of ['nl', 'en']) {
    const pick = courseTodayPick(s, subject, lang, TODAY);
    assert.doesNotMatch(JSON.stringify(pick), /pm\.perform/, `${subject} ${lang}`);
    assert.doesNotMatch(JSON.stringify([courseSummary(s, subject, lang, TODAY).situations, livePlansOf(s, subject), openPlans(s, subject, TODAY), dueCourseQuestions(s.courseReviews, TODAY, subject, lang), newMedals(s, subject)]), /pm\.perform/);
  }
  assert.equal(livePlansOf(s, 'perf')[0].lessonId, NEW[DONE]);
});

test('v780, on the screens: nothing crashes and no raw id or old name shows', async () => {
  const state = stored(v780());
  for (const lang of ['nl', 'en']) {
    const screens = [];
    const went = [];
    for (const subject of ['start', 'pm', 'perf']) {
      const app = { ...appOf({ ...state, ui: { ...state.ui, subject } }, lang, went), subject };
      for (const [name, render] of [['home', renderHome], ['progress', renderProgress], ['week', renderRealweek]]) {
        if (subject === 'start' && name !== 'home') continue;
        const root = document.createElement('div');
        const stop = render(app, {}, root);
        screens.push([`${name} ${subject}`, root]);
        if (typeof stop === 'function') stop();
      }
    }
    await new Promise((r) => setTimeout(r, 50));
    for (const [name, el] of screens) {
      assert.ok(el.textContent.length > 20, `${lang} ${name} renders`);
      assert.doesNotMatch(el.textContent, /pm\.perform|perf\.conversation|Sturen op prestaties|Performance management/, `${lang} ${name}`);
    }
    // a stale link to the old module goes to the course home
    const app = appOf(state, lang, went);
    went.length = 0;
    renderModule(app, { subject: 'pm', moduleId: 'pm.perform' }, document.createElement('div'));
    assert.deepEqual(went, [['subject', 'pm']]);
  }
});

// A phone that was not updated still has pm.perform: what it holds survives a sync with this version and back.
test('an older app that still has pm.perform keeps everything after syncing with this one', () => {
  const before7 = ALIAS_WAVES.filter((b) => b.wave < 7);
  const old = [pmPerformAt(new Set(before7.map((b) => b.wave))), ...MODULES.map((m) => (m.id === 'perf.conversation' ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m))];
  const phoneLoad = (s) => { const b = mem(); save(b, s); return load(b, old, before7); };
  const phone = phoneLoad(v780());
  const now = stored(syncable(phone));
  const back = phoneLoad(mergeStates(phone, syncable(now), before7));
  assert.deepEqual(OLD(back), OLD(phone));
  assert.deepEqual(resumeLesson(back, 'pm', old), { moduleId: 'pm.perform', lessonId: HALF });
  // and it goes on there: a later pass on the old phone arrives under the new id
  const later = { ...back, courses: { ...back.courses, pm: { ...back.courses.pm, lessons: { ...back.courses.pm.lessons, [HALF]: { ...back.courses.pm.lessons[HALF], passed: T + 1000 } } } } };
  assert.equal(mergeStates(now, copy(syncable(later))).courses.perf.lessons[NEW[HALF]].passed, T + 1000);
});

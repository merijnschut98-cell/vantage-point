import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { poseFor, guide, guideSays, statusLine, guideLine, guideOn } = await import('../src/ui/guide.js');

test('poseFor: go walks, view and celebrate look out, the rest sit', () => {
  assert.equal(poseFor('go'), 'walk');
  assert.equal(poseFor('view'), 'back');
  assert.equal(poseFor('celebrate'), 'back');
  for (const m of ['idle', 'right', 'wrong', undefined]) assert.equal(poseFor(m), 'sit', String(m));
});

test('guide() is the picture of Ken: an img with the pose, an empty alt, a size class and no drawing', () => {
  const st = { settings: { guide: true } };
  for (const [mood, pose] of [['idle', 'sit'], ['right', 'sit'], ['wrong', 'sit'], ['go', 'walk'], ['view', 'back'], ['celebrate', 'back']]) {
    const el = guide(st, { mood, size: 72 });
    assert.equal(el.tagName, 'IMG');
    assert.equal(el.getAttribute('src'), `brand/ken/${pose}.webp`);
    assert.equal(el.getAttribute('alt'), '');
    assert.ok(el.classList.contains('guide') && el.classList.contains('guide-72'));
    assert.ok(!el.classList.contains('flip'));
  }
  assert.ok(guide(st, { size: 124, flip: true }).classList.contains('flip'));
  assert.ok(guide(st).classList.contains('guide-48'), 'default size 48');
  assert.equal(guide({ settings: { guide: false } }, { mood: 'go' }), null);
});

test('guideSays(): the picture and exactly one bubble with the line; null without a line or with the guide off', () => {
  const st = { settings: { guide: true } };
  const el = guideSays(st, { mood: 'go', size: 72, line: 'Ik loop met je mee.' });
  assert.ok(el.classList.contains('guide-says'));
  assert.equal(el.querySelectorAll('img.guide').length, 1);
  const b = el.querySelectorAll('.bubble');
  assert.equal(b.length, 1);
  assert.equal(b[0].textContent, 'Ik loop met je mee.');
  assert.equal(guideSays(st, { mood: 'idle', line: '' }), null);
  assert.equal(guideSays(st, { mood: 'idle' }), null);
  assert.equal(guideSays({ settings: { guide: false } }, { mood: 'idle', line: 'x' }), null);
});

test('statusLine: the due sentence names the count, clear and goal are their own sentences, nl and en', () => {
  for (const [t, lang] of [[translator('nl'), 'nl'], [translator('en'), 'en']]) {
    assert.match(statusLine(t, { due: 6 }), /6/, lang);
    assert.equal(statusLine(t, { due: 0 }), t('andonClear'));
    assert.equal(statusLine(t, { due: 0, goalDone: true }), t('andonGoal'));
    assert.equal(statusLine(t, { due: 2, goalDone: true }), t('andonDue', 2), 'due comes first');
    for (const x of [statusLine(t, { due: 6 }), t('andonClear'), t('andonGoal')]) assert.doesNotMatch(x, /!/);
  }
});

test('guideLine picks from the pool seeded by day and never repeats the last line', () => {
  const t = translator('nl');
  const pool = t('guideWrong');
  const a = guideLine(t, 'guideWrong', '2026-11-02');
  assert.ok(pool.includes(a));
  assert.equal(guideLine(t, 'guideWrong', '2026-11-02'), a, 'same day, same line');
  for (let i = 0; i < 10; i++) {
    const day = `2026-11-${String(i + 1).padStart(2, '0')}`;
    const first = guideLine(t, 'guideWrong', day);
    assert.notEqual(guideLine(t, 'guideWrong', day, first), first);
  }
  const days = new Set(Array.from({ length: 12 }, (_, i) => guideLine(t, 'guideDone', `2026-12-${String(i + 1).padStart(2, '0')}`)));
  assert.ok(days.size > 1, 'rotates across days');
});

test('guide is not rendered when settings.guide is false', () => {
  assert.equal(guideOn({ settings: { guide: false } }), false);
  assert.equal(guideOn({ settings: {} }), true);
  assert.equal(guide({ settings: { guide: false } }, { mood: 'right' }), null);
  const el = guide({ settings: { guide: true } }, { mood: 'wrong', size: 48 });
  assert.equal(el.getAttribute('alt'), '');
  assert.ok(el.classList.contains('guide'));
  assert.ok(el.classList.contains('guide-48'));
  assert.equal(el.tagName, 'IMG');
});

// ---- The guide in the quiz review and on the course home (task 20) ----
const { renderQuiz } = await import('../src/ui/quiz.js');
const { goalLeftText } = await import('../src/ui/flairui.js');
const { defaultState } = await import('../src/core/storage.js');
const tNl = translator('nl');
const qs = [{ id: 'x#r0', q: 'q0', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }, { id: 'x#r1', q: 'q1', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }];
const quizApp = (settings = {}) => ({ t: tNl, lang: 'nl', today: () => '2026-11-02', state: { ...defaultState(), settings: { ...defaultState().settings, ...settings } } });

test('quiz review: all right shows Ken with no line; a miss shows him with one bubble, once per quiz', () => {
  const box = document.createElement('div');
  renderQuiz(quizApp(), { questions: qs, onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  box.querySelectorAll('.opt')[0].click();
  const clean = box.querySelector('.quiz-review img.guide');
  assert.ok(clean, 'all right: the wolf sits beside the heading');
  assert.equal(box.querySelector('.quiz-review .bubble'), null, 'right answers need no praise');

  const b2 = document.createElement('div');
  renderQuiz(quizApp(), { questions: qs, onDone() {} }, b2);
  b2.querySelectorAll('.opt')[1].click();
  b2.querySelectorAll('.opt')[1].click();
  assert.ok(b2.querySelector('.quiz-review img.guide'));
  const say = b2.querySelectorAll('.quiz-review .bubble');
  assert.equal(say.length, 1);
  assert.equal(b2.querySelectorAll('.quiz-review img.guide').length, 1, 'one wolf with the bubble');
  assert.ok(tNl('guideWrong').includes(say[0].textContent));
  assert.equal(say[0].getAttribute('aria-live'), null, 'the review already says right and wrong');
  b2.querySelector('.quiz-review .btn-primary').click(); // second pass: the two misses
  b2.querySelectorAll('.opt')[1].click();
  b2.querySelectorAll('.opt')[0].click();
  assert.ok(b2.querySelector('.quiz-review img.guide'));
  assert.equal(b2.querySelector('.quiz-review .bubble'), null, 'the line comes once per quiz');
});

test('goalLeft only after the first lesson of the day and while the goal is open', () => {
  const app = (xpDays) => ({ t: tNl, lang: 'nl', today: () => '2026-11-02', state: { ...defaultState(), xpDays } });
  assert.equal(goalLeftText(app({})), null, 'nothing done today yet');
  assert.equal(goalLeftText(app({ '2026-11-02': 18 })), 'Nog 12 XP tot je dagdoel.');
  assert.equal(goalLeftText(app({ '2026-11-02': 30 })), null, 'goal reached');
});

test('settings guide off: no guide anywhere, the done card keeps its mark', () => {
  const box = document.createElement('div');
  renderQuiz(quizApp({ guide: false }), { questions: qs, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click();
  box.querySelectorAll('.opt')[1].click();
  assert.equal(box.querySelector('.guide'), null);
  assert.equal(box.querySelector('.bubble'), null);
});

// ---- Andon visible (v17 Task 8): the greeting on the homes, the presenter on the module screen ----
const { guideGreeting, guideIntro, guideIntroSeen, introGuideModel, stepName } = await import('../src/ui/flairui.js');
const { markIntroSeen } = await import('../src/core/course.js');
const { MODULES } = await import('../src/content/courses/index.js');
const tEn = translator('en');
const withIntro = { ...MODULES.find((m) => m.id === 'pm.run'), intro: 'pm.run.intro' };
const noIntro = { ...withIntro, intro: undefined };
const appFor = (state, t = tNl, lang = 'nl') => ({ t, lang, today: () => '2026-11-02', state });
const stOn = () => ({ ...defaultState(), ui: { andonIntro: true } }); // intro already said
const stNew = () => defaultState();
const stOff = () => ({ ...defaultState(), settings: { ...defaultState().settings, guide: false } });

test('guideGreeting: Ken at 72 px with one line from the day pool; null when the guide is off', () => {
  const el = guideGreeting(appFor(stOn()), { subject: 'speak' });
  assert.ok(el.classList.contains('guide-greeting'));
  const a = el.querySelector('.guide');
  assert.equal(a.tagName, 'IMG');
  assert.ok(a.classList.contains('guide-72'));
  assert.equal(a.getAttribute('src'), 'brand/ken/sit.webp');
  const lines = el.querySelectorAll('.guide-say');
  assert.equal(lines.length, 1, 'at most one line');
  assert.ok(tNl('guideHome').includes(lines[0].textContent));
  assert.equal(guideGreeting(appFor(stOff()), { subject: 'speak' }), null);
  assert.equal(guideGreeting(appFor(stOff()), { subject: 'pm' }), null);
});

test('guideGreeting: the pool is calm, in both languages, and rotates with the day', () => {
  for (const t of [tNl, tEn]) {
    const pool = t('guideHome');
    assert.ok(pool.length >= 3);
    for (const line of [...pool, t('guideStep', 'X')]) {
      assert.doesNotMatch(line, /!/, 'no exclamation marks');
      assert.doesNotMatch(line, /hieronder|\bbelow\b|\bthe one\b|die onder/i, 'never points down the page: he names the step');
    }
  }
  assert.equal(tNl('guideStep', 'Wie beslist, wie kan het stoppen'), 'Vandaag: één stap. Begin met Wie beslist, wie kan het stoppen.');
  assert.equal(tEn('guideStep', 'Who decides'), 'Today: one step. Start with Who decides.');
  const seen = new Set(Array.from({ length: 12 }, (_, i) => guideLine(tNl, 'guideHome', `2026-12-${String(i + 1).padStart(2, '0')}`)));
  assert.ok(seen.size > 1);
});

test('introGuideModel: idle with a line until the intro is seen, then no line; no intro, no Ken', () => {
  assert.deepEqual(introGuideModel(stOn(), withIntro), { mood: 'idle', line: 'guideIntro' });
  assert.deepEqual(introGuideModel(markIntroSeen(stOn(), 'pm.run'), withIntro), { mood: 'right', line: null });
  assert.equal(introGuideModel(stOn(), noIntro), null);
  assert.equal(introGuideModel(stOff(), withIntro), null);
});

test('guideIntro: 72 px, the line while unseen, silent once seen; null without intro or with the guide off', () => {
  const el = guideIntro(appFor(stOn()), withIntro);
  const a = el.querySelector('.guide');
  assert.ok(a.classList.contains('guide-72'));
  assert.equal(a.getAttribute('src'), 'brand/ken/sit.webp');
  assert.equal(el.querySelector('.guide-say').textContent, 'Eerst het grote plaatje, dan de details.');
  assert.equal(guideIntro(appFor(stOn(), tEn, 'en'), withIntro).querySelector('.guide-say').textContent, 'The big picture first, then the details.');
  const seen = guideIntro(appFor(markIntroSeen(stOn(), 'pm.run')), withIntro);
  assert.ok(seen.querySelector('img.guide'));
  assert.equal(seen.querySelector('.guide-say'), null);
  assert.equal(guideIntro(appFor(stOn()), noIntro), null);
  assert.equal(guideIntro(appFor(stOff()), withIntro), null);
});

test('guideIntro: the heading goes beside him; guideIntroSeen drops the line in place', () => {
  const heading = document.createElement('h2');
  heading.textContent = 'Begin hier';
  const el = guideIntro(appFor(stOn()), withIntro, heading);
  assert.ok(el.querySelector('h2'), 'the heading is part of the block, no separate gap');
  const guideEl = el.querySelector('.guide');
  el.getBoundingClientRect = () => ({ height: 118 }); // the bubble makes the block taller than the tower
  guideIntroSeen(el);
  assert.equal(el.style.minHeight, '118px', 'the block keeps its height when the bubble goes: nothing below moves');
  assert.equal(el.querySelector('.guide'), guideEl, 'same element, no re-render');
  assert.equal(el.querySelector('.guide-say'), null);
  assert.ok(el.querySelector('h2'));
  guideIntroSeen(el); // idempotent
  assert.equal(el.querySelector('.guide'), guideEl);
});

test('Ken is a picture plus one line: never a button or link, empty alt', () => {
  for (const el of [guideGreeting(appFor(stOn()), { subject: 'speak' }), guideIntro(appFor(stOn()), withIntro)]) {
    assert.equal(el.querySelectorAll('button, a').length, 0);
    assert.equal(el.querySelector('.guide').getAttribute('alt'), '');
  }
});

test('guide sizes 48, 72 and 124 have styles', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const n of [48, 72, 124]) assert.match(css, new RegExp(`\\.guide-${n}\\b`));
});

// ---- Review (Task 8): the start screen greets too, and no home shows two guide lines ----
const { renderHome } = await import('../src/ui/home.js');
const { DECK_OFF } = await import('../src/core/reel.js');
const promptsNl = (await import('../src/content/prompts.nl.js')).default;
const homeApp = (subject, state) => ({
  t: tNl, lang: 'nl', today: () => '2026-11-02', state, subject, content: promptsNl, session: null,
  setState(s) { this.state = s; }, go() {}, setSubject() {}, openModule: () => new Promise(() => {}), dueReviews: () => [],
});
// These tests are about the Ken card, which serves whatever has no deck: every deck is switched off here.
DECK_OFF.push(...MODULES.filter((m) => m.parts).map((m) => m.id));
const renderHomeOf = (subject, state) => { const root = document.createElement('div'); renderHome(homeApp(subject, state), {}, root); return root; };
const guideCount = (root) => ({
  andons: root.querySelectorAll('.guide').length,
  lines: root.querySelectorAll('.guide-say').length + root.querySelectorAll('.guide-line').length,
});
const halfDone = () => ({ ...stOn(), xpDays: { '2026-11-02': 18 } });

test('start screen: Andon greets between the head and the one begin button; gone with the guide off', () => {
  const main = renderHomeOf('start', stOn()).querySelector('main');
  const kids = [...main.children];
  const g = kids.findIndex((e) => e.classList.contains('guide-greeting'));
  assert.ok(g >= 0, 'a greeting on the start screen');
  assert.equal(kids[g].getAttribute('data-subject'), 'start');
  assert.ok(kids[g].querySelector('.guide-72'));
  assert.ok(kids.findIndex((e) => e.classList.contains('start-head-wrap')) < g, 'under the head');
  assert.ok(kids.findIndex((e) => e.classList.contains('begin-btn')) > g, 'above the begin button');
  const off = renderHomeOf('start', stOff());
  assert.equal(off.querySelector('.guide-greeting'), null);
  assert.equal(off.querySelector('.guide'), null);
});

test('every home shows at most one Andon and one guide line, also with the daily goal half done', () => {
  for (const subject of ['start', 'speak', 'pm', 'eng']) {
    for (const st of [stOn(), halfDone()]) {
      const c = guideCount(renderHomeOf(subject, st));
      // Speaking (unslop phase 4): Andon is there only with the goal line, and has no bubble.
      const quiet = subject === 'speak';
      assert.equal(c.andons, quiet ? (Object.keys(st.xpDays).length ? 1 : 0) : 1, `${subject}: ${c.andons} Andons`);
      assert.equal(c.lines, quiet ? 0 : 1, `${subject}: ${c.lines} guide lines`);
    }
    const st = halfDone();
    const off = guideCount(renderHomeOf(subject, { ...st, settings: { ...st.settings, guide: false } }));
    assert.deepEqual(off, { andons: 0, lines: 0 }, `${subject} with the guide off`);
    assert.equal(renderHomeOf(subject, { ...st, settings: { ...st.settings, guide: false } }).querySelector('.goal-line'), null, `${subject}: no goal line with the guide off`);
  }
});

// Look Task 6: on a course home Ken sits in the Continue card; on the start screen he still greets.
const sayEl = (root) => root.querySelector('.guide-greeting .guide-say') || root.querySelector('.course-today .guide-say');
const sayOf = (root) => sayEl(root).textContent;
const isDayOrStep = (txt) => tNl('guideHome').includes(txt) || /^Vandaag: één stap\. Begin met /.test(txt) || txt === tNl('courseWhy_done');

test('every home with the goal half done: a separate small goal line (XP today / goal) under the bubble; the bubble is never the XP left', () => {
  for (const subject of ['start', 'speak', 'pm', 'eng']) {
    const root = renderHomeOf(subject, halfDone());
    const line = root.querySelector('.guide-greeting .goal-line') || root.querySelector('.goal-line');
    if (subject === 'speak') {
      // Speaking: only the goal line, small beside the tower; no bubble to compare with.
      assert.ok(line, 'speak: goal line');
      assert.equal(line.textContent, 'Nog 12 XP tot je dagdoel.');
      assert.equal(root.querySelector('.guide-say'), null);
      assert.equal(renderHomeOf(subject, stOn()).querySelector('.goal-line'), null);
      continue;
    }
    assert.ok(line, `${subject}: goal line`);
    // The clearer wording: what is left to do, not a second "x van y" beside the ring.
    assert.equal(line.textContent, 'Nog 12 XP tot je dagdoel.');
    assert.equal(line.tagName, 'P');
    assert.notEqual(line, sayEl(root), 'not Andon\'s sentence');
    assert.doesNotMatch(sayOf(root), /XP/, `${subject}: the greeting no longer carries the XP left`);
    assert.ok(subject === 'pm' || subject === 'eng' ? sayOf(root).length > 3 : isDayOrStep(sayOf(root)), `${subject}: ${sayOf(root)}`);
    assert.equal(renderHomeOf(subject, stOn()).querySelector('.goal-line'), null, 'nothing done yet: no goal line');
    assert.equal(renderHomeOf(subject, { ...stOn(), xpDays: { '2026-11-02': 30 } }).querySelector('.goal-line'), null, 'goal reached: no goal line');
  }
});

test('Andon names the step instead of pointing below (Projects and Engineering homes, the start screen)', () => {
  for (const subject of ['pm', 'eng']) {
    const root = renderHomeOf(subject, stOn());
    // the Continue card's button names the step; Ken's bubble says why and never points below
    assert.match(root.querySelector('.course-today .today-go').textContent, /Verder met \S/, subject);
    assert.doesNotMatch(sayOf(root), /hieronder/);
  }
  assert.doesNotMatch(sayOf(renderHomeOf('start', stOn())), /hieronder|below/);
});

test('stepName: the topic of a lesson step, a due round by its count; nothing when done', () => {
  const lesson = { reason: 'lesson', moduleId: 'pm.plan', lessonId: MODULES.find((m) => m.id === 'pm.plan').lessons[0] };
  assert.ok(stepName(appFor(stOn()), lesson).length > 3);
  assert.equal(stepName(appFor(stOn()), { reason: 'due', count: 7 }), '7 vragen om op te halen');
  assert.equal(stepName(appFor(stOn()), { reason: 'done' }), null);
  assert.equal(stepName(appFor(stOn()), null), null);
});

test('stepName mid-sentence: a kept question starts lower case after "Begin met" / "Start with"', () => {
  const el = guideGreeting(appFor(stOn()), { subject: 'pm', pick: { reason: 'maintain', questionId: 'pm.plan.x#r0' } });
  assert.equal(el.querySelector('.guide-say').textContent, 'Vandaag: één stap. Begin met één vraag om scherp te blijven.');
  const en = guideGreeting(appFor(stOn(), tEn, 'en'), { subject: 'pm', pick: { reason: 'maintain', questionId: 'pm.plan.x#r0' } });
  assert.equal(en.querySelector('.guide-say').textContent, 'Today: one step. Start with one question to keep it sharp.');
});

test('Andon\'s step name is final on first paint: no later swap to the lesson title (no reflow under the bubble)', async () => {
  const plan = MODULES.find((m) => m.id === 'pm.plan');
  const lessonId = plan.topics[0].levels[0];
  let loads = 0;
  const app = { ...appFor(stOn()), openModule: () => { loads += 1; return Promise.resolve({ lessons: [{ id: lessonId, title: 'Een heel andere, veel langere lestitel dan het onderwerp' }] }); } };
  const el = guideGreeting(app, { subject: 'pm', pick: { reason: 'lesson', subject: 'pm', moduleId: 'pm.plan', lessonId } });
  const first = el.querySelector('.guide-say').textContent;
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(el.querySelector('.guide-say').textContent, first);
  assert.equal(first, `Vandaag: één stap. Begin met ${plan.topics[0].title.nl}.`);
  assert.equal(loads, 0, 'the greeting loads no module');
});

test('everything done: Andon says so with the existing done wording, not a pointer', () => {
  const el = guideGreeting(appFor(stOn()), { subject: 'pm', pick: { reason: 'done' } });
  assert.equal(el.querySelector('.guide-say').textContent, tNl('courseWhy_done'));
  assert.equal(el.getAttribute('data-line'), 'done');
});

test('everything done on the Projects home: the done sentence is said once (Andon), not again in the card under him', () => {
  const lessons = Object.fromEntries(MODULES.filter((m) => m.subject === 'pm').flatMap((m) => m.lessons)
    .map((id) => [id, { passed: 1, situation: { ts: 1 }, sayIt: 1 }]));
  // v18: with every lesson done the next step is a practice test, one a day; one done today leaves nothing.
  const tested = { 'pm.plan/level/1': { best: 80, last: 80, attempts: 1, lastDay: '2026-11-02', byTopic: {}, items: [] } };
  const st = { ...stOn(), courses: { pm: { lessons, sessions: [], tests: tested } } };
  const count = (root) => root.textContent.split(tNl('courseWhy_done')).length - 1;
  const root = renderHomeOf('pm', st);
  assert.equal(root.querySelector('.course-today').getAttribute('data-reason'), 'done');
  assert.equal(count(root), 1);
  assert.equal(root.querySelectorAll('.map-place.is-next').length, 0, 'the map marks nothing');
  // with the guide off the card keeps the sentence
  assert.equal(count(renderHomeOf('pm', { ...st, settings: { ...st.settings, guide: false } })), 1);
});

// ---- Andon recognisable (v17): status light, name, speech bubble, one-time introduction ----
const { statusModel, andonIntroSeen, markAndonIntroSeen, leaveAndonIntro } = await import('../src/ui/guide.js');
const dueState = (st = stOn()) => ({ ...st, courseReviews: { 'nl|eng.flow.takt#r0': { subject: 'eng', lesson: 'eng.flow.takt', box: 1, due: '2026-11-01' } } });

test('statusModel: what is due and whether the goal is done; pure', () => {
  assert.deepEqual(statusModel({}), { status: 'ok', due: 0, goalDone: false, on: ['g-low'], warn: [], key: 'g-low' });
  assert.deepEqual(statusModel({ due: 3 }), { status: 'due', due: 3, goalDone: false, on: [], warn: ['g-mid'], key: 'g-mid' });
  assert.equal(statusModel({ due: 0, goalDone: true }).goalDone, true);
  assert.equal(statusModel({ due: 2, goalDone: true }).due, 2);
});

test('greeting: Ken with one bubble, the status as text for a screen reader, the picture has an empty alt', () => {
  const el = guideGreeting(appFor(stOn()), { subject: 'start' });
  assert.equal(el.getAttribute('data-status'), 'ok');
  assert.equal(el.querySelector('img.guide').getAttribute('alt'), '');
  assert.equal(el.querySelectorAll('.bubble').length, 1);
  assert.equal(el.querySelectorAll('.guide-name').length, 0, 'no name label under the picture');
  assert.equal(el.querySelector('.sr').textContent, tNl('andonClear'));
  assert.equal(guideGreeting(appFor(stOn(), tEn, 'en'), { subject: 'start' }).querySelector('.sr').textContent, tEn('andonClear'));
  const waiting = guideGreeting(appFor(dueState()), { subject: 'eng' });
  assert.equal(waiting.getAttribute('data-status'), 'due');
  assert.equal(waiting.querySelector('.sr').textContent, tNl('andonDue', 1));
  assert.equal(guideGreeting(appFor(dueState()), { subject: 'pm' }).getAttribute('data-status'), 'ok', 'a course home counts its own queue');
  assert.equal(guideGreeting(appFor(dueState()), { subject: 'start' }).getAttribute('data-status'), 'due', 'the start screen counts all');
  assert.equal(guideGreeting(appFor({ ...stOn(), xpDays: { '2026-11-02': 30 } }), { subject: 'pm' }).querySelector('.sr').textContent, tNl('andonGoal'));
});

test('greeting: with questions waiting and no step to name, the bubble says how many', () => {
  const el = guideGreeting(appFor(dueState()), { subject: 'start' });
  assert.equal(el.getAttribute('data-line'), 'day');
  assert.equal(el.querySelector('.bubble').textContent, tNl('andonDue', 1));
});

test('introduction: once per device, Ken walks in with kenIntro, marked at once (device-only ui flag)', () => {
  const app = appFor(stNew());
  let saved = null;
  app.setState = (s) => { saved = s; app.state = s; };
  const first = guideGreeting(app, { subject: 'start' });
  assert.equal(first.getAttribute('data-line'), 'intro');
  assert.equal(first.querySelector('.guide-say').textContent, tNl('kenIntro'));
  assert.equal(first.querySelector('.guide').getAttribute('src'), 'brand/ken/walk.webp');
  assert.equal(saved.ui.andonIntro, true);
  // A redraw of a home in the same visit (sync after boot, subject switch)
  // keeps the introduction and marks nothing more.
  let writes = 0;
  app.setState = (s) => { writes += 1; app.state = s; };
  const again = guideGreeting(app, { subject: 'start', goal: true });
  assert.equal(again.getAttribute('data-line'), 'intro', 'a redraw does not swallow the introduction');
  assert.equal(again.querySelector('.guide-say').textContent, tNl('kenIntro'));
  assert.equal(writes, 0, 'marked only once');
  // Switching subject is a navigation of his own: the next home has its day line.
  assert.notEqual(guideGreeting(app, { subject: 'eng' }).getAttribute('data-line'), 'intro', 'a subject switch ends it');
  assert.notEqual(guideGreeting(app, { subject: 'start' }).getAttribute('data-line'), 'intro', 'and it does not come back');
  // Leaving the homes ends it too.
  const app2 = appFor(stNew());
  app2.setState = (s) => { app2.state = s; };
  guideGreeting(app2, { subject: 'pm' });
  leaveAndonIntro(app2);
  assert.notEqual(guideGreeting(app2, { subject: 'pm' }).getAttribute('data-line'), 'intro', 'after leaving home');
  const second = guideGreeting(app, { subject: 'start' });
  assert.notEqual(second.getAttribute('data-line'), 'intro');
  assert.equal(second.querySelector('.guide').getAttribute('src'), 'brand/ken/sit.webp');
  assert.ok(tNl('guideHome').includes(second.querySelector('.guide-say').textContent));
  // A fresh visit (new app session) with the flag stored: no introduction.
  assert.notEqual(guideGreeting(appFor(app.state), { subject: 'start' }).getAttribute('data-line'), 'intro');
  assert.equal(guideGreeting(appFor(stNew(), tEn, 'en'), { subject: 'start' }).querySelector('.guide-say').textContent, tEn('kenIntro'));
  const off = appFor(stOff());
  let touched = false;
  off.setState = () => { touched = true; };
  assert.equal(guideGreeting(off, { subject: 'start' }), null);
  assert.equal(touched, false, 'guide off: nothing is marked');
  assert.equal(andonIntroSeen(stNew()), false);
  const m = markAndonIntroSeen(stNew());
  assert.equal(andonIntroSeen(m), true);
  assert.equal(markAndonIntroSeen(m), m);
});

test('introduction: one Andon and one line on a first start, on the start screen and the course homes; the speaking home never introduces him', () => {
  for (const subject of ['start', 'pm', 'eng']) {
    assert.deepEqual(guideCount(renderHomeOf(subject, stNew())), { andons: 1, lines: 1 }, subject);
  }
  assert.deepEqual(guideCount(renderHomeOf('speak', stNew())), { andons: 0, lines: 0 }, 'speak');
});

test('storage keeps ui.andonIntro only as true; css has the wolf, the bubble and its tail', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const sel of ['.guide.flip', '.guide-says', '.guide-says .bubble::before']) assert.ok(css.includes(sel), sel);
  for (const gone of ['.g-seg', '.g-housing', '.g-halo', '.guide-svg']) assert.ok(!css.includes(gone), `${gone} is gone`);
  const { load } = await import('../src/core/storage.js');
  const backend = (v) => ({ getItem: () => JSON.stringify({ ui: { andonIntro: v } }), setItem() {} });
  assert.equal(load(backend(true)).ui.andonIntro, true);
  assert.equal('andonIntro' in load(backend('yes')).ui, false);
  assert.equal('andonIntro' in load({ getItem: () => null, setItem() {} }).ui, false, 'existing learners see it once');
});

test('the introduction ends on the next navigation away from the homes, not on a redraw of home', async () => {
  const fs = await import('node:fs');
  const src = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(src, /if \(screen !== 'home'\) leaveAndonIntro\(this\)/);
});

test('Ken is introduced as the guide and the name is not explained; Andon is not seen by the learner', () => {
  for (const [t, who] of [[tNl, 'nl'], [tEn, 'en']]) {
    const intro = t('kenIntro');
    assert.match(intro, /Ken/, who);
    assert.doesNotMatch(intro, /!/);
    assert.doesNotMatch(intro, /ken is|betekent|means|beyond my ken/i, `${who}: the meaning waits for the medal`);
    for (const key of ['guideShow', 'guideHelp', 'guideWrong', 'kenIntro', 'andonDue', 'andonClear', 'andonGoal', 'guideStatusOk', 'guideStatusDue']) {
      const v = [].concat(t(key, 3)).join(' ');
      assert.doesNotMatch(v, /andon/i, `${who} ${key}`);
    }
  }
});

test('poseFor: the deck moods map to their own poses', () => {
  for (const [m, p] of [['cheer', 'cheer'], ['think', 'think'], ['howl', 'howl'], ['peek', 'peek'], ['rest', 'rest'], ['go', 'walk'], ['view', 'back'], ['celebrate', 'back'], ['zzz', 'sit']]) assert.equal(poseFor(m), p, m);
});

test('guide(): a deck mood gives its pose and the motion class; sizes 96 and 128 are classes', () => {
  const st = { settings: { guide: true } };
  const el = guide(st, { mood: 'cheer', motion: 'hop' });
  assert.equal(el.getAttribute('src'), 'brand/ken/cheer.webp');
  assert.ok(el.classList.contains('ken-hop'));
  for (const motion of ['walk-in', 'peek-up', 'hop', 'tilt', 'rise']) assert.ok(guide(st, { motion }).classList.contains(`ken-${motion}`), motion);
  assert.ok(!/\bken-/.test(guide(st, {}).getAttribute('class')), 'no motion by default');
  assert.ok(guide(st, { size: 96 }).classList.contains('guide-96'));
  assert.ok(guide(st, { size: 128 }).classList.contains('guide-128'));
});

test('guide off: every mood gives null, also for guideSays', () => {
  const off = { settings: { guide: false } };
  for (const mood of ['idle', 'go', 'view', 'celebrate', 'cheer', 'think', 'howl', 'peek', 'rest']) {
    assert.equal(guide(off, { mood, motion: 'hop' }), null, mood);
    assert.equal(guideSays(off, { mood, line: 'Hi' }), null, mood);
  }
});

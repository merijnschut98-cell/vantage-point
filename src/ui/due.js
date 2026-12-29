// A due session ("Ophalen"): up to ten questions from one track, recalled before they fade. One stack of cards
// (cardrun.js): the first question is the first card, the right answer turns it, a swipe goes on, the result is the last
// card. What counts is his first try on a question, as before. It is recorded once, at the last answer or when he
// leaves halfway (the cross, back, or the app to the background); what he did not answer stays due. See applyDue.
import { h } from './dom.js';
import { ico } from './icons.js';
import { cardRun } from './cardrun.js';
import { celebration } from './flairui.js';
import { guide } from './guide.js';
import { applyDue, questionById, reviewsLeftToday } from '../core/course.js';
import { dueSession, isOwned } from '../core/coursereview.js';
import { hasChart, withCharts } from '../core/chart.js';
import { moduleOf, subjectOf, lessonOf, loadPictures } from '../content/courses/index.js';
import { seededRng } from '../core/lesson.js';
import { isSober } from '../core/micro.js';

const seedOf = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const only = (map, ids) => Object.fromEntries(ids.map((id) => [id, map[id]]));

export function renderDue(app, { subject, questionIds = null, maintenance = false, prep = null }, root) {
  const t = app.t;
  const seq = app.navSeq;
  const home = () => app.go('home');
  const main = h('main', { class: 'screen lesson due' }, h('p', { class: 'muted loading' }, '…'));
  let deck = null; // the card run, once the questions are there
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => (deck ? deck.close(home) : home()) }, ico('x')),
      h('div', { class: 'round-title' }, ico('repeat'), ' ', t('dueTitle')), h('div', {})),
    main);

  const ids = (questionIds || dueSession(app.state.courseReviews, app.today(), subject, app.lang, seededRng(seedOf(`${app.today()}|${subject}`)), { left: reviewsLeftToday(app.state, subject, app.today()) }))
    .filter((id) => subjectOf(id) === subject);
  if (!ids.length) {
    main.replaceChildren(h('section', { class: 'card' }, h('p', {}, t('dueNone'))),
      h('button', { class: 'btn btn-primary', onclick: home }, t('backToCourse')));
    return undefined;
  }

  const lang = app.lang;
  let questions = [];
  let sober = () => false; // is this question from a sober lesson; known once the modules are in
  const first = {}; // question id -> right on the first try
  const sure = {}; // question id -> that try was without a hint
  const saved = new Set(); // the ids that are recorded
  const got = { run: null, xp: 0, owned: 0, goalReached: false };

  // Records what he answered since the last time; done = the session is finished. Nothing new: nothing happens.
  function save(done) {
    const fresh = Object.keys(first).filter((id) => !saved.has(id));
    if (!fresh.length && !(done && got.run)) return;
    fresh.forEach((id) => saved.add(id));
    const owned = () => fresh.filter((id) => isOwned(app.state.courseReviews, lang, id)).length;
    const before = owned();
    const res = applyDue(app.state, { subject, results: only(first, fresh), sure: only(sure, fresh), lang, maintenance, prep, done, after: got.run }, app.today(), Date.now());
    app.setState(res.state);
    got.run = res.run;
    got.xp += res.xp;
    got.owned += owned() - before;
    got.goalReached = got.goalReached || res.goalReached;
  }

  // The phone may end an app in the background without a word, so that counts as leaving too.
  const onHide = () => { if (document.visibilityState === 'hidden') save(false); };
  document.addEventListener('visibilitychange', onHide, true); // before the app's own listener, which sends what is not synced yet

  function result(el) {
    el.classList.add('due-done');
    const head = (text) => h('h2', { class: 'card-title', tabindex: '-1' }, text);
    const back = h('div', { class: 'run-on' }, h('button', { type: 'button', class: 'btn btn-quiet due-back', onclick: home }, t('backToCourse')));
    const answered = Object.keys(first).length;
    // Everything skipped: nothing is scheduled, no round, no XP.
    if (!answered) {
      const title = head(t('dueAllSkipped'));
      el.replaceChildren(title, back);
      return title;
    }
    const title = head(t('dueDone'));
    const calm = questions.some((q) => sober(q)); // the end of a session with a sober card stays sober too
    const mark = guide(app.state, { mood: 'celebrate', size: 72, sober: calm }) || h('p', { class: 'done-mark' }, ico('brain'));
    const c = celebration(app, { goalReached: got.goalReached, xp: 0 }, { mark, subject, gained: got.xp, sober: calm });
    const skipped = questions.length - answered;
    el.classList.toggle('celebrate', !!c.big && !calm);
    el.replaceChildren(...[
      c.nodes[0],
      title,
      h('p', { class: 'xp-line xp-rise' }, `+${got.xp} XP`),
      ...c.nodes.slice(1),
      got.owned > 0 ? h('p', { class: 'muted' }, t('dueOwned', got.owned)) : null,
      skipped > 0 ? h('p', { class: 'muted' }, t('dueSkippedLeft', skipped)) : null,
      back,
    ].filter(Boolean));
    return title;
  }

  const load = async (id) => {
    try {
      const mod = await app.openModule(subject, id);
      const pics = ids.some((q) => moduleOf(q) === id && hasChart(questionById([mod], q))) ? await (app.loadPictures || loadPictures)(id) : null;
      return { id, lessons: mod.lessons, pics };
    } catch { return null; }
  };
  Promise.all([...new Set(ids.map(moduleOf))].map(load)).then((all) => {
    if (seq !== app.navSeq) return;
    const loaded = all.filter(Boolean);
    const pics = Object.assign({}, ...loaded.map((m) => m.pics));
    questions = withCharts(ids.map((id) => questionById(loaded, id)).filter(Boolean), pics); // no chart, no question about it
    if (!questions.length) {
      main.replaceChildren(h('section', { class: 'card load-error' }, h('p', {}, t('loadError')),
        h('button', { class: 'btn btn-primary', onclick: () => app.go('due', { subject, questionIds, maintenance, prep }) }, t('retry'))));
      return;
    }
    const lessons = loaded.flatMap((m) => m.lessons || []);
    sober = (q) => isSober(lessons, q.id);
    deck = cardRun(app, { root, main, name: t('dueTitle'), result });
    deck.open({
      questions,
      termsOf: (q) => (lessons.find((l) => l.id === lessonOf(q.id)) || {}).terms || [],
      stakeOf: () => 'none',
      sober,
      lookBack: true,
      skippable: true, // v18: a skipped question stays due
      onFirst: ({ q, ok, sure: s }) => { first[q.id] = ok; sure[q.id] = s; },
      onDone: () => save(true),
    });
  });

  return () => {
    document.removeEventListener('visibilitychange', onHide, true);
    save(false);
    if (deck) deck.stop();
  };
}

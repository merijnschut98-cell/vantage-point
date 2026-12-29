// "Dit ken ik al" (23 and 24 Dec): the quiet buttons on the module screen, and the check itself, as one stack of
// cards like a lesson: the intro, the questions (one answer counts; the card turns and shows right or wrong and
// why), the result. A swipe or the small arrow goes on. Left halfway, it goes on at the same question that day.
// The rules are in core/levelcheck.js. All texts from content files go in as text, never as HTML.
import { h } from './dom.js';
import { ico } from './icons.js';
import { cardRun } from './cardrun.js';
import { celebration } from './flairui.js';
import { levelUpStep, levelUpPending, noteLevelReached, noteSoberLevel } from './levelup.js';
import { MODULES, loadPictures } from '../content/courses/index.js';
import { hasChart, withCharts } from '../core/chart.js';
import { FROM_MODULE } from '../core/moduleexit.js';
import {
  CHECK_LEVELS, CHECK_MIN, CHECK_XP, checkOpen, triedToday, eligibleCount, composeCheck, applyCheck, canUndo, undoCheck, runOf, resumeCheck, keepAnswer, xpGiven,
} from '../core/levelcheck.js';
import { isSober } from '../core/micro.js';

const answered = (run) => Object.keys(run.given).length;

const checkButton = (app, meta, level, label) => h('button', {
  type: 'button', class: 'btn btn-quiet small known-btn', 'data-level': String(level),
  onclick: () => app.go('known', { subject: meta.subject, moduleId: meta.id, level, from: FROM_MODULE }),
}, label);

// The buttons under "continue": the check of each level that is open (one at a time in practice), the line that
// says "tomorrow" after an attempt, and the undo while nothing is built on a level. null when there is nothing.
export function knownSection(app, meta) {
  const t = app.t;
  const today = app.today();
  const box = h('div', { class: 'known-row' });
  const checks = [];
  const undos = []; // below the checks: the way on comes first
  for (const level of CHECK_LEVELS) {
    const name = t(`level_${level}`);
    if (checkOpen(app.state, meta, level)) {
      const holder = h('div', { class: 'known-item' });
      box.append(holder);
      const run = runOf(app.state, meta, level, today);
      if (run) holder.append(checkButton(app, meta, level, t('knownGoOn', name, answered(run) + 1)));
      else if (triedToday(app.state, meta, level, today)) holder.append(h('p', { class: 'muted small known-tomorrow' }, t('knownTomorrow', name)));
      else checks.push({ level, name, holder });
    }
    if (canUndo(app.state, meta, level)) {
      // Two taps: an undo by accident would cost a day.
      let sure = false;
      const btn = h('button', {
        type: 'button', class: 'btn btn-quiet small known-undo',
        onclick: () => {
          if (!sure) { sure = true; btn.textContent = t('knownUndoSure'); return; }
          app.setState(undoCheck(app.state, meta, level, Date.now()));
          app.go('module', { subject: meta.subject, moduleId: meta.id });
        },
      }, t('knownUndo', name));
      undos.push(h('div', { class: 'known-item' }, btn));
    }
  }
  box.append(...undos);
  if (!box.childNodes.length) return null;
  // The button shows once the questions are counted: a level with too few of them says so.
  if (checks.length) {
    Promise.resolve().then(() => app.openModule(meta.subject, meta.id)).then((mod) => {
      for (const { level, name, holder } of checks) {
        holder.replaceChildren(eligibleCount(app.state, meta, level, mod) < CHECK_MIN
          ? h('p', { class: 'muted small known-few' }, t('knownFew', name))
          : checkButton(app, meta, level, t('knownBtn', name)));
      }
    }).catch(() => {});
  }
  return box;
}

export function renderLevelCheck(app, params, root) {
  const { subject, moduleId, level } = params || {};
  const t = app.t;
  const seq = app.navSeq;
  const meta = MODULES.find((m) => m.id === moduleId);
  if (!meta || !CHECK_LEVELS.includes(level)) { app.go('home'); return undefined; }
  const exit = () => app.go('module', { subject: meta.subject, moduleId: meta.id });
  const main = h('main', { class: 'screen lesson level-check' });
  const name = t(`level_${level}`);
  let deck = null; // the card run, once there is one
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => (deck ? deck.close(exit) : exit()) }, ico('x')),
      h('div', { class: 'round-title' }, t('knownName')), h('div', {})),
    main);
  const title = h('h1', { class: 'card-title', tabindex: '-1' }, `${meta.title[app.lang] || meta.title.en} · ${name}`);
  const back = (go = exit) => h('button', { type: 'button', class: 'btn btn-quiet known-back', onclick: go }, t('knownBack'));
  const closed = (line) => { main.replaceChildren(h('section', { class: 'card test-intro' }, title, h('p', {}, line)), back()); return undefined; };

  const run = runOf(app.state, meta, level, app.today());
  if (!checkOpen(app.state, meta, level)) return closed(t('knownClosed'));
  if (!run && triedToday(app.state, meta, level, app.today())) return closed(t('knownTomorrow', name));

  // Speaking: knowing it is not yet saying it, and neither screen may suggest so.
  const speakNote = () => (meta.subject === 'speak' ? h('p', { class: 'small known-speak' }, t('knownSpeak')) : null);
  let questions = null;
  let mod = null;
  let results = run ? { ...run.given } : {};
  let day = run ? run.day : null; // the day it began: past midnight he can finish what is on screen
  let outcome = null;

  // ---- the intro
  const line = h('p', { class: 'known-intro', 'aria-live': 'polite' });
  const note = h('div', { 'aria-live': 'polite' });
  deck = cardRun(app, {
    root, main, name: t('knownBtn', name), result,
    intro: { name: `${title.textContent}. ${t('knownName')}`, nodes: [title, line, speakNote(), h('p', { class: 'small muted' }, t('knownLeave')), note] },
  });
  deck.cards.result.classList.add('known-done');

  // The questions of today's run, else a new draw. A failed load leaves the error and a retry.
  let fails = 0;
  const load = () => app.openModule(subject, meta.id).then(async (loaded) => {
    let list = (run && resumeCheck(run, meta, level, loaded)) || null;
    if (!list) { results = {}; day = null; list = composeCheck(app.state, meta, level, loaded); }
    if (list.some(hasChart)) list = withCharts(list, await (app.loadPictures || loadPictures)(meta.id, fails));
    if (list.length < CHECK_MIN) { line.textContent = t('knownFew', name); return; }
    mod = loaded;
    questions = list;
    const at = Object.keys(results).length;
    line.textContent = t('knownIntro', list.length, list.length - 1, xpGiven(app.state, meta, level) ? 0 : CHECK_XP);
    note.replaceChildren(...(at ? [h('p', { class: 'known-at' }, t('knownAt', at + 1, list.length))] : []));
    deck.open({
      questions, once: true, from: at, stakeOf: () => 'none',
      sober: (q) => isSober(mod.lessons, q.id),
      onStart: () => { if (!day) day = app.today(); },
      onCard: ({ q, firstTry, last }) => {
        results = { ...results, [q.id]: firstTry };
        if (!last) app.setState(keepAnswer(app.state, { meta, level, questions, results }, day));
      },
      onDone: ({ sure }) => finish(sure),
    });
  }).catch(() => {
    if (seq !== app.navSeq) return;
    fails += 1;
    note.replaceChildren(h('p', { class: 'note' }, t('testLoadError')),
      h('button', { type: 'button', class: 'btn btn-quiet known-retry', onclick: () => { note.replaceChildren(); load(); } }, t('retry')));
  });

  // Recorded with the last answer, so leaving on its back loses nothing; the result is the next card.
  function finish(sure) {
    const before = app.state;
    outcome = applyCheck(before, { subject: meta.subject, meta, level, questions, results, sure, lang: app.lang, day }, app.today(), Date.now());
    if (outcome) app.setState(noteLevelReached(before, outcome.state, meta));
    outcome = outcome && { ...outcome, reached: !levelUpPending(before, meta.id) && levelUpPending(app.state, meta.id) };
    if (outcome && outcome.reached && questions.some((q) => isSober(mod.lessons, q.id))) noteSoberLevel(meta.id);
  }

  // ---- the result
  const topicTitle = (id) => { const tp = (meta.topics || []).find((x) => x.id === id); return tp ? (tp.title[app.lang] || tp.title.en) : id; };
  function result(el) {
    const res = outcome;
    const head = h('h2', { class: 'card-title', tabindex: '-1' }, !res ? t('knownClosed') : res.passed ? t('knownPassed') : t('knownFailed'));
    if (!res) { el.replaceChildren(head, back()); return head; }
    el.classList.add(res.passed ? 'passed' : 'missed');
    const sober = (questions || []).some((q) => isSober(mod.lessons, q.id)); // a check over a sober lesson ends soberly
    const c = celebration(app, res, { subject: meta.subject, outcome: res.passed ? 'pass' : 'miss', say: false, sober });
    const up = levelUpStep(app, {
      meta, subject: meta.subject, moduleId: meta.id, params: { from: FROM_MODULE }, reached: res.reached, lesson: { sober },
      show: (view) => { deck.stop(); main.replaceChildren(view); },
    });
    const through = (fn) => (up ? up.wrap(fn) : fn);
    const above = level + 1;
    const more = res.passed && checkOpen(app.state, meta, above) && !triedToday(app.state, meta, above, app.today());
    const few = more && eligibleCount(app.state, meta, above, mod) < CHECK_MIN;
    el.replaceChildren(...[
      head,
      h('p', { class: 'result-count' }, t('testCount', res.correct, res.total)),
      res.xp ? h('p', { class: 'xp-line xp-rise' }, `+${res.xp} XP`) : null,
      ...c.nodes.filter((n) => n && n !== c.goal),
      h('p', {}, !res.passed ? t('knownFailedLine', res.total - 1) : level < 4 ? t('knownPassedOpen', name, t(`level_${above}`)) : t('knownPassedAll', name)),
      res.passed && !res.xp ? h('p', { class: 'small muted' }, t('knownXpHad')) : null,
      res.passed ? speakNote() : null,
      (res.goalReached && c.goal) || null,
      !res.passed ? h('div', {},
        h('h3', { class: 'topic-title' }, t('knownMissed')),
        h('ul', { class: 'known-missed' }, res.missed.map((m) => h('li', {}, h('button', {
          type: 'button', class: 'btn btn-quiet small known-lesson',
          onclick: () => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId: m.lessonId, from: FROM_MODULE }),
        }, ico('book-open'), ' ', t('knownOpenLesson', topicTitle(m.topicId)))))) ) : null,
      h('div', { class: 'known-on' },
        more ? (few ? h('p', { class: 'muted small known-few' }, t('knownFew', t(`level_${above}`))) : checkButton(app, meta, above, t('knownBtn', t(`level_${above}`)))) : null,
        back(through(exit))),
    ].filter(Boolean));
    return head;
  }

  load();
  return deck.stop;
}

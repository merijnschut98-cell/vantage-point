// "Dit ken ik al" (23 Dec): the quiet buttons on the module screen, and the check itself: an intro, eight
// questions in one pass (no hints, no answers in between), then every question with his answer, the right one
// and why. The rules are in core/levelcheck.js. All texts from content files go in as text, never as HTML.
import { h } from './dom.js';
import { ico } from './icons.js';
import { renderQuiz, answerNode } from './quiz.js';
import { chartAgain } from './chart.js';
import { MODULES, loadPictures } from '../content/courses/index.js';
import { valueText } from '../core/questionkinds.js';
import { hasChart, withCharts } from '../core/chart.js';
import { FROM_MODULE } from '../core/moduleexit.js';
import {
  CHECK_LEVELS, CHECK_MIN, checkOpen, triedToday, eligibleCount, composeCheck, applyCheck, canUndo, undoCheck,
} from '../core/levelcheck.js';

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
      if (triedToday(app.state, meta, level, today)) holder.append(h('p', { class: 'muted small known-tomorrow' }, t('knownTomorrow', name)));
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
  // The button shows once the questions are counted: a level with too few of them gets none.
  if (checks.length) {
    Promise.resolve().then(() => app.openModule(meta.subject, meta.id)).then((mod) => {
      for (const { level, name, holder } of checks) {
        if (eligibleCount(app.state, meta, level, mod) < CHECK_MIN) continue;
        holder.replaceChildren(h('button', {
          type: 'button', class: 'btn btn-quiet small known-btn', 'data-level': String(level),
          onclick: () => app.go('known', { subject: meta.subject, moduleId: meta.id, level, from: FROM_MODULE }),
        }, t('knownBtn', name)));
      }
    }).catch(() => {});
  }
  return box;
}

export function renderLevelCheck(app, params, root) {
  const { subject, moduleId, level } = params || {};
  const t = app.t;
  const meta = MODULES.find((m) => m.id === moduleId);
  if (!meta || !CHECK_LEVELS.includes(level)) { app.go('home'); return; }
  const exit = () => app.go('module', { subject: meta.subject, moduleId: meta.id });
  const main = h('main', { class: 'screen practice-test level-check' });
  const name = t(`level_${level}`);
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: exit }, ico('x')),
      h('div', { class: 'round-title' }, t('knownName')), h('div', {})),
    main);
  const title = h('h1', { class: 'card-title', tabindex: '-1' }, `${meta.title[app.lang] || meta.title.en} · ${name}`);
  const back = () => h('button', { class: 'btn btn-quiet', onclick: exit }, t('knownBack'));
  const closed = (line) => main.replaceChildren(h('section', { class: 'card test-intro' }, title, h('p', {}, line)), back());

  if (triedToday(app.state, meta, level, app.today())) { closed(t('knownTomorrow', name)); return; }
  if (!checkOpen(app.state, meta, level)) { closed(t('knownClosed')); return; }

  // Speaking: knowing it is not yet saying it, and neither screen may suggest so.
  const speakNote = () => (meta.subject === 'speak' ? h('p', { class: 'small known-speak' }, t('knownSpeak')) : null);
  const intro = h('p', { class: 'known-intro', 'aria-live': 'polite' });
  const note = h('div', { 'aria-live': 'polite' });
  const start = h('button', { class: 'btn btn-primary btn-big known-start', onclick: () => begin() }, ico('play'), ' ', t('testStart'));
  main.replaceChildren(h('section', { class: 'card test-intro' }, title, intro, speakNote(), h('p', { class: 'small muted' }, t('knownNoXp'))), note, start, back());

  // The same draw for the count on the intro and for the start. A failed load leaves the error and a retry.
  let drawn = null;
  let fails = 0;
  const draw = () => app.openModule(subject, meta.id).then(async (mod) => {
    let questions = composeCheck(app.state, meta, level, mod);
    if (questions.some(hasChart)) questions = withCharts(questions, await (app.loadPictures || loadPictures)(meta.id, fails));
    if (questions.length < CHECK_MIN) throw new Error('too few');
    intro.textContent = t('knownIntro', questions.length, questions.length - 1);
    return questions;
  });
  const load = () => draw().then((q) => { drawn = q; }).catch(() => { drawn = null; fails += 1; note.replaceChildren(h('p', { class: 'note' }, t('testLoadError'))); });
  let pending = load();

  function begin() {
    start.disabled = true;
    return pending.then(() => {
      if (!drawn) { note.replaceChildren(); pending = load(); start.disabled = false; return; }
      run(drawn);
    });
  }

  function run(questions) {
    const box = h('div', {});
    main.replaceChildren(box);
    const given = {};
    // Recorded when the last question is answered, so leaving on the result loses nothing; leaving before that
    // records nothing. The result takes the whole screen in place of the quiz's own review.
    renderQuiz(app, {
      questions,
      onePass: true,
      onAnswer: (q, value) => { given[q.id] = value; },
      onScore: (firstTry, sure) => {
        const res = applyCheck(app.state, { subject: meta.subject, meta, level, questions, results: firstTry, sure, lang: app.lang }, app.today(), Date.now());
        if (!res) { closed(t('knownClosed')); return; }
        app.setState(res.state);
        showResult(res, questions, firstTry, given);
      },
      onDone: () => {},
    }, box);
  }

  const topicTitle = (id) => { const tp = (meta.topics || []).find((x) => x.id === id); return tp ? (tp.title[app.lang] || tp.title.en) : id; };

  function showResult(res, questions, results, given) {
    const head = h('h2', { class: 'card-title', tabindex: '-1' }, res.passed ? t('knownPassed') : t('knownFailed'));
    const summary = h('section', { class: `card test-done known-done ${res.passed ? 'passed' : 'missed'}` },
      head,
      h('p', { class: 'result-count' }, t('testCount', res.correct, res.total)),
      res.passed
        ? h('p', {}, level === 1 ? t('knownPassedOpen', name, t('level_2')) : t('knownPassedOpen', name, t('level_3')))
        : h('p', {}, t('knownFailedLine', res.total - 1)),
      res.passed ? speakNote() : null,
      !res.passed && res.missed.length ? [
        h('h3', { class: 'topic-title' }, t('knownMissed')),
        h('ul', { class: 'known-missed' }, res.missed.map((m) => h('li', {}, h('button', {
          type: 'button', class: 'btn btn-ghost small known-lesson',
          onclick: () => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId: m.lessonId, from: FROM_MODULE }),
        }, t('knownOpenLesson', topicTitle(m.topicId)))))),
      ] : null);
    const review = h('section', { class: 'card quiz-review known-review' },
      h('h2', { class: 'card-title' }, t('knownAnswers')),
      questions.map((q) => {
        const ok = results[q.id] === true;
        return h('div', { class: `review-row${ok ? ' ok' : ' miss'}` },
          h('p', { class: 'quiz-q' }, h('span', { class: 'mark' }, ico(ok ? 'check' : 'x')), h('span', { class: 'sr' }, ok ? t('knownRightSr') : t('knownWrongSr')), ' ', q.q),
          chartAgain(t, q, app.lang),
          h('p', { class: 'small' }, t('quizYours', valueText(q, given[q.id]))),
          h('p', { class: 'small muted' }, t('knownRightIs')),
          answerNode(q),
          h('p', { class: 'muted small' }, q.why));
      }));
    main.replaceChildren(summary, review, h('button', { class: 'btn btn-primary btn-big', onclick: exit }, t('knownBack')));
    if (head.focus) head.focus({ preventScroll: true });
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
  }
}

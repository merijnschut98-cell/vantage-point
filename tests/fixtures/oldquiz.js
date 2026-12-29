// The quiz as it was before everything went into cards: a frozen copy of what src/core/course.js (the steps) and
// src/ui/quiz.js (the list with the answers) held until step 13 of
// docs/superpowers/specs/2026-12-24-everything-in-cards-design.md. The app no longer has it. The tests that prove "the
// cards store what the old screen stored" play the same answers through it. Do not change it.
import { h } from '../../src/ui/dom.js';
import { ico } from '../../src/ui/icons.js';
import { questionHint } from '../../src/core/hint.js';
import { kindOf, judge, valueText } from '../../src/core/questionkinds.js';
import { hasBody, kindBody } from '../../src/ui/quizkinds.js';
import { questionChart, chartAgain } from '../../src/ui/chart.js';
import { guide, guideSays, guideLine } from '../../src/ui/guide.js';
import { answerNode, hintLines, guessSteps, kindDetail, KIND_LABEL } from '../../src/ui/quiz.js';

const shown = (q, v) => valueText(q, v);

// One pass asks every question; review shows them all; the next pass asks only
// the misses, until every question has been right once. hints holds the
// questions he asked a hint for in this pass. sure records, on the first pass,
// whether he answered without a hint (true) or with one (false); it feeds the
// box scheduling the way "I'm guessing" used to.
export function startQuiz(questions) {
  return { order: questions.map((_, i) => i), i: 0, pass: 1, answers: {}, firstTry: {}, sure: {}, hints: {}, misses: [], phase: 'ask', prev: null };
}

// One hint for the question on screen; once only, and it can't be taken back.
export function hintQuiz(state, questions) {
  if (state.phase !== 'ask') return state;
  const id = questions[state.order[state.i]].id;
  if ((state.hints || {})[id]) return state;
  return { ...state, hints: { ...(state.hints || {}), [id]: true } };
}

export function answerQuiz(state, questions, value, sure = true) {
  if (state.phase !== 'ask') return state;
  const idx = state.order[state.i];
  const q = questions[idx];
  const ok = judge(q, value);
  const next = {
    ...state,
    answers: { ...state.answers, [q.id]: value },
    firstTry: state.pass === 1 ? { ...state.firstTry, [q.id]: ok } : state.firstTry,
    sure: state.pass === 1 ? { ...(state.sure || {}), [q.id]: sure !== false && !(state.hints || {})[q.id] } : (state.sure || {}),
    misses: ok ? state.misses : [...state.misses, idx],
    i: state.i + 1,
    last: { ...(state.last || {}), [q.id]: ok },
    prev: null,
  };
  return next.i >= state.order.length ? { ...next, phase: 'review' } : next;
}

// Take back the last answer in this pass (an accidental tap), so the
// question is asked again. Not once the review with the answers is shown.
// prev keeps what he picked (and whether it was hinted), so the screen can
// show it; the hint itself stays in hints, so it is shown again.
export function backQuiz(state, questions) {
  if (state.phase !== 'ask' || state.i === 0) return state;
  const i = state.i - 1;
  const idx = state.order[i];
  const id = questions[idx].id;
  const drop = (o) => { const c = { ...(o || {}) }; delete c[id]; return c; };
  const at = state.misses.lastIndexOf(idx);
  return {
    ...state,
    i,
    answers: drop(state.answers),
    last: drop(state.last),
    firstTry: state.pass === 1 ? drop(state.firstTry) : state.firstTry,
    sure: state.pass === 1 ? drop(state.sure) : (state.sure || {}),
    misses: at < 0 ? state.misses : state.misses.filter((_, k) => k !== at),
    prev: { id, value: (state.answers || {})[id], sure: state.pass === 1 ? (state.sure || {})[id] !== false : true },
  };
}

// "Overslaan" on a due question (v18 F3): to the end of the pass; skipped again, or
// when nothing else is left to ask, it is left out: not an answer, not a miss, still
// due. Only in the first pass. Nothing is ever recorded for it.
export function skipQuiz(state, questions) {
  if (state.phase !== 'ask' || state.pass !== 1) return state;
  const idx = state.order[state.i];
  const id = questions[idx].id;
  const again = (state.skipped || []).includes(id) || state.i === state.order.length - 1;
  const rest = state.order.filter((_, k) => k !== state.i);
  const order = again ? rest : [...rest, idx];
  const next = { ...state, order, prev: null, skipped: [...(state.skipped || []), id], left: [...(state.left || []), ...(again ? [id] : [])] };
  if (next.i >= order.length) return { ...next, phase: Object.keys(state.answers).length ? 'review' : 'done' };
  return next;
}

export function continueQuiz(state) {
  if (state.phase !== 'review') return state;
  if (!state.misses.length) return { ...state, phase: 'done' };
  return { ...state, order: state.misses, misses: [], i: 0, pass: state.pass + 1, last: {}, hints: {}, phase: 'ask' };
}

// The questions answered in the pass that just ended (for the review screen).
export const passQuestions = (state, questions) => Object.keys(state.last || {}).map((id) => questions.find((q) => q.id === id)).filter(Boolean);

// termsOf(question): the terms of the question's lesson, for the hint.
// onePass (level and topic tests): one pass, no hint, no back, no retry
// passes; the review ends the quiz.
// skippable (due sessions, v18): an "Overslaan" under each first-pass question; it is not an answer.
// onScore (onePass only, v18 T2): called once, with the first-try results, as soon as the
// last question is answered, before the review card, so closing on the review loses nothing.
// flag (onePass, v18 T3, the AI extra tests): { canFlag(q), isFlagged(q), onFlag(q) }. A "Klopt niet" button under the
// questions it applies to; flagged before answering it moves on (unanswered, the caller leaves it out of the score), in the
// review it marks the row. The caller keeps the list.
export function renderQuiz(app, { questions, onDone, onBack = null, termsOf = () => [], onePass = false, skippable = false, onScore = null, flag = null, onAnswer = null }, box) {
  const t = app.t;
  // Every question was dropped (its chart did not load): nothing to ask, so nothing is answered or missed.
  if (!questions.length) { onDone({}, {}); return; }
  let st = startQuiz(questions);
  let scored = false;
  let lastPass = [];
  let saidWrong = false; // the guide's line on a miss comes once per quiz (v16)
  const answer = (value) => {
    const q = questions[st.order[st.i]];
    lastPass.push({ q, value, ok: judge(q, value), hinted: !!(st.hints || {})[q.id] });
    st = answerQuiz(st, questions, value);
    if (onAnswer) onAnswer(q, value);
    if (onePass && onScore && !scored && st.phase !== 'ask') { scored = true; onScore(st.firstTry, st.sure || {}); }
    draw();
  };

  // Going back restores the answer he gave; a hint he took stays shown.
  const back = () => {
    st = backQuiz(st, questions);
    lastPass.pop();
    draw();
  };

  // Ghost button: the question goes to the end; skipped again it stays due, unanswered, unpenalised.
  const skipBtn = () => (skippable && !onePass && st.pass === 1
    ? h('button', { class: 'btn btn-quiet small quiz-skip', onclick: () => { st = skipQuiz(st, questions); draw(); } }, t('quizSkip'))
    : null);

  const flagBtn = (q, inReview = false) => (flag && flag.canFlag(q) && !flag.isFlagged(q)
    ? h('button', { class: 'btn btn-quiet small quiz-flag', onclick: () => { flag.onFlag(q); if (inReview) draw(); else answer(null); } }, t('testFlag'))
    : null);

  // Hint, back, skip and flag are quiet text buttons in one row under the one primary button.
  const quietRow = (...btns) => h('div', { class: 'quiet-row' }, ...btns.filter(Boolean));

  // Secondary, never the primary button; once per question, then the hint stays.
  function hintParts(q, opts, apply = null) {
    const hint = questionHint(q, termsOf(q) || []);
    const panel = h('div', { class: 'quiz-hint', 'aria-live': 'polite' });
    const strike = () => {
      if (!opts || !hint || hint.kind !== 'choice') return;
      for (const b of opts.children) {
        if (b.textContent !== hint.strike) continue;
        b.classList.add('struck');
        b.disabled = true;
        b.setAttribute('aria-disabled', 'true');
      }
    };
    const show = () => {
      panel.replaceChildren(h('p', { class: 'hint-title' }, t('hintTitle')), ...hintLines(t, hint).filter(Boolean));
      panel.classList.add('on');
      strike();
      if (apply) apply(hint);
    };
    if ((st.hints || {})[q.id]) { show(); return { panel, btn: null }; }
    const btn = hint ? h('button', {
      class: 'btn btn-quiet small quiz-hint-btn',
      onclick: () => { st = hintQuiz(st, questions); show(); btn.remove(); },
    }, t('hintBtn')) : null;
    return { panel, btn };
  }

  function askCard() {
    const q = questions[st.order[st.i]];
    // Within a pass: take back the last answer. Before the first: back out of
    // the quiz (in a lesson, to the example).
    const backBtn = onePass ? null : st.i > 0
      ? h('button', { class: 'btn btn-quiet small quiz-back', onclick: back }, ico('chevron-left'), ' ', t('quizBack'))
      : (onBack && st.pass === 1 ? h('button', { class: 'btn btn-quiet small lesson-back', onclick: onBack }, ico('chevron-left'), ' ', t('lessonBack')) : null);
    const skip = skipBtn();
    const progress = h('p', { class: 'quiz-progress muted small' }, `${st.pass > 1 ? `${t('quizAgain')} · ` : ''}${st.i + 1}/${st.order.length}`);
    // Back on a question he already answered: show what he picked.
    const prev = st.prev && st.prev.id === q.id && st.prev.value != null && !hasBody(kindOf(q)) ? String(st.prev.value) : null;
    const picked = prev ? h('p', { class: 'quiz-picked muted small', 'aria-live': 'polite' }, t('quizPicked', shown(q, prev))) : null;
    // The guess from the start of the lesson, back as the last question (v16):
    // what he guessed is shown and preselected; he keeps it or changes it.
    const hasGuess = 'guess' in q && q.guess != null && q.guess !== '?';
    const guessLine = 'guess' in q ? h('p', { class: 'quiz-guess muted small' }, ico('repeat'), ' ', hasGuess ? t('quizGuessWas', shown(q, q.guess)) : t('quizGuessBack')) : null;
    if (kindOf(q) === 'num') {
      const input = h('input', { type: 'text', inputmode: 'decimal', class: 'text-input quiz-num', placeholder: t('numericPh'), 'aria-label': t('numericPh') });
      if (prev) input.value = prev;
      else if (hasGuess) input.value = String(q.guess);
      const submit = () => { if (input.value.trim()) answer(input.value.trim()); };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
      setTimeout(() => input.focus(), 0);
      const hp = onePass ? { panel: null, btn: null } : hintParts(q, null);
      return h('section', { class: 'card quiz-card' }, progress,
        guessLine,
        h('p', { class: 'quiz-q' }, q.q),
        hp.panel,
        h('div', { class: 'quiz-num-row' }, input, q.unit ? h('span', { class: 'quiz-unit' }, q.unit) : null),
        picked,
        h('div', { class: 'quiz-actions' }, h('button', { class: 'btn btn-primary', onclick: submit }, t('quizNext')), quietRow(hp.btn, backBtn, skip, flagBtn(q))));
    }
    const kind = kindOf(q);
    if (hasBody(kind)) {
      const body = kindBody(kind, q, { t, prev: st.prev && st.prev.id === q.id ? st.prev.value : null, submit: answer });
      const hp = onePass ? { panel: null, btn: null } : hintParts(q, null, body.applyHint);
      return h('section', { class: 'card quiz-card' }, progress,
        h('p', { class: 'quiz-q' }, q.q),
        questionChart(t, q, app.lang),
        h('p', { class: 'quiz-kind muted small' }, t(KIND_LABEL[kind])),
        hp.panel,
        body.el,
        hp.btn || backBtn || skip || flagBtn(q) ? h('div', { class: 'quiz-actions' }, quietRow(hp.btn, backBtn, skip, flagBtn(q))) : null);
    }
    const mark = prev != null ? prev : hasGuess ? String(q.guess) : null;
    const opts = h('div', { class: 'quiz-opts' }, q.options.map((o) => h('button', {
      class: `opt${o === mark ? ' chosen' : ''}`, 'aria-pressed': o === mark ? 'true' : null, onclick: () => answer(o),
    }, o)));
    const hp = onePass ? { panel: null, btn: null } : hintParts(q, opts);
    return h('section', { class: 'card quiz-card' }, progress,
      guessLine,
      h('p', { class: 'quiz-q' }, q.q),
      questionChart(t, q, app.lang),
      kind === 'best' ? h('p', { class: 'quiz-kind muted small' }, t('kindBest')) : null,
      hp.panel,
      opts,
      picked,
      hp.btn || backBtn || skip || flagBtn(q) ? h('div', { class: 'quiz-actions' }, quietRow(hp.btn, backBtn, skip, flagBtn(q))) : null);
  }

  function reviewCard() {
    // a flagged question ("Klopt niet") is not a miss: it is left out of the score
    const misses = lastPass.filter((x) => !x.ok && !(flag && flag.isFlagged(x.q))).length;
    // The guide reacts here, not per tap: all right, Ken sits beside the heading
    // (no line); a miss, he says one line in a bubble, once per quiz.
    const say = guide(app.state) && misses && !saidWrong ? guideLine(t, 'guideWrong', app.today ? app.today() : '') : null;
    if (say) saidWrong = true;
    const speaking = say ? guideSays(app.state, { mood: 'wrong', size: 48, line: say }) : null;
    const g = speaking ? null : guide(app.state, { mood: misses ? 'wrong' : 'right', size: 48 });
    return h('section', { class: 'card quiz-review' },
      h('div', { class: 'review-head' }, g, h('h2', { class: 'card-title' }, misses ? t('quizReview') : t('quizClean'))),
      speaking,
      // Where he used a hint: marked, so he sees what is not really his yet.
      lastPass.map(({ q, value, ok, hinted }) => (flag && flag.isFlagged(q) ? h('div', { class: 'review-row flagged' },
        h('p', { class: 'quiz-q' }, q.q),
        h('p', { class: 'muted small' }, t('testFlagged'))) : h('div', { class: `review-row${ok ? ' ok' : ' miss'}${hinted ? ' hinted' : ''}${'guess' in q ? ' guess-row-back' : ''}` },
        h('p', { class: 'quiz-q' }, h('span', { class: 'mark' }, ico(ok ? 'check' : 'x')), ' ', q.q),
        chartAgain(t, q, app.lang),
        hinted ? h('p', { class: 'hint-mark small' }, t('hintUsed')) : null,
        'guess' in q ? guessSteps(t, q, value) : [
          ok ? null : h('p', { class: 'small' }, t('quizYours', shown(q, value))),
          kindDetail(t, q, value, ok),
          answerNode(q)],
        h('p', { class: 'muted small' }, q.why),
        flagBtn(q, true)))),
      onePass
        ? h('button', { class: 'btn btn-primary', onclick: () => onDone(st.firstTry, st.sure || {}) }, t('quizFinish'))
        : h('button', {
          class: 'btn btn-primary',
          onclick: () => { st = continueQuiz(st); lastPass = []; draw(); },
        }, misses ? t('quizRetry', misses) : t('quizFinish')));
  }

  function draw() {
    if (st.phase === 'done') { onDone(st.firstTry, st.sure || {}); return; }
    // A keyboard or screen reader user who just answered lands on the next
    // card's heading, not on the page body (an input still takes focus itself).
    const had = typeof box.contains === 'function' && typeof document !== 'undefined' && box.contains(document.activeElement);
    box.replaceChildren(st.phase === 'review' ? reviewCard() : askCard());
    const head = had ? box.querySelector('.card-title, .quiz-q') : null;
    if (head && head.focus) { head.setAttribute('tabindex', '-1'); head.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
  }
  draw();
}

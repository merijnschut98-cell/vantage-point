// The flash quiz: the questions of one card as flashcards. A wrong tap buzzes and locks that option,
// a right tap flips the card to the why. Choice kinds (mc, best) tap; the check kinds (all, order, match, gap)
// and numbers outline what is wrong on a check; after two wrong checks a reveal link shows the answer.
// once: one answer counts (a level check, a test). The first answer turns the card, right or wrong, and the back
// shows which: his answer beside the right one when it was wrong. No second try, no hint, no reveal.
// from: the questions before this index were answered earlier (a check he goes on with): it starts at this one.
// skippable: a quiet "Overslaan" under a question he has not tried yet; the next card comes, nothing is answered.
// quiet(q, face): a quiet button of the caller, on the front beside the hint and on the back below the why, or null.
// sober(q): the question is from a sober lesson (core/micro.js isSober): no Ken on its back.
// onFirst({ q, ok, sure }): his first try on a question, when he makes it; sure = without a hint. onSkip({ q, last }).
// silent: a test. Nothing tells whether an answer is right: no turn, no buzz, no mark, no word. A tap (or the button of a
// kind that needs one) gives the answer and the next question comes; prev() goes back to any question, where he can change
// it. What a card shows is his answer: a swipe on takes it as it stands, and an answer he empties again is open again.
// onFace({ face, index, last, ready, given }): ready = complete on screen, given = he gave it. onEnd() after the last one.
// to(i): straight to one question; from there the way on is the end again, until he goes back a question. kept: answers he
// gave in an earlier run (values() of a complete one); it opens on the last question with everything filled in.
// skip() passes over a question for good (skipText stands in its place). complete(): every question has an answer or was
// passed over; given(): { firstTry, given: [{ q, value, ok, skipped }] }, for the caller to score. onDone is not called.
// The returned next() and prev(): prev shows the cards he turned before, one by one, exactly as they were; next goes
// forward through them and then back to the open card, which keeps what he had filled in. Looking changes no result.
// No innerHTML: every content string goes in as a text node. Runs on the fake DOM (one selector per call).
import { h } from './dom.js';
import { ico } from './icons.js';
import { startCard, tryCard, answerOnce, revealCard, cardXp, cardFirstTry, canReveal, againOrder } from '../core/cards.js';
import { questionHint } from '../core/hint.js';
import { kindOf, shuffled, valueText, judge } from '../core/questionkinds.js';
import { CONFIRM_MS, flipTo, slideOff, slideBack, buzz, markWrongOption, backFace, selectAll } from './flashcard.js';
import { answerNode, guessSteps, hintLines, KIND_LABEL } from './quiz.js';
import { hasBody, kindBody } from './quizkinds.js';
import { questionChart, chartAgain } from './chart.js';
import { lettered } from '../core/chart.js';
import { reducedMotion } from './motion.js';

const WRONG = 'fc-wrong-part';

export function renderFlashQuiz(app, {
  questions, termsOf = () => [], stakeOf = () => 'earn', comesBack = false, series = false, intro = '', once = false, from = 0,
  silent = false, kept = null, skipText = '', onEnd = null, skippable = false, quiet = null, sober = () => false, onFirst = null, onSkip = null, onCard = null, onFace = null, onDone,
}, box) {
  const t = app.t;
  const total = questions.length;
  const firstTry = {};
  const sure = {};
  const results = [];
  let index = from;
  let card = null;
  let hinted = false;
  let showing = 'none'; // 'front' | 'back' | 'none'
  let flipping = false;
  let doneFired = false;
  let live = null;
  let host = null;
  const turned = []; // the backs he has seen: { face, first, index }
  let look = -1; // the one of them on screen, or -1: the card he is at
  let held = null; // the card he is at, while he looks back

  // silent: per question its face, what stands on it (null: not complete), what he gave, and whether he passed over it
  const faces = [];
  const stands = [];
  const gave = [];
  const over = new Set();
  let direct = false; // he came to this question from the end (to), so the end is next
  if (silent && kept) { kept.forEach((v, i) => { stands[i] = v; gave[i] = v; }); index = total - 1; }

  // Saying the same text twice must still be announced: alternate a trailing no-break space.
  const say = (s) => {
    if (!live) return;
    live.textContent = s && live.textContent === s ? `${s}\u00a0` : s;
  };
  const fire = (fn, arg) => { if (typeof fn === 'function') fn(arg); };
  // A flip timer can fire after the quiz was torn down: act only while our host is still in the box.
  const attached = () => !!host && !!live && [...box.children].includes(host);

  const countText = () => {
    if (series) return t('againHead', index + 1, total);
    return total >= 2 ? t('fcCount', index + 1, total) : '';
  };

  let skipBtn = null;
  const attemptOne = (c, q, value) => {
    const r = (once ? answerOnce : tryCard)(c, q, value);
    if (r.grade && r.card.tries === 1) {
      if (skipBtn) { skipBtn.remove(); skipBtn = null; }
      fire(onFirst, { q, ok: r.ok, sure: !hinted });
    }
    return r;
  };
  const finish = () => {
    if (doneFired) return;
    doneFired = true;
    fire(onDone, { firstTry: { ...firstTry }, sure: { ...sure }, cards: results.slice() });
  };

  function backFor(q, c, value) {
    const stake = stakeOf(q);
    const first = cardFirstTry(c);
    const revealed = c.revealed;
    let chip = '';
    let note = '';
    if (stake === 'earn') {
      if (!revealed) chip = t('xpChip', cardXp(c));
      if ((revealed || !first) && comesBack) note = t('fcComesBack');
    } else if (stake === 'topup') {
      if (first) chip = t('againMore');
      else note = t('againNone');
    }
    return backFace(app, {
      result: c.wrong ? 'wrong' : revealed ? 'revealed' : first ? 'first' : 'retry',
      count: countText(),
      chip,
      heading: c.wrong ? t('fcWrong') : revealed ? t('fcAnswer') : first ? t('fcRight') : t('fcRightTry', c.tries),
      question: q.q,
      answer: c.wrong ? [h('p', { class: 'fc-yours small' }, t('quizYours', valueText(q, value))), h('p', { class: 'fc-label' }, t('fcAnswer')), answerNode(q), chartAgain(t, q, app.lang)]
        : !revealed && 'guess' in q ? guessSteps(t, q, value) : [answerNode(q), chartAgain(t, q, app.lang)],
      why: q.why || '',
      note,
      ken: !sober(q),
    });
  }

  // The card is done (right, or revealed): report it before any timer, then flip.
  function settle(q, value) {
    flipping = true;
    const xp = cardXp(card);
    const first = cardFirstTry(card);
    firstTry[q.id] = first;
    sure[q.id] = !hinted && !card.revealed;
    results.push({ id: q.id, xp });
    const last = index === total - 1;
    fire(onCard, { q, card, xp, firstTry: first, last });
    if (last) finish();
    const myIndex = index;
    const back = backFor(q, card, value);
    const own = quiet ? quiet(q, 'back') : null;
    if (own) back.append(h('div', { class: 'quiet-row' }, own));
    flipTo(host, back, {
      onShown: ({ focused }) => {
        if (!attached() || myIndex !== index) return;
        showing = 'back';
        flipping = false;
        turned.push({ face: back, first, index: myIndex });
        const title = back.querySelector('.fc-title');
        const chip = back.querySelector('.fc-xp');
        if (focused) say('');
        else say([title ? title.textContent : '', chip ? chip.textContent : ''].filter(Boolean).join('. '));
        fire(onFace, { face: 'back', first, index: myIndex, last });
      },
    });
  }

  // A check on a check kind or a number; mark(grade) outlines what is wrong.
  function attempt(q, value, mark, offer) {
    if (flipping || showing !== 'front' || card.done) return;
    const r = attemptOne(card, q, value);
    if (!r.grade) return;
    card = r.card;
    if (!r.ok) {
      if (mark) mark(r.grade);
      if (once) { settle(q, value); return; }
      buzz(host);
      say(t('fcWrongCheck'));
      if (offer) offer();
      return;
    }
    settle(q, value);
  }

  // ---- silent
  const atEnd = () => direct || index >= total - 1;
  const report = () => fire(onFace, { face: 'front', index, last: atEnd(), ready: stands[index] != null || over.has(index), given: gave[index] != null || over.has(index) });
  function change(i, value) {
    stands[i] = value;
    if (gave[i] != null) gave[i] = value;
    if (faces[i] && i === index) report(); // not while the card is being made
  }
  function show(to, motion) {
    index = to;
    if (!faces[to]) faces[to] = front();
    draw(faces[to], motion);
    say('');
    report();
    // after a swipe or an arrow key the focus is still on the card: then the new question is read out
    if (!focusQuestion()) { const q = faces[to].querySelector('.quiz-q'); say([countText(), q ? q.textContent : ''].filter(Boolean).join('. ')); }
  }
  function onward() {
    if (!atEnd()) { show(index + 1, 'card-rise'); return; }
    report();
    fire(onEnd);
  }
  function give(i, value) {
    if (flipping || i !== index) return;
    stands[i] = value;
    gave[i] = value;
    if (reducedMotion()) { onward(); return; }
    flipping = true; // a moment to see the tap
    const id = setTimeout(() => { flipping = false; if (attached()) onward(); }, CONFIRM_MS);
    if (id && typeof id.unref === 'function') id.unref();
  }
  const silentRun = {
    next() {
      if (flipping) return true;
      if (stands[index] != null) gave[index] = stands[index];
      else if (!over.has(index)) return false;
      if (atEnd()) { report(); return false; }
      show(index + 1, 'card-rise');
      return true;
    },
    prev() {
      if (flipping) return true;
      if (index < 1) return false;
      direct = false;
      show(index - 1, 'card-return');
      return true;
    },
    to(i) {
      if (flipping || !(i >= 0 && i < total)) return false;
      direct = true;
      show(i, 'still');
      return true;
    },
    report,
    values: () => questions.map((q, i) => (gave[i] == null ? null : gave[i])),
    before: () => index,
    skip() {
      if (flipping || over.has(index)) return false;
      const q = questions[index];
      over.add(index);
      stands[index] = null;
      gave[index] = null;
      const count = countText();
      faces[index] = h('div', { class: 'fc-face fc-front quiz-card' }, count ? h('p', { class: 'fc-count' }, count) : null, h('p', { class: 'quiz-q' }, q.q), h('p', { class: 'muted small' }, skipText));
      onward();
      return true;
    },
    complete: () => questions.every((q, i) => gave[i] != null || over.has(i)),
    given() {
      const list = questions.map((q, i) => ({ q, value: gave[i] == null ? null : gave[i], ok: gave[i] != null && judge(q, gave[i]), skipped: over.has(i) }));
      return { firstTry: Object.fromEntries(list.map((x) => [x.q.id, x.ok])), given: list };
    },
  };

  function front() {
    const at = index;
    const q = questions[index];
    card = startCard(q);
    hinted = false;
    flipping = false;
    showing = 'front';
    const kind = kindOf(q);
    const hasGuess = 'guess' in q && q.guess != null && q.guess !== '?';
    const had = silent && gave[at] != null ? gave[at] : null; // kept from an earlier run
    const guessLine = 'guess' in q
      ? h('p', { class: 'quiz-guess muted small' }, ico('repeat'), ' ', hasGuess ? t('quizGuessWas', valueText(q, q.guess)) : t('quizGuessBack'))
      : null;
    const panel = h('div', { class: 'quiz-hint', 'aria-live': 'polite' });
    const hint = once || silent ? null : questionHint(q, termsOf(q) || []);
    let applyHint = null;
    let strikeOpt = null;
    let actions = null; // where the reveal link goes, under the check button
    let revealBtn = null;
    let main = null;

    const offerReveal = () => {
      if (revealBtn || !canReveal(card, q) || !actions) return;
      revealBtn = h('button', { type: 'button', class: 'btn btn-quiet fc-reveal' }, t('reveal'));
      revealBtn.addEventListener('click', () => {
        if (flipping || showing !== 'front' || card.done) return;
        card = revealCard(card);
        settle(q, null);
      });
      actions.append(revealBtn);
    };

    if (kind === 'num') {
      const input = h('input', { type: 'text', inputmode: 'decimal', class: 'text-input quiz-num', 'aria-label': t('numericPh') });
      if (hasGuess || had != null) input.value = String(had != null ? had : q.guess);
      const submit = () => {
        const v = input.value.trim();
        if (!v) return;
        if (silent) { give(at, v); return; }
        attempt(q, v, () => { input.classList.add(WRONG); selectAll(input); }, offerReveal);
      };
      input.addEventListener('input', () => { input.classList.remove(WRONG); if (silent) change(at, input.value.trim() || null); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
      actions = h('div', { class: 'quiz-actions' }, h('button', { type: 'button', class: 'btn btn-primary quiz-check', onclick: submit }, t(silent ? 'quizNext' : 'quizCheck')));
      main = [h('div', { class: 'quiz-num-row' }, input, q.unit ? h('span', { class: 'quiz-unit' }, q.unit) : null), actions];
    } else if (hasBody(kind)) {
      const bq = kind === 'all' && series && !lettered(q) ? { ...q, options: againOrder(q.options, q.options, q.id) } : q;
      const shuffle = series ? (items, seed) => againOrder(items, shuffled(items, seed), q.id) : undefined;
      let body = null;
      const submit = (value) => (silent ? give(at, value) : attempt(q, value, (g) => body.markWrong(g), offerReveal));
      body = kindBody(kind, bq, { t, prev: hasGuess ? q.guess : had, submit, shuffle, ...(silent ? { label: t('quizNext'), onChange: (v) => change(at, v) } : {}) });
      applyHint = (hnt) => body.applyHint(hnt);
      actions = body.el.querySelector('.quiz-actions');
      main = [body.el];
    } else {
      const btns = new Map();
      const list = series && !lettered(q) ? againOrder(q.options, q.options, q.id) : q.options;
      main = [h('div', { class: 'quiz-opts' }, list.map((o) => {
        const was = (hasGuess && o === q.guess) || (had != null && o === had);
        const b = h('button', { type: 'button', class: `opt${was ? ' chosen' : ''}`, 'aria-pressed': was ? 'true' : null }, o);
        btns.set(o, b);
        b.addEventListener('click', () => {
          if (flipping || card.done || showing !== 'front') return;
          if (b.getAttribute('aria-disabled') === 'true' || b.classList.contains('struck')) return;
          if (silent) {
            for (const x of btns.values()) { x.classList.toggle('chosen', x === b); x.setAttribute('aria-pressed', String(x === b)); }
            give(at, o);
            return;
          }
          const r = attemptOne(card, q, o);
          if (!r.grade) return;
          card = r.card;
          if (!r.ok) {
            b.classList.remove('chosen');
            b.removeAttribute('aria-pressed');
            markWrongOption(t, b);
            if (once) { settle(q, o); return; }
            buzz(host);
            say(t('fcWrongLive'));
            return;
          }
          b.classList.add('fc-right');
          settle(q, o);
        });
        return b;
      }))];
      strikeOpt = (o) => { const s = btns.get(o); if (s) { s.classList.add('struck'); s.disabled = true; s.setAttribute('aria-disabled', 'true'); } };
    }

    const hintBtn = hint ? h('button', { type: 'button', class: 'btn btn-quiet small quiz-hint-btn' }, t('hintBtn')) : null;
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        if (hinted || flipping || card.done) return;
        hinted = true;
        panel.replaceChildren(h('p', { class: 'hint-title' }, t('hintTitle')), ...hintLines(t, hint).filter(Boolean));
        panel.classList.add('on');
        if (hint.kind === 'choice' && strikeOpt) strikeOpt(hint.strike);
        if (applyHint) applyHint(hint);
        hintBtn.remove();
      });
    }
    skipBtn = skippable ? h('button', { type: 'button', class: 'btn btn-quiet small quiz-skip', onclick: skip }, t('quizSkip')) : null;
    const quietBtns = [hintBtn, quiet ? quiet(q, 'front') : null, skipBtn].filter(Boolean);
    const count = countText();
    return h('div', { class: 'fc-face fc-front quiz-card' },
      count ? h('p', { class: 'fc-count' }, count) : null,
      (series || silent) && index === 0 && intro ? h('p', { class: 'fc-intro muted small' }, intro) : null,
      guessLine,
      h('p', { class: 'quiz-q' }, q.q),
      questionChart(t, q, app.lang),
      KIND_LABEL[kind] ? h('p', { class: 'quiz-kind muted small' }, t(KIND_LABEL[kind])) : null,
      panel,
      ...main,
      quietBtns.length ? h('div', { class: 'quiet-row' }, quietBtns) : null);
  }

  // The next face on the same card of the deck: it rises ('card-rise'), comes back from the left ('card-return'), or is
  // simply there ('still': the pager itself brings the card).
  function draw(face = front(), motion = 'card-rise') {
    const moved = motion === 'still' ? false : motion === 'card-rise' ? slideOff(host) : slideBack(host);
    host.replaceChildren(face);
    for (const sel of ['.reel-card', '.reel']) { const n = typeof host.closest === 'function' ? host.closest(sel) : null; if (n) n.scrollTop = 0; }
    host.classList.remove('card-rise');
    if (moved || motion !== 'card-rise') return; // the whole card moves; less motion: it is simply there
    void host.offsetWidth;
    host.classList.add('card-rise');
  }

  // Verder is hidden or gone with the old card: a keyboard or screen reader user would be on the page body.
  // Focus that sits on something still there is left alone.
  function focusQuestion() {
    const a = typeof document !== 'undefined' ? document.activeElement : null;
    if (a && a !== document.body && a.isConnected && !(typeof a.closest === 'function' && a.closest('[hidden]'))) return false;
    const q = host.querySelector('.quiz-q') || host.querySelector('.fc-title');
    if (!q || typeof q.focus !== 'function') return false;
    q.setAttribute('tabindex', '-1');
    q.focus({ preventScroll: true });
    return true;
  }

  // Looking back: `to` is a place in `turned`; past the last one is the card he is at.
  function lookAt(to, motion) {
    if (look < 0) held = host.children[0];
    const past = turned[to];
    look = past && past.face !== held ? to : -1;
    const face = look < 0 ? held : past.face;
    face.classList.remove('fc-in'); // the turn is not played again
    face.classList.remove('fc-fade');
    draw(face, motion);
    say('');
    fire(onFace, look < 0 && showing === 'front' ? { face: 'front' } : { face: 'back', first: past.first, index: past.index, last: past.index === total - 1 });
    if (!focusQuestion()) { const head = face.querySelector('.fc-title') || face.querySelector('.quiz-q'); say(head ? head.textContent : ''); }
  }
  // How many turned cards lie before the one on screen.
  const before = () => (look >= 0 ? look : turned.length - (showing === 'back' ? 1 : 0));

  function toNext() {
    index += 1;
    draw();
    say('');
    fire(onFace, { face: 'front' });
    focusQuestion(); // after onFace: that is where Verder gets hidden
  }

  // Past an open question: it is not an answer, so it is in no result.
  function skip() {
    if (look >= 0 || flipping || showing !== 'front' || card.done) return false;
    const q = questions[index];
    const last = index === total - 1;
    if (last) { showing = 'none'; finish(); } else toNext();
    fire(onSkip, { q, last });
    return true;
  }

  if (!total) {
    if (silent) return { ...silentRun, next: () => false, prev: () => false, to: () => false, before: () => 0, skip: () => false };
    fire(onDone, { firstTry: {}, sure: {}, cards: [] });
    return { next: () => false, prev: () => false, before: () => 0, skip: () => false };
  }

  host = h('div', { class: 'fc' });
  live = h('p', { class: 'sr fc-live', 'aria-live': 'polite' });
  box.replaceChildren(host, live);
  host.replaceChildren(front());
  if (silent) { faces[index] = host.children[0]; return silentRun; }

  return {
    next() {
      if (flipping) return true;
      if (look >= 0) {
        if (showing === 'none' && look === turned.length - 1) return false; // the last question was skipped: nothing lies behind
        lookAt(look + 1, 'card-rise');
        return true;
      }
      if (showing !== 'back' || index >= total - 1) return false;
      toNext();
      return true;
    },
    prev() {
      if (flipping) return true;
      if (before() < 1) return false;
      lookAt(before() - 1, 'card-return');
      return true;
    },
    before,
    skip,
  };
}

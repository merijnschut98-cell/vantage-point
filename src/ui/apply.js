// "Did you use it?": the check-back on a plan from the end of a lesson, as three cards (cardrun.js). His plan with three
// taps: the tap is the answer, it is stored there and the card turns to one optional line. Then one recall question from
// that lesson right after the real experience, then done. No XP and no round: this is about his week, not points.
// His plan and his line are stored text: they go in as text, never as HTML.
import { h } from './dom.js';
import { ico } from './icons.js';
import { cardRun } from './cardrun.js';
import { backFace, flipTo, autoGrow } from './flashcard.js';
import { isSober } from '../core/micro.js';
import { livePlansOf, answerPlan, skipPlan, applyRecall, applyQuestionId, questionById, PLAN_USED } from '../core/course.js';
import { hasChart, withCharts } from '../core/chart.js';
import { moduleOf, metaOf, loadPictures } from '../content/courses/index.js';

export function renderApply(app, { subject, planId }, root) {
  const t = app.t;
  const seq = app.navSeq;
  const plan = livePlansOf(app.state, subject).find((p) => p.id === planId);
  const main = h('main', { class: 'screen lesson apply' });
  const home = () => app.go('home');
  let deck = null;
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => (deck ? deck.close(home) : home()) }, ico('x')),
      h('div', { class: 'round-title' }, t('applyTitle')), h('div', {})),
    main);
  if (!plan || plan.outcome) {
    main.replaceChildren(h('section', { class: 'card' }, h('p', {}, t('dueNone'))),
      h('button', { class: 'btn btn-primary', onclick: home }, t('backToCourse')));
    return undefined;
  }

  let used = null; // his tap
  let note = null; // the field on the back of the plan card
  let written = ''; // what of it this screen stored
  let asked = false; // a question was put to him
  // No Ken on the back of the plan of a sober lesson. Until the module is in, he is left out.
  let sober = true;
  Promise.resolve().then(() => app.openModule(subject, moduleOf(plan.lessonId))).then((mod) => { sober = isSober(mod.lessons, plan.lessonId); }).catch(() => {});

  // The line is stored when he is done with the field, moves on or leaves, and only when he changed it: an answer that
  // came in from his other device meanwhile is left alone. He may swipe back and correct it.
  function write() {
    const line = note ? note.value.trim() : '';
    if (line === written) return;
    written = line;
    app.setState(answerPlan(app.state, { subject, id: plan.id, used, note: line }, Date.now()));
  }
  // The phone may end an app in the background without a word: the line is kept, and he can still finish it.
  const onHide = () => { if (document.visibilityState === 'hidden') write(); };
  document.addEventListener('visibilitychange', onHide, true); // before the app's own listener, which sends what is not synced yet

  const live = h('p', { class: 'sr fc-live', 'aria-live': 'polite' });
  const host = h('div', { class: 'fc' });
  const choices = PLAN_USED.map((u) => {
    const b = h('button', { type: 'button', class: 'opt', onclick: () => choose(u, b) }, t(`applyUsed_${u}`));
    return b;
  });
  host.replaceChildren(h('div', { class: 'fc-face fc-front apply-front' },
    h('p', { class: 'today-label' }, t('applyYourPlan')),
    h('p', { class: 'said plan-text' }, plan.text),
    h('div', { class: 'quiz-opts apply-opts', role: 'group', 'aria-label': t('applyTitle') }, choices),
    // leaving unanswered = ask later (the cleanup below)
    h('div', { class: 'quiet-row' }, h('button', { type: 'button', class: 'btn btn-quiet apply-later', onclick: home }, t('applyLater')))));

  function choose(u, btn) {
    if (used) return;
    used = u;
    btn.classList.add('chosen');
    btn.setAttribute('aria-pressed', 'true');
    app.setState(answerPlan(app.state, { subject, id: plan.id, used, note: '' }, Date.now()));
    note = h('textarea', { class: 'text-input fc-grow apply-note', rows: 2, maxlength: 160, enterkeyhint: 'done' });
    autoGrow(note);
    note.addEventListener('change', write); // the field loses the focus: also when he came back to correct it
    note.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); note.blur(); } });
    const heading = t('applyChose', t(`applyUsed_${used}`));
    const back = backFace(app, { result: 'noted', heading, question: plan.text, ken: !sober });
    back.append(h('label', { class: 'apply-note-label' }, t('applyNote'), note));
    // The way on opens when the card has turned: a quick swipe would take it away before he saw the back.
    const turned = new Promise((done) => { flipTo(host, back, { onShown: ({ focused }) => { if (!focused) live.textContent = heading; done(); } }); });
    ask(back, turned);
  }

  // One question from the lesson; when there is none (nothing to ask, or no network) the done card is next.
  function ask(back, turned) {
    const moduleId = moduleOf(plan.lessonId);
    const meta = metaOf(moduleId);
    const lang = app.lang;
    const qid = applyQuestionId(app.state.courseReviews, lang, plan.lessonId, meta ? (meta.questions || {})[plan.lessonId] : 0);
    const load = async () => {
      if (!qid) return { questions: [] };
      const mod = await app.openModule(subject, moduleId);
      const found = questionById([mod], qid);
      const pics = found && hasChart(found) ? await (app.loadPictures || loadPictures)(moduleId) : null;
      return { mod, questions: found ? withCharts([found], pics || {}) : [] }; // no chart, no question about it
    };
    load().catch(() => ({ questions: [] })).then(async ({ mod, questions }) => {
      if (questions.length) back.append(h('p', { class: 'muted small apply-next' }, t('applyNext')));
      await turned;
      if (seq !== app.navSeq) return;
      if (!questions.length) { deck.end(); return; }
      asked = true;
      deck.open({
        questions,
        termsOf: () => ((mod.lessons || []).find((l) => l.id === plan.lessonId) || {}).terms || [],
        stakeOf: () => 'none',
        sober: () => sober,
        onStart: write,
        onDone: ({ firstTry, sure }) => app.setState(applyRecall(app.state, { subject, results: firstTry, sure, lang }, app.today()).state),
      });
    });
  }

  function result(el) {
    write(); // without a question he comes here straight from the line
    el.classList.add('apply-done');
    const title = h('h2', { class: 'card-title', tabindex: '-1' }, t('applyDone'));
    el.replaceChildren(...[
      h('p', { class: 'done-mark' }, ico('check')),
      title,
      asked ? h('p', { class: 'muted small' }, t('applyDoneSub')) : null,
      h('div', { class: 'run-on' }, h('button', { type: 'button', class: 'btn btn-quiet due-back', onclick: home }, t('backToCourse'))),
    ].filter(Boolean));
    return title;
  }

  deck = cardRun(app, { root, main, intro: { name: t('applyYourPlan'), nodes: [host, live], hint: () => (used ? '' : t('reelAnswerFirst')) }, name: t('applyQuestion'), result });

  // Leaving without an answer counts as "ask me later": after twice the plan expires, so the check-back never returns
  // day after day. No-op once answered.
  return () => {
    document.removeEventListener('visibilitychange', onHide, true);
    write();
    app.setState(skipPlan(app.state, { subject, id: plan.id }, app.today(), Date.now()));
    deck.stop();
  };
}

// The practice test screen and its entry points (v18 T2, design 3.2): the rows of
// level tests on the module screen, the chip of one test, and the screen itself, one stack of cards (cardrun.js):
// the intro, the questions, the hand-in card, the result, and then every question again as an answer card, the misses
// first. Nothing tells whether an answer is right before he hands in (Merijn, 24 Dec), and until then he can go back
// and change it. The score is stored when he hands in; a test he leaves before that is not scored. When every question
// has an answer the answers stay on the device, and the test opens at its hand-in card the next time.
import { exitTarget, FROM_MODULE } from '../core/moduleexit.js';
import { h, aiErrorText } from './dom.js';
import { ico } from './icons.js';
import { cardRun } from './cardrun.js';
import { answerCard } from './answercard.js';
import { isSober } from '../core/micro.js';
import { guideSays } from './guide.js';
import { celebration } from './flairui.js';
import { goldSteps, storedMedal } from '../core/flair.js';
import { progressBar } from './home.js';
import { hasChart, withCharts } from '../core/chart.js';
import { MODULES, topicsOf, loadBank, loadPictures, loadBlueprint, hasBank } from '../content/courses/index.js';
import {
  EXTRA_SIZE, extraAvailable, generateExtra, readSets, saveSet, setKey, addFlag, applyExtra, extraScore,
} from '../core/testgen.js';
import {
  specOf, testOpen, testRecord, testStatus, levelTests, topicTests, testPool, composeTest, shownOrder, applyTest, weakestTopic, keepTest, readKept, dropKept, topicTitleOf, parseTestId, PASS_PCT, GOLD_PCT,
} from '../core/practicetest.js';

const MIN_ITEMS = 4;

// The name of a test: a level (Expert is the final test) or a topic.
export function testLabel(t, meta, status, lang = 'nl') {
  if (status.type === 'level') return status.level === 4 ? t('testFinalName', t('level_4')) : t(`level_${status.level}`);
  return t('testTopicName', topicTitleOf(meta, status.topicId, lang));
}

// One test as a chip: an open test is a button, a locked one is text. Score and tick once tried.
export function testChip(t, status, onOpen, meta = null, lang = 'nl') {
  const name = meta ? testLabel(t, meta, status, lang) : (status.type === 'level' ? t(`level_${status.level}`) : status.topicId);
  const rec = status.record;
  if (!status.open) {
    return h('span', { class: 'test-chip locked', 'aria-label': t('testChipAria', name, t('testRowLocked')) }, name, ' ', h('span', { class: 'muted' }, `(${t('testRowLocked')})`));
  }
  // A module without a bank has no test yet (Merijn, 6 Dec): the chip says so, muted and not "new", and
  // may still open the coming screen. A test already tried or passed keeps its own state.
  const parsed = parseTestId(status.id);
  const coming = !rec && parsed && !hasBank(parsed.moduleId);
  if (coming) {
    return h('button', {
      type: 'button',
      class: 'test-chip coming btn btn-ghost small',
      'aria-label': t('testChipAria', name, t('testChipComing')),
      onclick: () => onOpen(status.id),
    }, name, ' ', h('span', { class: 'muted' }, `(${t('testChipComing')})`));
  }
  const state = status.passed ? t('testStatePassed') : rec ? t('testStateTried') : t('testStateNew');
  const score = rec ? `${rec.best}%` : null;
  return h('button', {
    type: 'button',
    class: `test-chip btn btn-ghost small${status.passed ? ' passed' : ''}`,
    'aria-label': t('testChipAria', name, score ? `${state}, ${score}` : state),
    onclick: () => onOpen(status.id),
  }, status.passed ? ico('check') : null, status.passed ? ' ' : null, name, score ? ` ${score}` : null);
}

// The practice tests under a module's chapters: the four level tests once one of them is open, and the test of each
// finished topic. While no test is open one muted line says when they come (UI phase 5, F8).
export function testRows(t, state, meta, onOpen, lang = 'nl') {
  // A module without a bank has no test (Merijn, 6 Dec): no rows, not even the locked line.
  if (!hasBank(meta.id)) return null;
  const levels = levelTests(state, meta);
  if (!levels.length) return null;
  const topics = topicTests(state, meta).filter((s) => s.open);
  const anyLevel = levels.some((s) => s.open);
  if (!anyLevel && !topics.length) return h('p', { class: 'muted small tests-locked' }, t('testsLockedLine'));
  const list = (cls, tests) => h('ul', { class: `test-rows ${cls}` }, tests.map((s) => h('li', {}, testChip(t, s, onOpen, meta, lang))));
  return h('section', { class: 'tests', 'aria-labelledby': 'tests-title' },
    h('h2', { class: 'topic-title', id: 'tests-title' }, t('testsTitle')),
    anyLevel ? list('level-tests', levels) : null,
    topics.length ? list('topic-tests', topics) : null,
    h('p', { class: 'muted small tests-note' }, t(anyLevel ? 'testsNote' : 'testsLockedLine')));
}

// The bars of a result: one per topic (a level test) or per level (a topic test).
function bars(t, rows) {
  return h('ul', { class: 'test-bars' }, rows.map(({ label, correct, total }) => h('li', { class: 'test-bar' },
    h('span', { class: 'test-bar-label' }, label),
    progressBar(total ? correct / total : 0),
    h('span', { class: 'mono small test-bar-count' }, t('testBarCount', correct, total)))));
}

// The line under a final test. A module with a spoken check may not say gold while the recording is missing.
function goldLine(app, res, meta) {
  const t = app.t;
  if (!res.gold) return t('testGoldNeeds', GOLD_PCT);
  const tier = storedMedal(app.state, meta.subject, meta.id);
  if (tier === 'gold' || !goldSteps(app.state, meta).spoken) return t('testGoldReached');
  return t(tier === 'silver' ? 'testGoldRecording' : 'testGoldRecordingLater');
}

// The result card (UI phase 3, F2): the score leads (one large figure with a thin bar that marks the
// pass line), then the sentence and the count; Ken follows the result, never the goal: a miss shows
// he sits, a pass celebrates. XP and the daily goal are quiet lines under him.
function resultParts(app, res, { meta, spec, subject, sober = false }) {
  const t = app.t;
  const c = celebration(app, { ...res, xp: res.xp || 0 }, { mark: h('p', { class: 'done-mark' }, ico('notebook-pen')), subject, outcome: res.passed ? 'pass' : 'miss', say: false, sober });
  const topics = topicsOf(meta) || [];
  const rows = spec.type === 'topic'
    ? [1, 2, 3, 4].filter((l) => res.byLevel[l]).map((l) => ({ label: t(`level_${l}`), ...res.byLevel[l] }))
    : topics.filter((tp) => res.byTopic[tp.id]).map((tp) => ({ label: tp.title[app.lang] || tp.title.en, ...res.byTopic[tp.id] }));
  const weakId = spec.type === 'level' ? weakestTopic(res.byTopic) : null;
  const pct = Math.max(0, Math.min(100, res.pct));
  const classes = ['lesson-done', 'test-done', res.passed ? 'passed' : 'missed', res.passed && c.big && !sober ? 'celebrate' : null].filter(Boolean);
  return { classes, nodes: [
    h('div', { class: 'result-score', 'aria-hidden': 'true' },
      h('p', { class: 'result-figure mono' }, `${res.pct}%`),
      h('div', { class: 'result-bar' },
        h('i', { style: `--share:${pct / 100}` }),
        h('b', { class: 'result-mark', style: `left:${PASS_PCT}%` }))),
    h('h2', { class: 'card-title', tabindex: '-1' }, res.passed ? t('testPassed') : t('testFailed')),
    // The figure and the bar are hidden from screen readers; focus lands on the heading, and this line
    // reads the whole score after it ("3 van 12 goed (25%)").
    h('p', { class: 'result-count muted' }, h('span', { 'aria-hidden': 'true' }, t('testCount', res.correct, res.total)), h('span', { class: 'sr' }, t('testScore', res.correct, res.total, res.pct))),
    spec.final ? h('p', { class: 'small' }, goldLine(app, res, meta)) : null,
    res.passed ? null : h('p', { class: 'small muted' }, t('testNeed', PASS_PCT)),
    res.passed && res.xp ? h('p', { class: 'xp-line xp-rise' }, `+${res.xp} XP`) : null,
    ...c.nodes.filter((n) => n !== c.goal),
    h('h3', { class: 'topic-title' }, spec.type === 'topic' ? t('testByLevel') : t('testByTopic')),
    bars(t, rows),
    weakId ? h('p', { class: 'small' }, t('testWeakest', topicTitleOf(meta, weakId, app.lang))) : null,
    c.goal || null, // the goal: one quiet line under the topic bars (F2)
  ].filter(Boolean) };
}
export function testResultCard(app, res, where) {
  const { classes, nodes } = resultParts(app, res, where);
  return h('section', { class: ['card', ...classes].join(' ') }, nodes);
}

export function renderTest(app, params, root) {
  const { subject, moduleId, testId } = params || {};
  const t = app.t;
  const exit = () => app.go(...exitTarget(params));
  const meta = MODULES.find((m) => m.id === moduleId);
  const spec = meta ? specOf(meta, testId) : null;
  if (!meta || !spec) { app.go('home'); return; }
  const seq = app.navSeq;
  const main = h('main', { class: 'screen lesson practice-test' });
  let deck = null; // the card run on screen
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => (deck ? deck.close(exit) : exit()) }, ico('x')),
      h('div', { class: 'round-title' }, ico('notebook-pen'), ' ', t('testTitle')), h('div', {})),
    main);
  const title = spec.type === 'topic' ? topicTitleOf(meta, spec.topicId, app.lang) : `${meta.title[app.lang] || meta.title.en} · ${testLabel(t, meta, spec, app.lang)}`;
  const back = () => h('button', { type: 'button', class: 'btn btn-quiet test-back', onclick: exit }, t('backToCourse'));
  const closed = (cls, line) => { main.replaceChildren(h('section', { class: `card test-intro${cls}` }, h('h1', { class: 'card-title' }, title), h('p', {}, line)), back()); return undefined; };

  // No bank, no test (Merijn, 6 Dec): the lessons' own questions are never a test.
  if (!hasBank(moduleId)) return closed(' test-coming', t('testComing'));
  if (!testOpen(app.state, meta, spec)) return closed('', spec.type === 'topic' ? t('testLockedTopic') : t('testLockedLevel', t(`level_${spec.level}`)));

  // ---- one run: the questions, the hand-in card, the result, the answer cards
  let asked = []; // the questions of the run on screen
  let was = false; // finished an earlier time
  let lessons = []; // of the module, once loaded: which questions are sober
  function run(intro, result) {
    if (deck) deck.stop();
    const mine = cardRun(app, {
      root, main, name: t('testTitle'), intro, result,
      handIn: {
        name: t('testHandTitle'), hint: t('testHandHint'),
        nodes: () => [
          h('h2', { class: 'card-title' }, t('testHandTitle')),
          was ? h('p', {}, t('testHandKept')) : null,
          h('p', {}, t('testHandLine')),
          h('p', { class: 'small muted' }, t('testHandCounts')),
          h('div', { class: 'run-on' }, h('button', { type: 'button', class: 'btn btn-primary btn-big test-hand', onclick: () => mine.handIn() }, t('testHandBtn'))),
          h('div', { class: 'test-jump', role: 'group', 'aria-label': t('testJump') }, asked.map((_, i) => h('button', { type: 'button', class: 'btn btn-quiet', 'aria-label': t('testJumpTo', i + 1), onclick: () => mine.to(i) }, `${i + 1}`)))].filter(Boolean),
      },
    });
    deck = mine;
  }
  // The questions come back, the misses first and what he flagged last. quiet(q, face): see answercard.js.
  const answerCards = (quiet) => (given) => {
    const groups = [['testMissedN', given.filter((x) => !x.ok && !x.skipped)], ['testRightN', given.filter((x) => x.ok && !x.skipped)], ['testFlaggedN', given.filter((x) => x.skipped)]];
    return groups.flatMap(([key, list]) => list.map((x, k) => {
      const count = t(key, k + 1, list.length);
      return { name: count, fill: (el) => answerCard(app, { ...x, count, sober: isSober(lessons, x.q.id), quiet: quiet ? (face) => quiet(x.q, face) : undefined }, el) };
    }));
  };
  const seeAnswers = (missed) => h('p', { class: 'small muted test-see' }, t(missed ? 'testSeeMissed' : 'testSeeAll'));

  const rec = testRecord(app.state, subject, testId);
  let fails = 0;
  // The intro promises the number of questions the draw gives, which a thin bank keeps under spec.size, so
  // the line is filled once the bank is in, and the way on opens then.
  const introText = (n) => (spec.type === 'topic' ? t('testIntroTopic', n)
    : spec.final ? t('testIntroFinal', n) : t('testIntroLevel', n, t(`level_${spec.level}`)));
  const intro = h('p', { 'aria-live': 'polite' });
  const note = h('div', { 'aria-live': 'polite' });
  let scored = null; // what applyTest gave
  let begun = false; // he is at the questions of the bank test
  run({
    name: `${title}. ${t('testTitle')}`,
    nodes: [
      h('h1', { class: 'card-title' }, title),
      spec.type === 'level' ? h('p', { class: 'look-back-intro muted small' }, t('lookBackIntro', t(`level_${spec.level}`))) : null,
      guideSays(app.state, { mood: 'idle', size: 48, line: t('guideTest') }),
      intro,
      h('p', { class: 'small muted' }, spec.final ? t(meta.spokenCheck ? 'testRulesFinalSpoken' : 'testRulesFinal', PASS_PCT, GOLD_PCT) : t('testRules', PASS_PCT)),
      h('p', { class: 'small muted' }, t('testMadeUp')),
      rec ? h('p', { class: 'small test-best' }, t('testBest', rec.best, rec.attempts)) : null,
      note,
      extraBox(),
    ],
  }, (el) => showDone(el, scored));
  deck.cards.intro.classList.add('test-intro');
  const own = deck; // an extra test takes its place

  // A module with a bank must load it: a failed load shows the error and a retry, never a test without it.
  function load() {
    return Promise.all([
      app.openModule(subject, moduleId),
      (app.loadBank || loadBank)(moduleId, app.lang, fails),
    ]).then(async ([mod, bank]) => {
      const pool = testPool(meta, mod.lessons, bank);
      const pictures = pool.some(hasChart) ? await (app.loadPictures || loadPictures)(moduleId, fails) : {};
      const questions = composeTest(spec, withCharts(pool, pictures), { attempt: rec ? rec.attempts : 0, lastIds: rec ? rec.items : [] });
      // Not a failed load: the bank simply has too few questions for this test yet.
      if (questions.length < MIN_ITEMS) { note.replaceChildren(h('p', { class: 'note test-too-few' }, t('testTooFew'))); return; }
      intro.textContent = introText(questions.length);
      if (seq !== app.navSeq || deck !== own) return; // he left, or an extra test took its place
      asked = questions;
      lessons = mod.lessons;
      if (asked.some((q) => isSober(lessons, q.id))) { const ken = own.cards.intro.querySelector('.guide-says'); if (ken) ken.remove(); }
      const kept = readKept(storage(), testId, questions);
      was = !!kept;
      own.open({
        questions,
        kept,
        onStart: () => { begun = true; },
        onKeep: (values) => keepTest(storage(), testId, questions, values),
        sober: (q) => isSober(lessons, q.id),
        onDone: ({ firstTry }) => {
          scored = applyTest(app.state, { subject, testId, questions, results: firstTry, lang: app.lang }, app.today(), Date.now());
          app.setState(scored.state);
          if (app.state === scored.state) dropKept(storage()); // not when the device changes hands at this moment
        },
        after: answerCards(null),
      });
    }).catch(() => {
      if (seq !== app.navSeq) return;
      fails += 1; // the next load asks for a fresh copy
      note.replaceChildren(h('p', { class: 'note' }, t('testLoadError')),
        h('button', { type: 'button', class: 'btn btn-quiet test-retry', onclick: () => { note.replaceChildren(); load(); } }, t('retry')));
    });
  }

  function showDone(el, res) {
    const { classes, nodes } = resultParts(app, res, { meta, spec, subject, sober: asked.some((q) => isSober(lessons, q.id)) });
    el.classList.add(...classes);
    const weakId = spec.type === 'level' ? weakestTopic(res.byTopic) : null;
    const weakSpec = weakId ? specOf(meta, `${meta.id}/topic/${weakId}`) : null;
    const weak = weakSpec ? testStatus(app.state, meta, weakSpec) : null;
    el.replaceChildren(...nodes, h('div', { class: 'run-on' },
      seeAnswers(res.missed.length),
      weak && weak.open ? h('button', { type: 'button', class: 'btn btn-primary btn-big test-weakest', onclick: () => app.go('test', { subject, moduleId, testId: weak.id, from: params.from === FROM_MODULE ? FROM_MODULE : undefined }) }, t('testWeakestBtn')) : null,
      // Good enough for gold, and only the recording is open: the way there, small.
      spec.final && res.gold && goldSteps(app.state, meta).spoken && storedMedal(app.state, subject, moduleId) === 'silver'
        ? h('button', { type: 'button', class: 'btn btn-quiet small', onclick: () => app.go('piece', { subject, moduleId }) }, ico('mic'), ' ', t('spokenRecord')) : null,
      back()));
    return el.querySelector('.card-title');
  }

  // The AI extra test (v18 T3, design 3.3): only on a topic test, with a key and a bank. The sets of the last
  // generations stay on this device for offline use. Nothing here shows or logs the key.
  function storage() { try { return localStorage; } catch { return null; } }
  function extraBox() {
    if (spec.type !== 'topic' || !extraAvailable(app.state.settings, moduleId, hasBank)) return null;
    const key = setKey(app.lang, moduleId, spec.topicId);
    const sets = readSets(storage(), key);
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const msg = h('div', { 'aria-live': 'polite' });
    const go = h('button', { type: 'button', class: 'btn btn-primary test-extra-btn', disabled: offline, onclick: () => make() }, ico('brain'), ' ', t('testExtraBtn'));
    const when = (ts) => new Date(ts).toLocaleString(app.lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    async function make() {
      go.disabled = true;
      msg.replaceChildren(h('p', { class: 'muted small' }, t('testExtraBusy')));
      try {
        const [mod, bank, blueprint] = await Promise.all([app.openModule(subject, moduleId), loadBank(moduleId, app.lang), loadBlueprint(moduleId)]);
        const res = await generateExtra({
          apiKey: app.state.settings.apiKey, model: app.state.settings.model, meta, topicId: spec.topicId, lessons: mod.lessons, blueprint, bank, lang: app.lang,
        });
        if (!res.ok) throw res;
        saveSet(storage(), key, res);
        if (seq !== app.navSeq) return;
        if (!begun) { beginExtra(res, mod.lessons); return; }
        // He started the test meanwhile: that one stays, and the new one waits here on the first card.
        go.disabled = false;
        msg.replaceChildren(h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => retake(res) }, t('testExtraSetLabel', when(res.ts), res.items.length)));
      } catch (res) {
        go.disabled = false;
        const code = res && res.error;
        msg.replaceChildren(h('p', { class: 'note' }, code === 'offline' ? t('testExtraOffline') : code ? aiErrorText(t, res) : t('testLoadError')));
      }
    }
    async function retake(set) {
      const mod = await app.openModule(subject, moduleId).catch(() => null);
      if (seq !== app.navSeq) return;
      if (mod) beginExtra(set, mod.lessons);
      else msg.replaceChildren(h('p', { class: 'note' }, t('testLoadError')));
    }
    return h('div', { class: 'test-extra' },
      h('h2', { class: 'card-title' }, t('testExtraTitle')),
      h('p', { class: 'small muted' }, t('testExtraHelp')),
      offline ? h('p', { class: 'note' }, t('testExtraOffline')) : null,
      go, msg,
      sets.length ? h('div', { class: 'test-extra-sets' },
        h('h3', { class: 'topic-title' }, t('testExtraSets')),
        h('ul', { class: 'test-rows' }, sets.map((set) => h('li', {},
          h('button', { class: 'btn btn-ghost small', onclick: () => retake(set) }, t('testExtraRetake'), ' · ', t('testExtraSetLabel', when(set.ts), set.items.length)))))) : null);
  }

  // One run through a generated set. A flagged question is left out of the score and goes on the local list (Settings,
  // "Gemelde vragen"). The result is applied when he hands in, like the bank tests. A question flagged later, on its
  // answer card, still leaves the score shown on the result; the lesson it pointed at may already be due today, which
  // costs one extra review at most.
  function beginExtra(set, ownLessons) {
    lessons = ownLessons;
    // Select-all options are shuffled as in a bank test; a set keeps its order when it is taken again.
    const questions = set.items.map((q) => shownOrder(q, `${set.ts}|${q.id}`));
    asked = questions;
    was = false;
    const flagged = new Set();
    let results = {};
    const score = h('div', { class: 'test-extra-score' });
    const fill = () => {
      const res = extraScore(questions, results, flagged);
      score.replaceChildren(...[
        res.total ? h('p', { class: 'check-score' }, t('testScore', res.correct, res.total, res.pct)) : null,
        set.toppedUp ? h('p', { class: 'small muted' }, t('testExtraToppedUp', set.toppedUp, EXTRA_SIZE)) : null,
        res.flagged ? h('p', { class: 'small' }, t('testExtraFlagged', res.flagged)) : null,
        res.missed.some((id) => /#g\d+$/.test(id)) ? h('p', { class: 'small' }, t('testExtraMissed')) : null].filter(Boolean));
      return res;
    };
    const flag = (q) => { flagged.add(q.id); addFlag(storage(), { item: set.items.find((x) => x.id === q.id), moduleId, topicId: spec.topicId, lang: app.lang, ts: Date.now() }); };
    const flagBtn = (q, onclick) => (q.src === 'ai' && !flagged.has(q.id) ? h('button', { type: 'button', class: 'btn btn-quiet small quiz-flag', onclick }, t('testFlag')) : null);
    run(null, (el) => {
      el.classList.add('lesson-done', 'test-done', 'test-extra-done');
      const head = h('h2', { class: 'card-title', tabindex: '-1' }, t('testExtraDone'));
      const res = fill();
      el.replaceChildren(head, score, h('p', { class: 'small muted' }, t('testExtraNoRecord')),
        h('div', { class: 'run-on' },
          seeAnswers(res.missed.length),
          h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: () => app.go('test', params) }, t('testExtraAgain')),
          back()));
      return head;
    });
    const mine = deck;
    mine.open({
      questions,
      intro: set.toppedUp ? t('testExtraToppedUp', set.toppedUp, EXTRA_SIZE) : '',
      skipText: t('testFlagged'),
      quiet: (q) => flagBtn(q, () => { if (mine.skip()) flag(q); }),
      onDone: ({ firstTry }) => {
        results = firstTry;
        const res = applyExtra(app.state, { subject, moduleId, topicId: spec.topicId, questions, results, flagged: [...flagged], lang: app.lang, lessons }, app.today(), Date.now());
        app.setState(res.state);
      },
      after: answerCards((q) => {
        if (flagged.has(q.id)) return h('p', { class: 'muted small' }, t('testFlagged'));
        const b = flagBtn(q, () => { flag(q); b.replaceWith(h('p', { class: 'muted small', role: 'status' }, t('testFlagged'))); fill(); });
        return b;
      }),
    });
  }

  load();
  return () => deck.stop();
}

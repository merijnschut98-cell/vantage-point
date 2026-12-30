import { badgeName } from '../core/badges.js';
import { h, aiErrorText, bestLabel, DRILL_ICON } from './dom.js';
import { ico } from './icons.js';
import { flipTo, backFace, buzz } from './flashcard.js';
import { reelPager } from './reelpager.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { reducedMotion, MOVE_MS } from './motion.js';
import { updateBests } from '../core/bests.js';
import { analyze, highlightFillers, cleanRun, tokenize, paceSeries, paceTrend } from '../core/metrics.js';
import { pauseRatio } from '../core/pauses.js';
import { markVague, repeatedWords } from '../core/words.js';
import { loudnessStats } from '../core/loudness.js';
import { compareAttempts } from '../core/compare.js';
import { modifierCheck } from '../core/modifiers.js';
import { keepRound, commitRound } from '../core/round.js';
import { celebrationOf } from '../core/flair.js';
import { runCoach } from '../core/coach.js';
import { play } from '../core/sound.js';
import { checkFollowUp } from '../core/followup.js';
import { pressureChecks } from '../core/pressure.js';
import { modelOverlap } from '../core/shadow.js';
import { challengeLink, challengePrompt, shareText } from '../core/share.js';
import { rateLink, askFriend, newNonce } from '../core/friend.js';
import { baselineEntry } from '../core/programme.js';
import { recordings, recordingMeta } from '../core/recordings.js';
import { recorderSupported } from '../core/recorder.js';
import { clashNotice, canShareMic, deviceTrackInput } from '../core/micshare.js';

function speak(text, lang) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'nl' ? 'nl-NL' : 'en-US';
  u.rate = 1;
  window.speechSynthesis.speak(u);
}

function chip(value, label, tone = '') {
  const [what, per] = String(label).split('/'); // a long Dutch label breaks after the slash
  return h('div', { class: `stat ${tone}` }, h('b', {}, value), h('span', {}, what, per ? ['/', document.createElement('wbr'), per] : null));
}

// The round's card (ui/round.js hands it over as params.card: { el, host, top }) is the first card here, in the same place
// and size as on the round's screen. Without one (the conversation) a card of its own, which has nothing to turn from.
function roundCard(from) {
  const host = from ? from.host : h('div', { class: 'fc' });
  const card = from ? from.el : h('section', { class: 'card reel-card round-card', tabindex: '-1' }, host);
  card.removeAttribute('aria-label');
  return { card, host };
}
// After app.go has put the focus on the title of the screen: the card is where he was.
const focusSoon = (el) => setTimeout(() => { if (el && typeof el.focus === 'function') el.focus({ preventScroll: true }); }, 0);

const DOUBLE_MS = 500;
// A say-it round of a sober lesson (core/micro.js isSober; app.startSayIt marks it): no Ken, no sound.
const soberRound = (prompt) => !!(prompt && prompt.extra && prompt.extra.course && prompt.extra.course.sober === true);

export function renderFeedback(app, params, root) {
  const t = app.t;
  const { prompt, durationS, targetS, audio, mode, previous, prepS = null, modifier = null } = params;
  const lang = app.lang;
  // What speech recognition heard; he can correct it before the coach judges it.
  // The counts (metrics) stay as recorded.
  let transcript = params.transcript;
  const metrics = analyze(transcript, durationS, lang);
  if (params.pauses != null) metrics.pauses = params.pauses;
  const clean = cleanRun(tokenize(transcript), lang).max;
  const st = { rating: null, coach: null, applied: false };
  // A round a lesson part started: it goes back to the lesson (ui/drillround.js).
  const toLesson = !!(app.lessonRound && app.lessonRound.back);

  const short = !!(params.micClash || metrics.words < 5); // too little to score: no round at all
  let audioUrl = null;
  let left = false; // the screen's own way on was taken: once

  const main = h('main', { class: 'screen feedback reel-on' });
  // The cross leaves at once, from any card; a finished round counts. The phone's back goes on instead, as Next does.
  const cross = h('button', { type: 'button', class: 'icon-btn', 'aria-label': t('close'), onclick: () => leaveFor(() => { app.session = null; if (!short) commit(); app.go('home'); }) }, ico('x'));
  const header = h('header', { class: 'top round-top' }, cross,
    h('div', { class: 'round-title' }, ico(DRILL_ICON[prompt.drill]), ' ', t(`drill_${prompt.drill}`)),
    h('div', { class: 'muted small' }, app.session ? t('roundOf', app.session.index + 1, app.session.prompts.length) : ''));
  root.append(header, main);

  const from = params.card && params.card.el ? params.card : null;
  const { card: roundEl, host } = roundCard(from);
  if (from) main.classList.add('from-round'); // no fade: it is the same card
  // The cards, in order. skip: a card that has nothing to show yet is passed over.
  const cards = [roundEl];
  let endAt = 0; // when he came on the last card
  let modelEl = null;
  const pager = reelPager(app, {
    axis: 'x',
    surface: header,
    tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    skip: (i) => cards[i] === modelEl && !(st.last && st.last.ok),
    // A swipe on past the last card goes on to what is next. Not the second swipe of two quick ones.
    beforeNext: (i) => {
      if (i !== cards.length - 1 || i === 0) return false;
      if (Date.now() - endAt >= MOVE_MS) onNext();
      return true;
    },
    onEnter(i) {
      if (i === cards.length - 1) endAt = Date.now();
      cards[i].scrollTop = 0;
      if (typeof cards[i].focus === 'function') cards[i].focus({ preventScroll: true });
    },
  });
  const mount = () => {
    cards.forEach((c) => pager.add(c));
    main.replaceChildren(pager.el);
    if (typeof pager.el.getBoundingClientRect !== 'function' || typeof main.style.setProperty !== 'function') return;
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
  };
  function leaveFor(go) {
    if (left) return;
    left = true;
    go();
  }

  if (short) {
    // Too little to score: the card does not turn. It buzzes and says so, with the assignment still on it.
    // A mic clash (round.js switched the competing feature off): say why, same retry.
    const asked = from ? host.querySelector('.prompt-card') : null;
    const says = h('p', { class: `note round-short${params.micClash ? ' mic-clash' : ''}`, role: 'status', tabindex: '-1' }, params.micClash ? t(clashNotice(params.micClash)) : t('tooShort'));
    const front = h('div', { class: 'fc-face fc-front' }, asked, says,
      h('div', { class: 'sticky-cta' },
        h('button', { class: 'btn btn-primary btn-big', onclick: () => app.go('round', { prompt, modifier }) }, t('retry')),
        h('button', { class: 'btn btn-quiet', 'data-back': '', onclick: () => app.nextAfterRound() }, t(toLesson ? 'drillBack' : 'skip'))));
    // Again and Skip come where Done was: a second tap, or one just after the time ran out, was meant for Done.
    const since = Date.now();
    front.addEventListener('click', (e) => {
      if (!from || !(e.detail > 0) || Date.now() - since >= DOUBLE_MS) return;
      e.stopPropagation();
      e.preventDefault();
    }, true);
    host.replaceChildren(front);
    mount();
    if (from) { roundEl.scrollTop = 0; buzz(roundEl); focusSoon(says); }
    return () => pager.destroy();
  }

  // The round as it will be counted (core/round.js). It is on the device from this moment, so an app that is closed on
  // these cards keeps it; what he gives on them (rating, fix) goes into the same record.
  const lesson = app.lessonRound ? { subject: app.lessonRound.subject, lessonId: app.lessonRound.lessonId, back: !!app.lessonRound.back } : null;
  const round = {
    ts: Date.now(), day: app.today(),
    prompt: { id: prompt.id, drill: prompt.drill, body: prompt.body, extra: prompt.extra, seenIds: prompt.seenIds },
    transcript, durationS, targetS, metrics, lang, mode, rating: null, coach: null, prepS, retry: !!previous, cleanRun: clean, modifier, selfFix: '',
    fixUsed: !!params.fixUsed, fixChosen: false,
    course: (prompt.extra && prompt.extra.course) || lesson, lesson,
  };
  function keep(patch = {}) {
    Object.assign(round, patch);
    if (!st.applied) app.setState(keepRound(app.state, round));
  }
  keep();
  // Recording on: keep it to listen back to (this device only, the last 20). Same timestamp as the history entry, so a
  // listen-back can find its round; what he gives later is added to it.
  const recorded = !!(audio && app.state.settings.record);
  if (recorded) recordings().save(recordingMeta({ ts: round.ts, prompt, lang, durationS, rating: null, coach: null, transcript }), audio);
  const keepRecording = () => { if (recorded) recordings().update(round.ts, { score: st.rating, coachScore: (st.coach && st.coach.overall) ?? null, transcript: transcript.trim() }); };

  // Counts the round: once, however he leaves.
  function commit() {
    if (st.applied) return st.result;
    st.applied = true;
    const { state, xp, levelUp, completedQuests = [], newBests = [], newMilestones: reachedMs = [], badges: ruleBadges = [], medals = [], speakMedals = [], titles = [], goalReached = false } = commitRound(app.state, round, app.today());
    // Milestones and the rule badges (Early wolf, Comeback…) are told as one list of badges unlocked.
    const newMilestones = [...reachedMs, ...ruleBadges];
    app.setState(state);
    // Left on a later day than the take: the days in between were waiting for this round.
    if (round.day !== app.today() && app.reconcile) app.reconcile();
    if (soberRound(prompt)) { /* a say-it of a sober lesson: no sound */ } else if (newBests.length) play('best', app.state.settings);
    else if (completedQuests.length) play('quest', app.state.settings);
    completedQuests.forEach((id, i) => setTimeout(() => app.toast(`${t('questDone')}: ${t(`quest_${id}`)} · +15 XP`), i * 900));
    if (newMilestones.length) {
      const msg = newMilestones.length === 1 ? t('badgeUnlocked', badgeName(t, newMilestones[0])) : t('badgesUnlockedToast', newMilestones.length);
      setTimeout(() => app.toast(msg), completedQuests.length * 900);
    }
    // v16 flair: a title, medal or the daily goal outside a lesson session
    // gets one quiet toast (the done screen celebrates inside a session).
    if (!app.session) {
      const big = celebrationOf({ medals, speakMedals, titles, goalReached }).big;
      if (big) setTimeout(() => app.toast(big.kind === 'title' ? t('titleNew', t(`title_${big.rank}`)) : big.kind === 'goal' ? t('goalReached') : t('medalEarned', t(`medal_${big.tier}`), t(`group_${big.groupId}`))), (completedQuests.length + (newMilestones.length ? 1 : 0)) * 900);
    }
    st.result = { xp, levelUp, newBests, newMilestones, medals, speakMedals, titles, goalReached };
    return st.result;
  }

  // Preview personal bests before the round is saved (it saves on Next).
  const firstEver = !Object.keys(app.state.bests || {}).length;
  const preview = updateBests(app.state.bests || {}, { ts: 0, drill: prompt.drill, durationS, metrics, cleanRun: clean }).newBests
    .filter((b) => !b.drill || !firstEver);
  const pbCard = preview.length ? h('section', { class: 'card pb-card' },
    firstEver ? h('p', {}, ico('award'), ' ', t('pbFirst'))
      : preview.slice(0, 3).map((b) => h('p', {}, ico('award'), ` ${t('pbNew')}: ${bestLabel(t, b)}`))) : null;

  const fillerTone = metrics.fillerRate < 3 ? 'good' : metrics.fillerRate < 6 ? 'ok' : 'bad';
  const shadowRound = !!(prompt.extra && prompt.extra.shadow);
  const shadowCard = shadowRound ? (() => {
    const x = prompt.extra;
    const pct = Math.round(modelOverlap(x.model, transcript, app.lang) * 100);
    return h('section', { class: 'card shadow-card' },
      h('h2', { class: 'card-title' }, t('shadowTitle')),
      h('p', { class: pct >= 60 ? 'good-text' : 'note' }, t('shadowOverlap', pct)),
      h('p', { class: 'muted small' }, x.model),
      h('button', {
        class: 'btn btn-primary',
        type: 'button',
        onclick: () => leaveFor(() => {
          app.addToSession(commit());
          app.go('round', { prompt: x.original, previous: { metrics: x.firstMetrics, durationS: x.firstDuration }, modifier: null });
        }),
      }, ico('message-circle'), ' ', t('shadowOwn')));
  })() : null;
  const topFillers = Object.entries(metrics.fillers).sort((a, b) => b[1] - a[1]).slice(0, 5);

  // Pace over time: words per minute per 10 s, and whether he sped up.
  const series = params.pace ? paceSeries(params.pace.timeline, params.pace.start, durationS) : [];
  const trend = paceTrend(series);
  const top = Math.max(...series, 1);
  const paceCard = series.length >= 2 ? h('section', { class: 'card pace-card' },
    h('h2', { class: 'card-title' }, t('paceOverTime')),
    h('div', { class: 'pace-bars', role: 'img', 'aria-label': series.join(', ') },
      series.map((v) => h('div', { class: 'pace-bar' }, h('i', { style: { height: `${Math.max(4, (v / top) * 100)}%` } }), h('small', {}, v)))),
    // With fewer than 3 buckets there is no trend to judge, so no verdict line.
    series.length >= 3 ? h('p', { class: trend ? 'note' : 'good-text' }, t(trend === 'faster' ? 'paceFaster' : trend === 'slower' ? 'paceSlower' : 'paceSteady')) : null) : null;

  // Voice variety (optional, settings.voiceStats): loudness samples from the round.
  const voice = loudnessStats(params.loudness);
  const voiceCard = voice ? h('section', { class: 'card voice-card' },
    h('h2', { class: 'card-title' }, t('voiceTitle')),
    h('p', { class: voice.variety === 'flat' ? 'note' : voice.variety === 'lively' ? 'good-text' : '' },
      t(voice.variety === 'flat' ? 'voiceFlat' : voice.variety === 'lively' ? 'voiceLively' : 'voiceOk')),
    voice.trailingOff ? h('p', { class: 'note' }, t('voiceTrailing')) : null) : null;

  // A card that asks something: the tap is the answer and turns it. face(): the card's face as it stands now.
  function turnCard(cls) {
    const host = h('div', { class: 'fc' });
    const el = h('section', { class: `card ${cls}` }, host);
    let busy = false;
    return {
      el,
      get busy() { return busy; },
      show(face) { if (!busy) host.replaceChildren(face); },
      turn(face) {
        if (busy) return;
        busy = true;
        flipTo(host, face, { onShown: () => { busy = false; } });
      },
    };
  }
  const front = (title, ...nodes) => h('div', { class: 'fc-face fc-front' }, h('h2', { class: 'card-title fc-title', tabindex: '-1' }, title), nodes);
  const noted = (question, answer, ...more) => {
    const face = backFace(app, { result: 'noted', heading: t('roundNoted'), question, answer, ken: false });
    face.append(...more.filter(Boolean));
    return face;
  };
  const change = (onclick) => h('button', { type: 'button', class: 'btn btn-quiet turn-change', onclick }, t('roundChange'));

  // One fix for next time: becomes the goal on the next round's intro.
  const fixOptions = [
    topFillers[0] ? t('fixFiller', topFillers[0][0]) : null,
    trend === 'faster' ? t('fixPace') : null,
    t('fixPoint'),
  ].filter(Boolean);
  const fixCard = turnCard('fix-card');
  let fix = '';
  const setFix = (text) => {
    const chosen = String(text || '').trim().slice(0, 100);
    if (!chosen || fixCard.busy) return;
    fix = chosen;
    st.fixChosen = true;
    app.setState({ ...app.state, ui: { ...(app.state.ui || {}), nextFix: { text: chosen } } });
    keep({ fixChosen: true });
    fixCard.turn(noted(t('fixTitle'), chosen, h('p', { class: 'muted small' }, t('fixSaved')), change(() => fixCard.turn(fixFront()))));
  };
  function fixFront() {
    const input = h('input', { type: 'text', maxlength: 100, class: 'text-input', placeholder: t('fixOwn'), 'aria-label': t('fixOwn'), onkeydown: (e) => { if (e.key === 'Enter') setFix(input.value); } });
    if (fix && !fixOptions.includes(fix)) input.value = fix;
    return front(t('fixTitle'),
      h('div', { class: 'fix-options' }, fixOptions.map((o) => h('button', { type: 'button', class: `btn btn-ghost small${o === fix ? ' on' : ''}`, 'aria-pressed': String(o === fix), onclick: () => setFix(o) }, o))),
      h('div', { class: 'fix-own' }, input, h('button', { type: 'button', class: 'btn btn-ghost small', 'aria-label': t('rwSave'), onclick: () => setFix(input.value) }, ico('check'))));
  }
  fixCard.show(fixFront());

  // Transcript with fillers marked, and vague words (this language) underlined.
  const segs = markVague(highlightFillers(transcript, lang), lang);
  const markSegs = (list) => list.map((s) => (s.filler ? h('mark', {}, s.text) : s.vague ? h('span', { class: 'vague' }, s.text) : s.text));
  const transcriptEl = h('p', { class: 'transcript' }, markSegs(segs));
  const hasVague = segs.some((s) => s.vague);
  const leaning = repeatedWords(transcript, lang);
  const wordsNote = hasVague || leaning.length ? h('div', { class: 'words-note' },
    hasVague ? h('p', { class: 'muted small' }, h('span', { class: 'vague' }, t('vagueLegend'))) : null,
    leaning.length ? h('p', { class: 'small leaning' }, t('leaningOn', leaning.map(([w, n]) => `${w} ×${n}`).join(', '))) : null) : null;

  // Self rating: the tap turns the card; "change" turns it back.
  const rateCard = turnCard('rate-card');
  const rate = (n) => {
    if (rateCard.busy) return;
    st.rating = n;
    keep({ rating: n });
    keepRecording();
    rateCard.turn(noted(t('rateYourself'), `${n} · ${t('rate')[n - 1]}`, change(() => rateCard.turn(rateFront()))));
  };
  function rateFront() {
    return front(t('rateYourself'), h('div', { class: 'rate-row' }, t('rate').map((label, i) => h('button', {
      type: 'button',
      class: `rate-btn${st.rating === i + 1 ? ' on' : ''}`,
      'aria-pressed': String(st.rating === i + 1),
      onclick: () => rate(i + 1),
    }, h('b', {}, i + 1), h('span', {}, label)))));
  }
  rateCard.show(rateFront());

  // Coach card: what he got right and wrong. The card after it asks what he would change, and turns to the stronger version.
  const coachCard = h('section', { class: 'card coach-card' });
  const model = turnCard('model-card');
  // Speech recognition mishears: a quiet way to fix the text and ask again.
  function fixBlock() {
    if (!st.editing) {
      return h('button', { class: 'link-btn small transcript-fix', onclick: () => {
        st.editing = true;
        renderCoach(st.last);
        coachCard.querySelector('.transcript-edit').focus();
      } }, ico('pen-line'), ' ', t('fixTranscript'));
    }
    // The draft survives a re-render (the coach can answer while he edits).
    const area = h('textarea', { class: 'text-input transcript-edit', rows: 5, 'aria-label': t('yourAnswer'), oninput: () => { st.draft = area.value; } });
    area.value = st.draft ?? transcript;
    return h('div', { class: 'transcript-fix-box' },
      h('p', { class: 'muted small' }, t('fixTranscriptHelp')),
      area,
      h('div', { class: 'row' },
        h('button', { class: 'btn btn-ghost small', onclick: () => {
          const text = area.value.replace(/\s+/g, ' ').trim();
          if (!text) return;
          if (text !== transcript) {
            transcript = text;
            st.corrected = true;
            transcriptEl.replaceChildren(...markSegs(markVague(highlightFillers(transcript, lang), lang)));
            keep({ transcript });
            keepRecording();
          }
          st.editing = false;
          st.draft = null;
          askCoach();
        } }, t('fixTranscriptAsk')),
        h('button', { class: 'link-btn small', onclick: () => { st.editing = false; st.draft = null; renderCoach(st.last); } }, t('fixTranscriptCancel'))));
  }
  // The fragments the coach thinks were misheard, as heard → likely.
  function misheardBlock(list) {
    if (!list || !list.length) return null;
    return h('div', { class: 'misheard' },
      h('p', { class: 'misheard-title' }, t('misheardTitle')),
      h('ul', {}, list.map((m) => h('li', {}, h('span', { class: 'heard' }, m.heard), ' → ', h('span', { class: 'likely' }, m.likely)))));
  }
  function renderCoach(state) {
    st.last = state;
    const head = h('h2', { class: 'card-title' }, t('coach'));
    if (state === 'nokey') {
      // In a lesson round the way on is the lesson, not Settings.
      coachCard.replaceChildren(...[head, h('p', { class: 'muted' }, t('coachNoKey')),
        toLesson ? null : h('button', {
          type: 'button',
          class: 'btn btn-ghost small',
          onclick: () => leaveFor(() => { commit(); app.session = null; app.go('settings'); }),
        }, t('nav_settings'))].filter(Boolean));
    } else if (state === 'loading') {
      coachCard.replaceChildren(head, h('div', { class: 'shimmer' }), h('p', { class: 'muted small' }, t('coachLoading')), fixBlock());
    } else if (state && state.ok === false) {
      coachCard.replaceChildren(head, h('p', { class: 'note' }, aiErrorText(t, state)),
        h('button', { class: 'btn btn-ghost small', onclick: askCoach }, t('coachRetry')), fixBlock());
    } else if (state && state.ok) {
      const d = state.data;
      // replaceChildren() would render null as the text "null": filter the optional parts.
      coachCard.replaceChildren(...[head,
        misheardBlock(d.misheard),
        fixBlock(),
        h('div', { class: 'scores' }, ['clarity', 'structure', 'fluency', 'vocabulary'].map((k) => h('div', { class: 'score' },
          h('span', {}, t(`sc_${k}`)),
          h('span', { class: 'pips' }, [1, 2, 3, 4, 5].map((n) => h('i', { class: n <= d.scores[k] ? 'on' : '' })))))),
        h('div', { class: 'coach-line good' }, h('b', {}, `${t('strength')}: `), d.strength),
        h('div', { class: 'coach-line work' }, h('b', {}, `${t('improvement')}: `), d.improvement),
        ].filter(Boolean));
      renderModel();
    }
  }

  // Self-explanation first: what would he change? Then the card turns to the stronger version.
  function renderModel(turn = false) {
    const d = st.last.data;
    const show = (face) => (turn ? model.turn(face) : model.show(face));
    if (!st.selfDone) {
      const input = h('input', { type: 'text', maxlength: 140, class: 'text-input', placeholder: t('selfFixPh'), oninput: () => { st.selfDraft = input.value; }, onkeydown: (ev) => { if (ev.key === 'Enter') reveal(true); } });
      input.value = st.selfDraft || '';
      const reveal = (save) => {
        if (model.busy) return;
        st.selfFix = save ? input.value.trim().slice(0, 140) : '';
        st.selfDone = true;
        keep({ selfFix: st.selfFix });
        renderModel(true);
      };
      show(front(t('stronger'),
        h('div', { class: 'self-q' },
          h('label', { class: 'field-label' }, t('selfFixQ')), input,
          h('div', { class: 'row' },
            h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => reveal(true) }, t('selfFixShow')),
            h('button', { type: 'button', class: 'btn btn-quiet small', onclick: () => reveal(false) }, t('selfFixSkip'))))));
      return;
    }
    show(h('div', { class: 'fc-face fc-back stronger' },
      h('h2', { class: 'card-title fc-title', tabindex: '-1' }, t('stronger')),
      st.selfFix ? h('p', { class: 'self-fix' }, h('b', {}, `${t('selfFixYours')}: `), st.selfFix) : null,
      h('p', { class: 'stronger-text' }, d.stronger_version),
      h('div', { class: 'row' },
        window.speechSynthesis ? h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => speak(d.stronger_version, lang) }, ico('volume-2'), ' ', t('hearIt')) : null,
        h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => shadowIt(d.stronger_version) }, ico('headphones'), ' ', t('shadowIt')),
        h('button', { type: 'button', class: 'btn btn-ghost small', onclick: sayAgain }, ico('repeat'), ' ', t('sayItAgain')))));
  }

  let alive = true;
  let asked = 0;
  async function askCoach() {
    const id = ++asked; // a correction while loading supersedes the earlier ask
    renderCoach('loading');
    const res = await runCoach(app.state.settings.apiKey, {
      drill: prompt.drill, prompt, transcript, lang, durationS, metrics, model: app.state.settings.model, modifier, corrected: !!st.corrected,
    });
    if (!alive || id !== asked) return;
    if (res.ok) {
      st.coach = res.data;
      keep({ coach: res.data });
      keepRecording();
    }
    renderCoach(res);
  }

  // Shadowing: hear/see the stronger version, say it from memory, then in his own words.
  function shadowIt(model) {
    leaveFor(() => {
      app.addToSession(commit());
      app.go('round', {
        prompt: { ...prompt, extra: { ...prompt.extra, shadow: true, model, cues: [model], itemS: null, original: prompt, firstMetrics: metrics, firstDuration: durationS },
          seenIds: [], timing: { prepS: 0, answerS: 45, questions: 1 } }, // on the prompt, so retries keep it
        timing: { prepS: 0, answerS: 45, questions: 1 }, modifier: null,
      });
    });
  }

  function sayAgain() {
    leaveFor(() => {
      app.addToSession(commit());
      app.go('round', { prompt, previous: { metrics, durationS }, modifier });
    });
  }

  // Before -> now, when this round is a retry of the same prompt.
  const LABEL = { fillerRate: 'm_fillers', wpm: 'm_wpm', words: 'm_words', pauses: 'pausesLabel' };
  // A spaced re-attempt compares with the last time he did this prompt.
  // The week-4 programme re-take compares with the baseline, not last week.
  const bl = app.state.programme && app.state.programme.baseline;
  const base = bl && bl.promptId === prompt.id && !shadowRound ? baselineEntry(app.state) : null;
  const earlier = previous || (base && base !== app.state.history[0] ? base : null) || (shadowRound ? null : app.state.history.find((e) => !e.shadow && e.promptId === prompt.id && e.drill === prompt.drill && e.lang === app.lang)) || null;
  const rows = compareAttempts(earlier, { metrics });
  const compareCard = rows.length ? h('section', { class: 'card compare-card' },
    h('h2', { class: 'card-title' }, previous ? t('beforeNow') : t('earlierNow')),
    rows.map((r) => h('div', { class: 'week-row' },
      h('span', {}, t(LABEL[r.key])),
      h('b', { class: r.better === true ? 'good' : r.better === false ? 'bad' : '' },
        `${t.num(r.before)} → ${t.num(r.now)} `, r.better === true ? ico('check') : null)))) : null;

  function onNext() {
    leaveFor(() => app.nextAfterRound(commit()));
  }

  if (audio) audioUrl = URL.createObjectURL(audio);

  // Recording is opt-in. After a spoken round, ask once, with the Android caveat.
  // Not on Android, unless this Chrome passed the shared-track test: without it
  // spoken rounds there never record (a second stream starves speech recognition).
  const askRecord = mode === 'speak' && recorderSupported && canShareMic(navigator, deviceTrackInput(localStorage, navigator)) &&!app.state.settings.record && !(app.state.ui || {}).recordAsked ? (() => {
    const card = turnCard('record-ask');
    const answer = (on) => {
      if (card.busy) return;
      app.setState({ ...app.state, ui: { ...(app.state.ui || {}), recordAsked: true } });
      if (on) app.updateSettings({ record: true });
      card.turn(noted(t('lbAskTitle'), on ? t('lbAskYes') : t('lbAskNo')));
    };
    card.show(front(t('lbAskTitle'),
      h('p', {}, t('lbAskBody')),
      h('p', { class: 'muted small' }, t('recordHelp')),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => answer(true) }, t('lbAskOn')),
        h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => answer(false) }, t('lbAskOff')))));
    return card.el;
  })() : null;

  // The back of the round's card: what he said, and the four numbers in one quiet row.
  const back = backFace(app, { result: 'noted', heading: t('yourAnswer'), question: typeof prompt.body === 'string' ? prompt.body : '', ken: !soberRound(prompt) });
  const wolf = back.querySelector('.guide');
  if (wolf) wolf.classList.add('ken-hop');
  back.append(...[
    transcriptEl,
    wordsNote,
    audioUrl ? h('div', {}, h('p', { class: 'muted small' }, t('playback')), h('audio', { controls: true, src: audioUrl }),
      app.state.settings.record ? h('p', { class: 'muted small' }, t('lbKept')) : null) : null,
    h('section', { class: 'stats' },
      chip(metrics.words, t('m_words')),
      chip(metrics.wpm, t('m_wpm')),
      chip(t.num(metrics.fillerRate), t('m_fillers'), fillerTone),
      chip(Math.round(durationS), t('m_time'))),
  ].filter(Boolean));
  if (!from) host.replaceChildren(back);

  // One thing per card, in this order; what has nothing to show is left out. The first is the round's card, the last the
  // way on. A card keeps its own two arrows: the swipe is the main way.
  const arrow = (dir) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), onclick: () => (dir === 'prev' ? pager.prev() : pager.next()) }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
  const add = (label, ...nodes) => {
    const content = nodes.filter(Boolean);
    if (!content.length) return null;
    const el = h('section', { class: 'card reel-card fb-card', tabindex: '-1', 'aria-label': label }, content);
    cards.push(el);
    return el;
  };
  const check = (cls, title, ...nodes) => h('section', { class: `card ${cls}` }, title ? h('h2', { class: 'card-title' }, title) : null, nodes);
  const line = (ok, yes, no) => h('p', { class: ok ? 'good-text' : 'note' }, ico(ok ? 'check' : 'x'), ` ${ok ? yes : no}`);

  add(t('rateYourself'), rateCard.el);
  add(t('shadowTitle'), shadowCard);
  if (prompt.drill === 'pause' && metrics.pauses != null) {
    add(t('pausesLabel'), h('section', { class: 'stats two' },
      chip(metrics.pauses, t('pausesLabel'), metrics.pauses >= 3 ? 'good' : 'ok'),
      chip(t.num(pauseRatio(metrics.pauses, metrics.fillerCount)) ?? '–', t('pauseRatio'),
        (pauseRatio(metrics.pauses, metrics.fillerCount) ?? 0) >= 0.75 ? 'good' : 'ok')));
  }
  if (prompt.drill === 'pressure' && !shadowRound) {
    const x = prompt.extra;
    const c = x.interrupted ? pressureChecks(x.reply, app.lang) : null;
    add(t('pressureTitle'), c ? check('pressure-card', t('pressureTitle'),
      h('p', { class: 'muted small' }, ico('flame'), ` “${x.interrupt}”`),
      line(c.acknowledged, t('pcAck'), t('pcNoAck')),
      line(c.short, t('pcShort'), t('pcLong')),
      line(c.checkedBack, t('pcBack'), t('pcNoBack'))) : check('pressure-card', t('pressureTitle'), h('p', { class: 'note' }, t('pressureEarly'))));
  }
  if (prompt.drill === 'followUp' && !shadowRound) {
    const f = checkFollowUp(transcript, prompt.extra.detail, app.lang);
    add(t('followUpCheck'), check('followup-card', t('followUpCheck'),
      line(f.asked, t('fuAsked'), t('fuNotAsked')),
      line(f.usedDetail, t('fuDetail'), t('fuNoDetail', prompt.extra.detail.map((d) => (prompt.body.match(new RegExp(d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')) || [d])[0]).join(', ')))));
  }
  if (modifier) {
    const c = modifierCheck(modifier, metrics, transcript, lang, app.state.drillLevels[prompt.drill] || 1);
    add(t('harderOnPurpose'), check('modifier-card', t('harderOnPurpose'), h('p', { class: `note${c.checked && c.ok ? ' good-note' : ''}` },
      `${t(`mod_${modifier}`)}: ${c.checked ? (c.ok ? t('modMet') : t('modMissed')) : t('modHonest')} · +5 XP`)));
  }
  const key = app.state.settings.apiKey;
  if (key && !shadowRound) { // the overlap card is the feedback of a shadow round; no API call
    add(t('coach'), coachCard);
    modelEl = add(t('stronger'), model.el);
  }
  add(previous ? t('beforeNow') : t('earlierNow'), compareCard);
  add(t('topFillers'), check('filler-card', t('topFillers'),
    topFillers.length
      ? h('div', { class: 'scaffold' }, topFillers.map(([w, n]) => h('span', { class: 'chip filler' }, `${w} ×${n}`)))
      : h('p', { class: 'good-text' }, t('noFillers'))));
  add(t('paceOverTime'), paceCard);
  add(t('voiceTitle'), voiceCard);
  add(t('fixTitle'), fixCard.el);
  add(t('lbAskTitle'), askRecord);

  // The last card: what he did better than before, the things a swipe cannot do, and the way on. That one comes where the
  // arrow of the card before was, so the second of two quick taps there does nothing.
  const onward = h('button', { type: 'button', class: 'btn btn-quiet round-next', 'data-back': '', onclick: (e) => { if (!(e.detail > 0) || Date.now() - endAt >= DOUBLE_MS) onNext(); } },
    toLesson ? t('drillBack') : app.session && app.session.index + 1 >= app.session.prompts.length ? t('finish') : t('next'));
  if (!key && !shadowRound) renderCoach('nokey');
  add(t('roundEnd'), h('h2', { class: 'card-title round-end' }, t('roundEnd')), pbCard,
    !key && !shadowRound ? coachCard : null,
    h('div', { class: 'round-acts' },
      h('button', { type: 'button', class: 'btn btn-ghost say-again', onclick: sayAgain }, ico('repeat'), ' ', t('sayItAgain')),
      shadowRound ? null : challengeBtn(),
      shadowRound ? null : friendBtn()));

  cards.forEach((el, i) => {
    if (i) el.append(h('div', { class: 'reel-row' }, arrow('prev'), i < cards.length - 1 ? arrow('next') : onward)); // on the last card the way on stands where the arrow was, always in sight
  });
  const firstRow = () => roundEl.append(h('div', { class: 'reel-row' }, arrow('next')));
  mount();

  // Only prompts that a link can rebuild (not live or coach-written ones).
  function challengeBtn() {
    if (!prompt.id || !challengePrompt({ drill: prompt.drill, promptId: prompt.id }, app.content)) return null;
    const reply = app.challengeId === prompt.id;
    return h('button', {
      type: 'button',
      class: 'btn btn-ghost challenge-btn',
      onclick: async () => {
        const text = t('challengeText', t(`drill_${prompt.drill}`), metrics.words, metrics.fillerRate);
        const url = challengeLink(prompt, app.lang, location.href);
        const r = await shareText(text, url);
        if (r === 'copied') app.toast(t('linkCopied'));
        else if (r === 'failed') app.toast(url);
      },
    }, ico('send'), ' ', reply ? t('challengeReply') : t('challengeSend'));
  }

  // The link carries only the prompt id and a nonce: no recording, no transcript.
  function friendBtn() {
    if (!prompt.id || !challengePrompt({ drill: prompt.drill, promptId: prompt.id }, app.content)) return null;
    return h('button', {
      type: 'button',
      class: 'btn btn-ghost friend-ask',
      onclick: async () => {
        const nonce = newNonce();
        app.setState(askFriend(app.state, prompt, nonce, Date.now()));
        const url = rateLink(prompt, app.lang, location.href, nonce);
        const r = await shareText(t('friendAskText', t(`drill_${prompt.drill}`)), url);
        if (r === 'copied') app.toast(t('linkCopied'));
        else if (r === 'failed') app.toast(url);
      },
    }, ico('users'), ' ', t('friendAsk'));
  }

  if (key && !shadowRound) askCoach();

  // The end of the take turns the card. Everything the round gave is on the cards already, and the way on (which the
  // phone's back presses) works from the first moment: the turn is only a picture, nothing waits for it.
  const turned = () => {
    roundEl.removeAttribute('data-no-swipe');
    roundEl.setAttribute('aria-label', t('yourAnswer'));
    firstRow();
    pager.lock(0, false); // now the hint of the swipe may show
  };
  if (from) {
    flipTo(host, back, { onShown: () => { turned(); focusSoon(back.querySelector('.fc-title')); } });
    if (!reducedMotion()) roundEl.scrollTop = from.top;
  } else turned();

  return () => {
    // However the screen is left, the round was finished, so it counts (commit() counts once).
    commit();
    alive = false;
    pager.destroy();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  };
}

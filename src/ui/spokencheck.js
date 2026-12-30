// The spoken check for gold (docs/superpowers/plans/2026-12-23-speak-gold-check.md): the quiet line on the module
// screen and the screen of the module piece. He records it (the voice card of a lesson, with its microphone rules),
// listens back, checks himself and gives it 1 to 5. Only that number and the moment are stored.
import { h, clearOfButtons } from './dom.js';
import { ico } from './icons.js';
import { metaOf } from '../content/courses/index.js';
import { awardFlair, goldSteps, storedMedal } from '../core/flair.js';
import { setSpoken, spokenRating, SPOKEN_GOLD } from '../core/spoken.js';
import { GOLD_PCT } from '../core/testrules.js';
import { voicePart } from './voicepart.js';
import { celebration, moduleEndModel } from './flairui.js';
import { reelPager } from './reelpager.js';
import { flipTo, backFace, dropEarlyTaps } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { MOVE_MS } from './motion.js';

const RATINGS = [1, 2, 3, 4, 5];
const LEAVE_MS = 5000; // how long the question of the phone's back stands, as in a round

// From silver on (gold is out of reach before that): the way to the recording and what is still open for gold.
export function spokenRow(app, meta) {
  if (!meta.spokenCheck) return null;
  const t = app.t;
  const { tier } = moduleEndModel(app.state, meta);
  if (tier !== 'silver' && tier !== 'gold') return null;
  const rating = spokenRating(app.state, meta.id);
  const open = goldSteps(app.state, meta);
  let note = null;
  if (tier === 'gold') note = rating ? t('spokenYours', rating) : null; // a gold held stays: nothing is open
  else if (open.test && open.spoken) note = t('medalHow_gold_speak', GOLD_PCT);
  else if (open.spoken) note = t('spokenNeedRecord');
  else if (open.test) note = t('spokenNeedTest', GOLD_PCT);
  return h('div', { class: 'spoken-row' },
    h('button', { type: 'button', class: 'btn btn-quiet small spoken-open', onclick: () => app.go('piece', { subject: meta.subject, moduleId: meta.id }) },
      ico('mic'), ' ', t(rating ? 'spokenRecordAgain' : 'spokenRecord')),
    note ? h('p', { class: 'muted small spoken-note' }, note) : null);
}

// Two cards (design 2026-12-24-everything-in-cards, 3.5): the take turns the first (ui/voicepart.js), a tap on a number
// turns the second. The rating is stored at that tap.
export function renderPiece(app, { moduleId } = {}, root) {
  const meta = metaOf(moduleId);
  if (!meta || !meta.spokenCheck) { app.go('home'); return undefined; }
  const t = app.t;
  const exit = () => app.go('module', { subject: meta.subject, moduleId: meta.id });
  let voice = null;
  let left = false;
  const taking = () => !!voice && voice.el.hasAttribute('data-no-swipe');

  const live = h('p', { class: 'sr-only', role: 'status' });
  const leave = h('p', { class: 'note rec-leave', role: 'status', hidden: true });
  let askedAt = 0;
  let leaveTimer = null;
  const cross = h('button', { type: 'button', class: 'icon-btn', 'aria-label': t('close'), onclick: exit }, ico('x'));
  // The phone's back asks once while he speaks, as in a round; the cross leaves at once.
  cross.vpBack = () => {
    if (!taking() || Date.now() - askedAt < LEAVE_MS) { cross.click(); return; }
    askedAt = Date.now();
    leave.hidden = false;
    leave.textContent = t('recLeave');
    clearOfButtons(leave, main);
    leaveTimer = setTimeout(quiet, LEAVE_MS);
  };
  const quiet = () => { askedAt = 0; clearTimeout(leaveTimer); leave.hidden = true; leave.textContent = ''; };
  const header = h('header', { class: 'top round-top' }, cross,
    h('div', { class: 'round-title' }, ico('mic'), ' ', meta.title[app.lang] || meta.title.en), h('div', {}));

  const arrow = (dir, onclick, hidden = false) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), hidden, onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
  const toRate = arrow('next', () => { if (!taking()) pager.next(); }, true);
  const holder = h('div', { class: 'spoken-take' });
  // Once the take has turned the card, the task is one tap away: he judges himself against it.
  const recall = h('div', { class: 'spoken-recall', id: 'spoken-recall', hidden: true });
  const recallBtn = h('button', { type: 'button', class: 'btn btn-quiet small spoken-task-btn', 'aria-expanded': 'false', 'aria-controls': 'spoken-recall', onclick: () => showTask(recall.hidden) }, t('spokenTask'));
  const showTask = (on) => { recall.hidden = !on; recallBtn.setAttribute('aria-expanded', String(on)); };
  const takeCard = h('section', { class: 'card spoken-card', tabindex: '-1', 'aria-label': t('spokenTitle') },
    h('h1', { class: 'module-screen-title' }, t('spokenTitle')),
    h('p', { class: 'muted small' }, t('spokenIntro')),
    holder,
    recall,
    h('div', { class: 'reel-row' }, recallBtn, toRate));

  // The rating: five quiet buttons; the tap turns the card to what it means for gold.
  let pressed = 0;
  let turning = false;
  let turnedAt = 0;
  let endAt = 0;
  const host = h('div', { class: 'fc' });
  const rateCard = h('section', { class: 'card spoken-rate', tabindex: '-1', 'aria-label': t('spokenRateName') }, host,
    h('div', { class: 'reel-row' }, arrow('prev', () => pager.prev())));
  dropEarlyTaps(host, () => turnedAt); // only what turned: the arrow did not move
  const turn = (face) => {
    turning = true;
    turnedAt = Date.now();
    flipTo(host, face, { onShown: () => { turning = false; turnedAt = Date.now(); } });
  };
  const front = () => h('div', { class: 'fc-face fc-front' },
    h('h2', { class: 'card-title fc-title', id: 'spoken-rate-q', tabindex: '-1' }, t('spokenRate', SPOKEN_GOLD)),
    h('div', { class: 'spoken-scale', role: 'group', 'aria-labelledby': 'spoken-rate-q' }, RATINGS.map((n) => h('button', {
      type: 'button', class: 'btn btn-ghost small spoken-n', 'aria-pressed': String(pressed === n), 'aria-label': t('spokenRatingN', n), onclick: () => rate(n),
    }, String(n)))),
    h('p', { class: 'muted small' }, t('spokenScale')));

  function rate(n) {
    if (turning) return;
    const now = Date.now();
    const res = awardFlair(setSpoken(app.state, meta.id, n, now), now);
    app.setState(res.state);
    pressed = n;
    const best = spokenRating(app.state, meta.id);
    let next = null;
    if (best < SPOKEN_GOLD) next = t('spokenNeedRetry');
    else if (storedMedal(app.state, meta.subject, meta.id) === 'gold') next = t('spokenGoldDone');
    else if (goldSteps(app.state, meta).test) next = t('spokenNeedTest', GOLD_PCT);
    const saved = n < best ? t('spokenSavedKept', n, best) : t('spokenSaved', n);
    live.textContent = [saved, next].filter(Boolean).join(' ');
    const back = backFace(app, { result: 'noted', heading: saved, ken: false });
    const big = res.medals.length || res.titles.length ? celebration(app, { ...res, xp: 0 }, { subject: meta.subject, say: false }) : null;
    back.append(...[
      next ? h('p', { class: 'spoken-status' }, next) : null,
      ...(big ? big.nodes.filter((x) => x && x !== big.goal) : []),
      h('button', { type: 'button', class: 'btn btn-quiet small turn-change', onclick: () => { if (!turning) turn(front()); } }, t('roundChange')),
      h('button', { type: 'button', class: 'btn btn-quiet small spoken-back', onclick: exit }, ico('chevron-left'), ' ', t('spokenBack')),
    ].filter(Boolean));
    turn(back);
  }
  const rated = () => !!host.querySelector('.fc-back');

  const pager = reelPager(app, {
    axis: 'x',
    surface: header,
    tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    lockText: () => t('spokenFirst'),
    beforeNext: (i) => {
      if (i === 0) return taking(); // no card moves under a running take
      // A swipe on past the last card goes back to the module. Not the second swipe of two quick ones.
      if (pressed && rated() && Date.now() - Math.max(endAt, turnedAt) >= MOVE_MS) exit();
      return true;
    },
    onEnter(i) {
      const el = i ? rateCard : takeCard;
      if (i) endAt = Date.now();
      el.scrollTop = 0;
      if (typeof el.focus === 'function') el.focus({ preventScroll: true });
    },
  });
  host.replaceChildren(front());
  pager.add(takeCard);
  pager.add(rateCard);
  pager.lock(0);

  // A take thrown away ("Record again") takes its rating with it.
  const onChange = (done) => {
    quiet(); // it runs when a take has ended, so nothing records any more
    if (!voice.el.querySelector('.fc-back')) showTask(false);
    toRate.hidden = !done;
    pager.lock(0, !done);
    if (done) return;
    pressed = 0;
    live.textContent = '';
    host.replaceChildren(front());
  };

  const main = h('main', { class: 'screen spoken-screen reel-on' }, pager.el, leave, live);
  root.append(header, main);
  if (typeof pager.el.getBoundingClientRect === 'function' && typeof main.style.setProperty === 'function') {
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
  }

  app.openModule(meta.subject, meta.id).then((mod) => {
    if (left) return;
    const piece = mod.setPiece;
    recall.textContent = piece.task;
    voice = voicePart(app, { lessonId: meta.id, part: { id: 'setpiece', voice: piece.voice }, onChange, piece: true });
    holder.replaceChildren(h('p', { class: 'spoken-task' }, piece.task), voice.el);
  }).catch(() => { if (!left) holder.replaceChildren(h('p', { class: 'note' }, t('loadError'))); });

  return () => {
    left = true;
    if (leaveTimer) clearTimeout(leaveTimer);
    if (voice) voice.cleanup();
    pager.destroy();
  };
}

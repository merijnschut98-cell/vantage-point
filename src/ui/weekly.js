// Weekly reset, as two cards (design 2026-12-24-everything-in-cards, 3.8): last week in a few lines, then next week's
// focus. The tap on a focus is the answer: it is stored there and the card turns to what he chose and why.
import { h, DRILL_ICON } from './dom.js';
import { ico } from './icons.js';
import { weeklyReview } from '../core/review.js';
import { weekOptions, chooseFocus, weekFocus } from '../core/weekly.js';
import { skillUse } from '../core/realweek.js';
import { reelPager } from './reelpager.js';
import { flipTo, backFace, dropEarlyTaps } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { MOVE_MS } from './motion.js';

export function renderWeekly(app, _params, root) {
  const t = app.t;
  const s = app.state;
  const now = new Date();
  const r = weeklyReview(s.history, now.getTime());
  const tw = r.thisWeek;
  const lw = r.lastWeek;
  const trend = tw.fillerRate != null && lw.fillerRate != null
    ? (tw.fillerRate <= lw.fillerRate ? t('weekFillersDown', tw.fillerRate, lw.fillerRate) : t('weekFillersUp', tw.fillerRate, lw.fillerRate))
    : tw.fillerRate != null ? t('weekFillers', tw.fillerRate) : null;
  const lastReflection = (s.events || []).filter((e) => e.reflection && e.reflection.next).slice(-1)[0];
  const moment = lastReflection ? t('weekLearned', lastReflection.reflection.next)
    : r.best ? t('weekBest', t(`drill_${r.best.drill}`)) : null;
  const uses = skillUse(s.events, s.history, now.getTime());
  const current = weekFocus(s, now);
  const options = weekOptions(s, now);
  const whyOf = ({ drill: d, why }) => (why === 'weak' ? t('weekWhyWeak') : why === 'prog' ? t('weekWhyProg') : why === 'chosen' ? t('weekWhyChosen') : t(`weekWhy_${d}`));
  const save = (drill) => app.setState(chooseFocus(app.state, new Date(), drill));

  let chosen; // his tap: a drill, or null for "keep it adaptive"; undefined before it
  let turning = false;
  let turnedAt = 0;
  let endAt = 0;
  const home = () => app.go('home');
  // The cross before a choice keeps what was there, so the screen does not come back this week.
  const close = () => {
    if (chosen === undefined) {
      save(current);
      app.toast(current ? t('weekChosen', t(`drill_${current}`)) : t('weekAdaptive'));
    }
    home();
  };
  const header = h('header', { class: 'top round-top' },
    h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: close }, ico('x')),
    h('div', { class: 'round-title' }, ico('calendar'), ' ', t('weekTitle')), h('div', {}));

  const arrow = (dir, onclick) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
  const lookCard = h('section', { class: 'card week-card-look', tabindex: '-1', 'aria-label': t('weekLooking') },
    h('h2', { class: 'card-title' }, t('weekLooking')),
    h('p', {}, t('weekRounds', tw.rounds, tw.minutes)),
    trend ? h('p', {}, trend) : null,
    moment ? h('p', {}, moment) : null,
    uses.length ? h('div', { class: 'skill-use' },
      h('h3', { class: 'card-title' }, t('weekSkillsTitle')),
      uses.slice(0, 3).map((u) => h('p', { class: 'skill-use-line' }, u.skill === 'other'
        ? t('weekSkillUsed', t(`skill_${u.skill}`), u.used)
        : t('weekSkillLine', t(`skill_${u.skill}`), u.practised, u.used)))) : null,
    h('div', { class: 'reel-row' }, arrow('next', () => pager.next())));

  const host = h('div', { class: 'fc' });
  dropEarlyTaps(host, () => turnedAt);
  const turn = (face) => {
    turning = true;
    turnedAt = Date.now();
    flipTo(host, face, { onShown: () => { turning = false; turnedAt = Date.now(); } });
  };
  const option = (value, on, ...children) => h('button', {
    type: 'button', class: `btn btn-ghost week-option${on ? ' on' : ''}`, 'aria-pressed': String(on), onclick: () => pick(value),
  }, ...children);
  const pressed = (d) => (chosen === undefined ? current === d : chosen === d);
  const front = () => h('div', { class: 'fc-face fc-front' },
    h('h2', { class: 'card-title fc-title', id: 'week-pick', tabindex: '-1' }, t('weekPick')),
    h('p', { class: 'muted small' }, t('weekPickHelp')),
    h('div', { class: 'week-options', role: 'group', 'aria-labelledby': 'week-pick' },
      options.map((o) => option(o.drill, pressed(o.drill),
        h('span', { class: 'week-icon' }, ico(DRILL_ICON[o.drill])),
        h('span', {}, h('b', {}, t(`drill_${o.drill}`)), h('small', { class: 'muted' }, whyOf(o))))),
      option(null, chosen === null, h('span', { class: 'week-icon' }, ico('shuffle')), h('span', {}, h('b', {}, t('weekKeepAdaptive'))))));

  function pick(drill) {
    if (turning) return;
    chosen = drill;
    save(drill);
    const o = options.find((x) => x.drill === drill);
    const back = backFace(app, {
      result: 'noted', ken: false,
      heading: t('weekChosenCard', drill ? t(`drill_${drill}`) : t('weekKeepAdaptive')),
      why: o ? whyOf(o) : t('weekAdaptive'),
    });
    back.append(
      h('button', { type: 'button', class: 'btn btn-quiet small turn-change', onclick: () => { if (!turning) turn(front()); } }, t('roundChange')),
      h('button', { type: 'button', class: 'btn btn-quiet small week-done', onclick: home }, ico('chevron-left'), ' ', t('lessonBack')));
    turn(back);
  }

  const pickCard = h('section', { class: 'card week-card-pick', tabindex: '-1', 'aria-label': t('weekPick') }, host,
    h('div', { class: 'reel-row' }, arrow('prev', () => pager.prev())));
  const pager = reelPager(app, {
    axis: 'x',
    surface: header,
    tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    beforeNext: (i) => {
      if (i === 0) return false;
      // A swipe on past the last card goes home. Not the second swipe of two quick ones.
      if (host.querySelector('.fc-back') && Date.now() - Math.max(endAt, turnedAt) >= MOVE_MS) home();
      return true;
    },
    onEnter(i) {
      const el = i ? pickCard : lookCard;
      if (i) endAt = Date.now();
      el.scrollTop = 0;
      if (typeof el.focus === 'function') el.focus({ preventScroll: true });
    },
  });
  host.replaceChildren(front());
  pager.add(lookCard);
  pager.add(pickCard);
  pager.lock(0, false); // nothing is locked here, but this is what makes the pager show its hint on the first card

  const main = h('main', { class: 'screen weekly reel-on' }, pager.el);
  root.append(header, main);
  if (typeof pager.el.getBoundingClientRect === 'function' && typeof main.style.setProperty === 'function') {
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
  }
  return () => pager.destroy();
}

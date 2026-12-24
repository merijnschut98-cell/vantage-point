// The spoken check for gold (docs/superpowers/plans/2026-12-23-speak-gold-check.md): the quiet line on the module
// screen and the screen of the module piece. He records it (the voice card of a lesson, with its microphone rules),
// listens back, checks himself and gives it 1 to 5. Only that number and the moment are stored.
import { h } from './dom.js';
import { ico } from './icons.js';
import { metaOf } from '../content/courses/index.js';
import { awardFlair, goldSteps, storedMedal } from '../core/flair.js';
import { setSpoken, spokenRating, SPOKEN_GOLD } from '../core/spoken.js';
import { GOLD_PCT } from '../core/testrules.js';
import { voicePart } from './voicepart.js';
import { celebration, moduleEndModel } from './flairui.js';

const RATINGS = [1, 2, 3, 4, 5];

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

export function renderPiece(app, { moduleId } = {}, root) {
  const meta = metaOf(moduleId);
  if (!meta || !meta.spokenCheck) { app.go('home'); return undefined; }
  const t = app.t;
  const exit = () => app.go('module', { subject: meta.subject, moduleId: meta.id });
  let voice = null;
  let left = false;

  // The rating: five quiet buttons, shown once the take and the self-check are done.
  let pressed = 0;
  const status = h('div', { class: 'spoken-status', role: 'status' });
  const moment = h('div', { class: 'spoken-moment' });
  const buttons = RATINGS.map((n) => h('button', {
    type: 'button', class: 'btn btn-ghost small spoken-n', 'aria-pressed': 'false', 'aria-label': t('spokenRatingN', n), onclick: () => rate(n),
  }, String(n)));
  const rating = h('section', { class: 'card spoken-rate' },
    h('p', { id: 'spoken-rate-q' }, t('spokenRate', SPOKEN_GOLD)),
    h('div', { class: 'spoken-scale', role: 'group', 'aria-labelledby': 'spoken-rate-q' }, buttons),
    h('p', { class: 'muted small' }, t('spokenScale')));
  rating.hidden = true;
  const show = () => buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(pressed === i + 1)));

  function rate(n) {
    const now = Date.now();
    const res = awardFlair(setSpoken(app.state, meta.id, n, now), now);
    app.setState(res.state);
    pressed = n;
    show();
    const best = spokenRating(app.state, meta.id);
    let next = null;
    if (best < SPOKEN_GOLD) next = t('spokenNeedRetry');
    else if (storedMedal(app.state, meta.subject, meta.id) === 'gold') next = t('spokenGoldDone');
    else if (goldSteps(app.state, meta).test) next = t('spokenNeedTest', GOLD_PCT);
    status.replaceChildren(h('p', {}, n < best ? t('spokenSavedKept', n, best) : t('spokenSaved', n)), ...(next ? [h('p', { class: 'muted small' }, next)] : []));
    if (res.medals.length || res.titles.length) {
      const c = celebration(app, { ...res, xp: 0 }, { subject: meta.subject, say: false });
      moment.replaceChildren(...c.nodes.filter((x) => x && x !== c.goal));
    }
  }

  // A take thrown away ("Record again") takes its rating buttons with it.
  const onChange = (done) => {
    rating.hidden = !done;
    if (done) return;
    pressed = 0;
    show();
    status.replaceChildren();
  };

  const holder = h('div', { class: 'spoken-take' });
  const main = h('main', { class: 'screen spoken-screen' },
    h('h1', { class: 'module-screen-title' }, t('spokenTitle')),
    h('p', { class: 'muted small' }, t('spokenIntro')),
    holder, rating, status, moment,
    h('button', { type: 'button', class: 'btn btn-quiet small spoken-back', onclick: exit }, ico('chevron-left'), ' ', t('spokenBack')));
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: exit }, ico('x')),
      h('div', { class: 'round-title' }, ico('mic'), ' ', meta.title[app.lang] || meta.title.en), h('div', {})),
    main);

  app.openModule(meta.subject, meta.id).then((mod) => {
    if (left) return;
    const piece = mod.setPiece;
    voice = voicePart(app, { lessonId: meta.id, part: { id: 'setpiece', voice: piece.voice }, onChange, piece: true });
    holder.replaceChildren(h('p', { class: 'spoken-task' }, piece.task), voice.el);
  }).catch(() => { if (!left) holder.replaceChildren(h('p', { class: 'note' }, t('loadError'))); });

  return () => { left = true; if (voice) voice.cleanup(); };
}

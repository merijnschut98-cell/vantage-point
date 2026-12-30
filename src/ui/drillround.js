// The drill part of a lesson: its card, the round it starts, and the ways back to the lesson (the round's
// own exits (the phone's back button presses them, ui/backnav.js), a reload). app.lessonRound = { subject, lessonId, back } marks a
// round that belongs to a lesson; back: true returns to the part that started it.
import { h, DRILL_ICON } from './dom.js';
import { ico } from './icons.js';
import { flipTo, dropEarlyTaps } from './flashcard.js';
import { MODULES } from '../content/courses/index.js';
import { drillPrompt, howKey, lessonDrill, cleanVisit, setVisit, lessonTarget, resumeTarget } from '../core/lessondrill.js';

const IN_ROUND = ['round', 'feedback'];
export const inRound = (screen) => IN_ROUND.includes(screen);

// visit: { subject, moduleId, lessonId, partId, from, guesses, done }. false when the prompt cannot be rebuilt.
export function startDrillPart(app, visit, drill) {
  const prompt = drillPrompt(drill, app.content);
  if (!prompt) return false;
  app.setState(setVisit(app.state, cleanVisit({ ...visit, pending: true, ts: Date.now() })));
  app.session = null;
  app.lessonRound = { subject: visit.subject, lessonId: visit.lessonId, back: true };
  app.go('round', { prompt, modifier: null });
  return true;
}

// The "Say it" button (done card, situation screen): a Speaking lesson with a drill practises that drill.
export const sayItLabel = (subject, lesson, content) => (subject === 'speak' && lessonDrill(lesson, content) ? 'drillSayIt' : 'openSayIt');

// The "Say it" round of a Speaking lesson with a drill. It ends on home as any "Say it" round. false without a drill:
// then the lesson's own sayIt text is the round, as in the other subjects (speak.voice).
export function startSayItDrill(app, lesson) {
  const found = lessonDrill(lesson, app.content);
  if (!found) return false;
  app.session = null;
  app.lessonRound = { subject: 'speak', lessonId: lesson.id, back: false };
  app.go('round', { prompt: found.prompt, modifier: null });
  return true;
}

// Where a lesson round goes when it ends or is left: the lesson it came from, else home.
export function backToLesson(app, modules = MODULES) {
  const visit = cleanVisit(app.state.ui && app.state.ui.drillVisit);
  if (visit) app.setState(setVisit(app.state, { ...visit, ts: Date.now() })); // however long the round took
  return lessonTarget(visit, modules) || ['home', {}];
}

// He reached home another way (a shared link, a lesson that did not load): the next start stays home too.
export function stayHome(app) {
  const visit = cleanVisit(app.state.ui && app.state.ui.drillVisit);
  if (visit && visit.pending) app.setState(setVisit(app.state, { ...visit, pending: false }));
}

// app.go from the screen `from`: a lesson round that leaves the round screens goes back to its lesson.
export function routeLeave(app, from, screen, params, modules = MODULES) {
  if (!app.lessonRound || !app.lessonRound.back || !inRound(from) || inRound(screen)) return [screen, params];
  return backToLesson(app, modules);
}

// At a fresh start: a round left halfway by a reload opens its lesson again.
export function resumeAtBoot(app, modules = MODULES) {
  const target = resumeTarget(app.state, Date.now(), modules);
  if (!target) return false;
  app.go(...target);
  return true;
}

// The card of a drill part (design 2026-12-24-everything-in-cards, 3.5). The front has the drill and Start; the round
// plays on its own screens and in the lesson the same card lies turned over. "I said it out loud" turns it here.
// ready: done already. prompt: null when this app cannot rebuild it. onSaid: record it and unlock the way on.
export function drillCard(app, { drill, ready, onStart, onSaid }) {
  const t = app.t;
  const prompt = drillPrompt(drill, app.content);
  const name = () => [ico(DRILL_ICON[drill.id]), ' ', t(`drill_${drill.id}`)];
  const gone = () => h('p', { class: 'note' }, t('drillGone'));
  const start = (done) => h('button', { type: 'button', class: `btn ${done ? 'btn-quiet' : 'btn-primary btn-big'} drill-start`, onclick: onStart }, ico('mic'), ' ', t(done ? 'drillAgain' : 'drillStart'));
  const turned = () => h('div', { class: 'fc-face fc-back' }, [
    h('h3', { class: 'fc-title drill-done', tabindex: '-1' }, ico('circle-check'), ' ', t('drillDone')),
    prompt ? [h('p', { class: 'drill-title muted' }, ...name()), start(true)] : gone(),
  ].flat().filter(Boolean));
  const host = h('div', { class: 'fc' });
  const card = h('section', { class: 'card drill-part' }, host);
  let swapped = 0; // when the card turned: the button that lands where "I said it" was takes no tap at once
  dropEarlyTaps(card, () => swapped);
  if (ready) { host.append(turned()); return card; }
  let said = false;
  const front = h('div', { class: 'fc-face fc-front' }, [
    prompt ? [
      h('h3', { class: 'drill-title' }, ...name()),
      h('p', {}, t(howKey(prompt))),
      h('p', { class: 'muted small' }, t('drillSpeechNote')),
      h('div', { class: 'voice-foot' }, start(false)), // in sight under large text too, as Record
    ] : gone(),
    h('button', { type: 'button', class: 'btn btn-quiet drill-said', onclick: () => {
      if (said) return;
      said = true;
      onSaid();
      flipTo(host, turned(), { onShown: () => { swapped = Date.now(); } });
      front.setAttribute('inert', ''); // Start on the old side takes no tap any more
    } }, t('drillSaid')),
  ].flat().filter(Boolean));
  host.append(front);
  return card;
}

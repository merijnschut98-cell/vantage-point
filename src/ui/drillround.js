// The drill part of a lesson: its card, the round it starts, and the ways back to the lesson (the round's
// own exits, the phone's back button, a reload). app.lessonRound = { subject, lessonId, back } marks a
// round that belongs to a lesson; back: true returns to the part that started it.
import { h, DRILL_ICON } from './dom.js';
import { ico } from './icons.js';
import { MODULES } from '../content/courses/index.js';
import { drillPrompt, lessonDrill, cleanVisit, setVisit, lessonTarget, resumeTarget } from '../core/lessondrill.js';

const IN_ROUND = ['round', 'feedback'];
export const inRound = (screen) => IN_ROUND.includes(screen);

const hist = () => (typeof history !== 'undefined' && typeof history.pushState === 'function' ? history : null);
// The one history entry a lesson round adds, so the back button has something to pop.
const pushEntry = () => { const x = hist(); if (x && !(x.state && x.state.vpDrill)) x.pushState({ vpDrill: 1 }, ''); };
const dropEntry = () => { const x = hist(); if (x && x.state && x.state.vpDrill) x.back(); };

// visit: { subject, moduleId, lessonId, partId, from, guesses, done }. false when the prompt cannot be rebuilt.
export function startDrillPart(app, visit, drill) {
  const prompt = drillPrompt(drill, app.content);
  if (!prompt) return false;
  app.setState(setVisit(app.state, cleanVisit({ ...visit, pending: true, ts: Date.now() })));
  app.session = null;
  app.lessonRound = { subject: visit.subject, lessonId: visit.lessonId, back: true };
  pushEntry();
  app.go('round', { prompt, modifier: null });
  return true;
}

// "Say it" (done card, situation screen, course home): a Speaking lesson has its drill's prompt, or no button.
export const hasSayIt = (subject, lesson, content) => subject !== 'speak' || !!lessonDrill(lesson, content);

// The "Say it" round of a Speaking lesson. It ends on home as any "Say it" round; without a drill the lesson opens.
export function startSayItDrill(app, moduleId, lesson) {
  const found = lessonDrill(lesson, app.content);
  if (!found) { app.go('lesson', { subject: 'speak', moduleId, lessonId: lesson.id }); return true; }
  app.session = null;
  app.lessonRound = { subject: 'speak', lessonId: lesson.id, back: false };
  app.go('round', { prompt: found.prompt, modifier: null });
  return true;
}

// The round is saved: the part is done, however the round is left after this.
export function drillRoundSaved(app) {
  const v = cleanVisit(app.state.ui && app.state.ui.drillVisit);
  if (v && app.lessonRound && app.lessonRound.back && v.lessonId === app.lessonRound.lessonId) app.setState(setVisit(app.state, { ...v, done: true }));
}

// Where a lesson round goes when it ends or is left: the lesson it came from, else home.
export function backToLesson(app, modules = MODULES) {
  dropEntry();
  const visit = cleanVisit(app.state.ui && app.state.ui.drillVisit);
  if (visit) app.setState(setVisit(app.state, { ...visit, ts: Date.now() })); // however long the round took
  return lessonTarget(visit, modules) || ['home', {}];
}

// app.go from the screen `from`: a lesson round that leaves the round screens goes back to its lesson.
export function routeLeave(app, from, screen, params, modules = MODULES) {
  if (!app.lessonRound || !app.lessonRound.back || !inRound(from) || inRound(screen)) return [screen, params];
  return backToLesson(app, modules);
}

// The phone's back button popped the round's entry: leave the round (app.go turns home into the lesson).
export function watchBack(app, root, win = window) {
  win.addEventListener('popstate', () => {
    if (app.lessonRound && app.lessonRound.back && inRound(root.dataset.screen)) app.go('home');
  });
}

// At a fresh start: a round left halfway by a reload opens its lesson again.
export function resumeAtBoot(app, modules = MODULES) {
  dropEntry(); // the entry of before the reload
  const target = resumeTarget(app.state, Date.now(), modules);
  if (!target) return false;
  app.go(...target);
  return true;
}

// The card of a drill part. ready: done already. prompt: null when this app cannot rebuild it.
export function drillCard(app, { drill, ready, onStart, onSaid }) {
  const t = app.t;
  const prompt = drillPrompt(drill, app.content);
  return h('section', { class: 'card drill-part' },
    prompt ? [
      h('h3', { class: 'drill-title' }, ico(DRILL_ICON[drill.id]), ' ', t(`drill_${drill.id}`)),
      h('p', {}, t(`how_${drill.id}`)),
      h('p', { class: 'muted small' }, t('drillSpeechNote')),
    ] : h('p', { class: 'note' }, t('drillGone')),
    ready ? h('p', { class: 'drill-done', role: 'status' }, ico('circle-check'), ' ', t('drillDone')) : null,
    prompt ? h('button', { type: 'button', class: `btn btn-big ${ready ? 'btn-ghost' : 'btn-primary'} drill-start`, onclick: onStart }, ico('mic'), ' ', t(ready ? 'drillAgain' : 'drillStart')) : null,
    ready ? null : h('button', { type: 'button', class: 'btn btn-big btn-ghost drill-said', onclick: onSaid }, t('drillSaid')));
}

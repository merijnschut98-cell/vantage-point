// A lesson part that starts a speaking drill (speak-words-contract, "A part that starts a drill"): which
// prompt it opens, and the record of the way back. The record sits in state.ui (this device only, never
// synced) and is stored data: it is cleaned by shape on every load and read. Pure.
import { DRILLS } from './progress.js';
import { challengePrompt, isRebuildableId } from './share.js';

// drill: { id, promptId, frameKnown? } from a part. The prompt, or null when this app cannot rebuild it.
// frameKnown: the lesson has just taught this frame, so the round shows it at once instead of asking which one fits.
export function drillPrompt(drill, content) {
  if (!drill || !DRILLS.includes(drill.id) || !isRebuildableId(drill.promptId) || !content) return null;
  const prompt = challengePrompt({ drill: drill.id, promptId: drill.promptId }, content);
  return prompt && prompt.drill === 'frame' && drill.frameKnown === true ? { ...prompt, extra: { ...prompt.extra, frameKnown: true } } : prompt;
}

// The i18n key of what the drill asks: without the line about choosing a structure when the lesson has given it.
export const howKey = (prompt) => (prompt.extra && prompt.extra.frameKnown ? 'how_frameKnown' : `how_${prompt.drill}`);

// The drill of a lesson: its first drill part whose prompt can be rebuilt, or null.
export function lessonDrill(lesson, content) {
  for (const p of (lesson && lesson.parts) || []) {
    const prompt = p && p.drill ? drillPrompt(p.drill, content) : null;
    if (prompt) return { partId: p.id, prompt };
  }
  return null;
}

// How long a visit counts: a reload or a killed tab, not a lesson of last week.
export const VISIT_TTL = 6 * 60 * 60 * 1000;
const ID = /^[a-z][a-z0-9]*(\.[a-z0-9_]+){0,3}$/;
const isId = (x) => typeof x === 'string' && x.length <= 80 && ID.test(x);

// { subject, moduleId, lessonId, partId, from?, guesses, done, pending, ts } or null.
// pending: he is away in the round, so the lesson has to open on this part again.
export function cleanVisit(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  if (![v.subject, v.moduleId, v.lessonId, v.partId].every(isId) || !Number.isFinite(v.ts)) return null;
  const guesses = (Array.isArray(v.guesses) ? v.guesses : []).slice(0, 10).map((g) => (typeof g === 'string' ? g.slice(0, 200) : null));
  return { subject: v.subject, moduleId: v.moduleId, lessonId: v.lessonId, partId: v.partId, ...(v.from === 'module' ? { from: 'module' } : {}), guesses, done: v.done === true, pending: v.pending === true, ts: v.ts };
}

const fresh = (state, now) => {
  const v = cleanVisit(state && state.ui && state.ui.drillVisit);
  return v && now - v.ts >= -60000 && now - v.ts <= VISIT_TTL ? v : null;
};
export const visitOf = (state, lessonId, now) => { const v = fresh(state, now); return v && v.lessonId === lessonId ? v : null; };
export const setVisit = (state, visit) => ({ ...state, ui: { ...(state.ui || {}), drillVisit: visit } });
export function clearVisit(state) {
  if (!state.ui || !('drillVisit' in state.ui)) return state;
  const { drillVisit, ...ui } = state.ui;
  return { ...state, ui };
}

// ['lesson', params] of a visit, or null when the module or lesson is not in the index.
export function lessonTarget(visit, modules) {
  const meta = visit && modules.find((m) => m.id === visit.moduleId);
  if (!meta || meta.subject !== visit.subject || !meta.lessons.includes(visit.lessonId)) return null;
  return ['lesson', { subject: meta.subject, moduleId: meta.id, lessonId: visit.lessonId, ...(visit.from ? { from: visit.from } : {}) }];
}

// Where a fresh start has to go after a reload halfway a round, or null.
export function resumeTarget(state, now, modules) {
  const v = fresh(state, now);
  return v && v.pending ? lessonTarget(v, modules) : null;
}

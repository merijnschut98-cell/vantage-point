// Hard cases (design 2026-12-18, rulings of 23 December): a short story of choices with one storyline that
// the choices colour. Pure: no DOM, no storage. Every function takes the case file and a run.
//
// A run, and the whole saved record of a half-finished one, is
//   { s: <seed, 0 to 2^32 - 1>, v: <version of the case>, n: <which play this is, 1 for the first>, p: 'a.ab.d' }
// s fixes the order in which the options are shown, so a reload shows the same order. p holds one segment per
// answered step, in step order: the option id, or for an ask step the picked ids in alphabetical order. The
// step he is at is the number of segments. v must equal the `v` of the case file: a rewritten step can keep its
// letters, and then an old pick would stand for something he never chose. n tells a stale half run on another
// device from a new one (mergeRuns). At most 60 bytes as JSON, so it is cheap to sync (design 9.4: it is
// the `progress` of state.courses[subject].cases[caseId]). Everything else is worked out from the case file.
// A stored record is untrusted: cleanRun() checks its shape without loading a case (for load() and sync),
// readRun() also checks it against the case. Stored strings are only ever compared with option ids.
import { unfinished, moduleOf } from '../content/courses/index.js';

export const POINTS = { best: 3, ok: 2, risky: 1, harm: 0 };
export const STRONG_PCT = 85;
export const DEFENSIBLE_PCT = 65; // random picking scores about 55; Merijn judges the line on his phone
export const MAX_ENDINGS = 2;
export const BAND_LABELS = {
  strong: { nl: 'Zoals een ervaren adviseur', en: 'Like an experienced consultant' },
  defensible: { nl: 'Verdedigbaar', en: 'Defensible' },
  learning: { nl: 'Leerzame run', en: 'A run to learn from' },
};
export const TIER_LABELS = {
  best: { nl: 'Sterk', en: 'Strong' },
  ok: { nl: 'Verdedigbaar', en: 'Defensible' },
  risky: { nl: 'Riskant', en: 'Risky' },
  harm: { nl: 'Schadelijk', en: 'Harmful' },
};

const MAX_SEED = 2 ** 32 - 1;
const MAX_COUNT = 9999;
const PICKS_SHAPE = /^(?:[a-z]{1,5}(?:\.[a-z]{1,5}){0,5})?$/;

// A new run of a case that was finished `plays` times before.
export const startRun = (c, seed, plays = 0) => ({ s: Number.isFinite(seed) ? seed >>> 0 : 0, v: c.v, n: plays + 1, p: '' });

const count = (x) => Number.isInteger(x) && x >= 1 && x <= MAX_COUNT;

export function cleanRun(raw) {
  if (!raw || typeof raw !== 'object' || Object.getPrototypeOf(raw) !== Object.prototype) return null;
  if (!['s', 'v', 'n', 'p'].every((k) => Object.hasOwn(raw, k))) return null;
  const { s, v, n, p } = raw;
  if (!Number.isInteger(s) || s < 0 || s > MAX_SEED || !count(v) || !count(n)) return null;
  if (typeof p !== 'string' || p.length > 40 || !PICKS_SHAPE.test(p)) return null;
  return { s, v, n, p };
}

// The half-finished run to keep when two devices meet. `plays` is the merged number of finished plays. Only the
// run of the next play counts: any other belongs to a play that is finished already, or to a damaged record. Of two,
// the one of the newer case version, then the one further on, then a fixed choice, so either order gives the same.
export function mergeRuns(a, b, plays) {
  const rank = (r) => [r.v, r.p ? r.p.split('.').length : 0, r.s, r.p];
  return [cleanRun(a), cleanRun(b)].filter((r) => r && r.n === plays + 1).sort((x, y) => {
    const [p, q] = [rank(x), rank(y)];
    const i = p.findIndex((v, k) => v !== q[k]);
    return i < 0 ? 0 : p[i] > q[i] ? -1 : 1;
  })[0] || null;
}

// The ids a step takes, in stored order, or null when the pick does not fit the step.
function fit(step, picked) {
  const ids = typeof picked === 'string' ? [picked] : Array.isArray(picked) ? picked : [];
  const need = step.kind === 'ask' ? step.pick : 1;
  if (ids.length !== need || new Set(ids).size !== need) return null;
  return ids.every((id) => step.options.some((o) => o.id === id)) ? [...ids].sort() : null;
}

// The answered steps of a run. A segment that does not fit its step (a damaged record) ends the list there; a run
// of another version of the case has none.
function answered(c, run) {
  const clean = cleanRun(run);
  const out = [];
  const parts = clean && clean.v === c.v && clean.p ? clean.p.split('.') : [];
  for (let i = 0; i < parts.length && i < c.steps.length; i++) {
    const step = c.steps[i];
    const ids = fit(step, parts[i].split(''));
    if (!ids) break;
    out.push({ step, ids, chosen: ids.map((id) => step.options.find((o) => o.id === id)) });
  }
  return out;
}

const pack = ({ s, v, n }, list) => ({ s, v, n, p: list.map((a) => a.ids.join('')).join('.') });

// A stored record checked against its case, or null when it is no record or belongs to another version of the case.
// When cleanRun(raw) is not null and this is, the case has changed: say so and offer to start again.
export function readRun(c, raw) {
  const clean = cleanRun(raw);
  return clean && clean.v === c.v ? pack(clean, answered(c, clean)) : null;
}

export const picksOf = (c, run) => Object.fromEntries(answered(c, run).map((a) => [a.step.id, a.ids]));
export const currentStep = (c, run) => c.steps[answered(c, run).length] || null;
export const isDone = (c, run) => answered(c, run).length === c.steps.length;

// Answers the current step. Anything that does not fit (another step, a second tap, a wrong number of picks, a
// run of another version) returns the run unchanged.
export function choose(c, run, stepId, picked) {
  const clean = readRun(c, run);
  if (!clean) return run;
  const list = answered(c, run);
  const step = c.steps[list.length];
  if (!step || step.id !== stepId) return run;
  const ids = fit(step, picked);
  return ids ? pack(clean, [...list, { ids }]) : run;
}

const flagSet = (list) => new Set(list.flatMap((a) => a.chosen.flatMap((o) => o.sets || [])));
// The index of a step among the answered ones; the whole list when no step is named or it is not answered yet.
const before = (list, stepId) => {
  const i = list.findIndex((a) => a.step.id === stepId);
  return i < 0 ? list : list.slice(0, i);
};

// The flags set by the choices so far; with a step id, only by the steps before it.
export const flagsOf = (c, run, stepId) => [...flagSet(before(answered(c, run), stepId))];

const linesFor = (variants, flags) => Object.entries(variants || {}).filter(([f]) => flags.has(f)).map(([, text]) => text);

function mix(text) {
  let x = 2166136261;
  for (let i = 0; i < text.length; i++) x = Math.imul(x ^ text.charCodeAt(i), 16777619);
  return x >>> 0;
}

// The options of a step in the order shown. Not shuffled() from questionkinds.js: with one-letter ids its hash
// gives the same order for nearly every seed.
export function optionOrder(c, run, stepId) {
  const step = c.steps.find((x) => x.id === stepId);
  if (!step) return [];
  let state = mix(`${cleanRun(run)?.s ?? 0}|${c.id}|${stepId}`);
  const random = () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...step.options];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// The answers of an ask step, each with its question: "Yes, of course." says nothing without it.
const answersOf = (a, flags) => a.chosen.map((o) => ({ text: o.text, answer: [o.answer, ...linesFor(o.if, flags)].join(' ') }));

// What one step card shows, and nothing that tells how good an option is (tier, reason, what follows).
// It is: the current step, or an answered one to look back at (with `picked`). `after` is
// what followed the step before: its `then` line, or for an ask step the questions with their answers. Null for a
// later step.
export function stepView(c, run, stepId) {
  const list = answered(c, run);
  const index = stepId === undefined ? list.length : c.steps.findIndex((x) => x.id === stepId);
  const step = c.steps[index];
  if (!step || index > list.length) return null;
  const prev = list[index - 1];
  const flags = flagSet(list.slice(0, index));
  return {
    step: { id: step.id, kind: step.kind, pick: step.kind === 'ask' ? step.pick : 1, scene: step.scene, said: step.said || [], q: step.q },
    index,
    total: c.steps.length,
    after: !prev ? null : prev.step.kind === 'ask'
      ? { answers: answersOf(prev, flagSet(list.slice(0, index - 1))) }
      : { then: prev.chosen[0].then },
    ifLines: linesFor(step.if, flags),
    options: optionOrder(c, run, step.id).map((o) => ({ id: o.id, text: o.text })),
    picked: list[index] ? list[index].ids : null,
  };
}

// Every fact he asked for (design 2.3), in step order.
export function dossierOf(c, run) {
  const list = answered(c, run);
  return list.flatMap((a, i) => (a.step.kind !== 'ask' ? [] : a.chosen.map((o) => ({
    stepId: a.step.id, optionId: o.id, text: o.text, answer: o.answer, extra: linesFor(o.if, flagSet(list.slice(0, i))),
  }))));
}

// Points and mark of one step. An ask step scores the mean of its picks; its mark is the tier below a mean that
// falls between two, and harm as soon as one pick is harmful.
export function scoreStep(step, ids) {
  const tiers = ids.map((id) => step.options.find((o) => o.id === id).tier);
  const points = tiers.reduce((n, t) => n + POINTS[t], 0) / tiers.length;
  const tier = tiers.includes('harm') ? 'harm' : Object.keys(POINTS).find((t) => POINTS[t] === Math.floor(points));
  return { points, tier };
}

// The band of a score. The 1e-9 keeps a mean of thirds (pick 3) from falling just under a line.
export function bandOf(points, max, harmed) {
  const reaches = (pct) => points * 100 >= pct * max - 1e-9;
  return !harmed && reaches(STRONG_PCT) ? 'strong' : reaches(DEFENSIBLE_PCT) ? 'defensible' : 'learning';
}

// The result of a finished run, or null. A run with a harmful pick is never strong, whatever the score.
export function scoreCase(c, run) {
  const list = answered(c, run);
  if (list.length !== c.steps.length) return null;
  const marks = list.map((a) => ({ stepId: a.step.id, ...scoreStep(a.step, a.ids) }));
  const points = marks.reduce((n, m) => n + m.points, 0);
  const max = POINTS.best * c.steps.length;
  const harmed = list.some((a) => a.chosen.some((o) => o.tier === 'harm'));
  return { points, max, percent: Math.floor((points * 100) / max + 1e-9), band: bandOf(points, max, harmed), harmed, marks };
}

// The ending of a finished run, or null. The case file lists the variants harmful first; the first two whose
// flag is set are told, the earlier one in time first (`month`, counted from the story); the others are `hidden`,
// each with the step whose choice caused it (for the review).
export function endingOf(c, run) {
  const list = answered(c, run);
  if (list.length !== c.steps.length) return null;
  const flags = flagSet(list);
  const all = c.ending.variants.filter((v) => flags.has(v.flag)).map((v) => ({ flag: v.flag, month: v.month, text: v.text }));
  const plain = ({ flag, text }) => ({ flag, text });
  const shown = all.slice(0, MAX_ENDINGS).sort((a, b) => a.month - b.month).map(plain);
  const hidden = all.slice(MAX_ENDINGS).map((v) => ({ ...plain(v), stepId: list.find((a) => flagSet([a]).has(v.flag)).step.id }));
  const last = list[list.length - 1];
  const ask = last.step.kind === 'ask';
  return {
    shown,
    hidden,
    texts: shown.length ? shown.map((v) => v.text) : [c.ending.default],
    lastThen: ask ? null : last.chosen[0].then,
    lastAnswers: ask ? answersOf(last, flagSet(list.slice(0, -1))) : [],
  };
}

// Everything the review at the end shows, or null before the end. Tiers and reasons appear only here.
export function reviewOf(c, run) {
  const list = answered(c, run);
  const result = scoreCase(c, run);
  if (!result) return null;
  const ending = endingOf(c, run);
  return {
    result,
    ending,
    steps: list.map((a, i) => ({
      stepId: a.step.id,
      kind: a.step.kind,
      q: a.step.q,
      mark: result.marks[i].tier,
      debrief: c.debrief.steps[a.step.id],
      options: optionOrder(c, run, a.step.id).map((o) => ({
        id: o.id, text: o.text, tier: o.tier, why: o.why, picked: a.ids.includes(o.id),
        ...(a.step.kind === 'ask' ? { answer: o.answer } : { then: o.then }),
      })),
      hiddenEndings: ending.hidden.filter((v) => v.stepId === a.step.id).map((v) => v.text),
    })),
    split: c.debrief.split,
    unknowable: c.debrief.unknowable,
    people: c.cast.map((p) => ({ id: p.id, name: p.name, text: c.debrief.people[p.id] })),
    work: c.debrief.work,
    takeaways: c.debrief.takeaways,
  };
}

// The takeaways with their lesson links. `open` false: show "comes later" with the module's name, not a link.
export const takeawayLinks = (c, isOpened) => c.debrief.takeaways.map((t) => ({
  text: t.text,
  links: t.lessons.map((lesson) => ({ lesson, module: moduleOf(lesson), open: !!isOpened(lesson) })),
}));

// Open once the anchor module is finished: all four levels of every topic (D4). `meta` is the entry in CASES,
// `module` the MODULES entry of meta.anchor.
export function caseOpen(state, meta, module) {
  if (!module || module.id !== meta.anchor || !module.lessons.length || unfinished(module)) return false;
  const lessons = state?.courses?.[meta.subject]?.lessons || {};
  return module.lessons.every((id) => !!lessons[id]?.passed);
}

// XP for a finished run: the first play only, with a bonus for a strong one (D6).
export const caseXp = (result, firstPlay) => (result && firstPlay ? 30 + (result.band === 'strong' ? 10 : 0) : 0);

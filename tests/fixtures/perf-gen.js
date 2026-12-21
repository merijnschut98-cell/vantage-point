// Seeded generators for the perf id move tests: the state from before the move, variants of it, and new-id work.
import fs from 'node:fs';
import { lessonAlias } from '../../src/content/courses/aliases.js';
import { wavesAt, modulesAt } from './perf-waves-synthetic.js';

const deepFreeze = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
export const BEFORE = deepFreeze(JSON.parse(fs.readFileSync(new URL('./perf-before.json', import.meta.url), 'utf8')));
export const SEEDS = [1, 2, 3, 5, 8, 13, 21, 34];

export const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function addDays(day, n) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const copy = (o) => JSON.parse(JSON.stringify(o));

// A deep copy of the before state, shaken by the seed: a quarter of the old boxes gone, a quarter with another
// box and due, a fifth of the pm.perform lesson records gone. No record gets a ts that another one has.
export function variant(seed) {
  const rng = mulberry32(seed);
  const s = copy(BEFORE.state);
  for (const key of Object.keys(s.courseReviews).sort()) {
    if (!key.includes('|pm.perform.')) continue;
    const r = rng();
    if (r < 0.25) delete s.courseReviews[key];
    else if (r < 0.5) {
      const box = 1 + Math.floor(rng() * 6);
      s.courseReviews[key] = { ...s.courseReviews[key], box, due: addDays(BEFORE.today, Math.floor(rng() * 31)) };
    }
  }
  for (const id of Object.keys(s.courses.pm.lessons).sort()) if (id.startsWith('pm.perform.') && rng() < 0.2) delete s.courses.pm.lessons[id];
  return s;
}

// Work done on new ids: for a third of the targets of wavesAt(k), a passed lesson and boxes on its slots. No ledger.
export function withNewWork(state, seed, k) {
  const rng = mulberry32(seed);
  const s = copy(state);
  const mods = modulesAt(k);
  const perf = s.courses.perf || { lessons: {}, sessions: [], plans: [], prepped: [], medals: {}, checks: {}, tests: {}, seenIntros: [], seenLevels: [] };
  s.courses = { ...s.courses, perf };
  for (const n of Object.values(lessonAlias(wavesAt(k)))) {
    if (rng() >= 1 / 3) continue;
    const ts = BEFORE.now - Math.floor(rng() * 5) * 86400000;
    perf.lessons[n] = { read: ts, passed: ts };
    const count = (mods.find((m) => m.lessons.includes(n)) || { questions: {} }).questions[n] || 4;
    for (let i = 0; i < count; i++) {
      s.courseReviews[`nl|${n}#r${i}`] = { box: 1 + Math.floor(rng() * 6), due: addDays(BEFORE.today, Math.floor(rng() * 31)), lesson: n, subject: 'perf', lastSure: rng() < 0.5 };
    }
  }
  return s;
}

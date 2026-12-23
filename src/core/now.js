// "Wereld nu" (design 2026-12-18, section 3): which packs and items are offered today, how old they are,
// loading them on demand and recording what he read. No DOM.
//
// Stored: courses.world.lessons['world.now.dYYYYMMDD'] = { parts: { i1: { ts, ok } } } — the shape of a lesson's
// micro lessons, so storage, sync and older apps carry it already. ok is always true: the questions are not
// scored. Never `read` or `passed`: a pack earns no medal or title and counts toward no standing.
import { isDay } from './joins.js';
import { partXp, validPart } from './micro.js';
import { countPart } from './course.js';
import { goalJustReached } from './xp.js';

export const PACK_ID = /^world\.now\.d\d{8}$/;
export const ITEM_ID = /^i[1-9]\d?$/;
export const OLD_AFTER = 7; // days: a weekly pack older than this says there is no newer one

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const days = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5);

// The index entries still offered today, newest first. A pack is offered up to and on the day it expires.
export function livePacks(index, today) {
  return (Array.isArray(index) ? index : [])
    .filter((e) => isObj(e) && PACK_ID.test(e.id) && isDay(e.published) && isDay(e.expires) && e.expires >= today)
    .sort((a, b) => (a.published < b.published ? 1 : -1));
}

const both = (v) => isObj(v) && typeof v.nl === 'string' && typeof v.en === 'string';
const shownItem = (i) => isObj(i) && ITEM_ID.test(i.id) && isDay(i.expires) && typeof i.asOf === 'string' && isDay(i.asOf.slice(0, 10))
  && both(i.title) && both(i.text) && both(i.why) && both(i.care) && both(i.background) && both(i.unknown)
  && Array.isArray(i.sources) && Array.isArray(i.ask) && i.ask.every((q) => isObj(q) && both(q.q) && both(q.why) && Array.isArray(q.options) && q.options.every(both));

export const visibleItems = (pack, today) => ((pack && Array.isArray(pack.items) ? pack.items : []).filter((i) => shownItem(i) && i.expires >= today));

// Days since the pack was published; never below 0 (a phone clock behind).
export const packAge = (pack, today) => Math.max(0, days(pack.published, today) || 0);
export const isOld = (pack, today) => packAge(pack, today) > OLD_AFTER;

const partsOf = (state, packId) => {
  const rec = state && state.courses && state.courses.world && state.courses.world.lessons && state.courses.world.lessons[packId];
  return rec && isObj(rec.parts) ? rec.parts : {};
};
export const readItems = (state, packId) => new Set(Object.entries(partsOf(state, packId)).filter(([, p]) => validPart(p)).map(([k]) => k));

// One item read (its questions answered). The first time: recorded, XP as a micro lesson part (15 over the
// pack) and the streak. A second time, or an id that is not of this pack: the same state object.
export function applyNowItem(state, { packId, itemId, itemIds }, today, now) {
  const index = (itemIds || []).indexOf(itemId);
  if (!PACK_ID.test(packId) || !ITEM_ID.test(itemId) || index < 0 || readItems(state, packId).has(itemId)) return { state, xp: 0, goalReached: false };
  const xp = partXp(itemIds.length, index);
  const next = countPart(state, today, xp);
  const world = (next.courses && next.courses.world) || { lessons: {} };
  const out = { ...next, courses: { ...next.courses, world: { ...world, lessons: { ...world.lessons, [packId]: { ...world.lessons[packId], parts: { ...partsOf(next, packId), [itemId]: { ts: now, ok: true } } } } } } };
  return { state: out, xp, goalReached: goalJustReached(state, out, today) };
}

// ---- Loading on demand ----
// A failed import is cached by the module map, so a retry asks for a new address (as loadModule does).
let failures = 0;
const load = (path) => import(`../content/courses/world/now/${path}${failures ? `?retry=${failures}` : ''}`)
  .then((m) => m.default, (err) => { failures += 1; throw err; });
export const loadNowIndex = () => load('index.js');
export const loadNowPack = (id) => (PACK_ID.test(id) ? load(`${id.slice(10)}.js`) : Promise.reject(new Error(`pack id ${id}`)));
export const NOW_SOURCE = { index: loadNowIndex, pack: loadNowPack };

// What the screen shows: { packs: the live index entries, pack: the loaded one or null, failed }.
// The newest (or the one asked for); when it cannot be loaded (offline), the one he last read in, then the others.
export async function openNow(source, state, today, wanted = null) {
  let packs;
  try { packs = livePacks(await source.index(), today); } catch { return { packs: [], pack: null, failed: true }; }
  const lastRead = (e) => Math.max(0, ...Object.values(partsOf(state, e.id)).filter(validPart).map((p) => p.ts));
  const order = [...packs.filter((e) => e.id === wanted), ...packs.slice(0, 1), ...[...packs].sort((a, b) => lastRead(b) - lastRead(a))];
  for (const e of [...new Set(order)]) {
    try { return { packs, pack: await source.pack(e.id), failed: false }; } catch { /* the next one */ }
  }
  return { packs, pack: null, failed: packs.length > 0 };
}

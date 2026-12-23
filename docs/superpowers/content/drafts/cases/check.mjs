// Checks the hard case drafts against section 5.3 of the hard cases design. Not wired into the app.
// Run: node docs/superpowers/content/drafts/cases/check.mjs
// Skipped on purpose: the review questions of 5.3 (dropped, Merijn 23 Dec) and "no bank item equals a
// case step" is covered by the same text comparison as the other direction.
import { readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const COURSES = join(HERE, '../../../../../src/content/courses');
const TIERS = ['best', 'ok', 'risky', 'harm'];
const CARD = 90; // words on one phone card

const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const norm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const load = async (p) => (await import(pathToFileURL(p).href)).default;

// Every question and option text in lessons and banks, and every lesson id.
async function appTexts() {
  const texts = new Set();
  const lessons = new Set();
  const files = (d) => readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
  const walk = (v, key) => {
    if (typeof v === 'string') { if (['q', 'options', 'items', 'pairs'].includes(key)) texts.add(norm(v)); return; }
    if (Array.isArray(v)) { v.forEach((x) => walk(x, key)); return; }
    if (v && typeof v === 'object') {
      if (typeof v.id === 'string' && /^(eng|pm|perf|speak)\.[a-z0-9]+\.[a-z0-9]+$/.test(v.id)) lessons.add(v.id);
      Object.entries(v).forEach(([k, x]) => walk(x, k));
    }
  };
  for (const f of files(COURSES).filter((f) => /\.(nl|en)\.js$/.test(f))) {
    const mod = await import(pathToFileURL(f).href);
    Object.values(mod).forEach((x) => walk(x, ''));
  }
  return { texts, lessons };
}

const shape = (c) => ({
  cast: c.cast.map((p) => p.id),
  steps: c.steps.map((s) => ({
    id: s.id, kind: s.kind, pick: s.pick, if: Object.keys(s.if || {}), said: (s.said || []).map((q) => q.who),
    options: s.options.map((o) => ({ id: o.id, tier: o.tier, sets: o.sets || [], if: Object.keys(o.if || {}) })),
  })),
  ending: c.ending.variants.map((v) => v.flag),
  debrief: { steps: Object.keys(c.debrief.steps), people: Object.keys(c.debrief.people), split: c.debrief.split.length, takeaways: c.debrief.takeaways.map((t) => t.lessons) },
});

// Every text by path, to compare the two languages.
const texts = (v, path = '') => (typeof v === 'string' ? [[path, v]]
  : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => texts(x, `${path}.${v[k]?.id || v[k]?.flag || k}`)) : []);
const SAME = /\.(id|kind|tier|who|flag|name|role|sources|sets|lessons)(\.|$)/;
// Numbers per text; 7:45 and 2,8 and 18.000 read the same in both languages.
const numbers = (t) => (t.match(/\d+(?:[.,:]\d+)*/g) || []).map((n) => n.replace(/[.,:]/g, '')).sort().join(' ');
function compareTexts(nl, en, err) {
  const other = new Map(texts(en));
  for (const [path, t] of texts(nl)) {
    if (SAME.test(path)) continue;
    const u = other.get(path);
    if (u === undefined) { err(`${nl.id}: ${path} is missing in en`); continue; }
    if (!t.trim() || !u.trim()) err(`${nl.id}: ${path} is empty`);
    if (words(t) > 3 && norm(t) === norm(u)) err(`${nl.id}: ${path} is the same in nl and en`);
    if (numbers(t) !== numbers(u)) err(`${nl.id}: ${path} has other numbers in nl (${numbers(t)}) and en (${numbers(u)})`);
  }
  // An option pasted from the other language, or twice, shows as a double text.
  for (const c of [nl, en]) {
    const seen = new Set();
    for (const s of c.steps) for (const o of s.options) { if (seen.has(norm(o.text))) err(`${c.id}: ${s.id}.${o.id} repeats an option`); seen.add(norm(o.text)); }
  }
}

const combos = (list, n) => (n === 0 ? [[]] : list.flatMap((x, i) => combos(list.slice(i + 1), n - 1).map((r) => [x, ...r])));

function checkCase(c, lang, app, err, warn) {
  const at = (m) => `${c.id} ${lang} ${m}`;
  if (c.steps.length < 4 || c.steps.length > 6) err(at(`${c.steps.length} steps (4 to 6)`));
  if (c.review) err(at('has review questions (dropped, D7 = c)'));
  const cast = new Set(c.cast.map((p) => p.id));
  if (cast.size < 3 || cast.size > 5) err(at('cast is not 3 to 5 people'));
  const set = new Set();
  const used = new Set(c.ending.variants.map((v) => v.flag));
  let harmFree = 0;
  let bestFirst = 0;
  let bestLongest = 0;
  let chooseSteps = 0;
  const card = (label, n) => { if (n > CARD) warn(at(`${label}: ${n} words, more than one card`)); };
  card('opening scene', words(c.opening.scene));
  card('known and unknown', words([...c.opening.known, ...c.opening.unknown].join(' ')) + 6);
  card('cast card', words(c.cast.map((p) => `${p.name} ${p.role} ${p.wants}`).join(' ')));
  for (const s of c.steps) {
    const ids = s.options.map((o) => o.id);
    if (new Set(ids).size !== ids.length) err(at(`${s.id}: duplicate option ids`));
    Object.keys(s.if || {}).forEach((f) => used.add(f));
    for (const q of s.said || []) if (!cast.has(q.who)) err(at(`${s.id}: unknown cast id ${q.who}`));
    const scene = [...Object.values(s.if || {}), s.scene, ...(s.said || []).map((q) => q.line)].join(' ');
    if (words(scene) > 120) warn(at(`${s.id}: step text ${words(scene)} words (max 120)`));
    card(`${s.id} scene card`, words(scene));
    card(`${s.id} question card`, words([s.q, ...s.options.map((o) => o.text)].join(' ')));
    for (const o of s.options) {
      const oat = `${s.id}.${o.id}`;
      if (!TIERS.includes(o.tier)) err(at(`${oat}: tier ${o.tier}`));
      const w = words(o.why);
      if (w < 20 || w > CARD) err(at(`${oat}: why has ${w} words (20 to 90)`));
      if (s.kind === 'choose') {
        if (!o.then) err(at(`${oat}: no then`));
        else card(`${oat} then`, words(o.then));
      } else if (!o.answer) err(at(`${oat}: no answer`));
      else card(`${oat} dossier answer`, words([o.answer, ...Object.values(o.if || {})].join(' ')));
      (o.sets || []).forEach((f) => set.add(f));
      Object.keys(o.if || {}).forEach((f) => used.add(f));
      if (/\b(altijd|nooit|alleen maar|always|never)\b/i.test(o.text)) warn(at(`${oat}: absolute word`));
      if (app.texts.has(norm(o.text))) err(at(`${oat}: option equals a lesson or bank text`));
    }
    if (app.texts.has(norm(s.q)) && words(s.q) > 6) err(at(`${s.id}: question equals a lesson or bank question`));
    if (app.texts.has(norm(s.scene))) err(at(`${s.id}: scene equals a lesson or bank question`));
    const n = (t) => s.options.filter((o) => o.tier === t).length;
    if (s.kind === 'choose') {
      chooseSteps += 1;
      if (s.options.length < 3 || s.options.length > 5) err(at(`${s.id}: ${s.options.length} options (3 to 5)`));
      if (!n('best')) err(at(`${s.id}: no best`));
      if (n('best') + n('ok') < 2) err(at(`${s.id}: fewer than two best or ok`));
      if (!n('risky') && !n('harm')) err(at(`${s.id}: no risky or harm`));
      if (!n('harm')) harmFree += 1;
    } else if (s.kind === 'ask') {
      if (s.options.length !== 5 || ![2, 3].includes(s.pick)) err(at(`${s.id}: ask needs 5 options and pick 2 or 3`));
    } else err(at(`${s.id}: unknown kind ${s.kind}`));
    // A flag that ends the story badly needs a choice that deserves it.
    const endings = new Set(c.ending.variants.map((v) => v.flag));
    for (const o of s.options) {
      if (!['best', 'ok'].includes(o.tier)) continue;
      for (const f of o.sets || []) if (endings.has(f)) err(at(`${s.id}.${o.id}: tier ${o.tier} leads to ending ${f}`));
    }
    for (const f of new Set(s.options.flatMap((o) => o.sets || []))) {
      if (s.options.filter((o) => (o.sets || []).includes(f)).length > s.options.length / 2) warn(at(`${s.id}: most options set ${f}, so the choice hardly matters`));
    }
    if (s.options[0].tier === 'best') bestFirst += 1;
    const len = s.options.map((o) => o.text.length);
    const longest = Math.max(...len);
    if (s.options.some((o) => o.tier === 'best' && o.text.length === longest)) bestLongest += 1;
    const ratio = longest / Math.min(...len);
    if (ratio > 1.35) warn(at(`${s.id}: longest option is ${ratio.toFixed(2)} times the shortest`));
  }
  if (!harmFree) err(at('no choose step without a harmful option'));
  if (bestLongest > c.steps.length / 2) warn(at(`best option is the longest in ${bestLongest} of ${c.steps.length} steps`));
  if (bestFirst > c.steps.length / 2) warn(at(`best option stands first in ${bestFirst} of ${c.steps.length} steps`));
  if (!c.debrief.split.length) err(at('debrief names no real split'));
  // Harmful endings first: the app shows at most two.
  const worst = (f) => Math.max(...c.steps.flatMap((s) => s.options).filter((o) => (o.sets || []).includes(f)).map((o) => TIERS.indexOf(o.tier)), 0);
  const order = c.ending.variants.map((v) => worst(v.flag));
  if (order.some((w, i) => i && w > order[i - 1])) err(at('a milder ending variant stands before a harmful one'));
  for (const f of set) if (!used.has(f)) err(at(`flag ${f} is set and never used`));
  for (const f of used) if (!set.has(f)) err(at(`flag ${f} is used and never set`));
  for (const v of c.ending.variants) card(`ending ${v.flag}`, words(v.text));
  card('ending default', words(c.ending.default));
  const stepIds = c.steps.map((s) => s.id).join();
  if (Object.keys(c.debrief.steps).join() !== stepIds) err(at('debrief steps do not match the steps'));
  if (Object.keys(c.debrief.people).join() !== c.cast.map((p) => p.id).join()) err(at('debrief people do not match the cast'));
  for (const k of ['unknowable', 'work']) if (!c.debrief[k]) err(at(`debrief.${k} missing`));
  Object.entries(c.debrief.steps).forEach(([k, t]) => card(`debrief ${k}`, words(t)));
  c.debrief.split.forEach((t, i) => card(`debrief split ${i + 1}`, words(t)));
  card('debrief unknowable', words(c.debrief.unknowable));
  if (c.debrief.takeaways.length < 2 || c.debrief.takeaways.length > 3) err(at('2 or 3 takeaways'));
  for (const t of c.debrief.takeaways) for (const l of t.lessons) if (!app.lessons.has(l)) err(at(`unknown lesson ${l}`));
  if (!c.sources?.length) err(at('no sources'));
}

// Walk every path once: which endings can a player see, and how often.
function paths(c) {
  let runs = [{ flags: new Set() }];
  for (const s of c.steps) {
    const picks = s.kind === 'ask' ? combos(s.options, s.pick) : s.options.map((o) => [o]);
    runs = runs.flatMap((r) => picks.map((p) => ({ flags: new Set([...r.flags, ...p.flatMap((o) => o.sets || [])]) })));
  }
  const shown = {};
  const hidden = {};
  for (const r of runs) {
    const key = c.ending.variants.filter((v) => r.flags.has(v.flag)).slice(0, 2).map((v) => v.flag).join('+') || 'default';
    shown[key] = (shown[key] || 0) + 1;
    c.ending.variants.filter((v) => r.flags.has(v.flag)).slice(2).forEach((v) => { hidden[v.flag] = (hidden[v.flag] || 0) + 1; });
  }
  return { total: runs.length, shown, hidden };
}

const app = await appTexts();
const errors = [];
const warnings = [];
const ids = readdirSync(HERE).filter((f) => statSync(join(HERE, f)).isDirectory());
for (const id of ids) {
  const both = {};
  for (const lang of ['nl', 'en']) {
    both[lang] = await load(join(HERE, id, `${id}.${lang}.js`));
    if (both[lang].id !== id) errors.push(`${id} ${lang}: id is ${both[lang].id}`);
    checkCase(both[lang], lang, app, (m) => errors.push(m), (m) => warnings.push(m));
  }
  if (JSON.stringify(shape(both.nl)) !== JSON.stringify(shape(both.en))) errors.push(`${id}: nl and en differ in ids, tiers, flags or structure`);
  compareTexts(both.nl, both.en, (m) => errors.push(m));
  const p = paths(both.nl);
  console.log(`${id}: ${both.nl.steps.length} steps, ${p.total} paths`);
  console.log('  endings:', Object.entries(p.shown).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
  console.log('  hidden by the two-ending cap (percent of paths):', Object.entries(p.hidden).map(([k, v]) => `${k} ${Math.round((100 * v) / p.total)}`).join(', ') || 'none');
}
console.log(`compared with ${app.texts.size} lesson and bank texts, ${app.lessons.size} lesson ids`);
warnings.forEach((w) => console.log('warning:', w));
errors.forEach((e) => console.log('ERROR:', e));
console.log(`${ids.length} cases, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);

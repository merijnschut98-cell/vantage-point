// Checks for the hard cases in src/content/cases (design 2026-12-18, 5.3, and the review of the two pilots).
// validate.js calls caseProblems(). Every message names the case, and the step and option where there is one.
// caseProblems reads the files with node:fs; the app never loads this file.
const TIERS = ['best', 'ok', 'risky', 'harm'];
const UNSAFE = ['__proto__', 'constructor', 'prototype'];
const CARD = 90; // words on one phone card

const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const norm = (s) => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const arr = (v) => (Array.isArray(v) ? v : []);
const keys = (v) => Object.keys(v || {});
const strings = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);

// One case file in one language. app: { texts: Set of normalised lesson and bank texts, lessons: Set of ids }.
export function checkCase(c, lang, app, errs, warns) {
  const err = (m) => errs.push(`${c.id} ${lang} ${m}`);
  const warn = (m) => warns.push(`${c.id} ${lang} ${m}`);
  const card = (label, n) => { if (n > CARD) warn(`${label}: ${n} words, more than one card`); };
  const opening = c.opening || {};
  const cast = arr(c.cast);
  const steps = arr(c.steps);
  const variants = arr(c.ending?.variants);
  const debrief = c.debrief || {};

  if (!str(c.title)) err('has no title');
  if (!str(opening.scene) || !arr(opening.known).length || !arr(opening.unknown).length) err('opening needs a scene, what is known and what is not');
  if (steps.length < 4 || steps.length > 6) err(`has ${steps.length} steps (4 to 6)`);
  if (c.review) err('has review questions (dropped: nothing from a case comes back)');
  if (strings(c).some((t) => /[<>]/.test(t))) err('has a < or > in a text');
  const castIds = new Set(cast.map((p) => p.id));
  if (castIds.size < 3 || castIds.size > 5 || castIds.size !== cast.length) err('cast is not 3 to 5 people');
  card('opening scene', words(opening.scene));
  card('known and unknown', words([...arr(opening.known), ...arr(opening.unknown)].join(' ')) + 6);
  card('cast card', words(cast.map((p) => `${p.name} ${p.role} ${p.wants}`).join(' ')));

  const endingFlags = new Set(variants.map((v) => v.flag));
  const set = new Set();
  const used = new Set(endingFlags);
  const stepIds = new Set();
  let harmFree = 0;
  let bestFirst = 0;
  let bestLongest = 0;
  // A line that depends on a flag needs a step before it that can set the flag.
  const lines = (at, variantsByFlag) => keys(variantsByFlag).forEach((f) => {
    used.add(f);
    if (!set.has(f)) err(`${at}: line for flag ${f}, which no earlier step sets`);
  });

  for (const s of steps) {
    const options = arr(s.options);
    if (stepIds.has(s.id)) err(`${s.id}: duplicate step id`);
    stepIds.add(s.id);
    if (!str(s.scene) || !str(s.q)) err(`${s.id}: no scene or question`);
    if (new Set(options.map((o) => o.id)).size !== options.length) err(`${s.id}: duplicate option ids`);
    lines(s.id, s.if);
    for (const q of arr(s.said)) if (!castIds.has(q.who)) err(`${s.id}: unknown cast id ${q.who}`);
    const scene = [...Object.values(s.if || {}), s.scene, ...arr(s.said).map((q) => q.line)].join(' ');
    if (words(scene) > 120) warn(`${s.id}: step text ${words(scene)} words (max 120)`);
    card(`${s.id} scene card`, words(scene));
    card(`${s.id} question card`, words([s.q, ...options.map((o) => o.text)].join(' ')));
    for (const o of options) {
      const at = `${s.id}.${o.id}`;
      // The saved record keeps one letter per pick.
      if (!/^[a-z]$/.test(o.id)) err(`${s.id}: option id ${o.id} is not one letter`);
      if (!TIERS.includes(o.tier)) err(`${at}: tier ${o.tier}`);
      if (!str(o.text)) err(`${at}: no text`);
      const w = words(o.why);
      if (w < 20 || w > CARD) err(`${at}: why has ${w} words (20 to 90)`);
      if (s.kind === 'ask') {
        if (!str(o.answer)) err(`${at}: no answer`);
        card(`${at} answer`, words([o.answer, ...Object.values(o.if || {})].join(' ')));
      } else {
        if (!str(o.then)) err(`${at}: no then`);
        card(`${at} then`, words(o.then));
      }
      lines(at, o.if);
      if (/\b(altijd|nooit|alleen maar|always|never)\b/i.test(o.text)) warn(`${at}: absolute word`);
      if (app.texts.has(norm(o.text))) err(`${at}: option equals a lesson or bank text`);
    }
    for (const o of options) for (const f of arr(o.sets)) {
      if (!/^[a-z]{1,20}$/.test(f) || UNSAFE.includes(f)) err(`${s.id}.${o.id}: flag name ${f}`);
      set.add(f);
      // A choice that leads to a bad ending has to deserve it.
      if (['best', 'ok'].includes(o.tier) && endingFlags.has(f)) err(`${s.id}.${o.id}: tier ${o.tier} leads to ending ${f}`);
    }
    for (const f of new Set(options.flatMap((o) => arr(o.sets)))) {
      if (options.filter((o) => arr(o.sets).includes(f)).length > options.length / 2) warn(`${s.id}: most options set ${f}, so the choice hardly matters`);
    }
    if (app.texts.has(norm(s.q)) && words(s.q) > 6) err(`${s.id}: question equals a lesson or bank question`);
    if (app.texts.has(norm(s.scene))) err(`${s.id}: scene equals a lesson or bank question`);

    const n = (t) => options.filter((o) => o.tier === t).length;
    if (s.kind === 'choose') {
      if (options.length < 3 || options.length > 5) err(`${s.id}: ${options.length} options (3 to 5)`);
      if (!n('best')) err(`${s.id}: no best`);
      if (n('best') + n('ok') < 2) err(`${s.id}: fewer than two best or ok`);
      if (!n('risky') && !n('harm')) err(`${s.id}: no risky or harm`);
      if (!n('harm')) harmFree += 1;
    } else if (s.kind === 'ask') {
      if (options.length !== 5 || ![2, 3].includes(s.pick)) err(`${s.id}: ask needs 5 options and pick 2 or 3`);
    } else err(`${s.id}: unknown kind ${s.kind}`);
    if (options[0]?.tier === 'best') bestFirst += 1;
    const len = options.map((o) => String(o.text).length);
    const longest = Math.max(...len);
    if (options.some((o) => o.tier === 'best' && String(o.text).length === longest)) bestLongest += 1;
    if (longest / Math.min(...len) > 1.35) warn(`${s.id}: longest option is ${(longest / Math.min(...len)).toFixed(2)} times the shortest`);
  }

  if (!harmFree) err('has no choose step without a harmful option');
  if (bestLongest > steps.length / 2) warn(`best option is the longest in ${bestLongest} of ${steps.length} steps`);
  if (bestFirst > steps.length / 2) warn(`best option stands first in ${bestFirst} of ${steps.length} steps`);

  // The app tells the first two endings whose flag is set, so the harmful ones stand first.
  const worst = (f) => Math.max(0, ...steps.flatMap((s) => arr(s.options)).filter((o) => arr(o.sets).includes(f)).map((o) => TIERS.indexOf(o.tier)));
  const order = variants.map((v) => worst(v.flag));
  if (order.some((w, i) => i && w > order[i - 1])) err('has a milder ending variant before a harmful one');
  variants.forEach((v, i) => {
    if (variants.findIndex((x) => x.flag === v.flag) !== i) err(`has two endings for flag ${v.flag}`);
    if (!str(v.text)) err(`ending ${v.flag}: no text`);
    card(`ending ${v.flag}`, words(v.text));
  });
  if (!str(c.ending?.default)) err('has no default ending');
  card('ending default', words(c.ending?.default));
  for (const f of set) if (!used.has(f)) err(`flag ${f} is set and never used`);
  for (const f of used) if (!set.has(f)) err(`flag ${f} is used and never set`);

  if (keys(debrief.steps).join() !== steps.map((s) => s.id).join()) err('debrief steps do not match the steps');
  if (keys(debrief.people).join() !== cast.map((p) => p.id).join()) err('debrief people do not match the cast');
  for (const k of ['unknowable', 'work']) if (!str(debrief[k])) err(`debrief.${k} is missing`);
  if (!arr(debrief.split).length) err('debrief names no real split');
  Object.entries(debrief.steps || {}).forEach(([k, t]) => card(`debrief ${k}`, words(t)));
  arr(debrief.split).forEach((t, i) => card(`debrief split ${i + 1}`, words(t)));
  card('debrief unknowable', words(debrief.unknowable));
  const takeaways = arr(debrief.takeaways);
  if (takeaways.length < 2 || takeaways.length > 3) err('needs 2 or 3 takeaways');
  for (const t of takeaways) for (const l of arr(t.lessons)) if (!app.lessons.has(l)) err(`takeaway: unknown lesson ${l}`);
  if (!arr(c.sources).length) err('has no sources');
}

const shape = (c) => ({
  cast: arr(c.cast).map((p) => p.id),
  steps: arr(c.steps).map((s) => ({
    id: s.id, kind: s.kind, pick: s.pick, if: keys(s.if), said: arr(s.said).map((q) => q.who),
    options: arr(s.options).map((o) => ({ id: o.id, tier: o.tier, sets: arr(o.sets), if: keys(o.if) })),
  })),
  ending: arr(c.ending?.variants).map((v) => v.flag),
  debrief: { steps: keys(c.debrief?.steps), people: keys(c.debrief?.people), split: arr(c.debrief?.split).length, takeaways: arr(c.debrief?.takeaways).map((t) => t.lessons) },
});

// Every text by its path, to compare the two languages.
const texts = (v, path = '') => (typeof v === 'string' ? [[path, v]]
  : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => texts(x, `${path}.${v[k]?.id || v[k]?.flag || k}`)) : []);
const SAME = /\.(id|kind|tier|who|flag|name|role|sources|sets|lessons)(\.|$)/;
// 7:45, 2,8 and 18.000 read the same in both languages.
const numbers = (t) => (t.match(/\d+(?:[.,:]\d+)*/g) || []).map((n) => n.replace(/[.,:]/g, '')).sort().join(' ');

export function checkCaseParity(nl, en, errs) {
  const err = (m) => errs.push(`${nl.id}: ${m}`);
  if (JSON.stringify(shape(nl)) !== JSON.stringify(shape(en))) err('nl and en differ in ids, tiers, flags or structure');
  const other = new Map(texts(en));
  for (const [path, t] of texts(nl)) {
    if (SAME.test(path)) continue;
    const u = other.get(path);
    if (u === undefined) { err(`${path} is missing in en`); continue; }
    if (!t.trim() || !u.trim()) err(`${path} is empty`);
    if (words(t) > 3 && norm(t) === norm(u)) err(`${path} is the same in nl and en`);
    if (numbers(t) !== numbers(u)) err(`${path} has other numbers in nl (${numbers(t)}) and en (${numbers(u)})`);
  }
  // An option pasted from another one shows as a double text.
  for (const c of [nl, en]) {
    const seen = new Set();
    for (const s of arr(c.steps)) for (const o of arr(s.options)) {
      if (seen.has(norm(o.text))) err(`${s.id}.${o.id} repeats an option`);
      seen.add(norm(o.text));
    }
  }
}

// The entries of CASES. titles: { <id>: { nl, en } } as the case files have them.
export function checkCaseList(list, titles, errs, modules, fields) {
  const seen = new Set();
  for (const c of list) {
    const err = (m) => errs.push(`${c.id}: ${m}`);
    if (seen.has(c.id)) err('listed twice');
    seen.add(c.id);
    if (!new RegExp(`^${c.subject}\\.case\\.[a-z0-9]+$`).test(c.id)) err(`id does not fit subject ${c.subject}`);
    if (modules && !modules.some((m) => m.id === c.anchor)) err(`unknown anchor module ${c.anchor}`);
    if (fields && !fields.some((f) => f.id === c.field && f.subject === c.subject)) err(`unknown field ${c.field}`);
    for (const lang of ['nl', 'en']) if (c.title?.[lang] !== titles[c.id]?.[lang]) err(`${lang} title differs from the case file`);
  }
}

// Every question and option text in lessons and banks, and every lesson id.
async function appTexts(fs, dir) {
  const texts = new Set();
  const walk = (v, key) => {
    if (typeof v === 'string') { if (['q', 'options', 'items', 'pairs'].includes(key)) texts.add(norm(v)); return; }
    if (Array.isArray(v)) { v.forEach((x) => walk(x, key)); return; }
    if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, k));
  };
  for (const f of fs.readdirSync(dir, { recursive: true }).filter((x) => /\.(nl|en)\.js$/.test(x))) {
    Object.values(await import(new URL(f.replaceAll('\\', '/'), dir).href)).forEach((x) => walk(x, ''));
  }
  return texts;
}

export async function caseProblems() {
  const fs = await import('node:fs');
  const { MODULES, FIELDS } = await import('./index.js');
  const { CASES, loadCase } = await import('../cases/index.js');
  const errors = [];
  const warnings = [];
  const app = { texts: await appTexts(fs, new URL('./', import.meta.url)), lessons: new Set(MODULES.flatMap((m) => m.lessons)) };
  const titles = {};
  for (const meta of CASES) {
    const both = {};
    for (const lang of ['nl', 'en']) {
      try { both[lang] = await loadCase(meta.id, lang); } catch (e) { errors.push(`${meta.id} ${lang}: does not load (${e.message})`); continue; }
      if (both[lang].id !== meta.id) errors.push(`${meta.id} ${lang}: the file has id ${both[lang].id}`);
      checkCase(both[lang], lang, app, errors, warnings);
    }
    titles[meta.id] = { nl: both.nl?.title, en: both.en?.title };
    if (both.nl && both.en) checkCaseParity(both.nl, both.en, errors);
  }
  checkCaseList(CASES, titles, errors, MODULES, FIELDS);
  for (const f of fs.readdirSync(new URL('../cases/', import.meta.url))) {
    if (f !== 'index.js' && !CASES.some((c) => f === `${c.id}.nl.js` || f === `${c.id}.en.js`)) errors.push(`${f}: in src/content/cases but not in CASES`);
  }
  return { errors, warnings };
}

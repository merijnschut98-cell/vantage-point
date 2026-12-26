// The checks of the model cards (design 2026-12-23, section 4): the cards of a module (models/<moduleId>.js) and the
// lessons that show them. Node only: validate.js loads it when it runs as a program.
import { flatLesson } from '../../core/micro.js';
import { drawing, SHAPE_NAMES, MAX_HEIGHT } from '../../ui/modelshapes.js';
import { lessonText } from './validate.js';

export const LIMITS = { labels: 10, partsMin: 3, partsMax: 5, part: 18, work: 35, alt: 30 };
const LANGS = ['nl', 'en'];
const full = (s) => typeof s === 'string' && s.trim() !== '';
const both = (l) => !!l && LANGS.every((k) => full(l[k]));
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
// Every { nl, en } pair in a piece of data.
const pairs = (o) => (!o || typeof o !== 'object' ? [] : 'nl' in o || 'en' in o ? [o] : Object.values(o).flatMap(pairs));
// The lists a shape draws at fixed places: any other length leaves a hole or draws one part over another.
const EXACT = { loop: ['steps', 4, 5], quad: ['cells', 4], fishbone: ['bones', 6], columns: ['columns', 5], blocks: ['points', 3], stopbars: ['bars', 4], tiles: ['tiles', 8], fork: ['pair', 2], scatter: ['panels', 2] };
const nodesOf = (nodes) => nodes.flatMap((n) => [n, ...nodesOf(n.kids || [])]);

// Where a text lands, on the same estimated width as the wrapping in modelshapes.js. The browser check (e2e/look.mjs)
// measures the real letters; this one tells the writer at once.
function boxOf({ attrs: a, text }) {
  const font = /\bmc-big\b/.test(a.class) ? 22 : /\bmc-s\b/.test(a.class) ? 13 : 14;
  const w = text.length * font * 0.54;
  const left = a.x - (a['text-anchor'] === 'middle' ? w / 2 : a['text-anchor'] === 'end' ? w : 0);
  const top = a.y - font * (a['dominant-baseline'] === 'central' ? 0.5 : 0.8);
  return { text, left, right: left + w, top, bottom: top + font };
}
const misplaced = (texts, height) => {
  const at = texts.map(boxOf);
  return at.flatMap((a, i) => [
    ...(a.left < -1 || a.right > 301 || a.top < -1 || a.bottom > height + 1 ? [`"${a.text}" does not fit in the drawing`] : []),
    ...at.slice(i + 1).filter((b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 3).map((b) => `"${a.text}" stands over "${b.text}"`),
  ]);
};

// One card on its own.
export function checkModelData(m, at, errs) {
  if (!m || !SHAPE_NAMES.includes(m.shape)) { errs.push(`${at}: shape must be one of ${SHAPE_NAMES.join(', ')}`); return; }
  const parts = Array.isArray(m.parts) ? m.parts : [];
  const holes = Object.entries({ name: m.name, alt: m.alt, work: m.work }).filter(([, l]) => !both(l)).map(([k]) => k);
  if (m.by !== undefined && !both(m.by)) holes.push('by');
  parts.forEach((p, i) => { if (!Array.isArray(p) || p.length !== 2 || !p.every(both)) holes.push(`part ${i}`); });
  const labels = pairs(m.draw);
  labels.forEach((l) => { if (!both(l)) holes.push(`label ${JSON.stringify(l)}`); });
  if (holes.length) { errs.push(`${at}: needs both languages: ${holes.join(', ')}`); return; }
  if (!m.by && m.own !== true) errs.push(`${at}: no maker (by) and not our own (own: true)`);
  if (m.by && m.own !== true && !/^https:\/\/\S+$/.test(m.source || '')) errs.push(`${at}: a maker without a source`);
  const [list, ...n] = EXACT[m.shape] || [];
  if (list && !n.includes(((m.draw || {})[list] || []).length)) { errs.push(`${at}: the data does not fit shape ${m.shape} (${list}: exactly ${n.join(' or ')})`); return; }
  if (labels.length > LIMITS.labels) errs.push(`${at}: ${labels.length} labels (max ${LIMITS.labels})`);
  if (parts.length < LIMITS.partsMin || parts.length > LIMITS.partsMax) errs.push(`${at}: ${parts.length} parts on the back (${LIMITS.partsMin} to ${LIMITS.partsMax})`);
  for (const lang of LANGS) {
    const max = (what, l, n) => { if (words(l[lang]) > n) errs.push(`${at}: ${lang} ${what} has ${words(l[lang])} words (max ${n})`); };
    parts.forEach(([term, means]) => max(`part "${term[lang]}"`, means, LIMITS.part));
    max('example', m.work, LIMITS.work);
    max('alt', m.alt, LIMITS.alt);
    // Does the data fit the shape? Drawing it tells: it fails, leaves a number out, or leaves a label out.
    let drawn;
    try { drawn = drawing(m, lang); } catch (e) { errs.push(`${at}: the data does not fit shape ${m.shape} (${e.message})`); return; }
    const nodes = nodesOf(drawn[0]);
    if (nodes.some((n) => Object.values(n.attrs).some((v) => /NaN|undefined|Infinity/.test(v)) || /NaN|undefined/.test(n.text || '')) || !(drawn[1] <= MAX_HEIGHT)) errs.push(`${at}: the data does not fit shape ${m.shape}`);
    errs.push(...misplaced(nodes.filter((x) => x.text), drawn[1]).map((e) => `${at}: ${lang} ${e}`));
    const shown = nodes.map((n) => n.text).filter(Boolean).join(' ');
    for (const l of labels) if (!shown.includes(l[lang])) errs.push(`${at}: ${lang} label "${l[lang]}" is not drawn by shape ${m.shape}`);
  }
}

// The cards of one module against its lessons. known: the ids of every card in the app (for seeModel).
export function checkModuleModels(en, nl, models, moduleId, known = new Set(Object.keys(models || {}))) {
  const errs = [];
  const files = { en: ((en && en.lessons) || []).map(flatLesson), nl: ((nl && nl.lessons) || []).map(flatLesson) };
  const placed = { en: [], nl: [] };
  const owners = {};
  for (const lang of LANGS) for (const l of files[lang]) {
    if (!l) continue;
    if (l.model || l.seeModel) errs.push(`${lang} ${l.id}: a model belongs on a micro lesson`);
    for (const p of l.parts || []) {
      const at = `${lang} ${l.id}/${p.id}`;
      if (p.seeModel) {
        placed[lang].push(`${l.id}/${p.id} sees ${JSON.stringify(p.seeModel)}`);
        if (!Array.isArray(p.seeModel)) errs.push(`${at}: seeModel is a list of card ids`);
        else for (const id of p.seeModel) if (!known.has(id)) errs.push(`${at}: seeModel ${id} does not exist`);
      }
      if (!('model' in p)) continue;
      const { id, after } = p.model || {};
      placed[lang].push(`${l.id}/${p.id} ${id} ${after}`);
      if (!(after === 'example' ? p.example : Number.isInteger(after) && after >= 0 && after < (p.teach || []).length)) errs.push(`${at}: model.after must be one of its teach blocks or 'example'`);
      const m = models && models[id];
      if (!m) { errs.push(`${at}: model ${id} is not in models/${moduleId}.js`); continue; }
      if (lang === 'nl') owners[id] = (owners[id] || 0) + 1;
      const back = pairs(m.parts).concat(m.work || []).map((x) => x[lang]).join('\n');
      const text = `${lessonText(l)}\n${back}`.toLowerCase();
      for (const label of pairs(m.draw)) if (full(label[lang]) && !text.includes(label[lang].toLowerCase())) errs.push(`${at}: label "${label[lang]}" occurs neither in the lesson nor on the back`);
    }
  }
  if (placed.en.sort().join('\n') !== placed.nl.sort().join('\n')) errs.push(`models differ between en and nl: ${[...placed.en.filter((x) => !placed.nl.includes(x)), ...placed.nl.filter((x) => !placed.en.includes(x))].join('; ')}`);
  for (const [id, m] of Object.entries(models || {})) {
    if (!id.startsWith(`${moduleId}.`)) errs.push(`model ${id}: an id starts with "${moduleId}."`);
    if (!owners[id]) errs.push(`model ${id}: no lesson shows it`);
    if (owners[id] > 1) errs.push(`model ${id}: ${owners[id]} micro lessons own it (a second one points to it with seeModel)`);
    checkModelData(m, `model ${id}`, errs);
  }
  return errs;
}

// All card files: { moduleId: cards }. A file that belongs to no open module is reported by the caller.
export async function allModels(fs) {
  const dir = new URL('./models/', import.meta.url);
  const out = {};
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) out[f.slice(0, -3)] = (await import(new URL(f, dir).href)).default;
  return out;
}

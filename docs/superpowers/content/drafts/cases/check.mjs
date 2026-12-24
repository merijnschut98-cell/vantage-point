// Runs the app's own case checks over the drafts in this folder, without putting them in the app.
// node docs/superpowers/content/drafts/cases/check.mjs [ids]. Nothing in src changes.
import fs from 'node:fs';
import { checkCase, checkCaseParity, checkVersion, checkCaseList } from '../../../../../src/content/courses/validatecases.js';
import { MODULES, FIELDS } from '../../../../../src/content/courses/index.js';
import { scoreCase } from '../../../../../src/core/cases.js';

const here = new URL('./', import.meta.url);
const courses = new URL('../../../../../src/content/courses/', import.meta.url);
const norm = (s) => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const texts = new Set();
const walk = (v, k) => {
  if (typeof v === 'string') { if (['q', 'options', 'items', 'pairs'].includes(k)) texts.add(norm(v)); return; }
  if (Array.isArray(v)) v.forEach((x) => walk(x, k));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([j, x]) => walk(x, j));
};
for (const f of fs.readdirSync(courses, { recursive: true }).filter((x) => /\.(nl|en)\.js$/.test(x))) {
  Object.values(await import(new URL(f, courses).href)).forEach((x) => walk(x, ''));
}
const app = { texts, lessons: new Set(MODULES.flatMap((m) => m.lessons)) };

// Field and anchor as they would go into CASES.
export const DRAFTS = [
  { id: 'eng.case.ovenlager', subject: 'eng', field: 'eng.field.run', anchor: 'eng.maintenance', minutes: 11 },
  { id: 'eng.case.proefje', subject: 'eng', field: 'eng.field.better', anchor: 'eng.improve', minutes: 11 },
  { id: 'eng.case.lasstroom', subject: 'eng', field: 'eng.field.making', anchor: 'eng.joining', minutes: 11 },
  { id: 'eng.case.aansluiting', subject: 'eng', field: 'eng.field.energy', anchor: 'eng.gridops', minutes: 11 },
  { id: 'eng.case.modem', subject: 'eng', field: 'eng.field.digital', anchor: 'eng.ot', minutes: 11 },
  { id: 'pm.case.wiezei', subject: 'pm', field: 'pm.field.portfolio', anchor: 'pm.consult', minutes: 11 },
  { id: 'pm.case.aanvoerder', subject: 'pm', field: 'pm.field.people', anchor: 'pm.lead', minutes: 11 },
  { id: 'pm.case.golive', subject: 'pm', field: 'pm.field.it', anchor: 'pm.itproject', minutes: 11 },
  { id: 'pm.case.overdracht', subject: 'pm', field: 'pm.field.lifecycle', anchor: 'pm.land', minutes: 11 },
];

let bad = 0;
const wanted = process.argv.slice(2);
for (const meta of DRAFTS.filter((d) => (wanted.length ? wanted.includes(d.id) : fs.existsSync(new URL(d.id, here))))) {
  const errs = [];
  const warns = [];
  const c = {};
  for (const lang of ['nl', 'en']) {
    c[lang] = (await import(new URL(`${meta.id}/${meta.id}.${lang}.js`, here).href)).default;
    checkCase(c[lang], lang, app, errs, warns);
  }
  checkCaseParity(c.nl, c.en, errs);
  const lock = [];
  checkVersion(c.nl, {}, lock);
  checkCaseList([{ ...meta, title: { nl: c.nl.title, en: c.en.title } }], { [meta.id]: { nl: c.nl.title, en: c.en.title } }, errs, MODULES, FIELDS);
  console.log(`\n${meta.id}: ${errs.length} errors, ${warns.length} warnings; ${lock[0].split("set LOCKS in validatecases.js to ")[1] || lock[0]} would be the lock`);
  [...errs, ...warns].forEach((m) => console.log(`  ${m}`));
  bad += errs.length;
  report(c);
}

// Every path: the shares the review of the core asks for, and what blind strategies score.
function report(c) {
  const picks = c.nl.steps.map((s) => (s.kind === 'ask'
    ? s.options.flatMap((a, i) => s.options.slice(i + 1).map((b) => a.id + b.id))
    : s.options.map((o) => o.id)));
  let paths = [[]];
  for (const p of picks) paths = paths.flatMap((q) => p.map((x) => [...q, x]));
  const share = (x, p) => scoreCase(x, { s: 1, v: x.v, n: 1, p: p.join('.') }).percent;
  const all = paths.map((p) => share(c.nl, p));
  const pct = (min) => Math.round((1000 * all.filter((x) => x >= min).length) / all.length) / 10;
  const bands = {};
  for (const p of paths) { const band = scoreCase(c.nl, { s: 1, v: c.nl.v, n: 1, p: p.join('.') }).band; bands[band] = (bands[band] || 0) + 1; }
  console.log(`  paths ${paths.length}, mean ${Math.round(all.reduce((a, x) => a + x, 0) / all.length)}, 85 or more ${pct(85)}%, 60 or more ${pct(60)}%, bands ${Object.entries(bands).map(([k, n]) => `${k} ${Math.round((1000 * n) / paths.length) / 10}%`).join(', ')}`);
  for (const lang of ['nl', 'en']) {
    const by = (better) => c[lang].steps.map((s) => {
      const o = [...s.options].sort(better);
      return s.kind === 'ask' ? o[0].id + o[1].id : o[0].id;
    });
    const len = (x, y) => y.text.length - x.text.length;
    console.log(`  ${lang}: always longest ${share(c[lang], by(len))}, always shortest ${share(c[lang], by((x, y) => -len(x, y)))}`);
  }
}
if (bad) process.exitCode = 1;

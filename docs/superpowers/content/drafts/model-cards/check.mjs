// The checks of the design (section 4) on the drafts, against the lessons themselves.
// Run: node docs/superpowers/content/drafts/model-cards/check.mjs
import { MODELS } from './fifteen.js';
import { drawing, SHAPES } from './shapes.js';
import { SHAPE_NAMES } from '../../../specs/model-cards/shapes.js';

const root = '../../../../../';
const SRC = { 'eng.improve': 'src/content/courses/eng/improve', 'eng.flow': 'src/content/courses/eng/flow', 'eng.safety': 'src/content/courses/eng/safety', 'pm.intake': 'src/content/courses/pm/intake', 'pm.approach': 'src/content/courses/pm/approach', 'pm.close': 'src/content/courses/pm/close', 'pm.run': 'src/content/courses/pm/run', 'eng.maintenance': 'src/content/courses/eng/maintenance', 'speak.words': 'src/content/courses/speak/words', 'perf.kpis.drivers': 'docs/superpowers/content/drafts/perf.kpis/tree', 'perf.kpis': 'docs/superpowers/content/drafts/perf.kpis/old' };
const NO_LESSON = ['pm.strategy.disciplines.triangle']; // not written yet
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const bad = [];
function findId(o, id, seen = new Set()) {
  if (!o || typeof o !== 'object' || seen.has(o)) return null;
  seen.add(o);
  if (o.id === id) return o;
  for (const v of Object.values(o)) { const r = findId(v, id, seen); if (r) return r; }
  return null;
}
const pairs = (o, out = []) => { if (o && typeof o === 'object') { if ('nl' in o || 'en' in o) out.push(o); else Object.values(o).forEach((v) => pairs(v, out)); } return out; };
const texts = (nodes, out = []) => { for (const n of nodes) { if (n.text != null) out.push(n.text); else texts(n.kids, out); } return out; };

for (const m of MODELS) {
  const no = (s) => bad.push(`${m.id}: ${s}`);
  const drawn = !!SHAPES[m.shape]; // the six of the prototype have their own drawing code and are measured by shoot.mjs
  if (!drawn && !SHAPE_NAMES.includes(m.shape)) no('unknown shape');
  if (!m.by || (!m.own && !/^https:\/\//.test(m.source || ''))) no('no maker or no source');
  for (const p of pairs(m)) if (!p.nl || !p.en) no(`a language is missing: ${JSON.stringify(p)}`);
  if (m.parts.length < 3 || m.parts.length > 5) no(`${m.parts.length} parts`);
  const [mod, lessonId, part] = [m.id.split('.').slice(0, 2).join('.'), m.id.split('.').slice(0, 3).join('.'), m.id.split('.')[3]];
  for (const lang of ['nl', 'en']) {
    for (const [t, d] of m.parts) if (words(d[lang]) > 18) no(`${lang} part "${t[lang]}" ${words(d[lang])} words`);
    if (words(m.work[lang]) > 35) no(`${lang} example ${words(m.work[lang])} words`);
    for (const k of drawn ? ['alt', 'altBare'] : ['alt']) if (words(m[k][lang]) > 30) no(`${lang} ${k} ${words(m[k][lang])} words`);
    if (NO_LESSON.includes(m.id)) continue;
    const lesson = findId({ ...(await import(`${root}${SRC[lessonId] || SRC[mod]}.${lang}.js`)) }, lessonId);
    if (!lesson || !lesson.parts.some((p) => p.id === part)) { no(`${lang} lesson or micro lesson not found`); continue; }
    const back = [...m.parts.flat(), m.work].map((x) => x[lang]).join(' ');
    const known = `${JSON.stringify(lesson)} ${back}`.toLowerCase();
    const labels = pairs(m.draw).map((x) => x[lang]);
    if (labels.length > 10) no(`${labels.length} labels`);
    for (const l of labels) if (!known.includes(l.toLowerCase())) no(`${lang} label "${l}" is neither in the lesson nor on the back`);
    if (!drawn) continue;
    const names = texts(drawing(m, lang)[0]);
    if (texts(drawing(m, lang, { names: false })[0]).length >= names.length) no('the names are not a layer');
    if (drawing(m, lang)[1] > 370) no(`${drawing(m, lang)[1]} high`);
  }
}
console.log(bad.length ? bad.join('\n') : `ok: ${MODELS.length} cards`);
process.exit(bad.length ? 1 : 0);

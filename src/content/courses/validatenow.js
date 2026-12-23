// Checks "Wereld nu" packs (design 2026-12-18, section 3.4). Run by validate.js before every push.
// Returns a list of problems; empty means fine. Pure.
import { MODULES } from './index.js';
import { nowSite } from './nowsources.js';

export const NOW_LIMITS = {
  items: [8, 12], modules: 4, perPlace: 3, packs: 6, staleDays: 21, maxDays: 84, titleChars: 48,
  // words per language
  title: [1, 6], text: [40, 90], why: [15, 40], view: [3, 30], who: [1, 8], q: [3, 25], option: [1, 10], because: [3, 30],
};
const HEDGES = ['confirmed', 'reported', 'estimate', 'forecast'];
// Words that judge. Not in the app's own voice; in the running text only inside a quote. Exactly these forms.
const LOADED = /(?<![\p{L}])(radicaal|radicale|radical|populist(?:isch|ische)?|extremist(?:isch|ische|en|s)?|gematigde?|moderates?|extreemrechtse?|extreemlinkse?|far-right|far-left)(?![\p{L}])/iu;

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const words = (s) => s.trim().split(/\s+/).length;
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
const plus = (day, n) => new Date(Date.parse(day) + n * 864e5).toISOString().slice(0, 10);

function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

export function checkNowPack(pack, { today, modules = MODULES } = {}) {
  const errs = [];
  if (!isObj(pack) || !Array.isArray(pack.items)) return ['not a pack'];
  const { items, published } = pack;
  const L = NOW_LIMITS;
  if (!isDate(published)) return [`published needs a date (YYYY-MM-DD)`];
  if (pack.id !== `world.now.d${published.replaceAll('-', '')}`) errs.push(`id and published do not match (world.now.dYYYYMMDD)`);
  if (today && published > plus(today, 1)) errs.push('published is in the future');
  if (items.length < L.items[0] || items.length > L.items[1]) errs.push(`${items.length} items (${L.items[0]} to ${L.items[1]})`);
  if (strings(pack).some((s) => /[<>]/.test(s))) errs.push('markup (< or >) in a string: plain text only');
  const latest = items.map((i) => i && i.expires).filter(isDate).sort().at(-1);
  if (pack.expires !== latest) errs.push(`pack expires must be the latest item expiry (${latest})`);

  const ids = new Set();
  const covered = new Set();
  const counts = new Map(); // country or conflict -> items
  items.forEach((item, n) => {
    if (!isObj(item)) { errs.push(`item ${n}: not an item`); return; }
    const at = typeof item.id === 'string' ? item.id : `item ${n}`;
    const bad = (m) => errs.push(`${at}: ${m}`);
    // { nl, en } within the word limits
    const pair = (v, name, limit) => {
      if (!isObj(v) || !str(v.nl) || !str(v.en)) { bad(`${name} needs nl and en`); return; }
      for (const lang of ['nl', 'en']) {
        const w = words(v[lang]);
        if (w < limit[0] || w > limit[1]) bad(`${name} ${lang} has ${w} words (${limit[0]} to ${limit[1]})`);
      }
    };
    if (!/^i[1-9]\d?$/.test(item.id)) bad('id must be i1, i2, ...');
    else if (ids.has(item.id)) bad('id used twice');
    ids.add(item.id);

    const mod = modules.find((m) => m.id === item.module && m.subject === 'world');
    if (!mod) bad(`module ${item.module} is not a World knowledge module`);
    else {
      covered.add(mod.id);
      if (![...(mod.topics || []), ...(mod.comingTopics || [])].some((t) => t.id === item.topic)) bad(`topic ${item.topic} is not in ${mod.id}`);
      if (item.lesson !== undefined && !(mod.lessons || []).includes(item.lesson)) bad(`lesson ${item.lesson} does not exist in ${mod.id}`);
    }
    if (typeof item.place !== 'string' || !/^([a-z]{2}|world)$/.test(item.place)) bad('place needs a country code, eu or world');
    else if (!['eu', 'world'].includes(item.place)) counts.set(item.place, (counts.get(item.place) || 0) + 1);
    if (str(item.conflict)) counts.set(item.conflict, (counts.get(item.conflict) || 0) + 1);

    pair(item.title, 'title', L.title);
    for (const lang of ['nl', 'en']) {
      const s = item.title && item.title[lang];
      if (str(s) && s.length > L.titleChars) bad(`title ${lang} has ${s.length} characters (at most ${L.titleChars})`);
    }
    pair(item.text, 'text', L.text);
    pair(item.why, 'why', L.why);

    // ages
    for (const k of ['asOf', 'expires']) if (!isDate(item[k])) bad(`${k} needs a date (YYYY-MM-DD)`);
    if (isDate(item.asOf)) {
      if (item.asOf > published) bad('asOf is after published');
      else if (item.asOf < plus(published, -L.staleDays)) bad(`asOf is more than ${L.staleDays} days before published`);
    }
    if (isDate(item.expires)) {
      if (item.expires < published) bad('expires before published');
      if (item.expires > plus(published, L.maxDays)) bad('expires is more than 12 weeks after published');
    }

    // neutrality
    if (typeof item.contested !== 'boolean') bad('contested must be true or false');
    const views = item.views === undefined ? [] : item.views;
    if (!Array.isArray(views)) bad('views must be a list');
    else if (item.contested === true) {
      if (views.length < 2 || views.length > 4) bad('contested needs 2 to 4 views');
      views.forEach((v, i) => { pair(v && v.who, `view ${i} who`, L.who); pair(v && v.view, `view ${i}`, L.view); });
    } else if (views.length) bad('views only when contested');
    if (!HEDGES.includes(item.hedge)) bad(`hedge must be ${HEDGES.slice(0, -1).join(', ')} or ${HEDGES.at(-1)}`);
    const own = strings([item.title, item.why, item.ask, Array.isArray(views) ? views.map((v) => v && v.who) : null])
      .concat(strings(item.text).map((s) => s.replace(/"[^"]*"|“[^”]*”/g, ' ')));
    const loaded = own.map((s) => s.match(LOADED)).find(Boolean);
    if (loaded) bad(`loaded word "${loaded[1].toLowerCase()}": attribute it in a quote or describe instead`);

    // sources
    const sources = Array.isArray(item.sources) ? item.sources : [];
    const orgs = new Set();
    const tiers = { A: new Set(), B: new Set(), C: new Set() };
    sources.forEach((s, i) => {
      if (!isObj(s) || !str(s.name)) { bad(`source ${i} needs a name`); return; }
      if (!isDate(s.date)) bad(`source ${i} needs a date (YYYY-MM-DD)`);
      else if (isDate(item.asOf) && s.date > item.asOf) bad(`source ${i} is dated after asOf`);
      const site = nowSite(s.url);
      if (!site) {
        bad(typeof s.url === 'string' && /^https:\/\/[^/@]+(\/|$)/.test(s.url) ? `source ${i}: ${s.url} is not on the list of allowed sites (nowsources.js)` : `source ${i}: url must be https, without a user name or port`);
        return;
      }
      if (s.tier !== site.tier) bad(`source ${i}: tier ${s.tier} does not match the site (${site.tier})`);
      orgs.add(site.org);
      tiers[site.tier].add(site.org);
    });
    if (orgs.size < 2) bad('needs two independent sources (two organisations)');
    else if (!tiers.A.size && tiers.B.size < 2) bad('needs one tier-A or two tier-B sources');

    // questions: one tap, one right answer
    const ask = Array.isArray(item.ask) ? item.ask : [];
    if (ask.length < 1 || ask.length > 2) bad('needs 1 or 2 questions');
    ask.forEach((q, i) => {
      if (!isObj(q)) { bad(`question ${i} is not a question`); return; }
      if (q.kind !== undefined) bad(`question ${i}: only tap questions (options and the answer's number, no kind)`);
      if (q.first !== undefined && (q.first !== true || i !== 0)) bad(`question ${i}: only the first question can be asked first`);
      pair(q.q, `question ${i}`, L.q);
      const options = Array.isArray(q.options) ? q.options : [];
      if (options.length < 2 || options.length > 4) bad(`question ${i}: needs 2 to 4 options`);
      options.forEach((o, k) => pair(o, `question ${i} option ${k}`, L.option));
      for (const lang of ['nl', 'en']) if (new Set(options.map((o) => o && o[lang])).size !== options.length) bad(`question ${i}: options must differ (${lang})`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= options.length) bad(`question ${i}: answer must be the number of an option (from 0)`);
      pair(q.why, `question ${i} why`, L.because);
    });
  });
  if (covered.size < L.modules) errs.push(`${covered.size} modules covered (at least ${L.modules})`);
  for (const [k, n] of counts) if (n > L.perPlace) errs.push(`${n} items on ${k} (at most ${L.perPlace})`);
  return errs;
}

// index: the live index. packs: { id: pack } as imported. shell: the text of sw.js.
export function checkNowIndex(index, packs, { today, shell, modules = MODULES }) {
  const errs = [];
  if (!Array.isArray(index)) return ['the index is not a list'];
  if (index.length > NOW_LIMITS.packs) errs.push(`at most ${NOW_LIMITS.packs} packs in the index: take the oldest out`);
  const seen = new Set();
  for (const e of index) {
    const m = e && typeof e.id === 'string' && e.id.match(/^world\.now\.(d\d{8})$/);
    if (!m) { errs.push(`index: bad entry ${JSON.stringify(e)}`); continue; }
    if (seen.has(e.id)) continue;
    seen.add(e.id);
    const file = `${m[1]}.js`;
    const at = e.id;
    if (!shell.includes(`'src/content/courses/world/now/${file}'`)) errs.push(`${at}: ${file} is not in SHELL (sw.js)`);
    if (today && e.expires < today) errs.push(`${at}: expired: take it out of the index and SHELL`);
    const pack = packs[e.id];
    if (!pack) { errs.push(`${at}: file ${file} missing`); continue; }
    if (pack.fixture) errs.push(`${at}: a test fixture is never published`);
    if (pack.id !== e.id || pack.published !== e.published || pack.expires !== e.expires) errs.push(`${at}: index and pack differ (id, published, expires)`);
    errs.push(...checkNowPack(pack, { today, modules }).map((x) => `${at}: ${x}`));
  }
  return errs;
}

// For validate.js: reads the live index and its packs from disk.
export async function nowProblems(root, today) {
  const fs = await import('node:fs');
  const dir = new URL('src/content/courses/world/now/', root);
  const index = (await import(new URL('index.js', dir).href)).default;
  const packs = {};
  for (const e of index) {
    const file = new URL(`${String(e.id).slice(10)}.js`, dir);
    if (fs.existsSync(file)) packs[e.id] = (await import(file.href)).default;
  }
  return checkNowIndex(index, packs, { today, shell: fs.readFileSync(new URL('sw.js', root), 'utf8') });
}

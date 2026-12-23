// Checks "Wereld nu" packs (design 2026-12-18, section 3.4). Run by validate.js before every push.
// Returns a list of problems; empty means fine. Pure.
import { MODULES } from './index.js';
import { nowSite } from './nowsources.js';

export const NOW_LIMITS = {
  items: [8, 12], modules: 4, unlinked: 3, perPlace: 3, perPlaceNl: 5, packs: 6, staleDays: 21, maxDays: 84, titleChars: 48,
  // words per language
  title: [1, 6], text: [40, 90], why: [15, 40], care: [5, 25], background: [15, 60], unknown: [3, 30],
  view: [3, 35], who: [1, 8], q: [3, 25], option: [1, 14], because: [3, 40],
};
const HEDGES = ['confirmed', 'reported', 'estimate', 'forecast'];
// Words that judge. Not in the app's own voice; in the running text only inside a quote. Exactly these forms.
const LOADED = /(?<![\p{L}])(radicaal|radicale|radical|populist(?:isch|ische)?|extremist(?:isch|ische|en|s)?|gematigde?|moderates?|extreemrechtse?|extreemlinkse?|far-right|far-left)(?![\p{L}])/iu;

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const words = (s) => s.trim().split(/\s+/).length;
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
// asOf: a date, or for a running event a date and Dutch time (YYYY-MM-DDTHH:MM).
const isMoment = (v) => typeof v === 'string' && isDate(v.slice(0, 10)) && /^(T([01]\d|2[0-3]):[0-5]\d)?$/.test(v.slice(10));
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
  let unlinked = 0;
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

    // the link to a lasting topic: module and topic (and perhaps a lesson), or nothing at all
    const mod = modules.find((m) => m.id === item.module && m.subject === 'world');
    if (item.module === undefined && item.topic === undefined && item.lesson === undefined) unlinked += 1;
    else if (!mod) bad(`module ${item.module} is not a World knowledge module`);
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
    pair(item.care, 'care', L.care);
    pair(item.background, 'background', L.background);
    // what is not known yet may be empty, then in both languages
    if (!(isObj(item.unknown) && item.unknown.nl === '' && item.unknown.en === '')) pair(item.unknown, 'unknown', L.unknown);

    // ages
    if (!isMoment(item.asOf)) bad('asOf needs a date (YYYY-MM-DD), for a running event with the time (THH:MM)');
    if (!isDate(item.expires)) bad('expires needs a date (YYYY-MM-DD)');
    const asOf = isMoment(item.asOf) ? item.asOf.slice(0, 10) : null;
    if (asOf) {
      if (asOf > published) bad('asOf is after published');
      else if (asOf < plus(published, -L.staleDays)) bad(`asOf is more than ${L.staleDays} days before published`);
    }
    if (item.running !== undefined && typeof item.running !== 'boolean') bad('running must be true or false');
    if (item.running === true && asOf) {
      if (item.asOf.length === 10) bad('a running event needs the time in asOf (THH:MM, Dutch time)');
      if (asOf < plus(published, -1)) bad('a running event is checked again just before publishing: asOf at most a day before published');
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
    const own = strings([item.title, item.why, item.care, item.background, item.unknown, item.ask, Array.isArray(views) ? views.map((v) => v && v.who) : null])
      .concat(strings(item.text).map((s) => s.replace(/"[^"]*"|“[^”]*”/g, ' ')));
    const loaded = own.map((s) => s.match(LOADED)).find(Boolean);
    if (loaded) bad(`loaded word "${loaded[1].toLowerCase()}": attribute it in a quote or describe instead`);

    // sources
    const sources = Array.isArray(item.sources) ? item.sources : [];
    // Two organisations on different sites. Tier C is a view, not a fact. A party's own statement never counts
    // for a contested fact, and two parties alone are never enough. Whether two outlets repeat one press agency
    // or one office cannot be seen here: the writer and the checker do that (the weekly manual).
    const counted = new Set();
    let independent = false;
    sources.forEach((s, i) => {
      if (!isObj(s) || !str(s.name)) { bad(`source ${i} needs a name`); return; }
      if (!isDate(s.date)) bad(`source ${i} needs a date (YYYY-MM-DD)`);
      else if (asOf && s.date > asOf) bad(`source ${i} is dated after asOf`);
      const site = nowSite(s.url);
      if (!site) {
        bad(typeof s.url === 'string' && /^https:\/\/[^/@]+(\/|$)/.test(s.url) ? `source ${i}: ${s.url} is not on the list of allowed sites (nowsources.js)` : `source ${i}: url must be https, without a user name or port`);
        return;
      }
      if (s.tier !== site.tier) bad(`source ${i}: tier ${s.tier} does not match the site (${site.tier})`);
      if (site.tier === 'C' || (site.tier === 'party' && item.contested === true)) return;
      counted.add(site.org);
      if (site.tier !== 'party') independent = true;
    });
    if (counted.size < 2 || !independent) bad(`needs two independent sources on different sites (tier C does not count${item.contested === true ? ", a party's own statement neither for a contested item" : ''})`);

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
  if (unlinked > L.unlinked) errs.push(`${unlinked} items without a link to a lasting topic (at most ${L.unlinked})`);
  if (covered.size < L.modules) errs.push(`${covered.size} modules covered (at least ${L.modules})`);
  for (const [k, n] of counts) {
    const max = k === 'nl' ? L.perPlaceNl : L.perPlace;
    if (n > max) errs.push(`${n} items on ${k} (at most ${max})`);
  }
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

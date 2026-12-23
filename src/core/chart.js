// The chart format (kind: 'chart' in a module's picture file): its limits, what is wrong with a chart, and the chart
// in words. Pure: no DOM. src/ui/chart.js draws it. Design: docs/superpowers/specs/2026-12-22-chart-component-design.md
import { fmtFixed } from './numfmt.js';
import { kindOf } from './questionkinds.js';
import { containsAnswer } from './hint.js';

export const TYPES = ['line', 'bars', 'columns', 'dots', 'funnel', 'bullet'];
export const LOOKS = ['solid', 'outline', 'hatched', 'light']; // actual, plan, forecast, last year
export const ROLES = ['average', 'limit', 'target', 'action'];
const PANEL_FIELDS = ['type', 'x', 'axis', 'cut', 'decimals', 'series', 'refs', 'marks', 'bands', 'badAxis'];
const POINTS = { line: [1, 24], bars: [1, 6], columns: [1, 6], dots: [1, 40], funnel: [2, 40], bullet: [1, 6] };
const LARGEST_SITE = 100000; // the limits are summed term by term
const NEAR_LIMIT = 0.03; // of the rate axis: the radius of a funnel's dot (4 of 132)
const NARROW_BAND = 0.05; // of the axis of a bullet graph: a narrower band hides behind the target line

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const whole = (v) => Math.abs(v - Math.round(v)) < 1e-6;
const isBars = (p) => p.type === 'bars' || p.type === 'columns';
// every() and forEach() skip the empty place a double comma leaves, so it is looked for first.
const hasHole = (v) => v !== null && typeof v === 'object' && ((Array.isArray(v) && Object.keys(v).length !== v.length) || Object.values(v).some(hasHole));

// A panel takes every field it does not have itself from the chart. A chart without panels is one panel.
export function panelsOf(pic) {
  const { kind, title, small, panels, ...shared } = pic;
  return panels ? panels.map((p) => ({ ...shared, ...p })) : [shared];
}
export const isSigned = (p) => isBars(p) && p.axis.min < 0;
export const ticksOf = (axis) => Array.from({ length: Math.round((axis.max - axis.min) / axis.step) + 1 }, (_, i) => Math.round((axis.min + i * axis.step) * 1e6) / 1e6 || 0);
export function fmtValue(p, v, lang, signed = false) {
  const s = fmtFixed(Math.abs(v), lang, p.decimals || 0);
  return v < 0 ? `−${s}` : signed && v > 0 ? `+${s}` : s;
}
const pointName = (p, i, lang) => (p.x.labels ? p.x.labels[i][lang] : String(p.x.from + i));

// Years, months and plain numbers must be evenly spaced, because the drawing gives every label the same room.
const MONTHS = [['jan'], ['feb'], ['mar', 'mrt', 'maa'], ['apr'], ['may', 'mei'], ['jun'], ['jul'], ['aug'], ['sep'], ['oct', 'okt'], ['nov'], ['dec']];
function evenInTime(labels) {
  return ['nl', 'en'].every((lang) => {
    const words = labels.map((l) => (isObj(l) && typeof l[lang] === 'string' ? l[lang].trim().toLowerCase() : ''));
    const months = words.map((s) => MONTHS.findIndex((m) => m.includes(s.slice(0, 3))));
    const steps = months.every((m) => m >= 0) ? months.map((m, i) => (m - months[i - 1] + 12) % 12).slice(1)
      : words.every((s) => /^\d+$/.test(s)) ? words.map((s, i) => s - words[i - 1]).slice(1) : [];
    return steps.every((d) => d === steps[0]);
  });
}

// ---- The funnel plot: sites of different size on one rate ----
export const FUNNEL_ALPHA = 0.001; // the share of chance outside each limit
// The lowest count of n that is still inside: the first k with P(X <= k) above alpha, X binomial(n, p). The terms are
// built in logs, so a large n does not underflow to nothing. A tail of exactly alpha is outside; the margin keeps
// that so where floats round it up (0.1 ** 3).
function firstInside(n, p) {
  if (p <= 0) return 0;
  if (p >= 1) return n;
  let term = n * Math.log1p(-p), below = 0;
  for (let k = 0; k < n; k += 1) {
    below += Math.exp(term);
    if (below > FUNNEL_ALPHA * (1 + 1e-9)) return k;
    term += Math.log(((n - k) / (k + 1)) * (p / (1 - p)));
  }
  return n;
}
// [lowest, highest] count inside. The highest is the lowest of the misses, counted from the other end.
export const binomialLimits = (n, p) => [firstInside(n, p), n - firstInside(n, 1 - p)];

// values are the counts on the rate (on time), of the size of each site. The overall rate is that of all sites
// together. Rates and limits are percentages; a site is inside from lo to hi, both included.
export function funnelOf(p) {
  const { values, of } = p.series[0];
  const on = values.reduce((a, b) => a + b, 0), all = of.reduce((a, b) => a + b, 0);
  const sites = values.map((k, i) => {
    const n = of[i], [lo, hi] = binomialLimits(n, on / all);
    return { k, n, rate: (100 * k) / n, lo: (100 * lo) / n, hi: (100 * hi) / n };
  });
  return { on, all, rate: (100 * on) / all, sites };
}
const isFunnel = (p) => p.type === 'funnel';
const pc = (v, lang) => `${fmtFixed(v, lang, 1)}%`;

// ---- The bullet graph: a number against its target, on quiet bands ----
const isBullet = (p) => p.type === 'bullet';
// Each band with where it starts and ends; the last one ends where the axis does.
export const bandsOf = (p) => p.bands.map((b, i) => ({ label: b.label, from: i ? p.bands[i - 1].to : p.axis.min, to: i < p.bands.length - 1 ? b.to : p.axis.max }));

// 1 is the strongest of three shades (darkest on light, lightest on dark), at the low end; two bands take the outer two.
export const shadeOf = (p, i) => (p.bands.length === 2 ? [1, 3] : [1, 2, 3])[i];

// An axis that does not hold zero is cut off.
export const isCut = (axis) => !(axis.min <= 0 && axis.max >= 0);

// The rows of a panel's key: { id, name, label } plus what the sample needs. Same id = same sample.
export function keyRows(p, lang) {
  return [
    ...p.series.map((s, i) => {
      // the line that reads on the right says so; as a name of its own it keeps the key with its panel
      const name = p.badAxis && i === 1 ? `${s.label[lang]}: ${p.badAxis.label[lang]}` : s.label[lang];
      return { id: s.look, name, label: name, type: p.type, look: s.look };
    }),
    ...(p.refs || []).map((r) => {
      // a funnel computes its lines: the average has one value, the limits have one for every size
      const at = !isFunnel(p) ? r.at : r.role === 'average' ? funnelOf(p).rate : null;
      return { id: `${r.role} ${r.at}`, name: r.label[lang], label: at === null ? r.label[lang] : `${r.label[lang]} ${fmtValue(p, at, lang, isSigned(p))}`, role: r.role, ...(isBullet(p) ? { upright: true } : {}) };
    }),
    ...(isBullet(p) ? bandsOf(p).map((b, i) => ({ id: `band ${i}`, name: b.label[lang], label: `${b.label[lang]} ${fmtValue(p, b.from, lang)}–${fmtValue(p, b.to, lang)}`, shade: shadeOf(p, i) })) : []),
    ...(p.marks || []).filter((m) => m.at).map((m, n) => ({ id: `ring ${n}`, name: m.label[lang], label: m.label[lang], ring: n })),
    ...(p.marks || []).filter((m) => !m.at).map((m) => ({ id: m.from ? 'band' : 'break', name: m.label[lang], label: m.label[lang], [m.from ? 'band' : 'break']: true })),
  ];
}
// One key for all panels, or null when a name or a sample means two things; then every panel gets its own.
export function sharedKey(pic, lang) {
  const rows = [];
  for (const r of panelsOf(pic).flatMap((p) => keyRows(p, lang))) {
    if (rows.some((q) => q.id === r.id && q.name === r.name)) continue;
    if (rows.some((q) => q.id === r.id || q.name === r.name)) return null;
    rows.push(r);
  }
  return rows;
}

// The labels that must occur in the lesson text. Titles, units, x labels and numbers are exempt.
export const chartWords = (pic, lang) => [...new Set(panelsOf(pic).flatMap((p) => [...p.series, ...(p.refs || []), ...(p.marks || []), ...(p.bands || []), ...(p.badAxis ? [p.badAxis] : [])].map((x) => x.label[lang])))];

export function checkChart(pic, at, errs) {
  const start = errs.length;
  let where = '';
  const e = (m) => errs.push(`${at}: chart ${where}${m}`);
  const only = (o, keys, what) => { for (const k of Object.keys(o)) if (!keys.includes(k)) e(`${what} has an unknown field ${k}`); };
  // A word the drawing cannot wrap: over 30 characters, or fewer when they are capitals, which are wider.
  const tooWide = (s) => s.split(/\s+/).some((w) => w.length + 0.4 * (w.match(/\p{Lu}/gu) || []).length > 30);
  const label = (l, max, what, wraps = true) => {
    if (!isObj(l) || !['nl', 'en'].every((k) => typeof l[k] === 'string' && l[k].trim())) { e(`${what} needs text in nl and en`); return false; }
    only(l, ['nl', 'en'], what);
    for (const k of ['nl', 'en']) {
      if (l[k].length > max) e(`${what} has ${l[k].length} characters in ${k} (max ${max})`);
      if (/[<>]/.test(l[k])) e(`${what} may not contain < or >`);
      if (wraps && tooWide(l[k])) e(`${what} has a word that is too long to fit`);
    }
    return true;
  };
  const listOf = (o, key, max) => {
    if (!(key in o)) return [];
    if (Array.isArray(o[key]) && o[key].length >= 1 && o[key].length <= max && o[key].every(isObj)) return o[key];
    e(`${key} needs 1 to ${max} entries`); return [];
  };

  if (!isObj(pic)) { e('must be an object'); return; }
  if (hasHole(pic)) { e('has an empty place in a list'); return; }
  only(pic, ['kind', 'title', 'small', 'panels', ...PANEL_FIELDS], 'data');
  label(pic.title, 60, 'title');
  if ('small' in pic && pic.small !== true) e('small may only be true');
  const small = pic.small === true;
  if (small && !pic.panels) e('small needs panels');
  if ('panels' in pic) {
    const [lo, hi] = [2, small ? 6 : 4];
    if (!Array.isArray(pic.panels) || !pic.panels.every(isObj) || pic.panels.length < lo || pic.panels.length > hi) { e(`panels needs ${lo} to ${hi} entries`); return; }
    pic.panels.forEach((p, i) => { where = `panel ${i + 1} `; only(p, ['title', ...PANEL_FIELDS], 'data'); label(p.title, small ? 14 : 60, 'title'); });
  }
  panelsOf(pic).forEach((p, i) => { where = pic.panels ? `panel ${i + 1} ` : ''; checkPanel(p); });
  where = '';
  if (errs.length === start && small && !['nl', 'en'].every((l) => sharedKey(pic, l))) e('small has one key for all panels, but a name or a look means two things; use the same look for the same name');

  function checkPanel(p) {
    if (!TYPES.includes(p.type)) { e(`type must be one of ${TYPES.join(', ')}`); return; }
    const bars = isBars(p);
    const dots = p.type === 'dots';
    const funnel = isFunnel(p);
    const bullet = isBullet(p);
    const lying = p.type === 'bars' || bullet; // names beside or above lying bars
    if ((funnel || bullet) && pic.panels) { e(`type ${p.type} stands alone, without panels`); return; }
    if ('bands' in p && !bullet) e('data has an unknown field bands');
    const second = 'badAxis' in p && p.type === 'line' && !small;
    if ('badAxis' in p && !second) e('data has an unknown field badAxis');
    if ('decimals' in p && ![0, 1].includes(p.decimals)) { e('decimals must be 0 or 1'); return; }
    const fits = (v) => whole(v * 10 ** (p.decimals || 0));

    // series
    const most = bars ? 4 : funnel || bullet ? 1 : 2;
    if (!Array.isArray(p.series) || p.series.length < 1 || p.series.length > (small ? 1 : most) || !p.series.every((s) => isObj(s) && Array.isArray(s.values))) { e(`needs 1 to ${small ? 1 : most} series with values`); return; }
    const n = p.series[0].values.length;
    const [lo, hi] = POINTS[p.type];
    p.series.forEach((s, k) => {
      only(s, funnel ? ['look', 'label', 'values', 'of'] : ['look', 'label', 'values'], `series ${k + 1}`);
      label(s.label, 40, `series ${k + 1} label`);
      if (!LOOKS.includes(s.look)) e(`series ${k + 1} look must be one of ${LOOKS.join(', ')}`);
      if (s.values.length < lo || s.values.length > hi) e(`series ${k + 1} needs ${lo} to ${hi} values`);
      if (!dots && s.values.length !== n) e('series need the same number of values');
    });
    if (bullet && p.series[0].look !== 'solid') e('the bar of a bullet graph has the look solid');
    if (second && p.series.length !== 2) { e('badAxis needs 2 series: the first on axis, the second on badAxis'); return; }
    if (new Set(p.series.map((s) => s.look)).size !== p.series.length) e('series need different looks');
    for (const k of ['nl', 'en']) if (new Set(p.series.map((s) => s.label && s.label[k])).size !== p.series.length) { e('series need different names'); break; }
    if ((dots || funnel) && p.series.some((s) => s.look === 'light' || s.look === 'hatched')) e('dots have only the looks solid and outline');
    if (bars && p.series.length > 2 && n > 2) e('three or four series fit only with 1 or 2 groups');
    if (small && p.type === 'bars' && n > 4) e('small bars need 1 to 4 rows');

    // axis
    const a = p.axis;
    if (!isObj(a) || ![a.min, a.max, a.step].every(isNum) || a.step <= 0 || a.max <= a.min) { e('axis needs min, max and step'); return; }
    only(a, ['min', 'max', 'step', 'unit'], 'axis');
    if ('unit' in a) { if (small) e('axis unit does not show in a small chart; put it in the title'); else label(a.unit, 14, 'axis unit', false); }
    const steps = (a.max - a.min) / a.step;
    const maxSteps = dots ? 6 : 5;
    if (funnel && !(a.min >= 0 && a.max <= 100)) { e('axis is a percentage: from 0 up to at most 100'); return; }
    if (!whole(steps) || steps < 1.5 || steps > maxSteps + 0.5) { e(`axis needs 2 to ${maxSteps} whole steps from min to max`); return; }
    const longest = Math.max(...ticksOf(a).map((v) => fmtValue(p, v, 'en', isSigned(p)).length));
    if (longest > 6) e('axis numbers are longer than 6 characters; use a larger unit');
    if (!ticksOf(a).every(fits) || a.step < 10 ** -(p.decimals || 0) - 1e-9) e('axis numbers need more decimals');
    if (!small && (lying || dots) && (Math.round(steps) + 1) * (longest + 1) > 32) e('axis numbers do not fit next to each other; use fewer steps');
    if ('cut' in p && !(p.cut === true && bars)) e('cut may only be true, on bars or columns');
    else if (bars) {
      const zero = a.min <= 0 && a.max >= 0;
      if (!zero && !p.cut) e('bars start at zero; a chart that is wrong on purpose says cut: true');
      if (zero && p.cut) e('has cut: true but its axis holds zero');
    }
    if (bullet && a.min !== 0) e('a bullet graph starts at zero');
    if (second && !checkBadAxis(p, steps, fits)) return;
    const onAxis = (v, on = a) => isNum(v) && v >= on.min && v <= on.max;
    if (!funnel) p.series.forEach((s, k) => {
      s.values.forEach((v, i) => {
        if (v === null && (p.type === 'line' || p.type === 'columns')) return;
        if (!onAxis(v, second && k === 1 ? p.badAxis : a)) e(`series ${k + 1} value ${i + 1} must be a number on the axis`);
        else if (!fits(v)) e(`series ${k + 1} value ${i + 1} needs more decimals`);
      });
      if (s.values.every((v) => v === null)) e(`series ${k + 1} has no value`);
    });

    // x
    if (funnel) checkFunnel(p, onAxis);
    else if (dots) { if ('x' in p) e('x is not used with dots'); } else if (!isObj(p.x) || ('from' in p.x) === ('labels' in p.x)) e('x needs from or labels, not both');
    else {
      only(p.x, ['from', 'labels', 'title'], 'x');
      if ('title' in p.x) { if (bars || bullet || small) e('x title shows only in a line chart that is not small'); else label(p.x.title, 16, 'x title', false); }
      if ('from' in p.x) { if (bars || bullet) e('x needs labels with bars and columns'); else if (!Number.isInteger(p.x.from) || p.x.from < 0 || p.x.from > 9000) e('x from must be a whole number from 0 to 9000'); }
      else if (!Array.isArray(p.x.labels) || p.x.labels.length !== n) e(`x needs ${n} labels`);
      else {
        const max = p.type === 'line' ? 5 : p.type === 'columns' ? Math.min(12, Math.floor(28 / n)) : small ? 7 : 22;
        if (!lying && !evenInTime(p.x.labels)) e('x labels skip a year or a month; give the missing one its own place');
        p.x.labels.forEach((l, i) => {
          if (!label(l, max, `x label ${i + 1}`, false) || !lying) return;
          const values = p.series.map((s) => (isNum(s.values[i]) ? fmtValue(p, s.values[i], 'en', isSigned(p)) : '')).join(' / ');
          if (Math.max(l.nl.length, l.en.length) + values.length > 31) e(`x label ${i + 1} and its values do not fit on one line`);
        });
      }
    }

    // reference lines
    const refs = listOf(p, 'refs', 3);
    if (funnel && refs.map((r) => r.role).sort().join() !== 'average,limit') e('refs of a funnel are one average and one limit');
    refs.forEach((r, i) => {
      only(r, funnel ? ['role', 'label'] : ['role', 'at', 'label'], `ref ${i + 1}`);
      label(r.label, 24, `ref ${i + 1} label`);
      if (!ROLES.includes(r.role)) e(`ref ${i + 1} role must be one of ${ROLES.join(', ')}`);
      if (!funnel && (!onAxis(r.at) || !fits(r.at))) e(`ref ${i + 1} must be a number on the axis`);
    });
    for (const role of ROLES) if (refs.filter((r) => r.role === role).length > (role === 'limit' ? 2 : 1)) e(`refs have too many of ${role}`);

    if (bullet) checkBullet(p, refs, onAxis, fits);
    if (second && ('refs' in p || 'marks' in p)) e('a chart with badAxis has no refs or marks');

    // marks
    const marks = listOf(p, 'marks', 3);
    marks.forEach((m, i) => {
      const w = `mark ${i + 1}`;
      label(m.label, 40, `${w} label`);
      const forms = ['at', 'from', 'after'].filter((k) => k in m);
      if (forms.length !== 1) { e(`${w} needs one of at, from with to, or after`); return; }
      if (forms[0] === 'at') {
        only(m, ['at', 'series', 'label'], w);
        const s = p.series[(m.series === undefined ? 1 : m.series) - 1];
        if (!s) { e(`${w} series does not exist`); return; }
        if (!Array.isArray(m.at) || m.at.length < 1 || m.at.length > 12 || new Set(m.at).size !== m.at.length || !m.at.every((k) => Number.isInteger(k) && isNum(s.values[k - 1]))) e(`${w} at must list 1 to 12 different points that have a value`);
      } else if (p.type !== 'line') e(`${w}: only a line chart has a stretch or a break`);
      else if (forms[0] === 'from') {
        only(m, ['from', 'to', 'label'], w);
        if (!Number.isInteger(m.from) || !Number.isInteger(m.to) || m.from < 1 || m.to <= m.from || m.to > n) e(`${w} needs from and to, in order, between 1 and ${n}`);
      } else {
        only(m, ['after', 'label'], w);
        if (!Number.isInteger(m.after) || m.after < 1 || m.after >= n) e(`${w} after must be a point from 1 to ${n - 1}`);
      }
    });
    const ringed = marks.flatMap((m) => (Array.isArray(m.at) ? m.at.map((k) => `${m.series || 1} ${k}`) : []));
    if (bars && new Set(ringed).size !== ringed.length) e('marks ring one bar twice');
    for (const [k, max] of [['at', 2], ['from', 1], ['after', 1]]) if (marks.filter((m) => k in m).length > max) e(`marks have more than ${max} with ${k}`);
  }

  // One target, and 2 or 3 bands from the low end of the axis to the high end.
  function checkBullet(p, refs, onAxis, fits) {
    if (refs.length !== 1 || refs[0].role !== 'target') e('a bullet graph needs one target in refs, and no other line');
    if ('marks' in p) e('a bullet graph has no marks');
    const b = p.bands;
    if (!Array.isArray(b) || b.length < 2 || b.length > 3 || !b.every(isObj)) { e('bands needs 2 or 3 entries'); return; }
    let from = p.axis.min;
    for (const [i, band] of b.entries()) {
      const what = `band ${i + 1}`, last = i === b.length - 1;
      only(band, ['to', 'label'], what);
      label(band.label, 24, `${what} label`);
      if (last && 'to' in band) e(`${what} is the last and has no to`);
      const to = last ? p.axis.max : band.to;
      if (!last && !(onAxis(to) && to > from)) { e(`${what} needs to: a number on the axis, above the band before`); return; }
      if (!fits(to)) e(`${what} end needs more decimals`);
      if (to - from < NARROW_BAND * (p.axis.max - p.axis.min)) e(`${what} is too narrow to see`);
      if (!last && p.series[0].values.includes(to)) e(`a value ends exactly where ${what} does, and the drawing does not show which band it is in; change the value`);
      from = to;
    }
    for (const k of ['nl', 'en']) if (new Set(b.map((x) => x.label && x.label[k])).size !== b.length) { e('bands need different names'); break; }
  }

  // The second axis of a line chart, on the right. It shares the grid lines of the first.
  function checkBadAxis(p, steps, fits) {
    const b = p.badAxis;
    if (!isObj(b) || ![b.min, b.max, b.step].every(isNum) || b.step <= 0 || b.max <= b.min) { e('badAxis needs min, max, step and label'); return false; }
    only(b, ['min', 'max', 'step', 'unit', 'label'], 'badAxis');
    label(b.label, 16, 'badAxis label', false);
    if ('unit' in b) label(b.unit, 14, 'badAxis unit', false);
    // both units stand on one line, one from each side
    if (['nl', 'en'].some((l) => `${(p.axis.unit || {})[l] || ''}${(b.unit || {})[l] || ''}`.length > 22)) e('badAxis: the units of the two axes are over 22 characters together');
    const own = (b.max - b.min) / b.step;
    if (!whole(own) || Math.round(own) !== Math.round(steps)) { e('badAxis needs as many whole steps as axis, so that both share the grid lines'); return false; }
    if (Math.max(...ticksOf(b).map((v) => fmtValue(p, v, 'en').length)) > 6) e('badAxis numbers are longer than 6 characters; use a larger unit');
    if (!ticksOf(b).every(fits) || b.step < 10 ** -(p.decimals || 0) - 1e-9) e('badAxis numbers need more decimals');
    if (!isCut(p.axis) && !isCut(b)) e('badAxis is for axes that are cut off; both of these hold zero');
    return true;
  }

  // The sizes and counts of a funnel, its x axis of sizes, and every dot and limit on the rate axis.
  function checkFunnel(p, onAxis) {
    const before = errs.length;
    const s = p.series[0];
    if (!Array.isArray(s.of) || s.of.length !== s.values.length) e('series 1 needs of: the size of every site');
    else {
      s.of.forEach((n, i) => {
        if (!Number.isInteger(n) || n < 1 || n > LARGEST_SITE) e(`series 1 size ${i + 1} must be a whole number from 1 to ${LARGEST_SITE}`);
        else if (!Number.isInteger(s.values[i]) || s.values[i] < 0 || s.values[i] > n) e(`series 1 value ${i + 1} must be a whole number from 0 to its size`);
      });
    }
    const sized = errs.length === before;
    if (sized && new Set(s.of).size < 2) e('needs sites of at least 2 different sizes');

    const x = p.x;
    if (!isObj(x) || ![x.min, x.max, x.step].every(isNum)) { e('x needs min, max, step and title'); return; }
    only(x, ['min', 'max', 'step', 'title'], 'x');
    label(x.title, 16, 'x title', false);
    const steps = (x.max - x.min) / x.step;
    if (![x.min, x.max, x.step].every(Number.isInteger) || x.min < 0 || x.step < 1 || !whole(steps) || steps < 1.5 || steps > 5.5) { e('x needs 2 to 5 whole steps of whole numbers, from 0 up'); return; }
    if ((Math.round(steps) + 1) * (String(x.max).length + 1) > 32) e('x numbers do not fit next to each other; use fewer steps');
    if (!sized || s.of.length > POINTS.funnel[1]) return; // a list that is far too long is reported, not computed
    s.of.forEach((n, i) => { if (n < x.min || n > x.max) e(`series 1 size ${i + 1} is not on the x axis`); });
    const { sites } = funnelOf(p), seen = new Map(), outside = [];
    sites.forEach((c, i) => {
      const dot = `${c.k} of ${c.n}`, beyond = Math.max(c.lo - c.rate, c.rate - c.hi);
      if (seen.has(dot)) e(`sites ${seen.get(dot)} and ${i + 1} are both ${dot} and draw as one dot; change a count`);
      else seen.set(dot, i + 1);
      if (beyond > 0) outside.push(i + 1);
      if (beyond > 0 && beyond < NEAR_LIMIT * (p.axis.max - p.axis.min)) e(`site ${i + 1} (${dot}) is outside but its dot touches the limit line, which reads as inside; change its count`);
      if (!onAxis(c.rate)) e(`site ${i + 1} (${pc(c.rate, 'en')}) is off the axis`);
      if (!onAxis(c.lo) || !onAxis(c.hi)) e(`the limits of size ${c.n} run off the axis (${pc(c.lo, 'en')} to ${pc(c.hi, 'en')})`);
    });
    // A ring says "outside", so the rings together are the sites that are. No ring at all is fine: a question may ask.
    const ringed = (Array.isArray(p.marks) ? p.marks : []).flatMap((m) => (isObj(m) && Array.isArray(m.at) ? m.at : []));
    if (ringed.length && [...ringed].sort((a, b) => a - b).join() !== outside.join()) e(`marks must ring exactly the sites outside their limits (${outside.join(', ') || 'none'})`);
  }
}

// The whole chart as plain sentences: every value, the looks and the range of every axis, and no judgement.
export function chartText(t, pic, lang) {
  const many = !!pic.panels;
  return [...(many ? [`${pic.title[lang]}.`] : []), ...panelsOf(pic).flatMap((p, i) => {
    const sg = isSigned(p);
    const v = (x) => fmtValue(p, x, lang, sg);
    const unit = p.axis.unit ? ` (${p.axis.unit[lang]})` : '';
    const name = many ? pic.panels[i].title[lang] : pic.title[lang];
    if (isFunnel(p)) return funnelText(t, p, lang, name, unit);
    return [
      p.badAxis ? twoAxesText(t, p, lang, name) : `${name}: ${t(`chartType_${p.type}`)}. ${t('chartAxis', fmtValue(p, p.axis.min, lang), fmtValue(p, p.axis.max, lang))}${unit}.`,
      ...p.series.map((s) => `${s.label[lang]} (${t(`chartLook_${s.look}`)}): ${s.values.map((x, k) => (x === null ? `${pointName(p, k, lang)}: ${t('chartNoValue')}` : p.type === 'dots' ? v(x) : `${pointName(p, k, lang)}: ${v(x)}`)).join('; ')}.`),
      ...(p.refs || []).map((r) => `${t('chartLineAt')} ${r.label[lang]}: ${v(r.at)}.`),
      ...(isBullet(p) ? [`${t('chartBands')}: ${bandsOf(p).map((b, k) => `${b.label[lang]}: ${k === 0 ? t('chartBandBelow', v(b.to)) : k < p.bands.length - 1 ? t('chartBandBetween', v(b.from), v(b.to)) : t('chartBandUp', v(b.from))}`).join('; ')}.`] : []),
      ...(p.marks || []).map((m) => {
        const s = m.at && p.series[(m.series || 1) - 1];
        const spot = m.at ? m.at.map((k) => (p.type === 'dots' ? v(s.values[k - 1]) : pointName(p, k - 1, lang))).join('; ')
          : m.from ? t('chartFromTo', pointName(p, m.from - 1, lang), pointName(p, m.to - 1, lang)) : t('chartAfter', pointName(p, m.after - 1, lang));
        return `${t('chartMarked')} ${m.label[lang]}: ${spot}${m.at && p.series.length > 1 ? ` (${s.label[lang]})` : ''}.`;
      }),
    ].join(' ');
  })];
}

// Two axes in words: which line reads where, both ranges, and whether each is cut off.
function twoAxesText(t, p, lang, name) {
  const side = (key, a, s) => `${t(key, s.label[lang])} ${t('chartRange', fmtValue(p, a.min, lang), fmtValue(p, a.max, lang))}${a.unit ? ` (${a.unit[lang]})` : ''}${isCut(a) ? `, ${t('chartCutOff')}` : ''}.`;
  return `${name}: ${t('chartType_twoAxes')}. ${side('chartLeftAxis', p.axis, p.series[0])} ${side('chartRightAxis', p.badAxis, p.series[1])}`;
}

// A funnel in words: for every site its counts, its rate and the limits of its size. Which one is outside is read
// from those numbers, as in the drawing. Three paragraphs: the axes, the sites, the lines and rings.
function funnelText(t, p, lang, name, unit) {
  const f = funnelOf(p), s = p.series[0];
  const site = (c) => t('chartSite', c.k, c.n, pc(c.rate, lang));
  return [
    `${name}: ${t('chartType_funnel')}. ${t('chartAxis', fmtValue(p, p.axis.min, lang), fmtValue(p, p.axis.max, lang))}${unit}. ${t('chartAcross', p.x.title[lang], String(p.x.min), String(p.x.max))}`,
    `${s.label[lang]} (${t(`chartLook_${s.look}`)}): ${f.sites.map((c) => `${site(c)} ${t('chartLimits', pc(c.lo, lang), pc(c.hi, lang))}`).join('; ')}.`,
    [...p.refs.map((r) => `${t('chartLineAt')} ${r.label[lang]}: ${r.role === 'average' ? `${pc(f.rate, lang)} ${t('chartOfAll', f.on, f.all)}` : t('chartPerSite')}.`),
    ...(p.marks || []).map((m) => `${t('chartMarked')} ${m.label[lang]}: ${m.at.map((k) => site(f.sites[k - 1])).join('; ')}.`)].join(' '),
  ];
}

// ---- Charts in questions: a question names its chart by id, `chart: '<moduleId>.<name>'` ----
export const hasChart = (q) => !!q && 'chart' in q;
const LETTER = /^[A-D]$/;
// Options that are the letters of panels keep their order in the repeat series.
export const lettered = (q) => hasChart(q) && Array.isArray(q.options) && q.options.some((o) => LETTER.test(o));
// Puts the chart itself on the question as chartPic. A question whose chart is not there is left out: it cannot be answered.
export const withCharts = (questions, pictures) => questions
  .filter((q) => !hasChart(q) || ((pictures || {})[q.chart] || {}).kind === 'chart')
  .map((q) => (hasChart(q) ? { ...q, chartPic: pictures[q.chart] } : q));

export function checkChartQuestion(q, pictures, lang, at, errs) {
  if (!hasChart(q)) return;
  const pic = pictures && typeof q.chart === 'string' ? pictures[q.chart] : null;
  if (!pic || pic.kind !== 'chart') { errs.push(`${at}: chart ${JSON.stringify(q.chart)} is not a chart in the module's picture file`); return; }
  const kind = kindOf(q);
  if (kind === 'num' || kind === 'gap') errs.push(`${at}: a ${kind} question may not have a chart`);
  const bad = [];
  checkChart(pic, q.chart, bad);
  if (bad.length) return; // reported with the picture file
  if (panelsOf(pic).some((p) => p.badAxis)) errs.push(`${at}: a chart with badAxis belongs in a lesson only`);
  for (const o of [...(q.options || []), ...(q.pairs || []).flat()]) if (/^(chart|grafiek|panel|paneel) [A-Z]$/i.test(o)) errs.push(`${at}: write option "${o}" as the letter alone`);
  const letters = [...(q.options || []), ...(q.pairs || []).map((p) => p[0])].filter((o) => LETTER.test(o));
  const names = pic.panels ? pic.panels.map((p) => p.title[lang]) : [];
  for (const o of letters) if (!names.includes(o)) errs.push(`${at}: option ${o} has no panel titled ${o}`);
  if (letters.length) for (const n of names.filter((x) => LETTER.test(x))) if (!letters.includes(n)) errs.push(`${at}: panel ${n} is not an option`);
  const inOrder = (xs) => xs.join() === [...xs].sort().join();
  if (letters.length && !(inOrder(letters) && inOrder(names.filter((n) => LETTER.test(n))))) errs.push(`${at}: the letters go in order, in the options and in the panels`);
  // A right option may not stand in a title or a mark. A letter is left out: it names a panel, and "a" is also a word.
  const right = (kind === 'all' ? q.answers || [] : [q.answer]).filter((a) => !(letters.length && LETTER.test(a)));
  const said = [pic.title[lang], ...(pic.panels || []).map((p) => p.title[lang]), ...panelsOf(pic).flatMap((p) => (p.marks || []).map((m) => m.label[lang]))];
  for (const s of said) if (right.some((answer) => containsAnswer({ kind: 'mc', answer }, s))) errs.push(`${at}: "${s}" in the chart gives the answer away`);
}
// The value rows of a chart, to see whether a test chart reuses those of a lesson.
export const chartValues = (pic) => panelsOf(pic).flatMap((p) => p.series.map((s) => JSON.stringify(isFunnel(p) ? [s.values, s.of] : s.values)));

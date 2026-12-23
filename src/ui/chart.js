// Draws a chart (src/core/chart.js holds the format). chartLayout is pure: it turns the data into a flat list of svg
// primitives. chartSvg makes the nodes with createElementNS, setAttribute and textContent, so no text from the content
// is ever parsed as markup. Colours come from the ch-* classes in styles.css.
import { wrap } from './picture.js';
import { h } from './dom.js';
import { panelsOf, ticksOf, isSigned, fmtValue, keyRows, sharedKey, chartText, funnelOf, bandsOf, shadeOf } from '../core/chart.js';

export const CHART_W = 288;
const F = 14, LH = 18, G = 0.58 * F, GAP = 12;
const r1 = (n) => Math.round(n * 10) / 10;
export function chartLayout(pic, lang) {
  const items = []; let y = 0;
  const say = (l) => l[lang];
  const add = (tag, cls, attrs, text) => { const a = { class: cls }; for (const [k, v] of Object.entries(attrs)) a[k] = typeof v === 'number' ? r1(v) : v; items.push({ tag, attrs: a, ...(text === undefined ? {} : { text: String(text) }) }); };
  const text = (s, x, top, cls = '', anchor = 'start') => add('text', `ch-text${cls ? ` ${cls}` : ''}`, { x, y: top + F, 'text-anchor': anchor }, s);
  const line = (cls, x1, y1, x2, y2) => add('line', cls, { x1, y1, x2, y2 });
  const pts = (ps) => ps.map((p) => p.map(r1).join(',')).join(' ');
  const poly = (cls, ps) => add('polyline', cls, { points: pts(ps) });
  const num = (p, v, signed) => fmtValue(p, v, lang, signed);
  const wid = (s) => s.length * G;
  const dot = (cx, cy, look) => {
    if (look === 'hatched') add('rect', 'ch-dot-hatched', { x: cx - 2.5, y: cy - 2.5, width: 5, height: 5 });
    else if (look === 'light') add('polygon', 'ch-dot-light', { points: pts([[cx, cy - 4], [cx + 4, cy], [cx, cy + 4], [cx - 4, cy]]) });
    else add('circle', `ch-dot-${look}`, { cx, cy, r: look === 'solid' ? 2.5 : 3 });
  };
  const bar = (x, top, w, h, look) => {
    if (w < 0.5 || h < 0.5) { line('ch-zero', x, top, w < 0.5 ? x : x + w, w < 0.5 ? top + h : top); return; }
    add('rect', `ch-bar ch-bar-${look}`, { x, y: top, width: w, height: h });
    if (look === 'hatched') for (let k = 6; k < w + h; k += 6) { const a = Math.max(0, k - h), b = Math.min(k, w); if (b - a > 1) line('ch-hatch', x + a, top + k - a, x + b, top + k - b); }
  };
  const ring = (n, cx, cy) => (n === 0 ? add('circle', 'ch-ring', { cx, cy, r: 7.5 }) : add('rect', 'ch-ring', { x: cx - 7, y: cy - 7, width: 14, height: 14 }));
  const casedRing = (n, cx, cy) => { add(n === 0 ? 'circle' : 'rect', 'ch-case-ring', n === 0 ? { cx, cy, r: 7.5 } : { x: cx - 7, y: cy - 7, width: 14, height: 14 }); ring(n, cx, cy); };
  const bracket = (a, b, top) => poly('ch-bracket', [[a, top + 6], [a, top], [b, top], [b, top + 6]]);
  const atMarks = (p) => (p.marks || []).filter((m) => m.at).map((m, n) => ({ ...m, n }));
  const casedRef = (r, ...a) => { line('ch-case', ...a); line(`ch-ref ch-ref-${r.role}`, ...a); };
  const lineSample = (x, cy, look) => { poly(`ch-line ch-line-${look}`, [[x, cy], [x + 28, cy]]); dot(x + 14, cy, look); };

  function linePlot(p, ox, w, small, bottomX) {
    const t = ticksOf(p.axis), tl = t.map((v) => num(p, v)); const n = p.series[0].values.length;
    const b = p.badAxis, bt = b ? ticksOf(b) : [], bl = bt.map((v) => num(p, v));
    if (b) { // above each axis the line that reads on it, so the pairing does not rest on colour
      lineSample(ox + 2, y + LH / 2, p.series[0].look); lineSample(ox + w - 30, y + LH / 2, p.series[1].look);
      if (p.axis.unit) text(say(p.axis.unit), ox + 36, y, 'ch-muted');
      if (b.unit) text(say(b.unit), ox + w - 36, y, 'ch-muted', 'end');
      y += LH + 8;
    }
    const x0 = ox + Math.max(...tl.map(wid)) + 8, x1 = ox + w - (b ? Math.max(...bl.map(wid)) + 8 : small ? 4 : 10), h = small ? 64 : p.h, top = y;
    const inner = x1 - x0 - 12; const X = (i) => (n === 1 ? (x0 + x1) / 2 : x0 + 6 + (i * inner) / (n - 1));
    const scale = (a) => (v) => top + h - ((v - a.min) / (a.max - a.min)) * h;
    const Y = scale(p.axis), Yb = b ? scale(b) : Y;
    t.forEach((v, k) => { if (small && k && k < t.length - 1) return; line('ch-grid', x0, Y(v), x1, Y(v)); text(tl[k], x0 - 5, Y(v) - 10, 'ch-muted', 'end'); if (b) text(bl[k], x1 + 5, Y(v) - 10, 'ch-muted'); });
    const half = inner / Math.max(1, n - 1) / 2;
    for (const m of (p.marks || []).filter((m) => m.from)) { const a = Math.max(x0, X(m.from - 1) - half), b = Math.min(x1, X(m.to - 1) + half); add('rect', 'ch-band', { x: a, y: top, width: b - a, height: h }); bracket(a, b, top); }
    line('ch-axis', x0, top + h, x1, top + h); line('ch-axis', x0, top, x0, top + h); if (b) line('ch-axis', x1, top, x1, top + h);
    for (const r of p.refs || []) line(`ch-ref ch-ref-${r.role}`, x0, Y(r.at), x1, Y(r.at));
    const cut = (p.marks || []).find((m) => m.after); if (cut) line('ch-break', X(cut.after - 1) + half, top, X(cut.after - 1) + half, top + h);
    for (const [j, s] of p.series.entries()) {
      const Ys = j === 1 ? Yb : Y;
      let run = []; const flush = () => { if (run.length > 1) poly(`ch-line ch-line-${s.look}`, run); run = []; };
      s.values.forEach((v, i) => { if (v === null) flush(); else run.push([X(i), Ys(v)]); if (cut && cut.after === i + 1) flush(); }); flush();
      const alone = (i) => (i === 0 || s.values[i - 1] === null || (cut && cut.after === i)) && (i === n - 1 || s.values[i + 1] === null || (cut && cut.after === i + 1));
      s.values.forEach((v, i) => { if (v !== null && (!small || n <= 12 || alone(i))) dot(X(i), Ys(v), s.look); });
    }
    for (const m of atMarks(p)) for (const i of m.at) ring(m.n, X(i - 1), Y(p.series[(m.series || 1) - 1].values[i - 1]));
    y = top + h + 4;
    if (bottomX) {
      const xs = Array.from({ length: n }, (_, i) => (p.x.labels ? say(p.x.labels[i]) : String(p.x.from + i)));
      const need = Math.max(...xs.map(wid)) + 6; const every = small ? n - 1 || 1 : [1, 2, 3, 4, 5, 6, 8, 10, 12, 24].find((k) => (k * inner) / Math.max(1, n - 1) >= need) || 24;
      xs.forEach((s, i) => { if (i % every === 0) text(s, Math.min(X(i), ox + w - wid(s) / 2), y, 'ch-muted', 'middle'); });
      y += LH; if (p.x.title && !small) { text(say(p.x.title), (x0 + x1) / 2, y, 'ch-muted', 'middle'); y += LH; }
    }
    y += 4;
  }
  function barPlot(p, ox, w, small) { // lying bars
    const sg = isSigned(p), t = ticksOf(p.axis), tl = t.map((v) => num(p, v, sg)); const k = p.series.length;
    const vals = (i) => p.series.map((s) => num(p, s.values[i], sg)).join(' / ');
    const beside = small || (k === 1 && p.x.labels.every((l) => l.nl.length <= 7 && l.en.length <= 7));
    const pad = Math.ceil(Math.max(...tl.map(wid)) / 2) + 1;
    const x0 = ox + (beside ? Math.max(pad, Math.max(...p.x.labels.map((l) => wid(say(l)))) + 8) : pad);
    const x1 = ox + w - (beside && !small ? Math.max(pad, Math.max(...p.x.labels.map((_, i) => wid(vals(i)))) + 8) : pad);
    const X = (v) => x0 + ((v - p.axis.min) / (p.axis.max - p.axis.min)) * (x1 - x0); const base = X(p.cut ? (p.axis.max < 0 ? p.axis.max : p.axis.min) : 0);
    const bh = k === 1 ? 14 : 11, body = k * bh + (k - 1) * 2, rowH = beside ? Math.max(LH, body) + 4 : LH + 4 + body + 8, top = y, bottom = top + p.x.labels.length * rowH;
    t.forEach((v, i) => { if (small && i && i < t.length - 1 && v !== 0) return; line('ch-grid', X(v), top, X(v), bottom); if (!(small && v === 0 && i && i < t.length - 1)) text(tl[i], X(v), bottom + 2, 'ch-muted', 'middle'); });
    p.x.labels.forEach((l, i) => {
      const t0 = top + i * rowH, b0 = beside ? t0 + (rowH - body) / 2 : t0 + LH + 4;
      text(say(l), ox, beside ? t0 + 1 : t0, 'ch-halo'); if (!small) text(vals(i), ox + w, beside ? t0 + 1 : t0, 'ch-halo ch-bold', 'end');
      p.series.forEach((s, j) => { const v = X(s.values[i]); bar(Math.min(base, v), b0 + j * (bh + 2), Math.abs(v - base), bh, s.look); });
      line('ch-axis', base, b0 - 3, base, b0 + body + 3);
      for (const r of p.refs || []) casedRef(r, X(r.at), b0 - 3, X(r.at), b0 + body + 3);
      for (const m of atMarks(p)) if (m.at.includes(i + 1)) { const j = (m.series || 1) - 1, v = p.series[j].values[i], d = v < 0 ? -1 : 1; let c = X(v) + d * 11; if (c + 8 > x1 + pad || c - 8 < x0 - pad) c = X(v) - d * 11; const cy = b0 + j * (bh + 2) + bh / 2; if ((c - X(v)) * d > 0) add(m.n === 0 ? 'circle' : 'rect', 'ch-case-fill', m.n === 0 ? { cx: c, cy, r: 7.5 } : { x: c - 7, y: cy - 7, width: 14, height: 14 }); casedRing(m.n, c, cy); }
    });
    y = bottom + LH + 6;
  }
  function columnPlot(p, ox, w, small) { // standing bars, for time
    const sg = isSigned(p), t = ticksOf(p.axis), tl = t.map((v) => num(p, v, sg)), n = p.x.labels.length, k = p.series.length;
    const x0 = ox + Math.max(...tl.map(wid)) + 8, x1 = ox + w - 4, h = small ? 64 : 120; const group = (x1 - x0) / n, bw = Math.min(28, (group * 0.78 - (k - 1) * 2) / k);
    const widest = Math.max(...p.series.flatMap((s) => s.values.map((v) => (v === null ? 0 : wid(num(p, v, sg)))))); const show = !small && widest <= (k === 1 ? group : bw + 2);
    const top = y + (show ? LH : 0); const Y = (v) => top + h - ((v - p.axis.min) / (p.axis.max - p.axis.min)) * h; const base = Y(p.cut ? (p.axis.max < 0 ? p.axis.max : p.axis.min) : 0);
    t.forEach((v, i) => { if (small && i && i < t.length - 1) return; line('ch-grid', x0, Y(v), x1, Y(v)); text(tl[i], x0 - 5, Y(v) - 10, 'ch-muted', 'end'); });
    const below = p.axis.min < 0 ? LH : 0;
    p.x.labels.forEach((l, i) => { const gx = x0 + i * group + (group - k * bw - (k - 1) * 2) / 2;
      p.series.forEach((s, j) => { const v = s.values[i]; if (v === null) return; const yy = Y(v), x = gx + j * (bw + 2); bar(x, Math.min(base, yy), bw, Math.abs(yy - base), s.look); });
      if (!small || i === 0 || i === n - 1) text(say(l), x0 + (i + 0.5) * group, top + h + 4 + (show ? below : 0), 'ch-muted', 'middle'); });
    line('ch-axis', x0, base, x1, base); for (const r of p.refs || []) casedRef(r, x0, Y(r.at), x1, Y(r.at));
    p.x.labels.forEach((_, i) => p.series.forEach((s, j) => { // numbers and rings last, so no line runs through them
      const v = s.values[i]; if (v === null) return;
      const yy = Y(v), neg = v < 0, x = x0 + i * group + (group - k * bw - (k - 1) * 2) / 2 + j * (bw + 2) + bw / 2;
      if (show) text(num(p, v, sg), x, neg ? yy + 1 : yy - LH, 'ch-halo ch-bold', 'middle');
      const c = Math.abs(yy - base) >= 24 ? base + (neg ? 11 : -11) : neg && p.axis.max > 0 ? base - 11 : neg ? yy + (show ? LH : 0) + 10 : yy - (show ? LH : 0) - 10;
      for (const m of atMarks(p)) if ((m.series || 1) - 1 === j && m.at.includes(i + 1)) casedRing(m.n, x, c);
    }));
    y = top + h + 4 + LH + (show ? below : 0) + 4;
  }
  function dotPlot(p, ox, w, small) { // one dot per case, stacked where they would touch
    const t = ticksOf(p.axis), tl = t.map((v) => num(p, v)), pad = Math.ceil(Math.max(...tl.map(wid)) / 2) + 1, x0 = ox + pad, x1 = ox + w - pad;
    const X = (v) => x0 + ((v - p.axis.min) / (p.axis.max - p.axis.min)) * (x1 - x0); const levels = [], placed = [];
    p.series.flatMap((s, j) => s.values.map((v, i) => ({ v, look: s.look, j, i }))).sort((a, b) => a.v - b.v || a.j - b.j || a.i - b.i).forEach((d) => { let l = 0; while (levels[l] !== undefined && X(d.v) - levels[l] < 9) l += 1; levels[l] = X(d.v); placed.push({ ...d, l }); });
    const h = Math.max(36, levels.length * 9 + 14), base = y + h;
    t.forEach((v, i) => { line('ch-tick', X(v), base, X(v), base + 4); if (!small || !i || i === t.length - 1) text(tl[i], X(v), base + 4, 'ch-muted', 'middle'); });
    line('ch-axis', x0, base, x1, base); for (const r of p.refs || []) line(`ch-ref ch-ref-${r.role}`, X(r.at), y, X(r.at), base);
    for (const d of placed) { const cy = base - 6 - d.l * 9; add('circle', `ch-case-dot ch-dot-${d.look}`, { cx: X(d.v), cy, r: 4 }); for (const m of atMarks(p)) if ((m.series || 1) - 1 === d.j && m.at.includes(d.i + 1)) ring(m.n, X(d.v), cy); }
    y = base + 4 + LH + 4;
  }
  function funnelPlot(p, ox, w) { // one dot per site at its size and rate; straight lines between the limits of the sizes
    const t = ticksOf(p.axis), tl = t.map((v) => num(p, v)), f = funnelOf(p);
    const x0 = ox + Math.max(...tl.map(wid)) + 8, x1 = ox + w - wid(String(p.x.max)) / 2 - 4, h = p.h, top = y; // the last number stands centred under the end
    const X = (n) => x0 + ((n - p.x.min) / (p.x.max - p.x.min)) * (x1 - x0);
    const Y = (v) => top + h - ((v - p.axis.min) / (p.axis.max - p.axis.min)) * h;
    t.forEach((v, k) => { line('ch-grid', x0, Y(v), x1, Y(v)); text(tl[k], x0 - 5, Y(v) - 10, 'ch-muted', 'end'); });
    line('ch-axis', x0, top + h, x1, top + h); line('ch-axis', x0, top, x0, top + h);
    line('ch-ref ch-ref-average', x0, Y(f.rate), x1, Y(f.rate));
    const sizes = [...new Map(f.sites.map((s) => [s.n, s])).values()].sort((a, b) => a.n - b.n);
    for (const side of ['lo', 'hi']) poly('ch-ref ch-ref-limit ch-curve', sizes.map((s) => [X(s.n), Y(s[side])]));
    for (const s of f.sites) add('circle', `ch-case-dot ch-dot-${p.series[0].look}`, { cx: X(s.n), cy: Y(s.rate), r: 4 });
    for (const m of atMarks(p)) for (const i of m.at) ring(m.n, X(f.sites[i - 1].n), Y(f.sites[i - 1].rate));
    for (const v of ticksOf(p.x)) { const s = String(v); line('ch-tick', X(v), top + h, X(v), top + h + 4); text(s, X(v), top + h + 4, 'ch-muted', 'middle'); }
    y = top + h + 4 + LH;
    text(say(p.x.title), (x0 + x1) / 2, y, 'ch-muted', 'middle'); y += LH + 4;
  }
  function bulletPlot(p, ox, w) { // per row: quiet bands, a thin bar from zero and the target across them
    const t = ticksOf(p.axis), tl = t.map((v) => num(p, v)), bands = bandsOf(p), pad = Math.ceil(Math.max(...tl.map(wid)) / 2) + 1;
    const x0 = ox + pad, x1 = ox + w - pad, X = (v) => x0 + ((v - p.axis.min) / (p.axis.max - p.axis.min)) * (x1 - x0);
    const high = 24, rowH = LH + 4 + high + 8, top = y, bottom = top + p.x.labels.length * rowH;
    p.x.labels.forEach((l, i) => {
      const t0 = top + i * rowH, b0 = t0 + LH + 4, v = p.series[0].values[i];
      text(say(l), ox, t0); text(num(p, v), ox + w, t0, 'ch-bold', 'end');
      bands.forEach((b, k) => add('rect', `ch-shade ch-shade-${shadeOf(p, k)}`, { x: X(b.from), y: b0, width: X(b.to) - X(b.from), height: high }));
      for (const b of bands.slice(1)) line('ch-edge', X(b.from), b0, X(b.from), b0 + high);
      add('rect', 'ch-case', { x: x0, y: b0 + 8, width: X(v) - x0, height: 8 }); // the bar is too close in tone to the strongest shade
      bar(x0, b0 + 8, X(v) - x0, 8, p.series[0].look);
      line('ch-axis', x0, b0, x0, b0 + high);
      for (const r of p.refs) casedRef(r, X(r.at), b0 + 2, X(r.at), b0 + high - 2);
    });
    t.forEach((v, i) => { line('ch-tick', X(v), bottom - 8, X(v), bottom - 4); text(tl[i], X(v), bottom - 4, 'ch-muted', 'middle'); });
    y = bottom - 4 + LH + 6;
  }
  const PLOT = { bullet: bulletPlot, line: linePlot, bars: barPlot, columns: columnPlot, dots: dotPlot, funnel: funnelPlot };
  const unitFirst = (p) => p.type === 'line' || p.type === 'columns' || p.type === 'funnel';

  // the key: a sample and its name per row
  const drawKey = (rows) => { for (const e of rows) { const cy = y + LH / 2 + 2; const ls = wrap(e.label, 30);
    if (e.look) { if (e.type === 'line') lineSample(2, cy, e.look); else if (e.type === 'dots' || e.type === 'funnel') add('circle', `ch-case-dot ch-dot-${e.look}`, { cx: 16, cy, r: 4 }); else bar(2, cy - 6, 28, 12, e.look); }
    else if (e.shade) add('rect', `ch-shade ch-shade-${e.shade} ch-shade-key`, { x: 2, y: cy - 7, width: 28, height: 14 });
    else if (e.upright) line(`ch-ref ch-ref-${e.role}`, 16, cy - 8, 16, cy + 8);
    else if (e.role) line(`ch-ref ch-ref-${e.role}`, 2, cy, 30, cy);
    else if (e.ring !== undefined) ring(e.ring, 16, cy); else if (e.band) bracket(4, 28, cy - 3); else line('ch-break', 16, cy - 8, 16, cy + 8);
    ls.forEach((l, i) => text(l, 38, y + i * LH)); y += ls.length * LH + 2; } };

  const panels = panelsOf(pic); const many = !!pic.panels; const shared = sharedKey(pic, lang); const own = many && !shared;
  const title = wrap(say(pic.title), 34); title.forEach((l) => { text(l, 0, y, 'ch-bold'); y += LH; }); y += 8;
  if (pic.small) {
    const cw = (CHART_W - GAP) / 2;
    for (let i = 0; i < panels.length; i += 2) { const top = y; let end = y;
      panels.slice(i, i + 2).forEach((p, c) => { y = top; const ox = c * (cw + GAP); text(say(p.title), ox, y); y += LH + 10; PLOT[p.type](p, ox, cw, true, true); end = Math.max(end, y); }); y = end + 8; }
  } else panels.forEach((p, i) => {
    if (many) { for (const l of wrap(say(p.title), 34)) { text(l, 0, y); y += LH; } y += 2; }
    const unit = !p.badAxis && p.axis.unit && say(p.axis.unit); if (unit && unitFirst(p)) { text(unit, 0, y, 'ch-muted'); y += LH; } y += p.type === 'bullet' ? 4 : unitFirst(p) ? 8 : 2;
    PLOT[p.type]({ ...p, h: many ? 84 : 132 }, 0, CHART_W, false, true);
    if (unit && !unitFirst(p)) { text(unit, CHART_W / 2, y - 6, 'ch-muted', 'middle'); y += LH - 2; }
    if (own) drawKey(keyRows(p, lang)); if (i < panels.length - 1) y += 8; });
  if (!own) drawKey(shared || keyRows(panels[0], lang));
  return { w: CHART_W, h: Math.ceil(y + 2), items };
}

const NS = 'http://www.w3.org/2000/svg';
export function chartSvg(pic, lang, label) {
  const { w, h: high, items } = chartLayout(pic, lang);
  const el = (tag, attrs, text) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v)); if (text !== undefined) n.textContent = text; return n; };
  const svg = el('svg', { class: 'chart-svg', viewBox: `0 0 ${w} ${high}`, role: 'img', 'aria-label': label });
  for (const it of items) svg.append(el(it.tag, it.attrs, it.text));
  return svg;
}
// In a lesson: the drawing with the writer's alt text, and the numbers in a fold for everyone.
export const chartFigure = (t, pic, lang, alt) => h('figure', { class: 'picture chart' }, chartSvg(pic, lang, alt),
  h('details', { class: 'chart-numbers' }, h('summary', {}, t('chartNumbers')), ...chartText(t, pic, lang).map((s) => h('p', { class: 'small' }, s))));
// With a question: the drawing says only that the numbers follow, and they follow as text for a screen reader.
export const questionChart = (t, q, lang) => (q.chartPic ? h('figure', { class: 'picture chart' }, chartSvg(q.chartPic, lang, t('chartInQuestion')),
  h('div', { class: 'sr' }, ...chartText(t, q.chartPic, lang).map((s) => h('p', {}, s)))) : null);
// After the answer: the same chart in a fold.
export const chartAgain = (t, q, lang) => (q.chartPic ? h('details', { class: 'chart-numbers chart-again' }, h('summary', {}, t('chartAgain')), questionChart(t, q, lang)) : null);

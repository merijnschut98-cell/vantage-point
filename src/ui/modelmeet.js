// The drawings of the model cards about meetings and workshops (pm.formats): a one-page format with its own layout, a log
// with rows, a calendar, a room, two circles and the like. Same pencil and rules as modelshapes.js.
import { need, el, path, line, rect, arrow, wrap, text } from './modeldraw.js';

const B = 'mc-b';
const S = { cls: 'mc-s', font: 13 };
const dot = (x, y, r, cls) => el('circle', { class: cls, cx: x, cy: y, r });
const diamond = (x, y, r, cls) => path(`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`, cls);
const rules = (x, y, w, n) => Array.from({ length: n }, (_, i) => line(x, y + i * 11, x + (i === n - 1 ? w * 0.6 : w), y + i * 11, 'mc-rule'));
const person = (x, y, cls = 'mc-head-m') => [dot(x, y, 6, cls), path(`M${x - 9} ${y + 18}Q${x} ${y + 2} ${x + 9} ${y + 18}`, 'mc-frame')];

// What stands on a page under a heading, as little as needed to show its shape: [nodes, height].
const SKETCH = {
  one: (x, y, w) => [[rect(x, y + 4, w, 14, 'mc-node-on', 3)], 24],
  lines: (x, y, w) => [rules(x, y + 8, w, 3), 38],
  split: (x, y, w) => [[path(`M${x} ${y + 9}l4 4l8 -9M${x} ${y + 29}l8 8M${x + 8} ${y + 29}l-8 8`, 'mc-ladder'), line(x + 18, y + 10, x + w, y + 10, 'mc-rule'), line(x + 18, y + 33, x + w * 0.8, y + 33, 'mc-rule')], 42],
  people: (x, y, w) => [[0, 1, 2].flatMap((i) => [...person(x + 10 + i * 28, y + 10, i ? 'mc-head-m' : 'mc-head')]), 36],
  beat: (x, y, w) => [[line(x, y + 22, x + w, y + 22, 'mc-axis'), ...[0, 1, 2, 3, 4].map((i) => line(x + 8 + i * ((w - 16) / 4), y + 10, x + 8 + i * ((w - 16) / 4), y + 30, 'mc-spine'))], 36],
  blocks: (x, y, w) => {
    const parts = [0.18, 0.25, 0.16, 0.16, 0.25];
    let at = x;
    return [parts.map((p, i) => { const r = rect(at, y + 4, p * w - 2, 20, i % 2 ? 'mc-cell' : 'mc-node-on', 2); at += p * w; return r; }), 30];
  },
  actions: (x, y, w) => [[0, 1, 2].flatMap((i) => [dot(x + 5, y + 10 + i * 20, 4, 'mc-head'), line(x + 16, y + 10 + i * 20, x + w - 110, y + 10 + i * 20, 'mc-rule'), rect(x + w - 100, y + 3 + i * 20, 46, 14, 'mc-ext', 3), rect(x + w - 48, y + 3 + i * 20, 46, 14, 'mc-cell', 3)]), 60],
};

// One page with headings, and under each a sketch of what goes there. half: two of these stand beside each other.
export function paperpage(m, L) {
  const out = [];
  let y = 40;
  let pair = null; // the height of a left half that still waits for its right one
  for (const b of m.blocks) {
    need(SKETCH[b.sketch], `no sketch ${b.sketch}`);
    const x = b.half && pair !== null ? 154 : 14;
    const w = b.half ? 130 : 272;
    const lines = wrap(L(b.head), w, 14).length;
    out.push(...text(x, y + 14, L(b.head), { width: w, anchor: 'start', cls: B, from: 'top' }));
    const [nodes, h] = SKETCH[b.sketch](x, y + 4 + lines * 17, w);
    out.push(...nodes);
    const tall = 4 + lines * 17 + h + 10;
    if (b.half && pair === null) { pair = tall; continue; }
    y += pair === null ? tall : Math.max(pair, tall);
    pair = null;
  }
  need(pair === null, 'a half without its other half');
  return [[rect(2, 2, 296, y + 2, 'mc-frame', 4), ...text(14, 22, L(m.title), { width: 270, anchor: 'start', cls: 'mc-big' }), line(14, 38, 286, 38, 'mc-thin'), ...out], y + 6];
}

// A log of rows under column names. A mark is true (a tick), false (a cross), '' (still open) or a short number.
export function logsheet(m, L) {
  const xs = m.widths.reduce((a, w) => [...a, a[a.length - 1] + w], [2]);
  need(xs[xs.length - 1] <= 298 && m.heads.length === m.widths.length, 'columns do not fit');
  const out = [];
  m.heads.forEach((h, i) => out.push(...text(xs[i] + (i ? m.widths[i] / 2 : 4), 22, L(h), { width: m.widths[i] - 4, anchor: i ? 'middle' : 'start', cls: 'mc-b mc-s', font: 13 })));
  out.push(line(2, 44, 298, 44, 'mc-stop'));
  m.rows.forEach((r, k) => {
    const y = 46 + k * 46;
    need(r.marks.length === m.widths.length - 1, 'a row with too few or too many marks');
    if (r.flag) out.push(rect(2, y + 2, 296, 42, 'mc-ext', 4));
    out.push(...text(8, y + 23, L(r.name), { width: m.widths[0] - 8, anchor: 'start', ...S }));
    r.marks.forEach((c, i) => {
      const cx = xs[i + 1] + m.widths[i + 1] / 2;
      if (c === true) out.push(path(`M${cx - 7} ${y + 23}l5 5l9 -10`, 'mc-ladder'));
      else if (c === false) out.push(path(`M${cx - 5} ${y + 18}l10 10M${cx + 5} ${y + 18}l-10 10`, 'mc-axis'));
      else if (c === '') out.push(line(cx - 16, y + 30, cx + 16, y + 30, 'mc-lost'));
      else out.push(...text(cx, y + 23, String(c), { width: m.widths[i + 1], cls: B }));
    });
    out.push(line(2, y + 46, 298, y + 46, 'mc-thin'));
  });
  let y = 46 + m.rows.length * 46;
  if (m.weeks) {
    out.push(...text(2, y + 22, L(m.weeks), { width: 290, anchor: 'start', cls: B }), line(8, y + 50, 292, y + 50, 'mc-axis'));
    for (let i = 1; i <= 4; i++) out.push(dot(8 + i * 70, y + 50, 7, 'mc-head'));
    y += 62;
  }
  return [out, y + 2];
}

// Months across, a kind of meeting on each line, a mark where it takes place.
export function meetcal(m, L) {
  const x = (week) => 6 + (week - 0.5) * 12;
  const out = [];
  for (let i = 0; i < 6; i++) out.push(...text(6 + i * 48 + 24, 14, String(i + 1), { width: 40, cls: B }), line(6 + i * 48, 28, 6 + i * 48, 300, 'mc-thin'));
  out.push(line(294, 28, 294, 300, 'mc-thin'));
  m.rows.forEach((r, i) => {
    const y = 34 + i * 66;
    need(r.weeks.every((w) => w >= 1 && w <= 24), 'a week outside the six months');
    out.push(rect(6, y, 288, 24, 'mc-gap', 3), ...text(10, y + 12, L(r.name), { width: 270, anchor: 'start', cls: B }));
    out.push(line(6, y + 44, 294, y + 44, 'mc-lost'));
    r.weeks.forEach((w) => out.push(r.big ? diamond(x(w), y + 44, 9, 'mc-node-on') : rect(x(w) - 3, y + 36, 6, 16, 'mc-head', 2)));
  });
  return [out, 34 + m.rows.length * 66 + 2];
}

// The same stretch of time four times, with the beat of each kind of meeting on it.
export function rhythm(m, L) {
  need(m.rows.length === 4, 'rows: four');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 70;
    out.push(...text(2, y + 12, L(r.name), { width: 180, anchor: 'start', cls: B }), ...text(298, y + 12, L(r.job), { width: 110, anchor: 'end', cls: 'mc-m mc-s', font: 13 }));
    out.push(line(8, y + 44, 292, y + 44, 'mc-axis'));
    r.at.forEach((p) => out.push(r.marks ? diamond(8 + p * 2.84, y + 44, 9, 'mc-node-on') : line(8 + p * 2.84, y + 32, 8 + p * 2.84, y + 56, 'mc-spine')));
  });
  return [out, 278];
}

// Who has to be there and who is there: two circles that only partly cover each other.
export function twocircles(m, L) {
  const out = [...text(62, 16, L(m.needed), { width: 130, cls: B }), ...text(238, 16, L(m.present), { width: 130, cls: B })];
  out.push(el('circle', { class: 'mc-ext-solid', cx: 108, cy: 130, r: 96 }), el('circle', { class: 'mc-frame', cx: 192, cy: 130, r: 96 }));
  [[60, 100], [46, 150]].forEach(([x, y]) => out.push(...person(x, y, 'mc-head')));
  [[140, 90], [160, 118], [140, 150]].forEach(([x, y]) => out.push(...person(x, y, 'mc-head-m')));
  [[236, 100], [252, 152]].forEach(([x, y]) => out.push(...person(x, y, 'mc-head-m')));
  out.push(path('M56 176V246', 'mc-lost'), ...text(56, 262, L(m.missing), { width: 108, cls: B }), path('M244 176V246', 'mc-lost'), ...text(244, 262, L(m.extra), { width: 108, cls: B }));
  return [out, 288];
}

// A room from above: paper on the wall with who writes, who leads standing in front of the group, and who decides among them.
export function floorroom(m, L) {
  const out = [rect(2, 2, 296, 300, 'mc-frame', 4), rect(60, 8, 180, 16, 'mc-cell-on', 2)];
  out.push(...person(214, 46, 'mc-head'), ...text(214, 82, L(m.scribe), { width: 110, cls: B }));
  out.push(...person(90, 82, 'mc-head'), ...text(90, 118, L(m.lead), { width: 110, cls: B }));
  [[60, 178], [92, 210], [134, 228], [182, 228], [222, 210]].forEach(([x, y]) => out.push(...person(x, y)));
  out.push(dot(252, 178, 17, 'mc-ext'), ...person(252, 176, 'mc-head'), ...text(232, 142, L(m.owner), { width: 126, cls: B }));
  out.push(...text(150, 272, L(m.group), { width: 250, cls: 'mc-m' }));
  return [out, 304];
}

// Above, one voice and the rest waiting in line; below, everyone writing at once.
export function onevoice(m, L) {
  const out = [...text(2, 14, L(m.turns), { width: 290, anchor: 'start', cls: B })];
  out.push(...person(30, 56, 'mc-head'), rect(52, 32, 118, 34, 'mc-cell-on', 17), path('M60 62L48 70L76 66Z', 'mc-node-on'), ...text(111, 49, L(m.talks), { width: 112, cls: 'mc-b mc-on' }));
  for (let i = 0; i < 6; i++) out.push(...person(34 + i * 46, 102, 'mc-head-m'));
  out.push(...text(150, 140, L(m.wait), { width: 280, cls: 'mc-m' }), line(2, 164, 298, 164, 'mc-thin'), ...text(2, 186, L(m.write), { width: 290, anchor: 'start', cls: B }));
  for (let i = 0; i < 6; i++) {
    const x = 34 + i * 46;
    out.push(...person(x, 214, 'mc-head'), rect(x - 17, 242, 34, 34, 'mc-ext', 3), line(x - 11, 252, x + 11, 252, 'mc-rule'), line(x - 11, 262, x + 6, 262, 'mc-rule'));
  }
  return [out, 280];
}

// Loose notes above, the same notes in three heaps with a name below.
export function noteheaps(m, L) {
  need(m.groups.length === 3, 'groups: three');
  const note = (x, y, cls) => [rect(x, y, 34, 28, cls, 2), line(x + 6, y + 10, x + 28, y + 10, 'mc-rule'), line(x + 6, y + 18, x + 22, y + 18, 'mc-rule')];
  const out = [...text(150, 14, L(m.loose), { width: 280, cls: B })];
  [[12, 34, 0], [66, 56, 1], [112, 30, 2], [162, 52, 0], [208, 32, 1], [252, 60, 2], [30, 86, 2], [130, 84, 1], [220, 92, 0]].forEach(([x, y, g]) => out.push(...note(x, y, ['mc-cell', 'mc-ext', 'mc-zone'][g])));
  out.push(path('M150 126V150', 'mc-arc'), arrow(150, 160, 0, 1));
  m.groups.forEach((g, i) => {
    const x = 2 + i * 100;
    out.push(rect(x, 170, 96, 34, 'mc-cell-on', 4), ...text(x + 48, 187, L(g), { width: 90, cls: 'mc-b mc-on' }));
    for (let j = 0; j < 3; j++) out.push(...note(x + 31 + (j % 2) * 8 - 4, 212 + j * 32, ['mc-cell', 'mc-ext', 'mc-zone'][i]));
  });
  return [out, 308];
}

// What the group makes goes to the owner, and an answer comes back.
export function closing(m, L) {
  const out = [rect(2, 84, 104, 92, 'mc-cell', 8), ...text(54, 150, L(m.group), { width: 96, cls: B }), ...[28, 54, 80].flatMap((x) => person(x, 104))];
  out.push(rect(194, 84, 104, 92, 'mc-cell-on', 8), ...text(246, 150, L(m.owner), { width: 96, cls: 'mc-b mc-on' }), dot(246, 104, 6, 'mc-head-bone'));
  out.push(path('M62 80C80 30 220 30 240 76', 'mc-curve'), arrow(242, 82, 0.4, 1), ...text(150, 20, L(m.out), { width: 280, cls: B }));
  out.push(path('M240 180C220 232 80 232 62 186', 'mc-curve'), arrow(58, 178, -0.4, -1), ...text(150, 246, L(m.back), { width: 280, cls: B }));
  out.push(...text(150, 276, L(m.both), { width: 290, cls: 'mc-m' }));
  return [out, 300];
}

// A cut through the organisation: layers from top to bottom, people picked from each, and one from before or after.
export function crosscut(m, L) {
  need(m.rows.length === 4, 'rows: four');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 62;
    out.push(rect(2, y, 210, 56, 'mc-cell', 4), ...text(10, y + 17, L(r.name), { width: 196, anchor: 'start', cls: B }));
    for (let j = 0; j < r.all; j++) out.push(...person(20 + j * 28, y + 34, j < r.picked ? 'mc-head' : 'mc-head-m'), ...(j < r.picked ? [el('circle', { class: 'mc-range', cx: 20 + j * 28, cy: y + 41, r: 13 })] : []));
  });
  out.push(rect(222, 2, 76, 242, 'mc-ext', 4), ...text(260, 70, L(m.beside), { width: 70, cls: B }), ...person(260, 170, 'mc-head'), el('circle', { class: 'mc-range', cx: 260, cy: 177, r: 15 }));
  return [out, 250];
}

// Themes as bars, the number of people who named each, and one sentence in their own words with the largest.
export function themebars(m, L) {
  need(m.themes.every((t, i) => !i || m.themes[i - 1].count >= t.count), 'largest first');
  const out = [...text(2, 14, L(m.head), { width: 290, anchor: 'start', cls: B })];
  let y = 30;
  m.themes.forEach((t, i) => {
    need(t.count <= m.of, 'more than were asked');
    out.push(...text(2, y + 12, L(t.name), { width: 200, anchor: 'start' }), ...text(298, y + 12, `${t.count} / ${m.of}`, { anchor: 'end', cls: B }), rect(2, y + 24, 296 * (t.count / m.of), 16, i ? 'mc-cell' : 'mc-node-on', 3));
    y += 48;
    if (!i) {
      out.push(rect(14, y, 276, 40, 'mc-ext', 8), ...text(152, y + 20, L(m.quote), { width: 264, ...S }));
      y += 50;
    }
  });
  return [out, y + 2];
}

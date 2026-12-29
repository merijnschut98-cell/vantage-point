// The drawings of world.power, first half: The Hague and the EU. The second half (forms of government, votes, war and the
// news) is in modelpower2.js. Same pencil and rules as modelshapes.js: data in, plain nodes out. No flags, no faces.
import { need, r1, el, path, line, rect, arrow, wrap, text } from './modeldraw.js';

export const S = { font: 13 };
export const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
// A person without a face: a head and shoulders.
export const person = (x, y, cls = 'mc-head-m') => [dot(x, y - 8, 5, cls), path(`M${x - 9} ${y + 10}q0 -13 9 -13t9 13Z`, cls)];
// A tick as a filled shape, light on a filled seat or block.
export const tick = (x, y) => path(`M${x - 9} ${y}l3 -3l4 4l9 -10l3 3l-12 13Z`, 'mc-head-bone');
export const down = (x, y1, y2, cls = 'mc-arc', head = 'mc-head') => [line(x, y1, x, y2 - 7, cls), arrow(x, y2, 0, 1, head, 10)];
const paper = (x, y, w, h, rows) => [rect(x, y, w, h, 'mc-gap', 3), rect(x, y, w, h, 'mc-frame', 3), ...rows.map((n, i) => line(x + 6, y + 9 + i * 8, x + 6 + (w - 12) * n, y + 9 + i * 8, 'mc-rule'))];

// The seats of a parliament as a half circle, the coalition in colour, between the voters and the cabinet.
export function pwseats(m, L) {
  need(m.total === 150 && m.coalition > 75 && m.coalition < 120, 'total: 150, coalition: a majority');
  const rows = [58, 75, 92, 109, 126];
  const sum = rows.reduce((a, b) => a + b, 0);
  const counts = rows.map((r) => Math.round((m.total * r) / sum));
  counts[4] += m.total - counts.reduce((a, b) => a + b, 0);
  const seats = [];
  rows.forEach((r, i) => { for (let k = 0; k < counts[i]; k++) seats.push({ a: Math.PI * (1 - k / (counts[i] - 1)), r }); });
  seats.sort((p, q) => q.a - p.a || p.r - q.r);
  const cy = 212;
  const out = [rect(2, 2, 296, 34, 'mc-node'), ...person(26, 20), ...text(160, 19, L(m.voters), { width: 250, cls: 'mc-b' }), ...down(150, 38, 62)];
  seats.forEach((s, i) => out.push(dot(150 + Math.cos(s.a) * s.r, cy - Math.sin(s.a) * s.r, 3.6, i < m.coalition ? 'mc-head' : 'mc-head-m')));
  out.push(...text(150, cy - 18, `${m.total}`, { cls: 'mc-big' }), ...text(150, cy + 2, L(m.chamber), { width: 100, cls: 'mc-m' }));
  out.push(dot(10, 232, 5, 'mc-head'), ...text(20, 232, L(m.with), { width: 150, anchor: 'start', cls: 'mc-b' }));
  out.push(dot(190, 232, 5, 'mc-head-m'), ...text(200, 232, L(m.without), { width: 100, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(150, 256, `${L(m.half)}: ${Math.floor(m.total / 2) + 1}`, { width: 280, cls: 'mc-m' }));
  out.push(...down(150, 268, 292), rect(20, 294, 260, 46, 'mc-cell-on'), ...text(150, 317, L(m.cabinet), { width: 240, cls: 'mc-b mc-on' }));
  return [out, 342];
}

// The road of a law, from top to bottom: each station has its own sign, and between passing and starting is a gap.
export function pwroad(m, L) {
  const at = [2, 56, 110, 168, 232, 320];
  const out = [line(28, 24, 28, 252, 'mc-arc'), line(28, 252, 28, 320, 'mc-dash'), arrow(28, 322, 0, 1, 'mc-head-on', 11)];
  const sign = (y, kids) => out.push(rect(8, y, 40, 40, 'mc-gap', 8), rect(8, y, 40, 40, 'mc-frame', 8), ...kids);
  const name = (y, label, note) => {
    out.push(...text(60, y + (note ? 11 : 20), L(label), { width: 238, anchor: 'start', cls: 'mc-b' }));
    if (note) out.push(...text(60, y + 31, L(note), { width: 238, anchor: 'start', cls: 'mc-m' }));
  };
  const arc = (y) => [12, 20, 28, 36, 44].map((x, i) => dot(x, y + [30, 20, 15, 20, 30][i], 3, 'mc-head'));
  sign(at[0], paper(17, at[0] + 6, 22, 28, [1, 0.7, 1])); name(at[0], m.ministry);
  sign(at[1], [path(`M16 ${at[1] + 10}h24v15h-12l-7 7v-7h-5Z`, 'mc-node-on')]); name(at[1], m.advice);
  sign(at[2], arc(at[2])); name(at[2], m.second, m.change);
  sign(at[3] + 4, arc(at[3] + 4)); name(at[3] + 4, m.first, m.yesno);
  sign(at[4], [...paper(14, at[4] + 7, 13, 26, [1, 1]), ...paper(29, at[4] + 7, 13, 26, [1, 1])]); name(at[4], m.gazette);
  out.push(...text(60, 297, L(m.wait), { width: 230, anchor: 'start', cls: 'mc-m' }));
  sign(at[5] + 4, [rect(16, at[5] + 14, 24, 22, 'mc-node-on', 3), line(16, at[5] + 21, 40, at[5] + 21, 'mc-thin')]); name(at[5] + 4, m.start);
  return [out, 366];
}

// A house with three floors, and the pumping station of the water boards beside it.
export function pwhouse(m, L) {
  const out = [path('M8 92L106 18L204 92Z', 'mc-cell-on'), ...text(106, 70, L(m.roof), { width: 150, cls: 'mc-b mc-on' })];
  m.floors.forEach((f, i) => {
    const y = 96 + i * 62;
    out.push(rect(20, y, 172, 58, i === 0 ? 'mc-node' : 'mc-cell', 3));
    for (const x of [32, 162]) out.push(rect(x, y + 18, 18, 22, 'mc-gap', 2), rect(x, y + 18, 18, 22, 'mc-frame', 2));
    out.push(...text(106, y + 29, L(f), { width: 110, cls: 'mc-b' }));
  });
  out.push(path('M218 240V200l34 -24 34 24v40Z', 'mc-node'), dot(252, 216, 12, 'mc-frame'), path('M252 204v24M240 216h24', 'mc-frame'));
  out.push(...text(248, 144, L(m.water), { width: 100, cls: 'mc-b' }), path('M208 262q11 -8 22 0t22 0t22 0t22 0', 'mc-wave'), path('M208 274q11 -8 22 0t22 0t22 0t22 0', 'mc-wave'));
  out.push(line(8, 284, 292, 284, 'mc-axis'), ...text(150, 304, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, 320];
}

// A funnel: many possible coalitions narrow, step by step, to one cabinet.
export function pwfunnel(m, L) {
  need(m.stages.length === 3, 'stages: three');
  const out = [...text(150, 14, L(m.from), { width: 280, cls: 'mc-m' })];
  const half = [146, 122, 98, 74];
  for (let i = 0; i < 9; i++) out.push(dot(30 + i * 30, 36, 6, i % 2 ? 'mc-head-m' : 'mc-head'));
  m.stages.forEach((s, i) => {
    const y = 52 + i * 78;
    const [a, b] = [half[i], half[i + 1]];
    out.push(path(`M${150 - a} ${y}H${150 + a}L${150 + b} ${y + 72}H${150 - b}Z`, 'mc-node'));
    out.push(...text(150, y + 20, L(s.name), { width: 2 * b, cls: 'mc-b' }), ...text(150, y + 47, L(s.does), { width: 2 * b - 8, cls: 'mc-s', ...S }));
  });
  out.push(...down(150, 286, 306), rect(76, 308, 148, 44, 'mc-cell-on'), ...text(150, 330, L(m.to), { width: 138, cls: 'mc-b mc-on' }));
  return [out, 354];
}

// Four ways a cabinet ends: from within, against either chamber, or by its own decision.
export function pwfall(m, L) {
  const bolt = (x, y, dx) => path(`M${x} ${y}l${dx} 16l-${dx / 2} -2l${dx} 20`, 'mc-arc');
  const out = [];
  [[2, m.second], [154, m.first]].forEach(([x, label]) => {
    out.push(rect(x, 2, 144, 76, 'mc-node'), ...[0, 1, 2, 3, 4].map((i) => dot(x + 48 + i * 12, [30, 20, 16, 20, 30][i], 4, 'mc-head-m')));
    out.push(...text(x + 72, 56, L(label), { width: 134, cls: 'mc-b' }));
  });
  out.push(bolt(72, 84, 16), bolt(222, 84, -16));
  out.push(rect(52, 128, 196, 96, 'mc-cell-on'), path('M150 128l-10 26l18 20l-16 22l8 28', 'mc-warn'));
  out.push(...text(96, 176, L(m.cabinet), { width: 84, cls: 'mc-b mc-on' }), ...text(204, 176, L(m.inside), { width: 80, cls: 'mc-b mc-on' }));
  out.push(...down(150, 228, 266), rect(52, 268, 196, 48, 'mc-ext-solid'), ...text(150, 292, L(m.own), { width: 184, cls: 'mc-b' }));
  return [out, 318];
}

// A round table with three equal groups of seats; the advice goes down to the cabinet.
export function pwtable(m, L) {
  need(m.groups.length === 3 && m.each === 12, 'three groups of 12');
  const out = [dot(150, 148, 58, 'mc-node'), ...text(150, 148, L(m.middle), { width: 90, cls: 'mc-big' })];
  const cls = ['mc-head', 'mc-head-m', 'mc-head-on'];
  for (let i = 0; i < 36; i++) {
    const a = ((i + 0.5) / 36) * 2 * Math.PI - (5 * Math.PI) / 6 + (Math.floor(i / 12) * 0.08) - 0.08;
    out.push(dot(150 + Math.cos(a) * 76, 148 + Math.sin(a) * 76, 5.4, cls[Math.floor(i / 12)]));
  }
  const spot = [[150, 40], [296, 232], [4, 232]];
  const anchor = ['middle', 'end', 'start'];
  m.groups.forEach((g, i) => out.push(...text(spot[i][0], spot[i][1], `${m.each} ${L(g)}`, { width: 130, anchor: anchor[i], cls: 'mc-b' })));
  out.push(...down(150, 250, 290), ...text(160, 268, L(m.advice), { width: 80, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(70, 292, 160, 40, 'mc-cell-on'), ...text(150, 312, L(m.to), { width: 150, cls: 'mc-b mc-on' }));
  return [out, 334];
}

// Bars that get shorter: the further along the road, the less of the text is still open.
export function pwwindow(m, L) {
  need(m.steps.length === 4, 'steps: four');
  const out = [...text(2, 14, L(m.head), { width: 290, anchor: 'start', cls: 'mc-m' })];
  m.steps.forEach((s, i) => {
    const y = 32 + i * 68;
    const w = 280 - i * 72;
    out.push(rect(2, y + 22, w, 30, i ? 'mc-band' : 'mc-cell-on', 4), ...text(2, y + 10, L(s), { width: 290, anchor: 'start', cls: 'mc-b' }));
  });
  out.push(line(2, 308, 298, 308, 'mc-axis'), arrow(298, 308, 1, 0, 'mc-head-m', 9));
  out.push(...text(2, 328, L(m.early), { width: 130, anchor: 'start', cls: 'mc-b' }), ...text(298, 328, L(m.late), { width: 130, anchor: 'end', cls: 'mc-m' }));
  return [out, 346];
}

// Three rings: who is in the Union, who pays with the euro, who has no passport control. The euro ring lies in the Union.
export const RINGS = { eu: [112, 150, 108], euro: [92, 128, 72], schengen: [196, 196, 100] };
export function pwcircles(m, L) {
  const inside = (p, [x, y, r]) => Math.hypot(p[0] - x, p[1] - y) - r;
  const out = [];
  out.push(dot(RINGS.euro[0], RINGS.euro[1], RINGS.euro[2], 'mc-band'), dot(RINGS.eu[0], RINGS.eu[1], RINGS.eu[2], 'mc-frame'), dot(RINGS.schengen[0], RINGS.schengen[1], RINGS.schengen[2], 'mc-arc'));
  out.push(...text(60, 224, L(m.eu), { width: 60, cls: 'mc-big' }), ...text(86, 80, L(m.euro), { width: 70, cls: 'mc-b' }), ...text(228, 272, L(m.schengen), { width: 90, cls: 'mc-b' }));
  for (const c of m.countries) {
    const p = c.at;
    for (const ring of ['eu', 'euro', 'schengen']) {
      const d = inside(p, RINGS[ring]);
      if (c.partly === ring) need(Math.abs(d) < 6, `${L(c.name)}: on the border of ${ring}`);
      else need(c.in.includes(ring) ? d < -4 : d > 4, `${L(c.name)}: wrong side of ${ring}`);
    }
    out.push(dot(p[0], p[1], 4, 'mc-run-dot'), ...text(p[0], p[1] + 14, L(c.name), { width: 90, cls: 'mc-s', ...S }));
  }
  return [out, 302];
}

// Three bodies with "Raad" in the name: two inside the Union, the third a separate organisation.
export function pwcouncils(m, L) {
  need(m.inside.length === 2, 'inside: two');
  const out = [rect(2, 2, 296, 208, 'mc-frame', 14), ...text(150, 22, L(m.eu), { width: 280, cls: 'mc-big' })];
  m.inside.forEach((b, i) => {
    const x = 10 + i * 144;
    out.push(rect(x, 40, 136, 160, i ? 'mc-cell-on' : 'mc-node'), ...text(x + 68, 66, L(b.name), { width: 126, cls: i ? 'mc-b mc-on' : 'mc-b' }));
    for (let k = 0; k < 3; k++) out.push(...person(x + 40 + k * 28, 116, i ? 'mc-head-bone' : 'mc-head-m'));
    out.push(...text(x + 68, 160, L(b.who), { width: 124, cls: i ? 'mc-on mc-s' : 'mc-s', ...S }));
  });
  out.push(line(2, 228, 298, 228, 'mc-lost'), rect(40, 246, 220, 96, 'mc-ext', 40));
  out.push(...text(150, 272, L(m.other.name), { width: 200, cls: 'mc-b' }), ...text(150, 310, L(m.other.who), { width: 190, cls: 'mc-s', ...S }));
  return [out, 344];
}

// How a law of the Union usually comes about: one proposes, two have to agree, the countries carry it out.
export function pwlaw(m, L) {
  const box = (x, y, w, h, label, cls, on) => [rect(x, y, w, h, cls), ...text(x + w / 2, y + h / 2, L(label), { width: w - 10, cls: on ? 'mc-b mc-on' : 'mc-b' })];
  const out = [...box(40, 2, 220, 48, m.commission, 'mc-cell-on', true)];
  out.push(...down(78, 52, 86), ...down(222, 52, 86), ...text(150, 68, L(m.proposes), { width: 100, cls: 'mc-m' }));
  out.push(...box(2, 88, 144, 52, m.parliament, 'mc-node'), ...box(154, 88, 144, 52, m.council, 'mc-node'));
  out.push(path('M74 140v14H226v-14', 'mc-arc'), ...down(150, 154, 184), ...text(160, 170, L(m.agree), { width: 130, anchor: 'start', cls: 'mc-m' }));
  out.push(...box(70, 186, 160, 40, m.law, 'mc-ext-solid'), ...down(150, 228, 254), ...box(20, 256, 260, 48, m.countries, 'mc-cell'));
  out.push(path('M282 280H292V26H270', 'mc-dash'), arrow(262, 26, -1, 0, 'mc-head-on', 10), ...text(150, 328, L(m.watches), { width: 280, cls: 'mc-m' }));
  return [out, 346];
}

// One regulation arrives as the same sheet everywhere; one directive sets a goal and each country writes its own law.
export function pwrules(m, L) {
  const out = [];
  [[m.one, m.same, false], [m.two, m.own, true]].forEach(([head, note, differs], i) => {
    const y = 2 + i * 174;
    out.push(...text(150, y + 12, L(head), { width: 280, cls: 'mc-big' }));
    if (differs) out.push(dot(46, y + 80, 30, 'mc-frame'), dot(46, y + 80, 18, 'mc-frame'), dot(46, y + 80, 7, 'mc-head'));
    else out.push(...paper(22, y + 44, 48, 68, [1, 0.8, 1, 0.9, 1, 0.6, 1]));
    out.push(line(84, y + 80, 100, y + 80, 'mc-arc'), arrow(108, y + 80, 1, 0, 'mc-head', 11));
    const sheets = differs ? [[1, 0.5, 0.8, 0.4], [0.6, 1, 0.5, 1, 0.7, 0.9, 0.4], [0.9, 0.9, 1, 0.5, 0.8, 0.3]] : [[1, 0.8, 1, 0.9, 1, 0.6], [1, 0.8, 1, 0.9, 1, 0.6], [1, 0.8, 1, 0.9, 1, 0.6]];
    sheets.forEach((rows, k) => {
      const x = 116 + k * 64;
      const h = differs ? [46, 68, 58][k] : 60;
      out.push(...paper(x, y + 40, 52, h, rows), ...text(x + 26, y + 30, ['A', 'B', 'C'][k], { cls: 'mc-m' }));
    });
    out.push(...text(150, y + 134, L(note), { width: 280, cls: 'mc-b' }));
  });
  out.push(line(2, 164, 298, 164, 'mc-thin'));
  return [out, 322];
}

// Two thresholds at once: a share of the countries and a share of the people.
export function pwmajority(m, L) {
  need(m.total === 27 && m.states > 50 && m.people > m.states, '27 countries, two shares');
  const yes = Math.ceil((m.total * m.states) / 100);
  const out = [...text(2, 14, L(m.countries), { width: 190, anchor: 'start', cls: 'mc-b' }), ...text(298, 14, `${yes} / ${m.total}`, { anchor: 'end', cls: 'mc-big' })];
  for (let i = 0; i < m.total; i++) out.push(rect(4 + (i % 9) * 33, 32 + Math.floor(i / 9) * 33, 28, 28, i < yes ? 'mc-cell-on' : 'mc-cell', 3));
  out.push(...text(150, 156, L(m.and), { width: 280, cls: 'mc-big' }));
  out.push(...text(2, 190, L(m.inhabitants), { width: 200, anchor: 'start', cls: 'mc-b' }), ...text(298, 190, `${m.people}%`, { anchor: 'end', cls: 'mc-big' }));
  const x = 2 + (296 * m.people) / 100;
  out.push(rect(2, 206, 296, 38, 'mc-cell', 3), rect(2, 206, x - 2, 38, 'mc-cell-on', 3), line(x, 198, x, 252, 'mc-stop'));
  out.push(line(2, 272, 298, 272, 'mc-thin'), ...text(150, 298, L(m.block), { width: 280, cls: 'mc-m' }));
  return [out, 320];
}

// A path with locks: where every member has to agree, one of them can stop it.
export function pwgates(m, L) {
  need(m.steps.length === 5 && m.steps.filter((s) => s.lock).length === 2, 'five steps, two locks');
  const out = [line(28, 20, 28, 284, 'mc-arc')];
  m.steps.forEach((s, i) => {
    const y = 4 + i * 62;
    if (s.lock) out.push(rect(12, y + 14, 32, 26, 'mc-node-on', 4), path(`M19 ${y + 14}v-5a9 9 0 0 1 18 0v5`, 'mc-arc'), dot(28, y + 27, 4, 'mc-head-bone'));
    else out.push(dot(28, y + 24, 10, 'mc-gap'), dot(28, y + 24, 6, 'mc-head'));
    out.push(rect(56, y + 2, 242, 46, i === 4 ? 'mc-cell-on' : 'mc-cell'), ...text(177, y + 25, L(s.label), { width: 230, cls: i === 4 ? 'mc-b mc-on' : 'mc-b' }));
  });
  out.push(rect(12, 326, 20, 16, 'mc-node-on', 3), path('M16 326v-3a6 6 0 0 1 12 0v3', 'mc-arc'), ...text(44, 332, L(m.all), { width: 250, anchor: 'start', cls: 'mc-m' }));
  return [out, 346];
}

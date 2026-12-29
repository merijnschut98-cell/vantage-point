// The drawings of the model cards about the route and the tools of a project (pm.approach): gates between the phases, a task
// board and its card, a tick grid, a work item tree and the like. Same pencil and rules as modelshapes.js.
import { need, el, path, line, rect, arrow, text } from './modeldraw.js';

const B = 'mc-b';
const S = { cls: 'mc-s', font: 13 };
const diamond = (x, y, r, cls) => path(`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`, cls);
const tick = (x, y) => path(`M${x - 7} ${y}l5 5l9 -10`, 'mc-ladder');
const cross = (x, y) => path(`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`, 'mc-axis');
const dot = (x, y, r, cls) => el('circle', { class: cls, cx: x, cy: y, r });
const ring = (x, y) => dot(x, y, 7, 'mc-ext-solid');

// The phases from top to bottom, a diamond after each one, and beside them the stages a method makes of them.
export function tollgates(m, L) {
  const k = m.phases.length;
  need(m.stages.every(([a, b]) => a >= 0 && b >= a && b < k), 'a stage outside the phases');
  const h = 62;
  const out = [...text(62, 12, L(m.route), { width: 124, cls: B }), ...text(236, 12, L(m.stage), { width: 126, cls: 'mc-m mc-s', font: 13 })];
  m.phases.forEach((p, i) => {
    const y = 40 + i * h;
    out.push(rect(2, y, 120, 36, 'mc-cell'), ...text(62, y + 18, L(p), { width: 116, cls: B }));
    out.push(diamond(62, y + 49, 11, 'mc-node-on'));
    if (i < k - 1) out.push(line(62, y + 36, 62, y + 40, 'mc-line'), line(62, y + 58, 62, y + h, 'mc-line'));
  });
  m.stages.forEach(([a, b], n) => {
    const [y0, y1] = [40 + a * h + 3, 40 + b * h + 33];
    out.push(path(`M150 ${y0}H162V${y1}H150`, 'mc-arc'), line(162, (y0 + y1) / 2, 180, (y0 + y1) / 2, 'mc-line'));
    out.push(rect(182, (y0 + y1) / 2 - 17, 108, 34, 'mc-ext'), ...text(236, (y0 + y1) / 2, String(n + 1), { cls: B }));
  });
  out.push(line(75, 40 + 49, 126, 40 + 49, 'mc-thin'), ...text(130, 40 + 49, L(m.gate), { width: 100, anchor: 'start', ...S }));
  return [out, 40 + k * h + 2];
}

// Left one sheet that holds three phases, right a sheet for each.
export function sheets(m, L) {
  const [a, b, c] = m.phases.map(L);
  const out = [...text(74, 14, L(m.one), { width: 162, cls: B }), ...text(230, 14, L(m.apart), { width: 136, cls: B })];
  out.push(path('M8 30H116L136 50V246H8Z', 'mc-frame'), path('M116 30V50H136', 'mc-frame'));
  [a, b, c].forEach((p, i) => {
    const y = 56 + i * 62;
    out.push(rect(16, y, 112, 54, i ? 'mc-gap' : 'mc-cell'), ...text(72, y + 18, p, { width: 108, cls: B }), line(28, y + 34, 116, y + 34, 'mc-rule'), line(28, y + 44, 92, y + 44, 'mc-rule'));
  });
  [a, b, c].forEach((p, i) => {
    const y = 30 + i * 74;
    out.push(rect(164, y, 130, 66, i ? 'mc-ext' : 'mc-cell'), ...text(229, y + 18, p, { width: 122, cls: B }), line(178, y + 38, 280, y + 38, 'mc-rule'));
    if (!i) out.push(line(178, y + 49, 280, y + 49, 'mc-rule'), line(178, y + 58, 240, y + 58, 'mc-rule'));
  });
  out.push(line(150, 30, 150, 246, 'mc-thin'));
  return [out, 250];
}

// Four blocks that stay under every project, and on top what a project may add.
export function groundwork(m, L) {
  need(m.stays.length === 4, 'stays: four');
  const out = [...text(150, 14, L(m.extra), { width: 290, cls: 'mc-m' })];
  [[92, 30, 116], [62, 66, 176], [32, 102, 236]].forEach(([x, y, w]) => out.push(rect(x, y, w, 30, 'mc-lost', 4)));
  out.push(rect(2, 150, 296, 6, 'mc-stone', 2), ...text(150, 176, L(m.base), { width: 290, cls: B }));
  m.stays.forEach((s, i) => {
    const [x, y] = [2 + (i % 2) * 150, 194 + Math.floor(i / 2) * 54];
    out.push(rect(x, y, 146, 48, 'mc-cell-on', 4), ...text(x + 73, y + 24, L(s), { width: 138, cls: 'mc-b mc-on' }));
  });
  return [out, 302];
}

// Two tracks beside each other in the same time: the project's phases above, three wider phases below.
export function besides(m, L) {
  need(m.under.length === 3, 'under: three');
  const out = [...text(2, 14, L(m.top), { width: 280, anchor: 'start', cls: B })];
  for (let i = 0; i < 5; i++) out.push(rect(2 + i * 60, 30, 54, 28, 'mc-cell', 4), ...(i < 4 ? [arrow(62 + i * 60, 44, 1, 0, 'mc-head-m', 6)] : []));
  out.push(line(2, 78, 298, 78, 'mc-dash'), ...text(2, 102, L(m.bottom), { width: 290, anchor: 'start', cls: B }));
  m.under.forEach((p, i) => {
    const y = 126 + i * 56;
    const x = 2 + i * 46;
    out.push(rect(x, y, 204, 48, 'mc-cell-on', 4), ...text(x + 102, y + 24, L(p), { width: 196, cls: 'mc-b mc-on' }));
  });
  return [out, 290];
}

// Three routes on one line of time: how long, and how many people.
export function sizes(m, L) {
  need(m.rows.length === 3, 'rows: three');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 4 + i * 92;
    out.push(...text(2, y + 12, L(r.name), { width: 160, anchor: 'start', cls: B }), ...text(298, y + 12, L(r.time), { width: 150, anchor: 'end', ...S }));
    out.push(rect(2, y + 28, r.long, 22, 'mc-cell-on', 4));
    for (let j = 0; j < r.people; j++) out.push(dot(10 + j * 20, y + 66, 6, 'mc-head'));
    out.push(...text(10 + r.people * 20 + 6, y + 66, L(r.who), { width: 290 - r.people * 20, anchor: 'start', cls: 'mc-m mc-s', font: 13 }));
  });
  return [out, 282];
}

// Five sliders, each with its own two ends in its name and a knob where this project stands.
export function fiveknobs(m, L) {
  need(m.rows.length === 5, 'rows: five');
  const out = [...text(2, 14, L(m.low), { width: 140, anchor: 'start', cls: 'mc-m' }), ...text(298, 14, L(m.high), { width: 140, anchor: 'end', cls: 'mc-m' })];
  m.rows.forEach((r, i) => {
    need(r.at >= 0 && r.at <= 100, 'a knob outside its line');
    const y = 26 + i * 60;
    out.push(...text(2, y + 12, L(r.label), { width: 296, anchor: 'start', cls: B }));
    out.push(line(14, y + 38, 286, y + 38, 'mc-axis'), line(14, y + 31, 14, y + 45, 'mc-axis'), line(286, y + 31, 286, y + 45, 'mc-axis'), dot(14 + r.at * 2.72, y + 38, 9, 'mc-dot-on'));
  });
  return [out, 326];
}

// One line with two deliveries for the part that is planned, loops for the part that is made in rounds, a border between.
export function mixed(m, L) {
  const out = [...text(2, 14, `${L(m.hard)}: ${L(m.fixed)}`, { width: 290, anchor: 'start', cls: B })];
  out.push(line(8, 66, 282, 66, 'mc-spine'), arrow(294, 66, 1, 0), diamond(112, 66, 12, 'mc-node-on'), diamond(232, 66, 12, 'mc-node-on'));
  out.push(...text(112, 94, L(m.delivery), { width: 110, ...S }), ...text(232, 94, L(m.delivery), { width: 110, ...S }));
  out.push(line(2, 130, 298, 130, 'mc-dash'), ...text(298, 118, L(m.border), { width: 100, anchor: 'end', cls: 'mc-m mc-s', font: 13 }));
  out.push(...text(2, 154, `${L(m.soft)}: ${L(m.rounds)}`, { width: 290, anchor: 'start', cls: B }));
  for (let i = 0; i < 4; i++) {
    const x = 40 + i * 72;
    out.push(path(`M${x + 24} ${204}A24 24 0 1 1 ${x + 12} ${183}`, 'mc-curve'), arrow(x + 22, 189, 1, 0.6));
  }
  return [out, 232];
}

// Above, a document that ends in a decision; below, one that goes round and ends nowhere.
export function theatre(m, L) {
  const paper = (y) => [path(`M10 ${y}H54L68 ${y + 14}V${y + 70}H10Z`, 'mc-frame'), ...[24, 36, 48, 60].map((d) => line(20, y + d, 58, y + d, 'mc-rule'))];
  const out = [...text(2, 14, L(m.real), { width: 290, anchor: 'start', cls: B }), ...paper(30)];
  out.push(line(76, 65, 138, 65, 'mc-arc'), arrow(146, 65, 1, 0), diamond(174, 65, 22, 'mc-node-on'), line(200, 65, 214, 65, 'mc-arc'), arrow(222, 65, 1, 0));
  out.push(...text(262, 65, L(m.decision), { width: 74, cls: B }));
  out.push(line(2, 122, 298, 122, 'mc-thin'), ...text(2, 142, L(m.fake), { width: 290, anchor: 'start', cls: B }), ...paper(160));
  out.push(path('M76 195C130 150 220 150 220 195S130 240 84 214', 'mc-lost'), arrow(76, 208, -1, -0.5, 'mc-head-m'));
  out.push(...text(262, 195, L(m.none), { width: 74, cls: 'mc-m' }));
  return [out, 246];
}

// A board: three columns that follow the work, with cards in them.
export function taskboard(m, L) {
  need(m.columns.length === 3 && m.cards.length === 3, 'columns: three');
  const out = [rect(2, 2, 296, 292, 'mc-frame', 4)];
  m.columns.forEach((c, i) => {
    const x = 8 + i * 98;
    out.push(rect(x, 8, 88, 280, i === 2 ? 'mc-ext' : 'mc-zone', 4), ...text(x + 44, 28, L(c), { width: 84, cls: B }));
    for (let j = 0; j < m.cards[i]; j++) {
      const y = 52 + j * 45;
      out.push(rect(x + 6, y, 76, 38, 'mc-gap', 3), line(x + 14, y + 12, x + 70, y + 12, 'mc-rule'), line(x + 14, y + 22, x + 52, y + 22, 'mc-rule'), dot(x + 70, y + 29, 5, 'mc-head'));
    }
  });
  return [out, 296];
}

// One card with its title and three fields, each with what is filled in.
export function taskcard(m, L) {
  need(m.fields.length === 3, 'fields: three');
  const out = [rect(2, 2, 296, 262, 'mc-frame', 10), rect(16, 16, 60, 9, 'mc-node-on', 4), ...text(16, 48, L(m.title), { width: 270, anchor: 'start', cls: 'mc-big' })];
  m.fields.forEach((f, i) => {
    const y = 76 + i * 60;
    out.push(line(16, y, 284, y, 'mc-thin'), ...text(16, y + 20, L(f.name), { width: 270, anchor: 'start', cls: 'mc-m mc-s', font: 13 }), ...text(16, y + 42, L(f.value), { width: 270, anchor: 'start', cls: B }));
  });
  return [out, 266];
}

// Requirements down, two options across, ticks and crosses, and the row that decides in colour.
export function tickgrid(m, L) {
  need(m.rows.every((r) => r.fits.length === 2), 'two options a row');
  const out = [...text(182, 18, L(m.options[0]), { width: 70, cls: B }), ...text(260, 18, L(m.options[1]), { width: 70, cls: B })];
  m.rows.forEach((r, i) => {
    const y = 36 + i * 54;
    out.push(rect(2, y, 296, 48, r.decides ? 'mc-ext' : 'mc-cell', 4), ...text(10, y + 24, L(r.label), { width: 138, anchor: 'start', cls: r.decides ? B : '' }));
    r.fits.forEach((f, j) => out.push(f ? tick(182 + j * 78, y + 24) : cross(182 + j * 78, y + 24)));
  });
  const end = 36 + m.rows.length * 54;
  const at = m.rows.findIndex((r) => r.decides);
  need(at >= 0, 'one row decides');
  out.push(...text(10, end + 18, L(m.decides), { width: 280, anchor: 'start', cls: B }));
  return [out, end + 34];
}

// One system holds the fact, two others show it.
export function onehome(m, L) {
  const out = [path('M80 66L150 14L220 66', 'mc-ladder'), rect(88, 66, 124, 82, 'mc-cell-on'), ...text(150, 48, L(m.home), { width: 100, cls: B })];
  out.push(...text(150, 92, L(m.system), { width: 116, cls: 'mc-b mc-on' }), ...text(150, 126, `${L(m.fact)}: 40`, { width: 116, cls: 'mc-on' }));
  m.screens.forEach((s, i) => {
    const x = i ? 176 : 8;
    const cx = x + 58;
    out.push(path(`M150 148V168H${cx}V204`, 'mc-arc'), arrow(cx, 212, 0, 1));
    out.push(rect(x, 214, 116, 72, 'mc-frame'), ...text(cx, 238, L(s.name), { width: 108, cls: B }), ...text(cx, 266, `${L(m.fact)}: 40`, { width: 108, cls: 'mc-m mc-s', font: 13 }), line(cx - 20, 298, cx + 20, 298, 'mc-axis'), line(cx, 286, cx, 298, 'mc-axis'));
    out.push(...text(i ? 294 : 6, 180, L(s.how), { width: 80, anchor: i ? 'end' : 'start', cls: 'mc-m mc-s', font: 13 }));
  });
  return [out, 302];
}

// Two months with the cut-off moment between: what is in before it counts, what comes after waits a month.
export function cutoff(m, L) {
  const out = [...text(76, 16, L(m.before), { width: 144, cls: B }), ...text(230, 16, L(m.after), { width: 130, cls: 'mc-m' })];
  out.push(rect(2, 66, 148, 50, 'mc-cell', 3), rect(154, 66, 144, 50, 'mc-zone', 3), line(152, 46, 152, 156, 'mc-stop'), path('M152 46H182L174 55L182 64H152Z', 'mc-node-on'));
  out.push(dot(46, 91, 9, 'mc-dot-on'), dot(204, 91, 9, 'mc-ext-solid'), path('M46 116V176', 'mc-arc'), arrow(46, 184, 0, 1), path('M204 116V150H264V176', 'mc-lost'), arrow(264, 184, 0, 1, 'mc-head-m'));
  out.push(...text(152, 172, L(m.moment), { width: 130, cls: B }));
  out.push(rect(2, 188, 148, 58, 'mc-cell-on'), ...text(76, 217, L(m.now), { width: 140, cls: 'mc-b mc-on' }), rect(180, 188, 118, 58, 'mc-lost'), ...text(239, 217, L(m.later), { width: 108, cls: 'mc-m' }));
  return [out, 250];
}

// A tile of a dashboard with one number, and four places to look before you believe it.
export function reporttile(m, L) {
  const [page, filter, date, what] = m.asks.map(([k, v]) => `${L(k)}: ${L(v)}`);
  const out = [rect(2, 2, 296, 320, 'mc-frame', 8), rect(14, 14, 190, 30, 'mc-cell', 4), ...text(22, 29, page, { width: 176, anchor: 'start', cls: B })];
  out.push(rect(14, 54, 272, 34, 'mc-ext', 17), ...text(150, 71, filter, { width: 260, cls: B }));
  out.push(...text(150, 122, L(m.title), { width: 260, cls: 'mc-m' }), ...text(150, 160, m.value, { cls: 'mc-big' }));
  [30, 46, 38, 52, 44, 24].forEach((v, i) => out.push(rect(76 + i * 26, 238 - v, 18, v, i === 5 ? 'mc-node-on' : 'mc-cell', 2)));
  out.push(line(14, 248, 286, 248, 'mc-thin'), ...text(16, 268, date, { width: 270, anchor: 'start', cls: B }));
  out.push(...text(16, 298, what, { width: 270, anchor: 'start', cls: B }));
  return [out, 324];
}

// A large piece of work, its parts, their needs and a defect; below, the states an item moves through.
export function itemtree(m, L) {
  const box = (x, y, w, label, cls, t = B) => [rect(x, y, w, 36, cls, 4), ...text(x + w / 2, y + 18, L(label), { width: w - 4, cls: t })];
  const out = [...box(84, 2, 132, m.epic, 'mc-cell-on', 'mc-b mc-on')];
  out.push(path('M150 38V54M76 70V54H224V70', 'mc-link'), ...box(20, 70, 112, m.feature, 'mc-cell'), ...box(168, 70, 112, m.feature, 'mc-cell'));
  out.push(path('M76 106V122M36 138V122H190V138M114 122V138', 'mc-link'), ...box(2, 138, 70, m.story, 'mc-gap'), ...box(80, 138, 70, m.story, 'mc-gap'), ...box(156, 138, 70, m.bug, 'mc-ext'));
  out.push(line(2, 204, 298, 204, 'mc-thin'));
  m.states.forEach((s, i) => {
    const x = 2 + i * 76;
    out.push(rect(x, 222, 66, 44, i === 2 ? 'mc-ext' : 'mc-cell', 22), ...text(x + 33, 244, L(s), { width: 64, ...S, cls: 'mc-s mc-b' }));
    if (i < 3) out.push(arrow(x + 76, 244, 1, 0, 'mc-head-m', 6));
  });
  return [out, 268];
}

// Hours planned, hours written down and work finished, on one scale.
export function hourbars(m, L) {
  need(m.spent > m.done && m.spent <= 100, 'the hours run ahead of the work');
  const out = [];
  [[m.planned, 100, 'mc-cell'], [m.booked, m.spent, 'mc-cell-on'], [m.ready, m.done, 'mc-ext']].forEach(([name, pct, cls], i) => {
    const y = 2 + i * 74;
    out.push(...text(2, y + 12, L(name), { width: 230, anchor: 'start', cls: B }), ...text(298, y + 12, `${pct}%`, { anchor: 'end', cls: B }), rect(2, y + 28, 296 * (pct / 100), 26, cls, 4));
  });
  const [a, b] = [2 + 2.96 * m.done, 2 + 2.96 * m.spent];
  out.push(line(a, 204, a, 236, 'mc-stop'), line(b, 130, b, 236, 'mc-lost'), line(a, 232, b, 232, 'mc-arc'), ...text((a + b) / 2, 252, L(m.gap), { width: 200, cls: B }));
  return [out, 266];
}

// A week in the calendar of changes: the slots others hold, and yours in a free one.
export function changecal(m, L) {
  const out = [rect(2, 2, 296, 276, 'mc-frame', 6), ...text(150, 20, L(m.week), { width: 280, cls: B }), line(2, 38, 298, 38, 'mc-thin')];
  for (let i = 1; i < 5; i++) out.push(line(2 + i * 59.2, 38, 2 + i * 59.2, 278, 'mc-thin'));
  for (let i = 0; i < 5; i++) out.push(dot(31.6 + i * 59.2, 52, 4, 'mc-head-m'));
  out.push(rect(8, 72, 108, 40, 'mc-cell', 4), ...text(62, 92, L(m.release), { width: 102, cls: B }));
  out.push(rect(126, 126, 108, 40, 'mc-cell', 4), ...text(180, 146, L(m.other), { width: 102, cls: B }));
  out.push(rect(180, 190, 112, 54, 'mc-cell-on', 4), ...text(236, 217, L(m.yours), { width: 104, cls: 'mc-b mc-on' }));
  return [out, 280];
}

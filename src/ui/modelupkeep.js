// Drawings of the model cards of eng.maintenance (and the chain and the lead-and-lag picture eng.safety uses too).
// Data in, plain nodes out, like modelshapes.js; labels are {nl, en}. The pencil is modeldraw.js.
import { need, el, path, line, poly, rect, arrow, wrap, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx, cy, r });
// lit: the number stands on a box of the accent colour, so it turns round.
const no = (n, x, y, lit) => [dot(x, y, 10, lit ? 'mc-gap' : 'mc-node-on'), ...text(x, y, String(n), { cls: lit ? 'mc-b mc-s' : 'mc-b mc-s mc-on', font: 13 })];
const route = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}`;

// Small charts of one line each over age, in one or two columns. `marked` panels get a tint that the note names.
export function smallcurves(m, L) {
  const cols = m.cols || 1;
  const rows = Math.ceil(m.panels.length / cols);
  const top = m.note ? 24 : 2;
  const [w, h] = [cols > 1 ? 146 : 296, Math.min(108, Math.floor((344 - top) / rows) - 4)];
  const out = [];
  if (m.note) out.push(rect(2, 4, 14, 14, 'mc-cell-on', 3), ...text(22, 11, L(m.note), { width: 270, anchor: 'start', cls: 'mc-s', font: 13 }));
  m.panels.forEach((p, i) => {
    need(p.points.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100), 'a point lies outside the panel');
    const [x, y] = [2 + (i % cols) * (w + 4), top + Math.floor(i / cols) * (h + 4)];
    out.push(rect(x, y, w, h, p.marked ? 'mc-node-on' : 'mc-cell', 5), rect(x + 4, y + 26, w - 8, h - 30, 'mc-gap', 3));
    out.push(...text(x + 8, y + 14, p.name ? L(p.name) : p.tag, { width: w - 10, anchor: 'start', cls: p.marked ? 'mc-b mc-on' : 'mc-b' }));
    const at = ([a, b]) => [x + 10 + ((w - 20) * a) / 100, y + h - 9 - ((h - 41) * b) / 100].map((v) => Math.round(v * 10) / 10);
    out.push(line(x + 10, y + h - 9, x + w - 10, y + h - 9, 'mc-axis'), line(x + 10, y + h - 9, x + 10, y + 31, 'mc-axis'));
    out.push(path(route(p.points.map(at)), 'mc-arc'));
  });
  const end = top + rows * (h + 4);
  out.push(...text(2, end + 10, `↑ ${L(m.y)}`, { width: 180, anchor: 'start', cls: 'mc-m' }), ...text(298, end + 10, `${L(m.x)} →`, { width: 100, anchor: 'end', cls: 'mc-m' }));
  return [out, end + 20];
}

// Steps in a fixed order, numbered, one below the other. gate: a bar before a step; back: a way from the end to an earlier step.
export function ordered(m, L) {
  const k = m.steps.length;
  need(k >= 3 && k <= 7, 'a chain has 3 to 7 steps');
  const out = [];
  const w = m.back ? 220 : 294;
  const pitch = k > 6 ? 46 : 50;
  let y = 2;
  const tops = [];
  m.steps.forEach((s, i) => {
    if (m.gate && m.gate.before === i) {
      out.push(line(2, y + 2, 296, y + 2, 'mc-stop'), ...text(150, y + 16, L(m.gate.label), { width: 290, cls: 'mc-b' }));
      y += 30;
    }
    tops.push(y);
    const on = (m.on || []).includes(i);
    const h = pitch - 12;
    out.push(rect(4, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...no(i + 1, 20, y + h / 2, on));
    out.push(...text(38, y + h / 2, L(s), { width: w - 40, anchor: 'start', cls: on ? 'mc-b mc-on' : 'mc-b' }));
    y += pitch;
    if (i < k - 1) out.push(arrow(20, y - 1, 0, 1, 'mc-head-m', 9));
  });
  if (m.back) {
    const [a, b] = [tops[k - 1] + 19, tops[m.back.to] + 19];
    out.push(path(`M${w + 4} ${a}H264V${b}H${w + 12}`, 'mc-dash'), arrow(w + 5, b, -1, 0, 'mc-head-on'));
    const ls = wrap(L(m.back.label), 80);
    out.push(rect(230, (a + b) / 2 - ls.length * 9 - 2, 68, ls.length * 18 + 4, 'mc-gap'), ...text(264, (a + b) / 2, L(m.back.label), { width: 80, cls: 'mc-s', font: 13 }));
  }
  return [out, y - 10];
}

// One thing, one question, four ends (out); or four things that make one (in).
export function fourway(m, L) {
  need(m.items.length === 4, 'a fan has four items');
  const out = [];
  const into = m.way === 'in';
  const boxes = into ? 2 : 140;
  if (into) {
    m.items.forEach((t, i) => {
      const [x, y] = [2 + (i % 2) * 150, 2 + Math.floor(i / 2) * 92];
      out.push(rect(x, y, 146, 84, 'mc-cell'), ...text(x + 73, y + (t.note ? 24 : 42), L(t.name), { width: 138, cls: 'mc-b' }));
      if (t.note) out.push(...text(x + 73, y + 62, L(t.note), { width: 138, cls: 'mc-s', font: 13 }));
    });
    out.push(path('M150 180V212', 'mc-arc'), arrow(150, 224, 0, 1, 'mc-head', 13));
    out.push(rect(50, 228, 200, 64, 'mc-cell-on'), ...text(150, 260, L(m.result), { width: 190, cls: 'mc-b mc-on' }));
    return [out, 294];
  }
  out.push(rect(70, boxes - 138, 160, 40, 'mc-cell'), ...text(150, boxes - 118, L(m.top), { width: 150, cls: 'mc-b' }), arrow(150, 56, 0, 1, 'mc-head', 11), line(150, 42, 150, 50, 'mc-arc'));
  out.push(rect(40, 58, 220, 46, 'mc-cell-on', 23), ...text(150, 81, L(m.ask), { width: 210, cls: 'mc-b mc-on' }));
  m.items.forEach((t, i) => {
    const [x, y] = [2 + (i % 2) * 150, boxes + Math.floor(i / 2) * 104];
    out.push(rect(x, y, 146, 96, 'mc-cell'), ...text(x + 73, y + 24, L(t.name), { width: 138, cls: 'mc-b' }), ...text(x + 73, y + 68, L(t.note), { width: 132, cls: 'mc-s', font: 13 }));
  });
  out.push(path(`M150 104V122M75 136V122H225V136`, 'mc-link'));
  return [out, boxes + 202];
}

// The four jobs of an operator around one machine, each with its tool.
export function cilt(m, L) {
  const out = [];
  const icons = [
    (x, y) => [path(`M${x - 18} ${y - 10}q18 -9 36 0l-5 24q-13 -7 -26 0zM${x - 9} ${y - 3}q9 -4 18 0`, 'mc-ladder')],
    (x, y) => [dot(x - 4, y - 4, 13, 'mc-ladder'), line(x + 6, y + 6, x + 18, y + 18, 'mc-spine')],
    (x, y) => [path(`M${x} ${y - 18}C${x + 9} ${y - 5} ${x + 13} ${y + 2} ${x + 13} ${y + 7}a13 13 0 0 1 -26 0c0 -5 4 -12 13 -25z`, 'mc-ladder')],
    (x, y) => [path(`M${x - 16} ${y + 16}L${x + 2} ${y - 2}M${x + 2} ${y - 2}a11 11 0 0 1 14 -14l-8 8l3 5l5 3l8 -8a11 11 0 0 1 -14 14z`, 'mc-ladder')],
  ];
  need(m.jobs.length === 4, 'four jobs');
  m.jobs.forEach((job, i) => {
    const [x, y] = [2 + (i % 2) * 166, 2 + Math.floor(i / 2) * 196];
    out.push(rect(x, y, 130, 104, 'mc-cell'), ...icons[i](x + 65, y + 38), ...text(x + 65, y + 82, L(job), { width: 124, cls: 'mc-b' }));
  });
  out.push(rect(78, 126, 144, 52, 'mc-cell-on'), ...text(150, 152, L(m.machine), { width: 134, cls: 'mc-b mc-on' }));
  out.push(path('M67 106L100 126M233 106L200 126M67 198L100 178M233 198L200 178', 'mc-link'));
  return [out, 302];
}

// One page by the machine: a photo with numbers on top, a line for each thing a check says below.
export function onepage(m, L) {
  const out = [rect(2, 2, 296, 340, 'mc-frame'), rect(14, 14, 272, 92, 'mc-cell')];
  out.push(path('M62 88V54H122V38H178V88ZM178 62H232V88H178', 'mc-ladder'), ...no(1, 82, 66), ...no(2, 150, 52), ...no(3, 212, 74));
  out.push(...text(150, 122, L(m.where), { width: 272, cls: 'mc-b' }));
  m.fields.forEach((f, i) => {
    const y = 138 + i * 33;
    out.push(line(14, y, 286, y, 'mc-thin'), ...text(16, y + 17, L(f), { width: 214, anchor: 'start' }), line(232, y + 22, 284, y + 22, 'mc-rule'));
  });
  return [out, 344];
}

// Three things that show at a glance what is wrong: a line over nut and bolt, a sight glass, a meter with a green zone.
export function glance(m, L) {
  const nut = (x, y, turn) => {
    const pts = [0, 1, 2, 3, 4, 5].map((i) => [x + 22 * Math.cos(((i * 60 + turn) * Math.PI) / 180), y + 22 * Math.sin(((i * 60 + turn) * Math.PI) / 180)]);
    const a = (turn * Math.PI) / 180;
    return [poly(pts, 'mc-cell'), dot(x, y, 9, 'mc-ext-solid'), line(x + 9 * Math.cos(a - 1.57), y + 9 * Math.sin(a - 1.57), x + 21 * Math.cos(a - 1.57), y + 21 * Math.sin(a - 1.57), 'mc-spine'), line(x, y - 36, x, y - 24, 'mc-spine')];
  };
  const out = [...nut(46, 58, 0), ...nut(112, 58, 40)];
  out.push(path('M39 92l6 6l12 -12', 'mc-ladder'), path('M105 85l14 14M119 85l-14 14', 'mc-ladder'), ...text(150, 58, L(m.stripe), { width: 138, anchor: 'start', cls: 'mc-b' }));
  out.push(line(2, 110, 298, 110, 'mc-thin'));
  out.push(rect(58, 122, 34, 92, 'mc-cell', 16), rect(62, 160, 26, 50, 'mc-cold', 10), line(44, 142, 106, 142, 'mc-stop'), line(44, 192, 106, 192, 'mc-stop'));
  out.push(...text(40, 142, 'max', { width: 34, anchor: 'end', cls: 'mc-s', font: 13 }), ...text(40, 192, 'min', { width: 34, anchor: 'end', cls: 'mc-s', font: 13 }), ...text(150, 168, L(m.glass), { width: 138, anchor: 'start', cls: 'mc-b' }));
  out.push(line(2, 224, 298, 224, 'mc-thin'));
  out.push(path('M34 308A41 41 0 0 1 116 308', 'mc-frame'), path('M55 273A41 41 0 0 1 96 273L88 285A27 27 0 0 0 62 285Z', 'mc-go'), line(75, 308, 82, 274, 'mc-spine'), dot(75, 308, 6, 'mc-node-on'));
  out.push(...text(150, 286, L(m.meter), { width: 138, anchor: 'start', cls: 'mc-b' }));
  return [out, 318];
}

// The house of TPM: a roof, eight numbered pillars on their foundation, and the names below.
export function house(m, L) {
  need(m.pillars.length === 8, 'eight pillars');
  const out = [poly([[150, 2], [298, 44], [2, 44]], 'mc-cell-on'), ...text(150, 30, m.roof, { cls: 'mc-big mc-on' })];
  for (let i = 0; i < 8; i++) out.push(rect(8 + i * 36.3, 48, 30, 74, 'mc-cell', 3), ...no(i + 1, 23 + i * 36.3, 62));
  out.push(rect(2, 126, 296, 30, 'mc-node-on', 4), ...text(150, 141, L(m.base), { width: 290, cls: 'mc-b mc-on' }));
  let y = 162;
  for (let row = 0; row < 4; row++) {
    const pair = [m.pillars[row], m.pillars[row + 4]];
    const h = Math.max(...pair.map((p) => wrap(L(p), 122, 13).length)) * 16 + 10;
    pair.forEach((p, i) => out.push(...no(row + 1 + i * 4, 12 + i * 152, y + h / 2), ...text(27 + i * 152, y + h / 2, L(p), { width: 122, anchor: 'start', cls: 'mc-s', font: 13 })));
    y += h;
  }
  return [out, y + 2];
}

// A tree in rows: the lines of a row start at the box `on` of the row above. A row may have a name of its own.
export function treerows(m, L) {
  const out = [];
  let y = 2;
  let from = null;
  for (const level of m.levels) {
    if (level.name) { out.push(...text(2, y + 8, L(level.name), { width: 140, anchor: 'start', cls: 'mc-m' })); y += 20; }
    const k = level.boxes.length;
    const w = Math.min(k > 1 ? (296 - (k - 1) * 8) / k : 160, 160);
    const left = k > 1 ? 150 - (k * w + (k - 1) * 8) / 2 : 150 - w / 2;
    const h = 44;
    if (from) {
      const mid = from.y + 14;
      out.push(path(`M${from.x} ${from.y}V${mid}`, 'mc-link'));
      level.boxes.forEach((_, i) => out.push(path(`M${from.x} ${mid}H${Math.round(left + i * (w + 8) + w / 2)}V${y}`, 'mc-link')));
    }
    level.boxes.forEach((b, i) => {
      const x = left + i * (w + 8);
      const on = i === level.on;
      out.push(rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h / 2, typeof b === 'string' ? b : L(b), { width: w - 4, cls: on ? 'mc-b mc-on' : 'mc-b' }));
    });
    if (level.on !== undefined) from = { x: Math.round(left + level.on * (w + 8) + w / 2), y: y + h };
    y += h + 28;
  }
  return [out, y - 24];
}

// Running and standing still on one line of time, with what each mean is taken over.
export function updown(m, L) {
  const out = [...text(2, 14, L(m.run), { width: 140, anchor: 'start', cls: 'mc-b' }), rect(150, 6, 16, 16, 'mc-head', 3), ...text(172, 14, L(m.stop), { width: 120, anchor: 'start', cls: 'mc-b' })];
  const runs = [[4, 82], [110, 176], [200, 276]];
  const stops = [[86, 106], [180, 196], [280, 296]];
  for (const [a, b] of runs) out.push(rect(a, 62, b - a, 46, 'mc-go', 3), path(`M${a} 56V48H${b}V56`, 'mc-frame'));
  for (const [a, b] of stops) out.push(rect(a, 62, b - a, 46, 'mc-head', 2), path(`M${a} 114V122H${b}V114`, 'mc-frame'));
  out.push(line(2, 108, 298, 108, 'mc-axis'));
  const mean = (y, head, how) => [...text(150, y, head, { cls: 'mc-big' }), ...text(150, y + 28, L(how), { width: 280 })];
  out.push(...mean(150, 'MTBF', m.mtbf), ...mean(222, 'MTTR', m.mttr));
  out.push(rect(6, 272, 288, 66, 'mc-cell'), ...text(150, 290, L(m.avail), { width: 270, cls: 'mc-b' }), ...text(150, 318, 'MTBF / (MTBF + MTTR)', { width: 280 }));
  return [out, 340];
}

// The parts of one stop, one after the other down and to the right. work: the one with tools in hand. A sketch: no scale.
export function stoptime(m, L) {
  const out = [...text(2, 12, L(m.head), { width: 290, anchor: 'start', cls: 'mc-m' })];
  let x = 2;
  const sum = m.parts.reduce((n, p) => n + p.size, 0);
  m.parts.forEach((p, i) => {
    const y = 28 + i * 42;
    const w = (296 * p.size) / sum;
    const on = i === m.work;
    out.push(rect(x, y + 20, Math.max(8, w - 2), 14, on ? 'mc-head' : 'mc-amber', 2));
    const right = x < 140;
    out.push(...text(right ? x : Math.min(298, x + w), y + 10, L(p.name), { width: 290, anchor: right ? 'start' : 'end', cls: on ? 'mc-b' : '' }));
    x += w;
  });
  const y = 28 + m.parts.length * 42 + 12;
  out.push(line(12, y, 288, y, 'mc-axis'), arrow(298, y, 1, 0, 'mc-head-m'), ...text(150, y + 16, 'MTTR', { cls: 'mc-b' }));
  return [out, y + 26];
}

// A ruler of weeks of backlog, standing up, with what each stretch may mean.
export function weeksruler(m, L) {
  const Y = (w) => 330 - w * 38;
  const out = [...text(2, 12, L(m.unit), { width: 90, anchor: 'start', cls: 'mc-m' })];
  const zone = (a, b, cls, label) => {
    out.push(rect(44, Y(b), 40, Y(a) - Y(b) - 2, cls, 3));
    if (label) out.push(...text(98, (Y(a) + Y(b)) / 2, L(label), { width: 196, anchor: 'start', cls: 'mc-b' }));
  };
  zone(0, 2, 'mc-cell', m.low);
  zone(2, 4, 'mc-go', m.good);
  zone(4, 6, 'mc-cell');
  zone(6, 8, 'mc-halt', m.high);
  for (const w of [0, 2, 4, 6]) out.push(line(34, Y(w), 44, Y(w), 'mc-axis'), ...text(28, Y(w), String(w), { cls: 'mc-b' }));
  return [out, 340];
}

// Two chains of work before the restart: the longest is the critical path. Below, what only shows once a machine is open.
export function longest(m, L) {
  const out = [];
  const bar = (x, y, w, cls) => rect(x, y, w - 3, 30, cls, 3);
  out.push(...text(2, 14, L(m.critical), { width: 200, anchor: 'start', cls: 'mc-b' }));
  out.push(bar(2, 28, 90, 'mc-head'), bar(92, 28, 80, 'mc-head'), bar(172, 28, 92, 'mc-head'));
  out.push(...text(2, 86, L(m.other), { width: 200, anchor: 'start' }), bar(2, 100, 70, 'mc-cell'), bar(72, 100, 78, 'mc-cell'), rect(150, 100, 112, 30, 'mc-ext', 3), ...text(206, 115, L(m.slack), { width: 100, cls: 'mc-s', font: 13 }));
  out.push(line(264, 20, 264, 150, 'mc-stop'), ...text(298, 164, L(m.restart), { width: 100, anchor: 'end', cls: 'mc-b' }));
  out.push(line(2, 186, 298, 186, 'mc-thin'));
  out.push(...text(2, 206, L(m.found), { width: 290, anchor: 'start', cls: 'mc-b' }));
  out.push(bar(2, 222, 90, 'mc-head'), bar(92, 222, 80, 'mc-head'), bar(172, 222, 56, 'mc-amber'), bar(228, 222, 72, 'mc-head'));
  out.push(line(264, 214, 264, 262, 'mc-dash'), ...text(298, 278, L(m.late), { width: 150, anchor: 'end', cls: 'mc-b' }));
  return [out, 290];
}

// What moves first and what shows the result, on the two sides of what one wants to see coming.
export function leadlag(m, L) {
  const out = [];
  const block = (y, head, items, cls) => {
    const h = 34 + items.length * 24;
    out.push(rect(2, y, 296, h, 'mc-cell'), rect(2, y, 8, h, cls, 3), ...text(20, y + 18, L(head), { width: 270, anchor: 'start', cls: 'mc-b' }));
    items.forEach((t, i) => out.push(...text(20, y + 42 + i * 24, L(t), { width: 270, anchor: 'start' })));
    return y + h;
  };
  let y = block(2, m.lead, m.first, 'mc-head-on');
  out.push(line(150, y, 150, y + 16, 'mc-arc'), arrow(150, y + 28, 0, 1, 'mc-head', 12));
  out.push(rect(50, y + 32, 200, 40, 'mc-cell-on', 20), ...text(150, y + 52, L(m.event), { width: 190, cls: 'mc-b mc-on' }));
  out.push(line(150, y + 72, 150, y + 88, 'mc-arc'), arrow(150, y + 100, 0, 1, 'mc-head', 12));
  y = block(y + 104, m.lag, m.after, 'mc-head');
  return [out, y + 2];
}

// The drawings of the model cards: data in, a tree of plain nodes out, and modelSvg() makes real SVG nodes of it with
// createElementNS and textContent. No markup string and no innerHTML anywhere, so a label can never become markup, and
// no style attribute (the content policy forbids it): colour and type come from the mc- classes in styles.css.
// A drawing is 300 units wide, about its real width on a 360 px phone, so 14 units is about 14 px there. It may be 370 high.
// Design: docs/superpowers/specs/2026-12-23-model-cards-design.md, section 3.
import { W, NS, r1, el, path, line, poly, rect, arrow, wrap, text } from './modeldraw.js';
import { stones, shrink, streammap, stopbars, melon, rings, stack, iceberg, kata, strip, pipe } from './modelscenes.js';
import { tiles, lanes, pareto, fork, scatter, sheet } from './modelcharts.js';
import * as lean from './modellean.js';
import * as records from './modelrecords.js';
import * as power from './modelpower.js';
import * as power2 from './modelpower2.js';
import * as history from './modelhistory.js';
import * as history2 from './modelhistory2.js';
import * as money from './modelmoney.js';
import * as trade from './modeltrade.js';
import * as world from './modelworld.js';
import * as quality from './modelquality.js';
import * as project from './modelproject.js';
import * as earth from './modelearth.js';
import * as climate from './modelclimate.js';
import * as resources from './modelresources.js';
import * as people from './modelpeople.js';
import * as plan from './modelplan.js';
import * as talk from './modeltalk.js';
import * as portfolio from './modelportfolio.js';
import * as rel from './modelrel.js';
import { regimes, moody, pipesizes, duty, affinity, npsh, wirewater, threeways, exchange } from './modelfluids.js';
import * as cost from './modelcost.js';
import * as it from './modelit.js';
import * as plant from './modelplant.js';
import * as run from './modelrun.js';
import * as devops from './modeldevops.js';
import * as ot from './modelot.js';
import * as grid from './modelgrid.js';
import * as station from './modelstation.js';
import * as site from './modelsite.js';
import * as bench from './modelbench.js';
import * as proc from './modelprocess.js';
import * as route from './modelroute.js';
import * as meet from './modelmeet.js';
import * as perftalk from './modelperftalk.js';
import * as agile from './modelagile.js';
import * as upkeep from './modelupkeep.js';
import * as safeguard from './modelguard.js';
import * as dash from './modeldash.js';
import { projection, frame, errorline, fits, causes, bumpstep, damage, namecut } from './modeldrawings.js';
import * as secure from './modelsecure.js';
import * as goals from './modelgoals.js';
import * as shop from './modelshop.js';
import * as moulding from './modelmoulding.js';
import * as joining from './modeljoining.js';
import * as machining from './modelmachining.js';
import * as voice from './modelvoice.js';
import * as speak from './modelspeak.js';
import * as words from './modelwords.js';
import * as behave from './modelbehaviour.js';
import * as intake from './modelintake.js';
import * as kpi from './modelkpi.js';
import { hiss, middles, xmr, redroute, newlimits, baselines, addup, rankgroups, ifthen, unlike, bothback, lineplan, jumpback, costscales } from './modelvariation.js';
import * as cadence from './modelrhythm.js';
import { targets, verdict, voices, wander, loss, runs, gaugesplit, guard, mixing, cusum, ewma, probplot, ocap } from './modelspc.js';

export { MAX_HEIGHT } from './modeldraw.js';

// A ring, clockwise. Four steps start at top left; five are smaller, start at the top and have a number.
// link: a dashed line between two steps, through the middle.
function loop(m, L) {
  const k = m.steps.length;
  const [cy, R, size, start, gap, height] = k > 4 ? [152, 104, 43, -0.5, 0.47, 282] : [150, 146, 46, -0.75, 0.4, 300];
  const C = [150, cy];
  const ang = (i) => ((i / k) * 2 + start) * Math.PI;
  const pt = (a, r = R) => [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r];
  const out = [];
  for (let i = 0; i < k; i++) {
    const a = ang(i) + gap;
    const b = ang(i + 1) - gap;
    out.push(path(`M${pt(a).map(r1).join(' ')}A${R} ${R} 0 0 1 ${pt(b).map(r1).join(' ')}`, 'mc-arc'));
    out.push(arrow(...pt(b + 0.05), -Math.sin(b), Math.cos(b)));
  }
  if (m.link) {
    const [x1, y1] = pt(ang(m.link.from), R - 52);
    const [x2, y2] = pt(ang(m.link.to), R - 52);
    const h = wrap(L(m.link.label), 90).length * 17 + 6;
    out.push(line(x1, y1, x2, y2, 'mc-dash'), arrow(x2, y2, x2 - x1, y2 - y1, 'mc-head-on'));
    out.push(rect(104, 150 - h / 2, 92, h, 'mc-gap'), ...text(150, 150, L(m.link.label), { width: 90, cls: 'mc-m' }));
  }
  m.steps.forEach((s, i) => {
    const [x, y] = pt(ang(i));
    const on = m.link && (i === m.link.from || i === m.link.to);
    out.push(el('circle', { class: on ? 'mc-node-on' : 'mc-node', cx: r1(x), cy: r1(y), r: size }), ...text(x, y, L(s), { width: 86, cls: on ? 'mc-b mc-on' : 'mc-b' }));
    if (k > 4) out.push(...text(x, y - 29, String(i + 1), { cls: 'mc-m' }));
  });
  return [out, height];
}

// Two by two. mark: a plate on the middle of the top edge. cells: [top left, top right, bottom left, bottom right]; on: the cell that stands out.
function quad(m, L) {
  const [x0, y0, w, h] = [2, 30, 146, 150];
  const out = [...text(x0, 16, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' })];
  m.cells.forEach((c, i) => {
    const x = x0 + (i % 2) * (w + 4);
    const y = y0 + Math.floor(i / 2) * (h + 4);
    const on = i === m.on;
    out.push(rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h / 2 + (m.mark && i < 2 ? 26 : 0), L(c), { width: w - 20, cls: on ? 'mc-b mc-on' : 'mc-b' }));
  });
  if (m.mark) out.push(rect(96, y0 + 8, 108, 52, 'mc-node-on', 26), ...text(150, y0 + 34, L(m.mark), { width: 96, cls: 'mc-b mc-s mc-on', font: 13 }));
  out.push(...text(298, y0 + 2 * h + 26, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' }));
  return [out, 364];
}

// A line over an axis. line: points 0 to 100 in both directions, joined smoothly; zones: borders and labels. marks: upright
// lines from the axis to a height, with a point on the line and its two numbers (tick and value), or with a name and a value.
function curve(m, L) {
  const [x0, x1, y0, y1] = [10, 292, 286, 34];
  const X = (v) => x0 + ((x1 - x0) * v) / 100;
  const Y = (v) => y0 + ((y1 - y0) * v) / 100;
  const out = [];
  let from = 0;
  (m.zones || []).forEach((z, i) => {
    if (i % 2 === 0) out.push(rect(X(from), y1, X(z.to) - X(from), y0 - y1, 'mc-zone', 0));
    const [ty, tw] = m.stagger ? [y0 + 20 + (i % 2) * 20, 110] : [y0 + 20, X(z.to) - X(from) - 4];
    out.push(...text((X(from) + X(z.to)) / 2, ty, L(z.label), { width: tw, cls: 'mc-b', from: 'top' }));
    from = z.to;
  });
  out.push(line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 6, 'mc-axis'));
  const p = m.line.map(([x, y]) => [X(x), Y(y)]);
  let d = `M${p[0].map(r1).join(' ')}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]];
    d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, ...c].map(r1).join(' ')}`;
  }
  out.push(path(d, 'mc-curve'));
  for (const k of m.marks || []) {
    const [x, y] = [X(k.x), Y(k.y)];
    const edge = k.x === 0;
    out.push(line(x, y0, x, y, 'mc-axis'));
    if (k.tick) out.push(el('circle', { class: 'mc-dot-on', cx: r1(x), cy: r1(y), r: 5 }), ...text(x + (edge ? 4 : -11), y - (edge ? 18 : 6), k.value, { width: 40, anchor: edge ? 'start' : 'end', cls: 'mc-big' }), ...text(x + (edge ? -8 : 0), y0 + 18, k.tick, { width: 40, anchor: edge ? 'start' : 'middle', cls: 'mc-s', font: 13, from: 'top' }));
    else {
      const name = text(x + 6, y + 10, L(k.name), { width: 292 - x, anchor: 'start', cls: 'mc-b', from: 'top' });
      out.push(...name, ...text(x + 6, y + 10 + 17 * name.length, L(k.value), { width: 292 - x, anchor: 'start', from: 'top' }));
    }
  }
  out.push(...text(x0, 18, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' }));
  out.push(...text(x1, 344, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' }));
  return [out, 354];
}

// Fishbone: a head on the right, three bones above and three below, in the order of the data.
function fishbone(m, L) {
  const Y = 176;
  const out = [line(16, Y, 234, Y, 'mc-spine'), path(`M18 ${Y}L2 ${Y - 26}V${Y + 26}Z`, 'mc-frame')];
  const names = [];
  m.bones.forEach((b, i) => {
    const up = i < 3 ? -1 : 1;
    const col = i % 3;
    const joint = 80 + col * 73;
    const end = joint - 42;
    const yEnd = Y + up * 116;
    out.push(line(joint, Y, end, yEnd, 'mc-bone'));
    // two twigs per bone: the notes with candidate causes
    for (const f of [0.34, 0.68]) out.push(line(joint - 42 * f, Y + up * 116 * f, joint - 42 * f - 27, Y + up * 116 * f, 'mc-twig'));
    const cx = [44, 134, 224][col];
    out.push(rect(cx - 43, yEnd + (up < 0 ? -42 : 0), 86, 42, 'mc-cell'));
    names.push(...text(cx, yEnd + up * 21, L(b), { width: 84, cls: 'mc-b mc-s', font: 13 }));
  });
  out.push(path(`M228 ${Y - 46}Q286 ${Y - 40} 299 ${Y}Q286 ${Y + 40} 228 ${Y + 46}Z`, 'mc-cell-on'));
  return [[...out, ...names, ...text(260, Y, L(m.head), { width: 80, cls: 'mc-b mc-s mc-on', font: 13 })], 352];
}

// A sheet with five columns, read from the middle one outwards. The names stand above and below in turn: 59 units is too
// narrow for a word of nine letters at a legible size.
function columns(m, L) {
  const k = m.columns.length;
  const [w, y0, h] = [(W - 4 - (k - 1) * 3) / k, 38, 232];
  const mid = (k - 1) / 2;
  const out = [];
  m.columns.forEach((c, i) => {
    const x = 2 + i * (w + 3);
    const cx = x + w / 2;
    const on = i === mid;
    out.push(rect(x, y0, w, h, on ? 'mc-cell-on' : 'mc-cell'));
    out.push(...text(cx, y0 + 21, L(c)[0], { cls: on ? 'mc-big mc-on' : 'mc-big' }));
    if (on) {
      const gap = (h - 54) / m.steps;
      for (let s = 0; s < m.steps; s++) {
        const y = y0 + 46 + s * gap;
        out.push(rect(x + 9, y, w - 18, gap - 13, 'mc-gap', 3));
        if (s) out.push(arrow(cx, y - 2, 0, 1, 'mc-head-bone', 8));
      }
    } else for (let s = 0; s < 4; s++) out.push(line(x + 10, y0 + 64 + s * 40, x + w - (s % 2 ? 22 : 10), y0 + 64 + s * 40, 'mc-rule'));
    const above = i % 2 === 0;
    const [tx, anchor] = i === 0 ? [2, 'start'] : i === k - 1 ? [W - 2, 'end'] : [cx, 'middle'];
    out.push(...text(tx, above ? 20 : y0 + h + 18, L(c), { width: 110, anchor, cls: 'mc-b' }));
  });
  const y = y0 + h + 44;
  out.push(line(150, y, 30, y, 'mc-arc'), line(150, y, 270, y, 'mc-arc'), arrow(22, y, -1, 0, 'mc-head', 11), arrow(278, y, 1, 0, 'mc-head', 11));
  out.push(el('circle', { class: 'mc-dot-on', cx: 150, cy: y, r: 6 }), ...text(150, y + 24, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, y + 38];
}

// Steps in a fixed order: a chain of arrows downwards, each with its question beside it.
function steps(m, L) {
  const [w, pitch, tip] = [108, 68, 14];
  const out = [];
  m.steps.forEach((s, i) => {
    const y = 4 + i * pitch;
    const h = pitch - 6;
    out.push(poly([[2, y], ...(i ? [[2 + w / 2, y + tip]] : []), [2 + w, y], [2 + w, y + h], [2 + w / 2, y + h + tip], [2, y + h]], 'mc-node-on'));
    out.push(...text(2 + w / 2, y + h / 2 + (i ? tip / 2 + 1 : 3), L(s.label), { width: w, cls: 'mc-b mc-on' }));
    out.push(...text(126, y + h / 2 + 3, L(s.ask), { width: 172, anchor: 'start' }));
    if (i) out.push(line(126, y - 3, 298, y - 3, 'mc-thin'));
  });
  return [out, 4 + m.steps.length * pitch + tip];
}

// A pyramid on its tip: the widest and strongest layer on top. up: it stands on its base, the last layer carries the rest.
// on: the layer that stands out, when it is another one.
function funnel(m, L) {
  const k = m.layers.length;
  const [y0, h, top, bottom] = [30, 62, ...(m.up ? [96, 296] : [296, 52])];
  const half = (y) => (top + ((bottom - top) * (y - y0)) / (k * h)) / 2;
  const out = [...text(2, 13, `${L(m.note)} ${m.up ? '↑' : '↓'}`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  const on = m.on ?? (m.up ? k - 1 : 0);
  m.layers.forEach((l, i) => {
    const [a, b] = [y0 + i * h, y0 + (i + 1) * h - 4];
    out.push(poly([[150 - half(a), a], [150 + half(a), a], [150 + half(b), b], [150 - half(b), b]], i === on ? 'mc-node-on' : 'mc-node'));
    out.push(...text(150, (a + b) / 2, L(l), { width: 2 * half(m.up ? a : b), cls: i === on ? 'mc-b mc-on' : 'mc-b' }));
  });
  return [out, y0 + k * h];
}

// Stairs, climbed from the bottom left: the first step is the lowest. mark: a number or letter before the name; on: the
// steps that stand out. note: a remark at the top left with an arrow down to the first step.
function stairs(m, L) {
  const k = m.steps.length;
  const [h, dx] = [Math.min(66, 352 / k), Math.min(34, 126 / (k - 1))];
  const out = [];
  m.steps.forEach((s, i) => {
    const [x, y] = [2 + i * dx, 2 + (k - 1 - i) * h];
    const tx = x + (s.mark ? 38 : 12);
    out.push(rect(x, y, 298 - x, h - 3, s.on ? 'mc-cell-on' : 'mc-cell', 3));
    if (s.mark) out.push(...text(x + 20, y + h / 2 - 1.5, s.mark, { width: 30, cls: s.on ? 'mc-big mc-on' : 'mc-big' }));
    if (s.sub) out.push(...text(tx, y + h / 2 + 10, L(s.sub), { width: 294 - tx, anchor: 'start', font: 13, cls: s.on ? 'mc-s mc-on' : 'mc-s' }));
    out.push(...text(tx, y + h / 2 - (s.sub ? 11 : 1.5), L(s.label), { width: 294 - tx, anchor: 'start', cls: s.on ? 'mc-b mc-on' : 'mc-b' }));
  });
  if (m.note) {
    const end = 2 + (k - 1) * h;
    const lines = text(2, 14, L(m.note), { width: (k - 1) * dx - 4, anchor: 'start', cls: 'mc-m', from: 'top' });
    out.push(...lines, line(16, 14 + lines.length * 17, 16, end - 12, 'mc-axis'), arrow(16, end - 4, 0, 1, 'mc-head-m'));
  }
  return [out, 2 + k * h];
}

// Blocks in a pyramid: one, three, nine. under: a line of text below each of the three, instead of the nine.
function blocks(m, L) {
  const out = [...text(2, 13, `${L(m.note)} ↓`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  const [a, b, c] = [32, 128, 224];
  out.push(rect(74, a, 152, 66, 'mc-cell-on'), ...text(150, a + 33, L(m.top), { width: 140, cls: 'mc-b mc-on' }));
  m.points.forEach((p, i) => {
    const x = 2 + i * 101;
    const cx = x + 47;
    out.unshift(path(`M150 ${a + 66}V${b - 15}H${cx}V${b}`, 'mc-link'));
    out.push(rect(x, b, 94, 66, 'mc-cell'), ...text(cx, b + 33, L(p), { width: 90, cls: 'mc-b' }));
    if (m.under) { out.push(...text(cx, b + 84, L(m.under[i]), { width: 96, cls: 'mc-s', font: 13, from: 'top' })); return; }
    for (let j = 0; j < 3; j++) {
      const fx = x + j * 32.5;
      out.unshift(path(`M${cx} ${b + 66}V${c - 15}H${r1(fx + 14.5)}V${c}`, 'mc-link'));
      out.push(rect(fx, c, 29, 56, 'mc-cell', 4));
      for (const y of [16, 28, 40]) out.push(line(fx + 7, c + y, fx + (y === 40 ? 16 : 22), c + y, 'mc-rule'));
    }
  });
  if (m.under) return [out, c + 70];
  out.push(...text(150, c + 76, L(m.facts), { width: 280, cls: 'mc-b' }));
  return [out, c + 90];
}

const SHAPES = { loop, quad, curve, stones, fishbone, shrink, columns, steps, funnel, streammap, stairs, blocks, stopbars, melon, rings, stack, iceberg, kata, strip, pipe, tiles, lanes, pareto, fork, scatter, sheet, ...lean, ...world, ...quality, ...project, ...talk, ...plan, ...earth, ...climate, ...resources, ...people, targets, verdict, voices, wander, loss, runs, gaugesplit, guard, mixing, cusum, ewma, probplot, ocap, ...agile, ...run, ...devops, ...it, ...rel, ...portfolio, costpile: cost.costpile, drivers: cost.drivers, doubling: cost.doubling, breakeven: cost.breakeven, twoways: cost.twoways, whale: cost.whale, deathspiral: cost.deathspiral, cashline: cost.cashline, discount: cost.discount, qualitycost: cost.qualitycost, boxscore: cost.boxscore, costbridge: cost.costbridge, pyramid: ot.pyramid, netlayers: ot.netlayers, nested: ot.nested, tasksite: ot.tasksite, twoway: ot.twoway, deadband: ot.deadband, nodetree: ot.nodetree, pubsub: ot.pubsub, spaghetti: ot.spaghetti, itot: ot.itot, ...plant, regimes, moody, pipesizes, duty, affinity, npsh, wirewater, threeways, exchange, ...secure, ...shop, ...speak, panpipe: proc.panpipe, zoomthree: proc.zoomthree, cascade: proc.cascade, squeeze: proc.squeeze, massbox: proc.massbox, recycle: proc.recycle, sankey: proc.sankey, pinchcurves: proc.pinchcurves, cubes: proc.cubes, capprofile: proc.capprofile, water: grid.water, peaks: grid.peaks, link: grid.link, feeder: grid.feeder, duration: grid.duration, hertz: grid.hertz, powertri: grid.powertri, baseline: grid.baseline, dayload: grid.dayload, torque: grid.torque, waves: grid.waves, projection, frame, errorline, fits, causes, bumpstep, damage, namecut, coincidence: station.coincidence, stackline: station.stackline, cablechecks: station.cablechecks, roads: station.roads, tripchain: station.tripchain, duval: station.duval, losscurve: station.losscurve, ageing: station.ageing, offsetwave: station.offsetwave, ...records, ...money, ...trade, ...voice, ...upkeep, ...safeguard, ...words, ...intake, ...moulding, ...joining, ...machining, ...power, ...power2, whbend: history.whbend, whwait: history.whwait, whpoints: history.whpoints, whcounts: history.whcounts, whshare: history.whshare, whline: history.whline, whbars: history.whbars, ...history2, duo: site.duo, queues: site.queues, shift: site.shift, twocounts: site.twocounts, busbar: site.busbar, parkfeed: site.parkfeed, ownline: site.ownline, tapfit: site.tapfit, slings: bench.slings, beamstress: bench.beamstress, fracfaces: bench.fracfaces, weldtoe: bench.weldtoe, twometals: bench.twometals, chartblobs: bench.chartblobs, clockface: bench.clockface, cablecut: bench.cablecut, echo: bench.echo, twoends: bench.twoends, trench: bench.trench, ...route, ...meet, ...kpi, ...goals, hiss, middles, xmr, redroute, newlimits, baselines, addup, rankgroups, ifthen, unlike, bothback, lineplan, jumpback, costscales, ...dash, ...cadence, ...behave, ...perftalk };
export const SHAPE_NAMES = Object.keys(SHAPES);

// The plain tree of one card: [nodes, height]. The content check reads it without a browser.
export function drawing(model, lang) {
  return SHAPES[model.shape](model.draw, (l) => l[lang]);
}

function toNode(n) {
  const node = document.createElementNS(NS, n.tag);
  for (const [k, v] of Object.entries(n.attrs)) node.setAttribute(k, String(v));
  if (n.text != null) node.textContent = n.text; else for (const kid of n.kids) node.append(toNode(kid));
  return node;
}
export function modelSvg(model, lang) {
  const [nodes, height] = drawing(model, lang);
  return toNode(el('svg', { class: 'mc-svg', viewBox: `0 0 ${W} ${height}`, role: 'img', 'aria-label': model.alt[lang], focusable: 'false' }, nodes));
}
// The small sign beside the name that says "this turns".
export const turnSign = () => toNode(el('svg', { class: 'mc-ico', viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' }, [el('path', { d: 'M4 12c0-3 3.6-5 8-5s8 2 8 5-3.6 5-8 5M15 14l-3 3 3 3' })]));

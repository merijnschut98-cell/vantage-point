// The drawings of world.history, second half: who stands where, sources and views set side by side. The first half is in
// modelhistory.js. Views get boxes of the same size and the same tone. No flags, no faces, no maps.
import { need, path, line, rect, arrow, text, down } from './modeldraw.js';
import { block } from './modelhistory.js';

// A box as high as its text needs: an optional small head, a bold name and a plain line.
function card(x, y, w, parts, cls = 'mc-cell', on = false) {
  const nodes = [];
  let h = 8;
  for (const [label, style] of parts) {
    if (!label) continue;
    const [t, th] = block(x + w / 2, y + h, label, { width: w - 6, anchor: 'middle', cls: on ? `${style} mc-on` : style, font: style === 'mc-s' ? 13 : 14 });
    nodes.push(...t);
    h += th + 2;
  }
  return [[rect(x, y, w, h + 6, cls, 8), ...nodes], h + 6];
}
// Boxes side by side get the height of the tallest, so that no view looks bigger than another.
function row(y, boxes) {
  const made = boxes.map(([x, w, parts, cls, on]) => card(x, y, w, parts, cls, on));
  const h = Math.max(...made.map(([, k]) => k));
  made.forEach(([nodes]) => { nodes[0].attrs.height = h; });
  return [made.flatMap(([nodes]) => nodes), h];
}

// A question on top, four answers below it in two rows of two.
export function whfour(m, L) {
  need(m.answers.length === 4, 'answers: four');
  const [top, th] = card(20, 2, 260, [[L(m.question), 'mc-b']], 'mc-cell-on', true);
  const out = [...top];
  let y = th + 22;
  out.push(line(150, th + 2, 150, th + 14, 'mc-arc'), arrow(150, th + 20, 0, 1, 'mc-head', 8));
  for (let i = 0; i < 4; i += 2) {
    const [nodes, h] = row(y, [0, 1].map((k) => [2 + k * 150, 146, [[L(m.answers[i + k].name), 'mc-b'], [L(m.answers[i + k].says), '']], 'mc-node']));
    out.push(...nodes);
    y += h + 6;
  }
  const [note, nh] = block(150, y + 4, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-m' });
  out.push(...note);
  return [out, y + nh + 8];
}

// A head and under it three or four boxes of the same size: views, or questions, one below the other.
export function whviews(m, L) {
  need(m.views.length === 3 || m.views.length === 4, 'views: three or four');
  const [head, hh] = block(150, 2, L(m.head), { width: 290, anchor: 'middle', cls: 'mc-b' });
  const out = [...head];
  const made = m.views.map((v) => card(2, 0, 296, [[L(v.name), 'mc-b'], [L(v.says), '']], 'mc-node')[1]);
  const h = Math.max(...made);
  let y = hh + 12;
  m.views.forEach((v) => {
    const [nodes] = card(2, y, 296, [[L(v.name), 'mc-b'], [L(v.says), '']], 'mc-node');
    nodes[0].attrs.height = h;
    out.push(...nodes);
    y += h + 6;
  });
  if (m.note) {
    const [note, nh] = block(150, y + 2, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-m' });
    out.push(...note);
    y += nh + 6;
  }
  return [out, y];
}

// Two columns: in each, who decides above, an arrow, and what it is about below.
export function whroutes(m, L) {
  need(m.ways.length === 2, 'ways: two');
  const out = [];
  let y = 2;
  const heads = m.ways.map((w, i) => block(76 + i * 148, y, L(w.name), { width: 140, anchor: 'middle', cls: 'mc-big', font: 22 }));
  out.push(...heads.flatMap(([n]) => n));
  y += Math.max(...heads.map(([, h]) => h)) + 8;
  const [top, th] = row(y, m.ways.map((w, i) => [4 + i * 148, 144, [[L(w.who), 'mc-b']], i ? 'mc-cell-on' : 'mc-node', !!i]));
  out.push(...top);
  y += th + 4;
  m.ways.forEach((w, i) => out.push(...down(76 + i * 148, y, y + 36)));
  out.push(...text(150, y + 17, L(m.verb), { width: 90, cls: 'mc-m' }));
  y += 40;
  const [low, lh] = row(y, m.ways.map((w, i) => [4 + i * 148, 144, [[L(w.what), '']]]));
  out.push(...low);
  y += lh + 8;
  const [note, nh] = block(150, y, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-m' });
  out.push(...note);
  return [out, y + nh + 4];
}

// Two camps side by side, each a list of names, and below them who stood outside both.
export function whcamps(m, L) {
  need(m.camps.length === 2 && m.camps.every((c) => c.members.length >= 1), 'camps: two');
  const out = [];
  const [boxes, h] = row(2, m.camps.map((c, i) => [i * 153, 147, [[c.name && L(c.name), 'mc-b'], ...c.members.map((x) => [L(x), 'mc-s'])], i ? 'mc-cell' : 'mc-node']));
  out.push(...boxes, line(150, 4, 150, h, 'mc-stop'));
  let y = h + 8;
  const [mid, mh] = block(150, y, L(m.between), { width: 280, anchor: 'middle', cls: 'mc-m' });
  out.push(...mid);
  y += mh + 8;
  const [outside, oh] = card(30, y, 240, [[L(m.outside.name), 'mc-b'], [L(m.outside.says), '']], 'mc-ext-solid');
  out.push(...outside);
  return [out, y + oh + 2];
}

// Then and now: a row for every condition the comparison needs, a filled or an open mark in each column.
export function whcols(m, L) {
  need(m.rows.length === 3 && m.rows.every((r) => r.then && typeof r.now === 'boolean'), 'rows: three, all true then');
  const out = [...text(212, 14, L(m.thenName), { width: 50, cls: 'mc-big' }), ...text(270, 14, L(m.nowName), { width: 50, cls: 'mc-big' })];
  let y = 34;
  const mark = (x, cy, yes) => (yes ? [rect(x - 15, cy - 15, 30, 30, 'mc-cell-on', 15), path(`M${x - 8} ${cy}l3 -3l4 4l8 -9l3 3l-11 12Z`, 'mc-head-bone')] : [rect(x - 15, cy - 15, 30, 30, 'mc-ghost', 15), path(`M${x - 7} ${cy - 7}l14 14M${x + 7} ${cy - 7}l-14 14`, 'mc-frame')]);
  for (const r of m.rows) {
    const [label, h] = block(4, y + 8, L(r.label), { width: 170, cls: r.core ? 'mc-b' : '' });
    const tall = Math.max(h + 16, 48);
    out.push(rect(0, y, 300, tall, r.core ? 'mc-node' : 'mc-gap', 6), ...label, ...mark(212, y + tall / 2, true), ...mark(270, y + tall / 2, r.now));
    y += tall + 6;
  }
  const [note, nh] = block(150, y + 6, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-m' });
  out.push(...note);
  return [out, y + nh + 10];
}

// Several kinds of source, each with its own line, into one finding.
export function whsources(m, L) {
  need(m.sources.length === 4, 'sources: four');
  const out = [];
  let y = 2;
  for (let i = 0; i < 4; i += 2) {
    const [nodes, h] = row(y, [0, 1].map((k) => [2 + k * 152, 144, [[L(m.sources[i + k]), 'mc-b']], 'mc-node']));
    out.push(...nodes);
    y += h + 12;
  }
  // a spine between the two columns carries every line down
  out.unshift(line(150, 26, 150, y + 20, 'mc-arc'), line(146, 26, 154, 26, 'mc-arc'));
  out.push(arrow(150, y + 30, 0, 1, 'mc-head', 11));
  const [end, eh] = card(30, y + 34, 240, [[L(m.to), 'mc-b']], 'mc-cell-on', true);
  out.push(...end);
  const [note, nh] = block(150, y + 34 + eh + 8, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-m' });
  out.push(...note);
  return [out, y + 34 + eh + nh + 14];
}

// Two great powers that do not fight each other, and below them two sides in a third country that do.
export function whproxy(m, L) {
  const out = [];
  const [top, th] = row(2, m.powers.map((p, i) => [i ? 176 : 2, 122, [[L(p), 'mc-b']], 'mc-node']));
  out.push(...top);
  const mid = 2 + th / 2;
  out.push(line(128, mid, 172, mid, 'mc-dash'));
  const [no, nh] = block(150, th + 6, L(m.never), { width: 160, anchor: 'middle', cls: 'mc-m' });
  out.push(...no);
  let y = th + nh + 10;
  out.push(...down(40, th + 6, y + 40), ...down(260, th + 6, y + 40));
  const [help, hh] = block(150, y + 8, L(m.help), { width: 160, anchor: 'middle', cls: 'mc-m' });
  out.push(...help);
  y += 44;
  const [country, ch] = block(150, y + 8, L(m.country), { width: 270, anchor: 'middle', cls: 'mc-m' });
  const [sides, sh] = row(y + ch + 16, m.sides.map((s, i) => [i ? 176 : 12, 112, [[L(s), 'mc-b mc-on']], 'mc-cell-on']));
  const cy = y + ch + 16 + sh / 2;
  out.push(rect(2, y, 296, ch + sh + 26, 'mc-frame', 14), ...country, ...sides);
  out.push(line(132, cy, 168, cy, 'mc-arc'), arrow(126, cy, -1, 0, 'mc-head', 10), arrow(174, cy, 1, 0, 'mc-head', 10));
  y += ch + sh + 34;
  const [note, k] = block(150, y, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-b' });
  out.push(...note);
  return [out, y + k + 4];
}

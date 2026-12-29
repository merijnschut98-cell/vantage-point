// The model cards of speak.talk and speak.voice: a message in two halves, a sentence with hooks, pauses in a phrase,
// pitch lines, breath and more. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through mc-.
import { need, r1, el, path, line, poly, rect, arrow, wrap, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const tall = (label, width) => wrap(label, width).length * 17;

// One speech bubble cut across: top and bottom { name, ask }.
export function halves(m, L) {
  const out = [rect(2, 2, 296, 258, 'mc-cell', 26), poly([[46, 259], [26, 296], [90, 259]], 'mc-cell')];
  out.push(rect(12, 134, 276, 116, 'mc-cell-on', 18), path('M10 126l23 -8 23 8 23 -8 23 8 23 -8 23 8 23 -8 23 8 23 -8 23 8 23 -8 23 8', 'mc-dash'));
  out.push(...text(150, 46, L(m.top.name), { width: 260, cls: 'mc-big' }), ...text(150, 82, L(m.top.ask), { width: 250, from: 'top' }));
  out.push(...text(150, 164, L(m.bottom.name), { width: 260, cls: 'mc-big mc-on' }), ...text(150, 200, L(m.bottom.ask), { width: 246, cls: 'mc-on', from: 'top' }));
  return [out, 298];
}

// What you notice on the left, what you do on the right, a row each: ways { when, then }.
export function rows(m, L) {
  need(m.ways.length >= 2 && m.ways.length <= 5, 'ways: two to five');
  const out = [];
  let y = 2;
  for (const w of m.ways) {
    const h = Math.max(48, tall(L(w.when), 120) + 14, tall(L(w.then), 126) + 14);
    out.push(rect(2, y, 134, h, 'mc-cell'), ...text(69, y + h / 2, L(w.when), { width: 122 }));
    out.push(arrow(154, y + h / 2, 1, 0, 'mc-head', 12), line(139, y + h / 2, 144, y + h / 2, 'mc-arc'));
    out.push(rect(158, y, 140, h, 'mc-cell-on'), ...text(228, y + h / 2, L(w.then), { width: 126, cls: 'mc-b mc-on' }));
    y += h + 7;
  }
  return [out, y - 5];
}

// Two ways of saying it, and what comes back each time: panels { head, say, back }; the second one stands out.
export function pair(m, L) {
  need(m.panels.length === 2, 'panels: exactly two');
  const out = [];
  let y = 2;
  m.panels.forEach((p, i) => {
    const a = tall(L(p.say), 224) + 18;
    const b = tall(L(p.back), 224) + 18;
    out.push(...text(4, y + 14, L(p.head), { width: 290, anchor: 'start', cls: 'mc-b' }));
    y += 28;
    out.push(rect(2, y, 250, a, i ? 'mc-cell-on' : 'mc-cell', 12), ...text(127, y + a / 2, L(p.say), { width: 224, cls: i ? 'mc-b mc-on' : '' }));
    y += a + 6;
    out.push(rect(48, y, 250, b, 'mc-zone', 12), ...text(173, y + b / 2, L(p.back), { width: 224 }));
    y += b + 16;
  });
  return [out, y - 14];
}

// Words from one sentence, each on a hook; the marked one has the most behind it. words { word, big }, note, said? (the sentence, above).
export function hooks(m, L) {
  need(m.words.length >= 2 && m.words.length <= 4 && m.words.filter((w) => w.big).length === 1, 'words: two to four, one of them big');
  const top = m.said ? tall(L(m.said), 280) + 14 : 0;
  const out = [...(m.said ? text(150, 18, L(m.said), { width: 280, cls: 'mc-b', from: 'top' }) : []), line(36, top + 4, 36, top + 4 + m.words.length * 62, 'mc-axis')];
  let y = top + 14;
  for (const w of m.words) {
    out.push(path(`M36 ${y + 12}H70q14 0 14 14a9 9 0 0 1 -18 2`, 'mc-ladder'));
    out.push(rect(96, y, 200, 44, w.big ? 'mc-cell-on' : 'mc-cell', 10), ...text(196, y + 22, L(w.word), { width: 186, cls: w.big ? 'mc-big mc-on' : 'mc-b' }));
    y += 62;
  }
  out.push(...text(150, y + 16, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, y + 38];
}

// A sentence in pieces from top to bottom. items: { text, on, tag } or { gap, bad }: a silence or a breath between pieces.
export function phrases(m, L) {
  need(m.items.length >= 3 && m.items.length <= 7, 'items: three to seven');
  const out = [];
  let y = 2;
  for (const it of m.items) {
    if (it.gap) {
      out.push(line(8, y + 13, 92, y + 13, 'mc-dash'), line(208, y + 13, 292, y + 13, 'mc-dash'));
      out.push(...text(150, y + 13, L(it.gap), { width: 110, cls: it.bad ? 'mc-m' : 'mc-b' }));
      if (it.bad) out.push(line(266, y + 5, 282, y + 21, 'mc-hop'), line(282, y + 5, 266, y + 21, 'mc-hop'));
      y += 30;
      continue;
    }
    const w = it.tag ? 190 : 270;
    const h = Math.max(36, tall(L(it.text), w) + 14);
    out.push(rect(2, y, 296, h, it.on ? 'mc-cell-on' : 'mc-cell', 10), ...text(it.tag ? 14 : 150, y + h / 2, L(it.text), { width: w, anchor: it.tag ? 'start' : 'middle', cls: it.on ? 'mc-b mc-on' : '' }));
    if (it.tag) out.push(...text(288, y + h / 2, L(it.tag), { width: 80, anchor: 'end', cls: it.on ? 'mc-s mc-on' : 'mc-s mc-m' }));
    y += h + 4;
  }
  return [out, y - 2];
}

// The same talking twice: with its pauses counted, and with the pauses taken out. all, talk, pause.
export function rate(m, L) {
  const out = [...text(2, 14, L(m.all), { width: 290, anchor: 'start', cls: 'mc-b' })];
  const block = (x, y, w) => [rect(x, y, w, 46, 'mc-cell-on', 4), ...[12, 24, 16, 30, 14].map((h, k) => rect(x + 9 + k * 9, y + 23 - h / 2, 4, h, 'mc-gap', 2))];
  let x = 2;
  [70, 92, 62].forEach((w, i) => {
    out.push(...block(x, 32, w));
    x += w;
    if (i < 2) { out.push(rect(x, 32, 36, 46, 'mc-lost', 0), ...text(x + 18, 94, L(m.pause), { width: 60, cls: 'mc-m' })); x += 36; }
  });
  out.push(path('M2 108v8H298v-8', 'mc-frame'), ...text(150, 134, L(m.talk), { width: 290, cls: 'mc-m' }));
  out.push(...text(2, 184, L(m.bare), { width: 290, anchor: 'start', cls: 'mc-b' }));
  x = 2;
  for (const w of [70, 92, 62]) { out.push(...block(x, 202, w - 2)); x += w; }
  out.push(path('M2 260v8H224v-8', 'mc-frame'), ...text(113, 286, L(m.only), { width: 220, cls: 'mc-m' }));
  return [out, 300];
}

// One sentence four times, another word in front each time, and what it then says. words (4), means (4).
export function stresswords(m, L) {
  need(m.words.length === 4 && m.means.length === 4, 'words and means: four each');
  const out = [];
  m.means.forEach((mean, i) => {
    const y = 2 + i * 82;
    m.words.forEach((w, k) => {
      const x = 2 + k * 75;
      const on = i === k;
      out.push(rect(x, y + (on ? 0 : 5), 71, on ? 38 : 28, on ? 'mc-cell-on' : 'mc-cell', 8), ...text(x + 35.5, y + 19, L(w), { width: 70, cls: on ? 'mc-b mc-on' : 'mc-s', font: on ? 14 : 13 }));
    });
    out.push(...text(150, y + 56, L(mean), { width: 290, cls: 'mc-m' }));
  });
  return [out, 326];
}

// Lines over time, one panel each: panels { head, note, line: heights 0 to 100 }.
export function tones(m, L) {
  need(m.panels.length === 2, 'panels: exactly two');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 166;
    out.push(rect(2, y, 296, 156, i ? 'mc-zone' : 'mc-cell', 10), ...text(14, y + 20, L(p.head), { width: 270, anchor: 'start', cls: 'mc-b' }), ...text(14, y + 138, L(p.note), { width: 280, anchor: 'start', cls: 'mc-m' }));
    const pts = p.line.map((v, k) => [20 + (k * 256) / (p.line.length - 1), y + 118 - v * 0.8]);
    out.push(path(`M${pts.map((q) => q.map(r1).join(' ')).join('L')}`, 'mc-curve'), dot(...pts[pts.length - 1], 7, 'mc-head-on'));
  });
  return [out, 324];
}

// Three stations from air to words: stages (3 of { name, does }): lungs, vocal folds, mouth.
export function voicebox(m, L) {
  need(m.stages.length === 3, 'stages: exactly three');
  const icons = [
    (y) => [path(`M24 ${y + 14}Q8 ${y + 30} 12 ${y + 66}Q30 ${y + 74} 40 ${y + 62}V${y + 24}Q34 ${y + 12} 24 ${y + 14}Z`, 'mc-node-on'), path(`M66 ${y + 14}Q82 ${y + 30} 78 ${y + 66}Q60 ${y + 74} 50 ${y + 62}V${y + 24}Q56 ${y + 12} 66 ${y + 14}Z`, 'mc-node-on'), line(45, y + 6, 45, y + 30, 'mc-arc')],
    (y) => [dot(45, y + 42, 30, 'mc-node'), path(`M45 ${y + 16}Q30 ${y + 42} 24 ${y + 66}`, 'mc-arc'), path(`M45 ${y + 16}Q60 ${y + 42} 66 ${y + 66}`, 'mc-arc')],
    (y) => [path(`M14 ${y + 42}Q45 ${y + 6} 76 ${y + 42}Q45 ${y + 80} 14 ${y + 42}Z`, 'mc-node-on'), path(`M24 ${y + 42}Q45 ${y + 30} 66 ${y + 42}Q45 ${y + 60} 24 ${y + 42}Z`, 'mc-gap')],
  ];
  const out = [];
  m.stages.forEach((s, i) => {
    const y = 2 + i * 112;
    out.push(...icons[i](y), rect(96, y, 202, 86, 'mc-cell', 10), ...text(108, y + 22, L(s.name), { width: 184, anchor: 'start', cls: 'mc-b' }), ...text(108, y + 46, L(s.does), { width: 184, anchor: 'start', from: 'top' }));
    if (i < 2) out.push(line(197, y + 89, 197, y + 100, 'mc-arc'), arrow(197, y + 110, 0, 1, 'mc-head', 12));
  });
  return [out, 312];
}

// Two breathing bodies side by side. low, high: { name, note }.
export function torso(m, L) {
  const out = [];
  [[m.low, 75], [m.high, 225]].forEach(([s, cx], i) => {
    out.push(dot(cx, 60, 18, 'mc-node'), path(`M${cx - 44} 112Q${cx - 40} 88 ${cx} 86Q${cx + 40} 88 ${cx + 44} 112L${cx + 32} 232H${cx - 32}Z`, 'mc-cell'));
    out.push(path(i ? `M${cx - 36} 152Q${cx} 112 ${cx + 36} 152` : `M${cx - 34} 180Q${cx} 164 ${cx + 34} 180`, 'mc-curve'));
    if (i) for (const d of [-1, 1]) out.push(line(cx + d * 40, 88, cx + d * 40, 60, 'mc-hop'), arrow(cx + d * 40, 46, 0, -1, 'mc-head-on', 14));
    else for (const d of [-1, 1]) out.push(line(cx + d * 36, 206, cx + d * 52, 206, 'mc-hop'), arrow(cx + d * 66, 206, d, 0, 'mc-head-on', 14));
    out.push(...text(cx, 22, L(s.name), { width: 140, cls: 'mc-big' }), ...text(cx, 258, L(s.note), { width: 138, from: 'top' }));
  });
  return [out, 312];
}

// The same voice twice: loud to all sides, and aimed at the listener at the back. loud, aimed: { name, note }.
export function aim(m, L) {
  const person = (x, y, cls) => [dot(x, y, 13, cls), path(`M${x - 18} ${y + 38}a18 22 0 0 1 36 0z`, cls)];
  const out = [...text(2, 14, L(m.loud.name), { width: 290, anchor: 'start', cls: 'mc-b' }), ...person(84, 62, 'mc-node-on')];
  for (const [dx, dy] of [[-1, 0], [1, 0], [-0.7, -0.6], [0.7, -0.6], [-0.7, 0.6], [0.7, 0.6]]) out.push(line(84 + dx * 24, 74 + dy * 30, 84 + dx * 54, 74 + dy * 46, 'mc-arc'));
  out.push(...person(276, 62, 'mc-node'), ...text(2, 142, L(m.loud.note), { width: 290, anchor: 'start', cls: 'mc-m', from: 'top' }));
  out.push(...text(2, 196, L(m.aimed.name), { width: 290, anchor: 'start', cls: 'mc-b' }), poly([[52, 252], [252, 232], [252, 284], [52, 264]], 'mc-zone'));
  out.push(...person(28, 246, 'mc-node-on'), line(56, 258, 236, 258, 'mc-arc'), arrow(252, 258, 1, 0, 'mc-head', 16), ...person(276, 246, 'mc-node'));
  out.push(...text(2, 310, L(m.aimed.note), { width: 290, anchor: 'start', cls: 'mc-m', from: 'top' }));
  return [out, 346];
}

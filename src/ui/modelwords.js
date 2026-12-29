// The model cards of speak.words: a sentence that grows, a sieve, a parcel with three labels, a wall that does not move
// and more. Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, r1, el, path, line, poly, rect, arrow, wrap, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const cross = (x, y, w, h) => [line(x + 6, y + 6, x + w - 6, y + h - 6, 'mc-line'), line(x + w - 6, y + 6, x + 6, y + h - 6, 'mc-line')];
const b = (cls = '') => `mc-b ${cls}`.trim();

// Topic, message, core sentence: the same sentence, one piece longer each time.
export function grow(m, L) {
  need(m.rows.length === 3 && m.pieces.length === 3, 'rows and pieces: three');
  const widths = [80, 76, 132];
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 4 + i * 100;
    out.push(...text(2, y + 14, L(r), { width: 290, anchor: 'start', cls: 'mc-m' }));
    let x = 2;
    for (let j = 0; j <= i; j++) {
      const on = j === i;
      out.push(rect(x, y + 28, widths[j] - 3, 60, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + (widths[j] - 3) / 2, y + 58, L(m.pieces[j]), { width: widths[j] - 6, cls: on ? b('mc-on') : b() }));
      x += widths[j];
    }
  });
  return [out, 296];
}

// One core sentence, three points that hang from it, and a full stop.
export function threepoints(m, L) {
  const out = [rect(2, 2, 296, 56, 'mc-cell-on'), ...text(150, 30, L(m.core), { width: 280, cls: b('mc-on') })];
  for (let i = 0; i < 3; i++) {
    const x = 2 + i * 101;
    out.push(line(x + 47, 58, x + 47, 90, 'mc-arc'), rect(x, 90, 94, 84, 'mc-cell'));
    out.push(...text(x + 47, 110, String(i + 1), { cls: 'mc-big' }), ...text(x + 47, 146, L(m.point), { width: 90, cls: b() }));
  }
  out.push(dot(150, 232, 30, 'mc-dot-on'), ...text(150, 288, L(m.stop), { width: 280, cls: b() }));
  return [out, 300];
}

// A talk as one strip: three pieces are crossed out, the point is what is left.
export function strike(m, L) {
  need(m.out.length === 3, 'out: three');
  const out = [];
  let y = 2;
  m.out.forEach((o) => {
    out.push(rect(2, y, 296, 50, 'mc-lost'), ...cross(2, y, 66, 50), ...text(176, y + 25, L(o), { width: 200, cls: 'mc-m' }));
    y += 58;
  });
  out.push(arrow(150, y + 30, 0, 1), line(150, y + 4, 150, y + 22, 'mc-arc'));
  out.push(rect(2, y + 38, 296, 62, 'mc-cell-on'), ...text(150, y + 69, L(m.keep), { width: 280, cls: b('mc-on') }));
  return [out, y + 102];
}

// A sieve: the loose bits fall through, three things stay on top.
export function sieve3(m, L) {
  need(m.keep.length === 3, 'keep: three');
  const out = [];
  m.keep.forEach((k, i) => {
    const y = 2 + i * 62;
    out.push(rect(34, y, 232, 54, 'mc-cell-on', 12), ...text(150, y + 27, L(k), { width: 216, cls: b('mc-on') }));
  });
  out.push(path('M8 176Q150 236 292 176', 'mc-arc'));
  for (let i = 1; i < 12; i++) out.push(line(8 + i * 23.6, 184 + 26 * Math.sin((i / 12) * Math.PI), 8 + i * 23.6, 192 + 26 * Math.sin((i / 12) * Math.PI), 'mc-line'));
  for (const [x, y, r] of [[70, 232, 5], [108, 248, 4], [146, 228, 6], [178, 252, 4], [214, 234, 5], [128, 266, 4], [200, 270, 3], [90, 268, 3]]) out.push(dot(x, y, r, 'mc-node'));
  out.push(...text(150, 298, L(m.gone), { width: 280, cls: 'mc-m' }));
  return [out, 310];
}

// A closed envelope for what you keep back for now, with three things said about it.
export function envelope(m, L) {
  need(m.say.length === 3, 'say: three');
  const out = [rect(2, 2, 296, 96, 'mc-cell'), path('M2 8L150 64L298 8', 'mc-frame'), ...text(150, 82, L(m.later), { width: 280, cls: b() })];
  m.say.forEach((s, i) => {
    const y = 112 + i * 62;
    out.push(rect(2, y, 296, 54, i === 2 ? 'mc-cell-on' : 'mc-cell'), dot(28, y + 27, 16, i === 2 ? 'mc-gap' : 'mc-dot-on'));
    out.push(...text(28, y + 27, String(i + 1), { cls: b() }), ...text(56, y + 27, L(s), { width: 232, anchor: 'start', cls: i === 2 ? b('mc-on') : b() }));
  });
  return [out, 296];
}

// A parcel with a string and three address labels.
export function parcel(m, L) {
  need(m.tags.length === 3, 'tags: three');
  const out = [rect(2, 30, 150, 190, 'mc-cell', 8), line(77, 30, 77, 220, 'mc-arc'), line(2, 92, 152, 92, 'mc-arc'), path('M77 92q-34 -34 -22 -52q14 -8 22 52q8 -60 24 -52q10 18 -24 52', 'mc-arc')];
  m.tags.forEach((t, i) => {
    const y = 40 + i * 66;
    out.push(line(152, y + 24, 172, y + 24, 'mc-line'), poly([[172, y + 24], [188, y], [298, y], [298, y + 48], [188, y + 48]], 'mc-cell-on'), dot(190, y + 24, 4, 'mc-gap'));
    out.push(...text(243, y + 24, L(t), { width: 100, cls: b('mc-on') }));
  });
  out.push(...text(150, 262, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, 290];
}

// A sound wave: low for the friendly part and the reason, high for the word no.
export function wave(m, L) {
  const bars = [[26, 34], [42, 46], [58, 30], [74, 40], [116, 190], [132, 224], [148, 200], [164, 214], [206, 38], [222, 46], [238, 28], [254, 36]];
  const out = bars.map(([x, h], i) => rect(x, 150 - h / 2, 10, h, i > 3 && i < 8 ? 'mc-dot-on' : 'mc-cell', 5));
  out.push(...text(52, 208, L(m.warm), { width: 92, cls: b(), from: 'top' }), ...text(145, 288, L(m.no), { width: 110, cls: b() }), ...text(244, 208, L(m.reason), { width: 100, cls: b(), from: 'top' }));
  return [out, 302];
}

// The push gets bigger each time, the answer stays the same size.
export function pushwall(m, L) {
  const out = [...text(2, 14, L(m.push), { width: 140, anchor: 'start', cls: 'mc-m' }), ...text(298, 14, L(m.same), { width: 150, anchor: 'end', cls: 'mc-m' }), rect(138, 34, 12, 262, 'mc-node-on', 4)];
  [8, 18, 32].forEach((h, i) => {
    const y = 76 + i * 90;
    out.push(rect(6 + (2 - i) * 22, y - h / 2, 108 - (2 - i) * 22, h, 'mc-cell', 3), poly([[134, y], [112, y - h / 2 - 8], [112, y + h / 2 + 8]], 'mc-head'));
    out.push(rect(164, y - 38, 134, 76, 'mc-cell-on'));
    m.steps.forEach((s, j) => out.push(...text(231, y - 20 + j * 20, L(s), { width: 128, cls: b('mc-on') })));
  });
  return [out, 298];
}

// The same message for everyone, and three sliders that you set per person.
export function sliders(m, L) {
  need(m.knobs.length === 3, 'knobs: three');
  const out = [rect(2, 2, 296, 58, 'mc-cell-on'), ...text(150, 31, L(m.core), { width: 280, cls: b('mc-on') })];
  const at = [[0.2, 0.75], [0.7, 0.3], [0.35, 0.8]];
  m.knobs.forEach((k, i) => {
    const y = 92 + i * 62;
    out.push(...text(4, y, L(k), { width: 80, anchor: 'start', cls: b() }), line(84, y, 292, y, 'mc-line'));
    out.push(dot(84 + 208 * at[i][0], y, 11, 'mc-node'), dot(84 + 208 * at[i][1], y, 11, 'mc-dot-on'));
  });
  out.push(dot(20, 284, 9, 'mc-node'), ...text(36, 284, L(m.team), { width: 110, anchor: 'start' }), dot(170, 284, 9, 'mc-dot-on'), ...text(186, 284, L(m.friend), { width: 110, anchor: 'start' }));
  return [out, 298];
}

// Your point is pushed smaller from four sides: the dashed box is the size it had.
export function press(m, L) {
  need(m.kinds.length === 4, 'kinds: four');
  const out = [rect(52, 96, 196, 130, 'mc-lost'), rect(96, 134, 108, 54, 'mc-cell-on'), ...text(150, 161, L(m.core), { width: 100, cls: b('mc-on') })];
  [[4, 40, 92, 130, 'start'], [296, 40, 208, 130, 'end'], [4, 282, 92, 192, 'start'], [296, 282, 208, 192, 'end']].forEach(([x, y, tx, ty, anchor], i) => {
    out.push(...text(x, y, L(m.kinds[i]), { width: 130, anchor, cls: b() }));
    const [sx, sy] = [anchor === 'start' ? 34 : 266, y < 160 ? y + 16 : y - 16];
    out.push(line(sx, sy, tx, ty, 'mc-arc'), arrow(tx, ty, tx - sx, ty - sy, 'mc-head', 13));
  });
  return [out, 300];
}

// A hedge sprinkled over the whole sentence, against one hedge at the place of the doubt.
export function hedge(m, L) {
  const out = [...text(2, 14, L(m.stacked), { width: 290, anchor: 'start', cls: 'mc-m' }), rect(2, 30, 296, 60, 'mc-cell')];
  for (const x of [24, 70, 112, 160, 204, 250]) out.push(path(`M${x} 74V46`, 'mc-line'), poly([[x, 46], [x + 26, 53], [x, 60]], 'mc-warn'));
  out.push(...text(2, 140, L(m.aimed), { width: 290, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(2, 156, 186, 80, 'mc-cell-on'), ...text(95, 196, L(m.know), { width: 172, cls: b('mc-on') }), rect(192, 156, 106, 80, 'mc-lost'));
  out.push(path('M245 176v-28', 'mc-line'), poly([[245, 148], [273, 156], [245, 164]], 'mc-head'), ...text(245, 202, L(m.unsure), { width: 100, cls: b() }));
  return [out, 240];
}

// A range on a ruler, what it hangs on, and the smaller range after measuring.
export function bandruler(m, L) {
  const ruler = (y) => [line(6, y + 24, 294, y + 24, 'mc-axis'), ...Array.from({ length: 13 }, (_, i) => line(6 + i * 24, y + 24, 6 + i * 24, y + 31, 'mc-line'))];
  const out = [...text(150, 14, L(m.range), { width: 280, cls: b() }), rect(54, 30, 192, 24, 'mc-cell-on'), ...ruler(30)];
  out.push(...text(54, 76, L(m.low), { width: 90, cls: 'mc-m' }), ...text(246, 76, L(m.high), { width: 90, cls: 'mc-m' }));
  out.push(line(150, 56, 150, 102, 'mc-dash'), rect(40, 104, 220, 52, 'mc-cell'), ...text(150, 130, L(m.on), { width: 208, cls: b() }));
  out.push(line(150, 158, 150, 196, 'mc-arc'), arrow(150, 206, 0, 1), ...text(150, 228, L(m.later), { width: 280, cls: b() }));
  out.push(rect(126, 244, 72, 24, 'mc-cell-on'), ...ruler(244));
  return [out, 278];
}

// "Yes, but" wipes out the first sentence; two sentences with a pause keep both.
export function twosaid(m, L) {
  const out = [rect(2, 2, 296, 56, 'mc-cell'), ...text(150, 30, L(m.erased), { width: 270, cls: 'mc-m' }), line(46, 30, 254, 30, 'mc-arc')];
  out.push(rect(2, 66, 296, 44, 'mc-lost'), ...text(150, 88, L(m.but), { width: 270, cls: b() }));
  out.push(line(2, 134, 298, 134, 'mc-thin'));
  out.push(rect(2, 156, 250, 60, 'mc-cell'), ...text(127, 186, L(m.shared), { width: 236, cls: b() }));
  out.push(...text(150, 238, L(m.pause), { width: 280, cls: 'mc-m' }));
  out.push(rect(46, 260, 252, 60, 'mc-cell-on'), ...text(172, 290, L(m.view), { width: 238, cls: b('mc-on') }));
  return [out, 322];
}

// Three sentences about what happened, a line for now, and one about what comes.
export function nowline(m, L) {
  need(m.back.length === 3, 'back: three');
  const out = [];
  const row = (s, y, n, on) => {
    out.push(rect(2, y, 296, 58, on ? 'mc-cell-on' : 'mc-cell'), dot(28, y + 29, 16, on ? 'mc-gap' : 'mc-dot-on'), ...text(28, y + 29, String(n), { cls: b() }));
    out.push(...text(56, y + 19, L(s.name), { width: 236, anchor: 'start', cls: on ? b('mc-on') : b() }), ...text(56, y + 40, L(s.ask), { width: 236, anchor: 'start', cls: on ? 'mc-s mc-on' : 'mc-s', font: 13 }));
  };
  m.back.forEach((s, i) => row(s, 2 + i * 66, i + 1, false));
  out.push(line(2, 212, 208, 212, 'mc-dash'), ...text(298, 212, L(m.now), { width: 90, anchor: 'end', cls: 'mc-m' }));
  row(m.ahead, 226, 4, true);
  return [out, 286];
}

// A warning of one sentence, the news, and then a long stretch of nothing.
export function quiet(m, L) {
  const out = [rect(62, 2, 176, 44, 'mc-lost'), ...text(150, 24, L(m.warn), { width: 164, cls: 'mc-m' })];
  out.push(arrow(150, 66, 0, 1), line(150, 48, 150, 58, 'mc-arc'));
  out.push(rect(2, 68, 296, 84, 'mc-cell-on'), ...text(150, 110, L(m.news), { width: 270, cls: 'mc-big mc-on' }));
  out.push(rect(2, 160, 296, 140, 'mc-zone', 8), ...text(150, 186, L(m.still), { width: 270, cls: b() }));
  for (let i = 1; i <= 5; i++) out.push(dot(40 + i * 37, 240, 14, 'mc-gap'), ...text(40 + i * 37, 240, String(i), { cls: b() }));
  out.push(...text(150, 278, L(m.wait), { width: 280, cls: 'mc-m' }));
  return [out, 302];
}

// The drawings of world.power, second half: forms of government, votes and polls, the UN, war and the news. The first
// half is in modelpower.js. Same pencil and rules as modelshapes.js: data in, plain nodes out. No flags, no weapons,
// no faces, no map, no figures of victims.
import { need, r1, path, line, rect, arrow, text, dot, person, tick, down } from './modeldraw.js';

const S = { font: 13 };
const side = (x1, x2, y, cls = 'mc-arc', head = 'mc-head') => [line(x1, y, x2 - Math.sign(x2 - x1) * 7, y, cls), arrow(x2, y, x2 - x1, 0, head, 10)];
const box = (x, y, w, h, label, cls, on = false) => [rect(x, y, w, h, cls), ...text(x + w / 2, y + h / 2, label, { width: w - 6, cls: on ? 'mc-b mc-on' : 'mc-b' })];
const paper = (x, y, w, h) => [rect(x, y, w, h, 'mc-gap', 3), rect(x, y, w, h, 'mc-frame', 3), ...[1, 0.7, 1, 0.8].map((n, i) => line(x + 6, y + 10 + i * 8, x + 6 + (w - 12) * n, y + 10 + i * 8, 'mc-rule'))];

// Who the voters choose, and where the head of government comes from. The one who governs stands out.
export function pwballot(m, L) {
  need(m.countries.length === 3, 'three countries');
  const out = [];
  const row = (y, name) => out.push(...text(2, y + 10, L(name), { width: 290, anchor: 'start', cls: 'mc-m' }), ...person(28, y + 46), ...text(28, y + 70, L(m.voters), { width: 60, cls: 'mc-s', ...S }));
  const go = (x1, x2, y) => side(x1, x2, y);
  row(0, m.countries[0]);
  out.push(...go(44, 196, 46), ...box(198, 20, 100, 52, L(m.president), 'mc-cell-on', true));
  out.push(line(2, 90, 298, 90, 'mc-thin'));
  row(94, m.countries[1]);
  out.push(...go(44, 68, 140), ...box(70, 114, 92, 52, L(m.parliament), 'mc-node'), ...go(164, 196, 140), ...box(198, 114, 100, 52, L(m.chancellor), 'mc-cell-on', true));
  out.push(line(2, 184, 298, 184, 'mc-thin'));
  row(188, m.countries[2]);
  out.push(...go(44, 68, 234), ...box(70, 208, 92, 52, L(m.president), 'mc-node'), ...go(164, 196, 234), ...box(198, 208, 100, 52, L(m.premier), 'mc-cell-on', true));
  out.push(...box(198, 288, 100, 44, L(m.parliament), 'mc-node'), line(248, 262, 248, 284, 'mc-dash'), arrow(248, 287, 0, 1, 'mc-head-on', 9), ...text(188, 310, L(m.account), { width: 180, anchor: 'end', cls: 'mc-m' }));
  out.push(rect(2, 346, 14, 14, 'mc-cell-on', 3), ...text(22, 353, L(m.governs), { width: 260, anchor: 'start', cls: 'mc-s', ...S }));
  return [out, 362];
}

// Shares of the votes as bars with the threshold across them.
export function pwthreshold(m, L) {
  need(m.shares.length === 5 && m.shares.every((v) => v > 0) && m.line === 5 && m.shares.reduce((a, b) => a + b, 0) === 100, 'five shares of 100, threshold 5');
  const y0 = 270;
  const H = (v) => v * 5;
  const out = [line(6, y0, 294, y0, 'mc-axis')];
  m.shares.forEach((v, i) => {
    const x = 16 + i * 56;
    const inn = v >= m.line;
    out.push(rect(x, y0 - H(v), 40, H(v), inn ? 'mc-cell-on' : 'mc-cell', 0), ...(inn ? [] : [rect(x, y0 - H(v), 40, H(v), 'mc-lost', 0)]));
    out.push(...text(x + 20, inn ? y0 - H(v) - 12 : y0 - H(m.line) - 14, `${v}%`, { cls: 'mc-b' }), ...text(x + 20, y0 + 16, ['A', 'B', 'C', 'D', 'E'][i], { cls: 'mc-m' }));
  });
  out.push(line(6, y0 - H(m.line), 294, y0 - H(m.line), 'mc-dash'), ...text(294, 72, L(m.name), { width: 190, anchor: 'end', cls: 'mc-b' }), ...text(294, 92, `${m.line}%`, { anchor: 'end', cls: 'mc-big' }));
  out.push(...text(150, 310, L(m.under), { width: 280, cls: 'mc-m' }));
  return [out, 332];
}

// Three states: in each the winner takes all the electors, so the one with fewer votes can win.
export function pwelectors(m, L) {
  need(m.states.length === 3, 'three states');
  const total = [0, 1].map((k) => m.states.reduce((n, s) => n + s.votes[k], 0));
  const got = [0, 1].map((k) => m.states.reduce((n, s) => n + (s.votes[k] > s.votes[1 - k] ? s.electors : 0), 0));
  need(total[1] > total[0] && got[0] > got[1], 'B has more votes, A more electors');
  const out = [];
  const y0 = 150;
  m.states.forEach((s, i) => {
    const x = 6 + i * 100;
    out.push(...text(x + 44, 12, `${L(m.state)} ${i + 1}`, { width: 90, cls: 'mc-b' }));
    s.votes.forEach((v, k) => {
      const h = v * 1.2;
      out.push(rect(x + 8 + k * 38, y0 - h, 34, h, k ? 'mc-band' : 'mc-bin', 0), ...text(x + 25 + k * 38, y0 - h - 10, `${v}`, { cls: 'mc-s', ...S }), ...text(x + 25 + k * 38, y0 + 14, k ? 'B' : 'A', { cls: 'mc-m' }));
    });
    const a = s.votes[0] > s.votes[1];
    out.push(line(x, y0, x + 92, y0, 'mc-axis'), rect(x + 4, 178, 84, 34, a ? 'mc-bin' : 'mc-band'), ...text(x + 46, 195, `${a ? 'A' : 'B'}: ${s.electors}`, { cls: a ? 'mc-b mc-on' : 'mc-b' }));
  });
  out.push(...text(150, 230, L(m.electors), { width: 280, cls: 'mc-m' }), line(2, 248, 298, 248, 'mc-thin'));
  [[m.votes, total], [m.electors, got]].forEach(([name, n], i) => {
    const y = 272 + i * 36;
    out.push(...text(2, y, L(name), { width: 120, anchor: 'start', cls: 'mc-b' }));
    out.push(...text(188, y, `A ${n[0]}`, { cls: n[0] > n[1] ? 'mc-big' : 'mc-m' }), ...text(262, y, `B ${n[1]}`, { cls: n[1] > n[0] ? 'mc-big' : 'mc-m' }));
  });
  return [out, 326];
}

// The same votes twice as 100 seats: with one winner per district, and in proportion.
export function pwvotes(m, L) {
  const [a, b, c] = m.shares;
  need(a > b && b > c && c > 0 && a + b + c === 100, 'three shares of 100, high to low');
  const cls = ['mc-bin', 'mc-band', 'mc-flame'];
  const out = [...text(2, 12, L(m.votes), { width: 290, anchor: 'start', cls: 'mc-b' })];
  let x = 2;
  m.shares.forEach((v, i) => {
    const w = (296 * v) / 100;
    out.push(rect(x, 28, w, 36, cls[i], 0), ...text(x + w / 2, 46, `${'ABC'[i]} ${v}%`, { width: w, cls: i ? 'mc-b' : 'mc-b mc-on' }));
    x += w;
  });
  const grid = (gx, seats) => {
    let n = 0;
    seats.forEach((s, i) => { for (let k = 0; k < s; k++, n++) out.push(rect(gx + (n % 10) * 13.6, 124 + Math.floor(n / 10) * 13.6, 11.6, 11.6, cls[i], 2)); });
    seats.forEach((s, i) => out.push(...text(gx + 4, 276 + i * 20, `${'ABC'[i]}: ${s}`, { anchor: 'start', cls: s ? 'mc-b' : 'mc-m' })));
  };
  out.push(...down(78, 70, 88), ...down(222, 70, 88));
  out.push(...text(70, 106, L(m.districts), { width: 140, cls: 'mc-b' }), ...text(228, 106, L(m.proportional), { width: 140, cls: 'mc-b' }));
  grid(4, [100, 0, 0]);
  grid(162, [a, b, c]);
  out.push(line(150, 98, 150, 330, 'mc-thin'));
  return [out, 326];
}

// A sudden drop against a decline in small steps.
export function pwerosion(m, L) {
  const out = [];
  [[m.coup, false], [m.slow, true]].forEach(([head, steps], i) => {
    const y = 26 + i * 162;
    out.push(...text(150, y - 12, L(head), { width: 280, cls: 'mc-b' }));
    out.push(line(30, y + 120, 292, y + 120, 'mc-axis'), line(30, y + 120, 30, y + 4, 'mc-axis'), arrow(292, y + 120, 1, 0, 'mc-head-m', 8));
    out.push(path(steps ? `M34 ${y + 22}H80v20h45v18h45v20h45v18h62` : `M34 ${y + 22}H160V${y + 100}H280`, 'mc-curve'));
    if (steps) [80, 125, 170, 215].forEach((x, k) => out.push(dot(x, y + [32, 51, 70, 89][k], 5, 'mc-dot-on')));
    out.push(...text(32, y + 136, L(m.time), { width: 80, anchor: 'start', cls: 'mc-m' }));
  });
  out.push(...text(2, 344, `↑ ${L(m.y)}`, { width: 290, anchor: 'start', cls: 'mc-m' }));
  out.push(dot(160, 344, 5, 'mc-dot-on'), ...text(170, 344, L(m.step), { width: 128, anchor: 'start', cls: 'mc-s', ...S }));
  return [out, 356];
}

// An empty ring round a dot.
const ring = (cx, cy, r) => path(`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, 'mc-run');

// All voters as dots of two kinds, and who is asked: picked by lot, or whoever signs up.
export function pwdraw(m, L) {
  const out = [];
  [[m.lot, [3, 8, 14, 21, 27, 30, 36, 43, 49, 52, 58, 65]], [m.self, [0, 1, 2, 10, 11, 12, 20, 22, 31, 40, 41, 17]]].forEach(([head, picked], p) => {
    const y = 2 + p * 162;
    out.push(...text(150, y + 14, L(head), { width: 280, cls: 'mc-b' }));
    for (let i = 0; i < 70; i++) {
      const cx = 24 + (i % 10) * 28;
      const cy = y + 40 + Math.floor(i / 10) * 17;
      out.push(dot(cx, cy, 4.5, i % 10 < 5 ? 'mc-head' : 'mc-head-m'));
      if (picked.includes(i)) out.push(ring(cx, cy, 8));
    }
  });
  out.push(line(2, 160, 298, 160, 'mc-thin'), ring(16, 338, 8), ...text(30, 338, L(m.asked), { width: 130, anchor: 'start' }));
  return [out, 350];
}

// Two parties, each a first and a later poll with their ranges: overlapping or apart.
export function pwbands(m, L) {
  need(m.parties.length === 2, 'two parties');
  const X = (v) => 70 + ((v - 8) * 220) / 16;
  const out = [];
  m.parties.forEach((p, i) => {
    const y = 2 + i * 150;
    const over = p.polls[0][1] + 2 >= p.polls[1][1] - 2;
    need(over === (i === 0), 'first overlaps, second does not');
    out.push(...text(2, y + 12, `${L(m.party)} ${'AB'[i]}`, { width: 100, anchor: 'start', cls: 'mc-b' }));
    p.polls.forEach(([name, v], k) => {
      const ry = y + 42 + k * 34;
      out.push(...text(2, ry, L(name ? m.later : m.first), { width: 60, anchor: 'start', cls: 'mc-m' }));
      out.push(rect(X(v - 2), ry - 10, X(v + 2) - X(v - 2), 20, k ? 'mc-band-in' : 'mc-band', 8), dot(X(v), ry, 5, 'mc-run-dot'), ...text(X(v + 2) + 6, ry, `${v}`, { anchor: 'start', cls: 'mc-s', ...S }));
    });
    out.push(...text(150, y + 116, L(over ? m.chance : m.real), { width: 280, cls: 'mc-big' }));
  });
  out.push(line(2, 142, 298, 142, 'mc-thin'), ...text(150, 312, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 328];
}

// Two counts, two pictures of the parties: a few large blocks, or many parties of a size.
export function pwparties(m, L) {
  need(m.panels.length === 2, 'two panels');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 166;
    out.push(...text(150, y + 14, L(p.head), { width: 290, cls: 'mc-b' }));
    const max = Math.max(...p.bars);
    p.bars.forEach((v, k) => {
      const h = (v * 84) / max;
      const x = 150 - p.bars.length * 22 + k * 44;
      out.push(rect(x + 4, y + 124 - h, 36, h, i ? 'mc-band' : k < 2 ? 'mc-bin' : 'mc-cell', 0));
    });
    out.push(line(12, y + 124, 288, y + 124, 'mc-axis'), ...text(150, y + 142, L(p.note), { width: 290, cls: 'mc-m' }));
  });
  out.push(line(2, 160, 298, 160, 'mc-thin'));
  return [out, 320];
}

// The UN: the assembly with a dot for every member, the small council, the secretariat and the court; the other court apart.
export function pwun(m, L) {
  need(m.members === 193 && m.council === 15, '193 members, 15 in the council');
  const out = [rect(2, 2, 296, 266, 'mc-frame', 14), ...text(14, 20, L(m.un), { width: 60, anchor: 'start', cls: 'mc-big' })];
  out.push(...text(286, 20, L(m.assembly), { width: 220, anchor: 'end', cls: 'mc-b' }));
  for (let i = 0; i < m.members; i++) out.push(dot(17 + (i % 28) * 9.8, 40 + Math.floor(i / 28) * 9.8, 3.2, 'mc-head'));
  out.push(rect(10, 118, 136, 70, 'mc-node'), ...text(78, 134, L(m.security), { width: 130, cls: 'mc-b' }));
  for (let i = 0; i < m.council; i++) out.push(dot(36 + (i % 8) * 12, 160 + Math.floor(i / 8) * 13, 4, 'mc-head'));
  out.push(...box(154, 118, 136, 70, L(m.secretariat), 'mc-cell'));
  out.push(rect(10, 196, 280, 64, 'mc-cell'), ...text(150, 216, L(m.icj), { width: 270, cls: 'mc-b' }), ...text(150, 241, L(m.states), { width: 270, cls: 'mc-m' }));
  out.push(rect(2, 284, 296, 72, 'mc-ext'), ...person(28, 322), ...text(170, 304, L(m.icc), { width: 240, cls: 'mc-b' }), ...text(170, 334, L(m.persons), { width: 240, cls: 'mc-m' }));
  return [out, 358];
}

// Three memberships: the UN holds almost every state, NATO and the EU overlap.
export function pwmember(m, L) {
  const R = { nato: [108, 172, 82], eu: [192, 172, 82] };
  const out = [dot(150, 156, 148, 'mc-frame'), dot(R.nato[0], R.nato[1], R.nato[2], 'mc-arc'), dot(R.eu[0], R.eu[1], R.eu[2], 'mc-dash')];
  out.push(...text(150, 38, L(m.un), { width: 60, cls: 'mc-big' }), ...text(78, 120, L(m.nato), { width: 70, cls: 'mc-b' }), ...text(222, 120, L(m.eu), { width: 50, cls: 'mc-b' }));
  for (const c of m.countries) {
    for (const k of ['nato', 'eu']) need((Math.hypot(c.at[0] - R[k][0], c.at[1] - R[k][1]) < R[k][2]) === c.in.includes(k), `${L(c.name)}: wrong side of ${k}`);
    out.push(dot(c.at[0], c.at[1], 4, 'mc-run-dot'), ...text(c.at[0], c.at[1] + 16, L(c.name), { width: 90, cls: 'mc-s', ...S }));
  }
  return [out, 310];
}

// Fifteen seats, five of them permanent, with one vote: a permanent member against stops it.
export function pwcouncil(m, L) {
  const v = m.votes;
  need(v.length === 15 && v.filter((x) => x === 'y').length >= 9 && v.indexOf('n') >= 0 && v.indexOf('n') < 5, '15 votes, nine for, a permanent member against');
  const out = [...text(2, 14, L(m.permanent), { width: 290, anchor: 'start', cls: 'mc-b' })];
  const seat = (x, y, vote) => {
    if (vote === 'y') return [dot(x, y, 19, 'mc-bin'), tick(x, y)];
    if (vote === 'n') return [dot(x, y, 19, 'mc-flame'), path(`M${x - 7} ${y - 7}l14 14M${x + 7} ${y - 7}l-14 14`, 'mc-stop')];
    return [dot(x, y, 19, 'mc-gap'), line(x - 8, y, x + 8, y, 'mc-stop')];
  };
  for (let i = 0; i < 5; i++) out.push(...seat(30 + i * 60, 52, v[i]), dot(30 + i * 60, 52, 23, 'mc-frame'));
  out.push(...text(2, 96, L(m.elected), { width: 290, anchor: 'start', cls: 'mc-b' }));
  for (let i = 0; i < 10; i++) out.push(...seat(30 + (i % 5) * 60, 134 + Math.floor(i / 5) * 50, v[5 + i]));
  [['y', m.yes], ['n', m.no], ['a', m.abstain]].forEach(([k, name], i) => {
    const x = [2, 92, 186][i];
    out.push(k === 'a' ? line(x, 244, x + 14, 244, 'mc-stop') : dot(x + 8, 244, 8, k === 'y' ? 'mc-bin' : 'mc-flame'), ...text(x + 20, 244, `${v.filter((y) => y === k).length} ${L(name)}`, { width: 100, anchor: 'start', cls: 'mc-s', ...S }));
  });
  out.push(rect(2, 276, 296, 52, 'mc-ext-solid'), ...text(150, 302, L(m.result), { width: 280, cls: 'mc-big' }));
  return [out, 330];
}

// The room for a deal: what fighting is expected to give, less what it costs each side, leaves a stretch both prefer.
export function pwroom(m, L) {
  need(m.expected - m.cost >= 10 && m.expected + m.cost <= 90, 'the stretch lies inside the bar');
  const X = (v) => 10 + (280 * v) / 100;
  const [lo, hi] = [X(m.expected - m.cost), X(m.expected + m.cost)];
  const out = [...text(150, 14, L(m.what), { width: 290, cls: 'mc-m' }), ...text(X(0), 40, L(m.south), { width: 100, anchor: 'start', cls: 'mc-b' }), ...text(X(100), 40, L(m.north), { width: 100, anchor: 'end', cls: 'mc-b' })];
  out.push(rect(X(0), 160, 280, 36, 'mc-cell', 4), rect(lo, 160, hi - lo, 36, 'mc-cell-on', 0));
  out.push(line(X(m.expected), 92, X(m.expected), 204, 'mc-dash'), dot(X(m.expected), 92, 6, 'mc-dot-on'), ...text(150, 72, L(m.fight), { width: 290, cls: 'mc-b' }));
  out.push(...side(X(m.expected), lo, 130, 'mc-arc', 'mc-head'), ...side(X(m.expected), hi, 130, 'mc-arc', 'mc-head'));
  out.push(...text(X(m.expected) - 8, 114, L(m.price), { width: 80, anchor: 'end', cls: 'mc-s', ...S }), ...text(X(m.expected) + 8, 114, L(m.price), { width: 80, anchor: 'start', cls: 'mc-s', ...S }));
  out.push(path(`M${r1(lo)} 208v10H${r1(hi)}v-10`, 'mc-frame'), ...text((lo + hi) / 2, 238, L(m.room), { width: 120, cls: 'mc-big' }));
  out.push(...text(150, 280, L(m.both), { width: 280, cls: 'mc-m' }));
  return [out, 302];
}

// Four ways the fighting stops, as how much is fought over time.
export function pwends(m, L) {
  need(m.ends.length === 4, 'four ends');
  const out = [];
  // Points of each line in a frame of 100 wide and 68 high.
  const lines = [
    [[0, 40], [14, 22], [28, 44], [42, 16], [56, 30], [70, 62]],
    [[0, 38], [14, 20], [28, 42], [42, 24], [56, 40], [68, 28]],
    [[0, 38], [14, 20], [28, 42], [42, 24], [56, 40], [68, 28]],
    [[0, 22], [12, 36], [22, 20], [34, 46], [44, 38], [56, 58], [66, 54], [78, 62]],
  ];
  m.ends.forEach((name, i) => {
    const x = 2 + (i % 2) * 150;
    const y = 2 + Math.floor(i / 2) * 164;
    out.push(rect(x, y, 146, 158, 'mc-node'), ...text(x + 73, y + 24, L(name), { width: 136, cls: 'mc-b' }));
    const [ox, oy] = [x + 14, y + 52];
    out.push(line(ox, oy + 68, ox + 120, oy + 68, 'mc-axis'), line(ox, oy + 68, ox, oy, 'mc-axis'));
    out.push(path(`M${lines[i].map(([a, b]) => `${ox + 2 + a} ${oy + b}`).join('L')}`, 'mc-curve'));
    if (i === 0) out.push(path(`M${ox + 64} ${oy + 56}l12 12M${ox + 76} ${oy + 56}l-12 12`, 'mc-stop'));
    if (i === 1) out.push(line(ox + 76, oy + 8, ox + 76, oy + 68, 'mc-stop'), line(ox + 84, oy + 8, ox + 84, oy + 68, 'mc-stop'));
    if (i === 2) out.push(...paper(ox + 80, oy + 10, 36, 46), dot(ox + 98, oy + 48, 5, 'mc-head'));
    if (i === 3) out.push(line(ox + 82, oy + 62, ox + 114, oy + 66, 'mc-lost'));
  });
  out.push(...text(150, 340, `↑ ${L(m.y)}   ·   ${L(m.x)} →`, { width: 290, cls: 'mc-m' }));
  return [out, 352];
}

// One piece of news through three lenses, each with what it looks at.
export function pwlens(m, L) {
  need(m.lenses.length === 3, 'three lenses');
  const out = [...box(60, 2, 180, 40, L(m.fact), 'mc-cell-on', true)];
  m.lenses.forEach((l, i) => {
    const y = 62 + i * 96;
    out.push(dot(44, y + 36, 36, 'mc-gap'), dot(44, y + 36, 36, 'mc-arc'), line(68, y + 64, 82, y + 82, 'mc-spine'));
    if (i === 0) out.push(rect(24, y + 36, 14, 24, 'mc-head', 2), rect(46, y + 14, 14, 46, 'mc-head', 2));
    if (i === 1) out.push(dot(36, y + 36, 14, 'mc-arc'), dot(54, y + 36, 14, 'mc-arc'));
    if (i === 2) out.push(path(`M20 ${y + 36}q24 -28 48 0q-24 28 -48 0Z`, 'mc-frame'), dot(44, y + 36, 8, 'mc-head'));
    out.push(...text(96, y + 20, L(l.name), { width: 200, anchor: 'start', cls: 'mc-b' }), ...text(96, y + 52, L(l.asks), { width: 196, anchor: 'start' }));
  });
  return [out, 350];
}

// Three kinds of conflict: between two states, within one, and within one with soldiers from another.
export function pwkinds(m, L) {
  need(m.heads.length === 3, 'three heads');
  const out = [];
  const clash = (x1, x2, y) => [...side(x1, (x1 + x2) / 2 - 3, y), ...side(x2, (x1 + x2) / 2 + 3, y)];
  const gov = (x, y) => box(x, y, 98, 40, L(m.government), 'mc-cell-on', true);
  const group = (x, y) => [rect(x, y, 78, 40, 'mc-ext', 20), ...text(x + 39, y + 20, L(m.group), { width: 72, cls: 'mc-b' })];
  out.push(...text(150, 14, L(m.heads[0]), { width: 290, cls: 'mc-b' }), ...box(14, 32, 90, 46, `${L(m.state)} A`, 'mc-cell-on', true), ...box(196, 32, 90, 46, `${L(m.state)} B`, 'mc-cell-on', true), ...clash(108, 192, 55));
  out.push(line(2, 96, 298, 96, 'mc-thin'), ...text(150, 116, L(m.heads[1]), { width: 290, cls: 'mc-b' }), rect(30, 132, 240, 62, 'mc-frame', 14), ...gov(40, 143), ...group(182, 143), ...clash(142, 178, 163));
  out.push(line(2, 208, 298, 208, 'mc-thin'), ...text(150, 228, L(m.heads[2]), { width: 290, cls: 'mc-b' }), rect(30, 246, 240, 62, 'mc-frame', 14), ...gov(40, 257), ...group(182, 257), ...clash(142, 178, 277));
  out.push(...box(16, 330, 268, 32, L(m.other), 'mc-node'), line(89, 328, 89, 307, 'mc-dash'), arrow(89, 299, 0, -1, 'mc-head-on', 10), line(221, 328, 221, 307, 'mc-dash'), arrow(221, 299, 0, -1, 'mc-head-on', 10));
  return [out, 364];
}

// From fighting to a ceasefire to a peace agreement, on one line downwards.
export function pwstop(m, L) {
  const out = [rect(2, 2, 296, 74, 'mc-warm', 6), path('M16 56L30 30L44 58L58 26L72 60L86 34L100 52', 'mc-curve'), ...text(204, 39, L(m.fight), { width: 170, cls: 'mc-b' })];
  out.push(...down(50, 80, 104), ...box(2, 106, 296, 40, L(m.cease), 'mc-cell-on', true));
  out.push(rect(2, 150, 296, 68, 'mc-node'), line(16, 184, 100, 184, 'mc-dash'), ...text(204, 184, L(m.still), { width: 170 }));
  out.push(...down(50, 222, 246), ...box(2, 248, 296, 40, L(m.peace), 'mc-cell-on', true));
  out.push(rect(2, 292, 296, 68, 'mc-node'), ...paper(38, 301, 36, 46), dot(56, 340, 5, 'mc-head'), ...text(204, 326, L(m.after), { width: 170 }));
  return [out, 362];
}

// Three kinds of figure on the same line from low to high: a floor with everything above it open, a range, and one point
// that somebody states. No amounts and nothing piled up: with war news the figures are people.
export function pwcounts(m, L) {
  const out = [];
  [[m.checked, m.least], [m.estimate, m.about], [m.claim, m.says]].forEach(([name, what], i) => {
    const y = 72 + i * 100;
    out.push(...text(2, y - 56, L(name), { width: 290, anchor: 'start', cls: 'mc-b' }), line(6, y, 294, y, 'mc-axis'));
    if (i === 0) out.push(rect(82, y - 22, 8, 44, 'mc-head', 2), line(94, y, 270, y, 'mc-arc'), arrow(280, y, 1, 0, 'mc-head', 12), ...text(184, y - 18, L(what), { width: 180, cls: 'mc-m' }));
    if (i === 1) out.push(rect(126, y - 13, 116, 26, 'mc-band', 10), dot(184, y, 6, 'mc-run-dot'), ...text(184, y - 28, L(what), { width: 180, cls: 'mc-m' }));
    if (i === 2) out.push(path(`M194 ${y - 42}h84q8 0 8 8v12q0 8 -8 8h-32l-10 9v-9h-42q-8 0 -8 -8v-12q0 -8 8 -8Z`, 'mc-ext'), dot(236, y, 6, 'mc-run-dot'), ...text(236, y - 28, L(what), { width: 92 }));
  });
  out.push(...text(6, 304, L(m.low), { width: 100, anchor: 'start', cls: 'mc-m' }), arrow(168, 304, 1, 0, 'mc-head-m', 9), line(132, 304, 160, 304, 'mc-axis'), ...text(294, 304, L(m.high), { width: 100, anchor: 'end', cls: 'mc-m' }));
  return [out, 320];
}

// Three things that belong together, in a ring of arrows both ways: none stands above the others.
export function pwthree(m, L) {
  need(m.three.length === 3, 'three');
  const at = [[150, 56], [234, 216], [66, 216]];
  const out = [];
  at.forEach(([x, y], i) => {
    const [x2, y2] = at[(i + 1) % 3];
    const d = Math.hypot(x2 - x, y2 - y);
    const [ux, uy] = [(x2 - x) / d, (y2 - y) / d];
    const [a, b] = [[x + ux * 62, y + uy * 62], [x2 - ux * 62, y2 - uy * 62]];
    out.push(line(a[0] + ux * 8, a[1] + uy * 8, b[0] - ux * 8, b[1] - uy * 8, 'mc-arc'), arrow(b[0], b[1], ux, uy, 'mc-head', 11), arrow(a[0], a[1], -ux, -uy, 'mc-head', 11));
  });
  at.forEach(([x, y], i) => out.push(dot(x, y, 52, 'mc-node'), ...text(x, y, L(m.three[i].name), { width: 98, cls: 'mc-b' })));
  out.push(...text(150, 160, L(m.middle), { width: 90, cls: 'mc-m' }));
  return [out, 272];
}

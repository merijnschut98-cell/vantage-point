// The drawings of world.earth, topic resources (modelresources.js): what a card draws to scale is on scale, and wrong data
// is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawing } from '../src/ui/modelshapes.js';
import models from '../src/content/courses/models/world.earth.js';

const of = (id, lang = 'nl') => ({ m: models[`world.earth.${id}`], nodes: drawing(models[`world.earth.${id}`], lang)[0] });
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const near = (a, b, by = 0.15) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);
const refuses = (id, change) => { const m = models[`world.earth.${id}`]; assert.throws(() => drawing({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'nl'), id); };

test('digproc: every bar is its share of the world, on one scale of 0 to 100', () => {
  const { m, nodes } = of('critical.where');
  const bars = nodes.filter((n) => n.tag === 'rect' && n.attrs.height === 14 && n.attrs.x === 2 && n.attrs.y > 30);
  const shares = m.draw.rows.flatMap((r) => [r.dig, r.proc]);
  assert.equal(bars.length, shares.length + 0);
  bars.forEach((b, i) => near(b.attrs.width, shares[i] * 2.3, 0.06));
  assert.ok(texts(nodes).includes('0,2%'), 'Guinea makes next to no alumina');
  refuses('critical.where', (d) => ({ rows: [{ ...d.rows[0], dig: 120 }, ...d.rows.slice(1)] }));
});

test('chain: the filled part is China’s share; a step without a figure stays empty', () => {
  const { m, nodes } = of('critical.why');
  const fill = ofClass(nodes, 'mc-cell-on', 'rect');
  assert.equal(fill.length, 3);
  fill.forEach((b, i) => near(b.attrs.width / 190, m.draw.links[i].share / 100, 0.005));
  assert.ok(texts(nodes).includes('ruim 70%') && texts(nodes).includes('geen cijfer'));
  const open = ofClass(nodes, 'mc-ext', 'rect')[0].attrs;
  assert.ok(nodes.find((n) => n.text === 'geen cijfer').attrs.x - (open.x + open.width) >= 7, 'air between the open bar and its words');
  refuses('critical.why', (d) => ({ links: [{ ...d.links[0], share: -1 }, ...d.links.slice(1)] }));
});

test('barrels: the used part is that share of what people can use, the strip for nature is the same in both', () => {
  const { m, nodes } = of('scarcity.water');
  const used = ofClass(nodes, 'mc-cell-on', 'rect').filter((n) => n.attrs.width === 110);
  const nature = ofClass(nodes, 'mc-bank', 'rect');
  assert.equal(used.length, 2);
  used.forEach((u, i) => near(u.attrs.height / 120, m.draw.barrels[i].used / 100, 0.005));
  assert.equal(nature[0].attrs.height, nature[1].attrs.height);
  refuses('scarcity.water', (d) => ({ barrels: [{ ...d.barrels[0], used: 101 }, d.barrels[1]] }));
});

test('stockgap: stock and switching on one time line, the standstill is the difference', () => {
  const { nodes } = of('curse.risk');
  const bar = (c) => ofClass(nodes, c, 'rect')[0].attrs;
  near(bar('mc-cell-on').width / bar('mc-ext-solid').width, 8 / 20, 0.005);
  near(bar('mc-rich-fill').width / bar('mc-ext-solid').width, 12 / 20, 0.005);
  assert.ok(texts(nodes).some((t) => t.includes('12 weken')));
  refuses('curse.risk', () => ({ stock: 30 }));
});

test('split: the pieces of the bar are to scale', () => {
  const { m, nodes } = of('curse.manage');
  const bars = ofClass(nodes, 'mc-cell-on', 'rect');
  assert.equal(bars.length, m.draw.parts.length);
  bars.forEach((x, i) => near((x.attrs.height + 2) / 280, m.draw.parts[i].n / 100, 0.005));
  assert.ok(texts(nodes).some((t) => t.includes('40%')));
  refuses('curse.manage', (d) => ({ parts: [{ ...d.parts[0], n: 0 }, ...d.parts.slice(1)] }));
});

test('faultcut, reserve and knockon refuse data with a part missing', () => {
  refuses('scarcity.close', () => ({ salt: undefined }));
  refuses('sources.reserve', () => ({ shift: undefined }));
  refuses('curse.curse', (d) => ({ steps: d.steps.slice(1) }));
});

test('faultcut: after the gas is out the sandstone is thinner and the fault has shifted', () => {
  const sand = ofClass(of('scarcity.close').nodes, 'mc-warm', 'polygon');
  const thick = (p) => { const pts = p.attrs.points.split(' ').map((s) => s.split(',').map(Number)); return pts[3][1] - pts[0][1]; };
  assert.equal(sand.length, 3);
  assert.ok(thick(sand[1]) < thick(sand[0]) && thick(sand[2]) < thick(sand[0]));
});

test('faultcut: the salt lies on the sandstone on both sides of the fault, without a gap', () => {
  const { nodes } = of('scarcity.close');
  const ys = (n) => n.attrs.points.split(' ').map((s) => Number(s.split(',')[1]));
  const [, left, right] = ofClass(nodes, 'mc-warm', 'polygon');
  const salt = ofClass(nodes, 'mc-cold', 'polygon')[1];
  for (const side of [left, right]) assert.ok(ys(salt).includes(Math.min(...ys(side))));
  assert.ok(Math.min(...ys(right)) > Math.min(...ys(left)), 'one side has sunk more');
});

test('reserve: the words about the line stay clear of the arrow of the production', () => {
  for (const lang of ['nl', 'en']) {
    const { nodes } = of('sources.reserve', lang);
    const arrow = nodes.find((n) => n.tag === 'line' && n.attrs.x1 === 40).attrs;
    for (const t of nodes.filter((n) => n.text && n.attrs.y > arrow.y1 && n.attrs.y < arrow.y2)) {
      assert.ok(t.attrs.x - (t.text.length * 14 * 0.54) / 2 - arrow.x1 >= 20, t.text);
    }
  }
});

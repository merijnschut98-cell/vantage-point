// The drawings of pm.portfolio (src/ui/modelportfolio.js): each says what is true, on one scale, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import cards from '../src/content/courses/models/pm.portfolio.js';

const L = (nl, en = nl) => ({ nl, en });
const byShape = Object.fromEntries(Object.values(cards).filter((c) => !['dots', 'stairs'].includes(c.shape)).map((c) => [c.shape, c.draw]));
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...byShape[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const words = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean).join(' ');
const says = (shape, ...list) => { for (const s of list) assert.ok(words(shape).includes(s), `${shape}: ${s}`); };
const close = (a, b) => assert.ok(Math.abs(a - b) < 0.6, `${a} is not ${b}`);

test('every drawing: plain safe nodes, within the height, the same every time, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.equal(Object.keys(byShape).length, 10);
  for (const shape of Object.keys(byShape)) for (const lang of ['nl', 'en']) {
    const [list, height] = draw(shape, {}, lang);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    assert.deepEqual(draw(shape, {}, lang), [list, height]);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('patches: two seams between three projects, and a goal that goes down', () => {
  assert.equal(ofClass(nodes('patches'), 'mc-hop', 'path').length, 2);
  says('patches', 'afgezegde klussen 14% → 8%'); // it is the cancelled jobs that go down, not the planned ones
  assert.throws(() => draw('patches', { to: 14 }), /goal/);
  assert.throws(() => draw('patches', { projects: [L('a')] }), /three projects/);
});

test('landings: bars on one scale of months, a review at the end of each tranche, in use from there', () => {
  const list = nodes('landings');
  const built = ofClass(list, 'mc-cold', 'rect').filter((r) => r.attrs.height === 28);
  const used = ofClass(list, 'mc-go', 'rect').filter((r) => r.attrs.height === 28);
  const month = 284 / 24;
  [9, 7, 8].forEach((n, i) => close(built[i].attrs.width, n * month));
  assert.equal(used.length, 2); // the last tranche goes live at the end of the programme
  [15, 8].forEach((n, i) => close(used[i].attrs.width, n * month));
  says('landings', 'maand 9', 'maand 16', 'maand 24');
  assert.throws(() => draw('landings', { tranches: [] }), /three tranches/);
});

test('merge: the chance that all are on time is the product', () => {
  says('merge', '0,9 × 0,9 × 0,8 = 0,65', 'alle drie op tijd: 65%', 'te laat: 35%');
  assert.ok(words('merge', {}, 'en').includes('0.9 × 0.9 × 0.8 = 0.65'));
  const [go] = ofClass(nodes('merge'), 'mc-go', 'rect');
  const [halt] = ofClass(nodes('merge'), 'mc-halt', 'rect');
  close(go.attrs.width, 296 * 0.65);
  close(go.attrs.width + halt.attrs.width, 296);
  assert.throws(() => draw('merge', { paths: [{ name: L('a'), chance: 100 }] }), /three paths/);
});

test('glass: layers on one scale, and only what is above the limit is coloured', () => {
  const list = nodes('glass');
  const under = ofClass(list, 'mc-cold', 'rect');
  const over = ofClass(list, 'mc-halt', 'rect');
  const [limit] = ofClass(list, 'mc-stop', 'line');
  const unit = under[0].attrs.height / 3;
  close(under.reduce((n, r) => n + r.attrs.height, 0), 5 * unit);
  close(over.reduce((n, r) => n + r.attrs.height, 0), 2 * unit);
  for (const r of over) assert.ok(r.attrs.y + r.attrs.height <= limit.attrs.y1 + 0.2);
  says('glass', 'ploegleiders: 7 punten', 'grens: 5');
  assert.throws(() => draw('glass', { limit: 7 }), /over the limit/);
});

test('capacity line: value a day, the running total and the line follow from value and days', () => {
  says('capline', '€ 6k per dag', '€ 4k per dag', '€ 3k per dag', '€ 2k per dag', '€ 1k per dag', 'capaciteitsstreep: 200 dagen');
  const list = nodes('capline');
  for (const n of ['60', '140', '200', '240', '270']) assert.ok(list.some((t) => t.text === n), n);
  assert.equal(ofClass(list, 'mc-cell', 'rect').length, 3);
  assert.equal(ofClass(list, 'mc-lost', 'rect').length, 2);
  assert.throws(() => draw('capline', { capacity: 500 }), /below/);
  assert.throws(() => draw('capline', { items: [{ name: 'a', value: 1, days: 100 }, { name: 'b', value: 500, days: 200 }] }), /ranked/);
});

test('capacity matrix: the totals are added up and only an overbooked row is red', () => {
  const list = nodes('capmatrix');
  for (const n of ['15', '9', '4']) assert.ok(list.some((t) => t.text === n), n);
  assert.equal(ofClass(list, 'mc-halt', 'rect').filter((r) => r.attrs.width === 296).length, 2);
  assert.equal(ofClass(list, 'mc-cell', 'rect').filter((r) => r.attrs.width === 296).length, 1);
  assert.throws(() => draw('capmatrix', { people: byShape.capmatrix.people.map((p) => ({ ...p, free: 99 })) }), /overbooked/);
});

test('leak: every month not live loses the saving, added up', () => {
  const list = nodes('leak');
  assert.equal(ofClass(list, 'mc-halt', 'rect').length, 4);
  assert.equal(ofClass(list, 'mc-go', 'rect').length, 2);
  says('leak', '−15k', '+15k', 'verloren: 4 × € 15k = € 60k');
  assert.throws(() => draw('leak', { wait: 6 }), /go-live/);
});

test('buckets: the mandatory part comes off first and every height is its amount', () => {
  const list = nodes('buckets');
  const cold = ofClass(list, 'mc-cold', 'rect').filter((r) => r.attrs.width === 78);
  close(cold[1].attrs.height / cold[0].attrs.height, 30 / 50);
  close(cold[2].attrs.height / cold[0].attrs.height, 20 / 50);
  close(ofClass(list, 'mc-wait', 'rect')[0].attrs.width, 296 / 4);
  assert.equal(ofClass(list, 'mc-head', 'polygon').length, 3); // the rest goes to all three, not to the middle one
  says('buckets', '€ 1,5 mln', '€ 0,9 mln', '€ 0,6 mln', '€ 3 mln');
  assert.ok(words('buckets', {}, 'en').includes('€1.5M'));
  assert.throws(() => draw('buckets', { fixed: 4 }), /mandatory/);
  assert.throws(() => draw('buckets', { parts: [{ name: L('a'), pct: 100 }] }), /three buckets/);
});

test('stage gates: five gates in order and four decisions at one of them', () => {
  const list = nodes('stagegates');
  assert.equal(list.filter((n) => n.tag === 'polygon' && /mc-(node-on|ext-solid)/.test(n.attrs.class)).length, 5);
  says('stagegates', 'go', 'kill', 'hold', 'recycle');
  assert.throws(() => draw('stagegates', { at: 4 }), /phase before and after/);
  assert.throws(() => draw('stagegates', { gates: [L('a')] }), /five gates/);
});

test('board page: the decision stands on top of the page', () => {
  const list = nodes('boardpage');
  const [ask] = ofClass(list, 'mc-node-on', 'rect');
  assert.ok(ofClass(list, 'mc-cell', 'rect').every((r) => r.attrs.y > ask.attrs.y + ask.attrs.height));
});

test('benefits map: the shared staircase, with the goal on top and the enabler at the bottom', () => {
  const card = cards['pm.portfolio.benefitsmap.phases'];
  assert.equal(card.shape, 'stairs');
  assert.deepEqual(card.draw.steps.map((x) => x.label.en), ['enabler', 'business change', 'benefit', 'goal']);
  const [on] = drawing(card, 'nl')[0].filter((n) => n.text === 'betrouwbare planning');
  assert.match(on.attrs.class, /mc-on/, 'the small line on the filled step is readable too');
});

test('the iron law: 8.5% and 0.5% of the dots', () => {
  const { total, groups } = cards['pm.portfolio.realism.iron'].draw;
  assert.deepEqual(groups.map((g) => (100 * g.on) / total), [8.5, 0.5]);
});

test('the file stays small and is in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelportfolio.js', import.meta.url)).size <= 25 * 1024);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['src/ui/modelportfolio.js', 'src/content/courses/models/pm.portfolio.js']) assert.ok(sw.includes(`'${f}'`), f);
});

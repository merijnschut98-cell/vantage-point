// The drawing: src/ui/chart.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { CHARTS } from './fixtures/charts.js';
import { checkChart, sharedKey } from '../src/core/chart.js';
import { chartLayout, chartSvg, chartFigure, CHART_W } from '../src/ui/chart.js';

const t = (k, ...a) => [k, ...a].join(' ');
const of = (name, cls) => chartLayout(CHARTS[name], 'en').items.filter((i) => i.attrs.class.split(' ').includes(cls));

test('every sample stays inside its box, in both languages', () => {
  for (const [name, pic] of Object.entries(CHARTS)) for (const lang of ['nl', 'en']) {
    const { w, h, items } = chartLayout(pic, lang);
    assert.equal(w, CHART_W);
    for (const { tag, attrs, text } of items) {
      const at = `${name} ${lang} ${tag} ${text || ''} ${JSON.stringify(attrs)}`;
      assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(attrs)), at);
      for (const k of ['x', 'x1', 'x2', 'cx']) if (k in attrs) assert.ok(attrs[k] >= 0 && attrs[k] <= w, at);
      for (const k of ['y', 'y1', 'y2', 'cy']) if (k in attrs) assert.ok(attrs[k] >= 0 && attrs[k] <= h, at);
      assert.ok(!('style' in attrs) && !('fill' in attrs) && !('stroke' in attrs), 'colours come from classes');
    }
  }
});

test('the marks are where the data says', () => {
  assert.equal(of('readchart', 'ch-dot-solid').length, 3 * 20 + 1, '60 points and one sample in the key');
  assert.equal(of('readchart', 'ch-ring').length, 2, 'one point outside, one sample');
  assert.equal(of('readchart', 'ch-band').length, 1);
  assert.equal(of('blind', 'ch-line-solid').length, 3, 'two runs around the break, one sample');
  assert.equal(of('regress', 'ch-ref-average').length, 3 * 6 + 1);
  assert.equal(of('dots', 'ch-dot-solid').length, 3 * 8 + 1, 'no dot is lost in a stack');
  const [north, south] = of('mislead', 'ch-bar-solid').map((i) => i.attrs.width);
  assert.ok(south / north > 2, 'cut axis: 75 looks more than twice 72');
});

test('dots in a stack never cover each other', () => {
  const dots = of('dots', 'ch-dot-solid').slice(0, 8).map((i) => i.attrs);
  for (const [i, a] of dots.entries()) for (const b of dots.slice(i + 1)) assert.ok(Math.hypot(a.cx - b.cx, a.cy - b.cy) >= 8, JSON.stringify([a, b]));
});

test('bars say their value, and a pair has one key row per look', () => {
  assert.ok(of('pairs', 'ch-bold').some((i) => i.text === '4 / 3'));
  assert.equal(of('samelook', 'ch-bar').length, 4 + 4);
  assert.equal(sharedKey(CHARTS.samelook, 'en').length, 4);
});

test('edges: a fraction on the axis, one single point, and bars of zero', () => {
  const L = (x) => ({ nl: x, en: x });
  const draw = (over) => {
    const pic = { kind: 'chart', type: 'line', title: L('t'), x: { from: 1 }, axis: { min: 0, max: 10, step: 5 }, series: [{ look: 'solid', label: L('a'), values: [0] }], ...over };
    const errs = [];
    checkChart(pic, 'x', errs);
    assert.deepEqual(errs, []);
    const { items } = chartLayout(pic, 'nl');
    assert.ok(!/NaN|Infinity|null/.test(JSON.stringify(items)));
    return items;
  };
  const tenths = draw({ decimals: 1, axis: { min: 0, max: 0.5, step: 0.1 }, series: [{ look: 'solid', label: L('a'), values: [0.3, 0.5] }] });
  assert.deepEqual(tenths.filter((i) => i.attrs['text-anchor'] === 'end').map((i) => i.text), ['0,0', '0,1', '0,2', '0,3', '0,4', '0,5']);
  assert.equal(draw({}).filter((i) => i.attrs.class === 'ch-dot-solid').length, 2, 'the point and its sample');
  assert.equal(draw({ type: 'columns', x: { labels: [L('a'), L('b')] }, series: [{ look: 'solid', label: L('a'), values: [0, 0] }] }).filter((i) => i.attrs.class === 'ch-zero').length, 2);
});

test('text from the content becomes a text node, never markup', () => {
  installFakeDom();
  const pic = structuredClone(CHARTS.fore);
  pic.title = { nl: '<img src=x onerror=alert(1)>', en: '<img src=x onerror=alert(1)>' };
  const svg = chartSvg(pic, 'en', '"><script>');
  assert.equal(svg.getAttribute('role'), 'img');
  assert.equal(svg.getAttribute('aria-label'), '"><script>');
  assert.equal(svg.querySelectorAll('img').length, 0);
  assert.ok(svg.textContent.includes('<img'));
  assert.ok(!/innerHTML|trustedSvg|insertAdjacentHTML/.test(readFileSync(new URL('../src/ui/chart.js', import.meta.url), 'utf8')));
});

test('in a lesson the figure has the alt text and a fold with the numbers', () => {
  installFakeDom();
  const fig = chartFigure(t, CHARTS.fore, 'en', 'Two lines');
  assert.equal(fig.querySelector('svg').getAttribute('aria-label'), 'Two lines');
  assert.equal(fig.querySelector('summary').textContent, 'chartNumbers');
  assert.equal(fig.querySelectorAll('p').length, 1);
});

test('every ch- class in the drawing has a style, with tokens only', () => {
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const used = new Set(Object.values(CHARTS).flatMap((c) => chartLayout(c, 'en').items.flatMap((i) => i.attrs.class.split(' '))));
  const plain = ['ch-ref-target', 'ch-bar-outline', 'ch-bar-hatched', 'ch-line-outline', 'ch-line-light'];
  for (const c of used) if (!plain.includes(c)) assert.ok(css.includes(`.${c}`), c);
  const block = css.slice(css.indexOf('/* Charts (src/ui/chart.js)'), css.indexOf('/* End of charts */'));
  assert.ok(block.includes('@media (forced-colors: active)'));
  assert.ok(block.length > 500 && !/#[0-9a-f]{3,6}\b|rgb\(/i.test(block));
});

test('points, bars, lines and rings stand where the axis says', () => {
  const L = (x) => ({ nl: x, en: x });
  const at = (pic, cls) => chartLayout({ kind: 'chart', title: L('t'), ...pic }, 'en').items.filter((i) => i.attrs.class.split(' ').includes(cls)).map((i) => i.attrs);
  const line = { type: 'line', x: { from: 1 }, axis: { min: 0, max: 10, step: 5 }, series: [{ look: 'solid', label: L('a'), values: [0, 5, null, 10, 10] }], refs: [{ role: 'average', at: 5, label: L('r') }], marks: [{ at: [4], label: L('m') }] };
  const grid = at(line, 'ch-grid').map((a) => a.y1); // 0, 5, 10
  assert.ok(grid[0] > grid[1] && grid[1] > grid[2], 'more is higher');
  const dots = at(line, 'ch-dot-solid').slice(0, 4);
  assert.deepEqual(dots.map((d) => d.cy), [grid[0], grid[1], grid[2], grid[2]]);
  const step = dots[1].cx - dots[0].cx;
  assert.ok(Math.abs(dots[2].cx - dots[1].cx - 2 * step) < 0.3 && Math.abs(dots[3].cx - dots[2].cx - step) < 0.3, 'equal time, equal room; the gap keeps its place');
  assert.equal(at(line, 'ch-line').length, 3, 'two runs around the gap, one sample');
  assert.equal(at(line, 'ch-ref')[0].y1, grid[1]);
  assert.deepEqual([at(line, 'ch-ring')[0].cx, at(line, 'ch-ring')[0].cy], [dots[2].cx, dots[2].cy]);
  const cols = { type: 'columns', x: { labels: [L('a'), L('b')] }, axis: { min: 0, max: 100, step: 50 }, series: [{ look: 'solid', label: L('a'), values: [50, 100] }] };
  const rows = at(cols, 'ch-grid').map((a) => a.y1);
  assert.deepEqual(at(cols, 'ch-bar').slice(0, 2).map((b) => [b.y, b.y + b.height]), [[rows[1], rows[0]], [rows[2], rows[0]]]);
});

const L = (x) => ({ nl: x, en: x });
const itemsOf = (pic) => {
  const full = { kind: 'chart', title: L('t'), ...pic };
  const errs = [];
  checkChart(full, 'x', errs);
  assert.deepEqual(errs, []);
  return chartLayout(full, 'en').items;
};
const has = (i, cls) => i.attrs.class.split(' ').includes(cls);
const cols = (values, over = {}) => ({ type: 'columns', x: { labels: values.map((_, i) => L(`g${i}`)) }, axis: { min: 0, max: 100, step: 50 }, series: [{ look: 'solid', label: L('a'), values }], ...over });

test('no reference line runs through a number on a column', () => {
  const items = itemsOf(cols([72, 40], { refs: [{ role: 'target', at: 80, label: L('r') }] }));
  const number = items.findIndex((i) => i.text === '72');
  assert.ok(number > items.findLastIndex((i) => has(i, 'ch-ref') && i.attrs.x2 - i.attrs.x1 > 100), 'the number is drawn after the line');
});

test('a ring has an edge and no box, so the bar runs on inside it', () => {
  for (const name of ['months', 'varb', 'regress']) {
    assert.equal(of(name, 'ch-case-box').length, 0, name);
    assert.ok(of(name, 'ch-case-ring').length >= 1, name);
  }
});

test('on a low column the ring stands above the number, and above the base under zero', () => {
  const items = itemsOf(cols([3, 90], { marks: [{ at: [1, 2], label: L('m') }] }));
  const base = Math.max(...items.filter((i) => has(i, 'ch-grid')).map((i) => i.attrs.y1));
  const [low, high] = items.filter((i) => has(i, 'ch-ring')).map((i) => i.attrs.cy);
  assert.ok(low + 7.5 <= items.find((i) => i.text === '3').attrs.y - 14 + 1, 'clear of the number');
  assert.ok(Math.abs(high - (base - 11)) < 0.2, 'a high column keeps its ring at the base');
  const signed = itemsOf(cols([-2, 15], { axis: { min: -20, max: 20, step: 10 }, marks: [{ at: [1], label: L('m') }] }));
  const zero = signed.filter((i) => has(i, 'ch-grid'))[2].attrs.y1;
  assert.ok(Math.abs(signed.find((i) => has(i, 'ch-ring')).attrs.cy - (zero - 11)) < 0.2);
});

test('a missing column is not drawn as zero', () => {
  const items = itemsOf(cols([50, null, 0]));
  assert.equal(items.filter((i) => has(i, 'ch-bar')).length, 1 + 1, 'one column and the key sample');
  assert.equal(items.filter((i) => has(i, 'ch-zero')).length, 1, 'only the real zero');
  assert.ok(!/NaN|null/.test(JSON.stringify(items)));
});

test('a point between gaps shows in a small line chart with many points', () => {
  const lone = Array.from({ length: 13 }, (_, i) => (i === 4 ? 5 : null));
  const series = (values) => [{ look: 'solid', label: L('a'), values }];
  const items = itemsOf({ type: 'line', small: true, x: { from: 1 }, axis: { min: 0, max: 10, step: 5 }, panels: [{ title: L('a'), series: series(lone) }, { title: L('b'), series: series(Array(13).fill(5)) }] });
  assert.equal(items.filter((i) => has(i, 'ch-dot-solid')).length, 1 + 1, 'the lone point and the key sample');
});

test('on a cut axis below zero the value further from the top of the axis has the shorter bar', () => {
  const axis = { min: -80, max: -60, step: 10 };
  const [a, b] = itemsOf(cols([-61, -79], { axis, cut: true })).filter((i) => has(i, 'ch-bar'));
  assert.ok(a.attrs.height < b.attrs.height, 'columns');
  const [c, d] = itemsOf({ type: 'bars', cut: true, axis, x: { labels: [L('a'), L('b')] }, series: [{ look: 'solid', label: L('a'), values: [-61, -79] }] }).filter((i) => has(i, 'ch-bar'));
  assert.ok(c.attrs.width < d.attrs.width, 'bars');
});

test('a reference line lies flat in the key, also for upright lines', () => {
  for (const name of ['summary', 'regress', 'pairs']) {
    const flat = chartLayout(CHARTS[name], 'en').items.filter((i) => has(i, 'ch-ref') && i.attrs.x1 === 2 && i.attrs.x2 === 30);
    assert.ok(flat.length >= 1 && flat.every((i) => i.attrs.y1 === i.attrs.y2), name);
  }
});

test('the styles: thin edges, a lighter look that is lighter, and system colours in high contrast', () => {
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const block = css.slice(css.indexOf('/* Charts (src/ui/chart.js)'), css.indexOf('/* End of charts */'));
  const [normal, forced] = block.split('@media (forced-colors: active)');
  assert.match(normal, /\.ch-case \{ stroke: var\(--card\); stroke-width: 3; \}/);
  assert.match(normal, /\.ch-ref-target \{ stroke-width: 2; \}/);
  assert.match(normal, /\.ch-line-light \{ stroke: color-mix\(in srgb, var\(--ink-2\) 70%, var\(--card\)\); \}/);
  assert.match(normal, /\.ch-dot-light \{[^}]*fill: color-mix\(in srgb, var\(--ink-2\) 70%, var\(--card\)\); \}/);
  // a reel card is narrower than a plain card: without this, chart text is under 12 px on a 320 px phone
  assert.match(normal, /@media \(max-width: 349px\) \{ \.reel-card:has\(\.chart\) \{ padding-left: 8px; padding-right: 8px; \} \}/);
  assert.match(forced, /\.ch-bar-light \{ fill: CanvasText; \}/);
  assert.match(forced, /\.ch-grid \{ stroke: CanvasText; stroke-opacity: 0\.35; \}/);
  assert.match(forced, /\.ch-band \{ fill: none; \}/);
});

test('on a cut axis below zero the ring of a short column stays inside the plot, clear of the title above it', () => {
  const axis = { min: -80, max: -60, step: 10 };
  const items = itemsOf(cols([-61, -79], { axis, cut: true, marks: [{ at: [1], label: L('m') }] }));
  const top = Math.min(...items.filter((i) => has(i, 'ch-grid')).map((i) => i.attrs.y1));
  const ring = items.find((i) => has(i, 'ch-ring')).attrs;
  const number = items.find((i) => i.text === '−61').attrs;
  assert.ok(ring.cy - 7.5 >= top, 'the ring is not above the plot');
  assert.ok(ring.cy - 7.5 >= number.y, 'the ring stands under the number of the column');
});

test('a ring beside a bar gets a card-coloured disc, so the average line does not run through it', () => {
  const discs = of('regress', 'ch-case-fill');
  assert.ok(discs.length > 0);
  assert.ok(discs.length <= of('regress', 'ch-ring').length);
});

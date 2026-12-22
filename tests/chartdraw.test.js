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

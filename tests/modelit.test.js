// The drawings of pm.itproject and pm.scaled (src/ui/modelit.js): each says what is true, on one scale, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const Ls = (...a) => a.map((x) => L(x));
const GOOD = {
  bins: { must: 60, could: 20, names: Ls('Must have', 'Should have', 'Could have', 'Won’t have this time'), most: L('hooguit'), about: L('zo’n'), rest: L('de rest'), reserve: L('je reserve'), effort: L('van de inspanning') },
  thinslice: { steps: Ls('order erin', 'produceren', 'etiketteren', 'verzenden', 'factureren'), thin: L('Dun maar compleet'), half: L('Van elke stap de helft'), through: L('de order komt aan'), stuck: L('de order blijft steken') },
  irontwin: { corners: Ls('tijd', 'geld', 'scope'), views: [{ name: L('Traditioneel'), fixed: [2] }, { name: L('DSDM'), fixed: [0, 1] }], fixed: L('vast'), moves: L('beweegt') },
  weigh: { rows: [{ name: L('fit'), weight: 35, score: 3 }, { name: L('kosten'), weight: 25, score: 4 }, { name: L('partner'), weight: 20, score: 5 }, { name: L('techniek'), weight: 20, score: 2 }], weight: L('gewicht'), score: L('score'), points: L('punten'), total: L('totaal'), first: L('vooraf'), then: L('per leverancier') },
  sift: { long: 9, short: 3, longName: L('Longlist'), rfi: L('RFI: korte vragen'), shortName: L('Shortlist'), rfp: L('RFP: voorstel en prijs'), choice: L('Keuze'), out: L('vallen af') },
  golive: { big: 40, phased: [25, 50, 75], bigName: L('Big bang'), phasedName: L('Gefaseerd'), pilot: L('pilot'), link: L('tijdelijke koppeling'), old: L('oud systeem'), fresh: L('nieuw systeem') },
  vee: { left: Ls('wat de gebruiker nodig heeft', 'het proces', 'de configuratie'), right: Ls('UAT', 'ketentest', 'systeemtest'), build: L('inrichten'), ask: L('gevraagd'), check: L('getest') },
  fitgap: { steps: 4, gap: 2, yours: L('jouw proces'), standard: L('standaard in het pakket'), fit: L('fit'), gapName: L('gap'), ways: Ls('proces aanpassen', 'configuratie', 'uitbreiding', 'maatwerk') },
  lastway: { freeze: 20, ponr: 62, restore: 8, shift: 78, freezeName: L('freeze'), ponrName: L('point of no return'), restoreName: L('terugzetten'), shiftName: L('eerste ploeg'), days: Ls('vr', 'zo', 'ma'), hours: L('uur'), back: L('terug kan nog'), spare: L('over') },
  ratio: { jobs: [{ name: L('Feature A'), value: 8, time: 3, risk: 1, size: 3 }, { name: L('Feature B'), value: 1, time: 1, risk: 3, size: 1 }], value: L('waarde'), time: L('tijdsdruk'), risk: L('risico of kans'), cod: L('kosten van uitstel'), size: L('grootte'), first: L('eerst') },
  setbased: { option: L('optie'), out: [0, 2], test: L('proef'), drop: L('valt af'), pick: L('gekozen op bewijs') },
  waterfall: { water: L('Water'), scrum: L('Scrum'), fall: L('Fall'), waterNote: L('eisen en budget vast'), scrumNote: L('sprints'), fallNote: L('lang testen'), lost: L('wat je leert gaat niet terug') },
  mirror: { org: L('De organisatie'), system: L('Het systeem'), dept: L('afdeling'), part: L('deel'), much: L('praten veel'), little: L('praten weinig'), seam: L('naad') },
  horizons: { hills: Ls('huidig proces', 'opkomende dienst', 'nieuwe kansen'), old: L('oude systemen afbouwen'), value: L('waarde'), now: L('nu'), time: L('later') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change) => nodes(shape, change).map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);
const close = (a, b) => assert.ok(Math.abs(a - b) < 0.6, `${a} is not ${b}`);

test('every drawing: plain safe nodes, within the height, the same every time, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const shape of Object.keys(GOOD)) {
    const [list, height] = draw(shape);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    assert.deepEqual(draw(shape), [list, height]);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      if (n.tag === 'path' && !/^mc-(cell|zone)/.test(n.attrs.class)) assert.match(css, new RegExp(`\\.${n.attrs.class}[^{]*\\{[^}]*fill: none`), `${shape}: an open path in ${n.attrs.class} would be filled black`);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('bins: the heights of the three bins inside the effort are on one scale', () => {
  const boxes = nodes('bins').filter((n) => n.tag === 'rect').map((n) => n.attrs.height);
  close(boxes[0] / 60, boxes[1] / 20);
  close(boxes[1], boxes[2]);
  assert.ok(texts('bins').join(' ').includes('hooguit 60%'));
  assert.ok(texts('bins').includes('100% van de inspanning'), 'the whole block says what it is');
  refused('bins', { must: 70 }, /60/);
  refused('bins', { could: 45 }, /could/);
});

test('thin slice: all five steps run through on one side, the other breaks', () => {
  refused('thinslice', { steps: GOOD.thinslice.steps.slice(1) }, /five steps/);
  assert.equal(ofClass(nodes('thinslice'), 'mc-node-on', 'rect').length, 5 + 1);
});

test('project triangle: two views, and only the fixed corners are filled', () => {
  assert.equal(ofClass(nodes('irontwin'), 'mc-dot-on', 'circle').length, 3);
  assert.equal(ofClass(nodes('irontwin'), 'mc-ext', 'circle').length, 3);
  refused('irontwin', { views: [{ name: L('x'), fixed: [0, 1, 2] }, GOOD.irontwin.views[1]] }, /at least one/);
});

test('weighted scoring: points and total are worked out', () => {
  const t = texts('weigh', {});
  const want = GOOD.weigh.rows.reduce((n, r) => n + (r.weight / 100) * r.score, 0);
  assert.ok(t.includes(want.toFixed(2).replace('.', ',')), 'total');
  for (const r of GOOD.weigh.rows) assert.ok(t.includes(((r.weight / 100) * r.score).toFixed(2).replace('.', ',')));
  assert.ok(texts('weigh', {}).includes('3,45'));
  assert.ok(draw('weigh', {}, 'en')[0].some((n) => n.text === '3.45'));
  const at = (word) => nodes('weigh').find((n) => n.text === word).attrs;
  assert.equal(at('vooraf')['text-anchor'], 'end'); // over the weights, not over the names
  assert.equal(at('vooraf').x, 176);
  assert.equal(at('per leverancier').x, 182); // over score and points
  refused('weigh', { rows: GOOD.weigh.rows.slice(1) }, /100/);
  refused('weigh', { rows: GOOD.weigh.rows.map((r, i) => (i ? r : { ...r, score: 6 })) }, /1 to 5/);
});

test('sift: as many dots as names, and the numbers that drop out follow', () => {
  assert.equal(nodes('sift').filter((n) => n.tag === 'circle').length, 9 + 3 + 1);
  assert.ok(texts('sift').includes('6 vallen af'));
  assert.ok(texts('sift').includes('2 vallen af'));
  refused('sift', { long: 12 }, /8 to 10/);
});

test('go-live: in a big bang all switch at once, phased one after the other', () => {
  const starts = ofClass(nodes('golive'), 'mc-node-on', 'rect').map((n) => n.attrs.x);
  assert.equal(new Set(starts.slice(0, 3)).size, 1);
  assert.ok(starts[3] < starts[4] && starts[4] < starts[5]);
  refused('golive', { phased: [50, 25, 75] }, /one after another/);
});

test('V-model: three asks, each with its test at the same height', () => {
  const b = nodes('vee').filter((n) => n.tag === 'rect').map((n) => n.attrs);
  for (let i = 0; i < 3; i++) assert.equal(b[i].y, b[i + 3].y);
  refused('vee', { right: GOOD.vee.right.slice(1) }, /three/);
});

test('fit-gap: one step differs and has four answers', () => {
  assert.equal(ofClass(nodes('fitgap'), 'mc-warn', 'rect').length, 1);
  refused('fitgap', { gap: 4 }, /gap/);
  refused('fitgap', { ways: GOOD.fitgap.ways.slice(1) }, /four/);
});

test('point of no return: restoring ends before the first shift, on one scale of hours', () => {
  assert.ok(texts('lastway').some((t) => t.includes('8 uur')), 'restore');
  assert.ok(texts('lastway').some((t) => t.includes('8 uur over')), 'spare');
  for (const t of ['20:00', '14:00', '06:00']) assert.ok(texts('lastway').includes(t), t);
  const [box] = ofClass(nodes('lastway'), 'mc-ext', 'rect');
  const [still, after] = ['mc-go', 'mc-wait'].map((c) => ofClass(nodes('lastway'), c, 'rect')[0].attrs);
  close(Number(box.attrs.height), Number(still.height) * 8 / 42); // the box is as long as the hours it takes
  close(Number(box.attrs.y), Number(after.y));
  for (const n of nodes('lastway')) if (n.text === 'point of no return') assert.ok(n.attrs.x >= Number(box.attrs.x) + Number(box.attrs.width) + 6, 'the name stands clear of the box');
  refused('lastway', { restore: 20 }, /before the first shift/);
});

test('WSJF: sums and quotients are worked out, the smallest in each column is 1', () => {
  const t = texts('ratio');
  for (const x of ['12 / 3 = 4', '5 / 1 = 5']) assert.ok(t.includes(x), x);
  refused('ratio', { jobs: [{ ...GOOD.ratio.jobs[0], size: 4 }, GOOD.ratio.jobs[1]] }, /scale/);
  refused('ratio', { jobs: [{ ...GOOD.ratio.jobs[0] }, { ...GOOD.ratio.jobs[1], size: 2 }] }, /a 1/);
});

test('set-based: the options that fall away stop at their test, one goes on', () => {
  refused('setbased', { out: [1, 1] }, /two different/);
  for (const c of nodes('setbased').filter((n) => n.tag === 'circle')) assert.ok(c.attrs.cx - c.attrs.r >= 2, 'the first dot is whole');
});

test('waterfall, mirror, horizons: the fixed counts hold', () => {
  refused('horizons', { hills: GOOD.horizons.hills.slice(1) }, /three hills/);
  assert.equal(ofClass(nodes('mirror'), 'mc-cell', 'rect').length, 6);
  assert.ok(texts('horizons').includes('waarde ↑'), 'the height has a name');
  assert.equal(ofClass(nodes('horizons'), 'mc-dash').length, 0, 'only the old systems are dashed');
  assert.equal(ofClass(nodes('horizons'), 'mc-lost').length, 2);
});

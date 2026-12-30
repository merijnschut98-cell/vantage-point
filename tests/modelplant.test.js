// The drawings of eng.itbasics and eng.industry40 (src/ui/modelplant.js): each is worked out from its data, and wrong
// data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import it from '../src/content/courses/models/eng.itbasics.js';
import plant from '../src/content/courses/models/eng.industry40.js';

const L = (nl, en = nl) => ({ nl, en });
const GOOD = {
  whoruns: { layers: [L('applicatie'), L('besturing'), L('servers')], columns: ['IaaS', 'PaaS', 'SaaS'], mine: [2, 1, 0], you: L('jij'), them: L('aanbieder') },
  recovery: { rpo: 8, rto: 4, lost: 5, down: 3, unit: L('uur'), last: L('back-up'), fail: L('storing'), up: L('draait weer'), gone: L('werk weg'), still: L('stil'), rpoName: L('RPO'), rtoName: L('RTO') },
  copies: { copies: [{ name: L('origineel'), on: 'disk' }, { name: L('kopie op tape'), on: 'tape' }, { name: L('kopie elders'), on: 'disk', away: true }], building: L('het gebouw'), counts: [L('kopieën'), L('soorten opslag'), L('buiten')] },
  keys: { one: { name: L('machines'), heads: [L('machinenr'), L('naam')], rows: [['P-01', 'Oven 1'], ['P-02', 'Robot 2']] }, many: { name: L('stops'), heads: [L('stopnr'), L('machinenr'), L('min')], rows: [['501', 'P-02', '12'], ['502', 'P-01', '8'], ['503', 'P-02', '5']] }, pk: L('primaire sleutel'), fk: L('vreemde sleutel') },
  joinrows: { left: { name: L('stops'), heads: [L('machine'), L('min')], rows: [['A', 20], ['B', 15], ['C', 10]] }, right: { name: L('machines'), heads: [L('machine'), L('naam')], rows: [['A', 'Oven'], ['B', 'Zaag']] }, result: L('na de JOIN'), before: L('alle stops'), gone: L('valt weg'), unit: L('min') },
  fanout: { operators: ['Ali', 'Bo'], stops: [10, 20, 5], rowsName: L('rijen'), stopName: L('stop'), opName: L('operators'), real: L('echt'), joined: L('na koppelen'), unit: L('min') },
  mailtray: { waiting: 3, sync: L('synchroon'), async: L('asynchroon'), sender: 'MES', receiver: 'ERP', waits: L('wacht'), goes: L('werkt door'), down: L('plat'), queue: L('wachtrij') },
  semver: { version: [2, 5, 1], names: ['MAJOR', 'MINOR', 'PATCH'], what: [L('past niet meer'), L('iets nieuws'), L('fout hersteld')], next: L('volgende') },
  sixchecks: { record: L('een regel uit het stoplog'), checks: [['empty', L('volledig')], ['twice', L('uniek')], ['clock', L('op tijd')], ['range', L('valide')], ['target', L('juist')], ['differ', L('consistent')]] },
  chainclock: { steps: [[L('bronnen'), 22], [L('inname'), 23], [L('opslag'), 23.5], [L('transformatie'), 2], [L('semantisch model'), 6]], meet: 7.5, meeting: L('overleg'), age: L('oud'), unit: L('uur') },
  elt: { ways: [['ETL', 'etl'], ['ELT', 'elt']], platform: L('platform'), raw: L('ruwe kopie blijft') },
  stores: { three: [[L('datawarehouse'), L('nette tabellen')], [L('data lake'), L('alle soorten bestanden')], [L('lakehouse'), L('tabellen op bestanden')]] },
  feeds: { real: L('echte lijn'), rows: [[L('3D-CAD-model'), 'none', L('geen data')], [L('simulatie'), 'once', L('een keer')], [L('live model'), 'live', L('steeds')]] },
  star: { fact: L('feitentabel'), events: L('stops'), dims: [L('machine'), L('product'), L('datum'), L('dienst')], dim: L('dimensietabellen') },
  overfit: { seen: [[5, 22], [20, 48], [35, 34], [50, 66], [65, 56], [80, 86], [95, 78]], fresh: [[20, 28], [35, 55], [50, 46], [65, 77], [80, 64], [90, 90]], calm: L('rustige lijn'), chase: L('jaagt elke stip na'), seenName: L('gezien'), freshName: L('nieuw'), miss: L('gemiddeld ernaast') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const count = (list, s) => list.filter((t) => t === s).length;
const close = (a, b, d = 0.6) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`);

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
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('who runs what: the part you do yourself gets smaller from IaaS to SaaS', () => {
  const t = texts('whoruns');
  assert.equal(count(t, 'jij'), 3);
  assert.equal(count(t, 'aanbieder'), 6);
  assert.throws(() => draw('whoruns', { mine: [1, 1, 0] }), /smaller/);
  assert.throws(() => draw('whoruns', { mine: [4, 1, 0] }), /layers/);
});

test('recovery: lost and down are to scale and stay within the two limits', () => {
  const list = nodes('recovery');
  const bar = (c) => ofClass(list, c, 'rect').map((r) => r.attrs.width);
  const [lost, down] = bar('mc-cell-on');
  const [rpo, rto] = bar('mc-cell');
  close(lost / rpo, 5 / 8, 0.01);
  close(down / rto, 3 / 4, 0.01);
  close(rpo / rto, 2, 0.01);
  assert.ok(texts('recovery').includes('5 uur werk weg'));
  assert.ok(texts('recovery').includes('3 uur stil'));
  const labels = list.filter((n) => /uur (werk weg|stil)/.test(n.text || ''));
  assert.equal(labels[0].attrs.y, labels[1].attrs.y); // both stand on their own bar
  assert.throws(() => draw('recovery', { lost: 9 }), /RPO/);
  assert.throws(() => draw('recovery', { down: 5 }), /RTO/);
});

test('three copies: the numbers 3, 2 and 1 are counted from the copies', () => {
  const t = texts('copies');
  assert.deepEqual(['3', '2', '1'].map((n) => count(t, n)), [1, 1, 1]);
  assert.throws(() => draw('copies', { copies: GOOD.copies.copies.map((c) => ({ ...c, on: 'disk' })) }), /two kinds/);
  assert.throws(() => draw('copies', { copies: GOOD.copies.copies.map((c) => ({ ...c, away: false })) }), /outside/);
  assert.throws(() => draw('copies', { copies: GOOD.copies.copies.slice(1) }), /three/);
});

test('keys: a line from the foreign key to the row it names; a key that names nothing is refused', () => {
  assert.equal(ofClass(nodes('keys'), 'mc-arc').length, 1);
  assert.throws(() => draw('keys', { one: { ...GOOD.keys.one, rows: [['P-02', 'a'], ['P-02', 'b']] } }), /unique/);
  assert.throws(() => draw('keys', { one: { ...GOOD.keys.one, rows: [['P-01', 'a'], ['P-03', 'b']] } }), /names no row/);
});

test('join: the minutes of a machine without a row are gone, and the totals follow from the rows', () => {
  const t = texts('joinrows');
  assert.ok(t.includes('alle stops: 45 min'));
  assert.ok(t.includes('na de JOIN: 35 min'));
  assert.ok(t.includes('C: 10 min valt weg'));
  assert.throws(() => draw('joinrows', { right: { ...GOOD.joinrows.right, rows: [['A', 'a'], ['B', 'b'], ['C', 'c']] } }), /without a match/);
});

test('fan-out: every stop stands once for each operator, and the sum grows with it', () => {
  const t = texts('fanout');
  assert.deepEqual(t.slice(t.indexOf('echt'), t.indexOf('echt') + 4), ['echt', '35 min', 'na koppelen', '70 min']);
  assert.ok(t.includes('rijen: 3 × 2 = 6'));
  assert.equal(ofClass(nodes('fanout'), 'mc-cell-on', 'rect').length, 6);
  assert.throws(() => draw('fanout', { operators: ['Ali'] }), /two/);
});

test('message tray: as many messages wait as the data says', () => {
  assert.equal(ofClass(nodes('mailtray'), 'mc-ext', 'rect').length, 2); // the receiver is down in both
  assert.equal(ofClass(nodes('mailtray', { waiting: 2 }), 'mc-node-on', 'rect').length, 2);
  assert.throws(() => draw('mailtray', { waiting: 0 }), /1 to 5/);
});

test('version number: the next versions follow from the one shown', () => {
  const t = texts('semver');
  for (const v of ['3.0.0', '2.6.0', '2.5.2']) assert.ok(t.includes(v), v);
  assert.ok(texts('semver', { version: [4, 0, 9] }).includes('4.0.10'));
  assert.throws(() => draw('semver', { version: [2, -1, 0] }), /whole numbers/);
});

test('six checks: one box each, and an unknown sign is refused', () => {
  assert.equal(nodes('sixchecks').filter((n) => n.tag === 'rect' && n.attrs.width === 146).length, 6);
  assert.equal(ofClass(nodes('sixchecks'), 'mc-link', 'line').length, 0); // no loose stub between two boxes
  assert.throws(() => draw('sixchecks', { checks: GOOD.sixchecks.checks.slice(1) }), /six/);
  assert.throws(() => draw('sixchecks', { checks: GOOD.sixchecks.checks.map(([, n]) => ['star', n]) }), /sign/);
});

test('chain of clocks: the age at the meeting is worked out from the first clock, across midnight', () => {
  const t = texts('chainclock');
  assert.ok(t.includes('22:00'));
  assert.ok(t.includes('23:30'));
  assert.ok(t.includes('07:30'));
  assert.ok(t.includes('9,5 uur oud'));
  assert.ok(texts('chainclock', {}, 'en').includes('9.5 uur oud'));
  const at = (s) => nodes('chainclock').find((n) => (n.text || '').includes(s)).attrs.x;
  assert.equal(at('uur oud'), at('overleg')); // the age sits under the meeting it belongs to
  assert.throws(() => draw('chainclock', { meet: 5 }), /after the last step/);
});

test('ETL and ELT: the platform begins at the load, so only ELT has the change inside it', () => {
  const frames = ofClass(nodes('elt'), 'mc-ext', 'rect');
  assert.equal(frames.length, 2);
  assert.ok(frames[1].attrs.width > frames[0].attrs.width * 1.5);
  const edge = (r) => [r.attrs.x, r.attrs.x + r.attrs.width];
  const steps = nodes('elt').filter((n) => n.tag === 'rect' && !frames.includes(n) && n.attrs.class !== 'mc-ext');
  for (const f of frames) for (const s of steps) for (const e of edge(f)) assert.ok(edge(s).every((x) => Math.abs(x - e) >= 4), 'the frame touches a step');
  const raw = nodes('elt').find((n) => n.text === 'ruwe kopie blijft');
  close(raw.attrs.x, (edge(frames[1])[0] + edge(frames[1])[1]) / 2, 1); // below the platform that keeps it
  assert.throws(() => draw('elt', { ways: [['ETL', 'tel'], ['ELT', 'elt']] }), /extract/);
});

test('stores: three pictures, three names', () => {
  assert.equal(texts('stores').filter((t) => ['datawarehouse', 'data lake', 'lakehouse'].includes(t)).length, 3);
  assert.throws(() => draw('stores', { three: GOOD.stores.three.slice(1) }), /three/);
});

test('data flow: no line without data, one dashed for once, a solid one for live', () => {
  const list = nodes('feeds');
  assert.equal(ofClass(list, 'mc-arc', 'line').length, 1);
  assert.equal(ofClass(list, 'mc-dash', 'line').length, 1);
  assert.throws(() => draw('feeds', { rows: [...GOOD.feeds.rows.slice(1), GOOD.feeds.rows[0]] }), /none, once, live/);
});

test('star: a line from the facts to each of four dimensions', () => {
  assert.equal(ofClass(nodes('star'), 'mc-link').length, 4);
  assert.throws(() => draw('star', { dims: GOOD.star.dims.slice(1) }), /four/);
});

test('overfitting: the misses are worked out, and the chasing line must do worse on new points', () => {
  const { seen, fresh } = GOOD.overfit;
  const n = seen.length;
  const mx = seen.reduce((a, p) => a + p[0], 0) / n;
  const my = seen.reduce((a, p) => a + p[1], 0) / n;
  const slope = seen.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / seen.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
  const calm = (x) => my + slope * (x - mx);
  const chase = (x) => {
    const i = Math.max(1, seen.findIndex((p) => p[0] >= x));
    const [a, b] = [seen[i - 1], seen[i]];
    return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  };
  const miss = (f, pts) => String(Math.round(pts.reduce((a, p) => a + Math.abs(p[1] - f(p[0])), 0) / pts.length));
  const t = texts('overfit');
  for (const line of [`gezien: ${miss(calm, seen)}`, `nieuw: ${miss(calm, fresh)}`, 'gezien: 0', `nieuw: ${miss(chase, fresh)}`]) assert.ok(t.includes(line), `${line} in ${t}`);
  assert.ok(Number(miss(chase, fresh)) > Number(miss(calm, fresh)));
  assert.throws(() => draw('overfit', { fresh: seen }), /worse/);
  assert.throws(() => draw('overfit', { fresh: [[20, 37], [50, 56], [80, 75]] }), /better on new/);
});

test('the cards use these drawings, fit them, and the files are small and in the shell', () => {
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.equal(Object.keys(it).length, 11);
  assert.equal(it['eng.itbasics.datamodel.star'].shape, 'star');
  assert.equal(Object.keys(plant).length, 8);
  for (const card of [...Object.values(it), ...Object.values(plant)]) for (const lang of ['nl', 'en']) assert.ok(drawing(card, lang)[1] <= MAX_HEIGHT);
  assert.ok(fs.statSync(new URL('../src/ui/modelplant.js', import.meta.url)).size <= 25 * 1024);
  for (const f of ['src/ui/modelplant.js', 'src/content/courses/models/eng.itbasics.js', 'src/content/courses/models/eng.industry40.js']) assert.ok(sw.includes(`'${f}'`), f);
});

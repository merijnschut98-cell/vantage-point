# Chart component Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Draw line, column, bar and dot charts in lessons (stage 1), and let practice questions and test items carry a chart (stage 2).

**Architecture:** `src/core/chart.js` holds the format, the checks and the chart in words, without a DOM. `src/ui/chart.js` turns the data into svg primitives and builds them as nodes. The lesson, the quiz, the card quiz and the practice test each call one helper.

**Tech Stack:** Vanilla ES modules, node:test with `tests/fixtures/fakedom.js`, Playwright for `e2e/`. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-22-chart-component-design.md`

**About the code in this plan.** The code below was run in a copy of the repo at v764, and its tests passed there. Copy it as it stands. The layout numbers were judged on screenshots at 320 and 390 px, so do not tidy them. If a diff no longer applies because the file moved on, make the same change by hand and say so in the report.

**Tasks 1 to 3 are built and reviewed (22 Dec).** For those tasks the code in the repo wins over the code blocks below: the review's fixes are only in the repo. For Tasks 4 to 9 this means:

- Dots have only the looks `solid` and `outline`. Columns, like lines, may hold `null`, a missing value. Month and number labels on a line or column chart go in even steps.
- The fold names a missing value (`chartNoValue`) and, with two series, the series a mark is on. Test strings that list values must expect both.
- A lesson card in the reel now flattens its lists, and on phones under 350 px a reel card with a `.chart` has 8 px side padding.

## Global Constraints

- Branch `claude/improvisation-practice-game-voon91`; draft PR #1 is never merged. Each builder works in its own worktree. The integrator pushes.
- Test first. Before every push: `npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh` (it checks HEAD, so commit first).
- `npm test` takes about 100 seconds; give it a timeout of 300 seconds.
- Bump `CACHE` in `sw.js` once per push (Tasks 6 and 9 only). Every new file under `src/` is in `SHELL`.
- No text from the content reaches `innerHTML`, `trustedSvg` or a style attribute. `tests/domsinks.test.js` stays unchanged.
- No inline script and no external host. No secrets, and no user data in the service worker.
- Text in a chart is 12 px or more at 320 px wide. Colour is never the only sign.
- No recall or pre question has a chart. No typed or drag-only answer.
- No model names in commit message bodies; the trailer lines are the exception.
- Every `Agent` call passes `model`. After each agent, add a line to `docs/superpowers/plans/model-ledger.md`.
- **Stage 1 (Tasks 1 to 6) ships on its own.** Stage 2 (Tasks 7 to 9) starts after that push.

| Task | Build | Review |
|---|---|---|
| 1 Format and checks | `sonnet` | `opus` (shared code) |
| 2 Drawing | `sonnet` | `opus` (shared code) |
| 3 Validator and lesson screen | `sonnet` | `opus` (shared code) |
| 4 Browser check | `sonnet` | `sonnet` |
| 5 Draft picture `twolines` | `haiku` (full text, a check that must pass) | `sonnet` |
| 6 Push stage 1 | integrator | `opus`, whole stage |
| 7 Chart questions: checks | `sonnet` | `opus` (shared code, stored data) |
| 8 Chart questions: screens | `sonnet` | `opus` (shared code) |
| 9 Push stage 2 | integrator | `opus`, whole stage |

Order: 1, 2, 3, then 4 and 5 in either order, 6, 7, 8, 9.

## Review Focus

1. The picture file fails to load in a lesson: chart questions are left out and the rest of the part goes on (Task 7, "withCharts puts the chart on the question...").
2. An axis in tenths: the numbers read 0,1 0,2 0,3 and not 0,30000000000000004 (Task 2, "edges").
3. One single point, or bars that are all zero: still drawn, no NaN (Task 2, "edges").
4. The hint on a question with letters: it strikes a wrong letter and never the answer (Task 7, "the hint on a letter question...").
5. Windows high contrast: the chart has system colours (Task 2, "every ch- class..."; the reviewer also looks at it with Playwright's `forcedColors: 'active'`).

---

# Stage 1: charts in lessons

### Task 1: The format and its checks

**Files:**
- Create: `src/core/chart.js`, `tests/fixtures/charts.js`
- Modify: `sw.js` (`SHELL`)
- Test: `tests/chart.test.js`

**Interfaces:**
- Consumes: `fmtFixed(n, lang, digits)` from `src/core/numfmt.js`.
- Produces: `TYPES`, `LOOKS`, `ROLES`; `panelsOf(pic) -> panel[]`; `isSigned(panel) -> boolean`; `ticksOf(axis) -> number[]`; `fmtValue(panel, value, lang, signed = false) -> string`; `keyRows(panel, lang) -> row[]`; `sharedKey(pic, lang) -> row[] | null`; `chartWords(pic, lang) -> string[]`; `checkChart(pic, at, errs) -> void`; `chartText(t, pic, lang) -> string[]`. The fixture exports `CHARTS`, sixteen charts by name.

- [ ] **Step 1: Write the sample charts**, `tests/fixtures/charts.js`:

```js
// One chart per need in the proposals; every one passes checkChart.
const L = (en, nl = en) => ({en,nl}); const wk={from:1,title:L('Week')}; const mon=['jan','feb','mrt','apr','mei','jun'].map(m=>L(m));
const b12=[86,83,87,84,86,82,85,88,84,86,83,84]; const ot=L('on-time delivery','levering op tijd');
const teams=['A','B','C','D','E','F'].map(x=>L('Team '+x)); const s=(look,label,values)=>({look,label,values});
const act=L('actual','werkelijk'),plan=L('plan'),ly=L('last year','vorig jaar'),fc=L('forecast','verwachting'),avg=L('average','gemiddelde');
const lim=[{role:'average',at:85,label:avg},{role:'limit',at:93,label:L('upper limit','bovengrens')},{role:'limit',at:77,label:L('lower limit','ondergrens')}];
// One chart per need in the three proposals; every one passes checkChart.
export const CHARTS={
 readchart:{kind:'chart',type:'line',title:L('Three teams, 20 weeks','Drie teams, 20 weken'),axis:{min:70,max:95,step:5,unit:L('%')},x:wk,refs:lim,panels:[{title:L('Only noise','Alleen ruis'),series:[s('solid',ot,[...b12,87,84,82,86,85,88,86,83])]},{title:L('One point outside','Een punt erbuiten'),series:[s('solid',ot,[...b12,85,87,84,86,74,85,83,86])],marks:[{at:[17],label:L('outside the limits','buiten de grenzen')}]},{title:L('Eight in a row','Acht op een rij'),series:[s('solid',ot,[...b12,87,86,88,87,89,86,87,88])],marks:[{from:13,to:20,label:L('eight above the average','acht boven het gemiddelde')}]}]},
 twolines:{kind:'chart',type:'line',title:L('First the leading number, then the result','Eerst het voorlopende cijfer, dan het resultaat'),x:wk,panels:[{title:L('Leading number: material ready on time','Voorlopend cijfer: materiaal op tijd klaar'),axis:{min:60,max:90,step:10,unit:L('%')},series:[s('solid',L('weekly value','waarde per week'),[66,65,67,66,71,76,80,82,81,83,82,84,83])]},{title:L('Result: delivered on time','Resultaat: op tijd geleverd'),axis:{min:80,max:95,step:5,unit:L('%')},series:[s('solid',L('weekly value','waarde per week'),[82,83,82,82,83,82,83,85,88,91,92,92,93])]}]},
 regress:{kind:'chart',type:'bars',title:L('Six equally good teams','Zes even goede teams'),x:{labels:teams},axis:{min:0,max:100,step:50,unit:L('%')},refs:[{role:'average',at:85,label:avg}],panels:[[88,79,86,84,90,83],[84,88,77,87,83,91],[87,85,89,83,78,88]].map((v,i)=>({title:L('Week '+(i+1)+': nothing changed','Week '+(i+1)+': niets veranderd'),series:[s('solid',ot,v)],marks:[{at:[v.indexOf(Math.min(...v))+1],label:L('lowest team','laagste team')}]}))},
 samelook:{kind:'chart',type:'columns',title:L('One look for each kind of number','Elk soort cijfer een eigen uiterlijk'),x:{labels:[L('Q1','K1')]},axis:{min:0,max:100,step:25},series:[s('light',ly,[72]),s('outline',plan,[80]),s('solid',act,[76]),s('hatched',fc,[84])]},
 swapped:{kind:'chart',type:'columns',title:L('Two pages of one report','Twee pagina’s van één rapport'),x:{labels:mon.slice(0,3)},axis:{min:0,max:100,step:50},panels:[{title:L('Page 1','Pagina 1'),series:[s('solid',act,[72,80,64]),s('outline',plan,[80,80,80])]},{title:L('Page 2','Pagina 2'),series:[s('outline',act,[72,80,64]),s('solid',plan,[80,80,80])]}]},
 months:{kind:'chart',type:'columns',title:L('Plan and actual per month','Plan en werkelijk per maand'),x:{labels:mon},axis:{min:0,max:100,step:20},series:[s('outline',plan,[80,80,80,85,85,85]),s('solid',act,[72,80,64,91,88,100])],refs:[{role:'target',at:70,label:L('floor','ondergrens')}],marks:[{at:[3],series:2,label:L('strike','staking')}]},
 vari:{kind:'chart',type:'columns',title:L('Difference with plan','Verschil met het plan'),x:{labels:mon},axis:{min:-20,max:20,step:10},series:[s('solid',L('difference','verschil'),[-8,0,-16,6,3,15])]},
 varb:{kind:'chart',type:'bars',title:L('Difference with plan','Verschil met het plan'),x:{labels:[L('Cost: bad','Kosten: slecht'),L('Sales: good','Omzet: goed'),L('Complaints: good','Klachten: goed')]},axis:{min:-10,max:10,step:5,unit:L('%')},series:[s('solid',L('difference','verschil'),[6,4,-9])],marks:[{at:[3],label:L('best','beste')}]},
 pairs:{kind:'chart',type:'bars',title:L('Two scorers','Twee beoordelaars'),x:{labels:[L('Order and tidiness','Orde en netheid'),L('Safety walks','Veiligheidsrondes'),L('Visual board','Visueel bord')]},axis:{min:0,max:5,step:1},series:[s('solid',L('Anna'),[4,3,5]),s('outline',L('Bram'),[3,2,4])],refs:[{role:'action',at:2,label:L('act below','actie onder')}]},
 mislead:{kind:'chart',type:'bars',title:L('72 and 75, drawn twice','72 en 75, twee keer getekend'),x:{labels:[L('North','Noord'),L('South','Zuid')]},series:[s('solid',ot,[72,75])],panels:[{title:L('Axis from 70','As vanaf 70'),axis:{min:70,max:76,step:2},cut:true},{title:L('Axis from zero','As vanaf nul'),axis:{min:0,max:80,step:20}}]},
 dots:{kind:'chart',type:'dots',title:L('Same average, three shapes','Zelfde gemiddelde, drie vormen'),axis:{min:0,max:60,step:10,unit:L('days','dagen')},refs:[{role:'average',at:20,label:avg}],panels:[['Bunched','Dicht bijeen',[18,19,19,20,20,21,21,22]],['Long tail','Lange staart',[10,11,12,13,14,16,24,60]],['Two groups','Twee groepen',[9,10,10,11,29,30,30,31]]].map(([a,b,v])=>({title:L(a,b),series:[s('solid',L('one case','één geval'),v)]}))},
 summary:{kind:'chart',type:'dots',title:L('Delivery times of 20 orders','Levertijden van 20 orders'),axis:{min:0,max:50,step:10,unit:L('days','dagen')},refs:[{role:'average',at:12,label:L('median','mediaan')},{role:'target',at:20,label:L('promised','beloofd')}],series:[s('solid',L('delivered','geleverd'),[8,9,9,10,10,11,11,12,12,12,13,14,15,18,22,46]),s('outline',L('still open','nog open'),[16,25,31,38])],marks:[{at:[16],label:L('slowest','traagste')}]},
 blind:{kind:'chart',type:'line',title:L('Lead time per month','Doorlooptijd per maand'),x:{labels:['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'].map(m=>L(m))},axis:{min:0,max:20,step:5,unit:L('days','dagen')},series:[s('solid',L('lead time','doorlooptijd'),[14,15,14,13,14,14,9,10,9,9,10,9])],marks:[{after:6,label:L('from here: median, not average','vanaf hier: mediaan, geen gemiddelde')}]},
 dense:{kind:'chart',type:'line',small:true,title:L('Six teams, 12 weeks','Zes teams, 12 weken'),x:{from:1},axis:{min:60,max:100,step:20},panels:teams.map((t,i)=>({title:t,series:[s('solid',ot,b12.map((v,k)=>i===3?v-k*2:v+((i*k)%3)-1))]}))},
 choose:{kind:'chart',small:true,title:L('Which chart answers it?','Welke grafiek geeft antwoord?'),axis:{min:0,max:100,step:50},panels:[{title:L('A'),type:'line',x:{from:1},series:[s('solid',ot,[60,65,70,74,80,84])]},{title:L('B'),type:'columns',x:{labels:mon},series:[s('solid',ot,[60,65,70,74,80,84])]},{title:L('C'),type:'bars',x:{labels:teams.slice(0,3)},series:[s('solid',ot,[60,65,70])]},{title:L('D'),type:'dots',series:[s('solid',ot,[60,65,65,70,74])]}]},
 fore:{kind:'chart',type:'line',decimals:1,title:L('Actual, plan and forecast','Werkelijk en verwachting'),x:wk,axis:{min:0,max:10,step:2.5},series:[s('light',ly,Array.from({length:24},(_,i)=>8-i/8|0)),s('hatched',fc,Array.from({length:24},(_,i)=>i<10?null:5))],marks:[{at:[3,24],label:L('two points','twee punten')},{at:[12],series:2,label:L('other mark','ander teken')}]},
};
```

- [ ] **Step 2: Write the failing test**, `tests/chart.test.js`:

```js
// The chart format: src/core/chart.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARTS } from './fixtures/charts.js';
import { checkChart, chartText, chartWords, panelsOf, sharedKey } from '../src/core/chart.js';

const errs = (pic) => { const out = []; checkChart(pic, 'x', out); return out; };
const like = (name, change) => { const c = structuredClone(CHARTS[name]); change(c); return errs(c); };
const L = (s) => ({ nl: s, en: s });
const t = (k, ...a) => [k, ...a].join(' ');

test('every sample is a valid chart', () => { for (const [k, c] of Object.entries(CHARTS)) assert.deepEqual(errs(c), [], k); });

const BAD = [
  ['unknown field', 'fore', (c) => { c.colour = 'red'; }, 'data has an unknown field colour'],
  ['unknown field in a series', 'fore', (c) => { c.series[0].color = 1; }, 'series 1 has an unknown field color'],
  ['a second axis', 'fore', (c) => { c.axis2 = c.axis; }, 'data has an unknown field axis2'],
  ['unknown type', 'fore', (c) => { c.type = 'pie'; }, 'type must be one of line, bars, columns, dots'],
  ['a missing language', 'fore', (c) => { delete c.title.nl; }, 'title needs text in nl and en'],
  ['markup in a label', 'fore', (c) => { c.title = L('<img src=x>'); }, 'title may not contain < or >'],
  ['a title that is too long', 'fore', (c) => { c.title = L('x'.repeat(61)); }, 'title has 61 characters in nl (max 60)'],
  ['too many points', 'fore', (c) => { c.series = [{ look: 'solid', label: L('a'), values: Array(25).fill(1) }]; delete c.marks; }, 'series 1 needs 1 to 24 values'],
  ['a value that is text', 'fore', (c) => { c.series[0].values[0] = '1'; }, 'series 1 value 1 must be a number on the axis'],
  ['a value off the axis', 'fore', (c) => { c.series[0].values[0] = 11; }, 'series 1 value 1 must be a number on the axis'],
  ['a value with too many decimals', 'fore', (c) => { c.series[0].values[0] = 1.25; }, 'series 1 value 1 needs more decimals'],
  ['an axis step that does not fit', 'fore', (c) => { c.axis.step = 3; }, 'axis needs 2 to 5 whole steps from min to max'],
  ['bars that do not start at zero', 'pairs', (c) => { c.axis = { min: 1, max: 5, step: 1 }; }, 'bars start at zero; a chart that is wrong on purpose says cut: true'],
  ['cut on an axis with zero', 'pairs', (c) => { c.cut = true; }, 'has cut: true but its axis holds zero'],
  ['two series with one look', 'pairs', (c) => { c.series[1].look = 'solid'; }, 'series need different looks'],
  ['a mark on an empty point', 'fore', (c) => { c.marks = [{ at: [1], series: 2, label: L('a') }]; }, 'mark 1 at must list 1 to 12 different points that have a value'],
  ['a stretch on bars', 'pairs', (c) => { c.marks = [{ from: 1, to: 2, label: L('a') }]; }, 'mark 1: only a line chart has a stretch or a break'],
  ['a month name too wide for six columns', 'months', (c) => { c.x.labels[0] = L('januari'); }, 'x label 1 has 7 characters in nl (max 4)'],
  ['a panel title too wide for a small chart', 'dense', (c) => { c.panels[0].title = L('Team Zuid-Holland'); }, 'panel 1 title has 17 characters in nl (max 14)'],
  ['one name with two looks in a small chart', 'dense', (c) => { c.panels[0].series[0].look = 'outline'; }, 'small has one key for all panels, but a name or a look means two things; use the same look for the same name'],
];
for (const [name, from, change, message] of BAD) test(`refused: ${name}`, () => assert.ok(like(from, change).includes(`x: chart ${message}`), JSON.stringify(like(from, change))));

test('broken data gives errors and never throws', () => {
  for (const pic of [null, 1, [], {}, { ...CHARTS.fore, series: null }, { ...CHARTS.fore, series: [null] }, { ...CHARTS.fore, axis: null }, { ...CHARTS.fore, x: null }, { ...CHARTS.fore, marks: [null] }, { ...CHARTS.fore, refs: {} }, { ...CHARTS.fore, panels: [1, 2] }, { ...CHARTS.fore, x: { labels: [null] } }]) assert.ok(errs(pic).length > 0, JSON.stringify(pic));
});

test('a panel takes from the chart what it does not say itself', () => {
  const [a, b] = panelsOf(CHARTS.mislead);
  assert.equal(a.series, CHARTS.mislead.series);
  assert.deepEqual([a.axis.min, b.axis.min, a.cut, b.cut], [70, 0, true, undefined]);
  assert.equal(panelsOf(CHARTS.fore).length, 1);
});

test('one shared key, unless a name or a look means two things', () => {
  assert.equal(sharedKey(CHARTS.swapped, 'nl'), null);
  assert.deepEqual(sharedKey(CHARTS.readchart, 'en').map((r) => r.label), ['on-time delivery', 'average 85', 'upper limit 93', 'lower limit 77', 'outside the limits', 'eight above the average']);
});

test('the lesson text must hold series, line and mark names, not titles, units or x labels', () => {
  assert.deepEqual(chartWords(CHARTS.blind, 'nl'), ['doorlooptijd', 'vanaf hier: mediaan, geen gemiddelde']);
});

test('the chart in words has every value, the axis and the look, with a Dutch comma and a real minus', () => {
  assert.deepEqual(chartText(t, CHARTS.vari, 'en'), ['Difference with plan: chartType_columns. chartAxis −20 20. difference (chartLook_solid): jan: −8; feb: 0; mrt: −16; apr: +6; mei: +3; jun: +15.']);
  const two = chartText(t, CHARTS.swapped, 'nl');
  assert.equal(two.length, 3, 'the title, then one text per panel');
  assert.ok(two[1].includes('werkelijk (chartLook_solid)') && two[2].includes('werkelijk (chartLook_outline)'));
  assert.ok(chartText(t, CHARTS.fore, 'nl')[0].includes('chartAxis 0,0 10,0'));
  assert.ok(chartText(t, CHARTS.fore, 'nl')[0].includes('verwachting (chartLook_hatched): 11: 5,0;'), 'empty points are left out');
});
```

- [ ] **Step 3: See it fail**

Run: `node --test tests/chart.test.js`
Expected: FAIL, `ERR_MODULE_NOT_FOUND` for `src/core/chart.js`.

- [ ] **Step 4: Write `src/core/chart.js`**

```js
// The chart format (kind: 'chart' in a module's picture file): its limits, what is wrong with a chart, and the chart
// in words. Pure: no DOM. src/ui/chart.js draws it. Design: docs/superpowers/specs/2026-12-22-chart-component-design.md
import { fmtFixed } from './numfmt.js';

export const TYPES = ['line', 'bars', 'columns', 'dots'];
export const LOOKS = ['solid', 'outline', 'hatched', 'light']; // actual, plan, forecast, last year
export const ROLES = ['average', 'limit', 'target', 'action'];
const PANEL_FIELDS = ['type', 'x', 'axis', 'cut', 'decimals', 'series', 'refs', 'marks'];
const POINTS = { line: [1, 24], bars: [1, 6], columns: [1, 6], dots: [1, 40] };

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const whole = (v) => Math.abs(v - Math.round(v)) < 1e-6;
const isBars = (p) => p.type === 'bars' || p.type === 'columns';

// A panel takes every field it does not have itself from the chart. A chart without panels is one panel.
export function panelsOf(pic) {
  const { kind, title, small, panels, ...shared } = pic;
  return panels ? panels.map((p) => ({ ...shared, ...p })) : [shared];
}
export const isSigned = (p) => isBars(p) && p.axis.min < 0;
export const ticksOf = (axis) => Array.from({ length: Math.round((axis.max - axis.min) / axis.step) + 1 }, (_, i) => axis.min + i * axis.step);
export function fmtValue(p, v, lang, signed = false) {
  const s = fmtFixed(Math.abs(v), lang, p.decimals || 0);
  return v < 0 ? `−${s}` : signed && v > 0 ? `+${s}` : s;
}
const pointName = (p, i, lang) => (p.x.labels ? p.x.labels[i][lang] : String(p.x.from + i));

// The rows of a panel's key: { id, name, label } plus what the sample needs. Same id = same sample.
export function keyRows(p, lang) {
  const up = p.type === 'bars' || p.type === 'dots';
  return [
    ...p.series.map((s) => ({ id: s.look, name: s.label[lang], label: s.label[lang], type: p.type, look: s.look })),
    ...(p.refs || []).map((r) => ({ id: `${r.role} ${r.at}`, name: r.label[lang], label: `${r.label[lang]} ${fmtValue(p, r.at, lang, isSigned(p))}`, role: r.role, up })),
    ...(p.marks || []).filter((m) => m.at).map((m, n) => ({ id: `ring ${n}`, name: m.label[lang], label: m.label[lang], ring: n })),
    ...(p.marks || []).filter((m) => !m.at).map((m) => ({ id: m.from ? 'band' : 'break', name: m.label[lang], label: m.label[lang], [m.from ? 'band' : 'break']: true })),
  ];
}
// One key for all panels, or null when a name or a sample means two things; then every panel gets its own.
export function sharedKey(pic, lang) {
  const rows = [];
  for (const r of panelsOf(pic).flatMap((p) => keyRows(p, lang))) {
    if (rows.some((q) => q.id === r.id && q.name === r.name)) continue;
    if (rows.some((q) => q.id === r.id || q.name === r.name)) return null;
    rows.push(r);
  }
  return rows;
}

// The labels that must occur in the lesson text. Titles, units, x labels and numbers are exempt.
export const chartWords = (pic, lang) => [...new Set(panelsOf(pic).flatMap((p) => [...p.series, ...(p.refs || []), ...(p.marks || [])].map((x) => x.label[lang])))];

export function checkChart(pic, at, errs) {
  const start = errs.length;
  let where = '';
  const e = (m) => errs.push(`${at}: chart ${where}${m}`);
  const only = (o, keys, what) => { for (const k of Object.keys(o)) if (!keys.includes(k)) e(`${what} has an unknown field ${k}`); };
  const label = (l, max, what) => {
    if (!isObj(l) || !['nl', 'en'].every((k) => typeof l[k] === 'string' && l[k].trim())) { e(`${what} needs text in nl and en`); return false; }
    only(l, ['nl', 'en'], what);
    for (const k of ['nl', 'en']) {
      if (l[k].length > max) e(`${what} has ${l[k].length} characters in ${k} (max ${max})`);
      if (/[<>]/.test(l[k])) e(`${what} may not contain < or >`);
    }
    return true;
  };
  const listOf = (o, key, max) => {
    if (!(key in o)) return [];
    if (Array.isArray(o[key]) && o[key].length >= 1 && o[key].length <= max && o[key].every(isObj)) return o[key];
    e(`${key} needs 1 to ${max} entries`); return [];
  };

  if (!isObj(pic)) { e('must be an object'); return; }
  only(pic, ['kind', 'title', 'small', 'panels', ...PANEL_FIELDS], 'data');
  label(pic.title, 60, 'title');
  if ('small' in pic && pic.small !== true) e('small may only be true');
  const small = pic.small === true;
  if (small && !pic.panels) e('small needs panels');
  if ('panels' in pic) {
    const [lo, hi] = [2, small ? 6 : 4];
    if (!Array.isArray(pic.panels) || !pic.panels.every(isObj) || pic.panels.length < lo || pic.panels.length > hi) { e(`panels needs ${lo} to ${hi} entries`); return; }
    pic.panels.forEach((p, i) => { where = `panel ${i + 1} `; only(p, ['title', ...PANEL_FIELDS], 'data'); label(p.title, small ? 14 : 60, 'title'); });
  }
  panelsOf(pic).forEach((p, i) => { where = pic.panels ? `panel ${i + 1} ` : ''; checkPanel(p); });
  where = '';
  if (errs.length === start && small && !sharedKey(pic, 'nl')) e('small has one key for all panels, but a name or a look means two things; use the same look for the same name');

  function checkPanel(p) {
    if (!TYPES.includes(p.type)) { e(`type must be one of ${TYPES.join(', ')}`); return; }
    const bars = isBars(p);
    const dots = p.type === 'dots';
    if ('decimals' in p && ![0, 1].includes(p.decimals)) { e('decimals must be 0 or 1'); return; }
    const fits = (v) => whole(v * 10 ** (p.decimals || 0));

    // series
    const most = bars ? 4 : 2;
    if (!Array.isArray(p.series) || p.series.length < 1 || p.series.length > (small ? 1 : most) || !p.series.every((s) => isObj(s) && Array.isArray(s.values))) { e(`needs 1 to ${small ? 1 : most} series with values`); return; }
    const n = p.series[0].values.length;
    const [lo, hi] = POINTS[p.type];
    p.series.forEach((s, k) => {
      only(s, ['look', 'label', 'values'], `series ${k + 1}`);
      label(s.label, 40, `series ${k + 1} label`);
      if (!LOOKS.includes(s.look)) e(`series ${k + 1} look must be one of ${LOOKS.join(', ')}`);
      if (s.values.length < lo || s.values.length > hi) e(`series ${k + 1} needs ${lo} to ${hi} values`);
      if (!dots && s.values.length !== n) e('series need the same number of values');
    });
    if (new Set(p.series.map((s) => s.look)).size !== p.series.length) e('series need different looks');
    if (bars && p.series.length > 2 && n > 2) e('three or four series fit only with 1 or 2 groups');
    if (small && p.type === 'bars' && n > 4) e('small bars need 1 to 4 rows');

    // axis
    const a = p.axis;
    if (!isObj(a) || ![a.min, a.max, a.step].every(isNum) || a.step <= 0 || a.max <= a.min) { e('axis needs min, max and step'); return; }
    only(a, ['min', 'max', 'step', 'unit'], 'axis');
    if ('unit' in a) { if (small) e('axis unit does not show in a small chart; put it in the title'); else label(a.unit, 14, 'axis unit'); }
    const steps = (a.max - a.min) / a.step;
    const maxSteps = dots ? 6 : 5;
    if (!whole(steps) || steps < 1.5 || steps > maxSteps + 0.5) { e(`axis needs 2 to ${maxSteps} whole steps from min to max`); return; }
    const longest = Math.max(...ticksOf(a).map((v) => fmtValue(p, v, 'en', isSigned(p)).length));
    if (longest > 6) e('axis numbers are longer than 6 characters; use a larger unit');
    if (!ticksOf(a).every(fits)) e('axis numbers need more decimals');
    if (!small && (p.type === 'bars' || dots) && (Math.round(steps) + 1) * (longest + 1) > 32) e('axis numbers do not fit next to each other; use fewer steps');
    if ('cut' in p && !(p.cut === true && bars)) e('cut may only be true, on bars or columns');
    else if (bars) {
      const zero = a.min <= 0 && a.max >= 0;
      if (!zero && !p.cut) e('bars start at zero; a chart that is wrong on purpose says cut: true');
      if (zero && p.cut) e('has cut: true but its axis holds zero');
    }
    const onAxis = (v) => isNum(v) && v >= a.min && v <= a.max;
    p.series.forEach((s, k) => {
      s.values.forEach((v, i) => {
        if (v === null && p.type === 'line') return;
        if (!onAxis(v)) e(`series ${k + 1} value ${i + 1} must be a number on the axis`);
        else if (!fits(v)) e(`series ${k + 1} value ${i + 1} needs more decimals`);
      });
      if (p.type === 'line' && s.values.every((v) => v === null)) e(`series ${k + 1} has no value`);
    });

    // x
    if (dots) { if ('x' in p) e('x is not used with dots'); } else if (!isObj(p.x) || ('from' in p.x) === ('labels' in p.x)) e('x needs from or labels, not both');
    else {
      only(p.x, ['from', 'labels', 'title'], 'x');
      if ('title' in p.x) { if (bars || small) e('x title shows only in a line chart that is not small'); else label(p.x.title, 16, 'x title'); }
      if ('from' in p.x) { if (bars) e('x needs labels with bars and columns'); else if (!Number.isInteger(p.x.from) || p.x.from < 0 || p.x.from > 9000) e('x from must be a whole number from 0 to 9000'); }
      else if (!Array.isArray(p.x.labels) || p.x.labels.length !== n) e(`x needs ${n} labels`);
      else {
        const max = p.type === 'line' ? 5 : p.type === 'columns' ? Math.min(12, Math.floor(28 / n)) : small ? 7 : 22;
        p.x.labels.forEach((l, i) => {
          if (!label(l, max, `x label ${i + 1}`) || p.type !== 'bars') return;
          const values = p.series.map((s) => (isNum(s.values[i]) ? fmtValue(p, s.values[i], 'en', isSigned(p)) : '')).join(' / ');
          if (Math.max(l.nl.length, l.en.length) + values.length > 31) e(`x label ${i + 1} and its values do not fit on one line`);
        });
      }
    }

    // reference lines
    const refs = listOf(p, 'refs', 3);
    refs.forEach((r, i) => {
      only(r, ['role', 'at', 'label'], `ref ${i + 1}`);
      label(r.label, 24, `ref ${i + 1} label`);
      if (!ROLES.includes(r.role)) e(`ref ${i + 1} role must be one of ${ROLES.join(', ')}`);
      if (!onAxis(r.at) || !fits(r.at)) e(`ref ${i + 1} must be a number on the axis`);
    });
    for (const role of ROLES) if (refs.filter((r) => r.role === role).length > (role === 'limit' ? 2 : 1)) e(`refs have too many of ${role}`);

    // marks
    const marks = listOf(p, 'marks', 3);
    marks.forEach((m, i) => {
      const w = `mark ${i + 1}`;
      label(m.label, 40, `${w} label`);
      const forms = ['at', 'from', 'after'].filter((k) => k in m);
      if (forms.length !== 1) { e(`${w} needs one of at, from with to, or after`); return; }
      if (forms[0] === 'at') {
        only(m, ['at', 'series', 'label'], w);
        const s = p.series[(m.series === undefined ? 1 : m.series) - 1];
        if (!s) { e(`${w} series does not exist`); return; }
        if (!Array.isArray(m.at) || m.at.length < 1 || m.at.length > 12 || new Set(m.at).size !== m.at.length || !m.at.every((k) => Number.isInteger(k) && isNum(s.values[k - 1]))) e(`${w} at must list 1 to 12 different points that have a value`);
      } else if (p.type !== 'line') e(`${w}: only a line chart has a stretch or a break`);
      else if (forms[0] === 'from') {
        only(m, ['from', 'to', 'label'], w);
        if (!Number.isInteger(m.from) || !Number.isInteger(m.to) || m.from < 1 || m.to <= m.from || m.to > n) e(`${w} needs from and to, in order, between 1 and ${n}`);
      } else {
        only(m, ['after', 'label'], w);
        if (!Number.isInteger(m.after) || m.after < 1 || m.after >= n) e(`${w} after must be a point from 1 to ${n - 1}`);
      }
    });
    for (const [k, max] of [['at', 2], ['from', 1], ['after', 1]]) if (marks.filter((m) => k in m).length > max) e(`marks have more than ${max} with ${k}`);
  }
}

// The whole chart as plain sentences: every value, the looks and the range of every axis, and no judgement.
export function chartText(t, pic, lang) {
  const many = !!pic.panels;
  return [...(many ? [`${pic.title[lang]}.`] : []), ...panelsOf(pic).map((p, i) => {
    const sg = isSigned(p);
    const v = (x) => fmtValue(p, x, lang, sg);
    const unit = p.axis.unit ? ` (${p.axis.unit[lang]})` : '';
    const name = many ? pic.panels[i].title[lang] : pic.title[lang];
    return [
      `${name}: ${t(`chartType_${p.type}`)}. ${t('chartAxis', fmtValue(p, p.axis.min, lang), fmtValue(p, p.axis.max, lang))}${unit}.`,
      ...p.series.map((s) => `${s.label[lang]} (${t(`chartLook_${s.look}`)}): ${s.values.map((x, k) => (x === null ? '' : p.type === 'dots' ? v(x) : `${pointName(p, k, lang)}: ${v(x)}`)).filter(Boolean).join('; ')}.`),
      ...(p.refs || []).map((r) => `${t('chartLineAt')} ${r.label[lang]}: ${v(r.at)}.`),
      ...(p.marks || []).map((m) => {
        const s = m.at && p.series[(m.series || 1) - 1];
        const spot = m.at ? m.at.map((k) => (p.type === 'dots' ? v(s.values[k - 1]) : pointName(p, k - 1, lang))).join('; ')
          : m.from ? t('chartFromTo', pointName(p, m.from - 1, lang), pointName(p, m.to - 1, lang)) : t('chartAfter', pointName(p, m.after - 1, lang));
        return `${t('chartMarked')} ${m.label[lang]}: ${spot}.`;
      }),
    ].join(' ');
  })];
}
```

- [ ] **Step 5: Add it to the service worker.** In `sw.js`, in `SHELL`, put `'src/core/chart.js',` right after `'src/ui/picture.js',`.

- [ ] **Step 6: See it pass**

Run: `node --test tests/chart.test.js tests/swshell.test.js`
Expected: PASS, 0 failed.

- [ ] **Step 7: Commit**

```bash
git add src/core/chart.js tests/fixtures/charts.js tests/chart.test.js sw.js
git commit -m "Charts: the format, its checks and the chart in words" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 2: The drawing

**Files:**
- Create: `src/ui/chart.js`
- Modify: `styles.css`, `src/i18n.js`, `sw.js` (`SHELL`), `tests/typespacing.test.js`
- Test: `tests/chartdraw.test.js`

**Interfaces:**
- Consumes: Task 1; `wrap(s, chars) -> string[]` from `src/ui/picture.js`; `h(tag, attrs, ...children)` from `src/ui/dom.js`.
- Produces: `CHART_W = 288`; `chartLayout(pic, lang) -> { w, h, items: [{ tag, attrs, text? }] }`; `chartSvg(pic, lang, label) -> SVGElement`; `chartFigure(t, pic, lang, alt) -> HTMLElement` (`figure.picture.chart` with the svg and `details.chart-numbers`).

- [ ] **Step 1: Write the failing test**, `tests/chartdraw.test.js`:

```js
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
```

- [ ] **Step 2: See it fail**

Run: `node --test tests/chartdraw.test.js`
Expected: FAIL, `ERR_MODULE_NOT_FOUND` for `src/ui/chart.js`.

- [ ] **Step 3: Write `src/ui/chart.js`**

```js
// Draws a chart (src/core/chart.js holds the format). chartLayout is pure: it turns the data into a flat list of svg
// primitives. chartSvg makes the nodes with createElementNS, setAttribute and textContent, so no text from the content
// is ever parsed as markup. Colours come from the ch-* classes in styles.css.
import { wrap } from './picture.js';
import { h } from './dom.js';
import { panelsOf, ticksOf, isSigned, fmtValue, keyRows, sharedKey, chartText } from '../core/chart.js';

export const CHART_W = 288;
const F = 14, LH = 18, G = 0.58 * F, GAP = 12;
const r1 = (n) => Math.round(n * 10) / 10;
export function chartLayout(pic, lang) {
  const items = []; let y = 0;
  const say = (l) => l[lang];
  const add = (tag, cls, attrs, text) => { const a = { class: cls }; for (const [k, v] of Object.entries(attrs)) a[k] = typeof v === 'number' ? r1(v) : v; items.push({ tag, attrs: a, ...(text === undefined ? {} : { text: String(text) }) }); };
  const text = (s, x, top, cls = '', anchor = 'start') => add('text', `ch-text${cls ? ` ${cls}` : ''}`, { x, y: top + F, 'text-anchor': anchor }, s);
  const line = (cls, x1, y1, x2, y2) => add('line', cls, { x1, y1, x2, y2 });
  const pts = (ps) => ps.map((p) => p.map(r1).join(',')).join(' ');
  const poly = (cls, ps) => add('polyline', cls, { points: pts(ps) });
  const num = (p, v, signed) => fmtValue(p, v, lang, signed);
  const wid = (s) => s.length * G;
  const dot = (cx, cy, look) => {
    if (look === 'hatched') add('rect', 'ch-dot-hatched', { x: cx - 2.5, y: cy - 2.5, width: 5, height: 5 });
    else if (look === 'light') add('polygon', 'ch-dot-light', { points: pts([[cx, cy - 4], [cx + 4, cy], [cx, cy + 4], [cx - 4, cy]]) });
    else add('circle', `ch-dot-${look}`, { cx, cy, r: look === 'solid' ? 2.5 : 3 });
  };
  const bar = (x, top, w, h, look) => {
    if (w < 0.5 || h < 0.5) { line('ch-zero', x, top, w < 0.5 ? x : x + w, w < 0.5 ? top + h : top); return; }
    add('rect', `ch-bar ch-bar-${look}`, { x, y: top, width: w, height: h });
    if (look === 'hatched') for (let k = 6; k < w + h; k += 6) { const a = Math.max(0, k - h), b = Math.min(k, w); if (b - a > 1) line('ch-hatch', x + a, top + k - a, x + b, top + k - b); }
  };
  const ring = (n, cx, cy) => (n === 0 ? add('circle', 'ch-ring', { cx, cy, r: 7.5 }) : add('rect', 'ch-ring', { x: cx - 7, y: cy - 7, width: 14, height: 14 }));
  const bracket = (a, b, top) => poly('ch-bracket', [[a, top + 6], [a, top], [b, top], [b, top + 6]]);
  const atMarks = (p) => (p.marks || []).filter((m) => m.at).map((m, n) => ({ ...m, n }));
  const casedRef = (r, ...a) => { line('ch-case', ...a); line(`ch-ref ch-ref-${r.role}`, ...a); };

  function linePlot(p, ox, w, small, bottomX) {
    const t = ticksOf(p.axis), tl = t.map((v) => num(p, v)); const n = p.series[0].values.length;
    const x0 = ox + Math.max(...tl.map(wid)) + 8, x1 = ox + w - (small ? 4 : 10), h = small ? 64 : p.h, top = y;
    const inner = x1 - x0 - 12; const X = (i) => (n === 1 ? (x0 + x1) / 2 : x0 + 6 + (i * inner) / (n - 1));
    const Y = (v) => top + h - ((v - p.axis.min) / (p.axis.max - p.axis.min)) * h;
    t.forEach((v, k) => { if (small && k && k < t.length - 1) return; line('ch-grid', x0, Y(v), x1, Y(v)); text(tl[k], x0 - 5, Y(v) - 10, 'ch-muted', 'end'); });
    const half = inner / Math.max(1, n - 1) / 2;
    for (const m of (p.marks || []).filter((m) => m.from)) { const a = Math.max(x0, X(m.from - 1) - half), b = Math.min(x1, X(m.to - 1) + half); add('rect', 'ch-band', { x: a, y: top, width: b - a, height: h }); bracket(a, b, top); }
    line('ch-axis', x0, top + h, x1, top + h); line('ch-axis', x0, top, x0, top + h);
    for (const r of p.refs || []) line(`ch-ref ch-ref-${r.role}`, x0, Y(r.at), x1, Y(r.at));
    const cut = (p.marks || []).find((m) => m.after); if (cut) line('ch-break', X(cut.after - 1) + half, top, X(cut.after - 1) + half, top + h);
    for (const s of p.series) {
      let run = []; const flush = () => { if (run.length > 1) poly(`ch-line ch-line-${s.look}`, run); run = []; };
      s.values.forEach((v, i) => { if (v === null) flush(); else run.push([X(i), Y(v)]); if (cut && cut.after === i + 1) flush(); }); flush();
      if (!small || n <= 12) s.values.forEach((v, i) => { if (v !== null) dot(X(i), Y(v), s.look); });
    }
    for (const m of atMarks(p)) for (const i of m.at) ring(m.n, X(i - 1), Y(p.series[(m.series || 1) - 1].values[i - 1]));
    y = top + h + 4;
    if (bottomX) {
      const xs = Array.from({ length: n }, (_, i) => (p.x.labels ? say(p.x.labels[i]) : String(p.x.from + i)));
      const need = Math.max(...xs.map(wid)) + 6; const every = small ? n - 1 || 1 : [1, 2, 3, 4, 5, 6, 8, 10, 12, 24].find((k) => (k * inner) / Math.max(1, n - 1) >= need) || 24;
      xs.forEach((s, i) => { if (i % every === 0) text(s, Math.min(X(i), ox + w - wid(s) / 2), y, 'ch-muted', 'middle'); });
      y += LH; if (p.x.title && !small) { text(say(p.x.title), (x0 + x1) / 2, y, 'ch-muted', 'middle'); y += LH; }
    }
    y += 4;
  }
  function barPlot(p, ox, w, small) { // lying bars
    const sg = isSigned(p), t = ticksOf(p.axis), tl = t.map((v) => num(p, v, sg)); const k = p.series.length;
    const vals = (i) => p.series.map((s) => num(p, s.values[i], sg)).join(' / ');
    const beside = small || (k === 1 && p.x.labels.every((l) => l.nl.length <= 7 && l.en.length <= 7));
    const pad = Math.ceil(Math.max(...tl.map(wid)) / 2) + 1;
    const x0 = ox + (beside ? Math.max(pad, Math.max(...p.x.labels.map((l) => wid(say(l)))) + 8) : pad);
    const x1 = ox + w - (beside && !small ? Math.max(pad, Math.max(...p.x.labels.map((_, i) => wid(vals(i)))) + 8) : pad);
    const X = (v) => x0 + ((v - p.axis.min) / (p.axis.max - p.axis.min)) * (x1 - x0); const base = X(p.cut ? p.axis.min : 0);
    const bh = k === 1 ? 14 : 11, body = k * bh + (k - 1) * 2, rowH = beside ? Math.max(LH, body) + 4 : LH + 4 + body + 8, top = y, bottom = top + p.x.labels.length * rowH;
    t.forEach((v, i) => { if (small && i && i < t.length - 1 && v !== 0) return; line('ch-grid', X(v), top, X(v), bottom); if (!(small && v === 0 && i && i < t.length - 1)) text(tl[i], X(v), bottom + 2, 'ch-muted', 'middle'); });
    p.x.labels.forEach((l, i) => {
      const t0 = top + i * rowH, b0 = beside ? t0 + (rowH - body) / 2 : t0 + LH + 4;
      text(say(l), ox, beside ? t0 + 1 : t0, 'ch-halo'); if (!small) text(vals(i), ox + w, beside ? t0 + 1 : t0, 'ch-halo ch-bold', 'end');
      p.series.forEach((s, j) => { const v = X(s.values[i]); bar(Math.min(base, v), b0 + j * (bh + 2), Math.abs(v - base), bh, s.look); });
      line('ch-axis', base, b0 - 3, base, b0 + body + 3);
      for (const r of p.refs || []) casedRef(r, X(r.at), b0 - 3, X(r.at), b0 + body + 3);
      for (const m of atMarks(p)) if (m.at.includes(i + 1)) { const j = (m.series || 1) - 1, v = p.series[j].values[i], d = v < 0 ? -1 : 1; let c = X(v) + d * 11; if (c + 8 > x1 + pad || c - 8 < x0 - pad) c = X(v) - d * 11; add('rect', 'ch-case-box', { x: c - 8.5, y: b0 + j * (bh + 2) + bh / 2 - 8.5, width: 17, height: 17 }); ring(m.n, c, b0 + j * (bh + 2) + bh / 2); }
    });
    y = bottom + LH + 6;
  }
  function columnPlot(p, ox, w, small) { // standing bars, for time
    const sg = isSigned(p), t = ticksOf(p.axis), tl = t.map((v) => num(p, v, sg)), n = p.x.labels.length, k = p.series.length;
    const x0 = ox + Math.max(...tl.map(wid)) + 8, x1 = ox + w - 4, h = small ? 64 : 120; const group = (x1 - x0) / n, bw = Math.min(28, (group * 0.78 - (k - 1) * 2) / k);
    const widest = Math.max(...p.series.flatMap((s) => s.values.map((v) => wid(num(p, v, sg))))); const show = !small && widest <= (k === 1 ? group : bw + 2);
    const top = y + (show ? LH : 0); const Y = (v) => top + h - ((v - p.axis.min) / (p.axis.max - p.axis.min)) * h; const base = Y(p.cut ? p.axis.min : 0);
    t.forEach((v, i) => { if (small && i && i < t.length - 1) return; line('ch-grid', x0, Y(v), x1, Y(v)); text(tl[i], x0 - 5, Y(v) - 10, 'ch-muted', 'end'); });
    const below = p.axis.min < 0 ? LH : 0;
    p.x.labels.forEach((l, i) => { const gx = x0 + i * group + (group - k * bw - (k - 1) * 2) / 2;
      p.series.forEach((s, j) => { const v = s.values[i], yy = Y(v), x = gx + j * (bw + 2); bar(x, Math.min(base, yy), bw, Math.abs(yy - base), s.look); if (show) text(num(p, v, sg), x + bw / 2, v < 0 ? yy + 1 : yy - LH, 'ch-halo ch-bold', 'middle'); });
      if (!small || i === 0 || i === n - 1) text(say(l), x0 + (i + 0.5) * group, top + h + 4 + (show ? below : 0), 'ch-muted', 'middle');
      for (const m of atMarks(p)) if (m.at.includes(i + 1)) { const j = (m.series || 1) - 1, x = gx + j * (bw + 2) + bw / 2; const c = base + (p.series[j].values[i] < 0 ? 11 : -11); add('rect', 'ch-case-box', { x: x - 8.5, y: c - 8.5, width: 17, height: 17 }); ring(m.n, x, c); } });
    line('ch-axis', x0, base, x1, base); for (const r of p.refs || []) casedRef(r, x0, Y(r.at), x1, Y(r.at));
    y = top + h + 4 + LH + (show ? below : 0) + 4;
  }
  function dotPlot(p, ox, w, small) { // one dot per case, stacked where they would touch
    const t = ticksOf(p.axis), tl = t.map((v) => num(p, v)), pad = Math.ceil(Math.max(...tl.map(wid)) / 2) + 1, x0 = ox + pad, x1 = ox + w - pad;
    const X = (v) => x0 + ((v - p.axis.min) / (p.axis.max - p.axis.min)) * (x1 - x0); const levels = [], placed = [];
    p.series.flatMap((s, j) => s.values.map((v, i) => ({ v, look: s.look, j, i }))).sort((a, b) => a.v - b.v || a.j - b.j || a.i - b.i).forEach((d) => { let l = 0; while (levels[l] !== undefined && X(d.v) - levels[l] < 9) l += 1; levels[l] = X(d.v); placed.push({ ...d, l }); });
    const h = Math.max(36, levels.length * 9 + 14), base = y + h;
    t.forEach((v, i) => { line('ch-tick', X(v), base, X(v), base + 4); if (!small || !i || i === t.length - 1) text(tl[i], X(v), base + 4, 'ch-muted', 'middle'); });
    line('ch-axis', x0, base, x1, base); for (const r of p.refs || []) line(`ch-ref ch-ref-${r.role}`, X(r.at), y, X(r.at), base);
    for (const d of placed) { const cy = base - 6 - d.l * 9; add('circle', `ch-case-dot ch-dot-${d.look}`, { cx: X(d.v), cy, r: 4 }); for (const m of atMarks(p)) if ((m.series || 1) - 1 === d.j && m.at.includes(d.i + 1)) ring(m.n, X(d.v), cy); }
    y = base + 4 + LH + 4;
  }
  const PLOT = { line: linePlot, bars: barPlot, columns: columnPlot, dots: dotPlot };
  const unitFirst = (p) => p.type === 'line' || p.type === 'columns';

  // the key: a sample and its name per row
  const drawKey = (rows) => { for (const e of rows) { const cy = y + LH / 2 + 2; const ls = wrap(e.label, 30);
    if (e.look) { if (e.type === 'line') { poly(`ch-line ch-line-${e.look}`, [[2, cy], [30, cy]]); dot(16, cy, e.look); } else if (e.type === 'dots') add('circle', `ch-case-dot ch-dot-${e.look}`, { cx: 16, cy, r: 4 }); else bar(2, cy - 6, 28, 12, e.look); }
    else if (e.role) (e.up ? line(`ch-ref ch-ref-${e.role}`, 16, cy - 8, 16, cy + 8) : line(`ch-ref ch-ref-${e.role}`, 2, cy, 30, cy));
    else if (e.ring !== undefined) ring(e.ring, 16, cy); else if (e.band) bracket(4, 28, cy - 3); else line('ch-break', 16, cy - 8, 16, cy + 8);
    ls.forEach((l, i) => text(l, 38, y + i * LH)); y += ls.length * LH + 2; } };

  const panels = panelsOf(pic); const many = !!pic.panels; const shared = sharedKey(pic, lang); const own = many && !shared;
  const title = wrap(say(pic.title), 34); title.forEach((l) => { text(l, 0, y, 'ch-bold'); y += LH; }); y += 8;
  if (pic.small) {
    const cw = (CHART_W - GAP) / 2;
    for (let i = 0; i < panels.length; i += 2) { const top = y; let end = y;
      panels.slice(i, i + 2).forEach((p, c) => { y = top; const ox = c * (cw + GAP); text(say(p.title), ox, y); y += LH + 10; PLOT[p.type](p, ox, cw, true, true); end = Math.max(end, y); }); y = end + 8; }
  } else panels.forEach((p, i) => {
    if (many) { for (const l of wrap(say(p.title), 34)) { text(l, 0, y); y += LH; } y += 2; }
    const unit = p.axis.unit && say(p.axis.unit); if (unit && unitFirst(p)) { text(unit, 0, y, 'ch-muted'); y += LH; } y += unitFirst(p) ? 8 : 2;
    PLOT[p.type]({ ...p, h: many ? 84 : 132 }, 0, CHART_W, false, true);
    if (unit && !unitFirst(p)) { text(unit, CHART_W / 2, y - 6, 'ch-muted', 'middle'); y += LH - 2; }
    if (own) drawKey(keyRows(p, lang)); if (i < panels.length - 1) y += 8; });
  if (!own) drawKey(shared || keyRows(panels[0], lang));
  return { w: CHART_W, h: Math.ceil(y + 2), items };
}

const NS = 'http://www.w3.org/2000/svg';
export function chartSvg(pic, lang, label) {
  const { w, h: high, items } = chartLayout(pic, lang);
  const el = (tag, attrs, text) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v)); if (text !== undefined) n.textContent = text; return n; };
  const svg = el('svg', { class: 'chart-svg', viewBox: `0 0 ${w} ${high}`, role: 'img', 'aria-label': label });
  for (const it of items) svg.append(el(it.tag, it.attrs, it.text));
  return svg;
}
// In a lesson: the drawing with the writer's alt text, and the numbers in a fold for everyone.
export const chartFigure = (t, pic, lang, alt) => h('figure', { class: 'picture chart' }, chartSvg(pic, lang, alt),
  h('details', { class: 'chart-numbers' }, h('summary', {}, t('chartNumbers')), ...chartText(t, pic, lang).map((s) => h('p', { class: 'small' }, s))));
```

- [ ] **Step 4: Add the styles.** In `styles.css`, right before the line `.film-end { margin: 16px 0 0; }`. Not at the end of the file: `tests/desktoplayout.test.js` wants the desktop block last.

```css
/* Charts (src/ui/chart.js). Every colour is a token; looks also differ in fill, dash or shape. */
.chart-svg { display: block; width: 100%; max-width: 340px; height: auto; margin: 0 auto; }
.ch-text { fill: var(--ink); font-size: 14px; font-family: inherit; }
.ch-bold { font-weight: 600; }
.ch-muted { fill: var(--ink-2); }
.ch-halo { paint-order: stroke; stroke: var(--card); stroke-width: 4px; stroke-linejoin: round; }
.ch-grid { stroke: var(--hairline); stroke-width: 1; }
.ch-axis, .ch-tick { stroke: var(--muted); stroke-width: 1.5; }
.ch-line { fill: none; stroke: var(--ink-2); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.ch-line-solid { stroke: var(--accent-dark); }
.ch-line-hatched { stroke-dasharray: 5 5; }
.ch-dot-solid { fill: var(--accent-dark); }
.ch-dot-outline { fill: var(--card); stroke: var(--ink-2); stroke-width: 1.5; }
.ch-dot-light, .ch-dot-hatched { fill: var(--ink-2); }
.ch-bar { stroke: var(--ink-2); stroke-width: 1.5; fill: var(--card); }
.ch-bar-solid { fill: var(--accent-dark); stroke: var(--accent-dark); }
.ch-bar-light { fill: var(--ink-2); fill-opacity: 0.35; }
.ch-hatch { stroke: var(--ink-2); stroke-width: 1.5; }
.ch-zero { stroke: var(--accent-dark); stroke-width: 3; }
.ch-case { stroke: var(--card); stroke-width: 5; }
.ch-case-box { fill: var(--card); }
.ch-case-dot { stroke-width: 1.5; }
.ch-ref { stroke: var(--ink); stroke-width: 1.5; }
.ch-ref-average { stroke-dasharray: 10 4; }
.ch-ref-limit { stroke-dasharray: 2 3; }
.ch-ref-target { stroke-width: 2.5; }
.ch-ref-action { stroke-dasharray: 10 3 2 3; }
.ch-break { stroke: var(--ink); stroke-width: 2; stroke-dasharray: 5 3; }
.ch-ring, .ch-bracket { fill: none; stroke: var(--ink); stroke-width: 2; }
.ch-band { fill: var(--tint); }
.chart-numbers { margin: 8px auto 0; max-width: 340px; }
.chart-numbers > summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; color: var(--ink-2); font-size: var(--text-sm); }
@media (forced-colors: active) {
  .ch-text { fill: CanvasText; }
  .ch-halo { stroke: Canvas; }
  .ch-line, .ch-bar, .ch-hatch, .ch-axis, .ch-tick, .ch-ref, .ch-ring, .ch-bracket, .ch-break, .ch-zero, .ch-dot-outline { stroke: CanvasText; }
  .ch-bar-solid, .ch-dot-solid, .ch-dot-light, .ch-dot-hatched { fill: CanvasText; }
  .ch-bar-outline, .ch-bar-hatched, .ch-dot-outline, .ch-case-box { fill: Canvas; }
  .ch-case { stroke: Canvas; }
}
/* End of charts */
```

- [ ] **Step 5: Let chart text keep its own size.** `tests/typespacing.test.js` already exempts the other svg text:

```diff
@@ -10 +10 @@ const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1]
-const svgSel = /\.subject-map|\.radar-label|\.pic-|::cue/;
+const svgSel = /\.subject-map|\.radar-label|\.pic-|\.ch-|::cue/;
```

- [ ] **Step 6: Add the strings** to `src/i18n.js`, each block right before that language's `kindBest:` line.

English:

```js
    chartNumbers: 'The numbers in this chart', chartType_line: 'line chart', chartType_bars: 'bar chart', chartType_columns: 'column chart', chartType_dots: 'dot chart, one dot per case',
    chartLook_solid: 'filled', chartLook_outline: 'outlined', chartLook_hatched: 'dashed or hatched', chartLook_light: 'lighter',
    chartAxis: (a, b) => `Axis from ${a} to ${b}`, chartLineAt: 'Line', chartMarked: 'Marked', chartFromTo: (a, b) => `${a} to ${b}`, chartAfter: (a) => `after ${a}`,
```

Dutch:

```js
    chartNumbers: 'De cijfers in deze grafiek', chartType_line: 'lijngrafiek', chartType_bars: 'staafgrafiek', chartType_columns: 'kolomgrafiek', chartType_dots: 'stippengrafiek, één stip per geval',
    chartLook_solid: 'gevuld', chartLook_outline: 'omlijnd', chartLook_hatched: 'gestreept of gearceerd', chartLook_light: 'lichter',
    chartAxis: (a, b) => `As van ${a} tot ${b}`, chartLineAt: 'Lijn', chartMarked: 'Gemarkeerd', chartFromTo: (a, b) => `${a} tot en met ${b}`, chartAfter: (a) => `na ${a}`,
```

- [ ] **Step 7: Add it to the service worker.** In `sw.js`, in `SHELL`, put `'src/ui/chart.js',` right after `'src/ui/picture.js',`.

- [ ] **Step 8: See it pass**

Run: `node --test tests/chartdraw.test.js tests/typespacing.test.js tests/desktoplayout.test.js tests/domsinks.test.js tests/swshell.test.js`
Expected: PASS, 0 failed.

- [ ] **Step 9: Commit**

```bash
git add src/ui/chart.js styles.css src/i18n.js sw.js tests/chartdraw.test.js tests/typespacing.test.js
git commit -m "Charts: the drawing, its styles and strings" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 3: The validator and the lesson screen

**Files:**
- Modify: `src/content/courses/validate.js`, `src/ui/lesson.js`
- Test: `tests/picture.test.js`

**Interfaces:**
- Consumes: `checkChart`, `chartWords` (Task 1); `chartFigure` (Task 2).
- Produces: `pictureFigure(t, pic, lang, alt) -> HTMLElement`, exported from `src/ui/lesson.js`. `checkPictureData` and `checkPictureLabels` accept `kind: 'chart'`. `KINDS` in `src/ui/picture.js` does not change.

- [ ] **Step 1: Write the failing tests.** At the end of `tests/picture.test.js` add:

```js
// ---- kind 'chart' (src/core/chart.js) ----
const { CHARTS } = await import('./fixtures/charts.js');

test('a chart in the picture file is checked, and only its series, line and mark names must be in the lesson text', () => {
  const errs = [];
  checkPictureData(CHARTS.blind, 'p', errs);
  assert.deepEqual(errs, []);
  checkPictureData({ ...CHARTS.blind, type: 'pie' }, 'p', errs);
  assert.deepEqual(errs, ['p: chart type must be one of line, bars, columns, dots']);
  const lesson = { id: 'l', teach: ['The lead time falls.'], pictures: [{ id: 'm.x.blind', after: 0, alt: 'x' }] };
  const missing = [];
  checkPictureLabels(lesson, { 'm.x.blind': CHARTS.blind }, 'en', missing);
  assert.deepEqual(missing, ['en l: picture label "from here: median, not average" does not occur in the lesson text']);
  assert.doesNotThrow(() => checkPictureLabels(lesson, { 'm.x.blind': { kind: 'chart' } }, 'en', []), 'broken data is reported by checkPictureData');
});

test('the lesson draws a chart from nodes and the older kinds from the kit', async () => {
  const { installFakeDom } = await import('./fixtures/fakedom.js');
  installFakeDom();
  const { pictureFigure } = await import('../src/ui/lesson.js');
  const t = (k) => k;
  const chart = pictureFigure(t, CHARTS.fore, 'nl', 'Alt');
  assert.equal(chart.querySelector('svg').getAttribute('aria-label'), 'Alt');
  assert.ok(chart.querySelector('details'));
  assert.equal(pictureFigure(t, SAMPLES.table, 'nl', 'Alt').querySelector('details'), null);
});
```

In the test "every picture file in the course content is valid...", `pictureSvg` is only for the older kinds. Put `if (pic.kind !== 'chart')` before `for (const lang of ['nl', 'en']) assert.ok(pictureSvg(`.

- [ ] **Step 2: See them fail**

Run: `node --test tests/picture.test.js`
Expected: FAIL on the two new tests (`picture kind must be one of ...`; `pictureFigure is not a function`).

- [ ] **Step 3: Change `src/content/courses/validate.js`**

```diff
@@ -6,2 +6,3 @@ import { KINDS, kindOf, gapKey } from '../../core/questionkinds.js';
 import { KINDS as PICTURE_KINDS, pictureLabels } from '../../ui/picture.js';
+import { checkChart, chartWords } from '../../core/chart.js';
 import { flatLesson } from '../../core/micro.js';
@@ -898,3 +899,4 @@ const labelOk = (l) => (Array.isArray(l) ? l.length > 0 && l.every(isL) : isL(l)
 export function checkPictureData(pic, at, errs) {
-  if (!pic || !PICTURE_KINDS.includes(pic.kind)) { errs.push(`${at}: picture kind must be one of ${PICTURE_KINDS.join(', ')}`); return; }
+  if (pic && pic.kind === 'chart') { checkChart(pic, at, errs); return; }
+  if (!pic || !PICTURE_KINDS.includes(pic.kind)) { errs.push(`${at}: picture kind must be one of ${[...PICTURE_KINDS, 'chart'].join(', ')}`); return; }
   const bad = [];
@@ -955,3 +957,4 @@ export function checkPictureLabels(lesson, pictures, lang, errs) {
     if (!pic) continue;
-    for (const label of pictureLabels(pic, lang)) if (!text.includes(label.toLowerCase())) errs.push(`${lang} ${lesson.id}: picture label "${label}" does not occur in the lesson text`);
+    if (pic.kind === 'chart') { const bad = []; checkChart(pic, p.id, bad); if (bad.length) continue; } // reported by checkPictureData
+    for (const label of pic.kind === 'chart' ? chartWords(pic, lang) : pictureLabels(pic, lang)) if (!text.includes(label.toLowerCase())) errs.push(`${lang} ${lesson.id}: picture label "${label}" does not occur in the lesson text`);
   }
```

- [ ] **Step 4: Change `src/ui/lesson.js`**

```diff
@@ -12,2 +12,3 @@ import { metaOf, placeOf, loadOpeners, loadPictures } from '../content/courses/i
 import { pictureSvg } from './picture.js';
+import { chartFigure } from './chart.js';
 import { openerCard } from './opener.js';
@@ -170,2 +171,6 @@ export const OPENER_WAIT = 2500;
 
+// One lesson picture: a chart is built from nodes, the six older kinds are the kit's own svg text.
+export const pictureFigure = (t, pic, lang, alt) => (pic.kind === 'chart' ? chartFigure(t, pic, lang, alt)
+  : h('figure', { class: 'picture', trustedSvg: pictureSvg(pic, lang, alt) }));
+
 export function renderLesson(app, params, root) {
@@ -210,3 +215,3 @@ export function renderLesson(app, params, root) {
     // The pictures that sit after a teach block (or 'example'): figure with the drawing, alt text on the svg.
-    const picturesOf = (after) => picturesAfter(lesson, after).filter((p) => pictures[p.id]).map((p) => h('figure', { class: 'picture', trustedSvg: pictureSvg(pictures[p.id], app.lang, p.alt) }));
+    const picturesOf = (after) => picturesAfter(lesson, after).filter((p) => pictures[p.id]).map((p) => pictureFigure(t, pictures[p.id], app.lang, p.alt));
     const filmLink = (level) => (filmAtEnd(lesson) ? h('div', { class: 'film-end' }, filmButton(app, lesson.film, level, { video: true, labelKey: 'filmAlso' })) : null);
```

- [ ] **Step 5: See everything pass**

Run: `npm test`
Expected: 0 failed.
Run: `node src/content/courses/validate.js`
Expected: last line `validate: all content checks passed`.

- [ ] **Step 6: Commit**

```bash
git add src/content/courses/validate.js src/ui/lesson.js tests/picture.test.js
git commit -m "Charts: lessons can show them and the validator checks them" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 4: The browser check

**Files:**
- Create: `e2e/chart.mjs`
- Modify: `.github/workflows/pages.yml`
- Test: `tests/workflow.test.js`

**Interfaces:**
- Consumes: `startServer()` from `e2e/serve.mjs`; `chartFigure`; `CHARTS`.
- Produces: `node e2e/chart.mjs [outdir]`, exit code 1 on a problem, screenshots in `e2e/out-chart/` (ignored by git).

- [ ] **Step 1: Write the failing test.** In `tests/workflow.test.js`, add `'node e2e/chart.mjs'` to the end of `GATE`.

Run: `node --test tests/workflow.test.js`
Expected: FAIL: the step is not in `pages.yml`.

- [ ] **Step 2: Write `e2e/chart.mjs`**

```js
// Real browser check of the charts: every sample in tests/fixtures/charts.js at 390 and 320 px, light and dark, nl and en.
// Text is 12 px or more, stays inside the drawing and off other text, and nothing scrolls sideways.
// Run from the worktree root: node e2e/chart.mjs [outdir]
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { startServer } from './serve.mjs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const out = process.argv[2] || 'e2e/out-chart';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await playwright.chromium.launch();
const all = [];

// Runs in the page: draws the samples in cards and measures them.
async function measure(lang) {
  const { chartFigure } = await import('/src/ui/chart.js');
  const { CHARTS } = await import('/tests/fixtures/charts.js');
  const { translator } = await import('/src/i18n.js');
  const main = document.createElement('main');
  main.className = 'screen';
  document.body.replaceChildren(main);
  for (const [name, pic] of Object.entries(CHARTS)) {
    const card = document.createElement('section');
    card.className = 'card';
    card.id = `chart-${name}`;
    card.append(chartFigure(translator(lang), pic, lang, name));
    main.append(card);
  }
  await document.fonts.ready;
  const bad = [];
  for (const card of main.children) {
    const svg = card.querySelector('svg');
    const box = svg.getBoundingClientRect();
    const scale = box.width / svg.viewBox.baseVal.width;
    const texts = [...svg.querySelectorAll('text')].map((e) => ({ s: e.textContent, r: e.getBoundingClientRect(), px: parseFloat(getComputedStyle(e).fontSize) * scale }));
    for (const x of texts) {
      if (x.px < 12) bad.push(`${card.id}: "${x.s}" is ${x.px.toFixed(1)} px`);
      if (x.r.left < box.left - 1 || x.r.right > box.right + 1 || x.r.bottom > box.bottom + 2 * scale) bad.push(`${card.id}: "${x.s}" runs out of the drawing`);
    }
    texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => {
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 1 && h > 5 * scale) bad.push(`${card.id}: "${a.s}" and "${b.s}" overlap`);
    }));
  }
  if (document.documentElement.scrollWidth > window.innerWidth) bad.push('the page scrolls sideways');
  return bad;
}

for (const width of [390, 320]) for (const scheme of ['light', 'dark']) for (const lang of ['nl', 'en']) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: scheme, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  await page.goto(server.base);
  await page.waitForLoadState('networkidle');
  problems.push(...await page.evaluate(measure, lang));
  const tag = `${width} ${scheme} ${lang}`;
  await page.screenshot({ path: `${out}/${width}-${scheme}-${lang}.png`, fullPage: true });
  console.log(problems.length ? 'FAIL' : 'ok  ', tag);
  all.push(...problems.map((p) => `${tag}: ${p}`));
  await ctx.close();
}
await browser.close();
server.stop();
if (all.length) { console.log(`\n${all.join('\n')}`); process.exit(1); }
console.log('ok   every chart is readable at 390 and 320 px, light and dark, nl and en');
```

- [ ] **Step 3: Add the step to `.github/workflows/pages.yml`**, after `- run: node e2e/framed.mjs` (or after the csp step, if the security plan put one there): `      - run: node e2e/chart.mjs`

- [ ] **Step 4: See it pass**

Run: `node --test tests/workflow.test.js`
Expected: PASS.
Run: `node e2e/chart.mjs`
Expected: eight lines `ok`, then `ok   every chart is readable at 390 and 320 px, light and dark, nl and en`.

- [ ] **Step 5: Look at `e2e/out-chart/320-light-nl.png` and `e2e/out-chart/390-dark-en.png`.** Report anything that looks wrong; do not change the layout numbers without asking.

- [ ] **Step 6: Commit**

```bash
git add e2e/chart.mjs .github/workflows/pages.yml tests/workflow.test.js
git commit -m "Charts: a browser check at 390 and 320 px" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 5: The draft picture `perf.kpis.twolines`

The draft lesson `perf.kpis.predict` refers to this picture (`lead.nl.js` and `lead.en.js`, line 421) and no file has it. The module is not in the app yet, so this is a draft too.

**Files:**
- Create: `docs/superpowers/content/drafts/perf.kpis/pictures.lead.js`
- Test: `tests/chartdraft.test.js`

**Interfaces:**
- Consumes: `checkPictureData` (Task 3), `chartWords` (Task 1).
- Produces: a default export with the key `perf.kpis.twolines`.

- [ ] **Step 1: Write the failing test**, `tests/chartdraft.test.js`:

```js
// The draft picture perf.kpis.twolines. This file goes when the picture moves into src/content/courses/pictures/perf.kpis.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import pictures from '../docs/superpowers/content/drafts/perf.kpis/pictures.lead.js';
import { checkPictureData } from '../src/content/courses/validate.js';
import { chartWords } from '../src/core/chart.js';

test('perf.kpis.twolines is a valid chart, and the result follows the leading number by three weeks', () => {
  const pic = pictures['perf.kpis.twolines'];
  const errs = [];
  checkPictureData(pic, 'twolines', errs);
  assert.deepEqual(errs, []);
  assert.deepEqual(chartWords(pic, 'nl'), ['voorlopend cijfer', 'resultaat']);
  const [lead, result] = pic.panels.map((p) => p.series[0].values);
  assert.equal(result.findIndex((v) => v >= 85) - lead.findIndex((v) => v >= 70), 3);
});
```

Run: `node --test tests/chartdraft.test.js`
Expected: FAIL, `ERR_MODULE_NOT_FOUND`.

- [ ] **Step 2: Write `docs/superpowers/content/drafts/perf.kpis/pictures.lead.js`**

```js
// Draft picture of perf.kpis.predict (lead.nl.js, lead.en.js). It moves to src/content/courses/pictures/perf.kpis.js with the module.
const L = (en, nl) => ({ en, nl });
const percent = L('%', '%');

export default {
  'perf.kpis.twolines': {
    kind: 'chart', type: 'line', title: L('Two numbers of the same crew, 13 weeks', 'Twee cijfers van dezelfde ploeg, 13 weken'),
    x: { from: 1, title: L('Week', 'Week') },
    panels: [
      { title: L('First', 'Eerst'), axis: { min: 60, max: 90, step: 10, unit: percent }, series: [{ look: 'solid', label: L('leading number', 'voorlopend cijfer'), values: [66, 65, 67, 66, 71, 76, 80, 82, 81, 83, 82, 84, 83] }] },
      { title: L('A few weeks later', 'Een paar weken later'), axis: { min: 80, max: 95, step: 5, unit: percent }, series: [{ look: 'solid', label: L('result', 'resultaat'), values: [82, 83, 82, 82, 83, 82, 83, 85, 88, 91, 92, 92, 93] }] },
    ],
  },
};
```

- [ ] **Step 3: See it pass**

Run: `node --test tests/chartdraft.test.js`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add docs/superpowers/content/drafts/perf.kpis/pictures.lead.js tests/chartdraft.test.js
git commit -m "Draft picture for perf.kpis.predict: two weekly lines" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 6: Push stage 1

- [ ] **Step 1:** An `opus` review of the diff of Tasks 1 to 5 against the spec, sections 3 to 5. Fix what it finds.
- [ ] **Step 2:** In `sw.js`, raise the number in `CACHE` by one. Commit.
- [ ] **Step 3:** Run: `npm test && node src/content/courses/validate.js && bash scripts/shellcheck.sh && node e2e/chart.mjs`
Expected: 0 failed; `all content checks passed`; no error from the shell check; the chart check ends in `ok`.
- [ ] **Step 4:** Push the branch.

---

# Stage 2: charts in questions

### Task 7: Chart questions, the checks

**Files:**
- Modify: `src/core/chart.js`, `src/content/courses/validate.js`, `src/content/courses/validatebank.js`, `src/core/testgen.js`
- Test: `tests/chartquestion.test.js`

**Interfaces:**
- Consumes: Task 1; `kindOf(q)`; `containsAnswer(question, text)` from `src/core/hint.js`; `flatLesson(lesson)` from `src/core/micro.js`.
- Produces, in `src/core/chart.js`: `hasChart(q) -> boolean`; `lettered(q) -> boolean`; `withCharts(questions, pictures) -> questions` (adds `chartPic`, leaves out a question whose chart is missing); `checkChartQuestion(q, pictures, lang, at, errs)`; `chartValues(pic) -> string[]`. In `validate.js`: `checkLessonCharts(lesson, pictures, lang, errs)`. In `validatebank.js`: a last, optional parameter `pictures = null` on `checkBank` and `checkModuleBank`.

- [ ] **Step 1: Write the failing test**, `tests/chartquestion.test.js`:

```js
// Charts in questions: the checks (validate.js, validatebank.js) and the helpers in src/core/chart.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARTS } from './fixtures/charts.js';
import { meta, lessons, bankEn, bankNl, blueprint } from './fixtures/bank/tiny.js';
import { checkQuestion, checkKindParity, checkLessonCharts } from '../src/content/courses/validate.js';
import { checkBank } from '../src/content/courses/validatebank.js';
import { checkChartQuestion, lettered, withCharts } from '../src/core/chart.js';
import { questionHint } from '../src/core/hint.js';
import { assembleSet, readSets } from '../src/core/testgen.js';

const pictures = { 'm.x.cut': CHARTS.mislead, 'm.x.choose': CHARTS.choose, 'm.x.line': CHARTS.fore, 'm.x.table': { kind: 'table' } };
const choose = { q: 'Which chart?', why: 'w', options: ['A', 'B', 'C', 'D'], answer: 'A', chart: 'm.x.choose' };
const repair = { q: 'What first?', why: 'w', options: ['Start the bars at zero', 'Add a warning', 'Use one colour', 'Show one team'], answer: 'Start the bars at zero', chart: 'm.x.cut' };
const errs = (q, pics = pictures) => { const out = []; checkChartQuestion(q, pics, 'en', 'q', out); return out; };

test('choose and repair questions pass; a question without a chart is not looked at', () => {
  for (const q of [choose, repair, { q: 'x' }]) assert.deepEqual(errs(q), []);
});

test('a chart that is missing, or is another kind of picture, is an error', () => {
  for (const id of ['m.x.none', 'm.x.table', null, { kind: 'chart' }]) assert.equal(errs({ ...repair, chart: id }).length, 1, String(id));
  assert.equal(errs(repair, null).length, 1);
});

test('letters and panels must match both ways', () => {
  assert.deepEqual(errs({ ...choose, chart: 'm.x.line' }), ['A', 'B', 'C', 'D'].map((o) => `q: option ${o} has no panel titled ${o}`));
  assert.deepEqual(errs({ ...choose, options: ['A', 'B', 'C'] }), ['q: panel D is not an option']);
});

test('a title or a mark that holds the answer is an error', () => {
  assert.deepEqual(errs({ ...repair, options: ['Axis from 70', 'b', 'c', 'd'], answer: 'Axis from 70' }), ['q: "Axis from 70" in the chart gives the answer away']);
});

test('typed kinds have no chart', () => {
  assert.deepEqual(errs({ kind: 'gap', q: 'x', text: 'a ___', accept: ['b'], chart: 'm.x.cut' }), ['q: a gap question may not have a chart']);
});

test('three options only with a chart', () => {
  const of = (q) => { const out = []; checkQuestion(q, 'q', out); return out; };
  const three = { ...choose, options: ['A', 'B', 'Both'] };
  assert.deepEqual(of(three), []);
  const { chart, ...plain } = three;
  assert.deepEqual(of(plain), ['q: needs 4 options']);
});

test('en and nl have the same chart and the same number of options', () => {
  const out = [];
  checkKindParity(choose, { ...choose, chart: 'm.x.cut', options: ['A', 'B', 'C'] }, 'q', out);
  assert.deepEqual(out, ['q: chart differs between en and nl', 'q: option counts differ between en and nl']);
});

test('pre and recall questions have no chart', () => {
  const out = [];
  checkLessonCharts({ id: 'l', pre: [repair], recall: [repair], practice: [repair] }, pictures, 'en', out);
  assert.deepEqual(out, ['en l pre 0: only a practice question may have a chart', 'en l recall 0: only a practice question may have a chart']);
});

test('a bank chart may not have the values of a lesson chart', () => {
  const [en, nl, ls] = [bankEn, bankNl, lessons].map((x) => structuredClone(x));
  for (const b of [en, nl]) b.items.find((x) => x.id === 'b1').chart = 'm.x.cut';
  assert.deepEqual(checkBank(en, nl, blueprint, meta, ls, pictures).errors, []);
  assert.ok(checkBank(en, nl, blueprint, meta, ls).errors.some((e) => e.includes('is not a chart in the module')));
  ls.en[0].pictures = [{ id: 'm.x.cut', after: 0, alt: 'x' }];
  assert.deepEqual(checkBank(en, nl, blueprint, meta, ls, pictures).errors, ['en bank b1: chart m.x.cut has the values of m.x.cut, which the lesson shows; change the numbers']);
});

test('withCharts puts the chart on the question and leaves out one that cannot be shown', () => {
  const plain = { id: 'p', q: 'x' };
  const got = withCharts([plain, { ...choose, id: 'c' }, { ...choose, id: 'gone', chart: 'm.x.none' }], pictures);
  assert.deepEqual(got.map((q) => q.id), ['p', 'c']);
  assert.equal(got[1].chartPic, CHARTS.choose);
  assert.deepEqual(withCharts([plain, choose], {}), [plain]);
});

test('letter options keep their order', () => {
  assert.equal(lettered(choose), true);
  assert.equal(lettered(repair), false);
  assert.equal(lettered({ options: ['A', 'B'] }), false, 'without a chart nothing changes');
});

test('the hint on a letter question strikes a wrong letter', () => {
  const hint = questionHint({ ...choose, id: 'm.x#b1' });
  assert.ok(['B', 'C', 'D'].includes(hint.strike));
});

test('an extra test never has a chart: not from the bank, not from storage', () => {
  const bank = structuredClone(bankEn);
  const topicId = bank.items[0].topic;
  for (const b of bank.items) b.chart = 'm.x.cut';
  assert.equal(assembleSet({ kept: [], meta, topicId, bank }).items.length, 0);
  const item = { id: 'a#g1', q: 'q', why: 'w', options: ['a', 'b', 'c', 'd'], answer: 'a' };
  const store = (extra) => ({ getItem: () => JSON.stringify({ k: [{ id: 's', ts: 1, items: [{ ...item, ...extra }] }] }) });
  assert.equal(readSets(store({}), 'k').length, 1);
  assert.equal(readSets(store({ chart: 'm.x.cut' }), 'k').length, 0);
  assert.equal(readSets(store({ chartPic: { kind: 'chart' } }), 'k').length, 0);
});
```

- [ ] **Step 2: See it fail**

Run: `node --test tests/chartquestion.test.js`
Expected: FAIL: `checkLessonCharts` is not exported.

- [ ] **Step 3: Extend `src/core/chart.js`.** Under the first import add:

```js
import { kindOf } from './questionkinds.js';
import { containsAnswer } from './hint.js';
```

At the end of the file add:

```js
// ---- Charts in questions: a question names its chart by id, `chart: '<moduleId>.<name>'` ----
export const hasChart = (q) => !!q && 'chart' in q;
const LETTER = /^[A-D]$/;
// Options that are the letters of panels keep their order in the repeat series.
export const lettered = (q) => hasChart(q) && Array.isArray(q.options) && q.options.some((o) => LETTER.test(o));
// Puts the chart itself on the question as chartPic. A question whose chart is not there is left out: it cannot be answered.
export const withCharts = (questions, pictures) => questions
  .filter((q) => !hasChart(q) || ((pictures || {})[q.chart] || {}).kind === 'chart')
  .map((q) => (hasChart(q) ? { ...q, chartPic: pictures[q.chart] } : q));

export function checkChartQuestion(q, pictures, lang, at, errs) {
  if (!hasChart(q)) return;
  const pic = pictures && typeof q.chart === 'string' ? pictures[q.chart] : null;
  if (!pic || pic.kind !== 'chart') { errs.push(`${at}: chart ${JSON.stringify(q.chart)} is not a chart in the module's picture file`); return; }
  const kind = kindOf(q);
  if (kind === 'num' || kind === 'gap') errs.push(`${at}: a ${kind} question may not have a chart`);
  const bad = [];
  checkChart(pic, q.chart, bad);
  if (bad.length) return; // reported with the picture file
  const letters = (q.options || []).filter((o) => LETTER.test(o));
  const names = pic.panels ? pic.panels.map((p) => p.title[lang]) : [];
  for (const o of letters) if (!names.includes(o)) errs.push(`${at}: option ${o} has no panel titled ${o}`);
  if (letters.length) for (const n of names.filter((x) => LETTER.test(x))) if (!letters.includes(n)) errs.push(`${at}: panel ${n} is not an option`);
  if (letters.length) return;
  const said = [pic.title[lang], ...(pic.panels || []).map((p) => p.title[lang]), ...panelsOf(pic).flatMap((p) => (p.marks || []).map((m) => m.label[lang]))];
  for (const s of said) if (containsAnswer(q, s)) errs.push(`${at}: "${s}" in the chart gives the answer away`);
}
// The value rows of a chart, to see whether a test chart reuses those of a lesson.
export const chartValues = (pic) => panelsOf(pic).flatMap((p) => p.series.map((s) => JSON.stringify(s.values)));
```

- [ ] **Step 4: Change `src/content/courses/validate.js`**

```diff
@@ -6,3 +6,3 @@ import { KINDS, kindOf, gapKey } from '../../core/questionkinds.js';
 import { KINDS as PICTURE_KINDS, pictureLabels } from '../../ui/picture.js';
-import { checkChart, chartWords } from '../../core/chart.js';
+import { checkChart, chartWords, checkChartQuestion, hasChart } from '../../core/chart.js';
 import { flatLesson } from '../../core/micro.js';
@@ -41,4 +41,5 @@ export function checkQuestion(qn, where, errs, lang = null) {
   } else if (kind === 'mc' || kind === 'best') {
-    if (!Array.isArray(qn.options) || qn.options.length !== 4 || !qn.options.every(str)) errs.push(`${where}: needs 4 options`);
-    else if (new Set(qn.options).size !== 4) errs.push(`${where}: options must be distinct`);
+    const counts = hasChart(qn) ? [3, 4] : [4]; // two charts and "both" make three options
+    if (!Array.isArray(qn.options) || !counts.includes(qn.options.length) || !qn.options.every(str)) errs.push(`${where}: needs ${counts.join(' or ')} options`);
+    else if (new Set(qn.options).size !== qn.options.length) errs.push(`${where}: options must be distinct`);
     if (!Array.isArray(qn.options) || !qn.options.includes(qn.answer)) errs.push(`${where}: answer not in options`);
@@ -705,2 +706,4 @@ export function checkKindParity(qa, qb, where, errs) {
   if (kindOf(qa) !== kindOf(qb)) { errs.push(`${where}: kind differs between en and nl (${kindOf(qa)} / ${kindOf(qb)})`); return; }
+  if (qa.chart !== qb.chart) errs.push(`${where}: chart differs between en and nl`);
+  if ((qa.kind === undefined || kindOf(qa) === 'mc' || kindOf(qa) === 'best') && (qa.options || []).length !== (qb.options || []).length) errs.push(`${where}: option counts differ between en and nl`);
   const kind = kindOf(qa);
@@ -962,2 +965,8 @@ export function checkPictureLabels(lesson, pictures, lang, errs) {
 
+// Only practice questions carry a chart: pre and recall questions come back in the card decks, which show no pictures.
+export function checkLessonCharts(l, pictures, lang, errs) {
+  for (const sec of ['pre', 'recall']) (l[sec] || []).forEach((q, i) => { if (hasChart(q)) errs.push(`${lang} ${l.id} ${sec} ${i}: only a practice question may have a chart`); });
+  (l.practice || []).forEach((q, i) => checkChartQuestion(q, pictures, lang, `${lang} ${l.id} practice ${i}`, errs));
+}
+
 // All the picture checks of one module in both languages (validateModule and runAll call this).
@@ -971,2 +980,3 @@ export function checkModulePictures(en, nl, pictures, moduleId) {
   checkPicturesParity(files.en, files.nl, errs);
+  for (const lang of ['en', 'nl']) for (const l of files[lang]) if (l) checkLessonCharts(l, pictures, lang, errs);
   for (const [id, pic] of Object.entries(pictures || {})) checkPictureData(pic, `picture ${id}`, errs);
```

- [ ] **Step 5: Change `src/content/courses/validatebank.js`**

```diff
@@ -17,2 +17,4 @@ import { KINDS, kindOf, answerText } from '../../core/questionkinds.js';
 import { nearDuplicate, stemOf } from '../../core/testgen.js';
+import { chartValues, checkChart, checkChartQuestion, hasChart } from '../../core/chart.js';
+import { flatLesson } from '../../core/micro.js';
 import { checkQuestion, checkKindParity, checkSelectAllSpread, calcItems } from './validate.js';
@@ -134,2 +136,19 @@ export function calcProblems(moduleId, bank, pending = []) {
 // One bank, one language. lessons: the module's lessons in that language.
+// A chart in a test is a chart of the module, and never one with the values of a lesson's chart.
+function checkBankCharts(items, pictures, lessons, lang, errs) {
+  const valid = (id) => { const pic = (pictures || {})[id]; if (!pic || pic.kind !== 'chart') return null; const bad = []; checkChart(pic, id, bad); return bad.length ? null : pic; };
+  const taught = new Map();
+  for (const l of (lessons || []).map(flatLesson)) for (const id of [...(l.pictures || []).map((p) => p.id), ...(l.practice || []).filter(hasChart).map((q) => q.chart)]) {
+    const pic = valid(id);
+    if (pic) for (const v of chartValues(pic)) taught.set(v, id);
+  }
+  for (const it of (items || []).filter(hasChart)) {
+    const at = `${lang} bank ${it.id}`;
+    checkChartQuestion(it, pictures, lang, at, errs);
+    const pic = valid(it.chart);
+    const same = pic && chartValues(pic).find((v) => taught.has(v));
+    if (same) errs.push(`${at}: chart ${it.chart} has the values of ${taught.get(same)}, which the lesson shows; change the numbers`);
+  }
+}
+
 function checkItems(bank, meta, lessons, lang, errs) {
@@ -244,3 +263,3 @@ export function checkBlueprint(bp, meta) {
 // lessons: { en: [lesson], nl: [lesson] } (the module's lessons).
-export function checkBank(bankEn, bankNl, blueprint, meta, lessons) {
+export function checkBank(bankEn, bankNl, blueprint, meta, lessons, pictures = null) {
   const errors = [];
@@ -252,2 +271,4 @@ export function checkBank(bankEn, bankNl, blueprint, meta, lessons) {
   checkParity(en, nl, errors, retiredOf(bankEn), retiredOf(bankNl));
+  checkBankCharts(en, pictures, lessons.en, 'en', errors);
+  checkBankCharts(nl, pictures, lessons.nl, 'nl', errors);
   errors.push(...checkBlueprint(blueprint, meta));
@@ -261,3 +282,3 @@ export function checkBank(bankEn, bankNl, blueprint, meta, lessons) {
 // lessonsOf: async (lang) => the module's lessons in that language.
-export async function checkModuleBank(meta, load, lessonsOf) {
+export async function checkModuleBank(meta, load, lessonsOf, pictures = null) {
   const [en, nl, bp] = [await load('en'), await load('nl'), await load('blueprint')];
@@ -269,3 +290,3 @@ export async function checkModuleBank(meta, load, lessonsOf) {
   if (errors.length) return { errors, warnings: [], present: true };
-  const r = checkBank(en, nl, bp, meta, { en: await lessonsOf('en'), nl: await lessonsOf('nl') });
+  const r = checkBank(en, nl, bp, meta, { en: await lessonsOf('en'), nl: await lessonsOf('nl') }, pictures);
   return { ...r, present: true };
@@ -277,3 +298,3 @@ export async function bankProblems(meta) {
   const fs = await import('node:fs');
-  const { loadModule } = await import('./index.js');
+  const { loadModule, loadPictures } = await import('./index.js');
   const { BANKS } = await import('./banklist.js');
@@ -284,3 +305,4 @@ export async function bankProblems(meta) {
   };
-  const r = await checkModuleBank(meta, load, async (lang) => (await loadModule(meta.subject, meta.id, lang)).lessons);
+  const r = await checkModuleBank(meta, load, async (lang) => (await loadModule(meta.subject, meta.id, lang)).lessons,
+    fs.existsSync(new URL(`../pictures/${meta.id}.js`, dir)) ? await loadPictures(meta.id) : null);
   // The ratchet: a copy listed in bank-copies-pending.json is allowed until it is rewritten; the list only shrinks.
```

- [ ] **Step 6: Change `src/core/testgen.js`**, so that extra tests never have a chart

```diff
@@ -15,2 +15,3 @@ import { callClaude, withFallbacks, lastJson } from './claude.js';
 import { grade, kindOf, shuffled } from './questionkinds.js';
+import { hasChart } from './chart.js';
 import { checkBankItem, normText } from '../content/courses/validatebank.js';
@@ -75,3 +76,3 @@ const GEN_SCHEMA = { type: 'object', additionalProperties: false, required: ['it
 function exemplarsOf(bank, topicId) {
-  const mine = ((bank && bank.items) || []).filter((b) => b && b.topic === topicId);
+  const mine = ((bank && bank.items) || []).filter((b) => b && b.topic === topicId && !hasChart(b)); // the model sees no chart
   const byLevel = [...mine].sort((a, b) => b.level - a.level);
@@ -339,3 +340,3 @@ export function assembleSet({ kept, meta, topicId, bank, size = EXTRA_SIZE, min
   const stems = ai.map(stemOf);
-  const pool = shuffled(((bank && bank.items) || []).filter((b) => b && b.topic === topicId && !stems.some((s) => nearDuplicate(s, stemOf(b)))), seed);
+  const pool = shuffled(((bank && bank.items) || []).filter((b) => b && b.topic === topicId && !hasChart(b) && !stems.some((s) => nearDuplicate(s, stemOf(b)))), seed);
   const out = [...ai];
@@ -403,3 +404,3 @@ function writeJson(storage, key, value) {
 function validCachedItem(q) {
-  if (!isObj(q) || typeof q.id !== 'string') return false;
+  if (!isObj(q) || typeof q.id !== 'string' || hasChart(q) || 'chartPic' in q) return false; // an extra test has no charts
   const errs = [];
```

- [ ] **Step 7: See everything pass**

Run: `npm test`
Expected: 0 failed.
Run: `node src/content/courses/validate.js`
Expected: last line `validate: all content checks passed`.

- [ ] **Step 8: Commit**

```bash
git add src/core/chart.js src/content/courses/validate.js src/content/courses/validatebank.js src/core/testgen.js tests/chartquestion.test.js
git commit -m "Charts in questions: the field and its checks" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 8: Chart questions, the screens

**Files:**
- Modify: `src/ui/chart.js`, `src/ui/quiz.js`, `src/ui/flashquiz.js`, `src/ui/lesson.js`, `src/ui/practicetest.js`, `src/i18n.js`
- Test: `tests/chartquiz.test.js`, `tests/practicetest.test.js`

**Interfaces:**
- Consumes: `hasChart`, `lettered`, `withCharts` (Task 7); `chartSvg` (Task 2); `loadPictures(moduleId, attempt = 0)` from `src/content/courses/index.js`.
- Produces: `questionChart(t, q, lang) -> HTMLElement | null` and `chartAgain(t, q, lang) -> HTMLElement | null` in `src/ui/chart.js`. A test may pass `app.loadPictures` in place of the real loader.

- [ ] **Step 1: Write the failing tests.** Create `tests/chartquiz.test.js`:

```js
// Charts on the question screens: src/ui/quiz.js, src/ui/flashquiz.js, src/ui/practicetest.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { CHARTS } from './fixtures/charts.js';

installFakeDom();
const { renderQuiz } = await import('../src/ui/quiz.js');
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const t = translator('nl');
const app = () => ({ t, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setState(s) { this.state = s; } });
const base = { q: 'Vraag', why: 'w', chart: 'm.x.choose', chartPic: CHARTS.choose };
const KINDS = {
  mc: { ...base, id: 'm.x#b1', options: ['A', 'B', 'C', 'D'], answer: 'A' },
  best: { ...base, id: 'm.x#b2', kind: 'best', options: ['A', 'B', 'C', 'D'], answer: 'A', close: 'B' },
  all: { ...base, id: 'm.x#b3', kind: 'all', options: ['een', 'twee', 'drie', 'vier'], answers: ['een', 'drie'] },
  order: { ...base, id: 'm.x#b4', kind: 'order', items: ['een', 'twee', 'drie'] },
  match: { ...base, id: 'm.x#b5', kind: 'match', pairs: [['a', 'b'], ['c', 'd'], ['e', 'f']] },
};

for (const [kind, q] of Object.entries(KINDS)) test(`${kind}: the chart is on the question in the quiz and on the card`, () => {
  for (const draw of [renderQuiz, renderFlashQuiz]) {
    const box = document.createElement('div');
    draw(app(), { questions: [q], onDone() {} }, box);
    const svg = box.querySelector('.quiz-card svg');
    assert.equal(svg.getAttribute('aria-label'), t('chartInQuestion'));
    assert.equal(box.querySelectorAll('.quiz-card .sr p').length, 5, 'title and four panels as text');
    assert.equal(box.querySelector('.chart-numbers'), null, 'no fold before the answer');
  }
});

test('a question without a chart is drawn as before', () => {
  const { chart, chartPic, ...plain } = KINDS.mc;
  const box = document.createElement('div');
  renderQuiz(app(), { questions: [plain], onDone() {} }, box);
  assert.equal(box.querySelector('svg.chart-svg'), null);
});

test('the review shows the chart again in a fold', () => {
  const box = document.createElement('div');
  renderQuiz(app(), { questions: [KINDS.mc], onePass: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click();
  assert.equal(box.querySelector('.quiz-review summary').textContent, t('chartAgain'));
  assert.ok(box.querySelector('.quiz-review svg.chart-svg'));
});

test('in the repeat series the letters stay in order', () => {
  const box = document.createElement('div');
  renderFlashQuiz(app(), { questions: [KINDS.mc], series: true, onDone() {} }, box);
  assert.deepEqual([...box.querySelectorAll('.opt')].map((b) => b.textContent), ['A', 'B', 'C', 'D']);
});

test('the lesson puts the chart on every list of questions it asks', () => {
  const src = readFileSync(new URL('../src/ui/lesson.js', import.meta.url), 'utf8').split('export function renderLesson')[1];
  assert.equal((src.match(/partQuizFor\(/g) || []).length, 2);
  assert.equal((src.match(/charted\(partQuizFor\(/g) || []).length, 2);
  assert.equal((src.match(/charted\(lessonCards\(/g) || []).length, 1, 'the repeat series');
});
```

At the end of `tests/practicetest.test.js` add:

```js
test('the screen: charts load only for a bank that has them, and a failed load can be tried again', async () => {
  const bank = await loadBank('pm.plan', 'nl');
  const run = async (items, loadPictures) => {
    const loads = [];
    const { app } = fakeApp({ state: REALPASSED(REAL.lessons), openModule: () => Promise.resolve({ lessons: [] }), loadBank: async () => ({ items }), loadPictures: (id, attempt) => { loads.push([id, attempt]); return loadPictures(); } });
    const root = document.createElement('div');
    renderTest(app, { subject: 'pm', moduleId: 'pm.plan', testId: 'pm.plan/level/1', from: 'module' }, root);
    root.querySelector('.test-start').click(); await tick(); await tick(); await tick();
    return { root, loads };
  };
  const { CHARTS } = await import('./fixtures/charts.js');
  const withChart = bank.items.map((b) => (b.options ? { ...b, chart: 'pm.plan.x' } : b));
  const without = await run(bank.items, async () => ({}));
  assert.deepEqual(without.loads, [], 'no chart, no request');
  const good = await run(withChart, async () => ({ 'pm.plan.x': CHARTS.fore }));
  assert.deepEqual(good.loads, [['pm.plan', 0]]);
  assert.ok(good.root.querySelector('.quiz-card'));
  const bad = await run(withChart, async () => { throw new Error('offline'); });
  assert.match(bad.root.textContent, /verbinding/);
  bad.root.querySelector('.test-start').click(); await tick(); await tick(); await tick();
  assert.deepEqual(bad.loads.map(([, a]) => a), [0, 1]);
});
```

- [ ] **Step 2: See them fail**

Run: `node --test tests/chartquiz.test.js tests/practicetest.test.js`
Expected: FAIL: no svg on the question; no request for pictures.

- [ ] **Step 3: Extend `src/ui/chart.js`.** At the end add:

```js
// With a question: the drawing says only that the numbers follow, and they follow as text for a screen reader.
export const questionChart = (t, q, lang) => (q.chartPic ? h('figure', { class: 'picture chart' }, chartSvg(q.chartPic, lang, t('chartInQuestion')),
  h('div', { class: 'sr' }, ...chartText(t, q.chartPic, lang).map((s) => h('p', {}, s)))) : null);
// After the answer: the same chart in a fold.
export const chartAgain = (t, q, lang) => (q.chartPic ? h('details', { class: 'chart-numbers' }, h('summary', {}, t('chartAgain')), questionChart(t, q, lang)) : null);
```

- [ ] **Step 4: Add the strings** in `src/i18n.js`, on the `chartNumbers` lines of Task 2, right after `chartNumbers`:

English: `chartInQuestion: 'Chart for this question. The numbers follow as text.', chartAgain: 'See the chart again',`

Dutch: `chartInQuestion: 'Grafiek bij deze vraag. De cijfers volgen als tekst.', chartAgain: 'Bekijk de grafiek nog eens',`

- [ ] **Step 5: Change `src/ui/quiz.js`.** The numeric question stays as it is, because it may not have a chart.

```diff
@@ -10,2 +10,3 @@ import { kindOf, grade, answerText, valueText } from '../core/questionkinds.js';
 import { hasBody, kindBody } from './quizkinds.js';
+import { questionChart, chartAgain } from './chart.js';
 import { guide, guideSays, guideLine } from './guide.js';
@@ -157,2 +158,3 @@ export function renderQuiz(app, { questions, onDone, onBack = null, termsOf = ()
         h('p', { class: 'quiz-q' }, q.q),
+        questionChart(t, q, app.lang),
         h('p', { class: 'quiz-kind muted small' }, t(KIND_LABEL[kind])),
@@ -170,2 +172,3 @@ export function renderQuiz(app, { questions, onDone, onBack = null, termsOf = ()
       h('p', { class: 'quiz-q' }, q.q),
+      questionChart(t, q, app.lang),
       kind === 'best' ? h('p', { class: 'quiz-kind muted small' }, t('kindBest')) : null,
@@ -207,2 +210,3 @@ export function renderQuiz(app, { questions, onDone, onBack = null, termsOf = ()
         h('p', { class: 'quiz-q' }, h('span', { class: 'mark' }, ico(ok ? 'check' : 'x')), ' ', q.q),
+        chartAgain(t, q, app.lang),
         hinted ? h('p', { class: 'hint-mark small' }, t('hintUsed')) : null,
```

- [ ] **Step 6: Change `src/ui/flashquiz.js`**

```diff
@@ -12,2 +12,4 @@ import { answerNode, guessSteps, hintLines, KIND_LABEL } from './quiz.js';
 import { hasBody, kindBody } from './quizkinds.js';
+import { questionChart, chartAgain } from './chart.js';
+import { lettered } from '../core/chart.js';
 
@@ -66,3 +68,3 @@ export function renderFlashQuiz(app, {
       question: q.q,
-      answer: !revealed && 'guess' in q ? guessSteps(t, q, value) : answerNode(q),
+      answer: !revealed && 'guess' in q ? guessSteps(t, q, value) : [answerNode(q), chartAgain(t, q, app.lang)],
       why: q.why || '',
@@ -161,3 +163,3 @@ export function renderFlashQuiz(app, {
     } else if (hasBody(kind)) {
-      const bq = kind === 'all' && series ? { ...q, options: againOrder(q.options, q.options, q.id) } : q;
+      const bq = kind === 'all' && series && !lettered(q) ? { ...q, options: againOrder(q.options, q.options, q.id) } : q;
       const shuffle = series ? (items, seed) => againOrder(items, shuffled(items, seed), q.id) : undefined;
@@ -171,3 +173,3 @@ export function renderFlashQuiz(app, {
       const btns = new Map();
-      const list = series ? againOrder(q.options, q.options, q.id) : q.options;
+      const list = series && !lettered(q) ? againOrder(q.options, q.options, q.id) : q.options;
       main = [h('div', { class: 'quiz-opts' }, list.map((o) => {
@@ -215,2 +217,3 @@ export function renderFlashQuiz(app, {
       h('p', { class: 'quiz-q' }, q.q),
+      questionChart(t, q, app.lang),
       KIND_LABEL[kind] ? h('p', { class: 'quiz-kind muted small' }, t(KIND_LABEL[kind])) : null,
```

- [ ] **Step 7: Change `src/ui/lesson.js`**

```diff
@@ -13,2 +13,3 @@ import { pictureSvg } from './picture.js';
 import { chartFigure } from './chart.js';
+import { hasChart, withCharts } from '../core/chart.js';
 import { openerCard } from './opener.js';
@@ -208,3 +209,3 @@ export function renderLesson(app, params, root) {
     // v18 G1: the pictures load only for a lesson that lists them; without them the reading stands alone
-    const pics = lesson.pictures && lesson.pictures.length ? loadPictures(moduleId).catch(() => ({})) : Promise.resolve({});
+    const pics = (lesson.pictures && lesson.pictures.length) || (lesson.practice || []).some(hasChart) ? loadPictures(moduleId).catch(() => ({})) : Promise.resolve({});
     return pics.then((pictures) => { if (seq === app.navSeq) run(lesson, meta, glossary([{ ...mod, id: moduleId }]), mod, pictures); });
@@ -216,2 +217,3 @@ export function renderLesson(app, params, root) {
     const picturesOf = (after) => picturesAfter(lesson, after).filter((p) => pictures[p.id]).map((p) => pictureFigure(t, pictures[p.id], app.lang, p.alt));
+    const charted = (questions) => withCharts(questions, pictures); // a question whose chart did not load is not asked
     const filmLink = (level) => (filmAtEnd(lesson) ? h('div', { class: 'film-end' }, filmButton(app, lesson.film, level, { video: true, labelKey: 'filmAlso' })) : null);
@@ -421,3 +423,3 @@ export function renderLesson(app, params, root) {
         renderQuiz(app, {
-          questions: partQuizFor(lesson, pi, mod, guesses),
+          questions: charted(partQuizFor(lesson, pi, mod, guesses)),
           termsOf: () => terms,
@@ -529,3 +531,3 @@ export function renderLesson(app, params, root) {
       const ai = cards.findIndex((c) => c.kind === 'again');
-      const pool = () => lessonCards(lesson, { earlier: earlierOf(lesson, mod) }); // no guesses: the guess-back question is a plain card
+      const pool = () => charted(lessonCards(lesson, { earlier: earlierOf(lesson, mod) })); // no guesses: the guess-back question is a plain card
       // The repeat series: what is pending in the record plus what was missed on a replay, in pool order, each once.
@@ -747,3 +749,3 @@ export function renderLesson(app, params, root) {
           el.classList.add('quiz-pane');
-          const questions = partQuizFor(lesson, c.part, mod, guesses);
+          const questions = charted(partQuizFor(lesson, c.part, mod, guesses));
           const first = !fromAgain && !passedAtOpen && !doneAtOpen.has(partIds[c.part]);
```

- [ ] **Step 8: Change `src/ui/practicetest.js`**

```diff
@@ -10,3 +10,4 @@ import { celebration } from './flairui.js';
 import { progressBar } from './home.js';
-import { MODULES, topicsOf, loadBank, loadBlueprint, hasBank } from '../content/courses/index.js';
+import { hasChart, withCharts } from '../core/chart.js';
+import { MODULES, topicsOf, loadBank, loadPictures, loadBlueprint, hasBank } from '../content/courses/index.js';
 import {
@@ -154,4 +155,6 @@ export function renderTest(app, params, root) {
     (app.loadBank || loadBank)(moduleId, app.lang, bankFails),
-  ]).then(([mod, bank]) => {
-    drawn = composeTest(spec, testPool(meta, mod.lessons, bank), { attempt: rec ? rec.attempts : 0, lastIds: rec ? rec.items : [] });
+  ]).then(async ([mod, bank]) => {
+    const pool = testPool(meta, mod.lessons, bank);
+    const pictures = pool.some(hasChart) ? await (app.loadPictures || loadPictures)(moduleId, bankFails) : {};
+    drawn = composeTest(spec, withCharts(pool, pictures), { attempt: rec ? rec.attempts : 0, lastIds: rec ? rec.items : [] });
     intro.textContent = introText(drawn.length);
```

- [ ] **Step 9: See everything pass**

Run: `npm test`
Expected: 0 failed.

- [ ] **Step 10: Commit**

```bash
git add src/ui/chart.js src/ui/quiz.js src/ui/flashquiz.js src/ui/lesson.js src/ui/practicetest.js src/i18n.js tests/chartquiz.test.js tests/practicetest.test.js
git commit -m "Charts in questions: quiz, cards, lesson and practice test" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

### Task 9: Browser check of a question, and push stage 2

**Files:**
- Modify: `e2e/chart.mjs`, `sw.js` (`CACHE`)

- [ ] **Step 1: Add one "choose" question to `e2e/chart.mjs`**

```diff
@@ -32,2 +32,11 @@ async function measure(lang) {
   }
+  // One "choose" question on the real question screen.
+  const { renderQuiz } = await import('/src/ui/quiz.js');
+  const { withCharts } = await import('/src/core/chart.js');
+  const { defaultState } = await import('/src/core/storage.js');
+  const quiz = document.createElement('div');
+  const app = { t: translator(lang), lang, state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setState() {} };
+  renderQuiz(app, { questions: withCharts([{ id: 'm.x#b1', q: 'Q?', why: 'w', options: ['A', 'B', 'C', 'D'], answer: 'A', chart: 'c' }], { c: CHARTS.choose }), onDone() {} }, quiz);
+  quiz.firstElementChild.id = 'chart-question';
+  main.append(quiz.firstElementChild);
   await document.fonts.ready;
@@ -49,2 +58,3 @@ async function measure(lang) {
   }
+  for (const b of main.querySelectorAll('.opt')) if (b.getBoundingClientRect().height < 44) bad.push(`option ${b.textContent} is under 44 px`);
   if (document.documentElement.scrollWidth > window.innerWidth) bad.push('the page scrolls sideways');
@@ -63,2 +73,3 @@ for (const width of [390, 320]) for (const scheme of ['light', 'dark']) for (con
   await page.screenshot({ path: `${out}/${width}-${scheme}-${lang}.png`, fullPage: true });
+  await page.locator('#chart-question').screenshot({ path: `${out}/${width}-${scheme}-${lang}-question.png` });
   console.log(problems.length ? 'FAIL' : 'ok  ', tag);
```

- [ ] **Step 2:** Run: `node e2e/chart.mjs`
Expected: eight lines `ok` and the closing `ok` line. Look at `e2e/out-chart/320-light-nl-question.png`: four panels A to D, the key, four buttons.
- [ ] **Step 3: Commit**

```bash
git add e2e/chart.mjs
git commit -m "Charts in questions: the browser check" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PaYhcPLcev1C988oo7C5iG"
```

- [ ] **Step 4:** An `opus` review of the diff of Tasks 7 to 9 against the spec, section 6. Fix what it finds.
- [ ] **Step 5:** Raise the number in `CACHE` by one. Commit.
- [ ] **Step 6:** Run: `npm test && node src/content/courses/validate.js && bash scripts/shellcheck.sh && node e2e/chart.mjs && node e2e/micro.mjs`
Expected: all pass. Then push the branch.

## For the writers, once stage 1 is live

- Upright columns for time, lying bars for names, dots for single cases. Give every panel a neutral title in a test question.
- A mix of dots and other types: put `x` on the panels that need it, not on the chart.
- For "good" or "bad" write the word in the label.
- Time goes in even steps. The validator sees a skipped month or year, but not a skipped quarter or a label like "wk 1". Give a missing period its own label with `null` as its value. For weeks on a line chart use `x: { from: 1 }`. The content reviewer checks this.
- `perf.variation.smallcounts`, part 4, waits for the funnel plot (spec, section 7).

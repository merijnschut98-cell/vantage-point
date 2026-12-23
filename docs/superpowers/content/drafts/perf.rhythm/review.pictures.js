// perf.rhythm pictures for topic R3 (review), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl = en) => ({ en, nl });

const jan = L('January', 'januari');
const feb = L('February', 'februari');
const mar = L('March', 'maart');
const apr = L('April', 'april');
const red = L('red', 'rood');
const green = L('green', 'groen');
const head3 = [L('Month', 'Maand'), L('plan'), L('actual', 'werkelijk')];
const ytd = L('year to date', 'jaar tot nu toe');
const month = (m, p, a, c) => [m, L(p), [L(a), c]];
// Percentages are written with a comma in Dutch.
const pct = (c) => (c.en.endsWith('%') ? L(c.en, c.en.replace('.', ',')) : c);

export default {
  // perf.rhythm.decidemonth, part "row": planned maintenance, plan against actual, colour also as a word
  'perf.rhythm.decidemonth.row': {
    kind: 'table',
    head: head3,
    rows: [month(jan, '40', '42', green), month(feb, '40', '41', green), month(mar, '40', '36', red), month(apr, '40', '37', red)],
  },
  // perf.rhythm.decidemonth, part "ytd": the same row with the year to date
  'perf.rhythm.decidemonth.ytd': {
    kind: 'table',
    head: [L('Month', 'Maand'), L('actual', 'werkelijk'), ytd],
    rows: [
      [jan, [L('42'), green], [L('42 of 40', '42 van 40'), green]],
      [feb, [L('41'), green], [L('83 of 80', '83 van 80'), green]],
      [mar, [L('36'), red], [L('119 of 120', '119 van 120'), red]],
      [apr, [L('37'), red], [L('156 of 160', '156 van 160'), red]],
    ],
  },
  // perf.rhythm.monthly, part "counter": the scrap row of the worked example
  'perf.rhythm.monthly.scrap': {
    kind: 'table',
    head: head3,
    rows: [
      month(jan, '3.0%', '3.4%', red), month(feb, '3.0%', '3.1%', red), month(mar, '3.0%', '3.6%', red), month(apr, '3.0%', '2.9%', green),
      [ytd, L('3.0%'), [L('3.25%'), red]],
    ].map((r) => r.map((c) => (Array.isArray(c) ? c.map(pct) : pct(c)))),
  },
  // perf.rhythm.adjust, part "numbers": actual to June, forecast and year goal to December
  'perf.rhythm.adjust.year': {
    kind: 'chart', type: 'line', title: L('At this pace 940, the goal is 1200', 'In dit tempo 940, het doel is 1200'),
    x: { labels: [L('Jan', 'jan'), L('Feb', 'feb'), L('Mar', 'mrt'), L('Apr', 'apr'), L('May', 'mei'), L('Jun', 'jun'), L('Jul', 'jul'), L('Aug', 'aug'), L('Sep', 'sep'), L('Oct', 'okt'), L('Nov', 'nov'), L('Dec', 'dec')] },
    axis: { min: 0, max: 1500, step: 300, unit: L('connections', 'aansluitingen') },
    series: [
      { look: 'solid', label: L('actual', 'werkelijk'), values: [70, 145, 225, 300, 380, 460, null, null, null, null, null, null] },
      { look: 'hatched', label: L('forecast', 'verwachting'), values: [null, null, null, null, null, 460, 540, 620, 700, 780, 860, 940] },
    ],
    refs: [{ role: 'target', at: 1200, label: L('year goal', 'jaardoel') }],
  },
  // perf.rhythm.quarter, part "list": one decision, its five boxes below each other
  'perf.rhythm.quarter.row': {
    kind: 'table',
    head: [L('Box', 'Vakje'), L('Example', 'Voorbeeld')],
    rows: [
      [L('Decision', 'Besluit'), L('Extra check on line 3', 'Extra controle op lijn 3')],
      [L('When and who', 'Wanneer en wie'), L('14 April, quality manager', '14 april, kwaliteitschef')],
      [L('Known then', 'Toen bekend'), L('six complaints in March', 'zes klachten in maart')],
      [L('Expected', 'Verwacht'), L('three at most in June', 'hoogstens drie in juni')],
      [L('So far', 'Tot nu toe'), L('six in June', 'zes in juni')],
    ],
  },
};

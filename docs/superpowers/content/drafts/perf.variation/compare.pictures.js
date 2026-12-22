// perf.variation pictures for topic V2 (compare), DRAFT: plain data like src/content/courses/pictures/*.js; labels occur in the lesson text. All values are made up; the calculations are in compare.README.md.
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const usual = L('usual level', 'gewone niveau');
const pct = L('%');
const teams = ['A', 'B', 'C', 'D', 'E', 'F'].map((x) => L(`Team ${x}`));
const weeks = { from: 1, title: L('week') };
const lowest = L('lowest team', 'laagste team');
const lastLowest = L('lowest last week', 'vorige week laagste');

export default {
  // perf.variation.fair, part "last": six equally good teams in one week, sorted
  'perf.variation.fair.six': {
    kind: 'chart', type: 'bars', title: L('Six equally good teams, one week, on time', 'Zes even goede teams, één week, op tijd'),
    x: { labels: ['D', 'B', 'F', 'A', 'C', 'E'].map((x) => L(`Team ${x}`)) }, axis: { min: 0, max: 100, step: 25, unit: pct },
    refs: [{ role: 'average', at: 85, label: L('average', 'gemiddelde') }],
    series: [s('solid', L('on time', 'op tijd'), [90, 88, 86, 84, 82, 80])],
  },
  // perf.variation.fair, part "weeks": two teams whose lines keep crossing
  'perf.variation.fair.two': {
    kind: 'chart', type: 'line', title: L('Two teams, twelve weeks, on time', 'Twee teams, twaalf weken, op tijd'),
    x: weeks, axis: { min: 70, max: 95, step: 5, unit: pct },
    series: [s('solid', L('team A'), [86, 82, 88, 84, 81, 87, 85, 83, 89, 84, 86, 85]), s('outline', L('team B'), [83, 85, 84, 87, 85, 82, 88, 86, 84, 88, 83, 85])],
  },
  // perf.variation.regress, part "extreme": the same six teams, three weeks
  'perf.variation.regress.three': {
    kind: 'chart', type: 'bars', title: L('Six equally good teams, nothing changed', 'Zes even goede teams, niets veranderd'),
    x: { labels: teams }, axis: { min: 0, max: 100, step: 25, unit: pct },
    refs: [{ role: 'average', at: 85, label: L('average', 'gemiddelde') }],
    panels: [
      { title: L('Week 1'), series: [s('solid', L('on time', 'op tijd'), [87, 78, 86, 84, 90, 85])], marks: [{ at: [2], label: lowest }] },
      { title: L('Week 2'), series: [s('solid', L('on time', 'op tijd'), [85, 88, 89, 76, 83, 89])], marks: [{ at: [4], label: lowest }, { at: [2], label: lastLowest }] },
      { title: L('Week 3'), series: [s('solid', L('on time', 'op tijd'), [86, 84, 89, 85, 88, 78])], marks: [{ at: [6], label: lowest }, { at: [4], label: lastLowest }] },
    ],
  },
  // perf.variation.regress, part "blame": the same bad week, only one team gets told off
  'perf.variation.regress.blame': {
    kind: 'chart', type: 'line', title: L('Same bad week, two teams', 'Dezelfde slechte week, twee teams'),
    x: weeks, axis: { min: 65, max: 90, step: 5, unit: pct },
    refs: [{ role: 'average', at: 85, label: usual }],
    panels: [
      { title: L('Team C, told off', 'Team C, met uitbrander'), series: [s('solid', L('on time', 'op tijd'), [86, 84, 87, 85, 86, 72, 85, 86, 84, 86])], marks: [{ at: [6], label: L('bad week', 'slechte week') }, { after: 6, label: L('telling-off', 'uitbrander') }] },
      { title: L('Team D, nothing said', 'Team D, niets gezegd'), series: [s('solid', L('on time', 'op tijd'), [85, 86, 84, 87, 85, 72, 86, 84, 86, 85])], marks: [{ at: [6], label: L('bad week', 'slechte week') }] },
    ],
  },
  // perf.variation.smallcounts, part "small": six sites ranked, the count in each name
  'perf.variation.smallcounts.sites': {
    kind: 'chart', type: 'bars', title: L('Six sites ranked, on time', 'Zes vestigingen op volgorde, op tijd'),
    x: { labels: [L('Site A, 5 orders', 'A, 5 orders'), L('Site B, 200 orders', 'B, 200 orders'), L('Site C, 300 orders', 'C, 300 orders'), L('Site D, 150 orders', 'D, 150 orders'), L('Site E, 250 orders', 'E, 250 orders'), L('Site F, 5 orders', 'F, 5 orders')] },
    axis: { min: 0, max: 100, step: 25, unit: pct },
    series: [s('solid', L('on time', 'op tijd'), [100, 88, 86, 84, 82, 60])],
    marks: [{ at: [1, 6], label: L('small site', 'kleine vestiging') }],
  },
  // perf.variation.boardcompare, part "lastyear": one odd month last year
  'perf.variation.boardcompare.years': {
    kind: 'chart', type: 'line', title: L('Delivered on time, 24 months', 'Op tijd geleverd, 24 maanden'),
    x: { from: 1, title: L('month', 'maand') }, axis: { min: 70, max: 100, step: 10, unit: pct },
    refs: [{ role: 'average', at: 85, label: usual }],
    series: [s('solid', L('on time', 'op tijd'), [84, 86, 85, 83, 87, 84, 85, 86, 84, 85, 86, 96, 85, 84, 86, 85, 83, 86, 84, 85, 86, 84, 85, 85])],
    marks: [{ at: [12], label: L('same month last year', 'dezelfde maand vorig jaar') }, { at: [24], label: L('this month', 'deze maand') }],
  },
  // perf.variation.boardcompare, part "ytd": the year to date hides the last quarter
  'perf.variation.boardcompare.ytd': {
    kind: 'chart', type: 'line', title: L('Month and year to date', 'Per maand en het jaar tot nu toe'),
    x: { labels: [L('jan'), L('feb'), L('mar', 'mrt'), L('apr'), L('may', 'mei'), L('jun')] }, axis: { min: 75, max: 100, step: 5, unit: pct },
    refs: [{ role: 'target', at: 88, label: L('target', 'doel') }],
    series: [s('solid', L('per month', 'per maand'), [95, 95, 95, 83, 82, 84]), s('outline', L('year to date', 'jaar tot nu toe'), [95, 95, 95, 92, 90, 89])],
  },
};

// perf.rhythm pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made up
// and differ from every lesson chart. The series are recalculated by the check script (see bank.README.md).
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const months = [L('Jan', 'jan'), L('Feb', 'feb'), L('Mar', 'mrt'), L('Apr', 'apr'), L('May', 'mei'), L('Jun', 'jun'), L('Jul', 'jul'), L('Aug', 'aug'), L('Sep', 'sep'), L('Oct', 'okt'), L('Nov', 'nov'), L('Dec', 'dec')];
const actual = L('actual', 'werkelijk');
const goal = L('year goal', 'jaardoel');
const none = (n) => Array(n).fill(null);

export default {
  // b25: four months of a bowling row, plan against actual
  'perf.rhythm.test.months': {
    kind: 'chart', type: 'columns', title: L('Bike services per month', 'Fietsbeurten per maand'),
    x: { labels: months.slice(0, 4) }, axis: { min: 0, max: 200, step: 50 },
    series: [s('outline', L('plan'), [120, 130, 160, 170]), s('solid', actual, [126, 133, 144, 151])],
  },
  // b27: seven weekly points, too few to judge
  'perf.rhythm.test.signal': {
    kind: 'chart', type: 'line', title: L('Delivered on time per week', 'Op tijd geleverd per week'),
    x: { from: 1, title: L('week') }, axis: { min: 70, max: 100, step: 10, unit: L('%') },
    series: [s('solid', L('on time', 'op tijd'), [89, 85, 91, 84, 87, 83, 81])],
  },
  // b29: actual to June, forecast and year goal
  'perf.rhythm.test.forecast': {
    kind: 'chart', type: 'line', title: L('Charging points since January', 'Laadpalen sinds januari'),
    x: { labels: months }, axis: { min: 0, max: 400, step: 100 },
    refs: [{ role: 'target', at: 360, label: goal }],
    series: [
      s('solid', actual, [22, 49, 73, 101, 124, 150, ...none(6)]),
      s('hatched', L('forecast', 'verwachting'), [...none(5), 150, 175, 200, 225, 250, 275, 300]),
    ],
  },
  // b30: the June page without a forecast
  'perf.rhythm.test.page': {
    kind: 'chart', type: 'line', title: L('Diplomas since January', 'Diploma’s sinds januari'),
    x: { labels: months }, axis: { min: 0, max: 100, step: 20 },
    refs: [{ role: 'target', at: 84, label: goal }],
    series: [s('solid', actual, [4, 9, 15, 21, 26, 33, ...none(6)])],
  },
};

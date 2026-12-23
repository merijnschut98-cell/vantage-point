// perf.kpis pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made up
// and differ from every lesson chart. The check script recalculates what b24 and b38 say about them.
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const percent = L('%');

export default {
  // b24: the result follows the leading number three weeks later, up and down
  'perf.kpis.test.delay': {
    kind: 'chart', type: 'line', title: L('Crew East, 14 weeks', 'Ploeg Oost, 14 weken'),
    x: { from: 1, title: L('Week', 'Week') }, axis: { min: 50, max: 100, step: 10, unit: percent },
    series: [
      s('solid', L('orders checked', 'orders gecontroleerd'), [62, 63, 61, 62, 71, 78, 80, 79, 81, 69, 68, 67, 68, 69]),
      s('outline', L('result', 'resultaat'), [83, 84, 83, 83, 84, 83, 84, 89, 94, 95, 94, 95, 89, 85]),
    ],
  },
  // b38: old and new rule side by side, the gap swings between 2 and 18 points
  'perf.kpis.test.rules': {
    kind: 'chart', type: 'line', title: L('Restored on time, two rules', 'Op tijd hersteld, twee regels'),
    x: { from: 1, title: L('Week', 'Week') }, axis: { min: 70, max: 100, step: 10, unit: percent },
    series: [
      s('solid', L('old rule', 'oude regel'), [93, 94, 92, 95, 93, 94, 93, 92, 94, 93]),
      s('outline', L('new rule', 'nieuwe regel'), [91, 80, 90, 83, 89, 76, 91, 79, 90, 81]),
    ],
  },
};

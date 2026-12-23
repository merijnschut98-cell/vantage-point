// perf.behaviour pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made up
// and differ from every lesson chart.
const L = (en, nl = en) => ({ en, nl });
const s = (label, values) => ({ look: 'solid', label, values });
const back = L('return visits', 'herbezoeken');
const crew = (title, values) => ({ title: L(title), type: 'line', x: { from: 1 }, axis: { min: 0, max: 30, step: 10 }, series: [s(back, values)] });
const beforeAfter = { labels: [L('before', 'voor'), L('after', 'na')] };
const month = L('per month', 'per maand');

export default {
  // b7: scores per day, a gap just under 80 and a peak on it
  'perf.behaviour.test.chats': {
    kind: 'chart', type: 'columns', title: L('Days per score in percent', 'Aantal dagen per score in procenten'),
    axis: { min: 0, max: 50, step: 10 },
    x: { labels: ['76', '77', '78', '79', '80', '81'].map((v) => L(v)) },
    series: [s(L('number of days', 'aantal dagen'), [14, 12, 3, 2, 44, 21])],
  },
  // b8: which crew shows a side effect from week 7 on
  'perf.behaviour.test.returns': {
    kind: 'chart', small: true, title: L('Return visits per 100 jobs, by week', 'Herbezoeken per 100 klussen, per week'),
    panels: [
      crew('A', [19, 21, 18, 20, 22, 19, 20, 18, 21, 19, 20, 21]),
      crew('B', [14, 12, 13, 15, 12, 14, 10, 9, 8, 8, 7, 7]),
      crew('C', [8, 9, 7, 8, 9, 8, 13, 16, 18, 19, 21, 22]),
      crew('D', [9, 8, 24, 9, 10, 8, 9, 8, 10, 9, 8, 9]),
    ],
  },
  // b12: fewer reports, more breakdowns
  'perf.behaviour.test.buses': {
    kind: 'chart', type: 'columns', title: L('The bus garage before and after', 'De busgarage voor en na'),
    x: beforeAfter,
    panels: [
      { title: L('Defects reported', 'Gemelde gebreken'), axis: { min: 0, max: 80, step: 20 }, series: [s(month, [64, 21])] },
      { title: L('Breakdowns on the road', 'Pech onderweg'), axis: { min: 0, max: 20, step: 5 }, series: [s(month, [5, 14])] },
    ],
  },
};

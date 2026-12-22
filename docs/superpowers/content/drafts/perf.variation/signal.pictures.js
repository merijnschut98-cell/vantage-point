// perf.variation pictures for topic V1 (signal), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text. Move to src/content/courses/pictures/perf.variation.js at wiring.
// All values are made up; the average, limits and runs of every series are worked out in signal.README.md.
const L = (en, nl = en) => ({ en, nl });
const ot = L('on-time delivery', 'levering op tijd');
const pct = L('%');
const b12 = [86, 83, 87, 84, 86, 82, 85, 88, 84, 86, 83, 84];
const noise = [...b12, 87, 84, 82, 86, 85, 88, 86, 83];
const s = (values) => ({ look: 'solid', label: ot, values });
const axis = { min: 70, max: 95, step: 5, unit: pct };
const week = { from: 1, title: L('Week') };
const refs = (avg, hi, lo, name = L('average', 'gemiddelde')) => [{ role: 'average', at: avg, label: name }, { role: 'limit', at: hi, label: L('upper limit', 'bovengrens') }, { role: 'limit', at: lo, label: L('lower limit', 'ondergrens') }];

export default {
  // perf.variation.normal: the same week, alone and at the end of twenty
  'perf.variation.normal.row': {
    kind: 'chart', type: 'line', title: L('83 percent, alone and in the line', '83 procent, alleen en in de rij'),
    panels: [
      { title: L('One week', 'Eén week'), x: { from: 20, title: L('Week') }, axis, series: [s([83])], marks: [{ at: [1], label: L('this week', 'deze week') }] },
      { title: L('The same week, last of twenty', 'Dezelfde week, als laatste van twintig'), x: week, axis, series: [s(noise)], marks: [{ at: [20], label: L('this week', 'deze week') }] },
    ],
  },

  // perf.variation.readchart: only noise
  'perf.variation.readchart.noise': {
    kind: 'chart', type: 'line', title: L('20 weeks, first 12 set the limits', '20 weken, eerste 12 voor de grenzen'), x: week, axis, refs: refs(85, 93, 77), series: [s(noise)],
  },
  // perf.variation.readchart: the two signals, same lines
  'perf.variation.readchart.signals': {
    kind: 'chart', type: 'line', title: L('Two signals, same lines', 'Twee signalen, zelfde lijnen'), x: week, axis, refs: refs(85, 93, 77),
    panels: [
      { title: L('One point outside', 'Een punt erbuiten'), series: [s([...b12, 85, 87, 84, 86, 74, 85, 83, 86])], marks: [{ at: [17], label: L('outside the limits', 'buiten de grenzen') }] },
      { title: L('Eight in a row', 'Acht op een rij'), series: [s([...b12, 87, 86, 88, 87, 89, 86, 87, 88])], marks: [{ from: 13, to: 20, label: L('eight above the average', 'acht boven het gemiddelde') }] },
    ],
  },

  // perf.variation.signals: the four outcomes
  'perf.variation.signals.four': {
    kind: 'grid',
    cols: [L('good enough', 'goed genoeg'), L('not good enough', 'niet goed genoeg')],
    rows: [L('no signal', 'geen signaal'), L('a signal', 'wel signaal')],
    cells: [
      [L('do nothing', 'niets doen'), L('improvement project', 'verbeterproject')],
      [L('find the cause, and keep what went well', 'oorzaak zoeken, en houden wat goed ging'), L('find the cause and improvement project', 'oorzaak zoeken en verbeterproject')],
    ],
  },
  // perf.variation.signals: ten weeks, target on the average line
  'perf.variation.signals.ten': {
    kind: 'chart', type: 'line', title: L('Ten weeks of on-time delivery', 'Tien weken levering op tijd'), x: week, axis: { min: 70, max: 100, step: 10, unit: pct },
    refs: refs(85, 96, 74, L('average and target', 'gemiddelde en doel')), series: [s([86, 82, 88, 84, 85, 90, 83, 87, 84, 81])],
  },

  // perf.variation.culture: many red weeks, no signal
  'perf.variation.culture.red': {
    kind: 'chart', type: 'line', title: L('Twelve weeks of on-time delivery', 'Twaalf weken levering op tijd'), x: week, axis, refs: refs(83, 90, 76),
    series: [s([84, 82, 80, 85, 86, 82, 83, 81, 85, 84, 80, 84])],
    marks: [{ at: [1, 2, 3, 6, 7, 8, 10, 11, 12], label: L('below the target of 85', 'onder het doel van 85') }],
  },
};

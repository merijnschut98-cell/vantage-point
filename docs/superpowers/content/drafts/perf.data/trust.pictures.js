// perf.data pictures for topic D1 (trust), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text. Move to src/content/courses/pictures/perf.data.js at wiring. The two charts need the chart component (branch chart-stage1).
const L = (en, nl) => ({ en, nl });
const min = L('min', 'min');

export default {
  // perf.data.error: the true value as a line, one panel leaning, one on both sides (made-up values)
  'perf.data.error.dots': {
    kind: 'chart', type: 'dots', title: L('Six stops that each really took 12 minutes', 'Zes stops die elk echt 12 minuten duurden'),
    axis: { min: 8, max: 16, step: 2, unit: min }, refs: [{ role: 'target', at: 12, label: L('true value', 'echte waarde') }],
    panels: [
      { title: L('Always too low', 'Steeds te laag'), series: [{ look: 'solid', label: L('written down', 'genoteerd'), values: [9, 10, 10, 10, 10, 11] }] },
      { title: L('Sometimes high, sometimes low', 'Nu te hoog, dan te laag'), series: [{ look: 'solid', label: L('written down', 'genoteerd'), values: [10, 11, 12, 12, 13, 14] }] },
    ],
  },

  // perf.data.twoway: the two directions
  'perf.data.twoway.directions': {
    kind: 'table',
    head: [L('direction', 'richting'), L('system to floor', 'van systeem naar vloer'), L('floor to system', 'van vloer naar systeem')],
    rows: [
      [L('where you start', 'waar je begint'), L('what is already there', 'wat er al staat'), L('what you see happen', 'wat je ziet gebeuren')],
      [L('what you look up', 'wat je opzoekt'), L('whether it happened', 'of het zo is gebeurd'), L('whether it was recorded', 'of het is vastgelegd')],
      [L('what you find', 'wat je vindt'), L('lines that are wrong', 'regels die niet kloppen'), L('what is missing', 'wat ontbreekt')],
    ],
  },

  // perf.data.goodenough: a few points either way against a limit of 90 (a table: ranges are not a chart type)
  'perf.data.goodenough.range': {
    kind: 'table',
    head: [L('on the board', 'op het bord'), L('78', '78'), L('91', '91')],
    rows: [
      [L('true value', 'echte waarde'), L('75 to 81', '75 tot 81'), L('88 to 94', '88 tot 94')],
      [L('action line of 90', 'actiegrens van 90'), L('stays below', 'blijft eronder'), L('can be below', 'kan eronder liggen')],
      [L('the error', 'de fout'), L('does not matter', 'doet er niet toe'), L('does matter', 'doet er wel toe')],
    ],
  },

  // perf.data.ratings: the same places scored by two people, one higher everywhere (made-up values)
  'perf.data.ratings.scorers': {
    kind: 'chart', type: 'bars', title: L('Same workplaces, two assessors, score 0 to 5', 'Zelfde werkplekken, twee beoordelaars, 0 tot 5'),
    x: { labels: [L('Press 1', 'Pers 1'), L('Press 2', 'Pers 2'), L('Assembly', 'Montage'), L('Warehouse', 'Magazijn')] },
    axis: { min: 0, max: 5, step: 1 },
    series: [
      { look: 'solid', label: L('assessor A', 'beoordelaar A'), values: [2, 3, 3, 2] },
      { look: 'outline', label: L('assessor B', 'beoordelaar B'), values: [3, 4, 4, 4] },
    ],
  },
};

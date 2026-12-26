// perf.data pictures for topic D3 (shape), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text. Move to src/content/courses/pictures/perf.data.js at wiring.
const L = (en, nl = en) => ({ en, nl });
const days = { min: 0, max: 60, step: 10, unit: L('days', 'dagen') };

export default {
  // perf.data.average: the same average, three shapes (the worked numbers of the proposal)
  'perf.data.average.shapes': {
    kind: 'chart', type: 'dots', title: L('Same average, three shapes', 'Zelfde gemiddelde, drie vormen'), axis: days,
    refs: [{ role: 'average', at: 20, label: L('average', 'gemiddelde') }],
    panels: [
      { title: L('Bunched', 'Dicht bijeen'), series: [{ look: 'solid', label: L('one case', 'één geval'), values: [18, 19, 19, 20, 20, 21, 21, 22] }] },
      { title: L('Long tail', 'Lange staart'), series: [{ look: 'solid', label: L('one case', 'één geval'), values: [10, 11, 12, 13, 14, 16, 24, 60] }] },
      { title: L('Two groups', 'Twee groepen'), series: [{ look: 'solid', label: L('one case', 'één geval'), values: [9, 10, 10, 11, 29, 30, 30, 31] }] },
    ],
  },

  // perf.data.summary: median, promised time, open cases and the slowest
  'perf.data.summary.orders': {
    kind: 'chart', type: 'dots', title: L('20 orders, delivered and still open', '20 orders, geleverd en nog open'), axis: { min: 0, max: 50, step: 10, unit: L('days', 'dagen') },
    refs: [{ role: 'average', at: 12, label: L('median', 'mediaan') }, { role: 'target', at: 20, label: L('promised', 'beloofd') }],
    series: [
      { look: 'solid', label: L('delivered', 'geleverd'), values: [8, 9, 9, 10, 10, 11, 11, 12, 12, 12, 13, 14, 15, 18, 22, 46] },
      { look: 'outline', label: L('still open', 'nog open'), values: [16, 25, 31, 38] },
    ],
    marks: [{ at: [16], label: L('slowest delivered', 'traagste geleverde') }],
  },

  // perf.data.mix: small, large and total in two months, then the counts
  'perf.data.mix.total': {
    kind: 'chart', type: 'bars', title: L('Each kind better, total worse', 'Elke soort beter, totaal slechter'),
    x: { labels: [L('small', 'klein'), L('large', 'groot'), L('total', 'totaal')] }, axis: { min: 0, max: 100, step: 25, unit: L('% on time', '% op tijd') },
    series: [
      { look: 'light', label: L('month 1', 'maand 1'), values: [90, 50, 82] },
      { look: 'solid', label: L('month 2', 'maand 2'), values: [95, 55, 71] },
    ],
  },
  'perf.data.mix.jobs': {
    kind: 'table',
    head: [L('on time', 'op tijd'), L('month 1', 'maand 1'), L('month 2', 'maand 2')],
    rows: [
      [L('small jobs', 'kleine klussen'), L('72 of 80', '72 van 80'), L('38 of 40', '38 van 40')],
      [L('large jobs', 'grote klussen'), L('10 of 20', '10 van 20'), L('33 of 60', '33 van 60')],
      [L('total', 'totaal'), L('82 of 100', '82 van 100'), L('71 of 100', '71 van 100')],
    ],
  },

  // perf.data.blindspot: the summary is swapped after June
  'perf.data.blindspot.break': {
    kind: 'chart', type: 'line', title: L('Lead time per month', 'Doorlooptijd per maand'),
    x: { labels: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'].map((m, i) => L(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i], m)) },
    axis: { min: 0, max: 20, step: 5, unit: L('days', 'dagen') },
    series: [{ look: 'solid', label: L('lead time', 'doorlooptijd'), values: [14, 15, 14, 13, 14, 14, 9, 10, 9, 9, 10, 9] }],
    marks: [{ after: 6, label: L('from here: median, not average', 'vanaf hier: mediaan, geen gemiddelde') }],
  },

  // perf.data.blindspot: the same year, both ways
  'perf.data.blindspot.both': {
    kind: 'chart', type: 'line', title: L('Same year, two calculations', 'Zelfde jaar, twee rekenwijzen'),
    x: { labels: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'].map((m, i) => L(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i], m)) },
    axis: { min: 0, max: 20, step: 5, unit: L('days', 'dagen') },
    series: [
      { look: 'solid', label: L('average', 'gemiddelde'), values: [14, 15, 14, 13, 14, 14, 14, 15, 14, 14, 15, 14] },
      { look: 'outline', label: L('median', 'mediaan'), values: [9, 10, 9, 9, 10, 9, 9, 10, 9, 9, 10, 9] },
    ],
  },
};

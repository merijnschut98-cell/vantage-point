// Draft pictures for perf.behaviour topic H1 (not registered; belongs in src/content/courses/pictures/perf.behaviour.js later).
// The two charts use kind 'chart' (design 2026-12-22-chart-component-design.md, branch chart-stage1, not merged yet).
const L = (en, nl) => ({ en, nl });

export default {
  'perf.behaviour.gaming.bands': {
    kind: 'chart',
    type: 'columns',
    title: L('Team scores per 2% band, one year', 'Teamscores per klasse van 2%'),
    axis: { min: 0, max: 16, step: 4 },
    x: { labels: ['84', '86', '88', '90', '92', '94'].map((s) => L(s, s)) },
    series: [{ look: 'solid', label: L('number of team scores', 'aantal teamscores'), values: [4, 7, 1, 15, 8, 3] }],
    marks: [
      { at: [3], label: L('just below the threshold', 'net onder de grens') },
      { at: [4], label: L('just above the threshold', 'net boven de grens') },
    ],
  },
  'perf.behaviour.campbell.silence': {
    kind: 'chart',
    type: 'line',
    title: L('Three years with an injury bonus', 'Drie jaar met een ongevallenbonus'),
    x: { from: 1, title: L('Year', 'Jaar') },
    panels: [
      {
        title: L('Injuries per year', 'Ongevallen per jaar'),
        axis: { min: 0, max: 10, step: 2 },
        series: [{ look: 'solid', label: L('recordable injuries', 'registreerbare ongevallen'), values: [9, 5, 2] }],
      },
      {
        title: L('Reports per year', 'Meldingen per jaar'),
        axis: { min: 0, max: 150, step: 50 },
        series: [{ look: 'solid', label: L('reported near misses', 'gemelde bijna-ongevallen'), values: [120, 70, 40] }],
      },
    ],
  },
  'perf.behaviour.redesign.plan': {
    kind: 'table',
    head: [L('line', 'regel'), L('what goes in it', 'wat erin staat')],
    rows: [
      [L('the number', 'het cijfer'), L('what you count', 'wat je telt')],
      [L('the second number', 'het tweede cijfer'), L('which side effect it shows', 'welke bijwerking het laat zien')],
      [L('the spot check', 'de steekproef'), L('who checks what', 'wie wat nakijkt')],
      [L('the end date', 'de einddatum'), L('when you decide', 'wanneer je beslist')],
      [L('the stop rule', 'de stopregel'), L('when you stop early', 'wanneer je eerder stopt')],
    ],
  },
};

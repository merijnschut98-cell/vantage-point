// perf.dashboards pictures for topic B4 (board), DRAFT: plain data like src/content/courses/pictures/*.js; labels occur in the lesson text. All cases are made up.
const L = (en, nl = en) => ({ en, nl });

export default {
  // perf.dashboards.readboard, part "order": the board of the press team, as read aloud
  'perf.dashboards.readboard.board': {
    kind: 'table',
    head: [L('Row', 'Rij'), L('Status', 'Stand'), L('Action', 'Actie')],
    rows: [
      [L('Safety', 'Veiligheid'), L('0, plan 0, steady', '0, plan 0, blijft gelijk'), L('none', 'geen')],
      [L('Quality', 'Kwaliteit'), L('5, plan 2, red, rising', '5, plan 2, rood, loopt op'), L('Ali resets it at 10:00', 'Ali stelt om 10:00 af')],
      [L('Delivery', 'Levering'), L('46, plan 50, red, steady', '46, plan 50, rood, blijft gelijk'), L('Noor calls at 9:00', 'Noor belt om 9:00')],
      [L('Cost', 'Kosten'), L('4, plan 6, falling', '4, plan 6, daalt'), L('none', 'geen')],
    ],
  },
  // perf.dashboards.board, part "hourly": the three hours of the worked example
  'perf.dashboards.board.hours': {
    kind: 'table',
    head: [L('Hour', 'Uur'), L('plan and actual', 'plan en werkelijk'), L('Reason', 'Reden')],
    rows: [
      [L('7–8'), L('40 and 38', '40 en 38'), L('jig changed', 'mal gewisseld')],
      [L('8–9'), L('40 and 29', '40 en 29'), L('waiting for housings', 'wachten op behuizingen')],
      [L('9–10'), L('30 and 27', '30 en 27'), L('started at 9:04', 'pas om 9:04 gestart')],
    ],
  },
  // perf.dashboards.alive, part "dying": the board of the faded example
  'perf.dashboards.alive.dying': {
    kind: 'table',
    head: [L('Row', 'Rij'), L('date', 'datum'), L('Note or action', 'Notitie of actie')],
    rows: [
      [L('Safety', 'Veiligheid'), L('2 March', '2 maart'), L('empty', 'leeg')],
      [L('Quality', 'Kwaliteit'), L('2 March', '2 maart'), L('red, no note', 'rood, geen notitie')],
      [L('Delivery', 'Levering'), L('2 March', '2 maart'), L('no owner', 'geen eigenaar')],
    ],
  },
  // perf.dashboards.story, part "message": the same line twice, only the panel title differs
  'perf.dashboards.story.titles': {
    kind: 'chart', type: 'line', title: L('One line, two titles', 'Eén lijn, twee titels'),
    x: { labels: [L('Jan', 'jan'), L('Feb', 'feb'), L('Mar', 'mrt'), L('Apr', 'apr'), L('May', 'mei'), L('Jun', 'jun')] },
    axis: { min: 60, max: 100, step: 10, unit: L('%') },
    series: [{ look: 'solid', label: L('on time', 'op tijd'), values: [82, 83, 84, 86, 88, 89] }],
    refs: [{ role: 'target', at: 90, label: L('target', 'doel') }],
    panels: [
      { title: L('Connections on time per month', 'Aansluitingen op tijd per maand') },
      { title: L('On time up from 82 to 89 percent, target 90', 'Op tijd van 82 naar 89 procent, doel 90') },
    ],
  },
};

// perf.data pictures for topic D2 (source), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text. Move to src/content/courses/pictures/perf.data.js at wiring.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.data.path: the five steps and what can be lost at each
  'perf.data.path.steps': {
    kind: 'flow',
    steps: [
      { label: L('something happens', 'er gebeurt iets'), note: L('not noticed', 'niet opgemerkt') },
      { label: L('record', 'vastleggen'), note: L('forgotten or estimated', 'vergeten of geschat') },
      { label: L('store', 'opslaan'), note: L('overwritten', 'overschreven') },
      { label: L('select and calculate', 'selecteren en rekenen'), note: L('outside the selection', 'buiten de selectie') },
      { label: L('board', 'bord'), note: L('rounded', 'afgerond') },
    ],
  },

  // perf.data.extract: eight lines with an empty, a double, an impossible and an out-of-period value
  'perf.data.extract.rows': {
    kind: 'table',
    head: [L('order', 'order'), L('machine', 'machine'), L('date', 'datum'), L('minutes', 'minuten')],
    rows: [
      [L('101', '101'), L('press 1', 'pers 1'), L('1 March', '1 maart'), L('45', '45')],
      [L('102', '102'), L('press 2', 'pers 2'), L('4 March', '4 maart'), L('empty', 'leeg')],
      [L('103', '103'), L('saw', 'zaag'), L('9 March', '9 maart'), L('30', '30')],
      [L('103', '103'), L('saw', 'zaag'), L('9 March', '9 maart'), L('30', '30')],
      [L('104', '104'), L('press 1', 'pers 1'), L('12 March', '12 maart'), L('-20', '-20')],
      [L('105', '105'), L('robot', 'robot'), L('18 March', '18 maart'), L('75', '75')],
      [L('106', '106'), L('press 2', 'pers 2'), L('27 March', '27 maart'), L('15', '15')],
      [L('107', '107'), L('saw', 'zaag'), L('2 April', '2 april'), L('60', '60')],
    ],
  },

  // perf.data.reconcile: the four piles (a table, not a grid: the four piles do not form two axes)
  'perf.data.reconcile.piles': {
    kind: 'table',
    head: [L('pile', 'stapel'), L('example', 'voorbeeld')],
    rows: [
      [L('in both and equal', 'in beide en gelijk'), L('done', 'klaar')],
      [L('in both but different', 'in beide, maar verschillend'), L('another end date', 'een andere einddatum')],
      [L('only in A', 'alleen in A'), L('find the cause', 'zoek de oorzaak')],
      [L('only in B', 'alleen in B'), L('find the cause', 'zoek de oorzaak')],
    ],
  },

  // perf.data.corrections: one correction with its trace
  'perf.data.corrections.trace': {
    kind: 'table',
    head: [L('field', 'veld'), L('correction', 'correctie')],
    rows: [
      [L('old value', 'oude waarde'), L('31', '31')],
      [L('new value', 'nieuwe waarde'), L('28', '28')],
      [L('who', 'wie'), L('the planner on duty', 'de planner van dienst')],
      [L('when', 'wanneer'), L('26 March', '26 maart')],
      [L('why', 'waarom'), L('double reports', 'dubbele meldingen')],
    ],
  },
};

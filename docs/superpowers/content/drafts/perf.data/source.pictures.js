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

  // perf.data.reconcile: the four piles (a table, not a grid: the four piles do not form two axes)
  'perf.data.reconcile.piles': {
    kind: 'table',
    head: [L('pile', 'stapel'), L('what you do', 'wat je doet')],
    rows: [
      [L('in both and equal', 'in beide en gelijk'), L('done', 'klaar')],
      [L('in both but different', 'in beide, maar verschillend'), L('find the cause', 'zoek de oorzaak')],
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

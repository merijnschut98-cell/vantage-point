// perf.dashboards pictures for topic B1 (decisions), DRAFT: plain data like src/content/courses/pictures/*.js; labels occur in the lesson text. All cases are made up.
const L = (en, nl = en) => ({ en, nl });

export default {
  // perf.dashboards.decide, part "sentence": the planner's decision sentence
  'perf.dashboards.decide.sentence': {
    kind: 'table',
    head: [L('The decision sentence', 'De besluitzin'), L('Example', 'Voorbeeld')],
    rows: [
      [L('Who', 'Wie'), L('the planner', 'de planner')],
      [L('Decides what', 'Beslist wat'), L('which late job gets priority', 'welke late klus voorrang krijgt')],
      [L('Which meeting', 'Welk overleg'), L('the Monday meeting', 'het maandagoverleg')],
      [L('Which number', 'Welk cijfer'), L('days late per job', 'dagen te laat per klus')],
    ],
  },
  // perf.dashboards.sketch, part "test": the route from wish to tested sketch
  'perf.dashboards.sketch.steps': {
    kind: 'flow',
    steps: [L('Decision', 'Besluit'), L('Question', 'Vraag'), L('Number', 'Cijfer'), L('Sketch on paper', 'Schets op papier'), L('Test with the reader', 'Proef met de lezer')],
  },
  // perf.dashboards.layers, part "kinds": ask from top to bottom; an arrow means no
  'perf.dashboards.layers.ladder': {
    kind: 'flow',
    steps: [
      { label: L('Must someone act on this number now?', 'Moet iemand nu iets doen met dit cijfer?'), note: L('Yes: alert', 'Ja: melding') },
      { label: L('Does the decision of this meeting hang on it?', 'Hangt het besluit van dit overleg eraan?'), note: L('Yes: first screen', 'Ja: eerste scherm') },
      { label: L('Does anyone use it to find something out?', 'Gebruikt iemand het om iets uit te zoeken?'), note: L('Yes: a click deeper', 'Ja: een klik dieper') },
      { label: L('Three times no: report', 'Drie keer nee: rapport') },
    ],
  },
};

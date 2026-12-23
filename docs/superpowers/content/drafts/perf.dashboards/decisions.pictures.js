// perf.dashboards pictures for topic B1 (decisions), DRAFT: plain data like src/content/courses/pictures/*.js; labels occur in the lesson text. All cases are made up.
const L = (en, nl = en) => ({ en, nl });

export default {
  // perf.dashboards.decide, part "example": the planner's decision sentence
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
  // perf.dashboards.layers, part "kinds": ask in this order; "no" moves one step down
  'perf.dashboards.layers.ladder': {
    kind: 'flow',
    steps: [
      { label: L('Alert', 'Melding'), note: L('Must someone do something now?', 'Moet iemand nu iets doen?') },
      { label: L('First screen', 'Eerste scherm'), note: L('Does the decision of this meeting hang on it?', 'Hangt het besluit van dit overleg eraan?') },
      { label: L('A click deeper', 'Een klik dieper'), note: L('To find something out, such as a chart with limits', 'Om uit te zoeken, zoals een grafiek met grenzen') },
      { label: L('Report', 'Rapport'), note: L('To look up or record', 'Om later op te zoeken of vast te leggen') },
    ],
  },
};

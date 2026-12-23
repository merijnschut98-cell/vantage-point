// perf.variation pictures for topic V3 (decide), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text. All values are made up; the series is described in decide.README.md.
const L = (en, nl = en) => ({ en, nl });
const b12 = [86, 83, 87, 84, 86, 82, 85, 88, 84, 86, 83, 84];
const weeks = [...b12, 79, 86, 72, 85, 79, 87, 76, 85];
const series = [{ look: 'solid', label: L('on-time delivery', 'levering op tijd'), values: weeks }];
const refs = (line) => [
  { role: 'average', at: 85, label: L('average', 'gemiddelde') },
  { role: 'limit', at: 77, label: L('lower limit', 'ondergrens') },
  { role: 'action', at: line, label: L('action line', 'actiegrens') },
];
const under = (at) => [{ at, label: L('below the action line', 'onder de actiegrens') }];

export default {
  // perf.variation.react, part "wrong": the two ways to be wrong
  'perf.variation.react.ways': {
    kind: 'grid',
    cols: [L('you react', 'je reageert'), L('you do not react', 'je reageert niet')],
    rows: [L('something real', 'iets bijzonders'), L('nothing special', 'niets bijzonders')],
    cells: [
      [L('rightly reacted', 'terecht gereageerd'), L('missed something real', 'iets echts gemist')],
      [L('reacted to noise', 'gereageerd op ruis'), L('rightly left alone', 'terecht gelaten')],
    ],
  },
  // perf.variation.nextdata, part "change": is the number worth asking for
  'perf.variation.nextdata.route': {
    kind: 'flow',
    steps: [
      L('Which decision hangs on it?', 'Welk besluit hangt eraan?'),
      L('Write down the answers you could get', 'Schrijf de uitkomsten op'),
      L('Does any answer change the decision?', 'Verandert een uitkomst het besluit?'),
      L('No: decide now. Yes: weigh what waiting costs.', 'Nee: beslis nu. Ja: weeg wat wachten kost.'),
    ],
  },
  // perf.variation.threshold, part "move": the same weeks against an early and a late action line
  'perf.variation.threshold.lines': {
    kind: 'chart', type: 'line', title: L('Where the line sits decides what you catch', 'De plek van de lijn bepaalt wat je vangt'),
    x: { from: 1, title: L('Week') }, axis: { min: 70, max: 95, step: 5, unit: L('%') }, series,
    panels: [
      { title: L('Earlier: action line at 80', 'Eerder: actiegrens op 80'), refs: refs(80), marks: under([13, 15, 17, 19]) },
      { title: L('Later: action line at 74', 'Later: actiegrens op 74'), refs: refs(74), marks: under([15]) },
    ],
  },
  // perf.variation.pressure, part "outcome": decision against outcome
  'perf.variation.pressure.four': {
    kind: 'grid',
    cols: [L('good outcome', 'goede afloop'), L('bad outcome', 'slechte afloop')],
    rows: [L('good decision', 'goed besluit'), L('bad decision', 'slecht besluit')],
    cells: [
      [L('extra van, on time', 'extra bus, op tijd'), L('extra van, still late', 'extra bus, toch te laat')],
      [L('nothing arranged, still on time', 'niets geregeld, toch op tijd'), L('nothing arranged, late', 'niets geregeld, te laat')],
    ],
  },
};

// Pictures of the Close module (v18 G2, in the pm.close pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Four static structures: a table of the run chart
// rules, a table of retention rules, a tree of what to do with an open risk and a table
// of a sign-off page. The film
// of pm.close.results stays as it is; nothing is replaced.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.close.runchart: the three rules that rarely happen by chance
  'pm.close.runchart.rules': {
    kind: 'table',
    head: [L('Rule', 'Regel'), L('Points', 'Punten')],
    rows: [
      [L('Shift', 'Verschuiving'), L('six or more points in a row on the same side of the median', 'zes of meer punten op rij aan dezelfde kant van de mediaan')],
      [L('Trend', 'Trend'), L('five or more points in a row that all rise or all fall', 'vijf of meer punten op rij die allemaal stijgen of allemaal dalen')],
      [L('Astronomical point', 'Uitschieter'), L('a point so clearly different that everyone looking at the chart agrees', 'een punt dat zo duidelijk afwijkt dat iedereen die naar de grafiek kijkt het ermee eens is')],
    ],
  },

  // pm.close.acceptance: the one page of a sign-off meeting
  'pm.close.acceptance.page': {
    kind: 'table',
    head: [L('Criterion', 'Criterium'), L('Evidence', 'Bewijs')],
    rows: [
      [L('on-time delivery', 'leverbetrouwbaarheid'), [L('91 to 94% for nine weeks', '91 tot 94% gedurende negen weken'), L('met', 'gehaald')]],
      [L('planning manager chairs', 'planningsmanager zit voor'), [L('since week 7', 'sinds week 7'), L('met', 'gehaald')]],
      [L('model documented', 'model gedocumenteerd'), [L('not yet explained to the second planner', 'nog niet uitgelegd aan de tweede planner'), L('partly met', 'deels gehaald')]],
    ],
  },

  // pm.close.closeout: how long records are kept
  'pm.close.closeout.retention': {
    kind: 'table',
    head: [L('Records', 'Stukken'), L('Retention period', 'Bewaartermijn')],
    rows: [
      [L('financial records such as invoices', 'Financiële stukken zoals facturen'), L('seven years', 'zeven jaar')],
      [L('Personal data', 'Persoonsgegevens'), [L('delete or anonymise', 'verwijder je of maak je anoniem'), L('the totals you keep', 'de opgetelde cijfers bewaar je')]],
    ],
  },

  // pm.close.registers: the three ways out for an open risk
  'pm.close.registers.risk': {
    kind: 'tree',
    root: {
      label: L('every open risk', 'elk open risico'),
      children: [
        { label: L('does it lapse', 'vervalt het') },
        { label: L('does it become an item on the open points list', 'wordt het een punt op de openpuntenlijst') },
        { label: L('does it go to the line’s risk register, with an owner', 'gaat het naar het risicoregister van de lijn, met een eigenaar') },
      ],
    },
  },
};

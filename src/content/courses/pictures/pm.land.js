// Pictures of the Land module (v18 G2, in the pm.land pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Four static structures: three outlines, one
// short flow. Wording and conversation lessons (communication) stay text;
// nothing here replaces a film.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.land.resistance: three forms of resistance, each with how it shows
  'pm.land.resistance.forms': {
    kind: 'tree',
    root: {
      label: L('Resistance', 'Weerstand'),
      children: [
        { label: L('Open resistance', 'Open weerstand'), children: [{ label: L('arguments, anger', 'argumenten, boosheid') }] },
        { label: L('Passive resistance', 'Passieve weerstand'), children: [{ label: L('yes in the meeting, nothing after', 'ja in het overleg, daarna niks') }] },
        { label: L('Hidden resistance', 'Verborgen weerstand'), children: [{ label: L('the old spreadsheet kept alive', 'de oude spreadsheet stiekem bijhouden') }] },
      ],
    },
  },
  // pm.land.handover: the owner takes over in three steps
  'pm.land.handover.steps': {
    kind: 'flow',
    steps: [
      { label: L('First the owner watches you run it', 'Eerst kijkt de eigenaar hoe jij het doet') },
      { label: L('Then the owner runs it while you sit beside them', 'Dan doet de eigenaar het terwijl jij ernaast zit') },
      { label: L('Then they run it alone', 'Dan doet hij het alleen'), note: L('you only hear about it', 'en hoor jij er alleen nog over') },
    ],
  },
  // pm.land.lsw: Mann's four elements of a lean management system
  'pm.land.lsw.mann': {
    kind: 'tree',
    root: {
      label: L('lean management system', 'Lean-managementsysteem'),
      children: [
        { label: L('leader standard work', 'leiderstandaardwerk') },
        { label: L('visual controls', 'visuele sturing') },
        { label: L('daily accountability', 'dagelijkse verantwoording') },
        { label: L('leadership discipline', 'leiderschapsdiscipline') },
      ],
    },
  },
  // pm.land.savings: hard savings against the two soft kinds
  'pm.land.savings.kinds': {
    kind: 'tree',
    root: {
      label: L('Savings', 'Besparingen'),
      children: [
        { label: L('Hard savings', 'Harde besparing'), children: [{ label: L('in the P&L account', 'in de winst-en-verliesrekening') }] },
        { label: L('Soft savings', 'Zachte besparing'), children: [{ label: L('Cost avoidance', 'Vermeden kosten') }, { label: L('Freed capacity', 'Vrijgespeelde capaciteit') }] },
      ],
    },
  },
};

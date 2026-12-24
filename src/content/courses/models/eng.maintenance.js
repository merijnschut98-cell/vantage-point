// Model cards of eng.maintenance: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'eng.maintenance.failure.bathtub': {
    shape: 'curve',
    name: L('Badkuipkromme', 'Bathtub curve'),
    source: 'https://en.wikipedia.org/wiki/Bathtub_curve',
    by: L('Uit de betrouwbaarheidstechniek, geen vaste bedenker', 'From reliability engineering, no single author'),
    alt: L('Lijn in de vorm van een badkuip: eerst veel storingen, dan lang weinig, aan het eind weer meer.', 'Line in the shape of a bathtub: many failures first, then few for a long time, then more again at the end.'),
    draw: {
      y: L('faalkans', 'failure rate'), x: L('leeftijd', 'age'),
      zones: [{ to: 26, label: L('vroege uitval', 'infant mortality') }, { to: 72, label: L('willekeurig falen', 'random failure') }, { to: 100, label: L('slijtage', 'wear-out') }],
      line: [[2, 94], [8, 58], [16, 32], [26, 20], [40, 16], [56, 16], [72, 21], [83, 40], [92, 68], [98, 94]],
    },
    parts: [
      [L('Vroege uitval', 'Infant mortality'), L('Fouten bij de montage of een slecht onderdeel. Nieuw is dus niet altijd veilig.', 'Assembly errors or a bad part. So new is not always safe.')],
      [L('Willekeurig falen', 'Random failure'), L('De kans blijft lang gelijk. Vooraf vervangen helpt hier niet.', 'The chance stays the same for a long time. Replacing in advance does not help here.')],
      [L('Slijtage', 'Wear-out'), L('Het onderdeel wordt oud. Nu helpt vervangen wel.', 'The part gets old. Now replacing does help.')],
      [L('Let op', 'Note'), L('Lang niet elke machine volgt deze lijn.', 'Many machines do not follow this line.')],
    ],
    work: L('Na elke grote onderhoudsbeurt valt de pomp in week één uit. Dat is vroege uitval, het begin van de badkuip: kijk naar de montage, niet naar de leeftijd.', 'After every major service the pump fails in week one. That is infant mortality, the start of the bathtub: look at the assembly, not at the age.'),
  },
};

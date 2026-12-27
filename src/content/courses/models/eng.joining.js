// Model cards of eng.joining: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. All drawings are our own.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];
const step = (nl, en, nlNote, enNote) => ({ name: L(nl, en), note: L(nlNote, enNote) });

export default {
  // pWPS, test weld, record, WPS, and the welder's own approval: https://www.twi-global.com/technical-knowledge/job-knowledge/welding-procedure-039
  'eng.joining.wps.coordinator': {
    shape: 'weldpaper',
    name: L('Van proefstuk tot las', 'From test piece to weld'),
    by: L('ISO 15614-1, ISO 15609-1 en ISO 9606-1; eigen tekening', 'ISO 15614-1, ISO 15609-1 and ISO 9606-1; our own drawing'),
    source: 'https://www.twi-global.com/technical-knowledge/job-knowledge/welding-procedure-039',
    alt: L('Vier stappen onder elkaar: pLMB, proefstuk, LMK en LMB. Daarnaast de lasser met certificaat. Beide pijlen komen uit bij de las.', 'Four steps in a row downwards: pWPS, test piece, WPQR and WPS. Beside them the welder with a certificate. Both arrows end in the weld.'),
    draw: {
      steps: [
        step('pLMB', 'pWPS', 'hoe je wilt lassen', 'how you want to weld'),
        step('proefstuk', 'test piece', 'gelast en getest', 'welded and tested'),
        step('LMK', 'WPQR', 'testbewijs', 'test proof'),
        step('LMB', 'WPS', 'recept op de werkplek', 'recipe at the station'),
      ],
      welder: { name: L('lascertificaat', 'welder certificate') },
      weld: L('de las', 'the weld'),
    },
    parts: [
      P('pLMB en proefstuk', 'pWPS and test piece', 'De voorlopige beschrijving zegt hoe je wilt lassen. Daarmee wordt een proefstuk gelast en getest.', 'The preliminary specification says how you want to weld. With it a test piece is welded and tested.'),
      P('LMK', 'WPQR', 'De lasmethodekwalificatie is het bewijs dat het proefstuk is goedgekeurd.', 'The welding procedure qualification record is the proof that the test piece was approved.'),
      P('LMB', 'WPS', 'De lasmethodebeschrijving is het recept op de werkplek. Zo moet de lasser het doen.', 'The welding procedure specification is the recipe at the station. The welder has to follow it.'),
      P('Lascertificaat', 'Welder certificate', 'Het laat zien dat deze lasser zulke lassen mag maken. Het hoort bij de persoon.', 'It shows that this welder may make such welds. It belongs to the person.'),
    ],
    work: L('Wijs op de vloer een las aan en vraag de lascoördinator om de LMB, de LMK en het lascertificaat. Ontbreekt er één, dan beslist de coördinator wat er met de las gebeurt.', 'Point at a weld on the floor and ask the welding coordinator for the WPS, the WPQR and the welder certificate. If one is missing, the coordinator decides what happens to the weld.'),
  },

  // The order of the series (measured in stagnant seawater): https://en.wikipedia.org/wiki/Galvanic_series
  'eng.joining.choosejoint.galvanic': {
    shape: 'stairs',
    name: L('De spanningsreeks', 'The galvanic series'),
    by: L('Uit corrosietabellen, gemeten in bijvoorbeeld zeewater; geen vaste bedenker', 'From corrosion tables, measured for instance in seawater; no single author'),
    source: 'https://en.wikipedia.org/wiki/Galvanic_series',
    alt: L('Een trap: onderaan aluminium, het minst edel, daarboven staal en bovenaan roestvast staal en koolstofvezel.', 'A stair: aluminium at the bottom, the least noble, steel above it, and stainless steel and carbon fibre at the top.'),
    draw: {
      note: L('minst edel', 'least noble'),
      steps: [{ label: L('aluminium', 'aluminium') }, { label: L('staal', 'steel') }, { label: L('roestvast staal en koolstofvezel', 'stainless steel and carbon fibre') }],
    },
    parts: [
      P('De trap', 'The stair', 'Hoe hoger de trede, hoe edeler het materiaal: het corrodeert minder makkelijk.', 'The higher the step, the nobler the material: it corrodes less easily.'),
      P('Welke lost op', 'Which dissolves', 'Raken twee materialen elkaar in het nat, dan lost dat van de laagste trede op.', 'When two materials touch in the wet, the one on the lower step dissolves.'),
      P('Afstand', 'Distance', 'Hoe verder de twee uit elkaar staan, hoe sterker de aantasting is.', 'The further apart the two stand, the stronger the attack.'),
      P('Koolstofvezel', 'Carbon fibre', 'Dit is geen metaal, maar het geleidt wel stroom. Daarom staat het toch in de reeks, bovenaan.', 'This is not a metal, but it conducts electricity. That gives it a place, at the top.'),
    ],
    work: L('Een beugel van roestvast staal zit op een stalen frame in een spoelruimte. Staal staat lager op de trap, dus het frame loopt gevaar. Vraag hoe de ontwerper de twee van elkaar scheidt.', 'A stainless steel bracket sits on a steel frame in a wash-down room. Steel is lower on the stair, so the frame is at risk. Ask how the designer keeps the two apart.'),
  },
};

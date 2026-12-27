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
      P('pLMB en proefstuk', 'pWPS and test piece', 'Eerst schrijf je op hoe je wilt lassen. Daarmee wordt een proefstuk gelast en getest.', 'First you write down how you want to weld. A test piece is then welded and tested.'),
      P('LMK', 'WPQR', 'De lasmethodekwalificatie is het bewijs dat die test is goedgekeurd.', 'The welding procedure qualification record is the proof that this test was approved.'),
      P('LMB', 'WPS', 'De lasmethodebeschrijving volgt uit dat bewijs. Zij is het recept op de werkplek.', 'The welding procedure specification follows from that proof. It is the recipe at the station.'),
      P('Lasser', 'Welder', 'Het lascertificaat hoort bij de persoon. Het staat los van het papier over de lasmethode.', 'The welder certificate belongs to the person. It is separate from the procedure paperwork.'),
    ],
    work: L('Wijs op de vloer een las aan en vraag de lascoördinator om de papieren: de LMB, de LMK erachter en het certificaat van wie hem maakte.', 'Point at a weld on the floor and ask the welding coordinator for the papers: the WPS, the WPQR behind it and the certificate of whoever made it.'),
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
      steps: [{ label: L('aluminium', 'aluminium') }, { label: L('staal', 'steel') }, { label: L('roestvast staal, koolstofvezel', 'stainless steel, carbon fibre') }],
    },
    parts: [
      P('De trap', 'The stair', 'Hoe hoger de trede, hoe edeler het materiaal. Onderaan staat het minst edele.', 'The higher the step, the nobler the material. The least noble stands at the bottom.'),
      P('Wie lost op', 'Which dissolves', 'Raken twee ervan elkaar in het nat, dan lost het onderste van die twee op.', 'When two of them touch in the wet, the lower one of the two dissolves.'),
      P('Afstand', 'Distance', 'Hoe verder de twee op de trap uit elkaar staan, hoe sterker de aantasting.', 'The further apart the two stand on the stair, the stronger the attack.'),
      P('Koolstofvezel', 'Carbon fibre', 'Bovenaan staat: roestvast staal, koolstofvezel. Die vezel is geen metaal, maar geleidt wel stroom.', 'At the top: stainless steel, carbon fibre. The fibre is no metal, but it conducts electricity.'),
    ],
    work: L('Een ontwerper schroeft een beugel van roestvast staal op een stalen frame in een spoelruimte. Zoek beide op de trap en vraag welk onderdeel gevaar loopt.', 'A designer screws a stainless steel bracket onto a steel frame in a wash-down room. Find both on the stair and ask which part is at risk.'),
  },
};

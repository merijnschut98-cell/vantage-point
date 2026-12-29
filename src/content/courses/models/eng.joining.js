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
    by: L('ISO 15614-1, 15609-1 en 9606-1', 'ISO 15614-1, 15609-1 and 9606-1'),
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
      P('pLMB en proefstuk', 'pWPS and test piece', 'Het voorlopige recept zegt hoe je wilt lassen. Je test het op een proefstuk.', 'The preliminary recipe says how you want to weld. A test piece is welded and tested.'),
      P('LMK', 'WPQR', 'De lasmethodekwalificatie bewijst dat het proefstuk is goedgekeurd.', 'The procedure qualification record proves that the test piece was approved.'),
      P('LMB', 'WPS', 'De lasmethodebeschrijving is het vaste recept op de werkplek.', 'The procedure specification is the fixed recipe at the station.'),
      P('Lascertificaat', 'Welder certificate', 'Het laat zien dat deze lasser zulke lassen mag maken.', 'It shows that this welder may make such welds.'),
    ],
    work: L('Vraag de lascoördinator bij een las op de vloer om de LMB, de LMK en het lascertificaat. Ontbreekt er één, dan beslist de coördinator wat er met de las gebeurt.', 'For a weld on the floor, ask the welding coordinator for the WPS, the WPQR and the welder certificate. If one is missing, the coordinator decides what happens to the weld.'),
  },

  // The order of the series (measured in stagnant seawater): https://en.wikipedia.org/wiki/Galvanic_series
  'eng.joining.choosejoint.galvanic': {
    shape: 'stairs',
    name: L('De spanningsreeks', 'The galvanic series'),
    by: L('Uit corrosietabellen voor zeewater', 'From corrosion tables for seawater'),
    source: 'https://en.wikipedia.org/wiki/Galvanic_series',
    alt: L('Een trap: onderaan aluminium, het minst edel, daarboven staal en bovenaan roestvast staal en koolstofvezel.', 'A stair: aluminium at the bottom, the least noble, steel above it, and stainless steel and carbon fibre at the top.'),
    draw: {
      note: L('minst edel', 'least noble'),
      steps: [{ label: L('aluminium', 'aluminium') }, { label: L('staal', 'steel') }, { label: L('roestvast staal en koolstofvezel', 'stainless steel and carbon fibre') }],
    },
    parts: [
      P('De trap', 'The stair', 'Hoe hoger de trede, hoe edeler het materiaal en hoe minder het corrodeert.', 'The higher the step, the nobler the material and the less it corrodes.'),
      P('Welke lost op', 'Which dissolves', 'Raken twee materialen elkaar in het nat, dan lost dat van de laagste trede op.', 'When two materials touch in the wet, the one on the lower step dissolves.'),
      P('Afstand', 'Distance', 'Hoe verder de twee uit elkaar staan, hoe sterker de aantasting is.', 'The further apart the two stand, the stronger the attack.'),
      P('Koolstofvezel', 'Carbon fibre', 'Dit is geen metaal, maar het geleidt wel stroom. Daarom doet het mee.', 'This is not a metal, but it conducts electricity. That is why it is included.'),
    ],
    work: L('Een beugel van roestvast staal zit op een stalen frame in een spoelruimte. Staal staat lager, dus het frame loopt gevaar. Vraag hoe de ontwerper ze scheidt.', 'A stainless steel bracket sits on a steel frame in a wash-down room. Steel is lower, so the frame is at risk. Ask how the designer keeps the two apart.'),
  },

  // ISO 15614-1:2017 level 2: heat input +25% with impact, -25% with hardness requirements (draft amendment text, search of 29 December 2026); thickness from the lesson.
  'eng.joining.wps.range': {
    shape: 'scales',
    name: L('Waar een LMK voor geldt', 'What a WPQR covers'),
    own: true,
    alt: L('Twee schalen: plaatdikte met 3 tot 24 mm gevuld rond de geteste 12 mm, en warmte-inbreng met 25 procent boven en onder de test.', 'Two scales: plate thickness filled from 3 to 24 mm around the tested 12 mm, and heat input with 25 percent above and below the test.'),
    draw: { rows: [{ label: L('plaatdikte', 'thickness'), min: 0, max: 30, zones: [{ from: 3, to: 24, label: L('3 tot 24 mm', '3 to 24 mm') }], mark: { at: 12, label: L('12 mm', '12 mm') } }, { label: L('warmte-inbreng', 'heat input'), min: -40, max: 40, zones: [{ from: -25, to: 0, label: L('−25 %', '−25%') }, { from: 0, to: 25, label: L('+25 %', '+25%') }], ticks: [{ at: -25, label: L('hardheid', 'hardness') }, { at: 25, label: L('kerfslag', 'impact') }], mark: { at: 0, label: L('de test', 'the test') } }] },
    parts: [
      P('Plaatdikte', 'Thickness', 'Een proeflas van 12 mm in meerdere lagen dekt 3 tot 24 mm.', 'A 12 mm multi-layer test weld covers 3 to 24 mm.'),
      P('Warmte erboven', 'Heat above', 'Met kerfslageisen mag de warmte-inbreng tot +25 % van de test.', 'With impact requirements heat input may go up to +25% of the test.'),
      P('Warmte eronder', 'Heat below', 'Met hardheidseisen mag hij tot −25 % van de test.', 'With hardness requirements it may go down to −25% of the test.'),
    ],
    work: L('Vraag bij een nieuwe klus: welke dikte en welke warmte-inbreng gebruiken we, en liggen beide binnen wat onze LMK dekt?', 'On a new job ask: which thickness and heat input will we use, and are both inside what our WPQR covers?'),
  },

  // Confirmed every six months; renewal by retest (3 years), on records (2 years) or unlimited with the same employer (ISO 9606-1, 9.2 and 9.3, opened 29 December 2026):
  // https://www.twi-global.com/technical-knowledge/job-knowledge/a-comparison-of-bs-en-287-part-12011-with-bs-en-iso-9606-part-1-130
  'eng.joining.wps.welder': {
    shape: 'certline',
    name: L('Het lascertificaat', 'The welder certificate'),
    own: true,
    alt: L('Een tijdlijn van proeflas tot verlenging met vinkjes om de zes maanden; wie langer dan zes maanden stil ligt, verliest het certificaat.', 'A timeline from test to renewal with a tick every six months; more than six months of no welding and it lapses.'),
    draw: { confirms: 3, test: L('proeflas', 'test weld'), renew: L('verlengen', 'renewal'), confirm: L('om de zes maanden bevestigd', 'confirmed every six months'), still: L('ruim zes maanden niet gelast', 'over six months without welding'), lapsed: L('vervalt', 'lapses') },
    parts: [
      P('Proeflas', 'Test weld', 'De lasser doet een eigen test, per proces, materiaal, positie en dikte.', 'The welder takes a test of their own, per process, material, position and thickness.'),
      P('Bevestigen', 'Confirming', 'Om de zes maanden bevestigd door werkgever of examinator. Ruim zes maanden niet gelast: vervallen.', 'Confirmed every six months by employer or examiner. Over six months without welding: it lapses.'),
      P('Verlengen', 'Renewal', 'Drie routes: elke 3 jaar opnieuw testen, elke 2 jaar met bewijs, of doorlopend bij dezelfde werkgever.', 'Three routes: retest every 3 years, renew on evidence every 2, or open-ended with the same employer.'),
    ],
    work: L('Een planner zet een lasser op een nieuwe klus. Vraag of zijn certificaat dit proces, deze positie en deze dikte dekt.', 'A planner puts a welder on a new job. Ask whether their certificate covers this process, position and thickness.'),
  },

  'eng.joining.inspection.inside': {
    shape: 'weldreach',
    name: L('Wat ziet welke methode?', 'Which method sees what?'),
    own: true,
    alt: L('Een doorsnede van een las met drie diepten: een scheur aan het oppervlak, een fout net eronder en poriën binnenin, elk met hun methoden.', 'A weld cross-section at three depths: a crack at the surface, a flaw just below it and pores inside, each with its methods.'),
    draw: { surface: L('VT, PT', 'VT, PT'), near: L('MT', 'MT'), inside: L('UT, RT', 'UT, RT') },
    parts: [
      P('Oppervlak', 'Surface', 'Kijken (VT) en penetrant (PT) vinden alleen wat open is aan de buitenkant.', 'Looking (VT) and penetrant (PT) find only what is open on the outside.'),
      P('Net eronder', 'Just below', 'Magnetisch onderzoek (MT) werkt op magnetisch staal en vindt scheuren aan en net onder het oppervlak.', 'Magnetic testing (MT) works on magnetic steel and finds cracks at and just below the surface.'),
      P('Binnenin', 'Inside', 'Ultrasoon (UT) en röntgen (RT) kijken in de las: UT voor platte fouten, RT voor ronde.', 'Ultrasonic (UT) and radiography (RT) look inside: UT for flat flaws, RT for round ones.'),
    ],
    work: L('Een collega meldt “las gekeurd, visueel goed”. Vraag welke fout je vreest en of die aan het oppervlak of binnenin zit.', 'A colleague reports “weld passed, looks good”. Ask which flaw you fear, and whether it sits at the surface or inside.'),
  },

  // A planar flaw is found less well the more it lies across the beam (opened 29 December 2026): https://www.twi-global.com/technical-knowledge/published-papers/the-reliability-of-radiography-of-thick-section-welds-july-1999
  'eng.joining.ndt.rt': {
    shape: 'xray',
    name: L('Wat röntgen mist', 'What radiography misses'),
    own: true,
    alt: L('Stralen door een plaat op film: een ronde porie en een platte fout langs de straal tekenen af, een platte fout schuin op de straal niet.', 'Rays through a plate onto film: a round pore and a flat flaw along the ray show up, a flat flaw across the ray does not.'),
    draw: { source: L('bron', 'source'), round: L('porie', 'pore'), along: L('plat, langs', 'flat, along'), slant: L('plat, dwars', 'flat, across'), film: L('op de film', 'on the film') },
    parts: [
      P('Porie', 'Pore', 'Rond, dus waar de bron ook staat: een vlek op de film.', 'Round, so wherever the source is: a spot on the film.'),
      P('Plat, langs de straal', 'Flat, along the ray', 'De straal gaat door de hele diepte van het vlak, dus je ziet een streep.', 'The ray passes through the whole depth of the flaw, so you see a line.'),
      P('Plat, dwars', 'Flat, across', 'Ligt het vlak dwars op de straal, dan valt het vaak niet op. Zo mis je bindingsfouten.', 'Lying across the ray it often hardly shows. That is how lack of fusion gets missed.'),
    ],
    work: L('Ligt de vrees bij bindingsfouten en krijg je alleen röntgenfoto’s? Vraag of ultrasoon er niet bij hoort.', 'Worried about lack of fusion and only radiographs on the table? Ask whether ultrasonic testing should be added.'),
  },

  'eng.joining.weldrca.overweld': {
    shape: 'throats',
    name: L('Overlassen kost draad', 'Overwelding costs wire'),
    own: true,
    alt: L('Twee hoeklassen op schaal, keel 4 en 5 mm: de grotere heeft ruim de helft meer lasmetaal.', 'Two fillet welds to scale, throat 4 and 5 mm: the bigger one has over half as much weld metal again.'),
    draw: { small: 4, big: 5, smallName: L('keel 4 mm', '4 mm throat'), bigName: L('keel 5 mm', '5 mm throat'), smallShare: L('1×', '1×'), bigShare: L('1,56×', '1.56×') },
    parts: [
      P('Keel', 'Throat', 'De dikte van de hoeklas, van de hoek tot het oppervlak.', 'The thickness of the fillet weld, from the corner to the face.'),
      P('Kwadraat', 'Squared', 'Keel 4 mm is 1×, keel 5 mm is 1,56×: het groeit in het kwadraat.', 'A 4 mm throat is 1×, a 5 mm throat 1.56×: it grows with the square.'),
      P('Gevolg', 'Result', 'Meer draad en boogtijd, en ook meer warmte en vervorming in het onderdeel.', 'More wire and arc time, and also more heat and distortion in the part.'),
    ],
    work: L('Ga bij de lasser kijken met een lasmaat. Meet je keel 5 mm waar de tekening 4 vraagt, vraag dan waarom.', 'Visit the welder with a weld gauge. If you measure a 5 mm throat where the drawing asks 4, ask why.'),
  },

  'eng.joining.bolts.names': {
    shape: 'boltdim',
    name: L('Wat de boutnaam zegt', 'What the bolt name says'),
    own: true,
    alt: L('Een bout van opzij met ring en moer, met de doorsnede, de spoed en de lengte aangegeven.', 'A bolt from the side with washer and nut, with diameter, pitch and length marked.'),
    draw: { width: L('doorsnede 10 mm', '10 mm diameter'), pitch: L('spoed 1,5', 'pitch 1.5'), length: L('lengte 40 mm', 'length 40 mm'), name: L('M10 × 1,5 × 40', 'M10 × 1.5 × 40'), nut: L('ring en moer', 'washer and nut') },
    parts: [
      P('Doorsnede', 'Diameter', 'De M10 heeft een draad van doorsnede 10 mm.', 'An M10 has a 10 mm diameter thread.'),
      P('Spoed', 'Pitch', 'De afstand tussen twee draadtoppen: spoed 1,5 mm is zo ver als de moer per omwenteling schuift.', 'The distance between two thread crests: pitch 1.5 mm is how far the nut moves per turn.'),
      P('Lengte', 'Length', 'Lengte 40 mm, gemeten vanaf onder de kop.', 'Length 40 mm, measured from under the head.'),
    ],
    work: L('Een monteur vraagt om “een M10”. Vraag ook spoed, lengte, ring en moer, anders komt er een verkeerde doos.', 'A fitter asks for “an M10”. Ask for pitch, length, washer and nut too, or the wrong box arrives.'),
  },

  // M10: stress area 58 mm² (opened 29 December 2026): https://www.engineeringtoolbox.com/metric-bolts-minimum-ultimate-tensile-proof-loads-d_2026.html
  // 37 kN is that area times the 640 MPa of class 8.8, as in the lesson.
  'eng.joining.bolts.stress': {
    shape: 'stressarea',
    name: L('De spanningsdoorsnede', 'The stress area'),
    own: true,
    alt: L('Twee cirkels op schaal: de volle bout van 10 mm en het kleinere deel dat in de schroefdraad de last draagt.', 'Two circles to scale: the full 10 mm bolt and the smaller part that carries the load in the thread.'),
    draw: { full: 78.5, thread: 58, fullName: L('volle bout: 79 mm²', 'full bolt: 79 mm²'), threadName: L('draad: 58 mm²', 'thread: 58 mm²'), yield: L('M10 8.8 vloeit bij zo’n 37 kN', 'M10 8.8 yields at about 37 kN') },
    parts: [
      P('De steel', 'The shank', 'Volle bout: 79 mm², gemeten over de ronde steel van 10 mm.', 'Full bolt: 79 mm², measured over the round 10 mm shank.'),
      P('De schroefdraad', 'The thread', 'In de draad: 58 mm². Daar zit minder materiaal; het getal komt uit een tabel.', 'In the thread: 58 mm². There is less material; the figure comes from a table.'),
      P('Sterkte', 'Strength', 'Draadmaat en klasse samen bepalen de last: een M10 8.8 vloeit bij zo’n 37 kN.', 'Thread size and class together set the load: an M10 8.8 yields at about 37 kN.'),
    ],
    work: L('Iemand rekent een bout op zijn volle doorsnede. Vraag of hij de spanningsdoorsnede uit de tabel heeft genomen.', 'Someone sizes a bolt on its full area. Ask whether they took the stress area from the table.'),
  },

  // The rougher the method, the wider the preload scatter (opened 29 December 2026): https://www.trfastenings.com/knowledge-base/engineering-data/guidelines-for-tightening-factors-and-tolerances
  'eng.joining.tightening.why': {
    shape: 'clampscatter',
    name: L('Wat spreiding kost', 'What scatter costs'),
    own: true,
    alt: L('Twee methoden met dezelfde laagste voorspanning: de grove reikt veel hoger, en de bout moet dat hoogste punt aankunnen.', 'Two methods with the same lowest preload: the rough one reaches much higher, and the bolt must survive that highest point.'),
    draw: { fine: 1.4, rough: 2.5, fineName: L('nauwkeurige methode', 'accurate method'), roughName: L('grove methode', 'rough method'), min: L('laagste nodig', 'lowest needed'), high: L('hoogste', 'highest'), force: L('voorspanning', 'preload') },
    parts: [
      P('Laagste nodig', 'Lowest needed', 'De verbinding heeft minstens deze voorspanning nodig om dicht te blijven.', 'The joint needs at least this preload to stay closed.'),
      P('Hoogste', 'Highest', 'De bout moet de hoogste waarde overleven: aanhaalfactor maal de laagste.', 'The bolt must survive the highest value: tightening factor times the lowest.'),
      P('Grove methode', 'Rough method', 'Meer spreiding dwingt een dikkere of sterkere bout af dan een nauwkeurige methode.', 'More scatter forces a thicker or stronger bolt than an accurate method.'),
    ],
    work: L('Een ontwerper wil dikkere bouten. Vraag eerst welke aandraaimethode en welke wrijving er gerekend zijn.', 'A designer wants thicker bolts. First ask which tightening method and friction value were assumed.'),
  },

  // The lesson's figures. One maker gives 10 to 12% as the semi-automatic average (opened 29 December 2026): https://www.millerwelds.com/resources/article-library/what-is-welding-arc-on-time-and-are-you-overestimating-it
  'eng.joining.arcon.factor': {
    shape: 'scales',
    name: L('De bedrijfsfactor', 'The operating factor'),
    own: true,
    alt: L('Twee balken voor de betaalde tijd: bij handlassen is een klein stuk boog, bij een robot bijna alles.', 'Two bars for paid time: in manual welding a small piece is arc, in a robot cell almost all.'),
    draw: { rows: [{ label: L('handlassen', 'manual welding'), min: 0, max: 100, zones: [{ from: 0, to: 30, label: L('10–30 %', '10–30%') }] }, { label: L('robotcel in serie', 'robot cell in series'), min: 0, max: 100, zones: [{ from: 0, to: 90, label: L('tot zo’n 90 %', 'up to about 90%') }] }] },
    parts: [
      P('De balk', 'The bar', 'De hele betaalde tijd. Gevuld is de tijd dat de boog echt brandt.', 'All the paid time. Filled is the time the arc really burns.'),
      P('Handlassen', 'Manual', 'Vaak 10–30 %. De rest is pakken, hechten, slijpen, wachten en lopen.', 'Often 10–30%. The rest is fetching, tacking, grinding, waiting and walking.'),
      P('Robot', 'Robot', 'Een robotcel in serie haalt veel meer; leveranciers noemen tot zo’n 90 %.', 'A robot cell in series reaches far more; suppliers quote up to about 90%.'),
    ],
    work: L('Wil je sneller lassen? Vraag eerst wat er buiten de boog gebeurt, voor iemand aan de lasstroom draait.', 'Want more output? First ask what happens outside the arc, before anyone turns up the current.'),
  },

  // Shear carries over the whole area, peel on a thin line: the lesson's own point, our drawing.
  'eng.joining.bonding.peel': {
    shape: 'bondload',
    name: L('Afschuiven of afpellen', 'Shear or peel'),
    own: true,
    by: L('Een schets van hoe de last over de lijmnaad verdeeld is', 'A sketch of how the load spreads over the glue line'),
    alt: L('Twee lijmnaden. Bij afschuiven draagt het hele vlak; bij afpellen zit bijna alle last op de rand.', 'Two glued joints. In shear the whole area carries; in peel almost all the load sits at the edge.'),
    draw: { shear: L('afschuiven', 'shear'), peel: L('afpellen', 'peel'), whole: L('het hele vlak draagt', 'the whole area carries'), edge: L('alles op de rand', 'all on the edge'), glue: L('lijm', 'glue') },
    parts: [
      P('Afschuiven', 'Shear', 'De delen willen langs elkaar schuiven. Het hele vlak draagt, dus sterk.', 'The parts try to slide past each other. The whole area carries, so it is strong.'),
      P('Afpellen', 'Peel', 'Een rand wordt opengetrokken, als een sticker. Bijna alles op de rand.', 'One edge is pulled open, like a sticker: nearly all on the edge.'),
      P('Ontwerp', 'Design', 'Draai de verbinding zo dat de last afschuift, of zet op de rand een klinknagel.', 'Turn the joint so the load runs in shear, or add a rivet at the edge.'),
    ],
    work: L('Een tekening toont alleen lijm aan een flap die kan openklappen. Vraag wat daar trekt, en hoe iemand elke naad in productie controleert.', 'A drawing shows only glue on a flap that could be pulled open. Ask what pulls there, and how each bond is checked in production.'),
  },
};

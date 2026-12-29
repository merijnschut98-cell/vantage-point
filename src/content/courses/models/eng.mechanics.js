// Model cards of eng.mechanics: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.mechanics.toughness.transition': {
    shape: 'curve',
    name: L('De taai-brosovergang', 'The ductile-to-brittle transition'),
    // Charpy proposed his test in 1901; ferritic steels give an S-shaped curve of energy against temperature.
    source: 'https://en.wikipedia.org/wiki/Charpy_impact_test',
    by: L('Gemeten met de kerfslagproef van Charpy, 1901', 'Measured with Charpy’s impact test, 1901'),
    alt: L('Een S-vormige lijn: links bij kou weinig energie, bros; in het midden een overgang; rechts bij warmte veel energie, taai.', 'An S-shaped line: little energy on the cold left, brittle; a transition in the middle; much energy on the warm right, tough.'),
    draw: {
      x: L('temperatuur', 'temperature'), y: L('kerfslagwaarde (J)', 'impact energy (J)'),
      zones: [{ to: 32, label: L('bros', 'brittle') }, { to: 68, label: L('overgang', 'transition') }, { to: 100, label: L('taai', 'tough') }],
      line: [[0, 8], [18, 9], [34, 16], [50, 48], [66, 80], [82, 87], [100, 88]],
    },
    parts: [
      P('Taai', 'Tough', 'Warm genoeg is de kerfslagwaarde (J) hoog. Het staal vervormt eerst en breekt vezelig.', 'Warm enough, the impact energy (J) is high. The steel deforms first and breaks fibrous.'),
      P('Overgang', 'Transition', 'In deze strook zakt de waarde snel als het kouder wordt. Elk gewoon staal heeft zijn eigen strook.', 'In this strip the value drops fast as it gets colder. Every ordinary steel has its own strip.'),
      P('Bros', 'Brittle', 'Koud breekt het als glas, met weinig energie en zonder waarschuwing.', 'Cold, it breaks like glass, with little energy and no warning.'),
    ],
    work: L('Een balk van gewoon staal draagt buiten een takel. Vraag de engineer bij welke temperatuur dat staal getest is en hoe koud het daar wordt. J0 is bijvoorbeeld getest bij 0 °C.', 'A beam of ordinary steel carries a hoist outdoors. Ask the engineer at which temperature that steel was tested and how cold it gets there. J0, for example, was tested at 0 °C.'),
  },

  'eng.mechanics.snlife.miner': {
    shape: 'damage',
    name: L('De regel van Miner', 'Miner’s rule'),
    // Palmgren proposed it in 1924, Miner made it a design tool in 1945.
    source: 'https://en.wikipedia.org/wiki/Fatigue_(material)',
    by: L('Palmgren, 1924; bekend door Miner, 1945', 'Palmgren, 1924; made known by Miner, 1945'),
    alt: L('Een glas met drie lagen schade: zware starts 0,2, volle last 0,3 en licht draaien 0,1. Samen 0,6, onder de streep bij D = 1.', 'A glass with three layers of damage: heavy starts 0.2, full load 0.3 and light running 0.1. Together 0.6, under the line at D = 1.'),
    draw: {
      levels: [
        { name: L('zware starts', 'heavy starts'), n: 20000, breaks: 100000 },
        { name: L('volle last', 'full load'), n: 150000, breaks: 500000 },
        { name: L('licht draaien', 'light running'), n: 1000000, breaks: 10000000 },
      ],
      full: L('D = 1: breuk verwacht', 'D = 1: failure predicted'), total: L('samen', 'total'),
    },
    parts: [
      P('Een laag', 'A layer', 'Elke laag is één soort last. Deel het aantal wisselingen door het aantal tot breuk.', 'Each layer is one kind of load. Divide its number of cycles by the cycles to failure.'),
      P('Optellen', 'Adding up', 'De lagen samen zijn D, de schade tot nu toe. De regel let niet op de volgorde.', 'The total D is the damage so far. The rule ignores the order of the loads.'),
      P('Vol', 'Full', 'D = 1: breuk verwacht. De regel is grof, dus echte delen breken soms veel eerder.', 'D = 1: failure predicted. The rule is rough, so real parts sometimes break much earlier.'),
    ],
    work: L('Zware starts, volle last en licht draaien geven hier samen 0,6. Vraag de engineer hoe vaak de zware starts echt voorkomen. Is dat twee keer zo vaak, dan staat het glas op 0,8.', 'Heavy starts, full load and light running give 0.6 here. Ask the engineer how often the heavy starts really happen. If that is twice as often, the glass stands at 0.8.'),
  },

  'eng.mechanics.designation.usage': {
    shape: 'namecut',
    name: L('S355J2+N in stukken', 'S355J2+N in pieces'),
    // A mill’s page for this steel to EN 10025-2: 355 MPa to 16 mm, 345 MPa to 40 mm, 27 J at -20 °C, delivered normalised or normalised rolled.
    source: 'https://www.ssab.com/en/brands-and-products/ssab-multisteel/product-offer/ssab-multisteel-sn',
    by: L('Zo bouwt EN 10027-1 een staalnaam op', 'This is how EN 10027-1 builds a steel name'),
    alt: L('De naam S355J2+N in vier stukken: constructiestaal, vloeigrens, kerfslag en leveringstoestand.', 'The name S355J2+N in four pieces: structural steel, yield strength, impact test and delivery condition.'),
    draw: {
      name: 'S355J2+N',
      pieces: [
        { text: 'S', name: L('constructiestaal', 'structural steel'), note: L('voor delen die dragen', 'for parts that carry a load') },
        { text: '355', name: L('vloeigrens', 'yield strength'), note: L('minstens 355 MPa, tot 16 mm dik', 'at least 355 MPa, up to 16 mm thick') },
        { text: 'J2', name: L('kerfslag', 'impact test'), note: L('minstens 27 J bij −20 °C', 'at least 27 J at −20 °C') },
        { text: '+N', name: L('leveringstoestand', 'delivery condition'), note: L('normaalgegloeid', 'normalised') },
      ],
    },
    parts: [
      P('S', 'S', 'Constructiestaal: staal voor delen die dragen, zoals balken.', 'Structural steel: steel for parts that carry a load, such as beams.'),
      P('355', '355', 'De vloeigrens: minstens 355 MPa, tot 16 mm dik. Blijft de spanning eronder, dan veert het staal terug.', 'The yield strength: at least 355 MPa, up to 16 mm thick. Below it, the steel springs back.'),
      P('J2', 'J2', 'Een proefstaafje met een kerf neemt minstens 27 J bij −20 °C op als het breekt.', 'A notched test bar absorbs at least 27 J at −20 °C when it breaks.'),
      P('+N', '+N', 'Normaalgegloeid: verwarmd en rustig afgekoeld, of met hetzelfde effect gewalst.', 'Normalised: reheated and cooled gently, or rolled in such a way that the effect is the same.'),
    ],
    work: L('Een order zegt alleen S355 voor plaat van 30 mm. Vraag naar de kwaliteitsklasse. Bij die dikte is de vloeigrens minstens 345 MPa.', 'An order says only S355 for 30 mm plate. Ask which quality grade goes with it. At that thickness the yield strength is at least 345 MPa, not 355.'),
  },

  // Sling angle: the wider the legs, the more each leg carries; at 120 degrees each carries the full load (lesson; the
  // shares are geometry). OSHA safe sling use shows rated loads falling with the angle. Opened 2026-12-29.
  'eng.mechanics.forces.lift': {
    shape: 'slings',
    name: L('De stroppenhoek', 'The sling angle'),
    own: true,
    alt: L('Drie keer dezelfde last aan twee stroppen. Hoe verder de poten uit elkaar staan, hoe groter de kracht in elke poot.', 'The same load on two slings three times. The wider the legs, the larger the force in each leg.'),
    draw: { angle: L('hoek tussen de poten', 'angle between the legs'), angles: [0, 90, 120], per: L('kracht in elke poot, als deel van de last', 'force in each leg, as a share of the load') },
    parts: [
      P('Recht omhoog', 'Straight up', 'Twee poten naast elkaar, zoals onder een hijsbalk, delen de last eerlijk: ieder de helft.', 'Two legs side by side, as under a lifting beam, share the load fairly: half each.'),
      P('Wijder', 'Wider', 'Bij een grotere hoek tussen de poten trekken ze ook naar elkaar toe. Dat tilt niets op.', 'With a larger angle between the legs they also pull towards each other. That lifts nothing.'),
      P('120 graden', '120 degrees', 'De kracht in elke poot, als deel van de last, is 100%. De tweede strop helpt niet meer.', 'The force in each leg, as a share of the load, is 100%. The second sling adds nothing.'),
    ],
    work: L('Iemand pakt een kortere strop omdat die toevallig klaarligt. De poten komen dan wijder te staan. Vraag of de strop daarvoor gemaakt is.', 'Someone grabs a shorter sling because it is at hand. The legs then spread wider. Ask whether the sling is made for that.'),
  },

  // Bending: stress is largest at the outer fibres, furthest from the neutral axis (section modulus, c = distance to the
  // outermost fibre). https://en.wikipedia.org/wiki/Section_modulus opened 2026-12-29.
  'eng.mechanics.bending.section': {
    shape: 'beamstress',
    name: L('Spanning over de hoogte', 'Stress over the height'),
    own: true,
    alt: L('Een doorsnede met de spanning ernaast: groot aan de boven- en onderkant, nul in het midden. Rechts een I-profiel.', 'A section with its stress beside it: large at top and bottom, zero in the middle. On the right an I-beam.'),
    draw: { push: L('uitgerekt', 'stretched'), pull: L('ingedrukt', 'squeezed'), neutral: L('neutrale lijn', 'neutral line'), beam: L('I-profiel', 'I-beam'), note: L('materiaal ver van het midden doet het werk', 'material far from the middle does the work') },
    parts: [
      P('Uitgerekt en ingedrukt', 'Stretched and squeezed', 'Bij een wandbeugel wordt de bovenkant uitgerekt en de onderkant ingedrukt.', 'On a wall bracket the top is stretched and the bottom is squeezed.'),
      P('Neutrale lijn', 'Neutral line', 'In het midden van de hoogte gebeurt bijna niets. Materiaal daar draagt weinig bij.', 'In the middle of the height almost nothing happens. Material there adds little.'),
      P('I-profiel', 'I-beam', 'Hier geldt: materiaal ver van het midden doet het werk. Met dezelfde kilo’s buigt hij minder.', 'Here material far from the middle does the work. With the same kilos it bends less.'),
    ],
    work: L('Een collega wil een gat in een beugel boren voor een kabel. Vraag de constructeur of het in het midden van de hoogte kan: daar kost een gat veel minder dan aan de rand.', 'A colleague wants to drill a cable hole in a bracket. Ask the designer whether it can go in the middle of the height: a hole there costs far less than near an edge.'),
  },

  // A singularity keeps climbing with a finer mesh, a real peak settles.
  // https://www.comsol.com/blogs/how-identify-resolve-singularities-model-meshing opened 2026-12-29.
  'eng.mechanics.calccheck.singular': {
    shape: 'duo',
    name: L('Echte piek of valse piek', 'Real peak or false peak'),
    own: true,
    alt: L('Twee lijnen bij een steeds fijner mesh. De ene blijft klimmen, de gestippelde vlakt af.', 'Two lines as the mesh gets finer. One keeps climbing, the dashed one levels off.'),
    draw: {
      x: L('fijner mesh', 'finer mesh'), y: L('spanning in de piek', 'stress in the peak'),
      lines: [
        { name: L('blijft klimmen', 'keeps climbing'), pts: [[6, 22], [24, 35], [42, 48.5], [60, 62], [78, 76], [96, 90]] },
        { name: L('stabiliseert', 'settles'), pts: [[6, 13.2], [12, 25.3], [18, 33.5], [24, 38.9], [32, 43.5], [42, 46.7], [54, 48.5], [68, 49.4], [82, 49.8], [96, 49.9]] },
      ],
    },
    parts: [
      P('Fijner mesh', 'Finer mesh', 'Je rekent hetzelfde onderdeel nog eens met kleinere stukjes rond de piek.', 'You run the same part again with smaller pieces around the peak.'),
      P('Blijft klimmen', 'Keeps climbing', 'De spanning in de piek heeft geen eindwaarde. Het getal zegt iets over het model.', 'The stress in the peak has no final value. The number is about the model.'),
      P('Stabiliseert', 'Settles', 'De uitkomst verandert nauwelijks meer. Die spanning zit echt in het onderdeel.', 'The result hardly changes any more. That stress is really in the part.'),
    ],
    work: L('Een leverancier toont een rode plek onder een puntlast. Vraag wat er met het getal gebeurde toen ze het mesh fijner maakten.', 'A supplier shows a red spot under a point load. Ask what happened to the number when they refined the mesh.'),
  },

  // EN 10204 types 2.1, 2.2, 3.1, 3.2. https://www.vanleeuwen.com/services/testing-and-material-inspections/en10204
  // Opened 2026-12-29.
  'eng.mechanics.traceability.docs': {
    shape: 'stairs',
    name: L('De keuringsdocumenten', 'The inspection documents'),
    by: L('Europese norm EN 10204', 'European standard EN 10204'),
    source: 'https://www.vanleeuwen.com/services/testing-and-material-inspections/en10204',
    alt: L('Een trap van vier documenten: 2.1, 2.2, 3.1 en 3.2. Elke trede geeft meer zekerheid dan de vorige.', 'A staircase of four documents: 2.1, 2.2, 3.1 and 3.2. Each step gives more certainty than the one below.'),
    draw: { steps: [
      { mark: '2.1', label: L('verklaring', 'declaration'), sub: L('geen uitslagen', 'no results') },
      { mark: '2.2', label: L('testrapport', 'test report'), sub: L('routinecontroles', 'routine tests') },
      { mark: '3.1', label: L('certificaat', 'certificate'), sub: L('van de partij zelf', 'of the batch itself'), on: true },
      { mark: '3.2', label: L('certificaat', 'certificate'), sub: L('tweede keurder', 'second inspector') },
    ] },
    parts: [
      P('Verklaring', 'Declaration', 'De maker zegt dat het klopt met de order. Er staan geen uitslagen bij.', 'The maker says it matches the order. There are no results with it.'),
      P('Testrapport', 'Test report', 'Uitslagen van routinecontroles bij de maker, niet per se van wat jij krijgt.', 'Results of routine tests at the maker, not necessarily of what you get.'),
      P('Certificaat', 'Certificate', 'Uitslagen van de partij zelf. Bij 3.2 tekent ook een tweede keurder: van de koper of onafhankelijk.', 'Results of the batch itself. With 3.2 a second inspector signs too: the buyer’s or an independent one.'),
    ],
    work: L('Een monteur last een leuning en krijgt er een 2.2 bij. Voor een leuning kan dat genoeg zijn; vraag wat de order eist.', 'A fitter welds a handrail and gets a 2.2 with the steel. For a handrail that may be enough; ask what the order requires.'),
  },

  // Fatigue fracture faces: beach marks from the start, a final zone that broke at once; ratchet marks between several
  // starts (lesson text). https://en.wikipedia.org/wiki/Fatigue_(material) (beach marks) opened 2026-12-29.
  // The critical crack size follows from the load and the toughness of the steel: MIT 2.002, lecture 20,
  // https://www.ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/ opened 2026-12-29.
  'eng.mechanics.fracture.fatigue': {
    shape: 'fracfaces',
    name: L('Twee vermoeiingsbreuken', 'Two fatigue fractures'),
    own: true,
    alt: L('Twee ronde breukvlakken. Links een startpunt met rustlijnen en een kleine restbreuk, rechts trapjes rondom en een grote restbreuk.', 'Two round fracture faces. Left one start with beach marks and a small final zone, right steps all round and a large one.'),
    draw: {
      left: { name: L('kleine restbreuk', 'small final zone'), note: L('rustlijnen', 'beach marks') },
      right: { name: L('grote restbreuk', 'large final zone'), note: L('ratchetlijnen', 'ratchet marks') },
      rest: L('restbreuk', 'final zone'),
    },
    parts: [
      P('Rustlijnen', 'Beach marks', 'Bogen die de scheur achterliet. Ze wijzen als kringen terug naar het startpunt.', 'Arcs the crack left behind. Like ripples they point back to the start.'),
      P('Ratchetlijnen', 'Ratchet marks', 'Trapjes aan de rand, waar twee scheuren die apart begonnen elkaar ontmoeten.', 'Little steps on the rim, where two cracks that started apart meet.'),
      P('Restbreuk', 'Final zone', 'Het stuk dat het tot het laatst volhield. Dat brak in één keer.', 'The piece that held out to the end. It broke all at once.'),
      P('Kleine restbreuk, grote restbreuk', 'Small final zone, large final zone', 'Groot wijst op een zware last. Taai staal houdt wel langer vol dan bros staal.', 'Large points to a heavy load. Tough steel does hold out longer than brittle steel.'),
    ],
    work: L('Na een breuk wil iemand de vlakken schoonborstelen voor een mooie foto. Houd hem tegen: de lijnen zijn het bewijs.', 'After a break someone wants to brush the faces clean for a nice photo. Stop him: the lines are the evidence.'),
  },

  // Stress range, amplitude and mean: definitions of the lesson. Fatigue (material), opened 2026-12-29.
  'eng.mechanics.snlife.range': {
    shape: 'duo',
    name: L('De spanningscyclus', 'The stress cycle'),
    own: true,
    alt: L('Een golvende lijn rond een middenlijn. De hoogte van top tot dal is de wijdte, de helft daarvan de amplitude.', 'A wave around a middle line. The height from peak to trough is the range, half of that the amplitude.'),
    draw: {
      x: L('tijd', 'time'), y: L('spanning', 'stress'),
      lines: [{ pts: [[0, 55], [2, 63.3], [4, 70.9], [6, 76.8], [8, 80.7], [10, 82], [12, 80.7], [14, 76.8], [16, 70.9], [18, 63.3], [20, 55], [22, 46.7], [24, 39.1], [26, 33.2], [28, 29.3], [30, 28], [32, 29.3], [34, 33.2], [36, 39.1], [38, 46.7], [40, 55], [42, 63.3], [44, 70.9], [46, 76.8], [48, 80.7], [50, 82]] }],
      level: { y: 55, label: L('middenspanning', 'mean stress'), right: true, below: true },
      spans: [{ x: 74, from: 55, to: 82, label: L('amplitude', 'amplitude'), width: 66 }, { x: 55, from: 28, to: 82, label: L('wijdte', 'range'), width: 50, dy: 48 }],
    },
    parts: [
      P('Wijdte', 'Range', 'Van het laagste tot het hoogste punt van de spanning in de tijd. Voor lassen telt vooral dit.', 'From the lowest to the highest point of the stress over time. For welds this counts most.'),
      P('Amplitude', 'Amplitude', 'De helft van de wijdte: hoe ver de spanning van het midden afwijkt.', 'Half the range: how far the stress moves from the middle.'),
      P('Middenspanning', 'Mean stress', 'De hoogte waar de golf omheen beweegt.', 'The height the wave moves around.'),
    ],
    work: L('Een klant geeft alleen de hoogste spanning door. Vraag ook naar de laagste, want zonder die twee ken je de wijdte niet.', 'A customer gives only the highest stress. Ask for the lowest too, because without both you do not know the range.'),
  },

  // Weld toe: notch, residual stress and small flaws (lesson text). The weld transition as a fatigue spot:
  // https://en.wikipedia.org/wiki/Fatigue_(material), opened 2026-12-29.
  'eng.mechanics.weldfatigue.weak': {
    shape: 'weldtoe',
    name: L('De lasteen', 'The weld toe'),
    own: true,
    alt: L('Een staande plaat op een liggende, met een las aan weerszijden. Aan de rand van de las begint een scheur de plaat in.', 'An upright plate on a flat one, welded both sides. At the edge of the weld a crack starts into the plate.'),
    draw: { toe: L('lasteen', 'weld toe'), weld: L('las', 'weld'), pull: L('wisselende trek', 'changing pull'), crack: L('scheur', 'crack'), plate: L('plaat', 'plate') },
    parts: [
      P('Lasteen', 'Weld toe', 'Hier gaat de las over in de plaat. De vorm verandert plotseling en de spanning hoopt op.', 'Here the weld meets the plate. The shape changes suddenly and stress piles up.'),
      P('Restspanning', 'Residual stress', 'Bij het afkoelen krimpt de las en blijft hij aan zijn omgeving trekken.', 'As it cools the weld shrinks and keeps pulling on what is around it.'),
      P('Kleine fouten', 'Small flaws', 'Met een foutje op die plek hoeft een scheur niet eerst te ontstaan.', 'With a flaw in that spot a crack does not have to form first.'),
      P('Wisselende trek', 'Changing pull', 'Elke trilling trekt de scheur een stukje verder de plaat in.', 'Every vibration pulls the crack a little further into the plate.'),
    ],
    work: L('Een lasser wil een gescheurde beugel dichtlassen en klaar. Vraag wat er aan de vorm bij de teen of aan de spanning verandert.', 'A welder wants to weld a cracked bracket shut and be done. Ask what changes about the shape at the toe or the stress.'),
  },

  // Galvanic corrosion: the less noble metal is the anode and corrodes; an electrolyte and contact are needed.
  // https://en.wikipedia.org/wiki/Galvanic_corrosion opened 2026-12-29.
  'eng.mechanics.materials.galvanic': {
    shape: 'twometals',
    name: L('Twee metalen als batterij', 'Two metals as a battery'),
    own: true,
    alt: L('Twee metalen tegen elkaar onder een laagje water. Elektronen gaan van het minder edele naar het edele, en het minder edele lost op.', 'Two metals touching under a film of water. Electrons go from the less noble to the noble one, and the less noble one dissolves.'),
    draw: { base: L('minder edel', 'less noble'), noble: L('edeler', 'more noble'), water: L('water', 'water'), current: L('elektronen', 'electrons'), eaten: L('lost op', 'dissolves'), kept: L('blijft heel', 'stays whole') },
    parts: [
      P('Contact', 'Contact', 'De twee metalen raken elkaar, zodat elektronen van de een naar de ander kunnen.', 'The two metals touch, so electrons can pass from one to the other.'),
      P('Water', 'Water', 'Vocht sluit de kring. Houd je de plek droog, dan stopt het.', 'Moisture closes the circuit. Keep the spot dry and it stops.'),
      P('Minder edel', 'Less noble', 'Dit metaal geeft elektronen af en lost op, bijvoorbeeld zink of aluminium.', 'This metal gives up electrons and dissolves, for example zinc or aluminium.'),
      P('Edeler', 'More noble', 'Dit metaal blijft heel zolang het andere er is.', 'This metal stays whole as long as the other is there.'),
    ],
    work: L('Een koperen leiding rust op een verzinkte beugel in een vochtige kelder. Het zink gaat eraan. Vraag om een isolerende strip ertussen.', 'A copper pipe rests on a galvanised bracket in a damp cellar. The zinc will go. Ask for an insulating strip between them.'),
  },

  // Ashby plot: materials placed by two properties on log scales, a straight line for an equal index.
  // https://en.wikipedia.org/wiki/Material_selection opened 2026-12-29. The patches are our own sketch.
  'eng.mechanics.selection.function': {
    shape: 'chartblobs',
    name: L('De materiaalkaart van Ashby', 'Ashby’s materials chart'),
    by: L('Michael Ashby, Cambridge', 'Michael Ashby, Cambridge'),
    source: 'https://en.wikipedia.org/wiki/Material_selection',
    alt: L('Een grafiek met dichtheid naar rechts en sterkte omhoog. Kunststof, composiet, aluminium en staal liggen als vlekken verspreid.', 'A chart with density to the right and strength upwards. Plastics, composites, aluminium and steel lie as separate patches.'),
    draw: { x: L('dichtheid', 'density'), y: L('sterkte', 'strength'), guide: L('gelijke sterkte per kg', 'equal strength per kg'), groups: [
      { name: L('kunststof', 'plastics'), at: [72, 188], size: [46, 26] },
      { name: L('composiet', 'composites'), at: [112, 72], size: [48, 28] },
      { name: L('aluminium', 'aluminium'), at: [172, 122], size: [42, 24] },
      { name: L('staal', 'steel'), at: [252, 74], size: [34, 40] },
    ] },
    parts: [
      P('Twee assen', 'Two axes', 'Dichtheid en sterkte, allebei op een schaal waar elke stap tien keer zo groot is.', 'Density and strength, both on a scale where each step is ten times larger.'),
      P('Vlekken', 'Patches', 'Elke familie, zoals kunststof, composiet, aluminium of staal, heeft een eigen gebied. Dit is een schets.', 'Each family, such as plastics, composites, aluminium or steel, has its own area. This is a sketch.'),
      P('Lijn', 'Line', 'De lijn van gelijke sterkte per kg. Wat erboven ligt, doet het beter.', 'The line of equal strength per kg. Whatever lies above it does better.'),
      P('Daarna', 'Then', 'De kaart maakt een korte lijst. Maakbaarheid, levering en prijs komen erna.', 'The chart makes a short list. Making it, supply and price come next.'),
    ],
    work: L('Een grijper moet lichter. Zoek linksboven, en vraag daarna of jouw werkplaats dat materiaal kan bewerken.', 'A gripper has to get lighter. Look top left, then ask whether your shop can work that material.'),
  },
};

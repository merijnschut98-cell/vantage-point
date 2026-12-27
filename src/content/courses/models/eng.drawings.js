// Model cards of eng.drawings: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.drawings.views.projection': {
    shape: 'projection',
    name: L('Europese en Amerikaanse projectie', 'First and third-angle projection'),
    // ISO 5456-2 covers the methods and their symbol; both come from Monge's descriptive geometry.
    source: 'https://en.wikipedia.org/wiki/Multiview_orthographic_projection',
    by: L('Vastgelegd in ISO 5456-2', 'Set out in ISO 5456-2'),
    alt: L('Hetzelfde onderdeel twee keer. Europees: bovenaanzicht onder het vooraanzicht. Amerikaans: erboven. Ernaast telkens het kegelsymbool, met de cirkels rechts of links.', 'The same part twice. First angle: top view below the front view. Third angle: above it. Beside each the cone symbol, circles right or left.'),
    draw: {
      front: L('vooraanzicht', 'front view'), top: L('bovenaanzicht', 'top view'),
      ways: [{ angle: 1, name: L('Europese projectie', 'first-angle') }, { angle: 3, name: L('Amerikaanse projectie', 'third-angle') }],
    },
    parts: [
      P('Europese projectie', 'First-angle', 'Je kijkt van boven en je tekent wat je ziet onder het vooraanzicht.', 'You look from above and you draw what you see below the front view.'),
      P('Amerikaanse projectie', 'Third-angle', 'Je kijkt van boven en je tekent wat je ziet boven het vooraanzicht.', 'You look from above and you draw what you see above the front view.'),
      P('Kegelsymbool', 'Cone symbol', 'Het toont een afgeknotte kegel van opzij en van voren. De plek van de cirkels verraadt de regel.', 'A cut-off cone, seen from the side and from the end. Where the circles stand gives the rule.'),
    ],
    work: L('Krijg je een tekening van een Amerikaanse leverancier, kijk dan eerst naar dit symbool. Pas daarna weet je van welke kant elk aanzicht is getekend.', 'When a drawing comes from an American supplier, look at this symbol first. Only then do you know from which side each view is drawn.'),
  },

  'eng.drawings.gdt.frame': {
    shape: 'frame',
    name: L('Het tolerantiekader', 'The feature control frame'),
    // The frame holds symbol, tolerance value, modifiers and datums; ASME Y14.5 and ISO 1101.
    source: 'https://en.wikipedia.org/wiki/Geometric_dimensioning_and_tolerancing',
    by: L('Vastgelegd in ISO 1101 en ASME Y14.5', 'Set out in ISO 1101 and ASME Y14.5'),
    alt: L('Een kader met een boogje, 0,2 en de letters A, B en C. Daaronder de drie stukken los: symbool, tolerantie en referenties.', 'A frame with a half circle, 0.2 and the letters A, B and C. Below it the three pieces apart: symbol, tolerance and datums.'),
    draw: {
      value: 0.2, datums: ['A', 'B', 'C'],
      names: [L('symbool', 'symbol'), L('tolerantie', 'tolerance'), L('referenties', 'datums')],
      notes: [L('welke eis je stelt', 'what you demand'), L('breedte van de zone', 'width of the zone'), L('vanwaar je meet', 'where you measure from')],
    },
    parts: [
      P('Symbool', 'Symbol', 'Het zegt welke eis je stelt. Dit boogje is het profiel: het vlak blijft binnen een band.', 'It says what you demand. This half circle means profile: the surface stays inside a band.'),
      P('Tolerantie', 'Tolerance', 'Het getal is de breedte van de zone, hier die band van 0,2 mm rond de ideale vorm.', 'The number is the width of the zone, here that 0.2 mm band around the ideal shape.'),
      P('Referenties', 'Datums', 'De letters zeggen vanwaar je meet. Eerst komt A aan de beurt, daarna B en dan C.', 'The letters say where you measure from. A comes first, then B and then C.'),
    ],
    work: L('Zo lees je dit kader hardop: dit vlak mag in een band van 0,2 mm liggen, gemeten vanaf A, B en C. Vraag de engineer welke vlakken dat zijn.', 'Read this frame aloud like this: this surface may lie in a band of 0.2 mm, measured from A, B and C. Ask the engineer which faces those are.'),
  },

  'eng.drawings.sis.layers': {
    shape: 'rings',
    name: L('Lagen van bescherming', 'Layers of protection'),
    // The layers in order, with CCPS's book on layer of protection analysis (2001).
    source: 'https://en.wikipedia.org/wiki/Layers_of_protection_analysis',
    by: L('Uit de procesveiligheid; CCPS schreef erover in 2001', 'From process safety; CCPS wrote on it in 2001'),
    alt: L('Ringen om het proces, van binnen naar buiten: regeling, alarm, SIS en ontlasting.', 'Rings around the process, from the inside out: control, alarm, SIS and relief.'),
    draw: { rings: [L('proces', 'process'), L('regeling', 'control'), L('alarm', 'alarm'), L('SIS', 'SIS'), L('ontlasting', 'relief')] },
    parts: [
      P('Regeling', 'Control', 'De gewone regeling houdt het proces elke dag op zijn plek.', 'The normal control keeps the process in place every day.'),
      P('Alarm', 'Alarm', 'Lukt dat niet, dan waarschuwt een alarm en grijpt de operator in.', 'If that fails, an alarm warns and the operator steps in.'),
      P('SIS', 'SIS', 'Daarna sluit het instrumentele beveiligingssysteem zelf, met eigen sensoren en kleppen.', 'After that the safety instrumented system acts by itself, with its own sensors and valves.'),
      P('Ontlasting', 'Relief', 'Als laatste laat een veiligheidsklep de druk ontsnappen, zonder stroom of computer.', 'Last, a relief valve lets the pressure escape, without power or computer.'),
    ],
    work: L('Vraag bij een oven welke ringen eromheen staan en of ze los van elkaar werken. Ontwerpen, testen of overbruggen doet alleen wie ervoor is opgeleid.', 'At a furnace, ask which rings surround it and whether they work independently. Only people trained for it design, test or bypass any of them.'),
  },

  'eng.drawings.pid_control.windup': {
    shape: 'errorline',
    name: L('P, I en D op één lijn', 'P, I and D on one line'),
    own: true,
    alt: L('De afwijking daalt in de tijd. Bij nu: P is de hoogte, I het gekleurde vlak ervoor, D een stippellijn die de helling doortrekt.', 'The error falls over time. At now: P is the height, I the shaded area before it, D a dashed line that carries on the slope.'),
    draw: {
      points: [[0, 92], [8, 89], [16, 82], [24, 73], [32, 63], [40, 53], [48, 44], [55, 37]],
      error: L('afwijking', 'error'), time: L('tijd', 'time'), now: L('nu', 'now'),
      p: L('P: nu', 'P: now'), i: L('I: opgeteld', 'I: added up'), d: L('D: helling', 'D: slope'),
      setpoint: L('setpoint', 'setpoint'),
    },
    parts: [
      P('P: nu', 'P: now', 'De streep bij nu is de afwijking op dit moment. P reageert alleen daarop.', 'The line at now is the error at this moment. P reacts to that alone.'),
      P('I: opgeteld', 'I: added up', 'Het gekleurde vlak is alle afwijking van eerder bij elkaar. Zolang er iets bij komt, duwt I harder.', 'The shaded area is all the earlier error together. As long as more is added, I pushes harder.'),
      P('D: helling', 'D: slope', 'De stippellijn trekt de helling door. D ziet dat de afwijking snel daalt en remt alvast.', 'The dashed line carries on the slope. D sees that the error is falling fast and brakes early.'),
    ],
    work: L('Op een trend van een oven zie je deze lijn. P en I duwen nog, D houdt al tegen. Aan een draaiende regeling verzet alleen de regeltechnicus iets.', 'You see this line on the trend of a furnace. P and I still push, D already holds back. Only the control engineer changes a running loop.'),
  },

  'eng.drawings.change.steps': {
    shape: 'steps',
    name: L('Van ECR naar revisie', 'From ECR to new revision'),
    // ECO or ECN: what changes, why and when, approved before it is carried out.
    source: 'https://en.wikipedia.org/wiki/Engineering_change_order',
    by: L('Uit tekeningbeheer, geen vaste bedenker', 'From drawing control, no single author'),
    alt: L('Vier stappen onder elkaar: ECR, beoordeling, ECN en de nieuwe revisie.', 'Four steps, one below the other: ECR, assessment, ECN and the new revision.'),
    draw: {
      steps: [
        { label: L('ECR', 'ECR'), ask: L('wijzigingsverzoek', 'engineering change request') },
        { label: L('beoordeling', 'assessment'), ask: L('kosten, voorraad en risico', 'cost, stock and risk') },
        { label: L('ECN', 'ECN'), ask: L('wat verandert er, waarom en vanaf wanneer', 'what changes, why and from when') },
        { label: L('revisie', 'revision'), ask: L('vrij in het PDM-systeem', 'released in the PDM system') },
      ],
    },
    parts: [
      P('ECR', 'ECR', 'Dit is het wijzigingsverzoek. Iemand zegt wat er anders moet en waarom.', 'This is the change request. Someone says what should be different and why.'),
      P('Beoordeling', 'Assessment', 'Mensen kijken wat het verzoek kost, welke voorraad er ligt en wat er mis kan gaan.', 'People look at what the request costs, which stock exists and what could go wrong.'),
      P('ECN', 'ECN', 'Dit is het besluit: wat verandert er, waarom en vanaf wanneer. Sommige bedrijven zeggen ECO.', 'This is the decision: what changes, why and from when. Some companies call it an ECO.'),
      P('Revisie', 'Revision', 'De nieuwe tekening komt vrij en de oude vervalt, zodat er maar één geldt.', 'The new drawing is released and the old one becomes obsolete, so only one counts.'),
    ],
    work: L('Een operator wil een andere bocht in een beugel. Vraag of er al een ECR is. Tot de ECN er is, maakt iedereen de oude tekening.', 'An operator wants a different bend in a bracket. Ask whether there is an ECR yet. Until the ECN exists, everyone works to the old drawing.'),
  },

  'eng.drawings.dims.fits': {
    shape: 'fits',
    name: L('Passing: gat en as', 'Fits: hole and shaft'),
    // ISO 286 limits for 20 mm: H7 0/+21, g6 -20/-7, p6 +22/+35 micrometres (ANSI B4.2 preferred fits, the same limits).
    source: 'https://faculty.ksu.edu.sa/sites/default/files/2_-_n7h6_ansi_b4_2_fit.pdf',
    by: L('ISO 286, hier bij een maat van 20 mm', 'ISO 286, here for a 20 mm size'),
    alt: L('Twee keer gat H7 naast een as. As g6 ligt onder de nullijn, as p6 boven de zone van het gat.', 'Twice hole H7 beside a shaft. Shaft g6 lies below the zero line, shaft p6 above the zone of the hole.'),
    draw: {
      hole: { code: 'H7', low: 0, high: 21 },
      shafts: [{ code: 'g6', low: -20, high: -7, name: L('schuift', 'slides') }, { code: 'p6', low: 22, high: 35, name: L('persen', 'press') }],
      holeName: L('gat', 'hole'), shaftName: L('as', 'shaft'), unit: L('µm boven of onder 20 mm', 'µm above or below 20 mm'),
    },
    parts: [
      P('Gat H7', 'Hole H7', 'De lijn is 20 mm. De getallen zijn µm boven of onder 20 mm: 21 µm is 0,021 mm.', 'The line is 20 mm. Numbers are µm above or below 20 mm: 21 µm is 0.021 mm.'),
      P('As g6', 'Shaft g6', 'Deze as ligt helemaal onder de lijn. Hij is altijd kleiner dan het gat en schuift erin.', 'This shaft lies wholly below the line. It is always smaller than the hole and slides in.'),
      P('As p6', 'Shaft p6', 'Deze as ligt boven de zone van het gat. Hij is altijd dikker, dus persen is nodig.', 'This shaft lies above the hole zone. It is always thicker, so it takes a press.'),
    ],
    work: L('Een geperste bus draait los. Vraag welke passing op de tekening staat en wat de as meet: bij p6 is dat minstens 20,022 mm.', 'A pressed bush turns loose. Ask which fit the drawing gives and what the shaft measures: with p6 that is at least 20.022 mm.'),
  },

  'eng.drawings.sis.sif': {
    shape: 'steps',
    name: L('Veiligheidsfunctie (SIF)', 'Safety function (SIF)'),
    // Sensor, logic solver and final element, applied in process plants under IEC 61511.
    source: 'https://en.wikipedia.org/wiki/Safety_instrumented_system',
    by: L('IEC 61511, de norm voor procesfabrieken', 'IEC 61511, the standard for process plants'),
    alt: L('Drie stappen onder elkaar: de sensor ziet het niveau, de logica beslist, het eindelement sluit klep XV 103.', 'Three steps, one below the other: the sensor sees the level, the logic decides, the final element closes valve XV 103.'),
    draw: {
      steps: [
        { label: L('sensor', 'sensor'), ask: L('ziet hoog-hoog niveau', 'sees high-high level') },
        { label: L('logica', 'logic'), ask: L('beslist wat er moet gebeuren', 'decides what has to happen') },
        { label: L('eindelement', 'final element'), ask: L('sluit XV 103', 'closes XV 103') },
      ],
    },
    parts: [
      P('Sensor', 'Sensor', 'Hij meet of het misgaat. LSHH 102 is een niveauschakelaar die bij veel te hoog aanspreekt.', 'It measures whether things go wrong. LSHH 102 is a level switch that acts when far too high.'),
      P('Logica', 'Logic', 'Een aparte besturing ontvangt het signaal en beslist wat er moet gebeuren.', 'A separate controller receives the signal and decides what has to happen.'),
      P('Eindelement', 'Final element', 'Dit doet echt iets in de fabriek, vaak een klep die sluit of een motor die stopt.', 'This really does something in the plant, often a valve that closes or a motor that stops.'),
    ],
    work: L('Een team noemt de beveiliging getest, want de sensor gaf alarm. Vraag of de klep ook dichtging. Testen doet een opgeleide technicus volgens de procedure.', 'A team calls the trip tested because the sensor alarmed. Ask whether the valve also closed. A trained technician does the test, following the procedure.'),
  },

  'eng.drawings.sis.ce': {
    shape: 'causes',
    name: L('Cause-and-effectmatrix', 'Cause and effect matrix'),
    // IEC 62881:2018, the preview: causes and effects linked in a matrix, the relation in the intersection.
    source: 'https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec62881%7Bed1.0%7Db.pdf',
    by: L('Beschreven in IEC 62881', 'Described in IEC 62881'),
    alt: L('Tabel met drie oorzaken in de rijen en drie gevolgen in de kolommen, met kruisjes waar ze elkaar raken.', 'Table with three causes in the rows and three effects in the columns, with crosses where they meet.'),
    draw: {
      cause: L('oorzaak', 'cause'), effect: L('gevolg', 'effect'),
      rows: [{ tag: 'TSHH 301', what: L('te heet', 'too hot') }, { tag: 'FSLL 302', what: L('te weinig stroming', 'too little flow') }, { tag: 'LSHH 102', what: L('hoog-hoog niveau', 'high-high level') }],
      cols: [{ tag: 'XV 103', what: L('sluiten', 'close') }, { tag: 'P-101', what: L('stoppen', 'stop') }, { tag: 'BR-201', what: L('uit', 'off') }],
      marks: [[0, 0], [0, 2], [1, 1], [1, 2], [2, 0]],
    },
    parts: [
      P('Rij', 'Row', 'Elke rij is een oorzaak: iets gevaarlijks dat een sensor ziet, zoals te heet of te weinig stroming.', 'Each row is a cause: something dangerous a sensor sees, such as too hot or too little flow.'),
      P('Kolom', 'Column', 'Elke kolom is een gevolg: wat de fabriek dan vanzelf doet, zoals een klep sluiten.', 'Each column is an effect: what the plant then does by itself, such as closing a valve.'),
      P('Kruisje', 'Cross', 'Een X zegt dat die oorzaak dat gevolg geeft. Een leeg vak zegt dat er niets gebeurt.', 'An X says that this cause gives that effect. An empty box says that nothing happens.'),
    ],
    work: L('Lees de kolom van brander BR-201: te heet en te weinig stroming zetten hem allebei uit. Zie je een fout, meld die. Wijzigen doet engineering via MOC.', 'Read the column of burner BR-201: too hot and too little flow both switch it off. If you see an error, report it. Engineering changes it through MOC.'),
  },

  'eng.drawings.tuning.bump': {
    shape: 'bumpstep',
    name: L('De staptest', 'The bump test'),
    // Process gain, dead time and the time constant at 63.2% of the change: the first-order model of the step response.
    source: 'https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller',
    by: L('Uit de regeltechniek, geen vaste bedenker', 'From control engineering, no single author'),
    alt: L('Boven stapt de uitgang omhoog. Onder wacht de PV de dode tijd en stijgt dan in een bocht; na de tijdconstante is 63% bereikt.', 'Above, the output steps up. Below, the PV waits the dead time and then rises in a curve; after the time constant it is at 63%.'),
    draw: {
      step: 5, gain: 1.6, dead: 10, tau: 20, start: 10, duration: 100,
      output: L('uitgang', 'output'), pv: L('PV', 'PV'), deadName: L('dode tijd', 'dead time'), tauName: L('tijdconstante', 'time constant'),
      gainName: L('procesversterking', 'process gain'),
    },
    parts: [
      P('Dode tijd', 'Dead time', 'Na de stap gebeurt er eerst niets. Dat duurt hier 10 seconden.', 'After the step nothing happens at first. Here that takes 10 seconds.'),
      P('Tijdconstante', 'Time constant', 'Vanaf het eerste bewegen tot 63% van de hele verandering. Hier is dat 20 seconden.', 'From the first movement to 63% of the whole change. Here that is 20 seconds.'),
      P('Procesversterking', 'Process gain', 'De PV stijgt 8% bij een stap van 5%. Delen geeft 1,6.', 'The PV rises 8% on a step of 5%. Dividing gives 1.6.'),
    ],
    work: L('Vraag bij nieuwe instellingen uit welke staptest ze komen en wat deze drie getallen waren. Zo’n test op een draaiende fabriek doet alleen de regeltechnicus, met de operator.', 'For new settings, ask which bump test they come from and what these three numbers were. Only the control engineer, with the operator, runs such a test on a live plant.'),
  },
};

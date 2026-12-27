// Model cards of eng.drawings: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.drawings.views.projection': {
    shape: 'projection',
    name: L('Europese en Amerikaanse projectie', 'First and third-angle projection'),
    // ISO 5456-2:1996, 5.1 and 5.2 with figures 4 and 7, read in full in the identical Indian standard: the place of each view and both symbols.
    source: 'https://law.resource.org/pub/in/bis/S01/is.15021.2.2001.pdf',
    by: L('Vastgelegd in ISO 5456-2', 'Set out in ISO 5456-2'),
    alt: L('Hetzelfde onderdeel twee keer. Europees: bovenaanzicht onder het vooraanzicht. Amerikaans: erboven. Ernaast telkens het kegelsymbool, met de cirkels rechts of links.', 'The same part twice. First angle: top view below the front view. Third angle: above it. Beside each the cone symbol, circles right or left.'),
    draw: {
      front: L('vooraanzicht', 'front view'), top: L('bovenaanzicht', 'top view'),
      ways: [{ angle: 1, name: L('Europese projectie', 'first-angle') }, { angle: 3, name: L('Amerikaanse projectie', 'third-angle') }],
    },
    parts: [
      P('Europese projectie', 'First-angle', 'Het bovenaanzicht staat onder het vooraanzicht, alsof je het onderdeel naar je toe kantelt.', 'The top view stands below the front view, as if you tip the part towards you.'),
      P('Amerikaanse projectie', 'Third-angle', 'Het bovenaanzicht staat boven het vooraanzicht, alsof je het deksel van een glazen doos openklapt.', 'The top view stands above the front view, as if you open the lid of a glass box.'),
      P('Kegelsymbool', 'Cone symbol', 'Een kegel van opzij en van voren. Wijst de smalle kant naar de cirkels, dan is het Amerikaans.', 'A cone from the side and the end. If the narrow side faces the circles, it is third-angle.'),
    ],
    work: L('Een tekening komt van een Amerikaanse leverancier. Zoek eerst het kegelsymbool in de stempel. Pas dan weet je of het aanzicht boven het vooraanzicht de bovenkant of de onderkant laat zien.', 'A drawing comes from an American supplier. First find the cone symbol in the title block. Only then do you know whether the view above the front view shows the top or the bottom.'),
  },

  'eng.drawings.gdt.frame': {
    shape: 'frame',
    name: L('Het tolerantiekader', 'The feature control frame'),
    // The order from left to right: symbol, tolerance value, then the datums, first one first. The standards themselves were not opened.
    source: 'https://www.gdandtbasics.com/feature-control-frame/',
    by: L('Gebruikt in de normen van ISO en ASME', 'Used in the ISO and ASME standards'),
    alt: L('Een kader met een boogje, 0,2 en de letters A, B en C. Daaronder de drie stukken los: symbool, tolerantie en referenties.', 'A frame with a half circle, 0.2 and the letters A, B and C. Below it the three pieces apart: symbol, tolerance and datums.'),
    draw: {
      value: 0.2, datums: ['A', 'B', 'C'],
      names: [L('symbool', 'symbol'), L('tolerantie', 'tolerance'), L('referenties', 'datums')],
      notes: [L('welke eis je stelt', 'what you demand'), L('breedte van de zone', 'width of the zone'), L('waar je vanaf meet', 'what you measure from')],
    },
    parts: [
      P('Symbool', 'Symbol', 'Het zegt welke eis je stelt. Dit boogje betekent profiel: het vlak blijft binnen een band.', 'It says what you demand. This half circle means profile: the surface stays inside a band.'),
      P('Tolerantie', 'Tolerance', 'Het getal is de breedte van de zone, hier die band van 0,2 mm rond de ideale vorm.', 'The number is the width of the zone, here that 0.2 mm band around the ideal shape.'),
      P('Referenties', 'Datums', 'Elke letter is een vlak van het onderdeel waar je vanaf meet. Hun volgorde staat vast.', 'Each letter says what you measure from: a face of the part. Their order is fixed.'),
    ],
    work: L('Zo lees je dit kader hardop: dit vlak moet binnen een band van 0,2 mm liggen, gemeten vanaf A, B en C. Vraag de engineer welke vlakken dat op het echte onderdeel zijn.', 'Read this frame aloud like this: this surface must lie inside a band of 0.2 mm, measured from A, B and C. Ask the engineer which faces of the real part those are.'),
  },

  'eng.drawings.sis.layers': {
    shape: 'rings',
    name: L('Lagen van bescherming', 'Layers of protection'),
    // The layers in order, with CCPS's book on layer of protection analysis (2001).
    source: 'https://en.wikipedia.org/wiki/Layers_of_protection_analysis',
    by: L('Uit de procesveiligheid; CCPS, 2001', 'From process safety; CCPS, 2001'),
    alt: L('Ringen om het proces, van binnen naar buiten: regeling, alarm, SIS en ontlasting.', 'Rings around the process, from the inside out: control, alarm, SIS and relief.'),
    draw: { rings: [L('proces', 'process'), L('regeling', 'control'), L('alarm', 'alarm'), L('SIS', 'SIS'), L('ontlasting', 'relief')] },
    parts: [
      P('Regeling', 'Control', 'De gewone regeling houdt het proces elke dag op zijn plek.', 'The normal control keeps the process in place every day.'),
      P('Alarm', 'Alarm', 'Lukt dat niet, dan gaat een alarm af en grijpt de operator in.', 'If that fails, an alarm goes off and the operator steps in.'),
      P('SIS', 'SIS', 'Reageert niemand, dan grijpt een aparte beveiliging vanzelf in, met eigen sensoren en kleppen.', 'If nobody responds, a separate protection acts by itself, with its own sensors and valves.'),
      P('Ontlasting', 'Relief', 'Als laatste laat een veiligheidsklep de druk ontsnappen. Die werkt zonder stroom of computer.', 'Last, a relief valve lets the pressure escape. It works without power or computer.'),
    ],
    work: L('Vraag bij een oven welke ringen eromheen staan en of ze los van elkaar werken. Alleen opgeleide mensen ontwerpen, testen of overbruggen ze.', 'At a furnace, ask which rings surround it and whether they work independently. Only people trained for it design, test or bypass any of them.'),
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
      P('P: nu', 'P: now', 'De rechte streep bij nu laat zien hoe groot de afwijking nu is. P reageert alleen daarop.', 'The upright line at now shows how big the error is now. P reacts to that alone.'),
      P('I: opgeteld', 'I: added up', 'Het vlak telt alle eerdere afwijking op. Kan de klep niet verder, dan groeit het door: windup.', 'The area adds up all earlier error. If the valve can go no further, it still grows: windup.'),
      P('D: helling', 'D: slope', 'De stippellijn trekt de helling door. D ziet dat de afwijking snel daalt en remt alvast.', 'The dashed line carries on the slope. D sees that the error is falling fast and brakes early.'),
    ],
    work: L('Een oven warmt op met de klep helemaal open en schiet daarna ver door. Vraag de regeltechnicus of anti-windup aanstaat. Alleen die verzet iets aan een draaiende regeling.', 'A furnace heats up with the valve fully open and then overshoots a long way. Ask the control engineer whether anti-windup is on. Only that engineer changes a running loop.'),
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
      P('Beoordeling', 'Assessment', 'Een team kijkt naar de kosten, de voorraad en het risico.', 'A team looks at the cost, the stock and the risk.'),
      P('ECN', 'ECN', 'Dit is het besluit: wat verandert er, waarom en vanaf wanneer. Sommige bedrijven zeggen ECO.', 'This is the decision: what changes, why and from when. Some companies say ECO.'),
      P('Revisie', 'Revision', 'De nieuwe tekening komt vrij en de oude vervalt, zodat er maar één geldt.', 'The new drawing is released and the old one expires, so only one counts.'),
    ],
    work: L('Een operator wil een andere bocht in een beugel. Vraag of er al een wijzigingsverzoek ligt. Tot de nieuwe revisie geldt, maakt iedereen de beugel volgens de oude tekening.', 'An operator wants another bend in a bracket. Ask whether there is a change request yet. Until the new revision applies, everyone makes the bracket to the old drawing.'),
  },

  'eng.drawings.dims.fits': {
    shape: 'fits',
    name: L('Passing: gat en as', 'Fits: hole and shaft'),
    // Row 20 mm of the preferred fits in ANSI B4.2, which uses the ISO 286 limits: hole 20.000 to 20.021, g6 19.980 to 19.993, p6 20.022 to 20.035.
    source: 'https://faculty.ksu.edu.sa/sites/default/files/2_-_n7h6_ansi_b4_2_fit.pdf',
    by: L('ISO 286, hier bij een maat van 20 mm', 'ISO 286, here for a 20 mm size'),
    alt: L('Twee keer gat H7 naast een as. As g6 ligt onder de nullijn, as p6 boven de zone van het gat.', 'Twice hole H7 beside a shaft. Shaft g6 lies below the zero line, shaft p6 above the zone of the hole.'),
    draw: {
      hole: { code: 'H7', low: 0, high: 21 },
      shafts: [{ code: 'g6', low: -20, high: -7, name: L('schuift', 'slides') }, { code: 'p6', low: 22, high: 35, name: L('geperst', 'pressed in') }],
      holeName: L('gat', 'hole'), shaftName: L('as', 'shaft'), unit: L('µm boven of onder 20 mm', 'µm above or below 20 mm'),
    },
    parts: [
      P('Gat H7', 'Hole H7', 'De lijn is 20 mm. De getallen zijn µm boven of onder 20 mm: duizendsten van een millimeter.', 'The line is 20 mm. Numbers are µm above or below 20 mm: thousandths of a millimetre.'),
      P('As g6', 'Shaft g6', 'Deze as is altijd kleiner dan het gat, dus hij schuift erin. Dat heet een losse passing.', 'This shaft is always smaller than the hole, so it slides in. That is a clearance fit.'),
      P('As p6', 'Shaft p6', 'Deze as is altijd dikker dan het gat, dus persen is nodig. Dat heet een perspassing.', 'This shaft is always thicker than the hole, so it takes a press. That is an interference fit.'),
    ],
    work: L('Een tandwiel dat op een as geperst is, draait los. Vraag welke passing op de tekening staat en wat de as echt meet. Bij p6 is dat minstens 20,022 mm.', 'A gear that was pressed onto a shaft turns loose. Ask which fit is on the drawing and what the shaft really measures. With p6 that is at least 20.022 mm.'),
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
      P('Sensor', 'Sensor', 'Hij ziet dat het misgaat. LSHH 102 is een schakelaar die omgaat bij een veel te hoog niveau.', 'It sees that something is wrong. LSHH 102, a level switch, acts when the level is far too high.'),
      P('Logica', 'Logic', 'Een aparte besturing, los van de gewone regeling, krijgt het signaal en beslist wat er moet gebeuren.', 'A separate controller, apart from the normal control, gets the signal and decides what has to happen.'),
      P('Eindelement', 'Final element', 'Dit grijpt echt in, vaak met een klep die sluit of een motor die stopt.', 'This really steps in, often with a valve that closes or a motor that stops.'),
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
      P('Kruisje', 'Cross', 'Een X zegt dat die oorzaak dat gevolg geeft. Een leeg vak zegt dat die twee niet verbonden zijn.', 'An X says that this cause gives that effect. An empty box says the two are not linked.'),
    ],
    work: L('Lees de rij TSHH 301: wordt het te heet, dan sluit klep XV 103 en gaat brander BR-201 uit. Zie je een fout, meld die dan. Alleen engineering wijzigt de matrix, na een formele review.', 'Read the row TSHH 301: if it gets too hot, valve XV 103 closes and burner BR-201 goes off. If you see an error, report it. Only engineering changes the matrix, after a formal review.'),
  },

  'eng.drawings.tuning.bump': {
    shape: 'bumpstep',
    name: L('De staptest', 'The bump test'),
    // Dead time until the first clear response, time constant from there to 63% of the total change, gain as how far the PV moves.
    source: 'https://controlguru.com/?p=74',
    by: L('Uit de regeltechniek, geen vaste bedenker', 'From control engineering, no single author'),
    alt: L('Boven stapt de uitgang omhoog. Onder wacht de PV de dode tijd en stijgt dan in een bocht; na de tijdconstante is 63% bereikt.', 'Above, the output steps up. Below, the PV waits the dead time and then rises in a curve; after the time constant it is at 63%.'),
    draw: {
      step: 5, gain: 1.6, dead: 10, tau: 20, start: 10, duration: 100,
      output: L('uitgang', 'output'), pv: L('PV', 'PV'), deadName: L('dode tijd', 'dead time'), tauName: L('tijdconstante', 'time constant'),
      gainName: L('procesversterking', 'process gain'),
    },
    parts: [
      P('Dode tijd', 'Dead time', 'Na de stap van de uitgang gebeurt er eerst niets. Dat duurt hier 10 seconden.', 'After the step of the output nothing happens at first. Here that takes 10 seconds.'),
      P('Tijdconstante', 'Time constant', 'Zo lang duurt het vanaf de eerste beweging tot 63% van de verandering. Hier is dat 20 seconden.', 'This is the time from the first movement to 63% of the change. Here that is 20 seconds.'),
      P('Procesversterking', 'Process gain', 'De PV (de gemeten waarde) stijgt 8% bij een stap van 5%. Delen geeft 1,6.', 'The PV (the measured value) rises 8% on a step of 5%. Dividing gives 1.6.'),
    ],
    work: L('Vraag bij nieuwe instellingen uit welke staptest ze komen en wat deze drie getallen waren. Zo’n test op een draaiende fabriek doet alleen de regeltechnicus, met de operator.', 'For new settings, ask which bump test they come from and what these three numbers were. Only the control engineer, with the operator, runs such a test on a live plant.'),
  },
};

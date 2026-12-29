// Model cards of eng.switchgear: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.switchgear.safety.rules': {
    shape: 'steps',
    name: L('De vijf veiligheidsregels', 'The five safety rules'),
    // The page lists the five rules in this order and names DIN EN 50110-1; the standard itself was not opened.
    source: 'https://www.dehn-international.com/en/work-according-five-safety-rules',
    by: L('Uit de Europese norm EN 50110', 'From the European standard EN 50110'),
    alt: L('Vijf stappen onder elkaar in vaste volgorde: vrijschakelen, beveiligen, meten, aarden en kortsluiten, afschermen.', 'Five steps in a fixed order: disconnect, secure, verify, earth and short-circuit, protect.'),
    draw: {
      steps: [
        { label: L('Vrijschakelen', 'Disconnect'), ask: L('aan alle kanten waar spanning vandaan kan komen', 'on all sides power can come from') },
        { label: L('Beveiligen', 'Secure'), ask: L('tegen herinschakelen, met een slot en een label', 'against reconnection, with a lock and a tag') },
        { label: L('Meten', 'Verify'), ask: L('spanningsloosheid vaststellen, met een spanningzoeker', 'that it is dead, with a tester') },
        { label: L('Aarden en kortsluiten', 'Earth and short-circuit'), ask: L('alle aders aan elkaar en aan de aarde', 'all phases to each other and to earth') },
        { label: L('Afschermen', 'Protect'), ask: L('delen in de buurt die nog onder spanning staan', 'against adjacent live parts') },
      ],
    },
    parts: [
      P('Wie', 'Who', 'Alleen opgeleide mensen die hun werkgever schriftelijk aanwijst. De regels kennen is niet genoeg.', 'Only trained people whom their employer appoints in writing. Knowing the rules is not enough.'),
      P('Meten', 'Verify', 'De spanningzoeker wordt ervoor en erna getest. Een kapotte meldt ook geen spanning.', 'The tester itself is tested before and after. A broken one shows no voltage either.'),
      P('Aarden en kortsluiten', 'Earth and short-circuit', 'De monteur legt alle aders aan elkaar en aan de aarde. Vóór het meten is dat levensgevaarlijk.', 'The technician joins all phases to each other and to earth. Before verifying, that is life-threatening.'),
      P('Jij', 'You', 'Als consultant ben je een leek. Je kijkt en je vraagt, en je raakt niets aan.', 'As a consultant you are a layperson. You look and you ask, and you touch nothing.'),
    ],
    work: L('Je ziet naast een werkplek een open kast zonder afscherming. Blijf op afstand, raak niets aan en meld het direct aan degene die de klus leidt.', 'Beside a work spot you see an open cubicle without a screen. Keep your distance, touch nothing and tell the person in charge of the job at once.'),
  },

  'eng.switchgear.interruption.dc': {
    shape: 'offsetwave',
    name: L('Verschoven kortsluitstroom', 'Shifted fault current'),
    // Equations, the 45 ms time constant and the factor 2.5: Schneider Electric Cahier Technique 193 (S. Théoleyre), a copy.
    own: true,
    alt: L('Twee golven van 50 Hz. De verschoven golf heeft een hogere eerste piek en gaat later voor het eerst door nul.', 'Two waves of 50 Hz. The shifted wave has a higher first peak and crosses zero for the first time later.'),
    draw: {
      tau: 45, y: L('stroom', 'current'), peak: L('piek', 'peak'),
      steady: L('zonder verschuiving', 'without a shift'), shifted: L('met DC-component', 'with a DC component'),
      shift: L('DC-component', 'DC component'), zero: L('nuldoorgang', 'current zero'),
    },
    parts: [
      P('Zonder verschuiving', 'Without a shift', 'Begint de fout op een gunstig moment, dan zwaait de stroom even ver naar beide kanten.', 'If the fault starts at a lucky moment, the current swings equally far to both sides.'),
      P('Met DC-component', 'With a DC component', 'Op een ongunstig moment begint de hele golf verschoven. Die verschuiving dooft uit over tientallen milliseconden.', 'At an unlucky moment the whole wave starts out shifted. That shift fades over tens of milliseconds.'),
      P('2,5×', '2.5×', 'De eerste piek is zo’n 2,5 keer de stroom die een meter daarna aanwijst.', 'The first peak is about 2.5 times the current that a meter shows afterwards.'),
      P('Nuldoorgang', 'Current zero', 'De vlamboog kan alleen doven als de stroom nul is. Dat moment komt nu later.', 'The arc can only go out when the current is zero. That moment now comes later.'),
    ],
    work: L('Op de typeplaat van een schakelaar staat 16 kA, met een piek van 40 kA: die factor 2,5. Vraag de engineer of de berekende piek daaronder blijft.', 'The nameplate of a breaker says 16 kA, with a peak of 40 kA: that factor 2.5. Ask the engineer whether the calculated peak stays below it.'),
  },

  'eng.switchgear.substation.tripcircuit': {
    shape: 'tripchain',
    name: L('Het uitschakelcircuit', 'The trip circuit'),
    own: true,
    alt: L('Kring van batterij, open relaiscontact en uitschakelspoel. Een bewaking laat een klein stroompje om het contact heen door de spoel lopen.', 'Loop of battery, open relay contact and trip coil. A supervision lets a small current pass around the contact through the coil.'),
    draw: {
      battery: L('stationsbatterij', 'station battery'), contact: L('relaiscontact', 'relay contact'),
      coil: L('uitschakelspoel', 'trip coil'), breaker: L('schakelaar', 'breaker'), watch: L('bewaking', 'supervision'), trips: L('opent', 'opens'),
      small: L('klein stroompje', 'small current'),
    },
    parts: [
      P('Relaiscontact', 'Relay contact', 'In rust staat het open. Bij een fout sluit het, en dan opent de spoel de schakelaar.', 'At rest it is open. At a fault it closes, and then the coil opens the breaker.'),
      P('Bewaking', 'Supervision', 'Zij stuurt dag en nacht een stroompje door de spoel, te klein om te schakelen.', 'Day and night it sends a current through the coil, too small to switch anything.'),
      P('Wat zij ziet', 'What it sees', 'Stopt het stroompje, dan is er iets onderbroken of is de voeding weg. Er komt een alarm.', 'If the small current stops, something is broken or the supply is gone. An alarm is raised.'),
      P('Wat zij niet ziet', 'What it misses', 'Een schakelaar die mechanisch vastzit, of een relais dat de fout niet herkent. Dat moet je apart testen.', 'A breaker that is mechanically stuck, or a relay that misses the fault. Those need separate tests.'),
    ],
    work: L('Vraag wie het alarm van dit circuit ziet en hoe snel een bevoegde monteur gaat kijken. Tot die tijd gaat deze schakelaar bij een fout misschien niet open.', 'Ask who sees the alarm from this circuit and how soon an authorised technician goes to look. Until then this breaker may not open at a fault.'),
  },

  // Current zero and the recovery voltage that follows: success depends on the gap holding. Our own picture.
  // https://en.wikipedia.org/wiki/Transient_recovery_voltage opened 2026-12-29.
  'eng.switchgear.interruption.arc': {
    shape: 'duo',
    name: L('De race na de stroomnul', 'The race after current zero'),
    own: true,
    alt: L('Twee lijnen na de stroomnul: de sterkte van de opening stijgt, de spanning erover golft eronder. Ze raken elkaar niet.', 'Two lines after current zero: the strength of the gap rises, the voltage across it swings below. They never touch.'),
    draw: {
      x: L('tijd', 'time'), y: L('spanning', 'voltage'),
      lines: [
        { name: L('wat de opening aankan', 'what the gap can take'), pts: [[0, 3], [3, 14.6], [6, 24.7], [10, 36.2], [14, 45.8], [19, 55.6], [25, 64.8], [32, 72.8], [40, 79.2], [50, 84.6], [62, 88.6], [76, 91.1], [100, 93]] },
        { name: L('wederkerende spanning', 'recovery voltage'), pts: [[0, 0], [4, 7.8], [8, 19.2], [12, 31.2], [16, 41.6], [20, 48.9], [24, 52.6], [29, 52.5], [34, 48.5], [39, 42.9], [45, 36.6], [51, 33], [57, 32.3], [63, 34], [69, 36.6], [75, 38.8], [81, 40], [88, 40], [94, 39.2], [100, 38.2]] },
      ],
    },
    parts: [
      P('Stroomnul', 'Current zero', 'Links begint de tijd: de boog krijgt even geen energie en gaat uit. De lijnen zijn een schets.', 'Time starts on the left: briefly the arc gets no energy and goes out. This is a sketch.'),
      P('Wat de opening aankan', 'What the gap can take', 'Hoe de ruimte tussen de contacten weer gaat isoleren. Dat kost even tijd.', 'How the space between the contacts starts to insulate again. That takes a moment.'),
      P('Wederkerende spanning', 'Recovery voltage', 'Het net zet direct weer spanning op de open contacten, en snel.', 'The grid puts voltage back on the open contacts at once, and fast.'),
      P('Als ze kruisen', 'If they cross', 'Komt de stippellijn boven de volle, dan slaat de boog opnieuw door en loopt de stroom weer.', 'If the dashed line gets above the solid one, the arc strikes again and the current flows on.'),
    ],
    work: L('Uit een test blijkt dat de contacten van een oude schakelaar traag openen. Vraag of de opening dan nog op tijd sterk genoeg is.', 'A test shows that the contacts of an old breaker open slowly. Ask whether the gap is then still strong enough in time.'),
  },

  'eng.switchgear.faultlevel.sources': {
    shape: 'stackline',
    name: L('Meer bronnen, zelfde kast', 'More sources, same switchgear'),
    own: true,
    alt: L('Drie kolommen: de kortsluitstroom op één plek. Met een grotere transformator en een gasmotor komt de laatste boven de waarde van de installatie.', 'Three columns: the fault current in one spot. With a larger transformer and a gas engine the last one passes the switchgear rating.'),
    draw: {
      columns: ['1995', '2015', '2025'],
      layers: [
        { name: L('het net bij de bouw', 'the grid when built'), values: [13, 13, 13] },
        { name: L('grotere transformator', 'larger transformer'), values: [0, 3, 3] },
        { name: L('gasmotor', 'gas engine'), values: [0, 0, 3] },
      ],
      limit: 16, limitName: L('gekozen waarde', 'chosen rating'), unit: 'kA', y: L('kortsluitstroom', 'fault current'),
    },
    parts: [
      P('Het net bij de bouw', 'The grid when built', 'Wat er aan kortsluitstroom was toen de installatie werd gekozen.', 'The fault current there was when the switchgear was chosen.'),
      P('Grotere transformator', 'Larger transformer', 'Laat bij een fout meer stroom door.', 'Lets more current through during a fault.'),
      P('Gasmotor', 'Gas engine', 'Een draaiende machine voedt een fout zelf ook.', 'A rotating machine feeds a fault as well.'),
      P('De grens', 'The limit', 'De gekozen waarde van de installatie schuift niet mee. Je merkt het pas bij een zware fout.', 'The chosen rating of the switchgear does not move along. You notice only at a heavy fault.'),
    ],
    work: L('Een klant wil een grote motor plaatsen. Vraag of iemand de kortsluitstroom opnieuw naast de waarde van de installatie heeft gelegd.', 'A customer wants to install a large motor. Ask whether anyone has checked the fault current against the switchgear rating again.'),
  },

  'eng.switchgear.substation.couplers': {
    shape: 'busbar',
    name: L('De railkoppeling', 'The bus coupler'),
    own: true,
    alt: L('Twee transformatoren op een rail in twee helften. Boven staat de koppeling ertussen open, onder dicht.', 'Two transformers on a busbar in two halves. At the top the coupler between them is open, below closed.'),
    draw: {
      open: L('railkoppeling open', 'bus coupler open'), openNote: L('elk zijn eigen helft', 'each its own half'),
      closed: L('railkoppeling dicht', 'bus coupler closed'), closedNote: L('samen op één rail', 'together on one busbar'),
    },
    parts: [
      P('Railkoppeling open', 'Bus coupler open', 'Elk zijn eigen helft. Een kortsluiting krijgt dan maar van één transformator stroom.', 'Each its own half. A short circuit is then fed by one transformer only.'),
      P('Railkoppeling dicht', 'Bus coupler closed', 'Samen op één rail. De transformatoren delen de belasting, en ook een fout voeden ze samen.', 'Together on one busbar. The transformers share the load, and they feed a fault together too.'),
      P('De ruil', 'The trade', 'Meer zekerheid van levering staat tegenover een zwaardere kortsluiting.', 'More security of supply is set against a heavier short circuit.'),
    ],
    work: L('Een planner wil de koppeling voortaan dicht houden. Vraag of de installatie de hogere kortsluitstroom aankan.', 'A planner wants to keep the coupler closed from now on. Ask whether the switchgear can take the higher fault current.'),
  },

  // IEC 60909 maximum and minimum fault current (lesson text). Our own picture, without the factor.
  'eng.switchgear.shortcircuit.factor': {
    shape: 'duo',
    name: L('Hoogste en laagste foutstroom', 'Highest and lowest fault current'),
    own: true,
    alt: L('Twee dalende lijnen langs de kabel: de grootste en de kleinste kortsluitstroom. De kleinste blijft boven de instelling van de beveiliging.', 'Two falling lines along the cable: the largest and smallest fault current. The smallest stays above the protection setting.'),
    draw: {
      x: L('afstand', 'distance'), y: L('kortsluitstroom', 'fault current'),
      lines: [
        { name: L('grootste', 'largest'), pts: [[0, 94], [5, 87], [10, 80.9], [16, 74.7], [23, 68.6], [31, 62.7], [40, 57.1], [50, 52], [62, 47], [75, 42.5], [88, 38.9], [100, 36]] },
        { name: L('kleinste', 'smallest'), pts: [[0, 68], [5, 62], [10, 57], [16, 52], [23, 47.1], [31, 42.6], [40, 38.4], [50, 34.7], [62, 31], [75, 27.8], [88, 25.3], [100, 23.3]] },
      ],
      level: { y: 14, label: L('instelling van de beveiliging', 'protection setting'), below: true },
    },
    parts: [
      P('Grootste', 'Largest', 'Alle bronnen aan, vlak bij het station. Op dit zwaarste geval kies je het materiaal.', 'All sources on, close to the station. You choose the equipment for this heaviest case.'),
      P('Kleinste', 'Smallest', 'De zwakste bronnen, de fout op de grootste afstand: het eind van de kabel.', 'The weakest sources, the fault at the greatest distance: the end of the cable.'),
      P('Instelling van de beveiliging', 'Protection setting', 'Ook de kleinste moet erboven liggen, anders merkt het relais de fout niet. De lijnen zijn een schets.', 'Even the smallest must lie above it, or the relay misses the fault. The lines are a sketch.'),
    ],
    work: L('Een kabel wordt een stuk verlengd voor een nieuwe loods. Vraag of de kleinste foutstroom aan het nieuwe eind nog boven de instelling ligt.', 'A cable is extended for a new warehouse. Ask whether the smallest fault current at the new end is still above the setting.'),
  },

  // Coffele, Booth, Dysko and Burt, "Quantitative analysis of network protection blinding for systems incorporating
  // distributed generation" (2012). https://strathprints.strath.ac.uk/42922/ opened 2026-12-29: unlikely for
  // phase faults in its rural network. Mechanism, and "hardly observed for Dutch MV grids", a matter of long feeders and
  // overhead lines: Xyngi, thesis TU Delft, 2011, https://repository.tudelft.nl/file/File_c264f944-8bc4-4b74-a4e0-c826c4d1cdef
  // opened 2026-12-29. Picture our own.
  'eng.switchgear.studies.blinding': {
    shape: 'parkfeed',
    name: L('Verblinding van de beveiliging', 'Protection blinding'),
    own: true,
    alt: L('Een onderstation, halverwege de kabel een opwekker, aan het eind een kortsluiting. Station en opwekker voeden de fout samen.', 'A substation, a generator halfway along the cable, a short circuit at the end. Station and generator feed the fault together.'),
    draw: { station: L('onderstation', 'substation'), park: L('opwekker', 'generator'), fault: L('fout', 'fault'), less: L('minder dan eerst', 'less than before'), both: L('station plus opwekker', 'station plus generator'), sees: L('het relais meet alleen zijn eigen deel', 'the relay measures only its own share') },
    parts: [
      P('Onderstation', 'Substation', 'Hier zit het relais. Het voelt alleen de stroom die er zelf doorheen gaat.', 'The relay sits here. It only feels the current that passes through itself.'),
      P('Opwekker', 'Generator', 'Een windpark of motor halverwege levert mee aan de fout.', 'A wind park or engine halfway joins in feeding the fault.'),
      P('Fout', 'Fault', 'De fout krijgt station plus opwekker. Het relais meet alleen zijn eigen deel, minder dan eerst.', 'The fault gets station plus generator. The relay measures only its own share, less than before.'),
      P('Hoe vaak', 'How often', 'Zelden in Nederlandse kabelnetten: daar is de foutstroom ruim. Eerder op lange lijnen in een zwak net.', 'Rarely in Dutch cable grids, where fault current is ample. Sooner on long lines in a weak grid.'),
    ],
    work: L('Halverwege een lange streng komt een gasmotor. Vraag hoeveel ruimte er aan het verste punt nog is tussen de kleinste foutstroom en de instelling.', 'A gas engine is added halfway along a long feeder. Ask how much room is left at the farthest point between the smallest fault current and the setting.'),
  },

  // Ownership boundary and IV under NEN 3840: lesson text. Our own picture.
  'eng.switchgear.customer.station': {
    shape: 'ownline',
    name: L('De eigendomsgrens', 'The ownership boundary'),
    own: true,
    alt: L('Links het onderstation van de netbeheerder, rechts het klantstation, de transformator en de fabriek. Een stippellijn scheidt de twee.', 'On the left the grid operator’s station, on the right the customer station, transformer and factory. A dashed line separates them.'),
    draw: { grid: L('netbeheerder', 'grid operator'), customer: L('klant', 'customer'), station: L('station', 'station'), breaker: L('klantstation', 'customer station'), trafo: L('trafo', 'transformer'), factory: L('fabriek', 'factory'), line: L('eigendomsgrens', 'ownership boundary') },
    parts: [
      P('Netbeheerder', 'Grid operator', 'Het station en de kabel tot aan de grens zijn van de netbeheerder.', 'The station and the cable up to the line are theirs.'),
      P('Eigendomsgrens', 'Ownership boundary', 'De aansluitovereenkomst zegt waar de lijn loopt. Dat kan per aansluiting anders zijn.', 'The connection agreement says where the line runs. It can differ per connection.'),
      P('Klant', 'Customer', 'Het klantstation, de trafo en alles daarachter in de fabriek zijn van de klant, met de plichten erbij.', 'The customer station, the transformer and all behind it in the factory are the customer’s, duties included.'),
    ],
    work: L('Een bedrijf zonder eigen MS-kennis koopt een pand met een klantstation. Vraag wie daar nu de installatieverantwoordelijke (IV) is.', 'A company without its own MV knowledge buys a building with a customer station. Ask who the installation manager (IV) there is now.'),
  },
};

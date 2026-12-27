// Model cards of eng.reliability: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.reliability.mechanisms.load': {
    shape: 'loadfit',
    name: L('Belasting tegen sterkte', 'Load against strength'),
    // The overlap of the two distributions is the chance of failure (stress-strength interference).
    source: 'https://en.wikipedia.org/wiki/Stress%E2%80%93strength_analysis',
    by: L('Uit de betrouwbaarheidstechniek, geen vaste bedenker', 'From reliability engineering, no single author'),
    alt: L('Twee heuvels, belasting en sterkte. Nieuw staan ze los van elkaar. Na jaren is de sterkte gezakt en overlappen ze.', 'Two hills, load and strength. When new they stand apart. After years the strength has dropped and they overlap.'),
    draw: {
      load: { mean: 30, sd: 7 }, fresh: { mean: 74, sd: 7 }, worn: { mean: 53, sd: 10 },
      fresher: L('nieuw', 'new'), later: L('na jaren', 'after years'),
      loadName: L('belasting', 'load'), strength: L('sterkte', 'strength'),
      overlap: L('hier faalt het', 'here it fails'), x: L('kracht', 'force'),
    },
    parts: [
      P('Twee heuvels', 'Two hills', 'Naar rechts wordt de kracht groter. Hoe hoger de heuvel, hoe vaker die kracht voorkomt.', 'To the right the force gets bigger. The higher the hill, the more often that force occurs.'),
      P('Nieuw', 'New', 'Ook het zwakste onderdeel kan meer hebben dan de zwaarste gewone belasting.', 'Even the weakest part can take more than the heaviest normal load.'),
      P('Na jaren', 'After years', 'Slijtage, vermoeiing of corrosie verzwakken elk onderdeel, het ene meer dan het andere. De heuvel schuift en verbreedt.', 'Wear, fatigue or corrosion weaken every part, some more than others. The hill moves and gets wider.'),
      P('Overlap', 'Overlap', 'Waar de heuvels overlappen, treft een zware belasting soms een zwak onderdeel: hier faalt het.', 'Where the hills overlap, a heavy load sometimes meets a weak part: here it fails.'),
    ],
    work: L('Een aandrijfriem breekt bij een gewone start. De belasting was dus normaal, en de sterkte was gezakt. Vraag de monteur wat de riem zo zwak maakte.', 'A drive belt snaps during a normal start. So the load was normal and the strength had dropped. Ask the technician what made the belt so weak.'),
  },

  'eng.reliability.rca.levels': {
    shape: 'iceberg',
    name: L('Drie lagen onder een storing', 'Three layers under a failure'),
    // Physical, human and latent roots: PROACT of Reliability Center, Inc., founded in 1985 by Charles J. Latino; Robert J. Latino is his son and later its CEO
    // (https://reliability.com/root-cause-analysis/be-little-bit-bold-outrageous-the-man-who-taught-us-how/, 27 December 2026).
    source: 'https://reliability.com/the-proact-approach-to-rca',
    by: L('PROACT®, van Reliability Center, opgericht door Charles J. Latino', 'PROACT®, by Reliability Center, founded by Charles J. Latino'),
    alt: L('Een ijsberg. Boven water de storing. Eronder drie lagen: de fysieke, de menselijke en de latente oorzaak.', 'An iceberg. Above water the failure. Below it three layers: the physical, human and latent root.'),
    draw: {
      over: L('zichtbaar', 'visible'), under: L('verborgen', 'hidden'),
      above: { label: L('storing', 'failure'), note: L('een slang springt', 'a hose bursts') },
      below: [
        { label: L('fysieke oorzaak', 'physical root'), note: L('doorgeschuurd aan het frame', 'rubbed through on the frame') },
        { label: L('menselijke oorzaak', 'human root'), note: L('slang langs het frame gelegd', 'hose routed along the frame') },
        { label: L('latente oorzaak', 'latent root'), note: L('geen vaste route', 'no fixed route') },
      ],
    },
    parts: [
      P('Fysiek', 'Physical', 'Wat er met het materiaal gebeurde: doorgeschuurd aan het frame. Een nieuwe slang lost alleen dit op.', 'What happened to the material: rubbed through on the frame. A new hose fixes only this.'),
      P('Menselijk', 'Human', 'Wat iemand deed: de slang langs het frame gelegd. Vraag waarom dat logisch leek; zoek geen schuldige.', 'What someone did: hose routed along the frame. Ask why that made sense; do not blame.'),
      P('Latent', 'Latent', 'Wat de organisatie miste: er is geen vaste route voor slangen. Dat speelt ook bij andere machines.', 'What the organisation lacked: there is no fixed route for hoses. That affects other machines too.'),
    ],
    work: L('Zichtbaar is alleen dat een slang springt; de oorzaken zijn verborgen. Een nieuwe slang schuurt over een paar maanden weer door. Leg dus bij alle machines vast hoe slangen lopen.', 'Only one thing is visible: a hose bursts. The causes are hidden. A new hose will rub through again within months. So lay down how hoses should run, on every machine.'),
  },

  'eng.reliability.criticality.matrix': {
    shape: 'riskmatrix',
    name: L('Risicomatrix', 'Risk matrix'),
    // In MIL-STD-882B, 1984; criticised for ties and arbitrary ranks (Cox).
    source: 'https://en.wikipedia.org/wiki/Risk_matrix',
    by: L('Stond in 1984 al in een Amerikaanse defensienorm', 'In a US defence standard as early as 1984'),
    alt: L('Een raster van vijf bij vijf met kans naar rechts en gevolg omhoog. De hoek rechtsboven is gekleurd. Twee vakjes met score 10 zijn omlijnd.', 'A five by five grid, likelihood to the right, consequence upwards. The top right corner is filled. Two cells scoring 10 are outlined.'),
    draw: {
      x: L('kans', 'likelihood'), y: L('gevolg', 'consequence'), from: 15, same: [[2, 5], [5, 2]],
      high: L('eerst bekijken', 'look at first'), twin: L('zelfde score, ander risico', 'same score, different risk'),
    },
    parts: [
      P('De assen', 'The axes', 'Gevolg is hoe erg het is, kans hoe vaak het gebeurt. In elk vakje staat gevolg maal kans.', 'Consequence is how bad it is, likelihood is how often it happens. Each cell shows the two multiplied.'),
      P('De hoek', 'The corner', 'De gekleurde vakjes ga je eerst bekijken. Elk bedrijf kiest zelf de grens; 15 is een voorbeeld.', 'The coloured cells are what you look at first. Each company picks its border; 15 is an example.'),
      P('Gelijke score', 'Equal score', 'Iets ernstigs dat zelden gebeurt en iets kleins dat vaak gebeurt, krijgen hier allebei 10.', 'Something severe that rarely happens and something small that often happens both score 10 here.'),
      P('Let op', 'Note', 'De score helpt je bespreken wat eerst komt. Het is geen meting.', 'The score helps you discuss what comes first. It is not a measurement.'),
    ],
    work: L('De enige koelwaterpomp valt zelden uit, maar legt dan alles stil: 5 × 2. Een printer loopt vaak vast, maar dat kost weinig tijd: 2 × 5. Allebei 10: zelfde score, ander risico.', 'The only cooling water pump rarely fails, but then stops everything: 5 × 2. A printer jams often, but that costs little time: 2 × 5. Both 10: same score, different risk.'),
  },

  'eng.reliability.redundancy.parallel': {
    shape: 'rbd',
    name: L('Serie en parallel', 'Series and parallel'),
    source: 'https://en.wikipedia.org/wiki/Reliability_block_diagram',
    by: L('Blokschema uit de betrouwbaarheidstechniek', 'Block diagram of reliability engineering'),
    alt: L('Twee blokschema’s met machines van 90%. Achter elkaar zijn ze samen 81% beschikbaar, naast elkaar 99%.', 'Two block diagrams with machines of 90%. In a row they are 81% available together, side by side 99%.'),
    draw: { a: 90, b: 90, series: L('in serie', 'in series'), parallel: L('parallel', 'parallel'), block: L('machine', 'machine'), both: L('samen', 'together') },
    parts: [
      P('In serie', 'In series', 'Beide zijn nodig. Elke machine is 90% van de tijd beschikbaar, samen 90% van 90%: 81%.', 'Both are needed. Each machine is available 90% of the time, together 90% of 90%: 81%.'),
      P('Parallel', 'Parallel', 'Eén is genoeg. Alles ligt pas stil als beide stilliggen: 10% van 10%, dus 1% van de tijd.', 'One is enough. It only stops when both are down: 10% of 10%, so 1% of the time.'),
      P('Voorwaarde', 'Condition', 'Die 99% klopt alleen als de twee niet om dezelfde reden tegelijk uitvallen.', 'That 99% holds only if the two do not fail together for the same reason.'),
      P('Vraag', 'Ask', 'Welke machines zijn allemaal nodig, en welke kunnen elkaar vervangen?', 'Which machines are all needed, and which can replace each other?'),
    ],
    work: L('Een vuller en een etiketteermachine staan achter elkaar: samen zijn ze 81% beschikbaar. Van twee compressoren is er één genoeg: samen halen ze 99%.', 'A filler and a labeller stand in a row: together they are available 81% of the time. Of two compressors one is enough: together they reach 99%.'),
  },

  'eng.reliability.assetmgmt.criteria': {
    shape: 'stairs',
    name: L('Line of sight', 'Line of sight'),
    // The chain of ISO 55000: objectives, asset management objectives, SAMP, plans.
    source: 'https://www.assetivity.com.au/articles/asset-management/using-iso-55000-and-integrated-information-systems-to-drive-organisational-alignment/',
    by: L('Begrip uit assetmanagement; de ketting volgt ISO 55000', 'A term from asset management; the chain follows ISO 55000'),
    alt: L('Vier treden van onder naar boven: werkorders, plannen per assetklasse, assetmanagementdoelen en bedrijfsdoelen.', 'Four steps from bottom to top: work orders, plans per asset class, asset management objectives and company objectives.'),
    draw: {
      steps: [
        { label: L('werkorders', 'work orders') },
        { label: L('plannen per assetklasse', 'plans per asset class') },
        { label: L('assetmanagementdoelen', 'asset management objectives') },
        { label: L('bedrijfsdoelen', 'company objectives') },
      ],
    },
    parts: [
      P('Omhoog', 'Upwards', 'Lees je omhoog, dan zegt elke trede waarom de trede eronder nodig is.', 'Read upwards, and each step says why the step below it is needed.'),
      P('Omlaag', 'Downwards', 'Lees je omlaag, dan zegt elke trede hoe je het doel erboven gaat halen.', 'Read downwards, and each step says how you will reach the objective above it.'),
      P('Gebroken lijn', 'Broken line', 'Is er een klus zonder doel, of een doel zonder plan? Dan is de lijn daar gebroken.', 'Is there a job without an objective, or an objective without a plan? There the line is broken.'),
    ],
    work: L('Het bedrijf wil minder stroomstoringen. Dat wordt een doel voor de kabels, en daarna een plan om zwakke kabelverbindingen te vervangen. Zo weet de monteur waarom hij de straat openbreekt.', 'The company wants fewer power cuts. That becomes an objective for the cables, and then a plan to replace weak cable joints. So the technician knows why the street has to be opened.'),
  },

  'eng.reliability.mtbf.const': {
    shape: 'survival',
    name: L('MTBF is geen levensduur', 'MTBF is not a lifetime'),
    // At a constant failure rate the chance of surviving to the MTBF is 1/e, about 37%.
    source: 'https://en.wikipedia.org/wiki/Mean_time_between_failures',
    by: L('De exponentiële overlevingslijn uit de kansrekening', 'The exponential survival curve from probability theory'),
    alt: L('Een dalende lijn bij een MTBF van 8 jaar: 100% aan het begin, 37% na 8 jaar, 14% na 16 en 5% na 24.', 'A falling line for an MTBF of 8 years: 100% at the start, 37% after 8 years, 14% after 16 and 5% after 24.'),
    draw: { mtbf: 8, x: L('jaren', 'years'), y: L('nog niet uitgevallen', 'not yet failed'), name: L('MTBF', 'MTBF') },
    parts: [
      P('De lijn', 'The line', 'De lijn toont welk deel van een groep na zoveel jaren nog niet uitgevallen is.', 'The line shows which share of a group has not yet failed after that many years.'),
      P('Op de MTBF', 'At the MTBF', 'Na 8 jaar is nog 37% over. Dus 63% is dan al uitgevallen, niet de helft.', 'After 8 years 37% is left. So 63% has already failed by then, not half.'),
      P('Daarna', 'After that', 'Na 16 jaar is daarvan weer 37% over: 14% van de groep. Na 24 jaar nog 5%.', 'After 16 years 37% of those are left: 14% of the group. After 24 years 5%.'),
      P('Aanname', 'Assumption', 'Dit geldt alleen als elk jaar even riskant is (constante faalkans), dus zonder slijtage of vroege uitval.', 'This holds only if every year is equally risky (constant failure rate), so without wear-out or early failures.'),
    ],
    work: L('Een leverancier noemt een MTBF van 8 jaar voor een ventilator. Plan dan geen acht rustige jaren: de meeste vallen eerder uit. Leg dus een reserve klaar.', 'A supplier quotes an MTBF of 8 years for a fan. Do not plan on eight quiet years: most fail sooner. So keep a spare ready.'),
  },

  'eng.reliability.lcc.replace': {
    shape: 'econlife',
    name: L('Economische levensduur', 'Economic life'),
    // The falling capital recovery cost against the rising operation and maintenance costs (M. S. Jones, Virginia Tech, 1982).
    source: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cf754096-e470-4d9c-ba1d-ea725c243492/content',
    by: L('Uit de technische economie', 'From engineering economics'),
    alt: L('Kosten per jaar tegen jaren in gebruik. Aanschaf daalt, gebruik stijgt, samen zijn ze het laagst bij 8 jaar.', 'Yearly cost against years in use. Purchase falls, running rises, the total is lowest at 8 years.'),
    draw: {
      price: 64, first: 4, grow: 2, from: 3, to: 14,
      x: L('jaren in gebruik', 'years in use'), y: L('duizend euro per jaar', 'thousand euros a year'),
      own: L('aanschaf', 'purchase'), run: L('gebruik', 'running'), total: L('samen', 'total'), best: L('laagste punt', 'lowest point'),
    },
    parts: [
      P('Aanschaf', 'Purchase', 'De prijs van €64.000, verdeeld over de jaren dat je hem houdt. Per jaar wordt dat steeds minder.', 'The price of €64,000, spread over the years you keep it. Per year that gets less and less.'),
      P('Gebruik', 'Running', 'Onderhoud, storingen en energie, gemiddeld per jaar. Hoe langer je hem houdt, hoe meer dat wordt.', 'Maintenance, failures and energy, on average per year. The longer you keep it, the more that becomes.'),
      P('Samen', 'Total', 'Laagste punt: 8 aanschaf + 11 gebruik = 19 duizend euro per jaar, bij 8 jaren in gebruik.', 'Lowest point: 8 purchase + 11 running = 19 thousand euros a year, at 8 years in use.'),
      P('Vlakke bodem', 'Flat bottom', 'Een jaar eerder of later scheelt bijna niets. Rente en wat hij nog opbrengt, tellen hier niet mee.', 'A year earlier or later makes almost no difference. Interest and resale value are left out here.'),
    ],
    work: L('Een heftruck rijdt nog, maar het onderhoud wordt elk jaar duurder. Vraag niet alleen of hij het nog doet, maar ook wat hij per jaar kost, vergeleken met een nieuwe.', 'A forklift still drives, but its maintenance costs more every year. Ask not only whether it still works, but also what it costs a year compared with a new one.'),
  },

  'eng.reliability.fmeca.scoring': {
    shape: 'sheet',
    name: L('Eén regel van een FMECA', 'One row of an FMECA'),
    // MIL-P-1629 of the US military, 1949; IEC 60812.
    source: 'https://en.wikipedia.org/wiki/Failure_mode,_effects,_and_criticality_analysis',
    by: L('Amerikaans leger, MIL-P-1629, 1949; nu ook IEC 60812', 'US military, MIL-P-1629, 1949; now also IEC 60812'),
    alt: L('Eén ingevulde regel: onderdeel, faalwijze, faaleffect, faaloorzaak en score, onder elkaar.', 'One filled row: item, failure mode, failure effect, failure cause and score, one below the other.'),
    draw: {
      widths: [104, 192],
      rows: [
        { cells: [L('onderdeel', 'item'), L('motorlager', 'motor bearing')] },
        { cells: [L('faalwijze', 'failure mode'), L('loopt vast', 'seizes')] },
        { cells: [L('faaleffect', 'failure effect'), L('lijn stopt binnen twee minuten', 'line stops within two minutes')] },
        { cells: [L('faaloorzaak', 'failure cause'), L('te weinig vet', 'too little grease')] },
        { cells: [L('score', 'score'), L('gevolg 4 × kans 3 = 12', 'consequence 4 × likelihood 3 = 12')] },
      ],
    },
    parts: [
      P('Eén regel', 'One row', 'Elke manier waarop een onderdeel kan falen, krijgt een eigen regel. Hier staan de kolommen onder elkaar.', 'Every way in which an item can fail gets its own row. Here the columns are stacked.'),
      P('De score', 'The score', 'Dit is de C van FMECA. Hier: gevolg 4 × kans 3 = 12, op schalen van 1 tot 5.', 'This is the C in FMECA. Here: consequence 4 × likelihood 3 = 12, on scales of 1 to 5.'),
      P('Dan de taak', 'Then the task', 'De oorzaak wijst de taak aan: tegen te weinig vet helpt een vaste smeerronde. Zware regels gaan voor.', 'The cause points to the task: regular greasing helps against too little grease. Heavy rows go first.'),
    ],
    work: L('Lees een regel hardop voor aan een operator. Herkent die niet wat er dan gebeurt, dan is het faaleffect te vaag beschreven.', 'Read a row aloud to an operator. If they do not recognise what happens, the failure effect is described too vaguely.'),
  },

  'eng.reliability.riskbased.case': {
    shape: 'payoff',
    name: L('Weggenomen risico tegen kosten', 'Risk removed against cost'),
    own: true,
    alt: L('Balken per jaar: risico nu 32, daarna 8, weggenomen 24 en kosten van de ingreep 15, in duizenden euro’s.', 'Bars per year: risk now 32, afterwards 8, removed 24 and cost of the work 15, in thousands of euros.'),
    draw: {
      before: 32, after: 8, cost: 15, unit: L('duizend euro per jaar', 'thousand euros a year'),
      now: L('risico nu', 'risk now'), then: L('risico na de ingreep', 'risk after the work'),
      removed: L('weggenomen risico', 'risk removed'), costName: L('kosten van de ingreep', 'cost of the work'),
      verdict: L('doen', 'do it'),
    },
    parts: [
      P('Risico nu en daarna', 'Risk now and afterwards', 'Risico nu en risico na de ingreep: kans per jaar maal gevolg, in duizend euro per jaar.', 'Risk now and risk after the work: chance per year times consequence, in thousand euros a year.'),
      P('Weggenomen risico', 'Risk removed', '32 min 8 is 24: de ingreep haalt €24.000 risico per jaar weg. Alleen dat levert hij op.', '32 minus 8 is 24: the work removes €24,000 of risk a year. That is all it gains.'),
      P('Kosten', 'Cost', 'De prijs van de ingreep, verdeeld over de jaren dat hij meegaat: €15.000 per jaar.', 'The cost of the work, spread over the years it lasts: €15,000 a year.'),
      P('Grens', 'Limit', 'Een veiligheidsrisico boven de grens van het bedrijf moet omlaag, ook als de som nee zegt.', 'A safety risk above the company’s limit must come down, even if the sum says no.'),
    ],
    work: L('Vuil legt een machine vaak stil. Een beter filter haalt €24.000 van dat risico per jaar weg en kost €15.000 per jaar. Dat loont, dus je doet het.', 'Dirt often stops a machine. A better filter removes €24,000 of that risk a year and costs €15,000 a year. That pays, so you do it.'),
  },

  'eng.reliability.functions.case': {
    shape: 'margin',
    name: L('Wat een machine kan en wat nodig is', 'What a machine can do and what is needed'),
    // Function statements use the performance the user wants, not the design capability (SAE JA1011).
    source: 'https://www.routledge.com/rsc/downloads/10.1201_9781315207179-3_(1).pdf',
    by: L('Uit RCM; de norm SAE JA1011 meet aan wat de gebruiker wil', 'From RCM; the SAE JA1011 standard measures against what users want'),
    alt: L('De capaciteit van een band zakt door slijtage en gaat na onderhoud weer omhoog. Ze blijft boven de eis. De marge is 20 dozen.', 'A conveyor’s capability sags with wear and rises after upkeep. It stays above the need. The margin is 20 boxes.'),
    draw: {
      can: 80, need: 60, low: 70, unit: L('dozen per minuut', 'boxes a minute'),
      canName: L('wat de band kan', 'what the belt can do'), needName: L('wat de inpaklijn nodig heeft', 'what the packing line needs'),
      room: L('marge', 'margin'), upkeep: L('onderhoud', 'upkeep'), x: L('tijd', 'time'),
    },
    parts: [
      P('Capaciteit', 'Capability', 'Wat de band kan: nieuw is dat 80 dozen per minuut. Met de tijd zakt dat door slijtage.', 'What the belt can do: 80 boxes a minute when new. Over time, wear pulls that down.'),
      P('De eis', 'The need', 'Wat de inpaklijn nodig heeft: 60 dozen per minuut. Haalt de band dat niet, dan faalt hij.', 'What the packing line needs: 60 boxes a minute. If the belt misses that, it has failed.'),
      P('Marge', 'Margin', 'De ruimte ertussen, nieuw 20 dozen. Zolang die er is, merken de gebruikers niets van slijtage.', 'The room in between, 20 boxes when new. While it is there, users do not notice the wear.'),
      P('Onderhoud', 'Upkeep', 'Het brengt de capaciteit terug, maar nooit hoger dan wat de band nieuw kon.', 'It brings the capability back, but never above what the belt could do when new.'),
    ],
    work: L('Een koelmachine kan 50 kW koelen en de hal vraagt 40. Er komt een oven bij, en nu vraagt de hal 55. Dan helpt onderhoud niet: er is meer koeling nodig.', 'A chiller can cool 50 kW and the hall needs 40. An oven is added, and now the hall needs 55. Then upkeep does not help: more cooling is needed.'),
  },

  'eng.reliability.rcm.start': {
    shape: 'stairs',
    name: L('De zeven vragen van RCM', 'The seven questions of RCM'),
    source: 'https://en.wikipedia.org/wiki/Reliability-centered_maintenance',
    by: L('Uit de norm SAE JA1011, 1999', 'From the SAE JA1011 standard, 1999'),
    alt: L('Zeven genummerde treden van functie tot geen taak. De bovenste drie, waar je kiest wat je doet, zijn gekleurd.', 'Seven numbered steps from function to no task. The top three, where you choose what to do, are filled.'),
    draw: {
      steps: [
        { mark: '1', label: L('functie en eis', 'function and standard') },
        { mark: '2', label: L('hoe faalt het', 'how can it fail') },
        { mark: '3', label: L('waardoor', 'what causes it') },
        { mark: '4', label: L('wat gebeurt er', 'what happens') },
        { mark: '5', label: L('waarom is het erg', 'why it matters'), on: true },
        { mark: '6', label: L('welke taak', 'which task'), on: true },
        { mark: '7', label: L('geen taak?', 'no task?'), on: true },
      ],
    },
    parts: [
      P('Vraag 1', 'Question 1', 'Wat moet de machine doen, en hoe goed? Zonder functie en eis weet je niet wanneer ze faalt.', 'What must the machine do, and how well? Without function and standard you cannot tell when it fails.'),
      P('Vraag 2 tot 4', 'Questions 2 to 4', 'Hoe faalt het, waardoor, en wat gebeurt er dan? Die antwoorden samen vormen een FMEA-tabel.', 'How can it fail, what causes it, and what happens then? Those answers together form an FMEA table.'),
      P('Vraag 5', 'Question 5', 'Hier begint het kiezen (gekleurd). Waarom is het erg: gevaar, milieu, verloren productie of alleen reparatiekosten?', 'Here the choosing starts (coloured). Why it matters: danger, environment, lost output or only repair costs?'),
      P('Vraag 6 en 7', 'Questions 6 and 7', 'Welke taak voorspelt of voorkomt het? Geen taak? Dan beslis je wat je in plaats daarvan doet.', 'Which task predicts or prevents it? No task? Then you decide what to do instead.'),
    ],
    work: L('Vraag bij een klus in het onderhoudsplan welke storing hij voorkomt. Weet niemand dat, dan zijn de eerste vragen overgeslagen.', 'For a job in the maintenance plan, ask which failure it prevents. If nobody knows, the first questions were skipped.'),
  },

  'eng.reliability.rcm.task': {
    shape: 'taskask',
    name: L('Welke taak? Drie vragen', 'Which task? Three questions'),
    // The decision logic of RCM (Nowlan and Heap, 1978), made much simpler here.
    source: 'https://en.wikipedia.org/wiki/Reliability-centered_maintenance',
    by: L('RCM van Nowlan en Heap, 1978; deze eenvoudige boom is van ons', 'Nowlan and Heap’s RCM, 1978; this simple tree is ours'),
    alt: L('Drie vragen onder elkaar met vier uitkomsten: testen op vaste tijden, de taak uitvoeren, het ontwerp wijzigen of laten draaien.', 'Three questions in a column with four ends: test at fixed times, do the task, change the design or let it run.'),
    draw: {
      ask: [L('merkt iemand dat het uitvalt?', 'does anyone notice it fail?'), L('is er een taak die werkt en loont?', 'is there a task that works and pays?'), L('gevaar voor mens of milieu?', 'danger to people or the environment?')],
      out: [L('test op vaste tijden', 'test at fixed times'), L('voer die taak uit', 'do that task'), L('wijzig het ontwerp', 'change the design'), L('laat het draaien tot storing', 'run it to failure')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
    },
    parts: [
      P('Verborgen', 'Hidden', 'Merkt iemand dat het uitvalt? Zo nee, test op vaste tijden of het nog werkt.', 'Does anyone notice it fail? If no, test at fixed times whether it still works.'),
      P('Een taak', 'A task', 'Is er een taak die werkt en loont? Zo ja, voer die taak uit, zoals trillingen meten.', 'Is there a task that works and pays? If yes, do that task, such as measuring vibration.'),
      P('Geen taak', 'No task', 'Dan vraag je: gevaar voor mens of milieu? Zo ja, wijzig het ontwerp, zodat het gevaar verdwijnt.', 'Then ask: danger to people or the environment? If yes, change the design, so the danger goes away.'),
      P('Alleen geld', 'Money only', 'Geen gevaar? Laat het draaien tot storing. Kies dat bewust en schrijf het op.', 'No danger? Run it to failure. Choose that on purpose and write it down.'),
    ],
    work: L('Een kapotte rookmelder merkt niemand, dus die test je op vaste tijden. Een kapotte ganglamp ziet iedereen, en gevaarlijk is dat meestal niet. Die vervang je pas als hij uitgaat.', 'Nobody notices a broken smoke alarm, so you test it at fixed times. Everybody sees a dead corridor lamp, and it is usually not dangerous. You replace it only when it goes out.'),
  },

  'eng.reliability.program.cycle': {
    shape: 'loop',
    name: L('De kringloop van betrouwbaarheid', 'The reliability loop'),
    own: true,
    alt: L('Een kring van vier stappen: vastleggen, analyseren, aanpassen en meten, en dan weer van voren.', 'A ring of four steps: capture, analyse, change and measure, then round again.'),
    draw: { steps: [L('vastleggen', 'capture'), L('analyseren', 'analyse'), L('aanpassen', 'change'), L('meten', 'measure')] },
    parts: [
      P('Vastleggen', 'Capture', 'Schrijf in de werkorder wat er faalde, hoe, en hoe lang de machine stillag.', 'Write in the work order what failed, how, and how long the machine was down.'),
      P('Analyseren', 'Analyse', 'Analyseer niet alles. Begin bij de machines die de meeste last geven.', 'Do not analyse everything. Start with the machines that cause the most trouble.'),
      P('Aanpassen', 'Change', 'Kies een andere onderhoudstaak, doe de taak vaker of minder vaak, of verander het ontwerp.', 'Choose a different maintenance task, do the task more or less often, or change the design.'),
      P('Meten', 'Measure', 'Kijk of het hielp. Die meting is weer nieuwe data, dus je gaat nog een ronde.', 'Check whether it helped. That result is new data, so you go round again.'),
    ],
    work: L('Een sorteerband loopt vaak vast. Je noteert een maand lang elke stop en ziet dat steeds dezelfde sensor vuil wordt. Je verplaatst die sensor en telt nog een maand.', 'A sorting belt jams often. You note every stop for a month and see that the same sensor keeps getting dirty. You move that sensor and count for another month.'),
  },

  'eng.reliability.availability.lever': {
    shape: 'downtime',
    name: L('Waar de stilstand blijft', 'Where the downtime goes'),
    // Inherent availability leaves out waiting and logistics, operational availability counts them.
    source: 'https://en.wikipedia.org/wiki/Availability',
    by: L('Uit de betrouwbaarheidstechniek, geen vaste bedenker', 'From reliability engineering, no single author'),
    alt: L('Eén stop van 20 uur in stukken: 15 uur wachten en 5 uur repareren. Tel je alleen repareren, dan is hij 99,0% beschikbaar, met de hele stop 96,2%.', 'One stop of 20 hours in pieces: 15 hours of waiting and 5 of repair. Counting repair only it is 99.0% available, with the whole stop 96.2%.'),
    draw: {
      mtbf: 500,
      waits: [
        { name: L('storing opmerken', 'noticing the failure'), hours: 2 }, { name: L('monteur vinden', 'finding a technician'), hours: 3 },
        { name: L('vergunning krijgen', 'getting a permit'), hours: 2 }, { name: L('wachten op een onderdeel', 'waiting for parts'), hours: 8 },
      ],
      repair: { name: L('repareren', 'repair'), hours: 5 }, unit: L('uur', 'hours'),
      inherent: L('beschikbaar: alleen repareren', 'available: repair only'), whole: L('beschikbaar: de hele stop', 'available: the whole stop'),
    },
    parts: [
      P('Eén stop', 'One stop', 'De tijd loopt omlaag: 15 uur wachten, zoals wachten op een onderdeel, en dan 5 uur repareren.', 'Time runs downwards: 15 hours of waiting, such as waiting for parts, and then 5 hours of repair.'),
      P('Inherent beschikbaar: alleen repareren', 'Inherently available: repair only', 'De machine draait 500 uur tussen twee storingen. Met 5 uur repareren is dat 500 van 505 uur.', 'It runs 500 hours between two failures. With 5 hours of repair that is 500 out of 505.'),
      P('Operationeel beschikbaar: de hele stop', 'Operationally available: the whole stop', 'Met al het wachten erbij duurt de stop 20 uur. Dan is het 500 van 520 uur.', 'With all the waiting included the stop takes 20 hours. Then it is 500 out of 520.'),
      P('Vraag', 'Ask', 'Welk stuk van de stop is het langst, en wie kan daar iets aan doen?', 'Which piece of the stop is the longest, and who can do something about it?'),
    ],
    work: L('Een etiketteermachine staat 6 uur stil, en maar 1 uur daarvan is sleutelen. Vraag waar de andere 5 uur bleven, voordat iemand een betere machine voorstelt.', 'A labeller stands still for 6 hours, and only 1 of them is hands-on work. Ask where the other 5 went, before anyone proposes a better machine.'),
  },
};

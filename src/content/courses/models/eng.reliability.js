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
      P('Twee heuvels', 'Two hills', 'Naar rechts loopt de kracht. Hoe hoger de heuvel, hoe vaker die waarde voorkomt.', 'Force grows to the right. The higher the hill, the more often that value occurs.'),
      P('Nieuw', 'New', 'Ook de zwakste onderdelen kunnen meer hebben dan de zwaarste gewone belasting.', 'Even the weakest parts can take more than the heaviest normal load.'),
      P('Na jaren', 'After years', 'Door slijtage, vermoeiing of corrosie schuift de sterkte naar links en lopen exemplaren meer uiteen.', 'Wear, fatigue or corrosion move the strength to the left, and the parts differ more from each other.'),
      P('Overlap', 'Overlap', 'Waar de heuvels elkaar raken, treft een zware belasting soms een zwak exemplaar: hier faalt het.', 'Where the hills meet, a heavy load sometimes hits a weak part: here it fails.'),
    ],
    work: L('Een V-riem breekt bij een gewone start. Vraag dan waardoor zijn sterkte daalde, niet alleen wie er op de knop drukte.', 'A V-belt snaps during a normal start. Ask what lowered its strength, not only who pressed the button.'),
  },

  'eng.reliability.rca.levels': {
    shape: 'iceberg',
    name: L('Drie lagen onder een storing', 'Three layers under a failure'),
    // Physical, human and latent roots: PROACT of Reliability Center, Inc., the firm of the Latino family.
    source: 'https://reliability.com/the-proact-approach-to-rca',
    by: L('PROACT, van het Reliability Center van de familie Latino', 'PROACT, by the Latino family’s Reliability Center'),
    alt: L('Een ijsberg. Boven water de storing. Eronder drie lagen: de fysieke, de menselijke en de latente oorzaak.', 'An iceberg. Above water the failure. Below it three layers: the physical, human and latent root.'),
    draw: {
      over: L('zichtbaar', 'visible'), under: L('verborgen', 'hidden'),
      above: { label: L('storing', 'failure'), note: L('een slang springt', 'a hose bursts') },
      below: [
        { label: L('fysieke oorzaak', 'physical root'), note: L('doorgeschuurd aan het frame', 'rubbed through on the frame') },
        { label: L('menselijke oorzaak', 'human root'), note: L('slang langs het frame gelegd', 'hose routed along the frame') },
        { label: L('latente oorzaak', 'latent root'), note: L('geen tekening van de route', 'no drawing of the route') },
      ],
    },
    parts: [
      P('Fysiek', 'Physical', 'Wat met het materiaal gebeurde: doorgeschuurd aan het frame. Alleen dit oplossen vervangt een onderdeel.', 'What happened to the material: rubbed through on the frame. Fixing only this swaps a part.'),
      P('Menselijk', 'Human', 'De slang langs het frame gelegd: een handeling die je wilt begrijpen, niet bestraffen.', 'The hose routed along the frame: an action you want to understand, not punish.'),
      P('Latent', 'Latent', 'Geen tekening van de route: een gat in de organisatie, dat ook bij andere machines speelt.', 'No drawing of the route: a gap in the organisation that affects other machines too.'),
    ],
    work: L('Zichtbaar is alleen dat een slang springt; de rest is verborgen. Met alleen een nieuwe slang lekt het over een paar maanden weer.', 'Visible is only that a hose bursts; the rest is hidden. With just a new hose, it leaks again within months.'),
  },

  'eng.reliability.criticality.matrix': {
    shape: 'riskmatrix',
    name: L('Risicomatrix', 'Risk matrix'),
    // In defence standards since the 1980s; criticised for ties and arbitrary ranks (Cox).
    source: 'https://en.wikipedia.org/wiki/Risk_matrix',
    by: L('Geen vaste bedenker; in de jaren 80 al in Amerikaanse defensienormen', 'No single author; in US defence standards since the 1980s'),
    alt: L('Een raster van vijf bij vijf met kans naar rechts en gevolg omhoog. De hoek rechtsboven is gekleurd. Twee vakjes met score 10 zijn omlijnd.', 'A five by five grid, chance to the right, consequence upwards. The top right corner is filled. Two cells scoring 10 are outlined.'),
    draw: {
      x: L('kans', 'chance'), y: L('gevolg', 'consequence'), from: 15, same: [[2, 5], [5, 2]],
      high: L('eerst bekijken', 'look at first'), twin: L('zelfde score, ander risico', 'same score, different risk'),
    },
    parts: [
      P('De assen', 'The axes', 'Gevolg is hoe erg uitval is, kans hoe waarschijnlijk. Elk vakje is gevolg maal kans.', 'Consequence is how bad a failure is, chance how likely. Each cell is one times the other.'),
      P('De hoek', 'The corner', 'Die ga je eerst bekijken. De grens kiest elk bedrijf zelf; 15 is een voorbeeld.', 'Those are the ones to look at first. Each company picks the border; 15 is an example.'),
      P('Gelijke score', 'Equal score', 'Zelden maar ernstig en vaak maar klein geven beide 10: zelfde score, ander risico.', 'Rare but severe and frequent but small both give 10: same score, different risk.'),
      P('Let op', 'Note', 'Niet iedereen vindt scores vermenigvuldigen juist. Het is een volgorde om over te praten, geen meting.', 'Not everyone accepts multiplying scores. It is an order to discuss, not a measurement.'),
    ],
    work: L('Een voedingspomp valt zelden uit, maar legt dan alles stil. Een printer loopt vaak vast. Beide kunnen 10 krijgen en vragen heel ander werk.', 'A feed pump rarely fails but then stops everything. A printer jams often. Both can score 10 and need very different work.'),
  },

  'eng.reliability.redundancy.parallel': {
    shape: 'rbd',
    name: L('Serie en parallel', 'Series and parallel'),
    source: 'https://en.wikipedia.org/wiki/Reliability_block_diagram',
    by: L('Het blokschema uit de betrouwbaarheidstechniek, geen vaste bedenker', 'The block diagram of reliability engineering, no single author'),
    alt: L('Twee blokschema’s met machines van 90%. Achter elkaar zijn ze samen 81% beschikbaar, naast elkaar 99%.', 'Two block diagrams with machines of 90%. In a row they are 81% available together, side by side 99%.'),
    draw: { a: 90, b: 90, series: L('in serie', 'in series'), parallel: L('parallel', 'parallel'), block: L('machine', 'machine'), both: L('samen', 'together') },
    parts: [
      P('In serie', 'In series', 'Beide zijn nodig. Je vermenigvuldigt: 90% van 90% is samen 81%.', 'Both are needed. You multiply: 90% of 90% gives 81% together.'),
      P('Parallel', 'Parallel', 'Eén is genoeg. Alles ligt pas stil als beide stilliggen: 10% van 10%, dus 1%.', 'One is enough. It only stops when both are down: 10% of 10%, so 1%.'),
      P('Voorwaarde', 'Condition', 'Die 99% klopt alleen als de twee niet om dezelfde reden tegelijk uitvallen.', 'That 99% holds only if the two do not fail at once for the same reason.'),
      P('Vraag', 'Ask', 'Kijk bij elk systeem welke delen echt allemaal nodig zijn en welke elkaar vervangen.', 'For any system, check which parts are all needed and which can replace each other.'),
    ],
    work: L('Een vuller en een etiketteerder achter elkaar, elk 90% beschikbaar, geven de lijn 81%. Twee compressoren waarvan één genoeg is, halen samen 99%.', 'A filler and a labeller in a row, each 90% available, give the line 81%. Two compressors, one of them enough, reach 99% together.'),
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
      P('Omhoog', 'Upwards', 'Elke trede erboven zegt waarom de trede eronder nodig is.', 'Each step above says why the step below it is needed.'),
      P('Omlaag', 'Downwards', 'Elke trede eronder zegt hoe je het doel erboven gaat halen.', 'Each step below says how you will reach the objective above it.'),
      P('Gebroken lijn', 'Broken line', 'Een klus zonder doel, of een doel zonder plan, laat zien waar de ketting kapot is.', 'A job without an objective, or an objective without a plan, shows where the chain is broken.'),
    ],
    work: L('Het bedrijf wil minder stroomstoringen. Dat wordt een doel voor de kabels, dan een plan voor zwakke moffen. Zo weet de monteur waarom hij graaft.', 'The company wants fewer power cuts. That becomes a goal for the cables, then a plan for weak joints. So the fitter knows why they dig.'),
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
      P('De lijn', 'The line', 'Hoeveel van een groep na zoveel jaren nog niet uitgevallen is.', 'The share of a group that has not yet failed after that many years.'),
      P('Op de MTBF', 'At the MTBF', 'Nog 37% is over. Dus 63% is al uitgevallen, niet de helft.', 'Only 37% is left. So 63% has already failed, not half.'),
      P('Daarna', 'After that', 'Na nog een MTBF blijft weer 37% over van wat er was: 14%, dan 5%.', 'After one more MTBF again 37% of the rest survives: 14%, then 5%.'),
      P('Aanname', 'Assumption', 'Dit geldt alleen bij een constante faalkans, dus zonder slijtage en vroege uitval.', 'This holds only for a constant failure rate, so without wear-out or early failures.'),
    ],
    work: L('Van 100 ventilatoren met een MTBF van 8 jaar halen er zo’n 37 de 8 jaar zonder storing. Plan dus geen acht rustige jaren.', 'Of 100 fans with an MTBF of 8 years, about 37 reach year 8 without a failure. So do not plan on eight quiet years.'),
  },

  'eng.reliability.lcc.replace': {
    shape: 'econlife',
    name: L('Economische levensduur', 'Economic life'),
    // The falling capital recovery cost against the rising operation and maintenance costs (M. S. Jones, Virginia Tech, 1982).
    source: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cf754096-e470-4d9c-ba1d-ea725c243492/content',
    by: L('Uit de technische economie, geen vaste bedenker', 'From engineering economics, no single author'),
    alt: L('Kosten per jaar tegen jaren in gebruik. Bezit daalt, gebruik stijgt, de som is het laagst in jaar 8.', 'Yearly cost against years in use. Owning falls, use rises, the sum is lowest in year 8.'),
    draw: {
      price: 64, first: 4, grow: 2, from: 3, to: 14,
      x: L('jaren in gebruik', 'years in use'), y: L('duizend euro per jaar', 'thousand euros a year'),
      own: L('bezit', 'owning'), run: L('gebruik', 'use'), total: L('samen', 'sum'), best: L('laagste', 'lowest'),
    },
    parts: [
      P('Bezit', 'Owning', 'De prijs van €64.000, verdeeld over de jaren. Langer houden maakt dit per jaar lager.', 'The price of €64,000, spread over the years. Keeping it longer lowers this each year.'),
      P('Gebruik', 'Use', 'Onderhoud, storingen en energie. Gemiddeld per jaar stijgt dit als de machine ouder wordt.', 'Maintenance, failures and energy. The average per year rises as the machine ages.'),
      P('Samen', 'Sum', 'De laagste som, 19 duizend euro per jaar, ligt bij 8 jaren in gebruik: de economische levensduur.', 'The lowest sum, 19 thousand euros a year, is at 8 years in use: the economic life.'),
      P('Vlakke bodem', 'Flat bottom', 'Een jaar eerder of later scheelt weinig. Rente en restwaarde zijn hier weggelaten.', 'A year earlier or later matters little. Interest and resale value are left out here.'),
    ],
    work: L('Een heftruck kan technisch nog jaren mee, maar kost door reparaties elk jaar meer. Vraag dan niet alleen of hij het nog doet.', 'A forklift can technically run for years, but repairs make it cost more each year. So ask more than whether it still works.'),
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
      P('Eén regel', 'One row', 'Elke manier waarop een onderdeel kan falen krijgt een eigen regel.', 'Every way in which an item can fail gets its own row.'),
      P('De score', 'The score', 'Dit is de C van FMECA. Hier: gevolg 4 × kans 3 = 12, op schalen van 1 tot 5.', 'This is the C in FMECA. Here: consequence 4 × likelihood 3 = 12, on scales of 1 to 5.'),
      P('Dan de taak', 'Then the task', 'Bij een zware regel hoort een taak in het plan, zoals een vaste smeerronde.', 'A heavy row gets a task in the plan, such as a fixed greasing round.'),
    ],
    work: L('Lees een regel hardop aan een operator voor. Herkent die niet wat er dan gebeurt, dan is het faaleffect te vaag beschreven.', 'Read a row aloud to an operator. If they do not recognise what happens, the failure effect is described too vaguely.'),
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
      P('Twee keer risico', 'Risk twice', 'Risico nu en risico na de ingreep: beide zijn kans per jaar maal gevolg in euro’s.', 'Risk now and risk after the work: both are chance per year times consequence in euros.'),
      P('Verschil', 'Difference', 'Het weggenomen risico is 32 min 8: 24 duizend euro per jaar. Alleen dat levert de ingreep op.', 'The risk removed is 32 minus 8: 24 thousand euros a year. Only that is gained.'),
      P('Kosten', 'Cost', 'De kosten van de ingreep, uitgesmeerd over de levensduur: 15 duizend euro per jaar.', 'The cost of the work, spread over its life: 15 thousand euros a year.'),
      P('Grens', 'Limit', 'Een veiligheidsrisico boven de grens van het bedrijf moet omlaag, ook als deze som niet klopt.', 'A safety risk above the company’s limit must come down, even if this sum says no.'),
    ],
    work: L('Een beter filtersysteem haalt het risico van €32.000 naar €8.000 per jaar en kost €15.000 per jaar. Je neemt meer weg dan je betaalt.', 'A better filter system cuts the risk from €32,000 to €8,000 a year and costs €15,000 a year. You remove more than you pay.'),
  },

  'eng.reliability.functions.case': {
    shape: 'margin',
    name: L('Wat hij kan en wat nodig is', 'What it can do and what is needed'),
    // Function statements use the performance the user wants, not the design capability (SAE JA1011).
    source: 'https://www.routledge.com/rsc/downloads/10.1201_9781315207179-3_(1).pdf',
    by: L('Uit RCM; de norm SAE JA1011 meet aan wat de gebruiker wil', 'From RCM; the SAE JA1011 standard measures against what users want'),
    alt: L('De capaciteit van een band zakt door slijtage en gaat na onderhoud weer omhoog. Ze blijft boven de eis. De marge is 20 dozen.', 'A conveyor’s capability sags with wear and rises after upkeep. It stays above the need. The margin is 20 boxes.'),
    draw: {
      can: 80, need: 60, low: 64, unit: L('dozen per minuut', 'boxes a minute'),
      canName: L('wat de band kan', 'what the belt can do'), needName: L('wat de inpaklijn nodig heeft', 'what the packing line needs'),
      room: L('marge', 'margin'), upkeep: L('onderhoud', 'upkeep'), x: L('tijd', 'time'),
    },
    parts: [
      P('Capaciteit', 'Capability', 'Wat de band kan: nieuw 80 dozen per minuut. Met de tijd zakt dat door slijtage.', 'What the belt can do: 80 boxes a minute when new. Over time wear pulls it down.'),
      P('De eis', 'The need', 'Wat de inpaklijn nodig heeft: 60 dozen per minuut. Daaraan meet je of hij faalt.', 'What the packing line needs: 60 boxes a minute. You judge failure against that.'),
      P('Marge', 'Margin', 'De 20 dozen ertussen is ruimte waarin slijtage de gebruikers nog niet raakt.', 'The 20 boxes in between are room in which wear does not yet hurt the users.'),
      P('Onderhoud', 'Upkeep', 'Het brengt de capaciteit terug, maar nooit hoger dan wat de band nieuw kon.', 'It brings the capability back, but never above what the belt could do when new.'),
    ],
    work: L('Een koelmachine kan 50 kW en de hal vraagt er 40. Komt er een oven bij en vraagt de hal 55, dan redt onderhoud je niet.', 'A chiller can do 50 kW and the hall needs 40. Add an oven and the hall needs 55: upkeep will not save you.'),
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
        { mark: '5', label: L('waarom erg', 'why it matters'), on: true },
        { mark: '6', label: L('welke taak', 'which task'), on: true },
        { mark: '7', label: L('geen taak?', 'no task?'), on: true },
      ],
    },
    parts: [
      P('Vraag 1', 'Question 1', 'Wat moet het ding doen en hoe goed? Zonder functie en eis bestaat er geen storing.', 'What must the thing do, and how well? Without function and standard there is no failure.'),
      P('Vraag 2 tot 4', 'Questions 2 to 4', 'Hoe faalt het, waardoor, en wat gebeurt er dan? Samen is dit een FMEA-tabel.', 'How can it fail, what causes it, and what happens then? Together this is an FMEA table.'),
      P('Vraag 5', 'Question 5', 'Waarom erg: gevaar, milieu, verloren productie of alleen reparatiekosten?', 'Why it matters: danger, environment, lost output or only repair costs?'),
      P('Vraag 6 en 7', 'Questions 6 and 7', 'Je kiest welke taak helpt. Bij geen taak? Dan beslis je wat je in plaats daarvan doet.', 'You choose which task helps. No task? Then you decide what to do instead.'),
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
      ask: [L('merkt iemand dat het uitvalt?', 'does anyone notice it fail?'), L('is er een taak die werkt en loont?', 'is there a task that works and pays?'), L('gevaar voor mens of milieu?', 'danger to people or nature?')],
      out: [L('test op vaste tijden', 'test at fixed times'), L('voer die taak uit', 'do that task'), L('wijzig het ontwerp', 'change the design'), L('laat het draaien tot storing', 'run it to failure')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
    },
    parts: [
      P('Verborgen', 'Hidden', 'Vraag eerst: merkt iemand dat het uitvalt? Zo nee, test op vaste tijden of het werkt.', 'First ask: does anyone notice it fail? If no, test at fixed times whether it works.'),
      P('Een taak', 'A task', 'Is er een taak die werkt en loont? Zo ja, voer die taak uit, zoals meten.', 'Is there a task that works and pays? If yes, do that task, such as measuring.'),
      P('Geen taak', 'No task', 'Dan de vraag: gevaar voor mens of milieu? Zo ja, wijzig het ontwerp.', 'Then ask: danger to people or nature? If yes, change the design.'),
      P('Alleen geld', 'Money only', 'Geen gevaar en geen goede taak? Dan laat het draaien tot storing, bewust en opgeschreven.', 'No danger and no good task? Then run it to failure, on purpose and written down.'),
    ],
    work: L('Een rookmelder die stuk is, merkt niemand: die test je. Een lamp in de gang zie je uitvallen en niemand loopt gevaar: die laat je branden.', 'Nobody notices a broken smoke alarm, so you test it. You see a corridor lamp go out and no one is at risk: leave it burning.'),
  },

  'eng.reliability.program.cycle': {
    shape: 'loop',
    name: L('De kringloop van betrouwbaarheid', 'The reliability loop'),
    own: true,
    alt: L('Een kring van vier stappen: vastleggen, analyseren, aanpassen en meten, en dan weer van voren.', 'A ring of four steps: capture, analyse, change and measure, then round again.'),
    draw: { steps: [L('vastleggen', 'capture'), L('analyseren', 'analyse'), L('aanpassen', 'change'), L('meten', 'measure')] },
    parts: [
      P('Vastleggen', 'Capture', 'Wat faalde, hoe en hoe lang het stillag, in de werkorder.', 'What failed, how, and how long it was down, in the work order.'),
      P('Analyseren', 'Analyse', 'Niet alles: begin bij de machines die de meeste last geven.', 'Not everything: start with the machines that cause the most trouble.'),
      P('Aanpassen', 'Change', 'Een andere taak, een ander interval of een ander ontwerp.', 'A different task, a different interval or a different design.'),
      P('Meten', 'Measure', 'Kijk of het hielp. Die meting is weer nieuwe data, dus je gaat nog een ronde.', 'Check whether it helped. That result is new data, so you go round again.'),
    ],
    work: L('Een sorteerband loopt vaak vast. Je noteert een maand elke stop, ziet dat één sensor vervuilt, verplaatst hem en telt opnieuw.', 'A sorting belt jams often. You note every stop for a month, find one sensor getting dirty, move it and count again.'),
  },

  'eng.reliability.availability.lever': {
    shape: 'downtime',
    name: L('Waar de stilstand blijft', 'Where the downtime goes'),
    // Inherent availability leaves out waiting and logistics, operational availability counts them.
    source: 'https://en.wikipedia.org/wiki/Availability',
    by: L('Uit de betrouwbaarheidstechniek, geen vaste bedenker', 'From reliability engineering, no single author'),
    alt: L('Eén stop van 20 uur in stukken: 15 uur wachten en 5 uur repareren. Alleen repareren geeft 99,0%, de hele stop 96,2%.', 'One stop of 20 hours in pieces: 15 hours of waiting and 5 of repair. Repair only gives 99.0%, the whole stop 96.2%.'),
    draw: {
      mtbf: 500,
      waits: [
        { name: L('opmerken', 'noticing'), hours: 2 }, { name: L('monteur', 'technician'), hours: 3 },
        { name: L('vergunning', 'permit'), hours: 2 }, { name: L('onderdeel', 'parts'), hours: 8 },
      ],
      repair: { name: L('repareren', 'repair'), hours: 5 }, unit: L('uur', 'hours'),
      inherent: L('alleen repareren', 'repair only'), whole: L('de hele stop', 'the whole stop'),
    },
    parts: [
      P('Eén stop', 'One stop', 'Van boven naar beneden loopt de tijd: wachten op opmerken, monteur, vergunning en onderdeel, dan repareren.', 'Time runs downwards: waiting for noticing, technician, permit and parts, then the repair.'),
      P('Inherent', 'Inherent', 'Telt alleen repareren. Met 500 uur tussen storingen is dat 500 van 505 uur.', 'Counts repair only. With 500 hours between failures that is 500 out of 505 hours.'),
      P('Operationeel', 'Operational', 'Telt de hele stop van 20 uur: 500 van de 520 uur is de machine beschikbaar.', 'Counts the whole 20-hour stop: the machine is available 500 out of 520 hours.'),
      P('Vraag', 'Ask', 'Welk stuk van de stop is het langst, en wie kan daar iets aan doen?', 'Which piece of the stop is the longest, and who can do something about it?'),
    ],
    work: L('Een etiketteermachine staat 6 uur stil, waarvan 1 uur sleutelen. Vraag waar de andere 5 uur bleven voordat je over een betere machine praat.', 'A labeller stands still for 6 hours, 1 of them hands-on. Ask where the other 5 went before you talk about a better machine.'),
  },
};

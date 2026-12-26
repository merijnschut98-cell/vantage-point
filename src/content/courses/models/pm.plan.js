// Model cards of pm.plan (planning): the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'pm.plan.wbs.tree': {
    shape: 'blocks',
    name: L('WBS: een boom van het werk', 'WBS: a tree of the work'),
    // PERT/COST guide of DoD and NASA, June 1962, and the 100% rule.
    source: 'https://en.wikipedia.org/wiki/Work_breakdown_structure',
    by: L('Beschreven door het Amerikaanse ministerie van Defensie en NASA, 1962', 'Described by the US Department of Defense and NASA, 1962'),
    alt: L('Een boom: bovenaan het project, daaronder drie resultaten, en onder elk resultaat drie werkpakketten.', 'A tree: the project at the top, three deliverables below it, and three work packages under each deliverable.'),
    draw: {
      note: L('de resultaten in een boom', 'the deliverables in a tree'),
      top: L('Het project', 'The project'),
      points: [L('nieuwe indeling', 'new layout'), L('werkende kassa', 'working till'), L('nieuw menu', 'new menu')],
      facts: L('onderaan de werkpakketten', 'at the bottom the work packages'),
    },
    parts: [
      P('Project', 'Project', 'Bovenaan staat het hele project.', 'The whole project is at the top.'),
      P('Resultaten', 'Deliverables', 'Daaronder staat wat er aan het eind bestaat en te controleren is.', 'Below it is what exists at the end and can be checked.'),
      P('Werkpakketten', 'Work packages', 'Onderaan staan de kleine stukken werk waarmee je elk resultaat maakt.', 'At the bottom are the small pieces of work that make each deliverable.'),
      P('100%-regel', '100% rule', 'De takken dekken samen al het werk, en niets buiten het project.', 'Together the branches cover all the work, and nothing outside the project.'),
    ],
    work: L('Bij de verbouwing van een kantine zijn ‘een nieuwe indeling’, ‘een werkende kassa’ en ‘een nieuw menu’ resultaten. ‘De kassa bestellen’ is een werkpakket.', 'In a canteen refit, “a new layout”, “a working till” and “a new menu” are deliverables. “Order the till” is a work package.'),
  },

  'pm.plan.scope.a4': {
    shape: 'sheet',
    name: L('De scope op één A4', 'The scope on one page'),
    own: true,
    alt: L('Een blad met vijf regels: doel, deliverables, buiten scope, aannames en acceptatie, elk met de vraag die de regel beantwoordt.', 'A page with five rows: goal, deliverables, out of scope, assumptions and acceptance, each with the question it answers.'),
    draw: {
      widths: [108, 188],
      rows: [
        { cells: [L('Doel', 'Goal'), L('wat je wilt bereiken', 'what you want to reach')] },
        { cells: [L('Deliverables', 'Deliverables'), L('wat het project oplevert', 'what the project delivers')] },
        { cells: [L('Buiten scope', 'Out of scope'), L('wat je niet doet', 'what you do not do')] },
        { cells: [L('Aannames', 'Assumptions'), L('wat je voor waar houdt', 'what you take as true')] },
        { cells: [L('Acceptatie', 'Acceptance'), L('hoe je weet dat het af is', 'how you know it is done')] },
      ],
    },
    parts: [
      P('Doel en deliverables', 'Goal and deliverables', 'Het doel is wat je wilt bereiken. De deliverables zijn de resultaten die het project daarvoor oplevert.', 'The goal is what you want to reach. The deliverables are the results the project delivers for it.'),
      P('Buiten scope', 'Out of scope', 'Hier noem je met naam wat je niet doet. Zo kun je er later op wijzen.', 'Here you name what you will not do. Later you can point to it.'),
      P('Aannames', 'Assumptions', 'Dit is wat je voor waar houdt zonder bewijs. Klopt het niet, dan loopt je plan gevaar.', 'This is what you take as true without proof. If it is wrong, your plan is in danger.'),
      P('Acceptatie', 'Acceptance', 'Zo weet je dat het af is: met een eis die je met ja of nee kunt controleren.', 'This is how you know it is done: a requirement you can check with yes or no.'),
    ],
    work: L('Bij de verbouwing van een kantine zet je ‘de keuken’ buiten scope. Een aanname is: de kantine kan in augustus een week dicht.', 'For a canteen refit you put “the kitchen” out of scope. One assumption: the canteen can close for a week in August.'),
  },

  'pm.plan.products.external': {
    shape: 'steps',
    name: L('Productgericht plannen', 'Product-based planning'),
    source: 'https://en.wikipedia.org/wiki/Product-based_planning',
    by: L('Uit PRINCE2, een Britse projectmethode', 'From PRINCE2, a British project method'),
    alt: L('Vier pijlen onder elkaar: eindproduct, productboom, beschrijving en stroomschema, met bij elke stap de vraag.', 'Four arrows from top to bottom: end product, product tree, description and flow diagram, each with its question.'),
    draw: {
      steps: [
        { label: L('eindproduct', 'end product'), ask: L('Wanneer accepteert de klant het?', 'When does the client accept it?') },
        { label: L('productboom', 'product tree'), ask: L('Welke producten horen erbij?', 'Which products belong to it?') },
        { label: L('beschrijving', 'description'), ask: L('Wanneer is een product goed?', 'When is a product good?') },
        { label: L('stroomschema', 'flow diagram'), ask: L('In welke volgorde ontstaan ze?', 'In which order are they made?') },
      ],
    },
    parts: [
      P('Eindproduct', 'End product', 'Wanneer accepteert de klant het? Dat schrijf je op voordat je iets anders plant.', 'When does the client accept it? You write that down before you plan anything else.'),
      P('Productboom', 'Product tree', 'Welke producten horen erbij? Je hangt ook tussenproducten en besluiten in de boom.', 'Which products belong to it? You also put intermediate products and decisions in the tree.'),
      P('Beschrijving', 'Description', 'Wanneer is een product goed? Noteer ook wie het maakt en goedkeurt.', 'When is a product good? You also write down who makes it and who approves it.'),
      P('Stroomschema', 'Flow diagram', 'In welke volgorde ontstaan ze? Pijlen tonen dat. Producten van buiten staan meestal in een ovaal.', 'In which order are they made? Arrows show it. Products from outside usually sit in ovals.'),
    ],
    work: L('Een nieuw rooster voor een kantine is het eindproduct. Het akkoord van de ondernemingsraad maak je niet zelf: dat komt van buiten.', 'A new roster for a canteen is the end product. You do not make the consent of the works council yourself: it comes from outside.'),
  },

  'pm.plan.control.rolling': {
    shape: 'horizon',
    name: L('Plannen in golven', 'Rolling wave planning'),
    own: true,
    alt: L('Bovenaan vier kleine werkpakketten voor de komende weken, dan een vast moment, en daaronder twee grote grove blokken voor later.', 'At the top four small work packages for the coming weeks, then a fixed moment, and below two large rough blocks for later.'),
    draw: {
      near: L('Komende 6 tot 8 weken', 'The coming 6 to 8 weeks'),
      pack: L('werkpakketten met een eigenaar en een schatting', 'work packages with an owner and an estimate'),
      moment: L('vast moment, zoals een faseovergang', 'fixed moment, such as a phase change'),
      far: L('Verder weg staan grove blokken', 'Further away are rough blocks'),
      blocks: [L('deel 2', 'part 2'), L('deel 3', 'part 3')],
      rough: L('doel, omvang en budget', 'goal, size and budget'),
    },
    parts: [
      P('Dichtbij', 'Close by', 'De komende 6 tot 8 weken staan in werkpakketten met een eigenaar en een schatting.', 'The coming 6 to 8 weeks are in work packages with an owner and an estimate.'),
      P('Grof blok', 'Rough block', 'Verder weg heeft een blok een doel, omvang en budget, maar nog geen taken.', 'Further away a block has a goal, size and budget, but no tasks yet.'),
      P('Vast moment', 'Fixed moment', 'Op een afgesproken moment werk je het volgende blok uit in taken. Dat is de volgende golf.', 'At an agreed moment you work out the next block into tasks. That is the next wave.'),
    ],
    work: L('Verbouw je een kantine in drie delen, plan dan deel 1 per week. Van deel 2 en deel 3 leg je alleen vast wat ze opleveren en mogen kosten.', 'If you refit a canteen in three parts, plan part 1 week by week. For part 2 and part 3 you only fix what they deliver and may cost.'),
  },

  'pm.plan.network.backward': {
    shape: 'activity',
    name: L('Het vakje van een activiteit', 'The box of one activity'),
    // The critical path method and total float: Kelley and Walker at the 1959 Eastern Joint Computer Conference. They drew every
    // job as an arrow; a box a job is the precedence diagram: https://en.wikipedia.org/wiki/Precedence_diagram_method
    source: 'https://mosaicprojects.com.au/PDF/PM-History_Critical_Path_Planning_&_Scheduling_Kelley_and_Walker_1959.pdf',
    by: L('Kritieke pad: Kelley en Walker, 1959. Zij tekenden pijlen; een vakje per activiteit is nu gangbaar', 'Critical path: Kelley and Walker, 1959. They drew arrows; a box per activity is common now'),
    alt: L('Een activiteit van 4 weken: vroegste start 3 en einde 7 boven, laatste start 5 en einde 9 onder, totale speling 2 weken in het midden.', 'An activity of 4 weeks: earliest start 3 and finish 7 above, latest start 5 and finish 9 below, total float 2 weeks in the middle.'),
    draw: {
      es: 3, dur: 4, lf: 9, unit: L('weken', 'weeks'),
      esName: L('vroegste start', 'earliest start'), efName: L('vroegste einde', 'earliest finish'),
      lsName: L('laatste start', 'latest start'), lfName: L('laatste einde', 'latest finish'),
      durName: L('duur', 'duration'), float: L('totale speling', 'total float'),
      forward: L('heenrekening', 'forward pass'), backward: L('terugrekening', 'backward pass'),
    },
    parts: [
      P('Heenrekening', 'Forward pass', 'Zo vroeg kan het. Het vroegste einde is de vroegste start plus de duur.', 'This is how early it can be. The earliest finish is the earliest start plus the duration.'),
      P('Terugrekening', 'Backward pass', 'Zo laat mag het uiterlijk. De laatste start is het laatste einde min de duur.', 'This is how late it may be. The latest start is the latest finish minus the duration.'),
      P('Totale speling', 'Total float', 'Zoveel mag de activiteit uitlopen zonder dat de einddatum schuift. Bij nul ligt zij op het kritieke pad.', 'The activity may slip this much without moving the end. At zero it is on the critical path.'),
    ],
    work: L('Een kantine schilderen duurt 4 weken. Het kan na week 3 beginnen en moet eind week 9 klaar zijn. De schilder mag dus ook pas na week 5 beginnen.', 'Painting a canteen takes 4 weeks. It can start after week 3 and must be done by the end of week 9. So the painter may also wait until after week 5.'),
  },

  'pm.plan.compress.two': {
    shape: 'crashfast',
    name: L('Twee manieren om te versnellen', 'Two ways to speed up'),
    own: true,
    alt: L('Drie keer bouwen en testen op dezelfde tijdschaal: zoals gepland, met korter bouwen, en met testen dat al tijdens het bouwen begint.', 'Building and testing three times on one time scale: as planned, with shorter building, and with testing that starts during building.'),
    draw: {
      first: { name: L('bouwen', 'build'), weeks: 6 }, second: { name: L('testen', 'test'), weeks: 4 }, shorter: 2, overlap: 2,
      unit: L('weken', 'weeks'), earlier: L('eerder klaar', 'earlier'), planned: L('Gepland', 'Planned'),
      crash: L('Crashing kost vooral geld', 'Crashing costs mostly money'), fast: L('Fast-tracking kost vooral risico', 'Fast-tracking mainly costs risk'),
      overlaps: L('tegelijk', 'at once'),
    },
    parts: [
      P('Crashing', 'Crashing', 'Extra mensen, overwerk of geld maken een activiteit korter, zodat je eerder klaar bent.', 'Extra people, overtime or money make an activity shorter, so you finish earlier.'),
      P('Fast-tracking', 'Fast-tracking', 'Je doet activiteiten deels tegelijk, zoals testen tijdens het bouwen. Verandert er iets, dan moet werk opnieuw.', 'You do activities partly at once, such as testing while building. If something changes, work must be redone.'),
      P('Kritieke pad', 'Critical path', 'Beide helpen alleen daar, omdat daar de einddatum meeschuift.', 'Both only help there, because that is where the end date moves.'),
    ],
    work: L('Een kantine moet eerder open. Een tweede schilder inhuren is crashing. De vloer al leggen in het deel dat klaar is, terwijl elders nog wordt geschilderd, is fast-tracking.', 'A canteen must open earlier. Hiring a second painter is crashing. Laying the floor in the part that is done, while painting goes on elsewhere, is fast-tracking.'),
  },

  'pm.plan.estimate.range': {
    shape: 'hill',
    name: L('Driepuntsschatting', 'Three-point estimate'),
    source: 'https://en.wikipedia.org/wiki/Program_evaluation_and_review_technique',
    by: L('PERT, voor de Amerikaanse marine, 1958', 'PERT, for the US Navy, 1958'),
    alt: L('Een scheve heuvel van 4 tot 14 dagen met de top bij 6. Een streepjeslijn staat bij het PERT-gemiddelde van 7 dagen.', 'A leaning hill from 4 to 14 days with its top at 6. A dashed line stands at the PERT average of 7 days.'),
    draw: {
      o: 4, m: 6, p: 14, unit: L('dagen', 'days'),
      oName: L('optimistisch', 'optimistic'), mName: L('meest waarschijnlijk', 'most likely'), pName: L('pessimistisch', 'pessimistic'),
      mean: L('PERT-gemiddelde', 'PERT average'),
    },
    parts: [
      P('Optimistisch', 'Optimistic', 'Zo lang duurt het als alles meezit.', 'This is how long it takes if everything goes well.'),
      P('Meest waarschijnlijk', 'Most likely', 'De top van de heuvel: een gewone gang van zaken. In het gemiddelde telt dit getal vier keer.', 'The top of the hill: an ordinary course of events. In the average this figure counts four times.'),
      P('Pessimistisch', 'Pessimistic', 'Zo lang duurt het als het tegenzit. Dat ligt vaak ver van het gewone geval.', 'It takes this long if things go against you. That is often far from the ordinary case.'),
      P('PERT-gemiddelde', 'PERT average', 'De lange kant van de heuvel trekt het gemiddelde boven het meest waarschijnlijke getal.', 'The long side of the hill pulls the average above the most likely figure.'),
    ],
    work: L('Vraag een schilder hoe lang een kantine duurt als alles meezit, hoe lang meestal, en hoe lang als het tegenzit. Met maar één getal weet je niet hoe zeker hij is.', 'Ask a painter how long a canteen takes if all goes well, how long usually, and how long if things go wrong. With only one figure you do not know how sure they are.'),
  },

  'pm.plan.techniques.bottomup': {
    shape: 'stairs',
    name: L('Drie manieren van schatten', 'Three ways to estimate'),
    own: true,
    alt: L('Drie treden van onder naar boven: analoog, parametrisch en bottom-up. Hoger is trager en nauwkeuriger.', 'Three steps from bottom to top: analogous, parametric and bottom-up. Higher is slower and more accurate.'),
    draw: {
      note: L('snel en grof', 'quick and rough'),
      steps: [
        { mark: '1', label: L('Analoog schatten', 'Analogous estimating'), sub: L('een eerder project', 'an earlier project') },
        { mark: '2', label: L('Parametrisch schatten', 'Parametric estimating'), sub: L('een normgetal maal een aantal', 'a norm figure times a quantity') },
        { mark: '3', label: L('Bottom-up schatten', 'Bottom-up estimating'), sub: L('elk werkpakket apart', 'each work package') },
      ],
    },
    parts: [
      P('Analoog', 'Analogous', 'Je kijkt hoe lang een eerder project echt duurde. Dat werkt alleen als het er echt op lijkt.', 'You look at how long an earlier project really took. It only works if they are alike.'),
      P('Parametrisch', 'Parametric', 'Je rekent een normgetal maal een aantal. Vraag altijd waar het normgetal vandaan komt.', 'You take a norm figure times a quantity. Always ask where the norm figure comes from.'),
      P('Bottom-up', 'Bottom-up', 'Wie het werk doet, schat elk werkpakket apart. Die som is het nauwkeurigst, maar kost de meeste tijd.', 'Whoever does the work estimates each work package separately. That sum is most accurate but takes longest.'),
    ],
    work: L('Hoe lang duurt het om 60 lockers te schilderen? Je kijkt naar de vorige keer, je rekent met een half uur per locker, of de schilder schat elke stap.', 'How long does it take to paint 60 lockers? You look at last time, you count half an hour per locker, or the painter estimates every step.'),
  },

  'pm.plan.spread.confidence': {
    shape: 'scurve',
    name: L('P50 en P80', 'P50 and P80'),
    own: true,
    alt: L('Een S-vormige lijn: de kans dat het werk af is stijgt met de tijd. P50 ligt op 25 weken, P80 op 30 weken.', 'An S-shaped line: the chance that the work is done rises with time. P50 is at 25 weeks, P80 at 30 weeks.'),
    draw: { mean: 25, sd: 6, x: L('weken', 'weeks'), y: L('kans dat het werk dan af is', 'chance that the work is done') },
    parts: [
      P('De lijn', 'The line', 'Hoe later de datum, hoe groter de kans dat het werk dan af is.', 'The later the date, the bigger the chance that the work is done.'),
      P('P50', 'P50', 'Kies je deze datum, dan ben je ongeveer de helft van de keren te laat.', 'If you choose this date, you are late about half the time.'),
      P('P80', 'P80', 'Deze datum ligt later en haal je in ongeveer 80% van de gevallen.', 'This date is later, and you meet it in about 80% of cases.'),
      P('Aanname', 'Assumption', 'De lijn gaat uit van een normale verdeling. In het echt zijn tegenvallers vaak groter dan meevallers.', 'The line assumes a normal distribution. In reality, setbacks are often bigger than windfalls.'),
    ],
    work: L('Je zegt bij een verbouwing: “We verwachten 25 weken. Met ongeveer 80% zekerheid zijn we binnen 30 weken klaar.” Zo hoort de klant ook hoe zeker je bent.', 'For a refit you say: “We expect 25 weeks. We are about 80% sure to finish within 30 weeks.” That way the client also hears how sure you are.'),
  },

  'pm.plan.chain.buffer': {
    shape: 'pooled',
    name: L('Eén gedeelde projectbuffer', 'One shared project buffer'),
    source: 'https://en.wikipedia.org/wiki/Critical_chain_project_management',
    by: L('Eliyahu Goldratt, Critical Chain, 1997', 'Eliyahu Goldratt, Critical Chain, 1997'),
    alt: L('Boven vier taken met elk hun eigen marge, samen 28 weken. Onder dezelfde taken zonder marge met één buffer erachter, samen 22 weken.', 'Above, four tasks with their own margin, 28 weeks together. Below, the same tasks without margin and one buffer behind them, 22 weeks.'),
    draw: {
      tasks: [{ with: 8, without: 5 }, { with: 6, without: 3 }, { with: 10, without: 6 }, { with: 4, without: 2 }], share: 0.5, unit: L('weken', 'weeks'),
      before: L('Marge in elke taak', 'Margin in every task'), after: L('Eén buffer aan het eind', 'One buffer at the end'),
      task: L('taak', 'task'), margin: L('marge', 'margin'), buffer: L('projectbuffer', 'project buffer'),
    },
    parts: [
      P('Marge per taak', 'Margin per task', 'Iedereen telt stilletjes extra tijd bij zijn taak op. Die raakt meestal ongemerkt op.', 'Everyone quietly adds extra time to their task. It is usually used up unnoticed.'),
      P('Taak', 'Task', 'Elke taak krijgt een duur die je ongeveer de helft van de keren haalt.', 'Each task gets a duration you meet about half the time.'),
      P('Projectbuffer', 'Project buffer', 'Eén buffer aan het eind krijgt een deel van de weggehaalde tijd. Een vuistregel is de helft.', 'One buffer at the end gets part of the time removed. A rule of thumb is half.'),
    ],
    work: L('Vraag schilder, timmerman en elektricien om een duur zonder marge en zet de reserve zichtbaar achteraan. Zo ziet iedereen hoeveel er nog over is.', 'Ask the painter, carpenter and electrician for a duration without margin and put the reserve visibly at the end. That way everyone sees how much is left.'),
  },

  'pm.plan.chain.fever': {
    shape: 'fever',
    name: L('Koortsgrafiek', 'Fever chart'),
    source: 'https://en.wikipedia.org/wiki/Critical_chain_project_management',
    by: L('Hoort bij Goldratts critical chain; de tekening is van ons', 'Part of Goldratt’s critical chain; the drawing is ours'),
    alt: L('Een grafiek met de kritieke keten naar rechts en de gebruikte buffer omhoog, in groen, oranje en rood. Drie punten lopen van groen naar oranje.', 'A chart with the critical chain to the right and the buffer used upwards, in green, amber and red. Three dots go from green to amber.'),
    draw: {
      amber: [20, 88], red: [38, 98], path: [[5, 4], [25, 20], [50, 62]],
      x: L('kritieke keten af', 'critical chain done'), y: L('projectbuffer op', 'project buffer used'),
      green: L('groen: je doet niets', 'green: you do nothing'), orange: L('oranje: je maakt een plan', 'amber: you make a plan'), halt: L('rood: je grijpt in', 'red: you act'),
    },
    parts: [
      P('De assen', 'The axes', 'Naar rechts zie je hoeveel van de kritieke keten af is, omhoog hoeveel van de projectbuffer op is.', 'To the right is the critical chain done, upwards the project buffer used, both in percent.'),
      P('De kleuren', 'The colours', 'Groen: je doet niets. Oranje: je maakt een plan. Rood: je grijpt in.', 'Green: you do nothing. Amber: you make a plan. Red: you act.'),
      P('De lijn', 'The line', 'Loopt de lijn steil omhoog, dan raakt de buffer sneller op dan het werk vordert.', 'If the line climbs steeply, the buffer runs out faster than the work progresses.'),
      P('De grenzen', 'The borders', 'Die spreek je zelf af. Aan het eind mag er meer buffer op zijn dan aan het begin.', 'You agree these yourselves. Near the end more buffer may be used than at the start.'),
    ],
    work: L('Halverwege de verhuizing van een kantoor is 62% van de buffer op. Dat is oranje: het team spreekt nu af wie er bijspringt als het rood wordt.', 'Halfway through an office move, 62% of the buffer is used. That is amber: the team agrees now who will step in if it turns red.'),
  },

  'pm.plan.raci.letters': {
    shape: 'raci',
    name: L('RACI', 'RACI'),
    own: true,
    alt: L('Een tabel met drie resultaten en drie mensen. In elke regel staat precies één A, bij de chef.', 'A table with three deliverables and three people. Every row has exactly one A, with the manager.'),
    draw: {
      people: [L('jij', 'you'), L('chef', 'manager'), L('monteur', 'fitter')],
      rows: [
        { what: L('meetplan', 'measuring plan'), letters: ['R', 'A', 'C'] },
        { what: L('rooster', 'roster'), letters: ['C', 'A', 'R'] },
        { what: L('handleiding', 'manual'), letters: ['R', 'A', 'I'] },
      ],
      legend: [L('doet het werk', 'does the work'), L('is eigenaar', 'owns the result'), L('geeft vooraf input', 'gives input before'), L('hoort het achteraf', 'hears it after')],
    },
    parts: [
      P('R: Responsible', 'R: Responsible', 'Deze persoon doet het werk.', 'This person does the work.'),
      P('A: Accountable', 'A: Accountable', 'Deze persoon is eigenaar van het resultaat en zegt dat het klaar is. Het is er precies één.', 'This person owns the result and says it is done. There is exactly one.'),
      P('C: Consulted', 'C: Consulted', 'Deze persoon geeft vooraf input: jullie praten voordat het besluit valt.', 'This person gives input before the decision, in a two-way talk.'),
      P('I: Informed', 'I: Informed', 'Deze persoon hoort het achteraf, zoals de monteur bij de handleiding.', 'This person hears it after the decision, like the fitter with the manual.'),
    ],
    work: L('Jij maakt het meetplan en vraagt de monteur vooraf om advies. De chef zegt of het af is. Bij het rooster is het andersom: de monteur maakt het en vraagt jou.', 'You make the measuring plan and ask the fitter for advice first. The manager says whether it is done. For the roster it is the other way round: the fitter makes it and asks you.'),
  },

  'pm.plan.capacity.histogram': {
    shape: 'overload',
    name: L('Resourcehistogram', 'Resource histogram'),
    own: true,
    alt: L('Staven met de geplande uren per week en een lijn op 6 beschikbare uren. In week 2 en 3 steekt een deel boven de lijn uit.', 'Bars with planned hours per week and a line at 6 available hours. In weeks 2 and 3 a part sticks out above the line.'),
    draw: { hours: [5, 9, 12, 4], available: 6, unit: L('uur', 'h'), week: L('week', 'week'), line: L('beschikbaar', 'available'), over: L('overbelasting', 'overallocation') },
    parts: [
      P('Staven', 'Bars', 'Elke staaf toont hoeveel projecturen er die week voor één persoon of rol gepland staan.', 'Each bar shows how many project hours are planned that week for one person or role.'),
      P('Beschikbaar', 'Available', 'Dit blijft er echt over na overleg, storingen en gewoon werk. Het zijn dus niet de contracturen.', 'This is what is really left after meetings, breakdowns and normal work, so not the contract hours.'),
      P('Overbelasting', 'Overallocation', 'Dit is alles boven de lijn. Er is dan meer werk gepland dan er uren zijn.', 'This is everything above the line. More work is planned than there are hours.'),
    ],
    work: L('Een ploegleider heeft 6 uur per week voor je project. In week 3 staan er 12 gepland: twee keer zoveel. Bespreek dat nu met hem, niet pas in week 3.', 'A shift leader has 6 hours a week for your project. In week 3, 12 are planned: twice as many. Discuss that now, not in week 3.'),
  },

  'pm.plan.riskvalue.respons': {
    shape: 'fivefold',
    name: L('Vijf responsen op een bedreiging', 'Five responses to a threat'),
    source: 'https://4squareviews.com/2018/08/12/6th-edition-pmbok-guide-process-11-5-plan-risk-responses-tools-and-techniques-2/',
    by: L('PMBOK Guide van PMI, 6e editie, 2017', 'PMI’s PMBOK Guide, 6th edition, 2017'),
    alt: L('Een rotsblok met een uitroepteken en vijf pijlen naar vijf responsen: vermijden, overdragen, verminderen, accepteren en escaleren.', 'A boulder with an exclamation mark and five arrows to five responses: avoid, transfer, mitigate, accept and escalate.'),
    draw: {
      ways: [
        { name: L('Vermijden', 'Avoid'), does: L('plan aanpassen', 'change the plan') },
        { name: L('Overdragen', 'Transfer'), does: L('contract of verzekering', 'contract or insurance') },
        { name: L('Verminderen', 'Mitigate'), does: L('kans of schade kleiner', 'chance or damage smaller') },
        { name: L('Accepteren', 'Accept'), does: L('zelf dragen', 'carry it yourself') },
        { name: L('Escaleren', 'Escalate'), does: L('naar de sponsor', 'to the sponsor') },
      ],
    },
    parts: [
      P('Vermijden', 'Avoid', 'Je kunt het plan aanpassen, zodat het niet meer kan gebeuren.', 'You change the plan so that it can no longer happen.'),
      P('Overdragen', 'Transfer', 'Een ander betaalt de schade of een deel ervan, via een contract of verzekering.', 'Someone else pays for the damage or part of it, through a contract or insurance.'),
      P('Verminderen', 'Mitigate', 'Je maakt de kans of schade kleiner.', 'You make the chance or damage smaller.'),
      P('Accepteren', 'Accept', 'Je gaat het zelf dragen, vaak met een reserve.', 'You carry it yourself, often with a reserve.'),
      P('Escaleren', 'Escalate', 'Het valt buiten jouw bevoegdheid, dus je brengt het naar de sponsor.', 'It is outside your authority, so you take it to the sponsor.'),
    ],
    work: L('Het dak kan lekken terwijl je schildert. Eerst het dak vernieuwen is vermijden. Een zeil spannen is verminderen.', 'The roof may leak while you paint. Renewing the roof first is avoiding. Hanging a sheet is mitigating.'),
  },
};

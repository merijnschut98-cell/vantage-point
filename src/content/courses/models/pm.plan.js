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
    work: L('Bij een kantine zijn ‘een nieuwe indeling’, ‘een werkende kassa’ en ‘een nieuw menu’ resultaten. ‘De kassa bestellen’ is een werkpakket.', 'For a canteen, “a new layout”, “a working till” and “a new menu” are deliverables. “Order the till” is a work package.'),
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
        { cells: [L('Deliverables', 'Deliverables'), L('wat het oplevert', 'what it delivers')] },
        { cells: [L('Buiten scope', 'Out of scope'), L('wat je niet doet', 'what you do not do')] },
        { cells: [L('Aannames', 'Assumptions'), L('wat je voor waar houdt', 'what you take as true')] },
        { cells: [L('Acceptatie', 'Acceptance'), L('hoe je weet dat het af is', 'how you know it is done')] },
      ],
    },
    parts: [
      P('Doel en deliverables', 'Goal and deliverables', 'Het doel is wat je wilt bereiken; de deliverables zijn wat het oplevert.', 'The goal is what you want to reach; the deliverables are what it delivers.'),
      P('Buiten scope', 'Out of scope', 'Wat je niet doet, met naam genoemd. Zo kun je er later op wijzen.', 'What you do not do, by name. Later you can point to it.'),
      P('Aannames', 'Assumptions', 'Alles wat je voor waar houdt zonder bewijs. Blijkt het fout, dan heb je een risico.', 'What you take as true without proof. If it is wrong, you have a risk.'),
      P('Acceptatie', 'Acceptance', 'Een eis die je achteraf met ja of nee kunt controleren.', 'How you know it is done: a requirement you check with yes or no.'),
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
      P('Eindproduct', 'End product', 'Wat is het? Wanneer accepteert de klant het?', 'What is it? When does the client accept it?'),
      P('Productboom', 'Product tree', 'Welke producten horen erbij? Ook tussenproducten en besluiten staan in de boom.', 'Which products belong to it? Intermediate products and decisions are in the tree too.'),
      P('Beschrijving', 'Description', 'Wanneer is een product goed? Noteer ook wie het maakt en wie het goedkeurt.', 'When is a product good? Also note who makes it and who approves it.'),
      P('Stroomschema', 'Flow diagram', 'In welke volgorde ontstaan ze? Pijlen tonen dat; producten van buiten staan meestal in een ovaal.', 'In which order are they made? Arrows show it; products from outside usually sit in ovals.'),
    ],
    work: L('Bij een nieuw rooster voor een kantine is een goedgekeurd rooster het eindproduct. Het akkoord van de ondernemingsraad komt van buiten.', 'For a new canteen roster, an approved roster is the end product. The consent of the works council comes from outside.'),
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
      far: L('verder weg staan grove blokken', 'further away are rough blocks'),
      blocks: [L('deel 2', 'part 2'), L('deel 3', 'part 3')],
      rough: L('doel, omvang en budget', 'goal, size and budget'),
    },
    parts: [
      P('Dichtbij', 'Close by', 'De komende 6 tot 8 weken staan in werkpakketten met een eigenaar en een schatting.', 'The coming 6 to 8 weeks are in work packages with an owner and an estimate.'),
      P('Grof blok', 'Rough block', 'Verder weg heeft een blok een doel, omvang en budget, maar nog geen taken.', 'Further away a block has a goal, size and budget, but no tasks yet.'),
      P('Vast moment', 'Fixed moment', 'Op een afgesproken moment werk je het volgende blok uit in taken.', 'At an agreed moment you detail the next block into tasks.'),
    ],
    work: L('Verbouw je een kantine in drie delen, plan dan deel 1 per week. Van deel 2 en deel 3 leg je vast wat het wordt en mag kosten.', 'Refitting a canteen in three parts, plan part 1 week by week. For part 2 and part 3 fix what it will be and may cost.'),
  },

  'pm.plan.network.backward': {
    shape: 'activity',
    name: L('Het vakje van een activiteit', 'The box of one activity'),
    // The critical path method: Kelley and Walker at the 1959 Eastern Joint Computer Conference. They drew arrows; the box is ours.
    source: 'https://mosaicprojects.com.au/PDF/PM-History_Critical_Path_Planning_&_Scheduling_Kelley_and_Walker_1959.pdf',
    by: L('Kritieke pad: Kelley en Walker, 1959; het vakje is van ons', 'Critical path: Kelley and Walker, 1959; the box is ours'),
    alt: L('Een activiteit van 4 weken: vroegste start 3 en einde 7 boven, laatste start 5 en einde 9 onder, totale speling 2 weken in het midden.', 'An activity of 4 weeks: earliest start 3 and finish 7 above, latest start 5 and finish 9 below, total float 2 weeks in the middle.'),
    draw: {
      es: 3, dur: 4, lf: 9, unit: L('weken', 'weeks'),
      esName: L('vroegste start', 'earliest start'), efName: L('vroegste einde', 'earliest finish'),
      lsName: L('laatste start', 'latest start'), lfName: L('laatste einde', 'latest finish'),
      durName: L('duur', 'duration'), float: L('totale speling', 'total float'),
      forward: L('heenrekening', 'forward pass'), backward: L('terugrekening', 'backward pass'),
    },
    parts: [
      P('Heenrekening', 'Forward pass', 'Zo vroeg kan het. Het vroegste einde is de vroegste start plus de duur.', 'This is how early it can be. Earliest finish is earliest start plus duration.'),
      P('Terugrekening', 'Backward pass', 'Zo laat mag het zonder dat de einddatum schuift. Laatste start is laatste einde min duur.', 'This is how late it may be without moving the end. Latest start is latest finish minus duration.'),
      P('Totale speling', 'Total float', 'Laatste start min vroegste start. Is die nul, dan ligt de activiteit op het kritieke pad.', 'Latest start minus earliest start. If it is zero, the activity is on the critical path.'),
    ],
    work: L('Plan je de verbouwing van een kantine, reken dan eerst heen tot de oplevering en daarna terug. Pas dan weet je welke klus mag uitlopen.', 'Planning a canteen refit, first calculate forward to the handover and then back. Only then do you know which job may slip.'),
  },

  'pm.plan.compress.two': {
    shape: 'crashfast',
    name: L('Twee manieren om te versnellen', 'Two ways to speed up'),
    own: true,
    alt: L('Drie keer bouwen en testen op dezelfde tijdschaal: zoals gepland, met korter bouwen, en met testen dat al tijdens het bouwen begint.', 'Building and testing three times on one time scale: as planned, with shorter building, and with testing that starts during building.'),
    draw: {
      first: { name: L('bouwen', 'build'), weeks: 6 }, second: { name: L('testen', 'test'), weeks: 4 }, shorter: 2, overlap: 2,
      unit: L('weken', 'weeks'), earlier: L('eerder klaar', 'earlier'), planned: L('gepland', 'planned'),
      crash: L('Crashing kost vooral geld', 'Crashing costs mostly money'), fast: L('Fast-tracking kost vooral risico', 'Fast-tracking mainly costs risk'),
      risk: L('opnieuw', 'redo'),
    },
    parts: [
      P('Crashing', 'Crashing', 'Extra mensen, overwerk of geld maken een activiteit korter, zodat je eerder klaar bent.', 'Extra people, overtime or money make an activity shorter, so you finish earlier.'),
      P('Fast-tracking', 'Fast-tracking', 'Deels tegelijk doen, zoals testen tijdens het bouwen. Soms moet werk dan opnieuw.', 'Doing things partly at once, such as testing while building. Some work may need redoing.'),
      P('Kritieke pad', 'Critical path', 'Beide helpen alleen daar, omdat daar de einddatum meeschuift.', 'Both only help there, because that is where the end date moves.'),
    ],
    work: L('Voor een nieuwe kantine huur je een tweede schilder in, of je kiest al stoelen terwijl de indeling nog kan veranderen.', 'For a new canteen you hire a second painter, or you choose chairs while the layout can still change.'),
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
      P('Optimistisch', 'Optimistic', 'Alles zit mee.', 'Everything goes well.'),
      P('Meest waarschijnlijk', 'Most likely', 'Een gewone gang van zaken. In het gemiddelde telt dit getal vier keer.', 'An ordinary course of events. In the average this figure counts four times.'),
      P('Pessimistisch', 'Pessimistic', 'Het zit tegen. Dat geval ligt vaak ver weg.', 'Things go against you. That case often lies far off.'),
      P('PERT-gemiddelde', 'PERT average', 'De lange kant van de heuvel trekt het gemiddelde boven het meest waarschijnlijke.', 'The long side of the hill pulls the average above the most likely.'),
    ],
    work: L('Vraag een schilder drie getallen voor een kantine: als alles meezit, meestal, en als het tegenzit. Eén getal verbergt hoe zeker hij is.', 'Ask a painter for three figures for a canteen: if all goes well, usually, and if things go wrong. One figure hides how sure they are.'),
  },

  'pm.plan.techniques.bottomup': {
    shape: 'stairs',
    name: L('Drie manieren van schatten', 'Three ways to estimate'),
    own: true,
    alt: L('Drie treden van onder naar boven: analoog, parametrisch en bottom-up. Hoger is trager en nauwkeuriger.', 'Three steps from bottom to top: analogous, parametric and bottom-up. Higher is slower and more accurate.'),
    draw: {
      note: L('snel en grof', 'quick and rough'),
      steps: [
        { mark: '1', label: L('Analoog schatten', 'Analogous estimating') },
        { mark: '2', label: L('Parametrisch schatten', 'Parametric estimating') },
        { mark: '3', label: L('Bottom-up schatten', 'Bottom-up estimating') },
      ],
    },
    parts: [
      P('Analoog', 'Analogous', 'Vergelijk met een eerder project dat echt lijkt, en met hoe lang het werkelijk duurde.', 'Compare with an earlier project that really is alike, and how long it actually took.'),
      P('Parametrisch', 'Parametric', 'Een normgetal maal een aantal. Vraag waar het getal vandaan komt.', 'A norm figure times a quantity. Ask where the figure comes from.'),
      P('Bottom-up', 'Bottom-up', 'Wie het werk doet, schat elk werkpakket; daarna tel je op. Het nauwkeurigst, maar het traagst.', 'Whoever does the work estimates each work package; then you add up. The most accurate, but the slowest.'),
    ],
    work: L('Lockers laten schilderen: kijk hoe lang de vorige keer duurde, reken uren per locker, of laat de schilder elke stap schatten.', 'Painting lockers: look how long it took last time, use hours per locker, or let the painter estimate every step.'),
  },

  'pm.plan.spread.confidence': {
    shape: 'scurve',
    name: L('P50 en P80', 'P50 and P80'),
    own: true,
    alt: L('Een S-vormige lijn: de kans dat het werk af is stijgt met de tijd. P50 ligt op 25 weken, P80 op 30 weken.', 'An S-shaped line: the chance that the work is done rises with time. P50 is at 25 weeks, P80 at 30 weeks.'),
    draw: { mean: 25, sd: 6, x: L('weken', 'weeks'), y: L('kans dat het werk dan af is', 'chance that the work is done') },
    parts: [
      P('De lijn', 'The line', 'Hoe later de datum, hoe groter de kans dat het werk dan af is.', 'The later the date, the bigger the chance that the work is done.'),
      P('P50', 'P50', 'Deze datum haal je even vaak wel als niet.', 'You meet this date as often as you miss it.'),
      P('P80', 'P80', 'Deze datum haal je in ongeveer vier van de vijf gevallen.', 'You meet this date in about four of five cases.'),
      P('Aanname', 'Assumption', 'De lijn neemt een normaal verdeelde duur aan. In het echt kan die schever zijn.', 'The line assumes a normally distributed duration. In reality it can be more lopsided.'),
    ],
    work: L('Je zegt bij een verbouwing: we verwachten 25 weken, en ik durf 30 toe te zeggen. Zo hoort de klant ook hoe zeker het is.', 'For a refit you say: we expect 25 weeks, and I will commit to 30. That way the client also hears how sure you are.'),
  },

  'pm.plan.chain.buffer': {
    shape: 'pooled',
    name: L('Eén gedeelde projectbuffer', 'One shared project buffer'),
    source: 'https://en.wikipedia.org/wiki/Critical_chain_project_management',
    by: L('Eliyahu Goldratt, Critical Chain, 1997', 'Eliyahu Goldratt, Critical Chain, 1997'),
    alt: L('Boven vier taken met elk hun eigen marge, samen 28 weken. Onder dezelfde taken zonder marge met één buffer erachter, samen 22 weken.', 'Above, four tasks with their own margin, 28 weeks together. Below, the same tasks without margin and one buffer behind them, 22 weeks.'),
    draw: {
      tasks: [{ with: 8, without: 5 }, { with: 6, without: 3 }, { with: 10, without: 6 }, { with: 4, without: 2 }], share: 0.5, unit: L('weken', 'weeks'),
      before: L('Marge in elke taak', 'Margin in every task'), after: L('Kritieke keten', 'Critical chain'),
      task: L('taak', 'task'), margin: L('marge', 'margin'), buffer: L('projectbuffer', 'project buffer'),
    },
    parts: [
      P('Marge per taak', 'Margin per task', 'Ieder houdt stil wat extra tijd vast, en die raakt meestal ongemerkt op.', 'Everyone quietly holds some extra time, and it is usually used up unnoticed.'),
      P('Taak', 'Task', 'Elke taak krijgt een duur die je ongeveer de helft van de keren haalt.', 'Each task gets a duration you meet about half the time.'),
      P('Projectbuffer', 'Project buffer', 'De weggehaalde tijd staat samen aan het eind, als vuistregel de helft ervan.', 'The removed time sits together at the end, as a rule of thumb half of it.'),
    ],
    work: L('Vraag schilder, timmerman en elektricien om een duur zonder marge en zet de reserve zichtbaar achteraan. Zo ziet iedereen wat er nog is.', 'Ask the painter, carpenter and electrician for a duration without margin and put the reserve visibly at the end. Everyone sees what is left.'),
  },

  'pm.plan.chain.fever': {
    shape: 'fever',
    name: L('Koortsgrafiek', 'Fever chart'),
    source: 'https://en.wikipedia.org/wiki/Critical_chain_project_management',
    by: L('Hoort bij Goldratts critical chain; de tekening is van ons', 'Part of Goldratt’s critical chain; the drawing is ours'),
    alt: L('Een grafiek met de kritieke keten naar rechts en de gebruikte buffer omhoog, in groen, oranje en rood. Drie punten lopen van groen naar oranje.', 'A chart with the critical chain to the right and the buffer used upwards, in green, amber and red. Three dots go from green to amber.'),
    draw: {
      amber: [15, 70], red: [35, 90], path: [[5, 4], [25, 17], [50, 48]],
      x: L('kritieke keten af', 'critical chain done'), y: L('projectbuffer op', 'project buffer used'),
      green: L('groen: niets doen', 'green: do nothing'), orange: L('oranje: een plan maken', 'amber: make a plan'), halt: L('rood: ingrijpen', 'red: act'),
    },
    parts: [
      P('De assen', 'The axes', 'Naar rechts hoeveel van de kritieke keten af is, omhoog hoeveel buffer op is.', 'To the right the part of the critical chain done; upwards the part of the buffer used.'),
      P('De kleuren', 'The colours', 'Groen: niets doen. Oranje: een plan maken. Rood: ingrijpen.', 'Green: do nothing. Amber: make a plan. Red: act.'),
      P('De grenzen', 'The borders', 'Waar een kleur begint, kiest een organisatie zelf. De grenzen lopen meestal schuin omhoog.', 'Each organisation chooses where a colour starts. The borders usually slope upwards.'),
    ],
    work: L('Zet elke week een punt bij. Kruipt de lijn richting rood, bespreek dan alvast wat je doet als hij daar komt.', 'Add a dot every week. If the line creeps towards red, discuss early what you will do when it gets there.'),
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
      P('C: Consulted', 'C: Consulted', 'Deze persoon geeft vooraf input, in een gesprek.', 'This person gives input before, in a two-way talk.'),
      P('I: Informed', 'I: Informed', 'Deze persoon hoort het achteraf.', 'This person hears it after the decision.'),
    ],
    work: L('Jij maakt het meetplan, de chef is A en de monteur denkt mee. Zet ook bij het rooster of de handleiding nooit ‘het team’ onder A.', 'You make the measuring plan, the manager is A and the fitter is consulted. For the roster or the manual, too, never put “the team” under A.'),
  },

  'pm.plan.capacity.histogram': {
    shape: 'overload',
    name: L('Resourcehistogram', 'Resource histogram'),
    own: true,
    alt: L('Staven met de geplande uren per week en een lijn op 6 beschikbare uren. In week 2 en 3 steekt een deel boven de lijn uit.', 'Bars with planned hours per week and a line at 6 available hours. In weeks 2 and 3 a part sticks out above the line.'),
    draw: { hours: [5, 9, 12, 4], available: 6, unit: L('uur', 'h'), week: L('week', 'week'), line: L('beschikbaar', 'available'), over: L('overbelasting', 'overallocation') },
    parts: [
      P('Staven', 'Bars', 'Per week de geplande projecturen van één persoon of rol.', 'Per week the planned project hours of one person or role.'),
      P('Beschikbaar', 'Available', 'Wat er na overleg, storingen en gewoon werk echt over is, niet het contract.', 'What is really left after meetings, breakdowns and normal work, not the contract.'),
      P('Overbelasting', 'Overallocation', 'Alles boven de lijn: meer werk gepland dan er uren zijn.', 'Everything above the line: more work planned than there are hours.'),
    ],
    work: L('Maak er een voor je drukste collega en vraag hoeveel uur die vorige week echt aan het project kon werken.', 'Draw one for your busiest colleague and ask how many hours they could really give the project last week.'),
  },

  'pm.plan.riskvalue.respons': {
    shape: 'fivefold',
    name: L('Vijf antwoorden op een bedreiging', 'Five responses to a threat'),
    source: 'https://4squareviews.com/2018/08/12/6th-edition-pmbok-guide-process-11-5-plan-risk-responses-tools-and-techniques-2/',
    by: L('PMBOK Guide van PMI, 6e editie, 2017', 'PMI’s PMBOK Guide, 6th edition, 2017'),
    alt: L('Een rotsblok met een uitroepteken en vijf pijlen naar vijf antwoorden: vermijden, overdragen, verminderen, accepteren en escaleren.', 'A boulder with an exclamation mark and five arrows to five responses: avoid, transfer, mitigate, accept and escalate.'),
    draw: {
      ways: [
        { name: L('Vermijden', 'Avoid'), does: L('plan veranderen', 'change the plan') },
        { name: L('Overdragen', 'Transfer'), does: L('contract of verzekering', 'contract or insurance') },
        { name: L('Verminderen', 'Mitigate'), does: L('kans of schade kleiner', 'chance or damage smaller') },
        { name: L('Accepteren', 'Accept'), does: L('zelf dragen', 'carry it yourself') },
        { name: L('Escaleren', 'Escalate'), does: L('naar de sponsor', 'to the sponsor') },
      ],
    },
    parts: [
      P('Vermijden', 'Avoid', 'Je gaat het plan veranderen zodat het risico verdwijnt.', 'You change the plan so the risk disappears.'),
      P('Overdragen', 'Transfer', 'Een ander draagt de schade, via een contract of verzekering.', 'Someone else carries the damage, through a contract or insurance.'),
      P('Verminderen', 'Mitigate', 'Je maakt de kans of schade kleiner.', 'You make the chance or damage smaller.'),
      P('Accepteren', 'Accept', 'Je gaat het zelf dragen, met reserve.', 'You carry it yourself, often with a reserve.'),
      P('Escaleren', 'Escalate', 'Dit mag jij niet beslissen: ga ermee naar de sponsor.', 'You may not decide this: take it to the sponsor.'),
    ],
    work: L('Lekt het dak van een kantine tijdens het schilderen? Vermijden is eerst het dak doen; verminderen is een zeil spannen.', 'A canteen roof may leak during the painting. Avoiding is doing the roof first; mitigating is hanging a sheet.'),
  },
};

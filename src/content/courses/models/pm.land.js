// Model cards of pm.land: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // The four steps and the years 1940 to 1945: https://en.wikipedia.org/wiki/Training_Within_Industry. The labels and questions are the words of this lesson.
  'pm.land.training.twi': {
    shape: 'steps',
    name: L('Job Instruction', 'Job Instruction'),
    by: L('Training Within Industry, Verenigde Staten, 1940 tot 1945', 'Training Within Industry, United States, 1940 to 1945'),
    source: 'https://en.wikipedia.org/wiki/Training_Within_Industry',
    alt: L('Vier pijlen onder elkaar: voorbereiden, voordoen, zelf laten proberen en nagaan, elk met wat de instructeur doet.', 'Four arrows below each other: prepare, show, let them try and follow up, each with what the instructor does.'),
    draw: {
      steps: [
        { label: L('Voorbereiden', 'Prepare'), ask: L('bereid de leerling voor', 'prepare the learner') },
        { label: L('Voordoen', 'Show'), ask: L('doe voor en leg uit', 'show and explain') },
        { label: L('Proberen', 'Try'), ask: L('laat hem zelf proberen terwijl jij corrigeert', 'let them try while you correct') },
        { label: L('Nagaan', 'Follow up'), ask: L('ga later na hoe het gaat', 'check later how it goes') },
      ],
    },
    parts: [
      [L('Voorbereiden', 'Prepare'), L('Stel de leerling op zijn gemak en zeg wat hij gaat leren.', 'Put the learner at ease and say what they are going to learn.')],
      [L('Voordoen', 'Show'), L('Eén stap tegelijk, met de kernpunten en het waarom.', 'One step at a time, with the key points and the reasons.')],
      [L('Proberen', 'Try'), L('De leerling doet het zelf. Jij corrigeert meteen.', 'The learner does it. You correct straight away.')],
      [L('Nagaan', 'Follow up'), L('Eerst vaak, daarna steeds minder, tot hij het alleen kan.', 'Often at first, then less and less, until they work alone.')],
    ],
    work: L('Op een afvullijn leert een nieuwe operator het filter wisselen. De ploegleider doet het voor, de operator doet het twee keer zelf, en de volgende dag kijkt de ploegleider nog eens.', 'On a filling line a new operator learns to change the filter. The shift lead shows it, the operator does it twice, and the next day the shift lead looks again.'),
  },

  // The four levels, 1959 and "stuck in levels 1 and 2": https://en.wikipedia.org/wiki/Donald_Kirkpatrick. "A taxonomy, flawed as an evaluation model": E. Holton, Human Resource Development Quarterly, 1996 (abstract, https://api.openalex.org/works/doi:10.1002/hrdq.3920070103); Alliger and Janak, 1989, question the causal links.
  'pm.land.training.check': {
    shape: 'stairs',
    name: L('Kirkpatrick-niveaus®', 'Kirkpatrick levels®'),
    by: L('Donald Kirkpatrick, 1959. Het ene niveau leidt niet vanzelf tot het volgende: onderzoekers noemen het een indeling, geen bewezen keten.', 'Donald Kirkpatrick, 1959. One level does not automatically lead to the next: researchers call it a classification, not a proven chain.'),
    source: 'https://en.wikipedia.org/wiki/Donald_Kirkpatrick',
    alt: L('Trap van vier treden, van onder naar boven: reactie, leren, gedrag en resultaat, elk met een vraag. De meeste projecten stoppen op de eerste trede.', 'Stairs of four, from the bottom up: reaction, learning, behaviour and results, each with a question. Most projects stop on the first step.'),
    draw: {
      note: L('de meeste stoppen bij de eerste', 'most stop at the first'),
      steps: [
        { mark: '1', on: true, label: L('Reactie: leuk?', 'Reaction: liked it?') },
        { mark: '2', label: L('Leren: geleerd?', 'Learning: learned it?') },
        { mark: '3', label: L('Gedrag: doen ze het?', 'Behaviour: doing it?') },
        { mark: '4', label: L('Resultaat: beter?', 'Results: better?') },
      ],
    },
    parts: [
      [L('Reactie: leuk?', 'Reaction: liked it?'), L('Het formulier met smileys. De meeste stoppen bij de eerste.', 'The form with smileys. Most stop at the first.')],
      [L('Leren: geleerd?', 'Learning: learned it?'), L('Kunnen ze uitleggen of voordoen hoe het moet?', 'Can they explain or show how it is done?')],
      [L('Gedrag: doen ze het?', 'Behaviour: doing it?'), L('Kijk op de werkplek, een week later, zonder hulp.', 'Look at the workplace, a week later, without help.')],
      [L('Resultaat: beter?', 'Results: better?'), L('Is het werk beter: minder fouten, minder overdoen?', 'Is the work better: fewer faults, less rework?')],
    ],
    work: L('Na een training over de nieuwe lasinstelling geeft iedereen een acht. Een week later gebruikt de halve nachtploeg nog de oude instelling. Niveau 1 was goed, niveau 3 niet.', 'After a training on the new weld setting everyone scores it eight out of ten. A week later half the night shift still uses the old one. Level 1 was fine, level 3 was not.'),
  },

  // Imai, maintenance (SDCA) and improvement (PDCA): the lesson, https://kaizen.com/concept-library/ and https://kaizen.com/insights/standardize-improve-standards/; Kaizen, 1986: https://en.wikipedia.org/wiki/Masaaki_Imai; PDCA after Shewhart and Deming: https://en.wikipedia.org/wiki/PDCA.
  'pm.land.sdca.two': {
    shape: 'curve',
    name: L('SDCA en PDCA', 'SDCA and PDCA'),
    by: L('Naar Masaaki Imai, die kaizen in het Westen bekend maakte. PDCA komt van Shewhart en Deming.', 'After Masaaki Imai, who made kaizen known in the West. PDCA comes from Shewhart and Deming.'),
    source: 'https://kaizen.com/insights/standardize-improve-standards/',
    alt: L('Lijn met één traptrede over de tijd: bij SDCA blijft de prestatie gelijk, bij PDCA gaat ze omhoog, daarna houdt SDCA het nieuwe niveau vast.', 'Line with one stair over time: with SDCA performance stays level, with PDCA it rises, then SDCA holds the new level.'),
    draw: {
      y: L('prestatie', 'performance'),
      x: L('tijd', 'time'),
      line: [
        [0, 28],
        [18, 28],
        [31, 29],
        [40, 38],
        [58, 72],
        [67, 80],
        [82, 81],
        [100, 81],
      ],
      zones: [
        { to: 33, label: L('SDCA: onderhoud', 'SDCA: maintenance') },
        { to: 67, label: L('PDCA: verbeteren', 'PDCA: improvement') },
        { to: 100, label: L('SDCA: onderhoud', 'SDCA: maintenance') },
      ],
    },
    parts: [
      [L('PDCA: verbeteren', 'PDCA: improvement'), L('Plan, Do, Check, Act: de standaard omhoog brengen.', 'Plan, Do, Check, Act: raising the standard.')],
      [L('SDCA: onderhoud', 'SDCA: maintenance'), L('Standardize, Do, Check, Act: vastleggen, doen, checken en bijsturen.', 'Standardize, Do, Check, Act: set the standard, do, check and correct.')],
      [L('Prestatie over de tijd', 'Performance over time'), L('Na elke PDCA volgt SDCA, anders zakt de winst weg.', 'After every PDCA comes SDCA, or the gain slips away.')],
    ],
    work: L('Een inpaklijn gaat in een verbeterweek van 40 naar 48 dozen per uur (PDCA). Twee maanden lang houdt elke ploeg die 48 vast (SDCA). Dan pas begint de volgende verbetering.', 'In an improvement week a packing line goes from 40 to 48 boxes an hour (PDCA). For two months every shift holds that 48 (SDCA). Only then does the next improvement start.'),
  },

  // The eight steps: https://www.kotterinc.com/methodology/8-steps/ (the words here are those of the lesson). Leading Change, 1996: https://en.wikipedia.org/wiki/John_Kotter. Own experience, support for most steps, no study of the whole: Appelbaum and others, Journal of Management Development, 2012 (abstract, https://api.openalex.org/works/doi:10.1108/02621711211253231).
  'pm.land.change.models': {
    shape: 'stairs',
    name: L('De acht stappen van Kotter', 'Kotter’s eight steps'),
    by: L('John Kotter, Leading Change, 1996, op eigen ervaring. Een overzicht uit 2012 vond geen onderzoek dat de acht als geheel toetst.', 'John Kotter, Leading Change, 1996, from his own experience. A 2012 review found no study testing all eight as a whole.'),
    source: 'https://en.wikipedia.org/wiki/John_Kotter',
    alt: L('Trap van acht treden in drie kleurblokken, van onder naar boven: van urgentie creëren tot verankeren in hoe dingen werken.', 'Stairs of eight in three blocks of colour, from the bottom up: from creating urgency to anchoring it in how things work.'),
    draw: {
      steps: [
        { mark: '1', on: true, label: L('urgentie', 'urgency') },
        { mark: '2', on: true, label: L('een groep die trekt', 'a group to pull it') },
        { mark: '3', on: true, label: L('een helder beeld', 'a clear picture') },
        { mark: '4', label: L('communiceren', 'communicate') },
        { mark: '5', label: L('obstakels weg', 'remove obstacles') },
        { mark: '6', label: L('quick wins', 'quick wins') },
        { mark: '7', on: true, label: L('doorzetten', 'keep going') },
        { mark: '8', on: true, label: L('verankeren', 'anchor it') },
      ],
    },
    parts: [
      [L('Stap 1 tot 3', 'Steps 1 to 3'), L('Urgentie, een groep die trekt, een helder beeld: waarom, wie en waarheen.', 'Urgency, a group to pull it, a clear picture: why, who and where to.')],
      [L('Stap 4 tot 6', 'Steps 4 to 6'), L('Communiceren, obstakels weg, quick wins: snelle zichtbare successen.', 'Communicate, remove obstacles, quick wins: early visible successes.')],
      [L('Stap 7 en 8', 'Steps 7 and 8'), L('Doorzetten na het eerste succes, en verankeren in hoe dingen werken.', 'Keep going after the first success, and anchor it in how things work.')],
    ],
    work: L('Een fabriek wil digitale werkorders op drie afdelingen. Jij begint niet met training: eerst laat de fabrieksleider zien wat de papieren bonnen nu kosten, en kiest hij de mensen die het gaan trekken.', 'A factory wants digital work orders in three departments. You do not start with training: first the plant manager shows what paper slips cost now, and picks the people who will pull it.'),
  },

  // Our own drawing. The dip is a rule of thumb from practice, as the lesson says.
  'pm.land.sustain.dip': {
    shape: 'curve',
    name: L('De dip na drie maanden', 'The three-month dip'),
    own: true,
    by: L('Eigen tekening. Een vuistregel uit de praktijk, geen wet.', 'Our own drawing. A practitioner rule of thumb, not a law.'),
    alt: L('Lijn van het resultaat over de tijd: omhoog tijdens het project, in de maanden erna weer een stuk omlaag.', 'Line of the result over time: up during the project, partly down again in the months after it.'),
    draw: {
      y: L('resultaat', 'result'),
      x: L('tijd', 'time'),
      line: [
        [0, 14],
        [14, 30],
        [30, 68],
        [44, 80],
        [58, 78],
        [72, 62],
        [86, 52],
        [100, 52],
      ],
      zones: [
        { to: 52, label: L('tijdens het project', 'during the project') },
        { to: 100, label: L('3 maanden erna', '3 months later') },
      ],
    },
    parts: [
      [L('Tijdens het project', 'During the project'), L('Iedereen let op. Het resultaat klimt.', 'Everyone pays attention. The result climbs.')],
      [L('3 maanden erna', '3 months later'), L('Aandacht weg, mensen wisselen, uitzonderingen worden gewoontes.', 'Attention moves on, people change jobs, exceptions become habits.')],
      [L('Inplannen', 'Plan for it'), L('Reken vooraf op de dip en plan tijd om terug te komen.', 'Expect the dip in advance and plan time to come back.')],
    ],
    work: L('Een gieterij leverde na je project 92% van de orders op tijd, drie maanden later 84%. Je had al een terugkomdag gepland. Daar bespreek je met de teamleider welke oude gewoontes terug zijn.', 'A foundry delivered 92% of orders on time after your project, three months later 84%. You had already planned a return visit. There you discuss with the team leader which old habits are back.'),
  },
  // Takt time, work sequence and standard work-in-process as the three elements: https://en.wikipedia.org/wiki/Standardized_work. Replaces the tree picture. Three equal elements, so no arrows. Shown in the last micro lesson, after takt, sequence and stock have each been explained.
  'pm.land.standardwork.wip': {
    shape: 'blocks',
    name: L('Standaardwerk', 'Standardised work'),
    by: L('Uit het Toyota-productiesysteem', 'From the Toyota Production System'),
    source: 'https://en.wikipedia.org/wiki/Standardized_work',
    alt: L('Eén blok standaardwerk, gedragen door drie gelijke blokken: takttijd, werkvolgorde en standaard onderhanden werk, elk met uitleg.', 'One block, standardised work, carried by three equal blocks: takt time, work sequence and standard work in process, each explained.'),
    draw: {
      note: L('één blad bij de werkplek', 'one sheet at the workplace'),
      top: L('Standaardwerk', 'Standardised work'),
      points: [
        L('takttijd', 'takt time'),
        L('werkvolgorde', 'work sequence'),
        L('standaard onderhanden werk', 'standard work in process'),
      ],
      under: [
        L('het tempo dat de klant vraagt', 'the pace the customer asks for'),
        L('de vaste volgorde van de stappen', 'the fixed order of the steps'),
        L('het kleinste aantal stuks in het proces', 'the smallest number of pieces in the process'),
      ],
    },
    parts: [
      [L('Takttijd', 'Takt time'), L('Beschikbare tijd gedeeld door de vraag.', 'Available time divided by demand.')],
      [L('Werkvolgorde', 'Work sequence'), L('Vaste stappen, lopen inbegrepen. Minder vergeten en zoeken.', 'Fixed steps, walking included. Less forgetting and searching.')],
      [L('Standaard onderhanden werk', 'Standard work in process'), L('Het kleinste aantal stuks in het proces. Met minder staat iemand te wachten.', 'The smallest number of pieces in the process. With fewer, someone stands waiting.')],
      [L('Alle drie', 'All three'), L('Ontbreekt er één, dan is het een werkinstructie, nog geen standaardwerk.', 'Miss one and it is a work instruction, not yet standardised work.')],
    ],
    work: L('Bij een montagelijn hangt een blad met alleen de werkvolgorde. Niemand ziet of het tempo klopt, en soms liggen er dertig halve pompen. Takttijd en standaard onderhanden werk ontbreken nog.', 'At an assembly line hangs a sheet with only the work sequence. Nobody sees whether the pace is right, and sometimes thirty half-built pumps pile up. Takt time and standard work in process are missing.'),
  },

  // The four letters, the strokes and the attribution to Toyota: https://merca.team/en/lean-competency-matrix/ (a supplier of such software, the only page found that opens; so its claim that Toyota made it is not on the card). Replaces the flow picture; the wording is that of the lesson.
  'pm.land.skills.iluo': {
    shape: 'stairs',
    name: L('ILUO-vaardigheidsmatrix', 'ILUO skills matrix'),
    by: L('Schaal uit de Japanse industrie; wie hem bedacht, is niet zeker', 'A scale from Japanese industry; who devised it is not certain'),
    source: 'https://merca.team/en/lean-competency-matrix/',
    alt: L('Trap van vier treden, van onder naar boven: I, L, U en O, elk met wat iemand op dat niveau kan.', 'Stairs of four, from the bottom up: I, L, U and O, each with what someone at that level can do.'),
    draw: {
      steps: [
        { mark: 'I', label: L('in opleiding, alleen onder begeleiding', 'in training, only under supervision') },
        { mark: 'L', label: L('doet het zelfstandig volgens de standaard', 'does it alone to the standard') },
        { mark: 'U', label: L('haalt ook de standaardtijd en lost gewone problemen op', 'also meets the standard time and solves normal problems') },
        { mark: 'O', on: true, label: L('kan het anderen leren', 'can teach it to others') },
      ],
    },
    parts: [
      [L('De matrix', 'The matrix'), L('Namen in de rijen, taken in de kolommen, in elk vak een letter.', 'Names in the rows, tasks in the columns, a letter in each cell.')],
      [L('Elke letter een streep erbij', 'One stroke more per letter'), L('I is één streep, L twee, U drie, en de O is dicht: het niveau is rond.', 'I is one stroke, L two, U three, and the O is closed: the level is complete.')],
      [L('Per fabriek', 'Per plant'), L('Bedrijven gebruiken de letters niet allemaal hetzelfde. Vraag dus na wat ze hier betekenen.', 'Companies do not all use the letters the same way. So ask what they mean here.')],
    ],
    work: L('Op een ochtend zijn twee operators ziek. De teamleider kijkt op de matrix wie de pers zelfstandig kan draaien. Tim staat op I, Sanne op U. Sanne neemt de pers over.', 'One morning two operators are sick. The team leader checks the matrix to see who can run the press alone. Tim is at I, Sanne at U. Sanne takes over the press.'),
  },

  // The five elements and the mark ADKAR®: https://www.prosci.com/methodology/adkar. Jeff Hiatt, developed in the 1990s, book in 2006: https://www.prosci.com/blog/adkar-core-to-the-people-side-of-change (Prosci gives 1994 on another page and 1996 here, so the card says the 1990s). Replaces the flow picture.
  'pm.land.change.adkar': {
    shape: 'steps',
    name: L('ADKAR®', 'ADKAR®'),
    by: L('Jeff Hiatt, Prosci, jaren negentig. Dat iedereen deze volgorde doorloopt, is niet bewezen.', 'Jeff Hiatt, Prosci, the 1990s. That everyone moves through this order is not proven.'),
    source: 'https://www.prosci.com/methodology/adkar',
    alt: L('Vijf pijlen onder elkaar, de stappen van één persoon: Awareness, Desire, Knowledge, Ability en Reinforcement, elk met wat die persoon zegt.', 'Five arrows below each other, the steps of one person: Awareness, Desire, Knowledge, Ability and Reinforcement, each with what that person says.'),
    draw: {
      steps: [
        { label: L('Awareness', 'Awareness'), ask: L('ik weet dat het verandert', 'I know it changes') },
        { label: L('Desire', 'Desire'), ask: L('ik wil het', 'I want to') },
        { label: L('Knowledge', 'Knowledge'), ask: L('ik weet hoe', 'I know how') },
        { label: L('Ability', 'Ability'), ask: L('ik kan het in de praktijk', 'I can do it in practice') },
        { label: L('Reinforcement', 'Reinforcement'), ask: L('het blijft beloond worden', 'it keeps being rewarded') },
      ],
    },
    parts: [
      [L('Eén persoon', 'One person'), L('Niet de organisatie: per mens kijk je wat er al is.', 'Not the organisation: per person you check what is already there.')],
      [L('Van boven naar beneden', 'From top to bottom'), L('Zoek de eerste stap die nog niet lukt.', 'Find the first step that does not work yet.')],
      [L('Daar begint het', 'Start there'), L('Oefenen helpt niet als iemand nog niet wil.', 'Practice does not help if someone does not want to yet.')],
    ],
    work: L('Een verpakker weet hoe de nieuwe etiketcontrole gaat en deed hem drie weken lang goed. Nu slaat ze hem over, want niemand vraagt er meer naar. Wat ontbreekt, is Reinforcement.', 'A packer knows how the new label check works and did it well for three weeks. Now she skips it, because nobody asks about it any more. What is missing is Reinforcement.'),
  },

  // Tiers from the team up, escalation and the answer back to the team: https://kaizen.com/insights/daily-management-manufacturing-plant/ and this lesson. No known maker. Replaces the flow picture of the micro lesson "ladder".
  'pm.land.tiered.escalate': {
    shape: 'blocks',
    name: L('Getrapt overleg', 'Tiered meetings'),
    by: L('Uit de Lean-praktijk. Het aantal lagen verschilt per fabriek.', 'From Lean practice. The number of levels differs per plant.'),
    source: 'https://kaizen.com/insights/daily-management-manufacturing-plant/',
    alt: L('Piramide van overleggen: onder de teams bij hun bord, daarboven de teamleiders, bovenaan de plantmanager. Problemen gaan omhoog, het antwoord komt terug.', 'Pyramid of meetings: at the bottom the teams at their boards, above them the team leaders, on top the plant manager. Problems go up, the answer comes back.'),
    draw: {
      note: L('antwoord terug op het bord', 'answer back on the board'),
      top: L('Tier 3: plantmanager', 'Tier 3: plant manager'),
      points: [
        L('Tier 2: teamleiders', 'Tier 2: team leaders'),
        L('Tier 2: teamleiders', 'Tier 2: team leaders'),
        L('Tier 2: teamleiders', 'Tier 2: team leaders'),
      ],
      facts: L('Tier 1: teams, problemen ↑', 'Tier 1: teams, problems ↑'),
    },
    parts: [
      [L('Tier 1: teams, problemen ↑', 'Tier 1: teams, problems ↑'), L('Het team bij zijn bord, aan het begin van de dienst.', 'The team at its board, at the start of the shift.')],
      [L('Tier 2: teamleiders', 'Tier 2: team leaders'), L('Met hun afdelingsleider, over wat het team niet zelf oplost.', 'With their supervisor, on what the team cannot solve itself.')],
      [L('Tier 3: plantmanager', 'Tier 3: plant manager'), L('Met de afdelingsleiders, over wat meer dan één afdeling raakt.', 'With the supervisors, on what touches more than one department.')],
      [L('Antwoord terug op het bord', 'Answer back on the board'), L('De volgende dag. Anders stopt het team met melden.', 'The next day. Otherwise the team stops raising things.')],
    ],
    work: L('In een kabelfabriek meldt een operator om 6:15 dat het koper te laat komt. Om half tien hoort de plantmanager het, en de volgende ochtend staat het antwoord op het teambord.', 'In a cable plant an operator reports at 6:15 that the copper is late. At half past nine the plant manager hears it, and next morning the answer is on the team board.'),
  },

  // Output, outcome and benefit: an AXELOS blog of 2021 on MSP, https://www.wired-gov.net/wg/news.nsf/articles/These+arent+just+any+outcomes%E2%80%A6these+are+MSP+outcomes+of+benefit+10062021132000?open. Gerald Bradley, Benefit Realisation Management, Gower, 2006: https://www.emerald.com/insight/content/doi/10.1108/mbe.2007.11.2.85.3/full/html. Replaces the flow picture. A chain, so arrows: each leads to the next. Shown one micro lesson later, where "after the project" is explained.
  'pm.land.benefits.owner': {
    shape: 'steps',
    name: L('Output, uitkomst, baat', 'Output, outcome, benefit'),
    by: L('Uit programmamanagement, onder meer MSP en Gerald Bradley (2006)', 'From programme management, among others MSP and Gerald Bradley (2006)'),
    source: 'https://www.wired-gov.net/wg/news.nsf/articles/These+arent+just+any+outcomes%E2%80%A6these+are+MSP+outcomes+of+benefit+10062021132000?open',
    alt: L('Drie pijlen onder elkaar: output is wat het project oplevert, uitkomst is anders werken, baat is de meetbare verbetering.', 'Three arrows below each other: output is what the project delivers, outcome is working differently, benefit is the measurable improvement.'),
    draw: {
      steps: [
        { label: L('Output', 'Output'), ask: L('wat het project oplevert', 'what the project delivers') },
        { label: L('Uitkomst', 'Outcome'), ask: L('mensen werken anders', 'people work differently') },
        { label: L('Baat', 'Benefit'), ask: L('de meetbare verbetering', 'the measurable improvement') },
      ],
    },
    parts: [
      [L('Output', 'Output'), L('Een middel. Op zichzelf levert het nog niks op.', 'A means. On its own it yields nothing yet.')],
      [L('Uitkomst', 'Outcome'), L('Het gedrag op de vloer verandert. Dat volgt niet vanzelf.', 'Behaviour on the floor changes. That does not follow by itself.')],
      [L('Baat', 'Benefit'), L('Wat de organisatie ervan merkt, in een getal. Vaak pas na het project.', 'What the organisation gets from it, as a number. Often only after the project.')],
    ],
    work: L('Een lasserij krijgt een nieuwe mal (output). De lassers gebruiken hem bij elke serie (uitkomst). Na drie maanden is het herstelwerk gehalveerd (baat).', 'A welding shop gets a new jig (output). The welders use it on every batch (outcome). After three months rework is halved (benefit).'),
  },

  // CQI-8 of AIAG, the car industry guideline for layered process audits, second edition January 2014: https://blog.aiag.org/detail-and-examples-promote-more-effective-layered-process-audits. The frequencies are the example of the lesson.
  'pm.land.audits.design': {
    shape: 'funnel',
    name: L('Gelaagde procesaudit', 'Layered process audit'),
    by: L('Uit de auto-industrie: richtlijn CQI-8 van de AIAG, tweede druk 2014', 'From the car industry: AIAG guideline CQI-8, second edition 2014'),
    source: 'https://blog.aiag.org/detail-and-examples-promote-more-effective-layered-process-audits',
    alt: L('Piramide van drie lagen: onderaan breed de teamleiders, dagelijks; daarboven de afdelingsleiders, wekelijks; bovenaan smal de plantmanager, maandelijks.', 'Pyramid of three layers: wide at the bottom the team leaders, daily; above them the supervisors, weekly; narrow at the top the plant manager, monthly.'),
    draw: {
      up: true,
      note: L('hoe hoger, hoe minder vaak', 'the higher, the less often'),
      layers: [
        L('plantmanager: maandelijks', 'plant manager: monthly'),
        L('afdelingsleiders: wekelijks', 'supervisors: weekly'),
        L('teamleiders: dagelijks', 'team leaders: daily'),
      ],
    },
    parts: [
      [L('teamleiders: dagelijks', 'team leaders: daily'), L('Dicht bij het werk: vaak en in detail. Daar zie je afwijkingen het eerst.', 'Close to the work: often and in detail. There you see deviations first.')],
      [L('afdelingsleiders: wekelijks', 'supervisors: weekly'), L('Minder vaak en breder.', 'Less often and more broadly.')],
      [L('plantmanager: maandelijks', 'plant manager: monthly'), L('Het minst vaak en het breedst.', 'Least often and most broadly.')],
      [L('Frequentie', 'Frequency'), L('Hoe hoger, hoe minder vaak. Dit ritme is een voorbeeld: elk bedrijf kiest zelf, op basis van risico.', 'The higher, the less often. This rhythm is an example: each company chooses, based on risk.')],
    ],
    work: L('Bij een pompenfabriek kijkt de teamleider elke dag op één werkplek of de stappen gevolgd worden. De plantmanager loopt eens per maand langs een paar afdelingen en doet daar dezelfde check.', 'At a pump factory the team leader checks one workplace every day to see whether the steps are followed. Once a month the plant manager visits a few departments and does the same check there.'),
  },

  // Our own drawing of the three things this lesson asks: see it, understand why, adapt it. "Copy and improve": https://www.leanblog.org/2011/05/what-is-yokoten-copy-and-improve-lean/.
  'pm.land.yokoten.copy': {
    shape: 'stones',
    name: L('Yokoten: kopieer en verbeter', 'Yokoten: copy and improve'),
    own: true,
    by: L('Eigen tekening bij het Japanse begrip yokoten', 'Our own drawing for the Japanese term yokoten'),
    alt: L('Drie stenen in het water, van lijn 1 waar het werkt naar lijn 2 met een eigen versie: zien, begrijpen, aanpassen.', 'Three stones in the water, from line 1 where it works to line 2 with its own version: see, understand, adapt.'),
    draw: {
      from: L('lijn 1: het werkt', 'line 1: it works'),
      steps: [L('Zien', 'See'), L('Begrijpen', 'Understand'), L('Aanpassen', 'Adapt')],
      to: L('lijn 2: eigen versie', 'line 2: its own version'),
    },
    parts: [
      [L('Zien', 'See'), L('Lijn 1: het werkt. Het team van lijn 2 gaat daar kijken.', 'Line 1: it works. The team of line 2 goes there to look.')],
      [L('Begrijpen', 'Understand'), L('Neem het denken over, niet alleen de uitvoering: waarom het werkt.', 'Take over the thinking, not just the execution: why it works.')],
      [L('Aanpassen', 'Adapt'), L('Lijn 2: eigen versie, voor de eigen machines, producten en mensen. Niet knippen en plakken.', 'Line 2: its own version, for its own machines, products and people. Not cut and paste.')],
    ],
    work: L('In een spuitgietfabriek kijkt lijn 2 bij lijn 1 hoe de omstelling in stappen is gesplitst. Hun matrijzen zijn zwaarder, dus ze nemen de volgorde over en kiezen een andere kar.', 'In a moulding plant line 2 watches how line 1 split its changeover into steps. Their moulds are heavier, so they take over the sequence and choose a different cart.'),
  },

  // Developed by the US Army in the 1970s: https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-at-work/2012/04/after-action-reviews/ and https://en.wikipedia.org/wiki/After-action_review. The four questions as this lesson words them. Replaces the flow picture.
  'pm.land.hansei.aar': {
    shape: 'steps',
    name: L('After-action review', 'After-action review'),
    by: L('Amerikaanse leger (US Army), jaren zeventig', 'US Army, the 1970s'),
    source: 'https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-at-work/2012/04/after-action-reviews/',
    alt: L('Vier pijlen onder elkaar met de vier vragen na een actie: wat moest, wat gebeurde, waarom het verschil, en wat nu.', 'Four arrows below each other with the four questions after an action: what was meant, what happened, why the difference, and what now.'),
    draw: {
      steps: [
        { label: L('Bedoeld', 'Intended'), ask: L('Wat moest er gebeuren?', 'What was supposed to happen?') },
        { label: L('Gebeurd', 'Actual'), ask: L('Wat gebeurde er echt?', 'What actually happened?') },
        { label: L('Verschil', 'Gap'), ask: L('Waarom was er verschil?', 'Why was there a difference?') },
        { label: L('Vervolg', 'Next'), ask: L('Wat houden we vast en wat doen we anders?', 'What do we keep and what do we do differently?') },
      ],
    },
    parts: [
      [L('Bedoeld en gebeurd', 'Intended and actual'), L('Samen een kwart van de tijd.', 'Together a quarter of the time.')],
      [L('Verschil', 'Gap'), L('Een kwart. Vraag waarom, niet wie.', 'A quarter. Ask why, not who.')],
      [L('Vervolg', 'Next'), L('Vaak de helft: alleen deze vraag verandert iets.', 'Often half: only this question changes anything.')],
      [L('Vuistregel', 'Rule of thumb'), L('Die verdeling komt uit handleidingen en is geen vaste norm.', 'That split comes from guides and is not a fixed norm.')],
    ],
    work: L('Een nieuwe palletrobot moest maandag draaien (bedoeld). Hij startte woensdag (gebeurd), want de vloer was nog niet droog (verschil). Voortaan is de vloer een week eerder klaar (vervolg).', 'A new pallet robot had to run on Monday (intended). It started on Wednesday (actual), because the floor was not dry yet (gap). From now on the floor is ready a week earlier (next).'),
  },
};

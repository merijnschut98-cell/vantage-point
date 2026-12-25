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
    shape: 'funnel',
    name: L('Kirkpatrick-niveaus®', 'Kirkpatrick levels®'),
    by: L('Donald Kirkpatrick, 1959. Het ene niveau leidt niet vanzelf tot het volgende: onderzoekers noemen het een indeling, geen bewezen keten.', 'Donald Kirkpatrick, 1959. One level does not automatically lead to the next: researchers call it a classification, not a proven chain.'),
    source: 'https://en.wikipedia.org/wiki/Donald_Kirkpatrick',
    alt: L('Vier lagen, van breed naar smal: reactie, leren, gedrag en resultaat, elk met een vraag. De meeste projecten meten alleen de bovenste.', 'Four layers, from wide to narrow: reaction, learning, behaviour and results, each with a question. Most projects only measure the top one.'),
    draw: {
      note: L('de meeste stoppen bij de eerste', 'most stop at the first'),
      layers: [
        L('Reactie: leuk?', 'Reaction: liked it?'),
        L('Leren: geleerd?', 'Learning: learned it?'),
        L('Gedrag: doen ze het?', 'Behaviour: doing it?'),
        L('Resultaat: beter?', 'Results: better?'),
      ],
    },
    parts: [
      [L('Reactie: leuk?', 'Reaction: liked it?'), L('Het formulier met smileys. De meeste stoppen bij de eerste.', 'The form with smileys. Most stop at the first.')],
      [L('Leren: geleerd?', 'Learning: learned it?'), L('Kunnen ze uitleggen of voordoen hoe het moet?', 'Can they explain or show how it is done?')],
      [L('Gedrag: doen ze het?', 'Behaviour: doing it?'), L('Kijk op de werkplek, een week later, zonder hulp.', 'Look at the workplace, a week later, without help.')],
      [L('Resultaat: beter?', 'Results: better?'), L('Is het werk beter: minder fouten, minder overdoen?', 'Is the work better: fewer faults, less rework?')],
    ],
    work: L('Na een training over de nieuwe lasinstelling geeft iedereen een acht. Een week later gebruikt de halve nachtploeg nog de oude instelling. Laag één was goed, laag drie niet.', 'After a training on the new weld setting everyone scores it eight out of ten. A week later half the night shift still uses the old one. Layer one was fine, layer three was not.'),
  },

  // Imai, maintenance (SDCA) and improvement (PDCA): the lesson, https://kaizen.com/concept-library/ and https://kaizen.com/insights/standardize-improve-standards/; Kaizen, 1986: https://en.wikipedia.org/wiki/Masaaki_Imai; PDCA after Shewhart and Deming: https://en.wikipedia.org/wiki/PDCA.
  'pm.land.sdca.two': {
    shape: 'curve',
    name: L('SDCA en PDCA', 'SDCA and PDCA'),
    by: L('Naar Masaaki Imai, Kaizen, 1986. PDCA komt van Shewhart en Deming.', 'After Masaaki Imai, Kaizen, 1986. PDCA comes from Shewhart and Deming.'),
    source: 'https://kaizen.com/insights/standardize-improve-standards/',
    alt: L('Trapvormige lijn over de tijd: bij PDCA gaat de prestatie omhoog, bij SDCA blijft ze op dat niveau, daarna volgt de volgende stap.', 'Staircase line over time: during PDCA performance rises, during SDCA it stays at that level, then the next step follows.'),
    draw: {
      y: L('prestatie', 'performance'),
      x: L('tijd', 'time'),
      line: [
        [0, 8],
        [7, 12],
        [18, 36],
        [25, 42],
        [37, 43],
        [50, 43],
        [57, 47],
        [68, 71],
        [75, 77],
        [87, 78],
        [100, 78],
      ],
      zones: [
        { to: 25, label: L('PDCA', 'PDCA') },
        { to: 50, label: L('SDCA', 'SDCA') },
        { to: 75, label: L('PDCA', 'PDCA') },
        { to: 100, label: L('SDCA', 'SDCA') },
      ],
    },
    parts: [
      [L('PDCA', 'PDCA'), L('Plan, Do, Check, Act: de standaard omhoog brengen.', 'Plan, Do, Check, Act: raising the standard.')],
      [L('SDCA', 'SDCA'), L('Standardize, Do, Check, Act: vastleggen, doen, checken en bijsturen.', 'Standardize, Do, Check, Act: fix it, do it, check and correct.')],
      [L('Prestatie over de tijd', 'Performance over time'), L('Na elke PDCA volgt SDCA, anders zakt de winst weg.', 'After every PDCA comes SDCA, or the gain slips away.')],
    ],
    work: L('Een inpaklijn haalt na een verbeterweek meer dozen per uur. De teamleider legt de nieuwe volgorde op één blad vast en kijkt elke dienst of ze gevolgd wordt.', 'A packing line reaches more boxes per hour after an improvement week. The team leader puts the new sequence on one sheet and checks every shift that it is followed.'),
  },

  // The eight steps: https://www.kotterinc.com/methodology/8-steps/ (the words here are those of the lesson). Leading Change, 1996: https://en.wikipedia.org/wiki/John_Kotter. Own experience, support for most steps, no study of the whole: Appelbaum and others, Journal of Management Development, 2012 (abstract, https://api.openalex.org/works/doi:10.1108/02621711211253231).
  'pm.land.change.models': {
    shape: 'steps',
    name: L('De acht stappen van Kotter', 'Kotter’s eight steps'),
    by: L('John Kotter, Leading Change, 1996, op eigen ervaring. Een overzicht uit 2012 vond geen onderzoek dat de acht als geheel toetst.', 'John Kotter, Leading Change, 1996, from his own experience. A 2012 review found no study testing all eight as a whole.'),
    source: 'https://en.wikipedia.org/wiki/John_Kotter',
    alt: L('Drie pijlen onder elkaar met samen acht stappen: van urgentie creëren tot verankeren in hoe dingen werken.', 'Three arrows below each other with eight steps in total: from creating urgency to anchoring it in how things work.'),
    draw: {
      steps: [
        { label: L('1 tot 3', '1 to 3'), ask: L('1 urgentie, 2 een groep, 3 helder beeld', '1 urgency, 2 a group, 3 a clear picture') },
        { label: L('4 tot 6', '4 to 6'), ask: L('4 communiceren, 5 obstakels weg, 6 quick wins', '4 communicate, 5 remove obstacles, 6 quick wins') },
        { label: L('7 en 8', '7 and 8'), ask: L('7 doorzetten, 8 verankeren', '7 keep going, 8 anchor it') },
      ],
    },
    parts: [
      [L('Stap 1 tot 3', 'Steps 1 to 3'), L('1 urgentie, 2 een groep, 3 helder beeld: waarom, wie en waarheen.', '1 urgency, 2 a group, 3 a clear picture: why, who and where to.')],
      [L('Stap 4 tot 6', 'Steps 4 to 6'), L('4 communiceren, 5 obstakels weg, 6 quick wins: snelle zichtbare successen.', '4 communicate, 5 remove obstacles, 6 quick wins: early visible successes.')],
      [L('Stap 7 en 8', 'Steps 7 and 8'), L('7 doorzetten, 8 verankeren in hoe dingen werken.', '7 keep going, 8 anchor it in how things work.')],
      [L('Voor wie', 'For whom'), L('Voor de organisatie. ADKAR kijkt naar één persoon.', 'For the organisation. ADKAR looks at one person.')],
    ],
    work: L('Een fabriek wil digitale werkorders op drie afdelingen. Jij begint niet met training: eerst laat de fabrieksleider zien wat de papieren bonnen nu kosten, en kiest hij een trekkersgroep.', 'A factory wants digital work orders in three departments. You do not start with training: first the plant manager shows what paper slips cost now, and picks a lead group.'),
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
      [L('Inplannen', 'Plan for it'), L('Verwacht de dip in je resultaat en houd er vooraf rekening mee, met tijd om terug te komen.', 'Expect the dip in your result and allow for it in advance, with time to come back.')],
    ],
    work: L('Een gieterij had na je project 90% van de orders op tijd, drie maanden later 81%. Je had dat terugkommoment al afgesproken en bespreekt met de teamleider wat is teruggekomen.', 'A foundry had 90% of orders on time after your project, three months later 81%. You had booked that return visit and discuss with the team leader what has crept back.'),
  },
  // Takt time, work sequence and standard work-in-process as the three elements: https://en.wikipedia.org/wiki/Standardized_work. Part of the Toyota Production System, from the 1950s: https://umbrex.com/resources/frameworks/project-management-frameworks/toyota-production-system-tps/. Replaces the tree picture.
  'pm.land.standardwork.what': {
    shape: 'steps',
    name: L('Standaardwerk', 'Standardised work'),
    by: L('Uit het Toyota-productiesysteem, opgebouwd vanaf de jaren vijftig', 'From the Toyota Production System, built up from the 1950s'),
    source: 'https://en.wikipedia.org/wiki/Standardized_work',
    alt: L('Drie pijlen onder elkaar, de drie elementen van standaardwerk: takttijd, werkvolgorde en standaard onderhanden werk.', 'Three arrows below each other, the three elements of standardised work: takt time, work sequence and standard work-in-process.'),
    draw: {
      steps: [
        { label: L('Takttijd', 'Takt time'), ask: L('het tempo dat de klant vraagt', 'the pace the customer asks for') },
        { label: L('Werkvolgorde', 'Work sequence'), ask: L('de vaste volgorde van de stappen', 'the fixed order of the steps') },
        { label: L('Onderhanden werk', 'Work in process'), ask: L('het kleinste aantal stuks dat in het proces moet liggen', 'the smallest number of pieces that must be in the process') },
      ],
    },
    parts: [
      [L('Takttijd', 'Takt time'), L('Beschikbare tijd gedeeld door de vraag.', 'Available time divided by demand.')],
      [L('Werkvolgorde', 'Work sequence'), L('Vaste stappen, lopen inbegrepen. Minder vergeten en zoeken.', 'Fixed steps, walking included. Less forgetting and searching.')],
      [L('Onderhanden werk (standaard)', 'Work in process (standard)'), L('Zonder die stuks komt het werk stil te liggen.', 'Without those pieces the work comes to a halt.')],
      [L('Alle drie', 'All three'), L('Ontbreekt er één, dan is het een werkinstructie, nog geen standaardwerk.', 'Miss one and it is a work instruction, not yet standardised work.')],
    ],
    work: L('Een assemblagecel heeft mooie instructies met foto’s. Toch loopt elke ploeg anders en liggen er soms dertig halve producten. De werkvolgorde staat vast, takttijd en onderhanden werk niet.', 'An assembly cell has nice instructions with photos. Yet each shift works differently and sometimes thirty half products pile up. The work sequence is fixed, takt time and work in process are not.'),
  },

  // The four letters, the strokes and the attribution to Toyota: https://merca.team/en/lean-competency-matrix/ (a supplier of such software, not a primary source). Replaces the flow picture; the wording is that of the lesson.
  'pm.land.skills.iluo': {
    shape: 'steps',
    name: L('ILUO-vaardigheidsmatrix', 'ILUO skills matrix'),
    by: L('Schaal uit de Japanse industrie, vaak aan Toyota toegeschreven; de bedenker is niet bekend', 'A scale from Japanese industry, often credited to Toyota; the maker is not known'),
    source: 'https://merca.team/en/lean-competency-matrix/',
    alt: L('Vier pijlen onder elkaar: I, L, U en O, elk met wat iemand op dat niveau kan.', 'Four arrows below each other: I, L, U and O, each with what someone at that level can do.'),
    draw: {
      steps: [
        { label: L('I', 'I'), ask: L('in opleiding, alleen onder begeleiding', 'in training, only under supervision') },
        { label: L('L', 'L'), ask: L('doet het zelfstandig volgens de standaard', 'does it alone to the standard') },
        { label: L('U', 'U'), ask: L('haalt ook de standaardtijd en lost gewone problemen op', 'also meets the standard time and solves normal problems') },
        { label: L('O', 'O'), ask: L('kan het anderen leren', 'can teach it to others') },
      ],
    },
    parts: [
      [L('De matrix', 'The matrix'), L('Namen in de rijen, taken in de kolommen, in elk vak een letter.', 'Names in the rows, tasks in the columns, a letter in each cell.')],
      [L('Elke letter een streep erbij', 'One stroke more per letter'), L('I is één streep, L twee, U drie, O een gesloten rondje.', 'I is one stroke, L two, U three, O a closed loop.')],
      [L('Beoordelen', 'Rating'), L('Op wat je ziet in het werk, niet op gevolgde uren.', 'On what you see in the work, not on hours of training.')],
      [L('Per fabriek', 'Per plant'), L('Spreek af wat elke letter betekent.', 'Agree what each letter means.')],
    ],
    work: L('Op de ochtend zijn twee operators ziek. De teamleider kijkt op het bord bij de pers: alleen Sanne staat op U. Zij neemt de pers over, en morgen leert iemand mee.', 'Two operators are sick one morning. The team leader checks the board at the press: only Sanne is at U. She takes the press, and tomorrow someone learns alongside.'),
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
    work: L('Een verpakker kent de nieuwe etiketcontrole, wil haar en kan haar, en deed haar drie weken. Nu slaat ze haar over, want niemand vraagt er meer naar: Reinforcement.', 'A packer knows the new label check, wants it and can do it, and did it for three weeks. Now she skips it, because nobody asks any more: Reinforcement.'),
  },

  // Tiers from the team up, escalation and the answer back to the team: https://kaizen.com/insights/daily-management-manufacturing-plant/ and this lesson. No known maker. Replaces the flow picture of the micro lesson "ladder".
  'pm.land.tiered.escalate': {
    shape: 'blocks',
    name: L('Getrapt overleg', 'Tiered meetings'),
    by: L('Uit de Lean-praktijk; geen bekende bedenker', 'From Lean practice; no known maker'),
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
      [L('Tier 3: plantmanager', 'Tier 3: plant manager'), L('Met de afdelingsleiders; kan meteen middelen inzetten.', 'With the supervisors; can deploy resources straight away.')],
      [L('Antwoord terug op het bord', 'Answer back on the board'), L('De volgende dag. Anders stopt het team met melden.', 'The next day. Otherwise the team stops raising things.')],
    ],
    work: L('In een kabelfabriek meldt een operator om 6:15 dat het koper te laat komt. Om half tien hoort de plantmanager het, en de volgende ochtend staat het antwoord op het teambord.', 'In a cable plant an operator reports at 6:15 that the copper is late. At half past nine the plant manager hears it, and next morning the answer is on the team board.'),
  },

  // Output, outcome and benefit: an AXELOS blog of 2021 on MSP, https://www.wired-gov.net/wg/news.nsf/articles/These+arent+just+any+outcomes%E2%80%A6these+are+MSP+outcomes+of+benefit+10062021132000?open. Gerald Bradley as in the lesson. Replaces the flow picture.
  'pm.land.benefits.chain': {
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
    alt: L('Drie lagen, van breed naar smal: teamleiders dagelijks, afdelingsleiders wekelijks, plantmanager maandelijks. Hoe hoger de functie, hoe minder vaak.', 'Three layers, from wide to narrow: team leaders daily, supervisors weekly, plant manager monthly. The higher the role, the less often.'),
    draw: {
      note: L('breder = vaker auditen', 'wider = audits more often'),
      layers: [
        L('teamleiders: dagelijks', 'team leaders: daily'),
        L('afdelingsleiders: wekelijks', 'supervisors: weekly'),
        L('plantmanager: maandelijks', 'plant manager: monthly'),
      ],
    },
    parts: [
      [L('teamleiders: dagelijks', 'team leaders: daily'), L('Dicht bij het werk: vaak en in detail. Daar zie je afwijkingen het eerst.', 'Close to the work: often and in detail. There you see deviations first.')],
      [L('afdelingsleiders: wekelijks', 'supervisors: weekly'), L('Minder vaak en breder.', 'Less often and more broadly.')],
      [L('plantmanager: maandelijks', 'plant manager: monthly'), L('Het minst vaak en het breedst.', 'Least often and most broadly.')],
      [L('Frequentie', 'Frequency'), L('Breder = vaker auditen is een voorbeeld. CQI-8 laat het bedrijf kiezen, naar risico.', 'Wider = audits more often is an example. CQI-8 leaves the choice to the company, by risk.')],
      [L('De auditvraag', 'The audit question'), L('Met ja of nee te beantwoorden door te kijken.', 'Answered yes or no, by looking.')],
    ],
    work: L('Bij een pompenfabriek controleert de teamleider elke dienst of het momentgereedschap op 25 Nm staat. De plantmanager kijkt eens per maand mee bij dezelfde pers.', 'At a pump factory the team leader checks every shift that the torque tool is set to 25 Nm. Once a month the plant manager looks along at the same press.'),
  },

  // Our own drawing of the three things this lesson asks: see it, understand why, adapt it. "Copy and improve": https://www.leanblog.org/2011/05/what-is-yokoten-copy-and-improve-lean/.
  'pm.land.yokoten.copy': {
    shape: 'steps',
    name: L('Yokoten: kopieer en verbeter', 'Yokoten: copy and improve'),
    own: true,
    by: L('Eigen tekening bij het Japanse begrip yokoten', 'Our own drawing for the Japanese term yokoten'),
    alt: L('Drie pijlen onder elkaar: een ander team gaat kijken, begrijpt waarom het werkt en past het aan de eigen lijn aan.', 'Three arrows below each other: another team goes to look, understands why it works and adapts it to its own line.'),
    draw: {
      steps: [
        { label: L('Zien', 'See'), ask: L('teams gaan bij elkaar kijken', 'teams going to look at each other') },
        { label: L('Begrijpen', 'Understand'), ask: L('waarom het werkt', 'why it works') },
        { label: L('Aanpassen', 'Adapt'), ask: L('aan eigen machines, producten en mensen', 'to its own machines, products and people') },
      ],
    },
    parts: [
      [L('Zien', 'See'), L('Bij Toyota vooral: teams gaan bij elkaar kijken.', 'At Toyota mainly: teams going to look at each other.')],
      [L('Begrijpen', 'Understand'), L('Neem het denken over, niet alleen de uitvoering: waarom het werkt.', 'Take over the thinking, not just the execution: why it works.')],
      [L('Aanpassen', 'Adapt'), L('De oplossing aan eigen machines, producten en mensen. Niet knippen en plakken.', 'Fit the solution to its own machines, products and people. Not cut and paste.')],
    ],
    work: L('Lijn 2 kijkt bij lijn 1 hoe de omstelling in stappen is gesplitst. Hun matrijzen zijn zwaarder, dus ze nemen de volgorde over en kiezen een andere kar.', 'Line 2 watches how line 1 split its changeover into steps. Their moulds are heavier, so they take over the sequence and choose a different cart.'),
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
      [L('Verschil', 'Gap'), L('Een kwart. Zoek de oorzaak, niet de schuldige.', 'A quarter. Look for the cause, not for someone to blame.')],
      [L('Vervolg', 'Next'), L('Vaak de helft: alleen deze vraag verandert iets.', 'Often half: only this question changes anything.')],
      [L('Vuistregel', 'Rule of thumb'), L('Die verdeling komt uit handleidingen en is geen vaste norm.', 'That split comes from guides and is not a fixed norm.')],
    ],
    work: L('Een proefserie in een spuitgietfabriek duurde 70 minuten om te stellen in plaats van 30. De kar stond niet klaar; hij staat nu op de checklist.', 'At a moulding plant the setup for a trial batch took 70 minutes instead of 30. The cart was not ready; it is now on the checklist.'),
  },
};

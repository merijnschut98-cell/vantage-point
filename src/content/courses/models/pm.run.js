// Model cards of pm.run: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // Shop talk without a known author: the page below only repeats a saying its writer had heard. The drawing is our own.
  'pm.run.status.melon': {
    shape: 'melon',
    name: L('Het watermeloenproject', 'The watermelon project'),
    by: L('Projecttaal, geen bekende bedenker. Eigen tekening.', 'Project slang, no known author. Our own drawing.'),
    source: 'https://learn.microsoft.com/en-us/archive/blogs/anitag/theres-no-room-for-watermelons',
    alt: L('Twee watermeloenen. De hele is groen van buiten: het rapport. De doorgesneden is rood van binnen: het project.', 'Two watermelons. The whole one is green outside: the report. The cut one is red inside: the project.'),
    draw: {
      outside: L('groen van buiten', 'green outside'), inside: L('rood van binnen', 'red inside'),
      report: L('het rapport', 'the report'), project: L('het project', 'the project'),
    },
    parts: [
      [L('Groen van buiten', 'Green outside'), L('Het rapport zegt: we liggen op koers.', 'The report says: we are on track.')],
      [L('Rood van binnen', 'Red inside'), L('Het project haalt het zo niet.', 'The project will not make it this way.')],
      [L('Hoe dat komt', 'How it happens'), L('Mensen hopen het in te halen en zijn bang dat de boodschapper de schuld krijgt.', 'People hope to catch up and fear the messenger will take the blame.')],
      [L('Meld het vroeg', 'Report it early'), L('Dan kan de sponsor nog mensen of tijd regelen.', 'Then the sponsor can still arrange people or time.')],
    ],
    work: L('Een project staat al maanden op groen. Vraag niet “gaat het goed?”, maar: “Welke mijlpaal is op tijd gehaald, en wat ontbreekt er nog?”', 'A project has been green for months. Do not ask “is it going well?”, but: “Which milestone was reached on time, and what is still missing?”'),
  },

  // Brooks's law: https://en.wikipedia.org/wiki/Brooks%27s_law (the pair formula is the lesson's own).
  'pm.run.workstreams.split': {
    shape: 'mesh',
    name: L('Wet van Brooks', 'Brooks’s law'),
    by: L('Fred Brooks, The Mythical Man-Month, 1975', 'Fred Brooks, The Mythical Man-Month, 1975'),
    source: 'https://en.wikipedia.org/wiki/Brooks%27s_law',
    alt: L('Links drie mensen met drie lijnen tussen hen, rechts zes mensen met vijftien lijnen.', 'On the left three people with three lines between them, on the right six people with fifteen lines.'),
    draw: { teams: [3, 6], people: L('mensen', 'people'), lines: L('lijnen', 'lines'), formula: L('n × (n − 1) / 2', 'n × (n − 1) / 2') },
    parts: [
      [L('Lijnen', 'Lines'), L('Elke lijn is een tweetal dat met elkaar moet afstemmen.', 'Each line is a pair who have to keep each other informed.')],
      [L('n × (n − 1) / 2', 'n × (n − 1) / 2'), L('Met n mensen: iedereen heeft een lijn met alle anderen, en elke lijn tel je één keer.', 'With n people: everyone has a line to all the others, and you count each line once.')],
      [L('De wet', 'The law'), L('Extra mensen op een laat softwareproject maken het later: inwerken en afstemmen kost tijd.', 'Adding people to a late software project makes it later: training them and keeping in step takes time.')],
    ],
    work: L('Het testwerk loopt uit en iemand wil er drie mensen bijzetten. Vraag eerst wie hen inwerkt, en welk los stuk werk zij alleen kunnen doen.', 'Testing is running late and someone wants to add three people. First ask who will train them, and which separate piece of work they can do on their own.'),
  },

  // Earned value: https://en.wikipedia.org/wiki/Earned_value_management
  'pm.run.earned.read': {
    shape: 'earned',
    name: L('Earned value', 'Earned value'),
    by: L('Uit programma’s van de Amerikaanse overheid, jaren zestig', 'From US government programmes, 1960s'),
    source: 'https://en.wikipedia.org/wiki/Earned_value_management',
    alt: L('Drie lijnen door de tijd: gepland, verdiend en uitgegeven. Vandaag ligt de verdiende waarde onder de andere twee.', 'Three lines over time: planned, earned and spent. Today the earned value lies below the other two.'),
    draw: {
      weeks: 12, now: 6,
      pv: [0, 10, 25, 40, 58, 78, 100, 118, 134, 146, 154, 158, 160],
      ev: [0, 5, 13, 22, 33, 46, 60],
      ac: [0, 8, 19, 32, 47, 63, 80],
      y: L('euro', 'euros'), x: L('week', 'week'), today: L('vandaag', 'today'),
      planned: L('geplande waarde', 'planned value'), earned: L('verdiende waarde', 'earned value'), spent: L('werkelijke kosten', 'actual cost'),
      behind: L('achter op schema', 'behind schedule'), over: L('te duur', 'too expensive'),
    },
    parts: [
      [L('Geplande waarde (PV)', 'Planned value (PV)'), L('Het budget van het werk dat nu af had moeten zijn. Bedragen in euro maal 1.000.', 'The budget of the work that should be done by now. Amounts in thousands of euros.')],
      [L('Verdiende waarde (EV)', 'Earned value (EV)'), L('Het budget van het werk dat echt af is.', 'The budget of the work that is really done.')],
      [L('Werkelijke kosten (AC)', 'Actual cost (AC)'), L('Wat er echt is uitgegeven.', 'What has really been spent.')],
      [L('SPI en CPI', 'SPI and CPI'), L('Vandaag: EV gedeeld door PV voor tempo, EV gedeeld door AC voor kosten. Onder 1 is slecht.', 'Today: EV divided by PV for pace, EV divided by AC for cost. Below 1 is bad.')],
    ],
    work: L('Een verhuizing van servers: de helft van het budget is op, een derde van de servers is overgezet. Zet die twee naast elkaar in je weekrapport.', 'A server move: half the budget is gone, a third of the servers have been moved. Put those two side by side in your weekly report.'),
  },

  // Management by exception: https://en.wikipedia.org/wiki/PRINCE2
  'pm.run.exception.eac': {
    shape: 'road',
    name: L('Sturen op uitzondering', 'Management by exception'),
    by: L('Principe in de projectmethode PRINCE2', 'A principle in the PRINCE2 project method'),
    source: 'https://en.wikipedia.org/wiki/PRINCE2',
    alt: L('Een weg met twee randen. Het project rijdt nog binnen de randen, maar de prognose loopt eroverheen: meld het de stuurgroep.', 'A road with two edges. The project is still inside them, but the forecast crosses one: tell the steering group.'),
    draw: {
      tolerance: 10, path: [0, 3, -2, 1, 5], forecast: 15,
      edge: L('tolerantiegrens', 'tolerance limit'), plan: L('plan', 'plan'), now: L('nu', 'now'), forecastName: L('prognose', 'forecast'),
      report: L('uitzonderingsrapport', 'exception report'), board: L('stuurgroep', 'steering group'),
    },
    parts: [
      [L('Tolerantiegrens', 'Tolerance limit'), L('Tot hier mag het project afwijken van het plan zonder toestemming te vragen.', 'This is how far the project may stray from the plan without asking permission.')],
      [L('Binnen de grenzen', 'Inside the limits'), L('De projectleider stuurt zelf. De stuurgroep krijgt alleen een korte voortgangsrapportage.', 'The project manager steers. The steering group only gets a short progress report.')],
      [L('Prognose erbuiten', 'Forecast outside'), L('Meld het nu, met oorzaak, gevolgen, opties en advies. Wacht niet tot het gebeurd is.', 'Report it now, with cause, consequences, options and advice. Do not wait until it has happened.')],
      [L('Getrapt', 'In layers'), L('Elke laag geeft de laag eronder een deel van haar eigen ruimte.', 'Each level gives the level below a part of its own room.')],
    ],
    work: L('De nieuwe kassasoftware mag twee weken uitlopen. De leverancier verwacht nu vier weken: je belt de sponsor deze week, niet pas over vier weken.', 'The new till software may run two weeks late. The supplier now expects four weeks: you call the sponsor this week, not four weeks from now.'),
  },

  // Nemawashi: https://en.wikipedia.org/wiki/Nemawashi (根回し: ne, root, and mawasu, to turn or put something around)
  'pm.run.steerco.nemawashi': {
    shape: 'transplant',
    name: L('Nemawashi', 'Nemawashi'),
    own: true,
    alt: L('Een boom wordt eerst rondom de wortels uitgegraven en dan verplant. Daaronder: spreek elk lid vooraf, dan pas de vergadering.', 'A tree is first dug around its roots, then moved. Below: talk to each member first, only then the meeting.'),
    draw: {
      members: 4,
      dig: L('eerst rond de wortels', 'dig around the roots'), move: L('pas dan verplanten', 'only then move it'),
      talk: L('spreek elk lid vooraf', 'talk to each member first'), then: L('dan pas de vergadering', 'only then the meeting'),
    },
    parts: [
      [L('Het woord', 'The word'), L('根回し: ne is wortel, mawashi is rondgaan. Een tuinman groef eerst rond de wortels.', '根回し: ne is root, mawashi is going around. A gardener would dig around the roots first.')],
      [L('Waarom dat hielp', 'Why it helped'), L('Pas dan verplanten: door het graven waren er kleine wortels gegroeid, zodat de boom aansloeg.', 'Only then move it: the digging had made small roots grow, so the tree took hold.')],
      [L('Bij een voorstel', 'With a proposal'), L('Spreek elk lid vooraf, pas je voorstel aan, en dan pas de vergadering.', 'Talk to each member first, adjust your proposal, and only then the meeting.')],
    ],
    work: L('Je wilt de dagstart naar een ander tijdstip verzetten. Vraag eerst de drie ploegleiders apart wat er dan misgaat, en breng daarna één aangepast plan.', 'You want to move the daily stand-up to another time. First ask the three shift leads one by one what would go wrong, then bring one adjusted plan.'),
  },

  // Scope creep: https://en.wikipedia.org/wiki/Scope_creep
  'pm.run.scope.goal': {
    shape: 'cart',
    name: L('Scope creep', 'Scope creep'),
    own: true,
    alt: L('Een kar met de afgesproken lading, waarop steeds een pakje bij komt tot hij hoog is opgestapeld.', 'A cart with the agreed load, on which one parcel after another is added until it is stacked high.'),
    draw: { parcels: 4, agreed: L('afgesproken werk', 'agreed work'), added: L('steeds een klein verzoek erbij', 'one small request after another'), nobody: L('niemand besloot dat de kar zo vol moest', 'nobody decided the cart should be this full') },
    parts: [
      [L('Afgesproken werk', 'Agreed work'), L('Wat het project volgens afspraak oplevert.', 'What the project delivers as agreed.')],
      [L('Klein verzoek', 'Small request'), L('Er komt steeds een klein verzoek erbij. Elk pakje is redelijk, dus je zegt makkelijk ja.', 'It is one small request after another. Each is reasonable, so you easily say yes.')],
      [L('De hele kar', 'The whole cart'), L('Opgeteld past de planning niet meer. Toch: niemand besloot dat de kar zo vol moest.', 'Added up, the plan no longer fits, though nobody decided the cart should be this full.')],
    ],
    work: L('Je maakt een nieuw werkrooster voor het magazijn. Iemand vraagt ook de vakantieplanning, en later het sleutelbeheer. Schrijf elk verzoek op, met de uren.', 'You are drawing up a new warehouse rota. Someone also asks for holiday planning, later for key management. Write down each request, with the hours.'),
  },

  'pm.run.issues.log': {
    shape: 'boat',
    name: L('Risico of issue', 'Risk or issue'),
    own: true,
    alt: L('Een wolk die kan gaan regenen is het risico; een boot met water erin is het issue. Het gebeurt: het risico wordt een issue.', 'A cloud that may rain is the risk; a boat with water in it is the issue. It happens: the risk becomes an issue.'),
    draw: {
      happens: L('het gebeurt', 'it happens'),
      sides: [
        { name: L('Risico', 'Risk'), when: L('kan gebeuren', 'may happen'), list: L('risicolijst', 'risk register') },
        { name: L('Issue', 'Issue'), when: L('speelt nu', 'happening now'), list: L('issuelog', 'issue log') },
      ],
    },
    parts: [
      [L('Risico', 'Risk'), L('Kan gebeuren. Je kunt het nog voorkomen, of klaarstaan voor als het komt.', 'May happen. You can still prevent it, or be ready for when it does.')],
      [L('Issue', 'Issue'), L('Speelt nu. Voorkomen kan niet meer: iemand moet het oplossen.', 'Is happening now. Too late to prevent: someone has to solve it.')],
      [L('Het gebeurt', 'It happens'), L('Haal het punt van de risicolijst en zet het in de issuelog, met eigenaar en actie.', 'Take the item off the risk register and put it in the issue log, with owner and action.')],
    ],
    work: L('“De enige beheerder kan uitvallen” staat op de risicolijst. Meldt hij zich maandag ziek, dan is het een issue: wie neemt het over, en wanneer?', '“Our only administrator could drop out” is on the risk register. When they call in sick on Monday it is an issue: who takes over, and when?'),
  },

  // Obeya: https://en.wikipedia.org/wiki/Obeya (大部屋, large room)
  'pm.run.tiers.feedback': {
    shape: 'room',
    name: L('Obeya', 'Obeya'),
    by: L('Toyota, productontwikkeling', 'Toyota, product development'),
    source: 'https://en.wikipedia.org/wiki/Obeya',
    alt: L('Eén kamer met borden op drie muren: doel, planning en open problemen. Het team staat in het midden.', 'One room with boards on three walls: goal, plan and open problems. The team stands in the middle.'),
    draw: { walls: [L('doel', 'goal'), L('planning', 'plan'), L('open problemen', 'open problems')], name: L('grote kamer', 'big room') },
    parts: [
      [L('Obeya', 'Obeya'), L('大部屋 (ōbeya) is Japans voor grote kamer: één ruimte voor het hele programma.', '大部屋 (ōbeya) is Japanese for big room: one space for the whole programme.')],
      [L('Doel en planning', 'Goal and plan'), L('Op de muren staat waar jullie heen gaan en waar het werk nu staat.', 'The walls show where you are heading and where the work stands now.')],
      [L('Open problemen', 'Open problems'), L('Met eigenaar en leeftijd, zodat blijven liggen opvalt.', 'With owner and age, so that something left lying stands out.')],
    ],
    work: L('Bij de bouw van een nieuwe kantine hangen inkoop, aannemer en IT hun planning in dezelfde ruimte. Een botsing tussen twee data zie je dan meteen.', 'For building a new canteen, purchasing, the contractor and IT hang their plans in the same room. A clash between two dates then shows at once.'),
  },
};

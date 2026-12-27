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
      [L('De wet', 'The law'), L('Extra mensen op een laat softwareproject maken het later. Iemand moet hen inwerken, en er komen lijnen bij.', 'Adding people to a late software project makes it later. They need training, and each adds lines.')],
    ],
    work: L('Het testwerk loopt uit en je baas wil er drie mensen bijzetten. Vraag eerst wie hen inwerkt. Geef hun een los stuk werk, dan komen er weinig lijnen bij.', 'Testing is running late and your boss wants to add three people. First ask who will train them. Give them a separate piece of work, so that few lines are added.'),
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
      y: L('duizend euro', 'thousand euros'), x: L('week', 'week'), today: L('vandaag', 'today'),
      planned: L('geplande waarde', 'planned value'), earned: L('verdiende waarde', 'earned value'), spent: L('werkelijke kosten', 'actual cost'),
      behind: L('achter op schema', 'behind schedule'), over: L('te duur', 'too expensive'),
    },
    parts: [
      [L('Geplande waarde (PV)', 'Planned value (PV)'), L('Dit is het budget van het werk dat nu af had moeten zijn: hier honderd duizend euro.', 'This is the budget of the work that should be done by now: here a hundred thousand euros.')],
      [L('Verdiende waarde (EV)', 'Earned value (EV)'), L('Dit is het budget van het werk dat echt af is, los van wat het kostte.', 'This is the budget of the work that is really done, whatever it cost.')],
      [L('Werkelijke kosten (AC)', 'Actual cost (AC)'), L('Dit is wat er tot vandaag echt is uitgegeven.', 'This is what has really been spent up to today.')],
      [L('SPI en CPI', 'SPI and CPI'), L('SPI is EV gedeeld door PV: je tempo. CPI is EV gedeeld door AC: je kosten.', 'SPI is EV divided by PV: your pace. CPI is EV divided by AC: your cost.')],
    ],
    work: L('Bij een verhuizing van servers is de helft van het budget op, maar pas een derde van de servers is over. De verdiende waarde ligt dan onder de kosten, dus het werk is te duur.', 'In a server move half the budget is gone, but only a third of the servers have been moved. The earned value then lies below the cost, so the work is too expensive.'),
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
      [L('Binnen de grenzen', 'Inside the limits'), L('De projectleider stuurt zelf. De stuurgroep krijgt alleen een kort verslag.', 'The project manager steers. The steering group only gets a short progress report.')],
      [L('Prognose erbuiten', 'Forecast outside'), L('Komt je verwachting buiten de grens uit, meld het dan nu. Wacht niet tot het gebeurd is.', 'If you expect to end outside the limit, report it now. Do not wait until it has happened.')],
      [L('Getrapt', 'In layers'), L('De stuurgroep geeft de projectleider ruimte, en hij geeft elk team een kleiner deel daarvan.', 'The steering group gives the project manager room, who gives each team a smaller part of it.')],
    ],
    work: L('De nieuwe kassasoftware mag twee weken uitlopen. De leverancier verwacht nu vier weken. Je bent nog op tijd, en toch meld je het deze week.', 'The new till software may run two weeks late. The supplier now expects four. You are still on time, and yet you report it this week.'),
  },

  // Nemawashi: https://en.wikipedia.org/wiki/Nemawashi (根回し: ne, root, and mawasu, to turn or put something around)
  'pm.run.steerco.nemawashi': {
    shape: 'transplant',
    name: L('Nemawashi', 'Nemawashi'),
    own: true,
    alt: L('Links is de aarde rond een boom losgegraven, rechts zakt de boom in een nieuw gat. Daaronder: leden apart, dan samen aan tafel.', 'On the left the earth around a tree is dug loose, on the right it goes into a new hole. Below: members apart, then at one table.'),
    draw: {
      members: 4,
      dig: L('eerst rond de wortels graven', 'first dig around the roots'), move: L('dan verplanten', 'then move it'),
      talk: L('spreek elk lid vooraf', 'talk to each member first'), then: L('dan pas de vergadering', 'only then the meeting'),
    },
    parts: [
      [L('Het woord', 'The word'), L('Nemawashi (根回し) is Japans voor rond de wortels gaan. Ne betekent wortel.', 'Nemawashi (根回し) is Japanese for going around the roots. Ne means root.')],
      [L('De boom', 'The tree'), L('Een tuinman ging eerst rond de wortels graven en pas dan verplanten. Intussen groeiden er nieuwe worteltjes.', 'A gardener would first dig around the roots of a tree, then move it. New roots grew meanwhile.')],
      [L('Je voorstel', 'Your proposal'), L('Spreek elk lid vooraf. Pas je voorstel aan op wat je hoort, en dan pas de vergadering.', 'Talk to each member first. Adjust your proposal to what you hear, and only then the meeting.')],
    ],
    work: L('Je wilt de dagstart naar een ander tijdstip verzetten. Vraag eerst de drie ploegleiders apart wat er dan misgaat. Breng daarna één aangepast plan in het overleg.', 'You want to move the daily stand-up to another time. First ask the three shift leads one by one what would go wrong. Then bring one adjusted plan to the meeting.'),
  },

  // Scope creep: https://en.wikipedia.org/wiki/Scope_creep
  'pm.run.scope.goal': {
    shape: 'cart',
    name: L('Scope creep', 'Scope creep'),
    own: true,
    alt: L('Een kar met de afgesproken lading, waarop steeds een pakje bij komt tot hij hoog is opgestapeld.', 'A cart with the agreed load, on which one parcel after another is added until it is stacked high.'),
    draw: { parcels: 4, agreed: L('afgesproken werk', 'agreed work'), added: L('steeds een klein verzoek erbij', 'one small request after another'), nobody: L('niemand besloot dat de kar zo vol moest', 'nobody decided the cart should be this full') },
    parts: [
      [L('Afgesproken werk', 'Agreed work'), L('Dit is wat het project volgens afspraak oplevert. Hier is de planning op gemaakt.', 'This is what the project delivers as agreed. The plan was made for this.')],
      [L('Klein verzoek', 'Small request'), L('Er komt steeds een klein verzoek erbij. Elk verzoek is redelijk, dus je zegt makkelijk ja.', 'It is one small request after another. Each one is reasonable, so you easily say yes.')],
      [L('De hele kar', 'The whole cart'), L('Samen passen ze niet meer in de planning. En niemand besloot dat de kar zo vol moest.', 'Together they no longer fit the plan. Yet nobody decided the cart should be this full.')],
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
      [L('Risico', 'Risk'), L('Dit kan gebeuren, maar de bui kan ook overwaaien. Je kunt je er nog op voorbereiden.', 'This may happen, but the rain may also pass by. You can still prepare for it.')],
      [L('Issue', 'Issue'), L('Dit speelt nu: er staat al water in de boot. Iemand moet het oplossen.', 'This is happening now: there is already water in the boat. Someone has to solve it.')],
      [L('Het gebeurt', 'It happens'), L('Dan verhuist het punt van de risicolijst naar de issuelog, de lijst van problemen die nu spelen.', 'Then the item moves from the risk register to the issue log, the list of problems happening now.')],
    ],
    work: L('“De enige beheerder kan uitvallen” staat op de risicolijst. Meldt hij zich maandag ziek, dan is het een issue. De vraag is dan wie het vandaag overneemt.', '“Our only administrator could drop out” is on the risk register. When she calls in sick on Monday it is an issue. The question is then who takes over today.'),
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
      [L('Obeya', 'Obeya'), L('Obeya (大部屋) is Japans voor grote kamer. Alle borden van een programma hangen daar bij elkaar.', 'Obeya (大部屋) is Japanese for big room. All the boards of a programme hang there together.')],
      [L('Doel en planning', 'Goal and plan'), L('Iedereen ziet op de muren waar het programma heen gaat en hoe ver elk team is.', 'On the walls everyone sees where the programme is heading and how far each team is.')],
      [L('Open problemen', 'Open problems'), L('Bij elk probleem staat van wie het is en hoe lang het al openstaat. Zo valt het op.', 'Each problem shows whose it is and how long it has been open. That makes it stand out.')],
    ],
    work: L('Bij de bouw van een nieuwe kantine hangen inkoop, aannemer en IT hun planning in dezelfde ruimte. Zo zie je meteen dat de schilder en de monteur op dezelfde dag komen.', 'For building a new canteen, purchasing, the contractor and IT hang their plans in the same room. So you see at once that the painter and the fitter come on the same day.'),
  },
};

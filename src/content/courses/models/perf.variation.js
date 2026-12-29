// Model cards of perf.variation: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// Every number in a picture is ours. By the module's own rules (a point outside the limits, eight in a row on one side, a jump above
// the range limit) a calm line shows no signal and a drawn signal is one: the shapes in modelvariation.js refuse anything else.
const L = (nl, en) => ({ nl, en });
const P = (a, b, c, d) => [L(a, b), L(c, d)];

export default {
  // Shewhart's distinction, 1924: opened 29 Dec 2026. The words noise and signal, the drawing and the numbers are the lesson's and ours.
  'perf.variation.normal.words': {
    shape: 'hiss',
    name: L('Ruis en signaal', 'Noise and signal'),
    alt: L('Twee lijnen: boven alleen het gewone op en neer, onder hetzelfde op en neer dat na een tijdje blijvend hoger ligt.', 'Two lines: on top only the usual ups and downs, below the same ups and downs that later stay higher.'),
    draw: {
      from: 8,
      panels: [
        { label: L('Ruis', 'Noise'), values: [20, 22, 19, 21, 23, 20, 18, 22, 21, 19, 22, 20, 21, 19, 22, 20] },
        { label: L('Signaal', 'Signal'), values: [21, 19, 22, 20, 23, 18, 21, 20, 28, 30, 27, 29, 31, 28, 30, 29] },
      ],
    },
    parts: [
      P('Ruis', 'Noise', 'Elk cijfer gaat gewoon op en neer, door veel kleine dingen die er altijd zijn.', 'Every number goes up and down a little, because of many small things that are always there.'),
      P('Signaal', 'Signal', 'Het cijfer verandert meer of anders dan die ruis. Dan is er iets gebeurd.', 'The number changes more than that noise, or in another way. Then something has happened.'),
      P('Wat je doet', 'What you do', 'Bij ruis hoeft niemand een losse week uit te leggen. Bij een signaal kijk je in het werk.', 'With noise, nobody has to explain one week. With a signal, you go and see the work.'),
    ],
    work: L('Een zwembad telt zo’n 200 bezoekers per dag, de ene dag iets meer dan de andere. Sinds de nieuwe glijbaan komen er elke dag ruim 300.', 'A swimming pool counts about 200 visitors a day, a few more on one day than on another. Since the new slide opened, more than 300 come every day.'),
    by: L('Het onderscheid komt van Walter Shewhart (1924). De tekening is van ons.', 'The distinction comes from Walter Shewhart (1924). The drawing is ours.'),
    source: 'https://www.leanblog.org/2025/06/two-kinds-of-mistakes-and-the-wisdom-of-shewhart-100-years-later/',
  },

  'perf.variation.readchart.rules': {
    shape: 'middles',
    own: true,
    name: L('Grenzen of mediaan', 'Limits or median'),
    alt: L('Dezelfde weken twee keer: boven met gemiddelde en twee grenzen, onder met alleen de mediaan als middellijn.', 'The same weeks twice: on top with an average and two limits, below with only the median as middle line.'),
    draw: {
      values: [9, 8, 10, 9, 12, 8, 9, 19, 9, 10, 8, 11, 9, 18],
      limitName: L('Grafiek met grenzen', 'Chart with limits'),
      runName: L('Verloopgrafiek (run chart)', 'Run chart'),
      average: L('gemiddelde', 'average'),
      median: L('mediaan', 'median'),
      limits: L('grenzen', 'limits'),
    },
    parts: [
      P('Grafiek met grenzen', 'Chart with limits', 'De middellijn is het gemiddelde. De twee grenzen laten zien hoe ver de gewone ruis gaat.', 'The middle line is the average. The two limits show how far ordinary noise goes.'),
      P('Verloopgrafiek', 'Run chart', 'Deze grafiek heeft geen grenzen. De middellijn is de mediaan, de middelste van alle waarden.', 'This chart has no limits. Its middle line is the median, the middle one of all the values.'),
      P('Een reeks weken', 'A run of weeks', 'Met grenzen is een reeks vaak een signaal vanaf acht weken, in een verloopgrafiek vaak al vanaf zes.', 'With limits, a run of eight weeks is often a signal. In a run chart, often six.'),
    ],
    work: L('Een bibliotheek zet de wachttijd per week in beide grafieken. Twee heel drukke weken trekken het gemiddelde omhoog, maar de mediaan blijft bijna gelijk.', 'A library puts its weekly waiting time in both charts. Two very busy weeks pull the average up, but the median hardly moves.'),
  },

  // Opened 29 Dec 2026: Baudin reports that Wheeler names W.J. Jennett, United Kingdom, 1942, as the maker of the XmR chart. Other
  // columns by Wheeler are said to give 1941, hence "about". The control chart itself is Shewhart's (1924, source of the first card).
  'perf.variation.signals.limits': {
    shape: 'xmr',
    name: L('De XmR-kaart', 'The XmR chart'),
    alt: L('Boven de waarden met gemiddelde en grenzen, onder de sprongen van week tot week; één sprong komt boven zijn eigen bovengrens.', 'On top the values with average and limits, below the jumps from week to week; one jump rises above its own upper limit.'),
    draw: {
      values: [41, 44, 42, 40, 45, 43, 38, 55, 44, 41, 43, 40],
      x: L('X voor de waarden', 'X for the values'),
      natural: L('natuurlijke procesgrenzen', 'natural process limits'),
      jumps: L('mR voor het bewegend bereik', 'mR for the moving range'),
      upper: L('bovengrens van het bewegend bereik', 'upper range limit'),
    },
    parts: [
      P('De bovenste grafiek (X)', 'The top chart (X)', 'Hier staan de waarden op volgorde van tijd. De grenzen laten zien wat het proces uit zichzelf doet.', 'This shows the values in time order. The limits show what the process does by itself.'),
      P('De onderste grafiek (mR)', 'The bottom chart (mR)', 'Elke staaf is het verschil met de waarde ervoor, omhoog of omlaag.', 'Each bar is the difference from the value before it, up or down.'),
      P('De grenzen', 'The limits', 'Een analist berekent ze uit het gemiddelde bewegend bereik. Kleine sprongen geven dus smalle grenzen.', 'An analyst works them out from the average moving range. So small jumps give narrow limits.'),
      P('De gekleurde staaf', 'The coloured bar', 'Deze sprong is groter dan de bovengrens. Ook dat is een signaal.', 'This jump is above the upper limit. That is a signal too.'),
    ],
    work: L('Een apotheek verkoopt per week rond de 43 doosjes van een middel. Van week 7 op week 8 gaat het van 38 naar 55. De apotheker kijkt eerst of er goed is geteld.', 'A pharmacy sells about 43 boxes of a medicine a week. From week 7 to week 8 it goes from 38 to 55. The pharmacist first checks the count.'),
    by: L('W.J. Jennett, rond 1942 (volgens Donald Wheeler), naar de regelkaart van Walter Shewhart.', 'W.J. Jennett, about 1942 (according to Donald Wheeler), after Walter Shewhart’s control chart.'),
    source: 'https://michelbaudin.com/2019/03/12/more-about-the-math-of-the-process-behavior-chart/',
  },

  'perf.variation.signals.redweek': {
    shape: 'redroute',
    own: true,
    name: L('De regel voor rood', 'The rule for red'),
    alt: L('Drie vragen onder elkaar: ernstig geval, actiegrens over, signaal. Bij ja staat ernaast wat je doet, bij drie keer nee noteer je.', 'Three questions down: serious case, action line crossed, signal. Beside each yes what you do; after three times no you note it.'),
    draw: {
      start: L('Een rood cijfer', 'A red number'),
      asks: [L('Ernstig geval', 'Serious case'), L('Over de actiegrens', 'Action line crossed'), L('Signaal', 'Signal')],
      does: [L('Altijd uitzoeken', 'Always look into it'), L('Doen wat is afgesproken', 'Do what was agreed'), L('Controleer de telling', 'Check the count')],
      end: L('Noteren, geen actie', 'Note it, no action'),
    },
    parts: [
      P('Ernstig geval', 'Serious case', 'Altijd uitzoeken, ook als niets rood is. Bij gevaar ga je meteen naar de leidinggevende op de vloer.', 'Always look into it, even if nothing is red. If there is danger, go straight to the supervisor.'),
      P('Over de actiegrens', 'Action line crossed', 'Het team koos vooraf een waarde waarbij iemand iets doet. Dan moet je ook doen wat is afgesproken.', 'The team chose a value in advance at which someone acts. Then you do what was agreed.'),
      P('Signaal', 'Signal', 'Controleer de telling en zoek daarna de oorzaak. Zonder grafiek met grenzen is het nog te vroeg.', 'Check the count, then look for the cause. Without a chart with limits, it is too early.'),
      P('Noteren, geen actie', 'Note it, no action', 'Dit geldt voor deze ene week. Is het gemiddelde te laag, dan is een verbeterproject nodig.', 'This is about this one week. If the average is not good enough, start an improvement project.'),
    ],
    work: L('Een schoolkantine gooide deze week te veel eten weg en staat op rood. De chef vraagt de koks niet meteen om uitleg, maar loopt eerst de drie vragen na.', 'A school canteen threw away too much food this week, so the number is red. The manager does not ask the cooks to explain yet, but goes through the three questions first.'),
  },

  'perf.variation.signals.redraw': {
    shape: 'newlimits',
    own: true,
    name: L('Nieuwe grenzen', 'New limits'),
    alt: L('Een lijn die na een nieuwe werkwijze hoger ligt, met oude grenzen over de weken ervoor en nieuwe over de weken erna.', 'A line that runs higher after a new way of working, with old limits over the weeks before and new ones after.'),
    draw: {
      before: [72, 75, 73, 76, 74, 72, 75, 73, 77, 74, 73, 75],
      after: [84, 86, 83, 85, 87, 84, 85, 86, 83, 85, 84, 86],
      change: L('nieuwe werkwijze', 'new way of working'),
      old: L('oude grenzen', 'old limits'),
      fresh: L('nieuwe grenzen', 'new limits'),
    },
    parts: [
      P('Links van de streep', 'Left of the line', 'De oude grenzen blijven staan. Zij laten zien hoe het werk eerst ging.', 'The old limits stay where they are. They show how the work used to go.'),
      P('Rechts van de streep', 'Right of the line', 'Door de nieuwe werkwijze ligt het cijfer blijvend hoger. Daar passen de oude grenzen niet meer bij.', 'The new way of working keeps the number higher. The old limits no longer fit it.'),
      P('Wanneer niet', 'When not to', 'Schuif de grenzen niet op om rood weg te werken. Dan zie je geen enkele verandering meer.', 'Do not move the limits to get rid of red. Then you no longer see any change.'),
    ],
    work: L('Een tandarts wil elke maand nieuwe grenzen voor haar aantal afspraken. In haar praktijk is niets veranderd, dus laat ze de grenzen staan.', 'A dentist would like new limits every month for her number of appointments. Nothing has changed in her practice, so she leaves the limits alone.'),
  },

  'perf.variation.culture.why': {
    shape: 'loop',
    own: true,
    name: L('Waarom “waarom rood?” blijft', 'Why “why red?” stays'),
    alt: L('Vier stappen in een ring: weer rood, de vraag waarom, een uitleg, het gevoel van sturen, en dan is het weer rood.', 'Four steps in a ring: red again, the question why, an explanation, the feeling of steering, and then it is red again.'),
    draw: { steps: [L('Weer rood', 'Red again'), L('Waarom rood?', 'Why red?'), L('Uitleg', 'Explanation'), L('Voelt als sturen', 'Feels like steering')] },
    parts: [
      P('Waarom rood?', 'Why red?', 'Wie dat vraagt, lijkt erbovenop te zitten.', 'The one who asks this seems to be on top of things.'),
      P('Uitleg', 'Explanation', 'Er is altijd wel een verklaring te vinden, ook als de week gewoon ruis was.', 'Someone always finds an explanation, even when the week was plain noise.'),
      P('Voelt als sturen', 'Feels like steering', 'Vraag en antwoord geven iedereen het gevoel dat er iets is gedaan. In het werk is niets veranderd.', 'Question and answer make everyone feel that something was done. In the work nothing has changed.'),
      P('Weer rood', 'Red again', 'Door de ruis komt er vanzelf weer een rode week. Dan begint de ring opnieuw.', 'Noise brings another red week sooner or later. Then the ring starts again.'),
    ],
    work: L('Een bioscoop had op dinsdag weinig bezoekers. De chef vraagt waarom, en iemand noemt het weer. Een week later is het weer stil, en nu ligt het aan een voetbalwedstrijd.', 'A cinema had few visitors on Tuesday. The manager asks why, and someone blames the weather. A week later it is quiet again, and now it is because of a football match.'),
  },

  'perf.variation.fair.same': {
    shape: 'unlike',
    own: true,
    name: L('Drie vragen voor je vergelijkt', 'Three questions before you compare'),
    alt: L('Drie paren die niet gelijk zijn: twee manieren van tellen, twee soorten weken en twee soorten werk.', 'Three pairs that are not equal: two ways of counting, two kinds of week and two kinds of work.'),
    draw: { rows: [
      { name: L('Dezelfde telling?', 'Counted the same way?'), pair: [L('alleen hele orders', 'whole orders only'), L('ook halve orders', 'part orders too')] },
      { name: L('Dezelfde periode?', 'The same period?'), pair: [L('een vakantieweek', 'a holiday week'), L('een gewone week', 'a normal week')] },
      { name: L('Hetzelfde soort werk?', 'The same kind of work?'), pair: [L('veel spoed', 'many urgent jobs'), L('weinig spoed', 'few urgent jobs')] },
    ] },
    parts: [
      P('Dezelfde telling?', 'Counted the same way?', 'Het ene team telt alleen hele orders mee, het andere ook halve orders.', 'One team counts whole orders only, the other counts part orders too.'),
      P('Dezelfde periode?', 'The same period?', 'Het ene cijfer komt uit een vakantieweek, het andere uit een gewone week.', 'One figure comes from a holiday week, the other from a normal week.'),
      P('Hetzelfde soort werk?', 'The same kind of work?', 'Het ene team krijgt veel spoed, het andere weinig spoed.', 'One team gets many urgent jobs, the other few urgent jobs.'),
      P('Eén keer nee', 'One no', 'Dan zegt het verschil niet meer welk team beter werkt.', 'Then the gap no longer tells you which team works better.'),
    ],
    work: L('Twee zwembaden vergelijken hun bezoekers. Het ene telde in de zomer, het andere in de winter. Het verschil zegt dan vooral iets over het seizoen.', 'Two swimming pools compare their visitors. One counted in summer, the other in winter. The gap then mostly tells you something about the season.'),
  },

  'perf.variation.regress.action': {
    shape: 'baselines',
    own: true,
    name: L('Waarmee vergelijk je?', 'What do you compare with?'),
    alt: L('Maanden rond een gewoon niveau, dan de slechtste maand, dan een maand die terug is bij gewoon. Twee metingen geven verschillende winst.', 'Months around a usual level, then the worst month, then one back to usual. Two ways of measuring give different gains.'),
    draw: {
      months: [72, 78, 69, 75, 71, 77, 70, 72, 63, 74],
      usual: L('gewone niveau', 'usual level'),
      worst: L('slechtste maand', 'worst month'),
      after: L('na de actie', 'after the action'),
      fromWorst: L('Tegen de slechtste maand', 'Against the worst month'),
      fromUsual: L('Tegen het gewone niveau', 'Against the usual level'),
    },
    parts: [
      P('Tegen de slechtste maand', 'Against the worst month', 'Zo lijkt bijna elke volgende maand een grote stap vooruit. Dat bewijst dus niets.', 'Seen this way, almost any next month looks like a big step forward. So it proves nothing.'),
      P('Tegen het gewone niveau', 'Against the usual level', 'Rond deze lijn bewoog het cijfer in de maanden ervoor. Zo zie je of er iets is bijgekomen.', 'The number moved around this line in the months before. Now you see whether anything was gained.'),
      P('Na de actie', 'After the action', 'Deze maand ligt weer rond het gewone niveau. Of de actie hielp, weet je dus nog niet.', 'This month is back near the usual level. So you do not know yet whether the action helped.'),
    ],
    work: L('Een sportschool had in januari haar stilste maand en begon toen een welkomstactie. In februari kwamen er weer net zoveel mensen als anders. De eigenaar denkt dat de actie werkt.', 'A gym had its quietest month in January and then started a welcome offer. In February as many people came as usual. The owner thinks the offer works.'),
  },

  'perf.variation.regress.checks': {
    shape: 'bothback',
    own: true,
    name: L('Drie controles na een actie', 'Three checks after an action'),
    alt: L('Twee teams met een slechte maand. Eén krijgt een actie, het andere niet, en beide komen terug op hun gewone niveau.', 'Two teams with a bad month. One gets an action, the other does not, and both come back to their usual level.'),
    draw: {
      acted: [85, 90, 80, 88, 82, 87, 74, 84, 88, 83, 86],
      left: [84, 80, 89, 83, 88, 85, 75, 85, 82, 87, 84],
      worst: 6,
      actedName: L('Met actie', 'With the action'),
      leftName: L('Zonder actie', 'Without the action'),
      action: L('actie', 'action'),
      usual: L('gewone niveau', 'usual level'),
      wait: L('wachten', 'wait'),
    },
    parts: [
      P('Het gewone niveau', 'The usual level', 'Vergelijk met de streepjeslijn, het gewone niveau over meer maanden, en niet met de slechtste maand.', 'Compare with the dashed line, the usual level over several months, and not with the worst month.'),
      P('Zonder actie', 'Without the action', 'Met actie herstelt een team, maar zonder actie ook. Het komt dus niet per se door de actie.', 'With the action a team recovers, but without it too. So the action is not necessarily the cause.'),
      P('Wachten', 'Wait', 'Eén goede maand zegt weinig. Pas na een tijd wachten zie je of het cijfer hoger blijft.', 'One good month says little. You have to wait to see whether the number stays higher.'),
    ],
    work: L('Een museum hing na een stille maand een nieuwe poster op en verkocht daarna meer kaartjes. Een museum in een andere stad deed niets en verkocht ook weer meer.', 'After a quiet month a museum put up a new poster and then sold more tickets. A museum in another town did nothing and also sold more again.'),
  },

  'perf.variation.smallcounts.count': {
    shape: 'addup',
    own: true,
    name: L('Perioden samennemen', 'Pooling periods'),
    alt: L('Drie maanden met hun aantallen, eerst opgeteld en dan gedeeld. Het gemiddelde van de percentages geeft een heel ander getal.', 'Three months with their counts, added up and then divided. The average of the percentages gives a very different number.'),
    draw: {
      what: L('Te laat', 'Late'),
      months: [L('Januari', 'January'), L('Februari', 'February'), L('Maart', 'March')],
      counts: [[1, 2], [1, 8], [2, 30]],
      no: L('niet', 'not'),
      add: L('eerst alles optellen, dan delen', 'first add everything, then divide'),
      wrong: L('het gemiddelde van de percentages', 'the average of the percentages'),
    },
    parts: [
      P('Aantal erbij', 'Show the count', 'In januari was de helft te laat, maar het ging om maar twee orders. Zet dat aantal erbij.', 'In January half were late, but there were only two orders. Show that count too.'),
      P('Samennemen', 'Pooling', 'Eerst alles optellen, dan delen. Van de 40 orders waren er 4 te laat, dus 10 procent.', 'So first add everything, then divide. Of the 40 orders 4 were late, which is 10 percent.'),
      P('Waarom niet middelen', 'Why not average', 'In het gemiddelde van de percentages telt januari even zwaar als maart, met vijftien keer zoveel orders.', 'In the average of the percentages January counts as much as March, which had fifteen times the orders.'),
    ],
    work: L('Een fietsverhuur had in januari en februari samen maar twee ritten, en over één daarvan kwam een klacht. Dat is de helft, maar bij zo weinig ritten zegt dat percentage bijna niets.', 'A bike rental had only two rides in January and February together, and one of them brought a complaint. That is half, but with so few rides the percentage says almost nothing.'),
  },

  'perf.variation.smallcounts.group': {
    shape: 'rankgroups',
    own: true,
    name: L('Rangschikken of groeperen', 'Rank or group'),
    alt: L('Links een ranglijst van zes vestigingen, rechts dezelfde zes in drie groepen: één duidelijk beter, vier gewoon, één duidelijk slechter.', 'Left a ranking of six sites, right the same six in three groups: one clearly better, four ordinary, one clearly worse.'),
    draw: {
      sites: ['A', 'B', 'C', 'D', 'E', 'F'],
      ranking: L('Ranglijst', 'Ranking'),
      grouped: L('Groepen', 'Groups'),
      groups: [L('duidelijk beter', 'clearly better'), L('gewoon', 'ordinary'), L('duidelijk slechter', 'clearly worse')],
    },
    parts: [
      P('Ranglijst', 'Ranking', 'Vestiging B staat boven C. Dat lijkt beter, maar het verschil kan toeval zijn.', 'Site B is placed above C. That looks better, but the gap can be chance.'),
      P('Groepen', 'Groups', 'B, C, D en E doen het allemaal gewoon. Alleen A en F wijken duidelijk af.', 'B, C, D and E are all ordinary. Only A and F clearly stand out.'),
      P('Wanneer is het duidelijk?', 'When is it clear?', 'Dat lees je af aan grenzen, die een analist voor elke vestiging berekent.', 'Limits show you that. An analyst works them out for each site.'),
      P('Te weinig orders', 'Too few orders', 'Soms is het aantal orders te klein om iets over een vestiging te zeggen. Zeg dat dan ook.', 'Sometimes a site has too few orders to say anything about it. Then say exactly that.'),
    ],
    work: L('Een bibliotheek heeft zes filialen. Filiaal vier wil weten waarom het lager staat dan filiaal drie. Het eerlijke antwoord is dat ze allebei gewoon zijn.', 'A library has six branches. Branch four wants to know why it is placed below branch three. The honest answer is that both are ordinary.'),
  },

  'perf.variation.react.three': {
    shape: 'redroute',
    own: true,
    name: L('Drie reacties op een cijfer', 'Three reactions to a number'),
    alt: L('Twee vragen onder elkaar. Weet je wat er mis is: ingrijpen. Lijkt er iets te zijn: uitzoeken. Twee keer nee: bewust laten.', 'Two questions down. You know what is wrong: act. Something seems to be there: look further. Twice no: leave it on purpose.'),
    draw: {
      start: L('Een cijfer', 'A number'),
      asks: [L('Weet je wat er mis is', 'Do you know what is wrong'), L('Lijkt er iets te zijn', 'Does something seem to be there')],
      does: [L('Ingrijpen', 'Act'), L('Uitzoeken', 'Look further')],
      end: L('Bewust laten', 'Leave it on purpose'),
    },
    parts: [
      P('Ingrijpen', 'Act', 'Weet je wat er mis is, en ook wat helpt? Dan verander je nu iets in het werk.', 'Do you know what is wrong, and what helps? Then you change something in the work now.'),
      P('Uitzoeken', 'Look further', 'Lijkt er iets te zijn, maar weet je niet wat? Spreek af wie het nagaat, en wanneer.', 'Does something seem to be there, but you do not know what? Agree who will check, and when.'),
      P('Bewust laten', 'Leave it on purpose', 'Zie je niets bijzonders en is het niveau goed genoeg, dan verander je niets.', 'If you see nothing unusual and the level is good enough, you change nothing.'),
      P('Ernstig geval', 'Serious case', 'Een veiligheidsincident zoek je altijd uit, wat het cijfer ook zegt.', 'You always look into a safety incident, whatever the number says.'),
    ],
    work: L('Een kapsalon had deze week drie boekingen minder dan vorige week, en dat gebeurt vaker. De eigenaar verandert niets en zegt wanneer ze weer kijkt.', 'A hair salon had three bookings fewer this week than last week, and that happens often. The owner changes nothing and says when she will look again.'),
  },

  'perf.variation.nextdata.wait': {
    shape: 'costscales',
    own: true,
    name: L('Wachten of nu kiezen', 'Wait or choose now'),
    alt: L('Een weegschaal: links de prijs van wachten, rechts de prijs van een verkeerde keuze, elk met wat erbij hoort.', 'A pair of scales: on the left the price of waiting, on the right the price of a wrong choice, each with what belongs to it.'),
    draw: {
      weigh: L('Wat weegt zwaarder?', 'Which weighs more?'),
      waitName: L('Prijs van wachten', 'Price of waiting'),
      wrongName: L('Prijs van een verkeerde keuze', 'Price of a wrong choice'),
      wait: [L('wat er intussen misgaat', 'what goes wrong meanwhile'), L('het werk voor het cijfer', 'the work of making the number')],
      wrong: [L('de schade', 'the damage'), L('het terugdraaien', 'undoing it')],
      note: L('Is de keuze klein en makkelijk terug te draaien, dan is nu beslissen vaak beter.', 'If the choice is small and easy to undo, deciding now is often better.'),
    },
    parts: [
      P('Prijs van wachten', 'Price of waiting', 'Hierbij tel je wat er intussen misgaat, en ook het werk voor het cijfer.', 'Here you count what goes wrong meanwhile, and also the work of making the number.'),
      P('Prijs van een verkeerde keuze', 'Price of a wrong choice', 'Hierbij tel je de schade als het anders uitpakt, en de moeite die het terugdraaien kost.', 'Here you count the damage if it turns out badly, and the trouble of undoing it.'),
      P('Wat weegt zwaarder?', 'Which weighs more?', 'Is wachten goedkoper dan een verkeerde keuze, vraag dan het cijfer. Beslis anders nu.', 'If waiting is cheaper than a wrong choice, ask for the number. Otherwise decide now.'),
    ],
    work: L('Een kantine twijfelt tussen twee soorten bekers. Een verkeerde keuze kost weinig en is volgende maand hersteld. De beheerder bestelt ze dus vandaag.', 'A canteen cannot decide between two kinds of cups. A wrong choice costs little and can be put right next month. So the manager orders them today.'),
  },

  'perf.variation.nextdata.rule': {
    shape: 'ifthen',
    own: true,
    name: L('De als-danregel', 'The if-then rule'),
    alt: L('Een regel over een wasmachine: bij elke uitkomst van de telling staat wat er gebeurt, ook als de telling er niet op tijd is.', 'A rule about a washing machine: beside every result of the count stands what will happen, also when the count is late.'),
    draw: {
      ask: L('Hoe vaak gaat de wasmachine stuk?', 'How often does the washer break?'),
      who: L('Fleur telt tot 1 april', 'Fleur counts until 1 April'),
      rows: [
        { when: L('drie keer of vaker', 'three times or more'), then: L('een nieuwe kopen', 'buy a new one') },
        { when: L('twee keer', 'twice'), then: L('repareren', 'repair it') },
        { when: L('anders', 'otherwise'), then: L('niets doen', 'do nothing') },
        { when: L('geen telling', 'no count'), then: L('toch kiezen', 'choose anyway') },
      ],
    },
    parts: [
      P('Vooraf', 'Beforehand', 'Schrijf de regel op voor het cijfer er is. Dan hoeft niemand zijn keuze nog te verdedigen.', 'Write the rule before the number arrives. At that point nobody has a choice to defend yet.'),
      P('Elke uitkomst', 'Every outcome', 'Ze gaan een nieuwe kopen bij drie keer of vaker, repareren bij twee keer en anders niets doen.', 'They buy a new one after three times or more, repair it after twice, and otherwise do nothing.'),
      P('Wie en wanneer', 'Who and when', 'Fleur telt tot 1 april. Is er dan geen telling, dan moet het huis toch kiezen.', 'Fleur counts until 1 April. If there is no count by then, the house has to choose anyway.'),
    ],
    work: L('Hoe vaak gaat de wasmachine stuk? Een studentenhuis hangt in januari de regel erbij op. In maart is hij al drie keer stuk, en niemand hoeft meer te overleggen.', 'How often does the washer break? In January a student house puts the rule up beside it. By March it has broken three times, and nobody needs to discuss it.'),
  },

  'perf.variation.threshold.who': {
    shape: 'lineplan',
    own: true,
    name: L('Een lijn met een afspraak', 'A line with an agreement'),
    alt: L('Een grafiek waarin de laatste week onder de actiegrens zakt. Een pijl loopt van die week naar vier afspraken.', 'A chart in which the last week drops below the action line. An arrow runs from that week to four agreements.'),
    draw: {
      values: [90, 93, 89, 92, 94, 90, 91, 93, 89, 92, 90, 86],
      line: 88,
      name: L('actiegrens', 'action line'),
      rows: [L('Wie kijkt', 'Who looks'), L('Wat hij eerst doet', 'What they do first'), L('Voor wanneer', 'By when'), L('Aan wie hij het meldt', 'Who they report to')],
    },
    parts: [
      P('De afspraak', 'The agreement', 'Zakt een week onder de lijn, dan ligt al vast wie wat doet. Niemand hoeft nog te overleggen.', 'When a week drops below the line, everyone already knows who does what. Nobody has to discuss it.'),
      P('Een vroege lijn', 'An early line', 'Deze lijn ligt dicht bij het gemiddelde. Veel alarmen zijn dan ruis, dus houd de eerste stap klein.', 'This line is close to the average. Many alarms are then noise, so keep the first step small.'),
      P('Boven de lijn', 'Above the line', 'Ook dan kan er iets veranderd zijn. Vraag dus nog steeds of er een signaal is.', 'Something may have changed even then. So you still ask whether there is a signal.'),
    ],
    work: L('In een winkel zijn te veel schappen leeg. Noor telt ze eerst na. Voor dinsdag vertelt ze de filiaalleider wat ze heeft gezien.', 'Too many shelves in a shop are empty. Noor first counts them again. By Tuesday she tells the branch manager what she has seen.'),
  },

  'perf.variation.pressure.lookback': {
    shape: 'jumpback',
    own: true,
    name: L('Eerlijk terugkijken', 'Looking back fairly'),
    alt: L('Een tijdlijn. Vanaf nu springt de eerste pijl over de afloop heen naar toen. De tweede gaat naar de afloop, de derde vooruit.', 'A timeline. From now, the first arrow jumps over the outcome back to then. The second goes to the outcome, the third ahead.'),
    draw: {
      points: [L('Toen', 'Then'), L('Afloop', 'Outcome'), L('Nu', 'Now'), L('Volgende keer', 'Next time')],
      asks: [L('Welke keuzes waren er?', 'Which choices were there?'), L('Hoe liep het af?', 'How did it turn out?'), L('Moet de afspraak anders?', 'Should the agreement change?')],
    },
    parts: [
      P('Van nu eerst naar toen', 'From now first to then', 'Welke keuzes waren er? Kijk ook wat men wist en wat er was afgesproken.', 'Which choices were there? Also see what people knew and what had been agreed.'),
      P('Dan de afloop', 'Then the outcome', 'Hoe liep het af? Begin je hiermee, dan lijkt de keuze van toen al snel goed of fout.', 'How did it turn out? If you start here, the choice soon looks good or bad.'),
      P('Dan de volgende keer', 'Then next time', 'Moet de afspraak anders? Soms was de keuze goed en was het gewoon pech.', 'Should the agreement change? Sometimes the choice was good and it was just bad luck.'),
    ],
    work: L('Een huisartsenpost verwachtte griep en zette een extra assistent in. Bijna niemand werd ziek. Of dat rooster goed was, zie je aan de verwachting van toen, niet aan de lege wachtkamer.', 'A doctors’ post expected flu and put an extra assistant on duty. Hardly anyone fell ill. To judge that schedule, look at the forecast of the time, not at the empty waiting room.'),
  },
};

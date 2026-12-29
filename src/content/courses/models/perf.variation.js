// Model cards of perf.variation: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// All but the XmR chart are our own way of drawing the lesson's own words; every number in a picture is ours.
const L = (nl, en) => ({ nl, en });
const P = (a, b, c, d) => [L(a, b), L(c, d)];

export default {
  'perf.variation.normal.words': {
    shape: 'hiss',
    own: true,
    name: L('Ruis en signaal', 'Noise and signal'),
    alt: L('Twee lijnen: boven alleen het gewone op en neer, onder hetzelfde op en neer dat na een tijdje blijvend hoger ligt.', 'Two lines: on top only the usual ups and downs, below the same ups and downs that later stay higher.'),
    draw: {
      from: 8,
      panels: [
        { label: L('Ruis', 'Noise'), values: [20, 22, 19, 21, 23, 20, 18, 22, 21, 19, 22, 20, 21, 19] },
        { label: L('Signaal', 'Signal'), values: [21, 19, 22, 20, 23, 18, 21, 20, 28, 30, 27, 29, 31, 28] },
      ],
    },
    parts: [
      P('Ruis', 'Noise', 'Het gewone op en neer van een cijfer. Het komt uit veel kleine dingen die er altijd zijn.', 'The ordinary ups and downs of a number. They come from many small things that are always there.'),
      P('Signaal', 'Signal', 'Een verandering die groter of anders is dan die ruis. Dan is er iets gebeurd.', 'A change bigger or different from that noise. Something has happened.'),
      P('Wat je doet', 'What you do', 'Ruis vraagt geen uitleg per week. Bij een signaal ga je in het werk kijken.', 'Noise needs no explanation each week. With a signal you go and look at the work.'),
    ],
    work: L('Een zwembad telt per dag zo’n 200 bezoekers, soms iets meer of minder. Sinds de nieuwe glijbaan komen er elke dag ruim 300.', 'A swimming pool counts about 200 visitors a day, sometimes a few more or less. Since the new slide, well over 300 come every day.'),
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
      P('Met grenzen', 'With limits', 'De middellijn is het gemiddelde. Twee grenzen laten zien hoe ver de gewone ruis gaat.', 'On a chart with limits the middle line is the average. The limits show how far noise reaches.'),
      P('Verloopgrafiek', 'Run chart', 'Geen grenzen, en de mediaan, de middelste waarde, als middellijn.', 'No limits, and the median, the middle value, as middle line.'),
      P('Reeksen', 'Runs', 'In de grafiek met grenzen tellen vaak acht weken aan één kant. In een verloopgrafiek vaak al zes.', 'With limits a run often counts from eight weeks, on a run chart from six.'),
    ],
    work: L('Een bibliotheek zet de wachttijd per week in beide grafieken. Een paar drukke weken trekken het gemiddelde omhoog, de mediaan bijna niet.', 'A library plots its weekly waiting time in both charts. A few busy weeks pull the average up, but hardly the median.'),
  },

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
      P('X', 'X', 'Elke waarde op volgorde. De grenzen zijn het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik.', 'Every value in order. The limits are the average plus and minus 2.66 times the average moving range.'),
      P('mR', 'mR', 'Het verschil tussen een waarde en de waarde ervoor, zonder op het teken te letten.', 'The difference between a value and the one before, ignoring the sign.'),
      P('Signaal', 'Signal', 'Een punt buiten de grenzen, een lange reeks, of een sprong boven de bovengrens van het bereik.', 'A point outside the limits, a long run, or a jump above the upper range limit.'),
      P('Niet de klant', 'Not the customer', 'De grenzen zeggen wat het proces uit zichzelf doet, niet wat de klant wil.', 'The limits say what the process does by itself, not what the customer wants.'),
    ],
    work: L('Een apotheek telt per week rond de 43 recepten voor een nieuw middel. In één week springt het van 38 naar 55. Eerst de telling controleren.', 'A pharmacy counts about 43 prescriptions a week for a new medicine. In one week it jumps from 38 to 55. First check the count.'),
    by: L('Walter Shewhart bedacht de kaart; de waarden zijn van ons.', 'Walter Shewhart devised the chart; the values are ours.'),
    source: 'https://en.wikipedia.org/wiki/Shewhart_individuals_control_chart',
  },

  'perf.variation.signals.redweek': {
    shape: 'redroute',
    own: true,
    name: L('De regel voor rood', 'The rule for red'),
    alt: L('Drie vragen onder elkaar: ernstig geval, actiegrens over, signaal. Bij ja staat ernaast wat je doet, bij drie keer nee noteer je.', 'Three questions down: serious case, action line crossed, signal. Beside each yes what you do; after three times no you note it.'),
    draw: {
      start: L('Een rood cijfer', 'A red number'),
      asks: [L('Ernstig geval', 'Serious case'), L('Actiegrens', 'Action line'), L('Signaal', 'Signal')],
      does: [L('Altijd uitzoeken', 'Always look into it'), L('Doen wat is afgesproken', 'Do what was agreed'), L('Telling controleren, dan de oorzaak', 'Check the count, then the cause')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
      end: L('Noteren: geen actie', 'Note it: no action'),
    },
    parts: [
      P('Ernstig geval', 'Serious case', 'Altijd uitzoeken, rood of niet. Kan er nu iemand gewond raken, ga dan direct naar de vloer.', 'Always look into it, red or not. If someone could get hurt now, go straight to the floor.'),
      P('Actiegrens', 'Action line', 'Is hij overschreden: doen wat is afgesproken.', 'If it is crossed: do what was agreed.'),
      P('Signaal', 'Signal', 'Ja: telling controleren, dan de oorzaak zoeken. Nee: noteren: geen actie.', 'Yes: check the count, then the cause. No: note it: no action.'),
      P('Tijdens de dienst', 'During the shift', 'Schrijf bij een gemist uur of een gemiste dag meteen de reden op.', 'For a missed hour or day, write the reason down right away.'),
      P('Niet goed genoeg', 'Not good enough', 'Een te laag niveau, met of zonder signaal, hoort in een verbeterproject.', 'A level that is too low, with or without a signal, goes to an improvement project.'),
    ],
    work: L('In een schoolkantine is de verspilling deze week rood. Niets ernstigs, geen grens over, geen signaal: je noteert het en verandert niets.', 'In a school canteen the food waste is red this week. Nothing serious, no line crossed, no signal: you note it and change nothing.'),
  },

  'perf.variation.signals.redraw': {
    shape: 'newlimits',
    own: true,
    name: L('Nieuwe grenzen', 'New limits'),
    alt: L('Een lijn die na een nieuwe werkwijze hoger ligt, met oude grenzen over de weken ervoor en nieuwe over de weken erna.', 'A line that runs higher after a new way of working, with old limits over the weeks before and new ones after.'),
    draw: {
      before: [72, 75, 73, 76, 74, 72, 75, 73, 77, 74, 73, 75],
      after: [84, 86, 83, 85, 87, 84, 85, 86],
      change: L('nieuwe werkwijze', 'new way of working'),
      old: L('oude grenzen', 'old limits'),
      fresh: L('nieuwe grenzen', 'new limits'),
    },
    parts: [
      P('Alleen na een echte verandering', 'Only after a real change', 'Laat opnieuw rekenen na een verklaarbare verandering die blijft, zoals een nieuwe werkwijze.', 'Recalculate after an explainable change that lasts, such as a new way of working.'),
      P('Vanaf de verandering', 'From the change on', 'De oude grenzen horen bij de weken ervoor, de nieuwe grenzen bij de weken sinds de verandering.', 'The old limits belong to the weeks before, the new limits to the weeks since the change.'),
      P('Niet om rood weg te werken', 'Not to remove red', 'Grenzen die steeds meeschuiven, maken elke verandering onzichtbaar.', 'Limits that keep moving make every change invisible.'),
    ],
    work: L('Een tandarts laat patiënten voortaan online boeken, en het aantal afspraken per week blijft hoger. Na genoeg weken laat hij nieuwe grenzen uitrekenen.', 'A dentist lets patients book online, and the number of appointments per week stays higher. After enough weeks he has new limits calculated.'),
  },

  'perf.variation.culture.why': {
    shape: 'loop',
    own: true,
    name: L('Waarom “waarom rood?” blijft', 'Why “why red?” stays'),
    alt: L('Vier stappen in een ring: rood, de vraag waarom, een uitleg, het gevoel van sturen, en weer rood.', 'Four steps in a ring: red, the question why, an explanation, the feeling of steering, and red again.'),
    draw: { steps: [L('Rood', 'Red'), L('Waarom rood?', 'Why red?'), L('Uitleg', 'Explanation'), L('Voelt als sturen', 'Feels like steering')] },
    parts: [
      P('De vraag', 'The question', 'Wie vraagt, lijkt erbovenop te zitten. Wie antwoordt, lijkt het te begrijpen.', 'The one who asks seems on top of things. The one who answers seems to understand.'),
      P('De uitleg', 'The explanation', 'Er komt altijd wel een verklaring, ook als de week gewoon ruis was.', 'An explanation always turns up, even when the week was plain noise.'),
      P('De ring', 'The ring', 'De gewoonte blijft bestaan, ook al verandert er niets in het werk.', 'The habit lasts, although nothing changes in the work.'),
    ],
    work: L('Een bioscoop had weinig bezoekers op dinsdag. De chef vraagt waarom, iemand noemt het weer, en de week erna heeft dinsdag weer een andere verklaring.', 'A cinema had few visitors on Tuesday. The manager asks why, someone blames the weather, and next week Tuesday gets another explanation.'),
  },

  'perf.variation.fair.same': {
    shape: 'blocks',
    own: true,
    name: L('Drie vragen voor je vergelijkt', 'Three questions before you compare'),
    alt: L('Vergelijken splitst in drie vragen: dezelfde telling, dezelfde periode, hetzelfde soort werk.', 'Comparing splits into three questions: the same counting, the same period, the same kind of work.'),
    draw: {
      note: L('drie vragen', 'three questions'), top: L('Vergelijken', 'Comparing'),
      points: [L('Telling', 'Counting'), L('Periode', 'Period'), L('Werk', 'Work')],
      under: [L('op dezelfde manier', 'in the same way'), L('dezelfde periode', 'the same period'), L('hetzelfde soort werk', 'the same kind of work')],
    },
    parts: [
      P('Telling', 'Counting', 'Tellen ze op dezelfde manier, met dezelfde definitie?', 'Do they count in the same way, with the same definition?'),
      P('Periode', 'Period', 'Gaat het om dezelfde tijd? Een vakantieweek naast een gewone week zegt weinig.', 'Is it the same time? A holiday week next to a normal week says little.'),
      P('Werk', 'Work', 'Doen ze hetzelfde soort werk? Een team met veel spoed scoort anders.', 'Do they do the same kind of work? A team with many urgent jobs scores differently.'),
      P('Eén keer nee', 'One no', 'Dan meet het verschil iets anders dan hoe goed een team werkt.', 'Then the gap measures something other than how well a team works.'),
    ],
    work: L('Twee zwembaden vergelijken hun bezoekers: het ene over de zomer, het andere over de winter. Dat is niet dezelfde periode.', 'Two swimming pools compare their visitors: one over summer, the other over winter. That is not the same period.'),
  },

  'perf.variation.regress.action': {
    shape: 'baselines',
    own: true,
    name: L('Waarmee vergelijk je?', 'What do you compare with?'),
    alt: L('Maanden rond een gewoon niveau, dan de slechtste maand, dan een maand die terug is bij gewoon. Twee metingen geven verschillende winst.', 'Months around a usual level, then the worst month, then one back to usual. Two ways of measuring give different gains.'),
    draw: {
      months: [72, 75, 70, 74, 73, 76, 71, 73, 60, 74],
      usual: L('gewone niveau', 'usual level'),
      worst: L('slechtste maand', 'worst month'),
      after: L('na de actie', 'after the action'),
      fromWorst: L('Tegen de slechtste maand', 'Against the worst month'),
      fromUsual: L('Tegen het gewone niveau', 'Against the usual level'),
    },
    parts: [
      P('Slechtste maand', 'Worst month', 'Tegen de slechtste maand lijkt bijna alles een verbetering. Dat bewijst niets.', 'Against the worst month almost anything looks like an improvement. That proves nothing.'),
      P('Gewone niveau', 'Usual level', 'Waar het cijfer eerder rond bewoog. Tegen het gewone niveau vergelijk je eerlijk.', 'Where the number moved before. Against the usual level you compare fairly.'),
      P('Na de actie', 'After the action', 'Ligt die maand rond het gewone niveau, dan is er nog niets bewezen.', 'If that month sits near the usual level, nothing has been shown yet.'),
    ],
    work: L('Een sportschool had in januari haar stilste maand en begon een welkomstactie. Februari was weer gewoon. Tegen januari lijkt de actie geweldig.', 'A gym had its quietest month in January and started a welcome offer. February was ordinary again. Against January the offer looks great.'),
  },

  'perf.variation.regress.checks': {
    shape: 'blocks',
    own: true,
    name: L('Drie controles na een actie', 'Three checks after an action'),
    alt: L('Een actie splitst in drie controles: vergelijken met het gewone niveau, een team zonder actie en wachten.', 'An action splits into three checks: compare with the usual level, a team without the action, and waiting.'),
    draw: {
      note: L('drie controles', 'three checks'), top: L('Actie', 'Action'),
      points: [L('Niveau', 'Level'), L('Team', 'Team'), L('Wachten', 'Wait')],
      under: [L('gewone niveau', 'usual level'), L('waar niets gedaan is', 'nothing was done'), L('hoger blijft', 'stays higher')],
    },
    parts: [
      P('Niveau', 'Level', 'Vergelijk met het gewone niveau over meer weken of maanden, niet met de slechtste.', 'Compare with the usual level over more weeks or months, not with the worst one.'),
      P('Team', 'Team', 'Kijk naar een team waar niets is gedaan, liefst ook na een slechte maand.', 'Look at a team where nothing was done, preferably after a bad month too.'),
      P('Wachten', 'Wait', 'Kijk of het hoger blijft. Eén goede maand zegt weinig.', 'See whether it stays higher. One good month says little.'),
    ],
    work: L('Een museum hing na een stille maand een nieuwe poster op en verkocht meer kaartjes. Een museum zonder poster zag dezelfde stijging.', 'After a quiet month a museum put up a new poster and sold more tickets. A museum without one saw the same rise.'),
  },

  'perf.variation.smallcounts.count': {
    shape: 'addup',
    own: true,
    name: L('Perioden samennemen', 'Pooling periods'),
    alt: L('Drie maanden met hun aantallen, eerst opgeteld en dan gedeeld. Het gemiddelde van de percentages geeft een heel ander getal.', 'Three months with their counts, added up and then divided. The average of the percentages gives a very different number.'),
    draw: {
      months: [L('Januari', 'January'), L('Februari', 'February'), L('Maart', 'March')],
      counts: [[1, 2], [1, 8], [2, 30]],
      no: L('niet', 'not'),
      add: L('eerst alles optellen, dan delen', 'first add everything, then divide'),
      wrong: L('het gemiddelde van de percentages', 'the average of the percentages'),
    },
    parts: [
      P('Aantal erbij', 'Show the count', 'Zet het aantal naast het percentage, zoals 3 van 5. Dan ziet de lezer wat het draagt.', 'Put the count next to the percentage, such as 3 of 5. Readers see what it carries.'),
      P('Samennemen', 'Pooling', 'Eerst alles optellen, dan delen: alle gevallen en alle te late gevallen.', 'First add everything, then divide: all cases and all late ones.'),
      P('Niet middelen', 'Do not average', 'Het gemiddelde van de percentages laat een maand met weinig gevallen te zwaar meetellen.', 'The average of the percentages lets a month with few cases weigh too heavily.'),
    ],
    work: L('Een fietsverhuur telt januari, februari en maart. Eén klacht bij twee ritten is de helft, maar over veertig ritten valt dat weg.', 'A bike rental counts January, February and March. One complaint in two rides is half, but over forty rides it fades.'),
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
      P('Ranglijst', 'Ranking', 'Geeft plek 1 tot 6, ook als het verschil toeval is.', 'Gives places 1 to 6, even when the gap is chance.'),
      P('Groepen', 'Groups', 'Alleen wie duidelijk afwijkt, staat apart. De meeste zijn gewoon.', 'Only the ones that clearly differ stand apart. Most are ordinary.'),
      P('Duidelijk', 'Clearly', 'Wat duidelijk is, bepaal je met grenzen voor het aantal orders.', 'Limits for the number of orders decide what clearly means.'),
      P('Te weinig', 'Too few', 'Heeft een vestiging te weinig orders, zeg dat dan in plaats van haar in te delen.', 'If a site has too few orders, say so instead of placing it.'),
    ],
    work: L('Bij zes filialen van een bibliotheek ligt één duidelijk boven zijn grens en één eronder. De andere vier zijn gewoon, welke plek ze ook hebben.', 'Of six library branches one lies clearly above its limit and one below. The other four are ordinary, whatever their place.'),
  },

  'perf.variation.react.three': {
    shape: 'blocks',
    own: true,
    name: L('Drie reacties op een cijfer', 'Three reactions to a number'),
    alt: L('Een cijfer op tafel splitst in drie: ingrijpen, uitzoeken en bewust laten, elk met wanneer het past.', 'A number on the table splits into three: act, look further and leave it, each with when it fits.'),
    draw: {
      note: L('drie dingen', 'three things'), top: L('Een cijfer', 'A number'),
      points: [L('Ingrijpen', 'Act'), L('Uitzoeken', 'Look further'), L('Laten', 'Leave it')],
      under: [L('je weet wat er mis is', 'you know what is wrong'), L('je weet niet wat', 'you do not know what'), L('niets bijzonders', 'nothing unusual')],
    },
    parts: [
      P('Ingrijpen', 'Act', 'Je verandert nu iets in het werk. Dat past als je weet wat er mis is.', 'You change something in the work now. That fits when you know what is wrong.'),
      P('Uitzoeken', 'Look further', 'Je vraagt eerst wat er speelt, met een naam en een datum.', 'You first ask what is going on, with a name and a date.'),
      P('Bewust laten', 'Leave it on purpose', 'Je verandert niets, omdat er niets bijzonders is en het niveau goed genoeg is.', 'You change nothing, because nothing is unusual and the level is good enough.'),
      P('Ernstig geval', 'Serious case', 'Een veiligheidsincident zoek je altijd uit, rood of niet.', 'A safety incident is always looked into, red or not.'),
    ],
    work: L('Een kapsalon had drie boekingen minder dan vorige week, iets wat vaker voorkomt. De eigenaar verandert niets en zegt wanneer ze weer kijkt.', 'A hair salon had three bookings fewer than last week, as happens often. The owner changes nothing and says when she will look again.'),
  },

  'perf.variation.react.leave': {
    shape: 'noted',
    own: true,
    name: L('Laten, maar zeg het', 'Leave it, but say so'),
    alt: L('Vier regels onder “Zeg vier dingen”: wat je ziet, dat je niets verandert, wanneer je weer kijkt en wat reden tot uitzoeken is.', 'Four lines under “Say four things”: what you see, no change, when you look again and what would make you look.'),
    draw: {
      head: L('Zeg vier dingen', 'Say four things'),
      rows: [L('Wat je ziet', 'What you see'), L('Dat je niets verandert', 'That you are changing nothing'), L('Wanneer je weer kijkt', 'When you will look again'), L('Wat voor jou reden is', 'What would still make you look into it')],
    },
    parts: [
      P('Hardop', 'Aloud', 'Een uitgesproken keuze kan iemand tegenspreken of aanvullen.', 'A choice said aloud can be challenged or added to.'),
      P('Zonder woord', 'Saying nothing', 'Dan denkt de een dat het geregeld is, de ander dat het niemand kan schelen.', 'Then one person thinks it is arranged, another that nobody cares.'),
      P('Te lang niet goed', 'Poor for long', 'Is het al lang niet goed genoeg, laat het dan niet: dat hoort in een verbeterproject.', 'If it has been poor for long, do not leave it: it belongs in an improvement project.'),
    ],
    work: L('“Deze week 31 nieuwe leden, meestal 25 tot 40. We veranderen niets. Vrijdag kijk ik weer. Onder de 25 zoek ik het uit.”', '“31 new members this week, usually 25 to 40. We change nothing. I will look again on Friday. Below 25 I will look into it.”'),
  },

  'perf.variation.nextdata.wait': {
    shape: 'costscales',
    own: true,
    name: L('Wachten of nu kiezen', 'Wait or choose now'),
    alt: L('Een weegschaal: links de prijs van wachten, rechts de prijs van een verkeerde keuze, elk met wat erbij hoort.', 'A pair of scales: on the left the price of waiting, on the right the price of a wrong choice, each with what belongs to it.'),
    draw: {
      weigh: L('naast elkaar', 'side by side'),
      waitName: L('Wachten', 'Waiting'),
      wrongName: L('Fout kiezen', 'Choosing wrong'),
      wait: [L('te late orders', 'late orders'), L('aanbod dat vervalt', 'an offer that lapses'), L('het werk voor het cijfer', 'the work of making the number')],
      wrong: [L('wat het kost', 'what it costs'), L('terug te draaien', 'easy to undo')],
      note: L('Is de keuze klein en makkelijk terug te draaien, dan is nu beslissen vaak beter.', 'If the choice is small and easy to undo, deciding now is often better.'),
    },
    parts: [
      P('Wachten', 'Waiting', 'Is niet gratis: intussen loopt er iets door, en het cijfer kost werk.', 'Is not free: something goes on meanwhile, and the number takes work.'),
      P('Fout kiezen', 'Choosing wrong', 'Wat het kost als de keuze verkeerd uitvalt, en of je die terug kunt draaien.', 'What it costs if the choice turns out wrong, and whether it can be undone.'),
      P('Besluit', 'Decide', 'Zet ze naast elkaar. Kost wachten minder dan fout kiezen, vraag dan het cijfer.', 'Put them side by side. If waiting costs less than choosing wrong, ask for the number.'),
    ],
    work: L('Welke bekers koopt een kantine? Klein en terug te draaien: nu kiezen en na een maand kijken.', 'Which cups should a canteen buy? Small and easy to undo: choose now and look again after a month.'),
  },

  'perf.variation.nextdata.rule': {
    shape: 'noted',
    own: true,
    name: L('De als-danregel', 'The if-then rule'),
    alt: L('Vier regels onder “Als-danregel”: wat eruit komt, wie levert, ertussenin en te laat.', 'Four lines under “If-then rule”: what comes out, who delivers, in between and late.'),
    draw: {
      head: L('Als-danregel', 'If-then rule'),
      rows: [L('Komt er dit uit', 'If this comes out'), L('Wie het cijfer levert', 'Who delivers the number'), L('Als het er tussenin valt', 'If it falls in between'), L('Niet op tijd', 'Is late')],
    },
    parts: [
      P('Vooraf', 'Beforehand', 'Schrijf de regel op voor het cijfer er is, als niemand nog iets te verdedigen heeft.', 'Write the rule before the number arrives, while nobody has anything to defend yet.'),
      P('Als en dan', 'If and then', 'De uitkomst wijst de keuze aan.', 'The answer points to the choice.'),
      P('Noodplan', 'Fallback', 'Zeg wat je doet als het cijfer ertussenin valt of niet op tijd komt.', 'Say what you do if the number falls in between or does not arrive in time.'),
    ],
    work: L('“Gaat de wasmachine dit kwartaal drie keer of vaker stuk, dan een nieuwe.” Fleur telt en meldt het op 1 april.', '“If the washing machine breaks down three times or more this quarter, we buy a new one.” Fleur counts and reports on 1 April.'),
  },

  'perf.variation.threshold.who': {
    shape: 'noted',
    own: true,
    name: L('Een lijn met een afspraak', 'A line with an agreement'),
    alt: L('Vier regels onder “De actiegrens”: wie kijkt, wat hij eerst doet, voor wanneer en aan wie hij meldt.', 'Four lines under “The action line”: who looks, what they do first, by when and who they report to.'),
    draw: {
      head: L('De actiegrens', 'The action line'),
      rows: [L('Wie kijkt', 'Who looks'), L('Wat hij eerst doet', 'What they do first'), L('Voor wanneer', 'By when'), L('Aan wie hij het meldt', 'Who they report to')],
    },
    parts: [
      P('Naam en stap', 'Name and step', 'Zonder naam en eerste stap overlegt het team pas bij het alarm wie aan zet is.', 'Without a name and a first step the team only works out who acts when the alarm sounds.'),
      P('Vroege lijn', 'Early line', 'Houd de eerste stap klein, zoals de telling controleren, want veel alarmen zijn ruis.', 'Keep the first step small, such as checking the count, since many alarms are noise.'),
      P('Niet over de lijn', 'Not crossed', 'Je vraagt nog steeds of er een signaal is.', 'You still ask whether there is a signal.'),
    ],
    work: L('Lege schappen in een winkel: Noor kijkt, telt eerst na, voor dinsdag, en meldt het aan de filiaalleider.', 'Empty shelves in a shop: Noor looks, counts first, by Tuesday, and reports to the branch manager.'),
  },

  'perf.variation.pressure.lookback': {
    shape: 'steps',
    own: true,
    name: L('Eerlijk terugkijken', 'Looking back fairly'),
    alt: L('Drie stappen omlaag: eerst wat toen bekend was, dan pas de afloop, dan de afspraak voor de volgende keer.', 'Three steps down: first what was known then, only then the outcome, then the agreement for next time.'),
    draw: { steps: [
      { label: L('Toen', 'Then'), ask: L('Wat wist men toen, wat was er afgesproken en welke keuzes waren er?', 'What was known then, what had been agreed and which choices were there?') },
      { label: L('Afloop', 'Outcome'), ask: L('Pas daarna de afloop', 'Only then the outcome') },
      { label: L('Volgende keer', 'Next time'), ask: L('Moet de lijn of de afspraak anders voor de volgende keer?', 'Should the line or the agreement change for next time?') },
    ] },
    parts: [
      P('Toen', 'Then', 'Pak de notitie van toen. Uit het geheugen lijkt het of je het had kunnen zien.', 'Take the note from then. From memory it seems you could have seen it coming.'),
      P('Afloop', 'Outcome', 'Die komt pas daarna, zodat hij niet herschrijft wat redelijk was.', 'It comes only afterwards, so it cannot rewrite what was reasonable.'),
      P('Volgende keer', 'Next time', 'Pas de lijn of de afspraak aan als daar reden voor is.', 'Change the line or the agreement if there is reason to.'),
    ],
    work: L('Een huisartsenpost roosterde om een verwachte griepgolf een extra assistent in. De golf bleef uit. Eerst: wat wist men toen?', 'A doctors’ post rostered an extra assistant for an expected flu wave. It never came. First: what did they know then?'),
  },
};

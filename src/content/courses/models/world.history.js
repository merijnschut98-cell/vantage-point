// Model cards of world.history: the picture that belongs to an idea a lesson explains (src/ui/modelcard.js). Loaded with
// the lesson. All drawings are our own. Every name, year, figure and view on them comes from the micro lessons of
// world.history (the lesson sources and their dates stand in src/content/courses/world/README-*.md); no new source was
// opened for the cards (29 December 2026). No card counts or charts people who suffered, and none has a map or a flag.
const L = (nl, en) => ({ nl, en });

export default {
  // ---- accel
  'world.history.takeoff.bend': {
    shape: 'whbend',
    name: L('De knik in Groot-Brittannië', 'The bend in Britain'),
    own: true,
    alt: L('Lijn van het Britse inkomen per persoon die steeds steiler omhoog buigt: rond 1700, 1850 en 1900. De groei begint rond 1650.', 'Line of British income per person bending ever more steeply upward: around 1700, 1850 and 1900. Growth begins around 1650.'),
    draw: {
      y: L('inkomen per persoon', 'income per person'), start: 1650, grows: L('groei begint', 'growth begins'),
      points: [
        { year: 1700, value: 2400, text: L('2.400', '2,400') },
        { year: 1850, value: 4300, text: L('4.300', '4,300') },
        { year: 1900, value: 7600, text: L('7.600', '7,600') },
      ],
      note: L('dollars van 2011, geschat', '2011 dollars, estimated'),
    },
    parts: [
      [L('Rond 1650', 'Around 1650'), L('De groei begint al, eerst langzaam: de groei begint ruim vóór de fabrieken.', 'Growth begins, slowly at first: well before the factories.')],
      [L('1700 tot 1850', '1700 to 1850'), L('In 150 jaar komt er per persoon ongeveer 1.900 dollar bij.', 'In 150 years about 1,900 dollars is added per person.')],
      [L('1850 tot 1900', '1850 to 1900'), L('In 50 jaar ongeveer 3.300 dollar erbij: de lijn wordt veel steiler.', 'In 50 years about 3,300 dollars is added: the line gets much steeper.')],
      [L('Schatting', 'Estimate'), L('Inkomen per persoon, achteraf nagebouwd in dollars van 2011, geschat. Hoe ouder, hoe ruwer.', 'Income per person, rebuilt afterwards in 2011 dollars, estimated. The older, the rougher.')],
    ],
    work: L('Iemand trekt één rechte streep van 1700 naar 1900. Begin en eind kloppen dan, maar de streep verbergt dat het tempo later sterk opliep.', 'Someone draws one straight stroke from 1700 to 1900. Start and end are then right, but the stroke hides that the pace rose sharply later.'),
  },
  'world.history.factory.pay': {
    shape: 'quad',
    name: L('Wanneer loont een machine?', 'When does a machine pay?'),
    own: true,
    alt: L('Vier vakken van loon tegen energieprijs: bij hoog loon en goedkope energie loont de machine, bij laag loon en dure energie niet.', 'Four boxes of wage against energy price: with high wages and cheap energy the machine pays, with low wages and dear energy it does not.'),
    draw: {
      y: L('loon', 'wage'), x: L('energieprijs', 'energy price'), on: 0,
      cells: [L('de machine loont', 'the machine pays'), L('eerst narekenen', 'work it out first'), L('eerst narekenen', 'work it out first'), L('loont niet', 'does not pay')],
    },
    parts: [
      [L('De machine loont', 'The machine pays'), L('Hoog loon, lage energieprijs: veel uitgespaard, en het draaien kost weinig.', 'High wage, low energy price: much is saved and running it costs little.')],
      [L('Loont niet', 'Does not pay'), L('Laag loon en dure energie: mensen zijn dan goedkoper dan de machine.', 'Low wage and dear energy: people are then cheaper than the machine.')],
      [L('Eerst narekenen', 'Work it out first'), L('Is alleen het loon hoog of alleen de energie goedkoop, dan beslist de som.', 'If only the wage is high or only the energy cheap, the sum decides.')],
      [L('Eén van vier', 'One of four'), L('Dit is Allens antwoord: Engeland had hoge lonen en veel steenkool. Er zijn er nog drie.', 'This is Allen’s answer: England had high wages and much coal. There are three others.')],
    ],
    work: L('Een wasserette denkt aan een vouwrobot. Kost vouwen veel loon en stroom weinig, dan is de kans het grootst dat hij zijn prijs terugverdient.', 'A laundry is thinking of a folding robot. If folding costs a lot in wages and power little, it is most likely to earn back its price.'),
  },
  'world.history.factory.wait': {
    shape: 'whwait',
    name: L('Eerst meer maken, later meer loon', 'More output first, more pay later'),
    own: true,
    alt: L('Schets vanaf 1750: wat er per persoon gemaakt wordt stijgt meteen, het loon blijft vlak en gaat pas tussen 1830 en 1850 omhoog.', 'Sketch from 1750: output per person rises at once, the wage stays flat and only goes up between 1830 and 1850.'),
    draw: {
      from: 1750, low: 1830, high: 1850, to: 1880,
      output: L('meer maken per persoon', 'more made per person'), wage: L('loon van vaklieden', 'craftsmen’s pay'),
      rise: L('loon gaat omhoog', 'pay goes up'), gap: L('80 tot 100 jaar later', '80 to 100 years later'),
      sketch: L('schets, geen meetcijfers', 'a sketch, not measurements'),
    },
    parts: [
      [L('Meer maken per persoon', 'More made per person'), L('Gaat met de machines omhoog. De lijnen zijn een schets, geen meetcijfers.', 'Rises with the machines. The lines are a sketch, not measurements.')],
      [L('Loon van vaklieden', 'Craftsmen’s pay'), L('In Londen vlak vanaf ongeveer 1750, volgens het lesboek CORE.', 'Flat in London from about 1750, according to the textbook CORE.')],
      [L('Loon gaat omhoog', 'Pay goes up'), L('Pas tussen 1830 en 1850 duidelijk: 80 tot 100 jaar later, drie of vier generaties.', 'Clearly only between 1830 and 1850: 80 to 100 years later, three or four generations.')],
      [L('Daarna', 'After that'), L('Werkenden kregen stemrecht en vakbonden, en een groter stuk van de koek.', 'Workers got the vote and unions, and a larger share of the pie.')],
    ],
    work: L('Een bedrijf meldt dat de productie per medewerker sterk steeg. Of het loon meeging, lees je daar niet uit af: dat is een tweede cijfer.', 'A company reports that output per employee rose sharply. Whether pay kept up you cannot read from that: it is a second figure.'),
  },
  'world.history.whyeurope.colony': {
    shape: 'whfour',
    name: L('Vier antwoorden op één vraag', 'Four answers to one question'),
    own: true,
    alt: L('De vraag waarom Europa eerst, met vier antwoorden in even grote vakken: prijzen, ideeën, staat en cultuur, kolen en koloniën.', 'The question why Europe first, with four answers in boxes of equal size: prices, ideas, state and culture, coal and colonies.'),
    draw: {
      question: L('Waarom Europa eerst?', 'Why Europe first?'),
      answers: [
        { name: L('Prijzen', 'Prices'), says: L('arbeid duur, energie goedkoop', 'labour dear, energy cheap') },
        { name: L('Ideeën', 'Ideas'), says: L('kennis als gereedschap', 'knowledge as a tool') },
        { name: L('Staat en cultuur', 'State and culture'), says: L('wat remde of hielp', 'what held back or helped') },
        { name: L('Kolen en koloniën', 'Coal and colonies'), says: L('brandstof en eten', 'fuel and food') },
      ],
      note: L('historici combineren ze vaak', 'historians often combine them'),
    },
    parts: [
      [L('Prijzen', 'Prices'), L('Allen: arbeid duur, energie goedkoop, dus loonde het om machines te bouwen.', 'Allen: labour dear, energy cheap, so building machines paid.')],
      [L('Ideeën', 'Ideas'), L('Uit wetenschap en Verlichting: kennis als gereedschap voor ingenieurs en handwerkers.', 'From science and the Enlightenment: knowledge as a tool for engineers and craftsmen.')],
      [L('Staat en cultuur', 'State and culture'), L('Wat remde of hielp: een machtige Chinese staat, Britse gewoontes van werken en sparen.', 'What held back or helped: a powerful Chinese state, British habits of work and saving.')],
      [L('Kolen en koloniën', 'Coal and colonies'), L('Pomeranz: brandstof en eten, met suiker die tot slaaf gemaakte mensen moesten maken.', 'Pomeranz: fuel and food, with sugar that enslaved people were forced to make.')],
    ],
    work: L('Waarom Europa eerst? Lees de vier als vier collega’s met elk een eigen verklaring: historici combineren ze vaak.', 'Why Europe first? Read the four as four colleagues who each have an explanation: historians often combine them.'),
  },
  'world.history.whyeurope.catch': {
    shape: 'blocks',
    name: L('Drie betekenissen van “plek”', 'Three meanings of “place”'),
    own: true,
    alt: L('De zin over de oude plek, met drie betekenissen eronder: het totaal van het land, de rangorde en het bedrag per persoon.', 'The sentence about the old place, with three meanings below it: the country’s total, the ranking and the amount per person.'),
    draw: {
      note: L('terug naar zijn oude plek', 'returning to its old place'), top: L('Welke plek?', 'Which place?'),
      points: [L('totaal', 'total'), L('rangorde', 'ranking'), L('per persoon', 'per person')],
      under: [L('het hele land', 'the whole country'), L('wie boven wie', 'who is above whom'), L('gedeeld door inwoners', 'divided by residents')],
    },
    parts: [
      [L('Totaal', 'Total'), L('Alles wat het hele land maakt. Een land met veel mensen komt daar snel hoog.', 'All that the whole country makes. A country with many people ranks high quickly.')],
      [L('Rangorde', 'Ranking'), L('Wie boven wie staat in een lijst van landen.', 'Who is above whom in a list of countries.')],
      [L('Per persoon', 'Per person'), L('Het totaal gedeeld door inwoners. Rond 2022: China 19.200, Groot-Brittannië 38.400 dollar.', 'The total divided by residents. Around 2022: China 19,200, Britain 38,400 dollars.')],
      [L('Welke plek?', 'Which place?'), L('Vraag dat eerst: de zin kan in het ene opzicht kloppen en in het andere niet.', 'Ask that first: the sentence can be true in one respect and not in another.')],
    ],
    work: L('Een sportclub zegt dat ze weer de grootste van de streek is. In leden, op de ranglijst, of in prijzen per lid?', 'A sports club says it is the biggest in the area again. In members, in the league table, or in prizes per member?'),
  },
  'world.history.count.slide': {
    shape: 'whpoints',
    name: L('Punten en aannames', 'Points and assumptions'),
    own: true,
    alt: L('Lijn met vijf dichte punten, verbonden door gestippelde stukken: de punten zijn meetpunten, de stukken ertussen aannames.', 'Line with five solid points joined by dashed pieces: the points are data points, the pieces between are assumptions.'),
    draw: {
      point: L('meetpunt', 'data point'), between: L('aanname', 'assumption'),
      ask: L('drie vragen bij zo’n lijn', 'three questions for such a line'),
      questions: [L('van wie?', 'whose?'), L('welk gebied?', 'which area?'), L('hoeveel punten?', 'how many points?')],
    },
    parts: [
      [L('Meetpunt', 'Data point'), L('Een jaar waarvoor gegevens zijn, zoals lonen of belastingboeken.', 'A year for which there is data, such as wages or tax books.')],
      [L('Aanname', 'Assumption'), L('Het stuk tussen twee punten vult de maker vaak zelf in.', 'The maker often fills in the piece between two points.')],
      [L('Van wie?', 'Whose?'), L('Wiens reconstructie is het?', 'Whose reconstruction is it?')],
      [L('Welk gebied?', 'Which area?'), L('Soms is alleen een deel van een land geteld.', 'Sometimes only part of a country has been counted.')],
      [L('Hoeveel punten?', 'How many points?'), L('Hoe minder echte punten, hoe voorzichtiger met de vorm van de lijn.', 'The fewer real points, the more careful you are about the shape of the line.')],
    ],
    work: L('Een grafiek van huizenprijzen over driehonderd jaar: stel de drie vragen bij zo’n lijn voordat je een bocht erin uitlegt.', 'A chart of house prices over three hundred years: ask the three questions for such a line before explaining a bend in it.'),
  },
  'world.history.count.head': {
    shape: 'whcounts',
    name: L('Drie manieren om uitstoot te tellen', 'Three ways to count emissions'),
    own: true,
    alt: L('Drie tellingen onder elkaar: één jaar uit een reeks, alle jaren sinds 1750 samen, en één jaar gedeeld over de inwoners.', 'Three counts one below the other: one year out of a series, all years since 1750 together, and one year shared over the residents.'),
    draw: {
      ways: [
        { name: L('In één jaar', 'In one year'), does: L('wat er dat jaar de lucht in ging', 'what went into the air that year') },
        { name: L('Sinds 1750', 'Since 1750'), does: L('alle jaren bij elkaar', 'all the years together') },
        { name: L('Per persoon', 'Per person'), does: L('één jaar, gedeeld door inwoners', 'one year, divided by residents') },
      ],
    },
    parts: [
      [L('In één jaar', 'In one year'), L('Wat er dat jaar de lucht in ging, geteld in het land waar het uitgestoten wordt.', 'What went into the air that year, counted in the country where it is emitted.')],
      [L('Sinds 1750', 'Since 1750'), L('Alle jaren bij elkaar. Wie al lang stookt, staat hier hoger.', 'All the years together. Whoever has burned fuel for long ranks higher here.')],
      [L('Per persoon', 'Per person'), L('Meestal één jaar, gedeeld door inwoners, in ton CO2.', 'Usually one year, divided by residents, in tonnes of CO2.')],
      [L('Wie betaalt?', 'Who pays?'), L('Welke telling moet beslissen, is een politieke keuze. De cijfers beslissen dat niet.', 'Which count should decide is a political choice. The figures do not decide it.')],
    ],
    work: L('Drie huishoudens vergelijken hun waterverbruik: dit jaar, alle jaren samen, of per bewoner. Dezelfde meterstanden, mogelijk drie verschillende grootverbruikers.', 'Three households compare water use: this year, all years together, or per resident. The same meter readings, possibly three different biggest users.'),
  },
  'world.history.count.added': {
    shape: 'whshare',
    name: L('Aandeel of hoeveelheid?', 'Share or amount?'),
    own: true,
    alt: L('Twee stapels, eerst en later, met verzonnen maten: het oude deel is later niet kleiner, maar door het nieuwe erbovenop is zijn aandeel wel kleiner.', 'Two stacks, then and later, with invented sizes: the old part is no smaller later, but with the new on top its share is smaller.'),
    draw: {
      old: [100, 110], new: [0, 90], oldName: L('oud', 'old'), newName: L('nieuw', 'new'), when: [L('eerst', 'first'), L('later', 'later')],
      share: L('aandeel oud: kleiner', 'share of old: smaller'), amount: L('hoeveelheid oud: niet kleiner', 'amount of old: not smaller'),
    },
    parts: [
      [L('Aandeel', 'Share'), L('Welk deel van alles iets is. Aandeel oud: kleiner, puur doordat er iets bij komt.', 'What part of the whole something is. Share of old: smaller, purely because something is added.')],
      [L('Hoeveelheid', 'Amount'), L('Wat er echt gebruikt wordt. Hoeveelheid oud: niet kleiner, later evenveel als eerst.', 'What is really used. Amount of old: not smaller, as much later as at first.')],
      [L('Bovenop', 'On top'), L('Tot nu toe kwam nieuwe energie vooral bovenop de oude. De blokken zijn verzonnen.', 'So far new energy mostly came on top of the old. The blocks are invented.')],
    ],
    work: L('In een kantine gaat havermelk van niets naar bijna de helft. Toch kan er evenveel koemelk doorheen gaan: vraag naar liters, niet alleen naar procenten.', 'In a canteen oat milk goes from nothing to nearly half. Yet as much cow’s milk may be used: ask for litres, not only percentages.'),
  },
  'world.history.count.pace': {
    shape: 'whviews',
    name: L('Drie lezingen over het tempo', 'Three readings on the pace'),
    own: true,
    alt: L('Drie even grote vakken onder de vraag hoe snel het kan: Fressoz, Tooze en Smil, elk met zijn eigen nadruk.', 'Three boxes of equal size under the question how fast it can go: Fressoz, Tooze and Smil, each with his own emphasis.'),
    draw: {
      head: L('Hoe snel kan het?', 'How fast can it go?'),
      views: [
        { name: L('Fressoz', 'Fressoz'), says: L('oude bronnen verdwenen niet', 'old sources did not disappear') },
        { name: L('Tooze', 'Tooze'), says: L('de grootste verandering nu: Azië', 'the biggest change now: Asia') },
        { name: L('Smil', 'Smil'), says: L('geleidelijk en lang', 'gradual and long') },
      ],
    },
    parts: [
      [L('Fressoz', 'Fressoz'), L('Franse historicus: oude bronnen verdwenen niet. “Transitie” vindt hij daarom misleidend.', 'French historian: old sources did not disappear. So he finds “transition” misleading.')],
      [L('Tooze', 'Tooze'), L('Historicus: prijst dat boek, maar het stopt te vroeg. De grootste verandering nu: Azië.', 'Historian: praises that book, but it stops too early. The biggest change now: Asia.')],
      [L('Smil', 'Smil'), L('Energiewetenschapper, 2020: de overgang gaat geleidelijk en lang, door de enorme omvang.', 'Energy scientist, 2020: the transition will be gradual and long, because of its huge size.')],
    ],
    work: L('Hoe snel kan het? Drie lezers leggen de nadruk elders: op wat bleef, op waar het nu verandert, en op de omvang.', 'How fast can it go? Three readers put the emphasis elsewhere: on what stayed, on where change is now, and on the scale.'),
  },
  // ---- empire
  'world.history.colony.empire': {
    shape: 'whroutes',
    name: L('Wie beslist er?', 'Who decides?'),
    own: true,
    alt: L('Twee kolommen: bij de handelspost beslist de vorst van het land, bij de kolonie een land of bedrijf van ver weg.', 'Two columns: at a trading post the ruler of the land decides, in a colony a country or company from far away.'),
    draw: {
      verb: L('beslist', 'decides'),
      ways: [
        { name: L('Handelspost', 'Trading post'), who: L('de vorst van het land', 'the ruler of the land'), what: L('je mag er kopen en verkopen', 'you may buy and sell there') },
        { name: L('Kolonie', 'Colony'), who: L('een ander land of bedrijf', 'another country or company'), what: L('de mensen beslissen niet zelf', 'the people do not decide themselves') },
      ],
      note: L('rijk: een staat met zijn gebieden', 'empire: a state with its territories'),
    },
    parts: [
      [L('Handelspost', 'Trading post'), L('Je mag er kopen en verkopen, maar de vorst van het land beslist.', 'You may buy and sell there, but the ruler of the land decides.')],
      [L('Kolonie', 'Colony'), L('Van ver weg bestuurd door een ander land of bedrijf; de mensen beslissen niet zelf.', 'Run from far away by another country or company; the people do not decide themselves.')],
      [L('Rijk', 'Empire'), L('Rijk: een staat met zijn gebieden, dus alles wat hij beheerst.', 'Empire: a state with its territories, so everything it controls.')],
    ],
    work: L('Lees je dat een bedrijf “in India zat”, vraag dan of het daar mocht handelen of er zelf besliste.', 'If you read that a company “was in India”, ask whether it was allowed to trade there or decided things itself.'),
  },
  'world.history.ending.wave': {
    shape: 'whline',
    name: L('Een golf van nieuwe staten', 'A wave of new states'),
    own: true,
    alt: L('Tijdlijn: 1945 Indonesië roept de onafhankelijkheid uit, 1947 India en Pakistan, 1949 de overdracht, 1960 zeventien nieuwe VN-leden.', 'Timeline: 1945 Indonesia declares independence, 1947 India and Pakistan, 1949 the transfer, 1960 seventeen new UN members.'),
    draw: {
      items: [
        { when: L('1945', '1945'), label: L('Indonesië roept zich uit', 'Indonesia declares itself') },
        { when: L('1947', '1947'), label: L('India en Pakistan', 'India and Pakistan') },
        { when: L('1949', '1949'), label: L('Nederland draagt over', 'the Netherlands hands over') },
        { when: L('1960', '1960'), label: L('17 landen bij de VN', '17 countries join the UN'), on: true },
      ],
      note: L('de staat is jong, de volken niet', 'the state is young, the peoples are not'),
    },
    parts: [
      [L('1945 en 1949', '1945 and 1949'), L('Indonesië roept zich uit; Nederland draagt over, maar pas vier jaar later.', 'Indonesia declares itself; the Netherlands hands over, but only four years later.')],
      [L('1947', '1947'), L('India en Pakistan worden onafhankelijk van Groot-Brittannië.', 'India and Pakistan become independent of Britain.')],
      [L('1960', '1960'), L('In één jaar 17 landen bij de VN, de meeste uit Afrika.', 'In one year 17 countries join the UN, most of them from Africa.')],
      [L('Jong en oud', 'Young and old'), L('De staat is jong, de volken niet: talen en steden zijn vaak veel ouder.', 'The state is young, the peoples are not: languages and cities are often much older.')],
    ],
    work: L('Zet bij een bericht over een oud-kolonie het jaartal van de staat naast de leeftijd van haar steden.', 'With a report about a former colony, set the year of the state beside the age of its cities.'),
  },
  'world.history.reckoning.date': {
    shape: 'whline',
    name: L('Twee datums voor één begin', 'Two dates for one beginning'),
    own: true,
    alt: L('Tijdlijn: 17 augustus 1945 en 27 december 1949 als twee begindatums, en juni 2023 als Nederland de eerste erkent.', 'Timeline: 17 August 1945 and 27 December 1949 as two starting dates, and June 2023 when the Netherlands recognises the first.'),
    draw: {
      items: [
        { when: L('17 augustus 1945', '17 August 1945'), label: L('Indonesië viert dit begin', 'Indonesia celebrates this start'), on: true },
        { when: L('27 december 1949', '27 December 1949'), label: L('dag van de overdracht', 'day of the transfer') },
        { when: L('juni 2023', 'June 2023'), label: L('Nederland erkent 17 augustus', 'the Netherlands recognises 17 August') },
      ],
      note: L('juridisch veranderde er niets', 'legally nothing changed'),
    },
    parts: [
      [L('17 augustus 1945', '17 August 1945'), L('Indonesië viert dit begin van zijn onafhankelijkheid.', 'Indonesia celebrates this start of its independence.')],
      [L('27 december 1949', '27 December 1949'), L('De dag van de overdracht; Nederland hield lang deze datum aan.', 'The day of the transfer; the Netherlands long held to this date.')],
      [L('Juni 2023', 'June 2023'), L('Nederland erkent 17 augustus volledig. Juridisch veranderde er niets, zei de woordvoerder.', 'The Netherlands recognises 17 August fully. Legally nothing changed, said the spokesman.')],
      [L('Twee reacties', 'Two reactions'), L('Triyana: blij, maar zonder juridische gevolgen niet echt anders. De RMS: een aanval op ons bestaansrecht.', 'Triyana: glad, but without legal effect not really different. The RMS: an attack on our right to exist.')],
    ],
    work: L('Bij één begin kunnen twee datums horen. Vraag: wie viert welke dag, en wat hangt er juridisch aan vast?', 'One beginning can have two dates. Ask: who celebrates which day, and what hangs on it legally?'),
  },
  'world.history.legacy.sentence': {
    shape: 'whviews',
    name: L('Drie proeven voor een verklaring', 'Three tests for an explanation'),
    own: true,
    alt: L('Een verklaring in één zin met drie vragen eronder: geldt het ook ergens anders, wat verklaart het ook, wie schreef het op.', 'A one-sentence explanation with three questions below it: does it hold elsewhere, what else explains it, who wrote it down.'),
    draw: {
      head: L('Dat land is arm door de kolonisatie', 'That country is poor because of colonisation'),
      views: [
        { name: L('Geldt het ook ergens anders?', 'Does it hold elsewhere?'), says: L('zoek een tweede geval', 'look for a second case') },
        { name: L('Wat zou het ook kunnen verklaren?', 'What else could explain it?'), says: L('iets anders, of andersom', 'something else, or the other way') },
        { name: L('Wie schreef het op?', 'Who wrote it down?'), says: L('wie kwam niet aan het woord', 'who was not heard') },
      ],
    },
    parts: [
      [L('Ergens anders', 'Elsewhere'), L('Geldt het ook ergens anders? Zoek een tweede geval met dezelfde oorzaak.', 'Does it hold elsewhere? Look for a second case with the same cause.')],
      [L('Andere verklaring', 'Other explanation'), L('Wat zou het ook kunnen verklaren? Iets anders, of andersom: het gevolg is de oorzaak.', 'What else could explain it? Something else, or the other way: the effect is the cause.')],
      [L('Bron', 'Source'), L('Wie schreef het op? Vraag ook wie kwam niet aan het woord.', 'Who wrote it down? Also ask who was not heard.')],
    ],
    work: L('Een reclame zegt: “Gebruikers van onze app slapen beter.” Slapen niet-gebruikers ook goed? Kopen vooral goede slapers de app? Wie mat het?', 'An advert says: “Users of our app sleep better.” Do non-users sleep well too? Do mainly good sleepers buy it? Who measured it?'),
  },
  'world.history.legacy.doubt': {
    shape: 'whviews',
    name: L('Een bevinding met tegenspraak', 'A finding with objections'),
    own: true,
    alt: L('Drie even grote vakken over goede regels en welvaart: de Nobeljury, econoom David Albouy en het antwoord van de onderzoekers.', 'Three boxes of equal size on good rules and prosperity: the Nobel jury, economist David Albouy and the researchers’ reply.'),
    draw: {
      head: L('Goede regels en welvaart', 'Good rules and prosperity'),
      views: [
        { name: L('Nobeljury', 'Nobel jury'), says: L('samengaan is nog geen oorzaak', 'going together is not yet cause') },
        { name: L('David Albouy', 'David Albouy'), says: L('de cijfers zijn te zwak', 'the figures are too weak') },
        { name: L('De onderzoekers', 'The researchers'), says: L('de uitkomst blijft staan', 'the result still stands') },
      ],
    },
    parts: [
      [L('Nobeljury', 'Nobel jury'), L('Samengaan is nog geen oorzaak: daarom zochten de onderzoekers extra bewijs.', 'Going together is not yet cause: that is why the researchers looked for extra evidence.')],
      [L('David Albouy', 'David Albouy'), L('Econoom: de cijfers zijn te zwak; 36 van de 64 landen kregen het cijfer van een ander.', 'Economist: the figures are too weak; 36 of the 64 countries got another country’s figure.')],
      [L('De onderzoekers', 'The researchers'), L('Zij zeggen: de uitkomst blijft staan, en wie bijna 60 procent weglaat, kiest willekeurig.', 'They say: the result still stands, and dropping almost 60 percent is arbitrary.')],
      [L('Zo gaat dat', 'That is how it goes'), L('Een prijs is geen eindpunt, en een kritiek ook niet.', 'A prize is not the end of it, and nor is a criticism.')],
    ],
    work: L('Lees je “onderzoek toont aan”, kijk dan of er een antwoord op de kritiek is, en lees dat ook.', 'When you read “research shows”, check whether there is a reply to the criticism, and read that too.'),
  },
};

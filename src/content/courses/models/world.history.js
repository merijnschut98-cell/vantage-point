// Model cards of world.history: the picture that belongs to an idea a lesson explains (src/ui/modelcard.js). Loaded with
// the lesson. All drawings are our own. Every name, year, figure and view on them comes from the micro lessons of
// world.history (the lesson sources and their dates stand in src/content/courses/world/README-*.md); the
// review of 29 December 2026 opened sources of its own: drafts/world.history/README.md. No card counts or charts people
// who suffered, and none has a map or a flag. The Holocaust, slavery and Srebrenica have no card, on purpose.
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
      [L('Rond 1650', 'Around 1650'), L('De groei begint, ruim vóór de fabrieken. Alleen de drie punten zijn geschat; de lijn ertussen is getekend.', 'Growth begins, well before the factories. Only the three points are estimates; the line between is drawn in.')],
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
    work: L('Een aspergeteler denkt aan een steekmachine. Kost steken met de hand veel en stroom weinig, dan heeft de machine de beste kans zich terug te verdienen.', 'An asparagus grower is thinking of a harvesting machine. If cutting by hand costs a lot and power little, the machine has the best chance of paying for itself.'),
  },
  'world.history.factory.wait': {
    shape: 'whwait',
    name: L('Wat er gemaakt werd en wat het loon deed', 'What was made and what pay did'),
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
    alt: L('De vraag waarom Europa, en niet China of India, met vier antwoorden in even grote vakken: prijzen, ideeën, staat en cultuur, kolen en koloniën.', 'The question why Europe, and not China or India, with four answers in boxes of equal size: prices, ideas, state and culture, coal and colonies.'),
    draw: {
      question: L('Waarom begon het in Europa?', 'Why did it start in Europe?'),
      takes: [
        { name: L('Prijzen', 'Prices'), says: L('arbeid duur, energie goedkoop', 'labour dear, energy cheap') },
        { name: L('Ideeën', 'Ideas'), says: L('kennis als gereedschap', 'knowledge as a tool') },
        { name: L('Staat en cultuur', 'State and culture'), says: L('wat remde of hielp', 'what held back or helped') },
        { name: L('Kolen en koloniën', 'Coal and colonies'), says: L('steenkool, en suiker uit slavernij', 'coal, and sugar from slavery') },
      ],
      note: L('historici combineren ze vaak', 'historians often combine them'),
    },
    parts: [
      [L('Prijzen', 'Prices'), L('Allen: arbeid duur, energie goedkoop, dus loonde het om machines te bouwen.', 'Allen: labour dear, energy cheap, so building machines paid.')],
      [L('Ideeën', 'Ideas'), L('Uit wetenschap en Verlichting: kennis als gereedschap voor ingenieurs en handwerkers.', 'From science and the Enlightenment: knowledge as a tool for engineers and craftsmen.')],
      [L('Staat en cultuur', 'State and culture'), L('Wat remde of hielp: een machtige Chinese staat, Britse gewoontes van werken en sparen.', 'What held back or helped: a powerful Chinese state, British habits of work and saving.')],
      [L('Kolen en koloniën', 'Coal and colonies'), L('Pomeranz: veel eigen steenkool, en suiker uit slavernij. Tot slaaf gemaakte mensen uit Afrika moesten die maken.', 'Pomeranz: its own coal, and sugar from slavery. Enslaved people from Africa were forced to make it.')],
    ],
    work: L('Waarom begon het in Europa? Hoor je één van de vier als hét antwoord, vraag dan wat het niet uitlegt.', 'Why did it start in Europe? If you hear one of the four given as the whole answer, ask what it does not explain.'),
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
      ask: L('verzonnen lijn', 'invented line'),
      questions: [L('van wie?', 'whose?'), L('welk gebied?', 'which area?'), L('hoeveel punten?', 'how many points?')],
    },
    parts: [
      [L('Meetpunt', 'Data point'), L('Een jaar waarvoor gegevens zijn, zoals lonen.', 'A year for which there is data, such as wages.')],
      [L('Aanname', 'Assumption'), L('Het stuk tussen twee punten vult de maker vaak zelf in.', 'The maker often fills in the piece between two points.')],
      [L('Van wie?', 'Whose?'), L('Wiens reconstructie is het?', 'Whose reconstruction is it?')],
      [L('Welk gebied?', 'Which area?'), L('Soms is alleen een deel van een land geteld.', 'Sometimes only part of a country has been counted.')],
      [L('Hoeveel punten?', 'How many points?'), L('Hoe minder echte punten, hoe voorzichtiger met de vorm van de lijn.', 'The fewer real points, the more careful you are about the shape of the line.')],
    ],
    work: L('Een grafiek van huizenprijzen over driehonderd jaar: stel de drie vragen voordat je een bocht uitlegt. (Voorop staat een verzonnen lijn.)', 'A chart of house prices over three hundred years: ask the three questions before explaining a bend. (The front shows an invented line.)'),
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
    alt: L('Twee stapels, eerst en later, met verzonnen maten: het oude deel blijft even groot, maar door het nieuwe erbovenop is zijn aandeel later kleiner.', 'Two stacks, then and later, with invented sizes: the old part stays the same size, but with the new on top its share is smaller later.'),
    draw: {
      old: [100, 100], new: [0, 90], oldName: L('oud', 'old'), newName: L('nieuw', 'new'), note: L('maten verzonnen', 'sizes invented'), when: [L('eerst', 'first'), L('later', 'later')],
      share: L('aandeel oud: kleiner', 'share of old: smaller'), amount: L('hoeveelheid oud: gelijk', 'amount of old: the same'),
    },
    parts: [
      [L('Aandeel', 'Share'), L('Welk deel van alles iets is. Aandeel oud: kleiner, puur doordat er iets bij komt.', 'What part of the whole something is. Share of old: smaller, purely because something is added.')],
      [L('Hoeveelheid', 'Amount'), L('Wat er echt gebruikt wordt. Hoeveelheid oud: gelijk, later evenveel als eerst.', 'What is really used. Amount of old: the same, as much later as at first.')],
      [L('Bovenop', 'On top'), L('Tot nu toe kwam nieuwe energie vooral bovenop de oude. Maten verzonnen.', 'So far new energy mostly came on top of the old. Sizes invented.')],
    ],
    work: L('In een kantine gaat havermelk van niets naar bijna de helft. Toch kan er evenveel koemelk doorheen gaan: vraag naar liters, niet alleen naar procenten.', 'In a canteen oat milk goes from nothing to nearly half. Yet as much cow’s milk may be used: ask for litres, not only percentages.'),
  },
  'world.history.count.pace': {
    shape: 'whline',
    name: L('Drie lezingen over het tempo', 'Three readings on the pace'),
    own: true,
    alt: L('Lijn van verleden naar toekomst: Fressoz kijkt naar wat er tot nu toe gebeurde, Tooze naar nu in Azië, Smil naar wat nog komt.', 'Line from past to future: Fressoz looks at what happened so far, Tooze at Asia now, Smil at what is still to come.'),
    draw: {
      items: [
        { when: L('Tot nu toe: Fressoz', 'So far: Fressoz'), label: L('oude bronnen bleven in gebruik', 'old sources stayed in use') },
        { when: L('Nu: Tooze', 'Now: Tooze'), label: L('de grootste verandering is in Azië', 'the biggest change is in Asia') },
        { when: L('Wat nog komt: Smil', 'Still to come: Smil'), label: L('het gaat geleidelijk en lang', 'it will be gradual and long') },
      ],
    },
    parts: [
      [L('Tot nu toe: Fressoz', 'So far: Fressoz'), L('Franse historicus: oude bronnen bleven in gebruik naast de nieuwe. “Transitie” vindt hij daarom een misleidend woord.', 'French historian: old sources stayed in use beside the new ones. So he finds “transition” a misleading word.')],
      [L('Nu: Tooze', 'Now: Tooze'), L('Historicus: prijst Fressoz’ boek, maar vindt dat het te vroeg stopt. De grootste verandering is in Azië.', 'Historian: praises Fressoz’s book, but finds it stops too early. The biggest change is in Asia.')],
      [L('Wat nog komt: Smil', 'Still to come: Smil'), L('Energiewetenschapper, 2020: het gaat geleidelijk en lang, omdat er zo enorm veel vervangen moet worden.', 'Energy scientist, 2020: it will be gradual and long, because so very much has to be replaced.')],
    ],
    work: L('Elk kijkt naar een ander stuk van de tijd. Zegt iemand dat het snel of juist langzaam gaat, vraag dan eerst over welk stuk hij praat.', 'Each looks at a different stretch of time. If someone says it goes fast or slowly, first ask which stretch they are talking about.'),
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
  'world.history.reckoning.date': {
    shape: 'whline',
    name: L('Twee datums voor één begin', 'Two dates for one beginning'),
    own: true,
    alt: L('Tijdlijn: op 17 augustus 1945 roept Indonesië de onafhankelijkheid uit, daarna is er oorlog, op 27 december 1949 draagt Nederland de macht over.', 'Timeline: on 17 August 1945 Indonesia declares independence, then there is war, on 27 December 1949 the Netherlands hands over power.'),
    draw: {
      items: [
        { when: L('17 augustus 1945', '17 August 1945'), label: L('Indonesië roept de onafhankelijkheid uit', 'Indonesia declares independence'), on: true },
        { when: L('1945 tot 1949', '1945 to 1949'), label: L('oorlog', 'war') },
        { when: L('27 december 1949', '27 December 1949'), label: L('Nederland draagt de macht over', 'the Netherlands hands over power'), on: true },
      ],
      note: L('Welke dag telt als begin?', 'Which day counts as the start?'),
    },
    parts: [
      [L('17 augustus 1945', '17 August 1945'), L('Indonesië roept de onafhankelijkheid uit. Wie deze dag kiest, zegt: Indonesië nam die zelf.', 'Indonesia declares independence. Whoever picks this day says: Indonesia took it itself.')],
      [L('Oorlog, 1945 tot 1949', 'War, 1945 to 1949'), L('Nederland erkende dat niet en stuurde een groot leger. Verreweg de meeste doden waren Indonesiërs.', 'The Netherlands rejected that and sent a large army. By far most of the dead were Indonesians.')],
      [L('27 december 1949', '27 December 1949'), L('Nederland draagt de macht over. Wie deze dag kiest, zegt: Nederland gaf de onafhankelijkheid.', 'The Netherlands hands over power. Whoever picks this day says: the Netherlands gave independence.')],
      [L('Nu', 'Now'), L('Nederland hield lang 1949 aan. Sinds 2023 erkent ook de regering 17 augustus 1945.', 'The Netherlands long held to 1949. Since 2023 its government too recognises 17 August 1945.')],
    ],
    work: L('Welke dag telt als begin? Nederland heeft er zelf ook twee: in 1581 zeiden opstandige gewesten hun koning af, in 1648 erkende Spanje hen.', 'Which day counts as the start? The Netherlands has two itself: in 1581 rebel provinces renounced their king, in 1648 Spain recognised them.'),
  },
  'world.history.legacy.sentence': {
    shape: 'whviews',
    name: L('Drie proeven voor een verklaring', 'Three tests for an explanation'),
    own: true,
    alt: L('Een verklaring in één zin met drie vragen eronder: geldt het ook ergens anders, wat verklaart het ook, wie schreef het op.', 'A one-sentence explanation with three questions below it: does it hold elsewhere, what else explains it, who wrote it down.'),
    draw: {
      head: L('Dat land is rijk door goede regels', 'That country is rich because of good rules'),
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
    shape: 'steps',
    name: L('Een bevinding met tegenspraak', 'A finding with objections'),
    own: true,
    alt: L('Vier stappen onder elkaar: de uitkomst, het bewijs, de kritiek van David Albouy en het antwoord van de onderzoekers.', 'Four steps one below the other: the finding, the evidence, the criticism by David Albouy and the researchers’ reply.'),
    draw: {
      steps: [
        { label: L('Uitkomst', 'Finding'), ask: L('koloniale regels werken nog door', 'colonial rules still have an effect') },
        { label: L('Bewijs', 'Evidence'), ask: L('oude cijfers over kolonisten', 'old figures on settlers') },
        { label: L('Kritiek', 'Criticism'), ask: L('de cijfers zijn te zwak', 'the figures are too weak') },
        { label: L('Antwoord', 'Reply'), ask: L('de uitkomst blijft staan', 'the finding still stands') },
      ],
    },
    parts: [
      [L('Uitkomst', 'Finding'), L('Acemoglu, Johnson en Robinson, Nobelprijs 2024: koloniale regels werken nog door in de welvaart van nu.', 'Acemoglu, Johnson and Robinson, Nobel prize 2024: colonial rules still have an effect on prosperity now.')],
      [L('Bewijs', 'Evidence'), L('Zij gebruikten oude cijfers over kolonisten: waar velen van hen stierven, bleven weinig Europeanen wonen.', 'They used old figures on settlers: where many of them died, few Europeans came to live.')],
      [L('Kritiek', 'Criticism'), L('David Albouy: de cijfers zijn te zwak. Van 64 landen kregen er 36 het cijfer van een ander.', 'David Albouy: the figures are too weak. Of 64 countries, 36 got another country’s figure.')],
      [L('Antwoord', 'Reply'), L('De onderzoekers: de uitkomst blijft staan. Albouy laat willekeurig bijna 60 procent van de gegevens weg.', 'The researchers: the finding still stands. Albouy arbitrarily leaves out almost 60 percent of the data.')],
    ],
    work: L('Lees je “onderzoek toont aan”, zoek dan op welke van deze vier stappen je bent, en of er nog een volgende is.', 'When you read “research shows”, find out which of these four steps you are at, and whether there is a next one.'),
  },
  // ---- wars
  'world.history.twowars.neutral': {
    shape: 'whcamps',
    name: L('Twee kampen en een buitenstaander', 'Two camps and an outsider'),
    own: true,
    alt: L('Twee kampen van de Eerste Wereldoorlog naast elkaar, en daaronder Nederland, dat neutraal bleef.', 'The two camps of the First World War side by side, and below them the Netherlands, which stayed neutral.'),
    draw: {
      camps: [
        { members: [L('Duitsland', 'Germany'), L('Oostenrijk-Hongarije', 'Austria-Hungary'), L('Ottomaanse Rijk', 'Ottoman Empire')] },
        { members: [L('Frankrijk', 'France'), L('Groot-Brittannië', 'Great Britain'), L('Rusland', 'Russia'), L('Verenigde Staten', 'United States')] },
      ],
      between: L('1914 tot 1918', '1914 to 1918'),
      outside: { name: L('Nederland', 'Netherlands'), says: L('neutraal', 'neutral') },
    },
    parts: [
      [L('Het ene kamp', 'One camp'), L('Duitsland, Oostenrijk-Hongarije en het Ottomaanse Rijk, ook wel het Turkse Rijk.', 'Germany, Austria-Hungary and the Ottoman Empire, also called the Turkish Empire.')],
      [L('Het andere kamp', 'The other camp'), L('Onder meer Frankrijk, Groot-Brittannië, Rusland en later de Verenigde Staten.', 'Among others France, Great Britain, Russia and later the United States.')],
      [L('Buiten de kampen', 'Outside the camps'), L('Nederland was neutraal: het koos geen kant en vocht niet mee, van 1914 tot 1918.', 'The Netherlands was neutral: it took no side and did not fight, from 1914 to 1918.')],
      [L('Waarom het lukte', 'Why it worked'), L('Duitsland en Groot-Brittannië hadden er allebei iets aan dat Nederland neutraal bleef.', 'Germany and Great Britain both gained something from the Netherlands staying neutral.')],
    ],
    work: L('Lees je dat een land “neutraal” is, vraag dan welke buren daar baat bij hebben, en wat er gebeurt als dat verandert.', 'When you read that a country is “neutral”, ask which neighbours benefit from that, and what happens if that changes.'),
  },
  'world.history.twowars.asia': {
    shape: 'whbars',
    name: L('Niet overal tegelijk begonnen en geëindigd', 'Not everywhere starting and ending at once'),
    own: true,
    alt: L('Tijdbalken van 1937 tot 1949: oorlog in Europa, Nederland bezet, Japan tegen China, Indië onder Japan en de oorlog om Indonesië.', 'Time bars from 1937 to 1949: war in Europe, the Netherlands occupied, Japan against China, the Indies under Japan, the war over Indonesia.'),
    draw: {
      axis: [1937, 1950], ticks: [1937, 1940, 1945, 1949],
      rows: [
        { label: L('oorlog in Europa', 'war in Europe'), from: 1939.7, to: 1945.35 },
        { label: L('Nederland bezet', 'Netherlands occupied'), from: 1940.35, to: 1945.35, on: true },
        { label: L('Japan in oorlog met China', 'Japan at war with China'), from: 1937.5, to: 1945.6 },
        { label: L('Indië onder Japan', 'the Indies under Japan'), from: 1942.2, to: 1945.6, on: true },
        { label: L('oorlog om Indonesië', 'war over Indonesia'), from: 1945.6, to: 1949.99 },
      ],
      mark: { at: 1945.35, label: L('mei 1945: Nederland bevrijd', 'May 1945: Netherlands liberated') },
    },
    parts: [
      [L('Europa', 'Europe'), L('De oorlog in Europa: van 1939 tot mei 1945.', 'The war in Europe: from 1939 to May 1945.')],
      [L('Nederland', 'Netherlands'), L('Nederland bezet van 1940 tot 1945. In mei 1945: Nederland bevrijd.', 'The Netherlands occupied from 1940 to 1945. May 1945: Netherlands liberated.')],
      [L('Azië', 'Asia'), L('Japan in oorlog met China sinds 1937. Indië onder Japan van 1942 tot augustus 1945.', 'Japan at war with China since 1937. The Indies under Japan from 1942 to August 1945.')],
      [L('Daarna', 'After that'), L('Voor mensen in Indië kwam nog geen vrede: een oorlog om Indonesië volgde, tot 1949.', 'For people in the Indies peace did not come yet: a war over Indonesia followed, until 1949.')],
    ],
    work: L('Zet twee families naast elkaar op de balken: dezelfde jaren, maar begin en einde van de oorlog liggen voor hen niet gelijk.', 'Put two families side by side on the bars: the same years, but the start and end of the war do not fall together for them.'),
  },
  'world.history.weimar.decree': {
    shape: 'whroutes',
    name: L('Twee wegen voor een regel', 'Two roads for a rule'),
    own: true,
    alt: L('Twee kolommen: in de gewone weg maakt het parlement de regel, in de noodweg de president, zonder het parlement vooraf.', 'Two columns: on the normal road parliament makes the rule, on the emergency road the president, without parliament first.'),
    draw: {
      verb: L('maakt regels', 'makes rules'),
      ways: [
        { name: L('Gewone weg', 'Normal road'), who: L('het parlement', 'parliament'), what: L('met een meerderheid', 'with a majority') },
        { name: L('Noodweg', 'Emergency road'), who: L('de president', 'the president'), what: L('zonder het parlement vooraf', 'without parliament first') },
      ],
      note: L('artikel 48 van de grondwet', 'article 48 of the constitution'),
    },
    parts: [
      [L('Gewone weg', 'Normal road'), L('Het parlement maakt regels, en een regering steunt er op een meerderheid.', 'Parliament makes rules, and a government relies on it with a majority.')],
      [L('Noodweg', 'Emergency road'), L('Artikel 48 van de grondwet: de president mag in nood een regel maken, zonder het parlement vooraf.', 'Article 48 of the constitution: in an emergency the president may make a rule without parliament first.')],
      [L('Vanaf 1930', 'From 1930'), L('Rijkskanseliers regeerden met noodbesluiten, in plaats van met een meerderheid.', 'Chancellors governed with emergency decrees instead of with a majority.')],
      [L('Daarna', 'Afterwards'), L('Met dezelfde regel voor noodgevallen bouwde Hitler de dictatuur op.', 'With the same rule for emergencies Hitler built the dictatorship.')],
    ],
    work: L('Vraag bij elke noodregel: wanneer is het nood, wie beslist dat, en wie kan het besluit terugdraaien?', 'For any emergency rule ask: when is it an emergency, who decides that, and who can reverse the decision?'),
  },
  'world.history.weimar.choice': {
    shape: 'whline',
    name: L('Keuzes op de weg, 1930 tot 1933', 'Choices on the way, 1930 to 1933'),
    own: true,
    alt: L('Tijdlijn van 1930 tot 1933 met vier momenten waarop iemand iets koos of kon kiezen.', 'Timeline from 1930 to 1933 with four moments when someone chose or could choose.'),
    draw: {
      items: [
        { when: L('vanaf 1930', 'from 1930'), label: L('Brüning kiest bezuinigen', 'Brüning chooses cuts') },
        { when: L('juli 1930', 'July 1930'), label: L('noodbesluit weggestemd', 'decree voted down') },
        { when: L('november 1932', 'November 1932'), label: L('de nazi’s verliezen stemmen', 'the Nazis lose votes') },
        { when: L('januari 1933', 'January 1933'), label: L('president benoemt Hitler', 'president appoints Hitler'), on: true },
      ],
      note: L('keuzes, geen vaste afloop', 'choices, no fixed ending'),
    },
    parts: [
      [L('Bezuinigen', 'Cuts'), L('Brüning kiest bezuinigen: toen gangbaar, maar de armoede werd er groter door.', 'Brüning chooses cuts: usual at the time, but they made poverty worse.')],
      [L('Verkiezingen', 'Elections'), L('Juli 1930: noodbesluit weggestemd door het parlement. De president ontbond het parlement en schreef verkiezingen uit.', 'July 1930: decree voted down by parliament. The president dissolved parliament and called elections.')],
      [L('Verlies', 'Loss'), L('De nazi’s verliezen stemmen: van 37 naar 33 procent, nog wel de grootste.', 'The Nazis lose votes: from 37 to 33 percent, still the largest.')],
      [L('Benoeming', 'Appointment'), L('De president benoemt Hitler, op aandringen van conservatieven die dachten hem te sturen.', 'The president appoints Hitler, urged by conservatives who thought they could steer him.')],
    ],
    work: L('Hoor je “dat moest wel zo aflopen”, vraag dan: op welk moment kon iemand nog iets anders kiezen, en wie was dat?', 'When you hear “it was bound to end like that”, ask: at what moment could someone still have chosen otherwise, and who was that?'),
  },
  'world.history.debates.clark': {
    shape: 'whfour',
    name: L('Wie veroorzaakte de oorlog van 1914?', 'Who caused the war of 1914?'),
    own: true,
    alt: L('De vraag wie de oorlog begon, met vier antwoorden in even grote vakken en wie ze gaf: één land, een ander land, alle, of niemand met opzet.', 'The question who started the war, with four answers in equal boxes and who gave them: one country, another, all, or none on purpose.'),
    draw: {
      question: L('Wie begon de oorlog?', 'Who started the war?'),
      takes: [
        { name: L('Vooral Duitsland', 'Mainly Germany'), says: L('Fischer en Krumeich', 'Fischer and Krumeich') },
        { name: L('Vooral Oostenrijk-Hongarije', 'Mainly Austria-Hungary'), says: L('Ćorović', 'Ćorović') },
        { name: L('Alle grote landen', 'All the great powers'), says: L('Clark', 'Clark') },
        { name: L('Geen land met opzet', 'No country on purpose'), says: L('het idee van een ongeluk', 'the idea of an accident') },
      ],
      note: L('historici zijn het niet eens', 'historians do not agree'),
    },
    parts: [
      [L('Vooral Duitsland', 'Mainly Germany'), L('Fischer en Krumeich, Duitse historici: hun eigen land droeg de grootste verantwoordelijkheid.', 'Fischer and Krumeich, German historians: their own country bore the greatest responsibility.')],
      [L('Vooral Oostenrijk-Hongarije', 'Mainly Austria-Hungary'), L('Ćorović, Servisch historicus: Wenen wilde Servië breken. Servië had volgens hem niets met de moord te maken.', 'Ćorović, Serbian historian: Vienna wanted to break Serbia. Serbia, he wrote, had nothing to do with the murder.')],
      [L('Alle grote landen', 'All the great powers'), L('Clark, historicus in Engeland: allemaal droegen zij bij. Zoeken naar één schuldige vindt hij niet zinnig.', 'Clark, historian in England: all of them contributed. He sees no sense in looking for one culprit.')],
      [L('Geen land met opzet', 'No country on purpose'), L('Het idee van een ongeluk: de landen gleden er samen in.', 'The idea of an accident: the countries slid into it together.')],
    ],
    work: L('Wie begon de oorlog? Historici zijn het niet eens. Zoek bij een oordeel op wie het schreef en wat er toen op het spel stond.', 'Who started the war? Historians do not agree. For a verdict, look up who wrote it and what was at stake then.'),
  },
  'world.history.analogy.test': {
    shape: 'whcols',
    name: L('Een vergelijking testen', 'Testing a comparison'),
    own: true,
    alt: L('Tabel van drie voorwaarden, toen en nu, in een verzonnen land: de eerste, de kern, klopt nu niet.', 'Table of three conditions, then and now, in an invented country: the first one, the core, does not hold now.'),
    draw: {
      thenName: L('toen', 'then'), nowName: L('nu', 'now'),
      rows: [
        { label: L('geld verliest snel zijn waarde', 'money quickly loses its value'), then: true, now: false, core: true },
        { label: L('veel mensen zonder werk', 'many people out of work'), then: true, now: true },
        { label: L('regeren met noodbesluiten', 'governing by emergency decree'), then: true, now: true },
      ],
      note: L('verzonnen land: de kern klopt niet', 'invented country: the core does not hold'),
    },
    parts: [
      [L('Toen en nu', 'Then and now'), L('Elke voorwaarde die de vergelijking nodig heeft, krijgt een eigen rij.', 'Every condition the comparison needs gets its own row.')],
      [L('De kern', 'The core'), L('De rij waar de vergelijking op rust, bijvoorbeeld: geld verliest snel zijn waarde.', 'The row the comparison rests on, for example: money quickly loses its value.')],
      [L('Eén rij niet', 'One row fails'), L('Klopt juist die rij nu niet, dan kan de hele vergelijking onderuit.', 'If that very row does not hold now, the whole comparison can fail.')],
      [L('Voorbeeld', 'Example'), L('Verzonnen land: de kern klopt niet. Wel veel mensen zonder werk en regeren met noodbesluiten.', 'Invented country: the core does not hold. Yet many people out of work and governing by emergency decree.')],
    ],
    work: L('Zegt iemand “dit is weer Weimar”, vraag welke rij hij bedoelt en of die nu echt zo is.', 'If someone says “this is Weimar again”, ask which row they mean and whether it is really so now.'),
  },
  // ---- coldwar
  'world.history.blocs.words': {
    shape: 'whcamps',
    name: L('Twee blokken, en wie niet koos', 'Two blocs, and who did not choose'),
    own: true,
    alt: L('Twee blokken naast elkaar, NAVO met de Verenigde Staten en Warschaupact met de Sovjet-Unie, en daaronder de niet-gebonden landen.', 'Two blocs side by side, NATO with the United States and the Warsaw Pact with the Soviet Union, and below them the non-aligned countries.'),
    draw: {
      camps: [
        { name: L('NAVO', 'NATO'), members: [L('Verenigde Staten', 'United States'), L('landen in West-Europa', 'countries in Western Europe')] },
        { name: L('Warschaupact', 'Warsaw Pact'), members: [L('Sovjet-Unie', 'Soviet Union'), L('landen in Oost-Europa', 'countries in Eastern Europe')] },
      ],
      between: L('IJzeren Gordijn', 'Iron Curtain'),
      outside: { name: L('niet-gebonden landen', 'non-aligned countries'), says: L('kozen geen blok', 'chose no bloc') },
    },
    parts: [
      [L('NAVO', 'NATO'), L('De Verenigde Staten en landen in West-Europa. Het bestaat nog steeds.', 'The United States and countries in Western Europe. It still exists.')],
      [L('Warschaupact', 'Warsaw Pact'), L('De Sovjet-Unie en communistische landen in Oost-Europa, van 1955 tot 1991.', 'The Soviet Union and communist countries in Eastern Europe, from 1955 to 1991.')],
      [L('IJzeren Gordijn', 'Iron Curtain'), L('De scheiding tussen oost en west. Wie in het oosten woonde, kon er meestal niet door.', 'The divide between east and west. Whoever lived in the east could mostly not pass it.')],
      [L('Niet-gebonden', 'Non-aligned'), L('De niet-gebonden landen kozen geen blok. Veel ervan waren net onafhankelijk.', 'The non-aligned countries chose no bloc. Many had only just become independent.')],
    ],
    work: L('Hoor je “blok” in het nieuws, vraag dan: wie is lid, wie leidt, en wie wil er niet bij horen?', 'When you hear “bloc” in the news, ask: who is in it, who leads, and who does not want to belong?'),
  },
  'world.history.blocs.end': {
    shape: 'whbars',
    name: L('Het snelle einde', 'The quick end'),
    own: true,
    alt: L('Tijdbalken van 1945 tot 1995: de Berlijnse Muur, twee Duitslanden en de Sovjet-Unie. De balken zijn lang en eindigen vlak na elkaar.', 'Time bars from 1945 to 1995: the Berlin Wall, two Germanies and the Soviet Union. The bars are long and end shortly after each other.'),
    draw: {
      axis: [1945, 1995], ticks: [1945, 1960, 1975, 1990],
      rows: [
        { label: L('de Sovjet-Unie', 'the Soviet Union'), from: 1945, to: 1991.98 },
        { label: L('twee Duitslanden', 'two Germanies'), from: 1949.6, to: 1990.75 },
        { label: L('de Berlijnse Muur', 'the Berlin Wall'), from: 1961.62, to: 1989.86, on: true },
      ],
      mark: { at: 1989.86, label: L('de streep, november 1989', 'the line, November 1989') },
    },
    parts: [
      [L('De Berlijnse Muur', 'The Berlin Wall'), L('Oost-Duitsland bouwde hem in augustus 1961. Hij stond ruim 28 jaar.', 'East Germany built it in August 1961. It stood for just over 28 years.')],
      [L('Twee Duitslanden', 'Two Germanies'), L('Ruim veertig jaar waren er twee staten: de Bondsrepubliek in het westen en de DDR in het oosten.', 'Two states for just over forty years: the Federal Republic in the west, the GDR in the east.')],
      [L('De Sovjet-Unie', 'The Soviet Union'), L('Bestond al vóór 1945. Er kwamen losse staten voor in de plaats, zoals Rusland en Oekraïne.', 'Existed before 1945. Separate states took its place, such as Russia and Ukraine.')],
      [L('Snel', 'Quick'), L('Vanaf de streep, november 1989, duurde het nog ruim twee jaar tot alles weg was.', 'From the line, November 1989, it took just over two years until all of it was gone.')],
    ],
    work: L('Praat je met iemand uit Oost-Europa, reken dan uit hoe oud hij of zij was in 1989. Dat verklaart vaak hoe iemand over die tijd vertelt.', 'When you talk to someone from Eastern Europe, work out how old they were in 1989. It often explains how they tell about that time.'),
  },
  'world.history.proxy.proxy': {
    shape: 'whproxy',
    name: L('Een oorlog via anderen', 'A war through others'),
    own: true,
    alt: L('Boven twee grootmachten die niet rechtstreeks oorlog voeren met elkaar, met pijlen omlaag van geld en wapens naar twee kanten in een ander land.', 'At the top two great powers that are not directly at war with each other, with arrows of money and weapons down to two sides in another country.'),
    draw: {
      powers: [L('Amerika', 'America'), L('Sovjet-Unie', 'Soviet Union')],
      never: L('geen open oorlog', 'no open war'), help: L('geld en wapens', 'money and weapons'),
      country: L('in een ander land', 'in another country'),
      sides: [L('ene kant', 'one side'), L('andere kant', 'other side')],
      note: L('eigen redenen om te vechten', 'own reasons to fight'),
    },
    parts: [
      [L('Geen open oorlog', 'No open war'), L('Amerika en de Sovjet-Unie verklaarden elkaar nooit de oorlog.', 'America and the Soviet Union never declared war on each other.')],
      [L('Geld en wapens', 'Money and weapons'), L('Elk steunde een kant met geld en wapens, soms ook met eigen soldaten.', 'Each backed a side with money and weapons, sometimes with its own soldiers.')],
      [L('In een ander land', 'In another country'), L('Daar vechten de ene kant en de andere kant.', 'There one side and the other side fight.')],
      [L('Eigen redenen', 'Own reasons'), L('De vechtende groepen hebben eigen redenen om te vechten: het zijn geen pionnen.', 'The fighting groups have their own reasons to fight: they are not pawns.')],
    ],
    work: L('Lees je “oorlog via anderen”, schrijf dan twee vragen op: wie levert er van buiten, en waar vochten de mensen daar zelf al om?', 'When you read “war through others”, note two questions: who supplies from outside, and what were the people there already fighting about?'),
  },
  'world.history.nineties.treaty': {
    shape: 'stairs',
    name: L('Gezegd, opgeschreven of getekend?', 'Said, written down or signed?'),
    own: true,
    alt: L('Trap van drie treden: gezegd in een gesprek of toespraak, opgeschreven in een verslag, en bovenaan getekend in een verdrag.', 'Stairs of three steps: said in a talk or speech, written down in a record, and at the top signed in a treaty.'),
    draw: {
      steps: [
        { label: L('Gezegd', 'Said'), sub: L('gesprek of toespraak', 'talk or speech') },
        { label: L('Opgeschreven', 'Written down'), sub: L('verslag', 'record') },
        { label: L('Getekend', 'Signed'), sub: L('verdrag', 'treaty'), on: true },
      ],
    },
    parts: [
      [L('Gezegd', 'Said'), L('In een gesprek of toespraak. Later kun je twisten over wat er precies mee bedoeld was.', 'In a talk or speech. Later you can argue about what exactly was meant by it.')],
      [L('Opgeschreven', 'Written down'), L('Een medewerker schrijft mee. Zo’n verslag wordt soms pas jaren later openbaar.', 'An assistant takes notes. Such a record sometimes becomes public only years later.')],
      [L('Getekend', 'Signed'), L('Landen zetten hun naam onder een verdrag. Het bindt wie het tekent.', 'Countries put their name under a treaty. It binds those who sign it.')],
    ],
    work: L('Een klant zegt: “Dat is ons toegezegd.” Vraag rustig: in een gesprek, in een verslag, of in het contract?', 'A client says: “That was promised to us.” Ask calmly: in a talk, in the minutes, or in the contract?'),
  },
  'world.history.nineties.readers': {
    shape: 'whviews',
    name: L('Vier lezers van 1990', 'Four readers of 1990'),
    own: true,
    alt: L('Vier even grote vakken: de Russische president, de NAVO, het National Security Archive en de onderzoeker Hannes Adomeit.', 'Four boxes of equal size: the Russian president, NATO, the National Security Archive and the researcher Hannes Adomeit.'),
    draw: {
      head: L('Is er iets beloofd?', 'Was something promised?'),
      views: [
        { name: L('De Russische president', 'The Russian president'), says: L('er zijn garanties gegeven', 'guarantees were given') },
        { name: L('De NAVO', 'NATO'), says: L('die belofte is een mythe', 'that promise is a myth') },
        { name: L('National Security Archive', 'National Security Archive'), says: L('toezeggingen, in verslagen', 'assurances, in records') },
        { name: L('Hannes Adomeit', 'Hannes Adomeit'), says: L('verkennende gesprekken', 'exploratory talks') },
      ],
    },
    parts: [
      [L('De Russische president', 'The Russian president'), L('In 2007: er zijn garanties gegeven die niet worden nagekomen.', 'In 2007: guarantees were given that are not being kept.')],
      [L('De NAVO', 'NATO'), L('Die belofte is een mythe: kort geopperd en losgelaten; geen verdrag met Rusland verbiedt nieuwe leden.', 'That promise is a myth: briefly floated and dropped; no treaty with Russia forbids new members.')],
      [L('National Security Archive', 'National Security Archive'), L('Een reeks toezeggingen, in verslagen en niet in verdragen.', 'A series of assurances, in records and not in treaties.')],
      [L('Hannes Adomeit', 'Hannes Adomeit'), L('Duitse onderzoeker: het ging om Oost-Duitsland, en het waren verkennende gesprekken.', 'German researcher: it was about East Germany, and these were exploratory talks.')],
    ],
    work: L('Is er iets beloofd? Noteer bij elke lezer wie hij is en waar hij over spreekt, en houd de vier zo naast elkaar.', 'Was something promised? Note for each reader who they are and what they speak about, and keep the four side by side.'),
  },
  'world.history.whoended.four': {
    shape: 'whfour',
    name: L('Vier antwoorden', 'Four answers'),
    own: true,
    alt: L('De vraag wie de Koude Oorlog beëindigde, met vier antwoorden in even grote vakken en wie ze gaf.', 'The question who ended the Cold War, with four answers in boxes of equal size and who gave them.'),
    draw: {
      question: L('Wie beëindigde de Koude Oorlog?', 'Who ended the Cold War?'),
      takes: [
        { name: L('Druk van buiten', 'Pressure from outside'), says: L('de Amerikaanse president', 'the American president') },
        { name: L('Hervormingen', 'Reforms'), says: L('Gorbatsjov', 'Gorbachev') },
        { name: L('Protest', 'Protest'), says: L('Lech Wałęsa', 'Lech Wałęsa') },
        { name: L('Geld', 'Money'), says: L('lesmateriaal van een denktank', 'a think tank’s lesson material') },
      ],
      note: L('historicus Gehler combineert', 'historian Gehler combines'),
    },
    parts: [
      [L('Druk van buiten', 'Pressure from outside'), L('De Amerikaanse president zei in 1992 dat Amerika had gewonnen.', 'The American president said in 1992 that America had won.')],
      [L('Hervormingen', 'Reforms'), L('Gorbatsjov, 2014: zonder hervormingen bleef Europa nog tientallen jaren verdeeld.', 'Gorbachev, 2014: without reforms Europe would have stayed divided for decades more.')],
      [L('Protest', 'Protest'), L('Lech Wałęsa: de eerste muur viel al in 1980, op de Poolse scheepswerven.', 'Lech Wałęsa: the first wall fell as early as 1980, in the Polish shipyards.')],
      [L('Geld', 'Money'), L('Lesmateriaal van een denktank: een zwakke economie moest een groot leger betalen.', 'A think tank’s lesson material: a weak economy had to pay for a large army.')],
      [L('Samen', 'Together'), L('Historicus Gehler combineert: het kon niet zonder Gorbatsjov, maar hij stuurde het niet.', 'Historian Gehler combines: not possible without Gorbachev, but he could not steer it.')],
    ],
    work: L('Bij elk antwoord past de vraag: wie geeft het, en had die er zelf een rol in?', 'For every answer ask: who gives it, and did they play a part themselves?'),
  },
};

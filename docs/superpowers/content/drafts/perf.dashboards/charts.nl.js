// perf.dashboards (Nederlands, concept): onderwerp B2 De juiste grafiek, vier niveaus: welke vraag, een grafiek die je zo leest, veel op weinig ruimte, grafieken die misleiden.
// Alle bedrijven, personen en getallen zijn verzonnen; studies staan met hun grenzen in de les. De cijfers bij de grafieken staan nagerekend in charts.README.md.
export default {
  lessons: [
    {
      id: 'perf.dashboards.question',
      gist: 'Kies eerst de vraag en dan de vorm: lijn voor verloop, staven om te vergelijken, tabel om op te zoeken.',
      title: 'Welke vraag beantwoordt deze grafiek?',
      pre: [
        {
          q: 'Een teamleider wil weten of het aantal klachten het afgelopen half jaar is gestegen. Ze krijgt een tabel met zes getallen. Wat kost haar dat?',
          options: [
            'Weinig, want een tabel geeft de getallen nauwkeurig',
            'Ze kan de getallen van de zes maanden niet meer terugvinden',
            'Ze moet de getallen zelf vergelijken om de richting te zien',
            'Ze ziet vooral de laatste maand en mist de eerdere',
          ],
          answer: 'Ze moet de getallen zelf vergelijken om de richting te zien',
          why: 'Een tabel is goed om één waarde op te zoeken. Hoe iets loopt, moet de lezer er zelf uit halen.',
        },
      ],
      parts: [
        {
          id: 'line',
          title: 'Een lijn voor de tijd',
          teach: [
            'Een grafiek beantwoordt een vraag. Kies eerst de vraag, daarna pas de vorm.\n\nWil je weten hoe iets loopt, omhoog, omlaag of gelijk? Neem een lijngrafiek. Links staat vroeger, rechts later, hoger is meer. De punten horen bij elkaar in de tijd, daarom mag de lijn ze verbinden.\n\nTussen losse teams of landen loopt niets. Verbind team A dus niet met team B. Een eigen lijn per team mag wel.',
          ],
          why: ['Een lijn laat het oog een richting volgen. Met losse dingen op een rij zie je een richting die niet bestaat.'],
          simpler: ['Denk aan de kaart van een wandeling: de stippen horen bij elkaar omdat je van de een naar de ander liep. Tussen twee verschillende wandelingen teken je geen pad.'],
          ask: ['r0'],
        },
        {
          id: 'bars',
          title: 'Staven om te vergelijken',
          teach: [
            'Wil je weten wat groter is, neem dan een staafgrafiek: de langste staaf is de grootste. Staan er namen bij, zoals teams, dan liggen de staven, zodat de naam ernaast past. Staan er maanden bij, dan staan ze rechtop (kolommen).',
            'Hieronder dezelfde cijfers twee keer: storingsmeldingen in twee districten, januari tot en met juni. Noord heeft dichte punten en gevulde kolommen, Zuid open rondjes en omlijnde kolommen. In de lijn zie je dat Noord oploopt, van 14 naar 26, en dat Zuid rond de 22 blijft. In de kolommen zie je per maand wie meer had. In april is dat Noord, met 21 tegen 20.',
          ],
          why: ['Het oog vergelijkt de lengte van staven die op dezelfde lijn beginnen heel goed, ook als het verschil klein is.', 'Met de twee vormen onder elkaar zie je dat dezelfde cijfers een andere vraag beantwoorden.'],
          simpler: ['Zet twee kinderen naast elkaar tegen de muur en je ziet meteen wie langer is. Zo werken twee staven naast elkaar.', null],
          pictures: [{ id: 'perf.dashboards.question.forms', alt: 'Storingsmeldingen van twee districten over zes maanden, boven als twee lijnen en onder als kolommen naast elkaar.' }],
          ask: ['r1'],
        },
        {
          id: 'table',
          title: 'Een tabel om op te zoeken',
          teach: [
            'Soms wil je niet zien hoe het loopt, maar weten wat er staat. Hoeveel storingsmeldingen had Zuid in mei? Dat zoek je op in een tabel.\n\nEen tabel is sterk in exacte waarden en zwak in patronen: de lezer moet de getallen zelf naast elkaar leggen. Zet er daarom niet meer in dan iemand echt opzoekt.',
          ],
          why: ['Uit een staaf of punt lees je een waarde alleen ongeveer. Wie er iets mee moet, zoals een bedrag overnemen, heeft het getal nodig.'],
          simpler: ['Een dienstregeling is een tabel. Je kijkt niet of de bussen vaker gaan, je zoekt de tijd van jouw bus.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een netbeheerder telt per maand de storingsmeldingen. Noord: jan 14, feb 16, mrt 19, apr 21, mei 24, jun 26. Zuid: 22, 21, 23, 20, 22, 21. In de tabel staan per maand beide getallen.\n\nDrie vragen, drie vormen. Loopt Noord op? De lijn. Wie had in april meer? De kolommen. Hoeveel had Zuid precies in mei? De tabel: 22.',
          },
          pictures: [{ id: 'perf.dashboards.question.table', alt: 'Tabel met per maand, januari tot en met juni, het aantal meldingen in Noord en in Zuid.' }],
          ask: ['r3'],
        },
        {
          id: 'number',
          title: 'Eén groot cijfer',
          teach: [
            'Soms is er maar één getal dat telt, zoals het aantal storingen dat nu open staat. Dan mag het groot in beeld.\n\nEen getal alleen zegt weinig. Zet er iets naast om mee te vergelijken: het plan, vorige maand of een afgesproken grens. “26 open” is iets anders dan “26 open, afgesproken is hooguit 20”.\n\nWil je verloop of verschillen tussen namen zien, dan is één groot cijfer te weinig.',
          ],
          why: ['De lezer ziet in één blik of hij iets moet doen. Zonder vergelijking weet hij dat niet.'],
          simpler: ['Als de dokter alleen je bloeddruk noemt, weet je nog niets. Je wilt ook horen wat gewoon is. Met een cijfer op een scherm gaat het net zo.'],
          ask: ['r2', 'r4', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Maak er even een mooie grafiek van.”',
      recall: [
        {
          q: 'Een kantoorchef heeft cijfers over de wachttijd van aanvragen. Welke van zijn vragen beantwoord je met een lijn?',
          options: [
            'Werd de wachttijd dit jaar langer of korter?',
            'Welk team had vorige maand de langste wachttijd?',
            'Hoeveel dagen wachtte aanvraag 88 bij elkaar?',
            'Welk van de drie kantoren heeft de meeste mensen?',
          ],
          answer: 'Werd de wachttijd dit jaar langer of korter?',
          why: 'Langer of korter is een vraag over verloop. Een team of een kantoor vergelijk je met staven, en één aanvraag zoek je op.',
        },
        {
          q: 'Een chef vraagt welk van vijf depots nu de meeste open klussen heeft. Welke vorm kies je?',
          options: [
            'Een lijn die van het ene depot naar het andere loopt',
            'Liggende staven, met het grootste depot bovenaan',
            'Vijf lijnen, per depot één, over het afgelopen jaar',
            'Eén groot cijfer met het totaal van de vijf depots',
          ],
          answer: 'Liggende staven, met het grootste depot bovenaan',
          why: 'De vraag gaat over welke groter is. Een lijn tussen depots doet alsof er iets doorloopt, een jaar verloop antwoordt op een andere vraag en een totaal wijst geen depot aan.',
        },
        {
          kind: 'match',
          q: 'Koppel elke vraag aan de vorm die er het beste bij past.',
          pairs: [
            ['Stijgt het aantal storingen dit jaar?', 'Een lijn'],
            ['Welke wijk heeft er nu de meeste?', 'Staven'],
            ['Op welke dag is melding 88 gedaan?', 'Een tabel'],
            ['Staan er nu meer open dan afgesproken?', 'Een groot cijfer met de grens'],
          ],
          why: 'Verloop vraagt een lijn, groter of kleiner staven, opzoeken een tabel, en één stand met een grens een groot cijfer.',
        },
        {
          kind: 'all',
          q: 'Voor welke vragen is een tabel de handigste vorm? Kies alle juiste.',
          options: [
            'Welk bedrag staat er bij klant Jansen nog open, op de euro?',
            'Loopt het aantal open rekeningen dit half jaar op?',
            'Welke leverdatum is afgesproken voor order 4711?',
            'Welke van vier vestigingen heeft de meeste open rekeningen?',
            'Hoeveel meldingen deed klant Jansen op 3 maart?',
          ],
          answers: ['Welk bedrag staat er bij klant Jansen nog open, op de euro?', 'Welke leverdatum is afgesproken voor order 4711?', 'Hoeveel meldingen deed klant Jansen op 3 maart?'],
          why: 'Bij die drie zoek je één exacte waarde op. Verloop zie je beter in een lijn en een vergelijking tussen vestigingen in staven.',
        },
        {
          q: 'Een ploegleider vraagt om één groot cijfer op zijn scherm. Voor welke informatie past dat het best?',
          options: [
            'De storingen per maand van het hele afgelopen jaar',
            'De datum en plaats van de storingen die nog open zijn',
            'De storingen van vandaag, per district naast elkaar',
            'Het aantal storingen dat nu open is, met de grens',
          ],
          answer: 'Het aantal storingen dat nu open is, met de grens',
          why: 'Dat is één stand waar je direct op kunt handelen. De andere drie zijn een verloop, een lijst en een vergelijking.',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.question.pick',
          q: 'De manager vraagt welk district de meeste storingsmeldingen had. Welke grafiek geeft antwoord?',
          options: ['A', 'B', 'C', 'D'],
          answer: 'B',
          why: 'Alleen in grafiek B staan de districten naast elkaar. A toont soorten onderdelen, C en D tonen maanden.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider van een administratie zegt: “Maak even een mooie grafiek van onze aanvragen, voor het maandoverleg.”',
        ask: 'Wat zeg je?',
        model: 'Doe ik. Welke vraag moet de grafiek in dat overleg beantwoorden? Of het aantal oploopt, dan maak ik een lijn. Welk soort aanvraag het meest voorkomt, dan staven. Wil je losse aanvragen kunnen nazoeken, dan een tabel.',
        rubric: ['Vraagt eerst naar de vraag', 'Noemt de vorm die bij een vraag hoort', 'Belooft geen grafiek die alles tegelijk toont'],
        pushback: {
          lines: ['Maakt niet uit welke, als het er maar goed uitziet.', 'Stop er gewoon alles in, dan kiest iedereen zelf.'],
          model: 'Goed uitzien helpt, maar het overleg wil een antwoord. Als alles in één grafiek zit, moet iedereen zoeken en ziet niemand wat er speelt. Noem me de vraag die je het vaakst krijgt, dan begin ik daarmee en kijken we daarna samen verder.',
          rubric: ['Blijft vriendelijk', 'Legt uit wat alles in één grafiek kost', 'Stelt een eerste vraag voor om mee te beginnen'],
        },
      },
      sayIt: 'Leg in 30 seconden uit wanneer je een lijn, staven of een tabel kiest.',
      terms: [
        { term: 'Lijngrafiek', def: 'Een grafiek die punten in de tijd verbindt, om te laten zien hoe iets loopt.' },
        { term: 'Staafgrafiek', def: 'Een grafiek met staven of kolommen waarvan de lengte de waarde toont, om te vergelijken.' },
        { term: 'Kolommen', def: 'Staven die rechtop staan, vaak gebruikt voor maanden of weken.' },
      ],
    },
    {
      id: 'perf.dashboards.clean',
      gist: 'Bouw een grafiek in vijf keuzes: vraag, vorm, as, volgorde en titel met labels; staven beginnen bij nul.',
      title: 'Een grafiek die je zo leest',
      pre: [
        {
          q: 'Twee staven tonen 93 en 96 procent. De as begint bij 90. Wat denkt een haastige lezer waarschijnlijk?',
          options: [
            'Dat de twee ongeveer even groot zijn',
            'Dat de eerste beter scoort dan de tweede',
            'Dat de tweede veel beter is dan de eerste',
            'Dat de cijfers niet te vergelijken zijn',
          ],
          answer: 'Dat de tweede veel beter is dan de eerste',
          why: 'De lezer vergelijkt lengtes. Vanaf 90 is de tweede staaf twee keer zo lang als de eerste, terwijl het verschil 3 punten is.',
        },
      ],
      parts: [
        {
          id: 'eye',
          title: 'Wat het oog goed kan',
          teach: [
            'Mensen vergelijken plaatsen en lengtes langs dezelfde lijn beter dan hoeken en oppervlakten. Dat bleek uit proeven van Cleveland en McGill (1986). Een staaf gebruikt lengte, een taartpunt een hoek, een grote en een kleine cirkel een oppervlak.\n\nDaarom zijn staven of punten op een gedeelde as een veilige eerste keuze als iemand kleine verschillen moet zien.',
          ],
          why: ['Kies je een vorm die het oog slecht kan schatten, dan moet de lezer de getallen lezen en helpt de grafiek niet.'],
          simpler: ['Twee stokken die op de grond staan vergelijk je met één blik. Welke van twee ronde taarten groter is, moet je gokken.'],
          ask: ['r0'],
        },
        {
          id: 'five',
          title: 'Vijf keuzes, in volgorde',
          teach: [
            'Bouw een grafiek in vijf keuzes. 1, de vraag. 2, de vorm die erbij past. 3, de as: waar begint hij. 4, de volgorde van de staven. 5, de titel en de labels.\n\nDit is een werkvolgorde uit de praktijk, geen wet. Hetzelfde rijtje gebruik je ook om een bestaande grafiek te verbeteren: loop de vijf na.',
          ],
          why: ['Met een vaste rij sla je niets over. Wie met kleuren begint, merkt laat dat de vorm niet past.'],
          simpler: ['Het is als koken met een recept: eerst weten wat je maakt, dan de pan kiezen, en pas op het eind opmaken.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'zero',
          title: 'Sorteren en bij nul beginnen',
          teach: [
            'Zet staven van groot naar klein, tenzij de namen een vaste volgorde hebben, zoals maanden.\n\nStaven beginnen bij nul, want de lengte is de boodschap. Bij een afgekapte as klopt de lengte niet meer.\n\nEen lijn mag hoger beginnen als de beweging de boodschap is. Dan staan de aswaarden erbij en zeg je dat de as niet bij nul begint.',
          ],
          why: ['Bij staven leest de lezer de lengte, bij een lijn de richting. Daarom geldt de nulregel voor staven en niet zo streng voor een lijn.'],
          simpler: ['Zaag van twee planken hetzelfde stuk van de onderkant en de kleine lijkt opeens veel kleiner. Zo doet een afgekapte as het ook.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'labels',
          title: 'Labels en minder versiering',
          teach: [
            'Zet de naam bij de staaf of de lijn en de waarde er vlakbij. Door een losse legenda moeten de ogen van de lezer heen en weer.\n\nHaal weg wat geen gegevens toont: 3D, schaduwen, plaatjes, zware lijnen. 3D voegt niets toe en kost in proeven een beetje nauwkeurigheid. Meer hierover staat bij “Wat een goed KPI-dashboard is”.\n\nDe titel zegt waar de grafiek over gaat, of wat de boodschap is.',
          ],
          why: ['Elk ding dat niets toevoegt, vraagt toch aandacht. De lezer heeft die voor de cijfers nodig.'],
          simpler: ['Op een verkeersbord staat de plaatsnaam en de pijl, geen krul eromheen. Daarom kun je het ook lezen terwijl je er met de auto langs rijdt.'],
          ask: ['r3'],
        },
        {
          id: 'pie',
          title: 'Wanneer een taart mag',
          teach: [
            'Een taartgrafiek kan, als het om een paar delen van één geheel gaat, bijvoorbeeld drie soorten klachten die samen alle klachten zijn.\n\nProeven zijn het hier niet eens: in de ene deden taarten en staven weinig voor elkaar onder, in een andere lazen mensen gestapelde staven beter. Een taart met een paar delen is dus een keuze, geen fout.\n\nBij veel delen, bij verloop over tijd of bij het vergelijken van teams kies je staven of een lijn.',
          ],
          why: ['Een taart laat meteen zien dat de delen samen het geheel zijn. Kleine verschillen tussen taartpunten zijn slecht te zien.'],
          simpler: ['Een pizza in drie stukken snap je meteen. In twaalf stukken van ongeveer gelijke grootte weet niemand welke de grootste is.'],
          ask: ['r4'],
        },
        {
          id: 'beforeafter',
          title: 'Voor en na',
          teach: [
            'Zie hieronder dezelfde zes waarden, het deel van de orders op tijd per productgroep. Eerst: de groepen door elkaar en de as vanaf 60. Daarna: van hoog naar laag en vanaf nul.\n\nIn de eerste grafiek is de staaf van assen ongeveer vijf keer zo lang als die van motoren. In werkelijkheid is het 91 tegen 66 procent.',
          ],
          why: ['Wie voor en na naast elkaar ziet, begrijpt wat een keuze doet. Dat overtuigt meer dan uitleg.'],
          simpler: ['Het is als een kamer voor en na het opruimen: er ligt precies hetzelfde in, en toch vind je nu in een paar tellen wat je zoekt.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant wil weten welke productgroepen achterblijven.\n• De vraag: hoe doen de groepen het naast elkaar?\n• De vorm: liggende staven.\n• De as: vanaf nul.\n• De volgorde: van hoog naar laag, dus motoren met 66 onderaan.\n• Titel en labels: “Op tijd per productgroep”, met de naam en de waarde bij elke staaf. Een legenda eronder is dan niet nodig.',
          },
          pictures: [{ id: 'perf.dashboards.clean.beforeafter', alt: 'Twee staafgrafieken van dezelfde zes productgroepen: eerst door elkaar met een as vanaf 60, daarna gesorteerd vanaf nul.' }],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Je ziet toch zo dat team B veel beter is?”',
      recall: [
        {
          q: 'Een lezer moet 31 en 34 procent uit elkaar kunnen houden. Welke vorm helpt hem het meest?',
          options: [
            'Twee staven die op dezelfde lijn beginnen',
            'Twee taarten met een gekleurde punt erin',
            'Twee cirkels die groter zijn bij meer procent',
            'Twee vlakken die samen een rechthoek vullen',
          ],
          answer: 'Twee staven die op dezelfde lijn beginnen',
          why: 'Lengtes vanaf dezelfde lijn schat het oog beter dan hoeken of oppervlakten.',
        },
        {
          kind: 'match',
          q: 'Bij het maken van een grafiek kies je vier dingen. Koppel elke keuze aan de fout die je ermee voorkomt.',
          pairs: [
            ['De vorm', 'Een lijn loopt tussen losse teams'],
            ['De as', 'Een klein verschil lijkt heel groot'],
            ['De volgorde', 'De lezer moet zoeken naar de grootste'],
            ['Titel en labels', 'De lezer kijkt heen en weer naar een legenda'],
          ],
          why: 'Elke keuze lost een eigen probleem op, dus je loopt ze allemaal na.',
        },
        {
          kind: 'all',
          q: 'Welke grafieken mogen boven nul beginnen, als erbij staat waar de as begint? Kies alle juiste.',
          options: [
            'Staven met het ziekteverzuim van vijf teams',
            'Een lijn met de levertijd per week',
            'Kolommen met de omzet van zes maanden',
            'Een lijn met de kamertemperatuur per uur',
            'Staven waarin kleine verschillen anders niet opvallen',
          ],
          answers: ['Een lijn met de levertijd per week', 'Een lijn met de kamertemperatuur per uur'],
          why: 'Bij een lijn is de beweging de boodschap. Staven en kolommen beginnen bij nul, ook als de verschillen dan klein ogen: zo groot zijn ze dan.',
        },
        {
          q: 'Een grafiek heeft zes kleuren, een schaduw en een legenda eronder. Welke wijziging helpt de lezer het meest?',
          options: [
            'De legenda groter maken, zodat ze beter leesbaar is',
            'De namen bij de staven zetten en de schaduw weghalen',
            'De staven opvallender kleuren uit de huisstijl geven',
            'Er een korte uitleg van de kleuren boven zetten',
          ],
          answer: 'De namen bij de staven zetten en de schaduw weghalen',
          why: 'Met de naam bij de staaf hoeft niemand heen en weer te kijken, en de schaduw toonde geen gegevens.',
        },
        {
          q: 'Een collega wil graag een taartgrafiek gebruiken. In welk geval is dat goed te verdedigen?',
          options: [
            'Het aantal klachten in twaalf opeenvolgende maanden',
            'De leverscore van negen vestigingen naast elkaar',
            'Drie soorten klachten die samen alle klachten zijn',
            'De leverscore van twee teams die je wilt vergelijken',
          ],
          answer: 'Drie soorten klachten die samen alle klachten zijn',
          why: 'Een taart past bij een paar delen van één geheel. Verloop en losse scores zijn geen delen van een geheel.',
        },
        {
          kind: 'best',
          q: 'Een collega krijgt een onduidelijke grafiek en wil hem verbeteren. Wat is de beste eerste stap?',
          options: [
            'De staven van groot naar klein zetten, zodat de grootste opvalt',
            'De kleuren vervangen door de kleuren van de huisstijl van de klant',
            'De waarden in een tabel onder de grafiek erbij zetten',
            'Nagaan welke vraag de lezer met de grafiek wil beantwoorden',
          ],
          answer: 'Nagaan welke vraag de lezer met de grafiek wil beantwoorden',
          close: 'De staven van groot naar klein zetten, zodat de grootste opvalt',
          why: 'Zonder vraag weet je niet of de vorm klopt. Sorteren helpt, maar komt na vraag, vorm en as.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Je maakt een nieuwe grafiek en moet vier dingen kiezen. In welke volgorde beantwoord je deze vragen?',
          items: ['Welke vraag moet de grafiek beantwoorden', 'Welke vorm past bij die vraag', 'Waar begint de as bij die vorm', 'Welke titel en labels maken de getekende grafiek af'],
          why: 'De vraag bepaalt de vorm, de vorm bepaalt hoe de as moet, en de woorden komen als de rest staat.',
        },
        {
          chart: 'perf.dashboards.clean.two',
          q: 'Deze grafiek gaat morgen naar de directie. Welke wijziging doe je als eerste?',
          options: ['De twee staven bij nul laten beginnen', 'Onder de grafiek zetten waar de as begint', 'Team B bovenaan zetten, want dat is hoger', 'De as laten doorlopen tot 100 procent'],
          answer: 'De twee staven bij nul laten beginnen',
          why: 'Nu is de staaf van team B drie keer zo lang, terwijl het 86 tegen 82 is. Vanaf nul klopt de lengte. Sorteren is ook goed, maar komt na de as. Met een regel eronder of een as tot 100 blijft de staaf van B drie keer zo lang.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider laat een taartgrafiek zien met de leverscore van acht teams. Elk team heeft een eigen kleur en onderaan staat een legenda. Hij zegt: “Fris, hè? Deze gaat zo naar het maandoverleg.”',
        ask: 'Wat zeg je?',
        model: 'Hij ziet er verzorgd uit. Wat moet het overleg eruit halen: wie achterblijft? Dan zou ik staven nemen, van hoog naar laag, vanaf nul en met de naam ernaast. In de taart zijn kleine verschillen slecht te zien, en acht scores zijn samen geen geheel. Zal ik hem met dezelfde cijfers tekenen? Dan leggen we ze naast elkaar.',
        rubric: ['Vraagt welke vraag de grafiek moet beantwoorden', 'Legt uit waarom een taart hier niet past', 'Biedt een betere versie aan, met dezelfde cijfers'],
        pushback: {
          lines: ['Staven zijn zo saai, daar kijkt niemand naar.', 'De kleuren zijn van onze huisstijl, die moeten erin.'],
          model: 'Dat snap ik, het moet ook aandacht trekken. In staven zien ze in een paar tellen wie hulp nodig heeft, en daar gaat het gesprek dan over. Eén kleur uit jullie huisstijl kan prima. Laat beide versies eens aan een collega zien en vraag wie onderaan staat.',
          rubric: ['Neemt het bezwaar serieus', 'Geeft toe waar het kan, zoals bij de kleur', 'Stelt een kleine proef met een lezer voor'],
        },
      },
      sayIt: 'Leg in 45 seconden uit waarom staven bij nul beginnen en een lijn niet altijd.',
      terms: [
        { term: 'Afgekapte as', def: 'Een as die niet bij nul begint.' },
        { term: 'Taartgrafiek', def: 'Een cirkel in punten die samen één geheel vormen.' },
        { term: 'Legenda', def: 'Een los lijstje dat uitlegt welke kleur of vorm wat betekent.' },
      ],
    },
    {
      id: 'perf.dashboards.dense',
      gist: 'Kies voor weinig ruimte tussen bulletgrafiek, kleine grafieken per team en sparkline, en weet wat elk verliest.',
      title: 'Veel laten zien op weinig ruimte',
      pre: [
        {
          q: 'In een overzicht met veertig cijfers wil de lezer zien hoe elk cijfer de laatste maanden liep. Wat werkt waarschijnlijk het best?',
          options: [
            'Veertig grote lijngrafieken onder elkaar, één per cijfer',
            'Bij elk cijfer een meter met de stand van vandaag',
            'Een extra kolom met de waarde van een jaar geleden',
            'Een lijntje zo klein als een woord naast elk cijfer',
          ],
          answer: 'Een lijntje zo klein als een woord naast elk cijfer',
          why: 'Grote grafieken passen niet. Een meter of één oude waarde laat niet zien hoe het ertussen liep.',
        },
      ],
      parts: [
        {
          id: 'bullet',
          title: 'De bulletgrafiek',
          teach: [
            'Een bulletgrafiek is een smalle balk die één cijfer toont: de waarde, een streep bij het doel en op de achtergrond banden zoals slecht, matig en goed. Stephen Few ontwierp hem als vervanger van de meter.',
            'Hieronder zie je er een. De balk is werkelijk: 82 procent op tijd. De streep is doel, 90. Op de achtergrond liggen drie banden: slecht tot 75, matig van 75 tot 85, daarboven goed. De balk eindigt in de band matig en haalt de streep niet. Dus: matig, en nog niet op doel.',
          ],
          why: ['Waarde, doel en oordeel staan op één regel. Meerdere cijfers onder elkaar kosten dan weinig ruimte.', 'Met alleen het doel zie je dat je er nog niet bent. De banden zeggen hoe erg dat is.'],
          simpler: ['Denk aan een thermometer met een streepje bij de gewenste temperatuur en gekleurde zones ernaast. Je ziet de stand en meteen of dat goed is.', null],
          pictures: [{ id: 'perf.dashboards.dense.target', alt: 'Bulletgrafiek: de balk eindigt op 82 procent, in de band matig (75 tot 85), vóór de doelstreep op 90.' }],
          ask: ['r0'],
        },
        {
          id: 'multiples',
          title: 'Dezelfde grafiek per team',
          teach: [
            'Small multiples zijn dezelfde kleine grafiek, herhaald per team, op dezelfde schaal. Hieronder zes teams over twaalf weken, het deel dat op tijd was. De as begint bij 60, niet bij nul.\n\nTeam D zakt al weken weg, de andere vijf blijven op hun eigen niveau. Exacte waarden lees je slecht, en zes grafiekjes vragen op een telefoon schuiven.',
          ],
          why: ['Met dezelfde schaal mag je hoogtes vergelijken. Met zes eigen schalen ziet elk team er even heftig uit.'],
          simpler: ['Zes leerlingen die naast elkaar tegen dezelfde meetlat staan, vergelijk je direct. Krijgt elk van hen een eigen lat met andere streepjes, dan lukt dat niet meer.'],
          pictures: [{ id: 'perf.dashboards.dense.teams', alt: 'Zes kleine lijngrafieken, team A tot en met F, twaalf weken op tijd op dezelfde schaal; alleen team D daalt.' }],
          ask: ['r1'],
        },
        {
          id: 'spark',
          title: 'Trend zo klein als een woord',
          teach: [
            'Een sparkline is een lijntje ter grootte van een woord, naast een getal in een tabel of zin. Edward Tufte maakte de naam bekend. Er staat geen as bij.\n\nDenk aan de lijn van team A uit het vorige deel, zo hoog als deze letters, achter “Team A 86%”. Je ziet de richting, niet het niveau. Hoe heftig hij slingert, hangt af van de gekozen schaal.\n\nTwintig studenten geneeskunde beoordeelden lastige uitslagen met sparklines sneller dan met een tabel. Voor bedrijven bewijst dat niets.',
          ],
          why: ['In veertig regels past zo bij elk cijfer een richting, zonder dat de tabel groter wordt.'],
          simpler: ['Het is als een gezichtje achter een berichtje: je ziet in één tel de stemming, maar niet wat er allemaal precies is gebeurd.'],
          ask: ['r2'],
        },
        {
          id: 'choose',
          title: 'Kiezen',
          teach: [
            'Kies op wat de lezer moet doen. De bulletgrafiek toont nu tegen doel, maar geen verloop. Small multiples tonen verloop en vergelijken teams, maar nauwelijks precieze waarden. De sparkline toont richting, maar geen niveau.\n\nOp een telefoon passen twee kleine grafieken naast elkaar, een bulletgrafiek per regel en een sparkline in een tabelrij.',
          ],
          why: ['Elke vorm spaart ruimte door iets weg te laten. Kies je niet bewust, dan mist de lezer net wat hij nodig had.'],
          simpler: ['Een kleine tas pakken voor één nacht: er moet hoe dan ook iets thuisblijven. De vraag is alleen wat je onderweg het minst gaat missen.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een onderhoudsmanager bij een netbeheerder wil op zijn telefoon drie dingen: de levering op tijd van deze week tegen het doel, zes wijken over twaalf weken, en in een lijst van dertig soorten storingen welke kant ze op gaan.',
            ask: 'Welke vorm kies je bij elke wens, en wat verliest hij daarmee?',
            reveal: '• Deze week tegen doel: een bulletgrafiek; het verloop ziet hij niet.\n• Zes wijken: small multiples op dezelfde schaal; precieze waarden staan een klik dieper.\n• Dertig soorten: een tabel met een sparkline per regel en het getal van deze week; het niveau van vroeger ziet hij niet.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'gauge',
          title: 'Lezers die een meter gewend zijn',
          teach: [
            'Sommige lezers zijn een meter gewend en vinden balkjes vreemd. Een meter kost veel ruimte voor één getal (“Wat een goed KPI-dashboard is”).\n\nDwing niets af. Zet een paar weken de meter naast de balk, leg de balk in één zin uit en laat de lezer antwoorden op zijn eigen vraag. Blijft hij de meter nodig hebben voor één cijfer, dan is dat zijn keuze. Beloof niet dat hij straks sneller leest.',
          ],
          why: ['Wie een vertrouwde vorm ineens kwijt is, kijkt niet meer. Naast elkaar kan hij zelf zien wat hij mist.'],
          simpler: ['Een nieuwe fiets komt eerst naast de oude in de schuur: je rijdt er een paar weken op, en pas als hij bevalt, doe je de oude weg.'],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Geef me gewoon wijzerplaten, dat snapt iedereen.”',
      recall: [
        {
          q: 'Op een bulletgrafiek staat werkelijk op 71 en de doelstreep op 80. De banden: slecht tot 60, matig tot 75, daarboven goed. Wat lees je af?',
          options: ['Matig, en het doel is nog niet gehaald', 'Goed, maar het doel is nog niet gehaald', 'Matig, en lager dan de vorige week', 'Slecht, want het doel is niet gehaald'],
          answer: 'Matig, en het doel is nog niet gehaald',
          why: '71 ligt in de band matig en links van de doelstreep. Onder het doel is niet vanzelf slecht. Hoe het vorige week was, laat een bulletgrafiek niet zien.',
        },
        {
          q: 'Je maakt zes kleine grafieken, en elk team krijgt zijn eigen as. Wat gaat er dan mis bij het vergelijken?',
          options: [
            'Het verloop van een team is niet meer te zien',
            'Gelijke hoogte betekent niet meer dezelfde waarde',
            'De weken staan niet meer op volgorde in de tijd',
            'De grafieken passen niet meer op een telefoonscherm',
          ],
          answer: 'Gelijke hoogte betekent niet meer dezelfde waarde',
          why: 'Met eigen assen kan een team op 70 even hoog staan als een ander op 90.',
        },
        {
          kind: 'all',
          q: 'Naast een teamnaam staat een sparkline: een heel klein lijntje met het cijfer van de laatste weken, zonder as en zonder getallen. Wat kun je er wel uit halen? Kies alle juiste.',
          options: [
            'Of de lijn de laatste weken steeg of daalde',
            'Of het cijfer meer dan vijf punten schommelde',
            'Of de laatste week hoger lag dan de eerste',
            'Of het team nu boven of onder het doel zit',
            'Hoeveel punten het team scoort ten opzichte van een ander team',
          ],
          answers: ['Of de lijn de laatste weken steeg of daalde', 'Of de laatste week hoger lag dan de eerste'],
          why: 'Richting zie je. Hoe groot de schommelingen zijn, waar het doel ligt en hoe anderen scoren, zie je pas met een as of een getal.',
        },
        {
          kind: 'match',
          q: 'Voor een rapport kies je bij vier wensen een weergave. Welke vorm past bij welke wens?',
          pairs: [
            ['Eén cijfer beoordelen tegen doel en grenzen', 'Een bulletgrafiek: één balk met een streep en gekleurde vakken'],
            ['Zien welk van acht depots langzaam wegzakt', 'Small multiples: dezelfde kleine grafiek, één per groep'],
            ['In een lopende zin tonen dat de omzet stijgt', 'Sparklines: piepkleine lijntjes zonder assen'],
            ['De precieze waarde van één week nazoeken', 'Een tabel: rijen en kolommen met getallen'],
          ],
          why: 'Elke vorm bewaart precies dat onderdeel dat de wens nodig heeft.',
        },
        {
          kind: 'best',
          q: 'In een rapport heb je ronde meters, zoals in een auto, vervangen door smalle balken met een doelstreep. Een productieleider zegt: “Die balkjes snap ik niet, geef me mijn meters terug.” Wat is de beste reactie?',
          options: [
            '“Ik leg je even uit hoe je zo’n balk leest, dan kom je er wel uit.”',
            '“Prima, ik zet de meters terug en dan laten we de balken vallen.”',
            '“Ik zet ze een paar weken naast elkaar. Vertel me wat jij eruit leest.”',
            '“Uit onderzoek blijkt dat meters niet werken, dus het is even wennen.”',
          ],
          answer: '“Ik zet ze een paar weken naast elkaar. Vertel me wat jij eruit leest.”',
          why: 'Zo kan hij met zijn eigen vraag vergelijken en zelf kiezen. Uitleg hoort erbij, maar met uitleg alleen is hij zijn meter kwijt zonder te zien wat hij ervoor terugkrijgt.',
          close: '“Ik leg je even uit hoe je zo’n balk leest, dan kom je er wel uit.”',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.dense.four',
          q: 'Vier teams, tien weken, de assen beginnen bij 60. Je kunt bij één team gaan kijken. Welk team zakt gestaag weg?',
          options: ['A', 'B', 'C', 'D'],
          answer: 'C',
          why: 'C daalt week na week. B is laag maar blijft gelijk, A schommelt en D zit hoog.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een afdelingshoofd wil op zijn telefoon de levering op tijd van zes teams zien, over twaalf weken. Hij zegt: “Zet ze alle zes in één grafiek, met zes kleuren.”',
        ask: 'Wat zeg je?',
        model: 'Op je telefoon lopen zes lijnen door elkaar en zie je niet wie zakt. Ik stel zes kleine grafieken voor, allemaal op dezelfde schaal. Je kunt de teams dan nog steeds vergelijken, en een daling valt meteen op. Precieze waarden zet ik een klik dieper.',
        rubric: ['Noemt het probleem op een telefoon', 'Stelt kleine grafieken op dezelfde schaal voor', 'Zegt wat er verloren gaat en waar dat blijft'],
        pushback: {
          lines: ['Dan moet ik schuiven. Ik wil alles in één keer zien.', 'Het ziet er zo wel erg klein uit.'],
          model: 'Dat begrijp ik. Schuiven is de prijs voor leesbare lijnen. Als je maar een paar teams per keer volgt, kunnen we de twee die het meeste veranderen bovenaan zetten. Wil je dat een week proberen en dan beslissen?',
          rubric: ['Erkent het bezwaar', 'Noemt de prijs eerlijk', 'Stelt een proef voor'],
        },
      },
      sayIt: 'Leg in 45 seconden uit wat een sparkline verliest ten opzichte van een kleine grafiek.',
      terms: [
        { term: 'Bulletgrafiek', def: 'Een smalle balk met de waarde, een doelstreep en banden voor hoe goed het is.' },
        { term: 'Small multiples', def: 'Dezelfde kleine grafiek herhaald per groep, op dezelfde schaal.' },
        { term: 'Sparkline', def: 'Een lijntje ter grootte van een woord, zonder as, dat de vorm van een verloop toont.' },
      ],
    },
    {
      id: 'perf.dashboards.mislead',
      gist: 'Kijk bij een grafiek van een ander naar de as, een tweede as, de periode en weggelaten groepen, en geef een betere versie terug.',
      title: 'Grafieken die misleiden',
      pre: [
        {
          q: 'Een klant toont een grafiek die een verkeerd beeld geeft. Waar ga je in eerste instantie van uit?',
          options: [
            'Dat de klant zijn cijfers met opzet mooier wil maken',
            'Dat het zonder opzet kan zijn en toch anders moet',
            'Dat een verkeerd beeld niet erg is als de cijfers kloppen',
            'Dat de cijfers eronder waarschijnlijk niet kloppen',
          ],
          answer: 'Dat het zonder opzet kan zijn en toch anders moet',
          why: 'Een standaardinstelling of een gekozen uitsnede is zo gemaakt. Het beeld klopt dan niet, ook zonder kwade bedoeling.',
        },
      ],
      parts: [
        {
          id: 'axis',
          title: 'De as',
          teach: [
            'Hier staan dezelfde cijfers twee keer: twee leveranciers, 72 en 75 procent op tijd. Fout: de as begint bij 70. Goed: vanaf nul.\n\nIn de foute grafiek is de staaf van B ongeveer tweeënhalf keer zo lang als die van A. Het echte verschil is 3 punten. Kijk bij staven dus eerst waar de as begint.',
          ],
          why: ['De lengte is de boodschap. Een afgekapte as verandert die boodschap, ook als elk getal klopt.'],
          simpler: ['Fotografeer twee mensen die bijna even lang zijn en snijd de foto af bij hun schouders. Dan lijkt de een opeens een stuk groter dan de ander.'],
          pictures: [{ id: 'perf.dashboards.mislead.axis', alt: 'Twee staafgrafieken van 72 en 75 procent: de eerste met een as vanaf 70, de tweede vanaf nul.' }],
          ask: ['r0'],
        },
        {
          id: 'twoaxes',
          title: 'Twee assen',
          teach: [
            'Een grafiek met een tweede as rechts legt twee cijfers over elkaar. De maker kiest beide schalen, en daarmee of de lijnen samen lijken te lopen. Op de volgende kaart zie je hoe dat werkt.',
            'Boven liggen overuren en storingen over elkaar. Het lijntje boven elke as laat zien welke lijn daar hoort: links de overuren, van 100 tot 200, rechts de storingen, van 29 tot 34. De lijnen lijken samen op te lopen.\n\nDaaronder staan dezelfde cijfers, elk vanaf nul. De storingen zijn nu bijna vlak: van 30 naar 33, een tiende erbij. De overuren gingen van 120 naar 180, de helft erbij. Geef dus elk cijfer een eigen paneel, vanaf nul.',
          ],
          why: ['In de praktijk lezen mensen lijnen die samen oplopen al snel als oorzaak en gevolg. Daar zegt de tekening niets over.', 'De storingen zijn twee keer dezelfde getallen. Alleen de schaal maakt de lijn steil of vlak.'],
          simpler: ['Leg twee kaarten over elkaar die elk op een andere schaal zijn getekend. Door de een groter of kleiner te maken, laat je bijna elke weg samenvallen.', null],
          pictures: [{ id: 'perf.dashboards.mislead.measures', alt: 'Drie lijngrafieken: overuren en storingen lopen met twee afgekapte assen bijna gelijk op; vanaf nul stijgen de overuren duidelijk en zijn de storingen bijna vlak.' }],
          ask: ['r1'],
        },
        {
          id: 'period',
          title: 'Wat er buiten beeld blijft',
          teach: [
            'Elke grafiek toont een uitsnede. Begint hij op een piek, dan zie je een daling; begint hij in een dal, dan zie je groei. Vraag daarom waarom de grafiek daar begint en wat er ervoor was.\n\nLet ook op wie ontbreekt. Als een vestiging, een ploeg of een productgroep is weggelaten, kan het totaal er heel anders uitzien. Zet erbij wat ontbreekt en waarom.',
          ],
          why: ['De uitsnede bepaalt wat de lezer ziet, en hij weet niet wat hij niet ziet.'],
          simpler: ['Een vakantiefoto waarop de bouwput naast het hotel net buiten beeld valt: niets is nagemaakt, en toch krijg je een verkeerd idee van de plek.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'warning',
          title: 'Waarom waarschuwen niet genoeg is',
          teach: [
            'Een zinnetje “let op, de as begint niet bij nul” is bij staven te weinig. In vijf proeven van Yang en anderen (2021) zagen mensen bij afgekapte staven een groter verschil. Uitleg vooraf maakte dat effect kleiner, maar het verdween niet.\n\nDaarom verander je bij staven de grafiek zelf. Bij een lijn is de afspraak losser: die mag hoger beginnen, als je het erbij zegt. Maar ook daar oogt het verschil groter, bleek uit proeven van Correll en anderen (2020). Noem dus altijd de getallen.',
          ],
          why: ['Het oog ziet de lengte eerder dan de lezer de voetnoot leest, en het beeld blijft hangen.'],
          simpler: ['Zet een bordje bij een gezichtsbedrog met de tekst dat het niet klopt, en je ziet het nog steeds. Alleen een andere tekening helpt.'],
          ask: ['r3'],
        },
        {
          id: 'better',
          title: 'Een betere versie teruggeven',
          teach: [
            'Geef de maker een gecorrigeerde versie naast het origineel, met dezelfde cijfers en één zin over wat je veranderde. Vraag eerst wat hij wilde laten zien: vaak is er een echte boodschap die je zo eerlijk kunt tonen.\n\nHoe je dat gesprek voert, leer je in “De vergelijking die de directie maakt”. Houdt de maker vast en hangt er een besluit aan, ga dan naar je eigen projectleider.',
          ],
          why: ['Kritiek zonder alternatief laat de maker met een probleem zitten. Een betere versie kan hij meteen gebruiken.'],
          simpler: ['Wijs je een collega op een spelfout, dan is hij meer geholpen met het goede woord erbij dan met alleen een rode streep eronder.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een teamleider kwaliteit laat de directie staven zien van de afkeur op drie productielijnen: 4, 5 en 4 procent, met een as vanaf 3 en de titel “Afkeur op orde”. Lijn 4, met 12 procent, staat er niet bij.',
            ask: 'Wat vraag je eerst, en wat geef je terug?',
            reveal: 'Vraag eerst wat hij wil zeggen en waarom lijn 4 ontbreekt; misschien is daar een reden voor. Geef daarna vier staven terug, vanaf nul en van hoog naar laag, met dezelfde cijfers. De titel wordt bijvoorbeeld “Drie lijnen rond 4 procent, lijn 4 op 12”. Is er een goede reden om lijn 4 weg te laten, dan staat die erbij.',
          },
          ask: ['r4', 'r5'],
        },
      ],
      said: 'Wat je hoort bij de klant: “De cijfers kloppen toch, dus wat is het probleem?”',
      recall: [
        {
          q: 'Op een dia staan staven van 48 en 52, met de getallen erbij. De as begint bij 45. De maker zegt: “Iedereen kan de getallen toch lezen?” Wat zeg je?',
          options: [
            '“De getallen kloppen, maar de tweede staaf is ruim twee keer zo lang.”',
            '“Dan is het goed, want met de getallen erbij vergist niemand zich.”',
            '“Haal de getallen dan weg, want ze leiden af van de staven zelf.”',
            '“Dan is er niets mis, want het verschil is ook echt vier punten.”',
          ],
          answer: '“De getallen kloppen, maar de tweede staaf is ruim twee keer zo lang.”',
          why: 'Vanaf 45 is de ene staaf 3 lang en de andere 7. De lezer ziet eerst de lengte. Juiste getallen erbij maken het beeld niet eerlijk.',
        },
        {
          q: 'Twee lijnen met elk een eigen as lijken precies samen te lopen. Wat kun je daaruit afleiden?',
          options: [
            'Dat het ene cijfer het andere in beweging zet',
            'Weinig, omdat de maker beide schalen zelf koos',
            'Dat beide cijfers in dezelfde verhouding stijgen',
            'Dat beide cijfers uit hetzelfde systeem komen',
          ],
          answer: 'Weinig, omdat de maker beide schalen zelf koos',
          why: 'Met een andere schaal lopen dezelfde gegevens uit elkaar. Samenvallen kan dus een keuze van de schaal zijn.',
        },
        {
          kind: 'all',
          q: 'Een collega toont een grafiek die pas in maart begint en daalt. Met welke vragen ga je na of het beeld eerlijk is? Kies alle juiste.',
          options: [
            'Waarom begint de grafiek juist in die maand?',
            'Hoe houden we deze daling de rest van het jaar vast?',
            'Hoe zag het eruit in de maanden ervoor?',
            'Welk team heeft deze daling voor elkaar gekregen?',
            'Zijn er groepen of vestigingen weggelaten?',
          ],
          answers: ['Waarom begint de grafiek juist in die maand?', 'Hoe zag het eruit in de maanden ervoor?', 'Zijn er groepen of vestigingen weggelaten?'],
          why: 'Startmaand, voorgeschiedenis en wie ontbreekt bepalen wat de lezer ziet. De andere twee vragen nemen al aan dat de daling echt is.',
        },
        {
          q: 'Een collega laat zijn staven met een as vanaf 60 staan. Vóór het overleg legt hij uit wat zo’n as met het beeld doet. Is dat genoeg?',
          options: [
            'Ja, want na de uitleg schat iedereen het verschil goed in',
            'Ja, zolang hij het ook nog onder de grafiek zet',
            'Nee, het verschil lijkt dan nog steeds te groot',
            'Nee, door de uitleg lijkt het verschil juist groter',
          ],
          answer: 'Nee, het verschil lijkt dan nog steeds te groot',
          why: 'Uitleg maakte het effect in proeven kleiner, maar het bleef bestaan. Wat de lezer ziet, verander je met een andere tekening.',
        },
        {
          kind: 'best',
          q: 'Een leidinggevende heeft een grafiek gemaakt die misleidt. Wat is je beste eerste stap?',
          options: [
            'Hem onder vier ogen uitleggen waarom de grafiek niet klopt',
            'In het overleg zelf jouw versie tonen in plaats van de zijne',
            'De grafiek laten staan, want de cijfers op zich kloppen',
            'Vragen wat hij wil laten zien en daarna een betere versie tonen',
          ],
          answer: 'Vragen wat hij wil laten zien en daarna een betere versie tonen',
          close: 'Hem onder vier ogen uitleggen waarom de grafiek niet klopt',
          why: 'Zijn boodschap is het uitgangspunt van een betere versie. Alleen de fout benoemen laat hem zonder alternatief.',
        },
        {
          kind: 'match',
          q: 'Van collega’s krijg je vier grafieken die een verkeerd beeld geven. Koppel elke fout aan de verbeterde versie die je teruggeeft.',
          pairs: [
            ['Staven met een as vanaf 70', 'Staven die bij nul beginnen'],
            ['Twee assen over elkaar heen', 'Twee panelen met elk een schaal'],
            ['Een startmaand op de piek', 'Het hele jaar in beeld'],
            ['Een vestiging die ontbreekt', 'Het hele bedrijf, of een regel over wie je weglaat'],
          ],
          why: 'Elke fout heeft een eigen reparatie, met dezelfde cijfers.',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.mislead.year',
          q: 'Een collega wil alleen maart tot en met juni tonen met de titel “Klachten dalen”. Wat zeg je, met het hele jaar voor je?',
          options: [
            '“Maart was een piek. Over het jaar zie ik geen echte daling.”',
            '“Klopt, na maart gaat het omlaag, dus die titel kan zo.”',
            '“Begin in januari, dan kan de titel gewoon blijven staan.”',
            '“Zet eronder dat je in maart begint, dan klopt het wel.”',
          ],
          answer: '“Maart was een piek. Over het jaar zie ik geen echte daling.”',
          why: 'Buiten maart en april liggen de maanden rond de 21. De daling komt door de gekozen start. Van januari tot en met juni zie je ook geen daling: 18 en 19. Een regel eronder maakt de titel niet waar.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider onderhoud heeft voor de directie een grafiek met twee assen gemaakt: overuren van 200 naar 260 per maand, storingen van 50 naar 52. De lijnen vallen bijna samen. “Zie je wel,” zegt hij, “overwerk geeft storingen.” Je projectleider vraagt jou het eerst met hem te bespreken.',
        ask: 'Wat zeg je?',
        model: 'Dat het overwerk oploopt, is belangrijk: 60 uur per maand erbij. De storingen gingen van 50 naar 52. Dat ze samen lijken te lopen, komt door de twee schalen. Wat wil je dat de directie besluit? Ik kan ze met dezelfde cijfers in twee panelen zetten, vanaf nul. Dan leggen we die naast jouw versie.',
        rubric: ['Erkent wat er klopt: het overwerk loopt op', 'Legt uit dat de twee schalen de lijnen samen laten lopen', 'Vraagt wat hij wil bereiken en biedt een betere versie aan'],
        pushback: {
          lines: ['Maar zo zie je het verband niet meer.', 'De directie wil één grafiek, geen twee.'],
          model: 'Het verband kan er zijn, alleen toont deze tekening het niet. We kunnen nagaan of er in drukke weken echt meer storingen waren. Twee panelen passen op één dia. Laat hem vóór de vergadering ook aan mijn projectleider zien; daarna vertel jij je verhaal over het overwerk zelf aan de directie.',
          rubric: ['Sluit het verband niet uit, maar noemt het niet bewezen', 'Betrekt de projectleider vóór de directie', 'Laat het verhaal bij de maker'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een waarschuwing onder een afgekapte grafiek niet genoeg is.',
      terms: [
        { term: 'Tweede as', def: 'Een extra schaal rechts, voor een tweede cijfer in dezelfde grafiek.' },
        { term: 'Uitsnede', def: 'De periode en de groepen die een grafiek toont.' },
      ],
    },
  ],
};

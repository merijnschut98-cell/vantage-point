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
            'Een grafiek beantwoordt een vraag. Kies eerst de vraag, daarna pas de vorm.\n\nWil je weten hoe iets loopt, omhoog, omlaag of gelijk? Neem een lijn. Links staat vroeger, rechts later, hoger is meer. De punten horen bij elkaar in de tijd, daarom mag de lijn ze verbinden.\n\nTussen losse teams of landen loopt niets. Daar trek je geen lijn.',
          ],
          why: ['Een lijn laat het oog een richting volgen. Met losse dingen op een rij zie je een richting die niet bestaat.'],
          simpler: ['Denk aan de kaart van een wandeling: de stippen horen aan elkaar omdat je van de een naar de ander liep. Tussen twee verschillende wandelingen teken je geen pad.'],
          ask: ['r0'],
        },
        {
          id: 'bars',
          title: 'Staven om te vergelijken',
          teach: [
            'Wil je weten wat groter is, neem dan staven: de langste staaf is de grootste. Staan er namen bij, zoals teams, dan liggen de staven, zodat de naam ernaast past. Staan er maanden bij, dan staan ze rechtop (kolommen).',
            'Hieronder dezelfde cijfers twee keer: storingsmeldingen in twee districten, januari tot en met juni. Gevuld is Noord, omlijnd is Zuid. In de lijn zie je dat Noord oploopt, van 14 naar 26, en dat Zuid rond de 22 blijft. In de kolommen zie je per maand wie meer had. In april is dat Noord, met 21 tegen 20.',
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
            'Soms wil je niet zien hoe het loopt, maar weten wat er staat. Hoeveel meldingen had Zuid in mei? Dat zoek je op in een tabel.\n\nEen tabel is sterk in exacte waarden en zwak in patronen: de lezer moet de getallen zelf naast elkaar leggen. Zet er daarom niet meer in dan iemand echt opzoekt.',
          ],
          why: ['Uit een staaf of punt lees je een waarde alleen ongeveer. Wie er iets mee moet, zoals een bedrag overnemen, heeft het getal nodig.'],
          simpler: ['Een dienstregeling is een tabel. Je kijkt niet of de bussen vaker gaan, je zoekt de tijd van jouw bus.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een netbeheerder telt per maand de meldingen. Noord: jan 14, feb 16, mrt 19, apr 21, mei 24, jun 26. Zuid: 22, 21, 23, 20, 22, 21. In de tabel staan per maand beide getallen.\n\nDrie vragen, drie vormen. Loopt Noord op? De lijn. Wie had in april meer? De kolommen. Hoeveel had Zuid precies in mei? De tabel: 22.',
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
          simpler: ['Als de dokter zegt hoe warm je bent, heb je daar pas iets aan als je ook weet wat gewoon is. Met dat cijfer op een scherm gaat het net zo.'],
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
            'Welk getal stond er in de tabel bij teller 12 op 3 maart?',
          ],
          answers: ['Welk bedrag staat er bij klant Jansen nog open, op de euro?', 'Welke leverdatum is afgesproken voor order 4711?', 'Welk getal stond er in de tabel bij teller 12 op 3 maart?'],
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
          why: 'Alleen in grafiek B staan de districten naast elkaar. A en C tonen maanden en D toont soorten onderdelen.',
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
            'Mensen vergelijken plaatsen en lengtes langs dezelfde lijn beter dan hoeken en oppervlakten. Dat bleek uit proeven van Cleveland en McGill (1984). Een staaf gebruikt lengte, een taartpunt een hoek, een grote en een kleine cirkel een oppervlak.\n\nDaarom zijn staven of punten op een gedeelde as een veilige eerste keuze als iemand kleine verschillen moet zien.',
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
            'Zet staven van groot naar klein, tenzij de namen een vaste volgorde hebben, zoals maanden.\n\nStaven beginnen bij nul, want de lengte is de boodschap. Kap je de as af, dan klopt de lengte niet meer.\n\nEen lijn mag hoger beginnen als de beweging de boodschap is. Dan staan de aswaarden erbij en zeg je dat de as niet bij nul begint.',
          ],
          why: ['Bij staven leest de lezer de lengte, bij een lijn de richting. Daarom geldt de nulregel voor staven en niet zo streng voor een lijn.'],
          simpler: ['Zaag van twee planken hetzelfde stuk van de onderkant en de kleine lijkt opeens veel kleiner. Zo doet een afgekapte as het ook.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'labels',
          title: 'Labels en minder versiering',
          teach: [
            'Zet de naam bij de staaf of de lijn en de waarde er vlakbij. Een losse legenda laat de lezer heen en weer kijken.\n\nHaal weg wat geen gegevens toont: 3D, schaduwen, plaatjes, zware lijnen. 3D voegt niets toe en kost in proeven een beetje nauwkeurigheid. Meer hierover staat bij “Wat een goed KPI-dashboard is”.\n\nDe titel zegt waar de grafiek over gaat, of wat de boodschap is.',
          ],
          why: ['Elk ding dat niets toevoegt, vraagt toch aandacht. De lezer heeft die voor de cijfers nodig.'],
          simpler: ['Op een verkeersbord staat de plaatsnaam en de pijl, geen krul eromheen. Daarom kun je het ook lezen terwijl je er met de auto langs rijdt.'],
          ask: ['r3'],
        },
        {
          id: 'pie',
          title: 'Wanneer een taart mag',
          teach: [
            'Een taart kan, als het om een paar delen van één geheel gaat, bijvoorbeeld drie soorten klachten die samen alle klachten zijn.\n\nIn proeven van Spence en Lewandowsky (1991) deden taarten en staven dan weinig voor elkaar onder, en beide deden het beter dan een tabel.\n\nBij veel delen, bij verloop over tijd of bij het vergelijken van teams kies je staven of een lijn.',
          ],
          why: ['Een taart laat meteen zien dat de delen samen het geheel zijn. Kleine verschillen tussen punten zijn slecht te zien.'],
          simpler: ['Een pizza in drie stukken snap je meteen. In twaalf stukken van ongeveer gelijke grootte weet niemand welke de grootste is.'],
          ask: ['r4'],
        },
        {
          id: 'beforeafter',
          title: 'Voor en na',
          teach: [
            'Zie hieronder dezelfde zes waarden, het deel van de orders op tijd per productgroep. Voor: de groepen door elkaar en de as vanaf 60. Na: van hoog naar laag en vanaf nul.\n\nIn de voor-grafiek lijkt de staaf van assen ongeveer vijf keer zo lang als die van motoren. In werkelijkheid is het 91 tegen 66 procent.',
          ],
          why: ['Wie voor en na naast elkaar ziet, begrijpt wat een keuze doet. Dat overtuigt meer dan uitleg.'],
          simpler: ['Het is als een kamer voor en na het opruimen: er ligt precies hetzelfde in, en toch vind je nu in een paar tellen wat je zoekt.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant wil weten welke productgroep het vaakst te laat is. De vraag: welke groep levert het minst op tijd? De vorm: liggende staven. De as: vanaf nul. De volgorde: van hoog naar laag, dus motoren met 66 onderaan. Titel en labels: “Op tijd per productgroep”, met de namen bij de staven en zonder losse legenda.',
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
          q: 'Koppel elke keuze aan de fout die je ermee voorkomt.',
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
          q: 'Zet de keuzes voor een nieuwe grafiek in de volgorde van de les.',
          items: ['Welke vraag beantwoordt hij', 'Welke vorm past daarbij', 'Waar begint de as', 'Welke titel en labels horen erbij'],
          why: 'De vraag bepaalt de vorm, de vorm bepaalt hoe de as moet, en de woorden komen als de rest staat.',
        },
        {
          chart: 'perf.dashboards.clean.two',
          q: 'Deze grafiek gaat morgen naar de directie. Welke wijziging doe je als eerste?',
          options: [
            'De twee staven bij nul laten beginnen',
            'Een waarschuwing onder de grafiek zetten',
            'De twee staven dezelfde kleur geven',
            'Vooral het beste team in beeld brengen',
          ],
          answer: 'De twee staven bij nul laten beginnen',
          why: 'Nu lijkt team B drie keer zo goed, terwijl het 86 tegen 82 is. Vanaf nul klopt de lengte weer.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider laat een grafiek zien: zes productgroepen met het percentage op tijd, in willekeurige volgorde en met een as vanaf 60. Hij zegt: “Kijk, motoren doen het vijf keer zo slecht als assen.” Assen staat op 91, motoren op 66.',
        ask: 'Wat zeg je?',
        model: 'Motoren lopen zeker achter: 66 tegen 91, dat zijn 25 punten. Vijf keer zo slecht is het niet; dat komt doordat de as bij 60 begint. Zal ik hem vanaf nul tekenen en de groepen op volgorde zetten? Dan ziet iedereen wat het verschil is.',
        rubric: ['Erkent het echte verschil', 'Legt uit dat de as het verschil uitrekt', 'Biedt een betere versie aan'],
        pushback: {
          lines: ['Met nul erbij zie je het verschil bijna niet meer.', 'Zo doen we het hier al jaren.'],
          model: 'Het verschil blijft goed zichtbaar, 25 punten is veel. Het lijkt alleen niet meer groter dan het is. Zullen we beide naast elkaar leggen, dan zie je zelf wat de as met het beeld doet?',
          rubric: ['Weerlegt met de cijfers zonder te drammen', 'Laat de grafieken naast elkaar zien', 'Laat de teamleider mee kijken'],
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
          q: 'In een overzicht met veertig cijfers wil de lezer zien welke kant elk cijfer op gaat. Wat werkt waarschijnlijk het best?',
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
            'Hieronder de kern: de staaf is werkelijk, de streep is doel. De banden ontbreken in deze tekening: onder 75 procent is slecht, van 75 tot 85 matig, vanaf 85 goed. Werkelijk is 82 en doel is 90, dus matig en nog niet op doel.',
          ],
          why: ['Waarde, doel en oordeel staan op één regel. Meerdere cijfers onder elkaar kosten dan weinig ruimte.', 'Zonder de banden zie je wel de afstand tot het doel, maar niet hoe erg die is.'],
          simpler: ['Denk aan een thermometer met een streepje bij de gewenste temperatuur en gekleurde zones ernaast. Je ziet de stand en meteen of dat goed is.', null],
          pictures: [{ id: 'perf.dashboards.dense.target', alt: 'Eén liggende staaf voor deze week op 82 procent met een doellijn bij 90 procent.' }],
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
            'Een sparkline is een lijntje ter grootte van een woord, naast een getal in een tabel of zin. Edward Tufte maakte de naam bekend. Er staat geen as en geen cijfer bij.\n\nStel je een regel voor: “Team A 84%” met daarachter een lijntje van twaalf weken. Je ziet de vorm, niet het niveau. Of het helpt, is vooral ervaring; wij vonden geen proef.',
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
            reveal: 'Deze week tegen doel: een bulletgrafiek; het verloop ziet hij niet. Zes wijken: small multiples op dezelfde schaal; precieze waarden staan een klik dieper. Dertig soorten: een tabel met een sparkline per regel en het getal van deze week; het niveau van vroeger ziet hij niet.',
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
          q: 'Een teamleider vraagt of 82 procent op tijd genoeg is. Welke toevoeging maakt een bulletgrafiek compleet?',
          options: [
            'Een streep bij het doel en banden voor slecht, matig en goed',
            'Een lijntje van de afgelopen twaalf weken naast het cijfer',
            'Een tweede balk met het gemiddelde van de andere teams',
            'Een groot cijfer met een gekleurde cirkel voor goed of slecht',
          ],
          answer: 'Een streep bij het doel en banden voor slecht, matig en goed',
          why: 'De vraag is of het genoeg is. Doel en banden geven dat oordeel. Het verloop en een vergelijking beantwoorden andere vragen.',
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
          q: 'Een sparkline staat zonder as naast een teamnaam. Wat kun je er wel uit halen? Kies alle juiste.',
          options: [
            'Of de lijn de laatste weken steeg of daalde',
            'Hoeveel procent de derde week was',
            'Of het verloop rustig was of erg grillig',
            'Of het team nu boven of onder het doel zit',
            'Hoeveel punten het team scoort ten opzichte van een ander team',
          ],
          answers: ['Of de lijn de laatste weken steeg of daalde', 'Of het verloop rustig was of erg grillig'],
          why: 'Vorm en richting zie je. Waarden, doel en vergelijking met anderen vragen een as of een getal.',
        },
        {
          kind: 'match',
          q: 'Koppel elke wens aan de vorm die er het minste voor verliest.',
          pairs: [
            ['Eén cijfer beoordelen tegen doel en grenzen', 'Een bulletgrafiek'],
            ['Zes teams over twaalf weken vergelijken', 'Small multiples'],
            ['De richting van veertig cijfers in een tabel', 'Sparklines'],
            ['De precieze waarde van één week nazoeken', 'Een tabel'],
          ],
          why: 'Elke vorm bewaart precies dat onderdeel dat de wens nodig heeft.',
        },
        {
          kind: 'best',
          q: 'Een productieleider zegt: “Die balkjes snap ik niet, geef me mijn meters terug.” Wat is de beste reactie?',
          options: [
            '“Een balk kost minder ruimte, dus we houden de balk erin.”',
            '“Prima, ik zet de meters terug en we hebben het er niet meer over.”',
            '“Zet ze een paar weken naast elkaar. Wat lees jij eruit?”',
            '“Uit onderzoek blijkt dat meters niet werken, dus even wennen.”',
          ],
          answer: '“Zet ze een paar weken naast elkaar. Wat lees jij eruit?”',
          close: '“Een balk kost minder ruimte, dus we houden de balk erin.”',
          why: 'Zo leert hij de balk kennen met zijn eigen vraag. Uitleg over ruimte klopt, maar overtuigt niet wie hem niet kan lezen.',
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
        model: 'Op je telefoon lopen zes lijnen door elkaar en zie je niet wie zakt. Ik stel zes kleine grafieken voor, allemaal op dezelfde schaal. Dan vergelijk je de teams toch, en valt een daling meteen op. Precieze waarden zet ik een klik dieper.',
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
            'Hier staan dezelfde cijfers twee keer: twee leveranciers, 72 en 75 procent op tijd. Voor, de fout: de as begint bij 70. Beter: vanaf nul.\n\nIn de voor-grafiek is de staaf van B ongeveer tweeënhalf keer zo lang als die van A. Het echte verschil is 3 punten. Kijk bij staven dus eerst waar de as begint.',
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
            'Een grafiek met een tweede as rechts legt twee cijfers over elkaar. De maker kiest beide schalen, en daarmee of de lijnen samen lijken te lopen. Zet de uren van 120 tot 180 links en de storingen van 30 tot 33 rechts, en beide lijnen gaan van onder naar boven.',
            'Hieronder de eerlijke vorm: overuren en storingen elk in een eigen paneel, vanaf nul. De overuren stijgen van 120 naar 180, de helft erbij. De storingen gaan van 30 naar 33, een tiende erbij.',
          ],
          why: ['Lijnen die samen lijken te lopen, lezen mensen snel als oorzaak en gevolg. Daar zegt de tekening niets over.', 'In twee panelen ziet de lezer hoeveel elk cijfer echt veranderde.'],
          simpler: ['Leg twee kaarten over elkaar die elk op een andere schaal zijn getekend. Door de een groter of kleiner te maken, laat je bijna elke weg samenvallen.', null],
          pictures: [{ id: 'perf.dashboards.mislead.measures', alt: 'Twee panelen onder elkaar: overuren per maand die duidelijk stijgen en storingen per maand die bijna gelijk blijven.' }],
          ask: ['r1'],
        },
        {
          id: 'period',
          title: 'De gekozen periode',
          teach: [
            'Een grafiek die op een piek begint, laat een daling zien. Begint hij in een dal, dan zie je groei. Vraag daarom waarom de grafiek daar begint en wat er ervoor was.\n\nLet ook op wie ontbreekt. Als een vestiging, een ploeg of een productgroep is weggelaten, kan het totaal er heel anders uitzien. Zet erbij wat ontbreekt en waarom.',
          ],
          why: ['De uitsnede bepaalt wat de lezer ziet, en hij weet niet wat hij niet ziet.'],
          simpler: ['Een vakantiefoto waarop de bouwput naast het hotel net buiten beeld valt: niets is nagemaakt, en toch krijg je een verkeerd idee van de plek.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'warning',
          title: 'Waarom waarschuwen niet genoeg is',
          teach: [
            'Een zinnetje “let op, de as begint niet bij nul” helpt weinig bij staven. In vijf proeven van Yang en anderen (2021) zagen mensen afgekapte staven als een groter verschil, ook nadat ze uitleg over dat effect hadden gekregen.\n\nDaarom verander je bij staven de grafiek zelf. Bij een lijn mag de as hoger beginnen, als dat erbij staat.',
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
            text: 'Verzonnen voorbeeld. Een teamleider kwaliteit laat de directie staven zien van de afkeur op drie lijnen: 4, 5 en 4 procent, met een as vanaf 3 en de titel “Afkeur op orde”. Lijn 4, met 12 procent, staat er niet bij.',
            ask: 'Wat vraag je eerst, en wat geef je terug?',
            reveal: 'Vraag eerst wat hij wil zeggen en waarom lijn 4 ontbreekt; misschien is daar een reden voor. Geef daarna vier staven terug, vanaf nul en van hoog naar laag, met dezelfde cijfers. De titel wordt bijvoorbeeld “Drie lijnen rond 4 procent, lijn 4 op 12”. Is er een goede reden om lijn 4 weg te laten, dan staat die erbij.',
          },
          ask: ['r4', 'r5'],
        },
      ],
      said: 'Wat je hoort bij de klant: “De cijfers kloppen toch, dus wat is het probleem?”',
      recall: [
        {
          q: 'Op een sheet staan staven van 48 en 52, op een as die bij 45 begint. Welke indruk geeft dat?',
          options: [
            'De tweede lijkt meer dan twee keer zo groot als de eerste',
            'De twee lijken ongeveer even groot, dus er is geen probleem',
            'De tweede lijkt maar een heel klein beetje groter dan de eerste',
            'De eerste lijkt groter, omdat de as niet bij nul begint',
          ],
          answer: 'De tweede lijkt meer dan twee keer zo groot als de eerste',
          why: 'Vanaf 45 is de ene staaf 3 lang en de andere 7, terwijl de waarden 48 en 52 dicht bij elkaar liggen.',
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
          q: 'Een collega toont een grafiek die pas in maart begint en daalt. Welke vragen stel je? Kies alle juiste.',
          options: [
            'Waarom begint de grafiek juist in die maand?',
            'Met welk programma is de grafiek getekend?',
            'Hoe zag het eruit in de maanden ervoor?',
            'Hoeveel decimalen staan er bij de waarden?',
            'Zijn er groepen of vestigingen weggelaten?',
          ],
          answers: ['Waarom begint de grafiek juist in die maand?', 'Hoe zag het eruit in de maanden ervoor?', 'Zijn er groepen of vestigingen weggelaten?'],
          why: 'Startmaand, voorgeschiedenis en wie ontbreekt bepalen wat de lezer ziet. Het programma en de decimalen niet.',
        },
        {
          q: 'Een collega zet onder afgekapte staven: “Let op, de as begint bij 60.” Wat stel je voor?',
          options: [
            'De tekst onder de staven groter en vet maken',
            'De grafiek zo laten, want de lezer weet van de as',
            'De staven zelf opnieuw tekenen, vanaf nul op de as',
            'De waarschuwing bij de grafiek hardop voorlezen',
          ],
          answer: 'De staven zelf opnieuw tekenen, vanaf nul op de as',
          why: 'Het oog ziet de lengte, en in proeven bleef het grotere verschil hangen, ook na uitleg. Alleen een andere grafiek lost dat op.',
        },
        {
          kind: 'best',
          q: 'Een leidinggevende heeft een grafiek gemaakt die misleidt. Wat is je beste eerste stap?',
          options: [
            'Hem uitleggen welke fout in de grafiek zit en hoe die fout heet',
            'In het overleg zelf jouw versie tonen in plaats van de zijne',
            'De grafiek laten staan, want de cijfers op zich kloppen',
            'Vragen wat hij wil laten zien en daarna een betere versie tonen',
          ],
          answer: 'Vragen wat hij wil laten zien en daarna een betere versie tonen',
          close: 'Hem uitleggen welke fout in de grafiek zit en hoe die fout heet',
          why: 'Zijn boodschap is het uitgangspunt van een betere versie. Alleen de fout benoemen laat hem zonder alternatief.',
        },
        {
          kind: 'match',
          q: 'Koppel elke fout aan wat je teruggeeft.',
          pairs: [
            ['Staven met een as vanaf 70', 'Staven die bij nul beginnen'],
            ['Twee assen over elkaar heen', 'Twee panelen met elk een schaal'],
            ['Een startmaand op de piek', 'Het hele jaar in beeld'],
            ['Een vestiging die ontbreekt', 'Alle vestigingen, of zeggen wie ontbreekt'],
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
            '“Zet de maanden tot en met mei erbij, dan is het genoeg.”',
            '“Laat de titel weg, dan kan niemand er iets van zeggen.”',
          ],
          answer: '“Maart was een piek. Over het jaar zie ik geen echte daling.”',
          why: 'Buiten maart en april liggen de maanden rond de 21. De daling vanaf maart komt door de gekozen start.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider onderhoud toont voor de directie staven van storingen: maart 48 en juni 44, met een as vanaf 40. Juni lijkt half zo lang als maart. Hij is er trots op. Je projectleider vraagt jou het met hem te bespreken.',
        ask: 'Wat zeg je?',
        model: 'Van 48 naar 44 is echt een verbetering, vier storingen minder. Wat wil je de directie laten zien? Met de as vanaf 40 lijkt juni de helft van maart, en dat is het niet. Ik teken hem vanaf nul met het getal erbij, dan staan ze naast elkaar.',
        rubric: ['Erkent de echte verbetering', 'Vraagt wat hij wil laten zien', 'Biedt een versie met as vanaf nul aan'],
        pushback: {
          lines: ['Dan ziet de directie niet meer dat het beter gaat.', 'Iedereen maakt zijn grafieken zo.'],
          model: 'Dat het beter gaat, kun je zeggen: van 48 naar 44. Wil je het verloop laten zien, dan kan een lijn hoger beginnen als we dat erbij zetten. Ik leg beide versies voor je naast elkaar, dan zie je zelf wat de as doet. Vraagt de directie door, dan sta je met de eerlijke sterker.',
          rubric: ['Houdt vast aan de eerlijke weergave', 'Noemt een lijn als alternatief met de voorwaarde', 'Laat het gesprek met de directie bij hem'],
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

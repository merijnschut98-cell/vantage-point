// perf.kpis (Nederlands), onderwerp tree (K3), DRAFT: alleen het Basis-niveau; Werkkennis, Gevorderd en Expert volgen later.
export default {
  lessons: [
    {
      id: 'perf.kpis.drivers',
      gist: 'Een driverboom zet een resultaat bovenaan en vraagt stap voor stap waar het van afhangt, tot je de oorzaken op één plaatje ziet.',
      title: 'Een driverboom in één plaatje',
      pre: [
        {
          q: 'Een netbeheerder wil de doorlooptijd van een nieuwe aansluiting verkorten: de tijd van de aanvraag van de klant tot een werkende aansluiting. Waar begin je om te zien waar de tijd zit?',
          options: ['Met een doel per ploeg, zodat iedereen sneller werkt', 'Met het snelste project als norm voor de rest', 'Met de vraag waar de doorlooptijd van afhangt', 'Met een lijst van klachten van klanten over de wachttijd'],
          answer: 'Met de vraag waar de doorlooptijd van afhangt',
          why: 'Eerst moet je zien waaruit de doorlooptijd bestaat. Een doel per ploeg of een norm van het snelste project zegt nog niet waar de tijd blijft, en klachten laten alleen zien dát het lang duurt.',
        },
      ],
      parts: [
        {
          id: 'top',
          title: 'Bovenaan een resultaat',
          teach: [
            'Een resultaat is wat je uiteindelijk wilt zien bewegen, zoals de doorlooptijd van een nieuwe aansluiting: de tijd van de aanvraag van de klant tot een werkende aansluiting. Zo’n resultaat is groot en je kunt er niet direct iets aan doen. “Sneller werken” zegt de ploeg niets.\n\nEen driverboom maakt het resultaat kleiner. Je zet het bovenaan en vraagt wat eronder zit.',
          ],
          why: [
            'Een groot resultaat heeft veel oorzaken door elkaar. Door het bovenaan te zetten en stap voor stap uit elkaar te halen, zie je welke oorzaak je kunt aanpakken.',
          ],
          simpler: [
            'Denk aan een winkelmandje met een onverwacht hoge rekening. “Het is te duur” helpt niet. Pas als je het mandje leegmaakt en per product kijkt, zie je waar het geld heen gaat.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'depends',
          title: 'Waar hangt dit van af?',
          teach: [
            'De vraag die de boom bouwt is steeds dezelfde: “waar hangt dit van af?” Voor de doorlooptijd van een aansluiting zijn er drie antwoorden: de voorbereiding, het wachten op een ploeg en het uitvoeren. Elk antwoord is een driver: iets waar het resultaat erboven van afhangt. Elke driver is een tak van de boom.\n\nDaarna stel je dezelfde vraag per tak, tot je bij iets komt waar iemand iets aan kan doen.',
            'Een goede tak voldoet aan twee eisen. De takken onder één punt overlappen niet, zodat niemand dezelfde tijd twee keer telt. En samen vertellen ze het hele verhaal: ontbreekt er een stuk, dan zit er een gat in de boom. Bij twijfel schrijf je de takken op losse briefjes en schuif je ze rond.',
          ],
          why: [
            'Dezelfde vraag steeds opnieuw stellen is genoeg om een boom te bouwen. Elk antwoord wordt een tak, en je hoeft niets te kunnen rekenen.',
            'Overlap maakt dat twee teams dezelfde tijd claimen, en een gat betekent dat je een oorzaak mist. Een boom die niet klopt wijst de verkeerde kant op.',
          ],
          simpler: [
            'Denk aan een kind dat steeds “waarom?” vraagt. Elk antwoord leidt tot een nieuwe vraag. De boom doet hetzelfde, maar dan met “waar hangt dit van af?”, tot je bij iets bent waar iemand iets aan kan doen.',
            'Denk aan het opdelen van een taart. Twee stukken mogen niet over elkaar liggen en samen moet het de hele taart zijn. Anders ontstaat er ruzie over een stuk, of ontbreekt er een.',
          ],
          ask: ['r1', 'c1', 'c2'],
        },
        {
          id: 'read',
          title: 'Een boom lezen',
          teach: [
            'Lees een boom van boven naar beneden met de vraag “waar hangt dit van af?”, en van onder naar boven met “wat verandert er bovenaan als dit beter wordt?”. De onderste takken zijn de plekken waar een team iets kan doen. In het volgende niveau, Werkkennis, geef je zo’n tak een eigenaar en een cijfer per week. Hier gaat het om de vorm.',
          ],
          why: [
            'Boven naar beneden zoekt de oorzaak, onder naar boven laat zien wat een verbetering oplevert. Samen wijzen ze waar je kunt beginnen.',
          ],
          simpler: [
            'Denk aan een routekaart met een eindbestemming bovenaan. Van boven naar beneden zie je welke wegen erheen leiden, van onder naar boven zie je welke bestemming een weg bereikt.',
          ],
          pictures: [
            {
              id: 'perf.kpis.drivers.tree',
              alt: 'Driverboom met bovenaan de doorlooptijd van een nieuwe aansluiting, daaronder voorbereiding, wachten op een ploeg en uitvoeren, elk met twee takken eronder.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder ziet dat nieuwe aansluitingen te lang duren. Bovenaan staat de doorlooptijd van een nieuwe aansluiting. Daaronder drie takken: voorbereiding, wachten op een ploeg en uitvoeren.\n\nVoorbereiding splitst in intake en ontwerp en vergunningen. Wachten op een ploeg splitst in te weinig ploegen en klussen die niet klaar zijn voor de start. Uitvoeren splitst in de klus zelf en meter plaatsen.\n\nLees de boom van onder naar boven: als meer klussen klaar zijn voor de start, hoeven ze minder vaak opnieuw te worden ingepland. Dan daalt het wachten op een ploeg en daarmee de doorlooptijd. Of dit de grootste tak is, laat pas data zien. Dat komt in het volgende niveau.',
          },
          ask: ['r2', 'r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Waar hangt dit eigenlijk van af? Laten we het eens opschrijven.”',
      recall: [
        {
          q: 'Je maakt een driverboom voor het wachten van klanten op een aansluiting. Wat zet je bovenaan?',
          options: ['De ploeg die in het veld het meeste aan het wachten kan doen', 'Het resultaat dat je wilt laten bewegen, zoals doorlooptijd', 'De oorzaak die je als eerste in het veld wilt aanpakken', 'Het doel voor volgend jaar, als één getal'],
          answer: 'Het resultaat dat je wilt laten bewegen, zoals doorlooptijd',
          why: 'De boom begint bij wat je uiteindelijk wilt zien bewegen. Een ploeg en een oorzaak horen onderin, en het doel is een getal bij het resultaat, niet het resultaat zelf.',
        },
        {
          q: 'In een boom voor de doorlooptijd staan onder “wachten op een ploeg” de takken “te weinig ploegen” en “klussen die niet klaar zijn voor de start”. Welke vraag leidde tot deze takken?',
          options: ['Wie is eigenaar van het wachten op een ploeg?', 'Hoe groot is het wachten op een ploeg in weken?', 'Waar hangt het wachten op een ploeg van af?', 'Wat kost het wachten op een ploeg per jaar?'],
          answer: 'Waar hangt het wachten op een ploeg van af?',
          why: 'Elke tak is een antwoord op “waar hangt dit van af?”. Eigenaar, omvang en kosten zijn goede vervolgvragen, maar ze leveren geen nieuwe takken.',
        },
        {
          q: 'In de boom van de aansluiting zijn “intake” en “ontwerp en vergunningen” samen de tak “voorbereiding”. Een collega voegt “vergunningen aanvragen” toe als aparte tak naast “ontwerp en vergunningen”. Wat is er mis?',
          options: ['De boom wordt te diep om nog op één pagina te kunnen passen', 'Er staat geen cijfer bij de tak, dus je kunt hem niet met data toetsen', 'De takken overlappen, dus dezelfde tijd wordt twee keer geteld', 'Er mist een eigenaar, dus niemand kan de tak aansturen'],
          answer: 'De takken overlappen, dus dezelfde tijd wordt twee keer geteld',
          why: 'Vergunningen zitten al in “ontwerp en vergunningen”, dus de tijd telt dubbel. Cijfer en eigenaar komen later, en de diepte is hier niet het probleem.',
        },
        {
          kind: 'best',
          q: 'Een teamleider vraagt waarom je een boom tekent: “We willen gewoon sneller werken.” Wat is je beste antwoord?',
          options: ['Zo zie je welke tak de meeste tijd kost en waar extra inzet loont', 'Zo zie je dat de teams samen een deel van het resultaat dragen', 'Zo kan ik per ploeg een doel zetten dat bij hun werk past', 'Zo hoef je niet te rekenen, want het plaatje zegt genoeg'],
          answer: 'Zo zie je welke tak de meeste tijd kost en waar extra inzet loont',
          close: 'Zo kan ik per ploeg een doel zetten dat bij hun werk past',
          why: 'De boom laat zien waar sneller werken effect heeft, en dat spreekt de teamleider aan. Doelen per ploeg zijn een goed vervolg, maar komen na de boom. Dat teams samen het resultaat dragen klopt, maar zegt niet waar je begint, en een plaatje vervangt het rekenen niet.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk resultaat aan een driver die eronder hangt.',
          kind: 'match',
          pairs: [
            ['Doorlooptijd van een aansluiting', 'Tijd voor ontwerp en vergunningen'],
            ['Kosten per goed stuk', 'Materiaalkosten per stuk'],
            ['Duur van een stroomstoring', 'Aanrijtijd van de storingsmonteur'],
            ['Leverbetrouwbaarheid', 'Materiaal op voorraad bij de start van de order'],
          ],
          why: 'Elke driver is een onderdeel waar het resultaat erboven van afhangt: ontwerp en vergunningen bepalen mee de doorlooptijd, materiaalkosten de kosten per goed stuk, de aanrijtijd de duur van de storing en de voorraad de levering.',
        },
        {
          q: 'Je bouwt een driverboom. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Kies het resultaat en zet het bovenaan',
            'Vraag waar het van afhangt',
            'Schrijf de antwoorden als takken eronder',
            'Stel dezelfde vraag bij elke tak',
          ],
          why: 'Je begint bij het resultaat en stelt dan steeds dezelfde vraag, tak voor tak. Wie eerst takken verzint, bouwt een boom zonder top.',
        },
        {
          q: 'Welke van deze zijn eisen aan de takken onder één punt in de boom? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De takken zijn ongeveer even groot',
            'Ze overlappen niet',
            'Er staan hooguit drie takken onder een punt',
            'Samen vertellen ze het hele verhaal',
          ],
          answers: [
            'Ze overlappen niet',
            'Samen vertellen ze het hele verhaal',
          ],
          why: 'Zonder overlap telt niemand dezelfde tijd twee keer, en zonder gat mist er geen oorzaak. Takken mogen flink verschillen in grootte, en hoeveel takken er onder een punt staan, hangt af van waar het resultaat van afhangt.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. De directeur zegt: “De aansluitingen duren te lang, zorg dat het sneller gaat.” Een ploegleider reageert: “Wij werken al zo hard als we kunnen.”',
        ask: 'Hoe help je beiden om te zien waar de tijd zit?',
        model: 'Ik teken met hen een boom op het whiteboard. Bovenaan de doorlooptijd van een nieuwe aansluiting. Dan vraag ik: waar hangt dit van af? Zo komen er drie takken: voorbereiding, wachten op een ploeg en uitvoeren. Per tak vragen we het opnieuw. Daarna kijken we samen waar de tijd het meest zit, en dat is niet vanzelf bij de ploeg.',
        rubric: [
          'Zet het resultaat bovenaan en stelt de vraag waar het van afhangt',
          'Bouwt takken die niet overlappen en samen het geheel dekken',
          'Laat zien dat het niet vanzelf aan de ploeg ligt',
        ],
        pushback: {
          lines: [
            '“Leuk plaatje, maar dat wisten we al. Wat schieten we hiermee op?”',
            '“Straks komt iemand zeggen dat mijn tak te lang duurt, terwijl ik er niets aan kan doen.”',
          ],
          model: '“De boom laat nog niet zien wat het grootste stuk is, dat doen we straks met cijfers. Nu zorgt hij dat we over dezelfde stukken praten. En de boom wijst geen schuldige aan: hij laat zien waar tijd zit, zodat we samen kunnen kijken wat je nodig hebt.”',
          rubric: [
            'Erkent dat het plaatje nog geen oplossing is',
            'Legt uit dat de boom eerst een gedeeld beeld geeft',
            'Maakt duidelijk dat het niet om schuld gaat',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit wat een driverboom is en waarom je bovenaan begint met een resultaat.',
      terms: [
        { term: 'Driverboom', def: 'Een plaatje met bovenaan een resultaat en daaronder, stap voor stap, waar het van afhangt.' },
        { term: 'Driver', def: 'Iets waar het resultaat erboven van afhangt; elke driver is een tak van de boom.' },
        { term: 'Tak', def: 'Een deel van de boom onder een punt; takken onder één punt overlappen niet en vertellen samen het hele verhaal.' },
      ],
    },
  ],
};

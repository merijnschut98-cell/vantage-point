// perf.kpis (Nederlands), onderwerp tree (K3), DRAFT: Basis en Gevorderd; Werkkennis en Expert volgen later. Gevorderd (perf.kpis.scorecard) is geschreven onder het aanbevolen antwoord op open punt 2 (optie a: eigen les); Merijn heeft nog niet geantwoord.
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
    {
      id: 'perf.kpis.scorecard',
      gist: 'De balanced scorecard kijkt vanuit vier invalshoeken of een set cijfers in balans is, en vult de driverboom aan waar die niets over zegt.',
      title: 'De balanced scorecard',
      pre: [
        {
          q: 'De directie van een onderdelenfabrikant krijgt maandelijks acht cijfers: kosten per stuk, marge, voorraad, uitval, doorlooptijd, overwerk, output en omstelverlies. Wat controleer je als eerste om te zien of dit bord compleet is?',
          options: ['Of er genoeg financiële cijfers tussen staan, zoals marge en kosten per stuk', 'Of de cijfers in dezelfde eenheid zijn uitgedrukt, zoals euro’s', 'Of er ook cijfers bij staan over klanten en over de vaardigheden van mensen', 'Of de cijfers dagelijks worden bijgewerkt in plaats van per maand'],
          answer: 'Of er ook cijfers bij staan over klanten en over de vaardigheden van mensen',
          why: 'Alle acht cijfers gaan over geld, tempo en kwaliteit van het werk. Wat een klant ervan merkt en of mensen over een jaar nog kunnen wat nodig is, komt er niet in voor. Eenheid en bijwerkfrequentie zeggen niets over de volledigheid.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Vier invalshoeken',
          teach: [
            'Een bedrijf kan op één punt goed scoren en op een ander ongemerkt achteropraken. Daarom publiceerden Robert Kaplan en David Norton in 1992 de balanced scorecard: een kleine set cijfers die een bedrijfsonderdeel vanuit vier invalshoeken bekijkt, zoals een piloot meer meters nodig heeft.\n\nElke invalshoek is een vraag. Klant: hoe zien klanten ons? Interne processen: waarin moeten we uitblinken? Leren en groeien: kunnen we blijven verbeteren en waarde blijven maken? Financieel: hoe kijken de aandeelhouders naar ons? In 1992 heette leren en groeien nog innovatie en leren.',
            'Een voorbeeld bij een onderdelenfabrikant met een doel: betrouwbaar leveren. Financieel: marge per order. Klant: leverbetrouwbaarheid tegen de gevraagde datum. Interne processen: uitval in de perslijn. Leren en groeien: het aandeel operators dat zelfstandig kan omstellen.\n\nDe cijfers zijn niet nieuw. Nieuw is de vraag: staat er bij elke invalshoek iets? Een invalshoek is een manier van kijken, geen afdeling: interne processen is niet “de productie”.',
          ],
          why: [
            'Eén soort cijfer laat één kant zien. Vier vragen dwingen je ook te kijken naar de kant die langzaam beweegt, zoals vaardigheden.',
            'Kaplan en Norton schreven dat de scorecard helpt zien of een verbetering op het ene punt ten koste van een ander punt is bereikt. Dat zie je alleen als de punten naast elkaar staan.',
          ],
          simpler: [
            'Denk aan een bezoek aan de huisarts. Alleen je gewicht meten zegt weinig. Met bloeddruk, bloedwaarden en conditie erbij zie je pas hoe het met je gaat.',
            'Denk aan een rapport met alleen een cijfer voor rekenen. Je weet dan niet hoe het met taal, gym of samenwerken gaat. De vier invalshoeken zijn de vakken van het rapport.',
          ],
          pictures: [
            {
              id: 'perf.kpis.scorecard.four',
              alt: 'Een doel, betrouwbaar leveren, met eronder de vier invalshoeken van de scorecard, elk met één voorbeeldcijfer.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'miss',
          title: 'Wat de boom mist',
          teach: [
            'Een driverboom is scherp op één vraag: waar hangt dit resultaat van af? Dat is zijn kracht en zijn grens. Wat niet aan het resultaat bovenaan hangt, komt er niet in. Een boom voor de kosten per goed stuk toont materiaal, uitval en omsteltijd, maar niet wat klanten van de levering vinden en niet of de ploegen over een jaar nog kunnen omstellen.\n\nHet gat zit meestal aan de trage kant, die pas na maanden effect heeft.',
            'De scorecard voegt een controle toe, geen berekening. Zet je cijfers onder de vier invalshoeken en kijk waar het leeg is. Een lege invalshoek is geen fout maar een vraag: weten we dat niet, of kijken we er niet naar? Het omgekeerde telt ook. Staan er zes van de acht cijfers onder één invalshoek, dan stuurt het bord vooral die kant.',
          ],
          why: [
            'Een boom beantwoordt de vraag die je hem stelt. Een vraag die je niet stelde, krijgt geen tak.',
            'Een lege of overvolle invalshoek laat zien waar een bord scheef staat, ook als elk cijfer afzonderlijk klopt.',
          ],
          simpler: [
            'Denk aan een zaklamp in een donkere kamer. Je ziet precies wat in de lichtbundel valt en niets daarbuiten. De scorecard is het licht aan in de hele kamer.',
            'Denk aan het inpakken voor een reis met een lijstje. Het lijstje kan vol staan met kleren en toch geen paspoort noemen. Per categorie kijken laat zien wat je vergat.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'choose',
          title: 'Boom, scorecard of allebei',
          teach: [
            'Wat je kiest hangt af van de vraag van de klant. Moet één resultaat bewegen en moet een team weten waar het begint? Dan is een driverboom het gereedschap. Wil een managementteam zien of het bedrijfsonderdeel als geheel in balans is? Dan is dat een scorecard. De scorecard zegt dat er iets scheef staat, de boom zegt waar je zoekt.',
            'Vaak is allebei het antwoord. De scorecard geeft het overzicht, met bij elke invalshoek een paar cijfers. Wordt een cijfer rood, dan teken je daaronder een driverboom, en de onderste takken worden de cijfers van een team. Zo houdt de directie een kort bord en krijgt het team het detail.\n\nDe valkuil is een scorecard waar de cijfers van alle bomen samen op staan. Dan is het geen overzicht meer.',
          ],
          why: [
            'Overzicht en oorzaak zijn twee verschillende vragen. Een gereedschap dat de ene goed beantwoordt, is meestal slecht in de andere.',
            'Een scorecard met te veel detail verliest zijn nut: niemand kan die nog in één gesprek bespreken.',
          ],
          simpler: [
            'Denk aan een auto. Het dashboard laat zien dat er een lampje brandt. De monteur zoekt daarna onder de motorkap waar het zit. Je hebt beide nodig, maar niet tegelijk op één scherm.',
            'Denk aan een routeplanner. De kaart van het hele land laat zien waar je heen gaat. De straatkaart van één stad gebruik je pas als je er bent.',
          ],
          ask: ['r2'],
        },
        {
          id: 'howmany',
          title: 'Hoeveel maatstaven op welk niveau',
          teach: [
            'De scorecard maakt de stroom cijfers kleiner. Kaplan en Norton schreven in 1992 dat bedrijven zelden te weinig maatstaven hebben en vaker nieuwe blijven toevoegen. De scorecard moest de directie dwingen de handvol maatstaven te kiezen die het meest tellen.\n\nIn latere artikelen en boeken noemen ze voor een bedrijfsonderdeel ruwweg vijftien tot vijfentwintig maatstaven over de vier invalshoeken. Neem dat als richtgetal, niet als regel. De toets: kan het managementteam ze in één gesprek bespreken?',
            'Lager in de organisatie wordt het aantal kleiner. Een team stuurt op maar een paar cijfers tegelijk, zoals het eerste onderwerp van deze module liet zien. Een scorecard voor een fabriek kan wel twintig cijfers tellen, terwijl een ploeg er drie tot zeven nodig heeft. De cijfers van het team horen bij de scorecard van de fabriek, maar zijn niet dezelfde lijst.\n\nBij elke invalshoek ligt het gewicht anders. Een fabriek met een tevreden klantenkring heeft misschien weinig aan vier klantcijfers, en meer aan een tweede cijfer over vaardigheden.',
          ],
          why: [
            'Een lange lijst is makkelijk te maken en moeilijk te gebruiken. Een getal als richting helpt om te schrappen voordat het bord vol staat.',
            'Een team kan alleen sturen op wat het deze week kan bewegen. De scorecard van de fabriek is voor de directie en past niet op een ploegbord.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje. Twintig dingen op een lijst gaat nog, maar bij zestig loop je rond zonder te weten wat belangrijk is.',
            'Denk aan een schoolrapport voor de hele klas en een rapport voor één leerling. Allebei laten cijfers zien, maar het rapport voor één leerling is veel korter en gaat over wat die leerling kan doen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een onderdelenfabrikant heeft een bord met 38 maatstaven: 17 over kosten en financiën, 14 over processen in de fabriek, 6 over klanten en 1 over mensen (het aantal opleidingsuren). Het managementteam bespreekt het bord elke maand en komt er nooit doorheen. De directeur wil “een echte scorecard” en vraagt je om er nog een paar bij te zetten, voor alle afdelingen die zich overgeslagen voelen.',
            ask: 'Wat zeg je, en wat stel je voor?',
            reveal: 'Zeg dat het probleem niet is dat er te weinig staat, maar te veel en scheef. Zet de 38 onder de vier invalshoeken: de verdeling toont dat mensen en klanten maar dun vertegenwoordigd zijn.\n\nStel voor te schrappen in plaats van toe te voegen. Houd per invalshoek een paar cijfers dat een besluit stuurt, richting vijftien tot twintig, en verplaats de rest naar een rapportage. Voeg bij mensen één cijfer toe dat meer zegt dan opleidingsuren, zoals het aandeel operators dat zelfstandig kan omstellen. Onder een rood cijfer teken je pas daarna een driverboom, en een team krijgt daar zijn eigen drie tot zeven cijfers uit.',
          },
          ask: ['r3', 'r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We meten al van alles, maar volgens mij kijken we maar naar één kant.”',
      recall: [
        {
          q: 'Bij welke invalshoek van de balanced scorecard hoort de vraag: kunnen we blijven verbeteren en waarde blijven maken?',
          options: ['De invalshoek klant', 'De invalshoek financieel', 'De invalshoek interne processen', 'De invalshoek leren en groeien'],
          answer: 'De invalshoek leren en groeien',
          why: 'Het gaat om het vermogen om te blijven verbeteren, bijvoorbeeld met vaardigheden en systemen. Klant, financieel en interne processen hebben elk een eigen vraag.',
        },
        {
          q: 'Een driverboom voor de kosten per goed stuk is netjes: de takken overlappen niet en er mist geen oorzaak. Waarom kan een bord dat uit die ene boom bestaat toch scheef zijn?',
          options: ['Een boom met zo’n opzet telt de tijd van een tak dubbel zodra er meer dan drie takken zijn', 'Hij volgt één resultaat, dus wat daar niet aan hangt, zoals klanten en vaardigheden, komt er niet in', 'Een driverboom is voor teams bedoeld, dus managers kunnen er geen cijfers voor het geheel van het bedrijf uit halen', 'Een boom hoort financiële takken te hebben, dus wat klanten merken valt er bij voorbaat buiten'],
          answer: 'Hij volgt één resultaat, dus wat daar niet aan hangt, zoals klanten en vaardigheden, komt er niet in',
          why: 'Een boom beantwoordt de vraag die je hem stelt. Overlap en het aantal takken doen er hier niet toe, en een boom kan ook niet-financiële takken hebben.',
        },
        {
          kind: 'best',
          q: 'Het managementteam van een netbeheerder wil elk kwartaal zien of het bedrijf als geheel in balans is, en daarna zoeken waar het knelt. Wat is je beste advies?',
          options: ['Een scorecard voor het overzicht, en onder een rood cijfer een driverboom', 'Eén grote driverboom met de cijfers van het hele bedrijf eronder', 'Een scorecard, en de teams laten zelf bepalen welke cijfers ze volgen', 'Een driverboom per directeur, zonder gedeeld overzicht'],
          answer: 'Een scorecard voor het overzicht, en onder een rood cijfer een driverboom',
          close: 'Een scorecard, en de teams laten zelf bepalen welke cijfers ze volgen',
          why: 'De scorecard geeft overzicht en de boom vindt de oorzaak onder een rood cijfer. Een scorecard met vrije keuze voor teams is een goed begin, maar mist de stap naar de oorzaak. Eén grote boom heeft geen overzicht, en bomen per directeur geven geen gezamenlijk beeld.',
        },
        {
          q: 'Een scorecard voor één bedrijfsonderdeel telt 41 maatstaven. Wat is je eerste reactie?',
          options: ['Dat is normaal: een invalshoek vraagt om ongeveer tien maatstaven', 'Dat is veel: vraag per maatstaf welk besluit eraan hangt en schrap', 'Prima, zolang de maatstaven onder de vier invalshoeken vallen', 'Houd de lijst zoals hij is en geef de teams de volledige lijst om op te sturen'],
          answer: 'Dat is veel: vraag per maatstaf welk besluit eraan hangt en schrap',
          why: 'Kaplan en Norton noemen ruwweg vijftien tot vijfentwintig maatstaven voor een bedrijfsonderdeel en wilden juist het aantal beperken. De vraag naar het besluit helpt schrappen. Sorteren onder de invalshoeken toont de balans, maar maakt de lijst niet korter.',
        },
        {
          q: 'Waarom hoort bij een ploegbord een kleinere set dan bij de scorecard van de fabriek?',
          options: ['Een ploeg heeft geen klanten en mist dus invalshoeken die bij de fabriek horen', 'Ploegen begrijpen cijfers minder goed dan managers en houden het liever eenvoudig', 'Een ploeg stuurt op een paar cijfers die ze zelf deze week kan bewegen en bijhouden', 'Een scorecard is bedoeld voor de hoogste laag, dus lagere lagen hebben geen cijfers nodig'],
          answer: 'Een ploeg stuurt op een paar cijfers die ze zelf deze week kan bewegen en bijhouden',
          why: 'Het ploegbord is bedoeld om op te sturen. Een ploeg heeft ook klanten, en het gaat niet om begrip van cijfers: het gaat om wat de ploeg zelf kan bewegen.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk cijfer van een onderdelenfabrikant aan de invalshoek van de scorecard.',
          kind: 'match',
          pairs: [
            ['Marge per order', 'Financieel'],
            ['Leverbetrouwbaarheid tegen de gevraagde datum', 'Klant'],
            ['Uitval in de perslijn', 'Interne processen'],
            ['Aandeel operators dat zelfstandig kan omstellen', 'Leren en groeien'],
          ],
          why: 'Marge is wat de aandeelhouders zien, leverbetrouwbaarheid wat de klant merkt, uitval hoort bij hoe het werk loopt en zelfstandig omstellen bij het vermogen om te blijven verbeteren.',
        },
        {
          q: 'Welke van deze zijn tekenen dat een set cijfers scheef staat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een invalshoek heeft helemaal geen cijfers',
            'Zes van de acht cijfers komen uit dezelfde invalshoek',
            'De invalshoeken hebben een verschillend aantal cijfers',
            'Een cijfer in de invalshoek klant stuurt een besluit',
          ],
          answers: [
            'Een invalshoek heeft helemaal geen cijfers',
            'Zes van de acht cijfers komen uit dezelfde invalshoek',
          ],
          why: 'Een lege of overvolle invalshoek laat zien dat het bord één kant belicht. Een verschillend aantal per invalshoek is normaal, en een klantcijfer dat een besluit stuurt is juist wat je wilt.',
        },
        {
          q: 'Je krijgt een bord met 38 cijfers en wilt het in balans brengen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Zet elk cijfer onder één van de vier invalshoeken',
            'Tel per invalshoek hoeveel cijfers er staan',
            'Markeer een invalshoek die leeg of overvol is',
            'Houd per invalshoek de cijfers die een besluit sturen',
          ],
          why: 'Eerst sorteer je, dan tel je, dan zie je waar het scheef staat, en pas dan kies je wat blijft. Wie eerst schrapt, schrapt zonder te weten wat er ontbreekt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een onderdelenfabrikant. De directeur zegt: “De buren hebben een balanced scorecard, dat willen wij ook. Zet de cijfers die we al hebben maar in vier vakken.”',
        ask: 'Wat zeg je?',
        model: 'Ik zet de bestaande cijfers eerst onder de vier invalshoeken, en dan kijken we samen naar wat leeg is of overvol. Daarna vraag ik per cijfer welk besluit eraan hangt en houd ik een set van zo’n vijftien tot twintig over. Voor wat rood wordt, teken ik later een driverboom.',
        rubric: [
          'Sorteert de bestaande cijfers onder de vier invalshoeken en benoemt lege of overvolle',
          'Vraagt per cijfer naar het besluit en beperkt het aantal',
          'Noemt de driverboom als vervolg onder een rood cijfer',
        ],
        pushback: {
          lines: [
            '“Vier vakken met vijf cijfers is een formulier, geen sturing.”',
            '“Leren en groeien is een zaak van HR, dat hoort niet op ons bord.”',
          ],
          model: '“Daarom stop ik niet bij het invullen. Het bord is pas goed als bij elk cijfer een besluit hoort, en dat maakt het sturing. En leren en groeien is hier geen HR-zaak: als bijna niemand kan omstellen, merkt de klant dat een jaar later in de levertijd. Eén cijfer daarover is genoeg om te beginnen.”',
          rubric: [
            'Koppelt elk cijfer aan een besluit',
            'Legt uit waarom de invalshoek leren en groeien niet ontbreekt',
            'Houdt het klein met één cijfer om te beginnen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat de balanced scorecard toevoegt aan een driverboom.',
      terms: [
        { term: 'Balanced scorecard', def: 'Een kleine set cijfers van Kaplan en Norton die een bedrijfsonderdeel vanuit vier invalshoeken bekijkt: financieel, klant, interne processen, en leren en groeien.' },
        { term: 'Invalshoek', def: 'Een van de vier vragen waarmee de scorecard naar het bedrijf kijkt; het is een manier van kijken en geen afdeling.' },
        { term: 'Lege invalshoek', def: 'Een invalshoek waar geen enkel cijfer bij staat; een vraag om uit te zoeken of je het niet weet of er niet naar kijkt.' },
      ],
    },
  ],
};

// perf.kpis (Nederlands), onderwerp tree (K3), DRAFT: Basis en Gevorderd; Werkkennis en Expert volgen later. Gevorderd (perf.kpis.shape: het type en de diepte van een boom kiezen) is geschreven onder antwoord 2b op open punt 2 (Merijn, 21 dec): de balanced scorecard blijft in de Basis-les pm.perform.kpis, dus er is geen aparte scorecard-les.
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
            'Een goede tak voldoet aan twee eisen. De takken onder één punt overlappen niet, zodat niemand dezelfde tijd twee keer telt. En samen vertellen ze het hele verhaal: ontbreekt er een stuk, dan is de boom niet compleet. Bij twijfel schrijf je de takken op losse briefjes en schuif je ze rond.',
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
            'Lees een boom van boven naar beneden met de vraag “waar hangt dit van af?”, en van onder naar boven met “wat verandert er bovenaan als dit beter wordt?”. De onderste takken zijn de plekken waar een team iets kan doen. Daarna geef je zo’n tak een eigenaar en een cijfer per week. Hier gaat het om de vorm.',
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
          q: 'Klanten wachten lang op een aansluiting. Je maakt een driverboom: bovenaan één vak en daaronder, tak voor tak, waar dat van afhangt. Wat zet je bovenaan?',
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
          q: 'Een boom splitst de tijd voor een aansluiting op in delen. Onder “voorbereiding” staan de takken “intake” en “ontwerp en vergunningen”. Een collega zet daar “vergunningen aanvragen” als derde tak naast. Wat is er mis?', hint: 'Ga na onder welke tak een vergunningsaanvraag nu al valt.',
          options: ['De boom wordt te diep om nog op één pagina te kunnen passen', 'Er staat geen cijfer bij de tak, dus je kunt hem niet met data toetsen', 'De takken overlappen, dus dezelfde tijd wordt twee keer geteld', 'Er mist een eigenaar, dus niemand kan de tak aansturen'],
          answer: 'De takken overlappen, dus dezelfde tijd wordt twee keer geteld',
          why: 'Vergunningen zitten al in “ontwerp en vergunningen”, dus de tijd telt dubbel. Cijfer en eigenaar komen later, en de diepte is hier niet het probleem.',
        },
        {
          kind: 'best',
          q: 'Je tekent een boom: bovenaan de doorlooptijd, daaronder de dingen waar die van afhangt. Een teamleider vraagt waarom: “We willen gewoon sneller werken.” Wat is je beste antwoord?',
          options: ['Zo zie je welke tak de meeste tijd kost en waar extra inzet loont', 'Zo zie je dat de teams samen een deel van het resultaat dragen', 'Zo kan ik per ploeg een doel zetten dat bij hun werk past', 'Zo hoef je niet te rekenen, want het plaatje zegt genoeg'],
          answer: 'Zo zie je welke tak de meeste tijd kost en waar extra inzet loont',
          close: 'Zo kan ik per ploeg een doel zetten dat bij hun werk past',
          why: 'De boom laat zien waar sneller werken effect heeft, en dat spreekt de teamleider aan. Doelen per ploeg zijn een goed vervolg, maar komen na de boom. Dat teams samen het resultaat dragen klopt, maar zegt niet waar je begint, en een plaatje vervangt het rekenen niet.',
        },
      ],
      practice: [
        {
          q: 'Elk resultaat hangt van andere dingen af: de drivers. Welke driver hoort bij welk resultaat?',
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
          q: 'Je wilt een resultaat opsplitsen in een boom van dingen waar het van afhangt, een driverboom. Zet de stappen in de goede volgorde.',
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
          q: 'In een boom splits je een resultaat op in takken: de dingen waar het van afhangt. Waaraan moeten de takken onder hetzelfde vak voldoen? Kies alle juiste antwoorden.',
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
      id: 'perf.kpis.shape',
      gist: 'Beslis per tak of een formule past en hoe diep: diep bij een groot, onduidelijk gat, ondiep waar niemand kan meten of handelen.',
      title: 'Het type en de diepte van een boom kiezen',
      pre: [
        {
          q: 'Een onderdelenfabrikant wil “klanttevredenheid over leveringen” in een boom opsplitsen. Een collega stelt een formule voor: tevredenheid = aandeel op tijd × aandeel kwaliteit × prijscijfer. Wat is de beste reactie?',
          options: ['Prima: met een formule is de boom exact en kan de directie hem narekenen', 'Meer factoren toevoegen tot de formule maandelijks bij de enquêtescores past', 'Nagaan of tevredenheid zo ontstaat; zo niet, mogelijke oorzaken opschrijven', 'De boom laten vallen: tevredenheid is een gevoel en laat zich niet opdelen'],
          answer: 'Nagaan of tevredenheid zo ontstaat; zo niet, mogelijke oorzaken opschrijven',
          why: 'Een formule is alleen eerlijk als het resultaat echt zo ontstaat. Niemand weet dat tevredenheid vermenigvuldigt, dus een logische boom met de belangrijkste drivers zegt wat je weet en niet meer.',
        },
      ],
      parts: [
        {
          id: 'fit',
          title: 'Wanneer een formule past',
          teach: [
            'Een rekenboom telt of vermenigvuldigt exact tot het cijfer bovenaan; een logische boom noemt de belangrijkste drivers zonder formule. Een rekenboom is alleen eerlijk als drie dingen kloppen: de eenheden passen (gelijk bij gelijk optellen, factoren vermenigvuldigen tot de eenheid bovenaan), de takken overlappen niet, en de formule is echt hoe het resultaat ontstaat. De doorlooptijd van een aansluiting is de som van stappen na elkaar. De goede output van een lijn is uren maal draaiaandeel maal snelheid maal aandeel goed.',
            'Als een van de drie niet klopt, geeft een formule schijnnauwkeurigheid. “Klanttevredenheid = aandeel op tijd × aandeel kwaliteit × prijscijfer” ziet er exact uit, maar niemand weet dat tevredenheid als een product werkt. Stappen die naast elkaar lopen tellen ook niet op tot de doorlooptijd: alleen de langste telt. Een logische boom zegt “tevredenheid hangt af van snelheid, kwaliteit en contact” en blijft eerlijk. Mengen mag: een formule voor het deel dat een proces maakt, labels voor het deel dat van mensen afhangt.',
          ],
          why: [
            'Een formule wekt de indruk dat een verandering in een tak het cijfer bovenaan precies zoveel laat bewegen. Klopt dat niet, dan rekent het bord op een effect dat niet komt.',
            'Een logische boom is minder precies, maar kan je niet misleiden over wat een tak waard is.',
          ],
          simpler: [
            'Denk aan een recept en een etentje. In een recept tellen de hoeveelheden exact op en kun je de kosten uitrekenen. Of de avond slaagt hangt af van het eten, de sfeer en het gezelschap, maar niet volgens een formule.',
            'Denk aan koken: de aardappels en de saus staan tegelijk op het vuur. Je eet pas als de langzaamste pan klaar is. Tel je de twee kooktijden op, dan krijg je een getal dat precies lijkt en toch niet klopt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'push',
          title: 'Takken die elkaar duwen',
          teach: [
            'In een rekenboom lijken de takken los van elkaar te staan: verhoog elk van vier factoren met 10 procent en het cijfer bovenaan stijgt met zo’n 46 procent, (1,1 × 1,1 × 1,1 × 1,1 is ongeveer 1,46). In de praktijk duwen takken elkaar vaak. Een pers sneller laten draaien verhoogt de snelheid per draaiuur, maar kan het aandeel goede stuks verlagen. Meer klussen per ploeg plannen verhoogt de bezetting, maar ook het aandeel klussen dat niet klaar is voor de start.',
            'Zie je zo’n wisselwerking tussen takken, doe dan drie dingen. Markeer het paar in de boom. Zet een bewaker naast het duwcijfer, zoals bij gekoppelde indicatoren, twee cijfers die elkaar bewaken, zoals output met kwaliteit. En toets met data: vergelijk de weken met een hogere snelheid met hun aandeel goed. Beloof de directie niet de vermenigvuldigde winst. Zeg “hooguit dit, en waarschijnlijk minder”.',
          ],
          why: [
            'De vermenigvuldiging klopt alleen als de andere factoren blijven waar ze zijn. Bewegen ze mee, dan is de winst bovenaan kleiner of weg.',
            'Een bewaker naast het duwcijfer laat het neveneffect in hetzelfde overleg zien, niet een kwartaal later.',
          ],
          simpler: [
            'Denk aan een vloer dweilen. Sneller gaan maakt de vloer eerder nat, maar er blijven strepen achter. Een boom die alleen de snelheid telt, vergeet de strepen.',
            'Denk aan de oven hoger zetten om eerder te kunnen eten. Je kijkt dan ook door het ruitje of de korst niet verbrandt. Zo zie je meteen wat de haast kost, en niet pas aan tafel.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'depth',
          title: 'Hoe diep, per tak',
          teach: [
            'Een gangbare regel: stop waar een team wekelijks kan handelen. De diepte van een boom is dan zelden overal gelijk. Ga dieper waar een tak groot is en de oorzaak onduidelijk. Blijf ondiep waar hij klein is, of waar je al weet wat te doen. Neem de duur van een stroomstoring: de storing ontdekken, reistijd, de oorzaak vinden, herstel en terugschakelen. Is de oorzaak vinden volgens de data de grootste stap, splits dan alleen die tak: informatie uit de verkeersleiding, diagnose op afstand en de ploeg ter plaatse.',
            'Elk niveau kost iets: een cijfer dat iemand wekelijks moet meten, en een eigenaar. Een niveau zonder data en zonder eigenaar is een gok die als vakje is getekend. Te ondiep geeft een slogan waar niemand iets mee kan, te diep geeft veertig cijfers die niemand leest. Een toets per tak: als ik dit opdeel, doet dan iemand iets anders? Zo niet, stop.',
          ],
          why: [
            'Diepte is waar de inspanning heen gaat. Onder de grootste tak met de minste duidelijkheid levert het voor hetzelfde werk het meeste op.',
            'Een boom die overal even diep is, heeft diepe niveaus waar niets te halen valt en een ondiep niveau waar het geld zit.',
          ],
          simpler: [
            'Denk aan een kaart. Voor het stuk dat je niet kent, zoom je in op de plattegrond, voor de snelweg kijk je naar het hele land. Een kaart die overal is ingezoomd, zou te groot zijn om te lezen.',
            'Denk aan planten in huis. Elke plant erbij vraagt water en iemand die eraan denkt. Zet je er te veel neer, dan vergeet je de helft. Neem er dus alleen een bij als iemand hem echt gaat verzorgen.',
          ],
          pictures: [
            {
              id: 'perf.kpis.shape.depth',
              alt: 'Driverboom voor de duur van een stroomstoring: vijf takken, waarvan alleen de oorzaak vinden verder is opgedeeld, in informatie uit de verkeersleiding, diagnose op afstand en ploeg ter plaatse.',
            },
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'audience',
          title: 'Eén boom, meerdere diepten',
          teach: [
            'Eén boom wordt op verschillende diepten gelezen. De directeur ziet de bovenste twee niveaus en de rode takken, de plantmanager drie niveaus. Een ploeg ziet alleen zijn eigen takken, met drie tot zeven cijfers, want een team stuurt op maar een paar tegelijk. Laat elke lezer het deel zien dat bij zijn besluit past. Een gedeelde tak, zoals wachten op een ploeg, hangt van twee teams af: planning en veld. Geef één team de rol van eigenaar en het andere een ondersteunend cijfer, anders is de tak van niemand.',
            'De balanced scorecard bekijkt een bedrijfsonderdeel vanuit vier invalshoeken (financieel, klant, interne processen, leren en groeien) en doet een ander werk: die kijkt of het bord als geheel in balans is. De scorecard zegt dát er iets niet klopt, de boom zegt waar je moet kijken. Gebruik de scorecard dus voor het overzicht en teken een boom onder een cijfer dat rood wordt. De valkuil is een scorecard met de cijfers van alle bomen erin: dat is dan geen overzicht meer.',
          ],
          why: [
            'Een lezer die meer diepte krijgt dan zijn besluit nodig heeft, stopt met lezen. Een lezer die minder krijgt, kan niet handelen.',
            'Een tak met twee halve eigenaren heeft geen eigenaar. Eén eigenaar en één ondersteunend cijfer houdt duidelijk wie handelt.',
          ],
          simpler: [
            'Denk aan de vertrekborden op een luchthaven. Het grote bord toont alle vluchten, bij de gate staat alleen die van jou. Het is dezelfde informatie op een andere diepte voor elke lezer.',
            'Denk aan een auto en de garage. Een lampje op het dashboard zegt dat er iets mis is. Wat er mis is, zoekt de monteur onder de motorkap. Zet je elk onderdeel op het dashboard, dan leest niemand het meer.',
          ],
          example: {
            kind: 'faded',
            text: 'Het managementteam van een netbeheerder wil kortere storingen. Je tekent een boom: duur = de storing ontdekken + reistijd + de oorzaak vinden + herstel + terugschakelen, een som omdat de stappen na elkaar komen. Het gemiddelde van vorig jaar is 96 minuten: 6, 24, 41, 19 en 6. De directeur wil elk vakje wekelijks meten, tot vijf niveaus diep. De planningsmanager zegt dat reistijd “gewoon verkeer” is.',
            ask: 'Wat stel je voor over het type boom en de diepte?',
            reveal: 'Houd bovenaan de rekenboom, want de stappen komen echt na elkaar. Controleer dat de oorzaak vinden en herstel niet overlappen.\n\nGa alleen dieper onder de oorzaak vinden, de grootste stap met 41 minuten. Daar is geen formule bekend, dus maak er een logische boom van: informatie uit de verkeersleiding, diagnose op afstand en de ploeg ter plaatse. Reistijd krijgt hooguit één niveau erbij, zoals de tijd tot de inzet, die een team kan bewegen. Ontdekken en terugschakelen blijven zoals ze zijn.\n\nLaat de directeur de bovenste twee niveaus en de rode tak zien, en de ploegen hun eigen takken. Zet een bewaker naast een snellere diagnose, zoals het aandeel herstellingen dat in één keer goed is.',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Kunnen we niet gewoon een formule op elk vakje zetten? Dan is het exact.”',
      recall: [
        {
          q: 'Een rekenboom rekent met een formule het getal bovenaan na. Een logische boom zet alleen mogelijke oorzaken onder elkaar. Wat is een goede reden om een logische boom te kiezen?', hint: 'Denk aan wat een rekenboom nodig heeft voordat je hem kunt tekenen.',
          options: ['Het resultaat hangt van meerdere dingen af en niemand weet hoe ze samenkomen', 'De takken zijn ongeveer even groot, dus een formule zou te simpel zijn', 'De boom heeft meer dan drie niveaus en zou op één pagina te druk worden voor lezers', 'Het cijfer bovenaan is een percentage, en op percentages werken formules niet'],
          answer: 'Het resultaat hangt van meerdere dingen af en niemand weet hoe ze samenkomen',
          why: 'Een rekenboom heeft een formule nodig die echt is hoe het resultaat ontstaat. Zonder die formule is een logische boom eerlijker. Grootte, diepte en het soort cijfer bovenaan beslissen het niet.',
        },
        {
          q: 'Goede output = draaiuren × stuks per draaiuur × aandeel goed. Een perslijn gaat 10 procent sneller draaien en daarbij daalt het aandeel goede stuks. Een collega zegt: “Dus de goede output gaat 10 procent omhoog.” Wat zeg je?',
          options: ['Ja: in zo’n formule werkt winst in één factor volledig door in de uitkomst', 'Het is exact, zolang de snelheid wekelijks op de lijn wordt gemeten', 'De snelheid hoort niet in de formule, want ze schaadt het aandeel goed', 'Nee: de ene winst kost de andere, dus kijk in de cijfers naar het aandeel goed'],
          answer: 'Nee: de ene winst kost de andere, dus kijk in de cijfers naar het aandeel goed',
          why: 'De vermenigvuldiging klopt alleen als de andere factoren blijven waar ze zijn. Daalt er een mee met de snelheid, dan is de winst kleiner. Data laten zien hoeveel.',
        },
        {
          q: 'Je splitst een resultaat in een boom op. Eén tak is klein en heeft geen data en geen eigenaar. Een collega wil hem nog verder opsplitsen. Wat doe je ermee?',
          options: ['Verder opdelen, zodat de boom compleet is en er geen tak onverklaard overblijft', 'Laten op dit niveau: dieper geeft vakjes die niemand kan meten of beheren', 'Aan de directeur geven, want die overziet het geheel en kan erover beslissen', 'De tak weghalen, want een kleine tak doet er voor het resultaat niet toe'],
          answer: 'Laten op dit niveau: dieper geeft vakjes die niemand kan meten of beheren',
          why: 'Elk niveau kost een cijfer en een eigenaar. Een niveau zonder die twee is een gok. De tak weghalen maakt de boom onvolledig, want hij hoort nog steeds bij het resultaat.',
        },
        {
          kind: 'best',
          q: 'Een boom splitst stroomstoringen op in oorzaken, en die weer in kleinere delen. De directeur wil elk vakje wekelijks meten, tot vijf lagen diep. Wat is je beste advies?',
          options: ['Doen wat hij zegt: een volle boom geeft het beste beeld van waar de tijd zit', 'Overal bij drie lagen stoppen, zodat de boom voor iedereen goed leesbaar blijft', 'Alleen dieper gaan onder de grootste tak, en hem de bovenste lagen laten zien', 'Elk team zelf laten bepalen hoe diep het gaat, want zij kennen hun werk'],
          answer: 'Alleen dieper gaan onder de grootste tak, en hem de bovenste lagen laten zien',
          close: 'Overal bij drie lagen stoppen, zodat de boom voor iedereen goed leesbaar blijft',
          why: 'Diepte hoort waar het gat groot is en de oorzaak onduidelijk, en elke lezer heeft de diepte nodig die bij zijn besluit past. Overal dezelfde diepte is voor sommige takken te diep en voor andere te ondiep. Een volle boom geeft veertig cijfers en teams die alleen kiezen geven geen gedeeld beeld.',
        },
        {
          q: 'In een boom is “wachten op een ploeg” een tak met een eigen cijfer. Zowel de planning als de ploegen in het veld hebben er invloed op. Wie maak je eigenaar van het cijfer?',
          options: ['Eén team als eigenaar, met een ondersteunend cijfer voor het andere team', 'Beide teams evenveel, zodat beide zich verantwoordelijk voelen', 'De directeur, want de tak loopt over twee teams', 'Niemand, want een gedeelde tak kan geen cijfer krijgen dat één team beheert'],
          answer: 'Eén team als eigenaar, met een ondersteunend cijfer voor het andere team',
          why: 'Met twee halve eigenaren heeft een cijfer geen eigenaar. Eén eigenaar en een ondersteunend cijfer voor het andere team houden duidelijk wie handelt. De directeur kan niet wekelijks handelen, en zonder cijfer kan niemand sturen.',
        },
      ],
      practice: [
        {
          q: 'Een rekenboom rekent het bovenste getal uit met een formule; een logische boom noemt mogelijke oorzaken. Welke boom past bij welk resultaat?',
          kind: 'match',
          pairs: [
            ['Duur van een storing, als stappen na elkaar', 'Rekenboom: een som'],
            ['Goede output van een lijn uit uren, draaiaandeel, snelheid en aandeel goed', 'Rekenboom: een product'],
            ['Klanttevredenheid over leveringen', 'Logische boom: snelheid, kwaliteit en contact'],
            ['Bereidheid van ploegen om bijna-ongevallen te melden', 'Logische boom: vertrouwen, gemak en terugkoppeling'],
          ],
          why: 'De eerste twee worden door een proces gemaakt met een formule die klopt. Voor tevredenheid en meldbereidheid is geen formule bekend, dus noem je de belangrijkste drivers en zeg je niet meer dan je weet.',
        },
        {
          q: 'Een boom rekent met een formule het cijfer bovenaan uit. Soms lijkt dat precies, maar klopt de som niet met het werk. Waaraan zie je dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De eenheden van de takken passen niet bij de formule',
            'Stappen die naast elkaar lopen worden opgeteld alsof ze achter elkaar lopen',
            'Het cijfer bovenaan is een percentage, zoals een aandeel op tijd',
            'Twee takken tellen dezelfde uren mee',
          ],
          answers: [
            'De eenheden van de takken passen niet bij de formule',
            'Stappen die naast elkaar lopen worden opgeteld alsof ze achter elkaar lopen',
            'Twee takken tellen dezelfde uren mee',
          ],
          why: 'Eenheden die niet passen, stappen naast elkaar die worden opgeteld en dubbel tellen laten de formule iets zeggen wat in het werk niet gebeurt. Een percentage bovenaan is geen probleem.',
        },
        {
          q: 'Je splitst een resultaat op in een boom en wilt niet overal even diep gaan. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Teken het eerste niveau en zet de data erbij',
            'Zoek in die data de tak die het verst achterblijft en het minst duidelijk is',
            'Deel die tak op tot een team er iets mee kan doen',
            'Laat de kleine takken zo en controleer of ook de nieuwe, diepere vakjes data en een eigenaar hebben',
          ],
          why: 'De data bepalen waar je dieper gaat, dus die komen eerst. Pas dan deel je op, en alleen onder de tak die dat nodig heeft. Als laatste controleer je dat elk niveau te meten en te beheren is.',
        },
      ],
      situation: {
        scene: 'Je zit bij een onderdelenfabrikant. De plantmanager laat een boom van vijf niveaus zien met een formule in elk vakje, voor “betrokkenheid van de operators en kosten per stuk samen”. Hij is er trots op: “Elk vakje heeft een formule en een wekelijks cijfer.”',
        ask: 'Wat zeg je?',
        model: 'Ik vraag waar de formule klopt. Kosten per goed stuk kan een rekenboom zijn, want materiaal, uitval en tijd tellen echt op. Betrokkenheid is geen formule: daar maak ik een logische boom van met een paar drivers, zoals vaardigheden, middelen en vertrouwen, en ik verzin er geen cijfers voor. Dan vraag ik per tak welk besluit eraan hangt, en houd ik de diepte waar het gat groot is. De rest laat ik ondiep.',
        rubric: [
          'Scheidt het deel waar een formule klopt van het deel waar dat niet zo is',
          'Stelt een logische boom voor de mensenkant voor, zonder verzonnen cijfers',
          'Koppelt diepte aan de grootte van het gat en het besluit, niet aan volledigheid',
        ],
        pushback: {
          lines: [
            '“Zonder formules is het gewoon een mening. Mijn bord wil cijfers.”',
            '“Als ik takken ondiep laat, vraagt iemand waarom we die niet meten.”',
          ],
          model: '“Het bord krijgt ook cijfers: de rekenboom houdt zijn cijfers, en bij de logische boom kiezen we een of twee maten die laten zien of de driver beweegt. Een verzonnen formule ziet er exact uit maar valt bij de eerste vraag uit elkaar. En een ondiepe tak is een keuze die we kunnen uitleggen: hij is klein, of we kunnen hem nog niet meten. Groeit hij, dan gaan we dieper.”',
          rubric: [
            'Erkent dat het bord cijfers wil en houdt die in de rekenboom',
            'Legt uit waarom een verzonnen formule slechter is dan een logische boom',
            'Behandelt ondiep als een uitgelegde keuze die kan veranderen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wanneer je een rekenboom tekent en wanneer een logische boom, en hoe je bepaalt hoe diep je gaat.',
      terms: [
        { term: 'Schijnnauwkeurigheid', def: 'Een formule of cijfer dat exact lijkt maar meer zegt dan het proces erachter toelaat.' },
        { term: 'Wisselwerking tussen takken', def: 'Takken die elkaar duwen, zodat winst in de ene een andere verlaagt; de vermenigvuldigde winst bovenaan komt dan niet.' },
        { term: 'Diepte van een boom', def: 'In hoeveel niveaus een tak is opgedeeld; die verschilt per tak en per lezer, en gaat alleen dieper waar het gat groot is en een team kan handelen.' },
        { term: 'Gedeelde tak', def: 'Een tak die twee teams beïnvloeden; hij krijgt één eigenaar en één ondersteunend cijfer voor het andere team.' },
      ],
    },
  ],
};

// perf.dashboards (Nederlands, concept): onderwerp B1 Eerst het besluit, vier niveaus: wie besluit wat, van wens naar schets, wat komt waar, van wie is het dashboard.
// Alle bedrijven, personen en getallen zijn verzonnen.
export default {
  lessons: [
    {
      id: 'perf.dashboards.decide',
      gist: 'Een dashboard dient een besluit; zeg in één zin wie wat beslist, in welk overleg en op welk cijfer.',
      title: 'Wie besluit wat?',
      pre: [
        {
          q: 'Een teamleider krijgt elke maandag een scherm met twaalf cijfers. Ze noemt het handig, maar doet er nooit iets anders door. Wat zegt dat?',
          options: [
            'Het scherm moet vaker worden ververst dan één keer per week',
            'Er staan nog te weinig cijfers op voor een goed overzicht',
            'Het scherm dient waarschijnlijk geen besluit van haar',
            'De cijfers moeten groter en met meer kleur in beeld'
          ],
          answer: 'Het scherm dient waarschijnlijk geen besluit van haar',
          why: 'Een dashboard is er om iets te beslissen of te doen. Verandert er niets na het kijken, dan is niet duidelijk waarvoor het er is.'
        },
      ],
      parts: [
        {
          id: 'purpose',
          title: 'Waarvoor een dashboard er is',
          teach: [
            'Een dashboard is een scherm of blad met een paar cijfers waar iemand steeds opnieuw naar kijkt om iets te beslissen of te doen. Het is geen verzameling van alles wat je meet.\n\nVraag bij elk scherm: wat doet de lezer anders nadat hij heeft gekeken? Is het antwoord “niets”, dan dient het geen besluit. Welke cijfers een team bijhoudt, leer je in de les “Kiezen en schrappen”; hoe een goed dashboard eruitziet, in “Wat een goed KPI-dashboard is”.',
          ],
          why: ['Zonder besluit weet niemand welk cijfer ertoe doet, dus komt alles erop en leest niemand het.'],
          simpler: ['Denk aan een boodschappenlijst. Je maakt haar voor de maaltijd van vanavond, niet om alles te noemen wat de winkel verkoopt.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sentence',
          title: 'Eén zin per besluit',
          teach: [
            'Een besluitzin heeft vier delen: wie beslist wat, in welk overleg, op welk cijfer. Bijvoorbeeld bij een onderdelenfabrikant: “De ploegleider beslist in het ochtendoverleg welke pers eerst een monteur krijgt, op de stilstand van gisteren per pers.”\n\nEen dashboard kan een paar besluiten dienen. Elk krijgt een eigen zin. Kun je een deel niet invullen, vraag het na; vul het niet zelf in.',
          ],
          why: ['Vier vaste plekken laten meteen zien wat ontbreekt. Een wens als “meer inzicht” vult er geen een.'],
          simpler: ['Het is als een afspraak maken: wie, wat, wanneer en waarover. Mist er één, dan komt er niemand op het goede moment.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een planner bij een netbeheerder zegt: “Ik wil een dashboard van onze klussen.” Jij vraagt wat hij ermee beslist. Hij antwoordt: op maandag kies ik welke late klussen deze week voorrang krijgen.\n\nDe besluitzin, deel voor deel.\n• Wie: de planner.\n• Beslist wat: welke late klus voorrang krijgt.\n• Welk overleg: het maandagoverleg.\n• Welk cijfer: dagen te laat per klus.',
          },
          pictures: [
            {
              id: 'perf.dashboards.decide.sentence',
              alt: 'Tabel met de vier delen van de besluitzin van de planner: wie, beslist wat, welk overleg en welk cijfer.',
            },
          ],
          ask: ['r1', 'r4', 'r5'],
        },
        {
          id: 'uses',
          title: 'Kijken, uitzoeken, opzoeken',
          teach: [
            'Mensen gebruiken cijfers op drie manieren.\nKijken: loopt het zoals bedoeld? Kort, op een vast moment.\nUitzoeken: waarom loopt het zo? Je klikt door of vraagt meer gegevens, over één vraag.\nOpzoeken: hoe staat het met dit ene ding? Een lijst of tabel.\n\nEen dashboard is vooral om te kijken. Uitzoeken en opzoeken hebben vaak een eigen scherm of rapport nodig.\n\nDe planner kijkt op maandag naar zijn late klussen. Wil hij weten waarom een klus te laat is, dan is dat uitzoeken. Eén klantafspraak nakijken is opzoeken.',
          ],
          model: { id: 'perf.dashboards.decide.uses', after: 0 },
          why: ['Elk gebruik vraagt een ander detail. Alles op één scherm maakt kijken traag en zoeken lastig.'],
          simpler: ['Denk aan je bankzaken. Een blik op het saldo, uitpluizen waar het geld bleef, en één betaling terugvinden zijn drie verschillende dingen.'],
          ask: ['r2', 'r3'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Ik wil gewoon een dashboard, dan zien we het vanzelf wel.”',
      recall: [
        {
          q: 'Een onderdelenfabrikant heeft vier schermen. Welk scherm dient duidelijk een besluit?',
          options: [
            'Een scherm met alle meetwaarden van elke machine, ververst per minuut',
            'Een scherm dat de inkoper elke vrijdag opent om te kiezen wat hij bijbestelt',
            'Een scherm in de hal met de omzet van het concern sinds januari',
            'Een scherm dat de ploeg elke ochtend doorneemt en daarna weer sluit',
          ],
          answer: 'Een scherm dat de inkoper elke vrijdag opent om te kiezen wat hij bijbestelt',
          why: 'Bij dit scherm is er een lezer, een moment en iets wat hij daarna doet. De andere drie tonen gegevens zonder dat duidelijk is wie er iets mee beslist.',
        },
        {
          q: 'Voor een nieuw scherm schrijf je een besluit in één zin op. Tot nu toe heb je: “De teamleider onderhoud beslist welke machine eerst een beurt krijgt, op het aantal draaiuren.” In welk overleg hij dat doet, weet je niet. Wat doe je?',
          options: [
            'Het weekoverleg invullen, want daar zit hij meestal bij',
            'De zin zo laten, want dat blijkt wel als het scherm er is',
            'Een scherm voorstellen dat in ieder overleg te gebruiken is',
            'Hem vragen in welk overleg hij dit besluit neemt'
          ],
          answer: 'Hem vragen in welk overleg hij dit besluit neemt',
          why: 'Het overleg bepaalt wanneer de cijfers klaar moeten zijn en wie meekijkt. Een gok ziet er in de zin net zo zeker uit als een antwoord.'
        },
        {
          kind: 'match',
          q: 'Een dashboard gebruik je op verschillende manieren. Koppel elke vraag aan wat je dan aan het doen bent.',
          pairs: [
            ['Liggen we vandaag op schema?', 'Kijken'],
            ['Waardoor liep lijn 3 gisteren achter?', 'Uitzoeken'],
            ['Waar is de order van klant Jansen?', 'Opzoeken'],
          ],
          why: 'Op schema is een vaste blik, de oorzaak vraagt doorgraven, en één order zoek je op in een lijst.',
        },
        {
          q: 'Een monteur wil weten welk onderdeel bij storingsmelding 214 hoort. Wat helpt haar het beste?',
          options: [
            'Een lijst met alle meldingen en hun onderdelen',
            'Een lijst met het aantal meldingen per lijn van deze maand',
            'Een groot cijfer met het aantal open meldingen van nu',
            'Een scherm dat rood kleurt als er veel storingen zijn',
          ],
          answer: 'Een lijst met alle meldingen en hun onderdelen',
          why: 'Ze zoekt één ding op. Een aantal of een kleur is om te kijken en geeft haar het onderdeel niet.',
        },
        {
          q: 'Voor een nieuw scherm vraag je een kantoorteam, dat aanvragen verwerkt, om een besluitzin: één zin over het besluit dat ze met het scherm nemen. Vier collega’s schrijven er een. Welke is compleet?',
          options: [
            'De teamleider verdeelt in het ochtendoverleg de aanvragen, op het aantal open dagen per aanvraag',
            'De teamleider bekijkt in het ochtendoverleg hoeveel dagen de aanvragen al openstaan',
            'De teamleider verdeelt in het ochtendoverleg de aanvragen, zodat iedereen genoeg te doen heeft',
            'In het ochtendoverleg worden de aanvragen verdeeld, op het aantal open dagen per aanvraag'
          ],
          answer: 'De teamleider verdeelt in het ochtendoverleg de aanvragen, op het aantal open dagen per aanvraag',
          why: 'Deze zin noemt wie, wat, welk overleg en welk cijfer. Bekijken is nog geen besluit, “genoeg te doen” is geen cijfer, en “worden verdeeld” zegt niet door wie.'
        },
        {
          kind: 'all',
          q: 'Voor een nieuw scherm schrijf je met een planner een besluitzin: één zin over het besluit dat hij met het scherm neemt. Welke van zijn antwoorden horen in die zin? Kies alle juiste.',
          options: [
            'Ik verschuif zo nodig een monteur naar een andere klus',
            'Het scherm moet op mijn telefoon goed leesbaar zijn',
            'Dat doe ik in het overleg van half acht',
            'We hebben de gegevens al sinds vorig jaar in het systeem',
            'Ik kijk naar de klussen die over hun beloofde datum gaan',
          ],
          answers: ['Ik verschuif zo nodig een monteur naar een andere klus', 'Dat doe ik in het overleg van half acht', 'Ik kijk naar de klussen die over hun beloofde datum gaan'],
          why: 'Het besluit, het overleg en het cijfer horen in de zin. Leesbaarheid op de telefoon en wat er in het systeem staat zijn wensen voor later.',
        },
      ],
      practice: [
        {
          q: 'Een magazijnchef zegt: “Ik wil kunnen zien hoeveel pallets er staan.” Welke vraag stel je als eerste?',
          options: [
            '“Welk soort grafiek wilt u het liefst voor de pallets?”',
            '“Uit welk systeem kan ik de palletstanden ophalen?”',
            '“Hoe vaak moet het aantal pallets ververst worden?”',
            '“Wat doet u anders als het er veel of weinig zijn?”',
          ],
          answer: '“Wat doet u anders als het er veel of weinig zijn?”',
          why: 'Dan komt het besluit boven tafel. Grafiek, bron en verversing volgen pas als je weet waarvoor het dient.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Je zit bij een onderdelenfabrikant. De teamleider kwaliteit zegt: “Kun je een dashboard maken met onze kwaliteit erop? Dan kijk ik ernaar in het weekoverleg.”',
        ask: 'Wat zeg je?',
        model: 'Graag. Wie en welk overleg weet ik nu: jij, in het weekoverleg. Wat kies of verander je daar als je de kwaliteit ziet? En aan welk cijfer zie je dat? Dan schrijven we het op in één zin: jij beslist in het weekoverleg dit, op dat cijfer. Met die zin weten we wat er op het scherm moet.',
        rubric: [
          'Neemt over wat al bekend is: wie en welk overleg',
          'Vraagt naar het besluit en naar het cijfer',
          'Zegt dat het samen één zin wordt'
        ],
        pushback: {
          lines: [
            'Wat ik ga beslissen weet ik nog niet. Ik wil gewoon zien hoe het gaat.',
            'Jij bent toch de specialist, verzin het maar.'
          ],
          model: 'Zien hoe het gaat is een goed begin. Stel, je ziet volgende week dat het slechter gaat. Wat doe je dan anders dan nu? Daar zit je besluit. Ik help je graag met een voorstel, maar jij neemt het besluit, dus vul ik het niet voor je in.',
          rubric: [
            'Neemt de onzekerheid serieus',
            'Vraagt wat de teamleider dan anders doet',
            'Laat het besluit bij de teamleider'
          ]
        }
      },
      sayIt: 'Leg in 30 seconden uit waarom je eerst naar het besluit vraagt en pas dan naar het scherm.',
      terms: [
        { term: 'Dashboard', def: 'Een scherm of blad met een paar cijfers waar iemand steeds opnieuw naar kijkt om iets te beslissen of te doen.' },
        { term: 'Besluitzin', def: 'Eén zin: wie beslist wat, in welk overleg, op welk cijfer.' },
        { term: 'Kijken', def: 'Op een vast moment kort zien of het loopt zoals bedoeld.' },
        { term: 'Uitzoeken', def: 'Doorgraven om te weten waarom iets zo loopt.' },
        { term: 'Opzoeken', def: 'De stand van één bepaald ding vinden in een lijst of tabel.' },
      ],
    },
    {
      id: 'perf.dashboards.sketch',
      gist: 'Haal uit “zet alles erop” de besluiten, maak er vragen en cijfers van en test een schets op papier.',
      title: 'Van wens naar schets',
      pre: [
        {
          q: 'Een klant zegt: “Zet er maar alles op, dan mis ik niets.” Wat doe je?',
          options: [
            'Het volledige overzicht bouwen, de klant weet wat hij nodig heeft',
            'Zeggen dat een vol scherm niet werkt en zelf vijf cijfers kiezen',
            'Doorvragen welke besluiten hij met het scherm wil nemen',
            'Eerst een prototype met veel cijfers bouwen en daarna schrappen',
          ],
          answer: 'Doorvragen welke besluiten hij met het scherm wil nemen',
          why: 'Zijn zorg om iets te missen is echt. Met de besluiten weet je wat hij echt nodig heeft, zonder zelf voor hem te kiezen.',
        },
      ],
      parts: [
        {
          id: 'drawout',
          title: 'De wens uitvragen',
          teach: [
            '“Zet alles erop” komt vaak uit de angst iets te missen. Zeg daarom niet meteen nee. Vraag naar momenten: “Wanneer heb je de laatste keer iets besloten over dit werk, en wat wilde je toen weten?”\n\nSchrijf de besluiten op die daaruit komen. Wat er niet bij hoort, verdwijnt niet: zet het op een lijst voor een rapport.',
          ],
          why: ['Een echt voorbeeld levert besluiten op; de vraag “wat wil je zien?” levert alleen een langere lijst op.'],
          simpler: ['Wie een koffer wil inpakken met “alles”, help je door te vragen wat hij de vorige reis echt heeft gebruikt.'],
          ask: ['r0'],
        },
        {
          id: 'question',
          title: 'Van besluit naar vraag',
          teach: [
            'Maak van elk besluit een vraag in gewone woorden, met een vraagteken. Uit “ik verschuif mensen bij achterstand” komt: “Welke orders lopen achter op de beloofde datum?”\n\nMik op ongeveer drie vragen voor één scherm. Dat is een vuistregel, geen wet. Heb je er acht, kijk dan of twee hetzelfde vragen, of dat een vraag bij een andere lezer hoort.',
          ],
          why: ['Een vraag laat zien wat een antwoord moet zijn. Een onderwerp als “voorraad” laat dat open.'],
          simpler: ['Denk aan een dokter. “Hart” zegt niets, maar “is de bloeddruk te hoog?” vertelt precies wat er gemeten moet worden.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'number',
          title: 'Van vraag naar cijfer',
          teach: [
            'Pas nu kies je cijfers: bij elke vraag het cijfer dat haar beantwoordt, liefst met iets ernaast, zoals het plan. Begin bij de cijfers die het team al kiest (“Kiezen en schrappen”).\n\nBeantwoordt een cijfer geen van de vragen, dan komt het niet op het scherm, ook niet als het makkelijk te halen is. Geen cijfer dat de vraag beantwoordt? Zeg dat, en verzin geen vervanger.',
          ],
          why: ['Wie met de beschikbare gegevens begint, bouwt een scherm dat vertelt wat het systeem weet, niet wat de lezer vraagt.'],
          simpler: ['Je haalt geen ingrediënten uit de kast omdat ze er toevallig staan. Je pakt wat bij het gerecht van vanavond hoort.'],
          ask: ['r3'],
        },
        {
          id: 'paper',
          title: 'Een schets op papier',
          teach: [
            'Teken het scherm met de hand, op papier of een whiteboard. Vul verzonnen waarden in en schrijf “verzonnen” erboven. Zet er ook een slechte week in, zodat de lezer iets heeft om op te reageren.\n\nEen schets kost weinig. Je kunt er iets van wegstrepen zonder dat iemand werk ziet verdwijnen.',
          ],
          why: ['Een nette, gebouwde versie nodigt uit tot praten over kleuren. Een ruwe schets nodigt uit tot praten over de inhoud.'],
          simpler: ['Een aannemer tekent eerst op een kladje waar de deur komt. Wil je hem ergens anders, dan kost dat een streep en geen muur.'],
          ask: ['r4'],
        },
        {
          id: 'test',
          title: 'De proef met de lezer',
          teach: [
            'Doe dan de proef met de lezer: geef de schets aan degene die ermee moet werken en vraag: “Wat zou je nu doen?” Wacht op het antwoord en leg niets uit.\n\nZegt hij “dat weet ik niet” of “eerst even bellen”, dan mist er iets of staat er te veel. Pas de schets aan en vraag opnieuw. Pas als hij een besluit kan noemen, gaat iemand bouwen. Verwacht niet dat de eerste schets klopt.',
          ],
          why: ['Wie eerst uitlegt, test zijn uitleg in plaats van het scherm. Straks staat er niemand naast de lezer.'],
          simpler: ['Denk aan een routebord. Je test het met iemand die de weg niet kent, en je gaat er niet naast staan wijzen.'],
          pictures: [
            {
              id: 'perf.dashboards.sketch.steps',
              alt: 'Vijf stappen onder elkaar: besluit, vraag, cijfer, schets op papier en proef met de lezer.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. De teamleider onderhoud van een onderdelenfabrikant wil “alles van de werkorders”. Je vraagt naar zijn laatste besluit: welke machine krijgt morgen een monteur?\n• Besluit: een monteur toewijzen.\n• Vraag: welke machines stonden deze week het langst stil?\n• Cijfer: uren stilstand per machine deze week.\n• Schets op papier: een lijst met vier machines en verzonnen uren.\n\nProef met de lezer: “Wat zou je nu doen?” Hij zegt: “Eerst vragen of er onderdelen zijn.” Je zet “onderdelen aanwezig: ja of nee” naast elke machine en vraagt het opnieuw. Nu wijst hij een machine aan.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Maak het maar, we zien wel of het klopt als het er staat.”',
      recall: [
        {
          q: 'Een planner zegt: “Ik wil echt alles van de routes zien.” Welke vraag brengt je het verst?',
          options: [
            '“Welke van de gegevens over de routes vind je zelf het belangrijkst?”',
            '“Wanneer paste je voor het laatst een route aan, en wat wilde je toen weten?”',
            '“Zullen we beginnen met de routegegevens en kijken wat je gebruikt?”',
            '“Hoeveel cijfers over de routes passen er volgens jou op één scherm?”',
          ],
          answer: '“Wanneer paste je voor het laatst een route aan, en wat wilde je toen weten?”',
          why: 'Een echt moment levert een besluit en de vraag erachter op. De andere vragen houden het gesprek bij de lijst.',
        },
        {
          q: 'Een magazijnchef beslist elke ochtend hoeveel mensen er gaan inpakken. Welke vraag hoort bij dat besluit?',
          options: [
            'Hoeveel orders heeft het magazijn dit jaar verwerkt?',
            'Welke medewerker heeft de meeste orders ingepakt?',
            'Hoeveel orders moeten vandaag nog de deur uit?',
            'Hoe tevreden zijn de klanten over de verpakking?',
          ],
          answer: 'Hoeveel orders moeten vandaag nog de deur uit?',
          why: 'Dat aantal vertelt hoeveel handen er vandaag nodig zijn. De andere vragen gaan over een heel jaar, over één persoon of over de klant.',
        },
        {
          kind: 'match',
          q: 'Koppel elk besluit aan de vraag die erbij hoort.',
          pairs: [
            ['Een tweede ploeg inzetten', 'Halen we het weekplan met de huidige bezetting?'],
            ['Een leverancier bellen', 'Welke onderdelen komen later dan afgesproken?'],
            ['Een klant vooraf inlichten', 'Welke orders halen de beloofde datum niet?'],
          ],
          why: 'Elke vraag levert precies wat het besluit nodig heeft: capaciteit, levering of klant.',
        },
        {
          q: 'De vraag is: “Welke aanvragen wachten het langst?” Het systeem telt vooral aantallen per maand. Wat doe je?',
          options: [
            'Zeggen dat die aantallen de vraag niet beantwoorden en om de wachttijd vragen',
            'De aantallen per maand tonen, want die zijn er al',
            'De wachttijd schatten uit de aantallen en die schatting op het scherm zetten',
            'De vraag aanpassen zodat de aantallen per maand erbij passen',
          ],
          answer: 'Zeggen dat die aantallen de vraag niet beantwoorden en om de wachttijd vragen',
          why: 'Aantallen zeggen niet hoe lang iemand wacht. Een schatting of een bijgestelde vraag verbergt dat het cijfer ontbreekt.',
        },
        {
          q: 'Voordat er iets gebouwd wordt, test je bij een lezer een schets van zijn nieuwe scherm. Een collega vult die schets met cijfers van goede weken, “dat oogt netter”. Wat gaat er dan mis bij de test?',
          options: [
            'De lezer ziet niet hoeveel werk het bouwen nog gaat kosten',
            'De lezer hoeft niets te beslissen, dus je leert weinig',
            'De lezer gaat over de kleuren praten en niet over de cijfers',
            'De lezer kan de schets niet als eerste versie gebruiken'
          ],
          answer: 'De lezer hoeft niets te beslissen, dus je leert weinig',
          why: 'Bij een goede week is “niets doen” al een antwoord. Pas bij een slechte week zie je of het scherm hem helpt kiezen.'
        },
        {
          kind: 'best',
          q: 'Je test een schets van een nieuw scherm bij de man die het gaat gebruiken. Hij bekijkt de schets en zegt: “Mooi, hoor.” Wat is de beste volgende stap?',
          options: [
            '“Fijn, dan laat ik het bouwen zoals het hier staat.”',
            '“Zie je dat deze balk in week drie omhoog gaat?”',
            '“Wat zou je nu doen, met deze week voor je?”',
            '“Mis je nog een cijfer dat erbij had gemoeten?”',
          ],
          answer: '“Wat zou je nu doen, met deze week voor je?”',
          close: '“Mis je nog een cijfer dat erbij had gemoeten?”',
          why: 'Mooi zegt niets over gebruik. Uitleggen test je uitleg, en de vraag naar gemiste cijfers vraagt weer om een lijst.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Iemand wil een nieuw dashboard. Zet de stappen van die wens naar een geteste schets op volgorde.',
          items: ['Haal de besluiten uit de wens', 'Maak van elk besluit een vraag', 'Kies per vraag een cijfer', 'Teken een schets met die cijfers, met verzonnen waarden', 'Vraag de lezer bij die schets wat hij nu zou doen'],
          why: 'Elke stap bouwt op de vorige: zonder vraag geen cijfer, en zonder schets valt er niets te testen.',
        },
        {
          kind: 'all',
          q: 'Je test een schets van een nieuw scherm en vraagt de lezer wat hij nu zou doen. Hij zegt: “Ik zou eerst even bellen.” Welke stappen zet je dan? Kies alle juiste.',
          options: [
            'Vragen wie hij zou bellen en wat hij dan wil weten',
            'Uitleggen hoe hij de schets had moeten lezen',
            'Wat hij mist op de schets erbij zetten',
            'Vast laten bouwen en het gegeven later toevoegen',
            'Opnieuw vragen wat hij nu zou doen'
          ],
          answers: [
            'Vragen wie hij zou bellen en wat hij dan wil weten',
            'Wat hij mist op de schets erbij zetten',
            'Opnieuw vragen wat hij nu zou doen'
          ],
          why: 'Bellen laat zien dat er iets ontbreekt. Je zoekt uit wat, past de schets aan en doet de proef over. Straks staat er niemand naast hem die het uitlegt.'
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. De productieleider van een onderdelenfabrikant zegt tegen jou en je projectleider: “Zet alles van de persen erop. Ik wil niets missen.” Je projectleider vraagt jou het gesprek te voeren.',
        ask: 'Wat zeg je?',
        model: 'Niets missen is terecht. Mag ik terug naar vorige week? Welke keuze heb je toen gemaakt over de persen, en wat had je daarvoor willen weten? Daar maken we een paar vragen van en bij elke vraag een cijfer. De rest zet ik op een lijst voor een rapport, zodat niets kwijtraakt.',
        rubric: ['Erkent de zorg om iets te missen', 'Vraagt naar een recent besluit', 'Zegt wat er met de rest gebeurt'],
        pushback: {
          lines: ['Eerst tekenen? Laat het meteen bouwen, dat scheelt tijd.', 'Die lijst voor later ken ik. Daar komt nooit iets van.'],
          model: 'Een schets kost een uur en aanpassen kost een streep. Is het gebouwd en toch verkeerd, dan kan het weken kosten. Voor de lijst spreken we een datum af: dan kijken we samen wat je in het rapport nodig hebt. Zullen we nu beginnen met één vraag?',
          rubric: ['Vergelijkt de kosten van schets en bouwen', 'Geeft de lijst een datum', 'Stelt een kleine eerste stap voor'],
        },
      },
      sayIt: 'Leg in 45 seconden uit hoe je van “zet alles erop” bij een schets uitkomt.',
      terms: [
        { term: 'Schets', def: 'Een met de hand getekende proefversie van een scherm, met verzonnen waarden.' },
        { term: 'Proef met de lezer', def: 'De schets voorleggen en vragen wat de lezer nu zou doen, zonder uitleg.' },
        { term: 'Vuistregel', def: 'Een richtlijn uit de praktijk die vaak helpt, maar geen wet is.' },
      ],
    },
    {
      id: 'perf.dashboards.layers',
      gist: 'Zet op het eerste scherm wat het besluit vraagt; de rest staat een klik dieper, in een melding of in een rapport.',
      title: 'Eén scherm of doorklikken?',
      pre: [
        {
          q: 'Een teamleider en een regiomanager willen “hetzelfde dashboard”. Wat bepaalt of dat kan?',
          options: [
            'Of ze dezelfde besluiten even vaak en even gedetailleerd nemen',
            'Of ze op dezelfde locatie werken en hetzelfde systeem gebruiken',
            'Of het scherm groot genoeg is voor de gewenste cijfers',
            'Of de manager toestaat dat het team zijn cijfers ziet',
          ],
          answer: 'Of ze dezelfde besluiten even vaak en even gedetailleerd nemen',
          why: 'Een dashboard volgt het besluit. Verschillen de besluiten, het ritme of het detail, dan helpt één scherm geen van beiden goed.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Wat op het eerste scherm hoort',
          teach: [
            'Op het eerste scherm staat waar het besluit van dit overleg aan hangt, met iets om mee te vergelijken. Toets elk onderdeel: zou de lezer anders beslissen zonder dit? Zo nee, dan hoort het daar niet.\n\nElk extra blok maakt de rest lastiger te vinden. Zeg ook op welk apparaat de lezer kijkt: op een telefoon past veel minder zonder schuiven.',
          ],
          why: ['De lezer heeft maar even. Wat niet helpt beslissen, neemt aandacht weg van wat dat wel doet.'],
          simpler: ['Op het dashboard van je auto zit de snelheid vooraan en het onderhoudsboekje in het kastje. Allebei nuttig, niet even vaak nodig.'],
          ask: ['r0'],
        },
        {
          id: 'down',
          title: 'De weg naar beneden',
          teach: [
            'Doorklikken doe je om iets uit te zoeken. Een klik dieper staat wat je daarvoor nodig hebt: per lijn, per week, de redenen. Schrijf bij elk cijfer de volgende vraag: als dit afwijkt, wat wil je dan weten? Zo ontwerp je een weg, geen stapel schermen. Een driverboom helpt daarbij (“Een driverboom in één plaatje”).\n\nEen grafiek met grenzen hoort ook een klik dieper (“Een grafiek met grenzen lezen”). Verstop niets wat het overleg elke keer nodig heeft.',
          ],
          model: { id: 'perf.dashboards.layers.down', after: 0 },
          why: ['Wat onder een klik zit, wordt minder snel gezien. Daarom bewaar je het voor de momenten waarop iemand echt doorvraagt.'],
          simpler: ['Denk aan een kaart: eerst het hele land, dan de stad, dan de straat. Elke stap kies je omdat je iets zoekt.'],
          ask: ['r1'],
        },
        {
          id: 'kinds',
          title: 'Dashboard, melding of rapport',
          teach: [
            'Stel per cijfer drie vragen, van boven naar beneden. Bij een ja stop je; bij een nee ga je naar de volgende vraag.\n• Moet iemand nu iets doen met dit cijfer? Ja: melding, aan één persoon (“Alerts zonder alertmoeheid”).\n• Hangt het besluit van dit overleg eraan? Ja: eerste scherm.\n• Gebruikt iemand het om iets uit te zoeken? Ja: een klik dieper, zoals een grafiek met grenzen.\n• Drie keer nee: rapport, om later op te zoeken of vast te leggen.',
          ],
          why: ['Een melding onderbreekt iemand, dus die verdient alleen wat niet kan wachten. De rest heeft een rustiger plek.'],
          simpler: ['Een brandalarm, het prikbord in de gang en een map in de kast: alle drie geven informatie, maar niet met dezelfde haast.'],
          pictures: [
            {
              id: 'perf.dashboards.layers.ladder',
              alt: 'Drie vragen onder elkaar. Ja geeft melding, eerste scherm of een klik dieper; nee gaat naar de volgende vraag. Drie keer nee geeft rapport.',
            },
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'readers',
          title: 'Twee lezers',
          teach: [
            'Eén dashboard voor twee lezers werkt als ze dezelfde besluiten nemen, even vaak en met evenveel detail. Verschilt dat, maak dan twee weergaven uit dezelfde bron, met dezelfde definities.\n\nTwee weergaven kosten onderhoud: een wijziging moet op beide goed gaan. Eén scherm voor iedereen kost meer lezen. Zeg die prijs hardop als je kiest.',
          ],
          why: ['Twee bronnen geven twee getallen voor hetzelfde. Dan praat het overleg over wie gelijk heeft in plaats van over het werk.'],
          simpler: ['Een spoorbedrijf heeft één dienstregeling. De reiziger ziet zijn eigen vertrek, de planner het hele net. Dezelfde gegevens, een ander zicht.'],
          ask: ['r3'],
        },
        {
          id: 'fresh',
          title: 'Hoe vers moet het zijn?',
          teach: [
            'Ververs zo vaak als het volgende besluit vraagt. Kan iemand elk uur ingrijpen, ververs dan minstens elk uur. Beslist iemand elke ochtend, dan is de stand van gisteravond genoeg. Zet er altijd bij wanneer de gegevens voor het laatst zijn bijgewerkt.\n\nLive klinkt aantrekkelijk, maar het is duurder om te bouwen en cijfers die tijdens een overleg verspringen geven discussie.',
          ],
          why: ['Versheid die niemand gebruikt, kost geld en onderhoud. Zonder tijdstempel weet de lezer niet of hij naar oud nieuws kijkt.'],
          simpler: ['Het weerbericht voor de week hoef je niet elke minuut te zien. De regenradar, als je nu op de fiets stapt, wel.'],
          ask: ['r4', 'c1'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Het team aansluitingen van een netbeheerder. De teamleider verdeelt elke ochtend de monteurs. De regiomanager besluit eens per maand over extra mensen. Op de wensenlijst staan: afspraken van vandaag zonder monteur, wachttijd per aanvraag, het aantal aanvragen per maand, redenen van uitstel en de gegevens van één klant.',
            ask: 'Wat zet je waar, voor wie, en hoe vers?',
            reveal: '• Teamleider, eerste scherm: afspraken zonder monteur en de langst wachtende aanvragen, bijgewerkt vóór het ochtendoverleg. Een klik dieper: redenen van uitstel. Klantgegevens: opzoeken in het aanvraagsysteem.\n• Regiomanager: een eigen maandweergave met aanvragen per maand en wachttijd, uit dezelfde bron.\nEen melding is alleen zinvol als een afspraak van vandaag nog geen monteur heeft en iemand dat nu kan oplossen.',
          },
        },
      ],
      said: 'Wat je hoort bij de klant: “Kan alles niet gewoon op één scherm, en dan live?”',
      recall: [
        {
          kind: 'all',
          q: 'De planner van een onderhoudsdienst kiest elke ochtend wie waarheen gaat. Wat hoort op zijn eerste scherm? Kies alle juiste.',
          options: [
            'De klussen van vandaag die nog niemand hebben',
            'De wachttijd per klus over de afgelopen jaren',
            'Welke monteurs vandaag beschikbaar zijn',
            'De telefoonnummers en facturen van de klanten',
          ],
          answers: ['De klussen van vandaag die nog niemand hebben', 'Welke monteurs vandaag beschikbaar zijn'],
          why: 'Zijn keuze van vanochtend hangt aan open klussen en beschikbare mensen. Jaarcijfers helpen hem vanochtend niet, en een telefoonnummer of factuur zoekt hij op.',
        },
        {
          q: 'Op het scherm van een teamleider staat de uitval van gisteren per lijn. Wat zet je een klik dieper?',
          options: [
            'De uitval per soort fout en per dienst, voor de lijn die afwijkt',
            'De uitval per jaar van het hele bedrijf, over tien jaar terug',
            'De uitval van gisteren nog eens, nu als grafiek in plaats van getal',
            'Het aantal orders en de levertijd van gisteren, per lijn',
          ],
          answer: 'De uitval per soort fout en per dienst, voor de lijn die afwijkt',
          why: 'Dat is de volgende vraag als een lijn afwijkt. De rest hangt niet aan die vraag.',
        },
        {
          kind: 'match',
          q: 'Een dashboard heeft een eerste scherm en details een klik dieper. Daarnaast zijn er rapporten en meldingen op iemands telefoon. Waar hoort elk geval?',
          pairs: [
            ['Een koeling valt uit en de voorraad loopt nu gevaar', 'Melding aan de dienstdoende technicus'],
            ['De stand van de orders die het ochtendoverleg verdeelt', 'Eerste scherm'],
            ['De redenen waarom een order te laat was', 'Een klik dieper'],
            ['Alle leveringen van vorig kwartaal voor de boekhouding', 'Rapport'],
          ],
          why: 'Wat nu actie vraagt is een melding; wat het overleg verdeelt staat vooraan; het waarom staat dieper; wat je later nodig hebt is een rapport.',
        },
        {
          kind: 'best',
          q: 'Teamleider en regiomanager hebben elk een weergave uit dezelfde bron. De manager wil een order pas na twee dagen “te laat” noemen, de teamleider al na één. Wat is het beste voorstel?',
          options: [
            'In beide weergaven erbij zetten hoe daar wordt geteld',
            'Samen één definitie kiezen en die in beide gebruiken',
            'De telling van de manager nemen, want die beslist over meer',
            'Twee bronnen maken, met in beide een eigen telling'
          ],
          answer: 'Samen één definitie kiezen en die in beide gebruiken',
          close: 'In beide weergaven erbij zetten hoe daar wordt geteld',
          why: 'Anders heet hetzelfde woord op twee schermen iets anders, en gaat het overleg over de telling. Uitleg erbij is eerlijk, maar lost dat niet op.'
        },
        {
          q: 'Het bezoekteam plant elke vrijdag de bezoeken van volgende week. De teamleider vraagt om een live scherm. Wat zeg je?',
          options: [
            'Live is beter, dan klopt het scherm op ieder moment van de week',
            'Live is niet mogelijk zolang de gegevens met de hand worden ingevoerd',
            'De stand van donderdagavond is genoeg voor het besluit op vrijdag',
            'Eén keer per maand is genoeg, want een planning verandert weinig',
          ],
          answer: 'De stand van donderdagavond is genoeg voor het besluit op vrijdag',
          why: 'Het besluit valt op vrijdag. Vaker verversen voegt weinig toe, en per maand is te oud om de week mee te plannen.',
        },
      ],
      practice: [
        {
          q: 'Een manager wil een melding zodra de dagproductie onder het doel zit. In de praktijk is dat de helft van de dagen. Wat doe je?',
          options: [
            'De melding bouwen en hem vragen de berichten voortaan zelf te filteren',
            'De melding naar het hele team sturen, zodat er vast iemand op reageert',
            'De melding aan zijn assistent sturen, die hem dan kan inlichten',
            'Vragen wat hij dan moet doen, en anders het cijfer op het scherm zetten',
          ],
          answer: 'Vragen wat hij dan moet doen, en anders het cijfer op het scherm zetten',
          why: 'Een melding die de helft van de dagen afgaat en geen actie vraagt, wordt genegeerd. Op het scherm blijft het cijfer zichtbaar voor het overleg.',
        },
        {
          kind: 'all',
          q: 'Een team kijkt elke ochtend naar een scherm dat ’s nachts wordt bijgewerkt. Nu wil het een live scherm, dat de hele dag met het systeem meeloopt. Welke nadelen noem je erbij? Kies alle juiste.',
          options: [
            'Het bouwen en onderhouden kost meer',
            'Het scherm is dan niet meer op een telefoon te lezen',
            'Cijfers kunnen tijdens het overleg verspringen',
            'De lezer kan dan niet meer zien wanneer het is bijgewerkt',
          ],
          answers: ['Het bouwen en onderhouden kost meer', 'Cijfers kunnen tijdens het overleg verspringen'],
          why: 'Live kost meer en verschuift het gesprek naar de cijfers zelf. Een tijdstempel kun je altijd tonen, en of het op een telefoon past, hangt af van wat je erop zet.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder wil de regiomanager het dagscherm van de teamleider overnemen, “dan kijken we naar hetzelfde”. Je projectleider zit naast je en laat jou het voorstel doen.',
        ask: 'Wat stel je voor?',
        model: 'Het dagscherm helpt de teamleider vandaag monteurs te verdelen. U beslist per maand over capaciteit, dat vraagt trends over weken. Ik stel twee weergaven voor uit dezelfde bron, met dezelfde definities, zodat hetzelfde woord op beide hetzelfde betekent. Een wijziging voeren we dan op beide door. Welk besluit neemt u het vaakst?',
        rubric: ['Benoemt het verschil in besluit en ritme', 'Houdt één bron en één definitie', 'Vraagt naar het besluit van de manager'],
        pushback: {
          lines: ['Twee schermen is twee keer werk. Ik kijk wel mee op het dagscherm.', 'Dus ik mag niet zien wat mijn team ziet?'],
          model: 'We willen niets voor u verbergen: beide komen uit dezelfde bron. Meekijken op het dagscherm bespreken we graag samen met de teamleider. Alleen helpt het u niet bij uw maandbesluit. Twee weergaven kosten wat meer onderhoud, dat klopt. Zullen we u eerst een maandoverzicht op papier laten zien en daarna kiezen? Dan weegt u het zelf.',
          rubric: ['Verbergt niets en betrekt de teamleider', 'Is eerlijk over het extra onderhoud', 'Stelt een proef met een schets voor'],
        },
      },
      sayIt: 'Leg in 45 seconden uit wat op het eerste scherm komt en wat ergens anders.',
      terms: [
        { term: 'Eerste scherm', def: 'Wat de lezer ziet zonder te klikken of te schuiven.' },
        { term: 'Doorklikken', def: 'Vanaf een cijfer naar meer detail gaan om iets uit te zoeken.' },
        { term: 'Melding', def: 'Een bericht aan één persoon die nu iets moet doen.' },
        { term: 'Weergave', def: 'Een eigen kijk op dezelfde gegevens, voor een bepaalde lezer.' },
      ],
    },
    {
      id: 'perf.dashboards.owner',
      gist: 'Vraag wie er zichtbaar wordt, wie het scherm na jou verzorgt, en of een dashboard wel het antwoord is.',
      title: 'Van wie is dit dashboard?',
      pre: [
        {
          q: 'Een nieuw scherm toont per medewerker hoeveel aanvragen die afhandelt. Wat weegt een ervaren adviseur eerst?',
          options: [
            'Of de grafiek op het scherm van de telefoon goed leesbaar is',
            'Wie er nu zichtbaar wordt, en wat dat met mensen doet',
            'Of de cijfers per uur kunnen worden ververst',
            'Welke medewerkers boven en onder het gemiddelde zitten',
          ],
          answer: 'Wie er nu zichtbaar wordt, en wat dat met mensen doet',
          why: 'Een scherm maakt personen zichtbaar. Dat raakt vertrouwen en privacy, en daarover ga je praten voordat iemand het bouwt.',
        },
      ],
      parts: [
        {
          id: 'seen',
          title: 'Wie wordt zichtbaar?',
          teach: [
            'Let op de zichtbaarheid: wie komt er op het scherm, wie ziet dat en wat kan de kijker ermee doen? Weten de mensen dit? Cijfers per persoon zetten iemand te kijk. Ook zonder naam kan iemand herkenbaar zijn. Vaak is een cijfer per team genoeg. Betrek de mensen die erop komen, voor je bouwt.\n\nMensen kunnen een target bespelen: zie de les Als het cijfer het doel wordt in de module Gedrag en prikkels. Over teamcijfers voor de directie gaat ook “Sturen met DORA zonder de meting kapot te maken”.',
            'Heeft een Nederlands bedrijf een ondernemingsraad, dan heeft die meestal instemmingsrecht bij een regeling voor systemen waarmee je aanwezigheid, gedrag of prestaties van medewerkers kunt volgen (Wet op de ondernemingsraden, artikel 27). Het telt ook als volgen niet de bedoeling is. Gaat een cijfer over een herkenbare persoon, dan gelden ook de privacyregels. Beoordeel dit niet zelf: leg het voor aan je projectleider, vóór er iets wordt gebouwd.',
          ],
          why: [
            'Wie zich bekeken voelt, gaat het cijfer beschermen. Dan verliest het zijn waarde en raakt het vertrouwen beschadigd.',
            'Een scherm dat achteraf niet mag, moet weer weg, en dat kost vertrouwen bij de medewerkers.',
          ],
          simpler: [
            'Stel dat je eigen stappenteller op het prikbord van kantoor hangt. Je zou anders gaan lopen, of je teller thuislaten.',
            'Voor een camera op de werkvloer vraag je eerst wat mag en aan wie. Voor een scherm dat mensen volgt, geldt hetzelfde.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'after',
          title: 'Een eigenaar na jou',
          teach: [
            'Een dashboard zonder eigenaar veroudert. Spreek vóór het bouwen een eigenaar van het dashboard af: een persoon bij de klant, met tijd ervoor. Die kijkt of het wordt gebruikt, past definities aan, haalt weg wat niet meer dient en zet het zo nodig uit.\n\nDraag het over voordat je vertrekt: waar de gegevens vandaan komen, wie je belt als het breekt. Vind je niemand? Bespreek dan met je projectleider of je niet bouwt, of bouwt met een einddatum.',
          ],
          why: ['Jij gaat weg, het werk niet. Alles wat alleen jij kunt bijhouden, stopt op de dag dat je vertrekt.'],
          simpler: ['Een moestuin die je voor iemand aanlegt, blijft alleen groen als er daarna iemand is die water geeft en het onkruid wiedt.'],
          ask: ['r1'],
        },
        {
          id: 'not',
          title: 'Als een dashboard niet helpt',
          teach: [
            'Soms is er genoeg informatie en gebeurt er toch niets: mensen mogen niet ingrijpen, er is geen capaciteit, geen overleg waarin het besluit valt, of niemand durft het te zeggen. Een nieuw scherm lost dat niet op.\n\nBespreek je vermoeden eerst met je projectleider. Breng het dan samen aan de klant, als vraag. Zie ook “Wat voor helper ben je? Rollen volgens Block en Schein”.',
          ],
          model: { id: 'perf.dashboards.owner.not', after: 0 },
          why: ['Een dashboard toont iets; het geeft niemand tijd, bevoegdheid of veiligheid. Daar moet een ander soort werk voor gebeuren.'],
          simpler: ['Is het koud op kantoor en mag niemand aan de verwarming komen? Dan wordt het niet warmer als je een tweede thermometer ophangt.'],
          ask: ['r2'],
        },
        {
          id: 'off',
          title: 'Uitzetten',
          teach: [
            'Zet een dashboard uit als het besluit weg is, het overleg is gestopt of een ander scherm hetzelfde toont. Vraag de lezers of ze het nog gebruiken. Kijk je in logbestanden wie het opent, dan maak je ook mensen zichtbaar.\n\nKondig een datum aan, bewaar de definities en spreek af hoe het terug kan. Cijfers schrappen leer je in “Een geërfd bord van 46 cijfers”.',
          ],
          why: ['Een verlaten scherm blijft oude cijfers tonen. Iemand die er toevallig op kijkt, neemt ze misschien voor waar.'],
          simpler: ['Een bord met een verlopen aanbieding haal je weg, anders staat er morgen iemand aan de balie die die aanbieding nog wil hebben.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'evidence',
          title: 'Eerlijk over bewijs',
          teach: [
            'Beloof niet dat een dashboard de resultaten verbetert. Xie en collega’s (2022) zetten 11 proeven in de zorg op een rij, over medicijngebruik en het aanvragen van onderzoek. In 8 ging het om het dashboard alleen, met wisselende uitkomsten. In 3 zat het in een breder pakket, en die meldden alle drie verbetering. De auteurs noemen het bewijs beperkt. Zulke proeven in fabrieken hebben wij niet gevonden.',
          ],
          why: ['Wie te veel belooft, verliest zijn geloofwaardigheid zodra de cijfers niet bewegen. Zeg wat een scherm doet: zichtbaar maken.'],
          simpler: ['Een kaart helpt je de weg zien. Of je ook gaat lopen en aankomt, hangt van meer af dan de kaart.'],
          ask: ['r4'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Bij de facturenafdeling van een onderdelenfabrikant vraagt de manager een scherm met achterstand per medewerker, met namen, voor in het overleg. Het team weet er niets van. De facturen blijven liggen omdat twee leidinggevenden ze moeten goedkeuren en dat zelden doen. Niemand is als eigenaar genoemd.',
            ask: 'Wat adviseer je, en aan wie eerst?',
            reveal: 'Eerst je projectleider. Het probleem zit vooral bij de goedkeuring, niet bij de medewerkers, dus namen op een scherm lossen weinig op en kunnen het vertrouwen schaden. Stel voor: een teamcijfer met de wachttijd op goedkeuring, na gesprek met het team en met een eigenaar. Vraag of de ondernemingsraad en privacy een rol spelen.',
          },
        },
      ],
      said: 'Wat je hoort bij de klant: “Zet de namen erbij, dan weet tenminste iedereen wie achterloopt.”',
      recall: [
        {
          q: 'Een scherm toont de stilstand per lijn, zonder namen. Op elke lijn werkt één vaste operator. Wat zeg je tegen je projectleider?',
          options: [
            '“Er staan geen namen op, dus privacy speelt hier geen rol.”',
            '“Het gaat over machines, dus we hoeven niemand iets te vragen.”',
            '“Iedereen ziet zo toch hoe één persoon werkt. Wie moet dat weten?”',
            '“Ik heb de wet erop nagelezen en volgens mij mag het gewoon.”'
          ],
          answer: '“Iedereen ziet zo toch hoe één persoon werkt. Wie moet dat weten?”',
          why: 'Met één vaste operator is de lijn een persoon. Dan kunnen privacy en de ondernemingsraad een rol spelen. Je projectleider bespreekt met de klant wie dat beoordeelt.'
        },
        {
          kind: 'all',
          q: 'Wat regel je voordat je vertrekt, zodat het dashboard blijft werken? Kies alle juiste.',
          options: [
            'Een persoon bij de klant met tijd om het te verzorgen',
            'Een wachtwoord voor het dashboard dat jij zelf bewaart',
            'Een uitleg van de gegevensbronnen en wie je belt bij storing',
            'De afspraak dat het scherm de komende jaren blijft staan',
          ],
          answers: ['Een persoon bij de klant met tijd om het te verzorgen', 'Een uitleg van de gegevensbronnen en wie je belt bij storing'],
          why: 'Een eigenaar en de kennis over bron en storing houden het overeind. Kennis die alleen bij jou zit, verdwijnt, en een scherm hoort ook te kunnen stoppen.',
        },
        {
          q: 'De planning ziet elke dag welke orders achterlopen. Ze vraagt de ploegleiders dan om te schuiven, en die zeggen meestal nee. Wat betekent dat voor je voorstel voor een dashboard?',
          options: [
            'Een beter scherm laat de planning sneller zien wat er achterloopt',
            'Een scherm met kleuren maakt duidelijk wie de achterstand veroorzaakt',
            'Een dashboard met meer detail geeft de planning alsnog meer grip',
            'Het knelpunt is de bevoegdheid, en dat lost een scherm niet op',
          ],
          answer: 'Het knelpunt is de bevoegdheid, en dat lost een scherm niet op',
          why: 'De informatie is er al. Wat ontbreekt is de ruimte om te handelen, en daarover moet iemand een besluit nemen.',
        },
        {
          q: 'Je wilt weten of een dashboard nog wordt gebruikt. De IT-afdeling kan een lijst maken van wie het opent, met namen. Wat doe je?',
          options: [
            'De lijst opvragen, want het gaat om gebruik en niet om prestaties',
            'Zonder die lijst bij de lezers nagaan of ze er nog iets aan hebben',
            'De lijst opvragen en hem weggooien zodra je het weet',
            'Het dashboard zonder bericht uitzetten en kijken wie er belt'
          ],
          answer: 'Zonder die lijst bij de lezers nagaan of ze er nog iets aan hebben',
          why: 'Een lijst met namen laat zien wat ieder persoonlijk doet, ook als je dat niet zoekt. Uitzetten zonder bericht treft juist wie het nog nodig heeft.'
        },
        {
          q: 'In een gesprek met je projectleider erbij vraagt de directeur jou: “Is bewezen dat dit dashboard onze resultaten verbetert?” Wat antwoord je?',
          options: [
            '“Ja, onderzoek in de zorg laat zien dat een dashboard resultaten verbetert.”',
            '“Nee, uit onderzoek blijkt dat een dashboard geen effect heeft.”',
            '“Nee. In de zorg gaf een scherm op zichzelf wisselende uitkomsten.”',
            '“Zeker, als we de cijfers maar vaak genoeg in het overleg bespreken.”',
          ],
          answer: '“Nee. In de zorg gaf een scherm op zichzelf wisselende uitkomsten.”',
          why: 'Zo zeg je wat bekend is: in de zorg waren de uitkomsten wisselend, en in een breder pakket meldden proeven verbetering. Voor fabrieken kennen wij zulke proeven niet.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een teamleider zegt: “Zet de achterstand per persoon op het scherm in de gang.” Wat is het beste eerste antwoord?',
          options: [
            '“Zullen we de namen weglaten en het team als geheel tonen?”',
            '“Dat doe ik niet, dat is niet fatsoenlijk tegenover je mensen.”',
            '“Ik bouw het, maar laat de ondernemingsraad er later naar kijken.”',
            '“Wat wil je ermee oplossen, en weten je mensen hiervan?”',
          ],
          answer: '“Wat wil je ermee oplossen, en weten je mensen hiervan?”',
          close: '“Zullen we de namen weglaten en het team als geheel tonen?”',
          why: 'Zo hoor je het doel, en of de mensen het weten. Namen weglaten is vaak goed, maar nu weet je nog niet wat hij wil oplossen. Weigeren of alvast bouwen slaat het gesprek over.',
        },
        {
          kind: 'order',
          q: 'Het besluit waar een dashboard voor was, bestaat niet meer. Zet de stappen op volgorde.',
          items: ['Vraag de lezers of ze het nog gebruiken', 'Kondig een datum aan waarop het stopt', 'Zet het uit en bewaar de definities'],
          why: 'Eerst weten of iemand het mist, dan waarschuwen, en pas dan uitzetten met een weg terug.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. De teamleider van een aanvragenafdeling wil een scherm met het aantal afgehandelde aanvragen per medewerker, met namen. Je projectleider vraagt jou het eerste gesprek te voeren, en is erbij.',
        ask: 'Wat zeg je tegen de teamleider?',
        model: 'Wat wil je ermee bereiken: hulp verdelen, of iemand aanspreken? Voor hulp is de achterstand van het team vaak genoeg, met de oudste aanvragen erbij. Namen op een scherm raken vertrouwen en mogelijk de ondernemingsraad en privacy. Zullen we eerst met het team bespreken wat zij nodig hebben, en daarna kiezen?',
        rubric: ['Vraagt naar het doel achter de namen', 'Stelt een teamcijfer als alternatief voor', 'Betrekt het team en noemt de regels'],
        pushback: {
          lines: ['Anders verschuilt iedereen zich achter het team. Ik wil het zien.', 'Als dit dashboard er is, gaan de cijfers toch omhoog?'],
          model: 'Dat je wilt zien waar het vastloopt, snap ik. Dat bespreek je liever in een gesprek dan op een wand. Dat cijfers vanzelf beter worden, kan ik niet beloven: in de zorg gaf een scherm op zichzelf wisselende uitkomsten. Wel kunnen we kijken welke aanvragen blijven liggen en waarom.',
          rubric: ['Neemt de zorg over het team serieus', 'Belooft geen betere resultaten', 'Biedt een andere weg naar inzicht'],
        },
      },
      sayIt: 'Vertel in 60 seconden welke vragen je stelt voordat je een dashboard bouwt waarop personen zichtbaar worden.',
      terms: [
        { term: 'Eigenaar van het dashboard', def: 'De persoon bij de klant die het verzorgt, aanpast en zo nodig uitzet.' },
        { term: 'Zichtbaarheid', def: 'Wie door het scherm wat van wie kan zien.' },
        { term: 'Instemmingsrecht', def: 'Voor bepaalde besluiten heeft de werkgever vooraf de instemming van de ondernemingsraad nodig.' },
      ],
    },
  ],
};

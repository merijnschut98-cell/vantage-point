// perf.data (Nederlands, concept): onderwerp D0 Gegevens verzamelen, vier niveaus: wat je vastlegt, een registratie die mensen volhouden, de manier van verzamelen kiezen, en wanneer registreren een last wordt.
// Niveaus: Basis (record) leert dat een KPI uit regels bestaat en welke velden een regel nodig heeft. Werkkennis (routine) leert met een team een wekelijkse registratie opzetten. Gevorderd (method) leert kiezen tussen met de hand, uit het systeem, automatisch en een steekproef, en wanneer je stopt. Expert (burden) leert wegen wat alle formulieren samen kosten en wie ze mag stoppen.
export default {
  lessons: [
    {
      id: 'perf.data.record',
      gist: 'Een KPI wordt opgebouwd uit losse regels; begin bij het cijfer dat je nodig hebt en werk terug naar de velden.',
      title: 'Wat leg je vast?',
      pre: [
        {
          q: 'Een onderhoudsploeg wil weten hoe vaak een monteur voor hetzelfde probleem een tweede keer moet komen. Wat leg je het best vast?',
          options: ['Eén regel per monteur per maand, met hoeveel bezoeken hij heeft gedaan', 'Eén regel per bezoek, met de datum, de klus en of die toen afkwam', 'Eén regel per klant, met een vinkje als er ooit iets is misgegaan', 'Op vrijdag een schatting van het aantal herhaalbezoeken van die week'],
          answer: 'Eén regel per bezoek, met de datum, de klus en of die toen afkwam',
          why: 'Met een regel per bezoek zie je welke klus een tweede bezoek kreeg. Totalen en schattingen kun je niet meer uit elkaar halen.',
        },
      ],
      parts: [
        {
          id: 'rows',
          title: 'Van cijfer naar regel',
          teach: [
            'Een KPI (een cijfer waarmee je het werk volgt) valt niet uit de lucht. Dat cijfer is opgebouwd uit registraties: losse regels die iemand of iets heeft vastgelegd. Achter “92% op tijd” zit een lijst met leveringen, en per levering kun je zeggen: op tijd of niet.\n\nVraagt een engineer hoe jij aan 92% komt, dan moet je die lijst kunnen laten zien.',
            'Begin daarom achteraan. Welk cijfer heb je nodig, en welk besluit hangt eraan? Werk dan terug: wat moet er per geval staan om dat cijfer te kunnen maken?\n\nDouglas Hubbard (How to Measure Anything) wijst erop dat organisaties vaak de verkeerde dingen meten. Wie vanaf de vraag terugwerkt, weet waarom elk gegeven er staat.',
          ],
          why: [
            'Een percentage is de ene telling gedeeld door de andere. Zonder de regels eronder kan niemand natellen of uitzoeken welke gevallen misgingen.',
            'Begin je bij wat toevallig makkelijk te noteren is, dan verzamel je velden die niemand gebruikt, en ontbreekt vaak juist het veld dat je nodig had.',
          ],
          simpler: [
            'Denk aan een kassabon. Onderaan staat een totaal, maar dat is opgebouwd uit losse artikelen. Klopt het bedrag niet, dan kijk je in de regels en niet naar het totaal.',
            'Denk aan boodschappen doen. Je kiest eerst wat je wilt koken en schrijft dan op wat daarvoor nodig is. Andersom kom je thuis met een volle tas en zonder avondeten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'one',
          title: 'Eén regel is één ding',
          teach: [
            'Een registratie beschrijft één ding: één order, één stilstand, één bezoek. Niet “deze week” en niet “lijn 3” in het algemeen. Kies eerst wat dat ding is en schrijf het op.\n\nBij een netbeheerder (verzonnen voorbeeld) komt een monteur twee keer op hetzelfde adres voor dezelfde storing. Is één regel dan het bezoek of de storing? Voor herhaalbezoeken tel je bezoeken, voor de hersteltijd tel je storingen.',
            'Optellen kan later altijd nog, uit elkaar halen niet. Van losse stilstanden maak je zo een weektotaal. Uit een weektotaal haal je nooit meer terug hoe vaak de machine stilstond, of op welk moment.\n\nLeg dus vast op het niveau waarop je vragen verwacht, of één stap fijner.',
          ],
          why: [
            'Telt de ene collega per order en de andere per orderregel, dan tellen ze verschillende dingen. Het cijfer verandert dan zonder dat het werk verandert.',
            'Een totaal gooit informatie weg. Veel stilstand kan één grote storing zijn of een hele reeks korte, en die vragen een heel andere aanpak.',
          ],
          simpler: [
            'Denk aan de was tellen. Tel je sokken of paren? Allebei kan, maar wie halverwege wisselt, krijgt een aantal waar niemand iets aan heeft.',
            'Denk aan een smoothie. Van losse stukken fruit maak je er zo een, maar uit het glas haal je de banaan niet meer terug. Bewaar dus de stukken als je later nog wilt kiezen.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'fields',
          title: 'Welke velden je nodig hebt',
          teach: [
            'Elke regel zegt minstens drie dingen. Welke: een nummer of naam waaraan je dit ene geval terugvindt. Wat: wat er gebeurde. Wanneer: de datum, en het tijdstip als dat ertoe doet.\n\nZonder “welke” kun je niet natellen of terugzoeken. Zonder “wanneer” weet je niet in welke week het geval hoort.',
            'Voeg alleen velden toe die je voor het cijfer of de eerste vervolgvraag nodig hebt, en zorg dat ze gevuld worden. In een studie naar werkorders voor gebouwonderhoud (Conte en collega’s, 2021, één casus) vertekenden ontbrekende waarden de KPI’s die eruit kwamen.\n\nNoteer liever het gegeven dan je oordeel: twee datums in plaats van “op tijd: ja”.',
          ],
          why: [
            'Met een kenmerk leg je een regel naast een werkbon of het systeem. Met een datum tel je per periode en zie je of er iets verandert.',
            'Een oordeel kun je later niet herzien. Bewaar je beide datums, dan zie je ook hoeveel dagen te laat het was, of pas je een andere grens toe.',
          ],
          simpler: [
            'Denk aan een bon voor de garantie. Er staat op welk apparaat het is, wat je deed (kopen) en wanneer. Mist een van die drie, dan sta je aan de balie met lege handen.',
            'Denk aan de weegschaal tijdens het afvallen. Schrijf je je gewicht op, dan kun je later van alles uitrekenen. Schrijf je alleen “goed” of “niet goed” op, dan blijft daar niets van over.',
          ],
          pictures: [
            {
              id: 'perf.data.record.line',
              alt: 'Tabel met één orderregel en vier ingevulde velden: ordernummer, regelnummer, afgesproken leverdatum en werkelijke leverdatum.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Voorbeeld bij een onderdelenfabrikant (verzonnen). De vraag: welk deel van de leveringen is op tijd?\n\nStap 1, wat is één geval? Eén orderregel, want twee artikelen op dezelfde order kunnen op verschillende dagen vertrekken.\nStap 2, welke? Ordernummer en regelnummer.\nStap 3, wanneer moest het? De afgesproken leverdatum.\nStap 4, wanneer gebeurde het? De werkelijke leverdatum.\n\nNeem ordernummer 4711, regelnummer 2: afgesproken leverdatum 12 mei, werkelijke leverdatum 14 mei. Deze regel was dus te laat; “op tijd” reken je uit de twee datums. Staan de vier velden al in het ERP (het bedrijfssysteem voor orders), dan hoeft niemand iets extra te typen.',
          },
          ask: ['r2', 'r3', 'c2'],
        },
      ],
      said: 'Wat je op de vloer hoort: “Dat percentage? Dat komt uit een lijstje van Henk.”',
      recall: [
        {
          q: 'Een teamleider wil weten welk deel van de omstellingen binnen de afgesproken tijd lukt. Wat laat je per omstelling in elk geval noteren?',
          options: ['De machine en een cijfer van 1 tot 5 voor hoe soepel het ging', 'De naam van de omsteller en hoe lang een omstelling bij hem meestal duurt', 'Welke omstelling het was, wanneer die begon en wanneer die klaar was', 'De datum en hoeveel omstellingen die dag binnen de tijd bleven'],
          answer: 'Welke omstelling het was, wanneer die begon en wanneer die klaar was',
          why: 'Met begin en einde per omstelling kun je tellen en narekenen. Een cijfer voor soepelheid of een dagtotaal zegt niet hoe lang deze ene duurde.',
        },
        {
          kind: 'best',
          q: 'Een magazijn noteert nu per dag: “14 orders te laat”. De manager wil weten bij welke klanten het misgaat. Wat is het beste voorstel?',
          options: ['Vraag de magazijnchef op vrijdag welke klanten hij die week het vaakst aan de lijn had', 'Tel voortaan per klant per week hoeveel orders er te laat zijn', 'Houd het dagtotaal en zet erbij welke klant die dag het meest miste', 'Leg per te late order een regel vast, met klant, datum en ordernummer'],
          answer: 'Leg per te late order een regel vast, met klant, datum en ordernummer',
          close: 'Tel voortaan per klant per week hoeveel orders er te laat zijn',
          why: 'Per order kun je optellen per klant, per week en per wat je later nog wilt weten. Een weektelling per klant beantwoordt de vraag van vandaag, en is genoeg als je zeker weet dat er geen andere vraag bij komt. De volgende vraag, bijvoorbeeld welke dag het misgaat, kun je er niet mee beantwoorden.',
        },
        {
          q: 'Een werkplaats noteert per reparatie wat er stuk was en of het op tijd klaar was (ja of nee). Wat kun je daarmee later niet meer zien?',
          options: ['Hoeveel dagen de te late reparaties over de afspraak heen gingen', 'Welk deel van de reparaties binnen de afspraak klaar was', 'Welk soort defect het vaakst voorkomt onder de te late reparaties', 'Hoeveel reparaties er in totaal als te laat zijn aangevinkt'],
          answer: 'Hoeveel dagen de te late reparaties over de afspraak heen gingen',
          why: 'Met ja of nee is het verschil in dagen weg. De andere drie tel je nog uit de vinkjes en het soort defect.',
        },
        {
          q: 'Op een klachtenlijst staan het soort klacht, de datum en de afdeling. Een engineer wil vijf klachten over dezelfde pomp nader bekijken. Wat ontbreekt?',
          options: ['Een totaal per soort klacht onder aan de lijst, per maand geteld', 'Een klachtnummer en het serienummer van de pomp in kwestie', 'Het tijdstip tot op de minuut waarop de klachten binnenkwamen', 'De naam van de medewerker die de klacht heeft ingevoerd'],
          answer: 'Een klachtnummer en het serienummer van de pomp in kwestie',
          why: 'Zonder kenmerk vind je de klacht en de pomp niet terug. Een totaal of een tijdstip helpt daar niet bij. “Er was iets met een pomp” is een verhaal voor bij de koffie, nog geen geval.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Een netbeheerder meldt alleen: “80% van de storingen is binnen vier uur verholpen.” De lijst met storingen heb je niet. Welke vragen blijven dan open? Kies alle juiste antwoorden.',
          options: ['Welke storingen duurden langer dan vier uur?', 'Hoeveel procent is binnen vier uur verholpen?', 'Hoeveel procent duurde langer dan vier uur?', 'Waar zaten de storingen die te lang duurden?', 'Klopt het als een collega het natelt?'],
          answers: ['Welke storingen duurden langer dan vier uur?', 'Waar zaten de storingen die te lang duurden?', 'Klopt het als een collega het natelt?'],
          why: 'Voor welke, waar en natellen heb je de losse regels nodig. Binnen of buiten vier uur volgt al uit het percentage zelf.',
        },
        {
          kind: 'match',
          q: 'Je gaat iets meten en maakt een lijst met per gebeurtenis of ding één regel. Wat die regel is, hangt af van de vraag die je wilt beantwoorden. Koppel elke vraag aan de juiste regel.',
          pairs: [
            ['Hoe vaak staat de pers stil?', 'Eén stilstand'],
            ['Hoe vaak moet een klant opnieuw bellen?', 'Eén telefoontje'],
            ['Welke leveringen waren te laat?', 'Eén orderregel: één artikel op een bestelling'],
            ['Hoe snel is een storing verholpen?', 'Eén storing'],
          ],
          why: 'Elke regel is het ding dat je telt. Wil je weten hoe vaak de pers stilstaat, dan krijgt elke stilstand een eigen regel. Van één bestelling kan het ene artikel op tijd zijn en het andere te laat; daarom tel je leveringen per orderregel.',
        },
        {
          kind: 'all',
          q: 'Een netbeheerder wil weten welk deel van de monteursbezoeken op de afgesproken dag begint. Welke velden zijn daarvoor per bezoek nodig? Kies alle juiste antwoorden.',
          options: ['De reistijd van de monteur', 'De naam van de teamleider', 'Een nummer van het bezoek', 'De afgesproken dag', 'Of de klant op de dag van het bezoek tevreden was', 'De dag waarop het bezoek begon'],
          answers: ['Een nummer van het bezoek', 'De afgesproken dag', 'De dag waarop het bezoek begon'],
          why: 'Welk bezoek, wanneer afgesproken en wanneer begonnen: daaruit volgt het cijfer. De rest beantwoordt een andere vraag.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant (verzonnen voorbeeld) schrijft de ploegleider van het spuitgieten elke vrijdag één getal op het bord: “storingsuren deze week”. Hij schat het uit zijn hoofd. De fabrieksmanager wil nu weten welke machine de meeste tijd kost.',
        ask: 'Wat stel je de ploegleider voor?',
        model: 'Ik zou zeggen dat zijn weekgetal niet meer uit elkaar te halen is, en vragen of we vier weken lang elke stilstand kunnen noteren: welke machine, welke dag, hoeveel minuten. Meer velden niet. Na vier weken tellen we op per machine, en dan heeft hij ook nog steeds zijn weekgetal.',
        rubric: [
          'Legt uit dat het weektotaal de vraag per machine niet kan beantwoorden',
          'Stelt een regel per stilstand voor met machine, datum en duur',
          'Houdt het klein en laat zien wat de ploegleider eraan heeft',
        ],
        pushback: {
          lines: [
            'Ik ken mijn machines. Ik kan je zo zeggen dat het machine 4 is.',
            'Mijn mensen hebben wel wat anders te doen dan streepjes zetten.',
          ],
          model: 'Dat kan heel goed, en dan laat het lijstje dat zien, met minuten erbij. Daarmee sta je sterker bij de fabrieksmanager dan met een schatting. Het is per stilstand drie dingen opschrijven, vier weken lang. Zullen we het morgen één dienst proberen?',
          rubric: [
            'Neemt zijn kennis serieus zonder die als bewijs te nemen',
            'Noemt wat het hem oplevert',
            'Houdt de moeite klein en biedt een proef aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke regels er onder een cijfer als “92% op tijd” zitten en wat er in zo’n regel staat.',
      terms: [
        { term: 'KPI', def: 'Een cijfer waarmee je volgt hoe het werk gaat, zoals het deel van de leveringen dat op tijd is.' },
        { term: 'Registratie', def: 'Een vastgelegde regel over één ding: welk geval, wat er gebeurde en wanneer.' },
        { term: 'Veld', def: 'Eén vakje of kolom in een registratie, zoals de afgesproken leverdatum.' },
      ],
    },
    {
      id: 'perf.data.routine',
      gist: 'Gebruik wat er al is, vraag weinig, probeer het één dienst en laat de ploeg zien wat ermee gebeurt.',
      title: 'Een registratie die mensen volhouden',
      pre: [
        {
          q: 'Een ploeg op een verpakkingslijn gaat stilstanden bijhouden. Wat is een goed begin?',
          options: ['Ontwerp een volledig formulier en deel het maandag aan de drie ploegen uit', 'Vraag de ploegleider een maand lang op te schrijven wat hem opvalt', 'Koop tablets, zodat de operators niets op papier hoeven te zetten', 'Kijk met de operators mee wat machine en logboek nu al vastleggen'],
          answer: 'Kijk met de operators mee wat machine en logboek nu al vastleggen',
          why: 'Wat er al ligt kost niemand extra tijd, en je ziet wat er echt ontbreekt. Een nieuw formulier of nieuwe apparatuur komt daarna.',
        },
      ],
      parts: [
        {
          id: 'existing',
          title: 'Eerst kijken wat er is',
          teach: [
            'Voor je iets nieuws laat invullen, kijk je eerst wat er al is: een logboek, tellers op de machine, werkorders, tijdstempels in het systeem, het briefje bij de overdracht. Loop een dienst mee en kijk ook of het echt gevuld wordt. Een kolom in een logboek die half leeg blijft, heb je in feite niet.\n\nWat hier volgt is praktijkervaring. Gecontroleerd onderzoek naar deze stappen hebben we niet gevonden.',
          ],
          why: [
            'Een formulier zegt wat de bedoeling was. Alleen op de vloer zie je wat erin komt te staan, en wat je al hebt hoeft niemand dubbel te schrijven.',
          ],
          simpler: [
            'Denk aan koken. Voor je naar de winkel gaat, kijk je in de kast. Wat er al staat, koop je niet nog een keer, en je ziet meteen wat echt ontbreekt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'few',
          title: 'Weinig velden',
          teach: [
            'Houd het bij een handvol velden. Elk veld moet een vraag beantwoorden die iemand echt gaat stellen. Bij stilstand is dat vaak: welke machine, hoeveel minuten, waarom. Datum en dienst staan bovenaan het blad, die vul je één keer in.\n\nDe toets per veld: wat doen we anders als we dit weten? Geen antwoord, dan gaat het eraf.',
          ],
          why: [
            'Iemand vult dit in terwijl de machine weer op gang moet. Hoe langer de regel, hoe vaker die later, half of helemaal niet wordt ingevuld.',
          ],
          simpler: [
            'Denk aan een formulier bij de huisarts. Drie vragen vul je netjes in. Bij drie kantjes ga je gokken, overslaan of uitstellen, en later weet je het niet meer.',
          ],
          ask: ['r1'],
        },
        {
          id: 'reasons',
          title: 'Een korte redenenlijst',
          teach: [
            'Voor het “waarom” geef je een redenenlijst: een korte lijst in de woorden van de ploeg, om uit te kiezen. Kies de redenen zo dat er per stilstand maar één past, en dat er bij elke reden iemand is die er iets aan kan doen.\n\nZet er “anders” bij, met een paar woorden toelichting. Komt daar steeds hetzelfde terug, maak er dan een eigen reden van.',
            'Een blad waarop je alleen kruisjes of streepjes zet, heet een turflijst (check sheet); de les over datatools in Engineering laat er meer van zien. Voor een eenmalige nulmeting in een project is er het dataverzamelplan uit de module Meten. Hier gaat het om iets dat elke week doorloopt.',
          ],
          why: [
            'Vrije tekst geeft tien woorden voor hetzelfde probleem, die niemand kan optellen. Zonder “anders” kiest iemand een reden die niet klopt.',
            'Een eenmalige meting mag best wat moeite kosten, want ze houdt op. Wat elke week terugkomt, moet ook op een drukke dag nog lukken.',
          ],
          simpler: [
            'Denk aan de kaart in een lunchroom. Met vaste gerechten tel je zo wat het best verkoopt. Schrijft elke klant zijn eigen omschrijving op, dan ben je avonden aan het sorteren.',
            'Denk aan het verschil tussen één weekend verhuizen en elke ochtend naar je werk. Het eerste mag zwaar zijn. Het tweede moet ook kunnen als je slecht geslapen hebt.',
          ],
          pictures: [
            {
              id: 'perf.data.routine.sheet',
              alt: 'Blad voor één dienst met drie stilstanden: per regel de pers, het aantal minuten en een reden uit de korte lijst.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Voorbeeld bij een onderdelenfabrikant (verzonnen). De ploeg van de persafdeling wil weten waar de stilstand zit. Samen met de operators maak je dit blad voor één dienst:\n\nMachine | Minuten | Reden\nPers 1 | 15 | geen materiaal\nPers 3 | 40 | storing\nPers 2 | 10 | omstellen\n\nBovenaan staan de datum en de dienst. Onderaan staan de redenen: geen materiaal, omstellen, storing, wachten op kwaliteit, anders. Bij elke herstart vult de operator één regel in: pers, minuten en een reden uit die lijst. De ploegleider bewaakt het blad: halverwege de dienst kijkt hij of het gevuld is.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'trial',
          title: 'Eén dienst proberen',
          teach: [
            'Draai eerst een proefdienst: probeer het blad één dienst uit met de mensen die het gaan gebruiken, en sta erbij. Waar aarzelen ze? Welke reden past niet? Wanneer vullen ze in, en wat slaan ze over?\n\nPas het dezelfde week aan. Spreek ook een vast moment af, bijvoorbeeld bij elke herstart, niet “als je tijd hebt”. En spreek af wie het blad bewaakt: één persoon, met naam.',
          ],
          why: [
            'Aan een bureau zie je niet dat er geen pen ligt, dat “wachten” twee dingen betekent of dat het blad te ver van de machine hangt.',
          ],
          simpler: [
            'Denk aan een nieuwe route naar je werk. Op de kaart lijkt die prima. Pas als je hem rijdt, merk je de open brug, de wegwerkers en de afslag die je steeds mist.',
          ],
          ask: ['r3'],
        },
        {
          id: 'back',
          title: 'Het team ziet het terug',
          teach: [
            'Laat de ploeg zien wat er met het blad gebeurt. Bespreek bij de dagstart kort de grootste reden, zeg wat ermee gedaan wordt en door wie, en kom daarop terug. Kun je er niets aan doen, zeg dat dan ook.\n\nBespreek het probleem, niet wie het opschreef.',
          ],
          why: [
            'Wie iets invult en er nooit meer van hoort, merkt dat zijn werk in een la verdwijnt. De regels worden dunner en het cijfer onbetrouwbaar.',
          ],
          simpler: [
            'Denk aan een ideeënbus op kantoor. Hoor je nooit wat er met je briefje is gebeurd, dan schrijf je geen tweede. Eén zichtbare reparatie doet meer dan een oproep om mee te doen.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je in projecten hoort: “We hielden dat drie weken bij, en toen is het doodgebloed.”',
      recall: [
        {
          q: 'Een onderhoudsmanager wil de wachttijd op onderdelen volgen en heeft een nieuw invulblad klaarliggen. Wat doe je voor hij het uitdeelt?',
          options: ['Je laat de kwaliteitsafdeling de opmaak van het blad nakijken', 'Je gaat na wat werkorders en magazijnsysteem hierover al bijhouden', 'Je vraagt de monteurs of ze het nieuwe blad nuttig en duidelijk vinden', 'Je spreekt met hem af welke streefwaarde de wachttijd moet halen'],
          answer: 'Je gaat na wat werkorders en magazijnsysteem hierover al bijhouden',
          why: 'Misschien legt het systeem al vast wanneer een onderdeel is aangevraagd en wanneer het is meegegeven. Het verschil daartussen is de wachttijd. Dan hoeven de monteurs veel minder in te vullen, of niets.',
        },
        {
          q: 'Een engineer wil op het stilstandblad het veld “olietemperatuur” erbij, “want dat kan ooit handig zijn”. Wat is je reactie?',
          options: ['Toevoegen, want later haal je dit niet meer terug', 'Vragen of de operator tijd heeft om het af te lezen, en het dan opnemen', 'Vragen welk besluit ervan afhangt, en het veld anders niet opnemen', 'Weigeren, want op een stilstandblad horen hooguit drie velden te staan'],
          answer: 'Vragen welk besluit ervan afhangt, en het veld anders niet opnemen',
          why: 'Een veld zonder vraag kost elke keer tijd en maakt de andere velden slechter gevuld. Heeft hij wel een vraag, dan kan het tijdelijk mee.',
        },
        {
          q: 'Een teamleider zet op de redenenlijst voor stilstand: “productieprobleem”. Wat is daar mis mee?',
          options: ['Er staat niet bij op welke machine en bij welk product het speelde', 'Hij klinkt negatief, waardoor operators hem liever niet aankruisen', 'Niets, want bij zo’n ruime reden zal een operator niet snel verkeerd kiezen', 'Hij wijst niemand aan die er iets aan kan doen, bijna alles past eronder'],
          answer: 'Hij wijst niemand aan die er iets aan kan doen, bijna alles past eronder',
          why: 'Een reden waar alles onder past, staat straks bovenaan en zegt niets. Splits hem in redenen waar iemand mee aan de slag kan.',
        },
        {
          q: 'Een ploeg probeert één dienst lang een nieuw invulblad voor stilstand uit. De operator vult het pas bij de overdracht in, uit zijn hoofd. Wat verander je voordat de andere ploegen ermee beginnen?',
          options: ['Het moment of de plek van invullen; daarna probeer je het opnieuw', 'De houding van de operator; de ploegleider spreekt hem daarop aan', 'Niets, zolang het blad aan het einde van de dienst maar vol is', 'De manier van meten; een automatisch systeem vervangt het blad'],
          answer: 'Het moment of de plek van invullen; daarna probeer je het opnieuw',
          why: 'Wie aan het eind uit zijn hoofd invult, vergeet korte stops en rondt minuten af. Vaak is dat geen onwil: het blad lag te ver weg of er was even geen tijd. Verander dus eerst waar of wanneer hij invult. Daar is zo’n proefdienst voor.',
        },
        {
          kind: 'best',
          q: 'Na een maand wordt het stilstandblad steeds leger. De ploegleider wil er iets aan doen. Wat is het beste voorstel?',
          options: ['Herinner de ploeg een paar weken lang bij de dagstart dat invullen verplicht is', 'Maak het invullen onderdeel van de jaarlijkse beoordeling van de operators', 'Laat zien wat er met de vorige regels is gebeurd en pak samen één reden aan', 'Zet de ploegen op een ranglijst naar het aantal ingevulde regels'],
          answer: 'Laat zien wat er met de vorige regels is gebeurd en pak samen één reden aan',
          close: 'Herinner de ploeg een paar weken lang bij de dagstart dat invullen verplicht is',
          why: 'Het blad wordt al een maand leger. Mensen blijven invullen als ze merken dat hun regels iets veranderen. Een herinnering werkt even, en is genoeg als de ploeg het een keer vergat. Druk of een ranglijst levert vooral ingevulde vakjes op, geen betrouwbare regels.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Een ploeg gaat omsteltijden volgen. Waar kun je al gegevens vinden voor je iets nieuws vraagt? Kies alle juiste antwoorden.',
          options: ['De streefwaarde voor omsteltijden op het bord', 'Tellers en tijdstempels van de machine', 'Het overdrachtsboek van de ploegen', 'De werkinstructie voor het omstellen', 'Werkorders in het onderhoudssysteem'],
          answers: ['Tellers en tijdstempels van de machine', 'Het overdrachtsboek van de ploegen', 'Werkorders in het onderhoudssysteem'],
          why: 'Die drie leggen nu al iets vast. Een streefwaarde en een werkinstructie zeggen wat de bedoeling is, niet wat er gebeurde.',
        },
        {
          kind: 'all',
          q: 'Operators noteren sinds een week bij elke stilstand van de machine een reden uit een lijst, met zo nodig een toelichting. Heel vaak kiezen ze “anders”. Wat doe je? Kies alle juiste antwoorden.',
          options: ['“Anders” van de lijst halen', 'De toelichtingen bij die regels lezen', 'Per toelichting een aparte reden toevoegen', 'Van wat vaak terugkomt een eigen reden maken', 'De ploeg vragen welke reden ze misten'],
          answers: ['De toelichtingen bij die regels lezen', 'Van wat vaak terugkomt een eigen reden maken', 'De ploeg vragen welke reden ze misten'],
          why: 'De toelichtingen en de ploeg zeggen wat de lijst mist. Zonder “anders” of met een reden per toelichting kun je niet meer tellen.',
        },
        {
          kind: 'match',
          q: 'Operators houden sinds een paar weken op papier bij waarom de machine stilstaat. Je ziet dat het niet goed loopt. Koppel elk probleem aan wat je dan doet.',
          pairs: [
            ['Operators twijfelen tussen twee redenen', 'De redenen scherper maken'],
            ['Regels komen pas bij de overdracht', 'Moment of plek veranderen'],
            ['Het blad wordt steeds leger', 'Laten zien wat ermee gebeurt'],
            ['Niemand gebruikt een van de velden', 'Het veld schrappen'],
          ],
          why: 'Zoek bij elk probleem de oorzaak. Twijfel ontstaat als twee redenen op elkaar lijken. Laat invullen ontstaat als het blad op het moment zelf niet bij de hand is. Een blad wordt leger als niemand merkt dat er iets mee gebeurt. En een veld dat niemand gebruikt, kost alleen tijd.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder (verzonnen voorbeeld) heeft de teamleider van een onderhoudsploeg een formulier met veertien velden gemaakt om wachttijd te volgen. Maandag moet iedereen ermee beginnen. Een monteur rolt met zijn ogen.',
        ask: 'Wat zeg je tegen de teamleider?',
        model: 'Ik zou zeggen: goed dat je de wachttijd wilt zien. Daarna vraag ik per veld: wat doen we anders als we dit weten? Ik zou eerst kijken wat de werkorders al geven, de rest terugbrengen tot een paar velden en een korte redenenlijst, en het eerst één dienst met twee monteurs proberen.',
        rubric: [
          'Kijkt eerst wat er al wordt vastgelegd',
          'Brengt het aantal velden terug met een toets per veld',
          'Stelt een proef van één dienst met de monteurs voor',
        ],
        pushback: {
          lines: [
            'Als ik het nu niet uitvraag, moet ik ze er later weer mee lastigvallen.',
            'Ik heb dit al aangekondigd. Een proefje kost weer een week.',
          ],
          model: 'Liever later één veld erbij dan nu een formulier dat half leeg blijft. Je kunt maandag gewoon beginnen, als proef met twee monteurs en vijf velden. Dan stel je niets uit en heb je vrijdag al echte regels om naar te kijken. Zullen we de velden nu samen kiezen?',
          rubric: [
            'Legt uit dat veel velden slechtere gegevens geven',
            'Houdt zijn startdatum overeind als proef',
            'Biedt aan de velden samen te kiezen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je met een ploeg een registratie opzet die over drie maanden nog loopt.',
      terms: [
        { term: 'Turflijst', def: 'Een blad waarop je bij elk voorval een streepje of kruisje zet, ook wel check sheet.' },
        { term: 'Redenenlijst', def: 'Een korte vaste lijst met oorzaken in de woorden van de ploeg, om uit te kiezen.' },
        { term: 'Proefdienst', def: 'Eén dienst waarin je een nieuw blad uitprobeert voordat iedereen ermee werkt.' },
      ],
    },
    {
      id: 'perf.data.method',
      gist: 'Kies de manier van verzamelen bij het doel, niet nauwkeuriger dan nodig, en spreek vooraf af wanneer je stopt of herziet.',
      title: 'Met de hand, uit het systeem of een steekproef?',
      pre: [
        {
          q: 'Je wilt weten waarop een onderhoudsmonteur het vaakst moet wachten. Het systeem legt dat niet vast. Wat is een verstandige eerste stap?',
          options: ['Monteurs een paar weken lang bij elke wachttijd kort de oorzaak laten turven', 'Monteurs voortaan hun werkdag en wachttijd per minuut laten bijhouden', 'Wachten tot het systeem is aangepast en dit zelf kan bijhouden', 'De planner laten schatten waarop monteurs wachten en dat op het bord zetten'],
          answer: 'Monteurs een paar weken lang bij elke wachttijd kort de oorzaak laten turven',
          why: 'Na een paar weken turven zie je welke oorzaak het vaakst voorkomt, en dan stopt het weer. Elke minuut bijhouden kost veel meer werk, wachten op een nieuw systeem duurt lang en een schatting van de planner is een gok.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Drie manieren',
          teach: [
            'Je kunt op drie manieren aan gegevens komen. Uit een systeem: je haalt op wat al geboekt is. Automatisch: een machine of sensor meet zelf. Met de hand: iemand noteert of turft.\n\nDe les over machinedata in Engineering vat het samen: machines zijn goed in wanneer en hoe lang, mensen zijn nodig voor het waarom. De steekproef uit de titel is een andere keuze: hoeveel gevallen je bekijkt. Die komt hierna.',
            'Let bij het kiezen op drie dingen: waar is het cijfer voor, wat kost het de mensen, en wat kan er misgaan? Een systeem is goedkoop, maar telt volgens zijn eigen definitie en weet alleen wat geboekt is. Automatisch meten geeft precieze tijden, maar moet eerst worden ingericht en ziet de oorzaak niet. Met de hand volgt jouw definitie, maar kost elke keer tijd en wordt vergeten of mooier gemaakt.',
          ],
          why: [
            'De drie verschillen in wat ze kosten en waar ze de fout in gaan. Daarom kies je per cijfer, en niet één keer voor alles.',
            'Geen manier is gratis en foutloos. Wie alleen kiest wat voor hemzelf handig is, legt de last of de fout bij een ander.',
          ],
          simpler: [
            'Denk aan bijhouden hoeveel je loopt. Je kunt terugkijken in je agenda, een stappenteller dragen of het zelf opschrijven. Elk kost een ander soort moeite en vergeet iets anders.',
            'Denk aan de keuze tussen fiets, bus en auto. Welke het beste is, hangt af van waar je heen moet, wat je ervoor over hebt en wat er onderweg kan tegenzitten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sample',
          title: 'Alles of een steekproef',
          teach: [
            'Alles vastleggen hoeft niet altijd. Een steekproef (een deel van de gevallen) is vaak genoeg als je wilt weten hoe groot iets ongeveer is of wat het vaakst voorkomt. Je hebt alles nodig als elk geval actie vraagt, zoals een veiligheidsincident, of als een klant of wet het eist.',
            'Trek de steekproef zo dat elk geval een kans heeft. Niet alleen de dagdienst, niet alleen rustige momenten, niet wat bovenop ligt. Loten werkt, of elke zoveelste in volgorde van binnenkomst. Let op dat die stap niet gelijkloopt met een vast ritme, anders pak je steeds dezelfde weekdag.',
          ],
          why: [
            'Het doel bepaalt of een gemist geval kwaad kan. Voor een beeld van het geheel niet, voor iets dat je per geval moet oppakken wel.',
            'Een scheve steekproef blijft scheef, hoe groot je hem ook maakt. Wat je nooit trekt, zoals de nachtdienst, kom je niet te weten.',
          ],
          simpler: [
            'Denk aan soep proeven. Eén lepel uit een goed geroerde pan zegt genoeg over de smaak. Zoek je een laurierblad dat eruit moet, dan moet je door de hele pan.',
            'Denk aan mensen vragen hoe vaak ze sporten, en alleen bij de uitgang van de sportschool gaan staan. Al vraag je er heel veel, je hoort niets over wie thuis op de bank zit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'precision',
          title: 'Zo precies als nodig',
          teach: [
            'Vraag niet meer precisie dan het besluit gebruikt. Wil je weten welke machine verreweg de meeste stilstand heeft, dan zijn minuten afgerond op vijf goed genoeg. Wil je zien of een omstelling van acht naar zes minuten is gegaan, dan niet.\n\nVuistregel uit de praktijk: de onnauwkeurigheid moet duidelijk kleiner zijn dan het verschil dat je wilt zien. En wie alleen lange stilstanden noteert, ziet de korte niet.',
          ],
          why: [
            'Precisie kost bij elke regel tijd van wie noteert. Die tijd is verspild als een grovere meting tot hetzelfde besluit leidt.',
          ],
          simpler: [
            'Denk aan een recept. Voor een pan soep snijd je de ui op het oog. Voor een taart weeg je het bakpoeder, omdat een kleine afwijking daar het resultaat verandert.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'stop',
          title: 'Wanneer stop je?',
          teach: [
            'Spreek vóór je begint af wanneer je stopt of opnieuw kijkt. Een einddatum past bij een vraag die je één keer beantwoordt: “vier weken turven waar de stilstand zit”. Een herzieningsdatum past bij een cijfer dat blijft: “op 1 april kijken we of de velden nog kloppen”.\n\nZet die datum op het blad, met een naam. Of je het cijfer überhaupt nodig hebt, is een eerdere vraag; die hoort bij de les Kiezen en schrappen in de module Indicatoren die sturen.',
          ],
          why: [
            'Beginnen vraagt een besluit, doorgaan niet. Zonder datum op papier blijft een tijdelijk lijstje liggen tot iemand zich afvraagt waar het voor was.',
          ],
          simpler: [
            'Denk aan een proefabonnement. Zet je de einddatum niet in je agenda, dan betaal je maandenlang door zonder dat je daar ooit voor hebt gekozen.',
          ],
          example: {
            kind: 'faded',
            text: 'Voorbeeld op een kantoor (verzonnen). De binnendienst van een onderdelenfabrikant wil weten waarom offertes te laat de deur uit gaan. Het systeem kent de datum van aanvraag en van verzending, niet de reden. Er komen veel aanvragen binnen en het team is klein en druk.',
            ask: 'Welke gegevens haal je waarvandaan, van welke offertes, en tot wanneer?',
            reveal: 'De datums haal je uit het systeem, voor alle offertes: dat kost niemand tijd. De reden zet iemand met de hand bij een steekproef, bijvoorbeeld elke vijfde te late offerte, met een korte redenenlijst. Spreek een einddatum af, bijvoorbeeld na vier weken, en kijk dan of je genoeg weet om iets te veranderen.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je in projecten hoort: “Kan het systeem dat niet gewoon bijhouden?”',
      recall: [
        {
          kind: 'best',
          q: 'Een planner wil per week weten hoeveel orders later vertrekken dan beloofd. De beloofde datum en de echte vertrekdatum staan allebei in het ordersysteem. De mensen van de verzending hebben het druk. Wat is het beste voorstel?',
          options: ['Laat de mensen van de verzending de te late orders turven', 'Haal beide datums uit het systeem en maak een overzicht per week', 'Plaats scanners bij de laaddeur, zodat het vertrek automatisch wordt gemeten', 'Vraag de teamleider op vrijdag hoeveel orders er volgens hem te laat waren'],
          answer: 'Haal beide datums uit het systeem en maak een overzicht per week',
          close: 'Plaats scanners bij de laaddeur, zodat het vertrek automatisch wordt gemeten',
          why: 'De gegevens zijn er al, dus niemand hoeft iets extra’s op te schrijven. Scanners zijn pas de moeite waard als blijkt dat de vertrekdatum in het systeem vaak niet klopt.',
        },
        {
          q: 'Een netbeheerder wil weten hoe vaak monteurs bij een bezoek een onderdeel missen. Elk bezoek noteren is te veel. Welke steekproef geeft het beste beeld?',
          options: ['De bezoeken van de twee monteurs die meestal het netst registreren', 'De bezoeken op maandag, want dan is de planning meestal het rustigst', 'De bezoeken waarvan een monteur zelf vindt dat noteren de moeite is', 'Elk zevende bezoek uit de planning, van alle monteurs en weekdagen'],
          answer: 'Elk zevende bezoek uit de planning, van alle monteurs en weekdagen',
          why: 'Zo tellen alle monteurs en alle dagen mee, dus de steekproef lijkt op het echte werk. Kies je de nette monteurs of de rustige maandag, dan missen er misschien minder onderdelen dan normaal. Het cijfer lijkt dan beter dan het is.',
        },
        {
          q: 'Een team wil weten of een nieuwe klem de wisseltijd van ongeveer 90 seconden verkort. Nu noteren ze hele minuten. Wat zeg je?',
          options: ['Blijf hele minuten noteren, want fijner meten kost de operators veel te veel moeite', 'Meet in seconden, want de winst die je verwacht valt anders weg in de afronding', 'Noteer de wissels die duidelijk langer dan een minuut duren, de rest niet', 'Meet de wisseltijd tot op honderdsten, zodat niemand eraan kan twijfelen'],
          answer: 'Meet in seconden, want de winst die je verwacht valt anders weg in de afronding',
          why: 'De verwachte winst is kleiner dan een minuut. Alleen lange wissels noteren geeft een scheef beeld, en honderdsten voegen niets toe.',
        },
        {
          q: 'Een netbeheerder zoekt een keer uit waarom koppelingen lekken. Daarnaast gaat hij blijvend per week tellen hoe vaak een monteur moet terugkomen. Welke afspraak over die twee past?',
          options: ['Beide een herzieningsdatum, zodat je ze allebei zo lang mogelijk houdt', 'Beide een einddatum na vier weken, dan blijft er niets onnodig liggen', 'De uitzoekactie krijgt een einddatum, het weekcijfer een datum om te herzien', 'De uitzoekactie loopt tot het lekken stopt, het weekcijfer krijgt een einddatum'],
          answer: 'De uitzoekactie krijgt een einddatum, het weekcijfer een datum om te herzien',
          why: 'Een eenmalige vraag houdt op als ze beantwoord is. Een blijvend cijfer bekijk je op een afgesproken moment opnieuw.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je kunt op drie manieren bijhouden wanneer en waarom een machine stilstaat. Koppel elke manier aan haar zwakke plek.',
          pairs: [
            ['Uit een systeem', 'Weet alleen wat er geboekt is'],
            ['Automatisch meten', 'Ziet dat iets stopt, niet waarom'],
            ['Met de hand', 'Wordt bij drukte vergeten'],
          ],
          why: 'Een systeem kent alleen wat iemand heeft ingevoerd. Een teller op de machine ziet dat die stopt, maar niet waarom. Een mens weet dat vaak wel, maar schrijft het bij drukte niet altijd op. Daarom combineer je er soms twee.',
        },
        {
          kind: 'all',
          q: 'In een magazijn en op een lijn noteert het personeel elke duur afgerond op vijf minuten. Welke vragen kun je met zulke ruwe tijden goed genoeg beantwoorden? Kies alle juiste antwoorden.',
          options: ['Is het wisselen van een rol van zeven naar vijf minuten gegaan?', 'Welke van onze drie laaddeuren heeft verreweg de meeste wachttijd?', 'Is onze stilstand vooral storing of wachten op materiaal?', 'Hoe vaak stopt de band korter dan een minuut?'],
          answers: ['Welke van onze drie laaddeuren heeft verreweg de meeste wachttijd?', 'Is onze stilstand vooral storing of wachten op materiaal?'],
          why: 'Grote verschillen overleven het afronden. Een verschil van twee minuten en stops van onder een minuut verdwijnen erin.',
        },
        {
          kind: 'match',
          q: 'Je kiest hoe je gegevens verzamelt: alles vastleggen, een steekproef, uit het systeem halen, of tijdelijk verzamelen tot een einddatum. Welke manier past bij welke situatie?',
          pairs: [
            ['Elke lekkage moet dezelfde dag worden opgevolgd', 'Alles vastleggen'],
            ['Ongeveer weten waar de wachttijd zit', 'Een steekproef nemen'],
            ['Vertrekdatums die al geboekt worden', 'Uit het systeem halen'],
            ['Een eenmalige zoektocht naar een oorzaak', 'Een einddatum afspreken'],
          ],
          why: 'Moet je bij elke lekkage iets doen, dan mag er geen ontbreken. Voor een globaal beeld is een deel genoeg. Wat al geboekt wordt, hoeft niemand nog eens op te schrijven. En een zoektocht is klaar als je de oorzaak kent, dus spreek je een einde af.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder (verzonnen voorbeeld) wil de manager weten waarom storingsploegen soms lang onderweg zijn. Hij stelt voor dat alle monteurs voortaan elke rit met begin, einde en reden in een app zetten, zonder einddatum.',
        ask: 'Wat adviseer je?',
        model: 'Ik zou vragen waarvoor hij het wil gebruiken. Begin- en eindtijden van ritten staan waarschijnlijk al in de planning; die halen we daar op. Gps-gegevens uit de busjes gebruiken we niet zonder eerst met de ondernemingsraad te praten. De reden vragen we alleen bij een steekproef van de lange ritten, met een korte lijst, verspreid over ploegen en diensten, en we spreken nu af dat het na zes weken stopt.',
        rubric: [
          'Gebruikt wat al geregistreerd wordt voor de tijden',
          'Stelt een eerlijke steekproef voor de reden voor',
          'Spreekt vooraf een einde of herziening af',
        ],
        pushback: {
          lines: [
            'Met een steekproef mis ik gevallen. Ik wil alles zien.',
            'Een einddatum is zonde. Straks heb ik de cijfers weer nodig.',
          ],
          model: 'Voor de vraag waar de tijd meestal zit, hoef je niet elke rit te hebben; een eerlijke steekproef laat dat zien en spaart je monteurs. Komt er een soort geval dat je altijd moet weten, dan leggen we dat apart vast. En in plaats van stoppen kunnen we na zes weken samen besluiten of het doorgaat.',
          rubric: [
            'Legt uit wanneer een deel genoeg is en wanneer niet',
            'Noemt de last voor de monteurs',
            'Houdt vast aan een moment om te besluiten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je kiest tussen met de hand, uit het systeem en een steekproef.',
      terms: [
        { term: 'Steekproef', def: 'Een deel van de gevallen dat je bekijkt om iets over het geheel te zeggen.' },
        { term: 'Automatisch meten', def: 'Een machine of sensor legt zelf vast wat er gebeurt, met het tijdstip erbij.' },
        { term: 'Herzieningsdatum', def: 'Het vooraf afgesproken moment waarop je kijkt of een verzameling nog nodig is en nog klopt.' },
      ],
    },
    {
      id: 'perf.data.burden',
      gist: 'Tel wat formulieren samen kosten, vraag wie ze gebruikt, wees eerlijk over het doel en laat de juiste persoon stoppen.',
      title: 'Als registreren een last wordt',
      pre: [
        {
          q: 'Een werkplaats gebruikt elf formulieren. Af en toe komt er een formulier bij, maar er wordt bijna nooit een oud formulier afgeschaft. Wat is meestal de reden?',
          options: ['Wetten en klanten stellen de meeste ervan gewoon verplicht', 'Monteurs leggen graag uitgebreid vast wat ze die dag hebben gedaan', 'Toevoegen is makkelijk en niemand is aangewezen om te schrappen', 'Papier is goedkoop, dus een formulier kost het bedrijf niets'],
          answer: 'Toevoegen is makkelijk en niemand is aangewezen om te schrappen',
          why: 'Een nieuw veld voelt zorgvuldig; weghalen voelt als risico en is zelden iemands taak. Een deel kan verplicht zijn, maar zelden alles.',
        },
      ],
      parts: [
        {
          id: 'stays',
          title: 'Waarom formulieren blijven',
          teach: [
            'Een formulier ontstaat na een incident, een audit of een klacht. Iemand voegt een veld toe, niemand haalt er ooit een weg. Na een paar jaar vult een monteur per klus drie keer hetzelfde in.\n\nTel de registratielast daarom eens op: hoeveel minuten per keer, hoe vaak, door hoeveel mensen. Het blijft een schatting, maar het maakt het gesprek concreet.',
            'Er is nog een tweede prijs. Wie bij elke klus vakjes invult waarvan hij het nut niet ziet, vult vaak ook de nuttige op de automatische piloot in. Dit is, zoals de rest van deze les, praktijkervaring en geen getoetst onderzoek.',
          ],
          why: [
            'Toevoegen voelt zorgvuldig, en één persoon kan het zo doen. Schrappen voelt als risico, en meestal is niemand ervoor aangewezen.',
            'Niemand verdeelt zijn aandacht netjes per veld. Het invullen wordt één handeling die zo snel mogelijk klaar moet.',
          ],
          simpler: [
            'Denk aan je sleutelbos. Er komt af en toe een sleutel bij en er gaat er zelden een af. Na jaren sjouw je sleutels mee van deuren die niet meer bestaan.',
            'Denk aan de voorwaarden die je online wegklikt. Omdat het er zo veel zijn, lees je ook die ene niet die er wel toe doet.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'who',
          title: 'Wie heeft er iets aan',
          teach: [
            'Zoek per formulier, liefst per veld, wie het gebruikt. Vraag niet “is dit nuttig?”, want dan zegt iedereen ja. Vraag: wanneer heb je dit voor het laatst gebruikt, en waarvoor?\n\nKijk ook wie de moeite heeft en wie het voordeel. Een monteur die invult voor een rapport dat hij nooit ziet, krijgt er niets voor terug.',
            'Vindt de eigenaar van een rapport het goed, dan kun je het rondsturen even stilleggen en kijken wie ernaar vraagt. Doe dat lang genoeg: bij een kwartaalrapport zegt één maand niets. Het vastleggen loopt door. Kan het rapport verplicht zijn, laat dat dan eerst nakijken.',
          ],
          why: [
            'Nut in het algemeen kun je bij alles verzinnen. Een concreet gebruik met een moment is er wel of niet.',
            'Vraagt niemand ernaar, dan is dat een aanwijzing, nog geen bewijs. Daarom leg je wel vast: een gat in de gegevens vul je later niet meer.',
          ],
          simpler: [
            'Denk aan spullen op zolder. Vraag je of iets nog handig kan zijn, dan mag alles blijven. Vraag je wanneer je het voor het laatst pakte, dan krijg je een eerlijk antwoord.',
            'Denk aan een abonnement op een tijdschrift. Leg het een tijdje niet op tafel en kijk of iemand ernaar zoekt. Het abonnement kun je daarna nog altijd opzeggen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fear',
          title: 'Waar mensen bang voor zijn',
          teach: [
            'Mensen vragen zich af wat er met hun invullen gebeurt. Word ik afgerekend op mijn minuten? Ziet mijn baas hoe vaak ik iets fout had? Wie dat vreest, vult voorzichtig in: ronder, mooier of niet.\n\nVraag ernaar. Zeg eerlijk waar de gegevens voor zijn, wie ze ziet en wat je er niet mee doet. Beloof niets wat je niet kunt waarmaken.',
            'Raakt een registratie aan wat mensen persoonlijk doen, stem dan eerst af met de ondernemingsraad en kijk wat de privacyregels toestaan; de les over meten van mensen in de module Meten gaat daarop in.',
          ],
          why: [
            'Een belofte die later breekt, kost je ook alle volgende registraties. Daarom is een beperkte toezegging die klopt meer waard dan een ruime.',
            'Voor gegevens over personen gelden regels en medezeggenschap die een teamleider of consultant niet zelf opzij kan zetten.',
          ],
          simpler: [
            'Denk aan een buurman die vraagt hoe laat je thuiskomt. Weet je niet waarom, dan houd je het vaag. Zegt hij dat hij een pakje voor je heeft, dan antwoord je gewoon.',
            'Denk aan foto’s maken op een feest van iemand anders. Voor je ze deelt, vraag je of dat mag. Dat beslis je niet in je eentje.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'drop',
          title: 'Stoppen en wie beslist',
          teach: [
            'Stoppen is een besluit van de proceseigenaar, niet van wie er genoeg van heeft. Vraag eerst per formulier of het een verplichte registratie is: eist een wet, een klant of een norm waarvoor het bedrijf gecertificeerd is dit? Laat dat nakijken door wie over kwaliteit of veiligheid gaat, met de eis erbij. “Dat moet van de audit” is nog geen bewijs.',
            'Voor de rest: stop, voeg samen of maak korter. Schrijf op wat stopt, waarom en wanneer je terugkijkt. Haal ook de lege kopieën uit de la. Al ingevulde formulieren bewaar je zolang dat moet.',
          ],
          why: [
            'Een verplichte registratie die wegvalt, merk je vaak pas bij een audit of na een ongeluk, en dan is het gat niet meer te vullen.',
            'Een vastgelegde stop met een terugkijkmoment is terug te draaien. Dat maakt het voor de eigenaar veiliger om ja te zeggen.',
          ],
          simpler: [
            'Denk aan een oude muur in huis die je wilt slopen. Eerst vraag je iemand die het weet of hij iets draagt. Dat je hem lelijk vindt, zegt daar niets over.',
            'Denk aan je kledingkast opruimen. Je zet twijfelgevallen in een doos met een datum erop. Mis je niets, dan gaat de doos weg, en anders haal je het terug.',
          ],
          example: {
            kind: 'faded',
            text: 'Voorbeeld bij een netbeheerder (verzonnen). Monteurs vullen bij elk stationsbezoek vier formulieren in: een veiligheidscontrole, een inspectierapport, een tijdregistratie en een lijst “bijzonderheden”, jaren geleden na een storing ingevoerd. Adres en datum staan op alle vier. Niemand weet wie de vierde nog leest. Een teamleider wil alles schrappen behalve de tijdregistratie.',
            ask: 'Wat doe je met elk van de vier, en wie beslist?',
            reveal: 'Veiligheidscontrole en inspectierapport: eerst de eis laten opzoeken door veiligheid of kwaliteit; zijn ze verplicht, dan hooguit korter. Tijdregistratie: ook eerst de eis nakijken, want werktijden moet een werkgever bijhouden; dan uitzoeken wie de rest gebruikt. Niet alles houden omdat de teamleider dat wil. Bijzonderheden: navragen wie de lijst voor het laatst gebruikte; levert dat niets op en eist niemand hem, dan stoppen met een datum om terug te kijken. Adres en datum nog maar één keer. De proceseigenaar beslist.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je op de vloer hoort: “Weer een formulier. Wie leest dat eigenlijk?”',
      recall: [
        {
          q: 'Een onderhoudschef zegt: “Dat formulier kost maar vier minuten, waar hebben we het over?” Wat is je sterkste reactie?',
          options: ['Stel voor om meteen de helft van de velden te schrappen', 'Tel met hem op hoe vaak het wordt ingevuld en door hoeveel mensen', 'Vraag of de monteurs het formulier liever op een tablet willen invullen', 'Laat het zo, want vier minuten per klus is te weinig om werk van te maken'],
          answer: 'Tel met hem op hoe vaak het wordt ingevuld en door hoeveel mensen',
          why: 'Vier minuten lijkt niets tot je ze optelt. Schrappen of digitaliseren komt pas als je weet wat het kost en wie het gebruikt.',
        },
        {
          q: 'Je vraagt rond over een dagelijkse controlelijst. Welk antwoord laat het best zien dat de lijst echt wordt gebruikt?',
          options: ['De kwaliteitsmanager zegt dat het belangrijk is om zoiets te hebben', 'De auditor heeft twee jaar geleden gezegd dat het er netjes uitzag', 'De teamleider heeft dinsdag door de lijst een klem laten vervangen', 'De operators vullen hem dagelijks volledig en op tijd in, zonder morren'],
          answer: 'De teamleider heeft dinsdag door de lijst een klem laten vervangen',
          why: 'Dat is een concreet gebruik met een moment. Belang, een oud compliment en trouw invullen zeggen niet dat iemand er iets mee doet.',
        },
        {
          q: 'Monteurs noteren per klus hun reistijd. De cijfers zijn verdacht gelijk. Een monteur zegt: “Straks worden we hierop afgerekend.” Wat is het beste dat je kunt doen?',
          options: ['Uitzoeken wie de tijden ziet en waarvoor, en dat bespreken', 'Beloven dat niemand op deze cijfers wordt aangesproken', 'Uitleggen waar jij zelf de reistijden voor nodig hebt', 'De reistijd voortaan uit de gps van de busjes halen'],
          answer: 'Uitzoeken wie de tijden ziet en waarvoor, en dat bespreken',
          why: 'Zijn zorg is wat anderen met de tijden doen. Dat moet je eerst weten; jouw eigen doel uitleggen is dan niet genoeg, en een ruime belofte kun je vaak niet waarmaken. Met gps vullen de monteurs de reistijd niet meer zelf in, maar worden ze gevolgd. Dat moet eerst langs de ondernemingsraad.',
        },
        {
          q: 'Een teamleider wil een wekelijkse keuringslijst schrappen die niemand leest. Een collega zegt: “Die moet van de klant.” Wat doe je?',
          options: ['De lijst voorgoed houden, want met een mogelijke klanteis neem je liever geen risico', 'De lijst schrappen en afwachten of de klant er bij een bezoek naar vraagt', 'De monteurs laten stemmen of de lijst nog iets oplevert voor hun werk', 'De eis laten opzoeken in het contract en de lijst tot dan laten doorlopen'],
          answer: 'De eis laten opzoeken in het contract en de lijst tot dan laten doorlopen',
          why: 'Een gerucht is geen eis, maar kan kloppen. Opzoeken kost weinig; een ontbrekende verplichte registratie is niet meer in te halen.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Je schat wat een inspectieformulier aan werktijd kost. Wat tel je mee? Kies alle juiste antwoorden.',
          options: ['Hoeveel minuten het per keer kost', 'Hoe vaak het per week wordt ingevuld', 'Hoe lang het formulier al bestaat', 'Hoeveel mensen het invullen', 'Hoe netjes het formulier is opgemaakt'],
          answers: ['Hoeveel minuten het per keer kost', 'Hoe vaak het per week wordt ingevuld', 'Hoeveel mensen het invullen'],
          why: 'Vier minuten, tien keer per week, door vijf mensen: dat is ruim drie uur. Hoe oud een formulier is of hoe netjes het eruitziet, kost niemand tijd.',
        },
        {
          kind: 'match',
          q: 'Je vraagt monteurs om voortaan per klus iets te noteren. Ze maken zich zorgen. Koppel elke situatie aan een passende, eerlijke reactie.',
          pairs: [
            ['Een monteur vraagt wie zijn regels ziet', 'Noem wie er toegang heeft'],
            ['Hij vraagt waarom je dit wilt weten', 'Noem de vraag die je ermee beantwoordt'],
            ['Hij vraagt of het in zijn beoordeling komt', 'Zeg alleen toe wat je kunt waarmaken'],
            ['Je lijst houdt per persoon bij wat iemand doet', 'Eerst ondernemingsraad en privacyregels nagaan'],
          ],
          why: '“Maak je geen zorgen” helpt niemand die een echte vraag stelt. Geef antwoord op wat hij vraagt, en beloof over zijn beoordeling niets wat een ander later kan terugdraaien. Volgt je lijst één persoon, dan gaat het om persoonsgegevens. Ga dan eerst na wat mag.',
        },
        {
          kind: 'order',
          q: 'In een werkplaats vullen monteurs steeds meer formulieren in, en niemand weet nog waarvoor. Je wilt een deel laten vervallen. Zet de stappen in de goede volgorde.',
          items: ['Maak een lijst van alle formulieren en hoe vaak ze worden ingevuld', 'Zoek van elk formulier op die lijst uit wie het gebruikt of eist', 'Laat de verantwoordelijke manager op grond daarvan besluiten wat stopt', 'Haal weg wat stopt en kijk op de afgesproken datum terug'],
          why: 'Zonder lijst zie je formulieren over het hoofd. Weet je niet wie een formulier gebruikt of eist, dan schrap je misschien iets wat van de klant moet. Daarom komt het besluit pas daarna. Terugkijken laat zien of iemand het formulier mist.',
        },
      ],
      situation: {
        scene: 'Op het onderhoudskantoor van een onderdelenfabrikant (verzonnen voorbeeld) klagen monteurs dat ze aan het einde van de dag een half uur aan lijsten kwijt zijn. Het afdelingshoofd vraagt jou: “Zeg maar welke ik kan weggooien.”',
        ask: 'Wat doe je?',
        model: 'Ik zou niet meteen aanwijzen. Ik loop een dag mee, tel per lijst de tijd en de frequentie, en vraag bij elke lijst wie hem het laatst gebruikte en waarvoor. Veiligheid en kwaliteit zoeken op wat verplicht is. Dan leg ik het afdelingshoofd een voorstel voor: stoppen, samenvoegen, korter, met een datum om terug te kijken.',
        rubric: [
          'Meet de last en zoekt het gebruik per lijst',
          'Laat verplichtingen nakijken voor er iets verdwijnt',
          'Laat de eigenaar beslissen en plant een terugblik',
        ],
        pushback: {
          lines: [
            'Ik heb geen tijd voor een onderzoek. Jij bent de expert, noem er drie.',
            'Als er bij de audit iets ontbreekt, ben ik degene die hangt.',
          ],
          model: 'Juist omdat jij erop wordt aangesproken, wil ik niet gokken. Van jou heb ik nodig dat ik een dag mag meelopen, plus een uur van iemand van kwaliteit. Deze week krijg je de eerste lijsten die veilig kunnen stoppen of samengaan, met de reden erbij. Wie bij kwaliteit kan ik daarvoor vragen?',
          rubric: [
            'Erkent zijn risico en tijdsdruk',
            'Houdt vast aan nakijken voor schrappen',
            'Belooft een kleine, snelle eerste opbrengst',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je formulieren opruimt zonder een verplichte kwijt te raken.',
      terms: [
        { term: 'Registratielast', def: 'De werktijd en aandacht die alle formulieren samen van mensen vragen.' },
        { term: 'Proceseigenaar', def: 'Degene die verantwoordelijk is voor het werkproces en beslist wat daarin wordt vastgelegd.' },
        { term: 'Verplichte registratie', def: 'Vastleggen dat een wet, klant of norm eist, en dat je niet zelf kunt stoppen.' },
      ],
    },
  ],
};

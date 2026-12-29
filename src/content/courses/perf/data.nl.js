export default {
 "lessons": [
  {
   "id": "perf.data.record",
   "gist": "Een KPI wordt opgebouwd uit losse regels; begin bij het cijfer dat je nodig hebt en werk terug naar de velden.",
   "title": "Wat leg je vast?",
   "pre": [
    {
     "q": "Een onderhoudsploeg wil weten hoe vaak een monteur voor hetzelfde probleem een tweede keer moet komen. Wat leg je het best vast?",
     "options": [
      "Eén regel per monteur per maand, met hoeveel bezoeken hij heeft gedaan",
      "Eén regel per bezoek, met de datum, de klus en of die toen afkwam",
      "Eén regel per klant, met een vinkje als er ooit iets is misgegaan",
      "Op vrijdag een schatting van het aantal herhaalbezoeken van die week"
     ],
     "answer": "Eén regel per bezoek, met de datum, de klus en of die toen afkwam",
     "why": "Met een regel per bezoek zie je welke klus een tweede bezoek kreeg. Totalen en schattingen kun je niet meer uit elkaar halen."
    }
   ],
   "parts": [
    {
     "id": "rows",
     "title": "Van cijfer naar regel",
     "teach": [
      "Een KPI (een cijfer waarmee je het werk volgt) valt niet uit de lucht. Dat cijfer is opgebouwd uit registraties: losse regels die iemand of iets heeft vastgelegd. Achter “92% op tijd” zit een lijst met leveringen, en per levering kun je zeggen: op tijd of niet.\n\nVraagt een engineer hoe jij aan 92% komt, dan moet je die lijst kunnen laten zien.",
      "Begin daarom achteraan. Welk cijfer heb je nodig, en welk besluit hangt eraan? Werk dan terug: wat moet er per geval staan om dat cijfer te kunnen maken?\n\nDouglas Hubbard (How to Measure Anything) wijst erop dat organisaties vaak de verkeerde dingen meten. Wie vanaf de vraag terugwerkt, weet waarom elk gegeven er staat."
     ],
     "why": [
      "Een percentage is de ene telling gedeeld door de andere. Zonder de regels eronder kan niemand natellen of uitzoeken welke gevallen misgingen.",
      "Begin je bij wat toevallig makkelijk te noteren is, dan verzamel je velden die niemand gebruikt, en ontbreekt vaak juist het veld dat je nodig had."
     ],
     "simpler": [
      "Denk aan een kassabon. Onderaan staat een totaal, maar dat is opgebouwd uit losse artikelen. Klopt het bedrag niet, dan kijk je in de regels en niet naar het totaal.",
      "Denk aan boodschappen doen. Je kiest eerst wat je wilt koken en schrijft dan op wat daarvoor nodig is. Andersom kom je thuis met een volle tas en zonder avondeten."
     ],
     "ask": [
      "r0",
      "c0"
     ],
     "model": {
      "id": "perf.data.record.rows",
      "after": 1
     }
    },
    {
     "id": "one",
     "title": "Eén regel is één ding",
     "teach": [
      "Een registratie beschrijft één ding: één order, één stilstand, één bezoek. Niet “deze week” en niet “lijn 3” in het algemeen. Kies eerst wat dat ding is en schrijf het op.\n\nBij een netbeheerder (verzonnen voorbeeld) komt een monteur twee keer op hetzelfde adres voor dezelfde storing. Is één regel dan het bezoek of de storing? Voor herhaalbezoeken tel je bezoeken, voor de hersteltijd tel je storingen.",
      "Optellen kan later altijd nog, uit elkaar halen niet. Van losse stilstanden maak je zo een weektotaal. Uit een weektotaal haal je nooit meer terug hoe vaak de machine stilstond, of op welk moment.\n\nLeg dus vast op het niveau waarop je vragen verwacht, of één stap fijner."
     ],
     "why": [
      "Telt de ene collega per order en de andere per orderregel, dan tellen ze verschillende dingen. Het cijfer verandert dan zonder dat het werk verandert.",
      "Een totaal gooit informatie weg. Veel stilstand kan één grote storing zijn of een hele reeks korte, en die vragen een heel andere aanpak."
     ],
     "simpler": [
      "Denk aan de was tellen. Tel je sokken of paren? Allebei kan, maar wie halverwege wisselt, krijgt een aantal waar niemand iets aan heeft.",
      "Denk aan een smoothie. Van losse stukken fruit maak je er zo een, maar uit het glas haal je de banaan niet meer terug. Bewaar dus de stukken als je later nog wilt kiezen."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "fields",
     "title": "Welke velden je nodig hebt",
     "teach": [
      "Elke regel zegt minstens drie dingen. Welke: een nummer of naam waaraan je dit ene geval terugvindt. Wat: wat er gebeurde. Wanneer: de datum, en het tijdstip als dat ertoe doet.\n\nZonder “welke” kun je niet natellen of terugzoeken. Zonder “wanneer” weet je niet in welke week het geval hoort.",
      "Voeg alleen velden toe die je voor het cijfer of de eerste vervolgvraag nodig hebt, en zorg dat ze gevuld worden. In een studie naar werkorders voor gebouwonderhoud (Conte en collega’s, 2021, één casus) vertekenden ontbrekende waarden de KPI’s die eruit kwamen.\n\nNoteer liever het gegeven dan je oordeel: twee datums in plaats van “op tijd: ja”."
     ],
     "why": [
      "Met een kenmerk leg je een regel naast een werkbon of het systeem. Met een datum tel je per periode en zie je of er iets verandert.",
      "Een oordeel kun je later niet herzien. Bewaar je beide datums, dan zie je ook hoeveel dagen te laat het was, of pas je een andere grens toe."
     ],
     "simpler": [
      "Denk aan een bon voor de garantie. Er staat op welk apparaat het is, wat je deed (kopen) en wanneer. Mist een van die drie, dan sta je aan de balie met lege handen.",
      "Denk aan de weegschaal tijdens het afvallen. Schrijf je je gewicht op, dan kun je later van alles uitrekenen. Schrijf je alleen “goed” of “niet goed” op, dan blijft daar niets van over."
     ],
     "pictures": [
      {
       "id": "perf.data.record.line",
       "alt": "Tabel met één orderregel en vier ingevulde velden: ordernummer, regelnummer, afgesproken leverdatum en werkelijke leverdatum."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Voorbeeld bij een onderdelenfabrikant (verzonnen). De vraag: welk deel van de leveringen is op tijd?\n\nStap 1, wat is één geval? Eén orderregel, want twee artikelen op dezelfde order kunnen op verschillende dagen vertrekken.\nStap 2, welke? Ordernummer en regelnummer.\nStap 3, wanneer moest het? De afgesproken leverdatum.\nStap 4, wanneer gebeurde het? De werkelijke leverdatum.\n\nNeem ordernummer 4711, regelnummer 2: afgesproken leverdatum 12 mei, werkelijke leverdatum 14 mei. Deze regel was dus te laat; “op tijd” reken je uit de twee datums. Staan de vier velden al in het ERP (het bedrijfssysteem voor orders), dan hoeft niemand iets extra te typen."
     },
     "ask": [
      "r2",
      "r3",
      "c2"
     ]
    }
   ],
   "said": "Wat je op de vloer hoort: “Dat percentage? Dat komt uit een lijstje van Henk.”",
   "recall": [
    {
     "q": "Een teamleider wil weten welk deel van de omstellingen binnen de afgesproken tijd lukt. Wat laat je per omstelling in elk geval noteren?",
     "options": [
      "De machine en een cijfer van 1 tot 5 voor hoe soepel het ging",
      "De naam van de omsteller en hoe lang een omstelling bij hem meestal duurt",
      "Welke omstelling het was, wanneer die begon en wanneer die klaar was",
      "De datum en hoeveel omstellingen die dag binnen de tijd bleven"
     ],
     "answer": "Welke omstelling het was, wanneer die begon en wanneer die klaar was",
     "why": "Met begin en einde per omstelling kun je tellen en narekenen. Een cijfer voor soepelheid of een dagtotaal zegt niet hoe lang deze ene duurde."
    },
    {
     "kind": "best",
     "q": "Een magazijn noteert nu per dag: “14 orders te laat”. De manager wil weten bij welke klanten het misgaat. Wat is het beste voorstel?",
     "options": [
      "Vraag de magazijnchef op vrijdag welke klanten hij die week het vaakst aan de lijn had",
      "Tel voortaan per klant per week hoeveel orders er te laat zijn",
      "Houd het dagtotaal en zet erbij welke klant die dag het meest miste",
      "Leg per te late order een regel vast, met klant, datum en ordernummer"
     ],
     "answer": "Leg per te late order een regel vast, met klant, datum en ordernummer",
     "close": "Tel voortaan per klant per week hoeveel orders er te laat zijn",
     "why": "Per order kun je optellen per klant, per week en per wat je later nog wilt weten. Een weektelling per klant beantwoordt de vraag van vandaag, en is genoeg als je zeker weet dat er geen andere vraag bij komt. De volgende vraag, bijvoorbeeld welke dag het misgaat, kun je er niet mee beantwoorden."
    },
    {
     "q": "Een werkplaats noteert per reparatie wat er stuk was en of het op tijd klaar was (ja of nee). Wat kun je daarmee later niet meer zien?",
     "options": [
      "Hoeveel dagen de te late reparaties over de afspraak heen gingen",
      "Welk deel van de reparaties binnen de afspraak klaar was",
      "Welk soort defect het vaakst voorkomt onder de te late reparaties",
      "Hoeveel reparaties er in totaal als te laat zijn aangevinkt"
     ],
     "answer": "Hoeveel dagen de te late reparaties over de afspraak heen gingen",
     "why": "Met ja of nee is het verschil in dagen weg. De andere drie tel je nog uit de vinkjes en het soort defect."
    },
    {
     "q": "Op een klachtenlijst staan het soort klacht, de datum en de afdeling. Een engineer wil vijf klachten over dezelfde pomp nader bekijken. Wat ontbreekt?",
     "options": [
      "Een totaal per soort klacht onder aan de lijst, per maand geteld",
      "Een klachtnummer en het serienummer van de pomp in kwestie",
      "Het tijdstip tot op de minuut waarop de klachten binnenkwamen",
      "De naam van de medewerker die de klacht heeft ingevoerd"
     ],
     "answer": "Een klachtnummer en het serienummer van de pomp in kwestie",
     "why": "Zonder kenmerk vind je de klacht en de pomp niet terug. Een totaal of een tijdstip helpt daar niet bij. “Er was iets met een pomp” is een verhaal voor bij de koffie, nog geen geval."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "Een netbeheerder meldt alleen: “80% van de storingen is binnen vier uur verholpen.” De lijst met storingen heb je niet. Welke vragen blijven dan open? Kies alle juiste antwoorden.",
     "options": [
      "Welke storingen duurden langer dan vier uur?",
      "Hoeveel procent is binnen vier uur verholpen?",
      "Hoeveel procent duurde langer dan vier uur?",
      "Waar zaten de storingen die te lang duurden?",
      "Klopt het als een collega het natelt?"
     ],
     "answers": [
      "Welke storingen duurden langer dan vier uur?",
      "Waar zaten de storingen die te lang duurden?",
      "Klopt het als een collega het natelt?"
     ],
     "why": "Voor welke, waar en natellen heb je de losse regels nodig. Binnen of buiten vier uur volgt al uit het percentage zelf."
    },
    {
     "kind": "match",
     "q": "Je gaat iets meten en maakt een lijst met per gebeurtenis of ding één regel. Wat die regel is, hangt af van de vraag die je wilt beantwoorden. Koppel elke vraag aan de juiste regel.",
     "pairs": [
      [
       "Hoe vaak staat de pers stil?",
       "Eén stilstand"
      ],
      [
       "Hoe vaak moet een klant opnieuw bellen?",
       "Eén telefoontje"
      ],
      [
       "Welke leveringen waren te laat?",
       "Eén orderregel: één artikel op een bestelling"
      ],
      [
       "Hoe snel is een storing verholpen?",
       "Eén storing"
      ]
     ],
     "why": "Elke regel is het ding dat je telt. Wil je weten hoe vaak de pers stilstaat, dan krijgt elke stilstand een eigen regel. Van één bestelling kan het ene artikel op tijd zijn en het andere te laat; daarom tel je leveringen per orderregel."
    },
    {
     "kind": "all",
     "q": "Een netbeheerder wil weten welk deel van de monteursbezoeken op de afgesproken dag begint. Welke velden zijn daarvoor per bezoek nodig? Kies alle juiste antwoorden.",
     "options": [
      "De reistijd van de monteur",
      "De naam van de teamleider",
      "Een nummer van het bezoek",
      "De afgesproken dag",
      "Of de klant op de dag van het bezoek tevreden was",
      "De dag waarop het bezoek begon"
     ],
     "answers": [
      "Een nummer van het bezoek",
      "De afgesproken dag",
      "De dag waarop het bezoek begon"
     ],
     "why": "Welk bezoek, wanneer afgesproken en wanneer begonnen: daaruit volgt het cijfer. De rest beantwoordt een andere vraag."
    }
   ],
   "situation": {
    "scene": "Bij een onderdelenfabrikant (verzonnen voorbeeld) schrijft de ploegleider van het spuitgieten elke vrijdag één getal op het bord: “storingsuren deze week”. Hij schat het uit zijn hoofd. De fabrieksmanager wil nu weten welke machine de meeste tijd kost.",
    "ask": "Wat stel je de ploegleider voor?",
    "model": "Ik zou zeggen dat zijn weekgetal niet meer uit elkaar te halen is, en vragen of we vier weken lang elke stilstand kunnen noteren: welke machine, welke dag, hoeveel minuten. Meer velden niet. Na vier weken tellen we op per machine, en dan heeft hij ook nog steeds zijn weekgetal.",
    "rubric": [
     "Legt uit dat het weektotaal de vraag per machine niet kan beantwoorden",
     "Stelt een regel per stilstand voor met machine, datum en duur",
     "Houdt het klein en laat zien wat de ploegleider eraan heeft"
    ],
    "pushback": {
     "lines": [
      "Ik ken mijn machines. Ik kan je zo zeggen dat het machine 4 is.",
      "Mijn mensen hebben wel wat anders te doen dan streepjes zetten."
     ],
     "model": "Dat kan heel goed, en dan laat het lijstje dat zien, met minuten erbij. Daarmee sta je sterker bij de fabrieksmanager dan met een schatting. Het is per stilstand drie dingen opschrijven, vier weken lang. Zullen we het morgen één dienst proberen?",
     "rubric": [
      "Neemt zijn kennis serieus zonder die als bewijs te nemen",
      "Noemt wat het hem oplevert",
      "Houdt de moeite klein en biedt een proef aan"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit welke regels er onder een cijfer als “92% op tijd” zitten en wat er in zo’n regel staat.",
   "terms": [
    {
     "term": "KPI",
     "def": "Een cijfer waarmee je volgt hoe het werk gaat, zoals het deel van de leveringen dat op tijd is."
    },
    {
     "term": "Registratie",
     "def": "Een vastgelegde regel over één ding: welk geval, wat er gebeurde en wanneer."
    },
    {
     "term": "Veld",
     "def": "Eén vakje of kolom in een registratie, zoals de afgesproken leverdatum."
    }
   ]
  },
  {
   "id": "perf.data.routine",
   "gist": "Gebruik wat er al is, vraag weinig, probeer het één dienst en laat de ploeg zien wat ermee gebeurt.",
   "title": "Een registratie die mensen volhouden",
   "pre": [
    {
     "q": "Een ploeg op een verpakkingslijn gaat stilstanden bijhouden. Wat is een goed begin?",
     "options": [
      "Ontwerp een volledig formulier en deel het maandag aan de drie ploegen uit",
      "Vraag de ploegleider een maand lang op te schrijven wat hem opvalt",
      "Koop tablets, zodat de operators niets op papier hoeven te zetten",
      "Kijk met de operators mee wat machine en logboek nu al vastleggen"
     ],
     "answer": "Kijk met de operators mee wat machine en logboek nu al vastleggen",
     "why": "Wat er al ligt kost niemand extra tijd, en je ziet wat er echt ontbreekt. Een nieuw formulier of nieuwe apparatuur komt daarna."
    }
   ],
   "parts": [
    {
     "id": "existing",
     "title": "Eerst kijken wat er is",
     "teach": [
      "Voor je iets nieuws laat invullen, kijk je eerst wat er al is: een logboek, tellers op de machine, werkorders, tijdstempels in het systeem, het briefje bij de overdracht. Loop een dienst mee en kijk ook of het echt gevuld wordt. Een kolom in een logboek die half leeg blijft, heb je in feite niet.\n\nWat hier volgt is praktijkervaring. Gecontroleerd onderzoek naar deze stappen hebben we niet gevonden."
     ],
     "why": [
      "Een formulier zegt wat de bedoeling was. Alleen op de vloer zie je wat erin komt te staan, en wat je al hebt hoeft niemand dubbel te schrijven."
     ],
     "simpler": [
      "Denk aan koken. Voor je naar de winkel gaat, kijk je in de kast. Wat er al staat, koop je niet nog een keer, en je ziet meteen wat echt ontbreekt."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "few",
     "title": "Weinig velden",
     "teach": [
      "Houd het bij een handvol velden. Elk veld moet een vraag beantwoorden die iemand echt gaat stellen. Bij stilstand is dat vaak: welke machine, hoeveel minuten, waarom. Datum en dienst staan bovenaan het blad, die vul je één keer in.\n\nDe toets per veld: wat doen we anders als we dit weten? Geen antwoord, dan gaat het eraf."
     ],
     "why": [
      "Iemand vult dit in terwijl de machine weer op gang moet. Hoe langer de regel, hoe vaker die later, half of helemaal niet wordt ingevuld."
     ],
     "simpler": [
      "Denk aan een formulier bij de huisarts. Drie vragen vul je netjes in. Bij drie kantjes ga je gokken, overslaan of uitstellen, en later weet je het niet meer."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "reasons",
     "title": "Een korte redenenlijst",
     "teach": [
      "Voor het “waarom” geef je een redenenlijst: een korte lijst in de woorden van de ploeg, om uit te kiezen. Kies de redenen zo dat er per stilstand maar één past, en dat er bij elke reden iemand is die er iets aan kan doen.\n\nZet er “anders” bij, met een paar woorden toelichting. Komt daar steeds hetzelfde terug, maak er dan een eigen reden van.",
      "Een blad waarop je alleen kruisjes of streepjes zet, heet een turflijst (check sheet); de les over datatools in Engineering laat er meer van zien. Voor een eenmalige nulmeting in een project is er het dataverzamelplan uit de module Meten. Hier gaat het om iets dat elke week doorloopt."
     ],
     "why": [
      "Vrije tekst geeft tien woorden voor hetzelfde probleem, die niemand kan optellen. Zonder “anders” kiest iemand een reden die niet klopt.",
      "Een eenmalige meting mag best wat moeite kosten, want ze houdt op. Wat elke week terugkomt, moet ook op een drukke dag nog lukken."
     ],
     "simpler": [
      "Denk aan de kaart in een lunchroom. Met vaste gerechten tel je zo wat het best verkoopt. Schrijft elke klant zijn eigen omschrijving op, dan ben je avonden aan het sorteren.",
      "Denk aan het verschil tussen één weekend verhuizen en elke ochtend naar je werk. Het eerste mag zwaar zijn. Het tweede moet ook kunnen als je slecht geslapen hebt."
     ],
     "pictures": [
      {
       "id": "perf.data.routine.sheet",
       "alt": "Blad voor één dienst met drie stilstanden: per regel de pers, het aantal minuten en een reden uit de korte lijst."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Voorbeeld bij een onderdelenfabrikant (verzonnen). De ploeg van de persafdeling wil weten waar de stilstand zit. Samen met de operators maak je dit blad voor één dienst:\n\nMachine | Minuten | Reden\nPers 1 | 15 | geen materiaal\nPers 3 | 40 | storing\nPers 2 | 10 | omstellen\n\nBovenaan staan de datum en de dienst. Onderaan staan de redenen: geen materiaal, omstellen, storing, wachten op kwaliteit, anders. Bij elke herstart vult de operator één regel in: pers, minuten en een reden uit die lijst. De ploegleider bewaakt het blad: halverwege de dienst kijkt hij of het gevuld is."
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "trial",
     "title": "Eén dienst proberen",
     "teach": [
      "Draai eerst een proefdienst: probeer het blad één dienst uit met de mensen die het gaan gebruiken, en sta erbij. Waar aarzelen ze? Welke reden past niet? Wanneer vullen ze in, en wat slaan ze over?\n\nPas het dezelfde week aan. Spreek ook een vast moment af, bijvoorbeeld bij elke herstart, niet “als je tijd hebt”. En spreek af wie het blad bewaakt: één persoon, met naam."
     ],
     "why": [
      "Aan een bureau zie je niet dat er geen pen ligt, dat “wachten” twee dingen betekent of dat het blad te ver van de machine hangt."
     ],
     "simpler": [
      "Denk aan een nieuwe route naar je werk. Op de kaart lijkt die prima. Pas als je hem rijdt, merk je de open brug, de wegwerkers en de afslag die je steeds mist."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "back",
     "title": "Het team ziet het terug",
     "teach": [
      "Laat de ploeg zien wat er met het blad gebeurt. Bespreek bij de dagstart kort de grootste reden, zeg wat ermee gedaan wordt en door wie, en kom daarop terug. Kun je er niets aan doen, zeg dat dan ook.\n\nBespreek het probleem, niet wie het opschreef."
     ],
     "why": [
      "Wie iets invult en er nooit meer van hoort, merkt dat zijn werk in een la verdwijnt. De regels worden dunner en het cijfer onbetrouwbaar."
     ],
     "simpler": [
      "Denk aan een ideeënbus op kantoor. Hoor je nooit wat er met je briefje is gebeurd, dan schrijf je geen tweede. Eén zichtbare reparatie doet meer dan een oproep om mee te doen."
     ],
     "ask": [
      "r4",
      "c2"
     ],
     "model": {
      "id": "perf.data.routine.back",
      "after": 0
     }
    }
   ],
   "said": "Wat je in projecten hoort: “We hielden dat drie weken bij, en toen is het doodgebloed.”",
   "recall": [
    {
     "q": "Een onderhoudsmanager wil de wachttijd op onderdelen volgen en heeft een nieuw invulblad klaarliggen. Wat doe je voor hij het uitdeelt?",
     "options": [
      "Je laat de kwaliteitsafdeling de opmaak van het blad nakijken",
      "Je gaat na wat werkorders en magazijnsysteem hierover al bijhouden",
      "Je vraagt de monteurs of ze het nieuwe blad nuttig en duidelijk vinden",
      "Je spreekt met hem af welke streefwaarde de wachttijd moet halen"
     ],
     "answer": "Je gaat na wat werkorders en magazijnsysteem hierover al bijhouden",
     "why": "Misschien legt het systeem al vast wanneer een onderdeel is aangevraagd en wanneer het is meegegeven. Het verschil daartussen is de wachttijd. Dan hoeven de monteurs veel minder in te vullen, of niets."
    },
    {
     "q": "Een engineer wil op het stilstandblad het veld “olietemperatuur” erbij, “want dat kan ooit handig zijn”. Wat is je reactie?",
     "options": [
      "Toevoegen, want later haal je dit niet meer terug",
      "Vragen of de operator tijd heeft om het af te lezen, en het dan opnemen",
      "Vragen welk besluit ervan afhangt, en het veld anders niet opnemen",
      "Weigeren, want op een stilstandblad horen hooguit drie velden te staan"
     ],
     "answer": "Vragen welk besluit ervan afhangt, en het veld anders niet opnemen",
     "why": "Een veld zonder vraag kost elke keer tijd en maakt de andere velden slechter gevuld. Heeft hij wel een vraag, dan kan het tijdelijk mee."
    },
    {
     "q": "Een teamleider zet op de redenenlijst voor stilstand: “productieprobleem”. Wat is daar mis mee?",
     "options": [
      "Er staat niet bij op welke machine en bij welk product het speelde",
      "Hij klinkt negatief, waardoor operators hem liever niet aankruisen",
      "Niets, want bij zo’n ruime reden zal een operator niet snel verkeerd kiezen",
      "Hij wijst niemand aan die er iets aan kan doen, bijna alles past eronder"
     ],
     "answer": "Hij wijst niemand aan die er iets aan kan doen, bijna alles past eronder",
     "why": "Een reden waar alles onder past, staat straks bovenaan en zegt niets. Splits hem in redenen waar iemand mee aan de slag kan."
    },
    {
     "q": "Een ploeg probeert één dienst lang een nieuw invulblad voor stilstand uit. De operator vult het pas bij de overdracht in, uit zijn hoofd. Wat verander je voordat de andere ploegen ermee beginnen?",
     "options": [
      "Het moment of de plek van invullen; daarna probeer je het opnieuw",
      "De houding van de operator; de ploegleider spreekt hem daarop aan",
      "Niets, zolang het blad aan het einde van de dienst maar vol is",
      "De manier van meten; een automatisch systeem vervangt het blad"
     ],
     "answer": "Het moment of de plek van invullen; daarna probeer je het opnieuw",
     "why": "Wie aan het eind uit zijn hoofd invult, vergeet korte stops en rondt minuten af. Vaak is dat geen onwil: het blad lag te ver weg of er was even geen tijd. Verander dus eerst waar of wanneer hij invult. Daar is zo’n proefdienst voor."
    },
    {
     "kind": "best",
     "q": "Na een maand wordt het stilstandblad steeds leger. De ploegleider wil er iets aan doen. Wat is het beste voorstel?",
     "options": [
      "Herinner de ploeg een paar weken lang bij de dagstart dat invullen verplicht is",
      "Maak het invullen onderdeel van de jaarlijkse beoordeling van de operators",
      "Laat zien wat er met de vorige regels is gebeurd en pak samen één reden aan",
      "Zet de ploegen op een ranglijst naar het aantal ingevulde regels"
     ],
     "answer": "Laat zien wat er met de vorige regels is gebeurd en pak samen één reden aan",
     "close": "Herinner de ploeg een paar weken lang bij de dagstart dat invullen verplicht is",
     "why": "Het blad wordt al een maand leger. Mensen blijven invullen als ze merken dat hun regels iets veranderen. Een herinnering werkt even, en is genoeg als de ploeg het een keer vergat. Druk of een ranglijst levert vooral ingevulde vakjes op, geen betrouwbare regels."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "Een ploeg gaat omsteltijden volgen. Waar kun je al gegevens vinden voor je iets nieuws vraagt? Kies alle juiste antwoorden.",
     "options": [
      "De streefwaarde voor omsteltijden op het bord",
      "Tellers en tijdstempels van de machine",
      "Het overdrachtsboek van de ploegen",
      "De werkinstructie voor het omstellen",
      "Werkorders in het onderhoudssysteem"
     ],
     "answers": [
      "Tellers en tijdstempels van de machine",
      "Het overdrachtsboek van de ploegen",
      "Werkorders in het onderhoudssysteem"
     ],
     "why": "Die drie leggen nu al iets vast. Een streefwaarde en een werkinstructie zeggen wat de bedoeling is, niet wat er gebeurde."
    },
    {
     "kind": "all",
     "q": "Operators noteren sinds een week bij elke stilstand van de machine een reden uit een lijst, met zo nodig een toelichting. Heel vaak kiezen ze “anders”. Wat doe je? Kies alle juiste antwoorden.",
     "options": [
      "“Anders” van de lijst halen",
      "De toelichtingen bij die regels lezen",
      "Per toelichting een aparte reden toevoegen",
      "Van wat vaak terugkomt een eigen reden maken",
      "De ploeg vragen welke reden ze misten"
     ],
     "answers": [
      "De toelichtingen bij die regels lezen",
      "Van wat vaak terugkomt een eigen reden maken",
      "De ploeg vragen welke reden ze misten"
     ],
     "why": "De toelichtingen en de ploeg zeggen wat de lijst mist. Zonder “anders” of met een reden per toelichting kun je niet meer tellen."
    },
    {
     "kind": "match",
     "q": "Operators houden sinds een paar weken op papier bij waarom de machine stilstaat. Je ziet dat het niet goed loopt. Koppel elk probleem aan wat je dan doet.",
     "pairs": [
      [
       "Operators twijfelen tussen twee redenen",
       "De redenen scherper maken"
      ],
      [
       "Regels komen pas bij de overdracht",
       "Moment of plek veranderen"
      ],
      [
       "Het blad wordt steeds leger",
       "Laten zien wat ermee gebeurt"
      ],
      [
       "Niemand gebruikt een van de velden",
       "Het veld schrappen"
      ]
     ],
     "why": "Zoek bij elk probleem de oorzaak. Twijfel ontstaat als twee redenen op elkaar lijken. Laat invullen ontstaat als het blad op het moment zelf niet bij de hand is. Een blad wordt leger als niemand merkt dat er iets mee gebeurt. En een veld dat niemand gebruikt, kost alleen tijd."
    }
   ],
   "situation": {
    "scene": "Bij een netbeheerder (verzonnen voorbeeld) heeft de teamleider van een onderhoudsploeg een formulier met veertien velden gemaakt om wachttijd te volgen. Maandag moet iedereen ermee beginnen. Een monteur rolt met zijn ogen.",
    "ask": "Wat zeg je tegen de teamleider?",
    "model": "Ik zou zeggen: goed dat je de wachttijd wilt zien. Daarna vraag ik per veld: wat doen we anders als we dit weten? Ik zou eerst kijken wat de werkorders al geven, de rest terugbrengen tot een paar velden en een korte redenenlijst, en het eerst één dienst met twee monteurs proberen.",
    "rubric": [
     "Kijkt eerst wat er al wordt vastgelegd",
     "Brengt het aantal velden terug met een toets per veld",
     "Stelt een proef van één dienst met de monteurs voor"
    ],
    "pushback": {
     "lines": [
      "Als ik het nu niet uitvraag, moet ik ze er later weer mee lastigvallen.",
      "Ik heb dit al aangekondigd. Een proefje kost weer een week."
     ],
     "model": "Liever later één veld erbij dan nu een formulier dat half leeg blijft. Je kunt maandag gewoon beginnen, als proef met twee monteurs en vijf velden. Dan stel je niets uit en heb je vrijdag al echte regels om naar te kijken. Zullen we de velden nu samen kiezen?",
     "rubric": [
      "Legt uit dat veel velden slechtere gegevens geven",
      "Houdt zijn startdatum overeind als proef",
      "Biedt aan de velden samen te kiezen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je met een ploeg een registratie opzet die over drie maanden nog loopt.",
   "terms": [
    {
     "term": "Turflijst",
     "def": "Een blad waarop je bij elk voorval een streepje of kruisje zet, ook wel check sheet."
    },
    {
     "term": "Redenenlijst",
     "def": "Een korte vaste lijst met oorzaken in de woorden van de ploeg, om uit te kiezen."
    },
    {
     "term": "Proefdienst",
     "def": "Eén dienst waarin je een nieuw blad uitprobeert voordat iedereen ermee werkt."
    }
   ]
  },
  {
   "id": "perf.data.method",
   "gist": "Kies de manier van verzamelen bij het doel, niet nauwkeuriger dan nodig, en spreek vooraf af wanneer je stopt of herziet.",
   "title": "Met de hand, uit het systeem of een steekproef?",
   "pre": [
    {
     "q": "Je wilt weten waarop een onderhoudsmonteur het vaakst moet wachten. Het systeem legt dat niet vast. Wat is een verstandige eerste stap?",
     "options": [
      "Monteurs een paar weken lang bij elke wachttijd kort de oorzaak laten turven",
      "Monteurs voortaan hun werkdag en wachttijd per minuut laten bijhouden",
      "Wachten tot het systeem is aangepast en dit zelf kan bijhouden",
      "De planner laten schatten waarop monteurs wachten en dat op het bord zetten"
     ],
     "answer": "Monteurs een paar weken lang bij elke wachttijd kort de oorzaak laten turven",
     "why": "Na een paar weken turven zie je welke oorzaak het vaakst voorkomt, en dan stopt het weer. Elke minuut bijhouden kost veel meer werk, wachten op een nieuw systeem duurt lang en een schatting van de planner is een gok."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Drie manieren",
     "teach": [
      "Je kunt op drie manieren aan gegevens komen. Uit een systeem: je haalt op wat al geboekt is. Automatisch: een machine of sensor meet zelf. Met de hand: iemand noteert of turft.\n\nDe les over machinedata in Engineering vat het samen: machines zijn goed in wanneer en hoe lang, mensen zijn nodig voor het waarom. De steekproef uit de titel is een andere keuze: hoeveel gevallen je bekijkt. Die komt hierna.",
      "Let bij het kiezen op drie dingen: waar is het cijfer voor, wat kost het de mensen, en wat kan er misgaan? Een systeem is goedkoop, maar telt volgens zijn eigen definitie en weet alleen wat geboekt is. Automatisch meten geeft precieze tijden, maar moet eerst worden ingericht en ziet de oorzaak niet. Met de hand volgt jouw definitie, maar kost elke keer tijd en wordt vergeten of mooier gemaakt."
     ],
     "why": [
      "De drie verschillen in wat ze kosten en waar ze de fout in gaan. Daarom kies je per cijfer, en niet één keer voor alles.",
      "Geen manier is gratis en foutloos. Wie alleen kiest wat voor hemzelf handig is, legt de last of de fout bij een ander."
     ],
     "simpler": [
      "Denk aan bijhouden hoeveel je loopt. Je kunt terugkijken in je agenda, een stappenteller dragen of het zelf opschrijven. Elk kost een ander soort moeite en vergeet iets anders.",
      "Denk aan de keuze tussen fiets, bus en auto. Welke het beste is, hangt af van waar je heen moet, wat je ervoor over hebt en wat er onderweg kan tegenzitten."
     ],
     "ask": [
      "r0",
      "c0"
     ],
     "model": {
      "id": "perf.data.method.ways",
      "after": 1
     }
    },
    {
     "id": "sample",
     "title": "Alles of een steekproef",
     "teach": [
      "Alles vastleggen hoeft niet altijd. Een steekproef (een deel van de gevallen) is vaak genoeg als je wilt weten hoe groot iets ongeveer is of wat het vaakst voorkomt. Je hebt alles nodig als elk geval actie vraagt, zoals een veiligheidsincident, of als een klant of wet het eist.",
      "Trek de steekproef zo dat elk geval een kans heeft. Niet alleen de dagdienst, niet alleen rustige momenten, niet wat bovenop ligt. Loten werkt, of elke zoveelste in volgorde van binnenkomst. Let op dat die stap niet gelijkloopt met een vast ritme, anders pak je steeds dezelfde weekdag."
     ],
     "why": [
      "Het doel bepaalt of een gemist geval kwaad kan. Voor een beeld van het geheel niet, voor iets dat je per geval moet oppakken wel.",
      "Een scheve steekproef blijft scheef, hoe groot je hem ook maakt. Wat je nooit trekt, zoals de nachtdienst, kom je niet te weten."
     ],
     "simpler": [
      "Denk aan soep proeven. Eén lepel uit een goed geroerde pan zegt genoeg over de smaak. Zoek je een laurierblad dat eruit moet, dan moet je door de hele pan.",
      "Denk aan mensen vragen hoe vaak ze sporten, en alleen bij de uitgang van de sportschool gaan staan. Al vraag je er heel veel, je hoort niets over wie thuis op de bank zit."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "precision",
     "title": "Zo precies als nodig",
     "teach": [
      "Vraag niet meer precisie dan het besluit gebruikt. Wil je weten welke machine verreweg de meeste stilstand heeft, dan zijn minuten afgerond op vijf goed genoeg. Wil je zien of een omstelling van acht naar zes minuten is gegaan, dan niet.\n\nVuistregel uit de praktijk: de onnauwkeurigheid moet duidelijk kleiner zijn dan het verschil dat je wilt zien. En wie alleen lange stilstanden noteert, ziet de korte niet."
     ],
     "why": [
      "Precisie kost bij elke regel tijd van wie noteert. Die tijd is verspild als een grovere meting tot hetzelfde besluit leidt."
     ],
     "simpler": [
      "Denk aan een recept. Voor een pan soep snijd je de ui op het oog. Voor een taart weeg je het bakpoeder, omdat een kleine afwijking daar het resultaat verandert."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "stop",
     "title": "Wanneer stop je?",
     "teach": [
      "Spreek vóór je begint af wanneer je stopt of opnieuw kijkt. Een einddatum past bij een vraag die je één keer beantwoordt: “vier weken turven waar de stilstand zit”. Een herzieningsdatum past bij een cijfer dat blijft: “op 1 april kijken we of de velden nog kloppen”.\n\nZet die datum op het blad, met een naam. Of je het cijfer überhaupt nodig hebt, is een eerdere vraag; die hoort bij de les Kiezen en schrappen in de module Indicatoren die sturen."
     ],
     "why": [
      "Beginnen vraagt een besluit, doorgaan niet. Zonder datum op papier blijft een tijdelijk lijstje liggen tot iemand zich afvraagt waar het voor was."
     ],
     "simpler": [
      "Denk aan een proefabonnement. Zet je de einddatum niet in je agenda, dan betaal je maandenlang door zonder dat je daar ooit voor hebt gekozen."
     ],
     "example": {
      "kind": "faded",
      "text": "Voorbeeld op een kantoor (verzonnen). De binnendienst van een onderdelenfabrikant wil weten waarom offertes te laat de deur uit gaan. Het systeem kent de datum van aanvraag en van verzending, niet de reden. Er komen veel aanvragen binnen en het team is klein en druk.",
      "ask": "Welke gegevens haal je waarvandaan, van welke offertes, en tot wanneer?",
      "reveal": "De datums haal je uit het systeem, voor alle offertes: dat kost niemand tijd. De reden zet iemand met de hand bij een steekproef, bijvoorbeeld elke vijfde te late offerte, met een korte redenenlijst. Spreek een einddatum af, bijvoorbeeld na vier weken, en kijk dan of je genoeg weet om iets te veranderen."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "Wat je in projecten hoort: “Kan het systeem dat niet gewoon bijhouden?”",
   "recall": [
    {
     "kind": "best",
     "q": "Een planner wil per week weten hoeveel orders later vertrekken dan beloofd. De beloofde datum en de echte vertrekdatum staan allebei in het ordersysteem. De mensen van de verzending hebben het druk. Wat is het beste voorstel?",
     "options": [
      "Laat de mensen van de verzending de te late orders turven",
      "Haal beide datums uit het systeem en maak een overzicht per week",
      "Plaats scanners bij de laaddeur, zodat het vertrek automatisch wordt gemeten",
      "Vraag de teamleider op vrijdag hoeveel orders er volgens hem te laat waren"
     ],
     "answer": "Haal beide datums uit het systeem en maak een overzicht per week",
     "close": "Plaats scanners bij de laaddeur, zodat het vertrek automatisch wordt gemeten",
     "why": "De gegevens zijn er al, dus niemand hoeft iets extra’s op te schrijven. Scanners zijn pas de moeite waard als blijkt dat de vertrekdatum in het systeem vaak niet klopt."
    },
    {
     "q": "Een netbeheerder wil weten hoe vaak monteurs bij een bezoek een onderdeel missen. Elk bezoek noteren is te veel. Welke steekproef geeft het beste beeld?",
     "options": [
      "De bezoeken van de twee monteurs die meestal het netst registreren",
      "De bezoeken op maandag, want dan is de planning meestal het rustigst",
      "De bezoeken waarvan een monteur zelf vindt dat noteren de moeite is",
      "Elk zevende bezoek uit de planning, van alle monteurs en weekdagen"
     ],
     "answer": "Elk zevende bezoek uit de planning, van alle monteurs en weekdagen",
     "why": "Zo tellen alle monteurs en alle dagen mee, dus de steekproef lijkt op het echte werk. Kies je de nette monteurs of de rustige maandag, dan missen er misschien minder onderdelen dan normaal. Het cijfer lijkt dan beter dan het is."
    },
    {
     "q": "Een team wil weten of een nieuwe klem de wisseltijd van ongeveer 90 seconden verkort. Nu noteren ze hele minuten. Wat zeg je?",
     "options": [
      "Blijf hele minuten noteren, want fijner meten kost de operators veel te veel moeite",
      "Meet in seconden, want de winst die je verwacht valt anders weg in de afronding",
      "Noteer de wissels die duidelijk langer dan een minuut duren, de rest niet",
      "Meet de wisseltijd tot op honderdsten, zodat niemand eraan kan twijfelen"
     ],
     "answer": "Meet in seconden, want de winst die je verwacht valt anders weg in de afronding",
     "why": "De verwachte winst is kleiner dan een minuut. Alleen lange wissels noteren geeft een scheef beeld, en honderdsten voegen niets toe."
    },
    {
     "q": "Een netbeheerder zoekt een keer uit waarom koppelingen lekken. Daarnaast gaat hij blijvend per week tellen hoe vaak een monteur moet terugkomen. Welke afspraak over die twee past?",
     "options": [
      "Beide een herzieningsdatum, zodat je ze allebei zo lang mogelijk houdt",
      "Beide een einddatum na vier weken, dan blijft er niets onnodig liggen",
      "De uitzoekactie krijgt een einddatum, het weekcijfer een datum om te herzien",
      "De uitzoekactie loopt tot het lekken stopt, het weekcijfer krijgt een einddatum"
     ],
     "answer": "De uitzoekactie krijgt een einddatum, het weekcijfer een datum om te herzien",
     "why": "Een eenmalige vraag houdt op als ze beantwoord is. Een blijvend cijfer bekijk je op een afgesproken moment opnieuw."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je kunt op drie manieren bijhouden wanneer en waarom een machine stilstaat. Koppel elke manier aan haar zwakke plek.",
     "pairs": [
      [
       "Uit een systeem",
       "Weet alleen wat er geboekt is"
      ],
      [
       "Automatisch meten",
       "Ziet dat iets stopt, niet waarom"
      ],
      [
       "Met de hand",
       "Wordt bij drukte vergeten"
      ]
     ],
     "why": "Een systeem kent alleen wat iemand heeft ingevoerd. Een teller op de machine ziet dat die stopt, maar niet waarom. Een mens weet dat vaak wel, maar schrijft het bij drukte niet altijd op. Daarom combineer je er soms twee."
    },
    {
     "kind": "all",
     "q": "In een magazijn en op een lijn noteert het personeel elke duur afgerond op vijf minuten. Welke vragen kun je met zulke ruwe tijden goed genoeg beantwoorden? Kies alle juiste antwoorden.",
     "options": [
      "Is het wisselen van een rol van zeven naar vijf minuten gegaan?",
      "Welke van onze drie laaddeuren heeft verreweg de meeste wachttijd?",
      "Is onze stilstand vooral storing of wachten op materiaal?",
      "Hoe vaak stopt de band korter dan een minuut?"
     ],
     "answers": [
      "Welke van onze drie laaddeuren heeft verreweg de meeste wachttijd?",
      "Is onze stilstand vooral storing of wachten op materiaal?"
     ],
     "why": "Grote verschillen overleven het afronden. Een verschil van twee minuten en stops van onder een minuut verdwijnen erin."
    },
    {
     "kind": "match",
     "q": "Je kiest hoe je gegevens verzamelt: alles vastleggen, een steekproef, uit het systeem halen, of tijdelijk verzamelen tot een einddatum. Welke manier past bij welke situatie?",
     "pairs": [
      [
       "Elke lekkage moet dezelfde dag worden opgevolgd",
       "Alles vastleggen"
      ],
      [
       "Ongeveer weten waar de wachttijd zit",
       "Een steekproef nemen"
      ],
      [
       "Vertrekdatums die al geboekt worden",
       "Uit het systeem halen"
      ],
      [
       "Een eenmalige zoektocht naar een oorzaak",
       "Een einddatum afspreken"
      ]
     ],
     "why": "Moet je bij elke lekkage iets doen, dan mag er geen ontbreken. Voor een globaal beeld is een deel genoeg. Wat al geboekt wordt, hoeft niemand nog eens op te schrijven. En een zoektocht is klaar als je de oorzaak kent, dus spreek je een einde af."
    }
   ],
   "situation": {
    "scene": "Bij een netbeheerder (verzonnen voorbeeld) wil de manager weten waarom storingsploegen soms lang onderweg zijn. Hij stelt voor dat alle monteurs voortaan elke rit met begin, einde en reden in een app zetten, zonder einddatum.",
    "ask": "Wat adviseer je?",
    "model": "Ik zou vragen waarvoor hij het wil gebruiken. Begin- en eindtijden van ritten staan waarschijnlijk al in de planning; die halen we daar op. Gps-gegevens uit de busjes gebruiken we niet zonder eerst met de ondernemingsraad te praten. De reden vragen we alleen bij een steekproef van de lange ritten, met een korte lijst, verspreid over ploegen en diensten, en we spreken nu af dat het na zes weken stopt.",
    "rubric": [
     "Gebruikt wat al geregistreerd wordt voor de tijden",
     "Stelt een eerlijke steekproef voor de reden voor",
     "Spreekt vooraf een einde of herziening af"
    ],
    "pushback": {
     "lines": [
      "Met een steekproef mis ik gevallen. Ik wil alles zien.",
      "Een einddatum is zonde. Straks heb ik de cijfers weer nodig."
     ],
     "model": "Voor de vraag waar de tijd meestal zit, hoef je niet elke rit te hebben; een eerlijke steekproef laat dat zien en spaart je monteurs. Komt er een soort geval dat je altijd moet weten, dan leggen we dat apart vast. En in plaats van stoppen kunnen we na zes weken samen besluiten of het doorgaat.",
     "rubric": [
      "Legt uit wanneer een deel genoeg is en wanneer niet",
      "Noemt de last voor de monteurs",
      "Houdt vast aan een moment om te besluiten"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je kiest tussen met de hand, uit het systeem en een steekproef.",
   "terms": [
    {
     "term": "Steekproef",
     "def": "Een deel van de gevallen dat je bekijkt om iets over het geheel te zeggen."
    },
    {
     "term": "Automatisch meten",
     "def": "Een machine of sensor legt zelf vast wat er gebeurt, met het tijdstip erbij."
    },
    {
     "term": "Herzieningsdatum",
     "def": "Het vooraf afgesproken moment waarop je kijkt of een verzameling nog nodig is en nog klopt."
    }
   ]
  },
  {
   "id": "perf.data.burden",
   "gist": "Tel wat formulieren samen kosten, vraag wie ze gebruikt, wees eerlijk over het doel en laat de juiste persoon stoppen.",
   "title": "Als registreren een last wordt",
   "pre": [
    {
     "q": "Een werkplaats gebruikt elf formulieren. Af en toe komt er een formulier bij, maar er wordt bijna nooit een oud formulier afgeschaft. Wat is meestal de reden?",
     "options": [
      "Wetten en klanten stellen de meeste ervan gewoon verplicht",
      "Monteurs leggen graag uitgebreid vast wat ze die dag hebben gedaan",
      "Toevoegen is makkelijk en niemand is aangewezen om te schrappen",
      "Papier is goedkoop, dus een formulier kost het bedrijf niets"
     ],
     "answer": "Toevoegen is makkelijk en niemand is aangewezen om te schrappen",
     "why": "Een nieuw veld voelt zorgvuldig; weghalen voelt als risico en is zelden iemands taak. Een deel kan verplicht zijn, maar zelden alles."
    }
   ],
   "parts": [
    {
     "id": "stays",
     "title": "Waarom formulieren blijven",
     "teach": [
      "Een formulier ontstaat na een incident, een audit of een klacht. Iemand voegt een veld toe, niemand haalt er ooit een weg. Na een paar jaar vult een monteur per klus drie keer hetzelfde in.\n\nTel de registratielast daarom eens op: hoeveel minuten per keer, hoe vaak, door hoeveel mensen. Het blijft een schatting, maar het maakt het gesprek concreet.",
      "Er is nog een tweede prijs. Wie bij elke klus vakjes invult waarvan hij het nut niet ziet, vult vaak ook de nuttige op de automatische piloot in. Dit is, zoals de rest van deze les, praktijkervaring en geen getoetst onderzoek."
     ],
     "why": [
      "Toevoegen voelt zorgvuldig, en één persoon kan het zo doen. Schrappen voelt als risico, en meestal is niemand ervoor aangewezen.",
      "Niemand verdeelt zijn aandacht netjes per veld. Het invullen wordt één handeling die zo snel mogelijk klaar moet."
     ],
     "simpler": [
      "Denk aan je sleutelbos. Er komt af en toe een sleutel bij en er gaat er zelden een af. Na jaren sjouw je sleutels mee van deuren die niet meer bestaan.",
      "Denk aan de voorwaarden die je online wegklikt. Omdat het er zo veel zijn, lees je ook die ene niet die er wel toe doet."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "who",
     "title": "Wie heeft er iets aan",
     "teach": [
      "Zoek per formulier, liefst per veld, wie het gebruikt. Vraag niet “is dit nuttig?”, want dan zegt iedereen ja. Vraag: wanneer heb je dit voor het laatst gebruikt, en waarvoor?\n\nKijk ook wie de moeite heeft en wie het voordeel. Een monteur die invult voor een rapport dat hij nooit ziet, krijgt er niets voor terug.",
      "Vindt de eigenaar van een rapport het goed, dan kun je het rondsturen even stilleggen en kijken wie ernaar vraagt. Doe dat lang genoeg: bij een kwartaalrapport zegt één maand niets. Het vastleggen loopt door. Kan het rapport verplicht zijn, laat dat dan eerst nakijken."
     ],
     "why": [
      "Nut in het algemeen kun je bij alles verzinnen. Een concreet gebruik met een moment is er wel of niet.",
      "Vraagt niemand ernaar, dan is dat een aanwijzing, nog geen bewijs. Daarom leg je wel vast: een gat in de gegevens vul je later niet meer."
     ],
     "simpler": [
      "Denk aan spullen op zolder. Vraag je of iets nog handig kan zijn, dan mag alles blijven. Vraag je wanneer je het voor het laatst pakte, dan krijg je een eerlijk antwoord.",
      "Denk aan een abonnement op een tijdschrift. Leg het een tijdje niet op tafel en kijk of iemand ernaar zoekt. Het abonnement kun je daarna nog altijd opzeggen."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "fear",
     "title": "Waar mensen bang voor zijn",
     "teach": [
      "Mensen vragen zich af wat er met hun invullen gebeurt. Word ik afgerekend op mijn minuten? Ziet mijn baas hoe vaak ik iets fout had? Wie dat vreest, vult voorzichtig in: ronder, mooier of niet.\n\nVraag ernaar. Zeg eerlijk waar de gegevens voor zijn, wie ze ziet en wat je er niet mee doet. Beloof niets wat je niet kunt waarmaken.",
      "Raakt een registratie aan wat mensen persoonlijk doen, stem dan eerst af met de ondernemingsraad en kijk wat de privacyregels toestaan; de les over meten van mensen in de module Meten gaat daarop in."
     ],
     "why": [
      "Een belofte die later breekt, kost je ook alle volgende registraties. Daarom is een beperkte toezegging die klopt meer waard dan een ruime.",
      "Voor gegevens over personen gelden regels en medezeggenschap die een teamleider of consultant niet zelf opzij kan zetten."
     ],
     "simpler": [
      "Denk aan een buurman die vraagt hoe laat je thuiskomt. Weet je niet waarom, dan houd je het vaag. Zegt hij dat hij een pakje voor je heeft, dan antwoord je gewoon.",
      "Denk aan foto’s maken op een feest van iemand anders. Voor je ze deelt, vraag je of dat mag. Dat beslis je niet in je eentje."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "drop",
     "title": "Stoppen en wie beslist",
     "teach": [
      "Stoppen is een besluit van de proceseigenaar, niet van wie er genoeg van heeft. Vraag eerst per formulier of het een verplichte registratie is: eist een wet, een klant of een norm waarvoor het bedrijf gecertificeerd is dit? Laat dat nakijken door wie over kwaliteit of veiligheid gaat, met de eis erbij. “Dat moet van de audit” is nog geen bewijs.",
      "Voor de rest: stop, voeg samen of maak korter. Schrijf op wat stopt, waarom en wanneer je terugkijkt. Haal ook de lege kopieën uit de la. Al ingevulde formulieren bewaar je zolang dat moet."
     ],
     "why": [
      "Een verplichte registratie die wegvalt, merk je vaak pas bij een audit of na een ongeluk, en dan is het gat niet meer te vullen.",
      "Een vastgelegde stop met een terugkijkmoment is terug te draaien. Dat maakt het voor de eigenaar veiliger om ja te zeggen."
     ],
     "simpler": [
      "Denk aan een oude muur in huis die je wilt slopen. Eerst vraag je iemand die het weet of hij iets draagt. Dat je hem lelijk vindt, zegt daar niets over.",
      "Denk aan je kledingkast opruimen. Je zet twijfelgevallen in een doos met een datum erop. Mis je niets, dan gaat de doos weg, en anders haal je het terug."
     ],
     "example": {
      "kind": "faded",
      "text": "Voorbeeld bij een netbeheerder (verzonnen). Monteurs vullen bij elk stationsbezoek vier formulieren in: een veiligheidscontrole, een inspectierapport, een tijdregistratie en een lijst “bijzonderheden”, jaren geleden na een storing ingevoerd. Adres en datum staan op alle vier. Niemand weet wie de vierde nog leest. Een teamleider wil alles schrappen behalve de tijdregistratie.",
      "ask": "Wat doe je met elk van de vier, en wie beslist?",
      "reveal": "Veiligheidscontrole en inspectierapport: eerst de eis laten opzoeken door veiligheid of kwaliteit; zijn ze verplicht, dan hooguit korter. Tijdregistratie: ook eerst de eis nakijken, want werktijden moet een werkgever bijhouden; dan uitzoeken wie de rest gebruikt. Niet alles houden omdat de teamleider dat wil. Bijzonderheden: navragen wie de lijst voor het laatst gebruikte; levert dat niets op en eist niemand hem, dan stoppen met een datum om terug te kijken. Adres en datum nog maar één keer. De proceseigenaar beslist."
     },
     "ask": [
      "r3",
      "c2"
     ],
     "model": {
      "id": "perf.data.burden.drop",
      "after": 1
     }
    }
   ],
   "said": "Wat je op de vloer hoort: “Weer een formulier. Wie leest dat eigenlijk?”",
   "recall": [
    {
     "q": "Een onderhoudschef zegt: “Dat formulier kost maar vier minuten, waar hebben we het over?” Wat is je sterkste reactie?",
     "options": [
      "Stel voor om meteen de helft van de velden te schrappen",
      "Tel met hem op hoe vaak het wordt ingevuld en door hoeveel mensen",
      "Vraag of de monteurs het formulier liever op een tablet willen invullen",
      "Laat het zo, want vier minuten per klus is te weinig om werk van te maken"
     ],
     "answer": "Tel met hem op hoe vaak het wordt ingevuld en door hoeveel mensen",
     "why": "Vier minuten lijkt niets tot je ze optelt. Schrappen of digitaliseren komt pas als je weet wat het kost en wie het gebruikt."
    },
    {
     "q": "Je vraagt rond over een dagelijkse controlelijst. Welk antwoord laat het best zien dat de lijst echt wordt gebruikt?",
     "options": [
      "De kwaliteitsmanager zegt dat het belangrijk is om zoiets te hebben",
      "De auditor heeft twee jaar geleden gezegd dat het er netjes uitzag",
      "De teamleider heeft dinsdag door de lijst een klem laten vervangen",
      "De operators vullen hem dagelijks volledig en op tijd in, zonder morren"
     ],
     "answer": "De teamleider heeft dinsdag door de lijst een klem laten vervangen",
     "why": "Dat is een concreet gebruik met een moment. Belang, een oud compliment en trouw invullen zeggen niet dat iemand er iets mee doet."
    },
    {
     "q": "Monteurs noteren per klus hun reistijd. De cijfers zijn verdacht gelijk. Een monteur zegt: “Straks worden we hierop afgerekend.” Wat is het beste dat je kunt doen?",
     "options": [
      "Uitzoeken wie de tijden ziet en waarvoor, en dat bespreken",
      "Beloven dat niemand op deze cijfers wordt aangesproken",
      "Uitleggen waar jij zelf de reistijden voor nodig hebt",
      "De reistijd voortaan uit de gps van de busjes halen"
     ],
     "answer": "Uitzoeken wie de tijden ziet en waarvoor, en dat bespreken",
     "why": "Zijn zorg is wat anderen met de tijden doen. Dat moet je eerst weten; jouw eigen doel uitleggen is dan niet genoeg, en een ruime belofte kun je vaak niet waarmaken. Met gps vullen de monteurs de reistijd niet meer zelf in, maar worden ze gevolgd. Dat moet eerst langs de ondernemingsraad."
    },
    {
     "q": "Een teamleider wil een wekelijkse keuringslijst schrappen die niemand leest. Een collega zegt: “Die moet van de klant.” Wat doe je?",
     "options": [
      "De lijst voorgoed houden, want met een mogelijke klanteis neem je liever geen risico",
      "De lijst schrappen en afwachten of de klant er bij een bezoek naar vraagt",
      "De monteurs laten stemmen of de lijst nog iets oplevert voor hun werk",
      "De eis laten opzoeken in het contract en de lijst tot dan laten doorlopen"
     ],
     "answer": "De eis laten opzoeken in het contract en de lijst tot dan laten doorlopen",
     "why": "Een gerucht is geen eis, maar kan kloppen. Opzoeken kost weinig; een ontbrekende verplichte registratie is niet meer in te halen."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "Je schat wat een inspectieformulier aan werktijd kost. Wat tel je mee? Kies alle juiste antwoorden.",
     "options": [
      "Hoeveel minuten het per keer kost",
      "Hoe vaak het per week wordt ingevuld",
      "Hoe lang het formulier al bestaat",
      "Hoeveel mensen het invullen",
      "Hoe netjes het formulier is opgemaakt"
     ],
     "answers": [
      "Hoeveel minuten het per keer kost",
      "Hoe vaak het per week wordt ingevuld",
      "Hoeveel mensen het invullen"
     ],
     "why": "Vier minuten, tien keer per week, door vijf mensen: dat is ruim drie uur. Hoe oud een formulier is of hoe netjes het eruitziet, kost niemand tijd."
    },
    {
     "kind": "match",
     "q": "Je vraagt monteurs om voortaan per klus iets te noteren. Ze maken zich zorgen. Koppel elke situatie aan een passende, eerlijke reactie.",
     "pairs": [
      [
       "Een monteur vraagt wie zijn regels ziet",
       "Noem wie er toegang heeft"
      ],
      [
       "Hij vraagt waarom je dit wilt weten",
       "Noem de vraag die je ermee beantwoordt"
      ],
      [
       "Hij vraagt of het in zijn beoordeling komt",
       "Zeg alleen toe wat je kunt waarmaken"
      ],
      [
       "Je lijst houdt per persoon bij wat iemand doet",
       "Eerst ondernemingsraad en privacyregels nagaan"
      ]
     ],
     "why": "“Maak je geen zorgen” helpt niemand die een echte vraag stelt. Geef antwoord op wat hij vraagt, en beloof over zijn beoordeling niets wat een ander later kan terugdraaien. Volgt je lijst één persoon, dan gaat het om persoonsgegevens. Ga dan eerst na wat mag."
    },
    {
     "kind": "order",
     "q": "In een werkplaats vullen monteurs steeds meer formulieren in, en niemand weet nog waarvoor. Je wilt een deel laten vervallen. Zet de stappen in de goede volgorde.",
     "items": [
      "Maak een lijst van alle formulieren en hoe vaak ze worden ingevuld",
      "Zoek van elk formulier op die lijst uit wie het gebruikt of eist",
      "Laat de verantwoordelijke manager op grond daarvan besluiten wat stopt",
      "Haal weg wat stopt en kijk op de afgesproken datum terug"
     ],
     "why": "Zonder lijst zie je formulieren over het hoofd. Weet je niet wie een formulier gebruikt of eist, dan schrap je misschien iets wat van de klant moet. Daarom komt het besluit pas daarna. Terugkijken laat zien of iemand het formulier mist."
    }
   ],
   "situation": {
    "scene": "Op het onderhoudskantoor van een onderdelenfabrikant (verzonnen voorbeeld) klagen monteurs dat ze aan het einde van de dag een half uur aan lijsten kwijt zijn. Het afdelingshoofd vraagt jou: “Zeg maar welke ik kan weggooien.”",
    "ask": "Wat doe je?",
    "model": "Ik zou niet meteen aanwijzen. Ik loop een dag mee, tel per lijst de tijd en de frequentie, en vraag bij elke lijst wie hem het laatst gebruikte en waarvoor. Veiligheid en kwaliteit zoeken op wat verplicht is. Dan leg ik het afdelingshoofd een voorstel voor: stoppen, samenvoegen, korter, met een datum om terug te kijken.",
    "rubric": [
     "Meet de last en zoekt het gebruik per lijst",
     "Laat verplichtingen nakijken voor er iets verdwijnt",
     "Laat de eigenaar beslissen en plant een terugblik"
    ],
    "pushback": {
     "lines": [
      "Ik heb geen tijd voor een onderzoek. Jij bent de expert, noem er drie.",
      "Als er bij de audit iets ontbreekt, ben ik degene die hangt."
     ],
     "model": "Juist omdat jij erop wordt aangesproken, wil ik niet gokken. Van jou heb ik nodig dat ik een dag mag meelopen, plus een uur van iemand van kwaliteit. Deze week krijg je de eerste lijsten die veilig kunnen stoppen of samengaan, met de reden erbij. Wie bij kwaliteit kan ik daarvoor vragen?",
     "rubric": [
      "Erkent zijn risico en tijdsdruk",
      "Houdt vast aan nakijken voor schrappen",
      "Belooft een kleine, snelle eerste opbrengst"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je formulieren opruimt zonder een verplichte kwijt te raken.",
   "terms": [
    {
     "term": "Registratielast",
     "def": "De werktijd en aandacht die alle formulieren samen van mensen vragen."
    },
    {
     "term": "Proceseigenaar",
     "def": "Degene die verantwoordelijk is voor het werkproces en beslist wat daarin wordt vastgelegd."
    },
    {
     "term": "Verplichte registratie",
     "def": "Vastleggen dat een wet, klant of norm eist, en dat je niet zelf kunt stoppen."
    }
   ]
  },
  {
   "id": "perf.data.error",
   "gist": "Een cijfer kan steeds naar dezelfde kant afwijken of naar twee kanten; meer gegevens helpen alleen tegen het tweede.",
   "title": "Elk cijfer zit er een beetje naast",
   "pre": [
    {
     "q": "Een team rondt elke stilstand naar beneden af op vijf minuten. De manager zegt: “Verzamel een halfjaar in plaats van een maand, dan middelt het uit.” Klopt dat?",
     "options": [
      "Ja, bij zoveel stops heffen die afrondingen elkaar vanzelf op",
      "Ja, als het team in dat halfjaar op dezelfde manier blijft noteren",
      "Nee, de fouten wijzen dezelfde kant op, dus de afwijking blijft",
      "Nee, na een halfjaar weet niemand meer hoe er is afgerond"
     ],
     "answer": "Nee, de fouten wijzen dezelfde kant op, dus de afwijking blijft",
     "why": "Afronden naar beneden trekt elk getal dezelfde kant op. Meer van zulke getallen geven hetzelfde te lage gemiddelde."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Twee manieren om ernaast te zitten",
     "teach": [
      "Een cijfer kan op twee manieren afwijken. Soms steeds naar dezelfde kant: wie een stop naar beneden afrondt, noteert telkens te weinig. Dat heet een vaste afwijking (bias). Soms is het nu te hoog, dan te laag, omdat iemand op gevoel schat. Dat is ruis.\n\nIn de tekening duurt elke stop echt 12 minuten. Elk stipje is een genoteerde stop; verder naar rechts is langer. Stipjes op elkaar zijn even lang genoteerd. De streep is geen doel, maar de echte waarde.",
      "Dit zijn gewone dingen. Wie op een drukke dienst afrondt of schat, doet niets verkeerd. De vraag is niet wie het deed, maar welke kant het cijfer op wijkt en of dat uitmaakt voor wat je ermee wilt."
     ],
     "why": [
      "De twee soorten vragen elk iets anders van je. Daarom wil je eerst weten welke je voor je hebt.",
      "Zoek je een schuldige, dan gaan mensen invullen wat goed klinkt. Dan zie je de fout niet meer."
     ],
     "simpler": [
      "Denk aan een klok die vijf minuten achterloopt. Die zit steeds naar dezelfde kant mis. Iemand die de tijd op gevoel raadt, zit er soms voor en soms na.",
      "Denk aan een kok die op het oog zout toevoegt. Dat is niet slordig, zo gaat dat bij koken. Proef je, dan weet je welke kant je op moet bijsturen."
     ],
     "pictures": [
      {
       "id": "perf.data.error.dots",
       "alt": "Twee stippengrafieken met een streep bij de echte waarde van 12 minuten. Boven liggen alle stippen links van de streep, onder liggen ze aan beide kanten."
      }
     ],
     "ask": [
      "r0",
      "c2"
     ]
    },
    {
     "id": "more",
     "title": "Meer data helpt niet altijd",
     "teach": [
      "Meer gegevens helpen tegen ruis. Bij veel schattingen vallen de te hoge en de te lage tegen elkaar weg, en het gemiddelde komt dichter bij de echte waarde.\n\nTegen een vaste afwijking helpt meer niet. Rondt iedereen naar beneden af, dan geeft een halfjaar hetzelfde te lage gemiddelde als een week, alleen ziet het er zekerder uit. Een vaste afwijking herstel je bij de bron: door anders te noteren, of door na te gaan hoe groot hij is."
     ],
     "why": [
      "Een groot aantal regels voelt overtuigend. Meer regels halen alleen het toeval weg, niet de kant waar alles op wijkt."
     ],
     "simpler": [
      "Denk aan een weegschaal die een kilo te veel aangeeft. Sta er tien keer op en je weet heel zeker iets dat niet klopt. Pas als je hem op nul zet, ben je ervan af."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "spots",
     "title": "Vergeten, schatten, kiezen",
     "teach": [
      "Let bij een registratie op drie zwakke plekken. Vergeten: een korte stop komt niet in de lijst. Schatten: de operator vult aan het eind van de dienst uit zijn hoofd in. Kiezen: uit een lijst met redenen pakt iemand de bovenste, of “overig”.\n\nVergeten en naar beneden afronden maken de stilstand te laag. Kiezen verandert niet hoeveel stilstand je telt, wel waar je denkt dat hij vandaan komt."
     ],
     "why": [
      "Elk van de drie vraagt een andere verbetering: makkelijker invoeren, eerder invoeren of een kortere lijst met redenen. Let op: ook schatten kan steeds naar één kant wijken."
     ],
     "simpler": [
      "Denk aan uitgaven bijhouden. Kleine bedragen vergeet je, grotere schat je later, en bij twijfel zet je ze onder “diversen”. Zo ontstaat een beeld dat niet klopt."
     ],
     "example": {
      "kind": "worked",
      "text": "Een verzonnen onderdelenfabrikant telt de stilstand van pers 2. Op de lijst staan drie stops van 10 minuten en één van 30, om kwart voor twee ingevuld. Bij drie staat als reden “overig”.\n\nVergeten? Er staan geen korte stops bij, dus vraag of die er waren. Geschat? De ronde getallen en het ene tijdstip wijzen daarop. Gekozen? “Overig” zegt weinig over de oorzaak.\n\nConclusie: lees de minuten als ruwe schatting. Zijn er ook korte stops geweest, dan is de echte stilstand waarschijnlijk hoger."
     },
     "ask": [
      "r2",
      "r3",
      "c1"
     ],
     "model": {
      "id": "perf.data.error.spots",
      "after": 0
     }
    }
   ],
   "said": "Wat je hoort op de vloer: “Ik zet er gewoon een kwartiertje neer.”",
   "recall": [
    {
     "q": "Een monteur schrijft zijn rijtijd na de dienst op. De ene dag schat hij te ruim, de andere dag te krap. Wat voor fout is dat?",
     "options": [
      "Ruis, want de afwijking gaat de ene keer omhoog, dan omlaag",
      "Een vaste afwijking, want hij meet de rijtijd niet met een klok",
      "Geen fout, want over een hele week komt het op nul uit",
      "Een keuzefout, omdat hij zelf bepaalt wat hij opschrijft"
     ],
     "answer": "Ruis, want de afwijking gaat de ene keer omhoog, dan omlaag",
     "why": "Soms te ruim, soms te krap: zo’n fout naar twee kanten heet ruis. Een vaste afwijking zou het zijn als hij steeds te weinig opschreef. Dat er geen klok is, zegt nog niet welke van de twee het is. En over een week hoeft het niet precies op nul uit te komen."
    },
    {
     "q": "Een planner zet de einddatum van een klus vaak een dag te laat in het systeem. Een collega wil een jaar meten in plaats van een maand, om de doorlooptijd scherp te krijgen. Wat is het beste advies?",
     "options": [
      "Neem het jaar, want bij zoveel klussen valt die dag weg",
      "Neem de maand, want in een jaar verandert er te veel in het werk",
      "Zoek uit welke planner het vaakst te laat is en spreek die erop aan",
      "Zoek uit hoe vaak en hoeveel later de datum wordt gezet"
     ],
     "answer": "Zoek uit hoe vaak en hoeveel later de datum wordt gezet",
     "why": "De fout gaat één kant op, dus meer klussen halen hem niet weg. Weet je hoe groot hij is, dan kun je ermee rekenen of anders laten noteren."
    },
    {
     "q": "Op de stilstandlijst van een lijn ontbreken de stops van een paar minuten, want die noteert niemand. Hoe lees je het totaal?",
     "options": [
      "Als gemiddeld juist, want korte stops wegen haast niet mee",
      "Als te laag, dus als een ondergrens van de echte stilstand",
      "Als te hoog, omdat de lange stops zwaarder gaan meetellen",
      "Als waardeloos, dus gebruik de lijst voorlopig niet meer"
     ],
     "answer": "Als te laag, dus als een ondergrens van de echte stilstand",
     "why": "Wat ontbreekt, kan het totaal alleen hoger maken. De lijst blijft bruikbaar zolang je weet dat het meer is."
    },
    {
     "q": "De stops van de nachtdienst staan stuk voor stuk op 10, 15 of 30 minuten. Wat zegt dat waarschijnlijk?",
     "options": [
      "De tijden zijn geschat, dus lees ze niet tot op de minuut",
      "De lijn heeft een vast ritme, dus de stops duren echt zo lang",
      "Het systeem telt fout, dus IT moet de minuten herstellen",
      "De stops van de nacht zijn langer, dus daar begin je met zoeken"
     ],
     "answer": "De tijden zijn geschat, dus lees ze niet tot op de minuut",
     "why": "Ronde getallen wijzen op schatten uit het hoofd. Dat is gewoon op een drukke nacht, en het zegt hoe fijn je het cijfer mag lezen."
    }
   ],
   "practice": [
    {
     "q": "Een weegschaal of een manier van noteren kan steeds dezelfde kant op fout zitten, bijvoorbeeld altijd wat te laag. Dat heet een vaste afwijking. Wat klopt daarover? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Over een maand middelt de afwijking vanzelf uit",
      "Meer gegevens laten hem niet verdwijnen",
      "De afwijking gaat telkens dezelfde kant op",
      "Hij ontstaat als iemand met opzet iets wegstreept",
      "Je pakt hem aan waar genoteerd wordt"
     ],
     "answers": [
      "Meer gegevens laten hem niet verdwijnen",
      "De afwijking gaat telkens dezelfde kant op",
      "Je pakt hem aan waar genoteerd wordt"
     ],
     "why": "Een vaste afwijking blijft staan hoeveel je ook verzamelt, en opzet is er meestal niet bij. Je verandert iets aan het noteren."
    },
    {
     "q": "Operators schrijven zelf op wanneer en waarom de machine stilstond. Dat kan op drie manieren misgaan: iets vergeten, schatten of verkeerd kiezen. Koppel elk voorbeeld aan wat er misgaat.",
     "kind": "match",
     "pairs": [
      [
       "Een stop van twee minuten staat nergens",
       "Vergeten"
      ],
      [
       "Om twee uur vult iemand de ochtend uit zijn hoofd in",
       "Schatten"
      ],
      [
       "Uit gewoonte wordt “overig” aangeklikt",
       "Kiezen"
      ]
     ],
     "why": "Wat er misgaat, zegt ook wat je verandert. Wordt een stop vergeten, maak opschrijven dan makkelijker. Wordt er geschat, laat dan eerder invullen. Klikt iemand uit gewoonte iets aan, dan helpt een kortere en duidelijkere lijst met redenen."
    },
    {
     "q": "Een collega zegt: “De operators vullen de tijden verkeerd in.” Wat is het beste antwoord?",
     "options": [
      "Dan vragen we ze om de tijden voortaan nauwkeuriger in te vullen",
      "Laten we uitzoeken welke operator de tijden het vaakst verkeerd heeft",
      "Laten we kijken wanneer ze invullen en wat dat met de tijden doet",
      "Dan tellen we bij de tijden een vaste toeslag van tien procent op"
     ],
     "answer": "Laten we kijken wanneer ze invullen en wat dat met de tijden doet",
     "why": "Vaak ligt het aan het moment en het formulier. Een oproep tot nauwkeurigheid verandert daar niets aan, een toeslag is gegokt en een schuldige zoeken maakt mensen voorzichtig."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen netbeheerder vullen monteurs op vrijdag hun reistijd van de week in, in hele uren. Je teamleider wil die cijfers gebruiken voor de nieuwe planning en zegt: “Het zijn honderden regels, dus het middelt wel uit.”",
    "ask": "Wat zeg je?",
    "model": "Veel regels helpen tegen toevallige verschillen, niet tegen een fout die één kant op gaat. Hele uren op vrijdag wijzen op schatten, en ik weet nog niet welke kant op. Zullen we een week lang een paar ritten op de dag zelf noteren en die ernaast leggen? Dat ligt niet aan de monteurs, zo is het invullen nu geregeld.",
    "rubric": [
     "Legt uit dat meer regels een vaste afwijking niet weghalen",
     "Stelt een kleine controle voor om de richting te zien",
     "Maakt de monteurs niet verdacht"
    ],
    "pushback": {
     "lines": [
      "Je zegt dus dat mijn monteurs niet kunnen schatten.",
      "Voor een week extra noteren krijg ik ze niet mee."
     ],
     "model": "Nee, na een week schat iedereen grof, ik ook. Het gaat erom welke kant het op valt. Laten we het klein houden: een paar ritten, vertrek en aankomst, en daarna zien zij wat het voor hun planning betekent. Wie van hen zou het willen proberen?",
     "rubric": [
      "Zegt dat grof schatten gewoon is",
      "Houdt de controle klein",
      "Laat zien wat de monteurs eraan hebben"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een half jaar extra gegevens een vaste afwijking niet weghaalt.",
   "terms": [
    {
     "term": "Vaste afwijking",
     "def": "Een afwijking die steeds dezelfde kant op gaat (bias)."
    },
    {
     "term": "Ruis",
     "def": "Toevallige verschillen die de ene keer hoger en de andere keer lager uitvallen."
    }
   ]
  },
  {
   "id": "perf.data.twoway",
   "gist": "Controleer een cijfer van het systeem naar de vloer en van de vloer naar het systeem; de tweede weg vindt wat ontbreekt.",
   "title": "Een cijfer in twee richtingen controleren",
   "pre": [
    {
     "q": "Je controleert of het systeem klopt. Je pakt regels uit het systeem en gaat bij elke regel na wat er echt is gebeurd. Welke fout vind je zo nooit, hoeveel regels je ook nakijkt?",
     "options": [
      "Dat een klus per ongeluk twee keer in het systeem is gezet",
      "Dat de eindtijd van een klus verkeerd is ingevoerd",
      "Dat een klus gereed staat terwijl er nog aan gewerkt wordt",
      "Dat er werk is gedaan dat nooit in het systeem is gekomen"
     ],
     "answer": "Dat er werk is gedaan dat nooit in het systeem is gekomen",
     "why": "Je begint steeds bij een regel. Werk dat er nooit in kwam, heeft geen regel om bij te beginnen."
    }
   ],
   "parts": [
    {
     "id": "back",
     "title": "Van systeem naar vloer",
     "teach": [
      "Deze controle staat ook in de les Waarom data kunnen liegen: pak een paar regels uit het systeem en ga na of het zo is gebeurd. Dat is de eerste richting, van systeem naar vloer. Zo vind je regels die niet kloppen: een verkeerde tijd, een dubbele melding, een klus die gereed staat terwijl er nog aan gewerkt wordt.\n\nWat nooit is ingevoerd, vind je zo niet. Je begint immers bij wat er al staat."
     ],
     "why": [
      "Een regel in het systeem lijkt een feit. Pas naast de werkelijkheid zie je of hij dat is."
     ],
     "simpler": [
      "Denk aan je boodschappenbon. Je loopt elke regel na: ligt dit echt in je tas? Zo vind je een artikel dat dubbel is aangeslagen, maar niet wat de kassa vergat."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "missing",
     "title": "Van vloer naar systeem",
     "teach": [
      "De tweede richting, van vloer naar systeem, begint op de werkplek. Kijk een tijdje mee, of pak een bron buiten het systeem, zoals een logboek, de belregistratie of een papieren werkbon. Noteer wat je ziet gebeuren en zoek daarna op of het is vastgelegd. Wat je niet terugvindt, is wat ontbreekt.",
      "In de tabel zie je per richting waar je begint, wat je opzoekt en wat je vindt. Houd het klein, bijvoorbeeld een halve dienst. Zeg vooraf dat je de registratie controleert en niet de mensen. Accountants controleren ook in twee richtingen; dat we dit op cijfers van de werkvloer toepassen, is onze eigen vertaling."
     ],
     "why": [
      "Deze richting start bij wat echt gebeurt. Daardoor kan iets opduiken dat in geen enkele lijst staat.",
      "Zonder uitleg voelt meekijken als toezicht. Dan gedraagt iedereen zich anders en controleer je een toneelstuk."
     ],
     "simpler": [
      "Denk aan gasten bij een feest. Je kijkt wie er binnen staat en zoekt hun naam op de lijst. Zo vind je wie er wel is, maar nooit is genoteerd.",
      "Denk aan een rijles. De instructeur zegt van tevoren dat hij op je spiegels let. Dan weet je waar het om gaat en hoef je niet bang te zijn."
     ],
     "pictures": [
      {
       "id": "perf.data.twoway.directions",
       "alt": "Tabel met de twee richtingen: waar je begint, wat je opzoekt en wat je vindt."
      }
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "lean",
     "title": "Welke kant op",
     "teach": [
      "Noteer bij elk verschil welke kant het op gaat. Ontbreken er stops, dan is de stilstand op het bord te laag. Staat een klus dubbel, dan is het aantal te hoog. In een totaal is twee kanten op minder erg dan één kant.\n\nBij een kleine steekproef (een deel van de gevallen) lees je de richting, niet een scherp percentage. Noteer wat je vond, met het aantal, zoals: 3 van de 12 geziene stops niet ingevoerd.",
      "Klopt een cijfer niet, vertel het dan je eigen projectleider en overleg wie het meldt aan degene die het cijfer beheert. Verander zelf niets in het systeem; wie dat mag, staat in de les Wie mag een cijfer aanpassen? Maak er geen verwijt van aan wie invoert."
     ],
     "why": [
      "De richting zegt of het cijfer op het bord mooier of slechter is dan het werk. Dat heb je nodig om het te lezen.",
      "Zo komt de fout bij iemand die er iets mee kan. Wie zelf stil aanpast, laat niemand zien dat het cijfer niet klopte."
     ],
     "simpler": [
      "Denk aan de kassa tellen aan het eind van de dag. De ene keer een euro te veel, de andere keer te weinig: dat valt mee. Is er elke keer te weinig, dan wil je weten waar het geld blijft.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "Oefenvoorbeeld bij een verzonnen onderdelenfabrikant: de stilstand van lijn 3.\n\nVan systeem naar vloer: tien regels nagevraagd, negen kloppen, één staat dubbel.\nVan vloer naar systeem: een ochtend meegekeken, twaalf stops gezien, negen teruggevonden. De drie die ontbreken duurden elk een paar minuten.\n\nDe dubbele regel maakt het cijfer iets te hoog, de gemiste korte stops maken het te laag. Na overleg met je projectleider vraag je wie het cijfer beheert om erbij te zetten: korte stops ontbreken."
     },
     "ask": [
      "r2",
      "c0",
      "c1"
     ]
    },
    {
     "id": "again",
     "title": "Af en toe herhalen",
     "teach": [
      "Een controle geldt voor het moment waarop je hem doet. Daarna verandert er van alles: een nieuwe ploeg, een ander formulier, drukte, of een cijfer dat opeens belangrijk wordt. Herhaal de controle daarom af en toe, bijvoorbeeld eens per kwartaal en na zo’n verandering. Spreek af wie het doet.\n\nKies telkens andere momenten, ook eens de nachtdienst of een drukke dag."
     ],
     "why": [
      "De manier van noteren verandert langzaam, zonder dat iemand het merkt. Wie een jaar niet kijkt, stuurt op een beeld van toen."
     ],
     "simpler": [
      "Denk aan de banden van een auto. Eén keer oppompen is niet genoeg. Je kijkt af en toe, en zeker voor een lange rit of na een klap tegen de stoeprand."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We hebben het gecheckt, wat erin staat klopt.”",
   "recall": [
    {
     "q": "Je pakt tien meldingen uit het storingssysteem en belt de monteurs. Negen zijn zo gebeurd, één staat er twee keer in. Wat heb je daarmee gecontroleerd?",
     "options": [
      "Of de storingen die er waren in het systeem terechtkwamen",
      "Of wat in het systeem staat ook echt zo is gebeurd",
      "Of de monteurs hun meldingen op tijd afsluiten",
      "Of het systeem oude meldingen bewaart"
     ],
     "answer": "Of wat in het systeem staat ook echt zo is gebeurd",
     "why": "Je ging van een regel naar het werk. Een storing die nooit is gemeld, zat niet bij je tien."
    },
    {
     "kind": "best",
     "q": "Bij een netbeheerder worden spoedklussen telefonisch gemeld. Daarna moet iemand ze in het systeem zetten. Welke controle vindt het beste de spoedklussen die in het systeem ontbreken?",
     "options": [
      "Een paar spoedklussen uit het systeem nabellen bij de monteur",
      "Het aantal spoedklussen vergelijken met dat van vorig jaar",
      "De monteurs vragen of hun spoedklussen goed in het systeem staan",
      "De lijst met binnengekomen telefoontjes naast het systeem leggen"
     ],
     "answer": "De lijst met binnengekomen telefoontjes naast het systeem leggen",
     "close": "De monteurs vragen of hun spoedklussen goed in het systeem staan",
     "why": "De telefoonlijst ontstaat buiten het systeem, dus je ziet ook de klus die er nooit in kwam. Vragen helpt als er geen tweede bron is, maar op iemands geheugen kun je niet bouwen. Een zoekgeraakte sok vind je ook niet door in de la te kijken: je begint bij de was."
    },
    {
     "q": "Je vergelijkt een ochtend lang wat je ziet met het bord. Vier korte stops staan er niet op, en één stop staat er dubbel op. Wat meld je het beste aan de teamleider?",
     "options": [
      "De stilstand is waarschijnlijk hoger dan het bord laat zien",
      "Het bord klopt niet, dus we kunnen het voorlopig niet gebruiken",
      "Er staan er vier te weinig en één te veel op, dus het valt mee",
      "De operators voeren stops slordig in, dus daar moeten we iets van zeggen"
     ],
     "answer": "De stilstand is waarschijnlijk hoger dan het bord laat zien",
     "why": "Er missen vier stops en er is er maar één te veel, dus het bord is te gunstig. Weet hij welke kant het op wijkt, dan kan hij het bord nog steeds gebruiken en korte stops makkelijker laten invoeren. Verwijten maken levert alleen minder meldingen op."
    },
    {
     "q": "In maart heb je nagekeken of de tijden die een ploeg noteert kloppen. Daarna komt er een nieuwe ploeg, met een ander formulier. Wat doe je met de uitkomst van maart?",
     "options": [
      "Die uitkomst blijft gelden, want de controle is al gedaan",
      "Die vervalt, en het cijfer gaat tot volgend jaar van het bord",
      "Je controleert opnieuw, want de manier van noteren is anders",
      "Je telt de fout van maart voortaan bij de nieuwe cijfers op"
     ],
     "answer": "Je controleert opnieuw, want de manier van noteren is anders",
     "why": "Een andere ploeg en een ander formulier kunnen andere fouten geven. De oude uitkomst zegt daar niets over."
    }
   ],
   "practice": [
    {
     "q": "Je wilt weten of alles wat op de werkplek gebeurt ook in het systeem komt. Zet de stappen van die controle in de goede volgorde.",
     "kind": "order",
     "items": [
      "Vertel de ploeg wat je gaat doen en waarom",
      "Kijk een halve dienst mee en noteer wat er gebeurt",
      "Zoek wat je noteerde op in het systeem",
      "Schrijf op wat daar ontbreekt en welke kant het cijfer op wijkt"
     ],
     "why": "Vertel het eerst, anders denkt de ploeg dat je hén controleert en werkt ze misschien anders dan normaal. Daarna heb je je eigen aantekeningen nodig om iets op te zoeken. Pas na dat opzoeken weet je wat er ontbreekt, en of het cijfer te hoog of te laag is."
    },
    {
     "q": "Je maakt cijfers over klussen en stilstand en vindt drie soorten fouten in de gegevens. Koppel elke fout aan wat die met het cijfer doet.",
     "kind": "match",
     "pairs": [
      [
       "Een klus staat twee keer in het systeem",
       "Het aantal klussen is te hoog"
      ],
      [
       "Korte stops zijn niet ingevoerd",
       "De stilstand is te laag"
      ],
      [
       "Een eindtijd is soms vroeger, soms later dan echt",
       "De duur wijkt naar twee kanten af"
      ]
     ],
     "why": "Dubbel telt op, gemist haalt weg, en schatten gaat beide kanten op."
    },
    {
     "q": "Je vermoedt dat niet alle storingen en klussen in het onderhoudssysteem staan. Waarmee kun je vinden wat erin ontbreekt? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Meekijken op de werkplek",
      "Het logboek van de storingsdienst",
      "Een grafiek van het systeem over een jaar",
      "De papieren werkbonnen van een dag",
      "Een uitdraai uit hetzelfde systeem"
     ],
     "answers": [
      "Meekijken op de werkplek",
      "Het logboek van de storingsdienst",
      "De papieren werkbonnen van een dag"
     ],
     "why": "Die drie ontstaan buiten het systeem. Een uitdraai en een grafiek laten zien wat erin zit, niet wat ontbreekt."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen netbeheerder is volgens het systeem 96 procent van de storingen binnen de afgesproken tijd verholpen. De manager zegt: “Dat hebben we vorige maand nog nagelopen: twintig meldingen, en ze klopten.”",
    "ask": "Wat zeg je?",
    "model": "Mooi, dan weten we dat wat erin staat waarschijnlijk klopt. We weten nog niet wat er niet in staat. Zal ik van één week de telefoontjes bij de storingsdienst naast het systeem leggen, om te zien of elke storing erin staat? Dat kost me een ochtend.",
    "rubric": [
     "Waardeert de controle die al is gedaan",
     "Stelt voor van een bron buiten het systeem naar het systeem te gaan",
     "Houdt het klein en concreet"
    ],
    "pushback": {
     "lines": [
      "Waarom zou er iets niet in staan? Melden is verplicht.",
      "En als er een paar ontbreken, wat dan nog?"
     ],
     "model": "Verplicht wil niet zeggen dat het op een drukke nacht lukt, en dat is niemands schuld. Ontbreken er een paar, dan wil ik weten of het juist de lange storingen zijn, want dan is 96 te mooi. Zijn het willekeurige, dan kunnen we het cijfer met een korte toelichting gebruiken.",
     "rubric": [
      "Maakt van het ontbreken geen verwijt",
      "Legt uit welke richting het cijfer op kan wijken",
      "Zegt wat je bij elke uitkomst doet"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een controle vanuit het systeem niet vindt wat ontbreekt.",
   "terms": [
    {
     "term": "Van systeem naar vloer",
     "def": "Regels uit het systeem nagaan bij het werk zelf: is dit gebeurd?"
    },
    {
     "term": "Van vloer naar systeem",
     "def": "Wat je ziet gebeuren opzoeken in het systeem: is dit vastgelegd?"
    }
   ]
  },
  {
   "id": "perf.data.goodenough",
   "gist": "Leg de mogelijke fout naast het besluit: verandert de fout het besluit niet, dan is het cijfer goed genoeg.",
   "title": "Goed genoeg om op te sturen?",
   "pre": [
    {
     "q": "Het bord zegt 78 procent. Onder de 90 komt er een actie. Het cijfer kan er een paar punten naast zitten. Wat betekent dat voor de actie?",
     "options": [
      "Eerst het cijfer repareren, want met een afwijking kun je niet goed werken",
      "De actie gaat door, want ook met een paar punten erbij haal je 90 niet",
      "De actie wacht tot je weet hoeveel punten de afwijking groot is",
      "De actie vervalt, want de afwijking kan het cijfer ook hoger maken"
     ],
     "answer": "De actie gaat door, want ook met een paar punten erbij haal je 90 niet",
     "why": "Een paar punten veranderen hier niets aan wat je doet. Repareren mag, maar de actie hoeft er niet op te wachten."
    }
   ],
   "parts": [
    {
     "id": "beside",
     "title": "De fout naast het besluit",
     "teach": [
      "Een cijfer hoeft niet perfect te zijn, wel goed genoeg voor wat je ermee doet. Stel: je hebt een actiegrens van 90, en het cijfer kan er 3 punten naast zitten.\n\nStaat er op het bord 78, dan is de echte waarde 75 tot 81. Die blijft eronder: de fout doet er niet toe. Staat er 91, dan is dat 88 tot 94. De echte waarde kan eronder liggen: de fout doet er wel toe.",
      "En een controle zonder fouten is geen bewijs. Loot 20 regels, pak niet de bovenste. Is er geen fout bij, dan kunnen er in het hele bestand nog tot ongeveer 15 van de 100 fout zijn. Over ontbrekende regels zegt dit niets. Meer in de les Meten voordat je concludeert."
     ],
     "why": [
      "Zo gaat je tijd naar de fouten die iets veranderen. Aan de andere fouten hoef je nu niets te doen.",
      "Een kleine steekproef kan fouten makkelijk missen. Niets gevonden is iets anders dan niets aan de hand."
     ],
     "simpler": [
      "Denk aan een viaduct met drie meter doorrijhoogte. Is je vrachtwagen twee meter hoog, dan maakt een centimeter niet uit. Is hij bijna drie meter, dan wil je het precies weten.",
      "Denk aan appels in een kist. Je pakt er een paar en ze zijn gaaf. Dat is goed nieuws, maar er kan onderin nog een rotte liggen."
     ],
     "pictures": [
      {
       "id": "perf.data.goodenough.range",
       "alt": "Tabel: bij 78 blijft het cijfer onder de actiegrens van 90, bij 91 kan het eronder zijn."
      }
     ],
     "ask": [
      "r0",
      "c0",
      "c2"
     ]
    },
    {
     "id": "choices",
     "title": "Vier keuzes",
     "teach": [
      "Je hebt vier keuzes. Gebruiken: de fout verandert het besluit niet. Gebruiken met een kanttekening: de lezer moet iets weten. Eerst repareren: de fout kan het besluit omdraaien en is te herstellen. Niet meer tonen: niet te herstellen, en het stuurt mensen verkeerd.\n\nAls adviseur stel je de keuze voor; wie het cijfer beheert, beslist. Niet meer tonen is ook een keuze: een cijfer dat blijft staan, blijft meewegen."
     ],
     "why": [
      "Zonder de vier keuzes blijft het bij “de data kloppen niet”, en gebeurt er niets of gaat alles gewoon door."
     ],
     "simpler": [
      "Denk aan een benzinemeter die raar doet. Je kunt erop vertrouwen, onthouden dat hij te veel aangeeft, hem laten maken, of er niet meer op letten en de kilometers tellen."
     ],
     "ask": [
      "r1",
      "c1"
     ],
     "model": {
      "id": "perf.data.goodenough.choices",
      "after": 0
     }
    },
    {
     "id": "note",
     "title": "Een kanttekening schrijven",
     "teach": [
      "Een goede kanttekening zegt drie dingen: wat er mis kan zijn, welke kant het cijfer op wijkt en wat dat voor het besluit betekent. Bijvoorbeeld: “Korte stops ontbreken, dus de echte stilstand is hoger. Lijn 3 zit al boven de grens, dus aan het besluit om hem aan te pakken verandert dat niets.”\n\nZet hem bij het cijfer zelf, niet in een bijlage. “Data kunnen onnauwkeurig zijn” helpt niemand."
     ],
     "why": [
      "De lezer beslist met wat hij ziet. Staat de waarschuwing ergens anders, dan beslist hij zonder."
     ],
     "simpler": [
      "Denk aan een briefje op een koffieautomaat. “Kan stuk zijn” zegt weinig. “Geeft geen wisselgeld, betaal gepast” vertelt je wat er mis is en wat je moet doen."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "engineer",
     "title": "Vragen aan de engineer",
     "teach": [
      "Komt het cijfer van een meetmiddel, zoals een schuifmaat of een sensor, dan ben jij niet de expert. Stel vragen. Wanneer is het meetmiddel voor het laatst gecontroleerd? Komen twee mensen bij hetzelfde product op dezelfde waarde uit? Hoe groot is de meetfout vergeleken met de marge waarop we beslissen?\n\nWat de antwoorden technisch betekenen, legt de engineer uit. Meer in de les Meetsysteemanalyse voorbij het kopgetal."
     ],
     "why": [
      "Met deze vragen help je hem de fout naast het besluit te leggen, zonder dat jij zijn vak overneemt."
     ],
     "simpler": [
      "Denk aan de garage. Je hoeft de motor niet te snappen om te vragen wanneer dit is nagekeken, hoe zeker ze zijn en of het uitmaakt voor je reis."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "five",
     "title": "Vijf vragen bij elk cijfer",
     "teach": [
      "Laat iemand je een cijfer zien, stel dan vijf vragen.\n\n1. Waar komt het vandaan?\n2. Wat telt mee, en wat niet?\n3. Wat ontbreekt?\n4. Naar welke kant zou een fout het cijfer trekken?\n5. Welk besluit hangt eraan, en zou de fout dat besluit veranderen?\n\nDit is een handige lijst uit de praktijk, niet in onderzoek getest. Hoe je een cijfer controleert dat je zelf naar het bord stuurt, staat in de les Wie is eigenaar van de definitie? van de module Indicatoren die sturen."
     ],
     "why": [
      "De laatste vraag maakt de andere vier nuttig: een fout doet ertoe als hij verandert wat je doet."
     ],
     "simpler": [
      "Denk aan een tweedehands auto kopen. Je vraagt waar hij vandaan komt, wat erbij zit, wat ontbreekt, wat mooier lijkt dan het is en of dat je keuze verandert."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Een onderhoudsmanager laat zien: 92 procent van het preventief onderhoud is op tijd. Zakt het onder de 90, dan vraagt hij extra mensen. Je ontdekt dat een klus met een verschoven datum als op tijd telt, en dat dit om ongeveer 5 van de 100 klussen gaat.",
      "ask": "Welke van de vier keuzes past, en wat zet je in de kanttekening?",
      "reveal": "Eerst repareren: tel voortaan met de eerste geplande datum. Tot die tijd gebruik je het met een kanttekening. Waren die 5 klussen allemaal te laat, dan is het 87 en niet 92.\n\n“Klussen met een verschoven datum tellen nu als op tijd. Het echte cijfer kan rond 87 liggen, onder de grens van 90. Besluit nog niet dat er geen extra mensen nodig zijn.”"
     },
     "ask": [
      "r4",
      "c3"
     ],
     "model": {
      "id": "perf.data.goodenough.five",
      "after": 0
     }
    }
   ],
   "said": "Wat je hoort in projecten: “De cijfers kloppen niet helemaal, maar het is wat we hebben.”",
   "recall": [
    {
     "q": "Komt levering op tijd onder de 95 procent, dan grijpt het team in. Het bord zegt nu 96, maar dat cijfer kan er een paar punten naast zitten. Wat zeg je tegen het team?",
     "options": [
      "96 is boven de grens, dus er hoeft nu niets te gebeuren",
      "Er zit een fout in het cijfer, dus je kunt er niets mee besluiten",
      "Een paar punten is weinig, dus behandel 96 als een vaste uitkomst",
      "Het echte cijfer kan onder de 95 liggen, zoek uit of 96 te hoog is"
     ],
     "answer": "Het echte cijfer kan onder de 95 liggen, zoek uit of 96 te hoog is",
     "why": "Is het cijfer twee punten te hoog, dan is het echt 94 en moet het team ingrijpen. De fout kan het besluit dus omdraaien. Had er 80 gestaan, dan maakten een paar punten niets uit: dan grijp je toch in."
    },
    {
     "q": "Een team kiest welk werk eerst gaat met een overzicht van de wachttijd per ploeg. Van één ploeg ontbreken de gegevens, en die komen ook niet meer. Wat doe je met het overzicht?",
     "options": [
      "Niet meer laten zien, en het team vertellen waarom het weg is",
      "Blijven gebruiken, want een deel van de cijfers is beter dan niets",
      "Laten zien met een voetnoot, en er de volgorde mee blijven bepalen",
      "Zelf een schatting invullen voor de ploeg die ontbreekt"
     ],
     "answer": "Niet meer laten zien, en het team vertellen waarom het weg is",
     "why": "Het team ziet niet hoelang het werk van die ploeg wacht, dus dat komt achteraan te liggen terwijl het misschien haast heeft. Een voetnoot lost dat niet op: mensen lezen het overzicht en kiezen er toch mee. Een eigen schatting ziet eruit als een meting en stuurt net zo goed verkeerd."
    },
    {
     "q": "Op het bord komt te staan hoeveel uur de lijn deze week stilstond. Korte stops voert niemand in. Welke zin zet je bij het cijfer, zodat de lezer het goed begrijpt?",
     "options": [
      "De gegevens over stilstand kunnen op onderdelen onnauwkeurig zijn",
      "Aan het invoeren van korte stops wordt op dit moment hard gewerkt",
      "Korte stops ontbreken, de echte stilstand ligt dus hoger dan dit",
      "Dit cijfer komt uit het storingssysteem, uitdraai van maandag"
     ],
     "answer": "Korte stops ontbreken, de echte stilstand ligt dus hoger dan dit",
     "why": "De lezer weet nu wat er mist en dat de echte stilstand hoger is. Dat er “onnauwkeurigheden” zijn of dat er hard aan gewerkt wordt, helpt hem niet: hij weet dan nog niet of het cijfer te hoog of te laag is."
    },
    {
     "q": "Een engineer meet een onderdeel op. Eén maat valt 0,1 millimeter binnen de grens. Is hij in werkelijkheid groter dan die grens, dan moet het onderdeel worden afgekeurd. Welke vraag stel je de engineer?",
     "options": [
      "Kun je de maat nog eens nemen, tot hij ruim binnen de grens valt?",
      "Hoeveel kan je meting ernaast zitten: meer of minder dan 0,1 millimeter?",
      "Kunnen we de grens iets ruimer zetten, zodat het onderdeel erin past?",
      "Weet je zeker dat de operator dit onderdeel wel goed heeft gemaakt?"
     ],
     "answer": "Hoeveel kan je meting ernaast zitten: meer of minder dan 0,1 millimeter?",
     "why": "Kan de meting er meer dan 0,1 millimeter naast zitten, dan weet je niet of het onderdeel goed is. Hoeveel een meting ernaast kan zitten, heet de meetfout. Opnieuw meten tot het past of de grens verschuiven maakt het onderdeel niet beter."
    },
    {
     "q": "Een leverancier toont 99 procent op tijd en jij moet beslissen of je erop kunt bouwen. Welke vraag levert het meest op?",
     "options": [
      "Op hoeveel leveringen van dit jaar is dit cijfer gebaseerd?",
      "Tellen jullie per maand op dezelfde manier?",
      "Wie bij jullie heeft dit cijfer berekend en nagekeken?",
      "Wat telt er mee, en welke leveringen vallen erbuiten?"
     ],
     "answer": "Wat telt er mee, en welke leveringen vallen erbuiten?",
     "why": "Misschien tellen leveringen die op verzoek zijn verschoven niet mee, of alleen de hele orders. Dan zegt 99 procent weinig over wat jij gaat krijgen. Het aantal en de rekenaar zijn ook goed om te weten, maar die laten zo’n uitzondering niet zien."
    }
   ],
   "practice": [
    {
     "q": "Een cijfer mag niet onder de 90 komen, anders moet er iets gebeuren. Door meetfouten weet je alleen tussen welke waarden het echte cijfer ligt. Bij welke uitkomsten maakt die fout uit voor het besluit? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "67 tot 73",
      "85 tot 91",
      "89 tot 95",
      "94 tot 100",
      "88 tot 94"
     ],
     "answers": [
      "85 tot 91",
      "89 tot 95",
      "88 tot 94"
     ],
     "why": "In die drie ligt de grens van 90 binnen wat mogelijk is. De andere liggen er in hun geheel onder of boven."
    },
    {
     "q": "Een cijfer waar een team op stuurt blijkt niet helemaal te kloppen. Wat je met het cijfer doet, hangt af van hoe erg dat is. Koppel elke toestand aan de juiste keuze.",
     "kind": "match",
     "pairs": [
      [
       "De afwijking verandert het besluit niet",
       "Gebruiken"
      ],
      [
       "De lezer moet iets weten om het goed te lezen",
       "Gebruiken met een kanttekening"
      ],
      [
       "De fout kan het besluit omdraaien en is te herstellen",
       "Eerst repareren"
      ],
      [
       "Niet te herstellen en stuurt de verkeerde kant op",
       "Niet meer tonen"
      ]
     ],
     "why": "Blijft het besluit hetzelfde, dan kun je het cijfer gebruiken. Kan een lezer het verkeerd begrijpen, dan helpt een kanttekening. Draait het besluit misschien om, dan repareer je eerst. Lukt dat niet en stuurt het cijfer het team verkeerd, dan is geen cijfer beter."
    },
    {
     "q": "Je hebt 20 willekeurig gekozen werkbonnen nagekeken en geen fout gevonden. Wat zeg je het beste tegen de manager?",
     "options": [
      "We vonden niets, maar een deel van de bonnen kan nog fout zijn",
      "De registratie is hiermee bewezen goed, nakijken kan stoppen",
      "Twintig bonnen zeggen niets, we moeten de hele stapel nakijken",
      "Het percentage fouten is nul, dat kunnen we zo op het bord zetten"
     ],
     "answer": "We vonden niets, maar een deel van de bonnen kan nog fout zijn",
     "why": "Twintig goede bonnen is goed nieuws, maar geen bewijs. Stel dat één op de twintig bonnen fout is. Dan trek je nog ruim één op de drie keer twintig goede. Of twintig genoeg is, hangt af van wat je met het cijfer gaat besluiten."
    },
    {
     "q": "Een collega meldt: “90 procent van de klachten is binnen een week opgelost.” Welke vragen helpen je beslissen of je erop kunt sturen? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Welk besluit neem je met dit percentage?",
      "Is het hoger dan het cijfer van vorige maand?",
      "Welke klachten tellen niet mee?",
      "Hebben andere afdelingen ook zo’n cijfer?",
      "Zijn er klachten die niet in het systeem komen?"
     ],
     "answers": [
      "Welk besluit neem je met dit percentage?",
      "Welke klachten tellen niet mee?",
      "Zijn er klachten die niet in het systeem komen?"
     ],
     "why": "Wat meetelt, wat ontbreekt en welk besluit eraan hangt zeggen of je erop kunt sturen. Een vergelijking zegt dat niet."
    }
   ],
   "situation": {
    "scene": "Een plantmanager wil maandag besluiten of lijn 2 extra onderhoud krijgt. Volgens het bord draaide de lijn 89 procent van de geplande tijd, berekend uit de ingevoerde stops. Onder de 85 komt er onderhoud bij. Je weet dat korte stops niet worden ingevoerd.",
    "ask": "Wat zeg je tegen hem?",
    "model": "89 lijkt boven de grens, maar korte stops staan er niet in, dus de lijn draaide minder dan dat. Ik weet nog niet hoeveel. Zullen we deze week een halve dienst meekijken voor u maandag beslist? Lukt dat niet, dan vraag ik wie het bord beheert om erbij te zetten: hooguit 89, mogelijk onder 85.",
    "rubric": [
     "Legt de fout naast de grens en het besluit",
     "Zegt welke kant de fout op gaat",
     "Kiest wat er met het cijfer gebeurt en maakt dat concreet"
    ],
    "pushback": {
     "lines": [
      "Het staat op 89, dat is boven 85. Klaar.",
      "Dan vertrouw ik geen enkel cijfer meer van jullie."
     ],
     "model": "89 is wat is ingevoerd, en de gemiste stops halen het omlaag. Het cijfer is niet waardeloos: lees het als bovengrens. Blijken de korte stops samen weinig, dan heb jij gelijk en verandert er niets. Zullen we dat woensdag samen bekijken?",
     "rubric": [
      "Legt uit wat het cijfer wel zegt",
      "Zegt wanneer de manager gelijk heeft",
      "Stelt een vast moment voor"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wanneer een fout in een cijfer ertoe doet.",
   "terms": [
    {
     "term": "Kanttekening",
     "def": "Een korte zin bij een cijfer die zegt hoe je het moet lezen."
    },
    {
     "term": "Meetmiddel",
     "def": "Een instrument waarmee je meet, zoals een schuifmaat of een sensor."
    },
    {
     "term": "Actiegrens",
     "def": "Een afgesproken waarde waarbij je iets gaat doen."
    }
   ]
  },
  {
   "id": "perf.data.ratings",
   "gist": "Een score is een oordeel met een getal; kijk wie oordeelde en wie niet antwoordde voor je er een doel aan hangt.",
   "title": "Scores, oordelen en enquêtes",
   "pre": [
    {
     "q": "De netheidsscore van een afdeling steeg van 3 naar 4. In dezelfde maand kwam er een nieuwe auditor. Wat kun je zeggen?",
     "options": [
      "De werkplek is beter geworden, want een 4 is hoger dan een 3",
      "De nieuwe auditor is milder, dus de score is ongeldig",
      "Je weet niet of het werk of de beoordelaar is veranderd",
      "De stijging is te klein om er iets over te kunnen zeggen"
     ],
     "answer": "Je weet niet of het werk of de beoordelaar is veranderd",
     "why": "Twee dingen veranderden tegelijk. Welke van de twee de score verschoof, zie je aan het getal niet."
    }
   ],
   "parts": [
    {
     "id": "judged",
     "title": "Een oordeel met een cijfer",
     "teach": [
      "Sommige cijfers tel je niet, die geef je: een auditscore, tevredenheid, een risicoscore. Iemand kijkt, oordeelt en kiest een getal. Een 5S-score (hoe netjes en overzichtelijk een werkplek is) is zo’n cijfer.\n\nHet getal ziet er hard uit, maar er zit een mens tussen. Vraag bij zo’n score: wie gaf hem, volgens welke omschrijving en wanneer? Zonder die drie weet je weinig over wat het getal betekent."
     ],
     "why": [
      "Een 3,4 nodigt uit tot rekenen en vergelijken, terwijl hij begonnen is als iemands indruk."
     ],
     "simpler": [
      "Denk aan een cijfer voor een restaurant. De een geeft een acht voor hetzelfde bord waar de ander een zes voor geeft. Wie het gaf, hoort bij het cijfer."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "scorer",
     "title": "Ander mens, andere score",
     "teach": [
      "Verandert een score, dan kan het werk anders zijn, of de beoordelaar. Laat twee mensen dezelfde plekken los van elkaar scoren. In de tekening (een verzonnen voorbeeld) scoort beoordelaar B overal hoger dan beoordelaar A. Na een wissel van beoordelaar zegt een sprong dan weinig.\n\nTest dit op de plek zelf; hoe groot het verschil daar is, weet je pas na de test. Hoe je dat test, staat in de les Zeggen twee mensen hetzelfde?",
      "Maak de omschrijving scherper: wat zie je bij een 2 en wat bij een 4? Oefen samen op dezelfde plek en bespreek de verschillen. Noteer bij elke score wie hem gaf."
     ],
     "why": [
      "Zolang twee mensen hetzelfde anders scoren, meet je voor een deel de beoordelaar.",
      "Met dezelfde voorbeelden in het hoofd komen mensen dichter bij elkaar, en zie je later wie er scoorde."
     ],
     "simpler": [
      "Denk aan twee juryleden bij het schoonspringen. Geeft de een steevast hoger, dan hangt de uitslag ervan af wie er zit. Daarom spreken ze vooraf af wat een mooie sprong is.",
      "Denk aan de was sorteren. “Vies” betekent voor de een iets anders dan voor de ander, tot je samen een paar stukken bekijkt en afspreekt wat in welke mand gaat."
     ],
     "pictures": [
      {
       "id": "perf.data.ratings.scorers",
       "alt": "Liggende staven: vier werkplekken, door twee beoordelaars gescoord. Beoordelaar B scoort bij elke plek hoger."
      }
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "silent",
     "title": "Wie antwoordde niet",
     "teach": [
      "Een lage respons (het deel dat invulde) maakt een uitkomst niet vanzelf vertekend, een hogere sluit vertekening niet uit. Ze komt wel vaak voor. Dit komt van Groves (2006), over huishoudonderzoek in de VS. Personeels- en klantenenquêtes zo lezen is onze eigen stap.\n\nVraag daarom: wie ontbreekt, en zou die anders antwoorden? Denk aan de nachtploeg of klanten die al weg zijn."
     ],
     "why": [
      "Vertekening ontstaat als de zwijgers anders denken dan de invullers. Het percentage zelf zegt niet of dat zo is."
     ],
     "simpler": [
      "Denk aan vragen of het feest leuk was aan wie er om middernacht nog is. Wie vroeg naar huis ging, telt niet mee, en die had misschien iets anders gezegd."
     ],
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "talk",
     "title": "Gesprek of doel",
     "teach": [
      "Zo’n score opent goed een gesprek: wat zag de auditor, wat vindt het team, wat verandert er? Als afrekendoel is hij zwakker. Dan gaat het lonen om de beoordelaar te kiezen, vlak voor de audit op te ruimen of tevreden klanten te vragen.\n\nPraktijkregel: maak er pas een doel van als beoordelaars het eens zijn, de omschrijving vastligt en er iets telbaars naast staat. Wat er gebeurt als een cijfer een doel wordt, staat in de les Als het cijfer het doel wordt van de module Gedrag en prikkels."
     ],
     "why": [
      "Een oordeel is makkelijker te beïnvloeden dan een telling. Hoe meer er van afhangt, hoe meer dat gaat spelen."
     ],
     "simpler": [
      "Denk aan een rapportcijfer voor netheid van een kinderkamer. Als praatje werkt het prima. Hangt er zakgeld aan, dan verdwijnt de rommel onder het bed."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. De directie wil de tevredenheidsscore van de onderhoudsdienst tot doel maken: gemiddeld een 8. Nu is het een 7,4, met 30 procent respons, vooral van afdelingen met weinig storingen.",
      "ask": "Wat adviseer je?",
      "reveal": "Nog geen doel. Zoek eerst uit wie niet antwoordde, vooral de afdelingen met veel storingen. Gebruik de score nu als start van een gesprek met die afdelingen, en zet ernaast wat je kunt tellen, zoals storingen die terugkomen."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We zijn van een 2,8 naar een 3,9 gegaan.”",
   "recall": [
    {
     "q": "De risicoscore van een klus zakt na een overleg van 12 naar 6. Wat wil je weten voor je dat als verbetering meldt?",
     "options": [
      "Of de score van 6 onder het gemiddelde van vorig jaar ligt",
      "Wat er aan het werk is veranderd, en wie de score heeft gegeven",
      "Of de klus sindsdien ook in het systeem als gereed is gemeld",
      "Hoe lang het overleg duurde en wie de afspraken heeft genoteerd"
     ],
     "answer": "Wat er aan het werk is veranderd, en wie de score heeft gegeven",
     "why": "Een risicoscore is een oordeel. Is er aan het werk niets veranderd, dan is alleen het oordeel verschoven."
    },
    {
     "q": "Twee auditors geven een score van 1 tot 5 voor hoe netjes een werkplek is. Sam geeft een lijn een 4, Noor geeft dezelfde lijn diezelfde ochtend een 2. Wat is het beste voorstel?",
     "options": [
      "Het gemiddelde van de twee nemen en dat als score melden",
      "Voortaan Sam laten scoren, want die is het meest op de vloer",
      "De scores schrappen, want iedereen kijkt toch anders naar netheid",
      "Samen een plek beoordelen en beter omschrijven wat een 2 of een 4 is"
     ],
     "answer": "Samen een plek beoordelen en beter omschrijven wat een 2 of een 4 is",
     "why": "De lijn was die ochtend voor allebei hetzelfde. Dus verstaan ze iets anders onder een 2 en een 4. Spreken ze dat samen af, dan komen de scores dichter bij elkaar. Een gemiddelde verbergt het verschil, en de volgende keer is het er weer."
    },
    {
     "q": "Sinds kort geeft een andere auditor de netheidsscores van de werkplekken. Meteen liggen de scores van alle afdelingen een punt hoger. Welke uitleg is het voorzichtigst?",
     "options": [
      "De nieuwe auditor scoort mogelijk ruimer, dus vergelijk niet zomaar",
      "De afdelingen hebben tegelijk opgeruimd, dus dat mag gevierd worden",
      "De oude auditor was te streng, dus tel bij zijn scores een punt op",
      "De sprong is toeval en zal volgende maand vanzelf weer verdwijnen"
     ],
     "answer": "De nieuwe auditor scoort mogelijk ruimer, dus vergelijk niet zomaar",
     "why": "Een sprong bij de hele groep tegelijk past bij een andere beoordelaar. Zeker weet je het pas als beide dezelfde plekken scoren."
    },
    {
     "kind": "best",
     "q": "Een klantenquête heeft een respons van 80 procent en geeft een 8,2. Wat zeg je het beste tegen de directie?",
     "options": [
      "Met 80 procent is de 8,2 betrouwbaar genoeg om op te sturen",
      "Zonder volledige respons mag de uitkomst niet op het bord komen",
      "Kijk eerst wie de andere 20 procent zijn en of die anders denken",
      "Als de respons hoger is dan vorig jaar, kun je op de 8,2 gaan bouwen"
     ],
     "answer": "Kijk eerst wie de andere 20 procent zijn en of die anders denken",
     "close": "Met 80 procent is de 8,2 betrouwbaar genoeg om op te sturen",
     "why": "Je weet nog niet wie er zwijgt. Zijn dat juist de ontevreden klanten, dan is 8,2 te mooi. Een respons van 80 procent is hoog, en erop sturen is goed zodra je hebt gezien dat de anderen er niet anders over denken."
    },
    {
     "q": "Een manager wil teamleiders een doel geven op de netheidsscore van hun eigen afdeling. Wat is het beste voorstel?",
     "options": [
      "Het doel invoeren en de teamleiders elkaars afdeling laten scoren",
      "Eerst zorgen dat beoordelaars hetzelfde scoren, dan pas een doel",
      "De scores schrappen, want een oordeel is geen cijfer om op te sturen",
      "Het doel invoeren met een hogere norm, zodat opruimen meer loont"
     ],
     "answer": "Eerst zorgen dat beoordelaars hetzelfde scoren, dan pas een doel",
     "why": "Geeft de ene beoordelaar een 2 en de andere een 4, dan hangt het van de beoordelaar af of je het doel haalt. Laat je teamleiders elkaar scoren, dan kunnen ze elkaar matsen of juist dwarszitten. Een hogere norm maakt het oordeel niet eerlijker."
    }
   ],
   "practice": [
    {
     "q": "Welke cijfers zijn vooral een oordeel van iemand? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Het tevredenheidscijfer van een klant",
      "Het aantal gemelde storingen",
      "De ernst die iemand aan een melding geeft",
      "De risicoscore van een klus",
      "De auditscore van een werkplek"
     ],
     "answers": [
      "Het tevredenheidscijfer van een klant",
      "De ernst die iemand aan een melding geeft",
      "De risicoscore van een klus",
      "De auditscore van een werkplek"
     ],
     "why": "Tevredenheid, ernst, risico en een auditscore zijn cijfers die iemand kiest. Een ander kan in hetzelfde geval een ander cijfer geven. Storingen tel je. Ook daarbij kan iets misgaan, maar het aantal hangt niet af van wat iemand ervan vindt."
    },
    {
     "q": "Een score voor netheid en een enquête over tevredenheid zijn meningen van mensen, in een getal. Koppel elke situatie aan wat je dan doet.",
     "kind": "match",
     "pairs": [
      [
       "Twee mensen geven dezelfde plek een andere score",
       "De omschrijving van de scores verbeteren en samen oefenen"
      ],
      [
       "Er komt een nieuwe beoordelaar en de score schiet omhoog",
       "De stijging nog niet als verbetering melden"
      ],
      [
       "De nachtploeg vulde de enquête nauwelijks in",
       "Nagaan of die ploeg anders zou antwoorden"
      ]
     ],
     "why": "Is de plek hetzelfde en de score niet, dan bedoelen de beoordelaars iets anders met hetzelfde getal. Bij een nieuwe beoordelaar weet je niet of het werk beter is of het oordeel milder. En zwijgt de nachtploeg, dan ontbreekt misschien juist haar mening."
    },
    {
     "q": "Een auditor geeft elke werkplek een score van 1 tot 5 voor netheid. Een team vindt die score oneerlijk en wil ermee stoppen. Wat is het beste voorstel?",
     "options": [
      "Stoppen met de score, want een oordeel overtuigt het team niet",
      "De score houden en uitleggen dat de auditor er verstand van heeft",
      "De score voortaan aan de leiding laten zien en niet aan het team",
      "Samen vastleggen wat een 2 en een 4 zijn, en de score zo bespreken"
     ],
     "answer": "Samen vastleggen wat een 2 en een 4 zijn, en de score zo bespreken",
     "why": "Staat vast wat een 2 en een 4 zijn, dan ziet het team waarom het een score krijgt en kan het ertegen ingaan. Stop je, of ziet het team de score niet meer, dan is het gesprek over netheid ook weg."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen onderdelenfabrikant is de netheidsscore van de montage van 2,8 naar 3,9 gestegen. De productiemanager wil dit maandag als succes melden. Je weet dat sinds vorige maand een andere collega scoort.",
    "ask": "Wat zeg je?",
    "model": "Mooi als het echt beter is, en dat wil ik graag kunnen laten zien. Alleen scoort sinds vorige maand iemand anders. Zullen we de vorige en de nieuwe beoordelaar deze week dezelfde werkplekken laten scoren? Liggen ze dicht bij elkaar, dan kunt u de stijging melden. Anders melden we wat er zichtbaar is veranderd.",
    "rubric": [
     "Vraagt wie scoorde zonder iemand te verdenken",
     "Stelt voor de twee beoordelaars te vergelijken",
     "Geeft aan wat er intussen wel te melden is"
    ],
    "pushback": {
     "lines": [
      "Het team heeft hard gewerkt. Wil je dat afpakken?",
      "Voor maandag is daar geen tijd voor."
     ],
     "model": "Nee, hun werk wil ik juist overeind houden: zakt de score later weer, dan kost dat ze meer. Voor maandag noemen we met het team twee zichtbare veranderingen, en we zeggen erbij dat iemand anders heeft gescoord. De vergelijking doen we daarna.",
     "rubric": [
      "Erkent het werk van het team",
      "Biedt iets dat maandag wel kan",
      "Houdt vast aan het noemen van de andere beoordelaar"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wanneer een score een gesprek mag openen maar geen doel mag zijn.",
   "terms": [
    {
     "term": "Auditscore",
     "def": "Een cijfer dat een beoordelaar geeft na het bekijken van een werkplek of proces."
    },
    {
     "term": "Respons",
     "def": "Het deel van de gevraagde mensen dat de enquête heeft ingevuld."
    }
   ]
  },
  {
   "id": "perf.data.path",
   "gist": "Een cijfer op het bord heeft een weg afgelegd, en bij elke stap kan iets wegvallen of veranderen.",
   "title": "De weg van werkvloer naar bord",
   "pre": [
    {
     "q": "Een engineer zegt: “Die 42 minuten stilstand op het bord kloppen niet.” Wat wil je als eerste weten?",
     "options": [
      "Wie het bord vanochtend heeft bijgewerkt, en hoe vaak hij dat doet",
      "Hoe het getal tot stand kwam, van de stop zelf tot aan het bord",
      "Wat het gemiddelde van die lijn was over de hele vorige maand",
      "Of de engineer zelf tijdens die dienst gisteren op de vloer stond"
     ],
     "answer": "Hoe het getal tot stand kwam, van de stop zelf tot aan het bord",
     "why": "Tussen de stop en het bord schrijft iemand iets op, bewaart een systeem het en telt iets de minuten op. Bij elke stap kan een fout ontstaan. Ken je die stappen, dan kun je ze nalopen. Een gemiddelde of een naam zegt niet waar het misging."
    }
   ],
   "parts": [
    {
     "id": "steps",
     "title": "Vijf stappen",
     "teach": [
      "Een cijfer op een bord begint als iets dat gebeurt. Daarna volgen nog vier stappen.\n\n1. Er gebeurt iets: de pers op lijn 3 stopt.\n2. Vastleggen: een operator typt de stop in, of een sensor meldt hem.\n3. Opslaan: een systeem bewaart de regel.\n4. Selecteren en rekenen: iemand neemt de stops van de vroege dienst en telt ze op.\n5. Bord: de uitkomst wordt zichtbaar voor het team.",
      "Drie woorden kom je hierbij tegen. De bron is de plek waar een gegeven voor het eerst is vastgelegd, bijvoorbeeld het storingssysteem. Een uitdraai (extract) is een kopie van een selectie uit die bron, vaak in Excel. Een rapport is de berekende weergave die mensen lezen, zoals een maandoverzicht of een dashboard."
     ],
     "why": [
      "Het bord laat alleen het eindpunt zien. Wie de stappen ervoor kent, weet aan wie hij wat moet vragen.",
      "Mensen noemen alle drie “de data”. Met aparte woorden weet je of iemand het origineel, een kopie of een uitkomst bedoelt."
     ],
     "simpler": [
      "Denk aan een pakketje. Het wordt ingepakt, gescand, in een magazijn gelegd, uitgezocht en bezorgd. Wat jij aan de deur krijgt, is het eind van een hele reis.",
      "Denk aan koken. De voorraadkast is de bron, wat je eruit op het aanrecht zet is de uitdraai en het bord eten op tafel is het rapport."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "loss",
     "title": "Bij elke stap verlies",
     "teach": [
      "Bij iedere overgang kan iets verdwijnen of veranderen. Een korte stop wordt niet opgemerkt. Een langere stop vult de operator pas aan het eind van de dienst in, uit het hoofd. Dan wordt hij vergeten of geschat. Het systeem bewaart alleen de laatste status, de eerdere is overschreven. Een regel valt buiten de selectie. Op het bord is 89,5% afgerond tot 90%.\n\nNiemand hoeft daarvoor iets verkeerds te willen.",
      "Dit speelt niet alleen op een perslijn. In een studie naar werkorders voor gebouwonderhoud (Conte en collega’s, 2021) werkten lege velden door in de uitkomsten. Onderzoekers van het technologiebedrijf ABB (Gitzel en collega’s, 2018) beschrijven na zes praktijkgevallen in hun eigen bedrijf dat gegevens uit onderhoudssystemen problemen hebben die berekeningen kunnen vertekenen."
     ],
     "why": [
      "Elke stap zet het gegeven om in iets anders, en bij omzetten kan er iets wegblijven.",
      "Aan een uitkomst zie je niet hoeveel er leeg was. Het getal ziet er even netjes uit."
     ],
     "simpler": [
      "Denk aan het doorfluisterspelletje. Iedereen doet zijn best, en toch komt er aan het eind van de rij iets anders uit dan aan het begin is gezegd.",
      "Denk aan een kasboekje waarin je soms vergeet een bonnetje te noteren. De optelling onderaan klopt, maar het is niet wat je echt hebt uitgegeven."
     ],
     "pictures": [
      {
       "id": "perf.data.path.steps",
       "alt": "Vijf stappen onder elkaar, van gebeurtenis tot bord. Bij elke stap staat wat daar kan wegvallen of veranderen."
      }
     ],
     "ask": [
      "r1",
      "r2",
      "c0"
     ]
    },
    {
     "id": "walk",
     "title": "Eén cijfer teruglopen",
     "teach": [
      "Wil je weten wat een cijfer waard is, loop de weg dan terug: van het bord naar de berekening, naar de opgeslagen regels, naar de invoer en naar wat er echt gebeurde. Vraag bij elke stap: wat ging erin en wat kwam eruit?\n\nDoe het met één getal van één dag. Dat is te overzien, en je hebt meteen een concreet voorbeeld om te bespreken."
     ],
     "why": [
      "Over gisteren kunnen mensen nog vertellen wat er gebeurde. Over een heel kwartaal weet niemand dat meer."
     ],
     "simpler": [
      "Denk aan een vreemd bedrag op je bankafschrift. Je zoekt niet het hele jaar na. Je pakt die ene betaling en volgt haar terug tot de winkel en het bonnetje."
     ],
     "example": {
      "kind": "worked",
      "text": "Een verzonnen onderdelenfabrikant. Op het bord staat: lijn 3, 42 minuten stilstand, vroege dienst. Je loopt terug.\n\nBord: de teamleider schreef het over uit het dagrapport.\nRekenen: het rapport telt alleen stops met de code “storing”.\nOpslaan: het systeem heeft voor die dienst drie storingsregels van 20, 12 en 10 minuten.\nVastleggen: de operator vulde ze om 13.50 uur in één keer in.\nGebeurtenis: de operator vertelt dat hij korte stops niet invoert, en dat een halfuur wachten op materiaal onder een andere code staat.\n\nDe 42 klopt als optelling van de storingsregels. Het is niet de tijd dat de lijn stilstond."
     },
     "ask": [
      "r3",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort op de vloer: “Het staat toch in het systeem?”",
   "recall": [
    {
     "q": "Een planner mailt je de storingen van mei als Excelbestand uit het storingssysteem. Je ziet een foute eindtijd. Waar moet die worden verbeterd om goed te blijven?",
     "options": [
      "In het Excelbestand, want daar heb jij de fout gevonden",
      "In het maandrapport, want dat leest de leiding over storingen",
      "In het storingssysteem, want daar is hij eerst vastgelegd",
      "Op het bord, want op dat getal stuurt het team"
     ],
     "answer": "In het storingssysteem, want daar is hij eerst vastgelegd",
     "why": "Het storingssysteem is de bron en het bestand is een kopie. Een volgende uitdraai komt weer uit de bron."
    },
    {
     "q": "Monteurs van een netbeheerder melden hun klussen meestal vrijdag af, ook het werk van maandag. Het systeem neemt de dag van afmelden over als einddatum. Een planner telt per einddatum de klaar gemelde klussen. Wat ziet hij?",
     "options": [
      "Te veel klussen op vrijdag en te weinig op de dagen ervoor",
      "Het juiste beeld, want niemand typt de datum zelf in",
      "Minder klussen in de week, want late meldingen vallen weg",
      "Een vrijdagpiek die echt is, omdat dan het meeste werk af is"
     ],
     "answer": "Te veel klussen op vrijdag en te weinig op de dagen ervoor",
     "why": "De einddatum legt het moment van afmelden vast. Werk van eerder in de week schuift zo naar vrijdag."
    },
    {
     "q": "Een teamleider laat je in het systeem een afgeronde klus zien die niet in de maandtelling van het rapport zit. In welke stap zoek je eerst?",
     "options": [
      "Bij het bord: of het getal verkeerd is overgetypt",
      "Bij het opslaan: of het systeem de regel wel goed heeft bewaard",
      "Bij het vastleggen: of monteurs hun klussen wel netjes afsluiten",
      "Bij selecteren en rekenen: welke regels het rapport meeneemt"
     ],
     "answer": "Bij selecteren en rekenen: welke regels het rapport meeneemt",
     "why": "De regel bestaat en staat opgeslagen. Dan is de kans groot dat een filter of periode hem overslaat."
    },
    {
     "q": "Op het bord staat dat een lijn in één dienst 42 minuten stillag. Je wilt weten of dat klopt en waar het getal vandaan komt. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Zoek uit met welke optelling het bord aan 42 komt",
      "Open de regels die in die optelling zitten",
      "Vraag de operator hoe en wanneer hij die regels invulde",
      "Toets wat hij vertelt aan wat er op die tijden op de lijn gebeurde"
     ],
     "why": "Weet je hoe het bord telt, dan weet je welke regels erin zitten. Met die regels voor je kun je de operator gericht vragen hoe hij ze invulde. En pas als je zijn verhaal kent, kun je het vergelijken met wat er echt gebeurde, bijvoorbeeld met de teller van de machine."
    }
   ],
   "practice": [
    {
     "q": "Bij een netbeheerder gaat een cijfer (welk deel van de storingen op tijd is verholpen) van monteur naar systeem, dan door een berekening naar het bord. Koppel elke stap aan wat daar misging.",
     "kind": "match",
     "pairs": [
      [
       "Vastleggen",
       "De monteur vult de eindtijd een dag later uit zijn hoofd in"
      ],
      [
       "Opslaan",
       "Een nieuwe status wist de vorige"
      ],
      [
       "Selecteren en rekenen",
       "Eén regio valt buiten het filter"
      ],
      [
       "Bord",
       "96,5% komt er als 97% op te staan"
      ]
     ],
     "why": "Uit het hoofd invullen gaat mis bij de monteur, nog vóór het systeem. Een gewiste status gaat mis bij het bewaren. Een vergeten regio gaat mis bij het kiezen van de regels. En afronden gebeurt pas op het bord. Zo weet je bij elke fout wie je erover moet spreken."
    },
    {
     "q": "Een dashboard zegt welk deel van de nieuwe stroomaansluitingen dit kwartaal op tijd klaar was. Het lijkt te mooi. Je hebt één uur om na te gaan of er iets mis is. Wat doe je?",
     "options": [
      "Het kwartaal nog eens uitrekenen met dezelfde uitdraai",
      "Voor één dag elke aansluiting navragen bij wie hem uitvoerde",
      "Met de manager bespreken welk cijfer hij had verwacht",
      "De formule van het dashboard met IT regel voor regel nalopen"
     ],
     "answer": "Voor één dag elke aansluiting navragen bij wie hem uitvoerde",
     "why": "Voor één dag lukt het in een uur om na te vragen of het werk echt klaar was op de datum in het systeem. Klopt dat niet, dan weet je waar je verder zoekt. Opnieuw rekenen of de formule nalopen vindt zo’n foute datum niet: de regels zelf blijven dan fout."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen onderdelenfabrikant staat op het bord dat perslijn 3 gisteren 42 minuten stilstond. De onderhoudsengineer zegt: “Onzin, we hebben daar de halve ochtend gestaan.”",
    "ask": "Wat zeg je tegen hem, en wat ga je doen?",
    "model": "Ik zou zeggen: misschien hebben we allebei gelijk. Die 42 minuten komen uit een paar stappen, en bij elke stap kan iets zijn weggevallen. Zullen we gisterochtend samen teruglopen: wat het rapport optelt, welke regels er in het systeem staan, wanneer de operator ze invoerde en wat hij nog weet? Dan zien we welk deel van de ochtend er niet in zit, en waarom.",
    "rubric": [
     "Neemt de twijfel serieus zonder het cijfer meteen af te schrijven",
     "Stelt voor de weg terug te lopen voor die ene dienst",
     "Noemt ten minste één plek waar iets kan zijn weggevallen"
    ],
    "pushback": {
     "lines": [
      "Daar heb ik geen tijd voor. Het systeem is gewoon onbetrouwbaar.",
      "Als de operator het verkeerd invult, moet hij beter opletten."
     ],
     "model": "Het kost ons een halfuur voor één dienst. Daarna weten we of het aan de invoer, de codes of de berekening ligt, in plaats van aan “het systeem”. Als de operator korte stops niet invoert, wil ik eerst horen waarom dat voor hem niet werkt. Zullen we hem om half twee samen opzoeken?",
     "rubric": [
      "Houdt de vraag klein en concreet",
      "Zoekt de oorzaak in de stappen en niet bij een schuldige",
      "Stelt een vast moment voor"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden aan een nieuwe collega uit welke weg een cijfer aflegt voordat het op het bord staat.",
   "terms": [
    {
     "term": "Bron",
     "def": "De plek waar een gegeven voor het eerst is vastgelegd, zoals het storingssysteem."
    },
    {
     "term": "Uitdraai",
     "def": "Een kopie van een selectie uit een bron (extract), vaak in Excel."
    },
    {
     "term": "Rapport",
     "def": "Een berekende weergave van gegevens die mensen lezen, zoals een maandoverzicht."
    }
   ]
  },
  {
   "id": "perf.data.extract",
   "gist": "Vraag duidelijk welke regels, periode, velden en filters je wilt, en controleer de uitdraai voordat je ermee rekent.",
   "title": "Een uitdraai vragen en nakijken",
   "pre": [
    {
     "q": "Je mailt IT: “Kun je me de werkorders van vorig jaar sturen?” Wat is het waarschijnlijkste probleem?",
     "options": [
      "IT mag zulke gegevens niet delen buiten de eigen afdeling",
      "Het bestand wordt te groot om in Excel te openen",
      "De orders van vorig jaar zijn al uit het systeem verwijderd",
      "IT moet zelf raden welke orders en kolommen je bedoelt"
     ],
     "answer": "IT moet zelf raden welke orders en kolommen je bedoelt",
     "why": "De vraag laat open welke orders, op welke datum en met welke velden. Iemand moet dat invullen."
    }
   ],
   "parts": [
    {
     "id": "ask",
     "title": "Een vraag die klopt",
     "teach": [
      "Wie in IT of planning een uitdraai maakt, kan niet in je hoofd kijken. Zet daarom vier dingen in je vraag.\n\nWelke regels: bijvoorbeeld één regel per werkorder.\nWelke periode: van wanneer tot wanneer, en op welke datum je telt.\nWelke velden: de kolommen die je nodig hebt.\nWelke filters: wat wel en niet meedoet, zoals geannuleerde orders.",
      "Zet er ook bij wat je wilt weten en wanneer je het nodig hebt. Dan kan de ander je waarschuwen als een veld niet betekent wat jij denkt. Namen van mensen laat je weg als je er niets mee doet.\n\nZo kan je mail eruitzien: “Kun je me alle storingsorders sturen die in maart zijn gemeld, ook de orders die nog openstaan? Eén regel per order, met ordernummer, machine, datum van de melding, minuten stilstand en status. Ik wil zien welke machines het langst stilstaan. Lukt dat vóór vrijdag?”"
     ],
     "why": [
      "Elk gat in je vraag vult de maker zelf in, en dat merk jij pas laat of nooit.",
      "Wie je doel kent, weet welke valkuilen er in zijn systeem zitten. Met alleen een kolommenlijst krijg je die kennis niet."
     ],
     "simpler": [
      "Denk aan boodschappen die iemand anders voor je haalt. Met “iets voor bij de koffie” krijg je van alles. Met een lijstje en een aantal krijg je wat je bedoelt.",
      "Denk aan een kluswinkel. Zeg je dat je een plank aan een gipswand wilt hangen, dan haalt de verkoper je van de verkeerde schroef af."
     ],
     "ask": [
      "r0"
     ],
     "model": {
      "id": "perf.data.extract.ask",
      "after": 1
     }
    },
    {
     "id": "total",
     "title": "Eerst het totaal",
     "teach": [
      "Kijk vóór het filteren en rekenen of het totaal lijkt op een getal dat mensen al kennen. De planning zegt: ongeveer 400 storingen per maand. Je vroeg één maand. Staan er dan 1.900 regels in je bestand, dan telt er iets anders mee, bijvoorbeeld elke statuswijziging als een eigen regel. Staan er 150, dan ontbreekt er iets, zoals een regio.\n\nEen klein verschil hoeft geen fout te zijn. Vraag wel waar het vandaan komt."
     ],
     "why": [
      "Een totaal dat ver afwijkt, verraadt een fout in de vraag of de selectie voordat je er uren in steekt."
     ],
     "simpler": [
      "Denk aan de rekening na een etentje. Voor je elke regel naloopt, kijk je of het eindbedrag ongeveer past bij wat jullie hebben besteld."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "edges",
     "title": "Randen, leeg, dubbel, onmogelijk",
     "teach": [
      "Controleer daarna vier dingen.\n\nRanden: wat is de eerste en de laatste datum, en passen die bij je periode?\nLeeg: welke velden zijn niet ingevuld, en hoe vaak?\nDubbel: staat dezelfde gebeurtenis er twee keer in?\nOnmogelijk: minuten onder nul, klaar vóór de melding, een datum in de toekomst.",
      "Vakmensen in datakwaliteit noemen dit volledigheid (is alles ingevuld?), uniciteit (staat elk feit er één keer in?) en validiteit (kan deze waarde bestaan?). Die begrippen komen terug in de module Data en digitale productie, bij de zes dimensies van datakwaliteit. Voor je uitdraai zijn de gewone vragen genoeg."
     ],
     "why": [
      "Deze fouten veranderen een telling of gemiddelde flink, en met sorteren vind je ze in een paar minuten.",
      "Met de vaktermen kun je een data-engineer vertellen wat er mis is, maar zoeken doe je met de vragen zelf."
     ],
     "simpler": [
      "Denk aan een gastenlijst. Je kijkt of niemand er dubbel op staat, of overal een naam is ingevuld en of er geen gast van vorig jaar tussen zit.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "Een verzonnen onderdelenfabrikant. Je vroeg alle storingsorders van 1 tot en met 31 maart. Acht regels uit het bestand (order, machine, datum, minuten):\n\n101, pers 1, 1 maart, 45\n102, pers 2, 4 maart, leeg\n103, zaag, 9 maart, 30\n103, zaag, 9 maart, 30\n104, pers 1, 12 maart, -20\n105, robot, 18 maart, 75\n106, pers 2, 27 maart, 15\n107, zaag, 2 april, 60\n\nZo kijk je. Randen: 107 valt buiten maart. Leeg: bij 102 ontbreken de minuten. Dubbel: 103 staat er twee keer. Onmogelijk: -20 minuten bij 104.\n\nJe vraagt onderhoud wat er bij 102, 103 en 104 is gebeurd, en de maker van het bestand waarom 107 erin zit. Zelf iets invullen doe je niet."
     },
     "ask": [
      "r2",
      "c1"
     ],
     "model": {
      "id": "perf.data.extract.edges",
      "after": 1
     }
    },
    {
     "id": "original",
     "title": "Het origineel bewaren",
     "teach": [
      "Bewaar het bestand zoals je het kreeg, met de datum en je vraag erbij, en verander er niets in. Werk in een kopie. Haal je regels weg of vul je iets aan, schrijf dan op wat en waarom.\n\nZo kun je later uitleggen hoe je aan je getal kwam, en opnieuw beginnen als je te veel hebt weggegooid."
     ],
     "why": [
      "Een opgeschoond bestand zonder spoor kan niemand controleren, ook jijzelf niet na drie weken."
     ],
     "simpler": [
      "Denk aan een oude familiefoto die je wilt bijwerken. Je werkt op een kopie. Gaat er iets mis of vraagt iemand hoe hij eruitzag, dan heb je het origineel nog."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Ik heb de data al, IT heeft alles gestuurd.”",
   "recall": [
    {
     "kind": "best",
     "q": "Je wilt weten hoeveel aansluitafspraken in mei niet zijn gehaald, en dat ook kunnen narekenen. Welke vraag aan de planner is het beste?",
     "options": [
      "Alles over de afspraken in mei, met alle kolommen",
      "Alle afspraken in mei: geplande datum, echte datum, status",
      "De gemiste afspraken in mei: geplande datum, echte datum, reden",
      "Het aantal gehaalde en gemiste afspraken in mei, per week"
     ],
     "answer": "Alle afspraken in mei: geplande datum, echte datum, status",
     "close": "Alles over de afspraken in mei, met alle kolommen",
     "why": "Je weet precies wat je wilt tellen, dus regels, periode, velden en filter kunnen vast. Alle kolommen vragen past als je nog niet weet wat je zoekt, maar laat open welke datum telt en wat meedoet. Een getal, of een lijst met de gemiste, is al gefilterd: je ziet niet wat eruit is gelaten."
    },
    {
     "q": "Een uitdraai met de klachten van een kwartaal heeft 90 regels. De klantenservice zegt dat er ongeveer 300 binnenkwamen. Wat doe je?",
     "options": [
      "Het percentage op die 90 regels uitrekenen, dat is een flinke steekproef",
      "De 90 uit de uitdraai aanhouden, want een schatting is minder hard",
      "Navragen wat de selectie meenam, zoals welke kanalen en welke statussen",
      "Beide aantallen op de slide zetten, met een voetnoot over het verschil"
     ],
     "answer": "Navragen wat de selectie meenam, zoals welke kanalen en welke statussen",
     "why": "Zo’n groot verschil wijst op iets wat buiten de selectie viel, bijvoorbeeld alle klachten per telefoon. Dan zijn die 90 geen steekproef, want één soort ontbreekt helemaal. Een percentage daarover zegt dus niets over de 300."
    },
    {
     "q": "In je uitdraai staat een werkorder die volgens het systeem een dag vóór de melding al klaar was. Wat doe je ermee?",
     "options": [
      "Apart zetten, navragen hoe dat kan en noteren wat je ermee doet",
      "Meteen wissen, want zo’n regel hoort niet in een gemiddelde",
      "Aan IT vragen dit te herstellen, en het intussen gewoon laten meetellen",
      "De twee datums omdraaien, want dit is duidelijk een typfout geweest"
     ],
     "answer": "Apart zetten, navragen hoe dat kan en noteren wat je ermee doet",
     "why": "De waarde kan niet kloppen, maar je weet nog niet wat er wel gebeurd is. Wissen of omdraaien is gokken."
    },
    {
     "q": "Je haalde storingen uit het systeem en telde ze. Een week later vraagt een engineer waarom jij er 12 minder hebt dan hij. Wat helpt je het meest?",
     "options": [
      "Je werkbestand, waaruit je de dubbele regels al netjes hebt weggehaald",
      "Een verse uitdraai van vandaag, zodat de cijfers actueel zijn",
      "De grafiek die je ervan maakte, want die hebben jullie al besproken",
      "Het onaangeraakte bestand en je notitie van wat je hebt weggehaald"
     ],
     "answer": "Het onaangeraakte bestand en je notitie van wat je hebt weggehaald",
     "why": "Daarmee laat je regel voor regel zien welke storingen je weghaalde en waarom. In je werkbestand zijn die al verdwenen. En het systeem kan in een week veranderd zijn, dus een verse uitdraai is niet meer wat jij telde."
    }
   ],
   "practice": [
    {
     "q": "Je krijgt een bestand met regels uit het systeem en wilt er een cijfer mee berekenen. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Bewaar het bestand zoals je het kreeg",
      "Controleer in een kopie het totaal en de lege en vreemde waarden",
      "Reken met die gecontroleerde kopie je cijfer uit",
      "Schrijf bij het cijfer wat je uit die kopie hebt weggelaten"
     ],
     "why": "Bewaar eerst het origineel, anders kun je niet meer terug. Controleer vóór je rekent, want een dubbele of lege regel zit anders al in je cijfer. Pas daarna weet je wat je wegliet. Staat dat erbij, dan kan een ander je cijfer narekenen."
    },
    {
     "q": "Je hebt een uitdraai van storingen in juni gesorteerd. Wat vraag je na voordat je rekent? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "De kolommen staan in een andere volgorde dan je vroeg",
      "Dertig regels hebben geen eindtijd",
      "De machinenamen in de uitdraai staan in hoofdletters",
      "Eén meldnummer staat er twee keer met dezelfde tijden in",
      "De eerste regel is van drie weken vóór juni"
     ],
     "answers": [
      "Dertig regels hebben geen eindtijd",
      "Eén meldnummer staat er twee keer met dezelfde tijden in",
      "De eerste regel is van drie weken vóór juni"
     ],
     "why": "Leeg, dubbel en buiten de periode veranderen je uitkomst. Kolomvolgorde en hoofdletters doen dat niet."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen netbeheerder stuurt een analist van IT je een bestand met “alle storingen van dit jaar”. Je teamleider wil vanmiddag de gemiddelde hersteltijd op een slide.",
    "ask": "Wat doe je, en wat zeg je tegen je teamleider?",
    "model": "Ik zou zeggen: dat cijfer krijg je vanmiddag, maar ik wil het eerst een halfuur controleren. Ik bewaar het bestand, vergelijk het aantal met het aantal dat de meldkamer kent, en zoek lege, dubbele en onmogelijke tijden. Vanmiddag krijg je het gemiddelde met één regel erbij: op hoeveel storingen het rust en hoeveel ik niet kon gebruiken.",
    "rubric": [
     "Controleert totaal, randen en vreemde waarden vóór het rekenen",
     "Houdt het origineel apart",
     "Meldt erbij wat niet meetelt en waarom"
    ],
    "pushback": {
     "lines": [
      "Het komt rechtstreeks uit het systeem. Wat valt er te controleren?",
      "Gooi de rare regels gewoon weg, dan heb je een net cijfer."
     ],
     "model": "Het systeem bewaart wat erin is gezet, ook fouten en dubbelingen. Weggooien kan, maar dan schrijf ik op hoeveel en waarom, en kijk ik of het vooral lange storingen zijn. Anders staat er straks een mooier cijfer dan wat de klant meemaakte. Een halfuur is genoeg voor die controle.",
     "rubric": [
      "Legt uit waarom een systeem geen garantie is",
      "Wil weggelaten regels tellen en verklaren",
      "Houdt de controle haalbaar in tijd"
     ]
    }
   },
   "sayIt": "Vraag in 60 seconden hardop een uitdraai aan, met regels, periode, velden en filters.",
   "terms": [
    {
     "term": "Filter",
     "def": "De voorwaarde die bepaalt welke regels wel en niet in een selectie komen."
    },
    {
     "term": "Validiteit",
     "def": "Of een waarde kan bestaan; minuten onder nul zijn niet valide."
    }
   ]
  },
  {
   "id": "perf.data.reconcile",
   "gist": "Leg twee lijsten regel voor regel naast elkaar, zoek de oorzaken van het verschil en spreek af welke bron leidt.",
   "title": "Twee systemen, twee cijfers",
   "pre": [
    {
     "q": "Het planningssysteem telt 52 afgeronde klussen, de Excellijst van de teamleider 47. Je wilt weten waar het verschil vandaan komt. Wat doe je?",
     "options": [
      "Het gemiddelde van de twee nemen en dat getal op het bord zetten",
      "Afspreken dat het planningssysteem gelijk heeft, want dat is officieel",
      "Uitzoeken welke klussen in de ene lijst staan en niet in de andere",
      "Beide getallen tonen, zodat de lezer zelf kan kiezen welke klopt"
     ],
     "answer": "Uitzoeken welke klussen in de ene lijst staan en niet in de andere",
     "why": "Het verschil is vijf, maar er kunnen meer klussen niet kloppen. Misschien mist de lijst er acht en het systeem drie. Leg je de klussen één voor één naast elkaar, dan zie je welke het zijn en waarom. Een gemiddelde of een officieel systeem vertelt je dat niet."
    }
   ],
   "parts": [
    {
     "id": "side",
     "title": "Naast elkaar leggen",
     "teach": [
      "Twee totalen vergelijken vertelt alleen dát er een verschil is. Leg daarom de regels naast elkaar. Kies een sleutel: iets wat in beide lijsten hetzelfde is, zoals het ordernummer. Zoek dan per nummer of het in de andere lijst staat.\n\nOok bij gelijke totalen is dit nodig: een gemiste regel en een dubbele regel heffen elkaar op.",
      "Controleer vóór het koppelen vier dingen: gebruiken beide lijsten dezelfde definitie, periode, hetzelfde filter en hetzelfde verversmoment (wanneer de gegevens voor het laatst zijn opgehaald)? Zet die eerst gelijk. Wat daarna nog verschilt, vind je alleen in de regels."
     ],
     "why": [
      "Een regel die je kunt aanwijzen, kun je navragen bij iemand die het werk deed. Een totaal niet.",
      "De instellingen nakijken kost minuten en verklaart soms honderden regels tegelijk."
     ],
     "simpler": [
      "Denk aan twee mensen die na een feest de glazen tellen en allebei op dertig komen. Lopen ze glas voor glas na, dan blijkt de een een vaas te hebben meegeteld en een glas te hebben gemist.",
      "Denk aan twee klokken die niet gelijk lopen. Voor je gaat ruziën over wie te laat was, kijk je of ze op dezelfde tijd staan."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "piles",
     "title": "Vier stapels",
     "teach": [
      "Elke regel valt in één van vier stapels. Die bepaalt wat je doet.\n\nIn beide en gelijk: klaar.\nIn beide, maar verschillend: bijvoorbeeld een andere einddatum.\nAlleen in A.\nAlleen in B.\n\nNeem uit de andere drie stapels een paar regels en zoek de oorzaak, zoals te laat ingevoerd, dubbel geboekt of buiten het systeem om gedaan. Tel daarna per oorzaak en begin bij de grootste."
     ],
     "why": [
      "Elke stapel wijst naar een ander soort oorzaak. Door elkaar zie je alleen een lange lijst met verschillen."
     ],
     "simpler": [
      "Denk aan de was uitzoeken. Eerst de sokken die een paar vormen, dan de paren die niet goed bij elkaar passen, dan de losse van links en rechts."
     ],
     "example": {
      "kind": "faded",
      "text": "Een verzonnen netbeheerder vergelijkt voor één maand het werkordersysteem (A) met de lijst van de meldkamer (B), op meldnummer. 180 nummers staan in beide met dezelfde eindtijd, 14 in beide met een andere eindtijd, 3 alleen in A en 22 alleen in B. Van die 22 zijn er 18 ’s nachts gemeld.",
      "ask": "Welke stapel pak je eerst, wat vermoed je en hoe controleer je dat?",
      "reveal": "Begin bij de 22 die alleen in B staan: het zijn er veel en ze hebben iets gemeen. Een vermoeden is dat er ’s nachts geen werkorder wordt gemaakt. Neem er vijf en vraag het de nachtploeg. Daarna komen de 14 met een andere eindtijd. De totalen, 197 tegen 216, hadden je niet verteld waar je moest kijken."
     },
     "ask": [
      "r1",
      "c0",
      "c2"
     ],
     "model": {
      "id": "perf.data.reconcile.piles",
      "after": 0
     }
    },
    {
     "id": "leads",
     "title": "Welke bron leidt",
     "teach": [
      "Kies per besluit de leidende bron, niet één winnaar voor alles. Voor de betaling aan een aannemer telt de afgetekende werkbon. Voor de planning van morgen telt het planbord, omdat dat vandaag is bijgewerkt. Vraag per bron: wie voert in, op welk moment, en wat staat er voor die persoon op het spel?\n\nSchrijf de keuze op, met de reden."
     ],
     "why": [
      "Een bron kan goed genoeg zijn voor het ene gebruik en te laat of te grof voor het andere."
     ],
     "simpler": [
      "Denk aan de weg naar een afspraak. Voor de afstand kijk je op de kaart, voor de file van nu op je telefoon. Geen van beide is altijd de beste."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "excel",
     "title": "Het Excel-lijstje",
     "teach": [
      "Vaak houdt iemand een eigen lijstje bij “omdat het systeem niet klopt”. Verbied dat niet meteen. Vraag wat erin staat dat het systeem mist, zoals de reden van een vertraging, spoedklussen of een afspraak met de klant.\n\nDaarna kies je. Het veld komt in het systeem, het lijstje wordt officieel met een eigenaar, of het stopt omdat niemand er iets mee besluit."
     ],
     "why": [
      "Niemand houdt voor zijn plezier een extra lijst bij. Die lijst laat zien wat in het systeem niet past."
     ],
     "simpler": [
      "Denk aan een briefje op de koelkast naast de gedeelde agenda. Voor je het weggooit, vraag je wat erop staat dat niet in de agenda kan."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "gap",
     "title": "Wanneer een verschil mag",
     "teach": [
      "Niet elk verschil hoeft weg. Is de oorzaak bekend, is het klein naast wat er op het spel staat en verandert het je besluit niet, noteer het dan bij het cijfer en ga door. Spreek af boven welke grens je opnieuw kijkt.\n\nEen geval met een veiligheidsrisico zoek je wel uit, hoe klein het verschil ook is."
     ],
     "why": [
      "Uitzoeken kost uren die niet naar het werk gaan, en sommige verschillen veranderen niets aan wat je doet."
     ],
     "simpler": [
      "Denk aan je kleingeld. Mis je een paar cent, dan ga je niet de hele avond zoeken. Mis je je huissleutel, dan wel, ook al is het maar één ding."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Welke regels staan in het ene systeem en niet in het andere?”",
   "recall": [
    {
     "q": "Twee systemen tellen allebei 40 storingen in mei. Een collega zegt dat ze dus overeenkomen. Wat zeg je?",
     "options": [
      "Dat weet je pas als dezelfde meldnummers in beide lijsten staan",
      "Akkoord, bij gelijke totalen hoef je regels niet meer te vergelijken",
      "Ja, als beide systemen op hetzelfde moment zijn ververst",
      "Ja, als de monteurs zelf ook op 40 storingen uitkomen"
     ],
     "answer": "Dat weet je pas als dezelfde meldnummers in beide lijsten staan",
     "why": "Gemiste en dubbele regels kunnen elkaar opheffen. Alleen per nummer zie je of het dezelfde storingen zijn."
    },
    {
     "kind": "best",
     "q": "Na het vergelijken staan 30 klussen wel in de lijst van de aannemer en niet in jullie systeem. Wat is de beste volgende stap?",
     "options": [
      "De 30 in het systeem zetten, dan zijn de totalen gelijk",
      "Een paar van de 30 navragen om te zien wat ze gemeen hebben",
      "De 30 stuk voor stuk tot op de bodem uitzoeken voor je iets meldt",
      "Ze buiten de telling houden, want jullie systeem is de officiële bron"
     ],
     "answer": "Een paar van de 30 navragen om te zien wat ze gemeen hebben",
     "close": "De 30 stuk voor stuk tot op de bodem uitzoeken voor je iets meldt",
     "why": "Een kleine greep uit de stapel wijst vaak al de oorzaak aan, en die kun je dan voor alle 30 oplossen. Alles uitzoeken past als het er maar een paar zijn, of als de greep geen gedeelde oorzaak laat zien."
    },
    {
     "q": "Na een storing wil de directie weten hoe laat klanten weer stroom hadden. De meter in het net zegt 14:10. De werkorder is om 15:05 op “klaar” gezet. Welke tijd geef je door?",
     "options": [
      "15:05, want de werkorder is de officiële administratie",
      "15:05, want pas toen was de storing helemaal klaar",
      "Allebei, met erbij dat de twee systemen elkaar tegenspreken",
      "14:10, want die tijd is in het net zelf gemeten"
     ],
     "answer": "14:10, want die tijd is in het net zelf gemeten",
     "why": "De directie vraagt wanneer klanten weer stroom hadden, en dat zie je in het net. De monteur ruimde daarna misschien nog op en vulde toen pas de werkorder in. Die zegt dus wanneer de klus is afgemeld; voor de rekening van de aannemer is dat juist de goede bron. De systemen spreken elkaar niet tegen: ze meten iets anders."
    },
    {
     "q": "Een planner houdt naast het systeem een eigen lijst met spoedklussen bij. Zijn manager wil die verbieden. Wat raad je aan?",
     "options": [
      "Eerst bij IT navragen of het systeem klopt, en de lijst dan verbieden",
      "De lijst voortaan als bron nemen, want hij kent het werk",
      "Eerst nagaan wat erin staat dat hij in het systeem niet kwijt kan",
      "De lijst laten bestaan en er niet naar vragen, zolang het werk loopt"
     ],
     "answer": "Eerst nagaan wat erin staat dat hij in het systeem niet kwijt kan",
     "why": "Pas als je weet wat de lijst opvangt, kun je kiezen: veld toevoegen, lijst officieel maken of stoppen."
    },
    {
     "q": "De telling in het magazijn en die in het systeem verschillen elke maand een paar goedkope boutjes. De oorzaak is bekend. Wat is verstandig?",
     "options": [
      "Maandelijks de boutjes uitzoeken tot de telling en het systeem gelijk zijn",
      "Noteren met de oorzaak en een grens afspreken waarboven je opnieuw kijkt",
      "De voorraad in het systeem zonder melding gelijktrekken met de telling",
      "Stoppen met tellen, omdat er toch maand na maand hetzelfde uitkomt"
     ],
     "answer": "Noteren met de oorzaak en een grens afspreken waarboven je opnieuw kijkt",
     "why": "Het verschil is bekend en klein en verandert geen besluit. De grens zorgt dat je merkt wanneer dat niet meer zo is."
    }
   ],
   "practice": [
    {
     "q": "Je vergelijkt twee lijsten met orders. Lijst A komt uit het werkordersysteem, lijst B houdt de teamleider zelf bij. Je verdeelt de orders in stapels om te zien waar het verschil zit. In welke stapel hoort elke order?",
     "kind": "match",
     "pairs": [
      [
       "Order 12: in A klaar op 3 mei, in B op 4 mei",
       "In beide, verschillend"
      ],
      [
       "Order 15: in A en in B klaar op 6 mei",
       "In beide en gelijk"
      ],
      [
       "Order 17: staat in A, maar niet in B",
       "Alleen in A"
      ],
      [
       "Order 18: staat in B, maar niet in A",
       "Alleen in B"
      ]
     ],
     "why": "Kijk eerst of het nummer in beide lijsten staat, en vergelijk dan pas de datum. Elke stapel heeft een eigen soort oorzaak. Alleen in B: iemand vergat de order te boeken. In beide maar verschillend: een van de twee datums klopt niet."
    },
    {
     "q": "Twee systemen geven een ander cijfer over hetzelfde. Je moet kiezen op welke van de twee het team een besluit neemt. Welke vragen helpen daarbij? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Wie voert het in, en op welk moment?",
      "Welk systeem geldt als het officiële?",
      "Past de bron bij wat het besluit vraagt?",
      "Wat staat er voor de invoerder op het spel?",
      "Welke bron geeft het gunstigste cijfer?"
     ],
     "answers": [
      "Wie voert het in, en op welk moment?",
      "Past de bron bij wat het besluit vraagt?",
      "Wat staat er voor de invoerder op het spel?"
     ],
     "why": "Wie pas na een week invult, of zelf op het cijfer wordt beoordeeld, zit er sneller naast. En een bron die iets anders meet dan je moet besluiten, helpt niet. Dat een systeem officieel is of een mooi cijfer geeft, zegt niet dat het cijfer klopt."
    },
    {
     "q": "Het planningssysteem en de lijst van de teamleider tellen niet evenveel klussen. Je wilt weten waar het verschil vandaan komt. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Kijk of beide lijsten dezelfde periode en hetzelfde filter hebben",
      "Zoek in beide lijsten de regels met hetzelfde klusnummer bij elkaar",
      "Verdeel de regels daarna in vier stapels: gelijk, verschillend, alleen in de ene lijst, alleen in de andere",
      "Zoek per stapel de oorzaken en tel ze"
     ],
     "why": "Gaan de lijsten over een andere periode, dan verschillen ze vanzelf en is verder zoeken zinloos. Pas als regels per klusnummer naast elkaar liggen, zie je in welke stapel ze horen. En per stapel zoek je naar één soort oorzaak, in plaats van naar alles tegelijk."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen onderdelenfabrikant zegt het ERP (het bedrijfssysteem) dat 91% van de orders op tijd was. De lijst van de expeditiechef zegt 78%. Beide staan op de agenda van het overleg.",
    "ask": "Wat stel je voor aan de productieleider?",
    "model": "Ik zou zeggen: laten we in dit overleg nog niet kiezen. Ik controleer eerst of beide lijsten dezelfde periode, hetzelfde filter en dezelfde afgesproken datum gebruiken. Daarna leg ik de orders van vorige maand op ordernummer naast elkaar en zoek ik per stapel een paar oorzaken. Volgende week kunnen we per gebruik zeggen welke bron leidt, en wat het lijstje vangt dat het ERP mist.",
    "rubric": [
     "Vergelijkt per order in plaats van tussen twee percentages te kiezen",
     "Controleert eerst periode, filter en definitie",
     "Belooft een keuze per besluit, met de reden"
    ],
    "pushback": {
     "lines": [
      "Het ERP is de officiële bron. Die 78% is iemands privélijstje.",
      "We kunnen toch gewoon 85% aanhouden tot IT het oplost?"
     ],
     "model": "Het ERP blijft misschien leidend, maar dan wil ik weten waarom die lijst 13 punten lager uitkomt. Misschien meet de chef tegen de datum die de klant vroeg. Een middenweg van 85% klopt voor niemand en verbergt het verschil. Geef me een week en de orders van één maand.",
     "rubric": [
      "Neemt de lijst serieus als aanwijzing",
      "Wijst een middeling af met een reden",
      "Vraagt om een beperkte, concrete periode"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je twee cijfers die elkaar tegenspreken uit elkaar haalt.",
   "terms": [
    {
     "term": "Sleutel",
     "def": "Een gegeven dat in beide lijsten hetzelfde is en waarmee je regels koppelt, zoals een ordernummer."
    },
    {
     "term": "Leidende bron",
     "def": "De bron waarvan je afspreekt dat zij telt voor een bepaald besluit."
    }
   ]
  },
  {
   "id": "perf.data.corrections",
   "gist": "Corrigeren is goed, stil veranderen niet: spreek af tot wanneer, door wie en met welk zichtbaar spoor.",
   "title": "Wie mag een cijfer aanpassen?",
   "pre": [
    {
     "q": "Een week na het overleg ontdekt een teamleider dat drie storingen dubbel zijn geteld. Wat hoort er te gebeuren?",
     "options": [
      "Het oude cijfer laten staan, want het is al besproken en ook gebruikt",
      "De telling verbeteren en zichtbaar maken wat er veranderde en waarom",
      "De dubbele regels stil verwijderen, zodat het systeem weer klopt",
      "Het verschil verrekenen met het cijfer van de week die nu loopt"
     ],
     "answer": "De telling verbeteren en zichtbaar maken wat er veranderde en waarom",
     "why": "Verbeter je het stil, dan ziet iemand een ander getal dan in zijn verslag en vertrouwt hij het cijfer niet meer. Staat erbij wat er veranderde en waarom, dan kan iedereen het volgen. Verreken je het met deze week, dan kloppen er twee weken niet."
    }
   ],
   "parts": [
    {
     "id": "normal",
     "title": "Corrigeren is normaal",
     "teach": [
      "Fouten ontdek je vaak later: een dubbele regel, een klus in de verkeerde week, een eindtijd die uit het hoofd is ingevuld. Corrigeren is dan goed werk.\n\nHet gevaar zit in stil veranderen. Ziet iemand dat het cijfer van vorige week ineens anders is, zonder uitleg, dan gaat hij ook aan de andere cijfers twijfelen."
     ],
     "why": [
      "Vertrouwen ontstaat doordat je kunt nagaan wat er is gebeurd. Dat een cijfer nooit verandert, betekent nog niet dat het klopt."
     ],
     "simpler": [
      "Denk aan een afschrift van de bank. Een teruggedraaide betaling is niet erg, je ziet haar staan. Een saldo dat zomaar anders is, maakt je wel ongerust."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "rules",
     "title": "Tot wanneer en door wie",
     "teach": [
      "Spreek drie dingen af: tot wanneer een week nog gewoon verbeterd kan worden, bijvoorbeeld tot dinsdag daarna, wie dat doet en aan wie je het meldt. Na dat sluitmoment kan het nog, maar met een reden en een melding.\n\nLaat het niet alleen over aan degene die op het cijfer wordt beoordeeld. Een tweede persoon controleert de wijziging voordat die erin gaat.",
      "In grotere organisaties heeft elk soort gegeven een data-eigenaar: de manager die beslist wat het betekent en wie erop let dat het klopt. De module Data en digitale productie gaat daarop in bij data-eigenaarschap. Jouw afspraken over corrigeren leg je bij die persoon neer, als die er is."
     ],
     "why": [
      "Een sluitmoment zorgt dat mensen over hetzelfde getal praten. Een tweede paar ogen beschermt de beoordeelde ook tegen verdenking.",
      "Een afspraak zonder iemand die erover gaat, verwatert zodra het een keer lastig wordt."
     ],
     "simpler": [
      "Denk aan de uitslag van een wedstrijd. De speler mag zeggen dat de telling niet klopt, maar iemand anders past het scorebord aan.",
      "Denk aan een gedeelde keuken met één persoon die beslist wat waar staat. Wil je de indeling veranderen, dan spreek je dat met die persoon af."
     ],
     "example": {
      "kind": "faded",
      "text": "Een verzonnen onderdelenfabrikant. De teamleider onderhoud wordt beoordeeld op het aandeel klussen dat op tijd klaar is. Hij kan zelf einddatums wijzigen, ook van maanden terug, en de oude datum verdwijnt dan. De controller vertrouwt het cijfer niet meer.",
      "ask": "Welke afspraken stel je voor, en hoe leg je ze voor aan de teamleider?",
      "reveal": "Stel een sluitmoment per week voor, daarna alleen wijzigen met een reden. De oude datum blijft zichtbaar, met wie en wanneer. De planner controleert de verzoeken van de teamleider en voert ze door. Zeg erbij dat het hem beschermt: als iemand twijfelt, kan hij laten zien wat er is gebeurd. De controller krijgt elke week de lijst met wijzigingen."
     },
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "trace",
     "title": "Een zichtbaar spoor",
     "teach": [
      "Laat bij elke correctie een spoor achter. Leg daarvoor vijf dingen vast, elk in een eigen veld: oude waarde, nieuwe waarde, wie, wanneer en waarom. De oude waarde haal je niet weg. Bij het cijfer staat een korte noot: “week 12 van 31 naar 28 storingen: dubbele meldingen”. In dit voorbeeld deed de planner van dienst de correctie op 26 maart.\n\nDeze afspraken over corrigeren zijn goede praktijk. Ze zijn niet met proeven bewezen."
     ],
     "why": [
      "Met oud en nieuw naast elkaar kan iedereen zelf zien hoe groot de wijziging was en welke kant ze op ging."
     ],
     "simpler": [
      "Denk aan een doorgestreept bedrag op een bon met een paraaf ernaast. Je leest nog wat er stond, wat er nu staat en wie het heeft veranderd."
     ],
     "pictures": [
      {
       "id": "perf.data.corrections.trace",
       "alt": "Tabel met één correctie: oude waarde, nieuwe waarde, wie, wanneer en waarom, elk op een eigen regel."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "justfix",
     "title": "“Pas het even aan”",
     "teach": [
      "Een uur voor het overleg zegt een manager: “Zet die klus even op vorige week, dan staan we op groen.” Zeg niet alleen nee. Vraag wat er echt gebeurd is en kijk het na. Klopt de datum niet, dan corrigeer je volgens de afspraak. Klopt hij wel, dan blijft het cijfer rood en help je met een korte toelichting die de manager in het overleg kan gebruiken."
     ],
     "why": [
      "De manager wil vaak vooral niet overvallen worden. Een goede toelichting geeft dat, zonder dat het getal onwaar wordt."
     ],
     "simpler": [
      "Denk aan een vriend die vraagt of je wilt zeggen dat hij op tijd was. Je kijkt samen hoe laat het echt was en helpt hem het uit te leggen."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Kun je dat cijfer nog even aanpassen voor het overleg?”",
   "recall": [
    {
     "q": "Het cijfer van vorige week staat vandaag drie punten hoger dan in het overleg van toen, zonder toelichting. Wat is het grootste risico?",
     "options": [
      "Het team krijgt een somberder beeld van vorige week",
      "Het besluit van vorige week moet opnieuw worden genomen en vastgelegd",
      "Mensen gaan ook twijfelen aan de cijfers die niet zijn veranderd",
      "De trendlijn over het kwartaal is door die drie punten niet te lezen"
     ],
     "answer": "Mensen gaan ook twijfelen aan de cijfers die niet zijn veranderd",
     "why": "Wie niet kan zien waarom een getal verschoof, weet ook niet welke andere getallen kunnen verschuiven."
    },
    {
     "q": "Een regiomanager wordt afgerekend op de hersteltijd en wil als enige de tijden kunnen corrigeren. Wat is het beste voorstel?",
     "options": [
      "Hij doet voorstellen, en een ander controleert ze en voert ze door",
      "Akkoord, hij kent de storingen en wordt op het cijfer aangesproken",
      "Niemand verandert de tijden achteraf, dan kan er geen discussie ontstaan",
      "IT voert de wijziging in die hij aanlevert, dan komt hij niet in het systeem"
     ],
     "answer": "Hij doet voorstellen, en een ander controleert ze en voert ze door",
     "why": "Zijn kennis blijft nodig, maar niet als enige. Alles bevriezen laat bekende fouten staan. Wie alleen invoert wat hij aanlevert, controleert niets."
    },
    {
     "q": "Een planner verandert in het systeem het tijdstip waarop een stroomstoring voorbij was. Later moet iedereen kunnen nagaan wat er is gebeurd. Wat leg je daarvoor vast? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "De eindtijd van vóór de wijziging",
      "De kleur die het cijfer daarna krijgt",
      "Wie het wijzigde en op welke dag",
      "De reden van de wijziging",
      "Het oordeel over de monteur van de storing",
      "De eindtijd van na de wijziging"
     ],
     "answers": [
      "De eindtijd van vóór de wijziging",
      "Wie het wijzigde en op welke dag",
      "De reden van de wijziging",
      "De eindtijd van na de wijziging"
     ],
     "why": "In het spoor staan oud en nieuw, wie, wanneer en waarom. De kleur van het cijfer en een beoordeling horen er niet bij."
    },
    {
     "q": "Voor de kwartaalrapportage wil een manager drie klachten als “vraag” laten boeken: “Het waren geen echte klachten.” Wat zeg je?",
     "options": [
      "Laten we ze samen nalopen, en dan beslis jij welke klachten meetellen",
      "Goed, jij kent die klachten beter dan ik, dus ik boek ze vandaag nog om",
      "Ik boek ze niet om en laat de directie weten dat je dat aan mij vroeg",
      "Laten we ze toetsen aan onze definitie van een klacht en dat vastleggen"
     ],
     "answer": "Laten we ze toetsen aan onze definitie van een klacht en dat vastleggen",
     "why": "Misschien heeft de manager gelijk. Dat toets je aan de afspraak, en de uitkomst is daarna te volgen. Laat je de manager beslissen, dan bepaalt iemand met belang het cijfer."
    }
   ],
   "practice": [
    {
     "q": "Je manager vraagt over een klus die als deze week klaar in het systeem staat: “Zet die even op vorige week.” Zet in de goede volgorde wat je doet.",
     "kind": "order",
     "items": [
      "Vraag wanneer de klus volgens de betrokkenen echt klaar was",
      "Kijk bij de bron of dat antwoord klopt",
      "Verander de datum alleen als die daaruit fout blijkt",
      "Schrijf voor het overleg op wat je deed en waarom"
     ],
     "why": "Je manager kan gelijk hebben, dus vraag eerst wat er gebeurde. De bron laat zien of dat antwoord klopt, en pas dan weet je of de datum fout is. Opschrijven kan als je weet wat je deed. Schuif je meteen, dan verandert een cijfer omdat iemand erom vraagt."
    },
    {
     "q": "Elke dinsdag worden de cijfers van de vorige week definitief gemaakt. Op donderdag blijkt een storing in de verkeerde week te staan. Wat doe je?",
     "options": [
      "Laten staan, want na dinsdag ligt het getal nu eenmaal vast",
      "Meteen verplaatsen, want voor één storing hoef je niemand te berichten",
      "Alsnog verbeteren, met de reden en een bericht aan wie het cijfer leest",
      "Alsnog verbeteren, en de reden in je eigen aantekeningen zetten"
     ],
     "answer": "Alsnog verbeteren, met de reden en een bericht aan wie het cijfer leest",
     "why": "Ook een definitief cijfer verbeter je als er een fout in zit. Maar anderen hebben het oude getal misschien al in een verslag gezet. Horen zij niets, dan lopen er twee getallen rond. Een notitie voor jezelf lost dat niet op."
    }
   ],
   "situation": {
    "scene": "Bij een verzonnen netbeheerder belt de afdelingsmanager je een uur voor het overleg: “Die storing van zondagnacht valt eigenlijk in vorige week. Verplaats hem even, dan zitten we onder de norm.”",
    "ask": "Wat zeg je, en wat doe je in dat uur?",
    "model": "Ik zou zeggen dat ik het meteen nakijk. Ik zoek bij de meldkamer op wanneer de melding binnenkwam en welke afspraak geldt voor de weekgrens. Hoort hij in vorige week, dan verplaats ik hem met reden en noot. Hoort hij in deze week, dan blijft hij staan en krijg je van mij twee zinnen over wat er gebeurde en wat de ploeg eraan doet.",
    "rubric": [
     "Zegt geen ja of nee voordat de feiten zijn nagekeken",
     "Houdt zich aan de afgesproken grens en laat een spoor achter",
     "Biedt de manager een toelichting voor het overleg"
    ],
    "pushback": {
     "lines": [
      "Het is één storing. Niemand die dat merkt.",
      "Ik ben je manager. Ik neem de verantwoordelijkheid."
     ],
     "model": "Dat snap ik, en wat we erover zeggen is aan jou. Maar het tijdstip van de melding ligt vast, daar kunnen we allebei niets aan veranderen. Als het later uitkomt, gaan mensen ook aan onze andere cijfers twijfelen. Ik zet het echte cijfer neer, met twee zinnen waarmee je in het overleg kunt uitleggen wat er gebeurde.",
     "rubric": [
      "Blijft rustig en zonder verwijt",
      "Legt het risico voor het vertrouwen uit",
      "Onderscheidt het besluit van de manager van de feiten"
     ]
    }
   },
   "sayIt": "Zeg in 60 seconden tegen een manager waarom je een cijfer niet zomaar aanpast, en wat je wel voor hem doet.",
   "terms": [
    {
     "term": "Sluitmoment",
     "def": "Het afgesproken moment waarna een periode alleen nog met reden en melding wordt gewijzigd."
    },
    {
     "term": "Spoor",
     "def": "De vastlegging van een wijziging: oude waarde, nieuwe waarde, wie, wanneer en waarom."
    }
   ]
  },
  {
   "id": "perf.data.average",
   "gist": "Een gemiddelde vervangt veel gevallen door één getal; bekijk daarom ook de gevallen zelf.",
   "title": "Eén cijfer voor veel gevallen",
   "pre": [
    {
     "q": "Een teamleider zegt: “Een reparatie duurt bij ons gemiddeld 20 dagen.” Wat weet je dan over één reparatie?",
     "options": [
      "Dat die ongeveer 20 dagen duurde, met een paar dagen verschil",
      "Weinig: die kan veel korter of veel langer hebben geduurd",
      "Dat die in de helft van de gevallen binnen 20 dagen klaar was",
      "Dat die het vaakst 20 dagen in beslag heeft genomen"
     ],
     "answer": "Weinig: die kan veel korter of veel langer hebben geduurd",
     "why": "Misschien duurde de ene reparatie 2 dagen en de andere 38: ook dan is het gemiddelde 20. Het getal vertelt je dus niet hoelang één reparatie duurt, en ook niet hoe vaak 20 dagen voorkomt."
    }
   ],
   "parts": [
    {
     "id": "onenumber",
     "title": "Van stippen naar één cijfer",
     "teach": [
      "Stel: acht reparaties duurden elk een aantal dagen. Je kunt ze als stippen op een lijn zetten, met de dagen eronder. Elke stip is één geval: één reparatie. Verder naar rechts is langer. Passen stippen niet naast elkaar, dan staan ze boven elkaar; de hoogte zelf betekent niets.",
      "Het gemiddelde is alle dagen bij elkaar opgeteld en gedeeld door het aantal gevallen. Zo vervangt één getal alle stippen. Handig voor een bord, maar je ziet niet meer waar de stippen lagen."
     ],
     "why": [
      "Als je eerst de losse gevallen voor je ziet, weet je wat er straks verdwijnt.",
      "Eén getal past op een bord en in een zin. Wat je ervoor inlevert, is de spreiding van de gevallen."
     ],
     "simpler": [
      "Denk aan de cijfers van een klas. Eén klassengemiddelde past op een briefje, maar je weet niet meer wie een onvoldoende had en wie een negen.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "shapes",
     "title": "Drie vormen, één gemiddelde",
     "teach": [
      "Kijk naar drie ploegen met elk acht reparaties. Bij alle drie is het gemiddelde 20 dagen: de streepjeslijn. Elke stip is één geval.\n\n• Dicht bijeen: 18 tot 22 dagen.\n• Lange staart: de meeste tussen 10 en 16, met uitschieters (ver van de rest) van 24 en 60.\n• Twee groepen: vier rond 10 en vier rond 30. Niet één duurde ongeveer 20."
     ],
     "why": [
      "Drie heel verschillende ploegen krijgen op het bord hetzelfde getal. Wie alleen dat getal ziet, behandelt ze gelijk."
     ],
     "simpler": [
      "Denk aan drie wandelgroepen die gemiddeld even ver komen. Bij de eerste loopt iedereen samen, bij de tweede haakt één ver achter aan, de derde splitst in snelle en trage lopers."
     ],
     "pictures": [
      {
       "id": "perf.data.average.shapes",
       "alt": "Drie stippenrijen met hetzelfde gemiddelde van 20 dagen: dicht bijeen, met een lange staart tot 60, en in twee groepen rond 10 en 30."
      }
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "median",
     "title": "Gemiddelde en mediaan",
     "teach": [
      "De mediaan is de middelste waarde als je alle gevallen op volgorde zet; bij een even aantal ligt hij midden tussen de twee middelste.\n\nUitschieters trekken het gemiddelde mee, de mediaan veel minder.",
      "Liggen gemiddelde en mediaan ver uit elkaar, kijk dan naar de gevallen. Liggen ze dicht bij elkaar, kijk dan ook: bij twee groepen zijn beide 20, en niemand zat daar."
     ],
     "why": [
      "Eén traag geval van 60 dagen verschuift het gemiddelde, terwijl de middelste reparatie dezelfde blijft.",
      "Twee getallen die gelijk zijn, bewijzen niet dat de gevallen dicht bij elkaar liggen."
     ],
     "simpler": [
      "Zet acht mensen op een rij van klein naar groot. De mediaan is de lengte midden in de rij. Vervang de langste door een reus: het midden blijft gelijk, het gemiddelde schiet omhoog.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. De ploeg met de lange staart: 10, 11, 12, 13, 14, 16, 24 en 60 dagen.\n\nHet gemiddelde is 20 dagen. De mediaan is 13,5: midden tussen de vierde en de vijfde waarde.\n\nZeg je “onze reparaties duren 20 dagen”, dan klinkt dat als normaal. Maar zes van de acht waren binnen 16 dagen klaar. De 60 verdient een eigen vraag: wat gebeurde daar?"
     },
     "ask": [
      "r2",
      "r3",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Gemiddeld doen we er 20 dagen over.”",
   "recall": [
    {
     "q": "Op een bord staat alleen “gemiddelde doorlooptijd 12 dagen”, gemeten van bestelling tot levering. Welk van deze dingen kun je niet uit dat ene getal halen?",
     "options": [
      "Dat de doorlooptijd in dagen is geteld en niet in uren",
      "Hoe lang de orders samen gemiddeld hebben geduurd",
      "Dat het getal over meer dan één order tegelijk gaat",
      "Of er orders bij zijn die veel langer hebben geduurd"
     ],
     "answer": "Of er orders bij zijn die veel langer hebben geduurd",
     "why": "Het gemiddelde vat de gevallen samen. Uitschieters kunnen erin verstopt zitten; je ziet ze alleen bij de losse gevallen. Een gemiddelde kan zelfs niemand beschrijven: van 4.063 man vliegend personeel van de Amerikaanse luchtmacht (1952) zat niet één bij alle tien lichaamsmaten rond het gemiddelde."
    },
    {
     "q": "Een ploeg deed acht reparaties. Ze duurden 9, 10, 10, 11, 29, 30, 30 en 31 dagen; gemiddeld is dat 20. Een nieuwe klant vraagt hoelang zijn reparatie gaat duren. Wat zeg je?",
     "options": [
      "Ongeveer 10 of ongeveer 30 dagen; ik zoek uit welke van de twee",
      "Ongeveer 20 dagen, want dat is het gemiddelde van de reparaties",
      "Iets meer dan 20 dagen, dan zit ik aan de veilige kant",
      "Ongeveer 10 dagen, want dat lukt bij de helft van de reparaties"
     ],
     "answer": "Ongeveer 10 of ongeveer 30 dagen; ik zoek uit welke van de twee",
     "why": "Geen van de acht duurde ongeveer 20 dagen: het gemiddelde valt in het gat tussen twee groepen. Er zijn blijkbaar twee soorten reparaties. Zoek uit bij welke soort die van de klant hoort. Met 10 dagen zit je er bij de helft bijna drie weken naast, en iets meer dan 20 klopt bij niemand."
    },
    {
     "kind": "all",
     "q": "Je vergelijkt hoelang reparaties duren bij twee ploegen. Ploeg A: gemiddelde 20 dagen, mediaan 13. Ploeg B: gemiddelde en mediaan allebei 20. Wat kun je hieruit halen? Kies alle juiste antwoorden.",
     "options": [
      "Bij ploeg A trekken een paar lange reparaties het gemiddelde waarschijnlijk omhoog",
      "Bij ploeg B duurden de meeste reparaties ongeveer 20 dagen",
      "Bij ploeg B kunnen er toch twee groepen zijn: korte en lange",
      "Bij ploeg A komt een reparatie van 13 dagen het vaakst voor",
      "Bij ploeg B ligt 20 midden tussen de kortste en de langste reparatie"
     ],
     "answers": [
      "Bij ploeg A trekken een paar lange reparaties het gemiddelde waarschijnlijk omhoog",
      "Bij ploeg B kunnen er toch twee groepen zijn: korte en lange"
     ],
     "why": "De mediaan is de middelste als je alles op volgorde zet. Een paar heel lange klussen trekken het gemiddelde omhoog, maar de mediaan nauwelijks. Zijn ze gelijk, dan weet je nog weinig: vier klussen van 10 dagen en vier van 30 geven voor allebei 20. Kijk dus naar de gevallen zelf."
    },
    {
     "q": "Zes van je zeven offertes waren snel klaar, één duurde heel lang. Je rekent het gemiddelde uit, en de mediaan: de middelste als je ze op volgorde zet. Wat doet die ene lange offerte met die twee?",
     "options": [
      "Ze schuiven even ver op, want de offerte telt in beide mee",
      "De mediaan schuift flink op, het gemiddelde veel minder",
      "Het gemiddelde schuift flink op, de mediaan veel minder",
      "Geen van beide verandert, want één offerte is te weinig"
     ],
     "answer": "Het gemiddelde schuift flink op, de mediaan veel minder",
     "why": "Voor het gemiddelde tel je alle dagen op, dus één heel lange offerte maakt de som veel groter. Voor de mediaan telt alleen de volgorde. Of de langste nu 30 of 300 dagen duurt, de middelste blijft dezelfde."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je zet voor een soort werk op een rij hoe lang elke klus duurde. Koppel elke beschrijving van die tijden aan de naam van de vorm.",
     "pairs": [
      [
       "Vrijwel alle gevallen liggen vlak bij elkaar",
       "Dicht bijeen"
      ],
      [
       "De meeste zijn kort, een paar zijn heel lang",
       "Lange staart"
      ],
      [
       "Er zijn twee soorten werk, elk met een eigen duur",
       "Twee groepen"
      ]
     ],
     "why": "De vorm zegt of één getal genoeg vertelt. Liggen de tijden dicht bijeen, dan past het gemiddelde bij bijna elke klus. Bij een lange staart trekken een paar heel lange klussen het omhoog. Bij twee groepen valt het ertussen, waar bijna geen klus zit."
    },
    {
     "q": "Een manager zegt: “Zet in het verslag voor de directie dat een reparatie gemiddeld 20 dagen duurt.” Meer dan dat ene getal heb je niet gezien. Wat is het beste eerste antwoord?",
     "options": [
      "“Zeker, ik zet er 20 dagen in, want dat is het gemiddelde.”",
      "“Mag ik eerst zien hoe lang de losse reparaties duurden?”",
      "“Ik neem liever de middelste waarde, die is eerlijker.”",
      "“Liever niet, een gemiddelde geeft een vals beeld.”"
     ],
     "answer": "“Mag ik eerst zien hoe lang de losse reparaties duurden?”",
     "why": "Achter gemiddeld 20 dagen kunnen reparaties van rond de 20 dagen zitten, maar ook van 10 en 30. Pas als je ze los ziet, weet je of het getal een eerlijk beeld geeft. Het gemiddelde is niet altijd misleidend, en de middelste waarde niet altijd eerlijk."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een netbeheerder zegt de teamleider: “We zeggen tegen klanten dat een reparatie gemiddeld 20 dagen duurt. Dat klopt precies.”",
    "ask": "Wat zeg je?",
    "model": "Het gemiddelde kan kloppen en een klant toch weinig zeggen. Kun je me de laatste acht reparaties laten zien? Als de meeste in twee weken klaar zijn en eentje zestig dagen duurde, klopt “20 dagen” voor bijna niemand. Dan vertellen we liever iets anders.",
    "rubric": [
     "Geeft toe dat het gemiddelde kan kloppen",
     "Vraagt naar de losse gevallen",
     "Legt uit wat een klant mist aan één getal"
    ],
    "pushback": {
     "lines": [
      "Klanten willen één getal, geen verhaal met stippen.",
      "Gemiddeld is gemiddeld, meer kan ik er niet van maken."
     ],
     "model": "Dat snap ik, een klant wil één getal. Juist daarom wil ik weten of dat getal voor de meeste klanten waar is. Als ik de acht gevallen zie, kan ik zeggen welk getal je eerlijk kunt noemen.",
     "rubric": [
      "Erkent de wens naar één getal",
      "Koppelt de stap aan wat de klant ervaart",
      "Vraagt concreet de losse gevallen"
     ]
    }
   },
   "sayIt": "Vertel in 60 seconden waarom drie ploegen met hetzelfde gemiddelde toch heel verschillend kunnen zijn.",
   "terms": [
    {
     "term": "Gemiddelde",
     "def": "Alle waarden opgeteld en gedeeld door het aantal gevallen."
    },
    {
     "term": "Mediaan",
     "def": "De middelste waarde als je alle gevallen op volgorde zet."
    },
    {
     "term": "Uitschieter",
     "def": "Een geval dat ver van de rest ligt."
    },
    {
     "term": "Lange staart",
     "def": "Een paar gevallen die veel langer duren dan de meeste."
    }
   ]
  },
  {
   "id": "perf.data.summary",
   "gist": "Kies de samenvatting bij de vraag, en kijk of openstaande gevallen zijn meegeteld voordat je rapporteert.",
   "title": "Welke samenvatting past bij de vraag?",
   "pre": [
    {
     "q": "Een verkoopmanager vraagt: “Halen we onze beloofde levertijd?” Welk getal zet je neer?",
     "options": [
      "Het aantal orders dat deze maand bij de klant is geleverd",
      "De gemiddelde levertijd van de orders van deze maand",
      "De langste levertijd die deze maand is voorgekomen",
      "Het deel van de orders dat binnen de belofte is geleverd"
     ],
     "answer": "Het deel van de orders dat binnen de belofte is geleverd",
     "why": "De vraag gaat over een belofte per order. Dan tel je hoeveel orders haar halen."
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Drie vragen, drie cijfers",
     "teach": [
      "Kies de samenvatting bij de vraag:\n• Wat is normaal? De mediaan, de middelste waarde op volgorde.\n• Houden we onze belofte? Het aandeel op tijd.\n• Hoe erg kan het worden? Een percentiel of de traagste gevallen.",
      "Een percentiel is een grens waar een vast deel van de gevallen binnen blijft. Is het 90e percentiel 22 dagen, dan waren negen van de tien orders binnen 22 dagen klaar."
     ],
     "why": [
      "Elke vraag kijkt naar een ander stuk van de stippen: het midden, de grens van de belofte of het uiteinde.",
      "Met een percentiel zie je het uiterste zonder dat één vreemd geval alles bepaalt."
     ],
     "simpler": [
      "Denk aan je reis naar werk. Hoe lang duurt het meestal, hoe vaak kom je op tijd, en hoe erg is de ergste ochtend? Drie vragen, drie antwoorden.",
      null
     ],
     "ask": [
      "r0",
      "c0"
     ],
     "model": {
      "id": "perf.data.summary.three",
      "after": 1
     }
    },
    {
     "id": "open",
     "title": "Wat nog openstaat",
     "teach": [
      "Kijk voor je rapporteert of er geen openstaand geval ontbreekt. Een order die al 38 dagen openstaat, is te laat, ook al is hij niet geleverd.",
      "In het plaatje zie je 16 geleverde orders (dichte stippen) en 4 die nog openstaan (open rondjes). Een open rondje toont hoeveel dagen de order nu al openstaat; het schuift dus nog naar rechts. Beloofd is 20 dagen (de doorgetrokken lijn) en de mediaan van de geleverde orders is 12 (de streepjeslijn).\n\nVan de geleverde waren er 14 binnen 20 dagen. Drie open orders zijn al over de 20. De traagste geleverde order, omcirkeld, duurde 46 dagen."
     ],
     "why": [
      "Wie alleen geleverde orders telt, mist de orders die nu al te laat zijn. Het beeld wordt vanzelf te mooi.",
      "Zonder de open orders lijkt de belofte vaker gehaald dan de klant het beleeft."
     ],
     "simpler": [
      "Stel dat je alleen de gasten telt die het restaurant tevreden verlieten. De mensen die nog aan tafel zitten te wachten, tel je niet, terwijl zij juist het probleem zijn.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.summary.orders",
       "alt": "Stippen: 16 geleverde orders en 4 die nog openstaan, met de mediaan op 12 en beloofd op 20 dagen. De traagste geleverde order, 46 dagen, is omcirkeld."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Een onderdelenfabrikant rapporteert: “14 van de 16 geleverde orders op tijd.” Jij kijkt naar de open orders.\n\nDrie staan al langer dan 20 dagen open: 25, 31 en 38 dagen. Die zijn nu al te laat. Eén van 16 dagen kan nog op tijd zijn.\n\nTel je die drie mee, dan is het niet 14 van 16 (88 procent), maar 14 van 19 (74 procent).\n\nJe zet erbij: “Drie open orders zijn ook al te laat.”"
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "pair",
     "title": "Twee cijfers naast elkaar",
     "teach": [
      "Eén cijfer beantwoordt één vraag. Zet er daarom twee naast elkaar, bijvoorbeeld het aandeel op tijd en de traagste gevallen.",
      "Zet bij een percentage altijd het aantal gevallen: “88 procent, 14 van 16”. Waarom kleine aantallen zo springen, lees je in de les Kleine aantallen en ranglijsten van de module Spreiding en besluiten.\n\nHoe lang open werk al openstaat, kun je ook volgen. Dat staat in Agile, in de les “Cycle time, throughput en de wet van Little”."
     ],
     "why": [
      "Elk van beide kan er goed uitzien terwijl de ander iets mist. Samen vullen ze elkaar aan.",
      "88 procent van 16 orders en van 1600 orders weegt heel anders. Met het aantal erbij zie je dat."
     ],
     "simpler": [
      "Denk aan een schoolrapport met een cijfer en een opmerking. Het cijfer zegt hoe goed, de opmerking wat er nog scheef ging.",
      null
     ],
     "ask": [
      "r3",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Onze gemiddelde levertijd is netjes onder de belofte.”",
   "recall": [
    {
     "kind": "match",
     "q": "Een manager stelt drie vragen over hoe lang klanten op hun order wachten. Koppel elke vraag aan het cijfer dat er antwoord op geeft.",
     "pairs": [
      [
       "Hoe lang duurt een normale order?",
       "De mediaan: de middelste van alle wachttijden"
      ],
      [
       "Houden we onze belofte aan de klant?",
       "Het deel van de orders dat op tijd was"
      ],
      [
       "Hoe lang wachten de klanten die het slechtst af zijn?",
       "De wachttijd van de traagste orders"
      ]
     ],
     "why": "De middelste wachttijd laat zien wat normaal is, ook als een paar orders heel lang duren. Een belofte haal je of niet, dus daar tel je welk deel op tijd was. Voor wie het slechtst af is, kijk je naar de traagste orders. Een grens waar 90 procent binnen blijft (een percentiel) kan ook."
    },
    {
     "q": "Een rapport meldt dat 95 procent van de geleverde orders op tijd was. Wat vraag je als eerste na?",
     "options": [
      "Of de mediaan van vorig jaar op dezelfde manier is berekend",
      "Of er deze maand meer orders waren dan de maand ervoor",
      "Of er orders openstaan die al over de beloofde tijd zijn",
      "Of het bord voortaan de gemiddelde levertijd moet tonen"
     ],
     "answer": "Of er orders openstaan die al over de beloofde tijd zijn",
     "why": "Alleen geleverde orders tellen kan de late open orders verbergen. Dat verandert het antwoord meteen; de andere vragen niet."
    },
    {
     "q": "Aan het eind van de maand tel je hoeveel orders op tijd waren. Beloofd is 20 dagen. Eén order staat al 31 dagen open. De planner zegt: “Die is nog niet geleverd.” Wat doe je met die order?",
     "options": [
      "Meetellen als te laat, want de 20 dagen zijn voorbij",
      "Weglaten, en meetellen in de maand van levering",
      "Weglaten, want de levertijd is nog niet bekend",
      "Apart zetten als onbekend, en het percentage zo laten"
     ],
     "answer": "Meetellen als te laat, want de 20 dagen zijn voorbij",
     "why": "Hoe lang hij uiteindelijk duurt, weet niemand, maar de belofte is al gebroken. Laat je hem weg tot de levering, dan ziet deze maand er te mooi uit, en juist de traagste orders verdwijnen dan het langst uit beeld."
    },
    {
     "kind": "all",
     "q": "Je stuurt elke week één regel aan je manager: welk percentage van de orders op tijd is geleverd. Wat zet je erbij, zodat hij niet te snel tevreden is? Kies alle juiste antwoorden.",
     "options": [
      "Hoeveel orders achter het percentage zitten",
      "Of open orders al over de beloofde tijd zijn",
      "Het percentage zonder iets erbij, dat leest snel",
      "Wat de traagste order deze week duurde",
      "Het gemiddelde, omdat dat de klant geruststelt"
     ],
     "answers": [
      "Hoeveel orders achter het percentage zitten",
      "Of open orders al over de beloofde tijd zijn",
      "Wat de traagste order deze week duurde"
     ],
     "why": "Aantal, open te late orders en het uiteinde laten zien wat het percentage verzwijgt. Geruststellen is geen reden om een getal te kiezen."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Een teamleider vraagt: “Hoe lang wacht een klant hier normaal?” Een paar klanten wachtten extreem lang. Wat is het beste antwoord?",
     "options": [
      "“Het aandeel op tijd, want dat begrijpt iedereen.”",
      "“Het gemiddelde, want daarin telt de hele reeks mee.”",
      "“De traagste order, zodat niemand later teleurgesteld is.”",
      "“De middelste wachttijd, en ik zet de traagste orders ernaast.”"
     ],
     "answer": "“De middelste wachttijd, en ik zet de traagste orders ernaast.”",
     "close": "“Het gemiddelde, want daarin telt de hele reeks mee.”",
     "why": "Een paar klanten wachtten extreem lang, en die trekken het gemiddelde omhoog. De middelste wachttijd, de mediaan, zegt dan beter wat normaal is. De traagste orders ernaast laten zien dat het soms misgaat. Het gemiddelde is een goed antwoord als er geen uitschieters zijn."
    },
    {
     "q": "Je rekent uit welk deel van de orders op tijd is. Een teamleider zegt: “Laat de open orders weg, die zijn nog niet klaar.” Wat antwoord je?",
     "options": [
      "“Goed, tel ze pas mee zodra ze bij de klant zijn.”",
      "“Dan zet ik ze apart, met hoeveel al te laat zijn.”",
      "“Dan reken ik ze mee als geleverd op de dag van vandaag.”",
      "“Goed, dan noem ik het aantal geleverde orders, geen percentage.”"
     ],
     "answer": "“Dan zet ik ze apart, met hoeveel al te laat zijn.”",
     "why": "Staat een order nog open terwijl de beloofde datum voorbij is, dan is hij nu al te laat. Laat je hem weg, dan lijkt het percentage beter dan het is. Een leverdatum verzinnen of alleen een aantal noemen verbergt die late orders ook."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Een onderdelenfabrikant belooft levering binnen 20 dagen. Van de 16 geleverde orders waren er 14 op tijd; drie open orders zijn al te laat. De verkoopmanager zegt: “Zet de gemiddelde levertijd op het weekbord, die is altijd netjes.”",
    "ask": "Wat zeg je?",
    "model": "Welke vraag wil je met dat getal beantwoorden? Gaat het om de belofte van 20 dagen, dan zet ik het aandeel op tijd erop, met het aantal. De open orders die al te laat zijn, zet ik ernaast. In het gemiddelde zie je die niet.",
    "rubric": [
     "Vraagt eerst welke vraag het bord moet beantwoorden",
     "Noemt het aandeel op tijd met het aantal",
     "Wil de open te late orders erbij"
    ],
    "pushback": {
     "lines": [
      "Een percentage is lastig uit te leggen aan de vloer.",
      "Die open orders maken het alleen maar slechter."
     ],
     "model": "“14 van de 16 op tijd” begrijpt iedereen. En de open orders maken het niet slechter, ze staan er al. Zet je ze erbij, dan weet de vloer welke orders vandaag voorrang verdienen.",
     "rubric": [
      "Maakt het percentage concreet met aantallen",
      "Legt uit dat de late orders al bestaan",
      "Koppelt het aan een actie op de vloer"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit welke samenvatting je kiest voor normaal, voor de belofte en voor het ergste geval.",
   "terms": [
    {
     "term": "Percentiel",
     "def": "Een grens waar een vast deel van de gevallen binnen blijft, zoals negen van de tien."
    },
    {
     "term": "Aandeel op tijd",
     "def": "Het deel van de gevallen dat de beloofde tijd haalde."
    },
    {
     "term": "Openstaand geval",
     "def": "Werk dat nog niet klaar is, zoals een order die niet is geleverd."
    }
   ]
  },
  {
   "id": "perf.data.mix",
   "gist": "Een totaal kan dalen terwijl elke groep beter wordt, als er meer van het moeilijke werk bij komt.",
   "title": "Als het totaal iets anders zegt dan de delen",
   "pre": [
    {
     "q": "Kleine klussen gingen van 90 naar 95 procent op tijd, grote van 50 naar 55. Kan het totaal toch dalen?",
     "options": [
      "Nee, tenzij er klussen verkeerd geteld zijn",
      "Nee, want beide groepen trekken het totaal omhoog",
      "Ja, als er veel meer grote klussen bij zijn gekomen",
      "Ja, als er veel meer kleine klussen bij zijn gekomen"
     ],
     "answer": "Ja, als er veel meer grote klussen bij zijn gekomen",
     "why": "Het totaal hangt ook af van hoeveel werk elke groep levert. Meer grote klussen, met 55 procent op tijd, trekken het naar beneden. Meer kleine klussen trekken het juist omhoog."
    }
   ],
   "parts": [
    {
     "id": "paradox",
     "title": "Elke groep beter, totaal slechter",
     "teach": [
      "Een installatiebedrijf telt klussen op tijd. In maand 1 en maand 2 kijken we naar kleine en grote klussen en naar het totaal.",
      "Kleine klussen: van 90 naar 95 procent op tijd. Grote klussen: van 50 naar 55. Allebei beter. Toch ging het totaal van 82 naar 71 procent."
     ],
     "why": [
      "Dit voelt onmogelijk. Wie het een keer gezien heeft, herkent het de volgende keer in een vergadering.",
      "Het totaal alleen zou zeggen: het gaat slechter. De delen zeggen: elke soort werk ging beter."
     ],
     "simpler": [
      "Denk aan twee korfbalteams van een club. Allebei winnen vaker dan vorig jaar, maar het zwakke team speelt nu veel meer wedstrijden. Van alle wedstrijden samen wint de club nu een kleiner deel.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.mix.total",
       "alt": "Staven voor maand 1 en maand 2: kleine klussen 90 en 95 procent, grote 50 en 55, totaal 82 en 71."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "mix",
     "title": "De mix",
     "teach": [
      "De verklaring zit in de mix: hoeveel klussen er van elke soort waren. In beide maanden waren het er samen 100.\n\n• Maand 1: 80 kleine en 20 grote. Op tijd: 72 van 80 en 10 van 20. Totaal: 82 van 100.\n• Maand 2: 40 kleine en 60 grote. Op tijd: 38 van 40 en 33 van 60. Totaal: 71 van 100.",
      "Er kwamen 40 grote klussen bij en er gingen 40 kleine af. Een grote klus is bijna de helft van de keren te laat, een kleine zelden. Daarom zakt het totaal, ook al gaat elke soort beter.\n\nVraag dus bij een daling: is het werk hetzelfde gebleven?"
     ],
     "why": [
      "Het totaal is geen oordeel over één soort werk, maar een optelsom van alle soorten met hun aantallen.",
      "Met die vraag voorkom je dat een ploeg de schuld krijgt van een verschuiving in de vraag van klanten."
     ],
     "simpler": [
      "Stel dat een kok vooral snelle gerechten maakte en nu vooral stoofpotten. Elke soort gaat hem beter af, toch duurt het gemiddeld langer, omdat er meer stoofpotten zijn.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.mix.jobs",
       "alt": "Tabel met klussen op tijd. Klein: 72 van 80, daarna 38 van 40. Groot: 10 van 20, daarna 33 van 60. Totaal: 82, daarna 71 van 100."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Een servicedesk meldt: het aandeel meldingen dat op tijd is opgelost, ging van 85 naar 78 procent. Eenvoudige meldingen (wachtwoord) gingen vooruit. Ingewikkelde meldingen (software) ook. In de tweede maand kwam er een nieuw systeem bij.",
      "ask": "Wat zoek je na, en wat vertel je de manager?",
      "reveal": "Zoek per soort het aantal en het percentage in beide maanden. Waarschijnlijk zijn er veel meer ingewikkelde meldingen door het nieuwe systeem. Klopt dat, vertel dan: beide soorten gingen beter, maar er was meer moeilijk werk. Laat het aantal per soort zien."
     },
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "average",
     "title": "Wat je niet mag middelen",
     "teach": [
      "Middel percentages van groepen die niet even groot zijn niet zomaar. Tel de aantallen op tijd op en deel door alle klussen. In maand 1 is dat 82, terwijl het gemiddelde van 90 en 50 op 70 uitkomt.",
      "Percentielen van groepen kun je niet middelen: het 90e percentiel van alles volgt niet uit twee losse 90e percentielen. Een percentiel is een grens waar een vast deel van de gevallen binnen blijft. Laat het opnieuw uitrekenen op alle losse gevallen."
     ],
     "why": [
      "Een gemiddelde van percentages doet alsof beide groepen even zwaar wegen.",
      "Een percentiel hangt af van de volgorde van alle gevallen samen, en die zie je niet in twee getallen."
     ],
     "simpler": [
      null,
      "Vraag twee scholen binnen hoeveel minuten negen van de tien leerlingen er zijn. Het gemiddelde van die twee getallen klopt niet voor alle leerlingen samen. Daarvoor heb je alle reistijden nodig."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "show",
     "title": "Totaal, groepen of allebei",
     "teach": [
      "Kies wat je toont. Alleen het totaal past als de mix stabiel is. Alleen de groepen als ze verschillende besluiten vragen. Meestal is allebei het eerlijkst: het totaal, de groepen en de aantallen.",
      "Laat de aantallen per groep niet weg: zonder die kan de lezer de verschuiving niet zien."
     ],
     "why": [
      "Het totaal is wat de directie vraagt, de delen zijn wat de ploeg kan sturen.",
      "De aantallen verklaren waarom het totaal en de delen verschillen."
     ],
     "simpler": [
      "Denk aan een boodschappenbon. Het totaalbedrag onderaan zegt niet waarom het deze week hoger is. De regels met de aantallen wel.",
      null
     ],
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Het percentage is gezakt, dus de ploeg doet het slechter.”",
   "recall": [
    {
     "q": "Een ploeg doet makkelijke en moeilijke klussen. Bij allebei ging het percentage op tijd omhoog, maar het percentage over alle klussen samen ging omlaag. Wat is de meest waarschijnlijke verklaring om na te kijken?",
     "options": [
      "Het aandeel van het moeilijke werk is flink toegenomen",
      "Er zijn in totaal minder klussen gedaan dan daarvoor",
      "De meting is met een andere definitie gedaan",
      "Het percentage van een van de groepen is afgerond"
     ],
     "answer": "Het aandeel van het moeilijke werk is flink toegenomen",
     "why": "Als meer van het werk uit de soort met de lage score komt, zakt het totaal, zonder dat een soort slechter is geworden. De rest kan spelen, maar de aantallen kijk je eerst na. Dit heet de paradox van Simpson, naar Edward Simpson, die hem in 1951 beschreef. Anderen zagen hem al eerder."
    },
    {
     "kind": "all",
     "q": "Een manager zegt: “Van al onze klussen samen was een kleiner deel op tijd dan vorige maand.” Er zijn verschillende soorten werk. Wat vraag je op om dat te begrijpen? Kies alle juiste antwoorden.",
     "options": [
      "Het percentage per soort werk in beide periodes",
      "Het aantal gevallen per soort werk in beide periodes",
      "Het totaalpercentage van dezelfde maand vorig jaar",
      "Of de soorten werk in beide periodes hetzelfde heten",
      "Een nieuw doel voor het totaal van volgende maand"
     ],
     "answers": [
      "Het percentage per soort werk in beide periodes",
      "Het aantal gevallen per soort werk in beide periodes",
      "Of de soorten werk in beide periodes hetzelfde heten"
     ],
     "why": "Zo zie je of de delen beter of slechter gingen, of de mix verschoof en of je dezelfde soorten vergelijkt. Nog een totaal of een nieuw doel verklaart de daling niet."
    },
    {
     "q": "Ploeg A haalt 90 procent van 100 klussen op tijd, ploeg B 50 procent van 20. Waar ligt het totaal?",
     "options": [
      "Dat valt zonder de lijst met klussen niet te zeggen",
      "Op 70 procent, midden tussen de twee percentages",
      "Dichter bij 50, want moeilijk werk trekt het totaal omlaag",
      "Dichter bij 90, want ploeg A deed de meeste klussen"
     ],
     "answer": "Dichter bij 90, want ploeg A deed de meeste klussen",
     "why": "Ploeg A heeft vijf keer zoveel klussen en weegt dus zwaarder. Het gemiddelde van 90 en 50 doet alsof ze even groot zijn."
    },
    {
     "q": "Elke ploeg weet binnen hoeveel dagen 90 procent van haar klussen klaar is. Die grens heet het 90e percentiel. Hoe bereken je die grens voor twee ploegen samen?",
     "options": [
      "Je neemt het gemiddelde van de twee percentielen",
      "Je telt de ploeg met de meeste klussen zwaarder mee",
      "Je rekent opnieuw met de losse klussen van beide",
      "Je neemt het hoogste percentiel, dat is het veiligst"
     ],
     "answer": "Je rekent opnieuw met de losse klussen van beide",
     "why": "Een percentiel hangt af van de volgorde van alle klussen samen. Die volgorde zit niet in twee losse getallen, ook niet als je ze weegt."
    },
    {
     "kind": "match",
     "q": "Je wilt cijfers over twee soorten werk of twee ploegen eerlijk op het bord zetten. Koppel elk geval aan wat je dan doet.",
     "pairs": [
      [
       "Het totaal daalt terwijl beide soorten stijgen",
       "Laten zien hoeveel werk er van elke soort was"
      ],
      [
       "Eén percentage voor twee ongelijk grote groepen",
       "De aantallen optellen en dan delen"
      ],
      [
       "Eén grens voor twee ploegen, waar 90 procent van de klussen binnen blijft",
       "De losse klussen van beide ploegen samenvoegen en opnieuw rekenen"
      ]
     ],
     "why": "Stijgen beide soorten en daalt het totaal, dan kwam er meer moeilijk werk bij: laat dat zien. Is de ene groep groter, dan moet die zwaarder tellen, dus reken je met aantallen. Een grens voor 90 procent (een percentiel) vind je door alle klussen samen op volgorde te zetten."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "De directie vraagt één cijfer: welk deel van alle klussen was op tijd. Het aandeel makkelijke en moeilijke klussen verschuift elke maand. Wat is het beste voorstel?",
     "options": [
      "Het totaal los, omdat de directie daar om vraagt",
      "Het totaal met de groepen en de aantallen ernaast",
      "De beste groep, zodat de stemming goed blijft",
      "Een gemiddelde van de groepspercentages als totaal"
     ],
     "answer": "Het totaal met de groepen en de aantallen ernaast",
     "close": "Het totaal los, omdat de directie daar om vraagt",
     "why": "Het totaal beantwoordt de vraag, de groepen en aantallen laten zien waarom het beweegt. Het totaal alleen is genoeg als de mix gelijk blijft, maar die verschuift hier elke maand. Een gemiddelde van percentages is een verkeerd totaal."
    },
    {
     "q": "Een teamleider doet twee typen klussen. Hij zegt: “Van beide kwam een groter deel op tijd klaar.” Toch zakte het percentage op tijd van al het werk samen. Wat zeg je?",
     "options": [
      "“Dat kan allebei kloppen. Heb je de aantallen per soort?”",
      "“Dan moet de telling fout zijn, we tellen opnieuw.”",
      "“Het totaal telt, dus het gaat gewoon slechter.”",
      "“Dan laten we het totaal weg, want dat geeft een verkeerd beeld.”"
     ],
     "answer": "“Dat kan allebei kloppen. Heb je de aantallen per soort?”",
     "why": "Het kan kloppen als er meer klussen bij kwamen van de soort die vaker te laat is. Die trekken het percentage van alles samen omlaag. De aantallen per soort laten zien of dat zo is. Laat je het totaal weg, dan weet niemand waarom het zakte."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Een netbeheerder kijkt naar klussen op tijd. Kleine klussen gingen van 90 naar 95 procent, grote van 50 naar 55, het totaal van 82 naar 71. De regiomanager zegt: “71 procent. Die ploeg heeft het laten lopen.”",
    "ask": "Wat zeg je?",
    "model": "Het totaal is gezakt, dat zie ik ook. Maar klein en groot gingen allebei beter. Misschien waren er veel meer grote klussen; die zijn vaker te laat. Heb je de aantallen per soort? Dan weten we het, voordat we iets over de ploeg zeggen.",
    "rubric": [
     "Vraagt naar de aantallen per soort klus",
     "Noemt dat beide soorten beter gingen",
     "Noemt meer grote klussen als mogelijke verklaring"
    ],
    "pushback": {
     "lines": [
      "Voor mij telt het totaal, daar rekent de directie op.",
      "Dat klinkt als een uitvlucht voor de ploeg."
     ],
     "model": "Het totaal blijft staan, daar verzet ik me niet tegen. Ik zet de twee soorten en de aantallen ernaast. Dan ziet de directie of er meer moeilijk werk was. Hoe de ploeg het doet, zie je aan de soorten, en die gingen allebei vooruit.",
     "rubric": [
      "Houdt het totaal in het overzicht",
      "Voegt aantallen en soorten toe",
      "Scheidt de verschuiving van de prestatie van de ploeg"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe elke groep beter kan worden terwijl het totaal daalt.",
   "terms": [
    {
     "term": "Mix",
     "def": "Hoeveel van elke soort werk er in een periode was."
    },
    {
     "term": "Totaal",
     "def": "Alle gevallen of soorten werk samen in één getal."
    }
   ]
  },
  {
   "id": "perf.data.blindspot",
   "gist": "Zet de ergste gevallen naast de samenvatting, en let op een samenvatting die halverwege het jaar verandert.",
   "title": "Wat de directie niet ziet",
   "pre": [
    {
     "q": "Storingen worden gemiddeld binnen twee uur hersteld. Kan er toch een klant een hele dag zonder stroom hebben gezeten?",
     "options": [
      "Nee, dan zou het gemiddelde ver boven twee uur liggen",
      "Ja, maar dan is het gemiddelde ergens verkeerd uitgerekend",
      "Nee, want zo’n storing telt als een apart soort",
      "Ja, één lange storing valt weg tussen veel korte"
     ],
     "answer": "Ja, één lange storing valt weg tussen veel korte",
     "why": "Een gemiddelde kan kloppen terwijl één klant een heel slechte dag had. Dat zie je pas bij de losse gevallen."
    }
   ],
   "parts": [
    {
     "id": "rare",
     "title": "Zeldzaam maar ernstig",
     "teach": [
      "Een samenvatting kan kloppen en toch iets belangrijks weglaten: een zeldzaam geval met grote gevolgen.",
      "Stel: een netbeheerder herstelt storingen gemiddeld in 2 uur. Eén keer zat een verzorgingshuis 14 uur zonder stroom. Het gemiddelde verschuift nauwelijks. Voor die bewoners was het een heel andere dag.\n\nEén ernstig geval zoek je altijd uit, of het cijfer nu rood is of niet."
     ],
     "why": [
      "Hoe meer gewone gevallen er zijn, hoe minder één zwaar geval in het gemiddelde te zien is.",
      "De directie beslist over geld en aandacht. Wie het ergste niet ziet, kan er niets aan doen."
     ],
     "simpler": [
      "Denk aan een school waar bijna niemand te laat is. Eén kind dat drie uur te voet onderweg was, verdwijnt in het percentage, maar is juist het gesprek waard.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "worst",
     "title": "De ergste gevallen ernaast",
     "teach": [
      "Zoek voor elk rapport zelf de ergste gevallen op en zet ze naast de samenvatting: wat was het, hoe lang, en wat is er gedaan?",
      "Kijk naar de slechtste drie, niet alleen naar het percentage. Spreek af wie het doet, anders doet niemand het. Dit is een werkwijze uit de praktijk, geen uitkomst van onderzoek.\n\nHoe je in één zin zegt wat een cijfer verbergt, staat in de les Wie is eigenaar van de definitie? van de module Indicatoren die sturen."
     ],
     "why": [
      "Een samenvatting is gemaakt om te vereenvoudigen. De ergste gevallen zet je er bewust weer in.",
      "Zonder naam en moment blijft het een goed voornemen dat bij drukte als eerste verdwijnt."
     ],
     "simpler": [
      "Denk aan een weerbericht. De gemiddelde temperatuur van de week is mild, maar de waarschuwing voor storm staat er apart bij.",
      null
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Een onderdelenfabrikant meldt maandelijks: “97 procent van de orders op tijd.” Deze maand kreeg een maker van medische apparaten een onderdeel 23 dagen te laat.",
      "ask": "Wat zet je naast de samenvatting?",
      "reveal": "Een regel met de ergste drie: welke klant, hoeveel dagen te laat, wat de oorzaak was en wat er is gedaan. Bij deze klant ook: wie heeft met hem gesproken? Het percentage mag blijven, met die regel eronder."
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "swap",
     "title": "Halverwege een andere samenvatting",
     "teach": [
      "Kijk naar de doorlooptijd per maand. Tot en met juni staat er het gemiddelde, vanaf juli de mediaan. Bij de streepjeslijn hoort de tekst “vanaf hier: mediaan, geen gemiddelde”. Op een echt bord kan zo’n tekst ontbreken.",
      "Van juni op juli springt het getal van 14 naar 9 dagen. Er zit een breuk in de reeks: de doorlooptijd wordt nog hetzelfde gemeten, maar vanaf juli anders samengevat. De mediaan, de middelste waarde op volgorde, ligt vaak lager dan het gemiddelde. De sprong kan daar vandaan komen. Vraag waarom, en wie dat besloot."
     ],
     "why": [
      "Een beter getal door een andere rekenwijze is geen verbetering van het werk.",
      "Niet elke wissel is oneerlijk. Je vraagt de reden voordat je een oordeel hebt."
     ],
     "simpler": [
      "Stel dat je ineens je gewicht meet zonder schoenen in plaats van met. Je weegt minder, maar je bent niet afgevallen.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.blindspot.break",
       "alt": "Lijn van de doorlooptijd per maand, met een breuk na juni: vanaf hier mediaan, geen gemiddelde. Voor de breuk rond 14 dagen, erna rond 9."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "both",
     "title": "Oud en nieuw naast elkaar",
     "teach": [
      "Laat een tijd lang beide samenvattingen zien, van dezelfde gevallen. In het plaatje is het hele jaar op twee manieren uitgerekend: het gemiddelde blijft rond 14 dagen, de mediaan rond 9. De sprong is weg. Het werk werd in juli dus niet sneller.\n\nZet erbij wanneer en waarom er is gewisseld.",
      "Vraag de maker rustig waarom er is gewisseld. Er kan een goede reden zijn. Hoe je iemands cijfer tegenspreekt, lees je in de les De vergelijking die de directie maakt van de module Spreiding en besluiten.\n\nDenk je dat het cijfer met opzet mooier is gemaakt? Vertel dan alleen je eigen projectleider wat je zag. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan."
     ],
     "why": [
      "Met beide naast elkaar ziet de lezer zelf hoeveel het verschil door de rekenwijze komt.",
      "Een vermoeden van opzet is zwaar. Daar ga je niet alleen mee de vergadering in."
     ],
     "simpler": [
      "Denk aan de overstap van de gulden naar de euro. Een tijd lang stonden beide prijzen op het kaartje. Zo zag je dat het brood niet ineens goedkoper was.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.blindspot.both",
       "alt": "Twee lijnen over twaalf maanden: het gemiddelde blijft rond 14 dagen, de mediaan rond 9. Geen van beide springt in juli."
      }
     ],
     "ask": [
      "r3",
      "r4",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Sinds juli gebruiken we de mediaan, en kijk hoe goed het gaat.”",
   "recall": [
    {
     "q": "Eén klant zat negen dagen zonder stroom. In het maandrapport staat: 97% van de storingen binnen een dag hersteld. Dat klopt. Waarom zie je die klant er niet in?",
     "options": [
      "Omdat zeldzame gevallen niet in het systeem worden vastgelegd",
      "Omdat één zwaar geval weinig doet met een samenvatting van velen",
      "Omdat een samenvatting de ernstige gevallen standaard verwijdert",
      "Omdat de directie de percentages wil zien en niet de dagen"
     ],
     "answer": "Omdat één zwaar geval weinig doet met een samenvatting van velen",
     "why": "Een gemiddelde of percentage gaat over alle gevallen samen. Eén storing van een hele dag tussen duizend korte verandert dat getal bijna niet. Het rapport klopt dus, en toch lees je er niets over. Daarom zoek je de ergste gevallen apart op."
    },
    {
     "q": "In je rapport voor de directie staat dat 96% van de stroomstoringen op tijd is verholpen. Een monteur vertelt je over een klant die in één maand vier keer zonder stroom zat. Wat doe je met je rapport?",
     "options": [
      "Deze klant erin noemen, naast het percentage",
      "Niets, want de vier storingen zitten al in het percentage",
      "Het percentage voortaan per klant uitrekenen",
      "Niets, maar wel zelf de klant bellen met excuses"
     ],
     "answer": "Deze klant erin noemen, naast het percentage",
     "why": "Elke storing werd misschien netjes op tijd verholpen, en toch zat deze klant vier keer in het donker. Dat zie je aan geen enkel percentage, ook niet aan een ander. Zet daarom de ergste gevallen ernaast. Bellen is aardig, maar dan weet de directie het nog niet."
    },
    {
     "q": "Op het bord stond steeds de gemiddelde doorlooptijd. Vanaf juli staat er de mediaan: de middelste als je alle klussen op volgorde zet. Het getal zakt van 14 naar 9 dagen. Wat zeg je?",
     "options": [
      "“De mediaan is fout, ga direct terug naar het gemiddelde.”",
      "“Mooi, de ploeg is in juli een heel stuk sneller gaan werken.”",
      "“Dat kan door de rekenwijze komen. Wat was het gemiddelde in juli?”",
      "“Dit is duidelijk bedrog, dus ik meld het meteen aan de hele directie.”"
     ],
     "answer": "“Dat kan door de rekenwijze komen. Wat was het gemiddelde in juli?”",
     "why": "In juli is er anders gerekend. Een paar heel lange klussen trekken een gemiddelde omhoog, een mediaan bijna niet. Met het gemiddelde van juli ernaast zie je of er ook echt sneller is gewerkt. Voor een compliment of een beschuldiging is het nog te vroeg."
    },
    {
     "kind": "all",
     "q": "Op het bord stond steeds de gemiddelde levertijd. Vanaf deze maand staat er de mediaan, de middelste waarde. Wat zet je erbij, zodat het eerlijk blijft? Kies alle juiste antwoorden.",
     "options": [
      "Het gemiddelde en de mediaan naast elkaar voor een tijd",
      "Een markering bij de maand waarin is gewisseld",
      "De mediaan als enige, omdat die nu de afspraak is",
      "De reden van de wissel en wie erover besloot",
      "Een lijn die pas begint in de maand van de wissel"
     ],
     "answers": [
      "Het gemiddelde en de mediaan naast elkaar voor een tijd",
      "Een markering bij de maand waarin is gewisseld",
      "De reden van de wissel en wie erover besloot"
     ],
     "why": "Beide samenvattingen, de markering en de reden laten zien waar de sprong vandaan komt. Zonder de oude maanden, of met één samenvatting, ziet niemand dat."
    },
    {
     "q": "Een manager van de klant liet op het bord het gemiddelde vervangen door de mediaan, waardoor zijn levertijd korter lijkt. Je vermoedt dat hij dat bewust deed. Met wie bespreek je dat?",
     "options": [
      "Met niemand; je laat het bord zoals het nu is",
      "Met de ploeg van de manager, om steun te verzamelen",
      "Met de directie, in de eerstvolgende vergadering",
      "Met je eigen projectleider, die bepaalt wat er gebeurt"
     ],
     "answer": "Met je eigen projectleider, die bepaalt wat er gebeurt",
     "why": "Je hebt een vermoeden, geen bewijs. Vertel je het rond of stap je naar de directie, dan beschadig je misschien iemand die niets fout deed. Zwijg je, dan zoekt niemand het uit. Je projectleider kent de afspraken met de klant en kan het netjes laten nagaan."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "In het maandrapport voor de directie staat alleen welk deel van de orders op tijd was. Jij wilt ook laten zien waar het echt misging. Zet de stappen in de goede volgorde.",
     "items": [
      "Haal alle losse orders van die maand op",
      "Zoek daarin de ergste gevallen op",
      "Ga per ergste geval na wat de oorzaak was",
      "Zet ze met oorzaak en actie naast het percentage"
     ],
     "why": "In een percentage zie je geen losse orders, dus haal je die eerst op. Daaruit kies je de ergste, en pas dan weet je van welke je de oorzaak moet uitzoeken. Zonder oorzaak kan de directie er niets mee. Daarom komt het rapport als laatste."
    },
    {
     "kind": "best",
     "q": "Sinds juli wordt de levertijd anders berekend en daardoor lijkt die korter. De directeur wil voortaan alleen het nieuwe getal tonen. Wat is het beste voorstel?",
     "options": [
      "“Zet drie maanden het oude ernaast, met de reden erbij.”",
      "“Goed, het nieuwe getal is duidelijk genoeg, meer is niet nodig.”",
      "“Dan tonen we het oude weer, dat is eerlijker.”",
      "“Dan haal ik de maanden voor juli gewoon weg.”"
     ],
     "answer": "“Zet drie maanden het oude ernaast, met de reden erbij.”",
     "close": "“Goed, het nieuwe getal is duidelijk genoeg, meer is niet nodig.”",
     "why": "Een tijdlang beide laat zien wat de wissel deed en waarom. Alleen het nieuwe getal is genoeg als iedereen de wissel kent. Tot die tijd lijkt het mooiere getal een verbetering, terwijl er alleen anders geteld is."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een onderdelenfabrikant zakte de doorlooptijd op het bord in juli van 14 naar 9 dagen. De directeur zegt: “Sinds juli staat de mediaan op het bord. Zet dat ook in de directierapportage, dat oogt goed.”",
    "ask": "Wat zeg je?",
    "model": "Dat kan, met één toevoeging. Een mediaan ligt vaak lager dan een gemiddelde, dus de sprong in juli hoeft niet door het werk te komen. Ik zet drie maanden beide neer, met de reden van de wissel. En de ergste drie orders eronder.",
    "rubric": [
     "Zegt dat de sprong door de rekenwijze kan komen",
     "Stelt voor beide een tijd lang te tonen",
     "Noemt de ergste gevallen erbij"
    ],
    "pushback": {
     "lines": [
      "De directie heeft geen tijd voor twee getallen.",
      "Jij suggereert dat we iets verbergen."
     ],
     "model": "Ik suggereer niets; de mediaan is een nette keuze. Maar zonder uitleg denkt de directie dat we sneller zijn geworden. Twee getallen in één regel, met de reden, kost een minuut en voorkomt een lastige vraag later.",
     "rubric": [
      "Beschuldigt niemand",
      "Legt het risico van misverstand uit",
      "Houdt het voorstel kort en haalbaar"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wat je naast een samenvatting zet en wat je doet als de samenvatting verandert.",
   "terms": [
    {
     "term": "Samenvatting",
     "def": "Eén getal dat veel gevallen vervangt, zoals een gemiddelde of mediaan."
    },
    {
     "term": "Breuk",
     "def": "Een punt in een reeks vanaf waar er anders wordt gemeten of gerekend."
    },
    {
     "term": "Ergste gevallen",
     "def": "De paar gevallen met de grootste gevolgen of de langste duur."
    }
   ]
  }
 ]
};

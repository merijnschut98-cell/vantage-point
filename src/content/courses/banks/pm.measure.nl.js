// Test bank pm.measure (Dutch): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      "id": "b1",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Kijk tijdens de wandeling door de bril van verspilling, in Lean het woord muda: werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "In Lean is ___ werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt.",
      "accept": [
        "verspilling",
        "muda"
      ],
      "choices": [
        "verspilling",
        "doorlooptijd",
        "throughput",
        "scope",
        "nulmeting"
      ],
      "why": "Verspilling, in Lean muda genoemd, is werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt. Doorlooptijd en throughput zijn maten voor flow, geen vormen van verspilling."
    },
    {
      "id": "b2",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "een dossier dat langs vijf mensen gaat (transport), een stapel openstaande aanvragen (voorraad), zoeken naar een document (beweging)"
      },
      "kind": "match",
      "q": "Koppel elk kantoorvoorbeeld aan de verspilling die erin zit.",
      "pairs": [
        [
          "Een dossier dat langs vijf mensen gaat",
          "Transport"
        ],
        [
          "Een stapel openstaande aanvragen",
          "Voorraad"
        ],
        [
          "Een aanvraag die in een inbox ligt",
          "Wachten"
        ],
        [
          "Een formulier dat terugkomt om een ontbrekend veld",
          "Fouten"
        ]
      ],
      "why": "Een dossier rondbrengen is transport, een stapel open aanvragen is voorraad, een aanvraag die stilligt is wachten en een formulier dat terugkomt is een fout."
    },
    {
      "id": "b3",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Een procedure laat zien hoe het proces hoort te lopen; de wandeling laat zien hoe het loopt."
      },
      "q": "Een collega zegt dat de geschreven procedure genoeg is om te weten hoe een aanvraag wordt behandeld. Wat laat het volgen van één echt item zien dat de procedure niet laat zien?",
      "options": [
        "De verantwoordelijkheden van de afdelingen zoals de procedure ze beschrijft",
        "Hoe het echt loopt, met de wachttijden en het herwerk dat de procedure weglaat",
        "De verbeteringen die het team in de fase Improve gaat kiezen, met de volgorde van invoering",
        "De gemiddelde doorlooptijd van het proces over het afgelopen jaar"
      ],
      "answer": "Hoe het echt loopt, met de wachttijden en het herwerk dat de procedure weglaat",
      "why": "Een procedure laat zien hoe het proces hoort te lopen, de wandeling laat zien hoe het loopt. De verbeteringen komen in Improve, en een jaargemiddelde zegt niets over de wachttijden erachter."
    },
    {
      "id": "b4",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "Doorlooptijd is de verstreken tijd van begin tot eind, wachttijd inbegrepen."
      },
      "q": "Een claim doorloopt vier stappen met bewerkingstijden van 10, 25, 5 en 20 minuten. Tussen de stappen wacht hij 30, 90 en 55 minuten. Welke uitspraak over de doorlooptijd klopt?",
      "options": [
        "Doorlooptijd 235 minuten, waarvan 175 werk en 60 wachten",
        "Doorlooptijd 235 minuten, waarvan 60 werk en 175 wachten",
        "Doorlooptijd 60 minuten, want wachten hoort niet bij de claim",
        "Doorlooptijd 175 minuten, want de stappen overlappen het wachten"
      ],
      "answer": "Doorlooptijd 235 minuten, waarvan 60 werk en 175 wachten",
      "why": "Doorlooptijd loopt van begin tot eind, wachttijd inbegrepen: 60 minuten werk (10 + 25 + 5 + 20) plus 175 minuten wachten (30 + 90 + 55) is 235 minuten. Maar een kwart is werk, en dat is gewoon."
    },
    {
      "id": "b5",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "één baan per persoon of afdeling, een vak per stap en pijlen voor de overdrachten"
      },
      "kind": "order",
      "q": "Je wilt een proces in kaart brengen, met per stap de tijden erbij. Zet de stappen in de goede volgorde.",
      "items": [
        "Volg één echt item van de eerste tot de laatste stap",
        "Teken met de mensen die het werk doen de kaart, met een baan per persoon of afdeling",
        "Zet onder elk vakje werktijd, wachttijd en het aandeel dat in één keer goed is",
        "Tel de totale doorlooptijd en de totale werktijd op"
      ],
      "why": "Je loopt eerst zelf mee, tekent dan de kaart met de mensen die het werk doen en zet daarna de cijfers onder elk vakje. De totalen komen als laatste, want dat zijn sommen van die cijfers."
    },
    {
      id: 'b6',
      topic: 'current',
      level: 2,
      source: { lesson: 'pm.measure.map', quote: 'Het aantal overdrachten, want elke overdracht is een kans om te wachten of iets kwijt te raken.' },
      kind: 'all',
      q: 'Je tekent een kaart van hoe een aanvraag loopt. Collega’s plakken briefjes bij de stap ‘intake’. Welke zet je als meetgegeven onder dat vakje? Kies alle juiste antwoorden.',
      options: ['“Hier werkt iemand zo’n twintig minuten aan één aanvraag”', '“Ligt gemiddeld twee dagen tot de planner hem oppakt”', '“Het dossier gaat hier drie keer naar een ander”', '“Van de tien komen er zeven bruikbaar bij de volgende stap”', '“Dit hoort volgens de werkinstructie binnen een dag klaar te zijn”', '“Sanne doet hier het langst over van iedereen”'],
      answers: ['“Hier werkt iemand zo’n twintig minuten aan één aanvraag”', '“Ligt gemiddeld twee dagen tot de planner hem oppakt”', '“Het dossier gaat hier drie keer naar een ander”', '“Van de tien komen er zeven bruikbaar bij de volgende stap”'],
      why: 'Onder een stap horen werktijd, wachttijd, hoe vaak iets naar een ander gaat en hoeveel in één keer goed is. Hoe lang het volgens de werkinstructie mag duren is geen meting, en een naam maakt van de kaart een oordeel over een persoon.',
    },
    {
      "id": "b7",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Kies de lichtste kaart die de vraag van de projectopdracht beantwoordt: een VSM kost dagen, een swimlane-kaart uren."
      },
      "kind": "best",
      "q": "Over drie dagen wil de stuurgroep van één soort aanvraag zien wie wat doet, waar het werk van de een naar de ander gaat en hoe lang elke stap duurt. Welke kaart is de beste keuze?",
      "options": [
        "Een SIPOC: het hele proces van leverancier tot klant op één pagina",
        "Een swimlane-kaart met gemeten tijden, getekend met de mensen die het werk doen",
        "Een waardestroomkaart, met ook de informatiestroom, omdat die het meeste laat zien",
        "Een lijst met de stappen uit de procedure, met de streeftijd per stap"
      ],
      "answer": "Een swimlane-kaart met gemeten tijden, getekend met de mensen die het werk doen",
      "close": "Een waardestroomkaart, met ook de informatiestroom, omdat die het meeste laat zien",
      "why": "Een swimlane-kaart heeft een baan per persoon of afdeling, beantwoordt deze vragen en is in uren klaar. Een waardestroomkaart wint als de informatie tussen systemen deel van het probleem is en je dagen de tijd hebt."
    },
    {
      "id": "b8",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Neem de familie waar klanten het meest wachten: volume maal doorlooptijd."
      },
      "q": "Vier aanvraagfamilies delen één team. In welke familie wachten klanten in totaal het meest?",
      "options": [
        "Familie E: 40 per jaar, elk 150 werkdagen",
        "Familie F: 1.500 per jaar, elk 4 werkdagen",
        "Familie G: 90 per jaar, elk 70 werkdagen",
        "Familie D: 520 per jaar, elk 14 werkdagen"
      ],
      "answer": "Familie D: 520 per jaar, elk 14 werkdagen",
      "hint": "Totale wachttijd is volume maal doorlooptijd.",
      "why": "D: 520 × 14 = 7.280 aanvraagdagen. E: 40 × 150 = 6.000. F: 1.500 × 4 = 6.000. G: 90 × 70 = 6.300. Niet de langste doorlooptijd en niet het grootste volume beslist."
    },
    {
      "id": "b9",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Vraag elke eigenaar: “Wie doet deze stap en heeft deze kaart gezien?” en “Van wie is dit getal voor de wachttijd?” Correcties die je aanneemt maken de kaart sterker."
      },
      "q": "Je kaart van het proces laat zien dat werk lang wacht bij de afdeling Ontwerp. De manager daar vindt de kaart oneerlijk: zijn mensen zijn niet traag. Cijfers laat hij niet zien. Wat doe je, zodat de kaart sterk blijft?",
      "options": [
        "De wachttijd bij Ontwerp weglaten tot de analyse de oorzaak heeft gevonden",
        "De kaart eerst aan de sponsor laten zien, omdat die de knoop doorhakt",
        "Zijn verbeteringen overnemen waar hij cijfers bij heeft, en de rest laten staan",
        "Zijn afdeling op de kaart ‘gedeeld’ noemen, zodat niemand eruit springt"
      ],
      "answer": "Zijn verbeteringen overnemen waar hij cijfers bij heeft, en de rest laten staan",
      "why": "Een verbetering die met cijfers te laten zien is maakt de kaart sterker en geeft de manager inspraak. De wachttijd weglaten verbergt het probleem, eerst naar de sponsor gaan neemt zijn inspraak weg en een andere naam verbergt wie er wacht."
    },
    {
      "id": "b10",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Gebruik de kaart als fasepoortakkoord van Measure: sponsor en baaneigenaren tekenen dat dit is hoe het proces nu loopt."
      },
      "kind": "all",
      "q": "Na het meten tekenen de sponsor en de afdelingshoofden één pagina: hiermee zijn ze het eens dat het proces nu zo loopt. Wat staat er op die pagina? Kies alle juiste antwoorden.",
      "options": [
        "De kaart van het huidige proces",
        "Wat de kaart weglaat",
        "De handtekeningen van de sponsor en de afdelingshoofden",
        "De verbeteringen die het team gaat doorvoeren",
        "Een ranglijst van de afdelingen naar wachttijd",
        "De oplossing die de sponsor het liefst heeft"
      ],
      "answers": [
        "De kaart van het huidige proces",
        "Wat de kaart weglaat",
        "De handtekeningen van de sponsor en de afdelingshoofden"
      ],
      "why": "Met de handtekening is iedereen het eens over het startpunt: de kaart, wat die weglaat en wie getekend heeft. Verbeteringen komen pas in latere fasen, en een ranglijst van afdelingen maakt van de kaart een schuldvraag."
    },
    {
      "id": "b11",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Measure zoekt uit wat de waarde van vandaag echt is: de nulmeting, de huidige waarde van de projectmaat, gemeten voordat je iets verandert."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De ___ is de huidige waarde van de projectmaat, gemeten voordat je iets verandert.",
      "accept": [
        "nulmeting"
      ],
      "choices": [
        "nulmeting",
        "streefwaarde",
        "mediaan",
        "projectopdracht",
        "scope"
      ],
      "why": "De nulmeting is de huidige waarde van de projectmaat, gemeten vóór elke verandering. De streefwaarde is waar de projectopdracht naartoe wil."
    },
    {
      id: 'b12',
      topic: 'baseline',
      level: 1,
      source: { lesson: 'pm.measure.baseline', quote: 'Maak het exact met een operationele definitie: wat telt mee, hoe wordt het gemeten, wanneer en uit welke bron.' },
      q: 'Twee planners tellen de orders die vorige maand te laat waren. De ene komt op 42, de andere op 57. Wat ontbreekt er vooral?',
      options: ['Een langere meetperiode, zodat de verschillen tussen de planners uitmiddelen', 'Een streefwaarde in de projectopdracht, zodat ze weten waar ze op sturen', 'Een afspraak wat als te laat telt, hoe je het meet en uit welke bron', 'De mediaan in plaats van het totaal, omdat die minder last heeft van uitschieters'],
      answer: 'Een afspraak wat als te laat telt, hoe je het meet en uit welke bron',
      why: 'Verschillende uitkomsten bij dezelfde orders wijzen op een ontbrekende operationele definitie: wat telt mee, hoe en wanneer meet je, en uit welke bron. Langer meten of anders rekenen helpt niet zolang ze iets anders tellen.',
    },
    {
      "id": "b13",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Een nulmeting meet je zoals je later weer meet, over een periode die lang genoeg is om de normale schommeling te laten zien, niet één goede of slechte week."
      },
      "q": "Je project moet offertes sneller de deur uit krijgen. Voordat je iets verandert, leg je vast hoe lang het nu duurt (de nulmeting). Hoe meet je dat?",
      "options": [
        "Zo nauwkeurig als maar kan, ook als je later op een andere manier gaat meten",
        "Door de proceseigenaar bij de start van het project een schatting te vragen",
        "Over de snelste week, zodat het doel van het project haalbaar lijkt",
        "Op dezelfde manier als je straks na de verandering gaat meten"
      ],
      "answer": "Op dezelfde manier als je straks na de verandering gaat meten",
      "why": "Je resultaat is het verschil tussen voor en na, dus beide moeten op dezelfde manier gemeten zijn. Een schatting of een uitgekozen week kun je niet herhalen, en een betere meting helpt alleen als je die aan het eind ook gebruikt."
    },
    {
      "id": "b14",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "De kolommen: wat precies, met de definitie; bron; wie verzamelt; hoe lang en hoeveel; en hoe vastgelegd, op een turflijst met de hand of als export."
      },
      "kind": "match",
      "q": "Koppel elke kolom van het dataverzamelplan aan wat erin staat.",
      "pairs": [
        [
          "Wat precies",
          "De definitie van de maat"
        ],
        [
          "Bron",
          "Het systeem of formulier waaruit de data komen"
        ],
        [
          "Wie verzamelt",
          "De persoon die het vastlegt"
        ],
        [
          "Hoe vastgelegd",
          "Een turflijst met de hand of een export uit een systeem"
        ]
      ],
      "why": "Eén rij per maat, met de definitie, de bron, de verzamelaar en de manier van vastleggen. Als er een kolom ontbreekt, moeten verzamelaars gokken."
    },
    {
      "id": "b15",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "20 werkdagen met zo’n 10 aanvragen per dag geven 200 records, genoeg voor twee of drie uitsplitsingen, niet voor tien."
      },
      "q": "Je houdt 20 werkdagen lang aanvragen bij: 9 per dag, gelijk verdeeld over 3 soorten. Daarna wil je de soorten vergelijken en elke soort ook nog per 4 regio’s bekijken. Wat zeg je tegen de sponsor?",
      "options": [
        "180 records is genoeg om op willekeurig veel factoren tegelijk te splitsen",
        "60 per type is te weinig om de drie typen met elkaar te vergelijken",
        "Verzamel maar één type, zodat de 180 records goed vergelijkbaar zijn",
        "Zo’n 60 per type is genoeg om te vergelijken; 15 per regio is mager"
      ],
      "answer": "Zo’n 60 per type is genoeg om te vergelijken; 15 per regio is mager",
      "why": "9 × 20 = 180 records, dus zo’n 60 per type: genoeg om de typen te vergelijken. Splits je nog eens naar 4 regio’s, dan heeft elke groep er zo’n 15, te weinig om veel uit af te lezen. Meet langer of splits op minder factoren."
    },
    {
      "id": "b16",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Draai het een dag of twee met de persoon die gaat verzamelen."
      },
      "kind": "order",
      "q": "Zet de stappen voordat een nulmeting van vier weken begint in de goede volgorde.",
      "items": [
        "Schrijf het plan op één pagina met een definitie per maat",
        "Draai het een dag of twee met degene die gaat verzamelen",
        "Herstel de definitie of het formulier waar het niet werkt",
        "Start de vier weken verzamelen"
      ],
      "why": "Je schrijft het plan, test het op echte items, herstelt wat misgaat en begint dan pas. Vier weken data zijn niet over te doen als de turflijst onduidelijk was."
    },
    {
      "id": "b17",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Een drift, een sprong of een eenmalige week, zoals een storing, een vakantie of een storm, maakt er twee nulmetingen van in plaats van één."
      },
      "kind": "best",
      "q": "Je run chart van 24 wekelijkse doorlooptijden toont een mediaan van 8 dagen in week 1 tot 12 en 5 dagen in week 13 tot 24. In week 13 begon een nieuw offertesjabloon en de sponsor wil de nulmeting volgende week laten tekenen. Wat is de beste manier om de nulmeting vast te stellen?",
      "options": [
        "Het als twee nulmetingen behandelen en de weken sinds de verandering als huidige situatie nemen",
        "De 24 weken middelen tot één nulmeting van 6,5 dagen, zodat beide periodes erin zitten",
        "De eerste 12 weken nemen, omdat het projectdoel op die weken is gebaseerd en daarom de norm blijft",
        "Eerst nog vier weken meten om te zien of het niveau van 5 dagen standhoudt"
      ],
      "answer": "Het als twee nulmetingen behandelen en de weken sinds de verandering als huidige situatie nemen",
      "close": "Eerst nog vier weken meten om te zien of het niveau van 5 dagen standhoudt",
      "why": "Een sprong maakt er twee nulmetingen van en het sjabloon verklaart hem, dus de huidige situatie zijn de weken sindsdien. Nog vier weken meten is dichtbij en wint als je niet kunt zeggen of het sjabloon of iets anders de sprong veroorzaakte."
    },
    {
      "id": "b18",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Veel praktijkmensen willen minstens 20 gebeurtenissen in de nulmeting; het is een vuistregel, geen wet."
      },
      "q": "Een fout komt voor bij ongeveer 1 op de 250 items. Je wilt minstens 20 fouten in de nulmeting en de lijn maakt 1.000 items per dag. Welke meetperiode plan je?",
      "options": [
        "Zo’n 5 werkdagen: 5.000 items geven ongeveer 20 fouten",
        "Eén werkdag: 1.000 items is een steekproef die groot genoeg is",
        "Een halve werkdag: 20 fouten vragen maar 500 items",
        "Zo’n 20 werkdagen: één fout per werkdag"
      ],
      "answer": "Zo’n 5 werkdagen: 5.000 items geven ongeveer 20 fouten",
      "why": "Bij 1 op 250 vragen 20 fouten ongeveer 20 × 250 = 5.000 items, en bij 1.000 per dag is dat 5 werkdagen. Eén dag geeft maar zo’n 4 fouten; zeldzame gebeurtenissen vragen veel meer items dan gewone."
    },
    {
      "id": "b19",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Een notitie van één pagina met definitie, periode, bron, bekende problemen en de handtekeningen van sponsor en proceseigenaar beschermt het project en de mensen."
      },
      "kind": "all",
      "q": "Wat hoort op de nulmetingsnotitie van één pagina die sponsor en proceseigenaar tekenen? Kies alle juiste antwoorden.",
      "options": [
        "De definitie van de maat",
        "Bekende problemen en eenmalige weken",
        "De handtekeningen van sponsor en proceseigenaar",
        "Een ranglijst van de planners naar snelheid",
        "De veranderingen die het team als eerste doorvoert"
      ],
      "answers": [
        "De definitie van de maat",
        "Bekende problemen en eenmalige weken",
        "De handtekeningen van sponsor en proceseigenaar"
      ],
      "why": "De notitie bevat de definitie, de periode, de bron, de bekende problemen en de handtekeningen. Ze beschermt mensen, dus een ranglijst van planners hoort er niet op, en veranderingen komen na de nulmeting."
    },
    {
      "id": "b20",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Mensen veranderen wat ze doen als ze weten dat ze bekeken worden: het waarnemingseffect, bekend van de Hawthorne-studies."
      },
      "q": "De sponsor wil twee geobserveerde weken, waarin het team 17% meer aanvragen afsloot dan het systeemgemiddelde, als nulmeting gebruiken. Wat is het sterkste bezwaar?",
      "options": [
        "De waarnemer kende het werk niet goed genoeg om de stappen juist te timen",
        "Mensen werkten anders doordat ze bekeken werden, dus de weken overschatten normaal",
        "Twee weken is korter dan een meetperiode moet zijn om de normale schommeling te tonen",
        "De stopwatchtijden van de nulmeting moeten eerst met het systeem worden vergeleken"
      ],
      "answer": "Mensen werkten anders doordat ze bekeken werden, dus de weken overschatten normaal",
      "why": "Een bekeken week is vaak beter dan normaal, dus de latere winst zou kleiner lijken of worden betwist. De andere punten zijn zwakker: waarnemer en stopwatch zijn te herstellen en de lengte is niet de reden dat deze weken te goed zijn."
    },
    {
      "id": "b41",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Zet bij elke maat het getal, de bron en wie het meet."
      },
      "kind": "all",
      "q": "Je levert een nieuw systeem op. Sponsor en proceseigenaar tekenen vooraf de acceptatiecriteria: de maten waarop ze het na de overgang controleren. Wat zet je bij elke maat? Kies alle juiste antwoorden.",
      "options": [
        "Het getal van de huidige situatie",
        "De bron en de definitie waarmee het gemeten is",
        "Wie het na de overgang meet",
        "Een streefwaarde die beter is dan nu",
        "De verwachte besparing van het nieuwe systeem"
      ],
      "answers": [
        "Het getal van de huidige situatie",
        "De bron en de definitie waarmee het gemeten is",
        "Wie het na de overgang meet"
      ],
      "why": "Bij elke maat staat hoe het nu is, waar dat getal vandaan komt en hoe het geteld is, en wie het straks meet. Zo kun je de meting na de overgang herhalen. Een betere streefwaarde is een verbeterdoel, een besparing hoort in de businesscase."
    },
    {
      "id": "b42",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Is iets niet te meten, zeg dat dan bij de fasepoort: het project wordt dan later getoetst op een afgesproken schatting, niet op een getal dat er nooit was."
      },
      "q": "Een nieuw systeem moet minstens zo snel zijn als de oude werkwijze. Die legt niet vast wanneer werk klaar is, dus hoe lang het nu duurt kun je niet meten. Wat zeg je bij de fasepoort, het beslismoment na het meten?",
      "options": [
        "Dat het project later op een getekende, afgesproken schatting wordt getoetst",
        "Dat Measure is mislukt en het project terug moet naar Define om de opdracht te herzien",
        "Dat de eerste maand van het nieuwe systeem de nulmeting wordt, zodat er toch een getal is",
        "Dat het criterium vervalt, want wat niet te meten is hoeft ook niet te worden aangetoond"
      ],
      "answer": "Dat het project later op een getekende, afgesproken schatting wordt getoetst",
      "why": "Zeg op het beslismoment eerlijk dat het niet te meten is, met een schatting die sponsor en proceseigenaar tekenen. Dan is er later iets om aan te toetsen. Een meting van het nieuwe systeem zegt niets over het oude, en zonder criterium betekent ‘minstens zo goed’ niets."
    },
    {
      "id": "b43",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Staan er na de overgang bij dezelfde doorvoer 150 open, dan is de doorlooptijd 5 weken en dus slechter."
      },
      "q": "De schadedienst heeft 60 openstaande claims en sluit er 20 per week af. Na de overgang naar een nieuw systeem staan er nog steeds 60 open, maar worden er maar 15 per week afgesloten. Het acceptatiecriterium zegt dat de doorlooptijd niet langer mag worden. Wat concludeer je?",
      "options": [
        "De doorlooptijd blijft 3 weken, want het openstaande werk groeide niet",
        "De doorlooptijd gaat van 3 naar 4 weken, dus het criterium wordt gemist",
        "De doorlooptijd daalt, want er worden minder claims per week afgesloten",
        "Nog niets: doorlooptijd verandert pas als het openstaande werk verandert"
      ],
      "answer": "De doorlooptijd gaat van 3 naar 4 weken, dus het criterium wordt gemist",
      "why": "Volgens de wet van Little is doorlooptijd openstaand werk gedeeld door throughput: 60 ÷ 20 = 3 weken ervoor en 60 ÷ 15 = 4 weken erna. De stapel bleef gelijk, maar loopt langzamer leeg, dus de overgang haalt het criterium niet."
    },
    {
      "id": "b44",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Gebruik systeemdata als de definitie overeenkomt met de jouwe en tien items die je controleerde ermee kloppen."
      },
      "kind": "best",
      "q": "In het bedrijfssysteem staat van 18 maanden wanneer elke offerte is verstuurd. Dat wordt alleen pas bij het archiveren ingevoerd, vaak twee dagen later. Zelf opnieuw bijhouden kost een planner drie weken werk. Wat is de beste manier om aan cijfers te komen?",
      "options": [
        "Vier weken lang met de hand nieuwe cijfers bijhouden, met je eigen definitie",
        "De systeemcijfers zo gebruiken en de vertraging noemen in het rapport aan de sponsor",
        "Tien offertes nakijken op te laat invoeren, en de systeemcijfers met die vertraging gebruiken",
        "De systeemcijfers gebruiken en van de datum in het systeem twee dagen aftrekken"
      ],
      "answer": "Tien offertes nakijken op te laat invoeren, en de systeemcijfers met die vertraging gebruiken",
      "close": "Vier weken lang met de hand nieuwe cijfers bijhouden, met je eigen definitie",
      "why": "Tien offertes nakijken kost weinig en laat zien of de vertraging steeds ongeveer even groot is. Dan blijven 18 maanden cijfers bruikbaar. Zelf bijhouden wint als de vertraging sterk schommelt. Zomaar twee dagen aftrekken neemt iets aan wat niemand controleerde."
    },
    {
      "id": "b45",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Markeer eenmalige weken met hun reden en beslis met de proceseigenaar: weglaten met een notitie, tonen met en zonder, of langer meten."
      },
      "q": "Je run chart van 20 weekpunten toont een gelijkmatig niveau, behalve week 7: een storm legde het buitenwerk vier dagen stil en de doorlooptijd was drie keer zo hoog. De proceseigenaar wil week 7 weglaten, de sponsor wil hem laten staan, en de nulmeting wordt volgende week getekend. Wat leg je vast?",
      "options": [
        "Week 7 weglaten, want de proceseigenaar kent het werk het best",
        "Week 7 laten staan, want de sponsor betaalt voor de nulmeting en wil zijn data niet kwijt",
        "Week 7 markeren als eenmalig met de reden en beide versies in de getekende notitie opnemen",
        "Week 7 vervangen door het gemiddelde van week 6 en 8, zodat beiden een glad getal krijgen"
      ],
      "answer": "Week 7 markeren als eenmalig met de reden en beide versies in de getekende notitie opnemen",
      "why": "Met beide versies in de getekende notitie kan niemand aan het eind zeggen dat de nulmeting is gladgestreken, en het besluit blijft zichtbaar. Weglaten of laten staan laat één partij winnen, en gladstrijken verbergt een feit."
    },
    {
      id: 'b21',
      topic: 'flow',
      level: 1,
      source: { lesson: 'pm.measure.flowbasics', quote: 'Throughput is het aantal items dat per periode klaar komt, zoals 30 aanvragen per week.' },
      kind: 'gap',
      q: 'Vul het ontbrekende woord in.',
      text: 'Twee teams zijn per aanvraag even lang bezig, maar het ene levert er veertig per week af en het andere vijfentwintig. Ze verschillen in ___.',
      accept: ['throughput', 'doorvoer'],
      choices: ['throughput', 'doorlooptijd', 'onderhanden werk', 'takttijd', 'bewerkingstijd'],
      why: 'Throughput is wat er per periode klaar komt. Onderhanden werk is wat gestart is en nog niet klaar, en doorlooptijd is hoe lang een item duurt.',
    },
    {
      id: 'b22',
      topic: 'flow',
      level: 1,
      source: { lesson: 'pm.measure.flowbasics', quote: 'Doorlooptijd is de verstreken tijd vanaf het moment dat een item binnenkomt tot het vertrekt.' },
      kind: 'match',
      q: 'Je luistert mee op een hypotheekafdeling. Koppel elke uitspraak aan de flowmaat die erin zit.',
      pairs: [
        ['“Aangevraagd op 2 mei, antwoord verstuurd op 30 mei”', 'Doorlooptijd'],
        ['“Met zo’n dossier zit ik drie kwartier echt te werken”', 'Bewerkingstijd'],
        ['“Er liggen er vanochtend 64 begonnen maar niet af”', 'Onderhanden werk'],
        ['“Van elke tien kan ik er zes zo doorsturen, zonder iets na te vragen”', 'First pass yield'],
      ],
      why: 'Doorlooptijd is van binnenkomst tot vertrek, wachten inbegrepen; bewerkingstijd alleen het echte werk. Onderhanden werk telt de stapel en first pass yield telt hoeveel de eerste keer goed gaat.',
    },
    {
      "id": "b23",
      "topic": "flow",
      "level": 1,
      "variant": "pm.measure.flowbasics#r2",
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "Als 90 van de 100 aanvragen de controle meteen halen, is de FPY van die stap 90%."
      },
      "kind": "mc",
      "q": "Van 200 pakketten bij een inpakbalie gaan er 146 meteen goed weg, worden er 30 aan de balie gecorrigeerd en doorgestuurd, en komen er 24 terug van de koerier en gaan daarna alsnog goed weg. Wat is de first pass yield van het inpakken?",
      "options": [
        "27%",
        "58%",
        "73%",
        "88%"
      ],
      "answer": "73%",
      "why": "Alleen de 146 die meteen goed zijn tellen: 146 ÷ 200 = 73%. 27% is het deel dat herwerk nodig had, bij 58% trek je de gecorrigeerde nog een keer af en bij 88% tel je ze als in één keer goed."
    },
    {
      "id": "b24",
      "topic": "flow",
      "level": 2,
      "variant": "pm.measure.little#r0",
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Met 120 openstaande aanvragen en 30 afgerond per week is de doorlooptijd 120 ÷ 30 = 4 weken."
      },
      "kind": "mc",
      "q": "Een team heeft 100 openstaande aanvragen van type A en maakt er 4 van type A per week af. Van type B staan er 80 open en maakt het er 16 per week af. Hoe lang duurt een aanvraag van type A volgens de wet van Little gemiddeld?",
      "options": [
        "5 weken",
        "9 weken",
        "25 weken",
        "45 weken"
      ],
      "answer": "25 weken",
      "why": "Open en afgerond moeten dezelfde items tellen: 100 ÷ 4 = 25 weken. 5 weken is type B, 9 weken haalt de twee typen door elkaar (180 ÷ 20) en bij 45 weken deel je alle openstaande aanvragen door het tempo van type A."
    },
    {
      "id": "b25",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Stappen van 95%, 90% en 98% geven 0,95 × 0,90 × 0,98 = 0,838, dus 83,8%: zo’n 16 van de 100 items heeft ergens herwerk nodig."
      },
      "q": "Een teamleider meldt: “Onze drie stappen laten 96%, 92% en 90% van hun items de eerste keer goed door, dus zo’n 93% van de items komt er zonder herwerk door.” Wat antwoord je?",
      "options": [
        "Dat klopt: het ketenrendement is het gemiddelde van de stappen",
        "Neem de laagste stap: 90% gaat in één keer goed door de drie stappen",
        "Dat is het gemiddelde; vermenigvuldigd komt maar zo’n 80% schoon door",
        "Neem de hoogste stap: 96% komt erdoor, want ieder item passeert die stap"
      ],
      "answer": "Dat is het gemiddelde; vermenigvuldigd komt maar zo’n 80% schoon door",
      "why": "Het ketenrendement vermenigvuldigt de first pass yields: 0,96 × 0,92 × 0,90 ≈ 0,79, dus zo’n 80%. Middelen verbergt dat een item elke stap moet halen; ongeveer 1 op de 5 items heeft ergens herwerk nodig."
    },
    {
      "id": "b26",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Procesefficiëntie (PCE) is bewerkingstijd ÷ doorlooptijd."
      },
      "q": "Een aanvraagtype heeft een procesefficiëntie van 5%. Wat leert de sponsor daarvan?",
      "options": [
        "Dat 5% van de items de stappen de eerste keer goed doorloopt",
        "Dat het team per week 5% van zijn openstaande aanvragen afrondt",
        "Dat er in 5% van de tijd gewerkt wordt en de rest wachten is",
        "Dat 5% van de tijd van de planners aan herwerk verloren gaat"
      ],
      "answer": "Dat er in 5% van de tijd gewerkt wordt en de rest wachten is",
      "why": "PCE is bewerkingstijd gedeeld door doorlooptijd, dus 5% betekent dat er maar in 5% van de tijd gewerkt wordt. Items die in één keer goed gaan horen bij het ketenrendement; afgeronde aanvragen per week en tijd aan herwerk meten PCE ook niet."
    },
    {
      "id": "b27",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "Een tegenmaat is wat slechter kan worden door de verandering, zoals het aandeel offertes dat na verzending is herzien."
      },
      "kind": "all",
      "q": "Je project wil dat de servicedesk klanten sneller terugbelt. Je wilt ook bewaken dat er door die verandering niets anders slechter wordt. Welke cijfers houd je daarvoor in de gaten? Kies alle juiste antwoorden.",
      "options": [
        "Het aandeel klanten dat voor hetzelfde probleem opnieuw moet bellen",
        "De overuren van de medewerkers van de servicedesk",
        "Het aandeel klachten van klanten over het gegeven advies",
        "Het aandeel terugbelverzoeken dat binnen 4 werkuur is afgehandeld",
        "Het % gesprekken dat met een compleet klantnummer is vastgelegd",
        "Het aantal terugbelverzoeken dat per dag binnenkomt"
      ],
      "answers": [
        "Het aandeel klanten dat voor hetzelfde probleem opnieuw moet bellen",
        "De overuren van de medewerkers van de servicedesk",
        "Het aandeel klachten van klanten over het gegeven advies"
      ],
      "why": "Cijfers die bewaken wat slechter kan worden heten tegenmaten: klanten die opnieuw bellen, overuren en klachten over het advies. Het aandeel binnen 4 uur is het doel zelf, een compleet klantnummer een processtap en het aantal verzoeken is de drukte."
    },
    {
      "id": "b28",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "Met 20 offertes gesorteerd van laag naar hoog is het 85e percentiel de 17e waarde (0,85 × 20 = 17, de nearest-rank-methode)."
      },
      "q": "De sponsor wil klanten een offertetijd beloven die in 85% van de gevallen gehaald wordt. Je sorteert 60 gemeten offertetijden van kort naar lang, geen twee zijn gelijk. Het 85e percentiel is de 51e: 14 werkdagen. Wat kun je de sponsor vertellen?",
      "options": [
        "51 van de 60 offertes duurden langer dan 14 werkdagen",
        "85% van de offertes duurde op de dag af 14 werkdagen",
        "De gemiddelde offertetijd van de 60 is 14 werkdagen",
        "9 van de 60 offertes, 15%, duurden langer dan 14 werkdagen"
      ],
      "answer": "9 van de 60 offertes, 15%, duurden langer dan 14 werkdagen",
      "why": "Na de 51e komen er nog 9 offertes, want 60 min 51 is 9. Dat zijn de 15% die langer duurden dan 14 werkdagen. Een percentiel zegt niets over het gemiddelde of over één precieze duur."
    },
    {
      "id": "b29",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "Bij constante throughput zegt de wet van Little dat een kortere doorlooptijd het onderhanden werk met hetzelfde aandeel verkleint, en de voorraad die je niet meer houdt is eenmalig vrijgekomen geld."
      },
      "q": "Een factuurteam rondt 40 facturen per dag af, en elke factuur die nog openstaat houdt 150 euro vast. Een project brengt de doorlooptijd van 10 naar 7 dagen, met evenveel facturen per dag. Welke opbrengst spreek je af met de controller?",
      "options": [
        "18.000 euro die één keer vrijkomt, doordat er 120 facturen minder openstaan",
        "18.000 euro besparing per jaar, doordat er 120 facturen minder openstaan",
        "60.000 euro die één keer vrijkomt, doordat de 400 open facturen betaald worden",
        "6.000 euro die één keer vrijkomt: 40 facturen per dag van 150 euro per stuk"
      ],
      "answer": "18.000 euro die één keer vrijkomt, doordat er 120 facturen minder openstaan",
      "why": "Eerst staan er 40 × 10 = 400 facturen open, daarna 40 × 7 = 280. Die 120 minder zijn samen 18.000 euro, en dat geld komt één keer vrij. Per jaar win je alleen wat dat geld anders aan rente kost."
    },
    {
      "id": "b30",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "Vragen aan finance en sponsor: “Welke van deze effecten accepteer je als besparing?”, “Tegen welk tarief waardeer je vastgelegd kapitaal?”, “Wie tekent de waarde van de voorraad?” en “Welke KPI van welke afdeling kan dit getal schaden?” Schrijf de antwoorden op de pagina voor de fasepoort naast de nulmeting, getekend door de controller."
      },
      "q": "Door je project ligt er straks minder op voorraad, en de sponsor wil dat als besparing opvoeren. Wat vraag je eerst aan de controller, voordat je de nulmeting definitief vastlegt?",
      "options": [
        "Hoeveel extra planners het project volgend kwartaal mag aannemen om de doorlooptijd te halen",
        "Of het project de besparingen in het eigen budget mag houden",
        "Of de belofte aan de klant met een dag verlengd mag worden",
        "Wat telt als besparing, en tegen welk percentage reken je geld dat in voorraad vastzit"
      ],
      "answer": "Wat telt als besparing, en tegen welk percentage reken je geld dat in voorraad vastzit",
      "why": "De controller beslist wat als besparing telt en wat geld dat in voorraad vastzit waard is. Spreek dat af voordat de nulmeting vastligt, anders komt er later ruzie over het bedrag. De andere vragen komen later of zijn voor anderen."
    },
    {
      id: 'b31',
      topic: 'trust',
      level: 1,
      source: { lesson: 'pm.measure.trust', quote: 'Data kunnen liegen door hoe en wanneer mensen boeken; volg tien records terug naar wat echt gebeurde voordat je erop bouwt.' },
      kind: 'gap',
      q: 'Vul het ontbrekende woord in.',
      text: 'Een leidinggevende wil de wachttijden uit het systeem eerst een week laten opschonen. Jij stelt voor er tien ___ uit te pakken en bij de behandelaars na te vragen hoe het ging.',
      accept: ['records', 'items'],
      choices: ['records', 'leveranciers', 'planners', 'systemen', 'gemiddelden'],
      why: 'Je neemt tien records uit de data en volgt ze terug naar de mensen of de documenten. Dat vertelt je meer dan een week data opschonen.',
    },
    {
      "id": "b32",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Typische manieren waarop data misgaan: handmatige boekingen die later of in bulk gebeuren; een status die aan het eind van de dag of week wordt gezet in plaats van als het werk klaar was; een definitie die veranderde met een nieuw systeem of een nieuwe manager; ontbrekende records, zoals werk buiten het systeem; een redencode die gekozen wordt omdat hij bovenaan de lijst staat."
      },
      "kind": "match",
      "q": "Koppel elke manier waarop data fout gaan aan het teken dat je zou zien.",
      "pairs": [
        [
          "Handmatig boeken in bulk",
          "Tientallen aanvragen krijgen “verstuurd” om 17:00 op één vrijdag"
        ],
        [
          "Een definitie die met een nieuw systeem veranderde",
          "De getallen springen op de dag van de overstap"
        ],
        [
          "Werk buiten het systeem",
          "Afgeronde items zonder record"
        ],
        [
          "Een redencode die bovenaan de lijst staat",
          "Eén code op veel meer records dan een controle met de hand rechtvaardigt"
        ]
      ],
      "why": "Elke manier laat zijn eigen spoor na: dezelfde tijdstippen, een sprong bij een overstap, ontbrekende records en een code die zonder reden domineert. Een terugvolgcontrole vindt ze."
    },
    {
      "id": "b33",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Wijzen ze allemaal één kant op, zoals een sluitdatum die te laat is gezet, corrigeer dan of neem een ander veld."
      },
      "q": "Je hebt tien records teruggevolgd en elke fout ligt in dezelfde richting: de afsluitdatum staat te laat. Wat doe je?",
      "options": [
        "Corrigeren voor de verschuiving, of een veld gebruiken dat de echte datum bevat",
        "De fouten als toevallig noteren en doorgaan met de systeemdata zoals die is, ongewijzigd",
        "De tien records verwijderen en de rest van de data gebruiken zoals die is",
        "Het systeemgemiddelde rapporteren en een voetnoot over de data toevoegen"
      ],
      "answer": "Corrigeren voor de verschuiving, of een veld gebruiken dat de echte datum bevat",
      "why": "Fouten die allemaal één kant op wijzen zijn niet toevallig, dus corrigeer je ervoor of neem je een ander veld. Ze als toeval noteren, de steekproef verwijderen of een voetnoot laat de nulmeting te mooi."
    },
    {
      "id": "b34",
      "topic": "trust",
      "level": 2,
      "variant": "pm.measure.agree#r1",
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Tel de overeenstemming: 17 van de 20 gelijk is 85%."
      },
      "kind": "mc",
      "q": "Twee inspecteurs beoordelen foto’s van beschadigde pakketten als licht of zwaar. Eerst geven ze bij 31 van de 50 foto’s hetzelfde oordeel. Na het aanscherpen van de definities zijn ze het bij 44 van de 50 nieuwe foto’s eens. Met hoeveel procentpunt is de overeenstemming gestegen?",
      "options": [
        "13 procentpunt",
        "26 procentpunt",
        "42 procentpunt",
        "88 procentpunt"
      ],
      "answer": "26 procentpunt",
      "why": "31 ÷ 50 = 62% en 44 ÷ 50 = 88%, een stijging van 26 procentpunt. 13 telt de extra foto’s, 42 is de relatieve toename en 88 is het nieuwe niveau, niet de stijging."
    },
    {
      "id": "b35",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Scherp de definitie aan met een voorbeeld per code en een regel voor grensgevallen, laat codes weg die niemand gebruikt en voeg “overig” toe met een notitie."
      },
      "kind": "order",
      "q": "Zet de stappen van het controleren of mensen dezelfde codes gebruiken in de goede volgorde.",
      "items": [
        "Laat twee of drie mensen dezelfde 20 items indelen zonder te overleggen",
        "Tel hoe vaak ze dezelfde code geven",
        "Kijk naar de items waar ze verschillen en scherp de definities aan",
        "Test opnieuw met nieuwe items"
      ],
      "why": "Eerst de indeling, dan de telling, dan de items waar ze verschillen en de scherpere definities. De nieuwe test met nieuwe items laat zien of het geholpen heeft."
    },
    {
      "id": "b36",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Geven twee mensen verschillende codes aan hetzelfde item, dan zeggen de data meer over de mensen dan over het proces."
      },
      "q": "Twee planners geven in 8 van de 20 gevallen verschillende vertragingscodes aan dezelfde aanvraag. Waarom is dat belangrijk voor de analyse?",
      "options": [
        "De codes zeggen meer over wie ze koos dan over het proces",
        "De planners hebben meer tijd per aanvraag nodig om zorgvuldig een code te kiezen",
        "Twintig aanvragen zijn te weinig om hier iets over vertragingen te zeggen",
        "De codes zijn in grote lijnen goed; de 8 afwijkende aanvragen moeten nog eens bekeken worden"
      ],
      "answer": "De codes zeggen meer over wie ze koos dan over het proces",
      "why": "Als twee mensen hetzelfde item verschillend coderen, beschrijft de data de mensen en niet het proces. Een pareto op die codes stuurt je naar de verkeerde oorzaak. Alleen de 8 opnieuw bekijken laat de onduidelijke codes staan voor elke volgende aanvraag."
    },
    {
      "id": "b37",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "Met 40 offertes en 75% binnen kan het echte aandeel overal tussen ongeveer 62% en 88% liggen."
      },
      "kind": "best",
      "q": "Van 40 offertes waren er 34 binnen 10 werkdagen klaar. Het proces is stabiel en het doel is dat 95% binnen 10 dagen klaar is. Wat is de beste uitspraak voor de directie?",
      "options": [
        "De meeste offertes zijn op tijd, dus het proces kan de eis goed aan en er valt weinig te winnen",
        "De procesgeschiktheid (Cpk) is 1,0, dus het proces voldoet aan de eis van 10 dagen",
        "Ongeveer 85% haalt het, tegen een doel van 95%; bij 40 offertes kan dat enkele punten schelen",
        "Ongeveer 85% haalt het, tegen een doel van 95%, met het sigmaniveau erbij als vertaling"
      ],
      "answer": "Ongeveer 85% haalt het, tegen een doel van 95%; bij 40 offertes kan dat enkele punten schelen",
      "close": "Ongeveer 85% haalt het, tegen een doel van 95%, met het sigmaniveau erbij als vertaling",
      "why": "Een percentage begrijpt de directie meteen, en bij 40 offertes hoort erbij dat het echte aandeel hoger of lager kan liggen. Het sigmaniveau erbij wint als de directie alleen daarmee werkt, maar ook dan noem je die onzekerheid."
    },
    {
      "id": "b38",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "Zijn 30 van de 40 offertes binnen, dan is dat 75%, dus 25% defecten: 250.000 per miljoen."
      },
      "q": "Een nulmeting van 250 schadebeslissingen laat 40.000 defecten per miljoen kansen zien ten opzichte van de eis van een beslissing binnen 5 werkdagen. Wat vertelt deze nulmeting je?",
      "options": [
        "40 van de 250 beslissingen waren te laat, dat is 16%",
        "4% van de beslissingen was te laat: 10 van de 250",
        "0,4% van de beslissingen was te laat: 1 van de 250",
        "96% van de beslissingen was te laat volgens de eis"
      ],
      "answer": "4% van de beslissingen was te laat: 10 van de 250",
      "why": "40.000 per miljoen is 4%, en 4% van 250 is 10 te late beslissingen. DPMO is het aandeel dat de eis mist, omgerekend naar een miljoen; de andere 96% was op tijd."
    },
    {
      "id": "b39",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Weeg wat een verkeerde beslissing kost tegen de kosten van de studie."
      },
      "q": "Je project wil 300.000 euro investeren, omdat een meter een klein verschil laat zien. Nagaan of de meter dat verschil wel betrouwbaar meet, kost twee dagen van de productielijn. Wat maakt die controle de moeite waard?",
      "options": [
        "De meter is meer dan twaalf maanden niet gekalibreerd, dus die is achterstallig",
        "De cijfers komen van een leverancier buiten het bedrijf, niet van eigen mensen",
        "De sponsor vraagt eerst om een grondige aanpak voordat hij met de investering instemt",
        "Een verkeerde beslissing kost veel meer dan de controle, en het verschil is klein"
      ],
      "answer": "Een verkeerde beslissing kost veel meer dan de controle, en het verschil is klein",
      "why": "Je weegt wat een verkeerde beslissing kost tegen wat de controle kost. Bij een grote investering op een klein verschil is die controle snel terugverdiend. Een late kalibratie, de herkomst of de wens van de sponsor beantwoorden dat niet."
    },
    {
      "id": "b40",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Houd een audit trail bij zodat de eindclaim overeind blijft: waar elk getal vandaan kwam, wie het controleerde, welke versie en wat er gecorrigeerd is."
      },
      "kind": "all",
      "q": "Wat hoort in een audit trail voor een getal uit de nulmeting? Kies alle juiste antwoorden.",
      "options": [
        "Waar het getal vandaan kwam",
        "Wie het controleerde",
        "Wat er gecorrigeerd is",
        "Een ranglijst van de mensen die de getallen maakten",
        "De oplossingen die het project gaat testen"
      ],
      "answers": [
        "Waar het getal vandaan kwam",
        "Wie het controleerde",
        "Wat er gecorrigeerd is"
      ],
      "why": "De trail laat zien waar elk getal vandaan kwam, wie het controleerde, welke versie het is en wat er gecorrigeerd is, zodat een sceptisch iemand het kan volgen. Ranglijsten van mensen en oplossingen horen er niet bij."
    }
  ],
};

export default {
 "lessons": [
  {
   "id": "perf.variation.normal",
   "gist": "Een cijfer beweegt elke week, ook als niemand iets verandert; zet de weken op een rij voor je over de laatste praat.",
   "title": "Elk cijfer beweegt",
   "pre": [
    {
     "q": "Een ploeg verandert drie weken lang niets aan haar werkwijze. Wat verwacht je van het aantal klachten per week?",
     "options": [
      "Het daalt langzaam, omdat de ploeg meer ervaring krijgt",
      "Het aantal blijft gelijk, want de werkwijze is niet veranderd",
      "Het gaat op en neer, ook zonder dat iemand iets doet",
      "Het verandert pas als er een nieuwe klant bij komt"
     ],
     "answer": "Het gaat op en neer, ook zonder dat iemand iets doet",
     "why": "Ook gelijk werk geeft wisselende uitkomsten: de ene week belt een klant meer, de andere niet. Een cijfer staat bijna nooit stil."
    }
   ],
   "parts": [
    {
     "id": "move",
     "title": "Elke week anders",
     "teach": [
      "Een weekcijfer is bijna nooit twee weken hetzelfde. Er valt een zieke uit, een levering komt later, een klus blijkt lastiger. Niemand heeft de werkwijze veranderd en toch is het cijfer anders."
     ],
     "why": [
      "Als je dit weet, schrik je niet van elk verschil. Je vraagt eerst of het meer is dan wat dit cijfer normaal doet."
     ],
     "simpler": [
      "Denk aan je reistijd naar het werk. Je rijdt elke dag dezelfde weg, en toch ben je de ene dag sneller dan de andere. Daar hoeft niets aan de hand te zijn."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "words",
     "title": "Ruis en signaal",
     "model": {
      "id": "perf.variation.normal.words",
      "after": 0
     },
     "teach": [
      "Het gewone op en neer van een cijfer heet ruis. Het komt uit veel kleine dingen die er altijd zijn.\n\nEen signaal is een verandering die groter of anders is dan die gewone ruis. Er is dan iets gebeurd, en het loont om te gaan kijken."
     ],
     "why": [
      "Met twee woorden kun je zeggen wat je ziet. Ruis vraagt geen verklaring per week; een signaal vraagt dat iemand in het werk gaat kijken."
     ],
     "simpler": [
      "Denk aan de ruis van een radio. Het gesis is er altijd. Pas als je door het gesis heen een stem hoort, is er iets om naar te luisteren."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "row",
     "title": "Eerst de rij, dan de week",
     "teach": [
      "Zet de weken op een rij, in de volgorde van de tijd, voor je iets over de laatste week zegt. In een rij zie je welke waarden gewoon zijn voor dit cijfer. Eén getal, of twee getallen naast elkaar, laat dat niet zien."
     ],
     "why": [
      "Zonder de rij is elk verschil met vorige week even groot. Met de rij zie je of zo’n verschil vaker voorkomt."
     ],
     "simpler": [
      "Denk aan de lengte van een kind. Eén keer meten zegt weinig. Met de streepjes op de deurpost van een paar jaar zie je of het nu echt hard groeit."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "example",
     "title": "Een voorbeeld: levering op tijd",
     "teach": [
      "Lees de grafiek zo: van links naar rechts loopt de tijd, elk punt is één week. Het percentage levering op tijd, dus het deel van de orders dat op de beloofde dag aankwam, staat omhoog. De as begint bij 70, niet bij nul. De ring wijst deze week aan."
     ],
     "why": [
      "Bovenaan zie je wat een overleg vaak ziet: één getal. Onderaan zie je dezelfde week met alles wat eraan voorafging."
     ],
     "simpler": [
      "De twee plaatjes tonen dezelfde week. Boven zonder geschiedenis, onder met twintig weken erbij. Alleen onder kun je zien of het getal van deze week bijzonder is."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. De plantmanager zegt: “Vorige week 86, deze week 83. Wat is er misgegaan?” Je zet twintig weken op een rij. De levering op tijd ligt tussen 82 en 88 procent. In vier eerdere weken was het 83 of lager. 83 is dus niet nieuw voor deze fabriek. Je kunt eerlijk zeggen: ik zie nog niets ongewoons."
     },
     "pictures": [
      {
       "id": "perf.variation.normal.row",
       "alt": "Boven staat alleen week 20 met 83 procent; onder staat dezelfde week als laatste van twintig weken die tussen 82 en 88 liggen."
      }
     ],
     "ask": [
      "r4",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Drie procent gezakt. Wie legt mij dat uit?”",
   "recall": [
    {
     "q": "In een magazijn is de werkwijze al een half jaar gelijk. Het aantal verkeerd gepakte orders was vorige week 9 en nu 12. Wat kun je zeggen?",
     "options": [
      "Zo’n verschil kan gewone ruis zijn; bekijk eerst meer weken",
      "Er is iets veranderd, want het aantal is met een derde gestegen",
      "Er is niets veranderd, want de werkwijze is gelijk gebleven",
      "De ploeg pakt de orders minder zorgvuldig en moet worden aangesproken"
     ],
     "answer": "Zo’n verschil kan gewone ruis zijn; bekijk eerst meer weken",
     "why": "Uit twee getallen weet je niet hoeveel dit cijfer normaal beweegt. Ook een gelijke werkwijze sluit niet uit dat er iets anders is gebeurd, dus je kijkt naar de weken op volgorde."
    },
    {
     "kind": "all",
     "q": "Welke van deze uitspraken gaan over ruis? Kies alle juiste antwoorden.",
     "options": [
      "Een week iets lager, zoals vaker in de afgelopen maanden",
      "De doorlooptijd is na de verhuizing blijvend twee keer zo lang",
      "Een paar klachten meer of minder dan vorige week, zoals gebruikelijk",
      "Sinds de nieuwe leverancier komen er veel meer delen te laat binnen"
     ],
     "answers": [
      "Een week iets lager, zoals vaker in de afgelopen maanden",
      "Een paar klachten meer of minder dan vorige week, zoals gebruikelijk"
     ],
     "why": "Ruis is het gewone op en neer. Een blijvende sprong na een gebeurtenis, zoals een verhuizing of een nieuwe leverancier, is iets anders en vraagt om kijken."
    },
    {
     "kind": "order",
     "q": "Een manager belt dat het cijfer van vorige week slecht was. Je wilt nagaan of dat ongewoon is. Zet je stappen in de juiste volgorde.",
     "items": [
      "Vraag de weekwaarden van de afgelopen maanden op",
      "Zet die waarden in een grafiek, in de volgorde van de tijd",
      "Vergelijk in die grafiek de laatste week met de weken ervoor",
      "Zeg tegen de manager of je iets ongewoons ziet"
     ],
     "why": "Zonder de waarden is er geen grafiek, en zonder grafiek valt er niets te vergelijken. Pas na het vergelijken heb je iets te zeggen."
    },
    {
     "q": "Een manager vergelijkt het cijfer van deze week met dat van vorige week en schrikt. Waarom zegt die vergelijking op zichzelf te weinig?",
     "options": [
      "Omdat je het doel dan niet meer kunt gebruiken om te sturen",
      "Omdat vorige week meestal slechter is gemeten dan deze week",
      "Omdat een manager zulke kleine verschillen toch niet belangrijk vindt",
      "Omdat twee getallen niet laten zien hoeveel het cijfer gewoonlijk beweegt"
     ],
     "answer": "Omdat twee getallen niet laten zien hoeveel het cijfer gewoonlijk beweegt",
     "why": "Het verschil tussen twee weken krijgt pas betekenis naast de verschillen die je eerder zag."
    },
    {
     "q": "Van een cijfer lagen de laatste twintig weken tussen 40 en 55. Deze week is het 42, vorige week 52. Wat zeg je?",
     "options": [
      "Tien punten lager is veel, dus er is zeker iets misgegaan",
      "Tien punten lager, maar 42 past nog in wat dit cijfer doet",
      "Het doel telt, dus de rij van twintig weken doet er niet toe",
      "Lager dan vorige week, dus de ploeg moet het uitleggen"
     ],
     "answer": "Tien punten lager, maar 42 past nog in wat dit cijfer doet",
     "why": "De weken ervoor laten zien dat waarden rond 42 gewoon voorkomen. Een groot verschil met vorige week is dan nog geen teken dat er iets is veranderd."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je bekijkt een cijfer dat elke week wordt gemeten. Koppel elk woord aan wat het betekent.",
     "pairs": [
      [
       "Ruis",
       "Het gewone op en neer van een cijfer"
      ],
      [
       "Signaal",
       "Een verandering die niet past bij het gewone op en neer"
      ],
      [
       "De rij",
       "De waarden van de weken, op volgorde van tijd"
      ]
     ],
     "why": "Ruis is er altijd en vraagt niets. Bij een signaal ga je kijken wat er is gebeurd. De rij weken heb je nodig om te zien welke van de twee je hebt."
    },
    {
     "kind": "best",
     "q": "Een teamleider vraagt: “Deze week 83, vorige week 86. Moet ik actie nemen?” Wat is het beste eerste antwoord?",
     "options": [
      "“Laat me eerst een paar maanden op een rij zetten.”",
      "“Ja, drie punten lager is te veel om te laten liggen.”",
      "“Nee, een paar procent verschil is gewoon toeval.”",
      "“Dat hangt af van wie er die week aan het werk was.”"
     ],
     "answer": "“Laat me eerst een paar maanden op een rij zetten.”",
     "close": "“Nee, een paar procent verschil is gewoon toeval.”",
     "why": "Zonder de maanden ervoor weet je niet of dit gewoon is. Ja of nee zeggen op twee getallen is gokken, en een naam zoeken slaat die vraag over."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. In het maandagoverleg zegt de plantmanager: “Vorige week 86 procent op tijd, nu 83. Ik wil vandaag horen wat er mis is.” Je hebt de twintig weken bij je: ze liggen tussen 82 en 88.",
    "ask": "Wat zeg je?",
    "model": "Ik snap de zorg. Kijk even naar deze twintig weken: ze liggen tussen 82 en 88. In vier eerdere weken stond het op 83 of lager. Ik zie nu nog niets ongewoons. Ik stel voor dat we de weken blijven bijhouden, en dat ik meteen ga kijken als het uit dat gebied zakt.",
    "rubric": [
     "Laat de rij zien in plaats van twee getallen",
     "Zegt in gewone woorden dat niets ongewoons te zien is",
     "Spreekt af wat er gebeurt als het wel anders wordt"
    ],
    "pushback": {
     "lines": [
      "Zeg je dat drie procent niet uitmaakt?",
      "Ik moet straks aan de directie uitleggen wat we eraan doen."
     ],
     "model": "Het maakt uit als het een verandering is, en dat zie ik nu niet. Wil je dat het hoger wordt dan het gewoonlijk is, dan is dat een verbetering van het hele proces, niet van deze week. Aan de directie kun je zeggen: we hebben gekeken, dit valt binnen wat we gewend zijn.",
     "rubric": [
      "Neemt de zorg over de directie serieus",
      "Scheidt deze week van het niveau dat beter moet",
      "Geeft een zin die de manager kan gebruiken"
     ]
    }
   },
   "sayIt": "Leg in 30 seconden uit waarom je eerst de weken op een rij zet voor je over de laatste praat.",
   "terms": [
    {
     "term": "Ruis",
     "def": "Het gewone op en neer van een cijfer, uit kleine dingen die er altijd zijn."
    },
    {
     "term": "Signaal",
     "def": "Een verandering die groter of anders is dan de gewone ruis."
    },
    {
     "term": "Levering op tijd",
     "def": "Het deel van de orders dat op de beloofde dag aankwam."
    }
   ]
  },
  {
   "id": "perf.variation.readchart",
   "gist": "Lees een grafiek met grenzen op twee dingen: een punt buiten de grenzen, of acht weken op rij aan één kant.",
   "title": "Een grafiek met grenzen lezen",
   "pre": [
    {
     "q": "Je wilt in een grafiek laten zien hoe ver een weekcijfer normaal op en neer gaat. Waar haal je die grenzen vandaan?",
     "options": [
      "Uit het doel dat dit jaar voor dit cijfer geldt",
      "Uit wat de klant minstens van ons verwacht",
      "Uit de weken die dit cijfer al achter de rug heeft",
      "Uit de beste weken van de laatste twaalf maanden"
     ],
     "answer": "Uit de weken die dit cijfer al achter de rug heeft",
     "why": "De grenzen komen uit de eigen weken van het cijfer, goede en slechte. Ze zeggen wat het gewoonlijk doet, niet wat iemand wil."
    }
   ],
   "parts": [
    {
     "id": "lines",
     "title": "De lijn en de twee grenzen",
     "teach": [
      "Lees de grafiek zo. De lange streepjeslijn is het gemiddelde van de eerste twaalf weken, ongeveer 85. De twee stippellijnen zijn de bovengrens, ongeveer 93, en de ondergrens, ongeveer 77. Tussen de grenzen ligt de gewone ruis. Elk punt is een week levering op tijd; de as begint bij 70, niet bij nul.",
      "De grenzen komen uit de eerste twaalf weken. Zo zie je hoe het cijfer normaal beweegt, en houd je de latere weken daartegen. Twaalf weken is weinig, dus het zijn voorlopige grenzen. Zo’n twintig weken, als die er zijn, is beter."
     ],
     "why": [
      "Als je weet waar de lijnen vandaan komen, weet je dat ze geen doel en geen wens zijn.",
      "Voorlopig wil zeggen: bruikbaar om mee te beginnen, en met meer weken opnieuw te laten uitrekenen."
     ],
     "simpler": [
      "Denk aan de vangrails van een weg. De auto slingert een beetje, en dat is normaal. Pas als hij de rail raakt, is er iets aan de hand.",
      "Denk aan een nieuwe weegschaal. Na een paar metingen weet je ongeveer hoe ze wiebelt, maar met veel meer metingen weet je het zekerder."
     ],
     "pictures": [
      {
       "id": "perf.variation.readchart.noise",
       "alt": "Twintig weken levering op tijd met het gemiddelde op 85 en grenzen op 93 en 77. Alle punten liggen tussen de grenzen."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "rules",
     "title": "Twee regels voor een signaal",
     "model": {
      "id": "perf.variation.readchart.rules",
      "after": 1
     },
     "teach": [
      "Regel één: een punt buiten de grenzen is een signaal. Hieronder, in de bovenste grafiek, ligt week 17 onder de ondergrens, met een ring en de woorden “buiten de grenzen”. Er is die week waarschijnlijk iets gebeurd dat niet bij het gewone werk hoort.",
      "Regel twee: acht weken op rij aan dezelfde kant van het gemiddelde is ook een signaal, ook binnen de grenzen. In de onderste grafiek liggen week 13 tot en met 20 erboven: het haakje “acht boven het gemiddelde”. Sommige fabrieken nemen zeven of negen; volg de regel van de fabriek.\n\nEen verloopgrafiek (run chart) is een andere grafiek: zonder grenzen, en met de mediaan, de middelste waarde, als middellijn. Daar telt een reeks vaak al vanaf zes. Zie “Data in beeld: turflijst, pareto en verloopgrafiek”."
     ],
     "why": [
      "Een stabiel proces komt zelden buiten de grenzen. Gebeurt het toch, dan zit er waarschijnlijk iets bijzonders achter.",
      "Acht weken toevallig aan dezelfde kant is onwaarschijnlijk. Wie de regel van de klant kent, voorkomt discussie over dezelfde grafiek."
     ],
     "simpler": [
      "Denk aan je reistijd: die is meestal tussen de twintig en dertig minuten. Duurt het een keer een uur, dan is er vast iets gebeurd, zoals een ongeluk op de weg.",
      "Denk aan een muntje dat acht keer achter elkaar op kop valt. Elk kopje is gewoon, maar acht op een rij doet je het muntje eens goed bekijken."
     ],
     "pictures": [
      {
       "id": "perf.variation.readchart.signals",
       "alt": "Twee grafieken met dezelfde lijnen: in de bovenste ligt week 17 onder de ondergrens, in de onderste liggen week 13 tot en met 20 boven het gemiddelde."
      }
     ],
     "ask": [
      "r1",
      "r2",
      "c0"
     ]
    },
    {
     "id": "request",
     "title": "Zo vraag je de grafiek aan",
     "teach": [
      "De meeste klanten hebben zo’n grafiek niet. Een kwaliteitsingenieur of data-analist kan hem maken. Vraag om een XmR-kaart, ook wel I-MR-kaart genoemd: de weekwaarden op volgorde, minstens zo’n twintig als ze er zijn, met grenzen uit het bewegend bereik (het verschil van week tot week). Vraag ook uit welke weken de grenzen komen."
     ],
     "why": [
      "Wie precies vraagt, krijgt een grafiek waarmee je kunt werken. Zelf hoef je de grenzen niet uit te rekenen."
     ],
     "simpler": [
      "Denk aan een foto bij een verzekering. Je zegt niet alleen “maak een foto”, maar ook van welke kant, wanneer en hoeveel. Dan krijg je iets bruikbaars."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Je mailt de analist: “Kun je van levering op tijd een XmR-kaart maken: de laatste twintig weken op volgorde, met grenzen uit het bewegend bereik? Noem erbij uit welke weken de grenzen komen. Zijn er minder weken, schrijf dan dat ze voorlopig zijn.”"
     },
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "sentence",
     "title": "Zeg het in één zin",
     "teach": [
      "Sluit af met één zin die iedereen begrijpt. Geen signaal: “Levering op tijd schommelt zoals altijd, ik zie geen signaal.” Wel: “Week 17 ligt onder de ondergrens, dat is een signaal.” Of: “Acht weken liggen boven het gemiddelde, er is iets verschoven.” Zeg erbij of de grenzen voorlopig zijn."
     ],
     "why": [
      "Een manager onthoudt één zin, niet een grafiek met uitleg. De zin noemt wat je zag, zodat iedereen het kan nakijken."
     ],
     "simpler": [
      "Denk aan het weerbericht. De weerman laat geen getallen regenen maar zegt: morgen droog, donderdag kans op buien. Zo kort mag jouw zin ook zijn."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Is dat rood nu erg, of is het gewoon een weekje?”",
   "recall": [
    {
     "q": "Een grafiek van de levering op tijd van een fabriek heeft berekende grenzen op 77 en 93 procent. Deze week staat op 79. De weken ervoor lagen soms boven en soms onder het gemiddelde. Wat lees je: is er een signaal, een echte verandering?",
     "options": [
      "Niets, want de grenzen zijn pas na een jaar te vertrouwen",
      "Een signaal, want 79 ligt onder het gemiddelde van deze fabriek",
      "Een signaal, want 79 is de laagste week sinds lange tijd",
      "Geen signaal: 79 ligt binnen de grenzen en er is geen lange reeks"
     ],
     "answer": "Geen signaal: 79 ligt binnen de grenzen en er is geen lange reeks",
     "why": "Een signaal is er bij een punt buiten de grenzen, of bij acht weken op rij aan één kant van het gemiddelde. Onder het gemiddelde liggen of laag zijn is geen van beide."
    },
    {
     "q": "Een grafiek van een weekcijfer heeft grenzen op 77 en 93. In week 9 staat het op 74, de weken ervoor en erna liggen rond 85. Is week 9 ruis, het gewone op en neer, of een signaal dat er iets is gebeurd?",
     "options": [
      "Ruis: een lage week overkomt een proces weleens",
      "Een signaal: het punt ligt buiten de grenzen",
      "Ruis: de weken ervoor en erna zijn weer normaal",
      "Onduidelijk: je wacht op acht lage weken"
     ],
     "answer": "Een signaal: het punt ligt buiten de grenzen",
     "why": "Een punt buiten de grenzen is op zich al een signaal, ook als de weken eromheen gewoon zijn. Acht weken op rij aan één kant is een aparte regel: daar hoef je niet op te wachten."
    },
    {
     "q": "De doorlooptijd, de tijd van order tot levering, ligt acht weken op rij onder het gemiddelde, maar binnen de grenzen in de grafiek. De fabriek let ook op reeksen van acht weken aan één kant. Wat lees je?",
     "options": [
      "Een fout: de grenzen moeten dan breder worden gemaakt",
      "Geen signaal: er ligt geen punt buiten de grenzen",
      "Geen signaal: een kortere doorlooptijd is goed nieuws",
      "Een signaal: er is waarschijnlijk iets verschoven"
     ],
     "answer": "Een signaal: er is waarschijnlijk iets verschoven",
     "why": "Acht weken op rij aan één kant van het gemiddelde is een signaal, ook binnen de grenzen en ook als het de goede kant op gaat. Er is waarschijnlijk iets anders dan voorheen."
    },
    {
     "kind": "all",
     "q": "Je wilt weten of de levering op tijd is veranderd en vraagt een analist om een grafiek met grenzen: lijnen waartussen het cijfer gewoonlijk blijft. Wat vraag je erbij? Kies alle juiste antwoorden.",
     "options": [
      "De weekwaarden op volgorde van tijd",
      "Uit welke weken de grenzen zijn berekend",
      "De beste drie weken bovenaan",
      "Grenzen berekend uit de verschillen van week tot week",
      "Het doel voor dit cijfer als bovenste grens"
     ],
     "answers": [
      "De weekwaarden op volgorde van tijd",
      "Uit welke weken de grenzen zijn berekend",
      "Grenzen berekend uit de verschillen van week tot week"
     ],
     "why": "De weken op volgorde van tijd, de periode van de grenzen en grenzen uit de verschillen van week tot week horen erbij. Sorteren haalt de tijd weg. Een doel zegt wat je wilt, niet hoe het cijfer beweegt."
    },
    {
     "kind": "best",
     "q": "Een teamleider vraagt wat jij ziet in de grafiek van zijn weekcijfer, met grenzen die uit zijn eigen weken zijn berekend. Geen week ligt erbuiten en nergens liggen acht weken op rij aan één kant van het gemiddelde. Wat is de beste zin?",
     "options": [
      "“Het cijfer is goed, want niets ligt buiten de lijnen.”",
      "“Het cijfer is redelijk stabiel, al zou ik blijven opletten.”",
      "“Dit is het gewone op en neer, ik zie geen verandering.”",
      "“Er valt pas iets te zeggen na een jaar aan weken.”"
     ],
     "answer": "“Dit is het gewone op en neer, ik zie geen verandering.”",
     "close": "“Het cijfer is redelijk stabiel, al zou ik blijven opletten.”",
     "why": "De zin zegt wat je zag en wat dat betekent: geen teken van verandering. “Stabiel” zegt nog niet dat het goed genoeg is. Blijven opletten is pas nuttig als je erbij zegt waarop."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je bekijkt een weekcijfer in een grafiek met grenzen. Een signaal is een teken dat er echt iets is veranderd. Koppel wat je ziet aan wat het betekent.",
     "pairs": [
      [
       "Lange streepjeslijn",
       "Het gemiddelde"
      ],
      [
       "Stippellijnen",
       "De bovengrens en de ondergrens"
      ],
      [
       "Eén punt onder de onderste stippellijn",
       "Een signaal, ook als het bij één week blijft"
      ],
      [
       "Acht punten op rij aan één kant",
       "Een signaal, ook tussen de grenzen"
      ]
     ],
     "why": "De middellijn is het gemiddelde en de stippellijnen zijn de grenzen. Een punt erbuiten en een reeks van acht zijn de twee signalen. Wat een ring aanwijst, staat per grafiek in de legenda."
    },
    {
     "kind": "order",
     "q": "Een klant wil weten of een cijfer echt is veranderd, maar er is nog geen grafiek. Zet je stappen op volgorde.",
     "items": [
      "Vraag de analist om een grafiek met grenzen",
      "Zoek in de grafiek een punt buiten de grenzen of een lange reeks",
      "Vertel de klant in één zin wat je daar ziet"
     ],
     "why": "Eerst moet de grafiek er zijn. Pas dan kun je kijken naar een punt buiten de grenzen of acht weken op rij aan één kant, en pas daarna zeg je iets."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Een teamleider laat je de levering op tijd zien: deze week 79 procent, vorige week 86. Er is geen grafiek met grenzen, alleen een lijst in Excel van twintig weken. Een analist zit op dezelfde verdieping.",
    "ask": "Wat zeg je en wat regel je?",
    "model": "Uit twee weken kan ik niet zeggen of dit bijzonder is. Kan de analist deze twintig weken op volgorde zetten, met grenzen uit het bewegend bereik, en erbij zeggen uit welke weken die komen? Dan kijken we of 79 buiten de grenzen ligt of bij een lange reeks hoort, en zeg ik je het in één zin.",
    "rubric": [
     "Zegt dat twee weken niet genoeg zijn",
     "Vraagt de analist om waarden, grenzen en periode",
     "Belooft te lezen met de twee regels"
    ],
    "pushback": {
     "lines": [
      "Ik heb geen tijd voor statistiek, zeg gewoon of het erg is.",
      "Kun jij die grenzen niet zelf even uitrekenen?"
     ],
     "model": "Ik snap dat je nu een antwoord wilt, maar een gok helpt je niet. De analist kan het deze week doen, want de gegevens staan er al. Zelf rekenen doe ik niet: ik lees de grafiek en vertel je wat hij betekent, en als hij laat zien dat het een signaal is, gaan we samen kijken.",
     "rubric": [
      "Erkent de tijdsdruk",
      "Houdt vast aan de grafiek zonder te gokken",
      "Noemt wie het maakt en wat daarna gebeurt"
     ]
    }
   },
   "sayIt": "Leg in 45 seconden uit hoe je een grafiek met grenzen leest, met de twee regels.",
   "terms": [
    {
     "term": "Gemiddelde",
     "def": "De middellijn van de grafiek: de waarden opgeteld en gedeeld door het aantal."
    },
    {
     "term": "Grenzen",
     "def": "De bovengrens en ondergrens: daartussen ligt de gewone ruis van dit cijfer."
    },
    {
     "term": "Voorlopige grenzen",
     "def": "Grenzen uit weinig weken, die je later laat uitrekenen met meer weken."
    },
    {
     "term": "Reeks",
     "def": "Zoveel weken op rij aan dezelfde kant van de middellijn dat het een signaal is."
    }
   ]
  },
  {
   "id": "perf.variation.signals",
   "gist": "Vraag in het overleg niet “waarom was deze week rood?” maar “is er een signaal?”, en volg de regel voor rood.",
   "title": "Signaal en ruis in het overleg",
   "pre": [
    {
     "q": "Een wekelijkse KPI ging van 86% naar 83%. Wat moet je weten voordat je het een echte verandering noemt?",
     "options": [
      "Wie er in de week van de daling de leiding over het team had",
      "Wat het jaardoel voor deze KPI is",
      "Wat het cijfer in dezelfde week vorig jaar was",
      "Hoeveel dit cijfer normaal per week schommelt"
     ],
     "answer": "Hoeveel dit cijfer normaal per week schommelt",
     "why": "Gaat het cijfer elke week zo’n vijf punten op en neer, dan is drie punten eraf heel gewoon. Beweegt het bijna nooit, dan is er waarschijnlijk iets gebeurd. Het jaardoel zegt alleen of je tevreden bent, niet of er iets veranderd is."
    }
   ],
   "parts": [
    {
     "id": "two",
     "title": "Twee vragen, vier besluiten",
     "teach": [
      "Een rood-groenbord vergelijkt één punt met een doel. Dat haalt twee vragen door elkaar: is het goed genoeg (het doel), en is er iets veranderd (een signaal)? Donald Wheeler brengt in Understanding Variation (1993) de regelkaart (control chart) van de werkvloer naar managementcijfers, als procesgedragkaart. Hoe je die leest, staat in de les “Een grafiek met grenzen lezen”.",
      "Samen geven de twee vragen vier uitkomsten. Geen signaal en goed genoeg: noteren, geen actie. Geen signaal, niet goed genoeg: verbeterproject. Wel signaal, goed genoeg: oorzaak zoeken, houden of herstellen. Ging het beter, houd dan wat hielp; ging het slechter, herstel dan wat misging. Wel signaal, niet goed genoeg: oorzaak zoeken en verbeterproject. Controleer bij elk signaal eerst de telling."
     ],
     "why": [
      "Je antwoord op de twee vragen kan verschillen: een week kan rood zijn en toch niets bijzonders.",
      "Een vast besluit per uitkomst voorkomt dat het overleg bij elk rood opnieuw begint."
     ],
     "simpler": [
      "Denk aan je bloeddruk. Of hij te hoog is, is een andere vraag dan of hij plotseling anders is dan vorige maand. Beide tellen, maar ze vragen om een ander antwoord.",
      "Twee vragen met ja of nee geven vier vakjes. In elk vakje staat al wat je doet, zodat je dat niet ter plekke hoeft te bedenken."
     ],
     "pictures": [
      {
       "id": "perf.variation.signals.four",
       "alt": "Raster van signaal of geen signaal tegen goed genoeg of niet, met in elk vak het besluit dat erbij hoort."
      }
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "limits",
     "title": "Waar de grenzen vandaan komen",
     "model": {
      "id": "perf.variation.signals.limits",
      "after": 1
     },
     "teach": [
      "De analist maakt de grafiek, als XmR-kaart: X voor de waarden, mR voor het bewegend bereik (het verschil tussen een waarde en de waarde ervoor). De natuurlijke procesgrenzen zijn het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik. Die factor is vast. Zie ook “Waar regelgrenzen vandaan komen”.",
      "De grenzen zeggen wat dit proces uit zichzelf doet, niet wat de klant wil. Signalen: een punt erbuiten, of acht op rij aan één kant (sommige fabrieken nemen zeven of negen). Ook een sprong boven de bovengrens van het bewegend bereik (3,268 keer het gemiddelde bewegend bereik) telt."
     ],
     "why": [
      "Je hoeft de grafiek niet zelf te maken, maar je moet herkennen wat de analist heeft gedaan en ernaar kunnen vragen.",
      "Wie weet wat de grenzen zeggen, ziet meteen wanneer iemand ze verwart met een doel."
     ],
     "simpler": [
      "Denk aan de gewone dagelijkse schommeling van je gewicht. De grenzen geven aan hoe ver het van dag tot dag vanzelf gaat. Pas daarbuiten is er iets.",
      "Een grens is wat het proces doet. Een doel is wat iemand zou willen. Die twee kunnen ver uit elkaar liggen."
     ],
     "ask": [
      "r0",
      "r2",
      "r3"
     ]
    },
    {
     "id": "redday",
     "title": "De regel voor rood: meteen",
     "teach": [
      "Zo ga je om met een rood cijfer. Eén ernstig geval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Kan er nu iemand gewond raken, ga dan meteen naar de leidinggevende op de vloer.\n\nTijdens de dienst en bij het dagbord: schrijf de reden bij het gemiste uur of de gemiste dag, terwijl mensen het nog weten en iemand nog kan helpen.",
      "Eén gemiste dag start geen zoektocht naar oorzaken. Een reden die steeds terugkomt, wordt een actie met een eigenaar. Heeft een week- of maandcijfer een afgesproken actiegrens, en wordt die overschreden, doe dan wat is afgesproken."
     ],
     "why": [
      "Vandaag weten mensen nog waarom het uur is gemist. Volgende week is het gissen.",
      "Zo blijft het dagbord kort, en krijgt alleen een terugkerende reden echt aandacht."
     ],
     "simpler": [
      "Denk aan een laatje dat klemt. Eén keer is een briefje waard. Klemt het elke dag, dan zorgt iemand voor een nieuw laatje. Bij een gemist uur werkt het net zo.",
      null
     ],
     "ask": [
      "r5"
     ]
    },
    {
     "id": "redweek",
     "title": "De regel voor rood: weekcijfers",
     "model": {
      "id": "perf.variation.signals.redweek",
      "after": 1
     },
     "teach": [
      "Bij elk ander week- of maandcijfer, en als de actiegrens niet is overschreden, vraag je eerst of er een signaal is. Signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken. Geen signaal: noteer “binnen de gewone schommeling, deze week geen actie” (of: deze maand). Nog geen grafiek met grenzen, of minder dan ongeveer tien punten (weken, of maanden bij een maandcijfer): noteer “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt.",
      "Is het niveau niet goed genoeg, met of zonder signaal, dan gaat het naar een verbeterproject. Het niveau is het gemiddelde over de weken of maanden, niet dit ene cijfer. Zo heeft elk rood cijfer nog steeds een actie of een notitie. Voor het controleren van de telling: zie de les “Twee systemen, twee cijfers”."
     ],
     "why": [
      "Elke uitkomst heeft een eigen vervolg, dus niemand hoeft ter plekke iets te verzinnen om druk te lijken.",
      "Zo verdwijnt een rood cijfer niet stil, ook als er deze week niets mee gebeurt."
     ],
     "simpler": [
      "Zie je een lampje op het dashboard van je auto, dan schrijf je op wat je doet, ook als dat “niets, dit hoort zo” is.",
      null
     ],
     "ask": [
      "r6",
      "c0",
      "c1"
     ]
    },
    {
     "id": "target",
     "title": "Het doel naast de grenzen",
     "teach": [
      "Leg het doel naast de grenzen. Ligt het doel erbinnen, dan haal en mis je het bij toeval. Is het proces stabiel maar niet goed genoeg, dan moet het systeem veranderen: een verbeterproject, geen actie uit het overleg. Over dat toeval gaat ook de les “Doelen en spreiding: de uitdaging van Deming”."
     ],
     "why": [
      "Een rode week onder een doel dat midden in de ruis ligt, zegt niets over die week."
     ],
     "simpler": [
      "Een doel is een streep die iemand zelf heeft gezet. De grenzen tonen wat het proces kan. Ligt de streep midden in wat het proces doet, dan is rood vaak gewoon pech."
     ],
     "pictures": [
      {
       "id": "perf.variation.signals.ten",
       "alt": "Tien weken levering op tijd met het gemiddelde en doel op 85 en grenzen op 96 en 74."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Tien weken levering op tijd: 86, 82, 88, 84, 85, 90, 83, 87, 84, 81. De analist rekent: gemiddelde 85, grenzen ongeveer 74 en 96. Tien weken is weinig, dus de grenzen zijn voorlopig. In de grafiek is de as van 70 tot 100, en de stippellijnen zijn de ondergrens en de bovengrens. Het doel is ook 85: de lange streepjeslijn is gemiddelde en doel. Deze week, 81, is rood. De plantmanager vraagt de planner om uitleg op donderdag.",
      "ask": "Wat zeg je voor donderdag?",
      "reveal": "De 81 ligt ruim binnen de grenzen en er is geen lange reeks: geen signaal, dus deze week uitleggen is ruis uitleggen. Een doel gelijk aan het gemiddelde maakt bij toeval ongeveer de helft van de weken rood. Is 85 gemiddeld niet goed genoeg, dan hoort dat in een verbeterproject."
     },
     "ask": [
      "r1"
     ]
    },
    {
     "id": "redraw",
     "title": "Wanneer je grenzen vernieuwt",
     "model": {
      "id": "perf.variation.signals.redraw",
      "after": 0
     },
     "teach": [
      "Laat de grenzen alleen opnieuw berekenen na een echte, verklaarbare verandering, zoals een nieuwe werkwijze die blijft. Niet elke week, en niet om rood weg te werken. Wat misgaat: grenzen uit te weinig punten, grenzen verward met doelen of met de specificatie van de klant."
     ],
     "why": [
      "Grenzen die steeds meeschuiven, maken elke verandering onzichtbaar."
     ],
     "simpler": [
      "Stel je de weegschaal na elke weging opnieuw in, dan staat hij altijd netjes op nul en weet je nooit meer of je echt bent aangekomen."
     ],
     "ask": [
      "r7"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Voordat iemand deze week uitlegt: is het een signaal, of gewoon een normale week voor dit proces?”",
   "recall": [
    {
     "q": "Twee fabrieken leveren gemiddeld 85 procent op tijd. Fabriek A gaat van week tot week zo’n 2 punten op en neer, fabriek B zo’n 6. Voor elke fabriek zijn uit haar eigen weken grenzen berekend. Deze week staan ze allebei op 78. Bij welke fabriek wijst dat op een echte verandering?",
     "options": [
      "Bij B, want daar gaat het cijfer het hardst op en neer",
      "Bij A, want daar liggen de grenzen dichter bij de 85",
      "Bij allebei, want 78 ligt even ver onder het gemiddelde",
      "Bij geen van beide, want één week is nog geen reeks"
     ],
     "answer": "Bij A, want daar liggen de grenzen dichter bij de 85",
     "why": "Kleine sprongen van week tot week geven smalle grenzen, dus bij A valt 78 erbuiten: een signaal. Bij B zijn de grenzen wijder en hoort zo’n week bij het gewone op en neer."
    },
    {
     "q": "Een weekcijfer schommelt al een half jaar rond 82%, zonder vreemde uitschieters. Het doel is 90%. Het team bespreekt trouw de slechte weken, maar vindt steeds een andere oorzaak. Wat brengt het doel dichterbij?",
     "options": [
      "De slechte weken grondiger uitzoeken, met meer tijd",
      "Het doel in stappen verhogen: eerst 84%, dan 87%",
      "Het werk zelf anders inrichten, voor goede en slechte weken",
      "De slechte weken vergelijken met de beste weken van het jaar"
     ],
     "answer": "Het werk zelf anders inrichten, voor goede en slechte weken",
     "why": "Zonder uitschieters is een slechte week gewoon toeval, en daar vind je geen oorzaak. Dit werk levert zo’n 82% op, dus moet het werk veranderen. Een slechte week uitzoeken is goed als het cijfer buiten zijn normale grenzen valt. Een ander doel verandert niets aan het werk."
    },
    {
     "q": "Een weekcijfer is gemiddeld 85 en schommelt normaal tussen 74 en 96. Van week op week verschilt het hooguit 13 punten. Het doel is 90. Welk patroon vertelt je dat er echt iets is veranderd?",
     "options": [
      "Eén week op 76, de laagste van het jaar",
      "Drie weken op rij onder het doel van 90",
      "Negen weken op rij tussen 86 en 89",
      "Een daling van 90 naar 80 in één week"
     ],
     "answer": "Negen weken op rij tussen 86 en 89",
     "why": "Zonder verandering valt een week even makkelijk boven als onder 85. Negen keer dezelfde kant is dan heel onwaarschijnlijk. De daling van tien punten schrikt af, maar valt binnen de gewone schommeling, net als 76. Het doel zegt wat je wilt, niet wat er veranderd is."
    },
    {
     "q": "Je rekent met de weekcijfers van een team uit tussen welke grenzen het cijfer normaal op en neer gaat. Wat weet je dan?",
     "hint": "Denk aan het verschil tussen wat een proces doet en wat je ervan wilt.",
     "options": [
      "Wat je kunt verwachten als het werk zo blijft",
      "Wat de klant van dit team nog goed genoeg vindt",
      "Wat de directie met dit team heeft afgesproken",
      "Wat het beste team van het bedrijf kan halen"
     ],
     "answer": "Wat je kunt verwachten als het werk zo blijft",
     "why": "Je gebruikt alleen wat het team echt heeft gehaald, dus de grenzen laten zien wat het werk nu oplevert. Wat de klant of de directie wil, zit niet in die cijfers. Ligt het doel buiten de grenzen, dan moet er iets aan het werk veranderen."
    },
    {
     "q": "Een manager zegt: “Deze week was rood, dus er is iets veranderd.” Wat is het probleem met die redenering?",
     "options": [
      "Rood zegt dat het doel is gemist, niet dat er iets anders is gegaan",
      "Rood zegt niets, want een doel hoort niet op een prestatiebord",
      "Rood betekent dat de week buiten de grenzen is gevallen",
      "Rood is pas betekenisvol wanneer het twee weken achter elkaar duurt"
     ],
     "answer": "Rood zegt dat het doel is gemist, niet dat er iets anders is gegaan",
     "why": "Goed genoeg en veranderd zijn twee verschillende vragen. Voor verandering kijk je naar de grenzen en naar een lange reeks weken aan één kant van het gemiddelde."
    },
    {
     "q": "Jullie ploeg houdt op een dagbord per uur bij of het doel is gehaald. Dit uur is rood: de lijn haalde het niet, omdat een pallet te laat kwam. Wat doe je?",
     "options": [
      "Meteen een verbeterproject starten met een eigenaar en einddatum",
      "De reden noteren nu men die nog weet, zonder oorzaken te zoeken",
      "Niets noteren, want één uur is niet genoeg om over te praten",
      "Wachten tot het weekoverleg en dan een analyse vragen"
     ],
     "answer": "De reden noteren nu men die nog weet, zonder oorzaken te zoeken",
     "why": "Een reden opschrijven kost een minuut, en nu weet men die nog en kan iemand helpen. Eén gemist uur start geen zoektocht naar oorzaken. Een reden die steeds terugkomt, wordt een actie met een eigenaar."
    },
    {
     "q": "Een maandcijfer staat rood: het doel is niet gehaald. Er zijn pas zes maanden aan waarden en nog geen grafiek met grenzen, die laat zien hoe ver het cijfer gewoonlijk op en neer gaat. Wat noteer je?",
     "options": [
      "“Nog te vroeg om te zeggen”, met wie de grafiek maakt en een datum",
      "“Binnen de gewone schommeling”, want zes maanden is genoeg",
      "“Er is iets veranderd”, want het is rood en niemand weet waarom",
      "“Actie: de ploeg let beter op tot de volgende maand”"
     ],
     "answer": "“Nog te vroeg om te zeggen”, met wie de grafiek maakt en een datum",
     "why": "Zes maanden zijn maar zes punten, en zonder grenzen kun je niet zeggen of dit gewoon op en neer is of een verandering. Met een naam en een datum blijft de vraag niet liggen."
    },
    {
     "q": "Een team verandert halverwege het jaar blijvend zijn werkwijze en sindsdien liggen de weekcijfers hoger. De grenzen in de grafiek, die laten zien wat gewoon is, komen nog van daarvoor. Wat doe je ermee?",
     "options": [
      "Breder maken zodat de nieuwe weken erbinnen vallen",
      "Wekelijks opnieuw berekenen, zodat ze actueel blijven",
      "Niet aanpassen, want grenzen horen vast te liggen",
      "Laten uitrekenen over de weken sinds die verandering"
     ],
     "answer": "Laten uitrekenen over de weken sinds die verandering",
     "why": "Een blijvende, verklaarde verandering geeft een nieuw normaal, en daar horen nieuwe grenzen bij. Elke week herberekenen of ze breder maken verbergt juist dat er iets verandert."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Een weekcijfer is rood: het doel is niet gehaald. Er is een grafiek met grenzen, en er is geen vaste actie afgesproken. Zet de stappen in volgorde.",
     "items": [
      "Ga in de grafiek na of er iets ongewoons aan de hand is",
      "Is dat zo, controleer dan of het cijfer goed geteld is",
      "Klopt de telling, zoek dan in het werk wat er anders ging"
     ],
     "why": "Eerst weten of er iets bijzonders is (een signaal), dan of het cijfer klopt, en pas dan de oorzaak. Zo jaag je niet op gewoon op en neer of op een telfout."
    },
    {
     "kind": "match",
     "q": "Niet elk geval in het overleg vraagt dezelfde aanpak. Koppel elk geval aan wat je doet.",
     "pairs": [
      [
       "Een veiligheidsincident, cijfer niet rood",
       "Altijd uitzoeken"
      ],
      [
       "Het cijfer zakt onder de waarde waarbij een actie is afgesproken",
       "Doen wat is afgesproken"
      ],
      [
       "Een rode week die bij het gewone op en neer past, gemiddeld goed genoeg",
       "Noteren, geen actie"
      ],
      [
       "Het gemiddelde is al maanden niet goed genoeg",
       "Naar een verbeterproject"
      ]
     ],
     "why": "Een ernstig geval wordt uitgezocht, een afspraak kom je na, gewoon op en neer noteer je alleen, en een niveau dat al lang te laag is vraagt een project."
    }
   ],
   "situation": {
    "scene": "In het maandoverleg van een verpakkingsfabriek vraagt de plantmanager elk afdelingshoofd om elke rode week van de afgelopen maand uit te leggen. Het grootste deel van de 90 minuten gaat op aan uitleg. Jij hebt XmR-kaarten van de vijf belangrijkste cijfers: vier zonder signaal, en de uitval op lijn 2 ligt sinds week 14 boven de bovengrens.",
    "ask": "Wat stel je de plantmanager voor?",
    "model": "Ik zou hem de vijf grafieken laten zien en zeggen: vier laten geen signaal zien, dus daar hoeven we niet voor elke week een oorzaak te zoeken. De uitval op lijn 2 heeft sinds week 14 een signaal: eerst controleren we de telling, dan zoeken we in het werk. De tijd gaat naar dat signaal en naar cijfers die niet goed genoeg zijn, met een verbeterproject. Losse rode weken zonder signaal krijgen een notitie.",
    "rubric": [
     "Scheidt het signaal van gewone ruis met de grafieken",
     "Stuurt de overlegtijd naar signalen en naar verbetering",
     "Stopt met uitleg over losse weken zonder signaal"
    ],
    "pushback": {
     "lines": [
      "Mijn bazen bij het concern kijken naar rood en groen. Ik kan ze geen kronkelgrafieken sturen.",
      "Dus jij zegt dat ik een slechte week moet negeren?"
     ],
     "model": "Het concern mag zijn rood en groen houden; wij gebruiken de grafieken om te bepalen waar jouw team tijd aan besteedt. En geen slechte week wordt genegeerd: valt hij buiten de grenzen, dan controleren we de telling en gaan we kijken. Valt hij erbinnen, dan schrijven we dat op en besteden we het uur aan lijn 2. Zullen we het volgende keer proberen?",
     "rubric": [
      "Erkent de rapportage aan het concern en zijn angst om iets te missen",
      "Herhaalt het verschil tussen signaal en ruis",
      "Stelt voor het in het volgende overleg te proberen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je in een overleg beslist wat er met een rood cijfer gebeurt.",
   "terms": [
    {
     "term": "Procesgedragkaart",
     "def": "Wheelers naam voor een regelkaart op managementcijfers (process behaviour chart), om signalen te onderscheiden van gewone schommelingen."
    },
    {
     "term": "XmR-kaart",
     "def": "Een kaart van afzonderlijke waarden (X) met hun bewegend bereik (mR), de gangbare procesgedragkaart voor week- of maandcijfers."
    },
    {
     "term": "Bewegend bereik",
     "def": "Het verschil tussen een waarde en de waarde ervoor, zonder op het teken te letten."
    },
    {
     "term": "Bovengrens van het bewegend bereik",
     "def": "De grens voor het bewegend bereik (upper range limit): 3,268 keer het gemiddelde bewegend bereik; een sprong daarboven is ook een signaal."
    },
    {
     "term": "Natuurlijke procesgrenzen",
     "def": "Het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik: de bandbreedte die een stabiel proces uit zichzelf levert."
    }
   ]
  },
  {
   "id": "perf.variation.culture",
   "gist": "Een team dat jaren “waarom rood?” vroeg, leert anders kijken met één cijfer, een betere vraag en zonder gezichtsverlies.",
   "title": "Een team dat anders naar rood kijkt",
   "pre": [
    {
     "q": "Een directeur vraagt al jaren bij elk rood cijfer om uitleg, en zijn team levert die ook. Waarom zou hij ermee stoppen?",
     "options": [
      "Meteen, zodra iemand hem de formule van de grenzen uitlegt",
      "Uit zichzelf vaak niet: het geeft hem het gevoel dat hij grip heeft",
      "Pas als een statisticus aantoont dat hij de cijfers fout leest",
      "Vanzelf, want mensen merken snel dat uitleg niets oplevert"
     ],
     "answer": "Uit zichzelf vaak niet: het geeft hem het gevoel dat hij grip heeft",
     "why": "Een gewoonte die iemand nuttig lijkt, verdwijnt niet door een uitleg. Hij moet zelf ervaren dat de andere vraag meer oplevert."
    }
   ],
   "parts": [
    {
     "id": "why",
     "title": "Waarom “waarom rood?” blijft",
     "model": {
      "id": "perf.variation.culture.why",
      "after": 0
     },
     "teach": [
      "Vragen “waarom rood?” voelt als sturen. Wie vraagt, lijkt erbovenop te zitten. Wie antwoordt, lijkt het te begrijpen. Er komt altijd wel een verklaring, ook als de week gewoon ruis was. Zo blijft de gewoonte bestaan, ook al verandert er niets in het werk."
     ],
     "why": [
      "Wie de beloning van de oude gewoonte ziet, begrijpt dat een grafiek alleen niet genoeg is om haar te veranderen."
     ],
     "simpler": [
      "Denk aan iemand die bij elk geluid in de auto stopt om te kijken. Het voelt voorzichtig, en hij vindt altijd wel iets om over te praten."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "one",
     "title": "Begin met één cijfer",
     "teach": [
      "Begin niet met het hele bord. Kies één cijfer dat vaak rood is en waarvan de weken in het systeem staan. Laat de analist er grenzen bij zetten. Houd het rood-groenrapport van het concern ernaast, zodat niemand iets hoeft op te geven.",
      "Geef de baas een betere vraag in plaats van “waarom rood?”: “Is dit een signaal, en zo niet, is het niveau goed genoeg?” Een ernstig geval of een overschreden actiegrens bespreekt hij nog steeds meteen."
     ],
     "why": [
      "Eén cijfer kun je goed doen. Tien tegelijk levert discussie op over de grafieken en niet over het werk.",
      "Een vraag die de baas zelf kan stellen, blijft bestaan als jij weg bent."
     ],
     "simpler": [
      "Wie anders wil eten, begint niet met de hele keuken. Eén maaltijd anders, een paar weken, en dan de volgende. Zo merkt iemand zelf wat het oplevert.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.culture.red",
       "alt": "Twaalf weken levering op tijd met het gemiddelde op 83 en grenzen op 90 en 76. Negen weken liggen onder het doel van 85."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. De grafiek toont twaalf weken levering op tijd: gemiddelde 83, bovengrens ongeveer 90 en ondergrens ongeveer 76, voorlopig omdat het weinig weken zijn. De as begint bij 70, niet bij nul. De negen ringen wijzen de weken aan die onder het doel van 85 liggen, dus rood. Toch ligt geen punt buiten de grenzen en is er geen lange reeks. De directeur heeft elke rode week om uitleg gevraagd.",
      "ask": "Wat zeg je tegen hem, zonder dat hij voor schut staat?",
      "reveal": "Negen rode weken, en toch geen signaal. Er is dus geen reden om voor elke week apart een oorzaak te zoeken. Wel is 83 niet goed genoeg bij een doel van 85, dus dat is een verbeterproject, geen wekelijkse uitleg. Zeg het als een vraag: wat zou er moeten veranderen om hoger uit te komen?"
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "face",
     "title": "Niemand voor schut",
     "teach": [
      "Bespreek je plan eerst met je projectleider, en spreek af wie het gesprek voert. Praat daarna met de baas alleen, niet in het overleg.\n\nZeg niet: “jullie hebben al die tijd ruis uitgelegd.” Mensen hebben hun best gedaan met het bord dat ze hadden. Leg de grafiek voor als nieuw hulpmiddel, en laat de baas de nieuwe vraag zelf stellen."
     ],
     "why": [
      "Iemand die zich voor gek voelt gezet, verdedigt zijn oude werkwijze in plaats van de nieuwe te proberen."
     ],
     "simpler": [
      "Stel dat je iemand een kortere route laat zien. Zeg je dat hij jarenlang dom is omgereden, dan luistert hij niet. Zeg je dat er nu een nieuwe weg is, dan probeert hij hem."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "dispute",
     "title": "Wat experts betwisten",
     "teach": [
      "Experts zijn het niet overal eens. Wheeler houdt dat de grenzen ook werken als de cijfers niet klokvormig verdeeld zijn: de meeste rond het midden, steeds minder naar beide kanten. Khakifirooz en collega’s (2021) raden voor cijfers die daar duidelijk van afwijken andere grenzen of een andere grafiek aan. Verkeerde grenzen kunnen loos alarm geven. Over het aantal weken is ook geen afspraak: van vijf of zes tot twintig of meer. En over de reeks: zeven, acht of negen."
     ],
     "why": [
      "Een kritische statisticus kent deze discussie. Wie zelf zegt wat open ligt, is geloofwaardiger dan wie doet alsof alles vaststaat."
     ],
     "simpler": [
      "Over hoe je het precies doet, zijn vakmensen het niet eens. Over de kern wel: kijk eerst wat een cijfer normaal doet voor je reageert."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "evidence",
     "title": "Eerlijk over het bewijs",
     "teach": [
      "In bestuursstukken van 30 Engelse ziekenhuisorganisaties liet 6 procent van de grafieken de rol van toeval zien (Schmidtke en collega’s, 2017). In een proef met 16 ziekenhuizen steeg het gebruik van regelkaarten met en zonder training ongeveer even veel (Schmidtke en collega’s, 2024). Die proef was te klein om een verschil uit te sluiten. Of besturen er beter door besluiten, is in geen van beide onderzocht."
     ],
     "why": [
      "Je belooft niet meer dan je kunt waarmaken. Je zegt wat de grafiek doet: ruis en signaal scheiden."
     ],
     "simpler": [
      "Van regenjassen weet je dat ze water tegenhouden. Of iemand met een jas vaker de juiste kant op loopt, is iets anders. Zo is het ook met deze grafiek."
     ],
     "ask": [
      "r4",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de directie: “Ik wil gewoon weten waarom het rood is. Is dat te veel gevraagd?”",
   "recall": [
    {
     "q": "Een leidinggevende blijft bij elk rood cijfer om uitleg vragen, al levert dat weinig op. Waarom is dat hardnekkig?",
     "options": [
      "De ploeg wil graag elke week over de eigen cijfers vertellen",
      "Bij rood meteen doorvragen is de snelste weg naar de oorzaak",
      "De vraag voelt als grip, en een verklaring komt er altijd wel",
      "Hij kent de formule van de grenzen niet, en dus blijft hij vragen"
     ],
     "answer": "De vraag voelt als grip, en een verklaring komt er altijd wel",
     "why": "Zowel vragen als antwoorden voelt nuttig. Daarom verandert een uitleg van de statistiek er niet vanzelf iets aan."
    },
    {
     "kind": "best",
     "q": "Een managementteam wil niet meer elke rode week laten uitleggen en denkt aan grafieken met grenzen, die laten zien wat gewoon op en neer is. Wat is de beste eerste stap die jij voorstelt?",
     "options": [
      "Het hele bord tegelijk ombouwen naar grafieken met grenzen",
      "Eén vaak rood cijfer met grenzen, naast het huidige rapport",
      "Het rood-groenrapport afschaffen, zodat niemand erop kan terugvallen",
      "De teamleiders een dag training in statistiek aanbieden"
     ],
     "answer": "Eén vaak rood cijfer met grenzen, naast het huidige rapport",
     "close": "Het hele bord tegelijk ombouwen naar grafieken met grenzen",
     "why": "Klein beginnen houdt de discussie bij het werk, en niemand hoeft iets op te geven. Alles tegelijk ombouwen kan later, als de eerste grafiek vertrouwen heeft gewonnen. Nu zou de grafiek zelf het onderwerp worden."
    },
    {
     "q": "Een directeur vraagt al maanden bij elke rode week om uitleg, ook als het cijfer gewoon op en neer ging. Je wilt hem dat met een grafiek laten zien zonder hem voor schut te zetten. Hoe pak je dat aan?",
     "options": [
      "Onder vier ogen, met de grafiek als hulpmiddel bij zijn vraag",
      "In het overleg, zodat de groep meteen begrijpt wat er misging",
      "Niet, want uit de grafiek zal hij dat vanzelf wel opmaken",
      "Met een lijst van de keren dat zijn vraag om niets ging"
     ],
     "answer": "Onder vier ogen, met de grafiek als hulpmiddel bij zijn vraag",
     "why": "Onder vier ogen en zonder verwijt houdt hij de ruimte om zelf een andere vraag te gaan stellen. In de groep, of met een lijst van zijn missers, moet hij zich verdedigen."
    },
    {
     "kind": "all",
     "q": "Je stelt grafieken met grenzen voor, die gewoon op en neer van echte verandering scheiden. Een statisticus vraagt waarover vakmensen het bij deze methode niet eens zijn. Wat noem je? Kies alle juiste antwoorden.",
     "options": [
      "Uit hoeveel weken je de grenzen moet berekenen",
      "Of de grenzen kloppen als de cijfers niet klokvormig verdeeld zijn",
      "Of de weken in volgorde van tijd moeten staan",
      "Hoeveel weken op rij aan één kant een verandering betekenen",
      "Of de grenzen uit de eigen cijfers moeten komen"
     ],
     "answers": [
      "Uit hoeveel weken je de grenzen moet berekenen",
      "Of de grenzen kloppen als de cijfers niet klokvormig verdeeld zijn",
      "Hoeveel weken op rij aan één kant een verandering betekenen"
     ],
     "why": "Over het aantal weken, cijfers die niet klokvormig verdeeld zijn en de lengte van een reeks verschillen vakmensen. Volgorde in de tijd en grenzen uit de eigen cijfers zijn de kern van de methode."
    },
    {
     "q": "Een manager overweegt bij zijn weekcijfers grenzen te zetten, lijnen die uit eerdere weken worden berekend. Hij vraagt of bewezen is dat je daar beter door besluit. Wat antwoord je naar waarheid?",
     "options": [
      "Dat een training in de grafieken de besluiten zeker verbetert",
      "Dat onderzoek in ziekenhuizen aantoont dat besluiten beter worden",
      "Dat ze laten zien wat gewoon is; betere besluiten zijn niet aangetoond",
      "Dat ze in ziekenhuizen goed werken, en dus hier vast ook"
     ],
     "answer": "Dat ze laten zien wat gewoon is; betere besluiten zijn niet aangetoond",
     "why": "Onderzoek in ziekenhuizen keek of de grafieken werden gebruikt, niet of men er beter door besloot. Zeg wat je weet en niet meer, anders verlies je vertrouwen als iemand doorvraagt."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je wilt dat een managementteam rode cijfers gaat bekijken met grafieken met grenzen. Koppel elke hobbel aan wat je ertegen doet.",
     "pairs": [
      [
       "Een team krijgt te veel grafieken tegelijk",
       "Begin met één cijfer"
      ],
      [
       "De baas verdedigt de oude gewoonte",
       "Bespreek het eerst met hem alleen"
      ],
      [
       "Een statisticus vraagt door naar de methode",
       "Zeg waarover vakmensen nog twisten"
      ]
     ],
     "why": "Klein beginnen, de baas zijn gezicht laten houden en eerlijk zijn over wat onzeker is, houden het gesprek bij het werk."
    },
    {
     "kind": "order",
     "q": "Je wilt dat een managementteam niet meer bij elk rood cijfer om uitleg vraagt. Zet de stappen op volgorde.",
     "items": [
      "Kies één cijfer dat vaak rood is",
      "Laat een analist bij dat cijfer berekenen wat gewoon op en neer is",
      "Bespreek die grafiek eerst met de baas alleen",
      "Laat in het overleg vragen of het cijfer echt is veranderd"
     ],
     "why": "Zonder cijfer geen grafiek, zonder grafiek geen gesprek met de baas, en pas met zijn steun werkt de vraag in de groep."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Een directeur van drie fabrieken laat elke maand elke rode week uitleggen. Je hebt van levering op tijd van fabriek A twaalf weken: gemiddelde 83, grenzen ongeveer 76 en 90, doel 85, negen rode weken, geen signaal. De grenzen zijn voorlopig. Met je projectleider heb je afgesproken dat jij het gesprek voert.",
    "ask": "Wat zeg je tegen de directeur, onder vier ogen?",
    "model": "U let scherp op, en daar wil ik op voortbouwen. Kijk naar deze twaalf weken: negen keer rood, maar niets buiten de grenzen en geen lange reeks. Ik zie dus geen teken dat er in één van die weken iets bijzonders was. Wat wel telt: gemiddeld 83 is te laag voor uw doel van 85. Zullen we de vraag veranderen in: is dit een signaal, en zo niet, is het goed genoeg? We proberen het op dit ene cijfer.",
    "rubric": [
     "Geeft de directeur eer voor zijn aandacht",
     "Legt ruis en niveau uit met de getallen",
     "Stelt een kleine proef met de nieuwe vraag voor"
    ],
    "pushback": {
     "lines": [
      "Als ik niet doorvraag, denken ze dat het mij niet uitmaakt.",
      "Bewijs me maar eens dat dit beter werkt."
     ],
     "model": "Dan blijft u doorvragen, maar anders: bij iets ernstigs of een signaal meteen, en over het niveau met een verbeterproject. Bewezen dat besturen er beter door besluiten is het niet, en dat zeg ik er eerlijk bij. Wat ik wel kan laten zien, is welke weken u geen verklaring voor hoeft te zoeken. Na een paar maanden kijken we samen of het u iets oplevert.",
     "rubric": [
      "Neemt de zorg over betrokkenheid serieus",
      "Is eerlijk over wat niet is bewezen",
      "Spreekt een moment af om samen te beoordelen"
     ]
    }
   },
   "sayIt": "Vertel in 60 seconden hoe je een team anders naar rood laat kijken zonder iemand voor schut te zetten.",
   "terms": [
    {
     "term": "Rood-groenrapport",
     "def": "Een rapport dat elk cijfer rood of groen kleurt door het met een doel te vergelijken."
    },
    {
     "term": "Loos alarm",
     "def": "Een signaal terwijl er niets is veranderd."
    }
   ]
  },
  {
   "id": "perf.variation.fair",
   "gist": "Kijk voor je twee teams vergelijkt of het om hetzelfde gaat, en over meer dan één week.",
   "title": "Wie staat er onderaan?",
   "pre": [
    {
     "q": "Zes teams doen precies even goed werk. Je zet ze op volgorde van hun cijfer van deze week. Wat verwacht je?",
     "options": [
      "Ze staan allemaal op dezelfde plek, want ze werken even goed",
      "De volgorde van deze week blijft de komende weken zo",
      "Het team dat onderaan staat, heeft deze week iets fout gedaan",
      "Eén team staat onderaan, ook al is het niet slechter"
     ],
     "answer": "Eén team staat onderaan, ook al is het niet slechter",
     "why": "Cijfers bewegen van week tot week door toeval. Zet je ze op een rij, dan komt er altijd iemand onderaan uit."
    }
   ],
   "parts": [
    {
     "id": "last",
     "title": "Iemand is altijd laatste",
     "teach": [
      "Stel: zes teams zijn precies even goed. Elk team had deze week 50 orders, en elke order had evenveel kans om op tijd klaar te zijn. De grafiek toont per team het deel dat op tijd was. De streepjeslijn bij 85 is het gemiddelde.\n\nToch zit er 10 punten tussen boven en onder. Dat is ruis: het gewone op en neer van een cijfer. Een ranglijst maakt van toeval een verliezer, en volgende week kan dat een ander zijn."
     ],
     "why": [
      "Wie de laatste aanspreekt op ruis, leert het team niets en kost vertrouwen. Daarom vraag je eerst of het verschil iets betekent."
     ],
     "simpler": [
      "Denk aan zes mensen die elk tien keer met een muntje gooien. Iemand heeft het minst vaak kop. Die gooit niet slechter; bij een nieuwe ronde is het waarschijnlijk een ander."
     ],
     "pictures": [
      {
       "id": "perf.variation.fair.six",
       "alt": "Liggende staven: zes even goede teams op volgorde van hun cijfer van één week, met een streep bij het gemiddelde."
      }
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "same",
     "title": "Vergelijk je hetzelfde?",
     "model": {
      "id": "perf.variation.fair.same",
      "after": 0
     },
     "teach": [
      "Voor je twee teams of fabrieken vergelijkt, stel je drie vragen.\n\nTellen ze op dezelfde manier? Zie Een definitie veranderen, onder Fabrieken vergelijken.\n\nGaat het om dezelfde periode? Een vakantieweek naast een gewone week zegt weinig.\n\nDoen ze hetzelfde soort werk? Een team met veel spoedklussen scoort anders. Waarom een totaal dan misleidt, staat in Als het totaal iets anders zegt dan de delen."
     ],
     "why": [
      "Is een van de drie nee, dan meet het verschil iets anders dan hoe goed een team werkt."
     ],
     "simpler": [
      "Denk aan twee hardlopers. De een liep vlak, de ander een heuvel op, en de een telde de tijd vanaf de start, de ander vanaf het eerste bord. Zo vergelijk je niets."
     ],
     "ask": [
      "r1",
      "r3"
     ]
    },
    {
     "id": "weeks",
     "title": "Meer dan één week",
     "teach": [
      "Zet de twee teams week na week naast elkaar. In de grafiek staan team A en team B, twaalf weken. De as begint bij 70, niet bij nul. De lijnen kruisen elkaar steeds: nu eens staat de een boven, dan de ander. Gemiddeld zitten ze allebei op 85. Je ziet dus geen blijvend verschil.\n\nBlijft een lijn bijna steeds onder de andere, dan is het de moeite waard om verder te kijken. Wat een signaal is, lees je in Een grafiek met grenzen lezen."
     ],
     "why": [
      "Eén week is te weinig om een team van een ander te onderscheiden. Over weken zie je of het toeval is dat wisselt of een verschil dat blijft."
     ],
     "simpler": [
      "Denk aan twee vrienden die samen darten. Na één worp weet je niet wie beter is. Na een hele avond zie je of er een steeds voorligt of dat het om en om gaat."
     ],
     "pictures": [
      {
       "id": "perf.variation.fair.two",
       "alt": "Twee lijnen over twaalf weken, team A en team B, die elkaar steeds kruisen."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Vorige week had team Noord 88 procent op tijd klaar en team Zuid 79. De manager wil Zuid aanspreken.\n\nZelfde telling? Ja, beide tellen de beloofde datum. Zelfde periode? Ja. Zelfde werk? Nee: Zuid kreeg die week de meeste spoedstoringen. Meer weken? In tien weken stond Noord zes keer boven en Zuid vier keer.\n\nConclusie: er is geen grond om Zuid slechter te noemen. Kijk wel hoe het spoedwerk verdeeld wordt."
     },
     "ask": [
      "r2",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Team Zuid staat weer onderaan, daar moet iets gebeuren.”",
   "recall": [
    {
     "q": "De manager zegt: “Team F is laatste van de zes, ik ga ze erop aanspreken.” Wat zeg je?",
     "options": [
      "“Doe dat vandaag nog, dan weet het team dat de ranglijst telt.”",
      "“Spreek liever de zes teams aan, dan is niemand de dupe.”",
      "“Vraag ze eerst wat er deze week misging, dan weet je de oorzaak.”",
      "“Stonden ze de weken ervoor ook onderaan? Dat zoek ik eerst uit.”"
     ],
     "answer": "“Stonden ze de weken ervoor ook onderaan? Dat zoek ik eerst uit.”",
     "why": "Eén laatste plaats kan toeval zijn. De weken ervoor laten zien of er een blijvend verschil is. Alle zes aanspreken lost niets op, en wie om een oorzaak vraagt, krijgt er een, ook als het toeval was."
    },
    {
     "kind": "all",
     "q": "Je wilt twee fabrieken vergelijken op te late orders. Wat ga je eerst na? Kies alle juiste antwoorden.",
     "options": [
      "Of ze “te laat” op dezelfde manier tellen",
      "Of de cijfers over dezelfde weken gaan",
      "Of de fabrieken even veel mensen in dienst hebben",
      "Of ze hetzelfde soort werk doen",
      "Of de fabrieken hetzelfde doel kregen"
     ],
     "answers": [
      "Of ze “te laat” op dezelfde manier tellen",
      "Of de cijfers over dezelfde weken gaan",
      "Of ze hetzelfde soort werk doen"
     ],
     "why": "Telling, periode en soort werk bepalen of de cijfers te vergelijken zijn. Het aantal mensen en het doel zeggen niet of de cijfers hetzelfde meten."
    },
    {
     "q": "Team Oost heeft in elf van de twaalf weken een lager percentage op tijd dan team West. Ze tellen op dezelfde manier en doen hetzelfde soort werk. De manager vraagt wat je ervan vindt. Wat zeg je?",
     "options": [
      "“Oost werkt slechter, dus Oost moet een plan maken.”",
      "“Dit lijkt geen toeval meer. Ik zoek uit hoe het komt.”",
      "“Bij twee teams staat er één onder, dus dit is toeval.”",
      "“West lag één week onder, dus het wisselt gewoon.”"
     ],
     "answer": "“Dit lijkt geen toeval meer. Ik zoek uit hoe het komt.”",
     "why": "Bij twee even goede teams wisselt de plaats. Elf van de twaalf weken onder is dan heel onwaarschijnlijk. Waardoor het komt, weet je nog niet, dus een oordeel over Oost is te vroeg."
    },
    {
     "q": "Fabriek 1 telt een order op tijd als hij de beloofde datum haalt, fabriek 2 gebruikt de gewijzigde datum. Wat doe je?",
     "options": [
      "Eerst één telling afspreken en daarna pas vergelijken",
      "Het verschil van fabriek 2 er handmatig vanaf trekken",
      "De cijfers vergelijken en de telling in een voetnoot zetten",
      "Fabriek 2 uit de vergelijking laten tot volgend jaar"
     ],
     "answer": "Eerst één telling afspreken en daarna pas vergelijken",
     "why": "Zonder dezelfde telling meet je twee dingen. Met een voetnoot blijft de rangorde staan, en zelf aftrekken is gokken."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Een manager vraagt welk van twee teams beter is. Zet je stappen in volgorde.",
     "items": [
      "Ga na of de twee teams hetzelfde meten",
      "Zet hun weken naast elkaar in één grafiek",
      "Kijk of één team steeds onder het andere ligt",
      "Vertel wat je ziet, ook als dat “geen verschil” is"
     ],
     "why": "Eerst of het te vergelijken is, dan de cijfers over tijd, dan pas een oordeel."
    },
    {
     "kind": "best",
     "q": "Een ploegleider vraagt: “Waarom staan wij laatste?” Je weet het nog niet. Wat is het beste antwoord?",
     "options": [
      "“Dat zoek ik uit, maar ga ervan uit dat jullie iets missen.”",
      "“Daar ga ik niet over, vraag het aan de manager.”",
      "“Laatste zijn is puur toeval, daar hoef je niets mee te doen.”",
      "“Ik zie het nog niet. Ik kijk eerst hoe het de weken ervoor was.”"
     ],
     "answer": "“Ik zie het nog niet. Ik kijk eerst hoe het de weken ervoor was.”",
     "close": "“Daar ga ik niet over, vraag het aan de manager.”",
     "why": "Eerlijk zeggen wat je nog niet weet, met de volgende stap erbij, houdt hem aan boord. Doorverwijzen laat hem staan, en roepen dat het toeval is, weet je ook niet."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een netbeheerder hangt een ranglijst van zes teams op het bord. De operationeel manager zegt: “Team Delta staat onderaan. Ik wil vrijdag een verbeterplan van ze zien.” Je hebt alleen het cijfer van deze week gezien.",
    "ask": "Wat zeg je?",
    "model": "Ik snap dat de laatste plek opvalt. Maar bij zes teams staat er altijd één onderaan, ook als ze even goed zijn. Mag ik eerst de cijfers van de weken ervoor naast elkaar zetten en nagaan of Delta hetzelfde soort werk heeft? Dat heb ik woensdag, ruim voor vrijdag.",
    "rubric": [
     "Legt uit dat iemand altijd laatste is",
     "Vraagt naar meer weken en naar het soort werk",
     "Noemt wanneer hij terugkomt"
    ],
    "pushback": {
     "lines": [
      "Het cijfer is het cijfer, laatste is laatste.",
      "Als ik niets doe, denken ze dat het niet uitmaakt."
     ],
     "model": "Het cijfer klopt, dat betwist ik niet. De vraag is of het verschil blijft. Zeg gerust dat het telt en dat we woensdag samen kijken. Staat Delta week na week onderaan, dan is een plan op zijn plaats.",
     "rubric": [
      "Erkent het cijfer",
      "Houdt vast aan eerst over meer weken kijken",
      "Zegt wanneer de manager gelijk heeft"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom er in een ranglijst altijd iemand laatste is.",
   "terms": [
    {
     "term": "Ranglijst",
     "def": "Teams of vestigingen op volgorde van hun cijfer."
    },
    {
     "term": "Periode",
     "def": "De tijd waarover een cijfer is geteld."
    }
   ]
  },
  {
   "id": "perf.variation.regress",
   "gist": "Na een uitschieter komt meestal een gewonere week; vergelijk een actie daarom met het gewone niveau, niet met de slechtste week.",
   "title": "Na een slechte week komt een betere",
   "pre": [
    {
     "q": "Een team had zijn slechtste week van het jaar. De leider doet niets bijzonders. Wat verwacht je de week erna?",
     "options": [
      "Nog een slechte week, want het gaat nu de verkeerde kant op",
      "Dezelfde soort week, tot iemand iets verandert aan het werk",
      "Een gewonere week, ook al heeft niemand iets veranderd",
      "De beste week van het jaar, om het verlies goed te maken"
     ],
     "answer": "Een gewonere week, ook al heeft niemand iets veranderd",
     "why": "Een uitschieter is vaak deels pech. Die pech komt zelden twee keer op rij, dus de volgende week ligt meestal dichter bij het gewone."
    }
   ],
   "parts": [
    {
     "id": "extreme",
     "title": "Extreem blijft zelden extreem",
     "teach": [
      "De grafiek laat drie weken zien van zes even goede teams. Niemand heeft iets veranderd. Elke week is een ander het laagste team, en het team dat vorige week laagste was, komt weer omhoog. Een ring is het laagste team, een vierkantje het laagste van vorige week.\n\nDit heet terugkeer naar het gemiddelde (regression to the mean). Na een uitschieter, omhoog of omlaag, volgt meestal een gewonere waarde.\n\nLigt een punt buiten de grenzen, wacht dan niet: eerst de telling controleren, dan de oorzaak in het werk zoeken."
     ],
     "why": [
      "Wie dit niet weet, ziet in elk herstel een gevolg van wat hij deed, en in elke terugval een teken dat het misgaat."
     ],
     "simpler": [
      "Denk aan een slechte dag op de fiets: tegenwind, een lekke band, rood licht. De dag erna ga je vaak vlotter, zonder dat je iets anders doet. Zo gewoon is het."
     ],
     "pictures": [
      {
       "id": "perf.variation.regress.three",
       "alt": "Drie weken met dezelfde zes teams. Het laagste team krijgt een merk, en het laagste team van vorige week een ander merk."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "blame",
     "title": "Straf lijkt te werken",
     "teach": [
      "Team C en team D zijn even goed. In week 6 hebben ze allebei een slechte week. Team C krijgt een uitbrander, tegen team D zegt niemand iets.\n\nWat verwacht je van week 7, bij team C en bij team D? Bedenk eerst je antwoord en ga dan verder.",
      "De ring is de slechte week. Daarna zitten beide teams weer rond het gewone niveau van 85, met en zonder uitbrander. De as begint bij 70, niet bij nul.\n\nWie na een slechte week moppert, ziet het vaak beter gaan. Wie na een goede week prijst, ziet het vaak zakken. Tversky en Kahneman beschreven vlieginstructeurs die daaruit afleidden dat straf helpt en lof schaadt. Die conclusie klopt niet. Het was een gesprek, geen proef. Of een uitbrander ooit helpt, zie je hier niet aan."
     ],
     "why": [
      "Eerst voorspellen maakt het verschil zichtbaar tussen wat je denkt dat hielp en wat ook zonder had gebeurd.",
      "Zo wordt een manager strenger dan hij wil, omdat strengheid lijkt te werken en een compliment niet."
     ],
     "simpler": [
      null,
      "Denk aan een kind dat slecht slaapt en de volgende nacht weer goed, met of zonder preek. Wie gepreekt heeft, denkt dat de preek hielp, terwijl het misschien vanzelf kwam."
     ],
     "pictures": [
      {
       "id": "perf.variation.regress.blame",
       "alt": "Twee lijnen over tien weken. Beide teams hebben in week 6 een slechte week van 74 en zitten daarna weer rond 85; alleen team C kreeg een uitbrander."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "action",
     "title": "Heeft de actie geholpen?",
     "model": {
      "id": "perf.variation.regress.action",
      "after": 0
     },
     "teach": [
      "Na de slechtste maand start iemand een actie. De volgende maand is beter, en de actie krijgt de eer. Maar vergeleken met de slechtste maand lijkt bijna alles een verbetering.\n\nVergelijk daarom met het gewone niveau van de maanden ervoor. Ligt de maand na de actie daar ongeveer, dan is er nog niets bewezen."
     ],
     "why": [
      "Een actie die niets doet, kan dan blijven bestaan en geld en tijd kosten, omdat de grafiek haar gelijk lijkt te geven."
     ],
     "simpler": [
      "Denk aan pijn die je het ergst voelt op de dag dat je een middel koopt. Een week later is het minder. Dat kan het middel zijn, of het herstel dat toch al kwam."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "checks",
     "title": "Drie controles",
     "model": {
      "id": "perf.variation.regress.checks",
      "after": 0
     },
     "teach": [
      "Drie controles kun je zelf doen.\n\n1. Vergelijk met het gewone niveau over meer weken of maanden, niet met de slechtste.\n2. Kijk naar een team waar niets gedaan is, liefst ook na een slechte maand. Gaat dat net zo omhoog, dan komt de stijging niet per se door de actie.\n3. Wacht en kijk of het hoger blijft.\n\nOnderzoekers gebruiken een vergelijkingsgroep om dezelfde reden."
     ],
     "why": [
      "Met deze drie controles kun je eerlijk zeggen of er iets veranderd is, ook als dat antwoord “dat weten we nog niet” is."
     ],
     "simpler": [
      "Denk aan een nieuwe meststof. Je kijkt naar de plant met mest, naar een plant zonder mest en of het verschil na een maand nog er is. Eén mooie week zegt weinig."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Een ploeg levert gemiddeld 85 procent op tijd; de maanden van het afgelopen jaar lagen tussen 74 en 94. In maart was het 74 en startte de manager een dagelijkse bespreking. In april is het 84.\n\nTegen maart lijkt dat 10 punten winst. Tegen het gewone niveau is april gewoon. Bij de ploeg ernaast, zonder bespreking, ging het ook van 75 naar 85.\n\nConclusie: nog geen bewijs dat de bespreking iets deed. Kijk drie maanden verder, tegen 85."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Sinds ik ze erop aansprak, gaat het weer goed.”",
   "recall": [
    {
     "q": "Na een uitzonderlijk goede week prijst de leider het team. De week erna zakt het cijfer. Wat is het meest waarschijnlijk?",
     "options": [
      "Het compliment heeft de ploeg lui gemaakt",
      "De goede week was fout geteld en is nu rechtgezet",
      "De ploeg verzet zich omdat ze zich bekeken voelde",
      "Er kwam een gewonere week, los van het compliment"
     ],
     "answer": "Er kwam een gewonere week, los van het compliment",
     "why": "Na een uitschieter naar boven volgt meestal iets gewoners. Of het compliment iets deed, kun je aan deze twee weken niet zien."
    },
    {
     "q": "Team B had een slechte week en kreeg van de manager een uitbrander. De week erna ging het beter. De manager zegt: “Zie je, dat helpt.” Wat zeg je?",
     "options": [
      "“Dan weten we dat een uitbrander werkt, doe dat vaker.”",
      "“Uitbranders werken niet, dat is bewezen.”",
      "“Fijn. Laten we ze nu wekelijks aanspreken, dan blijft het zo.”",
      "“Fijn. Was het na zo’n week niet vanzelf ook beter geworden?”"
     ],
     "answer": "“Fijn. Was het na zo’n week niet vanzelf ook beter geworden?”",
     "why": "Na een slechte week komt meestal een betere. Die ene week zegt niet dat de uitbrander het deed, en ook niet dat uitbranders nooit helpen."
    },
    {
     "q": "Een actie begon na de slechtste maand. De volgende maand is veel beter. Waarmee vergelijk je die maand?",
     "options": [
      "Met het gewone niveau van de maanden ervoor",
      "Met de slechtste maand, want toen begon de actie",
      "Met dezelfde maand van het beste jaar",
      "Met het doel dat de directie voor volgend jaar stelde"
     ],
     "answer": "Met het gewone niveau van de maanden ervoor",
     "why": "Vergeleken met de slechtste maand lijkt bijna elke volgende maand beter. Het gewone niveau laat zien of er echt iets is bijgekomen."
    },
    {
     "kind": "all",
     "q": "Een team zegt dat hun nieuwe overleg helpt. Welke controles kun je doen? Kies alle juiste antwoorden.",
     "options": [
      "Vergelijken met het niveau van de maanden ervoor",
      "Vooral de eerste week na de start bekijken",
      "Een team zonder overleg over dezelfde weken bekijken",
      "Een paar maanden kijken of het hoger blijft",
      "Vragen of het team het overleg prettig vindt"
     ],
     "answers": [
      "Vergelijken met het niveau van de maanden ervoor",
      "Een team zonder overleg over dezelfde weken bekijken",
      "Een paar maanden kijken of het hoger blijft"
     ],
     "why": "Die drie laten zien of het cijfer echt verschoof. Eén week is te kort, en of het prettig is, zegt niets over het cijfer."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Na de slechtste maand van het jaar voerde één team een nieuwe controlelijst in. De maand erna ging het beter. De directeur wil de lijst meteen in alle teams invoeren. Wat is het beste advies?",
     "options": [
      "“Goed idee, hoe sneller de andere teams meedoen, hoe beter.”",
      "“Niet doen, de verbetering was vast gewoon toeval.”",
      "“Eerst een paar maanden kijken, ook bij een team zonder lijst.”",
      "“Eerst vragen wie de lijst prettig vindt, dan beslissen.”"
     ],
     "answer": "“Eerst een paar maanden kijken, ook bij een team zonder lijst.”",
     "close": "“Goed idee, hoe sneller de andere teams meedoen, hoe beter.”",
     "why": "Na een heel slechte maand komt meestal vanzelf een betere. Je weet dus nog niet of de lijst helpt, en ook niet dat ze niets doet. Kijken kost weinig. Invoeren past als het verschil blijft."
    },
    {
     "kind": "match",
     "q": "Drie leidinggevenden vertellen wat er met hun weekcijfer gebeurde nadat ze iets deden. Koppel elke uitspraak aan wat er waarschijnlijk speelt.",
     "pairs": [
      [
       "“Ik sprak ze streng toe en de week erna ging het beter.”",
       "Een gewonere week na een slechte"
      ],
      [
       "“Ik gaf ze een compliment en de week erna ging het minder.”",
       "Een gewonere week na een goede"
      ],
      [
       "“Sinds we elke dag meten, ligt het al maanden hoger.”",
       "Er lijkt echt iets veranderd"
      ]
     ],
     "why": "Wie streng toespreekt of complimenteert, doet dat meestal na een uitschieter, en daarna volgt een gewonere week. Een verschil dat maanden blijft, vraagt een andere verklaring dan toeval."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een onderhoudsbedrijf zegt de teamleider: “Maart was 74 procent op tijd, ik heb ze flink toegesproken, en april was 86. Het werkt.” Je hebt de maanden van het afgelopen jaar gezien: ze lagen tussen 74 en 94, gemiddeld 85.",
    "ask": "Wat zeg je?",
    "model": "Fijn dat april goed was. Tegen maart lijkt het een grote stap, maar april ligt rond het gewone niveau van 85. Dat was na zo’n maand ook zonder toespraak te verwachten. Zullen we de komende drie maanden tegen 85 houden en ernaar kijken bij een ploeg die niets hoorde?",
    "rubric": [
     "Vergelijkt april met het gewone niveau",
     "Zegt dat herstel ook zonder toespraak kon komen",
     "Stelt een concrete controle voor"
    ],
    "pushback": {
     "lines": [
      "Je zegt dus dat mijn gesprek niets deed.",
      "Als ik niets zeg na zo’n maand, denken ze dat het goed is."
     ],
     "model": "Nee, dat zeg ik niet. Met één maand kunnen we het niet zien. Praten na een slechte maand is prima, ga vooral door. Alleen de conclusie dat het werkt, zou ik nog niet trekken.",
     "rubric": [
      "Ontkent het gesprek niet",
      "Houdt vast dat één maand niet genoeg is",
      "Laat de teamleider zijn gesprek houden"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een uitbrander na een slechte week lijkt te werken.",
   "terms": [
    {
     "term": "Terugkeer naar het gemiddelde",
     "def": "Na een uitschieter volgt meestal een gewonere waarde (regression to the mean)."
    },
    {
     "term": "Gewone niveau",
     "def": "Waar een cijfer over meer weken of maanden rond beweegt."
    },
    {
     "term": "Vergelijkingsgroep",
     "def": "Een team waar niets is gedaan, om naast te leggen."
    }
   ]
  },
  {
   "id": "perf.variation.smallcounts",
   "gist": "Bij kleine aantallen weegt één geval zwaar; toon het aantal erbij, neem perioden samen of deel in groepen in plaats van een ranglijst.",
   "title": "Kleine aantallen en ranglijsten",
   "pre": [
    {
     "q": "Van 6 vestigingen staan de twee kleinste helemaal boven en helemaal onder in de ranglijst. Wat is daarvan de meest waarschijnlijke reden?",
     "options": [
      "Kleine vestigingen worden slechter aangestuurd dan grote",
      "Bij een klein aantal weegt één order heel zwaar mee",
      "Grote vestigingen tellen hun orders op een andere manier",
      "De ranglijst is op de verkeerde datum gemaakt"
     ],
     "answer": "Bij een klein aantal weegt één order heel zwaar mee",
     "why": "Eén te late order op vijf is twintig punten. Op tweehonderd is het een half punt. Daarom schieten kleine vestigingen naar beide uiteinden."
    }
   ],
   "parts": [
    {
     "id": "small",
     "title": "Klein betekent wild",
     "teach": [
      "In de grafiek staan zes verzonnen vestigingen, met het deel van de orders dat op tijd was. Een ring is een kleine vestiging: die staan bovenaan en onderaan. De grote liggen dicht bij elkaar. Bij 5 orders is één te late order 20 punten, bij 200 een half punt.\n\nDe statisticus Wainer beschreef dit voor nierkanker per Amerikaans district: de laagste én de hoogste cijfers kwamen uit dunbevolkte districten. Soms doet grootte zelf ook iets, dat kan naast elkaar bestaan."
     ],
     "why": [
      "Zonder dit te weten geef je de kleinste vestiging de prijs of de schuld, terwijl het aantal het meeste verklaart."
     ],
     "simpler": [
      "Denk aan een quiz met twee vragen naast een quiz met honderd vragen. Bij twee vragen haalt iemand makkelijk alles goed of alles fout. Bij honderd komt iedereen dichter bij zijn eigen niveau."
     ],
     "pictures": [
      {
       "id": "perf.variation.smallcounts.sites",
       "alt": "Liggende staven: zes vestigingen op volgorde, met het aantal orders bij elke naam. De kleine vestigingen staan bovenaan en onderaan."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "count",
     "title": "Aantal naast percentage",
     "model": {
      "id": "perf.variation.smallcounts.count",
      "after": 0
     },
     "teach": [
      "Toon het aantal naast het percentage, zoals 3 van 5. Dan ziet de lezer hoeveel het cijfer kan dragen. Perioden samennemen helpt bij kleine aantallen. Tel alle orders van die maanden op, tel ook alle orders op tijd op, en deel dan pas.\n\nBij ongevallencijfers speelt hetzelfde: zie Veiligheidsindicatoren: LTIF, voorlopende indicatoren en de wet van Campbell."
     ],
     "why": [
      "Een percentage zonder aantal nodigt uit tot vergelijken. Met het aantal erbij stelt de lezer zelf de goede vraag."
     ],
     "simpler": [
      "Denk aan een restaurant met twee beoordelingen van vijf sterren. Je kijkt ook hoeveel mensen stemden. Over een heel jaar stemmen er meer, en dan zegt het cijfer meer."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "group",
     "title": "Rangschikken of groeperen",
     "model": {
      "id": "perf.variation.smallcounts.group",
      "after": 0
     },
     "teach": [
      "Een ranglijst geeft plek 1 tot 6, ook als het verschil toeval is. Groeperen is eerlijker: duidelijk beter, gewoon, duidelijk slechter, met de meeste in “gewoon”. Wat “duidelijk” is, bepaal je met grenzen; die staan in de volgende stap. Heeft een vestiging te weinig orders, zeg dat dan.\n\nWat een ranglijst met mensen kan doen, staat in de les Meten om te leren of om te oordelen van de module Gedrag en prikkels. Grenzen voor aantallen staan in De juiste regelkaart kiezen."
     ],
     "why": [
      "Een volgorde suggereert dat plek 3 beter is dan plek 4. Een groep zegt wat je wel kunt zien."
     ],
     "simpler": [
      "Denk aan cijfers voor een opstel. Een verschil van een tiende zegt weinig. Zeggen “goed, voldoende, onvoldoende” is eerlijker dan iedereen een eigen plek geven."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "funnel",
     "title": "Hoe ver gaat toeval?",
     "teach": [
      "Hoe klein een vestiging is, bepaalt hoe ver toeval haar cijfer kan duwen. Stel dat alle vestigingen even goed zijn en gemiddeld 85 procent halen. Kijk wat er dan past bij toeval:\n\n• 5 orders: 20 tot 100 procent\n• 20 orders: 55 tot 100 procent\n• 100 orders: 73 tot 95 procent\n• 400 orders: 79 tot 90 procent\n\nDat zijn de grenzen voor die grootte. Je hoeft ze niet uit te rekenen; vraag ze aan een analist.",
      "Ligt een vestiging binnen haar grenzen, dan zegt haar plek op een ranglijst niets. Ligt ze erbuiten, dan is dat een signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken.\n\nIn één grafiek heet dit een trechterplot (funnel plot). Elke stip is een vestiging. Hoe verder naar rechts, hoe meer orders; omhoog staat het percentage op tijd, vanaf 50. De streepjeslijn is het gemiddelde. De stippellijnen zijn de grenzen: door toeval alleen valt een vestiging er bijna nooit buiten. Eén vestiging ligt buiten de grenzen: de ring."
     ],
     "why": [
      "Een kleine vestiging mag verder afwijken dan een grote. Met één grens voor iedereen krijgt de kleinste steeds de schuld of de prijs.",
      "Zo ga je alleen op bezoek waar waarschijnlijk iets aan de hand is, en niet bij wie deze maand pech had."
     ],
     "simpler": [
      "Denk aan een munt. Gooi je vijf keer, dan kan het vijf keer kop zijn. Gooi je honderd keer, dan zit je altijd ergens rond de helft. Hoe vaker je gooit, hoe kleiner de rol van toeval.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.smallcounts.funnel",
       "alt": "Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén vestiging, met 180 orders en 68 procent, ligt onder de grens."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Vier depots, te late leveringen deze maand: depot Noord 1 van 4, depot Oost 45 van 300, depot Zuid 80 van 320, depot West 2 van 6. De directie wil vrijdag een ranglijst.",
      "ask": "Wat laat jij zien, en wat zeg je over depot Zuid?",
      "reveal": "Geen ranglijst. Toon bij elk depot het aantal: 1 van 4, 45 van 300, 80 van 320, 2 van 6. Noord en West zijn te klein om te rangschikken; neem meer maanden samen. Zuid heeft 25 procent te laat en Oost 15, allebei op driehonderd orders of meer. Dat verschil is te groot om te negeren. Vraag eerst of ze hetzelfde tellen en hetzelfde soort werk doen."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Depot West is dit jaar onze beste en de slechtste van vorige maand.”",
   "recall": [
    {
     "q": "Een kleine vestiging haalt 100 procent op tijd en staat bovenaan. De directie wil haar aanpak overal invoeren. Wat zeg je?",
     "options": [
      "“Goed plan, een score van 100 procent spreekt voor zich.”",
      "“Kleine vestigingen tellen niet mee, die kun je weglaten.”",
      "“Met zo weinig orders kan dat toeval zijn. Kijken we over een jaar?”",
      "“Geef liever de grootste vestiging de prijs, die heeft het meeste werk.”"
     ],
     "answer": "“Met zo weinig orders kan dat toeval zijn. Kijken we over een jaar?”",
     "why": "Bij weinig orders is 100 procent snel gehaald. Over een jaar zie je of het blijft. Weglaten of de grootste belonen lost niet op dat je het nog niet weet."
    },
    {
     "q": "Een vestiging heeft weinig orders, dus je neemt drie maanden samen tot één percentage te late orders. Van elke maand weet je hoeveel orders er waren en hoeveel te laat kwamen. Hoe reken je dat uit?",
     "options": [
      "Het gemiddelde nemen van de drie maandpercentages",
      "De maand met de meeste orders als cijfer gebruiken",
      "De beste maand van de drie als cijfer voor de vestiging nemen",
      "Te late orders en alle orders optellen en dan delen"
     ],
     "answer": "Te late orders en alle orders optellen en dan delen",
     "why": "Zo telt een drukke maand zwaarder mee dan een stille. Bij het gemiddelde van drie percentages weegt een maand met weinig orders even zwaar, en dat vertekent het beeld."
    },
    {
     "kind": "all",
     "q": "De manager wil acht depots op een ranglijst naar het percentage orders dat op tijd was. Sommige depots hebben maar weinig orders. Wat kun je beter voorstellen? Kies alle juiste antwoorden.",
     "options": [
      "Een ranglijst met één cijfer achter de komma erbij",
      "De depots met hun percentage en aantal orders ernaast",
      "Het gemiddelde van de acht percentages als één cijfer",
      "Drie groepen: duidelijk beter, gewoon, duidelijk slechter",
      "Een lijst van de depots met het laagste percentage"
     ],
     "answers": [
      "De depots met hun percentage en aantal orders ernaast",
      "Drie groepen: duidelijk beter, gewoon, duidelijk slechter"
     ],
     "why": "Het aantal orders en de groepen laten zien wat je echt weet. Een ranglijst doet alsof elk verschil iets betekent, en één gemiddelde verbergt welk depot afwijkt."
    },
    {
     "q": "Alle vestigingen samen leveren 85 procent op tijd, een kleine vestiging 70. Een analist rekent uit dat een vestiging die even goed werkt als de rest, met zo weinig orders tussen 55 en 100 procent kan uitkomen. Dat zijn haar grenzen. Wat zeg je?",
     "options": [
      "Ze zit 15 punten lager, dus daar is iets mis",
      "Ze doet het prima, want ze zit binnen de grenzen",
      "Die 70 kan hier gewoon door toeval komen",
      "De grenzen zijn te ruim om iets te kunnen zien"
     ],
     "answer": "Die 70 kan hier gewoon door toeval komen",
     "why": "70 ligt binnen wat toeval kan geven. Dat bewijst niet dat ze het goed doet: met meer maanden samen weet je meer. Bij weinig orders telt elke order zwaar, daarom zijn de grenzen zo ruim."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "De directeur zegt: “Ik wil weten wie de slechtste vestiging is, punt.” Wat is het beste antwoord?",
     "options": [
      "“Dat kan ik niet zeggen, want toeval speelt hier mee.”",
      "“Hier is de ranglijst, de onderste is de slechtste.”",
      "“Ik laat zien wie duidelijk afwijkt en wie nog niet.”",
      "“Geef me een maand, dan staat de ranglijst vast.”"
     ],
     "answer": "“Ik laat zien wie duidelijk afwijkt en wie nog niet.”",
     "close": "“Dat kan ik niet zeggen, want toeval speelt hier mee.”",
     "why": "Zo krijgt hij een antwoord dat klopt. Weigeren geeft niets, en de onderste van een lijst is niet vanzelf de slechtste, ook niet na een maand."
    },
    {
     "kind": "match",
     "q": "Koppel elke situatie aan wat je doet om het eerlijk te tonen.",
     "pairs": [
      [
       "Een vestiging met vier orders per maand",
       "Perioden samennemen"
      ],
      [
       "Een percentage op een scherm zonder verdere uitleg",
       "Het aantal erbij zetten"
      ],
      [
       "Acht depots en de vraag om een volgorde",
       "In groepen delen"
      ]
     ],
     "why": "Weinig gevallen vraagt om meer periode, een los percentage om het aantal en een verzoek om volgorde om groepen."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een regionaal bedrijf staat depot West bovenaan met 100 procent op tijd, 4 orders. Depot Zuid staat onderaan met 82 procent van 250 orders. De directeur wil West belonen en Zuid aanspreken.",
    "ask": "Wat zeg je?",
    "model": "Mag ik één ding vooraf zeggen? West had vier orders, dan is 100 procent al snel gehaald. Zuid heeft er 250, dat cijfer zegt meer. Ik zou de aantallen erbij zetten en over een jaar kijken. Voor Zuid vraag ik de analist om grenzen, voor we iemand aanspreken.",
    "rubric": [
     "Noemt dat West te weinig orders heeft om te rangschikken",
     "Noemt de aantallen naast de percentages",
     "Stelt voor over meer tijd of met grenzen te kijken"
    ],
    "pushback": {
     "lines": [
      "Dan beloon ik niemand, dat motiveert niemand.",
      "Zuid is gewoon onderaan, dat zie ik zelf."
     ],
     "model": "Belonen kan, maar niet op vier orders. Kies iets dat West zelf kan sturen en dat over meer tijd te zien is. Bij Zuid zou ik eerst kijken of 82 duidelijk onder de rest ligt, met grenzen. Is dat zo, dan is een gesprek terecht.",
     "rubric": [
      "Ontkent het belang van belonen niet",
      "Houdt vast aan aantallen voor een oordeel",
      "Zegt wanneer een gesprek met Zuid terecht is"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom kleine vestigingen zo vaak bovenaan en onderaan staan.",
   "terms": [
    {
     "term": "Trechterplot",
     "def": "Een grafiek met elke vestiging als stip en grenzen die dichter bij elkaar komen naarmate het aantal groter is (funnel plot)."
    },
    {
     "term": "Perioden samennemen",
     "def": "Meer weken of maanden optellen zodat er genoeg gevallen zijn."
    }
   ]
  },
  {
   "id": "perf.variation.boardcompare",
   "gist": "Kijk wat een vergelijking met vorig jaar, budget of jaar tot nu toe verbergt, en breng de betere zelf mee, onder vier ogen.",
   "title": "De vergelijking die de directie maakt",
   "pre": [
    {
     "q": "Deze maand levering op tijd 85 procent, dezelfde maand vorig jaar 96. De directeur schrikt. Wat wil je als eerste weten?",
     "options": [
      "Of dezelfde maand vorig jaar een gewone maand was",
      "Wie er deze maand verantwoordelijk was voor de levering",
      "Hoe groot de daling in procentpunten is geweest",
      "Of de directeur vorig jaar ook al zo schrok"
     ],
     "answer": "Of dezelfde maand vorig jaar een gewone maand was",
     "why": "Een uitschieter vorig jaar kan de daling veroorzaken, ook als deze maand gewoon is. Een naam zoeken helpt niet zolang je niet weet of er iets aan de hand is."
    }
   ],
   "parts": [
    {
     "id": "lastyear",
     "title": "Tegen vorig jaar",
     "teach": [
      "December naast december zetten is slim als er een seizoen is. Maar je meet dan tegen één maand, en die kan een uitschieter zijn.\n\nIn de grafiek staan 24 maanden; de as begint bij 70, niet bij nul. Het gewone niveau is ongeveer 85. De ring is dezelfde maand vorig jaar: 96. Het vierkantje is deze maand: 85, heel gewoon. Toch ziet de directie een daling van 11 punten. Vraag ook wat er vorig jaar anders was: een telfout, of iets goeds dat je kunt herhalen?"
     ],
     "why": [
      "Een daling ten opzichte van een uitschieter leidt tot actie tegen niets, en een stijging tegen een slechte maand tot lof zonder reden."
     ],
     "simpler": [
      "Denk aan iemand die zegt dat hij veel minder slaapt dan op vakantie. Dat klopt, maar de vakantie was de uitzondering. Je wilt weten hoe hij slaapt in een gewone week."
     ],
     "pictures": [
      {
       "id": "perf.variation.boardcompare.years",
       "alt": "Een lijn over 24 maanden rond 85 procent, met een uitschieter in maand 12 en een merk bij maand 24."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "budget",
     "title": "Tegen budget",
     "teach": [
      "Een budget is een schatting die maanden eerder is gemaakt, soms als onderhandeling. Een verschil kan zeggen dat het werk anders liep, of dat de schatting niet klopte.\n\nVraag daarom: hoe is dit budget gemaakt, en is er sindsdien iets veranderd, zoals het aantal orders of de prijs van materiaal?"
     ],
     "why": [
      "Klopte de schatting niet, dan krijgt het team lof of schuld voor een gok die een ander maanden eerder deed."
     ],
     "simpler": [
      "Denk aan een vakantiebudget. Je gaf meer uit omdat de prijzen stegen en je een extra dag bleef. Dat zegt niets over hoe zuinig je was, wel over de schatting."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "ytd",
     "title": "Wat het jaarcijfer verbergt",
     "teach": [
      "Het jaar tot nu toe telt alle maanden samen. Een goede start kan een slecht kwartaal dekken.\n\nDe grafiek toont het cijfer per maand en het jaar tot nu toe, met elke maand evenveel orders. De as begint bij 75, niet bij nul. Januari tot maart waren 95, daarna 83, 82 en 84. Het jaar tot nu toe is in juni 89: boven het doel van 88, terwijl de laatste drie maanden er allemaal onder lagen."
     ],
     "why": [
      "Een groen jaarcijfer haalt de aandacht weg van een probleem dat al drie maanden loopt."
     ],
     "simpler": [
      "Denk aan een spaarpot die na een goede start nog vol lijkt. Als je de laatste maanden alleen maar uitgaf, zie je dat pas als je per maand kijkt."
     ],
     "pictures": [
      {
       "id": "perf.variation.boardcompare.ytd",
       "alt": "Twee lijnen over zes maanden: de waarde per maand en het jaar tot nu toe, met een streep voor het doel."
      }
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "better",
     "title": "Een betere vergelijking meenemen",
     "teach": [
      "Zeg niet alleen dat een vergelijking niet klopt, breng een betere mee. Bijvoorbeeld de laatste twaalf maanden in één lijn, of deze maand naast het gewone niveau, of de laatste drie maanden naast het doel.\n\nHoud het op één pagina, met bron en periode erbij. Zo kan de ander het zelf controleren."
     ],
     "why": [
      "Kritiek zonder alternatief voelt als een aanval. Een beter beeld geeft de ander iets om mee te werken."
     ],
     "simpler": [
      "Denk aan een vriend die zegt dat jouw route een omweg is. Hij helpt pas als hij ook de kaart laat zien. Met de kaart kun je zelf kiezen."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "polite",
     "title": "Beleefd tegenspreken",
     "teach": [
      "Spreek de ander onder vier ogen, vóór de vergadering. Begin bij wat klopt: “Dat klopt, we zitten elf punten lager.” Leg dan jouw vergelijking ernaast, als vraag: “Mag ik je de andere maanden laten zien?” Laat hem die zelf aan de rest tonen.\n\nHoor je het pas in de vergadering, wacht dan tot na afloop. Valt er meteen een besluit, vraag dan: “Mag ik er één grafiek bij laten zien?”\n\nDit is ervaring uit de praktijk, niet onderzocht. Twijfel je, vraag dan eerst je projectleider."
     ],
     "why": [
      "Wie in een zaal gelijk krijgt, verliest vaak het gesprek daarna. Onder vier ogen kan de ander zijn beeld aanpassen zonder verlies."
     ],
     "simpler": [
      "Denk aan spinazie tussen de tanden van je baas. Je zegt het niet in de vergadering, wel even apart en zonder ophef. Hij kan het zelf oplossen."
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. De directeur heeft de dia klaar: “Levering op tijd 11 punten lager dan vorig jaar.” De vergadering is morgen. Je weet dat maand 12 vorig jaar 96 was en de andere maanden rond 85.",
      "ask": "Wat doe je vandaag?",
      "reveal": "Vraag of hij vijf minuten heeft. Begin bij wat klopt: “De elf punten kloppen.” Vraag dan: “Mag ik u de 24 maanden laten zien? Die ene maand vorig jaar was een uitschieter.” Geef hem de grafiek en laat hem zelf kiezen wat hij ermee doet."
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We zijn elf punten gezakt ten opzichte van vorig jaar.”",
   "recall": [
    {
     "q": "De directie zegt: “De levering op tijd ligt elf punten lager dan in dezelfde maand vorig jaar.” Jij weet dat die maand van vorig jaar ver boven de maanden eromheen lag. Wat zeg je?",
     "options": [
      "“De daling klopt, maar die ene maand vorig jaar was ongewoon hoog.”",
      "“Dat is gewoon toeval, zo’n daling hoort bij dit cijfer.”",
      "“Vergelijk liever met vorige maand, dat geeft een eerlijker beeld.”",
      "“Daar hebt u gelijk in, we moeten direct iets doen aan levering.”"
     ],
     "answer": "“De daling klopt, maar die ene maand vorig jaar was ongewoon hoog.”",
     "why": "Je begint bij wat klopt en voegt toe wat ontbreekt. Dat het toeval is, weet je niet zonder de andere maanden. Vorige maand is weer maar één maand. En meteen handelen lost niets op als deze maand gewoon is."
    },
    {
     "q": "De kosten liggen 8 procent boven het budget. Welke vraag stel je als eerste?",
     "options": [
      "Hoe is het budget gemaakt, en wat veranderde er daarna?",
      "Wie heeft deze maand het meeste geld uitgegeven?",
      "Kunnen we het budget voortaan strakker maken?",
      "Welke ploeg veroorzaakte het verschil met het budget?"
     ],
     "answer": "Hoe is het budget gemaakt, en wat veranderde er daarna?",
     "why": "Een budget is een schatting. Eerst weten of de schatting of het werk afweek, dan pas een oordeel."
    },
    {
     "q": "Je maakt een overzicht voor de directie. Alle maanden van dit jaar bij elkaar halen het doel, maar de laatste drie maanden lagen er elk onder. Wat toon je?",
     "options": [
      "Het jaarcijfer, want dat vat de maanden samen",
      "De drie maanden apart, naast het jaar tot nu toe",
      "Een doel dat lager ligt, zodat beide groen zijn",
      "Het cijfer van de beste maand, als voorbeeld"
     ],
     "answer": "De drie maanden apart, naast het jaar tot nu toe",
     "why": "Zo ziet de lezer de goede start én wat er daarna gebeurde. Het doel verlagen verbergt het probleem."
    },
    {
     "q": "Een directeur vergelijkt deze maand met een uitzonderlijk goede maand en schrikt van de daling. Je vindt die vergelijking misleidend en gaat met hem praten. Wat neem je mee?",
     "options": [
      "Een uitleg over statistiek, zodat hij de vergelijking kan beoordelen",
      "Een betere vergelijking op één pagina, met bron en periode",
      "De mening van collega’s dat zijn vergelijking niet klopt",
      "Een voorstel om de dia’s voortaan zelf te maken"
     ],
     "answer": "Een betere vergelijking op één pagina, met bron en periode",
     "why": "Met een beeld dat hij kan controleren, kan hij zelf kiezen. Na een uitleg over statistiek heeft hij nog steeds geen betere vergelijking, en de mening van anderen zet hem klem."
    },
    {
     "kind": "best",
     "q": "In de vergadering vergelijkt de directeur deze maand met een uitzonderlijk goede maand, zodat het slecht lijkt. Jij weet dat de andere maanden ongeveer net zo waren als deze. Er wordt vandaag niets besloten. Wat kun je het beste doen?",
     "options": [
      "Ik zeg het in de vergadering, rustig en beleefd, waar de anderen bij zijn",
      "Ik mail na afloop de betere grafiek aan iedereen die erbij was",
      "Ik vraag hem na afloop apart en laat hem de andere maanden zien",
      "Ik vraag de financieel manager of zij het hem wil vertellen"
     ],
     "answer": "Ik vraag hem na afloop apart en laat hem de andere maanden zien",
     "close": "Ik mail na afloop de betere grafiek aan iedereen die erbij was",
     "why": "Zo kan hij het zelf rechtzetten. In de zaal of per mail aan iedereen moet hij zich verdedigen, ook als je beleefd bent. Via een ander hoort hij dat jij over hem praat. Haast is er niet, want er wordt niets besloten."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Een directeur heeft een dia klaar die deze maand vergelijkt met een uitzonderlijk goede maand. Je wilt hem laten zien dat dat misleidt. Zet de stappen in volgorde.",
     "items": [
      "Vraag hem kort apart, vóór de vergadering",
      "Begin met wat aan zijn cijfer klopt",
      "Leg je eigen vergelijking ernaast, met een vraag erbij",
      "Laat hem jouw vergelijking zelf aan de anderen tonen"
     ],
     "why": "Eerst onder vier ogen, dan instemmen met wat klopt, daarna het betere beeld. Vertelt hij het zelf, dan blijft het zijn verhaal."
    },
    {
     "kind": "match",
     "q": "Een overzicht zet een cijfer op drie manieren naast iets anders. Koppel elke vergelijking aan wat ze kan verbergen.",
     "pairs": [
      [
       "Tegen dezelfde maand vorig jaar",
       "Dat die maand van toen ongewoon hoog of laag was"
      ],
      [
       "Tegen het budget",
       "Dat de schatting vooraf niet klopte"
      ],
      [
       "Het jaar tot nu toe",
       "Dat de laatste maanden slecht waren na een goede start"
      ]
     ],
     "why": "Elke maat heeft een eigen blinde vlek. Wie die kent, weet welke vraag erbij hoort: was die maand gewoon, hoe is de schatting gemaakt, en hoe liep het de laatste maanden?"
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Op de gang zegt de directeur: “Levering op tijd staat dit jaar op 89, boven het doel van 88. Morgen zeg ik het managementteam dat het goed gaat.” Jij hebt de maanden gezien. Januari tot en met maart waren 95, april, mei en juni waren 83, 82 en 84.",
    "ask": "Wat zeg je?",
    "model": "Dat klopt, over het hele jaar zitten we boven het doel. Hebt u twee minuten? Ik heb de maanden op één pagina gezet. Het eerste kwartaal was 95. De laatste drie maanden waren 83, 82 en 84, alle drie onder het doel. Wilt u die erbij laten zien? Dan hoort het team het morgen van u.",
    "rubric": [
     "Begint bij wat klopt",
     "Zet de laatste drie maanden naast het jaarcijfer",
     "Laat de directeur zelf kiezen en vertellen"
    ],
    "pushback": {
     "lines": [
      "De dia’s zijn klaar, daar ga ik nu niet meer aan sleutelen.",
      "We sturen op het jaarcijfer, en dat is groen."
     ],
     "model": "Uw dia kan blijven zoals hij is, want het jaarcijfer klopt. Deze pagina kunt u er zo achter zetten. Vraagt iemand hoe het de laatste maanden gaat, dan hebt u het antwoord bij de hand. Gaat het zo door, dan zakt het jaarcijfer ook onder het doel. U beslist wat u laat zien.",
     "rubric": [
      "Laat het jaarcijfer staan",
      "Biedt een kleine stap die nu nog kan",
      "Legt uit wat de directeur eraan heeft"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je iemand beleefd tegenspreekt op een vergelijking.",
   "terms": [
    {
     "term": "Jaar tot nu toe",
     "def": "Alle maanden van dit jaar samen, tot en met de laatste."
    },
    {
     "term": "Budget",
     "def": "Wat vooraf is geschat of afgesproken dat iets zal kosten of opleveren."
    },
    {
     "term": "Onder vier ogen",
     "def": "Alleen met de persoon zelf, zonder anderen erbij."
    }
   ]
  },
  {
   "id": "perf.variation.react",
   "gist": "Bij een cijfer kun je ingrijpen, uitzoeken of laten; ook laten is een keuze, en die zeg je hardop.",
   "title": "Ingrijpen, uitzoeken of laten",
   "pre": [
    {
     "q": "Een weekcijfer valt tegen en iedereen in het overleg kijkt naar de teamleider. Welke keuzes heeft hij?",
     "options": [
      "Ingrijpen, omdat een tegenvaller nu eenmaal actie vraagt",
      "Ingrijpen of wachten tot iemand anders erover begint",
      "Ingrijpen, eerst uitzoeken of bewust niets veranderen",
      "Uitzoeken door wie het komt, en die persoon aanspreken"
     ],
     "answer": "Ingrijpen, eerst uitzoeken of bewust niets veranderen",
     "why": "Er zijn drie reacties. Niets veranderen hoort daar ook bij, als je het bewust kiest en zegt."
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Drie reacties",
     "model": {
      "id": "perf.variation.react.three",
      "after": 1
     },
     "teach": [
      "Ligt er een cijfer op tafel, dan kun je drie dingen doen.\n\nIngrijpen: je verandert nu iets in het werk. Dat past als je weet wat er mis is en wat helpt.\n\nUitzoeken: je vraagt eerst wat er speelt, met een naam en een datum. Dat past als er iets lijkt te zijn, maar je weet niet wat.\n\nBewust laten: je verandert niets. Dat past als je niets bijzonders ziet en het niveau goed genoeg is.",
      "Dit gaat over gewone cijfers. Eén ernstig geval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet."
     ],
     "why": [
      "Wie alleen “actie of geen actie” kent, grijpt in voor hij weet waarin, of schuift het cijfer stil opzij.",
      "Een ernstig geval vraagt niet om tellen of afwachten, omdat er iemand gewond kan raken."
     ],
     "simpler": [
      "Denk aan een piepje in je auto. Je kunt nu stoppen en iets doen, je kunt de garage laten kijken, of je rijdt door omdat je het geluid kent.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "wrong",
     "title": "Twee manieren om je te vergissen",
     "teach": [
      "Je kunt je op twee manieren vergissen. Gereageerd op ruis: er was niets bijzonders en je reageert toch. Mensen verdoen tijd en het werk kan er onrustiger van worden. Iets echts gemist: er is wel iets veranderd en je laat het liggen. Het probleem loopt door.\n\nIn de tabel staat “iets bijzonders” of “niets bijzonders” tegenover “je reageert” of “je reageert niet”. Je ziet ook de goede uitkomsten: terecht gereageerd en terecht gelaten. Ook uitzoeken is reageren. In “Waar regelgrenzen vandaan komen” heten de vergissingen de twee fouten van Deming."
     ],
     "why": [
      "Geen enkele keuze is zonder risico. Wie nooit iets wil missen, gaat vanzelf vaker op ruis reageren."
     ],
     "simpler": [
      "Denk aan een rookmelder. Gaat hij af bij elke snee brood, dan is dat lastig. Blijft hij stil bij een echte brand, dan is dat erger. Beide kunnen gebeuren."
     ],
     "pictures": [
      {
       "id": "perf.variation.react.ways",
       "alt": "Tabel met iets bijzonders of niets bijzonders tegen reageren of niet: twee goede uitkomsten en twee vergissingen."
      }
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "leave",
     "title": "Laten is ook kiezen",
     "teach": [
      "Niets veranderen kan een goed besluit zijn. Dan zeg je het ook. Zeg vier dingen: wat je ziet, dat je niets verandert, wanneer je weer kijkt en wat voor jou reden is om het toch uit te zoeken.\n\n“Levering op tijd is 83. De laatste twintig weken lag het tussen 82 en 88. We veranderen niets. Maandag kijk ik weer. Zakt het onder de 82, dan zoek ik het uit.”",
      "Zeg je niets, dan denkt de een dat het geregeld is en de ander dat het niemand kan schelen. Is er nog geen grafiek met grenzen, die laat zien hoe ver het cijfer normaal beweegt? Noteer dan “nog te vroeg om te zeggen”, en wie die grafiek regelt.\n\nIs het cijfer al lang niet goed genoeg, laat het dan niet: dat hoort in een verbeterproject."
     ],
     "why": [
      "Een uitgesproken keuze kan iemand tegenspreken of aanvullen. Wie zwijgt, geeft de anderen niets om op te reageren.",
      "Mensen vullen stilte zelf in, en ieder doet dat anders."
     ],
     "simpler": [
      "Denk aan een arts die zegt: “We geven nu geen medicijn. Komt u over twee weken terug.” Je weet dat er is gekeken. Loopt de arts zonder woord de kamer uit, dan weet je niets.",
      null
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "example",
     "title": "Een voorbeeld: klachten",
     "teach": [
      "Een teamleider ziet tien klachten deze week, na zeven vorige week. Voor hij iets verandert, kijkt hij naar de weken ervoor en leest hij de klachten."
     ],
     "why": [
      "Twee weken naast elkaar laten niet zien of tien veel is. De weken ervoor en de klachten zelf wel."
     ],
     "simpler": [
      "Denk aan een winkelier met een drukke dag. Voor hij extra personeel belt, kijkt hij hoe druk zijn andere dagen waren en wie er nu in de rij staat."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Bij een installatiebedrijf kwamen in de twaalf weken hiervoor 7, 9, 6, 8, 11, 7, 9, 8, 6, 9, 8 en 7 klachten binnen. Deze week zijn het er 10.\n\nWat zie je? Tien past bij wat eerder gebeurde. De klachten gaan over verschillende dingen en er zit geen ernstig geval bij.\n\nHet bedrijf wil gemiddeld op hoogstens negen uitkomen, en dat lukt.\n\nKeuze: laten. Je zegt: “Ik zie nog niets ongewoons, maar het is te vroeg om het zeker te zeggen. We veranderen niets. Ik vraag de analist om een grafiek met grenzen en kijk maandag weer. Gaan meer klachten over hetzelfde, dan zoek ik dat uit.”"
     },
     "ask": [
      "r4",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Er moet nu wel iets gebeuren.”",
   "recall": [
    {
     "q": "Offertes duren deze week twee keer zo lang als in elke week van het afgelopen half jaar. Niemand weet waardoor. Welke reactie past?",
     "options": [
      "Uitzoeken: iemand kijkt voor vrijdag wat er speelt",
      "Ingrijpen: vanaf morgen een extra controle op offertes",
      "Laten: een hogere week hoort er nu eenmaal bij",
      "Ingrijpen: de planning van de offertes omgooien"
     ],
     "answer": "Uitzoeken: iemand kijkt voor vrijdag wat er speelt",
     "why": "Dit is niet gewoon, maar je weet niet wat er speelt. Ingrijpen is dan gokken, en laten mist misschien iets echts."
    },
    {
     "q": "Een ploeg maakte de laatste vijftien weken tussen de 5 en 14 fouten per week. Deze week zijn het er 12, en de ploeg gooit meteen de werkvolgorde om. Hoe beoordeel je die reactie?",
     "options": [
      "Iets echts gemist, want 12 is bijna het hoogste aantal",
      "Geen vergissing, want een nieuwe werkvolgorde kan geen kwaad",
      "Terecht gereageerd, want 12 fouten zijn er te veel",
      "Gereageerd op gewoon op en neer, want 12 valt tussen 5 en 14"
     ],
     "answer": "Gereageerd op gewoon op en neer, want 12 valt tussen 5 en 14",
     "why": "Twaalf past bij de weken ervoor. De verandering kost tijd en kan het werk onrustiger maken. Is het niveau te hoog, dan hoort dat in een verbeterproject, niet in een reactie op één week."
    },
    {
     "kind": "match",
     "q": "Koppel elk geval uit een magazijn aan het oordeel dat erbij past.",
     "pairs": [
      [
       "Een week als alle andere, en toch een nieuwe werkwijze ingevoerd",
       "Gereageerd terwijl er niets bijzonders was"
      ],
      [
       "Een nieuwe leverancier levert steeds later en niemand kijkt ernaar",
       "Iets echts gemist"
      ],
      [
       "Een gewone week, genoteerd en verder niets",
       "Terecht niets gedaan"
      ],
      [
       "Een kapotte printer op de inpaktafel, dezelfde dag vervangen",
       "Terecht gereageerd"
      ]
     ],
     "why": "Kijk bij elk geval naar twee dingen: was er iets bijzonders, en is er gereageerd? Reageren op gewoon op en neer kost tijd; iets echts laten liggen laat het probleem doorlopen."
    },
    {
     "kind": "all",
     "q": "Een weekcijfer valt tegen. Je hebt ernaar gekeken en besluit er nu niet op te reageren. Wat zeg je daarbij tegen je team? Kies alle juiste antwoorden.",
     "options": [
      "Wat je in de weken ervoor ziet",
      "Welke oorzaak je achter het cijfer vermoedt",
      "Dat je nu niets verandert",
      "Wanneer je weer kijkt",
      "Dat het volgende week vast beter gaat",
      "Wat reden is om het toch uit te zoeken"
     ],
     "answers": [
      "Wat je in de weken ervoor ziet",
      "Dat je nu niets verandert",
      "Wanneer je weer kijkt",
      "Wat reden is om het toch uit te zoeken"
     ],
     "why": "Zo weet iedereen dat er is gekeken en wat er volgt. Een oorzaak zoek je niet als je niets bijzonders ziet, en of het volgende week beter gaat, weet je niet."
    },
    {
     "q": "Een magazijn had deze week 9 verkeerde leveringen; de twaalf weken ervoor waren het er 6 tot 12. Zeven van de negen komen van de nieuwe inpaktafel. Welke reactie past?",
     "options": [
      "Laten: negen past gewoon bij de weken ervoor",
      "Uitzoeken: iemand gaat deze week bij die tafel kijken",
      "Ingrijpen: de nieuwe tafel vandaag nog weghalen",
      "Laten: pas boven de twaalf is er reden om te kijken"
     ],
     "answer": "Uitzoeken: iemand gaat deze week bij die tafel kijken",
     "why": "Het aantal is gewoon, maar de fouten wijzen naar één plek. Daarom lees je ook de gevallen zelf. De tafel weghalen is gokken zolang je niet weet wat er misgaat."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Er komt een tegenvallend cijfer op tafel. Zet je stappen in volgorde.",
     "items": [
      "Leg de weken ervoor ernaast",
      "Kies: ingrijpen, uitzoeken of laten",
      "Zeg hardop wat je kiest en wanneer je weer kijkt"
     ],
     "why": "Eerst zien wat gewoon is, dan kiezen, dan zorgen dat anderen de keuze kennen."
    },
    {
     "kind": "best",
     "q": "De teamleider zegt: “Zeven klachten, gewoon een normale week. Ik zeg er niets over.” Wat is het beste antwoord?",
     "options": [
      "“Zeg het kort: we laten het, en maandag kijken we weer.”",
      "“Goed, dan hoeft het overleg er ook niets van te weten.”",
      "“Grijp toch maar iets aan, anders lijkt het alsof het niet telt.”",
      "“Zet er een verbeterplan op, één klacht is al te veel.”"
     ],
     "answer": "“Zeg het kort: we laten het, en maandag kijken we weer.”",
     "close": "“Goed, dan hoeft het overleg er ook niets van te weten.”",
     "why": "Zijn oordeel kan kloppen, maar een keuze die niemand hoort, lijkt op vergeten. Eén zin is genoeg."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. In het weekoverleg van een groothandel zegt de teamleider expeditie: “Twaalf klachten, vorige week waren het er negen. Vanaf maandag controleren we elke doos twee keer.” Jij hebt de tien weken ervoor gezien: tussen 8 en 13, en dat niveau is goed genoeg. De klachten zijn gelezen; er zit geen ernstig geval bij. Er is nog geen grafiek met grenzen, maar een analist kan die maken.",
    "ask": "Wat zeg je?",
    "model": "Ik snap dat je iets wilt doen. In de tien weken ervoor zaten we tussen de 8 en 13, dus twaalf is niet nieuw. Twee keer controleren kost elke dag tijd. Ik zou nu niets veranderen. Ik vraag de analist om een grafiek met grenzen, en maandag kijken we weer. Gaan er dan meer klachten over hetzelfde, dan zoeken we dat uit.",
    "rubric": [
     "Vergelijkt met de weken ervoor",
     "Kiest hardop een van de drie reacties",
     "Zegt wanneer er weer wordt gekeken"
    ],
    "pushback": {
     "lines": [
      "Niets doen is toch geen antwoord aan een klant?",
      "Als het volgende week weer twaalf is, zeg je zeker weer niets."
     ],
     "model": "Een klant met een klacht krijgt gewoon antwoord, dat staat hier los van. De vraag is of we de werkwijze veranderen. Volgende week kijken we opnieuw. Blijft het hoger dan we gewend zijn, dan zoek ik uit waar het over gaat en kom ik daarmee terug.",
     "rubric": [
      "Scheidt de klant helpen van de werkwijze veranderen",
      "Houdt vast dat er nu niets verandert",
      "Noemt wanneer hij wel gaat uitzoeken"
     ]
    }
   },
   "sayIt": "Leg in 45 seconden de drie reacties op een cijfer uit, met de twee vergissingen.",
   "terms": [
    {
     "term": "Ingrijpen",
     "def": "Nu iets veranderen in het werk."
    },
    {
     "term": "Uitzoeken",
     "def": "Eerst nagaan wat er speelt, met een naam en een datum."
    },
    {
     "term": "Bewust laten",
     "def": "Niets veranderen, als keuze, en zeggen wanneer je weer kijkt."
    }
   ]
  },
  {
   "id": "perf.variation.nextdata",
   "gist": "Vraag een extra cijfer alleen als een uitkomst je besluit verandert, en schrijf de regel op voor het cijfer er is.",
   "title": "Heb je nog een cijfer nodig?",
   "pre": [
    {
     "q": "Een manager wil eerst nog een uitsplitsing voor hij beslist. Wanneer is dat zinvol?",
     "options": [
      "Als de uitsplitsing binnen een week te maken is",
      "Als het overleg dit cijfer nog niet eerder zag",
      "Als een mogelijke uitkomst zijn keuze anders maakt",
      "Als meer cijfers het besluit beter te verdedigen maken"
     ],
     "answer": "Als een mogelijke uitkomst zijn keuze anders maakt",
     "why": "Een cijfer dat bij elke uitkomst tot dezelfde keuze leidt, kost tijd en verandert niets."
    }
   ],
   "parts": [
    {
     "id": "decision",
     "title": "Welk besluit hangt eraan?",
     "teach": [
      "“Kun je dit ook per klant uitsplitsen?” Zo’n vraag klinkt redelijk en kost al snel een dag werk. Vraag eerst: welk besluit hangt eraan? Een besluit is een keuze die iemand moet maken, zoals: zetten we maandag een tweede bus in, ja of nee. Noem ook wie kiest en wanneer.\n\nKun je geen besluit noemen, dan is de vraag nieuwsgierigheid. Dat mag, maar het hoeft niemand op te houden. Of een cijfer blijvend op het bord hoort, is een andere vraag: zie “Kiezen en schrappen”."
     ],
     "why": [
      "Zonder besluit weet niemand wanneer er genoeg is uitgezocht. Dan volgt op elke uitsplitsing de volgende."
     ],
     "simpler": [
      "Denk aan het weerbericht. Je kijkt ernaar om te kiezen: fiets of auto. Heb je al besloten thuis te blijven, dan hoef je niet te weten hoe laat de bui komt."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "change",
     "title": "Welke uitkomst verandert het?",
     "teach": [
      "Schrijf de uitkomsten op die je kunt krijgen, en zet erachter wat je dan doet. Vraag dan: “Verandert een uitkomst het besluit?” Nee: beslis nu. Ja: weeg wat wachten kost.\n\nDe vraag “Wat zou je moeten zien om te beslissen?” uit “Besluiten voor elkaar krijgen” helpt hier. Jij toetst daarnaast het verzoek zelf, ook als het van jou komt."
     ],
     "why": [
      "Vooraf de uitkomsten langslopen laat zien of het cijfer iets kan doen. Achteraf lijkt elk cijfer nuttig."
     ],
     "simpler": [
      "Stel dat je twijfelt over een jas. Koop je hem toch, ongeacht wat een vriend vindt, dan hoef je het niet te vragen. Zou zijn “nee” je tegenhouden, vraag het dan wel."
     ],
     "pictures": [
      {
       "id": "perf.variation.nextdata.route",
       "alt": "Stappen: het besluit, de uitkomsten, verandert er een het besluit, en dan nu beslissen of wegen wat wachten kost."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "wait",
     "title": "Wat wachten kost",
     "model": {
      "id": "perf.variation.nextdata.wait",
      "after": 0
     },
     "teach": [
      "Wachten op een cijfer is niet gratis. Tel wat er intussen gebeurt: te late orders die erbij komen, een aanbod dat vervalt, mensen die niet weten waar ze aan toe zijn. Tel ook het werk voor het cijfer.\n\nZet de prijs van wachten naast wat een verkeerde keuze kost. Is de keuze klein en makkelijk terug te draaien, dan is nu beslissen vaak beter. Kost wachten minder, vraag het cijfer dan. Zie “Handelen onder onzekerheid”. Hoeveel bewijs een grote keuze vraagt, staat in “De analyse verdedigen aan de fasepoort”."
     ],
     "why": [
      "Wie alleen de prijs van een fout ziet, vindt wachten altijd veilig. Intussen loopt de schade van niet kiezen gewoon door."
     ],
     "simpler": [
      "Denk aan een lekkende kraan. Je kunt een maand meten hoeveel er lekt voor je een rubbertje koopt. Dan heb je een mooi getal, en een maand water door de gootsteen."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "rule",
     "title": "Eerst de regel, dan het cijfer",
     "model": {
      "id": "perf.variation.nextdata.rule",
      "after": 0
     },
     "teach": [
      "Schrijf voor het cijfer binnen is een als-danregel op: komt er dit uit, dan doen we dat, anders dat. Zet erbij wie het cijfer levert, wanneer, en wat je doet als het er tussenin valt of niet op tijd is.\n\nHoe je het verzamelt, staat in “Met de hand, uit het systeem of een steekproef?”.\n\nBij een proef spreek je vooraf een stopcriterium af. Dit is hetzelfde idee voor één cijfer: de uitkomst wijst de keuze aan."
     ],
     "why": [
      "Na het cijfer leest iedereen het in de richting van wat hij al wilde. Vooraf heeft nog niemand iets te verdedigen."
     ],
     "simpler": [
      "Denk aan twee broers die om het laatste stuk taart dobbelen. Ze spreken eerst af wat vier of hoger betekent. Na de worp afspreken geeft ruzie."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Een onderhoudsbedrijf wil weten of er maandag een tweede bus nodig is. Iemand vraagt de te late klussen per weekdag.\n\nBesluit: tweede bus op maandag, ja of nee. Uitkomsten: vooral maandag, of verspreid over de week. Verandert dat de keuze? Ja. Wat kost wachten? De gegevens staan in het planningssysteem, dus een paar dagen.\n\nRegel vooraf: valt de helft of meer van de te late klussen op maandag, dan de tweede bus. Anders niet, en dan kijken we naar de planning. De planner levert de telling donderdag. Is ze er dan niet, dan beslist de manager vrijdag zonder."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Laten we dat eerst nog even per productgroep bekijken.”",
   "recall": [
    {
     "q": "Een manager vraagt: “Kun je de klachten ook per regio uitsplitsen?” Wat vraag je als eerste terug?",
     "options": [
      "“Over hoeveel maanden wil je de uitsplitsing?”",
      "“Welke keuze wil je met die uitsplitsing maken?”",
      "“Wil je het liever als tabel of als grafiek zien?”",
      "“Heb je al bij de klantenservice gevraagd wat zij zien?”"
     ],
     "answer": "“Welke keuze wil je met die uitsplitsing maken?”",
     "why": "Zonder besluit weet je niet wat de uitsplitsing moet laten zien, en ook niet wanneer ze klaar is. Periode en vorm volgen daarna."
    },
    {
     "q": "De oude printer gaat hoe dan ook weg, omdat er geen onderdelen meer te koop zijn. Iemand wil eerst drie weken de storingen tellen. Wat adviseer je?",
     "options": [
      "Eerst drie weken verzamelen, dan staat het besluit sterker",
      "Eén week tellen, dat kost minder en geeft ook een beeld",
      "Nu vervangen, en de storingen later als bewijs tellen",
      "Nu vervangen, want geen cijfer verandert de keuze"
     ],
     "answer": "Nu vervangen, want geen cijfer verandert de keuze",
     "why": "Als elke uitkomst tot dezelfde keuze leidt, voegt het cijfer voor dit besluit niets toe. Het kost alleen tijd."
    },
    {
     "kind": "all",
     "q": "Je baas moet kiezen of hij extra mensen inhuurt. Hij kan eerst de te late orders per klant laten uitsplitsen, maar dat kost twee weken. Welke kosten komen erbij als hij daarop wacht? Kies alle juiste antwoorden.",
     "options": [
      "Wat een verkeerde keuze zou kosten",
      "Te late orders die er intussen bij komen",
      "Een aanbod van een uitzendbureau dat vrijdag vervalt",
      "De uren die al in eerdere cijfers zijn gestoken",
      "De uren om de uitsplitsing te maken"
     ],
     "answers": [
      "Te late orders die er intussen bij komen",
      "Een aanbod van een uitzendbureau dat vrijdag vervalt",
      "De uren om de uitsplitsing te maken"
     ],
     "why": "De te late orders, het aanbod dat vervalt en de uren voor de uitsplitsing komen erbij doordat je wacht. Wat een verkeerde keuze kost, zet je daar juist naast. Uren van eerder ben je al kwijt, of je nu wacht of niet."
    },
    {
     "q": "Er komen ook ’s avonds storingen binnen. Om te kiezen of er ’s avonds een extra monteur bij moet, laat je tellen wanneer de storingen vallen. Welke afspraak schrijf je vooraf op?",
     "options": [
      "“Vallen er veel in de avond, dan praten we over een extra monteur.”",
      "“Is de telling er, dan kiest de manager samen met de monteurs.”",
      "“Valt de helft of meer in de avond, dan tellen we nog vier weken.”",
      "“Tien of meer avondstoringen in vier weken: een monteur, anders niet.”"
     ],
     "answer": "“Tien of meer avondstoringen in vier weken: een monteur, anders niet.”",
     "why": "Alleen deze regel wijst bij elke uitkomst de keuze aan. Bij “veel” of “dan kiest de manager” begint de discussie pas als het cijfer er is, en nog eens tellen kiest niets. Zet er nog bij wie telt."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Iemand vraagt je om een extra cijfer, bijvoorbeeld de te late orders per klant. Dat kost een dag werk. Zet de stappen in volgorde.",
     "items": [
      "Vraag welke keuze eraan vastzit en wie die maakt",
      "Ga na of een uitkomst van dat cijfer die keuze zou veranderen",
      "Zo ja, zet wat wachten kost naast wat fout kiezen kost",
      "Is wachten het waard, schrijf dan op wat je bij welke uitkomst doet",
      "Vraag het cijfer aan"
     ],
     "why": "Na elk van de eerste drie stappen kan blijken dat je het cijfer niet nodig hebt. Wat je bij welke uitkomst doet, spreek je af voor de aanvraag, als niemand de uitkomst nog kent."
    },
    {
     "kind": "best",
     "q": "Een manager moet beslissen of er een vierde ploeg komt. Hij zegt: “Ik beslis niets zonder nog een rapport.” Wat is het beste antwoord?",
     "options": [
      "“Prima, ik maak een zo volledig mogelijk rapport voor u.”",
      "“Welke uitkomst in dat rapport zou uw keuze veranderen?”",
      "“Meer cijfers helpen niet, u kunt nu gewoon beslissen.”",
      "“Zal ik uw leidinggevende vragen of zij wil beslissen?”"
     ],
     "answer": "“Welke uitkomst in dat rapport zou uw keuze veranderen?”",
     "close": "“Prima, ik maak een zo volledig mogelijk rapport voor u.”",
     "why": "Zo wordt duidelijk wat het rapport moet laten zien, of dat er geen rapport nodig is. Een zo volledig mogelijk rapport kost veel tijd, en niemand weet dan of het de keuze verder helpt."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een groothandel moet de operationeel manager vrijdag kiezen: een uitzendkracht voor de avonddienst, die om vijf uur begint, ja of nee. Hij mailt jou op maandag: “Geef me eerst de achterstand per klant, per product en per chauffeur van het hele jaar.” Dat is ongeveer een week werk. In het systeem staat ook hoe laat orders bleven liggen; dat overzicht heb je in twee dagen.",
    "ask": "Wat stuur je terug?",
    "model": "Dat kan, maar het kost een week en u wilt vrijdag kiezen. Als de achterstand vooral ’s avonds ontstaat, helpt de uitzendkracht; ontstaat ze overdag, dan niet. Dat kan ik woensdag uit het systeem halen. Ontstaat de helft of meer na vijf uur, dan zou ik de uitzendkracht nemen. Akkoord met die regel?",
    "rubric": [
     "Koppelt het cijfer aan het besluit van vrijdag",
     "Vraagt minder, wat wel de keuze kan veranderen",
     "Stelt vooraf een als-danregel voor"
    ],
    "pushback": {
     "lines": [
      "Ik wil gewoon het hele plaatje hebben.",
      "En als de directeur vraagt waarom ik niet per klant heb gekeken?"
     ],
     "model": "Het hele plaatje kan later, als u er een volgend besluit mee wilt nemen. Voor vrijdag zegt de verdeling per klant niets over de avonddienst. Vraagt de directeur ernaar, dan kunt u de regel laten zien: dit hebben we nagekeken, en dit was de afspraak.",
     "rubric": [
      "Wijst het verzoek niet botweg af",
      "Houdt vast dat per klant de keuze niet verandert",
      "Geeft de manager iets om uit te leggen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je toetst of je nog een cijfer nodig hebt.",
   "terms": [
    {
     "term": "Als-danregel",
     "def": "Een vooraf opgeschreven afspraak: komt er dit uit, dan doen we dat."
    },
    {
     "term": "Prijs van wachten",
     "def": "Wat er misgaat of verloren gaat zolang er niet gekozen is, plus het werk voor het cijfer."
    }
   ]
  },
  {
   "id": "perf.variation.threshold",
   "gist": "Begin je actiegrens bij de normale spreiding, leg hem eerder of later naar wat missen en loos alarm kosten, en spreek af wie wat doet.",
   "title": "Waar leg je de actiegrens?",
   "pre": [
    {
     "q": "Voor een weekcijfer dat hoog moet zijn, spreek je een waarde af waaronder iemand gaat kijken. Een gemist probleem kost hier heel veel, even nakijken bijna niets. Waar leg je die waarde?",
     "options": [
      "Dicht bij het gemiddelde, ook al kijk je dan vaker voor niets",
      "Op het doel, want daaronder is de week niet goed genoeg",
      "Ver van het gemiddelde, zodat een alarm ook echt raak is",
      "Op de slechtste week van vorig jaar, want erger is zeldzaam"
     ],
     "answer": "Dicht bij het gemiddelde, ook al kijk je dan vaker voor niets",
     "why": "Voor niets kijken kost hier weinig, iets missen veel, dus je kijkt liever te vroeg. Een doel zegt wat je wilt, niet wanneer er iets mis is."
    }
   ],
   "parts": [
    {
     "id": "start",
     "title": "Begin bij de normale spreiding",
     "teach": [
      "Een actiegrens is de afgesproken waarde waarbij iemand iets doet. Voor een cijfer dat hoog moet zijn, ligt hij onder het gemiddelde; voor klachten erboven.\n\nBegin bij de normale spreiding: de ondergrens uit de grafiek. Daaronder komt een week door toeval zelden. “Alerts zonder alertmoeheid” legt uit waarom een melding daar hoort, met één eigenaar.\n\nEen actiegrens is geen doel. Hoe je die twee uit elkaar houdt, staat in “Doelen waar mensen in geloven”."
     ],
     "why": [
      "Ligt de grens midden in de ruis, dan gaat hij vaak af zonder reden en leert het team hem te negeren."
     ],
     "simpler": [
      "Denk aan de temperatuur van een kind. Die schommelt over de dag. Je belt de huisarts niet bij elk tiende graadje, wel bij een waarde die niet bij het gewone schommelen past."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "move",
     "title": "Eerder of later",
     "teach": [
      "Soms verleg je de lijn. Eerder, dichter bij het gemiddelde: als een gemist probleem veel meer kost dan een loos alarm. Je vangt meer en krijgt vaker alarm om niets. Later, verder weg: als elk alarm duur is, bijvoorbeeld omdat er iemand van buiten moet komen. Je krijgt minder alarmen en ziet sommige problemen later.\n\nDit is redeneren over twee soorten fouten, geen onderzocht recept met een vaste uitkomst.",
      "In de grafiek staan twintig weken levering op tijd. De lange streepjeslijn is het gemiddelde, de stippellijn de ondergrens: 85 en 77, uit de eerste twaalf weken en dus voorlopig. De streep-stiplijn is de actiegrens. Een ring is een week onder de actiegrens. De as begint bij 70, niet bij nul.\n\nBoven, op 80, gaat hij vier keer af, ook in twee gewone weken. Onder, op 74, alleen in week 15. Week 19 geeft daar geen alarm, maar is wel een signaal."
     ],
     "why": [
      "Elke plek voor de lijn ruilt de ene vergissing voor de andere. Welke duurder is, verschilt per cijfer.",
      "Met dezelfde weken onder twee lijnen zie je wat je wint en wat je ervoor terugkrijgt aan alarmen."
     ],
     "simpler": [
      "Denk aan de wekker voor een trein. Is te laat komen heel erg, dan zet je hem vroeg en sta je soms voor niets te wachten. Is vroeg opstaan zwaar, dan stel je hem later.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.threshold.lines",
       "alt": "Twintig weken, twee keer. Met de actiegrens op 80 liggen week 13, 15, 17 en 19 eronder, met 74 alleen week 15. Week 15 en 19 liggen onder de ondergrens."
      }
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "who",
     "title": "Wie doet wat bij de grens",
     "model": {
      "id": "perf.variation.threshold.who",
      "after": 0
     },
     "teach": [
      "Een lijn zonder afspraak doet niets. Schrijf erbij: wie kijkt, wat hij eerst doet, voor wanneer, en aan wie hij het meldt. Bij een vroege lijn is de eerste stap klein, zoals de telling controleren, want veel alarmen zijn ruis.\n\nWordt de actiegrens overschreden, dan doe je wat is afgesproken. Wordt hij niet overschreden, dan vraag je nog steeds of er een signaal is. Een late lijn stelt alleen de dure stap uit, niet het zoeken naar de oorzaak.\n\nVoor een projectbudget met toleranties: zie “Sturen op uitzondering”."
     ],
     "why": [
      "Zonder naam en eerste stap overlegt het team pas bij het alarm wie aan zet is, en is de tijdwinst weg."
     ],
     "simpler": [
      "Denk aan een brandoefening. Niet alleen het alarm is afgesproken, ook wie de deur opent en wie telt bij de verzamelplaats. Anders staat iedereen naar elkaar te kijken."
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Een leverancier stuurt reserveonderdelen dezelfde dag, gemiddeld bij 92 procent van de orders; de ondergrens is 84. Komt een onderdeel niet, dan staat bij de klant een machine stil. Nakijken kost de planner een half uur.",
      "ask": "Waar leg je de actiegrens, en wie doet wat?",
      "reveal": "Missen kost hier veel meer dan een half uur voor niets, dus leg de lijn eerder, bijvoorbeeld op 88. Spreek af: de planner controleert maandag de telling en de open orders, en meldt dinsdag aan de teamleider. Zeg erbij dat er vaker alarm om niets komt. Een grote zoektocht start pas als de planner iets vindt of als er een signaal is."
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "one",
     "title": "Als één geval genoeg is",
     "teach": [
      "Voor een ernstig veiligheidsincident is er geen actiegrens. Ernstig is het ook als het net goed afliep: iemand had zwaargewond kunnen raken. Je zoekt het uit, hoe gewoon de telling van de maand ook is.\n\nKan er nu iemand gewond raken, ga dan meteen naar de leidinggevende op de vloer."
     ],
     "why": [
      "Een grens telt hoe vaak iets gebeurt. Bij gevaar voor mensen wacht je niet tot het vaak genoeg is gebeurd."
     ],
     "simpler": [
      "Denk aan een trapleuning die loslaat. Je wacht niet tot er drie mensen aan hebben getrokken. De eerste keer is al reden om hem af te zetten en te laten maken."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Zet er maar een alarm op zodra we onder het doel komen.”",
   "recall": [
    {
     "q": "Een cijfer dat hoog moet zijn, is gemiddeld 90 en zakt gewoonlijk niet onder de 82. Het team wil een alarm zodra een week onder het doel van 93 komt. Wat gebeurt er dan?",
     "options": [
      "Het alarm gaat pas af als het echt heel slecht gaat",
      "Het alarm gaat af in de weken waarin echt iets is veranderd",
      "Het alarm gaat af bij de meeste gewone weken",
      "Het alarm blijft stil, omdat 93 boven het gemiddelde ligt"
     ],
     "answer": "Het alarm gaat af bij de meeste gewone weken",
     "why": "Het doel ligt boven het gemiddelde, dus een gewone week zit er meestal onder: het alarm gaat steeds om niets af. Leg de lijn bij de gewone ondergrens en breng het te lage niveau naar een verbeterproject."
    },
    {
     "q": "Een team spreekt een actiegrens af: de waarde waarbij iemand ingrijpt. Een gemist probleem kost hier weinig, maar elk alarm legt de productie een uur stil. Waar leg je die grens?",
     "options": [
      "Dichter bij het gemiddelde, zodat niets erdoor glipt",
      "Verder van het gemiddelde, en je blijft de grafiek lezen",
      "Op het doel, zodat het team scherp blijft op het cijfer",
      "Nergens, want een duur alarm levert te weinig op"
     ],
     "answer": "Verder van het gemiddelde, en je blijft de grafiek lezen",
     "why": "Bij dure alarmen en goedkope missers leg je de lijn later. Een week die dan net geen alarm geeft, kan toch afwijken van wat gewoon is. Daarom blijf je de grafiek lezen."
    },
    {
     "kind": "all",
     "q": "Je spreekt met een team een actiegrens af: de waarde waarbij iemand iets moet doen. Wat schrijf je naast die waarde op? Kies alle juiste antwoorden.",
     "options": [
      "Wie er kijkt als de lijn wordt overschreden",
      "Welke oorzaak er waarschijnlijk achter zit",
      "Wat die persoon als eerste doet en voor wanneer",
      "Aan wie hij meldt wat hij heeft gevonden",
      "Welk doel het team dit jaar wil halen"
     ],
     "answers": [
      "Wie er kijkt als de lijn wordt overschreden",
      "Wat die persoon als eerste doet en voor wanneer",
      "Aan wie hij meldt wat hij heeft gevonden"
     ],
     "why": "Met naam, eerste stap en melding kan iemand meteen beginnen. De oorzaak weet je vooraf niet; die zoek je pas als er iets is. Het doel hoort bij het verbeteren, niet bij het alarm."
    },
    {
     "q": "Een magazijn had deze maand één incident, minder dan in elke andere maand. Er viel een stelling om, vlak naast een collega. De plek is afgezet. De manager wil het noteren en doorgaan. Wat zeg je?",
     "options": [
      "“Akkoord, met één incident is dit juist een goede maand.”",
      "“Noteer het, en kijk of het volgende maand weer gebeurt.”",
      "“Het liep goed af, dus meetellen in het cijfer is genoeg.”",
      "“Dit zoeken we uit, ook al is het aantal nog zo laag.”"
     ],
     "answer": "“Dit zoeken we uit, ook al is het aantal nog zo laag.”",
     "why": "Iemand had zwaargewond kunnen raken. De telling zegt hoe vaak iets gebeurt, niet hoe erg het is."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Een actiegrens is de waarde waarbij iemand iets doet. Koppel elk geval aan de plek waar je die lijn legt.",
     "pairs": [
      [
       "Een probleem missen is duur, nakijken is goedkoop",
       "Eerder, dichter bij het gemiddelde"
      ],
      [
       "Elk alarm is duur, een gemiste week is weinig erg",
       "Later, verder van het gemiddelde"
      ],
      [
       "Missen en loos alarm verschillen weinig in kosten",
       "Waar het gewone op en neer van het cijfer ophoudt"
      ]
     ],
     "why": "Waar het gewone op en neer ophoudt, is het vertrekpunt. Alleen een duidelijk verschil tussen de kosten van missen en van loos alarm is een reden om te schuiven."
    },
    {
     "kind": "order",
     "q": "Een team wil afspreken bij welke waarde van een weekcijfer iemand iets gaat doen. Zet de stappen in volgorde.",
     "items": [
      "Laat berekenen tot hoe laag het cijfer gewoonlijk zakt",
      "Ga na of de kosten een reden zijn om daarvan af te wijken",
      "Kies na die afweging de waarde waarbij iemand moet gaan kijken",
      "Spreek af wie wat doet als het cijfer die waarde passeert"
     ],
     "why": "Wat gewoon is, is je vertrekpunt. De kosten van missen en loos alarm bepalen of je schuift, en de afspraak hoort bij de waarde die je kiest."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Een teamleider klantenservice zegt: “Het doel is 95 procent binnen een dag beantwoord. Zet daar de actiegrens, dan zitten we er bovenop.” De grafiek van twintig weken heeft een gemiddelde van 92 en een ondergrens van 85.",
    "ask": "Wat zeg je?",
    "model": "Met de lijn op 95 gaat het alarm bijna elke week, want je zit gemiddeld op 92. Dan kijkt niemand er meer naar. Ik zou beginnen bij 85, of iets hoger als een late reactie je veel kost, en opschrijven wie dan wat doet. Dat je naar 95 wilt, is een verbeterproject.",
    "rubric": [
     "Legt uit dat de lijn op het doel bij ruis afgaat",
     "Begint bij de spreiding en noemt wanneer eerder",
     "Scheidt de actiegrens van het verbeteren naar het doel"
    ],
    "pushback": {
     "lines": [
      "Met 85 accepteer je dus dat we onder de 95 zitten.",
      "Liever tien keer te vaak gebeld dan een keer te laat."
     ],
     "model": "Nee, 95 blijft het doel en daar werken we aan met een verbeterproject. De actiegrens zegt alleen wanneer we vandaag iets bijzonders doen. Wil je eerder gebeld worden, dan kan 88. Reken er dan op dat een paar alarmen niets opleveren. Zullen we afspreken wie ze nakijkt?",
     "rubric": [
      "Houdt doel en actiegrens uit elkaar",
      "Neemt de wens om eerder te weten serieus",
      "Noemt de prijs in loze alarmen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wanneer je een actiegrens eerder of later legt dan de ondergrens.",
   "terms": [
    {
     "term": "Actiegrens",
     "def": "De afgesproken waarde waarbij iemand iets doet, los van het doel."
    },
    {
     "term": "Gemist probleem",
     "def": "Een echte verandering waarbij niemand in actie komt."
    }
   ]
  },
  {
   "id": "perf.variation.pressure",
   "gist": "Spreek vooraf af wat er bij de grens gebeurt, en beoordeel een besluit later op wat toen bekend was.",
   "title": "Beslissen onder druk",
   "pre": [
    {
     "q": "Een sponsor koos op goede gronden, maar het liep slecht af. Hoe beoordelen mensen zo’n keuze vaak?",
     "options": [
      "Milder dan bij een goede afloop, uit medelijden met hem",
      "Hetzelfde, als ze de gronden van toen maar kennen",
      "Strenger dan dezelfde keuze met een goede afloop",
      "Nauwelijks, want over een slechte afloop praat men liever niet"
     ],
     "answer": "Strenger dan dezelfde keuze met een goede afloop",
     "why": "De afloop kleurt het oordeel over de keuze, ook als iemand weet wat de ander toen wist."
    }
   ],
   "parts": [
    {
     "id": "before",
     "title": "Afspreken voordat het misgaat",
     "teach": [
      "Onder druk kiest iemand vaak anders dan op een rustig moment. Leg daarom voor het overleg vast wat hij doet als het cijfer de actiegrens overschrijdt of een signaal geeft, en wat hij dan laat liggen. Een alinea met datum is genoeg.\n\nBespreek eerst met je projectleider wie dit aan de sponsor vraagt. De pagina en de besluitenlijst ken je uit “Besluiten voor elkaar krijgen”; hier staat de reactie er al voor het cijfer komt."
     ],
     "why": [
      "Vooraf kan de sponsor rustig wegen. In het overleg, met een rood cijfer en toehoorders, wil hij vooral laten zien dat hij handelt."
     ],
     "simpler": [
      "Denk aan boodschappen met een lijstje. Met honger in de winkel koop je van alles. Het lijstje dat je na het eten schreef, houdt je bij wat je wilde."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "mind",
     "title": "Wanneer denkt u er anders over?",
     "teach": [
      "Houdt iemand vast aan zijn mening terwijl de grafiek iets anders laat zien, vraag dan: “Wanneer zou u er anders over denken?” Vraag het nieuwsgierig, niet als val.\n\nNoemt hij iets dat je kunt nakijken, spreek dan af wie dat doet en wanneer. Zegt hij “nooit”, dan gaat het gesprek niet over de cijfers. Duw dan niet door in de zaal. Bespreek na afloop met je projectleider wat jullie doen."
     ],
     "why": [
      "Meer bewijs stapelen helpt niet zolang onduidelijk is welk bewijs telt. De vraag laat hem dat zelf noemen."
     ],
     "simpler": [
      "Stel dat een vriend zegt dat zijn oude auto prima is. Argumenten ketsen af. Vraag je wanneer hij hem wel zou wegdoen, dan noemt hij misschien de keuring. Daar kun je samen op wachten."
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Vorige maand is vastgelegd: bij levering op tijd onder 80 procent huurt de sponsor een extra chauffeur in. Deze week is het 83, binnen de grenzen en zonder lange reeks. Een grote klant heeft gemopperd, en de sponsor zegt: “Ik huur er toch een in, mijn gevoel zegt dat het misgaat.”",
      "ask": "Wat doen jij en je projectleider?",
      "reveal": "Laat rustig de afspraak zien: de lijn is 80, we zitten op 83 en er is geen signaal. Je projectleider of jij vraagt: “Wanneer zou u er anders over denken? En ziet u iets dat niet in het cijfer zit?” Misschien weet hij iets nieuws, zoals een order die eraan komt. Kiest hij er toch voor, dan is dat zijn besluit: noteer wat hij koos en waarom, zonder verwijt."
     },
     "ask": [
      "r1"
     ]
    },
    {
     "id": "outcome",
     "title": "Goed besluit, slechte afloop",
     "teach": [
      "Een goed besluit kan slecht aflopen en een slecht besluit goed. De afloop hangt ook af van wat niemand kon weten. De tabel zet “goed besluit” en “slecht besluit” tegenover “goede afloop” en “slechte afloop”. Stel dat er veel extra orders zijn aangekondigd. Het goede besluit is dan een extra bus: “extra bus, op tijd” of “extra bus, toch te laat”. Het slechte is op de gok niets regelen: “niets geregeld, toch op tijd” of “niets geregeld, te laat”.",
      "Baron en Hershey (1988) lieten studenten beschreven keuzes over medische zaken en gokken om geld beoordelen. Ze wisten alles wat degene die koos ook wist. Toch vonden ze bij een goede afloop dat er beter was nagedacht. Dat heet uitkomstvertekening (outcome bias). Het waren studenten en papieren gevallen, geen managers."
     ],
     "why": [
      "Een afloop hangt voor een deel van toeval af. Daarom zegt hij te weinig over de keuze zelf.",
      "Wie op de afloop oordeelt, beloont geluk en straft pech. Mensen leren dan vooral zich in te dekken."
     ],
     "simpler": [
      "Denk aan iemand die met drank op rijdt en veilig thuiskomt. Niemand noemt dat slim. En wie nuchter rijdt en toch wordt aangereden, heeft niet verkeerd gekozen.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.pressure.four",
       "alt": "Tabel met goed of slecht besluit tegen goede of slechte afloop, met in elk vak een voorbeeld over een extra bus."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "lookback",
     "title": "Eerlijk terugkijken",
     "model": {
      "id": "perf.variation.pressure.lookback",
      "after": 0
     },
     "teach": [
      "Doe de terugblik in deze volgorde. Eerst: wat wist men toen, wat was er afgesproken en welke keuzes waren er? Pas daarna de afloop. Tot slot: moet de lijn of de afspraak anders voor de volgende keer?\n\nDaarvoor heb je de notitie van toen nodig. Uit het geheugen lijkt het achteraf alsof je het had kunnen zien aankomen. Vooraf afspreken en zo terugkijken komen uit de praktijk; een studie ervoor vonden we niet."
     ],
     "why": [
      "De volgorde houdt de afloop even uit beeld, zodat die niet herschrijft wat men destijds redelijk kon denken."
     ],
     "simpler": [
      "Denk aan een scheidsrechter die een beslissing terugkijkt. Hij kijkt wat hij op dat moment kon zien, vanaf zijn plek, niet wat de camera achter het doel later liet zien."
     ],
     "ask": [
      "r3",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de directie: “Dat hadden we kunnen zien aankomen.”",
   "recall": [
    {
     "q": "Je wilt dat de sponsor straks niet op gevoel reageert op een rood cijfer. Wat regel je met je projectleider vooraf?",
     "options": [
      "Een afspraak met datum over wat hij dan doet en wat niet",
      "Een uitleg over ruis en signaal aan het begin van het overleg",
      "Een tweede grafiek die de sponsor zelf mag samenstellen",
      "Een belofte dat hij jullie eerst belt voor hij iets besluit"
     ],
     "answer": "Een afspraak met datum over wat hij dan doet en wat niet",
     "why": "Vooraf afgesproken en opgeschreven kun je er straks samen op terugvallen. Een uitleg, een eigen grafiek of een telefoontje legt niet vast wat hij doet."
    },
    {
     "q": "De sponsor wil een extra chauffeur, maar de grafiek van levering op tijd laat geen verandering zien. Je vraagt wanneer hij er anders over zou denken. Hij zegt: “Als de klachten niet oplopen.” Wat doe je?",
     "options": [
      "De grafiek nog eens tonen, want die laat geen verandering zien",
      "Uitleggen dat klachten iets anders zijn dan levering op tijd",
      "Afspreken wie de klachten nakijkt en wanneer hij het hoort",
      "De chauffeur laten komen, want zijn mening staat toch al vast"
     ],
     "answer": "Afspreken wie de klachten nakijkt en wanneer hij het hoort",
     "why": "Hij noemt zelf wat voor hem telt, en dat kun je nakijken. Nog eens dezelfde grafiek of een uitleg gaat daaraan voorbij. Zijn mening staat dus niet vast."
    },
    {
     "kind": "all",
     "q": "Een planner huurde geen extra vrachtwagen in, en toevallig kwam alles toch op tijd. Nu kijk je terug. Wat hoort bij een eerlijk oordeel over zijn keuze? Kies alle juiste antwoorden.",
     "options": [
      "Wat de planner op dat moment wist over de orders",
      "Dat het op tijd kwam, dus was de keuze goed",
      "Welke afspraak er gold over wanneer hij moest inhuren",
      "Dat zijn collega het achteraf anders had gedaan",
      "Welke andere keuzes hij toen had"
     ],
     "answers": [
      "Wat de planner op dat moment wist over de orders",
      "Welke afspraak er gold over wanneer hij moest inhuren",
      "Welke andere keuzes hij toen had"
     ],
     "why": "Een keuze weeg je op kennis, afspraak en mogelijkheden van dat moment. De goede afloop en de wijsheid achteraf horen daar niet bij."
    },
    {
     "q": "Een besluit van drie maanden terug liep slecht af. Je leidt met je projectleider de terugblik. Waarmee begin je?",
     "options": [
      "Met de notitie van toen: wat was bekend en afgesproken",
      "Met wat de afloop heeft gekost aan tijd en geld",
      "Met wie destijds over dit besluit ging",
      "Met wat ieder nog weet van dat besluit"
     ],
     "answer": "Met de notitie van toen: wat was bekend en afgesproken",
     "why": "Zo staat vast wat men redelijk kon weten voordat de afloop het beeld kleurt. Herinneringen schuiven mee met wat er daarna gebeurde."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Een sponsor moet af en toe kiezen wat hij doet als een cijfer slecht wordt. Met je projectleider help je hem daarbij. Zet de momenten in volgorde.",
     "items": [
      "Opschrijven bij welke waarde hij iets doet, en wat",
      "In het overleg die afspraak naast het nieuwe cijfer leggen",
      "Noteren wat hij koos en waarom",
      "Weken later eerst teruglezen wat hij toen wist, zonder nog naar de afloop te kijken",
      "Dan pas de afloop bekijken en de afspraak zo nodig bijstellen"
     ],
     "why": "Wat je vooraf en op het moment zelf vastlegt, is later het enige dat niet door de afloop is gekleurd."
    },
    {
     "kind": "best",
     "q": "Na een tegenvaller zegt de sponsor: “Die planner heeft gewoon slecht gekozen.” Wat is het beste antwoord?",
     "options": [
      "“Klopt, het ging mis, dus de keuze was niet goed.”",
      "“Niemand kon dit weten, dus het was gewoon pech.”",
      "“Laten we het erbij laten, anders voelt hij zich aangevallen.”",
      "“Zullen we eerst teruglezen wat hij toen wist?”"
     ],
     "answer": "“Zullen we eerst teruglezen wat hij toen wist?”",
     "close": "“Niemand kon dit weten, dus het was gewoon pech.”",
     "why": "Of het pech was of een zwakke keuze, weet je pas als je ziet wat toen bekend was. De andere antwoorden kiezen al voor je kijkt."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Vorige maand bleef de levering op tijd boven de actiegrens, zonder signaal in de grafiek, en huurde de planner geen extra chauffeur in, zoals afgesproken. Daarna liep een grote order te laat. De sponsor zegt tegen jou en je projectleider: “Dat had hij moeten zien aankomen.” Je projectleider vraagt jou te reageren.",
    "ask": "Wat zeg je tegen de sponsor?",
    "model": "Ik snap dat die order pijn doet. Mag ik eerst de afspraak erbij pakken? De lijn was niet overschreden, er was geen signaal en de planner deed wat was afgesproken. Zullen we nagaan wat hij toen over die order wist? Had hij het kunnen weten, dan leren we daarvan. Zo niet, dan kijken we of de lijn anders moet.",
    "rubric": [
     "Erkent de tegenvaller",
     "Scheidt wat toen bekend was van de afloop",
     "Stelt voor de afspraak te bekijken in plaats van een schuldige te zoeken"
    ],
    "pushback": {
     "lines": [
      "Het resultaat telt, daar worden wij op afgerekend.",
      "Dus die lijn was fout en niemand heeft iets verkeerd gedaan?"
     ],
     "model": "Het resultaat telt zeker, daarom willen we weten wat we volgende keer anders doen. Of de lijn fout lag, weet ik nog niet. Eén late order kan ook bij een goede lijn gebeuren. Laten we kijken wat toen bekend was en daarna beslissen of de grens eerder moet.",
     "rubric": [
      "Neemt de druk op het resultaat serieus",
      "Trekt geen conclusie uit één afloop",
      "Noemt een concrete volgende stap"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom je een besluit niet op de afloop beoordeelt.",
   "terms": [
    {
     "term": "Uitkomstvertekening",
     "def": "Een keuze beter of slechter vinden door hoe het afliep (outcome bias)."
    },
    {
     "term": "Terugblik",
     "def": "Na afloop nagaan wat bekend en afgesproken was, en wat je de volgende keer anders doet."
    }
   ]
  }
 ]
};

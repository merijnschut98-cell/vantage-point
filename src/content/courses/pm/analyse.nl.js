// pm.analyse (NL): Analyseren, de A van DMAIC: van symptoom naar oorzaak, pareto en uitsplitsen, oorzaken toetsen met data, en verspilling, flow en de bottleneck.
export default {
  "lessons": [
    {
      "id": "pm.analyse.funnel",
      "gist": "Analyse brengt veel mogelijke oorzaken terug tot een paar waarschijnlijke en daarna tot aangetoonde grondoorzaken, met de data uit Measure.",
      "title": "De trechter van Analyseren",
      "pre": [
        {
          "q": "Een klant wacht gemiddeld 9 dagen op zijn stroomaansluiting. Je meting laat zien dat 3,6 van die dagen verloren gaan voordat de ontwerpafdeling begint. Het team bedenkt 30 mogelijke redenen. Wat doe je daarna in de analysefase?",
          "options": [
            "De 30 redenen in de projectopdracht zetten, zodat iedereen dezelfde lijst heeft",
            "De 30 redenen sorteren op populariteit en voor de drie favorieten oplossingen bedenken",
            "De 3,6 dagen nog een keer meten, met meer aanvragen, zodat het getal vaststaat",
            "Met data uitzoeken welke paar van de 30 redenen de wachttijd echt veroorzaken"
          ],
          "answer": "Met data uitzoeken welke paar van de 30 redenen de wachttijd echt veroorzaken",
          "why": "30 redenen kun je niet allemaal aanpakken. Kijk dus in de cijfers bij welke redenen aanvragen echt langer liggen. Kies je wat het team het vaakst noemt, dan los je misschien iets op wat maar een uur kost. De 3,6 dagen heb je al gemeten."
        }
      ],
      "parts": [
        {
          "id": "phase",
          "title": "Wat Analyse doet",
          "teach": [
            "Een aansluitaanvraag duurt negen dagen, en 3,6 daarvan ligt stil in de overdracht naar ontwerp. Gemeten is dat al. Nu wil het team weten waarom. In een sessie komen dertig mogelijke redenen op tafel. Welke klopt? Dat uitzoeken is Analyse, de derde fase van DMAIC: Define, Measure, Analyse, Improve, Control.",
            "Het resultaat is een korte lijst aangetoonde grondoorzaken. Een grondoorzaak is de diepste oorzaak waar je nog iets aan kunt doen. De sponsor (de manager die het project betaalt) en de proceseigenaar (de manager van het proces) accepteren de lijst bij de fasepoort, het moment waarop wordt besloten of het project verder mag. Zonder lijst begint Improve met een vermoeden."
          ],
          "why": [
            "Een reden kan logisch klinken en toch niet de oorzaak zijn. Alleen data uit Measure laten zien welke van de dertig redenen bij het gemeten wachten past.",
            "Improve bouwt een oplossing op een oorzaak. Klopt die oorzaak niet, dan werkt de oplossing niet en ben je geld kwijt. Daarom tekent de sponsor eerst voor oorzaken die bewezen zijn."
          ],
          "simpler": [
            "Denk aan een huisarts bij hoofdpijn. Er zijn dertig mogelijke verklaringen. Hij onderzoekt eerst wat de klachten laten zien en schrijft pas daarna iets voor. Analyse is dat onderzoek, vóór de behandeling.",
            "Denk aan een aannemer die water in huis ziet. Legt hij meteen nieuwe dakpannen, dan repareert hij misschien een dak dat nooit lekte, terwijl het lek bij de afvoer zat. Eerst de lekplek vinden, dan pas repareren."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "funnel",
          "title": "De trechter",
          "teach": [
            "Denk aan een trechter met drie lagen. Bovenin staan de mogelijke oorzaken: alles wat het team bedenkt, zonder te oordelen. In het midden de waarschijnlijke oorzaken: ze blijven staan omdat de data uit Measure ernaar wijzen, bijvoorbeeld naar de stap waar het wachten zit. Onderin de aangetoonde oorzaken: daarvan heb je laten zien dat het effect de oorzaak volgt.",
            "Een voorbeeld: “ontwerp is onderbezet” staat op de lijst. De data wijzen naar ontwerp, want daar wacht het werk het langst. Dat maakt het waarschijnlijk. Aangetoond is het pas als blijkt dat de wachttijd langer wordt als de rij groter wordt. Een tegenmaatregel, zoals mensen aannemen, is wat je tegen een oorzaak doet. Die kies je pas daarna, in Improve."
          ],
          "why": [
            "Data sluiten oorzaken uit voordat je er tijd in steekt. Zo blijven er van dertig mogelijke oorzaken een paar over die je echt toetst.",
            "Dat het wachten op een plek zit, bewijst niet dat de oorzaak die je daar vermoedt het wachten veroorzaakt. Op dezelfde plek kan iets anders spelen."
          ],
          "simpler": [
            "Denk aan een sollicitatieronde. Veel mensen sturen een brief. Een check van de cv’s houdt er een paar over, en pas een proefdag, waarop iemand het werk echt doet, laat zien wie de baan krijgt.",
            "Denk aan een brandweerman die rook uit één huis ziet komen. Dat huis is verdacht, maar pas als hij daar het vuur vindt, weet hij het zeker. Pas daarna kiest hij het blusmiddel."
          ],
          "model": {
            "id": "pm.analyse.funnel.funnel",
            "after": 1
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "fishbone",
          "title": "Het visgraatdiagram",
          "teach": [
            "Hoe vul je de bovenkant van de trechter? Met een visgraatdiagram (Ishikawa, in het Engels fishbone). Het probleem staat in de kop van een vis, de mogelijke oorzaken staan op graten, per categorie. Het diagram ordent ideeën. Het zegt niet welk idee waar is.",
            "Welke categorieën kies je? Voor productie de 6M: mens, machine, methode, materiaal, meting en milieu. Voor dienstverlening, zoals een kantoor dat aanvragen behandelt, werken mensen, beleid, procedures en plaats beter. Beleid zijn de regels van de organisatie, procedures de vaste werkwijzen, plaats de locatie en route van het werk."
          ],
          "why": [
            "Een leeg vel nodigt uit tot het eerste idee dat opkomt. De graten dwingen het team per categorie na te denken, zodat minder oorzaken worden vergeten.",
            "Een fabriek en een kantoor gaan op andere plekken mis. Categorieën die bij het werk passen sturen het team naar de hoeken waar echt iets kan zitten."
          ],
          "simpler": [
            "Denk aan een boodschappenlijst die je per gang van de supermarkt indeelt. Zonder indeling vergeet je de zuivel, met indeling loop je elke gang langs. De indeling zegt niet wat je koopt, wel waar je nog niet keek.",
            "Denk aan een verhuizer die dozen per kamer merkt. De kamers van een kantoor zijn anders dan die van een fabriek. Je kiest dus de indeling die bij het huis past, niet de indeling die je toevallig kent."
          ],
          "pictures": [
            {
              "id": "pm.analyse.funnel.tree",
              "alt": "Boom met het probleem, de wachttijd voor ontwerp, en vier koppen van een visgraatdiagram, elk met één mogelijke oorzaak: mensen, beleid, procedures en plaats."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Het team zoekt de oorzaak van de 3,6 dagen wachten voor ontwerp. Op een visgraatdiagram met vier koppen voor dienstverlening komen onder meer: mensen: twee vacatures bij ontwerp; beleid: grote projecten gaan voor; procedures: formulieren worden opnieuw getypt; plaats: dossiers gaan per koerier naar het tweede kantoor. Dat zijn mogelijke oorzaken.\n\nDe data uit Measure laten zien dat 30% van de aanvragen onvolledig bij ontwerp aankomt en dat de wachtrij na een volle week groeit. Die twee blijven als waarschijnlijk staan. Het team toetst ze in de volgende lessen; pas als de data het bevestigen, is een oorzaak aangetoond."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "whys",
          "title": "5 keer waarom",
          "teach": [
            "Een printer geeft een foutmelding. Waarom? Het papier zit vast. Waarom? De rol is vuil. Waarom? Niemand maakt hem schoon. Zo werkt 5 keer waarom: bij elk antwoord vraag je opnieuw waarom, tot je een oorzaak bereikt waar je iets aan kunt doen. Ohno gebruikte het bij Toyota.",
            "Vijf is een vuistregel, geen wet. De methode werkt goed voor één keten van oorzaak en gevolg, zoals een kapot onderdeel. Bij een procesprobleem werken vaak meer oorzaken samen, en dan is één keten te smal. Ook hangt het antwoord af van wie de vragen stelt."
          ],
          "why": [
            "Elk antwoord is zelf weer het gevolg van iets anders. Door te blijven vragen loop je de keten terug van wat je ziet naar wat het veroorzaakt, tot iets wat je kunt veranderen.",
            "Een keten volgt het eerste antwoord dat de vrager bedenkt, dus een andere vrager loopt een ander pad. En een keten kent één pad, terwijl een proces er meerdere kan hebben."
          ],
          "simpler": [
            "Denk aan een kind dat bij elk antwoord opnieuw “waarom?” vraagt. Elk antwoord blijkt zelf weer een gevolg te zijn. Je graaft zo door tot je op de plek komt waar je iets kunt veranderen.",
            "Denk aan een rivier die je stroomopwaarts volgt naar de bron. Heeft de rivier meer zijrivieren, dan brengt één pad je niet bij alles. Een proces met meer oorzaken tegelijk is zo’n rivier."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We weten wat de oorzaak is, laten we meteen oplossen.”",
      "recall": [
        {
          "q": "Je team denkt dat aanvragen te laat zijn omdat de ontwerpafdeling te weinig mensen heeft. Metingen laten zien dat het werk daar inderdaad het langst ligt te wachten. Of dat door het aantal mensen komt, heeft niemand getoetst. Hoe zeker is deze oorzaak?",
          "options": [
            "Aangetoond: het werk ligt daar het langst te wachten, dus de oorzaak staat nu vast",
            "Waarschijnlijk: de metingen wijzen erheen, maar het verband is nog niet getoond",
            "Een grondoorzaak: dieper dan te weinig mensen kan het team niet komen",
            "Zeker genoeg voor een oplossing: het team kan meteen mensen aannemen"
          ],
          "answer": "Waarschijnlijk: de metingen wijzen erheen, maar het verband is nog niet getoond",
          "why": "De metingen laten zien wáár het werk wacht, niet waardoor. Zo wordt een mogelijke oorzaak een waarschijnlijke. Aangetoond is hij pas als je ziet dat de wachttijd meebeweegt met het aantal mensen."
        },
        {
          "q": "Klanten wachten te lang op antwoord op hun aanvraag. Met je team zoek je oorzaken in een visgraatdiagram: een tekening met een tak per groep oorzaken. Het gaat om kantoorwerk, niet om een fabriek. Welke groepen passen het best?",
          "options": [
            "Mensen, beleid, procedures en plaats",
            "Probleem, oorzaak, gevolg en oplossing",
            "Mens, machine, methode, materiaal, meting en milieu",
            "Meten, analyseren, verbeteren en borgen"
          ],
          "answer": "Mensen, beleid, procedures en plaats",
          "why": "Op een kantoor loopt werk meestal vast op mensen, beleid, procedures of de plek waar het gebeurt. De zes groepen met een M zijn voor een fabriek gemaakt, met machines en materiaal. Probleem en oplossing, of de fasen van een project, zijn geen groepen oorzaken."
        },
        {
          "q": "Een offerte ging te laat de deur uit. Je vraagt waarom, en bij elk antwoord vraag je weer waarom. Deze aanpak heet “5 keer waarom”. Wanneer stop je met vragen?",
          "options": [
            "Als je het vijfde antwoord hebt, wat dat ook is",
            "Als je weet van welke collega de late offerte was",
            "Als je bij een oorzaak bent waar je iets aan kunt doen",
            "Als je een oplossing hebt die je kunt uitproberen"
          ],
          "answer": "Als je bij een oorzaak bent waar je iets aan kunt doen",
          "why": "Vaak is een antwoord zelf weer een gevolg van iets anders. Los je dat op, dan komt het probleem terug. Vijf is een vuistregel: soms ben je er na drie keer, soms na zeven. Een naam vertelt niet waardoor het misging, en een oplossing kies je pas als je de oorzaak kent."
        },
        {
          "q": "Je team vond een aantal mogelijke oorzaken van te late offertes. Je wilt de grondoorzaak aanpakken, zodat het probleem niet terugkomt. Naar welke oorzaak zoek je dan?",
          "options": [
            "De oorzaak waar de meeste teamleden op hebben gestemd",
            "De oorzaak met het grootste effect, ook als niemand er iets aan kan doen",
            "De eerste oorzaak waar de metingen naar wijzen",
            "De diepste oorzaak waar je nog iets aan kunt doen"
          ],
          "answer": "De diepste oorzaak waar je nog iets aan kunt doen",
          "why": "Neem je de eerste oorzaak die je ziet, dan zit er vaak nog iets achter en komt het probleem terug. Dus ga je dieper, tot het punt waar je nog iets kunt veranderen. Aan een oorzaak waar niemand iets aan kan doen, heeft je project niets."
        }
      ],
      "practice": [
        {
          "q": "Je verbeterproject loopt in vaste fasen. Jullie weten nu hoe lang klanten wachten, en de analysefase begint. Wat doet je team in die fase? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een oplossing invoeren en meten of die werkt",
            "Mogelijke oorzaken ordenen, bijvoorbeeld in een visgraatdiagram",
            "Met cijfers nagaan welke oorzaken waarschijnlijk zijn",
            "De wachttijd van nu opnieuw meten, met meer aanvragen",
            "Overhouden welke oorzaken zijn aangetoond en de sponsor daarin meenemen"
          ],
          "answers": [
            "Mogelijke oorzaken ordenen, bijvoorbeeld in een visgraatdiagram",
            "Met cijfers nagaan welke oorzaken waarschijnlijk zijn",
            "Overhouden welke oorzaken zijn aangetoond en de sponsor daarin meenemen"
          ],
          "why": "In de analysefase zoek je uit waardoor klanten zo lang wachten: je ordent ideeën, toetst ze met cijfers en houdt over wat klopt. De meting is al klaar. Een oplossing invoeren komt hierna, want anders los je misschien iets op wat de oorzaak niet is."
        },
        {
          "q": "Je zoekt de oorzaak van een probleem: van een lange lijst ideeën naar één oplossing. Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "Alles opschrijven wat de oorzaak zou kunnen zijn, zonder oordeel",
            "De oorzaken overhouden waar je metingen naar wijzen",
            "Laten zien dat het probleem echt verandert als de oorzaak verandert",
            "Een oplossing kiezen voor de oorzaak die overblijft"
          ],
          "why": "Een oorzaak gaat van mogelijk naar waarschijnlijk naar aangetoond. Pas daarna kies je een oplossing; anders los je misschien iets op wat het probleem niet veroorzaakt."
        }
      ],
      "situation": {
        "scene": "Je bent projectleider bij een netbeheerder. De Measure-fasepoort is gehaald. De teamleider zegt: “We weten waar het aan ligt: ontwerp is onderbezet. Laten we twee mensen aannemen en de rest overslaan.”",
        "ask": "Wat zeg je?",
        "model": "“Dat kan zo zijn, en het staat bovenaan mijn lijst. Maar twee mensen kosten twee jaarsalarissen en het wachten zit ook in onvolledige aanvragen. Geef me twee weken om de mogelijke oorzaken met de data uit Measure te toetsen. Dan nemen we aan wat we kunnen laten zien, en hoeven we niet te gokken.”",
        "rubric": [
          "Neemt het vermoeden serieus als waarschijnlijke oorzaak",
          "Noemt wat een fout kost (twee salarissen)",
          "Vraagt een korte, begrensde toets met data"
        ],
        "pushback": {
          "lines": [
            "“Twee weken is te lang. De klanten wachten nu.”",
            "“Ik werk al twintig jaar met dit proces, ik weet wat het is.”"
          ],
          "model": "“Dan kijk ik eerst waar twintig jaar ervaring en de data het eens zijn, en dat is een snelle start. Voor de klant die nu wacht, bekijk ik of een kleine, omkeerbare maatregel kan, zonder te gokken op twee vaste banen.”",
          "rubric": [
            "Erkent de haast en de ervaring",
            "Begint waar ervaring en data samenvallen",
            "Stelt een kleine, omkeerbare stap voor"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom je mogelijke oorzaken eerst toetst voordat het team een oplossing kiest.",
      "terms": [
        {
          "term": "Mogelijke oorzaken",
          "def": "Alles wat het team als oorzaak kan bedenken, nog zonder data of oordeel."
        },
        {
          "term": "Aangetoonde oorzaken",
          "def": "Een oorzaak waarvan de data laten zien dat het effect haar volgt."
        },
        {
          "term": "Grondoorzaak",
          "def": "De diepste oorzaak waar je nog iets aan kunt doen, zodat het probleem niet terugkomt."
        },
        {
          "term": "Visgraatdiagram",
          "def": "Een diagram van Ishikawa dat mogelijke oorzaken per categorie op graten rond het probleem ordent."
        }
      ]
    },
    {
      "id": "pm.analyse.choose",
      "gist": "Van 30 notities naar drie oorzaken om te toetsen: scoor ze in een oorzaak-gevolgmatrix, kies de diepgang en zet een tijdsbox om Analyse.",
      "title": "Welke oorzaken je gaat toetsen",
      "pre": [
        {
          "q": "Je team heeft 30 mogelijke oorzaken van een probleem op briefjes geschreven. Je hebt geen tijd om ze allemaal met data te toetsen. Wat is een verstandige volgende stap?",
          "options": [
            "De 30 briefjes tegelijk laten toetsen, zodat er niets gemist wordt",
            "Met stippen laten stemmen, zodat het hele team achter de drie winnaars staat",
            "De briefjes groeperen en per oorzaak scoren hoeveel invloed die op het probleem kan hebben",
            "De oorzaak nemen die de sponsor het eerst noemde, want zijn steun heb je straks nodig"
          ],
          "answer": "De briefjes groeperen en per oorzaak scoren hoeveel invloed die op het probleem kan hebben",
          "why": "Een score met een reden erbij kan een ander nalopen, en zo kies je de paar die je toetst. Stemmen meet wat populair is, 30 oorzaken toetsen past niet in de tijd, en de keuze van de sponsor is een mening."
        }
      ],
      "parts": [
        {
          "id": "notes",
          "title": "Van dertig notities naar kandidaten",
          "teach": [
            "Een visgraatsessie levert dertig notities op de muur. Die kun je niet allemaal toetsen. Groepeer eerst de dubbelingen en haal weg wat geen oorzaak is, zoals een oplossing in vermomming (“twee mensen erbij”). Dan moet je kiezen uit wat overblijft.",
            "Stemmen met stippen voelt eerlijk, maar meet hoe populair een idee is en wie het hardst praat. Het meet niet hoe sterk een oorzaak de uitkomst kan bewegen die je wilt verbeteren. In de taal van Six Sigma heet die uitkomst de Y, hier de doorlooptijd."
          ],
          "why": [
            "Dertig oorzaken toetsen kost meer tijd dan het team heeft. Eerst opruimen maakt de lijst kort genoeg om uit te kiezen.",
            "Een stem hangt af van wie er in de zaal zit en wie overtuigt. Hoeveel een oorzaak de uitkomst beweegt, heeft daar niets mee te maken."
          ],
          "simpler": [
            "Denk aan een kast die vol staat voordat je gaat verhuizen. Je kunt niet alles meenemen, dus eerst haal je dubbele spullen en afval eruit. Pas dan kijk je wat de moeite van het meenemen waard is.",
            "Denk aan een talentenjacht waar het publiek stemt. De winnaar is de populairste deelnemer, niet de beste zanger. Een stem meet hoeveel mensen iets leuk vinden, niet hoe goed het is."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "matrix",
          "title": "De oorzaak-gevolgmatrix",
          "teach": [
            "Een oorzaak-gevolgmatrix is een tabel die elke kandidaat scoort tegen wat de klant belangrijk vindt. Zet die uitkomsten bovenaan, elk met een gewicht van 1 tot 10. Geef elke kandidaat per uitkomst een score voor hoe sterk hij die uitkomst kan bewegen: 0 niet, 1 zwak, 3 matig, 9 sterk. Vermenigvuldig score en gewicht, en tel op per kandidaat. Dat is zijn totaal.",
            "Wees eerlijk over wat de matrix is: geordende mening. De data uit Measure moeten de scores voeden: de stap met 3,6 dagen wachten scoort hoger. De matrix kiest wat je toetst, ze bewijst nooit een oorzaak. Schrijf bij elke score de reden, zodat een criticus haar kan nalopen. Overal een 9 betekent dat niemand heeft nagedacht."
          ],
          "why": [
            "Door per uitkomst te scoren en met het gewicht te vermenigvuldigen telt een kandidaat zwaarder mee als hij een belangrijke uitkomst sterk beweegt.",
            "De scores komen uit het hoofd van mensen, niet uit een meting. Een reden erbij maakt ze controleerbaar, en daardoor is een mening beter na te lopen dan een stem."
          ],
          "simpler": [
            "Denk aan een vergelijking van drie auto’s met een puntenlijst. Je geeft punten per eigenschap, laat de eigenschappen die jij belangrijk vindt zwaarder wegen en telt op. De lijst helpt kiezen wat je gaat proefrijden, hij rijdt de auto niet voor je.",
            "Denk aan een jurylid dat een cijfer geeft en erbij schrijft waarom. Een ander jurylid kan dat cijfer nalopen en erover discussiëren. Zonder de reden is het alleen een gevoel."
          ],
          "example": {
            "kind": "worked",
            "text": "Het team heeft drie kandidaten over voor aanvragen die te laat zijn. Uitkomst 1: doorlooptijd binnen 10 werkdagen, gewicht 10. Uitkomst 2: klachten, gewicht 5.\n\nOnvolledige papieren formulieren: 9 op doorlooptijd, 3 op klachten: 90 + 15 = 105. Onderbezet ontwerpteam: 9 en 1: 90 + 5 = 95. Woordkeus in de offertesjabloon: 1 en 3: 10 + 15 = 25.\n\nDe sjabloon valt af. Het team toetst de formulieren en de personeelsbezetting."
          },
          "model": {
            "id": "pm.analyse.choose.matrix",
            "after": "example"
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "depth",
          "title": "Hoe diep ga je?",
          "teach": [
            "Niet elk probleem vraagt een grondoorzaak. Een partij facturen ging met een verkeerd btw-percentage de deur uit en klanten bellen boos. Dan haal je eerst de facturen terug en bel je de klanten. Dat heet indammen. De indamming is een tijdelijke maatregel die de klant beschermt terwijl je de oorzaak nog zoekt.",
            "Is de oorzaak duidelijk en de oplossing goedkoop en omkeerbaar, dan doe je een snelle fix (quick fix) en meet je of het werkt. Zoek een grondoorzaak als het probleem terugkomt of de oplossing duur of onomkeerbaar is. Kies dus naar de schade voor de klant en wat een fout kost."
          ],
          "why": [
            "Een klant die nu schade lijdt kan niet wachten tot de oorzaak gevonden is. Daarom komt bescherming vóór onderzoek.",
            "Een goedkope, omkeerbare fix kost weinig als hij mislukt, dus uitproberen is sneller dan uitzoeken. Een dure of onomkeerbare fix kun je niet terugdraaien, dus eerst de oorzaak."
          ],
          "simpler": [
            "Denk aan een lekkende kraan in je keuken. Eerst zet je een emmer neer en draai je de hoofdkraan dicht, zodat het water geen schade meer doet. Pas daarna zoek je uit waarom hij lekt.",
            "Denk aan een gloeilamp die doorbrandt. Een nieuwe erin draaien is goedkoop en je ziet meteen of het helpt. Brandt hij steeds weer door, dan zoek je de oorzaak in de fitting of de bedrading."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "timebox",
          "title": "Indammen en de tijdsbox",
          "teach": [
            "Indammen is geen genezing: de oorzaak blijft, en het symptoom blijft alleen weg zolang de maatregel er is. Noteer daarom wat tijdelijk is en wie het weer weghaalt.",
            "Zet daarnaast een tijdsbox: een vooraf afgesproken tijdslimiet voor Analyse, bijvoorbeeld drie weken, zodat het niet maanden duurt. Binnen de box toets je de bovenste kandidaten van de matrix en bewaar je de rest op een lijst, voor als de top tegenvalt."
          ],
          "why": [
            "Een tijdelijke maatregel verbergt het symptoom zonder de oorzaak weg te nemen. Wordt hij vergeten, dan lijkt het probleem opgelost terwijl het alleen wordt afgedekt.",
            "Zonder grens vindt er altijd nog een kandidaat de moeite waard om te toetsen. Een box dwingt tot kiezen, en de lijst houdt de rest bereikbaar."
          ],
          "simpler": [
            "Denk aan een pleister op een wond die ontsteekt. De pleister houdt het zicht weg, maar de ontsteking gaat door. Je moet weten dat het een pleister is, en wie hem weer eraf haalt.",
            "Denk aan een examen met een vaste tijd. Je beantwoordt eerst de vragen die het meeste opleveren en laat de rest liggen. Zonder klok zou je eindeloos doorgaan met het laatste detail."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laten we gewoon stemmen, dan weten we wat het team denkt.”",
      "recall": [
        {
          "q": "Je team geeft vier mogelijke oorzaken van late leveringen punten: hoe sterk hangt elke oorzaak samen met elke klacht? Bijna overal staat het hoogste cijfer, een 9. De vier totalen liggen vlak bij elkaar. Wat doe je?",
          "options": [
            "Scoor opnieuw op een schaal van 1 tot 10, zodat kleine verschillen beter zichtbaar worden",
            "Scoor opnieuw en vraag bij elk cijfer welke meting zo’n sterk verband steunt",
            "Scoor opnieuw en laat de meest ervaren collega beslissen over de cijfers met twijfel",
            "Scoor opnieuw en laat elke klacht even zwaar tellen, zodat geen ervan de rest overstemt"
          ],
          "answer": "Scoor opnieuw en vraag bij elk cijfer welke meting zo’n sterk verband steunt",
          "why": "Bijna overal een 9 betekent dat er niet over de cijfers is nagedacht. Per cijfer vragen welke meting het steunt, brengt de verschillen terug. Een fijnere schaal of andere gewichten laten het giswerk staan, en een ervaren collega geeft een mening.",
          "hint": "Vraag je af wat het zegt als een hulpmiddel dat oorzaken moet scheiden ze nauwelijks scheidt."
        },
        {
          "q": "Je team zoekt de oorzaak van te late aanvragen en stemt met stippen op een lijst mogelijke oorzaken. Het idee van de ontwerpmanager krijgt de meeste stippen. Wat weet je nu?",
          "options": [
            "Welk idee in de zaal het populairst is, niet welk idee het probleem veroorzaakt",
            "Welke oorzaak het team het eerst kan wegnemen, omdat de manager zelf meestemde",
            "Wat de echte oorzaak is, want het team staat het dichtst bij het werk",
            "Welke oorzaak het sterkst door de metingen wordt gesteund"
          ],
          "answer": "Welk idee in de zaal het populairst is, niet welk idee het probleem veroorzaakt",
          "why": "Stippen meten wat mensen denken en wie invloed heeft in de zaal. Of het idee klopt, weet je pas als je het met data toetst."
        },
        {
          "q": "Een partij van 40 offertes ging met een verkeerd tarief de deur uit en klanten bellen boos. De grondoorzaak is nog onduidelijk. Wat doe je eerst?",
          "hint": "Stel je bij elke optie morgenochtend voor. Welke ellende is er dan nog?",
          "options": [
            "Een visgraatsessie houden, zodat de oplossing in één keer goed is",
            "De 40 offertes terughalen, de klanten bellen en daarna de oorzaak zoeken",
            "Het verkeerde tarief aanpassen in de tarieftabel en een maand meten of de klachten dalen",
            "Eerst de mogelijke oorzaken punten geven en de beste drie toetsen"
          ],
          "answer": "De 40 offertes terughalen, de klanten bellen en daarna de oorzaak zoeken",
          "why": "Er zijn nu klanten met een verkeerde prijs, en elke dag wordt dat erger. Haal dus eerst de offertes terug. Dat heet indammen. Waardoor het kwam, zoek je daarna rustig uit, anders gebeurt het volgende maand weer."
        },
        {
          "q": "Je hebt drie weken om de oorzaak van een probleem te vinden. Je team gaf 12 mogelijke oorzaken punten: 105, 95, 60, 45, 30 en de rest minder dan 20. Welke ga je met data toetsen?",
          "options": [
            "De 12 oorzaken, want een lage score kan toch een verrassing zijn",
            "De oorzaak met 105 punten, want de hoogste score wijst de oorzaak aan",
            "De bovenste drie of vier, en de rest bewaar je op een lijst",
            "De 12 oorzaken, en je vraagt er een paar weken bij"
          ],
          "answer": "De bovenste drie of vier, en de rest bewaar je op een lijst",
          "why": "In drie weken moet je kiezen: toets de top en bewaar de rest voor als de top tegenvalt. Alles toetsen maakt het onderzoek eindeloos. Alleen de hoogste is te smal, want punten zijn een inschatting en geen bewijs."
        }
      ],
      "practice": [
        {
          "q": "Je team geeft mogelijke oorzaken punten in een tabel: hoe sterk hangt elke oorzaak samen met elke klacht? Belangrijke klachten tellen zwaarder mee. Welke uitspraken over zo’n tabel kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De oorzaak met de hoogste score is daarmee bewezen",
            "Bij elke score schrijf je een reden, zodat een ander hem kan nalopen",
            "Telt een klacht dubbel mee, dan is de oorzaak ervan ook dubbel zo sterk",
            "Metingen die je al hebt, helpen bij het geven van de scores",
            "Met de tabel kies je welke oorzaken je gaat toetsen"
          ],
          "answers": [
            "Bij elke score schrijf je een reden, zodat een ander hem kan nalopen",
            "Metingen die je al hebt, helpen bij het geven van de scores",
            "Met de tabel kies je welke oorzaken je gaat toetsen"
          ],
          "why": "De tabel (een oorzaak-gevolgmatrix) ordent wat jullie denken, zodat je kunt kiezen wat je toetst. Een hoge score blijft een inschatting en bewijst niets. Dat een klacht zwaarder telt, zegt hoe belangrijk die klacht is, niet hoe sterk een oorzaak is."
        },
        {
          "q": "Aan de muur hangen 30 briefjes met mogelijke oorzaken van een probleem. Hoe kom je tot de paar die je echt onderzoekt? Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "Dubbele briefjes samenvoegen en oplossingen eruit halen",
            "Elke oorzaak punten geven, met een reden erbij",
            "De drie of vier oorzaken met de meeste punten kiezen",
            "Die oorzaken toetsen met data, binnen de afgesproken tijd"
          ],
          "why": "Eerst maak je de lijst kort, dan geef je punten en dan kies je de top. Toetsen kost de meeste tijd, dus dat doe je als laatste en voor een paar oorzaken."
        }
      ],
      "situation": {
        "scene": "Het team heeft een visgraat met 30 notities. De sponsor wil na de sessie meteen drie oorzaken kiezen: “Laat het team stemmen, dat geeft draagvlak.” Je hebt drie weken voor Analyse.",
        "ask": "Wat stel je voor?",
        "model": "“Stemmen geeft draagvlak, maar het zegt niet welke oorzaak de doorlooptijd het sterkst raakt. Laat me de notities groeperen en met het team scoren op doorlooptijd en klachten, met een reden per score. Dan staan de drie kandidaten er morgen en kan iedereen zien waarom.”",
        "rubric": [
          "Erkent het draagvlak van stemmen",
          "Zegt wat een stemming niet laat zien",
          "Biedt scoren met redenen binnen korte tijd aan"
        ],
        "pushback": {
          "lines": [
            "“Een matrix is ook maar meningen. Wat is het verschil met stemmen?”",
            "“We hebben maar drie weken. Laten we gewoon het eerste aanpakken.”"
          ],
          "model": "“Klopt, het blijven meningen. Het verschil is dat elke score een reden heeft die je kunt nalopen, en dat de data uit Measure erin zitten. Drie weken is genoeg als we drie oorzaken kiezen, en het eerste dat ons invalt toetsen we zeker mee.”",
          "rubric": [
            "Geeft toe dat het meningen blijven",
            "Noemt het verschil: reden per score en data",
            "Houdt de tijdsbox haalbaar"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je van 30 notities op een visgraat bij drie oorzaken komt om te toetsen, en waarom stemmen niet genoeg is.",
      "terms": [
        {
          "term": "Oorzaak-gevolgmatrix",
          "def": "Een tabel die elke kandidaat-oorzaak scoort op hoe sterk hij de uitkomsten bewegt, met een gewicht per uitkomst."
        },
        {
          "term": "Indammen",
          "def": "Een tijdelijke maatregel die de klant beschermt terwijl de oorzaak nog wordt gezocht."
        },
        {
          "term": "Tijdsbox",
          "def": "Een vooraf afgesproken tijdslimiet voor een stap, zodat Analyse niet eindeloos doorloopt."
        }
      ]
    },
    {
      "id": "pm.analyse.delivery",
      "gist": "Bij een opleverproject betekent Analyse risico’s, afhankelijkheden en een fit-gap, licht maar apart, met een fasepoort die daarvoor tekent.",
      "title": "Analyseren bij een opleverproject",
      "pre": [
        {
          "q": "Een fabriek verhuist een productielijn naar een nieuwe hal. Er is geen probleem om op te lossen, dus de directeur wil de analysefase overslaan. Wat onderzoek je in zo’n project toch, voordat de verhuizing begint?",
          "hint": "De directeur koppelt analyse aan problemen. Vraag je af wat hier nog meer het onderzoeken waard is.",
          "options": [
            "Wat de verhuizing kan tegenhouden, en waar de nieuwe opstelling niet past bij hoe men nu werkt",
            "Waardoor de productielijn de afgelopen maanden minder opbracht dan was afgesproken",
            "Hoe de verhuisdag van uur tot uur verloopt, en wie het draaiboek van de verhuizing goedkeurt",
            "Hoeveel de lijn in de nieuwe hal opbrengt in de eerste weken na de verhuizing"
          ],
          "answer": "Wat de verhuizing kan tegenhouden, en waar de nieuwe opstelling niet past bij hoe men nu werkt",
          "why": "Bij iets nieuws neerzetten zoek je geen oorzaak van een probleem, maar risico’s en dingen die niet passen. Het draaiboek maak je later, en de opbrengst na de verhuizing meet je als de lijn draait."
        }
      ],
      "parts": [
        {
          "id": "light",
          "title": "Analyse bij opleveren",
          "teach": [
            "Een fabriek verhuist een productielijn naar een nieuwe hal. Dat verbetert geen lopend proces: het is een opleverproject, iets nieuws neerzetten en in gebruik nemen. Een nieuw ERP-systeem (het systeem voor planning en administratie) of een nieuw onderstation is zo’n project. Het doorloopt dezelfde vijf fasen van DMAIC.",
            "Analyse blijft licht en stelt een andere vraag. Niet “waarom faalt het proces?”, maar “wat kan ons beletten op te leveren, en waar past de nieuwe oplossing niet op het werk dat ze moet dragen?”. Licht is korter, niet afwezig."
          ],
          "why": [
            "Bij opleveren is er geen lopend verlies om te verklaren. Wat misgaat, zit in wat nog moet gebeuren: dingen die tegenhouden en delen die niet passen.",
            "Bij een oplevering valt de prijs van een fout op de go-live, als mensen er de volgende dag mee moeten werken. Een korte check vooraf vindt blokkades terwijl ze nog goedkoop te verplaatsen zijn."
          ],
          "simpler": [
            "Denk aan een verhuizing naar een nieuw huis. Je zoekt niet uit waarom het oude huis kapot is. Je kijkt wat de verhuizing kan tegenhouden en of je bank door de deur past.",
            "Denk aan een kort bezoek van de keurder voor je een auto koopt. Het kost weinig tijd en je weet daarna wat er mis kan gaan. Geen bezoek betekent dat je het pas op de weg merkt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "risks",
          "title": "Risico’s en afhankelijkheden",
          "teach": [
            "Een risico is iets wat kan misgaan. Je scoort het als kans maal gevolg, allebei op een schaal van 1 tot 5. Een kans van 2 en een gevolg van 5 geeft 10. Hoe hoger het getal, hoe eerder het aandacht krijgt. De top krijgt een eigenaar en een actie.",
            "Afhankelijkheden zijn dingen die klaar moeten zijn voordat iets anders kan beginnen: een koppeling die de leverancier bouwt, een vergunning, de datamigratie (gegevens overzetten naar het nieuwe systeem). Zoek de keten die de datum bepaalt. Daar zit het echte risico op uitloop."
          ],
          "why": [
            "Een grote kans met een klein gevolg en een kleine kans met een groot gevolg zijn allebei minder erg dan beide groot. Vermenigvuldigen geeft die volgorde.",
            "Een taak die moet wachten op een andere schuift mee als die andere uitloopt. De langste keten van wachten bepaalt dus wanneer je klaar bent."
          ],
          "simpler": [
            "Denk aan een bruiloft. Regen op de dag zelf is een kleine kans met groot gevolg, een dronken oom een grote kans met klein gevolg. Je regelt eerst een tent voor het eerste, want dat telt zwaarder.",
            "Denk aan een rij dominostenen. Eén steen kan pas vallen als die ervoor valt. De totale tijd hangt dus af van de lange rij, niet van een losse steen aan de zijkant."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "fitgap",
          "title": "Fit-gap",
          "teach": [
            "Bij fit-gap leg je de nieuwe oplossing naast de eisen en het huidige proces uit Measure. Elke eis past zoals geleverd, past na een aanpassing, of past niet. Dat laatste is het gat (gap). Stel dat 30 van 40 eisen passen zoals geleverd: dat is 75%. De overige tien vragen een besluit.",
            "De gebruikelijke keuzes bij een gat: de oplossing instellen (configureren), de manier van werken veranderen, maatwerk laten bouwen, het gat accepteren met een noodgreep (workaround) of de eis laten vallen met toestemming van de sponsor. Maatwerk is het duurst, want het moet worden gebouwd, getest en onderhouden."
          ],
          "why": [
            "Een eis die niet past komt pas aan het licht als je de oplossing naast het echte werk legt. Daarom vergelijk je met het huidige proces en niet alleen met de brochure.",
            "Elke keuze verplaatst de kosten naar een andere plek: geld, werkwijze, tijd of risico. Daarom moet iemand kiezen, met een datum."
          ],
          "simpler": [
            "Denk aan een nieuwe bank die je naast je oude bank en je woonkamer legt. De meeste meubels passen, een paar na een andere opstelling, één niet. Voor die ene moet je kiezen: een andere bank, een andere kamer, of een extra tafeltje.",
            "Denk aan een kleermaker. Een jas passen kan met een andere knoop, een nieuwe voering of een nieuw patroon, en het patroon is het duurst. Je kiest de goedkoopste die het probleem oplost."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "gate",
          "title": "Licht maar apart",
          "teach": [
            "Een gat vraagt een besluit, geen notitie. Leg bij elk besluit een eigenaar en een datum vast. Een paar dagen werk, op papier, is genoeg. Bij de fasepoort (het moment waarop de sponsor beslist of het project verder mag) vraag je de sponsor de topgevaren met eigenaren te accepteren, de fit-gap met een besluit per gat en de voorwaarden voor go-live, de dag dat het in gebruik gaat.",
            "Heeft het huidige proces zelf een groot probleem, bijvoorbeeld 20% retouren, dan neem je dat mee: anders automatiseert de oplevering het probleem. En ontwerp je iets heel nieuws, dan past DMADV (Define, Measure, Analyse, Design, Verify) of een stage-gate beter dan DMAIC."
          ],
          "why": [
            "Een notitie legt niets vast, dus niemand handelt. Een besluit met eigenaar en datum maakt van een gat een taak waarop iemand wordt aangesproken.",
            "Een nieuw systeem kopieert wat het huidige proces doet. Zit daar een fout in, dan loopt hij mee in de nieuwe omgeving, alleen sneller."
          ],
          "simpler": [
            "Denk aan een aannemer die zegt: “De vloer is scheef.” Een notitie op de lijst lost dat niet op. Pas als iemand opdracht krijgt, met een datum, wordt de vloer recht.",
            "Denk aan een verhuizer die ook de rommel van de oude kamers meeneemt. In de nieuwe woning is de rommel er nog steeds, alleen op een nieuwe plek."
          ],
          "example": {
            "kind": "faded",
            "text": "Familie C stapt over op een nieuw aanvraagsysteem, over zes weken. De acceptatielijst heeft 40 criteria, waaronder die uit Measure. Na de demo en een workshop met twee planners: 31 passen zoals geleverd, 6 passen na configuratie of een andere werkwijze, 3 zijn niet beschikbaar, onder meer het tweede weekrapport. Er zijn 120 openstaande aanvragen te migreren, de interface met het planningssysteem komt van de leverancier in week 4, en één planner kent als enige de postcoderegels. De sponsor zegt: “Analyse is voor verbeterprojecten. We hebben een plan.”",
            "ask": "Wat analyseer je in die week, en wat neem je mee naar de fasepoort?",
            "reveal": "In die week analyseer je licht risico’s, afhankelijkheden en fit-gap. Fit-gap: 31 van de 40 (77,5%) passen. Voor de 6 gedeeltelijke passingen besluit je: configureren of anders werken, met eigenaar en datum. Voor de 3 gaten: accepteren, noodgreep of wijziging bij de leverancier. Het tweede weekrapport gebruiken planners dagelijks, dus dat wordt een go-live-voorwaarde.\n\nAfhankelijkheden: de interface uit week 4 laat twee testweken: de kritieke keten. Postcoderegels in één hoofd zijn een sleutelpersoon-risico. Risico’s, kans maal gevolg: migratie van 120 aanvragen 3 × 5 = 15, getrainde planners 4 × 3 = 12, interface te laat 2 × 4 = 8. Sponsor en proceseigenaar tekenen de drie risico’s met eigenaren, de besluiten per gat en de go-live-voorwaarden. Geen visgraat."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Analyse is voor verbeterprojecten. Wij leveren een systeem op.”",
      "recall": [
        {
          "q": "Over zes weken stapt een afdeling over op een nieuw computersysteem. De sponsor vindt vooraf onderzoek onnodig. Nu komt 20% van de aanvragen terug met fouten. Je krijgt één week. Waar besteed je die het beste aan?",
          "kind": "best",
          "options": [
            "De training voor de gebruikers plannen, want het projectplan is al goedgekeurd",
            "Een grafiek van de teruggestuurde aanvragen maken, zodat de sponsor cijfers ziet",
            "Uitzoeken waardoor 20% terugkomt, zodat het nieuwe systeem die fouten niet overneemt",
            "Uitzoeken wat de overstap kan laten mislukken en wat het nieuwe systeem nog niet kan"
          ],
          "answer": "Uitzoeken wat de overstap kan laten mislukken en wat het nieuwe systeem nog niet kan",
          "close": "Uitzoeken waardoor 20% terugkomt, zodat het nieuwe systeem die fouten niet overneemt",
          "why": "Over zes weken moet de overstap lukken, dus je zoekt eerst wat die kan laten mislukken. De oorzaak van de 20% zoeken is ook goed werk, en gaat voor als juist die fouten de reden voor het nieuwe systeem zijn."
        },
        {
          "q": "Je legt 50 wensen naast wat een nieuw systeem kan. Er passen er 34 meteen, 11 na een aanpassing en 5 passen niet. Over welk deel van de wensen moet nog iemand een besluit nemen?",
          "options": [
            "10%",
            "22%",
            "32%",
            "47%"
          ],
          "answer": "32%",
          "why": "Over de 11 aanpassingen en de 5 die niet passen moet iemand beslissen: 16 van de 50 is 32%. Bij 10% tel je alleen de 5, bij 22% alleen de 11, en bij 47% deel je de 16 door de 34 die al passen.",
          "hint": "Kijk wat er met elk van de drie groepen verder moet gebeuren."
        },
        {
          "q": "Je scoort drie risico’s van een nieuw systeem op kans en gevolg, van 1 tot 5. Gegevens gaan verloren: kans 3, gevolg 5. Gebruikers zijn niet getraind: kans 4, gevolg 3. Een koppeling komt te laat: kans 2, gevolg 4. Welke volgorde kies je?",
          "options": [
            "Training, gegevens, koppeling: de grootste kans eerst",
            "Gegevens (15), training (12), koppeling (8): kans maal gevolg",
            "Gegevens, koppeling, training: het grootste gevolg eerst",
            "Koppeling, training, gegevens: wat het eerst op de kalender staat"
          ],
          "answer": "Gegevens (15), training (12), koppeling (8): kans maal gevolg",
          "why": "Vermenigvuldig je kans en gevolg, dan krijg je 15, 12 en 8. Kijk je naar één van de twee, dan komt een risico dat vaak voorkomt maar weinig kost te hoog, of juist andersom. De kalender zegt niets over het risico."
        },
        {
          "q": "Binnenkort gaat een nieuw systeem in gebruik. Een rapport dat planners elke dag nodig hebben, zit er niet in. Morgen beslist de sponsor of het project door mag. Wat leg je hem over dit rapport voor?",
          "options": [
            "Een voorstel met naam en datum: nu een tijdelijke oplossing, later laat de leverancier het maken",
            "Een regel op de lijst met ontbrekende onderdelen, met erbij dat de planners het al weten",
            "Een opdracht om het rapport nu te laten bouwen, omdat de planners niet zonder kunnen",
            "Een voorstel om het rapport te schrappen, omdat het nieuwe systeem betere overzichten heeft"
          ],
          "answer": "Een voorstel met naam en datum: nu een tijdelijke oplossing, later laat de leverancier het maken",
          "why": "Voor iets wat ontbreekt neem je een besluit, met iemand die het uitvoert en een datum. Een regel op een lijst lost niets op, nu laten bouwen is het duurst, en schrappen doe je niet zonder de planners."
        }
      ],
      "practice": [
        {
          "q": "Je team voert een nieuw systeem in. Voordat de bouw begint, beslist de sponsor of het project door mag. Welke uitkomsten van je onderzoek heeft hij daarvoor nodig? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De grootste risico’s, met kans, gevolg en wie erop let",
            "Voor elke wens die het systeem niet aankan: wat jullie doen, wie dat doet en wanneer",
            "De voorwaarden waaronder het systeem later in gebruik mag",
            "Een overzicht van de oorzaken van fouten in het oude proces",
            "Wat op elkaar moet wachten, en wat daardoor de einddatum bepaalt"
          ],
          "answers": [
            "De grootste risico’s, met kans, gevolg en wie erop let",
            "Voor elke wens die het systeem niet aankan: wat jullie doen, wie dat doet en wanneer",
            "De voorwaarden waaronder het systeem later in gebruik mag",
            "Wat op elkaar moet wachten, en wat daardoor de einddatum bepaalt"
          ],
          "why": "De sponsor moet weten wat de invoering kan laten mislukken en wat er nog geregeld moet worden. Oorzaken van oude fouten horen bij een verbeterproject, niet bij het invoeren van iets nieuws."
        },
        {
          "q": "Een collega zegt woorden uit de opleverfase die je niet kent. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Risico",
              "Wat kan misgaan, gescoord als kans maal gevolg"
            ],
            [
              "Afhankelijkheid",
              "Wat klaar moet zijn voordat iets anders kan beginnen"
            ],
            [
              "Fit-gap",
              "De nieuwe oplossing naast de eisen en het huidige proces"
            ],
            [
              "Gat",
              "Een eis waar de nieuwe oplossing niet aan voldoet zoals geleverd"
            ]
          ],
          "why": "Een risico gebeurt misschien, een afhankelijkheid staat vast: zonder de eerste taak kan de tweede niet beginnen. Met een fit-gap vergelijk je de nieuwe oplossing met wat jullie nodig hebben. Wat daar niet past, is een gat, en daarover moet iemand een besluit nemen."
        }
      ],
      "situation": {
        "scene": "Het is dinsdag. De overgang van familie C is over zes weken. De sponsor zegt: “Analyse is voor verbeterprojecten, schrijf liever het draaiboek.” De fasepoort van Analyse staat vrijdag.",
        "ask": "Wat zeg je?",
        "model": "“Het draaiboek schrijf ik, maar het steunt op drie dingen die we nu niet weten: wat de overgang kan tegenhouden, welke eisen het systeem niet haalt en welke afhankelijkheid de datum bepaalt. Dat zijn drie dagen werk. Vrijdag leg ik de top-risico’s, de fit-gap met besluiten en de go-live-voorwaarden voor.”",
        "rubric": [
          "Verbindt het draaiboek met wat nu onbekend is",
          "Noemt risico’s, fit-gap en afhankelijkheden",
          "Begrenst het in dagen en tot de fasepoort"
        ],
        "pushback": {
          "lines": [
            "“Drie dagen is te veel. Het team zit al vol.”",
            "“Als de leverancier zegt dat het past, dan past het.”"
          ],
          "model": "“Dan beginnen we met één dag op de 3 gaten en de interface: dat zijn de dingen die de datum kunnen breken. De leverancier zegt wat in de demo past; wij moeten laten zien dat het past op onze planners. Dat is een uurtje per planner.”",
          "rubric": [
            "Begint met het kleinste nuttige deel",
            "Scheidt demo van de werkelijkheid van de planners",
            "Geeft een haalbare inspanning"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit wat Analyse betekent bij een systeemovergang en wat je bij de fasepoort vraagt.",
      "terms": [
        {
          "term": "Fit-gap",
          "def": "De vergelijking van een nieuwe oplossing met de eisen en het huidige proces: past, past na aanpassing, of past niet."
        },
        {
          "term": "Afhankelijkheden",
          "def": "Iets dat klaar moet zijn voordat iets anders kan beginnen, zoals een interface van de leverancier."
        },
        {
          "term": "Opleverproject",
          "def": "Een project dat iets nieuws oplevert, zoals een lijnverhuizing of een ERP-uitrol, en geen lopend proces verbetert."
        }
      ]
    },
    {
      "id": "pm.analyse.outside",
      "gist": "Een aangetoonde oorzaak kan buiten je scope liggen; breng haar met bewijs en opties bij de sponsor, en zoek meer dan één oorzaak.",
      "title": "Oorzaken buiten je scope",
      "pre": [
        {
          "q": "Een aanvraag is verkeerd verwerkt en een manager vraagt: “Wie deed dit?” Kwaliteitsdenker Deming schatte dat 94% van de problemen komt door hoe het werk is ingericht. Wat doe je als je zijn idee volgt?",
          "options": [
            "De collega met de meeste fouten zoeken, want 6% ligt wel aan de mensen",
            "Eerst vragen wat de fout zo makkelijk maakte, en pas daarna naar de persoon kijken",
            "De vraag laten rusten, want waar mensen werken worden nu eenmaal fouten gemaakt",
            "De naam doorgeven aan de leidinggevende, zodat die de collega kan bijsturen"
          ],
          "answer": "Eerst vragen wat de fout zo makkelijk maakte, en pas daarna naar de persoon kijken",
          "why": "Nodigt het formulier of de haast uit tot een fout, dan maakt een ander hem morgen ook. Een naam lost dat niet op. De 94% is een schatting van Deming en geen meting, maar wel een goede reden om eerst naar het werk te kijken."
        }
      ],
      "parts": [
        {
          "id": "system",
          "title": "Het systeem, niet de persoon",
          "teach": [
            "De derde aanvraag deze week heeft een verkeerd adres. “Menselijke fout”, zegt de ontwerpmanager. Dat is geen grondoorzaak: de zoektocht stopt bij de persoon, voordat je iets hebt gevonden wat je kunt veranderen. Just culture (Dekker) vraagt iets anders: wat maakte de fout waarschijnlijk? Een onduidelijk formulier, tijdsdruk, een scherm dat een veld verbergt. Noem de omstandigheid, niet de persoon.",
            "Deming schatte dat ongeveer 94% van de problemen bij het systeem hoort: de regels, indeling en middelen waarin mensen werken, die het management beheert. Zo’n 6% komt van bijzondere oorzaken. Lees dat als zijn oordeel, niet als meting. Het is een reden om eerst naar het systeem te kijken. Mensen delen geen feiten meer als Analyse een zoektocht naar een schuldige wordt."
          ],
          "why": [
            "Dezelfde omstandigheid maakt dezelfde fout bij de volgende persoon weer waarschijnlijk. Wie alleen de persoon aanpakt, laat de omstandigheid staan.",
            "Mensen werken binnen het systeem dat anderen voor hen hebben ingericht. Een fout die steeds opnieuw voorkomt, wijst daarom eerder op dat systeem dan op de mensen."
          ],
          "simpler": [
            "Denk aan een drukke kruising waar steeds botsingen gebeuren. Je kunt elke bestuurder verwijten dat hij niet oplette. Of je vraagt waarom de borden ontbreken en wie een rotonde kan bouwen.",
            "Denk aan een trap waar steeds iemand struikelt. De ene mensen noemen dat pech, de andere kijken naar de tree die te smal is. De tree repareren helpt iedereen die de trap neemt."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "several",
          "title": "Meer dan één oorzaak",
          "teach": [
            "Bij de te late aanvragen zijn onvolledige formulieren en te weinig ontwerpcapaciteit allebei bijdragende oorzaken: ze werken samen. Los je de ene op, dan blijft de andere staan. Een keten van 5 keer waarom eindigt bij “te weinig planners”, maar komen aanvragen ook te laat in weken met volledige personeelsbezetting? Dan miste de keten minstens één oorzaak.",
            "Card (2017) bekritiseerde 5 keer waarom precies daarom: het antwoord hangt af van wie vraagt, de keten stopt waar de vrager iets kan doen, en oorzaken die samenwerken blijven buiten beeld. Gebruik 5 keer waarom voor een eenvoudige keten, en het visgraatdiagram met data voor de rest."
          ],
          "why": [
            "Een proces heeft meer onderdelen die vertraging geven. Haal je er één weg, dan blijft de vertraging van de andere onderdelen.",
            "Een keten laat maar één pad zien. Draagt een tweede pad bij, dan staat het niet op de keten, en dan is het beeld te klein."
          ],
          "simpler": [
            "Denk aan een auto die moeilijk start. Als de accu zwak is én de bougies versleten zijn, lost een nieuwe accu het probleem maar half op. Pas als je beide weet, start hij weer goed.",
            "Denk aan een kaart met maar één route. Zit er een tweede weg naar het dorp die ook druk is, dan zie je die nooit. Kijk dus altijd of de kaart meer wegen laat zien."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "outside",
          "title": "Een oorzaak buiten je scope",
          "teach": [
            "Soms ligt de aangetoonde oorzaak buiten wat jouw project mag veranderen: bij een andere afdeling, in beleid, of in een besluit van de sponsor. Verberg haar niet en verras de sponsor niet. Ga eerst met het bewijs naar de eigenaar, onder vier ogen, met de vraag: “van wie is dit getal?”.",
            "Ga dan naar de sponsor, vóór de fasepoort, onder vier ogen. Breng de oorzaak en haar omvang, wat binnen je scope valt en opties met de kosten van elk: de scope wijzigen, de eigenaar vragen te handelen, of de grens accepteren. Werk intussen door aan wat binnen je scope valt. Zo houd je de sponsor."
          ],
          "why": [
            "Wie voor het eerst in een vergadering hoort dat zijn eigen regel kosten veroorzaakt, verdedigt zich in plaats van mee te denken. Vooraf en in privé blijft er ruimte om te kiezen.",
            "Opties met kosten geven de sponsor iets om uit te kiezen. Een verwijt geeft hem alleen iets om af te wijzen."
          ],
          "simpler": [
            "Denk aan een collega die een fout in jouw werk ontdekt. Roept hij het in de teamvergadering, dan voel je je betrapt. Komt hij eerst bij je langs met een voorstel, dan werk je samen aan de oplossing.",
            "Denk aan een kok die een fout in het menu van de chef ziet. Hij zegt het niet voor de volle zaal, maar bespreekt het in de keuken, met een alternatief erbij."
          ],
          "example": {
            "kind": "faded",
            "text": "De 3,6 dagen wachten voor ontwerp blijken uit twee oorzaken te komen: 2,5 dagen door de regel dat ontwerp aanvragen alleen op maandag oppakt, en 1,1 dag rij die groeit door onvolledige aanvragen die op ontbrekende gegevens wachten. De ontwerpmanager zegt: “planners voeren onvolledige gegevens in, dat is hun fout.” Je scope is het aanvraagproces van familie A. De sponsor is het hoofd van de eenheid, die de regel twee jaar geleden invoerde.",
            "ask": "Wat neem je mee naar de fasepoort, en met wie praat je in welke volgorde?",
            "reveal": "Twee oorzaken, niet één: de maandagregel is 2,5 van de 3,6 dagen (69%), de rij door onvolledige aanvragen 1,1 dag (31%). De tweede ligt binnen je scope: pas het formulier en de controle bij binnenkomst aan, zodat een aanvraag zonder tekening niet doorgaat. De regel is van de sponsor.\n\nVolgorde: eerst de ontwerpmanager onder vier ogen, met de getallen en de vraag wat zijn team nodig heeft. Dan de sponsor vóór de fasepoort, onder vier ogen, met drie opties: de regel wijzigen naar dagelijks oppakken, volledige aanvragen dagelijks overdragen naast de regel, of 2,5 dagen accepteren en in de businesscase zetten. Schrijf niet “planners voeren onvolledige gegevens in” maar “het formulier laat een aanvraag zonder tekening door”."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "accept",
          "title": "Wat je laat staan",
          "teach": [
            "Niet elke oorzaak buiten de scope pak je aan. Een wettelijke regel, zoals de termijn die de gemeente voor een vergunning hanteert, blijft. Dan plan je eromheen: je vraagt de vergunning eerder aan en laat de termijn eerlijk zien in de doorlooptijd.",
            "Vragen van een senior bij elke oorzaak buiten de scope: wie is eigenaar? Wat laten de data zien en hoe zeker zijn we? Wat kunnen we binnen onze scope doen dat de uitkomst toch beweegt? Wat verliest de sponsor als we het zeggen? Is het beleid er met reden, bijvoorbeeld een regel van de toezichthouder?"
          ],
          "why": [
            "Een wet verander je niet met een project. Je kunt wel de gevolgen verkleinen door vroeger te beginnen en de wachttijd mee te nemen in de planning.",
            "Deze vragen scheiden wat je kunt veranderen van wat je moet accepteren. Zo besteed je je tijd aan oorzaken die je echt kunt aanpakken."
          ],
          "simpler": [
            "Denk aan een rivier waar je geen brug over mag bouwen. De rivier blijft, dus plan je de route eromheen en reken je de omweg mee in je reistijd. Doe je dat niet, dan kom je steeds te laat.",
            "Denk aan een pakketdienst die in de buurt de bezorgtijden niet kan veranderen. Je bestelt eerder en houdt rekening met de levertijd, in plaats van te klagen dat het te lang duurt."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dit is een menselijke fout. Train de mensen en het is opgelost.”",
      "recall": [
        {
          "q": "Je hebt bewezen dat een regel van de sponsor zelf 2,5 dag vertraging geeft: nieuwe aanvragen gaan maar één keer per week naar ontwerp. Binnenkort presenteer je je onderzoek aan de stuurgroep. Hoe breng je dit het beste?",
          "kind": "best",
          "options": [
            "In de stuurgroep, samen met de andere uitkomsten, zodat iedereen tegelijk hetzelfde hoort",
            "Niet: je laat de regel buiten het rapport, want de sponsor heeft hem zelf ingevoerd",
            "Vooraf onder vier ogen aan de sponsor, met het bewijs en drie mogelijke oplossingen met kosten",
            "Via de ontwerpmanager, die er het meeste last van heeft en het de sponsor zelf kan vertellen"
          ],
          "answer": "Vooraf onder vier ogen aan de sponsor, met het bewijs en drie mogelijke oplossingen met kosten",
          "close": "In de stuurgroep, samen met de andere uitkomsten, zodat iedereen tegelijk hetzelfde hoort",
          "why": "Onder vier ogen kan de sponsor zijn eigen regel aanpassen zonder gezichtsverlies. Meteen in de stuurgroep is ook eerlijk, en beter als de sponsor zelf vraagt om alles daar te bespreken of als die groep over de regel beslist."
        },
        {
          "q": "Klanten sturen vaak een bestelling terug. In het rapport staat “menselijke fout” als grootste oorzaak, met 38%. Je wilt weten wat je kunt veranderen. Wat vraag je als eerste?",
          "options": [
            "Welke medewerkers de meeste fouten maken, zodat iemand ze kan coachen",
            "Hoeveel fouten per medewerker we goed vinden, zodat er een doel is",
            "Of de training nog klopt, want wie fouten maakt, weet blijkbaar te weinig",
            "Waardoor het makkelijk misgaat: door het formulier, het scherm of de haast"
          ],
          "answer": "Waardoor het makkelijk misgaat: door het formulier, het scherm of de haast",
          "why": "“Menselijke fout” zegt dat er iets misging, maar niet waardoor. Aan een onduidelijk formulier of te veel haast kun je iets doen, en dat helpt ook de volgende collega. Coachen, trainen of een maximum per persoon laat zo’n formulier zoals het is."
        },
        {
          "q": "Je team vroeg vijf keer “waarom?” en kwam uit op: aanvragen zijn te laat door te weinig planners. Maar ook in weken waarin er genoeg planners zijn, komen aanvragen te laat. Wat leid je daaruit af?",
          "options": [
            "De cijfers kloppen niet, want ze spreken het onderzoek van het team tegen",
            "Het team is te vroeg gestopt en moet nog een keer “waarom?” vragen",
            "Het aantal planners doet er niet toe en kan van de lijst met oorzaken",
            "Er speelt nog minstens één andere oorzaak mee, die het team heeft gemist"
          ],
          "answer": "Er speelt nog minstens één andere oorzaak mee, die het team heeft gemist",
          "why": "Als aanvragen ook met genoeg planners te laat zijn, is er meer aan de hand. Te weinig planners kan nog steeds meespelen, dus schrappen gaat te ver. Vaak werken meerdere oorzaken samen, en vijf keer “waarom?” volgt er maar één."
        },
        {
          "q": "Klanten wachten lang op hun aansluiting, voor een deel doordat de gemeente wettelijk 12 werkdagen heeft om een vergunning te geven. Dat kan jouw project niet veranderen. Wat doe je ermee?",
          "options": [
            "Je vraagt de vergunning eerder in het proces aan en laat de 12 dagen in je cijfers zien",
            "Je laat de vergunning uit je rapport, want het project kan er niets aan doen",
            "Je breidt het project uit naar de gemeente, zodat je de termijn zelf kunt aanpakken",
            "Je maakt een kortere termijn bij de gemeente een doel van je project"
          ],
          "answer": "Je vraagt de vergunning eerder in het proces aan en laat de 12 dagen in je cijfers zien",
          "why": "De termijn ligt vast, maar wanneer je de vergunning aanvraagt niet. Zo gaan de 12 dagen lopen terwijl er ander werk gebeurt. Weglaten maakt je rapport oneerlijk, en de andere twee beloven iets waar je project niet over gaat."
        }
      ],
      "practice": [
        {
          "q": "Je hebt de oorzaak van een probleem gevonden, maar die ligt bij een afdeling waar jouw project niet over gaat. Wat doe je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De oorzaak uit je rapport laten, want je project kan er niets aan doen",
            "Het bewijs eerst onder vier ogen laten zien aan het hoofd van die afdeling",
            "Daarna met je sponsor praten, met een paar opties en wat ze kosten",
            "Intussen doorwerken aan de oorzaken waar je project wel over gaat",
            "Je project stilletjes uitbreiden, zodat je de oorzaak zelf kunt aanpakken"
          ],
          "answers": [
            "Het bewijs eerst onder vier ogen laten zien aan het hoofd van die afdeling",
            "Daarna met je sponsor praten, met een paar opties en wat ze kosten",
            "Intussen doorwerken aan de oorzaken waar je project wel over gaat"
          ],
          "why": "Het hoofd van die afdeling hoort het als eerste, daarna kan de sponsor kiezen, en jouw eigen werk loopt door. De oorzaak weglaten of je project stilletjes uitbreiden verbergt iets voor de mensen die op je rapport vertrouwen."
        },
        {
          "q": "Er zijn verkeerde bestellingen verstuurd en je team zoekt uit hoe dat kon gebeuren. Een collega gebruikt vier begrippen die je niet kent. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Menselijke fout",
              "Een beschrijving waarbij het zoeken vaak te vroeg stopt"
            ],
            [
              "Just culture",
              "Vragen wat het misgaan zo makkelijk maakte, in plaats van wie het deed"
            ],
            [
              "Bijdragende oorzaken",
              "Dingen die elk een deel verklaren en het samen lieten misgaan"
            ],
            [
              "Systeem",
              "De regels, indeling en middelen waarmee mensen moeten werken"
            ]
          ],
          "why": "Schrijf je “menselijke fout” op, dan lijkt je onderzoek klaar terwijl je nog niets kunt veranderen. Met just culture durven mensen te vertellen wat er gebeurde. Zo vind je de bijdragende oorzaken, en die zitten vaak in het systeem, waar het management over gaat."
        }
      ],
      "situation": {
        "scene": "Je analyse toont dat de regel die het hoofd van de eenheid twee jaar geleden invoerde (ontwerp pakt aanvragen alleen op maandag op), 2,5 van de 3,6 dagen wachten veroorzaakt. Dat hoofd is je sponsor. De fasepoort is volgende week.",
        "ask": "Wat zeg je tegen de sponsor, en wanneer?",
        "model": "“Ik wil je vóór donderdag iets laten zien, onder vier ogen. De regel kost 2,5 dagen voor familie A; ik heb de getallen. Er zijn drie opties: de regel aanpassen naar dagelijks, volledige aanvragen er dagelijks naast overdragen, of het accepteren en in de businesscase zetten. Wat past bij wat je wilt bereiken?”",
        "rubric": [
          "Kiest het moment en de plek zelf, vóór de fasepoort",
          "Brengt het getal en drie opties met de sponsor",
          "Vraagt wat de sponsor wil bereiken"
        ],
        "pushback": {
          "lines": [
            "“Die regel is er met een reden. Je valt mijn beleid aan.”",
            "“Laat dit uit het rapport. We lossen het zelf op.”"
          ],
          "model": "“Dat de regel een reden heeft, geloof ik, en die wil ik horen. Ik val het beleid niet aan, ik toon wat het kost. Uit het rapport laten kan ik niet, want de fasepoort tekent voor wat we weten. Wel kunnen we samen bepalen hoe we het brengen.”",
          "rubric": [
            "Vraagt naar de reden van de regel",
            "Scheidt het beleid van wat het kost",
            "Blijft eerlijk en biedt samen formuleren aan"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een oorzaak die bij de sponsor ligt bij de fasepoort brengt zonder de sponsor te verliezen.",
      "terms": [
        {
          "term": "Systeem",
          "def": "Onderdelen die samenwerken, zoals software; in kwaliteitswerk ook het geheel van beleid, indeling en middelen waarin mensen werken, dat het management beheert."
        },
        {
          "term": "Bijdragende oorzaken",
          "def": "Meerdere oorzaken die samen het probleem veroorzaken, zodat het oplossen van één niet genoeg is."
        },
        {
          "term": "Just culture",
          "def": "Een aanpak waarin je vraagt wat een fout waarschijnlijk maakte, en niet wie haar maakte, zodat mensen feiten blijven delen."
        }
      ]
    },
    {
      "id": "pm.analyse.pareto",
      "gist": "Een paretodiagram sorteert de categorieën van groot naar klein en telt de aandelen op, zodat je ziet waar het grootste deel van het probleem zit.",
      "title": "Het paretodiagram lezen",
      "pre": [
        {
          "q": "Een team telde bij 200 te late aanvragen de reden: 68, 54, 30, 22, 12, 8 en 6 stuks voor zeven redenen. Welke grafiek laat in één oogopslag zien waar het meeste van het probleem zit?",
          "options": [
            "Een lijngrafiek van het aantal te late aanvragen per week",
            "Een taartdiagram van de zeven redenen, met het percentage in de punten",
            "Een paretodiagram: staven van groot naar klein met een opgetelde lijn",
            "Een spreidingsdiagram van reden tegen doorlooptijd"
          ],
          "answer": "Een paretodiagram: staven van groot naar klein met een opgetelde lijn",
          "why": "Gesorteerde staven met een opgetelde lijn tonen direct waar het grootste deel zit. Een taart laat de aandelen zien maar geen volgorde of opgetelde lijn, en een lijn per week of een spreidingsdiagram beantwoorden een andere vraag."
        }
      ],
      "parts": [
        {
          "id": "chart",
          "title": "Wat een pareto laat zien",
          "teach": [
            "Bij 200 te late aanvragen is bij elke aanvraag de reden genoteerd. Welke reden pak je eerst aan? Een paretodiagram laat dat in één oogopslag zien. In DMAIC hoort het bij Analyse: het neemt de tellingen uit Measure en toont waar het grootste deel van het probleem zit.",
            "Het is een staafdiagram met de staven van groot naar klein. Daarbovenop loopt een lijn die de aandelen optelt, op een rechteras van 0 tot 100%. De staven geven het aantal per categorie, hier per reden. De lijn geeft het opgetelde percentage, van links naar rechts."
          ],
          "why": [
            "Wie de redenen sorteert, ziet de grote meteen en hoeft niet in een lijst te zoeken. De volgorde doet het werk: de grootste staaf staat vooraan.",
            "Door de aandelen op te tellen zie je niet alleen hoe groot een staaf is, maar ook hoeveel van het hele probleem je gedekt hebt na twee, drie of vier staven."
          ],
          "simpler": [
            "Denk aan een stapel was die je sorteert op kleur. De grote hoop wit ligt vooraan, de kleine hoopjes erachter. Je ziet in één blik waar de meeste was zit, zonder elk stuk te tellen.",
            "Denk aan een spaarpot waar je elke dag een bedrag in doet. Elke dag is een staaf, de stand van de pot is de lijn die steeds hoger komt. Je ziet hoeveel er al in zit, niet alleen wat vandaag erbij kwam."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "build",
          "title": "Optellen tot 100%",
          "teach": [
            "Zo bouw je de lijn. Tel per reden, sorteer van groot naar klein en zet “overig” achteraan. Onvolledige gegevens staat met 68 van de 200 vooraan: dat is 34%. Voor de volgende staaf tel je de aantallen bij elkaar op en deel je door 200. De lijn eindigt altijd op 100%.",
            "Elke staaf is kleiner dan de vorige, want ze staan van groot naar klein. De lijn stijgt dus snel bij de eerste staven en met steeds kleinere stappen daarna. Lees je de lijn bij een staaf af, dan weet je hoeveel van het hele probleem je tot en met die staaf hebt gedekt."
          ],
          "why": [
            "De lijn is een lopend totaal: elke staaf telt zijn eigen aandeel op bij de aandelen ervoor. De staven samen zijn alle registraties, dus het totaal komt op 100% uit.",
            "Omdat de staven afnemen, voegt elke volgende staaf minder toe aan het totaal. Daardoor stijgt de lijn in steeds kleinere stappen."
          ],
          "simpler": [
            "Denk aan een taart die je in stukken snijdt. De eerste punt is het grootste stuk, daarna volgen steeds kleinere stukken. Eet je ze op van groot naar klein, dan weet je na elk stuk hoeveel van de taart al op is.",
            "Denk aan een vrachtwagen die je leeghaalt, met de grote dozen eerst. De eerste dozen halen veel lading weg, de laatste bijna niets meer. Het uitgeladen deel groeit dus snel en daarna steeds langzamer."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vital",
          "title": "De vitale weinigen",
          "teach": [
            "Bij de 200 aanvragen veroorzaken drie van de zeven redenen samen 76% van het probleem. Juran noemde de weinige categorieën die het meeste verlies veroorzaken “de vitale weinigen” (the vital few) en de rest de triviale velen. De naam komt van Pareto, die zag dat ongeveer 80% van het land in Italië van 20% van de eigenaren was.",
            "De 80/20-regel is een vuistregel, geen wet: soms maken twee categorieën 90%, soms vijf maar 60%. Je kiest de vitale weinigen dus op wat de data laten zien, niet op een vast percentage."
          ],
          "why": [
            "Oorzaken werken los van elkaar en verschillen in omvang: de ene raakt elke aanvraag, de andere maar een paar. Gesorteerd staan de oorzaken die veel gevallen raken vooraan, dus een paar staven dragen het meeste verlies.",
            "De verdeling hangt af van het proces dat je meet. Daarom is er geen vast getal dat voor elk probleem geldt: de data zelf laten zien waar de grens ligt."
          ],
          "simpler": [
            "Denk aan een winkel waar een handvol klanten het grootste deel van de omzet brengt. Wie die weinige goed kent, bereikt het meeste met het minste werk. De vele kleine klanten tellen samen mee, maar los bijna niet.",
            "Denk aan een tuin vol onkruid, waar een paar soorten de meeste grond bedekken. Je begint bij die soorten. Of het er twee of vijf zijn, hangt af van de tuin, niet van een regel."
          ],
          "example": {
            "kind": "worked",
            "text": "Je bekijkt het logboek van de planners: bij 200 te late aanvragen van familie A is de reden genoteerd. Je telt, sorteert en telt op: 68, 122, 152, 174, 186, 194 en 200. Als percentage: 34%, 61%, 76%, 87%, 93%, 97% en 100%.\n\nJe leest: drie van de zeven redenen veroorzaken 76% van de te late aanvragen. Die drie zijn de vitale weinigen voor Analyse. De overige vier samen zijn 24%. Je weet nu waar je moet zoeken, maar niet waarom: dat vraagt de volgende stap."
          },
          "model": {
            "id": "pm.analyse.pareto.vital",
            "after": "example"
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "knee",
          "title": "De knik en de grenzen",
          "teach": [
            "Lees de knik: het punt waar de lijn afvlakt. Hier staat de lijn na twee staven op 61% en na drie op 76%, daarna voegt een staaf minder dan 12 procentpunt toe. De knik zit dus rond de derde en vierde staaf. Daar stop je met kiezen, en je zegt erbij waarom.",
            "Wat het diagram niet zegt. Aantal is niet belang: een staaf van weinig dure gevallen kan zwaarder wegen dan een lange staaf kleine. Het zegt waar het probleem zit, niet waarom. En een vlak diagram, zonder duidelijke knik, zegt dat er geen vitale weinigen zijn."
          ],
          "why": [
            "De lijn stijgt steil zolang de staven groot zijn en vlakt af zodra ze klein worden. Het afvlakpunt is dus de plek waar extra werk steeds minder oplevert.",
            "Een telling kijkt naar hoe vaak iets gebeurt, niet naar wat het kost of waarom het gebeurt. Daarvoor heb je andere gegevens of een volgende stap nodig."
          ],
          "simpler": [
            "Denk aan een bad dat je vult met een kraan die langzaam dichtdraait. Eerst stijgt het water snel, later voegt een minuut nauwelijks een centimeter toe. Waar het afvlakt, levert langer wachten weinig op.",
            "Denk aan een lijst van gestolen spullen, geteld op aantal. Er staan veel fietsbellen bovenaan, maar één gestolen auto kost meer. De lijst zegt wat vaak gebeurt, niet wat het zwaarst weegt."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het zijn allemaal losse oorzaken. Alles is even belangrijk.”",
      "recall": [
        {
          "q": "Van 150 mislukte huisbezoeken is de reden geteld: 51, 45, 27, 15, 8 en 4 keer. In een paretodiagram zijn dat staven van groot naar klein, met een lijn die hun aandeel optelt. Op welk percentage staat de lijn bij de derde staaf?",
          "options": [
            "18%",
            "64%",
            "82%",
            "92%"
          ],
          "answer": "82%",
          "why": "51 + 45 + 27 = 123 en 123 ÷ 150 = 82%. 18% is de derde staaf alleen, 64% stopt bij de tweede staaf en bij 92% tel je de vierde staaf mee.",
          "hint": "De lijn is een lopend totaal, gelezen als deel van alle gevallen."
        },
        {
          "q": "Een paretodiagram toont waarom aanvragen te laat zijn: een staaf per reden, van groot naar klein. Boven de staven loopt een lijn omhoog. Wat lees je op die lijn af?",
          "hint": "Stel je de grafiek voor en volg de lijn tot het einde. Waar komt hij uit?",
          "options": [
            "Of een reden de laatste weken vaker of juist minder vaak voorkomt",
            "Welk deel van het totaal de staven tot dat punt samen zijn",
            "Hoeveel aanvragen er gemiddeld bij een reden horen",
            "Welk aantal je per reden als doel hebt afgesproken"
          ],
          "answer": "Welk deel van het totaal de staven tot dat punt samen zijn",
          "why": "De lijn begint bij het aandeel van de eerste staaf en telt er steeds een bij, tot 100%. Zo zie je hoeveel je oplost als je de eerste twee of drie redenen aanpakt. Of het beter gaat door de tijd, zie je pas in een lijngrafiek per week."
        },
        {
          "q": "Kwaliteitsdenker Juran gaf een tip voor problemen met veel oorzaken: begin bij “de vitale weinigen”. Welke oorzaken bedoelde hij daarmee?",
          "hint": "Juran zette ze tegenover de “useful many”. Waarop kan hij die twee hebben gescheiden?",
          "options": [
            "De paar oorzaken die samen het grootste deel van het probleem geven",
            "De paar oorzaken die je met weinig tijd en geld kunt wegnemen",
            "De oorzaken die in een grafiek boven de grens van 80% uitkomen",
            "De oorzaken waar klanten het vaakst over komen klagen"
          ],
          "answer": "De paar oorzaken die samen het grootste deel van het probleem geven",
          "why": "Vaak zorgen een paar oorzaken voor het meeste verlies. Pak je die aan, dan los je met weinig werk veel op. Goedkope oorzaken of veel klachten zijn ook goed om te weten, maar zeggen niet hoe groot het aandeel is. Een vaste grens van 80% hoort er niet bij."
        },
        {
          "q": "Een paretodiagram toont zeven oorzaken, van groot naar klein. De lijn erboven telt hun aandeel op: 34, 61, 76, 87, 93, 97 en 100%. Na de zogeheten knik voegt een volgende oorzaak nog maar weinig toe. Waar zit de knik hier?",
          "options": [
            "Bij de tweede staaf, waar de lijn voor het eerst boven de 50% komt",
            "Bij de eerste staaf, want die is het grootst",
            "Bij de laatste staaf, want daar komt de lijn op 100%",
            "Rond de derde en vierde staaf, waar de lijn 76% en 87% passeert"
          ],
          "answer": "Rond de derde en vierde staaf, waar de lijn 76% en 87% passeert",
          "why": "Tot 76 en 87% maakt de lijn grote stappen, daarna kleine: 6, 4 en 3. Daar zit de knik. Wat links ervan staat, is samen het grootste deel van het probleem en pak je als eerste aan. Bij 50% stijgt de lijn nog steil."
        }
      ],
      "practice": [
        {
          "q": "Een grafiek toont hoe vaak elke reden voor een te late aanvraag voorkomt: staven van groot naar klein, met een lijn die hun aandeel optelt (een paretodiagram). Wat kun je er direct uit aflezen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Waarom één reden zo vaak voorkomt",
            "Welke reden het bedrijf het meeste geld kost",
            "Of het probleem de laatste weken kleiner wordt",
            "Welke paar redenen samen het grootste deel van het probleem zijn",
            "Welke reden bovenaan staat, en welke daarna komt"
          ],
          "answers": [
            "Welke paar redenen samen het grootste deel van het probleem zijn",
            "Welke reden bovenaan staat, en welke daarna komt"
          ],
          "why": "De staven zijn aantallen, dus je ziet wat vaak voorkomt en hoeveel dat samen is. Waardoor een reden zo vaak voorkomt, wat hij kost en of het beter gaat, staat er niet in. Daarvoor moet je bij het werk gaan kijken, bedragen verzamelen of per week tellen."
        },
        {
          "q": "Een paretodiagram toont oorzaken als staven, van groot naar klein, met een lijn die hun aandeel optelt. Hoe kies je daarmee welke oorzaken je aanpakt? Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "Kijk welke staven het grootst zijn",
            "Lees op de lijn af hoeveel die grote staven samen zijn",
            "Volg de lijn vanaf daar tot het punt waar hij bijna vlak wordt",
            "Kies de staven die vóór dat punt staan"
          ],
          "why": "Een percentage op de lijn zegt pas iets als je weet welke staven erin zitten. Vanaf daar zoek je de knik: het punt waar een volgende staaf nog maar weinig toevoegt. Zonder die knik weet je niet bij welke oorzaak je kunt stoppen."
        }
      ],
      "situation": {
        "scene": "Je laat de planners het paretodiagram van de 200 te late aanvragen zien. Een planner zegt: “Dat zijn zeven losse oorzaken. We moeten ze allemaal oplossen, anders blijft het probleem.”",
        "ask": "Wat zeg je?",
        "model": "“Zeven oorzaken, ja, maar ze wegen niet evenveel. Drie samen zijn 76% van de te late aanvragen. Als we die drie aanpakken, verdwijnt het grootste deel. De rest bewaren we op een lijst voor later. We hebben maar drie weken, en zo zetten we ze daar in waar het het meeste oplevert.”",
        "rubric": [
          "Erkent dat er zeven zijn",
          "Noemt het gewicht: drie samen 76%",
          "Koppelt het aan beperkte tijd"
        ],
        "pushback": {
          "lines": [
            "“Maar de overige 24% blijft dan liggen. Is dat niet slordig?”",
            "“Mijn oorzaak staat niet bij de eerste drie. Dus mijn werk telt niet mee.”"
          ],
          "model": "“Het blijft op de lijst, niet in de prullenbak: als de drie zijn aangepakt, tellen we opnieuw en kijken we wat bovenaan komt. Jouw oorzaak telt mee; ze is nu kleiner dan de eerste drie, en daarom pakken we haar later aan.”",
          "rubric": [
            "Houdt de rest zichtbaar op een lijst",
            "Belooft opnieuw tellen",
            "Neemt het gevoel van de planner serieus"
          ]
        }
      },
      "sayIt": "Leg een planner in 60 seconden uit hoe je in een paretodiagram de vitale weinigen vindt en waarom je niet alles tegelijk oplost.",
      "terms": [
        {
          "term": "Paretodiagram",
          "def": "Een staafdiagram met de categorieën van groot naar klein en een lijn die de aandelen optelt."
        },
        {
          "term": "Vitale weinigen",
          "def": "De weinige categorieën die samen het grootste deel van het verlies veroorzaken (Juran)."
        },
        {
          "term": "80/20-regel",
          "def": "De vuistregel dat ongeveer 80% van het effect uit 20% van de oorzaken komt; geen wet."
        }
      ]
    },
    {
      "id": "pm.analyse.split",
      "gist": "Een pareto bouw je uit het dataplan: categorieën vastleggen, tellen, sorteren, optellen, daarna uitsplitsen naar de factoren uit Measure.",
      "title": "Een pareto maken en uitsplitsen",
      "pre": [
        {
          "q": "In een lijst van 200 te late aanvragen schreven collega’s de reden in hun eigen woorden op. Jij wilt een grafiek met een staaf per soort reden. Wat doe je eerst?",
          "options": [
            "De lijst op tekst sorteren en de tekst die het vaakst voorkomt als eerste staaf nemen",
            "Een lijst met soorten redenen vastleggen en elke aanvraag bij één soort indelen",
            "Per opgeschreven reden een percentage uitrekenen en die percentages optellen",
            "De aanvragen per regio verdelen en kijken welke regio het slechtst scoort"
          ],
          "answer": "Een lijst met soorten redenen vastleggen en elke aanvraag bij één soort indelen",
          "why": "“Tekening mist” en “geen tekening bij aanvraag” zijn dezelfde reden, maar een computer telt ze als twee. Pas als elke aanvraag bij één soort hoort, kun je tellen en sorteren. Per regio kijken is een goede volgende stap."
        }
      ],
      "parts": [
        {
          "id": "categories",
          "title": "Categorieën bepalen",
          "teach": [
            "Je hebt 200 records van te late aanvragen en bij elk staat de reden in vrije tekst. Zo kun je nog niet tellen. Leg eerst de categorieën vast: elk record hoort bij precies één, ze overlappen niet en “overig” blijft klein. Pas dan tel je, met een turflijst (een lijst waarop je per categorie streepjes zet) of uit het systeem.",
            "Bij vrije tekst lees je eerst een steekproef van 30 records en bouw je de categorieën uit wat je ziet. Deel daarna in. Laat een tweede persoon tien records indelen om te controleren dat jullie het eens zijn. Zo kan iemand anders je pareto narekenen."
          ],
          "why": [
            "Wie tegelijk telt en categorieën bedenkt, telt hetzelfde record soms onder twee namen. Eerst vaste categorieën zorgen dat elk record één keer meetelt.",
            "Een indeling die maar één persoon begrijpt, geeft bij een ander een ander resultaat. Een tweede indeler laat zien of de categorieën echt duidelijk zijn."
          ],
          "simpler": [
            "Denk aan een kast waarin je sokken, shirts en broeken sorteert. Je bepaalt eerst de laden en legt dan alles in één lade. Zonder vaste laden ligt een sok soms bij de shirts en soms bij de broeken, en klopt je telling niet.",
            "Denk aan twee juryleden die dezelfde oefeningen beoordelen. Geven ze bijna dezelfde cijfers, dan is de beoordelingslijst duidelijk. Lopen de cijfers uiteen, dan moet de lijst scherper."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "build",
          "title": "Tellen, sorteren, optellen",
          "teach": [
            "Sorteer van groot naar klein, met “overig” altijd laatst, ook als de telling groter is dan die van een kleine categorie. Overig is geen oorzaak maar een restgroep. Midden tussen de staven zou ze op één echte oorzaak lijken.",
            "Bereken per staaf het cumulatief percentage, dus het opgetelde: 68 van 200 is 34%, met 54 erbij is dat 122 of 61%, met 30 erbij 152 of 76%. Kies de vitale weinigen waar de lijn afbuigt, rond 70 tot 80%, en zeg erbij waarom je daar stopt."
          ],
          "why": [
            "Een restgroep die tussen de oorzaken staat, trekt de aandacht en wordt als oorzaak gelezen. Achteraan blijft duidelijk dat het een verzameling is.",
            "Je deelt door het totaal, zodat elk percentage zegt hoeveel van het hele probleem de staven tot dan toe dekken. Waar de lijn afbuigt, voegt een staaf weinig meer toe."
          ],
          "simpler": [
            "Denk aan een bak met losse spullen aan het eind van een opruimdag. Die bak zet je niet tussen de nette dozen met een duidelijk etiket, want dan lijkt hij er een van de soort. Hij staat achteraan, als bak met de rest.",
            "Denk aan de tussenstand van een bekerrace. Na de eerste rondes zijn al veel deelnemers gepasseerd, daarna druppelen er steeds minder binnen. Waar de stand afvlakt, kies je je grens."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "stratify",
          "title": "Uitsplitsen",
          "teach": [
            "Daarna splits je uit. Stratificeren is de gegevens opdelen naar een factor, om te zien of het probleem zich ophoopt in één groep. Gebruik de factoren die je in Measure verzamelde: dienst, regio, aanvraagtype, kanaal. Van de 68 onvolledige aanvragen komen er 50 (74%) via papier of e-mail, terwijl dat kanaal 40% van alle aanvragen is. Dat is een ophoping.",
            "Een ophoping is een aanwijzing, geen bewijs: ze wijst waar je verder zoekt. Staan de factoren niet in het dataplan van Measure, dan kun je niet uitsplitsen. Zijn er te weinig records per groep, dan zegt een uitsplitsing niets. Zet bij een grafiek altijd de bron en de periode: zonder die twee is hij niet na te lopen."
          ],
          "why": [
            "Draagt één groep veel meer bij dan haar aandeel in het werk, dan werkt daar iets anders dan elders. In dat verschil kan een oorzaak zitten.",
            "Een klein aantal records kan door toeval een ophoping tonen. En een grafiek zonder bron of periode kun je niet controleren of herhalen."
          ],
          "simpler": [
            "Denk aan een school waar veel kinderen te laat komen. Splits je de lijst naar buurt en blijkt dat de meeste uit één dorp komen, dan weet je waar je moet kijken, bijvoorbeeld bij de bus. Dat is nog geen bewijs, wel een spoor.",
            "Denk aan een weerbericht zonder datum of plek. Je kunt het niet nalopen en dus ook niet vertrouwen. Pas met bron en periode kan iemand anders controleren of het klopt."
          ],
          "pictures": [
            {
              "id": "pm.analyse.split.pareto",
              "alt": "Tabel van de pareto van 200 te late aanvragen: per reden het aantal en het opgetelde percentage, van 34% tot 100%."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Je bouwt de pareto uit het logboek van 200 te late aanvragen van familie A. Categorieën: onvolledige gegevens 68, ontwerpcapaciteit 54, vergunning gemeente 30, planning monteurs 22, offerte herzien 12, klant reageert traag 8, overig 6. Totaal 200.\n\nOpgeteld: 34%, 61%, 76%, 87%, 93%, 97%, 100%. De vitale weinigen zijn de eerste drie, 76%. Je splitst de grootste staaf op kanaal: 50 van de 68 onvolledige aanvragen komen via papier of e-mail, 74% terwijl dat kanaal 40% van de aanvragen is. Je noteert de bron (planningslogboek) en de periode (zes maanden)."
          },
          "ask": [
            "r1",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We hebben de cijfers al, het scheelt gewoon een paar procent per regio.”",
      "recall": [
        {
          "q": "Een team telde waarom 250 aanvragen zijn afgewezen: overig 25, verkeerd tarief 15, tekening ontbreekt 110, verkeerd adres 20, niet ondertekend 80. Een paretodiagram zet die staven in de juiste volgorde en telt hun aandeel op met een lijn. Waar staat die na de derde staaf?",
          "options": [
            "60%",
            "84%",
            "86%",
            "93%"
          ],
          "answer": "84%",
          "why": "De staven gaan van groot naar klein, met “overig” achteraan, omdat dat geen echte reden is: 110, 80, 20, 15, 25. De eerste drie zijn samen 210 van de 250: 84%. Bij 86% zette je “overig” als derde, bij 60% telde je de rij in de vraag op en bij 93% telde “overig” niet mee in het totaal.",
          "hint": "Bedenk in welke volgorde de staven komen voordat je iets optelt."
        },
        {
          "q": "Bij 30 offertes ontbreken gegevens over de locatie. Daarvan komen er 24 uit regio Noord, terwijl Noord een kwart van de aanvragen instuurt. Wat is een goede conclusie?",
          "options": [
            "Noord is de oorzaak, dus de medewerkers daar hebben extra training nodig",
            "Met 24 offertes weet je te weinig om nu al naar Noord te gaan kijken",
            "In Noord gaat het opvallend vaak mis, dus kijk wat ze daar anders doen",
            "De telling klopt niet, want een kwart van de aanvragen kan geen 80% geven"
          ],
          "answer": "In Noord gaat het opvallend vaak mis, dus kijk wat ze daar anders doen",
          "why": "24 van de 30 is 80%, en je zou rond de 25% verwachten. Zo’n ophoping wijst aan waar je moet zoeken. Waardoor het daar misgaat, weet je nog niet: misschien gebruikt Noord een ander formulier. Meteen trainen is dus te vroeg."
        },
        {
          "q": "Je maakt een grafiek van redenen waarom aanvragen te laat zijn, met de staven van groot naar klein. “Overig” telt 25 gevallen, meer dan sommige andere redenen. Toch zet je die staaf achteraan. Waarom?",
          "options": [
            "De opgetelde percentages komen anders aan het eind niet op 100% uit",
            "Het is een bak met losse gevallen, die tussen de andere staven één reden lijkt",
            "In “overig” zitten gevallen die niet de moeite waard zijn om te tellen",
            "Een grafiek loopt van belangrijk naar onbelangrijk, en “overig” is onbelangrijk"
          ],
          "answer": "Het is een bak met losse gevallen, die tussen de andere staven één reden lijkt",
          "why": "Aan “overig” kun je niets oplossen, want er zitten heel verschillende gevallen in. Midden in de grafiek denkt de lezer dat het één reden is die je kunt aanpakken. Onbelangrijk is het niet: wordt de staaf groot, lees de gevallen dan en geef ze een naam."
        },
        {
          "q": "Bij 200 te late aanvragen heeft iemand in eigen woorden opgeschreven waarom ze te laat waren. Je wilt een grafiek van de redenen maken, maar er zijn nog geen vaste groepen. Hoe pak je dat aan?",
          "options": [
            "Eerst alle redenen tellen, daarna groepen bedenken en een collega laten controleren",
            "De meest ervaren planner de redenen laten indelen, want die kent het werk",
            "De woorden tellen die het vaakst voorkomen en een staaf per woord maken",
            "Een deel lezen en groepen maken, alles indelen, een collega laten controleren en dan tellen"
          ],
          "answer": "Een deel lezen en groepen maken, alles indelen, een collega laten controleren en dan tellen",
          "why": "Groepen die uit de teksten zelf komen en door een tweede persoon zijn gecontroleerd, kan iedereen nalopen. Tellen zonder groepen kan niet, en losse woorden zeggen weinig: “te laat” staat overal. Eén planner geeft één mening."
        }
      ],
      "practice": [
        {
          "q": "Bij 200 te late aanvragen staat de reden in de eigen woorden van collega’s. Jij telt de redenen en maakt er een grafiek van. Hoe zorg je dat anderen je telling kunnen vertrouwen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een deel van de redenen lezen en op basis daarvan groepen maken",
            "“Overig” vooraan zetten als dat de grootste staaf is",
            "Een collega tien aanvragen laten indelen en jullie keuzes vergelijken",
            "Bij de grafiek zetten waar de gegevens vandaan komen en uit welke periode",
            "De woorden tellen die het vaakst voorkomen en per woord een staaf maken"
          ],
          "answers": [
            "Een deel van de redenen lezen en op basis daarvan groepen maken",
            "Een collega tien aanvragen laten indelen en jullie keuzes vergelijken",
            "Bij de grafiek zetten waar de gegevens vandaan komen en uit welke periode"
          ],
          "why": "Groepen die uit de teksten zelf komen, passen bij wat er echt gebeurde. Kiest een collega dezelfde groepen, dan zijn ze duidelijk. Met bron en periode kan iemand het natellen. Losse woorden tellen misleidt: “te laat” staat overal in, maar is geen reden."
        },
        {
          "q": "Met een collega tel je waarom aanvragen te laat zijn, en jullie maken er een grafiek van. Koppel elk begrip dat zij gebruikt aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Uitsplitsen",
              "De gegevens opdelen, bijvoorbeeld per regio"
            ],
            [
              "Turflijst",
              "Een blad waarop je per reden streepjes zet"
            ],
            [
              "Cumulatief percentage",
              "Hoeveel de eerste paar staven samen van het totaal zijn"
            ],
            [
              "Ophoping",
              "Een groep waar het veel vaker misgaat dan je zou verwachten"
            ]
          ],
          "why": "Met een turflijst houd je bij hoe vaak iets voorkomt. Daarna splits je uit, en dan valt een ophoping op: daar ga je kijken. Het cumulatieve percentage vertelt hoeveel je oplost als je de grootste redenen aanpakt."
        }
      ],
      "situation": {
        "scene": "Je laat de pareto van 200 records zien. De ontwerpmanager zegt: “Dit is gebaseerd op het logboek van de planners, en die schrijven op wat hen uitkomt. Ik vertrouw het niet.”",
        "ask": "Wat zeg je?",
        "model": "“Terecht dat u het vraagt. Ik laat de bron en de categorieën zien, en een tweede persoon heeft tien records los ingedeeld: acht keer dezelfde uitkomst. Wilt u zelf vijf records nakijken? Als het logboek een fout heeft, tel ik opnieuw voordat we iets besluiten.”",
        "rubric": [
          "Neemt de twijfel serieus",
          "Laat bron en een controle zien",
          "Biedt aan opnieuw te tellen bij een fout"
        ],
        "pushback": {
          "lines": [
            "“Acht van tien is toch niet goed genoeg? Twee verschillen is veel.”",
            "“Ik wil de uitsplitsing per planner zien, dan zien we wie slordig is.”"
          ],
          "model": "“Eens: acht van tien is net genoeg, dus ik maak de twee verschillende categorieën scherper en laat een derde nakijken. Per planner splits ik niet: het gaat om het proces, en de gegevens zijn per team en kanaal.”",
          "rubric": [
            "Erkent dat acht van tien krap is",
            "Verbetert de definities, niet de aantallen",
            "Weigert uitsplitsing naar persoon, met reden"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een pareto bouwt uit 200 records en waarom je daarna uitsplitst.",
      "terms": [
        {
          "term": "Uitsplitsen",
          "def": "De gegevens opdelen naar een factor, zoals regio of kanaal, om te zien of het probleem zich in één groep ophoopt."
        },
        {
          "term": "Turflijst",
          "def": "Een eenvoudig formulier waarop je per categorie een streepje zet, zodat de telling meteen klaar is."
        },
        {
          "term": "Cumulatief percentage",
          "def": "Het aandeel van het totaal dat de staven tot en met de huidige staaf samen hebben."
        }
      ]
    },
    {
      "id": "pm.analyse.weighted",
      "gist": "Een pareto op dagen kan de volgorde van een pareto op aantal omdraaien; tweede niveau, grote overig-staaf en vlak diagram vragen een ander plan.",
      "title": "Pareto op wat telt",
      "pre": [
        {
          "q": "Je telt waarom aanvragen te laat zijn. “Onvolledige gegevens” komt het vaakst voor. Maar de sponsor wil weten waardoor de meeste dagen verloren gaan. Wat doe je?",
          "options": [
            "Een tweede grafiek maken: elke reden maal het gemiddelde aantal verloren dagen",
            "De onvolledige gegevens aanpakken, want die reden komt het vaakst voor",
            "De grafiek laten zoals hij is, want aantallen zijn objectief en dagen zijn vaak geschat",
            "Alle redenen samenvoegen tot één staaf, zodat het over het totaal gaat"
          ],
          "answer": "Een tweede grafiek maken: elke reden maal het gemiddelde aantal verloren dagen",
          "why": "Hoe vaak iets voorkomt en hoeveel dagen het kost zijn twee vragen. Een zeldzame reden kan de meeste dagen kosten. Daarom reken je in de eenheid die de sponsor belangrijk vindt: aantal maal dagen per keer."
        }
      ],
      "parts": [
        {
          "id": "unit",
          "title": "Aantal, kosten of tijd",
          "teach": [
            "Een pareto op aantal toont wat het vaakst misgaat. Een pareto op kosten of verloren dagen toont wat het meest kost. Dat zijn twee verschillende vragen, en ze kunnen een andere volgorde geven. Kies de eenheid die het doel uit Define telt: wil de sponsor een kortere doorlooptijd, dan tellen dagen.",
            "Ligt de grootste staaf op dagen buiten je scope, bijvoorbeeld bij een vergunning van de gemeente, dan pak je die niet aan. Je kiest de grootste staaf binnen je scope en je plant rond de rest. Zo blijft je advies uitvoerbaar."
          ],
          "why": [
            "Een zeldzame, dure oorzaak kan meer verlies geven dan een vaak voorkomende, goedkope. Daarom hangt de volgorde af van wat je meet.",
            "Een project kan alleen veranderen wat binnen zijn bereik ligt. Een advies voor iets buiten je scope blijft op papier staan."
          ],
          "simpler": [
            "Denk aan een lijst van redenen waarom je te laat komt. Op aantal staat de lekke fietsband bovenaan, maar dat kost telkens maar een paar minuten. Eén keer de trein missen kost een uur. Wat je telt, bepaalt waar je het eerst aan werkt.",
            "Denk aan een fietser die een kortere route zoekt. De grootste omweg zit bij een afgesloten brug. Die kan hij niet veranderen, dus kiest hij het grootste stuk waar hij wél iets aan kan doen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "weigh",
          "title": "Een gewogen pareto",
          "teach": [
            "Een gewogen pareto vermenigvuldigt het aantal met het gemiddelde gewicht per geval, in dagen of euro’s. Onvolledige gegevens: 68 aanvragen × 2 dagen = 136 dagen. Doe dat per staaf, tel de dagen op en sorteer opnieuw. Voor de 200 aanvragen komt het totaal op 924 verloren dagen.",
            "Op dagen verschuift de volgorde: de vergunning staat bovenaan (39%), dan ontwerp (68% opgeteld), dan onvolledig (83%). Gemiddelden komen uit een steekproef. Zeg dat erbij, anders klinkt een schatting als een meting."
          ],
          "why": [
            "Een staaf met weinig zware gevallen levert na vermenigvuldigen met het gewicht evenveel op als een staaf met veel lichte. Daardoor kan de volgorde omdraaien.",
            "Een gemiddelde uit een steekproef kan afwijken van het gemiddelde van alle gevallen. Wie dat verzwijgt, laat het getal zekerder lijken dan het is."
          ],
          "simpler": [
            "Denk aan een kassabon. Veel kleine artikelen tellen op tot een bedrag, maar één dure fles kan evenveel kosten. Pas als je aantal maal prijs rekent, zie je wat het zwaarst weegt.",
            "Denk aan een weerbericht dat zegt dat het gemiddeld zeventien graden wordt, op grond van een paar metingen. Het blijft een schatting. Een eerlijk bericht zegt erbij op hoeveel metingen het steunt."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "second",
          "title": "Binnen een staaf kijken",
          "teach": [
            "Kijk binnen de bovenste staaf: een tweede niveau. Van de 68 onvolledige aanvragen mist 29 de kabeltekening, 17 de identiteitsgegevens, 12 de foto van de meterkast en 10 iets anders. Een tekening in het formulier verplicht maken pakt 43% van die staaf aan. Zo kom je van “onvolledig” naar iets wat je kunt veranderen.",
            "Let op twee valkuilen. Is de “overig”-staaf groter dan 10%, dan verbergt hij categorieën: lees de records, benoem wat terugkomt en tel opnieuw. Veranderen categorieën halverwege, bijvoorbeeld door een nieuw formulier, markeer dan de datum en tel de twee perioden apart."
          ],
          "why": [
            "“Onvolledig” zegt dat er iets mist, niet wat. Pas als je weet welk stuk mist, kun je het formulier daarop aanpassen.",
            "Een grote restgroep betekent dat de indeling te grof is. En twee perioden met verschillende categorieën mag je niet optellen, want ze tellen niet hetzelfde."
          ],
          "simpler": [
            "Denk aan een arts die hoort: “De patiënt is ziek.” Dat is te algemeen om iets mee te doen. Pas als hij weet of het om koorts, hoest of buikpijn gaat, kan hij een behandeling kiezen.",
            "Denk aan een overzicht van uitgaven waarvan een derde onder “diversen” valt. Je kunt dan niet zien waar het geld heen gaat. Pas als je de diversen uitsplitst, zie je het grootste lek."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "flat",
          "title": "Een vlak diagram",
          "teach": [
            "Soms heeft een pareto geen knik. Zeven staven van 11 tot 17% is een vlak diagram: er zijn geen vitale weinigen. Geen oorzaak springt eruit, dus één of twee staven aanpakken haalt maar een klein deel van het probleem weg.",
            "Splits het probleem dan naar waar, wanneer en wie: op welke locatie, in welke periode en bij welke groep komt het wel voor en bij welke niet? Of kijk naar het proces als geheel. Meer records verzamelen maakt een vlak diagram niet anders."
          ],
          "why": [
            "Als het verlies gelijk over veel oorzaken is verdeeld, haal je met één oorzaak weinig weg. Dan zit het probleem in iets wat ze delen.",
            "Meer records geven een scherper beeld van dezelfde verdeling, maar veranderen die niet. Een vlakke verdeling blijft vlak."
          ],
          "simpler": [
            "Denk aan een lekke emmer met zeven kleine gaatjes, allemaal even groot. Eén gaatje dichten helpt nauwelijks. Dan is de emmer zelf het probleem, niet één gaatje.",
            "Denk aan een klas waar niemand opvallend slecht scoort, maar iedereen een beetje te laag. Een extra uur voor één leerling lost niets op. Dan moet je naar de les zelf kijken."
          ],
          "example": {
            "kind": "faded",
            "text": "De planners tellen de 200 te late aanvragen op aantal: onvolledige gegevens 68 (34%), ontwerpcapaciteit 54, vergunning 30, planning 22, herziene offerte 12, klant traag 8, overig 6. De gemiddelde vertraging per geval is 2, 5, 12, 4, 3, 2 en 3 dagen. De sponsor wil de doorlooptijd verkorten. Je scope is het aanvraagproces van de eenheid; de vergunning is van de gemeente.",
            "ask": "Welk pareto laat je de sponsor zien, en wat doe je met de bovenste staaf?",
            "reveal": "Je toont beide, want de sponsor wil de doorlooptijd korter: op dagen verloren (totaal 924) staat de vergunning bovenaan met 360 (39%), ontwerp 270 (29%, opgeteld 68%), onvolledig 136 (15%, opgeteld 83%). Op aantal staat onvolledig bovenaan. De vergunning is niet van jou; binnen je scope is ontwerpcapaciteit de grootste staaf op dagen, onvolledig de grootste op aantal en de goedkoopste om aan te pakken.\n\nJe splitst de staaf met 68 onvolledige aanvragen op wat ontbreekt: kabeltekening 29, identiteitsgegevens 17, foto meterkast 12 en overig 10. Een verplichte tekening in het formulier pakt 29 van de 68 aan (43%). Eerlijk erbij: dagen zijn gemiddelden uit een steekproef van 20 aanvragen."
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het grootste staafje is het grootste probleem. Pak dat aan.”",
      "recall": [
        {
          "q": "De sponsor wil dat klanten minder dagen wachten. Onvolledige formulieren komen het vaakst voor. De meeste dagen kost de vergunning van de gemeente, daarna een tekort aan ontwerpers. Over de gemeente gaat jouw project niet. Wat pak je het beste als eerste aan?",
          "kind": "best",
          "options": [
            "De onvolledige formulieren, want die komen het vaakst voor en je kunt er zelf iets aan doen",
            "Wat de sponsor kiest, nadat je hem een lijst met aantallen en dagen liet zien",
            "Het tekort aan ontwerpers, en de vergunning vraag je voortaan eerder aan",
            "De vergunning van de gemeente, want daar gaan de meeste dagen verloren"
          ],
          "answer": "Het tekort aan ontwerpers, en de vergunning vraag je voortaan eerder aan",
          "close": "De onvolledige formulieren, want die komen het vaakst voor en je kunt er zelf iets aan doen",
          "why": "De sponsor heeft al gezegd waar het om gaat: minder dagen. Dus kies je op dagen, en het tekort aan ontwerpers is de grootste oorzaak waar je zelf iets aan kunt doen. De formulieren zijn een goede keuze als het doel minder klachten of minder dubbel werk was."
        },
        {
          "q": "Monteurs komen soms voor niets bij een klant. 40 keer konden ze er niet in: 4 dagen verlies per keer. 20 keer ontbrak een vergunning: 9 dagen per keer. 60 keer klopte het telefoonnummer niet: 1 dag per keer. Welk deel van alle verloren dagen komt door de vergunning?",
          "options": [
            "17%",
            "22%",
            "45%",
            "64%"
          ],
          "answer": "45%",
          "why": "Reken aantal maal dagen: 160, 180 en 60, samen 400 dagen. De vergunning kost er 180, dus 45%. Zo is een reden die maar 20 keer voorkomt toch de duurste. Met alleen de aantallen kom je op 17%.",
          "hint": "Een verlies telt mee met hoe vaak het gebeurt en met hoe zwaar het is."
        },
        {
          "q": "Je maakt een grafiek van de redenen waarom aanvragen te laat zijn. De staaf “overig” is 30% en daarmee de grootste van allemaal. Wat doe je?",
          "options": [
            "Laten staan: “overig” hoort achteraan en de andere staven zijn duidelijk genoeg",
            "“Overig” uit de grafiek halen, want zonder reden heb je er niets aan",
            "“Overig” vooraan zetten, zodat de sponsor de grootste staaf meteen ziet",
            "De gevallen in “overig” lezen, redenen die terugkomen een naam geven en opnieuw tellen"
          ],
          "answer": "De gevallen in “overig” lezen, redenen die terugkomen een naam geven en opnieuw tellen",
          "why": "Als bijna een derde “overig” heet, mis je waarschijnlijk een paar echte redenen. Die vind je door de gevallen te lezen. Laten staan verbergt ze, vooraan zetten doet alsof het één oorzaak is, en weghalen maakt de percentages onjuist."
        },
        {
          "q": "Je hebt geteld waarom aanvragen te laat zijn. De zeven redenen zijn bijna even groot: 17, 16, 15, 15, 14, 12 en 11%. Je hoopte op een paar grote die je als eerste kunt aanpakken. Wat nu?",
          "options": [
            "De eerste twee aanpakken, want die staan vooraan en zijn samen 33%",
            "Anders opdelen, bijvoorbeeld per plaats of moment, of het hele proces bekijken",
            "Meer aanvragen verzamelen en tellen, tot één reden er duidelijk uitspringt",
            "De drie kleinste redenen samenvoegen, zodat je een staaf van 37% krijgt"
          ],
          "answer": "Anders opdelen, bijvoorbeeld per plaats of moment, of het hele proces bekijken",
          "why": "Als niets eruit springt, deel je misschien op de verkeerde manier op, of zit het probleem in het hele proces. Meer tellen verandert dat meestal niet, en samenvoegen maakt een grote staaf die geen echte oorzaak is."
        }
      ],
      "practice": [
        {
          "q": "Je maakt voor de sponsor een grafiek van redenen voor vertraging. Je telt niet alleen hoe vaak een reden voorkomt, maar ook hoe zwaar hij weegt, bijvoorbeeld in dagen. Welke uitspraken kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De volgorde van de staven blijft gelijk aan die bij gewoon tellen",
            "De grootste staaf is vanzelf ook de staaf die je het eerst moet aanpakken",
            "Een staaf is het aantal keren maal het gemiddelde gewicht per keer",
            "Je weegt in de eenheid van je projectdoel, zoals dagen of euro’s",
            "Je zegt erbij als het gemiddelde uit een steekproef komt"
          ],
          "answers": [
            "Een staaf is het aantal keren maal het gemiddelde gewicht per keer",
            "Je weegt in de eenheid van je projectdoel, zoals dagen of euro’s",
            "Je zegt erbij als het gemiddelde uit een steekproef komt"
          ],
          "why": "Door te wegen kan een zeldzame maar dure reden vooraan komen te staan. De grootste staaf kan iets zijn waar je project niet over gaat, zoals een termijn van de gemeente. Dan kies je de grootste waar je wel iets aan kunt doen."
        },
        {
          "q": "“Onvolledige gegevens” is de grootste reden waarom aanvragen te laat zijn. Dat is nog te vaag om op te lossen. Hoe kom je tot een gerichte maatregel? Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "De grootste reden kiezen waar je project over gaat",
            "Die reden opdelen: wat ontbreekt er precies?",
            "Kijken welk ontbrekend gegeven het vaakst voorkomt",
            "Een maatregel kiezen voor juist dat gegeven"
          ],
          "why": "Eerst kies je de grootste reden, dan deel je hem op en zoek je het grootste stuk. Zo los je één concreet ding op, zoals een ontbrekende tekening, in plaats van “onvolledige gegevens” in het algemeen."
        }
      ],
      "situation": {
        "scene": "De ontwerpmanager ziet de pareto op dagen: ontwerpcapaciteit is de tweede staaf met 29%. Hij zegt: “Je hebt de eenheid gekozen waarin mijn team slecht scoort. Op aantal sta ik op twee.”",
        "ask": "Wat zeg je?",
        "model": "“Ik laat beide zien, naast elkaar. De sponsor wil de doorlooptijd korter, dus dagen: dat is de reden voor de keuze, niet uw team. Op aantal staat onvolledig eerst, en dat ligt bij binnenkomst. Als u een andere weging beter vindt, laat ik die zien.”",
        "rubric": [
          "Laat beide pareto’s zien",
          "Geeft de reden voor de eenheid, uit het doel",
          "Staat open voor een andere weging"
        ],
        "pushback": {
          "lines": [
            "“De dagen zijn gemiddelden. Een gemiddelde van vijf voor ontwerp is te hoog.”",
            "“Dit maakt mijn team het probleem. Het ligt aan de aanvragen.”"
          ],
          "model": "“Dat kan: het gemiddelde komt uit 20 aanvragen. Laten we er samen tien tijdig natrekken; geeft dat 4 dagen, dan zakt de staaf naar ongeveer 25%. Het is niet uw team maar de wachtrij, en die wordt groter door onvolledige aanvragen.”",
          "rubric": [
            "Bevestigt dat het een steekproef is",
            "Stelt samen natrekken voor met een getal",
            "Scheidt team van wachtrij"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom een pareto op aantal en een op verloren dagen een andere staaf bovenaan kunnen zetten.",
      "terms": [
        {
          "term": "Gewogen pareto",
          "def": "Een pareto waarin elke staaf het aantal maal het gemiddelde gewicht per geval is, zoals dagen of euro’s."
        },
        {
          "term": "Tweede niveau",
          "def": "Een pareto binnen de bovenste staaf, om te zien welk deel van de categorie je kunt veranderen."
        },
        {
          "term": "Vlak diagram",
          "def": "Een pareto zonder duidelijke knik, waarin geen categorie eruit springt."
        }
      ]
    },
    {
      "id": "pm.analyse.rescope",
      "gist": "De pareto is een reden om de scope te versmallen bij de fasepoort; een vlak diagram wijst op het systeem en vraagt herontwerp.",
      "title": "Wat de pareto met je scope doet",
      "pre": [
        {
          "q": "Je onderzocht waarom aanvragen te laat zijn. Van de zeven oorzaken zorgen er twee samen voor 61%. Toch wil de sponsor dat het project ze alle zeven blijft aanpakken, “voor de zekerheid”. Wat is daarvan het grootste risico?",
          "options": [
            "Oorzaken bij andere partijen, zoals de gemeente, komen niet meer in het rapport",
            "De sponsor is later minder tevreden, omdat het project meer kost dan gepland",
            "De vijf kleine oorzaken krijgen aandacht die de twee grote nodig hebben",
            "De telling klopt straks niet meer, omdat er nieuwe oorzaken bij komen"
          ],
          "answer": "De vijf kleine oorzaken krijgen aandacht die de twee grote nodig hebben",
          "why": "Je tijd en mensen zijn beperkt. Verdeel je die over zeven oorzaken, dan gaat een groot deel naar oorzaken die samen maar 39% van het probleem zijn. De twee die het verschil maken, krijgen dan te weinig."
        }
      ],
      "parts": [
        {
          "id": "narrow",
          "title": "Versmallen bij de fasepoort",
          "teach": [
            "Aan het eind van Analyse blijkt vaak dat de scope uit Define breder was dan het verlies. In ons voorbeeld dragen twee van de zeven categorieën samen 61% van de te late aanvragen. Dat is een reden om te versmallen: de inzet gaat naar de categorieën die het meeste van het probleem dragen.",
            "Dat gaat via de sponsor, bij de fasepoort, als bewuste herscoping: de scope opnieuw bepalen, met doel en plan op papier aangepast. Leg de directie uit wat die 61% betekent. Vraag de sponsor waarom hij de brede scope wilde. Soms is er een reden, zoals een toezegging aan de directie, en die neem je in het plan op."
          ],
          "why": [
            "Inzet is beperkt. Verdeel je haar over alle categorieën, dan krijgen de twee grote staven maar een deel, terwijl ze samen het meeste van het probleem dragen.",
            "Een scope die stilzwijgend verandert, ontneemt de sponsor de keuze en geeft de directie later een verrassing. Op papier met de sponsor blijft iedereen op één lijn."
          ],
          "simpler": [
            "Denk aan een tuinman met één middag en een tuin vol onkruid. Drie hoeken zijn de helft van het probleem. Spreidt hij zijn tijd over de hele tuin, dan blijven de ergste hoeken half onaangeroerd.",
            "Denk aan een verhuizer die een kleinere ruimte afspreekt, maar dat niet aan de klant meldt. Dan staat de klant straks met een halve verhuizing. Samen aanpassen op papier voorkomt dat."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "goal",
          "title": "Het doel naast de pareto",
          "teach": [
            "Toets het doel aan de pareto. Het doel was van 33% naar 15% te late aanvragen, bij 600 aanvragen per half jaar: van 200 naar 90 te late. Er moeten dus 110 van de 200 verdwijnen. De twee grootste categorieën hebben samen 122. De twee oplossingen moeten dus samen 110 van de 122 wegnemen, ongeveer 90%.",
            "Zeg dat hardop bij de fasepoort. Óf het doel is in gevaar, óf de scope groeit, óf het doel verschuift. Bij een doel van 20% te late aanvragen (120) gaat het om 80 van de 200, dus ongeveer 66% van die twee."
          ],
          "why": [
            "Het doel is een getal dat je moet halen. De pareto laat zien hoeveel je maximaal kunt halen in de gekozen staven. Past dat niet, dan klopt het plan niet.",
            "Een sponsor die onderweg ontdekt dat het doel niet haalbaar is, verliest vertrouwen. Een eerlijk gesprek vooraf kost minder."
          ],
          "simpler": [
            "Denk aan een spaardoel voor een vakantie. Je rekent uit wat je per maand moet sparen en kijkt of dat kan met wat er op je rekening binnenkomt. Past het niet, dan verleng je de tijd of pas je het doel aan.",
            "Denk aan een kok die voor veel gasten moet koken en ziet dat de oven maar plaats heeft voor een deel. Hij zegt het vooraf: kleinere menukaart, meer tijd of een tweede oven. Pas op de avond zelf is te laat."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "people",
          "title": "Politiek en namen",
          "teach": [
            "Wie bovenaan een staaf staat, voelt zich aangewezen. Noem de categorie daarom een stap in het proces (“wachten op ontwerpcapaciteit”), niet een afdeling (“ontwerp”). De staaf verwijst dan naar de stroom, niet naar de mensen die daar werken.",
            "Laat de getallen eerst zien aan wie ze raken, onder vier ogen, en vraag hen mee te denken over de oplossing. Leest iemand pas in de presentatie dat zijn afdeling bovenaan staat, dan gaat hij zich verdedigen in plaats van meedenken."
          ],
          "why": [
            "Een afdelingsnaam wijst naar mensen, een stapnaam wijst naar het proces. Wie zich aangesproken voelt, gaat zichzelf verdedigen.",
            "Wie het vooraf onder vier ogen hoort, heeft tijd om te reageren zonder publiek. Zo wordt hij een bondgenoot in plaats van een tegenstander."
          ],
          "simpler": [
            "Denk aan een rapport over een file bij de tunnel. “De tunnel is te smal” maakt niemand boos. “De tunnelbeheerder doet het slecht” wel. Noem je het ding, dan werken mensen mee, noem je de persoon, dan verdedigt die zich.",
            "Denk aan een ouder die ziet dat een kind slecht scoort. Zegt hij dat eerst onder vier ogen, dan kan het kind reageren. Staat het cijfer hardop in de klas, dan voelt het zich betrapt."
          ],
          "example": {
            "kind": "faded",
            "text": "De projectopdracht: de te late aanvragen van familie A van 33% naar 15%. Bij 600 aanvragen per half jaar zijn dat 200 te late nu. Na Analyse: onvolledige gegevens 68 en ontwerpcapaciteit 54, samen 122; vergunning 30, planning 22, de rest 26. De sponsor wil de scope houden. De ontwerpmanager zegt: “Waarom sta ik bij de bovenste twee? We zijn de enige afdeling die altijd op tijd is.”",
            "ask": "Wat stel je bij de fasepoort voor, en hoe ga je met de ontwerpmanager om?",
            "reveal": "Je stelt voor de scope te versmallen tot de twee categorieën die 122 van de 200 dragen (61%). Het doel van 15% betekent 90 te late, dus 110 minder; de twee oplossingen moeten 110 van de 122 wegnemen, 90%. Dat is krap. Je legt de keuze neer: doel houden met kans op missen, het doel verschuiven naar 20% (80 minder, 66% van de twee) of de scope vergroten.\n\nMet de ontwerpmanager praat je eerst, onder vier ogen, en je noemt de staaf “wachten op ontwerpcapaciteit”: een stap in de stroom, die ontstaat uit onvolledige aanvragen en vaste weken. Zijn team presteert; de wachtrij niet. Je vraagt hem mee te denken over de oplossing."
          },
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "flat",
          "title": "Een vlak diagram betekent systeem",
          "teach": [
            "Een pareto zonder vitale weinigen, zeven staven van 10 tot 18%, wijst op het systeem: het proces als geheel, niet op een fout op één plek. Het antwoord is dan een herontwerp van de stroom, geen zeven reparaties. Een verbetering die aan zeven kleine staven trekt, kost veel en levert weinig.",
            "Zeg dat bij de fasepoort en laat de sponsor kiezen: herontwerp, een kleiner doel of stoppen. Terug naar Measure is meestal niet nodig: de data zijn goed, ze wijzen alleen een andere kant op dan de sponsor hoopte."
          ],
          "why": [
            "Zonder een grote staaf is er geen plek waar een reparatie veel wegneemt. Het verlies komt uit de manier waarop de stappen samenwerken, en die verander je door de stroom te herontwerpen.",
            "Een eerlijke keuze voor de sponsor voorkomt dat het project geld besteedt aan zeven reparaties die samen nauwelijks het doel halen."
          ],
          "simpler": [
            "Denk aan een tuinslang die op zeven plekken een beetje lekt. Zeven keer plakken kost veel tijd en het meeste water lekt nog steeds. Een nieuwe slang is dan slimmer.",
            "Denk aan een team dat elke week een kleine vertraging ervaart, steeds op een andere plek. Dan is er geen schuldige, maar werkt het hele schema niet. Je moet het schema zelf herzien."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laat de scope zoals hij is. Als we later iets nieuws vinden, hebben we het gedekt.”",
      "recall": [
        {
          "q": "Twee van de zeven oorzaken zorgen voor 122 van de 200 te late aanvragen. Je wilt je project daarop richten. De sponsor aarzelt: hij is bang dat de directie dan zegt dat hij de rest laat liggen. Wat stel je het beste voor?",
          "kind": "best",
          "options": [
            "Het project tot die twee beperken, en de directie nu samen uitleggen waarom",
            "Bij de zeven oorzaken blijven, en in het plan zetten dat deze twee voorrang krijgen",
            "Het project tot die twee beperken, en dat aan het einde in het rapport uitleggen",
            "Een tweede project starten voor de andere vijf, zodat er niets blijft liggen"
          ],
          "answer": "Het project tot die twee beperken, en de directie nu samen uitleggen waarom",
          "close": "Bij de zeven oorzaken blijven, en in het plan zetten dat deze twee voorrang krijgen",
          "why": "Zo krijgen de twee grote oorzaken genoeg tijd, en de directie hoort eerlijk waarom. Voorrang geven klinkt veilig, maar de rest blijft tijd vragen. Het is de betere keuze als de directie eist dat het project alle zeven aanpakt."
        },
        {
          "q": "Van de 480 facturen per kwartaal wordt 25% afgekeurd. Het doel is 10%. Twee oorzaken zorgen nu voor 90 afkeuringen, en je project pakt alleen die twee aan. Welk deel van die 90 moet minstens verdwijnen om het doel te halen?",
          "options": [
            "53%",
            "60%",
            "75%",
            "80%"
          ],
          "answer": "80%",
          "why": "Nu worden er 120 afgekeurd en je mag er 48 overhouden, dus 72 moeten weg. Die moeten uit de 90 komen: 72 van de 90 is 80%. Bij 60% deel je de 72 door alle 120 afkeuringen, bij 53% reken je met de 48 die mogen blijven.",
          "hint": "Bepaal eerst hoeveel er weg moeten en kijk dan waar die vandaan moeten komen."
        },
        {
          "q": "Je vond zeven oorzaken van een probleem. Ze zijn bijna even groot: elk 10 tot 18%. De sponsor vraagt om een verbeterplan per oorzaak. Wat is je antwoord?",
          "options": [
            "“Goed, en de grootste drie krijgen de meeste tijd.”",
            "“Dan kunnen we beter het hele proces opnieuw bekijken, of het doel verlagen.”",
            "“Dan is er iets mis met de telling. We gaan eerst opnieuw meten.”",
            "“Dat kan, maar met zeven plannen halen we het doel later dan afgesproken.”"
          ],
          "answer": "“Dan kunnen we beter het hele proces opnieuw bekijken, of het doel verlagen.”",
          "why": "Als geen enkele oorzaak eruit springt, levert elke reparatie maar een klein beetje op en ben je zeven keer aan het werk. Dan kun je beter het hele proces anders inrichten, of een doel kiezen dat wel haalbaar is. Dat er niets uitspringt, betekent niet dat de meting fout is."
        },
        {
          "q": "Je presenteert een grafiek van redenen waarom aanvragen te laat zijn. De grootste staaf gaat over de ontwerpafdeling, want daar stapelt het werk zich op. De manager van die afdeling zit in de zaal. Hoe noem je de staaf?",
          "options": [
            "“Wachten op ontwerpcapaciteit”, en je laat het hem vooraf onder vier ogen zien",
            "“Ontwerp”, want zo heet het in het systeem en een andere naam lijkt verbloemen",
            "“Overig”, zodat niemand in de zaal zich aangewezen voelt",
            "“Ontwerp, te weinig mensen”, zodat meteen duidelijk is waar het aan ligt"
          ],
          "answer": "“Wachten op ontwerpcapaciteit”, en je laat het hem vooraf onder vier ogen zien",
          "why": "Een naam voor wat er gebeurt, wachten, is eerlijk en wijst niemand aan. Alleen “ontwerp” klinkt als een verwijt aan de afdeling, “te weinig mensen” is nog niet bewezen, en “overig” verbergt een grote oorzaak."
        }
      ],
      "practice": [
        {
          "q": "Twee oorzaken zorgen samen voor 61% van een probleem. Je project zou eigenlijk alle oorzaken aanpakken, en dat past niet in de tijd. Welke keuzes kun je de sponsor eerlijk voorleggen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "We pakken alleen die twee oorzaken aan",
            "We houden het doel, met een open waarschuwing dat we het kunnen missen",
            "We pakken stilletjes minder oorzaken aan en melden dat aan het einde",
            "We verlagen het doel tot iets wat haalbaar is",
            "We maken het project groter, met meer tijd en mensen"
          ],
          "answers": [
            "We pakken alleen die twee oorzaken aan",
            "We houden het doel, met een open waarschuwing dat we het kunnen missen",
            "We verlagen het doel tot iets wat haalbaar is",
            "We maken het project groter, met meer tijd en mensen"
          ],
          "why": "De sponsor kan kiezen: minder doen, minder beloven, meer risico nemen of er meer geld in steken. Hij betaalt, dus hij beslist. Hoort hij pas aan het eind dat jullie minder deden, dan kan hij niets meer kiezen en vertrouwt hij je niet meer."
        },
        {
          "q": "Je vertelt een nieuwe collega hoe je met een paretodiagram kiest wat je project aanpakt: staven van oorzaken, van groot naar klein. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Herscoping",
              "Doel en grenzen van het project bewust aanpassen, samen met de sponsor"
            ],
            [
              "Vitale weinigen",
              "De paar oorzaken die samen het grootste deel van het probleem zijn"
            ],
            [
              "Vlak diagram",
              "De staven zijn bijna even groot: het probleem zit in het hele proces"
            ],
            [
              "Een neutrale naam voor een staaf",
              "“Wachten op ontwerp” in plaats van “ontwerp”, zodat je geen afdeling de schuld geeft"
            ]
          ],
          "why": "Zijn er vitale weinigen, dan kun je je project daartoe beperken: dat is herscoping. Is het diagram vlak, dan helpt kiezen niet en kijk je naar het hele proces. Een neutrale naam houdt het gesprek bij het werk."
        }
      ],
      "situation": {
        "scene": "De fasepoort van Analyse is morgen. De sponsor zegt: “Laat de scope staan, de directie wil geen kleiner project. En laat ‘ontwerp’ er niet uitspringen: de ontwerpmanager zit in de stuurgroep.”",
        "ask": "Wat zeg je?",
        "model": "“Ik laat de pareto zoals hij is, anders tekent de stuurgroep voor een beeld dat niet klopt. De staaf noem ik ‘wachten op ontwerpcapaciteit’ en de manager zie ik vanmiddag eerst. Voor de scope leg ik drie keuzes voor met de kosten, zodat de directie ziet dat versmallen het doel haalbaar houdt.”",
        "rubric": [
          "Weigt de pareto aan te passen, met reden",
          "Noemt de staaf als stap en laat hem eerst de manager zien",
          "Legt drie scope-keuzes met kosten voor"
        ],
        "pushback": {
          "lines": [
            "“Dan is mijn eigen projectopdracht dus fout. Dat moet de directie niet horen.”",
            "“Je maakt het project kleiner en mijn rol ook.”"
          ],
          "model": "“De opdracht was goed met wat we toen wisten; nu weten we meer, en dat is het doel van Analyse. Uw rol wordt niet kleiner: u beslist over een scherper project dat zijn doel kan halen. Ik help u het woord voor de directie vinden.”",
          "rubric": [
            "Plaatst de opdracht in wat toen bekend was",
            "Herformuleert de rol van de sponsor positief",
            "Biedt hulp bij de boodschap"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom een pareto bij de fasepoort een reden is om de scope te versmallen en wat dat voor het doel betekent.",
      "terms": [
        {
          "term": "Herscoping",
          "def": "Het bewust en schriftelijk wijzigen van scope, doel en plan met de sponsor, bijvoorbeeld bij een fasepoort."
        },
        {
          "term": "Fasepoort",
          "def": "Het besluitmoment aan het eind van een fase waarop de sponsor tekent voor wat de fase opleverde."
        }
      ]
    },
    {
      "id": "pm.analyse.hypothesis",
      "gist": "Een oorzaak is een hypothese tot data haar steunen; vraag wat je ziet als ze waar is en wat als niet.",
      "title": "Een oorzaak is een hypothese",
      "pre": [
        {
          "q": "Bij een netbeheerder zijn aanvragen vaak te laat. Een planner zegt: “Dat komt doordat papieren formulieren onvolledig binnenkomen.” Niemand heeft dat nog geteld. Wat is zijn uitspraak op dit moment?",
          "options": [
            "Een feit, want de planner werkt dagelijks met de formulieren en ziet het zelf gebeuren",
            "De grondoorzaak, want hij noemt één concrete reden",
            "Een hypothese: een uitspraak die je met data kunt bevestigen of weerleggen",
            "Een open vraag, want niemand heeft het nog gemeten"
          ],
          "answer": "Een hypothese: een uitspraak die je met data kunt bevestigen of weerleggen",
          "why": "Hij noemt een concrete oorzaak, maar niemand heeft die nagekeken: dat is een hypothese. Zijn ervaring maakt het waarschijnlijker, geen feit. Het is ook geen vraag, want hij beweert iets."
        }
      ],
      "parts": [
        {
          "id": "hypothesis",
          "title": "Een oorzaak is een hypothese",
          "teach": [
            "Een planner zegt: “De aanvragen zijn te laat omdat papieren formulieren onvolledig binnenkomen.” Er is nog niets geteld. In DMAIC is zo’n oorzaak in Analyse een hypothese: een uitspraak die je kunt toetsen, geen uitkomst. Dat is geen kritiek op het team. Het voorkomt dat Improve wordt gebouwd op een uitspraak die niemand heeft nagekeken.",
            "Toetsbaar betekent dat data haar kunnen bevestigen of weerleggen. Dat kan als de uitspraak een groep, een maat en een richting noemt: papieraanvragen zijn vaker te laat dan online. “Ontwerp heeft meer mensen nodig” is een oplossing. “Mensen geven er niet om” is een oordeel. “Te late aanvragen zijn een probleem” is een vaststelling zonder oorzaak."
          ],
          "why": [
            "Zolang niemand de uitspraak heeft getoetst, kan ze waar zijn of niet. Door haar hypothese te noemen blijft duidelijk dat het toetsen nog moet gebeuren.",
            "Data kunnen alleen iets bevestigen of weerleggen als de uitspraak zegt wat je moet tellen en welke kant het op gaat. Zonder dat past elke uitkomst bij de uitspraak."
          ],
          "simpler": [
            "Denk aan een weerman die zegt: “Morgen regent het.” Dat is een voorspelling die morgen kan uitkomen of niet. Tot dan is het een voorstel, geen feit. Zo behandel je een oorzaak die nog niemand heeft nagemeten.",
            "Denk aan een vriend die zegt: “Het wordt een leuke avond.” Daar kun je niets mee toetsen. Zegt hij: “De meeste gasten blijven tot middernacht”, dan kun je tellen en zien of hij gelijk had."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "two",
          "title": "Twee vragen vooraf",
          "teach": [
            "Stel twee vragen voordat je naar data kijkt: wat zien we als dit waar is, en wat zien we als het niet waar is? Schrijf beide op. Kun je niets noemen dat je van mening zou doen veranderen, dan is het een overtuiging en geen hypothese. Zo voorkom je dat je achteraf de data bij je idee buigt."
          ],
          "why": [
            "Wie pas na het zien van de data bedenkt wat die betekenen, vindt bijna altijd een reden waarom ze bij zijn idee passen. Vooraf opschrijven legt de maatstaf vast."
          ],
          "simpler": [
            "Denk aan een trainer die vooraf zegt: “Als het oefenen werkt, haalt de ploeg zaterdag meer doelpunten.” Na afloop kan hij het controleren. Zegt hij pas na de wedstrijd wat hij had verwacht, dan klopt het altijd."
          ],
          "example": {
            "kind": "worked",
            "text": "Het team heeft drie theorieën over te late aanvragen. A: papieren en e-mailformulieren komen vaker onvolledig binnen. B: ontwerp is onderbezet, dus de wachttijd groeit met de rij. C: de offertesjabloon verwart klanten, die dan traag accepteren.\n\nA: als waar, dan een groter aandeel te laat bij papier dan online en meer teruggestuurde aanvragen; als niet waar, een gelijk aandeel. B: als waar, een langere wachttijd bij een langere rij; als niet waar, geen verband. C: als waar, een lange wachttijd bij “klant accepteert”; als niet waar, een korte. Uit de proceskaart van Measure weten we dat de wachttijd bij “klant accepteert” 1 dag van de 9 is: C kan hooguit een klein deel verklaren."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "proof",
          "title": "Wat telt als bewijs",
          "teach": [
            "Bewijs is een meting of telling uit het proces, met dezelfde definities als de nulmeting, die ook anders had kunnen uitpakken. Een mening, hoe senior ook, een verhaal over één geval of een gevoel van “we zien het vaak” is een aanwijzing, geen bewijs. Vraag bij elk stuk: had dit het tegendeel kunnen laten zien?",
            "Aanwijzingen zijn wel waardevol: ervaring is een goede bron voor theorieën. Zegt het hoofd planning: “In twintig jaar is het altijd de formulieren geweest”, dan schrijf je dat op als theorie, met een toets erbij, tot data laten zien dat het klopt. Je noteert het niet als feit en je laat het niet weg."
          ],
          "why": [
            "Een meting die alleen het ene antwoord kon geven, bewijst niets. Alleen een meting die ook het tegendeel had kunnen tonen, kan een idee echt onderscheiden van een gok.",
            "Ervaring wijst vaak de goede richting op, maar ze is gekleurd door wat iemand zich herinnert. Een toets haalt het uit het hoofd van één persoon en maakt het controleerbaar."
          ],
          "simpler": [
            "Denk aan een rechter. Een getuige die zegt “ik weet het zeker” is een aanwijzing. Camerabeelden die ook hadden kunnen laten zien dat de verdachte er niet was, zijn bewijs.",
            "Denk aan een oude monteur die zegt dat het altijd de bougies zijn. Dat is een goede reden om de bougies als eerste te controleren. Pas als de meter het bevestigt, gaat het in het dossier als feit."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "lists",
          "title": "Drie lijsten",
          "teach": [
            "Houd drie lijsten bij, op de muur of in het verslag. Feiten: gemeten, met bron erbij. Theorieën: hypothesen met hun toets. Open vragen: wat nog onbekend is. Zet bij elke bewering in welke lijst ze staat.",
            "Teams halen de lijsten door elkaar: een theorie die driemaal in een vergadering wordt herhaald, begint op een feit te lijken. “Van de 300 aanvragen vorig kwartaal waren er 100 te laat” (bron: stempels van het systeem) is een feit. “Papier is vaker te laat” is een theorie."
          ],
          "why": [
            "Door elke bewering een vaste plek te geven, blijft zichtbaar wat is aangetoond en wat nog moet worden getoetst. Een herhaalde mening kan dan niet stilletjes een feit worden.",
            "Herhaling maakt een uitspraak vertrouwd, niet waar. Pas een bron of een toets verandert haar status."
          ],
          "simpler": [
            "Denk aan een detective met een prikbord. Aan de ene kant hangen de bewezen dingen, zoals een vingerafdruk. Aan de andere kant de vermoedens, en daaronder wat hij nog niet weet. Zo verwart hij een vermoeden niet met een feit.",
            "Denk aan een gerucht dat iedereen op kantoor herhaalt. Hoe vaker je het hoort, hoe waarder het lijkt. Maar tot iemand het nagaat, blijft het een gerucht."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dit is de oorzaak, dat weet iedereen hier.”",
      "recall": [
        {
          "q": "Klanten van een bedrijf krijgen hun aanvraag vaak te laat terug. Collega’s noemen elk een verklaring. Welke uitspraak kun je met data toetsen, zodat blijkt of hij klopt?",
          "options": [
            "“De ontwerpafdeling heeft er gewoon meer mensen bij nodig.”",
            "“Het gaat traag omdat mensen er niet genoeg om geven en de motivatie ontbreekt.”",
            "“Te late aanvragen zijn een groot probleem voor onze klanten.”",
            "“Aanvragen op papier zijn vaker te laat dan online aanvragen.”"
          ],
          "answer": "“Aanvragen op papier zijn vaker te laat dan online aanvragen.”",
          "why": "Bij papier en online kun je tellen hoeveel er te laat zijn, en dan blijkt of het klopt. “Meer mensen” is een oplossing, “niet genoeg om geven” is een oordeel, en “een groot probleem” noemt geen oorzaak."
        },
        {
          "q": "Je denkt dat aanvragen lang blijven liggen omdat de ontwerpafdeling te weinig mensen heeft. Als dat klopt, wachten aanvragen langer als er meer tegelijk liggen. Je kijkt het na in de cijfers. Wat zou laten zien dat je ongelijk hebt?",
          "options": [
            "Aanvragen duren gemiddeld langer dan de tien dagen die zijn beloofd",
            "Aanvragen wachten even lang, of er nu veel liggen of weinig",
            "De manager van de afdeling zegt dat hij mensen tekortkomt",
            "In drukke weken komen er meer aanvragen met fouten terug"
          ],
          "answer": "Aanvragen wachten even lang, of er nu veel liggen of weinig",
          "why": "Als het door te weinig mensen komt, loopt de wachttijd op zodra er meer werk ligt. Gebeurt dat niet, dan klopt je idee waarschijnlijk niet. Bedenk zo’n uitkomst altijd vooraf, anders zie je alleen wat je al dacht."
        },
        {
          "q": "Je onderzoekt waarom aanvragen te laat zijn. Het hoofd planning weet het zeker: “Al twintig jaar ligt het aan slecht ingevulde formulieren.” Cijfers heeft hij niet. Wat schrijf je op in je onderzoek?",
          "options": [
            "Dat de formulieren de oorzaak zijn, want hij kent het proces het langst",
            "Niets over de formulieren, want zonder cijfers is het maar een mening",
            "Dat de formulieren de oorzaak kunnen zijn, en hoe je dat gaat nakijken",
            "Dat de formulieren de oorzaak zijn, zodra twee collega’s het bevestigen"
          ],
          "answer": "Dat de formulieren de oorzaak kunnen zijn, en hoe je dat gaat nakijken",
          "why": "Ervaring wijst vaak de goede kant op, maar bewijst niets. Schrijf het dus op als mogelijke oorzaak, met een manier om het te controleren. Twee collega’s die knikken, zijn nog steeds meningen."
        },
        {
          "q": "In je onderzoek houd je drie lijsten bij: feiten, vermoedens en open vragen. Uit het systeem blijkt dat vorig kwartaal 100 van de 300 aanvragen te laat waren. Op welke lijst zet je dat?",
          "options": [
            "Feiten: het is geteld en je weet waar het getal vandaan komt",
            "Vermoedens: het is een uitspraak over hoe het proces loopt",
            "Open vragen: het systeem kan een fout hebben gemaakt",
            "Geen van de drie: het zegt nog niet waardoor aanvragen te laat zijn"
          ],
          "answer": "Feiten: het is geteld en je weet waar het getal vandaan komt",
          "why": "Een geteld getal met een bron is een feit, ook als het nog geen oorzaak noemt. Juist met zulke feiten toets je straks je vermoedens. Of het systeem goed telt, controleer je voordat je het getal gebruikt."
        }
      ],
      "practice": [
        {
          "q": "Je team denkt dat aanvragen te laat zijn doordat formulieren onvolledig binnenkomen. Je wilt weten of dat klopt. Wat telt als bewijs? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De mening van de planner met de meeste ervaring",
            "Het verhaal van één aanvraag die weken bleef liggen",
            "Een telling uit het systeem, waarbij “te laat” steeds hetzelfde betekent",
            "Het gevoel in het team dat het vaak voorkomt",
            "Een meting waar ook uit had kunnen komen dat het niet klopt"
          ],
          "answers": [
            "Een telling uit het systeem, waarbij “te laat” steeds hetzelfde betekent",
            "Een meting waar ook uit had kunnen komen dat het niet klopt"
          ],
          "why": "Bij een meting of telling kun je ongelijk krijgen, en juist daarom zegt het iets als je gelijk krijgt. Een mening of een gevoel verandert niet door de feiten. Eén aanvraag kan een uitzondering zijn. Ze zijn wel nuttig: ze vertellen je wat je moet meten."
        },
        {
          "q": "Je onderzoekt een probleem en iedereen in het team roept iets. Je wilt uit elkaar houden wat zeker is en wat niet. Koppel elke soort uitspraak aan wat erbij hoort.",
          "kind": "match",
          "pairs": [
            [
              "Feit",
              "Gemeten, en je weet waar het getal vandaan komt"
            ],
            [
              "Theorie",
              "Een mogelijke oorzaak, met een plan om hem na te kijken"
            ],
            [
              "Open vraag",
              "Nog onbekend, en nog door niemand gemeten"
            ],
            [
              "Aanwijzing",
              "Een mening of verhaal dat een richting geeft, maar niets bewijst"
            ]
          ],
          "why": "Een aanwijzing brengt je op een idee. Met een plan om het na te kijken wordt dat een theorie, en pas na het meten heb je een feit. Zo gaat een mening niet ongemerkt door voor een feit."
        }
      ],
      "situation": {
        "scene": "In de teamvergadering zegt een ervaren planner voor de derde keer dat het aan de formulieren ligt. Anderen knikken. Jij wilt het eerst toetsen, en de teamleider zegt: “Dit weet iedereen, ga niet moeilijk doen.”",
        "ask": "Wat zeg je?",
        "model": "“Ik denk dat de planner gelijk heeft en ik wil het kunnen laten zien. Wat zouden we zien als het waar is? Papieren aanvragen zijn vaker te laat dan online. En als niet? Dan zijn ze even vaak te laat. Dat tellen kost een middag, en dan weet de directie het ook.”",
        "rubric": [
          "Erkent dat de planner gelijk kan hebben",
          "Zegt wat je zou zien als het waar is en als het niet waar is",
          "Houdt de toets klein"
        ],
        "pushback": {
          "lines": [
            "“Als we elke theorie moeten toetsen, doen we nooit iets.”",
            "“En als de data het tegendeel laten zien? Dan heb ik me drie keer vergist.”"
          ],
          "model": "“Niet elke theorie, alleen de paar waarvoor Improve veel gaat kosten; dit is er één. En als de data het anders zeggen, heeft u iets waardevols gevonden: een oorzaak die we niet moeten aanpakken, of een die we moeten aanvullen.”",
          "rubric": [
            "Beperkt het toetsen tot wat veel kost",
            "Haalt de schaamte weg uit een weerlegging",
            "Blijft respectvol"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom een oorzaak een hypothese is tot data haar steunen, en welke twee vragen je stelt.",
      "terms": [
        {
          "term": "Hypothese",
          "def": "Een toetsbare uitspraak over een oorzaak, waarvan data kunnen laten zien dat ze klopt of niet."
        },
        {
          "term": "Bewijs",
          "def": "Een meting of telling uit het proces, met dezelfde definities als de nulmeting, die ook anders had kunnen uitpakken."
        },
        {
          "term": "Drie lijsten",
          "def": "Drie aparte lijsten: wat gemeten is, wat nog getoetst moet worden en wat nog onbekend is."
        }
      ]
    },
    {
      "id": "pm.analyse.evidence",
      "gist": "Drie eenvoudige toetsen met eenvoudige getallen: een uitgesplitste vergelijking, een spreidingsdiagram en een voor-en-na op een run chart.",
      "title": "Eenvoudig bewijs",
      "pre": [
        {
          "q": "Je vermoedt dat aanvragen op papier vaker te laat zijn dan online aanvragen. Van elke aanvraag van het laatste kwartaal weet je of hij op papier of online kwam, en of hij te laat was. Hoe toets je je vermoeden het eenvoudigst?",
          "options": [
            "De beste week met de slechtste week vergelijken",
            "Uitrekenen hoeveel aanvragen er gemiddeld per week te laat waren",
            "In een lijngrafiek zetten hoeveel aanvragen er per week te laat waren",
            "Van papier en online uitrekenen welk deel te laat was"
          ],
          "answer": "Van papier en online uitrekenen welk deel te laat was",
          "why": "Je vermoeden gaat over twee groepen, dus vergelijk je die twee groepen. De andere drie gooien papier en online op één hoop: ze laten zien hoeveel er te laat is, of wanneer, maar niet of papier slechter is."
        }
      ],
      "parts": [
        {
          "id": "compare",
          "title": "Groepen naast elkaar",
          "teach": [
            "Je wilt weten of papier- en e-mailaanvragen vaker te laat zijn dan online. Zet het aandeel te late aanvragen per groep naast elkaar, met dezelfde definitie van “te laat”. Vorig kwartaal: online 180 aanvragen, 40 te laat, dus 22%. Papier en e-mail 120 aanvragen, 60 te laat, dus 50%.",
            "Je deelt het aantal te late aanvragen door het aantal aanvragen van die groep, niet door het totaal van allebei. Het verschil is 28 procentpunt, meer dan het dubbele. Dat steunt de hypothese, maar zegt niet waarom papier achterblijft."
          ],
          "why": [
            "Een aantal groeit mee met de grootte van de groep: een grotere groep heeft meer te late aanvragen bij hetzelfde aandeel. Delen door de eigen groepsgrootte haalt dat weg en laat het aandeel over.",
            "Delen door het totaal van alle aanvragen zou de groepen door elkaar halen. Alleen het aandeel binnen de eigen groep zegt hoe vaak het daar misgaat."
          ],
          "simpler": [
            "Denk aan twee basketballers. De ene gooit veel ballen en scoort er veel, de andere gooit er weinig en scoort er ook weinig. Vergelijk je alleen de aantallen, dan wint de eerste. Het percentage laat zien wie beter mikt.",
            "Denk aan twee klassen waarin leerlingen te laat komen. In de grote klas zijn het er meer, simpelweg omdat er meer leerlingen zijn. Pas als je per klas het aandeel bekijkt, zie je welke klas echt een probleem heeft."
          ],
          "example": {
            "kind": "worked",
            "text": "Je toetst theorie A: papieren en e-mailformulieren zijn vaker te laat. Het logboek van vorig kwartaal heeft 300 aanvragen van familie A: online 180, papier of e-mail 120. Van de online aanvragen zijn er 40 te laat (22%), van papier en e-mail 60 (50%). Dezelfde definitie van te laat, dezelfde bron, hetzelfde kwartaal.\n\nJe noteert: “steunt de theorie: 50% tegen 22%; zegt niet waarom, en kanaal kan samenhangen met aanvraagtype”. Je plant een uitsplitsing naar aanvraagtype en daarna een kleine proef met een controle bij het formulier."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "scatter",
          "title": "Het spreidingsdiagram",
          "teach": [
            "Een spreidingsdiagram toont twee dingen tegelijk. Elke stip is een week: op de ene as de vermoedelijke oorzaak (openstaande aanvragen bij ontwerp), op de andere het effect (wachttijd in dagen). Je leest richting en sterkte, zonder formules.",
            "Stijgt de wolk van linksonder naar rechtsboven en ligt ze dicht rond een lijn, dan is er een sterk positief verband: meer van het ene gaat samen met meer van het andere. Een brede wolk is een zwak verband. Een wolk zonder richting is geen verband. Stijgt de rij van 10 naar 40 aanvragen en de wachttijd van 1 naar 4 dagen, met stippen dicht om een lijn, dan is dat sterk en positief."
          ],
          "why": [
            "Twee metingen per week laten zien of ze samen bewegen. Als de ene stijgt wanneer de andere stijgt, vormen de stippen een stijgende lijn.",
            "Hoe dichter de stippen bij een lijn liggen, hoe beter je het ene getal uit het andere kunt voorspellen. Een brede wolk betekent dat er meer meespeelt."
          ],
          "simpler": [
            "Denk aan het gewicht van mensen tegen hun lengte. Langere mensen wegen meestal meer, dus de stippen stijgen. Er zijn uitzonderingen, maar de wolk heeft een duidelijke richting.",
            "Denk aan het aantal letters van een achternaam tegen salaris. De stippen vormen een wolk zonder richting: een langere naam betekent niet meer salaris. Er is dus geen verband."
          ],
          "model": {
            "id": "pm.analyse.evidence.scatter",
            "after": 1
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "median",
          "title": "De mediaan en de run chart",
          "teach": [
            "Een run chart is een lijn van een getal over de tijd, bijvoorbeeld het aantal te late aanvragen per week. De mediaan is het middelste getal als je ze op volgorde zet. Bij weken met 4, 9 en 7 te late aanvragen is dat gesorteerd 4, 7, 9, dus de mediaan is 7. Bij een even aantal neem je het gemiddelde van de twee middelste.",
            "Neem de mediaan van de nulmeting, de meting van vóór je ingreep uit Measure, en teken hem als een rechte lijn. Zo heb je een vaste maat om later tegen te kijken of er iets verandert."
          ],
          "why": [
            "De mediaan kijkt alleen naar de volgorde, niet naar hoe groot de uitschieters zijn. Eén uitschieter schuift het midden hooguit één plaats op, terwijl hij het gemiddelde volledig meetrekt.",
            "Een lijn met een vaste maat laat zien of nieuwe punten structureel hoger of lager liggen dan wat normaal was. Zonder die maat is een punt maar een punt."
          ],
          "simpler": [
            "Denk aan een rij mensen op volgorde van lengte. De middelste persoon is de mediaan. Staat er één reus aan het eind, dan blijft de middelste persoon dezelfde. Een gemiddelde zou wel stijgen.",
            "Denk aan een streep in de deurpost die laat zien hoe groot een kind was. Later zie je aan die streep of het kind gegroeid is. Zonder streep weet je het niet."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "shift",
          "title": "Een verschuiving herkennen",
          "teach": [
            "Na een ingreep teken je de nieuwe weken op dezelfde run chart. Zes of meer punten op rij onder de mediaan is een verschuiving: het proces ligt echt lager. Punten die precies op de mediaan liggen tel je niet mee en ze onderbreken de reeks niet.",
            "Deze drie toetsen (uitgesplitste vergelijking, spreidingsdiagram en run chart) tonen een patroon dat het uitzoeken waard is, geen bewijs dat de oorzaak werkt. Een verband tussen twee dingen kan van een derde komen, en een voor-en-na kan een ander effect missen. Gebruik ze als eerste stap en noem de beperking erbij."
          ],
          "why": [
            "Een toevallige reeks van zes punten aan dezelfde kant van de mediaan is zeldzaam. Zo’n reeks wijst dus eerder op een echte verandering dan op toeval.",
            "Een voor-en-na vergelijkt twee periodes, maar de wereld kan in die tijd ook veranderd zijn. Daarom blijft de oorzaak een vermoeden tot je ze gericht test."
          ],
          "simpler": [
            "Denk aan een munt die je werpt. Zes keer kop achter elkaar kan, maar het is zeldzaam. Zo ontstaan ook zes weken achter elkaar onder de gewone lijn niet vaak zomaar: er is waarschijnlijk iets veranderd.",
            "Denk aan iemand die na een nieuw dieet afvalt en denkt dat het dieet werkt. Misschien ging hij ook meer sporten. Een voor-en-na laat zien dát er iets veranderde, niet waardoor."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Zet het in een grafiek, dan zien we het wel.”",
      "recall": [
        {
          "q": "Vorige maand waren 49 van de 140 baliaanvragen te laat, en 42 van de 210 aanvragen via de app. Welk deel van de baliaanvragen was te laat?",
          "options": [
            "14%",
            "26%",
            "35%",
            "54%"
          ],
          "answer": "35%",
          "why": "49 van de 140 is 35%, gedeeld door de grootte van de eigen groep. Bij 14% deel je door alle 350 aanvragen, 26% is het te late deel van beide kanalen samen en 54% is het deel van de balie in alle 91 te late aanvragen.",
          "hint": "Vraag je af bij welke groep het aandeel hoort."
        },
        {
          "q": "In een grafiek is elke stip een week. Naar rechts: hoeveel aanvragen er bij ontwerp liggen, van 20 tot 65. Omhoog: hoe lang ze wachten, van 1,5 tot 6,4 dagen. De stippen lopen schuin omhoog, dicht langs een lijn. Wat zie je hier?",
          "options": [
            "Een zwak verband: de stippen liggen te ver uit elkaar om er iets aan te zien",
            "Een sterk verband: hoe meer aanvragen er liggen, hoe langer ze wachten",
            "Een sterk verband: hoe meer aanvragen er liggen, hoe korter ze wachten",
            "Geen verband: bij evenveel aanvragen wisselt de wachttijd van week tot week"
          ],
          "answer": "Een sterk verband: hoe meer aanvragen er liggen, hoe langer ze wachten",
          "why": "Stippen die samen omhoog lopen, betekenen dat beide stijgen. Liggen ze dicht langs een lijn, dan is het verband sterk. Een brede wolk is een zwak verband. Waardoor het komt, zegt de grafiek niet."
        },
        {
          "q": "Normaal zijn er 8 aanvragen per week te laat: de mediaan, het middelste getal. Na een verbetering zijn het er 6, 5, 7, 8, 5, 6 en 4. De regel is: zes weken op rij onder de mediaan is een echte verandering. Een week precies op de mediaan telt niet mee. Hoe lees je deze zeven weken?",
          "options": [
            "Nee: de week met 8 onderbreekt de reeks, dus er blijven hooguit drie weken op rij over",
            "Nee: zeven weken is te kort, je hebt er minstens tien nodig",
            "Nog niet: de getallen moeten minstens twee onder de 8 liggen",
            "Ja: de week met 8 sla je over, en dan zitten er zes weken op rij onder de mediaan"
          ],
          "answer": "Ja: de week met 8 sla je over, en dan zitten er zes weken op rij onder de mediaan",
          "why": "Je slaat de 8 over en houdt 6, 5, 7, 5, 6 en 4 over: zes op rij. Dat gebeurt zelden door toeval, dus er is waarschijnlijk echt iets veranderd. Hoe ver een week onder de mediaan ligt, telt bij deze regel niet mee."
        },
        {
          "q": "Je telde twaalf weken lang hoeveel aanvragen er te laat waren: 9, 7, 8, 10, 6, 8, 9, 7, 11, 8, 9 en 7. Wat is de mediaan, dus het middelste getal als je ze op volgorde zet?",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "answer": "8",
          "why": "Op volgorde: 6, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 11. Bij twaalf getallen zijn er twee in het midden, hier 8 en 8, dus de mediaan is 8. Eén extreem slechte week verandert dat midden bijna niet; een gemiddelde wel."
        }
      ],
      "practice": [
        {
          "q": "Je vergelijkt aanvragen op papier met online aanvragen: welke groep is vaker te laat? Wat hoort bij een eerlijke vergelijking? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Te laat” betekent voor beide groepen hetzelfde, zoals meer dan tien dagen",
            "Je deelt het aantal te late aanvragen door het totale aantal van die groep",
            "Je kijkt welke groep de meeste te late aanvragen heeft, zonder te delen",
            "De cijfers komen uit hetzelfde systeem en hetzelfde kwartaal",
            "Je vergelijkt de beste week van papier met de slechtste week van online"
          ],
          "answers": [
            "“Te laat” betekent voor beide groepen hetzelfde, zoals meer dan tien dagen",
            "Je deelt het aantal te late aanvragen door het totale aantal van die groep",
            "De cijfers komen uit hetzelfde systeem en hetzelfde kwartaal"
          ],
          "why": "Een grote groep heeft bijna altijd meer te late aanvragen, dus je vergelijkt het deel en niet het aantal. Met dezelfde afspraak, bron en periode weet je dat een verschil echt tussen de groepen zit."
        },
        {
          "q": "Je bekijkt met een collega cijfers per week, om te zien waar wachttijd door komt en of een verbetering werkt. Koppel elk begrip dat zij gebruikt aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Spreidingsdiagram",
              "Een grafiek met een stip per week, die twee dingen tegen elkaar afzet"
            ],
            [
              "Mediaan",
              "Het middelste getal als je alles op volgorde zet"
            ],
            [
              "Run chart",
              "Een grafiek die één getal door de tijd volgt"
            ],
            [
              "Verschuiving",
              "Zes of meer weken op rij aan dezelfde kant van het midden"
            ]
          ],
          "why": "Met een spreidingsdiagram zie je of twee dingen samen stijgen, zoals drukte en wachttijd. In een run chart zie je of iets verandert nadat je ingreep. De mediaan is daarin het midden. Ligt een reeks weken aan één kant ervan, dan is toeval onwaarschijnlijk."
        }
      ],
      "situation": {
        "scene": "Je toont de planningsmanager de vergelijking: 22% te laat online, 50% bij papier en e-mail. Hij zegt: “Dus papieren formulieren zijn het probleem. Verbied ze.”",
        "ask": "Wat zeg je?",
        "model": "“De getallen steunen de theorie, en het verschil is groot. Maar ze zeggen niet waarom papier achterblijft: het kan aan het formulier liggen, of aan de klanten die papier kiezen. Ik wil eerst de verdeling naar aanvraagtype zien en vier weken een controle bij het formulier proberen. Verbieden kan dan later, met bewijs.”",
        "rubric": [
          "Erkent wat het getal steunt",
          "Zegt wat het niet bewijst",
          "Stelt een kleine proef voor vóór verbieden"
        ],
        "pushback": {
          "lines": [
            "“Een proef van vier weken is te lang. Ik wil nu resultaat.”",
            "“50% tegen 22% is toch duidelijk? Waarom nog meer onderzoek?”"
          ],
          "model": "“Binnen de proef hebt u na twee weken al een eerste beeld. Het verschil is duidelijk, maar het zegt niet dat verbieden helpt: klanten die papier kiezen sturen misschien ook ingewikkelder aanvragen. Dat laat de proef zien, voordat u klanten kwijt bent.”",
          "rubric": [
            "Geeft een eerste resultaat na twee weken",
            "Legt uit dat een verschil geen oorzaak is",
            "Noemt wat verbieden kan kosten"
          ]
        }
      },
      "sayIt": "Leg een manager in 60 seconden uit hoe je met een uitgesplitste vergelijking een hypothese toetst en wat het resultaat niet bewijst.",
      "terms": [
        {
          "term": "Uitgesplitste vergelijking",
          "def": "Het aandeel of gemiddelde per groep naast elkaar zetten, met dezelfde definitie en bron."
        },
        {
          "term": "Spreidingsdiagram",
          "def": "Een diagram waarin elke stip een geval is (hier een week), met de vermoede oorzaak op de ene en het effect op de andere as."
        },
        {
          "term": "Verschuiving",
          "def": "Zes of meer punten op rij aan dezelfde kant van de mediaan; punten op de mediaan tellen niet mee."
        }
      ]
    },
    {
      "id": "pm.analyse.traps",
      "gist": "Een verband is geen oorzaak: let op een derde factor, weinig punten en gekozen weken, en toets door de oorzaak aan en uit te zetten.",
      "title": "Valkuilen in bewijs",
      "pre": [
        {
          "q": "In weken met veel onvolledige formulieren wacht het werk langer bij de ontwerpafdeling. Een collega zegt: “Dus die formulieren veroorzaken de wachttijd.” Waarom hoeft dat niet te kloppen?",
          "options": [
            "Misschien was het in die weken gewoon druk, en geeft drukte zowel meer fouten als langer wachten",
            "De cijfers komen uit een logboek, en daar vullen mensen soms verkeerde tijden in",
            "De wachttijd is een gemiddelde, dus sommige aanvragen wachtten korter dan de rest",
            "Het verschil tussen de weken is misschien zo klein dat je het in een grafiek niet ziet"
          ],
          "answer": "Misschien was het in die weken gewoon druk, en geeft drukte zowel meer fouten als langer wachten",
          "why": "Twee dingen die samen stijgen, kunnen allebei door iets anders komen, zoals drukte. Dan helpt het niet om alleen de formulieren te verbeteren. De andere punten kun je nakijken, maar ze verklaren niet waarom de twee samen opgaan."
        }
      ],
      "parts": [
        {
          "id": "third",
          "title": "Een derde factor en andere valkuilen",
          "teach": [
            "In drukke weken zijn er meer onvolledige formulieren én een langere wachttijd. Lijkt het dan alsof formulieren de wachttijd veroorzaken? Niet per se: een derde factor, de drukte, kan beide laten stijgen. Een verband is geen oorzaak. Vraag altijd: wat zou beide kunnen laten stijgen, zoals volume, seizoen of personeel? Splits de weken naar die factor en kijk of het verband blijft.",
            "Drie andere valkuilen. Te weinig punten: vier weken laten toeval nauwelijks van een patroon scheiden. Weken uitkiezen: wie begint bij de week waarin het goed uitkwam, ziet altijd wat hij zoekt, dus leg vooraf vast welke periode je gebruikt. Terugval naar het gemiddelde: na een extreem slechte week volgt meestal een betere, ook zonder ingreep. Meet het effect dus niet op alleen de slechtste week."
          ],
          "why": [
            "Als de drukte tegelijk twee dingen omhoog duwt, bewegen die twee samen zonder dat het ene het andere veroorzaakt. Een verband laat alleen zien dat ze samen gaan.",
            "Een extreme week is vaak deels toeval. Toeval herhaalt zich meestal niet, dus de volgende week valt gewoner uit, ook als je niets doet."
          ],
          "simpler": [
            "Denk aan ijsverkoop en zwemongelukken: ze stijgen allebei in de zomer. De ijsjes veroorzaken niets, de warmte duwt beide omhoog. Zoek altijd naar zo’n derde factor voordat je een oorzaak uitroept.",
            "Denk aan een voetballer die een topseizoen heeft. Het volgende seizoen scoort hij meestal minder, ook als er niets veranderd is. Wie zijn nieuwe schoenen de eer geeft, verwart toeval met een oorzaak."
          ],
          "model": {
            "id": "pm.analyse.traps.third",
            "after": 0
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "onoff",
          "title": "Aan en uit zetten",
          "teach": [
            "De sterkste toets is de oorzaak aan en uit zetten, met een voorspelling vooraf. Zet de controle bij het formulier vier weken aan, dan uit, dan aan. Voorspel van tevoren dat de wachttijd bij gelijk volume een halve dag zakt en weer stijgt. Volgt het effect de schakelaar elke keer, dan is de oorzaak sterk aangetoond.",
            "Een kleine proef met een voorspelling is meer waard dan veel passieve data uit een logboek, want jij bepaalt wanneer de oorzaak er is. Vergelijk daarom bij gelijk volume. Een spreidingsdiagram uit het logboek is wel een goedkope eerste blik als je niet kunt ingrijpen."
          ],
          "why": [
            "Volgt het effect de schakelaar terwijl al het andere gelijk blijft, dan kan een derde factor het niet zijn. Die zou niet meebewegen met jouw keuze.",
            "In een logboek bepalen toeval en omstandigheden wanneer de oorzaak er is. In een proef bepaal jij dat zelf, en dat sluit de derde factor uit."
          ],
          "simpler": [
            "Denk aan een lamp die niet brandt. Je zet zelf de schakelaar aan en uit, en elke keer volgt het licht. Omdat jij de momenten kiest, kan niets anders het verklaren: de schakelaar doet het.",
            "Denk aan een kok die twee weken zout in de soep doet en twee weken niet. Zegt de klant elke keer dat de soep beter was met zout, dan is dat overtuigender dan een enquête over de soep."
          ],
          "example": {
            "kind": "faded",
            "text": "Acht weken lang noteert het team het aantal aanvragen per week, het aantal onvolledige en de wachttijd voor ontwerp. Aanvragen: 20, 22, 25, 25, 30, 32, 35, 38. Onvolledig: 4, 4, 5, 5, 6, 6, 7, 8. Wachttijd in dagen: 2,0, 2,2, 2,6, 2,8, 3,4, 3,7, 4,1, 4,5. Het team: “Hoe meer onvolledige formulieren, hoe langer de wachttijd. Verbeter de formulieren en de wachttijd gaat omlaag.”",
            "ask": "Wat klopt er niet aan deze conclusie, en wat doe je?",
            "reveal": "Het aandeel onvolledig is elke week ongeveer 20% (4 van 20, 5 van 25, 8 van 38 is 21%). Het aantal onvolledige formulieren stijgt dus mee met het volume, en de wachttijd ook: beide volgen de derde factor. Het verband laat niet zien dat onvolledige formulieren de wachttijd veroorzaken. Acht punten zijn bovendien weinig.\n\nJe toetst door aan en uit te zetten: vier weken controle bij het formulier, met de voorspelling dat het aandeel onvolledig onder 10% komt en de wachttijd bij gelijk volume een halve dag zakt, daarna vier weken uit. Pas als het effect de schakelaar volgt, is de oorzaak aangetoond. Bij een duur besluit, zoals vaste mensen, laat je een statisticus of Black Belt de proef beoordelen."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pvalue",
          "title": "De p-waarde",
          "teach": [
            "Soms laat een statisticus een p-waarde zien. Een p-waarde is de kans op een verschil van deze grootte of groter als er niets aan de hand is. Is ze klein, bijvoorbeeld onder 5%, dan komt zo’n verschil zelden alleen door toeval voor.",
            "Maar 5% is een afspraak, geen wet, en de p-waarde zegt niets over het belang van het verschil. Ze voorspelt ook niet of het verschil terugkomt. Vraag daarom altijd twee dingen: wat is de p-waarde en hoeveel dagen scheelt het?"
          ],
          "why": [
            "De p-waarde gaat uit van “er is niets aan de hand” en kijkt hoe vreemd de gemeten uitkomst dan zou zijn. Hoe vreemder, hoe minder waarschijnlijk dat toeval alleen het verklaart.",
            "Een kleine p-waarde zegt dat een verschil waarschijnlijk niet toevallig is, niet dat het groot is. Met veel data kan een klein verschil toch een kleine p-waarde geven."
          ],
          "simpler": [
            "Denk aan iemand die zes keer achter elkaar kop gooit. Bij een eerlijke munt is dat zeldzaam. De p-waarde is de zeldzaamheid van wat je zag, aangenomen dat er niets bijzonders aan de hand is.",
            "Denk aan een rookmelder die afgaat. Dat zegt dat er vermoedelijk iets is, niet hoe groot de brand is. De p-waarde zegt dat er een verschil is, niet hoe belangrijk het is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "Wanneer haal je een expert erbij",
          "teach": [
            "Haal een statisticus of Black Belt (een Lean Six Sigma-expert) erbij als het besluit duur of onomkeerbaar is, het effect klein is tegen de weekschommeling, er weinig of scheve data zijn, of meer factoren elkaar beïnvloeden. Jij beslist dat. Een eenvoudig bewijs met een duidelijk patroon kun je zelf aan.",
            "Vraag de expert: welke toets, waarom die, wat is de p-waarde en wat betekent het verschil in dagen? Dan houd je de regie en begrijp je wat je aan de fasepoort vertelt."
          ],
          "why": [
            "Hoe duurder een fout, hoe zekerder je moet zijn. Bij een klein effect of weinig data is bewijs snel schijn, en daar kost een slecht besluit het meest.",
            "Je hoeft niet te kunnen rekenen om de uitkomst te beoordelen. Met de juiste vragen controleer je de expert en blijf je verantwoordelijk."
          ],
          "simpler": [
            "Denk aan een schutting die je zelf zet. Voor een brug laat je een constructeur rekenen. Hoe groter de gevolgen van een fout, hoe eerder je een expert vraagt.",
            "Denk aan een klant die een advies van een accountant krijgt. Hij hoeft de berekening niet te maken, maar vraagt wel waarop het advies steunt en hoe zeker het is."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “De grafiek is duidelijk: het hangt samen, dus het is de oorzaak.”",
      "recall": [
        {
          "q": "Je denkt dat werk minder lang blijft liggen als iemand elk formulier bij binnenkomst controleert. Je mag die controle drie maanden uitproberen. Wat is de beste manier om te toetsen of je gelijk hebt?",
          "kind": "best",
          "options": [
            "In de cijfers van de laatste twintig weken kijken of meer fouten samengaan met langer wachten",
            "Aan drie ervaren planners vragen of zij denken dat zo’n controle zal helpen",
            "Vooraf opschrijven wat je verwacht, de controle een maand aanzetten, dan uit en dan weer aan",
            "De beste en de slechtste week van het kwartaal vergelijken en het verschil verklaren"
          ],
          "answer": "Vooraf opschrijven wat je verwacht, de controle een maand aanzetten, dan uit en dan weer aan",
          "close": "In de cijfers van de laatste twintig weken kijken of meer fouten samengaan met langer wachten",
          "why": "Gaat de wachttijd omlaag als de controle aan staat, en weer omhoog als hij uit is, dan is toeval onwaarschijnlijk. Oude cijfers bekijken is goedkoper, en de beste keuze als je niets mag veranderen, maar laat alleen een verband zien."
        },
        {
          "q": "Meestal zijn er rond de 8 aanvragen per week te laat. Vorige week waren het er 14, de slechtste week van het jaar. Je voert meteen een verbetering in, en de week erna zijn het er 9. Werkt je verbetering?",
          "options": [
            "Nee: 9 is nog meer dan de 8 die normaal is, dus de verbetering doet te weinig",
            "Ja: van 14 naar 9 is een daling van meer dan een derde in één week",
            "Voor een deel: van de zes extra te late aanvragen zijn er vijf verdwenen",
            "Dat weet je nog niet: na een heel slechte week volgt meestal vanzelf een gewonere"
          ],
          "answer": "Dat weet je nog niet: na een heel slechte week volgt meestal vanzelf een gewonere",
          "why": "Een uitschietende week wordt bijna altijd gevolgd door een normalere, ook als je niets doet. Dat heet terugval naar het gemiddelde. Kijk daarom een aantal weken lang of het onder de 8 blijft."
        },
        {
          "q": "Van de online aanvragen is 22% te laat, van de aanvragen op papier 50%. Een statistische test geeft een p-waarde kleiner dan 0,001. Wat zegt die p-waarde?",
          "options": [
            "Dat het met meer dan 99,9% zekerheid aan het papier ligt dat aanvragen te laat zijn",
            "Dat het verschil van 28 procentpunt groot genoeg is om er iets aan te doen",
            "Dat je zo’n verschil bijna nooit ziet als het toeval zou zijn",
            "Dat je het verschil volgend kwartaal vrijwel zeker opnieuw zult vinden"
          ],
          "answer": "Dat je zo’n verschil bijna nooit ziet als het toeval zou zijn",
          "why": "Een kleine p-waarde maakt toeval onwaarschijnlijk, meer niet. Hij zegt niet waardoor het verschil komt, of het belangrijk is, of dat het terugkomt. Misschien komen lastige aanvragen vaker op papier binnen."
        },
        {
          "q": "Veel analyses kun je zelf doen met een eenvoudige grafiek. Bij welke situatie vraag je het eerst een specialist in statistiek om hulp?",
          "options": [
            "Drie mensen vast aannemen, omdat het in een proef van twaalf weken iets beter leek te gaan",
            "Zien of een nieuwe controle werkt, nu het al zeven weken op rij beter gaat dan normaal",
            "De belangrijkste oorzaken kiezen uit 200 gevallen, waarvan drie er duidelijk uitspringen",
            "Papier met online vergelijken, waar 50% tegen 22% van de 300 aanvragen te laat is"
          ],
          "answer": "Drie mensen vast aannemen, omdat het in een proef van twaalf weken iets beter leek te gaan",
          "why": "Vaste mensen aannemen is duur en moeilijk terug te draaien, en het effect was klein en kort gemeten. Dan wil je weten of het toeval kan zijn. Bij de andere drie is het patroon met het blote oog te zien."
        }
      ],
      "practice": [
        {
          "q": "In een grafiek stijgen het aantal zieke collega’s en het aantal fouten samen. Toch hoeft het ene niet door het andere te komen. Wat kan er ook achter zitten? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Iets anders dat beide laat stijgen, zoals drukte",
            "De lijn die iemand in de grafiek heeft getekend",
            "Toeval, omdat er maar een paar weken gemeten zijn",
            "Een start in een heel rustige week, waarna beide vanzelf weer gewoon worden",
            "Een periode die is uitgekozen omdat het daarin zo leek"
          ],
          "answers": [
            "Iets anders dat beide laat stijgen, zoals drukte",
            "Toeval, omdat er maar een paar weken gemeten zijn",
            "Een start in een heel rustige week, waarna beide vanzelf weer gewoon worden",
            "Een periode die is uitgekozen omdat het daarin zo leek"
          ],
          "why": "Drukte kan mensen ziek maken en ook fouten geven. Begint de grafiek in een heel rustige week, dan gaan beide lijnen daarna vanzelf omhoog, terug naar normaal. Ook bij weinig weken of een handig gekozen periode lijkt er snel een verband. Kijk dus naar meer weken voordat je een oorzaak noemt. Een getekende lijn verandert de cijfers niet."
        },
        {
          "q": "Je wilt weten of iets echt de oorzaak van een probleem is. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Derde factor",
              "Iets anders, zoals drukte, dat twee dingen tegelijk laat stijgen"
            ],
            [
              "Terugval naar het gemiddelde",
              "Na een heel slechte week volgt vaak een gewonere, ook als je niets doet"
            ],
            [
              "P-waarde",
              "Hoe vaak je zo’n verschil zou zien als er alleen toeval in het spel was"
            ],
            [
              "Aan-uitproef",
              "Een verandering invoeren, stoppen en weer invoeren, om te zien of het probleem meebeweegt"
            ]
          ],
          "why": "Een derde factor en terugval naar het gemiddelde zijn twee redenen waarom je je kunt vergissen. Een kleine p-waarde maakt toeval onwaarschijnlijk. Een aan-uitproef is het sterkst, want je ziet het probleem reageren."
        }
      ],
      "situation": {
        "scene": "Het team toont een grafiek: in 8 weken stijgen onvolledige formulieren en wachttijd samen. De sponsor zegt: “Duidelijk. Neem er twee mensen bij die formulieren controleren.”",
        "ask": "Wat zeg je?",
        "model": "“Ze stijgen samen, maar ze volgen allebei het volume: het aandeel onvolledig blijft elke week rond 20%. Twee mensen kosten twee jaarsalarissen. Geef me vier weken om de controle aan te zetten en te kijken of de wachttijd bij gelijk volume zakt. Dan weten we of het de formulieren zijn.”",
        "rubric": [
          "Wijst op de derde factor volume",
          "Noemt de kosten van ongelijk hebben",
          "Stelt een aan-uit-proef voor met een duur"
        ],
        "pushback": {
          "lines": [
            "“Vier weken is te lang. De klanten wachten.”",
            "“Het verband is toch duidelijk? Een grafiek liegt niet.”"
          ],
          "model": "“Een tijdelijke controle zonder nieuwe mensen kunnen we morgen aanzetten, dan wachten klanten niet langer. De grafiek liegt niet, maar ze zegt alleen dat beide met het volume meegaan. Daarom toets ik het vóór u salarissen vastlegt.”",
          "rubric": [
            "Biedt een snelle, goedkope stap",
            "Zegt wat de grafiek wel en niet toont",
            "Koppelt toets aan het besluit"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom twee dingen die samen stijgen nog geen oorzaak bewijzen en hoe je de oorzaak wel toetst.",
      "terms": [
        {
          "term": "Derde factor",
          "def": "Een factor, zoals volume of seizoen, die twee dingen tegelijk laat stijgen en zo een schijnverband maakt."
        },
        {
          "term": "Terugval naar het gemiddelde",
          "def": "Het verschijnsel dat na een extreme waarde meestal een gewonere volgt, ook zonder ingreep."
        },
        {
          "term": "P-waarde",
          "def": "De kans op een verschil van deze grootte of groter door toeval alleen; zegt niets over de omvang of het belang."
        }
      ]
    },
    {
      "id": "pm.analyse.tollgate",
      "gist": "Bij de fasepoort van Analyse past de bewijslast bij de kosten van het besluit; je toont onzekerheid eerlijk en vraagt de sponsor vijf besluiten.",
      "title": "De analyse verdedigen aan de fasepoort",
      "pre": [
        {
          "q": "Uit je onderzoek komen twee voorstellen. Eén: een extra controle bij het formulier, twee dagen werk en in een dag terug te draaien. Twee: drie ontwerpers vast aannemen, voor € 285.000 per jaar. Hoeveel bewijs heb je per voorstel nodig?",
          "options": [
            "Voor beide evenveel, zodat je rapport overal dezelfde maat gebruikt",
            "Voor de controle weinig, want die draai je zo terug; voor de vaste mensen veel",
            "Voor beide zo veel mogelijk, want een fout besluit kost vertrouwen",
            "Voor de controle geen, want zo’n kleine stap mag je zonder uitleg nemen"
          ],
          "answer": "Voor de controle weinig, want die draai je zo terug; voor de vaste mensen veel",
          "why": "Hoe duurder een fout is en hoe moeilijker je hem terugdraait, hoe meer bewijs je nodig hebt. De controle kun je gewoon proberen. Vaste mensen neem je niet voor een week aan. Ook bij de controle zeg je wel waarom je hem voorstelt."
        }
      ],
      "parts": [
        {
          "id": "burden",
          "title": "Bewijs naar kosten van het besluit",
          "teach": [
            "Dezelfde analyse kan tot twee besluiten leiden: een controle bij het formulier (twee dagen werk, in een dag terug te draaien) en drie vaste ontwerpers (€ 285.000 per jaar). Bij de fasepoort past de bewijslast bij wat een fout kost. Bewijslast is hoeveel bewijs je nodig hebt voordat je mag besluiten.",
            "Een omkeerbare stap die weinig kost, zoals de controle, verdient een kleine proef met een voorspelling: een vergelijking en een run chart zijn genoeg. Een onomkeerbaar besluit, zoals drie vaste ontwerpers, vraagt meer: een proef met tijdelijke mensen, een tweede mening, soms een statisticus."
          ],
          "why": [
            "Bewijs kost tijd en geld. Voor een besluit dat je morgen kunt terugdraaien is veel bewijs verspilling, voor een besluit dat je niet kunt terugdraaien is weinig bewijs een gok.",
            "Een fout in een omkeerbaar besluit herstel je met een dag werk. Een fout in een onomkeerbaar besluit kost een jaar salarissen."
          ],
          "simpler": [
            "Denk aan een nieuwe jas kopen. Je past hem even en kunt hem terugbrengen, dus je hoeft niet lang te twijfelen. Een huis koop je niet zonder keuring, want dat draai je niet zomaar terug.",
            "Denk aan een proefrit tegenover een aankoop. Een proefrit kost een uur en kan niets kapotmaken. Een auto kopen zonder proefrit is een besluit dat je niet kunt terugdraaien."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "trial",
          "title": "Een proef met tijdelijke mensen",
          "teach": [
            "Voor een duur besluit is een proef de goedkope tussenstap. Stel dat een ontwerper € 95.000 per jaar kost, en een tijdelijke evenveel voor de weken dat die werkt. Een proef van vier weken met één tijdelijke kost dan 95.000 × 4/52, ongeveer € 7.300. Zet dat naast de € 95.000 per jaar van één vaste ontwerper: minder dan 8% van een jaar.",
            "Je leert er twee dingen van: of het effect de personeelsbezetting volgt, en hoe groot het effect is. Pas als dat blijkt, vraag je de sponsor om de vaste mensen. Komt het effect niet, dan heb je een klein bedrag uitgegeven en een groot besluit voorkomen."
          ],
          "why": [
            "Een proef kost een klein deel van een jaarsalaris. Zo koop je informatie voor een fractie van wat een verkeerd besluit zou kosten.",
            "Een proef toont wat er gebeurt als er meer capaciteit is, en dat is precies de vraag achter het besluit. Daarmee wordt een aanname een meting."
          ],
          "simpler": [
            "Denk aan huren voordat je koopt. Je woont een paar maanden in het huis en merkt of het bevalt. Het kost een klein deel van de koopsom en voorkomt dat je een verkeerde aankoop doet.",
            "Denk aan een tijdelijke kok in een restaurant voor een seizoen. Merk je dat de gasten vaker terugkomen, dan neem je hem vast aan. Zo niet, dan heb je weinig verloren."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "uncertainty",
          "title": "Onzekerheid eerlijk tonen",
          "teach": [
            "Zeg wat je weet (gemeten, met bron), hoe zeker je bent, wat je niet weet en wat je van mening zou doen veranderen. Een telling met de uitzondering werkt goed: “De rij verklaart de wachttijd in acht van tien weken; in twee weken niet, we weten nog niet waarom.”",
            "Een bereik is eerlijker dan een puntschatting. Zekerheid die je niet hebt, kost je geloofwaardigheid zodra een getal niet blijkt te kloppen. Twijfel die je niet hebt, ook. Een schijnprecisie zoals “80% zekerheid” klinkt hard, maar is zelden gemeten."
          ],
          "why": [
            "Een uitzondering die je zelf noemt, laat zien dat je de data hebt bekeken en niets verbergt. Vindt een toehoorder de uitzondering zelf, dan lijkt ze verzwegen.",
            "Een precies getal wekt de indruk dat het gemeten is. Is het gegokt, dan breekt je geloofwaardigheid zodra iemand ernaar vraagt."
          ],
          "simpler": [
            "Denk aan een weerbericht dat zegt: “Morgen is het droog, behalve rond de middag een bui in het oosten.” Daardoor vertrouw je het meer dan een bericht dat alleen zegt dat het morgen droog is.",
            "Denk aan een dokter die zegt: “Dit werkt bij de meeste patiënten, maar niet bij iedereen.” Hij laat zien wat hij weet en wat niet. Dat is geloofwaardiger dan “dit werkt altijd”."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "hippo",
          "title": "De HiPPO en de vijf besluiten",
          "teach": [
            "De mening van de best betaalde in de zaal (HiPPO, highest-paid person’s opinion) weegt vaak zwaarder dan de data. Vang dat op: laat de hypothesen en hun toetsen vooraf vastleggen, toon eerst de data en vraag dan pas het oordeel, en spreek de HiPPO vooraf onder vier ogen. Zijn ervaring is je beste hypothese, dus toets ze.",
            "Wat moet de sponsor aan het eind van Analyse besluiten? Eén: welke oorzaken Improve gaat aanpakken. Twee: of scope en doel nog kloppen. Drie: welk geld en welke mensen Improve krijgt. Vier: wie de oorzaken buiten het project beheert. Vijf: doorgaan, in welke vorm, of stoppen. Leg die vijf op één pagina voor, met je aanbeveling. Op een A3 is dit de linkerhelft: het verhaal van Define tot Analyse."
          ],
          "why": [
            "Mensen geven meer gewicht aan wie hoger in de organisatie staat. Een vooraf vastgelegde toets verplaatst de discussie van wie spreekt naar wat de data laten zien.",
            "Zonder vaste lijst drijft een fasepoort af naar wat het hardst klinkt. Een vaste lijst dwingt elke open vraag in een van vijf besluiten, zodat niets zonder eigenaar blijft."
          ],
          "simpler": [
            "Denk aan een vergadering waar de directeur als eerste zegt wat hij denkt. De rest knikt. Laat je eerst de cijfers zien en vraag dan pas wat hij denkt, dan toetst hij zijn mening aan de cijfers in plaats van ze te overstemmen.",
            "Denk aan een checklist voor het opstijgen met een vaste reeks punten. Omdat de punten vastliggen, wordt niets overgeslagen en hoeft de gezagvoerder niet op het geheugen te vertrouwen. Vijf vaste besluiten doen hetzelfde voor de sponsor."
          ],
          "example": {
            "kind": "faded",
            "text": "Je analyse geeft twee mogelijke besluiten. A: een verplichte tekening in het formulier, twee dagen werk, in een dag terug te draaien; bewijs: 22% tegen 50% te laat per kanaal en een kleine proef. B: drie vaste ontwerpers, 3 × € 95.000 = € 285.000 per jaar; bewijs: in acht van tien weken volgt de wachttijd de rij. Het hoofd van de eenheid zegt: “Het ligt aan de personeelsbezetting, dat weet ik al jaren. Neem drie mensen aan.”",
            "ask": "Welke bewijslast vraag je voor elk besluit, en wat leg je de sponsor voor?",
            "reveal": "A is licht, omkeerbaar en goedkoop: het bewijs is genoeg; je doet het als proef met een voorspelling en meet vier weken. B is duur en onomkeerbaar: acht van tien weken is sterk, maar niet zeker, en twee weken vielen erbuiten. Je stelt een proef van zes weken voor met twee tijdelijke ontwerpers: 2 × € 95.000 × 6/52 = € 21.923, ongeveer 8% van een jaar van de drie.\n\nZeg vooraf onder vier ogen tegen het hoofd van de eenheid: “Uw ervaring is mijn beste hypothese; ik toets haar tegen data voor we vastleggen.” Op de fasepoortpagina: aanbeveling A direct, B na de proef, en de vijf besluiten met de onzekerheid in woorden (“acht van tien weken, twee afwijkend”)."
          },
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We hebben genoeg bewijs. Laten we nu beslissen.”",
      "recall": [
        {
          "q": "Je hebt twee voorstellen: een tekening verplicht maken in het formulier (zo terug te draaien) en drie ontwerpers vast aannemen (€ 285.000 per jaar). De sponsor wil dat je beide even streng onderbouwt. Wat stel je het beste voor?",
          "kind": "best",
          "options": [
            "De tekening gewoon uitproberen, en eerst tijdelijke ontwerpers inzetten voordat je vaste aanneemt",
            "Beide zo streng mogelijk onderbouwen, zodat niemand later kritiek op je rapport heeft",
            "Beide licht onderbouwen, want je onderzoek wijst bij allebei dezelfde kant op",
            "De tekening onderbouwen, en het besluit over de ontwerpers aan de sponsor overlaten"
          ],
          "answer": "De tekening gewoon uitproberen, en eerst tijdelijke ontwerpers inzetten voordat je vaste aanneemt",
          "close": "Beide zo streng mogelijk onderbouwen, zodat niemand later kritiek op je rapport heeft",
          "why": "Een kleine stap die je kunt terugdraaien, mag je proberen. Voor een duur besluit wil je eerst zien dat het werkt. Beide streng is goed bedoeld, en nodig als het bedrijf voor elk besluit dezelfde regels eist, maar kost weken voor een formulier."
        },
        {
          "q": "Je wilt zes weken lang uitproberen of drie extra planners helpen. Een planner kost € 78.000 per jaar. Een tijdelijke planner kost per week ongeveer hetzelfde als een vaste. Wat kost je proef?",
          "options": [
            "€ 4.500",
            "€ 9.000",
            "€ 27.000",
            "€ 117.000"
          ],
          "answer": "€ 27.000",
          "why": "Eén planner kost € 78.000 gedeeld door 52, dus € 1.500 per week. Drie planners, zes weken lang: € 27.000. Bij € 9.000 reken je met één planner, bij € 4.500 met één week. Zo’n bedrag helpt de sponsor om ja te zeggen tegen een proef.",
          "hint": "Reken eerst uit wat één planner per week kost. Denk dan aan het aantal planners en weken."
        },
        {
          "q": "Volgende week presenteer je waarom aanvragen te laat zijn. De ontwerpdirecteur, de hoogste baas in de zaal, zegt nu al: “Het is gewoon een tekort aan mensen.” Hoe voorkom je dat zijn mening het onderzoek vervangt?",
          "options": [
            "Je neemt zijn oorzaak over en onderzoekt die later, als iemand erom vraagt",
            "Je noemt zijn idee niet in de presentatie, zodat de data voor zich spreken",
            "Je bespreekt vooraf met hem hoe je zijn idee toetst, en begint in de zaal met de cijfers",
            "Je laat hem als eerste spreken, zodat hij zich gehoord voelt en daarna openstaat voor cijfers"
          ],
          "answer": "Je bespreekt vooraf met hem hoe je zijn idee toetst, en begint in de zaal met de cijfers",
          "why": "Zijn idee kan kloppen, dus toets je het net als elk ander. Vooraf praten voorkomt dat hij in de zaal wordt verrast. Spreekt hij als eerste, dan durft bijna niemand hem nog tegen te spreken."
        },
        {
          "q": "Je keek tien weken lang hoeveel aanvragen er lagen en hoe lang ze wachtten. In acht weken was het zoals je dacht: veel aanvragen en lang wachten, of weinig en kort. In twee weken niet. Hoe vertel je dat eerlijk en bruikbaar aan de sponsor?",
          "options": [
            "“Meer aanvragen zorgen ervoor dat werk langer blijft liggen.”",
            "“Ik weet met 80% zekerheid dat meer aanvragen de oorzaak zijn.”",
            "“Er zijn aanwijzingen dat aanvragen een rol spelen, maar er is meer onderzoek nodig.”",
            "“In acht van de tien weken klopte het. In twee weken niet, en ik weet nog niet waarom.”"
          ],
          "answer": "“In acht van de tien weken klopte het. In twee weken niet, en ik weet nog niet waarom.”",
          "why": "Zo weet de sponsor hoe sterk je bewijs is en wat je nog niet weet. “Acht van de tien” is een telling, geen 80% zekerheid. Zeg je alleen dát het zo is, dan verzwijg je twee weken. En “meer onderzoek nodig” helpt hem niet kiezen."
        }
      ],
      "practice": [
        {
          "q": "Je hebt de oorzaken van een probleem gevonden en wilt aan de oplossingen beginnen. Eerst praat je met de sponsor. Welke besluiten neemt hij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Welke oorzaken het project gaat aanpakken",
            "Wie van het team morgen welke stap uitwerkt",
            "Wie de schuld van het probleem krijgt",
            "Hoeveel geld en mensen het project daarvoor krijgt",
            "Of het project doorgaat, verandert of stopt"
          ],
          "answers": [
            "Welke oorzaken het project gaat aanpakken",
            "Hoeveel geld en mensen het project daarvoor krijgt",
            "Of het project doorgaat, verandert of stopt"
          ],
          "why": "De sponsor gaat over richting, geld en doorgaan. Wie morgen wat doet, regel jij met het team. Een schuldige zoeken lost niets op en zorgt dat mensen fouten gaan verbergen."
        },
        {
          "q": "Je bereidt een gesprek met de sponsor voor: je laat zien wat de oorzaak van een probleem is en vraagt om een besluit. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Bewijslast",
              "Hoeveel je moet laten zien: meer als een fout besluit duur is"
            ],
            [
              "HiPPO",
              "De mening van de best betaalde persoon in de zaal"
            ],
            [
              "Linkerhelft van de A3",
              "Het verhaal tot nu toe op één blad: situatie, doel en oorzaak"
            ],
            [
              "Proef met een voorspelling",
              "Een kleine stap uitproberen, en vooraf zeggen wat je verwacht"
            ]
          ],
          "why": "Hoe hoger de bewijslast, hoe meer je hebt aan een proef vooraf. Een HiPPO (highest paid person’s opinion) kan een onderzoek overstemmen. Een A3 met links het hele verhaal houdt het gesprek bij de feiten."
        }
      ],
      "situation": {
        "scene": "Morgen is de fasepoort van Analyse. De sponsor mailt: “Zet alleen de goede nieuws op de pagina, de stuurgroep wil geen twijfel horen.” Je hebt twee weken afwijkend en een oorzaak buiten je scope.",
        "ask": "Wat antwoord je?",
        "model": "“Ik leg de aanbevelingen voorop, helder en kort. De twee afwijkende weken en de oorzaak buiten onze scope zet ik in één regel eronder, zodat niemand later zegt dat we het wisten. Als de stuurgroep op twijfel afknapt, kan ze op dit besluit niet vertrouwen. Zullen we samen de formulering lezen?”",
        "rubric": [
          "Begint met de aanbevelingen",
          "Houdt de onzekerheid zichtbaar, in één regel",
          "Biedt aan de formulering samen te lezen"
        ],
        "pushback": {
          "lines": [
            "“Twijfel brengt de stuurgroep in de war en we verliezen ons momentum.”",
            "“Als je het niet noemt, komt het ook niet aan de orde. Waarom jezelf kwetsbaar maken?”"
          ],
          "model": "“Eén regel verwart niemand, en een verrassing later kost meer momentum dan twijfel nu. Ik maak me niet kwetsbaar maar betrouwbaar: de stuurgroep weet dan waar we zeker van zijn en waar we nog toetsen.”",
          "rubric": [
            "Weegt eerlijkheid tegen momentum",
            "Noemt de kosten van een verrassing later",
            "Kiest betrouwbaarheid"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit hoeveel bewijs je per besluit vraagt en waarom je onzekerheid in woorden toont.",
      "terms": [
        {
          "term": "Bewijslast",
          "def": "Het bewijs dat je vraagt voor een besluit; groter als het besluit duur of onomkeerbaar is."
        },
        {
          "term": "HiPPO",
          "def": "De mening van de best betaalde persoon in de zaal (highest-paid person’s opinion), die vaak zwaarder weegt dan data."
        },
        {
          "term": "Linkerhelft",
          "def": "Het verhaal van Define tot Analyse op één blad: achtergrond, huidige situatie, doel en oorzaakanalyse."
        }
      ]
    },
    {
      "id": "pm.analyse.valueadd",
      "gist": "Sorteer elke stap van de kaart: waarde toevoegend, noodzakelijk maar niet waarde toevoegend, of verspilling uit de acht van Measure.",
      "title": "Waarde toevoegend of niet",
      "pre": [
        {
          "q": "Je bekijkt alle stappen die een aanvraag doorloopt, van binnenkomst tot klaar. Sommige stappen leveren de klant iets op, andere niet. Hoe herken je een stap die waarde toevoegt?",
          "options": [
            "De stap duurt lang, want aan de zware stappen is het meeste werk besteed",
            "De klant zou ervoor betalen, er verandert iets en het gaat in één keer goed",
            "De medewerker vindt de stap belangrijk, want die kent het werk het best",
            "De stap staat in de procedure, want daar is ooit goed over nagedacht"
          ],
          "answer": "De klant zou ervoor betalen, er verandert iets en het gaat in één keer goed",
          "why": "Waarde bekijk je door de ogen van de klant. Een lange stap, een stap uit de procedure of een stap die een collega belangrijk vindt, kan voor de klant toch niets opleveren, zoals iets twee keer controleren."
        }
      ],
      "parts": [
        {
          "id": "classes",
          "title": "Drie klassen voor elke stap",
          "teach": [
            "In DMAIC vraagt Analyse ook aan het proces zelf waar de tijd blijft. Neem elke stap van de kaart uit Measure en sorteer hem in een van drie klassen. Waarde toevoegend (VA): de klant zou ervoor betalen, de stap verandert het item of de dienst en hij gaat in één keer goed. Noodzakelijk maar niet waarde toevoegend: de klant zou niet betalen, maar het is vereist, door wet, veiligheid of contract. Verspilling: de rest, zoals wachten, herwerk of overbewerking, terug te voeren op de acht verspillingen uit Measure.",
            "Stel per stap drie vragen. Zou de klant ervoor betalen als hij het zag? Verandert het het item? Gaat het in één keer goed? Drie keer ja is waarde toevoegend. “Nee, maar het moet” is noodzakelijk. “Nee” is verspilling: benoem welke van de acht. Doe het met de mensen die het werk doen, niet aan een bureau. De indeling is een oordeel, dus bespreek haar; de uitkomst is een gesprek, geen meting."
          ],
          "why": [
            "De klant betaalt voor wat zijn aanvraag verandert, dus daar begint de definitie. Wat hij niet ziet of niet wil, kost tijd zonder dat het hem iets oplevert.",
            "Wie het werk doet, weet wat een stap in de praktijk doet en waarom hij bestaat. Een indeling aan een bureau mist dat, en dan voelt niemand zich er eigenaar van."
          ],
          "simpler": [
            "Denk aan een restaurantbezoek. De gast betaalt voor het eten. Het afwassen moet gebeuren omdat de hygiëne dat eist, maar niemand betaalt ervoor. Een bord dat opnieuw gemaakt moet worden omdat het mislukte, is pure verspilling.",
            "Denk aan het opruimen van een zolder met het hele gezin. Samen beslis je wat bewaard wordt, wat moet blijven en wat weg kan. Iedereen kent de spullen uit zijn eigen hoek, dus de keuzes kloppen en worden gedragen."
          ],
          "model": {
            "id": "pm.analyse.valueadd.classes",
            "after": 1
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "calc",
          "title": "Hoeveel van de tijd telt",
          "teach": [
            "Reken uit. Procestijd is de uren werk zelf; doorlooptijd is de tijd van aanvraag tot klaar, wachten inbegrepen. Tel de uren van elke klasse op en deel door de procestijd: dat is het aandeel van het werk. Deel ook door de doorlooptijd: dat aandeel van de tijd heet flow efficiency (stroomrendement), en op kantoor is het vaak maar een paar procent. Houd de twee getallen naast elkaar, want een hoog aandeel van het werk en een klein aandeel van de tijd zeggen elk iets anders."
          ],
          "why": [
            "Het werk zelf is maar een deel van de tijd die een aanvraag onderweg is. Twee noemers geven twee verhalen: hoe nuttig het werk is, en hoe weinig van de tijd eraan besteed wordt."
          ],
          "simpler": [
            "Denk aan een reis van huis naar een vakantiebestemming. Het rijden zelf is maar een klein deel van de hele dag, want je staat ook in de file en wacht bij de grens. Tel je alleen het rijden, dan lijkt de reis veel korter dan hij voelde."
          ],
          "pictures": [
            {
              "id": "pm.analyse.valueadd.strip",
              "alt": "Stroom van de zeven stappen van een aanvraag, elk met zijn klasse en tijd: verspilling, waarde toevoegend of noodzakelijk."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Je sorteert de kaart van een aanvraag bij de netbeheerder met de mensen die het werk doen. Ontvangen en registreren: verspilling, 0,25 uur (dezelfde gegevens opnieuw typen is overbewerking). Volledigheid controleren: verspilling, 0,5 uur (inspectie omdat 3 van de 10 aanvragen onvolledig zijn). Aansluiting ontwerpen: waarde toevoegend, 1,5 uur. Offerte schrijven: noodzakelijk, 0,5 uur (de netbeheerder moet een prijs geven). Klant accepteert: noodzakelijk, 0,25 uur. Monteurs inplannen: noodzakelijk, 0,25 uur. Datum bevestigen: noodzakelijk, 0,25 uur.\n\nVan de 3,5 uur is 1,5 uur waarde toevoegend (43%), 1,25 uur noodzakelijk (36%) en 0,75 uur verspilling (21%). Van de 72 uur doorlooptijd is 1,5 uur waarde toevoegend: 2,1%."
          },
          "ask": [
            "r0",
            "r1",
            "c1"
          ]
        },
        {
          "id": "care",
          "title": "Twee valkuilen bij het sorteren",
          "teach": [
            "Let op twee dingen. Verspilling zit in het ontwerp van de stap, niet in de persoon: zeg wat in de weg zit, niet wie het doet. En noodzakelijk is niet voor altijd: vraag of de eis van de eigenaar kan veranderen. Een controle die bestaat omdat er fouten zijn, is verspilling die je pas kunt schrappen als de oorzaak van de fouten weg is; tot dan blijft ze staan."
          ],
          "why": [
            "Een stap is zelden zomaar zinloos; hij is meestal een antwoord op een fout of een eis. Haal je hem weg zonder de oorzaak, dan komt het probleem terug."
          ],
          "simpler": [
            "Denk aan een emmer onder een lekkend dak. De emmer is eigenlijk verspilling, maar je haalt hem pas weg als het dak is gerepareerd. Eerst de oorzaak, dan pas weg met wat het gevolg opvangt."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Elke stap is nodig, anders stond hij er niet.”",
      "recall": [
        {
          "q": "Een verzekeraar doet 56 uur over een schadeclaim. In die tijd wordt er 8 uur echt aan gewerkt. Van dat werk heeft de klant bij 2,8 uur echt iets: dat voegt waarde toe. Welk deel van het werk voegt waarde toe?",
          "options": [
            "5%",
            "35%",
            "54%",
            "65%"
          ],
          "answer": "35%",
          "why": "De vraag gaat over het werk, dus deel je door 8 uur: 2,8 ÷ 8 = 35%. De rest van het werk is bijvoorbeeld controleren of overtypen. Deel je door de hele 56 uur, dan kom je op 5% en tel je het wachten mee.",
          "hint": "Er staan twee tijden in de vraag. Kijk door welke van de twee je moet delen."
        },
        {
          "q": "Een aanvraag is na 72 uur klaar. In die tijd gebeurt er 1,5 uur werk waar de klant echt iets aan heeft. Welk deel van de 72 uur is dat?",
          "options": [
            "0,2%",
            "2,1%",
            "21%",
            "43%"
          ],
          "answer": "2,1%",
          "why": "1,5 ÷ 72 is ongeveer 0,021, dus 2,1%. Zo’n klein getal is heel gewoon: de meeste tijd ligt een aanvraag te wachten. Daarom levert minder wachten meestal meer op dan sneller werken."
        },
        {
          "q": "Je verdeelt de stappen van een proces in soorten: waarde voor de klant, noodzakelijk of verspilling. Bij elke nieuwe stroomaansluiting hoort een veiligheidscontrole van een half uur, omdat de wet dat eist. De klant betaalt er niet apart voor. Welke soort is dit?",
          "options": [
            "Waarde voor de klant, want zijn aansluiting wordt er veiliger van",
            "Verspilling, want de klant betaalt er niet voor en het kost tijd",
            "Noodzakelijk, want de wet eist de controle bij elke aansluiting",
            "Wachttijd, want tijdens de controle ligt de aansluiting stil"
          ],
          "answer": "Noodzakelijk, want de wet eist de controle bij elke aansluiting",
          "why": "Je mag de stap niet schrappen, dus het is geen verspilling. De klant kiest er ook niet voor, dus het is geen waarde in deze indeling. Wat je wel kunt doen: zorgen dat de controle vlot en in één keer goed gaat."
        },
        {
          "q": "Een medewerker controleert elke dag of aanvragen compleet zijn. Bij 30% ontbreekt er iets. De controle voegt voor de klant niets toe: als aanvragen compleet binnenkwamen, was hij niet nodig. Wat doe je ermee?",
          "options": [
            "Eerst zorgen dat aanvragen compleet binnenkomen, en daarna de controle schrappen",
            "De controle houden zoals hij is, want zonder controle komen fouten bij ontwerp terecht",
            "De controle uitbreiden, want zo vind je ook de laatste fouten nog",
            "De controle nu schrappen, zodat de klant meteen een dag minder wacht"
          ],
          "answer": "Eerst zorgen dat aanvragen compleet binnenkomen, en daarna de controle schrappen",
          "why": "Zo’n controle is verspilling die ergens anders ontstaat. Schrap je hem nu, dan gaan de fouten door naar ontwerp en kost het herstel meer. Haal dus eerst de oorzaak weg, bijvoorbeeld met een beter formulier."
        }
      ],
      "practice": [
        {
          "q": "Je bekijkt een proces stap voor stap en wilt weten welke stappen waarde toevoegen voor de klant. Welke vragen stel je bij elke stap? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Zou de klant hiervoor willen betalen?",
            "Staat deze stap in onze procedure?",
            "Verandert deze stap echt iets aan het product of de dienst?",
            "Gaat deze stap in één keer goed?",
            "Vindt de medewerker deze stap belangrijk?"
          ],
          "answers": [
            "Zou de klant hiervoor willen betalen?",
            "Verandert deze stap echt iets aan het product of de dienst?",
            "Gaat deze stap in één keer goed?"
          ],
          "why": "Alleen als het antwoord op deze drie vragen ja is, voegt een stap waarde toe. Een stap kan in de procedure staan of belangrijk lijken en de klant toch niets opleveren, zoals een extra handtekening."
        },
        {
          "q": "Je bekijkt een aanvraag stap voor stap: wat heeft de klant eraan, en hoe lang duurt het geheel? Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Waarde toevoegend",
              "De klant zou ervoor betalen en het gaat in één keer goed"
            ],
            [
              "Noodzakelijk maar niet waarde toevoegend",
              "De klant betaalt er niet voor, maar wet of contract eist het"
            ],
            [
              "Verspilling",
              "Niet nodig voor de klant en niet vereist"
            ],
            [
              "Doorlooptijd",
              "De tijd van aanvraag tot klaar, wachten inbegrepen"
            ]
          ],
          "why": "Vraag bij een stap eerst of de klant ervoor zou betalen. Zo niet, vraag dan of een wet of contract hem eist. Is het antwoord twee keer nee, dan is het verspilling en kan de stap weg. De doorlooptijd gaat niet over één stap, maar over de hele aanvraag van begin tot eind."
        }
      ],
      "situation": {
        "scene": "Je sorteert de kaart met de planners. De planner van stap 1 zegt: “Mijn stap is verspilling, zegt je lijst? Ik doe dit al twintig jaar. Wil je dat ik ontslag neem?”",
        "ask": "Wat zeg je?",
        "model": "“Nee, het gaat niet over jou. De stap, dezelfde gegevens opnieuw typen, kost tijd waar de klant niets van merkt; dat zit in het ontwerp van het proces. Jouw werk blijft nodig. Ik wil met jou kijken hoe we het typen weghalen zodat je tijd overhoudt voor wat de klant wel waardeert.”",
        "rubric": [
          "Scheidt de stap van de persoon",
          "Zegt wat de klant er niet van merkt",
          "Biedt aan samen te verbeteren"
        ],
        "pushback": {
          "lines": [
            "“Maar mijn stap is wel nodig, anders hebben we geen dossier.”",
            "“Jullie meten alleen wat de klant ziet. Het intern werk telt dan niet.”"
          ],
          "model": "“Het dossier is nodig, het typen is dat niet: gaan de gegevens uit het formulier rechtstreeks het systeem in, dan blijft het dossier. En intern werk telt: het is noodzakelijk als het vereist is. We schrappen niets zonder te vragen wat het nodig maakt.”",
          "rubric": [
            "Scheidt dossier van typen",
            "Erkent noodzakelijk intern werk",
            "Belooft vragen te stellen vóór schrappen"
          ]
        }
      },
      "sayIt": "Leg een planner in 60 seconden uit hoe je een stap als waarde toevoegend, noodzakelijk of verspilling sorteert, zonder dat het over de persoon gaat.",
      "terms": [
        {
          "term": "Waarde toevoegend",
          "def": "Een stap waarvoor de klant zou betalen, die het item of de dienst verandert en in één keer goed gaat."
        },
        {
          "term": "Noodzakelijk maar niet waarde toevoegend",
          "def": "Een stap die de klant niet zou betalen maar die vereist is door wet, veiligheid of contract."
        }
      ]
    },
    {
      "id": "pm.analyse.waiting",
      "gist": "Het werk wacht waar het sneller aankomt dan het vertrekt of tot een batch vol is; een WIP-limiet alleen verplaatst de wachttijd.",
      "title": "Waar het werk wacht",
      "pre": [
        {
          "q": "Klanten sturen de hele week aanvragen in. De ontwerpafdeling haalt ze op maandag op, één keer per week. Veel aanvragen liggen dagen stil voordat iemand eraan begint. Wat verklaart dat het best?",
          "options": [
            "Het proces heeft veel stappen, en tussen de stappen gaat telkens wat tijd verloren",
            "De ontwerpafdeling heeft weinig zin in nieuwe aanvragen en stelt ze uit",
            "De klant reageert te traag, waardoor de aanvraag tot zijn antwoord stil ligt",
            "De aanvragen worden opgespaard: wie op dinsdag komt, wacht bijna een week"
          ],
          "answer": "De aanvragen worden opgespaard: wie op dinsdag komt, wacht bijna een week",
          "why": "Werk opsparen en in één keer doorgeven heet batchen. Gemiddeld wacht een aanvraag dan een halve week, ook als iedereen hard werkt. Haal je elke dag aanvragen op, dan verdwijnt bijna al dat wachten."
        }
      ],
      "parts": [
        {
          "id": "mostly",
          "title": "Doorlooptijd is vooral wachten",
          "teach": [
            "Doorlooptijd is de tijd van aanvraag tot klaar, wachten inbegrepen. De bewerkingstijd is alleen het werk zelf. In de kaart van zeven stappen uit Measure is de doorlooptijd 72 uur en de bewerkingstijd 3,5 uur. Dat laat 68,5 uur wachten over: 95% van de doorlooptijd. Het proces werkt dus maar een klein deel van de tijd; de rest ligt stil."
          ],
          "why": [
            "Een aanvraag wordt maar een klein deel van de tijd bewerkt en ligt de rest stil. Wachten verkorten levert daarom veel meer op dan het werk zelf sneller doen."
          ],
          "simpler": [
            "Denk aan een pakket dat per post komt. Onderweg wordt het maar kort gesorteerd en bezorgd, en de meeste dagen ligt het in een depot of een wagen. De reis duurt lang door het wachten, niet door het werk."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "rank",
          "title": "Waar wacht het langst",
          "teach": [
            "Zet de wachttijden per stap op een rij en rangschik ze van groot naar klein, zoals in een pareto (de grafiek met de grootste oorzaak eerst): 28,8 uur voor ontwerp, 16 uur voor de controle, en de overige vier samen 23,7 uur. De twee grootste, 44,8 uur, zijn 65% van het wachten. Begin daar."
          ],
          "why": [
            "Wachttijden verschillen sterk in grootte, en de tijd die je wint is de wachttijd die je weghaalt. Eén ingreep bij een grote wachttijd haalt veel uren weg, dezelfde moeite bij een kleine maar weinig."
          ],
          "simpler": [
            "Denk aan een verhuizing met een volle auto. Je pakt eerst de grootste kasten, niet de kleine doosjes. Zo is de auto het snelst leeg, en de kleine dingen bewaar je voor het eind."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "batch",
          "title": "Rijen en batches",
          "teach": [
            "Werk wacht om twee redenen: het komt sneller aan dan het vertrekt, of het wordt vastgehouden tot een batch vol is. Een batch is een groep werk die samen wordt doorgegeven. Elke overdracht is een rij: het werk ligt bij de een en wacht tot de ander eraan toe is. Meer overdrachten betekent meer rijen. Kijk bij elke grote wachttijd naar twee dingen: hoe het werk wordt overgedragen en of de volgende stap genoeg capaciteit heeft.",
            "Batchen rekent eenvoudig. Komen aanvragen gelijkmatig binnen en pakt ontwerp ze eens per week op, dan wacht een aanvraag gemiddeld de helft van vijf werkdagen: 2,5 dagen, 20 uur. Bij een dagelijkse overdracht is het een halve dag, 4 uur. In een wachttijd van 28,8 uur zit dus 20 uur batch; de overige 8,8 uur is echte rij. Dagelijks overdragen scheelt 16 uur."
          ],
          "why": [
            "Werk dat sneller aankomt dan het vertrekt, hoopt zich op. Werk dat op een groep wacht, ligt stil terwijl de volgende stap misschien al vrij is.",
            "Bij een vaste overdrachtsdag komen aanvragen verspreid over de week binnen. Wie vlak ervoor komt, wacht kort, wie er net na komt de hele week, dus gemiddeld de helft."
          ],
          "simpler": [
            "Denk aan een wasstraat met een rij auto’s. De auto’s staan stil, niet omdat het wassen lang duurt, maar omdat er maar één tegelijk naar binnen kan. Een rij ontstaat waar werk sneller aankomt dan het kan vertrekken.",
            "Denk aan een bus die één keer per dag rijdt. Wie net na vertrek aankomt, wacht de hele dag, wie net ervoor komt wacht bijna niet. Gemiddeld wacht iedereen dus de helft van de tussentijd."
          ],
          "example": {
            "kind": "worked",
            "text": "In de kaart van zeven stappen is de wachttijd voor ontwerp 28,8 uur: de 3,6 dagen uit Measure, omgerekend in uren van acht, 3,6 × 8 = 28,8. Ontwerp pakt aanvragen op maandag op. Een wekelijkse overdracht geeft 2,5 dagen of 20 uur batchwachttijd; de overige 8,8 uur is rij.\n\nDagelijks overdragen laat gemiddeld 4 uur batchwachttijd over: 8,8 + 4 = 12,8 uur. Dat is 16 uur minder en de doorlooptijd gaat van 72 naar 56 uur, 7 dagen. Het kost een afspraak, geen mensen."
          },
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "cap",
          "title": "Een limiet verplaatst de rij",
          "teach": [
            "Een limiet op het werk in uitvoering (WIP-limiet, van work in progress) alleen verplaatst de wachttijd. Little’s wet zegt: doorlooptijd = werk in uitvoering gedeeld door doorvoer, het aantal aanvragen dat per week klaar komt. Bij familie C (een groep gelijksoortige aanvragen): 120 open aanvragen en 30 per week is 4 weken. Begrens je ontwerp op 60 open aanvragen en blijft de doorvoer 30, dan wachten de andere 60 vóór de begrenzing: de klant wacht nog steeds 4 weken.",
            "Een limiet maakt de rij zichtbaar en dwingt tot een keuze. De doorlooptijd daalt pas als de doorvoer stijgt of de instroom daalt."
          ],
          "why": [
            "Little’s wet zegt dat wachttijd volgt uit hoeveel er open staat en hoeveel er per week klaar komt. Verplaats je werk naar vóór de limiet, dan blijft het open staan en verandert er voor de klant niets.",
            "Een limiet verandert niet hoeveel er binnenkomt of klaar komt. Alleen die twee bepalen de totale wachttijd."
          ],
          "simpler": [
            "Denk aan een winkel met een paar kassa’s. De rij staat buiten of binnen, maar de klanten wachten even lang, want de kassa’s verwerken evenveel mensen. Pas als er een kassa bij komt of minder klanten binnenkomen, wordt het wachten korter.",
            "Denk aan een bad dat vol loopt terwijl de afvoer traag werkt. Een hekje in het bad houdt het water niet weg, het staat gewoon aan een andere kant. Alleen een snellere afvoer of een kleinere kraan helpt."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Zet een limiet op het aantal open aanvragen, dan is de doorlooptijd vanzelf korter.”",
      "recall": [
        {
          "q": "Een vergunningsaanvraag heeft een doorlooptijd van 6 werkdagen van 8 uur. Het werk eraan kost 12 uur. Welk deel van de doorlooptijd is wachten?",
          "options": [
            "25%",
            "33%",
            "75%",
            "92%"
          ],
          "answer": "75%",
          "why": "6 dagen zijn 48 werkuren, dus 36 uur wachten: 36 ÷ 48 = 75%. 25% is het deel werk, bij 33% zet je het werk tegen het wachten en bij 92% reken je met dagen van 24 uur.",
          "hint": "Zet doorlooptijd en werk eerst in dezelfde eenheid."
        },
        {
          "q": "Elke werkdag komen er ongeveer evenveel aanvragen binnen. De ontwerpafdeling haalt ze één keer per week op, dus om de vijf werkdagen. Hoe lang ligt een aanvraag gemiddeld te wachten tot hij wordt opgehaald?",
          "options": [
            "1 werkdag",
            "2,5 werkdagen",
            "4 werkdagen",
            "5 werkdagen"
          ],
          "answer": "2,5 werkdagen",
          "why": "Wie net te laat is, wacht vijf dagen, en wie net op tijd is bijna niets. Gemiddeld is dat de helft: 2,5 werkdagen. Haal je elke dag op, dan wordt het een halve dag."
        },
        {
          "q": "Er zijn 120 aanvragen in behandeling en elke week komen er 30 klaar. Een klant wacht dus vier weken. Je spreekt af dat de ontwerpafdeling er hooguit 60 tegelijk aanneemt; de andere 60 wachten ervoor. Er komen er nog steeds 30 per week klaar. Hoe lang wacht een klant nu?",
          "options": [
            "Twee weken, want er liggen nu 60 aanvragen bij ontwerp",
            "Nog steeds vier weken, want er wachten er samen nog 120",
            "Langer dan vier weken, want ontwerp werkt aan minder aanvragen tegelijk",
            "Drie weken, want de helft van de aanvragen gaat nu sneller"
          ],
          "answer": "Nog steeds vier weken, want er wachten er samen nog 120",
          "why": "De rij is verplaatst, niet korter: 120 aanvragen bij 30 per week is nog altijd vier weken. De klant merkt het pas als er meer per week klaar komen of er minder binnenkomen. Dit verband heet de wet van Little."
        },
        {
          "q": "Een aanvraag ligt onderweg een paar keer stil: 16 uur voor de controle, 28,8 uur voor ontwerp, 6 uur voor de offerte, 8 uur tot de klant akkoord geeft, 6 uur voor het inplannen en 3,7 uur voor de bevestiging. Waar kijk je het eerst naar?",
          "options": [
            "Inplannen en bevestigen, want die laatste stappen zijn het snelst te verbeteren",
            "De offerte en het akkoord van de klant, want daar heeft de klant zelf mee te maken",
            "De zes plekken op volgorde van het proces, zodat je er geen overslaat",
            "Ontwerp en de controle, want daar zit samen 65% van het wachten"
          ],
          "answer": "Ontwerp en de controle, want daar zit samen 65% van het wachten",
          "why": "Daar valt de meeste tijd te winnen: 44,8 van de 68,5 uur. Een kleine wachttijd is misschien makkelijk op te lossen, maar de klant merkt er weinig van. Alle zes tegelijk aanpakken verdeelt je aandacht."
        }
      ],
      "practice": [
        {
          "q": "Aan een aanvraag wordt één uur gewerkt, maar hij is pas na een week klaar. De rest van de tijd ligt hij ergens stil. Waardoor kan werk zo blijven liggen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Er komt sneller werk binnen dan er klaar komt",
            "De medewerkers werken te langzaam aan de aanvraag",
            "Het proces is met te weinig stappen getekend",
            "De klant heeft zelf geen haast met zijn aanvraag",
            "Collega’s sparen aanvragen op en geven ze in één keer door"
          ],
          "answers": [
            "Er komt sneller werk binnen dan er klaar komt",
            "Collega’s sparen aanvragen op en geven ze in één keer door"
          ],
          "why": "Komt er meer binnen dan er klaar komt, dan groeit de stapel. Spaar je aanvragen op, dan wacht de eerste op de laatste. Sneller werken helpt nauwelijks: van dat ene uur kun je hooguit een paar minuten afhalen, en de week blijft een week."
        },
        {
          "q": "Aanvragen liggen in een proces op verschillende plekken te wachten. Je wilt weten waardoor, en je begint waar het meeste te winnen is. Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "Per stap opschrijven hoe lang werk ervoor ligt te wachten",
            "Die wachttijden op volgorde zetten, van lang naar kort",
            "De langste of de twee langste kiezen",
            "Op die plek gaan kijken waarom het werk blijft liggen"
          ],
          "why": "Eerst weet je waar het werk wacht, dan kies je de plek die het meeste scheelt, en pas daar zoek je naar de oorzaak. Begin je meteen met oorzaken, dan los je misschien een wachttijd op die er nauwelijks toe doet."
        }
      ],
      "situation": {
        "scene": "Het team ziet de wachtrij voor ontwerp en wil een limiet: “Maximaal 20 open aanvragen in ontwerp, dan is het opgelost.” Het ontwerpteam heeft dezelfde capaciteit als nu.",
        "ask": "Wat zeg je?",
        "model": "“Een limiet maakt de rij zichtbaar, en dat is al iets. Maar met dezelfde capaciteit gaat de doorvoer niet omhoog, dus de aanvragen wachten dan vóór de limiet; de klant merkt niets. Laten we naast de limiet kijken naar de wekelijkse overdracht en de onvolledige aanvragen, want die kosten wel tijd.”",
        "rubric": [
          "Erkent wat de limiet wel doet",
          "Legt uit dat de wachttijd verplaatst",
          "Wijst op batch en onvolledig als echte oorzaken"
        ],
        "pushback": {
          "lines": [
            "“Zonder limiet loopt ontwerp over. We moeten ergens beginnen.”",
            "“De klanten merken er toch niets van als de rij verplaatst? Dan is het alleen mijn probleem.”"
          ],
          "model": "“Beginnen met een limiet kan, mits we erbij zeggen dat de klant er nog niets van merkt, en we de dagelijkse overdracht binnen twee weken proberen. Dan haalt het team het probleem uit de rij, niet alleen uit uw zicht.”",
          "rubric": [
            "Accepteert de limiet als begin",
            "Zegt eerlijk dat de klant er niets van merkt",
            "Plant de echte maatregel binnen twee weken"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom een limiet op het aantal open aanvragen alleen de wachttijd verplaatst, en wat de doorlooptijd wel korter maakt.",
      "terms": [
        {
          "term": "Batchen",
          "def": "Werk vasthouden tot er genoeg is om het samen over te dragen of te verwerken, bijvoorbeeld eens per week."
        },
        {
          "term": "WIP-limiet",
          "def": "Een bovengrens aan het aantal open items in een stap; hij maakt de rij zichtbaar maar verkort de doorlooptijd niet zelf."
        },
        {
          "term": "Overdracht",
          "def": "Het moment waarop werk van de ene persoon of afdeling naar de volgende gaat, elke keer een rij."
        }
      ]
    },
    {
      "id": "pm.analyse.constraint",
      "gist": "De bottleneck in een proces met mensen herken je aan de rij ervoor; boven 80 tot 85% bezetting wachten werk en mensen snel veel langer.",
      "title": "De bottleneck in een proces met mensen",
      "pre": [
        {
          "q": "De ontwerpafdeling kan 84 uur werk per week aan en krijgt er gemiddeld 75. Een teamlid zegt: “Dan houden we 9 uur over, dus niemand hoeft te wachten.” Wat antwoord je?",
          "options": [
            "“Klopt: zolang er minder werk binnenkomt dan ze aankunnen, ontstaat er geen rij.”",
            "“Klopt, maar 9 uur over is zonde: we kunnen er nog wat werk bij geven.”",
            "“Toch wel: het ene moment komt er veel meer binnen dan het andere, en dan loopt de rij al op.”",
            "“Toch wel: ook als het werk netjes verdeeld binnenkomt, is 75 van de 84 uur te vol.”"
          ],
          "answer": "“Toch wel: het ene moment komt er veel meer binnen dan het andere, en dan loopt de rij al op.”",
          "why": "75 van de 84 uur is 89% bezet. Omdat werk niet netjes verdeeld binnenkomt, is er in drukke weken te weinig ruimte om de rij weg te werken. Daardoor loopt wachten al ver voor de 100% hard op."
        }
      ],
      "parts": [
        {
          "id": "find",
          "title": "De bottleneck vinden",
          "teach": [
            "In een proces met mensen is de bottleneck de stap met de minste capaciteit ten opzichte van de vraag. Je herkent hem aan de rij ervoor, een hoge bezetting en stappen erna die op hem wachten. Capaciteit is mensen maal productieve uren per week; bezetting is de vraag in uren gedeeld door de capaciteit. Familie C ontwerp (een groep gelijksoortige aanvragen): drie ontwerpers met 28 productieve uren geven 84 uur; 30 aanvragen per week van 2,5 uur is 75 uur; bezetting 89%."
          ],
          "why": [
            "De stap met de minste capaciteit bepaalt hoeveel het hele proces kan afleveren. Alles ervoor hoopt zich op, en alles erna wacht op wat hij doorgeeft."
          ],
          "simpler": [
            "Denk aan een trechter in de keuken. Het smalste stuk bepaalt hoeveel er per minuut doorheen gaat. Boven de smalle plek staat de vloeistof te wachten, eronder druppelt het."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "kingman",
          "title": "Waarom een rij explodeert",
          "teach": [
            "Waarom groeit een rij al ruim vóór 100% bezetting? Kingman, een onderzoeker van wachtrijen, zegt het in woorden: de gemiddelde wachttijd groeit met bezetting gedeeld door (1 − bezetting), maal de variatie, maal de bewerkingstijd. Variatie is hoe sterk aanvragen verschillen en in golven komen. Die eerste factor is 1 bij 50%, 4 bij 80%, 9 bij 90% en 19 bij 95%.",
            "Van 80 naar 90% wordt de wachttijd dus 9 ÷ 4 = 2,25 keer zo lang. Veel mensen merken problemen vanaf 80 tot 85%; het is een vuistregel."
          ],
          "why": [
            "Hoe voller een proces, hoe kleiner de ruimte om een piek op te vangen. Daarom neemt de wachttijd steeds sneller toe naarmate de bezetting 100% nadert.",
            "Bij 80% is er nog speling om een golf op te vangen, bij 90% bijna niet meer. Dat verschil zie je in de factor, die ruim verdubbelt."
          ],
          "simpler": [
            "Denk aan een snelweg. Is hij halfvol, dan rijdt het verkeer door. Zit hij bijna vol, dan veroorzaakt één remlicht een file die lang blijft staan. Hoe voller, hoe minder ruimte om een verstoring op te vangen.",
            "Denk aan een agenda. Met een paar lege uren per dag past een onverwachte afspraak. Is hij tot de rand gevuld, dan schuift elk extra ding alles door, en het inhalen duurt lang."
          ],
          "model": {
            "id": "pm.analyse.constraint.kingman",
            "after": 1
          },
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "lift",
          "title": "Drie wegen naar meer doorvoer",
          "teach": [
            "Wat doe je met de bottleneck? Drie wegen. Hem verhogen, met de vijf focusstappen van Goldratt: vind hem, benut hem, richt de rest erop in, vergroot hem, begin opnieuw. Benut hem betekent: laat hem geen tijd besteden aan werk dat een ander kan doen. Verspilling eromheen weghalen, zoals herwerk dat zijn tijd opeet. Of de variatie verlagen, bijvoorbeeld met een snelle baan voor standaardaanvragen. Kies op kosten en snelheid: eerst verspilling en variatie, capaciteit toevoegen als laatste, tenzij de vraag boven de capaciteit ligt."
          ],
          "why": [
            "Een uur verloren bij de bottleneck is een uur verloren voor het hele proces. Zijn tijd vrijmaken met minder verspilling en variatie verhoogt de output meteen. Capaciteit toevoegen doet hetzelfde, maar kost geld en maanden."
          ],
          "simpler": [
            "Denk aan een volle afwas voordat je een tweede vaatwasser koopt. Eerst haal je de vuile pannen weg die niet in de machine hoeven en laad je slimmer in. Pas als het dan nog niet past, koop je een extra machine."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "Eén expert als bottleneck",
          "teach": [
            "Een uitzondering: de bottleneck is één expert. Capaciteit aannemen kost zes maanden. Benut hem dan: haal alles bij hem weg wat anderen kunnen doen, bescherm zijn tijd tegen overleg, laat alleen volledige dossiers bij hem aankomen. Zet de rest van het proces in dienst van zijn ritme. Leg zijn kennis vast en leid een tweede op; en erken het risico dat hij ziek of weg is. Dat is verhogen via training, niet via de werving."
          ],
          "why": [
            "Een expert aannemen duurt maanden, en zijn tijd bepaalt wat het proces aflevert. Elk uur dat hij aan iets anders besteedt, gaat rechtstreeks van de doorvoer af."
          ],
          "simpler": [
            "Denk aan een chirurg in een ziekenhuis. Hij vult niet de dossiers in die een assistent kan doen. Zijn tijd is het schaarse, en alles eromheen wordt ingericht zodat hij kan opereren."
          ],
          "example": {
            "kind": "faded",
            "text": "Familie B, nieuwe woonwijken: 90 aanvragen per jaar, doorlooptijd 120 dagen, elk project anders. Alle ontwerpen worden getekend door één senior ingenieur, gemiddeld 12 uur per project. Hij heeft 1.000 productieve uren per jaar. De sponsor wil een tweede ingenieur aannemen, wat zes maanden duurt: “Dan lossen we het op.”",
            "ask": "Wat is de bezetting van de ingenieur, en wat doe je in de zes maanden?",
            "reveal": "Vraag: 90 × 12 = 1.080 uur; capaciteit 1.000 uur. Bezetting 1.080 ÷ 1.000 = 108%: de vraag ligt boven de capaciteit, dus de rij groeit zonder grens, en dat past bij 120 dagen en stijgend. Hij is de bottleneck.\n\nIn de zes maanden benut je hem: haal 2 uur routinecontrole per project bij hem weg (naar de ontwerpers), dan is het 10 uur per project en 900 uur, 90%. Bescherm 150 uur van zijn jaar tegen overleg en bijkomend werk: capaciteit 1.150, bezetting 900 ÷ 1.150 = 78%. Dat is nog steeds hoog voor wisselende projecten, dus de tweede ingenieur blijft nodig. Je leidt een ontwerper op als reserve. Wachten op de werving laat de rij groeien."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We zitten op 90%, dat is toch efficiënt?”",
      "recall": [
        {
          "q": "Een teststap heeft drie testers met elk 32 productieve uren. Elke week komen er 36 klussen van elk 2 uur binnen. Wat is de bezetting van de stap?",
          "options": [
            "38%",
            "75%",
            "133%",
            "225%"
          ],
          "answer": "75%",
          "why": "De vraag is 36 × 2 = 72 uur, de capaciteit 3 × 32 = 96 uur: 72 ÷ 96 = 75%. Bij 38% tel je klussen in plaats van uren, bij 133% deel je andersom en bij 225% vergeet je twee testers.",
          "hint": "Zet vraag en capaciteit in uren per week voordat je ze vergelijkt."
        },
        {
          "q": "Een afdeling was 80% van de tijd bezet en is nu 90% bezet. Het werk komt nog even onregelmatig binnen als eerst. Wat gebeurt er ongeveer met de tijd dat werk ligt te wachten?",
          "options": [
            "Die wordt een achtste langer, want er is een achtste meer werk",
            "Die wordt ruim twee keer zo lang, ook al kwam er maar weinig werk bij",
            "Die blijft gelijk, zolang de afdeling niet vol zit",
            "Die wordt 10% langer, net als de bezetting"
          ],
          "answer": "Die wordt ruim twee keer zo lang, ook al kwam er maar weinig werk bij",
          "why": "Hoe voller een afdeling zit, hoe minder ruimte er is om een drukke week in te halen. Als vuistregel deel je de bezette tijd door de vrije tijd: 80 door 20 is 4, en 90 door 10 is 9. Wachten gaat dus van 4 naar 9."
        },
        {
          "q": "Al het werk wacht op de ontwerpafdeling, die 89% van de tijd bezet is. Een op de vijf aanvragen komt terug omdat er iets ontbreekt; dat kost ontwerp zes uur per week. Een extra ontwerper is er pas over een half jaar. Wat doe je het beste als eerste?",
          "kind": "best",
          "options": [
            "Aanvragen waaraan iets ontbreekt bij binnenkomst al tegenhouden",
            "Eenvoudige aanvragen voortaan apart en sneller behandelen",
            "Afspreken dat er hooguit 20 aanvragen tegelijk bij ontwerp mogen liggen",
            "Wachten op de extra ontwerper, want dan is het tekort echt opgelost"
          ],
          "answer": "Aanvragen waaraan iets ontbreekt bij binnenkomst al tegenhouden",
          "close": "Eenvoudige aanvragen voortaan apart en sneller behandelen",
          "why": "Zo krijgt ontwerp binnen een paar weken zes uur terug, zonder extra mensen. Eenvoudig werk apart behandelen helpt ook, en is beter als er weinig terugkomt maar de aanvragen erg verschillen. Een maximum verplaatst alleen de rij."
        },
        {
          "q": "Eén ervaren ingenieur is de enige die een bepaald soort aanvraag kan afhandelen. Hij krijgt meer werk dan hij aankan, en het werk stapelt zich op. Een nieuwe collega komt pas over maanden. Wat doe je nu als eerste?",
          "options": [
            "De stappen vóór hem sneller laten werken, zodat hij het werk eerder heeft",
            "Dit soort aanvragen niet meer aannemen tot de nieuwe collega er is",
            "Hem vragen om per week wat uren over te werken tot de rij weg is",
            "Alles bij hem weghalen wat een ander ook kan, en intussen iemand opleiden"
          ],
          "answer": "Alles bij hem weghalen wat een ander ook kan, en intussen iemand opleiden",
          "why": "Zijn tijd bepaalt hoeveel er klaar komt, dus die gebruik je alleen voor werk dat hij alleen kan. Sneller aanleveren maakt zijn stapel hoger, maandenlang overwerken houdt niemand vol, en weigeren kost klanten."
        }
      ],
      "practice": [
        {
          "q": "In een proces met een aantal stappen bepaalt één stap hoeveel aanvragen er per week klaar komen: de bottleneck. Waaraan herken je die stap? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Er ligt een stapel werk voor te wachten",
            "De mensen daar zijn bijna de hele tijd bezet",
            "Eén aanvraag duurt daar langer dan bij de andere stappen",
            "De stappen erna zitten soms zonder werk",
            "Er zijn te weinig uren voor het werk dat binnenkomt"
          ],
          "answers": [
            "Er ligt een stapel werk voor te wachten",
            "De mensen daar zijn bijna de hele tijd bezet",
            "De stappen erna zitten soms zonder werk",
            "Er zijn te weinig uren voor het werk dat binnenkomt"
          ],
          "why": "De bottleneck kan het werk niet bijhouden. Dus groeit de stapel ervoor, is iedereen daar bezet en komt er te weinig door voor de stappen erna. Dat één aanvraag lang duurt, zegt weinig: met genoeg mensen kan zo’n stap het werk prima aan."
        },
        {
          "q": "Je legt een collega uit waarom werk ergens blijft liggen. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Bezetting",
              "Welk deel van de beschikbare tijd er al werk is"
            ],
            [
              "Capaciteit",
              "Hoeveel uur werk de mensen per week aankunnen"
            ],
            [
              "Bottleneck",
              "De stap die het werk het minst goed kan bijhouden"
            ],
            [
              "Variatie",
              "Hoe onregelmatig werk binnenkomt en hoe sterk het verschilt"
            ]
          ],
          "why": "De bottleneck bepaalt hoeveel er per week klaar komt. Is de bezetting daar hoog en de variatie groot, dan loopt de rij snel op. Meer capaciteit helpt dus vooral bij die ene stap."
        }
      ],
      "situation": {
        "scene": "De teamleider ontwerp zegt trots: “Mijn team zit op 90% bezetting. Dat is efficiënt.” De doorlooptijd voor familie C is 20 dagen en klanten klagen over wachten.",
        "ask": "Wat zeg je?",
        "model": "“Het team doet zijn best, en 90% laat zien dat niemand stilzit. Maar bij 90% is de factor in wachttijd 9 tegen 4 bij 80%: meer dan twee keer zo veel wachten. Laten we kijken welke 6 uur herwerk we uit het team kunnen halen, dan komt het onder de 85% zonder dat iemand extra hoeft te werken.”",
        "rubric": [
          "Waardeert de inzet van het team",
          "Noemt het getal 9 tegen 4",
          "Biedt een weg zonder extra werk"
        ],
        "pushback": {
          "lines": [
            "“Mensen die niet bezet zijn, kosten geld. De directie wil hoge bezetting.”",
            "“Die formule is theorie. In de praktijk loopt het prima.”"
          ],
          "model": "“Ruimte kost geld, dat klopt, maar wachten kost de klant dagen en ons klachten. Laten we beide getallen naast elkaar leggen voor de directie. En het is een vuistregel: kijk naar de rij die u nu ziet, dat is de formule in de praktijk.”",
          "rubric": [
            "Erkent dat ruimte geld kost",
            "Legt de kosten van wachten ernaast",
            "Wijst op de rij als bewijs"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom een bezetting van 90% een lange wachttijd geeft en wat je daaraan doet.",
      "terms": [
        {
          "term": "Bottleneck",
          "def": "De stap met de minste capaciteit ten opzichte van de vraag; hij bepaalt hoeveel het hele proces aflevert."
        },
        {
          "term": "Bezetting",
          "def": "De vraag gedeeld door de capaciteit van een stap, als percentage."
        },
        {
          "term": "Vijf focusstappen",
          "def": "Goldratts volgorde voor een bottleneck: vinden, benutten, de rest eraan onderschikken, verhogen, opnieuw beginnen."
        }
      ]
    },
    {
      "id": "pm.analyse.future",
      "gist": "Voor Improve kies je weinig grote stappen die de hele stroom raken; ruimte kost geld en koopt doorlooptijd, en de businesscase wordt eerst bijgewerkt.",
      "title": "Van analyse naar toekomstbeeld",
      "pre": [
        {
          "q": "Werk stapelt zich op voor de ontwerpafdeling: die kan het minste aan van het hele proces. Een latere stap, het inplannen van monteurs, kan 10% sneller. Wat merkt de klant daarvan?",
          "options": [
            "Iets, want een stap die sneller gaat, telt voor de klant mee",
            "Iets, maar dat duurt tot de planners aan de nieuwe manier van plannen gewend zijn",
            "Bijna niets, want er komt niet meer werk uit ontwerp dan eerst",
            "Bijna niets, want planners verdienen de kosten van zo’n verbetering niet terug"
          ],
          "answer": "Bijna niets, want er komt niet meer werk uit ontwerp dan eerst",
          "why": "De langzaamste stap bepaalt hoeveel er per week klaar komt. Planners die sneller zijn, wachten daarna gewoon langer op werk van ontwerp. Verbeter dus eerst de stap waar het werk zich opstapelt."
        }
      ],
      "parts": [
        {
          "id": "local",
          "title": "Weinig grote stappen",
          "teach": [
            "Analyse eindigt met de keuze wat Improve gaat aanpakken. Valkuil: lokaal optimaliseren, een stap sneller maken die de stroom niet begrenst. Dat verbetert een getal van een afdeling en de doorlooptijd niet. Kijk naar de hele stroom van aanvraag tot afleveren en kies weinig grote stappen: een paar die de stroom veranderen, in plaats van veel kleine, want elke actie kost afstemming en het team heeft maar een beperkte aandacht.",
            "Vragen voor de toekomstige situatie, het ontwerp van hoe het proces straks loopt (naar Rother en Shook): in welk tempo vraagt de klant (takt, het ritme van de vraag)? Waar kun je een doorlopende stroom maken, zonder wachten tussen stappen, bijvoorbeeld door twee overdrachten te schrappen? Waar heb je trekken nodig, met een signaal dat de volgende stap ruimte heeft, in plaats van duwen? Op welk ene punt plan je het werk (de pacemaker)?"
          ],
          "why": [
            "Verbeter je een stap die de stroom niet begrenst, dan verandert er voor de klant niets. De doorlooptijd wordt bepaald door waar het werk het langst wacht.",
            "Overdrachten, rijen en duwen zijn de plekken waar werk wacht. Door daar de stroom te veranderen pak je de oorzaak aan en niet een symptoom."
          ],
          "simpler": [
            "Denk aan een tolweg met één geopend loket. Een snellere betaalautomaat verderop in de straat helpt niet: de rij staat bij het loket. Verbeter dus wat de stroom echt begrenst.",
            "Denk aan een verkeersplein. Een rotonde laat het verkeer doorstromen, waar een kruispunt met stoplichten het steeds laat stoppen. Het ontwerp van de kruising bepaalt hoe vaak je moet wachten."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "space",
          "title": "Ruimte kost geld",
          "teach": [
            "Ruimte kost geld en koopt doorlooptijd. Het ontwerpteam heeft 75 uur vraag. Op 89% bezetting (84 uur) is de wachtfactor, hoe sterk de wachttijd met de bezetting oploopt, 8,3; op 80% (93,75 uur nodig: 75 ÷ 0,8) is hij 4: ongeveer de helft. Dat zijn 9,75 uur extra, 0,35 fte (fulltime-equivalent: één voltijdmedewerker is 1 fte) bij 28 uur per fte: bij € 95.000 per fte ongeveer € 33.000 per jaar. Leg beide getallen aan de sponsor voor: wat de ruimte kost en wat de klant wint."
          ],
          "why": [
            "Extra ruimte betekent extra mensen of uren, en die kosten geld. Daar staat tegenover dat de wachttijd bij lagere bezetting sterk daalt, dus de sponsor weegt twee getallen."
          ],
          "simpler": [
            "Denk aan een restaurant met een paar lege tafels. Ze kosten huur, maar gasten staan niet in de rij en blijven terugkomen. Een bomvol restaurant levert meer per stoel, maar wie moet wachten loopt weg. De eigenaar kent beide kanten."
          ],
          "ask": [
            "r1",
            "r2",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "De businesscase bijwerken",
          "teach": [
            "Werk de businesscase bij vóór Improve begint. Een businesscase zet op een rij wat Improve oplevert en kost: de winst per oorzaak (dagen maal volume maal waarde), de kosten van Improve, de risico’s en de gevoeligheid (wat er gebeurt als een aanname minder uitpakt). Houdt de case niet meer, zeg dat dan nu, voor geld is uitgegeven: een eerlijke stop bij de fasepoort kost veel minder dan een mislukt Improve."
          ],
          "why": [
            "Na Analyse weet je meer dan bij Define: de oorzaken en hun omvang zijn gemeten. Daarom klopt de oude case waarschijnlijk niet meer."
          ],
          "simpler": [
            "Denk aan een verbouwing waarvan je de offerte laat herzien nadat de aannemer de muren heeft opengemaakt. Nu zie je wat er echt zit, en het budget van daarvoor klopt niet meer."
          ],
          "example": {
            "kind": "faded",
            "text": "Familie C heeft een doorlooptijd van 20 werkdagen. Improve heeft 60 dagen werk en maximaal € 40.000 per jaar. Vier kandidaten: 1. Controle en verplichte tekening bij binnenkomst: 10 dagen werk, doorlooptijd ongeveer 1,0 dag korter. 2. Dagelijkse in plaats van wekelijkse overdracht aan ontwerp: 3 dagen werk, 2,0 dagen korter. 3. Crewplanning 10% sneller: 30 dagen werk, 0,2 dag korter. 4. 0,35 fte extra ontwerp: € 33.000 per jaar, 0,6 dag korter.",
            "ask": "Wat beveel je aan dat Improve doet, en wat zet je in de bijgewerkte businesscase?",
            "reveal": "Kies 2 en 1: samen 13 dagen werk en geen terugkerende kosten, en 3,0 dagen korter, van 20 naar 17 dagen. Dat zijn twee grote stappen die de stroom veranderen. Kandidaat 3 is lokale optimalisatie: crewplanning ligt na de bottleneck en kost 30 dagen voor 0,2 dag. Kandidaat 4 bewaar je als vervolgstap: € 33.000 per jaar voor 0,6 dag.\n\nIn de businesscase: doorlooptijd van 20 naar 17 dagen voor 13 dagen werk (van de 60), met de aannames erbij (het effect per maatregel komt uit schattingen en wordt in de pilot gemeten) en de gevoeligheid: als maatregel 1 maar 0,5 dag levert, is het 17,5 dag. Kandidaat 4 staat erin als optie met zijn kosten, ter beslissing."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Pak alles aan, elke verbetering telt.”",
      "recall": [
        {
          "q": "Klanten wachten te lang op hun aanvraag. Je team mag daar 60 werkdagen en € 40.000 per jaar aan besteden. Welk voorstel voer je het beste als eerste uit?",
          "kind": "best",
          "options": [
            "Vier verbeteringen tegelijk: 43 werkdagen en € 33.000, en klanten wachten 3,8 dagen korter",
            "Elke dag werk doorgeven en formulieren controleren: 13 werkdagen, 3 dagen korter wachten",
            "Een extra ontwerper, want daar ligt het meeste werk: € 33.000 per jaar, 0,6 dag korter wachten",
            "Formulieren controleren en sneller inplannen: 40 werkdagen, 1,2 dag korter wachten"
          ],
          "answer": "Elke dag werk doorgeven en formulieren controleren: 13 werkdagen, 3 dagen korter wachten",
          "close": "Een extra ontwerper, want daar ligt het meeste werk: € 33.000 per jaar, 0,6 dag korter wachten",
          "why": "Met 13 dagen werk krijg je al 3 van de 3,8 dagen. De andere verbeteringen kosten veel en voegen weinig toe. De extra ontwerper is een goede volgende stap, als er daarna nog steeds werk op ontwerp ligt te wachten."
        },
        {
          "q": "Een loket heeft 60 uur vraag per week en 68 uur capaciteit. Je wilt dat het op 75% bezetting draait. Hoeveel uur extra capaciteit is daarvoor nodig?",
          "options": [
            "12 uur",
            "17 uur",
            "20 uur",
            "80 uur"
          ],
          "answer": "12 uur",
          "why": "60 ÷ 0,75 = 80 uur is nodig en 68 is er, dus 12 extra. 80 is het totaal, bij 20 tel je vanaf de vraag in plaats van de capaciteit en bij 17 tel je 25% van de huidige capaciteit op.",
          "hint": "Bepaal de capaciteit die bij het doel past en vergelijk die met wat er is."
        },
        {
          "q": "De directie wil dat mensen 95% van hun tijd bezet zijn. Jij wilt de ontwerpafdeling op 80% plannen, zodat werk minder lang blijft liggen. Dat kost ongeveer € 33.000 per jaar aan extra uren. Hoe breng je dit bij de sponsor?",
          "options": [
            "“Voor € 33.000 per jaar wacht werk nog maar half zo lang. Is dat het waard?”",
            "“Bezetting is een slechte maat. Laten we die maar helemaal afschaffen.”",
            "“95% kan niet werken. De directie moet de norm naar 80% verlagen.”",
            "“Ik plan ontwerp voortaan op 80%, en we meten de bezetting niet meer.”"
          ],
          "answer": "“Voor € 33.000 per jaar wacht werk nog maar half zo lang. Is dat het waard?”",
          "why": "Je laat zien wat het kost én wat het oplevert, en de sponsor kiest. De andere drie eisen iets of nemen het besluit zelf, terwijl de sponsor en de directie over geld en normen gaan."
        },
        {
          "q": "Al het werk in een proces blijft liggen voor de ontwerpafdeling: die is de langzaamste schakel. Welk voorstel maakt alleen één afdeling sneller, zonder dat de klant er iets van merkt?",
          "options": [
            "Onvolledige aanvragen tegenhouden voordat ze bij ontwerp komen",
            "De planning van de monteurs 10% sneller maken, een stap na ontwerp",
            "Het werk dagelijks aan ontwerp doorgeven in plaats van één keer per week",
            "Eenvoudige aanvragen apart en sneller door ontwerp laten gaan"
          ],
          "answer": "De planning van de monteurs 10% sneller maken, een stap na ontwerp",
          "why": "Een stap ná de langzaamste schakel sneller maken, levert geen extra werk op: er komt niet meer uit ontwerp. Dat heet lokale optimalisatie. De andere drie zorgen dat ontwerp minder verspilt of dat werk er minder lang ligt."
        }
      ],
      "practice": [
        {
          "q": "Je ontwerpt een nieuw proces. Aanvragen moeten vlot doorlopen, in het tempo waarin klanten ze insturen, zonder te blijven liggen. Welke vragen helpen je daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Hoeveel aanvragen sturen klanten per week in?",
            "Welke afdeling heeft de meeste zin om te verbeteren?",
            "Welke stap kunnen we het makkelijkst sneller maken?",
            "Welke stappen kunnen direct na elkaar, zonder wachten ertussen?",
            "Waar moet een stap pas beginnen als de volgende om werk vraagt?"
          ],
          "answers": [
            "Hoeveel aanvragen sturen klanten per week in?",
            "Welke stappen kunnen direct na elkaar, zonder wachten ertussen?",
            "Waar moet een stap pas beginnen als de volgende om werk vraagt?"
          ],
          "why": "Komen er 40 aanvragen per week binnen, dan moet elke stap er 40 aankunnen. Maak je één stap sneller, dan ligt het werk bij de volgende stap te wachten. En dat een afdeling er zin in heeft, zegt niet dat daar het wachten zit."
        },
        {
          "q": "De ontwerpafdeling is te vol, en daardoor blijft werk liggen. Je wilt de sponsor extra mensen voorstellen, zodat ze nog maar 80% bezet is. Hoe bereid je dat voor? Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "Uitrekenen hoeveel extra uren je nodig hebt om op 80% te komen",
            "Uitrekenen wat die uren per jaar kosten",
            "Naast die kosten zetten hoeveel korter werk blijft liggen",
            "De kosten en de winst samen aan de sponsor voorleggen"
          ],
          "why": "Zonder de uren kun je de kosten niet uitrekenen. En met alleen de kosten kan de sponsor niet kiezen: hij moet er ook naast zien wat het de klant oplevert."
        }
      ],
      "situation": {
        "scene": "Het team heeft twaalf verbeterideeën voor Improve. De sponsor zegt: “Alles wat de doorlooptijd korter maakt, mag. Doe ze allemaal.” Je hebt 60 dagen werk en één projectteam van vier mensen.",
        "ask": "Wat zeg je?",
        "model": "“Allemaal kunnen we niet: twaalf ideeën in 60 dagen betekent vijf dagen per idee en geen aandacht voor de vragen die erbij komen. Ik stel twee grote stappen voor die de stroom bij de bottleneck veranderen, met 13 dagen werk en 3 dagen korter. De rest bewaar ik op een lijst, en we beslissen na de pilot.”",
        "rubric": [
          "Rekent de inzet per idee voor",
          "Stelt twee grote stappen met een getal voor",
          "Houdt de rest zichtbaar op een lijst"
        ],
        "pushback": {
          "lines": [
            "“Als we er maar twee doen, vindt de directie dat we te weinig doen.”",
            "“Het idee van de planners staat niet bij de twee. Dan haken ze af.”"
          ],
          "model": "“We laten de directie zien dat de doorlooptijd 3 van de 20 dagen korter wordt: dat is een korter proces, geen kleiner project. En het idee van de planners krijgt een plek op de lijst, met een reden en een datum waarop we het opnieuw bekijken.”",
          "rubric": [
            "Vertaalt twee stappen naar resultaat",
            "Geeft het idee van de planners een plek en een reden",
            "Noemt een datum voor herbezien"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom Improve twee grote stappen kiest in plaats van twaalf kleine, en wat ruimte in capaciteit kost.",
      "terms": [
        {
          "term": "Lokaal optimaliseren",
          "def": "Een stap sneller maken die de stroom niet begrenst, zodat een lokaal getal verbetert en de doorlooptijd niet."
        },
        {
          "term": "Toekomstige situatie",
          "def": "Het ontwerp van hoe het proces na Improve zal lopen, met tempo, stroom, trekken en een plek om te plannen."
        },
        {
          "term": "Trekken",
          "def": "Werk pas starten als de volgende stap ruimte heeft en dat signaleert, in plaats van het door te duwen."
        }
      ]
    }
  ]
};

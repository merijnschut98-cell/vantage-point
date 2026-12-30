// pm.stuck (Nederlands): als je vastzit: diagnose, als je het niet weet, weerstand en politiek, herstarten en de sponsor. Vier onderwerpen, elk vier niveaus.
export default {
  "lessons": [
    {
      "id": "pm.stuck.diagnose",
      "gist": "Vastzitten heeft vier soorten: onduidelijk doel, onduidelijke weg, mensen en capaciteit; begin meestal bij het eerste “nee” op de vier vragen.",
      "title": "Het probleem benoemen",
      "pre": [
        {
          "lintOk": "Een zwakke projectleider de schuld geven is de gewone eerste verklaring; de les wijst bij gelijk uitlopen op capaciteit.",
          "q": "Het doel is helder en je vraagt elke week naar de acties. Toch lopen ze bij iedereen in het team uit, ongeveer evenveel. Wat is de meest waarschijnlijke oorzaak?",
          "options": [
            "Weerstand tegen de verandering",
            "Te weinig druk van de sponsor",
            "Mensen hebben de uren niet",
            "Een zwakke projectleider"
          ],
          "answer": "Mensen hebben de uren niet",
          "why": "Loopt iedereen gelijkmatig uit, dan is het meestal capaciteit: te weinig uren voor het werk. Weerstand zie je bij sommige mensen, niet bij allemaal, en meer druk maakt geen uren vrij."
        }
      ],
      "parts": [
        {
          "id": "kinds",
          "title": "Vier soorten, vier vragen",
          "teach": [
            "Vastgelopen projecten voelen van binnen hetzelfde: er beweegt niks. Maar er zijn vier soorten vastzitten, elk met een eigen oplossing.\n\nOnduidelijk doel: mensen zijn het oneens over wat succes is. Onduidelijke weg: het doel is helder, niemand weet hoe. Mensenprobleem: iemand wiens ja je nodig hebt, geeft hem niet. Capaciteitsprobleem: iedereen is het eens, niemand heeft tijd.",
            "De snelle diagnose, vier vragen.\n\nZouden de sponsor, de manager die eigenaar is van het project, en het team elk hetzelfde doel in één zin opschrijven? Weten we de volgende drie stappen? Is er iemand wiens steun we nodig hebben en niet hebben? Hebben mensen echt de uren in hun week?\n\nHet eerste “nee” is meestal waar je begint."
          ],
          "why": [
            "Een project beweegt pas als vier dingen kloppen: het doel, de weg ernaartoe, de mensen die meewerken en de tijd om het te doen. Valt er één uit, dan staat alles stil, maar elke oorzaak vraagt een andere oplossing.",
            "De vragen staan in de volgorde van de keten: zonder helder doel heeft een plan geen zin en zonder plan heeft niemand een taak. Daarom is het eerste “nee” de plek waar het project echt breekt."
          ],
          "simpler": [
            "Denk aan een auto die niet start. Het kan een lege tank zijn, een zoekgeraakte sleutel, een kapotte motor of niemand die kan rijden. Alles voelt hetzelfde: de auto doet het niet. Maar elke oorzaak heeft een eigen reparatie.",
            "Denk aan een piloot die voor het opstijgen een lijst afloopt: brandstof, route, bemanning, gewicht. Zodra een punt niet in orde is, stopt de piloot daar en lost het op. Verder doorlopen heeft dan geen zin."
          ],
          "model": {"id": "pm.stuck.diagnose.kinds", "after": 1},
          "ask": [
            "r4"
          ]
        },
        {
          "id": "signs",
          "title": "Herken het aan de signalen",
          "teach": [
            "Symptomen helpen.\n\nOnduidelijk doel: lange discussies over oplossingen, een sponsor die van richting wisselt, elke ontwerpsessie (design workshop) die de vorige weer openbreekt. Onduidelijke weg: analyses die rondjes draaien, wachten op meer data. Mensen: de acties van één persoon lopen uit, stilte in overleggen, “we zien wel”. Capaciteit: iedereen loopt uit, overleggen worden afgezegd, het project leeft in de avonduren."
          ],
          "why": [
            "Elke soort laat een ander spoor na, omdat de oorzaak op een andere plek zit. Zonder doel discussieert iedereen, zonder weg draait iedereen rondjes, zonder steun stokt één persoon en zonder tijd loopt iedereen uit."
          ],
          "simpler": [
            "Denk aan een huisarts die naar klachten luistert. Hoofdpijn, koorts en vermoeidheid wijzen elk naar een andere oorzaak. Wie de klacht herkent, hoeft niet blind te behandelen maar kan gericht helpen."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "fixes",
          "title": "Elke soort een eigen oplossing",
          "teach": [
            "De oplossingen verschillen. Doel: terug naar de sponsor om te kiezen. Weg: een klein experiment of een expert. Mensen: een één-op-ééngesprek. Capaciteit: een afweging door de sponsor, die besluit wat minder tijd krijgt zodat dit meer krijgt.\n\nDe klassieke fout is een doelprobleem behandelen als een mensenprobleem en harder duwen. Vaak lopen twee soorten door elkaar; begin dan bij de vroegste in de keten: doel, weg, mensen, capaciteit."
          ],
          "why": [
            "Een oplossing werkt alleen op de soort waarvoor ze bedoeld is. Harder duwen op een onduidelijk doel levert meer ruzie op en extra uren voor een onduidelijke weg meer rondjes. Daarom begin je bij de vroegste schakel."
          ],
          "simpler": [
            "Denk aan een verstopte gootsteen. Bel je een monteur voor een lekkende kraan, dan blijft de gootsteen verstopt. Je moet weten wat er mis is voor je het gereedschap kiest."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 7 bij een netbeheerder. Je ontwerpt een gereedheidscheck (readiness check): een controle of een geplande klus alles heeft wat hij nodig heeft voordat hij wordt vrijgegeven, dus aan een monteursploeg overgedragen. Dit is de derde ontwerpsessie.\n\nHet hoofd planning wil een strenge check die elke klus tegenhoudt zonder materiaal en bevestigd schakelplan (switching plan), het stappenplan om netdelen veilig uit en in te schakelen. Het hoofd uitvoering wil een lichte check, want “streng betekent nog later vrijgeven”. De sponsor zei bij de start: “Zorg gewoon dat het werkt.” Het team raakt moe.\n\nDit lijkt een ontwerpdiscussie over een strenge of een lichte check, maar het doel is onduidelijk. Streng dient “minder afzeggingen”, licht dient “sneller vrijgeven”. Nog een sessie lost dat niet op.\n\nSchrijf één A4 met beide doelen en wat elk ontwerp met afzeggingen en vrijgavetijd doet. Vraag de sponsor te kiezen, of een doel voor allebei te stellen: bijvoorbeeld afzeggingen onder de 8% terwijl vrijgeven hooguit 2 dagen langer duurt. Vertel de hoofden van planning en uitvoering dit vooraf. Ontwerp daarna tegen dat doel.",
            "split": "Dit lijkt"
          },
          "ask": [
            "r1",
            "r2",
            "c1"
          ]
        },
        {
          "id": "early",
          "title": "Vroeg zien",
          "teach": [
            "Zie het vroeg. Een bruikbaar signaal: je staat al twee weken “op het punt” hetzelfde te doen. Het in week 3 zien in plaats van in week 9 is het vak.\n\nWaar experts over twisten: sommigen zeggen dat bijna elk vastgelopen project eigenlijk een mensenprobleem is; anderen waarschuwen dat je met het woord “weerstand” (resistance) mensen de schuld geeft van een besluit dat niemand nam. Een scherpe vraag: “Welk besluit neemt niemand?”"
          ],
          "why": [
            "Mensen wennen aan stilstand: hoe langer iets duurt, hoe normaler het voelt. Een vast signaal, zoals een actie die je telkens uitstelt, doorbreekt dat en laat zien dat iets je tegenhoudt wat nog geen naam heeft."
          ],
          "simpler": [
            "Denk aan een scheur in een muur die heel langzaam breder wordt. Omdat de verandering klein is, went iedereen eraan. Pas als de deur klemt, valt het op. Wie de scheur af en toe meet, ziet het eerder."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We hebben dit nu drie keer besproken. Kunnen we niet gewoon iets kiezen?”",
      "recall": [
        {
          "q": "Elke keer dat het team een uitkomst presenteert, vindt iemand dat het eigenlijk om iets anders ging. Welke soort vastzitten past hier het best?",
          "options": [
            "Onduidelijk doel",
            "Capaciteitsprobleem",
            "Mensenprobleem",
            "Onduidelijke weg"
          ],
          "answer": "Onduidelijk doel",
          "why": "Als niemand hetzelfde succes voor ogen heeft, kan elke uitkomst opnieuw worden bestreden."
        },
        {
          "lintOk": "Nog een teamsessie is de gewone reflex; de les vraagt bij een mensenprobleem om een gesprek onder vier ogen.",
          "q": "Het doel en de volgende stappen zijn helder, maar één belangrijke manager mist steeds zijn acties en zegt niks. Wat is de juiste eerste zet?",
          "options": [
            "Meteen naar de sponsor escaleren",
            "Nog een teamsessie houden",
            "Een één-op-ééngesprek met hem",
            "Het project opnieuw plannen"
          ],
          "answer": "Een één-op-ééngesprek met hem",
          "why": "Een mensenprobleem los je op in een persoonlijk gesprek, niet in een groep of een planning."
        },
        {
          "q": "In een project weet niemand precies wat het moet opleveren. Het team heeft er ook te weinig uren voor. Je kunt niet alles tegelijk oplossen. Waar begin je?",
          "options": [
            "Bij de uren, want die zijn het makkelijkst te regelen",
            "Bij allebei tegelijk, verdeeld over de mensen in het team",
            "Bij wat de sponsor van de twee het liefst wil",
            "Bij het doel, want daaruit volgt hoeveel uren je nodig hebt"
          ],
          "answer": "Bij het doel, want daaruit volgt hoeveel uren je nodig hebt",
          "why": "Zonder doel weet je niet welk werk nodig is, en dus ook niet hoeveel uren. Krijgt het team nu meer tijd, dan gaat die op aan werk dat misschien niet hoeft. Is het doel duidelijk, dan valt er soms werk af."
        },
        {
          "q": "Je project schiet niet op en je vraagt je af of dat aan jou ligt. Waaraan merk je vroeg dat jij zelf vastzit?",
          "options": [
            "Je zegt al twee weken dat je de sponsor “morgen” belt",
            "Je zit hele dagen in overleg over het project",
            "Het team stelt vragen die je nog niet kunt beantwoorden",
            "Een teamlid is het niet eens met je aanpak"
          ],
          "answer": "Je zegt al twee weken dat je de sponsor “morgen” belt",
          "why": "Stel je hetzelfde steeds uit, dan houdt iets je tegen: misschien vind je het gesprek eng of weet je niet hoe je begint. Zie je dat vroeg, dan kun je hulp vragen. Volle dagen, open vragen en een teamlid dat het anders ziet, horen bij het werk."
        },
        {
          "q": "Je vraagt het team om het doel in één zin op te schrijven en iedereen schrijft hetzelfde. Daarna vraag je naar de volgende drie stappen en niemand kan ze noemen. Wat is je diagnose?",
          "options": [
            "Onduidelijk doel: er zijn geen stappen bedacht",
            "Onduidelijke weg: het doel is helder, het pad niet",
            "Mensenprobleem: iemand houdt de stappen tegen",
            "Capaciteitsprobleem: het team heeft geen uren voor stappen"
          ],
          "answer": "Onduidelijke weg: het doel is helder, het pad niet",
          "why": "Het eerste “nee” staat bij de stappen, niet bij het doel, want dat doel is gedeeld. Dan ontbreekt de weg."
        }
      ],
      "practice": [
        {
          "q": "Een project kan om vier redenen vastzitten. Koppel elk signaal aan de reden die er het best bij past.",
          "kind": "match",
          "pairs": [
            [
              "Elke bespreking eindigt met een nieuw voorstel in plaats van een keuze",
              "Het team weet niet wat het wil bereiken"
            ],
            [
              "Het team wacht op meer cijfers voor het een stap zet",
              "Het team weet niet hoe het verder moet"
            ],
            [
              "Een manager zegt “we zien wel” en doet niets",
              "Iemand die nodig is, werkt niet mee"
            ],
            [
              "Iedereen is het eens, maar de agenda’s zitten vol",
              "Er zijn te weinig uren voor het werk"
            ]
          ],
          "why": "Zonder doel kun je geen voorstel kiezen, dus komt er steeds een nieuw. Wie de volgende stap niet kent, vraagt om meer cijfers. Een ontwijkende manager is één persoon. En is iedereen het eens, dan ontbreekt alleen de tijd."
        },
        {
          "q": "Een project zit vast op vier dingen tegelijk: het doel is onduidelijk, niemand weet hoe, mensen doen niet mee en niemand heeft tijd. Je begint steeds met wat je nodig hebt om het volgende te kunnen oplossen. In welke volgorde?",
          "kind": "order",
          "items": [
            "Onduidelijk doel",
            "Onduidelijke weg",
            "Mensenprobleem",
            "Capaciteitsprobleem"
          ],
          "why": "Elke soort bouwt op de vorige: zonder duidelijk doel is elke weg zinloos, zonder weg weet je niet wiens ja je nodig hebt, en pas als mensen meedoen weet je hoeveel tijd je van wie nodig hebt."
        }
      ],
      "situation": {
        "scene": "Je zit bij een verpakkingsbedrijf, week 6. Je voelt dat het project vastzit, maar je kunt niet zeggen waarom. Je manager vraagt: “Wat speelt er daar nou eigenlijk?”",
        "ask": "Hoe zoek je uit wat er mis is, en hoe leg je het uit?",
        "model": "Ik zou de vier vragen eerlijk doorlopen. Stel: het doel is helder, de volgende stappen zijn bekend, de operations manager steunt het, maar de acties lopen bij het hele team uit. Dan zou ik zeggen: “Ik denk dat het capaciteit is. Iedereen zei vier uur per week toe, maar niemand heeft ze. Ik wil de sponsor laten kiezen: de uren vrijmaken, of de planning vertragen.”",
        "rubric": [
          "Gebruikt een gestructureerde check in plaats van een vaag gevoel",
          "Benoemt één soort vastzitten, onderbouwd met symptomen",
          "Koppelt het aan de passende oplossing en wie er moet handelen"
        ],
        "pushback": {
          "lines": [
            "“‘Het voelt vast’ is niks waar ik iets mee kan. Geef me feiten.”",
            "“Misschien denk je er te veel over na. Ga nog een paar weken door en kijk wat er gebeurt.”"
          ],
          "model": "“Terecht, een gevoel is niet genoeg. Feiten: negen van de twaalf acties van de afgelopen drie weken zijn uitgelopen, verspreid over het hele team, en de meesten halen ongeveer één van hun vier beloofde uren. Wachten maakt geen uren vrij. Ik vraag de sponsor deze week ze vrij te maken of de planning te vertragen, en vrijdag hoor je het.”",
          "rubric": [
            "Erkent de vraag om feiten",
            "Benoemt het probleem met concreet bewijs, geen vaag gevoel",
            "Stelt een concrete volgende stap voor met wie het kan oplossen"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden de vier soorten vastzitten uit en hoe je ze uit elkaar houdt.",
      "terms": [
        {
          "term": "Onduidelijk doel",
          "def": "Mensen zijn het oneens over wat succes is, dus elke oplossing gaat weer open."
        },
        {
          "term": "Onduidelijke weg",
          "def": "Het doel is helder, maar niemand weet hoe je er komt."
        },
        {
          "term": "Mensenprobleem",
          "def": "Iemand wiens steun je nodig hebt, geeft hem niet; je ziet het aan de uitlopende acties of de stilte van één persoon."
        },
        {
          "term": "Capaciteitsprobleem",
          "def": "Iedereen is het eens, maar niemand heeft de uren om het werk te doen."
        },
        {
          "term": "Afweging",
          "def": "Een keuze om het ene minder te geven zodat het andere meer krijgt, zoals tijd, scope of kwaliteit; meestal aan de sponsor (trade-off)."
        }
      ]
    },
    {
      "id": "pm.stuck.facts",
      "gist": "Onderbouw je diagnose met feiten uit drie bronnen, papier, wat je ziet, wat mensen zeggen; waar ze elkaar tegenspreken zit vaak het probleem.",
      "title": "Feiten verzamelen",
      "pre": [
        {
          "q": "Je wilt weten waarom acties in je project uitlopen. Wat geeft het eerlijkste beeld?",
          "options": [
            "Het statusrapport van vorige maand nog eens lezen",
            "De sponsor naar het eigen beeld vragen",
            "Nagaan wat af is, en met de mensen praten",
            "Een korte enquête naar het hele team sturen"
          ],
          "answer": "Nagaan wat af is, en met de mensen praten",
          "why": "Cijfers uit de actielijst plus wat mensen zelf zeggen geven twee bronnen die je naast elkaar kunt leggen. Een oud rapport of één mening geeft er maar één."
        }
      ],
      "parts": [
        {
          "id": "triangulate",
          "title": "Drie bronnen naast elkaar",
          "teach": [
            "Een diagnose op gevoel overtuigt niemand, jezelf ook niet. Voordat je zegt welke soort vastzitten het is (onduidelijk doel, onduidelijke weg, mensen of capaciteit), verzamel je feiten uit drie bronnen: wat er op papier staat, wat je ziet, en wat mensen zeggen.\n\nKomen die drie overeen, dan heb je een stevig beeld. Spreken ze elkaar tegen, dan zit daar vaak precies het probleem. Dat naast elkaar leggen heet triangulatie (triangulation)."
          ],
          "why": [
            "Elke bron laat een ander deel van de werkelijkheid zien: papier wat er gemeld is, de vloer wat er gebeurt, gesprekken wat mensen denken. Eén bron kan afwijken zonder dat je het merkt; drie samen laten dat verschil zien."
          ],
          "simpler": [
            "Denk aan een rechercheur die de plaats van het delict bekijkt, getuigen hoort en camerabeelden bestudeert. Vertellen ze allemaal hetzelfde, dan klopt het beeld. Spreken ze elkaar tegen, dan weet de rechercheur waar verder gezocht moet worden."
          ],
          "model": {"id": "pm.stuck.facts.triangulate", "after": 0},
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "ppc",
          "title": "Wat op papier staat",
          "teach": [
            "Op papier: de actielijst. Tel per week hoeveel toezeggingen er gedaan zijn en hoeveel er echt af zijn. In het Last Planner System, een planningsmethode uit de bouw die Glenn Ballard en Greg Howell in de jaren negentig ontwikkelden (proefschrift van Ballard, 2000), heet dat PPC (percent plan complete): afgeronde toezeggingen gedeeld door geplande toezeggingen. Alleen helemaal af telt.\n\n18 van de 30 af is een PPC van 60%. Teams die met Last Planner werken, mikken vaak op 80% of meer; een richtgetal uit de praktijk, geen norm."
          ],
          "why": [
            "PPC telt alleen wat helemaal af is, dus half werk maakt de score niet beter. Zo meet het of beloftes worden nagekomen, en de score zakt als er meer wordt toegezegd dan er past."
          ],
          "simpler": [
            "Denk aan een boodschappenlijst bij de kassa. Alleen wat echt in de tas zit, telt mee. Een artikel dat nog in het schap ligt, telt niet, ook al stond het bijna in je hand."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "patterns",
          "title": "Het patroon en de besluiten",
          "teach": [
            "Kijk ook naar het patroon: wie loopt uit, op welk soort werk, sinds wanneer? En naar de besluitenlijst (decision log), het overzicht van genomen en openstaande besluiten. Een besluit dat drie stuurgroepen achter elkaar wordt doorgeschoven, zegt vaak meer dan tien uitgelopen acties.\n\nEen issuelog, de lijst met open problemen en wie ze oplost, laat zien welke problemen te lang openstaan; gebruik hem als bewijs voor je diagnose."
          ],
          "why": [
            "Het patroon laat zien of het probleem bij één persoon, één soort werk of het hele systeem zit. Een besluit dat telkens wordt doorgeschoven zegt nog meer: iedereen wacht op iemand die niet kiest."
          ],
          "simpler": [
            "Denk aan een bibliotheek waar boeken te laat terugkomen. Is het steeds dezelfde lezer, dan ligt het bij die lezer. Komen alle boeken te laat, dan ligt het aan de regels van de bibliotheek."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "floor",
          "title": "Vloer en gesprekken",
          "teach": [
            "Wat je ziet: ga naar de gemba, de plek waar het werk gebeurt. Hangt het planbord vol oude kaartjes? Ligt de nieuwe werkinstructie in een la? Dat zijn feiten die geen rapport laat zien.\n\nWat mensen zeggen: korte gesprekken onder vier ogen, niet in de groep. Drie vragen werken goed: “Wat houdt je tegen?”, “Wat zou jij doen als je het project leidde?” en “Wat zegt niemand hardop?”"
          ],
          "why": [
            "Op de vloer zie je wat niemand in een rapport zet, zoals een bord vol oude kaartjes. In een gesprek onder vier ogen hoeft niemand gezichtsverlies te vrezen, dus mensen zeggen wat in de groep te riskant is."
          ],
          "simpler": [
            "Denk aan een recensent die niet alleen de menukaart leest, maar ook in de zaal kijkt en met gasten praat. De kaart zegt wat het restaurant belooft; de zaal en de gasten laten zien wat er echt gebeurt."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 6 bij een kabelfabrikant, in een project om de omsteltijd (changeover time) te verkorten. Het voelt traag. Je verzamelt eerst feiten.\n\nPapier: in drie weken zijn 30 acties toegezegd en 18 af, een PPC van 60%. Van de 12 open acties staan er 9 op naam van de twee ploegleiders van de nachtploeg. Op de besluitenlijst staat “extra wisselkar” al vier weken open.\n\nDaarna de gemba in de kabelfabriek: om 23:00 sta je bij lijn 4. De nachtploeg kent de nieuwe omstelvolgorde niet; het bord hangt bij de dagploeg.\n\nGesprekken: een ploegleider zegt: “Wij zijn nooit uitgenodigd.”\n\nConclusie: geen capaciteitsprobleem, maar een gat in de communicatie met de nachtploeg, plus één besluit dat bij de sponsor ligt. Je nodigt de nachtploeg uit en zet de extra wisselkar op de agenda van de stuurgroep.",
            "split": "Daarna de gemba"
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "pitfalls",
          "title": "Valkuilen en tegenbewijs",
          "teach": [
            "Valkuilen: alleen praten met mensen die het met je eens zijn; één verhaal als patroon zien; de cijfers uit een systeem geloven zonder te kijken hoe ze ontstaan.\n\nWaar experts over twisten: PPC meet of het team zijn beloftes nakomt, niet of het project opschiet. Critici vinden het daarom een zwakke maat voor voortgang. Kijk dus ook naar de mijlpalen. Een scherpe vraag aan jezelf: “Welk feit zou mijn diagnose onderuithalen?”"
          ],
          "why": [
            "Je zoekt vanzelf bevestiging voor wat je al denkt, waardoor een goed verhaal op een patroon lijkt. Een vraag die je diagnose bedreigt, dwingt je ook te zoeken naar wat er niet bij past."
          ],
          "simpler": [
            "Denk aan een weerbericht dat alleen de meetpunten noemt die de voorspelling bevestigen. De kijker merkt niet dat andere meetpunten iets anders zeggen. Pas een vraag als welk meetpunt de voorspelling weerlegt, brengt dat boven."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Iedereen is gewoon druk. Dat is hier altijd zo.”",
      "recall": [
        {
          "q": "De PPC is het deel van de toegezegde acties dat af is. In een week zijn 20 acties toegezegd. Er zijn er 14 helemaal af en 3 half af. Wat is de PPC, in procent?",
          "options": [
            "85%",
            "70%",
            "82%",
            "78%"
          ],
          "answer": "70%",
          "hint": "Bepaal eerst wat als af telt, en waardoor je deelt.",
          "why": "Half af telt niet: 14 / 20 = 0,7, dus 70%. Bij 85% en 78% tellen de halve acties heel of half mee, en bij 82% vallen de halve acties uit het totaal."
        },
        {
          "q": "De cijfers in het systeem zien er goed uit, maar de ploeg bij de lijn zegt dat niemand de nieuwe werkwijze kent. Wat is de verstandigste conclusie?",
          "options": [
            "De ploeg heeft gelijk en de cijfers zijn waardeloos",
            "Het systeem heeft gelijk en de ploeg overdrijft een beetje",
            "Hier zit waarschijnlijk het probleem, dus je zoekt verder",
            "Je wacht tot de cijfers het probleem ook laten zien"
          ],
          "answer": "Hier zit waarschijnlijk het probleem, dus je zoekt verder",
          "why": "Een tegenspraak tussen twee bronnen wijst naar iets wat nog niemand heeft benoemd; daar zoek je verder."
        },
        {
          "q": "Een project zit vast. In het overleg zegt iedereen dat het goed gaat, maar je gelooft dat niet. Je praat met een teamlid onder vier ogen. Met welke vraag hoor je het meest?",
          "options": [
            "“Ben je het eens met de planning?”",
            "“Waarom loop je achter met je acties?”",
            "“Kun je je acties voortaan op tijd afmaken?”",
            "“Wat zegt niemand hier hardop?”"
          ],
          "answer": "“Wat zegt niemand hier hardop?”",
          "why": "Met deze vraag mag hij vertellen wat in de groep niet gezegd wordt, zonder dat het over hemzelf gaat. Op “ben je het eens” volgt ja of nee. En vraag je naar zijn eigen acties, dan gaat hij zich verdedigen."
        },
        {
          "lintOk": "Twijfelen aan de rekensom is een echte eerste reactie op een hoge PPC met schuivende mijlpalen; de les wijst op wat PPC meet.",
          "q": "Een team haalt week na week 90% van de acties die het zelf toezegt (de PPC), maar de mijlpalen van het project schuiven. Wat is een waarschijnlijke verklaring?",
          "options": [
            "De mijlpalen zijn door de sponsor te ambitieus gezet",
            "Het team zegt vooral makkelijke dingen toe",
            "De PPC wordt verkeerd uitgerekend",
            "Het team rapporteert bewust te hoog"
          ],
          "answer": "Het team zegt vooral makkelijke dingen toe",
          "why": "PPC meet of beloftes worden nagekomen, niet of het werk het project verder brengt."
        },
        {
          "q": "Je zoekt het patroon achter uitlopende acties. Welke vraag helpt daarbij het meest?",
          "options": [
            "Wie loopt uit, op welk soort werk en sinds wanneer?",
            "Wie heeft de actielijst opgesteld en op welke datum?",
            "Hoeveel acties staan er in totaal op de lijst?",
            "Welke acties zijn het langst geleden toegezegd?"
          ],
          "answer": "Wie loopt uit, op welk soort werk en sinds wanneer?",
          "why": "Dan zie je bijvoorbeeld dat alleen bestellingen uitlopen, en pas sinds maart. Dat wijst je de weg naar de oorzaak. Hoeveel acties er zijn of wie de lijst maakte, zegt niets over waarom ze blijven liggen."
        }
      ],
      "practice": [
        {
          "q": "Een project bij een klant ligt al weken stil. Iedereen heeft een eigen verhaal over de oorzaak. Welke bronnen leg je naast elkaar om te zien wat er echt aan de hand is? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De actielijst met wat echt af is",
            "Een groepsgesprek met het hele team",
            "Wat je ziet op de plek van het werk",
            "Je eigen gevoel over wat er misgaat",
            "Wat mensen je onder vier ogen vertellen"
          ],
          "answers": [
            "De actielijst met wat echt af is",
            "Wat je ziet op de plek van het werk",
            "Wat mensen je onder vier ogen vertellen"
          ],
          "why": "Papier, de vloer en gesprekken onder vier ogen vullen elkaar aan. In een groep zeggen mensen minder, en een gevoel overtuigt pas als er feiten onder liggen."
        },
        {
          "q": "Je wilt weten waarom je project vastzit en kijkt op meerdere plekken. Koppel elke bron aan wat die je laat zien.",
          "kind": "match",
          "pairs": [
            [
              "Actielijst",
              "Wat is toegezegd en wat echt af is"
            ],
            [
              "Besluitenlijst",
              "Welke keuzes blijven liggen"
            ],
            [
              "Gemba",
              "Wat er op de vloer echt gebeurt"
            ],
            [
              "Gesprek onder vier ogen",
              "Wat mensen in de groep niet zeggen"
            ]
          ],
          "why": "De twee lijsten laten zien wat er op papier stilstaat. Op de vloer (gemba) zie je of dat klopt met de praktijk. En wat mensen dwarszit, hoor je vaak pas met z’n tweeën. Kijk je op één plek, dan mis je snel de echte oorzaak."
        }
      ],
      "situation": {
        "scene": "Je zit bij een zuivelfabriek, week 5 van een project om storingen aan de vulmachines te verminderen. De sponsor, de plantmanager, vraagt: “Klopt het dat het team niet meewerkt? Dat hoor ik van de onderhoudsmanager.”",
        "ask": "Hoe zoek je uit wat er echt speelt, en wat antwoord je nu?",
        "model": "“Dat weet ik nog niet, en ik wil het niet op een indruk zeggen. Ik leg deze week drie dingen naast elkaar: de actielijst, wie wat afmaakt; wat ik bij de vulmachines zie; en korte gesprekken met vier teamleden en de onderhoudsmanager. Vrijdag krijg je van mij één A4 met de feiten.”",
        "rubric": [
          "Geeft geen oordeel op basis van één bron",
          "Gebruikt papier, de vloer en gesprekken naast elkaar",
          "Belooft een concreet moment met feiten"
        ],
        "pushback": {
          "lines": [
            "“Ik heb geen week. De onderhoudsmanager zit hier twintig jaar; als hij het zegt, klopt het.”",
            "“Gesprekken onder vier ogen? Dan krijg je alleen klachten te horen.”"
          ],
          "model": "“Zijn ervaring neem ik serieus; ik spreek hem als eerste. Een week is lang, dat snap ik: woensdag heb je de actielijst en mijn eerste gesprekken. Klachten horen erbij, daarom leg ik ze naast de cijfers en wat ik zelf zie. Pas als die drie kloppen, zeg ik dat het team niet meewerkt.”",
          "rubric": [
            "Erkent de ervaring van de onderhoudsmanager",
            "Houdt vast aan meer dan één bron",
            "Komt het tempo tegemoet met een eerder moment"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit hoe je feiten verzamelt voordat je zegt waarom een project vastzit.",
      "terms": [
        {
          "term": "Triangulatie",
          "def": "Drie bronnen naast elkaar leggen (papier, wat je ziet, wat mensen zeggen) om te zien waar ze overeenkomen en waar niet."
        },
        {
          "term": "Last Planner System",
          "def": "Een planningsmethode uit de bouw van Glenn Ballard en Greg Howell, waarin de mensen die het werk doen wekelijks toezeggen wat ze afmaken."
        },
        {
          "term": "PPC",
          "def": "Percent plan complete: afgeronde toezeggingen gedeeld door geplande toezeggingen in een week; alleen helemaal af telt."
        },
        {
          "term": "Besluitenlijst",
          "def": "Het overzicht van genomen en openstaande besluiten, met wie besluit en wanneer."
        },
        {
          "term": "Gemba",
          "def": "De plek waar het werk echt gebeurt, zoals de vloer bij de lijn; daar ga je kijken in plaats van alleen rapporten te lezen."
        }
      ]
    },
    {
      "id": "pm.stuck.rootcause",
      "gist": "Stuur op oorzaken, niet op symptomen: vraag door via het ijsbergmodel tot iets concreets wat iemand kan veranderen.",
      "title": "Oorzaken onder de oppervlakte",
      "pre": [
        {
          "q": "Een planner vergeet steeds te controleren of het materiaal er is. Volgens Deming, een bekende kwaliteitsexpert, komen de meeste fouten door hoe het werk is ingericht en niet door de persoon. Welke vraag past daar het best bij?",
          "options": [
            "“Wie moet hier persoonlijk op aangesproken worden?”",
            "“Hoe vaak ging het deze maand mis, en wanneer?”",
            "“Moet deze planner extra training krijgen?”",
            "“Waardoor is deze controle zo makkelijk te vergeten?”"
          ],
          "answer": "“Waardoor is deze controle zo makkelijk te vergeten?”",
          "why": "Misschien staat de controle nergens in zijn planscherm, of komt de materiaallijst te laat. Dan vergeet de volgende planner het ook. Pas als het werk goed is ingericht en het gaat nog mis, kijk je naar training of naar de persoon."
        }
      ],
      "parts": [
        {
          "id": "symptom",
          "title": "Symptoom en oorzaak",
          "teach": [
            "Een symptoom is wat je ziet: acties lopen uit, overleggen worden afgezegd. Een oorzaak is wat het symptoom maakt. Wie op symptomen stuurt, met “iedereen moet zijn acties halen”, krijgt hetzelfde probleem volgende maand terug.\n\nDe vier soorten vastzitten (onduidelijk doel, onduidelijke weg, mensen, capaciteit) liggen al een laag onder de symptomen. Op dit niveau vraag je verder: waarom is het doel onduidelijk, en waarom heeft niemand dat opgelost?"
          ],
          "why": [
            "Een symptoom is de uitkomst van iets wat blijft doorwerken. Haal je alleen het symptoom weg, dan werkt de bron door en komt het terug, omdat niets aan wat het maakt is veranderd."
          ],
          "simpler": [
            "Denk aan een lekkende dakgoot. Je kunt de emmer onder het gat steeds legen, maar zolang de goot niet gerepareerd is, blijft er water komen. Het water in de emmer is het symptoom; de verstopte goot is de oorzaak."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "iceberg",
          "title": "Het ijsbergmodel",
          "teach": [
            "Een handig beeld is het ijsbergmodel (iceberg model) uit het systeemdenken. Boven water de gebeurtenissen, daaronder de patronen, daaronder de structuren die ze maken, en onderin het mentale model, wat mensen geloven. Het wordt vaak aan Peter Senge toegeschreven; de herkomst is onzeker.\n\nVoorbeeld: een actie loopt uit (gebeurtenis); dat gebeurt elke week bij onderhoud (patroon); onderhoud wordt alleen afgerekend op storingen (structuur); “projectwerk is extra” (mentaal model)."
          ],
          "why": [
            "Wat je ziet is het topje: een gebeurtenis. Herhaalt die zich, dan is het een patroon; een patroon komt uit regels en afspraken, en die rusten op wat mensen geloven. Elke laag verklaart de laag erboven."
          ],
          "simpler": [
            "Denk aan een boom: je ziet de bladeren en de takken, maar wat de boom laat groeien zit in de wortels en de grond. Gele bladeren zijn een signaal; wie alleen bladeren plukt, verandert niets aan de grond."
          ],
          "model": {"id": "pm.stuck.rootcause.iceberg", "after": 0},
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "system",
          "title": "Eerst het systeem",
          "teach": [
            "W. Edwards Deming, de Amerikaanse kwaliteitspionier, schatte in Out of the Crisis (1986) dat ongeveer 94% van de problemen bij het systeem hoort, de verantwoordelijkheid van het management, en zo’n 6% bij bijzondere oorzaken. Het is zijn schatting uit ervaring, geen meting.\n\nDe les voor een vastgelopen project: zoek eerst wat het systeem doet (rollen, prioriteiten, beloning, uren) voordat je een persoon de schuld geeft. Zo’n oorzaak in de manier van werken heet een systeemoorzaak."
          ],
          "why": [
            "Mensen werken binnen regels, prioriteiten en beloningen die ze niet zelf kozen. Veranderen die niet, dan doet een nieuwe persoon in dezelfde situatie vaak hetzelfde. Daarom kijk je eerst naar het systeem."
          ],
          "simpler": [
            "Denk aan een bus die steeds te laat komt, met steeds een andere chauffeur. Hoe goed de chauffeur ook is, de route heeft te weinig tijd gepland. Nieuwe chauffeurs veranderen daar niets aan, een nieuwe dienstregeling wel."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "whys",
          "title": "Doorvragen tot iets concreets",
          "teach": [
            "Doorvragen kan met vijf keer waarom (5 whys): bij elk antwoord vraag je opnieuw waarom. Stop pas bij iets wat iemand kan veranderen: een besluit, een regel, een afspraak.\n\nEen tweede vraag: “Welk besluit neemt niemand?” Achter veel vastzitten ligt een keuze die blijft liggen, bijvoorbeeld tussen twee afdelingen. Een issue, een open probleem dat niemand oplost, dat wekenlang openstaat, is vaak precies dat. Schrijf die keuze in één zin op; vaak is dat al de halve oplossing."
          ],
          "why": [
            "Elk waarom haalt een laag weg: het antwoord op het ene waarom is de vraag van het volgende. Je stopt bij iets wat iemand kan besluiten, omdat alleen een besluit of regel verandert wat de lagen erboven blijft veroorzaken."
          ],
          "simpler": [
            "Denk aan een lamp die niet brandt. Je vraagt waarom: de stekker ligt los. Waarom? De kabel is te kort. Pas bij die kabel kun je iets veranderen."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 8 bij een verpakkingsbedrijf. Je project moet de omsteltijd op de flexodrukpersen, die de folie bedrukken, verkorten. De acties van de onderhoudsmonteurs lopen al vijf weken uit. Het hoofd techniek zegt: “Mijn mensen zijn niet gemotiveerd.”\n\nJe weet: monteurs worden beoordeeld op het aantal opgeloste storingen per week. Projectacties staan niet in hun weekplanning. De sponsor heeft nooit gezegd wat voorgaat als er een storing is.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Loop het ijsbergmodel af. Gebeurtenis: acties lopen uit. Patroon: elke week, bij alle monteurs, dus niet één persoon. Structuur: ze worden alleen afgerekend op storingen en projectwerk staat niet in hun planning. Mentaal model: “projectwerk is extra”.\n\nHet is een systeemoorzaak, geen gebrek aan motivatie. Het besluit dat niemand neemt: hoeveel monteursuren per week naar het project gaan, en wat voorgaat bij een storing. Leg die keuze samen met het hoofd techniek bij de sponsor, en stel voor de projectacties in de weekplanning en de beoordeling op te nemen."
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typische fouten",
          "teach": [
            "Typische fouten: stoppen bij “mensen hebben geen tijd” (waarom niet?), of doorvragen tot “de cultuur”, te groot om iets mee te doen. Een goede oorzaak is concreet genoeg om morgen iets aan te veranderen.\n\nWaar experts over twisten: Demings 94% wordt soms gebruikt om mensen nooit aan te spreken. Maar het is een schatting, geen vrijbrief. Een scherpe vraag: “Als we morgen andere mensen neerzetten, loopt het dan ook vast?”"
          ],
          "why": [
            "Een te vage oorzaak, zoals “de cultuur”, geeft niemand een eerste stap, dus er verandert niets. Een te oppervlakkige oorzaak, zoals “geen tijd”, laat de echte oorzaak staan, dus het probleem komt terug."
          ],
          "simpler": [
            "Denk aan een stoel die wiebelt. “Het is oud meubilair” geeft je niets om te doen, en “de stoel is kapot” ook niet. “De poten zijn ongelijk” kun je vandaag nog oplossen."
          ],
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het ligt aan de mentaliteit hier. Daar kun je als project niks aan doen.”",
      "recall": [
        {
          "q": "De nachtploeg haalt de wekelijkse inspectie steeds niet. De sponsor wil de oorzaak weten. Welke zin beschrijft het verschil tussen symptoom en oorzaak het best?",
          "options": [
            "Het symptoom is het kleine probleem; de oorzaak is het grote probleem",
            "Het symptoom is wat je ziet gebeuren; de oorzaak is wat het laat gebeuren",
            "Het symptoom ligt bij de persoon; de oorzaak ligt bij het materiaal",
            "Het symptoom is wat de klant merkt; de oorzaak is wat de manager merkt"
          ],
          "answer": "Het symptoom is wat je ziet gebeuren; de oorzaak is wat het laat gebeuren",
          "why": "Wie alleen het zichtbare aanpakt, ziet het probleem terugkomen."
        },
        {
          "q": "Het ijsbergmodel verdeelt een probleem in lagen, van wat je ziet tot wat mensen geloven. Een afdeling wordt alleen beoordeeld op orders per uur en krijgt geen tijd voor projectwerk. Op welke laag zit die beoordelingsregel?",
          "options": [
            "Gebeurtenis: iets wat één keer gebeurt",
            "Patroon: iets wat vaker terugkomt",
            "Structuur: hoe het werk is ingericht",
            "Mentaal model: wat mensen geloven"
          ],
          "answer": "Structuur: hoe het werk is ingericht",
          "why": "Structuur is hoe het werk is geregeld: regels, doelen en wie waarover gaat. Deze regel zorgt dat projectwerk steeds blijft liggen, en dat is het patroon. Je kunt mensen aansporen, maar zolang de regel blijft, kiezen ze voor orders."
        },
        {
          "q": "Je vraagt al vier keer “waarom” door bij een vastlopend project. Wanneer stop je met doorvragen naar de oorzaak?",
          "options": [
            "Bij iets wat iemand deze week anders kan doen",
            "Na vijf keer, want zo is de methode bedoeld",
            "Bij iets waar het hele team het over eens is",
            "Bij iets wat op meer plekken tegelijk misgaat"
          ],
          "answer": "Bij iets wat iemand deze week anders kan doen",
          "why": "Bij “de manager tekent alleen op vrijdag” kun je stoppen: dat kan iemand morgen anders doen. Een team is het ook snel eens over “de cultuur”, maar die verandert niemand volgende week. Gaat iets op meer plekken mis, dan weet je nog niet waardoor. En vijf is maar een vuistregel."
        },
        {
          "q": "Deming schatte dat ongeveer 94% van de problemen komt door hoe het werk is ingericht, en niet door de mensen. Je sponsor noemt dat getal graag. Hoe gebruik je het het best?",
          "options": [
            "Als bewijs dat mensen in jouw project niets fout doen",
            "Als vaste meetwaarde voor de problemen in je eigen projecten",
            "Als argument dat het management van de fabriek zijn werk niet doet",
            "Als volgorde: kijk eerst naar het werk, dan pas naar de persoon"
          ],
          "answer": "Als volgorde: kijk eerst naar het werk, dan pas naar de persoon",
          "why": "Het is een schatting uit ervaring en geen meting in jouw fabriek. Het zegt wel waar je de meeste kans hebt om iets te vinden. Soms ligt het toch aan een persoon, maar dat weet je pas als het werk zelf in orde is."
        },
        {
          "q": "Bestellingen voor het project blijven liggen. Welke gevonden oorzaak kan iemand nog deze week veranderen?",
          "options": [
            "De cultuur hier is niet gericht op snel schakelen",
            "Mensen hebben geen tijd voor projectwerk",
            "Alleen de manager mag tekenen en die is vaak weg",
            "Inkoop is gewoon niet gemotiveerd"
          ],
          "answer": "Alleen de manager mag tekenen en die is vaak weg",
          "why": "Een regel die je kunt aanpassen is concreet. “Cultuur”, “geen tijd” en “niet gemotiveerd” vragen nog een waarom."
        }
      ],
      "practice": [
        {
          "q": "Het ijsbergmodel zoekt onder wat je ziet gebeuren steeds een diepere verklaring. Zet de lagen van boven (zichtbaar) naar onder (diepst).",
          "kind": "order",
          "items": [
            "Gebeurtenis",
            "Patroon",
            "Structuur",
            "Mentaal model"
          ],
          "why": "Je ziet eerst de gebeurtenis; elke laag eronder verklaart de laag erboven, tot aan wat mensen geloven."
        },
        {
          "q": "Een project loopt vast en je vraagt steeds door: waarom gebeurt dit? Je stopt als je iets vindt wat iemand volgende week kan veranderen. Bij welke antwoorden kun je stoppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Niemand heeft besloten welke klus voorgaat”",
            "“De mensen hier hebben het gewoon te druk”",
            "“Zo is de cultuur in dit bedrijf nu eenmaal”",
            "“We hebben niet afgesproken wie de lijst bijwerkt”"
          ],
          "answers": [
            "“Niemand heeft besloten welke klus voorgaat”",
            "“We hebben niet afgesproken wie de lijst bijwerkt”"
          ],
          "why": "Een besluit kun je nemen en een afspraak kun je maken. Bij “te druk” moet je nog vragen waarmee en waardoor. En een cultuur verander je niet volgende week: vraag dan wat mensen precies doen, en waarom."
        }
      ],
      "situation": {
        "scene": "Je zit bij een metaalbedrijf. In het weekoverleg zegt de productiemanager over je 5S-project, een methode om werkplekken op orde te brengen: “Die ploeg van Kees doet gewoon niet mee. Ik spreek hem er maandag op aan.” Het is de derde ploeg met dezelfde achterstand.",
        "ask": "Wat zeg je?",
        "model": "“Voor je Kees aanspreekt: het is de derde ploeg met precies dezelfde achterstand. Dan zit het waarschijnlijk niet in Kees. Mag ik deze week met twee ploegleiders kijken wat er in de weg zit? Ik vermoed dat de 5S-ronde niet in de ploegplanning staat. Vrijdag laat ik je zien wat ik vond, en dan beslissen we samen.”",
        "rubric": [
          "Wijst op het patroon over meerdere ploegen",
          "Zoekt eerst een systeemoorzaak voor hij een persoon de schuld geeft",
          "Stelt een korte, concrete check voor met een moment"
        ],
        "pushback": {
          "lines": [
            "“Systeem, systeem. Uiteindelijk moet iemand het gewoon doen. Kees is ploegleider, dit is zijn werk.”",
            "“Als ik op jou wacht, verlies ik weer een week.”"
          ],
          "model": "“Klopt, Kees blijft verantwoordelijk, en doet hij niet mee, dan spreek je hem aan. Maar drie ploegen met dezelfde achterstand wijzen op iets wat ze alle drie raakt. Ik heb geen week nodig: donderdag weet ik of de 5S-ronde in hun planning staat. Staat hij erin en doet Kees toch niet mee, dan sta ik achter je gesprek.”",
          "rubric": [
            "Erkent de verantwoordelijkheid van de ploegleider",
            "Houdt vast aan het patroon als bewijs",
            "Biedt een snelle check met een duidelijke afspraak"
          ]
        }
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit waarom je eerst naar het systeem kijkt voordat je iemand aanspreekt.",
      "terms": [
        {
          "term": "Symptoom",
          "def": "Wat je ziet gebeuren, zoals uitlopende acties; het teken van een probleem, niet het probleem zelf."
        },
        {
          "term": "IJsbergmodel",
          "def": "Een beeld uit het systeemdenken: gebeurtenissen boven water, daaronder patronen, structuren en mentale modellen."
        },
        {
          "term": "Mentaal model",
          "def": "Wat mensen geloven over hoe het werkt, zoals “projectwerk is extra”; de diepste laag van het ijsbergmodel."
        },
        {
          "term": "Systeemoorzaak",
          "def": "Een oorzaak in de manier van werken (rollen, prioriteiten, beloning, uren) in plaats van in één persoon."
        },
        {
          "term": "Vijf keer waarom",
          "def": "Blijven doorvragen naar het waarom tot je bij iets komt wat iemand kan veranderen; vijf is een richtgetal."
        }
      ]
    },
    {
      "id": "pm.stuck.healthcheck",
      "gist": "Een projectreview is een onafhankelijke doorlichting: spreek vooraf de vraag af, laat de projectleider het rapport eerst zien en geef drie tot vijf aanbevelingen.",
      "title": "Een projectreview leiden",
      "pre": [
        {
          "q": "Een sponsor vraagt je een vastgelopen project van een collega door te lichten. Wat maakt zo’n review het meest geloofwaardig?",
          "options": [
            "Dat je het project kent, omdat je er eerder aan meewerkte",
            "Dat de projectleider zelf mag vertellen wat er misging",
            "Dat je de planning en de cijfers tot in detail narekent",
            "Dat de uitkomst je niets oplevert en je veel mensen spreekt"
          ],
          "answer": "Dat de uitkomst je niets oplevert en je veel mensen spreekt",
          "why": "Heb je geen belang bij de uitkomst en hoor je hetzelfde van meer kanten, dan is je oordeel moeilijk weg te zetten. Eerder meewerken geeft kennis, maar dan beoordeel je ook je eigen werk. Cijfers narekenen is nuttig, maar het is maar één bron."
        }
      ],
      "parts": [
        {
          "id": "frame",
          "title": "De vraag en de afspraken",
          "teach": [
            "Soms moet je niet je eigen project ontwarren, maar dat van een ander. Een sponsor vraagt: “Kun jij eens kijken wat daar mis is?” Dat heet een projectreview of gezondheidscheck (health check): een korte, onafhankelijke doorlichting met een oordeel en advies.\n\nDe Britse overheid doet dit sinds het begin van deze eeuw met de Gateway-review: een klein team ervaren reviewers, enkele dagen interviews en documenten, en een rapport met een oordeel over hoe zeker het is dat het project levert.",
            "Onafhankelijk betekent: je hebt geen belang bij de uitkomst. Je zat niet in het project en je verdient niet aan het vervolg. Kan dat niet, zeg het dan vooraf.\n\nSpreek met de sponsor af: de vraag (“haalt dit project zijn doel, en wat is ervoor nodig?”), wie het rapport krijgt, en dat de projectleider het als eerste ziet. Zonder die afspraak voelt een review als een afrekening, en krijg je geen eerlijke antwoorden."
          ],
          "why": [
            "Iemand van buiten het project heeft geen belang bij de uitkomst en ziet wat de betrokkenen niet meer opmerken. Daarom weegt het oordeel zwaarder en kan het niet worden weggezet als gekleurd.",
            "Mensen die zich beoordeeld voelen, verdedigen zich en zeggen niet wat er speelt. Een afgesproken vraag en voorinzage maken er een onderzoek naar het project van, dus praten ze vrijer."
          ],
          "simpler": [
            "Denk aan een bouwkundige die een huis keurt voor de koop. De bouwkundige verdient niet aan de verkoop, dus het oordeel en het advies tellen. Koper en verkoper kunnen het niet wegzetten als gekleurd.",
            "Denk aan een examencommissie die vooraf bekendmaakt wat er getoetst wordt en wie de uitslag krijgt. Zonder die afspraak voelt de uitslag als een straf en gaan kandidaten zich verdedigen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "setup",
          "title": "Lezen en interviewen",
          "teach": [
            "De opzet, naar de Gateway-praktijk: lees eerst de projectopdracht, de planning, de laatste statusrapporten en de besluitenlijst. Interview dan mensen op alle lagen, vaak acht tot twaalf: sponsor, projectleider, teamleden, gebruikers, een leverancier. Een Gateway-review duurt meestal drie à vier dagen ter plaatse; bij een klein project is twee dagen vaak genoeg.\n\nVraag iedereen hetzelfde: “Wat gaat goed? Wat houdt het tegen? Wat zou jij doen? Hoe zeker ben je dat het lukt?”"
          ],
          "why": [
            "Wie op alle lagen luistert, ziet waar de verhalen verschillen, en die verschillen wijzen op het probleem. Dezelfde vier vragen aan iedereen maken antwoorden vergelijkbaar, anders vergelijk je meningen over verschillende dingen."
          ],
          "simpler": [
            "Denk aan een sollicitatiecommissie die alle kandidaten dezelfde vragen stelt. Zo kan de commissie de antwoorden naast elkaar leggen en verschillen zien, in plaats van indrukken te vergelijken over verschillende onderwerpen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "verdict",
          "title": "Oordeel en aanbevelingen",
          "teach": [
            "Het oordeel: niet alleen een statuskleur voor vandaag, maar een slagingskans (delivery confidence): hoe zeker je bent dat het project zijn doel haalt, op een schaal van “zeer waarschijnlijk” tot “lijkt onhaalbaar”. De Britse overheid gebruikt zo’n schaal, met kleuren van groen tot rood; de stappen veranderden door de jaren.\n\nGroen op papier bij een rood beeld is een “watermeloen”: groen van buiten, rood van binnen. Geef daarna drie tot vijf aanbevelingen met wie, wat en wanneer. Een vuistregel: tien aanbevelingen worden er nul."
          ],
          "why": [
            "Een kleur zegt hoe het nu staat; een slagingskans kijkt vooruit naar het doel. Een korte lijst met eigenaar en datum wordt opgepakt omdat iedereen weet wat er van de eigenaar wordt verwacht; bij een lange lijst kiest niemand."
          ],
          "simpler": [
            "Denk aan een trainer die niet alleen de snelheid van nu van een marathonloper noemt, maar ook hoe groot de kans is dat de finish gehaald wordt. Een mooie tussentijd zegt weinig als de loper kreupel loopt."
          ],
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "pitfalls",
          "title": "Valkuilen",
          "teach": [
            "Valkuilen: de projectleider pas bij het eindrapport spreken; schuld zoeken in plaats van oorzaken; een rapport dat de sponsor spaart terwijl die deel van het probleem is.\n\nWaar experts over twisten: een buitenstaander ziet meer, maar mist context; een peer review, door een collega uit hetzelfde vak, kent de inhoud, maar is minder vrij. Een scherpe vraag aan elke geïnterviewde: “Wat weet jij dat de sponsor niet weet?”"
          ],
          "why": [
            "Een rapport dat schuld zoekt, laat mensen zich verdedigen in plaats van meedenken. Een rapport dat de sponsor spaart, laat de oorzaak staan. Beide houden het probleem dus op zijn plek."
          ],
          "simpler": [
            "Denk aan een begeleider van een proefschrift die pas bij de eindversie met de student praat. De student gaat zich verdedigen, in plaats van mee te denken. Met eerder inzage denkt de student mee."
          ],
          "example": {
            "kind": "faded",
            "text": "Een netbeheerder. De sponsor van een project om de vrijgave van klussen te digitaliseren vraagt je, via je partner, om in twee weken te kijken waarom het al drie maanden stilstaat. Projectleider is Sanne, een senior adviseur van een ander bureau. Zij rapporteert al acht weken oranje.\n\nJe hebt de projectopdracht, de planning en zes statusrapporten. De sponsor zegt: “Ik wil gewoon weten of Sanne het kan.”",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Stel eerst de vraag bij: niet “kan Sanne het?” maar “haalt dit project zijn doel, en wat is ervoor nodig?” Spreek af dat Sanne het rapport als eerste ziet, en vertel haar zelf wat je komt doen.\n\nLees de stukken en interview in vier dagen tien mensen: sponsor, Sanne, drie planners, twee monteurs, IT, de leverancier van de app en de controller. Iedereen krijgt dezelfde vier vragen.\n\nRapport: een slagingskans, bijvoorbeeld “twijfelachtig zonder ingreep”, de belangrijkste oorzaken, en vier aanbevelingen met eigenaar en datum. Hoort de sponsor bij de oorzaken, bijvoorbeeld door twee stuurgroepen af te zeggen, dan staat dat er ook in, en bespreek je het eerst met hem."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Kom jij eens even kijken wat er mis is? Maar niet te veel ophef, hè.”",
      "recall": [
        {
          "q": "Je beoordeelt het vastgelopen project van een collega. Zij leest je rapport voordat de sponsor het krijgt, en stuurt vier opmerkingen terug. Welke verwerk je zonder meer?",
          "options": [
            "“Oranje past beter dan rood, want het team werkt hard.”",
            "“Het stuk over de sponsor kan korter, dat ligt gevoelig.”",
            "“Stuur het over twee weken, dan is de planning weer op orde.”",
            "“De leverancier begon in mei. In je rapport staat maart.”"
          ],
          "answer": "“De leverancier begon in mei. In je rapport staat maart.”",
          "why": "Daarom leest zij het eerst: zij ziet fouten in de feiten, en wordt niet verrast. Kijk zo’n datum na en pas hem aan. Over je oordeel gaat zij niet. Blijkt het door de juiste feiten anders te liggen, dan pas je het zelf aan. Wat gevoelig ligt, moet de sponsor juist weten."
        },
        {
          "q": "Je doet een projectreview bij een project met veertig mensen. Hoeveel mensen interview je ongeveer?",
          "options": [
            "De sponsor en de projectleider",
            "Twee of drie mensen uit het team",
            "Acht tot twaalf, verspreid over alle lagen",
            "Een dertigtal, om het hele project te dekken"
          ],
          "answer": "Acht tot twaalf, verspreid over alle lagen",
          "why": "Zegt één persoon iets, dan is het een mening. Hoor je het van zes mensen op verschillende plekken, dan is het een patroon. Met alleen de sponsor en de projectleider mis je de vloer, en dertig gesprekken kosten weken."
        },
        {
          "q": "Je beoordeelt een project van iemand anders. De statuskleur is groen. Toch zet je in je reviewrapport ook een slagingskans: hoe groot de kans is dat het project zijn doel haalt. Waarom?",
          "options": [
            "Het is gebruikelijk in een reviewrapport",
            "De kleur gaat over nu, de kans over straks",
            "De projectleider accepteert het makkelijker",
            "Dan zijn aanbevelingen minder nodig"
          ],
          "answer": "De kleur gaat over nu, de kans over straks",
          "why": "Een project kan nu op schema liggen en later toch mislukken, bijvoorbeeld omdat het moeilijkste deel nog moet komen. Dat zie je niet aan de kleur. Met de slagingskans erbij kan de opdrachtgever nog iets doen."
        },
        {
          "q": "Je review levert twintig bevindingen op. Waarom beperk je de aanbevelingen tot drie tot vijf?",
          "options": [
            "Het rapport moet op één pagina passen",
            "De overige bevindingen zijn te onzeker",
            "Een lange lijst wordt meestal niet uitgevoerd",
            "Meer aanbevelingen laten de projectleider er slecht uitzien"
          ],
          "answer": "Een lange lijst wordt meestal niet uitgevoerd",
          "why": "Een korte lijst met eigenaar en datum wordt opgepakt; een lange lijst verdwijnt in een la."
        },
        {
          "q": "Een project met lasrobots loopt vast. De sponsor wil in twee dagen weten of de gekozen robot wel de juiste is. Over de samenwerking zijn er geen klachten. Wie kan dit het best beoordelen?",
          "options": [
            "Een projectleider uit een andere fabriek, die ook lasrobots invoerde",
            "Een adviseur van buiten, die in veel sectoren projecten beoordeelde",
            "De leverancier van de robot, die de techniek van binnen kent",
            "De projectleider zelf, die het hele dossier in het hoofd heeft"
          ],
          "answer": "Een projectleider uit een andere fabriek, die ook lasrobots invoerde",
          "why": "De twijfel gaat over techniek en er is weinig tijd, dus je hebt iemand nodig die het vak kent. Een adviseur van buiten kijkt vrijer, en is beter als het om de samenwerking of de sponsor gaat. De leverancier en de projectleider weten veel, maar hebben zelf belang bij het antwoord."
        }
      ],
      "practice": [
        {
          "q": "Een sponsor vraagt je een vastgelopen project van een collega door te lichten. Zet de stappen in de juiste volgorde.",
          "kind": "order",
          "items": [
            "De vraag en de afspraken met de sponsor",
            "De stukken lezen",
            "Mensen op alle lagen interviewen over wat je in de stukken opvalt",
            "Het oordeel en de aanbevelingen schrijven",
            "Het geschreven rapport aan de projectleider laten zien, vóór de sponsor het krijgt"
          ],
          "why": "Je spreekt eerst de vraag af, verzamelt dan feiten, schrijft het oordeel en laat het eerst aan de projectleider zien. Zo komt er niets onverwachts bij de sponsor aan."
        },
        {
          "q": "Je beoordeelt als buitenstaander een vastgelopen project. In je gesprek met de sponsor vallen vier begrippen. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Onafhankelijk",
              "Geen belang bij de uitkomst"
            ],
            [
              "Slagingskans",
              "Hoe groot de kans is dat het project zijn doel haalt"
            ],
            [
              "Peer review",
              "Review door een collega uit hetzelfde vak"
            ],
            [
              "Watermeloen",
              "De rapportage zegt groen, terwijl het project slecht loopt"
            ]
          ],
          "why": "Wie zelf iets te winnen heeft bij het project, oordeelt minder eerlijk. De slagingskans kijkt vooruit, een kleur zegt hoe het nu gaat. En een watermeloen is groen van buiten en rood van binnen, net als zo’n rapportage."
        }
      ],
      "situation": {
        "scene": "Je bent halverwege een review bij een kunststoffabriek. In het interview zegt de projectleider, een ervaren engineer: “Ik weet wat je komt doen. De sponsor zoekt een zondebok.”",
        "ask": "Wat zeg je?",
        "model": "“Ik snap dat het zo voelt. Mijn vraag van de sponsor is of het project zijn doel haalt en wat ervoor nodig is, niet wie de schuld heeft. Jij ziet mijn rapport als eerste en mag er feitelijke fouten uit halen. Wat ik van je wil weten: wat houdt het project tegen, en wat zou jij doen als je alles mocht besluiten?”",
        "rubric": [
          "Erkent zijn wantrouwen zonder het weg te praten",
          "Legt de vraag en de afspraken van de review uit",
          "Brengt het gesprek terug naar oorzaken en zijn kijk"
        ],
        "pushback": {
          "lines": [
            "“Mooi praatje. Maar jij wordt betaald door de sponsor. Hoe onafhankelijk ben je nou echt?”",
            "“Als ik eerlijk zeg dat de sponsor zelf het probleem is, sta ik volgende maand op straat.”"
          ],
          "model": "“Terechte vraag. De sponsor betaalt, maar ik heb geen belang bij de uitkomst, ook niet bij een vervolgopdracht. Wat jij zegt, komt zonder naam in het rapport, alleen als meer mensen het noemen. Ligt een oorzaak bij de sponsor, dan bespreek ik dat zelf met hem.”",
          "rubric": [
            "Beantwoordt de vraag over onafhankelijkheid eerlijk",
            "Belooft vertrouwelijkheid zonder te overdrijven",
            "Neemt de lastige boodschap naar de sponsor zelf op zich"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit hoe je een projectreview opzet en wat hij ervan krijgt.",
      "terms": [
        {
          "term": "Projectreview",
          "def": "Een korte, onafhankelijke doorlichting van een project met een oordeel en een paar aanbevelingen."
        },
        {
          "term": "Gateway-review",
          "def": "De onafhankelijke review van de Britse overheid: een klein team, enkele dagen interviews en documenten, een oordeel over de slagingskans."
        },
        {
          "term": "Onafhankelijk",
          "def": "Zonder belang bij de uitkomst: niet in het project, en niet verdienend aan het vervolg."
        },
        {
          "term": "Slagingskans",
          "def": "Een oordeel over hoe zeker het is dat een project zijn doel haalt, op een schaal van zeer waarschijnlijk tot onhaalbaar."
        },
        {
          "term": "Peer review",
          "def": "Een review door een collega uit hetzelfde vak: kent de inhoud, maar staat minder vrij dan een buitenstaander."
        }
      ]
    },
    {
      "id": "pm.stuck.buytime",
      "gist": "Weet je het niet, noem dan een concreet moment waarop je terugkomt en houd je eraan; scheid wat je weet, denkt en niet weet.",
      "title": "Professioneel tijd kopen",
      "pre": [
        {
          "q": "Een plantdirecteur stelt je in een overleg een vraag die je niet kunt beantwoorden. Welke reactie kost het meeste vertrouwen?",
          "options": [
            "Een zelfverzekerde gok die later fout blijkt",
            "“Dat weet ik nog niet; ik kom er donderdag bij je op terug.”",
            "“Goede vraag, ik check het even bij de engineer.”",
            "“Mijn eerste beeld is X, maar ik wil het bevestigen.”"
          ],
          "answer": "Een zelfverzekerde gok die later fout blijkt",
          "why": "Vertrouwt hij op je gok en blijkt die later fout, dan twijfelt hij ook aan je volgende antwoord. Zeg je dat je het nog niet weet en wanneer je het wel weet, dan is er niets aan de hand."
        }
      ],
      "parts": [
        {
          "id": "promise",
          "title": "Zeg wanneer je terugkomt",
          "teach": [
            "Weet je het niet, zeg dat dan, en zeg wanneer je het wel weet. “Goede vraag. Ik wil niet gokken. Ik check het bij de onderhoudsengineer en kom er donderdag bij je op terug.”\n\nTwee regels: noem een concreet moment, en houd je eraan. Een beloofd antwoord op donderdag dat op donderdag komt, bouwt meer vertrouwen dan een snel antwoord ter plekke."
          ],
          "why": [
            "Een toezegging met een moment maakt van “ik weet het niet” een afspraak die de ander kan controleren. Komt het antwoord dan, dan bewijs je dat je woord telt; een vage belofte kan niemand toetsen."
          ],
          "simpler": [
            "Denk aan een bezorger die belooft: “Ik ben morgenochtend bij je.” Komt de bezorger dan echt, dan geloof je de volgende belofte ook. Zegt de bezorger “ik kom wel eens langs”, dan weet je niets en blijf je wachten."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "split",
          "title": "Weten, denken, niet weten",
          "teach": [
            "Scheid wat je weet, wat je denkt en wat je niet weet. “We weten dat de afzeggingen naar 9% zijn gedaald. We denken dat het vooral door de materiaalcheck komt. We weten nog niet of het standhoudt in het drukke seizoen.”\n\nZeg op welke aanname je leunt: iets wat je voorlopig als waar behandelt, zonder bewijs. Senior mensen vertrouwen een consultant die dat onderscheid maakt; ze wantrouwen er een die over alles even zeker klinkt."
          ],
          "why": [
            "Wie hard en zacht door elkaar zegt, dwingt de luisteraar zelf te zoeken wat betrouwbaar is. Door het verschil te benoemen laat je zien hoe sterk elke bewering is, zodat anderen hun besluit op het harde deel bouwen."
          ],
          "simpler": [
            "Denk aan een makelaar die zegt: “Het huis heeft een nieuw dak, de buurt wordt waarschijnlijk rustiger en over de fundering weet ik nog niets.” Zo hoor je wat vaststaat, wat een verwachting is en wat nog open ligt."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "holding",
          "title": "Het tussenbericht",
          "teach": [
            "Een tussenbericht is voor als er iets misgaat en je nog niet het hele beeld hebt: wat we weten, wat we nu doen, wanneer je meer hoort. “De pilotdata van vorige week ontbreekt. We checken met IT of het een rapportagefout is. Om 14:00 krijg je een update.”\n\nDat stopt het speculeren en koopt je een paar uur. Laat oorzaken weg die je nog niet bevestigd hebt."
          ],
          "why": [
            "Zonder bericht vult de omgeving de leegte met gissingen, en die verspreiden zich sneller dan feiten. Een bericht met wat je weet, doet en wanneer je meer zegt, geeft de ander een vast punt tot het hele beeld er is."
          ],
          "simpler": [
            "Denk aan een ziekenhuis dat bij een storing meldt: “De lift is uitgevallen, de monteur is onderweg en we laten u weten wanneer de lift weer werkt.” Niemand hoeft te raden wat er aan de hand is. De geruchten houden op."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "pushed",
          "title": "Onder druk een getal geven",
          "teach": [
            "Word je gepusht om ter plekke te beslissen: “Ik wil je een goed antwoord geven, geen snel antwoord. Mag ik er morgen om 10 uur op terugkomen?” Meestal zegt niemand nee.\n\nGebruik het niet te vaak: als je het weet, geef antwoord. Een voorlopig beeld is vaak prima: “Mijn eerste beeld is X; donderdag bevestig ik het.” Vraagt iemand een getal dat je niet hebt? Geef een bandbreedte, een lage en een hoge waarde, met waar het van afhangt."
          ],
          "why": [
            "Een besluit onder tijdsdruk gaat vaak mis omdat gegevens of afhankelijkheden ontbreken. Een bandbreedte met wat het verschil bepaalt, maakt de onzekerheid zichtbaar en laat zien wat er nog beslist moet worden."
          ],
          "simpler": [
            "Denk aan een kleermaker die gevraagd wordt of het pak klaar is voor de bruiloft. De kleermaker zegt: “Dat hangt af van de stof, die komt woensdag binnen. Dan kan ik het zeggen.” Zo weet de klant waarvan het afhangt en wanneer het duidelijk wordt."
          ],
          "example": {
            "kind": "worked",
            "text": "Stuurgroep (steering group), het maandelijkse overleg waar de sponsor en senior managers beslissen, bij een maker van metalen onderdelen. De CFO, de financieel directeur, draait zich naar je toe: “Dus wat is de besparing volgend jaar? Ik heb vrijdag een getal nodig voor de begroting.”\n\nHet is dinsdag. Jij schat tussen de 100.000 en 250.000 euro per jaar. Het verschil hangt af van of lijn 2 volgend jaar in scope zit, dus bij het project hoort, en dat heeft niemand besloten.\n\nGeef de CFO de bandbreedte van de besparing en waar die van afhangt, en beloof een moment voor zijn deadline. “Tussen de 100 en 250 duizend. Het verschil is lijn 2. Ik check morgen bij de productiemanager of lijn 2 volgend jaar meedoet, en donderdag stuur ik je één getal met de aannames, een dag voor je deadline.”\n\nDoe dan precies dat. Is lijn 2 donderdag nog niet besloten, adviseer hem dan de voorzichtige 100.000 te begroten en de 150.000 extra apart te laten zien, met wat ervoor moet gebeuren.",
            "split": "Geef de CFO"
          },
          "ask": [
            "r2",
            "r4",
            "c1"
          ]
        },
        {
          "id": "bluff",
          "title": "Nooit bluffen",
          "teach": [
            "Bluf nooit. Bluffen, een gok als feit brengen, valt sneller op dan je denkt: engineers en controllers testen je, en na één verzonnen getal wordt elk volgend getal betwijfeld.\n\nWaar experts over twisten: sommige seniors zeggen dat klanten betalen voor zekerheid, niet voor “ik zoek het uit”. Het midden: zeg erbij hoe zeker je bent (calibrated confidence). Een scherpe vraag aan jezelf: “Wat moet ik weten om het zeker te weten, en wie weet dat?”"
          ],
          "why": [
            "Een verzonnen getal is een claim die later kan worden gecontroleerd. Blijkt het fout, dan weet de luisteraar dat jouw getallen niet te vertrouwen zijn en gaat die ze allemaal nalopen."
          ],
          "simpler": [
            "Denk aan een advertentie voor een vakantiehuisje met een verzonnen zeezicht. Een gast die aankomt en een parkeerplaats ziet, gelooft de andere beweringen in de advertentie ook niet meer, ook al zijn die waar."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Ik heb een getal nodig, geen bandbreedte. Geef me gewoon je beste gok.”",
      "recall": [
        {
          "lintOk": "Schriftelijk vastleggen lijkt betrouwbaar; volgens de les gaat het om een concreet moment dat je nakomt, niet om het kanaal.",
          "q": "Een klant stelt een vraag. Je weet het antwoord nog niet en belooft erop terug te komen. Welke zin geeft hem het meeste vertrouwen?",
          "options": [
            "“U hoort zo snel mogelijk van mij.”",
            "“U hoort het donderdag om tien uur.”",
            "“Ik vraag het vandaag na bij mijn manager.”",
            "“Ik zet het antwoord voor u op papier.”"
          ],
          "answer": "“U hoort het donderdag om tien uur.”",
          "why": "Aan een dag en een tijd kan hij zien of je je belofte houdt. “Zo snel mogelijk” klinkt vlot, maar hij weet niet wanneer hij je mag aanspreken. Vandaag navragen is mooi, maar zegt niet wanneer hij iets hoort. Bel dan wel echt om tien uur, ook als je nog niets weet."
        },
        {
          "lintOk": "Excuses met een belofte, of geruststellen, zijn de gewone eerste berichten; de les vraagt feiten en een volgend moment.",
          "q": "Een leverancier meldt dat de levering van morgen niet komt en je weet nog niet waarom. Wat zet je in je eerste bericht aan de klant?",
          "options": [
            "Een volledige analyse van de oorzaak, met het bewijs erbij",
            "Excuses en een belofte dat het niet meer gebeurt",
            "Wat je weet, wat je nu doet en wanneer je meer hoort",
            "Een geruststelling dat het onder controle is"
          ],
          "answer": "Wat je weet, wat je nu doet en wanneer je meer hoort",
          "why": "Morgen staat de klant anders voor niets te wachten, dus hij moet het nu weten. Zeg ook wanneer hij meer hoort, dan hoeft hij je niet te bellen. Een belofte dat het nooit meer gebeurt, kun je niet waarmaken: je weet nog niet eens waardoor het kwam."
        },
        {
          "q": "Een klant vraagt hoe lang een klus gaat duren. Je hebt alleen een schatting met een lage en een hoge waarde. Wat doe je?",
          "options": [
            "Het gemiddelde noemen, alsof het al helemaal vaststaat",
            "Niets zeggen, totdat je zeker weet wat het gaat worden",
            "De hoogste waarde noemen, zodat de klant tevreden is",
            "Beide waarden noemen, en wanneer je het preciezer weet"
          ],
          "answer": "Beide waarden noemen, en wanneer je het preciezer weet",
          "why": "Zo kan de klant al plannen en rekening houden met een tegenvaller. Zeg er ook bij wat je nog moet weten om preciezer te zijn. Noem je één getal, dan denkt hij dat het vaststaat en valt het later tegen."
        },
        {
          "q": "Een consultant zegt er bij de directie steeds bij wat hij zeker weet, wat hij denkt en wat hij niet weet. Waarom vertrouwt de directie hem juist daardoor?",
          "options": [
            "Zo weten ze op welke uitspraken ze kunnen bouwen",
            "Het maakt rapporten langer en vollediger",
            "Zo kan hij zich indekken als het anders loopt",
            "Het laat zien dat hij veel ervaring heeft met soortgelijke projecten"
          ],
          "answer": "Zo weten ze op welke uitspraken ze kunnen bouwen",
          "why": "Klinkt hij over alles even zeker, dan weten ze niet wat een feit is en wat een gok. Blijkt er één ding niet te kloppen, dan twijfelen ze ook aan de rest."
        },
        {
          "q": "Een directeur dringt in een overleg aan op een besluit nu, maar jij hebt de cijfers pas morgen. Welke reactie past het best?",
          "options": [
            "Zeggen dat besluiten nemen niet jouw taak is",
            "Je beste gok geven, want dat is beter dan niets",
            "Een goed antwoord beloven en het tijdstip noemen",
            "Het besluit naar een volgend overleg doorschuiven"
          ],
          "answer": "Een goed antwoord beloven en het tijdstip noemen",
          "why": "Je koopt de tijd om het goed te doen, en het tijdstip maakt van uitstel een afspraak. Een gok of doorschuiven geeft die zekerheid niet."
        },
        {
          "q": "Je noemt in een overleg een getal dat je niet kunt onderbouwen, omdat je niet wilt toegeven dat je het niet weet. Wat is het meest waarschijnlijke gevolg?",
          "options": [
            "Het valt niet op, want de data is niet bij de hand",
            "De klant waardeert dat je zekerheid uitstraalt",
            "Het getal wordt pas bij de eindrapportage nagelopen",
            "Elk volgend getal dat je noemt wordt betwijfeld"
          ],
          "answer": "Elk volgend getal dat je noemt wordt betwijfeld",
          "why": "Controllers en engineers testen getallen. Eén verzonnen getal dat wordt ontdekt, laat ze al je andere getallen nalopen."
        }
      ],
      "practice": [
        {
          "q": "Een klant vraagt hoe het met een probleem staat. Je houdt uit elkaar wat je weet, wat je denkt en wat je nog niet weet. Koppel elke uitspraak aan de juiste soort.",
          "kind": "match",
          "pairs": [
            [
              "De meting van vorige week laat een daling zien",
              "Weten"
            ],
            [
              "Waarschijnlijk komt dat door de nieuwe werkwijze",
              "Denken"
            ],
            [
              "Of het blijft bij de nachtploeg is nog niet gemeten",
              "Weten we nog niet"
            ]
          ],
          "why": "Een gemeten feit weet je, een verklaring zonder bewijs is een gedachte, en wat je niet hebt gemeten weet je nog niet."
        },
        {
          "q": "Je kunt een vraag niet beantwoorden. Zet de stappen van een goede reactie in volgorde.",
          "kind": "order",
          "items": [
            "Zeggen dat je het nog niet weet",
            "Een concreet moment noemen waarop je terugkomt",
            "Het antwoord uitzoeken",
            "Terugkomen op het afgesproken moment"
          ],
          "why": "Eerst eerlijk zijn, dan een afspraak maken, dan het werk doen en tot slot de afspraak nakomen: dat laatste maakt de rest geloofwaardig."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder en presenteert pilotresultaten. Een senior assetmanager, die de netcomponenten over hun hele levensduur beheert, onderbreekt je: “Heb je gecorrigeerd voor de storm in week 4? Die week waren er drie keer zoveel storingen als normaal.” Storingen (faults) zijn uitvallen in het net. Je wist niks van de storm.",
        "ask": "Wat zeg je?",
        "model": "“Van die storm wist ik niet, dank je. Dat kan de cijfers van week 4 beïnvloeden. Ik zoek uit hoeveel afzeggingen die week met de storm te maken hadden en stuur je donderdag de gecorrigeerde cijfers.” Dan doorgaan met de rest, week 4 markeren als “wordt nagekeken”, en donderdag de correctie sturen.",
        "rubric": [
          "Geeft toe het niet te weten zonder zich te verdedigen",
          "Noemt een concrete actie en een moment om terug te komen",
          "Gaat door met de presentatie zonder te bluffen over de geraakte data"
        ],
        "pushback": {
          "lines": [
            "“Wist je niets van de storm? Hoe kunnen we dan al deze cijfers nog vertrouwen?”",
            "“Ik wil geen terugkoppeling achteraf. Of het resultaat klopt of niet. Wat is het?”"
          ],
          "model": "“Scherp, dat wist ik niet, dank je. De andere weken komen uit dezelfde bron en zijn niet door de storm geraakt, dus dat deel staat. Of het resultaat overeind blijft zonder week 4, kan ik nu niet zeggen, en ik ga niet gokken. Ik reken het opnieuw door zonder die week en stuur het je donderdag.”",
          "rubric": [
            "Erkent het punt zonder defensief te worden",
            "Blijft erbij niet te gokken en houdt vast wat wel klopt",
            "Stelt een concrete opvolging met tijdstip voor"
          ]
        }
      },
      "sayIt": "Leg een nieuwe consultant in 60 seconden uit hoe je omgaat met een vraag die je bij een klant niet kunt beantwoorden.",
      "terms": [
        {
          "term": "Tussenbericht",
          "def": "Wat we weten, wat we doen, wanneer je meer hoort, voor het hele beeld er is."
        },
        {
          "term": "Aanname",
          "def": "Iets wat je voorlopig als waar behandelt zonder bewijs; benoem het, zodat anderen het kunnen checken."
        },
        {
          "term": "Voorlopig beeld",
          "def": "Een eerste mening, duidelijk gemarkeerd als nog niet bevestigd."
        },
        {
          "term": "Bandbreedte",
          "def": "Een lage en een hoge waarde in plaats van één getal, met wat bepaalt waar het antwoord uitkomt."
        },
        {
          "term": "Bluffen",
          "def": "Een gok als feit brengen; dat sloopt vertrouwen zodra het uitkomt."
        }
      ]
    },
    {
      "id": "pm.stuck.askhelp",
      "gist": "Vraag om hulp na een dag of twee vastzitten: zeg wat je probeerde, wat je vraagt en wanneer je het nodig hebt.",
      "title": "Goed om hulp vragen",
      "pre": [
        {
          "q": "Een junior consultant zit vast op een analyse. Zijn senior is druk, en hij wil geen zwakke indruk maken. Wanneer heeft de senior het liefst dat hij om hulp vraagt?",
          "options": [
            "Zodra het project echt in de problemen komt",
            "Bij de maandelijkse review, met de feiten erbij",
            "Vroeg, na een of twee pogingen van hemzelf",
            "Als hij over een paar weken nog vastzit"
          ],
          "answer": "Vroeg, na een of twee pogingen van hemzelf",
          "why": "Vroeg in het project is een vraag vaak in tien minuten beantwoord. Wacht je tot het project in de problemen zit, dan kost het iedereen dagen. Probeer het wel eerst zelf, want dan weet je precies wat je moet vragen."
        }
      ],
      "parts": [
        {
          "id": "when",
          "title": "Vraag op tijd",
          "teach": [
            "Junioren wachten te lang, omdat vragen voelt als zwakte toegeven. Seniors zien het vaak andersom: een junior die goed en vroeg om hulp vraagt, durven ze juist bij klanten neer te zetten. Vuistregel: zit je langer dan een dag of twee op hetzelfde vast en heb je twee aanpakken geprobeerd, vraag dan.\n\nOm hulp vragen is geen escalatie. Escalatie is een probleem neerleggen bij iemand met meer zeggenschap, zodat die beslist; hulp vragen is advies halen en zelf beslissen."
          ],
          "why": [
            "Elke dag vastzitten kost projecttijd, terwijl een korte vraag iemand met overzicht snel op het spoor zet. Wie wacht tot het echt misgaat, krijgt een groter en duurder probleem."
          ],
          "simpler": [
            "Denk aan een wandelaar die bij het kruispunt twijfelt en een passant de kaart laat zien. Dat kost bijna niets. Wacht de wandelaar tot het donker wordt, dan is een zoekactie nodig."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "frame",
          "title": "Maak helpen makkelijk",
          "teach": [
            "Een hulpvraag formuleren is helpen makkelijk maken: context in twee zinnen, wat je geprobeerd hebt, je concrete vraag, wat je nodig hebt en wanneer.\n\n“Ik krijg de OEE-data bij de zuivelfabriek niet kloppend. Ik heb gematcht op ploeg en op ordernummer; geen van beide past. Weet jij hoe MES-systemen dit meestal berekenen? Een kwartier voor donderdag zou helpen.” Het MES is de software op de werkvloer die stops en output vastlegt."
          ],
          "why": [
            "Een drukke senior beslist snel of er tijd is om te helpen. Een vraag met context, poging, vraag en deadline kost geen uitzoekwerk, dus past die in een gaatje in de agenda."
          ],
          "simpler": [
            "Denk aan iemand die een oom met een bus vraagt te helpen een kast te verhuizen: “De kast is opgemeten en past in je bus, kun je zaterdagochtend?” De oom weet meteen wat er gevraagd wordt en wat het kost."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 4 bij een levensmiddelenfabriek. Je analyse laat zien dat de OEE, het deel van de geplande tijd waarin de lijnen goed product maken op volle snelheid, in het systeem 71% is, maar de stoplogs van de operators wijzen op ongeveer 60%. Je bent al drie dagen bezig die twee kloppend te krijgen.\n\nJe manager heeft het erg druk. Over acht dagen is de stuurgroep, die de nulmeting (baseline), de meting van het startpunt, verwacht.\n\nStop met in je eentje puzzelen aan die twee OEE-cijfers. Stuur je manager vier regels: context, wat je geprobeerd hebt, de vraag, en een verzoek om een kwartier deze week.\n\nVraag tegelijk de procesengineer van de klant: “Wie weet precies hoe de OEE in het systeem berekend wordt?” Waarschijnlijk iemand bij IT of het MES-team, en het antwoord is misschien één instelling, zoals korte stops die niet meetellen.\n\nIn de stuurgroep breng je het eerlijk als bevinding: “Het systeem zegt 71%, de vloer registreert ongeveer 60%. We zoeken uit welke definitie klopt, en dat verschil is op zich al belangrijk.”",
            "split": "Stop met"
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "person",
          "title": "De juiste persoon kiezen",
          "teach": [
            "Kies de juiste persoon.\n\nEen senior collega: methode, ervaring en politiek advies (“hoe pak ik deze directeur aan?”). Een specialist of engineer: technische feiten. De klant: hoe hun organisatie werkt. Collega’s op jouw niveau (peers): “heeft iemand dit eerder gezien?”\n\nAndere vragen, andere mensen. Kan de eerste persoon niet helpen, vraag dan iemand anders; stop niet bij één."
          ],
          "why": [
            "Elk soort kennis zit bij iemand anders: methode bij ervaring, feiten bij specialisten, de organisatie bij de klant. Stel je de vraag aan de verkeerde, dan krijg je een goed antwoord op iets anders."
          ],
          "simpler": [
            "Denk aan een tuin waar de planten kwijnen. Het tuincentrum weet wat de plant nodig heeft, de buurman weet hoe de grond hier is en de eigenaar weet waar de zon staat. Elk antwoord komt van iemand anders."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "client",
          "title": "De klant als bron",
          "teach": [
            "De klant als bron: “Jij kent deze organisatie veel beter dan ik. Met wie zou jij hierover praten?”\n\nKlanten vinden het prettig om om advies gevraagd te worden, en het bouwt hun eigenaarschap (ownership). Dat is geen zwakte; zo vinden goede consultants de kortste weg. Eén grens: geef ze niet je huiswerk. Vraag de weg, niet de analyse."
          ],
          "why": [
            "De klant kent de organisatie van binnenuit en moet zelf veranderen. Wie om de weg vraagt, haalt kennis binnen en laat de klant meedenken, waardoor het resultaat ook van de klant wordt."
          ],
          "simpler": [
            "Denk aan een toerist die de weg vraagt aan een bewoner van de wijk. De bewoner kent de drukke straten en het café dat open is, en dat levert meer op dan lang kaart lezen. De toerist vraagt de weg, niet een hele reisplanning."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "loop",
          "title": "De lus sluiten",
          "teach": [
            "De lus sluiten: vertel wat je met het advies gedaan hebt en hoe het ging. Het kost één bericht en zorgt dat ze je de volgende keer graag weer helpen.\n\nWaar experts over twisten: zelf worstelen bouwt vaardigheid, maar wachten kost de klant geld. Een gangbaar midden is een timebox: probeer het een vaste tijd alleen, zeg een halve dag, en vraag dan. Een scherpe vraag aan jezelf: “Wat zou ik vragen als ik niet bang was junior over te komen?”"
          ],
          "why": [
            "Wie hoort wat er met een advies gebeurde, merkt dat helpen zin had. Dat maakt een volgende vraag welkom, terwijl stilte het gevoel geeft dat de tijd verloren ging."
          ],
          "simpler": [
            "Denk aan een leerling die een tip van de leraar gebruikt en laat weten: “Het werkte, mijn cijfer ging omhoog.” De leraar geeft de volgende keer graag weer een tip. Hoort de leraar niets, dan lijkt de tip nergens toe te leiden."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Waarom kwam je niet twee weken geleden bij me? Dit was een vraag van tien minuten.”",
      "recall": [
        {
          "q": "Je zit al drie dagen vast op twee cijfers die niet kloppen. Je manager heeft het erg druk. Wat stuur je hem, zodat hij snel kan helpen?",
          "options": [
            "De vraag of hij deze week een half uur met je kan meekijken",
            "Vier regels: context, wat je probeerde, je vraag, je deadline",
            "De twee bestanden, met de vraag of hij ziet waar het misgaat",
            "Het verzoek om het probleem een tijdje over te nemen"
          ],
          "answer": "Vier regels: context, wat je probeerde, je vraag, je deadline",
          "why": "Dan hoeft je manager niets uit te zoeken en kan hij direct zien of een korte reactie genoeg is. Stuur je alleen de bestanden, dan moet hij jouw drie dagen overdoen. En vraag je alleen om een half uur, dan weet hij niet waar het over gaat en hoeveel haast het heeft."
        },
        {
          "q": "Je wilt weten hoe de organisatie van de klant echt over budgetten beslist. Wie vraag je eerst?",
          "options": [
            "Een technisch specialist op het onderwerp",
            "Iemand bij de klant die de organisatie kent",
            "Een collega die bij een andere klant werkt",
            "De website van de klant, voor je eigen beste gok"
          ],
          "answer": "Iemand bij de klant die de organisatie kent",
          "why": "Op papier beslist misschien de directeur, maar in het echt vraagt die altijd eerst de fabrieksleider. Dat weet alleen iemand die er werkt. De website en een collega bij een andere klant kunnen je dat niet vertellen."
        },
        {
          "q": "Je project zit vast op iets waar jij weinig van weet. Je vraagt de klant: “Met wie zou jij hierover praten?” Waarom is dat een goede vraag?",
          "options": [
            "Zo weet je bij wie je straks kunt escaleren",
            "Zo hoor je of de klant het plan nog wel een goed idee vindt",
            "Het geeft je tijd om zelf verder na te denken",
            "De klant weet wie er verstand van heeft, en denkt zo zelf mee"
          ],
          "answer": "De klant weet wie er verstand van heeft, en denkt zo zelf mee",
          "why": "In een organisatie die je niet kent, zoek je lang naar de juiste persoon. De klant noemt zo een naam. En wie zelf iemand heeft aangeraden, wil ook dat het lukt. Zo wordt het een beetje zijn oplossing."
        },
        {
          "q": "Een senior collega gaf je advies en dat heeft geholpen. Je wilt dat hij je de volgende keer graag weer helpt. Wat doe je?",
          "options": [
            "Vertellen wat je deed en hoe het ging",
            "Hem meteen bedanken voor zijn tijd",
            "Hem de volgende keer ook ergens mee helpen",
            "Het noemen in je volgende jaargesprek"
          ],
          "answer": "Vertellen wat je deed en hoe het ging",
          "why": "Hij hoort dan dat zijn tijd iets heeft opgeleverd. Bedanken is beleefd, maar daarna weet hij nog niet of het werkte. Veel mensen vragen om advies en laten daarna niets meer weten. Een berichtje van twee zinnen is genoeg."
        },
        {
          "q": "Je zit al twee dagen vast bij het koppelen van twee gegevensbestanden en hebt twee aanpakken geprobeerd. Wat doe je?",
          "options": [
            "Een korte hulpvraag sturen met wat je probeerde",
            "Nog een derde aanpak proberen voordat je iemand stoort",
            "Het volgende week in het teamoverleg noemen",
            "Eerst ander werk doen, en er later fris naar kijken"
          ],
          "answer": "Een korte hulpvraag sturen met wat je probeerde",
          "why": "Na twee dagen en twee aanpakken weet je genoeg voor een goede vraag, en iemand anders ziet het misschien in tien minuten. Een derde aanpak voelt ijverig, maar kost weer een dag. Laat je het liggen of wacht je op het overleg, dan staat het project zolang stil."
        }
      ],
      "practice": [
        {
          "q": "Je bent consultant bij een klant en komt er op vier punten niet uit. Koppel elke vraag aan de persoon die hem het best kan beantwoorden.",
          "kind": "match",
          "pairs": [
            [
              "Hoe hard kan ik nee zeggen tegen een klant die steeds meer wil?",
              "Een senior collega van je eigen bureau"
            ],
            [
              "Is dit geluid van de pomp normaal of een waarschuwing?",
              "Een technisch specialist"
            ],
            [
              "Welke afdeling beheert het budget voor de extra training?",
              "Iemand bij de klant"
            ],
            [
              "Loopt jouw project ook vertraging op door deze leverancier?",
              "Een collega met net zo’n project"
            ]
          ],
          "why": "Een senior heeft vaker nee tegen een klant gezegd. Een specialist hoort of de pomp stukgaat. Wie het budget beheert, weet de klant zelf het best. En een collega met net zo’n project loopt nu tegen dezelfde dingen aan als jij."
        },
        {
          "q": "Je zit vast en wilt straks goed om hulp vragen, zonder iemand te vroeg te storen. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Twee aanpakken zelf proberen",
            "De juiste persoon kiezen",
            "Een korte hulpvraag sturen",
            "Terugkoppelen hoe het ging"
          ],
          "why": "Eerst je eigen poging, zodat de vraag scherp is; dan de goede persoon, dan de vraag en tot slot de terugkoppeling die de relatie warm houdt."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder, twee weken in je eerste project dat je alleen leidt. Het hoofd uitvoering negeert je uitnodigingen. Je weet niet of je moet escaleren, het blijven proberen of om hem heen moet gaan. De partner bij je bureau, een senior mede-eigenaar die verantwoordelijk is voor deze klant, kent de klant goed.",
        "ask": "Wat doe je?",
        "model": "De partner vragen, zo dat helpen makkelijk is: “Het hoofd uitvoering heeft op drie uitnodigingen niet gereageerd. Ik heb het via mail, via zijn secretaresse en met een kort woordje op de gang geprobeerd. Zou jij het anders aanpakken, of is er geschiedenis die ik moet kennen? Een kwartier deze week zou helpen.” Ook zou ik mijn sponsor bij de klant vragen: “Met wie zou jij praten om zijn tijd te krijgen?” Dan handelen, en beiden vertellen wat ik gedaan heb.",
        "rubric": [
          "Vraagt vroeg om hulp in plaats van alleen te worstelen",
          "Formuleert de vraag met context, wat geprobeerd is en een duidelijk verzoek",
          "Gebruikt ook de klant als bron, en sluit de lus"
        ],
        "pushback": {
          "lines": [
            "“Jij bent nu de lead. Als je na twee weken al naar mij komt, vraagt de klant zich af waarom we jou gestuurd hebben.”",
            "“Ben je al eens gewoon bij hem binnengelopen? Uitnodigingen negeren is makkelijk.”"
          ],
          "model": "“Terecht, ik wil ook niet dat jij het overneemt. Ik heb drie uitnodigingen, zijn secretaresse en één gesprekje op de gang geprobeerd; morgen loop ik bij hem binnen. Wat ik vraag is een kwartier van jouw kijk: waar ligt hij wakker van, en naar wie luistert hij? Dan pak ik het zelf op.”",
          "rubric": [
            "Erkent de zorg over zijn rol als lead",
            "Benoemt wat hij al probeerde en wat hij nodig heeft",
            "Stelt een concrete, beperkte hulpvraag voor"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit wanneer en hoe je een senior om hulp vraagt.",
      "terms": [
        {
          "term": "Hulpvraag formuleren",
          "def": "Context, wat je geprobeerd hebt, de concrete vraag, wat je nodig hebt en voor wanneer."
        },
        {
          "term": "De lus sluiten",
          "def": "Iemand vertellen wat je met zijn hulp gedaan hebt."
        },
        {
          "term": "Klant als bron",
          "def": "De kennis van de klant over zijn eigen organisatie gebruiken om de weg te vinden."
        },
        {
          "term": "Escalatie",
          "def": "Een probleem neerleggen bij iemand met meer zeggenschap zodat die beslist, anders dan om advies vragen."
        },
        {
          "term": "MES",
          "def": "Manufacturing execution system: de software op de werkvloer die orders, stops en output per machine vastlegt."
        },
        {
          "term": "OEE",
          "def": "Overall equipment effectiveness: het deel van de geplande tijd dat een lijn goed product maakt op volle snelheid."
        }
      ]
    },
    {
      "id": "pm.stuck.experiment",
      "gist": "Neem een omkeerbaar besluit snel en test het met een klein experiment, met een hypothese en een vooraf afgesproken stopcriterium; onomkeerbare besluiten analyseer je zorgvuldig.",
      "title": "Handelen onder onzekerheid",
      "pre": [
        {
          "q": "Twaalf planners werken met dezelfde planning. Je hebt een nieuwe regel bedacht, maar weet niet zeker of die helpt. Wat is de beste aanpak?",
          "options": [
            "Nog een maand cijfers verzamelen, tot je het zeker weet",
            "De regel bij de hele groep invoeren en na een maand de cijfers bekijken",
            "De planner met de meeste ervaring laten beslissen of het een goede regel is",
            "Twee planners de regel twee weken laten proberen en tellen wat er verandert"
          ],
          "answer": "Twee planners de regel twee weken laten proberen en tellen wat er verandert",
          "why": "Een kleine proef zegt meer dan nog een maand cijfers over de oude manier. Voer je hem bij de hele groep in en werkt hij niet, dan moet je bij twaalf mensen iets terugdraaien. Ook iemand met veel ervaring heeft deze regel nog nooit zien werken."
        }
      ],
      "parts": [
        {
          "id": "doors",
          "title": "Omkeerbaar of niet",
          "teach": [
            "Zekerheid krijg je zelden. De vraag is niet “weten we het zeker?” maar “wat kost het als we het mis hebben, en kunnen we het terugdraaien?”\n\nEen omkeerbaar besluit, zoals een nieuw overlegformat, een planningsregel of een bord aan de muur, kun je snel nemen en testen. Een onomkeerbaar besluit, zoals een machine kopen, een ploegencontract wijzigen of een reorganisatie aankondigen, verdient trage, zorgvuldige analyse. Dat heten two-way doors (je kunt terug) en one-way doors (je kunt niet terug)."
          ],
          "why": [
            "Wat je kunt terugdraaien, kost bij een fout weinig, dus leren door doen is goedkoop. Bij iets onomkeerbaars blijft de fout bestaan, daarom loont vooraf nadenken daar."
          ],
          "simpler": [
            "Denk aan een bank die je thuis mag proberen en kunt terugsturen, naast een keuken die op maat is gezaagd. Bij de bank hoef je niet lang na te denken, bij de keuken wel."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "design",
          "title": "Een klein experiment ontwerpen",
          "teach": [
            "Ontwerp een klein experiment: een test met een vaste duur en een meting. Begin bij een hypothese, een vermoeden dat een test kan weerleggen: “Als planners ploeg en materiaal twee dagen vooraf bevestigen, dalen de afzeggingen.”\n\nDe kleinste test: twee planners, twee weken, ongeveer 40 klussen. Wat je meet, en waartegen. En, afgesproken voor je begint, het stopcriterium: welke uitkomst doorgaan betekent en welke stoppen."
          ],
          "why": [
            "Een hypothese en een meting laten de uitkomst beslissen of het idee werkt. Spreek je het stopcriterium vooraf af, dan kan niemand achteraf de cijfers zo lezen dat ze de eigen voorkeur bevestigen."
          ],
          "simpler": [
            "Denk aan een bakker die een nieuw recept eerst in een klein deeg probeert, met van tevoren bepaald wat een geslaagd brood is. Pas als het brood aan die eis voldoet, gaat het recept de winkel in."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een netbeheerder discussieert het team al drie weken over de vraag of planners de aannemer (contractor), het externe bedrijf waarvan de ploegen het werk doen, twee dagen voor elke klus moeten bellen om ploeg en materiaal te bevestigen. Sommigen zeggen dat het plannerstijd opvreet; anderen dat het de afzeggingen verlaagt.\n\nEr is geen data. De afzeggingen in de regio zijn 16% van de geplande klussen.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Dit is omkeerbaar en goedkoop, dus test het in plaats van erover te discussiëren. Twee planners bellen twee weken lang vooraf bij ongeveer 40 klussen; de andere planners werken zoals altijd. Meet de afzeggingen in beide groepen en de minuten per belletje.\n\nSpreek vooraf af: dalen de afzeggingen in de testgroep met minstens een derde, naar ongeveer 11% of lager, en duurt een belletje gemiddeld minder dan 10 minuten, dan rollen we het uit; anders stoppen we. Bij 6 minuten per belletje kosten 40 klussen 4 uur, weinig naast één afgezegde ploegdag. Zeg het team duidelijk dat het een test is, en presenteer de uitkomst samen."
          },
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "resist",
          "title": "Experimenten verlagen weerstand",
          "teach": [
            "Experimenten verlagen weerstand. “We proberen het twee weken, dan beslissen we samen” is veel makkelijker om ja tegen te zeggen dan “vanaf maandag is dit de nieuwe manier”. Maar houd je aan de belofte: evalueer open, en stop ook echt als het niet werkt.\n\nTypische fouten: geen vergelijkingsgroep (control group), twee veranderingen tegelijk, of een testteam dat zoveel aandacht krijgt dat het daar werkt en nergens anders."
          ],
          "why": [
            "Een proef met einddatum voelt als een lening in plaats van een besluit, dus er is minder om tegen te zijn. Houd je je belofte om te stoppen, dan geloven mensen de volgende proef ook."
          ],
          "simpler": [
            "Denk aan een sportschool die een nieuw rooster als proefperiode aankondigt. Leden zeggen makkelijker ja tegen een proef dan tegen een nieuw vast rooster. Stopt de sportschool echt als het niet werkt, dan geloven de leden de volgende proef weer."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "speed",
          "title": "Hoe snel is snel genoeg",
          "teach": [
            "Waar experts over twisten: snelheid. Jeff Bezos noemde omkeerbare besluiten in zijn aandeelhoudersbrief over 2015, verschenen in april 2016, “two-way doors”, deuren waar je weer door terug kunt, die kleine groepen snel mogen nemen. Critici merken op dat “kleine” veranderingen sociaal moeilijk terug te draaien zijn als mensen eraan gewend zijn.\n\nVraag dus: “Wat kost teruggaan, in geld en in vertrouwen?” En weet je het niet: “We weten het nog niet. Dit is het kleinste wat het ons kan vertellen.”"
          ],
          "why": [
            "Snel besluiten werkt bij wat echt terug kan. Omdat gewoontes en verwachtingen het terugdraaien lastiger maken dan het lijkt, vraag je wat teruggaan kost in geld én vertrouwen."
          ],
          "simpler": [
            "Denk aan een kapper die snel een nieuwe prijs voor knippen probeert. Terugdraaien lijkt makkelijk, maar klanten zijn aan de nieuwe prijs gewend en zien de oude als een verhoging."
          ],
          "ask": [
            "r5",
            "c1"
          ]
        },
        {
          "id": "safety",
          "title": "Nooit met veiligheid experimenteren",
          "teach": [
            "De grens: experimenteer nooit met veiligheid. Schakelprocedures, vergrendeling (lockout: de energie van een machine afsluiten met een persoonlijk hangslot) en de vijf veiligheidsregels voor elektrisch werk (uit de NEN 3140 en de Europese norm EN 50110) gaan niet even op de proef, hoe groot de druk ook is.\n\nDie regels: vrijschakelen; beveiligen tegen herinschakelen; spanningsloosheid vaststellen; aarden en kortsluiten; naastgelegen delen onder spanning afschermen."
          ],
          "why": [
            "Een veiligheidsregel bestaat omdat een fout hier een ongeval met een persoon kan zijn. Een proef die mislukt mag niemand pijn doen, dus is er geen veilige manier om hier te experimenteren."
          ],
          "simpler": [
            "Denk aan een schilder op een ladder. Hoe de verf wordt aangebracht mag de schilder proberen en aanpassen. Maar de ladder stevig neerzetten test de schilder niet door te kijken of die omvalt."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We kunnen niks veranderen voordat we zeker weten dat het werkt.”",
      "recall": [
        {
          "q": "Een planner pleegt 45 bevestigingsbelletjes van elk 8 minuten. Hoeveel uur is dat?",
          "options": [
            "0,13 uur",
            "3,6 uur",
            "0,75 uur",
            "6 uur"
          ],
          "answer": "6 uur",
          "hint": "Houd na elke stap van je som de eenheid in de gaten.",
          "why": "45 belletjes van 8 minuten is 360 minuten, en dat is 6 uur. Zo’n sommetje laat zien of het de moeite waard is om er iets aan te doen."
        },
        {
          "q": "Je krijgt vier voorstellen voor verandering. Welk besluit verdient de traagste, meest zorgvuldige analyse?",
          "options": [
            "Een nieuwe agenda voor het weekoverleg",
            "Een proef met een planningsregel bij twee planners",
            "Het ploegencontract van 200 operators wijzigen",
            "Een bord naar een andere muur verhangen"
          ],
          "answer": "Het ploegencontract van 200 operators wijzigen",
          "why": "Het is moeilijk terug te draaien en raakt veel mensen; omkeerbare veranderingen kun je testen."
        },
        {
          "lintOk": "Pas bij een tegenvaller over stoppen praten is wat in de praktijk gebeurt; de les vraagt het criterium vooraf.",
          "q": "Je start een experiment met een nieuwe planningsregel. Wanneer spreek je af welke uitkomst doorgaan of stoppen betekent?",
          "options": [
            "Voordat het experiment begint",
            "Zodra het experiment de eerste resultaten geeft",
            "Pas als het resultaat tegenvalt",
            "Aan het eind, samen met het team"
          ],
          "answer": "Voordat het experiment begint",
          "why": "Weet je de uitslag al, dan vind je altijd wel een reden om hem goed te noemen. Spreek je vooraf af wat genoeg is, dan hoeft niemand er later over te discussiëren."
        },
        {
          "q": "Je team bij een netbeheerder probeert elke week een kleine verandering uit. Werkt het niet, dan draai je het terug. Waarmee doe je dat nooit?",
          "options": [
            "Hoe planners doorgeven dat er materiaal is",
            "De volgorde waarin ploegen hun klussen krijgen",
            "Wie de klant belt als een klus uitloopt",
            "Hoe monteurs de spanning van een kabel halen"
          ],
          "answer": "Hoe monteurs de spanning van een kabel halen",
          "why": "Gaat dat één keer mis, dan kan iemand een schok krijgen, en dat draai je niet terug. Zulke vaste veiligheidsstappen heten een schakelprocedure. De andere drie kun je na een slechte week gewoon weer veranderen."
        },
        {
          "q": "Een team test een nieuwe werkwijze en voert tegelijk een tweede wijziging in. Wat gaat er mis?",
          "options": [
            "Je weet niet welke van de twee de uitkomst veroorzaakt",
            "De test duurt langer dan de afgesproken periode",
            "De betrokkenen krijgen minder aandacht dan normaal",
            "De uitkomst zegt niets over de rest van de organisatie"
          ],
          "answer": "Je weet niet welke van de twee de uitkomst veroorzaakt",
          "why": "Als twee dingen tegelijk veranderen, kun je het effect niet meer aan één oorzaak toeschrijven, en dus ook niet beslissen welke je houdt."
        },
        {
          "q": "Een kleine wijziging deed in de proef niet wat jullie hoopten. Terugdraaien kost een uurtje, maar het team stelt het al drie weken uit. Wat is de meest waarschijnlijke reden?",
          "options": [
            "Het team heeft het te druk met het gewone werk",
            "Mensen zijn eraan gewend, en teruggaan voelt als verlies",
            "Het team wacht tot de sponsor het terugdraaien goedkeurt",
            "Het team weet niet goed meer hoe het eerst ging"
          ],
          "answer": "Mensen zijn eraan gewend, en teruggaan voelt als verlies",
          "why": "Een nieuwe gewoonte wordt snel de norm. Wie die moet opgeven, heeft het gevoel iets kwijt te raken, ook al was het een proef. Drukte klinkt logisch, maar in drie weken is er wel een uur te vinden. En wie de oude manier vergat of toestemming nodig had, had dat gevraagd. Zeg daarom vooraf wanneer een proef stopt."
        }
      ],
      "practice": [
        {
          "q": "Je denkt dat een kortere checklist fouten voorkomt en wilt dat in het klein uitproberen. Achteraf mag niemand kunnen zeggen dat je de uitslag naar je toe hebt gepraat. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Opschrijven wat je verwacht dat er gebeurt",
            "Afspreken waaraan je die verwachting meet en wanneer je stopt",
            "De proef uitvoeren",
            "De uitslag met het team bespreken"
          ],
          "why": "Uit je verwachting volgt wat je moet meten. Spreek je dat af voordat je begint, dan kun je achteraf niet het cijfer uitkiezen dat je goed uitkomt. Daarna pas doe je de proef, en dan heb je iets eerlijks om te bespreken."
        },
        {
          "q": "Een team test een nieuwe planningsregel. Welke fouten in de opzet maken de uitkomst onbetrouwbaar? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het testteam krijgt veel extra aandacht",
            "Het stopcriterium wordt vooraf afgesproken",
            "Er is geen vergelijkingsgroep",
            "De uitkomst wordt met het hele team eerlijk besproken"
          ],
          "answers": [
            "Het testteam krijgt veel extra aandacht",
            "Er is geen vergelijkingsgroep"
          ],
          "why": "Extra aandacht kan het effect verklaren, en zonder vergelijkingsgroep weet je niet wat er zonder de verandering was gebeurd."
        }
      ],
      "situation": {
        "scene": "Je zit bij een kunststoffabriek. De productiemanager wil alle omstellingen (changeovers), een machine van het ene product op het volgende omzetten, naar het begin van elke ploeg verplaatsen, maar de ploegleiders zeggen dat dat chaos geeft. Beide kanten zijn er zeker van. De discussie heeft al vier overleggen gekost.",
        "ask": "Wat stel je voor?",
        "model": "“We kunnen blijven discussiëren, of we zoeken het uit. Ik stel voor dat we het twee weken op één lijn proberen. We meten omsteltijd en output op die lijn tegen de andere. Daalt de output niet en worden omstellingen korter, dan breiden we het uit; zo niet, dan stoppen we. Zullen we die criteria nu afspreken?”",
        "rubric": [
          "Maakt van de discussie een kleine, omkeerbare test",
          "Bepaalt wat er gemeten wordt en een vergelijking",
          "Spreekt vooraf criteria af voor doorgaan en stoppen"
        ],
        "pushback": {
          "lines": [
            "“Een experiment? Ik heb vier overleggen lang beide kanten gehoord. Ik weet dat het klopt; het moet gewoon gebeuren.”",
            "“En als je het op één lijn test, zorgen de ploegleiders er wel voor dat het mislukt.”"
          ],
          "model": "“Ik snap dat je het afgerond wilt hebben. Een proef van twee weken op één lijn rondt het af met feiten in plaats van een vijfde overleg. Om het eerlijk te houden spreken we vooraf met jou en de ploegleiders af wat telt als succes. Werkt het, dan gaat het fabrieksbreed.”",
          "rubric": [
            "Erkent zijn ongeduld en zijn zorg",
            "Houdt vast aan testen voor een fabrieksbreed besluit",
            "Stelt een concrete proef voor met vooraf afgesproken criteria"
          ]
        }
      },
      "sayIt": "Leg een manager bij de klant in 60 seconden uit waarom een klein experiment vaak beter is dan meer analyse.",
      "terms": [
        {
          "term": "Omkeerbaar besluit",
          "def": "Een besluit dat je goedkoop kunt terugdraaien, dus je kunt snel beslissen en testen."
        },
        {
          "term": "Onomkeerbaar besluit",
          "def": "Een besluit dat moeilijk of duur terug te draaien is, en zorgvuldige analyse verdient."
        },
        {
          "term": "Experiment",
          "def": "Een kleine test met een vaste duur, een meting en vooraf afgesproken stopcriteria."
        },
        {
          "term": "Hypothese",
          "def": "Een concreet vermoeden over oorzaak en gevolg dat een test kan weerleggen."
        },
        {
          "term": "Stopcriterium",
          "def": "De uitkomst, afgesproken voor de test, die betekent dat je stopt in plaats van uitrolt."
        },
        {
          "term": "Vijf veiligheidsregels",
          "def": "De vaste stappen voor elektrisch werk: vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen, aarden en kortsluiten, naastgelegen delen onder spanning afschermen."
        }
      ]
    },
    {
      "id": "pm.stuck.cynefin",
      "gist": "Kies je aanpak naar het soort probleem: bij gecompliceerd zoek je een expert, bij complex tast je af met kleine proeven.",
      "title": "Welk soort probleem is dit? Cynefin",
      "pre": [
        {
          "q": "Klanten zeggen vaak een klus af. Een team zoekt al twee maanden uit waarom, en vindt telkens nieuwe oorzaken die op elkaar inwerken. Wat past nu het best?",
          "options": [
            "In één wijk twee weken proberen of vooraf bellen helpt",
            "Nog een maand cijfers verzamelen, nu per wijk en per monteur",
            "Een statisticus vragen de oorzaken uit elkaar te halen",
            "De werkwijze overnemen van een regio met weinig afzeggingen"
          ],
          "answer": "In één wijk twee weken proberen of vooraf bellen helpt",
          "why": "Werken oorzaken op elkaar in, dan leer je meer van een kleine proef dan van nog meer rekenen. Mislukt die, dan is de schade klein. Een statisticus is een goede keus als er één antwoord te vinden is. Wat in een andere regio werkt, kan hier anders uitpakken."
        }
      ],
      "parts": [
        {
          "id": "intro",
          "title": "Aanpak past bij probleem",
          "teach": [
            "Projecten lopen vaak vast omdat de aanpak niet past bij het soort probleem. Het Cynefin-raamwerk (spreek uit: kuh-NEV-in, Welsh voor “leefgebied”) van Dave Snowden helpt dat te zien. Het werd bekend door een artikel van Snowden en Mary Boone in Harvard Business Review (2007).\n\nHet onderscheidt vier soorten situaties, plus een vijfde: wanorde (disorder, nu ook “confused” genoemd), als je niet weet in welke je zit."
          ],
          "why": [
            "Een aanpak werkt alleen als die past bij hoe oorzaak en gevolg zich verhouden. Kies je de verkeerde, dan werk je hard op een manier die het probleem niet raakt."
          ],
          "simpler": [
            "Denk aan een timmerman met een gereedschapskist: een hamer past bij een spijker, maar niet bij een schroef. Wie het gereedschap kiest zonder naar het werk te kijken, beschadigt het hout."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "known",
          "title": "Eenvoudig en gecompliceerd",
          "teach": [
            "Eenvoudig (simple, later “obvious” en daarna “clear” genoemd): oorzaak en gevolg zijn voor iedereen duidelijk. Je herkent de situatie, ordent haar en past de bekende werkwijze toe (waarnemen, ordenen, reageren).\n\nGecompliceerd (complicated): er is een antwoord, maar je hebt een expert of een analyse nodig. Je onderzoekt en analyseert, en handelt dan (waarnemen, analyseren, reageren). Een trillende pomp of een OEE-berekening die niet klopt, is meestal gecompliceerd: zoek de specialist."
          ],
          "why": [
            "Als de relatie tussen oorzaak en gevolg vaststaat, is het antwoord al ergens aanwezig: in een procedure of bij een expert. Zoeken bij die bron bespaart veel experimenteren."
          ],
          "simpler": [
            "Denk aan een horloge dat niet meer loopt. Je hoeft niet te experimenteren: een horlogemaker kijkt, vindt de oorzaak en repareert het. Het antwoord bestaat al; je moet er alleen een expert voor halen."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "complex",
          "title": "Complex: kleine proeven",
          "teach": [
            "Complex: oorzaak en gevolg zie je pas achteraf, omdat mensen en factoren op elkaar reageren. Analyse helpt weinig. Je doet kleine proeven: een safe-to-fail-proef is veilig en mag mislukken. Je kijkt wat ze opleveren en versterkt wat werkt. Snowden en Boone noemen dat aftasten, waarnemen, reageren (probe, sense, respond).\n\nHoe een nieuwe werkwijze in een organisatie landt, is bijna altijd complex. Daar past een klein experiment met een vooraf afgesproken stopcriterium."
          ],
          "why": [
            "Bij complexe problemen reageren factoren op elkaar, dus verandert elke ingreep het beeld. Alleen kleine, veilige proeven laten zien wat er echt gebeurt, zonder dat een mislukking veel kost."
          ],
          "simpler": [
            "Denk aan het plannen van een straatfeest. Je weet niet hoe de buren reageren, dus zet je een klein tafeltje neer en kijkt wat er gebeurt. Wat aanslaat maak je groter; wat niet werkt haal je weg."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "chaos",
          "title": "Chaos en de typische fout",
          "teach": [
            "Chaotisch (chaotic): geen tijd om te begrijpen. Eerst handelen om te stabiliseren, zoals bij een grote storing of een veiligheidsincident; daarna pas analyseren (handelen, waarnemen, reageren).\n\nDe typische fout in een vastgelopen project: een complex probleem behandelen als gecompliceerd. Het team blijft analyseren en wacht op het ene juiste antwoord, terwijl dat er vooraf niet is. Het omgekeerde gebeurt ook: experimenteren waar een expert het antwoord gewoon weet."
          ],
          "why": [
            "Als er geen tijd is om te begrijpen, groeit de schade terwijl je analyseert; eerst stabiliseren geeft ruimte om daarna na te denken. Analyseren bij een complex probleem houdt je team juist in cirkels."
          ],
          "simpler": [
            "Denk aan een pan die vlam vat. Je zoekt niet eerst uit waarom: je dekt de pan af en zet het gas uit. Pas daarna is er tijd om te kijken hoe het gebeurde."
          ],
          "model": {"id": "pm.stuck.cynefin.chaos", "after": 0},
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cutup",
          "title": "Het probleem opknippen",
          "teach": [
            "Waar experts over twisten: critici vinden Cynefin te vaag om mee te sorteren, en mensen plaatsen hetzelfde probleem in verschillende domeinen. Gebruik het dus als gesprek, niet als stempel: “Weten we het antwoord, kan een expert het vinden, of moeten we het uitproberen?”\n\nVaak zit een project in meer domeinen tegelijk: de techniek is gecompliceerd, de adoptie complex. Knip het probleem dan op, zoals Snowden en Boone aanraden bij wanorde."
          ],
          "why": [
            "Een project bestaat uit delen met een verschillende relatie tussen oorzaak en gevolg. Eén aanpak voor alles past maar bij één deel, dus splits je het en kies je per deel."
          ],
          "simpler": [
            "Denk aan een verhuizing. Meubels inladen volgt een vast stappenplan, maar hoe de nieuwe buren je ontvangen weet je pas als je er woont. Voor elk deel past een eigen aanpak."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 9 bij een levensmiddelenfabriek. Je project moet de verspilling (waste) van folie op de inpaklijnen halveren. Het team heeft twee maanden data geanalyseerd: de verspilling hangt samen met de ploeg, het product, de folieleverancier, de temperatuur in de hal en de ervaring van de operator. Elke analyse vindt een nieuwe samenhang. De sponsor vraagt om “eindelijk de echte oorzaak”.\n\nEén ding is wel duidelijk: lijn 3 verspilt veel folie bij het inleggen van een nieuwe rol, en de leverancier van de inpakmachine heeft daar een instelprocedure voor.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Knip het probleem op. Het inleggen van de rol op lijn 3 is gecompliceerd: er is een antwoord en de machineleverancier heeft het. Laat die procedure invoeren en meet het effect.\n\nDe rest is waarschijnlijk complex: veel factoren die op elkaar reageren, zonder één echte oorzaak. Stop daar met analyseren. Kies met het team drie kleine safe-to-fail-proeven van twee weken, zoals een vaste startcheck per ploeg, een andere productvolgorde en een ervaren operator naast een nieuwe. Meet de verspilling per proef en ga door met wat werkt.\n\nZeg de sponsor eerlijk: “Er is waarschijnlijk niet één oorzaak. Uitproberen brengt ons sneller verder dan nog meer analyse.”"
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We moeten eerst precies begrijpen hoe het zit, anders doen we iets verkeerds.”",
      "recall": [
        {
          "q": "Een pers maakt af en toe een te dunne plaat. De oorzaak is te berekenen, maar daar is technische kennis voor nodig. Het Cynefin-model kent vier soorten problemen. Welke soort is dit?",
          "options": [
            "Eenvoudig: iedereen ziet meteen wat je moet doen",
            "Gecompliceerd: een expert kan het antwoord vinden",
            "Complex: je ontdekt pas door proberen wat werkt",
            "Chaotisch: je moet ingrijpen voordat je iets begrijpt"
          ],
          "answer": "Gecompliceerd: een expert kan het antwoord vinden",
          "why": "Er is een goed antwoord, alleen ziet niet iedereen het. Dan loont het om een expert te laten rekenen. Bij een complex probleem kan ook een expert het niet voorspellen, bijvoorbeeld omdat het afhangt van hoe mensen reageren."
        },
        {
          "q": "Een fabriek wil dat ploegen elkaar beter helpen. Mensen reageren op maatregelen anders dan verwacht, en pas achteraf snapt men waarom. Een expert zegt: “Geef me drie weken, dan reken ik uit wat werkt.” Wat is het beste bezwaar?",
          "options": [
            "“Drie weken is te kort voor een fabriek van deze grootte.”",
            "“Iemand van buiten kent de ploegen daar te slecht voor.”",
            "“Zo lang kunnen we niet wachten, het moet nu beter.”",
            "“Hoe de ploegen reageren, blijkt pas als je iets probeert.”"
          ],
          "answer": "“Hoe de ploegen reageren, blijkt pas als je iets probeert.”",
          "why": "Zie je pas achteraf waarom iets werkte, dan valt er vooraf niets uit te rekenen. Doe een kleine proef met twee ploegen en bouw voort op wat aanslaat. Meer tijd of iemand van binnen verandert dat niet. Een expert past wel bij een vraag met één antwoord, zoals een trillende pomp."
        },
        {
          "q": "Een project zit al weken vast en het team schrijft elke week een nieuw rapport. Welke fout maakt het team waarschijnlijk?",
          "options": [
            "Te snel een expert inschakelen bij een storing",
            "Blijven analyseren waar je moet uitproberen",
            "Te weinig data verzamelen voor een besluit",
            "De bekende werkwijze te strak volgen"
          ],
          "answer": "Blijven analyseren waar je moet uitproberen",
          "why": "Een rapport helpt als het antwoord te berekenen is. Na weken zonder antwoord is dat hier waarschijnlijk niet zo. Probeer dan iets kleins: je ziet in een paar dagen wat er gebeurt, en dat zegt meer dan het volgende rapport. Rapport nummer zeven weet dan vaak niet meer dan nummer zes."
        },
        {
          "q": "Nieuwe planningssoftware loopt op twee punten vast. De koppeling met het magazijn geeft een foutcode die in de handleiding staat. En de planners gebruiken de software niet; ze reageren telkens anders dan je dacht. Hoe pak je het aan?",
          "options": [
            "De koppeling met kleine proeven, de planners met een expert",
            "De koppeling en de planners allebei met kleine proeven",
            "De koppeling met een expert, de planners met kleine proeven",
            "De koppeling en de planners allebei met een expert"
          ],
          "answer": "De koppeling met een expert, de planners met kleine proeven",
          "why": "Voor de koppeling bestaat er een goed antwoord, en een expert vindt dat snel. Hoe planners reageren, kan niemand vooraf uitrekenen; dat merk je in een kleine proef. Met één aanpak voor beide werk je bij de helft verkeerd. Dit opknippen raden Snowden en Boone aan, van het Cynefin-model."
        },
        {
          lintOk: 'De opties zijn vier verschillende problemen; de vraag gaat over de aanpak die erbij past',
          "q": "Een manager wil bij ieder probleem dezelfde aanpak: eerst een week onderzoek door een expert, en dan pas iets doen. Voor welk probleem is dat een goede aanpak?",
          "options": [
            "Een weegschaal meet al maanden te hoog, en niemand weet waardoor",
            "Ploegen gebruiken een nieuw bord niet, om wisselende redenen",
            "Een leiding is gesprongen, en de hal loopt onder water",
            "Een rapport is te laat, want iemand vergat een vaste stap"
          ],
          "answer": "Een weegschaal meet al maanden te hoog, en niemand weet waardoor",
          "why": "Bij de weegschaal is er één antwoord, en een expert kan het vinden. Bij de lekkage moet je meteen handelen: eerst afsluiten en de hal veilig maken. Het rapport vraagt om de bekende werkwijze. Hoe ploegen op een bord reageren, leer je met kleine proeven. Dit zijn vier soorten uit het Cynefin-model."
        }
      ],
      "practice": [
        {
          "q": "Het Cynefin-model deelt problemen in naar hoe je de oplossing vindt. Koppel elke situatie aan de soort.",
          "kind": "match",
          "pairs": [
            [
              "De printer geeft een melding, en op de sticker staat wat je dan doet",
              "Eenvoudig: je volgt wat al bekend is"
            ],
            [
              "Een motor trilt, en met metingen is te vinden waardoor dat komt",
              "Gecompliceerd: een expert kan het uitzoeken"
            ],
            [
              "Ploegen gaan zelf hun rooster maken, en niemand weet hoe dat uitpakt",
              "Complex: je ontdekt het door te proberen"
            ],
            [
              "Er spuit hete stoom uit een leiding waar mensen naast staan",
              "Chaotisch: je grijpt meteen in"
            ]
          ],
          "why": "Is de oplossing bekend, dan hoef je niets te onderzoeken. Kan een expert het uitrekenen, vraag hem dan. Is niet te voorspellen hoe mensen reageren, probeer dan klein. En bij direct gevaar maak je het eerst veilig en zoek je daarna de oorzaak."
        },
        {
          "q": "Sommige problemen kun je vooraf uitrekenen. Bij andere merk je pas wat werkt als je het probeert: die noemen we complex. Welke signalen wijzen op zo’n complex probleem? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een expert kan het antwoord vinden",
            "Analyses blijven nieuwe samenhang vinden",
            "Het antwoord staat in een handboek",
            "Mensen reageren onvoorspelbaar op de verandering",
            "Oorzaak en gevolg zie je pas achteraf"
          ],
          "answers": [
            "Analyses blijven nieuwe samenhang vinden",
            "Mensen reageren onvoorspelbaar op de verandering",
            "Oorzaak en gevolg zie je pas achteraf"
          ],
          "why": "Reageren mensen steeds anders, dan kun je vooraf niet uitrekenen wat er gebeurt. Meer analyse geeft dan vooral meer vragen. Kan een expert of een handboek het antwoord geven, dan is het probleem hooguit ingewikkeld."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder. Het team wil nog zes weken data analyseren om te begrijpen waarom monteursploegen in de ene regio de nieuwe werkorder-app wel gebruiken en in de andere niet. De sponsor twijfelt.",
        "ask": "Wat stel je voor?",
        "model": "“Ik denk dat analyse hier weinig oplevert. Of ploegen een app gebruiken, hangt af van veel dingen die op elkaar reageren: de ploegleider, de dekking, gewoontes. Dat is complex. Ik stel drie kleine proeven van twee weken voor in de achterblijvende regio: een ploegleider als app-coach, papieren werkorders weg op één locatie, en uitleg in de dagstart. We meten het gebruik per proef en breiden uit wat werkt.”",
        "rubric": [
          "Herkent het probleem als complex",
          "Stelt kleine, veilige proeven voor in plaats van meer analyse",
          "Zegt wat er gemeten wordt en wat er daarna gebeurt"
        ],
        "pushback": {
          "lines": [
            "“Proeven zonder te begrijpen wat er speelt? Dat is gokken met mijn monteurs.”",
            "“Zes weken analyse is toch zorgvuldiger dan zomaar wat proberen?”"
          ],
          "model": "“Gokken zou het zijn als we groot uitrollen. Deze proeven zijn klein, kort en terug te draaien, en we meten ze. Zes weken analyse levert waarschijnlijk weer een lijst samenhangen op, geen antwoord. Over zes weken hebben we drie echte uitkomsten. Wat mag er volgens jou zeker niet misgaan? Dat zetten we als grens in de proeven.”",
          "rubric": [
            "Erkent zijn zorg om zijn monteurs",
            "Legt uit waarom kleine proeven hier zorgvuldiger zijn",
            "Nodigt hem uit grenzen voor de proeven te stellen"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom niet elk probleem met meer analyse op te lossen is.",
      "terms": [
        {
          "term": "Cynefin",
          "def": "Een raamwerk van Dave Snowden dat situaties indeelt in eenvoudig, gecompliceerd, complex en chaotisch, elk met een eigen aanpak."
        },
        {
          "term": "Gecompliceerd",
          "def": "Een situatie met een antwoord dat een expert of analyse kan vinden."
        },
        {
          "term": "Complex",
          "def": "Een situatie waarin oorzaak en gevolg pas achteraf zichtbaar zijn; je leert door kleine proeven."
        },
        {
          "term": "Safe-to-fail-proef",
          "def": "Een kleine, veilige proef die mag mislukken en je iets leert over een complex probleem."
        },
        {
          "term": "Wanorde",
          "def": "Het vijfde domein van Cynefin: je weet niet in welk soort situatie je zit; knip het probleem dan op."
        }
      ]
    },
    {
      "id": "pm.stuck.blocker",
      "gist": "Een blokkeerder zegt zelden hard nee; begin met begrijpen waarom, op Maurers drie niveaus van weerstand, want duwen maakt het meestal erger.",
      "title": "De persoon die blokkeert",
      "pre": [
        {
          "q": "Een afdelingshoofd wiens steun je nodig hebt, zegt in elk overleg “ja”, maar doet niks. Wat is de beste eerste stap?",
          "options": [
            "Hem in het volgende overleg erop aanspreken",
            "Meteen naar de sponsor stappen met het probleem",
            "Onder vier ogen een gesprek vragen en luisteren",
            "Om hem heen werken via zijn eigen mensen"
          ],
          "answer": "Onder vier ogen een gesprek vragen en luisteren",
          "why": "Eerst begrijpen waarom hij niet meewerkt; aanspreken in de groep of escaleren maakt het meestal erger."
        }
      ],
      "parts": [
        {
          "id": "recognise",
          "title": "Zo ziet blokkeren eruit",
          "teach": [
            "Een blokkeerder is iemand wiens steun je nodig hebt en die hem niet geeft: een afdelingshoofd dat geen mensen vrijmaakt, een planner die de nieuwe regel negeert. Blokkeren gebeurt zelden met een hard nee. Meestal zie je uitstel, stilte of “goed idee, maar nu even niet”.\n\nDe eerste reflex is duwen, of eromheen werken. Allebei maken het meestal erger. Begin met begrijpen waarom, en sluit eerst gewoon capaciteit uit: heeft de ander wel tijd om mee te werken?"
          ],
          "why": [
            "Wie geen nee durft te zeggen, schuift uit. Uitstel en stilte laten een besluit stranden zonder dat iemand iets afwijst, dus is er niets om op te reageren."
          ],
          "simpler": [
            "Denk aan een bandlid dat bij elke repetitie zegt: “Komt goed, ik leer het nummer,” en het nooit doet. Er komt geen duidelijk nee, maar er gebeurt ook niets."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "levels",
          "title": "Drie niveaus van weerstand",
          "teach": [
            "Rick Maurer, een Amerikaanse veranderadviseur, onderscheidt drie niveaus van weerstand (resistance), onder meer in zijn boek Why Don’t You Want What I Want? (2002). Weerstand is hier: niet meewerken aan een verandering, openlijk of stil.\n\nNiveau 1, “ik snap het niet”: er ontbreekt informatie. Niveau 2, “ik vind het niks”: een emotionele reactie, zoals angst voor verlies van status of werk. Niveau 3, “ik mag jou niet”: het gaat om de relatie, met jou of met wie je vertegenwoordigt."
          ],
          "why": [
            "Weerstand heeft verschillende oorzaken: ontbrekende informatie, een gevoel van verlies of een slechte relatie. Wie de oorzaak niet onderscheidt, geeft een antwoord op een andere vraag en komt niet verder."
          ],
          "simpler": [
            "Denk aan iemand die een nieuwe telefoon weigert. Misschien snapt die het menu niet, vindt het ding lelijk of vertrouwt de verkoper niet. Elke reden vraagt een ander antwoord."
          ],
          "model": {"id": "pm.stuck.blocker.levels", "after": 0},
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "fit",
          "title": "Het juiste antwoord per niveau",
          "teach": [
            "Elk niveau vraagt iets anders. Niveau 1: uitleg, cijfers, laten zien. Niveau 2: luisteren naar wat iemand vreest, en kijken wat je daaraan kunt doen. Niveau 3: vertrouwen opbouwen, kleine afspraken nakomen, of iemand anders het gesprek laten voeren.\n\nDe klassieke fout: niveau 2 of 3 behandelen als niveau 1, en nog een presentatie geven. Meer uitleg aan iemand die zich bedreigd voelt, klinkt als druk."
          ],
          "why": [
            "Meer uitleg lost alleen onbegrip op. Bij angst of wantrouwen voelt een presentatie als druk, dus de ander trekt zich terug in plaats van mee te denken."
          ],
          "simpler": [
            "Denk aan iemand die bang is voor water en niet wil zwemmen. Nog een uitleg over de diepte helpt niet. Rustig naast het bad zitten en kleine stapjes zetten helpt wel."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "talk",
          "title": "Het gesprek onder vier ogen",
          "teach": [
            "Het gesprek voer je onder vier ogen, niet in de groep. Open met een feit en een vraag: “De planners zijn nog niet vrijgemaakt. Wat maakt het lastig?” Luister, en vat samen wat je hoort.\n\nEen sterke vraag: “Wat zou er moeten veranderen zodat je dit wel kunt steunen?” Een bezwaar (objection) is vaak een voorwaarde in vermomming. Is het bezwaar terecht, pas dan het plan aan; dat is geen verlies."
          ],
          "why": [
            "In een groep wil iemand gezichtsverlies voorkomen en zegt dus niet wat echt tegenhoudt. Onder vier ogen valt dat weg, en een feit met een vraag nodigt uit tot een eerlijk antwoord."
          ],
          "simpler": [
            "Denk aan een collega die een afspraak steeds uitstelt. Je loopt samen naar de parkeerplaats en vraagt: “Wat maakt dit lastig?” Dan hoor je een reden die je in de groep nooit hoort."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 4 bij een netbeheerder. Je project moet de afzeggingen van geplande klussen verlagen. Het hoofd werkvoorbereiding, Ronald, zou twee werkvoorbereiders (work preparers, die klussen klaarzetten) een dag per week vrijmaken. Drie weken later: niks. In het overleg zegt hij steeds: “Komt goed.”\n\nJe vraagt Ronald mee voor koffie, onder vier ogen: “De twee werkvoorbereiders zijn nog niet vrijgemaakt. Wat maakt het lastig?” Hij aarzelt, dan: “Mijn mensen krijgen de schuld van elke afzegging. Jullie project gaat dat zwart op wit zetten.”\n\nDat is niveau 2: angst, geen onbegrip. Je vat samen en vraagt wat hij nodig heeft. Afspraak: de cijfers gaan over de keten, niet over personen, en hij ziet ze als eerste. De maandag erna zijn de twee vrijgemaakt.",
            "split": "Je vraagt Ronald mee"
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "escalate",
          "title": "Eerst zeggen, dan escaleren",
          "teach": [
            "Werkt het gesprek niet, dan pas escaleer je, en je zegt het de ander eerst: “Ik leg dit bij de sponsor neer, omdat we het samen niet oplossen.”\n\nHier gaat het niet om weerstand van een hele groep na een livegang, maar om één persoon wiens ja je nodig hebt. Waar experts over twisten: is “weerstand” een nuttig woord, of een etiket dat de schuld bij de ander legt? Een scherpe vraag aan jezelf: “Waarin heeft de ander gelijk?”"
          ],
          "why": [
            "Wie hoort dat het bij de sponsor komt, kan nog reageren en voelt zich niet verrast. Escaleren zonder dit te zeggen schendt het vertrouwen, en dan is de relatie die je nodig hebt weg."
          ],
          "simpler": [
            "Denk aan een huurder die de verhuurder vooraf zegt: “Blijft de overlast, dan stap ik naar de woningcorporatie.” Dat is eerlijk en laat ruimte. Zonder iets te zeggen naar de corporatie stappen voelt als een mes in de rug."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Goed idee hoor, echt. Alleen nu even niet, het is bij ons gewoon te druk.”",
      "recall": [
        {
          "q": "Maurer onderscheidt drie redenen waarom mensen een verandering tegenhouden: ze snappen het niet, ze vinden het niet fijn, of ze vertrouwen jou niet. Een ploegleider zegt: “Leg eens uit waarom dit nodig is.” Waar begin je?",
          "options": [
            "Hij snapt het niet: je geeft uitleg en cijfers",
            "Hij vindt het niet fijn: je vraagt waar hij bang voor is",
            "Hij vertrouwt je niet: je laat een ander het vertellen",
            "Nergens: dit is een gewone vraag en geen weerstand"
          ],
          "answer": "Hij snapt het niet: je geeft uitleg en cijfers",
          "why": "Hij vraagt om uitleg, dus geef die eerst. Snapt hij het daarna en werkt hij nog niet mee, dan zit er iets anders achter: hij is bang iets kwijt te raken, of hij vertrouwt je niet. Meer cijfers helpen dan niet meer."
        },
        {
          "q": "Een manager vreest dat het project zijn afdeling slecht laat lijken. Wat helpt het minst?",
          "options": [
            "Luisteren naar wat hij echt vreest",
            "Afspreken hoe de cijfers gebracht worden en door wie",
            "Nog een presentatie met de voordelen geven",
            "Hem de cijfers als eerste laten zien"
          ],
          "answer": "Nog een presentatie met de voordelen geven",
          "why": "De manager is bang voor zijn naam, en voordelen nemen die angst niet weg. Een extra presentatie voelt dan als druk. Mag hij de cijfers als eerste zien en meepraten over hoe je ze brengt, dan hoeft hij niet bang te zijn voor een verrassing."
        },
        {
          "q": "Een manager wiens medewerking je nodig hebt, houdt je project tegen. Waarom bespreek je dat met hem onder vier ogen?",
          "options": [
            "Omdat het veel sneller gaat dan in een groep",
            "Omdat de sponsor er niks van mag weten",
            "Omdat het zo in de projectopdracht staat",
            "Omdat hij in een groep zijn gezicht moet redden"
          ],
          "answer": "Omdat hij in een groep zijn gezicht moet redden",
          "why": "Waar anderen bij zijn, geeft hij niet graag toe dat hij ergens bang voor is. Met z’n tweeën vertelt hij eerder wat hem tegenhoudt. Daar kun je dan iets mee."
        },
        {
          "lintOk": "Het in het teamoverleg aankaarten is een gewone stap voor escaleren; de les zegt het hem eerst zelf te zeggen.",
          "q": "Je praatte onder vier ogen met een manager die je project tegenhoudt, zonder resultaat. Nu wil je naar de sponsor, de baas achter het project. Wat doe je eerst?",
          "options": [
            "Zijn mensen direct benaderen",
            "Hem zelf vertellen dat je dat gaat doen",
            "Eerst een paar weken aankijken of het beter wordt",
            "Het in het teamoverleg aankaarten"
          ],
          "answer": "Hem zelf vertellen dat je dat gaat doen",
          "why": "Hij mag het van jou horen en niet van de sponsor. Misschien wil hij dan alsnog praten. Doe je het achter zijn rug om, dan werkt hij daarna nergens meer aan mee."
        },
        {
          "q": "Een planner zegt steeds “goed idee, maar nu even niet” en de nieuwe regel blijft liggen. Wat is dit meestal?",
          "options": [
            "Een open weigering die je recht moet bestrijden",
            "Blokkeren met uitstel en stilte, zonder hard nee",
            "Een bewijs dat het idee zelf slecht is gekozen",
            "Een teken dat de planner de regel al kent"
          ],
          "answer": "Blokkeren met uitstel en stilte, zonder hard nee",
          "why": "Wie geen nee durft te zeggen, schuift uit. Uitstel en stilte laten een besluit stranden zonder dat iemand iets afwijst."
        }
      ],
      "practice": [
        {
          "q": "Je wilt een nieuwe werkwijze invoeren en drie afdelingshoofden houden het tegen. Ieder zegt iets anders. Koppel elke uitspraak aan wat jij het best kunt doen.",
          "kind": "match",
          "pairs": [
            [
              "“Ik zie niet waarom we dit doen”",
              "Uitleg geven, met cijfers"
            ],
            [
              "“Dit laat mijn afdeling slecht lijken”",
              "Vragen waar hij bang voor is en luisteren"
            ],
            [
              "“Van jou neem ik dit niet zomaar aan”",
              "Kleine dingen beloven en die steeds nakomen"
            ]
          ],
          "why": "Wie het nut niet ziet, mist informatie. Wie bang is voor zijn naam, heeft niets aan cijfers: die maken hem juist zenuwachtig. En wie jou nog niet vertrouwt, verandert pas als hij een paar keer merkt dat je doet wat je zegt."
        },
        {
          "q": "Een afdelingshoofd houdt je project tegen. Hij is bang dat hij straks minder te zeggen heeft. Welke reacties helpen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Nog een presentatie met de voordelen",
            "Luisteren naar waar hij bang voor is",
            "Hem in het overleg erop aanspreken",
            "Vragen wat er moet veranderen, zodat hij mee kan doen"
          ],
          "answers": [
            "Luisteren naar waar hij bang voor is",
            "Vragen wat er moet veranderen, zodat hij mee kan doen"
          ],
          "why": "Hij kent de voordelen al, maar die nemen zijn angst niet weg. Luister je eerst, dan weet je waar het echt om gaat. Vraag je wat er nodig is, dan kan hij een voorwaarde noemen in plaats van nee zeggen."
        }
      ],
      "situation": {
        "scene": "Je zit bij een kunststoffabriek. De logistiek manager blokkeert al weken een proef met kleinere series op de spuitgietmachines, die kunststof in een matrijs spuiten: “Dan krijg ik meer omstellingen en een vollere vloer.” De productiemanager, je sponsor, wil dat je “gewoon doorzet”.",
        "ask": "Hoe pak je het aan?",
        "model": "Ik vraag hem onder vier ogen wat hij precies verwacht: hoeveel meer omstellingen, hoeveel meer pallets op de vloer. Dan zie ik of het niveau 1 is (hij mist cijfers) of niveau 2 (hij vreest dat zijn magazijn vastloopt en hij erop wordt afgerekend). Zijn bezwaar zet ik als voorwaarde in de proef: een maximum aantal pallets in de hal; komen we daarboven, dan stoppen we. Zo wordt hij medeontwerper in plaats van tegenstander.",
        "rubric": [
          "Vraagt naar het echte bezwaar in plaats van door te duwen",
          "Herkent het niveau van weerstand",
          "Maakt van het bezwaar een voorwaarde in het plan"
        ],
        "pushback": {
          "lines": [
            "“Die man blokkeert alles. Elk gesprek met hem is tijdverspilling. Gewoon doorzetten.”",
            "“Als jij zijn bezwaren in de proef stopt, heeft hij gewonnen en loopt het project nog verder uit.”"
          ],
          "model": "“Ik snap je frustratie. Doorzetten zonder hem kan, maar hij stuurt de vrachtwagens en de pallets, en dan loopt de proef op zijn vloer vast. Zijn bezwaar is meetbaar: pallets in de hal. Zetten we dat als grens in de proef, dan start die volgende week, met hem erbij. Lukt dat niet, dan leg ik het met jou bij de plantmanager.”",
          "rubric": [
            "Erkent de frustratie van de sponsor",
            "Legt uit wat doorzetten kost",
            "Biedt een snelle route en een terugvaloptie"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit hoe je omgaat met iemand die je project blokkeert.",
      "terms": [
        {
          "term": "Blokkeerder",
          "def": "Iemand wiens steun je nodig hebt en die hem niet geeft, meestal door uitstel of stilte in plaats van een hard nee."
        },
        {
          "term": "Weerstand",
          "def": "Niet meewerken aan een verandering, openlijk of stil; vaak een signaal dat er iets ontbreekt of iets op het spel staat."
        },
        {
          "term": "Drie niveaus van weerstand",
          "def": "Rick Maurers indeling: ik snap het niet (informatie), ik vind het niks (emotie), ik mag jou niet (relatie)."
        },
        {
          "term": "Bezwaar",
          "def": "Een concrete tegenwerping tegen het plan; vaak een voorwaarde waaronder iemand wel kan meewerken."
        }
      ]
    },
    {
      "id": "pm.stuck.pressure",
      "gist": "Haal bij klantdruk eerst het tempo eruit: erken de druk, noem een terugbelmoment en zoek de echte behoefte, vaak kleiner dan de eis.",
      "title": "Als de klant druk zet",
      "pre": [
        {
          "q": "Een boze directeur bij de klant eist dat je twee weken eerder levert. Wat is de meest riskante reactie?",
          "options": [
            "Vragen wat de nieuwe datum drijft",
            "Ter plekke toezeggen om hem te kalmeren",
            "Zeggen dat je aan het eind van de dag met opties terugkomt",
            "Even checken bij je eigen manager"
          ],
          "answer": "Ter plekke toezeggen om hem te kalmeren",
          "why": "Een belofte onder druk die je niet kunt waarmaken, maakt van een lastig moment een gebroken afspraak."
        }
      ],
      "parts": [
        {
          "id": "slow",
          "title": "Haal het tempo eruit",
          "teach": [
            "Als een klant flink druk zet, is je eerste taak het tempo eruit halen. Niet verdedigen, niet beloven.\n\nErken de druk: “Ik hoor dat dit voor jou urgent is.” Noem dan een terugbelmoment: “Laat me kijken wat realistisch is, dan bel ik je om 18:00 terug.” Een rustige consultant die terugkomt met opties is meer waard dan een snel ja."
          ],
          "why": [
            "Druk dwingt tot een snel antwoord, en een snel antwoord is vaak een belofte die je niet kunt waarmaken. Door te erkennen en een moment te noemen, win je tijd zonder dat de klant zich genegeerd voelt."
          ],
          "simpler": [
            "Denk aan een medewerker bij een vliegveldbalie die een boze reiziger te woord staat. De medewerker verdedigt niets en belooft niets, maar zegt: “Ik hoor dat dit u raakt. Ik zoek uit wat kan en kom bij u terug.” Zo zakt de spanning."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "need",
          "title": "De echte behoefte",
          "teach": [
            "Eerst de feiten. Wat is er precies afgesproken? Wat is de status? Wat is er veranderd, bij hen of bij jou? Schrijf het op voordat je terugbelt.\n\nVaak komt de druk van boven hen: een bestuursvergadering, een klacht van een klant. Vraag: “Wat moet je maandag kunnen laten zien?” De echte behoefte, wat ze werkelijk moeten bereiken, is vaak kleiner dan de eis."
          ],
          "why": [
            "Achter een eis zit vaak iets wat iemand moet laten zien aan een ander. Als je dat weet, kun je dat zelf leveren, en dat is meestal minder dan de eis."
          ],
          "simpler": [
            "Denk aan een klant die roept dat de bestelling vandaag moet komen. Vraag je waarom, dan gaat het om het verjaardagsfeest van zaterdag, en een deel van de bestelling is genoeg."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "options",
          "title": "Eis en opties scheiden",
          "teach": [
            "Scheid de eis van de opties. Het is zelden alles of niks.\n\nKan een deel live? Kan het bestuur resultaten zien in plaats van een livegang, de dag dat de nieuwe werkwijze echt start? Wat is het risico van sneller gaan, en wie draagt dat?\n\nKom met twee of drie opties en je advies, zoals bij elk besluit."
          ],
          "why": [
            "Een eis laat twee uitersten zien: alles of niets. Opties met risico en advies tonen wat daar tussen zit, zodat de klant een keuze maakt in plaats van een bevel geeft."
          ],
          "simpler": [
            "Denk aan een bruiloft die vervroegd moet worden. In plaats van ja of nee stel je voor: alleen de ceremonie nu en het feest later. Dan kiest het bruidspaar uit echte opties."
          ],
          "example": {
            "kind": "worked",
            "text": "Vrijdag 16:30. De productiedirecteur van een metaalbedrijf belt: “Maandag vergadert het bestuur. Dan moet de nieuwe planning op lijn 2 live zijn, anders stopt dit project.”\n\nDe livegang staat gepland voor week 12; het is week 9. De dagploeg is getraind, de nachtploeg niet. Je manager is tot maandag op vakantie.\n\nZeg aan de telefoon geen ja en geen nee. “Ik hoor dat dit voor maandag urgent is. Ik kijk wat realistisch kan en bel je om 18:00 terug.” Zoek wat het drijft: waarschijnlijk moet hij het bestuur voortgang laten zien, niet letterlijk een volledige livegang.\n\nBereid opties voor: de directeur wil maandag de nieuwe planning op lijn 2 live, en de nachtploeg is nog niet getraind. A: maandag alleen de dagploeg live, met jou op de vloer; de nachtploeg volgt in week 11 na de training. B: geen livegang, wel één A4 voor het bestuur met de pilotresultaten en een vaste datum. Volledig live met een ongetrainde nachtploeg riskeert een slechte week waar het bestuur over hoort.\n\nAdviseer A. Stuur voor 18:00 een bericht aan de vervanger van je manager of je partner. Bel op tijd terug en bied aan hem op het bestuur voor te bereiden.",
            "split": "Bereid opties"
          },
          "ask": [
            "r4"
          ]
        },
        {
          "id": "allies",
          "title": "Stuurgroep en je eigen baas",
          "teach": [
            "De stuurgroep, waar de sponsor en senior managers beslissen, is je bondgenoot. Afwegingen tussen tijd, scope en risico horen daar, niet op de gang met één boze manager.\n\nEn vertel het je eigen manager voordat de klant dat doet. Escaleert de klant naar je partner, de senior mede-eigenaar van je bureau die voor deze klant verantwoordelijk is, dan wil je dat de partner het eerst van jou hoort."
          ],
          "why": [
            "Afwegingen tussen tijd, scope en risico zijn besluiten van de sponsor. Op de gang beslist een boze manager zonder het hele beeld. Je eigen baas moet het van jou horen, anders hoort die het met de kleur van de klant."
          ],
          "simpler": [
            "Denk aan een hotelreceptionist aan wie een gast vraagt een geboekte conferentie naar morgen te verplaatsen. De receptionist beslist dat niet aan de balie, maar legt het voor aan de manager en vertelt het de directeur voordat de gast dat doet."
          ],
          "ask": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "own",
          "title": "Als de klant gelijk heeft",
          "teach": [
            "Soms heeft de klant gelijk en ben jij uitgelopen. Neem dat dan snel en ronduit op je, en zeg wat je eraan doet.\n\nTypische fouten: een ja aan de telefoon waar je maandag spijt van hebt, of zo hard verdedigen dat je de discussie wint en de klant verliest. Een scherpe vraag voor het terugbellen: “Wat gebeurt er maandag als we niks veranderen?”"
          ],
          "why": [
            "Wie meteen toegeeft wat misging, haalt de strijd weg waar de klant op rekent. Een concreet herstel geeft vertrouwen terug, terwijl verdedigen de discussie wint en de klant verliest."
          ],
          "simpler": [
            "Denk aan een aannemer die de oplevering te laat heeft. Die zegt meteen: “Dat is mijn fout, dit ga ik eraan doen.” De klant is dan sneller bereid mee te denken dan wanneer er eerst wordt gediscussieerd."
          ],
          "ask": [
            "r5",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het kan me niet schelen hoe, maandag moet dit af zijn. Anders bel ik je baas.”",
      "recall": [
        {
          "lintOk": "Uitleggen hoe het kwam is de eerste reflex onder druk en voelt als verdedigen; de les vraagt tempo eruit, erkennen en terugbellen.",
          "q": "Een klant belt en eist dat je nu iets toezegt. Je kent de feiten nog niet. Wat doe je als eerste?",
          "options": [
            "Uitleggen waardoor de vertraging is ontstaan",
            "Beloven dat je je uiterste best doet om het te halen",
            "Tempo eruit, druk erkennen, zeggen wanneer je terugbelt",
            "Meteen twee opties voorleggen en hem laten kiezen"
          ],
          "answer": "Tempo eruit, druk erkennen, zeggen wanneer je terugbelt",
          "why": "Rust en een duidelijk terugbelmoment werken beter dan verdedigen of beloven in het heetst van de strijd. Opties komen daarna, als je de feiten kent."
        },
        {
          "lintOk": "Alle vier zijn vragen die je onder druk echt stelt; alleen de vraag wat hij moet laten zien raakt de behoefte.",
          "q": "Een klant eist boos dat alles volgende week klaar is. Welke vraag laat vaak zien dat er in werkelijkheid minder nodig is?",
          "options": [
            "“Wat moet je maandag kunnen laten zien?”",
            "“Waarom heb je me dit niet eerder gezegd?”",
            "“Wie heeft hier nog meer zicht op?”",
            "“Hoeveel mensen heb je hiervoor?”"
          ],
          "answer": "“Wat moet je maandag kunnen laten zien?”",
          "why": "Misschien wil zijn baas maandag alleen een werkend voorbeeld zien. Dan hoeft de rest nog niet klaar te zijn. Vraag je waarom hij het niet eerder zei, dan gaat het gesprek over schuld."
        },
        {
          "lintOk": "Afwegingen binnen het team houden omdat daar de kennis zit is een geloofwaardige keuze; de les legt ze bij de stuurgroep.",
          "q": "Een klant wil het project eerder af. Dan moet er iets wijken: meer risico, of minder opleveren (scope). Waar wordt die keuze gemaakt?",
          "options": [
            "Bij de manager die er het meest last van heeft",
            "Binnen het projectteam, waar de kennis zit",
            "Bij de consultant, die het overzicht heeft",
            "In de stuurgroep, samen met de sponsor"
          ],
          "answer": "In de stuurgroep, samen met de sponsor",
          "why": "Meer risico of minder resultaat verandert wat er met de sponsor is afgesproken, dus mag die kiezen. Het team en jij leveren daarvoor de informatie. Beslissen jullie het zelf, dan kan de sponsor het later terugdraaien."
        },
        {
          "q": "Een boze klant zegt: “Morgen bel ik je partner.” Je partner is mede-eigenaar van je bureau en weet nog van niets. Wat doe je vandaag als eerste?",
          "options": [
            "De klant vragen wat hem het meest dwarszit",
            "Je partner bellen en vertellen wat er speelt",
            "De klant op één punt tegemoetkomen, zodat hij niet belt",
            "De feiten opschrijven, voor als je partner ernaar vraagt"
          ],
          "answer": "Je partner bellen en vertellen wat er speelt",
          "why": "Hoort je partner het eerst van een boze klant, dan kent hij alleen dat verhaal. Weet hij wat er speelt, dan kan hij morgen rustig antwoorden. Daarna praat je verder met de klant: dat blijft nodig, maar houdt het telefoontje misschien niet tegen. Geef je iets weg om dat te voorkomen, dan leert hij dat dreigen werkt."
        },
        {
          "q": "Een klant wil maandag een volledige livegang. Welke aanpak past het best?",
          "options": [
            "Nee zeggen, en uitleggen waarom de planning vaststaat",
            "Ja zeggen, en vragen of het team in het weekend kan werken aan de livegang",
            "Twee of drie opties voorleggen, met het risico en je advies",
            "Eén tussenvorm voorstellen waar de klant vast mee instemt"
          ],
          "answer": "Twee of drie opties voorleggen, met het risico en je advies",
          "why": "Een eis lijkt alles of niets, maar er zit van alles tussen. Met opties kiest de klant zelf en kent hij het risico. Eén tussenvorm lijkt handig, maar dan kies jij voor hem. En met een weekend werken wordt een livegang niet vanzelf veilig."
        },
        {
          "q": "De klant heeft gelijk: jij bent uitgelopen. Wat doe je?",
          "options": [
            "Het meteen toegeven, en zeggen wat je eraan doet",
            "Eerst uitleggen hoe het kwam, en het daarna toegeven",
            "Het toegeven, en beloven dat het niet meer gebeurt",
            "Er pas op ingaan als je de nieuwe planning klaar hebt"
          ],
          "answer": "Het meteen toegeven, en zeggen wat je eraan doet",
          "why": "De klant verwacht een discussie, en die haal je weg door het snel toe te geven. Met een plan erbij heeft hij iets om op te vertrouwen. Begin je met de uitleg, dan hoort hij een smoes. En “het gebeurt niet meer” zegt niet hoe je dit oplost."
        }
      ],
      "practice": [
        {
          "q": "Een klant belt boos en eist iets van je. Je weet nog niet of hij gelijk heeft. Zet in volgorde wat je in het gesprek en daarna doet.",
          "kind": "order",
          "items": [
            "De druk erkennen",
            "Zeggen wanneer je terugbelt en ophangen",
            "Uitzoeken wat er klopt en de feiten opschrijven",
            "Opties met advies voorbereiden"
          ],
          "why": "Voelt de klant zich gehoord en weet hij wanneer je belt, dan kan hij ophangen. Daarna heb je rust om uit te zoeken wat er klopt. Pas met die feiten kun je opties bedenken die je ook kunt waarmaken."
        },
        {
          "q": "Een klant zet je aan de telefoon onder druk: zijn bestuur wil dat alles volgende week klaar is. Welke reacties helpen je verder? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Ik hoor dat dit urgent is; ik bel je vanmiddag terug”",
            "“Dit is niet mijn schuld, de planning was niet haalbaar”",
            "“Wat heeft het bestuur nodig om door te gaan?”",
            "“Ik regel het, je hoort er niets meer over”"
          ],
          "answers": [
            "“Ik hoor dat dit urgent is; ik bel je vanmiddag terug”",
            "“Wat heeft het bestuur nodig om door te gaan?”"
          ],
          "why": "Zeg je wanneer je terugbelt, dan weet hij dat je ermee bezig bent en heb jij tijd om na te denken. Vraag je wat het bestuur nodig heeft, dan blijkt soms dat een deel genoeg is. Jezelf verdedigen of alles beloven lost niets op."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder. In een stuurgroep zegt een regiodirecteur scherp: “Je pilot is drie weken te laat. Mij zijn in september resultaten beloofd.” De vertraging kwam door late toegang tot een IT-systeem, die je op tijd escaleerde in de stuurgroep van juli, maar de directeur miste die stuurgroep.",
        "ask": "Hoe reageer je in het overleg?",
        "model": "Rustig blijven en met de feiten beginnen, zonder iemand de schuld te geven. “Je hebt gelijk, we lopen drie weken achter op september. De oorzaak was de late systeemtoegang, die we in de stuurgroep van juli hebben aangekaart. Dit is waar we nu staan, en hier zijn twee opties om een deel van de vertraging in te halen.” Dan de sponsor en de groep laten kiezen.",
        "rubric": [
          "Blijft rustig en erkent de vertraging zonder zich te verdedigen",
          "Geeft de feiten, inclusief de eerdere escalatie, zonder schuld te leggen",
          "Gaat door naar opties waar de stuurgroep over beslist"
        ],
        "pushback": {
          "lines": [
            "“Het maakt me niet uit wiens schuld het was. Mij was september beloofd en nu heb ik niks.”",
            "“Geëscaleerd? Waarom heb ik daar dan niks van gehoord? Dat is ook jouw werk.”"
          ],
          "model": "“Je mag resultaat verwachten, en het spijt me dat dit bij jou terechtkomt. De vertraging kwam door de IT-toegang; die heb ik in de stuurgroep van juli gemeld, die jij miste. Ik had je ook rechtstreeks moeten bellen. Over drie weken liggen de eerste resultaten er, en tot die tijd krijg je elke vrijdag een korte update van mij.”",
          "rubric": [
            "Erkent zijn frustratie zonder iemand de schuld te geven",
            "Zet de feiten rustig neer en neemt zijn eigen deel",
            "Stelt een concrete nieuwe datum voor en hoe hij op de hoogte blijft"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit wat je doet in het eerste uur na een boos telefoontje van een klant.",
      "terms": [
        {
          "term": "Terugbelmoment",
          "def": "Een concreet moment waarop je belooft terug te komen, wat rust en tijd koopt."
        },
        {
          "term": "Echte behoefte",
          "def": "Wat de klant achter een eis eigenlijk moet bereiken."
        },
        {
          "term": "Livegang",
          "def": "Het moment dat een nieuw systeem of een nieuwe werkwijze echt start in de dagelijkse operatie."
        },
        {
          "term": "Stuurgroep",
          "def": "Het vaste overleg waar de sponsor en senior managers de grote besluiten en afwegingen van het project nemen."
        },
        {
          "term": "Partner",
          "def": "Een senior mede-eigenaar van een adviesbureau die verantwoordelijk is voor de klantrelatie."
        }
      ]
    },
    {
      "id": "pm.stuck.hidden",
      "gist": "Een stil veto is ja zeggen in het overleg en niks doen; maak toezeggingen specifiek met wie, wat, voor wanneer en hoe je het ziet.",
      "title": "Ja zeggen, nee doen",
      "pre": [
        {
          "q": "In de stuurgroep stemt een directeur in met het plan. Daarna gebeurt er in zijn afdeling niks, en hij zegt dat het “even moet landen”. Hoe heet dit gedrag?",
          "options": [
            "Een open conflict",
            "Een stil veto",
            "Een wijzigingsverzoek",
            "Een formele escalatie"
          ],
          "answer": "Een stil veto",
          "why": "Het besluit staat, maar wie het moet uitvoeren, houdt het tegen door niet te handelen."
        }
      ],
      "parts": [
        {
          "id": "veto",
          "title": "Het stille veto",
          "teach": [
            "Op managementniveau blokkeren mensen zelden openlijk. Ze zeggen ja in het overleg en doen daarna niks. Dat heet wel een stil veto (pocket veto): het besluit is genomen, maar wie het moet uitvoeren, houdt het tegen door niet te handelen.\n\nHet is lastiger dan open weerstand, want er is niks om op te reageren. Ga niet meteen uit van kwade wil: vaak wil iemand in het openbaar geen nee zeggen tegen de eigen baas. Op de werkvloer heet dit passieve weerstand."
          ],
          "why": [
            "Wie niet openlijk nee durft te zeggen tegen een baas, zegt ja en doet niets. Er is dan geen bezwaar om op te reageren, dus kost het meer moeite dan open weerstand."
          ],
          "simpler": [
            "Denk aan een koorlid dat op de vergadering instemt met een extra repetitie en daarna nooit komt opdagen. Niemand heeft nee gehoord, en toch gebeurt het niet."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "signals",
          "title": "Signalen herkennen",
          "teach": [
            "Signalen: algemene toezeggingen (“we gaan ermee aan de slag”) zonder naam en datum; besluiten die in het verslag anders klinken dan in de kamer; het overleg na het overleg, waar mensen op de gang hun echte mening delen; steeds nieuwe vragen om “nog even uit te zoeken”.\n\nWat het vaak drijft: het besluit kost die persoon iets (mensen, budget, status), en dat is in het overleg niet besproken."
          ],
          "why": [
            "Een besluit dat iemand iets kost, zonder dat dat in het overleg is besproken, blijft ondergronds bezwaar. Je ziet het aan vage toezeggingen en verschillende versies, omdat het echte gesprek elders gevoerd wordt."
          ],
          "simpler": [
            "Denk aan een vriend die steeds zegt: “Ik kijk of ik kan,” maar nooit een dag noemt. Zonder datum betekent het meestal dat het niet gaat gebeuren."
          ],
          "ask": [
            "r5",
            "c1"
          ]
        },
        {
          "id": "specific",
          "title": "Maak toezeggingen specifiek",
          "teach": [
            "Maak toezeggingen specifiek. Na elk besluit: wie doet wat, voor wanneer, en hoe zien we dat het gebeurd is? Lees het hardop voor en zet het dezelfde dag op papier. Een specifieke toezegging maakt van een vage ja een afspraak, of brengt het bezwaar alsnog op tafel.\n\nWerk vooraf. Grote besluiten win je in gesprekken vóór de stuurgroep, met nemawashi (Japans voor: elk lid vooraf even polsen). Vraag daar: “Wat kost dit jouw afdeling?”"
          ],
          "why": [
            "Een naam, een datum en een zichtbaar resultaat maken van een vage ja een afspraak die je kunt controleren. Wie dat niet wil vastleggen, laat zien dat er een bezwaar is dat nog op tafel moet."
          ],
          "simpler": [
            "Denk aan een etentje waar iedereen zegt iets mee te nemen. Wie zegt “ik zorg voor het dessert, vóór het eten” komt ermee. Wie zegt “ik kijk wel” komt met niets."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "decider",
          "title": "De echte beslisser",
          "teach": [
            "Zoek de echte beslisser. Soms blokkeert iemand omdat de eigen baas er anders over denkt. Vraag: “Wie moet hier nog meer achter staan?” Een stakeholdermap, een overzicht van wie formele en informele invloed heeft, helpt.\n\nBlijft de toezegging liggen, bespreek het dan eerst onder vier ogen, met feiten: “We spraken af dat de planners op 1 maart vrij waren. Ze zijn er niet. Wat is er veranderd?”"
          ],
          "why": [
            "Soms staat iemand achter het besluit, maar niet de baas van die persoon. Zolang je niet weet wie echt beslist, praat je met de verkeerde en blijft de toezegging liggen."
          ],
          "simpler": [
            "Denk aan een bankmedewerker die ja zegt op een lening, terwijl de kredietcommissie er anders over denkt. Pas als je weet wie echt beslist, weet je met wie je moet praten."
          ],
          "ask": [
            "r6"
          ]
        },
        {
          "id": "back",
          "title": "Terug naar de stuurgroep",
          "teach": [
            "Komt er dan nog niks, dan gaat het terug naar de stuurgroep als feit, niet als beschuldiging: “Het besluit van februari is niet uitgevoerd; dit is het gevolg. Houden we het besluit, of passen we het aan?”\n\nDe grens: speel zelf geen spelletjes, geen geruchten en geen coalities achter iemands rug. Waar experts over twisten: hoort politiek bij het vak, of is het een teken van een slecht ingericht project? Een scherpe vraag: “Wat verliest de ander als dit lukt?”"
          ],
          "why": [
            "Een feit met gevolg legt de keuze bij wie mag beslissen, zonder dat iemand wordt beschuldigd. Een beschuldiging of een omweg via roddels schaadt vertrouwen en maakt van het besluit een strijd om personen."
          ],
          "simpler": [
            "Denk aan een tennisclub waar een bestuurslid steeds niet doet wat is afgesproken. Het bestuur bespreekt het als feit: “Dit is afgesproken, dit is er gebeurd. Houden we het besluit?” Zo gaat het over de afspraak, niet over de persoon."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 11 bij een zuivelfabriek. In de stuurgroep van februari besloot het managementteam dat de technische dienst twee monteurs vrijmaakt om de omstellingen op de verpakkingslijnen te verkorten. Het hoofd technische dienst, Erik, knikte. Nu is het half maart. De monteurs zijn er niet. Erik zegt: “We zijn ermee bezig, maar de storingen gaan voor.”\n\nEen ploegleider vertelt je dat Erik na de stuurgroep tegen zijn mensen zei: “Dat project waait wel over.” Eriks baas, de plantmanager, is ook je sponsor.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Dit lijkt een stil veto. Speel het niet via de ploegleider, en ga niet meteen naar de plantmanager.\n\nVraag Erik om een gesprek onder vier ogen, met feiten: “In februari spraken we twee monteurs af vanaf 1 maart. Ze zijn er niet. Wat kost dit jouw dienst?” Waarschijnlijk komt het echte bezwaar dan op tafel: de storingen lopen op en hij wordt daarop afgerekend.\n\nMaak het specifiek: wie, vanaf welke datum, en wat er gebeurt bij een grote storing. Lukt dat niet, zeg hem dan dat je het in de volgende stuurgroep als feit terugbrengt: “Het besluit is niet uitgevoerd. Houden we het, of passen we het aan?” Dan kiest de plantmanager, met Erik erbij."
          },
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Ja, ja, prima, doen we. Stuur me de details maar even.”",
      "recall": [
        {
          "lintOk": "Vertrouwen op de notulen is een echte vergissing: algemene toezeggingen staan daar ook in.",
          "q": "In een overleg zeggen vier managers je iets toe. Welke toezegging is specifiek genoeg om later te controleren?",
          "hint": "Denk aan een belofte die vaag bleef. Wat kon die persoon later nog zeggen?",
          "options": [
            "“Dat regel ik deze week. Zet maar in de notulen.”",
            "“Mijn afdeling stuurt je de lijst zo snel mogelijk.”",
            "“Karin en ik kijken er donderdag samen naar.”",
            "“Karin stuurt je donderdag de ingevulde lijst.”"
          ],
          "answer": "“Karin stuurt je donderdag de ingevulde lijst.”",
          "why": "Hier weet je wie het doet, wat er komt en wanneer, dus op donderdag kun je het nakijken. “Karin en ik kijken ernaar” heeft ook namen en een dag, maar je weet niet wat er dan ligt. “Dat regel ik” zegt niet wat, en “zo snel mogelijk” niet wanneer."
        },
        {
          "lintOk": "Vragen of iemand het eens is levert het ja op dat later een stil veto wordt; dat onderscheid test de vraag.",
          "q": "Je spreekt een directeur vóór de stuurgroep. Je wilt voorkomen dat hij daar ja zegt en daarna niets doet. Welke vraag helpt daarbij het meest?",
          "options": [
            "“Ben je het eens met het plan?”",
            "“Kun je dit voor maart regelen?”",
            "“Wil je in de stuurgroep ja zeggen?”",
            "“Wat kost dit jouw afdeling?”"
          ],
          "answer": "“Wat kost dit jouw afdeling?”",
          "why": "Het brengt de verborgen prijs van het besluit op tafel voordat iemand ja zegt."
        },
        {
          "q": "De stuurgroep, de managers die het project sturen, nam een besluit. De manager die het moet uitvoeren, doet dat niet, ook niet na een gesprek onder vier ogen. Je brengt het terug in de groep. Hoe doe je dat?",
          "options": [
            "Met zijn naam erbij, zodat de groep weet bij wie het vastzit",
            "Je vraagt de voorzitter om die manager erop aan te spreken",
            "Als feit met het gevolg, en de vraag of het besluit blijft",
            "Als algemeen punt: sommige managers voeren besluiten niet uit"
          ],
          "answer": "Als feit met het gevolg, en de vraag of het besluit blijft",
          "why": "“De lijst is er niet, dus de proef start later. Blijft het besluit staan?” Zo gaat het over het besluit en kan de stuurgroep kiezen. Noem je hem bij naam, of laat je de voorzitter hem aanspreken, dan gaat het over de schuld. Houd je het algemeen, dan weet niemand wat er moet gebeuren."
        },
        {
          "q": "Een collega vindt elk gesprek achter de schermen over een besluit vies politiek spel. Welke regel trekt de grens tussen gewoon werk en vies spel?",
          "options": [
            "Niets terugbrengen naar de stuurgroep",
            "Geen gesprekken vooraf met stuurgroepleden",
            "Geen geruchten of coalities achter iemands rug",
            "Afspraken vooral op papier vastleggen"
          ],
          "answer": "Geen geruchten of coalities achter iemands rug",
          "why": "Gesprekken vooraf zijn open werk; spelletjes achter iemands rug kosten je je geloofwaardigheid."
        },
        {
          "q": "De directeur vraagt in de stuurgroep of iemand bezwaar heeft. Een manager kijkt naar de tafel en knikt. Daarna doet hij niets. Wat is de nuttigste eerste gedachte?",
          "options": [
            "Misschien heeft hij te weinig mensen om het uit te voeren",
            "Misschien durft hij in het openbaar geen nee te zeggen",
            "Misschien weet hij niet dat zijn afdeling aan zet is",
            "Misschien is hij het in een drukke week gewoon vergeten"
          ],
          "answer": "Misschien durft hij in het openbaar geen nee te zeggen",
          "why": "Hij keek weg toen om bezwaar werd gevraagd. Dat past bij iemand die iets op zijn lever heeft, maar het niet voor de groep zegt. Vergeten of te weinig mensen kan ook, maar dat had hij gewoon kunnen zeggen. Vraag onder vier ogen wat hem tegenhoudt."
        },
        {
          "q": "In de stuurgroep zei een manager ja. Daarna vermoed je dat hij het besluit toch stil gaat tegenhouden, zonder nee te zeggen. Welk signaal past daar het best bij?",
          "options": [
            "Hij noemt geen datum, en komt steeds met een nieuwe vraag",
            "Hij zegt in de groep dat hij de planning te krap vindt",
            "Hij wil weten welk werk zijn team ervoor moet laten liggen",
            "Hij zegt de lijst voor vrijdag toe, en levert hem maandag"
          ],
          "answer": "Hij noemt geen datum, en komt steeds met een nieuwe vraag",
          "why": "Zonder datum kan niemand hem erop aanspreken, en met steeds een nieuwe vraag blijft het besluit liggen zonder dat hij nee zegt. Wie hardop bezwaar maakt of vraagt wat er blijft liggen, verbergt niets: daar kun je over praten. Eén keer te laat is nog geen patroon."
        },
        {
          "q": "Iemand knikt in de stuurgroep, maar je vermoedt dat de eigen baas er anders over denkt. Welke vraag aan die persoon helpt het meest?",
          "options": [
            "“Wie moet hier nog meer achter staan?”",
            "“Sta je hier zelf helemaal achter?”",
            "“Waarom zei je dit niet in het overleg?”",
            "“Zal ik het zelf aan je baas vragen?”"
          ],
          "answer": "“Wie moet hier nog meer achter staan?”",
          "why": "Vragen wie er nog meer achter moet staan brengt de echte beslisser in beeld zonder iemand te beschuldigen. Naar de eigen steun vragen levert weer een ja op; de andere twee verwijten iets of gaan om de persoon heen."
        }
      ],
      "practice": [
        {
          "q": "Een manager zegt in de stuurgroep “dat regel ik”, en het blijft daarna liggen. Zet in volgorde wat je doet, vanaf het moment dat hij het zegt.",
          "kind": "order",
          "items": [
            "De toezegging specifiek maken en vastleggen",
            "Onder vier ogen bespreken, met feiten",
            "Als feit terugbrengen naar de stuurgroep"
          ],
          "why": "Eerst maak je de afspraak scherp, dan geef je de ander de kans om te reageren, en pas daarna ga je openbaar naar de stuurgroep."
        },
        {
          "q": "Een afdeling kan een besluit tegenhouden zonder ooit nee te zeggen (een stil veto). Welke signalen wijzen daarop? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Besluiten klinken in het verslag anders dan in de kamer",
            "Een open bezwaar met argumenten",
            "Toezeggingen zonder naam en datum",
            "Een manager die al begint voordat het besluit genomen is",
            "Een afdeling die de resultaten deelt"
          ],
          "answers": [
            "Besluiten klinken in het verslag anders dan in de kamer",
            "Toezeggingen zonder naam en datum"
          ],
          "why": "Een stil veto laat zich zien in vaagheid en verschillende versies van het besluit, niet in open bezwaar of vooruitlopen op de afspraak."
        }
      ],
      "situation": {
        "scene": "Je zit bij een metaalbedrijf. De verkoopdirecteur heeft in de stuurgroep ingestemd met vaste invoegmomenten voor spoedorders, zodat de planning rustiger wordt. Twee weken later zet zijn binnendienst weer dagelijks spoedorders tussendoor. Hij zegt tegen jou: “Klanten gaan voor, dat snap je.”",
        "ask": "Wat doe je?",
        "model": "Ik vraag hem om een half uur onder vier ogen. Ik begin met de feiten: tien spoedorders buiten de vaste momenten in twee weken, en wat dat met de planning deed. Dan: “Wat kost de afspraak jouw afdeling?” Waarschijnlijk vreest hij klanten te verliezen; misschien moet er een uitzondering in voor de drie grootste klanten. Lukt het niet, dan zeg ik dat ik het in de stuurgroep als feit terugbreng, met de vraag of het besluit blijft.",
        "rubric": [
          "Spreekt hem eerst zelf aan, onder vier ogen en met feiten",
          "Zoekt wat het besluit hem kost",
          "Kondigt de route naar de stuurgroep open aan"
        ],
        "pushback": {
          "lines": [
            "“Jij bent een consultant van buiten. Mijn klanten betalen jouw factuur, niet jouw planning.”",
            "“Ik heb ja gezegd tegen het principe, niet tegen elke regel ervan.”"
          ],
          "model": "“Klopt, klanten gaan voor, en daarom wil ik dit met jou oplossen. Die tien spoedorders kostten in twee weken twaalf uur omsteltijd, en daardoor kwamen andere klanten te laat. Als het principe staat maar de regel niet werkt, passen we de regel aan. Welke uitzondering heb je nodig?”",
          "rubric": [
            "Erkent het belang van klanten",
            "Zet de feiten en de gevolgen neer",
            "Nodigt uit de regel aan te passen in plaats van te negeren"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit wat een stil veto is en hoe je ermee omgaat.",
      "terms": [
        {
          "term": "Stil veto",
          "def": "Een besluit tegenhouden door het niet uit te voeren, nadat je er in het overleg mee hebt ingestemd."
        },
        {
          "term": "Overleg na het overleg",
          "def": "Het gesprek op de gang na een vergadering, waar mensen hun echte mening delen."
        },
        {
          "term": "Specifieke toezegging",
          "def": "Een afspraak met wie, wat, voor wanneer en hoe je ziet dat het gebeurd is."
        },
        {
          "term": "Echte beslisser",
          "def": "De persoon wiens oordeel uiteindelijk telt, soms iemand boven of naast degene die aan tafel zit."
        }
      ]
    },
    {
      "id": "pm.stuck.turf",
      "gist": "Afdelingen die botsen sturen elk op hun eigen KPI; escaleer samen een keuze, geen persoon, en pas zo nodig de KPI aan.",
      "title": "Vast tussen twee afdelingen",
      "pre": [
        {
          "q": "Twee afdelingshoofden zijn het al weken oneens over je project, en elk heeft vanuit zijn eigen doelen gelijk. Wat werkt meestal het best?",
          "options": [
            "Een compromis uitwerken waar je zelf achter staat, voor beide hoofden",
            "Kiezen voor de afdeling met de meeste invloed",
            "Blijven bemiddelen tot ze er samen uitkomen",
            "Met beiden de keuze voorleggen aan hun gezamenlijke baas"
          ],
          "answer": "Met beiden de keuze voorleggen aan hun gezamenlijke baas",
          "why": "Een keuze tussen de doelen van twee afdelingen hoort bij wie boven beide staat."
        }
      ],
      "parts": [
        {
          "id": "clash",
          "title": "Twee afdelingen, beide gelijk",
          "teach": [
            "Een lastige vorm van vastzitten: twee afdelingen die allebei gelijk hebben. Planning wil stabiele weken, verkoop wil spoed kunnen aannemen. Onderhoud wil stilstand inplannen, productie wil draaien. Dat is geen karakterprobleem: elk stuurt op zijn eigen KPI, het getal waarop hij wordt afgerekend.\n\nHet gevolg heet suboptimalisatie (local optimisation): elk onderdeel doet het beste voor zichzelf, en het geheel lijdt. Zo’n getal kan mensen aanzetten tot gedrag dat het geheel schaadt: een verkeerde prikkel."
          ],
          "why": [
            "Elke afdeling stuurt op haar eigen getal, en dat getal beloont gedrag dat voor de afdeling goed is. Als de getallen botsen, wint elk deel terwijl het geheel verliest."
          ],
          "simpler": [
            "Denk aan een wasserij waar de wassers beloond worden voor snelheid en de strijkers voor foutloze overhemden. De wassers jakkeren en laten vlekken zitten, de strijkers weigeren elk overhemd met een vlek, en de klant wacht op schone overhemden."
          ],
          "model": {"id": "pm.stuck.turf.clash", "after": 0},
          "ask": [
            "r0"
          ]
        },
        {
          "id": "nowork",
          "title": "Wat niet werkt",
          "teach": [
            "Wat niet werkt: eindeloos bemiddelen, of een compromis dat geen van beiden steunt. Pas ook op voor pendeldiplomatie (shuttle diplomacy): jij die tussen de kamers heen en weer loopt met boodschappen. Dan word jij het probleem, en hoort elk hoofd een gekleurde versie van de ander.\n\nProbeer eerst een gesprek over belangen in plaats van standpunten: wat heeft ieder echt nodig? Lost dat het niet op, dan is het een keuze die boven hen ligt."
          ],
          "why": [
            "Bij pendelen loopt elke boodschap door jouw filter, dus niemand hoort de ander rechtstreeks. Dan groeit het wantrouwen en word jij zelf een partij in het conflict."
          ],
          "simpler": [
            "Denk aan een scheidsrechter die met boodschappen van de ene bankzijde naar de andere loopt. Elke kant hoort een gekleurd verhaal, en de scheidsrechter wordt zelf het probleem."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        },
        {
          "id": "joint",
          "title": "Samen escaleren",
          "teach": [
            "Dan escaleer je samen: beide hoofden gaan met één A4 naar hun gezamenlijke baas, de eerste persoon boven hen allebei. Dat heet gezamenlijk escaleren. Op het A4: beide standpunten in hun eigen woorden, wat elke keuze doet met de doelen van het geheel, en de vraag.\n\nLaat beide hoofden het A4 goedkeuren voordat het naar boven gaat. Dan escaleer je geen persoon, maar een keuze."
          ],
          "why": [
            "Alleen wie boven beide afdelingen staat kan kiezen tussen hun doelen. Als beide hoofden de pagina goedkeuren, gaat het over de keuze en voelt niemand zich verraden."
          ],
          "simpler": [
            "Denk aan buren die het oneens zijn over een heg en samen naar de gemeente gaan met een briefje waarop beide standpunten staan. De gemeente ziet beide kanten, en niemand heeft achter de ander om gehandeld."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 9 bij een netbeheerder, in het project om een gereedheidscheck (readiness check) in te voeren, een controle of een klus echt klaar is om uit te voeren. De sponsor koos een doel: afzeggingen onder 8%, vrijgeven hooguit 2 dagen langer. Toch zit het weer vast.\n\nHet hoofd planning wil dat de planners de check doen; het hoofd uitvoering wil dat de ploegleiders hem doen. Elk zegt: “Bij de ander wordt het niks.” Planning wordt afgerekend op vrijgavetijd, uitvoering op productieve uren van de ploegen. Beiden vallen onder de directeur netbeheer.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Stop met heen en weer lopen; dat is pendeldiplomatie. Voer eerst één gesprek met beide hoofden samen over hun belangen: planning vreest langere vrijgavetijd, uitvoering verloren ploeguren.\n\nKomen ze er niet uit, escaleer dan samen. Eén A4 voor de directeur netbeheer, hun gezamenlijke baas: beide opties in hun eigen woorden, en per optie wat het doet met de gedeelde maatstaf, het percentage afzeggingen, plus vrijgavetijd en ploeguren. Beide hoofden keuren het A4 goed.\n\nZet je advies apart onderaan. Wijs erop dat de KPI’s botsen; misschien moeten beide afdelingen ook op afzeggingen worden afgerekend. Dat besluit ligt bij de directeur."
          },
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "measure",
          "title": "Een gedeelde maatstaf",
          "teach": [
            "Help de keuze met een gedeelde maatstaf, een getal dat boven beide afdelingen staat, zoals leverbetrouwbaarheid naar de klant of kosten per product. Laat met cijfers zien wat elke optie daarmee doet.\n\nVaak is de echte oplossing structureel: de KPI van een afdeling aanpassen, of een gedeeld doel invoeren. Dat kan alleen de gezamenlijke baas. Jij levert het inzicht; de gezamenlijke baas besluit."
          ],
          "why": [
            "Zolang elk hoofd een eigen getal heeft, vergelijkt niemand dezelfde dingen. Een getal boven beide laat zien wat elke optie voor het geheel doet, en een aangepaste KPI haalt de botsing zelf weg."
          ],
          "simpler": [
            "Denk aan een kookwedstrijd waar de ene jury op smaak let en de andere op uiterlijk. Pas met een gedeeld puntensysteem kunnen de juryleden zinvol kiezen."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typische fouten",
          "teach": [
            "Typische fouten: de baas alleen benaderen, zodat een van beiden zich verraden voelt; de keuze zo verpakken dat jouw voorkeur wint; of wachten tot de deadline de keuze maakt.\n\nWaar experts over twisten: geeft een consultant hier advies, of organiseert een consultant alleen het besluit? Een gangbaar midden: geef je advies, maar apart van de opties, zodat die eerlijk vergeleken worden. Een scherpe vraag: “Welk getal willen ze allebei verbeteren?”"
          ],
          "why": [
            "Wat iemand niet heeft gezien en goedgekeurd, voelt als achter de rug om gebeurd. Een verpakte keuze of wachten op de deadline haalt de eerlijke keuze weg, dus wie moet kiezen krijgt geen eerlijk beeld."
          ],
          "simpler": [
            "Denk aan koks in een drukke keuken. Vertelt een kok de chef-kok in het geheim over een ruzie, zonder dat de andere kok het weet, dan voelt die ander zich verraden, ook al klopte het verhaal."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Als het bij mij komt te liggen, wordt het niks. Vraag het hem maar, maar je weet wat hij zegt.”",
      "recall": [
        {
          "q": "De fabriek haalt haar doel: lage kosten, door grote series. Het magazijn haalt zijn doel: weinig voorraad. Er zijn genoeg mensen en machines. Toch krijgen klanten hun bestelling te laat. Wat is de beste verklaring?",
          "options": [
            "De fabriek is te klein voor het aantal bestellingen",
            "De klanten bestellen te laat voor de levertijd",
            "De doelen van de afdelingen werken elkaar tegen",
            "De afdelingen houden zich niet aan hun afspraken"
          ],
          "answer": "De doelen van de afdelingen werken elkaar tegen",
          "why": "Grote series duren lang, en met weinig voorraad ligt er intussen niets klaar voor de klant. Beide afdelingen doen het goed voor hun eigen doel, en samen gaat het mis. Aan hun afspraken houden ze zich juist. Dit heet suboptimalisatie. Kijk ook naar één cijfer voor het geheel, zoals op tijd geleverd."
        },
        {
          "q": "Twee afdelingshoofden worden het niet eens. Je zet beide standpunten op één A4 en legt dat voor aan hun gezamenlijke baas. Waarom keuren beide hoofden het A4 eerst goed?",
          "options": [
            "Omdat de baas het anders niet leest",
            "Omdat dat in de projectopdracht staat",
            "Zodat jij niet degene bent die beslist",
            "Dan gaat het over de keuze, niet over hen"
          ],
          "answer": "Dan gaat het over de keuze, niet over hen",
          "why": "Staat hun standpunt er goed op, dan hoeft geen van beiden zich bij de baas te verdedigen. Die ziet twee kanten en kan kiezen. Leest een van hen het A4 pas bij de baas, dan voelt dat als klikken."
        },
        {
          "q": "Twee afdelingshoofden komen er niet uit en je gaat escaleren. Bij wie leg je een gezamenlijke escalatie neer?",
          "options": [
            "Bij de sponsor van je project, wie dat ook is",
            "Bij de directeur met de meeste invloed",
            "Bij je eigen partner bij het bureau",
            "Bij de eerste persoon boven hen allebei"
          ],
          "answer": "Bij de eerste persoon boven hen allebei",
          "why": "Die gaat over allebei de afdelingen en mag dus kiezen. De directeur met de meeste invloed gaat er misschien niet over, en dan voert een van de twee zijn besluit niet uit."
        },
        {
          "q": "De verkoop wordt beoordeeld op snelle levering, de fabriek op grote series. De twee hoofden kunnen goed met elkaar opschieten. Een afspraak over spoedorders hield twee maanden stand, en nu botsen ze weer. Wat lost dit blijvend op?",
          "options": [
            "De directeur bij een botsing laten beslissen wie voorgaat",
            "Beide hoofden beoordelen op dezelfde maat: op tijd geleverd",
            "De afspraak over spoedorders opnieuw en strenger maken",
            "De twee hoofden wekelijks samen de planning laten maken"
          ],
          "answer": "Beide hoofden beoordelen op dezelfde maat: op tijd geleverd",
          "why": "Zolang ieder op iets anders wordt beoordeeld, trekt dat harder dan een afspraak. Met één maat loont het om elkaar te helpen. Dat kan alleen hun gezamenlijke baas veranderen. Wekelijks samen plannen helpt daarna, en is genoeg als ze alleen te weinig van elkaar weten. Hier is dat het probleem niet."
        },
        {
          "q": "Je loopt dagelijks tussen twee hoofden heen en weer met boodschappen over het project. Wat gaat er vaak mis?",
          "options": [
            "Ze horen een gekleurde versie, en jij wordt het probleem",
            "Beide hoofden krijgen te veel overleg met elkaar",
            "De gezamenlijke baas hoort er pas te laat van",
            "Het project krijgt te veel aandacht van het hogere management"
          ],
          "answer": "Ze horen een gekleurde versie, en jij wordt het probleem",
          "why": "Elke boodschap loopt door jouw filter, dus niemand hoort de ander rechtstreeks en elk beeld wordt gekleurd."
        },
        {
          "q": "Twee afdelingshoofden waren het oneens. Jij zette beide opties eerlijk op één A4 en besprak dat met hun baas. Toch is een van de twee nu boos op jou. Wat ging er waarschijnlijk mis?",
          "options": [
            "Je liet hun het A4 niet eerst zelf lezen",
            "Je zette je eigen advies niet op het A4",
            "Je onderbouwde de opties met cijfers",
            "Je ging niet eerst voor een compromis"
          ],
          "answer": "Je liet hun het A4 niet eerst zelf lezen",
          "why": "Wat iemand niet heeft gezien en goedgekeurd, voelt als achter de rug om, ook als het eerlijk is. Laat dus beiden het A4 lezen en ga er samen mee naar de baas. Een eigen advies erbij had dat niet opgelost. Het mag wel, zolang het los van de opties staat."
        }
      ],
      "practice": [
        {
          "q": "Twee afdelingen ruziën over je project. Lukt het niet om er samen uit te komen, dan moet hun gezamenlijke baas kiezen. Je wilt dat geen van beide hoofden zich overvallen voelt. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Met beide hoofden bespreken wat ze echt nodig hebben",
            "Samen beide standpunten op één A4 zetten",
            "Beide hoofden dat A4 laten goedkeuren",
            "Met het A4 naar de gezamenlijke baas gaan"
          ],
          "why": "Misschien komen ze er in het gesprek al uit, en dan is de baas niet nodig. Lukt dat niet, dan zet je de keuze op papier. Hebben beiden dat papier goedgekeurd, dan kan niemand zeggen dat zijn kant verkeerd is verteld."
        },
        {
          "q": "Twee afdelingen hebben ruzie over je project en de hoofden komen er niet uit. Welke aanpakken maken dat erger? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Beide hoofden je samenvatting laten goedkeuren",
            "Naar hun baas stappen zonder dat de hoofden het weten",
            "Zelf boodschappen heen en weer brengen tussen de hoofden",
            "Samen één cijfer kiezen waarmee je de plannen vergelijkt"
          ],
          "answers": [
            "Naar hun baas stappen zonder dat de hoofden het weten",
            "Zelf boodschappen heen en weer brengen tussen de hoofden"
          ],
          "why": "Horen de hoofden achteraf dat je bij hun baas was, dan vertrouwen ze je niet meer. Breng je boodschappen over, dan horen ze elkaar alleen via jou en gaat er steeds iets verloren. Een samenvatting of cijfer dat beiden kennen, haalt ruzie juist weg."
        }
      ],
      "situation": {
        "scene": "Je zit bij een levensmiddelenfabriek. Inkoop is overgestapt op goedkopere verpakkingsfolie; productie zegt dat die vaker scheurt en de lijnen stilzet. Inkoop wordt afgerekend op de prijs per rol, productie op OEE. Je project om folieverspilling te verminderen staat al vier weken stil. Beide managers vragen jou apart om de ander “even te overtuigen”.",
        "ask": "Wat doe je?",
        "model": "Ik ga niet heen en weer lopen. Ik vraag beide managers om één gesprek samen, over wat ze allebei willen: lage totale kosten per verpakking. Komen we er niet uit, dan stel ik voor samen naar de operationeel directeur te gaan, hun gezamenlijke baas, met één A4: beide folies, wat elk doet met de kosten per verpakking inclusief verspilling en stilstand, en hun goedkeuring erop. Mijn advies zet ik er apart onder.",
        "rubric": [
          "Weigert de rol van boodschapper",
          "Zoekt een gedeelde maatstaf",
          "Stelt een gezamenlijke escalatie voor met één A4"
        ],
        "pushback": {
          "lines": [
            "“Samen naar de operationeel directeur? Dan lijkt het alsof wij het niet kunnen. Kun jij het niet gewoon even regelen?”",
            "“Jij bent toch de expert? Zeg gewoon wie gelijk heeft.”"
          ],
          "model": "“Ik snap dat het als falen voelt, maar het is geen ruzie: jullie hebben allebei gelijk vanuit je eigen doel. De keuze tussen die doelen hoort bij de operationeel directeur. Mijn advies krijgen jullie zeker, op hetzelfde A4, apart van de opties. Zullen we het donderdag samen opstellen?”",
          "rubric": [
            "Erkent de zorg om gezichtsverlies",
            "Legt uit waarom de keuze boven hen ligt",
            "Geeft zijn advies zonder de opties te kleuren, met een concrete stap"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit wat je doet als je project vastzit tussen twee afdelingen.",
      "terms": [
        {
          "term": "Suboptimalisatie",
          "def": "Elk onderdeel doet het beste voor zijn eigen getal, en het geheel lijdt eronder."
        },
        {
          "term": "Pendeldiplomatie",
          "def": "Tussen twee partijen heen en weer lopen met boodschappen; maakt de bemiddelaar vaak zelf deel van het probleem."
        },
        {
          "term": "Gezamenlijk escaleren",
          "def": "Twee partijen leggen samen, met één goedgekeurd A4, een keuze voor aan hun gezamenlijke baas."
        },
        {
          "term": "Gezamenlijke baas",
          "def": "De eerste persoon in de organisatie die boven beide partijen staat en tussen hun doelen kan kiezen."
        },
        {
          "term": "Gedeelde maatstaf",
          "def": "Een getal dat boven beide afdelingen staat, zoals leverbetrouwbaarheid of kosten per product, om opties eerlijk te vergelijken."
        },
        {
          "term": "KPI",
          "def": "Kritieke prestatie-indicator (key performance indicator): het getal waarop een afdeling of persoon wordt afgerekend."
        }
      ]
    },
    {
      "id": "pm.stuck.sponsor",
      "gist": "Een sponsor kan een vastzittend project meestal losmaken door te beslissen, ruimte te maken en rugdekking te geven; vraag concreet, met naam en datum.",
      "title": "Wat je van je sponsor nodig hebt",
      "pre": [
        {
          "q": "Een fabriek gaat op een nieuwe manier werken. De directeur betaalt het project en vraagt hoe hij het best kan helpen. Wat maakt volgens enquêtes het meeste verschil?",
          "options": [
            "Zich vaak laten zien en over de verandering praten",
            "Het budget op tijd goedkeuren, zonder gedoe",
            "Een ervaren projectleider kiezen die zelf beslist",
            "De eindpresentatie geven aan het hele bedrijf"
          ],
          "answer": "Zich vaak laten zien en over de verandering praten",
          "why": "Adviesbureau Prosci vraagt al sinds 1998 aan mensen in verandertrajecten wat succes bepaalt. Een sponsor die zichtbaar meedoet, staat daar meestal bovenaan. Medewerkers zien dan dat het de baas ernst is. Budget en een goede projectleider zijn ook nodig, maar die ziet niemand op de vloer."
        }
      ],
      "parts": [
        {
          "id": "use",
          "title": "Gebruik je sponsor",
          "teach": [
            "De sponsor is de manager die eigenaar is van het project: hij wil het resultaat, heeft het budget en neemt de grote besluiten. Zit een project vast, dan kan de sponsor het meestal los krijgen. Maar alleen als jij vraagt wat je nodig hebt.\n\nJunioren gebruiken hun sponsor te weinig, uit angst lastig te zijn. Een sponsor hoort liever vroeg dan laat dat zijn project vastzit. Zijn rol leg je aan het begin vast: wat hij beslist, wat hij vrijmaakt en hoe vaak jullie praten."
          ],
          "why": [
            "Een sponsor kan een vastgelopen project vaak los krijgen met een besluit, maar weet niet wat je nodig hebt tenzij je het zegt. Wie wacht, laat het probleem groeien terwijl de oplossing binnen handbereik was."
          ],
          "simpler": [
            "Denk aan een bergbeklimmer die merkt dat de route glad wordt en meteen de gids om advies vraagt. De gids helpt graag, maar alleen als er nog tijd is om bij te sturen."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "tasks",
          "title": "Wat een sponsor doet",
          "teach": [
            "Wat een sponsor doet om een project los te krijgen, in drie taken. Beslissen: keuzes maken die het team niet kan maken. Ruimte maken: mensen en uren vrijmaken, andere prioriteiten laten wijken. Rugdekking geven (air cover): het project beschermen tegen tegenwerking en laten zien dat het belangrijk is.\n\nVraag concreet, met naam en datum: niet “meer steun”, maar “zeg jij maandag in het managementteam dat de planners een dag per week vrij zijn?”"
          ],
          "why": [
            "Een sponsor kan drie dingen die het team niet kan: kiezen, middelen vrijmaken en het project beschermen. Een concrete vraag met naam en datum laat de sponsor ja of nee zeggen, waar “meer steun” niets vraagt."
          ],
          "simpler": [
            "Denk aan een regisseur van een toneelstuk. De regisseur kiest welke scène gespeeld wordt, regelt dat acteurs repetitietijd krijgen en neemt het stuk in bescherming als de zaal kritiek heeft."
          ],
          "ask": [
            "r2",
            "r1",
            "c0"
          ]
        },
        {
          "id": "evidence",
          "title": "Zichtbare sponsoring",
          "teach": [
            "Prosci, het bureau voor verandermanagement achter ADKAR (een model voor hoe mensen een verandering doormaken), vraagt sinds 1998 aan grote groepen veranderprofessionals wat succes bepaalt. Actieve en zichtbare sponsoring (active and visible sponsorship) staat in die rapporten meestal op nummer één. Het zijn enquêtes van een commercieel bureau, geen experimenten, maar het beeld is consistent.\n\nZichtbaar betekent: op de vloer komen, in overleggen zelf het doel uitleggen, naar voortgang vragen. Een sponsor die alleen tekent, is niet genoeg."
          ],
          "why": [
            "Een sponsor die zichtbaar meedoet, laat het team en de organisatie zien dat het project telt. Een handtekening alleen doet dat niet. De bevinding komt uit enquêtes, geen experimenten, dus is ze consistent maar geen bewijs."
          ],
          "simpler": [
            "Denk aan een film waarover veel recensenten schrijven dat het acteerwerk sterk is. Het is geen experiment, maar als bijna alle recensies hetzelfde zeggen, neem je het serieus."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "rhythm",
          "title": "Een vast sponsorritme",
          "teach": [
            "Een vast ritme helpt: een sponsorgesprek van twintig minuten, elke twee weken. Drie vragen: wat gaat goed, waar zitten we vast, wat heb ik van jou nodig? Stuur de dag ervoor één alinea, en begin met het besluit dat je vraagt.\n\nLeg vast wat hij toezegt, en kom erop terug."
          ],
          "why": [
            "Een vast ritme maakt vragen gewoon in plaats van een uitzondering. Met één alinea vooraf kan de sponsor zich voorbereiden, en vastleggen wat is toegezegd maakt van een gesprek een afspraak."
          ],
          "simpler": [
            "Denk aan een vaste sessie bij de fysio, kort en met dezelfde vragen: wat gaat goed, wat zit vast, wat heb ik nodig? Door het ritme hoeft niemand te bedenken of het nodig is."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 5 bij een verpakkingsbedrijf. Je project moet de omsteltijd op de drukpersen verkorten. De sponsor is de operationeel directeur. Het hoofd techniek zou twee monteurs vier uur per week vrijmaken, maar storingen gaan steeds voor. De sponsor heb je sinds de kick-off niet gesproken.\n\nJe vraagt twintig minuten en stuurt de dag ervoor één alinea: “Besluit gevraagd: vier monteursuren per week, vast in de planning. Zonder dat halen we de 30% kortere omsteltijd niet voor de zomer.”\n\nIn het gesprek met de sponsor: wat goed gaat (de eerste omstelling van 90 naar 70 minuten), waar het vastzit, wat je vraagt. Hij belt het hoofd techniek terwijl je erbij zit, en zegt: “Laten we dit elke twee weken doen.” Je zet de afspraak dezelfde dag in een mail.",
            "split": "In het gesprek met"
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typische fouten",
          "teach": [
            "Typische fouten: alleen goed nieuws brengen tot het te laat is; vragen om “steun” zonder te zeggen welke; om de sponsor heen werken omdat hij druk is.\n\nWaar experts over twisten: is een afwezige sponsor een reden om het project te pauzeren? Sommigen zeggen ja: zonder sponsor geen project. Anderen zoeken eerst een plaatsvervanger met mandaat. Een scherpe vraag aan je sponsor: “Wat wil jij over drie maanden aan je baas laten zien?”"
          ],
          "why": [
            "Slecht nieuws dat laat komt, laat de sponsor geen ruimte meer om bij te sturen. Vragen om “steun” zonder besluit geeft niets om ja of nee op te zeggen, en omzeilen schaadt het vertrouwen dat je nodig hebt."
          ],
          "simpler": [
            "Denk aan een winkelier die de boekhouder alleen de goede maanden laat zien, tot de jaarcijfers komen. Het slechte nieuws komt dan op het slechtst mogelijke moment."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Ik wil hem er niet mee lastigvallen. Hij heeft het al zo druk.”",
      "recall": [
        {
          "q": "Je plant een sponsorgesprek van 20 minuten, elke twee weken, in een project van 16 weken. Hoeveel minuten sponsortijd vraag je in totaal?",
          "options": [
            "160 minuten",
            "320 minuten",
            "80 minuten",
            "40 minuten"
          ],
          "answer": "160 minuten",
          "hint": "Begin met het aantal gesprekken, niet met de minuten.",
          "why": "16 / 2 = 8 gesprekken; 8 × 20 = 160 minuten, nog geen drie uur over het hele project."
        },
        {
          "q": "Je wilt dat je sponsor iets voor je project doet. Op welke vraag kan hij meteen ja of nee zeggen, zodat je weet waar je aan toe bent?",
          "options": [
            "“Kun je het project de komende weken wat meer steunen?”",
            "“Zeg je maandag in het overleg dat planners één dag per week vrij zijn?”",
            "“Heb je deze maand een keer tijd om bij te praten?”",
            "“Wil je de voortgang van het team de komende tijd goed in de gaten houden?”"
          ],
          "answer": "“Zeg je maandag in het overleg dat planners één dag per week vrij zijn?”",
          "why": "Hier staat in wat hij zegt, waar en wanneer. Op maandag weet je of het gebeurd is. Op “kun je ons meer steunen?” zegt hij makkelijk ja, maar dan weet hij zelf niet wat hij moet doen."
        },
        {
          "q": "In het managementteam noemt een directeur jouw project tijdverspilling. Je sponsor geeft je rugdekking. Wat doet hij dan?",
          "hint": "De term komt uit het leger. Bedenk wat het team niet voor zichzelf kan doen.",
          "options": [
            "Het budget van het project verhogen",
            "De planning van je team wekelijks controleren",
            "Zeggen dat het project telt en doorgaat",
            "Jou als projectleider beoordelen op resultaat"
          ],
          "answer": "Zeggen dat het project telt en doorgaat",
          "why": "Als anderen het project aanvallen of mensen weghalen, komt de sponsor ervoor op. Hij heeft daar het gezag voor, en jij als projectleider vaak niet. De planning bewaken kun je zelf."
        },
        {
          "q": "Adviesbureau Prosci vraagt al jaren aan bedrijven hoe hun veranderingen gingen. Steeds blijkt: met een actieve sponsor lukt het vaker. Hoe sterk is dat bewijs?",
          "options": [
            "Sterk: het is met proeven aangetoond, dus de sponsor is de oorzaak",
            "Redelijk: het beeld is steeds hetzelfde, maar het blijven enquêtes",
            "Zwak: het gaat om de ervaring van maar een paar sponsors",
            "Heel sterk: onafhankelijke onderzoekers hebben het bevestigd"
          ],
          "answer": "Redelijk: het beeld is steeds hetzelfde, maar het blijven enquêtes",
          "why": "Mensen vertellen achteraf hoe het ging. Misschien noemen ze de sponsor actief juist omdat het project goed afliep. Ook verkoopt Prosci zelf advies over veranderen. Gebruik het dus als goede aanwijzing, niet als bewijs."
        },
        {
          "q": "Je project staat stil, omdat twee afdelingen elk iets anders willen. Alleen de sponsor kan kiezen, maar hij heeft het druk. Wat doe je?",
          "options": [
            "Met de twee afdelingen een tussenweg zoeken die allebei iets geeft",
            "De keuze op de agenda van de volgende stuurgroep zetten",
            "De sponsor in de weekrapportage laten zien dat het stilstaat",
            "De sponsor nu vragen wat hij kiest, en voor wanneer"
          ],
          "answer": "De sponsor nu vragen wat hij kiest, en voor wanneer",
          "why": "Een drukke sponsor heeft het meest aan één duidelijke vraag met een datum: daar kan hij in twee minuten op antwoorden. Een regel in een rapport leest hij misschien niet, en tot de stuurgroep sta je stil. Een tussenweg helpt niet, want de afdelingen mogen dit niet beslissen."
        },
        {
          "q": "Je project loopt niet goed. Je wilt dat de sponsor, de manager die het project steunt en betaalt, je op tijd kan helpen. Wat moet je dan juist niet doen?",
          "options": [
            "Opschrijven wat de sponsor toezegt en er later op terugkomen",
            "Een dag vooraf een alinea sturen met het besluit dat je wilt vragen",
            "Vragen om een besluit met naam en datum erbij",
            "Het slechte nieuws bewaren tot er bijna niets meer te kiezen valt"
          ],
          "answer": "Het slechte nieuws bewaren tot er bijna niets meer te kiezen valt",
          "why": "Vroeg in het project kan de sponsor nog mensen vrijmaken of het doel kleiner maken. Later kan dat niet meer. Hoort hij het pas dan, dan vraagt hij zich ook af wat je nog meer hebt verzwegen."
        }
      ],
      "practice": [
        {
          "q": "Een sponsor, de manager achter een project, kan op drie manieren helpen. Koppel elke situatie aan wat de sponsor daar doet.",
          "kind": "match",
          "pairs": [
            [
              "Het team kan het niet eens worden over welke leverancier het wordt",
              "Een keuze maken die het team niet kan maken"
            ],
            [
              "Aan een afdelingshoofd wordt gevraagd operators uit te lenen voor de pilot",
              "Zorgen dat mensen tijd krijgen voor het project"
            ],
            [
              "Een directeur bekritiseert het project en de sponsor antwoordt dat het bij de strategie hoort",
              "Het project verdedigen tegenover anderen"
            ]
          ],
          "why": "Vraag je sponsor om wat jij zelf niet kunt. Jij kunt geen knoop doorhakken tussen teamleden met evenveel te zeggen, geen mensen van een andere afdeling lenen en een directeur niet tegenspreken. Hij kan dat wel."
        },
        {
          "q": "Je hebt twintig minuten met je drukke sponsor en je wilt een besluit van hem dat ook echt wordt uitgevoerd. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Een dag vooraf mailen welk besluit je nodig hebt",
            "Bespreken wat goed gaat, waar het vastzit en wat je nodig hebt",
            "Opschrijven wat de sponsor toezegt",
            "Een week later vragen of het gelukt is"
          ],
          "why": "Weet hij vooraf wat je vraagt, dan kan hij in het gesprek beslissen. Schrijf je zijn toezegging op, dan onthouden jullie hetzelfde. En vraag je er later naar, dan merkt hij dat het project erop wacht."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder, week 6. Je sponsor, de regiomanager, heeft twee stuurgroepen afgezegd. Het project wacht op zijn besluit over welke wijk de pilot krijgt. Zijn secretaresse zegt: “Hij zit tot eind van de maand vol.”",
        "ask": "Wat doe je?",
        "model": "Ik vraag de secretaresse om tien minuten deze week, telefonisch mag ook, en stuur hem vooraf één alinea: “Besluit gevraagd: pilotwijk A of B. Mijn advies: A, daar zijn de meeste klussen. Zonder besluit voor vrijdag schuift de pilot twee weken.” Lukt dat niet, dan vraag ik wie namens hem mag beslissen. En ik stel een vast sponsorgesprek van twintig minuten om de twee weken voor.",
        "rubric": [
          "Maakt het hem makkelijk: kort, met het gevraagde besluit en een advies",
          "Noemt het gevolg van uitstel",
          "Regelt een plaatsvervanger of een vast ritme"
        ],
        "pushback": {
          "lines": [
            "“Ik heb jou ingehuurd om dit soort dingen op te lossen, niet om mij erbij te halen.”",
            "“Kies jij gewoon een wijk. Ik vertrouw je wel.”"
          ],
          "model": "“Dank voor het vertrouwen. Alles wat binnen het project kan, regel ik. Maar de pilotwijk raakt twee teamleiders die onder jou vallen, en als ik kies, gaat de andere wijk ertegenin. Eén zin van jou voorkomt dat. Mijn advies is A; mag ik zeggen dat jij dat besloten hebt?”",
          "rubric": [
            "Erkent zijn wens het niet zelf te doen",
            "Legt uit waarom dit besluit bij hem hoort",
            "Maakt het besluit zo klein mogelijk"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit wat je van een sponsor vraagt als je project vastzit.",
      "terms": [
        {
          "term": "Sponsor",
          "def": "De manager die eigenaar is van het project: wil het resultaat, heeft het budget en neemt de grote besluiten."
        },
        {
          "term": "Rugdekking",
          "def": "De sponsor beschermt het project tegen tegenwerking en laat zichtbaar zien dat het belangrijk is."
        },
        {
          "term": "Actieve en zichtbare sponsoring",
          "def": "Een sponsor die meedoet, op de vloer komt en zelf het doel uitlegt; in Prosci-enquêtes de belangrijkste succesfactor."
        },
        {
          "term": "Sponsorgesprek",
          "def": "Een kort, vast gesprek met de sponsor, bijvoorbeeld twintig minuten om de twee weken: wat gaat goed, waar zit het vast, wat is nodig."
        }
      ]
    },
    {
      "id": "pm.stuck.smallwins",
      "gist": "Een nieuw plan alleen brengt de energie niet terug; een klein, zichtbaar succes wel, want vooruitgang merken in betekenisvol werk telt het sterkst.",
      "title": "Weer in beweging: kleine successen",
      "pre": [
        {
          "lintOk": "Een bonus is wat veel managers noemen om energie terug te geven; het onderzoek wijst op merkbare vooruitgang.",
          "q": "Een team zit al weken vast en is moe. Wat geeft volgens het onderzoek van Teresa Amabile de meeste energie terug?",
          "options": [
            "Een teamuitje na het halen van de volgende mijlpaal",
            "Merken dat je vooruitgaat, ook in kleine stappen",
            "Een bonus bij het halen van het eindresultaat",
            "Een nieuwe, ervaren projectleider erbij halen"
          ],
          "answer": "Merken dat je vooruitgaat, ook in kleine stappen",
          "why": "Zij liet mensen elke dag opschrijven hoe hun werk ging. Op goede dagen waren ze meestal een stukje verder gekomen met iets wat ze belangrijk vonden. Een uitje of bonus komt pas later, terwijl een kleine stap vandaag al kan."
        }
      ],
      "parts": [
        {
          "id": "energy",
          "title": "Waarom een plan niet genoeg is",
          "teach": [
            "Een vastgelopen project verliest energie: mensen komen niet meer naar overleggen, acties worden klein gemaakt of vergeten. Een nieuw plan alleen brengt die energie niet terug. Wat wel helpt: snel iets zichtbaars bereiken.\n\nTeresa Amabile van Harvard Business School en psycholoog Steven Kramer lieten 238 mensen uit 26 projectteams in zeven bedrijven dagelijks een dagboek bijhouden, bijna 12.000 dagboekverslagen in totaal (The Progress Principle, 2011)."
          ],
          "why": [
            "Mensen krijgen energie van merken dat werk vordert, niet van een belofte dat het gaat vorderen. Een nieuw plan belooft alleen; een zichtbare stap laat het zien en geeft zo weer reden om mee te doen."
          ],
          "simpler": [
            "Denk aan iemand die een grote trui breit. Een nieuw patroon motiveert niet, maar het stuk mouw dat af is wel. Wat je ziet groeien, geeft zin om door te gaan."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "principle",
          "title": "Het vooruitgangsprincipe",
          "teach": [
            "Hun conclusie, het vooruitgangsprincipe (progress principle): van alles wat een werkdag goed maakt, is vooruitgang merken in betekenisvol werk het sterkst, ook als de stap klein is. Een tegenslag (setback) weegt volgens hen zwaarder dan een even groot succes.\n\nEen klein succes (small win) is een concrete, zichtbare stap die mensen zelf als vooruitgang zien: een omstelling die echt korter is, een bord dat werkt, een week zonder afzegging."
          ],
          "why": [
            "Vooruitgang in betekenisvol werk wordt als beloning ervaren en geeft energie. Omdat een tegenslag het gevoel harder raakt dan een stap het versterkt, moet je kleine stappen zichtbaar maken en tegenslagen beperken."
          ],
          "simpler": [
            "Denk aan een bordspel waarin je punten ziet stijgen. Zelfs kleine punten maken de avond leuker, maar een verlies drukt de stemming meer dan een punt de stemming verbetert."
          ],
          "model": {"id": "pm.stuck.smallwins.principle", "after": 0},
          "ask": [
            "r0"
          ]
        },
        {
          "id": "plan",
          "title": "Zo plan je een klein succes",
          "teach": [
            "Zo plan je ze. Maak de volgende stap zo klein dat hij binnen één à twee weken lukt. Kies iets wat de mensen zelf belangrijk vinden, niet alleen de sponsor. En maak het zichtbaar: op het bord, in de dagstart, in het weekbericht.\n\nHet is hetzelfde idee als een quick win, een snel zichtbaar resultaat, nu om een team dat het geloof kwijt is weer op gang te krijgen. Kies het dus voor het team, niet om de stuurgroep te imponeren."
          ],
          "why": [
            "Een stap waar mensen zelf achter staan en die snel lukt, geeft direct vooruitgang die ze voelen. Zichtbaar maken zorgt dat ook de twijfelaars het zien en terugkomen."
          ],
          "simpler": [
            "Denk aan een grote legpuzzel waar niemand meer aan wil beginnen. Je legt de hoeken, een klein stuk dat snel lukt, en laat het op tafel zien. Dan komen anderen erbij zitten."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 9 bij een levensmiddelenfabriek. Je project om de verspilling van folie te verminderen ligt al vier weken stil na een conflict over de aanpak. Nog maar drie van de zeven teamleden komen naar het weekoverleg.\n\nJe kiest één kleine stap: de folierol op lijn 2 wisselen met een vaste instelkaart, twee weken lang, alleen in de dagploeg. De operators hadden zelf om zo’n kaart gevraagd. Je lost meteen één obstakel op: het meetlint dat steeds kwijt was, hangt nu aan de machine.\n\nNa twee weken met de instelkaart: de verspilling bij een rolwissel is gedaald van 14 naar 9 meter. Je zet het op het bord bij de lijn, en de operator die de kaart maakte, vertelt het in het weekoverleg. De week erna zitten er zes mensen.",
            "split": "Na twee weken met"
          },
          "ask": [
            "r2",
            "r1",
            "c0"
          ]
        },
        {
          "id": "obstacles",
          "title": "Haal obstakels weg",
          "teach": [
            "Haal ook de obstakels weg die mensen elke dag tegenhouden. Amabile en Kramer noemen wat het werk helpt een katalysator (catalyst): duidelijke doelen, tijd, hulp, middelen. Een monteur die drie keer per week op een sleutel wacht, krijgt meer energie van die sleutel dan van een toespraak.\n\nVraag in de stand-up, het korte dagelijkse overleg: “Wat hield je gisteren tegen?” en los er dezelfde dag één op."
          ],
          "why": [
            "Wat het werk elke dag hindert, kost meer energie dan een toespraak kan teruggeven. Een obstakel dat verdwijnt voel je meteen, en dat is vooruitgang die mensen zelf herkennen."
          ],
          "simpler": [
            "Denk aan een wielrenner met een lekke band bij elke rit. Een betere band geeft meer energie dan een peptalk van het team."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "pitfalls",
          "title": "Valkuilen",
          "teach": [
            "Valkuilen: een klein succes groter maken dan het is, want mensen prikken daar doorheen; alleen makkelijke dingen doen die het doel niet dichterbij brengen; vieren zonder de volgende stap.\n\nWaar experts over twisten: het onderzoek ging over teams in creatief kenniswerk. Of het even sterk geldt voor ploegen op de werkvloer, is minder onderzocht. Een scherpe vraag: “Wat kunnen we deze week afmaken dat iedereen ziet?”"
          ],
          "why": [
            "Mensen prikken door een opgeblazen succes heen, en dan telt een echt succes minder. Makkelijke dingen die het doel niet naderen, geven schijnvooruitgang die bij de eerste test verdwijnt."
          ],
          "simpler": [
            "Denk aan iemand die een kleine overwinning aan het hele dorp vertelt alsof het een wereldrecord is. Mensen prikken erdoorheen en geloven het volgende bericht minder."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Wat heeft het voor zin? Er verandert hier toch nooit iets.”",
      "recall": [
        {
          "q": "Amabile en Kramer lieten mensen elke dag opschrijven hoe hun werk ging en hoe ze zich voelden. Ze vergeleken een stap vooruit met een tegenslag die even groot was. Wat deed de tegenslag met de stemming?",
          "options": [
            "Even veel als de stap vooruit",
            "Meer dan de stap vooruit",
            "Minder dan de stap vooruit",
            "Per persoon iets anders"
          ],
          "answer": "Meer dan de stap vooruit",
          "why": "Een slechte dag blijft langer hangen dan een goede. Eén klein succes maakt een tegenslag dus niet goed. Daarom helpt het een team het meest als je ook de dingen weghaalt die steeds tegenzitten."
        },
        {
          "q": "De verspilling bij een rolwissel daalt van 16 naar 10 meter folie. De lijn wisselt 25 rollen per week. Hoeveel meter folie per week bespaart dat?",
          "options": [
            "250 meter",
            "400 meter",
            "6 meter",
            "150 meter"
          ],
          "answer": "150 meter",
          "hint": "Begin bij wat er op één rol verandert en reken dan door naar een week.",
          "why": "16 − 10 = 6 meter per rol; 6 × 25 = 150 meter per week."
        },
        {
          "q": "Een team zit al twee maanden vast en gelooft niet meer in het project. Je kiest samen een eerste stap om weer op gang te komen. Welke stap werkt het best?",
          "options": [
            "Een grote stap, waar de stuurgroep van onder de indruk is",
            "Een heel makkelijke stap, die zeker niet mislukt",
            "Een kleine stap, snel klaar, die het team belangrijk vindt",
            "Een stap die de sponsor graag als eerste wil zien"
          ],
          "answer": "Een kleine stap, snel klaar, die het team belangrijk vindt",
          "why": "Dan merkt het team binnen een paar dagen dat er iets beter gaat, en dat geeft zin in de volgende stap. Een stap die alleen de sponsor mooi vindt, doet dat niet. Is hij te makkelijk, dan voelt niemand vooruitgang."
        },
        {
          "q": "Een monteur moet drie keer per week wachten op gereedschap. Jij zorgt dat het voortaan klaarligt. Amabile en Kramer hebben een woord voor alles wat het werk zelf makkelijker maakt, zoals hulp, tijd en spullen. Welk woord is dat?",
          "options": [
            "Een quick win",
            "Een stap vooruit",
            "Een mijlpaal",
            "Een katalysator"
          ],
          "answer": "Een katalysator",
          "why": "In de scheikunde maakt een katalysator een reactie sneller. Zo is het hier ook: je doet het werk niet zelf, maar het gaat vlotter. De monteur merkt dat elke dag, en dat geeft meer energie dan een compliment."
        },
        {
          "q": "Een vastgelopen team krijgt een nieuw plan. Waarom brengt dat alleen de energie meestal niet terug?",
          "options": [
            "Mensen lezen een nieuw plan meestal niet door",
            "Het plan is meestal te gedetailleerd voor het team",
            "Het geeft nog geen vooruitgang die mensen zien",
            "Het kost het team extra werk om het te leren"
          ],
          "answer": "Het geeft nog geen vooruitgang die mensen zien",
          "why": "Energie komt van merken dat het werk vordert. Een plan belooft dat alleen, terwijl een zichtbare stap het laat zien."
        },
        {
          "q": "Een vastgelopen team heeft eindelijk één formulier vereenvoudigd. Je wilt dat dit succes het team vooruithelpt. Wat kun je beter niet doen?",
          "options": [
            "De stuurgroep vertellen dat het project weer loopt",
            "Het op het bord laten zien voor het hele team",
            "De mensen noemen die het formulier hebben gemaakt",
            "Het vieren en dan meteen de volgende stap bepalen"
          ],
          "answer": "De stuurgroep vertellen dat het project weer loopt",
          "why": "Met één formulier loopt het project nog niet, en dat weet het team ook. Een opgeblazen succes valt door de mand, en daarna geloven mensen ook een echt succes minder. Laat het gewoon zien, noem wie het deed en kies de volgende stap."
        }
      ],
      "practice": [
        {
          "q": "Een projectteam zit al weken vast en is moe. Het heeft kleine successen nodig: iets waaraan de mensen zelf merken dat hun werk vooruitgaat. Wat is zo’n succes? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een week waarin geen enkele klus werd afgezegd",
            "Een obstakel weghalen waar mensen elke dag last van hadden",
            "Een stuurgroep die tevreden is over je presentatie",
            "Een stap die het team zelf belangrijk vond"
          ],
          "answers": [
            "Een week waarin geen enkele klus werd afgezegd",
            "Een obstakel weghalen waar mensen elke dag last van hadden",
            "Een stap die het team zelf belangrijk vond"
          ],
          "why": "Hier merken de mensen zelf dat hun werk beter gaat. Een tevreden stuurgroep is prettig voor jou, maar maakt de dag van het team niet makkelijker."
        },
        {
          "q": "Je team is moe van een project dat niet opschiet. Elke ochtend sta je kort met het team bij het bord. Je wilt laten zien dat er iets verandert. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Vragen wat hen gisteren ophield",
            "Eén van die dingen dezelfde dag oplossen",
            "Op het bord schrijven wat er is opgelost"
          ],
          "why": "Alleen het team weet waar het last van heeft, dus begin met vragen. Los er één snel op, want dan merken mensen dat het zin had om het te zeggen. Staat het daarna op het bord, dan ziet ook de rest dat er iets gebeurt."
        }
      ],
      "situation": {
        "scene": "Je zit bij een kabelfabrikant. Na een mislukte proef met een nieuwe planning is het team cynisch: “Wéér een project.” De sponsor wil meteen een nieuw, groter plan voor de hele fabriek.",
        "ask": "Wat stel je voor?",
        "model": "“Een groot plan is nu te vroeg; het team gelooft er niet meer in. Ik stel voor dat we eerst twee weken één kleine stap zetten die de planners zelf willen: een vaste volgorde van kabeldiktes op extrusielijn 1, waar ze om vroegen. We meten de omsteltijd, maken het resultaat zichtbaar bij de lijn, en de planners presenteren het. Daarna bouwen we het grotere plan, met hen.”",
        "rubric": [
          "Kiest een kleine, snelle stap boven een groot plan",
          "Laat het team kiezen en het resultaat zelf brengen",
          "Maakt vooruitgang zichtbaar en bouwt erop verder"
        ],
        "pushback": {
          "lines": [
            "“Twee weken voor één lijn? We lopen al achter. Ik wil een plan voor de hele fabriek.”",
            "“Kleine stapjes zijn leuk, maar de directie wil grote resultaten.”"
          ],
          "model": "“Dat plan komt, binnen vier weken. Maar een groot plan met een cynisch team loopt weer vast, en dan verliezen we meer. Twee weken op lijn 1 geven ons een echt resultaat en planners die het zelf verkopen. Dat is het sterkste begin van een fabrieksbreed plan. Mag ik het je over twee weken laten zien?”",
          "rubric": [
            "Erkent de achterstand en de wens van de directie",
            "Legt uit waarom een klein succes het grote plan versnelt",
            "Belooft het grotere plan met een datum"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom een klein succes een vastgelopen team meer helpt dan een nieuw plan.",
      "terms": [
        {
          "term": "Vooruitgangsprincipe",
          "def": "Amabile en Kramers bevinding dat vooruitgang merken in betekenisvol werk het sterkst bijdraagt aan een goede werkdag."
        },
        {
          "term": "Tegenslag",
          "def": "Een stap terug in het werk; weegt volgens Amabile en Kramer zwaarder dan een even groot succes."
        },
        {
          "term": "Klein succes",
          "def": "Een concrete, zichtbare stap die het team zelf als vooruitgang ziet, haalbaar binnen een of twee weken."
        },
        {
          "term": "Katalysator",
          "def": "Wat het werk direct helpt, zoals duidelijke doelen, tijd, hulp en middelen."
        },
        {
          "term": "Stand-up",
          "def": "Een kort overleg, vaak dagelijks en staand: wat is gedaan, wat komt nu, wat zit in de weg."
        }
      ]
    },
    {
      "id": "pm.stuck.reset",
      "gist": "Ligt het doel buiten bereik, dan is hopen het in te halen de duurste keuze; stop, analyseer op één A4 en maak een nieuwe afspraak.",
      "title": "Een vastgelopen project herstarten",
      "pre": [
        {
          "lintOk": "Het besluit uitstellen is wat in herstartgesprekken echt gebeurt; dat de les dat niet als succes ziet, is de kennis hier.",
          "q": "Welke uitkomst van een herstartgesprek, een eerlijk gesprek met de sponsor over een vastgelopen project, kan een succes zijn?",
          "options": [
            "Het project stoppen",
            "Het project met het oorspronkelijke plan voortzetten",
            "Een latere einddatum bij dezelfde afspraken",
            "Het besluit een kwartaal uitstellen"
          ],
          "answer": "Het project stoppen",
          "why": "Een project stoppen dat niet kan leveren maakt mensen en geld vrij; doorgaan verspilt allebei."
        }
      ],
      "parts": [
        {
          "id": "drift",
          "title": "Projecten drijven af",
          "teach": [
            "Projecten mislukken zelden plotseling; ze drijven af. Halverwege, met het doel duidelijk buiten bereik, is hopen het nog in te halen de meest gemaakte en duurste keuze.\n\nDeels is dat de valkuil van verzonken kosten: wat al is uitgegeven voelt als reden om door te gaan, terwijl alleen toekomstige kosten en baten zouden moeten tellen. Een herstart betekent stoppen om eerlijk te kijken en een nieuwe afspraak maken."
          ],
          "why": [
            "Wie hoopt dat het wel goed komt, stelt de keuze uit terwijl elke week de opties kleiner worden. Doorgaan om wat al is uitgegeven maakt dat nog erger, omdat het verleden de keuze gaat bepalen."
          ],
          "simpler": [
            "Denk aan een boot die langzaam afdrijft. Elk moment wordt de weg terug langer, en hopen dat de wind draait kost meer dan nu de motor starten."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "analysis",
          "title": "De eerlijke analyse",
          "teach": [
            "De eerlijke analyse, op één A4. Plan tegenover werkelijkheid op doel, scope, tijd, mensen en resultaten. Dan de oorzaken, met de vier soorten vastzitten: doel, weg, mensen, capaciteit.\n\nCheck de RAG-status, de kleur rood, oranje of groen in het statusrapport. Blijft die wekenlang groen terwijl het doel wegglijdt, dan is het een “watermeloen”: groen van buiten, rood van binnen. Oranje dat nooit rood wordt, is dezelfde valkuil. Benoem je eigen aandeel: “Ik had het capaciteitsprobleem in week 4 moeten escaleren.”"
          ],
          "why": [
            "Een eerlijk beeld begint bij de werkelijkheid naast het plan. Als je ook je eigen aandeel noemt, vertrouwt de sponsor je kijk op de rest. Een status die groen blijft terwijl het doel wegglijdt, verbergt het probleem."
          ],
          "simpler": [
            "Denk aan een kamer die koud aanvoelt terwijl de thermostaat zegt dat het warm is. De meter en de kamer vertellen een ander verhaal, en wie alleen de meter leest, blijft koud zitten."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "talk",
          "title": "Het gesprek met de sponsor",
          "teach": [
            "Praat eerst met je eigen manager. Vraag dan de sponsor om 45 minuten.\n\nOpen ronduit: “Ik wil eerlijk tegen je zijn: zoals het nu is opgezet, haalt dit project zijn doel niet. Dit zie ik, dit denk ik dat de oorzaak is, en dit zijn drie opties.” De opties zijn meestal: stoppen en overdragen wat werkt; de scope verkleinen en het goed afmaken; opnieuw plannen onder nieuwe voorwaarden."
          ],
          "why": [
            "Je manager mag niet verrast worden en kan helpen voorbereiden. Door opties met een advies voor te leggen, kiest de sponsor in plaats van dat je een besluit krijgt opgelegd."
          ],
          "simpler": [
            "Denk aan een boer die aan de keukentafel tegen het gezin zegt: “Zo redden we het niet. Dit zie ik, dit denk ik, laten we samen kiezen hoe we verder gaan.” Wees eerlijk en geef dan opties."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 14 van 20 bij een netbeheerder. Doel: de tijd van klusaanvraag tot vrijgave (release), het moment dat een klus aan een ploeg wordt overgedragen, halveren in drie regio’s.\n\nWerkelijkheid: de pilot draait in één regio; de vrijgavetijd is 10% korter; de sponsor was bij één van de vier stuurgroepen; twee belangrijke planners vertrokken in maand twee en zijn niet vervangen. Het team rapporteert nog steeds oranje: risico, maar niet mislukt.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Schrijf het eerlijke A4: plan tegenover werkelijkheid, en de oorzaken. Vooral capaciteit (twee planners weg) en mensen (een afwezige sponsor). Benoem je eigen aandeel: je had het vertrek van de planners in maand twee moeten aankaarten.\n\nPraat met je manager. Vraag dan de sponsor om 45 minuten: “Zoals het nu is opgezet, haalt dit project zijn doel niet.”\n\nDrie opties. A: stoppen en overdragen wat in de pilotregio werkt. B: terug naar de pilotregio, 40% korter als doel, in zes weken goed afronden. C: alle drie de regio’s met twee extra planners en de sponsor bij elke stuurgroep, einddatum tien weken later.\n\nAdviseer B, tenzij de sponsor zich echt aan C verbindt. Leg de nieuwe afspraak vast, met een ijkmoment."
          },
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "contract",
          "title": "Opnieuw contracteren",
          "teach": [
            "Opnieuw contracteren is de nieuwe afspraak op papier zetten: een nieuwe doelzin, scope, einddatum, rollen, en waar de sponsor zich aan verbindt, zoals bij elke stuurgroep zijn of twee planners vrijmaken.\n\nVoeg een ijkmoment toe, een afgesproken moment en criterium: “Als we in week 20 niet op X zitten, stoppen we.” Een herstart die alleen datums verschuift, mislukt een tweede keer."
          ],
          "why": [
            "Een herstart die alleen datums verschuift, behoudt de voorwaarden die het project lieten vastlopen. Nieuwe afspraken over doel, scope, rollen en de sponsor, plus een toetsmoment, veranderen wat het project werkelijk aandrijft."
          ],
          "simpler": [
            "Denk aan een scheepsverbouwing die is uitgelopen. De werf en de eigenaar leggen een nieuwe datum, nieuwe taken, een budget en een beslismoment over doorgaan op papier vast. Alleen de datum opschuiven helpt niet."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "uncomfortable",
          "title": "Het voelt ongemakkelijk",
          "teach": [
            "Het voelt ongemakkelijk, misschien zelfs beschamend. Doe het toch. Sponsors kunnen opgelucht zijn: soms voelden zij het ook, en zei niemand het.\n\nWaar experts over twisten: hoort bij een herstart een nieuwe projectleider? Sommigen zeggen dat een nieuw gezicht de herstart geloofwaardig maakt; anderen dat de leider die het probleem eerlijk benoemt juist vertrouwen heeft verdiend. Een scherpe vraag: “Met wat we nu weten, zouden we dit project vandaag starten?”"
          ],
          "why": [
            "Schaamte laat mensen wachten, en wachten kost opties en geld. Wie het gesprek aangaat, ontdekt soms dat de ander het ook voelde en blij is dat iemand het zegt."
          ],
          "simpler": [
            "Denk aan een trein die tussen de stations stilstaat. Iedereen vraagt zich af wat er aan de hand is, maar niemand vraagt het. Als een reiziger het eindelijk doet, zijn de anderen blij dat iemand het zei."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We lopen wat achter, maar als iedereen de laatste weken even doorpakt, halen we het nog.”",
      "recall": [
        {
          "q": "In een herstartgesprek benoem je ook je eigen aandeel in de eerlijke analyse. Waarom?",
          "options": [
            "Dan kan de sponsor het je later niet meer verwijten",
            "Het maakt de rest van de analyse geloofwaardig",
            "Het houdt de mensen in je team buiten de analyse",
            "Het maakt het slechte nieuws voor de sponsor minder hard"
          ],
          "answer": "Het maakt de rest van de analyse geloofwaardig",
          "why": "Zeg je bijvoorbeeld dat je zelf te laat aan de bel trok, dan ziet de sponsor dat je niet alleen naar anderen wijst. Dan gelooft hij ook de rest eerder. Het nieuws wordt er niet minder erg door."
        },
        {
          "q": "Je moet de sponsor vertellen dat het project niet te redden is zoals het loopt. Met wie praat je daarvóór?",
          "options": [
            "Met je projectteam",
            "Met de stuurgroepleden",
            "Met je eigen manager",
            "Met niemand, hij hoort het eerst"
          ],
          "answer": "Met je eigen manager",
          "why": "Je bureau mag niet verrast worden, en je manager kan je helpen voorbereiden. Hoort het team of de stuurgroep het eerder, dan kan het de sponsor bereiken voordat jij er bent."
        },
        {
          "q": "Je project liep vast. In een eerlijk gesprek besluit de sponsor dat jullie opnieuw beginnen. Je zet de nieuwe afspraak op papier. Wat hoort daar in elk geval in?",
          "options": [
            "Wat het project nu oplevert, wanneer, en wat ieder daarvoor doet, ook de sponsor",
            "Een nieuwe einddatum, waarbij de rest van het plan hetzelfde blijft als eerst",
            "Een excuusbrief aan de sponsor, getekend door jou en door je leidinggevende",
            "Een belofte van het team om in de laatste weken van het project harder te werken"
          ],
          "answer": "Wat het project nu oplevert, wanneer, en wat ieder daarvoor doet, ook de sponsor",
          "why": "Met hetzelfde plan loop je weer op hetzelfde vast, ook met een latere datum. Er moet dus iets anders worden: minder werk, meer mensen of snellere besluiten. Zet erbij wanneer jullie samen kijken of het nu wel lukt."
        },
        {
          "q": "Halverwege je project zie je dat jullie het doel niet meer gaan halen. Projectleiders maken dan vaak een keuze die makkelijk voelt, maar later het meeste kost. Welke is dat?",
          "options": [
            "Het project meteen stoppen en het werk overdragen",
            "Het project kleiner maken en het belangrijkste houden",
            "De sponsor om extra mensen en uren vragen",
            "Doorwerken volgens plan, en kijken of het nog bijtrekt"
          ],
          "answer": "Doorwerken volgens plan, en kijken of het nog bijtrekt",
          "why": "Zo hoef je geen moeilijk gesprek te voeren, en daarom gebeurt het vaak. Maar ondertussen gaan de tijd en het geld op. Om hulp vragen voelt minder prettig, maar dan weet de sponsor het tenminste. Hij kan dan nog kiezen: kleiner maken, hulp geven of stoppen."
        },
        {
          "q": "Het statusrapport van je project staat al weken op groen. Intussen is de opleverdatum drie keer opgeschoven. Wat doe je eerst?",
          "options": [
            "De nieuwe datum als plan nemen, dan klopt groen weer",
            "Uitzoeken waarom de datum schuift, en dat eerlijk melden",
            "De kleur op rood zetten, zodat iedereen het probleem ziet",
            "De datum ruimer kiezen, zodat hij niet nog eens schuift"
          ],
          "answer": "Uitzoeken waarom de datum schuift, en dat eerlijk melden",
          "why": "Blijft het rapport groen terwijl het doel wegglijdt, dan heb je een watermeloen: groen van buiten, rood van binnen. Rood is eerlijker, maar zonder oorzaak weet niemand wat er moet gebeuren. En een nieuwe of ruimere datum verandert het rapport, niet het probleem."
        },
        {
          "q": "Je project haalt zijn doel niet meer. Je stelt het gesprek met de sponsor uit, omdat je je schaamt. Over twee weken bestelt hij de machines voor de volgende fase. Wat is het sterkste argument om nu te praten?",
          "options": [
            "Dan weet het team eerder waar het aan toe is",
            "Dan hoort de sponsor het van jou en niet van een ander",
            "Dan heeft de sponsor nog de meeste keuzes over",
            "Dan heb je het moeilijke gesprek maar gehad"
          ],
          "answer": "Dan heeft de sponsor nog de meeste keuzes over",
          "why": "De andere redenen kloppen ook, maar ze veranderen niets aan het project. Dit wel: vóór de bestelling kan de sponsor het nog kleiner maken, uitstellen of stoppen. Daarna zit hij aan de machines vast. Dat hij het van jou hoort is belangrijk voor het vertrouwen, maar het geeft hem geen keuze terug."
        }
      ],
      "practice": [
        {
          "q": "Je project zit vast en je bespreekt met de sponsor of en hoe jullie verdergaan. Daarbij vallen drie begrippen. Koppel elk begrip aan wat het betekent.",
          "kind": "match",
          "pairs": [
            [
              "Watermeloen",
              "De rapportage zegt groen, terwijl het project slecht loopt"
            ],
            [
              "Verzonken kosten",
              "Geld dat al uitgegeven is en dat je niet meer terugkrijgt"
            ],
            [
              "IJkmoment",
              "Een afgesproken dag waarop je kijkt of doorgaan nog zin heeft"
            ]
          ],
          "why": "Geloof je de groene kleur, dan praat je niet over het echte probleem. Het uitgegeven geld ben je kwijt, of je nu stopt of doorgaat, dus laat het niet meetellen. En met een vaste dag sleept een slecht project niet eindeloos door."
        },
        {
          "q": "Je project haalt zijn doel niet meer en je wilt met de sponsor een nieuwe afspraak maken. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Op één A4 zetten hoe het er echt voor staat",
            "Je eigen manager bijpraten met dat A4",
            "De sponsor laten kiezen uit een paar opties",
            "De nieuwe afspraak opschrijven, met een dag om te kijken of het lukt"
          ],
          "why": "Je kunt niemand bijpraten als je zelf de feiten niet kent. Je manager mag het niet van de klant horen, dus die komt vóór de sponsor. En pas als de sponsor heeft gekozen, weet je wat er in de nieuwe afspraak moet."
        }
      ],
      "situation": {
        "scene": "Je zit bij een levensmiddelenfabriek, week 10 van 16. Het OEE-doel, voor het deel van de geplande tijd dat de lijnen goed product maken op volle snelheid, was 75%; je zit op 64% en dat staat al vijf weken stil. De sponsor is vriendelijk, maar heeft de beloofde acht onderhoudsuren per week niet vrijgemaakt. Je manager zegt: “Jij bepaalt hoe je het aanpakt.”",
        "ask": "Wat doe je?",
        "model": "Ik zou één A4 schrijven: doel 75, werkelijk 64, al vijf weken vlak, oorzaak vooral capaciteit omdat de beloofde onderhoudsuren nooit kwamen, plus mijn aandeel in het niet eerder escaleren. Dan de sponsor om 45 minuten vragen en ronduit zeggen dat het doel zo niet gehaald wordt. Opties: stoppen en overdragen; mikken op 68% met het huidige team; of de acht onderhoudsuren per week nu vrijmaken en 75% houden met vier weken extra. De nieuwe afspraak op papier zetten.",
        "rubric": [
          "Maakt een eerlijke analyse op één A4, inclusief eigen aandeel",
          "Zegt de sponsor ronduit dat het doel zo niet gehaald wordt",
          "Biedt heldere opties, inclusief stoppen, en legt de nieuwe afspraak vast"
        ],
        "pushback": {
          "lines": [
            "“Laten we niet dramatisch doen. 64 is al beter dan eerst. Ga door, dan zien we het in week 16.”",
            "“Onderhoudsuren zijn overal krap. Ik kan ze niet zomaar ergens anders weghalen.”"
          ],
          "model": "“64 is echte vooruitgang, en die wil ik vasthouden. Maar vijf weken vlak betekent dat we 75 zo niet halen. De ontbrekende onderhoudsuren zijn de belangrijkste reden. Of we maken die acht uur per week vrij, of we stellen het doel nu bij naar 68. Ik wil je vragen om deze week te kiezen.”",
          "rubric": [
            "Erkent de vooruitgang en zijn beperkingen",
            "Zegt helder dat de huidige weg het doel niet haalt",
            "Stelt een duidelijke keuze met een termijn voor"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit hoe je een herstartgesprek met een sponsor voert.",
      "terms": [
        {
          "term": "Herstart",
          "def": "Stoppen om een vastgelopen project eerlijk te bekijken en een nieuwe afspraak te maken."
        },
        {
          "term": "Verzonken kosten",
          "def": "Geld en moeite die al zijn uitgegeven en niet terugkomen; ze horen niet te bepalen of je doorgaat."
        },
        {
          "term": "RAG-status",
          "def": "Rood, oranje of groen (red, amber, green) in een statusrapport: in de problemen, risico, of op koers."
        },
        {
          "term": "Opnieuw contracteren",
          "def": "Een nieuw doel, scope, rollen en toezeggingen op papier afspreken."
        },
        {
          "term": "IJkmoment",
          "def": "Een afgesproken moment en criterium om te beslissen over doorgaan of stoppen."
        }
      ]
    },
    {
      "id": "pm.stuck.recovery",
      "gist": "Een herstelplan beslaat vier tot zes weken met wekelijkse mijlpalen en snijdt eerst in de scope: is alles must, dan heb je niet gekozen.",
      "title": "Een rood project redden",
      "pre": [
        {
          "q": "Je project liep vast omdat iedereen er te veel ander werk naast deed. De sponsor heeft het nu kleiner gemaakt en het team begint opnieuw. Wat is het grootste risico in de weken daarna?",
          "options": [
            "Dat het team te snel en slordig gaat werken",
            "Dat iedereen weer in de oude gewoontes valt",
            "Dat de sponsor zich te veel met details bemoeit",
            "Dat de nieuwe scope achteraf te klein blijkt"
          ],
          "answer": "Dat iedereen weer in de oude gewoontes valt",
          "why": "Het plan is nieuw, maar de mensen en hun volle agenda’s zijn hetzelfde. Verandert er verder niets, dan loopt ook het kleine plan uit. Kijk daarom de eerste weken vaak of het team echt anders werkt."
        }
      ],
      "parts": [
        {
          "id": "plan",
          "title": "Het herstelplan",
          "teach": [
            "Na het herstartgesprek begint het echte werk: het herstel (recovery). De nieuwe afspraak staat op papier, maar het project heeft nog dezelfde mensen, hetzelfde ritme en dezelfde gewoontes. Zonder strakke aanpak drijft het binnen een paar weken weer af.\n\nEen herstelplan is kort: wat er in de komende vier tot zes weken af moet, met wekelijkse mijlpalen, wie wat doet, en hoe we elke week zien of het lukt."
          ],
          "why": [
            "Met dezelfde mensen en gewoontes drijft een project snel terug in het oude patroon. Een kort plan met weekmijlpalen laat elke week zien of het werkt, zodat je bijstuurt voordat het ver afdrijft."
          ],
          "simpler": [
            "Denk aan een cursus waarin je een taal bijspijkert: doelen voor elke stap, een duidelijke planning en een korte toets om te zien of het lukt. Zo merk je snel of je op koers ligt."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "scope",
          "title": "Eerst de scope snijden",
          "teach": [
            "Snijd eerst in de scope met MoSCoW, een manier van prioriteren die bekend werd via DSDM, een agile projectmethode. Must have: zonder dit geen resultaat. Should have: belangrijk, niet essentieel. Could have: mooi als het lukt. Won’t have: nu niet.\n\nDSDM raadt aan dat de must haves niet meer dan ongeveer 60% van de beschikbare inspanning vragen; de rest is ruimte voor tegenvallers. Is alles must, dan heb je niet gekozen."
          ],
          "why": [
            "Als alles must is, is er geen ruimte voor tegenvallers en blijft het project onhaalbaar. Door must haves tot ongeveer 60% van de inspanning te beperken, krijg je een plan met lucht."
          ],
          "simpler": [
            "Denk aan een koffer pakken met weinig ruimte. Wat je echt nodig hebt gaat erin, het nuttige als er plek is, de rest blijft thuis. Pak je alles in als “nodig”, dan sluit de koffer niet."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 11 van 16 bij een levensmiddelenfabriek, net na een herstartgesprek. De sponsor koos: mikken op 68% OEE met het huidige team, einddatum gelijk. Er zijn nog zes weken; het team heeft samen ongeveer 50 werkdagen beschikbaar.\n\nOp de lijst staan twaalf acties, samen geschat op 70 dagen, onder meer: snel omstellen (SMED) op de twee drukste lijnen, een storingsanalyse, een nieuw dashboard, training voor alle ploegen en een app voor de stoplogs. De productiemanager wil ook een tweede pilot op lijn 5. Iedereen noemt alles “essentieel”.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Maak een herstelplan voor zes weken. Sorteer de twaalf acties met MoSCoW, met de productiemanager en het team. Must haves mogen ongeveer 60% van de 50 dagen vragen: zo’n 30 dagen. Dat is waarschijnlijk SMED op de twee drukste lijnen en de storingsanalyse, omdat die het meest aan de OEE doen. Training voor de ploegen van die lijnen is should; dashboard en app zijn could; de pilot op lijn 5 is won’t, voor na het project.\n\nZet elke week een mijlpaal met bewijs, zoals “lijn 2: drie omstellingen onder 40 minuten”, en vrijdag een check van twintig minuten met de sponsor. Spreek een ijkmoment af: zit de OEE in week 14 niet boven 66%, dan bespreken we stoppen en overdragen."
          },
          "ask": [
            "r2",
            "r0",
            "c0"
          ]
        },
        {
          "id": "rhythm",
          "title": "Het ritme strakker",
          "teach": [
            "Zet het ritme strakker: een korte wekelijkse check met de sponsor in plaats van een maandelijkse stuurgroep, en een stand-up twee of drie keer per week. Meet op mijlpalen met bewijs, niet op een percentage gereed.\n\nTijd terugwinnen op het kritieke pad, de keten van taken die de einddatum bepaalt, kan door crashen (meer mensen op een taak zetten) of fast-tracken (taken die achter elkaar gepland waren deels tegelijk doen). Spreek ook af wanneer je stopt, met stopcriteria (kill criteria), vooraf vastgelegde stopvoorwaarden."
          ],
          "why": [
            "Een korte, frequente check laat een afwijking zien terwijl die nog klein is. Meten op bewijs per mijlpaal voorkomt dat een percentage gereed ruimte laat voor wishful thinking, en vooraf vastgelegde stopvoorwaarden voorkomen eindeloos doorgaan."
          ],
          "simpler": [
            "Denk aan een verpleegkundige die om de paar uur de temperatuur van een patiënt meet in plaats van af en toe. Een verandering valt op zolang die nog klein is, en de thermometer geeft bewijs in plaats van een gok."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        },
        {
          "id": "protect",
          "title": "Bescherm het team",
          "teach": [
            "Bescherm het team. Haal werk weg dat niet bijdraagt aan de must haves, ook rapportages die niemand leest. Houd nieuwe wensen buiten de deur tot het herstel klaar is; zet ze op een lijst voor daarna.\n\nKijk ook eerlijk naar de bezetting. Soms moet iemand anders op een sleutelrol, of komt er iemand bij met de juiste kennis. Doe dat vroeg en met respect; uitstel helpt niemand."
          ],
          "why": [
            "Werk dat niet bijdraagt aan de must haves, haalt capaciteit weg van het herstel. Nieuwe wensen buiten de deur houden beschermt de focus, en eerlijk naar de bezetting kijken voorkomt dat een zwakke plek het herstel breekt."
          ],
          "simpler": [
            "Denk aan een orkest dat tijdens het concert geen verzoeknummers aanneemt. De verzoeken gaan op een lijst voor na afloop, zodat het stuk goed gespeeld wordt."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typische fouten",
          "teach": [
            "Typische fouten: herstel aankondigen en op de oude manier doorwerken; elke week een nieuwe prioriteit; het project na twee goede weken weer los laten lopen. Spreek af wanneer het herstel klaar is en het project terug naar het normale ritme gaat.\n\nWaar experts over twisten: hoe strak? Een te strak regime put een moe team verder uit; te los en het drijft af. Een scherpe vraag voor elke maandag: “Wat moet er vrijdag af zijn?”"
          ],
          "why": [
            "Oude gewoontes keren terug zodra de druk afneemt. Daarom spreek je vooraf af wanneer het herstel klaar is, en houd je vast aan één prioriteit tot de voorwaarden gehaald zijn."
          ],
          "simpler": [
            "Denk aan iemand die na een paar goede weken met sporten weer op de oude manier eet. Het resultaat verdwijnt snel."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Alles op die lijst is essentieel. Als we iets schrappen, heeft het hele project geen zin.”",
      "recall": [
        {
          "q": "Een vuistregel uit de projectmethode DSDM: vul hooguit 60% van je dagen met werk dat echt af moet. Zo houd je ruimte voor tegenvallers. Je hebt 40 werkdagen en 34 dagen werk dat “echt af moet”. Hoeveel dagen werk moet je dan minder belangrijk maken?",
          "options": [
            "18 werkdagen",
            "10 werkdagen",
            "24 werkdagen",
            "6 werkdagen"
          ],
          "answer": "10 werkdagen",
          "hint": "Bepaal eerst het plafond voor must haves; gevraagd wordt wat er moet schuiven.",
          "why": "60% van 40 is 24 dagen. Je hebt er 34, dus 34 − 24 = 10 dagen te veel. Die 10 dagen werk doe je alleen als het meezit. Laat je alles op “moet” staan, dan mis je bij de eerste tegenvaller al iets belangrijks."
        },
        {
          "q": "Het project is vastgelopen en je schrijft een herstelplan. Wat staat er in een goed herstelplan?",
          "hint": "Bedenk wat een team dat het geloof kwijt is nog wel gelooft.",
          "options": [
            "Een complete nieuwe planning tot aan het eind",
            "Een analyse van wat er misging in het project",
            "Een paar weken werk, met elke week iets wat af moet",
            "Een nieuwe einddatum met dezelfde aanpak als eerst"
          ],
          "answer": "Een paar weken werk, met elke week iets wat af moet",
          "why": "Een vastgelopen team kan niet ver vooruitkijken. Met een paar weken en elke week iets wat af moet, zie je snel of het weer loopt. Een complete planning is na een maand alweer oud. En een analyse vertelt wat er was, maar nog niet wat er maandag moet gebeuren."
        },
        {
          "q": "Met MoSCoW sorteer je wensen in moet, zou moeten, zou kunnen en nu niet. Een sponsor zet bij elke wens “must have” (moet). Wat zegt dat over de planning?",
          "options": [
            "Dat het budget te klein is voor dit project",
            "Dat het team strakker op de datum moet sturen",
            "Dat de eisen vooraf goed zijn uitgezocht",
            "Dat er niets kan vervallen als het tegenzit"
          ],
          "answer": "Dat er niets kan vervallen als het tegenzit",
          "why": "De lijst is bedoeld om te kiezen. Staat alles op moet, dan is er bij de eerste tegenvaller niets om te laten vallen, en schuift de datum. Vaak raden ze aan om hooguit 60% van de tijd aan zulk werk te geven. Of het budget te klein is, weet je pas als er gekozen is."
        },
        {
          "lintOk": "Een kleine wens er even bij nemen is de gewone verleiding tijdens herstel; de les zet hem op een lijst voor later.",
          "q": "Je project was vastgelopen. Met de sponsor heb je een kort plan gemaakt met alleen het werk dat echt nodig is. Dan vraagt een afdeling om iets extra’s. Het is handig, maar het project kan zonder. Wat doe je meestal?",
          "options": [
            "Het meteen doen als het klein genoeg is",
            "Het hele plan met de sponsor opnieuw opstellen",
            "Het ruilen tegen nodig werk dat even groot is",
            "Het opschrijven en bewaren tot het plan af is"
          ],
          "answer": "Het opschrijven en bewaren tot het plan af is",
          "why": "Het team heeft nu net genoeg tijd voor wat echt nodig is. Komt er iets bij, dan blijft nodig werk liggen. Ruilen heeft hetzelfde gevolg. Schrijf je de wens op, dan raakt hij niet kwijt en weet de afdeling wanneer je ernaar kijkt."
        },
        {
          "q": "Je gaat een vastgelopen project redden. De vorige poging werd drie keer verlengd na een goed gesprek, en kostte zo een half jaar te veel. Welke afspraak maak je nu met de sponsor?",
          "options": [
            "“Is stap één na zes weken niet af, dan stoppen we.”",
            "“Is stap één na zes weken niet af, dan komt er geld bij.”",
            "“Na zes weken bespreken we samen hoe het ervoor staat.”",
            "“Na zes weken neemt een andere projectleider het over.”"
          ],
          "answer": "“Is stap één na zes weken niet af, dan stoppen we.”",
          "why": "Zit je er middenin, dan voelt stoppen als falen en ga je toch door. Nu denk je er nog rustig over na. Samen bespreken klinkt redelijk, en past bij een project dat goed loopt. Hier leidde dat gesprek drie keer tot verlengen. Zo’n afspraak heet een stopcriterium."
        },
        {
          "q": "Een vastgelopen project werkt tijdelijk met extra korte controles. De afspraak: dat stopt als drie mijlpalen op rij gehaald zijn. Er zijn er nu twee gehaald, en vrijdag volgt de derde. Het team wil vandaag al stoppen. Wat doe je?",
          "options": [
            "Doorgaan tot vrijdag, en stoppen als de derde gehaald is",
            "Vandaag stoppen, want het team laat zien dat het kan",
            "De controles vandaag halveren, en na een maand stoppen",
            "Doorgaan tot het project klaar is, want dit werkt goed"
          ],
          "answer": "Doorgaan tot vrijdag, en stoppen als de derde gehaald is",
          "why": "Twee goede weken zijn nog geen nieuwe gewoonte, en de afspraak geeft het team een duidelijk eind. Vandaag stoppen voelt als een beloning, maar dan telt de afspraak de volgende keer ook niet. Doorgaan tot het einde put het team uit. Afbouwen kan ook, als je dat vooraf had afgesproken."
        }
      ],
      "practice": [
        {
          "q": "Je hebt minder tijd dan gepland en verdeelt het werk in vier groepen. Koppel elke taak aan de groep waar hij in hoort.",
          "kind": "match",
          "pairs": [
            [
              "Zonder deze machine-instelling levert het project niets op",
              "Must have: zonder dit is het project mislukt"
            ],
            [
              "Een betere meetopstelling die veel helpt, maar het project werkt ook zonder, met moeite",
              "Should have: belangrijk, maar het kan zonder"
            ],
            [
              "Een extra rapport voor de directie, aardig om te hebben maar met weinig effect",
              "Could have: leuk als er tijd over is"
            ],
            [
              "Training voor een ploeg die pas na het project start",
              "Won’t have: nu niet"
            ]
          ],
          "why": "Vraag bij elke taak wat er gebeurt als je hem niet doet. Werkt het project dan niet, dan moet hij. Kost het alleen moeite, dan is hij belangrijk. Merkt bijna niemand het, dan kan hij wachten. De training heeft pas later zin."
        },
        {
          "q": "Een vastgelopen project volg je een paar weken strakker dan normaal om het te herstellen. Welke maatregelen horen daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een korte wekelijkse check met de sponsor",
            "Een maandelijkse stuurgroep als enige check",
            "Meten op mijlpalen met bewijs",
            "Meten op het percentage gereed"
          ],
          "answers": [
            "Een korte wekelijkse check met de sponsor",
            "Meten op mijlpalen met bewijs"
          ],
          "why": "Een korte, frequente check en bewijs per mijlpaal laten sneller zien of het werkt dan een maandelijkse stuurgroep of een percentage."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder, week 3 van een herstel na een herstart. Het ging twee weken goed. Nu vraagt de regiomanager of het team “even” een rapportage voor de directie kan maken, en een planner valt drie weken uit.",
        "ask": "Wat doe je?",
        "model": "Ik pak de rapportage niet zomaar op. Ik vraag de regiomanager wat de directie precies wil zien; misschien is één A4 uit het herstelplan genoeg, met de gehaalde mijlpalen. De uitgevallen planner leg ik in de vrijdagcheck bij de sponsor neer: een vervanger, of een should have schuift naar later. Aan de must haves laat ik niet komen.",
        "rubric": [
          "Beschermt de must haves tegen nieuw werk",
          "Zoekt de echte behoefte achter het verzoek",
          "Legt het capaciteitsverlies met opties bij de sponsor"
        ],
        "pushback": {
          "lines": [
            "“Het is maar een rapportje. De directie vraagt het, dan doe je dat gewoon.”",
            "“Een vervanger? Die heb ik niet. Jullie moeten het gewoon met minder doen.”"
          ],
          "model": "“De directie krijgt een update, dat is terecht. Vrijdag lever ik één A4 uit het herstelplan met de mijlpalen en wat ervoor nodig is; dat kost een uur, geen twee dagen. Zonder vervanger kan het ook: dan schuift één should have naar na het herstel. Akkoord?”",
          "rubric": [
            "Komt de directie tegemoet zonder de must haves op te geven",
            "Biedt een lichtere vorm van het verzoek",
            "Maakt de afweging bij capaciteitsverlies expliciet"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit wat je in de eerste weken van een herstel doet.",
      "terms": [
        {
          "term": "Herstel",
          "def": "De weken na een herstart waarin je het project strak terugbrengt op de nieuwe afspraak."
        },
        {
          "term": "Herstelplan",
          "def": "Een kort plan voor vier tot zes weken: wat er af moet, wekelijkse mijlpalen, wie wat doet en hoe je het meet."
        },
        {
          "term": "MoSCoW",
          "def": "Een manier van prioriteren uit DSDM: must, should, could en won’t have; dwingt je te kiezen wat echt nodig is."
        },
        {
          "term": "Must have",
          "def": "Wat er moet zijn om resultaat te hebben; volgens DSDM liefst niet meer dan ongeveer 60% van de inspanning."
        }
      ]
    }
  ]
};

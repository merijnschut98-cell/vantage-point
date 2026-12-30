// pm.outside (Nederlands): projecten leiden buiten je vakgebied: instelling, vragen stellen, werken met experts, sturen en besluiten. Vier onderwerpen, elk vier niveaus.
export default {
  "lessons": [
    {
      "id": "pm.outside.director",
      "gist": "Zie jezelf als regisseur, niet als expert: jij bent eigenaar van het proces, de experts van de inhoud.",
      "title": "Regisseur, geen expert",
      "pre": [
        {
          "q": "Je leidt de invoering van een nieuw MES, de software die orders en machines op de werkvloer volgt. De IT-architect vraagt welke database-opzet jij wilt. Wat is hier jouw taak?",
          "options": [
            "Kiezen wat de architect lijkt te willen, zodat het project doorloopt",
            "Het helemaal aan IT overlaten; over databases gaat een projectleider gewoon niet",
            "Zorgen dat de juiste persoon kiest, passend bij het doel, en het vastleggen",
            "De leverancier laten kiezen, want die moet het later ondersteunen"
          ],
          "answer": "Zorgen dat de juiste persoon kiest, passend bij het doel, en het vastleggen",
          "why": "Jij hoeft het antwoord niet te weten. Jij zorgt dat er een goed antwoord komt, van iemand die het kan beoordelen, en dat het past bij het doel."
        }
      ],
      "parts": [
        {
          "id": "shift",
          "title": "Regisseur, geen expert",
          "teach": [
            "Vroeg of laat leid je een project waarvan je de inhoud zelf niet kunt beoordelen: een IT-systeem, een elektrische installatie, een robotcel. Dat is normaal. De meeste projectleiders werken hun hele loopbaan buiten het vak waarvoor ze zijn opgeleid.\n\nDe omslag: zie jezelf als regisseur, niet als expert. Een filmregisseur bedient de camera niet en schrijft de muziek niet, maar bepaalt waar de film over gaat en zorgt dat iedereen daaraan werkt."
          ],
          "why": [
            "Experts kennen hun eigen onderdeel diep, maar niemand van hen ziet vanzelf hoe de onderdelen samenkomen. Zonder iemand die het doel en de volgorde bewaakt, verbetert elke expert het eigen onderdeel en drijft het geheel weg van het doel."
          ],
          "simpler": [
            "Denk aan een dirigent voor een orkest. De dirigent speelt geen instrument, maar bepaalt het tempo en zorgt dat de spelers samen inzetten. De muzikanten kennen hun instrument; de dirigent weet hoe het stuk als geheel moet klinken."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "owner",
          "title": "Experts de inhoud, jij het proces",
          "teach": [
            "De vakexpert (subject matter expert) is degene die de inhoud kent: de PLC-programmeur, de engineer van de netbeheerder, de databasespecialist. Hij is eigenaar van hoe iets werkt.\n\nJij bent de proceseigenaar: degene die verantwoordelijk is voor hoe het werk gebeurt. Wie beslist wat, in welke volgorde, met welke informatie, en hoe je weet dat je op koers ligt. Jij bent eigenaar van de route; zij van de motor."
          ],
          "why": [
            "Kennis van de inhoud bepaalt hoe goed iets werkt; keuzes over volgorde en informatie bepalen of het werk goed verloopt. Dat zijn verschillende vaardigheden, dus wie beide probeert te doen, doet er meestal de helft van goed."
          ],
          "simpler": [
            "Denk aan een taxirit. De chauffeur kent de auto en weet hoe je ermee door het verkeer komt. Jij zegt waar je heen wilt en houdt de klok in de gaten. De chauffeur gaat over de motor, jij over de route."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "answers",
          "title": "Wat je beantwoordt, wat je laat",
          "teach": [
            "In de praktijk: je beantwoordt geen technische vragen; je zorgt dat ze beantwoord worden, door de juiste persoon, op een datum. Je controleert de code niet; je controleert dat iemand die het kan, hem heeft gecontroleerd, en dat hij doet wat het doel vraagt.\n\nHoud scherp onderscheid tussen scope, wat het project wel en niet oplevert, en oplossing, hoe het gebouwd wordt. De scope is van jou en de sponsor, de manager die eigenaar is van het project. De oplossing is van hen."
          ],
          "why": [
            "Een technische vraag heeft een goed antwoord dat alleen experts kunnen beoordelen, terwijl scope een keuze over waarde is. Beantwoord je de eerste zelf, dan zit je er vaak naast; kiezen experts de tweede, dan dient het project hen."
          ],
          "simpler": [
            "Denk aan het bestellen van een nieuwe keuken. Je vertelt de bouwer hoeveel mensen er koken en wat je kunt uitgeven. Hoe de kastjes aan de muur hangen, is aan de bouwer. Wie over schroeven gaat discussiëren, verliest tijd die je nodig hebt voor het budget en de leverdatum."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "checks",
          "title": "Eigenaren en zichtbare controles",
          "teach": [
            "Elke oplevering (deliverable), een concreet ding dat het project overdraagt, zoals een geteste koppeling of een in bedrijf genomen schakelkast, krijgt een eigenaar van de expertkant en een controle die je kunt zien. Zo heb je grip zonder de details te kennen.\n\nEen klassieke fout: in drie weken een halve expert willen worden, technische discussies aangaan die je verliest, en ondertussen de planning en de mensen laten liggen. Een andere: je verschuilen achter “ik ben niet technisch” en de experts het project laten trekken."
          ],
          "why": [
            "Een eigenaar met naam is aanspreekbaar, en een zichtbare controle laat je het resultaat zien zonder de methode te begrijpen. Samen geven ze grip. Half-expert worden kost juist de tijd die je voor planning en mensen nodig hebt."
          ],
          "simpler": [
            "Denk aan een verhuizing. Elke kamer heeft iemand met naam die inpakt, en de dozen hebben etiketten die je kunt lezen. Je hoeft niet te weten hoe je een vaas inpakt om te zien dat de doos dicht en gemarkeerd is."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "debate",
          "title": "Waar projectleiders over twisten",
          "teach": [
            "Waar ervaren projectleiders over twisten: sommigen zeggen dat je minstens genoeg inhoud moet kennen om onzin te ruiken; anderen zeggen dat een sterk proces wint van oppervlakkige kennis. Allebei deels waar, en goede vragen plus zichtbare controles vervangen veel van die kennis.\n\nEen scherpe vraag aan jezelf aan het begin van elk overleg: “Wat moet hier besloten worden, en wie is de juiste persoon om dat te doen?”"
          ],
          "why": [
            "Beide kampen hebben gelijk: inhoudskennis helpt onzin te ruiken, en een sterk proces houdt het werk bij elkaar. Een vraag naar het besluit en de beslisser werkt zonder inhoudskennis, dus het is een veilige gewoonte."
          ],
          "simpler": [
            "Denk aan wie aan het roer van een zeilboot staat. Als de bemanning ruzie krijgt over het zeil, hoeft degene aan het roer niet de beste in knopen te zijn. Die houdt zich vast aan de vraag: wat moet nu besloten worden, en wie beslist dat?"
          ],
          "example": {
            "kind": "worked",
            "text": "Je stapt in een project van een automatiseringsleverancier bij een voedingsmiddelenfabrikant: een robotcel die dozen palletiseert. Jij kent Lean, geen robots.\n\nStap 1: schrijf met de klant het doel in één regel: “Lijn 3 palletiseert vanaf juni 12 dozen per minuut zonder operator.”\nStap 2: zet de opleveringen op een rij: de cel, de veiligheidshekken, het PLC-programma (software op de industriële computer die de cel aanstuurt), de test, de training.\nStap 3: geef elk onderdeel een expert als eigenaar en een zichtbare controle: “veiligheidshekken: eigenaar de veiligheidskundige; controle: getekende risicobeoordeling.”\nStap 4: een wekelijks overleg van 30 minuten waarin elke eigenaar de controle laat zien, niet alleen vertelt.\n\nResultaat: je stuurt de hele cel zonder één regel code te beoordelen."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Jij bent toch geen engineer? Hoe ga jij dit dan leiden?”",
      "recall": [
        {
          "q": "Je leidt een project met experts uit een vak dat je niet kent. Waar ben jij dan eigenaar van?",
          "options": [
            "Het proces: wie wat beslist, wanneer, en hoe voortgang zichtbaar wordt",
            "De technische oplossing, want jij staat voor het resultaat in",
            "De planning en de rapportage, terwijl de experts de besluiten nemen",
            "De technische reviews, zodat de kwaliteit onafhankelijk getoetst wordt"
          ],
          "answer": "Het proces: wie wat beslist, wanneer, en hoe voortgang zichtbaar wordt",
          "why": "De experts weten hoe het moet, maar niemand van hen let vanzelf op het geheel. Dat doe jij: je zorgt dat besluiten op tijd genomen worden en dat je ziet hoe het gaat. Ga je de techniek zelf beoordelen, dan doe je alsof je iets kunt wat je niet kunt."
        },
        {
          "q": "Je leidt een technisch project met experts. Wie gaat over de scope, dus wat het project oplevert, en wie over de technische oplossing?",
          "options": [
            "De scope is van de experts, de oplossing van jou en de sponsor",
            "Scope en oplossing zijn allebei van de leverancier",
            "Scope en oplossing zijn allebei van de sponsor",
            "De scope van jou en de sponsor, de oplossing van de experts"
          ],
          "answer": "De scope van jou en de sponsor, de oplossing van de experts",
          "why": "Wat er moet komen, hangt af van wat de klant nodig heeft en wil betalen. Dat weten jij en de sponsor. Hoe je het bouwt, weten de experts beter. Laat je hen ook kiezen wat er komt, dan krijg je misschien iets moois wat niemand nodig heeft."
        },
        {
          "lintOk": "Een statusmail of zelf tekenen voor het ontwerp is hoe mensen grip proberen te houden; de les vraagt een eigenaar en zichtbare controle.",
          "q": "Je leidt een technisch project en kunt het werk zelf niet beoordelen. Volgende maand moet een onderdeel af zijn. Wat regel je, zodat je weet of het echt goed is?",
          "options": [
            "Een uitgebreide technische beschrijving die je zelf schrijft",
            "Een expert die ervoor zorgt, en een test die je kunt zien",
            "Een wekelijkse mail over hoe het met het werk gaat",
            "Dat jij het ontwerp van het onderdeel persoonlijk goedkeurt"
          ],
          "answer": "Een expert die ervoor zorgt, en een test die je kunt zien",
          "why": "De expert weet of het klopt, en bij de test zie je het met eigen ogen. In een mail kan iemand schrijven dat het goed gaat zonder dat het zo is. En als jij het ontwerp goedkeurt, zet je je naam onder iets wat je niet kunt beoordelen."
        },
        {
          "q": "Je leidt een project vol specialisten en kent hun vak niet. Welke fout maken projectleiders in jouw plaats vaak?",
          "options": [
            "De experts basisvragen stellen die ze moeilijk vinden",
            "Het doel opschrijven voordat de planning en het budget klaar zijn",
            "De eigenaren wekelijks om voortgang vragen",
            "Zich snel inlezen en dan met de experts over techniek discussiëren"
          ],
          "answer": "Zich snel inlezen en dan met de experts over techniek discussiëren",
          "why": "In een vakdiscussie verlies je het van mensen die dit al jaren doen, en daarna nemen ze je minder serieus. Ondertussen let niemand op de planning en de afspraken, terwijl dat jouw werk is. Een simpele vraag stellen is juist goed."
        },
        {
          "q": "Je leidt een robotcelproject en hebt nog nooit met robots gewerkt. Je wilt werken als een filmregisseur, die zelf geen camera bedient. Welke kijk op je rol past daarbij?",
          "options": [
            "De robottechniek snel genoeg leren om het werk van de engineers te beoordelen",
            "Het doel aan de engineers overlaten en de notulen bijhouden",
            "Bepalen waar het project voor dient en zorgen dat iedereen daarnaartoe werkt",
            "De technische keuzes zelf controleren voordat de experts verdergaan"
          ],
          "answer": "Bepalen waar het project voor dient en zorgen dat iedereen daarnaartoe werkt",
          "why": "Een regisseur zegt welk verhaal de film vertelt, en de cameraman kiest de lens. Zo zeg jij wat de robotcel straks moet kunnen, en de engineers kiezen hoe. Ga je hun keuzes controleren zonder er iets van te weten, dan houd je iedereen op."
        }
      ],
      "practice": [
        {
          "q": "Wie neemt welk soort besluit op een robotcelproject? Koppel ze.",
          "kind": "match",
          "pairs": [
            [
              "Hoe de veiligheidssoftware is gebouwd",
              "De experts besluiten"
            ],
            [
              "Wat de cel moet opleveren, en wanneer",
              "Jij en de sponsor besluiten"
            ],
            [
              "Of elke oplevering een zichtbare controle heeft",
              "Jij zorgt dat die er is"
            ]
          ],
          "why": "De experts weten hoe je de cel veilig bouwt, dus daar kies jij niet over. Jij en de sponsor weten waar hij voor nodig is en wanneer. En omdat je de techniek niet kunt beoordelen, zorg je dat een andere vakman het werk nakijkt."
        },
        {
          "q": "Je leidt een softwareproject, maar je kunt zelf niet programmeren. Wat kun je toch zelf nakijken? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Of een bevoegde collega het programma heeft beoordeeld",
            "Of de technische oplossing slim is bedacht",
            "Of bij ieder onderdeel de naam staat van een expert die het maakt",
            "Of de gekozen database de snelste is voor dit systeem",
            "Of er voor ieder onderdeel een test is die je kunt zien"
          ],
          "answers": [
            "Of een bevoegde collega het programma heeft beoordeeld",
            "Of bij ieder onderdeel de naam staat van een expert die het maakt",
            "Of er voor ieder onderdeel een test is die je kunt zien"
          ],
          "why": "Of er een naam bij staat, of er een test is en of een tweede vakman heeft gekeken: dat zie je zonder code te lezen. Of de oplossing slim is en de database snel, kan alleen iemand beoordelen die het vak kent. Vraag dat dus aan hem."
        }
      ],
      "situation": {
        "scene": "Kick-off van een elektrisch project met de netbeheerder: een nieuwe middenspanningsaansluiting (medium-voltage connection), de kabel van 10.000 volt en de schakelinstallatie die een fabriek voeden, voor een fabrikant die uitbreidt. De senior engineer van de netbeheerder kijkt je aan: “Wat gaat een Lean-consultant hier nou precies toevoegen?”",
        "ask": "Hoe antwoord je, in een paar zinnen?",
        "model": "“Terechte vraag. Ik ga de kabel en de schakelinstallatie niet beoordelen; dat doen jij en de installateur. Wat ik meebreng is dat dit project één doel, één planning en één lijst besluiten heeft, en dat er niks tussen jouw team, de installateur en de fabriek in valt. Als jij me zegt wat je van de fabriek nodig hebt en wanneer, zorg ik dat het er is.”",
        "rubric": [
          "Is eerlijk dat hij de technische inhoud niet beoordeelt",
          "Benoemt zijn eigen rol concreet: doel, planning, besluiten, raakvlakken",
          "Biedt de expert iets nuttigs aan"
        ],
        "pushback": {
          "lines": [
            "“Raakvlakken en planningen. Zulke projectleiders hebben we vaker gehad. Die maakten vooral extra overleggen.”",
            "“En als er technisch iets misgaat, merk jij het niet eens.”"
          ],
          "model": "“Houd me daar dan aan: als mijn overleggen je geen tijd besparen, zeg het en ik schrap ze. Technisch heb je gelijk, dat zie ik zelf niet. Daarom vraag ik je elke week om één ding dat je kunt laten zien, een testrapport of een getekende tekening, en stel ik de vraag die je liever niet hoort: waardoor zou dit mislukken?”",
          "rubric": [
            "Wordt niet defensief; nodigt hem uit hem erop aan te spreken",
            "Geeft de grens eerlijk toe",
            "Laat zien hoe hij toch grip houdt: zichtbaar bewijs en lastige vragen"
          ]
        }
      },
      "sayIt": "Leg een vriend in 60 seconden uit waarom een projectleider niet de expert hoeft te zijn, en waar hij wel eigenaar van is.",
      "terms": [
        {
          "term": "Regisseur",
          "def": "De projectleider als degene die bepaalt waar het werk voor is en het proces stuurt, zonder het technische werk zelf te doen of te beoordelen."
        },
        {
          "term": "Vakexpert",
          "def": "Degene die de inhoud kent en eigenaar is van hoe iets werkt: een programmeur, een netengineer, een procesengineer."
        },
        {
          "term": "Proceseigenaar",
          "def": "Degene die verantwoordelijk is voor hoe het werk gebeurt: wie beslist wat, wanneer, met welke informatie, en hoe voortgang wordt aangetoond."
        },
        {
          "term": "Scope",
          "def": "Wat het project wel en niet oplevert; bepaald door de projectleider met de sponsor."
        },
        {
          "term": "Oplevering",
          "def": "Een concreet ding dat het project overdraagt, zoals een geteste koppeling of een in bedrijf genomen schakelkast."
        }
      ]
    },
    {
      "id": "pm.outside.humility",
      "gist": "Wees nieuwsgierig en erken dat je beeld onvolledig of fout kan zijn; na drie weken in een nieuw vak maak je juist zelfverzekerde fouten.",
      "title": "Nieuwsgierig en bescheiden",
      "pre": [
        {
          "q": "In een overleg gebruiken de engineers een woord dat je niet kent: “selectiviteit”. Wat is meestal de beste zet?",
          "options": [
            "Het woord noteren, en het na het overleg opzoeken",
            "Je collega naast je zachtjes vragen wat het betekent",
            "Vragen: “Wat betekent dat hier, en waarom is het belangrijk?”",
            "Na het overleg een van de engineers om uitleg vragen"
          ],
          "answer": "Vragen: “Wat betekent dat hier, en waarom is het belangrijk?”",
          "why": "Je vraag kost tien seconden. Zoek je het later op, dan mis je waar de volgende twintig minuten over gaan. Fluister je, dan missen jullie het samen. (Selectiviteit: bij een storing schakelt alleen de beveiliging het dichtst bij de storing af, zodat de rest van de fabriek stroom houdt.)"
        }
      ],
      "parts": [
        {
          "id": "curious",
          "title": "Nieuwsgierigheid en bescheidenheid",
          "teach": [
            "Nieuwsgierigheid is de wens om te begrijpen hoe iets echt werkt, en buiten je vak is het je belangrijkste gereedschap. Experts merken snel of je het wilt begrijpen of alleen een status wilt.\n\nIntellectuele bescheidenheid is weten, en zeggen, dat je beeld fout of onvolledig kan zijn. Psychologen zoals Mark Leary (2017) beschrijven het als de grenzen van je eigen kennis erkennen. In één van zijn onderzoeken waren mensen met meer ervan gevoeliger voor hoe sterk een argument was."
          ],
          "why": [
            "Experts delen het meest met mensen die echt willen begrijpen, want uitleg aan een nieuwsgierige luisteraar geeft voldoening. Grenzen toegeven houdt je beeld ook bijstuurbaar, zodat verkeerde ideeën vroeg worden rechtgezet in plaats van zich op te stapelen."
          ],
          "simpler": [
            "Denk aan een toerist in een marktstadje die de bakker vraagt hoe het brood gemaakt wordt. De bakker gaat enthousiast vertellen. Een bezoeker die beweert alles al te weten, leert niets en wordt snel met rust gelaten."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "trap",
          "title": "De Dunning-Krugerval",
          "model": { "id": "pm.outside.humility.trap", "after": 0 },
          "teach": [
            "De valkuil is het Dunning-Krugereffect: in experimenten van David Dunning en Justin Kruger (1999) overschatten mensen met de minste vaardigheid in een taak hun score het meest. Latere onderzoekers twisten over hoe groot het effect is, en sommigen denken dat een deel een statistisch artefact is, maar de waarschuwing blijft staan: na drie weken in een nieuw vak heb je het gevoel dat je het snapt, en juist dan ga je zelfverzekerde fouten maken."
          ],
          "why": [
            "Wie weinig weet, mist ook de kennis om te zien wat er ontbreekt, dus de gaten blijven onzichtbaar. Vroege vooruitgang voelt dan als meesterschap, en daarom loopt zelfvertrouwen voor op vaardigheid voordat de echte moeilijkheid zichtbaar wordt."
          ],
          "simpler": [
            "Denk aan een beginner op de fiets die een kort stuk zonder vallen reed en zich nu klaar voelt voor de heuvels. De heuvel laat zien wat er ontbrak. Dat zag de beginner eerder niet, omdat die niet wist wat heuvels vragen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "beginner",
          "title": "Een beginnersgeest",
          "teach": [
            "Neem een beginnersgeest aan: de houding van iemand die fris naar een vak kijkt, zonder aan te nemen dat hij het al weet. In de praktijk: stel naïeve vragen hardop. Een naïeve vraag is een basisvraag die een insider niet zou stellen, zoals “Waarom moet die kabel zo dik?” of “Wat gebeurt er als deze server uitvalt?”\n\nNaïeve vragen vinden vaak wat experts niet meer zien, omdat het voor hen vanzelfsprekend is."
          ],
          "why": [
            "Insiders merken niet meer op wat ze vanzelfsprekend vinden. Een basisvraag van een nieuweling dwingt tot het hardop zeggen van een reden, en daar komen verborgen aannames en risico’s boven."
          ],
          "simpler": [
            "Denk aan een nieuwe huurder in een oud huis die de verhuurder vraagt waarom de voordeur zo laag is. De verhuurder gebruikt de deur al jaren en vroeg zich nooit iets af. Het antwoord, een oude balk erboven, blijkt belangrijk voor de verbouwing."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "ask",
          "title": "Vragen zonder dom te lijken",
          "teach": [
            "Hoe vraag je zonder dom over te komen: zeg waarom je het vraagt. “Ik vraag het om het risico te snappen, niet om jou te controleren.” Vraag naar gevolgen, niet naar mechanismen: “Wat betekent dat voor de datum?” Schrijf het antwoord op en gebruik het de volgende keer; dan zien ze dat je luisterde.\n\nDe fout aan de andere kant is valse bescheidenheid: vragen blijven stellen zonder ooit kennis op te bouwen, zodat experts elke week hetzelfde moeten uitleggen."
          ],
          "why": [
            "Een vraag met een duidelijk doel klinkt als interesse, niet als een toets. Vragen naar gevolgen houdt het antwoord binnen je rol, en het gebruiken van het antwoord bewijst dat je luisterde, dus experts blijven investeren."
          ],
          "simpler": [
            "Denk aan een fietser die bij een boerderij de weg vraagt. “Ik wil voor het donker bij het meer zijn, welke weg is het best?” levert een bruikbaar antwoord op. Een vage vraag als “waar ben ik?” levert een schouderophalen op. Als je zegt waarom je het vraagt, helpen mensen je."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "rule",
          "title": "Wanneer vragen, en wat",
          "teach": [
            "Een grove vuistregel die veel projectleiders gebruiken: heb je een woord drie keer gehoord en weet je het nog steeds niet, vraag het dan nu. Daarna wordt het ongemakkelijk.\n\nEen scherpe vraag om te blijven stellen: “Wat zie jij dat ik niet zie?” Die behandelt de expert als expert en brengt vaak het risico boven dat niemand had benoemd."
          ],
          "why": [
            "Elk overleg waarin je een woord laat passeren, maakt vragen daarover ongemakkelijker, want mensen denken dat je het begreep. Vragen wat de expert ziet, nodigt uit om het risico te noemen dat nog niemand heeft benoemd."
          ],
          "simpler": [
            "Denk aan iemand die in recepten steeds de naam van een onbekend kruid tegenkomt. Na een paar recepten voelt vragen in de winkel gênant, want iedereen denkt dat je het weet. Vroeg vragen kost weinig en scheelt later het verkeerde gerecht."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 2 van een MES-project bij een maker van metalen onderdelen. De IT-lead zegt: “De koppeling met het ERP, het hoofdsysteem van het bedrijf voor orders, voorraad en financiën, doen we via middleware, zodat de orderdata consistent blijft.”\n\nStap 1, geef het toe: “Middleware ken ik niet. Kun je het in één zin uitleggen?” Antwoord: “Software ertussen die berichten doorgeeft tussen de twee systemen.”\nStap 2, vraag naar het gevolg: “Wat gebeurt er met de productie als de middleware stopt?” Antwoord: “Na ongeveer een uur krijgt het MES geen nieuwe orders meer.”\nStap 3, schrijf het risico en de eigenaar op.\nStap 4, gebruik het woord volgende week zelf goed.\n\nEén minuut, een woord geleerd en een risico gevonden."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Sorry, misschien een domme vraag, maar wat gebeurt er als dat systeem uitvalt?” Vaak de beste vraag in de kamer.",
      "recall": [
        {
          "q": "Een collega zegt dat een projectleider buiten zijn eigen vak intellectuele bescheidenheid nodig heeft. Wat doet zo iemand?",
          "options": [
            "Hij zegt wat hij denkt, en ook dat hij iets kan missen",
            "Hij houdt zijn mening voor zich tot de experts klaar zijn",
            "Hij gaat mee met de experts, want die kennen het vak beter",
            "Hij stelt in overleggen geen vragen, dat scheelt de experts tijd"
          ],
          "answer": "Hij zegt wat hij denkt, en ook dat hij iets kan missen",
          "why": "Je mag best iets vinden, als je er maar bij zegt wat je niet zeker weet. Dan durven experts je te verbeteren voordat er iets misgaat. Zwijg je of praat je hen na, dan hoort niemand jouw kijk op het project."
        },
        {
          "q": "Je werkt drie weken aan een project in een vak dat nieuw voor je is. Je denkt: ik snap het nu wel. Waarvoor waarschuwt het onderzoek van Dunning en Kruger je dan?",
          "options": [
            "Ervaren mensen schatten meestal te laag in hoelang hun werk duurt",
            "Wie nog weinig weet, merkt vaak niet hoeveel hij nog mist",
            "Beginners schatten zichzelf goed in zodra ze wat feedback krijgen",
            "Ervaren mensen overschatten zichzelf vaak meer dan beginners"
          ],
          "answer": "Wie nog weinig weet, merkt vaak niet hoeveel hij nog mist",
          "why": "Om te zien wat je niet weet, moet je al iets van het vak weten. In hun onderzoek dachten juist de mensen met de laagste scores dat ze het veel beter hadden gedaan. Laat dus een expert nakijken wat jij denkt te snappen."
        },
        {
          "q": "In een overleg over een nieuwe machine snap je een technische keuze niet. Je wilt ernaar vragen zonder dom te lijken. Hoe doe je dat?",
          "options": [
            "Eerst zeggen dat je geen techneut bent, en dan je vraag stellen",
            "Je vraag na afloop mailen aan de engineer die de keuze maakte",
            "Zeggen waarvoor je het moet weten, en dan je vraag stellen",
            "Vragen of iemand het hele ontwerp nog eens wil uitleggen"
          ],
          "answer": "Zeggen waarvoor je het moet weten, en dan je vraag stellen",
          "why": "Zeg bijvoorbeeld: “Ik wil het risico snappen. Wat betekent dit voor de datum?” Dan hoort de groep dat je aan het project denkt. Zeg je eerst dat je geen techneut bent, dan maak je jezelf klein. En mail je het later, dan is het besluit misschien al genomen."
        },
        {
          "q": "Een projectleider kent het vak van zijn experts niet en zegt vaak: “Ik ben hier maar een leek.” Dat klinkt bescheiden. Waaraan merk je dat hij het gebruikt om er zich makkelijk van af te maken?",
          "options": [
            "Hij stelt iedere week dezelfde vragen en onthoudt de antwoorden niet",
            "Hij vraagt een expert om zijn samenvatting na te kijken op fouten",
            "Hij zegt eerlijk dat hij iets fout had en past zijn planning aan",
            "Hij zegt wat hij denkt en vraagt of hij iets over het hoofd ziet"
          ],
          "answer": "Hij stelt iedere week dezelfde vragen en onthoudt de antwoorden niet",
          "why": "Wie echt bescheiden is, wil het leren. Vraagt hij steeds hetzelfde, dan moeten de experts het iedere week opnieuw uitleggen, en dan nemen ze hem niet meer serieus. Een fout toegeven of je laten verbeteren laat juist zien dat je leert."
        },
        {
          "q": "In je eerste week laat een engineer de plattegrond van de fabriek zien. Je ziet dat twee gebouwen met een heel lange kabelroute zijn verbonden en je vraagt je af waarom. Wat doet een beginnersgeest?",
          "options": [
            "Om de tekeningen van de kabelroute vragen",
            "Het bij de risico’s zetten, want lang is kwetsbaar",
            "Meteen vragen waarvoor die omweg nodig is",
            "Het opschrijven, en eerst meer over kabels lezen"
          ],
          "answer": "Meteen vragen waarvoor die omweg nodig is",
          "why": "Wie er al jaren werkt, ziet zo’n kabelroute niet meer. Jouw vraag haalt de reden boven tafel, of laat zien dat niemand hem nog weet. Een beginner mag dat vragen, hoe simpel het ook klinkt. In een tekening staat wel hoe de kabel loopt, maar niet waarom."
        }
      ],
      "practice": [
        {
          "q": "Een projectleider is nieuw in een vak en zegt vaak: “Ik weet hier niets van.” Dat kan eerlijk zijn, maar ook een excuus. Welk gedrag wijst op een excuus? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Week na week dezelfde basisvraag stellen",
            "Vragen waarom de kabel zo dik moet zijn",
            "Het antwoord opschrijven en later gebruiken",
            "Vragen stellen zonder ooit kennis op te bouwen",
            "Vragen wat een besluit voor de datum betekent"
          ],
          "answers": [
            "Week na week dezelfde basisvraag stellen",
            "Vragen stellen zonder ooit kennis op te bouwen"
          ],
          "why": "Wie eerlijk is over wat hij niet weet, doet iets met het antwoord en vraagt de volgende keer iets nieuws. Stelt hij steeds dezelfde vraag, dan kost dat de experts tijd en gaan ze hem ontwijken. Dat heet valse bescheidenheid."
        },
        {
          "q": "Deze vier gewoontes helpen als je in een vak werkt dat je niet kent. Welke omschrijving hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Nieuwsgierigheid",
              "De wens om te begrijpen hoe iets echt werkt"
            ],
            [
              "Intellectuele bescheidenheid",
              "Weten dat je beeld fout of onvolledig kan zijn"
            ],
            [
              "Naïeve vraag",
              "Een basisvraag die een insider niet zou stellen"
            ],
            [
              "Beginnersgeest",
              "Fris naar een vak kijken, zonder aan te nemen dat je het weet"
            ]
          ],
          "why": "Nieuwsgierig zijn laat je doorvragen, en bescheidenheid laat je toegeven dat je het mis kunt hebben. Samen maken ze dat je de simpele vraag durft te stellen. Die is vaak nuttig, omdat insiders aan zaken gewend zijn die een nieuwe ziet."
        }
      ],
      "situation": {
        "scene": "Voortgangsoverleg met een automatiseringsleverancier. Hun PLC-programmeur legt een vertraging uit en gebruikt drie woorden die je niet kent: “safety-PLC”, “SIL” en “validatie”. De productiemanager van de klant zit erbij en kijkt even naar jou.",
        "ask": "Wat zeg je?",
        "model": "“Even checken of ik het volg, want dit is belangrijk voor de datum. Een safety-PLC is de aparte besturing die de cel veilig stopt, toch? En SIL, waar staat dat voor, en verandert het niveau hoeveel we moeten testen?” Dan: “Dus in gewone woorden: het veiligheidsdeel moet apart bewezen worden, en dat zijn de twee weken. Wat zou jou helpen het sneller te doen?” (Voor jou: SIL, safety integrity level, zegt hoe betrouwbaar een veiligheidsfunctie moet zijn; een hoger niveau betekent meer bewijs en meer testen.)",
        "rubric": [
          "Vraagt open in plaats van mee te knikken",
          "Koppelt de vragen aan het gevolg voor het project",
          "Vat samen in gewone woorden en gaat naar wat helpt"
        ],
        "pushback": {
          "lines": [
            "“Ik kan de hele veiligheidsnorm uitleggen, maar eerlijk gezegd hebben we nu geen tijd voor een cursus.”",
            "“Als je niet weet wat SIL is, moet je je misschien inlezen voor het overleg.”"
          ],
          "model": "“Terecht, ik lees me in, en ik heb de cursus niet nodig. Ik heb één ding nodig: verandert het veiligheidsniveau de testtijd, ja of nee, en hoeveel? Dan weet de productiemanager waar hij op moet plannen. De rest zoek ik vanavond op en check ik morgen in vijf minuten bij je.”",
          "rubric": [
            "Accepteert het punt zonder uitgebreid excuus",
            "Versmalt zijn vraag tot wat het project nodig heeft",
            "Belooft de rest zelf te leren, met een moment"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden het verschil uit tussen echte en valse bescheidenheid, met van elk een voorbeeld uit een project.",
      "terms": [
        {
          "term": "Nieuwsgierigheid",
          "def": "De wens om te begrijpen hoe iets echt werkt, te zien aan echte vragen en doorvragen."
        },
        {
          "term": "Intellectuele bescheidenheid",
          "def": "Weten en zeggen dat je beeld fout of onvolledig kan zijn (beschreven door psychologen zoals Leary)."
        },
        {
          "term": "Dunning-Krugereffect",
          "def": "De bevinding (Dunning en Kruger, 1999) dat mensen met de minste vaardigheid in een taak hun prestatie het meest overschatten; de grootte ervan staat ter discussie."
        },
        {
          "term": "Beginnersgeest",
          "def": "Fris naar een vak kijken, zonder aan te nemen dat je het al weet, zodat je ziet wat insiders vanzelfsprekend vinden."
        },
        {
          "term": "Naïeve vraag",
          "def": "Een basisvraag die een insider niet zou stellen, zoals “wat gebeurt er als dit uitvalt?”, die vaak verborgen aannames blootlegt."
        }
      ]
    },
    {
      "id": "pm.outside.credibility",
      "gist": "Buiten je vak verdien je vertrouwen met het proces: nakomen wat je zegt en weinig eigenbelang, want eigenbelang deelt al het andere.",
      "title": "Geloofwaardig zonder vakkennis",
      "pre": [
        {
          "q": "Twee projectleiders kennen het vak van hun experts niet. Bij Sara komen de experts vanzelf langs met problemen, bij haar collega niet. Wat doet Sara waarschijnlijk anders?",
          "options": [
            "Ze leest zich ’s avonds in en praat mee over de techniek",
            "Ze houdt slecht nieuws weg bij de sponsor, zodat er rust is",
            "Ze laat hen vrij en vraagt pas op de einddatum hoe het staat",
            "Ze komt na wat ze belooft en is niet bezig met haar eigen naam"
          ],
          "answer": "Ze komt na wat ze belooft en is niet bezig met haar eigen naam",
          "why": "Experts vinden het meestal niet erg dat je hun vak niet kent. Ze letten erop of ze op je kunnen rekenen en of het je om het project gaat. Half begrepen vaktaal valt door de mand. Slecht nieuws verzwijgen of niets vragen helpt hen niet als er iets vastzit."
        }
      ],
      "parts": [
        {
          "id": "trust",
          "title": "De vertrouwensformule",
          "teach": [
            "Geloofwaardigheid is de mate waarin mensen geloven wat je zegt en verwachten dat je levert. Buiten je vak verdien je die niet met inhoud, dus verdien je hem met het proces.\n\nDavid Maister, Charles Green en Robert Galford (The Trusted Advisor, 2000) geven een vertrouwensformule (trust equation): vertrouwen is geloofwaardigheid plus betrouwbaarheid plus nabijheid (intimacy), gedeeld door eigenbelang. Het is een model, geen meting, maar het laat zien waar je kunt winnen."
          ],
          "why": [
            "Mensen vertrouwen je als ze geloven wat je zegt, verwachten dat je levert en zich veilig voelen, maar ze korten dat in als je jezelf lijkt te dienen. Dus ook buiten je vak win je vertrouwen via het proces."
          ],
          "simpler": [
            "Denk aan een loodgieter die je thuis laat komen. Je vertrouwt de loodgieter als die het werk kent, op tijd komt en zorgvuldig met je huis omgaat. Merk je dat het vooral om snel geld draait, dan twijfel je aan alles."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "reliable",
          "title": "Betrouwbaarheid en nabijheid",
          "teach": [
            "Betrouwbaarheid: doen wat je zei, wanneer je het zei. Het verslag gaat dezelfde dag rond, de actielijst klopt, het overleg begint op tijd. Klein, saai, en het is wat experts het eerst opvalt.\n\nNabijheid in de formule betekent dat mensen zich veilig voelen om je dingen te vertellen, ook slecht nieuws. Die bouw je door de boodschapper niet te straffen."
          ],
          "why": [
            "Experts merken kleine betrouwbare daden op, omdat ze die zelf kunnen controleren. Slecht nieuws bereikt alleen mensen die de boodschapper niet straffen, dus een gevoel van veiligheid houdt je op de hoogte."
          ],
          "simpler": [
            "Denk aan een bus die elke ochtend op tijd vertrekt. Niemand klapt, maar juist daarom plannen mensen hun dag eromheen. Passagiers waarschuwen de chauffeur voor een losse stoel ook alleen als eerdere waarschuwingen werden bedankt."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "self",
          "title": "Eigenbelang deelt alles",
          "teach": [
            "Eigenbelang (self-orientation) is hoe sterk je op jezelf gericht lijkt: je imago, je rapportage, gelijk krijgen. Het staat onder de streep, dus het deelt al het andere. Experts voelen snel een projectleider die liever een groene status voor zijn manager heeft dan een werkend systeem.\n\nGeloofwaardigheid zelf betekent buiten je vak: de planning, de risico’s en de besluiten beter kennen dan wie ook, en eerlijk zijn over wat je niet weet."
          ],
          "why": [
            "Eigenbelang staat onder de deellijn omdat het op alles erboven werkt. Als een projectleider lijkt te werken voor het eigen imago, ziet zelfs dezelfde betrouwbare daad eruit als een tactiek."
          ],
          "simpler": [
            "Denk aan een verkoopster die duidelijk op commissie uit is. Hoe beleefd het advies ook is, je hoort de verkooppraat erachter. Dezelfde woorden van een verkoopster die wil dat je het juiste product vindt, klinken veel betrouwbaarder."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "followup",
          "title": "Opvolging als zichtbaar bewijs",
          "teach": [
            "Opvolging is het zichtbare bewijs: wat je zei na te jagen, jaag je na, en je koppelt terug. “Vorige week vroeg je me om de belastinggegevens (load data) van de fabriek. Hier zijn ze, en de open vraag over de piekbelasting ligt tot vrijdag bij de fabrieksengineer.”\n\nEen klassieke fout is geleend gezag: “De sponsor wil dit.” Het werkt één keer en kost je elke keer daarna."
          ],
          "why": [
            "Opvolging maakt van een belofte een zichtbaar feit. Mensen zien geen bedoelingen, alleen wat er terugkomt, dus terugkoppelen is hoe je betrouwbaarheid iets wordt dat ze kunnen controleren."
          ],
          "simpler": [
            "Denk aan een pakketje met een trackingnummer. Omdat je het stap voor stap kunt volgen, maak je je geen zorgen meer. Zeggen dat je iets gaat najagen is de belofte; terugkoppelen is het trackingnummer."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "bluff",
          "title": "Niet bluffen, geen geleend gezag",
          "teach": [
            "Waar mensen het oneens zijn: sommige coaches zeggen “fake it till you make it”, doe zelfverzekerd in een vak dat je niet kent. Experts prikken er meestal binnen één overleg doorheen, en als je eenmaal betrapt bent op bluffen, wordt elke volgende uitspraak betwijfeld.\n\nEen scherpe vraag aan jezelf na een overleg: “Heb ik alles gedaan wat ik vorige keer beloofde, en heeft iemand me vandaag slecht nieuws verteld?” Zo niet, dan klopt er iets niet in de formule."
          ],
          "why": [
            "Bluffen is gokken dat niemand controleert, en experts controleren snel. Zodra een bewering leeg blijkt, moet de luisteraar ook alle andere beweringen betwijfelen, dus de kosten zijn veel groter dan de winst."
          ],
          "simpler": [
            "Denk aan een student die bij een mondeling tentamen bluft. De examinator ontdekt een fout antwoord en gaat de rest ook betwijfelen. Daarna wordt zelfs elk juist antwoord met argwaan gecontroleerd."
          ],
          "example": {
            "kind": "faded",
            "text": "Je leidt de klantkant van een kabelproject met de netbeheerder. In maand 1 beloofde je de engineer van de netbeheerder de geplande belasting van de fabriek (hoeveel vermogen de nieuwe machines gaan trekken) “volgende week”. Het duurde drie weken. Sindsdien beantwoordt ze je mails traag en zet ze haar manager in de cc.\n\nIn het volgende overleg zegt ze wat scherp: “We zien wel of de fabriek deze keer levert.”",
            "ask": "Welk deel van de vertrouwensformule is beschadigd, en wat zou jij doen?",
            "reveal": "Betrouwbaarheid, en een beetje nabijheid. Leg niet uitgebreid uit. Benoem het: “Je hebt gelijk, ik beloofde de belastinggegevens in één week en het werden er drie. Dat maakte jouw planning lastiger.”\n\nHerstel dan met kleine, nagekomen beloftes: “Voor de volgende punten geef ik je een datum waar ik zeker van ben, en ik zeg het een dag van tevoren als het schuift.” Kom de volgende drie beloftes precies na. Vertrouwen komt terug in daden, meestal trager dan het ging."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Hij kent het verschil tussen een transformator en een broodrooster niet, maar als hij zegt dat het geregeld is, is het geregeld.”",
      "recall": [
        {
          "q": "Volgens een bekende formule groeit vertrouwen door drie dingen, maar één ding maakt het kleiner, hoe goed de rest ook is. Welk gedrag van een projectleider hoort bij dat ene?",
          "hint": "Denk aan een adviseur die je niet vertrouwde, al kende die zijn vak.",
          "options": [
            "Hij geeft toe dat hij een technisch woord niet kent",
            "Hij vertelt vaak hoe goed dit project is voor zijn carrière",
            "Hij stuurt één keer een verslag een dag te laat",
            "Hij vergeet een keer te vragen hoe het met iemand gaat"
          ],
          "answer": "Hij vertelt vaak hoe goed dit project is voor zijn carrière",
          "why": "Dat ene is eigenbelang. Denken experts dat je vooral aan jezelf denkt, dan geloven ze ook je kennis en je beloftes minder. De drie andere zijn geloofwaardigheid, betrouwbaarheid en nabijheid. Een foutje daarin maak je weer goed, en toegeven dat je iets niet weet helpt juist."
        },
        {
          "q": "Een projectleider zonder technische achtergrond wil geloofwaardig zijn bij een team van experts. Waar bouwt hij die geloofwaardigheid op?",
          "options": [
            "Een gat in zijn kennis liever niet toegeven, zodat de experts hun vertrouwen houden",
            "De technische inhoud bijna net zo goed kennen als de experts",
            "Duidelijk laten merken dat de sponsor achter hem staat",
            "Planning, risico’s en besluiten het best kennen, en eerlijk zijn over gaten"
          ],
          "answer": "Planning, risico’s en besluiten het best kennen, en eerlijk zijn over gaten",
          "why": "De experts weten altijd meer van de techniek dan jij, en dat hoeft niet erg te zijn. Ze willen dat jij weet wat er wanneer moet gebeuren en wie wat besluit. Zeg je eerlijk wat je niet weet, dan leggen ze het uit. Doe je alsof, dan merken ze dat snel."
        },
        {
          "q": "Je zegt tegen een expert steeds “de sponsor wil dit”. Wat is het probleem met dat geleende gezag?",
          "options": [
            "Het kost de sponsor te veel tijd",
            "Het vertraagt besluiten, want de sponsor moet het bevestigen",
            "Het werkt één keer en verzwakt je elke keer daarna",
            "Experts weten niet wie de sponsor is"
          ],
          "answer": "Het werkt één keer en verzwakt je elke keer daarna",
          "why": "De eerste keer doet hij het nog, omdat de sponsor belangrijk is. Daarna denkt hij: jij hebt zelf geen reden, dus ik kan beter meteen met de sponsor praten. Leg uit waarom iets nodig is, dan luistert hij ook als de sponsor er niet bij is."
        },
        {
          "lintOk": "Uitgebreid uitleggen is de gewone reflex na een gemiste belofte; de les zegt dat vertrouwen via nagekomen beloftes terugkomt.",
          "q": "Je bent een belofte aan een expert niet nagekomen. Wat herstelt het vertrouwen het snelst?",
          "options": [
            "Het kort benoemen, en daarna de volgende beloftes precies nakomen",
            "Een kleine wederdienst aanbieden om het goed te maken",
            "De sponsor vragen het met haar glad te strijken",
            "Uitgebreid uitleggen waarom het gebeurde, zodat ze jouw kant begrijpt"
          ],
          "answer": "Het kort benoemen, en daarna de volgende beloftes precies nakomen",
          "why": "Dat je het zelf noemt, laat zien dat je het serieus neemt. Daarna telt alleen wat ze ziet: doe je nu wel wat je zegt? Een lange uitleg klinkt als een smoes, en een cadeautje verandert niets aan de vraag of ze op je kan rekenen."
        },
        {
          "q": "Teamlid Sanne vertelt je dat iets vertraging heeft. Je wilt dat mensen je slecht nieuws blijven brengen, omdat ze zich veilig bij je voelen. Wat doe je?",
          "options": [
            "Haar bedanken, en uitzoeken bij wie de vertraging ontstond",
            "Haar bedanken, en vragen waarmee je haar kunt helpen",
            "Haar bedanken, en de volgende keer om een oplossing vragen",
            "Haar bedanken, en het zelf verder met de sponsor regelen"
          ],
          "answer": "Haar bedanken, en vragen waarmee je haar kunt helpen",
          "why": "Ze bracht slecht nieuws en kreeg hulp, dus de volgende keer komt ze weer. Zoek je wie het deed, of vraag je om een oplossing, dan wacht ze langer. Neem je het over, dan bedoel je het goed, maar je weet nog niet wat zij nodig heeft en het gaat over haar hoofd heen."
        }
      ],
      "practice": [
        {
          "q": "Je wilt dat experts je serieus nemen. Welke omschrijving hoort bij elk van deze vier dingen?",
          "kind": "match",
          "pairs": [
            [
              "Geloofwaardigheid",
              "Mensen geloven wat je zegt en verwachten dat je levert"
            ],
            [
              "Betrouwbaarheid",
              "Doen wat je zei, wanneer je het zei"
            ],
            [
              "Eigenbelang",
              "Hoe sterk je op jezelf gericht lijkt"
            ],
            [
              "Opvolging",
              "Najagen wat je beloofde en terugkoppelen"
            ]
          ],
          "why": "Geloofd worden en doen wat je zegt bouwen vertrouwen op, en opvolging maakt dat zichtbaar. Eigenbelang werkt andersom: hoe meer je op jezelf gericht lijkt, hoe minder de rest telt."
        },
        {
          "q": "Je leidt experts en kent hun vak zelf niet. Ze moeten dus op jou kunnen vertrouwen. Waarmee maak je dat vertrouwen kapot? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Je zegt telkens: “de sponsor wil dit”",
            "Je stuurt de notulen dezelfde dag nog rond",
            "Je laat een afgesproken datum schuiven en zegt niets",
            "Je vertelt slecht nieuws op de dag dat je het hoort",
            "Je let vooral op hoe je bij je manager overkomt"
          ],
          "answers": [
            "Je zegt telkens: “de sponsor wil dit”",
            "Je laat een afgesproken datum schuiven en zegt niets",
            "Je let vooral op hoe je bij je manager overkomt"
          ],
          "why": "Zeg je steeds dat het van de sponsor moet, dan denken experts dat je zelf geen reden hebt. Schuift een datum zonder bericht, dan rekenen ze niet meer op je. En wie vooral zelf goed wil lijken, krijgt problemen pas laat te horen. Snel en open zijn helpt juist."
        }
      ],
      "situation": {
        "scene": "MES-project bij een maker van metalen onderdelen, maand 3. De lead developer van de leverancier zegt je op de gang: “Je laatste twee statusrapporten waren groener dan de werkelijkheid. Mijn team heeft het gemerkt.”",
        "ask": "Wat zeg je tegen hem?",
        "model": "“Dank dat je het zo direct zegt. Je hebt gelijk, ik heb naar boven afgerond, deels omdat ik de sponsor goed nieuws wilde geven. Daar hebben jij en het project niks aan. Vanaf deze week schrijf ik de status op basis van het bewijs van jouw team, en laat ik je het rapport zien voordat het verstuurd wordt. Is er iets in het vorige dat je nu gecorrigeerd wilt hebben?”",
        "rubric": [
          "Bedankt hem en geeft het toe zonder excuses",
          "Benoemt het eigenbelang eerlijk",
          "Verandert het proces zodat het niet terugkomt, en nodigt uit tot correctie"
        ],
        "pushback": {
          "lines": [
            "“Mij het rapport laten zien is aardig, maar je zwakt het toch weer af als de sponsor duwt.”",
            "“Eerlijk, waarom zou mijn team jou slecht nieuws vertellen als het toch gekleurd naar boven gaat?”"
          ],
          "model": "“Dat is de echte test, en die zie je in de volgende stuurgroep. Als de data oranje zegt, zeg ik oranje, en zeg ik wat we nodig hebben om groen te worden. Als ik het afzwak, spreek me erop aan waar de sponsor bij is. Slecht nieuws van jouw team gaat naar boven met jullie naam bij het bewijs, niet bij de schuld.”",
          "rubric": [
            "Accepteert dat vertrouwen getoond moet worden, niet beloofd",
            "Geeft een concrete, controleerbare toezegging",
            "Maakt het veilig om slecht nieuws te brengen"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden de vertrouwensformule uit en zeg welk deel jij in een project het lastigst volhoudt.",
      "terms": [
        {
          "term": "Geloofwaardigheid",
          "def": "Hoeveel mensen geloven wat je zegt en verwachten dat je levert."
        },
        {
          "term": "Vertrouwensformule",
          "def": "Een model van Maister, Green en Galford (2000): vertrouwen = (geloofwaardigheid + betrouwbaarheid + nabijheid) ÷ eigenbelang."
        },
        {
          "term": "Betrouwbaarheid",
          "def": "Doen wat je zei, wanneer je het zei, ook de kleine dingen."
        },
        {
          "term": "Eigenbelang",
          "def": "Hoe sterk je op jezelf, je imago of gelijk krijgen gericht lijkt; in de vertrouwensformule deelt het al het andere."
        },
        {
          "term": "Opvolging",
          "def": "Zichtbaar najagen wat je zei na te jagen, en terugkoppelen."
        }
      ]
    },
    {
      "id": "pm.outside.keep",
      "gist": "Het doel, de risico’s en de besluiten geef je nooit uit handen: je delegeert taken, geen eindverantwoordelijkheid.",
      "title": "Wat je nooit uit handen geeft",
      "pre": [
        {
          "q": "De leverancier van een robotcel wil de duurtest schrappen: dat scheelt een week. Gevaarlijk is dat niet, maar de cel kan straks vaker stilvallen. Wie hoort hierover te beslissen?",
          "options": [
            "De leverancier, want hij kent de techniek het best",
            "De sponsor, want hij draagt de gevolgen voor het resultaat",
            "Het hoofd techniek, want zijn mensen repareren de cel",
            "De projectleider, want hij bewaakt dagelijks de planning"
          ],
          "answer": "De sponsor, want hij draagt de gevolgen voor het resultaat",
          "why": "Een week winnen tegen meer kans op stilstand is geen technische keuze, maar een afweging. Die hoort bij wie voor het resultaat instaat. De leverancier en het hoofd techniek geven advies, en de projectleider legt het voor. Zelf beslissen mag hij alleen binnen de marge die vooraf is afgesproken."
        }
      ],
      "parts": [
        {
          "id": "three",
          "title": "Doel, risico’s en besluiten blijven jouw",
          "model": { "id": "pm.outside.keep.three", "after": 0 },
          "teach": [
            "Veel van de inhoud kun je uit handen geven, maar drie dingen blijven bij jou: het doel, de risico’s en de besluiten. Geef je die weg, dan leid je het project niet meer; dan rapporteer je erover.\n\nHet projectdoel is het resultaat in één regel waarvoor het project bestaat, met een getal en een datum. Experts optimaliseren hun deel; alleen jij blijft vragen of de delen samen nog het doel opleveren."
          ],
          "why": [
            "Het doel, de risico’s en de besluiten bepalen waarvoor het project er is en wat het mag kosten. Experts optimaliseren hun eigen onderdeel, dus als deze drie naar hen gaan, bewaakt niemand het geheel."
          ],
          "simpler": [
            "Denk aan een havenmeester. Loodsen, sleepbootbemanningen en havenarbeiders doen elk hun eigen taak, maar de havenmeester houdt het doel, de zorgen over het weer en de eindbeslissing over wanneer schepen binnenkomen. Gaat dat naar anderen, dan geeft de havenmeester alleen nog berichten door."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "accountable",
          "title": "Eindverantwoordelijk en de RACI",
          "teach": [
            "Wie eindverantwoordelijk (accountable) is, staat in voor het resultaat, wie het werk ook doet. In een RACI, een tabel van wie Responsible is (het doet), Accountable (ervoor instaat), Consulted (vooraf gevraagd) en Informed (achteraf geïnformeerd), heeft elke taak precies één A.\n\nDe experts zijn vaak de R. De A voor het resultaat van het project ligt bij de sponsor; de A voor de planning en het risicobeeld bij jou. Je delegeert taken, geen eindverantwoordelijkheid."
          ],
          "why": [
            "Iemand moet voor het resultaat instaan, anders kan iedereen naar een ander wijzen als het misgaat. Eén A per taak maakt dat zichtbaar, terwijl experts het werk nog steeds als R kunnen doen."
          ],
          "simpler": [
            "Denk aan het uitje van een sportclub. Meerdere ouders rijden mee, maar de organisator die op het formulier staat, antwoordt aan de club voor elk kind. Stond elke ouder erop, dan zou niemand echt antwoorden."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "risks",
          "title": "Het risicoregister in handen",
          "teach": [
            "Risico’s: houd een risicoregister bij, een lijst van wat er mis kan gaan, hoe waarschijnlijk, hoe erg, wat je eraan doet en wie eigenaar is. Experts zijn eigenaar van de technische risico’s erin; jij van het register zelf en van het gesprek over wat aanvaardbaar is.\n\nDe fout: “De leverancier regelt de risico’s.” Dan worden de risico’s beheerst tegen de doelen van de leverancier, zoals binnen budget blijven, niet tegen de jouwe."
          ],
          "why": [
            "Een leverancier beheert risico’s langs de eigen doelen, zoals binnen het eigen budget opleveren. Een register in jouw handen zorgt dat risico’s worden afgewogen tegen de doelen van het project."
          ],
          "simpler": [
            "Denk aan een dakreparatie door een aannemer die zegt dat de risico’s bij de aannemer liggen. Het risico van de aannemer is geld verliezen aan de klus, niet jouw natte woonkamer. Daarom houd je zelf een lijst bij van wat er mis kan gaan."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "decisions",
          "title": "Een besluitenlog bijhouden",
          "teach": [
            "Besluiten: houd een besluitenlog (decision log) bij, een simpele lijst van wat er besloten is, door wie, op welke datum en waarom. Die voorkomt dat dezelfde discussie terugkomt en beschermt je als mensen het zich anders herinneren.\n\nDe expert adviseert; de juiste persoon beslist; jij zorgt dat het besluit genomen, vastgelegd en gecommuniceerd wordt. Een besluit dat niemand vastlegt, is in de praktijk nooit genomen."
          ],
          "why": [
            "Een opgeschreven besluit voorkomt dat mensen het heropenen of het anders onthouden. Zonder vastlegging laat een keuze die niemand noteerde niemand aanspreekbaar en geen spoor om van te leren."
          ],
          "simpler": [
            "Denk aan een getekende kassabon van een reparatie. Weken later zegt de winkel dat je nooit betaald hebt, en iedereen herinnert het zich anders. Het papier beslist de discussie. Een besluit dat niemand opschreef, is makkelijk te ontkennen."
          ],
          "ask": [
            "r4",
            "c0",
            "c1"
          ]
        },
        {
          "id": "tradeoff",
          "title": "Technische keuze of afweging?",
          "teach": [
            "Waar het lastig wordt: experts brengen een besluit soms als puur technisch terwijl het eigenlijk een zakelijke afweging (trade-off) is. “We slaan die test over” is eigenlijk “we accepteren meer risico om een week te winnen”. Jouw taak is het terug te vertalen naar doel, risico en kosten, en het voor te leggen aan wie eindverantwoordelijk is.\n\nEen scherpe vraag: “Is dit een technische keuze, of kiezen we tussen tijd, kosten en risico?”"
          ],
          "why": [
            "Experts bekijken een keuze door hun eigen vak, dus een afweging tussen tijd, kosten en risico kan puur technisch klinken. Vertaal je die terug naar die drie, dan kan wie voor het resultaat instaat de afweging maken."
          ],
          "simpler": [
            "Denk aan een monteur die zegt dat het overslaan van de remcontrole puur technisch is. In werkelijkheid is de keuze: een uur besparen en de remmen riskeren. De autobezitter beslist dat, zodra de monteur het hardop zegt."
          ],
          "example": {
            "kind": "faded",
            "text": "Project met de netbeheerder, maand 5. De projectleider van de installateur mailt je: “Om de datum te halen zetten we de nieuwe schakelinstallatie onder spanning zonder de volledige test van de beveiligingsinstellingen; die doen we in de eerste week van bedrijf. Technisch is het prima.” Beveiligingsinstellingen (protection settings) bepalen wanneer de installatie bij een storing de stroom afschakelt. De productiemanager van de fabriek staat in de cc en antwoordt: “Top, houd de datum!”",
            "ask": "Wat doe je met deze mail?",
            "reveal": "Dit wordt als technisch gebracht maar het is een risicobesluit. Keur het niet goed in de mailwisseling en laat het enthousiasme van de productiemanager het niet beslissen.\n\nVraag de installateur en de engineer van de netbeheerder schriftelijk wat het risico is, hoe waarschijnlijk en hoe erg: een onterechte afschakeling legt de fabriek stil; een gemiste afschakeling kan apparatuur beschadigen. Zet het op één A4 met de opties (de datum halen met dat risico, of een week later volledig getest) en laat de sponsor beslissen. Leg het vast in de besluitenlog."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Maak je daar niet druk om, dat is een technisch detail.” Soms klopt dat. Soms is het je grootste risico.",
      "recall": [
        {
          lintOk: 'De opties zijn vier taken op het project met de robotcel uit de vraag',
          "q": "Je leidt de bouw van een robotcel en hebt te veel op je bord. Een ervaren engineer wil taken van je overnemen. Welke taak geef je hem niet?",
          "options": [
            "De testplannen voor de cel opstellen en laten uitvoeren",
            "De technische risico’s beschrijven en de kans erop schatten",
            "Nagaan of de delen samen nog het doel van het project halen",
            "De actielijst van de technische taken bijhouden en nabellen"
          ],
          "answer": "Nagaan of de delen samen nog het doel van het project halen",
          "why": "Een expert maakt zijn eigen deel zo goed mogelijk. Of alles samen nog oplevert waarvoor het project bestaat, vraagt niemand als jij het niet doet. De technische risico’s kan hij beter beschrijven dan jij; wat ermee gebeurt, blijft bij jou. Doel, risico’s en besluiten geef je nooit helemaal weg."
        },
        {
          "lintOk": "Twee of zoveel als nodig zijn de echte misverstanden over de A in RACI.",
          "q": "Je maakt een tabel met wie wat doet in je project, een RACI. Per taak zet je er ook in wie Accountable is: wie ervoor instaat dat het goed komt. Hoeveel mensen zet je daar bij één taak neer?",
          "options": [
            "Eén: degene die jij erop aanspreekt",
            "Twee: wie het uitvoert en zijn manager",
            "Twee: iemand van de klant en iemand van jou",
            "Zoveel als er aan de taak meewerken"
          ],
          "answer": "Eén: degene die jij erop aanspreekt",
          "why": "Staan er twee namen, dan denkt ieder dat de ander oplet, en bij een probleem wijzen ze naar elkaar. Ook klant en leverancier samen werkt dus niet. Met één naam weet je wie je belt. Wie de taak uitvoert, krijgt in de tabel een andere letter, de R."
        },
        {
          "lintOk": "Verlies van garantie is een geloofwaardige zakelijke zorg bij risico’s bij de leverancier; de les wijst op verschil in doelen.",
          "q": "Je leidt een project voor een klant. Een leverancier zegt: “Laat de risico’s maar aan ons over.” Wat is het grootste gevaar als je dat doet?",
          "options": [
            "Jij bent dan niet meer verantwoordelijk als het misgaat",
            "De klant verliest daardoor het recht op garantie",
            "De leverancier rekent dat later als extra werk",
            "Hij let dan vooral op wat voor hemzelf slecht uitpakt"
          ],
          "answer": "Hij let dan vooral op wat voor hemzelf slecht uitpakt",
          "why": "De leverancier wil binnen zijn budget blijven. Dat jouw klant een week stilstaat, is voor hem misschien geen groot risico, en dan hoor je het te laat. Jij blijft er wel voor verantwoordelijk. Laat hem dus meewerken, maar houd zelf de lijst bij."
        },
        {
          "q": "Een expert zegt: “Die test slaan we over, dat is iets technisch.” Jij kunt de techniek niet beoordelen. Met welke vraag ontdek je of dit toch een besluit voor de sponsor is?",
          "options": [
            "“Hoeveel dagen kost die test ons in de planning?”",
            "“Wat kan er later misgaan als we hem overslaan?”",
            "“Hebben jullie dit bij andere projecten ook gedaan?”",
            "“Hoe gaat die test in zijn werk, en wat meet hij?”"
          ],
          "answer": "“Wat kan er later misgaan als we hem overslaan?”",
          "why": "Kan er later iets misgaan waar het project last van heeft, dan kiezen jullie tussen tijd en risico. Dat is geen technische keuze meer. Hoeveel dagen het scheelt is de volgende vraag: die laat zien wat je wint, maar niet wat je ervoor inlevert."
        },
        {
          "q": "De sponsor besluit op de gang met twee experts om een levering uit te stellen. Bij het vorige project begon zo’n discussie drie maanden later opnieuw, omdat iedereen zich iets anders herinnerde. Wat doe je?",
          "options": [
            "De twee experts laten mailen of ze het ermee eens zijn",
            "Noteren wie dit besloot, op welke dag en om welke reden",
            "Het besluit met de reden in het teamoverleg vertellen",
            "De planning aanpassen en de nieuwe datum rondsturen"
          ],
          "answer": "Noteren wie dit besloot, op welke dag en om welke reden",
          "why": "Over drie maanden kan iedereen het nalezen, met de reden erbij, en hoeft het gesprek niet over. Vertellen in het overleg is een goede tweede stap, zodat het team het weet. Maar ook dat onthoudt ieder op zijn eigen manier. Zo’n lijst heet een besluitenlog."
        }
      ],
      "practice": [
        {
          "q": "Je leidt een project en wilt overzicht houden over rollen, risico’s en keuzes. Welke omschrijving hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Eindverantwoordelijk",
              "Instaan voor het resultaat, wie het werk ook doet"
            ],
            [
              "RACI",
              "Een tabel van wie doet, instaat, wordt gevraagd en wordt geïnformeerd"
            ],
            [
              "Risicoregister",
              "Een lijst van wat mis kan gaan en wie het beheert"
            ],
            [
              "Besluitenlog",
              "Een lijst van wat besloten is, door wie, wanneer en waarom"
            ]
          ],
          "why": "Eén iemand staat in voor het resultaat, en in de RACI-tabel zie je wie dat is en wie het werk doet. In het risicoregister staat wat nog mis kan gaan. In het besluitenlog zoek je op wat er is afgesproken, zodat je dezelfde discussie niet twee keer voert."
        },
        {
          "q": "Experts bouwen een robotcel en jij leidt het project. Je geeft veel werk uit handen. Wat blijft toch jouw taak? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Bewaken waar het project voor bedoeld is",
            "Testen of de noodstoppen technisch goed werken",
            "De lijst met risico’s bijhouden en bespreken wat je accepteert",
            "Bepalen hoe het schakelbord technisch in elkaar zit",
            "Bepalen hoe de robot wordt geprogrammeerd"
          ],
          "answers": [
            "Bewaken waar het project voor bedoeld is",
            "De lijst met risico’s bijhouden en bespreken wat je accepteert"
          ],
          "why": "Iedere expert kijkt vooral naar zijn eigen deel. Iemand moet zien of het geheel nog klopt met het doel, en welke risico’s de klant wil nemen: dat ben jij. Bemoei je je met het schakelbord, de code of de test van de noodstoppen, dan doe je werk waar zij voor zijn opgeleid."
        }
      ],
      "situation": {
        "scene": "Robotcelproject, twee weken voor livegang. De projectleider van de leverancier wil de afgesproken acceptatietest, de test die bewijst dat de cel aan het contract voldoet, inkorten van 8 uur productie naar 2 uur, “want de cel is duidelijk stabiel”. Jij denkt dat die 8 uur er niet voor niks staan, maar je kunt de cel zelf niet beoordelen.",
        "ask": "Hoe pak je het aan?",
        "model": "“Ik kan de stabiliteit zelf niet beoordelen, dus ik beslis het niet op gevoel. De 8 uur staan in het contract om storingen te zien die pas na een tijdje optreden, zoals warmte of slijtage. Als je wilt inkorten, stuur me waar je ‘stabiel’ op baseert, en het risico als we ernaast zitten. Ik leg het voor aan de sponsor van de klant met de mening van de productiemanager, en donderdag besluiten we.”",
        "rubric": [
          "Beslist niet op onderbuikgevoel en laat het niet aan de leverancier",
          "Vraagt het bewijs en het risico schriftelijk",
          "Legt het besluit bij de eindverantwoordelijke, met een datum"
        ],
        "pushback": {
          "lines": [
            "“Je maakt dit politiek. Elke dag wachten kost ons ook geld.”",
            "“Als je onze engineers niet vertrouwt, zeg dat dan.”"
          ],
          "model": "“Ik vertrouw je engineers wel, en ik weet dat de vertraging je geld kost. Juist daarom wil ik het snel en goed besluiten, niet op mijn gevoel of het jouwe. Stuur me vandaag de data, donderdag beslist de sponsor, en wat ze ook besluit gaat in de log, zodat niemand jouw team achteraf iets kan verwijten.”",
          "rubric": [
            "Erkent de kosten en bevestigt het vertrouwen in de mensen",
            "Houdt vast aan wie beslist",
            "Laat zien dat het proces ook de leverancier beschermt"
          ]
        }
      },
      "sayIt": "Leg een nieuwe projectleider in 60 seconden uit wat je nooit uit handen geeft aan de experts, en waarom.",
      "terms": [
        {
          "term": "Projectdoel",
          "def": "Het resultaat in één regel waarvoor het project bestaat, met een getal en een datum."
        },
        {
          "term": "Eindverantwoordelijk",
          "def": "Instaan voor het resultaat, wie het werk ook doet; in een RACI precies één per taak."
        },
        {
          "term": "RACI",
          "def": "Een tabel van wie per taak Responsible, Accountable, Consulted en Informed is."
        },
        {
          "term": "Risicoregister",
          "def": "Een lijst van wat er mis kan gaan, hoe waarschijnlijk en hoe erg, wat je eraan doet en wie eigenaar is."
        },
        {
          "term": "Besluitenlog",
          "def": "Een simpele lijst van wat er besloten is, door wie, wanneer en waarom."
        }
      ]
    },
    {
      "id": "pm.outside.phasequestions",
      "gist": "Je vragen zijn je vakkennis: loop in vaste volgorde scope, aannames, risico’s, schattingen en afhankelijkheden langs.",
      "title": "Vragen per fase",
      "pre": [
        {
          "q": "De installateur zegt dat de nieuwe kabel over 6 weken klaar is. Je wilt weten waardoor dat nog kan uitlopen. Welke vraag stel je?",
          "options": [
            "“Weet je zeker dat je die zes weken haalt?”",
            "“Is dat zes weken in werkdagen of kalenderweken?”",
            "“Kan je team het in vijf als we duwen?”",
            "“Wat moet er kloppen om die zes weken te halen?”"
          ],
          "answer": "“Wat moet er kloppen om die zes weken te halen?”",
          "why": "Hij noemt dan bijvoorbeeld een vergunning, het materiaal of een ploeg die vrij moet zijn. Daar kun je achteraan. Op “weet je het zeker?” is ja het makkelijkste antwoord, en dan weet je nog niets."
        }
      ],
      "parts": [
        {
          "id": "areas",
          "title": "Vijf gebieden met vragen",
          "teach": [
            "Als je de antwoorden niet kunt beoordelen, is de kwaliteit van je vragen je vakkennis. Een vragenset is een korte, vaste lijst vragen die je in een bepaalde fase stelt, welk vak het ook is. Hij werkt voor een database, een kabel of een robot.\n\nVijf gebieden dekken het meeste: scope, aannames, risico’s, schattingen en afhankelijkheden. Stel ze in die volgorde; elk bouwt voort op de vorige."
          ],
          "why": [
            "Elk project, wat het ook bouwt, rust op wat erin zit, wat het aanneemt, wat er mis kan gaan, hoe lang het duurt en waarop het wacht. Een vaste lijst vragen werkt dus in elk vak."
          ],
          "simpler": [
            "Denk aan het lijstje dat je meeneemt naar elke huizenbezichtiging: ruimte, prijs, vocht, geluid, wat er naast ligt. Het werkt voor elk huis, ook als je niets van bouwen weet. Het lijstje doet de controle die jouw kennis niet kan."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "scope",
          "title": "Scope en aannames",
          "teach": [
            "Scope: “Wat hebben we precies aan het eind? Wat zit er uitdrukkelijk niet in?” De tweede helft is het belangrijkst: daar zitten de misverstanden.\n\nEen aanname is iets wat je voorlopig als waar behandelt, zonder bewijs. “Wat nemen we aan dat, als het niet klopt, de planning verandert?” Voorbeeld: “We nemen aan dat het netwerk van de fabriek de nieuwe data aankan.” Schrijf aannames op; elke aanname is een risico tot hij gecheckt is."
          ],
          "why": [
            "Wat buiten de scope blijft is waar misverstanden groeien, omdat elke kant het gat stilzwijgend met de eigen wens vult. Een niet-gecontroleerde aanname werkt als een verborgen risico: het plan rust erop en niemand heeft gekeken."
          ],
          "simpler": [
            "Denk aan het plan voor een picknick. “We nemen eten mee” verbergt wie de drankjes meeneemt. En “het wordt zonnig” is een aanname die niemand aan het weerbericht toetste. In de gaten en de ongecontroleerde gokken gaat de dag mis."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "risk",
          "title": "Risico’s en schattingen",
          "teach": [
            "Een risico is iets wat kan gebeuren en het doel zou schaden. “Waar maak je je het meest zorgen over? Wat ging er mis bij vergelijkbare klussen?” Vraag elke expert apart; in een groep zet de meest senior stem de toon.\n\nEen schatting is een voorspelling van tijd of kosten, geen belofte. “Hoe zeker ben je, en waar is het op gebaseerd?” Vraag om een bandbreedte (range) in plaats van één getal."
          ],
          "why": [
            "Experts in een groep volgen vaak de senior stem, dus risico’s die ertegenin gaan blijven onuitgesproken. Een voorspelling is een gok met een marge, en vragen hoe zeker iemand is en waarop de gok rust, toont die marge."
          ],
          "simpler": [
            "Denk aan het plannen van een feest. Vraag je de gasten samen, dan bepaalt de luidste stem de toon; vraag je ieder apart, dan hoor je dat de tuin geen licht heeft. Vraag bij de kooktijd aan de gastheer hoe zeker die is en waarop die schatting rust."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "depend",
          "title": "Afhankelijkheden zonder eigenaar",
          "teach": [
            "Een afhankelijkheid is iets wat jouw werk van iemand anders nodig heeft voordat het verder kan. “Wat heb je van anderen nodig, en wanneer?” Voorbeelden: de netbeheerder heeft de belastinggegevens van de fabriek nodig voordat hij de kabel kan dimensioneren; de MES-leverancier heeft een koppeling (interface) van het ERP-team nodig.\n\nDe meeste vertragingen in projecten buiten je vak zijn niet technisch. Het zijn afhankelijkheden waar niemand eigenaar van was."
          ],
          "why": [
            "Werk in een team wacht vaak op de uitkomst van een ander team. Niemand aan beide kanten ziet de hele keten, en een wachttijd zonder eigenaar drijft weg tot er vertraging van komt, daarom zijn de meeste vertragingen niet technisch."
          ],
          "simpler": [
            "Denk aan een estafette. De loper kan pas starten als het stokje aankomt. Weet niemand wie het wanneer overgeeft, dan wacht de loper en verliest het team tijd, hoewel iedereen snel liep."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "sets",
          "title": "Wanneer vragen, en fouten",
          "teach": [
            "Wanneer gebruik je de sets: bij de start, bij elke wijziging en voor elk go/no-go-moment. Stel elke keer dezelfde vragen; experts raken eraan gewend en gaan de antwoorden voorbereiden.\n\nEen klassieke fout is ze één keer stellen, bij de kick-off, en de antwoorden archiveren. Een scherpe vraag om elke planningssessie mee af te sluiten: “Wat hebben we vandaag aangenomen dat niemand gecheckt heeft?”"
          ],
          "why": [
            "Plannen veranderen bij elke wijziging en elk go/no-go, dus eerdere antwoorden raken verouderd. Dezelfde vragen herhalen laat experts hun antwoorden voorbereiden, terwijl een kick-offronde alle latere wijzigingen ongecontroleerd laat."
          ],
          "simpler": [
            "Denk aan een tuinier die bodem, licht en water controleert aan het begin van elk seizoen, niet alleen in de lente. Dezelfde controles vangen het probleem als het weer omslaat. Een controle in maart zegt niets over juni."
          ],
          "example": {
            "kind": "worked",
            "text": "Kick-off voor een MES bij een maker van metalen onderdelen. Je loopt met de leverancier en de IT-lead de vijf gebieden door.\n\nScope: “Welke lijnen draaien bij livegang op het MES?” “Lijn 1 en 2. Lijn 3 zit er niet in.”\nAanname: “Wat nemen we aan?” “Dat de machinedata binnenkomt via het bestaande netwerk.” Jij schrijft: niet gecheckt.\nRisico: “Wat ging er elders mis?” “De stamgegevens (master data), de basisgegevens over producten en routings (de volgorde van bewerkingen per product), waren vervuild.”\nSchatting: “Data opschonen?” “Vier tot acht weken, afhankelijk van de staat.”\nAfhankelijkheid: “Wat heb je nodig?” “Een ERP-koppeling van de IT van de klant voor 1 maart.”\n\nVijf vragen, drie nieuwe risico’s, elk een eigenaar."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dat zit niet in de scope.” Fijn om vroeg te horen; vreselijk om bij livegang te horen.",
      "recall": [
        {
          "lintOk": "Bekende reeksen uit projectwerk (de bouwfasen, doelen en stakeholders) als alternatief voor de vijf vraaggebieden.",
          "q": "Je leidt een project in een vak dat je niet kent, en de klant wil een einddatum. Welke vijf dingen zoek je uit, omdat ze bepalen of zo’n datum klopt?",
          "options": [
            "Het budget, de mensen, de mijlpalen, de kwaliteit en de communicatie",
            "De doelen, de betrokkenen, de grenzen, de werkwijze en de evaluatie",
            "Wat erbij hoort, waar je op rekent, de risico’s, de duur en op wie je wacht",
            "De eisen, het ontwerp, de bouw, de test en de overdracht aan de gebruiker"
          ],
          "answer": "Wat erbij hoort, waar je op rekent, de risico’s, de duur en op wie je wacht",
          "why": "Zonder te weten wat erbij hoort, kun je niet schatten. Een aanname die niet klopt of iemand die later levert, schuift de datum ook op. In projecttaal: scope, aannames, risico’s, schattingen en afhankelijkheden. De andere rijtjes zijn nuttig, maar zeggen weinig over de datum."
        },
        {
          "q": "Je vraagt een klant wat het project wel en niet omvat. Welke helft van die vraag voorkomt de meeste misverstanden?",
          "options": [
            "Wat er uitdrukkelijk niet in zit",
            "Wat de volledige scope gaat kosten",
            "Wat we aan het eind opleveren",
            "Wie de scope aftekent"
          ],
          "answer": "Wat er uitdrukkelijk niet in zit",
          "why": "Wat je gaat leveren, staat meestal netjes op papier. Maar de klant denkt er vaak iets bij, zoals de training of het opruimen van oude data, en zegt dat niet. Schrijf je op wat er niet in zit, dan merk je dat meteen, en niet pas aan het eind."
        },
        {
          "q": "Je vraagt vijf experts samen wat er in het project mis kan gaan. De meest ervaren man zegt: “Dat komt wel goed.” De rest knikt. Hoe kom je er het best achter of er toch zorgen zijn?",
          "options": [
            "Vragen wie het risico op zich neemt als het misgaat",
            "Ze daarna één voor één spreken, zonder de anderen",
            "Het nog eens vragen en de tafel rondgaan voor een antwoord",
            "De risicolijst rondsturen, zodat zij die samen aanvullen"
          ],
          "answer": "Ze daarna één voor één spreken, zonder de anderen",
          "why": "De meest ervaren stem heeft de toon gezet. Ook als je de tafel rondgaat of een lijst rondstuurt, ziet de groep wie hem tegenspreekt. Onder vier ogen noemen mensen hun zorg vaak wel. Leg daarna alle zorgen naast elkaar."
        },
        {
          "q": "In een project buiten je vak ligt het werk vaak stil, terwijl de experts niets fout doen. Waardoor komt dat meestal?",
          "options": [
            "De gekozen techniek blijkt in de praktijk niet te werken",
            "De experts hebben hun eigen werk te laag ingeschat",
            "Het wacht op iets van een ander, en niemand let daarop",
            "Er gaat te veel tijd naar overleggen en statusrapporten"
          ],
          "answer": "Het wacht op iets van een ander, en niemand let daarop",
          "why": "De monteur kan bijvoorbeeld pas verder als een ander bedrijf de kabel heeft gelegd. Denkt iedereen dat een ander daarachteraan belt, dan gebeurt er niets. Zet daarom bij alles waar je op wacht een naam en een datum. Daar hoef je het vak niet voor te kennen."
        },
        {
          "q": "De robotleverancier kan de cel pas testen nadat de klant een nieuwe stroomkabel heeft gelegd. Wat voor soort punt is dit voor je planning?",
          "options": [
            "Afhankelijkheid: het werk wacht op iets van iemand anders",
            "Aanname: iets dat voor waar wordt aangenomen zonder bewijs",
            "Schatting: een voorspelling van tijd of kosten",
            "Scope: wat er wel en niet in zit"
          ],
          "answer": "Afhankelijkheid: het werk wacht op iets van iemand anders",
          "why": "Komt de kabel later, dan komt de test ook later, hoe hard de leverancier ook werkt. Schrijf dus op wie de kabel legt en wanneer, en vraag daar vaak naar. Een aanname is iets anders: daar ga je ervan uit dat iets klopt, zonder dat je het hebt nagekeken."
        }
      ],
      "practice": [
        {
          "q": "Je begint aan een project met experts en wilt weten wat er mis kan gaan. Hoe vraag je daar goed naar? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Je praat met de experts één voor één",
            "Je vraagt wat er misging bij klussen die hierop lijken",
            "Je vraagt het de groep en neemt het eerste antwoord over",
            "Je vraagt “Nog risico’s?” en gaat door als niemand reageert",
            "Je vraagt waar ze zich het meest zorgen over maken"
          ],
          "answers": [
            "Je praat met de experts één voor één",
            "Je vraagt wat er misging bij klussen die hierop lijken",
            "Je vraagt waar ze zich het meest zorgen over maken"
          ],
          "why": "Apart durft iemand iets te zeggen wat hij in de groep voor zich houdt. In een groep praat men snel de meest ervaren persoon na. Op “Nog risico’s?” is nee het makkelijkste antwoord. Vraag je naar zorgen of eerdere klussen, dan komt er wel iets."
        },
        {
          "q": "Aan het begin van een project schrijf je deze vier dingen op. Welke omschrijving hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Aanname",
              "Iets dat je voorlopig voor waar aanneemt, zonder bewijs"
            ],
            [
              "Risico",
              "Iets dat kan gebeuren en het doel zou schaden"
            ],
            [
              "Schatting",
              "Een voorspelling van tijd of kosten, geen belofte"
            ],
            [
              "Afhankelijkheid",
              "Iets dat jouw werk eerst van een ander nodig heeft"
            ]
          ],
          "why": "Het verschil telt, want je doet er iets anders mee. Een aanname kijk je na, een risico probeer je kleiner te maken, een schatting stel je bij als je meer weet, en bij een afhankelijkheid bel je de ander op tijd."
        }
      ],
      "situation": {
        "scene": "Eerste overleg met de automatiseringsleverancier over een robotcel. Hun sales engineer zegt: “Standaardcel, we hebben er twintig gebouwd. Twaalf weken na order, geen probleem.” De productiemanager van de klant is blij.",
        "ask": "Welke vragen stel je voordat iemand het gaat vieren?",
        "model": "Ik zou de vijf gebieden doorlopen. “Wat zit er precies in die twaalf weken: levering, installatie, de acceptatietest, training? Wat niet?” “Wat nemen jullie aan over onze kant: vloerruimte klaar, stroom, de doosmaten?” “Wat ging er bij die twintig cellen het vaakst mis?” “Is twaalf weken een gemiddeld geval of een veilig geval?” “Wat hebben jullie van ons nodig, en wanneer?”",
        "rubric": [
          "Dekt de scope af, inclusief wat er niet in zit",
          "Brengt aannames over de kant van de klant boven",
          "Vraagt naar risicogeschiedenis, de basis van de schatting en afhankelijkheden"
        ],
        "pushback": {
          "lines": [
            "“We hebben dit twintig keer gedaan. Je hoeft ons niet zo uit te horen.”",
            "“Als je dat allemaal op papier wilt, beginnen de twaalf weken pas als we het geschreven hebben.”"
          ],
          "model": "“Juist door die twintig cellen vraag ik het: jullie weten wat er misgaat, ik niet. Vijf antwoorden is genoeg, en daar is geen document voor nodig; een mail van vijf regels is prima. Het meeste gaat over wat jullie van ons nodig hebben, zodat wij niet jullie vertraging worden.”",
          "rubric": [
            "Maakt van hun ervaring een reden om te antwoorden",
            "Houdt de vraag klein en praktisch",
            "Brengt de vragen als bescherming van de leverancier"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden de vijf gebieden van de vragenset uit, met bij elk één vraag.",
      "terms": [
        {
          "term": "Vragenset",
          "def": "Een korte, vaste lijst vragen die je in een bepaalde fase stelt, welk vak het ook is."
        },
        {
          "term": "Aanname",
          "def": "Iets wat je voorlopig als waar behandelt, zonder bewijs; een risico tot hij gecheckt is."
        },
        {
          "term": "Risico",
          "def": "Iets wat kan gebeuren en het doel zou schaden."
        },
        {
          "term": "Schatting",
          "def": "Een voorspelling van tijd of kosten, geen belofte; het best als bandbreedte met de basis erbij."
        },
        {
          "term": "Afhankelijkheid",
          "def": "Iets wat jouw werk van iemand anders nodig heeft voordat het verder kan."
        }
      ]
    },
    {
      "id": "pm.outside.fail",
      "gist": "Vraag eerst “Waardoor zou dit mislukken?” en dan “Hoe weet je dat?”, en houd een premortem waarin iedereen eerst opschrijft waarom het project mislukt is.",
      "title": "“Waardoor zou dit mislukken?”",
      "pre": [
        {
          "q": "Het team zegt dat het livegangplan staat. Welke vraag brengt meestal de meeste risico’s boven?",
          "options": [
            "“Stel, het is zes maanden later en de livegang mislukte. Wat gebeurde er?”",
            "“Hoe zeker is iedereen hier eigenlijk van dit plan, op een schaal van één tot tien?”",
            "“Ziet iemand nog risico’s die niet op de lijst staan?”",
            "“Wat kunnen we doen om een paar weken eerder live te gaan?”"
          ],
          "answer": "“Stel, het is zes maanden later en de livegang mislukte. Wat gebeurde er?”",
          "why": "Doen alsof de mislukking al gebeurd is, maakt het makkelijker oorzaken te noemen dan “nog risico’s?”, waar je een snel nee op krijgt."
        }
      ],
      "parts": [
        {
          "id": "two",
          "title": "Twee vragen die het werk doen",
          "teach": [
            "Twee vragen doen meer werk dan alle andere als je de inhoud niet kunt beoordelen: “Waardoor zou dit mislukken?” en “Hoe weet je dat?”\n\nDe eerste vindt risico’s. De tweede toetst de beweringen. Samen laten ze je een plan testen zonder elk detail ervan te snappen."
          ],
          "why": [
            "Zonder de inhoud kun je een plan niet regel voor regel controleren. Deze twee vragen laten de experts de controle doen: de ene laat zwakke plekken benoemen, de andere maakt van een bewering iets dat je kunt zien."
          ],
          "simpler": [
            "Denk aan het kopen van een tweedehands auto zonder verstand van motoren. De motor kun je niet controleren, maar je kunt vragen wat er met deze auto mis kan gaan en hoe de verkoper dat weet. De antwoorden laten zien hoeveel er echt degelijk is."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "premortem",
          "title": "De premortem",
          "model": { "id": "pm.outside.fail.premortem", "after": 0 },
          "teach": [
            "Een premortem is een gestructureerde versie van de eerste vraag. Gary Klein beschreef hem in Harvard Business Review (2007): het team stelt zich voor dat het project al mislukt is en iedereen schrijft op waarom, voordat iemand iets zegt.\n\nKlein haalt een onderzoek aan (Mitchell, Russo en Pennington, 1989) waarin mensen die zich voorstelden dat een gebeurtenis al had plaatsgevonden, ongeveer 30% meer redenen ervoor bedachten. Het telde redenen, niet hun kwaliteit, maar meer kandidaten is wat je hier wilt. Eerst schrijven voorkomt dat de senior stem de toon zet."
          ],
          "why": [
            "Je voorstellen dat het mislukken al is gebeurd laat uitleg voelen als het melden van een feit, niet als het toegeven van een risico. Eerst schrijven houdt de senior stem van sturen af, zodat er meer redenen komen."
          ],
          "simpler": [
            "Denk aan het inpakken voor een vakantie. Als je jezelf al op het vliegveld ziet staan zonder paspoort, noem je snel op wat er misging. De vraag “zijn er risico’s?” levert alleen een schouderophalen op."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "spof",
          "title": "Single points of failure",
          "teach": [
            "Let op een single point of failure: één onderdeel, persoon of leverancier die, als hij uitvalt, alles stillegt. Eén server zonder back-up, één programmeur die de code kent, één kabel die de hele fabriek voedt.\n\nVraag bij elk serieus risico naar de beheersmaatregel (mitigation): wat we nu doen om het minder waarschijnlijk of minder erg te maken, en wie eigenaar is. Een risico zonder beheersmaatregel en eigenaar is alleen een zorg."
          ],
          "why": [
            "Een systeem is zo sterk als het onderdeel waar alles van afhangt. Heeft een onderdeel, persoon of leverancier geen reserve, dan loopt één uitval door het hele plan, dus vroeg benoemen is goedkoop en laat ontdekken duur."
          ],
          "simpler": [
            "Denk aan een dorp met alleen een smalle weg naar de brug. Overstroomt die weg, dan is het hele dorp afgesneden, hoe sterk de brug ook is. Wie dat vroeg ziet, kan nog een andere toegang bouwen."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "evidence",
          "title": "“Hoe weet je dat?”",
          "teach": [
            "“Hoe weet je dat?” vraagt om bewijs: iets wat jij of een ander kan zien, testen of controleren, geen mening. De ladder loopt van zwak naar sterk: “ik denk het”, “het werkte eerder”, “we hebben het hier getest”, “hier is het testrapport”.\n\nVraag het rustig en over de bewering, niet over de persoon: “Hoe weten we dat het netwerk de data aankan?” in plaats van “Weet je het zeker?”"
          ],
          "why": [
            "Een bewering is evenveel waard als het bewijs erachter. Rustig vragen naar de bewering en niet naar de persoon laat de expert tonen wat die weet, en zwak bewijs wordt zichtbaar zonder dat iemand gezichtsverlies lijdt."
          ],
          "simpler": [
            "Denk aan een visverkoper die zegt dat de vis vers is. De vraag “wanneer kwam de vis binnen?” levert een beter antwoord dan “vertrouw me maar”. Een vangsttijd op de kist wint van de bewering. Vragen over de vis, niet over de verkoper, houdt het vriendelijk."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "answer",
          "title": "Voorbij het eerste antwoord",
          "teach": [
            "De klassieke fout is de vragen stellen en het eerste antwoord accepteren. Het eerste antwoord is meestal het comfortabele; het bruikbare komt na een pauze of een tweede vraag. Dat zijn Silence (stilte) en Inquiry (doorvragen) uit MORE PIES, een luisterchecklist die je later helemaal tegenkomt: zwijg even, en vraag dan één laag dieper: “En als dat gebeurde, wat zouden we het eerst zien?”\n\nEen grove vuistregel die veel projectleiders gebruiken: levert een premortem geen enkel risico op dat je verrast, dan zijn mensen nog niet eerlijk geweest."
          ],
          "why": [
            "Het eerste antwoord is het voorbereide en comfortabele. Een pauze en een diepere vraag bereiken wat de spreker echt verwacht, en een premortem zonder verrassingen betekent dat mensen nog terughoudend zijn."
          ],
          "simpler": [
            "Denk aan een kapper die vraagt hoe je de knipbeurt vindt. “Prima” is het snelle antwoord. Wacht even en vraag wat je zou veranderen, en de echte mening komt naar boven."
          ],
          "example": {
            "kind": "worked",
            "text": "Twee maanden voor een MES-livegang houd je een premortem van 30 minuten met acht mensen.\n\nStap 1: “Het is september. De livegang is mislukt. Schrijf alleen, 5 minuten, op waarom.”\nStap 2: lees ze een voor een voor. Antwoorden zijn onder meer: “De barcodescanners op lijn 2 maakten geen verbinding”, “Operators op de nachtdienst waren niet getraind”, “Alleen Ahmed kent de koppeling”.\nStap 3: groepeer ze en kies de drie ernstigste.\nStap 4 van de premortem: vraag bij elk van de drie ernstigste risico’s “Hoe weten we dat het niet gebeurt?” Voor de scanners: “We hebben ze op kantoor getest, niet aan de lijn.” Dat is zwak bewijs.\nStap 5: een beheersmaatregel en eigenaar: volgende week een scannertest op lijn 2, eigenaar de IT-lead.\n\nDe single point of failure, Ahmed, die als enige de koppeling kent, krijgt een tweede persoon die wordt ingewerkt.",
            "split": "Stap 4 van de premortem"
          },
          "ask": [
            "r1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het werkte in de testomgeving.” De volgende vraag: “En hoe weten we dat het aan de lijn werkt?”",
      "recall": [
        {
          "q": "Je project begint volgende week. Een collega raadt je een premortem aan, om nu al te ontdekken wat er mis kan gaan. Wat doet je team dan?",
          "hint": "Vergelijk met een post-mortem: wat verandert er als je zo’n sessie in de tijd verschuift?",
          "options": [
            "Het bespreekt wat er bij het vorige project misging",
            "Het loopt met de leverancier de testresultaten door",
            "Het vraagt de sponsor welke risico’s er in de gaten gehouden moeten worden",
            "Het doet alsof het project is mislukt en schrijft op waardoor dat kwam"
          ],
          "answer": "Het doet alsof het project is mislukt en schrijft op waardoor dat kwam",
          "why": "Doe je alsof het al mis is, dan zoek je vanzelf naar oorzaken en durft iemand ook een pijnlijke te noemen. Laat iedereen eerst voor zichzelf schrijven, dan praat niemand de baas na. Terugkijken op het vorige project is een evaluatie: nuttig, maar dat gaat over een ander project."
        },
        {
          "q": "Je team doet alsof het project al mislukt is en bedenkt waardoor. Zo vind je meer redenen dan met gewoon vooruitkijken: zo’n 30% in een onderzoek uit 1989. Nu hangen er 25 briefjes. Wat doe je ermee?",
          "options": [
            "Voor de hele stapel briefjes een maatregel in het plan zetten",
            "De ernstigste kiezen en afspreken wie daar wat aan doet",
            "De redenen kiezen die het vaakst op een briefje staan",
            "De briefjes bewaren, en halverwege kijken welke er uitkomen"
          ],
          "answer": "De ernstigste kiezen en afspreken wie daar wat aan doet",
          "why": "Kies wat echt pijn zou doen en geef dat een eigenaar. Een reden die vaak genoemd is, hoeft niet de ergste te zijn. Doe je bij 25 briefjes iets, dan krijgt niets genoeg aandacht. En kijk je halverwege pas, dan is het voor sommige te laat."
        },
        {
          "q": "Wat is het sterkste bewijs dat een scanner aan de lijn werkt?",
          "hint": "Vraag bij elk geval wat er precies geprobeerd is, en waar.",
          "options": [
            "“Ik weet vrij zeker dat hij werkt; het is een standaardscanner”",
            "“Bij een andere klant werkte hij vorig jaar prima”",
            "“We hebben hem op kantoor getest en hij maakte verbinding”",
            "“Hier is het rapport van de test op lijn 2”"
          ],
          "answer": "“Hier is het rapport van de test op lijn 2”",
          "why": "Dit is getest op de plek waar de scanner echt moet werken, en iemand heeft het opgeschreven. Op kantoor is er geen stof, lawaai of haast, en bij een andere klant is de lijn misschien heel anders. “Vrij zeker” is wat iemand denkt, geen bewijs."
        },
        {
          "q": "Bij een fabriek moet iedere vrachtwagen over dezelfde weegbrug, en er is er maar één. Een expert noemt die brug een single point of failure. Wat bedoelt hij?",
          "hint": "Bedenk waarom een passagiersvliegtuig meer dan één motor heeft.",
          "options": [
            "De brug heeft de hoogste score op de lijst met risico’s",
            "Niemand is eigenaar van de brug of regelt het onderhoud",
            "Gaat de brug stuk, dan ligt alles stil, want er is geen reserve",
            "De brug is afgekeurd, en daardoor schuift de mijlpaal op"
          ],
          "answer": "Gaat de brug stuk, dan ligt alles stil, want er is geen reserve",
          "why": "Als één ding uitvalt en er is niets om het over te nemen, stopt het hele werk. Dat kan ook één persoon zijn, of één leverancier. Zoek zulke plekken vroeg op en regel iets achter de hand. De kans dat het misgaat kan best klein zijn; het gaat erom hoe groot de gevolgen zijn."
        },
        {
          "q": "De installateur zegt dat de nieuwe kabelroute veilig is en op schema ligt. Je kunt de techniek niet beoordelen. Welk paar vragen doet het meeste werk voor jou?",
          "options": [
            "Wie is de eigenaar van de kabel, en wanneer is het klaar?",
            "Wat zou dit laten mislukken, en hoe weet je dat?",
            "Wat kost het, en wie heeft het plan goedgekeurd?",
            "Is het team tevreden, en kunnen we eerder beginnen?"
          ],
          "answer": "Wat zou dit laten mislukken, en hoe weet je dat?",
          "why": "De eerste vraag vindt de risico’s en de tweede toetst de beweringen, zodat je samen een plan test dat je niet regel voor regel kunt beoordelen."
        }
      ],
      "practice": [
        {
          "q": "Je zoekt in een fabriek naar single points of failure: plekken waar alles stilvalt als één ding of één persoon uitvalt. Welke van deze vijf zijn dat? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Eén server zonder back-up",
            "Een koppeling die maar één programmeur begrijpt",
            "Een kabel met een reserveroute ernaast",
            "Eén kabel die de hele fabriek voedt",
            "Een leverancier van wie een ander het werk kan overnemen"
          ],
          "answers": [
            "Eén server zonder back-up",
            "Een koppeling die maar één programmeur begrijpt",
            "Eén kabel die de hele fabriek voedt"
          ],
          "why": "Bij de server, de programmeur en de kabel is er niemand en niets dat het overneemt. Is die programmeur ziek en gaat de koppeling stuk, dan wacht iedereen op hem. Een reserveroute of een tweede leverancier lost dat op: dan gaat het werk door, misschien wat langzamer."
        },
        {
          "q": "Je toetst een plan zonder de techniek te kennen. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Premortem",
              "Je voorstellen dat het project mislukt is en opschrijven waarom"
            ],
            [
              "Single point of failure",
              "Eén onderdeel waarvan de uitval alles stilzet"
            ],
            [
              "Beheersmaatregel",
              "Wat je nu doet om een risico kleiner of minder erg te maken"
            ],
            [
              "Bewijs",
              "Iets dat je kunt zien, testen of controleren, geen mening"
            ]
          ],
          "why": "Door te doen alsof het mislukt is, vind je de zwakke plekken. Eén onderdeel waar alles aan hangt, is de gevaarlijkste. Daar neem je een maatregel voor, zoals een reserve. En zegt iemand dat het goed zit, vraag dan om iets wat je kunt zien, zoals een testrapport."
        }
      ],
      "situation": {
        "scene": "Project met de netbeheerder. De engineer van de netbeheerder zegt dat de nieuwe aansluiting van de fabriek op 1 oktober onder spanning kan “als alles goed gaat”. De fabriek heeft de start van een nieuwe productielijn op 2 oktober gepland.",
        "ask": "Wat vraag je, en wat vertel je de fabriek?",
        "model": "Aan de engineer: “Waardoor zou 1 oktober niet lukken? Wat moet er tussen nu en dan goed gaan?” Dan: “Hoe weten we dat de schakelinstallatie op tijd geleverd wordt; is er een bevestigde datum van de fabrikant?” Aan de fabriek: “1 oktober is de datum als alles goed gaat. De lijn een dag later starten laat geen marge. Ik zou de start half oktober plannen, of een tijdelijke voeding regelen.”",
        "rubric": [
          "Vraagt waardoor het zou mislukken en naar bewijs achter de cruciale stap",
          "Ziet dat er geen marge zit tussen de twee data",
          "Geeft de fabriek een concrete optie"
        ],
        "pushback": {
          "lines": [
            "“We zeggen altijd ‘als alles goed gaat’. Dat betekent niks.”",
            "“De fabriek gaat het niet leuk vinden dat jij onze datum wankel maakt.”"
          ],
          "model": "“Dat helpt, dank je. Dan vraag ik het anders: hoe vaak houdt zo’n datum stand, in jouw ervaring? Als het negen van de tien keer is, kan de fabriek daarmee beslissen. Ik maak jouw datum niet wankel; ik zorg dat de fabriek geen lijnstart plant op de ene dag dat hij niet mag schuiven.”",
          "rubric": [
            "Herformuleert om een bruikbaar antwoord te krijgen",
            "Vraagt naar kansen uit ervaring in plaats van een belofte",
            "Laat zien dat hij beide kanten beschermt"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden stap voor stap uit hoe je een premortem houdt.",
      "terms": [
        {
          "term": "Premortem",
          "def": "Een sessie waarin het team zich voorstelt dat het project mislukt is en opschrijft waarom, voordat het begint (Klein, 2007)."
        },
        {
          "term": "Single point of failure",
          "def": "Eén onderdeel, persoon of leverancier die alles stillegt als hij uitvalt."
        },
        {
          "term": "Beheersmaatregel",
          "def": "Wat je nu doet om een risico minder waarschijnlijk of minder erg te maken, met een eigenaar."
        },
        {
          "term": "MORE PIES",
          "def": "Een checklist voor actief luisteren: Mood (sfeer), Open vragen, Reflecteren, Empathie, Parafraseren, Inquiry (doorvragen), Experience (ervaring), Silence (stilte) (uit het boek Order Out of Chaos)."
        },
        {
          "term": "Bewijs",
          "def": "Iets wat je kunt zien, testen of controleren, geen mening; van “ik denk het” tot een testrapport."
        }
      ]
    },
    {
      "id": "pm.outside.estimates",
      "gist": "Toets een schatting aan hoe hij is gemaakt: met een bandbreedte, een referentieklasse van eerdere projecten en een tweede schatting.",
      "title": "Schattingen toetsen zonder vakkennis",
      "pre": [
        {
          "lintOk": "Een vaste opslag van 50% is een bekende vuistregel die experts noemen; de les vraagt bandbreedte en eerdere klussen.",
          "q": "Een programmeur schat de koppeling op “drie weken”. Jij kunt de code niet beoordelen. Wat is de nuttigste volgende stap?",
          "options": [
            "Vragen om een bandbreedte en naar eerdere vergelijkbare koppelingen",
            "Inkorten naar twee weken, zodat er een uitdagend doel ligt",
            "Accepteren zoals het is, want hij kent de code",
            "Er standaard 50% buffer bij doen, de gebruikelijke marge voor software"
          ],
          "answer": "Vragen om een bandbreedte en naar eerdere vergelijkbare koppelingen",
          "why": "Vraag bijvoorbeeld: “Hoelang als het meezit, en hoelang als het tegenzit? En hoelang duurde de vorige koppeling?” Dan zie je hoe zeker die drie weken zijn. Zelf inkorten of er een vast percentage bij doen is gokken."
        }
      ],
      "parts": [
        {
          "id": "tools",
          "title": "Toets de totstandkoming, niet het werk",
          "teach": [
            "Je kunt een schatting niet toetsen door het werk te beoordelen, maar wel door te kijken hoe hij gemaakt is. Drie gereedschappen: bandbreedtes, referentieklassen en een tweede schatting.\n\nWaarom je ze nodig hebt: Daniel Kahneman en Amos Tversky (1979) benoemden de planningsdrogreden (planning fallacy), de neiging om te onderschatten hoe lang je eigen taak duurt, zelfs als je weet dat vergelijkbare taken uitliepen. Experts hebben er ook last van."
          ],
          "why": [
            "Optimisme over je eigen taak zit ingebouwd: mensen zien het plan goed gaan en vergeten de vertragingen bij vergelijkbare taken. De toets is dus niet of het werk moeilijk is, maar of de schatting twijfel en ervaring toont."
          ],
          "simpler": [
            "Denk aan een stukadoor die belooft de kamer in een weekend af te werken. Je kunt stucwerk niet beoordelen, maar je kunt vragen hoe lang de vorige kamer duurde. Mensen zijn over hun eigen klus altijd wat hoopvol."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "range",
          "title": "Bandbreedtes en driepuntsschatting",
          "teach": [
            "Een bandbreedte is een lage en een hoge schatting in plaats van één getal: “tussen 3 en 6 weken”. Hij laat zien hoe onzeker iemand is. Een driepuntsschatting voegt een meest waarschijnlijke waarde toe; een gangbare formule (uit PERT, in 1958 ontwikkeld voor het Polaris-raketprogramma van de Amerikaanse marine) weegt die: (optimistisch + 4 × meest waarschijnlijk + pessimistisch) ÷ 6.\n\nHet is een afspraak, geen wet, maar het trekt de schatting naar de lange staart."
          ],
          "why": [
            "Eén getal verbergt hoe onzeker iemand is; een laag en een hoog getal tonen het. De lange vertragingen zijn groter dan de meevallers, dus een gewogen formule trekt de schatting naar de lange staart."
          ],
          "simpler": [
            "Denk aan een forensentrein. De dienstregeling geeft een vast tijdstip, maar uit ervaring weet je dat het soms veel later wordt. Een bandbreedte van vroeg tot laat vertelt de waarheid over de reis; het kale tijdstip verbergt die."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "reference",
          "title": "Referentieklassen",
          "model": { "id": "pm.outside.estimates.reference", "after": 0 },
          "teach": [
            "Een referentieklasse is een groep vergelijkbare eerdere projecten die je als maatstaf gebruikt. Kahneman en Bent Flyvbjerg raden het aan: in plaats van redeneren vanuit het plan vraag je “hoe lang duurden de laatste vijf koppelingen zoals deze?”\n\nFlyvbjerg en Gardner (How Big Things Get Done, 2023) melden uit een database van ongeveer 16.000 projecten, vooral grote, dat maar 8,5% zowel budget als planning haalde, en maar 0,5% ook de beloofde baten opleverde. Zo’n basiscijfer (base rate) wint van een zelfverzekerd plan."
          ],
          "why": [
            "Kijken hoe vergelijkbare projecten echt afliepen vermijdt het verhaal van dit ene plan, waarin alles beheersbaar lijkt. Eerdere uitkomsten bevatten de vertragingen en verrassingen die het plan weglaat."
          ],
          "simpler": [
            "Denk aan een marathonloper die een eindtijd voorspelt. In plaats van uit het trainingsschema te redeneren, kijkt de loper hoe lang de vorige wedstrijden duurden. Eerdere uitslagen bevatten de kramp en het slechte weer die het schema vergeet."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "second",
          "title": "Een tweede schatting",
          "teach": [
            "Een tweede schatting: vraag een andere expert, zonder het eerste getal te laten zien, en vergelijk. Liggen ze dicht bij elkaar, mooi. Liggen ze ver uit elkaar, dan is het verschil het gesprek: “Wat zie jij waardoor het langer duurt?”\n\nLet ook op de taal. “Drie weken als er niks misgaat” is het beste geval, niet de schatting. En een schatting die maandenlang niet verandert, wordt vaak niet bijgewerkt."
          ],
          "why": [
            "Twee onafhankelijke blikken komen uit verschillende ervaring. Als ze overeenkomen, staat de schatting steviger; als ze verschillen, toont het gat een aanname die de ene ziet en de andere niet."
          ],
          "simpler": [
            "Denk aan timmerlieden die elk, zonder elkaar te horen, noemen hoe lang een trap duurt. Liggen de antwoorden dicht bij elkaar, plan er dan op. Liggen ze ver uit elkaar, vraag dan de timmerman met de langste tijd wat die ziet: misschien een rotte balk of een lastige hoek."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "forecast",
          "title": "Voorspelling of hoop?",
          "teach": [
            "Experts twisten over hoe je schattingen gebruikt. Sommige agile teams vermijden tijdschattingen en voorspellen alleen vanuit hun eigen trackrecord. Anderen willen een vast getal voor het contract. Voor jou is de vraag simpeler: is de schatting een voorspelling met haar onzekerheid, of een hoop?\n\nEen scherpe vraag: “Waardoor zou het twee keer zo lang duren?” Komt het antwoord meteen, zet dat dan in de bandbreedte."
          ],
          "why": [
            "Een schatting die nooit verandert wordt niet bijgewerkt, en “als er niets misgaat” is het beste geval. Vragen wat de tijd zou verdubbelen haalt verborgen vertragingen boven voordat ze gebeuren."
          ],
          "simpler": [
            "Denk aan een etentje dat steeds “bijna klaar” is. De beloofde tijd gaat ervan uit dat niets misgaat. Vraag wat het koken kan vertragen, zoals een oven die traag opwarmt, en zet dat in het plan."
          ],
          "example": {
            "kind": "faded",
            "text": "De automatiseringsleverancier schat het PLC-programmeerwerk voor een robotcel. Hun programmeur geeft je drie getallen: optimistisch 6 weken, meest waarschijnlijk 8 weken, pessimistisch 16 weken. Je weet van hun laatste drie cellen dat het programmeren 9, 11 en 10 weken duurde.",
            "ask": "Wat is de driepuntsschatting, en wat zegt de referentieklasse?",
            "reveal": "Driepunts: (6 + 4 × 8 + 16) ÷ 6 = 54 ÷ 6 = 9 weken.\n\nDe referentieklasse, 9 tot 11 weken bij hun eigen laatste drie cellen, zegt dat 9 aan de optimistische kant ligt van wat ze echt deden. Plan dus rond 10 tot 11 weken, en vraag: “De laatste drie duurden 9 tot 11. Waardoor gaat deze sneller?” Is er een echte reden, zoals code hergebruiken, prima. Zo niet, zet het langere getal in de planning."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Drie weken, als er niks misgaat.” Er gaat altijd iets mis.",
      "recall": [
        {
          "lintOk": "Verzonken kosten is een echte denkfout in projecten, over doorgaan en niet over schatten; de vraag test of je de namen uit elkaar houdt.",
          "q": "Een expert schat zijn eigen taak op vier weken, terwijl vergelijkbare taken steeds uitliepen. Welke denkfout is dit?",
          "options": [
            "Het ankereffect: blijven hangen bij het eerste getal dat viel",
            "De planningsdrogreden: je eigen taak te rooskleurig inschatten",
            "De bevestigingsfout: vooral zien wat je mening steunt",
            "Verzonken kosten: doorgaan om wat er al in gestoken is"
          ],
          "answer": "De planningsdrogreden: je eigen taak te rooskleurig inschatten",
          "why": "Benoemd door Kahneman en Tversky (1979); experts zijn er niet immuun voor. Je herkent hem hieraan: vergelijkbare taken liepen uit, en toch valt de schatting voor de eigen taak laag uit. Douglas Hofstadter maakte er een wet van: het duurt altijd langer dan je verwacht, ook als je rekening houdt met de wet van Hofstadter."
        },
        {
          "q": "Een expert geeft drie schattingen: 4 weken als het meezit, 6 weken als meest waarschijnlijk en 14 weken als het tegenzit. Je neemt een gewogen gemiddelde (PERT), waarin de middelste vier keer telt. Hoeveel weken is dat?",
          "options": [
            "6 weken",
            "7 weken",
            "8 weken",
            "9 weken"
          ],
          "answer": "7 weken",
          "why": "(4 + 4 × 6 + 14) ÷ 6 = 42 ÷ 6 = 7 weken. Je deelt door zes, omdat je zes getallen optelt. Neem je alleen de 6, dan vergeet je dat het flink kan tegenzitten. Het gewone gemiddelde is 8, maar dan telt de slechtste schatting even zwaar als de meest waarschijnlijke."
        },
        {
          "q": "Je wilt de schatting van een expert toetsen zonder de techniek te kennen. Wat gebruik je als referentieklasse?",
          "options": [
            "Een training waarin experts leren schatten",
            "De schatting van de expert met de meeste ervaring, als maatstaf",
            "Een groep vergelijkbare eerdere projecten als maatstaf",
            "Het budget van dit project, als maatstaf"
          ],
          "answer": "Een groep vergelijkbare eerdere projecten als maatstaf",
          "why": "Duurden vijf vergelijkbare projecten steeds rond de tien weken, dan is een schatting van vier weken verdacht. Je hoeft de techniek daar niet voor te kennen. Ook de meest ervaren expert kan zijn eigen werk te rooskleurig zien, en die fout zie je zo wel."
        },
        {
          "lintOk": "De kortste of langste schatting nemen doen projectleiders echt; de les vraagt eerst naar het verschil.",
          "q": "Twee experts hebben los van elkaar hetzelfde werk geschat. De een zegt 4 weken, de ander 10 weken. Wat doe je als eerste?",
          "options": [
            "Vragen wat de een ziet dat de ander niet ziet",
            "De kortste nemen, om de druk op het team te houden",
            "De langste nemen, voor de zekerheid",
            "Het gemiddelde nemen: 7 weken"
          ],
          "answer": "Vragen wat de een ziet dat de ander niet ziet",
          "why": "Misschien rekent de een op een test die de ander vergeten is. Dat hoor je alleen als je ernaar vraagt. Kies je de kortste, de langste of het gemiddelde, dan weet je nog steeds niet wie iets over het hoofd ziet."
        },
        {
          "q": "Een leverancier zegt dat de koppeling “vier weken kost als er niets misgaat”. Jij moet een datum in de planning zetten. Wat doe je?",
          "options": [
            "Het als beste geval zien en vragen wat het zou rekken",
            "Het accepteren, want de leverancier kent het werk",
            "Het afronden op vijf weken en het daarbij laten",
            "De leverancier vragen de vier weken op papier te bevestigen"
          ],
          "answer": "Het als beste geval zien en vragen wat het zou rekken",
          "why": "Er gaat bijna altijd wel iets mis: iemand is ziek, of een test mislukt. Vraag dus wat het langer kan maken en hoeveel weken dat scheelt. Vijf weken is ook maar een gok. En vier weken op papier blijven vier weken als er niets misgaat."
        }
      ],
      "practice": [
        {
          "q": "Je wilt de schatting van een expert toetsen zonder zijn werk te beoordelen. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Planningsdrogreden",
              "Te rooskleurig inschatten hoe lang je eigen taak duurt"
            ],
            [
              "Bandbreedte",
              "Een lage en een hoge schatting in plaats van één getal"
            ],
            [
              "Referentieklasse",
              "Een groep vergelijkbare eerdere projecten als maatstaf"
            ],
            [
              "Tweede schatting",
              "Een apart getal van een andere expert, blind gegeven"
            ]
          ],
          "why": "Mensen schatten hun eigen werk vaak te kort in. Vraag daarom een laag en een hoog getal, en kijk hoe lang iets vergelijkbaars eerder duurde. Een tweede expert schat los van de eerste, anders praat hij hem na. Verschillen ze veel, dan vraag je waarom."
        },
        {
          "q": "Een expert schat voor je hoelang zijn werk gaat duren. Waaraan merk je dat hij er goed over heeft nagedacht? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Zijn schatting is al maanden niet veranderd",
            "Hij noemt een laag en een hoog getal",
            "Hij zegt: “drie weken, als niets misgaat”",
            "Hij vertelt hoelang werk duurde dat hierop leek",
            "Hij geeft meteen een mooi rond getal"
          ],
          "answers": [
            "Hij noemt een laag en een hoog getal",
            "Hij vertelt hoelang werk duurde dat hierop leek"
          ],
          "why": "Met een laag en een hoog getal zie je hoe onzeker het is, en eerder werk laat zien hoe het echt ging. “Als niets misgaat” gebeurt bijna nooit. En leert hij onderweg niets bij, of komt er meteen een rond getal, dan is het vooral een gok."
        }
      ],
      "situation": {
        "scene": "MES-project. De leverancier zegt dat de datamigratie, het overzetten van product- en routinggegevens van het oude systeem naar het nieuwe, “vier weken” duurt. De IT-lead van de klant fluistert je daarna toe: “De vorige keer dat we data migreerden, duurde het vier maanden.”",
        "ask": "Wat doe je met deze twee getallen?",
        "model": "Ik kies er geen. Ik vraag de leverancier om een bandbreedte en de basis: hoeveel producten, hoe schoon de data, wat “klaar” betekent. Ik vraag de IT-lead wat er de vorige keer vier maanden duurde. Dan zet ik ze in één overleg: “Jullie vier weken gaan uit van schone data; de vorige keer kostte opschonen de meeste tijd. Wat zou het met onze data worden?” De planning krijgt een bandbreedte, met datakwaliteit als benoemd risico.",
        "rubric": [
          "Kiest niet zomaar een getal",
          "Vraagt naar de basis van elke schatting",
          "Gebruikt het vorige project als referentie en plant met een bandbreedte"
        ],
        "pushback": {
          "lines": [
            "“Vier weken is onze standaard. We hebben vijftig migraties gedaan.”",
            "“Als je een bandbreedte in de planning zet, houdt de klant ons aan het slechtste geval.”"
          ],
          "model": "“Vijftig migraties is mooi, dan weten jullie hoe de tijd verdeeld is tussen overzetten en opschonen. Als onze data net zo rommelig is als de vorige keer, houdt vier weken dan nog stand? Ik zet de bandbreedte erin met de reden, datakwaliteit, en we maken hem kleiner nadat jullie over twee weken een steekproef van de data hebben genomen. Dat beschermt jullie meer dan een getal dat breekt.”",
          "rubric": [
            "Respecteert hun ervaring en vraagt naar de verdeling",
            "Koppelt de bandbreedte aan een benoemde oorzaak",
            "Biedt een moment om de bandbreedte te verkleinen"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden drie manieren uit om een schatting te toetsen als je het werk niet kunt beoordelen.",
      "terms": [
        {
          "term": "Planningsdrogreden",
          "def": "De neiging om te onderschatten hoe lang je eigen taak duurt, zelfs als vergelijkbare taken uitliepen (Kahneman en Tversky, 1979)."
        },
        {
          "term": "Bandbreedte",
          "def": "Een lage en een hoge schatting in plaats van één getal, die de onzekerheid laat zien."
        },
        {
          "term": "Driepuntsschatting",
          "def": "Een schatting uit een optimistische, meest waarschijnlijke en pessimistische waarde, vaak gewogen als (O + 4M + P) ÷ 6 (PERT)."
        },
        {
          "term": "Referentieklasse",
          "def": "Een groep vergelijkbare eerdere projecten die je als maatstaf gebruikt voor een nieuwe schatting."
        },
        {
          "term": "Tweede schatting",
          "def": "Een onafhankelijke schatting van een andere expert, gemaakt zonder de eerste te zien, om te vergelijken."
        }
      ]
    },
    {
      "id": "pm.outside.jargon",
      "gist": "Vertaal jargon terug naar doel, kosten, tijd en risico: parafraseer in gewone woorden, check “Klopt dat?” en vraag door naar het gevolg.",
      "title": "Jargon terugvertalen",
      "pre": [
        {
          "lintOk": "Zelf de berekening willen nalopen is de verleiding om halve expert te worden, waar de eerste les voor waarschuwt.",
          "q": "De netengineer zegt: “Het kortsluitvermogen op het aansluitpunt is te hoog voor die schakelinstallatie.” Wat is het beste antwoord voor een projectleider?",
          "options": [
            "“Oké, genoteerd. Laten we doorgaan en het volgend overleg weer oppakken.”",
            "“Laten we dat buiten dit overleg houden; kunnen jij en de installateur de schakelinstallatie deze week oplossen?”",
            "“Kun je me de berekening sturen, dan loop ik die in het weekend door?”",
            "“Dus die schakelinstallatie kan een storing daar niet aan? Wat betekent dat voor kosten en datum?”"
          ],
          "answer": "“Dus die schakelinstallatie kan een storing daar niet aan? Wat betekent dat voor kosten en datum?”",
          "why": "Parafraseren in gewone woorden checkt of je het begreep, en de vervolgvraag maakt van jargon een gevolg voor het project. (Kortsluitvermogen: hoeveel stroom er bij een kortsluiting gaat lopen; de schakelinstallatie moet die veilig kunnen afschakelen.)"
        }
      ],
      "parts": [
        {
          "id": "translate",
          "title": "Waarom jargon terugvertalen",
          "teach": [
            "Jargon is de vaktaal van een vakgebied: woorden die voor insiders precies zijn en voor iedereen anders ondoorzichtig. Op zich is dat geen probleem. Het probleem is als er in die taal besluiten vallen en niemand buiten het vak snapt wat er besloten is.\n\nJouw taak is terugvertalen: van jargon naar doel, kosten, tijd en risico, zodat de sponsor en de mensen op de vloer het kunnen volgen."
          ],
          "why": [
            "Besluiten in vaktaal kunnen alleen insiders controleren. Ze terugvertalen naar doel, kosten, tijd en risico brengt het besluit naar waar de sponsor en de mensen op de vloer het kunnen beoordelen."
          ],
          "simpler": [
            "Denk aan een contract met kleine lettertjes. De jurist leest het vlot, maar jij tekent pas nadat je in gewone woorden hoorde wat je verschuldigd bent en wanneer. Jargon is prima, tot er besluiten in verstopt zitten."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "listen",
          "title": "Actief luisteren, twee vaardigheden",
          "teach": [
            "Het luisterkader hierachter is MORE PIES, een checklist voor actief luisteren, luisteren om te begrijpen in plaats van om te antwoorden: Mood (sfeer), Open vragen, Reflecteren, Empathie, Parafraseren, Inquiry, Experience (ervaring), Silence (stilte). De lijst komt uit het boek Order Out of Chaos over crisisonderhandeling; onderhandelingstrainers vullen de letters soms iets anders in.\n\nTwee letters doen hier het meest. Parafraseren: de inhoud in je eigen woorden herhalen om te checken of je het begreep. Inquiry, doorvragen: één laag dieper vragen, tot je bij het gevolg bent."
          ],
          "why": [
            "Wie luistert om te antwoorden mist veel van wat er gezegd wordt, omdat die al bezig is met het eigen antwoord. Luisteren om te begrijpen vraagt specifieke vaardigheden, en parafraseren en doorvragen leggen een gat in je begrip bloot."
          ],
          "simpler": [
            "Denk aan een gast aan een bruiloftstafel die bezig is met de volgende grap terwijl anderen praten. Het verhaal gaat voorbij. Een gast die luistert om te begrijpen, herhaalt een detail en vraagt wat er daarna gebeurde."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "paraphrase",
          "title": "Parafraseren, dan het gevolg",
          "teach": [
            "De parafrase: “Dus wat je zegt is…” gevolgd door gewone woorden, en dan een check: “Klopt dat?” Experts verbeteren je meestal, en in die verbetering zit wat je leert.\n\nDan doorvragen, met drie vragen die altijd werken: “Wat betekent dat voor de datum?”, “Wat betekent het voor de kosten?”, “Wat betekent het voor het risico?” Stilte helpt ook: wacht na de parafrase op de verbetering."
          ],
          "why": [
            "Een parafrase maakt je begrip zichtbaar, dus elke fout valt meteen op en de expert corrigeert die. Vragen naar het gevolg voor datum, kosten en risico verbindt het technische punt met waar het project iets mee kan."
          ],
          "simpler": [
            "Denk aan een passagier bij het veerkantoor die zegt: “Dus de boot naar het eiland vertrekt van de verre kade, klopt dat?” De baliemedewerker verbetert de kade. Dan komt de vraag die telt: haal ik mijn trein nog?"
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "teachback",
          "title": "Terugvertellen",
          "teach": [
            "Terugvertellen (teach-back) komt uit de zorg: de arts vraagt de patiënt de instructies in eigen woorden terug te vertellen. Jij kunt het andersom gebruiken: vertel het punt van de expert aan hem terug zoals je het aan de sponsor zou vertellen, en laat hem het verbeteren.\n\nHet resultaat is een zin die je mee kunt nemen naar de stuurgroep zonder iemand verkeerd te citeren."
          ],
          "why": [
            "Iets terugvertellen is de snelste toets of het begrepen is, want gaten zie je zodra je het in eigen woorden moet zeggen. De expert jouw versie laten herstellen levert een zin op waarmee niemand verkeerd wordt geciteerd."
          ],
          "simpler": [
            "Denk aan een patiënt bij de apotheek die de instructies herhaalt: “Dus de tabletten bij het eten, ’s avonds.” De apotheker verbetert een detail. Daarna weten ze hetzelfde."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "failures",
          "title": "Klassieke fouten",
          "teach": [
            "Klassieke fouten: zo los vertalen dat de betekenis verandert (“dus eigenlijk is het prima?”), of de expert in jargon direct aan het bestuur laten presenteren. Een andere: doen alsof je het volgt, en dan het jargon onvertaald doorgeven.\n\nEen scherpe zet als een expert aan managers gaat presenteren: vraag hem naar de ene zin die de sponsor moet onthouden, in gewone woorden, en spreek die eerst met hem af."
          ],
          "why": [
            "Te los vertalen verandert de betekenis zonder dat iemand het merkt, en jargon onuitgelegd doorgeven schuift de verwarring omhoog. Samen met de expert vooraf één gewone zin afspreken lost beide op."
          ],
          "simpler": [
            "Denk aan het kinderspel stille post. Elk kind geeft het bericht wat losser door, en het kind aan het eind hoort iets heel anders. Een korte zin die vooraf met de spreker is afgesproken, overleeft de hele rij."
          ],
          "example": {
            "kind": "faded",
            "text": "MES-project, ontwerpoverleg. De integratiespecialist zegt: “De ERP-koppeling is batch, niet real-time, dus we krijgen orderwijzigingen met tot 15 minuten latency, en we kunnen geen idempotentie garanderen bij retries.”\n\nJe parafraseert het eerste deel: “Dus orderwijzigingen van kantoor komen tot 15 minuten te laat op de vloer aan.” Hij knikt.",
            "ask": "Hoe pak je het tweede deel aan, en wat neem je mee naar de sponsor?",
            "reveal": "Vraag het eerlijk: “Idempotentie bij retries, wat betekent dat in gewone woorden, en wat is het gevolg?” Antwoord: “Als een bericht twee keer wordt verstuurd, kan een order dubbel verschijnen.”\n\nDoorvragen: “Wat zou dat ons op de vloer kosten, en hoe vaak?” Dan terugvertellen: “Dus ik zou de sponsor zeggen: orders kunnen tot 15 minuten te laat binnenkomen, en als de verbinding hapert kan een order dubbel komen, dus we hebben een check op dubbele orders nodig. Klopt dat?” Hij past één woord aan. Die zin gaat naar de stuurgroep."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dus wat je zegt is…” De vijf nuttigste woorden die een projectleider heeft.",
      "recall": [
        {
          lintOk: 'De opties zijn vier dingen die je tijdens de uitleg doet; de uitleg staat in de vraag',
          "q": "Een expert legt je een probleem uit. De woorden ken je, maar je twijfelt of je snapt wat hij bedoelt. Straks moet je het navertellen. Wat doe je terwijl hij nog aan het uitleggen is?",
          "options": [
            "Zo veel mogelijk meeschrijven, om het later na te lezen",
            "Zijn punt in jouw woorden herhalen en op zijn reactie wachten",
            "Hem onderbreken bij de vaktermen en vragen wat ze betekenen",
            "Hem laten uitpraten en er later met een collega over praten"
          ],
          "answer": "Zijn punt in jouw woorden herhalen en op zijn reactie wachten",
          "why": "Hoort hij jouw versie, dan verbetert hij wat niet klopt, en juist daarvan leer je. In de stilte erna vertelt hij vaak nog iets belangrijks. Naar vaktermen vragen helpt als je de woorden niet kent. Met een vol schrijfblok weet je nog steeds niet of je het snapt."
        },
        {
          "lintOk": "Andere bekende drietallen (eigenaar en blokkade, vijf keer waarom, scope en aftekenen): nuttige vragen die niet tot datum, kosten en risico leiden.",
          "q": "Een expert praat al tien minuten over latency en failover, en jij knikt maar. Welke drie vragen stel je, zodat je hoort wat het project ervan merkt?",
          "options": [
            "Wie is eigenaar, wat is er nodig, waar zit het vast?",
            "Waarom, waarom en nog eens waarom, tot aan de grondoorzaak?",
            "Zit het in de scope, is het getest, is het afgetekend?",
            "Wat betekent het voor de datum, de kosten en het risico?"
          ],
          "answer": "Wat betekent het voor de datum, de kosten en het risico?",
          "why": "De sponsor beslist over geld, tijd en risico. Hoor je wat het daarvoor betekent, dan kun je het doorgeven zonder de techniek te begrijpen. Doorvragen naar de oorzaak is nuttig voor de expert zelf, maar jij weet daarna nog steeds niet wat het project ervan merkt."
        },
        {
          "q": "Een expert heeft je een lastig technisch punt uitgelegd. Morgen vertel je het aan de sponsor. Je hebt nog tien minuten met de expert. Hoe kom je er het best achter of je het goed begrepen hebt?",
          "hint": "Wie laat bij elke optie iets zien: de expert of jij?",
          "options": [
            "Hem je aantekeningen van het gesprek laten nakijken",
            "Hem het punt nog eens laten uitleggen, met een tekening",
            "Hem het punt vertellen zoals je het morgen gaat doen",
            "Hem de zin laten opschrijven die je morgen moet zeggen"
          ],
          "answer": "Hem het punt vertellen zoals je het morgen gaat doen",
          "why": "Vertel jij het, dan hoort hij meteen waar het misgaat. Aantekeningen kunnen zijn eigen woorden zijn, die je overschreef zonder ze te snappen. Zijn zin overnemen is veilig bij een vraag, tot de sponsor doorvraagt. Dit heet terugvertellen en komt uit de zorg."
        },
        {
          "q": "Je vertaalt het jargon van een expert voor de sponsor. Wat is daarbij een klassieke fout?",
          "options": [
            "Zo los vertalen dat de betekenis verschuift: “dus eigenlijk is het prima?”",
            "De expert je parafrase laten verbeteren waar de sponsor bij is",
            "Na de parafrase stil blijven tot de expert het gat invult",
            "De expert vragen om de ene zin die de sponsor echt moet onthouden van het verhaal"
          ],
          "answer": "Zo los vertalen dat de betekenis verschuift: “dus eigenlijk is het prima?”",
          "why": "Op zo’n vraag is ja het makkelijkste antwoord, ook als het maar half klopt. De sponsor denkt dan dat alles goed is, en het risico hoort hij pas als het misgaat. Vertel dus precies na wat je begreep, en vraag de expert wat er niet aan klopt."
        },
        {
          "q": "Je leidt een project met veel IT-specialisten. Ze spreken de hele dag vaktaal. Op welk moment moet je ze om gewone woorden vragen?",
          "options": [
            "Als twee experts samen een technisch probleem oplossen",
            "Als IT-specialisten in hun eigen document afkortingen zetten",
            "Als de sponsor ja zegt tegen een voorstel vol vaktaal",
            "Als een leverancier vaktaal gebruikt die niet in het contract staat"
          ],
          "answer": "Als de sponsor ja zegt tegen een voorstel vol vaktaal",
          "why": "Onderling praten experts met vaktaal sneller en preciezer, dus dat mag gewoon. Maar moet iemand een besluit nemen of uitvoeren dat hij niet begrijpt, dan stemt hij in met iets wat hij niet wil, of doet hij het verkeerd. Vraag op dat moment om gewone woorden."
        }
      ],
      "practice": [
        {
          "q": "Een expert legt je iets uit in vaktaal. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Jargon",
              "Vaktaal, precies voor insiders en ondoorzichtig voor anderen"
            ],
            [
              "Actief luisteren",
              "Luisteren om te begrijpen in plaats van om te antwoorden"
            ],
            [
              "Parafraseren",
              "De inhoud in je eigen woorden herhalen om haar te checken"
            ],
            [
              "Terugvertellen",
              "Het punt terugvertellen zodat de ander het kan verbeteren"
            ]
          ],
          "why": "Vaktaal is handig voor wie het kent, maar jij moet het kunnen doorgeven. Luister eerst om het te snappen, zeg het dan in je eigen woorden, en vertel het terug zoals je het straks aan een ander vertelt. Zo hoort de expert het als er iets niet klopt."
        },
        {
          "q": "Een expert legt iets uit in vaktaal en jij moet het doorgeven aan de sponsor. Zet je stappen in volgorde.",
          "kind": "order",
          "items": [
            "Herhaal het punt eerst in gewone woorden",
            "Laat de expert die gewone woorden bevestigen of verbeteren",
            "Vraag daarna wat dat punt betekent voor datum, kosten en risico",
            "Vertel tot slot punt en gevolgen terug, zoals aan de sponsor"
          ],
          "why": "Eerst moet je zeker weten dat je het goed begrijpt, anders vraag je door op iets wat niet klopt. Daarna vraag je wat het betekent voor datum en geld, want dat wil de sponsor weten. Vertel je het aan het eind na, dan kan de expert nog één keer ingrijpen."
        }
      ],
      "situation": {
        "scene": "Project met de netbeheerder. In de stuurgroep legt de engineer van de netbeheerder uit: “Door congestie kunnen we tot de bouw van het nieuwe onderstation alleen een niet-vaste aansluiting bieden, met curtailment in de piekuren.” De fabrieksdirecteur fronst en kijkt naar jou.",
        "ask": "Hoe vertaal je dit, live, in het overleg?",
        "model": "“Even checken of ik het goed heb, en verbeter me. Het net in deze regio zit vol (netcongestie), dus tot het nieuwe onderstation klaar is, krijgt de fabriek een aansluiting waarbij de netbeheerder ons vermogen op drukke momenten mag beperken. Klopt dat?” Hij bevestigt. “Dan de vragen voor ons: hoe vaak, hoe lang, en wanneer is het onderstation klaar? Dan weten we of de nieuwe lijn volle diensten kan draaien.”",
        "rubric": [
          "Parafraseert in gewone woorden en vraagt om verbetering",
          "Legt congestie en beperking uit zonder jargon",
          "Maakt er de vragen van waarop de directeur beslist"
        ],
        "pushback": {
          "lines": [
            "“Dat is een versimpeling. Curtailment is genuanceerder dan ‘ons vermogen beperken’.”",
            "“Ik heb liever dat de directeur onze technische notitie leest dan jouw versie.”"
          ],
          "model": "“Je hebt gelijk, het is versimpeld, dus zeg me wat ik weglaat dat telt voor het besluit. De notitie moet ook naar de directeur. Wat ik nu van je nodig heb is één zin waarop hij kan beslissen: hoeveel uur per jaar we mogelijk beperkt worden, en hoeveel. Als je vandaag een bandbreedte kunt geven, kunnen de details in de notitie volgen.”",
          "rubric": [
            "Accepteert de verbetering en vraagt wat telt voor het besluit",
            "Houdt de notitie maar vraagt om een zin om op te beslissen",
            "Vraagt om een bandbreedte in plaats van zekerheid"
          ]
        }
      },
      "sayIt": "Vertaal in 60 seconden één stuk jargon uit je eigen werk: parafraseer het, en zeg wat het betekent voor datum, kosten en risico.",
      "terms": [
        {
          "term": "Jargon",
          "def": "De vaktaal van een vakgebied: precies voor insiders, ondoorzichtig voor anderen."
        },
        {
          "term": "Actief luisteren",
          "def": "Luisteren om te begrijpen in plaats van om te antwoorden, en dat laten merken."
        },
        {
          "term": "Parafraseren",
          "def": "De inhoud in je eigen woorden herhalen om te checken of je het begreep."
        },
        {
          "term": "Doorvragen",
          "def": "Eén laag dieper vragen, tot je bij het gevolg bent (de Inquiry uit MORE PIES)."
        },
        {
          "term": "Terugvertellen",
          "def": "Een punt in je eigen woorden terugvertellen zodat de ander het kan verbeteren; komt uit de zorg."
        }
      ]
    },
    {
      "id": "pm.outside.trust",
      "gist": "Vertrouw experts, maar controleer de resultaten die tellen, niet de methode, en controleer harder waar een fout het meest pijn doet.",
      "title": "Vertrouwen en controleren",
      "pre": [
        {
          "q": "Een programmeur maakt de besturing van een machine en zegt dat de noodstoppen werken. Jij kunt zijn code niet lezen. Wat is een verstandige controle?",
          "options": [
            "Hem schriftelijk laten bevestigen dat elke stop afzonderlijk is gecontroleerd en werkt",
            "Bij de test kijken waarin elke stop wordt geactiveerd, en hem laten aftekenen",
            "Het veiligheidsdeel van de code zelf lezen, met zijn hulp",
            "Hem vertrouwen, want om bewijs vragen ondermijnt hem"
          ],
          "answer": "Bij de test kijken waarin elke stop wordt geactiveerd, en hem laten aftekenen",
          "why": "Bij de test zie je of de machine echt stilvalt. Daar heb je geen code voor nodig. Een schriftelijke verklaring zegt dat hij het gelooft, niet dat het werkt. En om bewijs vragen is geen wantrouwen: bij een noodstop kan iemand gewond raken als het fout is."
        }
      ],
      "parts": [
        {
          "id": "verify",
          "title": "Vertrouwen, maar controleren",
          "teach": [
            "Vertrouwen maar controleren (trust but verify), een oud Russisch spreekwoord dat Ronald Reagan in de jaren tachtig beroemd maakte bij wapenonderhandelingen, is de werkregel met experts. Je vertrouwt hun vakmanschap en bedoelingen; je controleert de resultaten die echt tellen.\n\nControleren is geen wantrouwen. Experts controleren elkaar voortdurend: codereviews, testrapporten, een tweede engineer die een tekening tekent. Jij vraagt hetzelfde."
          ],
          "why": [
            "Vertrouwen zonder controle laat fouten pas bij go-live opduiken, en controle zonder vertrouwen maakt experts defensief. Beide doen laat de specialisten werken terwijl een tweede blik opvangt wat doorglipt."
          ],
          "simpler": [
            "Denk aan een badmeester bij een zwembad. Ouders vertrouwen erop dat de zwemmers het kunnen, toch houdt de badmeester het water in de gaten. Opletten is geen wantrouwen; zo blijft het bad veilig."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "results",
          "title": "Controleer resultaten, geen methodes",
          "teach": [
            "Controleer resultaten, geen methodes. Je kunt niet beoordelen hoe een kabel is berekend, maar je kunt vragen: “Wie heeft de berekening gecontroleerd, en waar is die getekend?” Je kunt geen code lezen, maar je kunt bij de test kijken.\n\nHet vier-ogenprincipe betekent dat elk belangrijk stuk werk door een tweede bevoegde persoon wordt gecontroleerd. Jouw taak is zorgen dat dat tweede paar ogen er is, niet het zelf zijn."
          ],
          "why": [
            "Een methode kun je zonder het vak niet beoordelen, maar een resultaat zie je: een test die slaagt, de handtekening van een bevoegde. Een tweede paar ogen vangt fouten waar het eerste paar blind voor is."
          ],
          "simpler": [
            "Denk aan een lift met een keuringssticker. Je kunt niet beoordelen hoe de remmen werken, maar je ziet de getekende sticker en je ziet de lift netjes op de verdieping stoppen. Je beoordeelt het resultaat, niet de methode."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "risk",
          "title": "Controleer harder waar het pijn doet",
          "teach": [
            "Risicogestuurd controleren: controleer harder waar een fout het meest pijn doet. Veiligheid, geld en alles wat je niet terug kunt draaien krijgen een volledige controle. Routinezaken krijgen een steekproef (spot check): een controle van een klein willekeurig deel in plaats van alles, zoals drie van de veertig tekeningen.\n\nZo vermijd je twee fouten: niks controleren, en alles controleren zodat experts zich bekeken voelen en trager gaan werken."
          ],
          "why": [
            "Alles controleren kost tijd en toont wantrouwen, niets controleren laat dure fouten staan. Inspanning leggen waar een fout duur is of niet terug te draaien geeft de meeste bescherming voor de tijd."
          ],
          "simpler": [
            "Denk aan een huiskeurder die de gasketel, de elektra en het dak scherp bekijkt, maar de verf slechts vluchtig. De inspanning gaat naar waar fouten gevaarlijk of niet te herstellen zijn."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "ask",
          "title": "Vragen zonder te beledigen",
          "teach": [
            "Hoe vraag je het zonder te beledigen: maak het over het proces, niet over de persoon, en zeg het vooraf. “In elk project vraag ik om de testresultaten van de veiligheidspunten. Het gaat niet om jou.” Vooraf afgesproken is het routine. Na een probleem ingevoerd voelt het als verdenking.\n\nEen klassieke fout: pas controleren als je iemand al wantrouwt. Dan komt de controle te laat."
          ],
          "why": [
            "Een controle die na een probleem komt voelt als verdenking, terwijl een controle die vooraf is afgesproken gewoon bij het project hoort. Het over het proces laten gaan houdt de verhouding goed."
          ],
          "simpler": [
            "Denk aan de beveiliging op een vliegveld. Iedereen loopt bij elke reis door dezelfde poort, dus niemand voelt zich uitgekozen. Een tascontrole na een verdacht voorval voelt als een beschuldiging."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "pushback",
          "title": "Als experts terugduwen",
          "teach": [
            "Experts duwen soms terug: “Daar hebben we geen tijd voor, al dat papierwerk.” Vaak hebben ze gelijk dat sommige controles alleen ritueel zijn. Vraag welke controles volgens hen echt problemen vangen, en houd die.\n\nEen scherpe vraag: “Als dit fout was, hoe zouden we daarachter komen, en hoe snel?” Is het antwoord “bij livegang”, dan heb je daarvoor een controle nodig."
          ],
          "why": [
            "Sommige controles zijn echt ritueel en kosten tijd zonder iets te vangen. Vragen welke controles problemen vangen houdt de nuttige over en toont respect, en vragen hoe snel je het zou merken onthult gaten."
          ],
          "simpler": [
            "Denk aan een rijschool die leerlingen na elke les een lang formulier laat invullen. Sommige vragen helpen; veel zijn ritueel. Vragen welke vragen echt fouten vangen, houdt de nuttige over."
          ],
          "example": {
            "kind": "worked",
            "text": "Robotcelproject. Veertig punten op de checklist van de leverancier. Geen ervan kun je zelf beoordelen.\n\nStap 1: sorteer op risico met de veiligheidskundige van de klant. Vijf punten zijn veiligheid (noodstoppen; het lichtscherm, een lichtstraal die de robot stopt als iemand erin grijpt; hekvergrendelingen die hem stoppen als een deur opengaat), drie zijn contractprestaties (snelheid, beschikbaarheid), tweeëndertig zijn routine.\nStap 2 voor de veertig punten: de vijf veiligheidspunten en de drie prestatiepunten krijgen een volledige controle: jij kijkt bij de test, en de veiligheidskundige tekent.\nStap 3: routine krijgt een steekproef: je kiest er willekeurig drie en vraagt ze te zien.\nStap 4: je spreekt dit bij de start af met de leverancier: “Zo controleer ik, in elk project.”\n\nResultaat: volledige grip op de acht punten die echt tellen, een lichte hand op de rest.",
            "split": "Stap 2 voor de veertig punten"
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Vertrouw ons nou maar, we hebben dit vaker gedaan.” En het antwoord: “Doe ik. Laat me de test toch zien.”",
      "recall": [
        {
          "q": "Een expert doet werk dat jij inhoudelijk niet kunt beoordelen. Wat controleer je dan wel?",
          "options": [
            "Of hij dit werk eerder goed heeft gedaan bij een ander project",
            "Of hij op schema loopt en genoeg uren heeft voor het werk",
            "De resultaten, en dat een tweede bevoegde persoon ze controleerde",
            "De stappen van zijn werk, voor zover je die kunt volgen"
          ],
          "answer": "De resultaten, en dat een tweede bevoegde persoon ze controleerde",
          "why": "Of een berekening klopt, kun je niet zien. Wel of de machine doet wat was afgesproken, en of een andere vakman het werk heeft nagekeken. Vraag dus wie dat was en wanneer. Een goed vorig project zegt iets over toen, en op schema lopen zegt niet dat het klopt."
        },
        {
          "q": "Een expert heeft de besturing van een machine geschreven. Jij vraagt om het vier-ogenprincipe. Wat moet er dan gebeuren?",
          "hint": "De naam telt lichaamsdelen. Vertaal dat naar mensen en hun taken.",
          "options": [
            "Een tweede bevoegde persoon controleert het werk",
            "Een tweede leverancier levert dezelfde besturing",
            "Een tweede projectleider beslist voortaan mee",
            "Een junior kijkt bij de expert over de schouder mee"
          ],
          "answer": "Een tweede bevoegde persoon controleert het werk",
          "why": "Je leest makkelijk over je eigen fout heen, omdat je weet wat er had moeten staan. Een ander ziet hem wel. Die moet het vak wel kennen: een junior die meekijkt, leert ervan, maar mist misschien juist de fout die ertoe doet."
        },
        {
          "q": "Je hebt te weinig tijd om al het werk van de experts na te lopen. Daarom kies je per punt hoe streng je controleert: dat heet risicogestuurd controleren. Wat controleer je helemaal?",
          "options": [
            "Van ieder punt evenveel, zodat niemand zich aangewezen voelt",
            "Het nieuwste werk, omdat dat nog niet getest is",
            "Wat de expert zelf het belangrijkst vindt",
            "Veiligheid, geld en wat je niet kunt terugdraaien"
          ],
          "answer": "Veiligheid, geld en wat je niet kunt terugdraaien",
          "why": "Daar doet een fout de meeste schade: iemand raakt gewond, er is veel geld weg of je kunt het niet herstellen. Van gewoon werk bekijk je een paar stukken. Controleer je alles even streng, dan blijft er te weinig tijd over voor wat echt mis kan gaan."
        },
        {
          "q": "Je wilt dat een tweede persoon het belangrijke werk van experts nakijkt. Wanneer spreek je die controles met ze af?",
          "options": [
            "Na het eerste probleem",
            "Bij de start, als routine",
            "Pas als de expert erom vraagt",
            "Bij livegang"
          ],
          "answer": "Bij de start, als routine",
          "why": "Weet iedereen vanaf dag één dat er iemand meekijkt, dan hoort het gewoon bij het werk. Begin je er pas mee nadat er iets misging, dan denkt de expert dat je hem niet meer vertrouwt."
        },
        {
          "q": "Een expert in je project klaagt: “Al die formulieren en controles, daar heb ik geen tijd voor.” Wat zeg je het best?",
          "options": [
            "“Ik snap het, maar ze horen nu eenmaal bij het project.”",
            "“Welke controle heeft bij jou weleens een fout gevonden?”",
            "“Goed, jij bent de expert. Dan slaan we de controles over.”",
            "“Ik zoek iemand die de formulieren voor je invult.”"
          ],
          "answer": "“Welke controle heeft bij jou weleens een fout gevonden?”",
          "why": "Misschien heeft hij gelijk dat een deel van de formulieren niets oplevert, en hij weet dat zelf het best. Wat fouten vindt, houd je; de rest mag weg. Sla je alles over, dan verdwijnt ook die ene nuttige. Laat je een ander invullen, dan kijkt er niemand meer echt naar."
        }
      ],
      "practice": [
        {
          "q": "Je kunt niet al het werk van experts zelf beoordelen. Welke omschrijving hoort bij elke manier van controleren?",
          "kind": "match",
          "pairs": [
            [
              "Vertrouwen maar controleren",
              "Vertrouw op vaardigheid en bedoeling, controleer de resultaten die ertoe doen"
            ],
            [
              "Vier-ogenprincipe",
              "Belangrijk werk wordt door een tweede bevoegde persoon gecontroleerd"
            ],
            [
              "Risicogestuurd controleren",
              "Controleer harder waar een fout het meest pijn doet"
            ],
            [
              "Steekproef",
              "Een controle van een kleine willekeurige selectie"
            ]
          ],
          "why": "Je hoeft het vak niet te kennen om te controleren. Laat bij belangrijk werk een tweede vakman kijken, kijk zelf vooral waar een fout veel schade geeft, en doe voor de rest een kleine steekproef. Wie alles controleert, heeft geen tijd voor wat er echt toe doet."
        },
        {
          "q": "Bij gewoon werk van experts bekijk je een paar stukken; dat heet een steekproef. Bij welk werk is dat te weinig en laat je alles controleren? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De noodstoppen van een robotcel",
            "De kleur van een etiket dat een expert koos",
            "Een grote betaling aan een leverancier",
            "De paginanummers in het werk van een expert",
            "Een oude machine die definitief wordt gesloopt"
          ],
          "answers": [
            "De noodstoppen van een robotcel",
            "Een grote betaling aan een leverancier",
            "Een oude machine die definitief wordt gesloopt"
          ],
          "why": "Werkt een noodstop niet, dan kan iemand gewond raken, en dan heb je niets aan een steekproef. Een grote betaling krijg je moeilijk terug, en een gesloopte machine ook niet. Is een etiket of paginanummer fout, dan verbeter je het gewoon."
        }
      ],
      "situation": {
        "scene": "MES-project. De leverancier zegt dat alle 300 productrecords zijn gemigreerd en gecontroleerd. De livegang is over twee weken. Jij kunt de data zelf niet beoordelen.",
        "ask": "Hoe controleer je dit zonder data-expert te worden?",
        "model": "Ik vraag wie het gecontroleerd heeft en hoe, en het resultaat op papier. Dan een steekproef met de mensen die de producten kennen: de planner kiest 10 willekeurige records en vergelijkt ze met het oude systeem. Kloppen ze alle 10, mooi. Zijn er 2 fout, dan klopt “alles gecontroleerd” niet en hebben we voor livegang een uitgebreidere controle nodig.",
        "rubric": [
          "Vraagt hoe het gecontroleerd is en door wie",
          "Gebruikt een steekproef door iemand die de inhoud kent",
          "Zegt vooraf welke uitkomst tot meer controle leidt"
        ],
        "pushback": {
          "lines": [
            "“We hebben ze al gecontroleerd. Nog een controle is zonde van de tijd van de planner.”",
            "“Als je één kleine fout vindt, blaas je het op tot een crisis.”"
          ],
          "model": "“Het is één uur van de planner tegenover een livegang waar foute data de lijn stillegt. Kloppen de tien, dan is dat goed nieuws voor jullie team en zeg ik dat in de stuurgroep. Zit er een fout in, dan kijken we eerst samen waarom voordat iemand het een crisis noemt.”",
          "rubric": [
            "Weegt de kleine moeite af tegen het risico bij livegang",
            "Maakt van een goede uitkomst een winst voor de leverancier",
            "Belooft een rustige, gezamenlijke reactie op een bevinding"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je het werk van een expert controleert als je het zelf niet kunt beoordelen.",
      "terms": [
        {
          "term": "Vertrouwen maar controleren",
          "def": "Het vakmanschap en de bedoelingen van mensen vertrouwen, en toch de resultaten controleren die echt tellen; een oud Russisch spreekwoord dat Reagan beroemd maakte."
        },
        {
          "term": "Vier-ogenprincipe",
          "def": "Elk belangrijk stuk werk wordt door een tweede bevoegde persoon gecontroleerd."
        },
        {
          "term": "Risicogestuurd controleren",
          "def": "Harder controleren waar een fout het meest pijn doet, lichter bij routinezaken."
        },
        {
          "term": "Steekproef",
          "def": "Een controle van een klein willekeurig deel in plaats van alles."
        }
      ]
    },
    {
      "id": "pm.outside.disagree",
      "gist": "Zet bij een meningsverschil tussen experts eerst de besliscriteria op tafel, scheid feit van oordeel, en laat de sponsor de gewichten kiezen.",
      "title": "Als experts het oneens zijn",
      "pre": [
        {
          "q": "Twee engineers zijn het oneens of een oude transformator gereviseerd of vervangen moet worden. Jij kunt niet beoordelen wie gelijk heeft. Wat is de beste eerste stap?",
          "options": [
            "Meegaan met de meest senior engineer, want ervaring telt hier het zwaarst",
            "Ze vragen het onderling uit te zoeken en dan terug te komen",
            "Een derde engineer de doorslag laten geven",
            "Eerst de besliscriteria afspreken: kosten, risico, stilstand, levensduur"
          ],
          "answer": "Eerst de besliscriteria afspreken: kosten, risico, stilstand, levensduur",
          "why": "Met afgesproken criteria wordt de ruzie een vergelijking die je kunt volgen, geen strijd om gezag."
        }
      ],
      "parts": [
        {
          "id": "criteria",
          "title": "Eerst criteria, dan opties",
          "teach": [
            "Als twee experts het oneens zijn, kun je de inhoud niet beoordelen, maar wel het besluit structureren. De meeste meningsverschillen tussen experts gaan niet over feiten; ze gaan over andere aannames of andere prioriteiten.\n\nStap één: zet de besliscriteria op tafel vóór de opties. Besliscriteria zijn de dingen waarop de keuze beoordeeld wordt: kosten, risico, tijd, kwaliteit, hoe makkelijk het te onderhouden is."
          ],
          "why": [
            "Een discussie over opties is vaak een botsing van onuitgesproken prioriteiten: de ene expert weegt kosten, de andere risico. Eerst de criteria noemen toont waarin ze echt verschillen en maakt van de ruzie een vergelijking."
          ],
          "simpler": [
            "Denk aan broers en zussen die een film kiezen voor de filmavond. De oudste wil een thriller, de jongste een komedie, dus ze twisten over titels. Als ze afspreken wat telt, zoals lengte, sfeer en wie mag kijken, wordt kiezen een vergelijking."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "fact",
          "title": "Feit tegenover oordeel",
          "teach": [
            "Scheid dan feit en oordeel. Een feit kun je controleren: “de transformator is 42 jaar oud”. Een oordeel is de inschatting van een expert: “hij gaat waarschijnlijk nog tien jaar mee”. Meningsverschillen zitten meestal in de oordelen.\n\nVraag elke expert: “Wat zou jou van mening doen veranderen?” Dat laat zien waar het meningsverschil echt op rust."
          ],
          "why": [
            "Feiten kun je controleren en afhandelen, een oordeel rust op ervaring en aannames. Vragen wat iemand van gedachten zou doen veranderen toont welke aanname het gewicht draagt, en daar zit het meningsverschil echt."
          ],
          "simpler": [
            "Denk aan het weer. “Gisteren regende het” is een feit dat je kunt nagaan. “Morgen regent het” is een oordeel. Weerkundigen kunnen het over de feiten eens zijn en toch verschillen in hun oordeel; vragen wat hun mening zou veranderen, toont waarom."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "weights",
          "title": "De gewogen score",
          "teach": [
            "Een gewogen score helpt als er meerdere criteria zijn: geef elk criterium een gewicht, scoor elke optie, vermenigvuldig en tel op. Het is geen toverij, en de gewichten zijn een zakelijke keuze, geen technische, dus stel ze vast met de sponsor.\n\nDe echte waarde: het laat zien waar de opties verschillen, en of de uitkomst verandert als een gewicht een beetje verschuift."
          ],
          "why": [
            "Scores met gewichten vermenigvuldigen maakt de afwegingen zichtbaar, zodat de sponsor ziet waarom een optie wint. De gewichten drukken uit wat het bedrijf waardeert, dus een technische expert hoort ze niet alleen te bepalen."
          ],
          "simpler": [
            "Denk aan een stel dat een flat kiest door huur, afstand en geluid te scoren. De scores zijn simpel; de gewichten zijn persoonlijk, want voor sommigen telt een korte reistijd het zwaarst. Draait een kleine verschuiving in de gewichten de winnaar om, dan ligt de keuze dicht bij elkaar."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "second",
          "title": "Second opinions",
          "teach": [
            "Een second opinion is een onafhankelijke kijk van een expert buiten de discussie. Gebruik hem voor grote keuzes die moeilijk terug te draaien zijn, en geef de tweede expert de vraag en de criteria mee, niet wie wat zei.\n\nNog een nuttige zet: vraag elke expert het standpunt van de ander zo goed te verwoorden dat die ander het ermee eens is. Dat koelt af en laat vaak zien dat ze dichter bij elkaar zitten dan het klonk."
          ],
          "why": [
            "Iemand buiten de discussie heeft geen belang bij een kant, dus diens blik toetst beide. Briefen op de vraag en de criteria voorkomt dat de second opinion simpelweg het luidste verhaal steunt."
          ],
          "simpler": [
            "Denk aan een huiseigenaar die een onafhankelijke bouwkundige naar een vochtige muur laat kijken nadat aannemers het oneens zijn. De bouwkundige wordt gebriefd over de vraag, niet over wie wat zei, zodat geen kant wordt bevoordeeld."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "failures",
          "title": "Fouten en een scherpe vraag",
          "teach": [
            "Klassieke fouten: beslissen op senioriteit, op wie het hardst praat, of het verschil delen in een oplossing waar geen van beide experts in gelooft. Een andere: het laten slepen, terwijl het project wacht.\n\nEen scherpe vraag: “Als we de optie van je collega kozen, wat zou er dan precies misgaan, en hoe waarschijnlijk is dat?” Zo worden meningen risico’s die je kunt vergelijken."
          ],
          "why": [
            "Senioriteit, volume en het verschil delen vervangen de echte redenen door iets makkelijkers. De andere optie vertalen naar de risico’s ervan maakt beide standpunten vergelijkbaar op dezelfde schaal."
          ],
          "simpler": [
            "Denk aan een gemeenteraad die een ruzie over een speeltuin beslecht door een stukje van beide plannen te bouwen: iets wat niemand wilde en dat bij niemand past. Als je elke kant vraagt wat er mis zou gaan met het plan van de ander, worden de opties vergelijkbaar."
          ],
          "example": {
            "kind": "worked",
            "text": "Netproject bij een fabriek. De eigen elektrotechnisch engineer van de fabriek wil de oude transformator houden en reviseren; de installateur wil hem vervangen.\n\nStap 1, criteria met de sponsor: kosten over 10 jaar, risico op ongeplande uitval, stilstand tijdens het werk.\nStap 2, feit versus oordeel: feit, de olietest laat stijgend vocht zien. Oordeel: “hij gaat nog 10 jaar mee” tegenover “hij kan binnen 5 jaar uitvallen”.\nStap 3, wat zou je van mening doen veranderen? De fabrieksengineer: “Een slechtere olietest volgend jaar.” De installateur: “Een schone test.”\nStap 4, een second opinion van een onafhankelijk testbureau op de olieresultaten.\n\nDe second opinion steunt vervangen binnen 3 jaar; de sponsor plant het in de zomerstop van volgend jaar."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Met alle respect voor mijn collega, maar dat is gewoon fout.” Tijd om naar de criteria te vragen.",
      "recall": [
        {
          "q": "Twee experts zijn het oneens over een keuze, en ieder blijft zijn eigen oplossing verdedigen. Wat bespreek je als eerste met ze?",
          "options": [
            "Welke opties er zijn, zodat iedereen ziet wat er ligt",
            "Hoeveel budget er is, want dat begrenst de opties",
            "Aan welke eisen de keuze straks moet voldoen",
            "Wie van de twee experts in het verleden vaker gelijk had"
          ],
          "answer": "Aan welke eisen de keuze straks moet voldoen",
          "why": "Zolang de een aan kosten denkt en de ander aan veiligheid, praten ze langs elkaar heen. Zijn ze het eens over wat telt, dan kun je de oplossingen naast elkaar leggen, en kun jij het ook volgen. Begin je met de opties, dan gaat de ruzie gewoon door."
        },
        {
          "lintOk": "Planningscijfers en contracttekst zijn echte twistpunten in projecten; de les zegt dat het verschil meestal in oordelen zit.",
          "q": "Twee experts zijn het oneens over een technische keuze. Waar zit zo’n meningsverschil meestal in?",
          "options": [
            "In hun oordelen en aannames",
            "In feiten die je kunt controleren",
            "In de cijfers van de planning",
            "In de tekst van het contract"
          ],
          "answer": "In hun oordelen en aannames",
          "why": "Een meting kunnen ze allebei nakijken, dus daar zijn ze het snel over eens. Wat die meting betekent, en wat er volgend jaar gebeurt, schat ieder anders in. Vraag dus: waar ga jij van uit?"
        },
        {
          "lintOk": "Wie de spreadsheet bouwt bepaalt in de praktijk vaak stil de gewichten; de les legt die bij de sponsor.",
          "q": "Je vergelijkt drie machines en geeft ze punten voor prijs, veiligheid en snelheid. Die drie tellen niet even zwaar mee in het totaal. Wie bepaalt hoe zwaar elk telt?",
          "hint": "Bedenk wie ermee moet leven als prijs zwaarder gaat tellen dan kwaliteit.",
          "options": [
            "De meest senior expert, die weet wat technisch telt",
            "De sponsor, want wat het zwaarst telt is een zakelijke keuze",
            "De leverancier, die dit soort scores vaker heeft gedaan",
            "Wie de spreadsheet bouwt, voor de consistentie"
          ],
          "answer": "De sponsor, want wat het zwaarst telt is een zakelijke keuze",
          "why": "Of prijs belangrijker is dan snelheid, volgt niet uit de techniek. Het hangt af van wat het bedrijf nodig heeft, en daar gaat de sponsor over. De experts geven daarna de punten. Laat je een leverancier de gewichten kiezen, dan wint al snel zijn eigen machine."
        },
        {
          "q": "Twee experts zijn het oneens over een grote keuze. Je vraagt een derde, die nergens bij betrokken is, om een second opinion: zijn eigen oordeel. Wat geef je hem mee?",
          "options": [
            "Welke kant jij op neigt, want dat scheelt hem tijd",
            "De goedkoopste optie, want dan blijft het kort",
            "De vraag en waar een goede oplossing aan moet voldoen",
            "De mails van de twee experts, zodat hij weet wie wat vindt"
          ],
          "answer": "De vraag en waar een goede oplossing aan moet voldoen",
          "why": "Weet hij wie wat vindt, of wat jij hoopt, dan kiest hij al snel een kant. Geef je hem alleen de vraag en de eisen, dan bekijkt hij het met frisse ogen. Komt hij op hetzelfde uit als een van de twee, dan zegt dat dus echt iets."
        },
        {
          "q": "Twee experts zijn het oneens over het vervangen van een pomp. Je vraagt ieder: “Wat zou jou van gedachten doen veranderen?” Wat laat dit zien?",
          "options": [
            "Welke expert meer ervaring met pompen heeft",
            "Of de pomp nog onder garantie valt",
            "Welke expert meer bereid is tot een compromis",
            "Waar het meningsverschil echt op rust"
          ],
          "answer": "Waar het meningsverschil echt op rust",
          "why": "Hun antwoorden noemen het feit of de aanname die het gewicht draagt, en daar zit het meningsverschil."
        }
      ],
      "practice": [
        {
          "q": "Je helpt experts die het oneens zijn tot een keuze te komen. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Besliscriteria",
              "De dingen waarop een keuze beoordeeld wordt"
            ],
            [
              "Oordeel",
              "De inschatting van een expert die nog niet te controleren is"
            ],
            [
              "Gewogen score",
              "Criteria met gewichten, opties gescoord en opgeteld"
            ],
            [
              "Second opinion",
              "Een onafhankelijke expertblik van buiten de discussie"
            ]
          ],
          "why": "Spreek eerst af waar je op let, dan zie je waar de experts echt verschillen. Een inschatting kun je nog niet nakijken, dus vraag waar die op steunt. Met punten en gewichten wordt de vergelijking zichtbaar. Blijft het een grote, lastige keuze, dan vraag je iemand van buiten."
        },
        {
          "q": "Je experts zijn het niet eens. Je kunt een expert van buiten om een second opinion vragen, maar dat kost tijd en geld. Wanneer heb je er echt iets aan? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Als de keuze groot is en moeilijk terug te draaien",
            "Als de keuze klein is en je die zo kunt terugdraaien",
            "Als hij van jou de vraag en de eisen krijgt, en verder niets",
            "Als hij vooraf van je hoort welke kant jij het liefst hebt",
            "Als je iemand zoekt die voor de goedkoopste optie stemt"
          ],
          "answers": [
            "Als de keuze groot is en moeilijk terug te draaien",
            "Als hij van jou de vraag en de eisen krijgt, en verder niets"
          ],
          "why": "Bij een grote keuze die vastligt, is een fout duurder dan een extra mening. Bij een kleine keuze probeer je het gewoon uit. Weet de expert wat jij wilt horen, dan krijg je je eigen mening terug, en daar betaal je dan voor."
        }
      ],
      "situation": {
        "scene": "MES-project. De architect van de leverancier wil een cloudoplossing; de IT-lead van de klant wil de servers op locatie in de fabriek. Het overleg wordt verhit en de sponsor wil over twee weken een besluit.",
        "ask": "Hoe leid je dit naar een besluit?",
        "model": "Ik stop de discussie over opties en vraag de sponsor om de criteria: kosten over vijf jaar, wat er met de productie gebeurt als de internetverbinding uitvalt, beveiliging, en wie het onderhoudt. Dan scoort elke expert beide opties op die criteria en zegt wat hem van mening zou doen veranderen. Blijft het internetrisico het struikelblok, dan haal ik daar een korte second opinion over. De sponsor beslist met één A4.",
        "rubric": [
          "Gaat van opties naar criteria, vastgesteld met de sponsor",
          "Laat elke expert redeneren vanuit de criteria",
          "Gebruikt een second opinion op het echte struikelblok en houdt de deadline"
        ],
        "pushback": {
          "lines": [
            "“Een scoreformulier is gewoon een manier om een politieke keuze aan te kleden.”",
            "“Jij snapt de techniek niet, dus hoe kun jij de scores beoordelen?”"
          ],
          "model": "“De scores beoordeel ik niet, dat doen jullie tweeën, en jullie zien elkaars scores. Het formulier beslist niet; het laat zien waar jullie echt verschillen, zodat de sponsor beslist op het echte punt, waarschijnlijk het internetrisico, in plaats van op wie het best argumenteerde. Verandert de uitkomst door de scores, mooi. Zo niet, dan zijn we een uur kwijt.”",
          "rubric": [
            "Is duidelijk dat hij de inhoud niet beoordeelt",
            "Laat het doel van het formulier zien: het echte verschil vinden",
            "Houdt het besluit bij de sponsor"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je twee experts die het oneens zijn naar een besluit leidt dat je zelf niet kunt beoordelen.",
      "terms": [
        {
          "term": "Besliscriteria",
          "def": "De dingen waarop een keuze beoordeeld wordt, zoals kosten, risico, tijd en onderhoudbaarheid."
        },
        {
          "term": "Oordeel",
          "def": "De inschatting van een expert die je niet zomaar kunt controleren, zoals hoe lang een installatie meegaat."
        },
        {
          "term": "Gewogen score",
          "def": "Opties scoren op gewogen criteria en optellen; de gewichten zijn een zakelijke keuze."
        },
        {
          "term": "Second opinion",
          "def": "Een onafhankelijke kijk van een expert buiten de discussie."
        }
      ]
    },
    {
      "id": "pm.outside.time",
      "gist": "Experts zijn schaars en contextwisseling kost ze tijd: vraag om blokken, bereid voor zodat hun uren tellen, en geef autonomie in het hoe.",
      "title": "Hun tijd en motivatie",
      "pre": [
        {
          "q": "De enige programmeur op je project werkt ook aan drie andere projecten. Wat is het waarschijnlijke effect?",
          "options": [
            "Veel tijd gaat op aan wisselen, dus elk project krijgt minder dan gepland",
            "Weinig effect, want ervaren programmeurs zijn gewend meerdere klussen te combineren",
            "Hij werkt sneller, want de druk houdt hem scherp",
            "Jouw project krijgt voorrang, omdat het het nieuwste is"
          ],
          "answer": "Veel tijd gaat op aan wisselen, dus elk project krijgt minder dan gepland",
          "why": "Na iedere wissel moet hij weer uitzoeken waar hij was. Doet hij dat een paar keer per dag, dan is een flink deel van de week weg zonder dat er iets af is. Ervaring helpt daar maar weinig tegen. Vraag dus om vaste dagdelen voor jouw project."
        }
      ],
      "parts": [
        {
          "id": "scarce",
          "title": "Experts zijn schaars",
          "teach": [
            "Experts zijn meestal het schaarste middel in een project: weinig mensen kunnen het werk en veel projecten willen ze. Je planning is maar zo echt als hun beschikbaarheid.\n\nContextwisseling (context switching) is wisselen tussen taken of projecten, en tijd verliezen om er weer in te komen. Gerald Weinberg (1992) gaf een vuistregel: op twee projecten verliest iemand ongeveer een vijfde van zijn tijd aan wisselen; op vijf kan het verlies naar driekwart gaan. Bronnen noemen wat andere cijfers, dus zie het als een grove richtlijn, geen meting."
          ],
          "why": [
            "Elke taakwissel kost tijd om het beeld in je hoofd weer op te bouwen, dus extra projecten halen uren weg zonder ze toe te voegen. Weinig mensen hebben de vaardigheid en veel projecten willen die."
          ],
          "simpler": [
            "Denk aan een ober die tegelijk meerdere tafels probeert te bedienen, de telefoon opneemt en borden afruimt. Elke wissel kost even moeite om de draad weer te vinden, en tegen sluitingstijd is er weinig af. Meer taken geven niet meer tijd."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "blocks",
          "title": "Vraag om blokken, bereid voor",
          "teach": [
            "Praktische gevolgen: vraag om blokken, niet om percentages. “Dinsdag en donderdag” is beter dan “40%”. Bereid voor zodat hun uren tellen: vragen opgeschreven, data klaar, besluiten op een rij. Haal ze niet naar overleggen waar ze niet nodig zijn; stuur in plaats daarvan een samenvatting van twee regels.\n\nEen timebox, een vast tijdslot voor een taak dat stopt als de tijd om is, helpt: “Twee uur op donderdag om het koppelingsontwerp te besluiten.”"
          ],
          "why": [
            "Blokken laten iemand in diep werk komen en erin blijven, terwijl verspreide percentages korte stukjes geven die vooral aan wisselen verloren gaan. Voorbereiding laat elk uur van een schaars persoon tellen."
          ],
          "simpler": [
            "Denk aan het boeken van een pianostemmer voor een vaste ochtend in plaats van losse minuten per dag. De stemmer zet zich neer, luistert goed en maakt het werk af. Losse minuten gaan op aan het in- en uitpakken van het gereedschap."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "drivers",
          "title": "Autonomie, meesterschap, zingeving",
          "model": { "id": "pm.outside.time.drivers", "after": 0 },
          "teach": [
            "Motivatie. Daniel Pink (Drive, 2009), voortbouwend op de zelfdeterminatietheorie van de psychologen Edward Deci en Richard Ryan, noemt drie drijfveren voor kenniswerk: autonomie, meesterschap en zingeving (purpose).\n\nAutonomie is zeggenschap over hoe je het werk doet. Meesterschap is beter worden in iets wat je belangrijk vindt. Zingeving is zien waar het werk voor is."
          ],
          "why": [
            "Mensen steken de meeste inspanning in werk dat ze kunnen sturen, waarin ze beter worden en waarvan ze de zin begrijpen. Deze drijfveren komen uit het werk zelf, dus ze houden langer stand dan een bonus of een deadline."
          ],
          "simpler": [
            "Denk aan een koorlid dat repeteert uit liefde, niet voor geld. Het koorlid bepaalt zelf hoe het oefent, wordt elke week beter en weet dat het concert het doel is. Een bonus is niet nodig om terug te komen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "foryou",
          "title": "Autonomie over het hoe",
          "teach": [
            "Voor jou: geef autonomie over het hoe, en wees stevig over het wat en wanneer. Vertel ze over het probleem, niet alleen de taak: “De operators verliezen hier 20 minuten per dienst aan; jouw koppeling lost dat op.” Noem hun werk bij naam waar de sponsor bij is.\n\nWat motivatie sloopt: prioriteiten veranderen zonder uitleg, overleggen zonder doel, en besluiten waarover ze adviseerden die zonder uitleg anders uitvallen."
          ],
          "why": [
            "Experts werken het best als ze het probleem horen en de methode zelf mogen kiezen, want zij kennen de methodes. Een vast wat en wanneer geeft jou nog steeds controle, en hun werk noemen maakt de motivatie zichtbaar."
          ],
          "simpler": [
            "Denk aan een beeldhouwer die hoort waar het standbeeld komt, hoe hoog het mag worden en wanneer het onthuld wordt. De beeldhouwer kiest steen en stijl. Vaste grenzen voor wat en wanneer laten ruimte voor het hoe."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "lever",
          "title": "Verdien aandacht, vraag wat telt",
          "teach": [
            "Een klassieke fout: de manager van de expert als enige hefboom zien. Zijn manager verdeelt de uren; zijn aandacht moet je verdienen.\n\nEen scherpe vraag aan een expert bij de start: “Wat zou dit project jouw tijd waard maken?” De een wil een interessant probleem, de ander een nette overdracht, weer een ander gewoon niet ’s nachts gebeld worden. Onthoud dan het antwoord."
          ],
          "why": [
            "Het besluit van een manager geeft je de uren; de eigen keuze van de expert geeft je de aandacht. Vragen wat het project hun tijd waard zou maken toont welke van de drijfveren ze belangrijk vinden."
          ],
          "simpler": [
            "Denk aan het vragen aan een reddingsbootvrijwilliger om te helpen op een goededoelenmarkt. Niemand kan het bevelen. Je verdient de hulp door te vragen wat de avond de moeite waard zou maken en door met naam te bedanken."
          ],
          "example": {
            "kind": "faded",
            "text": "Robotcelproject. De enige veiligheidsspecialist van de leverancier zit op vier projecten en mist steeds jouw sessies. Je project heeft de komende 8 weken ongeveer 40 uur van hem nodig. Zijn manager zegt: “Hij zit voor 25% op jouw project.”\n\nEen grove vuistregel die vaak aan Weinberg wordt toegeschreven geeft iemand op vier projecten maar ongeveer 10% van zijn tijd per project; de rest gaat op aan wisselen. Ga uit van een werkweek van 40 uur.",
            "ask": "Hoe regel je zijn tijd en zijn aandacht?",
            "reveal": "Op papier is 25% van 8 weken × 40 uur 80 uur. Met de grove 10% van Weinberg is het ongeveer 32 uur, minder dan de 40 die je nodig hebt.\n\nVertaal het percentage naar blokken: vraag zijn manager om één vaste dag van 8 uur per twee weken (4 dagen, 32 uur), plus twee halve dagen voor de veiligheidstest (8 uur), nu ingepland. Samen 40 uur aan geconcentreerde tijd.\n\nBereid elke dag voor: vragen, tekeningen en besluiten klaar, zodat er geen uur verloren gaat. Vraag hem wat het project de moeite waard zou maken, misschien minder late telefoontjes van de bouwplaats. Noem zijn werk daarna bij naam in de stuurgroep."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Ik zit op vier projecten. Ik kom deze week aan de jouwe toe.” Vertaling: misschien.",
      "recall": [
        {
          "q": "Een expert springt de hele dag tussen drie projecten. Wat wordt met contextwisseling bedoeld?",
          "hint": "Context is wat je in je hoofd moet hebben voor je aan de slag kunt. Bij welke opties bouw je dat opnieuw op?",
          "options": [
            "Halverwege een project van leverancier wisselen",
            "De scope veranderen nadat de planning met de sponsor is afgesproken",
            "Een expert die van het ene team naar het andere wordt overgeplaatst",
            "Wisselen tussen taken en tijd verliezen om er weer in te komen"
          ],
          "answer": "Wisselen tussen taken en tijd verliezen om er weer in te komen",
          "why": "Wie midden in een lastige klus wordt gestoord, moet daarna weer uitzoeken waar hij was. Gebeurt dat een paar keer per dag, dan is er veel tijd weg zonder dat het werk opschiet. Vraag een expert dus liever om een halve dag achter elkaar dan om losse halfuurtjes."
        },
        {
          "q": "Je hebt een expert twee dagdelen per week nodig. Hoe vraag je om zijn tijd?",
          "options": [
            "Als percentage van zijn week",
            "In blokken: vaste dagen of halve dagen",
            "Pas als er een probleem speelt",
            "Week na week opnieuw via de sponsor, zodat het voorrang krijgt"
          ],
          "answer": "In blokken: vaste dagen of halve dagen",
          "why": "Een expert die net op gang is, wil je niet na een uur weer kwijt. Met vaste dagdelen kan hij doorwerken en zegt hij makkelijker nee tegen anderen. “Twintig procent” klinkt duidelijk, maar niemand weet welke uren dat zijn, en dan schuift jouw werk steeds op."
        },
        {
          "lintOk": "Waardering, collega’s en doorgroeien zijn wat mensen zelf noemen als hun gevraagd wordt wat motiveert; Pink noemt drie andere.",
          "q": "Je leidt specialisten die vooral denkwerk doen, en wilt dat ze gemotiveerd blijven. Daniel Pink schreef daar een boek over. Wat werkt volgens hem het best?",
          "options": [
            "Waardering krijgen, fijne collega’s hebben en kunnen doorgroeien",
            "Duidelijke regels, een beloning achteraf en een strakke deadline",
            "Veel feedback, meetbare doelen en een bonus aan het eind",
            "Zelf kiezen hoe, ergens beter in worden en weten waarvoor"
          ],
          "answer": "Zelf kiezen hoe, ergens beter in worden en weten waarvoor",
          "why": "Pink noemt dat autonomie, meesterschap en zingeving (Drive, 2009). Die zitten in het werk zelf, dus ze blijven werken als de beloning allang vergeten is. Waardering en fijne collega’s zijn prettig, maar maken saai of zinloos werk niet interessant."
        },
        {
          "q": "Een expert gaat voor jouw project een koppeling bouwen. Hij wil weten wat hij zelf mag bepalen. Wat laat je aan hem over?",
          "options": [
            "Wat er straks komt, zodat hij zich eigenaar voelt",
            "Wanneer het af is, zodat hij zijn werk zelf kan plannen",
            "Hoe hij het bouwt, binnen de afgesproken eisen en datum",
            "Het hele project, want hij is hier de expert"
          ],
          "answer": "Hoe hij het bouwt, binnen de afgesproken eisen en datum",
          "why": "Hij weet beter dan jij hoe je zoiets bouwt, en mensen werken liever op hun eigen manier. Maar andere mensen rekenen op wat er komt en op de datum. Verandert hij die alleen, dan klopt hun planning niet meer. Daarover beslis je dus samen met de sponsor."
        },
        {
          "q": "Je wilt dat een expert zich voor jouw project inzet. Welke openingsvraag past het best bij wat experts motiveert?",
          "options": [
            "Hoeveel uur kun je dit project geven?",
            "Wat zou dit project jouw tijd waard maken?",
            "Wie bepaalt jouw prioriteiten op dit project?",
            "Kun je ook avonden werken voor dit project?"
          ],
          "answer": "Wat zou dit project jouw tijd waard maken?",
          "why": "Je vraagt wat hij zelf belangrijk vindt: vrij kunnen kiezen, ergens beter in worden, of werk dat ergens goed voor is. Met dat antwoord kun je de taak zo maken dat hij hem graag doet. Vraag je alleen naar uren, dan krijg je uren."
        }
      ],
      "practice": [
        {
          "q": "Experts hebben weinig tijd en moeten er zin in houden. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Contextwisseling",
              "Wisselen tussen taken en tijd verliezen om er weer in te komen"
            ],
            [
              "Timebox",
              "Een vast blok tijd dat eindigt als de tijd om is"
            ],
            [
              "Autonomie",
              "Controle over hoe je het werk doet"
            ],
            [
              "Zingeving",
              "Zien waar het werk voor dient"
            ]
          ],
          "why": "Een expert die steeds wisselt, verliest tijd voordat hij weer op gang is. Met een timebox geef je hem een rustig blok. Zin in het werk houdt hij als hij zelf mag bepalen hoe hij het doet en ziet waar het goed voor is."
        },
        {
          "q": "Een expert werkte met plezier aan je project, maar doet nu alleen nog het hoognodige. Wat kan dat veroorzaakt hebben? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Zijn taken veranderden een paar keer en niemand zei waarom",
            "In de overleggen was duidelijk wat er besloten moest worden",
            "Zijn advies werd niet gevolgd en hij hoorde niet waarom",
            "Je noemde zijn naam bij de sponsor toen iets goed ging",
            "Hij zat in overleggen waar niets uit kwam"
          ],
          "answers": [
            "Zijn taken veranderden een paar keer en niemand zei waarom",
            "Zijn advies werd niet gevolgd en hij hoorde niet waarom",
            "Hij zat in overleggen waar niets uit kwam"
          ],
          "why": "Een expert wil zelf kunnen kiezen, goed zijn in zijn vak en weten waar het voor is. Verandert zijn werk zonder uitleg, dan lijkt het alsof zijn mening niet telt. Je mag zijn advies best niet volgen, maar vertel hem dan waarom."
        }
      ],
      "situation": {
        "scene": "Project met de netbeheerder. De beveiligingsengineer van de netbeheerder, degene die instelt wanneer de schakelinstallatie bij een storing de stroom afschakelt, heeft jouw klus twee keer lager op haar lijst gezet. Haar manager zegt dat ze overbelast is. Je inschakeldatum hangt af van haar instellingen.",
        "ask": "Wat doe je?",
        "model": "Ik vraag haar direct wat ze nodig heeft om onze klus in één keer te doen, en maak het makkelijk: alle tekeningen en gegevens in één pakket, een vaste halve dag ingepland. Ik vraag haar manager om die halve dag, gekoppeld aan de inschakeldatum. En ik vraag haar wat bij zulke klussen meestal haar tijd verspilt, zodat we dat kunnen vermijden.",
        "rubric": [
          "Maakt het haar makkelijk: een compleet pakket en een vast slot",
          "Gebruikt haar manager voor de tijd, niet als stok",
          "Vraagt wat haar helpt, en bouwt zo aan haar motivatie"
        ],
        "pushback": {
          "lines": [
            "“Iedereens klus is urgent. Waarom zou de jouwe voorgaan?”",
            "“Een halve dag is niet genoeg als je tekeningen weer onvolledig zijn.”"
          ],
          "model": "“Terecht, ik vraag niet om voor te gaan, ik vraag om een vast slot zodat je het kunt plannen. En over de tekeningen heb je gelijk: stuur me je checklist, dan zorg ik dat het pakket van de installateur er twee dagen vooraf aan voldoet. Lukt dat niet, dan zeg ik het slot zelf af zodat je het niet verspilt.”",
          "rubric": [
            "Claimt geen voorrang boven anderen",
            "Accepteert het punt over de tekeningen en lost het op",
            "Beschermt haar tijd, zelfs ten koste van zichzelf"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je tijd en echte aandacht krijgt van een drukke expert.",
      "terms": [
        {
          "term": "Contextwisseling",
          "def": "Wisselen tussen taken of projecten en tijd verliezen om er weer in te komen."
        },
        {
          "term": "Timebox",
          "def": "Een vast tijdslot voor een taak dat stopt als de tijd om is."
        },
        {
          "term": "Autonomie",
          "def": "Zeggenschap over hoe je je werk doet; een van de drie drijfveren van Pink."
        },
        {
          "term": "Meesterschap",
          "def": "Beter worden in iets wat je belangrijk vindt; een van de drie drijfveren van Pink."
        },
        {
          "term": "Zingeving",
          "def": "Zien waar het werk voor is; een van de drie drijfveren van Pink."
        }
      ]
    },
    {
      "id": "pm.outside.redflags",
      "gist": "Drie rode vlaggen: altijd “bijna klaar”, vage antwoorden en geen demo; reageer met gerichte vragen en vraag om bewijs.",
      "title": "Rode vlaggen",
      "pre": [
        {
          "q": "Een ontwikkelaar meldt al zes weken dat een koppeling “voor 90% klaar” is. Hij werkt er de hele week aan en zegt dat het meevalt. Welke vraag vertelt je het meest over hoe het er echt voor staat?",
          "options": [
            "“Welke punten zijn er nog over, en welk is het lastigst?”",
            "“Op welke datum is de koppeling volgens jou helemaal af?”",
            "“Heb je iemand nodig om je met die laatste 10% te helpen?”",
            "“Hoeveel uur heb je er deze zes weken in gestoken?”"
          ],
          "answer": "“Welke punten zijn er nog over, en welk is het lastigst?”",
          "why": "Wekenlang “bijna klaar” betekent meestal dat het moeilijkste deel nog moet komen. Punt voor punt vragen maakt dat zichtbaar. Op een datum krijg je weer een schatting, net als die 90%. Hulp aanbieden is goed zodra je weet waar het op vastzit."
        }
      ],
      "parts": [
        {
          "id": "flag",
          "title": "Wat een rode vlag is",
          "teach": [
            "Een rode vlag (red flag) is een waarschuwingsteken dat er iets mis is voordat het in de planning zichtbaar wordt. Buiten je vak zie je het technische probleem niet, maar je ziet de signalen ervan wel in hoe mensen praten en rapporteren.\n\nDrie rode vlaggen dekken veel: altijd “bijna klaar”, vage antwoorden, en geen demo."
          ],
          "why": [
            "Problemen zie je aan hoe mensen praten en rapporteren voordat ze in het plan zichtbaar worden, omdat mensen hun woorden sneller aanpassen dan hun resultaten. Patronen in die woorden herkennen laat je ingrijpen als het probleem nog klein is."
          ],
          "simpler": [
            "Denk aan een rookmelder. Die zegt niet wat er brandt, maar waarschuwt voordat de vlammen zich verspreiden, en dan ga je kijken. Een rode vlag werkt hetzelfde."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "almost",
          "title": "Altijd “bijna klaar”",
          "teach": [
            "Altijd “bijna klaar”. De negentig-negentigregel, toegeschreven aan Tom Cargill van Bell Labs en in 1985 bekend gemaakt door Jon Bentley, grapt: de eerste 90 procent van de code kost de eerste 90 procent van de ontwikkeltijd; de resterende 10 procent kost de andere 90 procent.\n\nAls het percentage wekenlang nauwelijks beweegt, vraag dan wat er nog over is, punt voor punt, en welk punt het moeilijkst is."
          ],
          "why": [
            "Het begin van een klus is zichtbaar en telt snel, terwijl het moeilijke laatste deel verrassingen verbergt die even lang duren als al het voorgaande. Een percentage dat nauwelijks beweegt betekent dus dat het moeilijke deel nog niet is aangepakt."
          ],
          "simpler": [
            "Denk aan een tuinhuisje dat al maanden “bijna af” is. De wanden gingen er snel op; het dak, de deur en de bedrading kosten net zoveel tijd als al het andere. “Bijna” blijft staan terwijl het moeilijke deel wacht."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vague",
          "title": "Vage antwoorden",
          "teach": [
            "Vage antwoorden. “We zijn ermee bezig.” “Het zou goed moeten komen.” “Wat kleine issues.” Eén vaag antwoord is normaal; een patroon is een signaal. Vraag om details: “Welke issues, en wat is de volgende stap bij elk?” Wie het in de hand heeft, antwoordt in één zin; wie dat niet heeft, wordt vager.\n\nWatermeloenstatus is een status die van buiten groen is en van binnen rood: gemeld als prima, terwijl het team weet dat het niet zo is."
          ],
          "why": [
            "Wie de controle heeft kent de details en kan in een zin antwoorden; wie die niet heeft verschuilt zich in algemene woorden. Een groene status over rode details houdt stand omdat slecht nieuws ongemakkelijk is om te melden."
          ],
          "simpler": [
            "Denk aan een kind dat “goed” antwoordt op de vraag over school. Vraag welke les en wat er gebeurde. Een kind zonder iets te verbergen vertelt een kort verhaal; een kind met een probleem wordt vager."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "demo",
          "title": "Geen demo",
          "teach": [
            "Geen demo. Een demo is het ding live laten werken, geen slides erover. Als een team dat al maanden bouwt niets werkends kan laten zien, is dat de sterkste rode vlag van de drie.\n\nAndere signalen: één persoon die alles weet en niks deelt, een leverancier die steeds van contactpersoon wisselt, testen die steeds worden uitgesteld, en slecht nieuws dat altijd de dag voor een deadline komt."
          ],
          "why": [
            "Alleen een werkend systeem bewijst dat de onderdelen passen; slides kunnen alles zeggen. Na maanden bouwen heeft een team dat niets draaiends kan laten zien waarschijnlijk de moeilijke integratie nog niet bereikt."
          ],
          "simpler": [
            "Denk aan een band die maandenlang over het nieuwe nummer praat maar het nooit speelt. Pas als je het hoort, weet je of het werkt. Gesprekken en slides kunnen je dat niet vertellen."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "careful",
          "title": "Eén vlag: vraag, beschuldig niet",
          "teach": [
            "Let op: één vlag is een reden om te vragen, geen bewijs van problemen. Experts zijn vaak eerlijk optimistisch, en sommige problemen zijn echt bijna opgelost.\n\nReageer met vragen en bewijs, niet met beschuldigingen. En kijk naar jezelf: als slecht nieuws je laat bereikt, voelen mensen zich misschien niet veilig om het te brengen. Een scherpe vraag: “Waar maak je je zorgen over dat je me nog niet verteld hebt?”"
          ],
          "why": [
            "Eerlijk optimisme en echte problemen lijken van buiten op elkaar, dus een enkele vlag bewijst niets. Vragen en bewijs scheiden ze, en slecht nieuws dat laat komt zegt vaak dat mensen zich niet veilig voelen om het jou te vertellen."
          ],
          "simpler": [
            "Denk aan buikpijn na een grote maaltijd. Meestal is het onschuldig, dus een teken op zich is geen reden tot paniek. Maar je stelt wat vragen en let op of het terugkomt."
          ],
          "example": {
            "kind": "faded",
            "text": "MES-project, maand 4. Drie weken achter elkaar meldt de leverancier de module voor labelprinten als “bijna klaar, wat kleine issues”. De status is groen. De demo van afgelopen vrijdag is verschoven “omdat de testomgeving plat lag”. De developer die het bouwde, is net naar een andere klant van de leverancier gegaan.",
            "ask": "Hoeveel rode vlaggen zie je, en wat zou je deze week doen?",
            "reveal": "Minstens vier: wekenlang bijna klaar, vage “kleine issues”, een uitgestelde demo, en de sleutelpersoon die vertrekt. De groene status is misschien een watermeloen.\n\nDeze week: vraag de open issues als lijst met bij elk een eigenaar en datum. Vraag de demo op een vaste dag, op elke omgeving die werkt, desnoods een laptop. Vraag wie nu eigenaar is van de module en hoe de overdracht ging. Vertel de sponsor dat het oranje is tot de demo, met de redenen."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het is eigenlijk klaar, alleen nog wat kleine dingen.” Vraag om de lijst.",
      "recall": [
        {
          "q": "Het project is “bijna klaar”, en dat duurt al weken. Waar waarschuwt de negentig-negentigregel voor?",
          "options": [
            "Dat ongeveer 90% van de grote projecten over budget gaat",
            "Dat de laatste 10% net zo lang kan duren als de eerste 90%",
            "Dat 90% van de bugs meestal in 10% van de code zit",
            "Dat 90% van de waarde al uit de eerste 10% van het werk komt"
          ],
          "answer": "Dat de laatste 10% net zo lang kan duren als de eerste 90%",
          "why": "Toegeschreven aan Tom Cargill, bekend gemaakt door Jon Bentley (1985): “bijna klaar” kan lang duren. “Bijna klaar” is de projectversie van het appje “ik ben onderweg”, verstuurd vanaf de bank. Vraag dus wat er nog moet gebeuren."
        },
        {
          "q": "Je leest in een rapport van een leverancier het woord “watermeloenstatus”. Wat bedoelt de schrijver daarmee?",
          "hint": "Vertaal de vrucht naar een rapport: wat zie je eerst, en wat na het doorsnijden?",
          "options": [
            "Een project dat rood is maar langzaam groen wordt",
            "Een status die aan het eind van de maand wordt bijgewerkt",
            "Groen gemeld, terwijl het team weet dat het rood is",
            "Een project waarvan de vraag met het seizoen meebeweegt"
          ],
          "answer": "Groen gemeld, terwijl het team weet dat het rood is",
          "why": "Een watermeloen is van buiten groen en van binnen rood. Vaak durft het team slecht nieuws niet te melden, of het rapport maakt het mooier dan het is. Vraag daarom niet alleen naar de kleur, maar ook wat er deze week af is en wat er nog tegenzit."
        },
        {
          "q": "Een leverancier bouwt al acht maanden aan software voor jouw project, en je hebt er nog niets van zien werken. In één week vallen je vier dingen op. Welk signaal weegt het zwaarst?",
          "options": [
            "Hij toont de schermen op slides, en niet in het echt",
            "Hij schuift de oplevering voor de tweede keer een week op",
            "Hij heeft voor de tweede keer een andere contactpersoon",
            "Hij antwoordt op een vraag over fouten dat het goed komt"
          ],
          "answer": "Hij toont de schermen op slides, en niet in het echt",
          "why": "Na acht maanden moet er iets zijn wat echt werkt, al is het klein. Slides laten zien wat er bedacht is, niet wat er draait. De andere drie zijn ook waarschuwingen, maar dat kun je navragen. Vraag dus om een demo met echte gegevens."
        },
        {
          "q": "Je ziet in een project één rode vlag, bijvoorbeeld een demo die steeds wordt uitgesteld. Wat is de juiste reactie?",
          "options": [
            "Het melden bij de sponsor, voordat het groter wordt",
            "Het noteren, en bij de volgende demo extra goed opletten",
            "De leverancier om een nieuwe datum voor de demo vragen",
            "Vragen wat er nog niet werkt, en of je dat mag zien"
          ],
          "answer": "Vragen wat er nog niet werkt, en of je dat mag zien",
          "why": "Misschien was iemand ziek. Dat hoor je als je vraagt wat er nog niet werkt. Ga je meteen naar de sponsor, dan maak je ruzie over iets wat niets hoeft te zijn. Wacht je op de volgende demo, dan ben je misschien te laat. En een nieuwe datum kreeg je al vaker: die zegt niet waarom hij steeds schuift."
        },
        {
          "q": "Je kunt het technische werk in je project niet beoordelen. Op papier ziet alles er goed uit. Wat zegt je dan het meest over hoe het project er echt voor staat?",
          "options": [
            "Of het team zijn geplande uren deze maand heeft gemaakt",
            "Of iemand week na week meldt dat het bijna klaar is",
            "Of de mijlpalen van deze maand zijn afgevinkt",
            "Of de status op het weekrapport nog groen is"
          ],
          "answer": "Of iemand week na week meldt dat het bijna klaar is",
          "why": "Zegt iemand drie weken lang dat het bijna klaar is, dan zit hij waarschijnlijk vast. Uren, vinkjes en groen vult het team zelf in, en die zeggen niet of het werkt. Vraag dan: wat is er precies nog niet af, en wat kan ik al zien?"
        }
      ],
      "practice": [
        {
          "q": "Zonder de techniek te kennen wil je zien of een project in de problemen zit. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Rode vlag",
              "Een waarschuwingsteken voordat problemen in de planning zichtbaar worden"
            ],
            [
              "Negentig-negentigregel",
              "Het laatste deel van het werk kost evenveel tijd als de rest"
            ],
            [
              "Watermeloenstatus",
              "Groen gemeld terwijl het team weet dat het rood is"
            ],
            [
              "Demo",
              "Het ding live laten werken"
            ]
          ],
          "why": "Een rode vlag is een reden om door te vragen, zoals wekenlang “90% klaar”. Want het laatste stuk is vaak het lastigst. Een groene status kun je zo invullen, ook als het team beter weet. Een demo laat zien wat er echt werkt, dus vraag daarom."
        },
        {
          "q": "Je kunt het technische werk in je project niet beoordelen, maar je ziet wel wat er om je heen gebeurt. Bij welke signalen vraag je door? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een belangrijke expert vertrekt en draagt weinig over",
            "De tests worden steeds een week uitgesteld",
            "Het team laat regelmatig iets zien wat werkt",
            "Je krijgt bij de leverancier telkens een andere contactpersoon",
            "In de planning staat wat er deze week gebeurt"
          ],
          "answers": [
            "Een belangrijke expert vertrekt en draagt weinig over",
            "De tests worden steeds een week uitgesteld",
            "Je krijgt bij de leverancier telkens een andere contactpersoon"
          ],
          "why": "Vertrekt een expert, dan is zijn kennis weg. Een test die steeds schuift, zou misschien mislukken. En met telkens een nieuwe contactpersoon weet niemand meer wat er is afgesproken. Het hoeft niet mis te zijn, dus vraag door. Iets zien werken is juist een goed teken."
        }
      ],
      "situation": {
        "scene": "Robotcelproject. Twee weken voor de acceptatietest blijft de projectleider van de leverancier zeggen “we liggen op koers”, maar hij kan niet zeggen wanneer de cel met echte dozen draait. Het bezoek dat je had gepland is twee keer afgezegd.",
        "ask": "Hoe breng je dit bij hem ter sprake?",
        "model": "“Ik wil ‘op koers’ graag geloven, en ik moet het zien. Kunnen we deze week een sessie inplannen waarin de cel echte dozen draait, ook als het langzaam gaat en met storingen? En kun je me de lijst sturen van wat nog openstaat, met eigenaar en datum? Als er problemen zijn, hoor ik het liever nu: dan kunnen we aan de kant van de klant nog dingen verschuiven, over twee weken niet meer.”",
        "rubric": [
          "Benoemt de behoefte aan bewijs zonder te beschuldigen",
          "Vraagt om een demo op een vaste datum en een concrete lijst open punten",
          "Maakt het veilig en nuttig om nu slecht nieuws te delen"
        ],
        "pushback": {
          "lines": [
            "“Een demo nu laat een halve cel zien. Dat geeft een verkeerd beeld.”",
            "“Zeg je nou dat we liegen over op koers liggen?”"
          ],
          "model": "“Nee, ik zeg dat ik het nog niet kan zien, en ik rapporteer wat ik zie. Een halve cel die langzaam draait geeft het juiste beeld: dat hij draait. Ik vertel de klant vooraf dat het een demo van werk in uitvoering is. Wil je dat liever niet, stuur me dan vandaag de open lijst, en we plannen de demo voor volgende woensdag.”",
          "rubric": [
            "Weerspreekt de beschuldiging rustig en blijft bij bewijs",
            "Brengt een ruwe demo als nuttig",
            "Biedt een alternatief met een vaste datum"
          ]
        }
      },
      "sayIt": "Noem in 60 seconden drie rode vlaggen en zeg bij elk welke vraag je zou stellen.",
      "terms": [
        {
          "term": "Rode vlag",
          "def": "Een waarschuwingsteken dat er iets mis is voordat het in de planning zichtbaar wordt."
        },
        {
          "term": "Negentig-negentigregel",
          "def": "De grap dat de eerste 90% van het werk 90% van de tijd kost en de laatste 10% de andere 90% (Cargill, bekend gemaakt door Bentley, 1985)."
        },
        {
          "term": "Watermeloenstatus",
          "def": "Een status die van buiten groen wordt gemeld terwijl hij van binnen rood is."
        },
        {
          "term": "Demo",
          "def": "Het ding live laten werken, geen slides erover."
        }
      ]
    },
    {
      "id": "pm.outside.progress",
      "gist": "Meet voortgang aan mijlpalen die ja of nee zijn en pas tellen als het bewijs er is; percentage gereed is een mening.",
      "title": "Voortgang meten zonder vakkennis",
      "pre": [
        {
          "lintOk": "Extra uren melden is een heel gewone voortgangsmelding; de les meet aan wat aantoonbaar af is.",
          "q": "Welke voortgangsmelding geeft je de meeste grip als je het werk niet kunt beoordelen?",
          "options": [
            "“We zitten op 70% gereed, iets voor op wat we gepland hadden.”",
            "“Vier van de zes mijlpalen zijn af met testrapport; de vijfde staat voor vrijdag.”",
            "“Het team heeft hard gewerkt en deze maand extra uren gemaakt.”",
            "“We hebben 70% van het budget uitgegeven, netjes volgens de planning voor deze maand.”"
          ],
          "answer": "“Vier van de zes mijlpalen zijn af met testrapport; de vijfde staat voor vrijdag.”",
          "why": "Vier testrapporten kun je opvragen en tellen. Een getal als 70% is wat iemand denkt, en het laatste stuk duurt vaak het langst. Hard werken en geld uitgeven zeggen ook niet of er iets af is: dat kan allebei terwijl er nog niets werkt."
        }
      ],
      "parts": [
        {
          "id": "milestone",
          "title": "Mijlpalen: ja of nee",
          "teach": [
            "Buiten je vak kun je niet naar het werk kijken en beoordelen hoe ver het is. Meet voortgang dus aan dingen die af zijn of niet af, met bewijs dat je kunt zien.\n\nEen mijlpaal (milestone) is een punt in het project waarop een duidelijk resultaat er moet zijn: “koppeling getest met echte orders”, “schakelinstallatie onder spanning”. Het is ja of nee, geen percentage."
          ],
          "why": [
            "Een percentage is een gevoel, terwijl een mijlpaal een toestand is die er wel of niet is. Als je het werk niet kunt zien, kun je alleen ja-of-nee-resultaten met bewijs zelf controleren."
          ],
          "simpler": [
            "Denk aan het beklimmen van een ladder. Je staat op een sport of niet. “Ik ben al aardig onderweg” zegt weinig, maar dat je op het dak staat, kan iedereen zien."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "percent",
          "title": "Percentage gereed is een mening",
          "teach": [
            "Percentage gereed, het deel van het werk dat af zou zijn, is buiten je vak de zwakste maat: het is een mening, en het blijft vaak rond de 90% hangen. Uitgegeven budget zegt iets over geld, niet over voortgang.\n\nTel in plaats daarvan afgeronde mijlpalen, en tel een mijlpaal pas als het bewijs er is: een getekend testrapport, een demo, een goedgekeurde tekening."
          ],
          "why": [
            "Inspanning en voortgang verschillen: er kunnen uren worden besteed zonder resultaat. Werk loopt ook vast tegen het eind omdat het moeilijke laatste deel wordt onderschat, dus een percentage flatteert, terwijl een getekend rapport toont wat er echt is."
          ],
          "simpler": [
            "Denk aan een wandelaar die al een uur zegt “bijna boven”. Inspanning is makkelijk te melden, en het laatste stuk is steil en traag. Een foto bij het topkruis laat zien waar de wandelaar echt is."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "criteria",
          "title": "Acceptatiecriteria en klaar",
          "teach": [
            "Acceptatiecriteria zijn de voorwaarden waaraan een resultaat moet voldoen om geaccepteerd te worden, opgeschreven voordat het werk begint. “Het label print in minder dan 3 seconden en alle 12 velden kloppen met de order.” Spreek ze af met expert en gebruiker, dan is “klaar” later geen discussiepunt.\n\nDe definition of done is de gedeelde kwaliteitsnorm waaraan werk moet voldoen om als af te tellen, zoals getest, gedocumenteerd, gereviewd. Hij komt uit de Scrum Guide; de meeste teams houden hem bij als korte checklist, en hij werkt in elk project."
          ],
          "why": [
            "Als “klaar” vooraf is afgesproken, kan niemand het achteraf herdefiniëren om bij het gebouwde te passen. Opgeschreven criteria maken van een meningsverschil een controle tegen een lijst."
          ],
          "simpler": [
            "Denk aan een bakwedstrijd met een regelblad dat vooraf is afgesproken: gerezen, gaar, versierd. Als het tijd is om te jureren, kan niemand twisten over wat “klaar” betekent."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "fat",
          "title": "FAT en SAT",
          "teach": [
            "In automatiserings- en elektrotechnische projecten zijn twee formele mijlpalen gangbaar. De fabrieksacceptatietest (FAT, factory acceptance test) is de test van een machine bij de leverancier, voor verzending. De locatieacceptatietest (SAT, site acceptance test) is de test na installatie bij de klant.\n\nEen FAT die geslaagd is met een lijst open punten is gewoon; zorg dat die lijst eigenaren en data heeft voordat je verzendt."
          ],
          "why": [
            "Problemen bij de leverancier kosten weinig om op te lossen, terwijl dezelfde problemen op locatie verzending, herstelwerk en vertraging kosten. Een aparte test na installatie toont of de machine werkt in de echte omgeving."
          ],
          "simpler": [
            "Denk aan het uitproberen van een bank in de winkel, voordat de bank bezorgd wordt. Problemen die daar opduiken, zijn goedkoop op te lossen. Een controle in je eigen woonkamer toont of de bank door het trapgat en in de ruimte past."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "demo",
          "title": "Demo’s als voortgangsmeter",
          "teach": [
            "Demo’s zijn je beste voortgangsmeter: regelmatig, kort, met echte data. Een demo om de twee weken laat meer zien dan tien statusrapporten.\n\nEen klassieke fout: mijlpalen zo ver uit elkaar dat er maandenlang niks te controleren valt. Een grove vuistregel die veel projectleiders gebruiken: minstens elke twee tot vier weken een controleerbaar resultaat. Een scherpe vraag: “Wat kun je me over twee weken laten zien?”"
          ],
          "why": [
            "Een werkende demo met echte data toont dat de onderdelen passen, en de korte tussenpozen betekenen dat een probleem binnen weken opduikt, niet aan het eind. Rapporten kunnen voortgang beschrijven die er niet is."
          ],
          "simpler": [
            "Denk aan een schilder die de klant regelmatig een proefvlak op de muur laat zien in plaats van de kleuren te beschrijven. Zien laat meer zien dan welke beschrijving ook, en een verkeerde tint wordt vroeg gevonden."
          ],
          "example": {
            "kind": "worked",
            "text": "MES-project. De leverancier meldt “70% gereed”. Jij bouwt het voortgangsbeeld opnieuw op.\n\nStap 1: zet met de leverancier de mijlpalen op een rij: 1 ontwerp goedgekeurd, 2 testomgeving draait, 3 stamgegevens geladen, 4 koppeling getest met echte orders, 5 operatorschermen geaccepteerd, 6 generale repetitie van de livegang geslaagd.\nStap 2: bij elk het bewijs: getekend ontwerp, een demo, een datacontrole, een testrapport, akkoord van de gebruikers, een verslag van de repetitie.\nStap 3: tel wat bewijs heeft: alleen 1 en 2. Mijlpaal 3 is “bijna klaar” zonder controle.\nStap 4: meld 2 van de 6 met bewijs, de derde over twee weken.\n\nDie “70%” was bestede inspanning. Twee van de zes kun je bewijzen."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We zitten op 70%.” De betere vraag: “70% van wat, en wat kun je me laten zien?”",
      "recall": [
        {
          "lintOk": "Te grof is een geloofwaardig bezwaar tegen een percentage, maar een mijlpaal van ja of nee is nog grover; de les zegt dat het een mening is.",
          "q": "Een leverancier meldt dat een onderdeel voor 70% klaar is. Je kunt het werk niet zelf beoordelen. Waarom zegt zo’n percentage weinig?",
          "hint": "Stel dat je het zelf moest nakijken. Waar zou je dan naar kijken?",
          "options": [
            "Het is te grof om er een besluit op te baseren",
            "Een percentage zegt niets over de kosten",
            "Het valt meestal te laag uit, omdat experts zich indekken",
            "Het is een mening en blijft vaak rond de 90% hangen"
          ],
          "answer": "Het is een mening en blijft vaak rond de 90% hangen",
          "why": "Je kunt het niet controleren, en het laatste deel van het werk duurt meestal het langst. Daardoor lijkt het werk juist verder dan het is."
        },
        {
          "q": "Een expert bouwt iets wat jij niet kunt beoordelen. In je planning staat een mijlpaal voor vrijdag. Wanneer zet je die op af?",
          "options": [
            "Als de verantwoordelijke expert zegt dat hij af is",
            "Als de geplande datum voorbij is zonder gemelde problemen",
            "Als het bewijs er is, zoals een getekend testrapport",
            "Als het budget dat ervoor stond op is"
          ],
          "answer": "Als het bewijs er is, zoals een getekend testrapport",
          "why": "Een getekend rapport kun je lezen, ook als je van de techniek niets weet. Zegt de expert dat het af is, dan bedoelt hij misschien: op een paar puntjes na. Spreek dus vooraf af welk bewijs je wilt zien. Dan is er later geen discussie."
        },
        {
          "q": "Een leverancier bouwt een machine voor jouw fabriek. In het contract staan twee tests, de FAT en de SAT. Wat is het verschil?",
          "options": [
            "FAT is bij de leverancier voor verzending; SAT na installatie op locatie",
            "FAT test de software van de leverancier; SAT de hardware en bekabeling",
            "FAT is de formele contracttest; SAT een informele check door de operators",
            "FAT is een test van het ontwerp; SAT is een test van de bouw"
          ],
          "answer": "FAT is bij de leverancier voor verzending; SAT na installatie op locatie",
          "why": "De F staat voor factory (de fabriek van de leverancier), de S voor site (jouw locatie), en AT voor acceptance test. Een fout los je bij de leverancier makkelijker op, want daar staan zijn mensen en onderdelen. Bij vervoer en aansluiten kan er weer iets misgaan, dus test je opnieuw."
        },
        {
          "q": "Een leverancier bouwt een nieuw ordersysteem. Tot de generale repetitie in augustus krijg je alleen statusrapporten. “Eerder testen heeft geen zin, de onderdelen komen pas aan het eind samen,” zegt hij. Waar vraag je om?",
          "options": [
            "Maandelijks per module een ontwerpdocument, getekend door hun teamleider",
            "Snel één ordersoort werkend van begin tot eind, getoond met echte data",
            "Om de twee weken een demo van de nieuwe schermen, met hun voorbeelddata",
            "Een extra repetitie in juni met echte data, en nu al getekende criteria"
          ],
          "answer": "Snel één ordersoort werkend van begin tot eind, getoond met echte data",
          "why": "Gaat één ordersoort door het hele systeem, dan zie je binnen een paar weken of de onderdelen samenwerken, en daar gaat het meestal mis. Documenten en schermen met voorbeelddata kunnen kloppen terwijl de koppelingen falen. Een repetitie in juni laat weinig tijd over om te herstellen.",
          "hint": "Wat kan er nog misgaan nadat zo’n controle is geslaagd?"
        },
        {
          "q": "Een installateur legt een kabel voor jouw project. Je kunt zelf niet beoordelen hoe ver hij is. Welke mijlpaal zet je in de planning?",
          "options": [
            "“De installateur heeft 80% van zijn uren gemaakt”",
            "“De kabel is getest en het testrapport is getekend”",
            "“Het kabelwerk is voor driekwart klaar”",
            "“De installateur heeft gemeld dat hij op schema ligt”"
          ],
          "answer": "“De kabel is getest en het testrapport is getekend”",
          "why": "Een getekend rapport is er wel of niet, dus daar valt niet over te praten. Gemaakte uren zeggen niet hoeveel er af is. “Driekwart” en “op schema” zijn een oordeel, en juist dat kun jij niet nakijken."
        }
      ],
      "practice": [
        {
          "q": "Je wilt weten of het werk van experts echt af is. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Mijlpaal",
              "Een punt waarop een helder resultaat moet bestaan"
            ],
            [
              "Acceptatiecriteria",
              "Voorwaarden waaraan een resultaat moet voldoen, vooraf opgeschreven"
            ],
            [
              "Definition of done",
              "Een gedeelde kwaliteitsnorm waaraan werk moet voldoen om af te zijn"
            ],
            [
              "Fabrieksacceptatietest",
              "Een test van de machine bij de leverancier vóór verzending"
            ]
          ],
          "why": "Zonder afspraak vooraf betekent “af” voor iedereen iets anders. In de acceptatiecriteria staat wanneer dit ene resultaat goed is, in de definition of done wat voor al het werk geldt. Bij een mijlpaal en een test kijk je of het ook echt zo is."
        },
        {
          "q": "Een leverancier bouwt een robotcel voor jouw klant. Vier dingen moeten nog gebeuren. In welke volgorde plan je ze?",
          "kind": "order",
          "items": [
            "Met de gebruiker afspreken wanneer de cel goed is",
            "De cel bij de leverancier testen aan die afspraken",
            "De geteste cel naar de klant vervoeren",
            "De cel nog een keer testen op zijn plek bij de klant"
          ],
          "why": "Zonder afspraken weet je bij een test niet wanneer het goed is. Je test eerst bij de leverancier (de FAT), want daar los je een fout makkelijker op. Na vervoer en aansluiten test je opnieuw (de SAT), omdat er onderweg of bij het installeren iets mis kan gaan."
        }
      ],
      "situation": {
        "scene": "Project met de netbeheerder. De fabrieksdirecteur vraagt je: “Waar staan we? Geef me een percentage.” De installateur zegt 80%. Jij weet dat de kabel ligt, maar de schakelinstallatie is niet geleverd en er is niets getest.",
        "ask": "Wat vertel je de directeur?",
        "model": "“Ik geef liever geen percentage, want dat verbergt waar we staan. Van de vijf mijlpalen zijn er twee af met bewijs: de tracévergunning en de kabel, die ligt. De levering van de schakelinstallatie is de volgende, over drie weken, en die bepaalt de datum. Daarna komen installatie, testen en inschakelen.”",
        "rubric": [
          "Legt kort uit waarom een percentage misleidt",
          "Meldt mijlpalen met bewijs",
          "Wijst op de volgende mijlpaal die de datum bepaalt"
        ],
        "pushback": {
          "lines": [
            "“Ik heb geen tijd voor mijlpalen. Ik wil gewoon weten of we oktober halen.”",
            "“De installateur zegt 80%. Waarom zou ik jouw 40 geloven?”"
          ],
          "model": "“Kort antwoord: oktober kan, en het hangt van één ding af, dat de schakelinstallatie over drie weken binnen is. Ik bevestig de leverdatum deze week bij de fabrikant en vrijdag hoor je het. De 80% van de installateur is zijn inspanning; mijn twee van de vijf is wat ik kan laten zien. Allebei waar, maar alleen het tweede zegt iets over oktober.”",
          "rubric": [
            "Geeft een direct antwoord op de echte vraag",
            "Noemt het ene ding dat het bepaalt en een datum om het te bevestigen",
            "Legt de twee getallen uit zonder de installateur aan te vallen"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit waarom mijlpalen met bewijs beter zijn dan een percentage, met een voorbeeld.",
      "terms": [
        {
          "term": "Mijlpaal",
          "def": "Een punt in het project waarop een duidelijk resultaat er moet zijn; ja of nee, geen percentage."
        },
        {
          "term": "Percentage gereed",
          "def": "Het deel van het werk dat af zou zijn; een mening die vaak rond de 90% blijft hangen."
        },
        {
          "term": "Acceptatiecriteria",
          "def": "Voorwaarden waaraan een resultaat moet voldoen om geaccepteerd te worden, opgeschreven voordat het werk begint."
        },
        {
          "term": "Definition of done",
          "def": "Een gedeelde kwaliteitsnorm, meestal als korte checklist, waaraan werk moet voldoen om als af te tellen; uit de Scrum Guide."
        },
        {
          "term": "Fabrieksacceptatietest",
          "def": "FAT: een machine testen bij de leverancier, voor verzending; de locatieacceptatietest (SAT) volgt bij de klant."
        }
      ]
    },
    {
      "id": "pm.outside.decide",
      "gist": "Vraag of een besluit omkeerbaar is: beslis een tweerichtingsdeur snel, vertraag bij een eenrichtingsdeur, en escaleer vroeg met opties en een advies.",
      "title": "Besluiten onder onzekerheid, en escaleren",
      "pre": [
        {
          "q": "Het team is het oneens of de datamigratie deze week moet starten of over twee weken, na meer testresultaten. De migratie kan zo nodig opnieuw gedraaid worden. Wat voor besluit is dit?",
          "options": [
            "Een onomkeerbaar besluit; wacht op de testresultaten",
            "Een omkeerbaar besluit; beslis vrij snel met wat je hebt",
            "Een technisch besluit; laat het aan de migratiespecialist",
            "Een strategisch besluit; leg het voor aan de directie"
          ],
          "answer": "Een omkeerbaar besluit; beslis vrij snel met wat je hebt",
          "why": "Als een besluit goedkoop terug te draaien is, kost wachten op zekerheid meestal meer dan er een beetje naast zitten."
        }
      ],
      "parts": [
        {
          "id": "doors",
          "title": "Eenrichtings- en tweerichtingsdeuren",
          "model": { "id": "pm.outside.decide.doors", "after": 0 },
          "teach": [
            "Buiten je vak heb je zelden zekerheid. De kunst is goed beslissen met wat je hebt, en weten wanneer het niet jouw besluit is.\n\nVraag eerst: is het een omkeerbaar besluit, een besluit dat je goedkoop terug kunt draaien, of niet? Jeff Bezos (aandeelhoudersbrief over 2015, verschenen in 2016) noemde onomkeerbare besluiten eenrichtingsdeuren (one-way doors): eenmaal erdoor kun je niet terug. Omkeerbare zijn tweerichtingsdeuren."
          ],
          "why": [
            "De kosten van een verkeerd besluit hangen af van of het terug te draaien is. Een omkeerbare keuze is goedkoop te herstellen, dus wachten kost meer dan een fout; een onomkeerbare zet je vast en rechtvaardigt wachten op bewijs."
          ],
          "simpler": [
            "Denk aan het passen van een jas in de winkel tegenover het laten maken van een pak op maat. De jas kun je terugbrengen; gesneden stof kun je niet ongesneden maken. Hoe meer je kunt terugdraaien, hoe minder zeker je hoeft te zijn."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "speed",
          "title": "Beslis snel bij tweerichtingsdeuren",
          "teach": [
            "Bij tweerichtingsdeuren: beslis vrij snel en leer. In zijn brief over 2016 stelde hij dat de meeste besluiten genomen kunnen worden met ongeveer 70% van de informatie die je zou willen; wacht je op 90%, dan ben je meestal te laat. Een vuistregel, geen wet.\n\nBij eenrichtingsdeuren, zoals een schakelinstallatie met een lange levertijd (de tijd van bestelling tot levering) bestellen of het oude systeem uitzetten, vertraag je: meer bewijs, een second opinion, de sponsor die beslist."
          ],
          "why": [
            "Wachten op bijna-zekerheid laat de kans voorbijgaan en het team stilvallen. Bij een tweerichtingsdeur leert handelen meer dan wachten, terwijl een eenrichtingsdeur bewijs en de juiste beslisser nodig heeft."
          ],
          "simpler": [
            "Denk aan het kopen van kaas op de markt. Je proeft een plakje en beslist meteen, want een slechte keuze kost weinig. Een trap op maat laten maken is anders: dan meet je, vraag je meer en vraag je de juiste persoon."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "escalate",
          "title": "Escaleer vroeg met opties",
          "teach": [
            "Escalatie is een besluit of probleem voorleggen aan iemand met meer bevoegdheid omdat het buiten de jouwe valt. Het is geen falen; het is het systeem dat werkt. Escaleer als het buiten je mandaat valt, als experts vastzitten, of als het doel, het budget of de datum in gevaar is.\n\nEscaleer vroeg, met opties, niet alleen met een probleem: “Hier zijn twee opties, wat elk kost, en mijn advies.”"
          ],
          "why": [
            "Mensen met meer gezag kunnen geld, tijd of prioriteiten vrijmaken die jij niet kunt. Vroeg komen met opties laat ruimte om te kiezen; laat komen laat alleen het probleem over, omdat de opties weg zijn."
          ],
          "simpler": [
            "Denk aan een piloot die de verkeerstoren een storm vooruit meldt terwijl andere routes nog vrij zijn. De toren kan de vliegtuigen op tijd omleiden. Een bericht nadat de storm er is, vindt geen routes meer."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "memo",
          "title": "De beslisnotitie",
          "teach": [
            "Een beslisnotitie maakt dit concreet: één A4 met de vraag, de opties, de criteria, het advies van de experts, jouw aanbeveling en de deadline. Hij dwingt je het technische deel te vertalen naar gevolgen.\n\nBreng het besluit daarna helder en zonder excuus. Jeffrey Pfeffer, hoogleraar in Stanford die over macht schrijft, noemt in zijn 7 Rules of Power: kom krachtig over (show up in powerful fashion). Zeg het rustig en stevig, en ondergraaf het niet met “sorry, misschien”."
          ],
          "why": [
            "Het technische verhaal dwingen in een vraag, opties, criteria en een aanbeveling dwingt je het te vertalen naar gevolgen. De sponsor kan in minuten beslissen, en er is een vastlegging van wat gekozen is."
          ],
          "simpler": [
            "Denk aan een wegwijzer op een kruispunt: een pijl voor elke richting, met de plaats en de afstand. Een automobilist beslist in een oogwenk. Een bord met de geschiedenis van elke plaats zou voor ongelukken zorgen."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "failures",
          "title": "Fouten en een scherpe vraag",
          "teach": [
            "Klassieke fouten: te laat escaleren, als er geen opties meer zijn; escaleren zonder advies, zodat de sponsor jouw denkwerk moet doen; en besluiten elke week weer openbreken.\n\nEen scherpe vraag bij elk vastgelopen besluit: “Als we dit niet terug kunnen draaien, wie moet het dan beslissen, en wanneer? Als het wel kan, wat kost het om nog een week te wachten?”"
          ],
          "why": [
            "Laat escaleren, geen aanbeveling en eindeloos heropenen schuiven de kosten van het besluit naar een ander of naar de planning. Vragen wie beslist, en wat nog een week kost, brengt die kosten in beeld."
          ],
          "simpler": [
            "Denk aan een boer die de keuze voor een zaadleverancier steeds uitstelt. Tegen de lente is het beste zaad uitverkocht. Vragen wie beslist, wanneer, en wat wachten kost, maakt een einde aan het uitstellen."
          ],
          "example": {
            "kind": "worked",
            "text": "Netproject. De schakelinstallatie heeft een levertijd van 26 weken. De definitieve belastingcijfers van de fabriek zijn pas over 4 weken bekend. Wacht je, dan schuift het inschakelen ongeveer een maand op.\n\nStap 1, soort deur: bestellen is een eenrichtingsdeur; annuleren kost veel.\nStap 2, vraag de expert: “Zouden de definitieve belastingcijfers de schakelinstallatie veranderen?” Netengineer: “Alleen als de belasting meer dan 30% stijgt.”\nStap 3, vraag de fabriek: “Hoe waarschijnlijk is dat?” “Heel onwaarschijnlijk.”\nStap 4, beslisnotitie aan de sponsor: nu bestellen op de huidige dimensionering, risico benoemd; of 4 weken wachten en een maand schuiven. Advies: nu bestellen.\nStap 5, de sponsor beslist; jij legt het vast en kondigt het helder aan."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laten we wachten tot we meer weten.” Soms verstandig. Vaak duur.",
      "recall": [
        {
          "q": "Voor je project moet er een nieuwe machine besteld worden. Een collega zegt: “Let op, dit besluit is een eenrichtingsdeur.” Wat bedoelt hij?",
          "options": [
            "Dat één persoon dit besluit moet nemen",
            "Dat jullie het in één overleg moeten besluiten",
            "Dat je het straks moeilijk of duur terugdraait",
            "Dat het ja of nee is, zonder iets ertussenin"
          ],
          "answer": "Dat je het straks moeilijk of duur terugdraait",
          "why": "Je gaat door een deur die achter je in het slot valt. Bij zo’n besluit neem je meer tijd en zoek je eerst meer bewijs. Kun je makkelijk terug, dan beslis je juist snel. Het beeld komt van Jeff Bezos, de oprichter van Amazon."
        },
        {
          "q": "Je team kiest een nieuwe vergadertool en kan later makkelijk wisselen. Jullie weten zo’n 70% van wat je zou willen weten. Wat zou Jeff Bezos, de oprichter van Amazon, aanraden?",
          "options": [
            "Beide tools kopen, dan hoef je nu niet te besluiten",
            "Wachten met besluiten tot je zo’n 90% weet",
            "Nu kiezen, en wisselen als het toch tegenvalt",
            "De keuze aan de sponsor geven, want je weet niet genoeg"
          ],
          "answer": "Nu kiezen, en wisselen als het toch tegenvalt",
          "why": "Volgens zijn vuistregel is zo’n 70% bij de meeste besluiten genoeg. Wacht je tot 90%, dan ben je meestal te laat, en hier kun je een foute keuze makkelijk herstellen. Kun je iets niet terugdraaien, neem dan wel meer tijd."
        },
        {
          "q": "Een besluit gaat verder dan wat jij mag beslissen en moet naar de sponsor. Hoe leg je het voor?",
          "options": [
            "Laat, als je zeker weet dat er een echt probleem is",
            "Met de expert erbij om het uit te leggen",
            "Per mail aan sponsor en betrokkenen, zodat niemand verrast is",
            "Vroeg, met een paar opties en jouw advies erbij"
          ],
          "answer": "Vroeg, met een paar opties en jouw advies erbij",
          "why": "Kom je vroeg, dan is er nog iets te kiezen. Geef je opties en je advies, dan hoeft de sponsor niet zelf uit te zoeken wat er kan. Wacht je tot je zeker weet dat het misgaat, dan zijn de beste oplossingen vaak al niet meer mogelijk."
        },
        {
          "q": "Er is een besluit genomen en jij kondigt het aan. Jeffrey Pfeffer, schrijver over macht, raadt aan om krachtig over te komen. Hoe doe je dat?",
          "options": [
            "Beginnen met een excuus, zodat mensen zich niet gepasseerd voelen",
            "Het rustig en duidelijk zeggen, zonder “sorry” of “misschien”",
            "Eerst de nadelen noemen, zodat ze zien dat je eerlijk bent",
            "De expert het laten aankondigen, want hem geloven ze eerder"
          ],
          "answer": "Het rustig en duidelijk zeggen, zonder “sorry” of “misschien”",
          "why": "Mensen horen aan je toon of het besluit vaststaat. Begin je met sorry of met de nadelen, dan denken ze dat er nog over te praten valt en begint de discussie opnieuw. Vragen beantwoorden kan daarna wel. Twijfel je zelf nog, los dat dan op voordat je het aankondigt."
        },
        {
          "q": "Een team stelt een keuze tussen twee tools al drie weekoverleggen uit. De keuze is later tegen lage kosten terug te draaien. Welke vraag helpt het meest?",
          "options": [
            "Wat kost het ons om nog een week te wachten?",
            "Welke tool geeft de meest senior persoon de voorkeur?",
            "Hoe kunnen we meer testdata verzamelen voordat we beslissen?",
            "Wie moet dit naar de sponsor escaleren?"
          ],
          "answer": "Wat kost het ons om nog een week te wachten?",
          "why": "Omdat de keuze terug te draaien is, kost wachten meer dan een verkeerde keuze; een prijs zetten op nog een week laat dat zien en brengt een besluit dichterbij."
        }
      ],
      "practice": [
        {
          "q": "In een project moeten er besluiten vallen, soms door jou en soms hogerop. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Omkeerbaar besluit",
              "Eén dat je tegen lage kosten kunt terugdraaien"
            ],
            [
              "Eenrichtingsdeur",
              "Een onomkeerbaar besluit, moeilijk terug te draaien"
            ],
            [
              "Escalatie",
              "Een besluit voorleggen aan iemand met meer bevoegdheid"
            ],
            [
              "Beslisnotitie",
              "Een A4 met de vraag, opties, advies en deadline"
            ]
          ],
          "why": "Kun je een besluit makkelijk terugdraaien, neem het dan snel. Bij een eenrichtingsdeur kan dat niet, dus daar neem je meer tijd voor. Mag je het niet zelf beslissen, dan escaleer je, en met een beslisnotitie hoeft de sponsor het niet zelf uit te zoeken."
        },
        {
          "q": "De sponsor moet een lastig besluit nemen. Jij zet daarvoor alles op één A4, een beslisnotitie. Wat hoort erop? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De vraag die beslist moet worden",
            "De opties met hun kosten",
            "Een volledige geschiedenis van de technische discussie",
            "Jouw aanbeveling",
            "De deadline voor het besluit"
          ],
          "answers": [
            "De vraag die beslist moet worden",
            "De opties met hun kosten",
            "Jouw aanbeveling",
            "De deadline voor het besluit"
          ],
          "why": "Hiermee kan de sponsor kiezen: hij ziet waar het over gaat, wat ieder alternatief kost, wat jij zou doen en hoeveel tijd hij heeft. De hele discussie erbij maakt het zo lang dat hij het besluit niet meer vindt. Vraagt hij ernaar, dan kun je het vertellen."
        }
      ],
      "situation": {
        "scene": "MES-project. Twee weken voor livegang vindt het testteam dat één rapport voor de kwaliteitsafdeling niet werkt. De leverancier zegt dat het in drie weken te repareren is. Live op de geplande datum zonder het rapport, of drie weken uitstellen? Het besluit valt buiten jouw mandaat.",
        "ask": "Hoe breng je dit bij de sponsor, en wat zeg je als ze besloten heeft?",
        "model": "Vandaag een notitie van één A4: het probleem in gewone woorden, de twee opties met kosten, risico en wat de kwaliteitsafdeling mist, de mening van de kwaliteitsmanager, en mijn advies: live gaan, met drie weken een handmatige noodoplossing (workaround). Na haar besluit kondig ik het helder aan bij het team: “We gaan live op de 14e. Het kwaliteitsrapport volgt op de 4e; tot dan gebruikt kwaliteit de handmatige controle. Vragen naar mij.”",
        "rubric": [
          "Escaleert snel met opties, gevolgen en een advies",
          "Neemt de mening van de betrokken afdeling mee",
          "Kondigt het besluit helder aan, zonder excuus of voorbehoud"
        ],
        "pushback": {
          "lines": [
            "“Waarom kom je hiermee bij mij? Kun je het niet gewoon met de leverancier beslissen?”",
            "“De kwaliteitsmanager wordt woedend. Moet je de boodschap niet verzachten?”"
          ],
          "model": "“Het raakt de livegangdatum en de kwaliteitsafdeling, dus het valt buiten wat ik mag beslissen; mijn advies ligt er, en het kost je twee minuten. Over de boodschap: ik praat eerst persoonlijk met de kwaliteitsmanager en leg de noodoplossing uit. Dan blijft de aankondiging helder. Verzachten zou mensen alleen laten denken dat het nog kan veranderen.”",
          "rubric": [
            "Legt uit waarom het het besluit van de sponsor is en maakt het makkelijk",
            "Gaat eerst persoonlijk naar de betrokkene",
            "Houdt de aankondiging helder en stevig"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden het verschil uit tussen eenrichtings- en tweerichtingsdeuren, en wanneer je escaleert.",
      "terms": [
        {
          "term": "Omkeerbaar besluit",
          "def": "Een besluit dat je goedkoop terug kunt draaien; beslis vrij snel en leer."
        },
        {
          "term": "Eenrichtingsdeur",
          "def": "Een onomkeerbaar besluit, moeilijk of duur om terug te draaien (Bezos, aandeelhoudersbrief over 2015); vertraag en verzamel meer bewijs."
        },
        {
          "term": "Escalatie",
          "def": "Een besluit of probleem voorleggen aan iemand met meer bevoegdheid omdat het buiten de jouwe valt; het best vroeg en met opties."
        },
        {
          "term": "Beslisnotitie",
          "def": "Eén A4 met de vraag, opties, criteria, het advies van de experts, een aanbeveling en de deadline."
        },
        {
          "term": "Levertijd",
          "def": "De tijd van bestelling tot levering."
        }
      ]
    },
    {
      "id": "pm.outside.stakeholders",
      "gist": "Begin met de conclusie en geef elke stakeholder dezelfde feiten in zijn eigen taal; maak een voorbehoud bij de voorspelling, niet bij de feiten.",
      "title": "Communiceren met stakeholders",
      "pre": [
        {
          "lintOk": "Beginnen met excuses of met hoe het ontstond doen veel mensen; de les zegt begin met de conclusie.",
          "q": "Je moet de fabrieksdirecteur vertellen dat het inschakelen vier weken opschuift. Hoe begin je?",
          "options": [
            "Met de technische achtergrond, zodat hij goed snapt waarom het uitloopt",
            "Met hoe de vertraging ontstond en wiens deel het veroorzaakte",
            "Met een excuus, zodat hij ziet dat je het serieus neemt",
            "Met de conclusie: de nieuwe datum, wat het voor hem betekent, je plan"
          ],
          "answer": "Met de conclusie: de nieuwe datum, wat het voor hem betekent, je plan",
          "why": "Hij wil weten of zijn plannen nog kloppen, en dat hangt af van de nieuwe datum. Heeft hij die, dan luistert hij rustig naar de rest. Begin je met de techniek of met wie het deed, dan zit hij te wachten op het slechte nieuws en lijkt het alsof je het verstopt."
        }
      ],
      "parts": [
        {
          "id": "translator",
          "title": "Jij bent de vertaler",
          "teach": [
            "Een stakeholder is iedereen die het project beïnvloedt of erdoor geraakt wordt: de sponsor, de fabrieksdirecteur, de operators, de netbeheerder, de leverancier. Buiten je vak ben jij vaak de enige die met allemaal praat, dus jij bent de vertaler.\n\nElke groep heeft dezelfde feiten nodig in zijn eigen taal: de directeur in geld en data, operators in wat er op hun dienst verandert, experts in technische termen."
          ],
          "why": [
            "Elke groep beslist anders met andere informatie: geld en data voor de directeur, diensten voor operators, detail voor experts. Als enige die met allen praat, bepaal jij of dezelfde feiten bij ieder bruikbaar aankomen."
          ],
          "simpler": [
            "Denk aan een gids die spreekt voor bezoekers uit veel landen. De feiten over het kasteel blijven gelijk, maar de gids vertelt de kinderen een verhaal, de historici de data en de vermoeide bezoekers waar het café is."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "pyramid",
          "title": "Conclusie eerst",
          "teach": [
            "Het piramideprincipe, van Barbara Minto (The Pyramid Principle, 1987, geschreven vanuit haar werk bij McKinsey), zegt: begin met de conclusie, dan de belangrijkste redenen, dan het detail. Senior mensen lezen de eerste twee regels en beslissen of ze verder lezen.\n\nBij een besluit of slecht nieuws: wat er gebeurd is, wat het voor hen betekent, wat we doen, wat we van hen nodig hebben. Vier zinnen, dan stoppen."
          ],
          "why": [
            "Drukke lezers beslissen aan de eerste regels of ze doorlezen, dus de conclusie moet vooraan. Redenen en detail ondersteunen dan wat ze al weten in plaats van het te verstoppen."
          ],
          "simpler": [
            "Denk aan de voorpagina van een krant. De kop geeft het nieuws, de eerste alinea de belangrijkste redenen en de rest het detail. Een drukke lezer die na de kop stopt, weet toch wat er gebeurd is."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "confidence",
          "title": "Zeker klinken, eerlijk blijven",
          "teach": [
            "Hoe je het zegt doet net zoveel als wat. De 7 Rules of Power van Jeffrey Pfeffer (2022) stellen dat mensen competentie deels afleiden uit hoe zeker je overkomt. Voor jou betekent dat: kondig een besluit helder aan, sta rechtop, leg niet te veel uit, en bied geen excuses aan voor een besluit dat goed genomen is.\n\nHet betekent niet doen alsof: zekerheid gaat over hoe je spreekt, eerlijkheid over wat je zegt."
          ],
          "why": [
            "Mensen beoordelen competentie deels aan hoe zeker je klinkt, en excuses voor een goed besluit nodigen uit tot twijfel. Zeker klinken over een goed genomen besluit is geen bluf, zolang de inhoud klopt."
          ],
          "simpler": [
            "Denk aan een stationsomroeper die een vertraging rustig en duidelijk meldt. Reizigers voelen zich geholpen. Een omroeper die stamelt en blijft excuseren, maakt iedereen nerveus, terwijl de vertraging hetzelfde is."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "hedge",
          "title": "Voorbehoud op voorspelling, niet feiten",
          "teach": [
            "Gebruik een voorbehoud (hedge), een formulering die laat zien hoe zeker je bent, bewust. “We verwachten” tegenover “we gaan” is nuttige precisie. Elke zin indekken (“misschien”, “ik denk”, “een beetje”) laat je onzeker klinken, zelfs over wat je wel weet.\n\nRegel: maak een voorbehoud bij de voorspelling, niet bij de feiten. “De kabel ligt en is getest. We verwachten in week 42 in te schakelen.”"
          ],
          "why": [
            "Een voorbehoud op feiten laat je onzeker klinken over wat je weet, terwijl een voorbehoud op een voorspelling de waarheid vertelt over wat niemand nog kan weten. Beide uit elkaar houden beschermt geloofwaardigheid en eerlijkheid."
          ],
          "simpler": [
            "Denk aan een voetbalverslaggever die zegt “dat is een doelpunt” en “ze winnen waarschijnlijk”. Het doelpunt is een feit, de winst een voorspelling. Een verslaggever die beide met voorbehoud zou zeggen, klinkt verloren."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "failures",
          "title": "Fouten en een snelle check",
          "teach": [
            "Klassieke fouten: de mail van de expert doorsturen met “zie hieronder”; de directeur het hele technische verhaal geven; operators als laatste inlichten. Een andere: goed nieuws aan iedereen, slecht nieuws alleen als erom gevraagd wordt.\n\nEen scherpe check voordat je iets verstuurt: “Als hij alleen de eerste twee regels leest, weet hij dan wat hij moet weten en wat ik van hem nodig heb?”"
          ],
          "why": [
            "Ruwe expertmails doorsturen schuift het vertaalwerk naar de lezer, en mensen laat of alleen op verzoek informeren kost vertrouwen. De eerste regels controleren dwingt je de behoefte van de lezer voorop te zetten."
          ],
          "simpler": [
            "Denk aan een tussenpersoon die je een lange verzekeringsbrief doorstuurt met de woorden “zie hieronder”. Jij moet al het lezen en denken doen. Een tussenpersoon die schrijft “de claim is geaccepteerd, stuur vrijdag je rekeningnummer” bespaart je moeite."
          ],
          "example": {
            "kind": "faded",
            "text": "Robotcelproject. De FAT bij de leverancier liet zien dat de cel 10 dozen per minuut haalt, niet de 12 uit het contract. De leverancier zegt dat een andere grijper (gripper) het in drie weken oplost, waardoor de verzending uitloopt. Je moet de fabrieksdirecteur, de lijnoperators en de sponsor van de klant inlichten.\n\nEen concept aan de directeur begint: “Vorige week waren we bij de fabrieksacceptatietest, waar onder verschillende omstandigheden diverse metingen zijn gedaan…”",
            "ask": "Hoe zou je de opening voor de directeur herschrijven, en wat vertel je de operators?",
            "reveal": "Directeur, conclusie eerst: “De robotcel wordt drie weken later verzonden, op 12 mei, omdat hij bij de test 10 van de 12 dozen per minuut haalde. De leverancier past de grijper op eigen kosten aan. Lijn 3 stapelt tot dan handmatig door. Ik heb niets van je nodig; op 20 april bevestig ik de nieuwe datum.”\n\nOperators, bij de dienststart, in hun termen: “De robot komt drie weken later. Tot dan verandert er voor jullie niks; de training schuift naar de week van 12 mei.”"
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Kun je me gewoon vertellen wat het voor mij betekent?”",
      "recall": [
        {
          "q": "Je schrijft een update voor een senior manager. Wat zegt het piramideprincipe daarover?",
          "hint": "Bedenk hoe een drukke manager leest, en wat die met je update moet doen.",
          "options": [
            "Begin met de achtergrond en bouw op naar de conclusie",
            "Vertel senior mensen het pas als laatste, als al het detail rond is",
            "Eerst de conclusie, dan de belangrijkste redenen, dan het detail",
            "Gebruik hooguit drie slides, één idee per slide"
          ],
          "answer": "Eerst de conclusie, dan de belangrijkste redenen, dan het detail",
          "why": "Een drukke manager leest misschien maar twee regels. Staat je conclusie daar, dan weet hij genoeg en leest hij verder als hij wil weten waarom. Begin je met de achtergrond, dan is hij gestopt voordat hij weet wat je van hem nodig hebt."
        },
        {
          "q": "Je moet een besluit aankondigen dat niet iedereen leuk vindt. Wat raadt Jeffrey Pfeffer, schrijver over macht en invloed, daarbij aan?",
          "options": [
            "Kondig het helder en zeker aan, zonder te veel uitleg",
            "Bied eerst excuses aan, om mensen mee te houden",
            "Laat de expert het aankondigen, dan heeft het meer gezag",
            "Wacht met aankondigen tot iedereen het eens is"
          ],
          "answer": "Kondig het helder en zeker aan, zonder te veel uitleg",
          "why": "Klink je onzeker of zeg je sorry, dan denken mensen dat het besluit nog kan veranderen, en begint de discussie opnieuw. Wacht je tot iedereen het eens is, dan gebeurt er niets. Rustig en duidelijk zijn mag ook met één zin over waarom."
        },
        {
          "q": "Je meldt een stand van zaken aan de sponsor. Waarbij maak je een voorbehoud?",
          "options": [
            "Bij de feiten, niet bij de voorspelling",
            "Bij de voorspelling, niet bij de feiten",
            "Bij de conclusie, niet bij de details",
            "Bij beide, voor de zekerheid"
          ],
          "answer": "Bij de voorspelling, niet bij de feiten",
          "why": "“De kabel is getest” staat vast, dus dat zeg je zonder twijfel. “We verwachten week 42” kan nog veranderen, en dat mag de sponsor weten. Twijfel je hardop aan alles, dan weet hij niet meer waar hij op kan rekenen."
        },
        {
          "q": "Je geeft een uitleg van een expert door aan mensen buiten het vak. Wat is een klassieke communicatiefout?",
          "options": [
            "Het bericht openen met de conclusie",
            "De operators vertellen wat er op hun dienst verandert",
            "De mail van de expert doorsturen met “zie hieronder”",
            "Afsluiten met wat je van de lezer nodig hebt"
          ],
          "answer": "De mail van de expert doorsturen met “zie hieronder”",
          "why": "De mail staat vol vaktaal, dus de lezer begrijpt niet wat het voor hem betekent. Hij doet er dan niets mee, of hij begrijpt het verkeerd. Schrijf zelf twee zinnen: wat er verandert en wat hij moet doen. De mail kan er als bijlage bij."
        },
        {
          "q": "Een vertraging raakt de fabrieksdirecteur, de operators aan de lijn en de engineers van de leverancier. Voor de operators verandert maandag het rooster al. Hoe vertel je het hun?",
          "options": [
            "Eén bericht voor de hele groep, zodat iedereen hetzelfde leest",
            "Dezelfde feiten voor elke groep, in de eigen termen",
            "Eerst de directeur, die daarna bepaalt wat de rest hoort",
            "Nu de directeur en de engineers, en de operators als de nieuwe datum vaststaat"
          ],
          "answer": "Dezelfde feiten voor elke groep, in de eigen termen",
          "why": "De directeur wil de nieuwe datum en de kosten horen, een operator wat er op zijn dienst verandert. Eén bericht is eerlijk, maar de helft snapt het niet of leest het niet uit. Wachten tot de datum vaststaat klinkt zorgvuldig, maar dan merken de operators maandag aan hun rooster dat er iets is."
        }
      ],
      "practice": [
        {
          "q": "Je schrijft een bericht aan de mensen rond je project. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Stakeholder",
              "Iedereen die het project beïnvloedt of erdoor geraakt wordt"
            ],
            [
              "Piramideprincipe",
              "Conclusie eerst, dan redenen, dan detail"
            ],
            [
              "7 Rules of Power",
              "Pfeffers boek dat stelt dat mensen zekerheid als competentie lezen"
            ],
            [
              "Voorbehoud",
              "Een formulering die laat zien hoe zeker je bent"
            ]
          ],
          "why": "Bedenk eerst wie het bericht krijgt en wat die moet weten. Zet de conclusie bovenaan, zodat ook een snelle lezer hem ziet. Zeg de feiten zonder twijfel, en maak alleen een voorbehoud bij wat nog kan veranderen, zoals een datum."
        },
        {
          "q": "Een test is mislukt, dus een nieuwe machine gaat later draaien. Je vertelt het aan de directeur, de operators en de andere betrokkenen. Wat kun je beter niet doen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De mail van een expert doorsturen met “zie hieronder”",
            "Beginnen met de conclusie",
            "De directeur het hele technische verhaal geven",
            "De operators als laatste informeren",
            "Zeggen wat zeker is, en dat de nieuwe datum nog kan schuiven"
          ],
          "answers": [
            "De mail van een expert doorsturen met “zie hieronder”",
            "De directeur het hele technische verhaal geven",
            "De operators als laatste informeren"
          ],
          "why": "De directeur wil weten wat het hem kost, niet hoe de techniek werkt. Een doorgestuurde vakmail snapt bijna niemand. En operators die het via via horen, vertrouwen je volgende bericht minder. De conclusie eerst en eerlijk zijn over een onzekere datum helpt juist."
        }
      ],
      "situation": {
        "scene": "MES-project. De sponsor heeft besloten live te gaan zonder één kwaliteitsrapport, met drie weken een handmatige noodoplossing. Je moet het de kwaliteitsmanager vertellen, die ertegen was, en de planners, die vanaf maandag met het systeem werken.",
        "ask": "Wat zeg je tegen elk?",
        "model": "Kwaliteitsmanager, persoonlijk en als eerste: “De sponsor heeft besloten op de 14e live te gaan zonder jouw rapport; dat volgt op de 4e. Ik weet dat je ertegen was, en jouw punt staat in de beslisnotitie. Tot dan dekt de handmatige controle het af. Wat heb je van mij nodig om dat te laten werken?” Planners, kort: “Livegang is maandag zoals gepland. Eén rapport komt later; het raakt jullie schermen niet.”",
        "rubric": [
          "Vertelt de meest betrokkene het eerst en persoonlijk",
          "Brengt het besluit helder, erkent haar standpunt, biedt hulp",
          "Geeft elke groep alleen wat voor hen telt"
        ],
        "pushback": {
          "lines": [
            "“Dus mijn zorgen zijn gewoon genegeerd. Waarom heb ik ze dan nog ingebracht?”",
            "“Als er in die drie weken iets misgaat, ligt het bij jou, niet bij mij.”"
          ],
          "model": "“Ze zijn niet genegeerd: ze staan in de notitie, en de sponsor heeft ze gelezen. Ze heeft ze afgewogen tegen de kosten van drie weken uitstel en besloten. Ik snap dat je er niet blij mee bent. Als er iets misgaat, staat het besluit bij de sponsor op papier, niet bij jou. Laten we de handmatige controle zo stevig mogelijk maken.”",
          "rubric": [
            "Laat concreet zien dat haar standpunt gehoord is",
            "Blijft stevig bij het besluit zonder het opnieuw te bediscussiëren",
            "Neemt haar angst voor schuld weg en gaat naar actie"
          ]
        }
      },
      "sayIt": "Vertel een directeur in 60 seconden slecht nieuws uit je project, conclusie eerst.",
      "terms": [
        {
          "term": "Stakeholder",
          "def": "Iedereen die het project beïnvloedt of erdoor geraakt wordt."
        },
        {
          "term": "Piramideprincipe",
          "def": "Begin met de conclusie, dan de belangrijkste redenen, dan het detail (Barbara Minto)."
        },
        {
          "term": "7 Rules of Power",
          "def": "Het boek van Jeffrey Pfeffer (2022) over macht krijgen en gebruiken op het werk, onder meer door krachtig over te komen."
        },
        {
          "term": "Voorbehoud",
          "def": "Een formulering die laat zien hoe zeker je bent, zoals “we verwachten”; gebruik het bij voorspellingen, niet bij feiten."
        }
      ]
    },
    {
      "id": "pm.outside.learnfast",
      "gist": "Leer in een 30-60-90-plan: eerst de woorden, dan het systeem tekenen en door een expert laten verbeteren, dan bijdragen.",
      "title": "Snel een nieuw vak leren",
      "pre": [
        {
          kind: 'best',
          "q": "Over drie dagen heb je je eerste overleg over stroomaansluitingen, een vak dat je niet kent. De projectstukken heb je al, maar je struikelt over de vaktaal. Wat is de beste eerste stap?",
          "options": [
            "Tien woorden opzoeken die in de stukken steeds terugkomen",
            "Een inleiding over stroomnetten lezen, een hoofdstuk per avond",
            "Een dag meelopen met een monteur die aansluitingen maakt",
            "Een tekening van het net maken en een expert erom vragen"
          ],
          "answer": "Tien woorden opzoeken die in de stukken steeds terugkomen",
          close: 'Een dag meelopen met een monteur die aansluitingen maakt',
          "why": "Met die tien woorden volg je het eerste overleg en kun je vragen stellen. Een dag meelopen is het beste als je de woorden al kent; nu gaat het meeste langs je heen. Tekenen komt daarna. Een boek geeft veel wat dit project niet nodig heeft."
        }
      ],
      "parts": [
        {
          "id": "plan",
          "title": "Een 30-60-90-plan",
          "teach": [
            "Je hoeft geen expert te worden, maar je moet snel genoeg leren om te volgen, goede vragen te stellen en onzin te herkennen. Michael Watkins (The First 90 Days, 2003) stelt dat nieuwe leiders hun leren bewust moeten plannen in plaats van het toevallig op te pikken.\n\nEen gangbare manier is een 30-60-90-plan: wat je in je eerste 30, 60 en 90 dagen gaat leren en doen."
          ],
          "why": [
            "Gepland leren gaat naar wat de klus nodig heeft, terwijl leren bij toeval volgt wat het makkelijkst te vinden is. Drie fasen voorkomen dat je eindeloos studeert of stopt zodra de woorden bekend klinken."
          ],
          "simpler": [
            "Denk aan schaken leren in fasen. Je begint met hoe de stukken lopen, bestudeert dan hoe ze samenwerken en speelt aan het eind echte partijen. Leren zonder plan laat gaten."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "words",
          "title": "Dag 1–30: woorden",
          "teach": [
            "Eerste 30 dagen: leren. Bouw je vakwoordenschat op, de tien woorden die steeds terugkomen in de overleggen: voor een netproject bijvoorbeeld transportcapaciteit, netcongestie, middenspanning, schakelinstallatie, beveiliging, transformator, kabeltracé, inschakelen, onderbreking, belasting. Bij elk: wat het is, en waarom het belangrijk is voor het project.\n\nHoud een begrippenlijst (glossary) bij: je eigen lijst termen met een betekenis in één regel en een voorbeeld."
          ],
          "why": [
            "Overleggen zijn een stroom begrippen; als je ze niet kunt volgen, kun je geen goede vragen stellen. Een kleine kernwoordenschat, met de reden waarom elk woord ertoe doet, geeft je snel de draad, en diepte kan volgen."
          ],
          "simpler": [
            "Denk aan aankomen in een buitenlands stadje en de woorden leren die je overal hoort: brood, station, kaartje, hoeveel. Een kleine set veelgebruikte woorden laat je het meeste volgen van wat er om je heen gebeurt."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "model",
          "title": "Dag 31–60: teken het systeem",
          "teach": [
            "Dag 31–60: het systeem snappen. Teken een mentaal model, een simpel beeld in je hoofd en op papier van hoe de delen samenhangen: waar de stroom vandaan komt, waardoor, naar welke machines. Vraag een expert je tekening te verbeteren; foute tekeningen leren snel.\n\nMeelopen (shadowing) is tijd doorbrengen naast een expert terwijl hij werkt: een dag met de installateur, een uur met de planner. Je leert wat voor hen telt, en zij leren jou kennen."
          ],
          "why": [
            "Een tekening toont wat jij denkt dat het systeem is, en de correcties van een expert tonen precies waar je ernaast zit. Op papier gecorrigeerd worden is goedkoop en snel, terwijl fout zitten in een overleg duur is."
          ],
          "simpler": [
            "Denk aan het tekenen van de stamboom van de familie van je nieuwe partner en het laten zien aan je partner. Die wijst aan waar je neven en ooms door elkaar haalde. Een foute stamboom die wordt verbeterd, leert snel."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "contribute",
          "title": "Dag 61–90: bijdragen",
          "model": { "id": "pm.outside.learnfast.contribute", "after": 0 },
          "teach": [
            "Dag 61–90: bijdragen. Nu moet je het project in gewone woorden aan een buitenstaander kunnen uitleggen, de drie grootste technische risico’s kunnen noemen en waarom, en vragen stellen waar experts iets aan hebben.\n\nTest jezelf: leg het systeem in vijf minuten uit aan iemand buiten het project. Waar je hapert, is wat je hierna leert."
          ],
          "why": [
            "Uitleggen aan een buitenstaander dwingt je de eenvoudige versie te vinden, en waar je struikelt, begrijp je het nog niet. De grootste risico’s noemen bewijst dat je ziet wat telt."
          ],
          "simpler": [
            "Denk aan het uitleggen van de regels van een bordspel dat je net leerde aan iemand die het nooit speelde. Waar je struikelt, heb je het nog niet begrepen. Kun je de lastige delen noemen, dan ken je het echt."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "failures",
          "title": "Fouten en de kernvraag",
          "teach": [
            "Klassieke fouten: wekenlang theorie lezen zonder met iemand te praten; alles willen leren in plaats van wat het project nodig heeft; of stoppen op dag 30 omdat de woorden nu bekend klinken.\n\nExperts twisten over diepgang: sommigen zeggen dat je de hele tijd 10% van je tijd aan de inhoud besteedt; anderen zeggen dat je het vooraan moet doen. Hoe dan ook, een scherpe vraag aan elke expert in je eerste maand: “Wat doen nieuwe mensen hier altijd fout?”"
          ],
          "why": [
            "Alleen lezen voelt als vooruitgang maar geeft geen correctie, en alles willen leren heeft geen eindpunt. Aan experts vragen wat nieuwkomers verkeerd doen, toont waar de echte valkuilen zitten."
          ],
          "simpler": [
            "Denk aan iemand die weken gitaarakkoorden leert van video’s zonder met anderen te spelen. Aan spelers vragen welke fouten beginners maken, toont de valkuilen die video’s weglaten."
          ],
          "example": {
            "kind": "faded",
            "text": "Over zes weken leid je de klantkant van een MES-project bij een maker van metalen onderdelen. Je kent Lean en de werkvloer, geen IT.\n\nIn week 1 verzamel je de woorden uit de aanbesteding en het voorstel van de leverancier: MES, ERP, koppeling, stamgegevens, routing, werkorder, integratie, testomgeving, cutover (de overstap van het oude naar het nieuwe systeem), hypercare (extra ondersteuning in de eerste weken na livegang).",
            "ask": "Hoe zou je je eerste 90 dagen plannen?",
            "reveal": "Dag 1–30: een begrippenlijst van die tien woorden met hulp van de IT-lead; vraag bij elk “waarom is dit belangrijk voor ons?” Zit een dag naast een planner om de werkorders te zien.\n\nDag 31–60: teken het systeem: het ERP stuurt werkorders via de koppeling naar het MES, het MES volgt ze op de machines en stuurt terug wat er gemaakt is. Laat de architect het verbeteren.\n\nDag 61–90: leg het project in vijf minuten uit aan de plantmanager; noem de drie grootste risico’s, zoals stamgegevens, de koppeling en het cutoverweekend."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dat pik je onderweg wel op.” Sneller als je het plant.",
      "recall": [
        {
          "q": "Je werkt zes weken aan een project over het stroomnet. De vaktaal ken je nu. Hoe de delen op elkaar werken, zie je nog niet. Van welke activiteit leer je nu het meest?",
          "options": [
            "Je woordenlijst uitbreiden van tien naar vijftig vaktermen",
            "Het contract en de aanbesteding van begin tot eind lezen",
            "De drie grootste technische risico’s aan de directie presenteren",
            "Zelf het net uittekenen en een expert de fouten laten aanwijzen"
          ],
          "answer": "Zelf het net uittekenen en een expert de fouten laten aanwijzen",
          "why": "Je kent de woorden nu, dus je kunt proberen te tekenen hoe de delen samenhangen. Waar de expert iets verbetert, zat je fout, en dat leer je zo het snelst. Nog meer woorden laten dat verband niet zien. Presenteer je nu al risico’s, dan kun je de vragen nog niet beantwoorden."
        },
        {
          "q": "Je begint aan een project over stroomaansluitingen en maakt een eigen woordenlijst, om het overleg te kunnen volgen. Welke regel helpt je daar het meest bij?",
          "hint": "Denk aan een woord dat je opzocht en toch vergat. Wat ontbrak er?",
          "options": [
            "“Netcongestie: zie hoofdstuk 4 van de norm.”",
            "“Netcongestie: het net zit vol, dus hal 3 krijgt nog geen stroom.”",
            "“Netcongestie: schaarste aan transportcapaciteit op een netvlak.”",
            "“Netcongestie: een probleem van de netbeheerder.”"
          ],
          "answer": "“Netcongestie: het net zit vol, dus hal 3 krijgt nog geen stroom.”",
          "why": "Eén regel in gewone woorden zoek je snel op, en het voorbeeld laat zien wat het in jouw project doet. De officiële omschrijving is preciezer en past in een contract. Maar ken je het vak niet, dan moet je daarin nog drie woorden opzoeken."
        },
        {
          "q": "Je bent nieuw in een project en tekent hoe jij denkt dat het systeem werkt. Een expert zet met een rode pen strepen in je tekening. Waarom leer je daar meer van dan van zijn uitleg?",
          "options": [
            "De expert ziet dat je je best doet en vertelt meer",
            "Je hebt daarna een officiële tekening van het systeem",
            "Je hoeft de documenten daarna niet meer te lezen",
            "Je ziet meteen wat je verkeerd had begrepen"
          ],
          "answer": "Je ziet meteen wat je verkeerd had begrepen",
          "why": "Je tekent wat je denkt dat er gebeurt. Zet de expert er een streep door, dan zie je waar je het mis had. Luister je alleen naar zijn uitleg, dan knik je misschien en merk je niet dat je iets verkeerd begrijpt. En een tekening nakijken kost hem maar een paar minuten."
        },
        {
          "q": "Je begint aan een project in een vak dat je niet kent. Wat is een klassieke fout bij het leren daarvan?",
          "options": [
            "Experts in de eerste week basisvragen stellen",
            "Het systeem al tekenen voordat je het helemaal snapt",
            "Wekenlang theorie lezen voordat je met iemand praat",
            "Een begrippenlijst bijhouden die nog niet af is"
          ],
          "answer": "Wekenlang theorie lezen voordat je met iemand praat",
          "why": "In een boek staat alles, maar niet wat voor dit project belangrijk is. Dat hoor je van de mensen die eraan werken. Praat daarom in de eerste week al met ze, en lees dan gericht verder. Een lijst of tekening die nog niet af is, helpt je juist bij dat gesprek."
        },
        {
          "q": "Je begint aan een project in een vak dat je niet kent. Je baas vraagt om een 30-60-90-plan, genoemd naar je eerste 30, 60 en 90 dagen. Wat heb je daar zelf aan?",
          "options": [
            "Je kunt na 30 dagen over de techniek meebeslissen",
            "Je kiest vooraf wat je in iedere periode leert",
            "Je baas kan zien of je snel genoeg leert",
            "Je hoeft de experts na een maand niets meer te vragen"
          ],
          "answer": "Je kiest vooraf wat je in iedere periode leert",
          "why": "Er is te veel om te leren, dus je moet kiezen. Eerst de belangrijkste woorden en mensen, later meer. Zo kun je het werk snel volgen. Je baas ziet het plan ook, maar dat is niet jouw winst. Expert word je in drie maanden niet: vragen blijf je stellen."
        }
      ],
      "practice": [
        {
          "q": "Je begint in een vak dat je niet kent. Welke omschrijving hoort bij elk begrip?",
          "kind": "match",
          "pairs": [
            [
              "30-60-90-plan",
              "Wat je leert en doet in je eerste 30, 60 en 90 dagen"
            ],
            [
              "Vakwoordenschat",
              "De woorden die steeds terugkomen in de overleggen"
            ],
            [
              "Begrippenlijst",
              "Je eigen lijst met begrippen, een uitleg van een regel en een voorbeeld"
            ],
            [
              "Meelopen",
              "Tijd doorbrengen naast een expert terwijl die werkt"
            ]
          ],
          "why": "Met een plan leer je bewust, in plaats van af te wachten. De woorden heb je nodig om overleggen te volgen, en in je lijst vind je ze terug. Door mee te lopen zie je wat een expert doet, ook de dingen die hij zelf vergeet te vertellen."
        },
        {
          "q": "Je begint aan een project in een vak dat je niet kent. Je plant wat je in de eerste 30, 60 en 90 dagen doet om het te leren. Zet de activiteiten in volgorde.",
          "kind": "order",
          "items": [
            "Leer de woorden die in overleggen steeds terugkomen",
            "Teken met die woorden het systeem en laat een expert dat verbeteren",
            "Leg met de verbeterde tekening het project uit aan een buitenstaander"
          ],
          "why": "Zonder de woorden kun je de experts niet volgen en dus niets tekenen. Met de tekening ontdek je wat je verkeerd begreep. Kun je het daarna in vijf minuten uitleggen aan iemand die er niets van weet, dan snap je het zelf ook."
        }
      ],
      "situation": {
        "scene": "Je manager vertelt je vrijdag dat je maandag als projectleider aan klantzijde instapt in het project van een automatiseringsleverancier voor een robotcel. Je hebt nooit met robots gewerkt. Het eerste voortgangsoverleg is woensdag.",
        "ask": "Wat doe je tussen vrijdag en woensdag?",
        "model": "In het weekend lees ik het voorstel en het contract en maak ik een lijst van de woorden die ik niet ken, waarschijnlijk PLC, safety-PLC, grijper, cyclustijd, FAT, SAT, risicobeoordeling. Maandag vraag ik de engineer van de klant een uur om die tien woorden uit te leggen en de cel te tekenen. Dinsdag een uur aan de lijn. Woensdag ga ik erin met de vragenset van vijf gebieden en zeg ik dat ik nieuw ben met robots en basisvragen ga stellen.",
        "rubric": [
          "Bouwt een korte woordenlijst op uit de projectdocumenten",
          "Gebruikt een expert en de echte lijn om snel te leren",
          "Gaat het eerste overleg in met een vragenset en is eerlijk dat hij nieuw is"
        ],
        "pushback": {
          "lines": [
            "“De leverancier vreet je op als je zegt dat je nieuw bent met robots.”",
            "“Kun je de eerste overleggen niet beter door de engineer laten leiden?”"
          ],
          "model": "“Ze merken het toch binnen tien minuten; als ik het zelf eerst zeg, zet ik de toon en klinken mijn vragen bewust. En de engineer leidt het technische deel, maar het doel, de planning en de besluiten zijn vanaf dag één van mij. Geef ik die nu weg, dan krijg ik ze moeilijk terug.”",
          "rubric": [
            "Legt uit waarom openheid sterker is dan het verbergen",
            "Geeft de engineer de technische leiding",
            "Houdt doel, planning en besluiten vanaf de start"
          ]
        }
      },
      "sayIt": "Zet in 60 seconden je 30-60-90-plan uiteen voor een vak dat je nog niet kent.",
      "terms": [
        {
          "term": "30-60-90-plan",
          "def": "Een plan voor wat je in je eerste 30, 60 en 90 dagen gaat leren en doen."
        },
        {
          "term": "Vakwoordenschat",
          "def": "De kernwoorden van een vak die in het project steeds terugkomen; om te beginnen een stuk of tien."
        },
        {
          "term": "Begrippenlijst",
          "def": "Je eigen lijst termen, elk met een betekenis in één regel en een voorbeeld."
        },
        {
          "term": "Mentaal model",
          "def": "Een simpel beeld van hoe de delen van een systeem samenhangen."
        },
        {
          "term": "Meelopen",
          "def": "Tijd doorbrengen naast een expert terwijl hij werkt, om te leren wat voor hem telt."
        }
      ]
    }
  ]
};

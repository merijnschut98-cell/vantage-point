// pm.intake (Nederlands): intake, van de vraag van de klant naar een project dat het waard is.
export default {
  lessons: [
    {
      id: 'pm.intake.ask',
      gist: 'Klanten komen met een oplossing of symptoom; haal symptoom, probleem en doel uit elkaar en zoek eerst de oorzaak eronder.',
      title: 'Wat ze vragen, wat ze nodig hebben',
      pre: [
        {
          q: 'Een plantmanager (de baas van de hele fabriek) begint met: “We hebben een nieuwe planningstool nodig.” Wat is dat waarschijnlijk?',
          options: [
            'Een oplossing die ze al gekozen hebben',
            'Het probleem waar het project iets aan moet doen',
            'Een symptoom dat ze dagelijks op de vloer zien',
            'Het doel dat meetbaar anders moet worden',
          ],
          answer: 'Een oplossing die ze al gekozen hebben',
          why: 'Ze noemt meteen iets om te kopen, dus ze heeft al gekozen. Waarom de planning nu misgaat, weet je nog niet. Misschien komt het materiaal te laat, en dan helpt een nieuwe tool niet. Vraag dus eerst wat ze ermee wil oplossen.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Vraag en echte behoefte',
          model: { id: 'pm.intake.ask.layers', after: 1 },
          teach: [
            'Een plantmanager (de baas van de hele fabriek) zegt: “We hebben een nieuwe planningstool nodig.” Dat klinkt als een probleem, maar het is een oplossing die hij al gekozen heeft. Klanten komen zelden met een probleem. Ze komen met een oplossing (“een dashboard”, een scherm vol cijfers) of een symptoom (“orders zijn te laat”).',
            'Haal daarom drie lagen uit elkaar. Het symptoom is wat ze zien: orders zijn te laat. Het probleem is de oorzaak eronder, waar een project echt iets aan kan doen. Het doel is wat er meetbaar anders moet zijn als het opgelost is.\n\nEen project op het symptoom lost niks op. Een project op zijn gekozen oplossing lost misschien het verkeerde op.',
          ],
          why: [
            'Een klant ziet alleen wat hij elke dag tegenkomt. De oorzaak zit vaak elders in het proces, buiten zijn zicht, dus zijn eerste woorden wijzen naar het meest zichtbare stuk.',
            'Een symptoom verdwijnt tijdelijk als je eraan morrelt, maar de oorzaak maakt het steeds opnieuw. Alleen een doel in getallen laat later zien of er echt iets veranderd is.',
          ],
          simpler: [
            'Denk aan iemand die bij de huisarts zegt: ik wil antibiotica. Hij heeft de oplossing al gekozen. De arts vraagt eerst wat hij voelt en sinds wanneer, want de pil kan het verkeerde behandelen.',
            'Denk aan een lekkend plafond. De natte plek is het symptoom, de kapotte dakpan is het probleem, en droog blijven na de volgende bui is het doel. Een emmer neerzetten verhelpt de plek, niet het dak.',
          ],
          ask: ['r0'],
        },
        {
          id: 'dig',
          title: 'Doorvragen naar een echt geval',
          teach: [
            'Vragen die eronder komen: “Waaraan merk je het?”, “Sinds wanneer?”, “Wat hebben jullie al geprobeerd?”\n\nVraag daarna naar één recent geval: “Neem me eens mee in die late order van vorige week dinsdag.” Een concreet geval laat het echte mechanisme zien; een algemeen beeld geeft vooral hun mening.',
          ],
          why: [
            'Een mening is een samenvatting die iemand al in zijn hoofd heeft gemaakt, met alle details eruit. Een concreet geval dwingt hem stap voor stap te vertellen wat er gebeurde, en daar zit de oorzaak.',
          ],
          simpler: [
            'Denk aan een monteur die vraagt wat er met je auto is. “Hij doet raar” helpt hem niet. “Gisteren, bij het optrekken, hoorde ik een tik” wel. Een geval geeft details waar een mening alleen een indruk geeft.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een netbeheerder (het bedrijf dat het regionale stroomnet beheert) vraagt een teamleider om “een beter dashboard voor de werkorders”, de klussen die voor de monteurs gepland staan. Je vraagt wat hij ermee zou doen.\n\n“Zien welke klussen vastlopen.” Waar lopen ze vast? “Op vergunningen en materiaal.”\n\nHoeveel? Hij kijkt: 140 van de 600 openstaande orders wachten al langer dan 4 weken, 90 daarvan op materiaal.\n\nSymptoom: orders lopen vast. Probleem: materiaalreserveringen zijn niet gekoppeld aan de planning. Doel: geen order wacht langer dan 4 weken op materiaal.\n\nHet dashboard wordt een klein onderdeel, niet het project.',
          },
          ask: ['r1'],
        },
        {
          id: 'cost',
          title: 'Wat kost niks doen?',
          teach: [
            'Breng dan de omvang in beeld: “Wat kost het je per week?” en “Wat gebeurt er als er een jaar niks verandert?” Het antwoord zijn de kosten van niksdoen (cost of inaction): wat het de klant kost als hij het probleem laat zitten.\n\nZo weet je of een project het waard is. Vraag het aan de sponsor, de manager die het project betaalt en erover beslist.',
          ],
          why: [
            'Een project kost tijd en geld. Pas als je weet wat niets doen kost, kun je die twee naast elkaar leggen. Zonder dat getal blijft het probleem een gevoel dat elke afdeling anders groot ziet.',
          ],
          simpler: [
            'Denk aan een dak dat lekt. Je kunt het laten zitten, maar elke bui kost je een natte vloer. Pas als je weet wat die vloer per jaar kost, zie je of de dakdekker de moeite waard is.',
          ],
          ask: ['r3'],
        },
        {
          id: 'kpi',
          title: 'Een target op een getal: OEE',
          teach: [
            'Soms opent iemand met een target op een KPI (key performance indicator: een getal waar het management op stuurt). Bijvoorbeeld de OEE, overall equipment effectiveness: het deel van de geplande tijd dat een machine op volle snelheid goede producten maakt.\n\n“Van 58 naar 75%” is nog een wens. Je weet niet waar het verlies zit.',
            'Een OEE van 58% betekent dat 42 procentpunten verloren gaan, en die gaan naar vier verliezen: storingen, omstellen (de machine ombouwen voor een ander product), langzaam draaien en afkeur (afgekeurde producten). Vraag dus waar ze heen gaan. 85% heet “wereldklasse”, maar dat is een vakafspraak, geen norm; veel fabrieken zitten rond de 60%.',
          ],
          why: [
            'Eén getal telt vier soorten verlies bij elkaar op. Een target zegt dus hoe ver je weg bent, niet waarom. Het waarom zit in de verliezen die erachter schuilgaan.',
            'Elk verlies heeft een andere oorzaak en een andere aanpak. Storingen los je anders op dan omstellen. Wie ze niet uit elkaar haalt, pakt gemakkelijk het verkeerde aan.',
          ],
          simpler: [
            'Denk aan je bankrekening. “Ik wil er meer op hebben” is een wens. Pas als je ziet waar je geld heen gaat, weet je wat je moet doen. Een KPI is zo’n totaalsaldo: het zegt hoeveel, niet waarom.',
            'Denk aan een gat in je budget dat uit vier potjes komt: abonnementen, boodschappen, uit eten en benzine. Je weet pas wat je moet schrappen als je per potje kijkt. Met de verliezen van een machine is het net zo.',
          ],
          ask: ['r4'],
        },
        {
          id: 'people',
          title: 'Hun oplossing, jouw vraag',
          teach: [
            'De mensenkant: wie de vraag stelt, heeft vaak zijn naam verbonden aan die oplossing. Ga er niet tegenin. Zeg: “Zo’n planningstool kan best onderdeel van de oplossing zijn. Om zeker te weten dat hij iets oplevert: mag ik eerst zien waar de vertraging vandaan komt?”',
            'Weerstand klinkt als “dat hebben we al geanalyseerd”. Antwoord: “Mooi, dan gaat het snel. Kun je het me laten zien?” Kunnen ze het niet laten zien, dan weet je ook iets.\n\nIn DMAIC, de vaste vijf stappen van een verbeterproject (Define, Measure, Analyse, Improve, Control), is dit de eerste stap: Define. Je legt het probleem vast voordat je gaat meten.',
          ],
          why: [
            'Wie een oplossing heeft gekozen, heeft er energie en soms zijn reputatie in gestoken. Gaat iemand ertegenin, dan verdedigt hij zijn keuze in plaats van na te denken.',
            'Een vraag om iets te laten zien is een uitnodiging, geen aanval. Is er een analyse, dan bespaar je werk. Is die er niet, dan merkt de klant dat zelf, zonder dat jij het zegt.',
          ],
          simpler: [
            'Denk aan een vriend die al een nieuwe bank heeft uitgezocht. Zeg je dat die lelijk is, dan gaat hij hem verdedigen. Vraag je waar de oude bank tekortschiet, dan denkt hij mee.',
            'Denk aan een docent die zegt: laat je uitwerking maar zien. De student die het gemaakt heeft, doet dat graag. Wie het niet gemaakt heeft, merkt zelf dat het gat er is, zonder dat iemand het zegt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hypo',
          title: 'Hun idee als hypothese',
          teach: [
            'Experts verschillen in hoe hard je doordrukt. Sommigen zeggen: neem nooit de oplossing van de klant over voordat je het probleem gezien hebt. Anderen: een klant die al een tool koos, heeft het vaak half gediagnosticeerd.\n\nEen eerlijk midden: zie hun oplossing als hypothese, een vermoeden dat je in een week of twee met data checkt.',
            'Ken je de techniek nog niet, zeg dat: “Ik ken jullie proces nog niet, dus ik stel wat naïeve vragen.” Schrijf hun woorden letterlijk op; die gebruik je straks in de doelzin.',
          ],
          why: [
            'Een vermoeden dat je mag toetsen, kost de klant zijn gezicht niet. Je neemt zijn idee serieus en laat de data beslissen, zodat niemand hoeft te winnen.',
            'Letterlijke woorden zijn van de klant zelf. Een doelzin in zijn taal herkent hij als de zijne, en dan steunt hij hem eerder dan een zin in jouw jargon.',
          ],
          simpler: [
            'Denk aan een wetenschapper met een idee. Hij roept niet dat het waar is, hij zet een proef op. Klopt het, mooi. Klopt het niet, dan heeft hij iets geleerd. Het plan van de klant mag zo’n idee zijn.',
            'Denk aan een nieuwe collega die zegt: ik ken de afdeling nog niet, mag ik wat simpele vragen stellen? Dat neemt niemand kwalijk. De antwoorden geven je bovendien de woorden die de afdeling zelf gebruikt.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben geen onderzoek nodig, we hebben iemand nodig die gewoon die tool bouwt.” Met onderzoek bedoelen ze de analyse van waar het probleem vandaan komt.',
      recall: [
        {
          q: 'In een eerste gesprek zegt een manager: “Onze orders gaan te laat de deur uit.” Wat voor uitspraak is dat?',
          options: [
            'Het probleem, want het zegt waardoor het misgaat',
            'Het doel, want het zegt wat er anders moet',
            'Het symptoom, want het is wat de klant merkt',
            'De oplossing, want de manager heeft die al gekozen',
          ],
          answer: 'Het symptoom, want het is wat de klant merkt',
          why: 'Late orders zijn wat de klant merkt: het symptoom. Waardoor ze te laat zijn, weet je nog niet. Dat is het probleem eronder, bijvoorbeeld materiaal dat niet op tijd is gereserveerd. Het doel is wat er meetbaar anders moet.',
        },
        {
          kind: 'best',
          q: 'Een teamleider vraagt om een beter dashboard voor de werkorders. Wat is de beste eerste vraag?',
          options: [
            '“Neem me eens mee in een order van vorige week die vastliep.”',
            '“Wat hebben jullie al geprobeerd om dit op te lossen, en wat kostte dat?”',
            '“Welke cijfers moeten er op het dashboard komen?”',
            '“Wanneer moet het dashboard klaar zijn?”',
          ],
          answer: '“Neem me eens mee in een order van vorige week die vastliep.”',
          close: '“Wat hebben jullie al geprobeerd om dit op te lossen, en wat kostte dat?”',
          why: 'Aan één order die echt vastliep zie je waar het misgaat. Vraag je naar het dashboard, dan ga je al mee in zijn oplossing. Vragen wat ze al geprobeerd hebben is beter als je weet waar het vastloopt, maar niet wat er eerder mislukte.',
        },
        {
          q: 'De plantmanager houdt vol dat hij een planningstool wil. Je hebt nog geen data over waar de vertraging zit. Wat is de beste reactie?',
          options: [
            'Akkoord gaan en de analyse parkeren tot de tool er staat',
            'Uitleggen dat een tool zonder analyse de vertraging waarschijnlijk niet oplost',
            'Om een formele aanvraag met onderbouwing vragen voordat je verder praat',
            'De tool als mogelijk onderdeel erkennen en eerst zien waar de vertraging zit',
          ],
          answer: 'De tool als mogelijk onderdeel erkennen en eerst zien waar de vertraging zit',
          why: 'Je houdt zijn idee overeind en checkt of het het echte probleem oplost. Tegen zijn oplossing ingaan zet zijn naam tegenover jouw analyse; akkoord gaan laat je het misschien verkeerde bouwen.',
        },
        {
          q: 'Een sponsor vindt late orders vervelend maar kan niet zeggen wat het kost. Waarom vraag je naar de kosten van niksdoen?',
          options: [
            'Om een eerlijk uurtarief voor het project te kunnen bepalen en bij de inkoper te verdedigen',
            'Om de omvang te kennen en het probleem tegen de inspanning af te wegen',
            'Om vast te stellen welke afdeling het probleem veroorzaakt',
            'Om de sponsor te overtuigen dat een project nodig is',
          ],
          answer: 'Om de omvang te kennen en het probleem tegen de inspanning af te wegen',
          why: 'Kost het € 200.000 per jaar, dan mag een project best wat kosten. Is het € 5.000, dan kun je beter iets anders doen. Het kan dus ook blijken dat een project niet nodig is, en dat wil je eerlijk weten.',
        },
        {
          q: 'De OEE van een productielijn is 58%. De lijn maakt dus maar 58% van de goede producten die ze zou kunnen maken. De rest gaat op vier manieren verloren. Koppel elk verlies aan wat er gebeurt.',
          kind: 'match',
          pairs: [
            ['Storing', 'De machine staat stil door een defect'],
            ['Omstellen', 'De machine wordt omgebouwd voor een ander product'],
            ['Langzaam draaien', 'De machine loopt onder haar volle snelheid'],
            ['Afkeur', 'Producten worden afgekeurd en tellen niet mee'],
          ],
          why: 'Elk verlies vraagt om een andere aanpak. Tegen storingen helpt beter onderhoud, tegen lang omstellen een betere voorbereiding. Daarom zoek je eerst uit welk verlies het grootst is, voor je iets kiest.',
        },
        {
          q: 'Een manager zegt: “We hebben een nieuw dashboard nodig.” Jij weet nog niet of dat zijn probleem oplost. Met welke reacties neem je zijn idee serieus en zoek je ook uit of het klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Een dashboard kan onderdeel zijn; mag ik eerst zien waar het vastloopt?”',
            '“Dat is niet het probleem; we beginnen met een analyse.”',
            '“Laten we in een paar weken met data checken of het helpt.”',
            '“Prima, bouw het dashboard en we kijken later wel.”',
          ],
          answers: [
            '“Een dashboard kan onderdeel zijn; mag ik eerst zien waar het vastloopt?”',
            '“Laten we in een paar weken met data checken of het helpt.”',
          ],
          why: 'Je zegt geen ja en geen nee, maar gaat na of zijn idee werkt. Zo’n idee dat je nog moet toetsen heet een hypothese. Zeg je meteen nee, dan gaat hij zich verdedigen. Bouw je meteen, dan merk je pas achteraf of het hielp.',
        },
      ],
      situation: {
        scene: 'Je zit bij een metaalstansbedrijf, waar persen plaatstaal tot onderdelen ponsen en buigen. De operations manager begint met: “Onze OEE is 58%, we willen binnen een half jaar naar 75%.” (OEE: het deel van de geplande tijd dat de persen op volle snelheid goede producten maken.) “Kun je daar een verbeterteam op zetten?”',
        ask: 'Wat vraag je voordat je ergens ja op zegt?',
        model: '“75% zou mooi zijn. Voordat we iets afspreken: waar gaan die 42 punten nu ongeveer naartoe, storingen, omstellen, snelheidsverlies of afkeur? En welke perslijn doet jullie leverprestatie het meeste pijn?” En dan: “Wat hebben jullie al geprobeerd, en wat gebeurt er als de OEE op 58 blijft?”',
        rubric: [
          'Gaat niet meteen akkoord met het target en wijst het ook niet af',
          'Vraagt waar het verlies echt zit, per verliessoort of per lijn',
          'Vraagt wat er al geprobeerd is en wat niks doen kost',
        ],
        pushback: {
          lines: [
            '“Daar kijken we al jaren naar. We weten heus waar de verliezen zitten. Ik heb mensen op de vloer nodig, geen vragen.”',
            '“Zes maanden, dat heb ik de directie beloofd. Als jij met analyse begint, zijn we er twee kwijt.”',
          ],
          model: '“Terecht, jij kent die persen veel beter dan ik. Dan gaat het snel: laat me deze week jullie verliezen per soort zien, en maandag zetten we het team op het grootste verlies. Geen maanden analyse; één week, dan gaan we aan de slag.”',
          rubric: ['Erkent zijn kennis en zijn deadline', 'Houdt vast aan eerst weten waar het verlies zit', 'Stelt een korte stap met een datum voor'],
        },
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden het verschil uit tussen symptoom, probleem en doel, met late orders als voorbeeld.',
      terms: [
        {
          term: 'Symptoom',
          def: 'Wat de klant ziet en waar hij over klaagt, zoals late orders.',
        },
        {
          term: 'Probleem',
          def: 'Bij een intake: de oorzaak onder het symptoom, waar een project iets aan kan veranderen. In gewone taal ook: iets wat misgaat.',
        },
        {
          term: 'Doel',
          def: 'Wat er meetbaar anders moet zijn als het probleem is opgelost.',
        },
        {
          term: 'Kosten van niksdoen',
          def: 'Wat het de klant kost als er niks verandert, per week of per jaar; zo bepaal je hoe groot het probleem is.',
        },
        {
          term: 'OEE',
          def: 'Overall equipment effectiveness: het deel van de geplande tijd dat een machine op volle snelheid goede producten maakt.',
        },
      ],
    },
    {
      id: 'pm.intake.firsttalk',
      gist: 'Laat de klant 70 tot 80% van het eerste gesprek praten, geef zijn verhaal terug en spreek een datum voor de volgende stap af.',
      title: 'Het eerste gesprek',
      pre: [
        {
          q: 'Je spreekt een productiemanager voor het eerst, een uur lang, over een mogelijk project. Je kent zijn situatie nog niet, en je wilt zeker weten dat je hem goed begrijpt. Hoeveel van de tijd laat je hem praten?',
          options: [
            'Ongeveer de helft, zodat het een gesprek blijft',
            'Ongeveer driekwart, met jouw samenvatting aan het eind',
            'Ongeveer 90%, jij praat vooral om af te sluiten',
            'Ongeveer een kwart, want jij moet de opbouw van het gesprek uitleggen',
          ],
          answer: 'Ongeveer driekwart, met jouw samenvatting aan het eind',
          why: 'Je komt voor zijn verhaal, dus hij is het meest aan het woord: ongeveer 70 tot 80% van de tijd. De rest heb je nodig om door te vragen en samen te vatten. Heb je iets verkeerd begrepen, dan kan hij je verbeteren.',
        },
      ],
      parts: [
        {
          id: 'shape',
          title: 'Een uur, vier stappen',
          model: { id: 'pm.intake.firsttalk.shape', after: 0 },
          teach: [
            'Een eerste gesprek van een uur heeft vier stappen. Openen (5 minuten): waarom je er zit en waarmee je weg wilt. Verkennen (35): hun verhaal, het probleem, de mensen. Checken (10): samenvatten en vragen wat er mist. Afsluiten (10): de volgende stap met een datum.',
            'Vertel die opbouw aan het begin: “Ik wil vandaag vooral luisteren en eindigen met een concrete volgende stap. Is dat goed?” Dat geeft rust. De klant weet wat er komt en dat jij niets komt verkopen.',
          ],
          why: [
            'Een gesprek zonder opbouw loopt vol met de eerste zorg van de klant. Een vaste verdeling geeft zijn verhaal ruimte en laat aan het eind nog tijd voor een afspraak.',
            'Mensen worden gespannen van onbekend gedrag. Zeg je vooraf wat er gaat gebeuren, dan hoeft de klant niet te raden en kan hij zich op zijn verhaal richten.',
          ],
          simpler: [
            'Denk aan een vergadering met een agenda. Zonder agenda slokt het eerste onderwerp de hele tijd op en komen de besluiten er niet meer van. Met een vaste opbouw passen het gesprek en de afspraak er allebei in.',
            'Denk aan een gids die bij de ingang zegt: eerst door de hal, dan naar boven, en straks staan we weer buiten. Niemand hoeft te raden. Iedereen kan genieten van de rondleiding.',
          ],
          ask: ['r4'],
        },
        {
          id: 'morepies',
          title: 'Luisteren met MORE PIES',
          model: { id: 'pm.intake.firsttalk.morepies', after: 1 },
          teach: [
            'MORE PIES is een luisterchecklist: een geheugensteun van acht letters. Mood: lees de sfeer. Open vragen: vragen waar je geen ja of nee op kunt zeggen, zoals “Hoe gaat een gewone maandag?”. Reflecteren: het gevoel benoemen dat je hoort, “Dat klinkt frustrerend.”',
            'Empathie: laat merken dat je het begrijpt. Parafraseren: de kern in je eigen woorden teruggeven, “Dus het grootste probleem is…”. Inquiry: doorvragen op één ding. Experience: deel kort je eigen ervaring, alleen voor vertrouwen. Silence: wacht drie tellen na een antwoord.',
          ],
          why: [
            'Luisteren gaat vanzelf mis als je tegelijk nadenkt over je volgende vraag. Een lijstje met losse handelingen geeft je iets om op te letten, zodat je aandacht bij de klant blijft.',
            'Na een antwoord vult de klant een stilte vaak zelf op met iets wat hij eerst niet wilde zeggen. Je wacht dus niet voor niks: je geeft hem de ruimte om het belangrijkste te zeggen.',
          ],
          simpler: [
            'Denk aan een piloot met een checklist. Hij kent het vliegtuig, maar de lijst zorgt dat hij niets vergeet als het druk is. MORE PIES is zo’n lijst voor luisteren: acht dingen om op te letten, zodat je niet in je eigen hoofd raakt.',
            'Denk aan een kamer waarin niemand iets zegt. Na een paar tellen gaat iemand toch praten, en dat is vaak het eerlijke deel. Wacht je even, dan geef je de klant die ruimte. Praat je zelf door, dan mis je het.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'talk',
          title: 'Samenvatten en de stilte laten',
          teach: [
            'Mensen corrigeren een verkeerde samenvatting veel makkelijker dan dat ze uit zichzelf het hele verhaal vertellen. Geef daarom na een stuk verhaal de kern in je eigen woorden terug. Klopt het niet, dan zegt de klant wat er wél klopt, en daar zit het echte punt. Dat teruggeven heet parafraseren.',
            'Mik op 70 tot 80% spreektijd voor de klant. Merk je dat je twee minuten achter elkaar praat, stop dan en stel een vraag. Junioren vullen stiltes vaak op uit zenuwen; de belangrijkste zin komt vaak net na de stilte.',
          ],
          why: [
            'Een samenvatting geeft de klant iets concreets om op te reageren. Dat is minder werk dan zelf bij nul beginnen, en een fout valt hem meteen op, omdat hij zijn eigen verhaal kent.',
            'Stiltes voelen ongemakkelijk, dus wie net begint praat ze weg. Maar de klant denkt in die stilte door en zegt daarna vaak de zin waar het om draait. Praat jij door, dan stopt dat denken.',
          ],
          simpler: [
            'Denk aan een kaart die je tekent voor iemand die de weg kent. Hij ziet meteen wat niet klopt en zegt: nee, de brug zit daar. Dat is makkelijker dan hem zelf een kaart uit zijn hoofd te laten tekenen. Een samenvatting werkt zo.',
            'Denk aan een kind dat net iets heeft gedaan. Blijf je even stil, dan vertelt het vaak vanzelf waarom. Wie meteen doorvraagt, krijgt een kort antwoord. Een klant is niet anders: de stilte laat hem verder vertellen.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een zuivelfabriek spreek je de productiemanager een uur. Minuut 0 tot 5: je zegt wat je doel is.\n\n5 tot 40: ze vertelt over een afvullijn met 6 omstellingen per dag (de lijn ombouwen voor een ander product, changeover) van 50 minuten. Je parafraseert: “Dus er gaan vijf uur per dag naar omstellen, en dat houdt het extra volume tegen?”\n\nZe corrigeert je: “Nee, het reinigen is het grotere probleem.” Die correctie is goud waard.\n\n40 tot 50: je vat samen. 50 tot 60: je spreekt af donderdag de lijn op te gaan en twee ploegleiders te spreken. De samenvatting gaat dezelfde avond de deur uit.',
          },
          ask: ['r0'],
        },
        {
          id: 'resist',
          title: 'Stille weerstand herkennen',
          teach: [
            'Weerstand in een eerste gesprek is meestal stil: korte antwoorden, “het staat allemaal in het rapport”, een telefoon met het scherm naar boven op tafel. Benoem het luchtig: “Ik krijg de indruk dat hier al eerder naar gekeken is. Hoe ging dat toen?”',
            'Vaak heeft een vorige consultant een mooi slidedeck achtergelaten en is er niks veranderd. Laat ze dat verhaal vertellen; dan weet je wat je niet moet herhalen. Over aantekeningen op een laptop verschillen experts; een papieren notitieboek voelt minder als een verhoor.',
          ],
          why: [
            'Wie al eens is gevraagd en toen niets zag veranderen, verwacht dat het weer zo gaat. Zijn korte antwoorden beschermen hem tegen weer een teleurstelling.',
            'Een klant die zijn verhaal over het vorige project kwijt kan, voelt zich gehoord. Daarna hoeft hij zich niet meer te verdedigen, en kun je werken aan wat nu nodig is.',
          ],
          simpler: [
            'Denk aan iemand die al drie keer een enquête heeft ingevuld zonder dat er iets gebeurde. De vierde keer geeft hij korte antwoorden. Dat is geen onwil maar verwachting: het gaat toch niets veranderen. Benoem dat luchtig.',
            'Denk aan een buurman die al eens een aannemer had die de klus half deed. Vraag hoe dat ging, en hij heeft een uur te vertellen. Daarna luistert hij met meer vertrouwen naar jouw plan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'leave',
          title: 'Waarmee je weggaat',
          model: { id: 'pm.intake.firsttalk.leave', after: 1 },
          teach: [
            'Ga weg met vijf dingen: het probleem in hun woorden, drie namen van mensen om te spreken, welke data je mag zien, wat succes is voor de sponsor (de manager die betaalt en beslist), en een datum voor de volgende stap.',
            'Stuur binnen 24 uur een intakesamenvatting: één A4 met die vijf dingen. Wat je nog niet weet, zet je erin als open vraag, niet als aanname. Een scherpe slotvraag: “Wanneer zeg jij over een half jaar: dit was het waard?”',
          ],
          why: [
            'Zonder namen, data en een datum heb je na het gesprek niets om mee verder te gaan. Elk van de vijf is een toegangsbewijs tot de volgende stap, dus mis je er één, dan blijft die stap hangen.',
            'Een kort verslag meteen na het gesprek laat de klant corrigeren zolang het vers is. Een open vraag zegt eerlijk wat je niet weet, en een aanname verstopt dat.',
          ],
          simpler: [
            'Denk aan iemand die na een verhuizing zijn sleutels, adres, klantnummer en afspraak nodig heeft. Mist hij er één, dan loopt hij vast. Zo is het met de vijf dingen: elk geeft je toegang tot een volgende stap.',
            'Denk aan een kort bericht na een vergadering: dit hebben we besloten, dit weten we nog niet. Iedereen kan meteen zeggen wat niet klopt, en niemand denkt later dat een gok een feit was.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben hier eerder consultants gehad. Mooie slides, er veranderde niks.”',
      recall: [
        {
          q: 'De productiemanager vertelt dat omstellen het probleem is. Jij zegt: “Dus omstellen houdt het extra volume tegen?” Hij antwoordt: “Nee, het reinigen is het grotere probleem.” Wat levert je samenvatting op?',
          options: [
            'Het bewijs dat je goed geluisterd hebt, zodat hij je gaat vertrouwen',
            'Een correctie die laat zien waar jouw beeld van het zijne afwijkt',
            'Een bevestiging dat jouw hypothese klopt, zodat je door kunt',
            'Tijd om je aantekeningen bij te werken tijdens het gesprek',
          ],
          answer: 'Een correctie die laat zien waar jouw beeld van het zijne afwijkt',
          why: 'Mensen corrigeren een verkeerde samenvatting veel makkelijker dan dat ze zelf het hele verhaal vertellen; in die correctie zit het echte punt. Vertrouwen en hypotheses komen daarna.',
        },
        {
          q: 'Je praat voor het eerst met een assetmanager over een verbeterproject. Hij geeft steeds korte antwoorden. Na een kwartier zegt hij: “Vorig jaar was hier ook al een consultant. Het staat allemaal in zijn rapport.” Wat doe je?',
          options: [
            'Samen met hem het rapport doorlopen, pagina voor pagina',
            'Overstappen op ja/nee-vragen, zodat je snel de feiten hebt',
            'Het gesprek afronden en een nieuw moment met hem prikken',
            'Zeggen dat je het merkt en vragen hoe dat vorig jaar ging',
          ],
          answer: 'Zeggen dat je het merkt en vragen hoe dat vorig jaar ging',
          why: 'Hij heeft zijn verhaal al eens verteld, en misschien is er niets mee gedaan. Vraag je daarnaar, dan hoor je wat hem dwarszit. Met het rapport of met ja/nee-vragen wordt het nog meer een verhoor.',
        },
        {
          kind: 'best',
          q: 'Je stelt een klant een open vraag. Hij geeft een kort antwoord en valt stil. Je merkt dat je de stilte wilt opvullen. Wat is de beste reactie?',
          options: [
            'Nog even wachten; vaak komt dan de belangrijkste zin',
            'De stilte opvullen met een korte eigen ervaring',
            'Meteen een nieuwe open vraag stellen om de vaart te houden',
            'Zijn antwoord parafraseren zodat hij weet dat je het begrijpt',
          ],
          answer: 'Nog even wachten; vaak komt dan de belangrijkste zin',
          close: 'Zijn antwoord parafraseren zodat hij weet dat je het begrijpt',
          why: 'Wie stil is, denkt vaak nog na. Wacht je even, dan praat hij meestal zelf verder, en vaak over wat er echt speelt. Zijn antwoord samenvatten is beter als het lang of ingewikkeld was en je wilt weten of je het goed begrijpt.',
        },
        {
          q: 'Je eerste gesprek met een klant is bijna voorbij. Hij heeft het probleem in zijn eigen woorden verteld. Wat heb je nu nog nodig om verder te kunnen?',
          options: [
            'Een getekend voorstel en een eerste betaaltermijn',
            'Een samenvatting van de oplossingen die de klant zelf al heeft genoemd',
            'Namen van mensen om te spreken en een datum voor de volgende stap',
            'Akkoord over het budget en de einddatum van het project',
          ],
          answer: 'Namen van mensen om te spreken en een datum voor de volgende stap',
          why: 'In een eerste gesprek wil je begrijpen wat er speelt en de volgende deur open krijgen: een paar namen, toegang tot data en een datum. Een voorstel, budget en einddatum komen later, als je meer weet.',
        },
        {
          q: 'Je hebt morgen een uur met een nieuwe klant, voor het eerst. Je wilt zijn verhaal horen en met een afspraak weggaan. In welke volgorde bouw je het gesprek op?',
          kind: 'order',
          items: [
            'Openen: zeggen waarom je er zit en waarmee je weg wilt',
            'Verkennen: het verhaal, het probleem en de mensen horen',
            'Checken: samenvatten en vragen wat er mist',
            'Afsluiten: de volgende stap met een datum afspreken',
          ],
          why: 'Eerst vertel je wat je komt doen, dan luister je het langst, dan check je of je het goed hebt, en pas dan spreek je af hoe het verdergaat.',
        },
        {
          q: 'Een klant vertelt over trage leveringen. Welke reacties van jou zijn parafraseren of reflecteren? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Bij mijn vorige klant ging het net zo mis.”',
            '“Dus als ik het goed begrijp, wacht de lijn vooral op materiaal?”',
            '“Heb je daar een rapport van?”',
            '“Dat klinkt behoorlijk frustrerend voor je team.”',
          ],
          answers: ['“Dus als ik het goed begrijp, wacht de lijn vooral op materiaal?”', '“Dat klinkt behoorlijk frustrerend voor je team.”'],
          why: 'Bij de ene zin herhaal je in je eigen woorden wat hij zei (parafraseren), bij de andere noem je het gevoel dat je hoort (reflecteren). Zo merkt hij dat je luistert. Begin je over je vorige klant, dan gaat het over jou.',
        },
      ],
      situation: {
        scene: 'Je zit in een eerste gesprek met de assetmanager van een netbeheerder (verantwoordelijk voor kabels en stations over hun hele levensduur). Het gaat over vertraging bij het vervangen van MS-stations: middenspanningsstations, de huisjes in de wijk die 10.000 tot 20.000 volt omzetten naar huishoudspanning. Na een kwartier zegt hij: “Eerlijk gezegd denk ik dat de planners het gewoon niet goed genoeg doen.”',
        ask: 'Hoe reageer je op dat moment?',
        model: 'Niet meegaan en de planners ook niet verdedigen. Reflecteer en vraag door: “Dat klinkt alsof het je veel frustratie heeft gekost. Wat heb je zien gebeuren waardoor je dat zegt?” Vraag naar een recent voorbeeld, en vraag later met welke planners je kunt praten, zodat je hun kant ook hoort.',
        rubric: [
          'Gaat niet mee in de schuldvraag en gaat er ook niet tegenin',
          'Gebruikt reflecteren of doorvragen om een concreet voorbeeld te krijgen',
          'Plant om ook de andere kant te horen, de planners zelf',
        ],
        pushback: {
          lines: [
            '“Kom op, ik werk al jaren met die planners. Je hoeft niet te graven, ik vertel je toch wat het probleem is.”',
            '“Dus jij denkt dat ik het mis heb? Ik heb je ingehuurd om de planning te verbeteren, niet om mijn mensen ter discussie te stellen.”',
          ],
          model: '“Ik denk niet dat je het mis hebt; ik wil het zien zoals jij het ziet. Als het aan de planners ligt, laten de laatste drie vertraagde stations dat snel zien. Zullen we die donderdag samen doorlopen? Dan weet ik waar ik moet beginnen.”',
          rubric: [
            'Erkent zijn beeld zonder mee te gaan of in discussie te gaan',
            'Blijft vragen naar concrete gevallen voor een conclusie',
            'Stelt een concrete volgende stap met echte gevallen voor',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe je een eerste klantgesprek aanpakt, van opening tot waarmee je weggaat.',
      terms: [
        {
          term: 'MORE PIES',
          def: 'Luisterchecklist: Mood, Open vragen, Reflecteren, Empathie, Parafraseren, Inquiry, Experience, Silence.',
        },
        {
          term: 'Open vragen',
          def: 'Vragen waar je geen ja of nee op kunt zeggen, zodat de ander het verhaal vertelt.',
        },
        {
          term: 'Reflecteren',
          def: 'Het gevoel benoemen dat je hoort (“dat klinkt frustrerend”), zodat iemand zich gehoord voelt en verder vertelt.',
        },
        {
          term: 'Parafraseren',
          def: 'De kern van wat iemand zei in je eigen woorden teruggeven, zodat hij kan bevestigen of corrigeren.',
        },
        {
          term: 'Intakesamenvatting',
          def: 'Eén A4 binnen 24 uur: probleem, mensen, data, succes, volgende stap, open vragen.',
        },
      ],
    },
    {
      id: 'pm.intake.problemstatement',
      gist: 'Een scherpe probleemstelling zegt wat, waar, wanneer en hoeveel, zonder oorzaak, oplossing of schuldige.',
      title: 'Een scherpe probleemstelling',
      pre: [
        {
          q: 'Je schrijft de probleemstelling voor het project over lijn 2. Welke zin gebruik je?',
          options: [
            'Lijn 2 haalt het dagplan vaak niet omdat de operators van de nachtdienst te weinig getraind zijn',
            'Lijn 2 mist een planningssysteem dat het dagplan haalbaar maakt, dus voeren we dat voor de zomerpiek in',
            'Lijn 2 haalde in mei op 8 van de 20 werkdagen het dagplan niet; vorig jaar was dat 2 van de 20',
            'Lijn 2 presteert dit jaar slecht en de directie vindt dat het dagplan echt beter moet worden',
          ],
          answer: 'Lijn 2 haalde in mei op 8 van de 20 werkdagen het dagplan niet; vorig jaar was dat 2 van de 20',
          why: '8 van de 20 dagen kan iedereen natellen, en je ziet dat het vorig jaar beter ging. “Presteert slecht” kan voor ieder iets anders zijn. En noem je de nachtdienst of een systeem, dan zoekt niemand meer naar een andere oorzaak.',
        },
      ],
      parts: [
        {
          id: 'statement',
          title: 'Wat, waar, wanneer, hoeveel',
          teach: [
            'Vergelijk twee zinnen over dezelfde fabriek. “De planners doen het niet goed.” En: “Lijn 2 haalde in mei op 8 van de 20 werkdagen het dagplan niet; vorig jaar waren dat er 2.” De eerste is een oordeel. De tweede kan iedereen controleren.',
            'De tweede is een probleemstelling (problem statement): één of twee zinnen die zeggen wat er misgaat. Er staat in: wat, waar, wanneer, hoeveel, en vergeleken met welke norm. Een norm is het niveau waar het zou moeten zijn. Zit een fabriek op 15% te laat en is de norm 5%, dan zit ze 10 procentpunt boven de norm.',
          ],
          why: [
            'Een oordeel kun je niet controleren, dus daar begint de discussie over wie gelijk heeft. Met tellen en een norm ziet iedereen hetzelfde cijfer, dus het gesprek gaat over wat je eraan doet.',
            'Een norm geeft het getal betekenis. Zonder norm weet niemand of 15% veel is of weinig. Het verschil met de norm laat zien hoe groot het probleem echt is.',
          ],
          simpler: [
            'Denk aan twee berichten over een trein. “De spoorwegen doen het slecht.” Of: “Mijn trein was dit jaar op acht van de twintig dagen te laat.” Het eerste is een gevoel, het tweede is een feit dat je kunt nalopen.',
            'Denk aan je gewicht op de weegschaal. “Ik ben te zwaar” zegt niets. Pas bij “vijf kilo boven wat mijn huisarts zegt” weet je hoe groot het is. De norm geeft het getal zijn betekenis.',
          ],
          ask: ['r1'],
        },
        {
          id: 'strict',
          title: 'Zonder oorzaak, oplossing of schuldige',
          model: { id: 'pm.intake.problemstatement.strict', after: 0 },
          teach: [
            'Waarom zo streng? Zodra er een oorzaak in de zin staat, gaat iedereen die oorzaak bewijzen en kijkt niemand meer naar andere. Zet je er een oplossing in, dan wordt het project “de tool invoeren” in plaats van “het plan halen”.',
            'Lean is de verbeteraanpak die uit het productiesysteem van Toyota komt. Daar staat de probleemstelling bovenaan het A3-rapport (A3 report): één blad waarop het probleem, de oorzaken en het plan staan. Eerst het probleem helder, dan pas de oorzaken.',
          ],
          why: [
            'Een zin die al een oorzaak noemt, stuurt het onderzoek. Mensen zoeken dan bewijs voor wat er staat en missen wat er niet staat. Een oplossing in de zin maakt van het project een bouwklus.',
            'Een blad dwingt je het probleem kort te houden en vóór de oplossing te zetten. Wie niet kan zeggen wat er misgaat, kan ook niet zeggen of het later beter is.',
          ],
          simpler: [
            'Denk aan een arts die in het dossier schrijft: buikpijn door te veel koffie. Zo is de uitkomst al bedacht, en de volgende arts zoekt alleen nog naar koffie. Schrijft hij alleen: buikpijn sinds maandag, dan blijft alles open.',
            'Denk aan een reparatieformulier met bovenaan een vak voor wat er stuk is en lager een vak voor de reden. Je vult het eerste in vóór het tweede, zodat er geen diagnose in sluipt die niemand heeft nagekeken. Het blad van Toyota is op dezelfde manier geordend.',
          ],
          ask: ['r0'],
        },
        {
          id: 'gemba',
          title: 'Eerst kijken, dan oorzaken zoeken',
          teach: [
            'Voor je een probleemstelling schrijft, ga je kijken. Gemba is Japans voor “de plek waar het gebeurt”: de lijn, het magazijn, de bus van de monteur. Wat je daar ziet en telt, maakt de probleemstelling scherp.',
            'Daarna zoek je oorzaken, bijvoorbeeld met 5 keer waarom (5 Whys): je vraagt bij elk antwoord opnieuw “waarom?” tot je bij iets komt waar je iets aan kunt doen. Vijf is een vuistregel, geen wet. Het levert één keten van mogelijke oorzaken, terwijl er vaak meer tegelijk spelen. Gebruik het dus als gesprekstechniek en check elke stap met data.',
          ],
          why: [
            'Je ziet op de vloer wat een rapport weglaat: omwegen, wachttijden, afspraken die niemand heeft opgeschreven. Getelde feiten van de plek zelf zijn sterker dan wat je van horen zeggen hebt.',
            'Elk antwoord op “waarom?” leidt naar een stap eerder in het proces. Maar processen kennen vaak meer dan één oorzaak, dus één keten is een gok die je met data moet toetsen.',
          ],
          simpler: [
            'Denk aan een loodgieter die niet door de telefoon gokt maar komt kijken. Hij ziet de roest en de druppel waar jij niet aan dacht. Gemba is dat kijken: de plek bekijken waar het gebeurt, in plaats van erover te praten.',
            'Denk aan een kind dat steeds vraagt: waarom? Waarom regent het? Omdat er wolken zijn. Waarom? Zo kom je ver, maar elk antwoord is een gok tot je het nakijkt. Een rij waarom-vragen is een speurtocht, geen bewijs.',
          ],
          ask: ['r3'],
        },
        {
          id: 'isisnot',
          title: 'Is/is-niet: het probleem kleiner maken',
          model: { id: 'pm.intake.problemstatement.isisnot', after: 1 },
          teach: [
            'Een is/is-niet-analyse (is/is-not analysis) maakt het probleem kleiner. Je zet naast elkaar waar het probleem wel en niet optreedt: welke lijn wel, welke niet; welke dienst wel, welke niet; sinds wanneer wel, daarvoor niet.',
            'De verschillen zijn je aanwijzingen: gebeurt het alleen in de nachtdienst, dan zoek je naar wat er ’s nachts anders is. Je hoeft nog niet te weten waarom. De methode komt van Kepner en Tregoe, twee managementadviseurs uit de jaren zestig.',
          ],
          why: [
            'Een probleem dat overal gebeurt, wijst nergens heen. Een probleem dat alleen op één plek of moment gebeurt, heeft daar iets bijzonders. Het verschil tussen wel en niet is dus een spoor.',
            'Vergelijken kost geen experiment, alleen data die er vaak al is. Daardoor weet je in een paar uur waar je moet zoeken, in plaats van na weken te beginnen op een willekeurige plek.',
          ],
          simpler: [
            'Denk aan een verkoudheid waar maar de helft van het kantoor last van heeft. Wie ziet dat het alleen de mensen bij het raam zijn, kijkt naar de airco daar. Zoek wat de zieken delen en de anderen niet.',
            'Denk aan een speurder die alleen kijkt naar wat de verdachte onderscheidt van de rest, niet naar alles. Zo is het met data: eerst zien waar het wel gebeurt en waar niet, dan pas zoeken naar de reden.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder zegt de teamleider werkvoorbereiding: “De aannemers leveren slecht werk, we moeten ze strenger controleren.” Je telt in het systeem: van de 220 opgeleverde aansluitingen in het eerste kwartaal moesten er 33 opnieuw bezocht worden. Bij aannemer A waren dat 6 van de 110, bij aannemer B 27 van de 110. Bij B zitten de herbezoeken vooral bij aansluitingen met een tweede meter.',
            ask: 'Schrijf de probleemstelling en zeg wat de is/is-niet-analyse je vertelt.',
            reveal: 'Probleemstelling: “In Q1 moest 15% van de opgeleverde aansluitingen (33 van 220) opnieuw bezocht worden, tegen een norm van 5%.” Geen woord over slecht werk of strenger controleren.\n\nIs/is-niet: het speelt bij aannemer B (25%) en nauwelijks bij A (5%), en vooral bij aansluitingen met een tweede meter. Dus de vraag wordt: wat doet B anders bij die aansluitingen? Misschien een andere werkinstructie of een ander type meter. Ga met B mee op twee van die klussen voordat iemand over controle praat.',
          },
          ask: ['r2'],
        },
        {
          id: 'traps',
          title: 'Stiekeme oplossingen herkennen',
          teach: [
            'Een veelgemaakte fout is een probleemstelling die stiekem al een oplossing bevat: “er is geen dashboard”. Dat zegt wat er ontbreekt, niet wat er misgaat. Scherpe vraag: “Als we morgen alles goed deden, welk getal zou er dan anders zijn?”',
            'Gemba, 5 keer waarom en is/is-niet zijn in Define een eerste blik. Define is de eerste van de vijf stappen van DMAIC. Het echte oorzaakwerk doe je in de fase Analyse.',
          ],
          why: [
            'Wie een oplossing als gebrek opschrijft (“er is geen dashboard”), draait het probleem om en slaat de vraag over wat er misgaat. Het getal dat verandert dwingt je terug naar het echte effect.',
            'In Define wil je snel weten wat het probleem is, niet bewijzen waarom. Bewijs kost weken data en hoort bij Analyse. Zo blijft Define kort en kan het project snel beginnen.',
          ],
          simpler: [
            'Denk aan iemand die zegt: ik heb een nieuwe fiets nodig. Dat is een oplossing. Het echte probleem is dat hij te laat op werk komt. Met de vraag welk getal verandert zie je dat: aankomsttijd, niet fietsen.',
            'Denk aan een eerste blik op een plattegrond voor een verhuizing. Je ziet waar het grote werk zit, maar je tilt nog geen dozen. Dat doe je later. Define is die plattegrond, Analyse het echte sjouwen.',
          ],
          ask: ['r4', 'r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het probleem is gewoon dat we geen goed systeem hebben.” Dat is geen probleem; dat is een oplossing in vermomming.',
      recall: [
        {
          q: 'Een teamleider beschrijft het probleem dat jullie gaan onderzoeken: “In mei haalde lijn 2 op 8 van de 20 werkdagen het dagplan niet, door de slecht getrainde nachtdienst.” Wat doe je met die zin?',
          options: [
            'Niets: hij noemt wat, waar, wanneer en hoeveel, dus hij is klaar',
            'De oorzaak schrappen en erbij zetten hoeveel gemiste dagen normaal zijn',
            'Erbij zetten hoeveel gemiste dagen normaal zijn, en de oorzaak laten staan',
            'De oorzaak laten staan als data hem bevestigt',
          ],
          answer: 'De oorzaak schrappen en erbij zetten hoeveel gemiste dagen normaal zijn',
          why: 'Het onderzoek moet nog beginnen. Staat er al een oorzaak, dan gaat iedereen die bewijzen en kijkt niemand verder. Ook een oorzaak die later klopt, hoort bij de uitkomst en niet bij het probleem. Met het normale aantal erbij zie je hoe erg 8 dagen is.',
        },
        {
          q: 'In april gingen 42 van de 150 orders te laat de deur uit, waarvan 12 doordat een vervoerder niet kwam opdagen. De norm is hoogstens 7% te laat, over alle orders. Hoeveel procentpunt zit de fabriek boven de norm?',
          options: [
            '28 procentpunt',
            '21 procentpunt',
            '13 procentpunt',
            '35 procentpunt',
          ],
          answer: '21 procentpunt',
          why: '42 / 150 = 0,28, dus 28% ging te laat weg; min de norm van 7% is 21 procentpunt. De 12 orders van de vervoerder tellen mee: de probleemstelling zegt wat er gebeurt, niet waarom.',
        },
        {
          kind: 'best',
          q: 'Op lijn 4 komt afkeur alleen voor in de nachtdienst, en pas sinds mei. Je hebt de afkeurcijfers van alle lijnen, diensten en weken. Wat is de beste eerste stap om het probleem kleiner te maken?',
          options: [
            'Vijf keer “waarom?” vragen, te beginnen bij de afkeur zelf',
            'Een vragenboom met afkeur, snelheid en storingen als takken',
            'Een nacht meelopen op lijn 4 om zelf te zien wat er anders gaat',
            'In die cijfers vergelijken waar het wel en waar het niet misgaat',
          ],
          answer: 'In die cijfers vergelijken waar het wel en waar het niet misgaat',
          close: 'Een nacht meelopen op lijn 4 om zelf te zien wat er anders gaat',
          why: 'Zo’n vergelijking heet is/is-niet. Wat anders is aan de plekken waar het misgaat, is je eerste aanwijzing. Een nacht meelopen is beter als je geen cijfers per dienst hebt. Naar het waarom vraag je pas als je weet waar je moet zoeken.',
        },
        {
          q: 'Een ploegleider doet 5 keer waarom op een afkeurprobleem en komt uit op “de operator volgde de instructie niet”. Hij wil dat in de probleemstelling zetten. Wat zeg je?',
          options: [
            'Vijf keer is te weinig; vraag door tot je bij het management uitkomt en neem dat op',
            'Prima: de operator is de oorzaak waar het team zelf iets aan kan doen, dus leg dat vast',
            'Eén keten van mogelijke oorzaken: check de stappen met data en houd het buiten de probleemstelling',
            'De methode komt uit de auto-industrie en past daarom niet goed op een afkeurprobleem in jouw eigen fabriek',
          ],
          answer: 'Eén keten van mogelijke oorzaken: check de stappen met data en houd het buiten de probleemstelling',
          why: 'Met vijf keer waarom volg je één spoor, terwijl er vaak meer oorzaken tegelijk spelen. Kijk daarom in de data of elke stap klopt. In de probleemstelling staat alleen wat er misgaat, anders zoekt niemand verder dan de operator.',
        },
        {
          q: 'Een klant geeft je vijf zinnen voor het projectplan. Ze moeten alleen het probleem beschrijven. In welke zinnen zit al een oorzaak of een oplossing verstopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Er is geen dashboard voor de planners.”',
            '“Lijn 2 haalde in mei op 8 van de 20 werkdagen het dagplan niet.”',
            '“De afkeur is hoog door de nachtdienst.”',
            '“We moeten de aannemers strenger controleren.”',
            '“In het eerste kwartaal moest 15% van de aansluitingen opnieuw bezocht worden.”',
          ],
          answers: ['“Er is geen dashboard voor de planners.”', '“De afkeur is hoog door de nachtdienst.”', '“We moeten de aannemers strenger controleren.”'],
          why: '“Er is geen dashboard” klinkt als een probleem, maar eigenlijk zeg je: koop een dashboard. Zeg je “door de nachtdienst”, dan staat de schuldige al vast. Zinnen die alleen tellen wat er misging, laten open hoe dat komt.',
        },
        {
          q: 'Op een productielijn gaat iets mis en jij zoekt uit wat er aan de hand is. Koppel elk hulpmiddel aan wat je ermee doet.',
          kind: 'match',
          pairs: [
            ['Gemba', 'Kijken op de plek waar het gebeurt'],
            ['5 keer waarom', 'Bij elk antwoord opnieuw “waarom?” vragen'],
            ['Is/is-niet', 'Naast elkaar zetten waar het wel en niet optreedt'],
            ['Probleemstelling', 'Opschrijven wat, waar, wanneer en hoeveel, zonder oorzaak'],
          ],
          why: 'Op de plek zelf verzamel je feiten, en in de probleemstelling schrijf je ze op. Door te vergelijken waar het wel en niet misgaat, weet je waar je moet zoeken. Daarna vraag je door naar mogelijke oorzaken.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsfabriek in de tweede week. De plantmanager wil dat je in de stuurgroep de probleemstelling presenteert. Zijn concept luidt: “De TD (technische dienst, het onderhoud) reageert te traag op storingen, waardoor we de leverbetrouwbaarheid niet halen.”',
        ask: 'Wat doe je met zijn concept?',
        model: '“Ik snap waar het vandaan komt. Als we de TD erin noemen, gaat de TD zich verdedigen en zoeken we de oorzaak niet meer. Mag ik er een feitelijke zin van maken: leverbetrouwbaarheid in Q3 87% tegen een doel van 95%, met de meeste gemiste orders op lijn 4? Wat de reactietijd van de TD daarin doet, laten we de storingsdata zeggen.”',
        rubric: [
          'Haalt de oorzaak en de schuldige uit de zin',
          'Maakt het meetbaar: wat, waar, wanneer, hoeveel, tegen welke norm',
          'Houdt zijn vermoeden als iets om met data te checken',
        ],
        pushback: {
          lines: [
            '“Iedereen weet dat de TD te traag is. Waarom zouden we dat niet gewoon opschrijven?”',
            '“Zo’n feitelijke zin is slap. De stuurgroep wil weten wat er aan de hand is, niet een getal.”',
          ],
          model: '“Misschien heb je gelijk over de TD, en dan laat de data dat binnen twee weken zien. Staat het nu al in de zin, dan zit de manager TD vanaf dag één in de verdediging en krijg ik zijn storingslog niet. Het getal is de reden waarom de stuurgroep hier zit; de oorzaak brengen we als we hem bewezen hebben.”',
          rubric: [
            'Neemt zijn vermoeden serieus',
            'Legt uit wat een schuldige in de zin kost aan medewerking',
            'Belooft de oorzaak met bewijs en een termijn',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit wat er wel en niet in een probleemstelling hoort, met een voorbeeld uit een fabriek.',
      terms: [
        {
          term: 'Probleemstelling',
          def: 'Eén of twee zinnen over wat er misgaat: wat, waar, wanneer, hoeveel en tegen welke norm, zonder oorzaak of oplossing.',
        },
        {
          term: 'Gemba',
          def: 'Japans voor “de plek waar het gebeurt”: gaan kijken op de vloer in plaats van in de vergaderzaal.',
        },
        {
          term: '5 keer waarom',
          def: 'Bij elk antwoord opnieuw “waarom?” vragen tot je bij een oorzaak komt waar je iets aan kunt doen.',
        },
        {
          term: 'Is/is-niet-analyse',
          def: 'Naast elkaar zetten waar, wanneer en bij wie een probleem wel en niet optreedt, om de oorzaak te vinden.',
        },
      ],
    },
    {
      id: 'pm.intake.issuetree',
      gist: 'Begin vroeg met een hypothese, bouw een boom zonder overlap en zonder gaten, en zoek actief naar bewijs dat je ongelijk geeft.',
      title: 'Werken met hypotheses',
      pre: [
        {
          kind: 'best',
          lintOk: 'Ploegleiders spreken is een echte start; de termijn van IT maakt hem hier te traag.',
          q: 'Een productielijn maakt maar 58% van wat hij zou kunnen maken. Je hebt twee weken om uit te zoeken waardoor. IT heeft vijf werkdagen nodig voor een data-aanvraag. Wat is op dag één de beste start?',
          options: [
            'De data van het hele jaar opvragen en kijken wat opvalt',
            'De ploegleiders een voor een vragen wat er volgens hen misgaat',
            'Een week bij de lijn staan en noteren waarom hij stilstaat',
            'Drie vermoedens opschrijven en daar gericht data bij vragen',
          ],
          answer: 'Drie vermoedens opschrijven en daar gericht data bij vragen',
          close: 'Een week bij de lijn staan en noteren waarom hij stilstaat',
          why: 'Je hebt tijd voor hooguit twee aanvragen, dus moet de eerste raak zijn. Met een vermoeden weet je wat je nodig hebt, en wat het zou weerleggen. Een week meekijken is het beste als er geen data bestaat; nu weet je dan na een week nog niet wat je IT moet vragen.',
        },
      ],
      parts: [
        {
          id: 'hypo',
          title: 'Een vermoeden dat je kunt toetsen',
          teach: [
            'Stel: je vermoedt dat de meeste stilstand op lijn 3 komt door wachten op materiaal. Dat is een hypothese: een vermoeden over de oorzaak dat je met data kunt toetsen. Je begint er vroeg mee, al na de intake, en je laat de data beslissen.',
            'Waarom niet eerst alles uitzoeken? Alles onderzoeken zonder richting kost maanden en levert een stapel data zonder conclusie. Veel adviesbureaus beginnen juist met een hypothese; Ethan Rasiel beschrijft dat in The McKinsey Way. De hypotheses die je nu opschrijft, toets je in de fase Analyse, de A van DMAIC.',
          ],
          why: [
            'Data zonder vraag zegt niets: je weet niet welke cijfers je moet halen. Een vermoeden geeft richting, en je kunt het ook ongelijk geven, dus je leert er altijd iets van.',
            'Een project heeft weken, geen jaren. Wie meteen een richting kiest, slaat de zijpaden over, en wie ongelijk heeft merkt dat sneller.',
          ],
          simpler: [
            'Denk aan iemand die zijn sleutels kwijt is. Hij zoekt niet in het hele huis maar begint bij de jas van gisteren. Een goed vermoeden bepaalt waar je eerst zoekt, en klopt het niet, dan schrap je die plek.',
            'Denk aan een arts die niet alle tests tegelijk laat doen, maar op grond van de klachten een paar kiest. Dat is sneller en goedkoper, en valt de uitslag tegen, dan probeert hij het volgende vermoeden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tree',
          title: 'Een vragenboom zonder overlap',
          model: { id: 'pm.intake.issuetree.tree', after: 1 },
          teach: [
            'Een vragenboom (issue tree) breekt de hoofdvraag op in deelvragen. “Waarom haalt lijn 3 maar 58% OEE?” (het deel van de geplande tijd dat de machine op volle snelheid goede producten maakt) splitst in beschikbaarheid, snelheid en kwaliteit. Elk daarvan splitst weer, bijvoorbeeld beschikbaarheid in storingen, omstellen en wachten.',
            'De takken moeten MECE zijn (mutually exclusive, collectively exhaustive): geen overlap tussen takken, en samen dekken ze alles. Storingen en machineproblemen overlappen, dus dat is een slechte splitsing. Het begrip komt van Barbara Minto, een McKinsey-adviseur.',
          ],
          why: [
            'Een grote vraag kun je niet in één keer beantwoorden. Door hem in stukken te hakken krijgt elk stuk een eigen datavraag, en kun je het werk verdelen.',
            'Overlap telt hetzelfde verlies twee keer en geeft ruzie over welke tak het is. Een gat laat een oorzaak buiten beeld, zodat je haar nooit vindt.',
          ],
          simpler: [
            'Denk aan het opruimen van een volle zolder met kisten. Je zet er geen label “spullen” op, maar splitst in kleding, boeken, gereedschap. Elke kist is een kleinere klus. Zo knip je een grote vraag op in deelvragen.',
            'Denk aan een taart die je in punten snijdt. Liggen twee punten over elkaar, dan tel je een stuk dubbel. Ontbreekt er een punt, dan blijft er taart liggen die niemand zag. Een goede boom heeft geen overlap en geen gaten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pick',
          title: 'De grootste takken kiezen',
          teach: [
            'Kies daarna de takken die het meeste kunnen opleveren. Vaak zit het grootste deel van het verlies in een paar takken; dat heet het Pareto-principe (de 80/20-vuistregel, een patroon dat vaak opgaat maar geen wet is). Tel de twee grootste takken bij elkaar op en deel dat door het totale verlies: zo zie je hoeveel procent je met die twee dekt.',
          ],
          why: [
            'Verlies is zelden gelijk verdeeld. De meeste grote processen hebben een paar zwakke plekken die veel schade doen, terwijl de vele kleine oorzaken samen weinig tellen. Daarom loont het eerst de grote te pakken.',
          ],
          simpler: [
            'Denk aan je energierekening: een paar posten zijn goed voor het meeste. Je bespaart het snelst door eerst naar de grootste posten te kijken, niet naar de kleine bedragen. Met de takken van een boom is het net zo.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een metaalstansbedrijf is de OEE 58%; er gaan dus 42 procentpunten verloren. Uit de eerste week stopdata blijkt ruwweg: storingen 18 punten, omstellen 12, langzaam draaien 8, afkeur 4. De operations manager is ervan overtuigd dat afkeur het grote probleem is, “want daar klagen de klanten over”.',
            ask: 'Welke takken van je vragenboom werk je eerst uit, en hoe ga je om met zijn overtuiging over afkeur?',
            reveal: 'Storingen en omstellen samen zijn 30 van de 42 punten, ruim 70% van het verlies. Daar begin je, met per tak een hypothese en een datavraag, bijvoorbeeld: “De meeste storingsuren zitten bij twee persen.”\n\nAfkeur laat je niet vallen: voor de klant telt die zwaar, ook al is het maar 4 OEE-punten. Benoem het: “Afkeur kost weinig capaciteit maar veel klantvertrouwen. Ik neem het mee als aparte vraag, maar het grote capaciteitsverlies zit bij storingen en omstellen.” Zo wordt zijn punt een tak, en niet het hele project.',
          },
          ask: ['r1'],
        },
        {
          id: 'request',
          title: 'Een datavraag die werkt',
          model: { id: 'pm.intake.issuetree.request', after: 0 },
          teach: [
            'Per hypothese schrijf je een datavraag (data request): welke data, van wie, over welke periode, en wat de uitkomst zou zijn als je vermoeden niet klopt. “Stoplog lijn 3, 8 weken, van de teamleider; als wachten op materiaal onder 15% van de stilstand zit, laten we deze tak vallen.” Een stoplog is de lijst waarin staat wanneer en waarom een machine stilstond.',
            'Werk in het tempo van de klant. Een datavraag op dag één, met een naam en een datum erbij, scheelt een week: IT heeft vaak een paar dagen nodig om een export te maken. Laat de boom ook aan de proceseigenaar zien: “Mis ik een tak?” Mensen van de vloer zien vaak meteen wat ontbreekt.',
          ],
          why: [
            'Een vage vraag als “stuur de data” levert een berg op waar je niets mee kunt. Met een grens vooraf weet je wanneer je klaar bent en wanneer je tak moet vallen.',
            'Wie data levert, heeft het druk met ander werk. Een duidelijke vraag met een datum komt bovenaan de stapel, en uitstel van de vraag kost vaak een week van het project.',
          ],
          simpler: [
            'Denk aan een bestelling bij de bakker: een brood, volkoren, donderdag om negen uur. Dan weet hij wat hij moet doen. “Doe maar wat brood” levert een rommeltje. Een datavraag is zo’n bestelling met duidelijke wensen.',
            'Denk aan iemand die een kaart van de wijk aan de buren laat zien met de vraag: mis ik een straat? Zij kennen de hoekjes. Zo helpen mensen van de vloer je boom compleet te maken, en ze voelen zich er deel van.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'bias',
          title: 'Eerlijk blijven bij je vermoeden',
          teach: [
            'Werken met hypotheses heeft een risico: bevestigingsvooroordeel (confirmation bias). Je ziet vooral wat je vermoeden steunt. Anderen zeggen dat alles open verkennen in een kort project gewoon niet past. Een werkbaar midden: schrijf bij elke hypothese vooraf op wat hem zou weerleggen, en zoek die data actief.',
            'Een scherpe vraag aan jezelf na week één: “Welke hypothese heb ik al laten vallen?” Is het antwoord geen enkele, dan kijk je misschien niet eerlijk.',
          ],
          why: [
            'Mensen zoeken van nature naar wat hun vermoeden bevestigt en slaan over wat het tegenspreekt. Wat je vooraf opschrijft ligt vast, dus later kun je niet meer schuiven met wat als weerlegging gold.',
            'In een echt onderzoek gaan sommige ideeën dood. Is er na een week niets gesneuveld, dan heeft niets de kans gehad om weerlegd te worden.',
          ],
          simpler: [
            'Denk aan iemand die vindt dat zijn favoriete team het beste is en alleen de overwinningen onthoudt. Wie vooraf zegt: verliezen ze drie keer, dan heb ik het mis, kijkt eerlijker. Zo schrijf je op wat je vermoeden zou weerleggen.',
            'Denk aan een onderzoeker die na een week zegt dat al zijn ideeën goed waren. Dan heeft hij waarschijnlijk niet echt gekeken. Een eerlijke proef laat iets sneuvelen, en een lijst afgeschoten ideeën is een goed teken.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben data genoeg, we weten alleen niet wat het zegt.” Meestal betekent dat: niemand heeft eerst een vraag gesteld.',
      recall: [
        {
          q: 'Een lijn maakt maar 58% van wat hij zou kunnen maken: hij staat vaak stil, draait te langzaam en maakt afkeur. Een collega verdeelt dat verlies in storingen, machineproblemen en omstellen. Wat klopt er niet aan die verdeling?',
          options: [
            'De groepen staan niet op volgorde van grootte, met het grootste verlies bovenaan',
            'Storingen en machineproblemen overlappen, en snelheid en kwaliteit ontbreken',
            'Bij de groepen staat nog niet wie van de klant er data over levert, en wanneer',
            'Omstellen hoort bij de groep storingen, want ook dan staat de machine stil',
          ],
          answer: 'Storingen en machineproblemen overlappen, en snelheid en kwaliteit ontbreken',
          why: 'Een storing is vaak ook een machineprobleem, dus die tel je dubbel. Voor te langzaam draaien en afkeur is juist geen groep. Zo weet je niet waar het meeste verlies zit. De volgorde, en wie van de klant de data levert, bepaal je pas als de groepen kloppen.',
        },
        {
          q: 'Lijn 5 haalt 62% OEE en verliest dus 38 punten: 14 door storingen, 10 door langzaam draaien, 9 door omstellen en 5 door afkeur. Je pakt de twee grootste aan. Hoeveel procent van het verlies is dat ongeveer?',
          options: [
            '24%',
            '39%',
            '63%',
            '87%',
          ],
          answer: '63%',
          why: 'De twee grootste zijn storingen en langzaam draaien: 14 + 10 = 24 punten. 24 / 38 is ongeveer 63% van het verlies. Deel door het totale verlies, niet door 100 of door de 62% OEE.',
        },
        {
          q: 'Een teamlid vermoedde dat een lijn vooral stilstaat door wachten op materiaal. Dat blijkt 12 procent van de stilstand te zijn. “Zie je wel,” zegt hij. Een collega vindt 12 procent juist weinig. Wat had deze discussie voorkomen?',
          options: [
            'Vooraf opschrijven bij welke uitkomst het vermoeden vervalt',
            'Vooraf de klant vragen welk vermoeden hij het sterkst vindt',
            'Vooraf data over meer weken opvragen, voor een zeker cijfer',
            'Vooraf met de ploegen praten, om het proces echt te kennen',
          ],
          answer: 'Vooraf opschrijven bij welke uitkomst het vermoeden vervalt',
          why: 'Staat er vooraf “onder de 15 procent laten we dit vallen”, dan is 12 procent duidelijk. Nu leest ieder in het cijfer wat hij al dacht: bevestigingsvooroordeel. Meer weken data helpt als je aan het cijfer zelf twijfelt, maar daar gaat de discussie niet over.',
        },
        {
          q: 'Je denkt dat lijn 3 vooral stilstaat omdat er op materiaal wordt gewacht. Je vraagt IT om data. Met welk verzoek weet je het snelst of je gelijk hebt?',
          options: [
            '“Stuur een export van het hele afgelopen jaar, dan missen we straks geen data.”',
            '“Stuur de storingsdata van lijn 3, dan maken we daar zelf een diagnose van.”',
            '“Lijn 3 wacht op materiaal, denken we. Kunnen jullie daar data bij zoeken?”',
            '“Graag vrijdag het stoplog van lijn 3, 8 weken. Is 15% of meer wachten op materiaal?”',
          ],
          answer: '“Graag vrijdag het stoplog van lijn 3, 8 weken. Is 15% of meer wachten op materiaal?”',
          why: 'Een goed verzoek zegt welke data, over welke periode en wanneer je hem nodig hebt. En je weet vooraf wat je vermoeden onderuithaalt: komt minder dan 15% door materiaal, dan zoek je verder. De andere verzoeken zijn te breed, te vaag of sturen het antwoord.',
        },
        {
          q: 'Een klant weet niet waarom zijn lijn zo vaak stilstaat. Na het eerste gesprek vermoed jij dat het vooral door het omstellen komt. Cijfers heb je nog niet. Hoe ga je verder? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Eerst een paar maanden data verzamelen en dan een vermoeden kiezen',
            'Met dit vermoeden nu al kiezen welke cijfers je opvraagt',
            'Het vermoeden aanhouden zodra de klant zegt dat het klopt',
            'Het vermoeden toetsen met cijfers en die laten beslissen',
          ],
          answers: ['Met dit vermoeden nu al kiezen welke cijfers je opvraagt', 'Het vermoeden toetsen met cijfers en die laten beslissen'],
          why: 'Heb je een vermoeden, een hypothese, dan weet je welke cijfers je moet vragen. Zonder vermoeden verzamel je maandenlang alles. Zegt de klant dat het klopt, dan is dat nog geen bewijs: ook hij kan zich vergissen. De cijfers beslissen.',
        },
        {
          q: 'Je hebt een vermoeden waarom een lijn zo vaak stilstaat, en je wilt dat met data controleren. In welke volgorde werk je?',
          kind: 'order',
          items: [
            'Schrijf je vermoeden op',
            'Verdeel het verlies dat je vermoedt in groepen die niet overlappen',
            'Kies de groepen met het meeste verlies',
            'Vraag per groep data op, met een naam en een datum',
          ],
          why: 'Schrijf eerst je vermoeden op (je hypothese). Verdeel dan het verlies in groepen: een vragenboom. Kies de grootste, en vraag pas dan data. Zo krijg je precies wat je nodig hebt en verdrink je niet in cijfers.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant in week één bij een netbeheerder. De vraag: waarom duurt een nieuwe aansluiting voor een bedrijf gemiddeld 18 weken? Je manager vraagt je vrijdag een vragenboom en drie datavragen klaar te hebben. Het hoofd werkvoorbereiding zegt: “Je hoeft geen boom te tekenen, het ligt aan de vergunningen.”',
        ask: 'Hoe ga je om met zijn stelling, en hoe ziet je eerste opzet eruit?',
        model: '“Dat kan heel goed. Dan wil ik de vergunningen als eerste tak uitwerken.” Je boom: de 18 weken splitsen in fasen (aanvraag tot ontwerp, ontwerp tot vergunning, vergunning tot materiaal, uitvoering), MECE en samen 18 weken. Datavraag één: per fase de doorlooptijd van de laatste 100 aansluitingen uit het werkordersysteem, van de data-analist, uiterlijk woensdag. Zijn vermoeden is hypothese nummer één, met wat hem zou weerleggen.',
        rubric: [
          'Neemt zijn stelling op als hypothese zonder hem over te nemen of af te wijzen',
          'Maakt een boom met takken die niet overlappen en samen alles dekken',
          'Formuleert concrete datavragen met bron, periode en datum',
        ],
        pushback: {
          lines: [
            '“Ik zit hier vijftien jaar. Ik zeg je: vergunningen. Een boom tekenen is consultantswerk.”',
            '“En die data uit het systeem klopt toch niet. Daar heb je niks aan.”',
          ],
          model: '“Vijftien jaar ervaring zegt veel, en daarom staat jouw vermoeden bovenaan. Als de data het bevestigt, heb je bewijs dat je naar de directie kunt brengen. Over de kwaliteit van de data: welke velden vertrouw jij wel? Dan begin ik daarmee en check ik tien dossiers met de hand.”',
          rubric: [
            'Erkent zijn ervaring en geeft zijn vermoeden een plek',
            'Laat zien wat bewijs hem zelf oplevert',
            'Gaat op de datazorg in met een concrete check',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe je met een vragenboom en hypotheses in twee weken tot een diagnose komt.',
      terms: [
        {
          term: 'Hypothese',
          def: 'Een vermoeden over de oorzaak dat je met data kunt bevestigen of weerleggen.',
        },
        {
          term: 'Vragenboom',
          def: 'De hoofdvraag opgesplitst in deelvragen, zodat je ziet waar het verlies kan zitten.',
        },
        {
          term: 'MECE',
          def: 'Mutually exclusive, collectively exhaustive: takken zonder overlap die samen alles dekken.',
        },
        {
          term: 'Datavraag',
          def: 'Een verzoek om data: welke, van wie, over welke periode, wanneer, en wat je hypothese zou weerleggen.',
        },
      ],
    },
    {
      id: 'pm.intake.stakeholders',
      gist: 'Breng vier rollen in kaart: sponsor, proceseigenaar, gebruikers en blokkeerders; wie je kan laten stranden staat zelden op het organogram.',
      title: 'Wie beslist, wie kan het stoppen',
      pre: [
        {
          kind: 'best',
          q: 'Een ploegleider maakt voor de workshops geen operators vrij en zegt: “interessant, laten we het in het MT bespreken.” Welke rol past het beste bij wat hij nu doet?',
          options: [
            'Sponsor, want hij beslist over de mensen van zijn ploeg en over wat zij doen',
            'Proceseigenaar, want hij draait het proces met zijn ploeg',
            'Gebruiker, want zijn werk verandert door het project',
            'Blokkeerder, want hij kan het project vertragen zonder nee te zeggen',
          ],
          answer: 'Blokkeerder, want hij kan het project vertragen zonder nee te zeggen',
          close: 'Gebruiker, want zijn werk verandert door het project',
          why: 'Wat hij doet, houdt het project op: dat is het gedrag van een blokkeerder, en weerstand klinkt zelden als “nee”. Gebruiker is ook waar (zijn werk verandert) en past beter als de vraag was wiens dagelijkse werk verandert; één persoon kan twee rollen hebben.',
        },
      ],
      parts: [
        {
          id: 'roles',
          title: 'Vier rollen in een project',
          model: { id: 'pm.intake.stakeholders.roles', after: 1 },
          teach: [
            'Stel, een netbeheerder wil aansluitingen sneller maken. Wie telt mee? Een stakeholder is iedereen die invloed heeft op het project, of er last of baat van heeft. Vier rollen tellen het meest.',
            'Sponsor: eigenaar van budget en resultaat, en kan beslissen. Proceseigenaar: de manager die het proces runt en met de verandering moet leven. Gebruikers: de operators, planners of monteurs van wie het werk verandert. Blokkeerders: iedereen wiens belang, macht of tijd geraakt wordt, vaak IT, de OR (ondernemingsraad, works council) of een ploegleider met twintig dienstjaren. Eén persoon kan twee rollen hebben.',
          ],
          why: [
            'Een project verandert het werk van mensen die er niet om vroegen. Wie dat werk raakt of erover beslist, bepaalt of de verandering blijft hangen, dus je moet ze kennen voor je begint.',
            'Elke rol kan het project op een andere manier laten slagen of vastlopen: via geld, dagelijks werk, gebruik of stilte. Door ze te benoemen zie je wie je mist.',
          ],
          simpler: [
            'Denk aan een verbouwing. De bewoner betaalt, de aannemer bouwt, de buren krijgen het lawaai en de gemeente geeft de vergunning. Wie een rol heeft, kan helpen of vertragen, dus je wilt ze allemaal kennen.',
            'Denk aan een feest: wie betaalt, wie kookt, wie komt en de buren die kunnen klagen. Elk van hen kan het feest laten slagen of verpesten, op een eigen manier. Zo zijn ook de vier rollen in een project.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'map',
          title: 'De stakeholdermap',
          teach: [
            'Een stakeholdermap helpt kiezen hoe je met wie omgaat. Hij heeft twee assen: invloed (kunnen ze het project stoppen of versnellen?) en belang (verandert hun werk?). Het idee wordt aan Aubrey Mendelow toegeschreven.',
            'Hoog op allebei: wekelijks betrekken. Veel invloed, weinig belang: tevreden houden, met korte updates in hun taal. Weinig invloed, veel belang: goed informeren en laten meedoen, zij kennen de details. Weinig op allebei: in de gaten houden.\n\nTeken hem na de intake in een kwartier op papier en werk hem elke maand bij.',
          ],
          why: [
            'Je hebt weinig tijd en aandacht en kunt niet iedereen evenveel geven. Twee vragen, wat iemand kan en hoe zwaar het hem raakt, sorteren mensen snel op wat ze van jou nodig hebben.',
            'Wie veel kan en weinig te winnen heeft, wil niet voor verrassingen komen te staan. Wie veel te winnen heeft en weinig kan, heeft juist uitleg en een stem nodig. Daarom verschilt de aanpak per vak.',
          ],
          simpler: [
            'Denk aan een school. De directeur kan veel bepalen, maar het schoolplein raakt hem weinig. De conciërge bepaalt weinig, maar het plein raakt hem elke dag. Met de eerste praat je kort en vaak bij, met de tweede over de details.',
            'Denk aan een buurtfeest. De gemeente die het kan verbieden krijgt een kort, beleefd bericht. De buren die de muziek horen krijgen de details en mogen meedenken. Mensen aan de andere kant van de stad hoeven niets. De map sorteert mensen op dezelfde manier.',
          ],
          model: { id: 'pm.intake.stakeholders.map', after: 1 },
          example: {
            kind: 'worked',
            text: 'Bij een netbeheerder: een project om de doorlooptijd (lead time, de weken van aanvraag tot werkende aansluiting) van aansluitingen voor kleinzakelijke klanten te verkorten. Sponsor: directeur klantaansluitingen. Proceseigenaar: hoofd werkvoorbereiding (het team dat vergunningen, materiaal en ploegen klaarzet voor een klus). Gebruikers: 12 werkvoorbereiders en 40 monteurs.\n\nInvloedrijk en stil: de IT-eigenaar van het planningssysteem en de regionale teamleiders die de ploegen indelen. Op je map staan de teamleiders hoog op invloed en belang, maar niemand heeft ze uitgenodigd. Je plant in week één drie één-op-ééntjes.\n\nEén teamleider vertelt dat ploegen 30% van de tijd naar storingen worden gehaald. Dat wordt cruciale data.',
          },
          ask: ['r1'],
        },
        {
          id: 'ask',
          title: 'Wie je nog mist',
          teach: [
            'Vraag het gewoon: “Wie beslist of dit doorgaat?”, “Wie kan het tegenhouden, ook zonder het hardop te zeggen?” en “Wie heeft zo’n project al eens meegemaakt?”\n\nOp de tweede vraag krijg je vaak een lachje en een naam. Schrijf die naam op en spreek die persoon deze week nog één op één.',
            'Check vroeg of de OR erbij moet. Volgens de Wet op de ondernemingsraden heeft de OR instemmingsrecht bij een wijziging van de werktijden, zoals ploegenroosters: zonder zijn ja mag het besluit niet doorgaan. Sla je dat over, dan kan een project maanden stilliggen. Vraag het aan HR.',
          ],
          why: [
            'Twijfel over een project blijft vaak onuitgesproken, omdat hardop zeggen voelt als aanvallen. Een directe vraag naar wie het kan tegenhouden maakt een naam noemen tot een antwoord, niet tot een klacht.',
            'Een besluit zonder het ja van de OR kan worden teruggedraaid, en dat blijkt vaak pas als het al is uitgevoerd. Dan begin je opnieuw, met een OR die zich gepasseerd voelt.',
          ],
          simpler: [
            'Denk aan een gastheer die elke gast vraagt: heb je allergieën waar ik rekening mee moet houden? Gasten noemen die zelden uit zichzelf, maar een directe vraag maakt antwoorden makkelijk. Zo werkt ook de vraag wie het project kan tegenhouden.',
            'Denk aan een buurman die moet tekenen voor een nieuwe schutting: zonder zijn handtekening mag het niet. Vraag je pas als de planken er al staan, dan moet alles eraf. Zo gaat het met het ja van de OR.',
          ],
          ask: ['r3'],
        },
        {
          id: 'resist',
          title: 'Weerstand herkennen en bespreken',
          teach: [
            'Weerstand klinkt zelden als “nee”. Het ziet eruit als gemiste afspraken, mensen die niet vrijgemaakt worden, of “interessant, laten we het in het MT bespreken” (het managementteam).',
            'Escaleer niet als eerste stap. Escalatie betekent een vastgelopen punt voorleggen aan iemand hoger die kan beslissen. Ga eerst naar de persoon en vraag: “Hoe zou dit eruit moeten zien om voor jouw team te werken?” Escaleer pas naar de sponsor als een besluit echt vastzit, en zeg het de persoon vooraf.\n\nIn Define, de eerste stap van DMAIC, maak je de kaart; tot Control, de laatste, houd je hem bij.',
          ],
          why: [
            'Wie nee zegt, krijgt ruzie en verliest iets. Wie “interessant” zegt of geen tijd heeft, houdt de vrede en houdt het project tegen zonder dat iemand schuld heeft.',
            'Wie over zijn hoofd wordt aangegeven, voelt zich overruled en gaat zich verzetten. Door eerst te vragen geef je hem de kans mee te sturen, en dan is escaleren zelden nodig.',
          ],
          simpler: [
            'Denk aan een collega die “laten we het er later over hebben” zegt en niet meer terugkomt. Nee zegt hij nooit, maar er gebeurt ook niets. Zo klinkt weerstand: vriendelijk, uitstellend en moeilijk te pakken.',
            'Denk aan een buurman wiens boom je licht wegneemt. Ga je eerst naar de gemeente, dan voelt hij zich verraden en zet hij zijn hakken in het zand. Vraag je eerst bij een kop koffie wat hij zou accepteren, dan komt er vaak een oplossing. Eerst praten, dan pas hulp zoeken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'blind',
          title: 'Het organogram liegt een beetje',
          teach: [
            'Een bekende valkuil: op de map staan alleen namen uit het organogram (het schema van wie onder wie valt). De echte macht zit vaak bij een planner die iedereen om raad vraagt, of bij de vakbondsman.',
            'Experts verschillen over of je de map aan de klant laat zien. Velen houden een neutrale versie voor het team en hun eigen notities privé: “weinig steun” op een slide die iemand ziet, doet schade. Scherpe vraag aan de sponsor: “Wiens steun hebben we nodig die we nog niet hebben?”',
          ],
          why: [
            'Een organogram toont wie formeel boven wie staat, niet wie wie vertrouwt. Mensen vragen raad aan wie het weet en wie ze vertrouwen, en dat is niet altijd de baas.',
            'Een oordeel over mensen op papier kan ze bereiken, en dan is het vertrouwen weg. Met een neutrale versie kun je werken zonder dat iemand zich als obstakel gelabeld voelt.',
          ],
          simpler: [
            'Denk aan een kantoor waar de printer kapotgaat. Niet de manager lost het op maar de collega die alles weet. Wie een plan wil laten slagen, moet die collega kennen, ook al staat hij niet bovenaan het schema.',
            'Denk aan een notitie over een collega die per ongeluk op het scherm verschijnt. De schade is groter dan wat erin stond. Houd je aantekeningen over mensen voor jezelf en laat het team alleen een neutrale kaart zien.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Interessant, laten we het op de MT-agenda zetten.” Vaak betekent dat: nu niet, en misschien nooit.',
      recall: [
        {
          q: 'Bij een netbeheerder moet het project de doorlooptijd van aansluitingen verkorten. Welke van deze personen is de sponsor?',
          hint: 'Vraag je af wat een sponsor onderscheidt van anderen met een belang bij het project.',
          options: [
            'Het hoofd werkvoorbereiding, dat het proces dagelijks runt en met de verandering moet leven',
            'De werkvoorbereider die het project als eerste aankaartte bij de directie',
            'De teamleider van de monteurs, die er in de praktijk de meeste last van heeft',
            'De directeur klantaansluitingen, die over budget en resultaat gaat en kan beslissen',
          ],
          answer: 'De directeur klantaansluitingen, die over budget en resultaat gaat en kan beslissen',
          why: 'Alleen de directeur kan zeggen: hier is het geld, en we gaan het zo doen. Het hoofd werkvoorbereiding runt het proces elke dag en is de proceseigenaar. Wie er last van heeft of het idee had, heb je ook nodig, maar beslist niet.',
        },
        {
          q: 'Een IT’er beheert het planningssysteem. Hij kan je project flink vertragen, maar aan zijn eigen werk verandert bijna niets. Hoe betrek je hem?',
          options: [
            'Hem wekelijks laten meewerken in de werksessies',
            'Hem tevreden houden met korte updates in zijn eigen taal',
            'Hem uitgebreid informeren en over de details laten meepraten',
            'Hem op afstand volgen en reageren als hij iets vraagt',
          ],
          answer: 'Hem tevreden houden met korte updates in zijn eigen taal',
          why: 'Hij heeft veel invloed maar weinig belang bij het project. Zulke mensen houd je tevreden: kort en in hun eigen taal. Wekelijks meewerken vraag je aan mensen met veel invloed én veel belang, uitgebreid informeren past bij weinig invloed en veel belang.',
        },
        {
          q: 'Een ploegleider maakt steeds geen operators vrij voor de workshops. Wat is je eerste stap?',
          options: [
            'De sponsor vragen of die het belang aan hem wil uitleggen',
            'De workshops korter maken en op een rustige dag zetten',
            'Hem vragen wanneer en hoe het voor zijn ploeg wel past',
            'Met de planner regelen dat er vervangers voor hen zijn',
          ],
          answer: 'Hem vragen wanneer en hoe het voor zijn ploeg wel past',
          why: 'Vaak is er een reden, zoals te weinig mensen of een drukke week. Kortere workshops of vervangers kunnen de oplossing zijn, maar je weet nog niet of het daaraan ligt. Vraag het hem, dan zoek je samen iets wat past. De sponsor komt pas in beeld als jullie er niet uitkomen, en dat vertel je hem dan eerst.',
        },
        {
          q: 'Je maakt een lijst van mensen met invloed op je project. Er staan nu alleen namen uit het organogram op. Je mist nog wie straks voor vertraging kan zorgen. Welke vraag aan je klant levert die namen het snelst op?',
          options: [
            '“Wie kan dit tegenhouden, ook zonder het hardop te zeggen?”',
            '“Wie heeft de hoogste functie in het organogram van deze klant?”',
            '“Wie heeft dit project in het budget goedgekeurd?”',
            '“Wie wil dit project het liefst steunen?”',
          ],
          answer: '“Wie kan dit tegenhouden, ook zonder het hardop te zeggen?”',
          why: 'Wie iets kan tegenhouden, staat vaak niet hoog in het organogram. Het kan een planner zijn, of iemand naar wie de hele ploeg luistert. Je klant weet meestal meteen een naam. De andere vragen leveren namen op die je al hebt, of mensen die al vóór zijn.',
        },
        {
          q: 'Een fabriek gaat haar orders anders plannen. In je project heeft ieder een eigen rol. Welke vraag stel je aan wie?',
          kind: 'match',
          pairs: [
            ['Sponsor', '“Mag het doorgaan als het meer geld kost?”'],
            ['Proceseigenaar', '“Zorg jij dat het blijft werken als ik weg ben?”'],
            ['Gebruikers', '“Waar loop je nu bij het plannen tegenaan?”'],
            ['Blokkeerders', '“Wat raak je kwijt als dit doorgaat?”'],
          ],
          why: 'De sponsor betaalt en beslist. De proceseigenaar runt de planning straks elke dag. Gebruikers doen het werk en weten waar het hapert. Een blokkeerder verliest iets en kan je project stilleggen, dus met hem praat je vroeg. Eén persoon kan twee rollen hebben.',
        },
        {
          q: 'Je project verandert hoe een fabriek zijn werk plant. Je maakt een overzicht van de mensen met invloed op het project. Wie zet je er ook op, al staat hij niet hoog in het organogram? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De directeur van de afdeling die het project betaalt',
            'De planner die collega’s vaak om raad vragen',
            'De stagiair die een maand meeloopt op het project',
            'De vakbondsvertegenwoordiger van de ploeg',
          ],
          answers: ['De planner die collega’s vaak om raad vragen', 'De vakbondsvertegenwoordiger van de ploeg'],
          why: 'Vraagt iedereen de planner om raad, dan luisteren ze ook naar hem als hij het project niets vindt. De vakbondsvertegenwoordiger spreekt namens de ploeg. De directeur staat al hoog in het organogram, en naar een stagiair luisteren weinig mensen.',
        },
      ],
      situation: {
        scene: 'Je zit twee weken in een omstelproject bij een verpakkingsfabriek: de lijnen moeten sneller van product wisselen. De sponsor, de plantmanager, is enthousiast. De manager TD (technische dienst, het onderhoud) is bij beide stuurgroepen (steering group, het maandelijkse overleg waar de sponsor voortgang checkt en beslist) niet komen opdagen en zijn monteurs hebben het “te druk” voor de pilot, de kleine proef op één lijn.',
        ask: 'Wat doe je deze week?',
        model: 'Zoek de manager TD één op één op, niet in de stuurgroep. “Ik zie dat je team onder druk staat en deze pilot kost ze tijd. Hoe zou het eruit moeten zien om voor jou te werken?” Luister naar het echte probleem, bijvoorbeeld een achterstand in storingen of geen inspraak in het ontwerp. Pas als een capaciteitsbesluit vast blijft zitten, vraag je de sponsor om te beslissen, en dat zeg je hem eerst.',
        rubric: [
          'Spreekt de manager TD één op één voordat hij escaleert',
          'Vraagt wat er nodig is om het voor zijn team te laten werken en zoekt de echte reden',
          'Escaleert alleen bij een vastgelopen besluit, en open',
        ],
        pushback: {
          lines: [
            '“Kijk, mijn mensen houden de lijnen draaiende. Jouw pilot is mooi, maar als er een lijn stilvalt, is dat mijn probleem, niet het jouwe.”',
            '“De directeur wil dit, prima. Mij heeft niemand iets gevraagd. Dus reken er niet op dat ik monteurs vrijmaak.”',
          ],
          model: '“Je hebt gelijk, niemand heeft het je gevraagd, en dat was een fout van onze kant. Jij draagt het risico als een lijn stilvalt. Help me dan de pilot zo in te richten dat dat niet gebeurt: welke lijn en welke uren kosten jou het minst? Jouw antwoord neem ik graag mee naar de volgende stuurgroep.”',
          rubric: [
            'Erkent zijn risico en dat hij erbuiten is gelaten',
            'Houdt de pilot en zijn rol erin op tafel',
            'Stelt een concrete manier voor om hem mee te laten ontwerpen',
          ],
        },
      },
      sayIt: 'Leg de projectleider van de klant in 60 seconden uit waarom je de teamleiders wilt spreken vóór de kick-off, het overleg waarmee het project officieel start.',
      terms: [
        {
          term: 'Stakeholder',
          def: 'Iedereen die invloed heeft op het project of er last of baat van heeft.',
        },
        {
          term: 'Sponsor',
          def: 'Eigenaar van budget en resultaat, en kan besluiten nemen.',
        },
        {
          term: 'Proceseigenaar',
          def: 'De manager die het proces dagelijks runt en met de verandering moet leven.',
        },
        {
          term: 'Stakeholdermap',
          def: 'Alle betrokkenen op invloed en belang gezet, om per persoon te bepalen hoe je ze betrekt.',
        },
        {
          term: 'Blokkeerder',
          def: 'Iemand die het project kan vertragen of stoppen, vaak zonder nee te zeggen.',
        },
        {
          term: 'Escalatie',
          def: 'Een vastgelopen besluit voorleggen aan iemand hoger die het kan nemen, open en als laatste stap.',
        },
      ],
    },
    {
      id: 'pm.intake.start',
      gist: 'Doe in de eerste weken twee dingen tegelijk: quick wins die van de mensen komen en een fundament van dataplan, rollen en overlegritme.',
      title: 'De eerste weken',
      pre: [
        {
          q: 'Je bent een week bezig bij een pompenassemblage. Wat bouwt het snelst vertrouwen op bij de operators?',
          options: [
            'Een heldere presentatie van het projectplan en de planning voor de ploegen tegelijk',
            'Een ergernis oplossen die zij zelf noemden, zoals een ontbrekende sleutel',
            'Een kick-off door de plantmanager met de doelen op één slide',
            'De nulmeting en de rollen presenteren aan de teamleiders',
          ],
          answer: 'Een ergernis oplossen die zij zelf noemden, zoals een ontbrekende sleutel',
          why: 'Een operator die al maanden naar een sleutel zoekt, merkt morgen dat er iets verandert. Dan gelooft hij je ook als je met iets groters komt. Een presentatie is nuttig, maar die heeft hij vaker gezien.',
        },
      ],
      parts: [
        {
          id: 'twotracks',
          title: 'Quick wins en fundament',
          model: { id: 'pm.intake.start.twotracks', after: 0 },
          teach: [
            'Begin met twee sporen tegelijk. Een quick win is een kleine, zichtbare verbetering die van de mensen zelf komt: een ontbrekend gereedschap, een printer die elke dienst vastloopt. Het fundament is het langzamere grondwerk: het dataverzamelplan voor de nulmeting (de nulmeting zelf meet je in de fase Measure), duidelijke rollen, een vast overlegritme.',
            'Alleen quick wins wordt een show: zonder nulmeting, het startgetal waar je later tegen vergelijkt, blijft er niets staan en kun je niet laten zien dat het werkte. Alleen fundament, en mensen zien zes weken niks en haken af. Grove verhouding: één of twee quick wins in elk van de eerste vier weken.',
          ],
          why: [
            'Een quick win laat zien dat het project iets doet, een fundament zorgt dat het ook blijft werken. Mensen geloven wat ze zien, maar wat je niet vastlegt, verdwijnt weer.',
            'Zichtbare winst houdt de steun vast zolang het langzame werk nog niets laat zien. Zonder dat grondwerk wijst niemand later aan wat het project heeft veranderd.',
          ],
          simpler: [
            'Denk aan een tuin aanleggen. Een paar bloemen planten laat meteen iets zien. De bodem verbeteren en bewateren duurt langer maar zorgt dat het blijft groeien. Een quick win is de bloem, het fundament de grond.',
            'Denk aan afvallen. Alleen een crashdieet geeft snel resultaat en gaat er daarna weer aan. Een lang plan zonder één zichtbaar succes laat je opgeven. Je wilt allebei: korte winst en een gewoonte die blijft.',
          ],
          ask: ['r0'],
        },
        {
          id: 'kickoff',
          title: 'De kick-off en vertrouwen',
          teach: [
            'De kick-off is het overleg waarmee het project officieel start: doel, scope (wat wel en niet bij het project hoort), rollen, eerste stappen. Houd hem kort, zo’n uur, en laat de sponsor in zijn eigen woorden zeggen waarom het ertoe doet.',
            'Vertrouwen komt daarna, van doen wat je zegt. Schrijf elke toezegging op, hoe klein ook (“ik check dat even bij IT”), en kom er binnen een week op terug, ook als het antwoord “nee, en dit is waarom” is.',
          ],
          why: [
            'De ploeg gelooft de sponsor omdat hij beslist en betaalt. Zegt hij zelf waarom het project ertoe doet, dan is dat sterker dan wat jij erover vertelt. Een kort overleg houdt die boodschap scherp.',
            'Vertrouwen groeit uit een lange rij kleine afspraken die nagekomen zijn. Eén vergeten toezegging is genoeg om het te laten wankelen, omdat de ander niet weet wat je nog meer vergeet.',
          ],
          simpler: [
            'Denk aan het startsein van een wedstrijd. De scheidsrechter zegt kort wat er gaat gebeuren en de aanvoerder zegt waarom het ertoe doet. Dan begint het spel. Een lange toespraak voor de aftrap haalt de spanning eruit.',
            'Denk aan een buurman die beloofde even naar je gootsteen te kijken. Doet hij het, ook als het antwoord “dit kan ik niet” is, dan vertrouw je hem. Een kleine beloofde stap, nagekomen, telt zwaarder dan een grote belofte.',
          ],
          ask: ['r4'],
        },
        {
          id: 'floor',
          title: 'Eerst op de vloer kijken',
          teach: [
            'Zit de eerste twee weken vooral op de vloer of bij de ploegen, niet in de vergaderzaal. Vraag voordat je iets voorstelt. Sta aan de lijn tijdens een omstelling; rij een dag mee met een ploeg monteurs.',
            'Wat je daar ziet, verslaat elk rapport: de operator die 40 meter loopt voor een stuk gereedschap, de planner die drie mensen belt voor één antwoord. Schrijf tijden en aantallen op, niet alleen indrukken. Zo reken je ook uit wat een klein probleem per jaar kost: minuten per dag keer dagen per jaar, gedeeld door 60, zijn uren.',
          ],
          why: [
            'Een rapport laat weg wat mensen vanzelf doen en niet meer zien: omwegen, wachten, noodoplossingen. Op de vloer zie je het gebeuren, en de mensen zien dat je het wilt weten.',
            'Een getal is lastig te negeren, een indruk wel. Tijden en aantallen laten ook zien hoe vaak iets gebeurt, waardoor een klein probleem dat elke dag terugkomt groot wordt.',
          ],
          simpler: [
            'Denk aan een restaurantrecensent die niet de menukaart leest maar in de keuken meeloopt. Hij ziet wat er echt gebeurt en de koks zien dat hij het wil weten. Zo werkt een dag op de vloer.',
            'Denk aan een druppelende kraan. Eén druppel is niets, maar wie de druppels per uur telt, komt al snel op een emmer per week. Een getal laat een klein terugkerend probleem groot zien.',
          ],
          example: {
            kind: 'worked',
            text: 'Week 1 bij een pompenassemblage. Je staat twee dagen aan de lijn en zit één dag bij de planning.\n\nOperators vertellen dat de momentsleutel (een sleutel die bouten met een precieze kracht aandraait) in de middagdienst ontbreekt, wat zo’n 20 minuten per dienst kost. Je kaart het aan bij de teamleider; woensdag ligt er een tweede sleutel van 400 euro. Ondertussen zet je een stoplog van twee weken op voor de nulmeting en spreek je dinsdag 9:00 af als wekelijkse check met de productiemanager.\n\nIn week 3 komen operators uit zichzelf met problemen naar je toe. Dan weet je dat het vertrouwen er is.',
          },
          ask: ['r2'],
        },
        {
          id: 'rhythm',
          title: 'Het overlegritme',
          teach: [
            'Zet het overlegritme vroeg neer: vaste overleggen met een vaste agenda. Een wekelijkse check van 30 minuten met de proceseigenaar (de manager die het proces runt), een korte stand-up met het team (een kwartier, staand: wat is af, wat zit vast), en een maandelijkse stuurgroep: het overleg waar de sponsor de voortgang checkt en besluiten neemt.',
            'Vaste dag, vaste tijd, vaste agenda: voortgang op het doel, wat zit vast, welke besluiten zijn nodig. Zo zie je problemen in week drie, niet in maand vier.',
          ],
          why: [
            'Drie overleggen met drie kringen geven elk een eigen terugkoppeling: korte lijnen voor het team, de manager voor het proces en de sponsor voor besluiten. Zo blijft niets lang onzichtbaar.',
            'Een vaste agenda maakt de eerste tien minuten zinvol, omdat iedereen weet wat er komt. Een vast moment voorkomt dat het verschuift als het druk wordt, en een probleem blijft dan klein.',
          ],
          simpler: [
            'Denk aan een gezin met drie vaste momenten: ontbijt voor wat er vandaag komt, de weekplanning op zondag en een maandelijks gesprek over geld. Elk moment heeft een eigen onderwerp. Zo zie je kleine dingen snel, en grote besluiten komen niet uit de lucht vallen.',
            'Denk aan de onderhoudsbeurt van je auto: vast moment, vaste lijst. Je ziet een slijtende band in week drie, niet nadat hij knalt. Een vaste agenda in een project doet hetzelfde met kleine problemen.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'resist',
          title: 'Weerstand in de eerste weken',
          teach: [
            'Weerstand in week 1 tot 4 klinkt als “dit hebben we in 2019 ook geprobeerd” of “jij kent ons proces niet”. Allebei vaak waar. Antwoord: “Klopt, ik ken het niet zoals jij. Wat ging er in 2019 mis?” Die geschiedenis vertelt je wat je moet vermijden.',
            'Een bekende valkuil: de consultant jaagt zoveel quick wins na dat de nulmeting nooit gemeten wordt. Scherpe check in week 4: “Weten we het startgetal al?”',
          ],
          why: [
            'Wie al eens heeft meegemaakt dat zo’n project op niets uitliep, test jou eerst. Geef je hem gelijk en vraag je door, dan is hij een bron van lessen in plaats van een tegenstander.',
            'Quick wins geven applaus en een nulmeting niet, dus de aantrekkingskracht is groot. Maar zonder startgetal kun je later niet laten zien wat het project opleverde.',
          ],
          simpler: [
            'Denk aan een nieuwe buurman die hoort dat hier eerder een speeltuin is geplaatst en na een jaar weer weggehaald. Zeg je dat hij gelijk heeft en vraag je wat er misging, dan krijg je een les. Verdedig je je plan, dan krijg je een tegenstander.',
            'Denk aan iemand die afvalt maar nooit zijn startgewicht heeft genoteerd. Na drie maanden voelt het beter, maar niemand kan bewijzen hoeveel. Zo gaat het met quick wins zonder startgetal.',
          ],
          ask: ['r1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Leuk dat je er bent. Eens kijken of je er over drie maanden nog bent.”',
      recall: [
        {
          q: 'Een consultant heeft in vier weken drie snelle verbeteringen doorgevoerd, en de sponsor is blij. Er is alleen nog niets gemeten, geen taakverdeling gemaakt en geen vast overleg. Wat is het risico?',
          options: [
            'De verbeteringen worden duurder dan de sponsor verwacht, omdat er later dubbel werk nodig is',
            'De operators haken af omdat ze wekenlang niets zien gebeuren in het project',
            'Het resultaat blijft niet staan en niemand kan later laten zien dat het werkte',
            'De sponsor wil dan geen metingen en afspraken meer, want hij ziet al resultaat',
          ],
          answer: 'Het resultaat blijft niet staan en niemand kan later laten zien dat het werkte',
          why: 'Zonder meting kun je niet bewijzen dat het beter ging. En als niemand het bijhoudt, gaat iedereen na een paar weken weer op de oude manier werken. Operators haken juist af als je alleen meet en vergadert en zij niets zien verbeteren.',
        },
        {
          q: 'Een operator zegt: “Dit hebben we in 2019 ook geprobeerd en het mislukte.” Wat is het beste antwoord?',
          options: [
            '“Deze keer is het anders: we hebben nu een sponsor en een kick-off.”',
            '“Dat was voor mijn tijd, dus daar kan ik weinig over zeggen.”',
            '“Laten we vooral naar de toekomst kijken en niet terug in de tijd.”',
            '“Klopt, ik ken het niet zoals jij. Wat ging er in 2019 mis?”',
          ],
          answer: '“Klopt, ik ken het niet zoals jij. Wat ging er in 2019 mis?”',
          why: 'Hij was erbij en jij niet, dus hij weet waarom het toen misging. Misschien kun je dezelfde fout voorkomen. Zeg je dat het nu anders is, dan denkt hij: dat zeiden ze in 2019 ook.',
        },
        {
          q: 'De labelprinter in de nachtdienst loopt vast en dat kost 18 minuten per dienst; de andere twee diensten hebben een goede. De lijn draait 5 dagen per week, 40 werkweken per jaar. Hoeveel uur per jaar gaat verloren?',
          options: [
            '84 uur',
            '180 uur',
            '60 uur',
            '3.600 uur',
          ],
          answer: '60 uur',
          why: '18 minuten × 5 dagen × 40 weken = 3.600 minuten; gedeeld door 60 is 60 uur per jaar. Alleen de nachtdienst verliest de tijd, en je rekent met de 5 werkdagen.',
        },
        {
          q: 'De wekelijkse check met de proceseigenaar loopt uit en niemand weet meer waarom hij er is. Wat repareer je eerst?',
          options: [
            'Een vaste dag en tijd met een vaste agenda: voortgang, wat zit vast, welke besluiten nodig',
            'Het aantal deelnemers verhogen zodat er meer meningen zijn en niemand zich buitengesloten voelt',
            'Een nieuw slidedeck per week zodat het er professioneel uitziet voor de sponsor',
            'Het overleg laten vervallen in weken zonder probleem, zodat het niet vervelend wordt',
          ],
          answer: 'Een vaste dag en tijd met een vaste agenda: voortgang, wat zit vast, welke besluiten nodig',
          why: 'Met een vaste tijd en agenda hoort hij elke week wat er vastzit, en kun je iets doen voor het groot wordt. Sla je rustige weken over, dan hoor je problemen pas laat. Meer mensen of slides maken het overleg langer, niet duidelijker.',
        },
        {
          q: 'Je werkt twee weken bij een nieuwe klant. Een operator vraagt of er een extra lamp bij zijn machine kan, en jij belooft het na te vragen. Hoe win je zijn vertrouwen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het bewaren voor je eerste presentatie aan de klant',
            'Het meteen opschrijven, ook al is het iets kleins',
            'Erop terugkomen zodra hij er zelf naar vraagt',
            'Binnen een week terugkomen, ook als het antwoord nee is',
          ],
          answers: ['Het meteen opschrijven, ook al is het iets kleins', 'Binnen een week terugkomen, ook als het antwoord nee is'],
          why: 'Schrijf je het op, dan vergeet je het niet. En kom je terug met “het lukt niet, want er is geen geld”, dan weet hij dat je het echt hebt gevraagd. Hoort hij niets, of moet hij er zelf achteraan, dan vraagt hij je nooit meer iets.',
        },
        {
          q: 'Je start een project en plant drie vaste overleggen: met de proceseigenaar, met je team en met de sponsor. Je legt je team uit waar elk overleg voor is. Wat hoort bij elkaar?',
          kind: 'match',
          pairs: [
            ['Wekelijkse check', 'Dertig minuten met de proceseigenaar'],
            ['Stand-up', 'Een kwartier staand: wat is af, wat zit vast'],
            ['Stuurgroep', 'Maandelijks: de sponsor checkt voortgang en besluit'],
          ],
          why: 'De proceseigenaar wil weten hoe het met zijn proces gaat, het team wat er vandaag in de weg zit en de sponsor wat hij moet besluiten. Doe je dat in één overleg, dan zit iedereen er een deel van de tijd voor niets bij.',
        },
      ],
      situation: {
        scene: 'Je zit in week 2 op een regionale vestiging van een netbeheerder. De monteurs zijn vriendelijk maar zeggen weinig. Een senior monteur zegt, bijna terloops, dat de voorraadlijst van de bus (de vaste set onderdelen die elke bus hoort mee te hebben) al een jaar niet is bijgewerkt, dus ze rijden vaak terug naar het magazijn.',
        ask: 'Wat doe je hiermee?',
        model: 'Zie het als quick win én als datapunt. “Hoe vaak gebeurt dat per week? Wie zou die lijst kunnen bijwerken?” Zorg dan dat het binnen een paar dagen geregeld is, geef hem er openlijk de credits voor, en noteer de extra ritten als mogelijke meting voor het hoofddoel.',
        rubric: [
          'Vraagt door om het concreet te maken: hoe vaak, wie kan het oplossen',
          'Zorgt dat het snel geregeld is en geeft de monteur de credits',
          'Koppelt het terug aan de nulmeting of het hoofddoel',
        ],
        pushback: {
          lines: [
            '“De voorraadlijst van de bus? Daar ben je niet voor hier. Hou je bij het planningsproject.”',
            '“En eerlijk, de mannen klagen over alles. Als we elke opmerking najagen, komt er niks af.”',
          ],
          model: '“Klopt, het staat niet in de scope. Maar ritjes terug naar het magazijn kosten geplande uren, en dat is wel mijn project. Ik check het even: ik vraag drie monteurs om deze week hun ritjes naar het magazijn bij te houden. Is het klein, dan laat ik het los. Is het groot, dan beslis jij.”',
          rubric: [
            'Erkent de scope en zijn zorg',
            'Koppelt de opmerking aan het doel van het project zelf',
            'Stelt een kleine, snelle check voor en laat het besluit bij hem',
          ],
        },
      },
      sayIt: 'Leg de proceseigenaar in 60 seconden uit waarom je je eerste twee weken vooral op de vloer doorbrengt.',
      terms: [
        {
          term: 'Quick win',
          def: 'Een kleine, zichtbare verbetering die de mensen zelf aandroegen, binnen een paar dagen geregeld.',
        },
        {
          term: 'Fundament',
          def: 'Het langzamere grondwerk: dataplan voor de nulmeting, rollen en ritme, zodat resultaten blijven.',
        },
        {
          term: 'Kick-off',
          def: 'Het overleg waarmee het project officieel start: doel, scope, rollen en eerste stappen.',
        },
        {
          term: 'Stuurgroep',
          def: 'Het vaste overleg, vaak maandelijks, waar de sponsor de voortgang checkt en besluiten neemt.',
        },
        {
          term: 'Overlegritme',
          def: 'Vaste overleggen met een vaste agenda, wekelijks met de eigenaar en maandelijks met de sponsor.',
        },
      ],
    },
    {
      id: 'pm.intake.contracting',
      gist: 'Contracteren is meer dan tekenen: beide kanten zeggen wat ze willen en wat ze inbrengen, want de klant is eigenaar van de verandering.',
      title: 'Afspraken met de sponsor',
      pre: [
        {
          q: '“Mijn mensen zitten vol, doe jij het werk maar,” zegt de productiemanager. Jij weet hoe je zo’n verandering aanpakt. Hij is de baas van de mensen die straks anders moeten werken. Hoe is de verantwoordelijkheid voor de verandering het best verdeeld?',
          options: [
            'Klant en consultant elk voor de helft, ieder met een eigen deel',
            'Vooral de klant, want het is zijn organisatie',
            'Vooral de consultant, want die wordt betaald om het op te lossen',
            'De stuurgroep, want die beslist over het project',
          ],
          answer: 'Klant en consultant elk voor de helft, ieder met een eigen deel',
          why: 'Jij bent verantwoordelijk voor goed advies en je eigen werk, hij voor wat er bij zijn mensen verandert. Adviseur Peter Block noemt dat vijftig-vijftig. Doet één kant alles, dan zakt het in zodra jij weg bent, of komt het nooit van de grond.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'Contracteren is meer dan tekenen',
          teach: [
            'Contracteren (contracting) is meer dan de offerte tekenen. Peter Block (Flawless Consulting, eerste druk 1981) bedoelt ermee: samen afspreken wat jullie gaan doen, wat ieder inbrengt en hoe jullie samenwerken. Dat gaat over de inhoud én over de relatie.',
            'Het gebeurt in een gesprek met de sponsor, niet alleen op papier. Dat contractgesprek (contracting meeting) houd je bij de start, maar je komt er later steeds op terug.',
          ],
          why: [
            'Een papieren contract legt vast wat er geleverd wordt, maar niet wat ieder doet als het lastig wordt. Dat zit in de relatie, en die bouw je door erover te praten.',
            'Omstandigheden veranderen, mensen wisselen, doelen schuiven. Een afspraak die je één keer maakt is dan snel achterhaald, dus de gesprekken gaan door zolang het project loopt.',
          ],
          simpler: [
            'Denk aan samenwonen. Op papier staat wat je wettelijk afspreekt, maar wie de afwas doet en hoe je met ruzie omgaat, bespreek je in een gesprek. Zo is ook een contract met een klant meer dan het papier.',
            'Denk aan een routebeschrijving die je onderweg bijstelt als een weg afgesloten blijkt. Je spreekt bij de start af waar je heen gaat, en je blijft overleggen als het landschap verandert.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wants',
          title: 'Wensen en aanbod',
          model: { id: 'pm.intake.contracting.wants', after: 1 },
          teach: [
            'De kern is wensen en aanbod (wants and offers). Jij zegt wat je van de klant nodig hebt: “Twee operators vier uur per week, toegang tot de stopdata, en een uur per twee weken met jou.” En wat je biedt: “Een diagnose in vier weken, en elke vrijdag een update van een halve pagina.”',
            'Daarna vraag je de sponsor hetzelfde: “Wat wil jij van mij? Hoe wil je dat ik met je samenwerk?” Zo wordt het geen bestelling maar een afspraak. Maak je wensen concreet in uren van de klant: mensen keer uren per week keer weken, plus losse bijeenkomsten.',
          ],
          why: [
            'Een klant die alleen een bestelling plaatst, voelt zich geen eigenaar van het resultaat. Als jullie allebei zeggen wat je nodig hebt en biedt, ligt er een afspraak waar beide kanten achter staan.',
            'Alleen jouw wensen klinken als eisen. Vraag je ook wat hij wil, dan hangen jullie van elkaar af, en mensen houden zich eerder aan een afspraak waar ze zelf aan meebouwden.',
          ],
          simpler: [
            'Denk aan twee mensen die samen verhuizen. De een zegt: ik draag de dozen en jij rijdt de bus. Dat is een afspraak. Zegt er één: jij doet alles, dan is het een bestelling.',
            'Denk aan een eerste afspraak met een nieuwe sportmaat. Je zegt wat je van hem verwacht, maar vraagt ook: wat wil jij van mij? Zo ontstaat een routine waar beiden zich aan houden, geen eenzijdig schema.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'half',
          title: 'Vijftig-vijftig verantwoordelijk',
          teach: [
            'Block stelt dat de verantwoordelijkheid vijftig-vijftig is: de klant is eigenaar van zijn organisatie en de verandering, de consultant van zijn deel van het werk. Neemt een consultant alles op zich, dan verandert er niks als hij weggaat.',
            'Zeg het ook hardop: “Ik kan analyseren en begeleiden, maar de verandering maken jouw mensen. Daarom vraag ik om hun tijd.” Een sponsor die dat niet wil, zegt iets belangrijks over het project.',
          ],
          why: [
            'Verandering blijft alleen staan als de mensen die er elke dag mee werken haar zelf dragen. Een consultant is tijdelijk, dus wat hij alleen doet, valt weg zodra hij vertrekt.',
            'Tijd van mensen is wat een klant echt kost. Wie dat niet wil geven, zegt dat dit project niet zo belangrijk is, en dat weet je liever in week één dan in week zes.',
          ],
          simpler: [
            'Denk aan een personal trainer. Hij kan je schema schrijven en aanwijzingen geven, maar hij kan de oefeningen niet voor je doen. Zodra hij weg is, blijft alleen over wat jij zelf deed.',
            'Denk aan iemand die zegt dat het huis opgeruimd moet worden, maar niet wil helpen. Dan is het vooral jouw wens, niet zijn probleem. Weigert een sponsor tijd van zijn mensen, dan zegt dat hoe belangrijk hij het project echt vindt.',
          ],
          example: {
            kind: 'faded',
            text: 'Je start bij een zuivelfabriek een project om de omsteltijd op de afvullijn te verkorten. In het voorstel staat: “De klant stelt een kernteam beschikbaar.” In het eerste gesprek zegt de productiemanager: “Mijn mensen zitten vol, dus doe jij het voorwerk maar, dan kijken zij er aan het eind naar.” Je hebt acht weken.',
            ask: 'Welke wensen en welk aanbod breng je in, en wat zeg je over zijn voorstel?',
            reveal: 'Benoem eerst wat er gebeurt: “Als ik het voorwerk alleen doe, krijg je een rapport over jullie omstellingen, geschreven door iemand die er nooit één gedaan heeft.” Dan je wensen, concreet: 2 operators × 4 uur per week × 8 weken = 64 uur, plus de ploegleider bij drie workshops.\n\nJe aanbod: “Ik plan alles rond de omstellingen die er toch al zijn, dus geen extra stilstand, en elke vrijdag een halve pagina update.” En vraag: “Wat heb jij van mij nodig om die uren vrij te maken?” Lukt het echt niet, hercontracteer dan: kleinere scope of later beginnen.',
          },
          ask: ['r3'],
        },
        {
          id: 'hard',
          title: 'Lastige dingen vooraf, en hercontracteren',
          teach: [
            'Bespreek ook de lastige dingen vooraf: wat doen we als een afspraak niet nagekomen wordt? Wie mag ik bellen als ik vastloop? Hoe wil je slecht nieuws horen? Dat voelt ongemakkelijk in week één, maar in week zes is het te laat.',
            'Veranderen de omstandigheden, dan is hercontracteren (recontracting) normaal: de afspraken opnieuw maken. “We spraken twee operators af; het zijn er nul geworden. Laten we kijken wat dat betekent voor het doel en de datum.”',
          ],
          why: [
            'In week zes is er al gedoe en dan voelt elke vraag als een verwijt. Vooraf is er nog goede wil, dus dan kun je zakelijk afspreken wat er bij een probleem gebeurt.',
            'Een afspraak die niet meer klopt maar blijft staan, geeft verstopte irritatie. Opnieuw afspreken maakt het probleem bespreekbaar en voorkomt dat doel en datum stilletjes onhaalbaar worden.',
          ],
          simpler: [
            'Denk aan twee huisgenoten die bij het intrekken afspreken wat er gebeurt als iemand de huur te laat betaalt. Op dag één is dat makkelijk, op de dag dat het gebeurt veel lastiger. Praat dus vooraf over wat ongemakkelijk kan worden.',
            'Denk aan een reisplan waarin de trein uitvalt. Je blijft niet het oude schema volgen, je spreekt een nieuwe route af. Hercontracteren is dat: de afspraken aanpassen aan wat er echt gebeurt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'limits',
          title: 'Wie contracteert, en de spijtvraag',
          teach: [
            'Waar experts het over oneens zijn: in grote bureaus regelt een partner (de hoogste adviseur van het bureau) het contract, en een junior “doet alleen het werk”. Block zou zeggen dat elke consultant met zijn eigen aanspreekpunt contracteert, ook binnen een groter contract.',
            'Een tussenweg: bespreek je wensen en aanbod met je eigen manager en met je dagelijkse contactpersoon. Scherpe vraag aan het eind van het contractgesprek: “Wat zou ervoor zorgen dat je over drie maanden spijt hebt van deze afspraak?”',
          ],
          why: [
            'De partner kent de sponsor, de junior kent het werk en de mensen. Als alleen de partner afspreekt, weet niemand die het doet wat er is toegezegd en voelt hij zich er niet aan gebonden.',
            'Een vraag naar spijt brengt een stille zorg naar boven die niemand bij het tekenen zou noemen. Dan kun je hem nu bespreken in plaats van in maand drie.',
          ],
          simpler: [
            'Denk aan een verkoper die iets belooft dat de monteur moet waarmaken. Weet de monteur van niets, dan voelt hij zich niet gebonden. Wie het werk doet, moet de afspraak zelf hebben gemaakt of haar tenminste kennen.',
            'Denk aan de vraag bij het sluiten van een koop: wat zou ervoor zorgen dat je over een jaar spijt hebt? Dan komt de aarzeling die niemand zei boven tafel, zolang je er nog iets aan kunt doen.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Jullie zijn de experts, dus zeg het maar.” Klinkt als vertrouwen, maar betekent vaak: wij doen niet mee.',
      recall: [
        {
          q: 'Je maakt met de sponsor afspraken over een project. Je hebt gezegd wat je nodig hebt (twee operators, vier uur per week) en wat je levert (een diagnose in vier weken). Wat doe je daarna?',
          options: [
            'De afspraken laten tekenen en het contract versturen',
            'Vragen wat hij van jou wil en hoe hij wil samenwerken',
            'Het hierbij laten en je aanbod in het voorstel zetten',
            'Je wensen beperken tot wat hij zeker zal toezeggen',
          ],
          answer: 'Vragen wat hij van jou wil en hoe hij wil samenwerken',
          why: 'Een goede afspraak gaat twee kanten op: ook de sponsor zegt wat hij van jou verwacht. Adviseur Peter Block noemt dat contracteren. Sla je dit over, dan is het een bestelling en geen afspraak.',
        },
        {
          q: 'Je vraagt 3 operators voor 3 uur per week, 10 weken lang, plus de ploegleider bij 4 workshops van elk 2 uur. Zelf ben je er 6 uur per week mee bezig. Hoeveel uur van de mensen van de klant vraag je in totaal?',
          options: [
            '158 uur',
            '90 uur',
            '38 uur',
            '98 uur',
          ],
          answer: '98 uur',
          why: '3 operators × 3 uur × 10 weken = 90 uur, plus 4 workshops × 2 uur = 8 uur voor de ploegleider: 98 uur. Jouw eigen 6 uur per week zijn geen uren van de klant.',
        },
        {
          q: 'Je had twee operators afgesproken, maar na week 3 zijn het er nul. De sponsor zegt dat het project gewoon moet doorgaan. Wat doe je?',
          options: [
            'De analyse zelf doen, zonder operators, en niets zeggen',
            'Wachten tot de stuurgroep van volgende maand en het daar bespreken',
            'De einddatum laten staan en hem erop wijzen dat de afspraak over de operators van hem kwam',
            'Hercontracteren: bespreken wat nul operators voor doel en datum betekent',
          ],
          answer: 'Hercontracteren: bespreken wat nul operators voor doel en datum betekent',
          why: 'Zonder operators komt de diagnose niet op tijd af, dus de oude afspraak klopt niet meer. Laat de sponsor kiezen: weer mensen vrijmaken, minder uitzoeken of later klaar zijn. Wijs je hem alleen op zijn fout, dan heb je nog steeds niemand.',
        },
        {
          q: 'Een collega-consultant zegt: “Ik neem het gewoon helemaal op me, dan hoeft de klant niets te doen.” Welk risico noem je?',
          options: [
            'Wat alleen de consultant verandert, verdwijnt als hij weggaat',
            'De consultant raakt zijn onafhankelijkheid kwijt en kan de sponsor niet meer tegenspreken',
            'De consultant draagt dan juridisch de volledige aansprakelijkheid',
            'Het project duurt langer omdat de consultant alles zelf moet doen',
          ],
          answer: 'Wat alleen de consultant verandert, verdwijnt als hij weggaat',
          why: 'De mensen van de klant hebben het dan niet zelf gedaan. Ze weten niet goed waarom het anders moet en wie het bijhoudt. Is de consultant weg, dan gaan ze terug naar hoe het was. Daarom doet de klant altijd een deel van het werk zelf.',
        },
        {
          q: 'Bij de start van een project ga je met de sponsor “contracteren”, zoals adviseur Peter Block dat noemt. Wat doe je in dat gesprek? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je laat de sponsor je offerte tekenen',
            'Je spreekt af wat jullie gaan doen en wat ieder inbrengt',
            'Je legt het eenmalig vast en komt er niet op terug',
            'Je spreekt af hoe jullie gaan samenwerken',
          ],
          answers: ['Je spreekt af wat jullie gaan doen en wat ieder inbrengt', 'Je spreekt af hoe jullie gaan samenwerken'],
          why: 'Contracteren gaat over het werk én over de samenwerking, en je komt er later op terug als er iets verandert. Een offerte met een handtekening regelt de prijs, niet hoe jullie met elkaar omgaan.',
        },
        {
          q: 'Je bent junior bij een groot adviesbureau. Een partner, een van de eigenaren, heeft een project verkocht dat jij gaat doen. Hoe zorg je voor goede afspraken met de klant over jouw werk? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je maakt ze zelf met de persoon bij de klant met wie je gaat werken',
            'Je regelt als junior het hele contract met de klant, ook de prijs',
            'Kun je dat niet zelf, dan bespreek je ze met je manager én die persoon',
            'Je laat het aan de partner over; jij hoeft er niets van te weten',
          ],
          answers: [
            'Je maakt ze zelf met de persoon bij de klant met wie je gaat werken',
            'Kun je dat niet zelf, dan bespreek je ze met je manager én die persoon',
          ],
          why: 'Wie zelf zegt wat hij nodig heeft en wat hij levert, voelt zich ook aan die afspraak gebonden. Zo ziet adviseur Peter Block het. In een groot bureau kan dat niet altijd, en dan loopt het via je manager. De prijs en het contract zijn voor de partner.',
        },
      ],
      practice: [
        {
          q: 'Je spreekt met de sponsor af hoe jullie samen een project gaan doen. Je begint met wat jij van hem nodig hebt. Zet de stappen van dat gesprek in de goede volgorde.',
          kind: 'order',
          items: [
            'Zeg wat je van de klant nodig hebt',
            'Zeg wat jij daarvoor teruggeeft',
            'Vraag wat de sponsor daarnaast nog van jou wil',
            'Bespreek wat er gebeurt als iemand zich niet aan deze afspraken houdt',
          ],
          why: 'Leg je eerst je eigen vraag en aanbod neer, dan heeft de sponsor iets om op te reageren. Daarna is hij aan de beurt, want een afspraak komt van twee kanten. Pas als alles op tafel ligt, kun je bespreken wat er gebeurt als het misgaat.',
        },
      ],
      situation: {
        scene: 'Je bent net begonnen als junior Lean-consultant bij een pompenfabriek. Je eerste afspraak met de sponsor, de operations director, duurt een half uur. Hij zegt: “Mooi dat je er bent. Ik ben druk, dus mail me als het klaar is.”',
        ask: 'Wat bespreek je in dat half uur?',
        model: '“Dank je. Ik wil het kort houden en drie dingen afspreken. Wat ik nodig heb: een half uur per twee weken met jou, en dat de teamleiders tijd krijgen. Wat ik bied: elke vrijdag vijf regels over voortgang en wat vastzit. En wat wil jij van mij? Hoe wil je slecht nieuws horen?” Sluit af met: “Mag ik je bellen als iets een besluit van jou nodig heeft?”',
        rubric: [
          'Brengt concrete wensen in, inclusief zijn tijd en die van zijn mensen',
          'Biedt iets concreets terug dat bij zijn drukte past',
          'Vraagt naar zijn wensen en spreekt af hoe slecht nieuws loopt',
        ],
        pushback: {
          lines: [
            '“Een half uur per twee weken? Ik heb je ingehuurd zodat ik er geen tijd aan hoef te besteden.”',
            '“De teamleiders zitten vol. Werk maar met wat je hebt.”',
          ],
          model: '“Ik snap het, en ik ga zuinig met je tijd om. Het half uur is er voor besluiten die alleen jij kunt nemen; zonder dat blijft het liggen en betaal je mij om te wachten. Voor de teamleiders: wat als ik één uur per week vraag, rond hun vaste overleg? Dan kijken we na vier weken of het genoeg is.”',
          rubric: ['Erkent zijn drukte', 'Legt uit wat zijn tijd hem zelf oplevert', 'Stelt een kleinere, concrete vraag voor met een evaluatiemoment'],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit wat contracteren volgens Block is en waarom je ook je eigen wensen uitspreekt.',
      terms: [
        {
          term: 'Contracteren',
          def: 'Samen afspreken wat je gaat doen, wat ieder inbrengt en hoe je samenwerkt; inhoud én relatie.',
        },
        {
          term: 'Wensen en aanbod',
          def: 'Wat jij van de klant nodig hebt en wat je biedt, en hetzelfde van zijn kant.',
        },
        {
          term: 'Vijftig-vijftig',
          def: 'Block: klant en consultant zijn elk voor de helft verantwoordelijk voor het slagen van de opdracht.',
        },
        {
          term: 'Hercontracteren',
          def: 'De afspraken opnieuw maken als de omstandigheden veranderen.',
        },
      ],
    },
    {
      id: 'pm.intake.coalition',
      gist: 'Een sponsor alleen is te weinig: bouw een coalitie met macht, vakkennis en vertrouwen op de vloer, en betrek de OR op tijd.',
      title: 'Een coalitie bouwen',
      pre: [
        {
          q: 'Een project verandert de roosterregeling in een Nederlandse fabriek met 200 mensen. De cao regelt de roosters niet. Wat moet er volgens de wet gebeuren?',
          options: [
            'Niets: roosters zijn een zaak van de werkgever',
            'De ondernemingsraad moet instemmen met de wijziging',
            'De vakbond moet de nieuwe roosters mede ondertekenen',
            'De medewerkers moeten per persoon akkoord geven',
          ],
          answer: 'De ondernemingsraad moet instemmen met de wijziging',
          why: 'Een wijziging van werk- en rusttijden valt onder het instemmingsrecht van de ondernemingsraad (WOR art. 27), tenzij de cao het al regelt. Sla je dat over, dan kan een project maanden stilliggen.',
        },
      ],
      parts: [
        {
          id: 'core',
          title: 'Een sponsor is niet genoeg',
          model: { id: 'pm.intake.coalition.core', after: 1 },
          teach: [
            'Een sponsor alleen is te weinig voor een verandering die meerdere afdelingen raakt. John Kotter (Leading Change, 1996) maakt het vormen van een coalitie (guiding coalition) de tweede van zijn acht stappen: een kleine groep met genoeg positie, kennis en geloofwaardigheid om de verandering te dragen.',
            'In een fabriek is dat bijvoorbeeld de plantmanager, de manager TD (technische dienst), een gerespecteerde ploegleider en iemand van planning. Samen dekken ze macht, vakkennis en de vloer.',
          ],
          why: [
            'Een sponsor kan beslissen, maar niet overal tegelijk zijn. Een verandering gaat over het werk van veel afdelingen, dus er zijn mensen nodig die in elke kring gehoord worden en doorgeven wat er echt speelt.',
            'Elk type invloed werkt op een ander publiek: macht zorgt dat er besloten wordt, vakkennis dat het klopt, de vloer dat mensen het volgen. Mist er één, dan blijft dat deel van de organisatie achter.',
          ],
          simpler: [
            'Denk aan een buurtactie voor een zebrapad. Eén wethouder is te weinig. Je hebt iemand met invloed nodig, iemand die het verkeer kent en een buurtbewoner die de rest meekrijgt. Samen kunnen ze het dragen.',
            'Denk aan een bouwteam: de opdrachtgever beslist, de constructeur weet wat kan, de uitvoerder kent de bouwplaats. Valt er één weg, dan loopt het mis. Een coalitie dekt zo de drie kanten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'informal',
          title: 'Het informele netwerk',
          model: { id: 'pm.intake.coalition.informal', after: 1 },
          teach: [
            'Kijk verder dan het organogram. Er is ook een informeel netwerk (informal network): wie bij wie om raad gaat, wie elkaar vertrouwt en wiens mening de ploeg volgt. Vraag op de vloer: “Bij wie ga je langs als iets echt niet werkt?” Dezelfde twee of drie namen komen steeds terug.',
            'Die mensen haal je er vroeg bij. Een operator met twintig dienstjaren die meedenkt, overtuigt zijn collega’s sneller dan elke presentatie van de directie.',
          ],
          why: [
            'Mensen zoeken raad bij wie het weet en wie ze vertrouwen. Dat loopt langs vriendschap en ervaring, niet langs functietitels, dus een vraag naar wie ze benaderen laat het echte netwerk zien.',
            'Een collega met wie je jaren hebt samengewerkt, geloof je sneller dan een boodschap van boven. Hij heeft gezien wat werkt en wat niet, en zijn oordeel draagt verder dan een presentatie.',
          ],
          simpler: [
            'Denk aan een dorp waar iedereen de burgemeester kent, maar mensen voor raad naar de bakker gaan. Vraag waar mensen echt heen gaan als er iets mis is, en je vindt de bakker.',
            'Denk aan de recensie van een vriend over een restaurant. Je gelooft hem sneller dan een advertentie. In een fabriek werkt het zo: een ervaren collega die meedenkt, overtuigt meer dan een directiepresentatie.',
          ],
          ask: ['r2'],
        },
        {
          id: 'or',
          title: 'De OR op tijd betrekken',
          teach: [
            'In Nederland moet een bedrijf met 50 of meer mensen een ondernemingsraad (OR, works council) hebben; die hoort vaak bij je coalitie. De WOR (Wet op de ondernemingsraden) geeft de OR adviesrecht (right of advice) bij onder meer een belangrijke organisatiewijziging (art. 25), en instemmingsrecht (right of consent) bij werk- en rusttijdenregelingen (art. 27), tenzij de cao die regelt.',
            'Vraag advies terwijl het nog wezenlijke invloed op het besluit kan hebben (art. 25 lid 2). Zo niet, dan kan de OR in beroep bij de Ondernemingskamer in Amsterdam (art. 26).',
          ],
          why: [
            'De wet wil dat de OR meepraat voordat een besluit vaststaat, anders is zijn mening een formaliteit. Daarom hoort advies tijdig te komen, en bij roosters hoort een ja, omdat dat direct het leven van mensen raakt.',
            'Advies na het besluit kan niets meer veranderen, en dan voelt de OR zich gepasseerd. Het beroep bij de Ondernemingskamer geeft hem een manier om dat te corrigeren, met maanden vertraging als gevolg.',
          ],
          simpler: [
            'Denk aan een buurtcomité dat advies mag geven over een nieuwe straat en een ja moet geven over de parkeertijden. Het advies telt als je het vroeg vraagt. Het ja moet er zijn, anders mag het niet.',
            'Denk aan iemand die je om een mening vraagt nadat de verf al op de muur zit. Zijn mening kan niets meer veranderen en voelt als een wassen neus. Vraag je het vooraf, dan kan hij nog bijsturen en voelt hij zich gehoord.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een voedingsmiddelenfabriek moet de verpakkingsafdeling van drie naar twee ploegen, met langere diensten, om omstellingen te bundelen. De plantmanager is sponsor. De manager verpakking twijfelt, de OR weet nog van niks, en een ploegleider met 25 dienstjaren zegt op de vloer: “Dit hebben ze al eens geprobeerd.” De plantmanager wil het besluit over drie weken in het MT (managementteam).',
            ask: 'Wie neem je op in de coalitie, in welke volgorde spreek je ze, en wat zeg je over de planning van drie weken?',
            reveal: 'Coalitie: plantmanager, manager verpakking, de ervaren ploegleider en iemand van planning. Spreek eerst de manager verpakking en de ploegleider één op één: wat ging er de vorige keer mis?\n\nDe roosterwijziging valt onder werk- en rusttijden, dus de OR moet instemmen (WOR art. 27), tenzij de cao het al regelt; vraag het HR. Zeg tegen de plantmanager: “Drie weken tot een MT-besluit kan, maar dan als voorgenomen besluit. Laten we de OR deze week informeel bijpraten, zodat hij meedenkt in plaats van achteraf blokkeert.” Een paar weken extra nu voorkomt maanden vertraging later.',
          },
          ask: ['r1', 'r5'],
        },
        {
          id: 'approach',
          title: 'Eerst één op één',
          teach: [
            'Hoe pak je het aan? Spreek iedereen eerst één op één, voordat ze samen aan tafel zitten: wat is hun belang, wat is hun zorg? Besluiten in een overleg worden meestal daarvoor al in de gangen voorbereid.',
            'Zet daarna het eerste gezamenlijke moment neer, bijvoorbeeld een gemba-ronde (samen gaan kijken op de vloer) en een gesprek over de cijfers. Ziet iedereen hetzelfde probleem, dan wordt overeenstemming over de aanpak veel makkelijker.',
          ],
          why: [
            'In een groep kiest iemand zijn woorden voor het publiek. Onder vier ogen kan hij zijn echte zorg zeggen. En wie zijn standpunt al kent, kan het in het overleg voorbereid verdedigen of bijstellen.',
            'Mensen die hetzelfde probleem met eigen ogen zien, hoeven elkaar er niet van te overtuigen. Dan gaat het gesprek over wat je eraan doet, in plaats van over wie gelijk heeft.',
          ],
          simpler: [
            'Denk aan een bruiloft waarvoor je het menu bespreekt. Spreek je de gasten één voor één, dan hoor je wie geen vlees eet. In een groep zegt niemand het. Zo zeggen mensen onder vier ogen wat hen echt bezighoudt.',
            'Denk aan een gezin dat samen naar een kapotte fiets kijkt. Ze hoeven niet te discussiëren of hij kapot is: ze zien het. Dan gaat het over wie hem repareert. Een gezamenlijke ronde op de vloer doet dat voor een probleem.',
          ],
          ask: ['r3'],
        },
        {
          id: 'debate',
          title: 'Kritiek en de sleutelvraag',
          teach: [
            'Waar experts het over oneens zijn: sommigen vinden een coalitie bouwen politiek gedoe en willen alleen de inhoud laten spreken. Anderen zeggen dat goede inhoud zonder steun bijna nooit landt. Kotters stappenmodel wordt ook bekritiseerd als te lineair; in de praktijk loop je de stappen door elkaar.',
            'Scherpe vraag aan de sponsor: “Als jij drie maanden weg bent, wie houdt dit dan overeind?” Weet hij geen naam, dan is er nog geen coalitie.',
          ],
          why: [
            'Inhoud overtuigt wie hem leest, maar mensen besluiten ook op basis van vertrouwen en wat hun collega’s doen. Daarom landt een goed plan zonder steun vaak niet, ook als niemand tegen is.',
            'Een sponsor die vertrekt, neemt zijn gezag mee. Wat blijft staan, is wat anderen zelf dragen. Kan de sponsor een persoon noemen die het draagt, dan hangt de verandering niet meer alleen aan de sponsor.',
          ],
          simpler: [
            'Denk aan een goede, nieuwe regel die niemand in het team steunt. Hij is logisch, maar niemand volgt hem. Pas als een paar gerespecteerde collega’s hem gebruiken, volgen de anderen. Daarom telt steun naast inhoud.',
            'Denk aan een tentpaal die een tent overeind houdt. Haal je de paal weg, dan zakt het doek in. Wie als enige de tent draagt, is geen coalitie. Een goede vraag: wie staat er nog meer onder?',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “De OR? Die lichten we in als het rond is.” Dat is vaak precies het moment waarop het project maanden stil komt te liggen.',
      recall: [
        {
          lintOk: 'Een echte projectgroep met positie en vakkennis; ze mist het vertrouwen van de vloer.',
          q: 'Een plantmanager wil een nieuwe manier van plannen invoeren. Volgens veranderkundige Kotter heeft hij een kleine groep medestanders nodig, die samen positie, vakkennis en vertrouwen op de vloer heeft. Welke vier kiest hij?',
          hint: 'Loop per groep de drie eisen na. Welke mist er een?',
          options: [
            'De vier afdelingshoofden die het plan samen hebben goedgekeurd',
            'De vier operators die zich als eerste voor het plan hebben gemeld',
            'Het hoofd techniek, een planner en twee ploegleiders met gezag',
            'De controller, het hoofd personeel, een jurist en de projectleider',
          ],
          answer: 'Het hoofd techniek, een planner en twee ploegleiders met gezag',
          why: 'Het hoofd techniek kan besluiten, de planner kent het vak en naar de ploegleiders wordt geluisterd. De vier afdelingshoofden hebben de meeste macht, maar dan hoort de vloer het alleen van boven. Zij volstaan bij een besluit dat op de werkvloer weinig verandert. Kotter noemt zo’n groep een coalitie.',
        },
        {
          q: 'Over drie weken besluit het managementteam over een grote wijziging van de organisatie. De ondernemingsraad (OR) heeft daar volgens de wet adviesrecht. De gevolgen voor de roosters worden later pas uitgewerkt. Wanneer vraag je de OR om advies?',
          options: [
            'Deze week, over het plan zoals het nu op tafel ligt',
            'Over drie weken, zodra het managementteam heeft besloten',
            'Over twee maanden, als de roosters zijn uitgewerkt',
            'Op het moment dat de OR er zelf een vraag over stelt',
          ],
          answer: 'Deze week, over het plan zoals het nu op tafel ligt',
          why: 'Volgens de wet (WOR, artikel 25) moet het advies nog echt invloed op het besluit kunnen hebben. Na het besluit kan dat niet meer. Wachten op de roosters klinkt zorgvuldig, maar dan is het besluit al genomen. Voor een regeling van werk- en rusttijden geldt daarnaast instemmingsrecht.',
        },
        {
          q: 'Je wilt weten naar wie de mensen op de werkvloer echt luisteren. In het schema van wie de baas is van wie zie je dat niet. Hoe kom je er het snelst achter?',
          options: [
            'Vragen wie er het langst werkt, en daarna met die mensen praten',
            'Vragen bij wie mensen langsgaan als er iets niet werkt',
            'Opletten wie er in het overleg het meest aan het woord is',
            'De ploegleiders vragen wie volgens hen hun beste mensen zijn',
          ],
          answer: 'Vragen bij wie mensen langsgaan als er iets niet werkt',
          why: 'Naar wie ga je toe als het misgaat? Dan hoor je steeds dezelfde twee of drie namen: het informele netwerk. Iemand met veel dienstjaren is er vaak een van, maar niet vanzelf. En wie veel praat in een overleg, wordt op de vloer soms juist niet gevolgd.',
        },
        {
          q: 'Je zoekt mensen die een nieuw rooster helpen uitdragen, en hebt er vier op het oog. Vorige maand liep een overleg over dat rooster tussen twee van hen vast. Je weet niet waarop. Wat doe je als eerste?',
          options: [
            'De vier uitnodigen en samen de cijfers over het rooster bekijken',
            'De vier meenemen naar de vloer en daarna hun indruk vragen',
            'De vier het uitgewerkte rooster mailen en om een reactie vragen',
            'De vier ieder apart vragen wat ze willen en waar ze over inzitten',
          ],
          answer: 'De vier ieder apart vragen wat ze willen en waar ze over inzitten',
          why: 'Onder vier ogen hoor je wat er echt dwarszit; in een groep graven mensen zich sneller in. Samen de vloer op gaan is een goede tweede stap: wie hetzelfde ziet, wordt het makkelijker eens. Doe je dat nu, dan staan die twee zo weer tegenover elkaar.',
        },
        {
          q: 'Een directeur wil vijf fabrieken op een nieuwe manier laten plannen. Hij vindt zijn plan goed genoeg. Je vraagt wie hem steunt, en hij kan niemand noemen. Wat zeg je tegen hem? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Werk het plan verder uit, dan komt de steun vanzelf”',
            '“Een goed plan zonder medestanders mislukt vaak”',
            '“Loop de acht stappen van Kotter netjes na elkaar af, dan komt de steun”',
            '“Zoek eerst een paar mensen die dit met u willen dragen”',
          ],
          answers: ['“Een goed plan zonder medestanders mislukt vaak”', '“Zoek eerst een paar mensen die dit met u willen dragen”'],
          why: 'Een plan heeft mensen nodig die het overeind houden, ook als de directeur er niet is. Zo’n groep medestanders heet een coalitie. Kan hij niemand noemen, dan is dat het eerste werk. Met een dikker plan staat hij nog steeds alleen. En de veranderstappen van Kotter lopen in de praktijk door elkaar.',
        },
        {
          q: 'De ondernemingsraad (OR) spreekt namens het personeel en heeft bij wijzigingen een aantal wettelijke rechten. Koppel elk recht, en de Ondernemingskamer, aan wanneer het speelt.',
          kind: 'match',
          pairs: [
            ['Adviesrecht', 'Bij een belangrijke organisatiewijziging'],
            ['Instemmingsrecht', 'Bij werk- en rusttijdenregelingen'],
            ['Ondernemingskamer', 'Beroep als de OR niet op tijd is gevraagd'],
          ],
          why: 'Bij advies praat de OR mee, maar beslist de directie. Bij werk- en rusttijden heeft de directie een ja van de OR nodig. Vraagt ze te laat om advies, dan kan de OR naar de Ondernemingskamer, een rechter voor dit soort zaken.',
        },
      ],
      situation: {
        scene: 'Je werkt als junior Lean-consultant bij een netbeheerder aan een nieuwe werkwijze voor de planning van monteurs: ploegen krijgen vaste gebieden in plaats van door de hele regio te rijden. De directeur is enthousiast. De regionale teamleiders zijn verdeeld, en de monteurs horen het via de wandelgangen.',
        ask: 'Hoe bouw je de komende drie weken steun op?',
        model: 'Zoek uit wie de monteurs volgen: vraag een paar monteurs bij wie ze langsgaan als de planning niet klopt. Spreek de twijfelende teamleiders en die informele leiders één op één. Check met HR of de wijziging werktijden of reistijd raakt, zodat de OR op tijd betrokken wordt. Zet dan één gezamenlijk moment neer: samen een dag meerijden en de reistijdcijfers bekijken.',
        rubric: [
          'Zoekt de informele leiders en spreekt twijfelaars één op één',
          'Checkt of de OR advies- of instemmingsrecht heeft en betrekt hem op tijd',
          'Organiseert een gezamenlijk moment rond feiten of de vloer',
        ],
        pushback: {
          lines: [
            '“De directeur heeft het besloten. Waarom zouden we nog langs de teamleiders gaan?”',
            '“Als we de OR er nu bij halen, gaat het een jaar duren.”',
          ],
          model: '“Het besluit is van de directeur, dat staat. Maar de teamleiders en monteurs moeten het morgen doen, en zonder hen gebeurt het alleen op papier. Over de OR: als die achteraf hoort dat zijn rechten zijn overgeslagen, duurt het pas echt lang. Nu informeel bijpraten kost een paar weken, geen jaar.”',
          rubric: [
            'Respecteert het besluit van de directeur',
            'Legt uit wat steun op de vloer en de OR het project opleveren',
            'Zet de tijd van vroeg betrekken af tegen de vertraging van later',
          ],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je de OR en een paar ervaren mensen van de vloer nu al wilt betrekken.',
      terms: [
        {
          term: 'Coalitie',
          def: 'Een kleine groep met genoeg positie, kennis en geloofwaardigheid om een verandering te dragen.',
        },
        {
          term: 'Informeel netwerk',
          def: 'Wie bij wie om raad gaat en wie anderen volgen, los van het organogram.',
        },
        {
          term: 'Adviesrecht',
          def: 'Het recht van de OR om advies te geven over onder meer een belangrijke organisatiewijziging (WOR art. 25), op tijd.',
        },
        {
          term: 'Instemmingsrecht',
          def: 'Het recht van de OR om in te stemmen met onder meer regelingen over werk- en rusttijden (WOR art. 27).',
        },
      ],
    },
    {
      id: 'pm.intake.done',
      gist: 'Schrijf het doel in één zin: van X naar Y, voor een datum, gemeten hoe, vanaf een nulmeting die niemand kan betwisten.',
      title: 'Wanneer is het af',
      pre: [
        {
          q: 'Aan het eind van je project wil je kunnen nagaan of het gelukt is. Welk projectdoel is daarvoor bruikbaar?',
          options: [
            'De stilstand op lijn 3 flink terugbrengen en de ploegen tevreden houden, zodat de planning haalbaar blijft',
            'Een nieuw productiesysteem invoeren dat de stilstand op lijn 3 vastlegt',
            'De ongeplande stilstand op lijn 3 voor 1 april terugbrengen van 14 naar 8 uur per week',
            'Het stoplog van lijn 3 in kaart brengen en de stilstand verbeteren',
          ],
          answer: 'De ongeplande stilstand op lijn 3 voor 1 april terugbrengen van 14 naar 8 uur per week',
          why: 'Met een getal van nu, een getal voor straks en een datum kan iedereen nagaan of het gelukt is. Bij “flink terugbrengen” denkt iedereen aan iets anders. En een systeem invoeren kan lukken terwijl de stilstand gelijk blijft.',
        },
      ],
      parts: [
        {
          id: 'goal',
          title: 'Het doel in één zin',
          model: { id: 'pm.intake.done.goal', after: 0 },
          teach: [
            'Stel, je wilt later weten of het project geslaagd is. Dan moet je het doel kunnen narekenen. Schrijf een doel in één zin: van X naar Y voor wanneer, gemeten hoe. “Ongeplande stilstand op lijn 3 terugbrengen van 14 naar 8 uur per week voor 1 april, gemeten in het stoplog van het MES.” (MES: manufacturing execution system, de software op de vloer die elke stilstand vastlegt.)',
            'Krijg je die zin niet op papier, dan heb je nog geen project maar een wens. Schrijf hem samen met de klant, in hun woorden, en lees hem hardop terug.',
          ],
          why: [
            'Een doel met getal, datum en meetmethode kan niemand verschillend lezen. “Beter” betekent voor iedereen iets anders; “van 14 naar 8 uur” niet.',
            'Een zin die je samen opschrijft en hardop terugleest, herkennen beide kanten als hun eigen zin. Een misverstand komt zo aan het licht voordat het geld kost.',
          ],
          simpler: [
            'Denk aan een recept. “Maak iets lekkers” is een wens. “Een taart van vier eieren, gaar na veertig minuten” is een doel waarmee je kunt controleren of het gelukt is.',
            'Denk aan twee vrienden die een reis plannen en de bestemming hardop teruglezen. Dan merkt de een dat hij aan Spanje dacht en de ander aan Griekenland. Hardop teruglezen vindt het misverstand voor je boekt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'baseline',
          title: 'Eerst een nulmeting',
          teach: [
            'Eerst een nulmeting (baseline): de gemeten beginwaarde waar je later tegen vergelijkt. Zonder die meting kan niemand zeggen dat het gelukt is, en wordt elk resultaat betwist. In Define, de eerste stap van DMAIC, leg je vast hoe je meet; het startgetal meet je in Measure.',
            'Is de data er niet, dan is twee weken meten je eerste deliverable (wat je oplevert). Zeg het gewoon: “Ik weet het huidige getal nog niet. Laten we eerst meten.” Twee weken vangt een normaal weekpatroon; een seizoensbedrijf heeft soms langer nodig.',
          ],
          why: [
            'Een schatting is van degene die haar maakt. Een gemeten startgetal is van niemand en dus veel moeilijker te betwisten. Pas dan kun je laten zien hoe ver het getal is verschoven.',
            'Een week heeft een ritme: maandag is anders dan vrijdag. Meet je maar een paar dagen, dan zie je een stuk van dat ritme, en dan klopt je startgetal niet voor de hele week.',
          ],
          simpler: [
            'Denk aan afvallen. Zonder de weegschaal op dag één kun je later niet zeggen hoeveel je kwijt bent. Wie schat dat hij vroeger zwaarder was, wordt tegengesproken. Een gemeten startgewicht niet.',
            'Denk aan het weer: één zonnige dag zegt niets over het klimaat. Pas als je een week of langer kijkt, zie je het patroon. Twee weken meten geeft zo een startgetal dat niet van één toevallige dag afhangt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'scope',
          title: 'Wat erbinnen en erbuiten valt',
          model: { id: 'pm.intake.done.scope', after: 1 },
          teach: [
            'Scope is wat het project omvat. Schrijf op wat erbinnen en wat buiten scope valt. Buiten is belangrijker: “Alleen lijn 3, niet lijn 1 en 2. Proces en planning, geen nieuw ERP-systeem (de bedrijfsbrede software voor orders, voorraad en financiën). Niet aan de ploegendiensten komen.”',
            'Zet erbij wat mensen waarschijnlijk gaan inbrengen. Komt het later op tafel, dan wijs je naar de lijst in plaats van de discussie opnieuw te voeren.',
          ],
          why: [
            'Wat je niet opschrijft, nemen mensen vanzelf aan dat erbij hoort. Een grens die je vooraf trekt kost een gesprek; een grens die je achteraf moet trekken kost een ruzie.',
            'Een lijst die iedereen heeft gezien is van iedereen. Wijs je ernaar, dan beroep je je niet op je eigen mening maar op een afspraak waar de ander zelf mee heeft ingestemd.',
          ],
          simpler: [
            'Denk aan een opdracht om de keuken te schilderen. Zet je er niet bij dat de gang niet meegaat, dan staat de schilder straks met zijn kwast in de gang. Een lijst van wat buiten de klus valt voorkomt dat.',
            'Denk aan een boodschappenlijstje dat je thuis hebt opgehangen. Vraagt iemand om snoep, dan wijs je naar het lijstje in plaats van te ruziën. Zo werkt de scopelijst bij een project.',
          ],
          ask: ['r4'],
        },
        {
          id: 'creep',
          title: 'Scope creep tegenhouden',
          teach: [
            'Scope creep is het langzaam uitdijen van een project, één redelijk verzoek tegelijk: “als je toch bezig bent, kun je ook even naar lijn 2 kijken?” Elk verzoek klinkt klein; samen vreten ze je weken op.',
            'Zeg niet alleen nee. Zeg: “Goed idee. Het valt nu buiten de scope, dus of we ruilen het ergens voor, of de sponsor geeft er tijd bij.” Scherpe vraag als iemand werk toevoegt: “Wat laten we vallen om ruimte te maken?”',
          ],
          why: [
            'Elk verzoek is redelijk, dus niemand voelt dat hij te veel vraagt. De kosten komen pas als je ze optelt, en dan zijn geld en tijd al verbruikt.',
            'Een nee maakt een tegenstander, een ruil maakt een keuze. Als extra werk iets kost, moet de vrager zelf kiezen wat het hem waard is.',
          ],
          simpler: [
            'Denk aan een verbouwing waar je steeds één dingetje bijvraagt: ook even de plint, ook even dat stopcontact. Elk verzoek is klein, maar aan het eind is de rekening veel hoger dan afgesproken.',
            'Denk aan een volle koffer. Wil je er nog iets in, dan moet er iets uit. Je zegt geen nee, je vraagt wat er thuis blijft. Zo maak je van extra werk een keuze.',
          ],
          ask: ['r1'],
        },
        {
          id: 'accept',
          title: 'Afspreken wanneer het af is',
          model: { id: 'pm.intake.done.accept', after: 0 },
          teach: [
            'Acceptatiecriteria: wie tekent af, op basis van welk bewijs, en wanneer. “De plantmanager accepteert als het gemiddelde over vier weken achter elkaar 8 uur of minder is.” Vier weken beschermt tegen één toevallig goede week. Spreek dit aan het begin af: aan het eind herinnert iedereen zich de belofte anders.',
            'Over stretch targets (een extra ambitieus doel) verschillen experts: een ambitieus getal motiveert sommige teams, maar een target waar niemand in gelooft, wordt stilletjes genegeerd. De projectopdracht, het document dat het project officieel start, is het product van Define; een fasepoort (tollgate) is het moment waarop de sponsor die goedkeurt.',
          ],
          why: [
            'Aan het eind van een project wil iedereen dat het geslaagd is, en dan wordt de maat soepel. Een maat die je vooraf met bewijs en handtekening vastlegt, kan niet meer verschuiven.',
            'Een target dat te ver weg ligt, voelt voor het team onmogelijk en wordt genegeerd. Een target dat net haalbaar lijkt, geeft energie. Dat verschilt per team.',
          ],
          simpler: [
            'Denk aan een proefwerk waarvan je vooraf weet dat een zes genoeg is en wie het nakijkt. Dan valt aan het eind niets te onderhandelen. Zo leg je acceptatiecriteria vast: de maat ligt vast voordat het resultaat er is.',
            'Denk aan een hoogspringlat. Staat de lat op de hoogte van het wereldrecord, dan probeer je niet eens. Staat hij net boven je beste sprong, dan zet het je aan. Een stretch target werkt als de lat haalbaar lijkt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een voedingsmiddelenfabriek vraagt je “de verspilling terug te dringen”. Je meet eerst: 3,2% van de output gaat naar afkeur (scrap), zo’n 2.400 kg per week van de 75.000 kg, vooral bij het opstarten na omstellingen. Doelzin: “Afkeur op de twee afvullijnen terugbrengen van 3,2% naar 2,0% voor eind Q2 (april tot en met juni), gemeten in de wekelijkse afkeurrapportage.”\n\nIn scope: opstarten na omstellen, machine-instellingen, werkinstructies. Buiten scope: de verpakkingsleverancier en de recepturen. Acceptatie: de productiemanager tekent af na vier weken achter elkaar op 2,0% of lager.\n\nDat scheelt 900 kg per week.',
          },
          ask: ['r2', 'r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Laten we ons nog niet vastpinnen op een getal.” Soms is dat terechte voorzichtigheid; vaak is het een manier om nooit gemeten te worden.',
      recall: [
        {
          q: 'Een voedingsfabriek bespreekt vier doelzinnen. Welke is het sterkst?',
          options: [
            'Afkeur op de twee afvullijnen terugbrengen van 3,2% naar 2,0% voor eind Q2, gemeten in de afkeurrapportage',
            'Afkeur op de twee afvullijnen flink terugdringen, zodat de klanten tevredener worden en dat ook blijven, vanaf volgend kwartaal',
            'Afkeur op de twee afvullijnen naar nul brengen, een ambitieus target dat het team motiveert',
            'Een dashboard bouwen dat de afkeur op de twee afvullijnen wekelijks zichtbaar maakt',
          ],
          answer: 'Afkeur op de twee afvullijnen terugbrengen van 3,2% naar 2,0% voor eind Q2, gemeten in de afkeurrapportage',
          why: 'Aan het eind van Q2 kijk je in de rapportage: is het 2,0% of niet? Bij “flink terugdringen” kun je dat niet nagaan. Nul afkeur haalt bijna niemand, dus dat geeft het team snel op. En een dashboard maakt de afkeur nog niet lager.',
        },
        {
          q: 'Midden in het project vraagt de plantmanager: “Als je toch bezig bent, kijk je ook even naar lijn 2?” Waarom was het goed dat je had opgeschreven wat buiten scope valt?',
          hint: 'Denk aan het moment dat iemand iets extra vraagt. Wat maakt nee zeggen dan makkelijker?',
          options: [
            'Het contract verbiedt je om extra werk te doen, ook als het klein is',
            'Het maakt de projectopdracht korter, zodat de scope vanzelf klein blijft',
            'Je wijst naar de lijst en vraagt te ruilen of extra tijd, zonder nieuwe discussie',
            'Je kunt het verzoek afwijzen, want de lijst is door de sponsor getekend en dus bindend',
          ],
          answer: 'Je wijst naar de lijst en vraagt te ruilen of extra tijd, zonder nieuwe discussie',
          why: 'Komt het later op tafel, dan wijs je naar de lijst: “Goed idee, het valt buiten scope, dus we ruilen het of de sponsor geeft er tijd bij.” Dat voorkomt scope creep, één redelijk verzoek tegelijk.',
        },
        {
          q: 'Een magazijn wil de pickfouten terug naar 1%. De sponsor zegt: “Komt week 12 op 1% of minder uit, dan teken ik af.” Wat stel jij voor?',
          options: [
            'De beste van een paar weken op rij nemen, want die laat zien wat het team inmiddels kan halen',
            'Meerdere weken op rij beoordelen, want één week kan goed lijken zonder echte verandering',
            'Hem op week 12 laten tekenen, want een vooraf gekozen week laat geen ruimte voor toeval',
            'De testweek kiezen als de cijfers binnen zijn, want dan weet je welke weken normaal waren',
          ],
          answer: 'Meerdere weken op rij beoordelen, want één week kan goed lijken zonder echte verandering',
          why: 'Eén week kan door toeval goed uitvallen. Meerdere weken op rij, bijvoorbeeld vier, laten zien dat het niveau standhoudt, en door dit vooraf af te spreken schuift de maatstaf later niet.',
        },
        {
          q: 'De klant zegt: “Zet maar in het doel dat het van 14 naar 8 uur moet, die 14 schat ik zo.” Er is geen meting. Wat doe je?',
          options: [
            'Zijn schatting als nulmeting gebruiken, want hij kent de lijn het best',
            'De nulmeting overslaan en op het target focussen',
            'Een benchmark van een vergelijkbare fabriek als nulmeting nemen',
            'Twee weken meten als eerste deliverable, voordat je een doel belooft',
          ],
          answer: 'Twee weken meten als eerste deliverable, voordat je een doel belooft',
          why: 'Is het in het echt 10 uur, dan lijkt jullie winst straks maar 2 uur, of er komt ruzie over het begin. Twee weken meten voorkomt dat. Een andere fabriek heeft andere machines, dus haar getal zegt niets over deze lijn.',
        },
        {
          q: 'Je project moet de stilstand op lijn 3 verkorten. Wat daar niet voor nodig is, zet je op een lijstje “buiten scope”. Dan rekent niemand er later op. Wat hoort op dat lijstje? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De stilstand op lijn 3 meten', 'Lijn 1 en 2 verbeteren', 'Een nieuw ERP-systeem invoeren', 'De ploegendiensten veranderen'],
          answers: ['Lijn 1 en 2 verbeteren', 'Een nieuw ERP-systeem invoeren', 'De ploegendiensten veranderen'],
          why: 'Zonder meting op lijn 3 weet je niet of de stilstand korter wordt, dus dat hoort er wel bij. De andere drie zijn projecten op zich. Mensen gaan er waarschijnlijk naar vragen, en dan helpt het dat het al op papier staat.',
        },
        {
          q: 'Je spreekt met de sponsor af wanneer je project klaar is. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Schrijf het doel in één zin: wat moet er beter, hoeveel en voor wanneer',
            'Meet hoe het nu is, zodat er ook een startgetal in die zin staat',
            'Bepaal welk werk voor dat doel nodig is, en wat buiten scope valt',
            'Spreek af wie het resultaat van dat werk goedkeurt, en op welk bewijs',
          ],
          why: 'Uit het doel volgt wat je moet meten. Pas als het doel compleet is, weet je welk werk erbij hoort en welk werk niet. En pas dan kun je afspreken wie dat werk goedkeurt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De sponsor wil als projectdoel “betere samenwerking tussen planning en de buitendienst”, de ploegen die het werk op locatie doen.',
        ask: 'Hoe maak je dit meetbaar zonder de sponsor kwijt te raken?',
        model: '“Mooi doel, en ik wil dat we straks kunnen laten zien dat het gewerkt heeft. Als de samenwerking beter is, wat zie je dan gebeuren? Minder klussen die op de dag zelf omgepland worden? Ploegen die met het juiste materiaal aankomen?” Kies er samen één, bijvoorbeeld “Klussen die op de dag zelf worden omgepland terugbrengen van 22% naar 10% voor eind Q3 (september), uit het planningssysteem”, en houd samenwerking als het waarom.',
        rubric: [
          'Houdt de bedoeling van de sponsor vast en vraagt wat hij zou zien',
          'Maakt er van, naar, voor wanneer van, met een databron',
          'Spreekt af wie aftekent en op basis van welk bewijs',
        ],
        pushback: {
          lines: [
            '“Jullie consultants willen altijd een getal. Samenwerking is geen getal. Iedereen snapt wat ik bedoel.”',
            '“Als we er een hard doel in zetten, voelen de teams zich afgerekend. Dat wil ik niet.”',
          ],
          model: '“Eens, samenwerking zelf is geen getal. Maar je merkt het ergens aan: minder klussen die terugkomen, minder ritten voor niks. Als we daar één van kiezen, kunnen we de directie laten zien dat het werkt. We meten het proces, niet de mensen. Zal ik vrijdag twee opties meenemen?”',
          rubric: [
            'Erkent dat samenwerking op zich geen getal is',
            'Houdt vast aan één waarneembare maat voor klaar',
            'Stelt concrete opties en een keuzemoment voor',
          ],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je eerst een nulmeting wilt voordat je je aan een target vastlegt.',
      terms: [
        {
          term: 'Nulmeting',
          def: 'De gemeten beginwaarde waartegen je de voortgang afzet.',
        },
        {
          term: 'Scope',
          def: 'Wat het project omvat en, net zo belangrijk, wat er expliciet niet onder valt.',
        },
        {
          term: 'Buiten scope',
          def: 'De opgeschreven lijst van wat het project niet doet, om naar te wijzen als het opkomt.',
        },
        {
          term: 'Scope creep',
          def: 'Het langzaam uitdijen van een project door kleine extra verzoeken, zonder extra tijd of geld.',
        },
        {
          term: 'Acceptatiecriteria',
          def: 'Wie aftekent, op basis van welk bewijs, en wanneer het resultaat als af geldt.',
        },
      ],
    },
    {
      id: 'pm.intake.charter',
      gist: 'De projectopdracht op één A4 is de afspraak waar iedereen naar terug kan wijzen, met doel, scope, mijlpalen en opgeschreven aannames.',
      title: 'De projectopdracht op één A4',
      pre: [
        {
          q: 'De sponsor vraagt: “Waarom heb ik een projectopdracht van één A4 nodig?” Wat antwoord je?',
          options: [
            'Zodat jij je kunt indekken als het project later tegenvalt',
            'Zodat het budget van de afdeling voor het hele jaar per post vastligt',
            'Zodat het overzicht compleet is van de risico’s die het bedrijf dit jaar loopt',
            'Zodat vastligt wat het project oplevert, binnen welke grenzen en wie wat doet',
          ],
          answer: 'Zodat vastligt wat het project oplevert, binnen welke grenzen en wie wat doet',
          why: 'Vraagt iemand over twee maanden om iets extra’s, dan kijken jullie samen op dat ene blad: hoort dit erbij? Ook weet iedereen wie wat doet. Gebruik je het om je in te dekken, dan leest niemand het nog als een gezamenlijke afspraak.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat de projectopdracht is',
          teach: [
            'Stel, je start een project en de sponsor vraagt: wat leggen we vast? Dat is de projectopdracht (project charter): het document waarmee de sponsor het project officieel start en de projectleider de bevoegdheid geeft om mensen en middelen van de organisatie in te zetten. Zo beschrijven de handboeken van projectmanagement hem.',
            'Houd hem op één A4. Twintig pagina’s leest niemand; één pagina hangt aan de muur en wordt gepakt als er discussie is. In DMAIC hoort er ook een korte planning bij voor wat je in Measure, de stap van meten, oplevert.',
          ],
          why: [
            'Zonder officiële start heeft de projectleider geen recht om tijd van mensen te vragen. Het document is het bewijs dat de sponsor het project wil en de bevoegdheid heeft gegeven.',
            'Hoe korter, hoe groter de kans dat iedereen het gelezen heeft en onthoudt. Een kort stuk wordt een afspraak die je kunt aanwijzen, een lang stuk een bijlage die niemand opent.',
          ],
          simpler: [
            'Denk aan een bouwvergunning. Zonder vergunning mag niemand aan de slag, met vergunning mag het. De projectopdracht is zo’n startsein: de sponsor zegt officieel ja en de projectleider mag aan het werk.',
            'Denk aan een regelblad bij een bordspel. Eén blad hangt in de doos en iedereen pakt het bij ruzie. Een boek van twintig bladzijden blijft ongelezen. Zo is één A4 een afspraak, en een dik rapport een stapel papier.',
          ],
          ask: ['r4'],
        },
        {
          id: 'layout',
          title: 'De indeling en de kosten',
          model: { id: 'pm.intake.charter.layout', after: 1 },
          teach: [
            'Een goede indeling: aanleiding (waarom nu), doel (van X naar Y voor wanneer), scope (erin en eruit), deliverables (wat je oplevert, bijvoorbeeld een nulmeting, een nieuwe werkwijze, een training), mijlpalen, rollen, en aannames en risico’s.',
            'Een mijlpaal is een moment in de planning waarop iets af moet zijn: “week 2: nulmeting klaar”, “week 6: pilot op lijn 3 gestart”. Mijlpalen maken voortgang zichtbaar zonder dat je elke taak hoeft te plannen. Planning voor Measure: procesmap, dataplan, nulmeting, elk met datum en eigenaar. Reken ook de kosten uit: weken keer dagen per week keer het dagtarief.',
          ],
          why: [
            'Elk onderdeel beantwoordt een vraag die later toch gesteld wordt: waarom, wat, wat niet, wanneer, wie, wat kost het. Beantwoord je ze vooraf, dan hoef je later geen ruzie te voeren.',
            'Een planning tot op de taak is meteen achterhaald, een mijlpaal houdt stand. Hij laat de sponsor zien waar je staat zonder dat je alles opnieuw hoeft te plannen.',
          ],
          simpler: [
            'Denk aan een uitnodiging voor een feest: waar, wanneer, wie komt, wat neem je mee. Staat een van die vragen er niet op, dan krijg je een stroom berichten. Zo beantwoordt elk onderdeel van de projectopdracht een vraag.',
            'Denk aan een treinreis met drie overstappen. Je plant niet elke stap tot op de minuut, maar je weet: om tien uur in Utrecht, om elf in Zwolle. Haal je een mijlpaal, dan weet je dat je op koers ligt.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een metaalbewerker schrijf je de projectopdracht voor kortere omsteltijden (changeover times) op de kantbanken (press brakes, machines die plaatstaal buigen). Aanleiding: klanten bestellen kleinere series, dus er wordt vaker omgesteld. Doel: gemiddelde omsteltijd van 45 naar 25 minuten voor 1 juni, gemeten in het omstellog.\n\nScope: de vier kantbanken, niet de lasafdeling. Deliverables: nulmeting, standaard omstelwerkwijze, training van 12 operators. Mijlpalen: week 1 procesmap en dataplan, week 2 nulmeting (de oplevering van Measure), week 5 pilot op kantbank 1, week 10 alle vier.\n\nAanname: de gereedschapsleverancier levert snelwissel-onderdelen binnen 4 weken. Consultant: 6 weken, 2 dagen per week, à €1.100 per dag: €13.200.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'a3',
          title: 'De A3 en de projectopdracht',
          teach: [
            'In Lean gebruiken veel teams een A3: één vel A3-papier dat het hele verhaal vertelt, van probleem en huidige situatie via oorzaken naar maatregelen en opvolging. Het formaat komt uit de Toyota-praktijk.',
            'Een projectopdracht en een A3 lijken op elkaar. Het verschil: de projectopdracht legt de afspraak vast; de A3 groeit mee met wat je leert. Sommige Lean-teams laten een A3 het werk van de projectopdracht doen, als doel, scope en sponsor er maar op staan.',
          ],
          why: [
            'Eén vel dwingt je te kiezen wat er echt toe doet. Het hele verhaal in één blik, zonder te bladeren, geeft iedereen hetzelfde beeld.',
            'Een afspraak moet vaststaan, anders kan niemand erop bouwen. Een leerverhaal verandert juist elke week. Daarom zijn het twee dingen, tenzij de A3 de afspraken ook bevat.',
          ],
          simpler: [
            'Denk aan het eenpagina-plan aan het voeteneind van een ziekenhuisbed: klacht, bevindingen, behandeling en nacontrole in één overzicht. Wie langsloopt, ziet het hele verhaal. Een A3 doet dat voor een probleem.',
            'Denk aan een huurcontract en een dagboek over het wonen. Het contract staat vast, het dagboek groeit elke dag. De projectopdracht is het contract, de A3 het dagboek. Soms bevat het dagboek ook de belangrijkste afspraken.',
          ],
          ask: ['r5'],
        },
        {
          id: 'assume',
          title: 'Aannames opschrijven',
          teach: [
            'Een aanname is iets wat je voor waar aanneemt om te kunnen plannen, zonder dat het zeker is: “De stopdata in het MES is betrouwbaar”, “Twee operators zijn vier uur per week beschikbaar.” Schrijf ze op.',
            'Blijkt een aanname niet te kloppen, dan is dat geen falen van het project maar een reden om de afspraak te herzien. Zonder opgeschreven aannames wordt dat een discussie over wie het beloofd had.',
          ],
          why: [
            'Je kunt niet alles weten voor je begint, dus je plant op wat je denkt. Door het op te schrijven wordt zichtbaar waar je plan op rust, en kan iemand zeggen: dat klopt niet.',
            'Een aanname die vooraf is opgeschreven hoort bij de afspraak. Verandert hij, dan verandert de afspraak mee. Staat hij er niet, dan lijkt het alsof iemand een belofte brak.',
          ],
          simpler: [
            'Denk aan een weersvoorspelling voor een picknick. Je plant op droog weer, maar je weet het niet. Schrijf je op dat je van droog weer uitging, dan weet iedereen waarom je plan kantelt als het regent.',
            'Denk aan een afspraak met een vriend waarbij jij de auto zou halen. Is die kapot, dan zeg je: dat stond als aanname. Zonder dat lijkt het of je je woord brak, met ruzie als gevolg.',
          ],
          ask: ['r2'],
        },
        {
          id: 'test',
          title: 'Wordt de opdracht gedragen?',
          teach: [
            'Waar experts het over oneens zijn: in agile omgevingen (werken in korte cycli van een paar weken, sprints) vinden sommigen een projectopdracht te star; zij werken met een kort visiedocument en passen de scope per sprint aan. Anderen zeggen dat ook agile projecten een duidelijk doel en een sponsor nodig hebben.',
            'Een veelgemaakte fout: de projectopdracht schrijven zonder de proceseigenaar. Scherpe test: laat de proceseigenaar de opdracht in eigen woorden navertellen. Lukt dat niet, dan is hij niet helder of niet gedragen.',
          ],
          why: [
            'In korte cycli verandert het werk vaak, en een vast document wordt snel ouder dan de plannen. Maar zonder doel en sponsor weet het team niet waarvoor het werkt.',
            'Wie iets in eigen woorden kan navertellen, heeft het begrepen en er zelf een beeld van gemaakt. Lukt dat niet, dan is het gelezen of ondertekend maar nooit echt gedeeld.',
          ],
          simpler: [
            'Denk aan een kok die elke week zijn menu aanpast. Een vaste kaart is dan te stug, maar een kok zonder gerecht en zonder gast weet niet wat hij kookt. Ook flexibel werken heeft een doel en een opdrachtgever nodig.',
            'Denk aan een routebeschrijving die je een vriend uitlegt. Kan hij hem navertellen, dan kent hij de weg. Kan hij het niet, dan las hij hem maar begreep hem niet. Zo test je of de opdracht gedragen wordt.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Een projectopdracht? We weten toch allemaal wat de bedoeling is.” Tot week vijf, als blijkt dat iedereen iets anders bedoelde.',
      recall: [
        {
          q: 'Je schrijft de projectopdracht voor een DMAIC-verbeterproject. De sponsor vraagt: “Wat leg je nu al vast over de Measure-fase?” Wat antwoord je?',
          options: [
            'Een korte planning: procesmap, dataplan en nulmeting, elk met datum en eigenaar',
            'De oorzaken van het probleem, met de data die ze bevestigt en een eigenaar per oorzaak',
            'De oplossingen voor de pilot, met de kosten per oplossing en een datum per pilot',
            'De volledige taakplanning tot en met de uitrol, met een datum en eigenaar per taak',
          ],
          answer: 'Een korte planning: procesmap, dataplan en nulmeting, elk met datum en eigenaar',
          why: 'Je weet al hoe je gaat meten, dus dat kun je plannen. Waardoor het misgaat, weet je pas na de analyse, en wat ertegen helpt nog later. Zet je dat er nu al in, dan schrijf je op wat je denkt en niet wat je weet.',
        },
        {
          q: 'Een consultant werkt 10 weken, 1,5 dag per week, tegen €1.050 per dag. Het bureau factureert daarnaast apart €800 reiskosten. Wat kost de tijd van de consultant?',
          options: [
            '€10.500',
            '€15.750',
            '€16.550',
            '€52.500',
          ],
          answer: '€15.750',
          why: '10 weken × 1,5 dag = 15 dagen; 15 × €1.050 = €15.750. De reiskosten staan er niet in, want die worden apart gefactureerd.',
        },
        {
          q: 'In de projectopdracht staat als aanname dat er operators worden vrijgemaakt. In week 3 is er nog niemand vrij. Wat is het voordeel van die opgeschreven aanname?',
          options: [
            'De consultant is niet aansprakelijk voor het uitlopen van het project, want het stond in de projectopdracht',
            'De methode vereist het, dus de sponsor kan er niets van zeggen en moet de operators vrijmaken',
            'De afspraak wordt herzien in plaats van dat het een discussie wordt over wie het beloofd had',
            'De sponsor ziet hoe onzeker het project is en kan het stoppen voordat het begint',
          ],
          answer: 'De afspraak wordt herzien in plaats van dat het een discussie wordt over wie het beloofd had',
          why: 'Je kunt aanwijzen waar het plan op rekende. Dan gaat het gesprek over wat er nu moet veranderen, zoals de datum of het doel. Staat er niets op papier, dan gaat het over wie wat beloofd had.',
        },
        {
          kind: 'best',
          q: 'Je hebt de projectopdracht af en wilt weten of hij gedragen wordt. Wat is de beste test?',
          options: [
            'De sponsor hem laten ondertekenen en dateren',
            'Hem in het projectmanagementsysteem van de klant zetten voor de betrokkenen',
            'De taken tot op de dag nauwkeurig erin beschrijven',
            'De proceseigenaar hem in eigen woorden laten navertellen',
          ],
          answer: 'De proceseigenaar hem in eigen woorden laten navertellen',
          close: 'De sponsor hem laten ondertekenen en dateren',
          why: 'Kan de proceseigenaar hem navertellen, dan is hij helder en gedragen. Een handtekening wint als de vraag is of het project formeel is geautoriseerd, maar zegt niet dat de mensen die ermee moeten leven hem begrijpen.',
        },
        {
          q: 'Je begint aan een project en de sponsor vraagt of er wel een projectopdracht nodig is. Hoe ziet die eruit en wat heb je eraan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een stuk van tien pagina’s, zodat er niets ontbreekt',
            'Met dit stuk start het project en krijg jij bevoegdheid',
            'Jij schrijft hem zonder de sponsor, dat scheelt hem tijd',
            'Eén A4, dat als afspraak aan de muur kan hangen',
          ],
          answers: ['Met dit stuk start het project en krijg jij bevoegdheid', 'Eén A4, dat als afspraak aan de muur kan hangen'],
          why: 'Met dit ene blad mag je beginnen en weet iedereen dat jij de projectleider bent. Hangt het aan de muur, dan kijkt men er nog eens naar. Tien pagina’s leest niemand, en schrijf je het alleen, dan is het niet zijn afspraak.',
        },
        {
          q: 'Je begint een project en gebruikt drie dingen om het op koers te houden. Koppel elk ding aan wat het is.',
          kind: 'match',
          pairs: [
            ['Projectopdracht', 'Papier waarop staat wat je met de sponsor hebt afgesproken'],
            ['A3', 'Eén vel dat je steeds aanvult met wat je over het probleem leert'],
            ['Mijlpaal', 'Moment in de planning waarop iets af moet zijn'],
          ],
          why: 'De projectopdracht verandert weinig, want daar houden jullie elkaar aan. De A3 verandert juist elke week, want je weet steeds meer. Aan de mijlpalen zie je of je op tijd bent, zonder dat je elke taak plant.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een netbeheerder. Na de intake vraagt je manager je een projectopdracht op te stellen voor het verkorten van de doorlooptijd van storingsherstel in het middenspanningsnet. De sponsor mailt: “Hou het simpel: doel is sneller herstellen. De rest zien we wel.”',
        ask: 'Wat zet je op die ene A4, en wat vraag je de sponsor nog?',
        model: 'Doel als van X naar Y: “Gemiddelde hersteltijd van middenspanningsstoringen van 3,5 naar 2,5 uur voor eind Q4, gemeten in het storingssysteem.” Scope: alleen middenspanning, niet laagspanning. Deliverables, mijlpalen, rollen en aannames, zoals “de storingsdata van 2025 is compleet”. Vraag de sponsor: “Klopt 2,5 uur als ambitie, en wie tekent af?” Laat de proceseigenaar het concept lezen voordat de sponsor het krijgt.',
        rubric: [
          'Maakt het doel meetbaar met nulmeting, target, datum en bron',
          'Zet scope, deliverables, mijlpalen, rollen en aannames erop',
          'Checkt ambitie en aftekenen met de sponsor en laat de proceseigenaar meelezen',
        ],
        pushback: {
          lines: [
            '“Ik vroeg om simpel. Dit is weer zo’n consultantsdocument.”',
            '“Die 2,5 uur ga ik niet beloven aan de directie. Wat als we het niet halen?”',
          ],
          model: '“Het is één A4, en simpel is precies de bedoeling: als iemand over drie maanden vraagt wat we zouden doen, wijzen we hiernaar. Over de 2,5 uur: we kunnen het noemen als ambitie, met de aanname dat de data klopt. Na de nulmeting in week 3 zetten we samen het definitieve getal.”',
          rubric: ['Erkent zijn wens voor eenvoud', 'Legt uit wat de opdracht hem later oplevert', 'Biedt een uitweg voor de onzekerheid via de nulmeting'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat er in een projectopdracht van één A4 staat en waarom die zijn tijd waard is.',
      terms: [
        {
          term: 'Projectopdracht',
          def: 'Het document waarmee de sponsor het project start: aanleiding, doel, scope, deliverables, mijlpalen, rollen en aannames.',
        },
        {
          term: 'Deliverables',
          def: 'Wat het project concreet oplevert en wat te controleren is, zoals een nulmeting of een training.',
        },
        {
          term: 'Mijlpaal',
          def: 'Een moment in de planning waarop iets af moet zijn.',
        },
        {
          term: 'Planning voor Measure',
          def: 'De korte planning in de projectopdracht voor wat je in de fase Measure oplevert: procesmap, dataverzamelplan en nulmeting, elk met datum en eigenaar; het volledige plan volgt in Improve.',
        },
        {
          term: 'A3',
          def: 'Eén vel A3-papier met het hele verhaal van een verbetering, van probleem tot opvolging; komt uit de Toyota-praktijk.',
        },
        {
          term: 'Aanname',
          def: 'Iets wat je voor waar aanneemt om te kunnen plannen, zonder dat het zeker is.',
        },
      ],
    },
    {
      id: 'pm.intake.sipoc',
      gist: 'SIPOC zet het proces op één pagina, van leveranciers tot klanten, zodat iedereen over dezelfde grenzen praat.',
      title: 'Grenzen trekken met SIPOC',
      pre: [
        {
          q: 'Een team praat al een uur over “het orderproces”. De een bedoelt vanaf het telefoontje van de klant, de ander vanaf de planning. Wat helpt het meest?',
          options: [
            'Samen de eerste en de laatste stap vastleggen',
            'De stappen van beide versies in detail uittekenen',
            'De sponsor vragen welke van de twee versies klopt',
            'De versie nemen waar de meeste teamleden voor zijn',
          ],
          answer: 'Samen de eerste en de laatste stap vastleggen',
          why: 'Nu praten ze over twee verschillende processen. Liggen de eerste en laatste stap vast, dan weet je ook wie iets aanlevert en wie op het resultaat wacht. Uittekenen kan daarna, voor één versie. Kiest de sponsor of de meerderheid, dan blijft een deel het oneens. Een SIPOC is hier een handig blad voor.',
        },
      ],
      parts: [
        {
          id: 'whatis',
          title: 'SIPOC op één pagina',
          teach: [
            'Stel, een team discussieert een uur over waar “het orderproces” begint. SIPOC lost dat op. Het is een overzicht van een proces op één pagina: Suppliers (leveranciers), Inputs (wat ze leveren), Process (4 tot 7 hoofdstappen), Outputs (wat eruit komt) en Customers (klanten). Het komt uit de kwaliteitswereld en wordt veel gebruikt in Six Sigma (een verbeteraanpak die variatie met statistiek te lijf gaat) en Lean.',
            'Het doel is niet het proces tot in detail tekenen. Het doel is afspreken waar het proces begint en eindigt, en wie erbij hoort. SIPOC trekt in Define de grens; de gedetailleerde kaart met tijden maak je in Measure.',
          ],
          why: [
            'Mensen praten over “het proces” alsof iedereen hetzelfde bedoelt, maar ieder ziet er een ander stuk in. Vijf kolommen dwingen je te zeggen wat erbij hoort en wat niet.',
            'Een grens trekken kost een uur met een groep, een detailkaart kost weken. Je begint met de grens omdat de detailkaart anders over het verkeerde stuk gaat.',
          ],
          simpler: [
            'Denk aan een plattegrond van een stad op één kaart: de aanvoerroutes, het centrum en de uitvalswegen. Je ziet wat erbij hoort en wat niet. SIPOC doet dat voor een proces: wie levert, wat gebeurt er, en wie krijgt het.',
            'Denk aan een verhuizing: eerst bepaal je welke kamers meegaan, daarna pak je in. Anders pak je de tuinset in terwijl hij blijft staan. SIPOC bepaalt de grens, de detailkaart pakt de kamer in.',
          ],
          model: { id: 'pm.intake.sipoc.whatis', after: 1 },
          ask: ['r0', 'r5'],
        },
        {
          id: 'build',
          title: 'Van hoofdstappen naar randen',
          teach: [
            'Begin in het midden, bij de hoofdstappen, en zet dan de procesgrens: het eerste en het laatste stapje dat bij het project hoort. “Van order binnen tot orderbevestiging verstuurd” is iets anders dan “van offerte tot betaling”. Kies de grenzen vanuit wat de klant ervaart, binnen wat het project kan beïnvloeden.',
            'Daarna de randen. Wie levert wat aan de eerste stap? Wat komt er aan het eind uit, en voor wie? Leveranciers en klanten kunnen intern zijn: de planning is klant van de werkvoorbereiding.',
          ],
          why: [
            'Wat de klant ervaart is de echte doorlooptijd, ook als een deel buiten jouw afdeling ligt. Binnen de invloed van het project blijven voorkomt dat je grenzen trekt waar je niets aan kunt veranderen.',
            'Elke stap krijgt iets van de vorige en geeft iets aan de volgende. Door dat per rand op te schrijven zie je wie afhankelijk is van wie, ook binnen het bedrijf.',
          ],
          simpler: [
            'Denk aan een pakketje dat je bestelt. Voor jou begint het bij het klikken op bestellen en eindigt het bij de deurbel. Wat het magazijn intern doet zie je niet, maar je meet er wel de tijd mee. Kies de grenzen zoals de klant ze beleeft.',
            'Denk aan een rij mensen die emmers water doorgeven. Elke persoon krijgt een emmer van de vorige en geeft hem door. Schrijf je op wie wat krijgt en geeft, dan zie je meteen wie afhankelijk is van wie.',
          ],
          ask: ['r3'],
        },
        {
          id: 'needs',
          title: 'De klanteis meetbaar maken',
          teach: [
            'Bij elke output hoort een klanteis: wat de klant van die output nodig heeft, liefst meetbaar. “Orderbevestiging binnen 24 uur, met een leverdatum die we halen.” Klanteisen laten zien wat “goed” is, en dus waar het project op moet sturen.',
            'In Six Sigma heet een kritieke klanteis een CTQ (critical to quality). Vraag het de klant zelf: wat de afdeling denkt dat de klant wil, is vaak iets anders.',
          ],
          why: [
            'Zonder klanteis is “goed” een mening van de afdeling. Met een meetbare eis kun je zien of een stap goed is en waar het project moet bijsturen.',
            'Wie veel met klanten werkt, leunt vaak op de laatste klacht die hij hoorde. Alleen de klant weet wat hij echt nodig heeft, en dat wijkt vaak af van wat de afdeling denkt.',
          ],
          simpler: [
            'Denk aan een restaurant dat zegt: onze gasten willen een groot menu. Maar de gasten willen eigenlijk dat het eten op tijd komt. Pas als je vraagt wat ze nodig hebben, weet je waar je op moet sturen.',
            'Denk aan een bakker die denkt dat zijn klanten goedkoop brood willen, terwijl ze vooral willen dat het vers is. Het enige betrouwbare antwoord haal je bij de klant zelf, niet bij het team in de winkel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'handover',
          title: 'Overdrachten als meetpunt',
          teach: [
            'Veel problemen zitten bij een overdracht (handover): waar werk van de ene afdeling naar de andere gaat. Daar raakt informatie kwijt, wacht werk in een bak, of weet niemand wie eigenaar is.',
            'Met een SIPOC zie je die overdrachten meteen. Zet ze erbij, en vraag bij elke overdracht: wie is eigenaar, wat gaat er mee, en hoe lang ligt het daar? Dat zijn vaak je eerste meetpunten.',
          ],
          why: [
            'Binnen een afdeling kent iedereen de gewoonten. Bij een overdracht moet iedereen aannemen wat de ander doet, en niemand voelt zich verantwoordelijk voor het stuk ertussen.',
            'Een groot deel van de wachttijd ontstaat tussen stappen, niet erin. Wie wil weten waar werk blijft liggen, meet dus bij de overgang waar het van hand wisselt.',
          ],
          simpler: [
            'Denk aan een stokje in een estafette. De meeste fouten gebeuren niet tijdens het rennen maar bij het doorgeven. Zo gaat het ook met werk: bij de overdracht tussen afdelingen valt het stokje het vaakst.',
            'Denk aan files: ze staan niet op het rechte stuk snelweg maar bij de afslag of het splitsingspunt. Wachttijd in een proces zit ook op die plekken, bij de overdracht. Wie wil weten waar het werk blijft hangen, meet daar.',
          ],
          pictures: [
            {
              id: 'pm.intake.sipoc.map',
              alt: 'Tabel met de vijf onderdelen van SIPOC, ingevuld voor het aansluitproces van de netbeheerder, van leverancier tot klant.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder wil de sponsor “het aansluitproces” verbeteren voor kleinzakelijke klanten. In de eerste sessie noemt de één de aanvraag via de website als begin, de ander het moment dat de werkvoorbereiding een dossier krijgt. Het eind is volgens sommigen “kabel ligt”, volgens anderen “meter staat en klant krijgt stroom”. De monteurs merken op dat ze vaak voor niks rijden omdat de meterkast van de klant niet klaar is.',
            ask: 'Hoe zet je de procesgrenzen in de SIPOC, en welke overdracht en klanteis haal je eruit?',
            reveal: 'Kies de grenzen vanuit de klant: begin bij “aanvraag compleet ontvangen”, eind bij “klant heeft stroom”. Dat is wat de klant als doorlooptijd ervaart. Hoofdstappen: aanvraag beoordelen, ontwerp, vergunning en materiaal, uitvoering, meter plaatsen.\n\nDe klant zelf is hier ook leverancier: hij moet de meterkast klaarmaken. Die overdracht, klant naar monteur, is een bekend knelpunt. Klanteis voor de output: “stroom op de afgesproken datum”. Meetpunt: hoe vaak een monteur voor niks rijdt omdat de meterkast niet klaar is.',
          },
          ask: ['r1'],
        },
        {
          id: 'trap',
          title: 'Niet te veel stappen',
          teach: [
            'Waar experts het over oneens zijn: sommige Lean-consultants slaan SIPOC over en gaan direct naar een waardestroomkaart (value stream map), een gedetailleerde tekening van materiaal- en informatiestroom met tijden. Anderen vinden SIPOC juist nuttig om met een groep in een uur de grenzen te laten afspreken.',
            'Een veelgemaakte fout is een SIPOC met twintig stappen. Scherpe vraag: “Welke stap valt net buiten het project, en wie gaat daarover klagen?”',
          ],
          why: [
            'Een waardestroomkaart is gedetailleerd maar kost weken. Voor het afspreken van grenzen is een uur in groepsverband sneller, en het houdt iedereen op dezelfde pagina.',
            'Een lange lijst verbergt waar de grens ligt, omdat alles gelijk lijkt. Door te vragen wie over de stap net buiten klaagt, zie je welk belang je buiten sluit.',
          ],
          simpler: [
            'Denk aan twee manieren om een tuin te plannen: een gedetailleerde bouwtekening, of eerst met de buren afspreken waar de heg komt. De tekening is nuttig, maar zonder afgesproken grens teken je snel in andermans grond.',
            'Denk aan een kaart met te veel straten: je ziet geen route meer. Een grens met een paar hoofdstappen laat zien wat erbij hoort. Wie net buiten valt zal klagen, en dat laat zien dat je grens een echte keuze is.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat is niet ons proces, dat is van verkoop.” Precies op zo’n grens zit vaak het probleem.',
      recall: [
        {
          q: 'Een collega maakt een SIPOC: één vel met leveranciers, input, proces, output en klanten. Hij tekent vijftien processtappen. Wat zeg je?',
          options: [
            'Prima: hoe meer stappen, hoe beter je ziet waar het proces begint en eindigt',
            'Ga terug naar 4 tot 7 stappen: je spreekt hier af waar het proces begint en eindigt',
            'Zet de stappen op volgorde van duur, zodat de knelpunten in het proces bovenaan staan',
            'Laat de stappen weg en teken meteen een proceskaart met de tijd per stap erbij',
          ],
          answer: 'Ga terug naar 4 tot 7 stappen: je spreekt hier af waar het proces begint en eindigt',
          why: 'Een SIPOC is bedoeld om samen af te spreken waar het proces begint en eindigt. Daarvoor zijn een paar grote stappen genoeg. De kaart met alle stappen en tijden maak je later, in Measure. Heb je er een rol behang voor nodig, dan zit je al in Measure.',
        },
        {
          q: 'Bij een netbeheerder blijft werk dagen liggen, maar niemand weet waar. Je hebt het proces in een paar hoofdstappen getekend, van leverancier tot klant. Waar ga je als eerste meten?',
          options: [
            'Bij de eerste stap van het proces, want daar begint de doorlooptijd',
            'Bij de laatste stap van het proces, want daar merkt de klant iets',
            'Bij de overdrachten, waar werk van de ene naar de andere afdeling gaat',
            'In de IT-systemen, want daar staat wat de afdelingen hebben gedaan',
          ],
          answer: 'Bij de overdrachten, waar werk van de ene naar de andere afdeling gaat',
          why: 'Werk blijft vaak liggen waar het van hand wisselt: het wacht in een bak, er raakt informatie kwijt of niemand voelt zich eigenaar. Op zo’n getekend proces (een SIPOC) zie je die plekken meteen.',
        },
        {
          q: 'Je gaat een proces verbeteren en wilt weten wat de klant nodig heeft. De afdeling denkt dat klanten vooral een lage prijs willen. Hoe kom je achter het echte antwoord?',
          options: [
            'Het aan de klant zelf vragen, liefst als iets wat je kunt meten',
            'De afdeling het laten opschrijven, want zij spreekt de klant vaak',
            'De klachten lezen en daaruit afleiden wat de klant zou willen',
            'De wens van de sponsor overnemen, want hij betaalt het project',
          ],
          answer: 'Het aan de klant zelf vragen, liefst als iets wat je kunt meten',
          why: 'Wat een afdeling denkt dat de klant wil, klopt vaak niet. Misschien wil hij juist een vaste leverdag. Dat antwoord bepaalt waar je project op stuurt, dus haal het bij de bron. Klachten laten zien wat misging, niet wat iemand nodig heeft.',
        },
        {
          kind: 'best',
          q: 'Klanten klagen over de levertijd. De sponsor wil dat je project stopt bij de rand van zijn eigen afdeling. Daarna volgen nog twee stappen. Wat is de beste reactie?',
          options: [
            'Zijn afdeling als grens nemen, want daar beslist hij zelf',
            'Het proces van het hele bedrijf in het project nemen',
            'Stoppen bij de stap waar je nu al data van hebt',
            'De twee stappen ook meenemen, zover je er invloed op hebt',
          ],
          answer: 'De twee stappen ook meenemen, zover je er invloed op hebt',
          close: 'Zijn afdeling als grens nemen, want daar beslist hij zelf',
          why: 'Voor de klant telt de tijd tot de laatste stap. Win je een dag in zijn afdeling en blijft het werk daarna liggen, dan merkt de klant niets. Zijn afdeling als grens is ook verdedigbaar. Dat wint als het project echt geen invloed heeft op die twee stappen; noem ze dan als risico.',
        },
        {
          q: 'Met een groep maak je een SIPOC: één vel met leveranciers, input, proces, output en klanten. Na een uur staan er twintig processtappen en is er ruzie over waar het project begint. Wat doe je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Per stap noteren hoelang hij duurt, dan zie je wat belangrijk is',
            'De twintig stappen samenvoegen tot vier à zeven grote',
            'De twintig stappen houden, dan is een proceskaart later niet nodig',
            'Samen afspreken welke stap nog binnen het project valt',
          ],
          answers: ['De twintig stappen samenvoegen tot vier à zeven grote', 'Samen afspreken welke stap nog binnen het project valt'],
          why: 'Een SIPOC is grof met opzet: een paar grote stappen, zodat iedereen het eens wordt over begin en eind. Met twintig stappen gaat het gesprek over details. Die details en de tijden horen op de proceskaart, die je daarna nog steeds nodig hebt.',
        },
        {
          q: 'Een SIPOC zet een heel proces op één vel, zodat iedereen het over hetzelfde stuk werk heeft. Koppel deze vier letters aan wat ze betekenen.',
          kind: 'match',
          pairs: [
            ['Suppliers', 'Wie iets aan de eerste stap levert'],
            ['Inputs', 'Wat de eerste stap binnenkrijgt'],
            ['Outputs', 'Wat er aan het eind uit het proces komt'],
            ['Customers', 'Wie de output ontvangt'],
          ],
          why: 'De S en de I laten zien waar het proces begint, de O en de C waar het eindigt. Daar ontstaan de meeste misverstanden over. De P in het midden is het proces zelf, in vier tot zeven grote stappen.',
        },
      ],
      situation: {
        scene: 'Je begeleidt als junior Lean-consultant een eerste sessie bij een machinebouwer over “het offerteproces”, dat te lang duurt. Aan tafel: verkoop, engineering, inkoop en planning. Na een half uur verwijt verkoop engineering dat offertes blijven liggen, en engineering zegt dat verkoop onvolledige aanvragen doorstuurt.',
        ask: 'Hoe gebruik je SIPOC om de sessie weer bruikbaar te maken?',
        model: 'Stop de discussie vriendelijk: “Ik hoor twee kanten van dezelfde overdracht. Laten we eerst samen het proces neerzetten.” Laat de groep 5 hoofdstappen op de muur plakken, van “aanvraag binnen” tot “offerte verstuurd”. Vraag dan per overdracht: wat moet er mee, wie is eigenaar? Zet bij de overdracht verkoop naar engineering een klanteis: “aanvraag compleet volgens checklist”. Dat wordt het eerste meetpunt.',
        rubric: [
          'Haalt de discussie van schuld naar het proces',
          'Laat de groep samen grenzen en hoofdstappen bepalen',
          'Maakt van het conflict een overdracht met eigenaar en klanteis',
        ],
        pushback: {
          lines: [
            '“Gaan we nu post-its plakken? We weten toch hoe ons proces werkt.”',
            '“Het probleem is gewoon engineering. Daar hoeven we geen schema voor te maken.”',
          ],
          model: '“Iedereen kent zijn eigen stuk, maar ik hoor net drie versies van waar het begint. Twintig minuten om het samen neer te zetten, dan praten we over hetzelfde. En als het bij engineering ligt, zien we dat straks bij die overdracht terug in de cijfers.”',
          rubric: [
            'Erkent hun kennis van het eigen stuk',
            'Wijst op de verschillende beelden als reden',
            'Belooft dat feiten de schuldvraag beantwoorden, binnen een korte tijd',
          ],
        },
      },
      sayIt: 'Leg een proceseigenaar in 60 seconden uit wat een SIPOC is en waarom je die in de eerste week met de groep maakt.',
      terms: [
        {
          term: 'SIPOC',
          def: 'Procesoverzicht op één pagina: Suppliers, Inputs, Process, Outputs, Customers.',
        },
        {
          term: 'Procesgrens',
          def: 'Het eerste en laatste stapje dat bij het project hoort.',
        },
        {
          term: 'Klanteis',
          def: 'Wat de klant van een output nodig heeft, liefst meetbaar.',
        },
        {
          term: 'Overdracht',
          def: 'Het moment waarop werk van de ene afdeling of persoon naar de andere gaat.',
        },
      ],
    },
    {
      id: 'pm.intake.phasing',
      gist: 'Knip het project in fasen met aan het eind een go/no-go-besluit, en beloof pas een resultaat als je weet waar het probleem zit.',
      title: 'Fasering en wijzigingen',
      pre: [
        {
          q: 'De sponsor wil in één keer een contract voor diagnose, pilot en uitrol. Jij stelt drie losse fasen voor. “Dat is drie keer papierwerk”, zegt hij. Wat wint hij ermee?',
          options: [
            'Hij is per fase minder tijd kwijt aan overleg',
            'Hij is samen goedkoper uit, want hij betaalt per fase',
            'Hij krijgt de pilot sneller, want die staat dan los',
            'Hij kan stoppen als de diagnose tegenvalt',
          ],
          answer: 'Hij kan stoppen als de diagnose tegenvalt',
          why: 'Na de diagnose weet je veel meer dan bij de start. De sponsor kan dan kiezen of de volgende fase het geld waard is. Goedkoper of sneller wordt het er niet vanzelf van, en het extra papierwerk is echt: dat is de prijs van die keuze.',
        },
      ],
      parts: [
        {
          id: 'stages',
          title: 'Het project in fasen',
          teach: [
            'Fasering is het project opknippen in stukken met aan het eind van elk stuk een besluit. Een gangbare opzet bij verbeterprojecten: diagnose, pilot, uitrol. De diagnose brengt in kaart waar het verlies zit. De pilot is een proef op kleine schaal. De uitrol is invoeren overal waar het hoort. PRINCE2, een veelgebruikte projectmethode uit het Verenigd Koninkrijk, noemt dit managen in fasen (manage by stages).',
            'De diagnosefase (diagnostic phase) duurt vaak twee tot zes weken. Pas daarna beloof je een concreet doel en een aanpak.',
          ],
          why: [
            'Een groot project in één keer beloven is een gok op wat je nog niet weet. Stukken met een besluit ertussen houden het risico klein, omdat je na elk stuk kunt stoppen.',
            'Pas als je weet waar het verlies zit, kun je zeggen wat een oplossing kost en oplevert. Wie dat eerder belooft, belooft op gevoel en moet het later terugdraaien.',
          ],
          simpler: [
            'Denk aan een lange wandeling met een pauze bij elke hut. In de hut besluit je of je verdergaat, bijstuurt of terugkeert. Je hoeft bij vertrek niet zeker te zijn van de hele route. Fasen zijn zulke hutten.',
            'Denk aan een arts die eerst onderzoek doet voordat hij een behandeling belooft. Wie genezing belooft zonder diagnose, moet later terugkrabbelen. Zo beloof je pas een doel als de diagnose klaar is.',
          ],
          pictures: [
            {
              id: 'pm.intake.phasing.flow',
              alt: 'Drie fasen na elkaar, diagnose, pilot en uitrol, elk met een go/no-go-besluit aan het eind.',
            },
          ],
          ask: ['r5'],
        },
        {
          id: 'gonogo',
          title: 'Het go/no-go-besluit',
          teach: [
            'Aan het eind van elke fase volgt een go/no-go-besluit: doorgaan, bijsturen of stoppen. Dat is meer dan een checkpoint in een lopend project: het is een moment waarop de sponsor opnieuw kiest of het geld en de tijd het waard zijn.',
            'Geef bij elk besluit drie dingen mee: wat we weten, wat het vervolg kost, en wat het oplevert. Zo beslist de sponsor op feiten, niet op enthousiasme. In DMAIC zijn dit de fasepoorten (tollgates): de sponsor keurt Define, Measure, Analyse, Improve en Control een voor een goed.',
          ],
          why: [
            'Zonder besluit loopt werk door op het tempo van het team, niet op wat de sponsor wil. Een expliciet besluit dwingt hem opnieuw te kiezen en voorkomt dat geld uit gewoonte blijft stromen.',
            'Een sponsor die enthousiast is, zegt snel ja. Drie vaste vragen, wat weten we, wat kost het, wat levert het op, dwingen hem naar het bewijs te kijken in plaats van naar de sfeer.',
          ],
          simpler: [
            'Denk aan een tuinman die vraagt: zal ik doorgaan met de tweede border? Je kijkt naar het resultaat en je portemonnee en kiest. Zonder die vraag graaft hij door tot de hele tuin om is. Een go/no-go is die vraag.',
            'Denk aan een verkoper die enthousiast vertelt waarop jij meteen ja zegt. Vraag je eerst wat het kost en wat het oplevert, dan beslis je nuchterder. Een go/no-go dwingt de sponsor tot die nuchtere vragen.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'tolerance',
          title: 'Tolerantie: ruimte binnen een fase',
          teach: [
            'Binnen een fase werk je met tolerantie: hoeveel tijd of geld er mag afwijken voordat je moet escaleren. PRINCE2 noemt dit managen bij uitzondering (manage by exception): de stuurgroep geeft de projectleider bijvoorbeeld 10% ruimte op budget. Binnen die ruimte stuurt hij zelf bij; ziet hij aankomen dat hij erbuiten gaat, dan meldt hij het meteen.',
            'Dat geeft rust: de sponsor hoeft niet over elke kleine afwijking te beslissen, en jij weet precies wanneer je moet bellen. Reken de bovengrens uit als budget keer 1,10. De ruimte die je nog hebt is die bovengrens min de prognose.',
          ],
          why: [
            'Beslissen kost tijd en aandacht van de sponsor. Door vooraf een marge af te spreken laat hij kleine afwijkingen aan de projectleider en bewaart hij zijn aandacht voor de grote.',
            'Een marge die vooraf vastligt maakt het melden objectief: je hoeft niet te twijfelen of iets groot genoeg is om te melden, de grens zegt het.',
          ],
          simpler: [
            'Denk aan een huishoudbudget waarin je elke maand tien euro mag afwijken zonder te overleggen. Zit je eronder, dan hoef je niets te melden. Gaat je uitgave eroverheen, dan spreek je het met je partner af.',
            'Denk aan een verkeersbord met een snelheidslimiet. Je hoeft niet te twijfelen of je te hard rijdt: de grens zegt het. Een tolerantie werkt zo: vooraf een grens, en over de grens meld je het.',
          ],
          ask: ['r1'],
        },
        {
          id: 'change',
          title: 'Het wijzigingsverzoek',
          model: { id: 'pm.intake.phasing.change', after: 1 },
          teach: [
            'Een wijzigingsverzoek (change request) is een vastgelegd verzoek om scope, tijd of budget te veranderen. Iemand vraagt “ook lijn 2 erbij?”: je schrijft op wat het is, wat het kost aan tijd en geld, wat het oplevert, en wat het met de rest doet.',
            'De sponsor beslist. Zo wordt scope creep (de scope die ongemerkt groeit, verzoekje voor verzoekje) zichtbaar en een keuze. Klein en snel kan: een halve pagina, besproken in de wekelijkse check.',
          ],
          why: [
            'Een mondeling ja kost niets op het moment zelf, maar de rekening komt later. Opschrijven wat het kost en wat het met de rest doet, maakt het verzoek een keuze met een prijs.',
            'Een halve pagina is klein genoeg om te schrijven en te lezen, en de sponsor kan binnen een week beslissen. Een lange procedure zou mensen ertoe brengen het verzoek informeel te doen.',
          ],
          simpler: [
            'Denk aan een bar waar je rondjes bestelt. Zonder rekening schenkt de barman steeds door. Met een briefje bij elk rondje weet de groep wat het kost en kiest ze. Een wijzigingsverzoek is dat briefje.',
            'Denk aan een korte notitie op de koelkast: extra logeerpartij, kost twee avonden koken, levert gezelligheid. Iedereen leest het in een halve minuut en beslist. Zo klein houd je een wijzigingsverzoek, zodat het echt gebruikt wordt.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een kunststofverwerker loopt een diagnose van vier weken naar de oorzaken van hoge afkeur op de spuitgietmachines. Budget voor deze fase: €40.000, tolerantie 10%. In week 3 vraagt de productiemanager of je “even” de afkeur in de assemblage meeneemt; dat kost volgens je schatting 5 extra adviesdagen à €1.000. Je zit nu op €34.000 besteed, met nog €8.000 werk gepland.',
            ask: 'Past het verzoek binnen de tolerantie, en hoe handel je het af?',
            reveal: 'De bovengrens is €40.000 × 1,10 = €44.000. Gepland zonder verzoek: €34.000 + €8.000 = €42.000, binnen de tolerantie. Met het verzoek erbij: €42.000 + €5.000 = €47.000, erboven.\n\nDus niet stilletjes doen. Schrijf een wijzigingsverzoek van een halve pagina: wat het is, €5.000 en een week extra, wat het oplevert, en dat de go/no-go-datum opschuift. Leg het voor aan de sponsor. Een alternatief: neem de assemblage mee als deelvraag in de volgende fase.',
          },
          ask: ['r2'],
        },
        {
          id: 'trap',
          title: 'Kritiek op fasering',
          teach: [
            'Waar experts het over oneens zijn: strikte fasering kan traag en bureaucratisch worden, en agile aanhangers werken liever in korte cycli met een geordende prioriteitenlijst. Anderen wijzen erop dat juist de go/no-go-momenten voorkomen dat een kansloos project eindeloos doorloopt.',
            'Een veelgemaakte fout is een diagnose die stilletjes overloopt in uitvoering, zonder besluit. Scherpe vraag aan het eind van de diagnose: “Als we nu niet verder zouden gaan, wat zou je dan missen?”',
          ],
          why: [
            'Elke fase met een besluit kost overleg, dus strikt faseren remt. Maar zonder zo’n moment zet niemand een mislukkend project stop, omdat er nooit een natuurlijk punt is om te kiezen.',
            'Als alles doorloopt, neemt niemand het besluit om te beginnen en dus ook niet het besluit om te stoppen. De vraag wat je zou missen dwingt de waarde op tafel.',
          ],
          simpler: [
            'Denk aan een film waar de projector nooit stopt: je kunt niet beslissen of je blijft kijken. Pauzes geven je de kans om te kiezen. Fasering geeft een project pauzes, ook al kost elke pauze wat tijd.',
            'Denk aan een gesprek dat overgaat in een afspraak zonder dat iemand ja zei. Pas bij de vraag wat je zou missen als we nu stoppen blijkt wat de moeite waard is. Het besluit krijgt woorden.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als je toch bezig bent…” De duurste vijf woorden van elk project.',
      recall: [
        {
          q: 'De diagnose is klaar. De sponsor heeft het rapport nog niet gelezen, maar zegt enthousiast: “Ga maar gewoon door met de pilot.” Wat doe je?',
          options: [
            'Beginnen, want met deze woorden heeft de sponsor besloten',
            'Eerst met het team de planning van de pilot doorlopen',
            'Hem eerst laten zien wat de pilot kost en kan opleveren',
            'Zijn akkoord op papier vragen, en dan de pilot starten',
          ],
          answer: 'Hem eerst laten zien wat de pilot kost en kan opleveren',
          why: 'Hij zegt ja zonder te weten waartegen. Vertel hem wat je nu weet, wat de pilot kost en wat hij oplevert, en laat hem dan kiezen: doorgaan, bijsturen of stoppen. Een handtekening legt vast dát hij ja zei, maar maakt het besluit niet beter. Zo’n moment heet een go/no-go.',
        },
        {
          q: 'Een projectfase heeft een budget van €50.000 en mag daar 10% overheen. Je verwacht nu €52.000 uit te geven, inclusief een goedgekeurde wijziging van €1.500. Het budget is daarvoor niet verhoogd. Hoeveel kan er nog bij voordat je naar de sponsor moet?',
          options: [
            '€3.000',
            '€1.500',
            '€5.200',
            '€2.000',
          ],
          answer: '€3.000',
          why: 'Je mag tot €50.000 × 1,10 = €55.000. Je zit op €52.000, dus er is nog €3.000 ruimte. De goedgekeurde wijziging zit al in die €52.000, dus die tel je niet nog eens. De 10% reken je over het budget, niet over wat je nu verwacht.',
        },
        {
          q: 'Midden in de diagnose vraagt de productiemanager of je ook de assemblage meeneemt. Dat kost 5 dagen en €5.000 extra. Zoveel mag je van de sponsor niet zelf uitgeven. Wat doe je?',
          hint: 'Er is een grens afgesproken en die wordt overschreden. Wie mag daar dan over beslissen?',
          options: [
            'Een kort wijzigingsverzoek voorleggen, met tijd, geld en opbrengst',
            'Alvast beginnen en het bij de volgende check melden',
            'Het afwijzen, want de scope staat vast na de projectopdracht',
            'Het meenemen en de kosten in de volgende fase verrekenen',
          ],
          answer: 'Een kort wijzigingsverzoek voorleggen, met tijd, geld en opbrengst',
          why: 'De sponsor gaat over dit geld, dus die moet kunnen kiezen. In het verzoek staat wat het kost, wat het oplevert en wat het met de rest van het project doet. Begin je alvast, dan is het geld al deels op voordat iemand ja zei. Een vaste scope mag wel veranderen, als de sponsor dat besluit.',
        },
        {
          q: 'Na de diagnose zou de sponsor kiezen of er een pilot komt. Dat gesprek is steeds uitgesteld. In week 6 bouwt het team al aan de pilot, en trots ook. Wat doe je het eerst?',
          options: [
            'Het team laten doorbouwen en de sponsor het resultaat tonen',
            'De sponsor deze week laten kiezen: doorgaan of stoppen',
            'Het rapport van de diagnose netjes afmaken en opsturen',
            'De uren van de pilot apart van de diagnose gaan bijhouden',
          ],
          answer: 'De sponsor deze week laten kiezen: doorgaan of stoppen',
          why: 'Er gaat elke week geld naar een pilot waar niemand voor heeft gekozen. Hoe langer dat duurt, hoe moeilijker stoppen wordt, ook als het plan niet deugt. Een resultaat tonen klinkt mooi, maar dan is het geld al uitgegeven. Een net rapport of een aparte urenlijst dwingt geen keuze af.',
        },
        {
          q: 'Een sponsor wil na elke projectfase beslissen of het project doorgaat. Je collega vindt dat onzin: “Het team is tevreden, dus we gaan door.” Wat antwoord je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Klopt, het team merkt het eerst of een project nog kans heeft”',
            '“Zo’n moment stopt een project dat geen kans meer heeft”',
            '“Door zo’n moment is de sponsor tussendoor niet nodig”',
            '“Maak de eisen niet te streng, anders wordt het project traag”',
          ],
          answers: ['“Zo’n moment stopt een project dat geen kans meer heeft”', '“Maak de eisen niet te streng, anders wordt het project traag”'],
          why: 'Een team kan tevreden zijn terwijl het project niets meer oplevert. Zonder besluit loopt zo’n project ongemerkt door. Het kost wel tijd: vraag je bij elke fase te veel bewijs, dan staat het werk steeds stil. En tussendoor heb je de sponsor gewoon nodig, bijvoorbeeld als er iets vastzit.',
        },
        {
          q: 'Een groot verbeterproject loopt in drie fasen, van het probleem naar een oplossing die overal werkt. Koppel elke fase aan wat je erin doet.',
          kind: 'match',
          pairs: [
            ['Diagnose', 'In kaart brengen waar het verlies zit'],
            ['Pilot', 'Een proef op kleine schaal'],
            ['Uitrol', 'Invoeren overal waar het hoort'],
          ],
          why: 'Eerst zoek je uit waar het misgaat. Dan probeer je een oplossing op één plek, zodat een fout weinig kost. Werkt het daar, dan voer je het overal in.',
        },
      ],
      situation: {
        scene: 'Je zit als junior Lean-consultant in week 4 van een diagnose bij een netbeheerder over de werkvoorraad van aansluitingen. De diagnose is bijna af. De sponsor zegt in de gang: “Goed bezig. Ga maar meteen door met de verbeteringen, dan houden we vaart. Het voorstel regelen we later.”',
        ask: 'Wat doe je?',
        model: '“Fijn dat je vaart wilt houden, dat wil ik ook. Laten we volgende week een uur nemen voor het besluit: wat we gevonden hebben, wat de volgende fase oplevert en kost, en welke mensen we nodig hebben. Dan start ik de week erna. Zo weet iedereen waar we ja tegen zeggen.” Bereid een halve pagina voor met drie opties: groot, klein, of stoppen.',
        rubric: [
          'Waardeert de wens om vaart te houden',
          'Houdt vast aan een bewust go/no-go-besluit met kosten en opbrengst',
          'Maakt het besluit licht en snel, met opties',
        ],
        pushback: {
          lines: [
            '“Dat besluit is een formaliteit. Ik wil gewoon dat je doorgaat.”',
            '“Als we nu een week wachten op een overleg, verliezen we het momentum op de vloer.”',
          ],
          model: '“Als het een formaliteit is, kost het ons een uur. Maar de volgende fase vraagt mensen van de teamleiders, en die willen weten dat jij erachter staat. Op de vloer ga ik deze week door met de quick wins die al in de diagnose zaten, dus het momentum blijft.”',
          rubric: ['Houdt het besluit klein in tijd', 'Legt uit wat het besluit voor anderen betekent', 'Biedt een manier om het momentum te houden'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je na de diagnose een apart go/no-go-besluit wilt.',
      terms: [
        {
          term: 'Fasering',
          def: 'Het project opknippen in stukken, met aan het eind van elk stuk een besluit.',
        },
        {
          term: 'Diagnosefase',
          def: 'De eerste fase, vaak twee tot zes weken, waarin je uitzoekt waar het verlies zit voordat je een resultaat belooft.',
        },
        {
          term: 'Go/no-go-besluit',
          def: 'Het besluit aan het eind van een fase: doorgaan, bijsturen of stoppen.',
        },
        {
          term: 'Tolerantie',
          def: 'Hoeveel tijd of geld mag afwijken voordat de projectleider moet escaleren.',
        },
        {
          term: 'Wijzigingsverzoek',
          def: 'Een vastgelegd verzoek om scope, tijd of budget te veranderen, met gevolgen, voor een besluit van de sponsor.',
        },
      ],
    },
    {
      id: 'pm.intake.value',
      gist: 'Een businesscase laat in euro\'s zien wat een project kost en oplevert; terugverdientijd is eenmalige kosten gedeeld door netto baten per maand.',
      title: 'Wat levert het op',
      pre: [
        {
          q: 'Een project kost €30.000 en levert €2.500 per maand op. Wat zegt dat over het project?',
          options: [
            'Het verdient zichzelf in ongeveer zes maanden terug',
            'Het verdient zichzelf in ongeveer een jaar terug',
            'Het verdient zichzelf in ongeveer twee jaar terug',
            'Je moet de OEE erbij hebben om de terugverdientijd te berekenen',
          ],
          answer: 'Het verdient zichzelf in ongeveer een jaar terug',
          why: 'Elke maand komt er € 2.500 terug. Na 12 maanden is dat € 30.000, en dan heb je het bedrag terug. Daarna verdien je er echt aan. De OEE zegt hoe goed een machine draait, maar heb je voor deze som niet nodig.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een businesscase is',
          teach: [
            'Stel, een project kost €30.000 en levert elke maand €2.500 op. Dan weet je al of het de moeite waard is. Dat is een businesscase (business case): de som die laat zien wat een project kost, wat het oplevert en hoe zeker dat is. Voor een klein verbeterproject is dat vaak één tabel, geen rapport.',
            'Als junior maak je hem niet alleen, maar je moet de som snappen: elke sponsor vraagt “Wat levert het op?”, liefst in euro’s. De businesscase hoort bij Define, de eerste stap van DMAIC. Bij de fasepoort van Analyse, het moment waarop je beslist of je door mag, reken je hem opnieuw door, nu de oorzaak bekend is.',
          ],
          why: [
            'Een sponsor beslist met geld. Een tabel met kosten, baten en zekerheid laat hem in één blik vergelijken, zonder dat hij een rapport hoeft te lezen.',
            'In Define weet je nog weinig over de oorzaak, dus de eerste som is een schatting. Is de oorzaak bekend, dan kun je preciezer rekenen.',
          ],
          simpler: [
            'Denk aan een fiets kopen om naar je werk te gaan. Je zet naast elkaar wat hij kost en wat je aan reiskosten uitspaart. Eén simpele som, geen dik rapport, en daarmee kun je beslissen.',
            'Denk aan een routeplanner. Je eerste schatting van de reistijd klopt grofweg. Zodra je weet dat er file staat, rekent hij opnieuw. Zo werkt de som van een project ook.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'costs',
          title: 'Wat het project kost',
          teach: [
            'Neem een project met een consultant en nieuw gereedschap. De kosten splits je in twee soorten. Eenmalige kosten betaal je één keer: consultant, training, een nieuw gereedschap. In het Engels heten ze one-off costs. Daarnaast zijn er kosten die blijven, zoals een licentie per jaar of extra onderhoud.',
            'Vergeet de tijd van de eigen mensen niet. Twee operators vier uur per week gedurende acht weken is 64 uur; die uren draaien ze niet in productie. Veel businesscases laten dat weg en lijken daardoor goedkoper dan ze zijn. Reken die uren mee tegen hun uurtarief.',
          ],
          why: [
            'Eenmalige kosten tellen één keer, blijvende kosten elk jaar weer. Haal je ze door elkaar, dan lijkt het project goedkoper of duurder dan het is.',
            'Eigen mensen kosten loon en productie, ook als er geen factuur komt. Een som zonder hun uren toont alleen de facturen.',
          ],
          simpler: [
            'Denk aan een auto kopen. De aanschaf betaal je één keer, maar verzekering en benzine betaal je telkens weer. Wie alleen naar de aanschafprijs kijkt, ziet maar een deel van wat de auto kost.',
            'Denk aan een verhuizing met hulp van vrienden. Het kost je geen geld, maar die vrienden werken die dag niet. Hun tijd is de rekening die niemand ziet.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'benefits',
          title: 'Wat het project oplevert',
          teach: [
            'Stel, een project haalt vier uur stilstand per week weg. Baten zijn de meetbare winst die het project de organisatie brengt, uitgedrukt in geld waar het kan. Minder afkeur: kilo’s maal de materiaalprijs. Minder stilstand: uren maal wat een uur productie waard is. Minder overwerk: uren maal het overwerktarief.',
            'Een uur productie is waard wat het overhoudt na de variabele kosten, zoals materiaal: de dekkingsbijdrage (contribution margin), niet de omzet. Reken die maal de uren en maal het aantal productieweken. Wees eerlijk over echte en papieren baten: twee uur minder stilstand per week levert alleen geld op als je die uren ook kunt verkopen. Anders is het capaciteit, geen euro’s.',
          ],
          why: [
            'Geld ontstaat pas als iets verkocht of bespaard wordt. Een vrijgekomen uur dat niemand koopt, brengt niets binnen, terwijl het op papier wel een besparing lijkt.',
            'Van elke verkochte euro gaat een deel naar materiaal. Alleen het deel dat overblijft, de dekkingsbijdrage, is winst die de uren echt opleveren.',
          ],
          simpler: [
            'Denk aan een bakker die een uur sneller kan bakken. Staan er geen klanten voor die extra broden, dan heeft hij een vrij uur maar geen extra geld. Pas verkocht brood maakt van tijd winst.',
            'Denk aan een broodje van drie euro. De bakker houdt niet drie euro over, want meel en energie gaan eraf. Wat overblijft is de echte bijdrage per broodje.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'payback',
          title: 'De terugverdientijd',
          model: { id: 'pm.intake.value.payback', after: 1 },
          teach: [
            'Kost een project €30.000 en levert het netto €2.500 per maand op, dan is het na 12 maanden terugverdiend. De eenvoudigste maat is de terugverdientijd (payback period): eenmalige kosten gedeeld door de netto baten per maand of per jaar (baten min de kosten die blijven). Zo reken je: eerst de eenmalige kosten optellen, dan de baten per maand, dan de blijvende kosten daarvan aftrekken, en delen.',
            'Veel bedrijven hanteren een vuistregel, zoals “onder de twee jaar”, maar dat verschilt per bedrijf en sector. Vraag het de controller, de financiële specialist van het bedrijf: “Welke terugverdientijd vinden jullie goed?”',
          ],
          why: [
            'De terugverdientijd zegt hoe lang je geld vastzit voordat het terugkomt. Dat is wat een sponsor wil weten, omdat een korte tijd weinig kan misgaan.',
            'Elk bedrijf heeft eigen risico’s en rendementseisen. Daarom is een grens die voor het ene bedrijf goed is, voor het andere te lang.',
          ],
          simpler: [
            'Denk aan een zonnepaneel op je dak. Je deelt wat het kostte door wat je per maand aan stroom bespaart, en weet na hoeveel maanden het zichzelf heeft betaald. Daarna is elke maand winst.',
            'Denk aan de vraag hoe lang je bereid bent te wachten op je geld. De een wacht een jaar, de ander drie. Vraag dus wat de controller van het bedrijf een goede wachttijd vindt.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een verpakkingsfabriek kost een omstelproject eenmalig €45.000: consultant €30.000, snelwisselgereedschap (quick-change tooling) €10.000 en 100 uur operatortijd à €50 = €5.000. Het project brengt de stilstand terug met 6 uur per week. De fabriek kan alles verkopen wat ze maakt, en een uur productie levert €400 dekkingsbijdrage (contribution margin: omzet min de variabele kosten) op.\n\nBaten: 6 × €400 = €2.400 per week; over 46 productieweken is dat €110.400 per jaar. Terugverdientijd: €45.000 / €110.400 = 0,41 jaar, ongeveer 5 maanden.\n\nJe vraagt de controller nog: kunnen we die extra uren echt verkopen? Zo niet, dan is het capaciteit, geen geld.',
          },
          ask: ['r0', 'r6'],
        },
        {
          id: 'trap',
          title: 'Wat de terugverdientijd niet zegt',
          teach: [
            'Waar experts het over oneens zijn: de terugverdientijd negeert wat er na het terugverdienen gebeurt en hoe zeker de baten zijn. Financiële mensen gebruiken daarom vaak ook netto contante waarde (net present value), die je in de laatste les van deze module leert. Voor een eerste gesprek is de terugverdientijd wel helder.',
            'Een veelgemaakte fout: baten optellen die elkaar overlappen, zoals minder stilstand en meer output van dezelfde uren. Dan tel je één uur twee keer. Scherpe vraag: “Op welke regel in de resultatenrekening zie ik dit terug?” (De resultatenrekening laat zien wat een bedrijf verdient en uitgeeft.)',
          ],
          why: [
            'Een korte terugverdientijd zegt niets over wat daarna volgt. Twee projecten met dezelfde tijd kunnen daarna heel verschillend doorlopen.',
            'Een winst die je niet op een regel van de resultatenrekening kunt aanwijzen, bestaat waarschijnlijk alleen in de som. De vraag dwingt je de baat aan echt geld te koppelen.',
          ],
          simpler: [
            'Denk aan twee auto’s die allebei binnen drie jaar zijn terugbetaald. De ene rijdt daarna nog tien jaar, de andere valt uit elkaar. De terugverdientijd ziet dat verschil niet.',
            'Denk aan een kassabon die je dubbel optelt omdat twee regels over hetzelfde gaan. Het totaal klopt niet. Vraag je waar de euro echt op de rekening staat, dan zie je dat meteen.',
          ],
          ask: ['r7', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat levert makkelijk een ton op.” Vraag dan: “Laat me de som zien.”',
      recall: [
        {
          q: 'Een project kost eenmalig €36.000, inclusief de training. Het levert €2.300 per maand op, maar er komt een licentie van €300 per maand bij. Wat is de terugverdientijd?',
          options: [
            '14 maanden',
            '16 maanden',
            '120 maanden',
            '18 maanden',
          ],
          answer: '18 maanden',
          why: 'De netto baten zijn €2.300 − €300 = €2.000 per maand. €36.000 / €2.000 = 18 maanden. Zonder de licentie af te trekken kom je op bijna 16 maanden en lijkt het project beter dan het is.',
        },
        {
          q: 'Een project bespaart 4 uur stilstand per week. De sponsor boekt dat direct als besparing van 4 × €350. Wanneer klopt dat?',
          options: [
            'Als de stilstand daarna onder de vijf procent van de productietijd uitkomt',
            'Als de fabriek de extra uren productie ook kan verkopen',
            'Als het project binnen een jaar is terugverdiend',
            'Als de controller de uren op de resultatenrekening zet',
          ],
          answer: 'Als de fabriek de extra uren productie ook kan verkopen',
          why: 'Draait de machine vier uur langer maar koopt niemand de extra producten, dan staan ze in het magazijn. Dan heb je ruimte over, geen geld. Dat een controller het opschrijft, verandert daar niets aan.',
        },
        {
          q: 'Een project bespaart 3 uur stilstand per week. De fabriek kan de extra producten verkopen. Een uur productie geeft €1.200 omzet, en na aftrek van materiaal en andere extra kosten blijft daar €450 van over. Wat zijn de baten over 44 productieweken?',
          options: [
            '€70.200',
            '€158.400',
            '€59.400',
            '€99.000',
          ],
          answer: '€59.400',
          why: 'Extra producten maken kost ook extra materiaal. Daarom reken je met wat er overblijft, de dekkingsbijdrage, en niet met de omzet. Dat is 3 × €450 = €1.350 per week, en over 44 weken €59.400.',
        },
        {
          q: 'Een consultant verbetert acht weken lang een machine, samen met twee van jullie operators. In de businesscase staan de consultant, nieuw gereedschap en een licentie per jaar. Welke kosten zijn waarschijnlijk vergeten?',
          options: [
            'De licentie in de jaren na het project',
            'Het gereedschap dat al in de fabriek lag',
            'De uren die eigen mensen eraan besteden',
            'De weken dat de consultant er werkt',
          ],
          answer: 'De uren die eigen mensen eraan besteden',
          why: 'Uren aan het project draaien ze niet in productie, en die kosten dus geld. Ze staan op geen enkele rekening, en daarom vergeet je ze makkelijk. De licentie komt elk jaar terug en staat er al bij. Gereedschap dat er al lag, kost het project niets extra.',
        },
        {
          q: 'Een sponsor vraagt wat een businesscase voor een klein verbeterproject laat zien. Welke dingen horen erin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wat het project oplevert', 'Welke ploeg het project leuk vindt', 'Hoe zeker kosten en baten zijn', 'Wat het project kost'],
          answers: ['Wat het project oplevert', 'Hoe zeker kosten en baten zijn', 'Wat het project kost'],
          why: 'De sponsor wil weten of hij zijn geld terugkrijgt, en hoe zeker dat is. Zijn de baten een gok, dan moet hij dat zien. Of een ploeg het leuk vindt, is belangrijk voor de invoering, maar niet voor deze som.',
        },
        {
          q: 'Je telt op wat een project kost. Wat voor kosten zijn dit?',
          kind: 'match',
          pairs: [
            ['Een consultant of een training', 'Kosten die je één keer maakt'],
            ['Een licentie die je per jaar betaalt', 'Kosten die blijven terugkomen'],
            ['Twee operators die vier uur per week meewerken', 'Tijd van eigen mensen, die je ook meetelt'],
          ],
          why: 'Een consultant betaal je één keer, een licentie loopt door. Voor de uren van je eigen operators krijg je geen factuur, maar in die tijd maken ze geen product. Daarom tel je ze mee.',
        },
        {
          q: 'Je rekent uit na hoeveel maanden een project zichzelf terugbetaalt. Je begint bij wat je één keer uitgeeft en eindigt bij het aantal maanden. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Tel de eenmalige kosten op',
            'Reken de baten per maand uit',
            'Trek de kosten die blijven daarvan af: dat zijn de netto baten',
            'Deel de eenmalige kosten door de netto baten',
          ],
          why: 'Eerst de kosten, dan de baten, dan haal je de blijvende kosten eraf voor de netto baten, en pas dan deel je. Anders deel je door een te groot getal.',
        },
        {
          q: 'Een collega telt “minder stilstand” en “meer output van dezelfde uren” bij elkaar op als twee baten. Wat is het probleem?',
          options: [
            'De twee baten komen van dezelfde uren, dus je telt ze dubbel',
            'De baten staan niet in dezelfde eenheid, dus je mag ze niet optellen',
            'Meer output is geen baat, minder stilstand is dat wel',
            'De controller keurt baten uit één bron goed',
          ],
          answer: 'De twee baten komen van dezelfde uren, dus je telt ze dubbel',
          why: 'De machine draait een uur langer, en in dat uur maak je meer. Dat is één voordeel met twee namen. Tel je het twee keer, dan lijkt het project dubbel zo goed, en een controller ziet dat meteen.',
        },
      ],
      practice: [
        {
          q: 'Je sponsor vraagt: “Wat levert het project op?” Wat is het beste eerste antwoord?',
          options: [
            'Een som in euro’s: de kosten, de opbrengst en hoe zeker die is',
            'Dat weet ik na de pilot, dus ik noem nu nog geen getal',
            'Veel, want de ploegen draaien straks een stuk soepeler',
            'Een rapport van twintig pagina’s met de mogelijke effecten',
          ],
          answer: 'Een som in euro’s: de kosten, de opbrengst en hoe zeker die is',
          why: 'Zeg bijvoorbeeld: “Het kost € 30.000, levert ongeveer € 30.000 per jaar op, en van dat laatste ben ik redelijk zeker.” Dan kan hij kiezen. Wacht je tot na de pilot, dan moet hij beslissen zonder te weten waarover.',
        },
        {
          q: 'In een businesscase staat dat een project €50.000 per jaar oplevert. Je vraagt je af of het bedrijf dat geld echt gaat zien. Welke vraag helpt je het meest?',
          options: [
            'Op welke regel in de resultatenrekening zie ik dit terug?',
            'Hoeveel mensen vinden dit project een goed idee?',
            'Hoe lang duurt het voordat de consultant klaar is?',
            'Welke afdeling heeft het project voorgesteld?',
          ],
          answer: 'Op welke regel in de resultatenrekening zie ik dit terug?',
          why: 'Een echte opbrengst zie je terug in de cijfers van het bedrijf: meer omzet of minder kosten. Kan niemand een regel aanwijzen, dan bestaat de opbrengst waarschijnlijk vooral op papier, of is ze dubbel geteld.',
        },
      ],
      situation: {
        scene: 'Je zit als junior Lean-consultant bij een plaatwerkbedrijf. De productiemanager wil een project om de omsteltijd op de lasercutters te halveren. De financieel directeur zegt in het MT: “Leuk, maar wat levert het op? Ik zie alleen kosten.” De productiemanager kijkt naar jou.',
        ask: 'Hoe ga je met die vraag om?',
        model: '“Terechte vraag. Een eerste som: de lasers stellen nu zo’n 10 uur per week om; halveren geeft 5 uur extra capaciteit. Als jullie die uren kunnen verkopen, en de orderportefeuille zegt van wel, levert dat bij jullie uurtarief ongeveer zoveel per jaar op. Daartegenover staan de eenmalige kosten. Mag ik die som deze week met de controller nalopen, zodat het jullie getallen zijn?”',
        rubric: [
          'Maakt een eerste som met kosten en baten in euro’s',
          'Benoemt de voorwaarde: capaciteit moet verkocht kunnen worden',
          'Stelt voor de som samen met finance te controleren',
        ],
        pushback: {
          lines: [
            '“Consultants rekenen altijd alles mooi. Waarom zou ik jouw getallen geloven?”',
            '“Die extra capaciteit hebben we niet nodig. Dus het levert niks op.”',
          ],
          model: '“Daarom wil ik dat het jouw getallen zijn: jouw uurtarief, jouw orderboek. Als de capaciteit niet nodig is, klopt het dat stilstand op zich geen geld oplevert. Dan zit de waarde misschien in minder overwerk of kleinere series. Laten we kijken welke regel in jullie cijfers echt beweegt.”',
          rubric: [
            'Erkent zijn scepsis en laat hem de getallen leveren',
            'Geeft toe dat capaciteit zonder vraag geen geld is',
            'Zoekt samen naar een baat die echt in zijn cijfers zichtbaar wordt',
          ],
        },
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe je de terugverdientijd van een verbeterproject uitrekent.',
      terms: [
        {
          term: 'Businesscase',
          def: 'De som die laat zien of een project het waard is: kosten, baten en hoe zeker die zijn.',
        },
        {
          term: 'Eenmalige kosten',
          def: 'Kosten die je één keer maakt, zoals consultant, training of gereedschap.',
        },
        {
          term: 'Baten',
          def: 'De meetbare winst die het project de organisatie brengt, in geld uitgedrukt waar het kan.',
        },
        {
          term: 'Terugverdientijd',
          def: 'Eenmalige kosten gedeeld door de netto baten per maand of jaar: hoe lang het duurt voor het project zich terugbetaalt.',
        },
      ],
    },
    {
      id: 'pm.intake.proposal',
      gist: 'Een voorstel van drie tot vijf pagina\'s begint met het probleem van de klant en geeft dan aanpak, resultaat en prijs.',
      title: 'Het voorstel schrijven',
      pre: [
        {
          q: 'Je schrijft na een intake bij een zuivelfabriek een voorstel. Hoe begin je de eerste pagina?',
          options: [
            'Met de cv’s van het team en de referenties van het bureau',
            'Met de situatie en het probleem van de klant, in zijn eigen woorden',
            'Met de prijs en de betalingsvoorwaarden, zodat meteen duidelijk is wat het kost',
            'Met de methode van het bureau en hoe die eerder heeft gewerkt',
          ],
          answer: 'Met de situatie en het probleem van de klant, in zijn eigen woorden',
          why: 'Leest hij op de eerste regel zijn eigen probleem, dan leest hij door. Wie jullie zijn en hoe jullie werken, wil hij daarna pas weten. Begin je met de prijs, dan ziet hij een bedrag en weet hij nog niet waarvoor.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een voorstel is',
          teach: [
            'Stel, na de intake bij een zuivelfabriek zegt de klant: “Stuur maar een voorstel.” Een voorstel (proposal) is het document waarin je de klant een aanpak, een resultaat en een prijs aanbiedt. Het volgt op de intake en vormt vaak de basis voor de opdracht. In DMAIC hoort het bij Define, de eerste stap.',
            'Een goed voorstel is kort, vaak drie tot vijf pagina’s. De klant moet na de eerste pagina weten: ze snappen mijn probleem, dit gaan ze doen, dit levert het op, en dit kost het.',
          ],
          why: [
            'Een klant leest een voorstel tussen andere dingen door. Wat niet in de eerste minuut duidelijk is, wordt niet gelezen of niet begrepen.',
            'Vier vragen bepalen of hij ja zegt: snappen ze mij, wat gaan ze doen, wat levert het, wat kost het. Beantwoordt de eerste pagina die, dan hoeft de rest alleen te onderbouwen.',
          ],
          simpler: [
            'Denk aan een folder in je brievenbus. Wat je niet in een paar seconden snapt, gaat de papierbak in. Een voorstel moet net zo snel zeggen waar het over gaat.',
            'Denk aan een kok die je een menu laat zien. Je wilt weten wat je krijgt, wat het kost en of hij begrijpt waar je trek in hebt. Staat dat bovenaan, dan lees je door.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scq',
          title: 'De opening in drie zinnen',
          model: { id: 'pm.intake.proposal.scq', after: 0 },
          teach: [
            'Een goed voorstel begint niet met jezelf maar met het probleem van de klant. Daarvoor gebruik je SCQ: situatie, complicatie, vraag (situation, complication, question); daarna volgt jouw antwoord. Barbara Minto beschrijft die opbouw in The Pyramid Principle. Situatie: “Jullie leveren 92% van de orders op tijd.” Complicatie: “Klanten eisen 98%, en twee grote klanten dreigen te vertrekken.” Vraag: “Hoe halen jullie binnen een jaar 98%?”',
            'Gebruik de woorden die de klant in de intake gebruikte. Dan herkent hij zijn eigen verhaal en weet hij dat je geluisterd hebt.',
          ],
          why: [
            'De situatie is iets waar de klant al ja op zegt, dus je begint op gemeenschappelijke grond. De complicatie volgt dan uit feiten die beide kanten accepteren, en leest als een gedeelde zorg, niet als een aanval.',
            'Een klant vertrouwt zijn eigen woorden. Hoort hij ze terug, dan merkt hij dat je het probleem zo snapt als hij het ziet.',
          ],
          simpler: [
            'Denk aan een dokter die begint met: “U heeft al weken last van uw knie, en lopen lukt niet meer.” U knikt, en luistert dan open naar wat hij voorstelt. Eerst jouw verhaal, dan zijn antwoord.',
            'Denk aan een vriend die je eigen woorden gebruikt als hij je probleem samenvat. Je voelt je gehoord. Een ander woord kan al het gevoel geven dat hij een ander probleem oplost.',
          ],
          ask: ['r0'],
        },
        {
          id: 'approach',
          title: 'De aanpak en opties',
          teach: [
            'Na de opening volgt de aanpak in fasen, met per fase wat je oplevert. Maak de aanpak concreet: “week 1 tot 3: nulmeting en diagnose op lijn 2 en 3”, niet “een grondige analyse”. Zeg ook wat je van de klant nodig hebt (mensen, data, tijd), wie in het team zit, wat de planning is en welke aannames je maakt.',
            'Bied waar het kan opties: een kleine en een grote variant. Twijfelt een klant over een groot voorstel van twintig adviesdagen, voeg dan een kleine variant toe met alleen de diagnose. Dan wordt zijn vraag niet “ja of nee?” maar “welke?”',
          ],
          why: [
            'Een vage aanpak kan elke klant anders lezen en leidt later tot ruzie over wat beloofd was. Weken en plekken zijn controleerbaar.',
            'Bij één voorstel kiest de klant tussen ja en nee, en nee is de veilige keuze. Bij twee varianten kiest hij welke past, en dan zegt hij vaak ja.',
          ],
          simpler: [
            'Denk aan een aannemer die zegt: “Ik doe de keuken.” Dat kan van alles zijn. Zegt hij: “Maandag de oude weg, donderdag de nieuwe erin”, dan weet je wat je krijgt en kun je het nakijken.',
            'Denk aan een restaurant met één menu: je neemt het of je gaat weg. Zijn er twee, dan kies je. Hetzelfde gebeurt bij een voorstel met een kleine en een grote variant.',
          ],
          example: {
            kind: 'worked',
            text: 'Na een intake bij een zuivelfabriek schrijf je met je manager een voorstel. SCQ: “De afvullijn draait op 3 ploegen (situatie). Door meer kleine orders stelt de lijn nu 6 keer per dag om, en het extra volume voor een nieuwe klant past niet meer (complicatie). Hoe maken jullie binnen 4 maanden ruimte voor dat volume zonder vierde ploeg? (vraag)”\n\nAanpak: fase 1 diagnose (3 weken), fase 2 pilot omstellen en reinigen (6 weken). Van de klant: 2 operators en een ploegleider. Twee opties: alleen diagnose, of beide fasen.\n\nPrijs: 20 adviesdagen à €1.000 met 15% opslag voor een vaste prijs, dus €23.000.',
          },
          ask: ['r3'],
        },
        {
          id: 'price',
          title: 'De prijs: vast of nacalculatie',
          teach: [
            'Stel, de klant wil zekerheid over het totaalbedrag. Dan past een vaste prijs (fixed price): de klant betaalt een afgesproken bedrag voor een afgesproken resultaat. Het risico van uitloop ligt bij het bureau, dat daarom vaak een opslag rekent. Bij nacalculatie (time and materials) betaalt de klant de gewerkte uren.',
            'Een vaste prijs geeft de klant zekerheid, maar vraagt een scherpe scope. Nacalculatie is flexibel, maar de klant draagt het risico. Je rekent een vaste prijs zo: adviesdagen maal het dagtarief, plus de opslag. Kosten die je apart doorrekent, zoals reiskosten, horen niet in die vaste prijs.',
          ],
          why: [
            'Wie de uitloop betaalt, let het meest op de uitloop. Bij een vaste prijs is dat het bureau, bij nacalculatie de klant. De opslag is de prijs die het bureau vraagt voor dat risico.',
            'Een vaste prijs werkt alleen als beide kanten dezelfde scope zien. Is die vaag, dan wordt elke extra vraag een discussie over wat erbij hoorde.',
          ],
          simpler: [
            'Denk aan een taxi. Een vaste prijs vooraf is prettig, want je weet wat je betaalt, ook als de chauffeur in de file staat. Op de meter betaal je de file zelf. Zo verschuift het risico.',
            'Denk aan een klusser die een vaste prijs noemt voor een muur. Hij rekent wat extra mee voor wat tegenvalt. Een duidelijk beschreven klus maakt dat bedrag kleiner.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'trap',
          title: 'Waarde, “wij” en de sponsor',
          teach: [
            'Waar experts het over oneens zijn: sommige adviseurs pleiten voor waardegebaseerde prijzen (value-based pricing): een prijs naar wat het resultaat de klant waard is, soms een deel van de gemeten besparing. Anderen vinden dat lastig te meten en een bron van ruzie.',
            'Een veelgemaakte fout: een voorstel dat vooral over het bureau gaat. Scherpe test: tel hoe vaak “wij” en hoe vaak de naam van de klant voorkomt. Lees het voor aan je sponsor voordat het officieel verstuurd wordt; verrassingen horen niet in een voorstel.',
          ],
          why: [
            'Een prijs naar waarde koppelt het bureau aan het resultaat, maar vraagt een meting waar beide kanten het over eens zijn. Zonder die meting gaat de discussie over het getal in plaats van over het werk.',
            'Een sponsor die het voorstel al kent, kan fouten rechtzetten en staat erachter. Een verrassing in een officieel stuk voelt voor hem als een val.',
          ],
          simpler: [
            'Denk aan een kapper die betaald wil worden naar hoe blij je bent met je haar. Wie meet dat, en wie bepaalt wat blij is? Zonder dat is het een bron van ruzie.',
            'Denk aan een uitnodiging die voor de helft over de organisator gaat. De gast voelt zich niet uitgenodigd. Een voorstel dat alleen over het bureau praat, geeft de klant datzelfde gevoel.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Stuur maar een voorstel, dan kijken we ernaar.” Bel liever eerst: een voorstel dat niemand verwacht, belandt onderop de stapel.',
      recall: [
        {
          q: 'Een sterk voorstel begint bij de klant: hoe het nu gaat, wat er wringt en welke vraag daaruit volgt. Dat heet een SCQ. Welke opening doet dat?',
          options: [
            '“Wij zijn een bureau met twintig jaar ervaring in verbeterprojecten in de industrie.”',
            '“Wij stellen voor in drie fasen te werken, met een vaste prijs per fase en een go/no-go aan het eind.”',
            '“Jullie leveren 92% op tijd, klanten eisen 98% en twee dreigen weg te gaan. Hoe halen jullie in een jaar 98%?”',
            '“Jullie vroegen om een voorstel; hierbij sturen wij onze aanpak en een prijsopgave voor het eerste kwartaal van het project.”',
          ],
          answer: '“Jullie leveren 92% op tijd, klanten eisen 98% en twee dreigen weg te gaan. Hoe halen jullie in een jaar 98%?”',
          why: 'Eerst de situatie (92% op tijd), dan wat er wringt, de complicatie (klanten eisen 98% en dreigen te vertrekken), dan de vraag. Zo herkent de klant zichzelf. De andere openingen gaan over het bureau, de aanpak of de prijs.',
        },
        {
          q: 'Een klant wil zekerheid over het totaalbedrag en de scope is scherp beschreven. Welke prijsvorm past, en wie draagt dan het risico van uitloop?',
          options: [
            'Nacalculatie, en het risico ligt bij de klant',
            'Nacalculatie, en het risico ligt bij het bureau',
            'Vaste prijs, en het risico ligt bij het bureau',
            'Vaste prijs, en het risico ligt bij de klant',
          ],
          answer: 'Vaste prijs, en het risico ligt bij het bureau',
          why: 'Bij een vaste prijs betaalt de klant een afgesproken bedrag voor een afgesproken resultaat; uitloop is voor het bureau, dat daarom vaak een opslag rekent. Bij nacalculatie draagt de klant dat risico.',
        },
        {
          q: 'Een voorstel rekent 24 adviesdagen à €950, met 10% opslag voor een vaste prijs. De reiskosten van €600 rekent het bureau apart door. Wat is de vaste prijs voor het advieswerk?',
          options: [
            '€22.800',
            '€25.080',
            '€25.740',
            '€20.520',
          ],
          answer: '€25.080',
          why: '24 × €950 = €22.800; met 10% opslag is dat €22.800 × 1,10 = €25.080. De reiskosten horen niet bij de vaste prijs voor het advieswerk.',
        },
        {
          q: 'Een klant twijfelt over een groot voorstel van 20 adviesdagen. Wat voeg je toe?',
          options: [
            'Een kleine variant met alleen de diagnose, naast de grote',
            'Een korting van 10% als hij binnen een week tekent',
            'Een tweede voorstel van een collega-bureau ter vergelijking',
            'Een extra pagina met referenties van eerdere klanten',
          ],
          answer: 'Een kleine variant met alleen de diagnose, naast de grote',
          why: 'Tegen iets kleins zegt hij makkelijker ja, en na de diagnose weet hij of hij jullie vertrouwt. Hij kiest nu tussen klein en groot, in plaats van tussen ja en nee. Met korting blijft het nog steeds een groot voorstel.',
        },
        {
          q: 'De directeur leest van je voorstel misschien alleen de eerste pagina. Daarna beslist hij of hij verder leest. Wat zet je daar in elk geval op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoelang je bureau al bestaat', 'Wat zijn probleem is, in zijn woorden', 'Wat het project kost', 'Wat het hem oplevert'],
          answers: ['Wat zijn probleem is, in zijn woorden', 'Wat het project kost', 'Wat het hem oplevert'],
          why: 'Na de eerste pagina weet de klant: ze snappen mijn probleem, dit gaan ze doen, dit levert het op en dit kost het. Hoe lang een bureau bestaat zegt hem nog niets over zijn eigen probleem.',
        },
        {
          q: 'Je maakt een voorstel voor een klant. Het moet over hem gaan en niet over jouw bureau, en je sponsor mag niet voor verrassingen staan. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Schrijf een eerste versie van het voorstel',
            'Tel daarin hoe vaak “wij” en de naam van de klant voorkomen, en pas het aan',
            'Lees de aangepaste versie voor aan je sponsor',
            'Verwerk zijn opmerkingen en verstuur het voorstel officieel',
          ],
          why: 'Staat er veel vaker “wij” dan de naam van de klant, dan gaat het voorstel te veel over jullie. Dat verbeter je voor de sponsor het hoort. Zijn opmerkingen kun je alleen nog verwerken zolang het niet verstuurd is.',
        },
      ],
      situation: {
        scene: 'Je manager vraagt je als junior Lean-consultant het eerste concept te schrijven van een voorstel voor een netbeheerder: de doorlooptijd van aansluitingen voor bedrijven verkorten. In de intake zei de directeur: “We worden afgerekend op 18 weken gemiddeld; de toezichthouder en de klanten willen naar 12.” Je manager wil maandag een concept.',
        ask: 'Hoe zet je de eerste pagina op?',
        model: 'SCQ in hun woorden. Situatie: aansluitingen voor bedrijven duren gemiddeld 18 weken. Complicatie: klanten en toezichthouder willen 12, en de werkvoorraad groeit. Vraag: hoe komen jullie binnen een jaar op 12 weken, met de mensen die er zijn? Dan in één alinea de aanpak in twee fasen, wat het oplevert, wat we van hen nodig hebben, en twee opties met prijs.',
        rubric: [
          'Opent met situatie, complicatie en vraag in de woorden van de klant',
          'Geeft aanpak, resultaat en benodigde inzet van de klant concreet',
          'Biedt opties met een prijs',
        ],
        pushback: {
          lines: [
            '“Waarom begin je met hun situatie? Die kennen ze toch. Begin met wat wij kunnen.”',
            '“Twee opties? Dan kiezen ze de kleine en verdienen we minder.”',
          ],
          model: '“Klopt, ze kennen hun situatie. Juist daarom: als ze hun eigen woorden terugzien, weten ze dat we geluisterd hebben, en lezen ze door. Over de opties: kiezen ze de kleine, dan zijn we binnen en laat de diagnose zien wat het vervolg oplevert. Zonder keuze is ‘nee’ ook een optie.”',
          rubric: [
            'Erkent het punt van de manager',
            'Legt uit wat de opening en de opties de klant en het bureau opleveren',
            'Blijft bij de opbouw zonder te drammen',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe je een voorstel opbouwt, van SCQ tot prijs.',
      terms: [
        {
          term: 'Voorstel',
          def: 'Het document waarin je de klant een aanpak, resultaat en prijs aanbiedt.',
        },
        {
          term: 'SCQ',
          def: 'Situatie, complicatie, vraag: een opening die het probleem van de klant in zijn woorden neerzet (Minto).',
        },
        {
          term: 'Vaste prijs',
          def: 'De klant betaalt een afgesproken bedrag voor een afgesproken resultaat; het bureau draagt het risico van uitloop.',
        },
        {
          term: 'Nacalculatie',
          def: 'De klant betaalt de werkelijk gewerkte uren; hij draagt het risico van uitloop.',
        },
      ],
    },
    {
      id: 'pm.intake.no',
      gist: 'Zie je rode vlaggen, zeg niet zomaar nee: begin bij hun doel, benoem het risico en bied een optie om het project om te bouwen.',
      title: 'Nee zeggen of ombouwen',
      pre: [
        {
          q: 'Een klant wil een project, maar niemand aan zijn kant heeft tijd om mee te doen. Wat is de meest waarschijnlijke uitkomst?',
          options: [
            'Een sneller project, want de consultant wordt niet afgeleid door het team',
            'Een goedkoper project, want er worden minder uren van de klant geboekt',
            'Een rapport dat goed leest, maar geen blijvende verandering',
            'Goede resultaten, omdat de sponsor mensen vrijmaakt zodra het loopt',
          ],
          answer: 'Een rapport dat goed leest, maar geen blijvende verandering',
          why: 'Niemand van de klant heeft meegedacht, dus niemand weet straks hoe hij het moet volhouden. Dat er later wel mensen vrijkomen, gebeurt zelden. Vraag er daarom vóór de start om, of begin niet.',
        },
      ],
      parts: [
        {
          id: 'flags',
          title: 'Rode vlaggen bij de intake',
          teach: [
            'Stel, een klant wil een project, maar niemand aan zijn kant heeft er tijd voor. Dat is een rode vlag (red flag): een signaal bij de intake dat het project zoals het nu staat waarschijnlijk mislukt. De bekende: geen sponsor die kan beslissen; de oplossing staat al vast en jij mag alleen tekenen; geen tijd van hun mensen; een doel dat niemand kan meten; een deadline die vaststond voordat iemand het probleem kende.',
            'Eén vlag is normaal. Drie betekent dat het project waarschijnlijk mislukt, met jouw naam erop. De sponsor is de manager die het project betaalt en erachter staat; zonder iemand die kan beslissen blijft elk besluit hangen.',
          ],
          why: [
            'Elke vlag haalt iets weg wat een project nodig heeft: een beslisser, ruimte om te veranderen, tijd of een meetbaar doel. Zonder dat zakt het project al voor het begint.',
            'Eén tekort kun je vaak opvangen. Bij drie tegelijk is er te weinig over om het werk te dragen, en de uitkomst valt terug op degene die zijn naam eronder zette.',
          ],
          simpler: [
            'Denk aan een huis bouwen. Mist er één muur, dan valt dat op te lossen. Mist ook het dak en is er niemand die de bouwtekening mag goedkeuren, dan wordt het geen huis meer.',
            'Denk aan een auto met een lampje op het dashboard. Eén lampje kan wachten. Branden er drie, dan weet je dat de rit waarschijnlijk niet goed afloopt en wil je eerst naar de garage.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hidden',
          title: 'De verborgen agenda',
          teach: [
            'Stel, een klant vraagt om een analyse “om beter te plannen”, maar de directeur wil er eigenlijk een reorganisatie mee onderbouwen. Dat is een verborgen agenda (hidden agenda): de echte reden voor het project is een andere dan die jij hoort. Zo iets wordt zelden hardop gezegd.',
            'Signalen: de conclusie lijkt al vast te staan voor de analyse, mensen ontwijken de vraag “wat gaan jullie met de uitkomst doen?”, of sommige afdelingen worden niet geïnterviewd. Vraag het direct en vriendelijk: “Welk besluit helpt dit je nemen?”',
          ],
          why: [
            'Een verborgen agenda is onzichtbaar, maar zijn sporen niet: een vaste conclusie, een ontweken vraag, een gemeden afdeling. Wie die sporen kent, kan gericht zoeken.',
            'Een open vraag naar het besluit is geen beschuldiging. Het antwoord laat zien waar de uitkomst voor gebruikt wordt, ook als de klant er eerst omheen praat.',
          ],
          simpler: [
            'Denk aan een vriend die ineens veel vragen stelt over je vakantie. Merk je dat hij eigenlijk zelf een huis zoekt voor die week, dan snap je zijn vragen opeens. De echte reden bepaalt wat hij met je antwoord doet.',
            'Denk aan iemand die zegt dat hij maar even rondkijkt in de winkel. Vraag je vriendelijk waar hij naar zoekt, dan hoor je de echte reden meestal wel.',
          ],
          ask: ['r4'],
        },
        {
          id: 'reshape',
          title: 'Ombouwen voor je weigert',
          teach: [
            'Stel, een klant wil vier lijnen in drie maanden, zonder planner. Bouw om voordat je weigert. In de meeste slechte projecten zit een goed project. Herscopen (rescope) is een project ombouwen naar een kleiner of ander project dat wel kan slagen.',
            'Bied een scherpere versie aan: “In plaats van alle vier de lijnen in drie maanden, doen we lijn 2 in zes weken, met per ploeg twee operators die vier uur per week vrij zijn. Werkt het, dan schalen we op.” Kleinere scope, echte commitment, eerst bewijs.',
          ],
          why: [
            'Een kleiner project met een echte toezegging heeft meer kans dan een groot project met een vage. Het levert snel bewijs, en bewijs overtuigt de klant meer dan jouw mening.',
            'Een kale weigering laat de klant met lege handen en dezelfde wens. Een aanbod geeft hem een weg om toch door te gaan.',
          ],
          simpler: [
            'Denk aan een vriend die de hele zolder wil verbouwen terwijl niemand tijd heeft. Je zegt niet nee, je stelt voor eerst één kamer te doen. Lukt dat, dan gaan jullie door.',
            'Denk aan een kok die gevraagd wordt voor tweehonderd gasten, met één fornuis. Hij begint met een proefavond voor twintig. Dan weet iedereen of het werkt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een machinebouwer vraagt je “de doorlooptijden (lead times, de weken van order tot levering) in de hele fabriek in drie maanden te halveren”. Er is geen tijd begroot voor hun mensen, en de directeur is de helft van die periode weg. Eén productfamilie (een groep vergelijkbare producten die op dezelfde manier gemaakt worden) is goed voor 35% van het volume en heeft nu een doorlooptijd van 6 weken.',
            ask: 'Welke rode vlaggen zie je, en hoe bouw je het project om?',
            reveal: 'Rode vlaggen: geen sponsor aanwezig, geen tijd van hun mensen, onrealistische scope. Drie vlaggen: zo mislukt het waarschijnlijk.\n\nBouw om in plaats van te weigeren: één productfamilie, acht weken, een vervangende sponsor met naam, en 4 uur per week van de planner en één teamleider. Target: doorlooptijd van die familie van 6 naar 4 weken. Gaat de directeur akkoord, dan wordt het resultaat de business case voor de rest van de fabriek.',
          },
          ask: ['r1'],
        },
        {
          id: 'pushback',
          title: 'Tegengas in drie stappen',
          model: { id: 'pm.intake.no.pushback', after: 0 },
          teach: [
            'Zo geef je tegengas: begin bij hun doel, benoem het risico, bied dan een optie. “Jullie willen voor de zomer kortere doorlooptijden. Zonder iemand van planning erbij verwacht ik dat we een rapport opleveren, geen kortere doorlooptijden. Dat is jullie geld niet waard. Wat ik wel voorstel is…”',
            'Zeg nooit “dat kan niet” zonder alternatief. Of een junior ooit alleen mag weigeren, daarover verschillen experts; de meeste bureaus willen er een partner (de hoogste adviseur van het bureau) of manager bij.',
          ],
          why: [
            'Begin je bij hun doel, dan staan jullie aan dezelfde kant. Het risico klinkt dan als zorg om hun resultaat en niet als een excuus om niets te doen.',
            'Een optie maakt van een weigering een volgende stap. Wie alleen “nee” zegt, laat de klant met zijn probleem zitten en zoekt hij elders.',
          ],
          simpler: [
            'Denk aan een vriend die jouw bergtocht wil meelopen zonder schoenen. Je zegt: je wilt de top halen, zonder schoenen worden het je voeten, wat dacht je van deze schoenen? Doel, risico, optie.',
            'Denk aan een winkelier die zegt dat een product niet op voorraad is, maar ook wijst op een bijna gelijk exemplaar. Dat voelt als hulp, niet als weigering.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'checkpoint',
          title: 'Voorwaarden en een checkpoint',
          teach: [
            'Stel, de klant houdt toch vast aan zijn plan. Leg dan de voorwaarden op papier en spreek een checkpoint af: een vast moment om te beslissen of je doorgaat, stopt of herscoopt. “Zijn de planners er in week 4 niet bij, dan stoppen we of passen we de scope aan.”',
            'Twijfel je, betrek dan je eigen manager voordat je toezegt. Goed nee zeggen vergroot vaak je geloofwaardigheid; klanten onthouden wie eerlijk was. Scherpe vraag aan jezelf: “Zou ik mijn eigen geld erop zetten dat dit werkt?”',
          ],
          why: [
            'Een voorwaarde op papier is moeilijk te vergeten of te ontkennen. Een vast beslismoment dwingt iedereen te kijken of de afspraak nog klopt, voordat de schade groot is.',
            'Een klant die je eerlijk heeft horen waarschuwen, gelooft je later eerder. Je advies weegt dan zwaarder dan dat van wie altijd ja zegt.',
          ],
          simpler: [
            'Denk aan een wandeling met een afspraak: zijn we om twaalf uur niet bij de hut, dan keren we om. Je beslist niet in het donker, maar vooraf, met een kaart in de hand.',
            'Denk aan een vriend die eerlijk zegt dat je plan risico heeft. Als het later misgaat, weet je dat hij het zei. Zo iemand vertrouw je de volgende keer eerder.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Kun je het niet gewoon in een rapport zetten? Dan kunnen we verder.”',
      recall: [
        {
          q: 'Je doet een intake bij een machinebouwer en ziet vier signalen. Welk signaal is de sterkste rode vlag voor het project?',
          options: [
            'De klant staat sceptisch tegenover consultants en wil eerst een proefperiode',
            'Niemand aan klantzijde kan beslissen of mensen worden vrijgemaakt',
            'De data staat verspreid over drie Excel-bestanden en een oud systeem',
            'De deadline ligt over zes maanden en is vastgesteld na een eerste blik op de data',
          ],
          answer: 'Niemand aan klantzijde kan beslissen of mensen worden vrijgemaakt',
          why: 'Kan niemand mensen vrijmaken, dan sta je na een week alleen. Rommelige data kun je opschonen, en een klant die eerst een proef wil, kun je overtuigen met goed werk. Zoek dus eerst iemand die wel mag beslissen.',
        },
        {
          kind: 'best',
          q: 'Je ziet bij een intake drie rode vlaggen en verwacht dat het project mislukt. Wat is je beste eerste zet?',
          options: [
            'Een kleinere, scherpere versie aanbieden met echte commitment',
            'Eerst je eigen manager erbij halen voordat je iets toezegt',
            'Netjes weigeren, met een korte uitleg waarom',
            'Akkoord gaan en na twee weken bijsturen',
          ],
          answer: 'Een kleinere, scherpere versie aanbieden met echte commitment',
          close: 'Eerst je eigen manager erbij halen voordat je iets toezegt',
          why: 'Weigeren kan altijd nog. Een kleiner project waar de klant echt mensen en tijd voor vrijmaakt, heeft wel een kans. Je manager erbij halen is beter als je junior bent en niet zeker weet of je zo’n ander voorstel mag doen.',
        },
        {
          q: 'De sponsor wil in drie maanden alle productielijnen verbeteren, maar heeft geen planner vrij. Jij denkt dat het zo niet lukt. Welk antwoord helpt hem het meest?',
          options: [
            '“Alle lijnen in drie maanden zonder planner is niet haalbaar. Laten we er later nog eens over praten.”',
            '“Voor onze methode is een planner nodig. Zonder planner beginnen we niet, zo werken wij nu eenmaal.”',
            '“We doen ons best, maar we kunnen je niets beloven. We zien na drie maanden wel hoe ver we zijn.”',
            '“Je wilt snel alle lijnen beter. Zonder planner blijft het bij een rapport. Zullen we lijn 2 in zes weken doen?”',
          ],
          answer: '“Je wilt snel alle lijnen beter. Zonder planner blijft het bij een rapport. Zullen we lijn 2 in zes weken doen?”',
          why: 'Dit antwoord begint bij zijn doel, noemt het risico en biedt iets wat wel kan. Daar kan hij ja op zeggen. Alleen “dat kan niet”, je methode als excuus of een vage belofte geven hem niets om over te beslissen.',
        },
        {
          q: 'Je vindt het plan van je klant te riskant, maar hij wil het toch zo doen. Je gaat mee. Wat spreek je af voordat je begint?',
          options: [
            'Dat er een extra consultant meedoet, zodat het plan eerder klaar is',
            'Dat je tarief omlaag gaat, zodat de klant minder geld op het spel zet',
            'Dat je voorwaarden op papier staan en je in week 4 samen beslist of je doorgaat',
            'Dat jullie de voorwaarden van het plan mondeling bespreken zodra er iets knelt',
          ],
          answer: 'Dat je voorwaarden op papier staan en je in week 4 samen beslist of je doorgaat',
          why: 'Met de voorwaarden op papier weet ieder waar hij aan toe is. En in week 4 kun je zonder ruzie stoppen of bijsturen, want dat moment lag al vast. Meer mensen of een lager tarief maken het plan niet minder riskant.',
        },
        {
          q: 'Een directeur vraagt je een afdeling te onderzoeken, “om beter te plannen”. Je krijgt het gevoel dat hij de echte reden verzwijgt. Welke dingen maken dat vermoeden sterker? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Er ligt al een nieuw organisatieschema op zijn bureau',
            'Met één team hoef je volgens hem niet te praten',
            'Hij zegt open dat het project banen kan kosten',
            'Vraag je wat hij met de uitkomst doet, dan praat hij eroverheen',
          ],
          answers: [
            'Er ligt al een nieuw organisatieschema op zijn bureau',
            'Met één team hoef je volgens hem niet te praten',
            'Vraag je wat hij met de uitkomst doet, dan praat hij eroverheen',
          ],
          why: 'Ligt de conclusie al klaar, mis je een team of ontwijkt hij je vraag, dan is er misschien een verborgen agenda. Eén signaal kan toeval zijn, drie niet snel. Dat er banen kunnen verdwijnen is naar nieuws, maar hij vertelt het juist. Vraag rustig: “Welk besluit helpt dit u nemen?”',
        },
        {
          q: 'Een teamleider wil een nieuw overdrachtsformulier maandag in alle ploegen invoeren, zonder proef. Jij vindt dat te riskant en zegt drie dingen. Zet ze in een goede volgorde.',
          kind: 'order',
          items: ['“Je wilt dat er bij de wissel niets meer blijft liggen.”', '“Klopt het formulier niet, dan gaat het overal tegelijk mis.”', '“Zullen we het eerst een week in één ploeg proberen?”'],
          why: 'Eerst het doel, zodat je aan dezelfde kant staat, dan het risico, en dan een optie. Zo wordt een weigering een volgende stap.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een manager vraagt je te “bewijzen” dat de buitendienst de vertraging veroorzaakt, vlak voor een reorganisatie (een wijziging van afdelingen, rollen of functies) die al besloten lijkt.',
        ask: 'Hoe reageer je?',
        model: '“Ik snap dat je een helder beeld nodig hebt voor de reorganisatie. Ik kan alleen niet bij de conclusie beginnen: de buitendienst ziet dat meteen, en dan wordt niks van wat ik vind nog geloofd. Wat ik wel kan doen is in vier weken in kaart brengen waar de vertraging echt vandaan komt, over planning, materiaal en buitendienst heen. Ligt het aan de buitendienst, dan laat de data dat zien.”',
        rubric: [
          'Benoemt de verborgen agenda zonder iemand te beschuldigen',
          'Legt het risico uit in het belang van de klant zelf: een uitkomst die niemand gelooft',
          'Biedt een omgebouwd, neutraal alternatief met een termijn',
        ],
        pushback: {
          lines: [
            '“Het ligt duidelijk aan de buitendienst. Ik heb alleen de cijfers nodig om het te laten zien. Daar betalen we je voor.”',
            '“Als jij het niet doet, vind ik wel een bureau dat het wel doet. Denk even na wat dat betekent voor jullie.”',
          ],
          model: '“Ik snap dat je een stevige basis nodig hebt voor het besluit. Ik kan je de echte oorzaken van de vertraging geven, met cijfers, en als de buitendienst daar een groot deel van is, zie je dat terug. Wat ik niet kan, is beginnen bij het antwoord. Dat beschermt jou ook, als iemand het later natrekt.”',
          rubric: [
            'Erkent de behoefte achter het verzoek',
            'Blijft erbij niet vanuit een vaste conclusie te beginnen',
            'Biedt een concreet alternatief dat hem toch helpt',
          ],
        },
      },
      sayIt: 'Leg je eigen manager in 60 seconden uit waarom je een project wilt ombouwen dat de klant al wil tekenen.',
      terms: [
        {
          term: 'Rode vlag',
          def: 'Een signaal bij de intake dat het project zoals het nu staat waarschijnlijk mislukt.',
        },
        {
          term: 'Verborgen agenda',
          def: 'Een echte reden voor het project die anders is dan de reden die jij hoort.',
        },
        {
          term: 'Herscopen',
          def: 'Het project ombouwen naar een kleinere of andere scope die wel kan slagen.',
        },
        {
          term: 'Checkpoint',
          def: 'Een afgesproken moment om te beslissen: doorgaan, stoppen of de scope aanpassen.',
        },
      ],
    },
    {
      id: 'pm.intake.sensitivity',
      gist: 'Reken de twee of drie aannames door waar de businesscase het meest van afhangt, en corrigeer je optimisme met echte uitkomsten.',
      title: 'Een businesscase die standhoudt',
      pre: [
        {
          q: 'In een businesscase staat: het project levert €20.000 per jaar op en is na precies 3 jaar terugverdiend. Langer mag van het bedrijf niet. Wat mist er nog?',
          options: [
            'Een hogere rekenrente, zodat de uitkomst van de case zekerder wordt',
            'Een tweede terugverdientijd voor kosten die blijven, zoals een licentie',
            'Een extra pagina met de bronnen en met de naam van wie het project schatte',
            'Een bandbreedte: wat gebeurt er als het project minder oplevert?',
          ],
          answer: 'Een bandbreedte: wat gebeurt er als het project minder oplevert?',
          why: 'Valt de opbrengst iets tegen, dan duurt het terugverdienen meteen te lang. Met één getal zie je dat niet. Reken daarom ook met een lage en een hoge schatting. Dat heet een gevoeligheidsanalyse.',
        },
      ],
      parts: [
        {
          id: 'sens',
          title: 'Wat als het tegenvalt',
          model: { id: 'pm.intake.sensitivity.sens', after: 1 },
          teach: [
            'Stel, een businesscase zegt: baten €20.000 per jaar, terugverdientijd precies 3 jaar, de grens van het bedrijf. Wat als de baten tegenvallen? Een gevoeligheidsanalyse (sensitivity analysis) laat zien hoe de uitkomst verandert als een aanname anders uitvalt. Wat als de baten 25% lager zijn? Wat als het project twee maanden later start?',
            'Kies de twee of drie aannames waar het meest van afhangt en reken ze door. Vaak blijkt één aanname bepalend, bijvoorbeeld of de extra capaciteit verkocht kan worden. Daar hoort je diagnose zich op te richten. In DMAIC reken je hem bij de fasepoort van Analyse opnieuw door, nu de oorzaak bekend is.',
          ],
          why: [
            'Een enkel getal verbergt hoe breekbaar het is. Door één aanname tegelijk te verschuiven zie je welke de uitkomst het meest raakt, en dat is de aanname die je moet controleren.',
            'Je tijd is beperkt. Rekenen aan twee of drie aannames laat zien waar onderzoek de meeste zekerheid oplevert, in plaats van alles even grondig na te lopen.',
          ],
          simpler: [
            'Denk aan een tafel op vier poten. Je wiebelt even aan elke poot en ziet dat er één loszit. Daar schroef je, en je laat de andere met rust. Zo vind je wat telt.',
            'Denk aan een reis plannen met een krappe overstap. Mist de trein een paar minuten, dan haal je de aansluiting niet. Die ene overstap bepaalt je hele reis, dus je kijkt vooral daar naar.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'correct',
          title: 'Optimisme corrigeren met feiten',
          teach: [
            'Stel, twee eerdere projecten haalden maar 80% van hun geschatte baten. Dan is jouw nieuwe schatting waarschijnlijk ook te hoog. Mensen schatten baten structureel te hoog en kosten en tijd te laag. Dat heet optimisme-bias (optimism bias). Kahneman en Tversky noemden het de planningsdwaling (planning fallacy, 1979); Bent Flyvbjerg toonde met grote datasets aan dat de meeste grote projecten uitlopen.',
            'Zijn remedie heet referentieklasse-prognose (reference class forecasting): neem een referentieklasse, een groep vergelijkbare projecten, en kijk hoe die echt liepen. Pas je getallen daarop aan, in plaats van op je eigen beste schatting. Haalden ze 80%, reken dan met 80% van de nieuwe schatting.',
          ],
          why: [
            'Wie een plan maakt, ziet het plan en niet de dingen die misgaan. Eerdere projecten laten zien wat er echt misging, wat je zelf niet voorziet.',
            'Een schatting van een sponsor is een verwachting. De uitkomst van vergelijkbare projecten is een meting. Een meting weegt zwaarder dan een verwachting.',
          ],
          simpler: [
            'Denk aan iemand die schat dat de klus in een middag klaar is. De vorige keren duurde het steeds twee dagen. Je plant dus op twee dagen. Wat er eerder gebeurde, is een beter voorspeller dan zijn goede wil.',
            'Denk aan een vriend die altijd zegt dat hij er over tien minuten is en elke keer een halfuur te laat komt. Je rekent met die vertraging, niet met wat hij zegt.',
          ],
          ask: ['r3', 'r1'],
        },
        {
          id: 'npv',
          title: 'Euro’s van later terugrekenen',
          model: { id: 'pm.intake.sensitivity.npv', after: 1 },
          teach: [
            'Stel, je krijgt honderd euro vandaag of over drie jaar. Vandaag is beter: je kunt het nu beleggen, of lenen kost geld. Daarom rekenen financiële mensen vaak met netto contante waarde (net present value, NPV): toekomstige baten deel je door (1 + r) tot de macht van het jaar. De r is de disconteringsvoet (discount rate): het rendement dat het bedrijf minimaal verwacht. Die verschilt per bedrijf; 8 tot 10% is gangbaar, maar vraag het de controller.',
            'Een voorbeeld: investering €100.000, baten €50.000 per jaar, drie jaar, 8%. Jaar 1: 50.000 / 1,08 = €46.296. Jaar 2: 50.000 / 1,08² = €42.867. Jaar 3: €39.692. Samen €128.855, min de investering: NPV ongeveer €28.855. Positief betekent: meer dan het minimale rendement. Laat de controller rekenen; jij moet snappen wat het getal zegt.',
          ],
          why: [
            'Een euro die later komt, kun je nu niet inzetten en je loopt het risico dat hij niet komt. Terugrekenen zet alle euro’s op dezelfde plek in de tijd, zodat je ze eerlijk kunt optellen.',
            'De disconteringsvoet is de lat die het project moet halen. Blijft er na aftrek nog winst over, dan verslaat het project wat het bedrijf anders met het geld had kunnen doen.',
          ],
          simpler: [
            'Denk aan een spaarrekening. Een bedrag dat je nu hebt, groeit door rente. Een bedrag dat je pas later krijgt, heeft die groei gemist. Daarom is het nu iets waard en later minder.',
            'Denk aan het verschil tussen een taart nu en een taart over drie jaar. Je zou liever nu hebben. Wil je hem later toch, dan moet hij groter zijn. Dat extra stuk is de lat voor het project.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tell',
          title: 'Antwoord aan de financieel directeur',
          teach: [
            'Stel, de financieel directeur vraagt: “Hoe zeker is die terugverdientijd?” Antwoord in vier stappen: reken een tegenvaller door, zeg wat de terugverdientijd dan wordt, zeg dat het vooral van die baten afhangt, en stel voor klein te beginnen en te meten.',
            'Zo verandert een onzekere ja in een kleine, slimme stap: eerst een deel investeren en meten, daarna beslissen over de rest. Je geeft de directeur geen ontwijkend antwoord, maar een getal en een plan.',
          ],
          why: [
            'Een directeur die “niet zeker” hoort, vraagt zich af hoe erg het kan worden. Een getal voor het slechte geval beantwoordt die vraag, en een kleine proef begrenst het verlies.',
            'Meten voordat je alles investeert vervangt een schatting door een feit, en dat tegen een klein deel van de kosten.',
          ],
          simpler: [
            'Denk aan een nieuwe schoen die je wilt kopen voor een lange wandeltocht. Je loopt er eerst een rondje mee. Knelt hij, dan heb je geen groot bedrag verspild. Een kleine proef geeft je de zekerheid.',
            'Denk aan een vriend die vraagt of je zeker weet dat een restaurant goed is. Je zegt niet ja, je zegt: de recensies zijn goed, maar laten we eerst één gerecht proeven.',
          ],
          example: {
            kind: 'faded',
            text: 'Een investering in snelwisselsystemen op een spuitgietafdeling kost €60.000. De productiemanager verwacht €20.000 baten per jaar, dus een terugverdientijd van 3 jaar; de grens van het bedrijf is 3 jaar. Uit twee eerdere projecten in de fabriek blijkt dat de baten zo’n 25% lager uitvielen dan geschat. De financieel directeur vraagt: “Hoe zeker is die 3 jaar?”',
            ask: 'Reken de tegenvaller door en zeg wat je de financieel directeur antwoordt.',
            reveal: 'Met 25% lagere baten: €20.000 × 0,75 = €15.000 per jaar. Terugverdientijd: €60.000 / €15.000 = 4 jaar, boven de grens.\n\nAntwoord: “In de verwachting 3 jaar, precies op de grens. Vallen de baten tegen zoals bij de vorige twee projecten, dan 4 jaar. Het hangt dus vooral af van die baten. Mijn advies: eerst één machine ombouwen voor €15.000 en drie maanden meten. Dan weet je het voordat je de rest investeert.” Zo wordt een onzekere ja een kleine, slimme stap.',
          },
          ask: ['r6'],
        },
        {
          id: 'range',
          title: 'Een bandbreedte en het meningsverschil',
          teach: [
            'Stel, een verbeterproject levert baten ergens tussen €10.000 en €30.000 per jaar. Waar experts het over oneens zijn: sommigen vinden NPV voor kleine verbeterprojecten schijnprecisie, omdat de baten zelf onzeker zijn; zij gebruiken terugverdientijd met een bandbreedte. Anderen willen elk project op dezelfde manier vergelijken.',
            'Presenteer altijd een bandbreedte: laag, verwacht, hoog. Laag is wat er gebeurt als de baten tegenvallen, verwacht is je beste schatting, hoog is als ze meevallen. Scherpe vraag aan jezelf: “Bij welke tegenvaller wordt dit project een slecht idee, en hoe waarschijnlijk is dat?”',
          ],
          why: [
            'Een getal op de euro nauwkeurig suggereert een zekerheid die er niet is. Een bandbreedte laat de onzekerheid zien en laat de sponsor kiezen wat hij aandurft.',
            'Vergelijken op dezelfde manier maakt projecten eerlijk naast elkaar zetbaar, maar is zo precies als de zwakste schatting erin. Beide kanten zien iets wat de ander mist.',
          ],
          simpler: [
            'Denk aan een weersverwachting. “Morgen tussen tien en twintig graden” is eerlijker dan “zeventien graden”. Je neemt een jas mee en kunt je erop voorbereiden.',
            'Denk aan twee mensen die allebei een route naar de berg willen berekenen. De een rekent tot op de minuut, de ander kijkt naar het weer en rekent ruim. Allebei hebben een punt.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit is een conservatieve schatting.” Vraag dan: “Vergeleken met wat?”',
      recall: [
        {
          q: 'Voor een investering in nieuw gereedschap doe je een gevoeligheidsanalyse: je verandert een aanname en kijkt wat er met de uitkomst gebeurt. Welke vraag van de sponsor kun je daarmee beantwoorden?',
          options: [
            '“Hoeveel mag de opbrengst tegenvallen voordat het niet meer loont?”',
            '“Hoeveel van hun geschatte opbrengst haalden eerdere projecten?”',
            '“Hoeveel is de opbrengst van het derde jaar vandaag waard?”',
            '“Hoeveel blijft er over als de blijvende kosten eraf zijn?”',
          ],
          answer: '“Hoeveel mag de opbrengst tegenvallen voordat het niet meer loont?”',
          why: 'Je laat de opbrengst stap voor stap zakken en ziet waar de terugverdientijd te lang wordt. Eerdere projecten vertellen je hoe wáárschijnlijk zo’n tegenvaller is: een goede volgende vraag, maar een andere berekening. Kies de twee of drie aannames waar het meest van afhangt.',
        },
        {
          q: 'Een investering van €132.000 zou €40.000 per jaar opleveren. Uit vergelijkbare projecten blijkt dat de baten 40% lager uitvielen dan geschat. Wat is de terugverdientijd als je met die correctie rekent?',
          options: [
            '3,3 jaar',
            '5,5 jaar',
            '2,0 jaar',
            '4,6 jaar',
          ],
          answer: '5,5 jaar',
          why: 'De gecorrigeerde baten zijn €40.000 × 0,6 = €24.000 per jaar. €132.000 / €24.000 = 5,5 jaar, tegen 3,3 jaar op de eigen schatting. Je corrigeert de baten, niet de terugverdientijd.',
        },
        {
          q: 'Een project levert over drie jaar €50.000 op. De controller deelt dat bedrag door 1,08³ en rekent met zo’n €39.700. Een collega vindt dat onzin: het geld komt toch echt binnen? Wat is de reden van de controller?',
          options: [
            'De opbrengst valt in latere jaren vaak lager uit dan geschat',
            'Geld dat je nu hebt, kun je drie jaar laten renderen',
            'De machine is na drie jaar minder waard dan nu',
            'De blijvende kosten moeten nog van de opbrengst af',
          ],
          answer: 'Geld dat je nu hebt, kun je drie jaar laten renderen',
          why: 'Met 8 procent rendement groeit €39.700 in drie jaar tot €50.000. Voor het bedrijf zijn die twee dus evenveel waard. Een te mooie schatting is ook een echt probleem, maar die verbeter je met cijfers van eerdere projecten, niet met deze deling. Dit heet terugrekenen naar de contante waarde.',
        },
        {
          lintOk: 'Een hogere rente of een laag bedrag zijn echte manieren om voorzichtig te rekenen; de les kiest er een andere.',
          q: 'Je sponsor schat de opbrengst van een project op €40.000 per jaar. Twee eerdere projecten in de fabriek haalden 70% van hun schatting. Nu gaat het beter, zegt hij, maar zonder cijfers. Wat zet je in de businesscase?',
          options: [
            '€40.000, met een zin over de twee eerdere projecten erbij',
            '€40.000, met een hogere rente om voorzichtig te zijn',
            '€20.000, zodat het resultaat bijna zeker meevalt',
            '€28.000, met een laag en een hoog bedrag ernaast',
          ],
          answer: '€28.000, met een laag en een hoog bedrag ernaast',
          why: '70% van €40.000 is €28.000: zo liep het hier echt. Met een laag en een hoog bedrag erbij ziet iedereen hoeveel het kan schelen. Een zin naast €40.000 is eerlijk, maar mensen onthouden het bedrag. De helft nemen is ook een gok, alleen de andere kant op.',
        },
        {
          q: 'Je toetst de businesscase van een project met een gevoeligheidsanalyse. Welke vragen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat als de baten 25% lager uitvallen?',
            'Wat als het project twee maanden later start?',
            'Hoe vaak komt de consultant op bezoek?',
            'Bij welke tegenvaller wordt het project een slecht idee?',
          ],
          answers: [
            'Wat als de baten 25% lager uitvallen?',
            'Wat als het project twee maanden later start?',
            'Bij welke tegenvaller wordt het project een slecht idee?',
          ],
          why: 'Je draait steeds aan één ding: minder baten, een latere start. Zo zie je hoeveel er mis mag gaan voordat het project geld kost. Hoe vaak de consultant langskomt, verandert de som niet.',
        },
        {
          q: 'Je weet niet zeker hoeveel een project oplevert. Daarom maak je drie schattingen: laag, verwacht en hoog. Wat betekent elke schatting?',
          kind: 'match',
          pairs: [
            ['Laag', 'Zoveel levert het op als het tegenvalt'],
            ['Verwacht', 'Dit lijkt je het meest waarschijnlijk'],
            ['Hoog', 'Zoveel levert het op als het meevalt'],
          ],
          why: 'Samen laten de drie zien hoe onzeker je bent. Is het project ook bij de lage schatting nog de moeite waard, dan kun je met een gerust hart beginnen.',
        },
        {
          q: 'De financieel directeur vraagt hoe zeker je terugverdientijd is. Zet je antwoord in de goede volgorde.',
          kind: 'order',
          items: [
            'Reken door wat een tegenvaller van de baten doet',
            'Zeg wat de terugverdientijd dan wordt',
            'Zeg dat de uitkomst dus vooral van die baten afhangt',
            'Stel voor klein te beginnen en te meten',
          ],
          why: 'De directeur vroeg naar een getal, dus dat reken je eerst uit en noem je meteen. Dan snapt hij ook waarom de baten zo belangrijk zijn. Met een kleine proef kun je die daarna echt meten, voordat hij alles betaalt.',
        },
      ],
      situation: {
        scene: 'Je hebt als junior Lean-consultant met je manager een businesscase gemaakt voor een netbeheerder: een nieuwe planningswerkwijze moet 8% meer klussen per monteur per week opleveren. De sponsor wil het in de directie presenteren als “zekere besparing van €1,2 miljoen per jaar”.',
        ask: 'Wat adviseer je over die presentatie?',
        model: '“€1,2 miljoen is onze verwachting, en die mag je laten zien. Maar het hangt vooral af van die 8%. Bij 4% is het ongeveer de helft. Ik zou een bandbreedte laten zien: laag, verwacht, hoog, met waar het van afhangt. En een pilot in één regio om die 8% te toetsen. Dan sta je sterker als iemand doorvraagt.”',
        rubric: [
          'Benoemt de bepalende aanname',
          'Stelt een bandbreedte voor in plaats van één zeker getal',
          'Biedt een manier om de onzekerheid te verkleinen, zoals een pilot',
        ],
        pushback: {
          lines: ['“Een bandbreedte klinkt onzeker. De directie wil een getal.”', '“Als ik zeg dat het misschien de helft is, krijg ik het budget niet.”'],
          model: '“Je geeft ze ook een getal: €1,2 miljoen verwacht. De bandbreedte laat zien dat je weet waar het van afhangt, en dat maakt je geloofwaardiger als de financieel directeur doorvraagt. En met de pilot vraag je eerst een kleiner budget, met een duidelijk besluitmoment.”',
          rubric: [
            'Erkent dat de directie een getal wil',
            'Laat zien hoe de bandbreedte zijn geloofwaardigheid versterkt',
            'Biedt een kleinere eerste stap met een besluitmoment',
          ],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je een businesscase met een bandbreedte presenteert in plaats van één getal.',
      terms: [
        {
          term: 'Gevoeligheidsanalyse',
          def: 'Doorrekenen hoe de uitkomst verandert als een aanname anders uitvalt.',
        },
        {
          term: 'Optimisme-bias',
          def: 'De neiging baten te hoog en kosten en tijd te laag te schatten.',
        },
        {
          term: 'Referentieklasse',
          def: 'Een groep vergelijkbare eerdere projecten waarvan je de echte uitkomsten gebruikt om je eigen schatting te corrigeren (Flyvbjerg).',
        },
        {
          term: 'Netto contante waarde',
          def: 'Alle toekomstige baten en kosten teruggerekend naar geld van nu, min de investering.',
        },
        {
          term: 'Disconteringsvoet',
          def: 'Het minimale rendement waarmee je toekomstige euro’s terugrekent naar nu; verschilt per bedrijf.',
        },
      ],
    },
  ],
};

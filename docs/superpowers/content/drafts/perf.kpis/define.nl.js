// perf.kpis (Nederlands), onderwerp define (K4), DRAFT: Basis en Gevorderd; Werkkennis is de oude pm.perform.kpicard en wordt later herwerkt.
export default {
  lessons: [
    {
      id: 'perf.kpis.meaning',
      gist: 'Twee eerlijke mensen kunnen dezelfde week meten en op een ander cijfer uitkomen; een definitie met vier vragen voorkomt dat.',
      title: 'Een cijfer zonder definitie is een mening',
      pre: [
        {
          q: 'Twee planners van een netbeheerder melden voor dezelfde week het aandeel storingen dat binnen vier uur is hersteld: de een 92%, de ander 81%. Beiden halen de gegevens op hetzelfde moment uit hetzelfde systeem en rekenen netjes. Wat is de meest waarschijnlijke reden?',
          options: ['Ze hebben elk een andere regel voor wanneer de klok stopt', 'Een van beiden werkte met gegevens die nog niet waren bijgewerkt', 'Toeval: zo’n percentage schommelt van week tot week', 'De week was ongewoon, dus beide cijfers zijn onzeker'],
          answer: 'Ze hebben elk een andere regel voor wanneer de klok stopt',
          why: 'Bij gelijke gegevens en juist rekenen ligt het verschil in de regel: wat telt, en wanneer de klok start en stopt. Toeval of een ongewone week verklaart geen vaste kloof tussen twee mensen met dezelfde gegevens.',
        },
      ],
      parts: [
        {
          id: 'twopeople',
          title: 'Twee mensen, twee cijfers',
          teach: [
            'Een netbeheerder wil weten welk deel van de storingen binnen vier uur is hersteld. Planner Anna meldt voor week 12: 92%. Planner Bas meldt voor dezelfde week: 81%. Ze gebruiken hetzelfde systeem en geen van beiden maakt een rekenfout.\n\nHet verschil zit niet in het rekenen, maar in wat ze tellen. Anna start de klok bij de melding en stopt hem zodra de eerste klanten weer stroom hebben. Bas start ook bij de melding, maar stopt pas als alle klanten weer stroom hebben.',
            'Zo’n verschil leidt in het overleg tot een discussie over wie gelijk heeft, terwijl niemand ongelijk heeft. Het cijfer van Anna klopt voor haar regel, dat van Bas voor de zijne.\n\nDaarom is een cijfer zonder afgesproken definitie een mening: het vertelt iets over de regel van degene die het uitrekende, niet over het werk. Pas als de regel vastligt, praat je over het werk.',
          ],
          why: [
            'Een cijfer is het resultaat van keuzes: wanneer de klok start, wanneer hij stopt, wat meetelt. Liggen die keuzes niet vast, dan maakt iedereen ze zelf, en ontstaan er twee cijfers voor één week.',
            'Een discussie over wie gelijk heeft kost tijd en lost niets op, want beide cijfers kloppen. Pas met dezelfde regel wijst een verschil naar het werk in plaats van naar het rekenen.',
          ],
          simpler: [
            'Denk aan twee mensen die samen een wandeling maken. De een meet de afstand tot de top, de ander tot ze terug zijn bij de auto. Ze liepen samen, en toch noemen ze een andere afstand, omdat ze een ander eindpunt namen.',
            'Denk aan twee scheidsrechters die elk hun eigen regel voor buitenspel hanteren. Beiden fluiten eerlijk, en toch ruziën de spelers. Pas met één regel gaat het gesprek over het spel zelf.',
          ],
          ask: ['r0'],
        },
        {
          id: 'fourq',
          title: 'Vier vragen',
          teach: [
            'Een definitie die twee mensen op hetzelfde cijfer laat uitkomen heet een operationele definitie. Ze beantwoordt vier vragen. Wat telt er mee en wat niet? Hoe tel je: aantallen, uren, een percentage van wat? Wanneer: welke week, en wanneer start en stopt de klok? Uit welke bron komen de gegevens?\n\nBij Anna en Bas ontbrak het antwoord op “wanneer”: waar stopt de klok?',
            'De toets die je overal kunt gebruiken: geef de definitie aan twee mensen die elkaar niet spreken en laat ze dezelfde week uitrekenen. Komen ze op hetzelfde cijfer uit, dan is de definitie klaar. Zo niet, dan ontbreekt er nog een antwoord op een van de vier vragen.\n\nDe Amerikaanse kwaliteitsdenker W. Edwards Deming gaf dit idee een hoofdstuk in zijn boek Out of the Crisis (1986).',
          ],
          why: [
            'Elke vraag sluit een plek af waar twee mensen anders kunnen kiezen. Samen laten ze weinig ruimte over, dus komt iedereen op hetzelfde cijfer uit.',
            'Een toets met twee mensen laat zien wat jij zelf niet meer ziet: dingen die voor jou vanzelf spreken, maar voor een ander een keuze zijn.',
          ],
          simpler: [
            'Denk aan een recept. Wat, hoeveel, hoe lang en waarmee staan erin, anders kookt iedereen iets anders. De vier vragen zijn het recept van een cijfer.',
            'Denk aan een routebeschrijving die je een vriend geeft. Pas als die zonder te bellen aankomt, was de beschrijving goed. Een definitie is goed als de ander zonder navragen op hetzelfde cijfer uitkomt.',
          ],
          ask: ['r1', 'c0', 'c2'],
        },
        {
          id: 'late',
          title: 'Wat “te laat” betekent',
          teach: [
            'Veel bedrijven meten leverbetrouwbaarheid: het aandeel orders dat op tijd aankomt. “Op tijd” heeft drie mogelijke antwoorden. Tegen de datum die de klant vroeg? Tegen de datum die je eerst bevestigde? Of tegen de laatste nieuwe toezegging, nadat je de order al had opgeschoven?\n\nAlle drie zijn verdedigbaar. Maar ze geven een heel ander cijfer, en ze vertellen een ander verhaal over de klant.',
            'Een goede keuze begint bij de vraag welk besluit het cijfer ondersteunt. Wil de directie weten of klanten hun onderdelen krijgen wanneer ze erom vroegen? Meet dan tegen de gevraagde datum. Wil de planning weten of de eigen belofte wordt nagekomen? Dan tegen de eerst bevestigde datum. De nieuwe toezegging is vooral een planningsgegeven.',
          ],
          why: [
            'Elk van de drie antwoorden beschermt iets anders: de wens van de klant, de belofte van het bedrijf of de planning van vandaag. Daarom kiest niet elk bedrijf vanzelf dezelfde.',
            'Dezelfde order kan voor de directie een succes zijn en voor de klant een mislukking. Het besluit dat het cijfer ondersteunt bepaalt daarom welke datum de goede is.',
          ],
          simpler: [
            'Denk aan een pakket dat je bestelt. “Te laat” kan zijn: later dan jij wilde, later dan de webwinkel eerst zei, of later dan het laatste bericht van de bezorger. Eén levering, drie verschillende antwoorden.',
            'Denk aan je reis naar je werk. Wil je weten of je op tijd was voor de vergadering, dan kijk je hoe laat je aan tafel zat. Wil je weten of de trein op tijd reed, dan kijk je hoe laat hij aankwam. Welke tijd je neemt, hangt af van wat je wilt weten.',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderdelenfabrikant verzendt in een week 200 orderregels. Het cijfer “op tijd” hangt af van de datum waartegen je meet.\n\nTegen de gevraagde datum van de klant: 150 van de 200 regels op tijd, dus 75%.\nTegen de eerst bevestigde datum: 170 van de 200, dus 85%.\nTegen de laatste nieuwe toezegging: 190 van de 200, dus 95%.\n\nDe productie is in alle drie de gevallen dezelfde week. Alleen de regel verschilt. Voor de klant telt vooral het eerste cijfer. Het derde ziet er het mooist uit, maar wie een order opnieuw toezegt, wordt daarin niet meer afgerekend, terwijl de klant nog steeds wacht. Wat je ook kiest, schrijf het op met de vier vragen.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Welk cijfer is het nou? Het mijne of dat van jou?”',
      recall: [
        {
          q: 'Twee afdelingen melden voor dezelfde maand de doorlooptijd van een nieuwe aansluiting: 21 en 26 dagen. Beiden hebben juist gerekend. Wat vraag je als eerste?',
          options: ['Welk van de twee cijfers past het best bij het doel van dit jaar?', 'Wie van jullie heeft de gegevens het laatst bijgewerkt?', 'Op welke momenten laten jullie de klok starten en stoppen?', 'Kunnen jullie samen het gemiddelde van beide melden?'],
          answer: 'Op welke momenten laten jullie de klok starten en stoppen?',
          why: 'Bij twee juiste berekeningen ligt het verschil in de regel. Een gemiddelde van beide cijfers verbergt dat, en wie de gegevens het laatst bijwerkte verklaart geen vaste kloof.',
        },
        {
          q: 'Welke vier vragen beantwoordt een operationele definitie van een cijfer?',
          options: ['Wie rekent het uit, wie controleert het, wie meldt het, wie beslist erover?', 'Wat telt mee en wat niet, hoe tel je, wanneer, en uit welke bron komen de gegevens?', 'Welk doel heeft het cijfer, wie is eigenaar, wat is de grens, welke actie volgt?', 'Wat kost het meten, hoe lang duurt het, wie betaalt, wat levert het op?'],
          answer: 'Wat telt mee en wat niet, hoe tel je, wanneer, en uit welke bron komen de gegevens?',
          why: 'De definitie legt vast hoe het cijfer ontstaat. Doel, eigenaar en grens horen op de KPI-kaart, maar ze maken niet dat twee mensen op hetzelfde cijfer uitkomen.',
        },
        {
          q: 'Een fabrikant meldt 95% leverbetrouwbaarheid, maar klanten klagen over late orders. Welke vraag stel je als eerste?',
          options: ['Hoeveel klanten hebben er de afgelopen maand over geklaagd?', 'Wordt het cijfer wekelijks of maandelijks aan de directie gemeld?', 'Was het cijfer vorig jaar ook zo hoog, of lag het lager?', 'Tegen welke datum telt “op tijd”: de gevraagde of de beloofde?'],
          answer: 'Tegen welke datum telt “op tijd”: de gevraagde of de beloofde?',
          why: 'Tegen de laatste toezegging ziet het cijfer er goed uit terwijl de klant nog wacht. Het aantal klachten en de frequentie van melden zeggen niets over wat er wordt geteld.',
        },
        {
          kind: 'best',
          q: 'De directeur wil weten of klanten hun onderdelen krijgen wanneer ze erom vroegen. Welke datum is de beste om tegen te meten?',
          options: ['De datum waarop de order in de planning kwam', 'De laatste nieuwe datum die we de klant beloofden', 'De datum die de klant bij het bestellen vroeg', 'De datum die we de klant eerst bevestigden'],
          answer: 'De datum die de klant bij het bestellen vroeg',
          close: 'De datum die we de klant eerst bevestigden',
          why: 'De vraag gaat over wat de klant wilde, dus telt de gevraagde datum. De eerst bevestigde datum zou winnen als de directeur wil weten of de eigen belofte wordt gehouden.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder definieert “storing op tijd hersteld”. Koppel elke vraag aan de keuze die erbij hoort.',
          kind: 'match',
          pairs: [
            ['Wat telt mee?', 'Storingen op middenspanning en laagspanning'],
            ['Hoe tel je?', 'Het aandeel storingen binnen vier uur'],
            ['Wanneer?', 'De klok stopt als alle klanten stroom hebben'],
            ['Uit welke bron?', 'Het storingssysteem, niet de lijst van de monteurs'],
          ],
          why: 'Elke vraag krijgt een eigen antwoord: wat telt, de manier van tellen, het moment van start en stop en de bron. Samen laten ze twee mensen op hetzelfde cijfer uitkomen.',
        },
        {
          q: 'Een fabrikant definieert “op tijd”. Welke keuzes bepalen het cijfer en horen dus in de definitie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het doel dat de directie volgend jaar wil halen',
            'De datum waartegen je meet',
            'Of je orderregels of hele orders telt',
            'Wie het cijfer in het overleg toelicht',
            'Of een order met een deelzending als op tijd telt',
          ],
          answers: [
            'De datum waartegen je meet',
            'Of je orderregels of hele orders telt',
            'Of een order met een deelzending als op tijd telt',
          ],
          why: 'Datum, telling en deelzendingen veranderen het cijfer zelf. Het doel en degene die het toelicht horen bij de KPI-kaart, maar veranderen niet wat er wordt geteld.',
        },
        {
          q: 'Twee afdelingen melden voor dezelfde week een ander cijfer. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Vraag beide hoe ze het hebben uitgerekend',
            'Zet hun antwoorden op de vier vragen naast elkaar',
            'Zoek de vraag waarop ze anders antwoorden',
            'Kies samen één antwoord en schrijf het op',
          ],
          why: 'Eerst haal je de regels boven tafel, dan zoek je het verschil, en pas daarna kies je. Wie meteen kiest, discussieert over cijfers in plaats van over regels.',
        },
      ],
      situation: {
        scene: 'Je zit bij een onderdelenfabrikant. In de maandvergadering meldt de plantmanager 95% leverbetrouwbaarheid. De verkoopleider zegt dat klanten juist vaker klagen over late orders. Beiden kijken naar jou.',
        ask: 'Wat zeg je?',
        model: 'Ik kies geen kant, want beide cijfers kunnen kloppen. Ik vraag hoe “op tijd” is gedefinieerd en leg drie cijfers naast elkaar: tegen de gevraagde datum, de eerst bevestigde datum en de laatste toezegging. Dan stel ik voor één regel op te schrijven met de vier vragen, en die een maand vast te houden.',
        rubric: [
          'Kiest geen kant en stelt eerst de vraag naar de definitie',
          'Laat verschillende cijfers voor dezelfde week zien',
          'Stelt één opgeschreven regel voor met de vier vragen',
        ],
        pushback: {
          lines: [
            '“Het systeem geeft gewoon 95%. Daar is niets mis mee.”',
            '“Verkoop zoekt een excuus omdat ze hun eigen doel niet halen.”',
          ],
          model: '“Het systeem rekent zoals iemand het heeft ingesteld, en dat kan prima kloppen. Ik wil alleen zien tegen welke datum. Verkoop hoeft geen excuus te zoeken: als we drie versies naast elkaar leggen, zien we meteen waar het verschil zit.”',
          rubric: [
            'Erkent dat het systeemcijfer kan kloppen',
            'Vraagt naar de datum waartegen wordt gemeten',
            'Neemt het verwijt aan verkoop niet over en stelt de vergelijking voor',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit waarom twee eerlijke mensen dezelfde week kunnen meten en toch op een ander cijfer uitkomen.',
      terms: [
        { term: 'Operationele definitie', def: 'Een definitie die zo precies is dat twee mensen die dezelfde week meten op hetzelfde cijfer uitkomen: wat telt, hoe, wanneer en uit welke bron.' },
        { term: 'Gevraagde datum', def: 'De datum waarop de klant de order wilde hebben.' },
        { term: 'Eerst bevestigde datum', def: 'De datum die het bedrijf de klant als eerste beloofde.' },
        { term: 'Nieuwe toezegging', def: 'De laatste datum die het bedrijf de klant beloofde, nadat de order al was opgeschoven.' },
      ],
    },
    {
      id: 'perf.kpis.change',
      gist: 'Verander een definitie alleen als de oude een besluit misleidt, en houd de reeks leesbaar met naast elkaar meten, herberekenen of opnieuw beginnen.',
      title: 'Een definitie veranderen',
      pre: [
        {
          q: 'Een netbeheerder verandert de regel voor “storing hersteld”: de klok stopt voortaan bij volledig herstel in plaats van bij gedeeltelijk herstel. Het cijfer zakt in een maand van 94% naar 86%, terwijl het werk gelijk bleef. Wat is het grootste risico?',
          options: ['Dat de ploegen hun werk haastiger gaan doen om het cijfer op te krikken', 'Dat de daling als slechter werk wordt gelezen en het doel niet meer past', 'Dat de nieuwe regel lastiger is uit te leggen aan klanten en toezichthouders', 'Dat het systeem het cijfer niet meer automatisch kan berekenen of rapporteren'],
          answer: 'Dat de daling als slechter werk wordt gelezen en het doel niet meer past',
          why: 'Het werk veranderde niet, de regel wel. Een daling door de regel wordt snel als slechter werk gelezen, en een doel dat bij de oude regel hoort past niet meer. Gedrag en uitleg zijn kleinere risico’s.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Wat een wijziging kost',
          teach: [
            'Een definitie veranderen lijkt een kleine ingreep, maar het kost iets. De reeks van de afgelopen jaren hoort bij de oude regel, dus de trend breekt. Doelen en actiegrenzen zijn gekozen voor de oude regel en passen niet meer. En een daling door de nieuwe regel wordt snel gelezen als slechter werk.\n\nDe winst moet daar tegenover staan: een cijfer dat een besluit beter ondersteunt.',
            'Vraag daarom eerst: welk besluit gaat nu fout door de oude regel? Een goede reden is een regel die een besluit misleidt, zoals een klok die stopt bij gedeeltelijk herstel terwijl klanten nog zonder stroom zitten. Een slechte reden is smaak, een nieuwe manager of een nieuw systeem dat het anders doet. Kun je geen besluit noemen, laat de definitie dan staan.',
          ],
          why: [
            'Een cijfer bestaat uit meer dan een formule: ook de reeks, het doel en het vertrouwen van mensen hangen eraan. Wie de formule verandert, raakt ze alle drie.',
            'Een wijziging is alleen te verantwoorden als het cijfer er beter van wordt voor een besluit. Zonder zo’n besluit betaal je de kosten voor niets.',
          ],
          simpler: [
            'Denk aan een thermometer die je vervangt door een model dat anders meet. Het nieuwe getal is misschien beter, maar je oude temperatuurlijst past er niet meer naast, en je weet niet meer vanaf wanneer het koorts is.',
            'Denk aan verhuizen. Doe je het omdat de oude woning echt niet meer past, dan is de moeite het waard. Verhuis je omdat de buren anders zijn, dan betaal je de kosten zonder dat je beter woont.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'parallel',
          title: 'Twee definities naast elkaar',
          teach: [
            'De veiligste weg is een tijd beide definities naast elkaar te meten. Reken elke week het oude en het nieuwe cijfer uit en zet ze in één grafiek. Zo zie je hoe groot het verschil is en of het stabiel is.\n\nIs het verschil elke week ongeveer even groot, dan is het een verschuiving en kun je oud en nieuw naar elkaar vertalen. Wisselt het verschil sterk, dan meten de twee regels iets anders en is vertalen riskant.',
            'Houd de parallelle periode lang genoeg om de gewone schommelingen te zien, bijvoorbeeld een paar maanden in plaats van een paar weken. Zet het nieuwe doel op basis van die gegevens: neem het oude doel niet over, want dat hoort bij de oude regel.\n\nSluit de oude reeks af met een datum en een notitie, zodat niemand haar later nog bijwerkt.',
          ],
          why: [
            'Twee cijfers voor dezelfde weken laten het effect van de regel zien, los van het werk. Zo scheid je een sprong door de regel van echte verandering.',
            'Een doel is gekozen met de oude regel in gedachten. Alleen de parallelle gegevens laten zien welk niveau bij de nieuwe regel past.',
          ],
          simpler: [
            'Denk aan een nieuwe weegschaal die je naast de oude zet. Staat de nieuwe steeds even veel lager, dan weet je dat het de weegschaal is en niet jij. Verschilt het elke dag anders, dan klopt er iets niet.',
            'Denk aan een sportschool die de score van een oefening anders gaat tellen. Je oude record telt dan niet meer mee. Je meet eerst een tijdje opnieuw en zet daarna een nieuw doel.',
          ],
          ask: ['r1'],
        },
        {
          id: 'restate',
          title: 'De geschiedenis herschrijven of niet',
          teach: [
            'Er zijn drie manieren om de reeks leesbaar te houden. Herberekenen: je rekent de oude jaren opnieuw uit met de nieuwe regel, uit de ruwe gegevens. Een nieuwe reeks: je begint opnieuw en zegt eerlijk dat oud en nieuw niet te vergelijken zijn. Of beide reeksen laten lopen tot het oude doel is afgerond.\n\nJe kiest naar wat je nog hebt en wat je ermee wilt.',
            'Herberekenen kan alleen als de ruwe gegevens nog bestaan, zoals de tijdstippen van melding en herstel, en niet alleen de uitkomst per week. Pas cijfers uit het verleden nooit met de hand aan. Zet bij herberekende cijfers “herberekend met de nieuwe regel” en de datum.\n\nZijn de ruwe gegevens weg, begin dan een nieuwe reeks en zeg dat erbij.',
          ],
          why: [
            'Elke weg ruilt iets: herberekenen geeft een lange reeks maar kost werk en vraagt ruwe gegevens. Opnieuw beginnen is eerlijk en goedkoop, maar je verliest de trend.',
            'Een percentage per week kun je niet terugdraaien naar een andere regel, de losse gebeurtenissen wel. Handmatige correcties zijn niet na te gaan en schaden het vertrouwen.',
          ],
          simpler: [
            'Denk aan een fotoalbum bij een nieuw formaat. Je kunt alle oude foto’s opnieuw laten afdrukken, een nieuw album beginnen of beide albums bewaren. Dat hangt ervan af of je de negatieven nog hebt.',
            'Denk aan een bankrekening. Met alle losse transacties kun je het saldo opnieuw uitrekenen volgens een andere regel. Heb je alleen het saldo per maand, dan kan dat niet meer.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'plants',
          title: 'Fabrieken vergelijken',
          teach: [
            'Een concern vergelijkt drie fabrieken op leverbetrouwbaarheid. Fabriek A meet tegen de gevraagde datum, fabriek B tegen de laatste toezegging. Wie de cijfers naast elkaar zet, vergelijkt twee regels, niet twee fabrieken.\n\nVraag daarom eerst elke fabriek de vier vragen. Zijn de antwoorden gelijk, dan kun je vergelijken. Zijn ze anders, dan is vergelijken een keuze met een prijs.',
            'Je hebt drie wegen. Eén regel voor iedereen: vergelijkbaar, maar bij minstens één fabriek breekt de reeks. Elke fabriek houdt haar regel en vergelijkt alleen de eigen trend: dicht bij het werk, maar geen ranglijst. Of je rekent elke fabriek voor het concernrapport om naar één regel, mits de ruwe gegevens er zijn, en de eigen regel blijft voor het team.',
          ],
          why: [
            'Een vergelijking is pas eerlijk als de fabrieken hetzelfde meten. Anders wijst het verschil naar de regel in plaats van naar het werk.',
            'Vergelijkbaarheid en eigenaarschap trekken de andere kant op: één regel past het concern, een eigen regel past bij het werk van de fabriek. Je weegt wat het besluit nodig heeft.',
          ],
          simpler: [
            'Denk aan twee mensen die hun stappen tellen, de een met een telefoon, de ander met een horloge. De een telt fietsen mee, de ander niet. Wie de meeste stappen heeft, zegt dan niets over wie het meest beweegt.',
            'Denk aan een bedrijfsuitje. Iedereen hetzelfde menu is makkelijk te vergelijken. Ieder zijn eigen keuze past beter bij de smaak. Je kiest op wat de avond nodig heeft.',
          ],
          ask: ['r3'],
        },
        {
          id: 'system',
          title: 'Het nieuwe systeem',
          teach: [
            'Vaak verandert een definitie niet door een besluit, maar ongemerkt door een nieuw systeem: een nieuw ERP, een ander planningspakket of een nieuw dashboard. Het systeem rekent met zijn eigen standaard, en die vervangt stilletjes de regel op je KPI-kaart. De sprong lijkt dan een verandering in het werk.\n\nLoop vóór de ingebruikname elke KPI langs: vergelijk de kaart met wat het systeem uitrekent, over dezelfde weken, en laat de eigenaar tekenen voor het verschil.',
          ],
          why: [
            'Een systeem kiest standaardregels die niemand voor jouw cijfer heeft bedacht. Zonder vergelijking vooraf merk je het pas als het cijfer springt.',
          ],
          simpler: [
            'Denk aan een nieuwe telefoon die je agenda overneemt maar de vakantiedagen anders telt. Pas als je de oude en de nieuwe agenda naast elkaar legt, zie je dat een week is verschoven.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder stapt over op een nieuw storingssysteem. De KPI “storingen binnen vier uur hersteld” stond jaren tussen 93 en 95%. In de eerste maand met het nieuwe systeem staat hij op 86%. De ploegen hebben niet anders gewerkt. In het oude systeem stopte de klok bij gedeeltelijk herstel, in het nieuwe pas bij volledig herstel. De directeur vraagt of er iets mis is met de ploegen.',
            ask: 'Wat zeg je, en wat stel je voor?',
            reveal: 'Zeg eerst dat het verschil in de regel zit, en laat dat zien: reken de afgelopen maanden met beide regels uit, voor zover de ruwe tijdstippen bewaard zijn. Dan zie je hoeveel punten de regel kost en of dat verschil stabiel is.\n\nBeslis dan welke regel het besluit het best dient. Volledig herstel is voor de klant eerlijker, dus die regel houd je. Herbereken de historie als de tijdstippen er zijn; zijn ze er niet, begin dan een nieuwe reeks met een datum. Zet in beide gevallen het doel opnieuw. Houd beide cijfers een paar maanden in beeld, met een notitie, zodat de ploegen niet de schuld krijgen.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Sinds het nieuwe systeem staan we ineens rood, maar we werken echt niet anders.”',
      recall: [
        {
          q: 'Een nieuwe plantmanager is uit een vorige baan een andere regel voor uitval gewend en wil de definitie veranderen. Het huidige cijfer ondersteunt alle besluiten goed. Wat is je advies?',
          options: ['De regel invoeren, want een nieuwe leider heeft recht op eigen cijfers', 'Beide regels invoeren en de keuze aan de fabrieken zelf laten', 'De oude regel houden, want er gaat geen besluit fout door', 'De regel pas veranderen als de historie lang genoeg is'],
          answer: 'De oude regel houden, want er gaat geen besluit fout door',
          why: 'Een wijziging kost reeks, doelen en vertrouwen en is alleen te verantwoorden als een besluit er beter van wordt. Smaak of gewenning is dat niet.',
        },
        {
          q: 'Je draait drie maanden de oude en de nieuwe regel naast elkaar. Het nieuwe cijfer ligt elke week ongeveer vier punten lager. Wat concludeer je?',
          options: ['Het werk is vier punten slechter geworden, want het verschil blijft bestaan', 'De nieuwe regel is onbetrouwbaar, want hij wijkt af van de oude', 'Een vaste verschuiving door de regel, dus oud en nieuw zijn te vertalen', 'Drie maanden zijn te weinig om iets te kunnen zeggen over de regel'],
          answer: 'Een vaste verschuiving door de regel, dus oud en nieuw zijn te vertalen',
          why: 'Een verschil dat elke week even groot is, komt door de regel en niet door het werk. Daardoor kun je het doel en de oude reeks omrekenen.',
        },
        {
          kind: 'best',
          q: 'De ruwe tijdstippen van melding en herstel zijn drie jaar bewaard. De directeur wil één lange, vergelijkbare reeks voor het jaarverslag. Wat is de beste aanpak?',
          options: ['De drie jaar herberekenen met de nieuwe regel en dat vermelden', 'Een nieuwe reeks beginnen en de oude afsluiten met een notitie', 'Oude en nieuwe cijfers als één doorlopende lijn tonen', 'De nieuwe cijfers tonen en het verschil niet noemen'],
          answer: 'De drie jaar herberekenen met de nieuwe regel en dat vermelden',
          close: 'Een nieuwe reeks beginnen en de oude afsluiten met een notitie',
          why: 'Met de ruwe tijdstippen kun je de historie eerlijk herberekenen en blijft de trend leesbaar. Een nieuwe reeks is goed als die gegevens ontbreken, maar kost hier de trend. Eén doorlopende lijn mengt twee regels en laat de sprong lezen als ander werk.',
        },
        {
          q: 'Fabriek A meet leverbetrouwbaarheid tegen de gevraagde datum en fabriek B tegen de laatste toezegging. Het concern wil een ranglijst. Wat is de eerste stap?',
          options: ['De ranglijst maken en het verschil in een voetnoot melden', 'Beide fabrieken omrekenen naar één regel, uit de ruwe orderdata', 'Het gemiddelde van de twee regels als concernregel nemen', 'De fabriek met het laagste cijfer haar regel laten aanpassen'],
          answer: 'Beide fabrieken omrekenen naar één regel, uit de ruwe orderdata',
          why: 'Een ranglijst op twee regels rangschikt de regels. Eerst één regel op dezelfde ruwe gegevens, dan pas vergelijken.',
        },
        {
          q: 'Twee weken voor de ingebruikname van een nieuw planningssysteem vraagt de projectleider wat jij als adviseur nog moet doen voor de KPI’s. Wat zeg je?',
          options: ['Na de start de grafieken op sprongen controleren en bijsturen', 'De KPI-kaarten bijwerken naar de standaardregels van het nieuwe systeem', 'De doelen nu al bijstellen voor het nieuwe systeem', 'De KPI’s vooraf over dezelfde weken in beide systemen uitrekenen'],
          answer: 'De KPI’s vooraf over dezelfde weken in beide systemen uitrekenen',
          why: 'Vooraf vergelijken laat zien welke regels het systeem stilletjes verandert. Na de start controleren is te laat, de kaart aanpassen aan het systeem laat de standaard beslissen in plaats van het besluit, en een doel bijstellen kan pas als je het verschil kent.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze redenen zijn goede redenen om een definitie te veranderen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De nieuwe manager vindt de oude regel onhandig',
            'De oude regel laat een besluit verkeerd uitvallen',
            'Het cijfer staat al een jaar op groen',
            'Klanten ervaren iets anders dan het cijfer zegt',
            'Het nieuwe systeem heeft een andere standaardregel',
          ],
          answers: [
            'De oude regel laat een besluit verkeerd uitvallen',
            'Klanten ervaren iets anders dan het cijfer zegt',
          ],
          why: 'Een goede reden is dat het cijfer een besluit misleidt. Smaak, een nieuwe standaard van het systeem en een groen cijfer zijn geen reden op zich.',
        },
        {
          q: 'Koppel elke situatie aan de aanpak die erbij past.',
          kind: 'match',
          pairs: [
            ['De ruwe tijdstippen zijn bewaard', 'De geschiedenis herberekenen met de nieuwe regel'],
            ['Alleen de weekuitkomsten zijn bewaard', 'Een nieuwe reeks beginnen en dat vermelden'],
            ['De nieuwe regel is nog niet beproefd', 'Een periode oud en nieuw naast elkaar meten'],
            ['Het oude doel loopt nog een jaar', 'Beide reeksen laten lopen tot het doel is afgerond'],
          ],
          why: 'Wat je nog hebt en wat je wilt bepaalt de weg: herberekenen vraagt ruwe gegevens, een nieuwe reeks past zonder gegevens, naast elkaar meten past bij onzekerheid, en samen laten lopen bij een lopend doel.',
        },
        {
          q: 'Een nieuw systeem gaat in gebruik. Zet de stappen voor een KPI in de goede volgorde.',
          kind: 'order',
          items: [
            'Reken de KPI over dezelfde weken uit in het oude en het nieuwe systeem',
            'Leg het verschil naast de KPI-kaart',
            'Laat de eigenaar kiezen: de kaart of het systeem aanpassen',
            'Zet een notitie op de grafiek bij de ingangsdatum',
          ],
          why: 'Eerst meet je het verschil, dan leg je het naast de regel, dan beslist de eigenaar en pas daarna markeer je de grafiek. Zo is de sprong uitgelegd voordat iemand hem ziet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een onderdelenfabrikant met drie fabrieken. De directeur van fabriek 2 wil de leverbetrouwbaarheid anders definiëren: niet meer tegen de gevraagde datum, maar tegen de eerst bevestigde. Het cijfer gaat dan van 78% naar 90%. Dat wil de directeur in het kwartaalverslag.',
        ask: 'Wat zeg je?',
        model: 'Ik vraag eerst welk besluit nu fout gaat door de huidige regel. Is er geen, dan houd ik de huidige regel. Is er wel een, dan stel ik voor twee kwartalen beide cijfers te tonen, de historie uit de orderdata te herberekenen en het doel opnieuw te zetten. De 90% is dan geen winst, maar een andere maat.',
        rubric: [
          'Vraagt welk besluit nu fout gaat door de oude regel',
          'Stelt oud en nieuw naast elkaar voor en herberekening uit de orderdata',
          'Benoemt dat de stijging door de regel komt en het doel opnieuw gezet moet worden',
        ],
        pushback: {
          lines: [
            '“Het cijfer is nu laag en het verslag is volgende week. Ik wil gewoon het cijfer dat klopt.”',
            '“Als we twee cijfers laten zien, begrijpt niemand het meer.”',
          ],
          model: '“Ik snap dat het verslag eraan komt. Maar als alleen het nieuwe cijfer in beeld staat, vraagt iemand over een kwartaal waarom het opeens 12 punten hoger is. Eén zin onder de grafiek en beide cijfers voor twee kwartalen laten zien dat je de regel hebt veranderd en niet het werk.”',
          rubric: [
            'Erkent de tijdsdruk van het verslag',
            'Noemt dat een sprong zonder uitleg later vragen oproept',
            'Stelt een korte toelichting en beide cijfers voor',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom je een definitie niet zomaar verandert, en hoe je de reeks leesbaar houdt als het toch moet.',
      terms: [
        { term: 'Naast elkaar meten', def: 'Een periode het oude en het nieuwe cijfer voor dezelfde weken uitrekenen, om het effect van de regel te zien.' },
        { term: 'Herberekenen', def: 'De oude jaren uit de ruwe gegevens opnieuw uitrekenen met de nieuwe regel, zodat de reeks doorloopt.' },
        { term: 'Nieuwe reeks', def: 'Opnieuw beginnen met de nieuwe regel en erbij zeggen dat oud en nieuw niet te vergelijken zijn.' },
      ],
    },
  ],
};

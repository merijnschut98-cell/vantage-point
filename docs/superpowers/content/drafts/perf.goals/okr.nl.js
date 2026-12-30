// perf.goals (Nederlands, concept): onderwerp G4 OKR (`okr`), vier niveaus, bewijsniveau C voor de methode: een objective met kernresultaten, een kleine set schrijven, toezeggen of reiken, koppelen aan beloning.
// Niveaus: Basis (okrbasics) leert wat een objective en een kernresultaat zijn en waar OKR vandaan komt. Werkkennis (okrwrite) schrijft, volgt en scoort de set van één team. Gevorderd (okrstretch) beslist welk soort kernresultaat, hoe OKR’s naast KPI’s staan en wanneer niet. Expert (okrpay) weegt beloning, ritueel, afbouwen en het bewijs.
export default {
  lessons: [
    // Basis. Voegt toe (vanaf niets): de woorden objective en kernresultaat, uitkomst tegenover taak, het kwartaal, de herkomst en een eerlijk woord over bewijs.
    {
      id: 'perf.goals.okrbasics',
      gist: 'Een objective zegt in woorden waar je heen wilt; een paar kernresultaten laten in cijfers zien of je er bent.',
      title: 'Een objective, drie kernresultaten',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team schrijft een OKR. Welke hiervan is een kernresultaat?',
          options: ['Het team worden dat klanten vertrouwen', 'Een wekelijks klachtenoverleg', 'Herhaalbezoeken van 12% naar 8%', 'Een werkinstructie voor reparaties'],
          answer: 'Herhaalbezoeken van 12% naar 8%',
          why: 'Een kernresultaat is een uitkomst die je kunt meten. “Het team worden dat klanten vertrouwen” is een objective; het overleg en de werkinstructie zijn taken.',
        },
      ],
      parts: [
        {
          id: 'pair',
          title: 'Doel en kernresultaat',
          teach: [
            'OKR staat voor objectives and key results: doelen en kernresultaten. De objective zegt in gewone woorden waar je heen wilt: “Klanten kunnen op ons reparatiebezoek rekenen.” De kernresultaten zeggen met cijfers hoe je dat merkt: reparaties die in één bezoek klaar zijn van 70% naar 85%.\n\nVaak zijn het er ongeveer drie per objective. De gids van Google raadt dat aan.',
          ],
          why: [
            'Woorden geven richting en zijn makkelijk te onthouden. Cijfers voorkomen dat iedereen zelf bepaalt dat het goed ging.',
          ],
          simpler: [
            'Stel, je wilt fitter worden. Die wens is de objective. Vijf kilometer wandelen zonder rust en zeven uur slapen zijn waaraan je het zou merken.',
          ],
          ask: ['r0'],
        },
        {
          id: 'outcome',
          model: { id: 'perf.goals.okrbasics.outcome', after: 0 },
          title: 'Uitkomst, geen taak',
          teach: [
            'Een kernresultaat beschrijft wat er anders is, niet wat je hebt gedaan. “Alle monteurs trainen” is een taak: je kunt hem afronden zonder dat er iets verandert. “Reparaties in één bezoek klaar van 70% naar 85%” is een uitkomst.\n\nDe taken tellen wel. Ze staan in het actieplan onder het kernresultaat, en je mag ze vervangen als ze niet werken.',
          ],
          why: [
            'Is de taak het doel, dan is het team klaar als de taak klaar is. Is de uitkomst het doel, dan zoekt het door tot er iets verandert.',
          ],
          simpler: [
            'Denk aan de dokter. “Pillen geslikt” is wat je deed. “De bloeddruk is omlaag” is wat je wilde. Alleen het tweede zegt dat de behandeling werkt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cycle',
          title: 'Vaak een kwartaal',
          teach: [
            'Veel organisaties stellen OKR’s voor een kwartaal, drie maanden, en kijken dan terug: wat hebben we gehaald, en wat nemen we mee? De gids van Google beschrijft OKR’s per jaar én per kwartaal.\n\nWat je leerde bij het onderwerp Doelen door de organisatie geldt ook hier: de OKR van een team moet laten zien wat het doet voor het doel erboven.',
          ],
          why: [
            'Een jaar is lang om te ontdekken dat een keuze verkeerd was. Drie maanden is kort genoeg om bij te sturen en lang genoeg om iets te bewegen.',
          ],
          simpler: [
            'Denk aan een lange wandeling met een paar punten waar je op de kaart kijkt. Kijk je pas aan het eind, dan kost een verkeerde afslag je de hele dag.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'origin',
          title: 'Waar het vandaan komt',
          teach: [
            'Het idee bouwt voort op management by objectives (MBO) van Drucker. Bij Intel werkte Andy Grove het uit tot doelen met kernresultaten, beschreven in High Output Management (1983). John Doerr leerde het bij Intel, bracht het in 1999 naar Google en maakte het breed bekend met Measure What Matters (2018).',
            'Wat is het waard? De onderbouwing van OKR als geheel bestaat vooral uit praktijkboeken en verhalen van bedrijven. Zie het als een werkwijze waar klanten om vragen, niet als een bewezen recept. Het onderzoek naar doelen, in het eerste onderwerp van deze module, zegt meer.',
          ],
          why: [
            'De ouder kennen helpt: veel van wat bij MBO goed of fout gaat, kan bij OKR ook gebeuren.',
            'Een bekende gebruiker als Google zegt dat de methode bekend is. Het zegt niet dat de methode het succes veroorzaakte.',
          ],
          simpler: [
            'Denk aan een familierecept dat doorgegeven is en een nieuwe naam kreeg. Weet je wie het eerst had, dan weet je welke fouten al gemaakt zijn.',
            'Denk aan een hardloopschoen van een kampioen. Kampioenen kunnen er dus op lopen; dat jij er sneller van wordt, weet je niet.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen ploeg storingsmonteurs bij een netbeheerder, voor één kwartaal.\n\nObjective: klanten kunnen op ons reparatiebezoek rekenen.\n\nKernresultaat 1: reparaties in één bezoek klaar van 70% naar 85%.\n\nKernresultaat 2: bezoeken die binnen het afgesproken tijdvak beginnen van 80% naar 92%.\n\nKernresultaat 3: klachten over reparaties van 30 naar 20 per maand.\n\nActie, geen kernresultaat: elke ochtend de onderdelen in de bus controleren.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je in projecten hoort: “Is dat een resultaat, of gewoon iets van je takenlijst?”',
      recall: [
        {
          q: 'Welke rol hebben de kernresultaten in een OKR?', hint: 'Vraag je af hoe je na drie maanden weet of het gelukt is.',
          options: ['Ze sommen de projecten op die het team dit kwartaal gaat doen', 'Ze maken met metingen duidelijk of je doel echt dichterbij komt', 'Ze beschrijven in inspirerende woorden waar het team wil uitkomen', 'Ze leggen vast wie voor welk deel van de objective wordt betaald'],
          answer: 'Ze maken met metingen duidelijk of je doel echt dichterbij komt',
          why: 'De objective geeft in woorden de richting; de kernresultaten maken die controleerbaar.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Onder een doel staat als meetbaar resultaat: “5S invoeren in het magazijn”, een methode voor een opgeruimde werkplek. Wat is de beste verbetering?',
          kind: 'best',
          options: ['Een datum toevoegen waarop de 5S-training klaar moet zijn', '“Zoektijd per onderdeel van gemiddeld 6 naar 3 minuten”', '“5S invoeren in het magazijn en in de werkplaats”', '“Minstens 80% scoren op de maandelijkse 5S-audit”'],
          answer: '“Zoektijd per onderdeel van gemiddeld 6 naar 3 minuten”',
          close: '“Minstens 80% scoren op de maandelijkse 5S-audit”',
          why: 'Dit zegt wat er in het werk anders moet zijn. Een auditscore laat zien dat 5S gevolgd wordt, niet dat het helpt.',
        },
        {
          q: 'Een OKR is een doel in woorden met een paar meetbare resultaten. Waarom stellen veel organisaties die per kwartaal en niet alleen per jaar?',
          options: ['Zodat de kernresultaten klein genoeg zijn om in een keer af te ronden', 'Omdat een verbetering na drie maanden klaar hoort te zijn', 'Zodat een verkeerde keuze al vroeg blijkt en te herstellen is', 'Zodat managers hun mensen vier keer per jaar kunnen beoordelen'],
          answer: 'Zodat een verkeerde keuze al vroeg blijkt en te herstellen is',
          why: 'Een kortere cyclus geeft meer momenten om te leren en bij te sturen. Het belooft niet dat het werk dan af is.',
        },
        {
          q: 'Een klant zegt: “Google gebruikt OKR’s, dus ze zijn bewezen.” Wat is het beste antwoord?',
          kind: 'best',
          options: ['“Klopt, zo’n bedrijf gebruikt geen ongeteste methode.”', '“Het zegt wie het gebruikt, niet waardoor ze succes hebben.”', '“Google maakt software, dus in een fabriek werkt OKR niet.”', '“OKR is weerlegd, dus we kunnen beter iets anders kiezen.”'],
          answer: '“Het zegt wie het gebruikt, niet waardoor ze succes hebben.”',
          close: '“Google maakt software, dus in een fabriek werkt OKR niet.”',
          why: 'Gebruik door een succesvol bedrijf is geen test. Er is ook geen reden om te zeggen dat het elders niet kan werken.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Welke hiervan zijn kernresultaten en geen taken? Kies alle goede antwoorden.',
          kind: 'all',
          options: ['Omsteltijd van 50 naar 30 minuten', 'Uitval van 4% naar 3% van de delen', 'Twee verbeterworkshops gaan houden', 'Een nieuwe labelprinter aanschaffen', 'Late orders van 40 naar 15 per week'],
          answers: ['Omsteltijd van 50 naar 30 minuten', 'Uitval van 4% naar 3% van de delen', 'Late orders van 40 naar 15 per week'],
          why: 'De kernresultaten zeggen wat er daarna anders is. Workshops en een printer zijn dingen die je doet of koopt.',
        },
        {
          q: 'Koppel elke regel aan zijn plek in een OKR-set.',
          kind: 'match',
          pairs: [
            ['“De nachtploeg begint zonder verrassingen”', 'Objective'],
            ['“Ongeplande stops in het eerste uur van 9 naar 4”', 'Kernresultaat'],
            ['“Een checklist voor de overdracht schrijven”', 'Actie eronder'],
          ],
          why: 'Een richting in woorden, een gemeten uitkomst en iets wat je doet om er te komen.',
        },
        {
          q: 'Doelen met meetbare resultaten (OKR’s) zijn niet in één keer bedacht. Zet deze gebeurtenissen in de volgorde waarin ze gebeurden.',
          kind: 'order',
          items: ['Drucker schrijft over management by objectives', 'Grove beschrijft doelen met kernresultaten', 'Doerr brengt de aanpak naar Google', 'Measure What Matters verschijnt'],
          why: 'Van 1954, via Intel en het boek uit 1983, naar 1999 en 2018.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant laat de onderhoudsmanager je zijn eerste OKR zien. Objective: “Beter onderhoud.” Kernresultaten: “een smeerronde starten”, “twee monteurs opleiden”, “een trillingsmeter kopen”.',
        ask: 'Wat doe je met hem?',
        model: 'Ik zou zeggen dat dit goede acties zijn, en vragen wat er anders moet zijn als ze klaar zijn. Misschien minder ongeplande stops op de twee slechtste machines, of kortere reparatietijden. We halen het huidige niveau uit het storingslogboek, kiezen een niveau voor dit kwartaal en zetten zijn drie punten eronder als acties. De objective kan dan zeggen voor wie: “Productie kan op lijn 1 en 2 rekenen.”',
        rubric: [
          'Scheidt de acties van de uitkomsten zonder de acties af te wijzen',
          'Vraagt wat er anders moet zijn en waar het huidige cijfer vandaan komt',
          'Laat de objective iets zeggen dat iemand herkent',
        ],
        pushback: {
          lines: [
            'De acties kan ik beloven. Minder storingen niet.',
            'Het is gewoon mijn takenlijst anders opgeschreven, toch?',
          ],
          model: 'Dat snap ik, een cijfer voelt als een belofte. Daarom spreken we af wat jij in de hand hebt, en mag je de acties wijzigen als de stops niet dalen. Een takenlijst is klaar als de vinkjes staan; dit is klaar als productie het merkt. Zullen we samen een half uur naar het storingslogboek van vorig kwartaal kijken?',
          rubric: [
            'Neemt de zorg over het beloven van een resultaat serieus',
            'Legt het verschil tussen een lijst en een resultaat gewoon uit',
            'Biedt een kleine volgende stap met gegevens aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een objective en een kernresultaat zijn, met een voorbeeld uit een werkplaats.',
      terms: [
        { term: 'Objective', def: 'Waar je heen wilt; in OGSM en OKR een korte zin in woorden.' },
        { term: 'Kernresultaat', def: 'Een meetbare uitkomst die laat zien of de objective dichterbij komt.' },
        { term: 'OKR', def: 'Objectives and key results: een paar doelen, elk met een paar meetbare resultaten, in een vaste cyclus bekeken.' },
      ],
    },
    // Werkkennis. Voegt toe: de set van één team schrijven: een zwak kernresultaat herschrijven, van baseline naar niveau, wekelijks inchecken, aan het eind scoren.
    {
      id: 'perf.goals.okrwrite',
      gist: 'Schrijf weinig kernresultaten van baseline naar niveau, kijk er wekelijks naar en scoor om te leren, niet om te oordelen.',
      title: 'Een kleine OKR-set schrijven',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team wil een kernresultaat over late leveringen. Welke formulering is het bruikbaarst?',
          options: ['Veel harder werken aan op tijd leveren', 'Flink minder orders te laat gaan leveren dan nu', 'Op tijd geleverd van 80% naar 90% voor 31 maart', 'Wekelijks overleggen over late orders'],
          answer: 'Op tijd geleverd van 80% naar 90% voor 31 maart',
          why: 'Het geeft het niveau nu, het niveau om te halen en een datum, dus iedereen kan het controleren.',
        },
      ],
      parts: [
        {
          id: 'rewrite',
          title: 'Herschrijf de takenlijst',
          teach: [
            'Eerste versies lezen vaak als een takenlijst. Vraag bij elke regel: “En als dat gedaan is, wat is er dan anders?” Vraag door tot je iets hebt dat je kunt tellen of meten.\n\n“Toolboxmeetings houden” wordt “gemelde bijna-ongevallen van 2 naar 10 per maand”. Kijk dan goed: meer meldingen kan precies zijn wat je wilt, dus zeg welke richting goed is.',
          ],
          why: [
            'De vraag verlegt de aandacht van inspanning naar effect, en laat vaak zien dat niemand het effect al had benoemd.',
          ],
          simpler: [
            'Neem “de garage opruimen”. Vraag wat er daarna anders is: de auto past erin. Nu weet je wat je eerst doet en wanneer je klaar bent.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'level',
          title: 'Van baseline naar niveau',
          teach: [
            'Schrijf elk kernresultaat als: cijfer, van het niveau nu, naar het niveau dat je wilt, voor wanneer. Het niveau nu is de baseline, uit de laatste weken, niet uit de beste week.\n\nNog geen gegevens? Dan mag het eerste kernresultaat zijn dat je een baseline hebt: “twee weken stoptijden genoteerd op lijn 3”. Dit is ons advies; strikt genomen is het een oplevering, dus vervang het zodra je het cijfer hebt.',
          ],
          why: [
            'Zonder begin kan niemand zeggen hoe groot de stap is, of later of er iets bewogen is.',
          ],
          simpler: [
            'Denk aan afvallen. “Minder wegen” zegt weinig. Je gaat eerst op de weegschaal staan en noemt dan een getal en een maand.',
          ],
          ask: ['r1'],
        },
        {
          id: 'checkin',
          title: 'De wekelijkse check-in',
          teach: [
            'Een set die je in januari schrijft en in april leest, stuurt niets. Spreek een korte check-in af, bijvoorbeeld wekelijks: waar staat elk cijfer, wat hebben we geprobeerd, wat doen we nu, wie heeft hulp nodig?\n\nGebruik het overleg dat het team al heeft. Hoe zo’n overleg een vaste agenda en actielijst krijgt, staat in de les Een ritme dat blijft draaien van de module Ritme en overleg. De check-in is geen verslag aan de baas: hier past het team zijn acties aan.',
          ],
          why: [
            'Feedback is een van de voorwaarden waaronder doelen werken, zoals niveau 2 van het eerste onderwerp laat zien. In de check-in krijgt het team die.',
          ],
          simpler: [
            'Denk aan soep koken. Je proeft onderweg, nu je nog iets kunt toevoegen, en niet pas als hij op tafel staat.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'score',
          model: { id: 'perf.goals.okrwrite.score', after: 0 },
          title: 'Scoren aan het eind',
          teach: [
            'Aan het eind van het kwartaal geef je elk kernresultaat een score. Google scoort van 0,0 tot 1,0, waarbij 1,0 volledig gehaald is, en de gids zegt dat OKR’s niet hetzelfde zijn als de beoordeling van mensen.\n\nEen eenvoudige manier, van ons: welk deel van de afstand van baseline naar niveau hebben we afgelegd? Praat dan over waarom, en wat naar de volgende set gaat. Het gesprek is meer waard dan de score.',
          ],
          why: [
            'Een score zonder gesprek leert niets. Een score die meetelt in een beoordeling leert mensen veiligere doelen te schrijven.',
          ],
          simpler: [
            'Denk aan een team dat een wedstrijd nabespreekt. De uitslag lees je in een seconde; wat volgende week anders gaat, komt uit het gesprek.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen onderhoudsploeg. Kernresultaat: gemiddelde reparatietijd op de vullijn van 90 naar 60 minuten.\n\nAan het eind van het kwartaal is het 70 minuten. De af te leggen afstand was 30 minuten; 20 zijn gedaan, dus ongeveer 0,7.\n\nWaarom: de onderdelenkast bij de lijn hielp; de ontbrekende tekeningen zijn niet gemaakt. Volgende set: eerst de tekeningen.\n\nOf 0,7 goed is, hangt af van wat vooraf is afgesproken. Dat is niveau 3 van dit onderwerp.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je in projecten hoort: “En als je dat gedaan hebt, wat is er dan anders?”',
      recall: [
        {
          q: 'Een kernresultaat luidt “alle operators de kwaliteitstraining geven”. Wat is de beste vraag om het te herschrijven?',
          kind: 'best',
          options: ['“Wie gaat de training geven, en in welke week?”', '“Wat moet er na de training in het werk anders zijn?”', '“Hoeveel operators hebben de training al gehad?”', '“Kan de training voor het eind van het kwartaal klaar?”'],
          answer: '“Wat moet er na de training in het werk anders zijn?”',
          close: '“Hoeveel operators hebben de training al gehad?”',
          why: 'Dit gaat van de taak naar het effect. Wie getrainde mensen telt, meet nog steeds de taak.',
        },
        {
          q: 'Een team heeft nog geen cijfer voor de wachttijd bij het laaddock. Wat is de beste eerste stap?',
          kind: 'best',
          options: ['Een niveau kiezen dat goed klinkt en het aan het eind aanpassen', 'De wachttijd korte tijd noteren en dan het niveau kiezen', 'De wachttijd weglaten tot het bedrijfssysteem die kan meten', 'Het niveau overnemen dat een dock op een andere locatie koos'],
          answer: 'De wachttijd korte tijd noteren en dan het niveau kiezen',
          close: 'Het niveau overnemen dat een dock op een andere locatie koos',
          why: 'Een korte eigen meting geeft een bruikbaar begin. Een andere locatie heeft andere vrachtwagens, ruimte en tijden.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team heeft kwartaaldoelen met meetbare resultaten en houdt elke week een korte check-in. Waarvoor is die check-in vooral bedoeld?', hint: 'Denk aan het verschil met een verslag aan de baas.',
          options: ['De manager melden welke taken zijn afgevinkt', 'De resultaten een eindscore geven nu het nog vers is', 'Sturen: cijfers bekijken en bijdraaien nu het nog kan', 'Nieuwe doelen toevoegen als het team uren over heeft'],
          answer: 'Sturen: cijfers bekijken en bijdraaien nu het nog kan',
          why: 'Het is het moment om te sturen. Een lijst met vinkjes zegt niets over de cijfers.',
        },
        {
          q: 'Aan het eind van het kwartaal geeft een team elk meetbaar resultaat een score van 0 tot 1. Eén resultaat krijgt 0,4. Wat is het beste om met die score te doen?',
          kind: 'best',
          options: ['Als deelresultaat in de beoordeling van de teamleden zetten', 'De score verhogen, want het team heeft zichtbaar hard gewerkt', 'Vragen wat het tegenhield en dat meenemen in de volgende set', 'Hetzelfde kernresultaat ongewijzigd in het volgende kwartaal zetten'],
          answer: 'Vragen wat het tegenhield en dat meenemen in de volgende set',
          close: 'Hetzelfde kernresultaat ongewijzigd in het volgende kwartaal zetten',
          why: 'De score is het begin van een gesprek. De regel herhalen zonder te vragen waarom, herhaalt de uitkomst.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk kernresultaat in eerste versie aan wat eraan mankeert.',
          kind: 'match',
          pairs: [
            ['“Dit kwartaal drie 5S-workshops houden”', 'Een taak, geen uitkomst'],
            ['“Uitval naar 2% voor 30 juni”', 'Geen niveau nu'],
            ['“Omsteltijd van 70 naar 45 minuten”', 'Geen datum'],
            ['“Klanten veel blijer met onze leveringen”', 'Niet meetbaar'],
          ],
          why: 'Elke regel mist minstens één onderdeel: cijfer, niveau nu, niveau om te halen of datum.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team met kwartaaldoelen en meetbare resultaten houdt elke week een korte check-in. Wat hoort daarin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wat het team vorige week probeerde', 'Een eindcijfer per persoon', 'Waar de cijfers nu staan', 'Wekelijks een nieuwe objective', 'Wie hulp nodig heeft, en van wie'],
          answers: ['Wat het team vorige week probeerde', 'Waar de cijfers nu staan', 'Wie hulp nodig heeft, en van wie'],
          why: 'De check-in stuurt het werk. Mensen beoordelen en elke week de objective wisselen doen dat niet.',
        },
        {
          q: 'Een team maakt voor een kwartaal een doel met meetbare resultaten (een OKR). Zet de stappen van begin tot eind in volgorde.',
          kind: 'order',
          items: ['Meten waar het cijfer nu staat', 'Het niveau om te halen en een datum afspreken', 'Inchecken en acties aanpassen', 'Scoren en bespreken waarom'],
          why: 'Zonder begin kun je geen niveau kiezen, en je scoort pas nadat je het hebt gevolgd.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant heeft een expeditieteam vijf objectives met elk vier kernresultaten geschreven, op een blad in een gedeelde map. De teamleider vraagt je de formuleringen na te kijken.',
        ask: 'Wat adviseer je?',
        model: 'Ik kijk eerst naar het aantal en dan naar de woorden. Twintig kernresultaten volg je niet in één kwartaal. Ik zou vragen welke objective het meeste doet voor het doel erboven, daar ongeveer drie kernresultaten bij houden, elk van een niveau nu naar een niveau om te halen, en een korte wekelijkse check-in in het bestaande overleg zetten. De rest volgen we als gewone cijfers.',
        rubric: [
          'Maakt de set kleiner voordat de woorden worden bijgeschaafd',
          'Koppelt de keuze aan het doel boven het team',
          'Voegt een check-in toe zodat de set echt gebruikt wordt',
        ],
        pushback: {
          lines: [
            'Maar alle vijf objectives zijn belangrijk. We kunnen er niet zomaar vier schrappen.',
            'Nog een overleg? We hebben er al genoeg.',
          ],
          model: 'Ze kunnen allemaal belangrijk zijn, en ze blijven zichtbaar als cijfers die je volgt. De OKR is voor wat je nu wilt veranderen, en een team heeft daar maar een paar uur per week voor. Er komt geen overleg bij: tien minuten aan het begin van dat van maandag. Zullen we dit kwartaal met één objective beginnen en zien?',
          rubric: [
            'Erkent dat de andere onderwerpen ertoe doen',
            'Geeft een praktische reden om te kiezen',
            'Past de check-in in een bestaand overleg',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je van een takenlijst twee of drie kernresultaten maakt.',
      terms: [
        { term: 'Check-in', def: 'Een kort, vast gesprek over waar de kernresultaten staan en wat er nu gebeurt.' },
        { term: 'Score', def: 'Aan het eind van de cyclus een cijfer voor hoe ver een kernresultaat gehaald is; Google gebruikt 0,0 tot 1,0.' },
      ],
    },
    // Gevorderd. Voegt toe: toezeggen of reiken met het doelenonderzoek, OKR’s naast KPI’s zetten, zeggen wanneer je geen OKR gebruikt, en het aantal begrenzen.
    {
      id: 'perf.goals.okrstretch',
      gist: 'Zeg vooraf welke kernresultaten moeten lukken en welke reiken zijn; houd er weinig en laat de dagcijfers KPI’s blijven.',
      title: 'Toezeggen of reiken',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team stelt met opzet een doel dat veel hoger ligt dan wat nu lukt, om nieuwe wegen te zoeken. Wat moet het team vooraf afspreken?',
          options: ['Dat de teamleden het helemaal moeten halen', 'Dat een deel ervan halen al goed kan zijn', 'Dat het getal in de laatste maand omlaag gaat', 'Dat hetzelfde getal ook aan de klant wordt beloofd'],
          answer: 'Dat een deel ervan halen al goed kan zijn',
          why: 'Zonder die afspraak wordt zo’n reikdoel als belofte gelezen, en haken mensen af of spelen ze op veilig.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          model: { id: 'perf.goals.okrstretch.kinds', after: 1 },
          title: 'Twee soorten kernresultaten',
          teach: [
            'Het draaiboek van Google scheidt twee soorten. Bij een toegezegde OKR (committed) is iedereen het eens dat hij gehaald wordt: verwachte score 1,0, planning en middelen schuiven mee, en een misser vraagt uitleg. Een reikdoel (aspirational) beschrijft een gewenste toestand zonder duidelijke route: het draaiboek verwacht gemiddeld 0,7, met grote spreiding.\n\nGeef elke regel een etiket. Het draaiboek noemt verwarring een valkuil.',
            'Een reikdoel is een stretchdoel. Gebruik niveau 3 van het eerste onderwerp: is er ruimte, mag het mislukken, ging het de laatste tijd goed? Is de route onbekend, dan past een leerdoel misschien beter, zoals “drie oorzaken van lange omstellingen vinden en testen”.\n\nDat onderzoek gaat over stretch- en leerdoelen, niet over OKR’s. De toepassing is onze stap.',
          ],
          why: [
            'Hetzelfde getal betekent voor de een “wij beloven” en voor de ander “wij proberen”. Het etiket regelt dat vóór het werk begint.',
            'Een nieuwe naam verandert niet wat een heel moeilijk doel met mensen doet. De voorwaarden gelden nog steeds.',
          ],
          simpler: [
            'Denk aan je week: de kinderen ophalen is een belofte; de hele zolder af is een hoop. Behandel je ze gelijk, dan gaat er iets mis.',
            'Denk aan een klimmer. Een veel moeilijkere route proberen kan met een touw, tijd en een goed seizoen, niet na een val vorige week.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'kpi',
          model: { id: 'perf.goals.okrstretch.kpi', after: 0 },
          title: 'OKR’s naast KPI’s',
          teach: [
            'Een praktische verdeling, en ons advies: KPI’s bewaken het werk dat moet blijven lopen; een OKR is voor wat je wilt veranderen. Cijfers over leveren, veiligheid en kwaliteit blijven op het bord, of ze nu in een OKR staan of niet.\n\nZakt een KPI weg en is een nieuwe werkwijze nodig, dan kan hij tijdelijk een kernresultaat worden. Houdt de nieuwe werkwijze stand, dan is hij weer KPI. Google waarschuwt voor OKR’s die alleen gewoon werk beschrijven.',
          ],
          why: [
            'Is elk dagcijfer een OKR, dan valt niets meer op. Verdwijnt een cijfer van het bord omdat het niet in een OKR staat, dan kan het ongezien wegzakken.',
          ],
          simpler: [
            'Denk aan een auto. Het dashboard staat altijd aan. “Deze zomer naar de kust” is een plan dat je erbovenop maakt, niet in plaats ervan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'whennot',
          title: 'Wanneer geen OKR',
          teach: [
            'Zeg nee, of nog niet, als het werk alleen op standaard hoeft te blijven: daar is dagmanagement voor. Zeg nog niet als niemand tijd of bevoegdheid heeft om de werkwijze te veranderen. Deming betoogde dat een stabiel proces ongeveer dezelfde uitkomsten blijft geven tot het systeem verandert (niveau 4 van het eerste onderwerp gaat dieper); alleen een nieuw getal verandert dat niet.\n\nDit is ons oordeel op basis van doelenonderzoek en Deming, geen geteste regel over OKR’s.',
          ],
          why: [
            'OKR’s vragen inspanning voor verandering. Zonder ruimte om iets te veranderen krijgt het team alleen een extra formulier.',
          ],
          simpler: [
            'Denk aan een bus die steeds te laat is op dezelfde drukke weg. Een scherpere aankomsttijd op het bord maakt de weg niet leeg.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'toomany',
          title: 'Te veel tegelijk',
          teach: [
            'De gids van Google raadt drie tot vijf objectives aan, omdat meer teams kan overvragen en de inzet versnippert. Voor één fabrieksteam zouden wij met een of twee beginnen; dat is ons advies.\n\nOrdóñez en collega’s (2009) waarschuwden dat mensen bij meerdere doelen geneigd zijn zich op één te richten. Tel de kernresultaten, niet alleen de objectives: drie objectives met elk vier is twaalf dingen om te bewegen.',
          ],
          why: [
            'Tijd en aandacht zijn beperkt. Kiest het team niet, dan kiest ieder voor zich, vaak wat het makkelijkst te meten is.',
          ],
          simpler: [
            'Denk aan jongleren. Drie ballen lijken van buiten makkelijk. Geef iemand er twaalf en de meeste vallen, behalve de bal die het dichtstbij is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verzonnen kunststoffabriek. Het spuitgietteam stelt één objective voor, “omstellen bepaalt niet langer onze planning”, met drie kernresultaten:\n\n1. Elke geplande omstelling op pers 2 binnen 45 minuten voor 1 april (nu 70), nodig voor een klantcontract.\n2. Gemiddelde omstelling op alle persen onder 10 minuten voor het eind van het jaar (nu 70). Niemand heeft gezien hoe.\n3. Uitval blijft op het teambord zoals altijd.',
            ask: 'Welke noem je toegezegd, welke als reikdoel, en wat zou je veranderen?',
            reveal: 'Regel 1 is toegezegd: het contract hangt ervan af, dus plan mensen en tijd in en leg elke misser uit.\n\nRegel 2 is hooguit een reikdoel. Stel eerst de stretchvragen. Is de route onbekend, maak er dan een leerdoel van: manieren vinden en testen om omstelwerk buiten de stilstand te doen.\n\nRegel 3 is geen kernresultaat: houd uitval als KPI die je volgt.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je in projecten hoort: “Is dit een belofte of een sprong? Zeg het nu, niet in april.”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team werkt met twee soorten kwartaaldoelen: toegezegd (moet lukken) en reikdoel (ver reiken, deels halen is goed). Van één resultaat hangt een klantcontract af. Hoe behandel je dat het beste?',
          kind: 'best',
          options: ['Als reikdoel, zodat het team vrij nieuwe dingen kan proberen', 'Als toegezegd, met mensen en tijd ingepland om het te halen', 'Als toegezegd, maar 0,7 telt ook als gehaald', 'Als gewone KPI, zodat het dit kwartaal buiten de bespreking blijft'],
          answer: 'Als toegezegd, met mensen en tijd ingepland om het te halen',
          close: 'Als toegezegd, maar 0,7 telt ook als gehaald',
          why: 'Een toegezegde regel hoort volledig gehaald te worden. Met 0,7 genoegen nemen maakt er weer een reikdoel van.',
        },
        {
          q: 'Een fabriek volgt veiligheidscijfers op het bord (KPI’s). Ze schrijft ook OKR’s: doelen in woorden met meetbare resultaten. Wat is de beste verdeling tussen die twee?',
          kind: 'best',
          options: ['De cijfers gaan in de OKR’s, zodat er één lijst is', 'Met KPI’s het werk bewaken; met OKR’s een gekozen verandering doorvoeren', 'KPI’s zijn voor de managers; OKR’s zijn voor de teams op de vloer', 'OKR’s vervangen de KPI’s die vorig kwartaal op doel waren'],
          answer: 'Met KPI’s het werk bewaken; met OKR’s een gekozen verandering doorvoeren',
          close: 'OKR’s vervangen de KPI’s die vorig kwartaal op doel waren',
          why: 'Ook een cijfer op doel moet je blijven volgen. Het gaat om op standaard houden tegenover veranderen.',
        },
        {
          q: 'Een inpakproces is al een jaar stabiel. Het management voegt een OKR toe met veel meer output, zonder tijd of geld om iets te veranderen. Wat is het waarschijnlijkst?',
          options: ['De output stijgt, omdat een geschreven doel de operators richt', 'De output blijft ongeveer gelijk, of de cijfers worden bijgebogen', 'De output stijgt een paar weken en blijft dan op het nieuwe niveau', 'Het team leert een nieuwe methode tijdens de wekelijkse check-in'],
          answer: 'De output blijft ongeveer gelijk, of de cijfers worden bijgebogen',
          why: 'Zonder andere werkwijze is er weinig dat de uitkomst beweegt, en de druk kan in de cijfers gaan zitten.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team heeft vijf objectives met elk vier kernresultaten. Wat is het grootste risico?',
          options: ['De wekelijkse check-in wordt te kort om ze voor te lezen', 'Mensen richten zich op een paar en de rest glijdt weg', 'De score aan het eind van het kwartaal is niet te berekenen', 'Het management zal het team niet ambitieus genoeg vinden'],
          answer: 'Mensen richten zich op een paar en de rest glijdt weg',
          why: 'Twintig resultaten strijden om dezelfde uren, dus kiezen mensen zelf.',
        },
      ],
      practice: [
        {
          q: 'Een team zet kwartaaldoelen. Sommige moeten lukken (toegezegd), sommige mogen ver reiken (reikdoel), en gewoon werk volg je met een vast cijfer. Hoe schrijf je elk geval?',
          kind: 'match',
          pairs: [
            ['Een auditor eist dat al het hijsgereedschap voor juni gekeurd is', 'Toegezegd'],
            ['Een sterk team met vrije tijd wil de doorlooptijd halveren', 'Reikdoel'],
            ['Dagelijkse leveringen die goed lopen', 'Volgen met een vast cijfer (KPI)'],
          ],
          why: 'Wat moet, is toegezegd; een reikdoel vraagt ruimte en stabiel werk vraagt volgen.',
        },
        {
          q: 'Een resultaat is “toegezegd”: het moet dit kwartaal lukken. Welke signalen zeggen dat het toch als vrijblijvend reikdoel wordt behandeld? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het is vóór het kwartaal “toegezegd” genoemd', 'Er zijn geen mensen of tijd voor ingepland', 'Het team meldt wekelijks de stand', 'Er is geen ander werk voor opzijgezet', 'De datum verstreek zonder nieuw plan', 'Middelen zijn verschoven om het te halen'],
          answers: ['Er zijn geen mensen of tijd voor ingepland', 'Er is geen ander werk voor opzijgezet', 'De datum verstreek zonder nieuw plan'],
          why: 'Een toegezegde regel krijgt mensen, tijd en een nieuw plan als hij uitloopt. Zonder dat is het alleen hoop.',
        },
        {
          q: 'Een directeur eist dat elk team op elk kernresultaat 1,0 scoort. Wat gebeurt er met de gewaagde?',
          options: ['Teams stellen ze niet meer voor en schrijven veilige', 'Teams stellen er meer voor om de directeur te imponeren', 'Ze worden eerder gehaald omdat de lat helder is', 'Ze blijven even gewaagd, maar de score verandert'],
          answer: 'Teams stellen ze niet meer voor en schrijven veilige',
          why: 'Telt een misser tegen je, dan is een reikdoel een risico dat niemand hoeft te nemen.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder wil de operationeel directeur dat elk onderhoudsteam “ambitieuze OKR’s, tien keer beter denken” opstelt. De teams komen mensen tekort en hebben het inspectieplan van vorig jaar niet gehaald.',
        ask: 'Wat zeg je tegen de directeur?',
        model: 'Ik zou zeggen dat het inspectieplan moet, dus een toegezegde regel met mensen en tijd ingepland, of openlijk opnieuw onderhandeld. Een gewaagd reikdoel vraagt ruimte, mogen mislukken en een team dat goed draait, en daar is nu weinig van. Ik stel één leerresultaat voor over waarom inspecties uitlopen, en kom op een reikdoel terug als het plan op koers ligt.',
        rubric: [
          'Scheidt wat moet lukken van wat een reikdoel mag zijn',
          'Past de voorwaarden voor stretchdoelen toe op dit team',
          'Biedt een concreet alternatief en een moment om terug te komen',
        ],
        pushback: {
          lines: [
            'Google mikt op de maan. Waarom zouden wij bang zijn?',
            'Als ik ze nu ontzie, gaan ze nooit meer reiken.',
          ],
          model: 'Het draaiboek van Google zelf houdt toezeggingen, die volledig moeten, apart van ambities. Ik vraag niet om de lat bij inspecties te verlagen; die blijft staan. Een reikdoel bovenop een gemist plan voegt vooral druk toe. Laten we afspreken wat eerst moet kloppen en over drie maanden weer kijken.',
          rubric: [
            'Antwoordt met het onderscheid in plaats van ambitie af te doen',
            'Houdt het toegezegde werk stevig',
            'Noemt een voorwaarde en een datum om een reikdoel te proberen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een toegezegd kernresultaat en een reikdoel, en wanneer je het tweede zou weigeren.',
      terms: [
        { term: 'Toegezegde OKR', def: 'Een OKR waarvan iedereen het eens is dat hij gehaald wordt; Google verwacht een score van 1,0.' },
        { term: 'Reikdoel (aspirational)', def: 'Een gewenste toestand zonder duidelijke route; Google verwacht gemiddeld 0,7.' },
        { term: 'Gewoon werk', def: 'Het werk dat op standaard moet blijven lopen (business as usual).' },
      ],
    },
    // Expert. Voegt toe: wat een senior weegt: beloning en beoordeling, het advies van Doerr zelf, OKR als ritueel, afbouwen of stoppen, en wat het bewijs wel en niet laat zien.
    {
      id: 'perf.goals.okrpay',
      gist: 'Houd OKR-scores buiten de beloningsformule, let op ritueel en zeg open dat het bewijs voor OKR zelf dun is.',
      title: 'OKR’s aan beloning koppelen',
      pre: [
        {
          q: 'Een bedrijf geeft teams elk kwartaal meetbare resultaten om te halen en betaalt een bonus op de score. Wat is het waarschijnlijkste effect op wat de teams volgend kwartaal opschrijven?',
          options: ['Mensen schrijven gewaagdere, voor een hogere bonus', 'Mensen schrijven veiligere die ze zeker kunnen halen', 'Mensen schrijven er meer, om hun kansen te spreiden', 'Mensen schrijven dezelfde, want geld speelt geen rol'],
          answer: 'Mensen schrijven veiligere die ze zeker kunnen halen',
          why: 'Hangt er geld aan de score, dan heeft wie het doel stelt een reden om het laag te stellen.',
        },
      ],
      parts: [
        {
          id: 'sandbag',
          model: { id: 'perf.goals.okrpay.sandbag', after: 1 },
          title: 'Expres laag inzetten',
          teach: [
            'Sandbagging is minder beloven dan je kunt, zodat je het zeker haalt. Volgt de beloning de score, dan loont laag inzetten, en aan het getal duwen als het vaststaat.\n\nHoe mensen een cijfer gaan bespelen, staat in de les Als het cijfer het doel wordt van de module Gedrag en prikkels. Goodhart: een cijfer waarop je stuurt, gaat zich anders gedragen. Campbell: hoe meer een cijfer meetelt in besluiten, hoe meer het uitnodigt tot vervorming. Kerr (1975): organisaties belonen vaak het ene en hopen op het andere.',
            'Maak het niet groter dan het is. In labonderzoek zagen Schweitzer en collega’s (2004) vaker opgeschroefde resultaten bij mensen met een niet gehaald specifiek doel dan bij mensen die hun best moesten doen, met én zonder geldbeloning, het meest bij nét missen. Geld weghalen stopt het spelen met cijfers dus niet. Het haalt één reden weg.',
          ],
          why: [
            'Wie het dichtst op het werk zit, weet het best wat haalbaar is. Een bonus geeft die persoon een reden om dat voor zich te houden.',
            'Een doel net missen doet op zichzelf al pijn. Geld is niet het enige wat mensen beschermen.',
          ],
          simpler: [
            'Denk aan een kind dat per uitgelezen boek geld krijgt. Al snel worden dunne boeken heel populair, en dikke blijven op de plank liggen.',
            'Denk aan iemand met een stappenteller en een dagdoel, zonder enige prijs. Vlak voor het slapen ontbreken er een paar stappen, en de telefoon wordt even flink geschud.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'doerr',
          title: 'Wat Doerr zelf zegt',
          teach: [
            'Doerr zelf pleit ervoor OKR’s weg te houden van beloning. Zijn punt, zoals What Matters, de site rond zijn methode, het samenvat: hangen doelen aan salaris of bonus, dan gaan mensen verdedigen en stoppen ze met reiken. In een cursusintroductie zegt hij dat ze bij Google niet voor bonussen of promoties worden gebruikt.\n\nHij zegt niet dat resultaten nooit in een beoordeling voorkomen. De grens: een score mag input voor een gesprek zijn, geen formule voor loon.',
          ],
          why: [
            'Een gesprek kan wegen hoe moeilijk het doel was en wat er onderweg gebeurde. Een formule kan dat niet en beloont dus het bescheiden doel.',
          ],
          simpler: [
            'Denk aan een docent die een gewaagd, half mislukt project ziet. In een gesprek kan dat voor je pleiten; een vaste puntentabel ziet alleen de helft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'theatre',
          title: 'OKR als toneel',
          teach: [
            'OKR-toneel is als het formulier vol staat en het werk gaat zoals eerst. Signalen: kernresultaten geschreven nadat het kwartaal begon, of nadat de uitkomst bekend was; check-ins die kleuren voorlezen; alles groen; niemand kan iets noemen dat is gestopt om ruimte te maken.\n\nVraag het team wat het vorige week anders deed dankzij zijn OKR. Stilte is ook een antwoord. Dit is onze checklist, geen getest meetinstrument.',
          ],
          why: [
            'Een ritueel kost uren en leert mensen dat doelen voor de show zijn, waardoor de volgende methode moeilijker begint.',
          ],
          simpler: [
            'Denk aan een sportschoolpas die trots wordt getoond en nooit gebruikt. De pas is echt, de training niet. Aan de pas zie je niet of iemand fitter wordt.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'slim',
          title: 'Afslanken of stoppen',
          teach: [
            'Maak het kleiner voordat je het afschaft. Houd één objective waar echt verandering nodig is, snoei lagen met overgeschreven OKR’s, schrap eerst de persoonlijke OKR’s en gebruik een overleg dat er al is.\n\nDoen de KPI’s, het dagbord en de jaarlijkse doorbraken het werk al, dan is stoppen een gezonde keuze. Zeg wat het nuttige deel vervangt, een korte lijst veranderingen, en sluit het openlijk af. Dit is praktijkadvies.',
          ],
          why: [
            'Elke laag doelen voegt schrijven, controleren en scoren toe. Die kosten zijn alleen de moeite waard waar ze veranderen wat mensen doen.',
          ],
          simpler: [
            'Denk aan een plank vol keukenapparaten. Houd het ding dat je elke week gebruikt; de rest neemt plek in en moet schoongemaakt worden.',
          ],
          ask: ['r3'],
        },
        {
          id: 'evidence',
          title: 'Eerlijk over bewijs',
          teach: [
            'In ons zoekwerk vonden we geen gecontroleerd onderzoek dat laat zien dat OKR resultaten verhoogt. Butler, Zimmermann en Bird, onderzoekers van Microsoft, onderzochten softwareteams bij een groot softwarebedrijf met interviews en een enquête. Het is beschrijvend onderzoek: ze noemen moeilijkheden, zoals doelen stellen en volgen. Hun verbanden komen uit wat mensen zelf zeiden en tonen niet wat OKR veroorzaakt.',
            'Doelenonderzoek steunt wel specifieke, moeilijke doelen onder voorwaarden, zoals het eerste onderwerp liet zien. Die steun geldt voor doelen, niet voor één bepaalde methode. Over beloning en OKR vonden we geen studie die beide opzetten vergelijkt, dus zeg ook dat: het advies rust op verwant onderzoek en ervaring.',
          ],
          why: [
            'Een beschrijving zegt waar mensen tegenaan lopen. Alleen een vergelijking kan zeggen of de methode het verschil maakte.',
            'Klanten onthouden een adviseur die te veel beloofde. Zeggen wat bekend is en wat oordeel is, beschermt jullie allebei.',
          ],
          simpler: [
            'Denk aan sporters vragen hoe de training gaat. Je hoort wat ze zwaar vinden, niet of deze sportschool hen fitter maakt dan een andere.',
            'Denk aan een monteur die zegt: dit onderdeel vervangen helpt vaak, maar bij jouw auto kan ik het niet beloven. Je weet dan waar je aan toe bent.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verzonnen onderdelenfabrikant. HR stelt voor: vanaf januari volgt 30% van de bonus van elke teamleider de gemiddelde OKR-score. Teams scoren nu ongeveer 0,6 op een mix van vaste en gewaagde regels, en de fabrieksmanager is blij met de gewaagde.',
            ask: 'Wat verwacht je, en wat stel je in plaats daarvan voor?',
            reveal: 'Verwacht dat de gewaagde regels verdwijnen, de scores stijgen en er discussie komt over wat meetelt. Een hoger gemiddelde zegt dan weinig.\n\nStel voor: houd de score buiten de formule. Neem loonbesluiten op een breder oordeel over de rol, waarin OKR-werk besproken kan worden. Moet er toch een bonus aan cijfers hangen, dan is dat een vraag van beloningsontwerp met eigen risico’s; haal HR erbij en zeg wat het bewijs niet vertelt. Wat jij daarover wel en niet zegt, staat in de les Meepraten over beloning van de module Gedrag en prikkels.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je in projecten hoort: “Wat zou jij opschrijven als je bonus ervan afhing?”',
      recall: [
        {
          q: 'Een team zet kwartaaldoelen met meetbare resultaten. Na klachten over gesjoemel met de scores schaft de directie de bonus erop af. Waarom stopt dat niet al het sjoemelen?',
          options: ['Omdat teams hun scores dan verborgen houden voor het management', 'Omdat een gemist doel ook zonder geld op het spel pijn doet', 'Omdat scores niet te controleren zijn als loon erbuiten blijft', 'Omdat vooral bij de doelen die móeten lukken wordt gesjoemeld'],
          answer: 'Omdat een gemist doel ook zonder geld op het spel pijn doet',
          why: 'Labonderzoek vond dat mensen die net onder hun doel zitten vaker een te hoge score melden, met en zonder beloning. Geld is een van meerdere soorten druk.',
        },
        {
          q: 'Een manager zegt: “Kwartaaldoelen met een score mogen nooit in een beoordelingsgesprek ter sprake komen.” Wat is het beste antwoord?',
          kind: 'best',
          options: ['“Klopt, doelen horen niet thuis in dat gesprek.”', '“Bespreek wat gedaan en geleerd is; geen geld aan de score.”', '“Ze mogen het loon bepalen, als het om de gewaagde regels gaat.”', '“Ze mogen het loon bepalen, mits het team ze zelf schrijft.”'],
          answer: '“Bespreek wat gedaan en geleerd is; geen geld aan de score.”',
          close: '“Klopt, doelen horen niet thuis in dat gesprek.”',
          why: 'Wat iemand deed en leerde doet ertoe. Het risico zit in de automatische koppeling tussen score en geld.',
        },
        {
          q: 'Een team zette per kwartaal doelen met meetbare resultaten (OKR’s). Je kijkt terug. Wat is het beste bewijs dat het alleen voor de vorm gebeurde?',
          kind: 'best',
          options: ['Een kernresultaat eindigde op 0,5 en het team besprak toen waarom', 'Kernresultaten zijn ingevuld toen de cijfers al bekend waren', 'Een team veranderde halverwege het lopende kwartaal zijn acties', 'Een objective is openlijk geschrapt toen het hele plan veranderde'],
          answer: 'Kernresultaten zijn ingevuld toen de cijfers al bekend waren',
          close: 'Een objective is openlijk geschrapt toen het hele plan veranderde',
          why: 'Een doel dat na de uitkomst is geschreven, stuurt niets. De andere drie laten een set zien die gebruikt wordt.',
        },
        {
          q: 'Een locatie werkt met doelen en meetbare resultaten (OKR’s) op vier lagen, van fabriek tot medewerker. De teams noemen het papierwerk. Wat is de beste eerste zet?',
          kind: 'best',
          options: ['Per laag een OKR-coach zetten om de formuleringen te verbeteren', 'Verkleinen tot waar verandering nodig is, en dan weer oordelen', 'De check-ins verplicht maken en melden wie er niet bij was', 'De doelen afschaffen zodat de teams weer aan het werk kunnen'],
          answer: 'Verkleinen tot waar verandering nodig is, en dan weer oordelen',
          close: 'Per laag een OKR-coach zetten om de formuleringen te verbeteren',
          why: 'De last komt van het aantal lagen. Betere woorden halen die niet weg, en doelen op zich blijven nuttig.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Onderzoekers van Microsoft interviewden en ondervroegen softwareteams over hun gebruik van doelen met meetbare resultaten (OKR’s). Wat kun je daar eerlijk uit opmaken?',
          options: ['Het laat zien dat teams met OKR’s meer leveren', 'Het beschrijft de praktijk en bewijst geen effect van OKR', 'Het bewijst dat middenmanagers OKR’s laten mislukken', 'Het laat zien dat OKR in software werkt, maar elders niet'],
          answer: 'Het beschrijft de praktijk en bewijst geen effect van OKR',
          why: 'Interviews en een enquête geven een beeld van de praktijk. Verbanden uit eigen antwoorden tonen geen oorzaak.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team krijgt een bonus die afhangt van de scores op zijn kwartaaldoelen. Wat verwacht je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Lagere niveaus in de eerste voorstellen', 'Opener praten over missers', 'Discussie over wat meetelt', 'Minder gewaagde kernresultaten', 'Teams die elkaar meer helpen'],
          answers: ['Lagere niveaus in de eerste voorstellen', 'Discussie over wat meetelt', 'Minder gewaagde kernresultaten'],
          why: 'Geld op de score beloont een veilig doel en ruim tellen. Het geeft geen reden om een misser te delen.',
        },
        {
          q: 'Een team werkt met kwartaaldoelen. Je hoort drie opmerkingen. Wat vertelt elke opmerking over hoe het met die doelen gaat?',
          kind: 'match',
          pairs: [
            ['“Zet maar 80, vorige maand haalden we toch al 85.”', 'Expres laag inzetten'],
            ['“Weer alles groen, volgende dia.”', 'Een ritueel zonder sturing'],
            ['“We zijn met het tweede rapport gestopt, dat gaf een middag tijd.”', 'De doelen veranderen het werk'],
          ],
          why: 'Luister hoe het getal gekozen is en of er iets anders wordt gedaan.',
        },
        {
          q: 'Een klant wil met doelen en meetbare resultaten (OKR’s) gaan werken en vraagt je te bevestigen dat de methode “wetenschappelijk bewezen” is. Wat zeg je?',
          options: ['“Ja, want het doelenonderzoek dekt de methode.”', '“Delen rusten op doelenonderzoek; het geheel is niet getest.”', '“Nee, al het onderzoek laat zien dat OKR meer kwaad dan goed doet.”', '“Ja, de grote bedrijven die het gebruiken hebben het aangetoond.”'],
          answer: '“Delen rusten op doelenonderzoek; het geheel is niet getest.”',
          why: 'Dit scheidt wat onderbouwd is van wat niet. Zeggen dat het schaadt, gaat ook verder dan het bewijs.',
        },
      ],
      situation: {
        scene: 'De HR-manager van een kunststoffabriek wil de jaarbonus aan OKR-scores koppelen, “zodat mensen ze eindelijk serieus nemen”. De fabrieksmanager vraagt wat jij ervan vindt.',
        ask: 'Wat adviseer je?',
        model: 'Ik raad een formule af. Die geeft mensen een reden om laag in te zetten en over het tellen te discussiëren, en Doerr zelf waarschuwt voor de koppeling. Worden ze niet serieus genomen, dan kijk ik waarom: te veel, geen check-in of geen tijd om eraan te werken. Laat in het beoordelingsgesprek meewegen wat iemand deed en leerde. Ik zeg erbij dat dit rust op verwant onderzoek en ervaring, niet op een test van OKR’s.',
        rubric: [
          'Noemt het waarschijnlijke effect van de formule op het stellen van doelen',
          'Zoekt de echte reden waarom OKR’s niet serieus genomen worden',
          'Zegt eerlijk hoe stevig de basis onder het advies is',
        ],
        pushback: {
          lines: [
            'Zonder geld erop kan het niemand schelen.',
            'Je zegt zelf dat het niet bewezen is. Waarom zou ik naar je luisteren?',
          ],
          model: 'Mensen geven erom als het doel ertoe doet en ze er iets aan kunnen doen; laten we beide nagaan. Je hebt gelijk dat geen studie het beslist. Het risico van lage doelen en bijgebogen cijfers is wel goed beschreven, en lastig terug te draaien als het loon eraan hangt. Zullen we twee kwartalen zonder koppeling draaien en dan kijken wat er veranderde?',
          rubric: [
            'Gaat in op de zorg over motivatie zonder te preken',
            'Blijft eerlijk over de grenzen van het bewijs',
            'Stelt een omkeerbare volgende stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een HR-manager uit waarom je bonussen niet aan OKR-scores koppelt, en hoe zeker je daarvan bent.',
      terms: [
        { term: 'Sandbagging', def: 'Minder beloven dan je kunt, zodat je het zeker haalt of overtreft.' },
        { term: 'OKR-toneel', def: 'OKR’s invullen en tonen terwijl het werk gaat zoals eerst.' },
        { term: 'Beschrijvend onderzoek', def: 'Onderzoek dat beschrijft wat er gebeurt, zonder vergelijking die een effect kan aantonen.' },
      ],
    },
  ],
};

// pm.devops (Nederlands): DevOps en levering: de CI/CD-pipeline en testautomatisering, DORA-metingen, release- en omgevingsbeheer, IT-servicemanagement en incidenten.
export default {
  lessons: [
    {
      id: 'pm.devops.pipeline',
      gist: 'DevOps breekt de muur tussen bouwen en beheren af met een pipeline: een geautomatiseerde band die elke wijziging dezelfde stappen laat doorlopen.',
      film: 'pm.devops.pipeline',
      title: 'Wat DevOps is, en wat een pipeline doet',
      pre: [
        {
          q: 'Een team zet de software van een fabriek één keer per kwartaal om naar een nieuwe versie, met alle wijzigingen van drie maanden erin. Wat is daarvan het grootste nadeel?',
          options: [
            'De gebruikers merken weinig van de nieuwe versie',
            'Het team heeft na zo’n versie drie maanden geen werk',
            'Gaat er iets mis, dan is moeilijk te vinden welke wijziging het was',
            'De nieuwe versie past niet meer op de computers van de fabriek',
          ],
          answer: 'Gaat er iets mis, dan is moeilijk te vinden welke wijziging het was',
          why: 'Na zo’n grote stap werkt er iets niet, en dan kan het aan tachtig wijzigingen liggen. Na een kleine stap weet je meteen waar je moet zoeken. DevOps, een manier van werken voor softwareteams, zet daarom vaak iets kleins live.',
        },
      ],
      parts: [
        {
          id: 'wall',
          model: { id: 'pm.devops.pipeline.wall', after: 0 },
          title: 'Waarom DevOps bestaat',
          teach: [
            'Vroeger waren er in IT twee kampen. Ontwikkelaars (development) bouwden nieuwe software; beheerders (operations) hielden de systemen draaiend. De een wilde snel veranderen, de ander wilde rust. Code werd “over de muur gegooid”.\n\nDevOps is de werkwijze die die muur weghaalt: één team is verantwoordelijk voor bouwen én draaien, en automatiseert alles wat vaak terugkomt. Het woord ontstond rond 2009, toen Patrick Debois in Gent de eerste DevOpsDays organiseerde.',
          ],
          why: [
            'Wie bouwt, wil veranderen; wie beheert, wil rust. Zolang dat aparte teams zijn, schuift het ene team het risico door naar het andere. Eén team dat bouwt én draait, voelt zelf wat zijn keuzes kosten.',
          ],
          simpler: [
            'Denk aan een fietsenwinkel waar de ene medewerker fietsen ontwerpt en de ander alle klachten over kapotte kettingen afhandelt. De ontwerper hoort nooit dat de ketting te zwak is. Doet dezelfde persoon het ontwerpen en het repareren, dan verandert het ontwerp snel.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'line',
          title: 'De pipeline als lopende band',
          teach: [
            'Het hart van DevOps is de pipeline: een geautomatiseerde lopende band die elke wijziging in de code dezelfde stappen laat doorlopen, van ontwikkelaar tot gebruiker.\n\nHet begint bij versiebeheer (version control): een systeem, meestal Git, dat elke versie van de code bewaart en laat zien wie wat veranderde. Een ontwikkelaar slaat een wijziging op met een commit: een pakketje veranderingen met een korte uitleg.',
          ],
          why: [
            'Een lopende band werkt omdat elk product dezelfde stappen krijgt. Door elke wijziging via dezelfde band te sturen, hangt de uitkomst niet meer af van wie het toevallig doet. Versiebeheer maakt elke stap terug te vinden.',
          ],
          simpler: [
            'Denk aan een sorteercentrum voor pakketten: elk pakket gaat langs dezelfde bandjes en scanners, ongeacht wie het verstuurde. Een logboek bewaart bij elk pakket wie het wanneer aannam. Zo weet je waar iets is misgegaan.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'steps',
          title: 'De vier stappen van de band',
          teach: [
            'Na een commit start de pipeline vanzelf. Stap 1 is de build: de code wordt omgezet in iets wat een computer kan draaien. Stap 2: automatische tests controleren of alles nog werkt.\n\nStap 3: het resultaat wordt bewaard als artefact, een vast pakket dat niet meer verandert. Stap 4: dat artefact wordt geïnstalleerd op een testomgeving en later op de echte systemen. Faalt een stap, dan stopt de band en krijgt het team direct een melding.',
          ],
          why: [
            'Elke stap controleert iets wat de vorige niet kan. Daarom stopt de band zodra een stap faalt: wat nog niet klopt, mag niet verder richting de echte systemen.',
          ],
          simpler: [
            'Denk aan de bagageband op een luchthaven: de koffer wordt gewogen, gescand en pas daarna op het vliegtuig geladen. Valt er een stap uit, dan stopt de band en gaat de koffer niet door.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'lean',
          title: 'Lean en de fabrieksvloer',
          teach: [
            'Voor jou als Lean-consultant is dit een bekend beeld. Een pipeline werkt als standaardwerk voor software: elke wijziging volgt dezelfde route, dus de uitkomst is voorspelbaar. Stoppen bij een fout is jidoka, de Toyota-gedachte dat een machine stopt zodra er iets misgaat, zodat je geen fouten doorgeeft.\n\nEn kleine commits lijken op kleine series: minder tussenvoorraad, sneller zien wat er fout gaat. In offertes heet zo’n pipeline vaak CI/CD (continuous integration en continuous delivery); die twee komen in de volgende lessen.',
            'Wat je in fabrieken hoort: “Wij zijn geen softwarebedrijf, DevOps is niets voor ons.” Maar een MES (Manufacturing Execution System, het systeem dat orders en productie op de vloer bijhoudt), etiketsoftware en koppelingen met het ERP worden ook steeds aangepast.\n\nEen scherpe vraag: “Hoe komt een wijziging nu van de ontwikkelaar op de vloer, en welke stappen gaan met de hand?” Elke handmatige stap is een plek waar fouten en wachttijd ontstaan.',
          ],
          why: [
            'Standaardwerk maakt de uitkomst voorspelbaar, omdat elke wijziging dezelfde route volgt. Door te stoppen bij een fout blijft die fout klein. Kleine wijzigingen laten zien waar het misging.',
            'Waar iets vaak verandert, ontstaan dezelfde wachttijd en dezelfde kans op fouten, ook in een fabriek. Elke handmatige stap is een moment waarop iets verloren gaat of wacht.',
          ],
          simpler: [
            'Denk aan een tram die elke dag dezelfde lijn rijdt: de route is vast, dus de aankomst is voorspelbaar. Gaat er een deur niet dicht, dan blijft de tram staan tot het is opgelost, in plaats van door te rijden met een open deur.',
            'Denk aan een school die zegt: wij zijn geen reisbureau, dus wij hoeven niets te plannen. Toch moet elke schoolreis geregeld worden, met lijsten, bussen en handtekeningen. Doe je dat met de hand, dan wacht elke klas op iemand.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'demo',
          title: 'Een wijziging door de pipeline',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een zuivelfabriek laat de leverancier een kleine wijziging maken in de etiketsoftware: de houdbaarheidsdatum moet in een groter lettertype. Zo loopt die wijziging door de pipeline.\n\n09:00 De ontwikkelaar doet een commit met de uitleg “datum op etiket groter”. 09:01 De pipeline start: de build duurt 3 minuten. 09:04 De automatische tests draaien 8 minuten en controleren onder andere dat de datum nog in het juiste formaat staat. 09:12 Het artefact, versie 4.7.1, wordt bewaard. 09:15 Het staat op de testomgeving; de kwaliteitsafdeling print een proefetiket.\n\nTotaal: 15 minuten van commit tot testomgeving, zonder één handmatige stap.',
          },
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort van een IT-manager: “Bij ons is elke release een weekendklus met pizza en zweet. Daarom doen we er maar vier per jaar.”',
      recall: [
        {
          q: 'Een nieuwe versie van de software is deze week getest en goedgekeurd. Vrijdag wil een ontwikkelaar er nog snel een paar kleine aanpassingen in zetten en die versie live zetten. Wat zeg je?',
          options: [
            'Akkoord: de versie is deze week getest, dus dit kan er nog bij',
            'Akkoord: de aanpassingen zijn klein, dus het risico ook',
            'Niet doen: de versie met die aanpassingen is nog niet getest',
            'Niet doen: op vrijdag mag je geen versie meer live zetten',
          ],
          answer: 'Niet doen: de versie met die aanpassingen is nog niet getest',
          hint: 'Waar hebben de tests eigenlijk naar gekeken?',
          why: 'De test ging over de versie van deze week. Met de aanpassingen erin is het een andere, en ook één regel kan iets stukmaken. Laat haar eerst door dezelfde tests gaan. Bij een automatische testlijn duurt dat vaak minder dan een uur.',
        },
        {
          q: 'Nieuwe software gaat automatisch langs een vaste reeks stappen: bouwen, testen en klaarzetten. Bij één test gaat er iets mis. Wat hoort er dan te gebeuren?',
          options: [
            'De software gaat door, en het team herhaalt de test later',
            'De software stopt daar, en het team krijgt meteen bericht',
            'De test wordt overgeslagen als het bouwen wel gelukt is',
            'De software gaat door, met een opmerking voor de gebruikers',
          ],
          answer: 'De software stopt daar, en het team krijgt meteen bericht',
          why: 'Laat je de fout door, dan wordt hij later gevonden, als er meer op gebouwd is. Nu weet het team nog wat het net veranderde. In Lean ken je dit als jidoka: stop zodra er iets mis is. De reeks stappen heet een pipeline.',
        },
        {
          q: 'Een softwareteam bouwt een versie en bewaart die als een vast pakket (een artefact). Datzelfde pakket gaat eerst door de tests en daarna naar de gebruikers. Waarom bouwt het team haar niet voor elke stap opnieuw?',
          hint: 'Waar zegt een test iets over, en waarover niet?',
          options: [
            'Zo krijgen gebruikers dezelfde versie die getest is',
            'Zo kunnen gebruikers zien wat er in de versie is veranderd',
            'Zo kan het team in het pakket nog iets aanpassen',
            'Zo hoeft het team de versie niet meer te testen',
          ],
          answer: 'Zo krijgen gebruikers dezelfde versie die getest is',
          why: 'Bouw je opnieuw, dan kan er net iets anders in zitten: een nieuwe regel code of een ander hulpmiddel. Dan zegt je test niets over wat de gebruikers krijgen. Hetzelfde pakket doorgeven maakt de test pas waardevol.',
        },
        {
          q: 'Een afdeling bouwt software, een andere houdt die draaiend. Bij iedere storing wijzen ze naar elkaar. Wat zou een bedrijf doen dat met DevOps werkt?',
          options: [
            'De beheerders laten meebeslissen over wat er gebouwd wordt',
            'Minder vaak een nieuwe versie uitbrengen, dan gaat er minder mis',
            'Een manager aanstellen die tussen de afdelingen bemiddelt',
            'De bouwers ook verantwoordelijk maken voor het draaien',
          ],
          answer: 'De bouwers ook verantwoordelijk maken voor het draaien',
          why: 'Wie zelf wakker gebeld wordt als het misgaat, bouwt voorzichtiger en test beter. En wie de software kent, herstelt haar sneller. Minder versies klinkt veilig, maar elke versie wordt dan groter, en bij een fout zoek je langer. Bemiddelen laat de muur tussen de twee staan.',
        },
        {
          kind: 'match',
          q: 'Een softwareteam vertelt hoe het werkt en gebruikt drie Engelse woorden. Wat bedoelt het met elk woord?',
          pairs: [
            [
              'Version control (versiebeheer)',
              'Het archief met elke oude versie, en wie wat veranderde',
            ],
            [
              'Commit',
              'Een kleine wijziging opslaan, met een korte uitleg erbij',
            ],
            [
              'Pipeline',
              'De automatische stappen van opslaan tot klaar voor gebruik',
            ],
          ],
          why: 'Een ontwikkelaar slaat iets op, met een regel uitleg. Alles wordt bewaard, dus je kunt altijd terug naar gisteren. En na het opslaan beginnen bouwen en testen vanzelf, zodat niemand een stap kan vergeten.',
        },
        {
          kind: 'order',
          q: 'Een ontwikkelaar slaat een wijziging in de software op. Daarna gaat alles automatisch. Zet de stappen in de juiste volgorde.',
          items: [
            'Van de code een werkend programma maken',
            'Dat programma automatisch testen',
            'Het geslaagde programma bewaren als vast pakket',
            'Het pakket klaarzetten waar testers het kunnen proberen',
          ],
          why: 'Van losse code valt niets te testen; er moet eerst iets zijn dat draait. Bewaar je het pakket pas na de test, dan weet je dat er geen afgekeurde versie tussen zit. Dat bewaarde pakket gaat verder, zodat testers krijgen wat gekeurd is.',
        },
      ],
      situation: {
        scene: 'Je doet een Lean-scan bij een vleesverwerker. Het IT-team voert vier keer per jaar een update van het MES (Manufacturing Execution System, het systeem dat orders en productie op de vloer bijhoudt) uit, elke keer een heel weekend met tien mensen. De IT-manager vraagt jou: “Jij doet toch Lean? Hoe kijk jij hiernaar?”',
        ask: 'Wat zeg je, met het idee van een pipeline in je achterhoofd?',
        model: '“Ik zie hetzelfde als bij grote series in de productie: veel wijzigingen wachten maanden en gaan dan in één keer door. Gaat er iets mis, dan weet niemand welke wijziging het was. Ik zou de stappen van één wijziging uittekenen, van ontwikkelaar tot vloer, en kijken welke handmatig zijn. Die automatiseren we eerst, zodat jullie kleinere updates vaker en rustiger kunnen doen.”',
        rubric: [
          'Vergelijkt de kwartaalrelease met een grote serie',
          'Stelt voor om de route van één wijziging in kaart te brengen',
          'Koppelt automatiseren aan kleinere, rustigere updates',
        ],
        pushback: {
          lines: [
            '“Vaker updaten betekent vaker risico op de vloer. Dat wil de plantmanager echt niet.”',
            '“We hebben geen tijd om een pipeline te bouwen, we zijn al druk genoeg met de updates zelf.”',
          ],
          model: '“Snap ik. Een kleine update raakt minder tegelijk, dus als er iets misgaat zie je meteen wat het was. Begin niet met alles: kies één stap die nu elk weekend uren kost, bijvoorbeeld de tests, en automatiseer die eerst. Dan verdien je die tijd terug bij de volgende update.”',
          rubric: [
            'Legt uit dat kleine updates minder risico per keer geven',
            'Stelt een kleine eerste stap voor in plaats van alles',
            'Laat zien dat de investering zich terugverdient',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een plantmanager uit wat een pipeline is, met de lopende band als vergelijking.',
      terms: [
        {
          term: 'DevOps',
          def: 'Werkwijze waarin één team software bouwt én draaiend houdt, en alles automatiseert wat vaak terugkomt.',
        },
        {
          term: 'Pipeline',
          def: 'Geautomatiseerde reeks stappen die elke wijziging in de code doorloopt, van commit tot de echte systemen.',
        },
        {
          term: 'Versiebeheer',
          def: 'Systeem, meestal Git, dat elke versie van de code bewaart en laat zien wie wat veranderde.',
        },
        {
          term: 'Commit',
          def: 'Een opgeslagen pakketje veranderingen in de code, met een korte uitleg erbij.',
        },
        {
          term: 'Build',
          def: 'De stap die code omzet in software die een computer kan draaien.',
        },
        {
          term: 'Artefact',
          def: 'Het vaste pakket gebouwde software dat de pipeline bewaart en ongewijzigd verder installeert.',
        },
      ],
    },
    {
      id: 'pm.devops.tests',
      gist: 'De testpiramide zegt: veel snelle unittests, minder integratietests, weinig end-to-end; en een wankele test leert het team rode meldingen te negeren.',
      title: 'Testautomatisering: unit, integratie en end-to-end',
      pre: [
        {
          q: 'Een team heeft 2.000 automatische tests voor zijn software. De ene test duurt een paar duizendsten van een seconde, de andere een minuut. Welke soort is het snelst?',
          options: [
            'Een test of twee systemen gegevens aan elkaar doorgeven',
            'Een test waarin iemand met de hand de schermen doorloopt',
            'Een test van één klein stukje code, zonder de rest erbij',
            'Een test die een order door het hele systeem laat lopen',
          ],
          answer: 'Een test van één klein stukje code, zonder de rest erbij',
          why: 'Zo’n test hoeft niets op te starten: geen database, geen scherm, geen ander systeem. Daarom kun je er duizenden draaien na iedere wijziging. Tests over een heel systeem wachten steeds op al die onderdelen. Een test van één stukje heet een unittest.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'De drie soorten tests',
          teach: [
            'Een automatische test is een klein programma dat controleert of de software doet wat hij moet doen. Hij geeft een vaste input en kijkt of de uitkomst klopt. Draait hij in de pipeline, dan controleert hij elke wijziging opnieuw, zonder dat iemand hoeft te klikken.\n\nEr zijn drie soorten, van klein naar groot: unittests, integratietests en end-to-end-tests.',
            'Een unittest controleert één klein stukje code, bijvoorbeeld de functie die een houdbaarheidsdatum berekent, los van de rest. Hij duurt milliseconden. Een team heeft er vaak duizenden.\n\nEen integratietest controleert of twee delen goed samenwerken, bijvoorbeeld of het MES een order goed uit de database leest. Die duurt langer, omdat er echte onderdelen bij komen.',
          ],
          why: [
            'Een test herhaalt dezelfde controle steeds op dezelfde manier. Omdat de pipeline hem bij elke wijziging draait, hoeft niemand te onthouden dat er iets gecontroleerd moet worden.',
            'Hoe kleiner het stukje dat je test, hoe minder er meedoet en hoe sneller de uitkomst er is. Een integratietest zet er echte onderdelen bij en wordt daardoor trager.',
          ],
          simpler: [
            'Denk aan de proefknop op een rookmelder: je drukt erop en een vast geluid laat horen dat hij nog werkt. Een automatische test is zo’n knop voor software, maar dan drukt de pipeline er zelf op bij elke wijziging.',
            'Denk aan een kinderwagen die je controleert voor je hem uitleent. De rem testen gaat vlug. Of rem en wiel samen goed werken, kost wat meer tijd, want je moet de wagen een stukje laten rollen.',
          ],
          ask: [
            'r1',
            'r0',
          ],
        },
        {
          id: 'pyramid',
          title: 'De testpiramide',
          teach: [
            'Een end-to-end-test (end-to-end test) speelt een hele handeling na zoals een gebruiker die doet: order aanmaken in het ERP, starten op de lijn, etiket printen. Hij is het dichtst bij de werkelijkheid, maar traag en gevoelig: een knop die verschuift kan hem al laten falen.\n\nDaarom raden veel teams de testpiramide aan: veel unittests onderaan, minder integratietests, en weinig end-to-end-tests bovenaan. Mike Cohn maakte dit beeld bekend in 2009.',
          ],
          why: [
            'Een test die de hele keten naspeelt, raakt veel onderdelen, dus hij is traag en breekt snel. Daarom houd je er weinig van en vang je de meeste fouten met snelle tests onderaan.',
          ],
          simpler: [
            'Denk aan een garage die een auto controleert. Metingen aan losse onderdelen gaan snel. Een volle proefrit door de stad vertelt het meest, maar kost een middag en een file kan hem verstoren. Daarom doe je veel metingen en weinig proefritten.',
          ],
          example: {
            kind: 'worked',
            text: 'Een leverancier van MES-software (MES: het systeem dat orders en productie op de vloer bijhoudt) heeft deze tests in de pipeline.\n\nUnittests: 3.000 stuks van gemiddeld 0,02 seconde. Dat is 3.000 × 0,02 = 60 seconden, 1 minuut.\nIntegratietests: 200 stuks van 1,5 seconde. 200 × 1,5 = 300 seconden, 5 minuten.\nEnd-to-end-tests: 20 stuks van 45 seconden. 20 × 45 = 900 seconden, 15 minuten.\n\nTotaal 21 minuten. De 20 end-to-end-tests, nog geen 1% van alle tests, kosten 15 van de 21 minuten. Dat is de reden voor de piramide: wil je de pipeline sneller, kijk dan eerst naar de trage tests bovenin.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'flaky',
          title: 'De wankele test',
          teach: [
            'Een bekende valkuil is de wankele test (flaky test): een test die soms slaagt en soms faalt, zonder dat de code veranderde. Bijvoorbeeld omdat hij afhangt van de tijd of van een traag netwerk.\n\nWankele tests zijn gevaarlijk, omdat het team rode meldingen gaat negeren. Dan stopt niemand meer bij een echte fout. Het is hetzelfde als een andonlamp (andon) die steeds vals alarm geeft: na een week kijkt niemand meer.',
          ],
          why: [
            'Een test die soms faalt zonder reden, leert het team dat rood niets betekent. Als rood niets meer betekent, valt een echte fout niet meer op.',
          ],
          simpler: [
            'Denk aan een autoalarm dat elke nacht afgaat door een kat op de motorkap. Na een week draait niemand zich meer om. De nacht dat er echt iemand aan het portier zit, slaapt de hele straat door.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'debate',
          model: { id: 'pm.devops.tests.debate', after: 0 },
          title: 'Waar experts over twisten',
          teach: [
            'Waar experts over discussiëren: is de piramide nog de juiste vorm? Sommigen pleiten voor meer integratietests, omdat de meeste fouten tussen systemen zitten. De richting blijft hetzelfde: veel snelle tests, weinig trage.\n\nEen scherpe vraag aan een leverancier: “Hoe lang duren jullie automatische tests, en welke delen test je nog met de hand?” Als het antwoord “we testen alles met de hand in de acceptatieweek” is, weet je waar de vertraging zit.',
          ],
          why: [
            'De meeste fouten zitten op de plek waar systemen elkaar raken, daarom willen sommige teams meer integratietests. Het doel blijft dat snelle tests het meeste werk doen en trage tests zeldzaam zijn.',
          ],
          simpler: [
            'Denk aan een verhuizing: de meeste schade ontstaat niet in de losse kasten maar bij het sjouwen door de smalle gang. Je controleert dus liever vaak hoe kasten door de gang passen, en loopt maar af en toe de hele route na.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat een tester zegt: “Die test is gewoon wankel, druk nog maar een keer op opnieuw. Meestal gaat hij dan wel.”',
      recall: [
        {
          q: 'Een stukje software berekent de houdbaarheidsdatum voor een etiket. Een collega controleerde het met de hand en het klopte. Een automatische test vindt zij daarom niet nodig. Wat is je beste antwoord?',
          options: [
            '“Eens, want de berekening klopte en verandert zelf niet.”',
            '“Toch wel: die merkt het ook als een latere wijziging de datum breekt.”',
            '“Toch wel: die controleert of de printer het etiket goed afdrukt.”',
            '“Eens, want een mens ziet meer fouten dan een automatische test.”',
          ],
          answer: '“Toch wel: die merkt het ook als een latere wijziging de datum breekt.”',
          hint: 'Wat weet je over een jaar nog van een controle die je vandaag met de hand doet?',
          why: 'Haar controle was goed, maar geldt voor die dag. Maanden later verandert iemand iets in de buurt en controleert niemand de datum nog. Een automatische test (unittest) kijkt na iedere wijziging opnieuw, zonder dat iemand eraan hoeft te denken.',
        },
        {
          q: 'Het ordersysteem en de database werken los van elkaar goed. Toch komen orders soms verkeerd in de database terecht. Welke soort test vindt zo’n fout?',
          hint: 'Waar zit de fout: in het ene deel, in het andere, of ertussen?',
          options: [
            'Een unittest: controleert één stukje code los van de rest',
            'Een belastingtest: controleert of het systeem veel orders aankan',
            'Een schermtest: controleert of de knoppen op hun plek staan',
            'Een integratietest: controleert of twee delen goed samenwerken',
          ],
          answer: 'Een integratietest: controleert of twee delen goed samenwerken',
          why: 'Beide delen doen wat ze los moeten doen, dus een test van één stukje blijft groen. De fout zit in de overdracht: de een stuurt “1,5”, de ander leest “15”. Een integratietest zet ze echt aan elkaar en kijkt wat er aankomt.',
        },
        {
          q: 'Je team wil na elke wijziging weten of de software nog werkt. Een test van één stukje duurt een seconde. Een test van het hele systeem duurt tien minuten. Welke mix kies je?',
          hint: 'Hoe lang wil je wachten op een uitslag, en wat wil je dan weten?',
          options: [
            'Veel tests van stukjes, en een paar van het hele systeem',
            'Vooral tests van het hele systeem, want die lijken op de praktijk',
            'Tests van stukjes, en het hele systeem pas bij klachten',
            'Van beide soorten evenveel, zodat je weinig over het hoofd ziet',
          ],
          answer: 'Veel tests van stukjes, en een paar van het hele systeem',
          why: 'Honderd korte tests duren samen nog geen twee minuten, en je ziet meteen welk stukje stuk is. Een paar lange laten daarna zien of de stukjes samen ook werken; zonder die merkt de klant het als eerste. Met vooral lange tests wacht je uren op een uitslag. Deze verdeling heet de testpiramide.',
        },
        {
          q: 'Een automatische test van je software geeft soms een foutmelding. Draai je hem nog eens, dan slaagt hij. Het team zegt: “Gewoon opnieuw starten, dat doen we al weken.” Wat is het grootste gevaar?',
          hint: 'Bedenk waar een mislukte test voor dient, en wie er iets mee moet doen.',
          options: [
            'Dat het opnieuw starten het team te veel tijd kost',
            'Dat het team straks ook een echte fout wegklikt',
            'Dat de test de software zelf langzaam beschadigt',
            'Dat klanten de foutmelding van de test te zien krijgen',
          ],
          answer: 'Dat het team straks ook een echte fout wegklikt',
          why: 'Na tien keer vals alarm kijkt niemand meer op. De elfde keer is de fout echt, en die glipt erdoor. Net als een lamp op de lijn die steeds onterecht brandt. De verloren tijd is vervelend, maar kost je geen klant. Herstel zo’n wankele test, of haal hem weg.',
        },
        {
          kind: 'order',
          q: 'Een team test een bestelsysteem met drie soorten tests. Zet ze van klein naar groot: begin met de test die het kleinste stuk controleert.',
          items: [
            'Unittest: klopt de berekening van de korting?',
            'Integratietest: komt de korting goed in de database?',
            'End-to-end-test: kan een klant bestellen en betalen?',
          ],
          why: 'Hoe groter het stuk, hoe trager de test en hoe lastiger te vinden waar het misgaat. Daarom begin je klein. Faalt de grote test terwijl de kleine slagen, dan weet je dat de fout tussen de delen zit.',
        },
        {
          kind: 'all',
          q: 'Een team test al zijn software in één vaste week per maand, met de hand. Het team wil dat verbeteren. Welke uitspraken over testen kloppen? Kies alle juiste antwoorden.',
          options: [
            'Een wijziging die net na de testweek klaar is, wacht weken op een test',
            'Vakmensen zijn het oneens over hoeveel je de samenwerking tussen systemen moet testen',
            'Faalt een automatische test soms zomaar, dan is opnieuw draaien genoeg',
            'Vindt een kleine, snelle test dezelfde fout als een trage, dan kies je de kleine',
            'Met meer tests van het hele systeem krijg je sneller een uitslag',
          ],
          answers: [
            'Een wijziging die net na de testweek klaar is, wacht weken op een test',
            'Vakmensen zijn het oneens over hoeveel je de samenwerking tussen systemen moet testen',
            'Vindt een kleine, snelle test dezelfde fout als een trage, dan kies je de kleine',
          ],
          why: 'Is een wijziging net na de testweek klaar, dan ligt ze stil tot de volgende. Sommige vakmensen willen vooral de overdracht tussen systemen testen, anderen vooral kleine stukjes. Over één ding zijn ze het eens: weinig trage tests. Een test die soms zomaar faalt, herstel je, anders let niemand meer op rood.',
        },
      ],
      situation: {
        scene: 'Een kunststofverwerker laat een nieuwe koppeling bouwen tussen de weegschalen en het MES. De leverancier zegt: “Wij testen alles grondig met de hand in de laatste twee weken.” De projectleider vraagt jou of dat genoeg is.',
        ask: 'Wat adviseer je, en welke vragen stel je de leverancier?',
        model: '“Met de hand testen aan het eind betekent dat fouten pas laat opduiken, en bij elke kleine aanpassing moet je weer alles doorlopen. Ik zou vragen: welke automatische tests draaien er bij elke wijziging? Is er een test die controleert dat een gewicht goed in het MES aankomt? En hoe lang duren die tests? Ik zou in het contract vragen om automatische tests op de koppeling, niet alleen een testweek.”',
        rubric: [
          'Legt uit waarom alleen handmatig testen aan het eind laat en duur is',
          'Vraagt naar automatische tests per wijziging, met een concreet voorbeeld',
          'Maakt het afdwingbaar via het contract',
        ],
        pushback: {
          lines: [
            '“Automatische tests kosten extra bouwtijd. Dat betaalt de klant niet.”',
            '“Onze testers kennen het systeem door en door, die vinden alles.”',
          ],
          model: '“De eerste keer kost het tijd, dat klopt. Maar deze koppeling gaat jaren mee en wordt vaak aangepast; elke handmatige testronde kost jullie dan opnieuw dagen. En goede testers zijn waardevol, juist voor wat niet te automatiseren is. Laat ze niet elke keer hetzelfde controleren wat een test in een minuut doet.”',
          rubric: [
            'Erkent de extra kosten aan het begin',
            'Rekent de herhaalde handmatige rondes voor',
            'Geeft de testers een rol in plaats van ze weg te zetten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een unittest, een integratietest en een end-to-end-test, met een voorbeeld uit een fabriek.',
      terms: [
        {
          term: 'Automatische test',
          def: 'Klein programma dat met een vaste input controleert of de software de juiste uitkomst geeft, zonder dat iemand hoeft te klikken.',
        },
        {
          term: 'Unittest',
          def: 'Test die één klein stukje code los controleert. Duurt milliseconden.',
        },
        {
          term: 'Integratietest',
          def: 'Test die controleert of twee delen van een systeem goed samenwerken, zoals een applicatie en zijn database.',
        },
        {
          term: 'End-to-end-test',
          def: 'Test die een hele handeling naspeelt zoals een gebruiker die doet. Realistisch, maar traag en gevoelig.',
        },
        {
          term: 'Testpiramide',
          def: 'Vuistregel: veel snelle unittests, minder integratietests en weinig trage end-to-end-tests.',
        },
        {
          term: 'Wankele test',
          def: 'Test die soms slaagt en soms faalt zonder dat de code veranderde, waardoor het team meldingen gaat negeren.',
        },
      ],
    },
    {
      id: 'pm.devops.trunk',
      gist: 'Continuous integration betekent dat iedereen minstens dagelijks in de trunk samenvoegt, met build en tests; een branch die weken apart blijft is tussenvoorraad.',
      title: 'Continuous integration en trunk-based development',
      pre: [
        {
          q: 'Twee ontwikkelaars werken zes weken lang aan dezelfde software, elk in een eigen kopie. Daarna voegen ze de kopieën samen. Wat gebeurt er vaak?',
          options: [
            'Het samenvoegen gaat vanzelf, want de computer regelt dat',
            'Ze veranderden dezelfde stukken en zijn dagen bezig met uitzoeken',
            'Ze houden de nieuwste kopie en gooien de andere weg',
            'De software hoeft niet getest te worden, want dat deden ze al',
          ],
          answer: 'Ze veranderden dezelfde stukken en zijn dagen bezig met uitzoeken',
          why: 'De een heeft een regel herschreven die de ander net had weggehaald. Zulke botsingen moet je één voor één met de hand oplossen, en na zes weken zijn het er veel. Vaker samenvoegen houdt het klein.',
        },
      ],
      parts: [
        {
          id: 'branch',
          title: 'Branches en merge-conflicten',
          teach: [
            'In versiebeheer werkt een ontwikkelaar vaak op een branch: een aparte kopie van de code, zodat hij kan bouwen zonder anderen te storen. De hoofdlijn waar alles samenkomt heet de trunk of main.\n\nHoe langer een branch apart blijft, hoe verder hij afwijkt van de trunk. Bij het samenvoegen (merge) ontstaan dan merge-conflicten: twee mensen hebben dezelfde regels anders veranderd, en iemand moet met de hand uitzoeken wat klopt.',
          ],
          why: [
            'Een kopie die niemand bijwerkt, loopt achter op het origineel. Hoe meer tijd erin zit, hoe meer regels ondertussen door anderen zijn veranderd. Dat botst bij het samenvoegen.',
          ],
          simpler: [
            'Denk aan een gezin waar iedereen een eigen kopie van de boodschappenlijst bijwerkt, zonder die te delen. Na een week staat op elke kopie iets anders. Dan moet iemand regel voor regel uitzoeken wat klopt.',
          ],
          ask: [
            'r4',
            'r0',
          ],
        },
        {
          id: 'ci',
          title: 'Continuous integration is een gewoonte',
          teach: [
            'Continuous integration (CI) is het antwoord: iedereen voegt zijn werk minstens dagelijks samen in de trunk, en bij elke samenvoeging draaien de build en de automatische tests. Zo vind je een conflict of fout binnen minuten, als je nog weet wat je deed.\n\nDe CI in CI/CD is dus geen tool, maar een gewoonte. Een team met een CI-server dat pas na weken samenvoegt, doet geen continuous integration.',
          ],
          why: [
            'Een fout is het goedkoopst te vinden vlak nadat je hem maakte, want dan weet je nog wat je deed. Daarom werkt CI met kleine, dagelijkse samenvoegingen en een automatische controle bij elke samenvoeging.',
          ],
          simpler: [
            'Denk aan een groepsreis waar iedereen elke avond zijn uitgaven in het gedeelde schrift zet. Klopt er iets niet, dan weet iedereen nog wat er die dag was. Wie pas na weken afrekent, zoekt in een kluwen van bonnetjes.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'trunk',
          model: { id: 'pm.devops.trunk.trunk', after: 0 },
          title: 'Trunk-based development',
          teach: [
            'Trunk-based development gaat nog een stap verder: branches leven hooguit een paar uur tot een dag. DORA, het onderzoeksprogramma achter de State of DevOps-rapporten, noemt als kenmerken: drie of minder actieve branches, minstens dagelijks samenvoegen, en geen code freeze (een periode waarin niemand code mag toevoegen).\n\nHet tegenovergestelde zijn feature branches die weken leven, gevolgd door een integratiefase. DORA koppelt die aan lagere prestaties.',
          ],
          why: [
            'Hoe korter een branch leeft, hoe minder anderen ondertussen veranderen en hoe kleiner de kans op een conflict. Een code freeze is nodig als samenvoegen eng is; met korte branches is dat niet zo.',
          ],
          simpler: [
            'Denk aan een invoegstrook op de snelweg: auto’s voegen steeds rustig in tussen het andere verkeer. Wachten ze tot het eind van de dag en rijden ze dan tegelijk de weg op, dan loopt het vast.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'small',
          title: 'Werk in kleine stukken knippen',
          teach: [
            'Hoe kan dat, als een functie weken werk is? Door het werk in kleine stukken te knippen die elk al veilig in de trunk kunnen, ook al is de functie nog niet af. Het nog niet afgemaakte deel staat dan uit, achter een aan-uitschakelaar in de code (feature flag).\n\nVoor Lean-mensen: een lange branch is tussenvoorraad. Hij levert niets, veroudert, en verbergt fouten tot het samenvoegen. Dagelijks integreren is kleine series maken.',
          ],
          why: [
            'Een functie hoeft niet af te zijn om veilig in de trunk te staan, zolang het onafgemaakte deel uitstaat. Een lange branch is werk dat klaarligt maar nog niets oplevert, net als halffabricaten in een rek.',
          ],
          simpler: [
            'Denk aan het verbouwen van een huis terwijl je er blijft wonen: je sloopt niet alle muren tegelijk, maar kamer voor kamer. Het bewoonde deel blijft heel, en wat nog niet af is, zit achter een dichte deur.',
          ],
          example: {
            kind: 'faded',
            text: 'Een team van 6 ontwikkelaars bouwt een planningsmodule voor een machinebouwer. Ze werken met feature branches van gemiddeld 3 weken. Elke 3 weken is er een “mergeweek”: 2 ontwikkelaars zijn 4 dagen bezig met conflicten oplossen en fouten zoeken die pas na het samenvoegen opduiken.\n\nStap 1, de kosten: 2 ontwikkelaars × 4 dagen = 8 ontwikkeldagen per 3 weken. In 3 weken heeft het team 6 × 15 = 90 werkdagen. Dat is 8 / 90, ongeveer 9% van de capaciteit, aan samenvoegen alleen.\n\nStap 2, de oorzaak: de branches leven zo lang dat ze ver van de trunk afdrijven.',
            ask: 'Welke verandering stel je voor, en welke drie dingen heeft het team nodig om die veilig te maken?',
            reveal: 'Overstappen op trunk-based development: branches van hooguit een dag, minstens dagelijks samenvoegen. Daarvoor nodig: (1) snelle automatische tests die bij elke samenvoeging draaien, zodat een fout direct zichtbaar is; (2) werk in kleine stukken knippen die elk veilig in de trunk kunnen; (3) een schakelaar om half afgemaakte functies uit te zetten. De mergeweek verdwijnt niet in één keer, maar wordt kleiner met elke stap.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'review',
          title: 'Pull requests: kwaliteit tegen wachttijd',
          teach: [
            'Waar teams over discussiëren: werken met pull requests, waarbij een collega elke wijziging leest voordat hij de trunk in mag. Dat is goed voor kwaliteit, maar wachten op een review kan uren of dagen kosten. Veel teams houden pull requests daarom klein en reviewen binnen een paar uur.\n\nEen scherpe vraag: “Hoe oud is jullie oudste openstaande branch?” Weken oud betekent dat de integratiepijn nog moet komen.',
          ],
          why: [
            'Een extra paar ogen vangt fouten voor ze de trunk in gaan. Maar elke review is wachttijd, en hoe groter de wijziging, hoe langer hij leest en hoe langer hij wacht. Daarom werken teams met kleine pull requests.',
          ],
          simpler: [
            'Denk aan een krant die voor het drukken door een extra lezer wordt nagekeken. Dat vangt fouten, maar de krant wacht tot de lezer klaar is. Een korte pagina leest snel, een dik katern kost uren en staat dan stil.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een ontwikkelaar: “Ik merge pas als mijn feature helemaal af is, anders maak ik de trunk kapot.”',
      recall: [
        {
          q: 'Een ontwikkelaar werkt al vier weken in haar eigen kopie van de software. Ze moet haar werk nog samenvoegen met dat van de anderen. “Dat is zo gedaan, ik heb maar een paar regels veranderd.” Wat vind jij?',
          options: [
            'Ze heeft gelijk, want bij een paar regels gaat er weinig mis',
            'Ze heeft gelijk, want de computer voegt de regels vanzelf samen',
            'Ze heeft ongelijk, want regels van vier weken oud werken niet meer',
            'Ze heeft ongelijk, want de anderen veranderden intussen ook veel',
          ],
          answer: 'Ze heeft ongelijk, want de anderen veranderden intussen ook veel',
          hint: 'Bedenk wat haar inschatting buiten beeld laat.',
          why: 'Haar eigen stukje is klein, maar de anderen werkten ook vier weken door. Misschien haalde iemand net haar regels weg, of iets waar ze op rekent. Hoe langer je wacht, hoe groter die kans. Daarom voeg je liever dagelijks samen.',
        },
        {
          q: 'Een ontwikkelaar voegt zijn werk samen met dat van collega’s en laat het daarna automatisch testen. Een team zegt dat het dat voortdurend doet (continuous integration). Waaraan zie je dat het klopt?',
          hint: 'Vraag bij elke beschrijving hoe lang een fout onopgemerkt kan blijven.',
          options: [
            'Het team heeft een aparte computer die de software kan testen',
            'De testers werken samen, de ontwikkelaars in een eigen kopie',
            'De ontwikkelaars voegen hun werk minstens één keer per dag samen',
            'Het team voegt het werk samen in de laatste week voor een nieuwe versie',
          ],
          answer: 'De ontwikkelaars voegen hun werk minstens één keer per dag samen',
          why: 'Dan is een botsing hooguit een dag oud, en weet je nog wat je gisteren deed. Een testcomputer kopen helpt niet als iedereen toch weken in zijn eigen kopie blijft werken. Het gaat om de gewoonte, niet om het gereedschap.',
        },
        {
          q: 'DORA, een groot onderzoek onder softwareteams, keek hoe goed presterende teams hun werk samenvoegen. Een team heeft negen eigen kopieën van de code openstaan, sommige al weken. Welk advies past bij het onderzoek?',
          options: [
            'Hooguit drie kopieën tegelijk, en dagelijks samenvoegen',
            'Een vaste week aan het eind om de kopieën samen te voegen',
            'Een kopie openhouden tot de hele functie af is',
            'Een paar dagen niets veranderen voordat je samenvoegt',
          ],
          answer: 'Hooguit drie kopieën tegelijk, en dagelijks samenvoegen',
          why: 'Hoe minder kopieën en hoe korter ze bestaan, hoe minder botsingen en hoe sneller iets live kan. Een vaste week of een stop op wijzigingen haalt de botsingen niet weg, maar spaart ze op. Dit heet trunk-based development.',
        },
        {
          q: 'Een ontwikkelaar werkt vier weken in zijn eigen kopie van de software. Pas daarna voegt hij zijn werk samen met de rest. Je kijkt er als Lean-consultant naar. Waar lijkt dat werk het meest op?',
          options: [
            'Op standaardwerk: de vaste, beste manier van werken',
            'Op een veiligheidsvoorraad: extra werk dat een tekort opvangt',
            'Op een poka-yoke: een hulpmiddel dat fouten in het werk voorkomt',
            'Op tussenvoorraad: werk dat ligt en nog niets oplevert',
          ],
          answer: 'Op tussenvoorraad: werk dat ligt en nog niets oplevert',
          why: 'Het werk is gedaan, maar niemand heeft er iets aan en niemand weet of het past. Fouten zie je pas bij het samenvoegen. Dat ken je van een rek met halffabricaten: het kost geld en verbergt problemen.',
        },
        {
          kind: 'match',
          q: 'Ontwikkelaars werken samen aan één programma. Ze gebruiken daarbij vier Engelse woorden. Wat betekenen die?',
          pairs: [
            [
              'Branch',
              'Een eigen kopie, om te bouwen zonder anderen te storen',
            ],
            [
              'Trunk (ook wel main)',
              'De gezamenlijke versie, waar ieders werk in terechtkomt',
            ],
            [
              'Merge',
              'Je eigen werk terugzetten in de gezamenlijke versie',
            ],
            [
              'Merge conflict',
              'Twee mensen veranderden dezelfde regel, elk op hun manier',
            ],
          ],
          why: 'Denk aan een document waar je met meer mensen aan werkt. Je maakt een kopie, past iets aan en zet het terug. Heeft een ander intussen dezelfde zin veranderd, dan moet iemand kiezen. Hoe korter je kopie bestaat, hoe minder vaak dat gebeurt.',
        },
        {
          kind: 'all',
          q: 'In een softwareteam leest een collega elke wijziging na voordat die erin mag: een pull request. Wijzigingen blijven dagen liggen. De teamleider wil het nalezen schrappen. Wat antwoord je? Kies alle juiste antwoorden.',
          options: [
            '“Spaar ze op en lees ze één keer per week samen na”',
            '“Het probleem is het wachten, niet het nalezen zelf”',
            '“Maak de wijzigingen kleiner, dan zijn ze sneller gelezen”',
            '“Laat mensen zolang doorwerken in een eigen kopie, dan kost wachten niets”',
            '“Een tweede paar ogen haalt fouten uit het werk”',
          ],
          answers: [
            '“Het probleem is het wachten, niet het nalezen zelf”',
            '“Maak de wijzigingen kleiner, dan zijn ze sneller gelezen”',
            '“Een tweede paar ogen haalt fouten uit het werk”',
          ],
          why: 'Schrap je het nalezen, dan komen fouten er ongezien in. Een klein stukje is snel gelezen, dus dan hoeft het niet te blijven liggen. Spaar je wijzigingen op of werkt ieder door in een eigen kopie, dan groeien de verschillen. Bij het samenvoegen botst het werk dan.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van verpakkingen bouwt het interne IT-team koppelingen tussen ERP en MES. Elke maand is er een week “code freeze” voor de release, waarin niemand nieuwe code mag toevoegen. De teamleider zegt: “Die freeze is onze kwaliteitsgarantie.”',
        ask: 'Hoe ga je het gesprek aan over de freeze?',
        model: '“Ik snap waarom de freeze er is: jullie willen niet dat er vlak voor een release nog iets stukgaat. Maar een week freeze per maand is een kwart van de tijd waarin niets nieuws de trunk in gaat, en daarna komt alles tegelijk. Wat als we de kwaliteit inbouwen in plaats van aan het eind afdwingen: elke dag samenvoegen met automatische tests, zodat de trunk altijd releasebaar is?”',
        rubric: [
          'Erkent de reden achter de freeze',
          'Rekent de kosten van de freeze voor',
          'Stelt kwaliteit inbouwen voor als alternatief voor afdwingen aan het eind',
        ],
        pushback: {
          lines: [
            '“Zonder freeze gaat er geheid iets mis vlak voor de release. Dat hebben we vroeger meegemaakt.”',
            '“Dagelijks samenvoegen klinkt mooi, maar onze tests dekken lang niet alles.”',
          ],
          model: '“Dat laatste is precies het punt: de freeze vangt op wat de tests missen. Laten we niet de freeze in één keer schrappen. Eerst de tests op de ERP-koppeling uitbreiden, dan de freeze inkorten naar twee dagen, en kijken of het aantal fouten na de release gelijk blijft.”',
          rubric: [
            'Benoemt dat de freeze een symptoom is van te weinig tests',
            'Stelt een geleidelijke afbouw voor',
            'Maakt het meetbaar met fouten na de release',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom dagelijks samenvoegen veiliger is dan na weken, met de vergelijking van kleine series.',
      terms: [
        {
          term: 'Branch',
          def: 'Aparte kopie van de code in versiebeheer, waarop iemand kan werken zonder anderen te storen.',
        },
        {
          term: 'Trunk',
          def: 'De hoofdlijn van de code waar al het werk samenkomt, ook wel main genoemd.',
        },
        {
          term: 'Merge-conflict',
          def: 'Situatie waarin twee mensen dezelfde regels code anders veranderden, zodat iemand met de hand moet kiezen wat klopt.',
        },
        {
          term: 'Continuous integration',
          def: 'Gewoonte waarbij iedereen minstens dagelijks samenvoegt in de trunk, met build en automatische tests bij elke samenvoeging.',
        },
        {
          term: 'Trunk-based development',
          def: 'Werkwijze met branches van hooguit een dag, drie of minder actieve branches en geen code freezes.',
        },
        {
          term: 'Code freeze',
          def: 'Periode, vaak voor een release, waarin niemand nieuwe code mag toevoegen.',
        },
      ],
    },
    {
      id: 'pm.devops.cdflow',
      gist: 'Continuous delivery kan elke versie live zetten, maar een mens kiest wanneer; in de fabriek past automatisch live gaan zelden bij machinesoftware.',
      title: 'Continuous delivery op de fabrieksvloer',
      pre: [
        {
          q: 'Twee teams laten elke nieuwe versie van hun software automatisch testen. Het ene werkt met continuous delivery, het andere met continuous deployment. Wat is het verschil?',
          hint: 'Allebei bouwen en testen ze op dezelfde manier. Zoek de ene stap waarin ze kunnen verschillen.',
          options: [
            'Delivery is voor apparatuur in de fabriek, deployment voor websites',
            'Delivery slaat de tests over, deployment draait ze wel',
            'Het zijn twee namen voor hetzelfde: automatisch testen en live zetten',
            'Bij delivery zet een mens de versie live, bij deployment gaat dat vanzelf',
          ],
          answer: 'Bij delivery zet een mens de versie live, bij deployment gaat dat vanzelf',
          why: 'Tot en met de tests werken ze gelijk. Daarna kiest bij delivery een mens het moment, en dat is handig als een wijziging tijdens een productierun gevaarlijk is. Bij deployment is er geen knop meer: geslaagd is live.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Delivery en deployment',
          teach: [
            'De CD in CI/CD heeft twee betekenissen. Continuous delivery: elke versie die door de pipeline komt, kán op elk moment live, maar een mens kiest wanneer. Continuous deployment: elke versie die alle tests haalt, gaat vanzelf live, zonder knop.\n\nHet boek Continuous Delivery van Jez Humble en David Farley (2010) maakte het eerste idee bekend. De kern: live gaan is een saaie routine, geen project.',
          ],
          why: [
            'Alles ervoor is gelijk: bouwen, testen en klaarzetten. Het verschil is wie beslist over live gaan, een mens of de pipeline zelf. Door live gaan te automatiseren wordt het een saaie routine.',
          ],
          simpler: [
            'Denk aan een nieuwbouwwoning die af en gekeurd is. Bij continuous delivery overhandigt de makelaar de sleutel op een dag die de kopers kiezen. Bij continuous deployment valt de sleutel vanzelf in de bus zodra de keuring klaar is.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'window',
          model: { id: 'pm.devops.cdflow.window', after: 0 },
          title: 'Het onderhoudsvenster',
          teach: [
            'In een fabriek past continuous deployment zelden overal. Software die een machine aanstuurt, zoals PLC-code (de programmeerbare besturing in een machine) of SCADA (het systeem waarmee operators een installatie bewaken en bedienen), wijzig je liever niet tijdens een productierun, ook al kan de PLC wijzigingen hebben terwijl hij draait.\n\nDaar werk je met een onderhoudsvenster (maintenance window): een afgesproken moment, bijvoorbeeld bij een ploegwissel of geplande stop, waarop een update mag. Continuous delivery kan dan nog steeds: de versie staat klaar, getest, en wacht op het venster.',
          ],
          why: [
            'Een machine die draait, maakt product. Verandert de besturing midden in een run, dan kan kwaliteit of veiligheid in gevaar komen. Een venster legt de update op een moment dat er niets te verpesten valt.',
          ],
          simpler: [
            'Denk aan een spoorbaan die wordt vernieuwd: dat gebeurt ’s nachts of in het weekend, als er geen treinen rijden. De nieuwe rails liggen al klaar, maar worden pas gelegd als het spoor is afgesloten.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'valid',
          title: 'Veiligheid en validatie',
          teach: [
            'Een tweede verschil met kantoor-IT: in de productie hangt veiligheid of voedselveiligheid aan software. In de farmaceutische industrie moet software bovendien gevalideerd zijn: aantoonbaar getest volgens vaste regels, met documentatie.\n\nDat betekent niet dat automatiseren niet mag. Een pipeline die elke test vastlegt, levert juist het bewijs dat een auditor wil zien. Veel validatiewerk is handwerk dat een pipeline kan overnemen.',
          ],
          why: [
            'Waar een fout schade geeft aan mensen of product, moet je kunnen bewijzen dat je gecontroleerd hebt. Een pipeline die elke test vastlegt, levert dat bewijs vanzelf, terwijl handwerk fouten maakt en tijd kost.',
          ],
          simpler: [
            'Denk aan een restaurant dat voor de voedselinspectie de temperatuur van de koelcel bijhoudt. Schrijft een sensor die metingen vanzelf op, dan heb je het bewijs zonder extra werk en zonder dat iemand een regel vergeet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'broken',
          title: 'Een kapotte build gaat voor',
          teach: [
            'Binnen een team geldt één regel: een kapotte build (broken build), een pipeline die rood staat, heeft voorrang op al het andere werk. Niemand voegt nieuwe code toe tot hij weer groen is.\n\nDat is het andonkoord van Toyota in software: de lijn stopt, het team duikt er samen op, en pas als het opgelost is gaat het werk verder. Een team dat een rode pipeline dagen laat staan, werkt zonder vangnet.',
          ],
          why: [
            'Een rode pipeline betekent dat niemand meer weet of nieuwe code werkt. Bouw je er toch op door, dan stapelen fouten zich op bovenop de oude. Stoppen en samen oplossen houdt de fout klein.',
          ],
          simpler: [
            'Denk aan een lek in een kampeertent. Gooi je er nog wat spullen in en wacht je tot morgen, dan is alles nat. Dicht je het lek meteen, dan blijft de schade klein.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'ot',
          title: 'OT in dezelfde pipeline?',
          teach: [
            'Waar experts over discussiëren: hoe ver je OT (operationele technologie: de systemen die machines en processen aansturen) moet meenemen in dezelfde pipeline als IT. Sommige leveranciers bieden versiebeheer en automatische tests voor PLC-code; veel fabrieken doen het nog met de hand en een USB-stick.\n\nEen scherpe vraag: “Als we morgen een fout in de lijnbesturing vinden, hoe lang duurt het voordat de oplossing veilig op de machine staat?”',
          ],
          why: [
            'OT stuurt echte machines aan, waar een update voorzichtiger moet dan op kantoor. Maar zonder versiebeheer en tests weet niemand precies welke code op de machine staat, en dat maakt elke reparatie trager.',
          ],
          simpler: [
            'Denk aan een oude vrachtwagen die jarenlang door verschillende monteurs is bijgewerkt, zonder onderhoudsboekje. Valt hij uit, dan weet niemand welke onderdelen erin zitten en duurt de reparatie lang. Met een boekje weet je het meteen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een frisdrankfabriek heeft drie soorten software. De vraag is per soort: continuous deployment, continuous delivery of handmatig met een vast venster?\n\nSoort 1, het dashboard dat OEE (Overall Equipment Effectiveness, hoe goed een lijn zijn tijd benut) toont in de kantine. Gaat het een uur mis, dan stopt er niets. Advies: continuous deployment, elke goedgekeurde versie gaat vanzelf live.\n\nSoort 2, het MES dat orders naar de lijnen stuurt. Een fout kan de productie stilleggen. Advies: continuous delivery, de versie staat getest klaar en gaat live in een afgesproken venster bij de ploegwissel, met iemand van productie erbij.',
            ask: 'Soort 3 is de PLC-code van de vulmachine, die de vulhoogte en de doseerpomp regelt. Wat adviseer je?',
            reveal: 'Geen continuous deployment. Update alleen in een gepland onderhoudsvenster bij stilstand, na een test op een simulatie of testopstelling, met een vastgelegde versie die je kunt terugzetten, en een controle met productie voordat de lijn weer start. Versiebeheer en automatische controles helpen hier wél: zo weet je precies welke code op de machine staat. Het tempo is lager omdat een fout hier productkwaliteit of veiligheid raakt.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort van een OT-engineer: “Bij ons gaat een PLC-update met een laptop naar de machine, en de laatste versie staat op de USB-stick van Henk.”',
      recall: [
        {
          q: 'Een team maakt een app. Slaagt een nieuwe versie voor alle automatische tests, dan staat ze een minuut later bij de gebruikers. Niemand drukt op een knop. Hoe heet die manier van werken?',
          options: [
            'Continuous delivery: de versie staat klaar, een mens kiest het moment',
            'Continuous deployment: een geslaagde versie gaat vanzelf live',
            'Continuous integration: ontwikkelaars voegen dagelijks hun werk samen',
            'Release train: nieuwe versies gaan op vaste datums samen live',
          ],
          answer: 'Continuous deployment: een geslaagde versie gaat vanzelf live',
          why: 'Dit kan als je tests goed zijn en een fout weinig kwaad doet en snel te herstellen is. Is er wel een mens die het moment kiest, dan heet het continuous delivery. Dat past beter bij software die machines aanstuurt.',
        },
        {
          q: 'Een fabriek draait dag en nacht. Er liggen vier nieuwe softwareversies klaar, die alle automatische tests hebben gehaald. Welke mag vanzelf live gaan, zonder dat iemand het moment kiest?',
          options: [
            'Die voor de vulmachine, waarvan de oude versie klaarstaat',
            'Die voor de robotarm, die het langst van de vier is getest',
            'Die voor de urenregistratie, waar vaker een foutje in zit',
            'Die voor de ovenbesturing, met de kleinste wijziging',
          ],
          answer: 'Die voor de urenregistratie, waar vaker een foutje in zit',
          why: 'Een fout in de urenregistratie herstel je morgen. Een machine die tijdens het draaien anders gaat doen, kan iemand verwonden of een partij bederven. Lang testen en een oude versie achter de hand zijn goed, maar dan nog kiest een mens een geplande stop.',
        },
        {
          q: 'Een team laat zijn software automatisch bouwen en testen. Sinds vanochtend mislukt dat: het lampje staat op rood. Er ligt ook nieuw werk klaar. Wat doet het team volgens de gangbare afspraak?',
          options: [
            'Eerst samen de fout herstellen, en dan pas nieuw werk toevoegen',
            'Doorbouwen, en één collega vrijmaken om de fout te zoeken',
            'De mislukte test even uitzetten, zodat het nieuwe werk door kan',
            'Nieuw werk wel toevoegen, maar nog niet live zetten',
          ],
          answer: 'Eerst samen de fout herstellen, en dan pas nieuw werk toevoegen',
          why: 'Zolang het rood is, merk je een tweede fout niet op: rood blijft rood. Zoekt één collega terwijl de rest doorbouwt, dan moet hij straks tien wijzigingen uitzoeken in plaats van één. Het is net als een lijn die stopt als iemand aan het andonkoord trekt.',
        },
        {
          q: 'Een medicijnfabriek moet bij een controle kunnen bewijzen dat haar software getest is voordat die in gebruik ging. Hoe helpt het om het testen te automatiseren?',
          options: [
            'De controleur kan de nieuwe versie goedkeuren voordat die live gaat',
            'De uitslag van de tests wordt per versie vanzelf bewaard',
            'De fabriek hoeft dan niet meer te bewijzen dat er getest is',
            'De tests zijn dan zo goed dat er geen fouten meer in de software zitten',
          ],
          answer: 'De uitslag van de tests wordt per versie vanzelf bewaard',
          why: 'Met de hand vergeet iemand een formulier of vult het achteraf in. De computer noteert bij iedere versie welke tests draaiden, wanneer en met welke uitslag. De controleur leest dat later na. Aantoonbaar testen volgens vaste regels heet validatie.',
        },
        {
          kind: 'match',
          q: 'Een team maakt software voor een medicijnfabriek die dag en nacht draait. Wat bedoelt het met deze vier woorden?',
          pairs: [
            [
              'Continuous delivery',
              'Nieuwe versies liggen getest klaar; een mens kiest wanneer ze live gaan',
            ],
            [
              'Onderhoudsvenster',
              'De afgesproken tijd waarop de machines stilstaan voor een update',
            ],
            [
              'Kapotte build',
              'Het automatisch bouwen of testen mislukt, en dat herstel je eerst',
            ],
            [
              'Validatie',
              'Volgens vaste regels testen en het bewijs daarvan bewaren',
            ],
          ],
          why: 'In zo’n fabriek mag je niet zomaar iets veranderen. Je wilt dus dat er altijd een geteste versie klaarligt, dat je het moment zelf kiest en dat je kunt laten zien wat er getest is. Staat het bouwen op rood, dan stokt dat allemaal.',
        },
        {
          kind: 'all',
          q: 'Een fabriek wil de software van een vulmachine bijwerken. Een foute versie kan de lijn stilleggen of het product bederven. Wat hoort bij een goede aanpak? Kies alle juiste antwoorden.',
          options: [
            'Bijwerken tijdens het draaien, want dan zie je meteen of het werkt',
            'Bijwerken op een afgesproken moment waarop de machine stilstaat',
            'Testen nadat de nieuwe versie op de machine staat',
            'Zorgen dat de nieuwe versie vooraf getest klaarligt',
            'De versie automatisch live zetten zodra de tests slagen',
          ],
          answers: [
            'Bijwerken op een afgesproken moment waarop de machine stilstaat',
            'Zorgen dat de nieuwe versie vooraf getest klaarligt',
          ],
          why: 'Staat de machine toch stil, dan kost een update geen productie. En die tijd is kort, dus wil je dan niet nog aan het testen zijn. Automatisch live zetten is prima voor een website, maar hier bepaalt de productie het moment.',
        },
      ],
      situation: {
        scene: 'Bij een bakkerij met vijf lijnen wil de nieuwe IT-manager “continuous deployment voor alles, net als bij Spotify”. De technische dienst is boos: “Die gaat straks midden in de nacht onze ovenbesturing updaten.” Jij wordt gevraagd om te bemiddelen.',
        ask: 'Wat stel je voor, zodat beide kanten iets winnen?',
        model: '“Laten we per soort software kijken wat een fout kost. Voor dashboards en rapporten kan continuous deployment prima. Voor het MES: getest klaarzetten en live in een afgesproken venster bij de ploegwissel. Voor de ovenbesturing: alleen bij een geplande stop, met de technische dienst erbij. Wat we overal doen: versiebeheer en automatische tests, zodat we altijd weten wat er draait.”',
        rubric: [
          'Maakt onderscheid naar wat een fout kost per soort software',
          'Geeft OT een eigen, voorzichtiger ritme',
          'Vindt gemeenschappelijke grond in versiebeheer en tests',
        ],
        pushback: {
          lines: [
            '“Als we voor OT een uitzondering maken, verandert daar nooit iets.” (IT-manager)',
            '“Versiebeheer voor PLC’s? Dat hebben we nooit nodig gehad.” (technische dienst)',
          ],
          model: 'Tegen de IT-manager: “Geen uitzondering, een ander tempo. We beginnen met versiebeheer op de PLC’s, dat is al winst.” Tegen de technische dienst: “Weet je nu zeker welke versie op oven 3 staat? Als die vannacht uitvalt, wil je de juiste versie in tien minuten terug kunnen zetten.”',
          rubric: [
            'Spreekt elke kant aan op zijn eigen zorg',
            'Maakt van de uitzondering een ander tempo, geen stilstand',
            'Laat het nut van versiebeheer zien met een storing',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je in een fabriek niet alle software hetzelfde behandelt in de pipeline.',
      terms: [
        {
          term: 'Continuous delivery',
          def: 'Elke versie uit de pipeline kan op elk moment live; een mens kiest wanneer.',
        },
        {
          term: 'Continuous deployment',
          def: 'Elke versie die alle tests haalt, gaat zonder menselijke stap vanzelf live.',
        },
        {
          term: 'Onderhoudsvenster',
          def: 'Afgesproken moment, zoals een geplande stop of ploegwissel, waarop een update mag worden uitgevoerd.',
        },
        {
          term: 'Kapotte build',
          def: 'Een pipeline die rood staat. Volgens de gangbare regel gaat het repareren ervan voor op al het andere werk.',
        },
        {
          term: 'OT',
          def: 'Operationele technologie: de systemen die machines en processen aansturen, zoals PLC’s en SCADA.',
        },
      ],
    },
    {
      id: 'pm.devops.fourkeys',
      gist: 'DORA is bekend van vier sleutels: twee voor snelheid, twee voor stabiliteit. Bij de beste teams gaan ze samen. Sinds 2024 telt DORA vijf cijfers.',
      title: 'DORA: de vier sleutelmetingen',
      pre: [
        {
          q: 'Een softwareteam zet tien keer per week een nieuwe versie live. “Dus wij zijn een topteam”, zegt het. Welke informatie mis je nog?',
          options: [
            'Hoeveel regels code het team gemiddeld per week schrijft',
            'Hoe tevreden het team is over zijn eigen werk',
            'Hoe vaak het misgaat, en hoe snel dat hersteld is',
            'Hoeveel ontwikkelaars er in het team zitten',
          ],
          answer: 'Hoe vaak het misgaat, en hoe snel dat hersteld is',
          why: 'Tien versies waarvan er vier misgaan, is slechter dan twee goede. DORA, een groot onderzoek onder softwareteams, kijkt daarom naar twee dingen: hoe snel iets live komt en hoe vaak dat stukloopt. Tevredenheid en teamgrootte zeggen hier niets over.',
        },
      ],
      parts: [
        {
          id: 'dora',
          title: 'Wat DORA is',
          teach: [
            'DORA staat voor DevOps Research and Assessment: een onderzoeksprogramma dat sinds 2014 jaarlijks duizenden IT-professionals ondervraagt. Nicole Forsgren, Jez Humble en Gene Kim vatten de eerste jaren samen in het boek Accelerate (2018). Sinds eind 2018 hoort DORA bij Google Cloud.\n\nDe jaarlijkse uitkomst heet het State of DevOps-rapport. De bekendste bijdrage zijn een paar metingen die laten zien hoe goed een team software levert.',
          ],
          why: [
            'Zonder onderzoek weet je niet welke werkwijzen echt bij goede resultaten horen. DORA vraagt elk jaar veel teams hoe ze werken en wat ze opleveren, en zoekt wat daar samenhangt.',
          ],
          simpler: [
            'Denk aan een bijenhoudersvereniging die elk jaar alle leden vraagt hoe ze hun bijenvolken verzorgen en hoeveel honing ze oogsten. Na jaren zie je welke gewoonten bij een goede oogst horen. Het jaaroverzicht is het rapport.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'speed',
          title: 'Twee sleutels voor snelheid',
          teach: [
            'Twee metingen gaan over snelheid. Deployfrequentie (deployment frequency): hoe vaak een team een nieuwe versie in productie zet, de echte systemen die gebruikers gebruiken. Bijvoorbeeld drie keer per dag, of één keer per maand.\n\nDoorlooptijd van een wijziging (change lead time): hoe lang het duurt van een commit, een opgeslagen wijziging in versiebeheer, tot die wijziging in productie draait. Dat is het deel van de keten dat het team zelf in de hand heeft.',
          ],
          why: [
            'Snelheid laat zien hoe vaak en hoe snel waarde bij gebruikers komt. De doorlooptijd begint bij de commit, omdat het team dat deel van de keten zelf in de hand heeft.',
          ],
          simpler: [
            'Denk aan een bezorgdienst: hoe vaak per dag vertrekt er een bus, en hoeveel tijd zit er tussen inladen en afleveren? Het ene is de frequentie, het andere de doorlooptijd.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'stable',
          title: 'Twee sleutels voor stabiliteit',
          teach: [
            'Twee metingen gaan over stabiliteit. Faalpercentage van wijzigingen (change fail rate): het aandeel van de deploys dat direct ingrijpen nodig heeft, bijvoorbeeld terugdraaien of een spoedreparatie.\n\nHersteltijd na een mislukte deploy (failed deployment recovery time): hoe lang het duurt om te herstellen als een deploy misgaat. Tot 2023 heette die meting MTTR (mean time to restore); DORA beperkte hem toen tot storingen door een eigen wijziging, niet door bijvoorbeeld een stroomstoring in het datacenter. Sinds 2024 deelt DORA hersteltijd anders in; dat zie je in de volgende stap.',
          ],
          why: [
            'Een snelle levering is weinig waard als hij vaak kapotgaat of lang kapot blijft. Het faalpercentage telt hoe vaak het misgaat, de hersteltijd hoe lang het duurt voor het weer werkt.',
          ],
          simpler: [
            'Denk aan een lift in een flat: hoe vaak staat hij stil, en hoe lang duurt het voor de monteur hem weer aan de praat heeft? Het ene zegt hoe vaak, het andere hoe lang.',
          ],
          ask: [
            'r2',
            'r0',
          ],
        },
        {
          id: 'together',
          model: { id: 'pm.devops.fourkeys.together', after: 1 },
          title: 'De vier sleutels samen',
          teach: [
            'Samen heten ze vaak de vier sleutels (four keys). De kern van DORA: de beste teams scoren op alle vier goed. Snelheid en stabiliteit zijn geen ruil, maar gaan samen, omdat kleine wijzigingen makkelijker te testen en te herstellen zijn.\n\nVoor jou als Lean-consultant: de doorlooptijd lijkt op doorlooptijd in een waardestroom, en het faalpercentage op first pass yield, het deel dat in één keer goed is, maar dan omgekeerd.',
            'Sinds 2024 telt DORA vijf cijfers, in twee andere groepen. Doorvoer (throughput) gaat over hoe snel een wijziging live komt. Daar hoort hersteltijd nu bij. Instabiliteit (instability) gaat over extra werk door een deploy: het faalpercentage, en als nieuw cijfer het herwerkpercentage. Dat is het deel van de deploys dat ongepland was, om een fout te herstellen.\n\nLaat een IT-team vier sleutels zien, met hersteltijd onder stabiliteit? Dan gebruikt het de indeling van voor 2024. De cijfers zelf blijven bruikbaar.',
          ],
          why: [
            'Een kleine wijziging is makkelijk te testen en terug te draaien, dus er gaat weinig mis en het herstel is snel. Daarom versterken snelheid en stabiliteit elkaar.',
            'Een reparatie is ook een wijziging die live moet. Hersteltijd zegt dus vooral hoe snel een team iets live krijgt. En faalpercentage en herwerkpercentage horen bij elkaar: allebei tellen ze extra werk na een deploy.',
          ],
          simpler: [
            'Denk aan een vrachtschip dat met kleine ladingen vaak vaart: elke lading is snel gecontroleerd en bij schade is er weinig kwijt. Een enorme lading die zelden vaart is traag, en bij schade is veel weg.',
            'Denk aan een bakker die telt hoe snel een taart klaar is, ook als hij een mislukte taart opnieuw maakt. Dat is doorvoer. Hoeveel taarten hij over moet doen, is instabiliteit.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'practice',
          title: 'Cijfers van een snoepfabriek',
          teach: [
            'Wat je in de praktijk hoort: “Wij deployen maar één keer per kwartaal, want dan gaat er minder mis.” DORA laat zien dat het vaak andersom is: zeldzame, grote deploys gaan vaker mis en herstellen duurt langer.\n\nEen scherpe vraag aan een IT-team: “Hoe vaak zetten jullie iets in productie, en hoe vaak moet je daarna direct ingrijpen?” Weet niemand het antwoord, dan wordt er nog niet gemeten.',
          ],
          why: [
            'Een zeldzame, grote deploy bevat veel wijzigingen tegelijk. Dat maakt een fout moeilijk te vinden en herstel langzaam. Wie niets telt, ziet dat niet.',
          ],
          simpler: [
            'Denk aan een tuinman die de heg maar zelden knipt: dat is een ingrijpende klus en een verkeerde snee valt pas op als alles is weggeknipt. Vaak bijknippen houdt elke snee klein.',
          ],
          example: {
            kind: 'worked',
            text: 'Het IT-team van een snoepfabriek bouwt koppelingen tussen ERP en MES. Jij verzamelt de cijfers over de afgelopen 4 weken.\n\nDeployfrequentie: 8 deploys in 4 weken, dus 8 / 4 = 2 per week.\nDoorlooptijd van een wijziging: een typische wijziging staat 6 werkdagen na de commit in productie, vooral omdat hij wacht op een wekelijks testmoment.\nFaalpercentage van wijzigingen: 2 van de 8 deploys moesten direct worden teruggedraaid. 2 / 8 = 25%.\nHersteltijd: de twee mislukte deploys waren na 1 uur en na 3 uur hersteld.\n\nConclusie: het team levert redelijk vaak, maar één op de vier deploys gaat mis. Daar ligt de eerste verbetering.',
          },
          pictures: [
            {
              id: 'pm.devops.fourkeys.plant',
              alt: 'Vier cijfers van een snoepfabriek: 2 deploys per week, 6 werkdagen doorlooptijd, 25% faalpercentage en herstel na 1 en 3 uur.',
            },
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat een IT-manager zegt: “We halen alle deadlines, dus waarom zou ik DORA-cijfers bijhouden?”',
      recall: [
        {
          q: 'Een team meet hoe snel het herstelt als een nieuwe versie misgaat. Deze week brak een update het bestelscherm: 2 uur stil. Later viel het internet van de provider uit: 6 uur stil. Welk getal hoort in de meting?',
          options: [
            '2 uur, want de tweede storing kwam niet door het team',
            '4 uur, want dat is het gemiddelde van de twee',
            '6 uur, want de langste storing telt het zwaarst',
            '8 uur, want zo lang konden klanten niet bestellen',
          ],
          answer: '2 uur, want de tweede storing kwam niet door het team',
          hint: 'Kijk waar elke storing vandaan kwam.',
          why: 'Het cijfer moet laten zien hoe goed het team met zijn eigen wijzigingen omgaat. Aan de provider kan het niets veranderen. Tel je die mee, dan weet je niet meer of het team beter wordt. DORA noemt dit de failed deployment recovery time.',
        },
        {
          q: 'Een klant vraagt maandag om een knop. Woensdag slaat een ontwikkelaar de code op, vrijdag werkt de knop bij de klant. DORA, een onderzoek onder softwareteams, meet de doorlooptijd van een wijziging. Van wanneer tot wanneer?',
          hint: 'Vergelijk waar de klok start en stopt, en welke van die momenten een systeem kan vastleggen.',
          options: [
            'Van maandag tot woensdag: van de vraag tot de code er is',
            'Van woensdag tot vrijdag: van opslaan tot de klant hem gebruikt',
            'Van maandag tot vrijdag: van de vraag tot de klant hem gebruikt',
            'De vrijdag zelf: de tijd die het installeren kost',
          ],
          answer: 'Van woensdag tot vrijdag: van opslaan tot de klant hem gebruikt',
          why: 'Voor woensdag gaat het om kiezen en plannen; dat verschilt per bedrijf en is lastig te meten. Vanaf het opslaan (de commit) legt een systeem de tijd vast. Je ziet dus hoe snel klaar werk bij de klant komt. Dit heet change lead time.',
        },
        {
          q: 'Een IT-team laat je de vier sleutels van DORA zien, een groot onderzoek onder softwareteams. Twee cijfers staan onder “snelheid” en twee onder “stabiliteit”. Welke twee staan onder stabiliteit?',
          options: [
            'Hoe vaak er een nieuwe versie komt, en hoe lang het duurt tot een wijziging bij de gebruikers is',
            'Hoe vaak een nieuwe versie misgaat, en hoe snel dat hersteld is',
            'Hoeveel automatische tests een team heeft, en hoeveel daarvan slagen',
            'Hoeveel gebruikers bellen, en hoe snel ze antwoord krijgen',
          ],
          answer: 'Hoe vaak een nieuwe versie misgaat, en hoe snel dat hersteld is',
          why: 'Beide gaan over wat er gebeurt als een nieuwe versie misgaat: hoe vaak, en hoe lang de gebruiker er last van heeft. Hoe vaak je levert en hoe lang het duurt tot een wijziging bij de gebruikers is, zeggen iets over snelheid. Dit is de bekende indeling. Sinds 2024 zet DORA de hersteltijd in een andere groep.',
        },
        {
          q: 'Een directeur zegt: “Als we vaker een nieuwe versie uitbrengen, gaat er vast meer stuk.” Wat vond DORA, een groot onderzoek onder softwareteams, daarover?',
          options: [
            'Dat klopt: snelle teams hebben gemiddeld de meeste storingen',
            'Dat klopt bij grote teams, maar niet bij kleine teams',
            'Eerst moet een team een jaar zonder storingen werken, dan pas sneller',
            'De beste teams brengen vaker iets uit én hebben minder storingen',
          ],
          answer: 'De beste teams brengen vaker iets uit én hebben minder storingen',
          why: 'Wie vaak levert, levert kleine stukjes. Een klein stukje is goed te testen en een fout is snel gevonden. Zo gaan snel en stabiel samen. Dat is geen vrijbrief: ga je sneller zonder kleine stukjes en goede tests, dan heeft de directeur gelijk.',
        },
        {
          kind: 'match',
          q: 'In gesprekken over goede softwareteams vallen steeds drie namen. Wat is elk?',
          pairs: [
            [
              'DORA',
              'Het onderzoeksprogramma dat jaarlijks IT-professionals ondervraagt',
            ],
            [
              'Accelerate',
              'Het boek uit 2018 van Forsgren, Humble en Kim',
            ],
            [
              'State of DevOps',
              'Het jaarlijkse rapport met de uitkomsten',
            ],
          ],
          why: 'Het onderzoek loopt al jaren en vraagt mensen in de IT hoe ze werken. Ieder jaar komt er een rapport uit, dus noem bij een cijfer altijd het jaar. Het boek vat de eerste jaren samen; nieuwere cijfers staan er niet in.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf brengt vier keer per jaar een grote nieuwe versie van zijn software uit. Een manager vindt dat veiliger dan elke week een kleine. Wat is er waar volgens DORA, een groot onderzoek onder softwareteams? Kies alle juiste antwoorden.',
          options: [
            'Een bedrijf dat vier keer per jaar levert, loopt daardoor minder risico',
            'Een grote versie gaat vaker mis, en herstellen duurt langer',
            'De beste teams leveren vaak en hebben toch weinig storingen',
            'Een bedrijf dat sneller levert, krijgt daardoor meer storingen',
            'Een kleine versie is makkelijker te testen en terug te draaien',
          ],
          answers: [
            'Een grote versie gaat vaker mis, en herstellen duurt langer',
            'De beste teams leveren vaak en hebben toch weinig storingen',
            'Een kleine versie is makkelijker te testen en terug te draaien',
          ],
          why: 'In een grote versie zitten honderd wijzigingen. Gaat het mis, dan duurt zoeken lang en is teruggaan pijnlijk. Bij een kleine weet je meteen wat het was. Weinig versies betekent dus niet weinig risico: het zit alleen opgespaard.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van bouwmaterialen wil de directeur weten of het IT-team “goed presteert”. Het team meet alleen of projecten op tijd af zijn. Jij mag een voorstel doen in het managementoverleg.',
        ask: 'Welke metingen stel je voor, en hoe leg je ze in gewone woorden uit?',
        model: '“Ik stel vier cijfers voor die in veel IT-onderzoek gebruikt worden. Twee over tempo: hoe vaak zet het team iets nieuws live, en hoe lang duurt het van klaar tot live. Twee over betrouwbaarheid: hoe vaak gaat een update mis, en hoe snel is het dan opgelost. Samen laten ze zien of het team snel én betrouwbaar levert, niet alleen of een planning gehaald is.”',
        rubric: [
          'Noemt de vier metingen zonder jargon',
          'Verdeelt ze in tempo en betrouwbaarheid',
          'Legt uit wat ze toevoegen aan alleen op tijd af',
        ],
        pushback: {
          lines: [
            '“Weer een dashboard erbij. Het team gaat toch alleen de cijfers mooi maken.” (directeur)',
            '“Wij zijn geen softwarebedrijf, die cijfers zijn voor Google.” (IT-manager)',
          ],
          model: '“Daarom zijn het vier cijfers die elkaar in evenwicht houden: wie alleen vaker deployt, ziet het faalpercentage stijgen. En het gaat niet om vergelijken met Google, maar met onszelf: zijn we over een halfjaar sneller en betrouwbaarder dan nu?”',
          rubric: [
            'Legt uit dat de vier cijfers elkaar controleren',
            'Haalt de vergelijking met techbedrijven weg',
            'Stelt vergelijken met jezelf over tijd voor',
          ],
        },
      },
      sayIt: 'Noem in 60 seconden de vier DORA-sleutelmetingen en zeg bij elke meting wat hij meet.',
      terms: [
        {
          term: 'DORA',
          def: 'DevOps Research and Assessment: onderzoeksprogramma dat sinds 2014 jaarlijks meet hoe goed IT-teams software leveren. Sinds 2018 bij Google Cloud.',
        },
        {
          term: 'Deployfrequentie',
          def: 'Hoe vaak een team een nieuwe versie in productie zet, per dag, week of maand.',
        },
        {
          term: 'Doorlooptijd van een wijziging',
          def: 'De tijd van een commit tot die wijziging in productie draait.',
        },
        {
          term: 'Faalpercentage van wijzigingen',
          def: 'Het aandeel deploys dat direct ingrijpen nodig heeft, zoals terugdraaien of een spoedreparatie.',
        },
        {
          term: 'Hersteltijd na een mislukte deploy',
          def: 'Hoe lang het duurt om te herstellen van een deploy die misging. Tot 2023 MTTR genoemd. Hoort bij DORA sinds 2024 bij doorvoer, daarvoor bij stabiliteit.',
        },
        {
          term: 'Productie',
          def: 'Het maken van producten op de vloer. In IT: de echte systemen die gebruikers en de fabriek gebruiken, in tegenstelling tot test- en ontwikkelomgevingen.',
        },
      ],
    },
    {
      id: 'pm.devops.measure',
      gist: 'Haal DORA-cijfers uit systemen die je al hebt, gebruik de mediaan voor tijden, en meet ze allemaal, niet alleen het makkelijke cijfer.',
      title: 'DORA meten zonder jezelf voor de gek te houden',
      pre: [
        {
          q: 'Vijf wijzigingen in de software deden er 2 uur, 5 uur, 1 dag, 3 dagen en 12 dagen over om bij de gebruikers te komen. Een collega vraagt hoe lang een gewone wijziging duurt. Welk getal noem je?',
          options: [
            'Het gemiddelde, ruim 3 dagen',
            'De langste, 12 dagen',
            'De kortste, 2 uur',
            'De mediaan, 1 dag',
          ],
          answer: 'De mediaan, 1 dag',
          why: 'Eén wijziging van 12 dagen trekt het gemiddelde naar ruim 3 dagen, terwijl vier van de vijf hooguit 3 dagen duurden. De mediaan is het middelste getal en trekt zich daar niets van aan. Kijk wel apart waarom die ene zo lang duurde.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Waar de cijfers vandaan komen',
          teach: [
            'De cijfers komen uit systemen die het team al heeft. De commit-tijd staat in versiebeheer. Het moment van live gaan staat in de pipeline. Mislukte deploys en herstel staan in het incidentsysteem, waar storingen worden gemeld.\n\nDe eerste vraag is dus niet “welke tool kopen we?”, maar “wat noemen we een deploy, en wat noemen we mislukt?”. Schrijf die definities op voordat je gaat tellen.',
          ],
          why: [
            'Een getal is alleen bruikbaar als iedereen hetzelfde telt. Daarom komen de cijfers uit systemen die al bijhouden wat er gebeurt, en leg je vooraf vast wat een deploy en een mislukking is.',
          ],
          simpler: [
            'Denk aan een stappenteller: die telt elke dag hetzelfde en je hoeft niets bij te houden. Je moet wel vooraf afspreken of een wandelingetje naar de brievenbus meetelt.',
          ],
          ask: [
            'r4',
            'r0',
          ],
        },
        {
          id: 'median',
          title: 'Mediaan in plaats van gemiddelde',
          teach: [
            'Voor tijden gebruik je liever de mediaan (median) dan het gemiddelde. De mediaan is het middelste getal als je alle waarden op volgorde zet. Eén wijziging die drie weken bleef hangen, trekt het gemiddelde ver omhoog, maar de mediaan nauwelijks.\n\nKijk daarnaast naar de spreiding: hoe ver liggen de tijden uit elkaar? Een team met een mediaan van 1 dag, maar regelmatig 20 dagen, is minder voorspelbaar dan het lijkt.',
          ],
          why: [
            'Een gemiddelde telt elke waarde even zwaar mee, dus een uitschieter sleept het mee. De middelste waarde laat zien wat gebruikelijk is, en de spreiding laat zien hoe voorspelbaar het is.',
          ],
          simpler: [
            'Denk aan een straat met gewone woningen en op de hoek een kasteel. De gemiddelde waarde lijkt hoog door het kasteel. Het middelste huis in de rij laat zien wat een gewoon huis kost.',
          ],
          example: {
            kind: 'worked',
            text: 'Je helpt de IT-afdeling van een meubelfabriek met hun eerste DORA-meting, over 4 weken.\n\nStap 1, definities: een deploy is elke nieuwe versie in productie; mislukt is terugdraaien of een spoedreparatie binnen 24 uur.\nStap 2, tellen: 20 deploys, dus 20 / 4 = 5 per week. 3 deploys mislukt: 3 / 20 = 15%.\nStap 3, doorlooptijd van vijf voorbeeldwijzigingen: 2 uur, 5 uur, 24 uur, 72 uur en 288 uur. Gemiddelde: (2 + 5 + 24 + 72 + 288) / 5 = 391 / 5 = ongeveer 78 uur, ruim 3 dagen. Mediaan: de middelste, 24 uur.\nStap 4, de wijziging van 288 uur (12 dagen) wachtte op goedkeuring. Dat is de vraag voor het volgende overleg.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'rework',
          title: 'Het herwerkpercentage',
          teach: [
            'In 2024 voegde DORA een vijfde meting toe: het herwerkpercentage (deployment rework rate). Dat is het aandeel deploys dat niet gepland was, maar nodig was om een storing in productie op te lossen.\n\nDORA deelt de metingen sinds 2024 in twee groepen. Doorvoer (throughput): deployfrequentie, doorlooptijd en hersteltijd, hoeveel wijzigingen er door het systeem gaan. Instabiliteit (instability): faalpercentage en herwerkpercentage, hoe goed de deploys gaan.',
          ],
          why: [
            'Werk dat alleen bestaat om een storing te herstellen, brengt geen nieuwe waarde. Met een extra cijfer voor ongeplande deploys zie je hoeveel van het werk daaraan opgaat.',
          ],
          simpler: [
            'Denk aan een kapper die elke dag klanten knipt, maar ook klanten ziet terugkomen omdat het knipsel niet goed was. Het aantal klanten zegt niets over de terugkomers. Die tel je apart.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Twee veelgemaakte fouten',
          teach: [
            'Een veelgemaakte fout: alleen het makkelijke cijfer meten. Deployfrequentie is simpel te tellen, dus komt die op het dashboard, en de rest niet. Dan ziet niemand dat er vaker wordt gedeployd terwijl er ook meer misgaat.\n\nEen tweede fout: tellen per persoon. DORA meet teams en hun systeem van werken. Wie ontwikkelaars gaat vergelijken op aantal deploys, krijgt kleine nep-deploys.',
          ],
          why: [
            'Wat je niet meet, zie je niet verslechteren. Meet je mensen in plaats van het systeem, dan optimaliseren mensen het cijfer in plaats van het werk.',
          ],
          simpler: [
            'Denk aan een schaatsclub die alleen telt hoe vaak iemand traint. Dan gaan schaatsers korte rondjes rijden om het getal te halen, terwijl niemand sneller wordt.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'fail',
          title: 'Wat telt als mislukt?',
          teach: [
            'Waar teams over discussiëren: wat telt als “mislukt”? Een deploy die een kleine fout geeft die pas na een week wordt opgelost, is die mislukt? DORA bedoelt: direct ingrijpen nodig. Spreek met het team af waar de grens ligt.\n\nEen scherpe vraag: “Waar komen deze cijfers vandaan, en meten we ze elke maand op dezelfde manier?” Zonder vaste definitie meet je vooral verandering in de manier van tellen.',
          ],
          why: [
            'Zonder vaste grens verschilt het per maand wat telt als mislukt. Dan verandert het cijfer door een andere manier van tellen, en niet door beter werk.',
          ],
          simpler: [
            'Denk aan een zwembad dat telt hoeveel bezoekers een pleister nodig hebben. Telt een schaafwondje mee, of alleen een echte snee? Verandert die regel halverwege het jaar, dan lijkt het beter of slechter terwijl er niets veranderde.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in een overleg: “Onze gemiddelde doorlooptijd is ruim drie dagen, dus we zijn traag.” En dan blijkt het om één wijziging te gaan die twee weken op een handtekening wachtte.',
      recall: [
        {
          q: 'Een team telt in een systeem hoe vaak een nieuwe versie misgaat. Vaak lost iemand een fout snel op na een appje, zonder dat te melden. Het cijfer zegt: 4% gaat mis. Wat denk je van dat cijfer?',
          options: [
            'Het klopt, want een fout die snel is opgelost telt niet als mislukt',
            'Het is te laag, want fouten die niet gemeld zijn, ontbreken',
            'Het is te hoog, want snel opgeloste fouten tellen dubbel',
            'Het klopt, want het systeem ziet zelf welke versies fout gaan',
          ],
          answer: 'Het is te laag, want fouten die niet gemeld zijn, ontbreken',
          hint: 'Waar komen de cijfers over mislukkingen vandaan?',
          why: 'Het systeem telt meldingen. Een fout die via een appje is opgelost, was er wel, maar staat er niet in. Zo lijkt het team beter dan het is, en leert het niets van die fouten. Snel hersteld is dus nog steeds misgegaan.',
        },
        {
          q: 'Je wilt laten zien hoe lang een gewone wijziging in de software onderweg is. De meeste duren een dag of twee, maar af en toe duurt er één weken. Waarom neem je dan de mediaan en niet het gemiddelde?',
          options: [
            'De mediaan valt lager uit, en dat staat beter in een rapport',
            'Het gemiddelde is moeilijker uit te rekenen',
            'Een paar heel lange tijden trekken het gemiddelde omhoog',
            'De mediaan telt de langste wijzigingen extra zwaar mee',
          ],
          answer: 'Een paar heel lange tijden trekken het gemiddelde omhoog',
          why: 'Bij de mediaan zet je alle tijden op een rij en neem je de middelste. Of de langste nu 12 of 60 dagen duurt, de middelste blijft gelijk. Het gemiddelde schuift wel mee, en dan lijkt een gewone wijziging trager dan ze is.',
        },
        {
          q: 'Een fabriek telt hoeveel werk ze moet overdoen omdat er iets fout was. Softwareteams doen dat sinds 2024 ook, met het herwerkpercentage van DORA. Wat telt dat?',
          hint: 'Wat wordt er bij software overgedaan als er bij gebruikers iets stuk is?',
          options: [
            'Het deel van de code dat binnen een maand herschreven is',
            'Het deel van de nieuwe versies dat ongepland was, om een fout te herstellen',
            'Het deel van de tests dat na een fout nog eens gedraaid is',
            'Het deel van de werktijd dat naar oude software gaat, niet naar nieuwe',
          ],
          answer: 'Het deel van de nieuwe versies dat ongepland was, om een fout te herstellen',
          why: 'Zo’n versie brengt niets nieuws: ze is er omdat er iets stuk was. Stijgt het deel, dan gaat er steeds meer tijd in repareren zitten. Dat zie je niet aan hoe vaak een team levert, want ook een reparatie telt daar mee.',
        },
        {
          q: 'Een manager wil per ontwikkelaar bijhouden hoeveel nieuwe versies die live zet. Wie er het meest doet, krijgt een pluim. Wat gebeurt er waarschijnlijk?',
          options: [
            'Ze knippen hun werk in kleine stukjes om hoger uit te komen',
            'Ze gaan elkaar helpen, zodat de groep op hetzelfde aantal uitkomt',
            'Ze zetten minder versies live, omdat ze bang zijn voor fouten',
            'Er verandert niets, want een versie is een versie',
          ],
          answer: 'Ze knippen hun werk in kleine stukjes om hoger uit te komen',
          why: 'Een ontwikkelaar kan één wijziging makkelijk in vijf versies knippen. Het getal stijgt en de klant merkt niets. Ook helpt niemand een collega nog, want dat telt niet. Meet dus het hele team, en gebruik het om te leren.',
        },
        {
          kind: 'match',
          q: 'Je wilt weten hoe snel wijzigingen in de software bij de gebruiker komen, en hoe vaak dat misgaat. Je haalt de gegevens uit drie systemen. Waar vind je wat?',
          pairs: [
            [
              'Wanneer een ontwikkelaar zijn wijziging opsloeg',
              'Het archief van de code (versiebeheer)',
            ],
            [
              'Wanneer de wijziging bij de gebruikers kwam',
              'De automatische lijn die test en live zet (pipeline)',
            ],
            [
              'Wanneer er iets stukging en weer werkte',
              'Het systeem met meldingen van storingen',
            ],
          ],
          why: 'Trek je het eerste moment van het tweede af, dan weet je hoe lang een wijziging onderweg was. Het derde systeem vullen mensen zelf in. Vergeten ze een storing te melden, dan lijkt het team beter dan het is.',
        },
        {
          kind: 'all',
          q: 'Een team telt per maand hoeveel nieuwe versies van zijn software mislukken. Het telt zoals DORA, een groot onderzoek onder softwareteams. Welke afspraken passen daarbij? Kies alle juiste antwoorden.',
          options: [
            'We bekijken per maand opnieuw wat we mislukt noemen',
            'We leggen vooraf vast wat we mislukt noemen',
            'Ook een tikfout die een week kan wachten, telt mee',
            'Een versie is mislukt als we meteen moeten ingrijpen',
            'Een versie is mislukt als hij later af is dan gepland',
          ],
          answers: [
            'We leggen vooraf vast wat we mislukt noemen',
            'Een versie is mislukt als we meteen moeten ingrijpen',
          ],
          why: 'DORA telt een versie als mislukt als het team direct moet ingrijpen. Een tikfout die volgende week meegaat, telt niet, en te laat zijn is een ander probleem. Verschuift de grens per maand, dan kan je cijfer dalen terwijl er evenveel misgaat.',
        },
      ],
      situation: {
        scene: 'Het IT-team van een kartonfabriek laat jou trots een dashboard zien: “We deployen nu 30 keer per maand, vorig jaar was dat 4!” Je ziet dat er alleen deployfrequentie op staat.',
        ask: 'Wat zeg je, zonder het enthousiasme te doden?',
        model: '“Mooi, dat is een flinke stap. Ik ben benieuwd naar de andere kant: hoe vaak moesten jullie direct ingrijpen na een deploy, en hoe snel was dat opgelost? Als die ook goed zijn, heb je echt iets om te laten zien. Zullen we faalpercentage en hersteltijd erbij zetten, met een vaste afspraak over wat ‘mislukt’ is?”',
        rubric: [
          'Erkent de verbetering oprecht',
          'Vraagt naar de stabiliteitsmetingen',
          'Stelt een vaste definitie van mislukt voor',
        ],
        pushback: {
          lines: [
            '“Mislukte deploys zijn bij ons zeldzaam, dat hoeven we niet te meten.”',
            '“Als we ook faalpercentage laten zien, gaat de directie alleen daarop letten.”',
          ],
          model: '“Als ze zeldzaam zijn, laat het cijfer dat mooi zien, en dat sterkt je verhaal. En juist samen beschermen ze je: dertig deploys met een laag faalpercentage zegt veel meer dan dertig deploys zonder context. Dan hoeft niemand te raden.”',
          rubric: [
            'Draait het meten om tot een kans om sterk te staan',
            'Legt uit dat de cijfers samen meer zeggen',
            'Blijft vriendelijk en concreet',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je voor doorlooptijd de mediaan gebruikt en niet het gemiddelde, met een voorbeeld.',
      terms: [
        {
          term: 'Mediaan',
          def: 'Het middelste getal als je alle waarden op volgorde zet. Minder gevoelig voor uitschieters dan het gemiddelde.',
        },
        {
          term: 'Spreiding',
          def: 'Hoe ver de waarden uit elkaar liggen. Veel spreiding betekent minder voorspelbaar.',
        },
        {
          term: 'Herwerkpercentage',
          def: 'Het aandeel deploys dat niet gepland was, maar nodig om een storing in productie op te lossen. DORA-meting sinds 2024.',
        },
        {
          term: 'Doorvoer',
          def: 'In DORA: hoeveel wijzigingen er door het systeem gaan; deployfrequentie, doorlooptijd en hersteltijd.',
        },
        {
          term: 'Instabiliteit',
          def: 'In DORA: hoe goed deploys gaan; faalpercentage en herwerkpercentage.',
        },
      ],
    },
    {
      id: 'pm.devops.benchmark',
      gist: 'DORA-clusters zoals elite komen uit een enquête van een bepaald jaar; noem het jaar en kijk vooral naar je eigen trend.',
      title: 'Benchmarks: elite, laag, en wat de rapporten echt zeggen',
      pre: [
        {
          q: 'DORA publiceert elk jaar hoe snel en stabiel softwareteams werken. Bedrijven vergelijken zich graag met die cijfers. Hoe komt DORA er vooral aan?',
          options: [
            'DORA leest de systemen van bedrijven automatisch uit',
            'DORA stuurt controleurs langs bij een aantal bedrijven',
            'DORA gebruikt de jaarverslagen van grote techbedrijven',
            'DORA vraagt mensen in de IT om hun eigen team in te schatten',
          ],
          answer: 'DORA vraagt mensen in de IT om hun eigen team in te schatten',
          why: 'Duizenden mensen vullen in hoe vaak hun team levert en hoe vaak het misgaat. Dat geeft een breed beeld, maar het blijven schattingen. Een nette meting van je eigen team leg je er dus niet zomaar naast.',
        },
      ],
      parts: [
        {
          id: 'clusters',
          title: 'Groepen die elk jaar verschuiven',
          teach: [
            'DORA deelde de deelnemers jarenlang in groepen in: prestatieclusters (performance clusters) met de namen laag, gemiddeld, hoog en elite. Die groepen komen uit een statistische analyse van de antwoorden, niet uit vaste grenzen. Daardoor verschuiven de grenzen per jaar.\n\nIn 2022 vond DORA zelfs geen elitegroep; in 2023 kwam die terug. Een benchmark noem je dus altijd met het jaartal erbij.',
          ],
          why: [
            'De groepen komen uit de antwoorden zelf: de analyse zoekt welke teams op elkaar lijken. Als de antwoorden per jaar anders zijn, liggen ook de grenzen anders.',
          ],
          simpler: [
            'Denk aan een wandeltocht: de voorste groep bestaat uit wie die dag vooraan loopt. Een andere dag, ander weer, andere voorste groep. Daarom zeg je erbij van welke wandeling je het hebt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'elite',
          title: 'Elite en laag in 2023',
          teach: [
            'Het rapport van 2023 gaf voor de elitegroep, ongeveer 18% van de deelnemers: deployen wanneer nodig (on demand), vaak meerdere keren per dag; doorlooptijd van een wijziging korter dan een dag; faalpercentage rond 5%; herstel binnen een uur.\n\nDe laagste groep, ongeveer 18%: deployen tussen eens per week en eens per maand, herstel in één tot zes maanden, en een faalpercentage dat in dat jaar op 64% uitkwam.',
          ],
          why: [
            'De groepen zijn gevormd door teams met vergelijkbare scores bij elkaar te zetten. Daarom hoort bij elke groep een patroon van vier cijfers dat samenhangt.',
          ],
          simpler: [
            'Denk aan hardloopgroepen, ingedeeld op tijden. De snelste groep haalt op elke afstand een korte tijd, de langzaamste groep op elke afstand een lange. De cijfers van een groep horen bij elkaar.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'survey',
          title: 'Een enquête, geen meting',
          teach: [
            'De cijfers in elk State of DevOps-rapport komen uit een enquête: mensen schatten in welke categorie hun team valt. Het zijn geen gemeten cijfers uit pipelines. En de deelnemers zijn vooral softwareteams, veel uit techbedrijven. Een team dat PLC-code voor een fabriek maakt, zit in een andere wereld.\n\nIn 2025 liet DORA de vier groepen los. Het rapport, nu over AI-ondersteund softwareontwikkelen, beschrijft zeven teamprofielen met namen, gebaseerd op prestaties, stabiliteit en welzijn.',
          ],
          why: [
            'Een enquête vraagt mensen te schatten, en mensen schatten niet allemaal hetzelfde. Daarom zijn de cijfers een richting. Wie de eigen systemen uitleest, krijgt echte metingen.',
          ],
          simpler: [
            'Denk aan een gezondheidsonderzoek waarin mensen zelf opgeven hoeveel water ze drinken. Het geeft een beeld, maar geen meting: de een rondt af, de ander vergeet iets. Een slimme fles die elke slok telt, zou het weten.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'reliab',
          title: 'Betrouwbaarheid is iets anders',
          teach: [
            'Naast de leveringsmetingen kijkt DORA naar betrouwbaarheid (reliability): of een dienst doet wat gebruikers verwachten, qua beschikbaarheid, snelheid en schaal. In 2018 heette dat beschikbaarheid; in 2021 werd het betrouwbaarheid en noemde het rapport het een vijfde meting.\n\nDORA schrijft nu zelf dat het eerder een operationele meting is dan een leveringsmeting. Een team kan snel leveren en toch een dienst hebben die steeds hapert.',
          ],
          why: [
            'Snel leveren zegt iets over het werk van het team, betrouwbaarheid iets over wat gebruikers van de dienst merken. Het eerste kan hoog zijn terwijl het tweede tegenvalt.',
          ],
          simpler: [
            'Denk aan een taxi die elke ochtend op tijd bij de standplaats wegrijdt, maar onderweg steeds pech heeft. Het vertrek zegt hoe goed de dienst start, niet hoe de reizigers aankomen.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'label',
          title: 'Het label elite',
          teach: [
            'Waar experts over discussiëren: maak je teams gek met “elite”? Het label nodigt uit tot vergelijken met Google, terwijl de context totaal anders is. DORA zelf raadt aan om vooral naar je eigen trend te kijken.\n\nEen scherpe vraag als iemand zegt “wij zijn elite”: “Volgens welk jaar, en gemeten of geschat?”',
          ],
          why: [
            'Een label als elite nodigt uit tot vergelijken met bedrijven in een heel andere context. Je eigen trend laat zien of jouw team beter wordt, met jouw systemen.',
          ],
          simpler: [
            'Denk aan een schaker die zich meet aan een grootmeester. Dat zegt weinig over de eigen vooruitgang. Wie de eigen partijen van de afgelopen maanden naast elkaar legt, ziet of het spel beter wordt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een leverancier van MES-software (MES: het systeem dat orders en productie op de vloer bijhoudt) zegt in een offerte: “Wij zijn een DORA-elite-team.” Jij checkt het in drie stappen.\n\nStap 1, het jaar: de leverancier verwijst naar de grenzen uit 2023. Het rapport van 2024 had alweer nieuwe grenzen, en in 2025 stapte DORA over op teamprofielen.\n\nStap 2, de bron: je vraagt om hun eigen cijfers. Ze sturen een export uit hun pipeline: 40 deploys per maand, mediane doorlooptijd 2 dagen, faalpercentage 4%, herstel mediaan 45 minuten.',
            ask: 'Klopt de claim met de grenzen uit 2023, en wat vraag je nog?',
            reveal: 'Bijna, maar niet helemaal. Deployfrequentie (ongeveer 2 per werkdag), faalpercentage (4%, rond 5%) en herstel (45 minuten, binnen een uur) passen bij de elitegroep van 2023, maar de doorlooptijd van 2 dagen niet; die grens lag op minder dan een dag. Vraag ook: geldt dit voor het product dat wij kopen, of voor hun hele bedrijf? En hoe definiëren ze een mislukte deploy? “Bijna elite, met een duidelijk verbeterpunt” is een eerlijker samenvatting.',
          },
          ask: [
            'r4',
            'r5',
          ],
        },
      ],
      said: 'Wat je leest in een offerte: “Wij behoren tot de top 18% elite-performers volgens DORA.”',
      recall: [
        {
          q: 'Het DORA-rapport van 2023 deelde softwareteams in groepen in. Bij de beste groep ging ongeveer 5% van de nieuwe versies mis. Hoeveel was dat ongeveer bij de laagste groep?',
          options: [
            'Rond 25%',
            'Rond 64%',
            'Rond 5%',
            'Rond 90%',
          ],
          answer: 'Rond 64%',
          why: 'Bij de laagste groep ging dus ongeveer twee op de drie versies mis. Zo groot is het verschil tussen teams. De grenzen schuiven per jaar en mensen schatten zichzelf in, dus noem het jaartal erbij en gebruik het als richting.',
        },
        {
          q: 'Een leverancier zegt: “Wij horen bij de beste groep van DORA.” DORA vergelijkt elk jaar softwareteams en deelt ze in. Waarom vraag je uit welk jaar die indeling komt?',
          options: [
            'De grenzen van de groepen zijn elk jaar anders',
            'DORA maakt elk jaar compleet nieuwe metingen',
            'Een oud rapport mag je niet meer gebruiken',
            'In oudere jaren waren de eisen aan softwareteams strenger',
          ],
          answer: 'De grenzen van de groepen zijn elk jaar anders',
          why: 'Wat in 2021 de beste groep was, hoeft dat in 2023 niet meer te zijn. In 2022 was er helemaal geen topgroep, en in 2025 werkte DORA met teamprofielen. Zonder jaartal zegt “de beste groep” dus niets.',
        },
        {
          q: 'Een manager van een fabriek wil dat zijn IT-team de cijfers van de beste groep van DORA haalt, een jaarlijks onderzoek onder softwareteams. Wat is het belangrijkste bezwaar tegen die vergelijking?',
          options: [
            'DORA keek naar snelheid en niet naar hoe vaak het misgaat',
            'De cijfers zijn schattingen, vooral van gewone softwareteams',
            'De meeste deelnemers komen uit Azië, waar anders gewerkt wordt',
            'Er deden minder dan honderd teams mee aan het onderzoek',
          ],
          answer: 'De cijfers zijn schattingen, vooral van gewone softwareteams',
          why: 'Een webshop kan twintig keer per dag iets wijzigen, een team dat machines aanstuurt niet. Bovendien schatten de deelnemers zichzelf in. Gebruik de cijfers als richting, en vergelijk je team vooral met zichzelf van vorig jaar.',
        },
        {
          q: 'Een team levert vaak en zonder fouten nieuwe versies. Toch ligt de website geregeld plat, omdat de server het niet aankan. Telt die storing mee in de cijfers over hoe goed het team nieuwe versies levert?',
          hint: 'Kwam de storing door een nieuwe versie, of door iets anders?',
          options: [
            'Ja, want een website die plat ligt is een mislukte levering',
            'Ja, maar pas als de storing langer dan een dag duurt',
            'Nee, betrouwbaar draaien is iets anders dan goed leveren',
            'Nee, want van een storing op een server kun je niets meten',
          ],
          answer: 'Nee, betrouwbaar draaien is iets anders dan goed leveren',
          why: 'Leveren gaat over een wijziging naar de gebruiker brengen. Of de dienst daarna blijft draaien, is iets anders: dat gaat over beheer. DORA telde betrouwbaarheid in 2021 mee als vijfde cijfer, maar noemt haar nu een maat voor het draaien, niet voor het leveren.',
        },
        {
          kind: 'all',
          q: 'Een softwareleverancier zegt: “Ons team is elite volgens DORA.” DORA is een jaarlijks onderzoek dat teams in groepen indeelt, op basis van wat ze zelf invullen. Wat vraag je om te weten wat dat waard is? Kies alle juiste antwoorden.',
          options: [
            'Zijn jullie cijfers gemeten of geschat?',
            'Hoe groot is het budget van jullie team?',
            'Met de grenzen van welk jaar hebben jullie vergeleken?',
            'Hoeveel mensen werken er in jullie team?',
            'Hoe waren jullie eigen cijfers een jaar geleden?',
          ],
          answers: [
            'Zijn jullie cijfers gemeten of geschat?',
            'Met de grenzen van welk jaar hebben jullie vergeleken?',
            'Hoe waren jullie eigen cijfers een jaar geleden?',
          ],
          why: 'De grens voor elite verschuift, en een schatting valt vaak te mooi uit. Het meest zegt hoe het team zich ontwikkelt: van maandelijks naar wekelijks leveren is echte vooruitgang. Budget en aantal mensen vertellen niet of de bewering klopt.',
        },
        {
          kind: 'match',
          q: 'DORA onderzoekt elk jaar hoe softwareteams werken en deelt ze in groepen in; de beste heet elite. Een leverancier noemt een cijfer uit zo’n rapport. Wat was er in elk jaar anders?',
          pairs: [
            [
              '2021',
              'Betrouwbaarheid kwam erbij als vijfde meting',
            ],
            [
              '2022',
              'Er was dat jaar geen elitegroep',
            ],
            [
              '2023',
              'De elitegroep was weer terug',
            ],
            [
              '2025',
              'Zeven soorten teams, in plaats van vier groepen',
            ],
          ],
          why: 'De indeling is dus geen vaste meetlat. Wie zich in 2022 elite noemt, verwijst naar een groep die er dat jaar niet was. Vraag daarom bij ieder DORA-cijfer naar het jaar, en vergelijk een team liever met zichzelf.',
        },
      ],
      situation: {
        scene: 'In een stuurgroep voor een nieuw MES zegt de CIO van een levensmiddelenconcern: “Ons doel: in één jaar elite worden volgens DORA, net als Google.” De plantmanagers kijken jou vragend aan.',
        ask: 'Hoe zet je dat doel op een zinnige manier om?',
        model: '“Dat de lat hoog ligt, is goed. Maar ‘elite’ is een groep uit een enquête, met grenzen die elk jaar verschuiven, en in 2025 bestond die groep zelfs niet meer. Laten we het concreet maken: we meten nu de vier cijfers van ons eigen team en spreken af hoe ze over een jaar moeten zijn. Bijvoorbeeld: doorlooptijd van drie weken naar een week, en minder dan één op de tien updates mislukt.”',
        rubric: [
          'Waardeert de ambitie',
          'Legt uit waarom elite een wankel doel is',
          'Maakt er concrete doelen tegen de eigen beginstand van',
        ],
        pushback: {
          lines: [
            '“Een label als elite motiveert mensen. Jouw percentages motiveren niemand.” (CIO)',
            '“En wie gaat dat allemaal meten? Wij hebben het druk genoeg.” (plantmanager)',
          ],
          model: '“Motivatie is belangrijk, eens. Noem het gerust ons elite-doel, als het maar onze eigen cijfers zijn. En meten hoeft geen werk te zijn: de meeste cijfers komen al uit de pipeline en het meldingssysteem. Ik zet het eerste overzicht op.”',
          rubric: [
            'Neemt de wens om te motiveren serieus',
            'Houdt vast aan meetbare, eigen doelen',
            'Neemt de meetlast weg met een concreet aanbod',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat de elitegroep in het DORA-rapport van 2023 betekende, en waarom je die cijfers voorzichtig gebruikt.',
      terms: [
        {
          term: 'State of DevOps-rapport',
          def: 'Jaarlijks rapport van DORA op basis van een enquête onder IT-professionals. In 2025 heette het State of AI-assisted Software Development.',
        },
        {
          term: 'Prestatiecluster',
          def: 'Groep teams met vergelijkbare scores (laag, gemiddeld, hoog, elite), elk jaar opnieuw bepaald uit de antwoorden.',
        },
        {
          term: 'Elite',
          def: 'De best presterende DORA-groep. In 2023 ongeveer 18% van de deelnemers; in 2022 werd de groep niet gevonden.',
        },
        {
          term: 'Betrouwbaarheid',
          def: 'Of een dienst doet wat gebruikers verwachten: beschikbaar, snel genoeg en schaalbaar. Volgens DORA eerder een operationele meting.',
        },
        {
          term: 'Teamprofiel',
          def: 'Een van de zeven typen teams in het DORA-rapport van 2025, die de vier prestatiegroepen vervingen.',
        },
      ],
    },
    {
      id: 'pm.devops.metricsuse',
      gist: 'DORA-cijfers zijn uitkomsten die beter worden door werkwijzen; stuur op die capabilities, want een meting die een doel wordt, wordt gegamed.',
      title: 'Sturen met DORA zonder de meting kapot te maken',
      pre: [
        {
          q: 'Een softwareteam zet 20 nieuwe versies per maand live. Vanaf 50 krijgt het een bonus. Wat als versie telt, bepaalt het team zelf, en aan de manier van werken verandert niets. Wat zie je na drie maanden waarschijnlijk?',
          options: [
            'Ruim 50 versies, waar klanten weinig van merken',
            'Ruim 50 versies, waarvan er minder misgaan dan eerst',
            'Rond de 35 versies, met per versie meer functies',
            'Rond de 20 versies, omdat het tempo aan de techniek ligt',
          ],
          answer: 'Ruim 50 versies, waar klanten weinig van merken',
          why: 'Een tekst op een knop aanpassen telt ook als versie. Zo haalt het team de bonus zonder dat een klant er iets aan heeft. Vaker leveren kan de kwaliteit wel verbeteren, maar dan moet ook de werkwijze veranderen, zoals automatisch testen. Gebruik zo’n cijfer om te leren, niet om te belonen.',
        },
      ],
      parts: [
        {
          id: 'caps',
          title: 'Metingen en capabilities',
          teach: [
            'DORA-metingen zijn uitkomsten. Ze worden beter door de manier van werken, niet door ernaar te staren. DORA noemt die manieren van werken capabilities: vaardigheden en praktijken zoals trunk-based development, testautomatisering, een losgekoppelde architectuur en een cultuur waarin fouten bespreekbaar zijn.\n\nDe vraag na een meting is dus niet “hoe krijgen we dit getal omhoog?” maar “welke capability houdt ons tegen?”.',
          ],
          why: [
            'Een uitkomst volgt uit de manier van werken. Staar je op het getal, dan verandert er niets; verander je de praktijk, dan beweegt het getal vanzelf mee.',
          ],
          simpler: [
            'Denk aan de weegschaal in de badkamer: het getal verandert niet doordat je er boos naar kijkt. Het verandert door wat je eet en hoe je beweegt. Het getal is de uitkomst, de gewoonten zijn waar je aan werkt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'gaming',
          title: 'Een meting die een doel wordt',
          teach: [
            'Het gamen van een meting (gaming): het getal halen zonder dat er echt iets verbetert. Voorbeelden: elke tekstwijziging apart deployen om de frequentie op te krikken, of een mislukte deploy “geplande wijziging” noemen om het faalpercentage te drukken.\n\nDaarom kijk je altijd naar alle metingen samen. Gaat de frequentie omhoog en het faalpercentage ook, dan is er niets gewonnen.',
          ],
          why: [
            'Zodra een getal een doel met een beloning wordt, loont het om het te halen op de goedkoopste manier. Dat is vaak niet de manier die het echte doel dient.',
          ],
          simpler: [
            'Denk aan een bibliotheek die medewerkers beloont voor het aantal uitgeleende boeken. Al snel krijgt elk kind een stapel dunne stripboekjes mee. Het aantal klopt, maar niemand leest meer.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'local',
          title: 'Lokaal sneller, ketting niet',
          teach: [
            'Een tweede valkuil is lokale optimalisatie (local optimisation): één stap sneller maken terwijl de hele keten niet sneller wordt. Een team dat in een uur kan deployen, maar daarna twee weken wacht op een goedkeuring van de afdeling security, heeft een doorlooptijd van twee weken.\n\nVoor Lean-mensen is dit vertrouwd: de doorlooptijd van de keten bepaalt het resultaat, niet de snelste machine. Een waardestroomanalyse van de route van commit tot productie laat zien waar het wacht.',
          ],
          why: [
            'Een keten gaat zo snel als de traagste schakel. Een stap die sneller wordt terwijl een andere blijft wachten, verandert de totale tijd niet.',
          ],
          simpler: [
            'Denk aan een trechter: je kunt de bovenkant ruimer maken, maar er loopt niet meer water door dan de smalle hals toelaat. De smalste plek bepaalt de stroom.',
          ],
          example: {
            kind: 'faded',
            text: 'Een producent van medische hulpmiddelen meet DORA voor zijn MES-team. Na zes maanden is het beeld: deployfrequentie van 2 naar 12 per maand, mediane doorlooptijd van een wijziging nog steeds 18 werkdagen, faalpercentage van 10% naar 8%.\n\nJe tekent de waardestroom van commit tot productie, met de mediane tijd per stap. Build en tests: 1 uur. Wachten op de testomgeving: 3 dagen. Handmatige validatiecontrole door kwaliteit: 2 dagen werk, maar 14 dagen in de wachtrij. Deploy: 1 uur.',
            ask: 'Waar zit de grootste winst, en welke capability stel je voor?',
            reveal: 'In de wachtrij voor de validatiecontrole: 14 van de 18 dagen. Het team zelf is al snel. Voorstel: de controle deels automatiseren met tests die het bewijs vastleggen dat kwaliteit wil zien, en kleine wijzigingen een lichtere route geven dan grote. Niet het team harder laten werken, maar de wachtrij buiten het team aanpakken. Let op de J-curve: de eerste maanden kost het opzetten tijd.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'jcurve',
          model: { id: 'pm.devops.metricsuse.jcurve', after: 0 },
          title: 'De J-curve',
          teach: [
            'Verwacht geen rechte lijn omhoog. DORA beschrijft de J-curve. Bij een verandering, zoals tests automatiseren, is er soms eerst wat snelle winst. Daarna worden de cijfers slechter, omdat het team leert en oud werk opruimt. Pas later stijgen ze echt.\n\nDat is belangrijk voor de verwachtingen van een directie. Wie na drie maanden stopt omdat het slechter gaat, stopt vaak net in het dal. Maar niet elke daling is zo’n dal. Kijk daarom of het werk erachter vordert, en spreek vooraf af wanneer je opnieuw kijkt.',
          ],
          why: [
            'Een nieuwe werkwijze kost eerst tijd en aandacht, terwijl het oude werk doorgaat. Daardoor zakt de prestatie voordat ze stijgt. Stop je in het dal, dan heb je de kosten gehad zonder de winst.',
          ],
          simpler: [
            'Denk aan een orkest dat een nieuw stuk instudeert: in het begin klinkt het slechter dan het vertrouwde stuk, omdat iedereen nog zoekt. Pas na genoeg repeteren klinkt het mooier dan ooit.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'dash',
          title: 'Cijfers op het directiedashboard?',
          teach: [
            'Waar experts over discussiëren: horen DORA-cijfers op een directiedashboard? Voor: het maakt IT-prestaties zichtbaar. Tegen: zodra teams worden vergeleken of afgerekend, verliezen de cijfers hun waarde. Veel adviseurs raden aan om de cijfers eerst van het team zelf te laten zijn, als leermiddel.\n\nEen scherpe vraag: “Welke beslissing gaan we nemen op basis van dit cijfer?” Is het antwoord “niemand weet het”, dan is het decoratie.',
          ],
          why: [
            'Een cijfer om van te leren verandert zodra het een rapportcijfer wordt: dan gaan mensen het beschermen. Daarom werkt het beter als het team de cijfers zelf beheert.',
          ],
          simpler: [
            'Denk aan een thermometer in de eigen woonkamer: je kijkt erop om bij te sturen. Hang je hem op in een wedstrijd waarbij de laagste temperatuur wint, dan zet iemand het raam open.',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat een directeur zegt: “Prima, die DORA-cijfers. Dan zet ik per team een doel en wie het haalt, krijgt een bonus.”',
      recall: [
        {
          lintOk: 'Meer programmeurs is een gewone reflex bij traag leveren; de drie dagen in de vraag sluiten het uit.',
          q: 'Een wijziging in de software bereikt de klant pas na vijf weken. Programmeren duurt drie dagen, installeren een uur. Waar de rest van de tijd heen gaat, weet niemand. De directie wil het versnellen. Wat stel je voor?',
          options: [
            'Het installeren automatiseren, zodat het minuten kost',
            'Een programmeur erbij, zodat de code eerder af is',
            'Tien wijzigingen volgen, van het begin tot bij de klant',
            'Twee keer zo vaak installeren, zodat er minder wacht',
          ],
          answer: 'Tien wijzigingen volgen, van het begin tot bij de klant',
          hint: 'Hoeveel tijd win je hooguit als het installeren niets meer kost?',
          why: 'Van een uur win je hooguit een uur. Volg je tien wijzigingen, dan zie je waar ze liggen te wachten: op nalezen, een test of toestemming. Daar zitten de weken. Vaker installeren helpt als blijkt dat ze op de installatiedag wachten, maar dat weet je nu nog niet.',
        },
        {
          q: 'DORA, een onderzoek onder softwareteams, meet hoe snel en stabiel een team nieuwe versies levert. Je wilt dat je team daar beter in wordt. Waar ga je aan werken?',
          options: [
            'Aan het doel, bijvoorbeeld 10% sneller per kwartaal',
            'Aan de werkwijze, bijvoorbeeld het testen automatiseren',
            'Aan de bezetting, bijvoorbeeld een extra tester erbij',
            'Aan het overleg, bijvoorbeeld de cijfers vaker bespreken',
          ],
          answer: 'Aan de werkwijze, bijvoorbeeld het testen automatiseren',
          why: 'Een cijfer kun je niet rechtstreeks verbeteren, net zomin als je gewicht op de weegschaal. Wel de gewoontes erachter: testen automatiseren, kleine stukjes leveren. DORA noemt zulke werkwijzen capabilities. Een extra tester werkt nog steeds met de hand, en een doel of overleg verandert het werk niet.',
        },
        {
          q: 'Een team automatiseert sinds drie maanden zijn tests. Het levert nu minder vaak, want dat werk kost tijd. De directie vraagt of het team wel vooruitgaat. Welk cijfer laat dat nu het beste zien?',
          hint: 'Zoek iets wat ook in het dal al vooruit hoort te gaan.',
          options: [
            'Hoe vaak het team deze maand een nieuwe versie levert',
            'Hoeveel teamleden nog in het automatiseren geloven',
            'Welk deel van het testwerk al automatisch gaat',
            'Hoe diep het dal bij andere teams in het begin was',
          ],
          answer: 'Welk deel van het testwerk al automatisch gaat',
          why: 'In een dal gaat er tijd naar leren en opbouwen, en dat moet je terugzien. Gaat er steeds meer testwerk automatisch, dan bouwt het team aan de stijging. Staat dat stil, dan helpt wachten niet. Vaker leveren komt pas na het dal. Geloof, of het dal van een ander team, zegt niet of dit team vordert.',
        },
        {
          q: 'Een team zette 3 nieuwe versies per maand live, waarvan 5% misging. Nu zijn het er 15 per maand, waarvan 20% misgaat. De manager is blij met de snelheid. Wat is jouw conclusie?',
          options: [
            'Het team is beter geworden, want het levert vijf keer zo vaak',
            'Het is normaal, want wie vaker levert, maakt nu eenmaal meer fouten',
            'Het team moet nog vaker leveren, dan daalt het percentage vanzelf',
            'Het team is niet vooruitgegaan, want er gaat nu veel meer mis',
          ],
          answer: 'Het team is niet vooruitgegaan, want er gaat nu veel meer mis',
          why: 'Eerst ging er ongeveer één versie per half jaar mis, nu drie per maand. Vaker leveren hoort juist kleine stukjes te betekenen, met minder fouten. Kijk dus naar beide cijfers samen, en werk eerst aan het testen.',
        },
        {
          kind: 'match',
          q: 'Een team wil sneller en stabieler software leveren en houdt daar cijfers van bij. Een adviseur gebruikt vier begrippen. Welke betekenis hoort bij welk begrip?',
          pairs: [
            [
              'Capability',
              'Een goede werkwijze, zoals het testen automatiseren',
            ],
            [
              'Gaming',
              'Het streefcijfer halen zonder dat het werk beter wordt',
            ],
            [
              'Lokale optimalisatie',
              'Eén stap versnellen terwijl het geheel even traag blijft',
            ],
            [
              'J-curve',
              'Na een verandering komt er een dal, en daarna stijgt het cijfer',
            ],
          ],
          why: 'Twee ervan zijn valkuilen: je cijfer stijgt, of één stap wordt sneller, maar de klant merkt niets. De laatste waarschuwt je om niet te vroeg te stoppen. Aan het eerste kun je echt werken, en dan volgt het cijfer.',
        },
        {
          kind: 'all',
          q: 'Een manager wil dat het cijfer “aantal nieuwe versies per maand” omhooggaat en dat er minder versies als mislukt tellen. Wat maakt de cijfers mooier zonder dat het werk beter wordt? Kies alle juiste antwoorden.',
          options: [
            'Meer tests maken, zodat er minder fouten bij de klant komen',
            'Losse tekstwijzigingen elk als een eigen versie live zetten',
            'Een mislukte versie achteraf een geplande wijziging noemen',
            'Een goedkeuring automatiseren, zodat een versie niet hoeft te wachten',
            'Ontwikkelaars belonen voor wie de meeste versies live zet',
          ],
          answers: [
            'Losse tekstwijzigingen elk als een eigen versie live zetten',
            'Een mislukte versie achteraf een geplande wijziging noemen',
            'Ontwikkelaars belonen voor wie de meeste versies live zet',
          ],
          why: 'Losse tekstjes en een andere naam voor een mislukking veranderen alleen de telling. En vergelijk je mensen op aantallen, dan lok je dat uit. Tests maken en een stap automatiseren kosten moeite, maar daar merkt de klant wel iets van.',
        },
      ],
      situation: {
        scene: 'De operationeel directeur van een metaalgieterij wil DORA-doelen per IT-team in de jaarlijkse beoordeling. Hij vraagt jou: “Jij komt toch uit Lean? KPI’s zijn toch goed?”',
        ask: 'Wat adviseer je?',
        model: '“KPI’s zijn goed als ze helpen leren. Als je deze cijfers aan een beoordeling koppelt, gaan teams het getal halen in plaats van beter werken, en dan worden de cijfers onbruikbaar. Mijn voorstel: de teams meten zelf, bespreken elke maand wat hen tegenhoudt, en jij stuurt op die verbeteracties. Dat is hetzelfde als op de vloer: je beoordeelt geen operator op OEE, je lost samen de stilstand op.”',
        rubric: [
          'Legt het risico van koppelen aan beoordeling uit',
          'Stelt sturen op verbeteracties voor',
          'Gebruikt een vergelijking uit de fabriek die hij kent',
        ],
        pushback: {
          lines: [
            '“Zonder doel gebeurt er niets. Dat weet jij ook.”',
            '“Hoe weet ik dan of een team goed is?”',
          ],
          model: '“Een doel mag, op teamniveau en op de capability: bijvoorbeeld ‘tests op de ERP-koppeling automatiseren dit kwartaal’. Of een team goed is, zie je aan de trend in alle cijfers samen en aan wat ze verbeterden. Kom eens bij een maandoverleg zitten, dan zie je het zelf.”',
          rubric: [
            'Biedt een doel op teamniveau en op de oorzaak',
            'Wijst op de trend in alle cijfers samen',
            'Nodigt hem uit om zelf te gaan kijken',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je DORA-cijfers niet aan een bonus koppelt, met een voorbeeld van gamen.',
      terms: [
        {
          term: 'Capability',
          def: 'In DORA: een praktijk of vaardigheid, zoals testautomatisering of trunk-based development, die de metingen verbetert.',
        },
        {
          term: 'Gamen van een meting',
          def: 'Het getal halen zonder dat er echt iets verbetert, bijvoorbeeld door werk in nep-stukjes te knippen.',
        },
        {
          term: 'Lokale optimalisatie',
          def: 'Eén stap sneller maken terwijl de hele keten niet sneller wordt, omdat het werk ergens anders wacht.',
        },
        {
          term: 'J-curve',
          def: 'Patroon bij een verandering: na soms wat snelle winst worden de cijfers slechter terwijl het team leert, en pas daarna echt beter.',
        },
      ],
    },
    {
      id: 'pm.devops.environments',
      gist: 'Software gaat via omgevingen van ontwikkeling naar productie (OTAP); het verschil zit in de configuratie, en in een fabriek komen er echte machines bij.',
      title: 'Omgevingen: van ontwikkeling tot productie',
      pre: [
        {
          q: 'Een nieuw etikettenprogramma werkt goed op de laptop van de ontwikkelaar. In de fabriek komt er niets uit de printer. De versie is dezelfde. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'De mensen in de fabriek klikken op de verkeerde knoppen',
            'Het programma is te zwaar voor de computers in de fabriek',
            'In de fabriek is het anders ingesteld, bijvoorbeeld de printer',
            'De ontwikkelaar heeft het programma niet goed genoeg gebouwd',
          ],
          answer: 'In de fabriek is het anders ingesteld, bijvoorbeeld de printer',
          why: 'Het programma is gelijk, dus het verschil zit eromheen: een andere printer, een andere database, andere rechten. Daarom test je eerst op een plek die sterk op de fabriek lijkt. Dan vind je zo’n verschil voordat de lijn stilstaat.',
        },
      ],
      parts: [
        {
          id: 'otap',
          title: 'Van ontwikkeling naar productie',
          teach: [
            'Een omgeving (environment) is een complete opstelling waarop software draait: servers, database, koppelingen en instellingen. Software gaat niet in één stap van de ontwikkelaar naar de fabriek, maar via een paar omgevingen die steeds meer op de echte situatie lijken.\n\nIn Nederland heet die reeks vaak OTAP: Ontwikkeling, Test, Acceptatie, Productie. In het Engels zeg je DTAP: development, test, acceptance, production.',
          ],
          why: [
            'Elke stap lijkt iets meer op de echte situatie dan de vorige. Zo komen verschillen tussen een laptop en de fabriek boven water voordat gebruikers ze voelen.',
          ],
          simpler: [
            'Denk aan een toneelstuk dat in de huiskamer wordt geoefend, daarna op het podium zonder publiek, dan in een generale repetitie met kostuums, en pas dan voor publiek. Elke stap lijkt meer op de echte avond.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'roles',
          title: 'Wat elke omgeving doet',
          teach: [
            'In de ontwikkelomgeving bouwt de ontwikkelaar, vaak op zijn eigen laptop. In de testomgeving (test environment) draaien de automatische tests en controleren testers of alles samenwerkt.\n\nDe acceptatieomgeving (acceptance environment) is een zo getrouw mogelijke kopie van productie. Daar controleren gebruikers, bijvoorbeeld ploegleiders of kwaliteitsmensen, of de software doet wat ze nodig hebben. Productie is de echte situatie, met echte orders en echte machines.',
          ],
          why: [
            'Elke omgeving heeft een eigen taak en een eigen soort controleur. Ontwikkelaars zoeken fouten in code, testers in samenwerking, en gebruikers in of het werk er echt mee kan.',
          ],
          simpler: [
            'Denk aan het bouwen van een zeilboot: de bouwer test het roer in de werkplaats, de proefvaart op een meer toont of alles samenwerkt, en de eigenaar vaart zelf een rondje voor die tekent.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'config',
          title: 'Configuratie en uit elkaar groeien',
          teach: [
            'Het verschil tussen omgevingen zit vaak in de configuratie: instellingen die niet in de code staan, zoals het adres van de database, welke printer wordt gebruikt of welke wachtwoorden gelden. Zelfde code, andere configuratie.\n\nEen bekende fout is dat omgevingen in de loop der tijd uit elkaar groeien: in productie is ooit met de hand iets aangepast dat nooit in acceptatie kwam. Dan bewijst een test op acceptatie weinig.',
          ],
          why: [
            'Dezelfde code gedraagt zich anders met andere instellingen, zoals een ander databaseadres of een andere printer. Groeien omgevingen uit elkaar, dan test je op acceptatie iets anders dan wat in productie draait.',
          ],
          simpler: [
            'Denk aan dezelfde radio in verschillende huizen: in het ene huis werkt hij perfect, in het andere kraakt hij, omdat het stopcontact en de antenne anders zijn. De radio is niet veranderd, de omgeving wel.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'machines',
          title: 'Echte machines in de fabriek',
          teach: [
            'In een fabriek komt er iets bij: de echte machines. Een MES (Manufacturing Execution System, het systeem dat orders en productie op de vloer bijhoudt) praat met PLC’s en weegschalen die er maar één keer zijn. Een volledige kopie is vaak te duur.\n\nDan gebruik je een simulatie van de machine, een testopstelling met één echte machine, of je test in productie tijdens een geplande stop. Spreek vooraf af welke van de drie het wordt.',
          ],
          why: [
            'Een echte machine staat maar op een plek en kost veel. Daarom kopieer je haar niet, maar vervang je haar door iets dat zich genoeg zo gedraagt, of test je als ze toch stilstaat.',
          ],
          simpler: [
            'Denk aan een vliegsimulator: piloten oefenen op een nagebouwde cockpit in plaats van op een vliegtuig dat passagiers moet vervoeren. Alleen voor de echte controle gebruik je het toestel op een moment dat het toch aan de grond staat.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'data',
          title: 'Testgegevens en de AVG',
          teach: [
            'Nog een valkuil: testgegevens. Een kopie van de echte database in acceptatie is handig, maar bevat misschien namen van medewerkers of klantgegevens. De AVG (de Europese privacywet, in het Engels GDPR) stelt daar eisen aan. Veel bedrijven maken die gegevens daarom eerst onherkenbaar.\n\nEen scherpe vraag: “Hoe weten we dat acceptatie hetzelfde is ingesteld als productie?” Een stilte betekent: niet zeker.',
          ],
          why: [
            'Een kopie van de echte database neemt ook de persoonsgegevens mee. Zonder bewerking krijgen meer mensen toegang tot gegevens waarvoor ze niet bedoeld zijn, en daar stelt de AVG eisen aan.',
          ],
          simpler: [
            'Denk aan een oefening van de brandweer met een echte adressenlijst van bewoners. Je wilt de straten en huisnummers, maar niemand hoeft de namen te lezen. Dus laat je de namen weg.',
          ],
          example: {
            kind: 'worked',
            text: 'Een zuivelfabriek installeert een nieuwe versie van het MES (MES: het systeem dat orders en productie op de vloer bijhoudt). Zo loopt die door OTAP.\n\nOntwikkeling, bij de leverancier: de nieuwe functie “allergenenwissel blokkeren” wordt gebouwd. Test, bij de leverancier: 1 dag automatische tests en integratietests met een gesimuleerd ERP. Acceptatie, bij de fabriek: een kopie van productie, gekoppeld aan een testopstelling van één vullijn. Twee ploegleiders proberen 3 dagen lang echte orderwissels.\n\nZe vinden één fout: de blokkade werkt niet bij een spoedorder. Die gaat terug naar ontwikkeling. Pas na een tweede ronde acceptatie gaat de versie bij de geplande stop van zondag naar productie.',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een ontwikkelaar: “Bij mij werkt het.” En van de plantmanager: “Dan zetten we jouw laptop wel aan de lijn.”',
      recall: [
        {
          q: 'Software loopt langs vier plekken voordat iedereen haar gebruikt: OTAP. De O is Ontwikkeling: daar wordt gebouwd. Waar staan de T, A en P voor?',
          options: [
            'Training, Aanpassing, Publicatie: gebruikers leren ermee werken',
            'Techniek, Analyse, Planning: uitzoeken wat er nodig is',
            'Toelating, Audit, Productie: controleren en vrijgeven',
            'Test, Acceptatie, Productie: testen, goedkeuren, gebruiken',
          ],
          answer: 'Test, Acceptatie, Productie: testen, goedkeuren, gebruiken',
          why: 'Bouwers testen eerst zelf of het werkt. Daarna kijken de gebruikers of het is wat ze nodig hebben: de acceptatie. Pas dan krijgt iedereen het. Bij iedere stap lijkt de plek meer op de echte situatie, dus fouten vind je vroeg.',
        },
        {
          q: 'Een nieuw programma is gebouwd en de testers vinden geen fouten meer. Voordat iedereen het krijgt, gaat het eerst naar een kopie van de echte omgeving: de acceptatieomgeving. Wat gebeurt daar?',
          hint: 'De testers zijn klaar. Wie heeft er nog niet naar gekeken?',
          options: [
            'Gebruikers proberen of ze er hun werk mee kunnen doen',
            'Ontwikkelaars bouwen er de laatste onderdelen van het programma',
            'Oude versies van het programma worden er als reserve bewaard',
            'De computer test er losse stukjes code van het programma',
          ],
          answer: 'Gebruikers proberen of ze er hun werk mee kunnen doen',
          why: 'Testers kijken of het programma doet wat er gevraagd was. Een planner ziet of je er een maandagochtend mee doorkomt. Hoe meer de kopie op de echte omgeving lijkt, hoe meer zijn akkoord waard is.',
        },
        {
          q: 'Een programma werkt op de ene plek wel en op de andere niet. Een ontwikkelaar zegt: “Aan de code ligt het niet, het is de configuratie.” Wat bedoelt hij?',
          hint: 'De code is op beide plekken hetzelfde. Wat kan er dan nog verschillen?',
          options: [
            'De gebruikers op die plek hebben een andere handleiding',
            'Een instelling klopt niet, zoals de naam van de printer',
            'Het programma is op die plek door iemand anders gebouwd',
            'Het contract met de leverancier geldt niet voor die plek',
          ],
          answer: 'Een instelling klopt niet, zoals de naam van de printer',
          why: 'Hetzelfde programma moet op iedere plek weten welke printer en welke database het gebruikt. Dat staat in instellingen die je per plek invult. Staat daar één naam verkeerd, dan werkt goede code toch niet. Bewaar instellingen dus net zo netjes als code.',
        },
        {
          q: 'Voordat je software in een fabriek verandert, wil je haar testen op een exacte kopie van de fabriek. Waarom lukt dat meestal niet?',
          options: [
            'Een tweede set echte machines kopen kost te veel',
            'De software van een fabriek kun je niet kopiëren',
            'De privacywet verbiedt om een fabriek na te bouwen',
            'De mensen in de fabriek hebben geen tijd om te testen',
          ],
          answer: 'Een tweede set echte machines kopen kost te veel',
          why: 'Een tweede vullijn neerzetten om te testen is te duur. Dus boots je machines na op een computer, test je op een los besturingskastje of gebruik je een geplande stop. Voor kantoorsoftware is een kopie wel makkelijk te maken.',
        },
        {
          kind: 'match',
          q: 'Een nieuw programma voor een fabriek gaat langs vier plekken voordat de lijn ermee draait. Wie doet wat op elke plek?',
          pairs: [
            [
              'Ontwikkeling',
              'Een ontwikkelaar bouwt, vaak op zijn eigen laptop',
            ],
            [
              'Test',
              'Testers en automatische tests zoeken naar fouten',
            ],
            [
              'Acceptatie',
              'Gebruikers kijken of ze er hun werk mee kunnen doen',
            ],
            [
              'Productie',
              'De echte fabriek werkt ermee, met echte orders',
            ],
          ],
          why: 'Een fout op de eerste plek kost een ontwikkelaar een uur. Dezelfde fout op de laatste plek legt de lijn stil. Daarom laat je het programma pas door als de plek ervoor goed is, en lijkt iedere plek meer op de echte fabriek.',
        },
        {
          kind: 'all',
          q: 'Een team wil een nieuw programma testen met echte gegevens. Het wil daarvoor de database van klanten en medewerkers kopiëren. Welke uitspraken kloppen? Kies alle juiste antwoorden.',
          options: [
            'De kopie mag zonder meer, want die blijft binnen het bedrijf',
            'In de kopie staan gegevens van mensen, zoals namen en adressen',
            'De privacywet verbiedt om een database te kopiëren',
            'De privacywet geldt ook voor gegevens waar je mee test',
            'De kopie is veilig, want er werken eigen collega’s mee',
          ],
          answers: [
            'In de kopie staan gegevens van mensen, zoals namen en adressen',
            'De privacywet geldt ook voor gegevens waar je mee test',
          ],
          why: 'In een testomgeving kijken meer mensen mee, en de beveiliging is er vaak losser. De privacywet (AVG) geldt ook binnen je eigen bedrijf. Kopiëren mag dus niet zomaar, maar ook niet nooit: vervang bijvoorbeeld eerst de namen en adressen.',
        },
      ],
      situation: {
        scene: 'Bij een drukkerij gaat volgende maand een nieuw MES live. De leverancier stelt voor om “direct in productie te testen, want een acceptatieomgeving kost € 40.000 extra”. De projectleider twijfelt en vraagt jouw mening.',
        ask: 'Wat adviseer je?',
        model: '“Direct in productie testen betekent dat ploegleiders de eerste fouten ontdekken met echte orders en een wachtende klant. Ik zou de kosten afzetten tegen één dag stilstand van de pers. Als die duurder is dan € 40.000, is acceptatie goedkoop. Kan het niet, spreek dan af dat we minstens met een simulatie en één testopstelling werken, en de eerste week in productie extra mensen klaar hebben.”',
        rubric: [
          'Maakt het risico van testen in productie concreet',
          'Zet de kosten af tegen de kosten van stilstand',
          'Biedt een tussenoplossing als het budget echt niet kan',
        ],
        pushback: {
          lines: [
            '“Onze software is standaard. Bij tien andere drukkerijen werkt hij ook.” (leverancier)',
            '“Het budget is op. Waar haal ik die € 40.000 vandaan?” (projectleider)',
          ],
          model: 'Tegen de leverancier: “De software is standaard, maar onze koppelingen en instellingen niet. Daar zitten meestal de fouten.” Tegen de projectleider: “Laten we eerst uitrekenen wat een dag stilstand kost. Dan heb je een argument voor de stuurgroep, of weet je dat de tussenoplossing genoeg is.”',
          rubric: [
            'Wijst op configuratie en koppelingen als de echte risico’s',
            'Helpt de projectleider met een argument in plaats van een eis',
            'Laat de keuze open op basis van cijfers',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een ploegleider uit wat OTAP is en waarom hij gevraagd wordt om op acceptatie te testen.',
      terms: [
        {
          term: 'Omgeving',
          def: 'Complete opstelling waarop software draait: servers, database, koppelingen en instellingen.',
        },
        {
          term: 'OTAP',
          def: 'Ontwikkeling, Test, Acceptatie, Productie: de reeks omgevingen die software doorloopt. In het Engels DTAP.',
        },
        {
          term: 'Testomgeving',
          def: 'Omgeving waar automatische tests draaien en testers controleren of de delen samenwerken.',
        },
        {
          term: 'Acceptatieomgeving',
          def: 'Zo getrouw mogelijke kopie van productie, waar gebruikers de software goedkeuren.',
        },
        {
          term: 'Configuratie',
          def: 'Instellingen die niet in de code staan, zoals database-adres, printer of wachtwoorden.',
        },
      ],
    },
    {
      id: 'pm.devops.flags',
      gist: 'Deploy is installeren, release is aanzetten voor gebruikers; met een feature flag scheid je die twee en kan half werk uitgeschakeld in productie staan.',
      title: 'Deploy is niet release: feature flags',
      pre: [
        {
          q: 'Een team installeert maandag een nieuwe versie van een app. De nieuwe knop die erin zit, zien gebruikers pas vrijdag, zonder dat er dan nog iets geïnstalleerd wordt. Hoe kan dat?',
          options: [
            'De gebruikers moeten eerst een training volgen voor de knop',
            'De knop zit er al in, maar staat uit tot iemand hem aanzet',
            'De computers hebben vier dagen nodig om de app te installeren',
            'De nieuwe app wordt pas in het weekend helemaal geïnstalleerd',
          ],
          answer: 'De knop zit er al in, maar staat uit tot iemand hem aanzet',
          why: 'Zo kan het team rustig installeren en kiest het bedrijf zelf wanneer klanten de knop krijgen. Gaat het vrijdag mis, dan zet je hem weer uit, zonder nieuwe installatie. Zo’n schakelaar in de software heet een feature flag.',
        },
      ],
      parts: [
        {
          id: 'switch',
          title: 'Deploy, release en de schakelaar',
          teach: [
            'Twee woorden worden vaak door elkaar gehaald. Een deploy is het technisch installeren van een nieuwe versie in een omgeving. Een release is het moment dat gebruikers een nieuwe functie echt kunnen gebruiken.\n\nVroeger vielen die samen: installeren betekende meteen dat iedereen het zag. Door ze los te koppelen kan het team vaak en rustig deployen, terwijl het bedrijf kiest wanneer het releaset.',
            'Het gereedschap daarvoor is een feature flag (ook feature toggle): een schakelaar in de software die een functie aan- of uitzet zonder nieuwe deploy. De code staat in productie, maar het nieuwe scherm is pas zichtbaar als de flag aan staat.\n\nDe schakelaar kan ook voor een deel van de gebruikers aan: bijvoorbeeld alleen voor lijn 2, of alleen voor de ochtendploeg.',
          ],
          why: [
            'Installeren en zichtbaar maken zijn twee verschillende dingen, maar vroeger vielen ze samen. Wie ze scheidt, kan vaak en rustig installeren en toch kiezen wanneer gebruikers iets merken.',
            'Een schakelaar in de code beslist of de nieuwe functie getoond wordt. Daarom hoef je niet opnieuw te installeren om iets aan of uit te zetten, en kan het voor een deel van de gebruikers aan staan.',
          ],
          simpler: [
            'Denk aan een winkel die dinsdag nieuwe schappen plaatst, maar de gordijnen pas zaterdag opent. Het plaatsen is het klaarzetten, het openen van de gordijnen is het moment waarop klanten het zien.',
            'Denk aan een lichtschakelaar in een huis waar de lampen al hangen: de lamp zit er al, de schakelaar bepaalt of hij brandt. Je kunt het licht in een kamer aanzetten zonder de rest van het huis.',
          ],
          example: {
            kind: 'worked',
            text: 'Een kaasmakerij krijgt een nieuw scherm in het MES (MES: het systeem dat orders en productie op de vloer bijhoudt) waarop operators de pekelbadtijd per kaas registreren. De fabriek heeft 3 lijnen.\n\nWeek 1, deploy: de code gaat dinsdag in productie, flag uit. Niemand ziet iets.\nWeek 2, release voor lijn 1: de flag gaat aan voor lijn 1. Operators melden dat de knop voor “kaas omgedraaid” ontbreekt; die wordt in week 3 toegevoegd, met een gewone deploy.\nWeek 4: de flag gaat aan voor alle 3 de lijnen.\nWeek 6: het team haalt de flag uit de code, want hij is niet meer nodig.\n\nGeen enkele avondklus, en het risico zat steeds op één lijn.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'half',
          title: 'Half werk en de dark launch',
          teach: [
            'Zo kan half afgemaakt werk veilig in de trunk en zelfs in productie staan, uitgeschakeld. Dat maakt trunk-based development mogelijk (dagelijks samenvoegen in de hoofdlijn van de code): niemand hoeft weken te wachten.\n\nEen dark launch gaat nog verder: de nieuwe code draait al in productie op echte gegevens, maar het resultaat wordt niet getoond. Zo test je bijvoorbeeld of een nieuwe berekening van de planning hetzelfde uitkomt als de oude, zonder dat iemand ermee werkt.',
          ],
          why: [
            'Wat uitstaat, doet niets, dus onafgemaakt werk kan veilig in de trunk blijven staan. Een dark launch laat nieuwe code al meedraaien op echte gegevens, zodat je het resultaat kunt vergelijken zonder dat iemand ermee werkt.',
          ],
          simpler: [
            'Denk aan een nieuw verkeerslicht dat al is geplaatst en meeloopt in het schema, maar nog met een zak eroverheen hangt. De monteur ziet of het goed schakelt, terwijl weggebruikers nog het oude licht volgen.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'kinds',
          model: { id: 'pm.devops.flags.kinds', after: 0 },
          title: 'Release-flags en ops-flags',
          teach: [
            'Er zijn verschillende soorten flags. Release-flags zijn tijdelijk: ze verdwijnen zodra de functie voor iedereen aan staat. Ops-flags (operationele schakelaars) blijven, als noodknop om een zware functie uit te zetten bij problemen. Pete Hodgson beschreef die indeling in 2017 op de site van Martin Fowler.\n\nVoor jou als consultant: een flag geeft het bedrijf de regie. Productie kan zeggen “pas na de piekweek aan”, zonder dat IT iets hoeft te deployen.',
          ],
          why: [
            'Een flag voor een uitrol is klaar als iedereen de functie heeft, dus hij kan weg. Een noodknop is bedoeld om klaar te staan voor het moment dat het misgaat, dus hij blijft.',
          ],
          simpler: [
            'Denk aan een steiger bij een huis en een brandblusser in de gang. De steiger gaat weg als de gevel klaar is. De brandblusser blijft hangen, voor het geval dat.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'debt',
          title: 'Het nadeel: flags die blijven',
          teach: [
            'Het nadeel: elke flag is een extra pad in de code. Elke flag verdubbelt in theorie het aantal combinaties, en die test niemand allemaal. Daarom horen tijdelijke flags een einddatum te krijgen.\n\nWaar teams over discussiëren: zelf flags bouwen of een tool kopen. Bij een paar flags is zelf bouwen prima; bij tientallen wil je zien wie welke flag wanneer omzette.\n\nEen scherpe vraag: “Hoeveel flags staan er nu, en welke mogen weg?”',
          ],
          why: [
            'Elke flag verdubbelt het aantal paden dat in theorie kan voorkomen. Daardoor groeit het aantal combinaties sneller dan iemand kan testen, en blijven oude flags voor verrassingen zorgen.',
          ],
          simpler: [
            'Denk aan een schuur vol stekkerdozen met elk een eigen schakelaar. Met weinig houd je overzicht, maar bij veel weet niemand meer welke schakelaar welk apparaat bedient, en een vergeten schakelaar geeft verrassingen.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in een stuurgroep: “Kunnen we het nieuwe scherm al aanzetten voor één lijn, om te kijken wat de operators ervan vinden?” Het antwoord met flags: “Ja, morgen.”',
      recall: [
        {
          q: 'In een app zitten vijf schakelaars waarmee je functies aan- of uitzet. Er komt een zesde bij. Een tester wil die één keer testen, met de andere vijf zoals ze vandaag staan. Wat zeg je?',
          options: [
            'Genoeg, want een schakelaar heeft geen invloed op de andere vijf',
            'Genoeg, als het team de zesde schakelaar later weer weghaalt',
            'Te weinig, want test eerst de 64 standen voordat hij erin mag',
            'Te weinig, want met een andere stand kan de functie anders werken',
          ],
          answer: 'Te weinig, want met een andere stand kan de functie anders werken',
          hint: 'In hoeveel situaties kan de nieuwe code terechtkomen?',
          why: 'Morgen zet iemand een andere schakelaar om, en dan werken die twee functies misschien niet samen. Alles testen kan niet: met zes schakelaars zijn er 64 standen. Kies dus de combinaties die echt voorkomen of veel schade kunnen geven.',
        },
        {
          q: 'Een webshop installeert donderdag nieuwe software, waarin de nieuwe prijzen nog uit staan. Maandag zet zij de prijzen aan voor klanten. Welk van de twee momenten is de deploy en welk de release?',
          hint: 'Op welke dag merkt de klant iets?',
          options: [
            'Donderdag is de release, maandag is de deploy',
            'Donderdag is allebei; maandag gebeurt er technisch niets meer',
            'Donderdag is de deploy, maandag is de release',
            'Maandag is allebei, want dan zien klanten de prijzen',
          ],
          answer: 'Donderdag is de deploy, maandag is de release',
          why: 'Deploy gaat over techniek: de software staat op de computers. Release gaat over de klant: hij kan het gebruiken. Haal je die twee uit elkaar, dan installeer je op een rustig moment en kiest de winkel zelf wanneer de prijzen ingaan.',
        },
        {
          q: 'Een team heeft de berekening van de levertijd opnieuw gebouwd. Een week lang rekent de nieuwe versie mee met echte orders, maar klanten krijgen de uitkomst van de oude. Wat weet het team na die week?',
          hint: 'Wie ziet de nieuwe uitkomst wel, en wie niet?',
          options: [
            'Of de nieuwe berekening goed is, ook bij vreemde orders',
            'Of klanten de nieuwe levertijden prettiger vinden',
            'Of klanten met de nieuwe versie sneller bestellen',
            'Of het team bij klachten snel terug kan naar de oude',
          ],
          answer: 'Of de nieuwe berekening goed is, ook bij vreemde orders',
          why: 'Het team legt de twee uitkomsten naast elkaar. Echte orders brengen gevallen mee die je zelf niet had bedacht, en een fout raakt geen klant. Wat klanten ervan vinden, weet je nog niet: zij hebben niets gezien. Zo meedraaien heet een dark launch.',
        },
        {
          q: 'In een app zitten vier schakelaars waarmee het team een functie aan- of uitzet. Oude schakelaars ruimt het normaal op. Welke laat het bewust jarenlang zitten?',
          options: [
            'De schakelaar waarmee testers een nieuwe functie proberen',
            'De schakelaar die een zware functie uitzet als het te druk wordt',
            'De schakelaar die een nieuwe functie maandag aanzet voor klanten',
            'De schakelaar voor een proef met twee kleuren knoppen',
          ],
          answer: 'De schakelaar die een zware functie uitzet als het te druk wordt',
          why: 'Bij drukte wil je iets zwaars meteen kunnen uitzetten, zonder nieuwe versie. Zo’n noodknop (ops-flag) is over twee jaar nog nuttig. De andere drie zijn klaar zodra iedereen de functie heeft of de proef voorbij is.',
        },
        {
          kind: 'match',
          q: 'Een webshop maakt een nieuwe betaalpagina. Het team gebruikt vier Engelse woorden om te vertellen hoe ver het is. Wat betekenen ze?',
          pairs: [
            [
              'Deploy',
              'De nieuwe pagina op de computers installeren',
            ],
            [
              'Release',
              'De nieuwe pagina beschikbaar maken voor klanten',
            ],
            [
              'Feature flag',
              'Een schakelaar die de pagina aan- of uitzet',
            ],
            [
              'Dark launch',
              'De pagina draait mee met echte gegevens, maar klanten zien haar niet',
            ],
          ],
          why: 'Door de schakelaar vallen installeren en tonen niet meer samen. Je zet de pagina klaar, laat haar eerst onzichtbaar meedraaien en zet haar aan als het goed gaat. Gaat het mis, dan zet je haar weer uit.',
        },
        {
          kind: 'all',
          q: 'In een app zitten dertig schakelaars waarmee je functies aan- of uitzet (feature flags). Niemand weet meer welke nog nodig zijn, en soms gaat er iets stuk als iemand er een omzet. Welke afspraken helpen? Kies alle juiste antwoorden.',
          options: [
            'Wat achter een schakelaar zit die uit staat, testen we niet',
            'Een tijdelijke schakelaar krijgt bij het maken al een einddatum',
            'Een oude schakelaar laten we zitten: staat hij uit, dan doet hij niets',
            'We testen met de schakelaar aan en met de schakelaar uit',
            'Wie iets omzet, meldt dat pas als er klachten komen',
          ],
          answers: [
            'Een tijdelijke schakelaar krijgt bij het maken al een einddatum',
            'We testen met de schakelaar aan en met de schakelaar uit',
          ],
          why: 'Een oude schakelaar kost wel werk: aan en uit zijn twee dingen om te testen, en iemand kan hem per ongeluk omzetten. Met een einddatum ruimt het team hem op. En houd bij wie wat omzet, dan vind je bij een storing sneller de oorzaak.',
        },
      ],
      situation: {
        scene: 'Een fabrikant van autodelen krijgt een nieuwe module in het MES voor traceerbaarheid: welk onderdeel uit welke partij komt. De productiemanager wil “alles in één keer aan, op alle zes lijnen, op 1 januari, dan hebben we het gehad”.',
        ask: 'Hoe overtuig je hem van een stapsgewijze release?',
        model: '“Als we alles tegelijk aanzetten en er zit een fout in, staan zes lijnen tegelijk te wachten. Mijn voorstel: de code staat begin december al in productie, uitgeschakeld. Op 1 januari zetten we hem aan voor één lijn. Werkt het een week goed, dan de rest. En gaat er iets mis, dan zetten we de schakelaar terug, zonder dat IT iets hoeft te installeren.”',
        rubric: [
          'Maakt het risico van alles tegelijk concreet',
          'Legt het verschil tussen installeren en aanzetten uit',
          'Noemt de schakelaar als snelle weg terug',
        ],
        pushback: {
          lines: [
            '“Dan werken we wekenlang met twee systemen door elkaar. Dat snapt niemand op de vloer.”',
            '“De klant eist traceerbaarheid per 1 januari, niet per februari.”',
          ],
          model: '“Terecht, dus houden we de periode kort: twee weken, met duidelijke instructie per lijn. En de klant eist het per 1 januari; welke lijnen leveren aan die klant? Die zetten we als eerste aan. Dan halen we de eis en spreiden we het risico.”',
          rubric: [
            'Neemt de zorg over verwarring serieus en beperkt de duur',
            'Koppelt de volgorde aan de klanteis',
            'Laat zien dat eis en spreiding samengaan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat het verschil is tussen een deploy en een release, met een feature flag als voorbeeld.',
      terms: [
        {
          term: 'Deploy',
          def: 'Het technisch installeren van een nieuwe versie in een omgeving.',
        },
        {
          term: 'Release',
          def: 'Het moment dat gebruikers een nieuwe functie echt kunnen gebruiken.',
        },
        {
          term: 'Feature flag',
          def: 'Schakelaar in de software die een functie aan- of uitzet zonder nieuwe deploy, ook voor een deel van de gebruikers.',
        },
        {
          term: 'Dark launch',
          def: 'Nieuwe code draait al in productie op echte gegevens, maar het resultaat wordt nog niet getoond.',
        },
        {
          term: 'Ops-flag',
          def: 'Blijvende schakelaar die als noodknop een zware functie uitzet bij problemen.',
        },
      ],
    },
    {
      id: 'pm.devops.strategies',
      gist: 'Blue-green, canary en rolling zetten een versie veilig live met elk een andere impactstraal; kies naar hoeveel apparatuur en verkeer je hebt.',
      title: 'Blue-green, canary en rolling: veilig live gaan',
      pre: [
        {
          q: 'Een webshop heeft duizenden bezoekers per uur. Eerst krijgt 5% van hen de nieuwe versie. Het team kijkt een uur naar foutmeldingen en geeft haar dan aan de rest. Hoe heet die aanpak?',
          options: [
            'Big bang: iedereen krijgt de nieuwe versie op hetzelfde moment',
            'Blue-green: twee complete omgevingen, en je schakelt over',
            'Canary release: een kleine groep merkt een fout als eerste',
            'Rolling update: de computers worden na elkaar bijgewerkt',
          ],
          answer: 'Canary release: een kleine groep merkt een fout als eerste',
          why: 'Gaat het mis, dan merkt maar een klein deel het. De naam komt van de kanarie die mijnwerkers meenamen: die viel het eerst om bij gifgas, zodat zij nog weg konden. Hier is de kleine groep de kanarie.',
        },
      ],
      parts: [
        {
          id: 'radius',
          title: 'Impactstraal als kernvraag',
          teach: [
            'Hoe zet je een nieuwe versie live zonder dat iedereen tegelijk last heeft van een fout? Drie bekende strategieën: blue-green, canary en rolling. Ze verschillen in hoeveel extra apparatuur ze vragen en hoe snel je terug kunt.\n\nDe kernvraag bij elke strategie is de impactstraal (blast radius): als het misgaat, hoeveel gebruikers, lijnen of orders raakt het?',
          ],
          why: [
            'Hoe groter het deel dat tegelijk de nieuwe versie krijgt, hoe meer mensen een fout merken. Elke strategie is een manier om dat deel klein te houden of de weg terug kort.',
          ],
          simpler: [
            'Denk aan een brandgang in een bos: als er vuur ontstaat, blijft de schade beperkt tot het stuk waar het begon. De gang bepaalt hoe groot de schade kan worden.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'bg',
          title: 'Blue-green deployment',
          teach: [
            'Bij blue-green deployment heb je twee bijna gelijke productieomgevingen, blauw en groen. Blauw draait live. De nieuwe versie gaat op groen en wordt daar getest. Dan schakelt een router (het apparaat dat het verkeer verdeelt) al het verkeer naar groen.\n\nGaat het mis, dan schakel je terug naar blauw, in seconden. Martin Fowler beschreef dit in 2010. Nadeel: je hebt twee keer de apparatuur nodig, en de database is lastig.',
          ],
          why: [
            'Met twee omgevingen naast elkaar blijft de oude versie intact staan. Terugschakelen is dan alleen het verkeer weer naar de oude kant sturen.',
          ],
          simpler: [
            'Denk aan een boer met een reserveweide naast de weide waar de koeien grazen: op de reserveweide wordt nieuw gras ingezaaid en gekeurd. Is het goed, dan verhuizen de koeien erheen. Gaat het toch mis, dan lopen ze terug.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'canary',
          title: 'Canary release',
          teach: [
            'Bij een canary release krijgt eerst een klein deel van het verkeer de nieuwe versie, bijvoorbeeld 5%. Het team bewaakt foutmeldingen en snelheid. Gaat het goed, dan 25%, 50%, 100%. Gaat het mis, dan raakt het alleen die kleine groep.\n\nDit vraagt goede monitoring: automatisch meten hoe het systeem zich gedraagt, zodat je een verschil tussen oud en nieuw ook echt ziet.',
          ],
          why: [
            'Een kleine groep merkt een fout het eerst en vangt de klap op voordat iedereen er last van heeft. Zo ontdek je een probleem terwijl de schade nog klein is, mits je goed kijkt.',
          ],
          simpler: [
            'Denk aan nieuwe stoeptegels die op proef in een deel van het dorp liggen. Merkt de buurt dat ze glad worden bij regen, dan is de schade klein en blijft de rest van de stad gespaard.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'rolling',
          title: 'Rolling update',
          teach: [
            'Bij een rolling update vervang je de servers één voor één, of in kleine groepen. Er draaien even twee versies naast elkaar. Je hebt geen dubbele apparatuur nodig, maar terugdraaien gaat ook server voor server.\n\nIn een fabriek is het equivalent: eerst één lijn, dan de volgende. Een update van SCADA (het systeem waarmee operators de installatie bewaken) doe je bijvoorbeeld eerst op één werkstation, voordat de controlekamer volgt.',
          ],
          why: [
            'Door servers na elkaar te vervangen is er nooit een moment waarop alles tegelijk uit de lucht is, en je hebt geen dubbele apparatuur nodig. Het kost wel tijd, en terugdraaien gaat ook stap voor stap.',
          ],
          simpler: [
            'Denk aan het vervangen van de matrassen in een hotel: je doet het kamer voor kamer, zodat het hotel nooit helemaal dicht hoeft. Je hebt geen reservehotel nodig, maar het duurt langer dan alle kamers tegelijk.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'pick',
          model: { id: 'pm.devops.strategies.pick', after: 0 },
          title: 'Kiezen bij weinig verkeer',
          teach: [
            'Waar experts over discussiëren: canary is alleen zinvol als je genoeg verkeer hebt om een verschil te zien. Een MES met dertig gebruikers geeft bij 5% één persoon; daar zie je statistisch niets aan. Dan is per lijn of per ploeg uitrollen zinvoller.\n\nEen scherpe vraag voor elk live-moment: “Wat is de impactstraal als dit misgaat, en hoe snel zijn we terug?”',
          ],
          why: [
            'Een proef kan alleen iets laten zien als er genoeg verkeer is om een verschil op te merken. Bij weinig gebruikers kies je daarom een andere indeling, zoals per lijn of per ploeg.',
          ],
          simpler: [
            'Denk aan een tevredenheidspeiling in een klein dorp: een klein percentage van de inwoners is zo weinig mensen dat het niets zegt. Dan vraag je per straat hoe het gaat.',
          ],
          example: {
            kind: 'faded',
            text: 'Een producent van diervoeding heeft een webportaal waar 2.000 boeren bestellingen plaatsen, en een MES in de fabriek met 4 productielijnen. Beide krijgen een update.\n\nHet portaal: veel gebruikers, verkeer dag en nacht. Een canary past: eerst 5% van de boeren, dat zijn er 100. Na een uur zonder extra foutmeldingen 25%, dan 100%. Gaat het mis, dan raakt het 100 boeren, niet 2.000.\n\nHet MES: 4 lijnen, een paar tientallen gebruikers. 5% van het verkeer zegt hier niets.',
            ask: 'Welke strategie past bij het MES, en wat moet er klaarstaan?',
            reveal: 'Uitrollen per lijn, een vorm van rolling update: eerst één lijn in een geplande stop, een ploeg lang kijken, dan de volgende lijnen. Blue-green kan ook als er een tweede server is, met een snelle terugschakeling. Klaar moeten staan: de vorige versie om terug te zetten, iemand van productie die per lijn akkoord geeft, en afspraken over welke foutmeldingen een stop betekenen. Impactstraal: één lijn in plaats van vier.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort van een IT-architect: “Canary? Met dertig gebruikers is dat één kanarie. Daar leer je niks van.”',
      recall: [
        {
          q: 'Een webshop geeft een nieuwe versie eerst aan 5% van de bezoekers. Na een uur ziet het team bij die groep 12 foutmeldingen. Komt dat door de nieuwe versie? Waar vergelijk je het mee?',
          options: [
            'Met de fouten van een gewone dag vorige maand',
            'Met de fouten op de oude versie in ditzelfde uur',
            'Met de fouten die de testers vorige week vonden',
            'Met de fouten van de vorige nieuwe versie in haar eerste uur',
          ],
          answer: 'Met de fouten op de oude versie in ditzelfde uur',
          hint: 'Waaraan zie je of deze fouten nieuw zijn?',
          why: 'Misschien hapert de betaaldienst op dit moment, en dan heeft iedereen er last van. Dat zie je alleen als je de oude versie in hetzelfde uur bekijkt, per honderd bezoekers. Een gewone dag of een testomgeving is een andere situatie.',
        },
        {
          q: 'Een webshop kan een nieuwe versie op twee manieren live zetten. Blue-green: een tweede complete omgeving ernaast, en dan alle bezoekers omschakelen. Of rolling: de computers één voor één bijwerken. Wat is het grootste voordeel van blue-green?',
          hint: 'Stel je de twee opstellingen voor, blauw en groen, en vergelijk dat met servers één voor één vervangen.',
          options: [
            'Je hebt minder computers nodig dan bij rolling',
            'Je hoeft de nieuwe versie vooraf minder te testen',
            'Je hoeft de gegevens van bezoekers dan niet mee te nemen',
            'Je kunt bij een fout in seconden terug naar de oude versie',
          ],
          answer: 'Je kunt bij een fout in seconden terug naar de oude versie',
          why: 'De oude omgeving draait nog, dus teruggaan is één schakelaar omzetten. Bij rolling moet je de computers één voor één terugzetten. Je betaalt ervoor met dubbele apparatuur. En gegevens die intussen zijn opgeslagen, moet je nog wel meenemen.',
        },
        {
          q: 'Een team gaat software in een fabriek bijwerken. Vooraf vraagt iemand: “Hoe groot is de blast radius als het misgaat?” Wat wil hij weten?',
          options: [
            'Hoelang het duurt voordat de nieuwe versie overal staat',
            'Hoeveel lijnen, orders en mensen er last van krijgen',
            'Hoeveel regels code er in de nieuwe versie veranderd zijn',
            'Hoeveel geld het team kwijt is aan de nieuwe versie',
          ],
          answer: 'Hoeveel lijnen, orders en mensen er last van krijgen',
          why: 'Een fout op één lijn is vervelend, op tien lijnen tegelijk een ramp. Daarom begin je klein: één lijn, één ploeg. Hoelang de update duurt of hoe groot ze is, zegt niet wie er last van krijgt.',
        },
        {
          q: 'Grote websites geven een nieuwe versie eerst aan 5% van hun bezoekers en letten dan op fouten. Een fabriek met 40 gebruikers wil dat ook. Waarom werkt dat daar slecht?',
          options: [
            'In een fabriek merk je een fout pas na een paar weken',
            'De andere 38 mensen moeten dan te lang op de versie wachten',
            'Een fabriek kan een nieuwe versie niet meer terugdraaien',
            'Twee mensen gebruiken het programma te weinig om fouten te vinden',
          ],
          answer: 'Twee mensen gebruiken het programma te weinig om fouten te vinden',
          why: '5% van 40 is twee mensen. Blijft het een uur stil, dan weet je nog niets: misschien deden die twee net iets anders. Dat de rest even wacht, is juist de bedoeling. Neem liever één hele lijn of ploeg. Dan komt het gewone werk voorbij en houd je de schade toch klein.',
        },
        {
          kind: 'match',
          q: 'Een webshop draait op vijf computers en krijgt een nieuwe versie. Er zijn drie bekende manieren om die live te zetten. Hoe werkt elke manier?',
          pairs: [
            [
              'Blue-green',
              'Een tweede set computers klaarzetten en iedereen in één keer omschakelen',
            ],
            [
              'Canary',
              'Een klein deel van de bezoekers eerst, en dan stap voor stap meer',
            ],
            [
              'Rolling',
              'De vijf computers na elkaar bijwerken, terwijl de rest doordraait',
            ],
          ],
          why: 'Elke manier houdt een weg terug open, maar tegen een andere prijs. Bij de eerste betaal je voor dubbele apparatuur. De tweede heeft veel bezoekers nodig om fouten te zien. Bij de derde draaien oud en nieuw even samen, en dat moet kunnen.',
        },
        {
          kind: 'order',
          q: 'Een grote webshop wil een nieuwe versie voorzichtig invoeren, met een kleine groep klanten als eerste. Zet de stappen in de juiste volgorde.',
          items: [
            'De nieuwe versie aan 5% van de klanten geven',
            'Een tijdje opletten of zij meer fouten krijgen dan de rest',
            'Gaat het goed, dan de groep groter maken: 25%, 50%',
            'De nieuwe versie aan de laatste klanten geven',
          ],
          why: 'Zonder eerste groep valt er niets te bekijken, en zonder te kijken weet je niet of je verder mag. Zou je eerst uitbreiden en dan pas kijken, dan heeft een fout al veel meer klanten geraakt. Dit heet een canary release.',
        },
      ],
      situation: {
        scene: 'Bij een glasfabriek moet SCADA (het systeem waarmee operators de ovens bewaken en bedienen) een beveiligingsupdate krijgen. De leverancier wil alle acht werkstations in de controlekamer in één nacht updaten. De ploegleider is nerveus: de ovens draaien 24 uur per dag en mogen nooit onbewaakt zijn.',
        ask: 'Welke aanpak stel je voor?',
        model: '“Eerst checken we of de SCADA-leverancier deze patch heeft goedgekeurd voor onze versie. Dan doen we het als een rolling update: eerst één werkstation, terwijl de andere zeven de ovens bewaken. Een ploeg lang kijken of alles werkt, alarmen ook. Dan de volgende twee, en zo verder. Zo is er altijd bewaking, en als de update problemen geeft, raakt het één scherm. Spreek vooraf af hoe we dat ene werkstation terugzetten.”',
        rubric: [
          'Kiest een stapsgewijze aanpak met blijvende bewaking',
          'Laat een volledige ploeg als controle draaien, inclusief alarmen',
          'Regelt de weg terug vooraf',
        ],
        pushback: {
          lines: [
            '“Stap voor stap kost ons vier keer zoveel uren. Dat zat niet in de offerte.” (leverancier)',
            '“Twee versies naast elkaar in de controlekamer, is dat wel veilig?” (ploegleider)',
          ],
          model: 'Tegen de leverancier: “Dan bespreken we die uren, maar één nacht met acht onbewaakte schermen is voor ons geen optie.” Tegen de ploegleider: “Goede vraag. We checken vooraf bij de leverancier dat beide versies dezelfde alarmen tonen, en het nieuwe werkstation draait eerst mee naast een oud.”',
          rubric: [
            'Houdt de veiligheidseis vast tegenover de kosten',
            'Neemt de zorg over twee versies serieus',
            'Maakt het controleerbaar met een concrete check',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen blue-green, canary en rolling, en wanneer je welke kiest.',
      terms: [
        {
          term: 'Impactstraal',
          def: 'Hoeveel gebruikers, lijnen of orders een fout raakt als een update misgaat (blast radius).',
        },
        {
          term: 'Blue-green deployment',
          def: 'Twee bijna gelijke productieomgevingen; je schakelt al het verkeer van de oude naar de nieuwe en kunt in seconden terug.',
        },
        {
          term: 'Canary release',
          def: 'Een nieuwe versie gaat eerst naar een klein deel van het verkeer, en pas bij goede resultaten naar iedereen.',
        },
        {
          term: 'Monitoring',
          def: 'Automatisch meten hoe een systeem zich gedraagt, zoals foutmeldingen en snelheid.',
        },
        {
          term: 'Rolling update',
          def: 'Servers of werkstations één voor één of in kleine groepen vervangen door de nieuwe versie.',
        },
      ],
    },
    {
      id: 'pm.devops.rollback',
      gist: 'Bij een mislukte update kies je rollback of roll forward; het lastige zit in de gegevens, dus plan vooraf wie besluit en op welk signaal.',
      title: 'Terugdraaien of vooruit herstellen',
      pre: [
        {
          q: 'Een nieuwe versie van een bestelprogramma slaat naam en adres apart op; eerst stonden ze samen in één vak. Na een uur vol bestellingen wil een collega de oude versie terugzetten, vanwege een fout. Wat is daarbij het grootste probleem?',
          options: [
            'De fout zit dan waarschijnlijk ook in de oude versie',
            'De oude versie kan de bestellingen van dat uur niet lezen',
            'De gebruikers moeten weer aan de oude schermen wennen',
            'De oude versie moet eerst opnieuw helemaal getest worden',
          ],
          answer: 'De oude versie kan de bestellingen van dat uur niet lezen',
          why: 'De oude versie zoekt één vak dat er niet meer is. Het programma zet je zo terug, maar de gegevens niet. Daarom verander je de opslag in kleine stappen, zodat oud en nieuw er een tijd allebei mee kunnen werken. Testen hoeft amper: de oude versie draaide vanochtend nog goed.',
        },
      ],
      parts: [
        {
          id: 'choice',
          title: 'Rollback of roll forward',
          teach: [
            'Gaat een update mis, dan heb je twee wegen. Een rollback: terugzetten naar de vorige versie die wel werkte. Of roll forward: snel een nieuwe versie maken die de fout oplost, en die door de pipeline sturen.\n\nRollback is vaak het veiligst, omdat de vorige versie bewezen werkt. Roll forward is zinvol als de pipeline snel is en de fout klein en duidelijk.',
          ],
          why: [
            'Terugzetten leunt op een versie die al bewezen werkt, vooruit herstellen op een snelle pipeline en een kleine, duidelijke fout. Wat veiliger is, hangt dus af van hoe snel en hoe zeker je een nieuwe versie kunt maken.',
          ],
          simpler: [
            'Denk aan een lekke band onderweg: je kunt het reservewiel eronder zetten, dat zeker werkt, of de band ter plekke plakken. Het reservewiel is veilig, plakken is sneller als het gaatje klein en duidelijk is.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'data',
          title: 'Het probleem zit in de gegevens',
          teach: [
            'Het moeilijke deel zit in de gegevens. Een databasemigratie (database migration) verandert de structuur van de database, bijvoorbeeld een kolom splitsen. De oude code begrijpt de nieuwe structuur niet meer, en gegevens die na de migratie binnenkwamen, passen niet terug.\n\nDaarom werken goede teams met expand-contract: eerst de database uitbreiden zodat oude én nieuwe code werken, dan de nieuwe code live, en pas als alles stabiel is het oude deel weghalen.',
          ],
          why: [
            'Code kun je zomaar vervangen, maar gegevens veranderen door het gebruik zelf. Na een migratie staan er nieuwe gegevens in een vorm die de oude code niet kent. Expand-contract houdt oud en nieuw tegelijk leesbaar.',
          ],
          simpler: [
            'Denk aan een brug die wordt vervangen: de oude brug blijft open tot de nieuwe klaar en getest is. Pas dan sloop je de oude. Zo kan het verkeer terug zolang dat nodig is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een brouwerij krijgt een MES-update (MES: het systeem dat orders en productie op de vloer bijhoudt) waarbij het veld “partijnummer” wordt gesplitst in “brouwsel” en “tank”. Het oude plan: in één keer de database omzetten en de nieuwe code installeren.\n\nJe stelt expand-contract voor. Stap 1, uitbreiden: de twee nieuwe velden komen erbij, het oude veld blijft. De oude code werkt gewoon door; een klein programma vult de nieuwe velden vanuit het oude.\n\nStap 2: de nieuwe code gaat live en schrijft in alle drie de velden. Als er iets misgaat, kan de oude code terug, want het oude veld is nog gevuld.',
            ask: 'Wat is stap 3, en wanneer mag die?',
            reveal: 'Stap 3, inkrimpen (contract): het oude veld “partijnummer” weghalen, en de code die erin schrijft. Dat mag pas als de nieuwe versie een afgesproken periode stabiel draait, bijvoorbeeld twee weken zonder terugdraaien, en alle rapporten en koppelingen de nieuwe velden gebruiken. Pas na stap 3 is teruggaan naar de oude code niet meer mogelijk, en dat besluit je bewust.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'debt',
          title: 'Flagschuld en Knight Capital',
          teach: [
            'Feature flags (schakelaars die een functie aan- of uitzetten) hebben ook een keerzijde: flagschuld (flag debt), oude schakelaars die niemand opruimt. Een berucht voorbeeld is Knight Capital in augustus 2012: een oude flag werd hergebruikt voor nieuwe code, maar op één van de acht servers stond nog de oude code. Die ging aan de slag. De handelsfirma verloor in ongeveer 45 minuten naar schatting 440 tot 460 miljoen dollar.\n\nDe les: ruim tijdelijke flags op, en deploy naar alle servers op dezelfde manier.',
          ],
          why: [
            'Een oude flag blijft in de code staan, ook als niemand eraan denkt. Wordt dezelfde flag later voor iets anders gebruikt, dan activeert hij code die niemand verwachtte. Daarom ruim je flags op en deploy je overal hetzelfde.',
          ],
          simpler: [
            'Denk aan een oud sleuteltje aan een bos dat niemand meer kan thuisbrengen. Je gebruikt het per ongeluk voor een nieuw slot, en ineens gaat de verkeerde deur open. Daarom label je sleutels en gooi je ongebruikte weg.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'plan',
          title: 'Laatst bekende goede versie en plan',
          teach: [
            'In de fabriek heet de vorige werkende versie vaak de laatst bekende goede versie (last known good). Voor PLC’s en SCADA hoort die op een vaste plek bewaard te zijn, met datum, en getest dat je hem kunt terugzetten.\n\nEen rollbackplan beschrijft vooraf: wie besluit tot terugdraaien, op basis van welk signaal, hoe lang het duurt en wie het doet. Wie dat pas tijdens de storing bedenkt, verliest kostbare tijd.',
          ],
          why: [
            'Tijdens een storing is de spanning hoog en is er geen tijd om na te denken. Wie vooraf vastlegt wie beslist, op welk signaal en hoe, hoeft dan alleen het plan uit te voeren.',
          ],
          simpler: [
            'Denk aan een veerboot waar de instructie bij de reddingsboot hangt: wie roept wat, wie laat de boot te water. Midden in de paniek hoeft niemand het te verzinnen.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'debate',
          title: 'Moet alles terug kunnen?',
          teach: [
            'Waar experts over discussiëren: moet elke wijziging terug te draaien zijn? Sommigen zeggen ja, altijd. Anderen zeggen: bij een snelle pipeline is vooruit herstellen vaak sneller en veiliger, en sommige wijzigingen, zoals verwijderde gegevens, kun je niet terugdraaien.\n\nEen scherpe vraag voor elke go-live: “Op welk signaal draaien we terug, wie besluit dat, en hebben we het teruggaan geoefend?”',
          ],
          why: [
            'Sommige wijzigingen laten zich niet terugdraaien, zoals verwijderde gegevens, en bij een snelle pipeline is een nieuwe versie soms eerder klaar dan een terugzetactie. Daarom hangt de keuze af van de wijziging.',
          ],
          simpler: [
            'Denk aan een tekening met potlood en een tekening met pen. Potlood kun je uitgummen, dat is terugdraaien. Pen niet; daar kun je alleen overheen tekenen.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort na een mislukte go-live: “Terugdraaien? Dat hebben we nooit getest. Niemand weet meer waar de oude versie staat.”',
      recall: [
        {
          kind: 'best',
          q: 'Na een update rekent een bestelprogramma met een verkeerd btw-tarief. De oorzaak is bekend, en een herstelde versie is in twintig minuten getest. In de vorige versie zat een beveiligingslek, dat nu dicht is. Wat is de beste keuze?',
          hint: 'Hoe lang duurt vooruitgaan, en wat haal je terug als je achteruitgaat?',
          options: [
            'De herstelde versie testen en die live zetten',
            'De vorige versie terugzetten en daarna herstellen',
            'Het programma uitzetten tot de volgende update',
            'De facturen tot de volgende update zelf verbeteren',
          ],
          answer: 'De herstelde versie testen en die live zetten',
          close: 'De vorige versie terugzetten en daarna herstellen',
          why: 'De fout is klein en duidelijk en de weg vooruit is kort: een roll forward. Teruggaan, een rollback, is vaak het veiligst, omdat de vorige versie bewezen werkt. Kies dat als je de oorzaak nog niet kent. Hier zou je er het lek mee terughalen.',
        },
        {
          q: 'Een programma bewaart naam en adres in één vak. Het moeten er twee worden. Het team maakt eerst de twee nieuwe vakken erbij en haalt het oude pas weken later weg. Waarom zo?',
          options: [
            'Omdat de database zo kleiner en sneller wordt',
            'Omdat de privacywet kleine stappen voorschrijft bij adressen',
            'Omdat je bij een fout zo nog terug kunt naar de oude versie',
            'Omdat het in één stap te veel werk is voor het team',
          ],
          answer: 'Omdat je bij een fout zo nog terug kunt naar de oude versie',
          why: 'Zolang het oude vak er nog is en gevuld wordt, kan de oude versie gewoon draaien. Je kunt dus altijd terug. Pas als de nieuwe zich bewezen heeft, ruim je op. Deze aanpak heet expand-contract: eerst erbij, dan eraf.',
        },
        {
          q: 'In 2012 werkte handelsfirma Knight Capital acht computers bij, maar vergat er één. Een oude schakelaar in de software kreeg een nieuwe betekenis. In drie kwartier verloor de firma honderden miljoenen dollars. Wat ging er mis?',
          options: [
            'De vergeten computer stond stil, dus orders bleven liggen',
            'Het netwerk viel uit, dus orders gingen dubbel de deur uit',
            'De bijgewerkte computers lazen de schakelaar verkeerd',
            'De vergeten computer las de schakelaar op de oude manier',
          ],
          answer: 'De vergeten computer las de schakelaar op de oude manier',
          why: 'Op de vergeten computer zette de schakelaar oude code aan, en die begon uit zichzelf te handelen. Had hij stilgestaan, dan was de schade klein gebleven. De andere computers deden wat ze moesten doen. Twee lessen: haal oude code weg in plaats van een schakelaar te hergebruiken, en controleer of iedere computer dezelfde versie heeft.',
        },
        {
          q: 'Bij de vorige update zocht het team de hele nacht naar de fout. Om zes uur begon de ploeg, en toen kon men niet meer terug naar het oude systeem. Welke afspraak in het plan voorkomt dat zaterdag?',
          hint: 'Ze konden wel terug. Wat ontbrak er die nacht?',
          options: [
            'Wie op welk moment besluit om terug te gaan',
            'Wie de fout zoekt, en wie daarbij helpt',
            'Wie de ploeg belt, en met welke boodschap',
            'Wie dit weekend bereikbaar is, en op welk nummer',
          ],
          answer: 'Wie op welk moment besluit om terug te gaan',
          why: 'Zolang niemand het besluit hoeft te nemen, zoekt iedereen nog even door. Staat vast wie beslist, bij welk teken en hoe lang teruggaan duurt, dan weet je ook hoe laat het uiterlijk moet. Meer helpers of bereikbare mensen zijn nuttig, maar ook zij blijven anders zoeken.',
        },
        {
          kind: 'match',
          q: 'Een team zet zaterdag een nieuwe versie van een programma live en denkt na over wat er mis kan gaan. Het gebruikt vier Engelse termen. Wat betekenen ze?',
          pairs: [
            [
              'Rollback',
              'Bij een fout teruggaan naar de vorige versie',
            ],
            [
              'Roll forward',
              'Bij een fout snel een nieuwe, herstelde versie maken',
            ],
            [
              'Expand-contract',
              'De nieuwe opslag eerst toevoegen, en de oude later weghalen',
            ],
            [
              'Last known good (laatst bekende goede versie)',
              'De versie waarvan je zeker weet dat ze werkte',
            ],
          ],
          why: 'Teruggaan kan alleen als je zeker weet dat de bewaarde versie werkt en de gegevens nog passen. Daar zijn de laatste twee voor. Lukt teruggaan niet, of is de fout heel klein, dan maak je snel een nieuwe versie.',
        },
        {
          kind: 'all',
          q: 'Je team zet vanavond een nieuwe versie van het voorraadprogramma live. Een collega zegt: “Gaat het mis, dan zetten we gewoon de oude versie terug.” Wat antwoord je? Kies alle juiste antwoorden.',
          options: [
            '“Klopt, met de oude versie komen ook de oude gegevens terug”',
            '“Gegevens die de nieuwe versie wist, krijg je zo niet terug”',
            '“Dat plan staat op papier, dus oefenen hoeft niet”',
            '“Soms is de fout herstellen sneller dan teruggaan”',
            '“Vanavond verandert er weinig, dus een plan is niet nodig”',
          ],
          answers: [
            '“Gegevens die de nieuwe versie wist, krijg je zo niet terug”',
            '“Soms is de fout herstellen sneller dan teruggaan”',
          ],
          why: 'Wat gewist is, komt niet terug door een oude versie te plaatsen: die brengt alleen het programma terug. En is een fout in tien minuten hersteld en getest, dan is vooruit gaan vaak het snelst. Voor de andere gevallen heb je een plan nodig dat je vooraf hebt geoefend, ook bij een kleine wijziging.',
        },
      ],
      situation: {
        scene: 'Een snackfabriek zet zaterdag een grote MES-update live. Op de checklist van de leverancier staat: “Rollback: indien nodig.” Verder niets. De projectleider zegt: “Dat komt wel goed, die leverancier doet dit vaker.”',
        ask: 'Wat vraag je, en wat wil je voor zaterdag geregeld hebben?',
        model: '“Ik wil niet moeilijk doen, maar ‘indien nodig’ is geen plan. Drie vragen: op welk signaal draaien we terug, bijvoorbeeld als lijn 1 na twee uur nog niet draait? Wie besluit dat, jij of de plantmanager? En kan de oude versie terug als de database al is omgezet? Ik zou vrijdag één keer het terugzetten oefenen op acceptatie.”',
        rubric: [
          'Benoemt dat een regel op een checklist geen plan is',
          'Vraagt naar signaal, besluit en de database',
          'Stelt een oefening voor de go-live voor',
        ],
        pushback: {
          lines: [
            '“Een oefening kost een dag die we niet hebben.” (projectleider)',
            '“Bij al onze klanten is het goed gegaan, terugdraaien is nooit nodig geweest.” (leverancier)',
          ],
          model: '“Dan geen hele dag: een uur op acceptatie, alleen het terugzetten. En fijn dat het tot nu toe goed ging, maar als het zaterdag niet goed gaat, staan zes lijnen stil terwijl we zoeken. Een uur oefenen is goedkoper dan een uur stilstand.”',
          rubric: [
            'Maakt de oefening kleiner in plaats van hem te laten vallen',
            'Respecteert de ervaring van de leverancier zonder erop te leunen',
            'Rekent de kosten tegen stilstand',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een databasewijziging terugdraaien lastig maakt, en hoe expand-contract helpt.',
      terms: [
        {
          term: 'Rollback',
          def: 'Terugzetten naar de vorige versie die wel werkte.',
        },
        {
          term: 'Roll forward',
          def: 'Een fout herstellen door snel een nieuwe versie met de oplossing te maken en die door de pipeline te sturen.',
        },
        {
          term: 'Databasemigratie',
          def: 'Een wijziging in de structuur van een database, zoals een kolom splitsen of toevoegen.',
        },
        {
          term: 'Expand-contract',
          def: 'Databasewijziging in stappen: eerst uitbreiden zodat oude en nieuwe code werken, later het oude deel weghalen.',
        },
        {
          term: 'Flagschuld',
          def: 'Oude feature flags die niemand heeft opgeruimd, waardoor de code onoverzichtelijk en riskant wordt.',
        },
        {
          term: 'Rollbackplan',
          def: 'Vooraf vastgelegd: wie besluit tot terugdraaien, op welk signaal, hoe lang het duurt en wie het doet.',
        },
      ],
    },
    {
      id: 'pm.devops.incident',
      gist: 'In ITIL herstel je een incident snel, neem je de oorzaak weg als probleem, en beoordeel je elke wijziging die een dienst kan raken.',
      title: 'Incident, probleem, wijziging: ITIL in gewone woorden',
      pre: [
        {
          q: 'De etiketprinter op lijn 4 valt elke week een keer uit. De helpdesk herstart hem snel en dan werkt hij weer. Dat gaat al drie maanden zo. Wat ontbreekt er?',
          options: [
            'Een tweede printer die klaarstaat als deze uitvalt',
            'Meer mensen op de helpdesk, zodat herstarten sneller gaat',
            'Iemand die uitzoekt waarom de printer telkens uitvalt',
            'Er ontbreekt niets, want de printer werkt na een herstart',
          ],
          answer: 'Iemand die uitzoekt waarom de printer telkens uitvalt',
          why: 'Snel herstarten houdt de lijn draaiend, maar volgende week staat hij weer stil. In ITIL, een verzameling werkwijzen voor IT-beheer, zijn dat twee soorten werk: de storing verhelpen (incident) en de oorzaak wegnemen (probleem).',
        },
      ],
      parts: [
        {
          id: 'itil',
          title: 'Wat ITIL is',
          teach: [
            'ITIL is de bekendste verzameling goede praktijken voor IT-servicemanagement: het zo organiseren van IT dat gebruikers betrouwbaar kunnen werken. Het begon eind jaren tachtig bij de Britse overheid. Nu is het van het bedrijf PeopleCert. ITIL 4 verscheen in 2019, ITIL 5 begin 2026. De twee versies lopen een tijd naast elkaar, dus je hoort beide namen.\n\nJe hoeft het niet uit je hoofd te kennen. Wel moet je drie woorden scherp uit elkaar houden: incident, probleem en wijziging.',
          ],
          why: [
            'ITIL is een verzameling bewezen werkwijzen om IT betrouwbaar te laten draaien. Het draait om gedeelde woorden, zodat iedereen hetzelfde bedoelt met incident, probleem en wijziging.',
          ],
          simpler: [
            'Denk aan een kookboek met beproefde recepten. Je leert het niet uit je hoofd, je slaat het open als je iets zoekt. Het helpt vooral omdat iedereen de gerechten bij dezelfde naam noemt.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'incident',
          title: 'Incident: snel weer werken',
          teach: [
            'Een incident is een onverwachte onderbreking van een dienst, of een dienst die slechter werkt dan zou moeten. Het MES reageert niet, de etiketprinter print niet. Het doel bij een incident is: zo snel mogelijk weer werken, ook als je de oorzaak nog niet kent.\n\nIncidenten komen binnen bij de servicedesk: het centrale meldpunt waar gebruikers storingen en vragen melden, per telefoon, mail of portaal.',
          ],
          why: [
            'Bij een storing wachten mensen en loopt de schade op. Daarom herstel je de dienst direct, ook zonder de oorzaak te kennen. Het uitzoeken komt later.',
          ],
          simpler: [
            'Denk aan een wasmachine waaruit water stroomt. Je draait de aanvoerkraan dicht en dweilt de vloer, ook al weet je nog niet waarom de slang losschoot. Het uitzoeken komt daarna.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'problem',
          title: 'Probleem: de oorzaak',
          teach: [
            'Een probleem is in ITIL de oorzaak, of mogelijke oorzaak, van een of meer incidenten. Bij een probleem is het doel anders: begrijpen waarom het gebeurt, zodat het niet terugkomt.\n\nDe printer die elke week uitvalt: dat zijn tientallen incidenten per jaar, maar misschien maar één probleem, bijvoorbeeld een stroomvoorziening die bij het opstarten van de pers even inzakt. Probleembeheer (problem management) zoekt die oorzaak.',
          ],
          why: [
            'Snel herstellen haalt de oorzaak niet weg, dus dezelfde storing komt terug. Een probleem bundelt meerdere incidenten tot een oorzaak die je kunt aanpakken.',
          ],
          simpler: [
            'Denk aan een vochtvlek op het plafond die je telkens wegschildert. Pas als je op het dak de kapotte dakpan vindt, komt de vlek niet meer terug.',
          ],
          ask: [
            'r0',
            'r1',
          ],
        },
        {
          id: 'change',
          model: { id: 'pm.devops.incident.change', after: 0 },
          title: 'Wijziging: wat is er veranderd?',
          teach: [
            'Een wijziging (change) is het toevoegen, aanpassen of weghalen van iets dat invloed kan hebben op een dienst. Een nieuwe MES-versie, een andere printerdriver, een aangepaste firewall-regel.\n\nVeel incidenten worden veroorzaakt door een wijziging. Daarom is de eerste vraag bij een storing vaak: “Wat is er recent veranderd?” Sinds ITIL 4 heet het beheren van wijzigingen change enablement (daarvoor: change management): wijzigingen mogelijk maken, niet tegenhouden.',
          ],
          why: [
            'Een systeem dat gisteren werkte en vandaag niet, is vaak ergens aangepast. Daarom vind je de oorzaak snel door te vragen wat er recent is veranderd.',
          ],
          simpler: [
            'Denk aan een deur die klemt sinds het kozijn een nieuwe laag verf kreeg. Wie zich afvraagt wat er recent is veranderd, vindt de oorzaak meestal snel.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'lean',
          title: 'Weer werken versus nooit meer',
          teach: [
            'Voor jou als Lean-consultant: incident afhandelen lijkt op een storing op de lijn snel verhelpen, probleembeheer op een oorzaakanalyse doen zodat hij niet terugkomt. Het verschil zit in het doel: weer werken, versus nooit meer.\n\nWat je vaak ziet: een servicedesk die goed is in incidenten, terwijl niemand tijd heeft voor problemen. Een scherpe vraag: “Welke vijf storingen kwamen vorige maand het vaakst terug, en wie zoekt de oorzaak?”',
          ],
          why: [
            'Een servicedesk wordt afgerekend op snel herstellen, dus problemen blijven liggen. Wie de terugkerende storingen telt, ziet waar het zoeken naar de oorzaak het meest oplevert.',
          ],
          simpler: [
            'Denk aan een dakgoot die overloopt. Je veegt het blad weg zodat het water weer afvloeit, maar pas als je uitzoekt waarom de afvoer steeds verstopt raakt, blijft de goot droog.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een vleeswarenfabriek komen deze meldingen binnen op de servicedesk. Zo deel je ze in.\n\nMaandag 06:10: “Weegschaal op lijn 2 stuurt geen gewichten naar het MES.” Een incident: de dienst is onderbroken. De servicedesk herstart de koppeling; om 06:25 werkt het weer.\nDinsdag 06:05 en woensdag 06:12: dezelfde melding. Weer twee incidenten.\nWoensdag middag: de IT-beheerder ziet het patroon. Drie incidenten, steeds rond zes uur. Dat wordt één probleem: “koppeling weegschaal lijn 2 valt uit bij ploegstart”.\nDonderdag: de oorzaak blijkt een geplande back-up om 06:00 die de koppeling blokkeert. De back-up naar 04:00 verplaatsen is een wijziging, die eerst wordt besproken en gepland.',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort op de vloer: “Bel de helpdesk maar weer, die zet hem wel uit en aan. Dat doen ze al een jaar.”',
      recall: [
        {
          q: 'Vorige week liep de computer met alle orders vast. Na een herstart werkte hij weer, en sindsdien ging het goed. Niemand weet waardoor het kwam. Een collega zegt: “Eén keer is geen reden om het uit te zoeken.” Wat vind jij?',
          options: [
            'Eens, want na een herstart is een storing afgehandeld',
            'Eens, want je begint pas met zoeken als het drie keer gebeurd is',
            'Oneens, want na een storing hoort er een nieuwe computer te komen',
            'Oneens, want zonder oorzaak kan het zo weer gebeuren',
          ],
          answer: 'Oneens, want zonder oorzaak kan het zo weer gebeuren',
          hint: 'Wat loste de herstart op, en wat bleef open?',
          why: 'De herstart haalde de storing weg, niet de oorzaak. Het kan morgen weer gebeuren, en dan liggen alle orders stil. Hoe erger het gevolg, hoe eerder je zoekt. Bij een printer met een reserve ernaast zou je wel even wachten.',
        },
        {
          q: 'Drie keer viel deze maand hetzelfde programma uit. ITIL, een verzameling werkwijzen voor IT-beheer, noemt iedere uitval een incident. Daarnaast is er een probleem. Wat is dat?',
          hint: 'Wat blijft er over als alle drie de storingen verholpen zijn?',
          options: [
            'Een storing die langer dan een dag duurt',
            'De oorzaak die achter de storingen zit',
            'Een gebruiker die vaker dan één keer belt',
            'Een wijziging waar niemand toestemming voor gaf',
          ],
          answer: 'De oorzaak die achter de storingen zit',
          why: 'Je kunt drie storingen netjes oplossen en toch een vierde krijgen. Door de oorzaak apart vast te leggen, blijft iemand daarmee bezig, ook als alles weer werkt. In gewone taal is een probleem iets vervelends; in ITIL dus iets preciezers.',
        },
        {
          q: 'Het programma dat de productielijn aanstuurt, valt uit. De lijn staat stil. De helpdesk weet nog niet waardoor het komt, maar een herstart helpt meestal. Wat doet de helpdesk eerst?',
          hint: 'Wat kost er nu elke minuut geld?',
          options: [
            'Een wijziging plannen die de fout voorgoed wegneemt',
            'Uitzoeken wie het programma verkeerd gebruikte, en dat vastleggen',
            'De oorzaak zoeken, en daarna het programma weer starten',
            'Het programma herstarten, en daarna de oorzaak laten zoeken',
          ],
          answer: 'Het programma herstarten, en daarna de oorzaak laten zoeken',
          why: 'Iedere minuut stilstand kost geld, en de oorzaak kun je straks ook nog zoeken. Noteer wel wat je zag voordat je herstart, want dat helpt bij het zoeken. Is er gevaar voor mensen, dan zet je de lijn natuurlijk niet zomaar weer aan.',
        },
        {
          q: 'Een systeem dat gisteren nog werkte, valt vanochtend uit. De beheerder vraagt als eerste: “Wat is er sinds gisteren veranderd?” Waarom is dat een slimme vraag?',
          options: [
            'Veel storingen komen door een wijziging van kort daarvoor',
            'Gebruikers willen graag weten wat er veranderd is',
            'Zo weet de beheerder wie hij moet aanspreken op de fout',
            'Zonder wijziging is het geen echte storing',
          ],
          answer: 'Veel storingen komen door een wijziging van kort daarvoor',
          why: 'Iets wat werkte, gaat zelden vanzelf stuk. Vaak is er een nieuwe versie geplaatst of een instelling aangepast. Weet je welke, dan kun je die terugdraaien. Houd dus een lijst bij van wat er wanneer veranderde. Het gaat niet om een schuldige.',
        },
        {
          kind: 'all',
          q: 'Een helpdesk wil “volgens ITIL gaan werken”. Een collega heeft daar nog nooit van gehoord. Wat kun je hem naar waarheid vertellen? Kies alle juiste antwoorden.',
          options: [
            'Het is een programma om meldingen van gebruikers in te zetten',
            'Het is een verzameling goede werkwijzen voor IT-beheer',
            'Het is een wet waar helpdesks zich aan moeten houden',
            'Het begon in de jaren tachtig bij de Britse overheid',
          ],
          answers: [
            'Het is een verzameling goede werkwijzen voor IT-beheer',
            'Het begon in de jaren tachtig bij de Britse overheid',
          ],
          why: 'Het beschrijft hoe andere organisaties storingen, oorzaken en wijzigingen aanpakken. Je kiest daaruit wat bij je past. Een helpdeskprogramma kan ITIL-woorden gebruiken, maar het programma zelf is geen ITIL. En niemand verplicht je ertoe.',
        },
        {
          kind: 'match',
          q: 'Het programma dat een productielijn aanstuurt, loopt elke maandag vast. IT doet deze week drie dingen. ITIL, een verzameling werkwijzen voor IT-beheer, geeft elk soort werk een eigen naam. Welk werk hoort bij welke naam?',
          pairs: [
            [
              'Incident',
              'Maandag start IT het programma opnieuw, zodat de lijn weer loopt',
            ],
            [
              'Probleem',
              'Dinsdag zoekt IT in de logboeken waarom het steeds op maandag misgaat',
            ],
            [
              'Wijziging',
              'Vrijdag krijgt de server meer geheugen, na overleg met de ploeg',
            ],
          ],
          why: 'Opnieuw starten helpt de lijn vandaag, maar volgende maandag gaat het weer mis. In de logboeken zoekt IT waardoor het komt. En meer geheugen past iets aan, dus dat plan je eerst. Je houdt ze uit elkaar omdat ze een ander doel hebben. Wie alles op één hoop gooit, komt niet aan de oorzaak toe.',
        },
      ],
      situation: {
        scene: 'Je doet een Lean-traject bij een fabrikant van kozijnen. De ploegleiders klagen dat “IT nooit iets oplost”. De servicedesk laat zien dat 95% van de meldingen binnen een dag gesloten is. Beide kanten hebben gelijk, denk jij.',
        ask: 'Hoe leg je uit wat er aan de hand is, en wat stel je voor?',
        model: '“Jullie hebben allebei gelijk. De servicedesk lost incidenten snel op: de storing is weg, de melding gaat dicht. Maar dezelfde storingen komen terug, en niemand zoekt waarom. Dat heet in IT probleembeheer. Mijn voorstel: we pakken elke maand de vijf meldingen die het vaakst terugkomen en zoeken met IT en de vloer samen de oorzaak, net als bij een stilstandanalyse.”',
        rubric: [
          'Erkent dat beide kanten gelijk hebben',
          'Legt het verschil tussen incident en probleem uit in gewone woorden',
          'Stelt een concrete, gezamenlijke aanpak voor',
        ],
        pushback: {
          lines: [
            '“Wij hebben geen tijd voor oorzaakanalyses, we hebben het al druk met de meldingen.” (servicedesk)',
            '“Waarom zouden wij daar tijd in steken? Dat is toch werk van IT?” (ploegleider)',
          ],
          model: 'Tegen de servicedesk: “Juist daarom. Als we die vijf oorzaken oplossen, komen er minder meldingen.” Tegen de ploegleider: “Jullie zien wat er gebeurt vlak voor de storing. Zonder dat zoekt IT in het donker. Een half uur per maand.”',
          rubric: [
            'Laat de servicedesk zien dat het werk scheelt',
            'Geeft de ploegleider een duidelijke rol en een kleine tijdsinvestering',
            'Houdt het gezamenlijk',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een incident, een probleem en een wijziging, met een voorbeeld uit een fabriek.',
      terms: [
        {
          term: 'ITIL',
          def: 'Bekendste verzameling goede praktijken voor IT-servicemanagement. ITIL 4 is van 2019, ITIL 5 van 2026.',
        },
        {
          term: 'Incident',
          def: 'Onverwachte onderbreking van een dienst, of een dienst die slechter werkt dan zou moeten. Doel: snel weer werken.',
        },
        {
          term: 'Probleem',
          def: 'In ITIL: de oorzaak of mogelijke oorzaak van een of meer incidenten; doel: voorkomen dat het terugkomt. In gewone taal ook: iets wat misgaat.',
        },
        {
          term: 'Wijziging',
          def: 'Het toevoegen, aanpassen of weghalen van iets dat invloed kan hebben op een dienst.',
        },
        {
          term: 'Servicedesk',
          def: 'Centraal meldpunt waar gebruikers storingen en vragen melden.',
        },
      ],
    },
    {
      id: 'pm.devops.sla',
      gist: 'Een SLA legt respons- en oplostijd per prioriteit vast, en beschikbaarheid in procenten: 99,9% over een maand is bijna drie kwartier storing.',
      title: 'SLA’s, prioriteiten en beschikbaarheid',
      pre: [
        {
          q: 'Een leverancier belooft dat het systeem van een fabriek 99,8% van de tijd werkt. De fabriek draait dag en nacht. Hoeveel uur mag het systeem dan ongeveer uitvallen in een maand van 30 dagen?',
          options: [
            'Ongeveer 14 minuten',
            'Ongeveer 1,4 uur',
            'Ongeveer 14 uur',
            'Ongeveer 2,9 uur',
          ],
          answer: 'Ongeveer 1,4 uur',
          why: '30 dagen × 24 uur = 720 uur. Daarvan mag 0,2% uitvallen: 0,002 × 720 = 1,44 uur. Dat lijkt weinig, maar valt het midden in een grote order, dan staat de lijn wel bijna anderhalf uur stil. Reken een percentage dus om naar uren.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'Wat een SLA vastlegt',
          teach: [
            'Een SLA (service level agreement) is een afspraak tussen een leverancier en een klant over hoe goed een dienst moet zijn. Bijvoorbeeld: hoe snel er gereageerd wordt op een storing, hoe snel die opgelost is, en hoeveel het systeem beschikbaar moet zijn.\n\nDe leverancier kan een externe partij zijn, maar ook de eigen IT-afdeling. Een afspraak tussen interne afdelingen heet dan vaak een OLA (operational level agreement).',
            'Twee tijden worden vaak verward. De responstijd (response time): hoe snel na de melding iemand begint. De oplostijd (resolution time): hoe snel de storing echt verholpen is.\n\nEen SLA met “reactie binnen 15 minuten” zegt dus niets over wanneer de lijn weer draait. Lees altijd welke tijd er bedoeld is, en of het om werkuren of om alle uren gaat. Een nachtploeg heeft niets aan “binnen 4 werkuren”.',
          ],
          why: [
            'Zonder afspraak op papier weet niemand wat een goede dienst is. Een SLA maakt het meetbaar: hoe snel, hoe lang en hoe vaak beschikbaar.',
            'Een snelle reactie betekent alleen dat iemand begint. Wanneer het echt verholpen is, zegt een andere tijd, en die moet je apart lezen.',
          ],
          simpler: [
            'Denk aan een huurder en een verhuurder die op papier zetten hoe snel de verhuurder reageert bij een kapotte verwarmingsketel. Dan weet iedereen wat redelijk is.',
            'Denk aan een ambulance die snel ter plaatse is, terwijl het herstel in het ziekenhuis nog lang duurt. Snel komen en echt genezen zijn andere dingen.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'priority',
          model: { id: 'pm.devops.sla.priority', after: 0 },
          title: 'Prioriteit uit impact en urgentie',
          teach: [
            'Hoe snel er gereageerd wordt, hangt af van de prioriteit. Die bepaal je vaak met een prioriteitsmatrix (priority matrix): impact, hoeveel mensen of lijnen geraakt worden, keer urgentie, hoe snel het schade doet.\n\nEen stilstaande lijn met een spoedorder: hoge impact, hoge urgentie, prioriteit 1. Eén kantoorprinter die niet werkt terwijl er nog drie zijn: lage impact, lage urgentie, prioriteit 4. Is het ene hoog en het andere laag, dan wordt het 2 of 3. Spreek vooraf af welke van de twee.',
          ],
          why: [
            'Niet elke storing kost evenveel. Door impact en urgentie te combineren krijgt wat de meeste schade doet de snelste reactie.',
          ],
          simpler: [
            'Denk aan de spoedeisende hulp: iemand met een gebroken been gaat voor iemand met een splinter. De volgorde hangt af van hoeveel schade en hoe snel, niet van wie bovenaan op de lijst staat.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'avail',
          title: 'Beschikbaarheid in uren',
          teach: [
            'Beschikbaarheid (availability) is het deel van de tijd dat een dienst werkt. 99,9% klinkt bijna perfect, maar op een maand van 30 dagen, 720 uur, is 0,1% bijna drie kwartier storing. 99,5% is 3,6 uur.\n\nLet op hoe de leverancier meet: over een maand of een jaar, en telt gepland onderhoud mee? In een fabriek die continu draait, telt elk uur.',
          ],
          why: [
            'Een percentage klinkt klein, maar vermenigvuldigd met de uren van de periode geeft het de echte storingstijd. Wat de leverancier meetelt, bepaalt wat jij daarvan merkt.',
          ],
          simpler: [
            'Denk aan een tankstation dat in de nacht gesloten is. Het noemt zichzelf bijna altijd open, maar wie in de nacht moet tanken heeft er niets aan. Het gaat om wanneer je het nodig hebt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een voedingsmiddelenfabriek draait 24 uur per dag, 7 dagen per week. Het MES staat in de cloud bij een leverancier. Jij leest de SLA na.\n\nBeschikbaarheid: 99,5% per maand. Op 30 dagen × 24 uur = 720 uur mag het 0,005 × 720 = 3,6 uur uitvallen.\nRespons op prioriteit 1: binnen 30 minuten, maar alleen op werkdagen tussen 8:00 en 17:00.\nOplostijd: niet vastgelegd.\nGepland onderhoud: telt niet mee als uitval.\n\nWat dit betekent: een storing om 02:00 op zaterdag krijgt pas maandag om 8:00 een reactie, 54 uur later. Jij adviseert: respons 24/7 voor prioriteit 1, en een maximale oplostijd.',
          },
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'melon',
          title: 'De watermeloen-SLA',
          teach: [
            'Een bekende valkuil is de watermeloen-SLA: groen aan de buitenkant, rood vanbinnen. Alle cijfers halen de afspraak, maar de gebruikers zijn ontevreden, omdat de SLA het verkeerde meet. Bijvoorbeeld: elke melding binnen een dag dicht, maar dezelfde storing komt steeds terug.\n\nEen scherpe vraag bij een nieuwe SLA: “Meet dit wat de vloer echt merkt, of wat makkelijk te meten is?”',
          ],
          why: [
            'Een cijfer dat makkelijk te meten is, zegt niet altijd iets over wat gebruikers ervaren. Een SLA kan dus groen zijn terwijl het werk stilvalt.',
          ],
          simpler: [
            'Denk aan een schoonmaakrooster dat elke dag is afgevinkt, terwijl het kantoor er rommelig bij ligt. Het lijstje klopt, de ruimte niet. Het rooster meet het afvinken, niet de netheid.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort van een plantmanager: “Volgens het rapport halen ze de SLA elke maand. Waarom staat mijn lijn dan steeds stil?”',
      recall: [
        {
          q: 'Een leverancier belooft dat een systeem 99,7% van de tijd werkt, gemeten over een kwartaal van 90 dagen. De fabriek draait dag en nacht. Hoeveel uur mag het systeem in dat kwartaal ongeveer uitvallen?',
          options: [
            'Ongeveer 2,2 uur',
            'Ongeveer 4,3 uur',
            'Ongeveer 6,5 uur',
            'Ongeveer 64,8 uur',
          ],
          answer: 'Ongeveer 6,5 uur',
          hint: 'Reken eerst uit hoeveel uren de periode heeft.',
          why: '90 dagen × 24 uur = 2.160 uur. Daarvan mag 0,3% uitvallen: 0,003 × 2.160 = 6,48 uur. Dat mag ook op één dag vallen. Meet je per maand in plaats van per kwartaal, dan mag er per keer minder.',
        },
        {
          q: 'Een leverancier belooft een responstijd van 15 minuten. Je programma valt uit. Een kwartier later belt er iemand, maar het duurt nog zes uur voordat alles weer werkt. Heeft de leverancier zijn belofte gehouden?',
          hint: 'Wat was er precies beloofd, en wat gebeurde er binnen 15 minuten?',
          options: [
            'Ja, want de responstijd gaat over wanneer iemand begint',
            'Ja, want zes uur is voor een storing een normale tijd',
            'Nee, want na 15 minuten had het programma moeten werken',
            'Nee, want responstijd telt pas als de storing voorbij is',
          ],
          answer: 'Ja, want de responstijd gaat over wanneer iemand begint',
          why: 'Respons betekent alleen dat iemand ermee begint. Hoelang het herstel mag duren, is de oplostijd, en daar is hier niets over beloofd. Voor jou telt vooral die tweede. Vraag dus bij een contract naar beide.',
        },
        {
          q: 'Op een kantoor met 200 mensen valt één laptop uit. De eigenaar moet er over een half uur mee presenteren bij een klant. IT weegt impact (hoeveel mensen het raakt) en urgentie (hoeveel haast het heeft). Beide hoog is prioriteit 1, beide laag is 4. Welke prioriteit past hier?',
          options: [
            'Prioriteit 1: bij veel haast telt de impact niet mee',
            'Prioriteit 1: een klant die wacht, maakt de impact hoog',
            'Prioriteit 2 of 3: de urgentie is hoog, de impact laag',
            'Prioriteit 4: bij één gebruiker telt de haast niet mee',
          ],
          answer: 'Prioriteit 2 of 3: de urgentie is hoog, de impact laag',
          why: 'De prioriteitsmatrix kijkt naar twee dingen. De impact is laag: één persoon. De urgentie is hoog: een half uur. Dan zit je ertussenin. Kijk je alleen naar haast, dan gaat de laptop voor een productielijn die stilvalt. Kijk je alleen naar het aantal mensen, dan komt de hulp te laat.',
        },
        {
          q: 'In het contract met een IT-leverancier staan afspraken, en het maandrapport laat zien dat ze allemaal gehaald zijn: alles groen. Toch klagen de mensen op de werkvloer elke week. Wat is hier aan de hand?',
          hint: 'Hoe kan een afspraak gehaald zijn terwijl de gebruiker er niets aan heeft?',
          options: [
            'De mensen op de werkvloer verwachten te veel van IT',
            'De leverancier heeft de cijfers in het rapport vervalst',
            'De afspraken in het contract zijn te streng voor de leverancier',
            'Het contract meet dingen waar de werkvloer niets aan heeft',
          ],
          answer: 'Het contract meet dingen waar de werkvloer niets aan heeft',
          why: 'Misschien meet het contract of de telefoon snel wordt opgenomen, terwijl de lijn uren stilstaat. Dit heet een watermeloen-SLA: groen van buiten, rood van binnen. Vraag de werkvloer wat telt, en meet dat.',
        },
        {
          kind: 'match',
          q: 'Een fabriek laat haar computers beheren door een leverancier. In de afspraken staan vier begrippen. Wat betekenen ze?',
          pairs: [
            [
              'SLA',
              'De afspraak met een leverancier over hoe goed zijn dienst is',
            ],
            [
              'OLA',
              'De afspraak daarover tussen twee afdelingen van één bedrijf',
            ],
            [
              'Responstijd',
              'De tijd tot iemand met je melding begint',
            ],
            [
              'Oplostijd',
              'De tijd tot de storing voorbij is',
            ],
          ],
          why: 'Belooft de leverancier herstel in vier uur, dan moet je eigen netwerkafdeling ook op tijd meewerken. Daar is de tweede afspraak voor. En let op de twee tijden: snel beginnen is nog niet snel klaar.',
        },
        {
          kind: 'all',
          q: 'Een leverancier belooft dat een systeem 99,9% van de tijd werkt. Je wilt weten hoeveel stilstand je echt kunt verwachten. Wat vraag je na? Kies alle juiste antwoorden.',
          options: [
            'Hoeveel andere klanten hetzelfde systeem gebruiken',
            'Of het gemeten wordt per maand of per jaar',
            'Hoe het percentage in de reclame van de leverancier staat',
            'Of stilstand voor gepland onderhoud ook meetelt',
          ],
          answers: [
            'Of het gemeten wordt per maand of per jaar',
            'Of stilstand voor gepland onderhoud ook meetelt',
          ],
          why: '99,9% per jaar is bijna negen uur, en die mogen op één dag vallen. Per maand is het hooguit drie kwartier. En telt onderhoud niet mee, dan kan het systeem elke zondag plat liggen terwijl het cijfer klopt.',
        },
      ],
      situation: {
        scene: 'Een fabrikant van verpakkingsfolie gaat een nieuw cloud-MES afnemen. De inkoper is tevreden met de SLA: “99,5% beschikbaarheid en reactie binnen 30 minuten, beter dan het oude systeem.” De fabriek draait in drie ploegen, ook in het weekend. Jij krijgt het contract ter review.',
        ask: 'Wat zeg je tegen de inkoper?',
        model: '“De cijfers zien er goed uit, maar drie dingen wil ik scherp hebben. Eén: die 30 minuten gelden alleen op werkdagen, en wij draaien ook ’s nachts en in het weekend. Twee: er staat geen oplostijd in, dus reageren kan snel terwijl de lijn uren stilstaat. Drie: 99,5% is 3,6 uur per maand, en gepland onderhoud telt niet mee. Ik zou vragen om 24/7 respons voor prioriteit 1 en een maximale oplostijd.”',
        rubric: [
          'Waardeert wat al goed is',
          'Benoemt werkuren, oplostijd en wat 99,5% in uren betekent',
          'Doet concrete voorstellen voor de onderhandeling',
        ],
        pushback: {
          lines: [
            '“24/7 respons kost 30% meer per jaar. Dat krijg ik nooit door.” (inkoper)',
            '“Het oude systeem had niet eens een SLA, dit is al vooruitgang.”',
          ],
          model: '“Dat het beter is dan niets, klopt. Laten we de meerprijs naast één nacht stilstand leggen: als die duurder is dan het verschil per jaar, is het een makkelijk besluit. En misschien is 24/7 alleen voor prioriteit 1 genoeg, dat scheelt in prijs.”',
          rubric: [
            'Erkent de vooruitgang',
            'Zet de meerprijs af tegen de kosten van stilstand',
            'Biedt een goedkopere tussenvorm',
          ],
        },
      },
      sayIt: 'Reken in 60 seconden voor wat 99,5% beschikbaarheid betekent in uren per maand, en noem twee dingen die je verder in een SLA controleert.',
      terms: [
        {
          term: 'SLA',
          def: 'Service level agreement: afspraak over hoe goed een dienst moet zijn, zoals responstijd, oplostijd en beschikbaarheid.',
        },
        {
          term: 'Responstijd',
          def: 'Hoe snel na een melding iemand begint met de storing.',
        },
        {
          term: 'Oplostijd',
          def: 'Hoe snel een storing echt verholpen is.',
        },
        {
          term: 'Prioriteitsmatrix',
          def: 'Tabel die de prioriteit van een incident bepaalt uit impact (hoeveel geraakt) en urgentie (hoe snel schade).',
        },
        {
          term: 'Beschikbaarheid',
          def: 'Het deel van de tijd dat een dienst werkt, meestal als percentage per maand of jaar.',
        },
        {
          term: 'Watermeloen-SLA',
          def: 'SLA waarvan alle cijfers groen zijn terwijl gebruikers ontevreden zijn, omdat het verkeerde wordt gemeten.',
        },
      ],
    },
    {
      id: 'pm.devops.postmortem',
      gist: 'Een post-mortem is schuldvrij: je zoekt wat in het systeem de fout mogelijk maakte, met een tijdlijn en acties met eigenaar en datum.',
      title: 'De post-mortem: leren van een storing zonder schuldige',
      pre: [
        {
          q: 'Een systeem lag vier uur plat. De directeur komt binnen en vraagt: “Wie heeft dit gedaan?” Zo gaat het na elke storing. Wat is daarvan het gevolg?',
          options: [
            'Degene die het deed leert ervan, en dan is het opgelost',
            'Mensen letten beter op, zodat er minder storingen komen',
            'Mensen verzwijgen hun fouten, en de oorzaak blijft bestaan',
            'Er verandert weinig, want storingen heeft ieder bedrijf',
          ],
          answer: 'Mensen verzwijgen hun fouten, en de oorzaak blijft bestaan',
          why: 'Een medewerker die zag dat het scherm onduidelijk was, zegt dat nu niet meer. Dan blijft het scherm onduidelijk en trapt de volgende erin. Vraag liever: “Hoe kon dit gebeuren?” Dan hoor je wat er beter moet.',
        },
      ],
      parts: [
        {
          id: 'pm',
          title: 'Wat een post-mortem is',
          teach: [
            'Een post-mortem (ook incidentreview) is een gestructureerde bespreking na een grote storing. Het doel: begrijpen wat er gebeurde, waarom, en wat er verandert zodat het niet terugkomt. Het resultaat is een kort document met een tijdlijn, oorzaken en acties met een eigenaar.\n\nGoogle maakte de aanpak breed bekend in het boek Site Reliability Engineering (2016), met een hoofdstuk over een postmortemcultuur.',
          ],
          why: [
            'Zonder gestructureerde terugblik blijven dezelfde storingen terugkomen. Een kort document met tijdlijn, oorzaken en acties maakt het leren zichtbaar.',
          ],
          simpler: [
            'Denk aan het onderzoek na een vliegtuigincident: de zwarte doos wordt uitgelezen om te leren wat er gebeurde, niet om iemand te straffen. Het resultaat is een verslag waaruit anderen kunnen leren.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'blameless',
          title: 'Schuldvrij betekent geen straf',
          teach: [
            'De kern is dat de bespreking schuldvrij (blameless) is: je zoekt naar wat in het systeem de fout mogelijk maakte, niet naar wie hem maakte. Iemand die de verkeerde knop indrukte, deed dat omdat de knop daar zat, de procedure onduidelijk was of het druk was.\n\nDat is niet hetzelfde als geen verantwoordelijkheid. Wie bewust regels overtreedt, wordt daarop aangesproken. Maar een gewone vergissing is informatie, geen schuld.',
          ],
          why: [
            'Wie straf verwacht, meldt minder en vertelt minder. Wie de omstandigheden onderzoekt, hoort wat er echt gebeurde en kan het systeem verbeteren.',
          ],
          simpler: [
            'Denk aan een trap waarop mensen steeds uitglijden. Je vraagt waarom de trap glad is en niet waarom iemand niet beter oplette. Zo wordt de trap veilig voor iedereen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'timeline',
          title: 'Tijdlijn en 5 keer waarom',
          teach: [
            'Een tijdlijn is de ruggengraat: minuut voor minuut wat er gebeurde, wat mensen zagen en wat ze deden. Daarna zoek je oorzaken, bijvoorbeeld met 5 keer waarom (5 Whys): steeds opnieuw “waarom?” vragen tot je bij iets komt dat je kunt veranderen. Taiichi Ohno maakte die methode bekend bij Toyota.\n\nPas op: bij complexe storingen zijn er vaak meerdere bijdragende oorzaken, niet één wortel.',
          ],
          why: [
            'Een minuut-voor-minuut tijdlijn laat feiten zien in plaats van herinneringen. Met herhaald waarom vragen kom je van het symptoom bij een oorzaak die je kunt veranderen.',
          ],
          simpler: [
            'Denk aan een stapel dozen in een magazijn die omviel. Je kijkt stap voor stap terug wat er gebeurde en vraagt bij elke stap waarom. Zo kom je bij de reden die je kunt aanpassen.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een fabrikant van frisdrank lag het MES (MES: het systeem dat orders en productie op de vloer bijhoudt) op zaterdagochtend urenlang stil. Je begeleidt de post-mortem.\n\nTijdlijn: 05:50 een geplande update van het certificaat van de server. 06:00 de ochtendploeg kan niet inloggen. 06:20 de storingsdienst wordt gebeld. 07:40 de oorzaak gevonden. 09:00 alles werkt weer.\n\nWaarom 1: waarom kon niemand inloggen? Het nieuwe certificaat werd niet herkend door de scanners op de lijn. Waarom 2: waarom werd het niet herkend? De scanners hadden een oude lijst met vertrouwde certificaten.',
            ask: 'Ga verder met waarom 3 en 4, noem een workaround en twee acties met eigenaar.',
            reveal: 'Waarom 3: waarom was die lijst oud? De scanners vallen onder OT en zijn nooit meegenomen in de IT-updates. Waarom 4: waarom niet? Er is geen overzicht van welke apparaten van welke certificaten afhangen, en IT en OT plannen hun wijzigingen apart. Workaround: bij een certificaatwissel eerst de lijst op de scanners bijwerken. Acties: OT-beheerder maakt binnen een maand een overzicht van de afhankelijkheden; IT-manager zet OT voortaan in het wijzigingsoverleg. Geen schuldige: de beheerder die om 05:50 de update deed, volgde de procedure.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'known',
          title: 'Workaround en bekende fout',
          teach: [
            'Twee ITIL-woorden helpen. Een workaround: een tijdelijke manier om verder te werken terwijl de echte oorzaak nog niet is opgelost, bijvoorbeeld de koppeling elke ochtend handmatig herstarten.\n\nEen bekende fout (known error): een probleem waarvan de oorzaak bekend is, maar dat nog niet is opgelost. Die leg je vast met de workaround erbij, zodat de servicedesk bij de volgende melding meteen weet wat te doen.',
          ],
          why: [
            'Een oorzaak oplossen kost tijd, en intussen moet het werk doorgaan. Een vastgelegde workaround zorgt dat de servicedesk bij elke melding hetzelfde antwoord geeft.',
          ],
          simpler: [
            'Denk aan een wiebelende tafel met een opgevouwen kartonnetje onder de poot. Het houdt de tafel stabiel tot de poot gerepareerd wordt. Het kartonnetje is de tijdelijke oplossing, de kapotte poot de bekende fout.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'debate',
          title: 'Drempel en opvolging',
          teach: [
            'Waar experts over discussiëren: hoeveel post-mortems doe je? Bij elke storing kost het te veel tijd; alleen bij de grootste mis je patronen. Veel teams spreken een drempel af, bijvoorbeeld bij prioriteit 1 of bij elke storing die een lijn langer dan een uur stillegt.\n\nHet zwakste punt is meestal de opvolging: acties zonder eigenaar en datum. Een scherpe vraag: “Welke acties uit de vorige post-mortem zijn af?”',
          ],
          why: [
            'Een review bij elke storing kost te veel tijd, bij alleen de grootste mis je patronen. Een goede analyse verandert pas iets als de acties echt worden uitgevoerd.',
          ],
          simpler: [
            'Denk aan het opruimen van de koelkast: elke dag kost te veel tijd, nooit opruimen is te weinig, dus je spreekt een vaste ronde af. Het echte werk is wat je daarna weggooit en aanvult.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort na een storing: “Jan heeft die update gedaan, dus Jan heeft het verpest.” En een week later: “Jan meldt niks meer.”',
      recall: [
        {
          q: 'Een systeem viel uit doordat de schijf vol was. Een week eerder was er al een waarschuwing gemaild, naar een postvak dat niemand leest. De schijf is nu groter. Een collega zegt: “Oorzaak gevonden, klaar.” Wat antwoord je?',
          options: [
            '“Nog niet: regel ook dat iemand die waarschuwingen ziet.”',
            '“Nog niet: de eerste oorzaak die je vindt, is zelden de echte.”',
            '“Eens: de schijf was de oorzaak, en die is nu groot genoeg.”',
            '“Eens: van een mail die niemand leest, valt geen systeem uit.”',
          ],
          answer: '“Nog niet: regel ook dat iemand die waarschuwingen ziet.”',
          hint: 'Kijk wat elk van de twee bevindingen zou veranderen als je er iets mee doet.',
          why: 'De volle schijf legde het systeem plat, maar met een gelezen mail was het niet zover gekomen. Laat je dat zitten, dan mist het team ook de volgende waarschuwing, over iets heel anders. Een grote storing heeft vaak meer dan één oorzaak.',
        },
        {
          q: 'Een medewerker klikte op een verkeerde knop en een systeem viel uit. Het team bespreekt dat zonder schuldige (blameless). Welke vraag past daarbij?',
          hint: 'Bedenk wat mensen je zouden vertellen als ze voor hun baan vreesden.',
          options: [
            '“Hoe zorgen we dat deze medewerker voortaan beter oplet?”',
            '“Waardoor kon iemand die knop met een andere verwarren?”',
            '“Hoe houden we de naam van de medewerker uit het verslag?”',
            '“Wat kan de leverancier van het systeem hieraan betalen?”',
          ],
          answer: '“Waardoor kon iemand die knop met een andere verwarren?”',
          why: 'Morgen zit er iemand anders achter die knop. Lijken twee knoppen op elkaar, dan gebeurt het weer. Je zoekt dus wat de vergissing mogelijk maakte. Dat betekent niet dat alles mag: wie bewust een regel overtreedt, spreek je wel aan.',
        },
        {
          q: 'Een programma loopt vast bij hele lange orders. De oorzaak is gevonden, maar het herstel komt pas over twee maanden. De helpdesk legt dit vast als known error (bekende fout). Wat heeft hij daaraan?',
          options: [
            'Hij kan zien welke gebruiker de fout heeft gemaakt',
            'Hij hoeft de fout niet meer te laten herstellen',
            'Hij kan de gebruikers vragen om niet meer te bellen',
            'Hij weet bij een melding meteen wat het is en wat helpt',
          ],
          answer: 'Hij weet bij een melding meteen wat het is en wat helpt',
          why: 'Belt er iemand, dan ziet de helpdesk meteen: splits de order in tweeën. Niemand hoeft opnieuw te zoeken. Zo’n tijdelijke omweg heet een workaround. Komt het herstel, dan haal je de fout van de lijst.',
        },
        {
          q: 'Na elke grote storing bespreekt een bedrijf wat er misging en schrijft het verbeteringen op. Toch komen dezelfde storingen terug. Waar gaat het waarschijnlijk mis?',
          hint: 'Vraag bij elke optie wat het team kwijt is als die klopt.',
          options: [
            'Er doen te veel mensen mee aan het gesprek',
            'Niemand voert de verbeteringen uit die op papier staan',
            'Het verslag van wat er misging is niet uitgebreid genoeg',
            'De bespreking duurt te kort om de oorzaak van storingen te vinden',
          ],
          answer: 'Niemand voert de verbeteringen uit die op papier staan',
          why: 'Een goed gesprek voelt als klaar, maar er verandert pas iets als iemand het doet. Zet bij elke verbetering een naam en een datum, en begin het volgende gesprek met de vraag wat er van de vorige lijst af is.',
        },
        {
          kind: 'all',
          q: 'Een systeem lag een halve dag plat. Het team schrijft een verslag om ervan te leren, zonder een schuldige te zoeken. Wat hoort erin? Kies alle juiste antwoorden.',
          options: [
            'De naam van de medewerker die de fout maakte',
            'Wat er gebeurde, van minuut tot minuut',
            'Waardoor het kon gebeuren',
            'Welke leverancier van het systeem de schade moet betalen',
            'Wat er verbeterd wordt, door wie en wanneer',
          ],
          answers: [
            'Wat er gebeurde, van minuut tot minuut',
            'Waardoor het kon gebeuren',
            'Wat er verbeterd wordt, door wie en wanneer',
          ],
          why: 'Zo kan een collega die er niet bij was, volgen wat er gebeurde en waarom. En de afspraken zorgen dat het niet bij praten blijft. Een naam of een rekening maakt mensen voorzichtig met wat ze vertellen, en dan mis je de oorzaak.',
        },
        {
          kind: 'order',
          q: 'Een systeem lag een halve dag plat. Het team wil ervan leren (een post-mortem). Zet de stappen in de juiste volgorde.',
          items: [
            'Opschrijven wat er gebeurde, en hoe laat',
            'Uitzoeken waardoor dat kon gebeuren',
            'Afspreken wat er verbetert, wie dat doet en wanneer',
            'Een paar weken later kijken of het gedaan is',
          ],
          why: 'Zoek je oorzaken voordat de feiten vaststaan, dan gok je. Kies je verbeteringen voordat je de oorzaak kent, dan los je misschien het verkeerde op. En kijk je later niet terug, dan weet niemand of er iets van gekomen is.',
        },
      ],
      situation: {
        scene: 'Na een storing van vijf uur in de ERP-koppeling bij een fabrikant van tuinmeubelen wil de financieel directeur “een rapport met de naam van wie het fout deed”. De IT-beheerder die de wijziging uitvoerde, zit er met een rood hoofd bij. Jij begeleidt de bespreking.',
        ask: 'Hoe zet je de toon, en wat leg je de directeur uit?',
        model: '“Ik snap dat je wilt weten hoe dit kon. Daarom stel ik voor dat we een tijdlijn maken en steeds vragen waarom iets kon gebeuren. Als we alleen een naam opschrijven, vinden we niet waarom de procedure het toeliet, en gebeurt het volgende maand bij iemand anders. Het doel is: wat veranderen we, wie doet het, en wanneer.”',
        rubric: [
          'Erkent de behoefte van de directeur aan duidelijkheid',
          'Legt uit waarom een naam niet helpt',
          'Richt de bespreking op tijdlijn, oorzaken en acties',
        ],
        pushback: {
          lines: [
            '“Dus niemand is ergens verantwoordelijk voor? Zo werkt het in mijn afdeling niet.” (directeur)',
            '“Ik had het gewoon beter moeten controleren.” (IT-beheerder)',
          ],
          model: 'Tegen de directeur: “Er is wel verantwoordelijkheid: voor de acties die we nu afspreken, met naam en datum. Bewust regels breken is iets anders.” Tegen de beheerder: “Misschien, maar waarom kon één gemiste controle vijf uur stilstand geven? Dat willen we juist begrijpen.”',
          rubric: [
            'Maakt verantwoordelijkheid concreet via acties',
            'Onderscheidt een vergissing van bewust regels breken',
            'Haalt de beheerder uit de schuld zonder het te bagatelliseren',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een schuldvrije post-mortem is en waarom die meer oplevert dan een schuldige zoeken.',
      terms: [
        {
          term: 'Post-mortem',
          def: 'Gestructureerde bespreking na een grote storing, met tijdlijn, oorzaken en acties met eigenaar.',
        },
        {
          term: 'Schuldvrij',
          def: 'Zoeken naar wat in het systeem een fout mogelijk maakte, niet naar wie hem maakte (blameless).',
        },
        {
          term: '5 keer waarom',
          def: 'Steeds opnieuw “waarom?” vragen tot je bij een oorzaak komt die je kunt veranderen. Bekend van Toyota.',
        },
        {
          term: 'Workaround',
          def: 'Tijdelijke manier om verder te werken terwijl de echte oorzaak nog niet is opgelost.',
        },
        {
          term: 'Bekende fout',
          def: 'In ITIL: een probleem waarvan de oorzaak bekend is, maar dat nog niet is opgelost.',
        },
      ],
    },
    {
      id: 'pm.devops.leanops',
      gist: 'Er is geen bewijs dat een zware CAB het faalpercentage verlaagt, wel dat hij vertraagt; laat routinewijzigingen vooraf goedkeuren, en gebruik andon en A3.',
      title: 'Lean in IT-beheer: andon, A3 en wijzigingen zonder rem',
      pre: [
        {
          q: 'Bij een bedrijf moet elke wijziging in de software wachten op een wekelijks overleg van managers. Zij kennen de techniek niet. DORA onderzocht in 2019 wat zo’n overleg oplevert. Wat kwam eruit?',
          options: [
            'Er gaat duidelijk minder mis, maar het kost wel tijd',
            'Er gaat minder mis, en het scheelt ook tijd',
            'Het kost tijd, zonder bewijs dat er minder misgaat',
            'Het maakt niets uit, ook niet voor de snelheid',
          ],
          answer: 'Het kost tijd, zonder bewijs dat er minder misgaat',
          why: 'Iemand die de techniek niet kent, ziet een fout er ook niet uit. Intussen stapelen wijzigingen zich op tot één groot pakket, en dat gaat eerder mis. Beter: een collega leest mee en automatische tests kijken na iedere wijziging.',
        },
      ],
      parts: [
        {
          id: 'cab',
          title: 'De CAB en het onderzoek',
          teach: [
            'Veel bedrijven hebben een CAB (change advisory board): een overleg dat wijzigingen beoordeelt en goedkeurt voordat ze live gaan. Dat voelt veilig. Maar het State of DevOps-rapport van 2019 vond geen bewijs dat zo’n zware, externe goedkeuring het faalpercentage verlaagt. Wel dat het leveren trager maakt.\n\nDe verklaring: wie een week moet wachten, bundelt wijzigingen. Grote bundels zijn riskanter en moeilijker te herstellen.',
          ],
          why: [
            'Wie een week op goedkeuring moet wachten, spaart wijzigingen op tot een groot pakket. Een groot pakket is moeilijker te beoordelen en te herstellen dan een kleine wijziging.',
          ],
          simpler: [
            'Denk aan een ophaaldag voor afval die maar op een vaste dag komt. Je spaart tot de container overvol is, en dan is hij zwaar en lastig te hanteren. Kleiner en vaker is veiliger.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'enable',
          title: 'Standaard, normaal, spoed',
          teach: [
            'ITIL 4 geeft daar ruimte voor met change enablement: het mogelijk maken van wijzigingen met zo min mogelijk risico en vertraging. Er zijn drie soorten. Een standaardwijziging (standard change): laag risico, vooraf goedgekeurd, gaat zonder overleg. Een normale wijziging wordt beoordeeld. Een spoedwijziging gaat versneld.\n\nDe winst zit in meer wijzigingen standaard maken, met automatische tests en een snelle weg terug als vangnet.',
          ],
          why: [
            'Een wijziging met laag risico hoeft niet dezelfde controle als een riskante. Door soorten te onderscheiden gaat het routinewerk snel en blijft de aandacht bij wat gevaarlijk is.',
          ],
          simpler: [
            'Denk aan de vergunning voor een evenement. Een buurtbarbecue mag zonder papierwerk, een groot festival niet. Zo krijgt het kleine geen onnodig gedoe en het grote de aandacht die het verdient.',
          ],
          ask: [
            'r1',
            'r0',
          ],
        },
        {
          id: 'andon',
          model: { id: 'pm.devops.leanops.andon', after: 0 },
          title: 'Andon: de vlag voor problemen',
          teach: [
            'Hier komt Lean binnen. Andon is bij Toyota het signaal dat er een probleem is. Een operator trekt aan een koord of drukt op een knop: een lamp gaat branden, de teamleider komt, en als het niet binnen de cyclus is opgelost, stopt de lijn.\n\nIn IT is het equivalent een alarm uit monitoring dat het team direct laat stoppen en samen naar het probleem kijken. De voorwaarde is dezelfde als in de fabriek: weinig vals alarm, en iemand die echt komt.',
          ],
          why: [
            'Een signaal werkt alleen als mensen het vertrouwen. Bij veel vals alarm gaan ze het negeren, en bij een alarm waar niemand op reageert stoppen ze met melden.',
          ],
          simpler: [
            'Denk aan het fluitsignaal van een scheidsrechter bij voetbal. Zodra het klinkt, stopt het spel. Klinkt het vaak onterecht, dan luistert niemand meer. Dan heeft het signaal geen waarde.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'a3',
          title: 'A3: een probleem op één vel',
          teach: [
            'Een A3 is een probleemoplosrapport op één vel papier van A3-formaat, ontstaan bij Toyota. Van links naar rechts: achtergrond, huidige situatie, doel, oorzaakanalyse, maatregelen, plan en opvolging. Het dwingt tot kort en zichtbaar denken.\n\nEen A3 lijkt op een post-mortem, de schuldvrije terugblik na een grote storing. Het verschil: een A3 wordt vaak ook gebruikt voor terugkerende problemen zonder grote storing, en de eigenaar bespreekt het met de leidinggevende, die meedenkt als coach.',
          ],
          why: [
            'Wie alles op een vel moet krijgen, moet kiezen wat ertoe doet. Dat dwingt tot helder denken en maakt het gesprek erover makkelijk.',
          ],
          simpler: [
            'Denk aan een metrokaart op een groot vel. Alles wat je nodig hebt staat erop, en de details zijn weggelaten. Door het kleine formaat blijft alleen over wat ertoe doet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'debate',
          title: 'Moet de CAB helemaal weg?',
          teach: [
            'Waar experts over discussiëren: moet de CAB helemaal weg? Veel organisaties houden een CAB voor de echt riskante wijzigingen, en laten de rest door collega’s in het team beoordelen, met de pipeline als bewijs. Toezichthouders in bijvoorbeeld de farmacie vragen aantoonbare controle, niet per se een vergadering.\n\nEen scherpe vraag: “Welk deel van onze wijzigingen zou een standaardwijziging kunnen zijn, en wat moet er gebeuren om dat veilig te maken?”',
          ],
          why: [
            'Een deel van de wijzigingen is echt riskant en verdient bespreking. De rest kan door collega’s en de pipeline worden gecontroleerd. De vraag is welk deel je veilig standaard kunt maken.',
          ],
          simpler: [
            'Denk aan de snelle rij bij de douane voor reizigers die vooraf zijn gecontroleerd. De rest wordt ter plekke bekeken. Zo gaat het gewone verkeer vlot en blijft er tijd voor wie extra aandacht nodig heeft.',
          ],
          example: {
            kind: 'faded',
            text: 'Een producent van zuivel heeft een wekelijkse CAB voor IT en OT samen. Je verzamelt de cijfers over een kwartaal: 120 wijzigingen ingediend, alle 120 besproken, 117 goedgekeurd. Gemiddeld wachten ze 6 werkdagen op het overleg.\n\nJe deelt ze in. 80 zijn routine met laag risico: een nieuwe printer, een extra gebruiker, een rapport aanpassen. 30 zijn normale wijzigingen aan MES of ERP. 10 raken PLC’s of SCADA op de lijn.\n\nDe CAB besteedt per week ongeveer evenveel tijd aan een printer als aan een PLC-update.',
            ask: 'Wat stel je voor, en hoe maak je dat veilig?',
            reveal: 'De 80 routinewijzigingen worden standaardwijzigingen: vooraf goedgekeurd met een vaste procedure en een vaste weg terug, zonder overleg. Dat is twee derde van de wijzigingen. De 30 normale wijzigingen worden beoordeeld door een collega in het team, met de pipeline als bewijs. De CAB houdt de 10 OT-wijzigingen en heeft daar nu echt tijd voor. Elke maand kijk je naar het faalpercentage per soort; stijgt het bij de standaardwijzigingen, dan stel je de procedure bij, net als een A3-cyclus.',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort bij een CAB: “Het is gewoon een printer. Waarom moet ik daar een week voor wachten?”',
      recall: [
        {
          q: 'Een team past wekelijks de software van een vulmachine aan. In tien weken stond de lijn daarna twee keer stil. Het overleg vooraf kost telkens drie dagen. Het team vraagt: “Mag het voortaan zonder overleg?” Wat antwoord je?',
          options: [
            '“Ja, maar bundel het dan tot één wijziging per maand.”',
            '“Ja, als wij jullie werkwijze één keer hebben goedgekeurd.”',
            '“Nog niet. Bouw eerst een test en een snelle weg terug.”',
            '“Nee. Laat ook de leverancier in het overleg meekijken.”',
          ],
          answer: '“Nog niet. Bouw eerst een test en een snelle weg terug.”',
          hint: 'Waarmee verdient een wijziging het dat het overleg wordt overgeslagen?',
          why: 'Twee van de tien keer stilstand is geen klein risico, hoe goed het team het werk ook kent. Met een test en een snelle weg terug wordt het dat wel, en dan is één keer goedkeuren genoeg. ITIL noemt dat een standaardwijziging. Bundelen maakt een fout groter en lastiger te vinden.',
        },
        {
          q: 'Een helpdesk zet elke dag een paar nieuwe collega’s in het systeem. Dat gaat al jaren goed, maar toch moet elke keer een overleg toestemming geven. Wat is hier de beste oplossing volgens ITIL, een verzameling werkwijzen voor IT-beheer?',
          options: [
            'Het overleg vaker houden, zodat collega’s korter wachten',
            'Het als spoed behandelen, zodat het overleg achteraf kijkt',
            'De collega’s zelf een account laten maken in het systeem',
            'De werkwijze één keer goedkeuren, en daarna zonder overleg doen',
          ],
          answer: 'De werkwijze één keer goedkeuren, en daarna zonder overleg doen',
          why: 'Het risico is klein en bekend, dus een overleg voegt niets toe behalve wachttijd. Je beoordeelt één keer de werkwijze, niet iedere keer de uitvoering. Dat heet een standaardwijziging. Zo houdt het overleg tijd over voor wat wel riskant is.',
        },
        {
          q: 'Een IT-team krijgt 300 meldingen per dag, en bijna altijd is er niets aan de hand. Iemand bekijkt ze de hele dag. Toch werd gisteren een echte storing gemist. Wat helpt het meest om de volgende te zien?',
          options: [
            'Meldingen schrappen tot bijna iedere melding echt is',
            'Meldingen verdelen, zodat iedereen er dertig bekijkt',
            'Meldingen ’s avonds door een tweede persoon laten nalopen',
            'Meldingen sorteren op het systeem waar ze vandaan komen',
          ],
          answer: 'Meldingen schrappen tot bijna iedere melding echt is',
          why: 'Wie steeds vals alarm krijgt, gelooft het echte ook niet meer. Ook verdeeld blijft de storing dertig keer ruis met één echte ertussen. Verdelen past als de meldingen kloppen en er gewoon te veel werk is. Bij een andonkoord in de fabriek geldt hetzelfde: het moet iets betekenen, en er moet iemand komen.',
        },
        {
          q: 'Een kleine storing komt elke maand terug. Je teamleider wil er met jou over doorpraten en zegt: “Maak er een A3 van.” Wat leg je hem morgen voor?',
          hint: 'A3 is een papierformaat. Wat dwingt één vel je te doen?',
          options: [
            'Een tijdlijn van de laatste storing, met wie wat deed',
            'Een instructie met foto’s, voor wie de storing verhelpt',
            'Eén vel met de situatie, de oorzaak en de maatregelen',
            'Een grafiek van de storingen, van vaak naar zelden',
          ],
          answer: 'Eén vel met de situatie, de oorzaak en de maatregelen',
          why: 'Een A3 vertelt het hele verhaal op één vel, van de situatie tot het plan. Dat dwingt je om kort te zijn, en de teamleider kan zien waar je denkstap niet klopt. Een tijdlijn hoort bij de terugblik op een grote storing. De grafiek kan een onderdeel van je A3 zijn.',
        },
        {
          kind: 'all',
          q: 'In een bedrijf moet elke wijziging in de software langs een wekelijks overleg van managers. Wat kun je verwachten volgens DORA, een groot onderzoek onder softwareteams? Kies alle juiste antwoorden.',
          options: [
            'Er gaan aantoonbaar minder wijzigingen mis',
            'Teams sparen wijzigingen op tot een groot pakket',
            'Teams krijgen meer tijd voor kleine wijzigingen',
            'Een wijziging is later bij de gebruiker',
          ],
          answers: [
            'Teams sparen wijzigingen op tot een groot pakket',
            'Een wijziging is later bij de gebruiker',
          ],
          why: 'Moet je toch een week wachten, dan spaar je op en dien je tien wijzigingen tegelijk in. Dat pakket is moeilijker te beoordelen en te herstellen. Zo maakt een controle die veilig bedoeld is, het werk juist riskanter.',
        },
        {
          kind: 'match',
          q: 'Niet elke wijziging in een IT-systeem is even riskant. ITIL, een verzameling werkwijzen voor IT-beheer, kent daarom drie routes. Hoe verloopt elke route?',
          pairs: [
            [
              'Standaardwijziging',
              'De werkwijze is al goedgekeurd, dus je kunt meteen beginnen',
            ],
            [
              'Normale wijziging',
              'Iemand kijkt eerst naar het risico en geeft dan toestemming',
            ],
            [
              'Spoedwijziging',
              'Er is haast, dus het oordeel komt zo snel mogelijk',
            ],
          ],
          why: 'Zo krijgt een wijziging de aandacht die past bij het risico. Loopt alles via de middelste route, dan wacht klein werk onnodig. Gaat er te veel via de laatste, dan is er iets mis met de planning, want haast vergroot de kans op fouten.',
        },
      ],
      situation: {
        scene: 'De IT-directeur van een groep met vier fabrieken wil de CAB “strenger maken” na twee storingen door wijzigingen: voortaan moet elke wijziging met handtekening van twee managers. Hij vraagt jou om dat proces op te zetten.',
        ask: 'Wat zeg je, en wat stel je voor?',
        model: '“Ik snap dat je na twee storingen grip wilt. Mijn zorg: als elke wijziging langer moet wachten, gaan teams ze bundelen, en grote bundels gaan juist vaker mis. Onderzoek van DORA vond geen bewijs dat zware goedkeuring tot minder mislukte wijzigingen leidt. Laten we eerst met een post-mortem kijken waarom die twee wijzigingen misgingen. Daarna maken we routinewijzigingen standaard en geven we de riskante juist meer aandacht.”',
        rubric: [
          'Erkent de wens om grip te krijgen',
          'Legt het mechanisme van bundelen uit, met de DORA-bevinding',
          'Stelt eerst oorzaakanalyse en dan onderscheid naar risico voor',
        ],
        pushback: {
          lines: [
            '“De auditor wil zien dat wijzigingen gecontroleerd worden. Een handtekening is controle.”',
            '“Twee storingen in een maand. Ik kan de directie niet vertellen dat we minder gaan controleren.”',
          ],
          model: '“De auditor wil aantoonbare controle; een pipeline met tests en een collega-review is dat ook, en beter vastgelegd. En het is niet minder controle, maar controle op de goede plek: meer aandacht voor de riskante wijzigingen, minder voor printers. Ik maak een A3 met de twee storingen, dan heb je een verhaal voor de directie.”',
          rubric: [
            'Laat zien dat geautomatiseerde controle ook aantoonbaar is',
            'Herdefinieert het als controle op de goede plek',
            'Geeft de directeur iets concreets voor zijn directie',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een strengere CAB niet altijd minder storingen geeft, en wat je in plaats daarvan doet.',
      terms: [
        {
          term: 'CAB',
          def: 'Change advisory board: overleg dat wijzigingen beoordeelt en goedkeurt voordat ze live gaan.',
        },
        {
          term: 'Change enablement',
          def: 'ITIL-praktijk, sinds ITIL 4 onder deze naam: wijzigingen mogelijk maken met zo min mogelijk risico en vertraging.',
        },
        {
          term: 'Standaardwijziging',
          def: 'Wijziging met laag risico die vooraf is goedgekeurd en zonder overleg mag.',
        },
        {
          term: 'Andon',
          def: 'Toyota-systeem waarmee een operator een probleem meldt, zodat hulp komt en de lijn zo nodig stopt.',
        },
        {
          term: 'A3',
          def: 'Probleemoplosrapport op één vel A3-papier: achtergrond, huidige situatie, doel, oorzaken, maatregelen en opvolging.',
        },
      ],
    },
  ],
};

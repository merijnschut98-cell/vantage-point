// pm.agile (Nederlands): Agile en Scrum: het agile denken en het manifest, Scrum-rollen, events en artefacten, backlog en schatten, Kanban en flow.
export default {
  lessons: [
    {
      id: 'pm.agile.whyagile',
      gist: 'Agile werkt in korte rondes die elk iets werkends opleveren, zodat gebruikers vroeg reageren en het plan wordt bijgestuurd, niet pas aan het eind.',
      title: 'Wat agile is, en waarom het bestaat',
      pre: [
        {
          q: 'Een afdeling laat een app bouwen waarmee monteurs storingen doorgeven. Bij welke aanpak merkt de afdeling het eerst als de app niet past bij hun werk?',
          options: [
            'Eerst de wensen van alle monteurs uitvragen, en de app dan in één keer bouwen',
            'Elke maand een voortgangsverslag van IT lezen en daarop bijsturen',
            'De app af laten bouwen en hem vlak voor de livegang grondig laten testen',
            'Elke paar weken een klein werkend stuk, bijgestuurd op wat de gebruikers zeggen',
          ],
          answer: 'Elke paar weken een klein werkend stuk, bijgestuurd op wat de gebruikers zeggen',
          why: 'Dat is het kernidee van agile: kort cyclisch werken, met na elke ronde iets wat gebruikers echt kunnen proberen. Een wensenlijst of verslag laat niet zien hoe de app in het werk voldoet, en een test aan het eind komt laat.',
        },
      ],
      parts: [
        {
          id: 'waterfall',
          title: 'Waterval: alles vooraf',
          teach: [
            'De klassieke manier om software te bouwen heet de watervalaanpak: fases na elkaar, als water dat van trede naar trede valt. Eerst alle eisen op papier, dan ontwerpen, bouwen, testen en opleveren.\n\nDat werkt als je vooraf precies weet wat je wilt. Bij software weten gebruikers vaak pas wat ze willen als ze iets zien. Dan ontdek je na maanden dat je het verkeerde hebt gebouwd, en is veranderen duur.',
          ],
          why: [
            'Een plan vooraf klopt alleen als de eisen kloppen. Gebruikers weten pas wat ze willen als ze iets zien, dus fouten komen laat boven water. Dan is veranderen duur.',
          ],
          simpler: [
            'Denk aan het breien van een trui naar het patroon, zonder ooit te passen. Pas als de trui af is, trek je die aan en blijken de mouwen veel te lang. Dan moet bijna alles weer uit de draad.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'rounds',
          title: 'Korte rondes en feedback',
          teach: [
            'Agile is een verzamelnaam voor werkwijzen die dat anders doen. Je werkt in korte rondes van één tot vier weken, iteraties (iterations). Elke iteratie levert een klein stuk dat echt werkt.\n\nGebruikers proberen het, reageren, en het team past het plan aan. Die cyclus van maken, laten zien en bijsturen heet een feedbacklus. Hoe korter de lus, hoe minder werk je weggooit als je iets verkeerd begreep.',
          ],
          why: [
            'Elke ronde eindigt met iets wat gebruikers echt kunnen proberen. Daardoor komt een misverstand na weken aan het licht in plaats van na maanden, en gooi je weinig werk weg.',
          ],
          simpler: [
            'Denk aan een kok die de soep proeft terwijl die staat te pruttelen. Te zout? Dan gaat er water bij en kook je door. Proeven na het opdienen betekent dat de hele pan de gootsteen in gaat.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'manifesto',
          title: 'Het Agile Manifesto',
          teach: [
            'Het woord komt uit het Agile Manifesto: een korte tekst die zeventien softwareontwikkelaars in februari 2001 schreven, in Snowbird in de Verenigde Staten. Er staan vier waarden in:\n\nmensen en samenwerking boven processen en tools; werkende software boven uitgebreide documentatie; samenwerking met de klant boven contractonderhandelingen; inspelen op verandering boven het volgen van een plan.\n\nDe slotzin wordt vaak vergeten: de dingen rechts hebben ook waarde, maar de dingen links waarderen ze meer.',
          ],
          why: [
            'Als twee goede dingen botsen, moet het team toch kiezen. Het manifest zegt vooraf waarvoor: voor wat links staat, zonder rechts weg te gooien. Zo hoeft niet elke keuze opnieuw bevochten te worden.',
          ],
          simpler: [
            'Denk aan de huisregel dat samen eten voor tv kijken gaat. De tv is niet verboden. Maar als de avond krap wordt, weet iedereen meteen wat voorgaat en hoeft niemand erover te ruziën.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'lean',
          title: 'De link met Lean',
          teach: [
            'Voor jou als Lean-consultant voelt dit bekend. Een iteratie lijkt op de PDCA-cyclus (Plan-Do-Check-Act) van Deming: klein proberen, kijken wat het doet, bijsturen. En werkende software laten zien lijkt op naar de gemba gaan, de plek waar het werk gebeurt, in plaats van over het werk te praten.\n\nEen verschil: in de fabriek maak je duizend keer hetzelfde product. Een softwareteam maakt elke keer iets nieuws. Daarom leunt agile minder op standaardwerk en meer op snel leren.',
          ],
          why: [
            'Een iteratie en de PDCA-cyclus lopen op dezelfde manier: klein proberen, kijken wat het doet, bijsturen. Het verschil zit in het werk. Een fabriek maakt steeds hetzelfde product, een softwareteam elke keer iets nieuws.',
          ],
          simpler: [
            'Denk aan het navigatiesysteem in de auto. Het kijkt steeds waar je rijdt en past de route aan. Een papieren route volg je blind tot het eind. Op onbekende wegen bijsturen is de normale manier van rijden.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'plan',
          title: 'Agile is niet planloos',
          teach: [
            'Wat je in de praktijk hoort: “We doen agile, dus we hoeven niet te plannen.” Dat staat er niet. Agile teams plannen vaak, alleen in kleine stukken, en ze passen het plan aan als ze iets leren.\n\nEen scherpe vraag in een project: “Wanneer ziet de eerste gebruiker iets werken, en wat doen we met de reactie?” Is het antwoord “over zes maanden”, dan werkt het team in de praktijk als een waterval, wat het ook zegt.',
          ],
          why: [
            'Een plan in kleine stukken kijkt steeds mee met wat het team net geleerd heeft. Een groot plan vooraf laat die kennis onbenut, want niemand past het meer aan.',
          ],
          simpler: [
            'Denk aan het weerbericht. Niemand zegt: het weer is onvoorspelbaar, dus we maken geen verwachting. De verwachting wordt telkens bijgewerkt met nieuwe metingen. Zo hoort ook agile plannen te werken.',
          ],
          example: {
            kind: 'worked',
            text: 'Een metaalbedrijf wil een scherm waarop operators bij elke stilstand van lijn 3 een oorzaak kiezen. Twee manieren.\n\nWaterval: 3 maanden eisen verzamelen, 4 maanden bouwen, 1 maand testen. Na 8 maanden, zo’n 34 weken, zien de operators het voor het eerst. Ze vinden de lijst met 40 oorzaken te lang; aanpassen kost nog 2 maanden.\n\nAgile, met iteraties van 2 weken: na week 2 een simpel scherm met 8 oorzaken op één lijn. Operators zeggen meteen dat ze het met handschoenen aan willen bedienen, dus grotere knoppen in iteratie 2. In 34 weken passen 34 / 2 = 17 iteraties, dus 17 momenten om bij te sturen in plaats van één.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort op de vloer: “IT gaat het agile doen, dus over een jaar is er nog steeds niks af en is het wel steeds anders.”',
      recall: [
        {
          q: 'Een project duurt 33 weken. De eerste 6 weken gaan op aan inrichten, zonder iets dat gebruikers kunnen proberen. Daarna werkt het team in iteraties van 3 weken, elk met een werkend stuk. Hoeveel werkende stukken krijgen gebruikers te proberen?',
          options: [
            '27',
            '8',
            '9',
            '11',
          ],
          answer: '9',
          why: '33 − 6 = 27 weken aan iteraties, en 27 / 3 = 9. Elk van die 9, ook de eerste, is een kans om bij te sturen op wat gebruikers zeggen.',
        },
        {
          q: 'Welke waarde staat in het Agile Manifesto?',
          options: [
            'Een plan volgen boven inspelen op verandering',
            'Uitgebreide documentatie boven werkende software',
            'Werkende software boven uitgebreide documentatie',
            'Processen en tools boven mensen en samenwerking',
          ],
          answer: 'Werkende software boven uitgebreide documentatie',
          why: 'Het is een van de vier waarden. De andere drie draaien waarden om: het manifest zet steeds het linkerdeel voorop. Documentatie heeft volgens de slotzin ook waarde, maar werkende software weegt zwaarder. Het manifest ontstond in Snowbird, een skioord in Utah. Drie dagen in de bergen en dan vier waarden: dat haalt niet elke heidag.',
        },
        {
          lintOk: 'Niet te combineren met een vast budget is een gangbare verwarring tussen waterval en agile; de les noemt het late ontdekken.',
          q: 'Wat is het grootste risico van de watervalaanpak bij software?',
          options: [
            'Je merkt pas laat dat het het verkeerde is, als veranderen duur is',
            'Gebruikers zien te vroeg werkende stukken en hun commentaar remt het team af',
            'Er moet veel meer getest worden dan bij andere aanpakken, dus het is duurder',
            'Het is niet te combineren met een vast budget of een vaste einddatum',
          ],
          answer: 'Je merkt pas laat dat het het verkeerde is, als veranderen duur is',
          why: 'Gebruikers weten vaak pas wat ze willen als ze iets zien. In een waterval zien ze het pas aan het eind.',
        },
        {
          lintOk: '5S is een echt Lean-idee dat elke Lean-consultant kent, ook met een vaste herhaling; een korte leerlus is het niet.',
          q: 'Welk Lean-idee lijkt het meest op een agile iteratie?',
          options: [
            'Een 5S-audit: de werkplek sorteren en opruimen',
            'Takttijd: werken in het ritme van de vraag',
            'PDCA: klein proberen, kijken, bijsturen',
            'Een jaarbudget met een evaluatie per kwartaal',
          ],
          answer: 'PDCA: klein proberen, kijken, bijsturen',
          why: 'Allebei zijn het korte leerlussen: je test een idee in het echt en past aan op wat je ziet. Takttijd geeft ook een vast ritme, maar daar zit geen test in.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over agile en plannen kloppen? Vink alle juiste aan.',
          options: [
            'Agile betekent dat een plan niet meer nodig is',
            'Agile teams plannen vaak, in kleine stukken',
            'Een team dat gebruikers een half jaar niets laat zien, werkt in de praktijk als een waterval',
            'Het plan wordt aangepast als het team iets leert',
            'Een goede vraag is: wanneer ziet de eerste gebruiker iets werken?',
          ],
          answers: [
            'Agile teams plannen vaak, in kleine stukken',
            'Een team dat gebruikers een half jaar niets laat zien, werkt in de praktijk als een waterval',
            'Het plan wordt aangepast als het team iets leert',
            'Een goede vraag is: wanneer ziet de eerste gebruiker iets werken?',
          ],
          why: 'Agile plant wel, maar in kleine stukken die meebewegen met wat het team leert. Een lange tijd zonder iets werkends voor gebruikers is een waterval, hoe het team het ook noemt.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Zet de fases van een watervalproject in de volgorde waarin ze lopen.',
          items: [
            'Alle eisen op papier zetten',
            'Ontwerpen',
            'Bouwen',
            'Testen',
            'Opleveren',
          ],
          why: 'Waterval is fases na elkaar: eerst alle eisen, dan ontwerp, bouw, test en oplevering. Gebruikers zien pas aan het eind iets.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij een voedingsmiddelenfabrikant. Er komt een nieuw MES (Manufacturing Execution System, het systeem dat orders, productie en kwaliteit op de vloer bijhoudt). De IT-leverancier wil “agile” werken. De plantmanager zegt tegen jou: “Ik wil gewoon een vaste datum en een vast pakket. Wat is dat agile gedoe?”',
        ask: 'Hoe leg je het in twee minuten uit, zonder jargon?',
        model: '“Agile betekent dat ze in rondes van twee à drie weken werken en na elke ronde iets laten zien wat echt werkt. Jouw ploegleiders kunnen dan na een maand al zeggen: dit scherm klopt niet met hoe wij werken. Bij één grote oplevering hoor je dat pas na een jaar. Jij houdt een einddatum en een budget; wat er precies in zit, sturen we per ronde bij, met jouw mensen erbij.”',
        rubric: [
          'Legt korte rondes met iets werkends uit in gewone woorden',
          'Koppelt het aan zijn belang: vroeg horen wat niet klopt',
          'Laat zien dat datum en budget kunnen blijven bestaan',
        ],
        pushback: {
          lines: [
            '“Dus ze weten zelf nog niet wat ze gaan bouwen? Dat klinkt als een excuus om geen afspraken te maken.”',
            '“Vorige keer had IT ook rondes, en na een jaar werkte de helft nog niet.”',
          ],
          model: '“Terechte zorg. Ze weten het doel, alleen niet elk detail, en dat geven ze eerlijk toe. Spreek daarom af dat je elke ronde zelf ziet wat werkt op de vloer, niet op een slide. Werkt er na twee rondes niets wat jouw mensen kunnen gebruiken, dan is dat je signaal om in te grijpen.”',
          rubric: [
            'Erkent zijn wantrouwen zonder agile te verdedigen als geloof',
            'Maakt het controleerbaar: elke ronde iets werkends zien',
            'Geeft hem een concreet moment om in te grijpen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een productiemanager uit wat agile is, met één voorbeeld uit zijn fabriek.',
      terms: [
        {
          term: 'Agile',
          def: 'Verzamelnaam voor werkwijzen die in korte rondes werken, elke ronde iets werkends opleveren en het plan bijsturen op wat ze leren.',
        },
        {
          term: 'Watervalaanpak',
          def: 'Fases op volgorde: eerst alle eisen, dan ontwerpen, bouwen, testen en opleveren. Gebruikers zien pas aan het eind iets.',
        },
        {
          term: 'Iteratie',
          def: 'Een korte ronde van één tot vier weken die eindigt met een klein stuk dat echt werkt.',
        },
        {
          term: 'Agile Manifesto',
          def: 'Tekst uit 2001 van zeventien softwareontwikkelaars, met vier waarden en twaalf principes voor agile werken.',
        },
        {
          term: 'Feedbacklus',
          def: 'De cyclus van maken, laten zien aan gebruikers en bijsturen. Hoe korter, hoe minder werk je weggooit.',
        },
      ],
    },
    {
      id: 'pm.agile.principles',
      gist: 'Herken de twaalf principes in een project: werkende software is de maat voor voortgang, het tempo is duurzaam, en eenvoud gaat voor.',
      title: 'De twaalf principes in de praktijk',
      pre: [
        {
          q: 'Een softwareteam werkt al drie maanden elk weekend door om een datum te halen. Wat zegt een van de agile principes daarover?',
          options: [
            'Prima, zolang de datum gehaald wordt',
            'Overwerk hoort bij agile als een sprint in gevaar komt',
            'De klant bepaalt de werktijden',
            'Het team moet een tempo houden dat het onbeperkt kan volhouden',
          ],
          answer: 'Het team moet een tempo houden dat het onbeperkt kan volhouden',
          why: 'Principe 8 vraagt een duurzaam tempo. Wie maandenlang overwerkt, maakt meer fouten en raakt mensen kwijt.',
        },
      ],
      parts: [
        {
          id: 'deliver',
          title: 'Leveren en voortgang meten',
          teach: [
            'Onder de vier waarden staan twaalf principes. Je hoeft ze niet uit je hoofd te kennen; wel moet je ze herkennen in een project.\n\nDe eerste drie gaan over leveren. De hoogste prioriteit is de klant tevreden maken door vroeg en steeds opnieuw iets waardevols te leveren. Veranderende eisen zijn welkom, ook laat. En lever vaak: elke paar weken tot elke paar maanden, liefst zo kort mogelijk.',
            'Principe 7: werkende software is de belangrijkste maat voor voortgang. Werkende software betekent: iets wat een gebruiker nu kan gebruiken, niet “de code is af, alleen nog testen”.\n\nVoor jou is dit hetzelfde als in de fabriek: een half product in een rek is geen output. Een statusrapport met “80% klaar” zegt weinig. Vraag liever: “Wat kan de gebruiker vandaag doen wat gebruikers vorige maand niet konden?”',
          ],
          why: [
            'Waarde ontstaat pas als de klant iets kan gebruiken. Vaak leveren geeft dus vroeg feedback, en late wijzigingen toelaten voorkomt dat het team doorbouwt aan iets wat niet meer klopt.',
            'Een percentage “klaar” meet inspanning, geen resultaat: het kan hoog zijn terwijl niemand iets kan gebruiken. Wat een gebruiker vandaag kan doen is wel te controleren.',
          ],
          simpler: [
            'Denk aan een pizzeria die elke bestelling warm bezorgt zodra die klaar is, niet alles pas aan het eind van de avond. Klanten eten direct en melden dat de kaas ontbreekt. De volgende pizza is dan al beter.',
            'Denk aan een huis waarvan alle muren staan, maar het dak ontbreekt. Op papier is het bijna klaar, maar bewoners kunnen er niet in. Pas als ze er kunnen wonen, is er echt voortgang.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'pace',
          title: 'Tempo en eenvoud',
          teach: [
            'Principe 8 vraagt een duurzaam tempo: opdrachtgever, ontwikkelaars en gebruikers moeten het werkritme onbeperkt kunnen volhouden. Overwerk om een sprint te redden is een signaal dat er te veel werk is ingepland.\n\nPrincipe 10 gaat over eenvoud: de kunst om zo veel mogelijk werk níet te doen. Een rapport met 40 velden waarvan er 12 gebruikt worden, kost bouwtijd, testtijd en onderhoud. Lean noemt dat overbewerking (over-processing).',
          ],
          why: [
            'Overwerk geeft kort extra tempo en kost daarna fouten en uitval, dus alleen een tempo dat vol te houden is, blijft werken. Werk dat je niet doet hoeft ook niet getest of onderhouden te worden: dat is winst.',
          ],
          simpler: [
            'Denk aan een lange wandeltocht. Wie te hard begint, strompelt halverwege en haalt de top niet. En wie alleen meeneemt wat nodig is, loopt lichter dan wie de hele kast inpakt.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'team',
          title: 'Team en kwaliteit',
          teach: [
            'Principe 11 zegt dat de beste ontwerpen ontstaan in een zelforganiserend team: een team dat zelf bepaalt hoe het het werk verdeelt en doet. Principe 6 vindt een gesprek van aangezicht tot aangezicht de beste manier om informatie over te dragen.\n\nPrincipe 9 vraagt blijvende aandacht voor technische kwaliteit. Wie dat overslaat, bouwt technische schuld op: snelle, rommelige oplossingen die later extra werk kosten, zoals rente op een lening.',
          ],
          why: [
            'Wie het werk zelf doet, kent de details en kan het snelst beslissen hoe het moet. Een snelle rommeloplossing leent tijd van later: elke volgende aanpassing wordt erdoor duurder, zoals rente oploopt.',
          ],
          simpler: [
            'Denk aan het uitstellen van het onderhoud aan je fiets. De ketting droogt uit, de remmen gaan slepen, en later kost de reparatie veel meer dan een beetje olie op tijd.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'reflect',
          title: 'Terugkijken en toepassen',
          teach: [
            'Principe 12: het team kijkt op vaste momenten hoe het beter kan werken en past zich daarop aan. Dat is dezelfde gedachte als kaizen, continu verbeteren in kleine stappen.\n\nWaar experts over discussiëren: de principes zijn in 2001 voor software geschreven. Buiten software, bijvoorbeeld in een verbeterproject op de vloer, vertaal je “werkende software” naar “iets wat op de vloer werkt”. Een sterke vraag: “Welk principe slaan wij nu over, en wat kost ons dat?”',
          ],
          why: [
            'Een team dat op vaste momenten terugkijkt, ziet wat niet werkt voordat het een gewoonte wordt. Buiten software gaat het om hetzelfde: vertaal “werkende software” naar iets wat op de vloer echt werkt.',
          ],
          simpler: [
            'Denk aan de rust bij een voetbalwedstrijd. Het team loopt naar de kleedkamer, bespreekt wat niet lukt en past de opstelling aan voor de rest van de wedstrijd. Zo komt een fout aan het licht terwijl er nog iets aan te doen is.',
          ],
          example: {
            kind: 'worked',
            text: 'Een IT-team bij een kunststofverwerker bouwt een rapport voor de kwaliteitsafdeling. De eerste wens: 40 velden per partij (batch), alles wat het systeem weet.\n\nPrincipe 10, eenvoud: het team vraagt de kwaliteitsengineers welke velden ze vorige maand echt gebruikten. Dat zijn er 12. Het team bouwt die 12 eerst, in één iteratie van 2 weken in plaats van de geschatte 6 weken voor alle 40.\n\nPrincipe 7, werkende software: na 2 weken gebruiken de engineers het rapport in hun ochtendoverleg. Ze vragen er nog 3 velden bij. De andere 25 vraagt niemand. Resultaat: 15 velden, 3 weken werk, en de rest is werk dat niet gedaan hoefde te worden.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat engineers zeggen: “Die velden kunnen we er altijd nog bij bouwen. Laten we eerst kijken wat ze echt gebruiken.”',
      recall: [
        {
          q: 'Wat is volgens het Agile Manifesto de belangrijkste maat voor voortgang?',
          options: [
            'Het aantal uren dat het team werkt',
            'Het percentage gereed in het statusrapport',
            'Werkende software',
            'Het aantal geschreven regels code',
          ],
          answer: 'Werkende software',
          why: 'Principe 7. Iets wat gebruikers nu kunnen gebruiken zegt meer dan elk percentage op papier.',
        },
        {
          q: 'Een team wil voor de zekerheid een extra functie bouwen die niemand heeft gevraagd. Welk principe pleit daartegen?',
          options: [
            'Eenvoud: zo veel mogelijk werk níet doen',
            'Duurzaam tempo: geen structureel overwerk',
            'Zelforganiserende teams bepalen wat er gebouwd wordt',
            'Veranderende eisen zijn welkom, ook laat',
          ],
          answer: 'Eenvoud: zo veel mogelijk werk níet doen',
          why: 'Principe 10. Elke extra functie kost bouwen, testen en onderhoud: overbewerking in Lean-termen.',
        },
        {
          lintOk: 'Schuld letterlijk als geld lezen dat doorschuift is de fout die deze begripsvraag test.',
          q: 'Wat is technische schuld?',
          hint: 'Wat zou in deze vergelijking de lening zijn en wat de rente?',
          options: [
            'Geld dat IT een leverancier nog schuldig is voor software',
            'Overuren die het team nog moet opnemen',
            'Budgetoverschrijding die naar volgend jaar doorschuift',
            'Snelle, rommelige oplossingen die later extra werk kosten',
          ],
          answer: 'Snelle, rommelige oplossingen die later extra werk kosten',
          why: 'Net als rente op een lening: hoe langer je het laat staan, hoe meer elke volgende aanpassing kost.',
        },
        {
          q: 'Een team haalt zijn sprints alleen met overwerk op vrijdagavond. Wat is de logischste maatregel?',
          options: [
            'Minder werk per sprint inplannen, zodat het tempo vol te houden is',
            'De overwerkavond vast inroosteren zodat het structureel wordt',
            'Het team strenger controleren op werkuren',
            'Een extra overleg plannen om de voortgang te volgen',
          ],
          answer: 'Minder werk per sprint inplannen, zodat het tempo vol te houden is',
          why: 'Duurzaam tempo (principe 8) betekent plannen op wat het team echt kan. Structureel overwerk wijst op te veel werk, niet op te weinig inzet.',
        },
        {
          kind: 'all',
          q: 'Een IT-team wil de principes toepassen. Welke maatregelen sluiten aan op wat de principes vragen? Vink alle juiste aan.',
          options: [
            'Op vrijdagavond overwerken om de planning te halen',
            'Vaak iets leveren wat gebruikers kunnen gebruiken',
            'De voortgang melden als percentage “klaar” in het statusrapport',
            'De voortgang meten aan wat gebruikers nu kunnen doen',
            'Op vaste momenten terugkijken en de werkwijze aanpassen',
            'De hele wensenlijst vooraf bouwen voor de zekerheid',
          ],
          answers: [
            'Vaak iets leveren wat gebruikers kunnen gebruiken',
            'De voortgang meten aan wat gebruikers nu kunnen doen',
            'Op vaste momenten terugkijken en de werkwijze aanpassen',
          ],
          why: 'Vroeg leveren, voortgang meten aan werkende resultaten en regelmatig terugkijken horen bij de principes. Structureel overwerk, percentages en de hele wensenlijst vooraf bouwen horen er niet bij.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elk begrip aan wat het betekent.',
          pairs: [
            [
              'Duurzaam tempo',
              'Een werkritme dat iedereen onbeperkt kan volhouden',
            ],
            [
              'Eenvoud',
              'Zo veel mogelijk werk níet doen',
            ],
            [
              'Technische schuld',
              'Snelle, rommelige oplossingen die later extra werk kosten',
            ],
            [
              'Zelforganiserend team',
              'Het team bepaalt zelf hoe het werk verdeeld en gedaan wordt',
            ],
          ],
          why: 'Elk principe heeft een eigen kern: tempo dat vol te houden is, werk weglaten, kwaliteit bewaken zodat schuld niet oploopt, en een team dat zelf beslist hoe het werkt.',
        },
      ],
      situation: {
        scene: 'Je zit in een voortgangsoverleg bij een machinebouwer. Het softwareteam van de machinebesturing meldt al zes weken “85% klaar” voor een nieuwe bedienschermmodule. De projectleider is tevreden. Jij ziet dat de operators op de testvloer nog niets hebben kunnen proberen.',
        ask: 'Wat vraag je, met de principes in je achterhoofd?',
        model: '“Wat kan een operator vandaag met die module doen? Mogen we zien wat er nu echt draait, ook al is het klein?” En: “Welke stukken zijn helemaal af, getest en wel, en welke zijn half?” Als na zes weken nog niemand iets heeft kunnen proberen, stel ik voor om het kleinste stuk dat wél werkt deze week op de testmachine te zetten, zodat we echte feedback krijgen.',
        rubric: [
          'Vraagt naar wat werkt in plaats van naar een percentage',
          'Maakt onderscheid tussen helemaal af en half werk',
          'Stelt een klein, concreet stuk voor om nu te laten zien',
        ],
        pushback: {
          lines: [
            '“Het is bijna af. Als we nu halve stukken laten zien, krijgen we alleen maar commentaar en lopen we nog verder uit.”',
            '“Operators snappen niet dat het nog niet af is. Ze schieten het meteen af.”',
          ],
          model: '“Dat commentaar komt hoe dan ook, nu of bij de oplevering. Nu kost het een dag, straks een maand. Laten we het kader goed zetten: we laten twee operators één scherm proberen en vragen alleen of de volgorde klopt. Dan weten we het voordat de laatste 15% erop zit.”',
          rubric: [
            'Laat zien dat vroege feedback goedkoper is dan late',
            'Beperkt de demo tot iets kleins en duidelijk afgebakends',
            'Neemt de angst voor afschieten serieus met een duidelijke vraag',
          ],
        },
      },
      sayIt: 'Kies drie van de twaalf principes en leg in 60 seconden uit wat ze betekenen voor een IT-project in een fabriek.',
      terms: [
        {
          term: 'Werkende software',
          def: 'Software die een gebruiker nu echt kan gebruiken, getest en wel. Volgens het manifest de belangrijkste maat voor voortgang.',
        },
        {
          term: 'Duurzaam tempo',
          def: 'Een werkritme dat het team onbeperkt kan volhouden, zonder structureel overwerk.',
        },
        {
          term: 'Eenvoud',
          def: 'De kunst om zo veel mogelijk werk níet te doen: alleen bouwen wat echt gebruikt wordt.',
        },
        {
          term: 'Zelforganiserend team',
          def: 'Een team dat zelf bepaalt hoe het werk verdeeld en gedaan wordt, binnen een doel dat anderen stellen.',
        },
        {
          term: 'Technische schuld',
          def: 'Snelle, rommelige oplossingen in software die later extra werk kosten, zoals rente op een lening.',
        },
      ],
    },
    {
      id: 'pm.agile.leanroots',
      gist: 'Agile en Lean delen flow, pull en voortdurend verbeteren, maar Lean wil minder variatie, terwijl productontwikkeling juist iets nieuws zoekt.',
      title: 'Agile en Lean: familie, geen tweeling',
      pre: [
        {
          q: 'Scrum, de bekendste agile methode, ontleent zijn naam aan een artikel uit 1986. Waar keken de schrijvers naar?',
          options: [
            'Amerikaanse softwarebedrijven, zoals de bedrijven in Silicon Valley',
            'Rugbyteams en hoe ze trainen voor wedstrijden',
            'Softwareontwikkeling bij overheidsprojecten in de jaren tachtig',
            'Productontwikkeling bij onder meer Honda, Canon en Fuji-Xerox',
          ],
          answer: 'Productontwikkeling bij onder meer Honda, Canon en Fuji-Xerox',
          why: 'Takeuchi en Nonaka beschreven in Harvard Business Review hoe Japanse fabrikanten nieuwe producten ontwikkelden met kleine teams die samen het hele traject liepen. Rugby was hun beeld daarvoor, niet hun onderwerp.',
        },
      ],
      parts: [
        {
          id: 'roots',
          title: 'Wortels in de fabriek',
          teach: [
            'Agile heeft wortels in de maakindustrie. In 1986 schreven Takeuchi en Nonaka in Harvard Business Review over hoe onder meer Honda, Canon en Fuji-Xerox producten ontwikkelden: niet als een estafette waarin elke afdeling het stokje doorgeeft, maar als een rugbyteam dat samen naar voren beweegt. Jeff Sutherland nam daar begin jaren negentig de naam Scrum van over.\n\nDe Scrum Guide van 2020 zegt het letterlijk: Scrum is gebaseerd op empirisme en Lean-denken. Empirisme betekent beslissen op wat je waarneemt en meet, niet op aannames.',
          ],
          why: [
            'Een estafette geeft het stokje door, maar niemand voelt zich eigenaar van het hele resultaat. Een team dat samen loopt, stemt voortdurend af en leert van wat het ziet. Dat is het idee onder Scrum.',
          ],
          simpler: [
            'Denk aan een roeiploeg in een boot. Iedereen trekt tegelijk en past zich aan op de slag van de rest. Als iemand uit de maat roeit, voelt de hele boot dat meteen en stuurt bij.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'flow',
          title: 'Flow en pull',
          teach: [
            'Lean is het denken achter het Toyota-productiesysteem: waarde zien vanuit de klant en verspilling weghalen. Twee ideeën zijn direct overgenomen.\n\nFlow: werk soepel laten doorstromen, zonder stapels ertussen. En pull: pas nieuw werk beginnen als er ruimte is, in plaats van werk de keten in te duwen. Kanban, een bordsysteem dat werk zichtbaar maakt en laat doorstromen, komt rechtstreeks uit Toyota’s pullsysteem.',
          ],
          why: [
            'Stapels werk achter een trage stap maken alles wat erin ligt oud en onzichtbaar. Pas starten als er ruimte is, houdt de stroom kort en zichtbaar, en laat problemen bij de bron zien.',
          ],
          simpler: [
            'Denk aan een roltrap bij een station. Mensen stappen pas op als er plek is en worden gelijkmatig naar boven gebracht. Duw je iedereen tegelijk naar voren, dan ontstaat bovenaan een prop en komt niemand vooruit.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'waste',
          title: 'Verspilling in software',
          teach: [
            'In hun boeken (het eerste uit 2003) vertaalden Mary en Tom Poppendieck de zeven verspillingen naar software. Voorraad wordt half werk: code die geschreven is maar nog niet getest of in gebruik. Het verliest waarde, net als voorraad die veroudert.\n\nOverproductie wordt extra functies die niemand vraagt. Wachten blijft wachten. Transport wordt overdrachten tussen mensen, waarbij kennis weglekt. Verder: taakwisselingen, opnieuw leren wat iemand al wist, en fouten.',
          ],
          why: [
            'Wat is gemaakt maar nog niet gebruikt, levert niets op en veroudert. Dat geldt voor onderdelen in een magazijn en net zo voor code die op testen wacht, terwijl de eisen veranderen.',
          ],
          simpler: [
            'Denk aan een koelkast vol boodschappen die je te vroeg hebt gekocht. De groenten liggen te verleppen voordat je ze kookt. Het geld is uitgegeven, maar de maaltijd is er nog niet.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'kaizen',
          title: 'Kaizen en retrospective',
          teach: [
            'Kaizen en de retrospective, de vaste terugblik van een team op zijn werkwijze, lijken op elkaar: allebei kleine, continue verbeteringen door de mensen die het werk doen.\n\nHet verschil is eerlijk om te benoemen. Kaizen in de fabriek leunt op standaardwerk: eerst een vaste beste manier, dan die verbeteren. Een softwareteam doet elke keer ander werk en heeft minder standaard om op te bouwen. De retrospective verbetert daarom vooral samenwerking en afspraken, minder een vaste werkmethode.',
          ],
          why: [
            'Verbeteren werkt het best als de mensen die het werk doen zelf aan de knoppen draaien. In de fabriek is er een vaste werkwijze om te verbeteren, in software verandert het werk telkens, dus gaat het meer over samenwerking.',
          ],
          simpler: [
            'Denk aan een koor dat na elke repetitie bespreekt wat beter kan. Een koor met vaste partituur verbetert vooral de uitvoering. Een koor dat elke week nieuwe liedjes zingt, verbetert vooral hoe het samen begint en afspreekt.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'variation',
          title: 'Variatie: waar Lean verschilt',
          teach: [
            'Nog een verschil: Lean in de fabriek wil variatie omlaag, want elk product moet hetzelfde zijn. In productontwikkeling is variatie deels het doel: je zoekt iets nieuws. Te veel standaardiseren doodt daar de ontdekking.\n\nWaar experts over discussiëren: sommigen noemen agile “Lean voor IT”, anderen zeggen dat dat het leerdeel tekortdoet. Een eerlijke zin voor een Lean-manager: “Flow, pull en continu verbeteren nemen we mee; standaardwerk en variatie omlaag werken hier anders.”',
          ],
          why: [
            'Een fabriek levert alleen goede producten als elk exemplaar gelijk is, dus variatie is daar de vijand. Wie iets nieuws ontwikkelt, zoekt juist verschil en leert van wat afwijkt. Te veel standaard dooft dat.',
          ],
          simpler: [
            'Denk aan een muntslagerij: elke munt moet gelijk zijn, dus een afwijkende munt is een fout. Een kunstenaar die een beeld ontwerpt, probeert juist verschillende vormen en leert van wat anders uitpakt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een IT-team bij een verpakkingsfabrikant heeft 14 functies “bijna klaar”: geschreven, maar niet getest of in gebruik. Je loopt met de teamleider een waardestroom door (value stream: alle stappen van wens tot gebruik).\n\nStap 1, voorraad: die 14 functies zijn half werk. Ze leveren niets op en verouderen, want de eisen veranderen terwijl ze wachten.\n\nStap 2, wachten: elke functie staat gemiddeld 3 weken in de rij voor de enige tester. Dat is wachten, en de tester is de bottleneck: de stap die het tempo van de hele keten bepaalt.',
            ask: 'Welke Lean-maatregel stel je als eerste voor, en hoe zou je die hier vertalen?',
            reveal: 'Pull en een limiet op onderhanden werk: geen nieuwe functies beginnen zolang er te veel op de tester wachten. Ontwikkelaars helpen in de tussentijd met testen, of automatiseren tests, zodat de bottleneck ontlast wordt. Dat is hetzelfde als in de fabriek: niet meer voorraad maken voor een machine die het niet bijhoudt, maar de bottleneck helpen. Een gangbare kreet in Kanban-kringen vat het samen: “stop met beginnen, begin met afmaken”.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort van een Lean-manager: “Agile is toch gewoon Lean met andere woorden? Waarom moeten we nieuwe termen leren?”',
      recall: [
        {
          q: 'Waar is Scrum volgens de Scrum Guide van 2020 op gebaseerd?',
          options: [
            'Op projectmanagement volgens PRINCE2',
            'Op empirisme en Lean-denken',
            'Op een estafette van overdrachten tussen afdelingen',
            'Op Six Sigma',
          ],
          answer: 'Op empirisme en Lean-denken',
          why: 'Letterlijk zo in de Scrum Guide: beslissen op waarneming, en verspilling weghalen.',
        },
        {
          q: 'Mary en Tom Poppendieck vertaalden de verspillingen uit Lean naar software. Welke softwareverspilling lijkt op voorraad in de fabriek?',
          options: [
            'Fouten: werk dat over moet',
            'Overdrachten: werk dat van persoon naar persoon gaat',
            'Taakwisselingen: springen tussen klussen',
            'Half werk: geschreven maar nog niet in gebruik',
          ],
          answer: 'Half werk: geschreven maar nog niet in gebruik',
          why: 'Net als voorraad levert het niets op en veroudert het, terwijl het wel geld en aandacht vasthoudt.',
        },
        {
          q: 'Een Lean-manager vraagt of een retrospective gewoon kaizen met een andere naam is. Wat is het eerlijke antwoord?',
          options: [
            'Kaizen is voor managers; de retrospective voor het team',
            'Ja, het is dezelfde methode onder een andere naam',
            'Kaizen bouwt op standaardwerk; software heeft minder vaste standaard',
            'Een retrospective gaat vooral over techniek, kaizen over mensen',
          ],
          answer: 'Kaizen bouwt op standaardwerk; software heeft minder vaste standaard',
          why: 'Daarom gaat een retrospective vaker over samenwerking en afspraken dan over een vaste werkmethode.',
        },
        {
          q: 'Een softwareteam begint pas aan nieuw werk als er ruimte vrij is. Welk Lean-idee is dat?',
          options: [
            'Pull: de volgende stap trekt werk aan als er ruimte is',
            'Push: werk de keten in duwen zodra het binnenkomt',
            'Kaizen: voortdurend kleine verbeteringen',
            'Voorraad: een buffer aan half werk aanhouden',
          ],
          answer: 'Pull: de volgende stap trekt werk aan als er ruimte is',
          why: 'De volgende stap trekt werk aan als die capaciteit heeft. Dat voorkomt stapels half werk.',
        },
        {
          kind: 'all',
          q: 'Een Lean-manager vergelijkt de fabriek met een softwareteam. Welke uitspraken kloppen? Vink alle juiste aan.',
          options: [
            'In productontwikkeling is variatie deels het doel',
            'Een softwareteam moet de variatie omlaag brengen, want de producten moeten gelijk zijn',
            'Flow en pull komen in beide terug',
            'Kaizen en een retrospective werken op dezelfde vaste standaard',
            'Standaardwerk bepaalt in software net zoveel als in de fabriek',
          ],
          answers: [
            'In productontwikkeling is variatie deels het doel',
            'Flow en pull komen in beide terug',
          ],
          why: 'Lean en agile delen flow en pull. Het verschil: in productontwikkeling zoek je iets nieuws, dus variatie is deels het doel en is er minder standaardwerk.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke softwareverspilling aan hoe ze eruitziet.',
          pairs: [
            [
              'Wachten',
              'Werk dat in de rij staat voor de volgende stap',
            ],
            [
              'Taakwisseling',
              'Springen tussen klussen, zodat tijd opgaat aan weer inkomen',
            ],
            [
              'Opnieuw leren',
              'Opnieuw uitzoeken wat iemand al wist',
            ],
            [
              'Fouten',
              'Werk dat opnieuw gedaan moet worden',
            ],
          ],
          why: 'Wachten, taakwisseling, opnieuw leren en fouten zijn verspillingen in softwarewerk: een rij voor de volgende stap, springen tussen klussen, opnieuw uitzoeken wat bekend was, en werk overdoen.',
        },
      ],
      situation: {
        scene: 'Je werkt bij een fabrikant van landbouwmachines met een sterke Lean-cultuur. De IT-afdeling start met Scrum. De Lean-manager zegt in de koffiekamer: “Dat is gewoon Lean met nieuwe woorden. Laat ze ons kaizenbord gebruiken en klaar.”',
        ask: 'Hoe reageer je, zodat je hem niet afvalt maar wel eerlijk bent?',
        model: '“Je hebt deels gelijk: Scrum zegt zelf dat het op Lean-denken gebaseerd is, en de naam komt uit een studie naar Japanse fabrikanten. Flow, pull en continu verbeteren nemen ze mee, en jouw kaizenervaring is goud waard in hun retrospectives. Eén ding werkt anders: zij maken elke sprint iets nieuws, dus er is minder standaardwerk. Hun bord moet laten zien wat er onderweg is, niet alleen verbeteracties.”',
        rubric: [
          'Erkent de echte Lean-wortels van agile',
          'Benoemt eerlijk één wezenlijk verschil',
          'Maakt de Lean-manager tot bondgenoot in plaats van tegenstander',
        ],
        pushback: {
          lines: [
            '“Elk werk heeft een standaard. Als zij die niet hebben, is dat precies het probleem.”',
            '“Ik heb twintig jaar Lean gedaan. Ik hoef van IT niet te horen hoe verbeteren werkt.”',
          ],
          model: '“Klopt, en het herhaalbare deel kan zeker een standaard krijgen: testen, opleveren, de Definition of Done. Daar kan jouw ervaring helpen. Het ontwerpwerk zelf blijft elke keer anders. Zullen we samen bij hun eerste retrospective aanschuiven? Dan zie je zelf waar het lijkt en waar niet.”',
          rubric: [
            'Geeft hem gelijk waar hij gelijk heeft: het herhaalbare werk',
            'Houdt vast aan het verschil voor ontwerpwerk',
            'Nodigt uit om samen te kijken in plaats van te discussiëren',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een Lean-manager uit wat agile van Lean heeft overgenomen, en waar het echt anders is.',
      terms: [
        {
          term: 'Lean',
          def: 'Het denken achter het Toyota-productiesysteem: waarde zien vanuit de klant, verspilling weghalen en werk laten doorstromen.',
        },
        {
          term: 'Empirisme',
          def: 'Beslissen op wat je waarneemt en meet, niet op aannames. De basis van Scrum.',
        },
        {
          term: 'Pull',
          def: 'Pas nieuw werk beginnen als de volgende stap er ruimte voor heeft, in plaats van werk de keten in te duwen.',
        },
        {
          term: 'Kaizen',
          def: 'Continu verbeteren in kleine stappen door de mensen die het werk doen.',
        },
        {
          term: 'Half werk',
          def: 'Werk dat begonnen maar niet af is, zoals code die niet getest of in gebruik is. De softwareversie van voorraad.',
        },
      ],
    },
    {
      id: 'pm.agile.fit',
      gist: 'Agile levert het meest op bij veel onzekerheid over wat of hoe je maakt; zonder echte feedback is het agile theater.',
      title: 'Wanneer agile past, en wanneer niet',
      pre: [
        {
          q: 'Een fabriek vervangt op 20 lijnen dezelfde labelprinter door een bekend nieuw type. Welke aanpak past het best?',
          options: [
            'Een plan op volgorde met een vaste uitrolplanning',
            'Scrum met sprints van twee weken en een review na de ronde',
            'Geen plan: een printer vervangen als hij kapotgaat',
            'Eerst een jaar onderzoek naar printertypes',
          ],
          answer: 'Een plan op volgorde met een vaste uitrolplanning',
          why: 'Wat er moet gebeuren en hoe is bekend en herhaalt zich 20 keer. Daar voegen korte leerrondes weinig toe.',
        },
      ],
      parts: [
        {
          id: 'when',
          title: 'Wanneer agile loont',
          teach: [
            'Agile helpt het meest als er veel onzeker is: over wát je moet maken, omdat gebruikers het pas weten als ze iets zien, of over hóe, omdat de techniek nieuw is. Dan betalen korte feedbacklussen zich terug.\n\nIs beide bekend, zoals 20 keer dezelfde printer vervangen, dan is een plan op volgorde sneller en duidelijker. Agile is dan vooral extra overleg.',
          ],
          why: [
            'Korte feedbacklussen kosten overleg. Dat loont alleen als er iets te leren valt. Is zowel het wat als het hoe bekend, dan voegt elke extra ronde alleen vertraging toe.',
          ],
          simpler: [
            'Denk aan de fietsroute naar je werk. Op de bekende route hoef je niet bij elke kruising op de kaart te kijken. In een onbekende stad kijk je wel steeds, en dat kost tijd die zich terugbetaalt.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'hybrid',
          title: 'Hardware, hybride en stage-gate',
          teach: [
            'In de maakindustrie zit software vaak vast aan hardware: een machine, een lijn, een gebouw. Hardware kun je niet elke twee weken opnieuw maken; staal bestel je met maanden levertijd.\n\nDaarom werken veel fabrikanten hybride: een hybride aanpak combineert een plan met vaste mijlpalen voor het fysieke deel met korte iteraties voor de software. Vaak hangt dat aan een stage-gate-proces, waarin het project fases doorloopt met bij elke poort (gate) een go/no-go-besluit.',
          ],
          why: [
            'Staal met maanden levertijd bestel je niet elke ronde opnieuw, dus het fysieke deel heeft een vast plan. Software kan wel snel veranderen. Een hybride aanpak geeft elk deel het ritme dat bij het materiaal past.',
          ],
          simpler: [
            'Denk aan een zeilboot. De romp wordt vooraf ontworpen en gebouwd, want die laat zich op zee niet meer veranderen. De zeilen stel je tijdens de reis telkens opnieuw af, naar de wind van dat moment.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'contract',
          title: 'Het contract',
          teach: [
            'Een tweede grens is het contract. Bij een vaste prijs spreek je vooraf een vaste scope en een vaste prijs af. Dat botst met het idee dat de scope meebeweegt.\n\nGangbare oplossingen: vaste prijs per iteratie, of een vast budget en een vaste datum met een beweeglijke scope, met afgesproken wat er minimaal in moet. Vraag bij elke leverancier die agile zegt: “Wat staat er in het contract als de scope verandert?”',
          ],
          why: [
            'Een vaste prijs voor een vaste scope belooft zekerheid vooraf. Agile werkt omdat de scope meebeweegt met wat het team leert. Beide samen botsen, dus het contract moet zeggen wat er gebeurt als de scope verandert.',
          ],
          simpler: [
            'Denk aan een taxirit met een vaste prijs naar een adres dat onderweg verandert. De chauffeur wil vooraf een prijs, de passagier ontdekt halverwege een nieuw adres. Zonder afspraak over wat er dan gebeurt, ontstaat ruzie.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'theatre',
          title: 'Agile theater',
          teach: [
            'De bekendste valkuil is agile theater: de vorm zonder de inhoud. Er zijn sprints, borden en dagelijkse stand-ups, maar gebruikers zien pas na een jaar iets, en het plan verandert nooit door wat het team leert.\n\nSignalen: de review is een presentatie met slides in plaats van werkende software; de “product owner” heeft geen mandaat; retrospectives leveren elke keer dezelfde punten op. Dan heb je de kosten van agile zonder de opbrengst.',
          ],
          why: [
            'De rituelen van agile bestaan om te leren van gebruikers. Als gebruikers niets zien en het plan nooit verandert, leveren de rituelen niets op en kosten ze alleen tijd.',
          ],
          simpler: [
            'Denk aan een toneelstuk met een prachtig decor en kostuums, maar zonder publiek in de zaal. Het ziet er van buiten uit als een voorstelling, maar niemand reageert, dus er valt niets van te leren.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'questions',
          title: 'Vragen en toepassen',
          teach: [
            'Waar experts over discussiëren: agile-aanhangers zeggen dat bijna elk kenniswerk baat heeft bij korte lussen; critici wijzen erop dat agile in grote organisaties vaak bureaucratie wordt.\n\nVragen die je geloofwaardig maken: “Wat weten we nog niet, het wat of het hoe?” “Welk deel van dit project kan echt in kleine stukken opgeleverd worden?” “Wanneer veranderde ons plan voor het laatst door iets wat een gebruiker zei?”',
          ],
          why: [
            'Goede vragen leggen bloot waar de onzekerheid zit: in het wat, in het hoe, of nergens. Daarmee kies je per deel van een project de aanpak, in plaats van alles over één kam te scheren.',
          ],
          simpler: [
            'Denk aan een gereedschapskist met een hamer en een schroevendraaier. Wie alleen de hamer pakt, slaat ook de schroeven erin. Kijken welk probleem je hebt, bepaalt welk gereedschap past.',
          ],
          example: {
            kind: 'faded',
            text: 'Een producent van verpakkingsmachines heeft drie projecten en de directeur wil “alles agile”.\n\nProject A: de ERP-koppeling (ERP: het bedrijfssysteem voor orders, inkoop en financiën) naar een nieuwe versie overzetten, met een vaste leverancier en vaste koppelingen. Wat en hoe zijn bekend: een plan op volgorde, met een duidelijke overstapdatum.\n\nProject B: een app voor monteurs bij klanten, die nog niemand heeft gezien. Het wat is onzeker: agile, met iteraties van twee weken en echte monteurs in elke review.',
            ask: 'Project C is een nieuwe machine voor een klant: frame en mechaniek met 16 weken levertijd, plus nieuwe besturingssoftware. Welke aanpak stel je voor, en waarom?',
            reveal: 'Hybride. Het fysieke deel volgt een stage-gate-plan: ontwerp bevroren voor de bestelling, gates bij ontwerp, montage en FAT (Factory Acceptance Test: de klant keurt de machine in jouw fabriek). De software werkt in iteraties en test zo vroeg mogelijk op een simulatie van de machine, en daarna op het echte frame. De gates geven de klant zekerheid; de iteraties vangen de onzekerheid in de software op.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort van directeuren: “Vanaf nu doen we alles agile, ook de nieuwe hal.”',
      recall: [
        {
          q: 'Een bedrijf twijfelt of agile past bij zijn projecten. In welke situatie levert agile het meest op?',
          options: [
            'Als de eisen vooraf bekend zijn en stabiel blijven',
            'Als er veel onzeker is over wat je maakt of hoe',
            'Als het contract prijs en scope vastlegt',
            'Als het team groot is en veel afspraken heeft',
          ],
          answer: 'Als er veel onzeker is over wat je maakt of hoe',
          why: 'Korte feedbacklussen betalen zich terug als je moet leren. Bij bekend werk zijn ze vooral extra overleg.',
        },
        {
          q: 'Een team heeft sprints, borden en stand-ups, maar gebruikers zien pas na een jaar iets. Hoe heet dat?',
          options: [
            'Agile theater',
            'Een hybride aanpak',
            'Stage-gate',
            'Kaizen',
          ],
          answer: 'Agile theater',
          why: 'De vorm is er, de inhoud niet: geen vroege feedback en geen plan dat verandert door wat je leert.',
        },
        {
          q: 'Een maakbedrijf ontwikkelt producten volgens een stage-gate-proces en wil er software-iteraties in passen. Welke beschrijving past bij dat proces?',
          hint: 'Het bedrijf werkte al zo voordat er software aan te pas kwam. Welke opties zijn dan nog zinvol?',
          options: [
            'Een sprint van vier weken met een vaste scope',
            'Een testaanpak die software in fases controleert',
            'Fases met bij elke poort een go/no-go-besluit',
            'Een contractvorm die de leverancier per fase betaalt',
          ],
          answer: 'Fases met bij elke poort een go/no-go-besluit',
          why: 'Gangbaar in de maakindustrie voor productontwikkeling, en goed te combineren met iteraties voor software.',
        },
        {
          lintOk: 'Vragen naar Scrum of Kanban en de tool is wat veel mensen eerst doen; de les zegt naar het contract te vragen.',
          q: 'Een leverancier wil agile werken tegen een vaste prijs voor een vaste scope. Wat is de beste vraag?',
          options: [
            '“Kan het goedkoper als we de documentatie bij de scope laten vallen?”',
            '“Hoeveel ontwikkelaars zetten jullie in voor deze scope, en hoe ervaren?”',
            '“Gebruiken jullie Scrum of Kanban, en welke tool?”',
            '“Wat staat er in het contract als de scope verandert?”',
          ],
          answer: '“Wat staat er in het contract als de scope verandert?”',
          why: 'Vaste scope en beweeglijke scope botsen. Het contract bepaalt wie dan betaalt en beslist.',
        },
        {
          kind: 'order',
          q: 'Zet in volgorde hoe je kiest tussen een vast plan en agile voor een deel van een project.',
          items: [
            'Vraag wat je nog niet weet: het wat of het hoe',
            'Kijk of dat deel in kleine stukken opgeleverd kan worden',
            'Kies dan een plan op volgorde, een hybride aanpak of agile',
          ],
          why: 'Eerst bepaal je wat onzeker is, dan of het in kleine stukken kan, en pas daarna kies je de aanpak per deel.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Een fabriek bekijkt vijf klussen. Welke wijzen op een vast plan in plaats van agile? Vink alle juiste aan.',
          options: [
            'Hetzelfde type besturing wordt in 12 kasten vervangen, de ene na de andere',
            'Niemand weet nog wat de ploegleiders op het nieuwe scherm willen zien',
            'De cameratechniek voor de inspectie is nieuw voor het team',
            'Wat nodig is en hoe je het bouwt, is allebei bekend',
            'Gebruikers weten pas wat ze willen als ze iets zien',
          ],
          answers: [
            'Hetzelfde type besturing wordt in 12 kasten vervangen, de ene na de andere',
            'Wat nodig is en hoe je het bouwt, is allebei bekend',
          ],
          why: 'Als zowel het wat als het hoe bekend is, is een vast plan sneller en duidelijker. Een onbekend wat, een onbekend hoe of gebruikers die het pas weten als ze iets zien, zijn waar korte feedbacklussen lonen.',
        },
      ],
      situation: {
        scene: 'Bij een maker van industriële ovens heeft de directeur een agile-training gevolgd. In het MT zegt hij: “Vanaf nu werken alle projecten in sprints, ook de bouw van de nieuwe montagehal en de nieuwe ovenbesturing.” De projectleider van de hal kijkt jou wanhopig aan.',
        ask: 'Wat stel je voor?',
        model: '“Mooi dat we sneller willen leren. Laten we per project kijken waar de onzekerheid zit. De hal is bekend werk met vergunningen en aannemers: een plan met mijlpalen, en we kunnen wel wekelijks kort afstemmen. De ovenbesturing heeft veel onbekends voor de gebruiker: daar werken sprints, met operators bij elke review. Zo krijgen we de opbrengst van agile waar het helpt, zonder overleg toe te voegen waar het niets oplevert.”',
        rubric: [
          'Steunt het doel van de directeur in plaats van het af te wijzen',
          'Kiest per project op basis van onzekerheid',
          'Stelt een concrete werkwijze voor beide projecten voor',
        ],
        pushback: {
          lines: [
            '“Als we uitzonderingen maken, verandert er nooit iets. Iedereen gaat dan zeggen dat zijn project anders is.”',
            '“De trainer zei dat agile overal werkt. Waarom zou de hal anders zijn?”',
          ],
          model: '“Eerlijk punt: zonder criterium wordt alles een uitzondering. Dan maken we het criterium openbaar: is het wat of het hoe onzeker, dan sprints; zo niet, dan een plan met korte wekelijkse afstemming. Over drie maanden kijken we welke projecten sneller gingen. Dan beslist het resultaat, niet de mening.”',
          rubric: [
            'Neemt de zorg over uitzonderingen serieus',
            'Maakt een helder en openbaar criterium',
            'Stelt voor om te toetsen aan resultaat',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een machinebouwer vaak hybride werkt, met een voorbeeld van een poort en een iteratie.',
      terms: [
        {
          term: 'Hybride aanpak',
          def: 'Een plan met vaste mijlpalen voor het voorspelbare deel, gecombineerd met korte iteraties voor het onzekere deel.',
        },
        {
          term: 'Stage-gate',
          def: 'Een proces met fases en bij elke poort een go/no-go-besluit. Gangbaar in productontwikkeling.',
        },
        {
          term: 'Vaste prijs',
          def: 'Een contract met vooraf afgesproken scope en prijs. Botst met een scope die meebeweegt.',
        },
        {
          term: 'Agile theater',
          def: 'De vorm van agile zonder de inhoud: sprints en borden, maar geen vroege feedback en geen plan dat verandert.',
        },
      ],
    },
    {
      id: 'pm.agile.scrumbasics',
      gist: 'Scrum is een raamwerk voor een klein team dat in sprints van hooguit een maand werkt, met Product Owner, Scrum Master en Developers.',
      title: 'Scrum: het team en de sprint',
      pre: [
        {
          q: 'Hoe lang duurt een sprint, de vaste werkperiode in Scrum, volgens de Scrum Guide?',
          hint: 'Bedenk hoe lang je kunt doorbouwen voordat de reactie van een gebruiker te laat komt om bij te sturen.',
          options: [
            'Een week, niet langer',
            'Hooguit één maand',
            'Drie tot zes maanden',
            'Zo lang als het werk duurt',
          ],
          answer: 'Hooguit één maand',
          why: 'De Scrum Guide noemt sprints vaste periodes van één maand of korter. Twee weken is in de praktijk het meest gangbaar.',
        },
      ],
      parts: [
        {
          id: 'sprint',
          title: 'Scrum en de sprint',
          teach: [
            'Scrum is een raamwerk om in een klein team complexe producten te maken. Het is de bekendste agile werkwijze. De officiële beschrijving is de Scrum Guide van Ken Schwaber en Jeff Sutherland; de huidige versie is van november 2020 en telt zo’n dertien pagina’s.\n\nScrum zegt bewust weinig over hoe je het werk doet. Het geeft een paar vaste rollen, momenten en lijsten, en laat de rest aan het team.',
            'Het werk gebeurt in sprints: vaste periodes van hooguit een maand, vaak twee weken. Een nieuwe sprint begint direct na de vorige.\n\nIn elke sprint maakt het team iets bruikbaars af. Een vaste lengte geeft ritme: elke twee weken weet iedereen wanneer er gepland, getoond en teruggekeken wordt. Te lang is riskant: het doel kan verouderen en problemen blijven langer verborgen.',
          ],
          why: [
            'Hoe meer regels, hoe minder het team zelf kan aanpassen. Scrum schrijft daarom alleen voor wat samenwerking nodig heeft en laat de rest open.',
            'Een vaste lengte maakt voorspelbaar wanneer er gepland, getoond en teruggekeken wordt. Een korte sprint houdt het doel actueel en laat problemen snel zien.',
          ],
          simpler: [
            'Denk aan de verkeersregels. Ze zeggen wie voorrang heeft en wat rood licht betekent, maar niet welke route je rijdt. Zo geeft Scrum de spelregels voor samenwerken en laat het team zelf bepalen hoe het werk gebeurt.',
            'Denk aan een veerboot die op vaste tijden vaart. Reizigers weten wanneer ze kunnen instappen en wanneer er weer een boot gaat. Een boot die vertrekt wanneer de kapitein er zin in heeft, zou niemand kunnen vertrouwen.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'team',
          title: 'Het Scrum Team',
          teach: [
            'Het Scrum Team is klein, volgens de Guide meestal tien mensen of minder. Er is geen hiërarchie en geen subteams. Het team draagt drie verantwoordelijkheden (accountabilities).\n\nDe Product Owner is één persoon, geen commissie, die de waarde van het product bewaakt: wat het team als eerste doet en waarom. De Scrum Master helpt team en organisatie om Scrum goed te gebruiken en ruimt obstakels op. De Developers zijn de mensen die het werk maken: programmeurs, testers, analisten, iedereen die bouwt.',
          ],
          why: [
            'In een klein team lopen afspraken direct van mond tot oor en kent iedereen het hele werk. Drie vaste verantwoordelijkheden zorgen dat waarde, werkwijze en bouwen elk een eigenaar hebben.',
          ],
          simpler: [
            'Denk aan een kleine ploeg die een dak legt. Een persoon bepaalt wat nodig is, een ander ruimt obstakels op en de rest legt de pannen. Is de ploeg te groot, dan lopen mensen elkaar in de weg.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'accountabilities',
          title: 'Verantwoordelijkheden, geen functies',
          teach: [
            'Let op het woord: de Guide spreekt sinds 2020 van verantwoordelijkheden, niet van functies. Een Developer hoeft geen programmeur te zijn, en de Scrum Master is geen baas van het team.\n\nVoor jou als Lean-consultant: de Product Owner lijkt op de klantstem in een waardestroom, en de Scrum Master op een coach die het systeem verbetert in plaats van taken uit te delen.',
          ],
          why: [
            'Een functietitel zegt wie wat mag; een verantwoordelijkheid zegt waarvoor je zorgt. Zo kunnen mensen met verschillende vaardigheden samen Developers zijn, en is niemand baas over de rest.',
          ],
          simpler: [
            'Denk aan een gezin op autovakantie. Iemand heeft de kaart, iemand let op de tijd, iemand regelt de pauzes. Het zijn taken waar je voor zorgt, geen rangen. Ook degene met de kaart is niet de baas van de auto.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'factory',
          title: 'In de fabriek en een voorbeeld',
          teach: [
            'In de fabriek zie je Scrum vooral bij IT-teams voor MES (het systeem voor orders en productie op de vloer), ERP-aanpassingen, data en machinesoftware.\n\nEen veelgemaakte fout: de IT-manager wordt Product Owner én Scrum Master tegelijk. Dan beslist één persoon wat er gebouwd wordt en bewaakt die persoon ook zelf of het proces gezond is; niemand houdt die persoon een spiegel voor. Vraag: “Wie beslist hier wat er eerst komt, en wie bewaakt hoe we werken?”',
          ],
          why: [
            'Wie zowel kiest wat er gebouwd wordt als bewaakt hoe het team werkt, controleert zichzelf. Waarde en tempo staan tegenover een gezond proces, en daarom horen ze bij verschillende mensen.',
          ],
          simpler: [
            'Denk aan een winkel waar dezelfde persoon de kassa bedient en ook de kassa controleert. Fouten vallen niemand op, want niemand kijkt mee. Als verschillende mensen die taken doen, vangen ze fouten sneller af.',
          ],
          example: {
            kind: 'worked',
            text: 'Een fabrikant van kunststof buizen heeft een MES-team van 7 mensen. Product Owner: de productieleider, vrijgemaakt voor 2 dagen per week, want hij weet wat de vloer nodig heeft. Scrum Master: een procesverbeteraar uit het Lean-team. Developers: 3 programmeurs, 1 tester, 1 data-analist.\n\nSprints van 2 weken, start op maandag. In sprint 5 is het doel: “Operators van extrusielijn 2 melden afkeur (product dat afgekeurd wordt) per oorzaak op het scherm in plaats van op papier.”\n\nNa 2 weken staat het scherm op lijn 2 en gebruiken operators het in alle 3 ploegen. Sprint 6 begint de maandag daarna.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in teams: “Wie is hier eigenlijk de Product Owner? De IT-manager, de productieleider of de leverancier?”',
      recall: [
        {
          q: 'De afdeling inkoop van een fabriek hoort niet bij het Scrum Team. Ze plant nog alsof de nieuwe software volgend jaar in één keer wordt opgeleverd, en mist zo de kansen om werkende delen te proberen. Wat doet de Scrum Master daarmee?',
          options: [
            'Het aan de Product Owner laten, want de Scrum Master helpt het team en geen afdelingen',
            'Samen met inkoop per sprint leren plannen, want ook andere afdelingen horen bij die rol',
            'Het team één datum voor het hele pakket laten noemen, want dat neemt een belemmering weg',
            'Inkoop na de sprint een verslag sturen, want de rol is om buitenstaanders in te lichten',
          ],
          answer: 'Samen met inkoop per sprint leren plannen, want ook andere afdelingen horen bij die rol',
          why: 'De Scrum Master helpt ook de organisatie rond het team om Scrum goed te gebruiken, dus een afdeling die nog op één oplevering plant hoort bij het werk. Een verslag informeert maar verandert niet hoe inkoop plant, en één datum voor het hele pakket haalt de waterval terug.',
        },
        {
          q: 'Welke drie verantwoordelijkheden kent de Scrum Guide van 2020?',
          options: [
            'Product Owner, projectleider, Developers',
            'Product Owner, Scrum Master, Development Team',
            'Opdrachtgever, Scrum Master, Development Team',
            'Product Owner, Scrum Master, Developers',
          ],
          answer: 'Product Owner, Scrum Master, Developers',
          why: '“Development Team” was de term van 2017; sinds 2020 zijn de Developers onderdeel van één Scrum Team. Een projectleider komt in Scrum niet voor.',
        },
        {
          lintOk: 'De Product Owner zit in het Scrum Team, dus meebouwen is een geloofwaardig misverstand over de rol.',
          q: 'Wat doet de Product Owner?',
          hint: 'Denk aan de ene vraag die deze rol steeds beantwoordt terwijl het team bouwt.',
          options: [
            'Bewaakt de waarde: wat eerst komt en waarom',
            'Schrijft mee aan de code',
            'Verdeelt dagelijks de taken over de Developers',
            'Bewaakt het proces en neemt obstakels weg',
          ],
          answer: 'Bewaakt de waarde: wat eerst komt en waarom',
          why: 'De Product Owner is één persoon die bepaalt wat de meeste waarde heeft en dat uitlegt.',
        },
        {
          q: 'Waarom is één persoon als Product Owner én Scrum Master riskant?',
          options: [
            'Het kost te veel, want je betaalt twee salarissen voor één baan',
            'De Scrum Guide verbiedt het en certificeerders controleren het',
            'Niemand spreekt degene tegen die bepaalt wat er gebouwd wordt',
            'Je hebt dan twee keer zoveel vergaderingen',
          ],
          answer: 'Niemand spreekt degene tegen die bepaalt wat er gebouwd wordt',
          why: 'De rollen trekken verschillende kanten op: waarde en tempo tegenover een gezond proces. Gecombineerd verliest het proces meestal.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over de sprint kloppen? Vink alle juiste aan.',
          options: [
            'Een nieuwe sprint begint direct na de vorige',
            'De lengte ligt vast en is hooguit een maand',
            'Tussen twee sprints zit een week om de volgende voor te bereiden',
            'Als het werk niet af is, wordt de sprint verlengd',
            'Het team maakt in de sprint iets bruikbaars af',
          ],
          answers: [
            'Een nieuwe sprint begint direct na de vorige',
            'De lengte ligt vast en is hooguit een maand',
            'Het team maakt in de sprint iets bruikbaars af',
          ],
          why: 'Een sprint heeft een vaste lengte van hooguit een maand en daarna volgt direct de volgende. In elke sprint wordt iets bruikbaars afgemaakt; een sprint wordt niet verlengd.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je legt een nieuw team uit hoe Scrum het werk verdeelt. Koppel elk begrip aan wat erbij hoort.',
          pairs: [
            [
              'Product Owner',
              'Eén persoon, geen commissie',
            ],
            [
              'Scrum Master',
              'Helpt team en organisatie, en is niet de baas van het team',
            ],
            [
              'Developers',
              'Niet alleen programmeurs: ook testers en analisten horen erbij',
            ],
            [
              'Verantwoordelijkheid',
              'Waarvoor je zorgt, geen rang of functietitel',
            ],
          ],
          why: 'De Product Owner is één persoon, de Scrum Master helpt in plaats van te commanderen, Developers worden bepaald door het werk en niet door een functietitel, en een verantwoordelijkheid is iets waarvoor je zorgt.',
        },
      ],
      situation: {
        scene: 'Een fabrikant van hydraulische cilinders start een Scrum-team voor een nieuw planningssysteem. De IT-manager zegt in de kick-off (het startoverleg): “Ik ben Product Owner en Scrum Master, dat is wel zo efficiënt. De planners hoeven niet bij de sprints te zijn, ik weet wat ze willen.”',
        ask: 'Wat stel je voor?',
        model: '“Snap ik, je wilt snelheid. Twee risico’s: wie houdt jou een spiegel voor als het proces gaat schuren, en hoe weten we zeker wat de planners nodig hebben? Mijn voorstel: maak de hoofdplanner Product Owner, of laat hem in elke sprintreview het werk proberen. En wijs iemand anders aan als Scrum Master, bijvoorbeeld uit het Lean-team. Jij houdt de regie op budget en prioriteiten met de directie.”',
        rubric: [
          'Erkent zijn wens voor snelheid',
          'Benoemt waarom de rollen botsen en waarom de planners erbij moeten',
          'Stelt een concrete verdeling voor waarin hij een rol houdt',
        ],
        pushback: {
          lines: [
            '“De planners hebben geen tijd voor IT-gedoe. Ze moeten plannen.”',
            '“Een Scrum Master is toch gewoon iemand die de vergaderingen regelt? Dat kan ik er makkelijk bij doen.”',
          ],
          model: '“Klopt, hun tijd is schaars. Daarom vraag ik geen dagen, maar één uur per twee weken in de review, om te proberen wat er gebouwd is. Dat voorkomt maanden verkeerd werk. En een Scrum Master is meer dan vergaderingen: hij zorgt dat obstakels weggaan, ook als jij zelf het obstakel bent.”',
          rubric: [
            'Maakt de vraag aan de planners klein en concreet',
            'Legt uit wat een Scrum Master echt doet',
            'Durft te zeggen dat de manager zelf een obstakel kan zijn',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een sprint is en welke drie verantwoordelijkheden een Scrum Team heeft.',
      terms: [
        {
          term: 'Scrum',
          def: 'Een raamwerk om in een klein team complexe producten te maken, in sprints van hooguit een maand. Beschreven in de Scrum Guide.',
        },
        {
          term: 'Sprint',
          def: 'Een vaste werkperiode van hooguit een maand, vaak twee weken, waarin het team iets bruikbaars afmaakt.',
        },
        {
          term: 'Scrum Team',
          def: 'Een klein team, meestal tien mensen of minder: één Product Owner, één Scrum Master en Developers.',
        },
        {
          term: 'Product Owner',
          def: 'Eén persoon die de waarde van het product bewaakt: wat het team eerst doet en waarom.',
        },
        {
          term: 'Scrum Master',
          def: 'Helpt team en organisatie Scrum goed te gebruiken en ruimt obstakels op. Geen baas van het team.',
        },
        {
          term: 'Developers',
          def: 'Mensen die een product bouwen, zoals programmeurs, testers en analisten. In Scrum: degenen in het Scrum Team die het werk maken.',
        },
      ],
    },
    {
      id: 'pm.agile.events',
      gist: 'Scrum kent vijf events met een vaste timebox: de sprint, met daarin Sprint Planning, Daily Scrum, Sprint Review en Sprint Retrospective.',
      title: 'De vijf events van Scrum',
      pre: [
        {
          q: 'Hoe lang duurt de Daily Scrum, het dagelijkse overleg van de Developers, volgens de Scrum Guide?',
          options: [
            '5 minuten',
            '15 minuten',
            '45 minuten',
            'Een uur',
          ],
          answer: '15 minuten',
          why: 'De Daily Scrum heeft een timebox van 15 minuten, elke werkdag van de sprint op dezelfde tijd en plek.',
        },
      ],
      parts: [
        {
          id: 'timeboxes',
          title: 'Vijf events en timeboxes',
          teach: [
            'Scrum kent vijf events: vaste momenten om te plannen, te inspecteren en bij te sturen. De sprint zelf is het eerste; die bevat de andere vier.\n\nElk event heeft een timebox: een maximale duur die vastligt. Voor een sprint van een maand geeft de Guide: Sprint Planning hooguit 8 uur, Daily Scrum 15 minuten, Sprint Review hooguit 4 uur, Sprint Retrospective hooguit 3 uur. Bij kortere sprints zijn ze “meestal korter”.',
          ],
          why: [
            'Een vaste maximumduur dwingt een event om bij de kern te blijven. Zonder timebox lopen overleggen uit en blijft er minder tijd over om het werk af te maken.',
          ],
          simpler: [
            'Denk aan een bordspel met een zandloper voor elke beurt. Spelers weten dat ze hun zet moeten doen voordat het zand op is. Zo kan geen beurt eindeloos duren en blijft het spel in beweging.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'planning',
          title: 'Sprint Planning',
          teach: [
            'De Sprint Planning opent de sprint. Het hele Scrum Team beantwoordt drie vragen. Waarom is deze sprint waardevol? Daaruit komt het sprintdoel (Sprint Goal). Wat kan er deze sprint af? De Developers kiezen werk van de lijst. Hoe gaan we dat doen? Ze knippen het in stukken van meestal een dag of minder.\n\nDe Developers bepalen hoeveel ze aannemen. De Product Owner zegt wat het belangrijkst is, niet hoeveel erin moet.',
          ],
          why: [
            'De drie vragen bouwen op elkaar: eerst het doel, dan de keuze, dan de aanpak. De Developers voeren het werk uit, dus zij weten hoeveel erin past; de Product Owner kent de waarde en zegt wat het belangrijkst is.',
          ],
          simpler: [
            'Denk aan het inpakken van een koffer voor een weekend. Je bedenkt wat het doel van de reis is, kiest wat erin moet en ziet hoe het past. Alleen wie de koffer inpakt kent de ruimte, dus een ander kan niet bepalen hoeveel erin gaat.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'daily',
          title: 'De Daily Scrum',
          teach: [
            'De Daily Scrum is een overleg van 15 minuten voor de Developers, elke werkdag op dezelfde tijd en plek. Ze kijken hoe het gaat richting het sprintdoel en passen hun plan voor de komende dag aan.\n\nHet is geen statusoverleg voor een manager. De drie vaste vragen “wat deed ik gisteren, wat doe ik vandaag, wat zit in de weg” stonden in oudere versies; sinds 2020 kiest het team zelf de vorm.',
          ],
          why: [
            'Een kort overleg elke dag houdt het plan dicht bij de werkelijkheid: een afwijking komt binnen een dag aan het licht. Het is voor de Developers zelf, dus het is geen verantwoording aan een manager.',
          ],
          simpler: [
            'Denk aan de korte overdracht op een ziekenhuisafdeling bij het begin van de dienst. Verpleegkundigen zeggen kort wat er speelt en wat vandaag moet. Het is voor het team zelf om de dag te regelen, niet om verslag uit te brengen aan de directeur.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'review',
          title: 'De Sprint Review',
          teach: [
            'De Sprint Review sluit het werk van de sprint af. Het team laat belanghebbenden (stakeholders) zien wat er af is, en samen bespreken ze wat er nu het meest waardevol is. Het is een werksessie, geen presentatie met slides.\n\nDe Guide zegt er iets belangrijks bij: de review is nooit een poort om iets live te zetten. Wat af is, mag eerder in gebruik.',
          ],
          why: [
            'Mensen reageren op iets wat ze kunnen zien en aanraken, niet op een verhaal. Daarom laat het team werkende resultaten zien, en praten belanghebbenden mee over wat nu het meest waard is.',
          ],
          simpler: [
            'Denk aan de pasbeurt bij de kleermaker. Je ziet het pak, voelt waar het knelt en zegt wat anders moet. Een foto van het pak levert nooit dezelfde reactie op.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'retro',
          title: 'De Retrospective en een voorbeeld',
          teach: [
            'De Sprint Retrospective is het laatste event: het team kijkt hoe het werkte, wat goed ging en wat beter kan, en kiest de belangrijkste verbeteringen. Die mogen direct op de lijst voor de volgende sprint.\n\nVoor jou: dit is de kaizenmotor van Scrum. Een retrospective zonder één concrete actie is als een kaizenbord zonder eigenaar. Refinement, het verfijnen van de lijst met werk, is overigens geen event; dat gebeurt doorlopend.',
          ],
          why: [
            'Een team verbetert alleen als het zelf stilstaat bij hoe het werkt en een concrete verandering kiest. Een verbetering die op de lijst voor de volgende sprint komt, wordt ook echt gedaan.',
          ],
          simpler: [
            'Denk aan een bakker die aan het eind van de week opschrijft wat er mis was met het brood en het recept aanpast. Alleen wat is opgeschreven, komt volgende week echt in de oven. Goede voornemens zonder aantekening verdwijnen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een MES-team bij een drankenproducent werkt in sprints van 2 weken, 10 werkdagen. De Guide geeft timeboxes voor een maand en zegt dat ze bij kortere sprints meestal korter zijn. Het team halveert ze, een gangbare vuistregel:\n\nMaandag week 1: Sprint Planning, hooguit 4 uur in plaats van 8. Elke werkdag om 9:00: Daily Scrum, 15 minuten bij het bord. Vrijdag week 2: Sprint Review, hooguit 2 uur, met de ploegleiders van de vullijnen. Daarna de Sprint Retrospective, hooguit 1,5 uur.\n\nTijd in Daily Scrums per sprint: 10 dagen × 15 minuten = 150 minuten, 2,5 uur per persoon.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in teams: “Die stand-up loopt altijd uit tot drie kwartier, want de manager wil van iedereen een update.”',
      recall: [
        {
          q: 'Zes Developers werken in een sprint van drie weken. Eén dag is een feestdag, dus de sprint telt 14 werkdagen. Elke Daily Scrum duurt de volle 15 minuten. Hoeveel uur besteden de zes er deze sprint samen aan?',
          options: [
            '3,5 uur',
            '31,5 uur',
            '21 uur',
            '1,5 uur',
          ],
          answer: '21 uur',
          why: '14 werkdagen × 15 minuten = 210 minuten, ofwel 3,5 uur per persoon. Voor zes Developers is dat 21 uur. De Daily Scrum is op werkdagen, dus de feestdag telt niet mee.',
        },
        {
          q: 'Wat is de maximale duur van de Sprint Planning bij een sprint van een maand?',
          options: [
            '1 uur',
            '4 uur',
            '8 uur',
            '2 dagen',
          ],
          answer: '8 uur',
          why: 'De Guide geeft hooguit 8 uur voor een sprint van een maand; bij kortere sprints meestal minder.',
        },
        {
          q: 'Wat is de Sprint Review?',
          hint: 'Vraag je af wat er bekeken wordt, en wie daar iets aan heeft.',
          options: [
            'Een beoordeling waarin de manager de output van de Developers over de sprint bespreekt',
            'Een werksessie met belanghebbenden over wat af is en wat nu komt',
            'De goedkeuringspoort waar wijzigingen door moeten voordat ze live mogen',
            'Een presentatie met slides over voortgang, percentages en budget',
          ],
          answer: 'Een werksessie met belanghebbenden over wat af is en wat nu komt',
          why: 'Volgens de Guide een werksessie, en uitdrukkelijk geen poort om iets live te zetten.',
        },
        {
          q: 'Wie bepaalt in de Sprint Planning hoeveel werk de sprint in gaat?',
          options: [
            'De Product Owner',
            'De manager',
            'De Scrum Master',
            'De Developers',
          ],
          answer: 'De Developers',
          why: 'De Product Owner zegt wat het belangrijkst is; de Developers kiezen hoeveel ze kunnen afmaken.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over de Sprint Retrospective kloppen? Vink alle juiste aan.',
          options: [
            'Refinement is het vijfde event van Scrum',
            'De Sprint Retrospective is het laatste event van de sprint',
            'Een retrospective hoeft geen concrete verbetering op te leveren',
            'Het team kiest de belangrijkste verbeteringen',
            'Verbeteringen mogen direct op de lijst voor de volgende sprint',
            'Het team kijkt terug op hoe het werkte: wat goed ging en wat beter kan',
          ],
          answers: [
            'De Sprint Retrospective is het laatste event van de sprint',
            'Het team kiest de belangrijkste verbeteringen',
            'Verbeteringen mogen direct op de lijst voor de volgende sprint',
            'Het team kijkt terug op hoe het werkte: wat goed ging en wat beter kan',
          ],
          why: 'De retrospective sluit de sprint af: het team kijkt terug, kiest verbeteringen en zet ze direct op de lijst. Refinement is geen event en een retrospective zonder concrete actie is als een kaizenbord zonder eigenaar.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elk event aan wat er gebeurt.',
          pairs: [
            [
              'Sprint Planning',
              'Het team kiest werk voor de sprint en bedenkt hoe het dat doet',
            ],
            [
              'Daily Scrum',
              'De Developers passen hun plan voor de komende dag aan',
            ],
            [
              'Sprint Review',
              'Belanghebbenden en team bespreken wat af is en wat nu het meest waard is',
            ],
            [
              'Sprint Retrospective',
              'Het team kiest verbeteringen van de eigen werkwijze',
            ],
          ],
          why: 'Elk event heeft een eigen doel: plannen, dagelijks bijsturen, het resultaat bespreken en de werkwijze verbeteren.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van elektromotoren loop je mee met het ERP-team. De Daily Scrum duurt elke dag 45 minuten. De afdelingsmanager staat erbij en vraagt iedere Developer om een uitgebreide update. De Scrum Master zegt niets.',
        ask: 'Wat zeg je, en tegen wie?',
        model: 'Na afloop tegen de Scrum Master: “Wat is volgens jou het doel van de Daily Scrum?” Dan samen naar de manager: “Je wilt weten hoe het gaat, en dat is terecht. Mag het team de 15 minuten voor zichzelf houden, gericht op het sprintdoel? Jij krijgt het echte beeld in de Sprint Review, en wil je tussendoor iets weten, dan kijk je op het bord of vraag je de Product Owner. Dat scheelt het team elke dag een half uur.”',
        rubric: [
          'Spreekt eerst de Scrum Master aan op zijn rol',
          'Erkent de informatiebehoefte van de manager',
          'Biedt de manager een ander kanaal en noemt de winst in tijd',
        ],
        pushback: {
          lines: [
            '“Als ik er niet bij ben, weet ik niet wat ze doen. Ik ben verantwoordelijk voor dit project.”',
            '“Vijftien minuten is te kort voor zeven mensen. Dan komen problemen niet op tafel.”',
          ],
          model: '“Je blijft verantwoordelijk, en je informatie wordt beter: in de review zie je werkende software, geen verhalen. Grote problemen bespreken ze direct na de Daily Scrum, met wie nodig is. De 15 minuten zijn om af te stemmen, niet om op te lossen. Probeer het drie weken; zie je dan minder, dan kijken we opnieuw.”',
          rubric: [
            'Laat zien dat de manager beter geïnformeerd wordt, niet slechter',
            'Legt het verschil uit tussen afstemmen en oplossen',
            'Stelt een begrensde proef voor',
          ],
        },
      },
      sayIt: 'Noem in 60 seconden de vijf Scrum-events en het doel van elk, met het maximum voor een sprint van een maand en wat gangbaar is bij twee weken.',
      terms: [
        {
          term: 'Timebox',
          def: 'Een vaste maximale duur voor een event. Is de tijd op, dan stopt het event.',
        },
        {
          term: 'Sprint Planning',
          def: 'Opent de sprint: waarom is deze sprint waardevol, wat kan er af, en hoe gaan we dat doen. Hooguit 8 uur bij een sprint van een maand.',
        },
        {
          term: 'Daily Scrum',
          def: 'Dagelijks overleg van 15 minuten waarin de Developers hun plan richting het sprintdoel bijstellen.',
        },
        {
          term: 'Sprint Review',
          def: 'Werksessie aan het eind van de sprint: het team laat zien wat af is en bepaalt met belanghebbenden wat nu het meest waardevol is.',
        },
        {
          term: 'Sprint Retrospective',
          def: 'Laatste event van de sprint: het team kijkt hoe het werkte en kiest verbeteringen. Hooguit 3 uur bij een sprint van een maand.',
        },
      ],
    },
    {
      id: 'pm.agile.artefacts',
      gist: 'Elk van de drie artefacten heeft een toezegging: Product Backlog met Product Goal, Sprint Backlog met Sprint Goal, Increment met Definition of Done.',
      title: 'De drie artefacten en hun toezeggingen',
      pre: [
        {
          q: 'Een Developer meldt dat een functie “klaar” is: de code is geschreven. Wanneer telt het werk volgens de Scrum Guide echt als af?',
          options: [
            'Als de code is geschreven en de Developer er tevreden over is',
            'Als de Product Owner de functie persoonlijk heeft goedgekeurd',
            'Als het voldoet aan de Definition of Done van het team',
            'Als de sprint voorbij is, in welke staat het ook is',
          ],
          answer: 'Als het voldoet aan de Definition of Done van het team',
          why: 'Af is wat voldoet aan de gedeelde Definition of Done. Alleen zulk werk mag worden opgeleverd.',
        },
      ],
      parts: [
        {
          id: 'productbacklog',
          title: 'Product Backlog en Product Goal',
          teach: [
            'Scrum kent drie artefacten: lijsten of resultaten die het werk zichtbaar maken. Sinds 2020 hoort bij elk artefact een toezegging (commitment): een doel of afspraak die zegt waar je naar kijkt.\n\nDe Product Backlog is de geordende lijst van alles wat het product beter kan maken; de Product Owner bepaalt de volgorde. De toezegging erbij is het Product Goal: het doel op langere termijn, waar het team sprint na sprint naartoe werkt.',
          ],
          why: [
            'Een lijst alleen zegt niets over waar je naartoe wilt. Het Product Goal geeft de lijst een richting, en de volgorde laat zien wat het product nu het meest vooruit helpt.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje met een doel erbij: de maaltijd voor het weekend. Zonder doel koop je van alles. Met een doel kun je de lijst ordenen en schrappen wat er niet aan bijdraagt.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'sprintbacklog',
          title: 'Sprint Backlog en Sprint Goal',
          teach: [
            'De Sprint Backlog is het plan van de Developers voor deze sprint: het gekozen werk, plus hoe ze het gaan doen. Het is van de Developers en verandert tijdens de sprint als ze iets leren.\n\nDe toezegging erbij is het Sprint Goal: het ene doel van deze sprint. Het geeft focus en ruimte. Blijkt een gekozen item te groot, dan kan de scope met de Product Owner bijgesteld worden, zolang het sprintdoel overeind blijft.',
          ],
          why: [
            'Een doel geeft richting en een plan geeft de taken. Blijkt een taak niet te passen, dan verandert het plan terwijl het doel overeind blijft; zo houdt het team ruimte zonder de focus te verliezen.',
          ],
          simpler: [
            'Denk aan een vlucht naar het zuiden. De bestemming staat vast, maar de piloot kiest onderweg een andere route als er storm is. Het doel blijft, het plan past zich aan.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'increment',
          title: 'Increment en Definition of Done',
          teach: [
            'Het Increment is een concreet stuk werkend product dat af is en bijdraagt aan het Product Goal. Er kunnen meerdere increments in één sprint ontstaan, en ze mogen eerder in gebruik.\n\nDe toezegging erbij is de Definition of Done: de gedeelde afspraak wanneer werk echt af is, bijvoorbeeld getest, gedocumenteerd en geïnstalleerd op de testomgeving. Werk dat daar niet aan voldoet, mag niet worden opgeleverd of in de review getoond. Het gaat terug naar de Product Backlog.',
          ],
          why: [
            'Zonder gedeelde afspraak over af zegt iedereen iets anders. Wordt alleen werk getoond en opgeleverd dat voldoet, dan is wat zichtbaar is ook echt bruikbaar.',
          ],
          simpler: [
            'Denk aan de bagagecontrole op een luchthaven. Alleen koffers die erdoor komen, gaan het vliegtuig in. Een koffer die niet is gecontroleerd, wordt niet “bijna door” genoemd.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'cancel',
          title: 'Kwaliteitspoort en afbreken',
          teach: [
            'Voor jou als Lean-consultant: de Definition of Done is te vergelijken met een kwaliteitspoort aan het eind van een lijn. Wat niet door de poort komt, telt niet als output. Half werk verstoppen kan dan niet meer.\n\nWordt het Sprint Goal zinloos, bijvoorbeeld omdat de fabriek een project stopt, dan mag alleen de Product Owner de sprint afbreken. Dat gebeurt zelden.',
          ],
          why: [
            'Het Sprint Goal is de reden van de sprint. Wordt die reden zinloos, dan is doorwerken verspilling, en alleen wie de waarde bewaakt kan dat beoordelen: de Product Owner.',
          ],
          simpler: [
            'Denk aan een fair om geld in te zamelen voor het schoolplein. Wordt het plein plotseling gesloten, dan heeft de fair geen zin meer. Alleen de organisator beslist om af te blazen.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Fouten, vragen en een voorbeeld',
          teach: [
            'Typische fouten: een Product Backlog van 400 items die niemand overziet; een Sprint Backlog die eigenlijk een takenlijst van de manager is; een Definition of Done die alleen “code geschreven” zegt, zodat testen naar later schuift.\n\nScherpe vragen: “Wat is het Product Goal, in één zin?” “Wat is het doel van deze sprint?” “Mag ik jullie Definition of Done zien, en wordt die ook gebruikt?”',
          ],
          why: [
            'Een lijst die niemand overziet en een takenlijst van de manager sturen niets. Een doel in één zin en een gedeelde afspraak over af laten snel zien of de artefacten echt gebruikt worden.',
          ],
          simpler: [
            'Denk aan een garage zo vol dat je niets meer vindt. Vraag je: wat heb ik vandaag nodig, dan weet je wat vooraan hoort. Een berg waar niemand doorheen komt, is geen voorraad maar een probleem.',
          ],
          example: {
            kind: 'faded',
            text: 'Een team bouwt een koppeling tussen de weegschalen in een vleesverwerkende fabriek en het MES. Product Goal: “Elke partij krijgt automatisch het juiste gewicht in het MES, zonder handwerk.” Sprint Goal van sprint 4: “De weegschaal van lijn 1 stuurt gewichten naar het MES.”\n\nDefinition of Done: getest met echte weegdata, gecontroleerd door kwaliteit, geïnstalleerd op de acceptatieomgeving (een kopie van het echte systeem om op te testen).\n\nEinde sprint: 5 items gekozen. 3 voldoen aan de Definition of Done. Item 4 is geschreven maar niet door kwaliteit gecontroleerd. Item 5 is niet begonnen.',
            ask: 'Wat laat het team in de Sprint Review zien, wat gebeurt er met items 4 en 5, en is het Sprint Goal gehaald?',
            reveal: 'Alleen de 3 items die voldoen aan de Definition of Done komen in de review. Items 4 en 5 gaan terug naar de Product Backlog; de Product Owner bepaalt waar ze in de volgorde komen. Of het Sprint Goal gehaald is, hangt af van wat de 3 items doen: sturen de gewichten van lijn 1 al naar het MES, dan is het doel bereikt, ook al ging niet al het gekozen werk mee. Daarom is een sprintdoel sterker dan een lijst met taken.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in reviews: “Deze is eigenlijk ook klaar, alleen nog even testen. Zullen we hem toch laten zien?”',
      recall: [
        {
          q: 'Elk artefact in Scrum heeft een toezegging die het scherp houdt. Welke toezegging hoort bij de Product Backlog?',
          options: [
            'Het Sprint Goal',
            'De Definition of Done',
            'Het Product Goal',
            'Het Product Increment',
          ],
          answer: 'Het Product Goal',
          why: 'Product Backlog en Product Goal; Sprint Backlog en Sprint Goal; Increment en Definition of Done.',
        },
        {
          q: 'Het plan voor de komende sprint staat in de Sprint Backlog. Van wie is die Sprint Backlog?',
          options: [
            'Van de Developers',
            'Van de Product Owner',
            'Van de Scrum Master',
            'Van de manager',
          ],
          answer: 'Van de Developers',
          why: 'Het is hun plan voor de sprint. Ze passen het aan als ze iets leren.',
        },
        {
          q: 'Wat gebeurt er met werk dat niet voldoet aan de Definition of Done?',
          options: [
            'Het wordt toch getoond, met de kanttekening dat het testen nog loopt',
            'Het telt voor de helft mee in de voortgang van de sprint',
            'Het schuift automatisch door naar de volgende sprint, bovenaan de lijst',
            'Het wordt niet getoond en gaat terug naar de Product Backlog',
          ],
          answer: 'Het wordt niet getoond en gaat terug naar de Product Backlog',
          why: 'Het mag niet worden opgeleverd of in de review getoond. Zo blijft half werk zichtbaar als half werk, net als bij een kwaliteitspoort aan het eind van een lijn. De Product Owner bepaalt waar het in de volgorde komt.',
        },
        {
          q: 'Halverwege een sprint is het Sprint Goal zinloos geworden en doorgaan heeft geen nut meer. Wie mag een sprint afbreken?',
          options: [
            'De Scrum Master',
            'Alleen de Product Owner',
            'De Developers samen',
            'De IT-manager',
          ],
          answer: 'Alleen de Product Owner',
          why: 'De Guide geeft die bevoegdheid alleen aan de Product Owner, en alleen als het Sprint Goal zinloos is geworden.',
        },
        {
          kind: 'order',
          q: 'Zet de artefacten in de volgorde waarin werk erdoorheen gaat.',
          items: [
            'Product Backlog: de geordende lijst van alles wat het product beter kan maken',
            'Sprint Backlog: het gekozen werk voor deze sprint',
            'Increment: een concreet stuk werkend product dat af is',
          ],
          why: 'Werk begint op de Product Backlog, de Developers kiezen er een deel van voor de Sprint Backlog, en wat voldoet aan de Definition of Done wordt een Increment.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Je kijkt naar de artefacten van een team. Welke situaties wijzen op een zwak artefact? Vink alle juiste aan.',
          options: [
            'Het Sprint Goal zegt in één zin wat de sprint oplevert',
            'Niemand overziet de Product Backlog van honderden items',
            'De Product Owner bepaalt de volgorde van de Product Backlog',
            'De Sprint Backlog is eigenlijk een takenlijst van de manager',
            'De Definition of Done bevat geen testen',
          ],
          answers: [
            'Niemand overziet de Product Backlog van honderden items',
            'De Sprint Backlog is eigenlijk een takenlijst van de manager',
            'De Definition of Done bevat geen testen',
          ],
          why: 'Een backlog die niemand overziet, een Sprint Backlog van de manager en een Definition of Done zonder testen zijn zwakke plekken. Een duidelijk Sprint Goal en een Product Owner die de volgorde bepaalt horen er juist bij.',
        },
      ],
      situation: {
        scene: 'Sprint Review bij een fabrikant van liftonderdelen. Het team toont acht schermen voor een nieuw kwaliteitssysteem. Bij vijf ervan zegt de teamleider: “Deze zijn functioneel klaar, alleen het testen loopt nog.” De kwaliteitsmanager knikt tevreden. Jij hebt de Definition of Done aan de muur zien hangen: “getest door kwaliteit”.',
        ask: 'Wat doe je, nu of na afloop?',
        model: 'Na afloop, met de Scrum Master en de Product Owner: “Volgens jullie Definition of Done zijn er drie schermen af, niet acht. Als we er acht laten zien, denkt de kwaliteitsmanager dat we verder zijn dan we zijn. Kunnen we volgende sprint minder beginnen en meer afmaken, en testen eerder in de sprint zetten? Dan klopt wat we tonen met wat er echt werkt.”',
        rubric: [
          'Kiest een moment en publiek waarop niemand gezichtsverlies lijdt',
          'Verwijst naar de eigen Definition of Done van het team',
          'Stelt een concrete verandering voor in hoe het werk loopt',
        ],
        pushback: {
          lines: [
            '“Als we alleen drie schermen laten zien, lijkt het alsof we niks gedaan hebben.”',
            '“Testen is toch een formaliteit? De code is goed.”',
          ],
          model: '“Ik snap dat het wrang voelt. Maar vijf schermen die nog kunnen falen zijn een risico, geen resultaat. Liever drie die werken en een eerlijk beeld, dan acht en een verrassing bij de livegang. En als testen echt een formaliteit is, gaat het snel; dan is er geen reden om het uit te stellen.”',
          rubric: [
            'Erkent het gevoel van het team',
            'Benoemt half werk als risico in plaats van resultaat',
            'Pakt het argument “testen is een formaliteit” bij de kern',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden de drie artefacten van Scrum uit, elk met zijn toezegging.',
      terms: [
        {
          term: 'Product Backlog',
          def: 'De geordende lijst van alles wat het product beter kan maken. De Product Owner bepaalt de volgorde.',
        },
        {
          term: 'Product Goal',
          def: 'Het doel van het product op langere termijn; de toezegging bij de Product Backlog.',
        },
        {
          term: 'Sprint Backlog',
          def: 'Het plan van de Developers voor de sprint: het gekozen werk en hoe ze het doen.',
        },
        {
          term: 'Sprint Goal',
          def: 'Het ene doel van de sprint; de toezegging bij de Sprint Backlog. Geeft focus en ruimte.',
        },
        {
          term: 'Increment',
          def: 'Een concreet stuk werkend product dat af is en bijdraagt aan het Product Goal.',
        },
        {
          term: 'Definition of Done',
          def: 'De gedeelde afspraak wanneer werk echt af is; de toezegging bij het Increment.',
        },
      ],
    },
    {
      id: 'pm.agile.scrumfail',
      gist: 'Scrum gaat vaak mis door een proxy Product Owner, een mini-waterval of ScrumBut; de Guide zegt dat Scrum alleen als geheel werkt.',
      title: 'Scrum in het echt: wat misgaat en wat je vraagt',
      pre: [
        {
          q: 'Staan user stories, story points of velocity in de Scrum Guide van 2020?',
          options: [
            'Ja, de drie zijn verplicht',
            'Story points wel, de rest niet',
            'Nee, geen van drieën',
            'User stories wel, de rest niet',
          ],
          answer: 'Nee, geen van drieën',
          why: 'De Guide spreekt alleen van Product Backlog-items. Stories en points zijn populaire aanvullingen, geen onderdeel van Scrum.',
        },
      ],
      parts: [
        {
          id: 'changes',
          title: 'Wat 2020 veranderde',
          teach: [
            'De Scrum Guide van 2020 veranderde een paar dingen die je in oudere teams nog tegenkomt. Het aparte “Development Team” verdween: er is één Scrum Team, om wij-zij-denken tussen Product Owner en bouwers te stoppen.\n\nZelforganiserend werd zelfsturend (self-managing): het team bepaalt zelf wie wat doet, wanneer en hoe. Het Product Goal en de drie toezeggingen kwamen erbij. En de Guide werd minder voorschrijvend: de drie vaste vragen van de Daily Scrum en de vuistregel van 10% tijd voor refinement verdwenen.',
            'Veel populaire praktijken staan níet in de Guide: user stories, story points, velocity, burndown charts. Ze kunnen helpen, maar wie zegt “dat moet volgens Scrum”, heeft het mis.\n\nDe Guide noemt burndowns en vergelijkbare grafieken nuttig, maar zegt dat ze empirisme niet vervangen: kijken naar wat er echt af is.',
          ],
          why: [
            'Een raamwerk dat minder voorschrijft, laat teams zelf kiezen hoe ze werken. Wat niet in de Guide staat, is dus een keuze van het team en geen regel van Scrum.',
            'Stories, points en velocity zijn hulpmiddelen die teams er zelf bij pakken. Wie ze een regel noemt, verwart een hulpmiddel met het raamwerk.',
          ],
          simpler: [
            'Denk aan de huisregels van een sportclub die telkens worden bijgewerkt. Oude, gedetailleerde regels die niemand volgde, verdwijnen. De club stuurt op doelen en laat de leden zelf bepalen hoe ze trainen.',
            'Denk aan een restaurant waar een stropdas niet verplicht is. Veel gasten dragen er toch een omdat dat netjes lijkt. Wie dan zegt dat het van het restaurant moet, heeft het mis.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'faults',
          title: 'Bekende fouten',
          teach: [
            'Bekende fouten. De proxy Product Owner: iemand zonder mandaat die elke beslissing moet navragen bij de echte baas. Dat vertraagt alles. De Scrum Master als secretaris: notuleert, plant vergaderingen, maar pakt geen obstakels aan.\n\nEn de mini-waterval: week 1 analyseren, week 2 bouwen, en testen schuift naar de volgende sprint. Dan heb je een waterval in hokjes van twee weken, met alle nadelen.',
          ],
          why: [
            'Elke afwijking legt het werk of de macht verkeerd: zonder mandaat wacht elk besluit, een secretaris lost niets op, en fases na elkaar zetten het risico weer aan het eind van de sprint.',
          ],
          simpler: [
            'Denk aan een loket waar de medewerker voor elke vraag naar de chef moet lopen. De rij groeit, want elk besluit duurt even lang als een wandeling. De klant heeft niets aan een loket zonder bevoegdheid.',
          ],
          ask: [
            'r1',
            'r2',
          ],
        },
        {
          id: 'scrumbut',
          title: 'ScrumBut',
          teach: [
            'ScrumBut is de term voor “we doen Scrum, maar…”: maar zonder retrospective, maar met sprints van drie maanden, maar zonder Product Owner. De Guide zegt het zelf: Scrum is onveranderlijk als geheel; alleen delen gebruiken kan, maar dan heet het geen Scrum.\n\nDat is geen dogma om het dogma. Elk weggelaten onderdeel haalt een stuk van de feedbacklus weg: zonder review geen klantreactie, zonder retrospective geen verbetering.',
          ],
          why: [
            'Elk onderdeel van Scrum sluit een stuk van de feedbacklus: plannen, bouwen, laten zien, terugkijken. Haal je een onderdeel weg, dan ontbreekt precies die vorm van leren, ook al noem je het nog Scrum.',
          ],
          simpler: [
            'Denk aan een brug met een gat in het wegdek. Bijna de hele brug staat er nog, maar je kunt er niet overheen. Zo is Scrum zonder onderdelen geen Scrum meer, want het deel dat leert ontbreekt.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'scan',
          title: 'Een team scannen',
          teach: [
            'Waar experts over discussiëren: sommige ervaren coaches vinden dat teams na een paar jaar de Guide moeten ontgroeien; anderen zien dat “ontgroeien” vaak terugvallen betekent. Er is weinig hard onderzoek naar wat Scrum oplevert ten opzichte van andere aanpakken; veel van wat je hoort is ervaring, geen bewijs.\n\nVragen die werken: “Wanneer heeft een retrospective voor het laatst iets veranderd?” “Kan de Product Owner zelf beslissen?” “Hoeveel werk uit de vorige sprint was echt af?”',
          ],
          why: [
            'Wie een team scant, wil weten of de feedbacklus echt draait. Vragen over wat de retrospective veranderde, wie beslist en wat echt af was, leggen dat snel bloot.',
          ],
          simpler: [
            'Denk aan de periodieke keuring van een auto. De monteur kijkt niet naar de lak maar naar remmen en verlichting, omdat daar het gevaar zit. Zo kijk je bij een team naar wat echt werkt, niet naar hoe netjes het eruitziet.',
          ],
          example: {
            kind: 'faded',
            text: 'Je doet een korte scan bij het ERP-team van een fabrikant van bouwmaterialen. Ze “doen Scrum” al 6 maanden, maar de directie ziet weinig vooruitgang. Wat je ziet:\n\n1. De Product Owner is een businessanalist die elke keuze voorlegt aan de financieel directeur; dat duurt gemiddeld 8 werkdagen.\n2. Elke sprint: week 1 analyse, week 2 bouwen, testen in de volgende sprint.\n3. De retrospectives leveren al 5 sprints dezelfde punten op: “testomgeving traag”, “eisen onduidelijk”.\n4. De Scrum Master plant vooral vergaderingen.',
            ask: 'Welke twee punten pak je als eerste aan, en waarom die?',
            reveal: 'Eerst punt 1, de proxy Product Owner: 8 werkdagen wachten op een besluit, in een sprint van 10 werkdagen, betekent dat bijna elk besluit pas in de volgende sprint komt. Geef de Product Owner mandaat binnen afgesproken grenzen, of maak de financieel directeur Product Owner voor een paar uur per week. Dan punt 3: een retrospective zonder actie is een gebroken verbeterlus. Laat de Scrum Master de trage testomgeving als obstakel boven het team escaleren, met een eigenaar en datum. Punt 2 lost deels op als de testomgeving sneller wordt.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in teams: “We doen Scrum, maar dan zonder retrospective. Daar hebben we geen tijd voor.”',
      recall: [
        {
          q: 'De Scrum Guide van 2020 noemt het Scrum Team “zelfsturend”. Welke term gebruikten eerdere edities?',
          options: [
            'Zelforganiserend, door het team',
            'Hiërarchisch',
            'Gestuurd door de Product Owner',
            'Gestuurd door de Scrum Master',
          ],
          answer: 'Zelforganiserend, door het team',
          why: 'Zelfsturend gaat verder: het team bepaalt wie wat doet, wanneer en hoe.',
        },
        {
          q: 'Een team spreekt over zijn “proxy Product Owner”. Welke omschrijving past daar het best bij?',
          hint: 'Kijk naar het woord proxy: namens wie handelt zo iemand, en hoe ver reikt dat?',
          options: [
            'Een tweede Product Owner die invalt in de vakanties',
            'Iemand zonder mandaat die elke beslissing moet navragen',
            'Een Product Owner die bij de leverancier in dienst is in plaats van bij de klant',
            'Een Product Owner die de backlog beheert maar nooit met gebruikers praat',
          ],
          answer: 'Iemand zonder mandaat die elke beslissing moet navragen',
          why: 'Elk besluit wacht dan op iemand anders, en het team staat stil of gokt.',
        },
        {
          lintOk: 'Hybride is een echte term uit een eerdere les die hier verkeerd geplakt kan worden op fases in een sprint.',
          q: 'Een team analyseert in week 1, bouwt in week 2 en test in de volgende sprint. Hoe heet dat?',
          options: [
            'Kanban',
            'Een hybride aanpak',
            'Refinement',
            'Een mini-waterval',
          ],
          answer: 'Een mini-waterval',
          why: 'De fases staan nog steeds na elkaar; alleen de hokjes zijn kleiner. Werk is aan het eind van de sprint niet af.',
        },
        {
          q: 'Een team nam 20 items mee in de sprint, en testen hoort bij zijn Definition of Done. Aan het eind zijn er 13 gebouwd en getest, 4 gebouwd maar nog niet getest en 3 niet gestart. Welk deel van de items is echt af?',
          options: [
            '65%',
            '85%',
            '76%',
            '35%',
          ],
          answer: '65%',
          why: 'Alleen de 13 gebouwde en geteste items zijn af: 13 / 20 = 65%. Ongetest werk is nog niet af, en de niet gestarte items blijven in het totaal van 20 staan.',
        },
        {
          kind: 'match',
          q: 'Koppel elk weggelaten onderdeel aan wat er dan ontbreekt.',
          pairs: [
            [
              'Geen Sprint Review',
              'De reactie van belanghebbenden op wat af is',
            ],
            [
              'Geen retrospective',
              'Verbetering van de eigen werkwijze',
            ],
            [
              'Sprints van drie maanden',
              'Een kort ritme: het doel veroudert en problemen blijven verborgen',
            ],
          ],
          why: 'Zonder review geen klantreactie, zonder retrospective geen verbetering, en een lange sprint rekt de feedbacklus op.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Je scant een team dat zegt Scrum te doen. Welke vragen helpen om te zien of het echt werkt? Vink alle juiste aan.',
          options: [
            'Wanneer heeft een retrospective voor het laatst iets veranderd?',
            'Hoeveel story points haalt het team per sprint?',
            'Kan de Product Owner zelf beslissen?',
            'Hoeveel werk uit de vorige sprint was echt af?',
            'Welke tool gebruiken jullie voor het bord?',
          ],
          answers: [
            'Wanneer heeft een retrospective voor het laatst iets veranderd?',
            'Kan de Product Owner zelf beslissen?',
            'Hoeveel werk uit de vorige sprint was echt af?',
          ],
          why: 'De goede vragen gaan over of de feedbacklus draait: wat de retrospective veranderde, of de Product Owner mandaat heeft en hoeveel echt af was. Punten en tools zeggen daar niets over.',
        },
      ],
      situation: {
        scene: 'De operationeel directeur van een fabrikant van keukens vraagt je: “Ons IT-team doet al een jaar Scrum. Ze zijn vrolijk, maar ik zie niks veranderen in de fabriek. Moeten we ermee stoppen?” Hij heeft twintig minuten.',
        ask: 'Welke vragen stel je om in twintig minuten een beeld te krijgen?',
        model: '“Wat is er het afgelopen kwartaal in de fabriek echt in gebruik genomen? Wie is de Product Owner, en kan die zelf beslissen? Komen er mensen van de vloer bij de Sprint Review? En wat is er veranderd door een retrospective?” Vaak blijkt dat het team prima werkt, maar dat de fabriek niet aan tafel zit. Dan is het antwoord niet stoppen, maar de vloer erbij halen en sturen op wat er in gebruik is.',
        rubric: [
          'Vraagt naar resultaat in gebruik, niet naar activiteit',
          'Toetst mandaat van de Product Owner en betrokkenheid van de vloer',
          'Geeft een richting in plaats van een ja of nee op stoppen',
        ],
        pushback: {
          lines: [
            '“Ik heb geen tijd om bij reviews te zitten. Daar heb ik een IT-manager voor.”',
            '“Volgens mij is Scrum gewoon een manier voor IT om geen deadlines te hoeven halen.”',
          ],
          model: '“Jij hoeft er niet te zitten, wel iemand die jouw fabriek kent, zoals een productieleider, één uur per twee weken. En deadlines kunnen prima: spreek een datum af voor wat er minimaal live moet. Dan zie je elke twee weken of het team daar naartoe beweegt, in plaats van na een jaar.”',
          rubric: [
            'Vraagt geen tijd van de directeur zelf maar van een vertegenwoordiger',
            'Laat zien dat deadlines en Scrum samengaan',
            'Maakt voortgang voor hem zichtbaar en controleerbaar',
          ],
        },
      },
      sayIt: 'Noem in 60 seconden drie signalen dat een team Scrum doet zonder de opbrengst, en wat je bij elk zou vragen.',
      terms: [
        {
          term: 'Zelfsturend',
          def: 'Het team bepaalt zelf wie wat doet, wanneer en hoe. Vervangt sinds 2020 “zelforganiserend” in de Scrum Guide.',
        },
        {
          term: 'Proxy Product Owner',
          def: 'Iemand die Product Owner heet maar geen mandaat heeft en elke beslissing moet navragen.',
        },
        {
          term: 'Mini-waterval',
          def: 'Analyseren, bouwen en testen na elkaar binnen of over sprints, zodat werk aan het eind van een sprint niet af is.',
        },
        {
          term: 'ScrumBut',
          def: '“We doen Scrum, maar…”: Scrum met weggelaten onderdelen, waardoor stukken van de feedbacklus verdwijnen.',
        },
      ],
    },
    {
      id: 'pm.agile.stories',
      gist: 'Een user story is “Als [rol] wil ik [iets], zodat [waarde]”: een kaartje voor een gesprek, met acceptatiecriteria die het toetsbaar maken.',
      title: 'User stories: werk beschrijven vanuit de gebruiker',
      pre: [
        {
          q: 'Welke beschrijving van werk zegt het meest over waarom het nodig is?',
          options: [
            '“Maak een databasetabel voor stilstandsoorzaken met code, omschrijving en lijn”',
            '“Als ploegleider wil ik de top 3 stopoorzaken, zodat de overdracht kort blijft”',
            '“Bouw scherm 4 zoals beschreven in hoofdstuk 3 van het eisendocument”',
            '“Verbeter de stilstandsrapportage zodat die beter en sneller is dan nu”',
          ],
          answer: '“Als ploegleider wil ik de top 3 stopoorzaken, zodat de overdracht kort blijft”',
          why: 'Het zegt wie het nodig heeft, wat die wil en waarom. “Verbeter de stilstandsrapportage” heeft wel een “zodat”, maar “beter en sneller” is geen reden die iemand kan controleren.',
        },
      ],
      parts: [
        {
          id: 'template',
          title: 'Het sjabloon',
          teach: [
            'Een user story is een korte beschrijving van iets wat een gebruiker wil, in de woorden van die gebruiker. Het gangbare sjabloon wordt meestal toegeschreven aan het Britse bedrijf Connextra, rond 2001: “Als [rol] wil ik [iets], zodat [waarde].”\n\nBijvoorbeeld: “Als operator van lijn 3 wil ik bij een stilstand met twee tikken een oorzaak kiezen, zodat de ploegleider weet waar de tijd heen ging.” Het “zodat” is het belangrijkste deel: het zegt waarom.',
          ],
          why: [
            'Een beschrijving vanuit de gebruiker zegt wie iets nodig heeft en waarom. Dan kan het team zelf de oplossing kiezen, in plaats van een voorgeschreven techniek te bouwen.',
          ],
          simpler: [
            'Denk aan een gast die de receptie belt: “Ik heb een rustige kamer nodig, want ik moet morgen vroeg presenteren.” De receptie weet nu waarom en kan de beste kamer zoeken. “Geef me die kamer” zegt niets over het doel.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'threecs',
          title: 'De drie C’s',
          teach: [
            'Een story is geen specificatie. Ron Jeffries, een van de bedenkers van Extreme Programming (een vroege agile methode), beschreef in 2001 de drie C’s.\n\nCard: de story past op een kaartje, als geheugensteun. Conversation: de details komen uit een gesprek tussen gebruikers en bouwers. Confirmation: afspraken hoe je controleert dat het werkt. Het kaartje is dus een belofte van een gesprek, geen contract.',
          ],
          why: [
            'Een kaartje is te klein voor alle details, en dat is de bedoeling: de details komen uit het gesprek, waar vragen en misverstanden direct opgelost worden. De afspraak over controleren laat later zien of het klopt.',
          ],
          simpler: [
            'Denk aan het label op een verhuisdoos: “keuken”. Het zegt waar de doos hoort, niet wat erin zit. Wat precies erin zit, vraag je aan wie de doos inpakte, op het moment van uitpakken.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'criteria',
          title: 'Acceptatiecriteria',
          teach: [
            'Die controle-afspraken heten acceptatiecriteria: concrete, toetsbare voorwaarden waaraan de story moet voldoen om geaccepteerd te worden.\n\nVoor de stilstand-story: “De keuzelijst toont hooguit 8 oorzaken.” “Kiezen kan met werkhandschoenen aan.” “De keuze staat binnen 1 minuut in het overzicht van de ploegleider.” Zonder zulke criteria weet niemand wanneer de story af is, en begint de discussie pas bij de oplevering.',
          ],
          why: [
            'Zonder vooraf afgesproken controle weet niemand wanneer een story af is, en begint de discussie pas bij de oplevering. Een toetsbare voorwaarde maakt van een mening een controle.',
          ],
          simpler: [
            'Denk aan een rijexamen. De examinator controleert dingen die van tevoren bekend zijn, zoals stoppen bij rood en de spiegels gebruiken. Je weet vooraf wat geslaagd betekent, dus achteraf is er geen ruzie.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'epic',
          title: 'Epics en backlog-items',
          teach: [
            'Een epic is een grote story die te groot is voor één sprint, zoals “Als plantmanager wil ik OEE (Overall Equipment Effectiveness: beschikbaarheid × prestatie × kwaliteit) per lijn zien.” Een epic knip je later in kleinere stories.\n\nStories en epics zijn soorten Product Backlog-items: de items op de geordende lijst met werk. De Scrum Guide schrijft geen vorm voor; user stories zijn een populaire keuze, geen verplichting.',
          ],
          why: [
            'Een groot idee past niet in één sprint en laat zich niet schatten of opleveren. Door het te knippen ontstaan stukken die het team kan oppakken, terwijl het grote idee het overzicht houdt.',
          ],
          simpler: [
            'Denk aan het schrijven van een boek. Het boek is het grote idee en schrijf je niet zomaar even. Je schrijft hoofdstuk voor hoofdstuk, en elk hoofdstuk kun je plannen en afmaken.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Fouten en een voorbeeld',
          teach: [
            'Typische fouten: technische taken in story-jasje (“Als ontwikkelaar wil ik een database”); stories zonder “zodat”; en rollen als “de gebruiker”, terwijl een operator iets heel anders wil dan een planner.\n\nWaar experts over discussiëren: sommigen vinden het sjabloon schoolmeesterachtig en schrijven gewoon een duidelijke zin met criteria. Prima, zolang wie, wat en waarom erin staan. Vraag bij elke story: “Wie merkt het als dit af is, en waaraan?”',
          ],
          why: [
            'Een taak als “bouw een database” zegt niets over wie er iets aan heeft. Een rol als “de gebruiker” verbergt dat een operator en een planner iets heel anders willen, dus de story raakt niemand echt.',
          ],
          simpler: [
            'Denk aan een cadeau kopen voor het hele gezin zonder te vragen wat ze willen. “Voor de gezinsleden” klinkt degelijk, maar niemand is er blij mee. Je moet weten wie het krijgt en waarom.',
          ],
          example: {
            kind: 'worked',
            text: 'Een planner bij een fabrikant van stalen deuren levert een document van 30 pagina’s aan met eisen voor een nieuw planningsscherm. Jij helpt de Product Owner er stories van te maken.\n\nUit pagina 4: “Het systeem moet de bezetting van alle machines tonen.” Wie heeft dat nodig, en waarvoor? Na een gesprek van 10 minuten met de planner wordt het: “Als planner wil ik per lasrobot de bezetting voor de komende 5 werkdagen zien, zodat ik spoedorders op een robot met ruimte kan zetten.”\n\nAcceptatiecriteria: bezetting in uren per dag; rood boven de 90% van de beschikbare tijd; ververst elke 15 minuten. Van de 30 pagina’s blijven zo’n 25 stories over, en 6 pagina’s blijken niemand iets op te leveren.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in teams: “Die story is te vaag. Wat bedoelt de planner nou precies met ‘overzicht’?”',
      recall: [
        {
          q: 'Een user story heeft vaak de vorm “Als [rol] wil ik [iets], zodat [waarde]”. Wat is daarvan het belangrijkste deel?',
          options: [
            'De rol: wie het wil',
            'Het “wil ik”: wat er gebouwd wordt',
            'De schatting: hoeveel punten de story waard is',
            'Het “zodat”: waarom het nodig is',
          ],
          answer: 'Het “zodat”: waarom het nodig is',
          why: 'Het waarom helpt het team kiezen tussen oplossingen en schrappen wat niet bijdraagt.',
        },
        {
          q: 'Ron Jeffries vatte een goede user story samen in drie C’s. Waar staan die voor?',
          options: [
            'Card, Conversation, Confirmation',
            'Card, Conversation, Contract',
            'Customer, Conversation, Commitment',
            'Card, Code, Check',
          ],
          answer: 'Card, Conversation, Confirmation',
          why: 'Een kaartje als geheugensteun, de details uit een gesprek, en afspraken hoe je controleert dat het werkt.',
        },
        {
          q: 'Wat zijn acceptatiecriteria?',
          options: [
            'De handtekening van de klant onder het contract voor de story',
            'Het urenbudget dat het team voor de story afsprak',
            'Concrete, toetsbare voorwaarden waaraan een story moet voldoen',
            'De plek van de story in de volgorde van de backlog',
          ],
          answer: 'Concrete, toetsbare voorwaarden waaraan een story moet voldoen',
          why: 'Ze maken duidelijk wanneer de story af is, nog voordat het team begint.',
        },
        {
          q: 'Wat is een epic?',
          hint: 'Vergelijk het met een story: waarom zou een team iets een andere naam geven?',
          options: [
            'Een story die af is en in de review is getoond',
            'Een story te groot voor één sprint, die je later knipt',
            'Een bug met de hoogste prioriteit op de backlog',
            'De stories die in één sprint worden afgerond',
          ],
          answer: 'Een story te groot voor één sprint, die je later knipt',
          why: 'Epics houden het overzicht op hoofdlijnen; de kleinere stories zijn wat het team echt oppakt.',
        },
        {
          kind: 'all',
          q: 'Welke voorbeelden zijn typische fouten in user stories? Vink alle juiste aan.',
          options: [
            'Een technische taak in het jasje van een story: “Als ontwikkelaar wil ik een database”',
            'Een story met een rol, een wens en een waarom',
            'Een story zonder “zodat”',
            'Acceptatiecriteria die vooraf zijn afgesproken',
            'De rol “de gebruiker” voor operators en planners samen',
          ],
          answers: [
            'Een technische taak in het jasje van een story: “Als ontwikkelaar wil ik een database”',
            'Een story zonder “zodat”',
            'De rol “de gebruiker” voor operators en planners samen',
          ],
          why: 'Typische fouten: technische taken in story-jasje, stories zonder waarom en een rol die te algemeen is. Een volledige story met criteria is juist goed.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Zet de delen van een user story in de volgorde van het sjabloon.',
          items: [
            'Als [rol]',
            'wil ik [iets]',
            'zodat [waarde]',
          ],
          why: 'Het sjabloon begint bij wie het nodig heeft, zegt dan wat die wil en eindigt met het waarom.',
        },
      ],
      situation: {
        scene: 'Een kwaliteitsmanager bij een fabrikant van medische hulpmiddelen stuurt het IT-team een mail: “We hebben een betere afwijkingenregistratie nodig. Graag voor het eind van het kwartaal.” De Product Owner vraagt jou om mee te denken hoe hij dit op de backlog zet.',
        ask: 'Hoe help je hem er bruikbare stories van te maken?',
        model: '“Laten we eerst met de kwaliteitsmanager en twee mensen die afwijkingen melden praten. Wie meldt, wie beoordeelt, wat gaat er nu mis? Daaruit maken we stories met een zodat, bijvoorbeeld: als operator wil ik een afwijking met foto melden vanaf de lijn, zodat kwaliteit binnen een uur kan beslissen. Per story spreken we acceptatiecriteria af. De hele wens zetten we als epic bovenaan, zodat het grote doel zichtbaar blijft.”',
        rubric: [
          'Gaat in gesprek met de echte gebruikers voordat er iets wordt opgeschreven',
          'Geeft een voorbeeldstory met rol, wens en waarom',
          'Noemt acceptatiecriteria en de epic als overkoepeling',
        ],
        pushback: {
          lines: [
            '“Ik heb geen tijd voor gesprekken. Ik heb het toch duidelijk gezegd: een betere registratie?”',
            '“Kunnen jullie niet gewoon het systeem van onze andere vestiging kopiëren?”',
          ],
          model: '“Dat snap ik. Een half uur met jou en één melder bespaart ons weken bouwen van iets wat net niet past. En die andere vestiging is een goed startpunt: laten we hun scherm meenemen in dat gesprek en kijken wat bij jullie anders is.”',
          rubric: [
            'Maakt de tijdsvraag klein en laat de winst zien',
            'Gebruikt het voorstel om te kopiëren als startpunt',
            'Houdt vast aan het gesprek met een echte gebruiker',
          ],
        },
      },
      sayIt: 'Schrijf hardop een user story met drie acceptatiecriteria voor een operator op een productielijn, en leg uit waarom het zodat-deel ertoe doet.',
      terms: [
        {
          term: 'User story',
          def: 'Een korte beschrijving van wat een gebruiker wil en waarom, vaak als: “Als [rol] wil ik [iets], zodat [waarde].”',
        },
        {
          term: 'Drie C’s',
          def: 'Card, Conversation, Confirmation: een story is een geheugensteun, details komen uit een gesprek, en er zijn afspraken hoe je controleert.',
        },
        {
          term: 'Acceptatiecriteria',
          def: 'Concrete, toetsbare voorwaarden waaraan een story moet voldoen om geaccepteerd te worden.',
        },
        {
          term: 'Epic',
          def: 'Een story die te groot is voor één sprint en later in kleinere stories wordt geknipt.',
        },
      ],
    },
    {
      id: 'pm.agile.refine',
      gist: 'Refinement knipt backlog-items verticaal in kleine, schatbare stukken die elk iets werkends opleveren; INVEST is de checklist voor een goede story.',
      title: 'Refinement: de backlog klaar maken',
      pre: [
        {
          lintOk: 'Knippen in database, logica en scherm is precies de horizontale fout die de les noemt.',
          q: 'Een story is zo groot dat het team er vier sprints over zou doen. Wat doe je in refinement?',
          options: [
            'Laten staan en het team er vier sprints voor geven',
            'Aan de meest ervaren ontwikkelaar geven om alleen af te maken',
            'Opdelen in een databasedeel, een logicadeel en een schermdeel',
            'Knippen in kleinere stories die elk op zichzelf werken',
          ],
          answer: 'Knippen in kleinere stories die elk op zichzelf werken',
          why: 'Volgens de Scrum Guide is een item klaar voor selectie als het team het binnen één sprint af kan krijgen. Dus knip je grote stories, maar zo dat elk stuk werkt voor de gebruiker: alleen een databasedeel levert niemand iets op.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat refinement is',
          teach: [
            'Refinement is het doorlopend verfijnen van de Product Backlog: items in kleinere, preciezere stukken knippen, details en acceptatiecriteria toevoegen, en de grootte inschatten. Het is geen apart Scrum-event; de meeste teams plannen er een vast moment voor, vaak een of twee uur per week.\n\nDe Developers die het werk gaan doen, schatten de grootte. De Product Owner legt uit wat er nodig is en waarom.',
          ],
          why: [
            'Een item dat te vaag of te groot is, houdt de Sprint Planning op. Door de lijst doorlopend te verfijnen ligt er altijd klaar werk om te kiezen. De Developers schatten, want zij weten wat het werk inhoudt.',
          ],
          simpler: [
            'Denk aan een kapsalon waar de agenda vooraf is ingedeeld: wie komt wanneer en voor welke behandeling. Zonder duidelijke agenda staat het team ter plekke uit te zoeken wat iedereen wil, en wachten klanten.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'invest',
          title: 'INVEST',
          teach: [
            'Een bekende checklist voor een goede story is INVEST, van Bill Wake uit 2003. Independent: zo los mogelijk van andere stories. Negotiable: details zijn bespreekbaar. Valuable: levert de gebruiker iets op. Estimable: het team kan de grootte inschatten. Small: past ruim in een sprint. Testable: je kunt controleren of hij werkt.\n\nScoort een story slecht op een letter, dan weet je wat je in refinement moet doen.',
          ],
          why: [
            'Elke letter noemt een eigenschap waardoor een story soepel door een sprint komt. Scoort een story slecht op een letter, dan wijst die letter direct de reparatie aan.',
          ],
          simpler: [
            'Denk aan de checklist voor een logeerkamer: schoon beddengoed, een handdoek, een lamp naast het bed. Ontbreekt er iets, dan weet je meteen wat nog moet gebeuren voordat de gast komt.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'splitting',
          title: 'Story splitsen',
          teach: [
            'Het lastigste is story splitsen: een grote story knippen in kleinere die elk nog steeds iets werkends opleveren. Niet horizontaal knippen in lagen (database, logica, scherm), want dan levert geen stuk iets op voor de gebruiker.\n\nWel verticaal, als plakjes van een taart: per stap in het werkproces, per regel, per lijn of per soort product. Eerst de eenvoudigste variant, dan de uitzonderingen.',
          ],
          why: [
            'Een story in lagen knippen levert pas aan het eind iets op voor de gebruiker, dus feedback blijft uit. Een plakje door alle lagen werkt al en laat zien of de aanpak klopt, ook al is het klein.',
          ],
          simpler: [
            'Denk aan een lasagne. Alleen de bovenste laag eten is geen maaltijd, maar een hoekje door alle lagen heen smaakt al naar het geheel. Zo moet elk stuk van een story door alle lagen heen werken.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'ready',
          title: 'Definition of Ready en ordenen',
          teach: [
            'Veel teams gebruiken een Definition of Ready: een checklist wanneer een story klaar is om in een sprint te gaan, zoals “acceptatiecriteria bekend, afhankelijkheden geregeld”. Die staat níet in de Scrum Guide. Pas op dat het geen nieuwe poort wordt waar alles voor blijft wachten.\n\nOrdenen is het bepalen van de volgorde van de backlog. De Product Owner doet dat op waarde, risico en afhankelijkheden: vaak eerst wat veel oplevert of veel onzekerheid wegneemt.',
          ],
          why: [
            'Een checklist vooraf voorkomt dat een story halverwege vastloopt, maar een strenge checklist wordt zelf een obstakel. Wat veel oplevert of veel onzekerheid wegneemt komt vooraan, want daar valt het meeste te leren.',
          ],
          simpler: [
            'Denk aan de ingang van een pretpark: een kaartje is genoeg om binnen te komen. Eist de ingang ook nog allerlei extra bewijzen, dan staat er een rij die niet meer weg te krijgen is.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'mistakes',
          title: 'Valkuilen en een voorbeeld',
          teach: [
            'Voor jou als Lean-consultant: refinement lijkt op werkvoorbereiding (work preparation) in onderhoud. Een klus die zonder onderdelen en tekening de vloer op gaat, loopt vast; een story zonder criteria ook.\n\nTypische fouten: refinement als lange vergadering met het hele team over items voor over een half jaar; of helemaal geen refinement, zodat de Sprint Planning uren duurt. Vraag: “Zijn de bovenste items op de backlog klaar voor de komende twee sprints?”',
          ],
          why: [
            'Een klus zonder onderdelen en tekening loopt vast op de vloer, een story zonder criteria ook. Te lang vergaderen over verre items verspilt tijd, want wat over een half jaar gebouwd wordt, verandert intussen.',
          ],
          simpler: [
            'Denk aan het plannen van vakanties. De boeking voor volgende week heeft details nodig, de reis van later dit jaar nog niet. Wie nu alles van later uitzoekt, verspilt moeite, want prijzen en plannen veranderen nog.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een fabrikant van kozijnen staat op de backlog: “Als planner wil ik dat het systeem alle orders automatisch over de zaagmachines verdeelt, zodat ik geen uur per dag puzzel.” Het team schat dat op 3 sprints.\n\nIn refinement knip je verticaal. Story 1: verdelen over 1 zaagmachine, alleen standaardprofielen. Story 2: over alle 3 zaagmachines. Story 3: spoedorders gaan voor. Story 4: rekening houden met omsteltijd (de tijd om een machine om te bouwen naar een ander profiel).\n\nStory 1 past in één sprint, en de planner kan er na 2 weken al op één machine mee werken. Het team leert direct of de verdeelregels kloppen.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat engineers zeggen: “Knip hem eerst op één machine en alleen standaardprofielen. Die uitzonderingen komen daarna.”',
      recall: [
        {
          lintOk: 'Specific komt uit SMART, een ezelsbrug die bijna iedereen kent; daarom is de verwisseling geloofwaardig.',
          q: 'INVEST is een geheugensteun om te toetsen of een user story goed is. Waar staat de S in voor?',
          options: [
            'Small: past ruim in een sprint',
            'Specific: duidelijk beschreven',
            'Simple: geen technisch risico',
            'Sprint-ready: verfijnd en geschat',
          ],
          answer: 'Small: past ruim in een sprint',
          why: 'Independent, Negotiable, Valuable, Estimable, Small, Testable.',
        },
        {
          q: 'Welke manier van knippen levert per stuk iets werkends op?',
          options: [
            'Horizontaal: eerst de database, dan de logica, dan het scherm',
            'Verticaal: per stap, regel of variant, door alle lagen heen',
            'Per ontwikkelaar, zodat iedereen een eigen stuk heeft',
            'Per week, zodat elk stuk precies in de agenda past',
          ],
          answer: 'Verticaal: per stap, regel of variant, door alle lagen heen',
          why: 'Elk verticaal plakje kan een gebruiker al proberen. Een databaselaag alleen levert niemand iets op.',
        },
        {
          lintOk: 'De Guide heeft artefacten en toezeggingen; wie niet weet dat het er drie zijn, kan een vierde geloven.',
          q: 'Staat de Definition of Ready in de Scrum Guide?',
          options: [
            'Nee, het is een gangbare aanvulling',
            'Ja, als vierde artefact',
            'Ja, als toezegging bij de Sprint Backlog',
            'Ja, als onderdeel van de Daily Scrum',
          ],
          answer: 'Nee, het is een gangbare aanvulling',
          why: 'De Guide zegt alleen dat items klaar zijn om te kiezen als ze binnen één sprint af kunnen. De checklist is een teamafspraak.',
        },
        {
          lintOk: 'De manager die het budget draagt laat schatten is in bedrijven gewoon; de Guide legt het bij de Developers.',
          q: 'Wie schat de grootte van backlog-items volgens de Scrum Guide?',
          options: [
            'De Product Owner, die de waarde kent',
            'De Scrum Master, die het proces bewaakt',
            'De Developers die het werk gaan doen',
            'De manager, die het budget draagt',
          ],
          answer: 'De Developers die het werk gaan doen',
          why: 'Zij weten het best wat het werk inhoudt. De Product Owner kan helpen door afwegingen uit te leggen.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over refinement kloppen? Vink alle juiste aan.',
          options: [
            'Refinement is het zesde event van Scrum',
            'Refinement gebeurt doorlopend en is geen apart event',
            'De Developers schatten de grootte van items',
            'De Definition of Ready is verplicht volgens de Scrum Guide',
            'Zonder refinement kan de Sprint Planning uren duren',
          ],
          answers: [
            'Refinement gebeurt doorlopend en is geen apart event',
            'De Developers schatten de grootte van items',
            'Zonder refinement kan de Sprint Planning uren duren',
          ],
          why: 'Refinement is doorlopend werk en geen event; de Developers schatten. Zonder refinement kost de Sprint Planning veel tijd. De Definition of Ready staat niet in de Guide.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Zet de stappen van een story splitsen in de goede volgorde.',
          items: [
            'Een grote story verticaal knippen, per stap, regel, lijn of soort',
            'De eenvoudigste variant als eerste story nemen',
            'Daarna de uitzonderingen als aparte stories oppakken',
          ],
          why: 'Je knipt verticaal zodat elk stuk iets werkends oplevert, begint met de eenvoudigste variant en pakt dan de uitzonderingen.',
        },
      ],
      situation: {
        scene: 'Refinement bij het MES-team van een fabrikant van autostoelen. Bovenaan de backlog staat: “Volledige traceerbaarheid van elk onderdeel in elke stoel.” Het team kijkt er al een half uur naar en zegt: “Dat is minstens drie maanden.” De Product Owner wil hem toch in de volgende sprint.',
        ask: 'Hoe help je het gesprek verder?',
        model: '“Wat is het kleinste stuk traceerbaarheid waar de fabriek nu al iets aan heeft?” Bijvoorbeeld: voor één veiligheidskritisch onderdeel, de gordelspanner, op één lijn het serienummer koppelen aan de stoel. Dat kan in één sprint en geeft kwaliteit direct een antwoord bij een terugroepactie. Dan per stap uitbreiden: meer onderdelen, meer lijnen, leveranciersgegevens. De Product Owner kiest de volgorde op risico.',
        rubric: [
          'Zoekt het kleinste verticale plakje met echte waarde',
          'Kiest een voorbeeld op basis van risico',
          'Laat zien hoe het daarna stap voor stap uitbreidt',
        ],
        pushback: {
          lines: [
            '“Halve traceerbaarheid is waardeloos. De klant eist alles.”',
            '“Als we zo klein beginnen, moeten we later alles ombouwen.”',
          ],
          model: '“De klant eist uiteindelijk alles, akkoord. Maar met het meest kritische onderdeel eerst verklein je nu al het grootste risico, en leer je hoe de koppeling op de vloer werkt. Ombouwen voorkom je door het eerste plakje meteen goed te bouwen voor uitbreiding. Over drie maanden alles tegelijk is het grootste risico.”',
          rubric: [
            'Erkent het einddoel van de klant',
            'Legt uit dat het eerste plakje risico verkleint en leren oplevert',
            'Pakt de zorg over ombouwen concreet aan',
          ],
        },
      },
      sayIt: 'Neem een grote wens uit een fabriek en knip hem hardop in vier verticale stories, eenvoudigste eerst.',
      terms: [
        {
          term: 'Refinement',
          def: 'Doorlopend de Product Backlog verfijnen: knippen, details en criteria toevoegen, grootte inschatten.',
        },
        {
          term: 'INVEST',
          def: 'Checklist voor een goede story: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
        },
        {
          term: 'Story splitsen',
          def: 'Een grote story verticaal knippen in kleinere die elk iets werkends opleveren.',
        },
        {
          term: 'Definition of Ready',
          def: 'Een teamafspraak wanneer een story klaar is om in een sprint te gaan. Staat niet in de Scrum Guide.',
        },
        {
          term: 'Ordenen',
          def: 'De volgorde van de backlog bepalen op waarde, risico en afhankelijkheden. Taak van de Product Owner.',
        },
      ],
    },
    {
      id: 'pm.agile.points',
      gist: 'Schat relatief in story points en bespreek grote verschillen in planning poker; gebruik de spreiding van velocity, niet één gemiddelde.',
      title: 'Story points, planning poker en velocity',
      pre: [
        {
          q: 'Een team schat stories in story points. Wat meten die punten?',
          hint: 'Een team geeft punten voordat het de uren kent. Wat kan het dan al wel inschatten?',
          options: [
            'Uren werk per persoon, afgerond op hele dagen',
            'De waarde van de story voor de klant, in euro’s of punten',
            'Grootte ten opzichte van andere stories, onzekerheid inbegrepen',
            'Het aantal regels code dat de story ongeveer nodig heeft',
          ],
          answer: 'Grootte ten opzichte van andere stories, onzekerheid inbegrepen',
          why: 'Story points zijn relatief: werk, complexiteit en onzekerheid samen, vergeleken met andere stories. Een 5 is ongeveer twee keer zo groot als een 2 of 3. Het zijn bewust geen uren.',
        },
      ],
      parts: [
        {
          id: 'relative',
          title: 'Relatief schatten',
          teach: [
            'Mensen zijn slecht in absoluut schatten (“hoeveel uur?”), maar redelijk in vergelijken (“is dit groter of kleiner dan dat?”). Relatief schatten gebruikt dat: je vergelijkt nieuw werk met werk dat je kent.\n\nStory points zijn een getal voor de relatieve grootte van een story: hoeveel werk, hoe complex en hoe onzeker samen. Een story van 8 is ongeveer vier keer zo groot als een van 2. Punten zijn per team; de 5 van team A is niet de 5 van team B.',
          ],
          why: [
            'Vergelijken lukt ons beter dan absoluut schatten, want je hebt een ankerpunt. Punten hangen daarom aan het team dat ze maakte: een 5 betekent alleen iets ten opzichte van de andere stories van dat team.',
          ],
          simpler: [
            'Denk aan jassen kopen. Je meet niet elke jas na, maar zegt dat deze groter is dan die. Vergelijken gaat snel en klopt meestal. Maar maat M bij het ene merk is niet maat M bij het andere.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'fibonacci',
          title: 'De Fibonacci-reeks',
          teach: [
            'Teams kiezen meestal uit een aangepaste Fibonacci-reeks: 1, 2, 3, 5, 8, 13, 20, 40, 100. De gaten worden groter naarmate de getallen groeien, omdat je bij groot werk ook minder precies kunt zijn. Twijfel tussen 8 en 13 betekent: het is groot en onzeker, knip hem misschien.\n\nPunten komen uit Extreme Programming: “ideale dagen” werden hernoemd, omdat opdrachtgevers niet snapten waarom een ideale dag zo’n drie echte dagen kostte. Ron Jeffries schreef in 2019, half als grap, dat hij ze misschien heeft bedacht en dat het hem nu spijt.',
          ],
          why: [
            'Een reeks met groeiende gaten voorkomt schijnnauwkeurigheid: bij groot werk is het verschil tussen 14 en 15 niet te schatten. Twijfel tussen twee getallen wijst op werk dat groot en onzeker is.',
          ],
          simpler: [
            'Denk aan hoe je een afstand noemt: “een stukje lopen”, “een flink eind fietsen”, “een lange rit”. Hoe verder weg, hoe grover de stappen. Nauwkeuriger doen zou alleen schijnzekerheid geven.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'poker',
          title: 'Planning poker',
          teach: [
            'Planning poker is een manier om samen te schatten, beschreven door James Grenning in 2002. Ieder heeft kaarten met de reeks. De Product Owner leest een story voor, iedereen kiest stil een kaart, en dan draait iedereen tegelijk de eigen kaart om.\n\nLiggen ze ver uiteen, zeg 3 en 13, dan leggen de hoogste en laagste uit waarom. Juist dat gesprek is de waarde: de een ziet een risico dat de ander mist. Daarna nog een ronde.',
          ],
          why: [
            'Als iedereen stil kiest en tegelijk onthult, kopieert niemand de ander. Een groot verschil laat zien dat de een iets weet of ziet wat de ander mist, en dat gesprek maakt het schatten waardevol.',
          ],
          simpler: [
            'Denk aan een jury bij een talentenshow die tegelijk scores omhoog houdt. Niemand kan de ander napraten. Loopt een score ver uiteen, dan leggen die juryleden uit wat ze hoorden.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'velocity',
          title: 'Velocity als bandbreedte',
          teach: [
            'Velocity is het aantal punten dat een team per sprint afmaakt, volgens de Definition of Done. Over meerdere sprints geeft dat een bandbreedte (range) voor hoe veel werk er in de komende sprints past.\n\nGebruik de spreiding, niet één gemiddelde. Een team dat 18 tot 30 punten haalt, plan je niet op 30. Velocity werkt alleen als de punten van hetzelfde team komen en de manier van schatten stabiel blijft.',
          ],
          why: [
            'Velocity is een meting uit het verleden van dit team. Zolang het werk en de manier van schatten gelijk blijven, zegt het wat er in de komende sprints past. Een gemiddelde verbergt de spreiding.',
          ],
          simpler: [
            'Denk aan een bezorger die dagelijks pakketten afgeeft: de ene dag veel, de andere weinig. Wie belooft dat alles morgen is afgeleverd op basis van de beste dag, schiet vaak tekort.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'target',
          title: 'Geen productiviteitsmaat',
          teach: [
            'Voor jou als Lean-consultant: velocity lijkt op output per ploeg, maar het is geen productiviteitsmaat. Zodra een manager er een doel van maakt, gaan teams ruimer schatten en stijgt velocity zonder dat er meer af is.\n\nWaar experts over discussiëren: sommigen tellen liever gewoon items, omdat dat net zo goed voorspelt als punten wanneer de items klein en ongeveer even groot zijn. Vraag: “Waarvoor gebruiken we deze punten, en wie kijkt ernaar?”',
          ],
          why: [
            'Zodra velocity een doel wordt, wint de maat het van het werk: schatten wordt ruimer en het getal stijgt zonder dat er meer af is. Items tellen werkt even goed als ze klein en ongeveer even groot zijn.',
          ],
          simpler: [
            'Denk aan een stappenteller. Wie een doel krijgt van een aantal stappen, gaat met de teller schudden in plaats van wandelen. De teller stijgt, de gezondheid niet.',
          ],
          example: {
            kind: 'faded',
            text: 'Een team bij een fabrikant van trekhaken bouwt een klantenportaal. Velocity in de laatste 6 sprints van 2 weken: 21, 25, 18, 30, 24, 22 punten. Samen 140, gemiddeld 140 / 6 = 23,3 punten per sprint.\n\nVoor de eerste versie staan nog 120 punten op de backlog. De sales-directeur vraagt: “Wanneer is het klaar?”\n\nEen enkel getal (120 / 23,3 = 5,1, dus 6 sprints omdat je hele sprints nodig hebt) suggereert een zekerheid die er niet is.',
            ask: 'Reken een bandbreedte uit met de snelste en de traagste sprint. Hoeveel sprints, en hoeveel weken, wordt het?',
            reveal: 'Snelste sprint, 30 punten: 120 / 30 = 4 sprints. Traagste, 18 punten: 120 / 18 = 6,7, dus 7 sprints. Bandbreedte: 4 tot 7 sprints, oftewel 8 tot 14 weken. Waarschijnlijk 6 sprints, 12 weken. Zeg erbij: dit geldt alleen als de backlog niet groeit, en backlogs groeien bijna altijd. Spreek af om de bandbreedte na elke sprint bij te werken.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort van managers: “Team B haalt 40 punten per sprint en team A maar 25. Wat doet team A fout?”',
      recall: [
        {
          q: 'Een team maakt in vier sprints 35, 43, 19 en 39 punten af. In de derde sprint begon het ook aan een story van 8 punten die niet afkwam. Wat is de gemiddelde velocity, in punten per sprint?',
          options: [
            '36',
            '34',
            '39',
            '31',
          ],
          answer: '34',
          why: 'Alleen afgemaakte punten tellen: 35 + 43 + 19 + 39 = 136, en 136 / 4 = 34. De 8 onafgemaakte punten tel je niet mee, en de trage sprint blijft in het gemiddelde.',
        },
        {
          q: 'Welk getal komt in de gangbare aangepaste Fibonacci-reeks na 8?',
          options: [
            '13',
            '16',
            '20',
            '21',
          ],
          answer: '13',
          why: 'Het spel is 1, 2, 3, 5, 8, 13, 20, 40, 100. 20 komt na 13; 21 is het volgende getal van de echte Fibonacci-reeks, die planningskaarten afronden op 20.',
        },
        {
          q: 'Bij planning poker kiest de één 3 en de ander 13. Wat gebeurt er?',
          hint: 'Vraag je af wat zo’n groot verschil zegt over hoe elk van de twee het werk ziet.',
          options: [
            'Je neemt het gemiddelde, 8, en gaat door',
            'De Product Owner beslist',
            'De hoogste wint, voor de zekerheid',
            'Die twee leggen hun redenen uit, dan schat iedereen opnieuw',
          ],
          answer: 'Die twee leggen hun redenen uit, dan schat iedereen opnieuw',
          why: 'Het verschil wijst op een risico of misverstand. Dat gesprek is de echte waarde van samen schatten.',
        },
        {
          q: 'Waarom kun je de story points van twee teams niet vergelijken?',
          hint: 'Vergelijk met uren of meters: wat legt vast hoe groot één punt is?',
          options: [
            'Punten zijn per team geijkt: de 5 van het ene team is niet die van het andere',
            'Story points zijn vertrouwelijk en voor het team zelf bedoeld',
            'Het ene team werkt langere uren, dus de vergelijking is oneerlijk',
            'Dat kan wel, zolang beide teams even lange sprints hebben',
          ],
          answer: 'Punten zijn per team geijkt: de 5 van het ene team is niet die van het andere',
          why: 'Elk team ijkt zijn punten op eigen werk. Vergelijken leidt vooral tot ruimer schatten.',
        },
        {
          kind: 'match',
          q: 'Teams meten hun velocity, het aantal story points dat per sprint af komt. Koppel elke situatie aan de uitleg die erbij past.',
          pairs: [
            [
              'De velocity stijgt, maar er is niet meer af',
              'Een doel op de maat zet teams aan tot ruimer schatten',
            ],
            [
              'Een team plant op zijn beste sprint van 30 punten, terwijl de sprints van 18 tot 30 liepen',
              'Gebruik de spreiding van de velocity, geen enkel getal',
            ],
            [
              'Een team telt gewoon de afgemaakte items',
              'Dat voorspelt even goed als de items klein en ongeveer even groot zijn',
            ],
          ],
          why: 'Velocity als doel wordt een sturing op het getal. Punten zijn per team geijkt, en tellen van items werkt bij kleine, gelijke items even goed.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Zet de stappen van planning poker in de goede volgorde.',
          items: [
            'De Product Owner leest een story voor',
            'Iedereen kiest stil een kaart',
            'Iedereen draait tegelijk de kaart om',
            'De hoogste en de laagste leggen uit waarom',
            'Nog een ronde',
          ],
          why: 'Eerst stil kiezen en dan tegelijk omdraaien, zodat niemand de ander volgt. Bij een groot verschil volgt uitleg en een nieuwe ronde.',
        },
      ],
      situation: {
        scene: 'Je zit bij de IT-manager van een groep met drie fabrieken. Hij laat een dashboard zien: velocity per team. “Team Weert haalt 40 punten, team Venlo 25. Ik wil dat Venlo naar 40 gaat. Kun jij daar een verbetertraject van maken?”',
        ask: 'Hoe reageer je?',
        model: '“Ik help graag, maar met velocity als doel gaat het mis: punten zijn per team geijkt, dus Venlo kan morgen 40 halen door alles ruimer te schatten, zonder dat er iets meer af is. Wat wil je eigenlijk weten: of Venlo genoeg levert voor de fabriek? Laten we kijken naar wat er per maand in gebruik gaat, hoe lang een wens erover doet van vraag tot gebruik, en wat het team ophoudt. Daar zit het verbetertraject.”',
        rubric: [
          'Legt uit waarom punten niet vergelijkbaar zijn',
          'Vraagt naar de echte zorg achter het verzoek',
          'Stelt betere maten voor, zoals opgeleverd werk en doorlooptijd',
        ],
        pushback: {
          lines: [
            '“Ik moet de teams toch op íets kunnen vergelijken? Anders weet ik niet waar ik moet ingrijpen.”',
            '“Als ze allemaal dezelfde schaal gebruiken, kan het toch wel?”',
          ],
          model: '“Vergelijken kan op wat er in gebruik gaat en hoe lang het duurt, niet op punten. Een gemeenschappelijke schaal klinkt logisch, maar in de praktijk gaan teams dan schatten om goed uit te komen. Wil je weten waar je moet ingrijpen, kijk dan naar welke teams wachten op besluiten of op andere teams.”',
          rubric: [
            'Geeft hem een alternatief om te vergelijken',
            'Legt uit waarom een gedeelde schaal toch scheef gaat',
            'Wijst op wachten en afhankelijkheden als echte stuurinformatie',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een manager uit wat story points zijn en waarom velocity geen productiviteitsmaat is.',
      terms: [
        {
          term: 'Relatief schatten',
          def: 'Nieuw werk schatten door het te vergelijken met werk dat je kent, in plaats van in uren.',
        },
        {
          term: 'Story points',
          def: 'Een getal voor de relatieve grootte van een story: werk, complexiteit en onzekerheid samen. Per team geijkt.',
        },
        {
          term: 'Fibonacci-reeks',
          def: 'Bij schatten meestal 1, 2, 3, 5, 8, 13, 20, 40, 100: de gaten groeien mee met de onzekerheid.',
        },
        {
          term: 'Planning poker',
          def: 'Samen schatten met kaarten: iedereen kiest stil, tegelijk omdraaien, en bij verschil uitleggen en opnieuw.',
        },
        {
          term: 'Velocity',
          def: 'Het aantal punten dat een team per sprint echt afmaakt. Geeft een bandbreedte voor planning, geen productiviteitsmaat.',
        },
      ],
    },
    {
      id: 'pm.agile.forecast',
      gist: 'Voorspel met een kans in plaats van één datum, gebaseerd op de eigen historie van het team, bijvoorbeeld met een Monte Carlo-simulatie.',
      film: 'pm.agile.forecast',
      title: 'Voorspellen zonder schijnzekerheid',
      pre: [
        {
          q: 'Een team schat aan het begin van een project 6 maanden. Na drie maanden met werkende stukken weet het team veel meer. Wat gebeurt er volgens de onzekerheidskegel met de bandbreedte van die schatting?',
          options: [
            'Ze blijft gelijk, want de eerste schatting ligt vast',
            'Ze wordt breder, want het werk blijkt groter dan gedacht',
            'Ze wordt smaller, want er is onzekerheid weggenomen',
            'Ze verdwijnt, want het team weet het nu zeker',
          ],
          answer: 'Ze wordt smaller, want er is onzekerheid weggenomen',
          why: 'De kegel smalt als je onzekerheid wegneemt, bijvoorbeeld door werkende stukken. Tijd laten verstrijken alleen helpt niet.',
        },
      ],
      parts: [
        {
          id: 'cone',
          title: 'De onzekerheidskegel',
          teach: [
            'De onzekerheidskegel is een model van Barry Boehm uit 1981, later uitgewerkt door Steve McConnell: hoe vroeger in een project, hoe breder de bandbreedte van een schatting. Bij het eerste idee kan het werk ergens tussen 0,25 en 4 keer de schatting uitkomen; die getallen zijn grotendeels ervaringsoordeel, geen harde meting.\n\nDe kegel smalt alleen als je echt onzekerheid wegneemt, bijvoorbeeld door werkende stukken op te leveren. Tijd laten verstrijken alleen helpt niet.',
          ],
          why: [
            'In het begin weet je het minst: veel keuzes en risico’s liggen nog open. Elke keuze en elk werkend stuk haalt onzekerheid weg, en pas dan wordt de schatting nauwkeuriger.',
          ],
          simpler: [
            'Denk aan een foto die scherper wordt terwijl je de lens bijdraait. In het begin is alles vaag, later zie je de details. Wachten helpt niet: alleen draaien aan de lens maakt het beeld scherper.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'probability',
          title: 'Een kans, geen datum',
          teach: [
            'Een probabilistische voorspelling geeft geen datum, maar een kans: “85% kans dat het voor 1 maart af is.” Dat is eerlijker dan één datum, en de opdrachtgever kan zelf kiezen hoeveel zekerheid hij wil.\n\nDe basis is historische data, vaak de throughput: het aantal items dat het team per week afmaakt. Haalt het team 4 tot 8 items per week en staan er 60 open, dan is dat 60 / 8 = 7,5 tot 60 / 4 = 15 weken.',
          ],
          why: [
            'Eén datum doet alsof de toekomst vaststaat. Een kans erbij laat de opdrachtgever zelf het risico kiezen dat past, en rust op wat het team werkelijk deed: de throughput van eerdere weken.',
          ],
          simpler: [
            'Denk aan een treinbedrijf dat zegt: de meeste ritten zijn op tijd, sommige ritten hebben vertraging. Wie een vliegtuig moet halen, neemt een eerdere trein dan wie naar een verjaardag gaat.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'montecarlo',
          title: 'Monte Carlo',
          teach: [
            'Een Monte Carlo-simulatie maakt dat preciezer. De computer trekt duizenden keren willekeurig weken uit de echte historie, bijvoorbeeld 5, 7, 4, 6, en telt op tot de 60 items af zijn. Zo ontstaan duizenden mogelijke einddata.\n\nDaaruit lees je af: in 50% van de runs klaar na zoveel weken, in 85% na zoveel. Daniel Vacanti en Troy Magennis maakten dit populair in agile teams. Het werkt alleen als de manier van werken ongeveer gelijk blijft.',
          ],
          why: [
            'Eén gemiddelde verbergt dat weken verschillen. Door duizenden keren weken uit de echte historie te trekken zie je alle combinaties van goede en slechte weken, en kun je aflezen hoe vaak het werk na een bepaalde tijd af is.',
          ],
          simpler: [
            'Denk aan dobbelstenen gooien. Wil je weten hoe vaak je een bepaald totaal haalt, dan gooi je heel vaak en tel je. De uitslagen vormen samen een beeld van wat waarschijnlijk is.',
          ],
          film: true,
          ask: [
            'r3',
          ],
        },
        {
          id: 'goodhart',
          title: 'NoEstimates en Goodhart',
          teach: [
            'NoEstimates is een beweging die rond 2012 op gang kwam: stop met tijd steken in schatten van elk item, knip werk klein en voorspel met het aantal items. Critici zeggen dat je voor investeringsbeslissingen wel een grootte moet weten.\n\nEen terugkerend probleem is de wet van Goodhart: zodra een maat een doel wordt, is het geen goede maat meer. Maak je velocity of het aantal punten een doel, dan gaan mensen de maat bedienen in plaats van het werk.',
          ],
          why: [
            'Schatten kost tijd en is vaak ruwer dan de telling van afgemaakte items. Maar een maat die een doel wordt, verandert gedrag: mensen sturen op het getal in plaats van op het werk.',
          ],
          simpler: [
            'Denk aan leerlingen die alleen voor het cijfer leren. Is het cijfer het doel, dan leren ze de toets uit het hoofd in plaats van de stof te begrijpen. Het cijfer stijgt, het begrip niet.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'steering',
          title: 'Geloofwaardig voorspellen',
          teach: [
            'Voor jou: dit sluit aan op wat je over schatten met bandbreedtes weet. Het verschil is dat je hier de data van het team zelf gebruikt in plaats van een gevoel.\n\nVragen die je geloofwaardig maken in een stuurgroep: “Op welke data is deze datum gebaseerd?” “Met hoeveel procent zekerheid?” “Wat gebeurt er met de datum als de backlog met 20% groeit?” “Wanneer werken we de voorspelling bij?”',
          ],
          why: [
            'Een datum zonder bron roept vragen op die je niet kunt beantwoorden. Met de eigen data van het team en een zekerheidspercentage weet de stuurgroep hoe stevig de datum is en wat een groeiende lijst doet.',
          ],
          simpler: [
            'Denk aan de tandarts, waar de assistente zegt: meestal bent u snel aan de beurt, maar bij een spoedgeval duurt het langer. Dat is eerlijker dan een tijd noemen zonder voorbehoud.',
          ],
          example: {
            kind: 'faded',
            text: 'Een team bij een fabrikant van verpakkingsfolie vervangt het oude labelsysteem. De stuurgroep wil een livegangdatum. Nog open: 48 items, allemaal klein, gemiddeld een paar dagen werk.\n\nThroughput van de laatste 10 weken, in afgemaakte items per week: 3, 6, 5, 4, 7, 5, 6, 4, 5, 5. Samen 50, gemiddeld 5 per week.\n\nEen Monte Carlo-simulatie met 10.000 runs geeft: ongeveer 3 op de 4 runs klaar binnen 10 weken, 98% binnen 11 weken, vrijwel alle binnen 12 weken.',
            ask: 'Welke datum adviseer je de stuurgroep, en wat zeg je erbij? Controleer eerst of de uitkomst van de simulatie klopt met een snelle eigen som.',
            reveal: 'Snelle som: 48 / 5 = 9,6, dus rond 10 weken bij een gemiddelde week; dat past bij de simulatie, waarin de meeste runs in week 10 klaar zijn. Met de traagste week, 3 items: 48 / 3 = 16 weken, maar alle weken zo traag is onwaarschijnlijk. Binnen 10 weken is maar zo’n 75%, dus voor 85% zekerheid adviseer je 11 weken als toezegging. Tien weken historie is weinig, dus de echte spreiding is waarschijnlijk groter. Zeg erbij: dit geldt voor 48 items; groeit de lijst, dan schuift de datum. We werken de voorspelling elke week bij, zodat jullie een verschuiving vroeg zien.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in stuurgroepen: “Ik wil geen kansen, ik wil een datum.”',
      recall: [
        {
          q: 'Een team schat 9 maanden voor een project dat nog maar een eerste idee is. Wat is volgens de onzekerheidskegel de bovengrens van de bandbreedte?',
          options: [
            '13 maanden',
            '45 maanden',
            '2,25 maanden',
            '36 maanden',
          ],
          answer: '36 maanden',
          why: 'Bij het eerste idee loopt de bandbreedte van 0,25 tot 4 keer de schatting. De bovengrens is 4 × 9 = 36 maanden, de ondergrens 0,25 × 9 = 2,25 maanden.',
        },
        {
          lintOk: 'Een gecorrigeerde beste gok wordt vaak als voorspelling gepresenteerd; er staat geen kans bij, en dat test de vraag.',
          q: 'Een stuurgroep vraagt om een probabilistische voorspelling van de opleverdatum. Welk antwoord is dat?',
          hint: 'Een voorspelling gaat over iets wat nog niemand weet. Kijk hoe elk antwoord daarmee omgaat.',
          options: [
            'Een datum met een kans erbij, zoals 85% vóór 1 maart',
            'Een datum die het team zeker haalt, omdat hij op data rust',
            'Een schatting in story points, door het team omgerekend naar dagen',
            'De beste gok van de Product Owner, gecorrigeerd voor vakanties',
          ],
          answer: 'Een datum met een kans erbij, zoals 85% vóór 1 maart',
          why: 'De opdrachtgever ziet de onzekerheid en kiest zelf hoeveel zekerheid nodig is.',
        },
        {
          q: 'Een manager beloont teams op hun velocity, de cijfers stijgen, maar het werk wordt er niet beter van. Wat zegt de wet van Goodhart daarover?',
          options: [
            'Een team dat sneller gaat werken, maakt vanzelf meer fouten',
            'Met één maat mis je de kwaliteit, dus zet er een tweede naast',
            'Een beloning werkt pas als het team de hoogte ervan mee bepaalt',
            'Zodra een maat een doel wordt, is het geen goede maat meer',
          ],
          answer: 'Zodra een maat een doel wordt, is het geen goede maat meer',
          why: 'Mensen gaan de maat bedienen, zoals ruimer schatten om de velocity op te krikken. Het team werkt dus niet echt sneller, en een tweede maat met een beloning eraan gaat dezelfde kant op.',
        },
        {
          lintOk: 'Budget delen door weekkosten is de gewone financiële rekensom; de simulatie gebruikt de eigen throughput van het team.',
          q: 'Je simuleert met Monte Carlo wanneer de backlog af is. Waar komen de getallen in die simulatie vandaan?',
          options: [
            'Het budget gedeeld door de weekkosten',
            'Willekeurig getrokken weken uit de eigen historie van het team',
            'De schatting van de manager plus marge',
            'Een landelijk gemiddelde voor vergelijkbare IT-projecten',
          ],
          answer: 'Willekeurig getrokken weken uit de eigen historie van het team',
          why: 'De simulatie trekt duizenden keren uit de eigen throughput en telt op tot het werk af is.',
        },
        {
          kind: 'all',
          q: 'Een stuurgroep wil een datum van je team. Welke vragen maken je geloofwaardig? Vink alle juiste aan.',
          options: [
            'Op welke data is deze datum gebaseerd?',
            'Met hoeveel procent zekerheid is deze datum gegeven?',
            'Hoeveel punten moet een ontwikkelaar per sprint halen?',
            'Wanneer werken we de voorspelling bij?',
            'Welke datum hoopt de stuurgroep te horen?',
          ],
          answers: [
            'Op welke data is deze datum gebaseerd?',
            'Met hoeveel procent zekerheid is deze datum gegeven?',
            'Wanneer werken we de voorspelling bij?',
          ],
          why: 'Geloofwaardig is vragen naar de bron, de zekerheid en het bijwerken. Sturen op punten per persoon, of de datum noemen die men hoopt te horen, geeft schijnzekerheid.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elk begrip aan wat het betekent.',
          pairs: [
            [
              'Onzekerheidskegel',
              'Hoe vroeger in een project, hoe breder de bandbreedte van een schatting',
            ],
            [
              'Probabilistische voorspelling',
              'Een kans in plaats van één datum',
            ],
            [
              'Monte Carlo-simulatie',
              'Willekeurige weken uit de eigen historie, opgeteld tot het werk af is',
            ],
            [
              'NoEstimates',
              'Werk klein knippen en voorspellen met het aantal items',
            ],
          ],
          why: 'Elk begrip heeft een eigen kern: de kegel smalt met leren, een kans eerlijker dan een datum, de simulatie trekt uit de eigen historie en NoEstimates telt items.',
        },
      ],
      situation: {
        scene: 'Stuurgroep bij een fabrikant van landbouwmachines. Het nieuwe dealerportaal moet live voor de beurs in februari. De directeur vraagt de Product Owner: “Halen we februari, ja of nee?” De Product Owner kijkt naar jou; jij hebt de throughput-data van het team gezien.',
        ask: 'Wat zeg je?',
        model: '“Op basis van de laatste tien weken: met wat er nu op de lijst staat, is er zo’n 85% kans dat we half januari klaar zijn, en bijna zeker voor eind januari. Dat geeft marge voor de beurs. De grote voorwaarde is de lijst zelf: elk item dat erbij komt, schuift de datum. Mijn voorstel: we spreken nu af wat er minimaal moet staan voor de beurs, en ik laat jullie elke twee weken de bijgewerkte kans zien.”',
        rubric: [
          'Geeft een antwoord met kans, gebaseerd op data',
          'Noemt de belangrijkste voorwaarde: de scope',
          'Stelt een afspraak en ritme voor om bij te sturen',
        ],
        pushback: {
          lines: [
            '“Ik wil geen kansen, ik wil een ja of een nee. Die beurs kost ons tweehonderdduizend euro.”',
            '“Kunnen ze niet gewoon harder werken als het krap wordt?”',
          ],
          model: '“Dan is het antwoord ja, voor wat er nu op de lijst staat, en ik vertel je elke twee weken eerlijk of dat nog klopt. Harder werken helpt een week of twee, daarna gaan fouten omhoog. Wat echt helpt als het krap wordt, is schrappen. Laten we nu al kiezen wat er bij krapte als eerste uit mag.”',
          rubric: [
            'Geeft een duidelijk antwoord met de voorwaarde erbij',
            'Legt uit waarom overwerk geen oplossing is',
            'Maakt schrappen vooraf bespreekbaar',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een stuurgroep uit waarom je een datum met een kans geeft, en hoe je die kans berekent.',
      terms: [
        {
          term: 'Onzekerheidskegel',
          def: 'Model van Boehm en McConnell: hoe vroeger in een project, hoe breder de bandbreedte van een schatting, bij het eerste idee 0,25 tot 4 keer.',
        },
        {
          term: 'Probabilistische voorspelling',
          def: 'Een voorspelling met een kans erbij, zoals 85% kans klaar voor een datum, op basis van historische data.',
        },
        {
          term: 'Monte Carlo-simulatie',
          def: 'De computer trekt duizenden keren willekeurige weken uit de historie en telt op tot het werk af is; zo ontstaat een kansverdeling van einddata.',
        },
        {
          term: 'NoEstimates',
          def: 'Beweging die stopt met schatten per item: werk klein knippen en voorspellen met het aantal afgemaakte items.',
        },
        {
          term: 'Wet van Goodhart',
          def: 'Zodra een maat een doel wordt, is het geen goede maat meer.',
        },
      ],
    },
    {
      id: 'pm.agile.board',
      gist: 'Een kanbanbord maakt het werk zichtbaar zoals het echt loopt, op basis van pull; geblokkeerde kaarten laten zien waar het systeem hapert.',
      film: 'pm.agile.board',
      title: 'Kanban: het werk zichtbaar maken',
      pre: [
        {
          q: 'Een fabriek maakt een onderdeel pas als de volgende stap erom vraagt, niet op voorspelling. Hoe heet dat principe?',
          options: [
            'Push: werk gaat door zodra het af is',
            'Pull: de afname trekt de productie aan',
            'Takt: werken in het tempo van de klant',
            'Flow: werk loopt door zonder te wachten',
          ],
          answer: 'Pull: de afname trekt de productie aan',
          why: 'Bij pull begint een stap pas als de volgende stap erom vraagt. Dat voorkomt overproductie en is de basis van Kanban. Takt gaat over het tempo, flow over doorlopen zonder wachten.',
        },
      ],
      parts: [
        {
          id: 'toyota',
          title: 'Van Toyota naar kenniswerk',
          teach: [
            'Kanban komt uit het Toyota-productiesysteem van Taiichi Ohno: een kaart bij een bak onderdelen. Is de bak leeg, dan gaat de kaart terug en is dat het signaal om bij te maken. Zo trekt verbruik de productie aan, pull, en ontstaat er geen overproductie.\n\nIn kenniswerk, zoals IT en engineering, is Kanban een werkwijze om de stroom van werk zichtbaar te maken en te sturen. David Anderson maakte die vanaf 2004 bekend; zijn boek verscheen in 2010.',
          ],
          why: [
            'Een lege bak is een betrouwbaar signaal dat er vraag is. Zo wordt alleen bijgemaakt wat verbruikt is, en stapelt er geen voorraad op die niemand nodig heeft.',
          ],
          simpler: [
            'Denk aan een kruidenpotje in de keuken met een briefje erin. Is de pot leeg, dan gaat het briefje mee naar de winkel en koop je bij. Je koopt niets op voorraad: alleen wat echt op is, wordt aangevuld.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'board',
          title: 'Het kanbanbord',
          teach: [
            'De Kanban Guide van 2020 definieert Kanban als een strategie om de stroom van waarde door een proces te optimaliseren, met een visueel systeem gebaseerd op pull.\n\nHet hart is het kanbanbord: een bord met kolommen voor de stappen in het werk, bijvoorbeeld “te doen”, “analyse”, “bouwen”, “testen”, “klaar”. Elk werkitem, een stuk werk zoals een wens of een storing, is een kaart die van links naar rechts schuift.',
          ],
          why: [
            'Een kaart die van links naar rechts schuift, laat in één oogopslag zien waar het werk staat. Zo praat het team over de stroom van werk in plaats van over losse taken.',
          ],
          simpler: [
            'Denk aan het whiteboard in de keuken waarop het weekmenu staat, met kolommen voor boodschappen halen, koken en opruimen. Wie langsloopt ziet direct wat nog moet gebeuren en wat al klaar is, zonder te vragen.',
          ],
          film: true,
          ask: [
            'r1',
          ],
        },
        {
          id: 'workflow',
          title: 'Begin waar je bent',
          teach: [
            'Kanban begint waar je nu bent. Je tekent het werk zoals het echt loopt, niet zoals het op papier hoort. Er zijn geen vaste rollen of sprints; je kunt Kanban ook naast Scrum gebruiken.\n\nDe Definition of Workflow is de gedeelde afspraak over het bord: wat een werkitem is, wanneer werk begint en klaar is, welke stappen er zijn, hoe je onderhanden werk beperkt, welke regels er gelden, en hoe lang een item meestal mag duren.',
          ],
          why: [
            'Zonder gedeelde spelregels leest iedereen het bord anders: de ene noemt een kaart klaar bij de tekening, de ander pas bij de oplevering. De afspraken maken de kaarten vergelijkbaar.',
          ],
          simpler: [
            'Denk aan een wandelkaart die tekent hoe het pad echt loopt, met een legenda voor wat elk teken betekent. Wie de kaart leest, weet waar het pad begint, waar je kunt rusten en waar het eindigt.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'blocked',
          title: 'Geblokkeerde kaarten',
          teach: [
            'Een kaart die niet verder kan, door wachten op een leverancier, een besluit of een testomgeving, markeer je als geblokkeerd, vaak met een rode sticker. Geblokkeerde kaarten zijn de goudmijn van het bord: ze laten zien waar het systeem hapert.\n\nVoor jou als Lean-consultant: dit is een visueel managementbord, en een geblokkeerde kaart is als een andon, het signaal dat een lijn stilstaat.',
          ],
          why: [
            'Een kaart die stilstaat is een symptoom van een knelpunt in het systeem, niet van een luie medewerker. Door het rood te markeren kan het team de oorzaak aanpakken, zoals een leverancier die te laat is.',
          ],
          simpler: [
            'Denk aan een file op de snelweg die bij een afgesloten rijstrook begint. Auto’s staan stil, niet door de bestuurders, maar door de plek waar het stokt. Loop je de rij af tot helemaal voorin, dan zie je waar de rijstrook dicht is.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Een valkuil en een voorbeeld',
          teach: [
            'Een eerlijk verschil met Toyota: daar is een kanbankaart een signaal voor een standaardonderdeel dat steeds hetzelfde is. In kenniswerk is elk item anders, en verschilt het werk per item enorm. De kaart beschrijft werk, geen voorraad.\n\nTypische fout: een bord vol kaarten zonder grens aan hoeveel werk er tegelijk loopt. Dan is het een takenlijst aan de muur, nog geen pullsysteem. Vraag: “Wanneer telt werk hier als begonnen, en wanneer als klaar?”',
          ],
          why: [
            'Zonder grens aan het lopende werk trekt niets de productie aan en hoopt het zich op. Het bord is dan alleen een overzicht, geen systeem dat werk laat doorstromen.',
          ],
          simpler: [
            'Denk aan een wasmand die alleen maar voller raakt. Een foto van de stapel laat zien hoeveel er ligt, maar zegt niet wanneer je wast. Pas met een afspraak, zoals een volle mand betekent wassen, komt de stapel in beweging.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een machinebouwer heeft de afdeling engineering een whiteboard met 40 losse post-its. Niemand weet wat er echt loopt. Je helpt het team een kanbanbord te maken.\n\nKolommen, zoals het werk echt loopt: “aangevraagd”, “ontwerp”, “controle” (een tweede engineer kijkt mee), “wacht op klant”, “vrijgegeven” (de tekening gaat naar productie).\n\nNa een uur hangen alle 40 kaarten. 12 staan in “ontwerp”, 9 in “wacht op klant”, waarvan 6 al langer dan 3 weken. 4 kaarten zijn geblokkeerd door een missende klantspecificatie. Afspraak: begonnen is als een engineer de kaart pakt; klaar is als de tekening vrijgegeven is.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat engineers zeggen: “Dat bord hebben we al, maar niemand werkt het bij. Het hangt er voor de audit.”',
      recall: [
        {
          lintOk: 'Een kaart op de werkvloer als prikkaart zien is een geloofwaardige gok voor wie het oorspronkelijke kanban niet kent.',
          q: 'Waar diende een kanbankaart bij Toyota oorspronkelijk voor?',
          options: [
            'Een kwaliteitslabel dat laat zien dat een onderdeel is goedgekeurd',
            'Een werkinstructie die beschrijft hoe je een onderdeel monteert',
            'Een signaal om onderdelen te maken of aan te vullen',
            'Een prikkaart die de uren per operator vastlegt',
          ],
          answer: 'Een signaal om onderdelen te maken of aan te vullen',
          why: 'Verbruik trekt productie aan. Dat is pull: niets maken voordat er vraag is.',
        },
        {
          lintOk: 'Kanban verwarren met een softwarepakket of een Gantt-planning komt echt voor; die verwisseling test de vraag.',
          q: 'Hoe definieert de Kanban Guide Kanban?',
          hint: 'Stel je een team voor dat maandag met Kanban begint. Wat verandert er, en wat mag blijven zoals het is?',
          options: [
            'Als methode met vaste rollen, sprints van twee weken en een planningsoverleg',
            'Als softwarepakket om taken en tickets op een scherm te beheren',
            'Als vorm van projectplanning met een Gantt-chart en mijlpalen',
            'Als visuele, op pull gebaseerde strategie om de stroom van waarde te optimaliseren',
          ],
          answer: 'Als visuele, op pull gebaseerde strategie om de stroom van waarde te optimaliseren',
          why: 'Kanban heeft geen vaste rollen of sprints; het draait om zichtbaar maken en sturen op flow.',
        },
        {
          q: 'Wat leg je vast in de Definition of Workflow?',
          hint: 'Een nieuwe collega begint vandaag. Wat moet die weten om op dezelfde manier te werken als de rest?',
          options: [
            'De kolommen van het bord en wie aan een kaart werkt',
            'Wat een werkitem is, begin en klaar, stappen, limieten en regels',
            'De prijs en deadline van het werkitem',
            'De namen, rollen en werktijden van de teamleden',
          ],
          answer: 'Wat een werkitem is, begin en klaar, stappen, limieten en regels',
          why: 'Zonder die afspraken betekent elke kaart voor iedereen iets anders. De Kanban Guide voegt er nog één aan toe: hoe lang een item meestal mag duren.',
        },
        {
          q: 'Waarom zijn geblokkeerde kaarten waardevol?',
          options: [
            'Ze tellen mee als afgerond werk voor die week',
            'Ze geven het team even rust tussen klussen',
            'Ze laten zien waar het systeem hapert',
            'Ze maken het bord in één oogopslag leesbaarder',
          ],
          answer: 'Ze laten zien waar het systeem hapert',
          why: 'Net als een andon op de lijn: het probleem wordt zichtbaar, zodat iemand het kan oplossen.',
        },
        {
          kind: 'all',
          q: 'Welke signalen laten zien dat een bord nog geen pullsysteem is? Vink alle juiste aan.',
          options: [
            'Er is geen grens aan het werk dat tegelijk loopt',
            'De kaarten schuiven van links naar rechts',
            'Niemand weet wanneer werk als begonnen of klaar telt',
            'Geblokkeerde kaarten krijgen een rode sticker',
          ],
          answers: [
            'Er is geen grens aan het werk dat tegelijk loopt',
            'Niemand weet wanneer werk als begonnen of klaar telt',
          ],
          why: 'Zonder limiet en zonder afspraak over begin en klaar is het bord een takenlijst aan de muur. Links naar rechts en rode stickers horen juist bij een goed bord.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elk begrip aan de omschrijving.',
          pairs: [
            [
              'Kanbanbord',
              'Kolommen met stappen waar kaarten van links naar rechts schuiven',
            ],
            [
              'Werkitem',
              'Een stuk werk, zoals een wens of een storing',
            ],
            [
              'Definition of Workflow',
              'De gedeelde afspraak over hoe het bord werkt',
            ],
            [
              'Geblokkeerd',
              'Een kaart die niet verder kan',
            ],
          ],
          why: 'Het bord laat de stappen zien, een werkitem is een kaart, de Definition of Workflow legt de spelregels vast en geblokkeerd is een kaart die stilstaat.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van industriële pompen heeft de onderhoudsengineeringsafdeling een kanbanbord “voor de audit”. Het is drie weken niet bijgewerkt. De teamleider zegt: “Iedereen weet toch wat hij moet doen. Dat bord is voor de bühne.”',
        ask: 'Hoe maak je het bord nuttig in plaats van verplicht?',
        model: '“Mag ik voorstellen dat we het een week proberen als echt hulpmiddel? Elke ochtend tien minuten voor het bord, alleen de vraag: wat zit vast, en wie kan helpen?” Ik zou het bord eerst met het team opnieuw tekenen zoals het werk echt loopt, met een plek voor geblokkeerd werk. Als na een week blijkt dat de vastzittende klussen sneller loskomen, houdt het team het zelf bij.',
        rubric: [
          'Stelt een korte proef voor in plaats van een verplichting',
          'Laat het team het bord opnieuw tekenen zoals het werk echt loopt',
          'Richt het gebruik op geblokkeerd werk en hulp',
        ],
        pushback: {
          lines: [
            '“Mijn mensen hebben geen tijd om de hele dag kaartjes te verschuiven.”',
            '“We hebben al een ticketsysteem. Waarom ook nog een bord?”',
          ],
          model: '“Dat hoeft ook niet: één keer per dag tien minuten. En het ticketsysteem houden we; het bord toont in één blik wat in dat systeem verstopt zit, zoals wat al weken wacht. Kan het systeem dat zelf laten zien, prima, dan gebruiken we dat scherm als bord.”',
          rubric: [
            'Maakt de tijdsinvestering klein en concreet',
            'Erkent het bestaande systeem in plaats van het te vervangen',
            'Richt zich op het doel, zichtbaarheid, niet op de vorm',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waar Kanban vandaan komt en hoe een kanbanbord in een engineeringafdeling werkt.',
      terms: [
        {
          term: 'Kanban',
          def: 'Een strategie om de stroom van waarde door een proces te optimaliseren met een visueel systeem gebaseerd op pull. Oorspronkelijk de kaart bij Toyota.',
        },
        {
          term: 'Kanbanbord',
          def: 'Een bord met kolommen voor de stappen in het werk, waarop kaarten van links naar rechts schuiven.',
        },
        {
          term: 'Werkitem',
          def: 'Een stuk werk op het bord, zoals een wens, een tekening of een storing, meestal als één kaart.',
        },
        {
          term: 'Definition of Workflow',
          def: 'De gedeelde afspraak over het bord: werkitems, begin en eind, stappen, beperking van onderhanden werk, regels en de verwachte tijd per item.',
        },
        {
          term: 'Geblokkeerd',
          def: 'Een werkitem dat niet verder kan door een externe oorzaak, zoals wachten op een besluit of leverancier.',
        },
      ],
    },
    {
      id: 'pm.agile.wip',
      gist: 'Een WIP-limiet beperkt wat tegelijk onderhanden is: zit een kolom vol, maak dan eerst iets af, zodat de bottleneck zichtbaar wordt.',
      film: 'pm.agile.wip',
      title: 'WIP-limieten: minder beginnen, meer afmaken',
      pre: [
        {
          q: 'Een team van 6 mensen heeft 20 dingen tegelijk onderhanden. Wat gebeurt er meestal als het team afspreekt hooguit 8 dingen tegelijk te doen?',
          options: [
            'Er komt minder af, omdat mensen wachten tot er een kolom vrij is',
            'Er verandert niets, want de totale hoeveelheid werk blijft gelijk',
            'Werk komt sneller af: minder schakelen, meer helpen',
            'Het team verveelt zich en begint aan zijprojecten',
          ],
          answer: 'Werk komt sneller af: minder schakelen, meer helpen',
          why: 'Minder tegelijk betekent minder wachten en schakelen. Elk item gaat sneller door het systeem.',
        },
      ],
      parts: [
        {
          id: 'limit',
          title: 'Wat een WIP-limiet is',
          teach: [
            'WIP staat voor work in progress: werk dat begonnen is maar nog niet af. In de fabriek heet dat onderhanden werk. Het kost geld, verbergt problemen en maakt alles trager.\n\nEen WIP-limiet is een afgesproken maximum aan werkitems tegelijk in een kolom of in het hele systeem, bijvoorbeeld “testen: hooguit 2”. Staat de kolom vol, dan mag je niets nieuws beginnen. Dat maakt het bord pas een pullsysteem.',
          ],
          why: [
            'Onderhanden werk is aandacht en geld die vastzit zonder dat iemand er iets van ontvangt. Een maximum dwingt af dat er iets afkomt voordat er iets nieuws begint.',
          ],
          simpler: [
            'Denk aan je browser met heel veel tabbladen open. Elk tabblad is deels gelezen en vraagt aandacht, en geen tabblad lees je goed uit. Sluit je alles behalve wat je nu leest, dan lees je die tabbladen helemaal uit.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'switching',
          title: 'Waarom het werkt',
          teach: [
            'Waarom het werkt: een mens die vijf dingen tegelijk doet, schakelt steeds tussen taken. Die contextwisseling kost tijd om weer in te komen. Gerald Weinberg gaf in 1992 als vuistregel in een tabel dat bij 2, 3, 4 en 5 projecten tegelijk ongeveer 20, 40, 60 en 75% van de tijd verloren gaat aan schakelen; dat is een schatting uit ervaring, geen meting.\n\nBelangrijker nog: elk item ligt langer stil, omdat iedereen aan iets anders werkt. Klanten wachten langer, ook al is iedereen druk.',
          ],
          why: [
            'Elke keer dat je terugkeert naar een taak, moet je opstarten: waar was ik, wat was het plan. Dat opstarten levert niets op, en elk item blijft ondertussen liggen.',
          ],
          simpler: [
            'Wie meerdere boeken tegelijk leest, moet bij elk boek terugbladeren om te weten waar het verhaal was. Daar gaat leestijd aan op, en geen boek komt snel uit.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'swarming',
          title: 'Samen afmaken',
          teach: [
            'Wat doe je als een kolom vol zit? Niet iets nieuws pakken, maar kijken wat je rechts op het bord kunt helpen afmaken. Dat heet swarming: met meerdere mensen tegelijk één item afmaken.\n\nEen ontwikkelaar helpt testen; een engineer doet de controle voor een collega. Dat voelt eerst onwennig, want je doet niet “je eigen werk”. Maar het team levert meer op.',
          ],
          why: [
            'Een item dat bijna klaar is, levert waarde op; een nieuw item is daar nog ver van af. Samen afmaken haalt het werk weg bij de stap die vol zit.',
          ],
          simpler: [
            'Denk aan een pitcrew bij een autorace. Moet een band worden gewisseld, dan staat iedereen om de auto: de een tilt, de ander draait de moeren, en de wagen is snel weer weg. Niemand begint aan iets anders.',
          ],
          film: true,
          ask: [
            'r2',
          ],
        },
        {
          id: 'start',
          title: 'Het startgetal en de bottleneck',
          teach: [
            'Het startgetal hoeft niet perfect te zijn. Een gangbare start is ongeveer het aantal mensen in de stap, of iets minder, en dan bijstellen. Te ruim en er verandert niets; te krap en mensen wachten.\n\nVoor jou als Lean-consultant: dit is hetzelfde als een supermarktvoorraad of een vaste buffer tussen twee machines. De limiet maakt de bottleneck zichtbaar, omdat het werk zich daar ophoopt.',
          ],
          why: [
            'Een te ruime limiet grijpt niet in, een te krappe laat mensen wachten. Daarom stel je bij op wat je ziet: waar het werk zich ophoopt, zit het knelpunt.',
          ],
          simpler: [
            'Denk aan een dienblad met kopjes. Zet je er te veel op, dan wiebelt alles en morst het. Te weinig en je loopt vaker heen en weer. Je past aan tot het blad stabiel is en gemakkelijk draagt.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Fouten en een voorbeeld',
          teach: [
            'Typische fouten: limieten die bij elke drukte worden opgerekt; limieten per persoon in plaats van per stap; en geen afspraak wat je doet als een kolom vol zit.\n\nWaar experts over discussiëren: sommigen beginnen met een limiet op het hele systeem in plaats van per kolom, omdat dat eenvoudiger is. Vraag aan een team: “Wat doe jij als je klaar bent en de volgende kolom zit vol?”',
          ],
          why: [
            'Een limiet die bij elke drukte meebuigt, beperkt niets meer. En een limiet per persoon laat het werk tussen de stappen nog steeds ophopen.',
          ],
          simpler: [
            'Denk aan een dieet waarbij je het toegestane aantal calorieën verhoogt zodra je trek hebt. Dan houdt het dieet niets meer tegen. Pas als de grens blijft staan, merk je wat je echt nodig hebt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een IT-team van 5 mensen bij een zuivelfabriek heeft 15 werkitems onderhanden: 3 per persoon. Een wens doet er gemiddeld 6 weken over van begin tot klaar. Het team spreekt WIP-limieten af: bouwen hooguit 4, testen hooguit 2.\n\nWeek 1: testen zit vol met 2 items. Een ontwikkelaar is klaar met bouwen en wil een nieuw item pakken, maar dan staat er een vijfde in bouwen. Hij helpt in plaats daarvan met testen. Eén item gaat dezelfde dag naar klaar.\n\nNa 6 weken staan er nog 6 items tegelijk onderhanden in plaats van 15, en een wens doet er gemiddeld zo’n 2,5 weken over.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in teams: “Als ik niks nieuws mag beginnen, zit ik toch maar te wachten?”',
      recall: [
        {
          q: 'Een engineer werkt 30 uur per week aan 4 projecten. Volgens de vuistregel van Weinberg gaat dan ongeveer 60% van de tijd verloren aan schakelen. Als de rest gelijk verdeeld wordt, hoeveel uur krijgt elk project per week?',
          options: [
            '3 uur',
            '7,5 uur',
            '18 uur',
            '12 uur',
          ],
          answer: '3 uur',
          why: 'Van de 30 uur gaat 60% verloren, dus er blijft 40% over: 0,4 × 30 = 12 uur. Verdeeld over 4 projecten is dat 3 uur elk.',
        },
        {
          q: 'Wat is een WIP-limiet?',
          hint: 'Kijk wat elke optie telt, en over welke daarvan de afkorting gaat.',
          options: [
            'Een afgesproken maximum aan items tegelijk in een stap',
            'Een maximum aan werkuren per week',
            'Een deadline waaraan een werkitem moet voldoen',
            'Het aantal mensen dat in het team mag',
          ],
          answer: 'Een afgesproken maximum aan items tegelijk in een stap',
          why: 'Staat de stap vol, dan begin je niets nieuws. Dat maakt het bord een pullsysteem. Een limiet kan ook op het hele systeem staan in plaats van per stap.',
        },
        {
          q: 'De kolom controle zit vol en jij bent klaar met ontwerpen. Wat doe je?',
          options: [
            'Een nieuw item van de backlog pakken om bezig te blijven',
            'De WIP-limiet voor ontwerpen met één verhogen',
            'Aan je bureau wachten tot controle jouw item trekt',
            'Helpen met controle, zodat er een item afkomt',
          ],
          answer: 'Helpen met controle, zodat er een item afkomt',
          why: 'Swarming: samen afmaken in plaats van nieuw beginnen. Zo komt er sneller iets af. In kanbanteams heet dat: stoppen met beginnen, beginnen met afmaken.',
        },
        {
          q: 'Waarom maakt een WIP-limiet de bottleneck zichtbaar?',
          options: [
            'De manager let beter op de trage stap',
            'Werk hoopt zich op vóór de stap die het niet bijhoudt',
            'De bottleneck verdwijnt zodra de limiet er is',
            'Iedereen werkt dan even snel',
          ],
          answer: 'Werk hoopt zich op vóór de stap die het niet bijhoudt',
          why: 'Net als voorraad voor een trage machine: waar de stapel staat, zit het probleem.',
        },
        {
          kind: 'all',
          q: 'Welke gewoonten ondermijnen WIP-limieten? Vink alle juiste aan.',
          options: [
            'Limieten oprekken bij drukte',
            'Een limiet die het team zelf per stap koos',
            'Limieten per persoon in plaats van per stap',
            'Afmaken voordat je nieuw werk begint',
            'Geen afspraak voor als een kolom vol zit',
          ],
          answers: [
            'Limieten oprekken bij drukte',
            'Limieten per persoon in plaats van per stap',
            'Geen afspraak voor als een kolom vol zit',
          ],
          why: 'Oprekken bij drukte, limieten per persoon en geen afspraak bij een volle kolom ondermijnen het systeem. Een eigen limiet per stap en afmaken voor je begint horen er juist bij.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elk begrip aan de omschrijving.',
          pairs: [
            [
              'WIP',
              'Werk dat begonnen is maar nog niet af',
            ],
            [
              'WIP-limiet',
              'Een afgesproken maximum aan items tegelijk',
            ],
            [
              'Contextwisseling',
              'De tijd die het kost om weer in een taak te komen',
            ],
            [
              'Swarming',
              'Met meerdere mensen één item afmaken',
            ],
          ],
          why: 'WIP is onaf werk, de limiet is het maximum, contextwisseling is de opstarttijd bij het terugkeren en swarming is samen afmaken.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van zonneschermen heeft het team procesautomatisering 22 klussen tegelijk lopen: PLC-aanpassingen (PLC: de computer die een machine bestuurt), nieuwe sensoren, storingen. Iedereen is druk, maar de productie klaagt dat niets af komt. De teamleider vraagt jou: “Moeten we er mensen bij?”',
        ask: 'Wat stel je voor?',
        model: '“Misschien, maar laten we eerst kijken of we sneller afmaken met wat we hebben. Jullie zijn met 6 en hebben 22 klussen open, bijna 4 per persoon. Mijn voorstel: twee weken een limiet van 8 klussen tegelijk. Wat vol zit, help je eerst afmaken. Storingen krijgen een eigen snelle baan. Als de klussen dan sneller afkomen, weet je dat het geen capaciteitsprobleem was maar een stroomprobleem.”',
        rubric: [
          'Rekent het onderhanden werk per persoon uit',
          'Stelt een concrete, tijdelijke WIP-limiet voor',
          'Regelt een uitzondering voor spoedwerk zoals storingen',
        ],
        pushback: {
          lines: [
            '“Als we klussen laten liggen, belt de productie mij elke dag op.”',
            '“Sommige klussen wachten op onderdelen. Dan zitten mijn mensen stil.”',
          ],
          model: '“De productie belt nu ook, omdat niets af komt. Met minder tegelijk komen klussen sneller af, en kun je een eerlijke datum noemen. Klussen die op onderdelen wachten, tellen we apart als geblokkeerd, zodat ze de limiet niet vullen. En wie wacht, helpt een collega afmaken.”',
          rubric: [
            'Laat zien dat de klachten nu al bestaan',
            'Regelt geblokkeerd werk apart',
            'Geeft wachtenden een zinvolle taak',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een teamleider uit waarom minder tegelijk doen meer oplevert, met een voorbeeld uit zijn afdeling.',
      terms: [
        {
          term: 'WIP',
          def: 'Work in progress: werk dat begonnen is maar nog niet af. In de fabriek: onderhanden werk.',
        },
        {
          term: 'WIP-limiet',
          def: 'Een afgesproken maximum aan werkitems tegelijk in een stap of in het hele systeem.',
        },
        {
          term: 'Contextwisseling',
          def: 'Steeds schakelen tussen taken; elke wissel kost tijd om er weer in te komen.',
        },
        {
          term: 'Swarming',
          def: 'Met meerdere mensen tegelijk één werkitem afmaken, in plaats van nieuw werk te beginnen.',
        },
      ],
    },
    {
      id: 'pm.agile.flowmetrics',
      gist: 'De wet van Little: gemiddelde cycle time is gemiddelde WIP gedeeld door gemiddelde throughput, dus minder onderhanden werk geeft kortere doorlooptijden.',
      film: 'pm.agile.flowmetrics',
      title: 'Cycle time, throughput en de wet van Little',
      pre: [
        {
          q: 'Een team heeft veel items tegelijk onderhanden en maakt er weinig per week af. Wat verwacht je van de tijd die een item nodig heeft van begin tot klaar?',
          options: [
            'Lang, omdat items achter elkaar in de rij staan',
            'Kort, omdat er zoveel dingen tegelijk worden gedaan',
            'Hetzelfde als bij een team met weinig onderhanden',
            'Er is geen verband tussen onderhanden werk en tijd',
          ],
          answer: 'Lang, omdat items achter elkaar in de rij staan',
          why: 'Hoe meer werk er onderhanden is ten opzichte van wat er per week uitgaat, hoe langer elk item in het systeem blijft. Dat is de wet van Little.',
        },
      ],
      parts: [
        {
          id: 'measures',
          title: 'De flowmaten',
          teach: [
            'De Kanban Guide noemt vier flowmaten die elk Kanban-systeem minimaal bijhoudt. WIP: het aantal items dat begonnen is maar niet af. Throughput: het aantal items dat per tijdseenheid afkomt, bijvoorbeeld per week. Work item age: hoe lang een item dat nog niet af is al onderweg is. Cycle time: de tijd van begin tot klaar van een afgerond item.\n\nBegin en klaar zijn de punten die je in de Definition of Workflow hebt afgesproken.',
          ],
          why: [
            'WIP en throughput tellen items, work item age en cycle time meten tijd. Begin en klaar zijn de grenzen die het team in de Definition of Workflow afspreekt, de gedeelde afspraak over het bord.',
          ],
          simpler: [
            'Denk aan een zwembad. Hoeveel mensen er nu in het water zijn, hoeveel er per uur vertrekken, hoe lang iemand al zwemt en hoe lang een bezoek duurde: dat zijn aparte dingen, en je kunt ze allemaal meten.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'words',
          title: 'Valkuil in woorden',
          teach: [
            'Let op een valkuil in woorden. In Lean in de fabriek betekent cyclustijd (cycle time) meestal de tijd per stuk op één station, bijvoorbeeld 45 seconden per product op een machine.\n\nIn Kanban betekent cycle time de hele tijd van begin tot klaar van één item, wat in de fabriek eerder doorlooptijd heet. Lead time gebruiken veel teams voor de tijd vanaf de aanvraag van de klant, inclusief wachten voordat het werk begint. Spreek in elk gesprek af welke definitie je bedoelt.',
          ],
          why: [
            'Hetzelfde woord kan een korte stap of de hele reis betekenen. Wie niet afspreekt waar de klok begint en eindigt, vergelijkt cijfers die niet vergelijkbaar zijn.',
          ],
          simpler: [
            'Denk aan een estafette. De tijd van elke afzonderlijke loper is iets anders dan de tijd van het hele team over de finish. Vraag dus altijd welke tijd iemand bedoelt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'little',
          title: 'De wet van Little',
          teach: [
            'De wet van Little, in 1961 bewezen door John Little, verbindt de drie maten: gemiddelde cycle time = gemiddelde WIP / gemiddelde throughput.\n\nVoorbeeld: 12 items onderhanden, 3 items per week af, dan duurt een item gemiddeld 12 / 3 = 4 weken. Dezelfde wet ken je uit de fabriek: onderhanden werk gedeeld door uitstroom geeft de doorlooptijd. Hij geldt voor gemiddelden over een periode, niet voor één item.',
          ],
          why: [
            'Hoeveel er binnen blijft, gedeeld door wat er per periode uitgaat, is de tijd die het duurt. Het is een verband tussen gemiddelden en zegt dus niets over een enkel item.',
          ],
          simpler: [
            'Denk aan een badkuip met een open afvoer. Staat er veel water in en stroomt het langzaam weg, dan duurt leeglopen lang. Is er weinig water of loopt het snel weg, dan gaat het snel. Water gedeeld door afvoer bepaalt de tijd.',
          ],
          film: true,
          ask: [
            'r0',
          ],
        },
        {
          id: 'conditions',
          title: 'Voorwaarden van de wet',
          teach: [
            'Wat de wet laat zien: bij gelijke throughput halveert de gemiddelde cycle time als je de WIP halveert. Daarom werken WIP-limieten.\n\nMaar hij heeft voorwaarden. Het systeem moet stabiel zijn: wat binnenkomt, gaat er gemiddeld ook weer uit, en de WIP is aan het begin en eind van de periode ongeveer gelijk. Groeit de stapel onderhanden werk, dan klopt de som niet meer. Vacanti benadrukt: het is een verband tussen gemiddelden achteraf, geen voorspelmachine.',
          ],
          why: [
            'Het verband klopt alleen als wat binnenkomt ook weer uitgaat. Groeit de stapel onderhanden werk, dan gaat er meer in dan uit en geeft de som een te rooskleurig beeld.',
          ],
          simpler: [
            'Denk aan een tunnel waar auto’s doorheen rijden. Rijden er telkens meer auto’s de tunnel in dan eruit komen, dan vult de tunnel zich en loopt de som uit de pas. Alleen bij evenveel in als uit kun je de tijd in de tunnel schatten.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Spreiding en een voorbeeld',
          teach: [
            'Voor jou: dit is waar Lean en Kanban het meest op elkaar lijken. Of het nu orders in een fabriek zijn of wensen in een IT-team, minder onderhanden werk geeft kortere doorlooptijden.\n\nTypische fout: alleen het gemiddelde van cycle time rapporteren. Een paar items die maanden duren, verstoppen zich in een net gemiddelde. Kijk naar de spreiding. Vraag: “Waar begint en eindigt bij jullie de klok?”',
          ],
          why: [
            'Een gemiddelde zegt niets over de uitschieters, en juist die zijn voor klanten pijnlijk. Verlaag je de WIP, dan zakt de cycle time, mits instroom en uitstroom op elkaar blijven passen.',
          ],
          simpler: [
            'Wie alleen zegt dat zaadjes in de moestuin gemiddeld snel opkomen, ziet de plekjes niet die nog lang leeg blijven. Kijk dus naar de zaadjes die er het langst over doen, niet alleen naar het gemiddelde.',
          ],
          example: {
            kind: 'faded',
            text: 'Het IT-team van een fabrikant van kantoormeubelen meet over de laatste 8 weken. Gemiddeld 12 items onderhanden, ongeveer even veel aan het begin als aan het eind. Throughput: gemiddeld 3 items per week. Er komen ook gemiddeld 3 per week binnen, dus het systeem is stabiel.\n\nWet van Little: gemiddelde cycle time = 12 / 3 = 4 weken. De gemeten cycle time van de afgeronde items is 4,2 weken: dat klopt redelijk.\n\nDe plantmanager vindt 4 weken te lang voor kleine wensen.',
            ask: 'Het team verlaagt de WIP-limiet naar 6 items en blijft er 3 per week afmaken. Wat wordt de gemiddelde cycle time, en welke voorwaarde moet je bewaken?',
            reveal: 'Gemiddelde cycle time = 6 / 3 = 2 weken, de helft. Voorwaarde: de throughput moet echt op 3 per week blijven en er mag niet stiekem werk buiten het bord om lopen. Ook moet de instroom passen: komen er meer dan 3 per week binnen, dan groeit de rij vóór het bord. Die wachttijd zie je niet in de cycle time, wel in de lead time die de klant ervaart. Meet na 4 weken opnieuw.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in teams: “Onze gemiddelde doorlooptijd is prima, maar die ene klant wacht al vier maanden.”',
      recall: [
        {
          q: 'Een stabiel team heeft gemiddeld 36 items onderhanden en maakt er gemiddeld 16 per twee weken af. Wat is de gemiddelde cycle time, in weken?',
          options: [
            '2,25 weken',
            '0,44 weken',
            '4,5 weken',
            '0,22 weken',
          ],
          answer: '4,5 weken',
          why: '16 items per twee weken is 8 per week. Wet van Little: 36 / 8 = 4,5 weken.',
        },
        {
          q: 'Een Kanban-team rapporteert zijn cycle time per item. Wat wordt daarmee precies gemeten?',
          options: [
            'De tijd per stuk op één station van de lijn',
            'Het aantal items dat per week afkomt',
            'De tijd van de aanvraag van de klant tot de levering',
            'De tijd van begin tot klaar van één item',
          ],
          answer: 'De tijd van begin tot klaar van één item',
          why: 'De tijd per stuk op één station is Lean-cyclustijd. De tijd van aanvraag tot levering is lead time, inclusief wachten voordat het werk begint. Spreek in elk gesprek de definitie af.',
        },
        {
          q: 'Een item op het bord is al twaalf dagen in behandeling en nog niet af. Welke omschrijving past bij de work item age van dat item?',
          hint: 'Kijk bij elke optie op welk moment de klok start en op welk moment je hem afleest.',
          options: [
            'Hoe lang een afgerond item duurde',
            'Hoe lang een item na levering in gebruik blijft',
            'Hoe lang een open item al onderweg is',
            'Hoe oud de aanvraag was toen het werk begon',
          ],
          answer: 'Hoe lang een open item al onderweg is',
          why: 'Hoe lang een afgerond item duurde is cycle time, die ken je pas als iets af is; leeftijd laat nu al zien welk item te lang duurt.',
        },
        {
          q: 'Je gebruikt de wet van Little om de doorlooptijd te voorspellen. Wanneer klopt die niet goed?',
          options: [
            'Als de WIP flink groeit in de periode',
            'Als het team minder dan vijf mensen telt',
            'Als de sprints korter dan twee weken zijn',
            'Als de items onderling sterk in grootte verschillen',
          ],
          answer: 'Als de WIP flink groeit in de periode',
          why: 'De wet vraagt een stabiel systeem: wat binnenkomt, gaat er gemiddeld ook uit. Groeit de WIP, dan is die voorwaarde weg. Items van verschillende grootte zijn geen probleem: de wet geldt voor gemiddelden.',
        },
        {
          kind: 'all',
          q: 'Welke gewoonten geven een misleidend beeld van hoe snel werk stroomt? Vink alle juiste aan.',
          options: [
            'Het gemiddelde als enige cijfer rapporteren',
            'Afspreken waar de klok begint en eindigt',
            'In het ene rapport de tijd per station cycle time noemen, in het andere het hele item',
            'Ook naar de spreiding van cycle times kijken',
            'Lead time en cycle time als hetzelfde behandelen',
          ],
          answers: [
            'Het gemiddelde als enige cijfer rapporteren',
            'In het ene rapport de tijd per station cycle time noemen, in het andere het hele item',
            'Lead time en cycle time als hetzelfde behandelen',
          ],
          why: 'Een gemiddelde verbergt de paar items die maanden duren, en definities door elkaar halen vergelijkt cijfers die niet vergelijkbaar zijn. Afspreken waar de klok begint en eindigt en naar de spreiding kijken is het medicijn.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke flowmaat aan de omschrijving.',
          pairs: [
            [
              'WIP',
              'Items die begonnen maar nog niet af zijn',
            ],
            [
              'Throughput',
              'Items die per week afkomen',
            ],
            [
              'Work item age',
              'Hoe lang een onaf item al onderweg is',
            ],
            [
              'Cycle time',
              'Tijd van begin tot klaar van een afgerond item',
            ],
          ],
          why: 'WIP en throughput tellen items; work item age en cycle time meten tijd, van onaf respectievelijk afgerond werk.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van verwarmingsketels heeft de interne IT-servicedesk 60 open verzoeken van de fabriek. Er komen er gemiddeld 15 per week binnen, en er gaan er gemiddeld 15 per week uit. De IT-manager zegt: “We zitten gelijk qua in en uit, dus we hebben het onder controle.”',
        ask: 'Wat zeg je over de wachttijd, en wat stel je voor?',
        model: '“Klopt, het systeem is stabiel. Maar met 60 open en 15 per week af, wacht een verzoek gemiddeld 60 / 15 = 4 weken. Voor een operator met een kapotte scanner is dat lang. Als we de stapel eenmalig afbouwen naar 15, met een paar weken extra inzet of door verouderde verzoeken te sluiten, is dat bij dezelfde uitstroom gemiddeld 1 week. Daarna houden we het daar met een limiet.”',
        rubric: [
          'Rekent de gemiddelde wachttijd uit met de wet van Little',
          'Vertaalt het getal naar wat het voor de gebruiker betekent',
          'Stelt voor de stapel af te bouwen en daarna te begrenzen',
        ],
        pushback: {
          lines: [
            '“Die 4 weken is een gemiddelde. Spoed doen we toch gewoon meteen.”',
            '“Afbouwen kost extra mensen, en die heb ik niet.”',
          ],
          model: '“Fijn dat spoed meteen gaat; dan wachten de gewone verzoeken zelfs langer dan 4 weken. Afbouwen kan zonder extra mensen: veel van die 60 zijn vaak verouderd. Laten we samen de oudste 20 doorlopen met de fabriek; wat niet meer nodig is, sluiten we.”',
          rubric: [
            'Laat zien dat voorrang voor spoed de rest langer laat wachten',
            'Zoekt afbouw zonder extra capaciteit',
            'Stelt een concrete eerste stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden de wet van Little uit aan een IT-manager, met zijn eigen cijfers, en het verschil tussen Lean- en Kanban-cycle time.',
      terms: [
        {
          term: 'Throughput',
          def: 'Het aantal werkitems dat per tijdseenheid afkomt, bijvoorbeeld per week. Niet hetzelfde als doorlooptijd (throughput time): hoe lang een item erover doet.',
        },
        {
          term: 'Cycle time',
          def: 'In Kanban: de tijd van begin tot klaar van één afgerond item. In Lean in de fabriek vaak de tijd per stuk op een station.',
        },
        {
          term: 'Lead time',
          def: 'Bij veel teams de tijd vanaf de aanvraag van de klant tot levering, inclusief wachten voor het werk begint.',
        },
        {
          term: 'Work item age',
          def: 'Hoe lang een item dat nog niet af is al onderweg is.',
        },
        {
          term: 'Wet van Little',
          def: 'Gemiddelde cycle time = gemiddelde WIP / gemiddelde throughput, voor een stabiel systeem over een periode.',
        },
      ],
    },
    {
      id: 'pm.agile.flowsteer',
      gist: 'Stuur op een verwachting met een kans (SLE) en op work item age, en plan niet op volle bezetting, want de wachttijd loopt dan op.',
      film: 'pm.agile.flowsteer',
      title: 'Sturen op flow: verwachtingen, veroudering en bezetting',
      pre: [
        {
          lintOk: 'Gelijk blijven of evenredig meestijgen zijn de twee intuïties van wie wachtrijen niet kent; de les laat de steile curve zien.',
          q: 'Een manager wil zijn PLC-programmeurs 100% bezet hebben, zodat er geen minuut verloren gaat. Wat gebeurt er volgens de wachtrijtheorie met de wachttijd voor nieuw werk?',
          options: [
            'Die wordt korter, want niemand staat ooit stil',
            'Die stijgt sterk, harder naarmate je dichter bij 100% komt',
            'Die blijft gelijk, want de capaciteit wordt volledig benut',
            'Die stijgt evenredig: 10% drukker is 10% langer wachten',
          ],
          answer: 'Die stijgt sterk, harder naarmate je dichter bij 100% komt',
          why: 'Bij variatie in aankomst en werk groeit de wachttijd steeds sneller naarmate de bezetting richting 100% gaat.',
        },
      ],
      parts: [
        {
          id: 'sle',
          title: 'De service level expectation',
          teach: [
            'Een service level expectation (SLE) is volgens de Kanban Guide een verwachting voor hoe lang een item duurt, met een kans erbij: bijvoorbeeld “85% van de items is binnen 8 dagen klaar”.\n\nJe haalt hem uit je eigen data met een percentiel: de waarde waar een bepaald deel van de metingen onder valt. Het 85e percentiel van de cycle times is de tijd waarbinnen 85% van de items klaar was. Dat zegt een klant meer dan een gemiddelde.',
          ],
          why: [
            'Een tijd met een kans is eerlijker dan een belofte zonder voorbehoud, want je data laat zien dat uitschieters bestaan. De klant kan zelf kiezen hoeveel risico past.',
          ],
          simpler: [
            'Denk aan een bibliotheek die zegt: meestal ligt je gereserveerde boek snel klaar, en in bijna alle gevallen binnen de tijd die bij de balie hangt. Je weet wat je kunt verwachten én hoe zeker dat is.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'age',
          title: 'Sturen op work item age',
          teach: [
            'Met de SLE stuur je dagelijks op work item age, de leeftijd van items die nog onderweg zijn. Nadert een item de grens, bijvoorbeeld 7 van de 8 dagen, dan bespreek je het nu, niet als het al te laat is.\n\nDat is een vroeg signaal, vergelijkbaar met een regelkaart: je grijpt in voordat het product buiten de specificatie valt.',
          ],
          why: [
            'Pas als een item af is, weet je de cycle time, en dan is het te laat om bij te sturen. De leeftijd van onafgemaakt werk laat nu al zien wat in de gevarenzone komt.',
          ],
          simpler: [
            'Denk aan een fruitschaal waar je elke dag kijkt naar het fruit dat het langst ligt. Zie je dat een peer bijna te rijp is, dan eet je die vandaag en gooi je niets weg. Wachten tot het bedorven is, helpt niemand.',
          ],
          film: true,
          ask: [
            'r3',
            'c0',
          ],
        },
        {
          id: 'cfd',
          title: 'Het cumulatief stroomdiagram',
          teach: [
            'Een cumulatief stroomdiagram (cumulative flow diagram) toont per dag hoeveel items er in elke stap zitten, gestapeld als gekleurde banden. Wordt een band dikker, dan hoopt werk zich daar op: daar zit je bottleneck. Lopen de lijnen voor binnenkomst en klaar uit elkaar, dan groeit het onderhanden werk.\n\nDat raakt aan behoud van flow (conservation of flow): wat begint moet gemiddeld ook afkomen. Dat is een voorwaarde om de wet van Little te mogen gebruiken.',
          ],
          why: [
            'Elke band is een stap, en de dikte is het aantal items daar. Dikker worden betekent dat er meer in gaat dan uit, dus daar stokt de stroom.',
          ],
          simpler: [
            'Denk aan een sluis in een kanaal waar schepen op hun beurt wachten. Maak je elke dag een foto van de rij, dan zie je de rij voor de sluis aangroeien. Die groeiende rij laat zien waar het stokt.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'util',
          title: 'Bezetting en wachttijd',
          teach: [
            'Bezettingsgraad is het deel van de beschikbare tijd dat mensen of machines bezig zijn. In het eenvoudigste wachtrijmodel groeit de wachttijd met bezetting / (1 − bezetting): bij 80% is dat 4, bij 90% 9, bij 95% 19.\n\nDe precieze getallen gelden alleen voor dat model, maar de vorm geldt breed: Donald Reinertsen liet zien dat productontwikkeling bij hoge bezetting vastloopt in wachtrijen. Een team op 100% heeft geen ruimte voor het onverwachte.',
          ],
          why: [
            'Bij weinig ruimte vangt niets de schommelingen op: een rij die even groeit, krimpt niet meer. Daarom loopt de wachttijd niet recht omhoog maar steeds sneller.',
          ],
          simpler: [
            'Denk aan een helpdesk waar alle medewerkers bijna altijd in gesprek zijn. Een lang gesprek is genoeg om de wachtrij te laten groeien, en met zo weinig speelruimte duurt het lang voordat die weer slinkt. Met wat rustige minuten ertussen is de rij snel weg.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'mistakes',
          title: 'Geloofwaardig sturen',
          teach: [
            'Voor jou als Lean-consultant: dit ken je als de reden voor buffers en heijunka, gelijkmatig plannen. Het verschil is dat variatie in kenniswerk veel groter is dan op een lijn.\n\nWaar experts over discussiëren: sommigen zeggen dat je ver onder 100% moet plannen, anderen dat je beter variatie verkleint door werk kleiner te maken. Vragen die je geloofwaardig maken: “Wat is onze SLE, en hoeveel items staan er nu boven de helft ervan?” “Welke band op het diagram groeit?”',
          ],
          why: [
            'Buffers en gelijkmatig inplannen (heijunka) vangen schommelingen op, maar kenniswerk schommelt meer. Daarom vraag je naar de SLE en de groeiende band, in plaats van naar bezetting.',
          ],
          simpler: [
            'Denk aan een brandweerkazerne. De wagens staan vaak stil, en dat is de bedoeling: bij een melding moeten ze meteen weg. Een kazerne die altijd volledig bezet is, komt te laat bij het volgende alarm.',
          ],
          example: {
            kind: 'faded',
            text: 'Een team voor machinesoftware bij een fabrikant van sorteermachines kijkt naar de cycle times van de laatste 20 afgeronde items, in werkdagen, van kort naar lang: 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 14, 18, 25.\n\nHet gemiddelde is 160 / 20 = 8 dagen. Maar de klant wil weten waar hij op kan rekenen.\n\nEén item staat nu al 9 werkdagen in “testen op de machine”.',
            ask: 'Wat is het 85e percentiel van deze 20 cycle times, welke SLE spreek je af, en wat doe je met het item van 9 dagen?',
            reveal: '85% van 20 is 17: het 17e item in de gesorteerde rij is 11 dagen. SLE: “85% van de items is binnen 11 werkdagen klaar.” Het item van 9 dagen nadert die grens; bespreek het vandaag in het teamoverleg: wat houdt het op, kan iemand helpen? Let ook op de staart: 14, 18 en 25 dagen. Kijk wat die items gemeen hadden, bijvoorbeeld wachten op een machine om op te testen. Dat is vaak de echte verbetering.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort van managers: “Ik betaal die programmeurs niet om stil te zitten. Ik wil ze voor 100% ingepland.”',
      recall: [
        {
          q: 'Een programmeur heeft 40 uur per week en is voor 35 daarvan ingepland. In het eenvoudigste wachtrijmodel groeit de wachttijd met bezetting / (1 − bezetting). Wat is die factor hier?',
          hint: 'Reken eerst uit welk deel van de week ingepland is, en welk deel nog vrij is.',
          options: [
            '5',
            '4',
            '8',
            '7',
          ],
          answer: '7',
          why: 'De bezetting is 35 / 40 = 0,875. De factor is 0,875 / (1 − 0,875) = 0,875 / 0,125 = 7.',
        },
        {
          q: 'Je team stelt uit zijn eigen data een service level expectation op voor de stuurgroep. Welke omschrijving past daarbij?',
          hint: 'Lees de naam woord voor woord: wat mag de stuurgroep verwachten, en waarover?',
          options: [
            'Een contract met boeteclausules voor een te laat item',
            'De gemiddelde cycle time over het afgelopen kwartaal',
            'Het aantal items dat het team per week belooft',
            'Een tijd met een kans: 85% klaar binnen 8 dagen',
          ],
          answer: 'Een tijd met een kans: 85% klaar binnen 8 dagen',
          why: 'Zo staat het in de Kanban Guide: een tijd plus een kans, uit de eigen data.',
        },
        {
          q: 'Op een cumulatief stroomdiagram wordt de band van “testen” steeds dikker. Wat betekent dat?',
          options: [
            'Testen gaat sneller dan de andere stappen',
            'Werk hoopt zich op in testen: waarschijnlijk de bottleneck',
            'Er komt minder nieuw werk binnen',
            'Het team heeft bijna al het werk af',
          ],
          answer: 'Werk hoopt zich op in testen: waarschijnlijk de bottleneck',
          why: 'Een dikkere band betekent meer items tegelijk in die stap: er gaat meer in dan uit.',
        },
        {
          q: 'Je begeleidt een Kanban-team dat dagelijks naar het bord kijkt. Waarom let je elke dag op de work item age, de tijd dat een open item al onderweg is?',
          options: [
            'Het stelt de manager gerust dat iedereen bezig is',
            'Cycle time ken je pas aan het eind; leeftijd waarschuwt eerder',
            'De Scrum Guide eist het als onderdeel van de Daily Scrum',
            'Oude items sluiten zich dan na een tijdje vanzelf',
          ],
          answer: 'Cycle time ken je pas aan het eind; leeftijd waarschuwt eerder',
          why: 'Zoals een regelkaart: ingrijpen voordat het te laat is.',
        },
        {
          kind: 'all',
          q: 'Je helpt een team sturen op de doorstroming van werk (flow), niet op drukte. Het team heeft een SLE, de tijd waarbinnen een item meestal af is. Welke vragen stel je dan? Kies alle juiste antwoorden.',
          options: [
            'Hoe plannen we iedereen volledig in?',
            'Wat is onze SLE en hoeveel items staan boven de helft ervan?',
            'Wie heeft de meeste kaarten afgerond?',
            'Welke band op het stroomdiagram groeit?',
          ],
          answers: [
            'Wat is onze SLE en hoeveel items staan boven de helft ervan?',
            'Welke band op het stroomdiagram groeit?',
          ],
          why: 'De SLE en de groeiende band sturen op de stroom van werk. Iedereen volledig inplannen en personen vergelijken sturen op bezetting en op mensen, niet op flow.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een service level expectation (SLE) zegt binnen welke tijd een werkitem waarschijnlijk af is. Zet de stappen om die uit je eigen data te halen in de goede volgorde.',
          items: [
            'Meet de cycle times van afgeronde items',
            'Zoek het 85e percentiel van die tijden',
            'Spreek de SLE af: 85% klaar binnen die tijd',
            'Bespreek items die de grens naderen',
          ],
          why: 'Je begint bij eigen metingen, leest het percentiel af, formuleert de SLE en stuurt daarna op items die de grens naderen.',
        },
      ],
      situation: {
        scene: 'De technisch directeur van een fabrikant van verpakkingslijnen wil de vier PLC-programmeurs “voor 100% inplannen”, want klanten wachten te lang op aanpassingen. Hij vraagt jou om een planning die elke uur vult.',
        ask: 'Hoe reageer je?',
        model: '“Ik snap het doel: kortere wachttijd voor klanten. Maar 100% bezet werkt juist averechts. Elke storing of spoedklus moet dan wachten, en de rij groeit. In het eenvoudigste wachtrijmodel is de wachttijd bij 90% bezetting al ruim twee keer zo lang als bij 80%. Mijn voorstel: plan ze voor zo’n 80%, houd de rest vrij voor spoed en storingen, en beperk het aantal klussen tegelijk. We meten de doorlooptijd voor klanten, en die moet omlaag.”',
        rubric: [
          'Erkent het doel van de directeur',
          'Legt het verband tussen hoge bezetting en wachttijd uit',
          'Stelt een concreet plan en een meetbaar resultaat voor',
        ],
        pushback: {
          lines: [
            '“Dus ik betaal 20% voor niksdoen?”',
            '“Op de lijn plannen we de machines toch ook zo vol mogelijk?”',
          ],
          model: '“Je betaalt 20% voor snelheid: die tijd vangt storingen en spoed op, die nu alles verstoren. En op de lijn plan je de bottleneck vol, maar met buffers ervoor, omdat je weet dat variatie stilstand kost. Bij programmeurs is de variatie nog groter. Probeer het een kwartaal en kijk naar de doorlooptijd.”',
          rubric: [
            'Vertaalt vrije tijd naar snelheid en opvangcapaciteit',
            'Gebruikt de Lean-kennis van de lijn eerlijk, inclusief het verschil',
            'Stelt een proef met een meetbaar resultaat voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een directeur uit waarom 100% bezetting de wachttijd voor klanten verlengt.',
      terms: [
        {
          term: 'Service level expectation',
          def: 'Een verwachting voor hoe lang een item duurt, met een kans erbij, zoals 85% binnen 8 dagen. Uit de eigen data.',
        },
        {
          term: 'Percentiel',
          def: 'De waarde waar een bepaald deel van de metingen onder valt; het 85e percentiel heeft 85% van de metingen eronder.',
        },
        {
          term: 'Cumulatief stroomdiagram',
          def: 'Grafiek die per dag het aantal items per stap toont als gestapelde banden; een dikker wordende band wijst op ophoping.',
        },
        {
          term: 'Behoud van flow',
          def: 'Wat begint moet gemiddeld ook afkomen. Een voorwaarde voor de wet van Little.',
        },
        {
          term: 'Bezettingsgraad',
          def: 'Het deel van de beschikbare tijd dat mensen of machines bezig zijn. Dicht bij 100% lopen wachttijden snel op.',
        },
      ],
    },
  ],
};

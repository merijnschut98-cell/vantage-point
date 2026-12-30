// perf.dashboards (Nederlands, concept): onderwerp B4 Het bord in gebruik, vier niveaus: een teambord lezen, een bord dat stuurt, muur/scherm/telefoon, van bord naar directie.
// Niveau 2 is de oude les pm.perform.board in delen. Alle bedrijven, personen en getallen zijn verzonnen.
export default {
  lessons: [
    {
      id: 'perf.dashboards.readboard',
      gist: 'Lees een teambord rij voor rij, veiligheid eerst: het cijfer, het plan, de trend en dan de actie.',
      title: 'Een teambord lezen',
      pre: [
        {
          q: 'Op een teambord staat bij levering alleen “46 kratten”. Wat heb je vooral nodig om te weten of dat goed is?',
          options: [
            'Hoeveel kratten het andere team wegbracht',
            'Wie van de ploeg de kratten heeft klaargezet',
            'Het plan: hoeveel kratten het er moesten zijn',
            'Een grotere grafiek met duidelijkere kleuren',
          ],
          answer: 'Het plan: hoeveel kratten het er moesten zijn',
          why: 'Zonder afspraak vooraf is 46 alleen een aantal. Met het plan ernaast zie je of er iets aan de hand is.',
        },
      ],
      parts: [
        {
          id: 'hangs',
          title: 'Wat er hangt',
          teach: [
            'Een teambord is een bord bij de werkplek waarop een team zijn eigen werk bijhoudt. Het kan een whiteboard of een scherm zijn.\n\nPer onderwerp staan er meestal vier dingen: het cijfer (wat er uitkwam), het plan (wat er had moeten uitkomen), de trend (hoe het de laatste weken liep) en de actie (wie wat doet, en wanneer). Een naam bij een actie zegt wie het oppakt. Het is geen oordeel over die persoon.',
          ],
          why: [
            'Een los cijfer zegt niet of het goed is. Plan, richting en actie maken er iets van waar een team mee verder kan.',
          ],
          simpler: [
            'Stel, je bent ziek: wat de thermometer aangeeft, wat normaal is, of het al dagen oploopt en wat je eraan doet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rows',
          title: 'De vier rijen',
          teach: [
            'De cijfers zijn op een teambord vaak ingedeeld als SQDC (safety, quality, delivery, cost: veiligheid, kwaliteit, levering, kosten).\n\n• Veiligheid: ongevallen, bijna-ongelukken, gevaarlijke plekken.\n• Kwaliteit: is het in één keer goed? Denk aan afkeur en klachten.\n• Levering: is het op tijd en genoeg?\n• Kosten: wat het werk kost, zoals overuren of weggegooid materiaal.',
            'Veiligheid staat bovenaan, omdat daar iemand gewond kan raken. Een veiligheidsvoorval krijgt een eigen regel en meld je apart, niet als bijzin bij een late order.\n\nSommige teams voegen een rij toe, bijvoorbeeld voor mensen. Welke cijfers in een rij komen, leer je in “Kiezen en schrappen”.',
          ],
          why: [
            'Met vaste rijen weet iedereen waar hij moet kijken, en valt het op als een team maar één kant van het werk meet.',
            'In een zin over een late vracht leest iemand zo over het gevaar heen.',
          ],
          simpler: [
            'Denk aan een keuring van een auto: remmen, uitlaat, lampen. Elk onderdeel zegt iets anders over dezelfde wagen, en goede lampen maken slechte remmen niet goed.',
            null,
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'order',
          title: 'De leesvolgorde',
          teach: [
            'Begin bovenaan, bij veiligheid. Lees dan per rij in een vaste volgorde: eerst het cijfer, dan het plan, dan de trend, dan de actie. Zeg de trend kort: loopt op, daalt of blijft gelijk.\n\nZeg het als één korte uitleg: dit kwam eruit, dit was afgesproken, zo liep het de laatste weken, en dit doet iemand eraan.\n\nDeze volgorde en deze woorden zijn gewoonte uit de praktijk, geen norm.',
          ],
          why: [
            'Zo weet de luisteraar eerst wat er aan de hand is. Een actie zonder dat begin klinkt als een opdracht uit de lucht.',
          ],
          simpler: [
            'Denk aan een weerbericht: eerst wat het nu is, dan wat normaal is voor de tijd van het jaar, dan de lijn van de week, en pas dan of je een jas meeneemt.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.readboard.board',
              alt: 'Tabel van een teambord met de rijen veiligheid, kwaliteit, levering en kosten, met per rij cijfer, plan, trend en actie.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. De persafdeling van een onderdelenfabrikant. Op dinsdagochtend leest de teamleider het bord van maandag voor, per rij: de stand (cijfer, plan, trend) en de actie.\n\nVeiligheid, ongevallen: 0, plan 0, blijft gelijk. Actie: geen.\nKwaliteit, afgekeurde stuks: 5, plan 2, rood, loopt op. Actie: “matrijs verschoven, Ali stelt om 10:00 af”.\nLevering, kratten: 46, plan 50, rood, blijft gelijk. Actie: “staal te laat, Noor belt om 9:00”.\nKosten, overuren: 4, plan 6, daalt. Actie: geen.\n\nBij afkeur en overuren geldt: hoe lager, hoe beter. Daarom is 5 bij een plan van 2 rood, en 4 bij een plan van 6 niet. Meer daarover staat in “Afwijkingen laten zien”.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'normal',
          title: 'Normaal of niet',
          teach: [
            'Op een goed bord zie je in één oogopslag wat normaal is en wat niet. Normaal: het loopt zoals afgesproken. Afwijkend: het plan is niet gehaald, er ontbreekt iets of iets is gevaarlijk.\n\nTeams kleuren dat vaak groen en rood. Zet er een woord of teken bij, want niet iedereen ziet die twee kleuren goed uit elkaar.',
            'Rood zegt alleen dat het niet volgens plan is. Het zegt niet waardoor, en ook niet dat iemand iets fout deed.\n\nGevaar staat hier los van. Kan er iemand gewond raken, dan ga je meteen naar de leidinggevende op de vloer, ook als het hele bord groen is. Wat je bij rood opschrijft, leer je in “Een prestatiebord dat stuurt”. De kleuren van een project staan in “Eerlijke status”. De volgorde van een dagstart leer je in “Tien minuten aan het bord”.',
          ],
          why: [
            'Een team heeft weinig tijd aan het bord. Wat afwijkt moet vanzelf opvallen, zodat het gesprek daarheen gaat.',
            'Wie rood als schuld leest, gaat het liever vermijden dan laten zien.',
          ],
          simpler: [
            'Denk aan een lampje op het dashboard van een auto. Je hoeft niet alle onderdelen na te lopen: wat aandacht vraagt, meldt zich zelf.',
            null,
          ],
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Dat bord hangt er, maar wat staat er nou eigenlijk?”',
      recall: [
        {
          kind: 'match',
          q: 'Een teambord in een magazijn. Koppel elke regel aan wat het is.',
          pairs: [
            ['“Gisteren 180 orders ingepakt”', 'Het cijfer'],
            ['“Per dag 200 orders afgesproken”', 'Het plan'],
            ['“Drie weken op rij iets minder”', 'De trend'],
            ['“Mo vult vóór 7:00 de dozen aan”', 'De actie'],
          ],
          why: 'Wat eruit kwam is het cijfer, wat was afgesproken het plan, de richting over weken de trend, en wie wat doet de actie.',
        },
        {
          q: 'Een team houdt op zijn bord bij: orders op tijd, afgekeurde stuks en overuren. Welk onderwerp dat op een teambord hoort, ontbreekt?',
          options: [
            'Veiligheid: er staat niets over letsel of gevaar',
            'Kosten: er staat nergens een bedrag in euro’s',
            'Levering: er staat niet hoeveel er besteld is',
            'Kwaliteit: er staat niets over klanten zelf',
          ],
          answer: 'Veiligheid: er staat niets over letsel of gevaar',
          why: 'Op tijd is levering, afkeur is kwaliteit en overuren zijn kosten. Over gewond raken gaat geen van de drie.',
        },
        {
          kind: 'order',
          q: 'Bij een netbeheerder lees je op het teambord de rij Levering hardop voor, over het plaatsen van meters. Zet je zinnen in een volgorde die iemand zonder het bord kan volgen.',
          items: [
            '“Gisteren zijn er 31 meters geplaatst.”',
            '“Dat zijn er vier minder dan de 35 die waren afgesproken.”',
            '“Dat tekort wordt al drie weken iets groter.”',
            '“Omdat het tekort groeit, zoekt Daan om 10:00 uit waarom.”',
          ],
          why: 'Eerst het cijfer, dan het plan ernaast, dan de trend van het verschil en als laatste de actie die daaruit volgt.',
        },
        {
          kind: 'all',
          q: 'Je loopt langs een inpaktafel en let op wat anders is dan het hoort te zijn. Welke dingen wijken af? Kies alle juiste antwoorden.',
          options: [
            'Er zijn 30 dozen ingepakt en het plan was 40',
            'Er zijn 40 dozen ingepakt en het plan was 40',
            'Het vak voor het cijfer van vandaag is leeg',
            'De ploeg had het druk en haalde haar plan',
            'Op de inpaktafel ligt een opengeklapt mes',
          ],
          answers: [
            'Er zijn 30 dozen ingepakt en het plan was 40',
            'Het vak voor het cijfer van vandaag is leeg',
            'Op de inpaktafel ligt een opengeklapt mes',
          ],
          why: 'Een gemist plan, een ontbrekend cijfer en iets gevaarlijks wijken af. Het plan halen is normaal, ook op een drukke dag. Aan het mes kan iemand zich snijden: meld het meteen bij de leidinggevende op de vloer.',
        },
      ],
      practice: [
        {
          q: 'Een teambord heeft vaste rijen, zoals Veiligheid, Levering en Kosten. Een heftruck reed bijna iemand aan, waardoor een vracht te laat vertrok. De teamleider schrijft in de rij Levering: “vracht laat, bijna-aanrijding”. Wat stel je voor?',
          options: [
            '“Laat het zo staan, de late vracht kwam door dat voorval.”',
            '“Zet het bij Kosten, want te laat leveren kost geld.”',
            '“Haal de aanrijding weg, er is niemand geraakt.”',
            '“Geef de bijna-aanrijding een eigen regel bij Veiligheid.”',
          ],
          answer: '“Geef de bijna-aanrijding een eigen regel bij Veiligheid.”',
          why: 'Een bijna-ongeluk hoort bij veiligheid en staat los. Als bijzin bij een late vracht krijgt het te weinig aandacht. Wacht niet op het bord: meld het meteen bij de leidinggevende op de vloer.',
        },
        {
          q: 'De teamleider begint bij het bord met: “Noor belt de leverancier.” Een nieuwe collega vraagt: “Waarvoor?” Wat had ze eerst moeten zeggen?',
          options: [
            'Wie van de ploeg de levering had gemist',
            'Wat er uitkwam en wat er was afgesproken',
            'Hoe lang het gesprek van Noor gaat duren',
            'Welke acties er vorige maand openstonden',
          ],
          answer: 'Wat er uitkwam en wat er was afgesproken',
          why: 'Met het cijfer en het plan weet de collega wat er aan de hand is. Dan begrijpt hij waarvoor de actie dient.',
        },
        {
          q: 'Op het bord is elke rij groen. Een operator zegt tegen je dat hij bij het laden bijna bekneld raakte. Wat doe je?',
          options: [
            'Het op het bord schrijven en morgen bij het overleg noemen',
            'Vragen of hij het zelf op het bord wil bijschrijven',
            'Meteen met hem naar de leidinggevende op de vloer',
            'Niets veranderen, de rij Veiligheid staat op groen',
          ],
          answer: 'Meteen met hem naar de leidinggevende op de vloer',
          why: 'Gevaar wacht niet op het bord of het volgende overleg. Een groene rij zegt niets over wat er net gebeurde.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een depot van een netbeheerder staat een nieuwe monteur voor het teambord. “Al die vakjes”, zegt hij, “wat moet ik hiermee?” De teamleider is er even niet.',
        ask: 'Wat leg je uit?',
        model: 'Het bord is van jullie team, voor het werk van nu. We beginnen bovenaan bij veiligheid. Per rij zie je wat eruit kwam, wat de bedoeling was, hoe het de laatste weken ging en wie er iets aan doet. Kijk, bij levering: 18 klussen, 20 gepland, en Kim regelt het materiaal. Wat jij op het bord zet, vraag je het best even aan je teamleider.',
        rubric: [
          'Legt de rijen en de leesvolgorde in gewone woorden uit',
          'Laat het zien aan één rij van het bord',
          'Verwijst voor de afspraken van dit team naar de teamleider',
        ],
        pushback: {
          lines: [
            'Dat bord is toch iets voor de baas, niet voor mij.',
            'En als er door mij iets rood staat, krijg ik dan op mijn kop?',
          ],
          model: 'Jij weet het eerst wat er in de weg zat, dus het is ook van jou. Rood betekent dat het plan niet gehaald is, niet dat iemand iets fout deed. Hoe jullie hier met rood omgaan, moet je teamleider zeggen. Zullen we het hem straks samen vragen?',
          rubric: [
            'Legt uit waarom het bord ook van de monteur is',
            'Zegt wat rood wel en niet betekent',
            'Belooft niets namens de teamleider en stelt voor het te vragen',
          ],
        },
      },
      sayIt: 'Leg in 45 seconden uit hoe je een teambord leest.',
      terms: [
        {
          term: 'Teambord',
          def: 'Een bord bij de werkplek waarop een team zijn eigen cijfers, plan, trend en acties bijhoudt.',
        },
        {
          term: 'SQDC',
          def: 'Safety, quality, delivery, cost (veiligheid, kwaliteit, levering, kosten): vier vaste rijen op veel teamborden.',
        },
        { term: 'Trend', def: 'De richting van een cijfer over meerdere weken.' },
        {
          term: 'Afwijkend',
          def: 'Niet zoals afgesproken: het plan gemist, iets dat ontbreekt of iets gevaarlijks.',
        },
      ],
    },
    {
      id: 'perf.dashboards.board',
      gist: 'Een bord stuurt als je in een minuut ziet of het team op schema ligt, en bij elk rood een actie of notitie staat.',
      title: 'Een prestatiebord dat stuurt',
      pre: [
        {
          q: 'Wat moet een voorbijganger binnen ongeveer een minuut op het prestatiebord van een team kunnen zien?',
          options: ['Iedere KPI van het team, voor volledige transparantie op het bord', 'De plek van het team op de ranglijst van de teams in de fabriek deze maand', 'Of het team vandaag op schema ligt, en wat er gebeurt waar dat niet zo is', 'Het volledige maandrapport, geprint en opgehangen zodat iedereen het kan lezen'],
          answer: 'Of het team vandaag op schema ligt, en wat er gebeurt waar dat niet zo is',
          why: 'Zie je dat het team twaalf stuks achterloopt en wie dat vanmiddag oplost, dan werkt het bord. Hangt alles erop, dan leest niemand het in een minuut.',
        },
      ],
      parts: [
        {
          id: 'minute',
          title: 'Sturen in een minuut',
          teach: [
            'Dagelijkse sturing betekent het gewone werk elke dag op standaard houden: plannen, checken, bijsturen. Het zichtbare hulpmiddel is het prestatiebord bij de eigen werkplek van het team, het tier 1-bord in een ladder van korte dagelijkse overleggen. Die ladder, met escaleren tussen de niveaus, staat in Landen (Getrapt overleg en escaleren).\n\nEen bord stuurt als een voorbijganger in ongeveer een minuut ziet of het team op schema ligt, waar niet, en wie wat doet om dat op te lossen. Die minuut is een vuistregel.',
            'Op het bord staat per cijfer plan tegenover werkelijk, vaak in de rijen SQDC: safety, quality, delivery, cost. Wat er hangt en hoe je het leest, staat in “Een teambord lezen”. Deze les gaat over wat er daarna gebeurt: bijsturen.\n\nEen trend van de laatste weken en een actielijst met eigenaar en datum horen erbij.',
          ],
          why: [
            'Een bord dat lang studeren vraagt, wordt overgeslagen. Dan komt de reactie te laat of helemaal niet.',
            'Plan naast werkelijk maakt het gat zichtbaar, en de actielijst laat zien of iemand het oppakt.',
          ],
          simpler: [
            'Denk aan het bord met vertrektijden op een station. Je kijkt even omhoog en weet of je trein op tijd is en wat je moet doen.',
            null,
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'red',
          title: 'Elk rood: actie of notitie',
          teach: [
            'Elke dag wordt rood of groen gekleurd tegenover het doel. De regel die het laat werken: bij elk rood staat een actie of een notitie.\n\nIets ernstigs, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet.\n\nGemist uur of gemiste dag: schrijf de reden erbij; komt die steeds terug, dan wordt het een actie met een eigenaar. Grenzen en signalen leer je in “Waar leg je de actiegrens?” en “Signaal en ruis in het overleg”.',
            'Week- of maandcijfer:\n• Is de actiegrens overschreden, doe dan wat is afgesproken.\n• Anders: is er een signaal? Ja: controleer de telling, zoek dan de oorzaak. Nee: noteer “binnen de gewone schommeling, deze week geen actie” (of: deze maand).\n• Nog geen grafiek met grenzen of minder dan ongeveer tien punten: “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt.\n• Niveau niet goed genoeg, signaal of niet: verbeterproject.',
          ],
          model: { id: 'perf.dashboards.board.red', after: 1 },
          why: [
            'Een reden weet je nog als het net gebeurd is, en dan kan iemand nog helpen. Een week later is het gokken.',
            'Eén rode week kan toeval zijn. Wie er toch een oorzaak bij zoekt, verandert iets wat niet kapot was.',
          ],
          simpler: [
            'Denk aan een lekke band: die reden schrijf je meteen op. Een maand met iets hogere benzinekosten dan gewoonlijk hoef je niet meteen uit te pluizen.',
            null,
          ],
          ask: ['r2', 'r4', 'c1'],
        },
        {
          id: 'hourly',
          title: 'Het uur-per-uurbord',
          teach: [
            'Het uur-per-uurbord (hour-by-hour chart) laat per uur het geplande aantal zien, het werkelijke aantal en, bij achterstand, de reden. David Mann beschrijft het in Creating a Lean Culture als een middel waarmee een leidinggevende binnen het uur kan bijsturen in plaats van de volgende dag.',
            'Veel praktijkmensen willen het met de hand aan de lijn ingevuld zien: wie het getal opschrijft, ziet de misser.\n\nHet plan per uur volgt uit de werkminuten en de takt: de tijd die je per stuk hebt om aan de vraag te voldoen. Deel de werkminuten van dat uur, zonder pauze, door de takt. Meer staat in “Takt, cyclustijd en doorlooptijd”.',
          ],
          why: [
            'Per uur kijken geeft nog tijd om dezelfde dag iets te doen. Een dagtotaal komt daarvoor te laat.',
            'Een plan dat geen rekening houdt met pauzes, kleurt rood zonder dat er iets misging.',
          ],
          simpler: [
            'Denk aan een lange wandeling met tussenstops. Kijk je bij elke stop op je horloge, dan kun je nog versnellen. Kijk je alleen bij aankomst, dan niet.',
            null,
          ],
          pictures: [
            {
              id: 'perf.dashboards.board.hours',
              alt: 'Tabel van drie uren met plan, werkelijk en reden: 40 en 38, 40 en 29, 30 en 27.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een assemblagecel werkt met een takt van 1,5 minuut per stuk. De teamleider vult per uur in: plan, werkelijk en reden.\n\nUur 7–8, geen pauze: plan 60 / 1,5 = 40, werkelijk 38. Reden: “mal gewisseld”.\nUur 8–9: plan 40, werkelijk 29. Reden: “wachten op behuizingen”, deze week voor de derde keer. Om 8:45 staat de cel stil en belt de teamleider logistiek; om 9:04 zijn de behuizingen er.\nUur 9–10, 15 minuten pauze: plan 45 / 1,5 = 30, werkelijk 27. Reden: “pas om 9:04 gestart”.\n\nDe assemblagecel per uur, plan en werkelijk: 40 en 38, 40 en 29, 30 en 27. Samen 94 van 110, dus 16 achter. In het overleg van 10:00 komt op de actielijst: “Behuizingen om 6:45 bij de cel, een week lang controleren. Eigenaar: teamleider logistiek.”',
            split: 'De assemblagecel per uur, plan',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'leaders',
          title: 'Leiders die opvolgen',
          teach: [
            'Mann noemt vier elementen van lean management: leiderstandaardwerk, visuele sturing, dagelijkse verantwoording en discipline van leidinggevenden. Het bord is visuele sturing (visual control): het laat in één oogopslag normaal tegenover afwijkend zien. Op zichzelf is het behang; het werkt alleen als leidinggevenden er op vaste tijden naar kijken en de acties opvolgen.\n\nDe andere elementen staan in Landen (Leiderstandaardwerk en de gembawalk).',
            'In de praktijk ziet dat er zo uit.\n• Leiderstandaardwerk: de chef heeft een vaste ronde.\n• Dagelijkse verantwoording: wie een actie heeft, zegt hoe het staat.\n• Discipline: de ronde gaat ook door als het druk is.\n\nBij het bord vraagt de chef naar het werk en de acties, niet naar wie het fout deed.',
          ],
          model: { id: 'perf.dashboards.board.leaders', after: 1 },
          why: [
            'Het team stopt met opschrijven als er niets met de redenen gebeurt. Opvolgen laat zien dat invullen zin heeft.',
            'Wie bij het bord een schuldige zoekt, krijgt de volgende keer vage redenen.',
          ],
          simpler: [
            'Denk aan een sportschema aan de koelkast. Het helpt pas als iemand op vaste dagen meekijkt en vraagt hoe het ging.',
            null,
          ],
          ask: ['r5', 'c2'],
        },
        {
          id: 'wrong',
          title: 'Wat misgaat',
          teach: [
            'Wat misgaat:\n• Een bord dat een kantoormedewerker bijwerkt voor bezoekers\n• Data van gisteren uit het systeem\n• Vijfentwintig grafieken die niemand op twee meter kan lezen\n• Rode dagen die wekenlang rood blijven zonder notitie.\n\nOok een ranglijst met namen hoort hierbij: dan gaat het bord over mensen in plaats van over het werk, en schrijft niemand nog graag een eerlijke reden op. Zie ook “Als het bord een schandpaal wordt”.',
            'Een scherpe vraag voor bij het bord: “Wat is er op de vloer veranderd door wat hier gisteren op het bord stond?”',
          ],
          why: [
            'In al deze gevallen hangt er iets, maar niemand in het team gebruikt het om vandaag iets anders te doen.',
            'De vraag gaat niet over hoe netjes het bord is, maar over wat het in gang heeft gezet.',
          ],
          simpler: [
            'Denk aan een kunstplant in een wachtkamer. Van een afstand lijkt hij te leven, maar niemand geeft hem water en er groeit niets.',
            null,
          ],
          ask: ['r6', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als je het bord moet uitleggen, werkt het nog niet.”',
      recall: [
        {
          q: 'In een werkcel moet er elke 2 minuten een stuk klaar zijn om de klant bij te houden, de takt. Op het bord staat per uur hoeveel stuks gepland zijn. Van 9:00 tot 10:00 is er 10 minuten pauze. Hoeveel stuks plan je voor dat uur?',
          number: 25,
          tolerance: 0.5,
          unit: 'stuks',
          hint: 'Neem de werkminuten in dat uur en deel die door de takt.',
          why: '60 − 10 = 50 werkminuten; 50 / 2 = 25 stuks.',
        },
        {
          q: 'Op het bord van een ploeg staan de letters SQDC: vier onderwerpen die ze elke dag langsloopt, het belangrijkste eerst. Waar staan de letters voor?',
          hint: 'Elke letter is een rij op het bord. Waar kijkt een team elke dag naar, van boven naar beneden?',
          options: ['Speed, quality, delivery, cost: snelheid, kwaliteit, levering, kosten', 'Safety, quantity, delivery, cost: veiligheid, aantal, levering, kosten', 'Safety, quality, delivery, cost: veiligheid, kwaliteit, levering, kosten', 'Safety, quality, downtime, cost: veiligheid, kwaliteit, stilstand, kosten'],
          answer: 'Safety, quality, delivery, cost: veiligheid, kwaliteit, levering, kosten',
          why: 'Safety gaat voor, want een order is nooit een ongeluk waard. Daarna komt wat de klant merkt: is het product goed, en is het op tijd? Aantallen en stilstand vallen onder levering. De kosten komen als laatste. Zo ziet een ploeg meteen wat voorgaat als er te weinig tijd is.',
        },
        {
          q: 'Op het bord van een team waren deze maand acht dagen rood: het doel is toen niet gehaald. Het vakje “oorzaak en actie” bleef leeg. De teamleider wil het doel nu verlagen. Wat raad je hem als eerste aan?',
          options: ['Een maand wachten, want een slechte maand haalt het team weer in', 'Het doel verlagen, want acht keer rood maakt mensen moedeloos', 'De cijfers laten nakijken, want zo vaak rood kan niet kloppen', 'Bij rood opschrijven wat er misging en wie er iets aan doet'],
          answer: 'Bij rood opschrijven wat er misging en wie er iets aan doet',
          why: 'Rood betekent dat er iets misging. Vraagt niemand wat, dan komt het morgen weer en is het bord alleen administratie. Of het doel echt te hoog is, weet je pas als je de oorzaken kent. Verlaag je het nu, dan wordt het bord groen terwijl er op de vloer niets verandert.',
        },
        {
          q: 'Op een bord aan de lijn staat voor ieder uur hoeveel stuks er gepland waren en hoeveel er zijn gemaakt. Een computer kan dat ook bijhouden. Waarom laten veel fabrieken een operator het toch zelf opschrijven?',
          options: ['Auditors willen een papieren lijst van ieder uur zien', 'Een handgeschreven getal klopt beter dan de telling', 'Het is goedkoper dan een scherm kopen voor de lijn', 'Hij ziet meteen wat er mist en kan nog bijsturen'],
          answer: 'Hij ziet meteen wat er mist en kan nog bijsturen',
          why: 'Schrijf je zelf 34 op waar 40 gepland was, dan vraag je je af waar het aan lag. Je kunt er dat uur nog iets aan doen of hulp vragen. Een scherm vult zichzelf in, en dan kijkt soms de hele dienst niemand. De machine telt meestal wel nauwkeuriger.',
        },
        {
          q: 'Op een teambord staat bij een uur dat jullie vanochtend misten: “gewone schommeling”. Bij het rode weekcijfer klachten staat: “drukke week”. Dat weekcijfer is niet ongewoon, blijft onder de actiegrens en het niveau is goed genoeg. Wat zeg je tegen het team?',
          options: [
            '“Goed zo, want bij beide missers staat een notitie.”',
            '“Zet bij het weekcijfer ook een actie met een eigenaar.”',
            '“Haal ze allebei weg, één uur en één week zijn toeval.”',
            '“Draai het om: een reden bij het uur, niet bij de week.”',
          ],
          answer: '“Draai het om: een reden bij het uur, niet bij de week.”',
          why: 'Van een gemist uur weet het team de reden nog, dus die schrijf je op. Wijkt een weekcijfer niet vreemd af, dan is “drukke week” een gok. Daar hoort: “binnen de gewone schommeling, deze week geen actie”.',
        },
        {
          q: 'Een chef komt elke ochtend op vaste tijd bij het bord, leest de redenen, knikt en loopt door. Eerst schreef het team precies op wat er misging. Nu staat er alleen nog “storing”. Wat stel je de chef voor?',
          options: [
            'Een lijst met vaste redenen ophangen, dan is kiezen sneller',
            'Eén reden aanpakken en het team laten weten wat dat opleverde',
            'Het team vragen om voortaan weer volledige redenen te geven',
            'Twee keer per dag langskomen, zodat het team zich gezien voelt',
          ],
          answer: 'Eén reden aanpakken en het team laten weten wat dat opleverde',
          why: 'Het team kon het wel, maar er gebeurde niets met de redenen. Een lijst, een verzoek of nog een ronde verandert dat niet. Zien dat een reden iets in gang zet, wel.',
        },
        {
          kind: 'best',
          q: 'Op het bord van een klantenservice staat “fouten per medewerker”, met namen. De teamleider wil zo scherper sturen. Je projectleider vraagt wat jullie voorstellen. Wat is het beste?',
          options: [
            'De namen vervangen door nummers, zodat niemand ze bij naam leest',
            'De lijst laten staan en de drie besten groen maken',
            'Fouten per soort bijhouden en iemands werk onder vier ogen bespreken',
            'De lijst laten staan met de tekst dat het geen oordeel is',
          ],
          answer: 'Fouten per soort bijhouden en iemands werk onder vier ogen bespreken',
          close: 'De namen vervangen door nummers, zodat niemand ze bij naam leest',
          why: 'Op soort fout kan het team sturen zonder iemand te kijk te zetten, en de teamleider bespreekt iemands werk met hem alleen. Met nummers blijft in een klein team vaak duidelijk wie wie is.',
        },
      ],
      practice: [
        {
          q: 'Een teamleider vraagt of het bord van zijn team in ongeveer een minuut te lezen is. Hoe test je dat?',
          options: [
            'Iemand van een ander team laten vertellen waar het nu achterloopt',
            'Het eigen team vragen of het bord voor hen duidelijk genoeg is',
            'Natellen of er niet meer dan tien cijfers op het bord staan',
            'Nagaan of de vakken van vandaag netjes zijn ingevuld',
          ],
          answer: 'Iemand van een ander team laten vertellen waar het nu achterloopt',
          why: 'Het gaat om wat een voorbijganger ziet. Het eigen team weet al wat er speelt, en weinig cijfers of volle vakken zeggen nog niet of het gat opvalt.',
        },
        {
          kind: 'all',
          q: 'Een inpakteam schrijft een notitie bij elk rood vak: daar is het doel niet gehaald. Geen cijfer is over de actiegrens. Een signaal is een uitschieter of patroon dat niet bij toeval past. Welke notities volstaan? Kies alle juiste antwoorden.',
          options: [
            'Uur 9–10 rood: “tape op, Sam haalt om 10:00 nieuwe rollen”',
            'Dinsdag: “volgende keer beter opletten met z’n allen”',
            'Weekcijfer zonder signaal: “binnen de gewone schommeling, deze week geen actie”',
            'Zes weken gegevens: “nog te vroeg om te zeggen; Eva maakt de grafiek, kijken op 3 mei”',
            'Weekcijfer met signaal: “gezien, we houden het in de gaten”',
          ],
          answers: [
            'Uur 9–10 rood: “tape op, Sam haalt om 10:00 nieuwe rollen”',
            'Weekcijfer zonder signaal: “binnen de gewone schommeling, deze week geen actie”',
            'Zes weken gegevens: “nog te vroeg om te zeggen; Eva maakt de grafiek, kijken op 3 mei”',
          ],
          why: 'Een reden bij een uur, de vaste notitie zonder signaal en “te vroeg” met naam en datum volstaan. Een goed voornemen is geen reden, en bij een signaal zoek je de oorzaak.',
        },
        {
          kind: 'match',
          q: 'Lean vraagt ook iets van hoe chefs leidinggeven. Dat heet lean management en het heeft vier onderdelen. Koppel wat je in een fabriek ziet aan het onderdeel dat het laat zien.',
          pairs: [
            ['Op de kaart van de chef staat: 8:30 lijn 2, 8:45 magazijn', 'Leiderstandaardwerk'],
            ['Op het gereedschapsbord valt een lege plek meteen op', 'Visuele sturing'],
            ['Ali zegt dat de pomp nog niet besteld is, en waarom', 'Dagelijkse verantwoording'],
            ['Er is een klant op bezoek, en toch staat de chef om 8:30 bij lijn 2', 'Discipline van leidinggevenden'],
          ],
          why: 'De kaart met tijden is standaardwerk van de leider, de lege plek maakt de afwijking zichtbaar, Ali legt verantwoording af, en dat de chef ondanks het bezoek komt, is discipline.',
        },
        {
          kind: 'all',
          q: 'Welke waarnemingen wijzen erop dat een bord niet stuurt? Kies alle juiste antwoorden.',
          options: [
            'Het bord hangt bij de receptie, ver van de werkplek',
            'Het team wijst ernaar als het een probleem bespreekt',
            'Niemand in het team weet wat er gisteren op stond',
            'Naast een rood vak staan een naam en een datum',
            'De redenen staan er in verschillende handschriften',
          ],
          answers: [
            'Het bord hangt bij de receptie, ver van de werkplek',
            'Niemand in het team weet wat er gisteren op stond',
          ],
          why: 'Een bord bij de receptie is er voor bezoek, en wat niemand onthoudt heeft niets in gang gezet. Wijzen, een naam met datum en verschillende handschriften laten zien dat het team het gebruikt.',
        },
      ],
      situation: {
        scene: 'Bij een kunststoffabriek laat de operationeel manager je trots een groot scherm boven elke lijn zien, met 18 grafieken die elke minuut verversen vanuit de machinedata. Je ziet dat de teamleiders tijdens de dagstart nooit omhoog kijken; ze praten vanaf een papieren lijstje.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou de schermen houden, maar wat het team ziet terugbrengen tot vier of vijf cijfers, met plan tegenover werkelijk voor vandaag en een trend. Ik vraag de teamleiders waar ze het papieren lijstje voor gebruiken en bouw dat in. Dan voeg ik toe wat de schermen missen: een plek voor de reden en de actie naast elk rood, ingevuld door het team. Vier weken testen op één lijn en de teamleiders vragen of het helpt.',
        rubric: [
          'Bouwt voort op de investering in plaats van die af te serveren',
          'Brengt de inhoud terug tot waar het team op stuurt en voegt redenen en acties toe',
          'Betrekt de teamleiders en test op één lijn',
        ],
        pushback: {
          lines: [
            'We hebben veertigduizend euro aan die schermen uitgegeven. Ik ga niet terug naar papier.',
            'De data staat er allemaal op. De teamleiders moeten het gewoon gebruiken.',
          ],
          model: 'Terug naar papier hoeft niet; de schermen blijven. Maar een scherm met 18 grafieken laat data zien, geen besluiten. Laten we het terugbrengen tot de vijf cijfers waar het team op handelt en een veld voor de reden en de actie toevoegen. Als de teamleiders het gaan gebruiken, verdient je investering zich terug. Kunnen we het vier weken op lijn 3 proberen?',
          rubric: [
            'Erkent de investering en dat de data goed is',
            'Herhaalt het verschil tussen data tonen en sturen',
            'Stelt een korte proef op één lijn voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat ervoor zorgt dat het prestatiebord van een team stuurt in plaats van versiert.',
      terms: [
        { term: 'Dagelijkse sturing', def: 'Het gewone werk elke dag op standaard houden: plannen, checken en bijsturen, aan het bord van het team.' },
        {
          term: 'Prestatiebord',
          def: 'Een bord bij de werkplek van het team met een paar cijfers, plan tegenover werkelijk, trends en acties.',
        },
        { term: 'Takt', def: 'De tijd die je per stuk hebt om aan de vraag van de klant te voldoen.' },
        {
          term: 'Uur-per-uurbord',
          def: 'Een bord dat per uur het geplande aantal, het werkelijke aantal en de reden van een eventueel gat laat zien.',
        },
        {
          term: 'Visuele sturing',
          def: 'Een bord, markering of signaal dat in één oogopslag normaal tegenover afwijkend laat zien; een van de vier elementen van Mann.',
        },
      ],
    },
    {
      id: 'perf.dashboards.alive',
      gist: 'Kies de vorm met drie vragen: wie ziet het, wie schrijft, hoe snel; repareer of stop een dood bord samen met het team.',
      title: 'Muur, scherm of telefoon?',
      pre: [
        {
          q: 'Zes monteurs werken de hele dag bij klanten en komen zelden in het depot. De teamleider wil daar een bord aan de muur. Wat is je eerste zorg?',
          options: [
            'Een whiteboard oogt ouderwets naast een scherm',
            'De monteurs zien het zelden, dus wie gebruikt het?',
            'Een muurbord kan minder cijfers tonen dan een scherm',
            'Het depot heeft daar misschien geen plek meer voor',
          ],
          answer: 'De monteurs zien het zelden, dus wie gebruikt het?',
          why: 'Een bord werkt voor wie ervoor staat. Als het team er niet komt, helpt geen enkele opmaak.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie vragen voor de vorm',
          teach: [
            'Muur, scherm of telefoon? Stel eerst drie vragen:\n1. Wie moet het zien, en waar is hij dan?\n2. Wie schrijft erop?\n3. Hoe snel moet het veranderen?\n\nEen team op één plek dat zelf schrijft, is goed geholpen met een muurbord. Verandert een cijfer elke minuut uit een systeem, dan ligt een scherm voor de hand. Is het team onderweg, dan komt de telefoon in beeld.',
            'Deskundigen zijn het niet eens over schermen en whiteboards. Een scherm is actueel en bespaart schrijven. Een bord dat het team zelf invult, geeft eigenaarschap. Beide komen uit ervaring, niet uit hard bewijs. Het verschil met een managementrapport staat in “Scherm op de vloer of managementrapport”.',
          ],
          model: { id: 'perf.dashboards.alive.three', after: 1 },
          why: [
            'De vorm volgt uit het gebruik. Wie met het apparaat begint, ontdekt pas later dat de mensen er niet bij kunnen.',
            'Wie het bewijs groter maakt dan het is, kan het later niet waarmaken bij de klant.',
          ],
          simpler: [
            'Denk aan een briefje voor je huisgenoten. Op de koelkast als iedereen daar langskomt, in de groepsapp als ze weg zijn, en groot op de deur als het meteen moet opvallen.',
            null,
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'mix',
          title: 'Tellen en schrijven',
          teach: [
            'Je hoeft niet één vorm te kiezen: een mengvorm kan ook. Laat het systeem tellen wat het goed telt, zoals aantallen en stilstand. Laat mensen erbij schrijven wat het systeem niet weet: de reden, wie iets doet en wanneer.\n\nSpreek af waar de reden staat en wie hem invult, zodat er niet twee verhalen naast elkaar bestaan. Waarom een bord en een rapport kunnen verschillen, staat in “Wat leeft waar: werktool en systeem van vastlegging”.',
          ],
          why: [
            'Een sensor merkt dat de band stilstaat, maar niet dat de juiste lijm op was. Die kennis zit bij de mensen.',
          ],
          simpler: [
            'Denk aan een stappenteller met een dagboek ernaast. Het apparaat telt de stappen, jij schrijft erbij waarom je vandaag op de bank bleef zitten.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'phone',
          title: 'Op de telefoon',
          teach: [
            'Een telefoon gaat mee, maar alleen wie hem opent ziet iets. Er is geen vanzelfsprekend moment waarop het team samen kijkt, dus spreek dat af.\n\nHet scherm is klein: weinig cijfers onder elkaar, het belangrijkste bovenaan, een woord bij de kleur. Cijfers per persoon gaan in een groepsapp snel rond. Zet ze er dus niet in. Vraagt de klant er toch om, ga dan eerst naar je projectleider: er kunnen privacyregels gelden (“Van wie is dit dashboard?”).',
          ],
          why: ['Zonder gezamenlijk moment leest ieder voor zichzelf, of niet. Dan is er niemand die samen iets oppakt.'],
          simpler: [
            'Denk aan een clubblad per mail tegenover een aankondiging in de kantine. De mail komt overal, maar je weet niet wie hem leest en niemand praat er samen over.',
          ],
          ask: ['r2'],
        },
        {
          id: 'dying',
          title: 'Een bord dat doodgaat',
          teach: [
            'Een bord kan ongemerkt een dood bord worden. Je ziet het aan de datums die oud zijn, rode vakken zonder notitie, acties zonder eigenaar en een overleg waarin niemand ernaar wijst.\n\nEén oude datum zegt weinig. Kijk een paar weken terug en vraag het team wat het bord nu oplevert. Zoek de schuld niet bij wie het invult: vaak is het besluit of het moment verdwenen.',
          ],
          why: [
            'Wie te vroeg concludeert, haalt iets weg dat het team nog gebruikt. Wie te laat kijkt, laat mensen voor niets invullen.',
          ],
          simpler: [
            'Denk aan een moestuin. Eén dag niet water geven is niets. Staan de planten al weken slap en komt niemand meer kijken, dan is er iets anders aan de hand.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'repair',
          title: 'Repareren of stoppen',
          teach: [
            'Er zijn drie uitwegen.\n• Repareren: het besluit bestaat nog, maar er mist een vast moment of een eigenaar.\n• Kleiner maken: een paar cijfers zijn nodig, de rest niet.\n• Stoppen: niemand beslist er nog iets mee.\n\nDat kies je niet alleen. Het team en zijn teamleider beslissen. Jij brengt wat je zag, samen met je projectleider. Voor een dashboard dat weg kan, zie “Van wie is dit dashboard?”.',
          ],
          model: { id: 'perf.dashboards.alive.repair', after: 0 },
          why: [
            'Zij doen het werk en moeten ermee verder. Een bord dat van buiten is weggehaald of opgeknapt, is weer niet van hen.',
          ],
          simpler: [
            'Denk aan een oude fiets van een huisgenoot. Je kunt zeggen wat je ziet: laten maken, alleen de lampen doen of wegdoen. Hij kiest, want hij moet erop rijden.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.alive.dying',
              alt: 'Tabel van een bord met per rij de datum, 2 maart, en lege notities of een actie zonder eigenaar.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een onderhoudsteam van een netbeheerder, vandaag 24 maart. Op het muurbord staat per rij de datum en de notitie of actie:\nVeiligheid: 2 maart, leeg.\nKwaliteit: 2 maart, rood, geen notitie.\nLevering: 2 maart, “aggregaat nakijken”, geen eigenaar.\nElke ochtend verdeelt het team wel het werk, bij de koffietafel en zonder het bord.',
            ask: 'Repareren, kleiner maken of stoppen? Wat stel je voor, en aan wie?',
            reveal: 'Het besluit bestaat nog: wie gaat vandaag waarheen. Stel daarom kleiner maken en repareren voor: alleen wat ze voor het verdelen nodig hebben, plus veiligheid, bij de koffietafel, met een naam bij elke actie. Jij legt dit met je projectleider voor. Teamleider en team kiezen. Spreek af na vier weken samen te kijken.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Dat bord? Daar kijkt al weken niemand meer naar.”',
      recall: [
        {
          kind: 'match',
          q: 'Drie teams vragen om een bord. Koppel elk team aan de vorm die het meest voor de hand ligt.',
          pairs: [
            ['Een ploeg die na elke pallet een streepje en een reden noteert', 'Een bord aan de muur'],
            ['Een meldkamer waar het aantal wachtende bellers verspringt', 'Een scherm uit het systeem'],
            ['Bezorgers die elkaar pas na hun ronde weer zien', 'Een weergave op de telefoon'],
          ],
          why: 'Zelf schrijven op één plek vraagt een muurbord, snel veranderende systeemcijfers een scherm, en mensen onderweg een telefoon.',
        },
        {
          q: 'Bij een pers meldt het systeem “geplande stilstand”, en de operator schreef op het bord “matrijs gebroken”. Wat spreek je met het team af?',
          options: [
            'De reden uit het systeem geldt, die wordt vanzelf vastgelegd',
            'Eén plek voor de reden, ingevuld door wie erbij was',
            'Beide laten staan, dan kiest de lezer zelf wat er klopt',
            'De operator schrijft geen redenen meer naast het systeem',
          ],
          answer: 'Eén plek voor de reden, ingevuld door wie erbij was',
          why: 'Wie erbij stond weet wat er gebeurde, en één plek voorkomt twee verhalen. Spreek ook af dat het systeem daarop wordt bijgewerkt, als dat kan.',
        },
        {
          q: 'Het bord van een monteursteam hing in het depot, waar ze op maandag koffie dronken. Nu staat het op de telefoon. Iedereen opent het, maar de acties blijven liggen. Wat is er waarschijnlijk verloren gegaan?',
          options: [
            'De ruimte om er genoeg cijfers en grafieken op te laten zien',
            'De herinnering die iedereen aan het bord laat denken',
            'Het vertrouwen dat de cijfers op het bord wel kloppen',
            'Het moment waarop ze samen bepaalden wie iets oppakt',
          ],
          answer: 'Het moment waarop ze samen bepaalden wie iets oppakt',
          why: 'Bij de koffie keken ze samen en nam iemand een actie op zich. Op de telefoon leest ieder voor zich. Ze openen het bord wel, dus een herinnering of meer cijfers lossen dit niet op.',
        },
        {
          kind: 'all',
          q: 'Je loopt een ochtend mee bij een team. Welke waarnemingen wijzen op een bord dat doodgaat? Kies alle juiste antwoorden.',
          options: [
            'Het cijfer bij Levering is van drie weken geleden',
            'Vrijdag staat rood met de reden “lijm op” erbij',
            '“Pers nakijken” staat al vijf weken open zonder naam',
            'Het team praat vanaf een eigen lijstje, met de rug naar het bord',
            'Een operator verbetert op het bord zelf een fout cijfer',
          ],
          answers: [
            'Het cijfer bij Levering is van drie weken geleden',
            '“Pers nakijken” staat al vijf weken open zonder naam',
            'Het team praat vanaf een eigen lijstje, met de rug naar het bord',
          ],
          why: 'Een oud cijfer, een vergeten actie en een overleg buiten het bord om zijn waarschuwingen. Een reden en een verbetering laten zien dat er nog iemand mee werkt.',
        },
        {
          kind: 'match',
          q: 'Drie teamborden werken niet meer zoals bedoeld. Koppel elk bord aan wat jij en je projectleider aan het team en de teamleider voorstellen.',
          pairs: [
            ['Het team verdeelt bij het bord nog het werk, maar sinds Ria weg is vult niemand het in', 'Repareren'],
            ['De rij Levering wordt elke dag besproken, de zes grafieken eronder nooit', 'Kleiner maken'],
            ['De lijn is gesloten en de mensen werken nu met het bord van hal 2', 'Stoppen'],
          ],
          why: 'Wordt er bij het bord nog werk verdeeld, dan bestaat het besluit nog en mist er een eigenaar. Wordt alleen één rij besproken, dan is maar een deel nodig. Bij de gesloten lijn beslist niemand er nog iets mee. Het team en de teamleider kiezen.',
        },
      ],
      practice: [
        {
          q: 'Een team vult zijn bord met de hand en het werkt goed. De directeur wil een scherm, “dat is moderner”. Wat antwoord je hem?',
          options: [
            '“Prima, dan komen de cijfers er vanzelf en zonder fouten op.”',
            '“Wie schrijft er dan nog op? Dat bekijk ik eerst met het team.”',
            '“Niet doen, een scherm werkt op de werkvloer nu eenmaal niet.”',
            '“Dan hangen we het scherm naast het bord en houden we beide bij.”',
          ],
          answer: '“Wie schrijft er dan nog op? Dat bekijk ik eerst met het team.”',
          why: 'De vorm hangt aan wie ziet, wie schrijft en hoe snel. Zomaar ja, nee of allebei slaat die vragen over. Stem je antwoord daarna af met je projectleider.',
        },
        {
          q: 'Een scherm telt de stilstand. Ernaast hangt een blad waarop de ploeg de reden schrijft. Na een week is de helft van het blad leeg. Wat vraag je als eerste?',
          options: [
            'Of het scherm de reden niet zelf uit de gegevens kan halen',
            'Of is afgesproken wie de reden invult, en op welk moment',
            'Wie van de ploeg de regels deze week heeft leeggelaten',
            'Of het scherm groter kan, zodat iedereen de stilstand ziet',
          ],
          answer: 'Of is afgesproken wie de reden invult, en op welk moment',
          why: 'Is dat niet afgesproken, dan denkt ieder dat een ander het doet. Een machine weet de reden vaak niet, een groter scherm vult geen blad, en vragen wie er regels leeg liet, zoekt een schuldige.',
        },
        {
          q: 'Een bord is drie weken niet bijgewerkt. De manager zegt: “Die teamleider is gewoon slordig.” Wat zeg je tegen hem?',
          options: [
            '“Dat denk ik ook, ik zal hem er vandaag op aanspreken.”',
            '“Nee, het ligt aan het bord, dat is slecht ontworpen.”',
            '“Dan kan iemand van kantoor het bord voortaan invullen.”',
            '“Ik vraag eerst wat het bord het team nog oplevert.”',
          ],
          answer: '“Ik vraag eerst wat het bord het team nog oplevert.”',
          why: 'Oude datums zeggen dat er iets schort, nog niet wat. Een schuldige kiezen of een ander laten invullen verbergt de oorzaak.',
        },
        {
          kind: 'best',
          q: 'Op een kantoor bespreekt het team twee van de acht cijfers elke maandag. De andere zes staan al weken leeg. Wat is het beste voorstel aan team en teamleider?',
          options: [
            'Terugbrengen tot wat ze bespreken, en kijken of er iets mist',
            'De lege rijen een eigenaar geven die ze weer gaat invullen',
            'Het bord stoppen, omdat het grootste deel niet is ingevuld',
            'Het bord zo laten, want de twee cijfers doen wat ze moeten',
          ],
          answer: 'Terugbrengen tot wat ze bespreken, en kijken of er iets mist',
          close: 'De lege rijen een eigenaar geven die ze weer gaat invullen',
          why: 'Het besluit op maandag bestaat, dus stoppen gaat te ver. Lege rijen die niemand bespreekt kunnen weg, als het team dat wil. Eigenaars toewijzen redt cijfers zonder gebruiker.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabriek is een teambord al vier weken niet bijgewerkt. De plantmanager zegt tegen jou: “Haal dat ding weg, of zorg dat ze het invullen.”',
        ask: 'Wat zeg je?',
        model: 'Ik zie ook dat het stilstaat. Voor we iets doen, wil ik weten of het team er nog een besluit mee neemt. Ik vraag het samen met mijn projectleider aan de teamleider en zijn mensen. Daarna kiezen zij wat het wordt: repareren, kleiner maken of stoppen. Kunt u erbij zijn als ze kiezen?',
        rubric: [
          'Neemt de zorg van de plantmanager serieus',
          'Vraagt eerst bij team en teamleider wat het bord nog doet',
          'Laat de keuze bij hen en noemt de projectleider',
        ],
        pushback: {
          lines: ['Ik heb geen tijd voor gesprekjes, beslis jij maar.', 'Mag dit bord weg, dan wil straks elk team ervan af.'],
          model: 'Het kost een kwartier met het team. Kies ik, dan is het niet van hen en staat het over een maand weer stil. En stoppen kan alleen als niemand er iets mee beslist. Waar dat wel zo is, blijft het bord. Zal ik het u daarna in drie regels laten weten?',
          rubric: [
            'Legt uit waarom de keuze bij het team hoort',
            'Noemt wanneer stoppen wel en niet kan',
            'Houdt het klein en concreet voor de manager',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je kiest tussen een bord aan de muur, een scherm en de telefoon.',
      terms: [
        { term: 'Muurbord', def: 'Een bord op de werkplek waarop het team meestal zelf met de hand schrijft.' },
        { term: 'Mengvorm', def: 'Een bord waarop het systeem telt en mensen redenen en acties bijschrijven.' },
        { term: 'Dood bord', def: 'Een bord dat er nog hangt, maar waarmee niemand meer iets beslist.' },
      ],
    },
    {
      id: 'perf.dashboards.story',
      gist: 'Zet voor de directie de boodschap als titel boven één grafiek, noem wat je weglaat en vraag wat je nodig hebt.',
      title: 'Van bord naar directie',
      pre: [
        {
          q: 'Je laat de directie cijfers van een teambord zien. Zij was er niet bij en heeft weinig tijd. Wat moet ze als eerste horen?',
          options: [
            'Hoe de cijfers zijn verzameld en wie dat deed',
            'Welke rijen er allemaal op het teambord staan',
            'Wat de cijfers samen zeggen, in één zin',
            'De acties van de laatste weken op het bord',
          ],
          answer: 'Wat de cijfers samen zeggen, in één zin',
          why: 'De directie wil weten wat ze ervan moet onthouden. De rest kan volgen als ze ernaar vraagt.',
        },
      ],
      parts: [
        {
          id: 'message',
          title: 'De boodschap als titel',
          teach: [
            'Geef je pagina een boodschaptitel: zet erboven wat de directie moet onthouden, niet waar de pagina over gaat.\n\n“Aansluitingen op tijd per maand” is een onderwerp. “Op tijd van 82 naar 89 procent, doel 90” is een boodschap.\n\nJe presenteert dit niet alleen: je doet het samen met je projectleider. Spreek af wie welk deel vertelt.',
            'De grafiek hieronder staat er twee keer, met dezelfde punten: eerst met het onderwerp als titel, dan met de boodschap. De liggende lijn “doel” is het doel van 90 procent. De lijn “op tijd” begint bij januari; de as begint niet bij nul maar bij 60.',
          ],
          why: [
            'Een onderwerp laat de lezer zelf zoeken wat er speelt, en ieder kan iets anders vinden. Een boodschap zegt het.',
            'Zo zie je wat alleen de titel doet: de punten blijven gelijk, wat de lezer eruit haalt verandert.',
          ],
          simpler: [
            'Denk aan de kop van een krant. “Gemeenteraad over het zwembad” vertelt je weinig. Bij “Zwembad blijft open” weet je het meteen.',
            null,
          ],
          pictures: [
            {
              id: 'perf.dashboards.story.titles',
              alt: 'Twee keer dezelfde lijn van januari tot juni, van 82 naar 89 met doel 90, met twee verschillende titels.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'one',
          title: 'Eén grafiek die het draagt',
          teach: [
            'Kies één grafiek die je titel laat zien, met periode, eenheid en doel erbij. Andere grafieken gaan achterin, voor wie ernaar vraagt.\n\nTwee losse punten laten niet zien of iets geleidelijk ging of door één uitschieter komt. Een lijn over de maanden wel. Draagt de grafiek de titel niet, pas dan de titel of de grafiek aan.',
          ],
          why: ['Bij vijf grafieken gaat het gesprek alle kanten op. Bij één weet iedereen waar je het over hebt.'],
          simpler: [
            'Denk aan een foto die je bij een verhaal laat zien. Eén goede foto van de schade aan je auto zegt meer dan het hele vakantiealbum.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'omit',
          title: 'Wat je weglaat en toch noemt',
          teach: [
            'Je laat veel weg, en dat mag. Wat het beeld zou veranderen, noem je wel. Een totaal dat stijgt terwijl één team zakt, is zoiets.\n\nNoem het team, geen personen, en zeg niet dat het slecht werkt als je dat niet weet. Bespreek het vooraf met de teamleider, zodat hij het niet in de zaal voor het eerst hoort. Wat een cijfer kan verbergen, staat in “Wie is eigenaar van de definitie?”.',
          ],
          why: ['Komt de directie er later zelf achter, dan vertrouwt ze ook je andere cijfers niet meer.'],
          simpler: [
            'Denk aan de verkoop van een auto. Je hoeft de koper niet elke kras te melden, maar de kapotte airco vertel je hem wel.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'ask',
          title: 'De vraag aan de directie',
          teach: [
            'Eindig met wat je van de directie wilt: een besluit, hulp, of alleen dat ze het weet. Zeg welke van de drie het is.\n\nBij een besluit of hulp stel je een directievraag: een vraag waarop de directie ja of nee kan zeggen. Zeg daarin wat je vraagt, voor hoelang en wanneer jullie terugkomen. Wie mensen of geld kan vrijmaken, moet dan in de zaal zitten. Het papier en het gesprek zelf: “Voor de directie” en “Eindrapport en eindpresentatie”.',
          ],
          why: ['Zonder vraag knikt iedereen, gaat de volgende dia aan en blijft het team met hetzelfde probleem zitten.'],
          simpler: [
            'Denk aan een vriend bellen over je verhuizing. “Het wordt veel werk” levert medeleven op. “Kun jij zaterdag rijden?” levert een antwoord op.',
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een netbeheerder met drie teams. Van januari tot juni ging aansluitingen op tijd samen van 82 naar 89 procent; het doel is 90. Team Zuid, dat ongeveer een zesde van het werk doet, zakte van 85 naar 74. De teamleider van Zuid zegt dat er sinds april een monteur ontbreekt. Noord heeft er tijdelijk een over.',
            ask: 'Welke titel zet je erboven, wat noem je erbij en wat vraag je?',
            reveal: 'Titel: “Op tijd van 82 naar 89 procent, doel 90”. Erbij: “Zuid zakte van 85 naar 74; de teamleider mist sinds april een monteur.” Vraag, als de teamleiders en je projectleider het eens zijn: “Mag een monteur van Noord tot september bij Zuid werken? Dan komen we terug met de cijfers.” Zeg ook dat zes maanden te weinig is om de stijging, of de daling van Zuid, blijvend te noemen. De vraag steunt op de monteur die er niet is, niet op dat ene cijfer.',
          },
          ask: ['r3'],
        },
        {
          id: 'cannot',
          title: 'Wat je grafiek niet laat zien',
          teach: [
            'Zeg zelf wat je grafiek niet kan dragen, voordat een directeur er te veel in leest. Zes maandpunten zijn te weinig om te zeggen of iets blijvend is (“Signaal en ruis in het overleg”). Een lijn die stijgt, zegt ook niet waardoor.\n\nWil je een cijfer van iemand anders rechtzetten, zie dan “De vergelijking die de directie maakt”.',
          ],
          model: { id: 'perf.dashboards.story.cannot', after: 0 },
          why: ['Een directeur besluit op wat hij denkt te zien. Noemt niemand die grens, dan wordt er beleid gemaakt op toeval.'],
          simpler: [
            'Denk aan een foto van een lachend kind. Je ziet dat het lacht, niet waarom, en ook niet of het de rest van de dag vrolijk was.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Zet dat hele bord even op één dia voor de directie.”',
      recall: [
        {
          q: 'Bij een klantenservice gingen de klachten van 40 naar 25 per week, nadat de wachtrij was aangepast. Welke titel zet je boven je grafiek?',
          options: [
            'Klachten per week bij de klantenservice',
            'Klachten daalden van 40 naar 25 per week',
            'Overzicht klantenservice van het eerste halfjaar',
            'Nieuwe wachtrij lost de klachten voorgoed op',
          ],
          answer: 'Klachten daalden van 40 naar 25 per week',
          why: 'De titel zegt wat de directie moet onthouden en niet meer dan de cijfers dragen. Twee titels noemen alleen het onderwerp, en “voorgoed” belooft te veel.',
        },
        {
          q: 'Je titel luidt: “Storingen gehalveerd sinds januari.” Je grafiek toont 40 storingen in januari en 31 in juni, met een dalende lijn ertussen. Wat doe je?',
          options: [
            'De titel veranderen in “Storingen van 40 naar 31 per maand”',
            'De titel laten staan, want de lijn daalt en de richting klopt',
            'De as bij 25 laten beginnen, zodat de daling beter opvalt',
            'Een tweede grafiek toevoegen die de daling ook laat zien',
          ],
          answer: 'De titel veranderen in “Storingen van 40 naar 31 per maand”',
          why: 'Gehalveerd zou 20 zijn. De grafiek is goed en draagt deze titel niet, dus de titel past zich aan. De as verschuiven maakt het verschil alleen groter voor het oog.',
        },
        {
          q: 'Je titel luidt: “Afgehandelde aanvragen van 300 naar 340 per maand.” In dezelfde maanden liep de wachttijd op van 6 naar 9 dagen. Wat doe je met die wachttijd?',
          options: [
            'Weglaten, want de titel en de grafiek gaan over de aantallen',
            'Achterin zetten, voor het geval dat een directeur ernaar vraagt',
            'Bespreken met de teamleider, en verder buiten het verhaal houden',
            'In één zin noemen, want het verandert hoe men de groei leest',
          ],
          answer: 'In één zin noemen, want het verandert hoe men de groei leest',
          why: 'Meer afgehandeld klinkt goed, tot je hoort dat klanten langer wachten. Eén zin is genoeg. De teamleider hoort het eerst, maar daarna hoort de directie het ook.',
        },
        {
          q: 'Een planner van een ander team helpt tot oktober bij de onderhoudsplanning. Jij en je projectleider willen dat hij langer blijft. Welke slotzin van jullie presentatie past daarbij?',
          options: [
            '“U ziet dus hoeveel werk er bij de planning nog ligt.”',
            '“Zijn we het eens dat een extra planner nuttig is?”',
            '“Mag de planner tot eind december bij dit team blijven?”',
            '“Wilt u nadenken over de bezetting voor volgend jaar?”',
          ],
          answer: '“Mag de planner tot eind december bij dit team blijven?”',
          why: 'Hierop kan de directie ja of nee zeggen, en er staat bij tot wanneer. Ook dat een extra planner nuttig is, kan iedereen beamen, maar dan is er niets geregeld.',
        },
        {
          q: 'Je grafiek toont zes maanden. De lijn stijgt sinds januari, iets sneller na maart. Een directeur zegt: “Mooi, het planbord van maart werkt dus.” Wat antwoord je?',
          options: [
            '“Ja, na maart gaat de lijn duidelijk sneller omhoog dan daarvoor.”',
            '“Dat kan, maar deze zes punten laten niet zien wat de oorzaak is.”',
            '“Nee, het planbord heeft met deze stijging niets te maken gehad.”',
            '“Daar ga ik liever niet op in, dat was niet de vraag van vandaag.”',
          ],
          answer: '“Dat kan, maar deze zes punten laten niet zien wat de oorzaak is.”',
          why: 'De lijn laat zien dat het cijfer steeg, niet waardoor. Ja en nee beweren allebei meer dan je weet.',
        },
      ],
      practice: [
        {
          q: 'Je presenteert aan de directie met één grafiek die je boodschap draagt, en je hebt er nog drie gemaakt. Bij het oefenen vraagt je projectleider of die er ook bij moeten, “dan zien ze hoe hard er gewerkt is”. Wat stel je voor?',
          options: [
            'De vier grafieken klein op één dia, voor de volledigheid',
            'Vier dia’s achter elkaar, met de belangrijkste als eerste',
            'De drie achterin voor vragen, en vooraan bij die ene blijven',
            'De drie weggooien, want de directie vraagt er vast niet om',
          ],
          answer: 'De drie achterin voor vragen, en vooraan bij die ene blijven',
          why: 'Eén grafiek houdt het gesprek bij de boodschap, en de rest is er als iemand doorvraagt. Weggooien maakt een vraag later lastig.',
        },
        {
          kind: 'all',
          q: 'Je grafiek toont het totaal op tijd per maand. Welke punten noem je erbij, ook al staan ze er niet in? Kies alle juiste antwoorden.',
          options: [
            'Team Zuid zakte, terwijl het totaal steeg',
            'Welke monteur de meeste late klussen had',
            'Sinds april telt het systeem “op tijd” anders',
            'Welke dagen in de maand een rood vak hadden',
            'De cijfers van juni zijn nog niet compleet',
          ],
          answers: [
            'Team Zuid zakte, terwijl het totaal steeg',
            'Sinds april telt het systeem “op tijd” anders',
            'De cijfers van juni zijn nog niet compleet',
          ],
          why: 'Een zakkend team, een veranderde telling en onvolledige cijfers veranderen wat de directie mag concluderen. Namen en losse dagen doen dat hier niet.',
        },
        {
          kind: 'match',
          q: 'Je toonde alleen de lijn van het totaal. Koppel elke uitspraak van een directeur aan wat die lijn daarover niet laat zien.',
          pairs: [
            ['“Dit houdt nu vast zo aan.”', 'Of het blijvend is'],
            ['“Onze nieuwe planning doet het.”', 'Waardoor het steeg'],
            ['“Elk team is dus beter geworden.”', 'Hoe elk team het deed'],
            ['“Klanten zijn nu vast tevreden.”', 'Wat de klant ervan vindt'],
          ],
          why: 'Zes maanden voorspellen niet, een lijn noemt geen oorzaak, een totaal verbergt de teams en op tijd is nog geen tevredenheid.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Over drie dagen presenteer je met je projectleider aan de directie van een netbeheerder. Het totaal ziet er goed uit, team Zuid zakte. De regiomanager zegt: “Laat Zuid eruit, dat leidt alleen af.”',
        ask: 'Wat zeg je?',
        model: 'Ik snap dat u het goede nieuws helder wilt hebben, en de stijging blijft de titel. Alleen verandert Zuid het beeld: zakt een team van 85 naar 74 en horen ze dat later, dan twijfelen ze aan alles. Ik stel één zin voor, over het team, met wat er speelt en wat we vragen. Mag ik die vooraf met de teamleider van Zuid en mijn projectleider opstellen?',
        rubric: [
          'Houdt de goede boodschap overeind',
          'Legt uit waarom Zuid toch genoemd wordt, zonder namen',
          'Betrekt vooraf de teamleider en de projectleider',
        ],
        pushback: {
          lines: [
            'Als ze Zuid zien, gaat het hele half uur daarover.',
            'Jullie zijn toch ingehuurd om het goed neer te zetten?',
          ],
          model: 'Daarom brengen we het kort en met een voorstel erbij, dan hoeft niemand te gaan zoeken. En goed neerzetten is voor mij: een beeld dat later overeind blijft. Laat ik met mijn projectleider de ene zin en de vraag uitschrijven, dan kijkt u of u erachter staat.',
          rubric: ['Zegt hoe het gesprek niet ontspoort', 'Blijft Zuid noemen en legt uit waarom', 'Biedt de tekst vooraf aan'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je van een teambord een pagina voor de directie maakt.',
      terms: [
        {
          term: 'Boodschaptitel',
          def: 'Een titel die zegt wat de lezer moet onthouden, niet alleen waar de pagina over gaat.',
        },
        {
          term: 'Directievraag',
          def: 'De concrete vraag aan de directie om een besluit of hulp, waarop ze ja of nee kan zeggen.',
        },
      ],
    },
  ],
};

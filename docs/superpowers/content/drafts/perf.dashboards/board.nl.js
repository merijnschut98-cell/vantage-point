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
            'Denk aan thermometer en recept bij ziek zijn: wat je meet, wat normaal is, of het al dagen oploopt en wat je eraan doet.',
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
            'Begin bovenaan, bij veiligheid. Lees dan per rij in een vaste volgorde: eerst het cijfer, dan het plan, dan de trend, dan de actie.\n\nZeg het als één korte uitleg: dit kwam eruit, dit was afgesproken, zo liep het de laatste weken, en dit doet iemand eraan.',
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
            text: 'Verzonnen voorbeeld. De persafdeling van een onderdelenfabrikant. Op dinsdagochtend leest de teamleider het bord van maandag voor, per rij: de stand (cijfer, plan, trend) en de actie.\n\nVeiligheid, ongevallen: 0, plan 0, gelijk. Actie: geen.\nKwaliteit, afgekeurde stuks: 5, plan 2, rood, loopt op. Actie: “matrijs verschoven, Ali stelt om 10:00 af”.\nLevering, kratten: 46, plan 50, rood, gelijk. Actie: “staal te laat, Noor belt om 9:00”.\nKosten, overuren: 4, plan 6, daalt. Actie: geen.\n\nBij kosten is minder goed, dus 4 bij een plan van 6 is niet rood.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'normal',
          title: 'Normaal of niet',
          teach: [
            'Op een goed bord zie je in één oogopslag wat normaal is en wat niet. Normaal: het loopt zoals afgesproken. Afwijkend: het plan is niet gehaald, er ontbreekt iets of iets is gevaarlijk.\n\nTeams kleuren dat vaak groen en rood. Zet er een woord of teken bij, want niet iedereen ziet die twee kleuren goed uit elkaar.',
            'Rood zegt alleen dat het niet volgens plan is. Het zegt niet waardoor, en ook niet dat iemand iets fout deed.\n\nGevaar staat hier los van. Kan er iemand gewond raken, dan ga je meteen naar de leidinggevende op de vloer, ook als het hele bord groen is. Wat je bij rood opschrijft, leer je in “Een prestatiebord dat stuurt”.',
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
          q: 'Een team heeft op zijn bord orders op tijd, afkeur en overuren. Welk van de vier gebieden ontbreekt?',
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
          q: 'Je leest de rij Levering hardop voor. Zet de zinnen in de leesvolgorde van de les.',
          items: [
            '“Gisteren gingen er 46 kratten weg.”',
            '“Er waren er 50 afgesproken.”',
            '“De laatste drie weken was het ongeveer gelijk.”',
            '“Noor belt om 9:00 de staalleverancier.”',
          ],
          why: 'Eerst het cijfer, dan het plan, dan de trend en als laatste de actie.',
        },
        {
          kind: 'all',
          q: 'Welke dingen bij een inpaktafel zijn afwijkend? Kies alle juiste antwoorden.',
          options: [
            'Er zijn 30 dozen ingepakt en het plan was 40',
            'Er zijn 40 dozen ingepakt en het plan was 40',
            'Het vak voor het cijfer van vandaag is leeg',
            'De ploeg had het druk en haalde haar plan',
            'Bij de inpaktafel ligt een gevaarlijk open mes',
          ],
          answers: [
            'Er zijn 30 dozen ingepakt en het plan was 40',
            'Het vak voor het cijfer van vandaag is leeg',
            'Bij de inpaktafel ligt een gevaarlijk open mes',
          ],
          why: 'Een gemist plan, een ontbrekend cijfer en iets gevaarlijks wijken af. Het plan halen is normaal, ook op een drukke dag. Het gevaar van het open mes meld je meteen.',
        },
      ],
      practice: [
        {
          q: 'Een heftruck reed bijna iemand aan, waardoor een vracht te laat vertrok. De teamleider schrijft bij Levering: “vracht laat, bijna aanrijding”. Wat stel je voor?',
          options: [
            '“Laat het zo staan, de late vracht kwam door dat voorval.”',
            '“Zet het bij Kosten, want te laat leveren kost geld.”',
            '“Haal de aanrijding weg, er is niemand geraakt.”',
            '“Geef de bijna-aanrijding een eigen regel bij Veiligheid.”',
          ],
          answer: '“Geef de bijna-aanrijding een eigen regel bij Veiligheid.”',
          why: 'Een bijna-ongeluk is veiligheidsnieuws en staat los. Als bijzin bij een late vracht krijgt het te weinig aandacht. Meld het ook direct bij de leidinggevende op de vloer.',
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
            'Het op het bord schrijven en bij het overleg noemen',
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
          options: [
            'Iedere KPI van het team, voor volledige transparantie op het bord',
            'De plek van het team op de ranglijst van de teams in de fabriek deze maand',
            'Of het team vandaag op schema ligt, en wat er gebeurt waar dat niet zo is',
            'Het volledige maandrapport, geprint en opgehangen zodat iedereen het kan lezen',
          ],
          answer: 'Of het team vandaag op schema ligt, en wat er gebeurt waar dat niet zo is',
          why: 'Een bord stuurt als het in één oogopslag het gat en de actie laat zien. De rest hoort in een rapportage.',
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
            'Week- of maandcijfer: is de actiegrens overschreden, doe dan wat is afgesproken. Anders: is er een signaal? Ja: controleer de telling, zoek dan de oorzaak. Nee: noteer “binnen de gewone schommeling, deze week geen actie” (of: deze maand). Nog geen grafiek met grenzen of minder dan ongeveer tien punten: “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt. Niveau niet goed genoeg, signaal of niet: verbeterproject.',
          ],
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
            text: 'Verzonnen voorbeeld. Een assemblagecel werkt met een takt van 1,5 minuut per stuk. De teamleider vult per uur in: plan, werkelijk en reden.\n\nUur 7–8, geen pauze: plan 60 / 1,5 = 40, werkelijk 38. Reden: “mal gewisseld”.\nUur 8–9: plan 40, werkelijk 29. Reden: “wachten op behuizingen”, deze week voor de derde keer. Om 9:02 belt de teamleider logistiek; om 9:05 zijn ze er.\nUur 9–10, 15 minuten pauze: plan 45 / 1,5 = 30, werkelijk 27. Reden: “pas om 9:05 gestart”.\n\nPer uur, plan en werkelijk: 40 en 38, 40 en 29, 30 en 27. Samen 94 van 110, dus 16 achter. In het overleg van 10:00 komt op de actielijst: “Behuizingen om 6:45 bij de cel, een week lang controleren. Eigenaar: teamleider logistiek.”',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'leaders',
          title: 'Leiders die opvolgen',
          teach: [
            'Mann noemt vier elementen van lean management: leiderstandaardwerk, visuele sturing, dagelijkse verantwoording en discipline van leidinggevenden. Het bord is visuele sturing (visual control): het laat in één oogopslag normaal tegenover afwijkend zien. Op zichzelf is het behang; het werkt alleen als leidinggevenden er op vaste tijden naar kijken en de acties opvolgen.\n\nDe andere elementen staan in Landen (Leiderstandaardwerk en de gembawalk).',
            'In de praktijk ziet dat er zo uit. Leiderstandaardwerk: de chef heeft een vaste ronde. Dagelijkse verantwoording: wie een actie heeft, zegt hoe het staat. Discipline: de ronde gaat ook door als het druk is.\n\nBij het bord vraagt de chef naar het werk en de acties, niet naar wie het fout deed.',
          ],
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
            'Wat misgaat: een bord dat een kantoormedewerker bijwerkt voor bezoekers; data van gisteren uit het systeem; vijfentwintig grafieken die niemand op twee meter kan lezen; rode dagen die wekenlang rood blijven zonder notitie.\n\nOok een ranglijst met namen hoort hierbij: dan gaat het bord over mensen in plaats van over het werk, en schrijft niemand nog graag een eerlijke reden op.',
            'Een scherpe vraag voor bij het bord: “Wat is er op de vloer veranderd door wat hier gisteren op het bord stond?”',
          ],
          why: [
            'In al deze gevallen hangt er iets, maar niemand in het team gebruikt het om vandaag iets anders te doen.',
            'De vraag gaat niet over hoe netjes het bord is, maar over wat het in gang heeft gezet.',
          ],
          simpler: [
            'Denk aan een plant van plastic in een wachtkamer. Van ver lijkt hij te leven, maar niemand geeft hem water en er groeit niets.',
            null,
          ],
          ask: ['r6', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als je het bord moet uitleggen, werkt het nog niet.”',
      recall: [
        {
          q: 'Een cel werkt met een takt van 2 minuten per stuk. In het uur van 9:00 tot 10:00 zit een pauze van 10 minuten. Hoeveel stuks moet het uur-per-uurbord voor dat uur plannen?',
          number: 25,
          tolerance: 0.5,
          unit: 'stuks',
          hint: 'Neem de werkminuten in dat uur en deel die door de takt.',
          why: '60 − 10 = 50 werkminuten; 50 / 2 = 25 stuks.',
        },
        {
          q: 'Waar staat SQDC voor op een prestatiebord?',
          options: [
            'Speed, quantity, downtime, cost: snelheid, aantal, stilstand, kosten',
            'Safety, quantity, demand, capacity: veiligheid, aantal, vraag, capaciteit',
            'Safety, quality, delivery, cost: veiligheid, kwaliteit, levering, kosten',
            'Schedule, quality, delivery, customers: planning, kwaliteit, levering, klanten',
          ],
          answer: 'Safety, quality, delivery, cost: veiligheid, kwaliteit, levering, kosten',
          why: 'Vier gebieden in een vaste volgorde, met veiligheid voorop.',
        },
        {
          q: 'Een bord laat een rode dag zien zonder notitie of actie ernaast. Wat zegt dat?',
          options: [
            'Het team had een slechte dag en haalt het morgen wel in',
            'Het doel op het bord is te hoog gezet voor dit team',
            'De data op het bord is waarschijnlijk verkeerd ingevoerd',
            'Het bord wordt ingevuld, maar niemand stuurt erop',
          ],
          answer: 'Het bord wordt ingevuld, maar niemand stuurt erop',
          why: 'De regel is dat elk rood een actie of notitie krijgt. Zonder dat is het bord alleen een registratie.',
        },
        {
          q: 'Waarom willen veel praktijkmensen het uur-per-uurbord met de hand aan de lijn ingevuld zien?',
          options: [
            'Auditors eisen een papieren registratie van ieder uur op het bord',
            'Een handgeschreven bord is nauwkeuriger dan de machinetelling',
            'Het is goedkoper dan een scherm voor iedere lijn kopen',
            'Wie het opschrijft, ziet de misser en stuurt dat uur nog bij',
          ],
          answer: 'Wie het opschrijft, ziet de misser en stuurt dat uur nog bij',
          why: 'Het getal opschrijven maakt het gat persoonlijk en direct, dus de reactie komt binnen het uur.',
        },
        {
          q: 'Aan een teambord staan twee missers. Het uur van 10 tot 11 haalde het plan niet. Het weekcijfer klachten is rood, zonder signaal in twintig weken, de actiegrens niet overschreden en het niveau goed genoeg. Wat schrijf je op?',
          options: [
            'Uur: niets, één uur is toeval. Klachten: de reden van deze week erbij.',
            'Uur en klachten: beide een actie met een eigenaar en een datum erbij.',
            'Bij het uur en de klachten de notitie over gewone schommeling.',
            'Uur: de reden. Klachten: “binnen de gewone schommeling, deze week geen actie”.',
          ],
          answer: 'Uur: de reden. Klachten: “binnen de gewone schommeling, deze week geen actie”.',
          why: 'Een gemist uur krijgt meteen zijn reden. Een rood weekcijfer zonder signaal en onder de actiegrens krijgt de notitie: binnen de gewone schommeling.',
        },
        {
          q: 'De chef van een magazijn staat op haar vaste tijd bij het bord. Welke vraag van haar helpt het bord het meest vooruit?',
          options: [
            '“Wie van jullie heeft die rode dag van maandag veroorzaakt?”',
            '“De actie van maandag: is die gedaan, en wat merk je ervan?”',
            '“Kunnen we afspreken dat morgen de vakken op groen staan?”',
            '“Gaat het hier verder een beetje goed met jullie vandaag?”',
          ],
          answer: '“De actie van maandag: is die gedaan, en wat merk je ervan?”',
          why: 'Zij volgt een afgesproken actie op en vraagt naar het effect. Een schuldige zoeken of groen vragen maakt redenen vager, en “gaat het goed” levert meestal alleen ja op.',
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
          why: 'Op soort fout kan het team sturen zonder iemand te kijk te zetten. Met nummers blijft in een klein team vaak duidelijk wie wie is.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Je loopt langs vier borden en hebt per bord een minuut. Op welk bord zie je het beste of het team stuurt?',
          options: [
            'Plan en werkelijk per cijfer, en bij elke misser wie wat doet',
            'Plan en werkelijk per cijfer, met groene en rode vakken',
            'Het weekrapport over plan en werkelijk, netjes geprint',
            'Een grafiek per cijfer met het verloop van het hele jaar',
          ],
          answer: 'Plan en werkelijk per cijfer, en bij elke misser wie wat doet',
          close: 'Plan en werkelijk per cijfer, met groene en rode vakken',
          why: 'Sturen zie je aan het gat en aan wat iemand ermee doet. Kleuren tonen het gat, maar nog niet of iemand het oppakt.',
        },
        {
          kind: 'all',
          q: 'Een inpakteam heeft rode vakken. Bij welke staat een notitie die volstaat? Kies alle juiste antwoorden.',
          options: [
            'Uur 9–10 rood: “tape op, Sam haalt om 10:00 nieuwe rollen”',
            'Dinsdag: “volgende keer beter opletten met z’n allen”',
            'Weekcijfer zonder signaal: “binnen de gewone schommeling, deze week geen actie”',
            'Zes weken gegevens: “nog te vroeg; Eva maakt de grafiek, kijken op 3 mei”',
            'Weekcijfer met signaal: “gezien, we houden het in de gaten”',
          ],
          answers: [
            'Uur 9–10 rood: “tape op, Sam haalt om 10:00 nieuwe rollen”',
            'Weekcijfer zonder signaal: “binnen de gewone schommeling, deze week geen actie”',
            'Zes weken gegevens: “nog te vroeg; Eva maakt de grafiek, kijken op 3 mei”',
          ],
          why: 'Een reden bij een uur, de vaste notitie zonder signaal en “te vroeg” met naam en datum volstaan. Een goed voornemen is geen reden, en bij een signaal zoek je de oorzaak.',
        },
        {
          kind: 'match',
          q: 'Koppel wat je in een fabriek ziet aan het onderdeel van lean management.',
          pairs: [
            ['De chef loopt om 8:30 haar vaste ronde', 'Leiderstandaardwerk'],
            ['Naast het uurplan kleurt een vak rood', 'Visuele sturing'],
            ['Ali vertelt hoe het met zijn actie staat', 'Dagelijkse verantwoording'],
            ['Ook in de drukste week gaat de ronde door', 'Discipline van leidinggevenden'],
          ],
          why: 'De vaste ronde is standaardwerk van de leider, het rode vak maakt de afwijking zichtbaar, Ali legt verantwoording af en het volhouden is discipline.',
        },
        {
          kind: 'all',
          q: 'Welke waarnemingen wijzen erop dat een bord niet stuurt? Kies alle juiste antwoorden.',
          options: [
            'Iemand van kantoor vult het in vlak voor een rondleiding',
            'Het team wijst ernaar als het een probleem bespreekt',
            'De cijfers komen van gisteren en het team kent ze niet',
            'Naast een rood vak staan een naam en een datum',
            'De redenen staan er in verschillende handschriften',
          ],
          answers: [
            'Iemand van kantoor vult het in vlak voor een rondleiding',
            'De cijfers komen van gisteren en het team kent ze niet',
          ],
          why: 'Invullen voor bezoek en oude cijfers die niemand kent helpen vandaag niet. Wijzen, een naam met datum en eigen handschrift laten zien dat het team het gebruikt.',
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
        {
          term: 'Dagelijkse sturing',
          def: 'Het gewone werk elke dag op standaard houden: plannen, checken, bijsturen, aan het bord van het team (daily management).',
        },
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
      gist: 'Kies muur, scherm of telefoon naar wie het ziet, wie schrijft en hoe snel; repareer of stop een dood bord samen met het team.',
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
            'Je hoeft niet één vorm te kiezen. Laat het systeem tellen wat het goed telt, zoals aantallen en stilstand. Laat mensen erbij schrijven wat het systeem niet weet: de reden, wie iets doet en wanneer.\n\nSpreek af waar de reden staat en wie hem invult, zodat er niet twee verhalen naast elkaar bestaan.',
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
            'Een telefoon gaat mee, maar alleen wie hem opent ziet iets. Er is geen vanzelfsprekend moment waarop het team samen kijkt, dus spreek dat af.\n\nHet scherm is klein: weinig cijfers onder elkaar, het belangrijkste bovenaan, een woord bij de kleur. Cijfers per persoon gaan in een groepsapp snel rond. Zet ze er niet in zonder dat team en projectleider ervan weten en het ermee eens zijn.',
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
            'Een bord sterft stil. Je ziet het aan de datums die oud zijn, rode vakken zonder notitie, acties zonder eigenaar en een overleg waarin niemand ernaar wijst.\n\nEén oude datum zegt weinig. Kijk een paar weken terug en vraag het team wat het bord nu oplevert. Zoek de schuld niet bij wie het invult: vaak is het besluit of het moment verdwenen.',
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
            'Er zijn drie uitwegen. Repareren: het besluit bestaat nog, maar er mist een vast moment of een eigenaar. Kleiner maken: een paar cijfers zijn nodig, de rest niet. Stoppen: niemand beslist er nog iets mee.\n\nDat kies je niet alleen. Het team en zijn teamleider beslissen. Jij brengt wat je zag, samen met je projectleider. Voor een dashboard dat weg kan, zie “Van wie is dit dashboard?”.',
          ],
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
            text: 'Verzonnen voorbeeld. Een onderhoudsteam van een netbeheerder, vandaag 24 maart. Op het muurbord staat per rij de datum en de notitie of actie:\nVeiligheid: 2 maart, leeg.\nKwaliteit: 2 maart, rood, geen notitie.\nLevering: 2 maart, “oven nakijken”, geen eigenaar.\nElke ochtend verdeelt het team wel het werk, met een eigen papieren lijstje.',
            ask: 'Repareren, kleiner maken of stoppen? Wat stel je voor, en aan wie?',
            reveal: 'Het besluit bestaat nog: wie gaat vandaag waarheen. Stel daarom kleiner maken en repareren voor: alleen wat op het lijstje staat, plus veiligheid, op de plek waar ze verdelen, met een naam bij elke actie. Jij legt dit met je projectleider voor. Teamleider en team kiezen. Spreek af na vier weken samen te kijken.',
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
            ['Een persploeg die aan één lijn per uur zelf invult', 'Een bord aan de muur'],
            ['Een helpdesk met een wachtrij die elke minuut verandert', 'Een scherm uit het systeem'],
            ['Storingsmonteurs die de hele dag bij klanten zijn', 'Een weergave op de telefoon'],
          ],
          why: 'Zelf schrijven op één plek vraagt een muurbord, snel veranderende systeemcijfers een scherm, en mensen onderweg een telefoon.',
        },
        {
          q: 'Bij een pers meldt het systeem “geplande stilstand”, en de operator schreef op het bord “matrijs gebroken”. Wat spreek je met het team af?',
          options: [
            'De reden uit het systeem geldt, die wordt vanzelf vastgelegd',
            'Eén plek voor de reden, ingevuld door wie erbij was',
            'Beide laten staan, dan kiest de lezer zelf wat hem klopt',
            'De operator schrijft geen redenen meer naast het systeem',
          ],
          answer: 'Eén plek voor de reden, ingevuld door wie erbij was',
          why: 'Wie erbij stond weet wat er gebeurde, en één plek voorkomt twee verhalen. Spreek ook af dat het systeem daarop wordt bijgewerkt, als dat kan.',
        },
        {
          q: 'Het bord van een monteursteam staat sinds twee weken op de telefoon. De helft opent het niet. Wat probeer je eerst met het team?',
          options: [
            'Op de telefoon meldingen sturen tot het team gekeken heeft',
            'Meer cijfers toevoegen, zodat er voor iedereen iets bij is',
            'Bijhouden wie het opent en die namen in de app zetten',
            'Een vast moment afspreken waarop jullie samen kijken',
          ],
          answer: 'Een vast moment afspreken waarop jullie samen kijken',
          why: 'Op de telefoon ontbreekt het gezamenlijke moment. Meldingen en namen dwingen kijken af, maar geven geen reden om te kijken.',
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
          q: 'Jij en je projectleider zien dat een bord na een verhuizing van de lijn niet meer wordt gebruikt. Wat is jullie volgende stap?',
          options: [
            'Het bord weghalen vóór het volgende bezoek van de directie',
            'Het bord opnieuw inrichten met grafieken voor de nieuwe hal',
            'Aan team en teamleider voorleggen wat jullie zagen',
            'De plantmanager vragen het bijhouden verplicht te stellen',
          ],
          answer: 'Aan team en teamleider voorleggen wat jullie zagen',
          why: 'Zij weten of er nog een besluit aan hangt, en zij kiezen. Zelf weghalen, opknappen of verplichten slaat die vraag over.',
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
          why: 'De vorm hangt aan wie ziet, wie schrijft en hoe snel. Zomaar ja, nee of allebei slaat die vragen over.',
        },
        {
          kind: 'all',
          q: 'Een lijn krijgt een mengvorm van systeem en handschrift. Wat laat je door mensen invullen? Kies alle juiste antwoorden.',
          options: [
            'De reden van een stilstand',
            'Het aantal dozen dat de band telt',
            'Wie de actie oppakt',
            'De duur van de stilstand',
            'Wanneer de actie klaar is',
          ],
          answers: ['De reden van een stilstand', 'Wie de actie oppakt', 'Wanneer de actie klaar is'],
          why: 'Aantallen en tijden kan het systeem tellen. De reden, de persoon en de datum komen van mensen.',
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
        model: 'Ik zie ook dat het stilstaat. Voor we iets doen, wil ik weten of het team er nog een besluit mee neemt. Ik vraag het samen met mijn projectleider aan de teamleider en zijn mensen. Daarna leggen zij met ons voor wat het wordt: repareren, kleiner of stoppen. Kunt u erbij zijn als ze kiezen?',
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
            'Zet boven je pagina wat de directie moet onthouden, niet waar de pagina over gaat.\n\n“Aansluitingen op tijd per maand” is een onderwerp. “Op tijd van 82 naar 89 procent, doel 90” is een boodschap.\n\nJe presenteert dit niet alleen: je doet het samen met je projectleider. Spreek af wie welk deel vertelt.',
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
            'Eindig met wat je van de directie wilt: een besluit, hulp, of alleen dat ze het weet. Zeg welke van de drie het is.\n\nBij een besluit of hulp stel je de vraag zo dat ze ja of nee kan zeggen: wat, hoelang en wanneer jullie terugkomen. Wie mensen of geld kan vrijmaken, moet dan in de zaal zitten. Het papier en het gesprek zelf: “Voor de directie” en “Eindrapport en eindpresentatie”.',
          ],
          why: ['Zonder vraag knikt iedereen, gaat de volgende dia aan en blijft het team met hetzelfde probleem zitten.'],
          simpler: [
            'Denk aan een vriend bellen over je verhuizing. “Het wordt veel werk” levert medeleven op. “Kun jij zaterdag rijden?” levert een antwoord op.',
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een netbeheerder met drie teams. Van januari tot juni ging aansluitingen op tijd samen van 82 naar 89 procent; het doel is 90. Team Zuid, dat ongeveer een zesde van het werk doet, zakte van 85 naar 74. De teamleider van Zuid zegt dat er sinds april een monteur ontbreekt. Noord heeft er tijdelijk een over.',
            ask: 'Welke titel zet je erboven, wat noem je erbij en wat vraag je?',
            reveal: 'Titel: “Op tijd van 82 naar 89 procent, doel 90”. Erbij: “Zuid zakte van 85 naar 74; de teamleider mist sinds april een monteur.” Vraag, als de teamleiders en je projectleider het eens zijn: “Mag een monteur van Noord tot september bij Zuid werken, en mogen we dan terugkomen?” Zeg ook dat zes maanden te weinig is om de stijging blijvend te noemen.',
          },
          ask: ['r3'],
        },
        {
          id: 'cannot',
          title: 'Wat je grafiek niet laat zien',
          teach: [
            'Zeg zelf wat je grafiek niet kan dragen, voor een directeur er te veel in leest. Zes maandpunten zijn te weinig om te zeggen of iets blijvend is (“Signaal en ruis in het overleg”). Een lijn die stijgt, zegt ook niet waardoor.\n\nWil je een cijfer van iemand anders rechtzetten, zie dan “De vergelijking die de directie maakt”.',
          ],
          why: ['Een directeur besluit op wat hij denkt te zien. Zegt niemand de grens, dan komt er beleid op toeval.'],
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
          kind: 'best',
          q: 'Je titel luidt: “De wachttijd van aanvragen halveerde in een half jaar.” Welke grafiek draagt die boodschap het beste?',
          options: [
            'Een lijn van de wachttijd per maand, januari tot juni',
            'Twee staven: de wachttijd in januari en die in juni',
            'Een tabel met de wachttijd per aanvraag in juni',
            'Een taartgrafiek van de soorten aanvragen in juni',
          ],
          answer: 'Een lijn van de wachttijd per maand, januari tot juni',
          close: 'Twee staven: de wachttijd in januari en die in juni',
          why: 'De lijn laat de halvering zien en ook hoe die verliep. Twee staven tonen begin en eind, maar verbergen of er één rare maand tussen zat.',
        },
        {
          q: 'Alle teams samen gingen van 82 naar 89 procent op tijd. Eén van de drie, team Zuid, zakte van 85 naar 74. Wat doe je met Zuid?',
          options: [
            'Weglaten, want je boodschap gaat over het totaal van de teams',
            'Een aparte dia maken met de monteurs van Zuid en hun cijfers',
            'Het pas noemen als een directeur er zelf naar gaat vragen',
            'Het in één zin noemen, nadat je de teamleider hebt gesproken',
          ],
          answer: 'Het in één zin noemen, nadat je de teamleider hebt gesproken',
          why: 'Zonder Zuid klopt het beeld niet. Eén zin over het team is genoeg; de teamleider hoort het eerst. Cijfers per monteur horen hier niet.',
        },
        {
          q: 'Je wilt dat een monteur van team Noord tijdelijk bij team Zuid gaat werken. Welke slotzin van je presentatie past daarbij?',
          options: [
            '“Wat vindt u van het werk van de monteurs bij Zuid?”',
            '“Willen jullie hier de komende tijd verder over meedenken?”',
            '“Mag een monteur van Noord tot september bij Zuid werken?”',
            '“Heeft iemand nog vragen over deze cijfers van de teams?”',
          ],
          answer: '“Mag een monteur van Noord tot september bij Zuid werken?”',
          why: 'Op deze vraag kan de directie ja of nee zeggen, met een einddatum. De andere drie openen een gesprek, maar regelen niets.',
        },
        {
          q: 'Je lijn stijgt sinds januari, iets sneller na maart. Een directeur zegt: “Mooi, het planbord van maart werkt dus.” Wat antwoord je?',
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
          q: 'Je projectleider vraagt bij het oefenen of de andere drie grafieken er toch bij moeten, “dan zien ze hoe hard er gewerkt is”. Wat stel je voor?',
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

// pm.scaled (Nederlands): Opschalen: SAFe en verder: SAFe-basis, portfolio en Lean budgets, hardware en software samen (stage-gate plus agile), en andere wegen om op te schalen met de kritiek.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Acht goede Scrum-teams lopen vast op afhankelijkheden; een trein met vaste rollen en een vast ritme laat ze als één geheel leveren.',
      title: 'Van acht teams één trein',
      pre: [
        {
          q: 'Acht Scrum-teams van een netbeheerder bouwen samen een dataplatform en een aanvraagportaal. Elk team plant zijn eigen sprints. Wat gaat dan het eerst mis?',
          options: [
            'De teams worden te klein om het werk goed te kunnen doen',
            'Er komen zoveel overleggen dat niemand nog aan bouwen toekomt',
            'Een team wacht op het werk van een ander, en niemand ziet het',
            'De klant krijgt te vaak een halfklaar resultaat te zien',
          ],
          answer: 'Een team wacht op het werk van een ander, en niemand ziet het',
          why: 'Bij veel teams op één product zijn de afhankelijkheden tussen de teams het grootste risico. Opschalen is vooral: die afhankelijkheden zichtbaar en planbaar maken.',
        },
      ],
      parts: [
        {
          id: 'stuck',
          title: 'Waarom teams vastlopen',
          teach: [
            'Maasveld Netbeheer, een regionale netbeheerder voor stroom en gas, bouwt het programma Digitaal Net. Een dataplatform brengt de meetgegevens van de stations bij elkaar, en een portaal laat klanten een aansluiting aanvragen en volgen.\n\nDaar werken acht Scrum-teams aan. Elk team doet het goed, en toch loopt het vast. Het portaalteam kan pas verder als het team Koppelvlakken een koppeling heeft opgeleverd. Dat heet een afhankelijkheid: je kunt niet verder zolang een ander team iets niet af heeft.',
          ],
          why: [
            'Elk team plant op het eigen ritme. Daardoor ziet niemand dat team A pas kan beginnen als team B klaar is, en dat blijkt pas als het al te laat is.',
          ],
          simpler: [
            'Denk aan huizenbouwers: de elektricien kan pas draden leggen als de metselaar de muren heeft gezet. Staan de muren er nog niet, dan staat de elektricien stil. Zo wachten teams op elkaar zonder dat iemand het ziet.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'train',
          title: 'De trein: vaste groep teams',
          teach: [
            'Opschalen betekent: afspraken waarmee veel teams als één geheel plannen en opleveren. Een bekende aanpak daarvoor is SAFe, het Scaled Agile Framework.\n\nHet hart daarvan is de Agile Release Train, kortweg de trein: een vaste groep teams, meestal 50 tot 125 mensen, die samen één product bouwt en lang bij elkaar blijft. Het werk komt naar de trein toe. Je zet niet voor elk nieuw idee een nieuw team bij elkaar.',
          ],
          why: [
            'Teams die lang samenwerken, kennen elkaar en elkaars werk. Afhankelijkheden zijn dan bekend en makkelijk te bespreken, en niemand hoeft voor elk nieuw idee opnieuw af te stemmen.',
          ],
          simpler: [
            'Denk aan roeiers die elke ochtend samen het water op gaan. Ze kennen elkaars slag en hebben geen nieuwe afspraken nodig. Zo werkt de trein: dezelfde groep teams blijft bij hetzelfde product, in plaats van telkens nieuwe mensen bij elkaar te zoeken.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'roles',
          title: 'Wie doet wat in de trein',
          teach: [
            'De trein Digitaal Net telt acht teams van acht mensen, elk met een Product Owner en een Scrum Master. De Product Owner bepaalt de volgorde van het werk van het eigen team.\n\nVoor de hele trein is er Product Management (Joost en Fatima): zij bepalen welke features de trein bouwt. Een feature is een stuk functionaliteit dat een gebruiker merkt en dat binnen één PI klaar kan zijn, zoals de capaciteitscheck op een adres. Een PI is een vaste ronde van enkele weken.',
            'De Release Train Engineer, kortweg RTE (Sanne), is de coach van de trein. Ze begeleidt de bijeenkomsten die alle teams samen hebben en haalt obstakels weg; ze deelt geen taken uit. De System Architect (Pieter) bewaakt dat alles technisch op elkaar past, bijvoorbeeld de koppelvlakken tussen de teams.\n\nDe Business Owners zijn de managers die zakelijk verantwoordelijk zijn voor wat de trein oplevert. Bij Maasveld zijn dat twee directeuren, Marloes van Dijk (Netbeheer) en Kees Hoekstra (Klant en Markt), en Anouk Verbeek, hoofd informatiebeveiliging.',
          ],
          why: [
            'Als elk team zelf bepaalt welke features nodig zijn, spreken ze elkaar tegen. Daarom kiest één groep voor de hele trein wat er gebouwd wordt, en bepaalt elk team alleen de volgorde van het eigen werk.',
            'Teams bouwen hun eigen deel en kijken weinig naar het geheel. Daarom zijn er rollen voor het geheel: iemand die obstakels weghaalt, iemand die de techniek bewaakt en managers die de zakelijke waarde bepalen.',
          ],
          simpler: [
            'Denk aan het restaurant: de chef bepaalt wat er voor het hele huis op de kaart komt. De kok bij het fornuis kiest daarna in welke volgorde de eigen bestellingen klaarkomen. Zo kiest Product Management de features en ordent elke Product Owner het werk van het eigen team.',
            'Denk aan de filmset: de regieassistent zorgt dat niemand op de ander hoeft te wachten, de constructeur let op dat de decors in elkaar passen, en de producenten betalen en bepalen wat de film moet opleveren. Niemand van hen staat in beeld.',
          ],
          pictures: [
            {
              id: 'pm.scaled.why.train',
              alt: 'Boom van de trein Digitaal Net: acht teams met een Product Owner en Scrum Master, plus de Release Train Engineer, Product Management, System Architect en Business Owners.',
            },
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'rhythm',
          title: 'Het ritme: PI en iteraties',
          teach: [
            'De trein werkt in een vast ritme. Eén ronde heet een Planning Interval, kortweg PI, en duurt meestal 8 tot 12 weken. Bij Digitaal Net duurt een PI tien weken: vijf iteraties van twee weken. Een iteratie is wat een Scrum-team een sprint noemt.\n\nIn de eerste vier iteraties bouwen de teams. Aan het eind van elke iteratie laten alle teams samen in een System Demo één werkend geheel zien. De vijfde is de IP-iteratie: daarin kijkt de trein terug en plant hij de volgende PI.',
          ],
          why: [
            'Een vast ritme maakt plannen en leren voorspelbaar. Alle teams weten wanneer de volgende gezamenlijke demo en planning komen, en stemmen hun werk daarop af.',
          ],
          simpler: [
            'Denk aan de tuinder die per seizoen werkt: de kassen vullen, telkens oogsten, en aan het eind de kas schoonmaken en het volgende seizoen plannen. In die slotronde wordt niets nieuws gezaaid; die is er om terug te kijken en vooruit te plannen.',
          ],
          example: {
            kind: 'worked',
            text: 'Digitaal Net heeft 8 teams van 8 mensen en 4 mensen met een treinrol: 8 × 8 + 4 = 68 mensen. Dat valt binnen de 50 tot 125 van één trein.\n\nEen PI van tien weken met iteraties van twee weken geeft 10 / 2 = 5 iteraties: iteratie 1 (weken 1-2), iteratie 2 (weken 3-4), iteratie 3 (weken 5-6), iteratie 4 (weken 7-8) en de IP-iteratie (weken 9-10).\n\nIP staat voor Innovation and Planning. In die laatste ronde kijkt de hele trein terug in Inspect and Adapt, en plannen alle teams samen de volgende PI in PI Planning. Per jaar: 52 / 10 = 5,2, dus ongeveer vijf PI’s.',
          },
          pictures: [
            {
              id: 'pm.scaled.why.pi',
              alt: 'Tijdlijn van één PI van tien weken: vier iteraties van twee weken en daarna de IP-iteratie.',
            },
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort in de gang bij Maasveld: “Nu heten we ineens een trein. Ik zit toch gewoon nog bij de afdeling netbeheersystemen?”',
      recall: [
        {
          q: 'Een PI duurt 8 weken en bestaat uit iteraties van 2 weken. De laatste is de IP-iteratie. Hoeveel iteraties blijven er over om te bouwen?',
          options: [
            '4',
            '3',
            '6',
            '2',
          ],
          answer: '3',
          why: '8 / 2 = 4 iteraties in totaal. De laatste is de IP-iteratie, dus 4 − 1 = 3 om te bouwen.',
        },
        {
          q: 'Sanne begeleidt de bijeenkomsten van alle teams van Digitaal Net, haalt obstakels weg en deelt geen taken uit. Welke rol heeft zij in de trein?',
          options: [
            'Product Management',
            'Business Owner',
            'Scrum Master van een team',
            'Release Train Engineer',
          ],
          answer: 'Release Train Engineer',
          why: 'De Release Train Engineer is de coach van de hele trein. Een Scrum Master doet zulk werk voor één team, niet voor de bijeenkomsten van alle teams. Product Management kiest de features en de Business Owners zijn zakelijk verantwoordelijk.',
        },
        {
          q: 'Waar is de IP-iteratie aan het eind van een PI in de eerste plaats voor bedoeld?',
          options: [
            'Uitloop opvangen van werk dat in de PI niet af kwam',
            'Verlof en vakantie voor de teams tegelijk plannen',
            'Een extra testronde voor de software van de hele trein',
            'Terugkijken, verbeteren en de volgende PI plannen',
          ],
          answer: 'Terugkijken, verbeteren en de volgende PI plannen',
          why: 'IP staat voor Innovation and Planning: terugkijken in Inspect and Adapt, verbeteren en samen de volgende PI plannen. Een beetje speling geeft de ronde ook, maar wie hem vast als uitloop inplant, verliest de ruimte om te verbeteren en te plannen.',
        },
        {
          q: 'In SAFe werken meerdere teams samen in een trein (Agile Release Train). Hoe groot is zo’n trein meestal?',
          options: [
            'Tot 10 mensen',
            '50 tot 125 mensen',
            '20 tot 40 mensen',
            '200 tot 500 mensen',
          ],
          answer: '50 tot 125 mensen',
          why: 'SAFe noemt 50 tot 125 mensen: groot genoeg voor een product met meerdere teams, klein genoeg om elkaar nog te kennen. Tien of minder is de grootte van één Scrum-team.',
        },
        {
          kind: 'all',
          q: 'Maasveld bouwt Digitaal Net met meerdere teams. Welke situaties zijn een afhankelijkheid tussen teams? Kies alle juiste antwoorden.',
          options: [
            'Het portaalteam kan pas testen als het team Koppelvlakken de koppeling heeft opgeleverd',
            'Twee teams houden hun sprintreview in dezelfde zaal',
            'Het scherm van het portaalteam kan gegevens tonen als het dataplatform die levert',
            'Een team heeft meer werk dan het in de sprint kan afmaken',
            'De Product Owner van een team wil de volgorde van de eigen stories aanpassen',
          ],
          answers: [
            'Het portaalteam kan pas testen als het team Koppelvlakken de koppeling heeft opgeleverd',
            'Het scherm van het portaalteam kan gegevens tonen als het dataplatform die levert',
          ],
          why: 'Een afhankelijkheid is: je kunt niet verder zolang een ander team iets niet af heeft. Een volle sprint, een gedeelde zaal of de volgorde van het eigen werk heeft met een ander team niets te maken.',
        },
        {
          kind: 'match',
          q: 'Wie in de trein neemt welk besluit? Koppel besluit en rol.',
          pairs: [
            [
              'Welke features de trein bouwt',
              'Product Management',
            ],
            [
              'Of de techniek van de teams op elkaar past',
              'System Architect',
            ],
            [
              'Wat het werk zakelijk waard is voor de organisatie',
              'Business Owners',
            ],
            [
              'In welke volgorde het eigen team het werk oppakt',
              'Product Owner',
            ],
          ],
          why: 'De trein verdeelt de besluiten: features voor de hele trein bij Product Management, techniek bij de System Architect, zakelijke waarde bij de Business Owners en de volgorde van het eigen werk bij de Product Owner.',
        },
      ],
      situation: {
        scene: 'Je doet een Lean-traject bij Maasveld Netbeheer. De ICT-afdeling van ruim zestig mensen gaat werken als trein. Marloes van Dijk, directeur Netbeheer, vraagt je in de gang: “Jij snapt dat agile gedoe. Wat is die trein, en wat merk ik ervan in de bedrijfsvoering?”',
        ask: 'Leg het in twee minuten uit, in haar taal.',
        model: '“De trein is de vaste groep van acht softwareteams die samen Digitaal Net bouwt: het dataplatform voor de stationsdata en het aanvraagportaal. Ze plannen elke tien weken samen, en elke twee weken laten ze samen één werkend geheel zien. Voor jou betekent het: een vast moment waarop je je prioriteiten inbrengt, en elke twee weken iets dat je kunt zien en proberen. Net als takt op een lijn: een vast ritme waar iedereen op kan rekenen.”',
        rubric: [
          'Legt de trein uit als vaste groep teams op één product',
          'Noemt het ritme van tien weken en twee weken in gewone woorden',
          'Vergelijkt het met iets uit de bedrijfsvoering en zegt wat het haar oplevert',
        ],
        pushback: {
          lines: [
            '“Tien weken vooruit plannen? Bij ons verandert de prioriteit van het net elke maand.”',
            '“Dus als er midden in zo’n periode een storingsprobleem komt, moet ik tien weken wachten?”',
          ],
          model: '“Goede vraag. De tien weken zijn het grote plan, en daarin zit ruimte voor onverwacht werk. Bijsturen kan elke twee weken. Iets dringends gaat er gewoon tussen, maar dan zie je ook wat ervoor wijkt. Dat is eerlijker dan nu, waar alles tegelijk dringend is.”',
          rubric: [
            'Erkent haar zorg over wisselende prioriteiten',
            'Legt uit dat er ruimte in het plan zit en dat bijsturen per twee weken kan',
            'Maakt de afweging zichtbaar: iets erbij betekent iets eruit',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een directeur uit wat de trein Digitaal Net is, wie erin zitten en hoe vaak de teams samen plannen.',
      terms: [
        {
          term: 'Afhankelijkheid',
          def: 'Een team kan pas verder als een ander team iets heeft opgeleverd. Bij veel teams op één product het grootste planningsrisico.',
        },
        {
          term: 'Agile Release Train',
          def: 'De trein: een vaste groep teams, meestal 50 tot 125 mensen, die samen één product bouwt en lang bij elkaar blijft.',
        },
        {
          term: 'Product Management',
          def: 'De mensen die voor de hele trein bepalen welke features er gebouwd worden.',
        },
        {
          term: 'Release Train Engineer',
          def: 'RTE: de coach van de trein; begeleidt de gezamenlijke bijeenkomsten en haalt obstakels weg.',
        },
        {
          term: 'Planning Interval',
          def: 'PI: de vaste periode van 8 tot 12 weken waarin de trein plant en oplevert. Tot SAFe 6.0 heette dit Program Increment.',
        },
        {
          term: 'IP-iteratie',
          def: 'Innovation and Planning-iteratie: de laatste iteratie van een PI, voor terugkijken, verbeteren en de volgende PI plannen.',
        },
      ],
    },
    {
      id: 'pm.scaled.piplanning',
      gist: 'In PI Planning plant de hele trein twee dagen samen; een doel waar een team niet zeker van is, wordt uncommitted: gepland, maar niet beloofd.',
      title: 'PI Planning: twee dagen samen plannen',
      pre: [
        {
          q: 'Ruim zestig mensen van acht teams plannen samen de komende tien weken van Digitaal Net. Wat is het belangrijkste dat dit oplevert?',
          options: [
            'Een takenlijst per persoon voor de komende tien weken',
            'Zicht op afhankelijkheden en een haalbaar plan voor de teams',
            'Een getekend contract met de Business Owners over het budget',
            'Een nieuwe indeling van de teams door de Business Owners',
          ],
          answer: 'Zicht op afhankelijkheden en een haalbaar plan voor de teams',
          why: 'Het doel van PI Planning is afstemming: iedereen hoort hetzelfde doel, en afhankelijkheden worden in de zaal opgelost in plaats van in weken mailen.',
        },
      ],
      parts: [
        {
          id: 'room',
          title: 'Twee dagen in één zaal',
          teach: [
            'PI Planning is het event waarin de hele trein de komende PI plant: meestal twee dagen, liefst in één zaal. Bij Digitaal Net zitten er 68 mensen en de drie Business Owners. Het valt in de IP-iteratie van de vorige PI, dus het kost geen bouwtijd.\n\nHet doel is dat afhankelijkheden in de zaal opgelost worden. Het portaalteam hoort dan direct van het team Koppelvlakken wanneer de koppeling klaar kan zijn, in plaats van weken te mailen.',
          ],
          why: [
            'In één zaal krijgt een vraag meteen antwoord. Zo is een afhankelijkheid binnen uren geregeld, in plaats van na weken heen en weer mailen.',
          ],
          simpler: [
            'Denk aan de kraamhouders van de weekmarkt die samen op het plein de standplaatsen verdelen. Wie plek nodig heeft, vraagt het meteen aan degene die daar staat. Dat scheelt dagen bellen.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'days',
          title: 'Het verloop van de twee dagen',
          teach: [
            'Dag 1 begint met de zakelijke kant. Marloes vertelt wat het net de komende periode nodig heeft, en Joost en Fatima presenteren de belangrijkste features uit de ART Backlog, de geordende lijst features van de trein. Daarna maken de teams zelf een eerste plan per iteratie.\n\nAan het eind van dag 1 bekijken de managers de conceptplannen: waar is te weinig capaciteit, waar botsen prioriteiten? Op dag 2 passen de teams hun plan aan en presenteren ze het.',
          ],
          why: [
            'Eerst het zakelijke doel, dan het teamplan, dan de toets door de managers en het bijstellen: elke stap geeft de volgende iets om op voort te bouwen. Zo is het plan na dag twee zowel haalbaar als gewenst.',
          ],
          simpler: [
            'Denk aan de optocht van het carnaval: de commissie noemt het thema, de groepen schetsen hun wagen, de commissie bekijkt de schetsen en de groepen passen hun ontwerp aan. Pas daarna begint het bouwen.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'capacity',
          title: 'Hoeveel past erin',
          teach: [
            'Elk team rekent eerst uit wat het aankan. Het neemt zijn gemiddelde aantal punten per iteratie (story points, de relatieve maat voor omvang), vermenigvuldigt dat met het aantal bouw-iteraties en houdt ongeveer 20% vrij voor storingen en onverwacht werk. Dat percentage is een veelgebruikte keuze, geen regel.\n\nDe IP-iteratie telt niet mee: die is voor terugkijken en plannen.',
          ],
          why: [
            'Wie de volle capaciteit belooft, heeft niets over als er iets misgaat. De reserve voorkomt dat één storing het hele plan breekt.',
          ],
          simpler: [
            'Denk aan de bagagewagens op het vliegveld, die de laders niet tot de rand vullen. Blijft er ruimte over, dan kan de late koffer er nog bij zonder dat alles omvalt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'objectives',
          title: 'Objectives en waarde',
          teach: [
            'Elk team schrijft PI-objectives: korte doelen in zakelijke taal, zoals “aanvrager ziet bij het eigen adres of er capaciteit is”. Past het niet in de capaciteit, of hangt een doel af van een ander team, dan wordt het uncommitted: gepland, maar niet beloofd.\n\nDe Business Owners geven elk objective een zakelijke waarde van 1 tot 10. Zo hoort een team direct wat zwaarder weegt. Een objective met waarde 9 gaat voor een met waarde 3 als het krap wordt.',
          ],
          why: [
            'Een belofte die van een ander team afhangt, kan een team niet zelf waarmaken. Daarom wordt zo’n doel uncommitted, en wijst de waarde aan wat bij krapte voorgaat.',
          ],
          simpler: [
            'Denk aan ouders die voor het verjaardagsfeest de taart beloven. Moet de bakker de bestelling nog bevestigen, dan zeggen ze: we proberen het. Zo scheidt het uncommitted doel de belofte van de hoop.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'board',
          title: 'Bord, risico’s en vertrouwen',
          teach: [
            'Afhankelijkheden komen op het ART Planning Board: teams in rijen, iteraties in kolommen, en een rode draad van het werk dat wacht naar het werk waarop het wacht. Risico’s bespreekt de trein met ROAM: Resolved (opgelost), Owned (iemand neemt het op zich), Accepted (we leven ermee) of Mitigated (we verkleinen het).\n\nHet slot is de confidence vote: iedereen steekt één tot vijf vingers op voor hoe zeker ze zijn van het plan. Gemiddeld drie of hoger is een gangbare ondergrens. Wie één of twee steekt, krijgt het woord.',
          ],
          why: [
            'Een afhankelijkheid die op het bord staat, kan iedereen zien en bespreken. ROAM geeft elk risico een vaste uitkomst, en de confidence vote laat zorgen horen die in woorden nog verborgen blijven.',
          ],
          simpler: [
            'Denk aan het vertrekbord op het station: je ziet welke trein op welke aansluiting wacht, dus vertraging is meteen zichtbaar. Aan het eind laat de stationschef de conducteurs duimen omhoog of omlaag steken: gaat deze dienstregeling lukken?',
          ],
          example: {
            kind: 'worked',
            text: 'Het team Aansluitportaal haalt gemiddeld 30 punten per iteratie. Capaciteit: 4 bouw-iteraties × 30 = 120 punten. Met 20% vrij: 120 × 0,8 = 96 om in te plannen.\n\nObjectives: “Capaciteitscheck op adres” (40 punten, waarde 9), “Koppeling met werkbeheer” (30, waarde 7) en “Aanvraagstatus volgen” (30, waarde 6). Samen 100: dat past niet in 96.\n\nHet team belooft de twee met de hoogste waarde: 70 punten. “Aanvraagstatus volgen” past niet in de 26 die overblijven en wordt uncommitted.\n\nDe Capaciteitscheck van het team Aansluitportaal hangt af van een koppeling van team Koppelvlakken. Op het ART Planning Board ziet de trein de keten. In iteratie 1 doet Stationsdata “Belastingdata inlezen”, bouwt Koppelvlakken de Koppeling netmodel en maakt het portaalteam het Scherm capaciteitscheck. In iteratie 2 en 3 bouwt Koppelvlakken de Capaciteit-API en doet Stationsdata “Belastingdata valideren”. Het portaalteam doet de Koppeling werkbeheer (iteratie 2) en, als er ruimte is, Aanvraagstatus volgen (iteratie 3). In iteratie 4 komt de Capaciteitscheck op adres (rode draad naar de API), levert Stationsdata de Rapportage toezichthouder en Koppelvlakken de Koppeling GIS.',
            split: 'De Capaciteitscheck van',
          },
          pictures: [
            {
              id: 'pm.scaled.piplanning.board',
              alt: 'Het ART Planning Board van drie teams over vier iteraties, met de keten van Koppelvlakken naar het portaalteam gemarkeerd.',
            },
          ],
          ask: [
            'r0',
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort na de eerste PI Planning: “Twee dagen in een zaal met zeventig man. Maar ik heb in die twee dagen meer geregeld dan in drie maanden mailen.”',
      recall: [
        {
          q: 'De confidence vote van de trein geeft gemiddeld 3,4, maar één teamlid steekt twee vingers op. Wat doet de trein?',
          why: 'Wie één of twee steekt, krijgt het woord: de zorg kan een risico zijn dat de trein nog niet zag. Een gemiddelde boven drie verbergt die stem.',
          options: [
            'De Business Owners beslissen of het plan doorgaat',
            'Dat teamlid krijgt het woord om de zorg te horen',
            'Die stem telt niet mee, want het gemiddelde ligt boven de ondergrens',
            'De trein begint met plannen opnieuw',
          ],
          answer: 'Dat teamlid krijgt het woord om de zorg te horen',
        },
        {
          q: 'Team Storingen haalt 25 punten per iteratie, heeft 4 bouw-iteraties en houdt 20% vrij. Hoeveel punten kan het inplannen?',
          options: [
            '100',
            '120',
            '80',
            '125',
          ],
          answer: '80',
          why: '4 × 25 = 100 punten, en 100 × 0,8 = 80. De 20 punten die vrij blijven, zijn voor storingen en onverwacht werk.',
        },
        {
          q: 'Een team heeft objectives van samen 110 punten bij 96 punten capaciteit. Welk objective zet het als uncommitted?',
          options: [
            'Het grootste objective, omdat dat het meeste werk kost',
            'Het kleinste objective, zodat de rest zeker past',
            'Het objective met de laagste waarde dat niet meer past',
            'Het objective dat het laatst in de PI gepland staat',
          ],
          answer: 'Het objective met de laagste waarde dat niet meer past',
          why: 'De Business Owners geven met hun waarde aan wat zwaarder weegt. Wat past en de meeste waarde heeft, belooft het team; wat daarna niet meer past, wordt uncommitted. Grootte of plek in de PI zegt niets over wat de Business Owners het belangrijkst vinden.',
        },
        {
          q: 'Bij PI Planning blijkt dat een team een koppeling pas in iteratie 3 kan leveren. De trein besluit met dat risico te leven. Welke letter van ROAM, de indeling van risico’s, past?',
          options: [
            'R: Resolved',
            'O: Owned',
            'A: Accepted',
            'M: Mitigated',
          ],
          answer: 'A: Accepted',
          why: 'Accepted: de trein neemt het risico bewust op de koop toe. Bij Owned neemt één persoon het op zich, bij Mitigated wordt het risico kleiner gemaakt.',
        },
        {
          kind: 'all',
          q: 'Waarom houdt de trein PI Planning in de IP-iteratie en met alle teams in één zaal? Kies alle juiste antwoorden.',
          options: [
            'De Business Owners kunnen de teams dan opnieuw indelen',
            'Het kost de teams geen bouwtijd',
            'Teams hoeven hun capaciteit dan niet meer uit te rekenen',
            'Afhankelijkheden worden in de zaal opgelost in plaats van in weken mailen',
            'Zo krijgt iedereen een persoonlijke takenlijst voor de PI',
          ],
          answers: [
            'Het kost de teams geen bouwtijd',
            'Afhankelijkheden worden in de zaal opgelost in plaats van in weken mailen',
          ],
          why: 'De IP-iteratie is bedoeld voor plannen, dus het kost geen bouwtijd, en in de zaal komen afhankelijkheden direct op tafel. Teams rekenen hun capaciteit nog steeds zelf uit en een takenlijst per persoon is niet het doel.',
        },
        {
          kind: 'order',
          q: 'Zet de onderdelen van PI Planning in de goede volgorde.',
          items: [
            'De business legt uit wat het net de komende periode nodig heeft',
            'Product Management presenteert de belangrijkste features',
            'De teams maken een eerste plan per iteratie',
            'De managers bekijken de conceptplannen',
            'De teams passen hun plan aan en presenteren het',
          ],
          why: 'Eerst moet duidelijk zijn wat het net nodig heeft en welke features er zijn, dan kunnen de teams plannen. De managers toetsen die concepten, en pas daarna kunnen de teams ze bijstellen en presenteren.',
        },
      ],
      situation: {
        scene: 'Morgen is de eerste PI Planning van Digitaal Net. Kees Hoekstra, directeur Klant en Markt en Business Owner, zegt tegen je: “Ik zit er twee dagen bij. Wat wordt er eigenlijk van mij verwacht?”',
        ask: 'Wat vertel je hem, kort en praktisch?',
        model: '“Drie dingen. Op dag 1 vertel je in tien minuten wat voor klanten de komende periode het belangrijkste is, en waarom. Aan het eind van dag 1 zit je bij de review van de conceptplannen: daar kies je als iets niet past. Op dag 2 geef je elk objective een waarde van 1 tot 10. Zo weten de teams wat ze als eerste laten vallen als het krap wordt. Loop tussendoor langs de teams: daar hoor je de echte problemen.”',
        rubric: [
          'Noemt de zakelijke inbreng op dag 1, de review en het waarderen van objectives',
          'Legt uit waarom zijn waardering ertoe doet: wat valt af als het krap wordt',
          'Moedigt hem aan om langs de teams te lopen',
        ],
        pushback: {
          lines: [
            '“Twee dagen? Ik heb een afdeling te runnen. Ik kom het begin en het eind wel even.”',
            '“Ik geef gewoon alles een 10. Het is allemaal belangrijk voor de klant.”',
          ],
          model: '“Als je alleen het begin en het eind ziet, beslissen anderen op de middag van dag 1 wat er afvalt, zonder jou. De review aan het eind van dag 1 is het belangrijkst. En alles een 10 betekent voor de teams dat niets zwaarder weegt. Dan kiezen zij straks, onder druk. Welke twee dingen moeten er echt komen?”',
          rubric: [
            'Wijst op het moment waar hij echt nodig is: de review',
            'Legt uit wat alles een 10 geven betekent',
            'Dwingt een keuze af met een concrete vraag',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat er in twee dagen PI Planning gebeurt en wat eruit komt.',
      terms: [
        {
          term: 'PI Planning',
          def: 'Event van meestal twee dagen voor de hele trein, waarin alle teams samen de komende PI plannen en afhankelijkheden oplossen.',
        },
        {
          term: 'PI-objectives',
          def: 'Korte doelen in zakelijke taal die een team voor de PI opstelt; de Business Owners geven ze een waarde van 1 tot 10.',
        },
        {
          term: 'Uncommitted',
          def: 'Een objective dat wel is ingepland, maar dat het team niet belooft, bijvoorbeeld omdat het niet in de capaciteit past.',
        },
        {
          term: 'ART Planning Board',
          def: 'Bord met teams in rijen en iteraties in kolommen, waarop de features en hun afhankelijkheden zichtbaar zijn. Vroeger program board.',
        },
        {
          term: 'ROAM',
          def: 'Manier om risico’s te bespreken: Resolved, Owned, Accepted of Mitigated.',
        },
        {
          term: 'Confidence vote',
          def: 'Stemming aan het eind van PI Planning met één tot vijf vingers over hoe haalbaar het plan is.',
        },
      ],
    },
    {
      id: 'pm.scaled.roles',
      gist: 'Product Management beslist over features, de Product Owner over stories; de System Demo en Inspect and Adapt tonen of het werkt.',
      title: 'Tijdens de PI: wie beslist, en hoe weet je of het werkt',
      pre: [
        {
          q: 'In een SAFe-trein wil Product Management dat een team eerst feature A doet. De Product Owner van dat team ziet dat feature B door een afhankelijkheid eerst moet. Wie beslist normaal over de volgorde van die twee features?',
          options: [
            'De Product Owner, want het is de backlog van het eigen team',
            'De Release Train Engineer, omdat die de planning bewaakt',
            'Het team zelf, met een stemming in de Daily Scrum',
            'Product Management, zodra het gevolg zichtbaar is',
          ],
          answer: 'Product Management, zodra het gevolg zichtbaar is',
          why: 'Product Management ordent de features voor de hele trein; de Product Owner ordent de stories van het team binnen die features. Met een zichtbare afhankelijkheid kan Product Management een goed besluit nemen.',
        },
      ],
      parts: [
        {
          id: 'decides',
          title: 'Wie beslist waarover',
          teach: [
            'Wie beslist wat? Tijdens de PI beslist iedereen over iets anders. Volgorde van features: Product Management, voor de hele trein. Volgorde van stories: de Product Owner, voor het eigen team. Hoe er gebouwd wordt: het team. Waarde van een objective: de Business Owners. Obstakels wegnemen: de Release Train Engineer. De RTE beslist niet over de inhoud, maar zorgt dat niets de anderen blokkeert.',
          ],
          why: [
            'Als meerdere mensen over hetzelfde besluit beslissen, blokkeren ze elkaar. Door elk besluit bij één rol te leggen, weet iedereen bij wie een vraag hoort en wat die rol niet beslist.',
          ],
          simpler: [
            'Denk aan het orkest: de componist bepaalt wat er klinkt, de dirigent hoe het tempo loopt en de muzikant hoe de eigen partij klinkt. Zo weet iedereen bij wie welk besluit hoort.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'conflict',
          title: 'Als ze het oneens zijn',
          teach: [
            'Wat als ze het oneens zijn? Fatima (Product Management) wil “Aanvraagstatus volgen” eerst, maar Ahmed, de Product Owner van het portaalteam, ziet dat de Capaciteitscheck eerst moet. Maak dan eerst het gevolg zichtbaar: wat wacht waarop, en wat valt af als je de volgorde omdraait?\n\nDaarna beslist Product Management over de volgorde van features, met de Business Owners als het om waarde gaat. Ahmed beslist hoe zijn team de stories daarbinnen ordent.',
          ],
          why: [
            'Rollen zien andere belangen, dus botsen ze vaak. Wie het gevolg zichtbaar maakt, geeft degene die beslist de feiten om te kiezen, zonder dat de RTE zelf kiest.',
          ],
          simpler: [
            'Denk aan reizigers in de auto die ruziën over de route. De navigatie die laat zien dat de snelweg is afgesloten, kiest niet zelf, maar maakt de keuze zo goed als vanzelf.',
          ],
          pictures: [
            {
              id: 'pm.scaled.roles.decides',
              alt: 'Tabel: wie beslist waarover tijdens de PI, van de volgorde van features tot het wegnemen van obstakels.',
            },
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'obstacles',
          title: 'De RTE haalt obstakels weg',
          teach: [
            'Sanne, de RTE, maakt geen takenlijst per team. Ze houdt een lijst obstakels bij: de testomgeving van de controlekamer is niet beschikbaar, een team wacht op een besluit van een manager. Ze zoekt de eigenaar, haalt het obstakel weg of legt het bij de juiste manager neer.\n\nIn het wekelijkse overleg van de Scrum Masters, de Coach Sync, ziet ze waar afhankelijkheden schuiven. Zo stuurt ze op doorstroming van het werk, niet op taken.',
          ],
          why: [
            'Een team kan een obstakel buiten de trein zelf meestal niet oplossen, want het heeft geen zeggenschap over andere afdelingen. De RTE kent de eigenaars en kan het bij de juiste manager neerleggen.',
          ],
          simpler: [
            'Denk aan de zeilclub waar de boten niet kunnen uitvaren omdat de brugwachter de brug nog niet opent. De havenmeester duwt de boten niet om, maar zoekt de brugwachter op en regelt het.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'demo',
          title: 'De System Demo',
          teach: [
            'Of het werkt, zie je elke iteratie in de System Demo: alle teams laten samen één geïntegreerd geheel zien aan de belanghebbenden, ook aan de Business Owners. Geen losse teamdemo’s en geen dia’s: wat niet samenwerkt, zie je hier.\n\nHet is de hartslag van de trein. Aan Marloes hoef je niet uit te leggen dat een koppeling “bijna af” is: ze ziet in iteratie 3 of de Capaciteit-API echt data levert.',
          ],
          why: [
            'Een deel kan op zichzelf werken en toch niet op het geheel passen. Pas als alle teams hun werk samen laten draaien, komt een foute koppeling aan het licht, en kan niemand zich achter “bijna af” verschuilen.',
          ],
          simpler: [
            'Denk aan het koor dat de zangers apart goed laat horen, maar pas bij de generale repetitie samen zingt. Dan blijkt of de stemmen bij elkaar passen, ook als iedere zanger de eigen partij kent.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'cycle',
          title: 'Het ritme en de meting',
          teach: [
            'Zo loopt het ritme rond: PI Planning, iteraties met System Demo, Inspect and Adapt en weer PI Planning. Inspect and Adapt valt in de IP-iteratie: een demo van de hele PI, een meting en een workshop.\n\nDe meting is de ART predictability measure: behaalde zakelijke waarde gedeeld door geplande waarde. Gepland telt alleen de beloofde objectives; een gehaald uncommitted objective telt wel mee bij behaald, dus de score kan boven 100% komen. SAFe noemt 80 tot 100% gezond. In de workshop pakt de trein één of twee grote problemen aan.',
          ],
          why: [
            'Elke ronde eindigt met een meting en een workshop, zodat de trein leert van wat er gebeurde. De score deelt behaald door gepland, dus het getal laat zien hoe goed de teams hun beloften inschatten.',
          ],
          simpler: [
            'Denk aan de timmerman die aan het eind van de maand telt hoeveel van de bestelde kasten echt de deur uit gingen, gedeeld door wat beloofd was. Het cijfer vertelt of de beloften reëel waren.',
          ],
          example: {
            kind: 'faded',
            text: 'Aan het eind van een PI bij Digitaal Net hadden de beloofde objectives samen 90 punten waarde van de Business Owners. Behaald is 70 punten. Sanne rekent 70 / 90 = 78%.\n\nDe twee gemiste objectives hingen allebei af van de Capaciteit-API van het team Koppelvlakken, die in de System Demo van iteratie 2 al te langzaam bleek. Kees vraagt in Inspect and Adapt: “Dit is onder de 80%. Moeten de teams volgende PI minder beloven?”',
            ask: 'Wat zeg je, en wat laat je de trein in de workshop doen?',
            reveal: 'Het getal alleen zegt weinig: 78% ligt net onder de 80 tot 100% die als gezond geldt, maar twee mislukte objectives met één oorzaak is een signaal. Minder beloven lost de oorzaak niet op. Gebruik de workshop om de wortel te vinden: waarom bleef de Capaciteit-API na de System Demo van iteratie 2 liggen, en waarom escaleerde niemand? Mogelijke maatregelen: de API eerder plannen, Koppelvlakken meer ruimte geven, of de afhankelijkheid bij PI Planning als risico bespreken. Voorkom dat de trein het getal gaat sturen in plaats van het werk.',
          },
          pictures: [
            {
              id: 'pm.scaled.roles.cycle',
              alt: 'Cirkel van het PI-ritme: PI Planning, iteraties met System Demo, Inspect and Adapt en weer PI Planning.',
            },
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een teamlid: “We hebben een PO, een PM, een RTE en een architect. Maar als ik iets wil weten, bel ik nog steeds de oude afdelingschef.”',
      recall: [
        {
          kind: 'best',
          q: 'In een SAFe-trein willen Product Management en een Product Owner de features in een andere volgorde. De Product Owner wijst op een afhankelijkheid, en Product Management betwist die niet. Jij bent de Release Train Engineer en bewaakt de planning. Wat is je beste eerste stap?',
          options: [
            'Zelf beslissen wat de volgorde wordt, omdat je de planning bewaakt',
            'Het gevolg van beide volgordes zichtbaar maken voor Product Management',
            'Die twee met de System Architect laten uitzoeken of de afhankelijkheid echt is',
            'De Business Owners een stemming laten houden over de volgorde',
          ],
          answer: 'Het gevolg van beide volgordes zichtbaar maken voor Product Management',
          close: 'Die twee met de System Architect laten uitzoeken of de afhankelijkheid echt is',
          why: 'De RTE beslist niet over de inhoud, maar zorgt dat Product Management met het gevolg voor ogen kan kiezen. De System Architect erbij halen is goed als niemand weet of de afhankelijkheid technisch echt bestaat; is die al duidelijk, dan vertraagt het alleen het besluit.',
        },
        {
          q: 'Een SAFe-trein haalt drie PI’s achter elkaar precies 100% op haar voorspelbaarheidsmeting en haalt nooit een extra, niet beloofd doel (uncommitted objective). Jij bent de Release Train Engineer. Wat vermoed je het eerst?',
          options: [
            'De trein werkt goed genoeg en heeft weinig te verbeteren',
            'De Business Owners geven te lage waarden aan de objectives',
            'De teams beloven alleen wat zeker lukt en laten ruimte liggen',
            'De System Demo’s zijn te kort om fouten te vinden',
          ],
          answer: 'De teams beloven alleen wat zeker lukt en laten ruimte liggen',
          why: 'Gehaalde uncommitted objectives zouden de score boven 100% tillen; precies 100% zonder ooit iets extra’s wijst erop dat de teams krap beloven. Lage waarden verklaren het niet: de meting is een verhouding, dus de schaal valt weg.',
        },
        {
          q: 'Team Koppelvlakken meldt dat het wacht op toegang tot de testomgeving van de controlekamer, die bij een andere afdeling hoort. Wat doet Sanne als RTE?',
          options: [
            'Het werk van het team herverdelen over de andere teams',
            'Het team vragen om zelf een eigen testomgeving te bouwen',
            'Een nieuwe planning maken voor het team zonder de testomgeving',
            'De eigenaar opzoeken en de toegang regelen of escaleren',
          ],
          answer: 'De eigenaar opzoeken en de toegang regelen of escaleren',
          why: 'Obstakels wegnemen is haar werk: de eigenaar zoeken en regelen of escaleren. Een eigen testomgeving bouwen of het werk herverdelen verplaatst het probleem en kost bouwtijd.',
        },
        {
          q: 'Waarom houdt de trein elke iteratie één gezamenlijke System Demo in plaats van dat elk team zijn eigen deel laat zien?',
          hint: 'Vergelijk wat stakeholders kunnen beslissen na losse demo’s en na een gezamenlijke.',
          options: [
            'Alleen het geïntegreerde geheel toont of de delen samenwerken',
            'Dat scheelt de belanghebbenden tijd, want ze komen één keer',
            'Dan hoeven de teams zelf geen sprintreview meer te houden',
            'De Business Owners kunnen dan zelf de volgorde van features kiezen',
          ],
          answer: 'Alleen het geïntegreerde geheel toont of de delen samenwerken',
          why: 'Deelresultaten kunnen elk goed zijn terwijl de koppeling ertussen niet werkt. De tijdwinst is een bijkomend voordeel, niet de reden, en de teams houden hun eigen review gewoon.',
        },
        {
          kind: 'match',
          q: 'Wie neemt welk besluit tijdens de PI? Koppel besluit en rol.',
          pairs: [
            [
              'In welke volgorde de stories van het team komen',
              'De Product Owner',
            ],
            [
              'Hoe het team iets bouwt',
              'Het team zelf',
            ],
            [
              'Wat een objective zakelijk waard is',
              'De Business Owners',
            ],
          ],
          why: 'De stories horen bij de Product Owner, de manier van bouwen bij het team, en de zakelijke waarde bij de Business Owners. Zo beslist elk besluit op de plek waar de kennis zit.',
        },
        {
          kind: 'order',
          q: 'Zet het ritme van de trein in de goede volgorde.',
          items: [
            'PI Planning',
            'Iteraties met een System Demo',
            'Inspect and Adapt',
          ],
          why: 'De trein plant, bouwt en laat elke iteratie het geheel zien, en kijkt aan het eind terug in Inspect and Adapt. Daarna begint PI Planning opnieuw.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen was programmamanager ICT bij Maasveld en is nu RTE van Digitaal Net. Ze vraagt jou: “Ik deed vroeger de planning en de controle. Wat moet ik nu anders doen?”',
        ask: 'Wat zeg je tegen haar?',
        model: '“Vroeger maakte jij het plan en controleerde je het. Nu maken de teams zelf hun plan in PI Planning en zorg jij dat dat goed kan: de events begeleiden, obstakels wegnemen, afhankelijkheden zichtbaar houden. Minder ‘wat doe jij vandaag’, meer ‘wat houdt jullie tegen’. Je kennis van Maasveld is goud waard, alleen gebruik je die nu om de weg vrij te maken.”',
        rubric: [
          'Maakt het verschil helder: niet zelf plannen, maar teams laten plannen',
          'Noemt concrete taken van de RTE',
          'Waardeert haar ervaring en geeft die een nieuwe plek',
        ],
        pushback: {
          lines: [
            '“Dus ik word een soort secretaris die vergaderingen regelt?”',
            '“En als een team zijn plan niet haalt, wie is dan verantwoordelijk? Ik toch?”',
          ],
          model: '“Nee, je wordt degene die ziet waar het vastloopt en dat oplost, vaak met de directie. Dat is zwaarder dan een planning bijhouden. En als een team zijn plan niet haalt, is dat informatie, geen schuld. Jij helpt uitzoeken waarom. Het team blijft eigenaar van zijn eigen plan.”',
          rubric: [
            'Weerlegt het secretarisbeeld met wat de rol echt vraagt',
            'Herdefinieert verantwoordelijkheid: problemen opsporen, niet schuld dragen',
            'Houdt het eigenaarschap van het plan bij het team',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wie tijdens een PI over wat beslist en wat de trein doet om te zien of het werkt.',
      terms: [
        {
          term: 'Volgorde van features',
          def: 'Product Management beslist die voor de hele trein; de Product Owner ordent de stories van het team daarbinnen.',
        },
        {
          term: 'Obstakels wegnemen',
          def: 'Het werk van de RTE: de eigenaar van een blokkade zoeken en die oplossen of escaleren, in plaats van taken uitdelen.',
        },
        {
          term: 'System Demo',
          def: 'Elke iteratie: alle teams laten samen één geïntegreerd, werkend geheel zien aan de belanghebbenden.',
        },
        {
          term: 'Inspect and Adapt',
          def: 'Het event aan het eind van de PI: demo van het resultaat, meting en een workshop om grote problemen bij de wortel aan te pakken.',
        },
        {
          term: 'ART predictability measure',
          def: 'Behaalde zakelijke waarde gedeeld door de geplande waarde van de beloofde objectives; gehaalde uncommitted objectives tellen bij behaald mee. 80 tot 100% geldt als gezond.',
        },
      ],
    },
    {
      id: 'pm.scaled.configs',
      gist: 'Een trein volgt de teams die samen iets werkends opleveren, niet het organigram; elke extra SAFe-laag moet een probleem oplossen dat je werkelijk hebt.',
      title: 'Hoeveel SAFe heb je nodig?',
      pre: [
        {
          q: 'Een adviseur stelt voor om bij Maasveld meteen Full SAFe in te voeren: de trein Digitaal Net van 68 mensen, een portfoliolaag en solution trains. Er is één trein en één product. Wat is je eerste reactie?',
          options: [
            'Goed idee, dan is SAFe in één keer compleet ingevoerd',
            'Eerst de portfoliolaag, zodat het geld goed verdeeld wordt',
            'SAFe past niet bij een organisatie met maar één product',
            'Eén trein eerst; een laag erbij als er een probleem is',
          ],
          answer: 'Eén trein eerst; een laag erbij als er een probleem is',
          why: 'Elke laag lost een eigen probleem op. Een laag die geen probleem oplost, is overbewerking in Lean-termen en kost mensen en tijd.',
        },
      ],
      parts: [
        {
          id: 'unit',
          title: 'Welke teams in één trein',
          teach: [
            'Eerst de vraag welke teams in één trein horen. De beste vraag: welke teams moeten samen opleveren om een gebruiker iets werkends te geven? Bij Digitaal Net zijn dat het portaalteam, Koppelvlakken en Stationsdata, ook al zitten ze in drie afdelingen.\n\nDe wet van Conway zegt waarom: organisaties bouwen systemen die hun eigen communicatiestructuur nabootsen. Een trein langs de afdelingsgrenzen krijgt dus dezelfde knelpunten als het organigram.',
          ],
          why: [
            'Een trein langs afdelingen laat de afhankelijkheden zitten, want elk verzoek moet toch langs meerdere treinen. Een trein rond het werk dat samen oplevert, houdt het werk bij elkaar.',
          ],
          simpler: [
            'Denk aan de verhuisploeg: de mensen die samen de bank de trap op krijgen, werken in dezelfde ploeg, niet gesorteerd op wie de dozen en wie de lampen draagt. Teams die samen iets opleveren, horen samen.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'layers',
          title: 'De lagen en hun prijs',
          teach: [
            'SAFe kent vier configuraties, elk met een eigen probleem. Essential SAFe lost op: teams op één product lopen niet in de pas. Het is de trein met zijn rollen, PI Planning en vaste events.\n\nLarge Solution SAFe lost op: één systeem is te groot voor één trein. Dan komt er een Solution Train: meerdere treinen en leveranciers die samen één systeem bouwen, met een eigen Solution Train Engineer, de RTE van de treinen.',
            'Portfolio SAFe lost op: geld en strategie lopen per project en per jaar. Het voegt de portfoliolaag toe, met financiering per waardestroom, de reeks stappen waarmee een product of dienst bij de klant komt. Full SAFe is alle lagen samen, voor een organisatie met een groot systeem én een groot portfolio.\n\nGroter is niet beter. Een laag voegt rollen, overleg en kosten toe. Wie zes treinen in Full SAFe zet voor één product, bouwt vooral organisatie.',
          ],
          why: [
            'Een laag bestaat om een probleem op te lossen dat de lagere laag niet kan. De trein lost uit de pas lopende teams op; pas als het systeem te groot is voor die trein, helpt een Solution Train.',
            'Elke laag brengt eigen rollen en overleg mee, en dat kost tijd en geld van de mensen erin. Is er geen probleem dat de laag oplost, dan blijft alleen de kostenpost over.',
          ],
          simpler: [
            'Denk aan het kruispunt: bij weinig verkeer volstaat het voorrangsbord, bij meer verkeer komt de rotonde, en pas bij het verkeer van hele wijken het verkeersplein met viaduct. Elke voorziening hoort bij het probleem dat ze oplost.',
            'Denk aan het gereedschap in de garage: wie voor elke mogelijke klus de duurste machine koopt, betaalt en onderhoudt ze allemaal, ook als de klus nooit komt. Koop de machine pas als de klus er is.',
          ],
          pictures: [
            {
              id: 'pm.scaled.configs.ladder',
              alt: 'Tabel met de vier SAFe-configuraties, wat elke laag toevoegt en welk probleem ze oplost.',
            },
          ],
          ask: [
            'r4',
            'r5',
          ],
        },
        {
          id: 'solution',
          title: 'Wanneer een Solution Train',
          teach: [
            'Wanneer is een Solution Train nodig? Stel dat Maasveld het netbesturingssysteem vernieuwt: software én stationshardware, gebouwd door drie treinen en twee leveranciers, met één datum waarop alles samen moet werken. Geen enkele trein kan dat alleen. Dat is cyber-fysiek werk, en SAFe heeft er een eigen deel voor, Enterprise Solution Delivery.\n\nDigitaal Net zelf blijft één trein.',
          ],
          why: [
            'Eén trein heeft een beperkt aantal mensen en geen zeggenschap over leveranciers. Een systeem dat uit meerdere treinen en leveranciers bestaat, heeft een eigen laag nodig om ze op één datum te laten samenwerken.',
          ],
          simpler: [
            'Denk aan de tunnel die vanaf de zijden van de berg wordt geboord. Elke boorploeg doet het eigen werk, maar iemand bewaakt dat de gaten in het midden op de afgesproken dag precies op elkaar uitkomen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'names',
          title: 'Namen, vragen en kosten',
          teach: [
            'Let ook op namen. Hoor je program board, program backlog of Program Increment, dan is de organisatie ingericht op een SAFe van vóór versie 6.0. Dat is geen ramp, maar een vraag waard: wat is er sindsdien geleerd?\n\nDe vragen van een senior zijn steeds dezelfde. Welk probleem lost elke laag op? Wie zit erin en hoe weet je dat? Wat kost de laag, en wat merkt de gebruiker ervan? Kan niemand het zeggen, dan is het organisatie om de organisatie.',
          ],
          why: [
            'Namen verraden de versie waarop een organisatie is ingericht. Zie je de oude namen, dan zijn werkwijze en overleg waarschijnlijk ook van vóór de herziening, en daar kun je naar vragen.',
          ],
          simpler: [
            'Denk aan de oude plattegrond van de stad in de la: de straten heten nog zoals vroeger. Wie ermee wil rijden, vraagt of de wegen nog bestaan. Zo vraag je bij oude SAFe-namen wat er sindsdien is veranderd.',
          ],
          example: {
            kind: 'faded',
            text: 'Joost de Haan vertelt dat de ICT-directeur van Maasveld de treinen wil indelen naar afdeling: één trein voor infrastructuur, één voor applicaties, één voor data. Daarbovenop wil hij een portfoliolaag voor alle ICT-projecten, “voor de zekerheid”.\n\nDe huidige klantvragen, zoals een capaciteitscheck, raken alle drie de afdelingen.',
            ask: 'Wat is er mis met dit voorstel, en wat vraag je de ICT-directeur?',
            reveal: 'De treinen volgen het organigram, niet de waarde. Elke klantvraag zou dan langs drie treinen moeten, en de afhankelijkheden blijven bestaan, alleen tussen treinen in plaats van tussen teams. Vraag: welke teams moeten samen opleveren om de aanvrager iets werkends te geven? Zet die in één trein, zoals Digitaal Net. Voor de portfoliolaag: welk probleem heeft Maasveld nu met geld en strategie, dat de trein niet oplost? Zonder antwoord begin je met Essential SAFe en voeg je een laag toe als het probleem er is.',
          },
          ask: [
            'r3',
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort van een teamleider: “We hebben de hele plaat aan de muur, alle lagen. Maar ik zou niet weten wie er op de portfoliolaag eigenlijk zit.”',
      recall: [
        {
          q: 'De ICT-directeur wil treinen indelen naar afdeling: infrastructuur, applicaties en data. Welke vraag levert een betere indeling op?',
          options: [
            'Welke afdeling heeft de meeste medewerkers en het grootste budget?',
            'Welke teams werken al het langst met dezelfde technologie samen?',
            'Welke teams moeten samen opleveren voor iets werkends?',
            'Welke indeling past het beste op het bestaande organigram?',
          ],
          answer: 'Welke teams moeten samen opleveren voor iets werkends?',
          why: 'Een trein volgt de waardestroom, niet de afdelingen. Een indeling op het organigram, technologie of grootte laat de afhankelijkheden zitten.',
        },
        {
          q: 'Maasveld vernieuwt het netbesturingssysteem met drie treinen en twee leveranciers, en alles moet op één datum samenwerken. Welke laag lost dat op?',
          options: [
            'Essential SAFe met een extra RTE erbij',
            'De portfoliolaag, zodat het budget per waardestroom verdeeld wordt',
            'Eén grote trein van 200 mensen, zodat ze elkaar zien',
            'Een Solution Train met een Solution Train Engineer',
          ],
          answer: 'Een Solution Train met een Solution Train Engineer',
          why: 'Een Solution Train coördineert meerdere treinen en leveranciers die één systeem bouwen. Een trein van 200 mensen ligt boven de 125 waarbij mensen elkaar nog kennen; de portfoliolaag lost een geldprobleem op, geen integratieprobleem.',
        },
        {
          kind: 'best',
          q: 'Een klant laat een plaat met alle vier de lagen van SAFe zien, maar niemand kan zeggen welk probleem de portfoliolaag oplost. Wat is de beste volgende stap?',
          options: [
            'Per laag samen het probleem benoemen; zonder probleem schrappen',
            'De laag stilleggen totdat het probleem duidelijk is',
            'Een extern adviesbureau het oordeel laten geven',
            'De portfoliolaag behouden en de overige lagen eerst inrichten',
          ],
          answer: 'Per laag samen het probleem benoemen; zonder probleem schrappen',
          close: 'De laag stilleggen totdat het probleem duidelijk is',
          why: 'Samen benoemen maakt het zichtbaar, en pas dan kies je. Stilleggen kan als de laag schade doet, maar zonder het gesprek leren de mensen er niets van.',
        },
        {
          q: 'Een manager noemt steeds “program board” en “program backlog”. Wat zegt dat over de trein, en wat vraag je?',
          options: [
            'De trein is verkeerd ingericht en moet opnieuw beginnen met 6.0',
            'De manager kent het raamwerk niet en moet een training volgen',
            'Ingericht op SAFe van vóór 6.0; vraag wat sindsdien is geleerd',
            'Ze werken met Large Solution SAFe, waar die namen nog gelden',
          ],
          answer: 'Ingericht op SAFe van vóór 6.0; vraag wat sindsdien is geleerd',
          why: 'De namen veranderden in 6.0 (ART Planning Board, ART Backlog, Planning Interval), in alle configuraties. Oude namen zijn geen fout, wel een aanleiding om te vragen wat er is bijgeleerd.',
        },
        {
          kind: 'match',
          q: 'Welk probleem lost elke SAFe-configuratie op? Koppel ze.',
          pairs: [
            [
              'Essential SAFe',
              'Teams op één product lopen niet in de pas',
            ],
            [
              'Large Solution SAFe',
              'Eén systeem is te groot voor één trein',
            ],
            [
              'Portfolio SAFe',
              'Geld en strategie lopen per project en per jaar',
            ],
          ],
          why: 'Elke configuratie voegt een laag toe voor een eigen probleem: de trein voor teams die niet in de pas lopen, de Solution Train voor een te groot systeem en de portfoliolaag voor geld en strategie.',
        },
        {
          kind: 'all',
          q: 'Een organisatie voegt een SAFe-laag toe aan een werkende trein. Wat brengt die laag in elk geval mee? Kies alle juiste antwoorden.',
          options: [
            'Extra rollen in de organisatie',
            'Minder afhankelijkheden tussen teams',
            'Extra overleg tussen die rollen',
            'Een snellere trein bij de start',
            'Extra kosten voor de mensen erin',
          ],
          answers: [
            'Extra rollen in de organisatie',
            'Extra overleg tussen die rollen',
            'Extra kosten voor de mensen erin',
          ],
          why: 'Een laag voegt rollen, overleg en kosten toe. Of de trein sneller wordt of er minder afhankelijkheden zijn, hangt af van of de laag een echt probleem oplost.',
        },
      ],
      situation: {
        scene: 'Maasveld heeft één trein, Digitaal Net. De ICT-directeur zegt: “Een collega bij een andere netbeheerder werkt met Full SAFe en vier lagen. Wij moeten toch minstens zo ver komen?”',
        ask: 'Wat zeg je tegen hem?',
        model: '“Dat hangt af van het probleem dat je hebt. Bij één trein van 68 mensen op één product is Essential SAFe genoeg. Een Solution Train heb je nodig als meerdere treinen en leveranciers één systeem moeten bouwen, en een portfoliolaag als geld en strategie per project en per jaar vastlopen. Welk van die problemen heb jij nu? Dan voegen we die laag toe, niet eerder.”',
        rubric: [
          'Koppelt elke laag aan het probleem dat die oplost',
          'Zegt dat Essential SAFe bij één trein genoeg is',
          'Stuurt het gesprek naar zijn eigen probleem in plaats van het voorbeeld van de collega',
        ],
        pushback: {
          lines: [
            '“Maar als we later groeien, moeten we alles dan niet meteen goed inrichten?”',
            '“De collega zegt dat zijn directie er blij mee is. Dat is toch bewijs?”',
          ],
          model: '“Een laag die nog niets oplost, kost nu al mensen en tijd, en groei komt in een andere vorm dan je verwacht. Beter klein beginnen en bijsturen. Dat de directie blij is, zegt iets, maar vraag ook wat het oplevert: kortere doorlooptijd, minder wachten? Dat laat het zien.”',
          rubric: [
            'Noemt wat een laag zonder probleem nu al kost',
            'Stelt bijsturen voor in plaats van vooraf inrichten',
            'Vraagt naar bewijs in resultaat, niet in tevredenheid',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je bij één trein met Essential SAFe begint en wanneer je een Solution Train of een portfoliolaag toevoegt.',
      terms: [
        {
          term: 'Essential SAFe',
          def: 'De trein met zijn rollen, PI Planning en vaste events; het eenvoudigste startpunt.',
        },
        {
          term: 'Solution Train',
          def: 'Meerdere treinen en leveranciers die samen één groot systeem bouwen, met een Solution Train Engineer.',
        },
        {
          term: 'Portfolio SAFe',
          def: 'De portfoliolaag met financiering per waardestroom, boven de treinen.',
        },
        {
          term: 'Full SAFe',
          def: 'Alle lagen samen: trein, Solution Train en portfolio. Past als het systeem en het portfolio allebei groot zijn.',
        },
      ],
    },
    {
      id: 'pm.scaled.backlog',
      gist: 'Werk daalt van epic via feature naar story, elk met een eigen eigenaar; de trein heeft een vast budget, een project niet.',
      title: 'Van groot idee tot klein werk',
      pre: [
        {
          q: 'Op een lijst voor het aanvraagportaal staat: “Als aanvrager zie ik bij mijn adres of er stroomcapaciteit is, zodat ik weet of ik een warmtepomp kan bestellen.” Wat is dit?',
          options: [
            'Een epic: een groot initiatief over meerdere PI’s',
            'Een story: klein genoeg voor één team in één iteratie',
            'Een PI-objective: een doel dat de Business Owners waarderen',
            'Een feature: functionaliteit die in één PI af kan zijn',
          ],
          answer: 'Een story: klein genoeg voor één team in één iteratie',
          why: 'Een zin in de vorm “Als … wil ik … zodat …” is een user story: één team maakt hem in één iteratie af. De feature erboven is de Capaciteitscheck op adres, die meerdere stories bundelt; een epic bundelt weer meerdere features.',
        },
      ],
      parts: [
        {
          id: 'ladder',
          title: 'De ladder van groot naar klein',
          teach: [
            'Het werk komt in stappen bij de trein, van groot naar klein. Zo ziet de ladder eruit bij Digitaal Net.\n\nEpic (Epic Owner): Aansluiten in weken, niet in maanden. Een epic is een groot initiatief, vaak groter dan één PI.\nFeature (Product Management): Capaciteitscheck op adres. Een feature is een stuk functionaliteit dat een gebruiker merkt en dat in één PI klaar kan zijn.\nStory (Product Owner): Aanvrager ziet capaciteit bij het eigen adres. Een story is klein genoeg voor één team in één iteratie.',
          ],
          why: [
            'Werk begint als een vaag groot idee en wordt stap voor stap kleiner, tot een team het in één iteratie kan maken. Elke stap heeft een eigenaar, zodat steeds duidelijk is wie bepaalt hoe groot de volgende stap wordt.',
          ],
          simpler: [
            'Denk aan het aanleggen van de tuin: de tuin is de grote klus, de border is het deel ervan, en het plantvak is wat je vandaag nog afkrijgt. Zo wordt groot werk klein genoeg om aan te beginnen.',
          ],
          pictures: [
            {
              id: 'pm.scaled.backlog.ladder',
              alt: 'Boom van epic naar features naar stories bij Digitaal Net, met de eigenaar van elke stap.',
            },
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'owners',
          title: 'Wie bezit welke stap',
          teach: [
            'Elke stap heeft een eigenaar. De Epic Owner trekt het grote initiatief van idee tot resultaat. Product Management (Fatima) knipt de epic in features en ordent ze in de ART Backlog, de geordende lijst van features voor de hele trein. De Product Owner van een team (Ahmed) knipt een feature in stories en ordent de teambacklog.\n\nWie over de epics beslist, is de portfolioleiding: de mensen die bepalen waar het geld van het portfolio heen gaat. Het portfolio zijn alle ontwikkelinvesteringen van Maasveld samen.',
          ],
          why: [
            'Elke stap heeft een eigenaar met genoeg overzicht om te knippen. Product Management ziet de hele trein, de Product Owner het eigen team, en zo past elk stuk werk bij het niveau waarop erover besloten wordt.',
          ],
          simpler: [
            'Denk aan de bibliotheek: het bestuur beslist welke afdeling er komt, de afdelingshoofden welke boeken erbij komen, en de medewerkers bij de kast waar de boeken staan. Zo ligt elk besluit bij wie erover gaat.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'money',
          title: 'Hoe geld de start bepaalt',
          teach: [
            'Hoe het geld loopt, bepaalt hoe snel een idee begint. Bij projectfinanciering schrijft elk idee een eigen businesscase, krijgt het in de jaarronde budget, wordt er een projectteam samengesteld en wordt dat na afloop weer opgeheven.\n\nBij een trein is de waardestroom gefinancierd: de reeks stappen die waarde bij een klant brengt, hier van aanvraag tot aansluiting. De trein heeft een vast budget en vaste teams. Het werk komt naar de trein, via de ART Backlog.',
          ],
          why: [
            'Als elk idee eerst budget en daarna een team moet krijgen, begint het werk pas als beide klaar zijn. Een vast budget en vaste teams halen die wachtmomenten weg.',
          ],
          simpler: [
            'Denk aan het taxibedrijf: wie voor de rit de chauffeur moet werven en de auto moet kopen, rijdt pas weken later. De taxicentrale met vaste auto’s en chauffeurs stuurt meteen iemand.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'wait',
          title: 'De wachttijd zichtbaar',
          teach: [
            'Het verschil zie je in de wachttijd. Een rekenvoorbeeld met bedachte maanden: het idee komt binnen in maand 0. Bij de trein staat het in de ART Backlog en begint het werk bij de volgende PI Planning, in maand 2. Bij projectfinanciering volgt eerst de jaarronde in maand 10, en pas als het team is samengesteld begint het werk, in maand 13.\n\nIn Lean-termen is die tijd wachten: er wordt niets aan het idee gedaan, het wacht op een beslismoment.',
          ],
          why: [
            'Een idee dat wacht op een jaarronde en een nieuw team, wordt door niemand bewerkt. De wachttijd is dus verloren tijd: de kosten van uitstel lopen door terwijl er niets gebeurt.',
          ],
          simpler: [
            'Denk aan de brievenbus waar de post pas bij de volgende lichting wordt opgehaald. Tussen inwerpen en ophalen gebeurt er niets met de brief; die wacht gewoon op het volgende moment.',
          ],
          example: {
            kind: 'worked',
            text: 'Joost wil de epic “Aansluiten in weken, niet in maanden” in features knippen. Hij maakt er drie van: Capaciteitscheck op adres, Aanvraagstatus volgen en Koppeling met werkbeheer. Elke feature past in één PI.\n\nAhmed knipt de Capaciteitscheck in stories. Twee ervan: Aanvrager ziet capaciteit bij het eigen adres en Aanvrager krijgt een melding bij congestie. Een story is klaar binnen één iteratie.\n\nWachttijd: het idee komt binnen in maand 0. Via de trein start het werk bij de volgende PI Planning, in maand 2. Via een project is dat maand 13: 13 − 2 = 11 maanden minder wachten.',
          },
          pictures: [
            {
              id: 'pm.scaled.backlog.routes',
              alt: 'Tijdlijn van twee wegen van idee naar werk: met de trein na ongeveer twee maanden, met een project na dertien maanden.',
            },
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'consultant',
          title: 'Wat jij als consultant zoekt',
          teach: [
            'Wat betekent dit voor jou als Lean-consultant? Je kijkt naar de waardestroom van idee tot gebruik en zoekt de wachttijd. Vaak zit die niet bij de teams, maar in het beslissen en financieren.\n\nEen scherpe vraag aan een directie: “Hoe lang duurt het van een goed idee tot er mensen aan werken, en waar zit die tijd?” Het antwoord is vaak in maanden, en dat verbaast ze zelf ook.',
          ],
          why: [
            'De wachttijd zit meestal niet in het bouwen, maar in het wachten op besluiten en geld. Wie alleen naar de teams kijkt, zoekt op de verkeerde plek.',
          ],
          simpler: [
            'Denk aan de wachtkamer van de spoedeisende hulp: de behandeling zelf is kort, maar de patiënt wacht lang op de balie en de doorverwijzing. Wie de tijd wil verkorten, kijkt naar de wachtkamer.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort van een afdelingshoofd: “Ik heb een goed idee, maar ik kan pas in het najaar budget aanvragen. Dus wacht ik maar.”',
      recall: [
        {
          q: 'Wie ordent in een SAFe-trein de ART Backlog, de lijst met features voor de hele trein?',
          options: [
            'De Epic Owner',
            'De Product Owners samen',
            'Product Management',
            'De Business Owners',
          ],
          answer: 'Product Management',
          why: 'Product Management beheert en ordent de ART Backlog. De Product Owners ordenen de stories in de backlog van hun eigen team.',
        },
        {
          q: 'Een netbeheerder deelt het werk aan zijn aanvraagportaal op in epics, features, stories en taken. Welke van deze vier is een feature?',
          options: [
            'Aansluiten in weken, niet in maanden (een jaar werk)',
            'De koppeling met het netmodel testen (twee uur werk)',
            'Aanvrager ziet capaciteit bij het eigen adres (drie dagen werk)',
            'Capaciteitscheck op het eigen adres (zes weken werk)',
          ],
          answer: 'Capaciteitscheck op het eigen adres (zes weken werk)',
          why: 'Een story is werk voor één team binnen een iteratie van twee weken. Een feature is groter, maar kan in één PI (8 tot 12 weken) klaar zijn. Een epic loopt over meerdere PI’s en een taak duurt uren.',
        },
        {
          q: 'Wat verandert er aan de wachttijd van een idee als het naar een trein met vast budget gaat in plaats van naar een eigen project?',
          options: [
            'Jaarronde en nieuw team vallen weg; het wacht op de volgende PI Planning',
            'Het idee wordt sneller goedgekeurd, maar het team moet nog worden samengesteld',
            'Het idee hoeft niet meer beoordeeld te worden, want de trein neemt ideeën toch aan',
            'Het idee wacht even lang, want het budget heet nu gewoon anders',
          ],
          answer: 'Jaarronde en nieuw team vallen weg; het wacht op de volgende PI Planning',
          why: 'De trein heeft vaste teams en een vast budget, dus het wachten op de jaarronde en op een nieuw team vervalt. De keuze welk werk eerst komt, blijft: Product Management ordent de ART Backlog.',
        },
        {
          q: 'Een idee komt in maand 0 binnen. Bij projectfinanciering begint het werk in maand 15, via de trein in maand 3. Hoeveel maanden scheelt dat?',
          options: [
            '15',
            '3',
            '5',
            '12',
          ],
          answer: '12',
          why: '15 − 3 = 12 maanden. Die tijd is wachten op de jaarronde en op een nieuw team, en geen werk aan het idee.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf betaalt elk nieuw idee als een los project (projectfinanciering). Wat hoort daarbij? Kies alle juiste antwoorden.',
          options: [
            'Het werk komt via de ART Backlog naar vaste teams',
            'Voor ieder idee komt er een eigen businesscase',
            'Het budget wordt in de jaarronde toegekend',
            'De trein heeft een vast budget en vaste teams',
            'Het projectteam wordt na afloop opgeheven',
          ],
          answers: [
            'Voor ieder idee komt er een eigen businesscase',
            'Het budget wordt in de jaarronde toegekend',
            'Het projectteam wordt na afloop opgeheven',
          ],
          why: 'Bij een project krijgt elk idee een eigen businesscase, komt het budget uit de jaarronde en wordt het team na afloop opgeheven. Vaste teams en een vast budget horen bij de trein.',
        },
        {
          kind: 'order',
          q: 'Een idee wordt via projectfinanciering opgepakt. Zet de stappen in de goede volgorde.',
          items: [
            'Het idee komt binnen',
            'De jaarronde kent budget toe',
            'Het projectteam wordt samengesteld',
            'Het werk begint',
          ],
          why: 'Pas na de jaarronde is er budget, en pas met budget kan het team worden samengesteld. Daarna begint het werk, en tot dat moment wacht het idee.',
        },
        {
          q: 'Een directie klaagt dat ideeën traag tot werk leiden. Welke vraag helpt jou als Lean-consultant het meest?',
          options: [
            'Hoeveel teams zijn er in de organisatie, en hoe groot zijn die teams?',
            'Hoeveel stories passen er in een iteratie van het team?',
            'Hoe lang duurt het van een goed idee tot er mensen aan werken, en waar zit die tijd?',
            'Hoeveel ideeën komen er per jaar binnen, en hoeveel daarvan worden uitgevoerd?',
          ],
          answer: 'Hoe lang duurt het van een goed idee tot er mensen aan werken, en waar zit die tijd?',
          why: 'De wachttijd van idee tot werk zit vaak in beslissen en financieren, en dat zie je niet aan teamgrootte of het aantal stories. Die vraag wijst direct naar het wachten.',
        },
      ],
      situation: {
        scene: 'Bij Maasveld zegt Ruud Janssen, financieel directeur: “We hebben altijd in jaarrondes gewerkt. Waarom zou ik geld aan een trein geven in plaats van per idee te beslissen?”',
        ask: 'Wat zeg je tegen hem, kort?',
        model: '“Per idee beslissen kost tijd: een idee dat in januari binnenkomt, begint bij ons pas na de jaarronde en na het samenstellen van een team, zo’n dertien maanden later. Een trein heeft vaste teams en een vast budget. Jij houdt de keuze wát er eerst komt, via Product Management en de ART Backlog, en de wachttijd tussen idee en werk gaat naar enkele maanden.”',
        rubric: [
          'Noemt de wachttijd van de jaarronde in maanden',
          'Legt uit dat een vast team en vast budget de wachttijd weghalen',
          'Laat zien dat hij de keuze houdt over wat eerst komt',
        ],
        pushback: {
          lines: [
            '“Dus ik geef een blanco cheque aan een trein? Hoe weet ik dat het geld goed besteed wordt?”',
            '“En als een idee niet in de trein past?”',
          ],
          model: '“Het geld gaat naar een waardestroom met zichtbaar werk: elke twee weken een demo en elke tien weken een plan. Dat zie je beter dan bij een project dat pas aan het eind iets laat zien. Is een idee te groot voor de trein, dan beoordeelt de portfolioleiding het apart als groot initiatief, met een korte businesscase.”',
          rubric: [
            'Laat zien hoe hij het werk blijft volgen: demo en plan',
            'Vergelijkt met een project dat pas aan het eind iets toont',
            'Geeft een route voor ideeën die niet passen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe een groot idee bij de trein terechtkomt: epic, feature, story, en wie wat ordent.',
      terms: [
        {
          term: 'Epic',
          def: 'Een groot initiatief, vaak groter dan één PI; de Epic Owner trekt het van idee tot resultaat.',
        },
        {
          term: 'Feature',
          def: 'Een stuk functionaliteit dat een gebruiker merkt en dat binnen één PI klaar kan zijn; Product Management ordent ze.',
        },
        {
          term: 'Story',
          def: 'Een klein stuk werk dat één team in één iteratie afmaakt; de Product Owner ordent ze.',
        },
        {
          term: 'ART Backlog',
          def: 'De geordende lijst met features voor de hele trein. Vroeger program backlog.',
        },
        {
          term: 'Waardestroom',
          def: 'De reeks stappen die waarde bij een klant brengt, hier van aanvraag tot aansluiting; de trein is gefinancierd, niet het project.',
        },
        {
          term: 'Portfolio',
          def: 'Alle ontwikkelinvesteringen van een organisatie samen; de portfolioleiding beslist over de epics en het geld.',
        },
      ],
    },
    {
      id: 'pm.scaled.wsjf',
      gist: 'WSJF rangschikt werk op kosten van uitstel gedeeld door grootte, zodat klein werk met dezelfde kosten van uitstel voorgaat; uitgegeven geld telt niet mee.',
      title: 'Wat eerst? Kosten van uitstel en WSJF',
      pre: [
        {
          q: 'Twee features leveren elk 10.000 euro per week op zodra ze af zijn. De ene kost 2 weken werk, de andere 8 weken. Welke bouw je eerst als je de gemiste opbrengst zo klein mogelijk wilt houden?',
          options: [
            'Die van 8 weken, want die is groter',
            'Die van 2 weken, want die levert eerder op',
            'Beide tegelijk, zodat niemand lang wacht',
            'Het maakt niet uit, de opbrengst is gelijk',
          ],
          answer: 'Die van 2 weken, want die levert eerder op',
          why: 'Eerst de korte: die levert na 2 weken al op en de lange is maar 2 weken later af. Andersom wacht de korte 8 weken: 20.000 euro gemist tegenover 80.000. Dat is het idee van Shortest Job First.',
        },
      ],
      parts: [
        {
          id: 'delay',
          title: 'Kosten van uitstel',
          teach: [
            'De kosten van uitstel (Cost of Delay) zijn wat het kost om iets later te hebben, per week. Bij Maasveld belt een aanvrager gemiddeld één keer extra als de status van de aanvraag niet te zien is. Bij 600 aanvragers per week en ongeveer 5 euro per telefoontje kost elke week zonder “Aanvraagstatus volgen” 600 × 5 = 3.000 euro.\n\nOok zonder exact bedrag vraag je: wat kost het als dit drie maanden later komt, en wie merkt dat?',
          ],
          why: [
            'Wachten kost elke week iets, ook als niemand het in euro’s uitrekent. Door het per week te zien, wordt zichtbaar dat uitstel geen gratis keuze is.',
          ],
          simpler: [
            'Denk aan het ijs op het terras: elke minuut in de zon smelt er wat weg, ook als niemand het meet. Hoe langer het blijft staan, hoe meer er verloren gaat.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'rank',
          title: 'WSJF: kosten gedeeld door grootte',
          teach: [
            'WSJF, Weighted Shortest Job First, zet de kosten van uitstel af tegen de duur van het werk: kosten van uitstel gedeeld door grootte. Bij gelijke kosten van uitstel gaat het kleinste werk voor. Bij gelijke grootte gaat het werk met de hoogste kosten van uitstel voor.\n\nZo kom je op een rangorde van de features in de ART Backlog. Product Management gebruikt die om de volgorde te onderbouwen.',
          ],
          why: [
            'Klein werk is snel klaar en laat het grote werk maar kort wachten. Bij gelijke kosten van uitstel blijven de totale wachtkosten daardoor het laagst als het kleinste werk voorgaat.',
          ],
          simpler: [
            'Denk aan de wasserette: de kleine lading is snel schoon en kan meteen worden gedraaid, zodat de grote lading maar kort langer wacht. Zo ligt er in totaal het kortst vuile was.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'score',
          title: 'De drie scores',
          teach: [
            'Een bedrag per week heb je vaak niet. SAFe schat de kosten van uitstel daarom relatief, als de som van drie scores. Waarde: wat het een gebruiker en het bedrijf oplevert. Tijdkritiek: verliest het waarde als je wacht, of is er een vaste datum? Risico of kans: haalt het een risico weg, of maakt het later werk mogelijk?\n\nDe noemer is de grootte van het werk, ook als score.',
          ],
          why: [
            'Waarde, tijdkritiek en risico zijn verschillende redenen waarom wachten geld kost. Door ze op te tellen mist geen reden in de som en telt geen reden dubbel.',
          ],
          simpler: [
            'Denk aan de dakreparatie: het lek zelf, de vochtschade die elke week groeit en het risico dat het hout gaat rotten. Samen vormen ze de rekening van uitstel.',
          ],
          ask: [
            'r3',
            'r0',
          ],
        },
        {
          id: 'scale',
          title: 'Relatief scoren, kolom voor kolom',
          teach: [
            'SAFe gebruikt voor de scores vaak een reeks als 1, 2, 3, 5, 8, 13, 20. Je scoort één kolom tegelijk, samen met Product Management, de Business Owners en de architect, en het kleinste item in elke kolom krijgt een 1. Vergelijk dus eerst: welke feature is de kleinste, welke het minst kritiek?\n\nDaarna tel je op en deel je. Zo heeft niemand een eigen schaal en vergelijk je alleen met elkaar.',
          ],
          why: [
            'Een geschatte score is alleen bruikbaar naast andere scores. Met het kleinste item als maat en één kolom tegelijk werkt iedereen op dezelfde schaal en praat niemand langs elkaar heen.',
          ],
          simpler: [
            'Denk aan het meten van de heuvels op de wandelkaart: je neemt de laagste heuvel als maat en zegt van de rest hoeveel hoger ze zijn. Zo gebruikt iedereen dezelfde maat.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'sunk',
          title: 'Uitgegeven geld telt niet',
          teach: [
            'Uitgegeven geld telt niet mee. Bij Stationsdata is al 400.000 euro uitgegeven aan een platformuitbreiding. Dat zijn verzonken kosten: het komt niet terug, wat je ook kiest. Het mag het besluit niet sturen. Alleen de vraag wat het werk nu per week oplevert, telt.\n\nGebruik WSJF als gespreksmiddel, niet als orakel: het zet “wat kost wachten?” op tafel.',
          ],
          why: [
            'Uitgegeven geld komt niet terug, wat je ook kiest, dus het kan het verschil tussen twee keuzes niet maken. Wat telt is wat het werk vanaf nu per week oplevert.',
          ],
          simpler: [
            'Denk aan het concert waarvoor je kaartjes kocht: de kaartjes zijn betaald, maar de band is slecht. Blijven zitten maakt het geld niet terug. Kijk wat de rest van de avond je kan opleveren.',
          ],
          example: {
            kind: 'worked',
            text: 'Joost scoort vier features, met scores uit 1, 2, 3, 5, 8, 13, 20. De kosten van uitstel zijn waarde + tijdkritiek + risico of kans.\n\nRapportage toezichthouder, verplicht vanaf een vaste datum: waarde 3, tijdkritiek 13, risico of kans 5. Kosten van uitstel 21, grootte 1. WSJF = 21 / 1 = 21.\n\nAanvraagstatus volgen: waarde 8, tijdkritiek 2, risico of kans 1. Kosten van uitstel 11, grootte 2. WSJF = 11 / 2 = 5,5.\n\nDan de twee grotere features, met weer WSJF = kosten van uitstel / grootte.\n\nCapaciteitscheck op adres: waarde 13, tijdkritiek 3, risico of kans 2. Kosten van uitstel 18, grootte 8. WSJF = 18 / 8 = 2,3.\n\nStationsdata in het platform: waarde 1, tijdkritiek 1, risico of kans 13. Kosten van uitstel 15, grootte 13. WSJF = 15 / 13 = 1,2.\n\nVolgorde: Rapportage toezichthouder, Aanvraagstatus volgen, Capaciteitscheck op adres, Stationsdata in het platform. De feature met de meeste waarde staat derde, omdat die groot is.',
            split: 'Dan de twee',
          },
          pictures: [
            {
              id: 'pm.scaled.wsjf.scores',
              alt: 'Tabel met vier features, hun kosten van uitstel, grootte en WSJF, gerangschikt van hoog naar laag.',
            },
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort van een Business Owner: “Mijn feature levert het meeste op, dus die moet toch als eerste?”',
      recall: [
        {
          q: 'Een feature heeft waarde 8, tijdkritiek 13 en risico of kans 3, en grootte 3. Wat is de WSJF?',
          options: [
            '8',
            '24',
            '22',
            '0,13',
          ],
          answer: '8',
          why: 'Kosten van uitstel: 8 + 13 + 3 = 24. WSJF = 24 / 3 = 8.',
        },
        {
          q: 'Feature A heeft kosten van uitstel 20 en grootte 5. Feature B heeft kosten van uitstel 18 en grootte 3. Welke gaat volgens WSJF voor?',
          options: [
            'A, want de kosten van uitstel zijn hoger',
            'B, want 18 / 3 = 6 is hoger dan 20 / 5 = 4',
            'A, want grootte 5 betekent meer werk en dus meer waarde',
            'Ze gaan gelijk op, want het verschil is klein',
          ],
          answer: 'B, want 18 / 3 = 6 is hoger dan 20 / 5 = 4',
          why: 'WSJF deelt de kosten van uitstel door de grootte: 18 / 3 = 6 tegen 20 / 5 = 4. Alleen naar de kosten van uitstel kijken geeft A, maar B levert per week werk meer op.',
        },
        {
          q: 'Er is al 400.000 euro uitgegeven aan een uitbreiding van het platform. Die feature heeft WSJF 1,2, een andere feature heeft 3,0. Wat doe je bij het kiezen met het uitgegeven bedrag?',
          options: [
            'Het telt mee, zodat de investering niet verloren is',
            'Het weegt mee als extra waarde, want het is al betaald',
            'Het geeft de uitbreiding extra tijdkritiek in de score',
            'Het telt niet mee; je kiest de feature met de hogere WSJF',
          ],
          answer: 'Het telt niet mee; je kiest de feature met de hogere WSJF',
          why: 'Verzonken kosten komen niet terug, wat je ook kiest. Alleen wat het werk nu per week oplevert, telt. Geld willen redden dat al weg is, heet ook de Concorde-drogreden: aan dat vliegtuig bleef men betalen omdat er al zoveel in zat.',
        },
        {
          q: 'Welke feature krijgt de hoogste score voor tijdkritiek?',
          options: [
            'Die met een verplichte rapportage over twaalf weken',
            'Die met de meeste waarde voor de aanvrager',
            'Die met de meeste ontwikkelcapaciteit nodig',
            'Die die het grootste risico in het net wegneemt',
          ],
          answer: 'Die met een verplichte rapportage over twaalf weken',
          why: 'Tijdkritiek gaat over wachten: verliest het waarde of is er een vaste datum? Waarde, grootte en risico zijn de andere kolommen van de score.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over de kosten van uitstel kloppen? Kies alle juiste antwoorden.',
          options: [
            'Het is het bedrag dat al aan de feature is uitgegeven',
            'Het is wat het per week kost om iets later te hebben',
            'Het is de tijd die het team nodig heeft om de feature te bouwen',
            'Je kunt het inschatten door te vragen wat wachten kost en wie dat merkt',
            'Het is de waarde van de feature gedeeld door de grootte',
          ],
          answers: [
            'Het is wat het per week kost om iets later te hebben',
            'Je kunt het inschatten door te vragen wat wachten kost en wie dat merkt',
          ],
          why: 'De kosten van uitstel zijn wat wachten per week kost, en ook zonder exact bedrag schat je ze met de vraag wat wachten kost en wie dat merkt. Uitgegeven geld, bouwtijd en waarde gedeeld door grootte zijn andere dingen.',
        },
        {
          kind: 'order',
          q: 'Bij WSJF geeft het team features relatieve cijfers, één kolom tegelijk, bijvoorbeeld de kolom waarde. Zet de stappen voor zo’n kolom in de goede volgorde.',
          items: [
            'In de kolom bepalen welk item het kleinst is',
            'Dat kleinste item een 1 geven',
            'De andere items in de kolom ertegen scoren',
            'De kosten van uitstel optellen en delen door de grootte',
          ],
          why: 'Je hebt eerst een maat nodig, het kleinste item met een 1. Pas dan kun je de rest ertegen scoren, en pas als alle kolommen er zijn, tel je op en deel je.',
        },
      ],
      situation: {
        scene: 'Bij een PI Planning zegt Kees Hoekstra, Business Owner: “Mijn feature, de Capaciteitscheck op adres, levert het meeste op voor klanten. Die moet toch als eerste?” Joost heeft net de WSJF gerekend: de Capaciteitscheck staat derde.',
        ask: 'Wat zeg je tegen Kees, in twee zinnen?',
        model: '“De Capaciteitscheck heeft de meeste waarde, maar hij is ook acht keer zo groot als de kleinste feature. Eerst de twee kleinere features met een datum of snel resultaat, dan komt jouw feature met de meeste waarde. Wil je dat anders, dan zetten we samen de scores op tafel: welke waarde of tijdkritiek zie ik over het hoofd?”',
        rubric: [
          'Legt uit dat grootte meetelt, niet alleen waarde',
          'Geeft hem een open route: de scores samen bekijken',
          'Blijft bij de cijfers en maakt er geen kwestie van macht van',
        ],
        pushback: {
          lines: [
            '“Cijfers? Die verzin je zelf. Ik weet beter wat de klant nodig heeft.”',
            '“Mijn feature heeft een vaste datum. Geef hem dus een 20 voor tijdkritiek.”',
          ],
          model: '“De scores zijn schattingen, daarom doen we ze samen en één kolom tegelijk. Jij kent de klant: laat zien welke waarde ik mis. Een vaste datum telt, maar de datum moet echt zijn: staat hij in een besluit of afspraak? Dan krijgt hij een hoge score in die kolom.”',
          rubric: [
            'Erkent dat scores schattingen zijn en daarom samen gedaan worden',
            'Vraagt om bewijs voor de datum',
            'Houdt zijn kennis van de klant erbij',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat de kosten van uitstel zijn en hoe WSJF daarmee een volgorde van features maakt.',
      terms: [
        {
          term: 'Kosten van uitstel',
          def: 'Cost of Delay: wat het kost om iets later te hebben, per tijdseenheid. In SAFe geschat als waarde + tijdkritiek + risico of kans.',
        },
        {
          term: 'WSJF',
          def: 'Weighted Shortest Job First: kosten van uitstel gedeeld door grootte; de hoogste score gaat eerst.',
        },
        {
          term: 'Tijdkritiek',
          def: 'Verliest een feature waarde als je wacht, of is er een vaste datum? Eén van de drie scores van de kosten van uitstel.',
        },
        {
          term: 'Verzonken kosten',
          def: 'Geld dat al is uitgegeven en niet terugkomt; het telt niet mee bij de vraag wat nu het meeste oplevert.',
        },
      ],
    },
    {
      id: 'pm.scaled.epics',
      gist: 'Een epic toets je klein met een MVP en een meetbare hypothese; het resultaat bepaalt of je doorgaat, bijstuurt of stopt.',
      title: 'Een groot idee klein toetsen',
      pre: [
        {
          q: 'Maasveld wil een capaciteitscheck uitrollen over het hele net, geschatte kosten 1,2 miljoen euro. Niemand weet of aanvragers hem gebruiken. Wat is de verstandigste eerste stap?',
          options: [
            'Het geheel in één keer bouwen, dan krijg je de beste prijs',
            'Wachten tot de capaciteitscheck goedkoper en bewezen is',
            'Eerst één netgebied, met een meting die beslist',
            'Een haalbaarheidsstudie van een jaar voor het hele portfolio',
          ],
          answer: 'Eerst één netgebied, met een meting die beslist',
          why: 'Dat is een minimum viable product: de kleinste versie waarmee je leert of het idee klopt, voordat je het hele bedrag uitgeeft.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Business en enabler epics',
          teach: [
            'Een epic is een groot initiatief, groter dan een feature. Er zijn twee soorten. Een business epic levert direct waarde aan de klant, zoals “Aansluiten in weken, niet in maanden”. Een enabler epic legt de technische basis waarop latere features kunnen landen, zoals “Eén datalaag voor het net”, het platform voor de stationsdata.\n\nSAFe noemt die basis de architectural runway. Zonder die datalaag blijft de capaciteitscheck gissen.',
          ],
          why: [
            'Wat de klant merkt, bouw je pas goed als de technische basis ligt. Een enabler epic legt die basis eerst, zodat de business epic er daarna op kan landen.',
          ],
          simpler: [
            'Denk aan het aanleggen van de tramlijn: het spoor en de bovenleiding moeten liggen voordat de tram met reizigers kan rijden. Het leggen van de rails levert de reiziger nog niets, maar zonder rails rijdt niets.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'case',
          title: 'Business case en hypothese',
          teach: [
            'Elke epic krijgt een Lean business case: kort, vaak één A4. Het probleem, de hypothese, wat het kost en hoe je meet of het werkt. Een eenvoudige vorm voor de hypothese: “Wij geloven dat [dit initiatief] leidt tot [dit resultaat]. We weten dat het klopt als we [deze meting] zien.”\n\nBij Maasveld: “Wij geloven dat een automatische capaciteitscheck 60% van de aanvragen van kleinverbruikers in netgebied Zuid zonder handmatige controle afhandelt. We weten dat het klopt als we dat na drie maanden zien.”',
          ],
          why: [
            'Een korte business case dwingt je het probleem, de verwachting en de meting op te schrijven voordat het geld op is. Zo kan achteraf iedereen zien of de verwachting klopte.',
          ],
          simpler: [
            'Denk aan de schets op de achterkant van de envelop voordat je de schuur bouwt: wat zet je erin, wat kost het, en hoe merk je dat het werkt? Kort genoeg om te lezen, concreet genoeg om te toetsen.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'mvp',
          title: 'MVP en dan beslissen',
          teach: [
            'Het MVP, minimum viable product, is de kleinste versie waarmee je de hypothese toetst. Hier: de capaciteitscheck voor één netgebied, drie maanden. Het idee komt uit Lean Startup (Eric Ries, 2011).\n\nNa het MVP besluit de portfolioleiding op het getal: persevere of pivot, of stoppen. Persevere: doorgaan, de meting steunt de hypothese. Pivot: bijsturen, bijvoorbeeld een andere aanpak of een ander meetpunt. Of stoppen. Anders dan bij een klassiek project is stoppen na een eerlijke meting geen falen, maar geld dat niet verder wordt uitgegeven.',
          ],
          why: [
            'Een klein experiment laat sneller zien of het idee klopt dan een volledige bouw. Het getal na afloop is een feit waarmee de portfolioleiding kan beslissen, in plaats van een mening.',
          ],
          simpler: [
            'Denk aan het testen van het nieuwe wetsuit-model in het zwembad voordat de hele collectie wordt gemaakt. Past het, dan ga je door; knelt het, dan pas je het patroon aan; en lukt het niet, dan stop je.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'kanban',
          title: 'De Portfolio Kanban en limieten',
          teach: [
            'Epics lopen ongeveer zo door een Portfolio Kanban: Funnel (ideeën), Reviewing (eerste blik), Analyzing (uitzoeken en business case), Ready (goedgekeurd, wacht op ruimte; sommige versies zeggen Portfolio Backlog), Implementing en Done. Implementing bestaat uit twee stappen: MVP en Persevere. Op Reviewing, Analyzing en Ready staat een WIP-limiet, zodat het portfolio niet meer analyseert dan het kan uitvoeren.\n\nEen epic die langs de limiet wil, moet wachten tot er ruimte komt. Dat dwingt tot kiezen. Een epic die het MVP niet doorstaat, gaat ook naar Done.',
          ],
          why: [
            'Wie meer begint dan afgemaakt kan worden, laat alles langer liggen. Een limiet op het aantal epics dat tegelijk wordt uitgezocht, dwingt tot kiezen en houdt de doorstroming op gang.',
          ],
          simpler: [
            'Denk aan de zwembadbaan: laat je te veel zwemmers tegelijk toe, dan botsen ze en komt niemand vooruit. Het maximum per baan houdt iedereen in beweging.',
          ],
          pictures: [
            {
              id: 'pm.scaled.epics.kanban',
              alt: 'Stroom van de Portfolio Kanban van Funnel via Reviewing, Analyzing en Ready naar Implementing met MVP en Persevere, en Done.',
            },
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'scores',
          title: 'Wat een WSJF-getal zegt',
          teach: [
            'Epics rangschik je ook met WSJF, maar let op wat het getal zegt. De scores zijn rangordes: of een 8 echt vier keer zoveel is als een 2, weet niemand, en toch tel je ze op en deel je ze. Een verschil van 0,5 tussen twee epics is dan geen verschil.\n\nAlternatief: kosten van uitstel in euro’s per week, gedeeld door de duur. Zo houd je een sessie zinvol: gebruik het getal om het gesprek te openen, niet om het te sluiten.',
          ],
          why: [
            'Een score uit een rangorde zegt wat boven en onder staat, niet hoeveel. Een klein verschil kan dus ruis zijn, en euro’s per week maken de keuze echt vergelijkbaar.',
          ],
          simpler: [
            'Denk aan de einduitslag van de hardloopwedstrijd: de lopers op opeenvolgende plekken kunnen vrijwel gelijk eindigen. De plek vertelt niets over het verschil in seconden.',
          ],
          example: {
            kind: 'faded',
            text: 'Het MVP van de capaciteitscheck draaide drie maanden in netgebied Zuid. De hypothese was 60% van de aanvragen van kleinverbruikers zonder handmatige controle. Gemeten: 45%.\n\nDe aanvragen die nog door een planner moesten, lagen bijna allemaal in gebieden met netcongestie, waar het antwoord geen “ja” of “nee” is maar “wachtrij”. Wouter, de Epic Owner, vraagt de portfolioleiding: “Uitrollen naar alle gebieden voor 1,2 miljoen, of stoppen?”',
            ask: 'Wat adviseer je de portfolioleiding?',
            reveal: 'Noch uitrollen noch stoppen: pivot. 45% tegenover 60% steunt de hypothese niet, maar de oorzaak is bekend en klein: de check kan de congestiegevallen niet beantwoorden. Laat het MVP in netgebied Zuid nog drie maanden draaien met een antwoord voor de wachtrij, en meet opnieuw tegen dezelfde 60%. Dat kost een fractie van 1,2 miljoen. Haalt de meting het nog niet, dan stop je met een duidelijke reden. Rol pas uit als het getal klopt.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in een portfolio-overleg: “Het heet nu een epic, maar het is nog steeds ons oude project met een nieuw label.”',
      recall: [
        {
          q: 'Voor een epic was de hypothese dat 60% van de aanvragers de stand van hun aanvraag zelf online bekijkt. De eerste, kleinste versie (MVP) haalt 62%. Wat is het beste advies van de Epic Owner aan de portfolioleiding?',
          options: [
            'Nog een MVP draaien, tot het getal veel hoger ligt dan de hypothese',
            'Stoppen, want het getal ligt dicht bij de hypothese',
            'Doorgaan (persevere): de meting steunt de hypothese',
            'De hypothese verhogen naar 62%, zodat het MVP slaagt',
          ],
          answer: 'Doorgaan (persevere): de meting steunt de hypothese',
          why: 'Het getal haalt de hypothese, dus persevere. Nog een MVP kost tijd zonder dat de beslissing verandert. De hypothese achteraf verhogen is sturen op het getal in plaats van op het werk.',
        },
        {
          q: 'Er staan negen epics in Analyzing, terwijl het portfolio er per jaar maar drie kan uitvoeren. Welke maatregel helpt het best?',
          options: [
            'Meer analisten aannemen zodat de negen sneller klaar zijn',
            'De epics in Funnel laten staan tot de jaarronde',
            'Een tweede Portfolio Kanban inrichten voor de kleine epics',
            'Een WIP-limiet op Analyzing; nieuw pas als er ruimte is',
          ],
          answer: 'Een WIP-limiet op Analyzing; nieuw pas als er ruimte is',
          why: 'De limiet voorkomt dat het portfolio meer analyseert dan het kan uitvoeren. Meer analisten verplaatst het probleem, en wachten tot een jaarronde brengt de oude wachttijd terug.',
        },
        {
          q: 'Een netbeheerder wil op zijn aanvraagportaal een capaciteitscheck. Die gebruikt data uit de stations, maar die komt onbetrouwbaar binnen. Welke epic moet dan eerst door de Portfolio Kanban?',
          options: [
            'De business epic “Aansluiten in weken”, om de klant snel iets te laten zien',
            'De enabler epic “Eén datalaag voor het net”, die de basis legt',
            'De business epic, met de datalaag als feature daarbinnen',
            'Beide tegelijk, zodat de teams niet op elkaar wachten',
          ],
          answer: 'De enabler epic “Eén datalaag voor het net”, die de basis legt',
          why: 'Zonder betrouwbare data blijft de capaciteitscheck gissen. De enabler legt de technische basis waarop de business epic kan landen. Parallel starten brengt het wachten juist terug.',
        },
        {
          q: 'Na een WSJF-sessie scoort epic X 5,5 en epic Y 5,0. Een Business Owner wil X meteen kiezen. Wat is het verstandigst?',
          options: [
            'Het als gelijkspel zien en in euro’s per week doorrekenen',
            'X kiezen, want een hogere score is een hogere prioriteit',
            'De Business Owner laten kiezen, want het is de epic van de Business Owner',
            'De scores opnieuw invullen tot het verschil groter wordt',
          ],
          answer: 'Het als gelijkspel zien en in euro’s per week doorrekenen',
          why: 'De scores zijn rangordes, geen echte getallen: 0,5 verschil is ruis. Kosten van uitstel in euro’s per week maken de keuze echt vergelijkbaar. De Business Owner laten kiezen haalt de onderbouwing weg die de sessie juist moest geven.',
        },
        {
          kind: 'all',
          q: 'Wat hoort in de Lean business case van een epic? Kies alle juiste antwoorden.',
          options: [
            'Een gedetailleerd ontwerp van de epic',
            'Het probleem dat de epic oplost',
            'De namen van de teamleden die aan de epic werken',
            'De hypothese en hoe je meet of die klopt',
            'Wat het initiatief ongeveer kost',
          ],
          answers: [
            'Het probleem dat de epic oplost',
            'De hypothese en hoe je meet of die klopt',
            'Wat het initiatief ongeveer kost',
          ],
          why: 'De business case is kort: het probleem, de hypothese met de meting en wat het kost. Een gedetailleerd ontwerp of de namen van de teamleden horen er niet in.',
        },
        {
          kind: 'order',
          q: 'Grote initiatieven (epics) gaan in SAFe over een eigen bord, de Portfolio Kanban. Zet deze vakken van dat bord in de goede volgorde.',
          items: [
            'Funnel',
            'Reviewing',
            'Analyzing',
            'Implementing',
          ],
          why: 'Ideeën komen binnen in de Funnel, krijgen een eerste blik in Reviewing en worden uitgezocht in Analyzing. Pas daarna kan de epic worden uitgevoerd in Implementing.',
        },
      ],
      situation: {
        scene: 'Wouter Smit, Epic Owner bij Maasveld, laat een business case voor een nieuwe epic van 40 pagina’s zien. Het MVP is “fase 1 van 3”, met vaste fase 2 en 3. Hij vraagt: “Wat vind je ervan?”',
        ask: 'Wat zeg je tegen Wouter?',
        model: '“Dit is een project met een nieuw label. Een MVP is geen eerste fase: het is de kleinste versie waarmee je een hypothese toetst. Schrijf één A4: wat geloven we, welke meting beslist, na hoeveel maanden? Fase 2 en 3 bestaan pas als het getal klopt. Welk getal beslist hier?”',
        rubric: [
          'Maakt het verschil tussen MVP en eerste fase duidelijk',
          'Vraagt om één meetbaar getal en een tijdstip',
          'Laat fase 2 en 3 afhangen van het resultaat',
        ],
        pushback: {
          lines: [
            '“Zonder vast plan voor fase 2 en 3 geeft de directie geen budget.”',
            '“Als we na een MVP stoppen, is het geld weggegooid.”',
          ],
          model: '“Het budget voor het MVP is klein en de directie weet daarna meer dan nu. Een plan voor fase 2 en 3 is dan een schatting van vandaag. Stoppen na een meting is geen weggegooid geld: het voorkomt dat je de rest uitgeeft aan iets dat niet werkt.”',
          rubric: [
            'Maakt het MVP-budget klein en de keuze later beter onderbouwd',
            'Noemt het plan voor fase 2 en 3 een schatting',
            'Herdefinieert stoppen als geld dat niet verder wordt uitgegeven',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een groot idee als epic klein toetst en op welk moment je besluit door te gaan, bij te sturen of te stoppen.',
      terms: [
        {
          term: 'Enabler epic',
          def: 'Een epic die de technische basis legt waarop latere features kunnen landen; SAFe noemt die basis de architectural runway.',
        },
        {
          term: 'Lean business case',
          def: 'Een korte onderbouwing, vaak één A4: probleem, hypothese, kosten en meting.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product: de kleinste versie waarmee je de hypothese van een epic toetst.',
        },
        {
          term: 'Persevere of pivot',
          def: 'Na het MVP: doorgaan (persevere) of bijsturen (pivot); anders stoppen. Het besluit volgt op het getal.',
        },
        {
          term: 'Portfolio Kanban',
          def: 'Bord met de stappen van een epic: Funnel, Reviewing, Analyzing, Ready, Implementing (MVP en Persevere) en Done, met WIP-limieten.',
        },
      ],
    },
    {
      id: 'pm.scaled.budgets',
      gist: 'Een Lean budget financiert een waardestroom, geen projecten; vier spelregels begrenzen het, en een te lage drempel maakt er een jaarronde van.',
      title: 'Geld per waardestroom: Lean budgets en spelregels',
      pre: [
        {
          q: 'Een SAFe-trein krijgt een vast budget voor een halfjaar. Een directielid vraagt wat voorkomt dat dit geld aan van alles wordt uitgegeven. Wat is het beste antwoord van een portfolio-adviseur?',
          options: [
            'Niets: dat risico neem je bewust met een vast budget',
            'Vooraf de taken voor het hele halfjaar vastleggen',
            'Spelregels, zoals een drempel voor grote initiatieven',
            'Het budget wekelijks laten goedkeuren door de afdeling finance',
          ],
          answer: 'Spelregels, zoals een drempel voor grote initiatieven',
          why: 'SAFe noemt die spelregels guardrails: ze geven teams ruimte binnen grenzen, zonder voor elk besluit een stuurgroep.',
        },
      ],
      parts: [
        {
          id: 'lpm',
          title: 'Geld volgt de waardestroom',
          teach: [
            'Lean Portfolio Management (LPM) is het geheel van afspraken waarmee de top bepaalt waar het geld heen gaat, hoe het werk wordt bijgestuurd en hoe toezicht werkt, zonder voor elk idee een project. SAFe onderscheidt strategie en financiering, het dagelijks bijsturen van het werk, en toezicht (governance).\n\nHet geld volgt de waardestroom. De operationele waardestroom is hoe Maasveld aan klanten levert, van aanvraag tot aansluiting. De ontwikkelwaardestroom is de trein die daarvoor de software bouwt. SAFe financiert die laatste.',
          ],
          why: [
            'Zonder gezamenlijke afspraken beslist elke afdeling zelf over geld en projecten. LPM legt strategie, bijsturen en toezicht bij elkaar, zodat het geld de waardestroom volgt in plaats van de afdeling.',
          ],
          simpler: [
            'Denk aan het waterschap: het geld volgt de rivier die beschermd moet worden, niet de afdeling die er het kantoor heeft. Strategie, onderhoud en toezicht horen bij dezelfde rivier.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'budget',
          title: 'Het Lean budget zelf',
          teach: [
            'Een Lean budget geeft de trein een vast bedrag per periode. Digitaal Net: 68 mensen, ongeveer 110.000 euro per persoon per jaar, dat is rond 7,5 miljoen per jaar en ongeveer 3,7 miljoen per halfjaar. Het wordt op vaste momenten bijgesteld.\n\nBij participatory budgeting verdelen belanghebbenden samen het totaal over de waardestromen: de Business Owners, ICT en finance in één gesprek, in plaats van dat elke afdeling apart bij de financieel directeur lobbyt.',
          ],
          why: [
            'Een vast bedrag per periode haalt het wachten op een jaarronde weg, en het samen verdelen voorkomt dat afdelingen elk voor zich geld binnenhalen. Bijstellen op vaste momenten houdt het budget bij de werkelijkheid.',
          ],
          simpler: [
            'Denk aan de kampkas van de scoutinggroep: de kas bevat vooraf het afgesproken bedrag, de patrouilles verdelen het samen aan het kampvuur, en na het kamp wordt het bedrag voor volgend jaar bijgesteld.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'rails12',
          title: 'Horizons en betrokkenheid',
          teach: [
            'In SAFe begrenzen vier guardrails het vrije budget. Investeringshorizons: het geld spreiden over werk in verschillende fasen, van verkennen tot uitfaseren. Nieuwe kansen verkennen, opkomende diensten zoals de capaciteitscheck opbouwen, het huidige aansluitproces benutten en oude systemen afbouwen. Zo gaat niet al het geld naar wat er nu al is. Betrokkenheid Business Owners: Marloes, Kees en Anouk zijn elke PI bij PI Planning en de demo’s.\n\nDe andere twee zijn de capaciteitsverdeling en de drempel voor grote initiatieven.',
          ],
          why: [
            'Zonder spreiding over de tijd gaat het geld naar wat nu verdient, tot dat achterhaald raakt. Zonder betrokken Business Owners weet niemand of de bouw nog aansluit op wat het bedrijf wil.',
          ],
          simpler: [
            'Denk aan de visser die niet alle netten op dezelfde plek uitzet: sommige gaan naar de bekende vangplaats, andere naar nieuw water, en de reder komt regelmatig kijken wat het oplevert.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'rails34',
          title: 'Capaciteit en drempel',
          teach: [
            'Capaciteitsverdeling: welk deel van de capaciteit gaat naar welk soort werk. Bij Digitaal Net is dat 55% features, 25% enablers en 20% onderhoud en storingen; een eigen keuze, geen vast getal uit SAFe. Per PI bijgesteld, zodat het werk aan de datalaag niet ondersneeuwt.\n\nDrempel voor grote initiatieven: bij Maasveld gaat een epic boven 500.000 euro of meer dan twee PI’s met een Lean business case langs de portfolioleiding. Daaronder beslist de trein zelf. De drempel bepaalt of het geld echt bij de trein ligt.',
          ],
          why: [
            'Zonder verdeling verdringt het zichtbare werk het onzichtbare, en raakt de technische basis ondersneeuwd. Een drempel bepaalt wie beslist, dus ligt het geld pas echt bij de trein als de drempel boven het gewone werk ligt.',
          ],
          simpler: [
            'Denk aan de gezinsbegroting met vaste bedragen voor boodschappen, sparen en reparaties, zodat de nieuwe fiets de reparatie van de verwarming niet verdringt. Voor grote aankopen praten alle gezinsleden mee, kleine aankopen gebeuren gewoon.',
          ],
          pictures: [
            {
              id: 'pm.scaled.budgets.guardrails',
              alt: 'Tabel met de vier guardrails, wat elk regelt en een voorbeeld bij Digitaal Net.',
            },
          ],
          ask: [
            'r3',
            'r1',
            'r6',
          ],
        },
        {
          id: 'controller',
          title: 'De controller en de valkuil',
          teach: [
            'De controller heeft eigen vragen: welke ontwikkelkosten mag je activeren op de balans? Bij een netbeheerder met gereguleerde tarieven speelt dat extra mee; bespreek het vroeg met finance. Investeringen in kabels en stations lopen via assetmanagement en vallen buiten dit budget.\n\nDe valkuil: de jaarlijkse projectronde houden en de epics een nieuwe naam geven. Teams merken dat meteen: hun PI-plan staat vast op een budget dat al in november is beslist.',
          ],
          why: [
            'Projectronde en Lean budget verschillen in wanneer het besluit valt. Wie de ronde herdoopt tot epics, laat de wachttijd en het vaste plan intact, en de teams merken dat omdat hun plan al in november vastligt.',
          ],
          simpler: [
            'Denk aan de winkel die het bord uitverkoop ophangt zonder de prijzen te verlagen: klanten zien meteen dat er niets is veranderd. Zo merken teams dat de jaarronde onder nieuwe naam dezelfde jaarronde blijft.',
          ],
          example: {
            kind: 'faded',
            text: 'Ruud Janssen, financieel directeur, geeft Digitaal Net voor 2027 een Lean budget van 7,5 miljoen. Hij stelt als guardrail: elke epic van meer dan 100.000 euro moet langs de jaarronde van oktober, “voor de zekerheid”. De epics van Digitaal Net kosten meestal tussen 300.000 en 900.000 euro.\n\nDe capaciteit is vastgezet op 90% nieuwe features en 10% onderhoud.',
            ask: 'Wat is er mis met deze spelregels, en wat stel je voor?',
            reveal: 'De drempel van 100.000 euro ligt onder bijna elke epic, dus bijna alles gaat langs de jaarronde: projectfinanciering in vermomming, met dezelfde wachttijd. Stel een drempel voor rond de 500.000 euro of meer dan twee PI’s, zodat de trein het gewone werk zelf beslist. De capaciteitsverdeling laat geen ruimte voor enablers, terwijl de datalaag nodig is: kies een verdeling met echte ruimte voor enablers, zoals de 55% features, 25% enablers en 20% onderhoud die Maasveld gebruikt, en bespreek die elke PI. Horizons en de betrokkenheid van de Business Owners ontbreken nog.',
          },
          ask: [
            'r0',
          ],
        },
      ],
      said: 'Wat je hoort van een teamleider: “We hebben nu een Lean budget, maar elk nieuw idee moet nog steeds langs dezelfde commissie als vorig jaar.”',
      recall: [
        {
          kind: 'best',
          q: 'De controller wil terug naar een jaarlijkse projectronde, omdat dan vooraf vaststaat wat Maasveld krijgt. De trein Digitaal Net draait nu twee PI’s op een Lean budget. Wat is de beste reactie van een portfolio-adviseur?',
          options: [
            'Een jaarronde voorstellen voor epics boven het miljoen, daaronder vrij',
            'Teruggaan naar de projectronde, want zekerheid vooraf weegt zwaarder',
            'De controller buiten het gesprek houden tot de resultaten er zijn',
            'Laten zien wat de trein per PI oplevert en vragen wat de controller mist',
          ],
          answer: 'Laten zien wat de trein per PI oplevert en vragen wat de controller mist',
          close: 'Een jaarronde voorstellen voor epics boven het miljoen, daaronder vrij',
          why: 'Eerst de vraag achter de wens: wat mist de controller aan zekerheid? Het compromis kan goed zijn als de drempel hoog genoeg ligt, maar het begint bij het gesprek, niet bij een regel.',
        },
        {
          q: 'In een organisatie met SAFe moet elk groot initiatief (epic) boven 200.000 euro langs de portfolioleiding. De epics van een trein kosten meestal 300.000 tot 700.000 euro. Wat is het gevolg van die drempel?',
          options: [
            'De trein beslist zelf over bijna alle epics, dus de guardrail doet niets',
            'Bijna elke epic gaat weer langs de portfolioleiding, zoals vroeger',
            'De Business Owners krijgen meer invloed op de volgorde van features',
            'De trein krijgt meer budget omdat het toezicht strenger is',
          ],
          answer: 'Bijna elke epic gaat weer langs de portfolioleiding, zoals vroeger',
          why: 'Een drempel onder bijna elke epic zet het besluit weer bij de portfolioleiding, met dezelfde wachttijd als bij projectfinanciering. Te hoog zou het omgekeerde zijn: dan krijgt de trein een vrijbrief.',
        },
        {
          q: 'Een directielid wil de volle 3,7 miljoen van het halfjaar besteden aan het huidige aansluitproces, en nieuwe kansen pas bekijken “als we tijd over hebben”. Welke guardrail ontbreekt?',
          options: [
            'Investeringshorizons: geld van verkennen tot uitfaseren',
            'Capaciteitsverdeling: welk deel naar welk soort werk',
            'Drempel: grote initiatieven langs de portfolioleiding',
            'Betrokkenheid: Business Owners bij planning en demo’s',
          ],
          answer: 'Investeringshorizons: geld van verkennen tot uitfaseren',
          why: 'De horizons bewaken dat er ook geld naar nieuwe kansen gaat, niet alleen naar wat er nu al draait. Wie alleen het bestaande benut, wordt ingehaald. Capaciteitsverdeling gaat over soorten werk in de trein, niet over de keuze tussen nu verdienen en later verdienen.',
        },
        {
          q: 'Drie PI’s lang gaat 85% van de capaciteit van een SAFe-trein naar nieuwe features en 5% naar enablers, het werk aan de technische basis. De data uit de stations komt steeds onbetrouwbaarder binnen. Welke aanpassing lost de oorzaak het best op?',
          options: [
            'Meer capaciteit naar enablers, besproken met de Business Owners',
            'Een extra team toevoegen dat zich op de stationsdata richt',
            'De Business Owners hogere waarden laten geven aan enablers',
            'De drempel voor grote initiatieven verlagen naar 100.000 euro',
          ],
          answer: 'Meer capaciteit naar enablers, besproken met de Business Owners',
          why: 'Het probleem is de verdeling: te weinig capaciteit voor de technische basis. Dat los je in de verdeling op. Een extra team kost geld en lost niet op waarom de verdeling scheef is.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip uit Lean Portfolio Management aan wat het betekent.',
          pairs: [
            [
              'Operationele waardestroom',
              'Hoe Maasveld aan klanten levert, van aanvraag tot aansluiting',
            ],
            [
              'Ontwikkelwaardestroom',
              'De trein die daarvoor de software bouwt',
            ],
            [
              'Lean Portfolio Management',
              'Afspraken over waar het geld heen gaat, hoe het werk wordt bijgestuurd en hoe toezicht werkt',
            ],
          ],
          why: 'De operationele waardestroom is hoe Maasveld levert, de ontwikkelwaardestroom is de trein die de software bouwt, en LPM is het geheel van afspraken over geld, bijsturen en toezicht.',
        },
        {
          q: 'Drie afdelingen dienen aparte verzoeken in voor geld voor dezelfde waardestroom. Welke werkwijze past bij participatory budgeting?',
          options: [
            'Finance verdeelt het geld en meldt het daarna aan de afdelingen',
            'De Business Owners, ICT en finance verdelen samen het totaal over de waardestromen',
            'De afdelingen lobbyen apart bij de financieel directeur voor het eigen deel',
            'De trein beslist zelf hoeveel budget die krijgt',
          ],
          answer: 'De Business Owners, ICT en finance verdelen samen het totaal over de waardestromen',
          why: 'Bij participatory budgeting zitten de belanghebbenden in één gesprek en verdelen ze samen het totaal. Apart lobbyen, alleen finance of de trein zelf laten kiezen is het tegenovergestelde.',
        },
        {
          kind: 'all',
          q: 'Een Lean budget geeft een trein vrijheid binnen spelregels (guardrails). Welke van deze maatregelen zijn zulke spelregels? Kies alle juiste antwoorden.',
          options: [
            'Een jaarlijkse projectronde per idee',
            'Investeringshorizons',
            'Een extra stuurgroep per besluit',
            'Capaciteitsverdeling',
            'Een drempel voor grote initiatieven',
          ],
          answers: [
            'Investeringshorizons',
            'Capaciteitsverdeling',
            'Een drempel voor grote initiatieven',
          ],
          why: 'De guardrails zijn investeringshorizons, capaciteitsverdeling, een drempel en betrokkenheid van de Business Owners. Een projectronde of extra stuurgroepen brengen juist de oude procedure terug.',
        },
      ],
      situation: {
        scene: 'Ruud Janssen, financieel directeur van Maasveld, vraagt je: “Ik snap het Lean budget voor Digitaal Net, maar hoe weet ik dat ik straks niet het overzicht kwijt ben?”',
        ask: 'Wat zeg je tegen hem?',
        model: '“Je verliest geen overzicht, het verschuift. Je beslist niet meer per project, maar over de guardrails: de verdeling over horizons, de capaciteitsverdeling per PI en de drempel voor grote initiatieven. En je ziet elke PI wat de trein oplevert: de demo’s en de predictability. Wat je mist, vragen we in de PI-review.”',
        rubric: [
          'Verplaatst zijn invloed naar de guardrails',
          'Noemt wat hij elke PI te zien krijgt',
          'Biedt een moment om te bespreken wat de controller mist',
        ],
        pushback: {
          lines: [
            '“Dus ik mag geen epic meer tegenhouden die onder die 500.000 valt?”',
            '“En de jaarlijkse begroting dan? Die moet nog steeds bij de raad van commissarissen langs.”',
          ],
          model: '“Je kunt de drempel zelf kiezen en bijstellen, en je ziet wat eronder gebeurt. De jaarlijkse begroting blijft: het totaal voor Digitaal Net is het bedrag dat je de raad voorlegt. Wat verandert, is dat de verdeling daaronder per PI wordt bijgesteld.”',
          rubric: [
            'Laat hem de drempel in eigen hand houden',
            'Houdt de jaarbegroting als totaal overeind',
            'Legt uit wat er per PI wél verandert',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een financieel directeur uit hoe een Lean budget met guardrails werkt en waar hij zijn overzicht houdt.',
      terms: [
        {
          term: 'Lean Portfolio Management',
          def: 'LPM: de afspraken waarmee de top geld, bijsturing en toezicht regelt voor waardestromen in plaats van projecten.',
        },
        {
          term: 'Guardrails',
          def: 'Spelregels bij een Lean budget: investeringshorizons, capaciteitsverdeling, drempel voor grote initiatieven en betrokkenheid van de Business Owners.',
        },
        {
          term: 'Participatory budgeting',
          def: 'Belanghebbenden verdelen samen het totale budget over de waardestromen.',
        },
        {
          term: 'Capaciteitsverdeling',
          def: 'Het deel van de capaciteit van de trein per soort werk, per PI bijgesteld.',
        },
        {
          term: 'Investeringshorizons',
          def: 'Spreiding van het geld over werk in verschillende fasen, van nieuwe kansen verkennen tot oude systemen uitfaseren.',
        },
      ],
    },
    {
      id: 'pm.scaled.stagegate',
      gist: 'Een station verander je na de uitrol niet in twee weken; hardware beslist daarom bij poorten, en de softwaretrein loopt daarbinnen mee.',
      title: 'Poorten voor hardware, sprints voor software',
      pre: [
        {
          q: 'Maasveld laat een leverancier een nieuw type slim middenspanningsstation ontwerpen. Waarom pas je dat ontwerp niet net zo makkelijk elke twee weken aan als een stuk software?',
          options: [
            'Omdat de toezichthouder wijzigingen moet goedkeuren',
            'Omdat leveranciers niet agile willen werken',
            'Wijzigen wordt duurder naarmate het ontwerp verder is',
            'Omdat een station geen gebruikers heeft die feedback geven',
          ],
          answer: 'Wijzigen wordt duurder naarmate het ontwerp verder is',
          why: 'Een tekening aanpassen kost een paar uur; een ontwerp dat al getest of geplaatst is aanpassen kost veel meer. Daarom beslist hardware bij vaste momenten. De toezichthouder speelt mee bij normen, maar is niet de reden dat wijzigen duurder wordt.',
        },
      ],
      parts: [
        {
          id: 'hardware',
          title: 'Waarom hardware anders is',
          teach: [
            'Maasveld Netbeheer laat een leverancier een nieuw type slimme middenspanningsruimte bouwen, kortweg MS-ruimte: een station met schakelinstallatie, transformator en een regelaar die meetwaarden doorgeeft aan het platform van Digitaal Net. Dat is hardware. De leverancier maakt het, en daarna komt het in tientallen wijken te staan.\n\nEen fout in software herstel je in de volgende iteratie. Een fout in zo’n station wordt duurder naarmate je verder bent.',
          ],
          why: [
            'Hardware is fysiek en wordt in serie gemaakt en geplaatst. Een fout die pas na plaatsing opduikt, moet op elke plek worden hersteld, terwijl software met een nieuwe versie klaar is.',
          ],
          simpler: [
            'Denk aan het drukken van de boekoplage: de tikfout in het manuscript herstel je met de toets, maar staat de fout in de gedrukte oplage, dan moet de hele oplage opnieuw. Zo verschilt software van het station.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'cost',
          title: 'Kosten van verandering stijgen',
          teach: [
            'Dat heet de kosten van verandering: ze stijgen bij elke stap. Een tekening aanpassen kost een paar uur. Is het ontwerp al getest, dan moet een deel van de test opnieuw. Staan er stations in de wijk, dan moet een monteur naar elke locatie.\n\nDaarom beslist hardware bij vaste momenten, en wordt er meer vooraf gepland dan je bij software gewend bent.',
          ],
          why: [
            'Elke stap bouwt voort op de vorige: tests, tekeningen en plaatsing. Wijzig je later, dan moet alles wat erop voortbouwde ook opnieuw, en dat werk komt erbovenop.',
          ],
          simpler: [
            'Denk aan het schilderen van de kamer: de verkeerde kleur op de verfkaart kost niets, op de muur kost het verf en uren, en na het inrichten ook nog het schuiven van de meubels. Elke stap erbij maakt het duurder.',
          ],
          example: {
            kind: 'worked',
            text: 'Dezelfde wijziging, een andere plek voor een aansluitklem van de regelaar, op drie momenten. De bedragen zijn verzonnen, ter illustratie.\n\nIn het ontwerp: 8 uur engineering à 100 euro = 800 euro.\nNa de typetest: tekeningen en een deel van de test opnieuw, zo’n 40.000 euro.\nNa de uitrol in 50 stations: een monteur op elke locatie, 50 × 2.400 euro = 120.000 euro.\n\nDat is 120.000 / 800 = 150 keer zo duur. De ontwerpfase duurt 12 weken: 12 / 2 = 6 iteraties, zes kansen om zo’n fout te vinden terwijl het nog 800 euro kost.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'gates',
          title: 'Fases en poorten',
          teach: [
            'Dat patroon heet stage-gate, uitgewerkt door Robert Cooper: fases, met tussen twee fases een poort (gate). Daar kiest het management uit vier besluiten: doorgaan, stoppen, aanhouden of de fase overdoen. Maasveld kent vier fases: ontwerp, typetest, pilot en uitrol in golven, een golf per netgebied.\n\nDe poorten heten ontwerp akkoord, typetest geslaagd en pilot akkoord. Per golf volgt een besluit: golf vrijgegeven. Bij de typetest bewijst de leverancier met één exemplaar van het ontwerp dat het aan de norm voldoet.',
          ],
          why: [
            'Een poort legt het besluit op een vast moment, op grond van wat er ligt. Zo wordt dure hardware pas besteld of uitgerold als het bewijs er is, niet op hoop.',
          ],
          simpler: [
            'Denk aan de keuring van de caravan voor de vakantie: voordat het gezin de berg op rijdt, beslist de keurmeester of de caravan mee mag, nog bijgesteld moet worden of thuisblijft.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'train',
          title: 'Waar trein en poorten raken',
          teach: [
            'De softwaretrein loopt binnen die fases. Digitaal Net bouwt de koppeling met het platform, de software voor de typetest en de software op het pilotstation, en levert daarna nieuwe versies per PI.\n\nDe leverancier test de regelaar met die software in de fabriek voordat een station vertrekt: de FAT, factory acceptance test. Na plaatsing test Maasveld op locatie nog eens: de SAT, site acceptance test. Trein en poorten raken elkaar dus bij de typetest, de FAT en de SAT.',
          ],
          why: [
            'De softwaretrein bouwt wat het station nodig heeft, maar kan het pas echt bewijzen als het station er is. Daarom zijn de typetest, de FAT en de SAT de momenten waarop software en hardware elkaar ontmoeten.',
          ],
          simpler: [
            'Denk aan de ijsbaan: schaatsers oefenen hun techniek op een droge vloer, maar of de stijl past bij het echte ijs blijkt pas op de baan bij de wedstrijd.',
          ],
          pictures: [
            {
              id: 'pm.scaled.stagegate.tracks',
              alt: 'Tabel met vier fases van het station en per fase de poort van de hardware en het werk van de softwaretrein.',
            },
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
        {
          id: 'done',
          title: 'Wat is af in een hardwarefase',
          teach: [
            'Wat is “af” na een iteratie in een hardwarefase? Meestal geen product, maar iets om te testen of te laten zien: een tekening die je met de controlekamer doorloopt, software op een proefopstelling, een resultaat van de typetest. De vraag blijft: wat hebben we deze twee weken geleerd?\n\nValkuil: een poort die een papierencontrole wordt. Vraag bij de poort: wat is er bewezen, en welke iteratie leverde dat bewijs?',
          ],
          why: [
            'In een hardwarefase is het product nog niet af, dus het team toont wat het geleerd heeft. Een resultaat om te testen of te bespreken laat zien of de richting klopt voordat er geld in zit.',
          ],
          simpler: [
            'Denk aan het kartonnen model van de nieuwe stoel: voordat het frame wordt gelast, laat de maker het model aan de klant zien. Is nog niets af, dan is er toch iets om te beoordelen.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort van Leon Bakker, projectleider bij asset management: “Agile is leuk voor software. Ik kan een typetest niet elke twee weken overdoen.”',
      recall: [
        {
          q: 'Dezelfde wijziging kost in het ontwerp 500 euro en na de uitrol in 30 stations 90.000 euro. Hoeveel keer zo duur is dat?',
          options: [
            '6',
            '89.500',
            '5.400',
            '180',
          ],
          answer: '180',
          why: '90.000 / 500 = 180. Zo stijgen de kosten van verandering: elke stap verder maakt een wijziging duurder.',
        },
        {
          q: 'De typetest van het nieuwe station is geslaagd. Wat gebeurt er bij de poort die daarop volgt?',
          options: [
            'De softwaretrein begint een nieuwe PI van tien weken',
            'Het management kiest: doorgaan, stoppen, aanhouden of overdoen',
            'De leverancier ontvangt de bestelling voor de eerste serie',
            'Het team viert de afronding van de fase met de leverancier',
          ],
          answer: 'Het management kiest: doorgaan, stoppen, aanhouden of overdoen',
          why: 'Een poort is een beslismoment op grond van wat er ligt. De bestelling volgt pas na dat besluit, en een PI loopt los van de poorten van de hardware.',
        },
        {
          q: 'Een nieuw station met zijn regelaar wordt bij de leverancier in de fabriek getest, voordat het naar de locatie gaat. Hoe heet die test?',
          options: [
            'SAT, de site acceptance test',
            'De typetest op één exemplaar van het ontwerp',
            'FAT, de factory acceptance test',
            'De keuring van het station door de toezichthouder',
          ],
          answer: 'FAT, de factory acceptance test',
          why: 'De FAT test het geleverde station in de fabriek, de SAT test het op locatie. De typetest gaat over het ontwerp, met één exemplaar, en een keuring door de toezichthouder is een ander traject.',
        },
        {
          q: 'Het team Stationsdata wil na twee weken in de ontwerpfase iets laten zien. Wat past daarbij?',
          options: [
            'Een volledig leverbaar station dat meteen een wijk in kan',
            'Software op een proefopstelling die de regelaar nabootst',
            'Het ontwerpdossier voor de volgende poort',
            'Een goedgekeurde typetest van het eindontwerp',
          ],
          answer: 'Software op een proefopstelling die de regelaar nabootst',
          why: 'In een hardwarefase is “af” iets om te testen of te laten zien. Een leverbaar station of een typetest komt later, en een dossier laat niet zien wat het team leerde.',
        },
        {
          q: 'Na de uitrol blijkt een fout in de software van het portaal en een fout in het ontwerp van de stations. Welke is duurder om te herstellen, en waarom?',
          options: [
            'De softwarefout, want software is complexer dan hardware',
            'De stationsfout, want er moet een monteur naar de locaties',
            'Ze kosten even veel, want de fout was dezelfde',
            'De softwarefout, want iteraties kosten geld',
          ],
          answer: 'De stationsfout, want er moet een monteur naar de locaties',
          why: 'Software herstel je met een nieuwe versie in de volgende iteratie. Een fout in een station dat al in de wijk staat, vraagt een monteur op de locaties.',
        },
        {
          kind: 'match',
          q: 'Een netbeheerder laat een nieuw station ontwerpen en rolt het daarna uit. Koppel elk begrip uit dat werk aan wat het betekent.',
          pairs: [
            [
              'Typetest',
              'De leverancier bewijst met één exemplaar dat het ontwerp aan de norm voldoet',
            ],
            [
              'Golf',
              'Een deel van de uitrol, per netgebied',
            ],
            [
              'Kosten van verandering',
              'Het stijgt bij elke stap die je verder bent',
            ],
          ],
          why: 'De typetest bewijst het ontwerp met één exemplaar, een golf is een deel van de uitrol per netgebied, en de kosten van verandering stijgen bij elke stap.',
        },
        {
          kind: 'all',
          q: 'De software van een nieuw station wordt in PI’s gebouwd, het station zelf gaat langs vaste poorten. Op welke momenten wordt de software samen met het station zelf getest? Kies alle juiste antwoorden.',
          options: [
            'De typetest',
            'Het ontwerpdossier voor de volgende poort',
            'De FAT in de fabriek',
            'De poort golf vrijgegeven',
            'De SAT op locatie',
          ],
          answers: [
            'De typetest',
            'De FAT in de fabriek',
            'De SAT op locatie',
          ],
          why: 'De trein en de poorten raken elkaar bij de typetest, de FAT en de SAT: dan draait de software op het echte station. Een ontwerpdossier is papier en golf vrijgegeven is een besluit, daar wordt niets getest.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij Maasveld. Leon Bakker van asset management leidt het project voor het nieuwe station en hoort dat Digitaal Net “in sprints” aan de regelaar gaat werken. Hij zegt: “Mijn poorten blijven. Een typetest doe ik niet elke twee weken over.”',
        ask: 'Hoe reageer je?',
        model: '“Je poorten blijven, die zijn juist goed voor beslissingen die niet terug kunnen, zoals de bestelling van de stations. De trein werkt binnen jouw fases: elke twee weken iets om te testen, bijvoorbeeld de software op een proefopstelling. Dan ligt er bij de poort bewijs in plaats van een dossier, en vind je fouten terwijl ze nog 800 euro kosten in plaats van 120.000.”',
        rubric: [
          'Laat de poorten voor de grote beslissingen staan',
          'Plaatst de iteraties binnen de fases, met iets testbaars per iteratie',
          'Koppelt het aan de kosten van verandering',
        ],
        pushback: {
          lines: [
            '“Mijn mensen hebben geen tijd voor elke dag een overleg.”',
            '“Wat laat je na twee weken zien? Een half station?”',
          ],
          model: '“Een kwartier per dag, staand, om te zien wie vastloopt. Dat scheelt vaak meer tijd dan het kost. En na twee weken laat je geen half station zien, maar bijvoorbeeld software die op een proefopstelling draait, of een tekening die de controlekamer doorloopt. Ook een tegenvaller is dan winst: je weet het nu.”',
          rubric: [
            'Maakt het dagelijkse overleg klein en concreet',
            'Geeft voorbeelden van wat een iteratie in hardware oplevert',
            'Laat zien dat een tegenvaller vroeg waardevol is',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een projectleider van asset management uit waarom het station bij poorten besluit en wat de softwaretrein daarbinnen doet.',
      terms: [
        {
          term: 'Poort',
          def: 'Een gate in stage-gate: een beslismoment tussen twee fases waar het management kiest tussen doorgaan, stoppen, aanhouden of overdoen.',
        },
        {
          term: 'Kosten van verandering',
          def: 'Wat een wijziging kost; stijgt sterk naarmate een hardwareontwerp verder is, zeker na test en plaatsing.',
        },
        {
          term: 'Typetest',
          def: 'Test bij de leverancier waarin één exemplaar van het ontwerp moet aantonen dat het aan de norm voldoet.',
        },
        {
          term: 'FAT',
          def: 'Factory acceptance test: de test van het geleverde station in de fabriek, voordat het vertrekt.',
        },
        {
          term: 'SAT',
          def: 'Site acceptance test: de test van het geplaatste station op locatie.',
        },
        {
          term: 'Golf',
          def: 'Een deel van de uitrol, bij Maasveld een netgebied; elke golf krijgt een eigen besluit.',
        },
      ],
    },
    {
      id: 'pm.scaled.longlead',
      gist: 'Reken vanaf de startdatum van de uitrol terug naar de design freeze; leg lange levertijden en koppelvlakken vroeg vast, houd de rest open.',
      title: 'Terugplannen vanaf de uitrol',
      pre: [
        {
          q: 'De schakelinstallatie voor een nieuw middenspanningsstation heeft 16 weken levertijd. Het team wil het ontwerp ervan nog drie iteraties open houden. Wat moet je eerst weten?',
          options: [
            'Hoeveel story points het team gemiddeld per iteratie haalt',
            'Welke afwerking de schakelinstallatie van de leverancier krijgt',
            'Op welke datum de eerste golf van de uitrol moet starten',
            'Wie de schakelinstallatie uiteindelijk betaalt, asset management of IT',
          ],
          answer: 'Op welke datum de eerste golf van de uitrol moet starten',
          why: 'Bij een lange levertijd reken je terug vanaf de vaste datum. Dan weet je hoeveel ruimte er nog is om te leren, voordat het ontwerp vast moet.',
        },
      ],
      parts: [
        {
          id: 'leaditem',
          title: 'Het item met lange levertijd',
          teach: [
            'Een long-lead item is een onderdeel met zo’n lange levertijd dat het de planning bepaalt. Bij de MS-ruimte zijn dat de schakelinstallatie en de transformator. In de netwereld kunnen levertijden maanden duren, soms langer dan een jaar; vraag het altijd aan de leverancier, want ze veranderen met de markt.\n\nMaasveld wil de eerste golf in week 40 starten, een datum die aan de gemeenten in netgebied Zuid is toegezegd.',
          ],
          why: [
            'Een onderdeel met lange levertijd bepaalt hoe laat het geheel kan starten, ook als al het andere klaar is. Levertijden verschuiven met de markt, dus een oud getal kan de planning laten breken.',
          ],
          simpler: [
            'Denk aan het huren van de feesttent voor de bruiloft: de verhuurder is maanden vooruit volgeboekt, ook al kun je de rest nog laat regelen. De tent bepaalt dan wanneer je moet beslissen.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'backward',
          title: 'Terugrekenen vanaf de uitrol',
          teach: [
            'Terugplannen werkt vanaf die vaste datum achteruit: week 40 min plaatsing, min de FAT, min de bouw van de serie, min de levertijd, min bestellen. Wat overblijft is het laatste moment om het ontwerp van dat onderdeel vast te leggen: de design freeze. Daarna loopt elke wijziging via een formele wijzigingsprocedure (engineering change).',
          ],
          why: [
            'Een vaste einddatum haal je alleen als elke stap ervoor zijn duur krijgt, van achter naar voren. Het getal dat overblijft is het laatste moment waarop het ontwerp nog mag veranderen.',
          ],
          simpler: [
            'Denk aan het kerstdiner dat op de afgesproken tijd op tafel moet staan: je rekent terug van het aanschuiven, via het braden, het marineren en het inkopen. Wat overblijft is het uiterste moment om te beginnen.',
          ],
          example: {
            kind: 'worked',
            text: 'Maasveld start golf 1 in week 40. Terugrekenen, met aangenomen duren:\n\nStart uitrol golf 1: week 40.\nTransport en plaatsing: 3 weken, dus FAT geslaagd in week 37.\nFAT van de eerste serie: 2 weken, dus serie klaar in week 35.\nBouw van de serie door de leverancier: 12 weken, dus schakelinstallatie geleverd in week 23.\nLevertijd van de schakelinstallatie: 16 weken, dus bestelling schakelinstallatie in week 7.\nBestellen en goedkeuren: 1 week, dus design freeze in week 6.\n\nControle: 40 − 3 − 2 − 12 − 16 − 1 = 6. Tot week 6 kan het ontwerp van de schakelinstallatie nog veranderen. De software van de regelaar blijft langer flexibel.',
          },
          pictures: [
            {
              id: 'pm.scaled.longlead.backward',
              alt: 'Tijdlijn van week 6 tot week 40: design freeze, bestelling, levering, klaar, FAT en start van de uitrol.',
            },
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'early',
          title: 'Wat vroeg vast, wat open',
          teach: [
            'Hier botst agile met hardware. De trein wil leren en bijsturen, het onderdeel met lange levertijd vraagt een vroege keuze. Maak onderscheid. Beslis vroeg over wat lang duurt en over de koppelvlakken: afmetingen, aansluitpunten, het berichtformaat van de regelaar.\n\nDe binnenkant, zoals de software van de regelaar, kan blijven veranderen zolang de koppelvlakken kloppen: die werk je per PI bij.',
          ],
          why: [
            'Wat lang duurt en wat onderdelen aan elkaar vastmaakt, wijzig je later niet goedkoop. De binnenkant kan blijven veranderen zolang de aansluitpunten kloppen.',
          ],
          simpler: [
            'Denk aan het stopcontact en de stekker: de vorm en de pootjes liggen vast, zodat ieder apparaat past. Wat er binnen in het apparaat zit mag blijven veranderen zolang de stekker past.',
          ],
          ask: [
            'r3',
            'r6',
          ],
        },
        {
          id: 'setbased',
          title: 'Set-based design',
          teach: [
            'Een tweede hulpmiddel is set-based design, bekend uit onderzoek naar Toyota in de jaren negentig en ook genoemd in SAFe. Je houdt een paar opties tegelijk open en laat er pas een afvallen als je genoeg weet.\n\nMaasveld houdt twee soorten communicatiemodule open tot de typetest uitwijst welke de beste verbinding geeft. Dat kost wat extra, maar je kiest op bewijs in plaats van op een gok.',
          ],
          why: [
            'Wie te vroeg kiest, bouwt op een gok en moet bij een misser alles herstellen. Opties open houden kost iets extra, maar je kiest later op bewijs.',
          ],
          simpler: [
            'Denk aan de bergwandelaar die verschillende schoenen laat passen en ze op de oefenroute test. Pas als blijkt welke goed zitten, valt de rest af.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'purchasing',
          title: 'Inkoop aan tafel',
          teach: [
            'Inkoop hoort bij de planning. Zet long-lead items als vaste mijlpalen op de ART Planning Board, naast de afhankelijkheden, en nodig inkoop uit bij PI Planning. Anders hoort inkoop pas van een bestelling als het ontwerp “bijna klaar” is, en dan is de levertijd al te lang.\n\nEen scherpe vraag in elk hardwareproject: welk onderdeel heeft de langste levertijd, en in welke week moet het ontwerp daarvan uiterlijk vast?',
          ],
          why: [
            'Inkoop kent de levertijden en de leveranciers, en pas als die aan tafel zitten is er tijd om te reageren. Een mijlpaal op het bord laat iedereen zien wanneer er besteld moet zijn.',
          ],
          simpler: [
            'Denk aan de schoolreis: de bus moet maanden vooraf gereserveerd zijn, en de planning laat de reservering als vast punt zien. Weet de planner pas op het nippertje van de bus, dan is die allang volgeboekt.',
          ],
          ask: [
            'r1',
          ],
        },
      ],
      said: 'Wat je hoort van een inkoper: “Ze willen de schakelinstallatie volgende maand bestellen. Maar de leverancier heeft een vaste plek in zijn planning pas ver na de zomer.”',
      recall: [
        {
          q: 'De eerste golf van een uitrol start in week 46. Transport en plaatsing duren 4 weken, de FAT 3 weken, de bouw van de serie 10 weken, de levertijd van de transformator 22 weken en bestellen 2 weken. In welke week moet de design freeze uiterlijk zijn?',
          options: [
            'Week 27',
            'Week 7',
            'Week 5',
            'Week 15',
          ],
          answer: 'Week 5',
          why: '46 − 4 − 3 − 10 − 22 − 2 = 5. Na week 5 ligt het ontwerp van de transformator vast.',
        },
        {
          q: 'Een trein werkt aan een nieuw middenspanningsstation. Welk onderdeel zet je als vaste mijlpaal op de ART Planning Board, het planbord van de hele trein?',
          options: [
            'De software van de regelaar, die je per PI bijwerkt',
            'De planning van de monteurs per wijk, die per golf volgt',
            'De handleiding voor de monteurs, die na de typetest komt',
            'De schakelinstallatie, met een levertijd van maanden',
          ],
          answer: 'De schakelinstallatie, met een levertijd van maanden',
          why: 'Een long-lead item bepaalt de planning, dus het hoort als mijlpaal op het bord. Software, schermen en handleidingen kunnen blijven veranderen of volgen later.',
        },
        {
          q: 'Twee communicatiemodules lijken geschikt en de typetest toont pas over zes weken welke beter is. Wat doe je volgens set-based design?',
          options: [
            'Nu één communicatiemodule kiezen en het ontwerp daarop vastzetten',
            'Beide open houden tot de typetest bewijs geeft',
            'De keuze aan de leverancier laten, die het beter weet',
            'Een extra poort inlassen voordat je mag testen',
          ],
          answer: 'Beide open houden tot de typetest bewijs geeft',
          why: 'Set-based design houdt opties open tot er genoeg kennis is. Een vroege gok moet je daarna steeds repareren, en een extra poort geeft geen kennis.',
        },
        {
          q: 'Het ontwerp van de schakelinstallatie in een nieuw station ligt vast (design freeze). Wat gebeurt er met de software van de regelaar in dat station?',
          options: [
            'Die ligt ook vast, zodat er niets meer verandert',
            'Die blijft veranderen, zolang de koppelvlakken kloppen',
            'Die wacht tot na de uitrol met doorontwikkelen',
            'Die gaat naar de leverancier, zonder afspraken over versies',
          ],
          answer: 'Die blijft veranderen, zolang de koppelvlakken kloppen',
          why: 'Alleen wat lang duurt en de koppelvlakken liggen vroeg vast. De binnenkant van de software kan per PI veranderen zolang de koppelvlakken kloppen.',
        },
        {
          q: 'De leverancier zegt dat de transformator 18 weken levertijd heeft, “maar dat kan nog veranderen”. Wat doe je met die levertijd?',
          options: [
            'Laten bevestigen, want levertijden veranderen met de markt',
            'De levertijd van vorig jaar aanhouden in de planning',
            'De levertijd buiten de planning laten tot het ontwerp klaar is',
            'Het onderdeel zelf laten maken om de levertijd te omzeilen',
          ],
          answer: 'Laten bevestigen, want levertijden veranderen met de markt',
          why: 'Levertijden veranderen met de markt, dus vraag je het altijd aan de leverancier. Een oud getal of een levertijd buiten de planning laten brengt de uitrolsdatum in gevaar.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip uit het terugplannen aan wat het betekent.',
          pairs: [
            [
              'Long-lead item',
              'Een onderdeel met zo’n lange levertijd dat het de planning bepaalt',
            ],
            [
              'Design freeze',
              'Het laatste moment om het ontwerp van dat onderdeel vast te leggen',
            ],
            [
              'Engineering change',
              'De formele wijzigingsprocedure na de design freeze',
            ],
          ],
          why: 'Een long-lead item bepaalt de planning, de design freeze is het laatste moment om het ontwerp vast te leggen, en daarna loopt elke wijziging via een formele engineering change.',
        },
        {
          kind: 'all',
          q: 'Bij het ontwerp van een nieuw middenspanningsstation leg je sommige dingen vroeg vast, ook al blijft veel nog open. Welke dingen? Kies alle juiste antwoorden.',
          options: [
            'De afmetingen van de kast',
            'De software binnen in de regelaar',
            'De aansluitpunten',
            'Het berichtformaat van de regelaar',
            'De software van de schermen in de controlekamer',
          ],
          answers: [
            'De afmetingen van de kast',
            'De aansluitpunten',
            'Het berichtformaat van de regelaar',
          ],
          why: 'Afmetingen, aansluitpunten en het berichtformaat zijn koppelvlakken en liggen vroeg vast. De software binnen in de regelaar en de schermindeling kunnen per PI blijven veranderen.',
        },
      ],
      situation: {
        scene: 'Bij PI Planning zegt het team Stationsdata dat het de koppeling met de regelaar nog drie iteraties wil “openhouden om te leren”. De schakelinstallatie is een long-lead item en Leon Bakker van asset management heeft inkoop nog niet gesproken.',
        ask: 'Wat zeg je tijdens de planning?',
        model: '“Leren is goed, maar mag ik iets vragen? De schakelinstallatie heeft 16 weken levertijd en golf 1 start in week 40. Volgens mijn berekening moet de design freeze uiterlijk in week 6. Kunnen we met inkoop terugrekenen en dat als mijlpaal op het bord zetten? Het berichtformaat van de regelaar is een koppelvlak, dat moet dan ook vast. Wat daarna nog kan veranderen, is de software erachter.”',
        rubric: [
          'Brengt het als vraag, niet als verwijt',
          'Rekent terug met levertijd en startdatum',
          'Stelt een mijlpaal op het bord voor, met inkoop erbij',
        ],
        pushback: {
          lines: [
            '“We zijn agile. We leggen dingen niet vroeg vast.”',
            '“Het ontwerp is nog niet goed genoeg. Leggen we het nu vast, dan krijgen we klachten.”',
          ],
          model: '“Agile betekent ook beslissen op het laatste verantwoorde moment, en dat moment kunnen we uitrekenen. Is het ontwerp nog niet goed genoeg, laten we dan twee varianten laten testen voordat we kiezen. Zo leer je nog, zonder de start van golf 1 te missen.”',
          rubric: [
            'Herformuleert agile als beslissen op het laatste verantwoorde moment',
            'Biedt set-based design als alternatief',
            'Houdt de startdatum als harde grens',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je vanaf de start van golf 1 terugrekent naar de design freeze van de schakelinstallatie.',
      terms: [
        {
          term: 'Long-lead item',
          def: 'Onderdeel met zo’n lange levertijd dat het de planning bepaalt, zoals de schakelinstallatie of de transformator.',
        },
        {
          term: 'Terugplannen',
          def: 'Vanaf een vaste einddatum terugrekenen welke stappen wanneer uiterlijk moeten starten.',
        },
        {
          term: 'Design freeze',
          def: 'Moment waarna het ontwerp van een onderdeel vastligt; wijzigingen lopen daarna via een formele wijzigingsprocedure.',
        },
        {
          term: 'Set-based design',
          def: 'Een paar ontwerpopties tegelijk openhouden en pas laten afvallen als er genoeg kennis is.',
        },
      ],
    },
    {
      id: 'pm.scaled.integration',
      gist: 'Integreer zo vaak als het geld toelaat: tussen de fysieke rondes met een simulator, en laat een PI eindigen vlak na een fysieke ronde.',
      title: 'Hardware en software laten samenkomen',
      pre: [
        {
          q: 'De software van de regelaar wordt elke twee weken nieuw, maar het eerste pilotstation staat er pas in week 22. Hoe test je de software tot dan als systeem?',
          options: [
            'Wachten tot het pilotstation er staat, dan pas testen',
            'De echte regelaar tegen een gesimuleerd station laten draaien',
            'Met een controle van de code, zonder de regelaar te draaien',
            'Bij een andere netbeheerder, op een bestaand station',
          ],
          answer: 'De echte regelaar tegen een gesimuleerd station laten draaien',
          why: 'Met een simulator, zoals hardware-in-the-loop, kun je elke iteratie als systeem testen, ook als er nog geen station staat.',
        },
      ],
      parts: [
        {
          id: 'points',
          title: 'Het integratiepunt',
          teach: [
            'Een integratiepunt is een moment waarop hardware, elektronica en software samenkomen en als één systeem worden getest. Software integreer je liefst dagelijks. Een fysiek station is duur en komt maar een paar keer beschikbaar, dus die momenten plan je bewust.\n\nSAFe zegt ongeveer: integreer zo vaak als economisch zinvol is. Vaker betekent eerder ontdekken dat iets niet past, maar elke fysieke ronde kost geld en tijd.',
          ],
          why: [
            'Een fysiek station is duur en komt zelden beschikbaar, dus elke fysieke ronde moet gepland worden. Software integreer je liever vaak, omdat elke integratie een fout vroeg kan vinden.',
          ],
          simpler: [
            'Denk aan de orgelbouwer: pijpen en klavier test je los in de werkplaats, maar het hele orgel in de kerk is duur te verplaatsen en klinkt maar weinig keren in de echte ruimte. Dus plan je die momenten bewust.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'physical',
          title: 'Wat alleen fysiek zichtbaar is',
          teach: [
            'Maasveld heeft, in bedachte weken, drie fysieke rondes voor de start van golf 1 in week 40: de typetest in week 14, het pilotstation in week 22 en de FAT van de eerste serie, geslaagd in week 37. Elke ronde is een integratiepunt en meestal ook input voor een poort.\n\nWat alleen daar zichtbaar wordt: warmte in de kast, vocht en het gedrag aan het echte net. Een simulatie bootst dat nooit helemaal na.',
          ],
          why: [
            'Een simulatie bevat alleen wat je erin hebt gestopt. Warmte in de kast, vocht en gedrag aan het echte net zitten er niet in, en komen dus alleen bij een echt station aan het licht.',
          ],
          simpler: [
            'Denk aan de brandweer die in de oefenhal met kunstrook traint. Het lijkt echt, maar hoe heet het echt wordt en hoe de wind de vlammen drijft, merken ze pas bij de oefenbrand buiten.',
          ],
          pictures: [
            {
              id: 'pm.scaled.integration.points',
              alt: 'Tijdlijn tot de start van golf 1: de simulator vanaf week 4, typetest in week 14, pilotstation in week 22 en FAT van de eerste serie in week 37.',
            },
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'virtual',
          title: 'Virtueel integreren',
          teach: [
            'Tussen de rondes ga je virtueel integreren: testen met modellen in plaats van echte onderdelen, zoals een simulatie of een digitale tweeling, een model dat zich gedraagt als het echte station. Bij hardware-in-the-loop draait de echte regelaar tegen een gesimuleerd station op een computer.\n\nHet Systeemteam van Digitaal Net heeft al een testomgeving met een simulator van de controlekamer. Voeg een stationssimulator toe, en de regelaar kan elke iteratie integreren zonder dat er een station staat.',
          ],
          why: [
            'Een model draait op een computer en kost weinig, dus je kunt het vaak herhalen. Zo vind je fouten tussen de dure fysieke rondes door, in dezelfde iteratie waarin ze ontstaan.',
          ],
          simpler: [
            'Denk aan de rijsimulator in de rijschool: de leerling oefent daar dagelijks het remmen en sturen. De echte auto op de weg komt maar weinig keren aan bod.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'rhythm',
          title: 'PI-ritme op de rondes',
          teach: [
            'Het geheel zie je in de System Demo van elke iteratie, waarin alle teams samen één werkend geheel laten zien: in hardware deels gesimuleerd, op vaste momenten fysiek. Je kunt ook het PI-ritme op de rondes afstemmen. PI’s duren 8 tot 12 weken, dus je kunt er een paar weken bij of af doen. Laat een PI eindigen vlak na het pilotstation: dan ziet Inspect and Adapt het echte station, en plant de trein de volgende PI met wat de pilot leerde.',
          ],
          why: [
            'Een PI is rekbaar van acht tot twaalf weken, dus de PI kan eindigen als er iets nieuws te zien is. Dan leert Inspect and Adapt van het echte station en plant de trein verder met die kennis.',
          ],
          simpler: [
            'Denk aan het wijnjaar: de wijnmaker legt de proefavond vlak na de oogst, zodat de proevers de echte druiven kunnen beoordelen en het plan voor volgend jaar erop kan inspelen.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'cost',
          title: 'Wat integreren kost',
          teach: [
            'Dit kost iets: een stationssimulator vraagt weken werk van het Systeemteam, en een extra fysieke ronde kost een extra station. Weeg dat tegen wat een late fout kost.\n\nDe grootste valkuil is integratie aan het eind: elk team bouwt apart en alles komt pas in de laatste maanden samen. Hoe groter de batch, hoe later je fouten ziet. Vraag: wanneer draaide de regelaar voor het laatst met het platform samen, en wat leerde je daarvan?',
          ],
          why: [
            'Elke extra integratie kost iets, maar uitstel maakt de batch groter en de fout later zichtbaar. Dus weeg je de prijs van de simulator tegen de prijs van een late fout.',
          ],
          simpler: [
            'Denk aan het proeven van de soep tijdens het koken: elke lepel kost wat soep, maar wie pas bij het opdienen proeft, moet de hele pan weggooien.',
          ],
          example: {
            kind: 'faded',
            text: 'Maasveld test de software van de regelaar tot nu toe alleen op de drie fysieke rondes: typetest, pilotstation en eerste serie. Dat zijn 3 integratiepunten in 40 weken, ruwweg één per drie maanden.\n\nBij de typetest in week 14 blijkt dat de regelaar de meldingen van de beveiliging in een andere volgorde doorgeeft dan het platform verwacht. De schermen van de controlekamer tonen daardoor een verkeerd alarm. Herstel kost 5 weken en de poort schuift op.',
            ask: 'Hoe vergroot je het aantal integratiepunten zonder extra stations, en wat blijft alleen fysiek te zien?',
            reveal: 'Met virtuele integratie tussen de rondes. Een stationssimulator laat de echte regelaar elke iteratie tegen een gesimuleerd station draaien. Is hij klaar in week 4, dan geeft dat tot week 40 nog 18 iteraties, dus 18 integratiepunten naast de 3 fysieke rondes. Een volgordefout als deze komt dan in week 6 of 8 boven, niet in week 14. De fysieke rondes blijven nodig voor wat een simulatie niet laat zien, zoals warmte, vocht en het echte net. De simulator kost wat werk van het Systeemteam; dat weeg je tegen vijf weken herstel plus een verschoven poort.',
          },
          ask: [
            'r1',
            'r6',
            'r0',
          ],
        },
      ],
      said: 'Wat je hoort van een besturingstechnicus: “Op mijn laptop werkt alles. Maar het echte station zie ik pas in week 22.”',
      recall: [
        {
          q: 'Je bent Release Train Engineer. Twee teams willen hun delen pas in iteratie 4 samenvoegen, omdat elke tussentijdse koppeling op de simulator een dag kost. Wat adviseer je?',
          options: [
            'Elke iteratie samenvoegen op de simulator, met de System Demo',
            'In iteratie 4 samenvoegen, dan test je het geheel maar één keer',
            'Elk team toont het eigen deel; samenvoegen volgt bij de pilot',
            'Een extra fysieke ronde in iteratie 4, zodat het echt getest is',
          ],
          answer: 'Elke iteratie samenvoegen op de simulator, met de System Demo',
          why: 'Een dag per iteratie is weinig tegenover een fout die pas in iteratie 4 opduikt, als er geen tijd meer is om te herstellen: hoe groter de batch, hoe later je fouten ziet. Eén keer testen lijkt goedkoper, maar schuift het risico naar het eind van de PI, en een fysieke ronde kost een station.',
        },
        {
          kind: 'best',
          q: 'Maasveld kan één extra proefstation laten bouwen of een stationssimulator voor het Systeemteam. De grootste zorg is dat de koppeling tussen regelaar en platform pas bij de typetest wordt beproefd. Wat is de beste keuze?',
          options: [
            'Het proefstation, omdat het de echte warmte en het echte net toont',
            'De simulator, omdat die elke iteratie fouten in de koppeling vindt',
            'Allebei laten wachten tot de typetest meer duidelijkheid geeft',
            'Het proefstation, omdat een simulator toch niets bewijst',
          ],
          answer: 'De simulator, omdat die elke iteratie fouten in de koppeling vindt',
          close: 'Het proefstation, omdat het de echte warmte en het echte net toont',
          why: 'De koppeling is software tegen software: de simulator vindt fouten daarin elke iteratie. Was de grootste zorg warmte of het gedrag aan het net, dan won het proefstation, want dat laat alleen een fysiek station zien.',
        },
        {
          q: 'Je bent Release Train Engineer. PI 2 duurt tien weken, maar het pilotstation staat er pas in week 22, twee weken na het einde. Daardoor plant de trein PI 3 zonder de uitkomst van de pilot. Wat is een verstandige aanpassing?',
          options: [
            'De pilot naar voren schuiven, ook al is het station dan niet klaar',
            'Inspect and Adapt van PI 2 overslaan tot de pilot er is',
            'PI 2 twee weken verlengen, zodat die eindigt met het pilotstation',
            'Een extra PI van twee weken tussenvoegen voor de pilot',
          ],
          answer: 'PI 2 twee weken verlengen, zodat die eindigt met het pilotstation',
          why: 'Een PI duurt 8 tot 12 weken, dus PI 2 van 10 naar 12 weken verlengen kan: dan ziet Inspect and Adapt het echte station en plant de trein PI 3 met wat de pilot leerde. Een PI van twee weken past niet in dat bereik, en Inspect and Adapt overslaan haalt juist het leren weg.',
        },
        {
          q: 'Een collega wil de simulator schrappen omdat de fysieke rondes toch alles laten zien. Welke fout vindt alleen een fysieke ronde en geen simulator?',
          options: [
            'Een afwijkend berichtformaat tussen regelaar en platform',
            'Een verkeerde volgorde van de meldingen aan het platform',
            'Te veel warmte in de kast bij volle belasting',
            'Een fout in de schermen van de controlekamer',
          ],
          answer: 'Te veel warmte in de kast bij volle belasting',
          why: 'Warmte, vocht en het gedrag aan het echte net vragen een fysiek station. Berichtformaten, volgorde van meldingen en schermen zijn software tegen software, en die vindt een simulator elke iteratie.',
        },
        {
          q: 'Een projectleider wil elke week een fysiek station laten bouwen om zo vaak mogelijk te integreren. Wat is het bezwaar?',
          options: [
            'Software integreer je liever dagelijks, dus het station is overbodig',
            'Een station maakt de software trager in de test',
            'Elke ronde kost geld en tijd; integreer zo vaak als zinvol is',
            'De toezichthouder staat maximaal één proefstation per jaar toe',
          ],
          answer: 'Elke ronde kost geld en tijd; integreer zo vaak als zinvol is',
          why: 'Vaker integreren vindt fouten eerder, maar elke fysieke ronde kost een station en tijd. Het gaat om de economische afweging, niet om zo vaak mogelijk.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip uit het virtueel integreren aan wat het betekent.',
          pairs: [
            [
              'Virtueel integreren',
              'Testen met modellen in plaats van echte onderdelen',
            ],
            [
              'Digitale tweeling',
              'Een model dat zich gedraagt als het echte station',
            ],
            [
              'Hardware-in-the-loop',
              'De echte regelaar draait tegen een gesimuleerd station',
            ],
          ],
          why: 'Virtueel integreren is testen met modellen, een digitale tweeling is zo’n model van het station, en bij hardware-in-the-loop draait de echte regelaar tegen dat model.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over het integreren van hardware en software kloppen? Kies alle juiste antwoorden.',
          options: [
            'Een stationssimulator vraagt weken werk van het Systeemteam',
            'Een simulator maakt de fysieke rondes overbodig',
            'Hoe groter de batch, hoe later je fouten ziet',
            'Een extra fysieke ronde kost een extra station',
            'Integreren aan het eind van het traject is het goedkoopst',
          ],
          answers: [
            'Een stationssimulator vraagt weken werk van het Systeemteam',
            'Hoe groter de batch, hoe later je fouten ziet',
            'Een extra fysieke ronde kost een extra station',
          ],
          why: 'Een simulator kost werk, een extra ronde kost een station en een grotere batch toont fouten later. Een simulator vervangt de fysieke rondes niet, en integratie aan het eind is juist de grote valkuil.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen, de RTE, meldt dat het Systeemteam drie weken nodig heeft om een stationssimulator te bouwen. Leon Bakker van asset management zegt: “Een simulator is nooit het echte station. Wacht op het pilotstation, dat is eerlijker.”',
        ask: 'Hoe weeg je dat, en wat adviseer je?',
        model: '“Allebei hebben een punt. Een simulator toont geen warmte of het echte net, dus de pilot blijft nodig. Maar volgorde- en formaatfouten vindt de simulator elke iteratie, in plaats van pas bij de pilot in week 22. Eén fout kost vijf weken en een verschoven poort, drie weken bouwen verdient zich dan snel terug. Mijn advies: bouwen, klein beginnen, en de pilot houden voor wat alleen fysiek te zien is.”',
        rubric: [
          'Erkent wat alleen een fysiek station laat zien',
          'Weegt de bouwkosten tegen de kosten van een late fout',
          'Komt tot een advies met een kleine eerste stap',
        ],
        pushback: {
          lines: [
            '“Wie betaalt dat? Het Systeemteam heeft al een volle planning.”',
            '“Een simulator is nooit zoals het echte station. Dan testen we het verkeerde.”',
          ],
          model: '“Dan begin ik klein: alleen de meldingen van de beveiliging, niet het hele station. Zet de drie weken naast de vijf weken herstel van een volgordefout, en laat de Business Owners kiezen. En de simulator hoeft niet perfect te zijn: hij moet de fouten vinden die we nu pas bij de typetest in week 14 zien.”',
          rubric: [
            'Stelt een kleine eerste versie voor',
            'Vergelijkt met de kosten van late fouten',
            'Maakt duidelijk wat de simulator wel en niet moet kunnen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe Maasveld de regelaar vaker integreert dan de drie fysieke rondes toelaten.',
      terms: [
        {
          term: 'Integratiepunt',
          def: 'Moment waarop hardware, elektronica en software samenkomen en als één systeem worden getest.',
        },
        {
          term: 'Virtueel integreren',
          def: 'Het systeem testen met modellen en simulaties in plaats van echte onderdelen.',
        },
        {
          term: 'Digitale tweeling',
          def: 'Een model dat zich gedraagt als het echte station of de echte machine.',
        },
        {
          term: 'Hardware-in-the-loop',
          def: 'De echte regelaar draait tegen een gesimuleerd station op een computer, zodat je zonder station kunt testen.',
        },
      ],
    },
    {
      id: 'pm.scaled.hybridgov',
      gist: 'Een hybride werkt als de poort om bewijs vraagt in plaats van om documenten; anders wordt het Water-Scrum-Fall: agile in het midden, waterval eromheen.',
      title: 'Een hybride aanpak inrichten en besturen',
      pre: [
        {
          q: 'Maasveld besluit bij poort 3 over de bestelling van 200 stations. De checklist telt 36 documenten; de demo’s van de iteraties komen niet aan bod. Wat ontbreekt het eerst aan deze poort?',
          options: [
            'Een tweede poort, zodat er vaker beslist wordt',
            'Nog meer documenten, zodat de beslissers niets missen',
            'Bewijs uit tests en demo’s, zoals welke risico’s nog open staan',
            'Een extra handtekening van de leverancier',
          ],
          answer: 'Bewijs uit tests en demo’s, zoals welke risico’s nog open staan',
          why: 'Een poort moet laten zien wat er bewezen is. Documenten tonen vooral dat er gewerkt is aan een dossier, en een tweede poort of een handtekening verandert dat niet.',
        },
      ],
      parts: [
        {
          id: 'evidence',
          title: 'Poort op bewijs',
          teach: [
            'In een goede hybride blijven poorten voor grote, onomkeerbare beslissingen, zoals de bestelling van 200 stations. Binnen de fases werkt de trein in PI’s. Wat verandert, zijn de poortcriteria: niet de poort op documenten, maar de poort op bewijs.\n\nWat ligt er? Bij documenten 36 documenten, met als maat het percentage documenten klaar. Bij bewijs de resultaten van de typetest en de SAT, met als maat de weggenomen risico’s. De bron is dan niet een dossier voor de poort, maar de demo’s van de iteraties.',
          ],
          why: [
            'Documenten laten zien dat er aan een dossier is gewerkt, niet of het ontwerp werkt. Resultaten van tests en demo’s zijn het bewijs waarmee een groot, onomkeerbaar besluit echt gedragen wordt.',
          ],
          simpler: [
            'Denk aan het kopen van de oude boerderij: het stapeltje papieren zegt dat er onderhoud is gepleegd, maar de bouwkundige die het dak echt bekijkt laat zien hoe het eraan toe is. Voor het grote besluit wil je de inspectie.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'conditional',
          title: 'De voorwaardelijke go',
          teach: [
            'Naast doorgaan, stoppen, aanhouden en overdoen beschrijft Cooper voor snelle processen ook een voorwaardelijke go: doorgaan, op voorwaarde dat iets vóór een afgesproken moment alsnog is aangetoond. Maasveld kan golf 1 vrijgeven op voorwaarde dat de nieuwe firmware vóór golf 2 de SAT haalt. Dat beperkt het risico en houdt het tempo.',
          ],
          why: [
            'Een ja of nee dwingt je het risico helemaal te nemen of helemaal te laten. Een voorwaardelijke go houdt het tempo en bindt het besluit aan bewijs dat vóór een vast moment moet komen.',
          ],
          simpler: [
            'Denk aan de leerling die naar het volgende leerjaar mag op voorwaarde dat het ontbrekende vak voor de zomer is gehaald. Zo gaat het tempo door en blijft de eis staan.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'wsf',
          title: 'Water-Scrum-Fall en rollend plannen',
          teach: [
            'De grootste valkuil heet Water-Scrum-Fall, een term van Dave West (Forrester, 2011): agile in het midden, maar eisen en budget vooraf vast en een lange test- en opleverfase erna. De teams voelen zich agile, maar wat ze leren heeft geen invloed op de beslissingen.\n\nRolling wave planning helpt: dichtbij in detail, verder weg grof. PI Planning plant tien weken in detail; golf 3 staat als mijlpaal met criteria op het bord.',
          ],
          why: [
            'Als wat de teams leren geen invloed heeft op eisen en budget, is alleen het midden agile. De beslissingen aan het begin en het eind blijven dan op een plan van vóór het leren.',
          ],
          simpler: [
            'Denk aan het broodje met sla in het midden: de sla is vers, maar het brood eromheen is van vorige week. Wie het eet, proeft vooral het oude brood.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'ownership',
          title: 'Zeggenschap en wat je meet',
          teach: [
            'Maak de zeggenschap helder. De Product Owners en Product Management bepalen de volgorde van het werk in de trein. De poort is van de Business Owners en asset management samen. Meet wat telt: weggenomen risico’s, geslaagde tests, reacties van de controlekamer, niet het percentage afgeronde documenten. Vraag bij elke poort: welke risico’s staan nog open, en welke iteratie pakt ze aan?',
          ],
          why: [
            'Wie beslist en wat je meet, bepalen waar teams naartoe werken. Meet je het percentage documenten, dan streven ze naar documenten; meet je weggenomen risico’s, dan werken ze aan risico’s.',
          ],
          simpler: [
            'Denk aan het fitnessabonnement waarbij je wordt beloond voor het aantal keer inchecken: mensen checken in en lopen weer weg zonder te sporten. Je krijgt wat je meet.',
          ],
          example: {
            kind: 'faded',
            text: 'Poort 3 van Maasveld, pilot akkoord, heeft een checklist van 36 documenten, 3 weken werk om ze rond te krijgen. De demo’s van de iteraties worden bij de poort niet gebruikt.\n\nTijdens de SAT bleek dat de regelaar bij lage temperatuur opnieuw opstart. Een monteur had dat in de demo van iteratie 3 al gemeld, maar het stond nergens in de poortdocumenten.',
            ask: 'Wat verander je aan poort 3 en aan de koppeling tussen demo’s en poort, en wat laat je staan?',
            reveal: 'De poort meet compleetheid van documenten in plaats van bewijs. Voorstel: criteria op resultaten van de typetest en de SAT, weggenomen risico’s en reacties van de controlekamer, en de documenten beperken tot wat de wet of de beslissing nodig heeft. De demo’s worden de bron van bewijs: een melding zoals die van de monteur komt op een risicolijst die bij de poort verplicht besproken wordt. De beslissing blijft bij de Business Owners en asset management. Zo wordt Water-Scrum-Fall een echte hybride.',
          },
          pictures: [
            {
              id: 'pm.scaled.hybridgov.evidence',
              alt: 'Tabel die een poort op documenten naast een poort op bewijs zet: wat ligt er, wat telt en waar komt het vandaan.',
            },
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'when',
          title: 'Wanneer geen hybride',
          teach: [
            'Niet elk werk heeft een hybride nodig. Het Aansluitportaal is pure software zonder onomkeerbare beslissingen: dat past in de trein zonder poorten. Een bekend station in een nieuwe maat past in een gewoon plan. Een hybride past waar onzekerheid én dure onomkeerbare beslissingen samenkomen.\n\nPas als meerdere treinen en leveranciers één systeem op één datum moeten opleveren, zoals bij het netbesturingssysteem, komt de Solution Train erbij, de laag boven meerdere treinen.',
          ],
          why: [
            'Poorten kosten tijd en wachtmomenten, en dat is alleen goed te maken als er een duur, onomkeerbaar besluit tegenover staat. Bij werk dat elke iteratie te herstellen is, levert een poort alleen vertraging.',
          ],
          simpler: [
            'Denk aan het slot op de kluis in de bank: zinvol voor de waardevolle spullen. Zet je hetzelfde slot op de kapstok, dan kost het alleen moeite. De poort hoort bij dure besluiten, niet bij alles.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort van een projectleider: “We doen iteraties, en na elke iteratie vul ik het poortdossier verder in. Niemand leest de demo’s.”',
      recall: [
        {
          kind: 'best',
          q: 'Bij de test van het eerste proefstation op locatie (SAT) slaagt alles, op één fout in de firmware na. Herstel duurt twee weken, maar de serie moet nu besteld worden om in week 40 de eerste uitrolgolf te halen. Wat is de beste beslissing bij deze poort?',
          options: [
            'Een voorwaardelijke go: de serie bestellen, met de fix vóór golf 1 aangetoond',
            'De poort aanhouden tot de firmwarefout is hersteld en de SAT opnieuw is gedaan',
            'Golf 1 schrappen en de uitrol opnieuw ontwerpen',
            'Doorgaan en de fout later in een PI oplossen',
          ],
          answer: 'Een voorwaardelijke go: de serie bestellen, met de fix vóór golf 1 aangetoond',
          close: 'De poort aanhouden tot de firmwarefout is hersteld en de SAT opnieuw is gedaan',
          why: 'Firmware laad je ook na de bestelling nog, dus de voorwaardelijke go houdt de serie op schema en vraagt toch bewijs vóór golf 1. Raakt de fout de hardware of de veiligheid, dan wint aanhouden: dat herstel je na de bestelling niet meer.',
        },
        {
          q: 'Een stuurgroep vraagt bij elke poort alleen of het ontwerpdossier compleet is, terwijl de teams al een jaar in PI’s werken. Wat zegt dat over de aanpak?',
          options: [
            'Een zuivere hybride: de poorten blijven en de teams werken agile',
            'Water-Scrum-Fall: wat de teams leren, bereikt de beslissing niet',
            'Pure agile, want de teams werken immers in PI’s',
            'Een Solution Train, omdat er een stuurgroep boven de trein zit',
          ],
          answer: 'Water-Scrum-Fall: wat de teams leren, bereikt de beslissing niet',
          why: 'Agile in het midden en een poort op documenten is precies Water-Scrum-Fall. In een echte hybride beslist de poort op bewijs uit de iteraties.',
        },
        {
          q: 'Een manager wil ook voor het Aansluitportaal poorten invoeren, “voor de zekerheid”. Het portaal is pure software die elke iteratie bij te sturen is. Wat is je reactie?',
          options: [
            'Akkoord, poorten kosten weinig en geven de directie houvast',
            'Poorten invoeren, maar met minder documenten dan bij het station',
            'Vragen welke onomkeerbare beslissing een poort daar zou nemen',
            'Een poort per PI invoeren, zodat ze samenvallen met het ritme',
          ],
          answer: 'Vragen welke onomkeerbare beslissing een poort daar zou nemen',
          why: 'Een poort is voor dure, onomkeerbare beslissingen. Neemt de poort die niet, dan is die overbodig en kost die tijd. Minder documenten of een poort per PI laat dat probleem bestaan.',
        },
        {
          kind: 'best',
          q: 'Nieuwe stations worden in golven uitgerold. De Business Owners willen golf 3, dertig weken verder, nu al in detail plannen voor de zekerheid. De trein plant tien weken per keer. Wat is de beste reactie?',
          options: [
            'Golf 3 nu al tot op de dag in detail plannen en per PI bijwerken',
            'Golf 3 als mijlpaal met criteria vastleggen, detail volgt per PI',
            'Pas plannen als golf 2 klaar is, anders blijft het vooral gokken',
            'Golf 3 aan de leverancier uitbesteden met een vaste datum',
          ],
          answer: 'Golf 3 als mijlpaal met criteria vastleggen, detail volgt per PI',
          close: 'Golf 3 nu al tot op de dag in detail plannen en per PI bijwerken',
          why: 'Rolling wave planning geeft zekerheid over wat vast staat, de mijlpaal en de criteria, en laat het detail volgen. Nu al in detail plannen kan als de uitrol voorspelbaar is, maar dertig weken vooruit blijft dat een schijnzekerheid.',
        },
        {
          kind: 'match',
          q: 'Bij een poort besluit het management of een project door mag. Koppel elk begrip over zo’n poort aan wat erbij hoort.',
          pairs: [
            [
              'Poort op documenten',
              'De maat is het percentage documenten dat klaar is',
            ],
            [
              'Poort op bewijs',
              'De maat is het aantal weggenomen risico’s',
            ],
            [
              'Bron van het bewijs',
              'De demo’s van de iteraties',
            ],
          ],
          why: 'Een poort op documenten meet hoeveel er klaar is, een poort op bewijs meet de weggenomen risico’s, en dat bewijs komt uit de demo’s van de iteraties.',
        },
        {
          kind: 'all',
          q: 'In een hybride project werken de teams agile en blijven er poorten. Een goede poort meet bewijs. Welke maten horen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Het percentage afgeronde documenten',
            'Weggenomen risico’s',
            'Het aantal uren besteed aan het dossier',
            'Geslaagde tests',
            'Reacties van de controlekamer',
          ],
          answers: [
            'Weggenomen risico’s',
            'Geslaagde tests',
            'Reacties van de controlekamer',
          ],
          why: 'Een goede poort meet bewijs: weggenomen risico’s, geslaagde tests en reacties van de controlekamer. Het percentage documenten of de uren aan het dossier zeggen niets over het ontwerp.',
        },
      ],
      situation: {
        scene: 'Je presenteert je analyse aan Marloes van Dijk en Leon Bakker. Marloes, Business Owner, zegt: “Je zegt dat onze poort papierwerk is geworden. Maar ik moet toch kunnen beslissen voordat Maasveld 200 stations bestelt?”',
        ask: 'Hoe beantwoord je haar?',
        model: '“Zeker, die beslissing blijft bij jou en asset management. Mijn voorstel is dat je bij die poort niet 36 documenten krijgt, maar antwoord op drie vragen: wat is bewezen met tests en de controlekamer, welke risico’s staan nog open, en wat kost wachten? Het bewijs komt uit de demo’s, die er al zijn. Dan beslis je op betere informatie, en sneller.”',
        rubric: [
          'Bevestigt dat de beslissing bij haar blijft',
          'Stelt bewijsgerichte poortcriteria voor',
          'Koppelt de poort aan de demo’s als bron van bewijs',
        ],
        pushback: {
          lines: [
            '“Die documenten zijn er niet voor niets. De toezichthouder wil ze zien.”',
            '“Drie vragen klinkt te simpel voor 200 stations.”',
          ],
          model: '“Wat de wet of de toezichthouder eist, blijft. De rest wordt nu vooral voor de poort gemaakt en daarna niet meer gelezen. En de drie vragen zijn simpel, de antwoorden niet: daar zit het echte werk van de teams achter, met testgegevens. Liever drie goede antwoorden dan 36 documenten die niemand leest.”',
          rubric: [
            'Houdt wat wettelijk nodig is',
            'Laat zien dat eenvoudige vragen stevig bewijs vragen',
            'Benoemt de verspilling van ongelezen documenten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een Business Owner uit hoe je een poort op bewijs inricht zonder in Water-Scrum-Fall te vallen.',
      terms: [
        {
          term: 'Poortcriteria',
          def: 'Wat er bij een poort moet liggen om te beslissen; in een goede hybride bewijs, niet alleen documenten.',
        },
        {
          term: 'Voorwaardelijke go',
          def: 'Doorgaan bij een poort, op voorwaarde dat iets vóór een afgesproken moment alsnog wordt aangetoond.',
        },
        {
          term: 'Water-Scrum-Fall',
          def: 'Agile in het midden, maar eisen en budget vooraf vast en een lange test- en opleverfase erna (Dave West, Forrester, 2011).',
        },
        {
          term: 'Rolling wave planning',
          def: 'Dichtbij in detail plannen, verder weg grof, en bij elke planningsronde verfijnen.',
        },
      ],
    },
    {
      id: 'pm.scaled.options',
      gist: 'Nexus, LeSS en SAFe schalen Scrum op, elk met een eigen aanpak; het “Spotify-model” is een beschrijving, geen raamwerk.',
      title: 'Drie manieren om op te schalen',
      pre: [
        {
          q: 'Drie Scrum-teams van Maasveld bouwen samen het aanvraagportaal: Aansluitportaal, Aansluitproces en Koppelvlakken. Samenvoegen gaat telkens mis. Wat is de lichtste aanpassing die daar iets aan doet?',
          options: [
            'Een trein met een RTE, Business Owners en een portfoliolaag erboven',
            'De drie teams opheffen en één groot team vormen',
            'Elk team een eigen sprintlengte laten kiezen',
            'Een klein team dat elke sprint zorgt voor één werkend geheel',
          ],
          answer: 'Een klein team dat elke sprint zorgt voor één werkend geheel',
          why: 'Het probleem is samenvoegen, en daar is een klein integratieteam voor, zoals in Nexus. Een hele trein is te zwaar voor drie teams, en eigen sprintlengtes maken samenvoegen nog moeilijker.',
        },
      ],
      parts: [
        {
          id: 'problem',
          title: 'Het probleem en Nexus',
          teach: [
            'Meerdere Scrum-teams op één product lopen vast op afhankelijkheden en op het samenvoegen van hun werk. Er zijn drie bekende antwoorden, en daarnaast een verhaal dat vaak voor een vierde wordt aangezien. Eén daarvan is SAFe: teams in een trein met een vast ritme.\n\nPer aanpak kijk je naar wat het toevoegt aan Scrum en waar het bij past.',
            'Nexus is de lichtste stap vanuit Scrum, van Ken Schwaber en Scrum.org. Het is bedoeld voor ongeveer drie tot negen Scrum-teams met één Product Owner en één backlog. Nieuw is een integratieteam, het Nexus Integration Team: de Product Owner, een Scrum Master en een paar ervaren mensen. Zij zorgen dat de teams elke sprint één werkend geheel opleveren.',
          ],
          why: [
            'Teams die los van elkaar bouwen, merken pas bij het samenvoegen dat de delen niet passen. Hoe later dat blijkt, hoe meer werk er al op het verkeerde deel is gebouwd.',
            'Een klein team dat elke sprint alle delen samenvoegt, laat vroeg zien waar het niet past. Het hoeft het werk niet zelf te doen, maar bewaakt dat er een werkend geheel ligt.',
          ],
          simpler: [
            'Denk aan de fietsenmaker waar verschillende monteurs wielen, remmen en verlichting aanpassen. Pas als alles op de fiets zit, blijkt of de remkabel nog past. Dat zie je dan te laat.',
            'Denk aan de fotograaf die elke week alle klassen op de schoolfoto zet. Wie ontbreekt of niet past in de rij, valt direct op. Zo blijft het beeld compleet, ook als elke klas zelf het eigen plekje regelt.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'less',
          title: 'LeSS: weglaten',
          teach: [
            'LeSS, Large-Scale Scrum, komt van Craig Larman en Bas Vodde. Het gaat de andere kant op: niets toevoegen, maar weglaten. Voor tot ongeveer acht teams geldt: één Product Owner, één backlog, één sprint voor alle teams. Het vraagt wel een omslag in de organisatie: teams die een klantwens van begin tot eind bouwen in plaats van één onderdeel.',
          ],
          why: [
            'Elke extra laag overleg of rollen kost tijd en maakt het geheel zwaarder. LeSS haalt die weg: bij één product en één backlog hoef je geen aparte Product Owners en backlogs op elkaar af te stemmen.',
          ],
          simpler: [
            'Denk aan het dorpsfeest met het gezamenlijke draaiboek voor alle verenigingen, in plaats van losse draaiboeken die op elkaar afgestemd moeten worden. Wie iets wil weten, kijkt in dezelfde map.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'safe',
          title: 'SAFe en het Spotify-verhaal',
          teach: [
            'SAFe heeft de meeste structuur: de trein en de lagen daarboven, met een vast ritme, PI Planning en rollen boven de teams. Het “Spotify-model” hoort er niet bij: een beschrijving, geen raamwerk. Het beschrijft hoe Spotify in 2012 werkte, met squads (teams) en tribes (groepen squads). Zie het als inspiratie, geen recept: wie alleen de namen kopieert, verandert niets.',
          ],
          why: [
            'Wat een beschrijving noemt, is vaak het resultaat van keuzes en omstandigheden van dat moment. Wie alleen het resultaat nabouwt, mist het waarom, dus een beschrijving is geen raamwerk met stappen.',
          ],
          simpler: [
            'Denk aan het geperste boeket tussen de bladzijden van een boek. Je ziet hoe het er bij het plukken uitzag, maar niet hoe het groeide of wanneer het water kreeg. Opnieuw kweken op het plaatje levert zelden dezelfde plant.',
          ],
          pictures: [
            {
              id: 'pm.scaled.options.map',
              alt: 'Tabel met Nexus, LeSS, SAFe en het Spotify-model: wat elk toevoegt en waar het bij past.',
            },
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'fits',
          title: 'Welke past waar',
          teach: [
            'Welke past waar? Voor de drie teams van het aanvraagportaal, één product, passen Nexus of LeSS: drie teams, één Product Owner, geen aparte lagen. Voor de hele trein van acht teams past SAFe: veel teams, hardware en regelgeving, met Business Owners en een toezichthouder erbij, zoals Maasveld koos. Er is geen winnaar. Het hangt af van het aantal teams en van hoeveel verandering van de organisatie je wilt.',
          ],
          why: [
            'Elke aanpak lost een ander probleem op en vraagt een andere prijs. Daarom kies je op het probleem en het aantal teams, niet op de bekendste naam.',
          ],
          simpler: [
            'Denk aan het kiezen van de pan: voor het ei is de kleine pan genoeg, voor het pastafeest heb je de grote pot nodig. Welke past, hangt af van wie er eten en wat er op het menu staat.',
          ],
          example: {
            kind: 'worked',
            text: 'Het aanvraagportaal van Maasveld heeft 3 teams van 8 mensen: 3 × 8 = 24 mensen. Dat valt binnen Nexus (3 tot 9 teams) en binnen LeSS (tot ongeveer 8 teams).\n\nDe hele trein heeft 8 teams: 8 × 8 + 4 = 68 mensen. Ook dat past nog net in LeSS, maar met vier mensen in een treinrol, Business Owners en een toezichthouder koos Maasveld SAFe.\n\nEen Nexus Integration Team voor het portaal telt bijvoorbeeld de Product Owner, een Scrum Master en 2 ervaren ontwikkelaars: 4 mensen, naast de 24 in de teams.',
          },
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in de koffiehoek bij Maasveld: “Moeten we nu ook nog een andere methode kiezen, of is dat SAFe gewoon het enige?”',
      recall: [
        {
          q: 'Meerdere Scrum-teams bouwen samen één product. Welke aanpak zet daar een klein integratieteam bij dat elke sprint één werkend geheel bewaakt?',
          options: [
            'LeSS',
            'Nexus',
            'SAFe',
            'Het Spotify-model',
          ],
          answer: 'Nexus',
          why: 'Het Nexus Integration Team is de kern van Nexus. LeSS voegt niets toe maar laat weg, SAFe voegt een trein en lagen toe en het Spotify-model is een beschrijving.',
        },
        {
          q: 'Wat hoort bij LeSS voor drie teams die samen één product bouwen?',
          hint: 'LeSS vertrekt vanuit gewone Scrum voor één team. Vraag wat er moet veranderen met drie teams.',
          options: [
            'Een integratieteam dat per sprint één werkend geheel bewaakt',
            'Een trein met een RTE die de teams coacht',
            'Drie Product Owners met een eigen sprint per team',
            'Één Product Owner, één backlog en één sprint voor de drie',
          ],
          answer: 'Één Product Owner, één backlog en één sprint voor de drie',
          why: 'LeSS schaalt op door weg te laten: één van alles. Een integratieteam is het kenmerk van Nexus, en een RTE met een trein hoort bij SAFe.',
        },
        {
          q: 'Een directeur noemt het “Spotify-model” een raamwerk dat Maasveld kan invoeren. Wat klopt er niet aan?',
          options: [
            'Het is een beschrijving van Spotify uit 2012, geen raamwerk',
            'Het is bedoeld voor bedrijven die apps bouwen, niet voor netbeheer',
            'Het is een Nexus-variant met andere namen',
            'Het mag niet gebruikt worden zonder licentie van Spotify',
          ],
          answer: 'Het is een beschrijving van Spotify uit 2012, geen raamwerk',
          why: 'Het artikel beschreef hoe Spotify op dat moment werkte en was niet bedoeld als kopieerbaar raamwerk. Het probleem is dus niet de branche, en een Nexus-variant of een licentie bestaat er niet.',
        },
        {
          q: 'Maasveld wil voor acht teams vaste rollen boven de teams, elke tien weken een gezamenlijke planning met de Business Owners, en software die meeloopt met de poorten van de hardware. Welke aanpak levert die structuur?',
          options: [
            'SAFe, met de trein en de lagen erboven',
            'Nexus, omdat dat de lichtste aanpak is',
            'Een Nexus per drie teams, naast elkaar',
            'Het Spotify-model, omdat het bij veel teams past',
          ],
          answer: 'SAFe, met de trein en de lagen erboven',
          why: 'SAFe levert de trein, de rollen boven de teams en het vaste ritme met de Business Owners. Nexus past bij het aantal teams, maar voegt alleen een integratieteam toe; een Nexus per drie teams laat de afhankelijkheden tussen de groepjes liggen, en het Spotify-model is geen raamwerk.',
        },
        {
          kind: 'all',
          q: 'Welke dingen horen bij Nexus? Kies alle juiste antwoorden.',
          options: [
            'Een RTE met Business Owners boven de teams',
            'Het Nexus Integration Team',
            'Een trein met een vast ritme van PI Planning',
            'Eén Product Owner en één backlog voor de teams',
            'Een portfoliolaag boven de teams',
          ],
          answers: [
            'Het Nexus Integration Team',
            'Eén Product Owner en één backlog voor de teams',
          ],
          why: 'Nexus voegt het Nexus Integration Team toe en houdt één Product Owner en één backlog. De RTE met Business Owners, PI Planning en de portfoliolaag horen bij SAFe.',
        },
        {
          kind: 'match',
          q: 'Koppel elke aanpak aan wat die kenmerkt.',
          pairs: [
            [
              'Nexus',
              'Een team dat het samenvoegen van het werk bewaakt',
            ],
            [
              'LeSS',
              'Niets toevoegen, maar weglaten: één van alles',
            ],
            [
              'SAFe',
              'Een trein met rollen en lagen boven de teams',
            ],
            [
              'Spotify-model',
              'Een beschrijving uit 2012, geen raamwerk',
            ],
          ],
          why: 'Nexus voegt een team toe voor het samenvoegen, LeSS laat weg, SAFe geeft de trein met lagen, en het Spotify-model is een beschrijving.',
        },
      ],
      situation: {
        scene: 'De ICT-directeur van Maasveld vraagt je: “Voor de drie teams van het aanvraagportaal vind ik een hele SAFe-trein zwaar. Wat zijn de alternatieven?”',
        ask: 'Wat zeg je?',
        model: '“Twee lichtere, allebei vanuit Scrum. Nexus: één Product Owner en één backlog, met een klein integratieteam dat elke sprint één werkend geheel bewaakt. LeSS: één Product Owner, één backlog en één sprint voor de drie, wel met teams die een klantwens van begin tot eind bouwen. Welke past, hangt af van wat jullie nu het meest hindert: samenvoegen of afhankelijkheden.”',
        rubric: [
          'Noemt Nexus en LeSS met hun kern in gewone woorden',
          'Past ze toe op drie teams op één product',
          'Koppelt de keuze aan het probleem dat het meest hindert',
        ],
        pushback: {
          lines: [
            '“Waarom niet gewoon het Spotify-model? Dat doen ze overal.”',
            '“Als we later meer teams krijgen, moeten we dan niet nu al SAFe kiezen?”',
          ],
          model: '“Het Spotify-model is een beschrijving uit 2012, geen raamwerk, dus er is niets om in te voeren. Je kunt er ideeën uit halen, meer niet. En groei komt in een andere vorm dan je verwacht. Begin lichter, en voeg structuur toe als er een probleem is dat je met de huidige aanpak niet oplost.”',
          rubric: [
            'Legt uit dat het Spotify-model geen raamwerk is',
            'Wijst op ideeën die bruikbaar zijn zonder het etiket',
            'Kiest klein beginnen boven vooraf alles inrichten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat Nexus, LeSS en SAFe elk toevoegen aan Scrum, en waarom het Spotify-model daar niet bij hoort.',
      terms: [
        {
          term: 'Nexus',
          def: 'Raamwerk van Ken Schwaber en Scrum.org voor ongeveer drie tot negen Scrum-teams die samen één product leveren.',
        },
        {
          term: 'Nexus Integration Team',
          def: 'Product Owner, Scrum Master en enkele ervaren leden die zorgen dat de Nexus elke sprint één werkend geheel oplevert.',
        },
        {
          term: 'LeSS',
          def: 'Large-Scale Scrum van Craig Larman en Bas Vodde: Scrum voor tot ongeveer acht teams, met één Product Owner, backlog en sprint.',
        },
        {
          term: 'Spotify-model',
          def: 'Beschrijving uit 2012 van hoe Spotify werkte, met squads en tribes; geen raamwerk. Een squad is een team, een tribe een groep squads.',
        },
      ],
    },
    {
      id: 'pm.scaled.less',
      gist: 'In LeSS en Nexus plannen teams samen en leveren ze één werkend geheel; feature teams halen de overdrachten tussen teams weg.',
      title: 'Één backlog, één sprint: LeSS en Nexus in de praktijk',
      pre: [
        {
          q: 'Drie teams bouwen samen aan één wens. Elk team bouwt zijn eigen stuk en geeft het dan door aan het volgende. Hoeveel overdrachten tussen teams zijn er?',
          options: [
            '4',
            '2',
            '3',
            '6',
          ],
          answer: '2',
          why: 'Drie teams achter elkaar geven twee overdrachten: van het eerste naar het tweede en van het tweede naar het derde. Een team dat de wens van begin tot eind bouwt, heeft er geen.',
        },
      ],
      parts: [
        {
          id: 'sprint',
          title: 'Eén sprint voor drie teams',
          teach: [
            'Één sprint voor drie teams werkt in LeSS zo. Eerst Sprint Planning One: vertegenwoordigers van de drie teams kiezen samen met de Product Owner welke backlogitems elk team oppakt, en zoeken gedeeld werk. Daarna houdt elk team, meestal tegelijk, Sprint Planning Two over hoe ze het doen.\n\nAan het eind is er één gezamenlijke Definition of Done en één werkend geheel.',
          ],
          why: [
            'Wie samen kiest wat elk team pakt, voorkomt dat teams hetzelfde of tegenstrijdig werk oppakken. Het hoe regelt daarna elk team zelf, want daar weet het team het meest van.',
          ],
          simpler: [
            'Denk aan de schoonmaakdag van de sportclub: de vertegenwoordigers verdelen samen welk groepje de kleedkamers, de kantine en het veld doet. Hoe het groepje het aanpakt, bepaalt het groepje zelf.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'overall',
          title: 'De Overall Retrospective',
          teach: [
            'Nieuw ten opzichte van gewone Scrum is de Overall Retrospective: de verbetersessie voor het hele systeem. Na de retrospectives van de teams komen de Product Owner, de Scrum Masters, vertegenwoordigers van de teams en eventuele managers samen voor de problemen tussen de teams.\n\nBoven acht teams is er LeSS Huge: het product wordt opgedeeld in requirement areas, klantgebieden, elk met een Area Product Owner.',
          ],
          why: [
            'Een probleem tussen teams is van niemand alleen, dus een teamretrospective lost het niet op. Daarom komen mensen uit alle teams en rollen samen die het geheel overzien.',
          ],
          simpler: [
            'Denk aan de gedeelde fietsenstalling van het appartementencomplex. Elke bewoner kan het eigen rek op orde brengen, maar de rommel bij de ingang is van niemand. Dat lost alleen de gezamenlijke vergadering op.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'nexus',
          title: 'Nexus: events erbij',
          teach: [
            'Nexus houdt de teams meer los van elkaar en voegt events toe. In Cross-Team Refinement verfijnen de teams samen het werk en zoeken ze afhankelijkheden vóórdat die in de sprint opduiken. Nexus Sprint Planning stemt het werk af. In de Nexus Daily Scrum kijken vertegenwoordigers naar het geïntegreerde resultaat.\n\nÉén Nexus Sprint Review laat het geheel zien in plaats van drie losse stukken.',
          ],
          why: [
            'Teams die los blijven, ontdekken afhankelijkheden pas laat. Extra events laten ze samen vooruitkijken en samen naar het resultaat kijken, zodat een knelpunt niet pas in de sprint opduikt.',
          ],
          simpler: [
            'Denk aan de kookclub die samen het menu doorleest voor de kookdag. Ontbreken er ingrediënten of willen gerechten dezelfde oven? Dan merken ze dat vooraf, niet pas als de pannen op het vuur staan.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'integration',
          title: 'Het integratieteam',
          teach: [
            'Het Nexus Integration Team zorgt dat elke sprint één Integrated Increment oplevert: het werkende geheel van wat alle teams maakten. Het doet niet per se zelf het integratiewerk, maar zorgt dat het gebeurt, met gereedschap, afspraken en coaching.\n\nBij Maasveld bestaat het uit de Product Owner, een Scrum Master en twee ervaren ontwikkelaars.',
          ],
          why: [
            'Als elk team alleen het eigen deel afmaakt, is niemand verantwoordelijk voor het geheel. Het integratieteam heeft die taak, ook als het niet alles zelf bouwt.',
          ],
          simpler: [
            'Denk aan de eindredactie van de schoolkrant: leerlingen schrijven hun eigen pagina’s, de eindredactie zorgt dat alles samen als krant verschijnt. Past het artikel niet, dan regelen ze dat met de schrijver.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'feature',
          title: 'Feature teams en overdrachten',
          teach: [
            'LeSS vraagt feature teams: teams die een klantwens van begin tot eind bouwen, door alle lagen. Het tegendeel is een component team, dat één onderdeel bouwt, zoals alleen de koppelingen. Bij Maasveld is Koppelvlakken zo’n team, en de melding bij congestie loopt langs Koppelvlakken, Aansluitproces en Aansluitportaal.\n\nFeature teams verminderen overdrachten maar vragen een omslag: specialisten verspreiden zich en managers verliezen hun rol als planner. Nexus vraagt dat minder.',
          ],
          why: [
            'Elke overdracht is een wachttijd en een plek waar informatie verloren gaat. Een team dat de wens van begin tot eind bouwt, heeft die overdrachten niet nodig.',
          ],
          simpler: [
            'Denk aan de kleermaker die de hele jas zelf aanpast, in plaats van mouw, zoom en knopen langs verschillende handen te sturen. Elke doorgeefronde laat de jas stilliggen.',
          ],
          example: {
            kind: 'worked',
            text: 'Het aanvraagportaal telt 3 teams van 8 mensen, dus 3 × 8 = 24 mensen: gewone LeSS, geen LeSS Huge.\n\nDe wens “Aanvrager krijgt een melding bij congestie” heeft drie bouwstukken: de koppeling met het netmodel, de aanvraagflow en het scherm. Met componentteams bouwen er 3 teams elk een stuk, met 2 overdrachten en 3 backlogs. Een feature team doet het met één team: hetzelfde team bouwt de koppeling, de aanvraagflow en het scherm, dus 0 overdrachten.\n\nDe Overall Retrospective is niet voor alle 24 mensen: de Product Owner, de 3 Scrum Masters en 1 vertegenwoordiger per team zijn er samen 1 + 3 + 3 = 7.',
          },
          pictures: [
            {
              id: 'pm.scaled.less.teams',
              alt: 'Raster dat per bouwstuk van een klantwens laat zien welk team het bouwt bij componentteams en bij een featureteam.',
            },
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een ontwikkelaar van Koppelvlakken: “Ik ben specialist in de koppeling met het netmodel. Moet ik nu ook schermen gaan bouwen?”',
      recall: [
        {
          q: 'Drie teams bouwen samen één product met LeSS. Na de sprint blijkt dat een functie in de overdracht tussen twee teams is blijven hangen. Elk team hield al zijn eigen retrospective. Waar bespreek je dit?',
          options: [
            'In de Overall Retrospective, na de teamretrospectives',
            'In de retrospective van het team waar het misging',
            'In Sprint Planning Two van de twee teams samen',
            'In de Sprint Review, met de belanghebbenden erbij',
          ],
          answer: 'In de Overall Retrospective, na de teamretrospectives',
          why: 'De Overall Retrospective volgt op de teamretrospectives en is er voor problemen tussen de teams. Een teamretrospective ziet maar één kant van de overdracht, en Sprint Planning Two gaat over hoe één team zijn werk doet.',
        },
        {
          q: 'In LeSS beginnen de drie teams aan de sprint. Wat gebeurt er in Sprint Planning One?',
          options: [
            'Elk team plant zijn eigen werk zonder de andere teams',
            'De Product Owner verdeelt het werk zonder overleg met teams',
            'Vertegenwoordigers kiezen met de Product Owner wat elk team doet',
            'De drie teams houden samen een terugblik op de vorige sprint',
          ],
          answer: 'Vertegenwoordigers kiezen met de Product Owner wat elk team doet',
          why: 'In Sprint Planning One kiezen vertegenwoordigers van de teams samen met de Product Owner welke items elk team pakt. Het hoe volgt in Sprint Planning Two, per team.',
        },
        {
          q: 'Alle drie de teams zeggen dat hun deel af is, maar het geheel werkt niet. Wie zorgt in Nexus dat er elke sprint een werkend geheel is?',
          options: [
            'Het Nexus Integration Team, met het Integrated Increment als doel',
            'De Product Owner, die de volgorde van de backlog bepaalt',
            'De teams afzonderlijk, ieder met een eigen Scrum Master en backlog',
            'De Area Product Owner van het deel dat niet werkt',
          ],
          answer: 'Het Nexus Integration Team, met het Integrated Increment als doel',
          why: 'Het Nexus Integration Team is verantwoordelijk voor één werkend geheel per sprint. De Product Owner ordent het werk maar bewaakt de integratie niet alleen, teams die elk hun eigen deel afmaken zijn juist het probleem, en een Area Product Owner hoort bij LeSS Huge.',
        },
        {
          q: 'De wens “Aanvrager ziet de bouwstatus van de aansluiting” loopt langs Koppelvlakken, Aansluitproces en Aansluitportaal en blijft in de overdracht hangen. Wat lost dat het meest rechtstreeks op?',
          options: [
            'Meer overleg tussen de drie teams in een wekelijkse sessie',
            'Een feature team dat de wens van begin tot eind bouwt',
            'Een derde Scrum Master die de overdrachten bewaakt',
            'Een langere sprint, zodat er meer tijd is voor de overdracht',
          ],
          answer: 'Een feature team dat de wens van begin tot eind bouwt',
          why: 'Een feature team haalt de overdrachten weg in plaats van ze beter te beheren. Meer overleg en een extra Scrum Master laten de afhankelijkheid bestaan.',
        },
        {
          kind: 'match',
          q: 'Koppel elk Nexus-event aan wat het doet.',
          pairs: [
            [
              'Cross-Team Refinement',
              'De teams verfijnen samen het werk en zoeken afhankelijkheden',
            ],
            [
              'Nexus Sprint Planning',
              'Het werk van de teams wordt op elkaar afgestemd',
            ],
            [
              'Nexus Daily Scrum',
              'Vertegenwoordigers kijken naar het geïntegreerde resultaat',
            ],
          ],
          why: 'Cross-Team Refinement zoekt afhankelijkheden vooraf, Nexus Sprint Planning stemt het werk af en in de Nexus Daily Scrum kijken vertegenwoordigers naar het geïntegreerde resultaat.',
        },
        {
          kind: 'all',
          q: 'Wat verandert er als je componentteams vervangt door feature teams? Kies alle juiste antwoorden.',
          options: [
            'Er komt een extra laag managers boven de teams',
            'Er zijn minder overdrachten tussen de teams',
            'Specialisten verspreiden zich over de teams',
            'Een team bouwt een klantwens van begin tot eind',
            'De teams krijgen eigen Product Owners en backlogs',
          ],
          answers: [
            'Er zijn minder overdrachten tussen de teams',
            'Specialisten verspreiden zich over de teams',
            'Een team bouwt een klantwens van begin tot eind',
          ],
          why: 'Een feature team bouwt de wens door alle lagen, dus er zijn minder overdrachten. De prijs is dat specialisten zich verspreiden. Eigen Product Owners of een laag managers horen er niet bij.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij het aanvraagportaal van Maasveld. De teamleider van Koppelvlakken hoort dat jullie LeSS bespreken en zegt: “Feature teams? Dan raakt mijn specialisme versnipperd over drie teams.”',
        ask: 'Hoe ga je in op zijn zorg?',
        model: '“Terecht punt: specialisme mag niet verdwijnen. In feature teams zit jouw kennis verspreid, maar je kunt een gemeenschap houden waar de koppelingsspecialisten samen standaarden en lastige problemen bespreken. Wat verandert, is dat een wens niet meer twee overdrachten wacht. Zullen we kijken hoeveel van jullie werk nu wacht op de andere twee teams?”',
        rubric: [
          'Neemt de zorg over specialisme serieus',
          'Biedt een concrete manier om kennis te bundelen',
          'Laat met gegevens uit de praktijk zien wat het oplevert',
        ],
        pushback: {
          lines: [
            '“Een schermenbouwer die koppelingen doet? Dat wordt kwaliteitsverlies.”',
            '“Mijn mensen willen bij elkaar zitten. Daarom werken ze hier.”',
          ],
          model: '“Niet iedereen hoeft alles te kunnen. Elk team heeft een of twee koppelingsspecialisten, die de rest genoeg leren om mee te helpen. En dat bij elkaar zitten is waardevol, daar ga ik niet aan voorbij. Laten we het met één team proberen en samen kijken wat het met kwaliteit en doorlooptijd doet.”',
          rubric: [
            'Corrigeert het misverstand dat iedereen alles moet kunnen',
            'Erkent de sociale kant van zijn zorg',
            'Stelt een kleine, omkeerbare proef voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe een sprint met drie teams verloopt in LeSS en in Nexus.',
      terms: [
        {
          term: 'Sprint Planning One',
          def: 'Eerste deel van de sprintplanning in LeSS: vertegenwoordigers van alle teams verdelen met de Product Owner de backlogitems.',
        },
        {
          term: 'Overall Retrospective',
          def: 'Verbetersessie in LeSS na de teamretrospectives, voor de problemen tussen de teams en in het hele systeem.',
        },
        {
          term: 'Cross-Team Refinement',
          def: 'Event in Nexus waarin teams samen het werk verfijnen en afhankelijkheden zoeken voordat die in de sprint opduiken.',
        },
        {
          term: 'Integrated Increment',
          def: 'Het werkende geheel van wat alle teams van een Nexus in de sprint maakten.',
        },
        {
          term: 'Feature team',
          def: 'Team dat een klantwens van begin tot eind bouwt, door alle technische lagen heen.',
        },
        {
          term: 'Component team',
          def: 'Team dat één technisch onderdeel bouwt; elke klantwens loopt dan langs meerdere teams.',
        },
      ],
    },
    {
      id: 'pm.scaled.descale',
      gist: 'Verminder eerst de afhankelijkheden voordat je coördinatie toevoegt; wie alleen namen kopieert, verandert niets aan wie beslist.',
      title: 'Eerst minder afhankelijkheden, dan pas coördineren',
      pre: [
        {
          q: 'In een SAFe-trein loopt bijna elke wens langs het ene team dat de koppelingen bouwt, dus is er veel overleg nodig. Wat pakt de oorzaak aan in plaats van het gevolg?',
          options: [
            'Een extra overleg per week tussen de teams en dat ene team',
            'Een tweede RTE die de afhankelijkheden bewaakt',
            'De koppelingen laten bouwen door de teams die ze nodig hebben',
            'Een groter bord om de afhankelijkheden op te plakken',
          ],
          answer: 'De koppelingen laten bouwen door de teams die ze nodig hebben',
          why: 'Minder afhankelijkheden is de oorzaak aanpakken. Overleg, een RTE en een bord maken de afhankelijkheid beter zichtbaar of beheersbaar, maar de wacht blijft.',
        },
      ],
      parts: [
        {
          id: 'less',
          title: 'Minder in plaats van beter',
          teach: [
            'Opschalen kent twee manieren om afhankelijkheden aan te pakken: beter coördineren, met borden, overleg en een RTE, de coördinator van de SAFe-trein, of er minder hebben. Dat laatste heet descaling, het idee achter LeSS. Minder te coördineren is beter dan beter coördineren.\n\nDe stappen: afhankelijkheden vinden, ze verminderen, wat overblijft coördineren en bijsturen. Verminderen gaat met feature teams en een eenvoudiger architectuur.',
          ],
          why: [
            'Elke afhankelijkheid die weg is, hoeft niemand meer te bewaken of te bespreken. Coördineren maakt het wachten beter beheersbaar, maar het blijft wachten.',
          ],
          simpler: [
            'Denk aan de rij bij de kassa. Meer kassiers zetten en de rijen beter bewaken helpt, maar met zelfscanners hoeft de rij niet eens te ontstaan.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'conway',
          title: 'De wet van Conway',
          teach: [
            'De wet van Conway, van Melvin Conway uit 1968, zegt waarom: organisaties ontwerpen systemen die de communicatiestructuur van de organisatie kopiëren. Een systeem met drie afdelingen krijgt drie naden. Teamindeling is dus ook ontwerp. Wil je een systeem met minder naden, zet dan de mensen die samen iets werkends opleveren in één team.',
          ],
          why: [
            'Wie met wie praat, bepaalt waar onderdelen goed op elkaar aansluiten. Waar teams weinig overleggen, ontstaat een naad in het systeem.',
          ],
          simpler: [
            'Denk aan de quilt waar de leden van de naaiclub elk vierkanten naaien. Waar de vierkanten aan elkaar komen, zie je de naden en de verschillende steken. De quilt laat zien hoe de club samenwerkt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'links',
          title: 'Eigen koppelingen bouwen',
          teach: [
            'Bij Maasveld bouwt Koppelvlakken de koppelingen met GIS, netmodel en werkbeheer voor alle teams. Dat is efficiënt voor de specialisten maar elke wens loopt er langs. Descalen kan: laat elk team de eigen koppeling bouwen, met een kleine gemeenschap van specialisten die de standaarden bewaakt. Dat kost iets, want specialisme versnippert en dubbel werk ligt op de loer.',
          ],
          why: [
            'Als alle teams langs één team lopen, bepaalt de rij bij dat team de snelheid. Bouwt elk team de eigen koppeling, dan verdwijnt de rij, maar specialisten raken verspreid.',
          ],
          simpler: [
            'Denk aan de wasstraat waar alle auto’s door dezelfde borstels moeten. Zet je emmers en sponzen bij de huizen, dan wast elk gezin de eigen auto. Het gezamenlijke kaartje met tips houdt de kwaliteit gelijk.',
          ],
          pictures: [
            {
              id: 'pm.scaled.descale.order',
              alt: 'Stroom van vier stappen: afhankelijkheden vinden, ze verminderen, wat overblijft coördineren en bijsturen.',
            },
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'spotify',
          title: 'Wat het Spotify-verhaal leert',
          teach: [
            'Het Spotify-verhaal is vooral een waarschuwing. Het artikel van Henrik Kniberg en Anders Ivarsson (2012) beschreef zelf een momentopname, geen model om te kopiëren. Chapters zijn vakgroepen binnen een tribe, guilds vrijwillige gemeenschappen; wie in een squad werkt, heeft de lijnmanager in de chapter, dus een matrixorganisatie. Oud-medewerker Jeremiah Lee betoogde in 2020 dat het model ook bij Spotify zelf meer ideaal dan dagelijkse praktijk was, en dat een matrix snel onduidelijk maakt wie waarover beslist.',
          ],
          why: [
            'Een beschrijving van een moment zegt weinig over wat er daarna gebeurde. Een matrix geeft mensen meer dan een lijn, en zonder duidelijke afspraken weet niemand wie over prioriteiten beslist.',
          ],
          simpler: [
            'Denk aan de voetballer met speelrechten bij verschillende clubs. Plannen die op dezelfde zaterdag wedstrijden, dan weet niemand welke club mag beslissen.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'copy',
          title: 'Namen kopiëren helpt niet',
          teach: [
            'Dat is ook de valkuil van kopiëren: de namen veranderen, het beslissen niet. Een holding die haar vier ICT-afdelingen “tribes” noemt, met dezelfde managers en dezelfde manier van taken uitdelen, heeft niets gedescaled.\n\nBruikbaar blijft: kleine teams met een duidelijke missie en kennisgemeenschappen over teams heen. Een scherpe vraag: welk probleem wil je oplossen?',
          ],
          why: [
            'Namen veranderen niets aan wie beslist of wie met wie praat. Zonder dat verandert het systeem niet, dus een nieuw etiket verandert de inhoud niet.',
          ],
          simpler: [
            'Denk aan de keukenkast waar nieuwe etiketten op de potten zijn geplakt. In de potten zit nog hetzelfde. Nieuwe etiketten maken de inhoud niet anders.',
          ],
          example: {
            kind: 'faded',
            text: 'De holding waar Maasveld onder valt voert “het Spotify-model” in voor haar ICT. Na een halfjaar zie je dit.\n\nDe vier oude afdelingen heten nu tribes, met dezelfde managers. Teams heten squads maar krijgen hun taken nog steeds van de afdelingsmanager.\n\nChapter leads zijn benoemd, maar niemand weet of zij of de tribe lead beslist over prioriteiten. De guilds kwamen twee keer bij elkaar en zijn daarna gestopt.',
            ask: 'Wat is er misgegaan, en wat pak je als eerste aan?',
            reveal: 'Alleen de namen zijn veranderd: dezelfde managers en dezelfde manier van taken uitdelen, dus er is niets gedescaled. De matrix is onduidelijk, de bekende valkuil van een matrix zonder heldere zeggenschap. Eerst: per squad een duidelijke missie en één persoon die over prioriteiten beslist, en vastleggen wat de chapter lead wel en niet doet. Daarna kijken welke afhankelijkheden blijven en die coördineren. Guilds zijn vrijwillig; dat ze stoppen is niet erg zolang er een plek is om vakkennis te delen.',
          },
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort bij de koffieautomaat van de holding: “Ik zit nu in squad Delta van tribe Noord. Maar mijn baas is nog steeds Henk.”',
      recall: [
        {
          kind: 'best',
          q: 'Het team dat alle koppelingen bouwt, is een knelpunt voor de andere teams. De Product Owners willen die specialisten bij elkaar houden voor de kwaliteit. Wat is de beste eerste stap tegen het knelpunt?',
          options: [
            'Een proef: één team bouwt zijn eigen koppeling zelf',
            'Een extra planningsbord met de koppelingen erop',
            'De specialisten over de teams verdelen en hun team opheffen',
            'Een SAFe-laag toevoegen die de koppelingen coördineert',
          ],
          answer: 'Een proef: één team bouwt zijn eigen koppeling zelf',
          close: 'De specialisten over de teams verdelen en hun team opheffen',
          why: 'Een proef verlaagt de afhankelijkheid en laat zien wat het specialisme kost. Meteen opheffen kan als het bewijs er al ligt, maar het versnippert de specialisten voordat je weet of dat werkt.',
        },
        {
          q: 'Drie afdelingen van een netbeheerder bouwen elk een deel van een systeem en overleggen zelden. Wat voorspelt de wet van Conway voor dat systeem?',
          options: [
            'Een naadloos geheel, want de afdelingen leveren op dezelfde datum',
            'Minder naden, want afdelingen met eigen werk lopen elkaar niet in de weg',
            'Naden op de grenzen tussen de afdelingen, want daar wordt weinig overlegd',
            'Niets te voorspellen, want de wet gaat over code',
          ],
          answer: 'Naden op de grenzen tussen de afdelingen, want daar wordt weinig overlegd',
          why: 'Conway koppelt het systeem aan de communicatiestructuur: waar afdelingen weinig praten, ontstaat een naad. De wet gaat over organisaties, niet alleen over code.',
        },
        {
          q: 'Een klant wil squads en chapters invoeren en wijst op het Spotify-artikel. Welke les uit het Spotify-artikel en de kritiek van Jeremiah Lee (2020) neem je als adviseur mee?',
          options: [
            'Squads van acht mensen zijn te klein om iets op te leveren',
            'Chapters werken beter zonder lijnmanager en zonder chapter lead',
            'Het was een momentopname en bij Spotify zelf meer ideaal dan dagelijkse praktijk',
            'Guilds moeten verplicht zijn en een vaste agenda hebben om te slagen',
          ],
          answer: 'Het was een momentopname en bij Spotify zelf meer ideaal dan dagelijkse praktijk',
          why: 'Het artikel noemde zichzelf een momentopname, en volgens Lee was het model ook bij Spotify zelf meer ideaal dan praktijk. Over de grootte van squads of verplichte guilds zeggen ze niets.',
        },
        {
          q: 'In SAFe maak je bij de planning zichtbaar welk team op welk team wacht. Een collega zegt dat je die afhankelijkheden daarom niet meer hoeft te verminderen (descaling). Wat is het sterkste tegenargument?',
          options: [
            'Zichtbaar maken haalt de wacht niet weg, verminderen wel',
            'SAFe staat descaling niet toe, dus het past er niet in',
            'Descaling is goedkoper, dus beter dan coördineren',
            'Zichtbaar maken kost te veel tijd in PI Planning',
          ],
          answer: 'Zichtbaar maken haalt de wacht niet weg, verminderen wel',
          why: 'Coördineren maakt afhankelijkheden beheersbaar, maar het team wacht nog steeds. Descaling is niet altijd beter: het kost specialisme, en SAFe sluit het niet uit.',
        },
        {
          kind: 'order',
          q: 'Een trein wil dat teams minder op elkaar hoeven te wachten (descaling). Zet de stappen in de goede volgorde.',
          items: [
            'Afhankelijkheden vinden',
            'Ze verminderen',
            'Wat overblijft coördineren',
            'Bijsturen',
          ],
          why: 'Je moet eerst zien wat afhankelijk is, dan haal je weg wat kan, daarna regel je wat blijft, en tot slot stuur je bij.',
        },
        {
          kind: 'all',
          q: 'Welke uitspraken over het Spotify-verhaal uit het artikel van 2012 kloppen? Kies alle juiste antwoorden.',
          options: [
            'Squads moeten uit acht mensen bestaan',
            'Het artikel uit 2012 beschreef een momentopname',
            'Chapters zijn vakgroepen binnen een tribe',
            'De lijnmanager van een squad zit buiten de chapter',
            'Guilds zijn vrijwillige gemeenschappen',
          ],
          answers: [
            'Het artikel uit 2012 beschreef een momentopname',
            'Chapters zijn vakgroepen binnen een tribe',
            'Guilds zijn vrijwillige gemeenschappen',
          ],
          why: 'Het artikel beschreef de werkwijze van dat moment, met chapters als vakgroepen en guilds als vrijwillige gemeenschappen. Een vaste squadgrootte of een lijnmanager buiten de chapter hoort er niet bij.',
        },
        {
          q: 'Een bedrijf wil elementen uit het Spotify-model overnemen. Welke vraag stel je als eerste?',
          options: [
            'Welke namen gebruikt het model voor de teams?',
            'Welk probleem willen wij ermee oplossen?',
            'Hoeveel mensen werkten er in 2012 bij Spotify?',
            'Welk bedrijf past het model nu nog toe?',
          ],
          answer: 'Welk probleem willen wij ermee oplossen?',
          why: 'De vraag naar het probleem toetst of een onderdeel iets oplost dat je hebt. Namen, aantallen of wie het nog gebruikt zeggen daar niets over.',
        },
      ],
      situation: {
        scene: 'De ICT-directeur van de holding wil alle afdelingen tribes noemen en vraagt je het plan uit te rollen. Hij zegt: “Iedereen kent het Spotify-model, dus de mensen snappen het meteen.”',
        ask: 'Wat zeg je, zonder zijn enthousiasme te smoren?',
        model: '“Goed dat je iets wilt veranderen. Voordat we namen kiezen: welk probleem los je op? Wachten teams op elkaar, dan helpt het verminderen van afhankelijkheden. Het artikel zelf beschreef een momentopname, en een oud-medewerker betoogde later dat het model ook bij Spotify meer ideaal dan praktijk was. Laten we de ideeën gebruiken, niet het etiket.”',
        rubric: [
          'Begint bij het probleem in plaats van de oplossing',
          'Koppelt bruikbare ideeën aan concrete problemen',
          'Noemt de bekende valkuilen zonder te preken',
        ],
        pushback: {
          lines: [
            '“Maar het werkt bij Spotify toch? Ze zijn enorm gegroeid.”',
            '“Mijn mensen vinden die namen leuk. Dat geeft energie.”',
          ],
          model: '“Spotify groeide, maar het artikel noemde zichzelf een momentopname, en groei bewijst niet dat juist dit model de oorzaak was. Namen mogen, als ze energie geven. Mijn zorg is alleen dat de namen veranderen en het beslissen niet. Laten we per team vastleggen wie over prioriteiten beslist.”',
          rubric: [
            'Nuanceert het succesverhaal met wat bekend is',
            'Laat de namen toe, maar richt zich op de inhoud',
            'Stelt een concrete eerste stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je eerst afhankelijkheden vermindert en pas daarna coördineert, met een voorbeeld van Maasveld.',
      terms: [
        {
          term: 'Descaling',
          def: 'Eerst afhankelijkheden verminderen, met feature teams en eenvoudiger architectuur, voordat je coördinatie toevoegt.',
        },
        {
          term: 'Wet van Conway',
          def: 'Organisaties ontwerpen systemen die de communicatiestructuur van de organisatie kopiëren (Melvin Conway, 1968).',
        },
        {
          term: 'Chapter',
          def: 'Groep mensen met hetzelfde vak binnen een tribe; de chapter lead is hun lijnmanager.',
        },
        {
          term: 'Guild',
          def: 'Vrijwillige gemeenschap over de hele organisatie rond een onderwerp, zoals testautomatisering.',
        },
        {
          term: 'Matrixorganisatie',
          def: 'Organisatie waarin je dagelijks voor het ene team werkt en een baas in een andere lijn hebt.',
        },
      ],
    },
    {
      id: 'pm.scaled.critique',
      gist: 'Het bewijs voor SAFe is mager en elk raamwerk kan een cargo cult worden; oordeel op wat je ziet, niet op de vormen.',
      title: 'Kritiek op SAFe, eerlijk gewogen',
      pre: [
        {
          q: 'Een agile coach zegt in de stuurgroep van Maasveld: “SAFe is gewoon waterval in een agile jasje.” Wat is de beste reactie van een adviseur?',
          options: [
            'Hem gelijk geven: SAFe is geen goed idee',
            'Vragen waar hij dat aan ziet, en dat zelf nagaan',
            'Hem tegenspreken: SAFe werkt als je het goed doet',
            'Het onderwerp laten rusten tot de volgende stuurgroep',
          ],
          answer: 'Vragen waar hij dat aan ziet, en dat zelf nagaan',
          why: 'De kritiek heeft echte punten, maar of ze opgaan hangt af van hoe SAFe is ingevoerd. Zoek het bewijs in de organisatie zelf.',
        },
      ],
      parts: [
        {
          id: 'points',
          title: 'Kritiek en de meest gehoorde punten',
          teach: [
            'Kritiek op SAFe is zo oud als SAFe. In 2013 schreef Ken Schwaber, mede-bedenker van Scrum, een scherp blog met de titel “unSAFe at any speed”. In 2018 sprak Martin Fowler, een van de opstellers van het Agile Manifesto, over het Agile Industrial Complex: een industrie die methodes aan mensen oplegt in plaats van teams zelf te laten kiezen.',
            'De meest gehoorde punten: SAFe is groot en voegt veel rollen toe boven de teams. Het wordt vaak van bovenaf ingevoerd, wat botst met het agile idee van zelfsturing. PI Planning, de gezamenlijke planning van de trein, kan een mini-waterval worden als het plan voor tien weken als belofte wordt behandeld. En er zit een groot certificeringsbedrijf achter, wat critici een belangenconflict vinden: wie het raamwerk verkoopt, beoordeelt ook of het werkt.',
          ],
          why: [
            'Kritiek van de bedenkers van agile laat zien waar het raamwerk kan schuren met de agile gedachte. Het zijn aanwijzingen waar je moet kijken, geen vonnis over elke invoering.',
            'Een plan voor tien weken dat als belofte wordt behandeld, laat geen ruimte om bij te sturen. Dan beslist het plan in plaats van wat de teams leren, en dat is een mini-waterval.',
          ],
          simpler: [
            'Denk aan het weerbericht voor het uitje: wie de voorspelling als belofte leest en niets meer bijstelt, staat straks met de picknickmand in de regen.',
            'Denk aan de huisregels die de verhuurder zonder overleg over de bewoners uitvaardigt. Het zijn er veel, ze komen van boven, en wie ze bedenkt, beoordeelt ook of ze werken.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'fair',
          title: 'De eerlijke tegenkant',
          teach: [
            'De eerlijke tegenkant: in grote organisaties met veel afhankelijkheden, vaak met hardware, regelgeving en leveranciers, helpt een vast ritme en een gezamenlijke planning. SAFe geeft managers een duidelijke rol, wat invoering makkelijker maakt dan aanpakken die managers vooral wegdenken.\n\nHet bewijs is wel mager. Een literatuuroverzicht uit 2018 van Putta, Paasivaara en Lassenius vond vooral positieve ervaringen, maar veel bronnen waren ervaringsverslagen buiten de wetenschap, en een deel kwam van SAFe-partijen zelf.',
          ],
          why: [
            'Hoe meer teams van elkaar afhangen, hoe meer een vast ritme en gezamenlijke planning opleveren. Het bewijs dat dit werkt is beperkt: veel bronnen zijn ervaringsverslagen, deels van SAFe-partijen zelf.',
          ],
          simpler: [
            'Denk aan de vuilophaaldienst: in de grote stad helpen vaste routes en dagen, omdat veel wijken van dezelfde wagens afhangen. In het kleine dorp is dat veel te veel regelwerk.',
          ],
          ask: [
            'r1',
            'r4',
            'r5',
          ],
        },
        {
          id: 'maasveld',
          title: 'Wat dit voor Maasveld betekent',
          teach: [
            'Bij Maasveld komt dat samen. De afhankelijkheden zijn echt: acht teams, een leverancier, een toezichthouder. Dat pleit voor SAFe. Maar wie vooral coördineert zonder afhankelijkheden te verminderen, bouwt aan de organisatie. De vraag is dus niet SAFe of niet, maar welk deel van het raamwerk een probleem oplost dat je hebt, en welk deel alleen vorm is.',
          ],
          why: [
            'Een raamwerk is een pakket van onderdelen. Het ene onderdeel lost een echte afhankelijkheid op, het andere is alleen vorm, dus je beoordeelt ze per onderdeel.',
          ],
          simpler: [
            'Denk aan het inpakken voor het strand: de handdoek en de zonnebrand neem je mee, de skischoenen laat je thuis. Je kijkt per ding of het iets oplost.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'cargo',
          title: 'Cargo cult en eigen oordeel',
          teach: [
            'De grootste valkuil is een cargo cult: de vormen kopiëren, zoals borden, events en titels, zonder de werking erachter. Dat kan met elk raamwerk.\n\nOordeel op wat je ziet. Komen teams zelf tot hun plan? Wordt er elke iteratie iets werkends geïntegreerd en getoond? Verandert het plan als er iets geleerd wordt? Een scherpe vraag: wat hebben jullie de laatste PI geleerd dat het plan veranderde?',
          ],
          why: [
            'Borden, events en titels zijn zichtbaar, maar zeggen niet of ze werken. Daarom kijk je naar wat er verandert door wat teams leren, want dat is de werking achter de vorm.',
          ],
          simpler: [
            'Denk aan het scheidsrechtersshirt met fluitje bij wie de spelregels niet kent. Het ziet er goed uit, maar de wedstrijd loopt toch uit de hand.',
          ],
          example: {
            kind: 'faded',
            text: 'Je beoordeelt na een jaar de SAFe-invoering bij Maasveld. Je ziet drie dingen.\n\nPI Planning wordt gehouden, maar de features en datums staan vooraf vast in een jaarplan van de directie.\n\nDe confidence vote is altijd 4 of hoger; wie een 2 steekt, wordt na afloop door de eigen manager aangesproken.\n\nElke iteratie wordt wel een werkend, geïntegreerd systeem getoond in de System Demo, en twee keer leidde dat tot een andere volgorde van features.',
            ask: 'Welke kritiekpunten op SAFe gaan hier op, en wat werkt wel?',
            reveal: 'Het jaarplan van de directie maakt PI Planning tot een formaliteit: de mini-waterval die critici noemen. De confidence vote is geen echte stemming meer als een lage stem gevolgen heeft; het plan is dan van bovenaf opgelegd. Wat wel werkt: elke iteratie een geïntegreerd systeem tonen en het plan twee keer aanpassen op wat er geleerd werd. Advies: houd die integratie en demo, en geef de teams echte ruimte in het plan, met veiligheid om twijfel te uiten.',
          },
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort van een senior ontwikkelaar: “We hebben SAFe, dus we zijn agile. Staat in het jaarverslag.”',
      recall: [
        {
          q: 'Het opleidingsbureau dat Maasveld inhuurde, adviseert ook of SAFe werkt. Welk kritiekpunt op SAFe klopt hier het meest?',
          options: [
            'Het is een zwaar raamwerk met veel extra rollen boven de teams',
            'Het bedrijf dat het raamwerk verkoopt, beoordeelt ook of het werkt',
            'PI Planning wordt een mini-waterval als het plan een belofte is',
            'Het wordt van bovenaf ingevoerd, tegen zelfsturing in',
          ],
          answer: 'Het bedrijf dat het raamwerk verkoopt, beoordeelt ook of het werkt',
          why: 'Wie het raamwerk verkoopt en ook beoordeelt of het werkt, heeft een belang: dat is het belangenconflict dat critici noemen. De andere punten gaan over omvang, planning en invoering van bovenaf.',
        },
        {
          q: 'De agile coach zegt dat het bewijs voor SAFe overtuigt, want de meeste gepubliceerde ervaringen zijn positief. Wat mist er in dat argument?',
          options: [
            'Dat de meeste gepubliceerde ervaringen over software gaan, niet over hardware',
            'Dat een literatuuroverzicht niets kan onderbouwen',
            'Dat een deel van de positieve bronnen van SAFe-partijen zelf komt',
            'Dat de ervaringen te oud zijn om nog te gelden',
          ],
          answer: 'Dat een deel van de positieve bronnen van SAFe-partijen zelf komt',
          why: 'In het overzicht uit 2018 kwam een deel van de bronnen van SAFe-partijen zelf, en wie het verkoopt is geen onafhankelijke bron. Dat maakt het bewijs mager, niet waardeloos.',
        },
        {
          kind: 'best',
          q: 'Na een jaar ziet de stuurgroep van Maasveld weinig verbetering. De agile coach wil stoppen met SAFe, de RTE wil doorgaan. Wat is de beste volgende stap voor een adviseur?',
          options: [
            'Nagaan welk deel een echt probleem oplost en welk deel alleen vorm is',
            'Nu om een besluit vragen, anders blijft de organisatie maanden hangen',
            'De coach laten bewijzen dat SAFe in zijn praktijk niet werkt',
            'De RTE laten uitleggen waarom het in zijn ogen wel werkt',
          ],
          answer: 'Nagaan welk deel een echt probleem oplost en welk deel alleen vorm is',
          close: 'Nu om een besluit vragen, anders blijft de organisatie maanden hangen',
          why: 'Beide kanten hebben een punt, en de waarneming laat zien waar. Een besluit nu kan nodig zijn als de kosten oplopen, maar zonder die waarneming kies je op meningen.',
        },
        {
          q: 'Bij Maasveld staan de borden, events en titels er, maar het plan verandert nooit door wat teams leren. Hoe noem je dat, en wat vraag je als eerste?',
          options: [
            'Cargo cult; wat de laatste PI het plan deed veranderen',
            'Water-Scrum-Fall; wat de poortcriteria zijn',
            'Descaling; hoeveel afhankelijkheden er nog zijn',
            'Agile Industrial Complex; wie de training verkocht heeft',
          ],
          answer: 'Cargo cult; wat de laatste PI het plan deed veranderen',
          why: 'De vormen zijn gekopieerd zonder de werking: een cargo cult. De vraag of het plan verandert op wat er geleerd is, toetst de werking. De andere begrippen gaan over poorten, afhankelijkheden en gezag.',
        },
        {
          q: 'Ook wie kritisch is op SAFe, kan zien wanneer een vast ritme en gezamenlijke planning helpen. Wanneer helpen die het meest?',
          options: [
            'Bij een klein team dat software bouwt zonder leveranciers',
            'Bij een organisatie die managers buiten het werk wil houden',
            'Bij teams die zelf kiezen wanneer ze samen plannen',
            'Bij veel teams met hardware, regelgeving en leveranciers',
          ],
          answer: 'Bij veel teams met hardware, regelgeving en leveranciers',
          why: 'In grote organisaties met veel afhankelijkheden helpt een vast ritme met gezamenlijke planning. Een klein softwareteam heeft die structuur niet nodig, en SAFe houdt managers juist in beeld.',
        },
        {
          kind: 'match',
          q: 'Er is kritiek op SAFe en er is onderzoek naar gedaan. Koppel elke bron aan wat die liet zien.',
          pairs: [
            [
              'Ken Schwaber',
              'Een blog uit 2013: “unSAFe at any speed”',
            ],
            [
              'Martin Fowler',
              'Een waarschuwing voor het Agile Industrial Complex (2018)',
            ],
            [
              'Putta, Paasivaara en Lassenius',
              'Een literatuuroverzicht uit 2018 met mager bewijs',
            ],
          ],
          why: 'Schwaber schreef het blog “unSAFe at any speed”, Fowler waarschuwde in 2018 voor het Agile Industrial Complex, en Putta en collega’s vonden in 2018 vooral ervaringsverslagen, deels van SAFe-partijen.',
        },
        {
          kind: 'all',
          q: 'Je wilt weten of een organisatie alleen de vormen van agile heeft overgenomen, zonder de werking (cargo cult). Welke vragen helpen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Hoeveel borden hangen er in de teamruimte?',
            'Komen de teams zelf tot hun plan?',
            'Wordt er per iteratie iets werkends geïntegreerd en getoond?',
            'Hoeveel mensen hebben een certificaat?',
            'Verandert het plan als er iets geleerd wordt?',
            'Welke titels staan er op de visitekaartjes?',
          ],
          answers: [
            'Komen de teams zelf tot hun plan?',
            'Wordt er per iteratie iets werkends geïntegreerd en getoond?',
            'Verandert het plan als er iets geleerd wordt?',
          ],
          why: 'Een cargo cult kopieert de vorm, dus tellen van borden, certificaten of titels toetst niets. De werking blijkt uit eigen plannen, geïntegreerd werk en een plan dat verandert door wat geleerd wordt.',
        },
      ],
      situation: {
        scene: 'In de stuurgroep van Maasveld zegt een externe agile coach: “SAFe is waterval in een agile jasje, we moeten ermee stoppen.” Sanne Willemsen, de RTE, kijkt jou aan en zegt: “Jij hebt het een halfjaar meegemaakt. Wat vind jij?”',
        ask: 'Hoe geef je een eerlijk, onderbouwd antwoord?',
        model: '“Allebei hebben een punt. Ik zie dat de features vooraf in het jaarplan staan, en dan is PI Planning vooral invullen: dat is de mini-waterval waar de coach het over heeft. Maar ik zie ook dat we elke twee weken een werkend systeem zien, en dat hadden we eerst niet. Mijn voorstel: niet stoppen, wel het jaarplan losser maken, zodat teams echt kunnen plannen. Over twee PI’s kijken we of het plan dan vaker verandert op wat we leren.”',
        rubric: [
          'Geeft beide kanten een eerlijk punt, met waarnemingen',
          'Doet een concreet voorstel in plaats van een oordeel',
          'Spreekt een meetbaar moment af om te evalueren',
        ],
        pushback: {
          lines: [
            '“Je zit op twee gedachten. Kies nou gewoon.”',
            '“Jij bent junior. De coach heeft twintig jaar ervaring.”',
          ],
          model: '“Ik kies: doorgaan, maar het jaarplan aanpassen. Dat is geen twijfel, dat is wat ik zie. En de coach heeft veel ervaring, daar leer ik van. Mijn punt is gebaseerd op wat er hier de laatste zes maanden gebeurde, en dat kan iedereen nagaan in de PI-plannen en de demo’s.”',
          rubric: [
            'Maakt een duidelijke keuze als daarom gevraagd wordt',
            'Erkent de ervaring van de ander zonder terug te krabbelen',
            'Verwijst naar controleerbaar bewijs',
          ],
        },
      },
      sayIt: 'Geef in 60 seconden de twee sterkste kritiekpunten op SAFe en de twee sterkste argumenten ervoor, met een voorbeeld van Maasveld.',
      terms: [
        {
          term: 'Agile Industrial Complex',
          def: 'Term van Martin Fowler (2018) voor een industrie die agile methodes aan mensen oplegt in plaats van teams zelf te laten kiezen.',
        },
        {
          term: 'Cargo cult',
          def: 'De vormen van een werkwijze kopiëren, zoals borden en titels, zonder de werking erachter.',
        },
        {
          term: 'Mini-waterval',
          def: 'Een plan voor tien weken dat als belofte wordt behandeld, zodat leren het plan niet meer verandert.',
        },
      ],
    },
  ],
};

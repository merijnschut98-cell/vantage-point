// pm.scaled (Nederlands): Opschalen: SAFe en verder: SAFe-basis, portfolio en Lean budgets, hardware en software samen (stage-gate plus agile), en andere wegen om op te schalen met de kritiek.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Acht goede Scrum-teams lopen vast op afhankelijkheden; een trein met vaste rollen en een vast ritme laat ze als één geheel leveren.',
      title: 'Van acht teams één trein',
      pre: [
        {
          q: 'Acht teams bouwen samen één systeem. Elk team maakt zijn eigen planning en kijkt niet naar die van de anderen. Wat gaat dan het eerst mis?',
          options: [
            'De teams zijn te klein om hun eigen werk goed te doen',
            'Er is zoveel overleg dat de teams niet aan bouwen toekomen',
            'Een team wacht op een ander, en niemand zag dat aankomen',
            'De klant krijgt te vaak iets te zien dat nog niet af is',
          ],
          answer: 'Een team wacht op een ander, en niemand zag dat aankomen',
          why: 'Team A rekent op iets van team B, maar B heeft het voor volgende maand gepland. Niemand ziet dat tot A stilstaat. Met meer teams gaat het dus vooral om op tijd laten zien wie op wie wacht. Dat heet een afhankelijkheid.',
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
          q: 'Teams plannen steeds acht weken vooruit, in rondes van twee weken. De laatste ronde is niet om te bouwen, maar om terug te kijken en opnieuw te plannen. Hoeveel rondes blijven er over om te bouwen?',
          options: [
            '4',
            '3',
            '6',
            '2',
          ],
          answer: '3',
          why: '8 / 2 = 4 rondes, en 4 − 1 = 3. Vergeet je die laatste ronde, dan beloof je een derde te veel. In SAFe heet zo’n periode van acht tot twaalf weken een PI, en de laatste ronde de IP-iteratie.',
        },
        {
          q: 'Een bedrijf werkt met SAFe. Drie van de acht teams wachten al dagen op elkaar. Een collega brengt ze bij elkaar en regelt dat het werk weer doorgaat. Welke rol past daar het best bij?',
          options: [
            'Product Management, dat de features voor de teams kiest',
            'Business Owner, een manager die op het resultaat let',
            'Scrum Master, de coach van een Scrum-team',
            'Release Train Engineer, de coach van de trein',
          ],
          answer: 'Release Train Engineer, de coach van de trein',
          why: 'De acht teams samen heten in SAFe een trein. Problemen tussen teams blijven snel liggen, omdat iedereen denkt dat een ander het oplost. Daar is deze rol voor. Een Scrum Master haalt ook obstakels weg, maar voor zijn eigen team. De andere twee gaan over de inhoud en de opbrengst.',
        },
        {
          q: 'Acht teams werken in perioden van tien weken. In de laatste twee weken staat geen bouwwerk gepland. Een manager wil die weken gebruiken voor werk dat niet af kwam. Waar zijn ze vooral voor bedoeld?',
          options: [
            'Om werk af te maken dat in de weken ervoor bleef liggen',
            'Om iedereen tegelijk op vakantie te laten gaan',
            'Om de software van de teams nog een keer extra te testen',
            'Om terug te kijken, te verbeteren en samen te plannen',
          ],
          answer: 'Om terug te kijken, te verbeteren en samen te plannen',
          why: 'Vul je de weken met achterstallig werk, dan is er geen tijd om te kijken waaróm het niet af kwam. Volgende keer loopt het dan weer uit. Een beetje opvangen mag, maar het mag niet het plan zijn. SAFe noemt dit de IP-iteratie.',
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
          why: 'Zoveel mensen kun je nog samen in één zaal laten plannen, en ze kunnen elkaar nog kennen. Met tien mensen heb je één team, dus dan is er niets af te stemmen. Met honderden wordt samen plannen te rommelig, en splits je de groep.',
        },
        {
          kind: 'all',
          q: 'Meer teams bouwen samen één website. Soms kan een team niet verder voordat een ander team iets af heeft. Dat heet een afhankelijkheid. In welke situaties is daar sprake van? Kies alle juiste antwoorden.',
          options: [
            'Team A kan pas testen als team B de koppeling klaar heeft',
            'Team A en team B houden hun demo in dezelfde zaal',
            'Het scherm van team A blijft leeg tot team B de gegevens levert',
            'Team A heeft meer werk dan het in twee weken af kan maken',
            'Team A wil zijn eigen werk in een andere volgorde doen',
          ],
          answers: [
            'Team A kan pas testen als team B de koppeling klaar heeft',
            'Het scherm van team A blijft leeg tot team B de gegevens levert',
          ],
          why: 'In beide gevallen kan het ene team zijn best doen en toch niet verder. Dat los je dus samen op, door af te spreken wie wat wanneer af heeft. Te veel eigen werk of een andere volgorde kan een team zelf oplossen.',
        },
        {
          kind: 'match',
          q: 'Acht teams bouwen samen één product en verdelen wie wat beslist. In SAFe zijn daar vier rollen voor. Wie neemt welk besluit?',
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
          why: 'Zo beslist steeds degene die het overziet. Product Management kijkt over alle teams heen, de Product Owner alleen naar het eigen team. De System Architect ziet of de techniek past, en de Business Owners weten wat het de klant en het bedrijf waard is.',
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
          q: 'Acht teams bouwen samen één product. Twee dagen lang plannen alle zestig mensen samen de komende tien weken. Dat kost veel tijd. Wat is het belangrijkste dat ze ervoor terugkrijgen?',
          options: [
            'Een lijst per persoon met de taken voor de komende tien weken',
            'Een plan dat haalbaar is, omdat teams zien wie op wie wacht',
            'Een contract met de directie over het geld voor het product',
            'Een nieuwe verdeling van de zestig mensen over de acht teams',
          ],
          answer: 'Een plan dat haalbaar is, omdat teams zien wie op wie wacht',
          why: 'Als elk team apart plant, merk je pas halverwege dat het ene team op het andere wacht. Zitten ze bij elkaar, dan is dat in een kwartier geregeld. Taken per persoon verdelen teams onderweg zelf. In SAFe heet dit PI Planning.',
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
          q: 'Zestig mensen maakten samen een plan voor tien weken. Aan het eind steekt iedereen één tot vijf vingers op: hoeveel vertrouwen heb je erin? Gemiddeld is het 3,4, maar één persoon steekt er twee op. Wat gebeurt er nu?',
          why: 'Die ene persoon ziet misschien iets wat de rest mist, zoals een leverancier die niet op tijd is. Nu kun je het plan nog aanpassen. Het gemiddelde verbergt zo’n zorg. In SAFe heet dit vingers opsteken de confidence vote. Steken alle zestig meteen vijf vingers op, dan wil de zaal misschien vooral naar huis.',
          options: [
            'De directie beslist of het plan zo door kan gaan',
            'Die persoon vertelt de groep waarover hij zich zorgen maakt',
            'Het plan gaat door, want het gemiddelde is hoog genoeg',
            'De groep begint opnieuw, want niet iedereen is het eens',
          ],
          answer: 'Die persoon vertelt de groep waarover hij zich zorgen maakt',
        },
        {
          q: 'Een team haalt 25 punten werk per ronde van twee weken. Er komen vier rondes aan. Het team houdt 20% vrij voor storingen. Hoeveel punten kan het inplannen?',
          options: [
            '100',
            '120',
            '80',
            '125',
          ],
          answer: '80',
          why: '4 × 25 = 100 punten, en 100 × 0,8 = 80. Vul je alle 100, dan valt bij de eerste storing al iets om wat je beloofd had. Met 20 punten ruimte kun je een storing opvangen en toch leveren.',
        },
        {
          q: 'Een team kan 96 punten werk aan, maar plande er 110. Doel A kost 40 punten en is 9 waard, B kost er 14 en is 8 waard, C kost er 20 en is 3 waard. Welk doel belooft het team niet?',
          options: [
            'Doel A, want dat kost het team het meeste werk',
            'Doel B, want dan komt de rest op 96 punten uit',
            'Doel C, want dat is voor het bedrijf het minst waard',
            'Geen doel, want het team kan iets harder werken',
          ],
          answer: 'Doel C, want dat is voor het bedrijf het minst waard',
          why: 'Komt er iets niet af, dan wil je dat het minst belangrijke afvalt. B weghalen rekent mooi uit, maar B is bijna het belangrijkste. Harder werken is geen plan. Het team probeert C nog wel, maar niemand rekent erop. In SAFe heet dit een uncommitted objective.',
        },
        {
          q: 'Acht teams plannen samen. Eén team kan een onderdeel pas in week zes leveren. Iedereen vindt dat vervelend, maar het is te overzien en ze doen er verder niets aan. Ze zetten bij elk risico wat ermee gebeurt. Wat zetten ze hier?',
          options: [
            'Resolved: het probleem is opgelost',
            'Owned: iemand gaat er nog achteraan',
            'Accepted: we leven bewust met het risico',
            'Mitigated: we maakten het risico kleiner',
          ],
          answer: 'Accepted: we leven bewust met het risico',
          why: 'Er komt geen maatregel en niemand gaat erachteraan, maar iedereen weet ervan. Dat is een bewuste keuze, en die schrijf je op, zodat niemand later verrast is. Deze indeling heet ROAM, naar de vier Engelse woorden.',
        },
        {
          kind: 'all',
          q: 'Acht teams plannen samen de komende tien weken. Dat doen ze met alle zestig mensen in één zaal, in een week waarin niemand iets hoeft te bouwen. Waarom zo? Kies alle juiste antwoorden.',
          options: [
            'De directie kan de mensen dan opnieuw over de teams verdelen',
            'Er gaat geen tijd verloren die voor bouwen was bedoeld',
            'De teams hoeven niet meer uit te rekenen hoeveel ze aankunnen',
            'Teams die elkaar nodig hebben, maken ter plekke afspraken',
            'Iedereen gaat naar huis met een eigen lijst met taken',
          ],
          answers: [
            'Er gaat geen tijd verloren die voor bouwen was bedoeld',
            'Teams die elkaar nodig hebben, maken ter plekke afspraken',
          ],
          why: 'Heeft team A iets van team B nodig, dan loopt het naar de overkant en is het geregeld. Per mail duurt dat weken. En omdat de week ervoor vrijgehouden is, blijft er geen ander werk liggen. Hoeveel een team aankan, rekent het zelf uit.',
        },
        {
          kind: 'order',
          q: 'Acht teams plannen in twee dagen samen de komende tien weken. Zet de onderdelen in de juiste volgorde.',
          items: [
            'De directie vertelt wat het bedrijf de komende tijd nodig heeft',
            'Product Management laat zien welk werk daarvoor het belangrijkst is',
            'De teams maken een eerste plan en melden waar het knelt',
            'De managers beslissen over die knelpunten',
            'De teams passen hun plan daarop aan en presenteren het',
          ],
          why: 'Teams kunnen pas kiezen als ze weten wat het bedrijf nodig heeft en welk werk daarbij hoort. Hun eerste plan laat zien waar het knelt: te veel werk, of wachten op elkaar. Managers lossen dat op, en pas dan klopt een aangepast plan.',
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
          q: 'Acht teams bouwen samen één product. Product Management kiest het werk voor alle teams, de Product Owner deelt het werk van één team in. Zij zijn het oneens: moet onderdeel A of onderdeel B eerst? Wie beslist normaal?',
          options: [
            'De Product Owner, want het gaat om werk van zijn eigen team',
            'De Release Train Engineer, want die bewaakt de planning',
            'Het team, door er samen over te stemmen',
            'Product Management, nadat het de Product Owner heeft gehoord',
          ],
          answer: 'Product Management, nadat het de Product Owner heeft gehoord',
          why: 'Of A of B eerst komt, raakt ook de andere teams, dus dat beslist wie over alle teams gaat. De Product Owner ziet wel als eerste dat A niet zonder B kan, en moet dat laten weten. Daarna deelt hij het werk binnen zijn team zelf in.',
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
          q: 'Jij bewaakt de planning van acht teams. Product Management kiest de volgorde van het werk en wil eerst A. Een team zegt: “A kan niet zonder B.” Dat klopt, daar is iedereen het over eens. Wat is je beste eerste stap?',
          options: [
            'Zelf de volgorde bepalen, omdat jij de planning bewaakt',
            'Laten zien wat elke volgorde met de planning doet',
            'Een technicus laten uitzoeken of A echt niet zonder B kan',
            'De acht teams laten stemmen over de volgorde',
          ],
          answer: 'Laten zien wat elke volgorde met de planning doet',
          close: 'Een technicus laten uitzoeken of A echt niet zonder B kan',
          why: 'Jij gaat over de planning, niet over de keuze. Laat zien wat er gebeurt: met A eerst staat het team stil tot B af is. Dan kan Product Management goed kiezen. Een technicus laten uitzoeken of het klopt, is beter als daar nog twijfel over is.',
        },
        {
          q: 'Acht teams beloven elke tien weken een aantal doelen. Ze mogen ook extra doelen opschrijven, die ze proberen maar niet beloven. Al drie keer haalden ze precies 100% van hun beloften en nooit iets extra’s. Wat vermoed je het eerst?',
          options: [
            'De teams werken zo goed dat er weinig te verbeteren valt',
            'De zakelijke leiding vindt de doelen van de teams niet belangrijk',
            'De teams beloven wat zeker lukt en laten ruimte liggen',
            'De demo’s zijn te kort om fouten in de doelen te vinden',
          ],
          answer: 'De teams beloven wat zeker lukt en laten ruimte liggen',
          why: 'Wie af en toe net iets te veel belooft, haalt soms 90%. Precies 100%, drie keer, met niets extra’s, past bij beloven wat zeker lukt. Vraag dus wat ze zouden durven als missen mag. In SAFe heet dit cijfer de voorspelbaarheidsmeting.',
        },
        {
          q: 'Je begeleidt acht teams die samen één product bouwen (in SAFe ben je dan Release Train Engineer). Eén team staat stil: het mag niet in de testomgeving van een andere afdeling. Wat doe jij?',
          options: [
            'Het werk van dit team verdelen over de zeven andere teams',
            'Het team vragen om dan zelf een testomgeving te bouwen',
            'Een nieuw plan maken waarin dit team niet hoeft te testen',
            'De eigenaar opzoeken en daar de toegang regelen',
          ],
          answer: 'De eigenaar opzoeken en daar de toegang regelen',
          why: 'Het team kan dit zelf niet oplossen, want de sleutel ligt bij een ander. Jij hebt het overzicht en de contacten. Werk verschuiven of er omheen plannen verbergt het probleem: volgende week staat er weer een team stil.',
        },
        {
          q: 'Acht teams bouwen samen één systeem. Elke twee weken laten ze samen het hele systeem zien, werkend en wel (de System Demo). Een team vraagt: “Waarom laat niet ieder gewoon zijn eigen deel zien?” Wat is de belangrijkste reden?',
          hint: 'Wat weten bezoekers na acht losse demo’s nog niet?',
          options: [
            'Aan het geheel zie je of de delen ook samen werken',
            'Bezoekers hoeven dan maar één keer te komen kijken',
            'De teams hoeven dan zelf geen demo meer te geven',
            'De directie kan dan meteen kiezen welk deel eerst komt',
          ],
          answer: 'Aan het geheel zie je of de delen ook samen werken',
          why: 'Elk deel kan het los prima doen, terwijl het misgaat zodra het ene deel gegevens van het andere nodig heeft. Dat merk je alleen aan het geheel. Dat het bezoekers tijd scheelt is mooi meegenomen, maar niet de reden.',
        },
        {
          kind: 'match',
          q: 'Een groep teams werkt tien weken aan gezamenlijke doelen. Onderweg moeten er dingen beslist worden. Wie beslist wat?',
          pairs: [
            [
              'Welke klus van het team eerst komt',
              'De Product Owner',
            ],
            [
              'Hoe het team een klus bouwt',
              'Het team zelf',
            ],
            [
              'Hoe belangrijk een doel voor het bedrijf is',
              'De Business Owners',
            ],
          ],
          why: 'Wie het bouwt, weet het best hoe. De Product Owner weet wat voor het team eerst moet. En wat een doel de organisatie waard is, kunnen alleen de mensen zeggen die het geld verantwoorden. Beslist een ander het, dan mist die kennis en gaat het vaker mis.',
        },
        {
          kind: 'order',
          q: 'Acht teams bouwen samen één product en werken in perioden van tien weken. In SAFe, een aanpak voor veel teams, heeft elke periode een vast verloop. Zet de onderdelen in de juiste volgorde.',
          items: [
            'Met de teams samen de periode plannen (PI Planning)',
            'In rondes van twee weken bouwen en het geheel tonen',
            'Terugkijken op de hele periode en verbeteringen kiezen',
          ],
          why: 'Zonder gezamenlijk plan weet geen team op wie het moet wachten. Door elke twee weken het geheel te laten zien, merk je op tijd dat delen niet passen. En wat je daarvan leert, kun je pas aan het eind bespreken en meenemen in het volgende plan.',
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
          q: 'Acht teams werken aan één product, maar hun delen passen vaak niet op elkaar. Geld is er genoeg. Een adviseur wil de grootste vorm van SAFe, een aanpak met lagen voor samen plannen, geld en grote systemen. Wat zeg jij?',
          options: [
            '“Voer de lagen in één keer in, dan is de onrust korter.”',
            '“Begin met de laag voor geld, want daar beslist de directie.”',
            '“Begin met de laag voor grote systemen, want acht is veel.”',
            '“Begin met samen plannen, en kijk dan wat er nog misgaat.”',
          ],
          answer: '“Begin met samen plannen, en kijk dan wat er nog misgaat.”',
          why: 'Het probleem is dat de delen niet passen, en daar helpt samen plannen bij. De laag voor geld lost iets op wat hier niet speelt. Die voor grote systemen is bedoeld voor meer groepen teams, niet voor acht teams op één product. Een laag extra kost mensen en overleg.',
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
          q: 'Een bedrijf wil zijn 25 teams verdelen in groepen die samen plannen. De ICT-directeur stelt voor: per afdeling. Een wens van een klant loopt langs drie afdelingen. Welke vraag levert een betere indeling op?',
          options: [
            'Welke afdeling heeft de meeste mensen en het grootste budget?',
            'Welke teams gebruiken al lang dezelfde techniek?',
            'Welke teams zijn samen nodig om een wens af te maken?',
            'Welke indeling lijkt het meest op de huidige afdelingen?',
          ],
          answer: 'Welke teams zijn samen nodig om een wens af te maken?',
          why: 'Deel je in per afdeling, dan zit elke klantwens in drie groepen en moeten die op elkaar wachten. Zet je de teams bij elkaar die samen een wens afmaken, dan valt dat wachten weg. In SAFe heet zo’n groep een trein.',
        },
        {
          q: 'Een netbeheerder vervangt een groot systeem. Er werken drie groepen van elk ongeveer tachtig mensen aan, plus twee leveranciers. Elke groep plant goed, maar niemand zorgt dat alles op één datum samen werkt. Wat lost dat op?',
          options: [
            'Per groep een tweede begeleider die de planning bewaakt',
            'Het geld verdelen per klantdoel in plaats van per groep',
            'De drie groepen samenvoegen tot één groep die samen plant',
            'Een laag boven de groepen die hun plannen op elkaar afstemt',
          ],
          answer: 'Een laag boven de groepen die hun plannen op elkaar afstemt',
          why: 'Binnen de groepen gaat het goed; het gat zit ertussen. Daar moet dus iemand voor zijn. Eén groep van 240 mensen is te groot om nog samen te plannen, en het geld anders verdelen zorgt niet voor afstemming. SAFe noemt dit een Solution Train.',
        },
        {
          kind: 'best',
          q: 'Een klant werkt met de vier lagen van SAFe. Van één laag kan niemand zeggen welk probleem die oplost. Die laag keurt wel de grote levering van over twee weken goed. De directie vraagt advies. Wat is de beste stap?',
          options: [
            'Met de mensen uit die laag nagaan wat er zonder hen misgaat',
            'Die laag een kwartaal stilleggen en kijken wie hem mist',
            'De directie laten kiezen welke van de vier lagen blijven',
            'Die laag samenvoegen met een van de andere drie lagen',
          ],
          answer: 'Met de mensen uit die laag nagaan wat er zonder hen misgaat',
          close: 'Die laag een kwartaal stilleggen en kijken wie hem mist',
          why: 'Zo merk je of de laag iets doet wat niemand opschreef, zoals die goedkeuring. Doet hij niets, dan kan hij weg. Stilleggen is de snelste test, en prima als er niets van afhangt; nu raakt het de levering. De directie kan pas kiezen als ze weet wat een laag doet.',
        },
        {
          q: 'In 2023 kreeg SAFe, een aanpak om veel teams samen te laten plannen, een nieuwe versie met andere namen. Een klant gebruikt nog de oude woorden. Wat maak je daaruit op?',
          options: [
            'Hun aanpak is fout, dus ze moeten opnieuw beginnen met de nieuwe versie',
            'De klant kent SAFe niet goed en heeft eerst een training nodig',
            'Ze begonnen met de oude versie; ik vraag wat ze sindsdien leerden',
            'Ze werken met een grotere vorm van SAFe, waar die woorden nog horen',
          ],
          answer: 'Ze begonnen met de oude versie; ik vraag wat ze sindsdien leerden',
          why: 'Ze zijn begonnen met een oudere versie, en dat is geen fout. Het kan wel betekenen dat niemand de aanpak daarna nog heeft bekeken. Vraag dus wat ze sinds de start hebben geleerd en aangepast. Dat zegt meer dan de woorden.',
        },
        {
          kind: 'match',
          q: 'SAFe, een aanpak voor bedrijven met veel teams, bestaat in drie maten. Een grotere maat kost extra rollen en overleg. Voor welk probleem is elke maat bedoeld?',
          pairs: [
            [
              'Essential SAFe',
              'Teams die aan één product bouwen, werken langs elkaar heen',
            ],
            [
              'Large Solution SAFe',
              'Eén systeem is zo groot dat meer groepen teams eraan werken',
            ],
            [
              'Portfolio SAFe',
              'Ideeën wachten te lang, want geld wordt per project verdeeld',
            ],
          ],
          why: 'Kies de kleinste maat die je probleem oplost. Een extra laag boven teams die gewoon beter moeten samenwerken, voegt alleen overleg toe. Een laag over geld helpt pas als goede ideeën blijven liggen omdat het geld per project wordt verdeeld.',
        },
        {
          kind: 'all',
          q: 'Acht teams plannen samen en dat gaat goed. Het bedrijf zet er toch een extra laag van SAFe boven, met eigen functies. Wat brengt die laag in elk geval mee? Kies alle juiste antwoorden.',
          options: [
            'Extra functies in het bedrijf',
            'Teams die minder op elkaar hoeven te wachten',
            'Extra overleg tussen die functies',
            'Teams die hun werk sneller af hebben',
            'Extra kosten voor de mensen erin',
          ],
          answers: [
            'Extra functies in het bedrijf',
            'Extra overleg tussen die functies',
            'Extra kosten voor de mensen erin',
          ],
          why: 'Nieuwe rollen betekenen mensen die betaald worden en met elkaar moeten overleggen. Dat heb je zeker. Of de teams er sneller van worden of minder op elkaar wachten, is pas zo als de laag een probleem oplost dat er echt is.',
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
          q: 'Op een lijst met wensen voor een website staat: “Als klant wil ik zien of er op mijn adres genoeg stroom is, zodat ik weet of ik een warmtepomp kan bestellen.” Hoe groot is zo’n wens meestal?',
          options: [
            'Groot: een plan (epic) waar meer teams een jaar aan werken',
            'Klein: één team maakt hem in een paar dagen af (story)',
            'Heel klein: een klus (task) van een paar uur voor één persoon',
            'Middelgroot: een onderdeel (feature) dat maanden duurt',
          ],
          answer: 'Klein: één team maakt hem in een paar dagen af (story)',
          why: 'Zo’n zin beschrijft één ding dat één persoon wil doen, en waarom. Dat heet een user story. Klein is handig: het team kan hem afmaken, laten zien en horen of het klopt. Meer van zulke wensen samen vormen een feature, en die samen een epic.',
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
          q: 'Acht teams bouwen samen één product en hebben één gezamenlijke lijst met wensen. Iemand moet kiezen wat daarop bovenaan staat, voor alle teams samen. Wie doet dat in SAFe?',
          options: [
            'De Epic Owner, die één groot plan begeleidt',
            'De Product Owners samen, met hun eigen teams',
            'Product Management, dat over de teams heen kijkt',
            'De Business Owners, die het geld verantwoorden',
          ],
          answer: 'Product Management, dat over de teams heen kijkt',
          why: 'Een Product Owner kijkt naar zijn eigen team. Kiezen ze elk apart, dan bouwt het ene team iets waar het andere nog niet aan toe is. Product Management kijkt over de teams heen. Binnen het team kiest de Product Owner wel weer de volgorde.',
        },
        {
          q: 'Een groep teams plant steeds tien weken vooruit. Een feature is een stuk werk dat klanten iets nieuws geeft, te groot voor één ronde van twee weken, maar wel klaar binnen die tien. Welk van deze vier is een feature?',
          options: [
            'Klanten in weken aansluiten in plaats van maanden: een jaar werk',
            'De koppeling met een ander systeem testen: twee uur werk',
            'Klant ziet of er ruimte is op zijn adres: drie dagen werk',
            'Klant kan online een aansluiting aanvragen: zes weken werk',
          ],
          answer: 'Klant kan online een aansluiting aanvragen: zes weken werk',
          why: 'Zes weken past in de tien weken, maar niet in één ronde. Werk van een paar dagen heet een story en een klus van uren een taak. Iets wat een jaar duurt, heet een epic. Het woord zegt je dus op welk moment je het plant.',
        },
        {
          q: 'In een bedrijf wacht een goed idee nu op de jaarlijkse verdeling van geld, en daarna op een team. Straks krijgen vaste teams een vast budget en plannen ze elke tien weken nieuw werk. Waar wacht een idee dan nog op?',
          options: [
            'Op de volgende planning, waar het moet winnen van ander werk',
            'Op een team, want dat moet nog worden samengesteld',
            'Nergens op, want vaste teams nemen een nieuw idee gewoon aan',
            'Op hetzelfde als eerst, want het geld heeft een andere naam',
          ],
          answer: 'Op de volgende planning, waar het moet winnen van ander werk',
          why: 'Geld en mensen zijn er al, dus die twee wachttijden vallen weg. Kiezen blijft nodig: teams kunnen niet alles tegelijk. Wordt een idee gekozen, dan begint het hooguit een paar maanden later, en niet pas volgend jaar.',
        },
        {
          q: 'Eerst moest een idee wachten op de jaarlijkse verdeling van geld en op een nieuw team: het werk begon na 15 maanden. Nu kiezen vaste teams elke tien weken nieuw werk en begint het na 3 maanden. Hoeveel maanden scheelt dat?',
          options: [
            '15',
            '3',
            '5',
            '12',
          ],
          answer: '12',
          why: '15 − 3 = 12 maanden. In dat jaar werkte niemand aan het idee; het lag te wachten op geld en mensen. Je wint die tijd dus zonder dat iemand harder werkt.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf betaalt elk nieuw idee als een los project. Een ander bedrijf geeft vaste teams een vast budget en laat hen steeds het volgende idee oppakken. Wat hoort bij het eerste bedrijf? Kies alle juiste antwoorden.',
          options: [
            'Nieuwe ideeën komen op één lijst van dezelfde teams terecht',
            'Voor een idee moet iemand eerst kosten en opbrengst uitwerken',
            'Het geld wordt één keer per jaar over de ideeën verdeeld',
            'De teams weten vooraf hoeveel geld ze dit halfjaar hebben',
            'Als het werk klaar is, gaat het team uit elkaar',
          ],
          answers: [
            'Voor een idee moet iemand eerst kosten en opbrengst uitwerken',
            'Het geld wordt één keer per jaar over de ideeën verdeeld',
            'Als het werk klaar is, gaat het team uit elkaar',
          ],
          why: 'Bij losse projecten moet elk idee zich apart bewijzen en wachten tot het geld wordt verdeeld. Daarna moet er nog een team komen, dat na afloop weer verdwijnt, met zijn kennis. Vaste teams met een vast budget slaan dat wachten over.',
        },
        {
          kind: 'order',
          q: 'In een bedrijf wordt elk nieuw idee een los project, en het geld voor projecten wordt één keer per jaar verdeeld. Zet de stappen in de juiste volgorde.',
          items: [
            'Iemand dient een idee in',
            'De directie kent het idee geld toe in de jaarlijkse ronde',
            'Voor dat geld wordt een team bij elkaar gezocht',
            'Dat team begint met het werk',
          ],
          why: 'Zonder geld mag niemand mensen vrijmaken, en zonder mensen gebeurt er niets. Een idee van januari kan zo een jaar liggen voordat er één uur aan gewerkt wordt. Wie dat wil verkorten, moet dus naar het geld en de teams kijken, niet naar het werktempo.',
        },
        {
          q: 'Een directie klaagt: “Van een goed idee tot het moment dat er iemand aan werkt, duurt veel te lang.” Jij moet uitzoeken hoe dat komt. Welke vraag helpt je het meest?',
          options: [
            'Hoeveel teams zijn er die ideeën uitwerken, en hoe groot zijn die?',
            'Hoeveel klussen kan een team in twee weken aan?',
            'Waar lag een idee stil sinds het binnenkwam, en hoe lang?',
            'Hoeveel ideeën komen er per jaar binnen, en hoeveel daarvan worden uitgevoerd?',
          ],
          answer: 'Waar lag een idee stil sinds het binnenkwam, en hoe lang?',
          why: 'Vaak gaat de meeste tijd zitten in wachten: op een besluit, op geld, op mensen. Dat zie je pas als je één idee volgt en opschrijft wanneer het stillag. Hoeveel ideeën of teams er zijn, vertelt je niet waar het stokt.',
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
          model: { id: 'pm.scaled.wsjf.scale', after: 0 },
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
          q: 'Voor een wens tel je drie cijfers op: waarde 8, haast 13 en minder risico 3. Dat totaal deel je door de grootte van het werk, hier 3. Hoe hoger de uitkomst, hoe eerder de wens komt. Wat is de uitkomst?',
          options: [
            '8',
            '24',
            '22',
            '0,13',
          ],
          answer: '8',
          why: '8 + 13 + 3 = 24, en 24 / 3 = 8. Op zich zegt die 8 weinig; je legt hem naast de uitkomst van andere wensen. Door te delen krijgt klein werk met veel haast voorrang op groot werk. Deze score heet WSJF.',
        },
        {
          q: 'Je kiest welke van twee wensen eerst komt. Je deelt wat wachten kost door hoe groot het werk is; de hoogste uitkomst gaat voor. Wens A: wachten 20, werk 5. Wens B: wachten 18, werk 3. Welke komt eerst?',
          options: [
            'A, want de kosten van uitstel zijn hoger',
            'B, want 18 / 3 = 6 is hoger dan 20 / 5 = 4',
            'A, want grootte 5 betekent meer werk en dus meer waarde',
            'Ze gaan gelijk op, want het verschil is klein',
          ],
          answer: 'B, want 18 / 3 = 6 is hoger dan 20 / 5 = 4',
          why: 'A kost iets meer om op te wachten, maar houdt je ook bijna twee keer zo lang bezig. Met B heb je eerder iets af en kun je daarna aan A beginnen. Deze manier van kiezen heet WSJF: het kortste werk met de hoogste waarde eerst.',
        },
        {
          q: 'Je kiest welk werk eerst komt. Een score geeft aan hoeveel elk stuk vanaf nu oplevert per week werk. De uitbreiding van het platform scoort 1,2 en een andere wens 3,0. Aan de uitbreiding is al 400.000 euro uitgegeven. Wat doe je met dat bedrag?',
          options: [
            'Meetellen, want anders is die uitgave voor niets geweest',
            'Optellen bij de waarde, want dat deel is al betaald',
            'Als reden gebruiken om de uitbreiding meer haast te geven',
            'Buiten de keuze laten en de wens met score 3,0 eerst doen',
          ],
          answer: 'Buiten de keuze laten en de wens met score 3,0 eerst doen',
          why: 'Dat geld is weg, wat je ook kiest. De vraag is wat je volgende week werk oplevert, en dat is bij de andere wens meer. Doorgaan omdat er al zoveel in zit, heet de fout van de verzonken kosten. De score heet WSJF.',
        },
        {
          q: 'Je geeft wensen punten voor hoe erg het is om te wachten (tijdkritiek). Telt een wens over drie maanden niet meer, of is er een vaste datum, dan krijgt hij veel punten. Welke wens krijgt de meeste?',
          options: [
            'Een rapport dat over twaalf weken bij de toezichthouder moet zijn',
            'Een functie waar de meeste klanten op dit moment blij mee zijn',
            'Een functie waar de meeste mensen lang aan moeten bouwen',
            'Een aanpassing die het grootste risico in het net wegneemt',
          ],
          answer: 'Een rapport dat over twaalf weken bij de toezichthouder moet zijn',
          why: 'Na die datum ben je te laat, dus elke week wachten telt. Veel waarde of een groot risico is ook belangrijk, maar kan volgende maand even goed. Daar geef je aparte punten voor. En veel werk is juist een reden om iets later te doen.',
        },
        {
          kind: 'all',
          q: 'Je wilt weten hoe erg het is om een nieuwe functie later te krijgen. Dat noemen we de kosten van uitstel. Welke zinnen kloppen daarover? Kies alle juiste antwoorden.',
          options: [
            'Het is het geld dat je al aan de functie hebt uitgegeven',
            'Het is wat je per week misloopt zolang de functie er niet is',
            'Het is de tijd die het team nodig heeft om de functie te bouwen',
            'Zonder bedrag schat je ze door te vragen wie last heeft van wachten',
            'Het is wat de functie kost als je haar door een ander laat bouwen',
          ],
          answers: [
            'Het is wat je per week misloopt zolang de functie er niet is',
            'Zonder bedrag schat je ze door te vragen wie last heeft van wachten',
          ],
          why: 'Levert de functie 5.000 euro per week op, dan kost een maand wachten er 20.000. Weet je geen bedrag, dan zegt de vraag wie er last van heeft al veel. Wat je al uitgaf of hoelang bouwen duurt, verandert niets aan wat wachten kost.',
        },
        {
          kind: 'order',
          q: 'Je team vergelijkt vijf wensen op waarde, haast en risico. In euro’s kan niemand dat zeggen, dus geven jullie punten ten opzichte van elkaar. Zet de stappen in de juiste volgorde.',
          items: [
            'Per onderwerp zoeken welke wens het laagst uitkomt',
            'Die wens bij dat onderwerp een 1 geven',
            'De andere wensen daar punten geven in vergelijking met die 1',
            'Per wens de punten optellen en delen door hoeveel werk het is',
          ],
          why: 'Een punt betekent pas iets als er een maat is, en dat is de kleinste wens met een 1. Een 8 is dan “ongeveer acht keer zoveel”. Optellen kan pas als elke wens op alle punten een cijfer heeft. Door te delen gaat klein, waardevol werk voor.',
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
          q: 'Een netbeheerder wil klanten online laten zien of er stroom is op hun adres. Voor het hele land kost dat 1,2 miljoen euro. Niemand weet of klanten het gaan gebruiken. Wat is de verstandigste eerste stap?',
          options: [
            'Het meteen voor het hele land bouwen, dat is per klant goedkoper',
            'Wachten tot een andere netbeheerder heeft laten zien dat het werkt',
            'Het in één gebied proberen en tellen hoeveel klanten het gebruiken',
            'Een jaar laten uitzoeken of klanten dit zouden willen gebruiken',
          ],
          answer: 'Het in één gebied proberen en tellen hoeveel klanten het gebruiken',
          why: 'Voor een klein deel van het geld weet je of klanten het gebruiken. Zo niet, dan ben je geen 1,2 miljoen kwijt. Een jaar studeren kost ook geld, en dan weet je het nog niet. Zo’n kleine eerste versie heet een minimum viable product (MVP).',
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
          q: 'Je test een nieuwe website eerst in het klein. Vooraf spraken jullie af: wil minstens 60% van de klanten hun aanvraag online volgen, dan bouwen we verder. Het wordt 62%. De directeur vindt dat krap. Wat adviseer je?',
          options: [
            'Nog een keer in het klein testen, want 62% kan toeval zijn',
            'Stoppen, want bijna vier op de tien klanten willen het niet',
            'Verder bouwen, want 60% vonden we vooraf genoeg',
            'Pas verder bouwen als 70% van de klanten het wil',
          ],
          answer: 'Verder bouwen, want 60% vonden we vooraf genoeg',
          why: 'Je sprak vooraf af wat genoeg was, en dat is gehaald. Nog een proef kost tijd en verandert het besluit niet. De grens achteraf verschuiven maakt hem waardeloos: dan komt er altijd een getal uit dat je goed uitkomt.',
        },
        {
          q: 'Een bedrijf zoekt van negen grote plannen uit wat ze kosten en opleveren. Per jaar kan het er drie uitvoeren. Mensen klagen dat het uitzoeken eindeloos duurt. Welke maatregel helpt het best?',
          options: [
            'Meer mensen inhuren om de negen plannen sneller uit te zoeken',
            'Nieuwe plannen laten liggen tot de jaarlijkse ronde over geld',
            'Een tweede bord maken waarop de kleine plannen staan',
            'Hooguit drie plannen onder handen nemen, de rest wacht',
          ],
          answer: 'Hooguit drie plannen onder handen nemen, de rest wacht',
          why: 'Zes van de negen plannen blijven toch liggen, en tegen die tijd kloppen de cijfers niet meer. Met minder tegelijk is elk plan sneller uitgezocht en verspil je minder werk. Meer mensen erop zetten maakt de stapel uitgezochte plannen alleen hoger.',
        },
        {
          q: 'Klanten van een netbeheerder willen online zien of er stroom vrij is op een adres, voordat ze daar grond kopen. De gegevens uit de stations zitten vol fouten. De directie wil snel resultaat. Wat pak je als eerste op?',
          options: [
            'Het scherm, met een waarschuwing dat er fouten in zitten',
            'De gegevens, ook al ziet de klant daar nog niets van',
            'Het scherm, en de fouten herstellen als klanten ze melden',
            'Allebei tegelijk, zodat geen team op een ander wacht',
          ],
          answer: 'De gegevens, ook al ziet de klant daar nog niets van',
          why: 'Een klant koopt misschien grond op zo’n antwoord, en met een waarschuwing erbij weet hij nog steeds niet of het klopt. Zit het ernaast, dan gelooft hij het scherm daarna ook niet meer. Begin je met beide, dan wacht het schermteam alsnog op goede gegevens. Zulk werk aan de basis heet een enabler.',
        },
        {
          q: 'Een groep geeft twee grote plannen punten voor wat ze opleveren en hoeveel werk ze zijn. Iedereen schat op gevoel. Plan X komt uit op 5,5 en plan Y op 5,0. Een directeur wil X meteen kiezen. Wat is het verstandigst?',
          options: [
            'Ze gelijk noemen en uitrekenen wat een week wachten kost',
            'Plan X kiezen, want een hogere score betekent dat het eerst moet',
            'De directeur laten kiezen, want die betaalt het plan ook',
            'De punten opnieuw geven, net zo lang tot het verschil groot is',
          ],
          answer: 'Ze gelijk noemen en uitrekenen wat een week wachten kost',
          why: 'Als iemand één punt anders had geschat, stond Y bovenaan. Zo’n klein verschil zegt dus niets. Reken je uit wat een week later beginnen kost, dan vergelijk je echte bedragen. Bij een groot verschil, zoals 9 tegen 3, mag je de score wel volgen.',
        },
        {
          kind: 'all',
          q: 'Je hebt een groot plan dat een paar ton kost. Of klanten er iets aan hebben, weet je nog niet. Met een kort stuk vraag je de directie om een eerste proef te betalen. Wat zet je erin? Kies alle juiste antwoorden.',
          options: [
            'Een uitgewerkt ontwerp van het plan, met schermen en techniek',
            'Het probleem dat je er voor klanten mee wilt oplossen',
            'De namen van de mensen die het plan gaan bouwen',
            'Wat je verwacht, en hoe je meet of dat uitkomt',
            'Een schatting van wat het ongeveer gaat kosten',
          ],
          answers: [
            'Het probleem dat je er voor klanten mee wilt oplossen',
            'Wat je verwacht, en hoe je meet of dat uitkomt',
            'Een schatting van wat het ongeveer gaat kosten',
          ],
          why: 'De directie moet kunnen kiezen: is dit probleem het geld waard, en wanneer stoppen we? Een uitgewerkt ontwerp is nu zonde van het werk, want na de proef kan het anders worden. SAFe noemt dit stuk een Lean business case.',
        },
        {
          kind: 'order',
          q: 'Een bedrijf hangt grote plannen op een bord. Uitzoeken of een plan iets oplevert kost weken, dus dat doet het niet voor elk idee. Zet de vakken van het bord in de juiste volgorde.',
          items: [
            'Binnengekomen: het idee staat op het bord (Funnel)',
            'Korte blik: is dit idee het uitzoeken waard? (Reviewing)',
            'Uitzoeken: wat kost het en wat levert het op? (Analyzing)',
            'Uitvoeren: teams bouwen het plan (Implementing)',
          ],
          why: 'Een korte blik is goedkoop en haalt de zwakke ideeën eruit. Daardoor steek je de weken uitzoekwerk alleen in plannen met kans. Bouwen is het duurst, dus dat begint pas als bekend is wat het plan oplevert. SAFe noemt dit bord de Portfolio Kanban.',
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
          q: 'Acht teams krijgen samen een vast budget voor een halfjaar en kiezen zelf wat ze oppakken. Een directeur vraagt: “Wat voorkomt dat ze dat geld aan van alles uitgeven?” Wat is het beste antwoord?',
          options: [
            '“Niets, dat risico hoort nu eenmaal bij een vast budget.”',
            '“We leggen de taken voor het hele halfjaar vooraf vast.”',
            '“Er zijn grenzen: een groot plan moet eerst langs jullie.”',
            '“De afdeling financiën keurt de uitgaven wekelijks goed.”',
          ],
          answer: '“Er zijn grenzen: een groot plan moet eerst langs jullie.”',
          why: 'Zo kiezen de teams het kleine werk zelf, en ziet de directie de grote keuzes nog steeds. Vaste taken of een wekelijkse goedkeuring halen de vrijheid weg waar het budget voor bedoeld was. In SAFe heten zulke grenzen guardrails.',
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
          model: { id: 'pm.scaled.budgets.rails12', after: 0 },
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
          q: 'Teams werken vijf maanden met een vast budget. De controller wil terug naar losse projecten: “Ik weet niet wat ik voor mijn geld krijg.” Een overzicht kreeg hij nog niet. Dure plannen waren er niet. Wat is je beste reactie?',
          options: [
            'Plannen boven een miljoen weer in de jaarronde bespreken',
            'Het budget voortaan per maand geven, met een aanvraag vooraf',
            'De teams een jaarplan laten maken, met vaste einddatums',
            'Laten zien wat er al af is en vragen wat hij nog mist',
          ],
          answer: 'Laten zien wat er al af is en vragen wat hij nog mist',
          close: 'Plannen boven een miljoen weer in de jaarronde bespreken',
          why: 'Hij zegt dat hij het niet weet, dus begin met wat er al ligt. Misschien is een maandelijks overzicht genoeg. Een grens voor dure plannen is een goede afspraak, maar die waren er niet, dus zijn zorg blijft. Met een jaarplan of maandelijkse aanvraag zijn de teams hun vrijheid weer kwijt.',
        },
        {
          q: 'Vaste teams mogen zelf hun plannen kiezen. Alleen een plan boven 200.000 euro moet langs de directie. Hun plannen kosten meestal 300.000 tot 700.000 euro. De directie vraagt of die grens goed ligt. Wat raad je aan?',
          options: [
            'Zo laten, want zulke bedragen horen bij de directie',
            'Hoger leggen, want nu kiezen de teams bijna niets zelf',
            'Lager leggen, want dan letten de teams beter op hun geld',
            'Zo laten, en de teams hun plannen kleiner laten knippen',
          ],
          answer: 'Hoger leggen, want nu kiezen de teams bijna niets zelf',
          why: 'De teams mogen op papier kiezen, maar bijna elk plan wacht nu op de directie. Leg de grens zo dat het echt grote werk nog langskomt. Plannen opknippen tot 200.000 euro omzeilt de regel: het geld blijft gelijk en niemand ziet het geheel.',
        },
        {
          q: 'Teams krijgen per halfjaar een vast budget. Nieuwe ideeën zijn er genoeg, en de directie vindt ze goed. Maar als er een idee komt, is het geld al op aan het product van nu. Welke afspraak helpt hiertegen?',
          options: [
            '“Van ieder halfjaar gaat 15% naar ideeën voor later.”',
            '“Een goed uitgewerkt idee gaat voor op ander werk.”',
            '“De directie bekijkt ieder kwartaal de nieuwe ideeën.”',
            '“Geld dat aan het eind over is, gaat naar ideeën.”',
          ],
          answer: '“Van ieder halfjaar gaat 15% naar ideeën voor later.”',
          why: 'Dat deel ligt klaar voordat het product van nu het opmaakt. Voorrang geven of vaker kijken helpt als ideeën blijven liggen, maar niet als het geld al weg is. En over blijft er hier niets. SAFe noemt dit investeringshorizons: geld voor wat nieuw is, wat nu loopt en wat stopt.',
        },
        {
          q: 'Acht teams besteden al een halfjaar 85% van hun tijd aan nieuwe functies en maar 5% aan de technische basis eronder. Meetgegevens komen steeds vaker verkeerd binnen. Welke aanpassing pakt de oorzaak het best aan?',
          options: [
            'Meer tijd voor de basis, afgesproken met de zakelijke leiding',
            'Een extra team dat de verkeerde meetgegevens gaat herstellen',
            'De zakelijke leiding het werk aan de basis hoger laten scoren',
            'Plannen vanaf 100.000 euro voortaan langs de directie sturen',
          ],
          answer: 'Meer tijd voor de basis, afgesproken met de zakelijke leiding',
          why: 'De basis krijgt te weinig aandacht, dus daar moet tijd naartoe. Dat gaat af van nieuwe functies, en daarom beslist de zakelijke leiding mee. Een extra team kost geld en laat de verdeling zoals zij is. SAFe noemt werk aan de basis enablers.',
        },
        {
          kind: 'match',
          q: 'Een netbeheerder sluit huizen aan op het net. Teams bouwen de software waarmee dat sneller gaat. Drie begrippen helpen de directie om over werk en geld te praten. Wat hoort bij elk?',
          pairs: [
            [
              'Operationele waardestroom',
              'De weg van een aanvraag tot een huis met stroom',
            ],
            [
              'Ontwikkelwaardestroom',
              'De teams die de software voor die weg bouwen',
            ],
            [
              'Lean Portfolio Management',
              'De afspraken over wie geld krijgt en wie meekijkt',
            ],
          ],
          why: 'De klant merkt alleen de eerste stroom. De tweede bestaat om de eerste beter te maken, dus geld voor software moet je kunnen terugzien bij de klant. De afspraken over geld zorgen dat de directie daarop let, en niet op losse projecten.',
        },
        {
          q: 'Drie afdelingen vragen apart geld aan voor werk dat bij hetzelfde product hoort. Samen vragen ze meer dan er is. De directie wil dat ze samen kiezen (participatory budgeting). Hoe gaat dat?',
          options: [
            'Financiën verdeelt het geld en vertelt de afdelingen daarna hoeveel ze krijgen',
            'De afdelingen verdelen het hele bedrag in één gesprek, met financiën erbij',
            'De afdelingen gaan om de beurt naar de financieel directeur met hun plan',
            'De teams die het werk doen, bepalen zelf hoeveel geld ze krijgen',
          ],
          answer: 'De afdelingen verdelen het hele bedrag in één gesprek, met financiën erbij',
          why: 'Zitten ze samen aan tafel, dan zien ze dat er niet genoeg is en waar plannen elkaar overlappen. Dan kan de een iets laten vallen voor de ander. Vraagt ieder apart, dan wint wie het best lobbyt, en betaal je dingen misschien dubbel.',
        },
        {
          kind: 'all',
          q: 'Teams krijgen een vast budget en kiezen zelf hun werk. De directie wil een paar grenzen, maar niet voor elk besluit toestemming geven. Welke afspraken passen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Een idee mag beginnen na de jaarlijkse ronde over geld',
            'Een deel van het geld is voor nieuwe ideeën',
            'Een extra groep managers beslist mee over de keuzes van teams',
            'Een deel van de tijd is voor technisch onderhoud',
            'Een plan boven een bepaald bedrag gaat eerst langs de directie',
          ],
          answers: [
            'Een deel van het geld is voor nieuwe ideeën',
            'Een deel van de tijd is voor technisch onderhoud',
            'Een plan boven een bepaald bedrag gaat eerst langs de directie',
          ],
          why: 'Deze drie zeggen vooraf waar de grens ligt. Daarbinnen kunnen de teams gewoon door. Een jaarlijkse keuze per idee of een vergadering per besluit brengt het wachten terug dat het vaste budget moest voorkomen. SAFe noemt zulke grenzen guardrails.',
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
          q: 'Software pas je elke twee weken aan. Bij een elektriciteitsstation, een kast vol apparatuur in de wijk, doe je dat niet. Wat is daarvan de belangrijkste reden?',
          options: [
            'De toezichthouder moet aanpassingen van een station goedkeuren',
            'Bouwers van stations willen niet in korte rondes werken',
            'Een station aanpassen wordt steeds duurder als het al gebouwd is',
            'Een station heeft geen gebruikers die kunnen zeggen wat beter kan',
          ],
          answer: 'Een station aanpassen wordt steeds duurder als het al gebouwd is',
          why: 'Een lijn op een tekening verzetten kost een paar uur. Staan er al dertig kasten, dan moet je bestellen, rijden en ombouwen. Daarom beslis je bij apparatuur op vaste momenten, voordat het duur wordt. De toezichthouder let op normen, maar dat is niet de hoofdreden.',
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
          model: { id: 'pm.scaled.stagegate.cost', after: 0 },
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
          q: 'Een nieuw station is getest en voldoet aan de norm. De volgende stap is een bestelling van miljoenen. Tussen elke twee stappen heeft het project een vast beslismoment, een poort. Wat gebeurt daar?',
          options: [
            'De softwareteams beginnen met een nieuwe periode van tien weken',
            'De directie besluit: doorgaan, stoppen, wachten of iets overdoen',
            'De leverancier krijgt meteen de bestelling voor de eerste stations',
            'Het team viert met de leverancier dat deze stap klaar is',
          ],
          answer: 'De directie besluit: doorgaan, stoppen, wachten of iets overdoen',
          why: 'Dat de test goed ging, betekent nog niet dat bestellen verstandig is. Misschien is de prijs gestegen of is er minder nodig. Daarom kijkt de directie eerst of het project nog zin heeft. Pas na dat besluit gaat de bestelling de deur uit.',
        },
        {
          q: 'Een leverancier bouwt een nieuw elektriciteitsstation. Voordat het de fabriek verlaat, test de klant daar of alles werkt. Hoe heet die test?',
          options: [
            'SAT: test door de klant waar het station komt te staan',
            'Typetest: test door de leverancier of het ontwerp goed is',
            'FAT: test bij de leverancier, voor het vervoer',
            'Inspectie: test van het station door de toezichthouder',
          ],
          answer: 'FAT: test bij de leverancier, voor het vervoer',
          why: 'In de fabriek herstel je een fout nog makkelijk: gereedschap en vakmensen zijn er. Daarom test je daar eerst (FAT) en na het plaatsen nog eens (SAT). De typetest is iets anders: die laat aan één exemplaar zien of het ontwerp aan de norm voldoet.',
        },
        {
          q: 'Je team ontwerpt een elektriciteitsstation. Dat is pas over een jaar klaar. Toch wil je na twee weken aan gebruikers laten zien wat je hebt en van hen leren. Wat laat je zien?',
          options: [
            'Een compleet station dat zo in een woonwijk kan staan',
            'De software, werkend op een nagebootst station',
            'De map met ontwerpdocumenten voor het volgende besluit',
            'Het bewijs dat het eindontwerp aan de norm voldoet',
          ],
          answer: 'De software, werkend op een nagebootst station',
          why: 'Bij apparaten kan niet elke twee weken een heel product klaar zijn. Wel iets wat mensen kunnen proberen, zoals software op een namaakkast. Uit hun reactie leer je iets. Een map met papieren vraagt niemand om te reageren op hoe het werkt.',
        },
        {
          q: 'Een netbeheerder heeft een nieuwe website en dertig nieuwe elektriciteitsstations in gebruik genomen. In beide zit een fout. Welke fout kost het meest om te herstellen, en waarom?',
          options: [
            'Die in de website, want software is ingewikkelder dan een station',
            'Die in de stations, want er moet een monteur langs elke plek',
            'Ze kosten even veel, want een fout is een fout',
            'Die in de website, want die moet telkens opnieuw getest worden',
          ],
          answer: 'Die in de stations, want er moet een monteur langs elke plek',
          why: 'Een website herstel je één keer, vanachter een bureau, en iedereen heeft de nieuwe versie. Bij een station moet er iemand heen, dertig keer. Daarom test je een station langer voordat je het neerzet.',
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
          why: 'Eén exemplaar testen is goedkoper dan een fout in honderd stations herstellen. Daarna rol je per gebied uit, zodat je van het eerste gebied leert voor het volgende. Hoe later je iets wijzigt, hoe meer er al gebouwd is dat mee moet veranderen.',
        },
        {
          kind: 'all',
          q: 'Een nieuw elektriciteitsstation krijgt nieuwe software. De software is elke twee weken te testen in een computermodel, maar je wilt haar ook in een echt station zien werken. Op welke momenten kan dat? Kies alle juiste antwoorden.',
          options: [
            'Als één exemplaar aan de norm wordt getoetst (typetest)',
            'Als het team het dossier met tekeningen inlevert',
            'Als een station in de fabriek wordt gekeurd (FAT)',
            'Als de directie besluit dat de levering mag beginnen',
            'Als een station op zijn plek wordt gekeurd (SAT)',
          ],
          answers: [
            'Als één exemplaar aan de norm wordt getoetst (typetest)',
            'Als een station in de fabriek wordt gekeurd (FAT)',
            'Als een station op zijn plek wordt gekeurd (SAT)',
          ],
          why: 'Op deze drie momenten staat er een echt station met de software erin. Plan het bouwen dus zo dat de software dan klaar is, anders test je de kast zonder zijn besturing. Een dossier is papier, en een besluit van de directie test niets.',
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
          q: 'Je ontwerpt een nieuw elektriciteitsstation. Een belangrijk onderdeel heeft 16 weken levertijd. Het team wil het ontwerp daarvan nog zes weken open houden, om meer te leren. Wat moet je weten voordat je ja zegt?',
          options: [
            'Hoeveel werk het team gemiddeld in twee weken afkrijgt',
            'Hoe het onderdeel er aan de buitenkant uit gaat zien',
            'Op welke datum het station uiterlijk klaar moet zijn',
            'Welke afdeling het onderdeel uiteindelijk gaat betalen',
          ],
          answer: 'Op welke datum het station uiterlijk klaar moet zijn',
          why: 'Van de einddatum tel je terug: bouwen en testen eraf, 16 weken levertijd eraf. Dan zie je wanneer je uiterlijk moet bestellen. Ligt dat verder weg dan zes weken, dan mag het open blijven. De andere drie veranderen die datum niet.',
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
          model: { id: 'pm.scaled.longlead.purchasing', after: 0 },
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
          q: 'In week 46 moet het eerste station draaien. Daarvoor heb je na elkaar nodig: 2 weken bestellen, 22 weken levertijd, 10 weken bouwen, 3 weken testen in de fabriek en 4 weken vervoer en plaatsing. In welke week moet het ontwerp uiterlijk vastliggen?',
          options: [
            'Week 27',
            'Week 7',
            'Week 5',
            'Week 15',
          ],
          answer: 'Week 5',
          why: 'Samen zijn de stappen 41 weken, en 46 − 41 = 5. Je rekent terug vanaf de einddatum, want die staat vast. Verander je het ontwerp na week 5, dan moet je opnieuw bestellen en haal je week 46 niet. Dat moment heet de design freeze.',
        },
        {
          q: 'Acht teams plannen samen de komende tien weken voor een nieuw elektriciteitsstation. Op het planbord zetten ze de data die niet meer mogen schuiven. Welk onderdeel krijgt zo’n vaste datum?',
          options: [
            'De software van de besturing, die tot het laatst bijgewerkt wordt',
            'De planning van de monteurs, die per wijk gemaakt wordt',
            'De handleiding van het station, geschreven na de weken met tests',
            'De apparatuur in de kast, die maanden vooraf besteld wordt',
          ],
          answer: 'De apparatuur in de kast, die maanden vooraf besteld wordt',
          why: 'Bestel je de apparatuur te laat, dan wacht iedereen, en met harder werken haal je dat niet in. Software en een handleiding kun je tot het laatst aanpassen, en een rooster maak je per wijk. Zo’n onderdeel heet een long-lead item.',
        },
        {
          q: 'Voor een nieuw station kun je kiezen uit twee zendmodules. Over zes weken laat een test zien welke het beste werkt. Beide passen in het ontwerp, en je hoeft er nu nog geen te bestellen. Wat doe je?',
          options: [
            'Nu de beste gok kiezen en het ontwerp daarop vastleggen',
            'Met beide verdergaan en na de uitslag van de test kiezen',
            'De leverancier laten kiezen, want die kent zijn modules',
            'Eerst een extra besluit van de directie vragen over de test',
          ],
          answer: 'Met beide verdergaan en na de uitslag van de test kiezen',
          why: 'Je hoeft nog niet te kiezen, dus wachten kost bijna niets. Kies je nu en blijkt het de verkeerde, dan moet je het ontwerp aanpassen. Opties bewust open houden tot je genoeg weet, heet set-based design. Moest je vandaag bestellen, dan lag het anders.',
        },
        {
          q: 'Je ontwerpt een elektriciteitsstation. De kast is besteld, met de stekkers waar de besturing straks in past. De software van de besturing werkt al redelijk, maar kan beter. Wat doe je met die software?',
          options: [
            'Nu vastleggen, net als de kast, dan verandert er niets meer',
            'Blijven verbeteren, zolang de stekkers en berichten gelijk blijven',
            'Laten rusten, en verbeteren zodra de stations er staan',
            'Blijven verbeteren, en de stekkers aanpassen als dat handiger is',
          ],
          answer: 'Blijven verbeteren, zolang de stekkers en berichten gelijk blijven',
          why: 'De kast heeft maanden levertijd, dus die ligt vast. Software kun je tot het laatst aanpassen, en zo leer je nog. Verander je ook de stekkers, dan past de bestelde kast niet meer. Zulke aansluitingen heten koppelvlakken: die leg je vroeg vast.',
        },
        {
          q: 'De leverancier zegt: “De transformator duurt nu 18 weken, maar dat kan nog veranderen.” De uitrol begint over 24 weken. Wat doe je met die 18 weken?',
          options: [
            'In de planning zetten, en er regelmatig naar blijven vragen',
            'In de planning zetten, want met 24 weken heb je ruimte genoeg',
            'Buiten de planning houden tot de leverancier het zeker weet',
            'Vervangen door de levertijd van je vorige bestelling',
          ],
          answer: 'In de planning zetten, en er regelmatig naar blijven vragen',
          why: 'Het is de beste schatting die er is, maar levertijden veranderen met de markt. Zes weken ruimte lijkt veel, tot het er ineens 26 worden. Vraag je er steeds naar, dan hoor je dat op tijd. Een getal van vorig jaar of een leeg vak in de planning helpt niemand.',
        },
        {
          kind: 'match',
          q: 'Een onderdeel voor een nieuw elektriciteitsstation komt pas een halfjaar na de bestelling. Het team telt daarom vanaf de einddatum terug wanneer alles klaar moet zijn. Wat betekenen deze drie termen in die planning?',
          pairs: [
            [
              'Long-lead item',
              'Een onderdeel met zo’n lange levertijd dat het de planning bepaalt',
            ],
            [
              'Design freeze',
              'Het laatste moment om het ontwerp van zo’n onderdeel vast te leggen',
            ],
            [
              'Engineering change',
              'Een wijziging daarna, waar een aanvraag en een besluit voor nodig zijn',
            ],
          ],
          why: 'Levert iemand een onderdeel pas na een halfjaar, dan bepaalt dat onderdeel wanneer je ontwerp vast moet liggen. Daarna is een wijziging duur, want je hebt al besteld. Daarom mag het dan alleen nog met een aanvraag en een besluit.',
        },
        {
          kind: 'all',
          q: 'Je team ontwerpt een nieuw elektriciteitsstation met een regelaar, het kastje dat alles aanstuurt. Veel mag nog lang veranderen, maar wat anderen voor hun eigen werk nodig hebben, leg je vroeg vast. Wat is dat? Kies alle juiste antwoorden.',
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
          why: 'Fundering, kabels en andere systemen worden hierop gebouwd. Verander je de maat, de aansluiting of de vorm van de berichten, dan moeten anderen hun werk overdoen. De software binnen in het kastje en de schermen merkt niemand anders, dus die mogen blijven veranderen.',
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
          q: 'Je bouwt de besturing van een elektriciteitsstation: een kastje met software die elke twee weken verandert. Het eerste station staat er pas over vijf maanden. Hoe test je tot die tijd of de besturing echt werkt?',
          options: [
            'Nog niet testen, en dat later in één keer op het echte station doen',
            'Het kastje aansluiten op een computer die het station nabootst',
            'Een collega de code van de besturing laten nalezen op fouten',
            'De software proberen op een station van een andere netbeheerder',
          ],
          answer: 'Het kastje aansluiten op een computer die het station nabootst',
          why: 'Het kastje krijgt dezelfde signalen als in een echt station. Zo vind je om de twee weken fouten, in plaats van alle tegelijk na vijf maanden. Nieuwe software proberen op een station dat in bedrijf is, is gevaarlijk en kan klanten zonder stroom zetten. De code lezen helpt, maar dan zie je haar niet draaien.',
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
          q: 'Twee teams bouwen elk een deel van de besturing van een station. Samen testen in een computermodel kost elke keer een dag. Ze willen het daarom één keer doen, na acht weken. Wat adviseer je?',
          options: [
            'Om de twee weken samen testen, ook al kost het elke keer een dag',
            'Eén keer testen na acht weken, want dat scheelt drie dagen',
            'De delen los laten zien, en samen testen als het station er staat',
            'Na acht weken een echt station bouwen, zodat de test echt is',
          ],
          answer: 'Om de twee weken samen testen, ook al kost het elke keer een dag',
          why: 'Vind je na acht weken een fout, dan kan hij overal zitten en is er geen tijd meer om hem te herstellen. Om de twee weken testen kost vier dagen, maar je weet elke keer dat de fout in de laatste twee weken ontstond.',
        },
        {
          kind: 'best',
          q: 'Een station krijgt een kastje dat meetgegevens naar een centraal systeem stuurt. Je grootste zorg is of die twee elkaar begrijpen. Er is geld voor een echt proefstation of voor een computermodel van het station. Wat is de beste keuze?',
          options: [
            'Het proefstation, want daar zijn de warmte en het net echt',
            'Het model, want daarin test je de berichten om de twee weken',
            'Geen van beide, want bij de eindtest zie je vanzelf of het werkt',
            'Het proefstation, want met een computermodel bewijs je niets',
          ],
          answer: 'Het model, want daarin test je de berichten om de twee weken',
          close: 'Het proefstation, want daar zijn de warmte en het net echt',
          why: 'Of twee programma’s elkaar begrijpen, kun je in het model om de twee weken proberen, dus je vindt een fout snel. Was je grootste zorg warmte of vocht in de kast, dan was het proefstation beter, want dat laat een model niet zien.',
        },
        {
          q: 'Acht teams plannen steeds tien weken vooruit. Zo’n periode mag 8 tot 12 weken duren. De huidige eindigt in week 20, maar het eerste proefstation staat er pas in week 22. De teams willen er in hun volgende plan van leren. Wat is een verstandige aanpassing?',
          options: [
            'Het station al in week 20 laten zien, ook als het niet klaar is',
            'De terugblik op deze periode overslaan tot het station er staat',
            'Deze periode twee weken langer maken, tot het station er staat',
            'Een aparte periode van twee weken invoegen voor het station',
          ],
          answer: 'Deze periode twee weken langer maken, tot het station er staat',
          why: 'Met twee weken erbij komt de periode op twaalf weken, en dat mag nog. Dan zien de teams het echte station voordat ze opnieuw plannen. Een losse periode van twee weken is te kort om iets af te maken, en zonder terugblik leer je er niets van.',
        },
        {
          q: 'Je test de besturing van een nieuw elektriciteitsstation in een computermodel. Ook bouw je een paar echte stations om te testen. Een collega wil één van beide schrappen. Welke fout zie je alleen in een echt station?',
          options: [
            'De besturing stuurt berichten in een verkeerde vorm',
            'De besturing stuurt meldingen in de verkeerde volgorde',
            'De kast wordt te heet als hij op volle kracht draait',
            'Het scherm in de controlekamer toont een verkeerd getal',
          ],
          answer: 'De kast wordt te heet als hij op volle kracht draait',
          why: 'Berichten en schermen zijn software, en die kun je in het model elke dag nabootsen. Maar in een model wordt niets echt warm of vochtig. Daarvoor heb je een echte kast nodig. Je hebt dus beide nodig: het model voor vaak, het station voor echt.',
        },
        {
          q: 'Vaker testen vindt fouten eerder. Een projectleider wil daarom elke week een echt elektriciteitsstation laten bouwen om de software op te testen. Wat is het bezwaar?',
          options: [
            'Software hoort niet op een echt station getest te worden',
            'Door vaker te testen op een station wordt de software trager',
            'Een station kost meer dan zo’n extra test per week oplevert',
            'De toezichthouder staat hooguit één proefstation per jaar toe',
          ],
          answer: 'Een station kost meer dan zo’n extra test per week oplevert',
          why: 'Een station bouwen kost veel, en in één week verandert er weinig dat je juist daarop moet testen. Weeg dus af: wat kost een extra test, en wat kost een fout die je later vindt? In een computermodel testen kan wel elke dag.',
        },
        {
          kind: 'match',
          q: 'Een nieuw elektriciteitsstation bestaat nog niet, maar je wilt de besturing alvast testen. Collega’s noemen drie manieren. Wat bedoelen ze ermee?',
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
          why: 'Je begint met een model van het station, de digitale tweeling. Sluit je daar het echte kastje met de besturing op aan, dan merk je ook fouten in dat kastje zelf. Zo vind je ze maanden voordat het eerste station er staat.',
        },
        {
          kind: 'all',
          q: 'Je bouwt een elektriciteitsstation met nieuwe software. Die kun je testen in een computermodel of in een echt proefstation. De directie wil op tests besparen. Wat vertel je haar? Kies alle juiste antwoorden.',
          options: [
            'Ook een computermodel maken kost weken werk',
            'Met een goed computermodel is een proefstation overbodig',
            'Hoe later je software en station samenbrengt, hoe later je fouten ziet',
            'Iedere test in een echt proefstation kost opnieuw geld',
            'Het goedkoopst is het hele systeem aan het eind samenbrengen',
          ],
          answers: [
            'Ook een computermodel maken kost weken werk',
            'Hoe later je software en station samenbrengt, hoe later je fouten ziet',
            'Iedere test in een echt proefstation kost opnieuw geld',
          ],
          why: 'Een model kost tijd om te maken, maar daarna test je zo vaak je wilt. Een proefstation kost elke keer geld, maar toont warmte en slijtage. Wacht je met samenvoegen, dan stapelen de fouten zich op en weet je niet meer waar ze vandaan komen.',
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
          q: 'Een netbeheerder besluit vandaag of hij 200 nieuwe stations bestelt. De directie loopt een lijst van 36 documenten na. Ze zijn er allemaal, met de juiste handtekeningen. “Dan kunnen we bestellen”, zegt de directeur. Wat vraag je eerst nog?',
          options: [
            'Of er nog documenten zijn die niet op de lijst staan',
            'Of dit wel de nieuwste versies van de documenten zijn',
            'Of er al een station is getest, en wat daar misging',
            'Of de leverancier de 200 stations tegelijk kan leveren',
          ],
          answer: 'Of er al een station is getest, en wat daar misging',
          why: 'De papieren kunnen kloppen terwijl het station in een proef uitviel. Na de bestelling moet je zo’n fout tweehonderd keer herstellen. Daarom moet de directie nu horen wat er getest is. Nog meer papier, of een nieuwere versie, vertelt dat niet.',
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
          model: { id: 'pm.scaled.hybridgov.ownership', after: 0 },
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
          q: 'Het eerste station is getest. Eén fout in de software wordt in twee weken op afstand hersteld. Bestel je vandaag de andere stations, dan komen ze over vijf maanden, net op tijd voor de start. Wat is het beste besluit?',
          options: [
            'Nu bestellen, en pas starten als de fout aantoonbaar weg is',
            'Over twee weken bestellen, als de test opnieuw is geslaagd',
            'Nu de helft bestellen, en de rest als de fout weg is',
            'Nu bestellen, en de startdatum vast twee weken opschuiven',
          ],
          answer: 'Nu bestellen, en pas starten als de fout aantoonbaar weg is',
          close: 'Over twee weken bestellen, als de test opnieuw is geslaagd',
          why: 'De software werk je bij terwijl de stations nog gemaakt worden. De voorwaarde zorgt dat niemand met de fout begint. Wachten is beter als de fout in de kast zelf zit of als er gevaar is, want dan bestel je iets verkeerds. De start opschuiven is niet nodig: er zijn vijf maanden.',
        },
        {
          q: 'Gebruikers vroegen om twee functies. In een demo blijkt dat ze die niet nodig hebben; het verslag zit in het dossier. Een week later telt de directie of de documenten er zijn, en keurt beide functies goed. Wat verander je?',
          options: [
            'De demo voortaan drie weken voor het besluit houden',
            'Bij het besluit eerst bespreken wat de demo leerde',
            'De eisen vooraf door meer gebruikers laten controleren',
            'Een langer verslag van de demo in het dossier doen',
          ],
          answer: 'Bij het besluit eerst bespreken wat de demo leerde',
          why: 'Alles lag er al, maar niemand vroeg ernaar. Verander dus de vraag bij het besluit: niet “is het dossier compleet?” maar “wat weten we nu?” Vooraf beter vragen hielp niet, want gebruikers merkten het pas toen ze iets zagen. Dit patroon heet Water-Scrum-Fall.',
        },
        {
          q: 'Bij de bouw van stations besluit de directie na elke fase of het project door mag. Een manager wil dat ook voor een website die elke twee weken wordt bijgewerkt, “voor de zekerheid”. Wat is je beste reactie?',
          options: [
            '“Goed idee, het kost weinig en de directie krijgt meer zicht.”',
            '“Goed, maar dan met minder documenten dan bij de stations.”',
            '“Welk besluit nemen we dan dat we later niet kunnen terugdraaien?”',
            '“Prima, dan leggen we die momenten gelijk met onze planning.”',
          ],
          answer: '“Welk besluit nemen we dan dat we later niet kunnen terugdraaien?”',
          why: 'Bij een station bestel je na het besluit voor miljoenen, en dat draai je niet terug. Daar is zo’n moment (een poort) voor. Een fout op de website herstel je binnen twee weken. Is er geen besluit dat vastligt, dan kost de poort alleen wachttijd.',
        },
        {
          kind: 'best',
          q: 'Over dertig weken komen er nieuwe stations. De leverancier wil nu de datum weten. Een test in week twaalf kan de volgorde van het werk nog veranderen. De directie wil nu alles plannen. Wat is de beste aanpak?',
          options: [
            'Nu een plan per dag maken en het na de test bijwerken',
            'Nu de datum en de eisen vastleggen, en de details later',
            'Na de test in week twaalf beginnen met de planning',
            'De planning door de leverancier laten maken, per dag',
          ],
          answer: 'Nu de datum en de eisen vastleggen, en de details later',
          close: 'Nu een plan per dag maken en het na de test bijwerken',
          why: 'De leverancier heeft zijn datum, en je werkt niets uit wat na de test weer anders kan zijn. Een plan per dag nu is goed voor werk dat je al vaak precies zo deed. Wachten tot week twaalf is te laat voor de leverancier. Dit heet rolling wave planning.',
        },
        {
          kind: 'match',
          q: 'Een netbeheerder laat een nieuw elektriciteitsstation ontwerpen. Na elke fase besluit de directie of het project door mag; zo’n moment heet een poort. Ze kan daarbij op papier letten of op bewijs. Wat hoort bij elk?',
          pairs: [
            [
              'Poort op papier',
              'De directie vraagt hoeveel procent van de documenten klaar is',
            ],
            [
              'Poort op bewijs',
              'De directie vraagt welke risico’s er intussen weg zijn',
            ],
            [
              'Waar het bewijs vandaan komt',
              'De demo’s die de teams elke twee weken geven',
            ],
          ],
          why: 'Een document kan af zijn terwijl niemand weet of het ontwerp werkt. Bewijs ontstaat pas als je iets laat draaien, en dat gebeurt elke twee weken in een demo. Neem je die uitkomst mee naar de poort, dan beslist de directie op wat er echt geleerd is.',
        },
        {
          kind: 'all',
          q: 'Na elke fase besluit de directie of de bouw van een nieuw station door mag. Zij wil weten of het ontwerp echt gaat werken. Waar kan zij dat aan zien? Kies alle juiste antwoorden.',
          options: [
            'Het deel van de documenten dat al klaar is',
            'De risico’s die inmiddels zijn weggenomen',
            'De uren die het team aan het dossier werkte',
            'De tests die het ontwerp heeft gehaald',
            'Wat de mensen in de controlekamer ervan vonden',
          ],
          answers: [
            'De risico’s die inmiddels zijn weggenomen',
            'De tests die het ontwerp heeft gehaald',
            'Wat de mensen in de controlekamer ervan vonden',
          ],
          why: 'Een geslaagde test, een gebruiker die ermee werkte en een risico dat weg is: dat is ervaring met het ontwerp zelf. Een vol dossier laat zien dat er hard gewerkt is. Het station kan dan nog steeds niet doen wat het moet.',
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
          q: 'Drie teams bouwen samen één website. Wat elk team maakt, werkt. Maar zet je de delen bij elkaar, dan gaat er telkens iets stuk. Wat is de kleinste verandering die dat kan oplossen?',
          options: [
            'Een manager aanstellen die de drie teams aanstuurt',
            'De drie teams samenvoegen tot één groot team',
            'De teams om beurten laten bouwen, na elkaar',
            'Een paar mensen op het geheel laten letten',
          ],
          answer: 'Een paar mensen op het geheel laten letten',
          why: 'Elk team let op zijn eigen deel en niemand op het geheel. Dat gat vul je met een paar ervaren mensen. Een manager ziet niet waarom de code botst, één groot team praat veel en bouwt minder, en na elkaar werken duurt drie keer zo lang. Zo’n klein team ken je uit de aanpak Nexus.',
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
          q: 'Vier Scrum-teams bouwen samen één product, maar het samenvoegen van hun werk gaat steeds mis. De teams en hun manier van werken willen ze verder zo houden. Welke aanpak past het best?',
          options: [
            'LeSS, want daar komen bijna geen rollen bij',
            'Nexus, want daar komt een integratieteam bij',
            'SAFe, want daar komt een laag boven de teams bij',
            'Het Spotify-model, want daar kiezen teams zelf hoe ze werken',
          ],
          answer: 'Nexus, want daar komt een integratieteam bij',
          why: 'Nexus voegt één klein team toe dat op het geheel let; de rest blijft zoals het is. LeSS klinkt nog lichter, maar vraagt juist een grote omslag: teams die een klantwens van begin tot eind bouwen. SAFe brengt veel rollen mee die ze niet zoeken. Het Spotify-model is geen aanpak met regels.',
        },
        {
          q: 'Drie teams gaan samen één product bouwen. Ze kiezen LeSS, een aanpak die alles van gewoon Scrum zo veel mogelijk hetzelfde laat. Hoe werken ze dan?',
          hint: 'Wat verandert er zo min mogelijk als één team er twee teams bij krijgt?',
          options: [
            'Met een extra team dat zorgt dat de drie delen samen werken',
            'Met een begeleider en managers boven de drie teams',
            'Met drie Product Owners, zodat de teams een eigen lijst hebben',
            'Met één Product Owner, één lijst en dezelfde werkperiodes',
          ],
          answer: 'Met één Product Owner, één lijst en dezelfde werkperiodes',
          why: 'Bij één product hoort één keuze wat eerst komt. Kiest elk team apart, dan bouwen ze langs elkaar heen. Verder voegt LeSS bijna niets toe. Een extra team voor het samenvoegen hoort bij Nexus en extra leiding boven de teams bij SAFe.',
        },
        {
          q: 'Een directeur las een artikel uit 2012 over hoe teams bij Spotify werken. Hij wil dat “Spotify-model” volgende maand bij jullie invoeren, met dezelfde namen voor de teams. Wat zeg je het best?',
          options: [
            '“Goede ideeën. Welk probleem wil je ermee oplossen?”',
            '“Goed plan, maar laten we met twee teams beginnen.”',
            '“Dat werkt hier niet, want wij maken geen apps.”',
            '“Goed, maar koop dan eerst de handleiding van dat model.”',
          ],
          answer: '“Goede ideeën. Welk probleem wil je ermee oplossen?”',
          why: 'Het artikel vertelt hoe één bedrijf toen werkte. Het is geen methode met stappen, en een handleiding is er niet. Begin je klein, dan kopieer je nog steeds vooral de namen. Haal er een idee uit als het past bij een probleem dat jullie echt hebben.',
        },
        {
          q: 'Een netbeheerder heeft acht teams aan één product. Hij wil vaste rollen boven de teams, elke tien weken samen plannen met de zakelijke leiding, en software die op tijd klaar is voor nieuwe stations. Welke aanpak heeft dat allemaal al in zich?',
          options: [
            'SAFe, met rollen boven de teams en vaste planningsdagen',
            'Nexus, met een klein team dat de delen samenvoegt',
            'Drie keer Nexus naast elkaar, telkens voor drie teams',
            'Het Spotify-model, met kleine teams die zelf kiezen',
          ],
          answer: 'SAFe, met rollen boven de teams en vaste planningsdagen',
          why: 'SAFe bestaat juist uit die rollen en dat vaste ritme van samen plannen. Nexus voegt alleen een klein team toe dat de delen samenvoegt. Of je zoveel structuur nodig hebt, is een andere vraag: zij kost ook mensen en overleg.',
        },
        {
          kind: 'all',
          q: 'Vier Scrum-teams bouwen samen één product. Ze kiezen Nexus, een aanpak die zo weinig mogelijk aan Scrum toevoegt. Wat krijgen ze daarbij? Kies alle juiste antwoorden.',
          options: [
            'Een manager boven de teams die de zakelijke leiding vertegenwoordigt',
            'Een klein team dat zorgt dat de delen samen één werkend geheel zijn',
            'Een planning van twee dagen met de teams, om de tien weken',
            'Eén lijst met werk en één Product Owner voor de vier teams samen',
            'Een groep directeuren die het geld over de teams verdeelt',
          ],
          answers: [
            'Een klein team dat zorgt dat de delen samen één werkend geheel zijn',
            'Eén lijst met werk en één Product Owner voor de vier teams samen',
          ],
          why: 'Met één lijst en één persoon die kiest, trekken de teams niet elk een andere kant op. Het kleine extra team let op de plek waar het misgaat: het samenvoegen. De andere drie voegen rollen en lagen toe, en die horen bij SAFe.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf zoekt een manier om met meer teams aan één product te werken. Vier namen vallen steeds. Wat krijg je bij elk?',
          pairs: [
            [
              'Nexus',
              'Een klein extra team dat zorgt dat alle delen samen werken',
            ],
            [
              'LeSS',
              'Zo min mogelijk extra’s: één lijst en één baas over het product',
            ],
            [
              'SAFe',
              'Extra rollen en lagen, en een gezamenlijke planning met vast ritme',
            ],
            [
              'Spotify-model',
              'Een verhaal over hoe één bedrijf in 2012 werkte, geen methode',
            ],
          ],
          why: 'Kijk dus eerst naar je probleem. Gaat alleen het samenvoegen mis, dan is een klein extra team genoeg. Rollen en lagen erboven kosten mensen en overleg, dus die neem je pas als je ze nodig hebt. En een beschrijving kun je niet invoeren.',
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
            'Nexus houdt de teams meer los van elkaar en voegt events toe. In Cross-Team Refinement verfijnen de teams samen het werk en zoeken ze afhankelijkheden vóórdat die in de sprint opduiken. Nexus Sprint Planning stemt het werk af. In de Nexus Daily Scrum kijken vertegenwoordigers naar het geïntegreerde resultaat.\n\nEén Nexus Sprint Review laat het geheel zien en vervangt de reviews van de teams. In de Nexus Sprint Retrospective bespreken ze daarna samen wat beter kan.',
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
          q: 'Drie teams bouwen samen één product. Een functie bleef liggen omdat twee teams dachten dat de ander hem zou afmaken. Elk team keek al apart terug op zijn eigen werk. Waar bespreek je dit?',
          options: [
            'In een gezamenlijke terugblik met mensen uit de drie teams',
            'In een extra terugblik van het team waar de functie bleef liggen',
            'In de planning, als de twee teams hun volgende werk verdelen',
            'In de demo, als klanten en gebruikers het resultaat bekijken',
          ],
          answer: 'In een gezamenlijke terugblik met mensen uit de drie teams',
          why: 'Elk team ziet maar zijn eigen kant: “wij hadden het doorgegeven.” Pas als beide kanten samen zitten, kun je afspreken wie wat afmaakt. LeSS, een aanpak voor meer teams, heeft hier een vast overleg voor: de Overall Retrospective.',
        },
        {
          q: 'Drie teams bouwen samen één product en hebben één lijst met wensen. Ze werken met LeSS, dat zo dicht mogelijk bij gewoon Scrum blijft. De nieuwe ronde begint. Hoe wordt bepaald welk team welke wens oppakt?',
          options: [
            'De teams kiezen apart, zonder van elkaar te weten wat ze pakken',
            'De Product Owner verdeelt de wensen en vertelt de teams de uitkomst',
            'Mensen uit de teams verdelen de wensen samen met de Product Owner',
            'De teams kijken samen terug en wie het best werkte, kiest eerst',
          ],
          answer: 'Mensen uit de teams verdelen de wensen samen met de Product Owner',
          why: 'De Product Owner weet wat belangrijk is, de teams weten wat ze aankunnen en wat bij elkaar hoort. Samen zijn ze er snel uit. Hoe een team zijn wens bouwt, bespreekt het daarna zelf. In LeSS heten die twee stappen Sprint Planning One en Two.',
        },
        {
          q: 'Drie teams bouwen samen één product en werken volgens Nexus, een lichte aanpak voor meer teams. Elk team zegt dat zijn deel af is, maar samen werkt het niet. Bij wie hoort de zorg voor een werkend geheel?',
          options: [
            'Bij een klein vast team dat de drie delen laat samenwerken',
            'Bij de Product Owner, die kiest welk werk eerst komt',
            'Bij de teams apart, voor hun eigen deel van het product',
            'Bij de manager van het team waarvan het deel niet werkt',
          ],
          answer: 'Bij een klein vast team dat de drie delen laat samenwerken',
          why: 'Als iedereen alleen zijn eigen deel bewaakt, is niemand verantwoordelijk voor de naad ertussen. Nexus geeft die taak daarom aan een vast team, het Nexus Integration Team. De Product Owner kiest wat er komt, maar bouwt het niet aan elkaar.',
        },
        {
          q: 'Klanten willen online zien hoe ver hun aanvraag is. Drie teams bouwen elk een deel. Is het ene team klaar, dan ligt het werk een week stil voordat het volgende begint. Wat lost dat het meest rechtstreeks op?',
          options: [
            'Een wekelijks overleg waarin de teams hun werk afstemmen',
            'Uit elk team iemand halen, en die samen alles laten bouwen',
            'Een coördinator die het volgende team op tijd waarschuwt',
            'Een langere planning, zodat het wachten er vanaf nu in past',
          ],
          answer: 'Uit elk team iemand halen, en die samen alles laten bouwen',
          why: 'Het werk ligt stil op het moment dat het van team wisselt. Bouwt één team het geheel, dan is er geen wissel meer. Afstemmen of waarschuwen maakt het wachten korter, maar het blijft. Zo’n team heet een feature team. Het kost wel iets: specialisten raken verspreid.',
        },
        {
          kind: 'match',
          q: 'Drie Scrum-teams bouwen samen één product. Ze gebruiken Nexus, een aanpak voor drie tot negen teams. Daarbij horen onder andere deze drie overleggen. Wat doen de teams in elk overleg?',
          pairs: [
            [
              'Cross-Team Refinement',
              'Vooraf uitzoeken welk team op welk team moet wachten',
            ],
            [
              'Nexus Sprint Planning',
              'Bij de start van de ronde het werk op elkaar afstemmen',
            ],
            [
              'Nexus Daily Scrum',
              'Kijken of de stukken van de teams samen nog werken',
            ],
          ],
          why: 'Weet je vooraf wie op wie wacht, dan kun je het werk zo verdelen dat niemand stilstaat. Tijdens de ronde kan het toch nog misgaan waar delen samenkomen. Daarom kijken de teams daar elke dag naar, en niet pas aan het eind.',
        },
        {
          kind: 'all',
          q: 'Nu bouwt één team alle schermen, één team alle regels en één team alle koppelingen. Een wens van een klant gaat langs alle drie. Het bedrijf maakt drie nieuwe teams, die elk een hele wens kunnen bouwen. Wat verandert er? Kies alle juiste antwoorden.',
          options: [
            'Er komt een extra laag managers boven de drie teams',
            'Een wens hoeft minder vaak van team naar team',
            'Mensen met hetzelfde vak zitten verspreid over de teams',
            'Eén team volgt een wens van begin tot eind',
            'Er komen drie losse producten, met een eigen lijst',
          ],
          answers: [
            'Een wens hoeft minder vaak van team naar team',
            'Mensen met hetzelfde vak zitten verspreid over de teams',
            'Eén team volgt een wens van begin tot eind',
          ],
          why: 'De winst is dat een wens niet meer stilligt bij een volgend team. De prijs is dat schermbouwers niet meer bij elkaar zitten, dus die moeten zelf contact houden over hun vak. Zulke teams heten feature teams, de oude componentteams.',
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
          q: 'Acht teams bouwen samen één product. Eén team maakt alle koppelingen met andere systemen. Bijna elke klantwens moet daarlangs en wacht daar. Wat pakt de oorzaak aan?',
          options: [
            'Wekelijks een extra overleg tussen de teams en dat ene team',
            'Meer mensen in dat ene team zetten, zodat het sneller gaat',
            'De andere teams hun koppelingen zelf leren maken',
            'Een groter bord waarop de wachtende wensen te zien zijn',
          ],
          answer: 'De andere teams hun koppelingen zelf leren maken',
          why: 'Teams wachten omdat ze iets niet zelf mogen of kunnen maken. Neem je dat weg, dan is er niets meer om op te wachten. Een groter team verkort de rij, maar de rij blijft. Leren kost wel tijd.',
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
          model: { id: 'pm.scaled.descale.links', after: 0 },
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
          q: 'Eén team van specialisten bouwt alle koppelingen met andere systemen. Iedereen ziet dat de andere teams daar steeds op wachten. De leiding wil de specialisten bij elkaar houden, voor de kwaliteit. Wat is de beste eerste stap?',
          options: [
            'Eén ander team zijn volgende koppeling zelf laten bouwen',
            'Op een bord laten zien welk team op welke koppeling wacht',
            'De specialisten nu al over de andere teams verdelen',
            'Twee specialisten erbij zoeken, zodat het wachten korter wordt',
          ],
          answer: 'Eén ander team zijn volgende koppeling zelf laten bouwen',
          close: 'De specialisten nu al over de andere teams verdelen',
          why: 'Zo zie je voor weinig geld of een gewoon team dit kan en of de kwaliteit goed blijft. De specialisten meteen verdelen is beter als je al weet dat het werkt. Met extra specialisten loopt alles nog langs één team, en een bord laat zien wat iedereen al weet.',
        },
        {
          q: 'Drie afdelingen bouwen elk een deel van één systeem en praten zelden met elkaar. De wet van Conway zegt: een systeem gaat lijken op hoe de makers met elkaar overleggen. Waar verwacht je de meeste fouten?',
          options: [
            'In het deel van de afdeling die als laatste klaar is',
            'Binnen de delen zelf, want daar werken de meeste mensen',
            'Waar het deel van de ene afdeling aansluit op dat van de andere',
            'Nergens in het bijzonder, want de fouten zitten in de code',
          ],
          answer: 'Waar het deel van de ene afdeling aansluit op dat van de andere',
          why: 'Binnen een afdeling overleggen mensen, dus daar passen de stukken. Tussen de afdelingen doet ieder een aanname over de ander, en die klopt vaak niet. Wil je een systeem uit één stuk, zet dan de mensen bij elkaar die het samen moeten maken.',
        },
        {
          q: 'Een klant wil zijn teams indelen zoals in een artikel uit 2012 over Spotify, met dezelfde namen en groepen. In 2020 schreef oud-medewerker Jeremiah Lee hoe het daar echt ging. Welke les haal je daaruit voor de klant?',
          options: [
            'Het werkte daar goed, maar het is sinds 2012 verouderd',
            'Het werkte daar goed, omdat het hele bedrijf tegelijk begon',
            'Ook daar was het meer een wens dan de dagelijkse praktijk',
            'De groepen werkten daar goed, maar de namen gaven verwarring',
          ],
          answer: 'Ook daar was het meer een wens dan de dagelijkse praktijk',
          why: 'Volgens Lee werkte ook Spotify nooit helemaal zo, en de schrijvers noemden hun stuk zelf een momentopname. Het is dus niet een goed voorbeeld dat later verouderde. Vraag de klant liever welk probleem hij heeft, en zoek daar iets bij.',
        },
        {
          q: 'Tien teams hangen bij hun planning een bord op met wie op wie moet wachten. Een collega zegt: “Nu we het zien, hoeven we er niets meer aan te doen.” Wat is het sterkste antwoord?',
          options: [
            '“Op het bord staat het wachten wel, maar daarmee is het niet weg.”',
            '“SAFe verbiedt dat teams iets veranderen aan wie op wie wacht.”',
            '“Minder wachten is goedkoper, dus zo’n bord hebben we niet nodig.”',
            '“Het bijhouden van zo’n bord kost ons veel te veel tijd.”',
          ],
          answer: '“Op het bord staat het wachten wel, maar daarmee is het niet weg.”',
          why: 'Een bord helpt om het wachten te regelen, maar het team dat wacht, wacht nog even lang. Kan een team het stuk zelf bouwen, dan is het wachten weg. Dat heet descaling. Het kost wel iets: specialisten raken verspreid.',
        },
        {
          kind: 'order',
          q: 'Acht teams bouwen samen één product en staan vaak stil omdat ze op elkaar wachten. Je wilt dat wachten verminderen. Zet de stappen in de juiste volgorde.',
          items: [
            'Uitzoeken welk team op welk team wacht, en waarop',
            'Weghalen wat kan, bijvoorbeeld door een team het zelf te laten doen',
            'Afspraken maken over het wachten dat overblijft',
            'Na een tijd kijken of de teams minder stilstaan',
          ],
          why: 'Wat je niet ziet, kun je niet weghalen. Haal je het weg, dan hoef je er ook niet meer over te overleggen; begin je met overleg, dan regel je wachten dat er niet hoeft te zijn. Daarna kijk je of het helpt, want met nieuw werk komt er nieuw wachten bij.',
        },
        {
          kind: 'all',
          q: 'In 2012 verscheen een bekend artikel over de teams bij Spotify: kleine teams, vakgroepen (chapters) en interessegroepen (guilds). Een collega vat het samen. Welke zinnen kloppen? Kies alle juiste antwoorden.',
          options: [
            'Een team moet uit acht mensen bestaan',
            'Het artikel laat zien hoe Spotify op dat moment werkte',
            'In een vakgroep zitten mensen met hetzelfde vak bij elkaar',
            'De baas van een medewerker hoort niet bij diens vakgroep',
            'Aan een interessegroep doe je vrijwillig mee',
          ],
          answers: [
            'Het artikel laat zien hoe Spotify op dat moment werkte',
            'In een vakgroep zitten mensen met hetzelfde vak bij elkaar',
            'Aan een interessegroep doe je vrijwillig mee',
          ],
          why: 'In een vakgroep leren mensen met hetzelfde vak van elkaar, terwijl ze in verschillende teams werken. Hun baas zit daar ook. Een interessegroep staat open voor iedereen. En omdat het artikel over dat ene moment ging, is het geen regelboek.',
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
          q: 'Je begint als adviseur bij een bedrijf dat met SAFe werkt, een aanpak om veel teams samen te laten plannen. Een coach zegt: “Hier is dat gewoon ouderwets vooraf plannen.” De teams zag je nog niet. Wat antwoord je?',
          options: [
            '“Dat hoor ik vaker. Het past ook niet bij ieder bedrijf.”',
            '“Waar zie je dat hier aan? Dan ga ik daar ook kijken.”',
            '“Vooraf plannen moet wel, met teams die op elkaar wachten.”',
            '“Bij andere bedrijven werkt het, als je het goed uitvoert.”',
          ],
          answer: '“Waar zie je dat hier aan? Dan ga ik daar ook kijken.”',
          why: 'Zijn kritiek komt vaker voor, maar of ze hier klopt, weet je nog niet. Ligt het plan vast, wat teams ook leren, dan heeft hij gelijk. Verandert het mee, dan niet. De andere antwoorden kunnen waar zijn, maar daarmee kies je een kant voordat je iets gezien hebt.',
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
          q: 'Een klant twijfelt of SAFe, een aanpak om veel teams samen te laten plannen, bij hem past. Hij vraagt het aan het bureau dat zijn mensen de SAFe-trainingen zou geven. Dat zegt: ja. Wat is het beste bezwaar tegen dat advies?',
          options: [
            'SAFe is zwaar, met veel extra functies boven de teams',
            'Het bureau verdient er zelf aan als het ja zegt',
            'Een plan voor tien weken wordt al snel een vaste belofte',
            'De directie legt SAFe op, terwijl teams zelf moeten kiezen',
          ],
          answer: 'Het bureau verdient er zelf aan als het ja zegt',
          why: 'Zegt het bureau “het werkt niet”, dan verkoopt het geen trainingen meer. Het kan toch gelijk hebben, maar laat iemand anders meekijken. De andere drie zijn ook bekende kritiek op SAFe, maar gaan niet over wie er oordeelt.',
        },
        {
          q: 'Een coach toont twaalf verhalen van bedrijven die blij zijn met SAFe, een aanpak om veel teams samen te laten plannen. Negen staan op sites van bureaus die er training in geven. “Sterk bewijs,” zegt hij. Wat werp je tegen?',
          options: [
            '“Twaalf is te weinig, bij vijftig zou ik overtuigd zijn.”',
            '“Het zijn verhalen, dus er staan geen cijfers in.”',
            '“Zo’n bureau zet de mislukkingen niet op zijn site.”',
            '“Een ander bedrijf zegt niets over hoe het hier gaat.”',
          ],
          answer: '“Zo’n bureau zet de mislukkingen niet op zijn site.”',
          why: 'De verhalen kunnen kloppen, maar je mist de slechte. Bij vijftig verhalen van dezelfde sites is dat nog zo. Leren kun je er wel van, ook zonder cijfers, zeker van bedrijven die op het jouwe lijken. Ook een overzicht van studies uit 2018 vond dat een deel van de bronnen van zulke partijen kwam.',
        },
        {
          kind: 'best',
          q: 'Een bedrijf laat al een jaar veel teams samen plannen met SAFe. Teams wachten minder op elkaar, maar zitten twee keer zo lang in overleg. De een wil stoppen, de ander doorgaan. Wat is de beste volgende stap?',
          options: [
            'Per onderdeel nagaan wat het oplost en kost',
            'De directie laten kiezen: stoppen of doorgaan',
            'Nog een half jaar doorgaan en dan opnieuw meten',
            'Stoppen, en de teams weer apart laten plannen',
          ],
          answer: 'Per onderdeel nagaan wat het oplost en kost',
          close: 'Nog een half jaar doorgaan en dan opnieuw meten',
          why: 'Een deel helpt en een deel kost tijd, dus “doorgaan of stoppen” is de verkeerde vraag. Kijk je per onderdeel, dan houd je het samen plannen en schrap je overleg dat niets oplevert. Nog een half jaar meten is het beste als je nog geen effect ziet. Hier ken je het al.',
        },
        {
          q: 'Een bedrijf heeft borden, vergaderingen en functienamen ingevoerd om agile te werken: leren, en je plan daarop aanpassen. De directie is trots. Jij wilt weten of er echt anders gewerkt wordt. Welke vraag stel je aan een team?',
          options: [
            '“Wat leerden jullie laatst waardoor het plan veranderde?”',
            '“Hoe vaak komen jullie bij elkaar om samen te plannen?”',
            '“Hoeveel van jullie hebben de training al gevolgd?”',
            '“Werken jullie prettiger dan voor de verandering?”',
          ],
          answer: '“Wat leerden jullie laatst waardoor het plan veranderde?”',
          why: 'Kan een team geen voorbeeld geven, dan heeft het vooral de buitenkant overgenomen. Dat heet een cargo cult. Hoe vaak ze plannen en wie de training deed, gaat ook over de buitenkant. Prettiger werken is mooi en het vragen waard, maar kan ook zonder dat iemand iets leert.',
        },
        {
          q: 'Met SAFe plannen veel teams op vaste momenten samen. Dat kost tijd en geld. In welke situatie krijg je er het meest voor terug?',
          options: [
            'Eén klein team bouwt een app, zonder andere partijen',
            'Vijf teams werken aan vijf eigen producten, los van elkaar',
            'Drie teams kiezen zelf wel wanneer ze samen plannen',
            'Twaalf teams en twee leveranciers bouwen samen één station',
          ],
          answer: 'Twaalf teams en twee leveranciers bouwen samen één station',
          why: 'Hoe meer partijen op elkaar moeten wachten, hoe meer een gezamenlijk moment oplevert. Zeker als er spullen besteld moeten worden die je niet meer kunt veranderen. Een klein team kan gewoon even overleggen en heeft zo’n vast ritme niet nodig.',
        },
        {
          kind: 'match',
          q: 'Je klant werkt met SAFe, een aanpak om veel teams samen te laten plannen, en vraagt wat critici en onderzoekers ervan zeggen. Wat vond je bij elke bron?',
          pairs: [
            [
              'Ken Schwaber, een van de bedenkers van Scrum',
              'Een blog: SAFe past niet bij de ideeën achter Scrum (2013)',
            ],
            [
              'Martin Fowler, een van de schrijvers van het Agile Manifesto',
              'Een waarschuwing: verkopers dringen teams een werkwijze op (2018)',
            ],
            [
              'Drie onderzoekers: Putta, Paasivaara en Lassenius',
              'Een overzicht van studies: er is nog weinig hard bewijs (2018)',
            ],
          ],
          why: 'Een bedenker van een andere methode heeft er zelf belang bij, dus weeg zijn kritiek met die kennis. Het onderzoek vond vooral verhalen van bedrijven, een deel van mensen die SAFe verkopen. Het bewijst dus niet dat het werkt, maar ook niet dat het faalt.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf heeft agile ingevoerd. Je wilt weten of er echt anders gewerkt wordt, of dat alleen de buitenkant is overgenomen. Welke vragen helpen je daarbij? Kies alle juiste antwoorden.',
          options: [
            'Hoeveel borden hangen er in de teamruimte?',
            'Maken de teams zelf hun plan?',
            'Laten de teams elke paar weken iets zien dat werkt?',
            'Hoeveel mensen hebben een certificaat gehaald?',
            'Verandert het plan als mensen iets leren?',
            'Welke titels staan er op de visitekaartjes?',
          ],
          answers: [
            'Maken de teams zelf hun plan?',
            'Laten de teams elke paar weken iets zien dat werkt?',
            'Verandert het plan als mensen iets leren?',
          ],
          why: 'Borden, titels en certificaten kun je kopen. Of het werkt, zie je aan gedrag: teams maken hun eigen plan, laten iets werkends zien en passen het plan aan door wat ze leren. Alleen de buitenkant overnemen heet een cargo cult.',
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

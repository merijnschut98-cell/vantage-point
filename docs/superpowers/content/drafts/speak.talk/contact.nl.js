// speak.talk (NL), onderwerp contact: Contact maken. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.talk.opener',
      gist: 'Een praatje is een groet: begin bij wat jullie allebei zien, geef één ding van jezelf en stel één vraag terug.',
      title: 'Een eerste zin',
      pre: [
        {
          q: 'Bij de koffie staat iemand die je één keer eerder hebt gezien. Je wilt iets zeggen, maar je weet niets slims. Wat doe je?',
          hint: 'Wat moet die eerste zin eigenlijk voor elkaar krijgen?',
          options: [
            'Je wacht tot je iets te binnen schiet wat echt de moeite waard is',
            'Je zegt iets gewoons over wat jullie allebei zien, zoals de rij',
            'Je vraagt wat ze doet en hoe haar afdeling in elkaar zit',
            'Je knikt en pakt je telefoon, dan hoeft zij ook niets',
          ],
          answer: 'Je zegt iets gewoons over wat jullie allebei zien, zoals de rij',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Slim hoeft niet. Met een gewone zin over de rij laat je merken dat je haar ziet, en ze kan er makkelijk iets op terugzeggen. Vragen hoe haar hele afdeling in elkaar zit, is veel voor bij de koffie.',
        },
      ],
      parts: [
        {
          id: 'greeting',
          title: 'Een praatje is een groet',
          teach: [
            'Je zit een paar weken bij een gemeente. In de koffiehoek staat Nel van de vergunningenbalie. “Hé, jij weer.”\n\nZe wil niet weten hoe lang je contract loopt. Ze zegt gedag, met een paar woorden extra. Jij zegt gedag terug.\n\nDie eerste zin heet je opener. Hij hoeft niets op te leveren: geen informatie, geen indruk, geen plan. Met “het regent” win je geen prijs, en dat hoeft ook niet.',
          ],
          why: [
            'In een studie onder 151 werkenden, vijftien werkdagen lang, gaven praatjes mensen een beter gevoel en leidden ze ook af (Methot en collega’s, 2021). Wel doen dus. Dat je het kort houdt, is ons advies.',
          ],
          ask: ['r0'],
        },
        {
          id: 'see',
          title: 'Begin bij wat jullie zien',
          teach: [
            'Waar haal je die zin vandaan? Kijk om je heen. De rij, de regen, de printer, een doos koeken. Jullie zien het allebei, dus zij hoeft niets uit te leggen.\n\n“Die machine denkt er vandaag lang over na.”\n\nLiever over de dingen dan over haar. “Wat zie je er moe uit” is ook iets wat je ziet, maar nu moet zij zich verantwoorden bij iemand die ze niet kent.',
          ],
          why: [
            'Uit de praktijk: iets wat voor jullie neus gebeurt, vraagt geen voorkennis. De ander kan meedoen met drie woorden.',
          ],
          ask: ['r1'],
        },
        {
          id: 'detail',
          model: { id: 'speak.talk.opener.detail', after: 0 },
          title: 'Eén ding van jezelf, dan terug',
          teach: [
            'Na de opener geef je iets kleins van jezelf, je eigen detail: “Ik kwam op de fiets, dat was een vergissing.” Dan één vraag terug: “Jij ook nat geworden?”\n\nHet detail geeft haar iets om op te reageren. De vraag laat zien dat het niet alleen over jou gaat.\n\nHoud het klein. Eén detail is genoeg; je levensverhaal bewaar je voor een lange treinreis. En één vraag, geen rijtje.',
          ],
          why: [
            'Alleen vragen voelt al snel als een intake. Alleen vertellen voelt als zenden. Met een van elk kan zij kiezen hoeveel ze meedoet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'short',
          title: 'Kort is geen nee',
          teach: [
            '“Mm,” zegt Nel, en ze kijkt weer op haar scherm. Jij denkt: stom van mij.\n\nWaarschijnlijk niet. Misschien zit ze met een boze aanvrager in haar hoofd, of is het haar eerste kop. Een kort antwoord is geen afwijzing.\n\nLaat het dan zo: een knik, “succes”, en doorlopen. Morgen zeg je weer goedemorgen. Niet repareren met nog drie vragen, en niet vragen of je iets verkeerd deed.',
          ],
          why: [
            'Na een kennismaking denken mensen vaak dat de ander hen minder aardig vond dan het geval was (Boothby en collega’s, 2018). Je eigen oordeel achteraf is dus streng.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Koffiehoek, maandag. De bonen zijn op.\n\nJe eerste idee: niets zeggen, je kent Nel alleen van gezicht.\n\nWat je zegt: “Geen bonen. Ik had hier echt op gerekend. Is thee het veilige plan?”\n\n“Mm. Dinsdag komen ze,” zegt Nel, en ze loopt weg.\n\nJe loopt niet achter haar aan. Woensdag staat ze er weer. “En, bonen?” zegt ze. “Kom, ik weet een betere machine.”',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'round',
          title: 'Nu hardop',
          teach: [
            'Een ronde Small talk. Er staat iemand bij het koffieapparaat die je nauwelijks kent, en die begint.\n\nGeef antwoord, doe er één ding van jezelf bij en eindig met één vraag. Zeg het zoals je het daar zou zeggen: met een beker in je hand, niet achter een spreekgestoelte.',
          ],
          why: [
            'In je hoofd is zo’n antwoord meteen af. Hardop merk je pas dat het drie keer zo lang wordt als je dacht.',
          ],
          drill: { id: 'smalltalk', promptId: 'scenario:s01' },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je kunt horen als het klikt: “O, jij ook?”',
      recall: [
        {
          q: 'Nel zegt bij de koffie: “Hé, jij bent er ook weer.” Je wilt gewoon vriendelijk zijn. Welk antwoord past?',
          hint: 'Is dit een vraag die een antwoord nodig heeft?',
          options: [
            '“Ja, ik zit hier volgens het contract nog tot eind maart, hoor.”',
            '“Goedemorgen! Ja, ik weer. De koffie hier begint me te bevallen.”',
            '“Ja! Hoeveel aanvragen liggen er nu eigenlijk bij jullie?”',
            '“Ja, om negen uur overleg, dan interviews, dan de stuurgroep.”',
          ],
          answer: '“Goedemorgen! Ja, ik weer. De koffie hier begint me te bevallen.”',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Zij groet, jij groet terug. Met je einddatum beantwoord je een vraag die niemand stelde. Naar de aanvragen vragen kan in je interview. En je agenda is vooral voor jou spannend.',
        },
        {
          q: 'Buiten giet het. Een medewerker die je niet kent heeft natte haren, en op tafel staat een taart. Welke zin begint bij wat jullie allebei zien, en gaat niet over haar?',
          hint: 'Waar kijken jullie allebei naar?',
          options: [
            '“U bent flink nat geworden, zeg. Kwam u van ver op de fiets?”',
            '“Ik hoorde dat er een nieuw systeem komt. Werkt u daar al mee, toevallig?”',
            '“Die taart staat er vast niet voor niets. Weet u wie er jarig is?”',
            '“Goed dat ik u bij de taart tref. Ik ben hier voor de balies.”',
          ],
          answer: '“Die taart staat er vast niet voor niets. Weet u wie er jarig is?”',
          why: 'De taart ligt voor jullie allebei op tafel. Haar natte haren zie je ook, maar die gaan over haar. Bij het nieuwe systeem en bij jouw balies gaat het over werk dat hier niet te zien is: daar moet ze eerst voor gaan nadenken. Taart is veilig. En lekker.',
        },
        {
          q: 'Nel vraagt: “En, kun je het hier een beetje vinden?” Jullie staan te wachten op heet water. Welk antwoord maakt er een praatje van?',
          hint: 'Wat krijgt Nel in handen om mee verder te gaan?',
          options: [
            '“Ja hoor, prima. Iedereen is hier heel aardig voor me.”',
            '“Ik zat eerst bij een bank, toen twee jaar in de zorg, en sinds mei hier.”',
            '“Gaat wel. Hoe lang werk jij hier, in welke functie en voor wie?”',
            '“Bijna. Gisteren zocht ik tien minuten naar de wc. Jij ook, in het begin?”',
          ],
          answer: '“Bijna. Gisteren zocht ik tien minuten naar de wc. Jij ook, in het begin?”',
          why: 'Een klein verhaal van jezelf en één vraag. “Prima” is netjes en daarmee is het op. Je loopbaan is een lang verhaal voor een kopje thee. Drie vragen tegelijk klinken als een formulier.',
        },
        {
          q: 'Je zegt tegen Nel dat de soep er goed uitziet. Ze zegt “Mm” en kijkt weer op haar telefoon. Je wilt de sfeer tussen jullie goed houden. Wat doe je?',
          hint: 'Wat weet je nu echt over wat ze van je vindt?',
          options: [
            'Je laat het zo, en groet haar morgen weer net zo vrolijk',
            'Je vraagt nog iets, over haar weekend, om het goed te maken',
            'Je vraagt of je stoort, dan is dat meteen uit de lucht',
            'Je spreekt haar voortaan niet meer aan, ze wil het niet',
          ],
          answer: 'Je laat het zo, en groet haar morgen weer net zo vrolijk',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Eén “mm” zegt weinig: ze leest misschien iets vervelends. Nog een vraag kost haar nu moeite, en “stoor ik?” dwingt haar om jou gerust te stellen. Voor altijd zwijgen is veel gevolg voor één kom soep.',
        },
        {
          q: 'Je vraagt Nel bij de lift hoe het gaat. “Druk,” zegt ze, zonder op te kijken. Je wilt vriendelijk blijven en haar niet ophouden. Wat doe je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke reacties hoeft zij niets meer te doen?',
          options: [
            '“Succes ermee” zeggen en doorlopen',
            'Uitleggen dat je gewoon even belangstelling wilde tonen',
            'Morgen gewoon weer goedemorgen zeggen',
            'Doorvragen waar het zo druk mee is, tot ze loskomt',
            'Aan haar buurman vragen wat ze tegen je heeft',
          ],
          answers: ['“Succes ermee” zeggen en doorlopen', 'Morgen gewoon weer goedemorgen zeggen'],
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Zo blijft de deur open en kost het haar niets. Uitleggen, doorvragen en navragen maken van één druk moment iets waar ze op moet reageren.',
        },
        {
          q: 'Aan de lunchtafel vraagt een man van de klant, die je nauwelijks kent: “Lekker weekend gehad?” Je wilt er een praatje van maken. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Kijk bij elk antwoord wat hij ermee kan.',
          options: [
            '“Ja, prima, niks bijzonders. En jij, waar ben je geweest en met wie?”',
            '“Ik heb zaterdag een kast in elkaar gezet en ik hield vier schroeven over.”',
            '“Ik zette een kast in elkaar en hield vier schroeven over. Jij nog geklust?”',
            '“Ja hoor. Heb jij de notulen van vrijdag al gezien? Daar stond nog iets in voor ons.”',
          ],
          answer: '“Ik zette een kast in elkaar en hield vier schroeven over. Jij nog geklust?”',
          close: '“Ik heb zaterdag een kast in elkaar gezet en ik hield vier schroeven over.”',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'De schroeven zijn iets om over te lachen, en de vraag geeft hem de beurt. Zonder vraag gaat het ook goed als jullie elkaar al kennen. Bij iemand van de klant moet hij dan zelf bedenken of hij mee mag doen.',
        },
      ],
      practice: [
        {
          q: 'Vier plekken, vier eerste zinnen. Welke zin begint bij wat jullie daar allebei zien? Koppel.',
          kind: 'match',
          hint: 'Zoek in elke zin het ding waar je naar kijkt.',
          pairs: [
            ['De koffiemachine piept en doet niets', '“Hij wil eerst aandacht, geloof ik.”'],
            ['De vergaderzaal zit nog op slot', '“Wie van ons heeft de sleutel níét?”'],
            ['Er staat een doos gevulde koeken', '“Iemand heeft iets te vieren, of goed te maken.”'],
            ['De printer knippert rood', '“Ik durf niet eens te kijken welke lade.”'],
          ],
          why: 'Geen van de vier is geestig genoeg voor de televisie, en dat hoeft ook niet. Ze wijzen naar iets wat de ander al ziet, en daar kan iedereen iets op terugzeggen.',
        },
      ],
      situation: {
        scene: 'De koffiehoek, kwart over acht. Op de machine hangt een briefje: “Defect.” Een vrouw die je nog nooit hebt gesproken vult haar theeglas.',
        ask: 'Wat zeg je tegen haar?',
        model: '“Dat briefje ken ik nu al, en ik ben hier pas een week. Is thee hier het vaste noodplan?”',
        rubric: [
          'Je begint bij iets wat jullie allebei zien',
          'Er zit één klein ding van jezelf in',
          'Je sluit af met één vraag waar ze kort op mag antwoorden',
        ],
      },
      sayIt: 'Kies iemand die je morgen tegenkomt en nauwelijks kent. Kijk in gedachten om je heen en zeg hardop je eerste zin.',
      terms: [
        { term: 'opener', def: 'Je eerste zin tegen iemand. Hij is een groet en hoeft niets op te leveren.' },
        { term: 'eigen detail', def: 'Een klein, concreet ding over jezelf waar de ander op kan reageren.' },
      ],
    },
    {
      id: 'speak.talk.exit',
      gist: 'Geef de ander iets om op door te gaan, pak op wat hij aanbiedt, en stop met een vriendelijke zin en een reden die klopt.',
      title: 'Doorpraten en netjes stoppen',
      pre: [
        {
          q: 'Op een borrel praat je al tien minuten met iemand. Over een kwartier gaat je trein. Hoe rond je het gesprek het best af?',
          hint: 'Wat weet de ander na jouw actie over waarom je weggaat?',
          options: [
            'Je wacht op een stilte en loopt dan rustig verder',
            'Je zegt dat je nog even een collega moet spreken',
            'Je zegt dat je trein zo gaat, en dat je het leuk vond',
            'Je zegt: “Nou, dan ga ik maar weer eens”',
          ],
          answer: 'Je zegt dat je trein zo gaat, en dat je het leuk vond',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Met één eerlijke zin weet hij waarom je gaat, en dat het niet aan hem ligt. “Dan ga ik maar weer eens” is netjes, maar misschien denkt hij dat je hem saai vond. En de collega is een smoes: even later ziet hij je met je jas aan naar buiten lopen.',
        },
      ],
      parts: [
        {
          id: 'offer',
          title: 'Gooi een haakje uit',
          teach: [
            'Pieter werkt in het testlab van een kabelfabriek. Bij de lunch vraagt hij: “Goed weekend?” Zeg jij “prima”, dan moet hij zelf iets nieuws verzinnen.\n\nProbeer: “Prima, de keuken is eruit. Ik ben nog nooit zo blij geweest met een kantine.”\n\nNu kan hij kiezen: de keuken, het klussen, de kantine. Dat is een haakje uitgooien: iets in je antwoord stoppen waar de ander mee verder kan. Eén is genoeg. Een bouwverslag met foto’s is een lezing.',
          ],
          why: [
            'Een antwoord zonder inhoud legt al het werk bij de ander. Die moet de volgende vraag uit het niets halen, en houdt dat niet lang vol.',
          ],
          ask: ['r0'],
        },
        {
          id: 'take',
          title: 'Pak op wat hij aanbiedt',
          teach: [
            'Pieter doet het ook: “Klussen, ja. Ik heb een caravan die elk voorjaar iets nieuws verzint.”\n\nDaar ga je op in: “Wat heeft hij dit jaar bedacht?”\n\nNiet terug naar je eigen keuken, en niet ineens over het testplan. Wat hij uit zichzelf noemt, daar wil hij meestal wel over praten. Jij hoeft dus niets slims te verzinnen: het onderwerp ligt al op tafel, naast zijn boterham.',
          ],
          why: [
            'Hij koos die caravan zelf. Een onderwerp uit jouw hoofd heeft hij niet gekozen, en misschien heeft hij er niets over te zeggen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'stop',
          model: { id: 'speak.talk.exit.stop', after: 0 },
          title: 'Eén slotzin, met een echte reden',
          teach: [
            'Een praatje mag op. Sluit het zelf af met een slotzin: iets aardigs over wat hij vertelde, plus waarom je gaat. “Ik moet om één uur aan de testbank staan. Succes met je caravan.”\n\nNeem de echte reden. Wie “even koffie halen” zegt en aan zijn bureau gaat zitten, wordt gezien. Niets bijzonders te doen? “Ik ga weer aan de slag” is waar genoeg.\n\nEn dan ga je ook echt.',
          ],
          why: [
            'In een onderzoek naar 932 gesprekken stopte er bijna geen op het moment dat allebei dat wilden (Mastroianni en collega’s, 2021). Mensen wisten het ook niet van elkaar. Iemand moet het dus zeggen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Vrijdag, de kantine. Pieter: “En, lukt het al een beetje, met al die kabels?”\n\nJe eerste idee: “Ja, goed.”\n\nWat je zegt: “Ik herken nu een haspel. Maandag nog niet.”\n\nPieter grijnst. “Wacht tot je er een met de hand hebt moeten terugrollen. Heb ik een hele zomer gedaan.”\n\nJe pakt het: “Een hele zomer? Waar was de motor?”\n\n“Die was ik.”\n\nTien minuten later: “Mijn trein gaat om half vijf. Ik kijk nu anders naar die haspels.”',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Aan tafel',
          teach: [
            'Een ronde Small talk, aan een klantdiner. De plantmanager zit naast je en begint.\n\nGeef antwoord met één haakje erin. Houd het kort genoeg voor iemand met een vork in zijn hand, en geef daarna hem de beurt.',
          ],
          why: [
            'Aan tafel kan hij niet weg. Na een kort antwoord kiest hij zelf of hij doorvraagt; na drie minuten kiest hij niets meer.',
          ],
          drill: { id: 'smalltalk', promptId: 'scenario:s02' },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Alleen de slotzin',
          teach: [
            'Nu oefen je het einde. Pieter vertelt al een kwartier over zijn volkstuin en de slakken, en jij moet naar de trein.\n\nNeem je slotzin op: iets van hem erin, de echte reden, en dan niets meer. Geen “nou ja”, geen sorry, geen tweede afscheid.',
          ],
          why: [
            'Wie na zijn slotzin doorpraat, maakt het gesprek weer open. Dan moet je nog een keer afscheid nemen, en dat is lastiger.',
          ],
          voice: {
            kind: 'free',
            text: 'Pieter praat al een kwartier over zijn volkstuin en de slakken. Jouw trein gaat om kwart voor vijf.',
            seconds: 15,
            measure: ['pace', 'endings'],
            check: ['hisWord', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je na een goede slotzin kunt horen: “Ga maar gauw. Volgende week de rest.”',
      recall: [
        {
          q: 'Een inkoper van de kabelfabriek vraagt: “En, hoe was je vakantie?” Met welk antwoord geef je hem iets waar hij op door kan vragen?',
          hint: 'Bij welk antwoord weet hij meteen wat hij kan vragen?',
          options: [
            '“Heel goed, echt even bijgekomen. Lekker rustig gehad, dank je.”',
            '“Goed. We gingen kamperen en de eerste nacht dreef mijn matras weg.”',
            '“Goed. Maandag Lyon, dinsdag Avignon, woensdag de kust, toen Nice.”',
            '“Goed, dank je wel. Maar nu weer snel aan de slag, want er ligt genoeg.”',
          ],
          answer: '“Goed. We gingen kamperen en de eerste nacht dreef mijn matras weg.”',
          why: 'Van één drijvend matras wil je meer weten. “Lekker rustig” is aardig en dood. De hele route is een reisverslag, daar zit geen plek in om in te springen. “Weer aan de slag” sluit af.',
        },
        {
          q: 'Pieter zegt: “Rustig weekend. Alleen zaterdag met de kinderen in een stoomtrein gezeten.” Je wilt er een leuk praatje van maken. Wat zeg je?',
          hint: 'Welk woord van hem is het levendigst?',
          options: [
            '“Wat leuk. Wij zijn zaterdag naar de bouwmarkt geweest.”',
            '“Fijn. Heb je nog naar de metingen van vrijdag kunnen kijken?”',
            '“Een echte stoomtrein? Wie vond dat het mooist, jij of zij?”',
            '“Leuk. En verder, nog iets anders gedaan dit weekend?”',
          ],
          answer: '“Een echte stoomtrein? Wie vond dat het mooist, jij of zij?”',
          why: 'Je blijft bij wat hij zelf op tafel legde. De bouwmarkt haalt het naar jou, de metingen halen het naar werk. En met “nog iets anders” zeg je dat die trein niet genoeg was.',
        },
        {
          q: 'Op een borrel praat je al twintig minuten met een man over zijn zeilboot. Niemand wacht op je, maar je wilt ook de rest van de zaal nog zien. Je wilt eerlijk zijn en hem niet beledigen. Welke zin zeg je?',
          hint: 'Welke zin kun je morgen nog waarmaken?',
          options: [
            '“Mooie boot. Ik ga nog even de zaal rond. Behouden vaart!”',
            '“Ik haal even wat te drinken. Blijf staan, ik ben zo terug.”',
            '“Ik zie mijn collega zwaaien, die heeft me dringend nodig.”',
            '“Tja, zo zie je maar. Het is alweer bijna zes uur, hè.”',
          ],
          answer: '“Mooie boot. Ik ga nog even de zaal rond. Behouden vaart!”',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Even de zaal rond mag gewoon, daar is een borrel voor. Het drankje en de zwaaiende collega zijn verzonnen, en hij kan het zien. Bij “bijna zes uur” moet hij raden wat je bedoelt.',
        },
        {
          q: 'Je klant vertelt in de gang enthousiast over haar nieuwe keuken. Over drie minuten begint jouw overleg. Wat is het beste om te doen?',
          kind: 'best',
          hint: 'Wat weet zij na jouw zin, en wat niet?',
          options: [
            'Je luistert tot ze klaar is, en loopt dan snel naar je overleg',
            'Je zegt: “Ik moet ervandoor, sorry!” en loopt door',
            'Je zegt: “Leuk! Hier moeten we het nog eens over hebben.”',
            'Je zegt: “Mijn overleg begint zo. Succes met de keuken!”',
          ],
          answer: 'Je zegt: “Mijn overleg begint zo. Succes met de keuken!”',
          close: 'Je zegt: “Ik moet ervandoor, sorry!” en loopt door',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Ze hoort waarom je gaat en dat je luisterde. “Sorry, ervandoor” is eerlijk, en genoeg als je al te laat bent, maar dan weet ze niet of je haar verhaal hoorde. “Nog eens over hebben” klinkt warm, maar het is een belofte, en ze weet niet dat je moet gaan.',
        },
        {
          q: 'Iemand vraagt: “Nog iets leuks gedaan?” Bij welke antwoorden krijgt de ander iets in handen om op door te gaan? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kun je bij dit antwoord een vraag bedenken die niet “wat dan?” is?',
          options: [
            '“Gehockeyd. Wij stonden om half negen klaar en de scheids niet.”',
            '“Nee joh, niet veel bijzonders eigenlijk, het was wel rustig.”',
            '“De soep van mijn oma nagemaakt. Zij mag het nooit horen.”',
            '“Ja hoor, best wel, het was een prima weekend. En jij dan?”',
            '“Ach, gewoon een weekend, je kent het wel, zo weer voorbij.”',
          ],
          answers: [
            '“Gehockeyd. Wij stonden om half negen klaar en de scheids niet.”',
            '“De soep van mijn oma nagemaakt. Zij mag het nooit horen.”',
          ],
          why: 'De scheidsrechter en de soep roepen vanzelf een vraag op. “En jij?” geeft de beurt terug zonder iets erbij, dus de ander begint weer van voren.',
        },
        {
          q: 'Pieter vertelt je na het werk over de meervallen in zijn aquarium. Je fiets staat bij de fietsenmaker, en die sluit om vijf uur. Je wilt eerlijk zijn, en toch hartelijk. Wat zeg je?',
          hint: 'Leg elke zin naast de twee dingen die je weet.',
          options: [
            '“Ik moet gaan, ik heb nog een hoop te doen. Tot gauw weer!”',
            '“De fietsenmaker sluit om vijf uur. Doe de meervallen de groeten.”',
            '“Leuk, dat aquarium! Ik moet even bellen, ik ben zo terug.”',
            '“Ik moet naar de fietsenmaker. Sorry dat ik je onderbreek.”',
          ],
          answer: '“De fietsenmaker sluit om vijf uur. Doe de meervallen de groeten.”',
          why: 'Je noemt de echte reden, en iets van hem: zo weet hij dat je luisterde. “Sorry dat ik je onderbreek” is ook eerlijk, maar maakt van een gewoon afscheid iets vervelends. “Een hoop te doen” klinkt als een smoes, en “zo terug” is er een.',
        },
      ],
      practice: [
        {
          q: 'De plantmanager komt bij de poort naast je staan en vraagt of het een beetje lukt. Er volgt een kort praatje dat jij afsluit. Zet het in de goede volgorde.',
          kind: 'order',
          hint: 'Welke zin kan er niet zijn zonder de zin van een ander ervoor?',
          items: [
            '“Aardig. Ik ben net wel verdwaald tussen de haspels.”',
            '“Verdwaald? Vorig jaar liep hier een koerier een halfuur rond.”',
            '“Een halfuur! Heeft dat pakje het nog gehaald?”',
            '“Ik moet door naar het testlab. Als ik het vind.”',
          ],
          why: 'Jij gooit het verdwalen uit, hij komt met de koerier, jij pakt die op, en je sluit af met iets uit het gesprek zelf. De koerier is voor zover bekend weer terecht.',
        },
      ],
      situation: {
        scene: 'Na je presentatie sta je met een productieleider bij de kapstok. Hij zegt: “Morgen ben ik vrij. Eindelijk de schuur.” Over twee minuten vertrekt je lift.',
        ask: 'Wat zeg je op zijn schuur, en hoe sluit je daarna af?',
        model: '“Vrij, met een schuur. Is dat opruimen of afbreken?” En na zijn antwoord: “Mijn lift staat te wachten. Ik hoop dat je de vloer terugvindt.”',
        rubric: [
          'Je eerste zin gaat op de schuur in',
          'Je noemt de echte reden waarom je gaat',
          'Je afscheid is kort en daarna ben je weg',
        ],
      },
      sayIt: 'Iemand vraagt morgen hoe je weekend was. Zeg nu hardop een antwoord van twee zinnen met één haakje erin.',
      terms: [
        { term: 'haakje uitgooien', def: 'Iets in je antwoord stoppen waar de ander een vraag over kan stellen of op door kan gaan.' },
        { term: 'slotzin', def: 'De zin waarmee je een praatje afsluit: iets vriendelijks en de echte reden dat je gaat.' },
      ],
    },
    {
      id: 'speak.talk.floor',
      gist: 'Lees eerst de plek en de handen, vraag naar het werk dat je ziet, en blijf dezelfde op de vloer en boven.',
      title: 'Op de vloer en bij de directie',
      pre: [
        {
          q: 'Eerste dag in een glasfabriek. Een operator pakt flessen van een lopende band en keurt ze. Hij kent je niet. Wanneer begin je een praatje?',
          hint: 'Kijk vanuit hem: wat kost jouw zin hem nu?',
          options: [
            'Meteen, anders denkt hij dat je hem staat te controleren',
            'Als hij even opkijkt of de band stilstaat, en dan kort',
            'Aan het eind van zijn dienst, dan stoor je zeker niet',
            'Zodra je naast hem staat, hard genoeg om over de band te komen',
          ],
          answer: 'Als hij even opkijkt of de band stilstaat, en dan kort',
          why: 'Hij heeft zijn ogen en handen nodig voor de flessen, dus een gesprek stoort hem nu. Staat de band stil of kijkt hij op, dan heeft hij even tijd. Aan het eind van zijn dienst wil hij waarschijnlijk naar huis.',
        },
      ],
      parts: [
        {
          id: 'place',
          title: 'Lees eerst de plek',
          teach: [
            'Op de vloer werkt een praatje anders dan bij de koffie. Kijk eerst. Hoe luid is het? Wat doet hij? Hoeveel tijd is er?\n\nEn wie komt naar wie? Jij loopt zijn werkplek in, dus jij bent de gast. Zeg wie je bent en wat je komt doen. Bij het koffieapparaat koos hij zelf om daar te staan en kan hij weglopen. Aan zijn machine niet.',
          ],
          why: [
            'Wie aan een lopende band werkt, kan niet weg als jij begint. Hij kan alleen ondergaan dat je er staat.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hands',
          title: 'Kijk naar zijn handen',
          teach: [
            'Aziz keurt flessen aan het eind van de koeloven. Elke paar tellen pakt hij er een. Nu geen vraag.\n\nEen goed moment: de band staat stil, hij kijkt zelf op, of hij heeft niets in zijn handen. Twijfel je: “Komt het uit?” Een nee is goed: “Dan kom ik later.”\n\nGevaar staat hier los van. Kan iemand zich bezeren, dan waarschuw je meteen, en haal je de leidinggevende op de vloer erbij.',
          ],
          why: [
            'Een fles die hij mist terwijl hij jou antwoordt, kan bij de klant belanden. Jouw vraag kan tien minuten wachten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curious',
          model: { id: 'speak.talk.floor.curious', after: 0 },
          title: 'Nieuwsgierig, niet wroeten',
          teach: [
            'Vraag naar wat voor je neus gebeurt: “Waar kijk je naar, bij zo’n fles?” Daar weet hij alles van en jij niets, en dat mag je laten merken.\n\nLaat nog weg: wie er slordig werkt, wat hij verdient, hoe het thuis is, en wat hij van zijn baas vindt. Schrijf je iets op, zeg dan waarvoor en of zijn naam erbij staat. Weet je dat niet, zeg dat ook, en zoek het uit.',
          ],
          why: [
            'Bij vragen over mensen gaat hij zich afvragen wat jij met het antwoord doet. Bij een vraag over de fles in zijn hand ziet hij dat meteen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je staat bij de keuring met een map onder je arm. Aziz houdt een fles tegen de lamp, en gooit hem in de schervenbak. Hij heeft oordoppen in. Jij wilt weten waarom die fles eruit moest, en of dat vaak gebeurt.',
            ask: 'Wat doe je nu, en wat zeg je straks?',
            reveal: 'Nu: een knik, meer niet. Zijn handen zijn bezig en hij hoort je slecht.\n\nAls de band stilstaat: “Ik kijk deze week mee, van het adviesbureau. Komt het uit? Waaraan zag je dat die fles niet goed was?”\n\nAziz pakt de volgende afkeur en houdt hem voor de lamp. “Belletje in de hals. Nee, daar. Je kijkt alsof je wijn gaat proeven.”\n\nHoe vaak het gebeurt, vraag je later. Met een pen in de aanslag klinkt dat als een telling van zijn fouten.',
          },
          ask: ['r2'],
        },
        {
          id: 'same',
          title: 'Boven en beneden dezelfde',
          teach: [
            'Met de directeur heb je vaak een afspraak, een kamer en twintig minuten. Je zinnen gaan over andere dingen en komen sneller bij de kern.\n\nJij verandert niet: dezelfde jij. Geen nagedaan accent op de vloer, geen gespeelde liefde voor hun voetbalclub, en boven niet ineens deftige woorden. Zeg op de vloer niets over de directie dat je boven niet zou zeggen, en andersom.',
          ],
          why: [
            'De vloer en de directie spreken elkaar ook. Wie twee verhalen heeft, valt een keer door de mand, en is dan in beide kamers zijn krediet kwijt.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'round',
          title: 'De eerste operator',
          teach: [
            'Nu een ronde uit de echte wereld: je eerste dag bij een nieuwe klant, en je spreekt een operator aan.\n\nBedenk eerst waar ze staat en wat haar handen doen. Zeg dan hardop je eerste zinnen: wie je bent, waarom je er bent, en je vraag.\n\nDe opdracht vraagt wat haar stoort. Aan het werk mag dat, aan mensen niet. Begin bij iets wat je ziet, en houd je vraag klein. Zegt ze niets, dan is dat ook goed.',
          ],
          why: [
            'Zo’n eerste vraag klinkt op papier gewoon. Hardop hoor je of het een vraag is of een inspectie.',
          ],
          drill: { id: 'real', promptId: 'work:w22' },
          ask: ['r5'],
        },
        {
          id: 'say',
          title: 'Nu voor de directeur',
          teach: [
            'Dezelfde ochtend, andere plek. De directeur staat naast je bij de lift en heeft twee minuten.\n\nNeem op wat je zegt: iets wat je vanochtend zag, en één vraag waarop meer kan komen dan ja of nee. Noem niemand bij naam. En praat zoals je beneden praatte, alleen over iets anders.',
          ],
          why: [
            'Bij een directeur is de verleiding groot om alles te melden wat je zag. Wat je van een operator hoorde, is nog geen bericht voor boven.',
          ],
          voice: {
            kind: 'free',
            text: 'De directeur van de glasfabriek, bij de lift, twee minuten. Jij stond vanochtend een uur bij de keuring van de flessen.',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'calmPace'],
            compare: 'none',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'Wat je op de vloer kunt horen als het goed zat: “Kom, ik laat het je zien.”',
      recall: [
        {
          q: 'In de vormhal dragen jullie oordoppen, zo luid is het. Een operator loopt heen en weer tussen twee machines. Jij hebt een vraag die vandaag of morgen beantwoord mag worden. Wat doe je?',
          hint: 'Wat doet jouw vraag met zijn looproute?',
          options: [
            'Je stelt je vraag hard en kort, dan is het zo gebeurd',
            'Je wenkt hem even naar je toe, dan hoeft hij niet te zoeken',
            'Je vraagt het aan de ploegleider, dan heeft hij geen last',
            'Je knikt, gaat opzij en wacht op een rustig moment',
          ],
          answer: 'Je knikt, gaat opzij en wacht op een rustig moment',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Je vraag heeft geen haast en zijn machines wel. Wenken haalt hem van zijn werk. De ploegleider weet vast iets, maar dat is hoe hij denkt dat het gaat, niet hoe de operator het doet.',
        },
        {
          q: 'De band loopt. Aziz kijkt even op en zegt: “Zeg het maar, maar ik kijk je niet aan.” Je hebt tien vragen over de keuring. Wat doe je?',
          hint: 'Waar gaf hij precies ruimte voor?',
          options: [
            'Je stelt ze vlot achter elkaar, nu hij ja heeft gezegd',
            'Je stelt er één, en vraagt wanneer de rest wel kan',
            'Je zegt dat het niet hoeft en loopt verder zonder vraag',
            'Je wacht tot hij je wel aankijkt, al duurt dat de middag',
          ],
          answer: 'Je stelt er één, en vraagt wanneer de rest wel kan',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Hij biedt een klein beetje aandacht, met zijn ogen op de flessen. Tien vragen is veel meer dan dat. Weglopen weigert wat hij aanbood, en staan wachten kijkt hem op de vingers.',
        },
        {
          q: 'Eerste dag aan de band, je kent niemand. Welke vragen zijn nieuwsgierig zonder te wroeten? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke vraag kan het antwoord iemand later last geven?',
          options: [
            '“Waar let je op als je zo’n fles omhoog houdt?”',
            '“Wie van de andere ploeg maakt de meeste fouten?”',
            '“Wat doe je als de band opeens stilvalt?”',
            '“Is jullie ploegleider een beetje te doen?”',
            '“Hoe lang duurde het voor je dat zo snel zag?”',
          ],
          answers: [
            '“Waar let je op als je zo’n fles omhoog houdt?”',
            '“Wat doe je als de band opeens stilvalt?”',
            '“Hoe lang duurde het voor je dat zo snel zag?”',
          ],
          why: 'Deze drie gaan over zijn werk en zijn vak. De andere twee vragen een oordeel over mensen die er niet bij zijn, aan iemand die niet weet waar dat terechtkomt.',
        },
        {
          q: 'Een operator vroeg hoe je het hier vindt, en je zei: leuke mensen, sombere kantine. ’s Middags vraagt de directeur hetzelfde. Zij en de operators spreken elkaar geregeld. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wat als zij en de operator elkaar straks spreken?',
          options: [
            'Dat je onder de indruk bent van haar bedrijf en de koers',
            'Iets over de mensen; de kantine valt buiten je opdracht',
            'Leuke mensen, en eerlijk gezegd een wat sombere kantine',
            'Dat de operators de kantine somber vinden en anders willen',
          ],
          answer: 'Leuke mensen, en eerlijk gezegd een wat sombere kantine',
          close: 'Iets over de mensen; de kantine valt buiten je opdracht',
          why: 'Het is jouw eigen indruk, dus die kun je op beide plekken geven. De kantine weglaten is netjes, en prima als je er nog tegen niemand over begon. Hier zijn er dan twee verschillende antwoorden. En met “de operators vinden” leg je jouw woorden in hun mond.',
        },
        {
          q: 'Een collega vloekt op de vloer mee en doet alsof hij fan is van de club van de ploeg. Hij houdt niet van voetbal. “Zo gaan ze praten,” zegt hij. Wat is het sterkste bezwaar?',
          hint: 'Wat gebeurt er bij de eerste vraag over de wedstrijd van zondag?',
          options: [
            'Dat vloeken op het werk niet past bij een adviesbureau',
            'Dat hij zo meer tijd kwijt is aan voetbal dan aan het werk',
            'Dat ze het merken als het gespeeld is, en hem minder geloven',
            'Dat de directeur het kan horen en dan denkt dat hij partij kiest',
          ],
          answer: 'Dat ze het merken als het gespeeld is, en hem minder geloven',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Eén vraag over de opstelling en hij staat met zijn mond vol tanden. Vloeken en tijd zijn te bespreken, maar het echte risico is dat ze daarna ook zijn belangstelling voor het werk niet meer geloven.',
        },
        {
          q: 'Een operator heeft net haar machine stilgezet en trekt haar handschoenen uit. Ze kent je niet en kijkt je aan. Jij wilt haar iets vragen over haar werk. Welke opening past?',
          hint: 'Wat wil zij eerst weten over iemand met een map?',
          options: [
            '“Hoi, ik kijk hier deze week mee voor het bureau. Kom ik gelegen?”',
            '“Hoi! Mooie machine heb je zeg. Hoe oud is dat apparaat eigenlijk wel niet?”',
            '“Hoi, ik zoek hier verspilling. Waar verlies jij de meeste tijd?”',
            '“Hoi, niet schrikken hoor, ik kom hier echt niemand controleren.”',
          ],
          answer: '“Hoi, ik kijk hier deze week mee voor het bureau. Kom ik gelegen?”',
          why: 'Ze weet wie je bent en mag nee zeggen. De machine is een aardig onderwerp, maar ze weet nog niet wie het vraagt. “Verspilling zoeken” klinkt als een controle, en “niet schrikken” ook, op zijn eigen manier.',
        },
        {
          q: 'De directeur vraagt bij de lift: “En, wat zeggen ze beneden?” Je sprak pas één operator. Hij baalt van het nieuwe rooster en weet niet dat jij dit aan de directeur kunt vertellen. Wat kun je het best zeggen?',
          hint: 'Van wie is dat verhaal, en weet hij dat jij hier staat?',
          options: [
            '“Eén van hen baalt van het nieuwe rooster, ik zeg niet wie.”',
            '“Ze lijken beneden best tevreden, niets bijzonders gehoord.”',
            '“Ik sprak er pas één. Wat wilt u zelf van hen weten?”',
            '“Het nieuwe rooster zit ze dwars, dat moet u echt weten.”',
          ],
          answer: '“Ik sprak er pas één. Wat wilt u zelf van hen weten?”',
          why: 'Je bent eerlijk over hoe weinig je weet, en wat de operator je vertelde blijft tussen jullie. Zonder naam kan de directeur nog steeds raden wie het was. “Best tevreden” is niet waar, en “het zit ze dwars” maakt van één man een hele ploeg.',
        },
      ],
      practice: [
        {
          q: 'Je bent een ochtend in een fabriek en wilt een operator iets vragen over zijn werk. Je ziet hem op vier momenten. Wat doe je op elk moment?',
          kind: 'match',
          hint: 'Kijk per moment of hij kan, en of hij wil.',
          pairs: [
            ['De band loopt en zijn handen zijn bezig', 'Knikken en wachten'],
            ['De band staat stil en hij kijkt je aan', 'Zeggen wie je bent en vragen of het uitkomt'],
            ['Hij zit in de pauzeruimte met zijn brood', 'Een gewoon praatje, je vragen kunnen later'],
            ['Hij zegt: “Nu even niet”', '“Prima, ik probeer het vanmiddag”'],
          ],
          why: 'Heeft hij zijn handen vol, dan stoor je hem. Staat de band stil, dan heeft hij tijd, maar hij weet nog niet wie je bent. Zijn pauze is van hem, dus praat dan niet over je vragen. En zegt hij nee, dan kom je later terug.',
        },
      ],
      situation: {
        scene: 'De menghal van de glasfabriek. Een operator loopt met een emmer scherven naar de trechter. Jij wilt weten hoe hij bepaalt hoeveel scherven erbij gaan. Hij kent je niet.',
        ask: 'Wat doe je nu, en wat zeg je daarna?',
        model: 'Ik ga opzij en wacht tot de emmer leeg is. Dan: “Ik loop deze week mee van het adviesbureau. Heb je een minuut? Waaraan zie je hoeveel scherven erbij kunnen?”',
        rubric: [
          'Je wacht tot zijn handen vrij zijn',
          'Je zegt wie je bent en laat hem nee kunnen zeggen',
          'Je vraagt naar het werk dat je voor je ziet',
        ],
      },
      sayIt: 'Zeg hardop hoe je jezelf in twee zinnen voorstelt aan iemand die staat te werken. Zeg ze daarna nog eens alsof het de directeur is.',
      terms: [
        { term: 'goed moment', def: 'Een moment waarop de ander kan praten: de handen vrij, genoeg stilte, en hij mag nee zeggen.' },
        { term: 'dezelfde jij', def: 'Op de vloer en bij de directie andere onderwerpen, maar geen ander mens en geen ander verhaal.' },
      ],
    },
    {
      id: 'speak.talk.business',
      gist: 'Van praatje naar werk stap je openlijk of vandaag niet; zou je niet hardop zeggen waarom je iets vraagt, vraag het dan niet.',
      title: 'Van praatje naar werk',
      pre: [
        {
          q: 'Op een receptie vertelt iemand van een ander bedrijf over een probleem waar jij veel van weet. Je wilt haar misschien helpen, maar het mag niet voelen als verkopen. Wat doe je als eerste?',
          hint: 'Zij is daar met een glas in haar hand. Wat weet je nog niet?',
          options: [
            'Zeggen dat jullie dat doen, voor het moment voorbij is',
            'Uitzoeken of ze er hier en nu over verder wil praten',
            'Laten horen dat jij veel van zulke problemen weet',
            'Een richtprijs noemen, zodat ze weet waar ze aan toe is',
          ],
          answer: 'Uitzoeken of ze er hier en nu over verder wil praten',
          why: 'Wie een probleem noemt, vraagt nog niet om hulp. Misschien wil ze gewoon even klagen. Begin je meteen over wat jullie doen of wat het kost, dan voelt het voor haar alsof je iets wilt verkopen.',
        },
      ],
      parts: [
        {
          id: 'signal',
          title: 'Is dit al een vraag?',
          teach: [
            'Op de receptie van een brancheorganisatie staat Jolanda, hoofd operations bij een verpakkingsbedrijf. “Die omstellingen. Ik word er gek van.”\n\nEen vraag is dat nog niet. Tekenen dat ze verder wil: ze vraagt hoe jij het zou doen, ze komt er zelf op terug, ze zoekt een rustiger plek.\n\nKijk ook wie meeluistert, en of jij hier iets te bieden hebt. Zo niet: gewoon meeleven, en haar haring laten eten.',
          ],
          why: [
            'Wie op elke zucht met een aanbod komt, krijgt op de volgende receptie alleen nog over het weer te horen.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'open',
          title: 'Zeg dat je overstapt',
          teach: [
            'Wil je over werk beginnen, zeg dat dan. Dat is openlijk overstappen: “Mag ik even over werk? Met omstellen helpen wij bedrijven. Zal ik je volgende week bellen?”\n\nZe ziet wat je doet en kan nee zeggen. Als junior beloof je geen prijs en geen resultaat. Zeg wie er meekomt: “Ik neem mijn projectleider mee.”\n\nHoe je bij een bestaande klant een probleem aankaart, lees je in “Een klant laten groeien”, bij Projecten.',
          ],
          why: [
            'Een aanbod dat als aanbod klinkt, kan ze wegen. Zit het verpakt in belangstelling, dan merkt ze pas later waar ze in zat.',
          ],
          ask: ['r2'],
        },
        {
          id: 'nottoday',
          title: 'Vandaag niet',
          teach: [
            'Niet overstappen is ook een keuze. Laat het liggen als een concurrent meeluistert, als ze het in vertrouwen zegt, als ze klaar is met werk, of als jij het niet kunt waarmaken.\n\nJe mag dan wel een haakje uitgooien, iets waar zij op in kan gaan als ze wil: “Daar kan ik uren over praten, maar niet met een bitterbal in mijn hand.”\n\nPakt ze het niet op, dan is dat haar antwoord. Wat ze in vertrouwen zei, geef je niet door zonder het te vragen.',
          ],
          why: [
            'Ze vertelde het aan iemand bij een statafel, niet aan een bureau. Hoe jij ermee omgaat, bepaalt of ze je later nog iets vertelt.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Jolanda, zacht: “Tussen ons: ons nieuwe planpakket is een ramp. De directie weet het nog niet.” Naast jullie knikt iemand van een ander bureau mee. Jullie doen veel met planpakketten, en jij hebt in januari nog niets te doen.',
            ask: 'Stap je over? Wat zeg je nu, en wat doe je morgen?',
            reveal: 'Niet hier: ze zegt “tussen ons” en er luistert een ander mee.\n\nNu: “Dat klinkt als een hoop gedoe voor je.” En later, als jullie alleen staan: “Wil je er eens rustig over praten? Zeg het maar.”\n\nMorgen: niets doorgeven. Ook niet aan je projectleider, met haar naam erbij, zonder haar ja.\n\nDat jij in januari tijd hebt, doet hier niet toe.',
          },
          ask: ['r3'],
        },
        {
          id: 'tactic',
          model: { id: 'speak.talk.business.tactic', after: 0 },
          title: 'Als gezelligheid een truc wordt',
          teach: [
            'Belangstelling wordt een truc als er een bijbedoeling achter zit die je niet hardop zou zeggen.\n\nToets jezelf. Had je naar het examen van haar zoon gevraagd als er nooit een opdracht in zat? Zou je kunnen zeggen waarom je het vraagt?\n\nAlarmbellen: je onthoudt privézaken om ze te gebruiken, je bent het ineens met alles eens, of elk gezellig gesprek eindigt bij jullie diensten.\n\nBetrap je jezelf? Laat het aanbod vandaag zitten.',
          ],
          why: [
            'Je hoeft niet te doen alsof je nooit werk zoekt. Dat weet ze, jij staat daar met een naambordje. Het gaat om wat je verzwijgt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'reply',
          title: 'Jolanda bij de statafel',
          teach: [
            'Nu jij. Tik op “Laat horen”, kijk weg en antwoord Jolanda. Daarna zegt ze nog iets, en antwoord je weer.\n\nGeef eerst terug wat je hoorde. Kies zelf of je over werk begint. Doe je het, doe het dan hoorbaar. Beloof niets wat je niet in de hand hebt.',
          ],
          why: [
            'Wat ze na je eerste antwoord zegt, kan veranderen wat er past. Luister dus opnieuw voor je verdergaat met je plan.',
          ],
          voice: {
            kind: 'reply',
            text: 'Receptie van een brancheorganisatie. Jolanda leidt de operatie bij een verpakkingsbedrijf. Jij bent junior: prijzen en de agenda van je collega’s ken je niet.',
            lines: [
              'Ach, hou op. Elke dinsdag staan we stil omdat de verkeerde rollen folie klaarliggen. Ik droom er al van.',
              'Ja, dat. Zeg, jullie doen toch iets met dit soort dingen? Niet dat ik vanavond iets ga tekenen, hoor.',
            ],
            earFirst: true,
            after: 'Eerst een ergernis van elke dinsdag: stilstaan door de verkeerde rollen folie. Daarna een vraag naar jullie werk, met een grens erbij: vanavond tekent ze niets.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'noShrink'],
            compare: 'none',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je na een open overstap kunt horen: “Ja, bel maar.” Of: “Vanavond niet.” Met allebei kun je verder.',
      recall: [
        {
          q: 'Na een branchedag zegt een bedrijfsleider: “Bij ons loopt de planning elke week vast.” Hij kijkt intussen de zaal in en prikt een blokje kaas. Wat lees je hierin?',
          hint: 'Wat doet hij terwijl hij het zegt?',
          options: [
            'Een opening: hij noemt zelf het probleem, dus je biedt hulp aan',
            'Een opmerking bij een glas: je leeft mee en wacht of er meer komt',
            'Een test: hij wil zien of jij durft te zeggen wat jullie kunnen',
            'Een grens: hij wil niet over werk, dus je begint over iets anders',
          ],
          answer: 'Een opmerking bij een glas: je leeft mee en wacht of er meer komt',
          why: 'Hij vraagt niets en kijkt al verder. Meteen hulp aanbieden maakt van een zucht een verkoopgesprek. Snel van onderwerp wisselen is ook raar: hij mag er best over doorgaan.',
        },
        {
          q: 'Op een receptie klaagt een klant voor de derde keer over haar machine. Ze neemt je apart: “Hoe pakken jullie zoiets aan?” Jij deed zelf zo’n project. Over vijf minuten begint de toespraak. Wat doe je?',
          hint: 'Tel de tekenen die ze geeft.',
          options: [
            'Je leeft met haar mee en laat het werk vanavond rusten',
            'Je legt de aanpak helemaal uit, nu ze er zelf naar vraagt',
            'Je vertelt kort hoe jullie beginnen en stelt een moment voor',
            'Je vraagt je projectleider om haar er morgen over te bellen',
          ],
          answer: 'Je vertelt kort hoe jullie beginnen en stelt een moment voor',
          why: 'Ze vraagt er zelf naar, op een rustige plek. Dus mag je antwoorden, en kort, want de toespraak begint zo. Alleen meeleven past als ze gewoon moppert, of als er een ander meeluistert. Doorsturen past als jij het antwoord niet weet, maar jij deed zo’n project.',
        },
        {
          q: 'Een klant noemt bij de koffie een voorraadprobleem waar jullie veel aan doen. Jij bent junior en wilt er een vervolg aan geven. Welke zin is het beste?',
          kind: 'best',
          hint: 'Bij welke zin weet zij wat je wilt, en wat ze kan weigeren?',
          options: [
            '“Grappig dat je dat zegt. Zullen we eens lunchen, gewoon gezellig?”',
            '“Dat lossen wij voor je op, reken maar op een derde minder voorraad.”',
            '“Als je ooit iets nodig hebt, dan weet je ons te vinden, hè.”',
            '“Mag ik over werk beginnen? Daar helpen wij mee. Zullen we bellen?”',
          ],
          answer: '“Mag ik over werk beginnen? Daar helpen wij mee. Zullen we bellen?”',
          close: '“Als je ooit iets nodig hebt, dan weet je ons te vinden, hè.”',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Zij ziet de stap en kan nee zeggen. “Weet ons te vinden” is netjes en kan bij een vluchtig contact genoeg zijn, maar er gebeurt niets. De lunch verbergt de bedoeling, en een derde minder kun je niet beloven.',
        },
        {
          q: 'Op een receptie vertelt Jolanda over een probleem in haar bedrijf. Jouw bureau zou haar kunnen helpen. In welke situaties begin je daar vanavond toch niet over? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kijk wie het kan horen, en wat zij zelf aangeeft.',
          options: [
            'Ze zegt het zachtjes, en haar directie weet het nog niet',
            'Haar grootste concurrent staat aan dezelfde statafel',
            'Ze vraagt zelf hoe jullie dat aanpakken, en jullie staan apart',
            'Ze zegt dat ze vanavond geen woord over werk meer wil horen',
            'Haar bedrijf is nog geen klant van jullie bureau',
          ],
          answers: [
            'Ze zegt het zachtjes, en haar directie weet het nog niet',
            'Haar grootste concurrent staat aan dezelfde statafel',
            'Ze zegt dat ze vanavond geen woord over werk meer wil horen',
          ],
          why: 'Je zou iets doorvertellen wat nog geheim is, een concurrent laten meeluisteren, of doen alsof je haar “geen werk vanavond” niet hoorde. Vraagt ze er zelf naar, dan mag het juist. En dat ze nog geen klant is, maakt niet uit als je eerlijk zegt dat het over werk gaat.',
        },
        {
          q: 'Een collega noteert na elke borrel de kinderen en hobby’s van zijn contacten. Hij begint er de volgende keer over, vlak voor zijn aanbod. Wat is hier mis?',
          hint: 'Zou hij hardop kunnen zeggen waarom hij het opschrijft?',
          options: [
            'Hun verhalen zijn voor hem een aanloop naar wat hij niet zegt',
            'Privézaken horen helemaal niet thuis in een werkgesprek',
            'Hij schrijft het op; uit zijn hoofd zou het oprecht zijn',
            'Hij komt te snel met zijn aanbod; na wat meer praten kan het wel',
          ],
          answer: 'Hun verhalen zijn voor hem een aanloop naar wat hij niet zegt',
          why: 'Onthouden is prima, ook met een briefje. Het gaat mis omdat de vraag naar de kinderen dient om zijn aanbod zachter te laten landen. Langer praten maakt de aanloop alleen langer.',
        },
        {
          q: 'Op de receptie vraagt een klant: “Wat kost zoiets bij jullie? Ik wil het morgen in mijn begroting zetten.” Jij bent junior en kent de tarieven niet. Wat zeg je?',
          hint: 'Wat weet je zeker, en wie weet de rest?',
          options: [
            '“Meestal een paar duizend euro. Dat is een schatting, hoor.”',
            '“Dat hangt af van de machines. Hoeveel heb je er staan?”',
            '“Dat weet ik niet. Ik vraag mijn projectleider je te bellen.”',
            '“Dat zoeken we netjes uit. Volgende week krijg je een offerte.”',
          ],
          answer: '“Dat weet ik niet. Ik vraag mijn projectleider je te bellen.”',
          lintOk: 'de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen',
          why: 'Je bent eerlijk, en ze hoort het van iemand die de tarieven kent. Een schatting staat morgen in haar begroting, ook als je zegt dat het een schatting is. Vragen hoeveel machines er staan is logisch als jij daarna een prijs kunt noemen, en dat kun je niet.',
        },
      ],
      practice: [
        {
          q: 'Je tante vraagt op een verjaardag uitgebreid naar je werk, je huis en je hockey. Dan haalt ze een folder van haar verzekeringen uit haar tas. Waarom voelt die folder zo vervelend?',
          hint: 'Wat denk je achteraf over die drie vragen?',
          options: [
            'Drie vragen achter elkaar op een feestje is gewoon een verhoor',
            'De vragen blijken een aanloop, dus voelen ze niet meer gemeend',
            'Ze had die folder beter eerst per post kunnen sturen, met een kaartje',
            'Over verzekeringen begin je nooit op een verjaardag, zo simpel',
          ],
          answer: 'De vragen blijken een aanloop, dus voelen ze niet meer gemeend',
          lintOk: 'een luchtig geval buiten het werk; de andere opties zijn wat mensen aan tafel echt zeggen',
          why: 'Had ze gezegd “Mag ik het over je verzekering hebben?”, dan kon je ja of nee zeggen en bleef de rest gewoon belangstelling. Nu twijfel je zelfs aan de vraag over je hockey.',
        },
        {
          q: 'Op een borrel vertelt Jolanda over een probleem dat jullie bureau kent, en ze wil er meer over horen. Je wilt eerlijk laten merken dat je nu over werk begint. Zet je zinnen in de goede volgorde.',
          kind: 'order',
          hint: 'Wat moet zij weten voor ze op een afspraak kan antwoorden?',
          items: [
            '“Elke dinsdag stil, dat is zuur.”',
            '“Mag ik daar even serieus op ingaan?”',
            '“Wij zoeken met bedrijven uit waarom materiaal verkeerd klaarligt.”',
            '“Zal ik volgende week bellen? Nee mag ook.”',
          ],
          why: 'Eerst haar verhaal, dan de melding dat je overstapt, dan wat jullie doen, en als laatste een voorstel dat ze kan weigeren. Vraag je eerst een afspraak, dan weet ze niet waarvoor.',
        },
      ],
      situation: {
        scene: 'Nieuwjaarsreceptie van een brancheorganisatie. Jolanda: “Mijn beste teamleider gaat weg. Daar denk ik nu de hele tijd aan.” Jullie doen veel met teams, en jij zoekt werk voor januari.',
        ask: 'Wat zeg je, en begin je over jullie diensten?',
        model: '“Dat is een klap, als het je beste is. Is het al rond?” Over ons werk begin ik niet. Vraagt ze later hoe wij zoiets aanpakken, dan zeg ik het openlijk en stel ik een belafspraak voor.',
        rubric: [
          'Je reageert eerst op wat het voor haar is',
          'Je stapt niet ongemerkt over op jullie diensten',
          'Je zegt wanneer je wel openlijk over werk zou beginnen',
        ],
      },
      sayIt: 'Zeg hardop je eigen zin om openlijk over te stappen, met daarin wat jullie doen en een nee die mag.',
      terms: [
        { term: 'openlijk overstappen', def: 'Zeggen dat je nu over werk begint, zodat de ander ja of nee kan zeggen.' },
        { term: 'bijbedoeling', def: 'Wat je met een vraag of een aardigheid wilt bereiken en niet hardop zegt.' },
      ],
    },
  ],
};

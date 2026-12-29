// speak.pressure (NL), onderwerp quick: Snel denken. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.pressure.choice',
      gist: 'Heb je nog geen mening, kies dan toch: eerst je keuze, dan één reden, en stop.',
      title: 'Begin met je keuze',
      pre: [
        {
          q: 'Bij de koffie vraagt een collega: “Teams-gesprek of even langslopen, voor die vraag aan inkoop?” Het maakt je eigenlijk niet uit, en je collega wil nu door. Wat zeg je?',
          hint: 'Wat heeft je collega na jouw antwoord nog te doen?',
          options: [
            '“Daar moet ik even over nadenken, goed?”',
            '“Allebei kan, wat vind jij zelf handig?”',
            '“Een gesprek is snel, maar langs is persoonlijk.”',
            '“Langslopen, dan heb je meteen antwoord.”',
          ],
          answer: '“Langslopen, dan heb je meteen antwoord.”',
          why: 'Je collega kan nu opstaan. “Wat vind jij zelf handig?” klinkt vriendelijk, maar de keuze ligt weer bij hem. Twee voordelen naast elkaar zetten is nadenken dat hij moet afwachten.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Kies, ook zonder mening',
          teach: [
            'In de lift vraagt de locatiemanager: “Morgen rondlopen, of donderdag?” Je hebt geen voorkeur, en op de derde stapt hij uit.\n\nKies toch. “Donderdag.” Dat is je eerste keuze: wat je nu kiest als beide goed zijn. Geen “maakt mij niet uit” en geen rondje voor en tegen. Hij heeft iets aan een dag, niet aan je twijfel.\n\nKlopt het later niet, dan verzet je hem gewoon.',
          ],
          why: [
            'Matt Abrahams, docent aan Stanford, geeft zijn studenten een raad die vreemd klinkt: mik op gewoon, dan wordt het beter (masterclass, Stanford GSB). Wie de beste zin zoekt, zegt er vaak geen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reason',
          title: 'Eén reden, en stop',
          teach: [
            'Na je keuze komt één reden, in één adem. Kies een reden die de ander merkt.\n\n“Donderdag, dan staat de nachtploeg er ook.”\n\nDaarna hou je je mond. Een tweede reden klinkt als een verdediging, en een derde als twijfel. Wil hij meer weten, dan vraagt hij het.\n\nDeze volgorde ken je van “Je antwoord in de eerste zin”, bij Structuren. Nieuw is dat je hier kiest voordat je het zeker weet.',
          ],
          why: [
            'Uit de praktijk: wie drie redenen geeft, krijgt een reactie op de zwakste. Met één reden weet de ander precies waar hij op in kan gaan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'enough',
          title: 'Goed genoeg, of niet',
          model: { id: 'speak.pressure.choice.enough', after: 0 },
          teach: [
            'Voor een rondleiding, een dag of een lettertype is goed genoeg echt genoeg. Je kunt het morgen nog omdraaien.\n\nAnders is het bij geld of iemands baan. Dan kies je niet uit je hoofd. Zeg wel wanneer je kiest: “Dat wil ik eerst narekenen. Vrijdag om tien uur hoor je het.”\n\nZiet iemand gevaar, dan is er niets te kiezen: je meldt het meteen aan de ploegchef.',
          ],
          why: [
            'De toets is simpel: kun je het morgen nog terugdraaien, en wie betaalt als het fout gaat? Is het terug te draaien en kost een fout bijna niets, kies dan nu.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Een collega van inkoop steekt haar hoofd om de deur: “Dozen van de oude of de nieuwe leverancier, voor de proefzending van vijftig stuks?”\n\nJij: “De nieuwe, dan zien we meteen of zijn dozen de rit overleven.”\n\nTien minuten later vraagt ze: “En voor het hele jaarcontract?”\n\n“Dat kies ik niet hier in de deuropening. Donderdag na de proef geef ik je mijn advies.”\n\nDe eerste keuze kost vijftig dozen. De tweede kost een jaar.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Snelvuur: vijf vragen',
          teach: [
            'Nu een ronde Snelvuur: vijf vragen, tien seconden per vraag. Begin steeds met je antwoord of je keuze, geef als er tijd is één reden, en stop. Een half antwoord dat op tijd komt, telt. Een mooi antwoord dat niet komt, telt niet.\n\nMaak elk antwoord af, ook als je halverwege een beter antwoord bedenkt.',
          ],
          why: [
            'Tien seconden is te kort om te twijfelen. Precies daarom oefen je ermee: in de lift krijg je ook niet meer.',
          ],
          drill: { id: 'rapid', promptId: 'rapid:r02' },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat een drukke manager je kan zeggen: “Fijn. Een antwoord. Nu kan ik verder.”',
      recall: [
        {
          q: 'De locatiemanager vraagt in de gang: “Zet je de resultaten op het bord of in een mail?” Je hebt er niet over nagedacht. Je kunt het morgen nog veranderen. Hij heeft haast. Wat zeg je?',
          hint: 'Wat hoort hij in je eerste woorden?',
          options: [
            '“Dat hangt ervan af wie de resultaten leest.”',
            '“Op het bord. Daar loopt de ploeg elke dag langs.”',
            '“Goed punt, daar kom ik morgenochtend op terug.”',
            '“Wat jij handig vindt. Ik kan allebei prima doen.”',
          ],
          answer: '“Op het bord. Daar loopt de ploeg elke dag langs.”',
          why: 'Je kiest eerst en geeft één reden. “Dat hangt ervan af wie de resultaten leest” is verstandig, maar hij hoort niets waar hij mee verder kan. Uitstellen past niet: je kunt het morgen nog omdraaien.',
        },
        {
          q: 'Een collega regelt het eten voor een training en vraagt: “Broodjes of soep?” Jij kiest soep. Ze wil het nu bestellen, zonder er nog over door te praten. Welk antwoord geef je het best?',
          hint: 'Hoeveel heeft iemand nodig om hierover te gaan twijfelen?',
          options: [
            '“Soep. Ik heb er even over nagedacht en afgewogen.”',
            '“Soep. Warm, goedkoop en sneller te regelen.”',
            '“Soep. Al kan broodjes ook, als jij dat liever hebt.”',
            '“Soep. Iedereen komt koud van de vloer.”',
          ],
          answer: '“Soep. Iedereen komt koud van de vloer.”',
          why: 'Eén reden die ze meteen herkent, en ze kan bestellen. Met drie redenen geef je haar drie dingen om over te praten: is soep wel goedkoper? Dat past als ze nog twijfelt. En met “broodjes kan ook” moet ze toch weer zelf kiezen.',
        },
        {
          q: 'Sommige dingen kun je op het werk meteen kiezen, omdat je het morgen nog kunt veranderen. Voor andere neem je eerst tijd. Voor welke keuzes neem je eerst tijd? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Wat is morgen nog makkelijk terug te draaien, en wie betaalt als het fout gaat?',
          options: [
            'Je keuze voor de kleur van de rekstickers',
            'Of de tijdelijke kracht na januari mag blijven',
            'Een dag voor de rondleiding door de hal',
            'Een nieuwe machine van 200.000 euro laten bestellen',
            'Welke van de twee koffiezaken voor het ontbijt',
          ],
          answers: [
            'Of de tijdelijke kracht na januari mag blijven',
            'Een nieuwe machine van 200.000 euro laten bestellen',
          ],
          why: 'Daar gaat het om iemands baan en om veel geld. Bij de stickers, de rondleiding en het ontbijt kun je morgen anders kiezen. Kiezen uit je hoofd scheelt daar tijd.',
        },
        {
          q: 'Drie vragen op het werk. Wat zeg je bij elk ervan op dat moment?',
          kind: 'match',
          hint: 'Vraag je steeds af: kan ik dit morgen nog omdraaien?',
          pairs: [
            ['“Zaal A of zaal B voor de kick-off?”', '“Zaal B, dichter bij de koffie.”'],
            ['“Schrap je die functie in het nieuwe plan?”', '“Dat hoor je maandag, met de cijfers erbij.”'],
            ['“Ik zie een losse kabel over het looppad.”', '“Loop eromheen. Ik haal nu de ploegchef.”'],
          ],
          why: 'De zaal is klein en omkeerbaar. Een functie raakt iemands baan. Een losse kabel over een looppad is gevaar: daar valt niets te kiezen, dat meld je meteen.',
        },
        {
          q: 'Je oefent met collega’s om snel te antwoorden: je krijgt een vraag en hebt tien seconden. De vraag is: “Wat zou je veranderen aan je werkplek?” Na vier seconden heb je nog niets. Wat doe je?',
          hint: 'Wat kun je wél zeggen met zes seconden over?',
          options: [
            'Je wacht tot je het beste antwoord weet',
            'Je zegt: “Lastig, daar zou ik lang over kunnen praten”',
            'Je noemt het eerste wat je ziet, met één reden',
            'Je vraagt of je die vraag mag overslaan',
          ],
          answer: 'Je noemt het eerste wat je ziet, met één reden',
          why: 'Je oefent hier om op tijd iets te kiezen, en een klein antwoord is ook een antwoord. Zeggen dat het lastig is kost je de seconden die je nog had. Wachten op het beste antwoord ook, en dan is je tijd om.',
        },
      ],
      practice: [
        {
          q: 'Een vriend wil een nieuwe fiets en vraagt: “Zwart of groen?” Jij vindt ze allebei best. Hij twijfelt al een half uur en wil weten wat jij zou doen. Wat zeg je?',
          hint: 'Waar heeft hij na je antwoord iets aan?',
          options: [
            '“Allebei mooi, wat staat jou beter?”',
            '“Zwart is rustig, groen valt meer op, dus tja.”',
            '“Groen, dan zie je hem terug in de stalling.”',
            '“Dat is persoonlijk, daar kan ik niets over zeggen.”',
          ],
          answer: '“Groen, dan zie je hem terug in de stalling.”',
          why: 'Een fiets vraagt om een keuze die je snel geeft, met één reden. Twee eigenschappen naast elkaar leggen laat hem met dezelfde vraag staan.',
        },
      ],
      situation: {
        scene: 'De teamleider vraagt op de gang: “Die uitleg van morgen, doe je die in de kantine of aan de lijn?” Het gaat om tien minuten. Jij hebt er nog niet over nagedacht.',
        ask: 'Wat zeg je? Twee zinnen.',
        model: '“Aan de lijn. Dan kan ik aanwijzen wat ik bedoel.”',
        rubric: [
          'Je begint met je keuze',
          'Je geeft precies één reden',
          'Je stopt, zonder je keuze in te trekken',
        ],
      },
      sayIt: 'Welke kleine vraag krijg je deze week vaker dan eens? Zeg hardop je keuze en je reden, in één adem.',
      terms: [
        { term: 'eerste keuze', def: 'De keuze die je nu maakt als twee opties allebei goed zijn, zodat de ander verder kan.' },
        { term: 'goed genoeg', def: 'Kiezen zonder lang afwegen, als je het morgen nog kunt omdraaien.' },
      ],
    },
    {
      id: 'speak.pressure.holding',
      gist: 'Koop eerlijk tijd met een korte stilte of de kern van de vraag in je eigen woorden, en niet met een compliment.',
      title: 'Drie seconden, dan een zin',
      pre: [
        {
          q: 'Een planner vraagt: “Kunnen we die levering toch op vrijdag krijgen?” Je hebt een paar tellen nodig om het na te gaan. Wat doe je eerst?',
          hint: 'Wat geeft jou tijd en haar ook iets?',
          options: [
            'Je zegt: “Wat een goede vraag, daar ben ik blij mee”',
            'Je zegt: “Of het vrijdag nog lukt. Even kijken, hoor”',
            'Je begint te praten en ziet wel waar je uitkomt',
            'Je zegt: “Vrijdag? Je hoort het morgen van mij”',
          ],
          answer: 'Je zegt: “Of het vrijdag nog lukt. Even kijken, hoor”',
          why: 'Zij hoort dat je haar vraag snapt, en jij hebt een paar tellen. Een compliment over de vraag zegt niets, en tot morgen wachten is lang voor een paar tellen denken. Meteen beginnen levert vaak een antwoord op dat je moet terugnemen.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Stil mag, maar niet leeg',
          teach: [
            'Twee tellen stil na een vraag kende je al van “Stilte als instrument”. Nu komt de zin erachter. Stilte alleen kan op vastlopen lijken, zeker als iedereen kijkt.\n\nKijk de vrager aan, adem uit, en zeg een wachtzin: een korte, eerlijke zin waarmee je zegt wat je doet. “Even kijken waar ik begin.” Of: “Daar denk ik even over na.”\n\nMeer is het niet. Een wachtzin die lang duurt, is zelf een antwoord zonder inhoud.',
          ],
          why: [
            'Mensen antwoorden snel. Bij ja-neevragen in tien talen begon het antwoord gemiddeld na ongeveer een vijfde seconde (Stivers en collega’s, 2009). Daardoor voelt drie seconden als een eeuw, vooral voor jou.',
          ],
          ask: ['r0'],
        },
        {
          id: 'core',
          title: 'Zeg de kern terug',
          teach: [
            'Je kunt de vraag ook zelf herhalen, in je eigen woorden en korter: “Of we vrijdag nog kunnen afvullen, bedoel je dat?” Dat heet hier de vraag teruggeven.\n\nJe wint een paar tellen, en je controleert meteen of je het goed begreep. Daarna antwoord je op die vraag, niet op een makkelijkere.\n\nBij een vraag die je al helder is, sla je dit over. Terugzeggen wat overduidelijk was, klinkt als rekken.',
          ],
          why: [
            'Abrahams vertelt dat hij terugzegt wat een ander zei om te checken of hij het goed heeft, en dat dat niet hetzelfde is als het ermee eens zijn (masterclass, Stanford GSB).',
          ],
          ask: ['r1'],
        },
        {
          id: 'praise',
          title: 'Geen compliment voor de vraag',
          model: { id: 'speak.pressure.holding.praise', after: 0 },
          teach: [
            '“Goede vraag.” Iedereen kent die zin, en de ander weet dat je tijd koopt. Na de derde keer klinkt hij als een tic. En wie de vraag eerst goed noemt, kan de volgende vraag moeilijk anders noemen.\n\nZeg liever wat je doet: “Ik zoek even het juiste voorbeeld.” Of noem de kern. Is de vraag echt iets nieuws voor je, zeg dan waarom: “Daar had ik nog niet aan gedacht.”',
          ],
          why: [
            'Uit de praktijk: “Daar had ik nog niet aan gedacht” is wel eerlijk, want het zegt iets over jou. “Goede vraag” zegt iets over de vraag, en dat had niemand gevraagd.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Planner Marleen van een brouwerij vraagt in het overleg: “En wat vindt onze adviseur?”\n\nJij kijkt haar aan en ademt uit. “Jullie vraag is of de afvulplanning op vrijdag vast kan liggen. Ik denk even na.”\n\nTwee tellen. Dan: “Vast tot donderdag twaalf uur, daarna alleen nog bij storing. Dat probeer ik eerst twee weken.”\n\nGeen lof, wel de kern, en daarna een antwoord.',
          },
          ask: ['r2'],
        },
        {
          id: 'theirs',
          title: 'Als de ander niets zegt',
          teach: [
            'Jij gaf antwoord. De directeur zegt: “Hm.” En dan niets.\n\nDe neiging is om door te praten. Doe dat niet. Wacht een paar tellen. Komt er niets, stel dan één open vraag: “Waar twijfel je aan?” Daarna ben je weer stil.\n\nEen stilte van de ander kan betekenen dat hij het er niet mee eens is, maar ook dat hij rekent. Dat weet je pas als je het vraagt.',
          ],
          why: [
            'In een proef keken mensen naar een video van een gesprek met vier seconden stilte erin. Zonder de stilte te merken voelden ze zich meer afgewezen (Koudenburg, Postmes en Gordijn, 2011). Dat gevoel is dus geen bewijs.',
          ],
          ask: ['r3'],
        },
        {
          id: 'reply',
          title: 'Aan de brouwtafel',
          teach: [
            'Nu hardop. Je praat met de planner van de brouwerij, en de feiten blijven in beeld. Wacht na elke zin van de ander twee tellen, en begin dan met een wachtzin of met de kern van de vraag.\n\nDe laatste zin van de ander is geen vraag. Wacht, en stel er zelf een.\n\nDe app laat daarna zien hoe lang je telkens wachtte.',
          ],
          why: [
            'Drie seconden wachten voelt pas normaal als je het een keer hebt gehoord. Uit de opname blijkt meestal dat het korter klonk dan het voelde.',
          ],
          voice: {
            kind: 'reply',
            text: 'Je keek twee dagen mee bij de brouwerij. De afvulplanning verandert vaak op vrijdagmiddag. De mensen aan de lijn horen dat pas maandag.',
            lines: [
              'Jij hebt naar onze planning gekeken. Wat valt je op?',
              'En hoeveel uur kost ons dat per maand, denk je?',
              'Hm.',
            ],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['twoCounts', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je na een overleg kunt horen: “Je wachtte even, en toen was het ook raak.”',
      recall: [
        {
          q: 'De productiechef vraagt ineens: “Waarom liep de lijn gisteren zo lang stil?” Jij weet de oorzaak wel, maar niet hoe je het kort zegt. Wat doe je?',
          hint: 'Wat hoort hij in de tijd dat jij nadenkt?',
          options: [
            'Je zegt: “Ik zet de oorzaak even op een rij”',
            'Je zegt: “Dat is een hele goede en lastige vraag”',
            'Je zegt niets tot je de oorzaak perfect kunt zeggen',
            'Je zegt: “Nou, eh, dat heeft meerdere kanten”',
          ],
          answer: 'Je zegt: “Ik zet de oorzaak even op een rij”',
          why: 'Een wachtzin zegt wat je doet en kost een paar tellen. Stil wachten op de perfecte zin lijkt al snel op vastlopen. “Meerdere kanten” klinkt als ontwijken, en een lofzin over de vraag zegt niets.',
        },
        {
          q: 'Een inkoper vraagt: “Die dozen, als we over zouden stappen, merk ik dat dan in mijn voorraad?” Je wilt eerst checken wat hij bedoelt. Welke zin past?',
          hint: 'Welke zin gaat over zijn vraag, en niet over de jouwe?',
          options: [
            '“Daar ga ik zo op in, eerst even het geheel.”',
            '“Ik zal je eerst uitleggen wat die nieuwe doos is.”',
            '“Wat vind jij zelf, merk je dat denk je al?”',
            '“Bedoel je of je meer op voorraad moet leggen?”',
          ],
          answer: '“Bedoel je of je meer op voorraad moet leggen?”',
          why: 'Je geeft de kern terug in je eigen woorden en checkt het meteen. Zijn vraag terugkaatsen laat hem het werk doen. De andere twee zinnen gaan over iets anders dan hij vroeg.',
        },
        {
          q: 'Je krijgt een lastige vraag en hebt een paar tellen nodig om na te denken. Welke zinnen laten horen dat je echt met de vraag bezig bent? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Weet de ander na de zin iets over jou of over zijn vraag?',
          options: [
            '“Daar had ik nog niet aan gedacht, momentje.”',
            '“Wat een scherpe vraag stel je daar weer.”',
            '“Ik zoek even het voorbeeld dat bij je vraag past.”',
            '“Goed dat je dat vraagt, heel goed zelfs.”',
            '“Je vraagt dus of het voor de zomer kan?”',
          ],
          answers: [
            '“Daar had ik nog niet aan gedacht, momentje.”',
            '“Ik zoek even het voorbeeld dat bij je vraag past.”',
            '“Je vraagt dus of het voor de zomer kan?”',
          ],
          why: 'Deze drie zeggen wat je aan het doen bent of wat je hebt begrepen. Zo weet de ander dat er een antwoord komt. Een compliment over de vraag klinkt aardig, maar daar heeft hij niets aan, en vaak merkt hij dat je tijd rekt.',
        },
        {
          q: 'Je legde net je voorstel uit. De manager zegt “Hm” en kijkt naar haar papier. Zet je stappen in volgorde.',
          kind: 'order',
          hint: 'Wat doe je voordat je weet waarom ze stil is?',
          items: [
            'Je blijft een paar tellen stil',
            'Je vraagt: “Waar twijfel je aan?”',
            'Je wacht op haar antwoord',
            'Je antwoordt op dat ene punt',
          ],
          why: 'Eerst geef je haar ruimte, want ze kan aan het rekenen zijn. Pas als er niets komt, vraag je. Dan wacht je weer, zodat je geen antwoord invult dat ze niet gaf.',
        },
        {
          q: 'Na jouw advies blijft de klant vijf tellen stil. Je voelt je afgewezen en wilt je advies afzwakken. Waarom hij stil is, weet je niet. Wat is nu het beste?',
          hint: 'Wat weet je nu over zijn mening?',
          options: [
            'Je zegt: “Of we kunnen het natuurlijk ook kleiner doen”',
            'Je zegt: “Wat zie jij als grootste bezwaar?”',
            'Je legt je advies nog eens rustig en uitgebreid uit',
            'Je zegt niets en sluit het overleg snel af',
          ],
          answer: 'Je zegt: “Wat zie jij als grootste bezwaar?”',
          why: 'Je weet nog niet of hij nee denkt. Eén open vraag levert dat op. Nog eens uitleggen klinkt zorgvuldig, maar je antwoordt op een bezwaar dat niemand noemde. Kleiner maken geeft iets weg zonder reden.',
        },
      ],
      practice: [
        {
          q: 'Een kind van zes vraagt aan tafel: “Waarom is de lucht blauw?” Je weet het half. Welke zin koopt eerlijk tijd?',
          hint: 'Welke zin vertelt wat je nu gaat doen?',
          options: [
            '“Goede vraag! Die stellen veel mensen.”',
            '“Even denken. Hoe leg ik je dat uit?”',
            '“Dat vertel ik je later wel een keer.”',
            '“Omdat de zee blauw is, denk ik.”',
          ],
          answer: '“Even denken. Hoe leg ik je dat uit?”',
          why: 'Het kind hoort dat je ermee bezig bent. “Omdat de zee blauw is” is een gok, en hij klopt niet. Een compliment is aardig, maar brengt het antwoord niet dichterbij.',
        },
      ],
      situation: {
        scene: 'Je zit met de planner van de brouwerij. Ze vraagt: “Waarom komen de lege kratten op maandag zo laat?” Jij weet de oorzaak niet precies. Wel weet je dat de vrachtwagen later vertrekt dan vroeger.',
        ask: 'Wat zeg je, van je eerste zin tot je antwoord?',
        model: '“Waarom de kratten zo laat komen. Even denken. De vrachtwagen vertrekt later dan vroeger, dat weet ik. Of het alleen daardoor komt, zoek ik uit.”',
        rubric: [
          'Je begint met de kern van de vraag of een wachtzin',
          'Je geeft geen compliment over de vraag',
          'Je zegt wat je weet en wat je nog uitzoekt',
        ],
      },
      sayIt: 'Bedenk je eigen wachtzin. Zeg hem drie keer, de laatste keer na twee tellen stilte.',
      terms: [
        { term: 'wachtzin', def: 'Een korte, eerlijke zin die zegt wat je doet, zodat je een paar tellen hebt.' },
        { term: 'vraag teruggeven', def: 'De kern van de vraag in je eigen woorden terugzeggen, om te checken en tijd te winnen.' },
      ],
    },
    {
      id: 'speak.pressure.hanger',
      gist: 'Kies in een paar tellen een kapstok bij één woord in de vraag, en laat hem halverwege los als hij niet past.',
      title: 'Een kapstok in vijf seconden',
      pre: [
        {
          q: 'Iemand vraagt je onverwacht: “Hoe ging die proef met de nieuwe planning?” Je hebt vijf seconden. Je wilt een kort antwoord dat de ander goed kan volgen. Wat doe je?',
          hint: 'Welk antwoord zegt je wat je na je eerste zin gaat vertellen?',
          options: [
            'Je noemt wat je nog weet, zoals het in je opkomt',
            'Je vertelt hoe het was, hoe het nu is en wat er nog komt',
            'Je vraagt of je het morgen rustig mag komen vertellen',
            'Je zegt eerst dat het best een ingewikkeld verhaal is',
          ],
          answer: 'Je vertelt hoe het was, hoe het nu is en wat er nog komt',
          why: 'Met drie vaste stappen weet je na elke zin wat er komt, en de ander kan je volgen. Noemen wat in je opkomt geeft een rommelig verhaal. En zeg je dat het ingewikkeld is of tot morgen moet wachten, dan weet hij nog niets.',
        },
      ],
      parts: [
        {
          id: 'word',
          title: 'Eén woord kiest je kapstok',
          model: { id: 'speak.pressure.hanger.word', after: 0 },
          teach: [
            'Een kapstok is een vaste volgorde om je woorden aan op te hangen. Je kent er al een paar van Structuren. Onder druk kies je er een aan één woord in de vraag.\n\n“Waarom” vraagt om een reden: punt, reden, voorbeeld. “Hoe is het gegaan” of “sinds” vraagt om tijd: toen, nu, straks. “Wat betekent dat voor ons” vraagt om wat, dus wat, wat nu. “Of” vraagt om twee opties naast elkaar.',
          ],
          why: [
            'Toen, nu, straks staat als techniek in het blad van de spreekclubs van Toastmasters (Peggy Beach, 2020). Wat, dus wat, wat nu raadt Matt Abrahams van Stanford aan (2017).',
          ],
          ask: ['r0'],
        },
        {
          id: 'two',
          title: 'Twee die altijd meekunnen',
          model: { id: 'speak.pressure.hanger.two', after: 0 },
          teach: [
            'Zes kapstokken onthouden lukt niet als je hart bonst. Zet er twee klaar, die bijna altijd passen.\n\nToen, nu, straks: voor alles wat verandert. “Vorige maand stond het karton bij de deur, nu bij de tafels, volgende week meten we of dat scheelt.”\n\nTwee kanten: voor alles waar iemand over twijfelt. “Aan de ene kant scheelt het lopen, aan de andere kost het ruimte.” Sluit af met wat jij zou doen.',
          ],
          why: [
            'Uit de praktijk: twee kapstokken die je kunt dromen werken beter dan zes die je nog moet opzoeken. De rest leer je erbij als deze twee vanzelf gaan.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'leave',
          title: 'Past hij niet? Laat los',
          teach: [
            'Halverwege merk je dat toen en straks er niet zijn. Niemand weet welke kapstok je koos, dus je mag hem gewoon loslaten.\n\nDat heet omschakelen: “Eigenlijk is er maar één ding dat telt.” En dan zeg je dat. Geen uitleg over je verhaal, geen “ik begin even opnieuw”.\n\nWeet je ook dat niet, dan is je laatste woord een vraag: “Waar wil je meer over weten?”',
          ],
          why: [
            'Wie zijn vorm toch volmaakt, praat door lege vakjes heen. De luisteraar merkt dat eerder dan het omschakelen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. In een vakpodcast vraagt de presentator: “Wat doet die digitale checklist sinds de zomer?”\n\nJe begint met toen: “Vroeger liep iedereen met papier.” Dan bij nu weet je weinig, want je hebt nog geen cijfers.',
            ask: 'Wat zeg je in plaats van de rest van je drie haken?',
            reveal: '“Eigenlijk is er één ding: sinds de zomer zie je ’s middags wie wat heeft gedaan. Of dat fouten scheelt, weten we pas na drie maanden.”\n\nJe laat toen, nu, straks los, zegt wat je wel weet en zegt eerlijk wat je nog niet weet. Niemand miste de kapstok.',
          },
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'Expert in iets geks',
          teach: [
            'Nu het Expertinterview: vijf vragen, twaalf seconden per vraag. Jij bent de grootste expert op een raar onderwerp en mag alles verzinnen.\n\nLuister bij elke vraag naar het eerste woord dat iets zegt: waarom, hoe, wat. Kies daarbij je kapstok en hang er meteen iets aan. Onzin mag, haperen niet.',
          ],
          why: [
            'Over iets waar niets van te weten valt, kun je niet leunen op kennis. Wat overblijft, is de vorm, en die oefen je hier.',
          ],
          drill: { id: 'expert', promptId: 'expert:x11' },
          ask: ['r4', 'c0'],
        },
        {
          id: 'again',
          title: 'De podcast',
          teach: [
            'Nu iets echts. De vraag staat op het scherm, en je hebt een halve minuut. Kies bij het lezen je kapstok, zeg je eerste zin en ga. Merk je dat een haak leeg blijft, schakel dan om.\n\nZeg aan het eind nog één keer wat jij denkt.',
          ],
          why: [
            'Bij een podcast kun je niet terugspoelen terwijl je praat. Een half minuutje met een vaste vorm is genoeg.',
          ],
          voice: {
            kind: 'free',
            text: 'Vakpodcast: “Hoe gaat het met zo’n verbeterbord na een half jaar?” Jij zag: eerst vol, na twee maanden leeg, nu bespreekt de ploeg elke week één punt.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'clearEnd', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat een presentator na afloop kan zeggen: “Dat had je voorbereid, of niet?” En jij weet dat je het niet had.',
      recall: [
        {
          q: 'De planner vraagt ineens: “Waarom wil je die tafels verplaatsen?” Welke opbouw voor je antwoord past het best?',
          lintOk: 'offtopic: the options are names of frames, the tables stand in the question',
          hint: 'Wat wil zij van je horen?',
          options: [
            'Toen, nu en straks',
            'Punt, reden en voorbeeld',
            'Twee opties naast elkaar',
            'Situatie, taak, actie, resultaat',
          ],
          answer: 'Punt, reden en voorbeeld',
          why: '“Waarom” vraagt om een reden, en een voorbeeld laat die reden zien. Toen, nu, straks past bij hoe iets verandert. “Situatie, taak, actie, resultaat” is voor iets wat jij al gedaan hebt, en dat vroeg ze niet.',
        },
        {
          q: 'Een collega vraagt wat je ervan vindt: “Ik twijfel: bestellen we nu of wachten we tot januari?” Welk antwoord is het handigst opgebouwd voor zo’n keuze?',
          hint: 'Wat staat er naast elkaar in zijn vraag?',
          options: [
            '“Er valt veel over te zeggen, dus laten we er een keer over zitten.”',
            '“Vroeger bestelden we laat, nu vroeg, straks zien we wel weer.”',
            '“Bestellen is nodig, want de voorraad is laag, kijk maar in de kast.”',
            '“Nu scheelt wachttijd, januari scheelt geld. Ik zou nu bestellen.”',
          ],
          answer: '“Nu scheelt wachttijd, januari scheelt geld. Ik zou nu bestellen.”',
          why: 'Twee kanten, en dan wat jij zou doen. De reden over de voorraad is goed, maar kiest al voor hij de andere kant hoorde. Toen, nu, straks past niet bij een keuze.',
        },
        {
          q: 'Voor een onverwachte vraag kun je je antwoord op een vaste manier opbouwen. Welke opbouw past bij welke vraag?',
          kind: 'match',
          hint: 'Zoek in elke vraag het woord dat iets zegt over de soort antwoord.',
          pairs: [
            ['“Hoe is de ploeg veranderd sinds mei?”', 'Hoe het was, hoe het nu is, wat er komt'],
            ['“Die melding van net, wat moeten wij daarmee?”', 'Wat er is, wat dat betekent, wat je nu doet'],
            ['“Eén grote training of drie kleine?”', 'Wat voor het een en het ander pleit, dan je advies'],
          ],
          why: '“Sinds mei” vraagt hoe iets in de tijd veranderde. “Wat moeten wij daarmee” vraagt wat de melding voor hen betekent en wat ze moeten doen. En bij “één of drie” wil iemand kiezen, dus zet je beide naast elkaar en zeg je wat jij zou doen.',
        },
        {
          q: 'Iemand vraagt naar de starttijd van de lijn. Je antwoordt in drie stappen: hoe het was, hoe het nu is en wat er straks komt. Bij de derde stap merk je dat je niets te vertellen hebt. Welke zin helpt je het best?',
          hint: 'Wat wil de ander eigenlijk weten, en wat heb je nog wel?',
          options: [
            '“Eigenlijk draait het om één ding: dat de lijn nu eerder start.”',
            '“En straks, ja, straks, dat is natuurlijk nog even de vraag hoe.”',
            '“Sorry, ik was aan het verdwalen, ik begin even opnieuw.”',
            '“En straks komt er een plan, dat krijgen jullie volgende week.”',
          ],
          answer: '“Eigenlijk draait het om één ding: dat de lijn nu eerder start.”',
          why: 'Je sluit af met wat je zeker weet, en niemand merkt dat er nog een derde stap had moeten komen. Beloof je een plan dat er niet is, dan moet je dat volgende week waarmaken. En met sorry zeggen vestig je de aandacht op iets wat niemand zag.',
        },
        {
          q: 'Je doet een spreekoefening: je wordt geïnterviewd als expert in het verzonnen vak ‘wachten in de rij’. De vraag is: “Welke regel volgt iedereen in jouw vak?” Je oefent om meteen te beginnen met praten. Wat doe je het eerst?',
          hint: 'Wat heb je binnen twee tellen nodig om verder te kunnen?',
          options: [
            'Je zoekt eerst naar een regel die ook echt bestaat',
            'Je legt uit dat wachten een vreemd vak is',
            'Je noemt meteen een regel en hangt er een reden aan',
            'Je vraagt de interviewer wat hij bedoelt',
          ],
          answer: 'Je noemt meteen een regel en hangt er een reden aan',
          why: 'Het vak bestaat niet, dus een echte regel is er ook niet. Noem je er meteen een, met een reden, dan ben je begonnen en komt de rest vanzelf. Vragen wat iemand bedoelt is in een echt gesprek vaak slim, maar hier is de vraag duidelijk.',
        },
        {
          q: 'Een collega vraagt: “Wat moeten we met die kapotte scanner bij dock twee?” Zet je antwoord in volgorde.',
          kind: 'order',
          hint: 'Wat moet hij eerst weten voordat de gevolgen ergens op slaan?',
          items: [
            '“De scanner bij dock twee doet het sinds vanochtend niet.”',
            '“Daardoor weten we niet welke pallets al geladen zijn.”',
            '“Vandaag schrijft de chauffeur ze op papier, IT komt om twee uur.”',
          ],
          why: 'Eerst wat er is, dan wat het betekent, dan wat er nu gebeurt. Begin je bij de oplossing, dan weet hij niet welk probleem die oplost. “En dat zeg ik al weken” is geen vierde zin.',
        },
      ],
      practice: [
        {
          q: 'Op een verjaardag vraagt een oom: “Hoe was jullie vakantie?” Je wilt antwoorden in drie stappen: wat er toen was, hoe het nu is en wat straks komt. Met welke zin begin je?',
          hint: 'Welke zin kan er nog twee achter zich aan krijgen?',
          options: [
            '“Waar begin ik met die vakantie, er was zoveel.”',
            '“Eerst regende het drie dagen aan een stuk.”',
            '“Zo’n vakantie is meestal te kort, hè?”',
            '“Leuk dat je het vraagt, echt een leuke vraag.”',
          ],
          answer: '“Eerst regende het drie dagen aan een stuk.”',
          why: 'Die zin is “toen”, en dan komt vanzelf wat daarna kwam en wat je volgend jaar doet. De andere zinnen geven je geen volgende stap.',
        },
        {
          q: 'Iemand vraagt onverwacht wat je van een plan vindt. Je noemt je punt en je reden, en je wilt afsluiten met een voorbeeld. Dan merk je dat je er geen hebt. Wat doe je?',
          hint: 'Wie weet dat er nog een voorbeeld zou komen?',
          options: [
            'Je zegt je punt nog een keer en stopt daar',
            'Je verzint snel een voorbeeld dat er niet was',
            'Je zegt dat je het voorbeeld kwijt bent geraakt',
            'Je blijft zoeken tot het voorbeeld toch komt',
          ],
          answer: 'Je zegt je punt nog een keer en stopt daar',
          why: 'De ander weet niet dat je een voorbeeld wilde geven, dus hij mist niets. Zo eindig je met wat je wilde zeggen. Verzin je iets, dan kan iemand erop doorvragen. Zeggen dat je het kwijt bent, of blijven zoeken, maakt van iets kleins een probleem.',
        },
      ],
      situation: {
        scene: 'Een vakpodcast over lean. De presentator vraagt je ineens: “Is een dagstart bij jullie klant korter geworden sinds het voorjaar, en waarom?” Je weet dat hij van twintig naar tien minuten ging, omdat ze de cijfers vooraf invullen. Na de zomer gaat lijn 2 dat ook doen.',
        ask: 'Welke kapstok kies je, en hoe begin je?',
        model: '“Ja. In het voorjaar duurde hij twintig minuten. Nu tien, want de cijfers staan al op het bord. Na de zomer gaat lijn 2 het ook zo doen.”',
        rubric: [
          'Je koos een kapstok bij een woord in de vraag',
          'Je eerste zin is meteen een antwoord',
          'Je voegt geen feiten toe die je niet hebt',
        ],
      },
      sayIt: 'Kijk om je heen en noem een voorwerp. Zeg er in vijftien seconden iets over met toen, nu en straks.',
      terms: [
        { term: 'kapstok', def: 'Een vaste volgorde waar je je woorden aan ophangt, zoals toen, nu en straks.' },
        { term: 'omschakelen', def: 'Halverwege je kapstok loslaten en zeggen wat het belangrijkste is.' },
      ],
    },
    {
      id: 'speak.pressure.impromptu',
      gist: 'Vraag je eerst af of het jouw moment is; zeg dan één persoon, één moment en één wens, en stop.',
      title: '“Zeg jij ook even iets”',
      pre: [
        {
          q: 'Op een afscheidsborrel hebben de oudste vrienden van de vertrekkende collega al gesproken. Dan roept iemand: “Zeg jij ook iets!” Jij kent hem drie weken. Je wilt dat hij je woorden onthoudt. Wat doe je?',
          hint: 'Wat heb je in die drie weken dat niemand anders heeft gezien?',
          options: [
            'Je vertelt één ding dat hij in je eerste week deed, met een wens',
            'Je vertelt wat collega’s je over zijn dertig jaar hebben verteld',
            'Je geeft het woord aan iemand die hem veel beter kent dan jij',
            'Je noemt drie goede eigenschappen die je in die weken bij hem zag',
          ],
          answer: 'Je vertelt één ding dat hij in je eerste week deed, met een wens',
          why: 'Eén moment dat jij zelf zag, zie je voor je, en niemand anders kan het vertellen. Een lijst goede eigenschappen is snel vergeten. Doorgeven is mooi als een goede vriend nog niets zei, maar die waren al aan de beurt.',
        },
      ],
      parts: [
        {
          id: 'yours',
          title: 'Is dit jouw moment?',
          model: { id: 'speak.pressure.impromptu.yours', after: 0 },
          teach: [
            'Iemand roept je naam. Eén vraag, heel kort: heb ik hier iets te zeggen wat klopt?\n\nWas je erbij, of ken je iets wat niemand anders heeft gezien? Dan ja. Staat er iemand die veel dichter bij hem staat en nog niets zei? Dan geef je het door: “Marleen kent hem langer, zij eerst.” Je hoeft niet te weigeren.\n\nPast het niet, omdat je er niets van weet, zeg dan alleen: “Proost op Wim.”',
          ],
          why: [
            'Een praatje dat iedereen had kunnen geven, haalt de aandacht van degene om wie het gaat. Daarom is doorgeven soms het aardigste.',
          ],
          ask: ['r0'],
        },
        {
          id: 'person',
          title: 'Eén persoon, één moment',
          teach: [
            'Praat over één persoon, en neem één moment dat je zelf zag. Niet zijn loopbaan, niet “altijd zo behulpzaam”.\n\n“In mijn eerste week wees Wim niet, hij liet me kijken. Pas daarna zei hij wat hij zag.”\n\nDat is een moment: iemand doet iets, ergens, op een dag. Kies iets waar hij zich niet voor schaamt. Een grap over zijn slechtste dag hoort thuis aan de bar, niet in een toost.',
          ],
          why: [
            'Een kleine gebeurtenis zie je voor je. Een lijst goede eigenschappen is meteen vergeten, ook door degene zelf.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wish',
          title: 'Eén wens',
          model: { id: 'speak.pressure.impromptu.wish', after: 0 },
          teach: [
            'Sluit af met één wens die bij het moment past. Niet drie, niet “het allerbeste”.\n\n“Wim, ik wens je kleinzoon zo’n leraar in de schuur.” Of simpeler: “Ik hoop dat ze je op je nieuwe werk ook eerst laten kijken.”\n\nEen wens kijkt vooruit en is de laatste zin. Daarna hef je je glas of je stapt terug. Geen “nou ja, dat wilde ik even zeggen”.',
          ],
          why: [
            'Een wens laat horen dat je praatje afgelopen is. De zaal weet dan wanneer er geklapt of gedronken wordt.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Ria van de receptie bij een klant gaat met pensioen. Iemand roept: “Zeg jij ook iets!” Jij zag haar een keer een verdwaalde chauffeur zelf naar het juiste dock brengen, door de regen.',
            ask: 'Wat zeg je, in drie zinnen?',
            reveal: '“In oktober liep Ria in de regen met een verdwaalde chauffeur mee tot aan dock drie. Zelf kwam ze doorweekt terug. Ria, ik wens je dat nu iemand met jou meeloopt.”\n\nEén persoon, één moment, één wens, en klaar. Niemand hoorde haar dienstjaren.',
          },
          ask: ['r2'],
        },
        {
          id: 'stop',
          title: 'Stop terwijl ze luisteren',
          teach: [
            'Je praatje hoort kort: onder de minuut is ruim. Na je wens stop je, ook als er een tweede verhaal opkomt. Dat bewaar je voor aan de tafel.\n\nMerk je dat mensen hun glas neerzetten of rondkijken, dan ben je al te lang bezig. Ga dan meteen naar je wens.\n\nStop je op je wens, dan klinkt het alsof je het zo bedacht had.',
          ],
          why: [
            'Uit de praktijk: niemand klaagt dat een toost te kort was. Het tweede verhaal maakt het eerste vaak kleiner.',
          ],
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Hardop, zonder voorbereiding',
          teach: [
            'Nu het echte werk. De situatie staat op het scherm. Kies terwijl je leest: welk moment neem je, en wat wens je hem? Daarna begin je meteen, zonder op te schrijven.\n\nOp één minuut gezet, maar je bent eerder klaar. Dat is goed.',
          ],
          why: [
            'In het echt krijg je niet meer dan een paar tellen. Door het meteen te doen merk je dat je genoeg hebt.',
          ],
          voice: {
            kind: 'free',
            text: 'Afscheidsborrel bij de brouwerij. Ploegchef Harm gaat weg. Jij kende hem drie weken. Op je tweede dag liep hij in zijn pauze met je langs alle ketels. “Zeg jij ook even iets!”',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['clearEnd', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat iemand na een toost kan zeggen: “Dat van die regen wist ik niet. Mooi dat je dat onthield.”',
      recall: [
        {
          q: 'Op een borrel neemt een monteur afscheid. Iemand wijst naar jou: “Zeg jij iets?” Jij werkte nooit met hem. Zijn ploegchef staat naast je. Je wilt dat de monteur iets hoort wat echt over hem gaat. Wat zeg je?',
          lintOk: 'absolute: spoken praise, the exaggeration is what people say at drinks',
          hint: 'Wie heeft hier iets te vertellen?',
          options: [
            '“Hij heeft hier jarenlang voor iedereen klaargestaan.”',
            '“Ik ken hem niet zo goed, maar ik doe mijn best.”',
            '“Jij bent zijn ploegchef, jij kent hem. Begin jij?”',
            '“Ik hoorde dat hij een heel fijne collega was. Proost!”',
          ],
          answer: '“Jij bent zijn ploegchef, jij kent hem. Begin jij?”',
          why: 'De ploegchef heeft de momenten die jij mist, en hij staat er. Dat de monteur voor iedereen klaarstond, heb jij niet gezien. En “een fijne collega” kun je van iedereen zeggen, dus dat gaat niet echt over hem. Je best doen is aardig, maar je hebt niets om te vertellen.',
        },
        {
          q: 'Je collega Wim neemt afscheid en jij zegt iets over hem. Je wilt vertellen over een moment dat je zelf met hem meemaakte. Welke zinnen doen dat? Kies alle juiste antwoorden.',
          lintOk: 'absolute and offtopic: a quality is what people say at a farewell, and the lesson is that it is no moment',
          kind: 'all',
          hint: 'Kun je er een plaatje van maken: wie, waar, wat deed hij?',
          options: [
            '“Wim blijft altijd rustig, wat er ook gebeurt.”',
            '“Vorige dinsdag bleef Wim bij de machine staan tot ik het snapte.”',
            '“Wim heeft in zijn jaren heel veel kennis opgebouwd.”',
            '“Op vrijdag liet Wim mij de oven zelf opstarten.”',
            '“Wim is iemand op wie je kunt bouwen.”',
          ],
          answers: [
            '“Vorige dinsdag bleef Wim bij de machine staan tot ik het snapte.”',
            '“Op vrijdag liet Wim mij de oven zelf opstarten.”',
          ],
          why: 'Deze twee gaan over één dag en over iets wat Wim toen deed. Dat zien de anderen voor zich. De andere drie zeggen hoe hij is: dat klinkt aardig, maar je kunt het over bijna iedereen zeggen.',
        },
        {
          q: 'Je houdt een korte toost op iemand, drie zinnen lang, en heft dan je glas. Zet in de goede volgorde.',
          kind: 'order',
          hint: 'Wat moet iemand weten voordat hij het moment snapt, en wat sluit af?',
          items: [
            'Over wie je praat',
            'Wat je hem zag doen',
            'Wat je hem wenst',
            'Glas omhoog en stoppen',
          ],
          why: 'Eerst wie, dan het moment, dan de wens. Na de wens hef je het glas: zo weet iedereen dat het klaar is.',
        },
        {
          q: 'Je bent halverwege je toost. Twee mensen kijken op hun telefoon, en er komt een tweede verhaal op. Je wilt dat het goed afloopt. Wat doe je?',
          hint: 'Welke zin kan er nog komen voordat ze weg zijn?',
          options: [
            'Je vertelt het tweede verhaal, want dat is nog leuker',
            'Je praat harder, zodat ze weer opkijken',
            'Je zegt dat je bijna klaar bent en gaat door',
            'Je gaat meteen naar je wens en heft je glas',
          ],
          answer: 'Je gaat meteen naar je wens en heft je glas',
          why: 'Ze zijn aan het afhaken, dus de wens nu, niet later. Harder praten houdt niemand vast. “Bijna klaar” belooft een einde dat je niet geeft.',
        },
        {
          q: 'Op een afscheidsborrel sluit je je praatje af met: “Ik wens je een baas die net zo goed luistert als jij.” Het wordt stil, en iedereen kijkt naar je. Wat doe je?',
          hint: 'Welke zin wil je dat ze onthouden?',
          options: [
            'Je zegt nog: “Nou ja, dat wilde ik even kwijt.”',
            'Je heft je glas en zegt niets meer',
            'Je geeft nog een voorbeeld van hoe goed hij luistert',
            'Je vraagt wie er ook iets wil zeggen',
          ],
          answer: 'Je heft je glas en zegt niets meer',
          why: 'Wat je als laatste zegt, blijft hangen, en dit was een mooie wens. De stilte betekent dat hij aankomt. Vul je die op, dan eindig je met iets kleiners: een zinnetje over jezelf, of een voorbeeld dat eigenlijk vóór de wens hoorde.',
        },
      ],
      practice: [
        {
          q: 'Op een trouwfeest vraagt iemand je iets te zeggen over de bruidegom. Je wilt beginnen met één ding dat je zelf zag gebeuren. Welke eerste zin doet dat?',
          hint: 'Waar is hij, en wat doet hij?',
          options: [
            '“De bruidegom is de trouwste vriend die ik ken.”',
            '“Ik ken de bruidegom al sinds school.”',
            '“In de regen duwde hij mijn auto een kilometer.”',
            '“Ik ben niet zo’n spreker, dus dit wordt kort.”',
          ],
          answer: '“In de regen duwde hij mijn auto een kilometer.”',
          why: 'Je ziet hem duwen. De andere drie vertellen over zijn karakter, over de duur van jullie vriendschap of over jou.',
        },
      ],
      situation: {
        scene: 'Teamfeest aan het eind van het seizoen. Iemand roept: “Zeg jij ook iets over onze trainer!” Jij zag haar een keer na een verloren wedstrijd alle ballen alleen opruimen, terwijl de rest al weg was.',
        ask: 'Wat zeg je, in drie zinnen?',
        model: '“Na de verloren wedstrijd in oktober stond onze trainer nog alleen de ballen te rapen. Wij waren al weg. Ik wens je een seizoen waarin er altijd iemand meehelpt rapen.”',
        rubric: [
          'Eén persoon en één moment dat je zelf zag',
          'Eén wens als laatste zin',
          'Geen excuus vooraf en geen nazin',
        ],
      },
      sayIt: 'Denk aan een collega. Zeg in twintig seconden één moment dat je van hem zag, en één wens.',
      terms: [
        { term: 'één moment', def: 'Een kleine gebeurtenis die je zelf zag: wie deed wat, waar.' },
        { term: 'wens', def: 'De laatste zin van je praatje: wat je de ander gunt, vooruit gekeken.' },
      ],
    },
  ],
};

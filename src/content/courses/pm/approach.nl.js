// pm.approach (Nederlands): aanpak en gereedschap: de route van een project, de methode die past, de tools die je kiest en de systemen van grote klanten.
export default {
  lessons: [
    {
      id: 'pm.approach.route',
      gist: 'Een project loopt over de DMAIC-route: Define, Measure, Analyse, Improve en Control; elke fase laat een faseproduct achter en een besluitmoment bewaakt de overgang.',
      title: 'De hele route in één beeld',
      pre: [
        {
          q: 'De directeur van een netbeheerder zegt: “Zorg dat de werkvoorbereiding sneller wordt.” Jij gaat het project leiden. Wat doe je als eerste?',
          options: [
            'Een plan voor de oplossing maken, met taken en data voor het komende jaar',
            'Een paar weken meten hoe lang de werkvoorbereiding op dit moment duurt',
            'Afspreken wat het probleem is, en wie het project wil en betaalt',
            'De overdracht voorbereiden aan wie de werkvoorbereiding straks beheert',
          ],
          answer: 'Afspreken wat het probleem is, en wie het project wil en betaalt',
          why: '“Sneller” kan van alles zijn: minder werk per aanvraag, of minder wachten. Weet je dat niet, dan meet je misschien het verkeerde of maak je een plan voor het verkeerde. En zonder iemand die het project wil en betaalt, neemt straks niemand de besluiten.',
        },
      ],
      parts: [
        {
          id: 'phases',
          title: 'Vijf vragen in vaste volgorde',
          teach: [
            'Een directeur van een netbeheerder zegt: “Zorg dat de werkvoorbereiding sneller wordt.” Je kunt niet meteen aan de slag, want je weet nog niet wat er traag is.\n\nDaarom loopt een project over een route van vijf vragen, in vaste volgorde: de DMAIC-route. Define (definiëren): wat is het probleem? Measure (meten): hoe loopt het nu, in getallen? Analyse (analyseren): waar zit het verlies, en waarom? Improve (verbeteren): welke oplossing werkt? Control (borgen): blijft het zo?',
          ],
          why: [
            'Wie meteen oplost, lost vaak het verkeerde op. Elke vraag hangt van de vorige af: je kunt niet meten wat je niet hebt afgesproken en niet verbeteren wat je niet hebt begrepen.',
          ],
          simpler: [
            'Denk aan een arts die je niet meteen een medicijn geeft. Eerst vraagt hij wat er is, dan meet hij, dan zoekt hij de oorzaak, dan behandelt hij en daarna controleert hij of het helpt. De vijf fasen van de route lopen precies zo.',
          ],
          model: { id: 'pm.approach.route.phases', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'products',
          title: 'Wat elke fase achterlaat',
          teach: [
            'Elke fase laat één ding achter dat de volgende nodig heeft: een faseproduct (phase product). Zonder dat product weet de volgende fase niet waarop ze bouwt.\n\nDefine levert een projectopdracht: één pagina met het afgesproken probleem. Measure levert een nulmeting (baseline): hoe lang het nu duurt, in getallen waar iedereen mee akkoord is. Analyse levert geverifieerde oorzaken, door cijfers gecontroleerd. Improve levert een geteste oplossing met een invoerplan. Control levert een borgplan, een overdracht en het bewezen resultaat.',
          ],
          why: [
            'Fasen bouwen op elkaar. Laat een fase haar product niet achter, dan moet de volgende raden wat de vorige heeft besloten, en raadt ze anders dan de rest.',
          ],
          simpler: [
            'Denk aan een estafette. Elke loper geeft een stokje door, en de volgende kan pas starten als hij het vasthoudt. Een faseproduct is dat stokje: wat de ene fase achterlaat, heeft de volgende nodig om te kunnen lopen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'start',
          title: 'Eerst het probleem, dan het plan',
          teach: [
            'De volgorde doet ertoe. Een netbeheerder liet software bouwen om vergunningen sneller te verwerken, maar de wachttijd zat in vergunningen die te laat binnenkwamen. Het plan was goed, het probleem was verkeerd gekozen. Plan daarom twee keer: kort in Define, voor wat je in Measure oplevert, en volledig in Improve, als je de oplossing kent.',
            'Een project begint met een mandaat (mandate): de opdracht en de bevoegdheid om te starten. Dat komt van de sponsor: de manager die het budget heeft en de grote besluiten neemt. Zonder sponsor kun je alleen raden wat mag.',
          ],
          why: [
            'Een plan werkt een probleem uit. Is het probleem verkeerd gekozen, dan wordt elke volgende stap een nette uitwerking van het verkeerde, en merk je dat pas als het geld al is besteed.',
            'Een project kost geld en tijd van anderen. Alleen iemand met budget kan dat vrijgeven, dus zonder die persoon geldt geen enkel besluit van jou.',
          ],
          simpler: [
            'Denk aan een aannemer die een mooi bouwplan tekent voor een huis, terwijl jij eigenlijk een schuur wilde. Het plan kan perfect zijn en toch nutteloos. Eerst afspreken wat er gebouwd moet worden, dan pas tekenen.',
            'Denk aan een klus in huis. Je mag niet beginnen aan de keuken als niemand zegt dat het mag en wie betaalt. De sponsor is die persoon: hij geeft de opdracht en het geld, en met dat startsein mag je beginnen.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'gates',
          model: { id: 'pm.approach.route.gates', after: 0 },
          title: 'Wie beslist bij de overgang',
          teach: [
            'Aan het eind van elke fase besluit iemand of het project doorgaat. Dat is de governance-laag (governance layer): wie besluit wanneer. Zo’n besluitmoment heet in Lean Six Sigma een fasepoort (tollgate review), bij stage-gate, een methode met vaste poorten, een gate en bij PRINCE2, een veelgebruikte projectmethode, een fasegrens (stage boundary). In deze app is dat de stuurgroep: de managers die het project sturen.\n\nPRINCE2 deelt een project in beheersfasen. Die volgen de DMAIC-fasen of groeperen ze, vaak Measure en Analyse samen.',
          ],
          why: [
            'Elke fase kost tijd en geld, en wat ze oplevert bepaalt of verder gaan nog loont. Een vast besluitmoment dwingt iemand met mandaat om te kijken, in plaats van het project op de automatische piloot te laten doorlopen.',
          ],
          simpler: [
            'Denk aan een bergtocht met een hut halverwege. Bij de hut kijk je naar het weer en je benen en besluit je samen of je doorloopt of afdaalt. De stuurgroep is dat moment bij elke fase: kijken, en dan bewust doorgaan of stoppen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'De route in een voorbeeld',
          teach: [
            'Niet elk project verbetert een bestaand proces. Een opleverproject, zoals een lijnverhuizing of een ERP-uitrol (een nieuw bedrijfssysteem invoeren), loopt over dezelfde fasen met een lichte Measure en Analyse. Measure legt vast wat je niet mag verliezen. Analyse zoekt risico’s en afhankelijkheden in plaats van oorzaken.\n\nGeen lopend proces om te meten, of iets nieuws ontwerpen? Dan past DMADV (de variant van DMAIC om iets nieuws te ontwerpen) of stage-gate beter.',
          ],
          why: [
            'Een verhuizing of uitrol verbetert niets wat al draait, dus er valt geen oorzaak te zoeken. De vijf vragen blijven, maar het antwoord verschuift: wat mag niet misgaan, en wat hangt waaraan?',
          ],
          simpler: [
            'Denk aan een verhuizing naar een ander huis. Er is geen fout in het oude huis om op te sporen; je maakt een lijst van wat mee moet en wat breekbaar is. Zo werkt een opleverproject: je zoekt risico’s en afhankelijkheden, geen oorzaken.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder wil “snellere werkvoorbereiding voor laagspanningsaansluitingen”. Je loopt de route langs.\n\nDefine: de werkvoorbereiding duurt nu gemiddeld 15 werkdagen en moet naar 10. Faseproduct: een projectopdracht, getekend door het hoofd planning (de sponsor).\nMeasure: veertig aansluitingen over vier weken geven 15 werkdagen als nulmeting.\nAnalyse: de wachttijd zit vooral bij vergunningen die te laat binnenkomen.\nImprove: een pilot in week 8, klaar in week 20, op een plan met basisplanning.\nControl: de nieuwe checklist staat in het vaste werk van vier planners; de teamleider neemt het over. Na acht weken meten is het gemiddeld 11 werkdagen. De stuurgroep neemt het sluitingsbesluit.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zijn al drie weken bezig, maar wie wil dit eigenlijk precies?”',
      recall: [
        {
          q: 'Een verbeterproject loopt in vijf fasen. De eerste heet Define (definiëren). Wat moet er klaar zijn aan het eind van die fase?',
          options: [
            'Een meting van hoe het nu gaat, waar iedereen het mee eens is',
            'Een bewezen resultaat en een plan om het vast te houden',
            'Een afgesproken probleem, opgeschreven in een projectopdracht',
            'Een geteste oplossing, ingevoerd volgens een plan',
          ],
          answer: 'Een afgesproken probleem, opgeschreven in een projectopdracht',
          why: 'Aan het eind van Define weet iedereen welk probleem je oplost, en dat staat in een projectopdracht. De meting komt in Measure, de geteste oplossing in Improve en het bewezen resultaat in Control.',
        },
        {
          q: 'Een sponsor wil morgen een planning zien. Op de afdeling noemt ieder een ander probleem dat het project moet oplossen. Wat doe je eerst?',
          options: [
            'Een ruwe planning maken en die later bijstellen',
            'Met de sponsor één probleem kiezen om op te lossen',
            'De problemen op grootte sorteren en zo in de planning zetten',
            'Een week uitstel vragen om de planning uit te werken',
          ],
          answer: 'Met de sponsor één probleem kiezen om op te lossen',
          why: 'Een plan is zo goed als het probleem waarop het is gebouwd. Stel dat je een jaar aan nieuwe software plant, terwijl het werk vastloopt op vergunningen: dan gaat er na maanden nog niets sneller. Een ruwe planning voelt snel, en sorteren voelt netjes, maar je weet dan nog niet wat de sponsor wil oplossen.',
        },
        {
          q: 'Een netbeheerder verhuist zijn controlekamer. Je lost geen probleem op: de verhuizing moet gewoon goed gaan. Wat er op dag één moet werken, heb je al op een lijst staan. Nu komt de analysefase. Waar kijk je dan vooral naar?',
          options: [
            'Waar de verhuizing van afhangt, en wat er gebeurt als daar iets uitloopt',
            'Wat de oude kamer nu doet en wat op de eerste dag moet werken',
            'Waarom de oude kamer storingen zo traag afhandelt',
            'Welke functies de operators in de nieuwe kamer willen, en wat het zwaarst weegt',
          ],
          answer: 'Waar de verhuizing van afhangt, en wat er gebeurt als daar iets uitloopt',
          why: 'Er is niets stuk, dus er is geen oorzaak te zoeken. Wel kan er iets misgaan: komt de stroomaansluiting te laat, dan schuift de hele verhuizing op. Dat wil je nu weten. Nieuwe wensen zijn leuk, maar daar mislukt een verhuizing niet door.',
          hint: 'Vergelijk met een verbeterproject: waar kijkt Analyse daar naar, en wat is hier anders?',
        },
        {
          q: 'Je staat klaar om een project te gaan leiden. Een collega vraagt: “Heb je eigenlijk wel een mandaat?” Wat wil ze weten?',
          hint: 'Vraag je af wat er ontbreekt als je zonder aan een project begint.',
          options: [
            'Of er een planning is waarmee je de voortgang later kunt vergelijken',
            'Welke manager het budget beheert en straks de grote besluiten neemt',
            'Of iemand die dat mag, je toestemming gaf om te starten',
            'Of het probleem is afgesproken, met een doel in getallen erbij',
          ],
          answer: 'Of iemand die dat mag, je toestemming gaf om te starten',
          why: 'Een mandaat is de opdracht en de bevoegdheid om te beginnen. Zonder mandaat kan een afdeling je hulp gewoon weigeren. De manager die het geeft, heet de sponsor. Een planning en een doel heb je ook nodig, maar daarmee mag je nog niet starten.',
        },
        {
          kind: 'order',
          q: 'De directeur van een netbeheerder zegt: “Maak de werkvoorbereiding sneller.” Dat wordt een verbeterproject. In welke volgorde beantwoord je deze vijf vragen?',
          items: [
            'Wat is het probleem, en is het de moeite waard?',
            'Hoe loopt het nu, in getallen?',
            'Waar zit het verlies, en waarom?',
            'Welke oplossing werkt, en hoe voer je die in?',
            'Blijft het zo, en heeft het gewerkt?',
          ],
          why: 'Zonder afgesproken probleem weet je niet wat je moet meten. Zonder cijfers zie je niet waar het verlies zit. Ken je de oorzaak niet, dan is een oplossing een gok. En of het blijft, kun je pas zien als er iets is ingevoerd.',
        },
        {
          q: 'Een project loopt door naar een volgende fase. Wie besluit op het moment tussen twee fasen of het project doorgaat?',
          options: [
            'De projectleider, omdat hij de voortgang het best kent',
            'De stuurgroep, op een vast besluitmoment',
            'Het team, door te stemmen als de fase klaar lijkt',
            'De klant, zodra hij de fase heeft beoordeeld',
          ],
          answer: 'De stuurgroep, op een vast besluitmoment',
          why: 'In de stuurgroep zitten de mensen die over het geld gaan. Een vast moment dwingt hen om te kijken of het project nog de moeite waard is. De projectleider kent de voortgang het best, maar wil meestal door en keurt dan zijn eigen werk goed.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'In een verbeterproject levert elke fase iets op waar de volgende mee verder kan. Wat levert elke fase op?',
          pairs: [
            ['Define', 'Een projectopdracht met een afgesproken probleem'],
            ['Measure', 'Een meting van hoe het nu gaat, waar iedereen het mee eens is'],
            ['Analyse', 'Oorzaken die met data zijn bevestigd'],
            ['Control', 'Een overdracht en een plan om het resultaat vast te houden'],
          ],
          why: 'Meet je voordat het probleem is afgesproken, dan meet je misschien het verkeerde. De cijfers wijzen aan waar je naar oorzaken moet zoeken. En je kunt pas iets overdragen als er een oplossing is die werkt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het hoofd van een afdeling zegt: “Ik weet precies wat er moet gebeuren. Maak maar een planning, praten kost alleen tijd.” Er staat nog niets op papier over het probleem en niemand anders heeft meegedacht.',
        ask: 'Wat zeg je?',
        model: '“Ik begrijp dat u vaart wilt. Ik maak graag een planning, en die wordt beter als we eerst één pagina hebben met het probleem, het doel en wie het goedkeurt. Dat kost een uur. Daarna plan ik op wat we samen hebben vastgelegd, en niemand hoeft later te zeggen dat het iets anders was.”',
        rubric: [
          'Erkent de wens om snel te starten',
          'Vraagt om een korte vastlegging van probleem en doel',
          'Maakt de kosten klein en het voordeel concreet',
        ],
        pushback: {
          lines: [
            '“Een pagina schrijven? Ik heb al weken genoeg gepraat, het is duidelijk.”',
            '“Straks komt er weer een formulier bij en dan zijn we een maand verder.”',
          ],
          model: '“Als het zo duidelijk is, kost de pagina u tien minuten om te lezen en te tekenen. Het gaat niet om een formulier, maar om zeker weten dat ik de goede dingen plan. Ik schrijf het vandaag, u past aan wat niet klopt, en morgen start ik.”',
          rubric: [
            'Neemt de irritatie serieus',
            'Maakt de inspanning van de ander klein',
            'Biedt een concrete, snelle volgende stap',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke fasen de DMAIC-route heeft, wat elke fase moet opleveren en wie bij de overgang besluit.',
      terms: [
        {
          term: 'Route',
          def: 'De volgorde van fasen die een project doorloopt, van Define tot Control.',
        },
        {
          term: 'Fase',
          def: 'Een deel van de route met een eigen vraag en een eigen resultaat.',
        },
        {
          term: 'Faseproduct',
          def: 'Het ene resultaat dat een fase moet achterlaten voordat de volgende begint.',
        },
        {
          term: 'Mandaat',
          def: 'De opdracht en de bevoegdheid om het project te starten, gegeven door de sponsor.',
        },
        {
          term: 'Sponsor',
          def: 'De senior manager die eigenaar is van doel en budget van het project en de grote besluiten neemt.',
        },
        {
          term: 'Governance-laag',
          def: 'De besluitmomenten aan het eind van elke fase: wie beslist of het project doorgaat.',
        },
      ],
    },
    {
      id: 'pm.approach.takeover',
      gist: 'Neem een lopend project over met vijf vragen, de documenten in vaste volgorde en een statuscheck in getallen, en vul het ontbrekende faseproduct aan.',
      title: 'Een lopend project overnemen',
      pre: [
        {
          q: 'Je neemt op dinsdag een lopend project over van een collega die is vertrokken. De sponsor zegt: “Alles loopt prima.” Wat is de beste eerste stap?',
          options: [
            'Het plan herschrijven zodat het van jou is en jij het goed begrijpt',
            'Een nieuwe kick-off houden waarin het team opnieuw toezegt aan het plan',
            'Het team vragen om een nieuw statusrapport met de acties op een rij',
            'De opdracht, het plan en de laatste statusrapporten lezen en met het team praten',
          ],
          answer: 'De opdracht, het plan en de laatste statusrapporten lezen en met het team praten',
          why: 'Eerst zien wat er werkelijk ligt: lezen en praten, twee dagen over begrijpen en niet over veranderen. Herschrijven of opnieuw beginnen gooit goede afspraken weg voordat je ze kent.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Eerst twee dagen begrijpen',
          teach: [
            'Stel: je neemt op dinsdag een project over van een collega die is vertrokken. De sponsor zegt: “Alles loopt prima.” Je begint niet met een lege pagina maar met de beloftes van een ander, en je weet nog niet welke kloppen. Zo’n projectovername (project take-over) is vaak het begin van een adviesopdracht.\n\nDe eerste twee dagen gaan daarom over begrijpen, niet over veranderen. Wie meteen alles omgooit, ontdekt later dat een deel van de oude afspraken wel degelijk goed was.',
          ],
          why: [
            'Je kent de achtergrond van elke afspraak nog niet. Een afspraak die er onhandig uitziet, kan een reden hebben die alleen je voorganger kende, en die reden raak je kwijt als je hem omgooit.',
          ],
          simpler: [
            'Denk aan een nieuwe bewoner in een huis met een vreemde schakelaar op de gang. Je zet niet meteen alle leidingen om, want je weet nog niet waarom het zo is gedaan. Eerst kijken en vragen, dan pas veranderen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'questions',
          title: 'Vijf vragen en het vastgesteld plan',
          teach: [
            'Stel vijf vragen. Wie beslist, en heeft diegene dat ook gezegd? Wat is aan wie beloofd? Wat is het plan waarmee iedereen akkoord is? Wat is laat, en waarom? Wat denkt het team dat er echt mis is?\n\nDe laatste vraag stel je onder vier ogen. Mensen zeggen in een groep zelden wat ze denken.',
            'Een voorbeeld bij de derde vraag: het team werkt met een eigen planning in Excel, nieuwer dan die in het projectdossier. Welke telt? Die waarmee sponsor en klant akkoord zijn gegaan: het vastgesteld plan (plan of record). Daartegen meet je de voortgang. De nieuwe planning wordt pas het plan als zij haar goedkeuren.',
          ],
          why: [
            'Elk antwoord legt een ander risico bloot: een besluit, een belofte, een maatstaf, een achterstand, een stille zorg. Samen laten de vijf zien waar het project op vastloopt, voordat je iets aanraakt.',
            'Meten heeft een vast punt nodig. Pakt ieder zijn eigen planning als maatstaf, dan is elke afwijking te betwisten en wordt elk gesprek een ruzie over versies.',
          ],
          simpler: [
            'Denk aan een nieuwe huisarts die je dossier overneemt. Hij vraagt wie je behandelt, wat is afgesproken, wat achterloopt en wat jijzelf denkt dat er is. Dat laatste vraagt hij in de spreekkamer, niet in de wachtkamer.',
            'Denk aan een treindienstregeling. De spoorwegen hebben die vastgesteld, en daarmee meet je of een trein te laat is. Een machinist kan zeggen dat het straks sneller kan, maar de maatstaf blijft de dienstregeling. Het vastgesteld plan is die dienstregeling voor je project.',
          ],
          ask: ['r1'],
        },
        {
          id: 'documents',
          title: 'Documenten in vaste volgorde',
          teach: [
            'Lees de documenten in vaste volgorde: de projectopdracht, het plan, de laatste drie statusrapporten (de periodieke meldingen van de projectleider), de besluitenlijst en de risicolijst. De opdracht laat zien wat bedoeld was, de rapporten wat er gebeurde.\n\nHet verschil tussen die twee is je werk. Staat in elk rapport “groen” terwijl de acties zich opstapelen, dan meet het rapport iets anders dan de werkelijkheid.',
          ],
          why: [
            'Een rapport vertelt wat de schrijver wil dat je weet. Alleen naast de opdracht gelegd zie je wat erin ontbreekt, zoals acties die zich opstapelen terwijl de kleur groen blijft.',
          ],
          simpler: [
            'Denk aan een boodschappenlijst en de kassabon. De lijst laat zien wat je wilde kopen, de bon wat je echt kocht. Het verschil tussen die twee vertelt het verhaal. Zo leg je de opdracht naast de statusrapporten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'check',
          title: 'Een statuscheck in getallen',
          teach: [
            'Doe daarna een statuscheck (status check): een eerste meting in getallen van waar het project echt staat. Stel dat een project 14 open acties heeft en 9 daarvan zijn ouder dan vier weken. Dat is 64%, en dat is harder dan “het loopt wel”.\n\nOude open acties zijn vaak een teken dat niemand ze oppakt. Tel ook de taken zonder eigenaar. De statuscheck is geen oordeel over je voorganger maar een startpunt dat je later kunt vergelijken.',
          ],
          why: [
            'Een getal laat zich niet wegpraten en kan later opnieuw worden gemeten. Zo zie je niet alleen waar het project nu staat, maar ook of jouw ingrepen verschil maken.',
          ],
          simpler: [
            'Denk aan een weegschaal bij een dieet. Je vraagt je niet af of je je lichter voelt, je weegt je op de eerste dag. Met dat getal zie je later of het werkt. De statuscheck is die eerste weging van het project.',
          ],
          ask: ['r2'],
        },
        {
          id: 'missing',
          title: 'Het ontbrekende faseproduct',
          teach: [
            'Loop dan de DMAIC-route langs en zoek het ontbrekend faseproduct (missing phase product). Is er een projectopdracht met een afgesproken probleem, een nulmeting waar iedereen mee akkoord is, een plan met basisplanning (de goedgekeurde planning waartegen je later meet), een werkend ritme? Vul aan wat ontbreekt, in de volgorde van de route: niet alles tegelijk en niet door opnieuw te beginnen.\n\nOntbreekt de opdracht, begin daar: zonder die staat de rest los.',
          ],
          why: [
            'Een ontbrekend faseproduct is een gat onder alles wat erna komt. Wie de gaten in routevolgorde dicht, bouwt voort op wat al staat in plaats van het weg te halen.',
          ],
          simpler: [
            'Denk aan een huis waarvan de fundering nooit af is gemaakt. Je bouwt geen nieuwe verdieping voordat die klaar is, en je breekt het huis ook niet af. Je zoekt wat ontbreekt en vult dat aan, onderaan beginnend.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een maakbedrijf neem je een project over dat de verhuizing van een productielijn voorbereidt.\n\nDag 1: gesprek met de sponsor. Hij beslist en bevestigt het budget. Dag 2: je leest opdracht, plan en drie statusrapporten; alle drie zeggen “groen”. Dag 3: vier gesprekken van 20 minuten met teamleden. Twee zeggen onafhankelijk dat de leverancier van de machine nog geen datum heeft bevestigd. Dag 4: statuscheck: 14 open acties, 9 ouder dan vier weken (64%). Het plan heeft geen basisplanning en de huidige doorvoer van de lijn is nergens vastgelegd: twee faseproducten ontbreken. Dag 5: je geeft de sponsor drie bevindingen en één voorstel terug: eerst de leveranciersdatum, dan een nulmeting van de lijn en een basisplanning.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “De vorige projectleider had het allemaal onder controle. Hij zei dat alles op schema lag.”',
      recall: [
        {
          kind: 'best',
          q: 'Je neemt een lopend project over. Je wilt zien waar het werk nu afwijkt van wat ooit is afgesproken. Waarmee zie je dat het beste?',
          options: [
            'Het plan zoals sponsor en klant het hebben goedgekeurd',
            'De besluitenlijst van de stuurgroep sinds de start',
            'De laatste drie statusrapporten, naast de opdracht gelegd',
            'De risicolijst zoals de vorige projectleider die bijhield',
          ],
          answer: 'De laatste drie statusrapporten, naast de opdracht gelegd',
          close: 'De besluitenlijst van de stuurgroep sinds de start',
          why: 'In de opdracht staat wat is afgesproken, in de statusrapporten hoe ver het werk nu is. Naast elkaar zie je het verschil. Het plan alleen laat zien wat de bedoeling was. De besluitenlijst is de betere keuze als je wilt weten waaróm het project anders loopt.',
        },
        {
          q: 'Het team werkt met een eigen planning in Excel die nieuwer is dan de planning in het projectdossier. Waartegen meet je de voortgang?',
          options: [
            'Tegen het plan waarmee sponsor en klant formeel akkoord zijn gegaan',
            'Tegen de planning die het team nu het realistischst vindt',
            'Tegen de versie van het plan die het laatst is opgeslagen',
            'Tegen het plan dat de vorige projectleider het laatst heeft toegelicht',
          ],
          answer: 'Tegen het plan waarmee sponsor en klant formeel akkoord zijn gegaan',
          why: 'Je meet tegen het vastgesteld plan (plan of record): daarover zijn de partijen het eens. Een nieuwere of realistischer planning is pas het plan van het project als sponsor en klant haar hebben goedgekeurd. Ook niet als het bestand planning_v7_definitief_echt.xlsx heet.',
        },
        {
          q: 'Zes weken geleden nam je een project over. In je eerste week telde je hoeveel werk af was en hoeveel te laat. Nu vraagt de sponsor of het beter gaat. Wat doe je?',
          options: [
            'Dezelfde dingen tellen voor het werk dat na jouw komst begon',
            'Opnieuw tellen zoals toen en de twee uitkomsten naast elkaar leggen',
            'Het team een cijfer laten geven en dat naast je eerste telling leggen',
            'Je acties sinds week één opsommen en die als vooruitgang laten zien',
          ],
          answer: 'Opnieuw tellen zoals toen en de twee uitkomsten naast elkaar leggen',
          why: 'Je eerste telling was het startpunt. Tel je op precies dezelfde manier opnieuw, dan zie je of het beter gaat. Een cijfer van het team, een lijst met acties of een telling van ander werk kun je niet met het eerste getal vergelijken.',
          hint: 'Bedenk waarom je in de eerste week telde.',
        },
        {
          q: 'Je neemt een project over. De planning is netjes en het team werkt hard. Je vraagt drie teamleden waar het project voor dient, en je krijgt drie antwoorden. Wat doe je eerst?',
          options: [
            'Doorgaan met de planning, want het team ligt op schema',
            'De sponsor vragen wat het project moet opleveren',
            'Met het team één doel kiezen, en dat opschrijven',
            'Met het team een nieuwe planning voor het project maken',
          ],
          answer: 'De sponsor vragen wat het project moet opleveren',
          why: 'Zonder duidelijk doel weet je niet of de taken in de planning de juiste zijn. De sponsor betaalt en beslist straks of het resultaat goed is, dus begin bij hem. Eén doel kiezen met het team klinkt logisch, maar misschien wil de sponsor iets heel anders.',
        },
        {
          kind: 'all',
          q: 'Op dinsdag neem je een lopend project over van een collega. Wat doe je in je eerste twee dagen? Kies alle juiste antwoorden.',
          options: [
            'Een nieuw plan schrijven op jouw manier',
            'Met de sponsor praten en lezen wat er al is',
            'Het team laten samenkomen voor een nieuwe start',
            'Uitzoeken wat je voorganger aan anderen heeft beloofd',
            'De lopende afspraken voorlopig laten zoals ze zijn',
          ],
          answers: [
            'Met de sponsor praten en lezen wat er al is',
            'Uitzoeken wat je voorganger aan anderen heeft beloofd',
            'De lopende afspraken voorlopig laten zoals ze zijn',
          ],
          why: 'Je weet nog niet wat goed loopt. Verander je nu iets, dan breek je misschien een belofte waar iemand op rekent. Lees, praat en laat de afspraken staan. Een nieuw plan of een nieuwe start kan altijd nog, als blijkt dat het nodig is.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Je neemt een lopend project over en leest vijf stukken om te begrijpen wat er speelt. Elk stuk beantwoordt één vraag. Zet ze in de volgorde waarin je ze leest.',
          items: ['De projectopdracht: wat moet het project opleveren?', 'Het plan: hoe en wanneer wordt die opdracht uitgevoerd?', 'De statusrapporten: waar wijkt het werk af van dat plan?', 'De besluitenlijst: wat is er over die afwijkingen besloten?', 'De risicolijst: wat kan er na die besluiten nog misgaan?'],
          why: 'Een rapport zegt weinig als je de bedoeling en het plan niet kent: je ziet dan niet wat er afwijkt. Bij een afwijking zoek je op welk besluit erachter zat. Pas met dat verhaal in je hoofd kun je beoordelen welke risico’s nog spelen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De vorige projectleider is vertrokken en de directeur zegt: “Pak het morgen op, we hebben geen tijd te verliezen.” Jij wilt eerst twee dagen om te lezen en te praten.',
        ask: 'Hoe vraag je die twee dagen?',
        model: '“Ik begin morgen. De eerste twee dagen gaan over begrijpen: op dag één spreek ik u, op dag twee lees ik de opdracht, het plan en de laatste rapporten. Daarna hoor ik het team en meet ik de status in getallen. Op dag vijf krijgt u drie bevindingen en één voorstel.”',
        rubric: [
          'Zegt toe morgen te starten',
          'Maakt van de twee dagen een concreet programma',
          'Noemt een duidelijk terugkoppelmoment',
        ],
        pushback: {
          lines: [
            '“Het team heeft al last van onrust. Als je gaat vragen stellen, wordt het alleen erger.”',
            '“Het plan ligt er, je hoeft het alleen uit te voeren.”',
          ],
          model: '“Juist daarom wil ik luisteren: wat mensen niet weten, maakt ze onrustig. Ik houd de gesprekken kort en zeg dat ik het plan niet omgooi maar begrijp. Als het plan klopt, hoort u dat op dag vijf en voer ik het uit. Als er een gat zit, weten we dat nu en niet over drie maanden.”',
          rubric: [
            'Erkent de onrust in het team',
            'Maakt duidelijk dat het om begrijpen gaat, niet om omgooien',
            'Koppelt de gesprekken aan een voordeel voor de directeur',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de eerste twee dagen van een projectovername besteedt.',
      terms: [
        {
          term: 'Projectovername',
          def: 'Een lopend project overnemen van iemand die is vertrokken of het niet meer kan dragen.',
        },
        {
          term: 'Vastgesteld plan',
          def: 'Het plan waarmee sponsor en klant formeel akkoord zijn gegaan en waartegen je meet.',
        },
        {
          term: 'Statuscheck',
          def: 'Een eerste meting in getallen van waar het project echt staat, als startpunt.',
        },
        {
          term: 'Ontbrekend faseproduct',
          def: 'Een resultaat dat een eerdere fase had moeten opleveren maar niet heeft opgeleverd.',
        },
      ],
    },
    {
      id: 'pm.approach.tailor',
      gist: 'Geef een project route naar duur, geld, partijen en gevolgen: Measure en Analyse samengevoegd of licht, nooit weggelaten, en de minimale governance altijd.',
      title: 'Hoeveel route: op maat maken',
      pre: [
        {
          q: 'Een fabriek wil de etiketprinter van lijn 2 binnen twee weken anders inrichten. Drie mensen doen het werk en het risico is laag. Hoe pak je dit projectje aan?',
          options: [
            'In vijf fasen met losse documenten, een stuurgroep en een goedkeuring per fase',
            'Met probleem, meting en oorzaak op één pagina, een beslisser en een doel',
            'Met een takenlijst; een beslisser en een doel zijn bij zo klein werk niet nodig',
            'Met een plan op één pagina, zonder te meten of achteraf te controleren',
          ],
          answer: 'Met probleem, meting en oorzaak op één pagina, een beslisser en een doel',
          why: 'Klein werk krijgt een korte aanpak: probleem, meting en oorzaak op één pagina. Vier dingen blijven: iemand die beslist, een opgeschreven doel, een vast overleg en een afsluiting. Vijf fasen met documenten is te veel. Een takenlijst, of een plan zonder meting, is te weinig.',
        },
      ],
      parts: [
        {
          id: 'size',
          model: { id: 'pm.approach.tailor.size', after: 1 },
          title: 'Hoeveel route past hierbij',
          teach: [
            'Twee projecten bij één klant, een maakbedrijf. Het eerste is een klus van twee weken: de etiketprinter van lijn 2 anders inrichten, met drie mensen en weinig risico. Het tweede is een zesmaands programma: een productielijn verhuizen, met drie leveranciers. Dezelfde route met twaalf documenten zou het eerste verstikken en het tweede te weinig sturing geven.\n\nOp maat maken (tailoring) is bepalen hoeveel van de route een project nodig heeft.',
            'Het principe is proportionaliteit (proportionality): de route groeit mee met omvang en risico. Kijk naar vier dingen: duur, geld, het aantal betrokken partijen en wat er gebeurt als het misgaat.\n\nEen zesmaands programma krijgt elk faseproduct en een besluitmoment tussen de fasen, een klus van twee weken één pagina. Te veel route maakt mensen cynisch, te weinig laat besluiten onzichtbaar worden.',
          ],
          why: [
            'Elk document kost tijd van mensen die liever het werk doen. Die tijd loont pas als de fout die het document voorkomt, groter is dan wat het kost, en dat hangt af van omvang en risico.',
            'Een route is bedoeld om dure fouten te voorkomen. Hoe meer geld, partijen en gevolgen, hoe duurder een fout wordt en hoe meer controle zich terugbetaalt.',
          ],
          simpler: [
            'Denk aan een verhuizing. Voor een studentenkamer regel je een bus en twee vrienden, voor een heel huis huur je een verhuisbedrijf met een draaiboek. Dezelfde klus vraagt een andere hoeveelheid organisatie, afhankelijk van hoe groot en riskant hij is.',
            'Denk aan een recept. Wie voor een boterham een kookboek met twaalf stappen volgt, wordt moe en stopt ermee. Wie voor een groot diner niets opschrijft, vergeet dingen. Een project zoekt de balans daartussen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'merge',
          model: { id: 'pm.approach.tailor.merge', after: 1 },
          title: 'Fasen samenvoegen, niet weglaten',
          teach: [
            'Hoeveel Measure en Analyse een project krijgt, is de grootste keuze. Bij een klus van twee weken doe je Define, Measure en Analyse op één pagina (fasen samenvoegen, merging phases): het probleem, de huidige duur in een paar getallen en de eerste oorzaak. Laat je ze weg, dan kies je een oplossing voor een probleem dat je niet gemeten hebt.',
            'Bij een opleverproject houd je Measure en Analyse licht, maar apart. Een goede toets of je route genoeg is: kun je in drie zinnen zeggen wat het probleem was, wie besloot en wat het opleverde?',
          ],
          why: [
            'Samenvoegen verkort het papier, niet de vragen. Het probleem, de huidige stand en de eerste oorzaak moeten er zijn, anders weet je niet of je oplossing iets oplost.',
            'Een route die klopt, laat zich in een paar zinnen navertellen. Lukt dat niet, dan is een stap overgeslagen of onzichtbaar geworden.',
          ],
          simpler: [
            'Denk aan een kort recept op één kaartje in plaats van een heel kookboek. Het bevat nog steeds wat je nodig hebt, wat je doet en hoe je weet dat het klaar is. Alleen de uitleg eromheen valt weg, niet de stappen.',
            'Denk aan het navertellen van een film aan een vriend. Kun je in drie zinnen vertellen waar hij over ging, wie wat deed en hoe het afliep, dan heb je hem begrepen. Lukt dat niet, dan heb je iets gemist.',
          ],
          ask: ['r1'],
        },
        {
          id: 'minimum',
          model: { id: 'pm.approach.tailor.minimum', after: 0 },
          title: 'De vier dingen die blijven',
          teach: [
            'Sommige dingen laat je nooit vallen, hoe klein het project ook is. Dat is de minimale governance (minimum governance): een benoemde beslisser, een opgeschreven doel, een vast ritme van overleg en een afsluiting. Samen kosten ze een paar uur. Alles daarboven is een keuze die je per project onderbouwt, niet een vinkje. Een klant kan ook een PMO (project management office) hebben, de afdeling die projecten ondersteunt en controleert. Die kan om meer vragen, en dan weeg je het extra af tegen de omvang van het project.',
          ],
          why: [
            'Zonder beslisser kan niemand iets vastleggen, zonder doel weet je niet wat klaar is, zonder ritme verdwijnt het project uit beeld en zonder afsluiting weet niemand dat het af is. Elk vult een gat dat anders vanzelf ontstaat.',
          ],
          simpler: [
            'Denk aan een voetbalwedstrijd, ook op het schoolplein. Er is een scheidsrechter die beslist, een doel om op te scoren, een vast ritme van helften en een eindsignaal. Zonder die vier is het geen wedstrijd meer maar rondrennen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'nosponsor',
          title: 'Als de basis ontbreekt',
          teach: [
            'Soms mist de basis. Stel dat je een verbeterproject van tien weken moet leiden en niemand kan zeggen wie de opdracht gaf of het budget beheert. Dan zoek je eerst een sponsor, of je stopt: zonder beslisser kun je alleen raden. Is het mandaat onduidelijk, schrijf dan op wat je denkt dat het is en laat het bevestigen. Begon het project al “vorige maand” zonder opdracht, leg de opdracht dan achteraf vast.',
          ],
          why: [
            'Een plan zonder beslisser is een voorstel zonder ontvanger. Wat je zonder opgeschreven, bevestigd mandaat maakt, kan later door iedereen worden ontkend, ook door degene die “ja” zei.',
          ],
          simpler: [
            'Denk aan een bestelling voor een feest zonder dat iemand zegt wie betaalt. Je kunt nog zo goed plannen, bij de kassa blijkt dat niemand tekent. Eerst iemand vinden die tekent, daarna pas bestellen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Drie projecten, drie routes',
          example: {
            kind: 'faded',
            text: 'Drie projecten bij één klant, een maakbedrijf.\n\nA. Twee weken: de etiketprinter van lijn 2 anders inrichten. Drie mensen, geen externe partijen, laag risico.\nB. Zes maanden: een productielijn verhuizen. Twintig mensen, drie leveranciers, staal met een levertijd van 14 weken, een stilstand van maximaal een weekend.\nC. Tien weken: de planning van onderhoud verbeteren. Er is een enthousiaste teamleider, maar niemand heeft opgeschreven wie het project eigenlijk wil.',
            ask: 'Hoeveel Measure en Analyse krijgt elk project, welke faseproducten houd je, en wat laat je nooit vallen?',
            reveal: 'A: Define, Measure en Analyse op één pagina (probleem, huidige duur, eerste oorzaak), Control in één gesprek; minimale governance is genoeg. B: de volle route met elk faseproduct, Measure en Analyse licht maar apart omdat de huidige doorvoer niet verloren mag gaan, en een besluitmoment vóór de bestelling van het staal en vóór de stilstand, want die twee zijn niet terug te draaien. C: eerst een sponsor en een opgeschreven doel, voordat je iets plant; het is een middelgroot project dat zonder beslisser vastloopt. In alle drie blijft de minimale governance staan: beslisser, doel, ritme, afsluiting.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit is maar een klein dingetje, daar hoeven we geen opdracht voor.”',
      recall: [
        {
          q: 'Een project duurt drie weken. De sponsor wil overleg en papier schrappen om tijd te winnen. Welke vier dingen houd je toch?',
          options: [
            'Een stuurgroep, een vast overleg, een risicolijst en een eindrapport',
            'Een beslisser, een planning per fase, een statusrapport en een eindrapport',
            'Een beslisser, een opgeschreven doel, een vast overleg en een afsluiting',
            'Een sponsor, een uitgewerkte planning, een akkoord van het projectbureau en een evaluatie',
          ],
          answer: 'Een beslisser, een opgeschreven doel, een vast overleg en een afsluiting',
          why: 'Deze vier kosten samen een paar uur en houden ook een klein project op koers: iemand beslist, het doel ligt vast, je spreekt elkaar en je sluit af. In de andere rijtjes staat zwaarder papier, en het doel of het overleg ontbreekt.',
        },
        {
          q: 'Een project duurt drie weken. Je zet het probleem, de meting en de oorzaak op één pagina in plaats van in drie documenten. De sponsor vraagt wat er nu wegvalt. Wat antwoord je?',
          options: [
            'De meting, want in drie weken is er te weinig tijd om iets te meten',
            'Jouw goedkeuring, want bij één pagina is die niet meer nodig',
            'Het zoeken naar de oorzaak, want die is bij klein werk meestal duidelijk',
            'Niets van de inhoud: we beantwoorden dezelfde vragen op minder papier',
          ],
          answer: 'Niets van de inhoud: we beantwoorden dezelfde vragen op minder papier',
          why: 'Je maakt het papier korter, niet het denkwerk. Je spreekt nog steeds het probleem af, meet hoe lang het nu duurt en zoekt de eerste oorzaak. Ook de goedkeuring van de sponsor blijft.',
        },
        {
          q: 'Je mag een verbeterproject van tien weken leiden. De teamleider is enthousiast. Maar niemand kan zeggen wie de opdracht gaf of wie het betaalt. Wat doe je als eerste?',
          options: [
            'De teamleider tot opdrachtgever maken, want hij wil het project het liefst',
            'Alvast beginnen, en een opdrachtgever zoeken als er iets te laten zien is',
            'Het plan voor het project schrijven, en er later een handtekening bij zoeken',
            'Een opdrachtgever met budget zoeken, en tot die tijd niet beginnen',
          ],
          answer: 'Een opdrachtgever met budget zoeken, en tot die tijd niet beginnen',
          why: 'Straks moet iemand geld vrijmaken of kiezen tussen twee afdelingen. Een enthousiaste teamleider mag dat niet. Begin je toch, dan loop je de kans dat het werk wordt stopgezet als er een echte keuze nodig is. Zo’n opdrachtgever heet de sponsor.',
        },
        {
          q: 'Je leidt twee projecten bij dezelfde klant: een van twee weken met drie mensen, en een van zes maanden met drie leveranciers. Waaraan zie je hoeveel documenten en besluitmomenten elk project nodig heeft?',
          options: [
            'Aan de duur, het geld, het aantal partijen en de gevolgen als het misgaat',
            'Aan de duur, het geld, het aantal teamleden en de ervaring van de projectleider',
            'Aan de duur, het geld, de wens van de sponsor en het tempo van het team',
            'Aan de duur, het geld, het aantal fasen bij de klant en de grootte van het kantoor',
          ],
          answer: 'Aan de duur, het geld, het aantal partijen en de gevolgen als het misgaat',
          why: 'De aanpak groeit mee met omvang en risico: hoe lang, hoeveel geld, hoeveel partijen en wat er gebeurt als het misgaat. Dat heet proportionaliteit. Teamgrootte en ervaring zeggen iets over het werk, maar niet hoeveel besluitmomenten je nodig hebt.',
        },
        {
          kind: 'match',
          q: 'Drie projecten vragen elk een andere aanpak. Welke aanpak past bij welk project?',
          pairs: [
            ['Een etiketprinter verplaatsen: twee weken, drie mensen', 'Probleem, meting en oorzaak op één pagina'],
            ['Een productielijn verhuizen: zes maanden, met stappen die je niet terugdraait', 'Vijf volledige fasen, met een besluit vóór de staalbestelling'],
            ['Onderhoud beter plannen: tien weken, maar niemand gaf de opdracht', 'Eerst een sponsor zoeken en een doel opschrijven'],
          ],
          why: 'Klein werk krijgt een korte aanpak. Groot werk met stappen die je niet terugdraait, krijgt alle fasen en besluitmomenten. En een project zonder opdrachtgever begint met het zoeken van iemand die beslist.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Een collega wil de aanpak van een project van drie weken zo licht mogelijk maken. Welke twee dingen kan hij schrappen? Kies alle juiste antwoorden.',
          options: ['Iemand die de besluiten neemt', 'Een apart document per fase', 'Een opgeschreven doel', 'Een goedkeuring na elke fase', 'Een vast moment voor overleg'],
          answers: ['Een apart document per fase', 'Een goedkeuring na elke fase'],
          why: 'Vier dingen houd je ook in een klein project: iemand die beslist, een opgeschreven doel, een vast overleg en een afsluiting. Een document of een goedkeuring per fase is een keuze. Die maak je als het geld of het risico daarom vraagt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De PMO-medewerker zegt: “Voor dit project van drie weken moet je toch het volledige sjabloon invullen.” Jij vindt dat te zwaar voor een kleine aanpassing aan een verpakkingslijn.',
        ask: 'Wat stel je voor?',
        model: '“Ik wil het eerlijk invullen, maar op de schaal van het project. Mag ik de drie vragen die het sjabloon stelt beantwoorden op één pagina: probleem, beslisser, doel? Dan heeft u wat u nodig hebt voor uw overzicht, en het team besteedt de uren aan de lijn in plaats van aan papier.”',
        rubric: [
          'Neemt de eis van het PMO serieus',
          'Stelt een kortere vorm voor die dezelfde vragen beantwoordt',
          'Noemt het voordeel voor het project en voor het PMO',
        ],
        pushback: {
          lines: [
            '“Als ik dit voor jou toesta, wil iedereen een uitzondering.”',
            '“De regels zijn er niet voor niets. Een klein project kan ook groot misgaan.”',
          ],
          model: '“Dan stel ik een regel voor in plaats van een uitzondering: onder een bepaalde omvang geldt de korte vorm, en boven die grens het volledige sjabloon. De vier vaste dingen blijven altijd staan: beslisser, doel, ritme en afsluiting. Zo houdt u controle en blijft het eerlijk voor iedereen.”',
          rubric: [
            'Erkent het risico van uitzonderingen',
            'Maakt van de uitzondering een regel met een grens',
            'Houdt de minimale governance overeind',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je bepaalt hoeveel route een project nodig heeft en wat je nooit laat vallen.',
      terms: [
        {
          term: 'Op maat maken',
          def: 'De route aanpassen aan omvang en risico van dit project, zonder de kern te verliezen.',
        },
        {
          term: 'Proportionaliteit',
          def: 'Het principe dat de hoeveelheid route meegroeit met omvang en risico.',
        },
        {
          term: 'Fasen samenvoegen',
          def: 'Bij klein werk Define, Measure en Analyse in één document doen, met behoud van elk faseproduct.',
        },
        {
          term: 'Minimale governance',
          def: 'De vier dingen die je nooit laat vallen: beslisser, doel, ritme en afsluiting.',
        },
      ],
    },
    {
      id: 'pm.approach.clientroute',
      gist: 'Vraag het PMO naar gates, sjablonen en toleranties voordat je je eigen route voorstelt, zodat jouw route in die van de klant past.',
      title: 'De route van de klant: gates, PMO en niet beginnen',
      pre: [
        {
          q: 'Het projectbureau (PMO) van een klant werkt met twaalf formulieren. Je project is kort, dus je wilt er een paar weglaten. Volgende week moet je voorstel er liggen, en je kent de regels nog niet. Wat vraag je het PMO?',
          options: [
            '“Mag ik een kortere set voorstellen die ons tien uur scheelt?”',
            '“Welke formulieren zijn verplicht, en welke leest iemand echt?”',
            '“Hebben jullie een voorbeeld van een goed ingevulde set?”',
            '“Kan de sponsor voor dit project een uitzondering geven?”',
          ],
          answer: '“Welke formulieren zijn verplicht, en welke leest iemand echt?”',
          why: 'Je weet nog niet wat vastligt, dus een voorstel kan een regel breken en dan krijg je snel nee. Misschien is maar een deel verplicht. Een kortere set voorstellen is een goede tweede stap, als je weet wat je weg mag laten.',
        },
      ],
      parts: [
        {
          id: 'client',
          title: 'Wat de klant al heeft',
          teach: [
            'Bij een maakbedrijf eist het PMO voor elk project vijf gates en twaalf sjablonen. Het PMO (project management office) is de afdeling die projecten ondersteunt, controleert of stuurt. Een gate is een vast besluitmoment; samen vormen ze het gatemodel van de klant (client gate model). Een sjabloon is een formulier dat je moet invullen.\n\nDie gates liggen over de einden van jouw DMAIC-fasen. Jouw route moet daarin passen, anders word je niet gelezen en niet betaald.',
            'Het PMO bewaakt vaak ook de toleranties (tolerances): hoeveel een project mag afwijken in tijd of geld voordat het terug moet naar degene die besluit. Die zijn soms strakker dan wat jij zou kiezen. Vraag niet alleen wat de toleranties zijn, maar ook wie ze bepaalt en wat er gebeurt als je erover gaat.',
          ],
          why: [
            'Een klant met veel projecten wil ze op dezelfde manier kunnen vergelijken en bijsturen. Daarom schrijft hij zelf de besluitmomenten en formulieren voor, en moet jouw route erin passen.',
            'Elke afwijking kost de klant geld of planning. Een tolerantie bepaalt wie de afweging mag maken: tot de grens beslis jij, daarboven iemand met meer budget en overzicht.',
          ],
          simpler: [
            'Denk aan een gast in een groot hotel met huisregels. Het hotel heeft vaste etenstijden, formulieren bij de balie en een sleutelbeleid. Je kunt een betere indeling voorstellen, maar eerst moet je weten welke regels het hotel al heeft.',
            'Denk aan een zakgeldregel: tot een bepaald bedrag mag je zelf uitgeven, erboven vraag je het aan je ouders. Een tolerantie is die grens voor een project. Weten wie hem vaststelt voorkomt een vervelend gesprek achteraf.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ask',
          title: 'Vijf vragen aan het PMO',
          teach: [
            'Vijf vragen aan het PMO voordat je je eigen route voorstelt. Welke gates zijn er en wie beslist bij elke? Welke sjablonen zijn verplicht en welke worden echt gelezen? Wat zijn de toleranties? Waar wordt mijn project in gerapporteerd? En: wat gebeurt er als ik een sjabloon verkort?\n\nHet antwoord op de laatste vraag zegt veel over hoe streng de regels in de praktijk zijn.',
          ],
          why: [
            'Een regel op papier en een regel in de praktijk verschillen vaak. De vragen halen de praktijk naar boven: wie echt beslist, wat echt gelezen wordt en wat het kost om af te wijken.',
          ],
          simpler: [
            'Denk aan een verhuizing naar een nieuwe wijk. Voordat je je tuin inricht, vraag je de buren welke regels gelden en wat er gebeurt als je ze breekt. Het antwoord op die laatste vraag vertelt je meer dan het regelboek.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'Een contract vóór het plan',
          teach: [
            'Soms moet je een prijs of route vastleggen voordat duidelijk is wat het probleem is: een contract vóór het plan. Stel: een netbeheerder wil een vaste prijs voor een verbeterproject, terwijl niemand weet waar het verlies zit. Het risico is dat je een plan vastlegt op een probleem dat je nog niet kent. Een verstandige uitweg is de eerste fase als aparte, korte opdracht met een herbesluit erna.',
            'Daarbij hoort het niet-starten-besluit (no-go decision). Na de eerste fase kan blijken dat het probleem kleiner is dan gedacht, of dat de oplossing meer kost dan ze oplevert. Dan is het eerlijke antwoord: niet beginnen. Maak dat voor de sponsor makkelijk door de cijfers te laten zien. Doorzetten omdat de eerste fase al is betaald, is een denkfout: dat geld is toch uitgegeven.',
          ],
          why: [
            'Wie prijs en plan vastlegt voordat hij het probleem kent, legt vast wat hij nog niet weet. Een korte eerste fase koopt eerst inzicht, en pas daarna leg je de rest vast.',
            'Uitgegeven geld komt niet terug, wat je ook besluit. Alleen kosten en baten vanaf nu tellen, dus de cijfers zijn de enige reden om door te gaan of te stoppen.',
          ],
          simpler: [
            'Denk aan een aannemer die bij een renovatie eerst een kleine opname doet voordat hij een vaste prijs noemt. Hij weet pas wat er in de muren zit als hij gekeken heeft. Zo’n korte eerste fase maakt een eerlijke offerte mogelijk.',
            'Denk aan een restaurant waar het voorgerecht tegenvalt. Je hoeft er geen drie gangen bij te bestellen om je geld terug te zien. Het voorgerecht is betaald; kies wat je nu verstandig vindt.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'change',
          model: { id: 'pm.approach.clientroute.change', after: 0 },
          title: 'De verandering ernaast',
          teach: [
            'Veel klanten werken naast de projectfasen met een aanpak voor de menselijke kant van de verandering (change management). Prosci, een bekende aanpak daarvoor, kent drie fasen: de aanpak voorbereiden, de verandering managen en de uitkomsten borgen. Zie dat als de tegenhanger van jouw projectfasen, niet als vervanging. Je hoeft hier alleen te weten dat veel klanten dit ernaast hebben.',
          ],
          why: [
            'Een oplossing werkt pas als mensen haar gebruiken. Daarom loopt naast het technische project vaak een tweede lijn die zich richt op wie er anders gaat werken.',
          ],
          simpler: [
            'Denk aan een nieuw verkeersplein. De wegenbouwers leggen het aan, en een tweede team zorgt dat automobilisten weten hoe ze erover moeten rijden. Zonder dat tweede team ligt er een mooi plein dat niemand goed gebruikt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Gates en sjablonen doorgerekend',
          example: {
            kind: 'faded',
            text: 'Een PMO bij een maakbedrijf eist voor elk project vijf gates en twaalf sjablonen. Jouw project is een verbetering van tien weken met drie mensen van 40 uur per week. Het invullen van een sjabloon kost gemiddeld 3 uur. De sponsor wil vooral snel resultaat op lijn 2.',
            ask: 'Wat vraag je het PMO, en wat stel je voor?',
            reveal: 'De sjablonen kosten 12 × 3 = 36 uur van 1.200 uur capaciteit: 3%. Dat is te dragen, dus het probleem zit niet in de uren maar in de gates die het project in tien weken vijf keer stilzetten. Vraag welke gates een lichte vorm hebben voor projecten onder een bepaalde omvang, wie per gate beslist en wat echt gelezen wordt. Stel voor: twee gates (start en afsluiting) volledig, de rest als korte check van een pagina, met de vier vaste dingen intact. Hang de gates aan de fase-einden: de start bij Define, de afsluiting bij Control. Laat het PMO bevestigen dat dit binnen de regels past.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het sjabloon is ingevuld, dus het project is onder controle.”',
      recall: [
        {
          q: 'Aan een project werken 3 mensen, 5 weken lang, 40 uur per week. Het projectbureau van de klant vraagt zes formulieren, die gemiddeld 5 uur per stuk kosten. Hoeveel procent van de werkuren gaat naar die formulieren?',
          options: [
            '1%',
            '5%',
            '15%',
            '25%',
          ],
          answer: '5%',
          why: 'Het team heeft 3 × 5 × 40 = 600 uur. De formulieren kosten 6 × 5 = 30 uur, en 30 van de 600 is 5%. Met zo’n getal kun je rustig bespreken of het papier de moeite waard is.',
          hint: 'Reken eerst uit hoeveel uren het team in totaal heeft, en daarna hoeveel uren de formulieren kosten.',
        },
        {
          kind: 'best',
          q: 'Het projectbureau van je klant heeft vaste formulieren. Je wilt weten hoe streng ze zijn als iemand ervan afwijkt. Welke vraag geeft het beste antwoord?',
          options: [
            '“Welke formulieren lezen jullie echt?”',
            '“Wat gebeurt er als ik een formulier inkort?”',
            '“Hoeveel formulieren zijn er verplicht?”',
            '“Wie bepaalt hoeveel een project mag uitlopen?”',
          ],
          answer: '“Wat gebeurt er als ik een formulier inkort?”',
          close: '“Welke formulieren lezen jullie echt?”',
          why: 'Het antwoord laat zien wat ze doen als je afwijkt: niets, een gesprek of een afkeuring. Vragen wat er wordt gelezen is beter als je tijd wilt besparen, want dan weet je waar je werk ertoe doet. Maar ook een ongelezen formulier kan streng verplicht zijn.',
        },
        {
          q: 'Een netbeheerder vraagt een vaste prijs en een compleet plan voor een verbeterproject. Maar niemand weet nog waardoor het werk daar zo lang duurt. Wat is een verstandig voorstel?',
          options: [
            'Een vaste prijs met een ruime marge, en een plan op hoofdlijnen',
            'Een vaste prijs per fase, die jullie nu al voor het hele project afspreken',
            'Een plan op hoofdlijnen, dat het team tijdens het werk verder invult',
            'Eerst een korte, losse opdracht, en daarna samen opnieuw beslissen',
          ],
          answer: 'Eerst een korte, losse opdracht, en daarna samen opnieuw beslissen',
          why: 'Een prijs voor iets wat je niet kent, is een gok: een van de twee betaalt te veel. Met een korte eerste opdracht zoek je uit waar de tijd blijft. Daarna weten jullie allebei wat de rest waard is, of dat het beter is om te stoppen.',
        },
        {
          q: 'Je onderzocht vier weken lang het probleem van een klant. Het is kleiner dan gedacht, en de oplossing kost meer dan ze oplevert. Wat stel je de sponsor voor?',
          options: [
            'Stoppen, en de cijfers laten zien waaruit dat blijkt',
            'Doorgaan met een kleiner project, zodat het onderzoek niet voor niets was',
            'Eerst een pilot op één afdeling, en daarna pas beslissen',
            'Nog vier weken meten, want het probleem kan later groeien',
          ],
          answer: 'Stoppen, en de cijfers laten zien waaruit dat blijkt',
          why: 'Ook stoppen is een goed resultaat: je bespaart de klant een duur project. Een pilot of langer meten klinkt voorzichtig, maar kost geld voor een vraag die je al hebt beantwoord. En het geld van het onderzoek is weg, wat je ook kiest.',
        },
        {
          kind: 'match',
          q: 'Je krijgt drie begrippen van het PMO te horen. Koppel elk begrip aan wat het betekent.',
          pairs: [
            ['PMO', 'De afdeling die projecten ondersteunt, controleert of stuurt'],
            ['Gate', 'Een vast besluitmoment waarop wordt besloten of het project doorgaat'],
            ['Tolerantie', 'De marge in tijd of geld waarbinnen je zelf mag bijsturen'],
          ],
          why: 'Ze hangen samen. Het PMO ziet toe op de projecten en bij een gate kan een project worden gestopt. Tussen twee gates mag je zelf bijsturen, zolang je binnen je tolerantie blijft. Dreig je daar overheen te gaan, dan ga je eerst terug naar wie erover beslist.',
        },
        {
          q: 'Een klant begeleidt zijn mensen bij een verandering met Prosci, een bekende methode voor verandermanagement. Dat loopt naast jouw projectfasen. Uit welke drie stappen bestaat die methode?',
          options: [
            'Besluitmomenten plannen, sjablonen invullen en grenzen bewaken',
            'De aanpak kiezen, de projectfasen plannen en de verandering afsluiten',
            'De aanpak voorbereiden, de verandering begeleiden en zorgen dat ze blijft',
            'De verandering meten, de oorzaken zoeken en de projectfasen verbeteren',
          ],
          answer: 'De aanpak voorbereiden, de verandering begeleiden en zorgen dat ze blijft',
          why: 'Prosci gaat over de mensen: je bereidt je voor, begeleidt de verandering en zorgt dat het nieuwe gedrag blijft. Meten, oorzaken zoeken en verbeteren zijn de fasen van je eigen verbeterproject (DMAIC).',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een klant wil vandaag voor het hele project tekenen, maar niemand weet nog waardoor zijn leveringen te laat zijn. Jij raadt aan het in twee keer te doen. Zet in volgorde wat er dan gebeurt.',
          items: [
            'Een korte, losse opdracht: zoek uit waar de tijd verloren gaat',
            'Laat de sponsor in cijfers zien wat je vond',
            'Beslis samen opnieuw wat de moeite waard is',
            'Begin aan de rest, of stop hier',
          ],
          why: 'De klant kan pas kiezen of hij doorgaat als hij heeft gezien wat je vond. En jij kunt pas een eerlijke prijs voor de rest noemen als je het probleem kent. Zo belooft niemand een bedrag voor iets wat hij niet kent.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. Het PMO eist vijf gates voor een verbeterproject van tien weken. De sponsor wil dat je “gewoon begint” en het PMO later wel overtuigt.',
        ask: 'Wat zeg je tegen de sponsor?',
        model: '“Beginnen kan, maar zonder het PMO riskeren we dat het project bij de eerste gate wordt stilgezet. Ik stel voor dat we eerst samen met het PMO kijken welke gates voor zo’n klein project lichter kunnen. Dat kost mij een gesprek van een uur en u houdt de snelheid. Daarna begin ik gewoon.”',
        rubric: [
          'Benoemt het risico van beginnen zonder het PMO',
          'Stelt een kort gesprek met het PMO voor',
          'Houdt het belang van de sponsor, snelheid, centraal',
        ],
        pushback: {
          lines: [
            '“Het PMO houdt alleen maar op. Ik heb jou niet ingehuurd om met hen te vergaderen.”',
            '“Als je het niet kunt, zoek ik iemand die het wel doet.”',
          ],
          model: '“Ik wil u niet ophouden; ik wil voorkomen dat het PMO ons op week vier ophoudt. Eén gesprek nu is goedkoper dan een stilstand later. Als zij nee zeggen, weet u dat vandaag en kunt u beslissen. Als ze ja zeggen, begin ik morgen met hun akkoord in de hand.”',
          rubric: [
            'Blijft kalm bij de dreiging',
            'Vergelijkt de kosten van nu met die van later',
            'Geeft de sponsor een duidelijk besluitpunt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vragen je een PMO stelt voordat je je eigen route voorstelt.',
      terms: [
        {
          term: 'Gatemodel van de klant',
          def: 'De vaste besluitmomenten die de organisatie voor al haar projecten voorschrijft.',
        },
        {
          term: 'PMO',
          def: 'Project- of programmabureau: ondersteunt, controleert of stuurt projecten, afhankelijk van de soort.',
        },
        {
          term: 'Tolerantie',
          def: 'De afgesproken marge per doel (tijd, geld, scope) waarbinnen de projectleider zelf mag bijsturen.',
        },
        {
          term: 'Niet-starten-besluit',
          def: 'Het besluit, vaak na een eerste fase, dat het project beter niet kan beginnen.',
        },
      ],
    },
    {
      id: 'pm.approach.families',
      gist: 'Vier methodefamilies en een mengvorm; DMAIC is een projectstructuur voor elke verbetering, niet alleen voor Six Sigma.',
      title: 'De methodefamilies',
      pre: [
        {
          q: 'Een klant zegt: “Wij werken volgens PRINCE2.” Wat weet je daarmee over hoe het project verloopt?',
          options: [
            'Dat het team werkt in sprints van twee weken met een review aan het eind',
            'Dat de projectleiders een diploma in de methode hebben gehaald',
            'Dat er een methode is, niet hoe strak die wordt gevolgd',
            'Dat het project met DMAIC in vijf fasen wordt verbeterd',
          ],
          answer: 'Dat er een methode is, niet hoe strak die wordt gevolgd',
          why: 'Bij de ene klant beslist er echt iemand na elke fase, bij de andere ligt het handboek in de kast. Vraag dus wat ze in hun laatste project deden. Sprints horen bij agile, en DMAIC is weer een andere aanpak.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Eén probleem, vier families',
          teach: [
            'Bij een netbeheerder komen van de 100 werkorders per week er 30 te laat bij de monteurs. Voor dat ene probleem bestaan vier manieren van werken, de methodefamilies (method families): groepen werkwijzen met dezelfde grondgedachte. Dat zijn voorspellend, agile, Lean-verbeteren en verbeteren met DMAIC. Bij elke familie horen bekende methoden.\n\nDaarnaast bestaat een mengvorm: hybride (hybrid), bijvoorbeeld vaste mijlpalen met korte rondes erbinnen.',
          ],
          why: [
            'Elke familie is een antwoord op een ander soort onzekerheid: weet je al wat je moet bouwen, of zoek je dat nog uit? Daarom bestaat er niet één aanpak voor alles, en daarom moet je kiezen.',
          ],
          simpler: [
            'Denk aan vier manieren om een lekkend dak aan te pakken. Je tekent een nieuw dak en bouwt het, je repareert stuk voor stuk en kijkt na elk stuk, de bewoners proberen zelf kleine dingen, of je meet eerst waar het water binnenkomt. Elke manier past bij een ander probleem.',
          ],
          ask: ['r5'],
        },
        {
          id: 'predagile',
          title: 'Voorspellend en agile',
          teach: [
            'Voorspellend (predictive): eerst plannen, dan uitvoeren en afwijkingen beheren. Je ontwerpt een nieuw orderproces, bouwt het en voert het in; na ongeveer zes maanden is het klaar. Hier horen waterfall (fasen in vaste volgorde), PRINCE2 (een methode met fasen, practices en rollen) en stage-gate (een besluitpoort na elke fase) bij.',
            'Agile: korte rondes met elke keer iets werkends. In rondes van twee weken test je met één team een nieuwe wekelijkse afsluittijd, kijkt wat er gebeurt en past aan. Hier horen Scrum (werken in sprints, korte rondes), Kanban (werk op een bord, met een grens aan wat tegelijk loopt) en SAFe (agile voor veel teams samen) bij.',
          ],
          why: [
            'Wie vooraf weet wat hij nodig heeft, wint door alles uit te denken: een wijziging achteraf is duurder dan een fout op papier. Daarom plan je eerst alles en beheer je daarna de afwijkingen.',
            'Weet je nog niet precies wat werkt, dan leert een korte ronde meer dan een lange planning. Elke ronde levert iets op waarop je kunt reageren, dus je corrigeert na twee weken in plaats van na zes maanden.',
          ],
          simpler: [
            'Denk aan het bouwen van een huis volgens een bouwtekening. Je tekent alles vooraf, de aannemer bouwt het, en elke afwijking van de tekening wordt apart beoordeeld. Dat werkt goed als je weet wat je wilt, omdat veranderen achteraf duur is.',
            'Denk aan het koken van een nieuw gerecht voor gasten. Je proeft na elke toevoeging en past aan, in plaats van het hele recept vooraf vast te leggen. Zo merk je tijdig wat niet werkt. Korte rondes met iets werkends zijn dat proeven.',
          ],
          ask: ['r6'],
        },
        {
          id: 'lean',
          title: 'Lean-verbeteren',
          teach: [
            'Lean-verbeteren (Lean improvement): de mensen die het werk doen verbeteren het met kleine experimenten. In een kaizenevent van drie dagen tekent een team met de planners de waardestroom van een order en haalt de eerste wachttijd weg.\n\nHier horen PDCA (plannen, doen, controleren, bijsturen), de A3 (een verbeterrapport op één blad), het kaizenevent (een team verbetert een gebied in een paar dagen) en de waardestroomanalyse (je tekent hoe het werk stroomt en waar het wacht) bij.',
          ],
          why: [
            'De mensen die het werk doen, zien de verspilling het eerst. Een klein experiment kost weinig en leert snel, dus zij kunnen zelf verbeteren zonder te wachten op een groot project.',
          ],
          simpler: [
            'Denk aan een gezin dat de ochtendroutine wil verbeteren. Niemand huurt een adviseur in: de gezinsleden proberen een kleine verandering, kijken of de ochtend soepeler loopt en houden het of draaien het terug. Lean-verbeteren is zulke kleine proeven, gedaan door wie het werk doet.',
          ],
          ask: ['r7'],
        },
        {
          id: 'dmaic',
          title: 'Verbeteren met DMAIC',
          teach: [
            'Verbeteren met DMAIC: een projectstructuur voor elke verbetering, niet alleen voor Six Sigma. Je legt het doel vast, meet vier weken waar de orders wachten, vindt dat de goedkeuring de grootste vertraging is, verbetert die stap en zet een wekelijkse meting neer die het vasthoudt. Dat zijn vijf fasen: Define, Measure, Analyse, Improve, Control. Elke fase levert iets op dat de volgende nodig heeft.',
            'Six Sigma voegt er statistiek aan toe. Lean-projecten gebruiken vaak dezelfde fasen zonder die statistiek, bijvoorbeeld met een kaizenevent in de fase Verbeteren. Verwant zijn 8D (acht stappen voor één kwaliteitsprobleem, vaak een klantklacht) en DMADV (als je iets nieuws ontwerpt). Een hybride aanpak combineert families, zoals DMAIC met korte rondes in de fase Verbeteren.',
          ],
          why: [
            'Een verbetering faalt vaak omdat niemand eerst vaststelde wat er mis was. De vaste volgorde dwingt je het probleem te meten voordat je het oplost, en het resultaat te borgen voordat de aandacht verdwijnt.',
            'Statistiek is gereedschap om oorzaken te bevestigen, niet de structuur zelf. Daarom kun je de vijf fasen ook zonder rekenwerk volgen, en voegt Six Sigma de statistiek toe waar de cijfers erom vragen.',
          ],
          simpler: [
            'Denk aan afvallen. Je legt een doel vast, je weegt jezelf, je zoekt waar de calorieën vandaan komen, je past je eten aan en je maakt er een vaste gewoonte van. DMAIC is dat traject, maar dan voor een probleem in een bedrijf.',
            'Denk aan een routeplanner. De route in stappen is de structuur, de statistiek is een extra kaart met drukte en weersverwachting. Die kaart helpt, maar je kunt de route ook zonder lopen. Six Sigma is DMAIC mét die extra kaart.',
          ],
          pictures: [
            {
              id: 'pm.approach.families.map',
              alt: 'Tabel met de vier methodefamilies en de mengvorm, elk met de bekende methoden die erbij horen.',
            },
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'framework',
          title: 'Raamwerk, methode en certificaat',
          teach: [
            'De PMBOK Guide van PMI en de ICB van IPMA zijn geen methode maar een kennisraamwerk (body of knowledge): ze beschrijven wat een projectmanager moet weten en kunnen. PMI en IPMA zijn organisaties van projectmanagers. PRINCE2 is wel een methode, met fasen, rollen en practices: vaste onderwerpen zoals risico en kwaliteit. Vroeger heetten die thema’s, en zo hoor je ze nog vaak.',
            'Een certificaat (certificate) bewijst dat iemand een examen haalde, niet hoe een project werkt. Vraag door: welke onderdelen gebruiken jullie echt? Ook de nieuwste PRINCE2 sluit aan op Agile, Lean en ITIL (een beheermethode voor IT-diensten), schrijft PeopleCert, de beheerder van PRINCE2.',
          ],
          why: [
            'Een kennisraamwerk beschrijft wat je moet weten, een methode schrijft voor wat je doet en in welke volgorde. Dat zijn verschillende soorten documenten, ook al staan ze vaak naast elkaar op dezelfde plank.',
            'Een examen toetst of je kent wat in het boek staat, niet of je het onder druk toepast. Hoe iemand werkt, zie je pas aan wat hij echt gebruikt, daarom vraag je door.',
          ],
          simpler: [
            'Denk aan een kookboek en een woordenboek van de keuken. Het woordenboek legt uit wat een roux is en wat een kok moet kennen. Het kookboek zegt wat je op welk moment doet. Een kennisraamwerk is het woordenboek, een methode het kookboek.',
            'Denk aan een rijbewijs. Het bewijst dat iemand het examen haalde, niet dat hij goed rijdt in de spits. Een certificaat vertelt hetzelfde: iemand kent de stof. Hoe hij werkt, hoor je door te vragen wat hij echt gebruikt.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'example',
          model: { id: 'pm.approach.families.example', after: 'example' },
          title: 'Eén probleem, alle aanpakken',
          example: {
            kind: 'worked',
            text: 'Eén probleem bij een netbeheerder: van de 100 werkorders per week komen er 30 te laat bij de monteurs. Hoe pakt elke familie dat aan?\n\nVoorspellend: je ontwerpt, bouwt en introduceert een nieuw orderproces; na zo’n zes maanden is het klaar. Een nieuw idee halverwege wordt eerst tegen het plan gewogen; wie het plan goedkeurde beslist.\n\nAgile: in rondes van twee weken test je met één team een nieuwe wekelijkse afsluittijd, kijk je wat er gebeurt en pas je aan.\n\nHetzelfde probleem, 30 van de 100 werkorders te laat bij de monteurs, kun je ook zo aanpakken.\n\nLean-verbeteren: in een kaizenevent van drie dagen tekent een team met de planners de waardestroom van een order en haalt de eerste wachttijd weg.\n\nDMAIC: je legt het doel vast, meet vier weken waar orders wachten, vindt de grootste vertraging (de goedkeuring), verbetert die stap en houdt dat vast met een wekelijkse meting. Met statistiek heet dit Six Sigma; zonder is het een goed gestructureerd verbeterproject.\n\nHybride: DMAIC als structuur, met korte testrondes in de fase Verbeteren.',
            split: 'Hetzelfde probleem',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wij doen PRINCE2, dus de sjablonen moeten wel ingevuld.”',
      recall: [
        {
          q: 'Je begint bij een klant die zijn projecten volgens PRINCE2 doet. Een nieuwe collega vraagt je wat PRINCE2 is. Wat antwoord je?',
          options: [
            'Een handboek dat beschrijft wat een projectleider allemaal moet weten',
            'Een manier om met kleine teams in korte sprints te werken',
            'Een projectmethode met vaste fasen, rollen en regels',
            'Een certificaat dat een projectleider na een examen krijgt',
          ],
          answer: 'Een projectmethode met vaste fasen, rollen en regels',
          why: 'PRINCE2 vertelt hoe je een project aanpakt: wie beslist, in welke fasen en wat je bijhoudt. Een handboek met kennis is bijvoorbeeld de PMBOK Guide. Je kunt wel examen doen in PRINCE2, maar dan bewijst het papier dat je de methode kent. Het is niet de methode zelf.',
        },
        {
          q: 'Iemand solliciteert als projectleider en laat een certificaat van een bekende projectmethode zien. Wat weet je daardoor?',
          hint: 'Vraag bij elke bewering wat iemand had moeten zien om dat te kunnen zeggen.',
          options: [
            'Dat zijn projecten vaker goed aflopen dan die van anderen',
            'Dat hij de methode goed met andere methoden kan mengen',
            'Dat zijn vorige klanten de methode strak volgden',
            'Dat hij voor een examen over die methode is geslaagd',
          ],
          answer: 'Dat hij voor een examen over die methode is geslaagd',
          why: 'Een examen meet wat iemand op één dag weet. Hoe hij werkt als een leverancier te laat is of de sponsor twijfelt, zie je daar niet aan. Vraag dus naar een project dat hij leidde, en welke onderdelen van de methode hij toen gebruikte.',
        },
        {
          q: 'Een netbeheerder wil dat minder klussen te laat klaar zijn. Jij stelt DMAIC voor: verbeteren in vijf vaste fasen. Een collega zegt: “Dat kan niet, we hebben geen statisticus.” Wat antwoord je?',
          options: [
            '“Dat kan wel: de fasen geven houvast, en gewoon tellen is vaak genoeg.”',
            '“Klopt: de fasen draaien om statistische tests, dus we moeten er een zoeken.”',
            '“Dat kan wel: DMAIC is bedoeld om nieuwe producten te bouwen, niet om te meten.”',
            '“Dat kan wel: DMAIC beschrijft wat een projectleider moet weten, meer niet.”',
          ],
          answer: '“Dat kan wel: de fasen geven houvast, en gewoon tellen is vaak genoeg.”',
          why: 'De vijf fasen zorgen dat je eerst het probleem en de oorzaak zoekt, en dan pas een oplossing. Hoeveel klussen te laat zijn, kun je gewoon tellen. Zware statistiek hoort bij Six Sigma en heb je pas nodig als het verschil klein of onzeker is.',
        },
        {
          q: 'Een maakbedrijf bouwt een nieuwe verpakkingslijn volgens een plan dat de sponsor vooraf heeft goedgekeurd. Halverwege stelt een operator een andere opstelling voor. Wat gebeurt er met dat idee?',
          options: [
            'Het blijft tot de oplevering liggen, want het plan staat al vast',
            'De projectleider zet het in het plan, want operators kennen de lijn',
            'Het wordt ingebouwd nu dat nog goedkoop is, en het plan volgt later',
            'De gevolgen voor tijd en geld worden bepaald en de sponsor beslist',
          ],
          answer: 'De gevolgen voor tijd en geld worden bepaald en de sponsor beslist',
          why: 'Voorspellend is eerst plannen en daarna sturen op afwijkingen. Een nieuw idee weeg je op het effect op het goedgekeurde plan, en wie dat plan goedkeurde beslist. Je wijst het niet bij voorbaat af en schuift het er niet ongemerkt in.',
          hint: 'Denk vooruit naar de oplevering: wat kan iemand je dan bij elk antwoord verwijten?',
        },
        {
          kind: 'match',
          q: 'Dit zijn vier bekende manieren om een project aan te pakken. Welk idee hoort bij welke aanpak?',
          pairs: [
            ['Voorspellend', 'Eerst een volledig plan maken, dan uitvoeren en bijsturen'],
            ['Agile', 'Korte rondes, met na elke ronde iets dat werkt'],
            ['Lean-verbeteren', 'Mensen op de werkvloer verbeteren hun eigen werk met kleine proeven'],
            ['DMAIC', 'Vijf vaste fasen, van een probleem naar een blijvend resultaat'],
          ],
          why: 'Voorspellend werkt goed als je vooraf weet wat er moet komen, agile als je dat onderweg ontdekt. Lean-verbeteren past bij kleine problemen in het eigen werk. DMAIC gebruik je als je een probleem eerst moet meten om de oorzaak te vinden.',
        },
        {
          q: 'Een projectleider legt de mijlpalen voor het hele jaar vooraf vast. Daartussen werkt het team in korte rondes van twee weken. Hoe heet deze aanpak?',
          options: ['Voorspellend', 'Agile', 'Hybride', 'Lean-verbeteren'],
          answer: 'Hybride',
          why: 'Alles vooraf plannen heet voorspellend werken, en korte rondes horen bij agile. Gebruik je ze samen in één project, dan heet dat hybride. Lean-verbeteren is iets anders: daar verbeteren mensen hun eigen werk met kleine proeven.',
        },
        {
          kind: 'all',
          q: 'Een klant wil “agile” werken: in kleine stappen, en bijsturen op wat je onderweg leert. Welke methoden passen daarbij? Kies alle juiste antwoorden.',
          options: ['PRINCE2: een plan per fase, en een besluit voordat de volgende begint', 'Scrum: rondes van een paar weken, met aan het eind iets dat werkt', 'Stage-gate: pas verder als het ontwerp van tevoren is goedgekeurd', 'Kanban: het werk op een bord, met een grens aan wat er tegelijk loopt', 'SAFe: korte rondes voor een groot aantal teams die samen iets bouwen'],
          answers: ['Scrum: rondes van een paar weken, met aan het eind iets dat werkt', 'Kanban: het werk op een bord, met een grens aan wat er tegelijk loopt', 'SAFe: korte rondes voor een groot aantal teams die samen iets bouwen'],
          why: 'Bij Scrum, Kanban en SAFe maak je steeds iets kleins af, zodat je snel merkt of het klopt. Bij PRINCE2 en stage-gate leg je vooraf meer vast en beslis je per fase. Dat werkt goed als je al weet wat het moet worden.',
        },
        {
          q: 'Een groep planners wil samen iets aan hun eigen werk verbeteren. Ze kunnen er drie dagen voor vrijmaken, en daarna moet het ook echt anders gaan. Welke Lean-methode past daarbij?',
          options: ['Een A3: één persoon zoekt een probleem uit en zet het op één vel', 'Een kaizenevent: een team pakt in korte tijd één gebied aan', 'Een waardestroomanalyse: een tekening van de stappen en het wachten', 'Een DMAIC-project: vijf fasen, meestal verdeeld over een paar maanden'],
          answer: 'Een kaizenevent: een team pakt in korte tijd één gebied aan',
          why: 'Bij een kaizenevent bedenken én veranderen de mensen het zelf, binnen een paar dagen. Een tekening laat alleen zien waar het hapert. Een A3 is het werk van één persoon, en DMAIC past niet in drie dagen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De directeur zegt: “Ik wil dat dit project agile wordt gedaan, want dat is modern.” Het gaat om het verplaatsen van een productielijn met een vast ontwerp en een vaste einddatum.',
        ask: 'Wat zeg je?',
        model: '“Ik snap dat u korte feedback wilt. Een lijnverhuizing heeft een vast ontwerp en een vaste datum, daar past een voorspellende aanpak. Waar we wel korte rondes kunnen gebruiken is het inregelen van de lijn en de training van de operators. Dan combineren we de twee: vaste mijlpalen voor u, korte rondes waar leren nodig is.”',
        rubric: [
          'Erkent de wens naar korte feedback',
          'Legt uit welke familie bij het vaste ontwerp past',
          'Stelt een hybride voor die de wens verwerkt',
        ],
        pushback: {
          lines: [
            '“Dus je zegt dat agile niet kan? Andere consultants doen het wel.”',
            '“Een hybride is toch een compromis waar niemand tevreden mee is?”',
          ],
          model: '“Agile kan zeker, op de plekken waar nog iets te leren valt. Een hybride is geen compromis, maar elk deel van het werk de aanpak geven die erbij past. De verhuizing blijft op schema voor u, en de operators zien om de twee weken iets werkends.”',
          rubric: [
            'Gaat niet in de verdediging',
            'Legt uit waarom hybride geen compromis is',
            'Koppelt het aan een voordeel voor de directeur',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke methodefamilies er zijn en wat PRINCE2, de PMBOK Guide en een certificaat van elkaar onderscheidt.',
      terms: [
        {
          term: 'Methodefamilie',
          def: 'Een groep werkwijzen met dezelfde grondgedachte: voorspellend, agile, Lean-verbeteren, verbeteren met DMAIC of een mix.',
        },
        {
          term: 'Kennisraamwerk',
          def: 'Een beschrijving van wat een vakgenoot moet weten en kunnen, zonder een vaste werkwijze voor te schrijven.',
        },
        {
          term: 'Methode',
          def: 'Een voorgeschreven manier van werken met stappen, rollen en producten, zoals PRINCE2.',
        },
        {
          term: 'Certificaat',
          def: 'Bewijs dat iemand een examen heeft gehaald.',
        },
        {
          term: 'DMAIC',
          def: 'Vijf fasen die een verbeterproject structureren en bij elkaar houden: definiëren, meten, analyseren, verbeteren en borgen. Gebruikt in Lean, Six Sigma en daarbuiten.',
        },
      ],
    },
    {
      id: 'pm.approach.dmaic',
      gist: 'DMAIC is een projectstructuur voor elke verbetering: definiëren, meten, analyseren, verbeteren en borgen, met na elke fase een fasepoort.',
      title: 'DMAIC op een klein probleem',
      pre: [
        {
          q: 'Een leverancier doet gemiddeld zo’n 6 werkdagen over een offerte, en de klant wil er 3. Waar de tijd blijft, weet niemand. Jij leidt het verbeterproject. Wat doe je als eerste?',
          options: [
            'De offertes van een maand doorlopen en meteen de traagste stap aanpakken',
            'Een nieuw systeem voor offertes uitzoeken en kijken wat dat zou schelen',
            'Drie dagen met het team gaan zitten om de offerte sneller te maken',
            'Het doel in getallen vastleggen en een paar weken meten hoe het nu gaat',
          ],
          answer: 'Het doel in getallen vastleggen en een paar weken meten hoe het nu gaat',
          why: 'Meet je eerst, dan kun je later laten zien dat het beter ging, en weet je waar je moet zoeken. Een traagste stap, een systeem of een sessie is al een oplossing, terwijl je de oorzaak nog niet kent. In DMAIC heten deze eerste stappen Define en Measure.',
        },
      ],
      parts: [
        {
          id: 'case',
          title: 'Een offerte die te lang duurt',
          example: {
            kind: 'worked',
            text: 'Bij een toeleverancier duurt een offerte gemiddeld 6 werkdagen; de klant wil er 3.\n\nDefiniëren: doel, 80% van de offertes binnen 3 werkdagen. Meten: 40 offertes over vier weken, gemiddeld 6,0 werkdagen. Analyseren: je telt waar een offerte wacht; van de 6 dagen gaan er 4 op aan wachten op de technische controle door één engineer. Verbeteren: offertes voor herhaalonderdelen gaan zonder die controle door; een test van drie weken geeft gemiddeld 3,4 dagen. Borgen: een weekgrafiek, de verkoopondersteuner als eigenaar en een controle na acht weken.',
          },
          ask: ['r2'],
        },
        {
          id: 'define',
          title: 'Definiëren en meten',
          teach: [
            'DMAIC is een projectstructuur met vijf fasen. Definiëren: je schrijft een projectopdracht (project charter): het probleem, het doel in getallen, de scope (wat wel en niet bij het project hoort), het team en de datum. Bij de offerte: 80% binnen 3 werkdagen, in plaats van “sneller”.',
            'Meten: je maakt een nulmeting (baseline) van de huidige prestatie, met een vaste definitie, een vaste bron en een vaste periode. Bij de offerte: 40 offertes over vier weken, gemiddeld 6,0 werkdagen. Resultaat van deze twee fasen: één getal waar iedereen het over eens is, en een doel dat je later kunt controleren.',
          ],
          why: [
            'Zonder doel in getallen kan niemand zeggen of het gelukt is. Alles wat je later meet, vergelijk je ermee, dus het doel moet helder zijn voordat je meet.',
            'Een getal zonder vaste definitie, bron en periode is een gok: de ene week telt het anders dan de volgende. Pas als iedereen hetzelfde meet, betekent een verschil iets.',
          ],
          simpler: [
            'Denk aan een hardloper die zegt dat hij sneller wil worden. Zonder doeltijd en datum weet hij nooit of het gelukt is. Met een doel kan hij op een vaste dag kijken of hij erbij is.',
            'Denk aan twee mensen die elkaars lengte vergelijken, de een met schoenen en de ander zonder, op een andere dag. Hun verschil zegt niets. Meten werkt pas als je steeds op dezelfde manier meet: zelfde instrument, zelfde moment.',
          ],
          ask: ['r0'],
        },
        {
          id: 'analyse',
          title: 'Analyseren en verbeteren',
          teach: [
            'Analyseren: je zoekt waar het verlies zit. Eenvoudig kan dat zijn door te tellen waar het werk wacht. Bij de offerte gaan van de 6 dagen er 4 op aan wachten op de technische controle door één engineer.',
            'Verbeteren: je test een oplossing op kleine schaal en meet of het getal beweegt. Offertes voor herhaalonderdelen gaan zonder die controle door; een test van drie weken geeft gemiddeld 3,4 dagen. Pas dan voer je het breed in.',
          ],
          why: [
            'Verlies zit zelden waar het gevoel het zoekt. Tellen waar het werk wacht, laat zien welke stap de meeste tijd kost, en die stap pak je het eerst aan.',
            'Een oplossing op kleine schaal kost weinig als hij niet werkt. Het getal laat zien of hij iets doet, voordat je er groot in investeert.',
          ],
          simpler: [
            'Denk aan een file op de snelweg. Je lost hem niet op door overal sneller te rijden, maar door te kijken waar het verkeer stilstaat. Eerst vinden waar het werk wacht, dan pas ingrijpen.',
            'Denk aan een proefrit met een nieuwe fiets. Je rijdt een rondje voordat je hem koopt en merkt of hij beter bevalt. Een test op kleine schaal is dat rondje: goedkoop, snel, en het getal vertelt of de aanpak echt helpt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'control',
          title: 'Borgen',
          teach: [
            'Borgen: je zorgt dat het blijft werken met een eigenaar, een vaste meting en afspraken in het dagelijkse werk. Bij de offerte: een weekgrafiek, de verkoopondersteuner als eigenaar en een controle na acht weken.\n\nDe laatste fase wordt vaak overgeslagen. Dan zakt het resultaat terug zodra de aandacht weg is.',
          ],
          why: [
            'Een verandering die niemand bezit en niemand meet, verdwijnt vanzelf: mensen vallen terug in oude gewoontes zodra niemand kijkt. Een eigenaar en een vaste meting houden de aandacht erbij.',
          ],
          simpler: [
            'Denk aan een nieuwe sportroutine. Zonder vaste dag, een maatje en een logboek stopt het na een paar weken. Borgen is dat vaste moment, dat maatje en dat logboek, maar dan voor een verbetering in een bedrijf.',
          ],
          pictures: [
            {
              id: 'pm.approach.dmaic.flow',
              alt: 'Stroomschema van de vijf DMAIC-fasen, elk met het resultaat dat de volgende fase nodig heeft.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'gate',
          title: 'De fasepoort',
          teach: [
            'Aan het eind van elke fase hoort een fasepoort (tollgate review): een kort besluitmoment met de sponsor. Klopt wat we hebben, en gaan we door? Zo stop je tijdig als het probleem kleiner blijkt of de data ontbreekt.\n\nHet is geen examen maar een gesprek: wat weten we nu, wat is het getal, wat is de volgende stap?',
          ],
          why: [
            'Een vroege stop kost weinig, een late stop veel. Een vast moment om te kijken voorkomt dat het project op gewoonte doorloopt terwijl de aanname waarmee het begon niet meer klopt.',
          ],
          simpler: [
            'Denk aan een tussenstop bij een lange autorit. Je kijkt op de kaart, controleert de benzine en besluit of je de route volgt of omrijdt. Een fasepoort is zo’n tussenstop voor het project.',
          ],
          ask: ['r5'],
        },
        {
          id: 'size',
          model: { id: 'pm.approach.dmaic.size', after: 0 },
          title: 'Welke verbeterweg past',
          teach: [
            'Welke verbeterweg past bij welke maat? Als vuistregel: een A3 (een verbeterrapport op één blad) voor één eigenaar die in een paar weken één probleem aanpakt. Een kaizenevent voor één gebied in een paar dagen, vaak drie tot vijf, met de mensen die het werk doen. DMAIC voor een verbeterproject met een vaste structuur over enkele maanden, met of zonder Six Sigma-statistiek.',
          ],
          why: [
            'Structuur kost tijd. Hoe kleiner het probleem en hoe korter de weg, hoe lichter de structuur mag zijn. Een groot probleem met veel betrokkenen heeft een zwaardere structuur nodig om bij elkaar te blijven.',
          ],
          simpler: [
            'Denk aan het opruimen van een kamer, een garage en een heel huis. Een kamer doe je op een middag zelf, een garage met het gezin in een weekend, een heel huis plan je over maanden met een lijst. De verbeterweg groeit mee met de klus.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “We weten wat het probleem is, laten we gewoon aan de oplossing beginnen.”',
      recall: [
        {
          q: 'Een team wil offertes sneller versturen. De fase Meten is bijna klaar, en dan beslist de sponsor of het team door mag. Wat moet het team laten zien?',
          options: [
            'Een lijst met oorzaken waarom offertes lang duren',
            'Een doel in getallen, en wat er wel en niet bij het project hoort',
            'Een kleine proef die laat zien dat offertes sneller kunnen',
            'Hoe lang een offerte nu duurt, met vaste definitie, bron en periode',
          ],
          answer: 'Hoe lang een offerte nu duurt, met vaste definitie, bron en periode',
          why: 'De fase Meten levert het startgetal op, de nulmeting. Zonder dat getal kun je later niet zeggen of het beter ging. De oorzaken komen in Analyseren, de proef in Verbeteren, en het doel lag al vast na Definiëren.',
        },
        {
          q: 'Een team maakt een offerte nu in 3,4 dagen in plaats van 6. De teamleider zegt: “Het werkt, dus de laatste fase, borgen, slaan we over.” Waarvoor is die fase toch nodig?',
          hint: 'Houd elk antwoord naast de woorden “het werkt”: wat laten die woorden open?',
          options: [
            'Om een eigenaar en een vaste meting te regelen, anders zakt de winst weer weg',
            'Om de oplossing langer te testen, want na drie weken is er nog geen bewijs',
            'Om de offertetijd nog verder omlaag te brengen, bijvoorbeeld naar 3 dagen',
            'Om de sponsor nog een extra besluit over het budget te laten nemen',
          ],
          answer: 'Om een eigenaar en een vaste meting te regelen, anders zakt de winst weer weg',
          why: 'Na een project gaat de aandacht naar iets anders, en dan sluipt de oude werkwijze vaak terug. Daarom spreek je bij het borgen af wie het getal blijft volgen en wat die doet als het oploopt. Testen hoort bij het verbeteren zelf, en nog sneller worden is een nieuw doel.',
        },
        {
          q: 'Een team telt waar inkooporders wachten en ziet dat de meeste tijd opgaat aan de handtekening van één manager. Welke volgende stap past?',
          options: [
            'Een paar weken kleine orders van één afdeling niet laten tekenen en dan tellen',
            'De handtekening nu in één keer schrappen, want de telling bewijst het al',
            'Een vervanger kleine orders laten tekenen en dat meteen bedrijfsbreed invoeren',
            'Nog een paar maanden doortellen tot de oorzaak echt boven water is',
          ],
          answer: 'Een paar weken kleine orders van één afdeling niet laten tekenen en dan tellen',
          why: 'In Verbeteren test je een oplossing op kleine schaal en meet je of het getal beweegt; pas daarna voer je haar breed in. De handtekening meteen schrappen, overal een vervanger invoeren of maanden doortellen slaat die test over.',
          hint: 'Bedenk welke fase volgt nadat je weet waar het werk wacht.',
        },
        {
          q: 'Een manager wil dat één afdeling binnen één werkweek iets verbetert, met de mensen die er werken. Welke manier van verbeteren past daarbij?',
          options: [
            'Een DMAIC-project: vijf fasen, met eerst een paar weken meten',
            'Een A3: één persoon zoekt het in enkele weken uit op één vel',
            'Een PRINCE2-project: een stuurgroep beslist na iedere fase',
            'Een kaizenevent: drie dagen lang aanpakken met het hele team',
          ],
          answer: 'Een kaizenevent: drie dagen lang aanpakken met het hele team',
          why: 'Een kaizenevent is kort en je doet het met het team, dus het past in een werkweek. DMAIC en een A3 zijn beter als je de oorzaak nog moet uitzoeken: dat kost weken of maanden. PRINCE2 is voor grote projecten met een stuurgroep.',
        },
        {
          q: 'Een team doet gemiddeld 6 werkdagen over een offerte. Je wilt weten waar die dagen blijven, voordat je iets verandert. Hoe pak je dat aan?',
          options: [
            'Je vraagt het team om een maand lang wat sneller te werken',
            'Je probeert op de hele stroom offertes een nieuw systeem uit',
            'Je telt van een aantal offertes hoe lang ze per stap liggen te wachten',
            'Je maakt een grafiek die per week laat zien hoe snel offertes gaan',
          ],
          answer: 'Je telt van een aantal offertes hoe lang ze per stap liggen te wachten',
          why: 'Een offerte van 6 dagen is maar een paar uur werk. De rest ligt hij ergens stil, en door te tellen zie je bij welke stap. Een weekgrafiek laat zien dát het lang duurt, niet waar. Een systeem uitproberen doe je als je de oorzaak kent.',
        },
        {
          kind: 'all',
          q: 'Een fase van je verbeterproject is klaar. Het team en de sponsor bespreken samen hoe het verdergaat. Welke vragen horen in dat gesprek? Kies alle juiste antwoorden.',
          options: ['Wie heeft in deze fase fouten gemaakt?', 'Wat weten we nu, en welk getal laat dat zien?', 'Gaan we door, of stoppen we?', 'Wat is de volgende stap?'],
          answers: ['Wat weten we nu, en welk getal laat dat zien?', 'Gaan we door, of stoppen we?', 'Wat is de volgende stap?'],
          why: 'Zo’n gesprek heet een fasepoort (tollgate). Het gaat over wat je weet, of je doorgaat en wat de volgende stap is. Het is geen examen waarin je iemand beoordeelt.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Een team zorgde dat offertes sneller de deur uit gingen. Welk werk hoorde bij welke fase?',
          pairs: [
            ['Definiëren', 'Een doel kiezen: 80% van de offertes binnen 3 werkdagen'],
            ['Meten', 'Van veertig offertes tellen hoe lang ze duurden'],
            ['Analyseren', 'Zoeken waar een offerte blijft liggen'],
            ['Borgen', 'Elke week een grafiek bijhouden, met één eigenaar'],
          ],
          why: 'Het doel zegt wanneer het goed genoeg is. De telling laat zien hoe ver je daarvan af zit, en het zoeken naar wachttijd waar je iets kunt winnen. De grafiek met een eigenaar komt als laatste: die moet merken of het resultaat weer wegzakt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een toeleverancier. De salesmanager zegt: “We weten dat de technische controle het probleem is. Neem er gewoon een tweede engineer bij.” Je hebt nog geen enkele meting.',
        ask: 'Wat zeg je?',
        model: '“Misschien heeft u gelijk, en dan is dit snel opgelost. Ik wil eerst vier weken tellen waar offertes wachten, anders betalen we een engineer voor een gok. Als het inderdaad de controle is, heeft u het bewijs en het budget. Is het iets anders, dan hebben we een duur gat gedicht.”',
        rubric: [
          'Neemt de intuïtie van de manager serieus',
          'Vraagt om een korte meting vóór de oplossing',
          'Noemt het risico van een dure gok',
        ],
        pushback: {
          lines: [
            '“Vier weken meten? Dat is een maand waarin de klant blijft klagen.”',
            '“Ik heb jaren ervaring, ik weet waar het zit.”',
          ],
          model: '“Dat begrijp ik, en uw ervaring helpt me om gericht te meten. Als we de wachttijd per stap tellen, hebben we na twee weken al een eerste beeld. Zit het bij de controle, dan start de oplossing met bewijs. Tot die tijd kunt u de klant een datum noemen waar u achter staat.”',
          rubric: ['Erkent de druk van de klant', 'Gebruikt de ervaring van de manager', 'Biedt een kortere eerste meting aan'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat elke DMAIC-fase oplevert en waarom je niet meteen aan een oplossing begint.',
      terms: [
        {
          term: 'Projectopdracht',
          def: 'De korte afspraak aan het begin van DMAIC over probleem, doel in getallen, scope, team en datum.',
        },
        {
          term: 'Nulmeting',
          def: 'De gemeten prestatie vóór de verandering, met een vaste definitie, bron en periode.',
        },
        {
          term: 'Fasepoort',
          def: 'Een kort besluitmoment aan het eind van een fase: klopt het en gaan we door?',
        },
        {
          term: 'Borgen',
          def: 'Zorgen dat een verbetering blijft werken, met eigenaar, vaste meting en afspraken in het dagelijkse werk.',
        },
      ],
    },
    {
      id: 'pm.approach.choose',
      gist: 'Kies de methode met vijf vragen over oplossing, eisen, data, team en contract; vaak is een hybride vorm het antwoord.',
      title: 'De methode kiezen voor dit project',
      pre: [
        {
          q: 'Een netbeheerder wil een app waarin monteurs hun werk plannen. De monteurs weten nog niet goed wat ze nodig hebben. Je hebt een vast team, en het contract laat open wat er precies wordt gemaakt. Welke aanpak past?',
          options: [
            'Eerst een compleet ontwerp maken, laten goedkeuren en het dan bouwen',
            'Korte rondes, waarin monteurs steeds iets uitproberen dat al werkt',
            'Eerst een goedgekeurd ontwerp, en pas bij het bouwen korte rondes',
            'Eerst vier weken meten hoe de monteurs hun werk op dit moment plannen',
          ],
          answer: 'Korte rondes, waarin monteurs steeds iets uitproberen dat al werkt',
          why: 'Wie nog niet weet wat hij wil, ontdekt dat pas als hij iets in handen heeft. In korte rondes kun je dan bijsturen, en dit contract laat dat toe. Een goedgekeurd ontwerp legt keuzes vast die de monteurs nog niet konden maken.',
        },
      ],
      parts: [
        {
          id: 'five',
          model: { id: 'pm.approach.choose.five', after: 1 },
          title: 'Vijf vragen vooraf',
          teach: [
            'Een netbeheerder wil een app voor de planning van monteurs. De gebruikers weten niet precies wat ze nodig hebben, het team is vast en het contract is een raamovereenkomst zonder vaste scope. Welke aanpak past? Dat bepalen vijf vragen, de keuzecriteria (selection criteria). Hoe duidelijk is de oplossing? Hoe duidelijk zijn de eisen? Bestaat er data over het probleem? Is het team vast of geleend, dus deels beschikbaar? Wat legt het contract vast, zoals scope en prijs?',
            'DMAIC blijft de ruggengraat van de route. De keuze gaat over hoe je binnen de fase Improve werkt: voorspellend, in sprints of hybride. Stel de vijf vragen aan de sponsor en het team, en schrijf de antwoorden op.',
          ],
          why: [
            'Een methode is een antwoord op een soort onzekerheid. De vijf vragen meten die onzekerheid: wat weet je al van de oplossing, de eisen, de data, het team en het contract? Pas dan kun je kiezen.',
            'De fasen van DMAIC zijn vragen, geen werkwijze. Hoe je de oplossing bouwt of test, kan op verschillende manieren, en die keuze hangt af van wat je weet.',
          ],
          simpler: [
            'Denk aan een huisarts die eerst vragen stelt voordat hij een behandeling kiest: sinds wanneer, waar, hoe erg. Vijf vragen over het project doen hetzelfde: ze laten zien wat je weet en wat nog onduidelijk is, en daarna kies je de aanpak.',
            'Denk aan een vaste route naar een vakantiebestemming. Je komt langs dezelfde plaatsen, maar of je rijdt, vliegt of de trein neemt, hangt af van het weer en de bagage. DMAIC is de route, de methode het vervoermiddel in het laatste stuk.',
          ],
          ask: ['r3'],
        },
        {
          id: 'read',
          title: 'De antwoorden lezen',
          teach: [
            'Lees de antwoorden samen. Onduidelijke oplossing en eisen die nog bewegen wijzen naar korte rondes (agile). Een bekende oplossing, vaste eisen en een vast contract wijzen naar voorspellend. Een verbeterproject met een getal dat je kunt meten wijst naar DMAIC; bij veel data komt er Six Sigma-statistiek bij.',
            'Eén eigenaar, één gebied en een paar weken wijzen naar een A3 of kaizenevent. Een A3 is een verbeterrapport op één blad, een kaizenevent een team dat een gebied in een paar dagen verbetert. Een geleend team vraagt om weinig vaste overleggen en duidelijke weekafspraken.',
          ],
          why: [
            'Elk antwoord zegt iets over hoeveel je al weet. Weet je weinig, dan loont snel proberen en bijstellen. Weet je veel, dan loont vooraf uitdenken, omdat bijstellen dan alleen geld kost.',
            'Een klein probleem met één eigenaar heeft geen grote structuur nodig. En wie maar deels beschikbaar is, kan niet elke dag aan tafel zitten, dus werk je met vaste weekafspraken.',
          ],
          simpler: [
            'Denk aan het kiezen van een route. Ken je de weg, dan volg je de kaart. Ken je hem niet, dan rijd je een stukje en kijk je opnieuw. Wie veel weet, plant vooraf; wie weinig weet, probeert en past aan.',
            'Denk aan een buurtactie. Eén buurtbewoner met een klein klusje pakt het zelf aan, en een groep vrijwilligers die alleen op zaterdag kan, spreekt een vast uur af. De opzet past bij wie er is en hoe groot de klus is.',
          ],
          pictures: [
            {
              id: 'pm.approach.choose.map',
              alt: 'Tabel die antwoorden op de vijf keuzevragen koppelt aan de aanpak waar ze naar wijzen.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hybrid',
          model: { id: 'pm.approach.choose.hybrid', after: 0 },
          title: 'Hybride, geen compromis',
          teach: [
            'Vaak is het antwoord een hybride vorm (hybrid form). Stel: een fabrikant bouwt hardware met vaste leveringen van leveranciers, maar de software eromheen is nog niet uitgedacht. Voor de hardware plan je vooraf, voor de software werk je in korte rondes. Een ander voorbeeld is een DMAIC-project met een kaizenevent in de fase Verbeteren.\n\nHybride is geen halfslachtig compromis. Je geeft elk deel de aanpak die bij dat deel past, en je maakt duidelijk waar de grens loopt.',
          ],
          why: [
            'Een project bestaat uit delen die verschillen in wat je weet. Eén aanpak voor alles maakt een deel te strak of te los, dus je past de aanpak per deel aan.',
          ],
          simpler: [
            'Denk aan een verbouwing waarbij de muren volgens een tekening worden gezet, maar de inrichting je al doende bepaalt. Voor het ene deel gebruik je de bouwtekening, voor het andere probeer je meubels uit. Je kiest per onderdeel en je weet waar de grens ligt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'imposed',
          title: 'Als de klant al heeft gekozen',
          teach: [
            'De uitzondering: de klant heeft de methode al gekozen, een opgelegde methode (imposed method). Vecht daar niet tegen. Vraag wat vastligt, zoals gates en sjablonen, en wat vrij is, namelijk hoe het team binnen de kaders werkt.',
          ],
          why: [
            'Een klant heeft redenen voor zijn methode: rapportage, audit, vergelijkbaarheid. Daar win je niets door tegen te strijden, maar binnen de kaders is meestal ruimte, en wie die vindt houdt vertrouwen én beweegt toch.',
          ],
          simpler: [
            'Denk aan een huis in een wijk met huisregels over de kleur van de gevel. Je vecht niet over de kleur, je vraagt wat de regels zijn, en binnen die regels richt je de tuin zo in als jij wilt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'people',
          title: 'De mensenkant',
          teach: [
            'De beste methode is die waar sponsor en team zich aan houden. Een voorspellende aanpak die niemand volgt, is slechter dan een lichte aanpak die wel wordt gebruikt.\n\nEen scherpe vraag aan jezelf: “Welke twee antwoorden op de vijf vragen wegen hier het zwaarst, en wat zou me van gedachten doen veranderen?” Zo kun je je keuze ook uitleggen aan een kritische sponsor.',
          ],
          why: [
            'Een methode werkt alleen via gedrag: mensen die haar volgen. Wat mensen niet gebruiken, levert niets op, hoe goed het ook is ontworpen.',
          ],
          simpler: [
            'Denk aan een dieetschema van tien pagina’s dat niemand volhoudt, tegenover een simpel regeltje dat wel lukt. Het simpele regeltje wint. Een methode telt pas als de mensen die ermee werken haar echt gebruiken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Drie cases, drie keuzes',
          example: {
            kind: 'faded',
            text: 'Drie cases bij drie klanten.\n\n1. Een netbeheerder wil een app voor de planning van monteurs. Gebruikers weten niet precies wat ze willen, het team is vast, het contract is een raamovereenkomst zonder vaste scope.\n2. Een maakbedrijf vervangt een transportband volgens een vast ontwerp, met een vaste prijs en een vaste einddatum.\n3. Een fabriek heeft al een jaar 8% uitval op een lijn; de machine logt elke seconde data.',
            ask: 'Welke familie kies je per case, en op welke twee antwoorden baseer je dat?',
            reveal: '1. Korte rondes (agile): onbekende oplossing en eisen die nog bewegen, en een contract zonder vaste scope laat dat toe. 2. Voorspellend: bekende oplossing en een vast contract; wel korte rondes voor de inregeling en de training van operators, dus licht hybride. 3. DMAIC: terugkerend probleem met veel data; een kaizenevent kan in de fase Verbeteren zitten. Bij elke case schrijf je de twee zwaarste antwoorden op en wat je zou laten veranderen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “We doen altijd hetzelfde, dus dit project ook.”',
      recall: [
        {
          q: 'Je kiest hoe je een project aanpakt: het hele plan vooraf maken, of in korte rondes werken en bijleren. In welke situatie maak je het plan vooraf?',
          options: [
            'De oplossing is bekend, de eisen staan vast en het contract ook',
            'De oplossing is bekend, de eisen veranderen nog en het team is geleend',
            'De oplossing is onbekend, er is veel data en het team staat vast',
            'De oplossing en de eisen zijn duidelijk, maar over het contract praat je nog',
          ],
          answer: 'De oplossing is bekend, de eisen staan vast en het contract ook',
          why: 'Als je weinig meer hoeft te leren en bijna alles vastligt, loont een plan vooraf. Dat heet voorspellend werken. Veranderen de eisen nog, of ligt het contract open, dan klopt zo’n plan al snel niet meer.',
        },
        {
          q: 'Bij een nieuwe machine liggen de onderdelen vast, maar over de software is nog veel onduidelijk. Je plant de bouw vooraf en maakt de software in korte rondes. De sponsor noemt dat halfslachtig. Wat antwoord je?',
          options: [
            'Twee aanpakken mengen is goedkoper dan er één kiezen',
            'Elk deel krijgt de aanpak die erbij past, met een duidelijke grens',
            'We zitten tussen de twee in, zodat het risico eerlijk verdeeld is',
            'We leggen de mijlpalen vast en laten de rest aan het team over',
          ],
          answer: 'Elk deel krijgt de aanpak die erbij past, met een duidelijke grens',
          why: 'Mengen (hybride werken) is niet het midden zoeken. Je kiest per deel wat past: een plan vooraf voor wat vastligt, korte rondes voor wat je nog moet ontdekken. Goedkoper is het niet vanzelf, en met losse mijlpalen heeft het team nog geen aanpak.',
        },
        {
          kind: 'best',
          q: 'Een klant verplicht PRINCE2, een projectmethode met vaste fasen en formulieren. Jouw team wil vaak iets laten zien en dan bijsturen. Wat is de beste eerste vraag aan de klant?',
          options: [
            '“Wilt u voor dit project een andere methode gebruiken?”',
            '“Welke onderdelen gebruikt u echt, en welke kunnen weg?”',
            '“Wat ligt voor u vast, en wat mag ons team zelf bepalen?”',
            '“Wie heeft de methode hier ingevoerd, en waarom?”',
          ],
          answer: '“Wat ligt voor u vast, en wat mag ons team zelf bepalen?”',
          close: '“Welke onderdelen gebruikt u echt, en welke kunnen weg?”',
          why: 'Je hoort meteen hoeveel ruimte je hebt, en de klant hoeft niets op te geven. Vaak liggen de fasen vast, maar niet hoe je binnen een fase werkt. Vragen wat er weg kan is beter als de klant zelf al zegt dat hij de methode losjes volgt.',
        },
        {
          q: 'Je moet kiezen hoe je een project aanpakt: met een plan vooraf, of in korte rondes. De sponsor wil weten waar je op let. Welke vraag hoort níét mee te tellen?',
          options: [
            'Hoe duidelijk zijn de eisen op dit moment?',
            'Is het team vast, of geleend van andere afdelingen?',
            'Met welke aanpak heb je zelf de meeste ervaring?',
            'Wat ligt er in het contract vast over werk en prijs?',
          ],
          answer: 'Met welke aanpak heb je zelf de meeste ervaring?',
          why: 'De aanpak volgt uit het project, niet uit wat jij het best kent. Je let op vijf dingen: is de oplossing bekend, zijn de eisen duidelijk, is er data, is het team vast en wat zegt het contract.',
        },
        {
          q: 'Een sponsor vindt dat je voorgestelde aanpak te licht is voor een project van tien weken. Wat is je sterkste argument?',
          options: [
            'Een zwaardere aanpak geeft de sponsor meer gelegenheid om bij te sturen',
            'Een lichte aanpak die mensen gebruiken, werkt beter dan een zware die niemand volgt',
            'Een lichte aanpak is goedkoper, en kosten tellen zwaarder dan het resultaat',
            'Een lichte aanpak past bij een klein team, ook als de sponsor er anders over denkt',
          ],
          answer: 'Een lichte aanpak die mensen gebruiken, werkt beter dan een zware die niemand volgt',
          why: 'Moet het team elke week drie formulieren invullen, dan doet het dat na een maand niet meer. Eén pagina die iedereen bijhoudt, helpt de sponsor meer. Alleen “goedkoper” overtuigt niet, want hij wil weten of het project slaagt.',
        },
        {
          kind: 'match',
          q: 'Drie projecten vragen elk een andere aanpak. Welke aanpak past bij welk project?',
          pairs: [
            ['Een app maken waarvan de monteurs nog niet weten wat ze willen', 'Korte rondes met steeds feedback (agile)'],
            ['Een transportband bouwen met een vast ontwerp en een vaste prijs', 'Vooraf plannen en dan uitvoeren (voorspellend)'],
            ['Een lijn verbeteren die al een jaar 8% uitval heeft, met veel data', 'Meten en de oorzaak zoeken (DMAIC)'],
          ],
          why: 'Weet niemand nog wat het moet worden, dan leer je in korte rondes. Ligt alles vast, dan maak je vooraf een plan. En bij een meetbaar probleem met veel data zoek je eerst de oorzaak.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Je kiest de aanpak voor een nieuw project. Welke signalen pleiten voor werken in korte rondes, in plaats van een plan vooraf? Kies alle juiste antwoorden.',
          options: ['De oplossing is al bekend', 'Het is nog onduidelijk wat de oplossing wordt', 'Het contract legt het werk en de prijs vast', 'De eisen veranderen nog', 'Het team is geleend van andere afdelingen'],
          answers: ['Het is nog onduidelijk wat de oplossing wordt', 'De eisen veranderen nog'],
          why: 'In korte rondes leer je onderweg. Dat helpt als de oplossing of de eisen nog niet vastliggen. Is de oplossing bekend en ligt het contract vast, dan loont een plan vooraf. Een geleend team heeft juist weinig tijd voor veel korte overleggen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De sponsor zegt: “Wij doen alles met Six Sigma, dus dit project ook.” Het gaat om een nieuw bestelportaal voor klanten, waarvan niemand weet hoe het eruit moet zien.',
        ask: 'Wat zeg je?',
        model: '“Six Sigma is sterk als we een terugkerend probleem met data hebben. Hier weten we nog niet wat klanten willen zien, dus ik stel voor dat we korte rondes met een paar klanten doen. Voor uw rapportage koppel ik dat aan de vaste fasen, zodat uw eigen taal blijft kloppen. Zo kunt u het aan het bestuur uitleggen.”',
        rubric: [
          'Waardeert de methode van de klant',
          'Legt uit waarom deze situatie een andere aanpak vraagt',
          'Verbindt het aan de taal van de klant',
        ],
        pushback: {
          lines: [
            '“Mijn collega’s snappen dan niet meer wat we doen.”',
            '“Een uitzondering voor jou, en morgen wil iedereen er een.”',
          ],
          model: '“Dan houden we uw begrippen, zoals fase en eindrapport, en vullen we ze met korte rondes. Het is geen uitzondering maar een regel met een voorwaarde: waar de oplossing onbekend is, werken we in rondes. Ik schrijf op wanneer dat geldt, dan kan iedereen het toepassen.”',
          rubric: [
            'Behoudt de woorden van de klant',
            'Maakt van de uitzondering een regel met voorwaarde',
            'Biedt iets op papier aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je met vijf vragen de methode voor een project kiest.',
      terms: [
        {
          term: 'Keuzecriteria',
          def: 'De vragen waarmee je bepaalt welke aanpak bij een project past, zoals duidelijkheid van oplossing en eisen.',
        },
        {
          term: 'Hybride vorm',
          def: 'Een combinatie van aanpakken waarin elk deel van het project de werkwijze krijgt die erbij past.',
        },
        {
          term: 'Opgelegde methode',
          def: 'Een methode die de klant al heeft gekozen en die je moet volgen.',
        },
      ],
    },
    {
      id: 'pm.approach.translate',
      gist: 'Vertaal tussen methoden zonder de kern te verliezen, pas openlijk aan, en ontmasker methodetheater met de vraag welk besluit een document nam.',
      title: 'Werken in de methode van de klant',
      pre: [
        {
          q: 'Een klant wil een project met vaste fasen, en na elke fase een goedkeuring (PRINCE2). Maar de operators moeten tussendoor vaak iets kunnen uitproberen. Wat is een goede eerste reactie?',
          options: [
            'Vragen wat verplicht is, en binnen de fasen korte rondes voorstellen',
            'De korte rondes als een eigen project naast dat van de klant laten lopen',
            'De fasen volgen en de reacties van de operators bewaren tot het eind',
            'Uitleggen waarom PRINCE2 niet past en een lichtere methode voorstellen',
          ],
          answer: 'Vragen wat verplicht is, en binnen de fasen korte rondes voorstellen',
          why: 'De klant krijgt zijn fasen en goedkeuringen, en jij hoort op tijd wat de operators vinden. Bewaar je hun reacties, dan is alles al gebouwd als blijkt dat het niet klopt. Twee projecten naast elkaar gaan al snel elk een eigen kant op.',
        },
      ],
      parts: [
        {
          id: 'language',
          title: 'Vertalen tussen methoden',
          teach: [
            'Een fabriek vraagt een “PRINCE2-project” om de ploegenoverdracht te verbeteren, maar de operators moeten om de twee weken meedenken. Dat lijkt te botsen. Vaak is het een taalprobleem: “wij doen PRINCE2” of “wij doen agile” is een taal en een set sjablonen.',
            'Jouw werk is vertalen tussen methoden (translating between methods) zonder de kern te verliezen: een statusrapport van de klant is een sprintoverzicht in andere woorden, een fase is een reeks rondes met een besluit aan het eind. Gebruik hun woorden; een eigen begrippenset kost je vertrouwen.',
          ],
          why: [
            'Methoden rusten op dezelfde basis: werk plannen, uitvoeren, controleren en besluiten. Ze geven het andere namen, waardoor ze lijken te botsen terwijl de inhoud overeenkomt.',
            'Mensen vertrouwen wie hun woorden gebruikt. Een eigen set termen laat de klant vertalen, en dat kost moeite en maakt jou tot de buitenstaander.',
          ],
          simpler: [
            'Denk aan twee mensen die over hetzelfde gerecht praten, de een in het Nederlands en de ander in het Frans. Ze lijken het oneens, maar ze bedoelen hetzelfde. Een methode is vaak een andere taal voor dezelfde dingen.',
            'Denk aan een gast in een vreemd land die de lokale woorden voor brood en bus leert. Hij wordt sneller geholpen dan wie in zijn eigen taal blijft praten. Zo gebruik je bij een klant diens termen, terwijl jij weet wat erachter zit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tailor',
          title: 'Openlijk aanpassen',
          teach: [
            'Pas de methode openlijk aan (tailoring). PMI, de organisatie achter de PMBOK Guide, bouwt die op principes (principles) en prestatiedomeinen en biedt processen alleen als leidraad om aan te passen. PeopleCert, de beheerder van PRINCE2, legt in de nieuwste versie meer nadruk op aanpassen, mensen en duurzaamheid.\n\nJe kunt dus zeggen: “Het raamwerk zelf vraagt om afstemming op dit project.” Dat is een sterker argument dan “ik doe het liever anders”.',
          ],
          why: [
            'Een methode die zelf om aanpassing vraagt, geeft je een argument dat niet van jou komt. Dat haalt de persoonlijke voorkeur uit de discussie en laat zien dat je de methode juist serieus neemt.',
          ],
          simpler: [
            'Denk aan een recept dat zelf zegt: proef en pas de kruiden aan naar smaak. Wie dan de zout- en pepermaat verandert, volgt het recept juist. Zo vraagt een methodeboek zelf om aanpassing: wie aanpast, volgt de bedoeling.',
          ],
          ask: ['r3'],
        },
        {
          id: 'theatre',
          model: { id: 'pm.approach.translate.theatre', after: 1 },
          title: 'Methodetheater ontmaskeren',
          teach: [
            'Let op methodetheater (method theatre): sjablonen zijn ingevuld, gates zijn gehaald, maar er worden geen besluiten genomen. Signalen: het statusrapport verandert nooit, elke gate wordt zonder discussie goedgekeurd, niemand leest de risicolijst, en de echte besluiten vallen buiten de vergadering.',
            'Een toetsvraag voor elk document: “Welk besluit is hierdoor genomen of voorkomen?” Is er geen antwoord, dan is het theater.',
          ],
          why: [
            'Een document bestaat om een besluit mogelijk te maken. Reageert niemand erop, dan is de vorm losgekomen van de reden en kost het alleen tijd.',
            'De vraag dwingt elk document te verdedigen met een gevolg. Een document dat geen besluit nam of voorkwam, had even goed niet kunnen bestaan.',
          ],
          simpler: [
            'Denk aan een brandoefening waarbij iedereen het formulier invult maar niemand de uitgang kiest. Het vinkje staat er, het doel is weg. Zo werkt methodetheater: alles ziet er in orde uit, maar er wordt niets besloten.',
            'Denk aan een zolder vol dozen. Bij elke doos vraag je: heb ik dit het afgelopen jaar gebruikt? Een document dat geen besluit voedde, is zo’n doos die je net zo goed weg kunt doen.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'pmo',
          title: 'Het PMO leest ook jou',
          teach: [
            'Een PMO (project management office, de afdeling van de klant die projecten ondersteunt en controleert) dat om certificaten vraagt, laat zien hoe je wordt beoordeeld: ook op taal en naleving, niet alleen op resultaat. Dat is geen belediging, het is informatie. Toon je vakmanschap in hun woorden en laat daarnaast resultaten zien.\n\nWie certificaten ziet als bewijs van gedrag, vergist zich; wie ze negeert, mist hoe de organisatie je leest.',
          ],
          why: [
            'Een organisatie die veel mensen moet beoordelen, kan niet bij iedereen meekijken. Ze vertrouwt daarom op wat zichtbaar en controleerbaar is: taal, papieren en naleving. Dat zegt iets over haar werkwijze, niet over jouw kwaliteit.',
          ],
          simpler: [
            'Denk aan een sollicitatie waarbij de werkgever naar je diploma’s vraagt. Dat betekent niet dat hij je niet vertrouwt: zo leest hij je. Je laat je diploma’s zien in zijn termen en je laat daarna zien wat je kunt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'experts',
          title: 'Puristen en praktijkmensen',
          teach: [
            'Wat experts bespreken: puristen zeggen dat een gemengde aanpak geen echte PRINCE2 meer is. Praktijkmensen vragen wat de sponsor en de auditor (iemand die controleert of het project volgens de regels is gedaan) nodig hebben om het project te kunnen uitleggen en verdedigen.\n\nEen scherpe vraag: “Als een auditor over een jaar dit project bekijkt, welke besluiten en bewijzen wil ik dan kunnen laten zien?” Daaruit volgt hoeveel van de methode je nodig hebt.',
          ],
          why: [
            'Een methode dient een doel: het project laten slagen en verantwoorden. De purist vraagt of het nog de methode is, de praktijkman of het doel gehaald wordt. De vraag naar de auditor verbindt die twee.',
          ],
          simpler: [
            'Denk aan een recept voor stamppot. De een zegt: hou je aan het recept, anders is het geen stamppot. De ander vraagt: smaakt het goed en kunnen we uitleggen wat erin zit? Voor een project telt de tweede vraag zwaarder, zeker als iemand later controleert.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'PRINCE2 met korte rondes',
          example: {
            kind: 'faded',
            text: 'Een fabriek vraagt een “PRINCE2-project” voor het verbeteren van de ploegenoverdracht op vier lijnen. De operators moeten om de twee weken zien en meedenken over de nieuwe overdracht. Het PMO verlangt een eindfaserapport en een highlight report (een korte statusmelding) per fase.',
            ask: 'Hoe voldoe je aan de methode van de klant en houd je de korte rondes?',
            reveal: 'Maak van elke fase een reeks rondes van twee weken: de fase houdt de gate van het PMO, de rondes zijn de werkpakketten erbinnen (kleine stukken werk met een eigen resultaat). Het highlight report is de samenvatting van de laatste ronde met wat de operators zagen en zeiden. Het eindfaserapport laat zien welke besluiten de rondes hebben gevoed. Gebruik hun termen, stel de operators voor als gebruikersgroep en vraag het PMO of ze een sjabloon van een pagina voor de rondes accepteren. Zo is de methode gevolgd en de feedback behouden.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben alle sjablonen ingevuld en alle gates gehaald, dus het project is gezond.”',
      recall: [
        {
          q: 'Bij een project zijn de formulieren ingevuld en de fasen goedgekeurd. Toch staat er al maanden hetzelfde in het statusrapport, en niemand leest de risicolijst. Wat is hier aan de hand?',
          options: [
            'Het loopt goed: de formulieren en de goedkeuringen zijn op orde',
            'Het project blijft binnen de afspraken, dus bijsturen is niet nodig',
            'Het papier wordt bijgehouden, maar niemand neemt er een besluit mee',
            'Het projectbureau vraagt te weinig formulieren voor dit project',
          ],
          answer: 'Het papier wordt bijgehouden, maar niemand neemt er een besluit mee',
          why: 'In een project verandert altijd wel iets. Blijft het rapport maanden gelijk, dan vult iemand het in omdat het moet. Dat heet methodetheater. Problemen vallen dan pas op als het te laat is. Nog een formulier erbij lost dat niet op.',
        },
        {
          lintOk: 'Goedkeuren, lezen en uren zijn echte vragen over een document; de vraag laat zien waarom ze hier tekortschieten.',
          q: 'Een projectteam maakt twaalf documenten per maand. Ze worden netjes ingevuld, gelezen en goedgekeurd. Toch denk je dat een deel ervan niets oplevert. Met welke vraag laat je dat per document zien?',
          options: [
            'Wie keurde het goed, en op welke datum?',
            'Wie heeft het gelezen, en hoe grondig?',
            'Wie schreef het, en hoeveel uur kostte dat?',
            'Wie besloot er iets door, en wat was dat?',
          ],
          answer: 'Wie besloot er iets door, en wat was dat?',
          why: 'Een document is er om een besluit te helpen. Kan niemand zo’n besluit noemen, dan kan het waarschijnlijk weg. De uren laten zien wat het kost, maar niet of het iets oplevert: een duur document kan het waard zijn. Papier zonder besluiten heet ook wel methodetheater.',
        },
        {
          kind: 'best',
          q: 'Het projectbureau van je nieuwe klant vraagt naar je certificaten. In hun methode heb je er geen, wel goede resultaten bij twee fabrieken. Volgende week lezen ze je eerste rapport. Wat is de beste manier om hun vertrouwen te winnen?',
          options: [
            'De resultaten bij die twee fabrieken vooraan in het rapport zetten',
            'Je inschrijven voor hun certificaat en dat in het rapport melden',
            'Het rapport schrijven in de woorden en opbouw van hun methode',
            'De sponsor vragen je ervaring bij het projectbureau toe te lichten',
          ],
          answer: 'Het rapport schrijven in de woorden en opbouw van hun methode',
          close: 'De resultaten bij die twee fabrieken vooraan in het rapport zetten',
          why: 'Hun vraag vertelt je dat ze ook letten op taal en regels. Een rapport in hun woorden laat meteen zien dat je hun manier kent. Je resultaten blijven nodig en winnen het bij een directeur die alleen de uitkomst wil. Een certificaat duurt langer dan een week.',
        },
        {
          q: 'Een klant werkt met de projectmethode PRINCE2. Voor een klein project heb je die korter gemaakt. Het projectbureau zegt: “Dit is geen echte PRINCE2 meer.” Wat is je sterkste argument?',
          options: [
            '“De sponsor heeft deze korte PRINCE2 al goedgekeurd.”',
            '“Volledige PRINCE2 kost hier meer tijd dan het oplevert.”',
            '“Een andere klant werkt ook met een korte PRINCE2.”',
            '“Aanpassen aan het project is zelf een regel van PRINCE2.”',
          ],
          answer: '“Aanpassen aan het project is zelf een regel van PRINCE2.”',
          why: 'Het projectbureau vertrouwt op de methode, dus laat zien wat die zelf zegt: pas haar aan de grootte van het project aan. Dat schrijft PeopleCert, de eigenaar van PRINCE2. Dat de sponsor akkoord is of dat het tijd scheelt, is ook waar, maar dan kan het bureau nog steeds zeggen dat het geen PRINCE2 is.',
        },
        {
          q: 'Een klant beslist na elke fase van drie maanden of een project doorgaat. De directie komt één keer per kwartaal bijeen. Jouw team werkt in rondes van twee weken, omdat de operators vaak moeten bijsturen. Hoe combineer je die twee?',
          options: [
            'Vraag de directie om na een ronde van twee weken te beslissen',
            'Maak van de fase één lange ronde, die eindigt bij het besluit',
            'Laat de rondes doorlopen tot het af is, en vraag dan een besluit',
            'Doe een aantal rondes in de fase, en vraag aan het eind een besluit',
          ],
          answer: 'Doe een aantal rondes in de fase, en vraag aan het eind een besluit',
          why: 'Zo sturen de operators om de twee weken bij en houdt de directie haar beslismoment. Vaker beslissen past alleen bij een directie die daar tijd voor heeft. Met één lange ronde hoor je pas na maanden of het klopt.',
        },
        {
          q: 'Je leidt een klein project in de projectmethode van een klant en wilt geen onnodig papier maken. Over een jaar komt er een auditor, die niemand van het team kent. Welke vraag helpt je kiezen welke documenten je maakt?',
          options: [
            'Welke stukken schrijft de methode voor een groot project voor?',
            'Welke stukken leest de stuurgroep nu het liefst?',
            'Welke stukken maakte het vorige project van deze klant?',
            'Welke besluiten moet een buitenstaander dan kunnen volgen?',
          ],
          answer: 'Welke besluiten moet een buitenstaander dan kunnen volgen?',
          why: 'Een auditor wil zien wie wat besloot en waarop dat was gebaseerd. Wat je daarvoor nodig hebt, maak je; de rest kan weg. De stuurgroep leest graag iets korts en was er zelf bij: voor haar is dat genoeg, voor een buitenstaander niet.',
        },
        {
          kind: 'all',
          q: 'Een klant werkt met PRINCE2, een methode met vaste fasen en rapporten. Jouw team werkt in rondes van twee weken. Hoe breng je die twee samen? Kies alle juiste antwoorden.',
          options: [
            'Een fase bestaat uit een reeks rondes van twee weken',
            'De fasen hoeven niet meer langs het projectbureau',
            'Het voortgangsrapport vat de laatste ronde samen',
            'Het eindrapport van een fase toont tot welke besluiten de rondes leidden',
            'De rapporten gebruiken woorden die het team zelf bedenkt',
          ],
          answers: [
            'Een fase bestaat uit een reeks rondes van twee weken',
            'Het voortgangsrapport vat de laatste ronde samen',
            'Het eindrapport van een fase toont tot welke besluiten de rondes leidden',
          ],
          why: 'Je houdt de fasen, de goedkeuringen en de rapporten van de klant, in zijn woorden. Binnen een fase werkt je team in rondes. Het voortgangsrapport heet in PRINCE2 een highlight report.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Jouw team werkt in rondes van twee weken. De klant werkt met vaste fasen en rapporten. Wat is elk ding van de klant in jouw manier van werken?',
          pairs: [
            ['Het statusrapport', 'Een overzicht van de laatste ronde'],
            ['Een fase', 'Een reeks rondes met een besluit aan het eind'],
            ['Een document waar niemand op reageert', 'Papier voor de vorm (methodetheater)'],
          ],
          why: 'Veel van de klant ken je al onder een andere naam: een statusrapport is een overzicht van je ronde, een fase is een reeks rondes. Een document dat niemand leest en dat geen besluit oplevert, heeft geen tegenhanger. Vraag of het weg kan.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. Het PMO wil dat je een verbeterproject volgens PRINCE2 inricht. Het team werkt het liefst in korte rondes. Een collega-consultant zegt: “Doe gewoon wat je wilt, ze controleren het toch niet.”',
        ask: 'Wat doe je?',
        model: '“Ik doe niet alsof. Ik ga naar het PMO en laat zien hoe de rondes binnen hun fasen passen, in hun eigen woorden. Zo krijgen zij hun gates en rapporten, en het team behoudt de korte feedback. Als zij iets niet accepteren, weet ik dat voordat het een probleem wordt.”',
        rubric: [
          'Wijst het stiekem omzeilen af',
          'Brengt de rondes onder in de fasen van de klant',
          'Zorgt voor akkoord van het PMO vooraf',
        ],
        pushback: {
          lines: [
            '“Je maakt het onnodig ingewikkeld. Doe het zoals iedereen.”',
            '“Als het PMO ontdekt dat we afwijken, zitten we in de problemen.”',
          ],
          model: '“Juist daarom vertel ik het ze zelf. Open afwijken met hun toestemming is veilig, in het geheim afwijken niet. En het is niet ingewikkelder: de gates blijven, de rapporten blijven, alleen het werk ertussen gebeurt in rondes. Ik leg ze één A4 voor.”',
          rubric: [
            'Kiest openheid boven omzeilen',
            'Laat zien dat de kern van de methode blijft staan',
            'Maakt de volgende stap klein en concreet',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je in de methode van een klant werkt en toch de kern van je aanpak behoudt.',
      terms: [
        {
          term: 'Methodetheater',
          def: 'Sjablonen en gates worden afgewerkt zonder dat er besluiten worden genomen.',
        },
        {
          term: 'Vertalen tussen methoden',
          def: 'Je aanpak in de woorden en vormen van de methode van de klant weergeven zonder de kern te verliezen.',
        },
        {
          term: 'Principes',
          def: 'De grondregels waarop een raamwerk als de PMBOK Guide rust; processen en sjablonen volgen eruit.',
        },
      ],
    },
    {
      id: 'pm.approach.toolfamilies',
      gist: 'Een tool loont als hij meer oplevert dan hij kost; denk in toolfamilies per soort werk en kies de kleinste set.',
      title: 'Toolfamilies en wanneer een tool loont',
      pre: [
        {
          q: 'Een projectteam van vijf mensen houdt de takenlijst bij in Excel en mailt elke week een nieuwe versie rond. Wat is het eerste teken dat een tool zou lonen?',
          options: [
            'Twee mensen hebben dezelfde versie verbeterd en niemand weet welke geldt',
            'De lijst is langer dan tien regels geworden en leest minder prettig',
            'De sponsor wil een mooier overzicht van de takenlijst voor de stuurgroep',
            'Een collega raadt een bekend merk aan en vindt de versie in Excel verouderd',
          ],
          answer: 'Twee mensen hebben dezelfde versie verbeterd en niemand weet welke geldt',
          why: 'Versiechaos en dubbel werk zijn de echte kosten van een spreadsheet. Lengte, uiterlijk en een merk zeggen niets over wat de tool oplevert.',
        },
      ],
      parts: [
        {
          id: 'pays',
          title: 'Wanneer een tool loont',
          teach: [
            'Stel: vijf mensen houden de takenlijst bij in Excel en mailen elke week een nieuwe versie rond. Twee van hen verbeteren dezelfde versie en niemand weet welke geldt. Nu begint een tool te lonen: een tool is het waard als hij meer oplevert dan hij kost.\n\nEen spreadsheet is genoeg zolang je een lijst bijhoudt met een of twee mensen. Het wordt lastig zodra taken van elkaar afhangen, veel mensen tegelijk bijwerken of je achteraf moet laten zien wie wat wanneer deed (een controleerbare geschiedenis).',
          ],
          why: [
            'Een spreadsheet is een los bestand: elke bewerking maakt een nieuwe versie. Met een of twee mensen is dat te overzien, maar met meer mensen of afhankelijke taken lopen de versies snel uiteen.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje op de koelkast. Met twee mensen werkt pen en papier prima. Met tien huisgenoten die tegelijk iets willen toevoegen, ontstaat ruzie over wat er al op staat, en dan loont een gedeelde app.',
          ],
          ask: ['r0'],
        },
        {
          id: 'families',
          title: 'Zeven toolfamilies',
          teach: [
            'Denk in toolfamilies (tool families): een soort tool per soort werk. Spreadsheet, bijvoorbeeld Excel: lijsten en berekeningen. Planningstool (scheduling tool), bijvoorbeeld Microsoft Project of Smartsheet: taken met afhankelijkheden en data. Takenbord (task board), bijvoorbeeld Planner of Trello: kaarten in kolommen voor wie wat doet.\n\nDe namen zijn voorbeelden, geen aanbeveling.',
            'Backlog: een geordende lijst van werk dat nog moet gebeuren, bijvoorbeeld in Jira of Azure DevOps Boards. Documentatie en kennis: SharePoint, Teams, Loop of Confluence voor besluiten en afspraken. Samenwerkingsbord (whiteboard): een digitaal bord voor sessies, bijvoorbeeld Miro of Mural. Rapportage: Power BI laat cijfers zien die uit andere systemen komen.',
          ],
          why: [
            'Elk soort werk heeft een andere vorm: een lijst rekent, een planning bewaakt afhankelijkheden, een bord toont wie wat doet. Een tool die voor één vorm is gebouwd, is voor de andere vormen onhandig.',
            'Een backlog moet geordend blijven, besluiten moeten terug te vinden zijn, een sessie vraagt ruimte om samen te tekenen en cijfers komen uit andere bronnen. Elke eis vraagt een andere bouw.',
          ],
          simpler: [
            'Denk aan een keukenla. Een mes snijdt, een garde klopt, een schaar knipt kruiden. Met één mes kun je alles proberen, maar elk soort werk gaat sneller met het gereedschap dat daarvoor gemaakt is. Toolfamilies zijn die laden.',
            'Denk aan een gereedschapswinkel met afdelingen voor verf, hout en elektra. Je zoekt niet eerst een merk maar eerst de afdeling bij je klus. De families zijn die afdelingen, en de merken staan op de planken.',
          ],
          pictures: [
            {
              id: 'pm.approach.toolfamilies.map',
              alt: 'Tabel met de zeven toolfamilies, het soort werk dat elke familie doet en voorbeeldtools erbij.',
            },
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'brands',
          title: 'Families en geen merken',
          teach: [
            'Waarom families en geen merken? Producten veranderen van naam, worden samengevoegd en verdwijnen; het werk dat ze doen blijft. Wie de familie kent, kan elke nieuwe tool in een minuut plaatsen: wat is zijn taak, wie voert in, wie leest mee?\n\nZo zie je ook bij een klant die iets heel anders gebruikt, snel wat het ding voor het project doet.',
            'Gereedschap dient alle fasen van de route. Een bord helpt in elke fase, een spreadsheet of Power BI laat in Measure de nulmeting zien, en een statistiekpakket heb je alleen nodig als het project Six Sigma-statistiek vraagt.',
          ],
          why: [
            'Een product is een verpakking, het werk is de inhoud. Verpakkingen wisselen door overnames en nieuwe namen, terwijl de vraag wie invult en wie meeleest dezelfde blijft.',
            'Elke fase vraagt een ander soort werk: vastleggen, meten, zoeken, testen, borgen. De tool volgt dat werk, niet andersom, dus dezelfde familie komt in meer dan één fase terug.',
          ],
          simpler: [
            'Denk aan een bezorgdienst. Het bedrijf kan van naam veranderen of worden overgenomen, maar je vraagt nog steeds wat er wordt gebracht, wie het aanneemt en wie het opent. Wie die vragen kent, plaatst elke nieuwe bezorger meteen.',
            'Denk aan een bouwplaats. Grondwerk, muren en dak zijn verschillende fasen, maar dezelfde waterpas en hamer komen in elke fase terug. De bouwvakker kiest gereedschap op soort werk, niet op fase.',
          ],
          ask: ['r3'],
        },
        {
          id: 'human',
          title: 'De mensenkant en de scherpe vraag',
          teach: [
            'Elke extra tool is een extra plek om bij te houden, en mensen vullen alleen in wat hen iets oplevert. Kies de kleinste set die het werk draagt.\n\nEen scherpe vraag voordat je een tool voorstelt: “Welke twee dingen gaan er beter door, en wie moet er elke week iets in zetten?” Kun je dat niet beantwoorden, dan is de spreadsheet nog genoeg.',
          ],
          why: [
            'Invullen kost tijd en levert de invuller zelf vaak niets op. Wat geen voordeel geeft, raakt achterop, en dan klopt de tool niet meer en vertrouwt niemand hem.',
          ],
          simpler: [
            'Denk aan een gezamenlijke lijst op de koelkast waar niemand iets van terugziet. Na een paar weken schrijft niemand er nog op. Een lijst die iedereen helpt, blijft bijgewerkt; een lijst die alleen controle dient, gaat dood.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Excel tegenover een bord',
          example: {
            kind: 'worked',
            text: 'Hetzelfde project met 20 taken en 5 mensen, op twee manieren.\n\nIn Excel: een lijst met 20 regels en een kolom voor de eigenaar. Elke week gaat een nieuwe versie per mail rond; iedereen besteedt 12 minuten aan lezen en bijwerken. Soms hebben twee mensen dezelfde versie verbeterd.\n\nIn een bord in de stijl van Planner: dezelfde 20 kaarten, de eigenaar staat zichtbaar op de kaart, een kaart met een datum geeft vanzelf een melding, en er is één bron. Wat verandert: eigenaren zijn zichtbaar, meldingen vervangen mails, en niemand twijfelt nog over de laatste versie.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Welke versie is dit? Is dit de laatste?”',
      recall: [
        {
          q: 'Je houdt de taken van je project bij in een spreadsheet. Een collega vindt dat je een echte projecttool nodig hebt. Wanneer is je spreadsheet nog genoeg?',
          options: [
            'Zolang taken los van elkaar staan en weinig mensen hem bijwerken',
            'Zolang het project binnen een jaar klaar is en binnen het budget blijft',
            'Zolang één persoon de cijfers in de lijst maandelijks controleert',
            'Zolang het team in hetzelfde gebouw zit en elkaar vaak spreekt',
          ],
          answer: 'Zolang taken los van elkaar staan en weinig mensen hem bijwerken',
          why: 'Een spreadsheet laat niet zien wat er opschuift als één taak uitloopt. En werken er veel mensen in, dan overschrijven ze elkaars werk. Dan is een tool de moeite waard. Hoe lang het project duurt of waar het team zit, verandert daar niets aan.',
        },
        {
          q: 'Je wilt vrijdag met acht mensen een sessie houden waarin ze tegelijk plakbriefjes plaatsen en tekenen. Welke toolfamilie past?',
          options: [
            'Een planningstool met afhankelijkheden, zoals Microsoft Project',
            'Een takenbord met kolommen en kaarten, zoals Planner',
            'Een backlog met geordende items, zoals Jira',
            'Een samenwerkingsbord, zoals Miro of Mural',
          ],
          answer: 'Een samenwerkingsbord, zoals Miro of Mural',
          why: 'Een samenwerkingsbord is een digitaal bord waarop meerdere mensen tegelijk schrijven, tekenen en plakken. De andere drie bewaken taken, afhankelijkheden en werk dat nog moet gebeuren.',
        },
        {
          q: 'In een team van 8 mensen besteedt ieder 25 minuten per week aan het bijwerken van een gemailde lijst. Met een takenbord kost het ieder 10 minuten. Hoeveel minuten per week bespaart het team?',
          options: [
            '15 minuten',
            '80 minuten',
            '120 minuten',
            '200 minuten',
          ],
          answer: '120 minuten',
          why: 'Eerst: 8 × 25 = 200 minuten. Met het bord: 8 × 10 = 80 minuten. Bespaard: 120 minuten per week.',
          hint: 'Reken de weektijd van het hele team vóór en na uit en vergelijk die.',
        },
        {
          q: 'Een collega wil de merken van projecttools leren: Planner, Trello, Jira. Jij kijkt liever naar de soort: is het een takenbord, een planning of een lijst? Waarom is dat handiger?',
          options: [
            'Een merk verandert of verdwijnt, maar het soort werk blijft',
            'Per soort verwacht een klant één merk als standaard',
            'Merken verschillen te veel om ze te kunnen vergelijken',
            'Een klant kiest toch het merk dat de adviseur hem noemt',
          ],
          answer: 'Een merk verandert of verdwijnt, maar het soort werk blijft',
          why: 'Komt er een nieuw merk, dan hoef je maar één ding te weten: waar is het voor? Een takenbord werkt overal ongeveer hetzelfde. Zo kun je bij een nieuwe klant snel meedoen, ook als je zijn tool nog nooit hebt gezien.',
        },
        {
          kind: 'match',
          q: 'Je zoekt voor je project een tool die past bij wat je wilt doen. Koppel elke soort tool aan waar je hem voor gebruikt.',
          pairs: [
            ['Spreadsheet', 'Bedragen uitrekenen en een eenvoudige lijst bijhouden'],
            ['Planningstool', 'Zien wat er opschuift als één taak later klaar is'],
            ['Takenbord', 'Zien wie waaraan werkt en wat er vastzit'],
            ['Backlog', 'Op volgorde zetten wat er later nog gemaakt moet worden'],
          ],
          why: 'Kies je de verkeerde soort, dan mis je precies wat je nodig hebt. Een takenbord rekent niet uit wat er opschuift, en een planning laat niet snel zien waar iemand vastzit. Daarom gebruiken grotere projecten er vaak twee naast elkaar.',
        },
        {
          kind: 'all',
          q: 'Je wilt een extra tool voorstellen aan je team. Welke twee dingen zoek je eerst uit? Kies alle juiste antwoorden.',
          options: [
            'Welke merken de klant het bekendst vindt',
            'Welke twee dingen er beter door gaan',
            'Welke tool de meeste functies heeft',
            'Wie er wekelijks iets in moet zetten',
            'Of een collega al eens met de tool heeft gewerkt',
          ],
          answers: ['Welke twee dingen er beter door gaan', 'Wie er wekelijks iets in moet zetten'],
          why: 'Een tool loont als hij iets oplevert en iemand hem bijhoudt. Het merk, het aantal functies en eerdere ervaring van een collega zeggen daar niets over.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De projectsponsor zegt: “We hebben een tool nodig voor dit project. Welk pakket is het beste?” Het team is zes mensen, het project duurt drie maanden en tot nu toe werken ze met een lijst.',
        ask: 'Wat zeg je?',
        model: '“Goede vraag. Ik wil eerst weten wat er nu misgaat met de lijst: versies, vergeten taken, of wie wat doet? Een bord met eigenaren en data lost dat vaak op, en dat is een kleine stap. Als daarna blijkt dat taken van elkaar afhangen, kijken we naar een planningstool. Zo betaalt u niet voor meer dan nodig.”',
        rubric: [
          'Vraagt eerst welk probleem de tool moet oplossen',
          'Stelt de kleinste stap voor',
          'Noemt een duidelijk moment om op te schalen',
        ],
        pushback: {
          lines: [
            '“Het bestuur vindt een bord te licht. We moeten professioneel overkomen.”',
            '“Straks moeten we toch overstappen, dan kunnen we beter meteen het grote pakket nemen.”',
          ],
          model: '“Professioneel zit in duidelijke eigenaren en data, niet in het pakket. Een groot pakket vraagt een maand inrichten en training, en daarna vullen mensen het niet in. Ik stel voor dat we nu klein beginnen en bij een vooraf afgesproken signaal opschalen. Dat is goedkoper en we leren wat we echt nodig hebben.”',
          rubric: [
            'Verplaatst professioneel van pakket naar werkwijze',
            'Noemt de verborgen kosten van een groot pakket',
            'Stelt een afgesproken opschaalsignaal voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer een tool loont en welke toolfamilies je onderscheidt.',
      terms: [
        {
          term: 'Toolfamilie',
          def: 'Een soort tool voor een soort werk, zoals planning, takenbord of rapportage, los van het merk.',
        },
        {
          term: 'Takenbord',
          def: 'Een bord met kaarten in kolommen waarop zichtbaar is wie welke taak heeft en hoe ver die is.',
        },
        {
          term: 'Planningstool',
          def: 'Software voor taken met afhankelijkheden en data, waarmee je een planning berekent en bewaakt.',
        },
        {
          term: 'Backlog',
          def: 'Een geordende lijst van werk dat nog gedaan moet worden, met het belangrijkste bovenaan.',
        },
        {
          term: 'Samenwerkingsbord',
          def: 'Een digitaal bord waarop meerdere mensen tegelijk schrijven, tekenen en plakken tijdens een sessie.',
        },
      ],
    },
    {
      id: 'pm.approach.board',
      gist: 'Richt een bord in naar het werk, en geef elke kaart een eigenaar, een datum en een klaar-criterium; bespreek in het overleg alleen wat achterloopt.',
      title: 'Een takenbord inrichten in het eerste uur',
      pre: [
        {
          q: 'Je richt in het eerste uur een takenbord in voor een team van vijf met 24 taken. Waarnaar maak je de kolommen?',
          options: [
            'Naar de teamleden, een kolom per persoon zodat ieder zijn eigen werk ziet',
            'Naar de maanden van het project, van start tot overdracht',
            'Naar de prioriteit van de taken, van hoog naar laag',
            'Naar het werk, zoals voorbereiden, uitvoeren en wachten op de klant',
          ],
          answer: 'Naar het werk, zoals voorbereiden, uitvoeren en wachten op de klant',
          why: 'Kolommen op werk tonen waar het vastzit, bijvoorbeeld in Wachten op klant. Kolommen op mensen verbergen overbelasting; maanden en prioriteit zeggen niets over de stroom van het werk.',
        },
      ],
      parts: [
        {
          id: 'buckets',
          model: { id: 'pm.approach.board.buckets', after: 0 },
          title: 'Buckets volgen het werk',
          teach: [
            'Stel: je team van vijf heeft 24 taken en je maakt een kolom per collega. Is er dan iemand twee weken weg, dan staat zijn werk in een kolom waar niemand naar kijkt. Beter is een bord in de stijl van Planner met kaarten (cards) in buckets, de kolommen. Een kaart is één stuk werk. Een bucket volgt het werk, niet de mensen: Voorbereiden, Uitvoeren, Wachten op klant.\n\nEen bucket als Wachten op klant laat zien waar het project vastzit.',
          ],
          why: [
            'Werk stroomt door fasen en mensen wisselen. Een kolom per fase toont waar werk ophoopt. Een kolom per persoon toont alleen wie er is, en verbergt wat blijft liggen als die persoon wegvalt.',
          ],
          simpler: [
            'Denk aan een postkamer met vakken per afdeling, niet per postbode. Is een postbode ziek, dan ligt de post nog steeds in het vak van de afdeling en pakt een ander hem op. Zo houdt een bucket per soort werk het werk zichtbaar.',
          ],
          ask: ['r0'],
        },
        {
          id: 'card',
          model: { id: 'pm.approach.board.card', after: 0 },
          title: 'Drie dingen op elke kaart',
          teach: [
            'Elke kaart heeft drie dingen. Een eigenaar (owner): één naam, geen groep. Een datum waarop het klaar moet zijn. En een klaar-criterium (done criterion): hoe zien we dat het af is? Bijvoorbeeld: “bedrading getest en handtekening van de elektricien”.\n\nTwee minuten per kaart, tijdens het inrichten.',
          ],
          why: [
            'Elk ontbrekend ding laat een gat. Zonder eigenaar denkt iedereen dat een ander het doet, zonder datum komt er geen signaal als het laat is, en zonder klaar-criterium ruziet het team over wat klaar betekent.',
          ],
          simpler: [
            'Denk aan een bestelbonnetje bij de bakker met een naam, een afhaaltijd en precies wat er besteld is. Zonder naam weet niemand van wie het is, zonder tijd weet niemand wanneer het klaar moet zijn, en zonder de exacte bestelling ontstaat discussie of het compleet is. Een kaart is dat bonnetje.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'labels',
          title: 'Labels en besluiten',
          teach: [
            'Een label is een gekleurde markering, bijvoorbeeld voor een werkstroom of een risico. Gebruik er drie tot vijf, niet vijftien. Te veel kleuren maken het bord onleesbaar en niemand filtert er nog op.\n\nBesluiten en afspraken horen niet op kaarten maar in de documentatietool ernaast, bijvoorbeeld een gedeelde pagina met een link vanuit het bord.',
          ],
          why: [
            'Een label werkt alleen als je het verschil in één blik ziet; bij vijftien kleuren lijken ze op elkaar. Een kaart verdwijnt als het werk af is, maar een besluit moet vindbaar blijven.',
          ],
          simpler: [
            'Denk aan markeerstiften. Met drie kleuren zie je meteen wat belangrijk is; met vijftien weet je het niet meer. En een afspraak schrijf je niet op een plakbriefje dat je weggooit als de klus klaar is, maar in een schrift.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meeting',
          title: 'Het overleg vanuit het bord',
          teach: [
            'Houd het wekelijkse overleg vanuit het bord. Voor het overleg werkt iedereen zijn eigen kaarten bij. In het overleg zet je het filter op achterstand (filter on overdue) aan: het toont alleen kaarten waarvan de datum voorbij is, of die vastzitten. Per kaart vraag je wat hem tegenhoudt, en besluiten leg je vast in de documentatietool.\n\nJe leest niet alle kaarten voor.',
            'De mensenkant. Een bord toont voor iedereen wie te laat is. Maak er geen schandpaal van: vraag bij een late kaart “wat houdt je tegen?” en niet “waarom ben je te laat?”.\n\nEen scherpe vraag voor het eerste uur: “Wat moet er op dit bord staan zodat we het overleg zonder een extra lijst kunnen doen?”',
          ],
          why: [
            'Alleen wat achterloopt vraagt een besluit. Wie alle kaarten voorleest, besteedt de meeste tijd aan werk dat gewoon loopt en houdt weinig tijd over voor wat vastzit.',
            'Wie publiek wordt aangewezen, gaat zich verdedigen en verbergt problemen. Een vraag naar wat het tegenhoudt, laat de ander meedenken in plaats van excuses maken.',
          ],
          simpler: [
            'Denk aan een controleur in een winkel die alleen langs de schappen loopt waar iets leeg is. Hij hoeft niet alles te tellen. Het filter op achterstand laat je alleen de lege schappen zien.',
            'Denk aan een buurman die vraagt of je hulp nodig hebt omdat je gras zo lang is, tegenover een buurman die vraagt waarom je het niet maait. Met de eerste praat je door, bij de tweede ga je je verdedigen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Eerste uur, eerste overleg',
          example: {
            kind: 'worked',
            text: 'Een team van 5 mensen bij een maakbedrijf heeft 24 taken voor het verplaatsen van een lijn. Je richt in een uur een bord in met drie buckets: Voorbereiden (8 kaarten), Uitvoeren (10) en Wachten op klant (6). Elke kaart krijgt een eigenaar, een datum en een klaar-criterium, bijvoorbeeld “bedrading getest en handtekening van de elektricien”.\n\nHet eerste weekoverleg: 24 kaarten van gemiddeld 2 minuten zijn 48 minuten. Met het filter op achterstand staan er 5 kaarten, waarvan 3 in Wachten op klant. Je bespreekt die 5 in 4 minuten per kaart: 20 minuten.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik heb dat al wel gedaan, ik heb het alleen niet in het bord gezet.”',
      recall: [
        {
          q: 'Op een takenbord heeft elk teamlid een eigen kolom met kaarten. Een collega is twee weken weg en er staan negen kaarten in zijn kolom. Wat zegt dat over de inrichting van het bord?',
          options: [
            'Het bord is goed ingericht, want je ziet bij wie een kaart ligt',
            'Er staan te veel labels op, waardoor niemand nog op kolom zoekt',
            'De kaarten missen een datum, dus niemand kreeg er een melding van',
            'De kolommen volgen mensen in plaats van werk, dus zijn werk valt uit beeld',
          ],
          answer: 'De kolommen volgen mensen in plaats van werk, dus zijn werk valt uit beeld',
          why: 'Met een kolom per persoon zie je niet welk soort werk vastloopt, en het werk van een afwezige collega blijft liggen. Maak kolommen per soort werk. Wie de eigenaar is, staat al op de kaart.',
        },
        {
          q: 'Een kaart op het bord heeft een eigenaar en een datum, maar het team ruziet over wanneer ze af is. Wat ontbreekt?',
          hint: 'Eigenaar en datum zeggen wie en wanneer. Waarover zegt de kaart nog niets?',
          options: [
            'Een label voor de werkstroom waartoe de kaart hoort',
            'Een klaar-criterium: hoe zien we dat het af is',
            'Een schatting in uren van de eigenaar',
            'Een tweede eigenaar die meekijkt',
          ],
          answer: 'Een klaar-criterium: hoe zien we dat het af is',
          why: 'Zonder klaar-criterium ontstaat discussie over wat klaar betekent. Een label of schatting helpt daar niet bij, en een kaart heeft één eigenaar.',
        },
        {
          q: 'Op je takenbord zijn zes kaarten te laat. Vijf daarvan staan in de kolom “Wachten op klant”. Wat doe je met die vijf?',
          options: [
            'Met de klant doornemen wat er mist, en per kaart een datum kiezen',
            'De klant vragen om een latere einddatum en de kaarten laten staan',
            'De sponsor melden dat de klant te laat is en intussen iets anders doen',
            'De datums van de kaarten twee weken opschuiven en dan weer kijken',
          ],
          answer: 'Met de klant doornemen wat er mist, en per kaart een datum kiezen',
          why: 'Alleen de klant kan deze vijf losmaken, en misschien weet hij niet eens dat jullie op hem wachten. In één gesprek hoor je wat er per kaart ontbreekt. Schuif je de datum op, dan weet je dat over twee weken nog steeds niet.',
          hint: 'Bedenk wat de naam van de kolom je vertelt over waar het werk stilvalt.',
        },
        {
          q: 'In het weekoverleg besluiten jullie dat de oplevering een week opschuift. Over een half jaar moet iemand nog kunnen terugvinden waarom. Waar leg je dat besluit vast?',
          options: [
            'Op een kaart in de kolom Klaar, zodat het hele team hem kan zien',
            'In de gedeelde documenten van het project, met een link op het bord',
            'In een opmerking onder de kaart van de oplevering',
            'In het verslag dat de projectleider na afloop van het overleg mailt',
          ],
          answer: 'In de gedeelde documenten van het project, met een link op het bord',
          why: 'Een kaart verdwijnt van het bord als het werk klaar is, en een mail heeft alleen wie hem kreeg. In de gedeelde documenten kan ook iemand die later komt het besluit vinden. Met een link op het bord weet het team waar het staat.',
        },
        {
          kind: 'match',
          q: 'Op een kaart van een takenbord horen drie dingen. Wat gaat er mis als er één ontbreekt?',
          pairs: [
            ['De naam van een eigenaar', 'Niemand pakt de taak op'],
            ['Een einddatum', 'Niemand merkt dat de taak te laat is'],
            ['Een zin die zegt wat er dan klaar is', 'Er komt discussie of de taak af is'],
          ],
          why: 'De eigenaar zorgt dat iemand het doet. De datum laat zien dat het te laat is. En met een klaar-criterium, een zin die zegt wat er af moet zijn, hoef je aan het eind niet te discussiëren.',
        },
        {
          kind: 'order',
          q: 'Je loopt elke week met je team het takenbord door. Zet de stappen van dat overleg in de goede volgorde.',
          items: ['Iedereen werkt zijn eigen kaarten bij', 'Je laat de kaarten zien die te laat zijn', 'Je vraagt per late kaart wat hem tegenhoudt', 'Je schrijft de besluiten op waar iedereen ze terugvindt'],
          why: 'Zijn de kaarten niet bijgewerkt, dan lijkt werk te laat dat al klaar is. Pas als je weet welke kaarten echt te laat zijn, heeft het zin om te vragen wat ze tegenhoudt. En uit dat antwoord volgt een besluit dat je kunt opschrijven.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. Na twee weken staat het bord vol met kaarten zonder eigenaar en datum. De teamleider zegt: “Het bord werkt niet, laten we terug naar Excel.”',
        ask: 'Wat doe je?',
        model: '“Ik snap de frustratie. Het bord is niet de oorzaak, de kaarten zijn niet af. Laten we een half uur nemen en elke kaart een eigenaar, een datum en een klaar-criterium geven, en wat niemand meer weet, schrappen. Daarna doen we het overleg een week vanuit het bord. Werkt het dan nog niet, dan praten we over Excel.”',
        rubric: [
          'Erkent de frustratie',
          'Wijst op de oorzaak: kaarten die niet af zijn',
          'Stelt een korte proef van een week voor',
        ],
        pushback: {
          lines: [
            '“Mijn mensen hebben geen tijd om kaarten bij te werken.”',
            '“In Excel zie ik tenminste alles in één oogopslag.”',
          ],
          model: '“Bijwerken kost vijf minuten voor het overleg, en het overleg wordt er twintig minuten korter van. Dat is een winst. En alles in één oogopslag kan op het bord ook, met een filter op achterstand. Ik laat het u vrijdag zien met uw eigen kaarten.”',
          rubric: [
            'Zet tijd tegenover winst',
            'Pakt het zorgpunt van overzicht serieus op',
            'Biedt een concrete demonstratie aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je in het eerste uur een takenbord inricht en hoe je het wekelijks overleg daaruit houdt.',
      terms: [
        {
          term: 'Bucket',
          def: 'Een kolom op het bord die een soort werk bundelt, zoals Voorbereiden of Wachten op klant.',
        },
        {
          term: 'Kaart',
          def: 'Eén stuk werk op het bord, met een eigenaar, een datum en een klaar-criterium.',
        },
        {
          term: 'Eigenaar',
          def: 'De ene persoon of partij die ergens verantwoordelijk voor is, zoals dat een kaart af komt.',
        },
        {
          term: 'Klaar-criterium',
          def: 'De zin die zegt hoe je kunt zien dat een kaart af is.',
        },
        {
          term: 'Label',
          def: 'Een merkje of etiket op iets. Op een bord: een gekleurde markering op een kaart, bijvoorbeeld voor een werkstroom of een risico.',
        },
        {
          term: 'Filter op achterstand',
          def: 'Een weergave die alleen kaarten toont waarvan de datum voorbij is of die vastzitten.',
        },
      ],
    },
    {
      id: 'pm.approach.toolchoice',
      gist: 'Kies de tool per project met vijf dingen in beeld: de regels van de klant eerst, en een keuzematrix om de keuze uitlegbaar te maken.',
      title: 'De tool kiezen voor dit project',
      pre: [
        {
          kind: 'best',
          q: 'Een klant staat geen externe tools toe voor projectdata, terwijl jouw team prettig werkt in Trello. Wat is de beste keuze?',
          options: [
            'Via de sponsor vragen of de regel voor dit project wordt opgeheven',
            'Trello gebruiken voor taken zonder klantdata en de rest in de tool van de klant',
            'De data anonimiseren en daarna in jouw eigen tool zetten',
            'De tool van de klant gebruiken en je werk daarin opzetten',
          ],
          answer: 'De tool van de klant gebruiken en je werk daarin opzetten',
          close: 'Trello gebruiken voor taken zonder klantdata en de rest in de tool van de klant',
          why: 'Regels over klantdata gaan voor gemak: gebruik de tool van de klant. Trello voor taken zonder klantdata is verdedigbaar en wint als de beveiligingsfunctionaris het goedkeurt, maar het maakt een tweede bron en een tweede plek om bij te houden.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Vijf dingen per project',
          teach: [
            'Een klus van twee weken en een lijnverhuizing van zes maanden vragen niet dezelfde tool. Je kiest een tool per project, niet per voorkeur. Kijk naar vijf dingen: omvang en duur, hoe het team over klant en adviesbureau is verdeeld, de regels van de klant, wat de klant al gebruikt, en of je één tool per doel wilt of één voor alles.\n\nKleine projecten wegen vooral gemak; grote projecten vooral afspraken en overzicht.',
          ],
          why: [
            'Elk van de vijf verandert wat de tool moet kunnen of mag. Omvang bepaalt hoeveel afspraken nodig zijn, de klant bepaalt wat is toegestaan en de teamverdeling bepaalt wie erbij moet kunnen.',
          ],
          simpler: [
            'Denk aan het kiezen van vervoer. Voor een rondje om de hoek pak je de fiets, voor een verhuizing een bus. Hoe ver, hoeveel spullen en welke regels gelden, bepaalt de keuze, niet wat je zelf het leukst vindt.',
          ],
          ask: ['r6'],
        },
        {
          id: 'rules',
          title: 'De regels van de klant eerst',
          teach: [
            'De regels van de klant komen eerst. Gasttoegang (guest access): mag een externe in het systeem van de klant, en met welke rechten? Klantdata (client data): waar mag die staan, en wie mag erbij? Veel klanten staan geen externe tools toe voor hun data.\n\nVraag dit vroeg aan hun IT of beveiliging. Een goede tool die niet mag, is waardeloos.',
          ],
          why: [
            'De klant is verantwoordelijk voor zijn data, niet jij. Daarom beslist hij wat mag, en een regel die je pas laat ontdekt, dwingt je halverwege je werk om te verhuizen.',
          ],
          simpler: [
            'Denk aan een logé die zijn eigen wasmachine meeneemt naar een huurhuis. Of die mag, bepaalt de verhuurder, niet de logé. Je vraagt het van tevoren, voor je de machine aansluit.',
          ],
          ask: ['r2'],
        },
        {
          id: 'oneper',
          title: 'Eén tool of meer',
          teach: [
            'Eén tool per doel past bij een planning, een bord en een documentatieplek elk op hun plaats; het is nauwkeurig maar levert meer plekken om bij te houden. Eén tool voor alles is makkelijk te vinden maar dient elk doel minder goed.\n\nEén regel helpt in beide gevallen: elk feit staat op precies één plek. Staat de datum van een mijlpaal in het bord én in de planning, dan loopt de ene vroeg of laat de andere achter.',
          ],
          why: [
            'Twee plekken voor hetzelfde feit worden niet op hetzelfde moment bijgewerkt. Ze lopen uiteen, en dan weet niemand meer welke van de twee klopt.',
          ],
          simpler: [
            'Denk aan twee agenda’s, een aan de muur en een op je telefoon. Zet je een afspraak in één van de twee, dan mis je hem op een dag in de andere. Beter is één agenda waar de rest naar verwijst.',
          ],
          ask: ['r1'],
        },
        {
          id: 'grid',
          model: { id: 'pm.approach.toolchoice.grid', after: 0 },
          title: 'Een keuzematrix',
          teach: [
            'Een keuzematrix (selection grid) maakt de keuze uitlegbaar: rijen met je eisen, zoals afhankelijkheden, externe gasten, dataregels en teamgrootte; kolommen met twee of drie opties. Vul in wat past en wat niet.\n\nHet gaat niet om een totaalscore maar om de vraag welke eis de keuze beslist. Zo kun je een sponsor of de IT van de klant laten zien waarom je kiest zoals je kiest.',
          ],
          why: [
            'Een totaalscore verbergt dat één eis alles kan beslissen: een tool die niet mag, scoort niet laag maar valt af. Laat je zien welke eis het was, dan kan de ander de keuze volgen en tegenspreken.',
          ],
          simpler: [
            'Denk aan het kiezen van een auto met een lijstje: zeven zitplaatsen, trekhaak, past in de garage. Een auto die niet in de garage past, valt af, hoe mooi de rest ook is. Je laat zien welke eis het beslist.',
          ],
          ask: ['r5'],
        },
        {
          id: 'bend',
          title: 'Wanneer de keuze buigt',
          teach: [
            'Uitzonderingen. De klant verbiedt externe tools: gebruik de hunne en zet je werk daarin op. De helft van het team leeft in een andere tool: volg de grotere helft, of bouw een brug met een wekelijkse export, nooit een verhuizing midden in het project.\n\nEen plan met veel afhankelijkheden draagt een bord niet: zet het plan in een planningstool en de dagelijkse taken op een bord.',
          ],
          why: [
            'Verhuizen midden in het project kost aandacht en laat gegevens achter, terwijl een brug of de grotere groep volgen weinig kost. En een bord toont geen afhankelijkheden, een planningstool wel.',
          ],
          simpler: [
            'Denk aan een gezin dat halverwege een reis van auto wisselt omdat de helft de andere wil. Dat kost tijd en spullen blijven liggen. Beter rijd je door, of je spreekt een plek af waar iedereen bijpraat.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'example',
          title: 'Drie projecten, drie keuzes',
          example: {
            kind: 'faded',
            text: 'Drie projecten.\n\nA. Twee weken: de etiketprinter van lijn 2 anders inrichten. Drie mensen van één afdeling.\nB. Zes maanden: een productielijn verplaatsen. Twintig mensen, drie leveranciers, staal met een levertijd van 14 weken waar veel van afhangt.\nC. Drie maanden: een IT-uitrol bij een netbeheerder, waar het team van de klant werkt in Jira en je als externe gast mee mag doen.',
            ask: 'Welke tool kies je per project, en welke eis beslist?',
            reveal: 'A: een spreadsheet of een eenvoudig bord; het is te klein voor meer en de enige eis is dat iedereen erbij kan. B: een planningstool voor de afhankelijkheden, vooral het staal, plus een bord voor de dagelijkse taken; de afhankelijkheden beslissen. C: de Jira van de klant als gast; dataregels en de bestaande werkwijze beslissen, en jouw eigen bord zou een tweede bron maken. Controleer bij C eerst je gasttoegang en rechten.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wij werken hier met onze eigen tool; die van jou mag niet.”',
      recall: [
        {
          kind: 'best',
          q: 'Je leidt een project met twintig mensen en drie leveranciers. Het staal heeft 14 weken levertijd en veel taken wachten daarop. Welke tools zijn hier de beste keuze?',
          options: [
            'Een takenbord voor het plan en de taken, want dat is voor het team het eenvoudigst',
            'Een spreadsheet, met kleuren voor eigenaren en voor taken die op elkaar wachten',
            'Een planningstool voor het plan en een takenbord voor het dagelijkse werk',
            'Een planningstool voor het hele project, ook voor het dagelijkse werk',
          ],
          answer: 'Een planningstool voor het plan en een takenbord voor het dagelijkse werk',
          close: 'Een planningstool voor het hele project, ook voor het dagelijkse werk',
          why: 'Een planningstool laat zien wat er opschuift als het staal later komt; een takenbord kan dat niet. Voor het dagelijkse werk van twintig mensen is een bord juist handiger. Eén planningstool voor het geheel is ook verdedigbaar, en wint als het team klein is en er al in werkt. Dan staat elk feit op één plek.',
        },
        {
          q: 'De datum van een mijlpaal staat in het bord én in de planning en de twee lopen uit elkaar. Welke regel had dit voorkomen?',
          options: [
            'Eén plek per datum of besluit; de rest verwijst ernaar',
            'Het hele project in één pakket houden, ook de documenten en het plan',
            'Twee mensen dezelfde datum laten invoeren en de afwijkingen vergelijken',
            'De planning leidend maken en het bord eens per maand met de hand bijwerken',
          ],
          answer: 'Eén plek per datum of besluit; de rest verwijst ernaar',
          why: 'Eén plek per feit voorkomt dat twee versies uit elkaar lopen; het andere systeem toont of exporteert. Alles in één tool dwingt het niet af en twee keer invoeren is juist dubbele invoer. Het bord met de hand bijwerken houdt twee plekken in stand, dus ze lopen weer uit elkaar.',
        },
        {
          q: 'Je start over een week bij een netbeheerder en wilt je tool voorbereiden. Welke vraag stel je als eerste aan hun IT of beveiliging?',
          options: [
            'Welke tool heeft de beste dashboards voor de sponsor?',
            'Mag een externe erin en mag klantdata daar staan?',
            'Welke tool is voor het hele project het goedkoopst?',
            'Welke tools gebruiken hun andere projecten al?',
          ],
          answer: 'Mag een externe erin en mag klantdata daar staan?',
          why: 'De regels van de klant komen eerst: wat niet mag, hoef je niet te vergelijken. Dashboards, prijs en wat andere projecten gebruiken komen daarna.',
        },
        {
          q: 'Je project is halverwege. Acht van de twaalf teamleden houden hun taken bij in de tool Jira, de andere vier op jouw takenbord. Je wilt één overzicht. Wat doe je?',
          options: [
            'De acht uit Jira deze week laten overstappen naar jouw takenbord',
            'De twee overzichten laten bestaan en ze wekelijks vergelijken',
            'De vier in Jira laten werken, of hun taken er wekelijks in overzetten',
            'Een derde tool kiezen waar de twee groepen naar overstappen',
          ],
          answer: 'De vier in Jira laten werken, of hun taken er wekelijks in overzetten',
          why: 'Halverwege kost overstappen veel tijd, dus laat zo weinig mogelijk mensen dat doen: vier in plaats van acht of twaalf. Is dat ook te veel, dan zet je hun taken elke week over. Met twee overzichten blijf je zoeken welk van de twee klopt.',
        },
        {
          kind: 'match',
          q: 'Drie projecten hebben elk een andere tool nodig. Welke tool past bij welk project?',
          pairs: [
            ['Een etiketprinter verplaatsen: twee weken, drie mensen', 'Een spreadsheet of een eenvoudig takenbord'],
            ['Een lijn verhuizen: zes maanden, en veel taken wachten op staal', 'Een planningstool plus een takenbord'],
            ['Software invoeren als externe bij een netbeheerder', 'De tool die de klant al gebruikt'],
          ],
          why: 'Bij klein werk telt gemak. Wachten veel taken op elkaar, dan heb je een planningstool nodig. En ben je te gast bij een klant, dan gelden zijn regels voor data en werk je in zijn tool, zoals Jira.',
        },
        {
          q: 'In een tabel met eisen vergeleek je vijf tools, en je koos tool B. De IT-afdeling van de klant vraagt: “Waarom niet A? Die hebben we al.” Wat is het beste antwoord?',
          hint: 'Bedenk waar IT iets tegenin moet kunnen brengen.',
          options: [
            '“Gasten van buiten kunnen in B meewerken, en in A niet.”',
            '“B kreeg in onze tabel 41 punten, en A kwam tot 36.”',
            '“We hebben er vijf vergeleken, en B kwam er het best uit.”',
            '“Ons team werkt al jaren met B, dus dan beginnen we sneller.”',
          ],
          answer: '“Gasten van buiten kunnen in B meewerken, en in A niet.”',
          why: 'Dit is de eis die de keuze besliste. IT kan er iets mee: misschien zijn er geen gasten, of kan A het intussen ook. Over 41 of 36 punten valt niet te praten, want die komen uit jouw tabel. Dat je team B kent is prettig voor jou, maar weegt voor de klant minder.',
        },
        {
          kind: 'all',
          q: 'Je kiest een tool voor een nieuw project. Welke drie dingen kijk je daarbij na? Kies alle juiste antwoorden.',
          options: [
            'Welke tool je zelf het mooist vindt',
            'Hoe groot en hoe lang het project is',
            'De regels van de klant over externe tools',
            'Welke tool de meeste functies heeft',
            'Wat de klant al gebruikt',
          ],
          answers: [
            'Hoe groot en hoe lang het project is',
            'De regels van de klant over externe tools',
            'Wat de klant al gebruikt',
          ],
          why: 'De keuze volgt het project en de klant: omvang en duur, hun regels en wat zij al gebruiken. Je eigen smaak of het aantal functies beslist niets.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het team van de klant werkt in Jira. Jouw collega-consultant stelt voor om voor de rapportage een eigen bord op te zetten, “want dat is overzichtelijker”.',
        ask: 'Wat zeg je?',
        model: '“Overzichtelijk is het zeker, maar dan hebben we twee bronnen en moet iemand elke week overtypen. Ik stel voor dat we een weergave in hun Jira inrichten die onze rapportage voedt. Dan blijft het werk op één plek en kunnen we toch het overzicht tonen dat jij wilt. Ik check eerst met hun beheerder wat ik als gast mag.”',
        rubric: [
          'Erkent de wens naar overzicht',
          'Benoemt het risico van twee bronnen',
          'Stelt een weergave in hun tool voor en checkt de rechten',
        ],
        pushback: {
          lines: [
            '“Hun Jira is rommelig. Ons eigen bord is veel overzichtelijker voor de stuurgroep.”',
            '“Als we alles in hun tool zetten, zijn we afhankelijk van hun beheerder.”',
          ],
          model: '“Dan maken we de weergave voor de stuurgroep netjes, zodat die in hun Jira klopt. En de afhankelijkheid van hun beheerder bestaat ook als wij een eigen bord hebben: het gaat om hun gegevens. Liever dat we hem nu leren kennen dan dat we over drie maanden een afwijkend getal moeten verdedigen.”',
          rubric: [
            'Neemt de wens naar overzicht serieus',
            'Wijst erop dat de afhankelijkheid er toch is',
            'Kiest voor een relatie met de beheerder',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de tool voor een project kiest en welke eis daarbij beslist.',
      terms: [
        {
          term: 'Één tool per doel',
          def: 'Een aparte tool voor planning, taken en documenten, in plaats van alles in één pakket.',
        },
        {
          term: 'Gasttoegang',
          def: 'Toegang van een externe tot het systeem van de klant, met beperkte rechten.',
        },
        {
          term: 'Klantdata',
          def: 'Gegevens van de klant waarvoor de klant bepaalt waar ze mogen staan en wie erbij mag.',
        },
        {
          term: 'Keuzematrix',
          def: 'Een tabel met eisen en opties waaraan je laat zien welke eis de keuze beslist.',
        },
      ],
    },
    {
      id: 'pm.approach.toolcost',
      gist: 'Een tool kost meer dan hij lijkt: toolwildgroei, dataverblijf, dubbele invoer en eigenaarschap na je vertrek horen in de afweging.',
      title: 'Wat een tool echt kost',
      pre: [
        {
          kind: 'best',
          q: 'Een klant zegt: “Neem gewoon je eigen Miro en Trello mee.” Dat zijn online tools om samen te schetsen en taken bij te houden. Wat is de beste eerste vraag?',
          options: [
            '“Wie beheert en betaalt de tools als ik straks weg ben?”',
            '“Welke teams gaan er straks in welke tool werken?”',
            '“Mogen uw gegevens volgens uw regels in die tools staan?”',
            '“Kunnen de tools gegevens ophalen uit uw eigen systemen?”',
          ],
          answer: '“Mogen uw gegevens volgens uw regels in die tools staan?”',
          close: '“Wie beheert en betaalt de tools als ik straks weg ben?”',
          why: 'Mag het niet, dan zijn de andere vragen overbodig, en staan er misschien al gegevens op een plek waar ze niet horen. Wie de tool straks beheert is de beste eerste vraag als de beveiliging al ja heeft gezegd.',
        },
      ],
      parts: [
        {
          id: 'sprawl',
          title: 'Toolwildgroei',
          teach: [
            'Stel: vier teams van een klant brengen elk hun eigen tool mee. Na een jaar zijn er vier borden en weet niemand welk het plan is. Dat heet toolwildgroei (tool sprawl). Elke tool is een plek waar mensen moeten leren, inloggen en bijhouden.\n\nVraag niet alleen wat de tool kan, maar wat hij doet met het totaal aan plekken waar werk staat.',
          ],
          why: [
            'Elke tool is een kleine belasting: een wachtwoord, een manier van werken, een plek om te zoeken. Die kosten tellen op per team, terwijl elke afzonderlijke tool er verstandig uitziet.',
          ],
          simpler: [
            'Denk aan een keuken met een apart apparaat voor elk ding: een eierkoker, een broodrooster, een sapcentrifuge. Elk is handig, maar samen vullen ze de kast en weet je niet meer waar het mes ligt. Elke tool erbij maakt de kast voller.',
          ],
          ask: ['r6'],
        },
        {
          id: 'residency',
          title: 'Waar klantdata staat',
          teach: [
            'Stel: je adviesbureau heeft een eigen bord dat prima werkt. Zet je daar klantdata in, dan kan dat tegen de regels van de klant ingaan. Dataverblijf (data residency) gaat over waar gegevens staan en wie er onder welke regels bij kan.\n\nJe geeft hier geen juridisch advies; je vraagt het aan de beveiligingsfunctionaris van de klant en schrijft het antwoord op. Bij een netbeheerder of fabriek met bedrijfsgevoelige gegevens is dit vaak de doorslag.',
          ],
          why: [
            'Waar gegevens staan, bepaalt welke regels gelden en wie erover gaat. De klant draagt de gevolgen van een lek, dus hij stelt de regels op, en geen eigenschap van de tool kan dat vervangen.',
          ],
          simpler: [
            'Denk aan een buur die je een huissleutel geeft om de planten water te geven. Je mag geen kopie in je bureaula leggen zonder het te vragen, want de eigenaar bepaalt waar de sleutel ligt. Bij klantdata is het hetzelfde: de klant bepaalt waar die staat.',
          ],
          ask: ['r5'],
        },
        {
          id: 'integration',
          title: 'Koppelingen en dubbele invoer',
          teach: [
            'Stel: vier teamleiders typen elk 3 uur per maand hun cijfers over in het maandrapport. Dat is dubbele invoer: het kost uren en geeft fouten, en elke koppeling tussen tools kan stuk. Drie korte vragen brengen orde: welk systeem is het systeem van vastlegging (waar de waarheid staat), wie voedt het, en wat is het afsluitmoment waarop de cijfers vastliggen?\n\nKan niemand die drie beantwoorden, dan bouw je geen tool maar een discussie.',
          ],
          why: [
            'Zonder één bron van waarheid bestaat elk getal in meer versies. Wie overtypt, maakt een nieuwe kopie die kan afwijken, dus de fouten en de uren groeien met het aantal plekken.',
          ],
          simpler: [
            'Denk aan drie mensen die elk hun eigen ledenlijst van een club bijhouden. Wie het adres van een nieuw lid in één lijst zet, vergeet de andere twee. De ledenadministratie is het systeem van vastlegging: daar klopt het.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ownership',
          title: 'Na je vertrek en adoptie',
          teach: [
            'Stel: je bouwt een bord dat het team goed gebruikt. Op de dag dat jij vertrekt, vraagt niemand wie het bijhoudt. Eigenaarschap na vertrek (ownership after you leave): wie beheert en betaalt de tool als jij weg bent? Zonder antwoord blijft een lege plek achter.',
            'Adoptie (adoption) is een verandering op zich: mensen moeten de tool willen en kunnen gebruiken, en dat gaat niet vanzelf. Een tool zonder adoptie is een kostenpost.',
          ],
          why: [
            'Een tool leeft van iemand die hem bijwerkt, beheert en betaalt. Dat was jij, en gaat jij weg zonder overdracht, dan stopt het bijwerken en vertrouwt niemand hem meer.',
            'Een tool die niemand gebruikt, kost nog steeds beheer en tijd. De baat komt pas als mensen hem in hun dagelijks werk gaan gebruiken, en daar is aandacht voor nodig.',
          ],
          simpler: [
            'Denk aan een moestuin die je voor de buren hebt aangelegd. Zonder afspraak wie water geeft, staat hij na jouw vakantie vol onkruid. De tuin was prima; er ontbrak een tuinman.',
            'Denk aan een fitnessabonnement. Het kost elke maand geld, ook als je er nooit heen gaat. Pas als je er echt naartoe gaat, levert het iets op. Een tool zonder adoptie is zo’n abonnement.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ai',
          title: 'AI-assistenten in projecttools',
          teach: [
            'Eén regel over AI-assistenten in projecttools. Ze kunnen nuttig zijn voor samenvattingen en eerste concepten, maar ze vatten samen wat in de tool staat. Datakwaliteit en vertrouwelijkheidsregels blijven beslissend: staan er verouderde kaarten in, dan is de samenvatting ook verouderd.\n\nZie ze als hulp bij het schrijven, niet als bron van waarheid, en vraag de klant of hun regels het gebruik toestaan.',
          ],
          why: [
            'Een samenvatting kent alleen wat in de tool staat. Is de invoer verouderd of onvolledig, dan wordt de uitvoer vlot geschreven maar fout, en dat valt minder op dan een rommelige lijst.',
          ],
          simpler: [
            'Denk aan een secretaresse die je aantekeningen netjes uitwerkt. Staat er een fout in je aantekeningen, dan staat die er nu in een mooie zin. Je moet nog steeds controleren wat je terugkrijgt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Een klant met vier tools',
          example: {
            kind: 'faded',
            text: 'Een klant, een maakbedrijf, zegt: “Neem gewoon je eigen Miro en Trello mee, dan werken we daarin.” Vier teams werken elk in een eigen tool. De vier teamleiders typen elk 3 uur per maand hun cijfers over in het maandrapport. De klant heeft een beveiligingsfunctionaris, maar die is nog niet gesproken.',
            ask: 'Wat weeg je, en wat stel je voor?',
            reveal: 'Je weegt: mag klantdata in die tools (vraag de beveiligingsfunctionaris), wie voedt welk systeem en wat is het systeem van vastlegging, en wie het beheert en betaalt na jouw vertrek. Het overtypen kost 4 × 3 × 12 = 144 uur per jaar, een teken van wildgroei. Stel voor: eerst één gesprek met de beveiligingsfunctionaris, daarna één tool als bron met koppeling of export naar het maandrapport, en een benoemde beheerder bij de klant. Spreek af dat jouw Miro alleen voor sessies zonder klantdata wordt gebruikt.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Iedereen heeft zijn eigen sheet, daar werk ik wel mee.”',
      recall: [
        {
          lintOk: 'Het rapport rondsturen is een echte taak die iemand krijgt; de les noemt die niet omdat ze niets controleert.',
          q: 'Tot nu toe typten vier teamleiders hun cijfers over in het maandrapport. Voortaan gaat dat automatisch. De bron en de sluitdatum per maand zijn al afgesproken. Wie moet je nog aanwijzen?',
          options: [
            'Iemand van IT die bepaalt wat de cijfers betekenen',
            'Iemand die de cijfers in het rapport zelf mag aanpassen',
            'Iemand die het rapport maandelijks rondstuurt aan de lezers',
            'Iemand die maandelijks nagaat of de cijfers zijn aangekomen',
          ],
          answer: 'Iemand die maandelijks nagaat of de cijfers zijn aangekomen',
          why: 'Wie overtypt, ziet vanzelf dat er een cijfer ontbreekt. Een koppeling die stukgaat, zwijgt, en dan staan er oude cijfers in het rapport. Aanpassen in het rapport lijkt handig, maar dan heb je weer twee waarheden. Een fout verbeter je in de bron.',
          hint: 'Bedenk wat je bij het overtypen vanzelf in de gaten hield.',
        },
        {
          q: 'Drie mensen bij een klant noemen elk een ander systeem waar het projectbudget in zou staan. Je wilt weten welk systeem telt. Wat vraag je?',
          options: [
            'Wie kocht de tool, wie gebruikt hem het meest en wat kost hij per gebruiker?',
            'Waar komt het cijfer vandaan, wie voert het in en tot wanneer kan dat?',
            'Welke systemen zijn gekoppeld, wat gaat er doorheen en wie beheert de logins?',
            'Welk systeem is het snelst, welk het goedkoopst en welk gebruikt men het meest?',
          ],
          answer: 'Waar komt het cijfer vandaan, wie voert het in en tot wanneer kan dat?',
          why: 'Het systeem dat telt, is dat waar het cijfer wordt ingevoerd, door iemand die daarvoor verantwoordelijk is, tot een vast afsluitmoment. De andere systemen tonen vaak een kopie. Prijs, koppelingen en gebruik zijn nuttig om te weten, maar beslissen dit niet.',
        },
        {
          q: 'Bij een klant zette je een takenbord op. Het team werkte er graag mee en het abonnement loopt nog. Drie maanden na je vertrek is het werk hetzelfde, maar zijn alle kaarten oud. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'Niemand kreeg de taak om het bord bij te houden',
            'Het team kreeg te weinig training om het bord te gebruiken',
            'Het bord had te weinig functies voor het dagelijkse werk',
            'Het werk veranderde, en het bord paste er niet meer bij',
          ],
          answer: 'Niemand kreeg de taak om het bord bij te houden',
          why: 'Een bord heeft iemand nodig die het bijhoudt. Dat het team er graag mee werkte, regelt dat niet: ieder dacht dat een ander het deed. Vaak past een bord niet meer omdat het werk veranderde, maar hier bleef het werk hetzelfde. Spreek dus voor je vertrek af wie het bord beheert, en ook wie het betaalt.',
        },
        {
          q: 'Een teamlid stelt voor een AI-assistent in het projectbord de wekelijkse status te laten samenvatten. Veel kaarten zijn maanden niet bijgewerkt. Wat is het verstandigste gebruik?',
          options: [
            'Een eerste versie laten schrijven en die zelf nalopen',
            'De samenvatting delen en erbij zetten dat AI haar schreef',
            'De samenvatting vaker laten maken, zodat ze actueel blijft',
            'De oude kaarten laten overslaan in de samenvatting',
          ],
          answer: 'Een eerste versie laten schrijven en die zelf nalopen',
          why: 'De assistent vat samen wat op de kaarten staat, en dat klopt deels niet meer. Vaker samenvatten maakt oude kaarten niet nieuw, en een waarschuwing erbij ook niet. Sla je ze over, dan mis je misschien juist het werk dat vastzit. Jij moet het dus nalopen.',
        },
        {
          kind: 'match',
          q: 'Een klant laat elk team zijn eigen projecttools kiezen. Jij legt uit wat daar op den duur mis kan gaan. Koppel elk begrip dat je gebruikt aan wat het betekent.',
          pairs: [
            ['Toolwildgroei', 'Er zijn te veel plannen en niemand weet welk plan geldt'],
            ['Dataverblijf', 'Waar gegevens zijn opgeslagen en wie er volgens de regels bij mag'],
            ['Systeem van vastlegging', 'De plek waar het officiële cijfer staat'],
            ['Eigenaarschap na vertrek', 'Wie de tool beheert en betaalt als de adviseur weg is'],
          ],
          why: 'Bij toolwildgroei zoekt iedereen naar het juiste plan. Weet niemand waar gegevens staan, dan kunnen ze uitlekken. Zonder systeem van vastlegging blijf je ruziën over cijfers. En zonder eigenaar stopt een tool zodra de adviseur vertrekt.',
        },
        {
          q: 'Je adviesbureau wil klantdata in het eigen bord zetten dat prima werkt. Wie beslist of dat mag?',
          options: [
            'Jijzelf, want het is jouw tool en jij bent verantwoordelijk voor het werk',
            'De beveiligingsfunctionaris van de klant, en jij schrijft het antwoord op',
            'De sponsor, op basis van wat de tool kan',
            'Het team, door te stemmen welke tool het prettigst werkt',
          ],
          answer: 'De beveiligingsfunctionaris van de klant, en jij schrijft het antwoord op',
          why: 'Het zijn gegevens van de klant, dus hij bepaalt waar ze mogen staan. Heb je zijn antwoord op papier, dan is er later geen discussie. Dat je bord prettig werkt, zegt niets over of het veilig genoeg is.',
        },
        {
          kind: 'all',
          q: 'Bij een klant staan de projecten in steeds meer verschillende programma’s: toolwildgroei. Aan welke twee dingen herken je dat? Kies alle juiste antwoorden.',
          options: [
            'Een team vervangt zijn oude tool door een nieuwe en sluit de oude af',
            'Na een jaar vier borden en niemand weet welk het plan is',
            'Teams brengen hun eigen tool mee',
            'De klant heeft één standaardtool die oud en traag is',
          ],
          answers: [
            'Na een jaar vier borden en niemand weet welk het plan is',
            'Teams brengen hun eigen tool mee',
          ],
          why: 'Wildgroei ontstaat als elk team zijn eigen tool meebrengt en er meer borden komen dan iemand overziet. Een tool vervangen of één oude standaardtool hebben voegt geen plekken toe om bij te houden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De sponsor wil dat je een nieuwe tool introduceert “omdat dat modern is”. Het team heeft al drie tools. Niemand kan zeggen welke het plan bevat.',
        ask: 'Wat zeg je?',
        model: '“Ik begrijp dat u wilt moderniseren. Voordat we iets toevoegen, wil ik weten welke van de drie nu het plan bevat, wie het voedt en wanneer de cijfers vastliggen. Als we dat hebben, kijk ik of we er één kunnen schrappen in plaats van er een bij te zetten. Dat levert u winst op en minder gedoe voor het team.”',
        rubric: [
          'Erkent de wens te moderniseren',
          'Stelt de drie vragen over vastlegging, voeding en afsluiting',
          'Stelt voor te schrappen in plaats van toe te voegen',
        ],
        pushback: {
          lines: [
            '“Een nieuwe tool is een signaal naar het bestuur dat we iets doen.”',
            '“Dat opruimen kost alleen tijd; ik wil resultaat zien.”',
          ],
          model: '“Het signaal kan ook zijn dat u het landschap opruimt en de rapportage in een week betrouwbaar maakt. Dat is een resultaat dat het bestuur ziet: één cijfer waar iedereen achter staat. Ik laat u over twee weken zien hoeveel uren het team nu aan overtypen kwijt is en hoeveel dat scheelt.”',
          rubric: [
            'Biedt een ander signaal aan de sponsor',
            'Verbindt opruimen aan een resultaat voor het bestuur',
            'Belooft een meetbaar tussenresultaat',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke kosten van een tool je als senior meeweegt, naast wat hij kan.',
      terms: [
        {
          term: 'Toolwildgroei',
          def: 'Het verschijnsel dat elk team eigen tools meebrengt, tot niemand meer weet welke het plan bevat.',
        },
        {
          term: 'Dataverblijf',
          def: 'Waar gegevens staan en wie er onder welke regels bij kan, zoals de klant dat voorschrijft.',
        },
        {
          term: 'Eigenaarschap na vertrek',
          def: 'Wie een tool beheert en betaalt als de consultant weg is.',
        },
        {
          term: 'Adoptie',
          def: 'Dat mensen de nieuwe werkwijze echt gebruiken, ook als niemand kijkt.',
        },
      ],
    },
    {
      id: 'pm.approach.systems',
      gist: 'In een groot bedrijf heeft elk systeem één taak; bij tegenspraak heeft het systeem van vastlegging het laatste woord.',
      title: 'De systemen van een grote klant',
      pre: [
        {
          q: 'Je wilt weten hoeveel uren er tot nu toe op jouw project zijn geboekt. In welk soort systeem van de klant kijk je?',
          options: [
            'Het ITSM-systeem, waar incidenten en wijzigingen staan',
            'Het PLM-systeem, waar tekeningen en onderdelen worden beheerd',
            'Het ERP-systeem, waar uren en kosten per projectnummer staan',
            'Het PPM-systeem, waar projecten en capaciteit worden getoond',
          ],
          answer: 'Het ERP-systeem, waar uren en kosten per projectnummer staan',
          why: 'Geboekte uren en kosten horen thuis in het ERP, onder een projectnummer. ITSM, PLM en PPM bewaren andere feiten: wijzigingen, tekeningen en de portfoliolijst.',
        },
      ],
      parts: [
        {
          id: 'jobs',
          title: 'Eén systeem, één taak',
          teach: [
            'Een sponsor vraagt wat je project tot nu toe kost. Dat staat niet in je bord. Een grote klant heeft veel systemen, en elk heeft één taak. ERP (enterprise resource planning): geld, uren en materiaal, per projectnummer. Planning voor grote projecten: grote planningen met veel afhankelijkheden. PPM (project and portfolio management): welke projecten er zijn, wat ze vragen en wie er capaciteit voor heeft.\n\nHet zijn families, zoals bij je eigen tools: leer de taak, niet de merknaam.',
            'PLM (product lifecycle management): productgegevens zoals tekeningen, onderdelen en technische wijzigingen. ITSM (IT service management): incidenten, wijzigingen en verzoeken in de IT, zoals een storing of een geplande aanpassing. Rapportage: tools als Power BI die cijfers uit andere systemen tonen.',
          ],
          why: [
            'Een systeem is gebouwd rond één soort gegeven en één groep gebruikers. De controller wil geld strak bewaken, de ontwerper wil versies van tekeningen. Eén systeem voor alles zou voor niemand goed passen.',
            'Productgegevens veranderen met versies, IT-werk loopt via aanvragen en toestemmingen, en een rapport haalt alleen op. Elke soort gegeven vraagt eigen regels, dus krijgt hij een eigen systeem.',
          ],
          simpler: [
            'Denk aan een ziekenhuis met een balie voor de kassa, een apotheek voor medicijnen en een archief voor dossiers. Je vraagt de apotheek niet wat een behandeling kost. Elk loket doet één ding.',
            'Denk aan een stad met een gemeentehuis, een bibliotheek en een brandweerkazerne. Je weet bij welk gebouw je moet zijn voor je vraag. Zo weet je bij een klant welk systeem je vraag beantwoordt.',
          ],
          pictures: [
            {
              id: 'pm.approach.systems.map',
              alt: 'Tabel met de systemen van een grote klant en de taak van elk: ERP, planning, PPM, PLM, ITSM en rapportage.',
            },
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'record',
          title: 'Het systeem van vastlegging',
          teach: [
            'Stel: je bord zegt dat de uren op budget zijn, het ERP zegt van niet. Wie heeft gelijk? Een systeem van vastlegging (system of record) is het systeem waarin een officieel feit staat en dat telt als de bronnen elkaar tegenspreken. Uren staan officieel in het ERP, een wijziging in de ITSM, een tekening in het PLM.',
            'Je eigen bord is handig voor het dagelijkse werk, maar het is zelden de plek waar een controller of auditor kijkt. Vraag dus altijd: “In welk systeem staat dit getal officieel?”\n\nIn Measure zijn klantsystemen je databron: de nulmeting komt uit het systeem van vastlegging, niet uit je bord.',
          ],
          why: [
            'Een organisatie moet één antwoord hebben op de vraag wat een feit is, anders kiest elke afdeling haar eigen waarheid. Het systeem van vastlegging is dat antwoord, vooraf aangewezen.',
            'Een controller kijkt naar wat gecontroleerd en bewaard kan worden. Een bord is een werktool die iedereen in het team kan aanpassen, zonder de controles die officiële cijfers nodig hebben, dus het telt niet als bewijs.',
          ],
          simpler: [
            'Denk aan een geboorteakte. Je vertelt thuis dat je op een bepaalde dag bent geboren, maar bij de gemeente telt alleen wat in het register staat. Het register beslist als er twijfel is.',
            'Denk aan je eigen notitieboekje met uitgaven naast het bankafschrift. Het boekje is handig onderweg, maar bij een discussie met de belastingdienst laat je het afschrift zien.',
          ],
          ask: ['r0'],
        },
        {
          id: 'codes',
          title: 'Projectnummer en WBS-code',
          teach: [
            'Eén project heeft meerdere sleutels. Het projectnummer of de WBS-code (project or WBS code) koppelt uren en kosten in het ERP aan jouw project. De WBS is de opdeling van het werk in kleine stukken (work breakdown structure).\n\nBoekt iemand uren op de verkeerde code, dan ziet jouw project er goedkoper uit dan het is en komt de rekening elders terecht. Vraag in de eerste week naar je codes en geef ze door aan het team.',
          ],
          why: [
            'Het ERP telt per code. Een uur dat op een andere code wordt geboekt, verdwijnt uit jouw som en verschijnt in een andere, zonder dat iemand het ziet.',
          ],
          simpler: [
            'Denk aan een restaurant waar twee gezelschappen eten. Zet de ober een gerecht op de verkeerde bon, dan lijkt de ene rekening goedkoper en betaalt de ander te veel. De code is het tafelnummer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'names',
          title: 'Wie gebruikt wat, en bron',
          teach: [
            'In de sector tref je vaak Primavera P6 voor grote planningen, Clarity voor PPM en Polarion voor eisen en traceerbaarheid. Dat is wat gebruikelijk is, niet wat elke klant heeft.',
            'Welke bedrijven gebruiken wat? Alleen waar een bron het toont. Volgens een Siemens-casus gebruikt ASML Teamcenter voor lifecycle management en NX voor ontwerp. Volgens SAP bereidde Enexis zich in 2020 voor op SAP S/4HANA; volgens Enexis zelf is ServiceNow het platform voor medewerkersworkflows; volgens Mendix bouwde Enexis meer dan honderd apps in Mendix, waaronder een projectmanagementapp gekoppeld aan SAP.\n\nBronnen van leveranciers zijn reclame: lees ze als aanwijzing, niet als bewijs.',
          ],
          why: [
            'Een sector gebruikt vaak dezelfde pakketten omdat ze op dezelfde eisen zijn gebouwd. Een bepaalde klant kan toch anders hebben gekozen, dus een gebruikelijk pakket is een vraag, geen aanname.',
            'Een leverancier schrijft om te verkopen en laat dus weg wat tegenvalt. Zo’n bron zegt wat mogelijk is, niet wat bij die klant dagelijks werkt.',
          ],
          simpler: [
            'Denk aan fietsen in Nederland: de meeste mensen hebben er een, maar je weet niet of de buurman er een heeft. Je vraagt het hem in plaats van het aan te nemen.',
            'Denk aan een folder van een autodealer. Hij vertelt waarom zijn auto’s goed zijn en zwijgt over wat tegenvalt. Je gebruikt hem als aanwijzing en vraagt de eigenaar hoe de auto echt rijdt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Eén project in vier systemen',
          example: {
            kind: 'worked',
            text: 'Een project bij een netbeheerder: “snellere werkvoorbereiding voor laagspanningsaansluitingen”. Je ziet het in vier systemen.\n\nIn het ERP staat het onder een projectnummer, met geplande en geboekte uren. In het PPM-systeem is het één regel in de portfoliolijst, met status oranje en een sponsor. In het ITSM staat een wijzigingsverzoek voor de nieuwe checklist in het planningssysteem, gepland voor over drie weken. Op het takenbord van het team staan de 24 taken.\n\nVier systemen, vier antwoorden op vier vragen: wat kost het, hoe staat het in het portfolio, wanneer verandert er iets in de productie, en wie doet vandaag wat.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat staat in het systeem.” “In welk systeem dan?”',
      recall: [
        {
          q: 'Op jouw takenbord staan andere uren dan in de administratie van de klant. De controller zegt: “Dan geldt het systeem van vastlegging.” Welk systeem bedoelt hij?',
          options: [
            'Het systeem waarvan is afgesproken dat het officieel telt',
            'Het systeem dat het team op een dag het meest gebruikt',
            'Het systeem dat de consultant zelf heeft meegenomen',
            'Het systeem waarin de nieuwste gegevens van deze week staan',
          ],
          answer: 'Het systeem waarvan is afgesproken dat het officieel telt',
          why: 'Als twee systemen iets anders zeggen, moet er één het laatste woord hebben, anders blijf je discussiëren. Dat spreek je af. Een bord kan nieuwer zijn of vaker open staan, maar daarop kan ook iemand zich hebben vergist zonder dat iemand het controleert.',
        },
        {
          q: 'In een pomp komt voortaan een ander type onderdeel. De tekening en de onderdelenlijst moeten blijven kloppen met wat er echt in zit. In welk systeem van de klant wordt dat officieel vastgelegd?',
          options: ['ERP: geld, uren en bestellingen', 'PLM: technische gegevens van producten', 'ITSM: storingen en wijzigingen in de IT', 'PPM: overzicht van de projecten'],
          answer: 'PLM: technische gegevens van producten',
          why: 'Een monteur moet later weten welk onderdeel erin zit. Daarom staan tekeningen, onderdelen en wijzigingen bij elkaar in het PLM. In het ITSM staan ook wijzigingen, maar die gaan over computers en software. Het ERP weet wat het onderdeel kost.',
        },
        {
          q: 'Een collega werkt een dag aan jouw project. Hij boekt zijn uren per ongeluk op de code van een ander project, en niemand merkt het. Wat is het gevolg?',
          options: [
            'Jouw project lijkt goedkoper dan het is, en het andere project duurder',
            'De uren vallen buiten de projecten tot de controller ze terugzet',
            'De sponsor krijgt een melding en de uren worden vanzelf verplaatst',
            'Voor jouw project verandert er niets: de maandafsluiting herstelt het',
          ],
          answer: 'Jouw project lijkt goedkoper dan het is, en het andere project duurder',
          why: 'De code bepaalt bij welk project de kosten komen. Het systeem ziet niet dat het de verkeerde code is. Jij denkt dan dat je nog geld over hebt, terwijl het al is uitgegeven. Kijk daarom af en toe wie er op jouw project boekt.',
        },
        {
          q: 'Een softwareleverancier schrijft op zijn website dat jouw klant zijn systeem gebruikt en er heel blij mee is. Waarom vraag je dat toch na bij de klant?',
          options: [
            'Leveranciers mogen de naam van een klant niet noemen',
            'Een ervaring van een klant zegt niets over het systeem',
            'Nieuws over een klant geldt pas als zijn projectbureau het bevestigt',
            'De leverancier heeft er belang bij: zijn verhaal is reclame',
          ],
          answer: 'De leverancier heeft er belang bij: zijn verhaal is reclame',
          why: 'De leverancier wil verkopen, dus hij vertelt het mooiste verhaal. Dat kan kloppen en is een goede aanwijzing, maar geen bewijs. De klant zelf weet hoe het echt zit.',
        },
        {
          kind: 'all',
          q: 'De financiële afdeling van je klant werkt met een ERP-systeem. Je mag erin meekijken. Welke twee gegevens over je project vind je daar? Kies alle juiste antwoorden.',
          options: [
            'De nieuwste tekening van een onderdeel',
            'De uren die mensen op het project hebben geboekt',
            'De aanvraag om iets in de IT te veranderen',
            'Hoe het project ervoor staat naast andere projecten',
            'De kosten die tot nu toe zijn gemaakt',
          ],
          answers: [
            'De uren die mensen op het project hebben geboekt',
            'De kosten die tot nu toe zijn gemaakt',
          ],
          why: 'In een ERP houdt een bedrijf zijn geld, uren en materiaal bij. Zo kun je zien of je project duurder wordt dan gepland. Tekeningen, wijzigingen in de IT en het overzicht van projecten staan meestal in andere systemen, elk met een eigen beheerder.',
        },
        {
          kind: 'match',
          q: 'Een grote organisatie gebruikt vier systemen rond haar projecten. Welke vraag beantwoordt elk systeem?',
          pairs: [
            ['ERP, de administratie van geld en uren', 'Wat heeft dit project gekost?'],
            ['PPM, het overzicht van de projecten', 'Hoe staat dit project ervoor naast de andere?'],
            ['ITSM, het beheer van de IT', 'Wanneer verandert er iets aan een werkend systeem?'],
            ['Het takenbord van het team', 'Wie doet vandaag wat?'],
          ],
          why: 'Zoek je in het verkeerde systeem, dan krijg je geen of een half antwoord. Het takenbord weet wie er vandaag aan het werk is, maar niet wat dat kost. De administratie kent de kosten, maar laat niet zien of dit project achterloopt op de andere.',
        },
      ],
      situation: {
        scene: 'Je begint bij een grote netbeheerder. Je vraagt de IT-medewerker om “toegang tot alle systemen”. Hij antwoordt: “Welke dan? We hebben er tientallen.”',
        ask: 'Wat antwoord je?',
        model: '“Ik zoek er een paar, per taak. Leestoegang tot het ERP om geboekte uren te zien, tot het portfoliosysteem waar mijn project staat, en lid zijn van het takenbord van het team. Met welke projectnummers werk ik? Dat helpt me de rest niet nodig te hebben.”',
        rubric: [
          'Vraagt per taak in plaats van alles',
          'Noemt de families die hij echt nodig heeft',
          'Vraagt naar de projectnummers',
        ],
        pushback: {
          lines: [
            '“Voor leestoegang tot het ERP moet je een formulier invullen en je manager moet tekenen.”',
            '“Dat duurt een week, en dan moet je nog het gesprek met de beveiliging.”',
          ],
          model: '“Dan start ik het formulier vandaag, zodat het in de week loopt. Intussen vraag ik een collega van het PMO om me de geboekte uren als export te mailen, zodat ik niet hoef te wachten. Zou jij het gesprek met de beveiliging willen inplannen terwijl het formulier loopt?”',
          rubric: [
            'Accepteert het proces zonder te klagen',
            'Zoekt een tijdelijke weg om verder te kunnen',
            'Vraagt hulp op een concreet punt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke soorten systemen een grote klant heeft en wat een systeem van vastlegging is.',
      terms: [
        {
          term: 'Systeem van vastlegging',
          def: 'Het systeem waarin een officieel feit staat en dat telt als bronnen elkaar tegenspreken.',
        },
        {
          term: 'ERP',
          def: 'Enterprise resource planning: het systeem voor geld, uren en materiaal, per projectnummer.',
        },
        {
          term: 'PPM',
          def: 'Project- en portfoliomanagement: het systeem dat alle projecten, hun vraag en de beschikbare capaciteit toont.',
        },
        {
          term: 'PLM',
          def: 'Product lifecycle management: het systeem voor tekeningen, onderdelen en technische wijzigingen.',
        },
        {
          term: 'ITSM',
          def: 'IT service management: het systeem voor incidenten, wijzigingen en verzoeken in de IT.',
        },
        {
          term: 'Projectnummer',
          def: 'De code in het ERP waaronder uren en kosten van jouw project worden geboekt, vaak een WBS-code.',
        },
      ],
    },
    {
      id: 'pm.approach.guest',
      gist: 'Als gast vraag je leestoegang en een projectcode, lees je het backlogbord, en zet je geboekte uren naast het werk dat klaar is.',
      title: 'Als gast in de systemen van de klant',
      pre: [
        {
          q: 'Je mag als externe meekijken in de systemen van de klant. Wat vraag je als eerste?',
          options: [
            'Schrijfrechten, zodat je zelf kaarten kunt aanpassen als het team traag is',
            'Een eigen bord naast het backlogbord om je eigen plan bij te houden',
            'Toegang tot de wijzigingskalender om je wijzigingen direct in te plannen',
            'Leestoegang en de projectcode waaronder jouw project staat',
          ],
          answer: 'Leestoegang en de projectcode waaronder jouw project staat',
          why: 'Als gast begin je met lezen en met de sleutel die jouw project vindbaar maakt. Schrijfrechten, een tweede bord en de wijzigingskalender komen later of zijn niet nodig.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Vier dingen als gast',
          teach: [
            'Je leidt een verbeterproject bij een netbeheerder en krijgt gasttoegang tot hun systemen. Als gast doe je vier dingen. Je vraagt leestoegang en je projectcode. Je sluit aan bij het backlogbord van het team en leest het. Je haalt geboekte tegenover geplande uren uit het ERP. En je meldt wat jij verandert op de wijzigingskalender van de klant.\n\nGeen klikvolgorde: het gaat om wat je leest en wat je daarmee doet.',
          ],
          why: [
            'Elk van de vier geeft een ander deel van het beeld: het bord zegt hoe ver het werk is, het ERP wat het kost en de kalender wanneer er iets mag veranderen. Samen laten ze zien of het project klopt.',
          ],
          simpler: [
            'Denk aan een bezoek in een ziekenhuis: je meldt je bij de balie, leest het bord in de gang, vraagt de verpleging hoe het gaat en houdt je aan de bezoektijden. Je bent gast: je kijkt en vraagt eerst en past je aan hun regels aan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'items',
          model: { id: 'pm.approach.guest.items', after: 0 },
          title: 'Soorten werkitems',
          teach: [
            'Een backlogbord bevat werkitems (work items) van verschillende soorten: een epic is een groot stuk werk, een feature een deel daarvan, een story een kleine behoefte van een gebruiker en een bug een fout. Stel: “Snellere werkvoorbereiding” is de epic, daaronder hangen features en stories.\n\nElk item heeft een status van een werkitem (work item state), zoals To do, In progress, Blocked en Done; de namen verschillen per team.',
          ],
          why: [
            'Een groot werkpakket kun je niet in één keer overzien. Door het in lagen te knippen, kun je op elk niveau volgen hoe ver het is en waar het vastzit.',
          ],
          simpler: [
            'Denk aan een boek: het boek is de epic, een hoofdstuk een feature en een alinea een story. Een drukfout is een bug. Met die lagen weet je waar je bent als iemand zegt dat het boek bijna af is.',
          ],
          ask: ['r0', 'r6'],
        },
        {
          id: 'read',
          title: 'Het bord lezen',
          teach: [
            'Filter op jouw epic en lees drie dingen: hoeveel items in totaal, hoeveel gedaan, en wat geblokkeerd is en waarom. Vier geblokkeerde items met dezelfde oorzaak zijn één probleem, geen vier.\n\nKoppel een item aan je eigen plan met een gedeelde code in de titel of een link. Zo hoef je niets over te typen: het bord is de bron voor de taken, jouw plan voor de data.',
          ],
          why: [
            'Een blokkade is een oorzaak, geen item. Haal je de oorzaak weg, dan komen alle items die erop wachten tegelijk vrij, terwijl vier losse oplossingen alleen werk geven.',
          ],
          simpler: [
            'Denk aan een file op de snelweg. Vier auto’s staan stil door één kapotte auto vooraan. Je belt niet vier keer de wegenwacht, maar zorgt dat die ene auto wegkomt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'hours',
          model: { id: 'pm.approach.guest.hours', after: 0 },
          title: 'Geboekte uren naast voortgang',
          teach: [
            'Uit het ERP haal je de geboekte uren (booked hours): wat mensen op jouw project hebben geschreven. Zet ze naast de geplande uren en naast hoeveel werk klaar is. Als 78% van de uren is geboekt bij 40% klaar werk, loopt het budget voor op de voortgang.\n\nLet op: geboekte uren lopen soms achter, omdat mensen ze later invullen, of staan op de verkeerde code.',
          ],
          why: [
            'Uren en voortgang komen uit twee bronnen en horen gelijk op te lopen. Loopt het ene ver voor op het andere, dan kost het werk meer dan gepland of is er iets niet meegeteld.',
          ],
          simpler: [
            'Denk aan een taxirit. De taximeter staat al op het grootste deel van het bedrag, terwijl je nog geen halve route hebt gereden. Of de chauffeur nam een omweg, of de meter loopt voor. Geboekte uren zijn de meter, afgerond werk is de afgelegde afstand.',
          ],
          ask: ['r2'],
        },
        {
          id: 'calendar',
          model: { id: 'pm.approach.guest.calendar', after: 0 },
          title: 'De wijzigingskalender',
          teach: [
            'Wijzigingen aan live systemen lopen bij veel klanten via een wijzigingskalender (change calendar): een plek waar geplande wijzigingen en hun tijdsloten staan, zodat niet twee dingen tegelijk de productie raken. Jij meldt je wijziging aan via hun proces. Een wijziging is een geplande aanpassing aan een systeem dat in gebruik is.\n\nPlan je werk om hun sloten heen, niet andersom.',
          ],
          why: [
            'Een live systeem draagt het werk van veel mensen. Raken twee wijzigingen het tegelijk, dan weet niemand welke de storing veroorzaakte, dus plant men er één tegelijk.',
          ],
          simpler: [
            'Denk aan de planning van wegwerkzaamheden. De gemeente laat niet twee wegen tegelijk afsluiten waar het verkeer omheen moet. Wie werk wil doen, meldt het en krijgt een slot.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Een epic, uren en één oorzaak',
          example: {
            kind: 'worked',
            text: 'Je leidt een verbeterproject bij een netbeheerder. Je epic in het backlogbord heeft 31 items: 12 gedaan, 15 bezig of te doen en 4 geblokkeerd. Alle 4 wachten op dezelfde testomgeving.\n\nIn het ERP zijn 310 van de 400 geplande uren geboekt, en je schat 40% van het werk klaar.\n\nSamen zeggen ze: de voortgang (12 van 31, ongeveer 39%) klopt met je schatting, maar de uren (78%) lopen ver voor. Eén oorzaak, de testomgeving, houdt 4 items tegen. Haal die weg en herplan: dat is je boodschap aan de sponsor.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het staat op geel in Jira, maar in het ERP loopt het anders.”',
      recall: [
        {
          q: 'Een klant houdt het werk voor een project bij op een digitaal bord. Eén regel heet “Snellere werkvoorbereiding”, en daaronder hangen 31 andere regels. Wat is die bovenste regel?',
          hint: 'Lees de naam van het item en het aantal eronder: op welk niveau van de backlog zit dat?',
          options: [
            'Een epic: een groot doel, verdeeld in kleinere stukken',
            'Een story: iets kleins wat één gebruiker nodig heeft',
            'Een bug: een fout die nog hersteld moet worden',
            'Een feature: één onderdeel van zo’n groot doel',
          ],
          answer: 'Een epic: een groot doel, verdeeld in kleinere stukken',
          why: 'Snellere werkvoorbereiding is geen klus voor één dag. Daarom is het opgeknipt in 31 stukken die iemand wel kan oppakken. Zie je op zo’n bord een epic, kijk dan hoeveel van de stukken eronder klaar zijn: dat zegt meer dan de titel.',
        },
        {
          q: 'In de systemen van de klant zie je dat zes taken stilstaan. Ze wachten allemaal tot een leverancier één tekening goedkeurt. De geboekte uren kloppen wel. Wat zeg je tegen de sponsor?',
          options: [
            '“Kun jij de leverancier bellen? Dan plannen we daarna opnieuw.”',
            '“Kun jij bij zes taken helpen? Ik stuur je de lijst.”',
            '“De uren kloppen. We wachten tot de leverancier reageert.”',
            '“De uren kloppen. Met twee mensen extra halen we het in.”',
          ],
          answer: '“Kun jij de leverancier bellen? Dan plannen we daarna opnieuw.”',
          why: 'Er is maar één ding mis, en daar heeft de sponsor invloed op: een telefoontje van hem telt zwaarder dan een mail van jou. Met een lijst van zes taken weet hij niet waar hij moet beginnen. Extra mensen staan ook te wachten zolang de tekening niet is goedgekeurd.',
          hint: 'Wat hebben de zes taken met elkaar gemeen?',
        },
        {
          q: 'Voor een project zijn 400 uur gepland. In de administratie van de klant zie je dat er al 310 zijn geboekt. Op het takenbord is 40% van het werk klaar. Wat concludeer je?',
          options: [
            'Het project loopt voor, want er zijn al veel uren gemaakt',
            'De uren gaan te snel op: zoek uit waardoor en pas het plan aan',
            'Er is nog genoeg budget, want er zijn nog 90 uur over',
            'Er is vast verkeerd geboekt: wacht tot de controller het herstelt',
          ],
          answer: 'De uren gaan te snel op: zoek uit waardoor en pas het plan aan',
          why: '310 van de 400 uur is 78%, voor 40% van het werk. Gaat het zo door, dan zijn de uren op voordat het werk klaar is. Verkeerde boekingen kunnen een oorzaak zijn, maar dat zoek je uit. Van wachten wordt het alleen later.',
        },
        {
          q: 'Op het bord van je team staan vier taken stil: inloggen, zoeken, betalen en printen. Bij elke taak staat: “wacht op de testomgeving”, de plek waar je software uitprobeert. Wat meld je aan de sponsor?',
          options: [
            'Vier problemen, met een eigen actie per taak',
            'Eén probleem, dat op dit moment vier taken tegenhoudt',
            'Vier taken die later klaar zijn, met de nieuwe datums',
            'Geen probleem, want het team kan iets anders oppakken',
          ],
          answer: 'Eén probleem, dat op dit moment vier taken tegenhoudt',
          why: 'Los je de testomgeving op, dan kunnen ze alle vier door. Dat is goed nieuws, en de sponsor weet meteen waar hij kan helpen. Vier acties of vier nieuwe datums laten het erger lijken dan het is, en de oorzaak blijft dan staan.',
        },
        {
          kind: 'all',
          q: 'Je leidt als externe een project bij een klant die al eigen systemen heeft. Welke drie dingen doe je? Kies alle juiste antwoorden.',
          options: [
            'Je maakt een eigen takenbord naast dat van het team',
            'Je vraagt of je mag meelezen en wat je projectcode is',
            'Je vergelijkt in hun administratie de geboekte met de geplande uren',
            'Je kopieert hun takenbord naar een eigen spreadsheet',
            'Je zet je wijziging op hun kalender voor wijzigingen',
          ],
          answers: [
            'Je vraagt of je mag meelezen en wat je projectcode is',
            'Je vergelijkt in hun administratie de geboekte met de geplande uren',
            'Je zet je wijziging op hun kalender voor wijzigingen',
          ],
          why: 'Als gast lees je wat er al is en meld je wat jij verandert. Met een eigen bord of een kopie in een spreadsheet ontstaat een tweede waarheid naast die van de klant.',
        },
        {
          q: 'Je wilt volgende week een wijziging doorvoeren in een systeem dat de klant dagelijks gebruikt. Wat doe je?',
          options: [
            'De wijziging in het weekend doen, als bijna niemand werkt',
            'Het team vragen of dinsdag uitkomt, en dan beginnen',
            'De wijziging aanmelden op de wijzigingskalender en een vrij tijdslot afspreken',
            'De gebruikers een dag van tevoren mailen, en dan beginnen',
          ],
          answer: 'De wijziging aanmelden op de wijzigingskalender en een vrij tijdslot afspreken',
          why: 'Op de kalender staan ook de wijzigingen van anderen. Zo gebeuren er niet twee tegelijk. Dat kan ook in het weekend, dus dan meld je het net zo goed. Het team en de gebruikers weten wel of het hun uitkomt, maar niet wat een ander die dag verandert.',
        },
        {
          kind: 'match',
          q: 'Een klant laat een app bouwen waarmee monteurs hun werk plannen. Het werk staat op een digitaal bord. Koppel elk woord op dat bord aan het voorbeeld dat erbij hoort.',
          pairs: [
            ['Epic', 'Het grote doel: monteurs plannen hun hele week zelf'],
            ['Feature', 'Een onderdeel daarvan: de kalender'],
            ['Story', 'Eén wens: “Ik wil mijn dienst kunnen ruilen”'],
            ['Bug', 'De knop Opslaan doet niets'],
          ],
          why: 'Een groot doel is te groot om in één keer te maken. Daarom deel je een epic op in features, en die weer in stories: wensen die een team in een paar dagen kan bouwen. Een bug is geen nieuw werk, maar iets wat al bestaat en niet goed werkt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder als gast. Een productowner van het team zegt: “Je mag niets in ons Jira aanpassen. Als je iets wilt, vraag je het aan mij.”',
        ask: 'Wat zeg je?',
        model: '“Prima, dat is duidelijk. Ik lees alleen mee en filter op mijn epic. Als ik een item mis of een blokkade zie, mail ik jou in plaats van zelf te veranderen. Mag ik elke vrijdag vijf minuten met je doornemen wat er geblokkeerd staat? Dan hoef je niet te gokken wat ik nodig heb.”',
        rubric: [
          'Accepteert de grens van de gast',
          'Zegt hoe hij toch zijn informatie krijgt',
          'Stelt een klein vast gesprek voor',
        ],
        pushback: {
          lines: [
            '“Straks begin je over onze werkwijze en maak je het ingewikkeld.”',
            '“Ik heb geen tijd voor een wekelijks gesprek.”',
          ],
          model: '“Ik begin niet over jullie werkwijze; ik wil alleen weten wat er geblokkeerd staat. Vijf minuten per week, of een mail als het makkelijker is. Alles wat ik van jullie nodig heb, past op één regel per item.”',
          rubric: ['Stelt gerust over de werkwijze', 'Maakt de vraag klein', 'Biedt een lichter alternatief'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je als gast in de systemen van een klant doet en wat je er uitleest.',
      terms: [
        {
          term: 'Werkitem',
          def: 'Eén stuk werk op een backlogbord, zoals een epic, feature, story of bug.',
        },
        {
          term: 'Epic',
          def: 'Een groot stuk werk dat uit meerdere features en stories bestaat.',
        },
        {
          term: 'Status van een werkitem',
          def: 'Waar een item in zijn loop staat, zoals To do, In progress, Blocked of Done.',
        },
        {
          term: 'Geboekte uren',
          def: 'De uren die mensen op een projectnummer hebben geschreven, te vinden in het ERP.',
        },
        {
          term: 'Wijzigingskalender',
          def: 'Het overzicht van geplande wijzigingen aan live systemen en hun tijdsloten.',
        },
      ],
    },
    {
      id: 'pm.approach.recordof',
      gist: 'Je bord is de werktool, het systeem van de klant bewaart de officiële cijfers; geef elk feit één thuis en voorkom dubbele invoer.',
      title: 'Wat leeft waar: werktool en systeem van vastlegging',
      pre: [
        {
          q: 'Volgens jouw bord loopt het project goed: het staat op groen. Volgens het rapport van het projectbureau staat het op rood. Overmorgen vergadert de stuurgroep. Wat doe je als eerste?',
          options: [
            'Nagaan uit welk systeem elke kleur komt en hoe die daar wordt bepaald',
            'Het rapport overnemen en je bord daaraan aanpassen om discussie te voorkomen',
            'De sponsor vragen of hij het bord of het rapport gelooft',
            'Een week wachten tot het rapport weer ververst is en dan opnieuw vergelijken',
          ],
          answer: 'Nagaan uit welk systeem elke kleur komt en hoe die daar wordt bepaald',
          why: 'Twee bronnen verschillen vaak omdat ze op een ander moment zijn bijgewerkt of “klaar” anders tellen. Weet je waar het verschil zit, dan weet je ook welke kleur klopt. Neem je rood zomaar over of laat je de sponsor kiezen, dan gok je.',
        },
      ],
      parts: [
        {
          id: 'home',
          model: { id: 'pm.approach.recordof.home', after: 0 },
          title: 'Eén thuis voor elk feit',
          teach: [
            'Je bord zegt dat 18 van 20 taken klaar zijn, het systeem van de klant telt anders. Maak onderscheid tussen je werktool (working tool) en het systeem van vastlegging. Het bord is voor het dagelijkse werk van het team; het systeem van de klant bewaart de officiële cijfers, zoals uren, kosten en de portfoliostatus.\n\nEén regel: een feit heeft één thuis. Het andere systeem toont het, krijgt het via een koppeling of export, of wordt volgens een afspraak bijgewerkt.',
          ],
          why: [
            'Staat een feit op twee plekken, dan wordt het op twee momenten bijgewerkt en lopen ze uiteen. Een vaste thuisplek geeft één bron, en elk ander systeem verwijst ernaar.',
          ],
          simpler: [
            'Denk aan je woonadres. Dat staat officieel in het bevolkingsregister, niet op elke pas in je portemonnee; die tonen het of verwijzen ernaar. Verhuis je, dan pas je één plek aan.',
          ],
          ask: ['r5'],
        },
        {
          id: 'double',
          model: { id: 'pm.approach.recordof.double', after: 1 },
          title: 'Dubbele invoer voorkomen',
          teach: [
            'Voorkom dubbele invoer (double entry): hetzelfde getal twee keer typen. Het kost uren en geeft verschillen. Stel vast welk systeem de bron is, wie het voedt en wat het afsluitmoment (cut-off) is: de datum waarop de cijfers voor de rapportage vastliggen. Het PMO is het project management office, de afdeling van de klant die alle projecten volgt.\n\nWerk de PMO-tool altijd bij vóór dat moment, niet erna, anders staat je project een maand verkeerd.',
            'Is de PMO-tool verplicht? Soms hangt budgetvrijgave of rapportage eraan, en dan voldoe je, met het minimum aan velden. Vraag of je een export kunt krijgen van het sjabloon dat je uit je bord kunt vullen.\n\nZo blijft je werktool voor het team en voldoe je aan de eis zonder dat het team in twee systemen werkt.',
          ],
          why: [
            'Elke keer overtypen is een kans op een tikfout en een moment waarop het ene systeem achterloopt. Een bron, een voeder en een vast afsluitmoment halen die kansen weg.',
            'Een verplichte tool is een eis van de klant, geen keuze van jou. Het doel is de eis te halen met zo weinig extra werk als kan, zodat het team zijn eigen bord blijft gebruiken.',
          ],
          simpler: [
            'Denk aan een gezin dat de boodschappen op de koelkastlijst zet en dan overschrijft in een app. Elke keer overtypen kost tijd en soms vergeet je iets. Spreek af welke lijst telt.',
            'Denk aan een belastingformulier terwijl je al een boekhouding hebt. Je vult de verplichte vakken in op basis van je boekhouding, in plaats van alles opnieuw te bedenken.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'report',
          model: { id: 'pm.approach.recordof.report', after: 1 },
          title: 'Een rapport lezen',
          teach: [
            'Power BI komt hier alleen voor als bron die je leest, niet als iets dat je ontwerpt. Een rapport lees je goed: welke pagina, welk filter, welke datum? Een dashboard laat zien wat iemand erin voert.',
            'Volg elk getal terug. Uit welk systeem komt het? Wat is het verversmoment (refresh time), de laatste keer dat de gegevens zijn geladen? En wat is de definitie van een getal (metric definition): wat telt als klaar, welke uren tellen mee?',
          ],
          why: [
            'Een rapport is een weergave van gegevens op een bepaald moment, met een bepaald filter. Wie die twee niet kent, leest een getal zonder te weten waar het over gaat.',
            'Hetzelfde getal kan uit een ander systeem komen, van een andere dag zijn of met een andere telregel zijn gemaakt. Pas als je die drie kent, kun je praten over de inhoud in plaats van over het getal.',
          ],
          simpler: [
            'Denk aan een foto in de krant. Je vraagt waar hij is genomen, wanneer en wat er buiten beeld ligt. Zonder dat lees je de foto verkeerd. Een rapport is zo’n foto van de gegevens.',
            'Denk aan twee mensen die het over een uur hebben, de een van werkuren en de ander van factureerbare uren. Ze lijken het oneens over het getal, maar ze tellen anders. Eerst de definitie, dan het getal.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mismatch',
          title: 'Bord groen, rapport rood',
          teach: [
            'De uitzondering: je bord zegt groen en het PMO-rapport zegt rood. Er zijn drie gewone oorzaken. Het rapport is niet ververst. Het rapport telt “klaar” anders dan jij. Uren zijn op een andere code geboekt.\n\nControleer ze in die volgorde, het goedkoopst eerst.',
          ],
          why: [
            'Het verversmoment controleer je in een minuut, een definitie vraagt een gesprek en een boeking uitzoeken kost uren. Begin bij wat het snelst uit te sluiten is, dan hoef je de rest vaak niet meer.',
          ],
          simpler: [
            'Denk aan een lamp die niet brandt. Eerst kijk je of de stekker erin zit, dan of de gloeilamp stuk is, en pas dan haal je de bedrading uit de muur. Je begint bij wat het goedkoopst te controleren is.',
          ],
          ask: ['r3', 'r6'],
        },
        {
          id: 'example',
          title: 'Verschil tussen bord en rapport',
          example: {
            kind: 'faded',
            text: 'Je bord zegt dat jouw project groen is: 18 van 20 taken zijn klaar. Het PMO-rapport, in Power BI, zegt rood: 60% klaar en uren 15% boven plan. Het rapport ververst elke maandagochtend en je leest het donderdag. Het rapport telt een taak pas als klaar na acceptatie door de klant. Sinds vorige week boeken twee collega’s van een ander project hun uren op de code van jouw project.',
            ask: 'Welke drie oorzaken kunnen het verschil verklaren, en hoe controleer je ze?',
            reveal: 'Verversmoment: het rapport is drie dagen oud, dus taken van deze week staan er nog niet in; check de datum van de laatste verversing. Definitie: jij telt “klaar” bij afronding, het rapport na acceptatie; laat zien hoeveel van de 18 nog op acceptatie wachten. Code: twee collega’s van een ander project boeken op jouw code, dus jouw uren lijken te hoog; vraag de boekingen van de afgelopen weken op. Geen van de drie is een fout van iemand; het zijn drie verschillen in bron, moment en definitie. Leg ze vast en spreek af welk getal officieel telt.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Mijn bord zegt groen, dat rapport klopt niet.”',
      recall: [
        {
          q: 'Vier teamleiders typen elke maand de cijfers van hun takenbord over in het systeem van het projectbureau. Je wilt van dat overtypen af. Wat is de eerste stap?',
          options: [
            'Het takenbord afschaffen en het team in het andere systeem laten werken',
            'Twee mensen laten controleren of er goed is overgetypt',
            'Het projectbureau vragen de cijfers voortaan zelf van het bord te halen',
            'Afspreken waar het cijfer officieel staat, wie het invoert en vóór welke dag',
          ],
          answer: 'Afspreken waar het cijfer officieel staat, wie het invoert en vóór welke dag',
          why: 'Pas als één plek de baas is, kan de andere het cijfer daar ophalen. Zonder die afspraak vervang je het typen door gedoe over welk cijfer klopt. Controleren kost juist extra werk, en het projectbureau weet nog niet welk cijfer het moet pakken.',
        },
        {
          q: 'In de administratie van de klant (het ERP) staan meer uren op je project dan op jouw bord. Het ERP telt reistijd mee en het bord niet. De sponsor vraagt welk van de twee fout is. Wat antwoord je?',
          options: [
            'Het bord; we zetten voortaan reisuren op de kaarten zodat de totalen kloppen',
            'Het ERP; we laten de reistijd van ons project afhalen',
            'Geen van beide; ze tellen anders, dus we spreken af welk getal we melden',
            'Geen van beide; we spreken af het gemiddelde van de twee te melden',
          ],
          answer: 'Geen van beide; ze tellen anders, dus we spreken af welk getal we melden',
          why: 'De twee tellen iets anders, dus ze kunnen allebei kloppen. Schrijf op wat meetelt en welk getal je aan de sponsor meldt, anders heb je volgende maand dezelfde discussie. Een gemiddelde van twee verschillende dingen betekent niets.',
          hint: 'Stel dat de sponsor volgende maand weer beide cijfers ziet. Wat moet die dan weten?',
        },
        {
          q: 'Het projectbureau van je klant heeft een rapport waarin je project op rood staat: 60% van het werk zou klaar zijn. Volgens jou is het meer. Wat vraag je als eerste?',
          options: [
            'Wie het rapport heeft gemaakt en met welk programma dat is gedaan',
            'Uit welk systeem de 60% komt, van welke dag en wat meetelt',
            'Vanaf welk percentage het rapport een project op groen zet',
            'Van wie het rapport is en wie er iets in mag veranderen',
          ],
          answer: 'Uit welk systeem de 60% komt, van welke dag en wat meetelt',
          why: 'Misschien is het cijfer van vorige week, of telt het rapport iets pas als klaar na een goedkeuring. Dan is het verschil meteen verklaard. Wie het rapport maakte of waar groen begint, is ook nuttig, maar verklaart niet waar de 60% vandaan komt.',
        },
        {
          q: 'Op jouw takenbord zijn 18 van de 20 taken klaar, maar het rapport van de klant zegt 60%. Dat verschil kan vier oorzaken hebben. Eén ervan controleer je met één blik op het rapport zelf, dus daar begin je mee. Welke is dat?',
          options: [
            'Of het rapport “klaar” anders telt dan jouw bord',
            'Of er uren op een andere projectcode zijn geboekt',
            'Of de gegevens in het rapport nog wel actueel zijn',
            'Of iemand taken op het bord ten onrechte afvinkte',
          ],
          answer: 'Of de gegevens in het rapport nog wel actueel zijn',
          why: 'Op een rapport staat meestal wanneer het voor het laatst is ververst. Dat zie je meteen. Daarna vraag je wat het rapport “klaar” noemt en op welke code de uren staan. Je eigen bord nalopen kost de meeste tijd.',
        },
        {
          kind: 'match',
          q: 'Een team werkt op een takenbord. Elke maand gaan de cijfers ook naar de administratie van de klant. Koppel elk begrip aan wat het in dit voorbeeld is.',
          pairs: [
            ['Werktool', 'Het takenbord, waar het team de hele dag in kijkt'],
            ['Dubbele invoer', 'Iemand typt de uren van het bord over in de administratie'],
            ['Afsluitmoment', 'De 25e: daarna verandert niemand de cijfers van die maand nog'],
            ['Systeem van vastlegging', 'De administratie, waar de officiële uren staan'],
          ],
          why: 'Het takenbord mag snel en slordig zijn, want de administratie heeft het laatste woord. Overtypen kost tijd en geeft tikfouten, dus dat wil je weg hebben. En zonder vaste laatste dag blijft het cijfer veranderen terwijl het rapport al is verstuurd.',
        },
        {
          q: 'De stuurgroep vraagt hoeveel taken er klaar zijn. Op het bord van je team staan er 18, in het systeem van de klant 15. De klant stuurt al zijn projecten met dat systeem. Welk getal geef je, en waarom?',
          options: [
            '18, want op het teambord staat de nieuwste stand',
            'Tussen de 15 en 18, want beide bronnen tellen mee',
            '18, want het team is het eens over wat klaar is',
            '15, want dat systeem telt voor de klant als officieel',
          ],
          answer: '15, want dat systeem telt voor de klant als officieel',
          why: 'Het systeem waarop de klant stuurt, heet het systeem van vastlegging: bij verschil heeft het ’t laatste woord. Anders kiest ieder project het getal dat het mooist uitkomt. Vertel er wel bij dat jouw bord 18 zegt, en zoek uit waar het verschil zit.',
        },
        {
          kind: 'all',
          q: 'Op jouw takenbord staat het project op groen, maar in het rapport van het projectbureau op rood. Welke drie oorzaken komen vaak voor? Kies alle juiste antwoorden.',
          options: [
            'Iemand vinkte op het bord per ongeluk een taak af',
            'Het rapport laat oude gegevens zien',
            'Het rapport noemt iets anders “klaar” dan jij',
            'Er zijn uren op een andere projectcode geboekt',
            'De maker van het rapport kent het project niet',
          ],
          answers: ['Het rapport laat oude gegevens zien', 'Het rapport noemt iets anders “klaar” dan jij', 'Er zijn uren op een andere projectcode geboekt'],
          why: 'Meestal is het rapport nog niet ververst, telt het “klaar” anders, of staan er uren op een andere code. Kijk daar eerst naar. Een verkeerd vinkje of de maker van het rapport is zelden de reden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De PMO-medewerker zegt: “Je project staat rood in ons rapport. Je moet het bijwerken in onze tool, vandaag nog.” Op jouw bord staat alles groen en het team heeft geen tijd voor dubbel werk.',
        ask: 'Wat zeg je?',
        model: '“Ik werk het vandaag bij, dat is verstandig. Maar ik wil ook weten waarom ons beeld verschilt: volgens mij telt jullie rapport een taak pas als klaar na acceptatie. Kunnen we de definitie naast elkaar leggen? Dan kan ik een export voor jullie sjabloon maken uit ons bord, en hoeft het team niet dubbel in te voeren.”',
        rubric: [
          'Voldoet aan de eis van vandaag',
          'Zoekt de oorzaak van het verschil in de definitie',
          'Stelt een export voor tegen dubbel werk',
        ],
        pushback: {
          lines: [
            '“Wij hebben onze definitie niet voor jou bedacht. Jij moet je aanpassen.”',
            '“Een export maken kost mij tijd die ik niet heb.”',
          ],
          model: '“Ik pas me aan, dat is niet de vraag. Ik wil alleen precies weten wanneer jullie een taak als klaar tellen, zodat mijn getal hetzelfde meet. De export maak ik zelf; ik heb alleen jullie veldnamen nodig. Dat scheelt jullie het overtypen elke week.”',
          rubric: [
            'Past zich aan zonder te vechten',
            'Neemt het werk van de export zelf op zich',
            'Vraagt alleen om de veldnamen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat in je werktool leeft en wat in het systeem van vastlegging, en hoe je een verschil tussen twee rapporten uitzoekt.',
      terms: [
        {
          term: 'Werktool',
          def: 'De tool waarin het team dagelijks werkt, zoals het bord; niet noodzakelijk het systeem van vastlegging.',
        },
        {
          term: 'Dubbele invoer',
          def: 'Hetzelfde getal in twee systemen typen, wat uren kost en verschillen geeft.',
        },
        {
          term: 'Afsluitmoment',
          def: 'Het moment waarna niets meer wordt meegenomen, zoals de datum waarop de cijfers voor de rapportage vastliggen.',
        },
        {
          term: 'Verversmoment',
          def: 'Het tijdstip waarop een rapport of datawarehouse voor het laatst nieuwe data kreeg.',
        },
        {
          term: 'Definitie van een getal',
          def: 'De afspraak over wat een getal precies telt, zoals wat “klaar” is of welke uren meetellen.',
        },
      ],
    },
    {
      id: 'pm.approach.landscape',
      gist: 'Zoek per soort gegevens de data-eigenaar, onderhandel vroeg met het PMO over hoe je wordt gemeten, en reken op leveranciersrisico en technische wijzigingen.',
      title: 'Het toollandschap als senior',
      pre: [
        {
          q: 'Twee managers van de klant lezen hetzelfde rapport, maar noemen een ander getal voor de uren op jouw project. De een telt reistijd mee, de ander niet. Overmorgen komt dit in de stuurgroep. Wat helpt het meest?',
          options: [
            'Uitzoeken wie bij de klant bepaalt wat “uren” hier betekent',
            'Het rapport opnieuw laten bouwen, met één filter voor de twee managers',
            'De maker van het rapport laten zeggen welk van de twee getallen klopt',
            'De twee getallen naast elkaar in het rapport zetten, met uitleg erbij',
          ],
          answer: 'Uitzoeken wie bij de klant bepaalt wat “uren” hier betekent',
          why: 'De managers rekenen niet fout, ze bedoelen iets anders. Daar moet iemand over beslissen die dat mag: de data-eigenaar. De maker van het rapport weet hoe het is gebouwd, maar gaat niet over de betekenis. Met twee getallen naast elkaar begint de ruzie in de stuurgroep opnieuw.',
        },
      ],
      parts: [
        {
          id: 'owner',
          title: 'De data-eigenaar',
          teach: [
            'Stel: bij de klant wordt “klaar” in drie systemen anders geteld. Wat een senior weegt: wie is de data-eigenaar (data owner)? Per soort gegevens is het iemand anders: de controller bezit uren en kosten, de IT-eigenaar het systeem, een businessmanager de definities. Een geschil over een getal gaat bijna altijd over de definitie.\n\nZoek de eigenaar voordat het geschil ontstaat, en schrijf de definitie op waar iedereen haar ziet.',
          ],
          why: [
            'Wie een gegeven bezit, mag bepalen wat het betekent. Is dat niet vooraf gezegd, dan beslist in een geschil wie het hardst roept en niet wie erover gaat.',
          ],
          simpler: [
            'Denk aan een clubkas met een penningmeester. Wie wil weten wat contributie betekent, vraagt het hem, niet de leden die er elk een eigen idee over hebben. Hij heeft het laatste woord.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pmo',
          title: 'Het PMO en de assurance',
          teach: [
            'Het PMO bepaalt vaak hoe jij wordt gemeten: welke kengetallen, welk sjabloon, wat “groen” is. Onderhandel dat vroeg en niet na de eerste rode status.\n\nAssurance is een onafhankelijke controle dat het project doet wat het zegt; ook jouw tools moeten die controle kunnen doorstaan.',
          ],
          why: [
            'Wie meet, bepaalt wat telt. Een maatstaf die je pas na een rode status leert kennen, voelt als een nieuwe regel midden in het spel, en dan krijg je discussie in plaats van sturing.',
          ],
          simpler: [
            'Denk aan een wedstrijd waarvan de scheidsrechter de regels vooraf uitlegt of pas na de eerste fout. Vooraf kun je erop sturen, achteraf krijg je ruzie. Spreek de maatstaf af voor het fluitsignaal.',
          ],
          ask: ['r4'],
        },
        {
          id: 'vendor',
          title: 'Leveranciersrisico',
          teach: [
            'Leveranciersrisico (vendor risk): tools veranderen, worden samengevoegd of verdwijnen. Een voorbeeld, volgens Microsoft zelf: Project for the web is in 2025 uitgefaseerd en de gebruikers zijn naar Planner gestuurd; Project Online volgde in 2026.\n\nLeg je plan dus niet vast aan één product zonder plan B. Schrijf op welke functie je nodig hebt en wanneer je zou verhuizen; dat is goedkoper dan een noodverhuizing.',
          ],
          why: [
            'Een leverancier beslist over zijn producten, niet de klant en niet jij. Wordt een product uitgefaseerd, dan moet iedereen die ervan afhangt verhuizen op een moment dat hij niet koos.',
          ],
          simpler: [
            'Denk aan een huurhuis. De huisbaas kan de woning verkopen, en dan moet je weg. Wie weet wat hij in een huis nodig heeft en welke andere woningen passen, verhuist rustig.',
          ],
          ask: ['r1'],
        },
        {
          id: 'change',
          title: 'Technische wijzigingen bereiken je',
          teach: [
            'In technische bedrijven verschuift een technische wijziging (engineering change) in het PLM-systeem jouw plan: een nieuwe tekeningrevisie of een ander onderdeel betekent andere levertijden en extra werk. Vraag hoe wijzigingen jou bereiken: wie meldt ze, met welke doorlooptijd, en waar kun je je abonneren?\n\nZonder die route hoor je het pas als de monteur het merkt.',
          ],
          why: [
            'Een ontwerpwijziging begint bij de ontwerper en bereikt de planning alleen als iemand de schakel legt. Zonder vaste route ontdek je haar pas wanneer onderdelen niet passen of niet leverbaar zijn.',
          ],
          simpler: [
            'Denk aan een kok die het recept halverwege verandert zonder de inkoper te bellen. De inkoper bestelt nog de oude ingrediënten. Pas aan tafel blijkt het mis. Een afgesproken route voorkomt dat.',
          ],
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'Vragen per rol',
          teach: [
            'De geloofwaardige vragen per rol. Aan de controller: welke uren en kosten tellen officieel en wanneer is het afsluitmoment? Aan het PMO: wat betekent “groen” hier, en wat gebeurt er bij rood? Aan de IT-eigenaar: wat verandert er in de komende maanden aan de systemen, en wat kost een koppeling?\n\nZo laat je zien dat je het landschap begrijpt en niet alleen je eigen bord.',
          ],
          why: [
            'Elke rol bewaakt één deel van het landschap en kent daar het antwoord op. Een vraag aan de verkeerde persoon geeft een gok of een doorverwijzing; een goed gerichte vraag laat zien dat je weet wie wat beheert.',
          ],
          simpler: [
            'Denk aan een verhuizing: de makelaar vraag je naar de prijs, de aannemer naar de verbouwing en de buurman naar de buurt. Wie dezelfde vraag aan alle drie stelt, krijgt drie halve antwoorden.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Een systeem dat wordt vervangen',
          example: {
            kind: 'faded',
            text: 'Je project bij een netbeheerder loopt van week 1 tot en met week 26. De IT-eigenaar meldt dat het portfoliosysteem aan het begin van week 15 wordt vervangen. Het PMO zegt: “Daar merk jij niets van.” Je rapporteert wekelijks vanuit het oude systeem en je plan hangt aan een koppeling met het ERP.',
            ask: 'Welke risico’s zie je voor het project en welke vragen stel je?',
            reveal: 'Twaalf van de zesentwintig weken lopen op het nieuwe systeem. Risico’s: de koppeling met het ERP werkt niet meer, historische gegevens en definities verschuiven, en de rapportage valt rond de overgang weg. Vragen: wie is de data-eigenaar van mijn gegevens bij de migratie, worden mijn projectcodes en baselines overgenomen, welke datum is het afsluitmoment rond de overstap, en wat is het plan B voor de rapportage? Leg ze vast in je risicolijst met een eigenaar bij de klant en vraag een testrapportage vóór week 15.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Die koppeling regelt IT wel, daar hoef jij je niet druk over te maken.”',
      recall: [
        {
          kind: 'best',
          q: 'Bij je klant telt “klaar” in drie systemen anders. Over drie maanden beoordeelt de directie je project op één getal: hoeveel aanvragen er klaar zijn. Er is nu nog geen ruzie over. Wat is nu de beste stap?',
          options: [
            'De drie tellingen naast elkaar in je rapport zetten, met uitleg',
            'Zelf de strengste telling kiezen en die in je rapport uitleggen',
            'Uitzoeken wie over de betekenis gaat, en die nu laten kiezen',
            'De IT-afdeling vragen de drie systemen gelijk te laten tellen',
          ],
          answer: 'Uitzoeken wie over de betekenis gaat, en die nu laten kiezen',
          close: 'De drie tellingen naast elkaar in je rapport zetten, met uitleg',
          why: 'De directie kijkt naar één getal, dus moet vooraf vaststaan welk. Kiest de eigenaar nu, dan kan niemand het later omdraaien als het tegenvalt. Drie tellingen naast elkaar is eerlijk en het best zolang er nog geen eigenaar gevonden is. IT gaat over het systeem, niet over de betekenis.',
        },
        {
          q: 'Je project van 26 weken gebruikt een planningstool die de leverancier over vier maanden gaat uitfaseren. Wat doe je?',
          options: [
            'Wachten op de aankondiging van de leverancier over de opvolger',
            'Opschrijven welke functie je nodig hebt en een verhuisdatum plannen',
            'Nu al de gegevens naar een spreadsheet halen',
            'De sponsor vragen bij de leverancier te lobbyen voor een jaar extra ondersteuning',
          ],
          answer: 'Opschrijven welke functie je nodig hebt en een verhuisdatum plannen',
          why: 'Nu heb je nog vier maanden om rustig iets anders te kiezen. Weet je welke functie je echt nodig hebt, dan zoek je gericht. Een spreadsheet rekent niet uit wat er opschuift, en wachten maakt het straks een haastklus.',
        },
        {
          q: 'In een fabriek veranderen ontwerpers soms de tekening van een onderdeel. Dan komt het later binnen, en jij hoort dat pas als de monteur er al staat. Welke vraag helpt je plan het meest?',
          options: [
            '“Welke tekeningen zijn vorig jaar veranderd, en wat kostte dat?”',
            '“Wie meldt mij zo’n wijziging, en hoe lang van tevoren?”',
            '“Wie mag een wijziging in een tekening goedkeuren?”',
            '“Welke tekeningen zijn al met leveranciers afgesproken?”',
          ],
          answer: '“Wie meldt mij zo’n wijziging, en hoe lang van tevoren?”',
          why: 'Je kunt wijzigingen niet voorkomen, maar je kunt ze wel eerder horen. Dan plan je de monteur gewoon later in. Wat er vorig jaar veranderde of wie iets mag goedkeuren, vertelt je niet wanneer het bericht bij jou aankomt.',
        },
        {
          q: 'Midden in je project stapt je klant over op een nieuwe versie van zijn administratiesysteem. Je weekrapport haalt daar cijfers uit. Hoe weet je vóór de overstap of je rapport dan nog klopt?',
          options: [
            'Van IT horen dat ze de koppeling met de nieuwe versie hebben getest',
            'In de uitleg van de leverancier lezen wat er in de nieuwe versie verandert',
            'Het projectbureau vragen hoe rapporten het bij de vorige overstap deden',
            'Je rapport vast op de nieuwe versie draaien en vergelijken',
          ],
          answer: 'Je rapport vast op de nieuwe versie draaien en vergelijken',
          why: 'Een geteste koppeling betekent dat er gegevens doorkomen. Een veld kan toch een andere naam of betekenis hebben, en dan staat er een fout getal in je rapport. Dat zie je pas als je de oude en nieuwe uitkomst naast elkaar legt.',
          hint: 'Vraag bij elke optie wat er op de dag van de overstap nog anders kan uitpakken.',
        },
        {
          kind: 'match',
          q: 'Je leidt een project bij een grote klant en werkt met zijn cijfers en systemen. Koppel elk begrip dat je daar hoort aan wat het betekent.',
          pairs: [
            ['Data-eigenaar', 'Wie beslist wat een cijfer precies betekent'],
            ['PMO (projectbureau)', 'Wie de regels maakt waaraan jouw voortgang wordt afgemeten'],
            ['Assurance', 'Iemand van buiten kijkt na of het echt zo gaat als jij zegt'],
            ['Leveranciersrisico', 'De kans dat je tool verandert of stopt terwijl je hem nog nodig hebt'],
          ],
          why: 'Weet je dit vooraf, dan sta je niet voor verrassingen. Je vraagt de data-eigenaar wat een cijfer betekent en het PMO wat het wil zien. Bij assurance leg je bewijs klaar. En voor een tool die kan stoppen, bedenk je op tijd een andere.',
        },
        {
          kind: 'all',
          q: 'Je begint aan een project bij een klant en spreekt de controller, die de financiën bewaakt. Welke twee vragen stel je aan hem, en niet aan een ander? Kies alle juiste antwoorden.',
          options: [
            'Wanneer staat een project op groen, en wat gebeurt er bij rood?',
            'Welke uren en kosten tellen officieel mee?',
            'Wat verandert er de komende maanden aan de systemen?',
            'Tot welke dag kan ik uren boeken voor deze maand?',
            'Wat kost een koppeling tussen twee systemen?',
          ],
          answers: ['Welke uren en kosten tellen officieel mee?', 'Tot welke dag kan ik uren boeken voor deze maand?'],
          why: 'De controller gaat over uren en kosten, en weet wanneer de maand sluit. Wat groen en rood betekenen, vraag je aan het projectbureau. Veranderingen in de systemen en de prijs van een koppeling weet de IT-afdeling.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De IT-eigenaar meldt dat het portfoliosysteem halverwege je project wordt vervangen. Het PMO zegt: “Daar merk jij niets van, wij regelen dat.”',
        ask: 'Wat zeg je?',
        model: '“Fijn dat jullie het regelen. Mag ik drie dingen weten, zodat ik mijn project erop kan voorbereiden? Wordt mijn projectcode overgenomen, wanneer is het afsluitmoment rond de overstap, en kan ik vooraf een testrapport zien? Dan zet ik het als risico in mijn lijst en hoef ik jullie later niet te storen.”',
        rubric: ['Waardeert dat het PMO het regelt', 'Stelt drie concrete vragen', 'Zet het als risico in de eigen lijst'],
        pushback: {
          lines: [
            '“Je overdrijft. Bij de vorige overstap merkte niemand er iets van.”',
            '“We hebben nu geen tijd voor jouw vragen, de planning is vol.”',
          ],
          model: '“Dan is het mooi als het weer zo gaat. Ik vraag alleen om drie antwoorden op één A4, wanneer het jullie uitkomt, zodat ik het project kan beschermen. Gaat het soepel, dan heeft het ons allebei alleen een kwartier gekost.”',
          rubric: ['Gaat niet in discussie over overdrijven', 'Maakt de vraag klein en flexibel', 'Zet kosten naast mogelijke winst'],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vragen je als senior stelt aan de controller, het PMO en de IT-eigenaar over het toollandschap.',
      terms: [
        {
          term: 'Data-eigenaar',
          def: 'Persoon of afdeling die beslist wat een gegeven betekent en zorgt dat het klopt.',
        },
        {
          term: 'Leveranciersrisico',
          def: 'Het risico dat een tool verandert, wordt samengevoegd of verdwijnt terwijl je project ervan afhangt.',
        },
        {
          term: 'Technische wijziging',
          def: 'Een wijziging in een tekening, onderdeel of ontwerp die planning en levertijden kan verschuiven.',
        },
        {
          term: 'Assurance',
          def: 'Een onafhankelijke toets die beslissers vertrouwen geeft dat een programma op koers ligt en eerlijk rapporteert.',
        },
      ],
    },
  ],
};

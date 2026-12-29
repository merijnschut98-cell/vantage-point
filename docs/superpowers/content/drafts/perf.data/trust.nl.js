// perf.data (Nederlands, concept): onderwerp D1 Kun je het cijfer vertrouwen?, vier niveaus: elk cijfer zit er een beetje naast, in twee richtingen controleren, goed genoeg om op te sturen, en scores, oordelen en enquêtes.
// Niveaus: Basis (error) leert twee soorten fouten. Werkkennis (twoway) leert ze vinden. Gevorderd (goodenough) leert beslissen wat ze voor het besluit betekenen. Expert (ratings) leert hoeveel gewicht een oordeel met een cijfer krijgt.
export default {
  lessons: [
    {
      id: 'perf.data.error',
      gist: 'Een cijfer kan steeds naar dezelfde kant afwijken of naar twee kanten; meer gegevens helpen alleen tegen het tweede.',
      title: 'Elk cijfer zit er een beetje naast',
      pre: [
        {
          q: 'Een team rondt elke stilstand naar beneden af op vijf minuten. De manager zegt: “Verzamel een halfjaar in plaats van een maand, dan middelt het uit.” Klopt dat?',
          options: ['Ja, bij zoveel stops heffen die afrondingen elkaar vanzelf op', 'Ja, als het team in dat halfjaar op dezelfde manier blijft noteren', 'Nee, de fouten wijzen dezelfde kant op, dus de afwijking blijft', 'Nee, na een halfjaar weet niemand meer hoe er is afgerond'],
          answer: 'Nee, de fouten wijzen dezelfde kant op, dus de afwijking blijft',
          why: 'Afronden naar beneden trekt elk getal dezelfde kant op. Meer van zulke getallen geven hetzelfde te lage gemiddelde.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Twee manieren om ernaast te zitten',
          teach: [
            'Een cijfer kan op twee manieren afwijken. Soms steeds naar dezelfde kant: wie een stop naar beneden afrondt, noteert telkens te weinig. Dat heet een vaste afwijking (bias). Soms is het nu te hoog, dan te laag, omdat iemand op gevoel schat. Dat is ruis.\n\nIn de tekening duurt elke stop echt 12 minuten. Elk stipje is een genoteerde stop; verder naar rechts is langer. Stipjes op elkaar zijn even lang genoteerd. De streep is geen doel, maar de echte waarde.',
            'Dit zijn gewone dingen. Wie op een drukke dienst afrondt of schat, doet niets verkeerd. De vraag is niet wie het deed, maar welke kant het cijfer op wijkt en of dat uitmaakt voor wat je ermee wilt.',
          ],
          why: [
            'De twee soorten vragen elk iets anders van je. Daarom wil je eerst weten welke je voor je hebt.',
            'Zoek je een schuldige, dan gaan mensen invullen wat goed klinkt. Dan zie je de fout niet meer.',
          ],
          simpler: [
            'Denk aan een klok die vijf minuten achterloopt. Die zit steeds naar dezelfde kant mis. Iemand die de tijd op gevoel raadt, zit er soms voor en soms na.',
            'Denk aan een kok die op het oog zout toevoegt. Dat is niet slordig, zo gaat dat bij koken. Proef je, dan weet je welke kant je op moet bijsturen.',
          ],
          pictures: [{ id: 'perf.data.error.dots', alt: 'Twee stippengrafieken met een streep bij de echte waarde van 12 minuten. Boven liggen alle stippen links van de streep, onder liggen ze aan beide kanten.' }],
          ask: ['r0', 'c2'],
        },
        {
          id: 'more',
          title: 'Meer data helpt niet altijd',
          teach: [
            'Meer gegevens helpen tegen ruis. Bij veel schattingen vallen de te hoge en de te lage tegen elkaar weg, en het gemiddelde komt dichter bij de echte waarde.\n\nTegen een vaste afwijking helpt meer niet. Rondt iedereen naar beneden af, dan geeft een halfjaar hetzelfde te lage gemiddelde als een week, alleen ziet het er zekerder uit. Een vaste afwijking herstel je bij de bron: door anders te noteren, of door na te gaan hoe groot hij is.',
          ],
          why: [
            'Een groot aantal regels voelt overtuigend. Meer regels halen alleen het toeval weg, niet de kant waar alles op wijkt.',
          ],
          simpler: [
            'Denk aan een weegschaal die een kilo te veel aangeeft. Sta er tien keer op en je weet heel zeker iets dat niet klopt. Pas als je hem op nul zet, ben je ervan af.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'spots',
          title: 'Vergeten, schatten, kiezen',
          teach: [
            'Let bij een registratie op drie zwakke plekken. Vergeten: een korte stop komt niet in de lijst. Schatten: de operator vult aan het eind van de dienst uit zijn hoofd in. Kiezen: uit een lijst met redenen pakt iemand de bovenste, of “overig”.\n\nVergeten en naar beneden afronden maken de stilstand te laag. Kiezen verandert niet hoeveel stilstand je telt, wel waar je denkt dat hij vandaan komt.',
          ],
          why: [
            'Elk van de drie vraagt een andere verbetering: makkelijker invoeren, eerder invoeren of een kortere lijst met redenen. Let op: ook schatten kan steeds naar één kant wijken.',
          ],
          simpler: [
            'Denk aan uitgaven bijhouden. Kleine bedragen vergeet je, grotere schat je later, en bij twijfel zet je ze onder “diversen”. Zo ontstaat een beeld dat niet klopt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen onderdelenfabrikant telt de stilstand van pers 2. Op de lijst staan drie stops van 10 minuten en één van 30, om kwart voor twee ingevuld. Bij drie staat als reden “overig”.\n\nVergeten? Er staan geen korte stops bij, dus vraag of die er waren. Geschat? De ronde getallen en het ene tijdstip wijzen daarop. Gekozen? “Overig” zegt weinig over de oorzaak.\n\nConclusie: lees de minuten als ruwe schatting. Zijn er ook korte stops geweest, dan is de echte stilstand waarschijnlijk hoger.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Ik zet er gewoon een kwartiertje neer.”',
      recall: [
        {
          q: 'Een monteur schrijft zijn rijtijd na de dienst op. De ene dag schat hij te ruim, de andere dag te krap. Wat voor fout is dat?',
          options: ['Ruis, want de afwijking gaat de ene keer omhoog, dan omlaag', 'Een vaste afwijking, want hij meet de rijtijd niet met een klok', 'Geen fout, want over een hele week komt het op nul uit', 'Een keuzefout, omdat hij zelf bepaalt wat hij opschrijft'],
          answer: 'Ruis, want de afwijking gaat de ene keer omhoog, dan omlaag',
          why: 'Soms te ruim, soms te krap: zo’n fout naar twee kanten heet ruis. Een vaste afwijking zou het zijn als hij steeds te weinig opschreef. Dat er geen klok is, zegt nog niet welke van de twee het is. En over een week hoeft het niet precies op nul uit te komen.',
        },
        {
          q: 'Een planner zet de einddatum van een klus vaak een dag te laat in het systeem. Een collega wil een jaar meten in plaats van een maand, om de doorlooptijd scherp te krijgen. Wat is het beste advies?',
          options: ['Neem het jaar, want bij zoveel klussen valt die dag weg', 'Neem de maand, want in een jaar verandert er te veel in het werk', 'Zoek uit welke planner het vaakst te laat is en spreek die erop aan', 'Zoek uit hoe vaak en hoeveel later de datum wordt gezet'],
          answer: 'Zoek uit hoe vaak en hoeveel later de datum wordt gezet',
          why: 'De fout gaat één kant op, dus meer klussen halen hem niet weg. Weet je hoe groot hij is, dan kun je ermee rekenen of anders laten noteren.',
        },
        {
          q: 'Op de stilstandlijst van een lijn ontbreken de stops van een paar minuten, want die noteert niemand. Hoe lees je het totaal?',
          options: ['Als gemiddeld juist, want korte stops wegen haast niet mee', 'Als te laag, dus als een ondergrens van de echte stilstand', 'Als te hoog, omdat de lange stops zwaarder gaan meetellen', 'Als waardeloos, dus gebruik de lijst voorlopig niet meer'],
          answer: 'Als te laag, dus als een ondergrens van de echte stilstand',
          why: 'Wat ontbreekt, kan het totaal alleen hoger maken. De lijst blijft bruikbaar zolang je weet dat het meer is.',
        },
        {
          q: 'De stops van de nachtdienst staan stuk voor stuk op 10, 15 of 30 minuten. Wat zegt dat waarschijnlijk?',
          options: ['De tijden zijn geschat, dus lees ze niet tot op de minuut', 'De lijn heeft een vast ritme, dus de stops duren echt zo lang', 'Het systeem telt fout, dus IT moet de minuten herstellen', 'De stops van de nacht zijn langer, dus daar begin je met zoeken'],
          answer: 'De tijden zijn geschat, dus lees ze niet tot op de minuut',
          why: 'Ronde getallen wijzen op schatten uit het hoofd. Dat is gewoon op een drukke nacht, en het zegt hoe fijn je het cijfer mag lezen.',
        },
      ],
      practice: [
        {
          q: 'Een weegschaal of een manier van noteren kan steeds dezelfde kant op fout zitten, bijvoorbeeld altijd wat te laag. Dat heet een vaste afwijking. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Over een maand middelt de afwijking vanzelf uit', 'Meer gegevens laten hem niet verdwijnen', 'De afwijking gaat telkens dezelfde kant op', 'Hij ontstaat als iemand met opzet iets wegstreept', 'Je pakt hem aan waar genoteerd wordt'],
          answers: ['Meer gegevens laten hem niet verdwijnen', 'De afwijking gaat telkens dezelfde kant op', 'Je pakt hem aan waar genoteerd wordt'],
          why: 'Een vaste afwijking blijft staan hoeveel je ook verzamelt, en opzet is er meestal niet bij. Je verandert iets aan het noteren.',
        },
        {
          q: 'Operators schrijven zelf op wanneer en waarom de machine stilstond. Dat kan op drie manieren misgaan: iets vergeten, schatten of verkeerd kiezen. Koppel elk voorbeeld aan wat er misgaat.',
          kind: 'match',
          pairs: [
            ['Een stop van twee minuten staat nergens', 'Vergeten'],
            ['Om twee uur vult iemand de ochtend uit zijn hoofd in', 'Schatten'],
            ['Uit gewoonte wordt “overig” aangeklikt', 'Kiezen'],
          ],
          why: 'Wat er misgaat, zegt ook wat je verandert. Wordt een stop vergeten, maak opschrijven dan makkelijker. Wordt er geschat, laat dan eerder invullen. Klikt iemand uit gewoonte iets aan, dan helpt een kortere en duidelijkere lijst met redenen.',
        },
        {
          q: 'Een collega zegt: “De operators vullen de tijden verkeerd in.” Wat is het beste antwoord?',
          options: ['Dan vragen we ze om de tijden voortaan nauwkeuriger in te vullen', 'Laten we uitzoeken welke operator de tijden het vaakst verkeerd heeft', 'Laten we kijken wanneer ze invullen en wat dat met de tijden doet', 'Dan tellen we bij de tijden een vaste toeslag van tien procent op'],
          answer: 'Laten we kijken wanneer ze invullen en wat dat met de tijden doet',
          why: 'Vaak ligt het aan het moment en het formulier. Een oproep tot nauwkeurigheid verandert daar niets aan, een toeslag is gegokt en een schuldige zoeken maakt mensen voorzichtig.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen netbeheerder vullen monteurs op vrijdag hun reistijd van de week in, in hele uren. Je teamleider wil die cijfers gebruiken voor de nieuwe planning en zegt: “Het zijn honderden regels, dus het middelt wel uit.”',
        ask: 'Wat zeg je?',
        model: 'Veel regels helpen tegen toevallige verschillen, niet tegen een fout die één kant op gaat. Hele uren op vrijdag wijzen op schatten, en ik weet nog niet welke kant op. Zullen we een week lang een paar ritten op de dag zelf noteren en die ernaast leggen? Dat ligt niet aan de monteurs, zo is het invullen nu geregeld.',
        rubric: [
          'Legt uit dat meer regels een vaste afwijking niet weghalen',
          'Stelt een kleine controle voor om de richting te zien',
          'Maakt de monteurs niet verdacht',
        ],
        pushback: {
          lines: [
            'Je zegt dus dat mijn monteurs niet kunnen schatten.',
            'Voor een week extra noteren krijg ik ze niet mee.',
          ],
          model: 'Nee, na een week schat iedereen grof, ik ook. Het gaat erom welke kant het op valt. Laten we het klein houden: een paar ritten, vertrek en aankomst, en daarna zien zij wat het voor hun planning betekent. Wie van hen zou het willen proberen?',
          rubric: [
            'Zegt dat grof schatten gewoon is',
            'Houdt de controle klein',
            'Laat zien wat de monteurs eraan hebben',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een half jaar extra gegevens een vaste afwijking niet weghaalt.',
      terms: [
        { term: 'Vaste afwijking', def: 'Een afwijking die steeds dezelfde kant op gaat (bias).' },
        { term: 'Ruis', def: 'Toevallige verschillen die de ene keer hoger en de andere keer lager uitvallen.' },
      ],
    },
    {
      id: 'perf.data.twoway',
      gist: 'Controleer een cijfer van het systeem naar de vloer en van de vloer naar het systeem; de tweede weg vindt wat ontbreekt.',
      title: 'Een cijfer in twee richtingen controleren',
      pre: [
        {
          q: 'Je controleert of het systeem klopt. Je pakt regels uit het systeem en gaat bij elke regel na wat er echt is gebeurd. Welke fout vind je zo nooit, hoeveel regels je ook nakijkt?',
          options: ['Dat een klus per ongeluk twee keer in het systeem is gezet', 'Dat de eindtijd van een klus verkeerd is ingevoerd', 'Dat een klus gereed staat terwijl er nog aan gewerkt wordt', 'Dat er werk is gedaan dat nooit in het systeem is gekomen'],
          answer: 'Dat er werk is gedaan dat nooit in het systeem is gekomen',
          why: 'Je begint steeds bij een regel. Werk dat er nooit in kwam, heeft geen regel om bij te beginnen.',
        },
      ],
      parts: [
        {
          id: 'back',
          title: 'Van systeem naar vloer',
          teach: [
            'Deze controle staat ook in de les Waarom data kunnen liegen: pak een paar regels uit het systeem en ga na of het zo is gebeurd. Dat is de eerste richting, van systeem naar vloer. Zo vind je regels die niet kloppen: een verkeerde tijd, een dubbele melding, een klus die gereed staat terwijl er nog aan gewerkt wordt.\n\nWat nooit is ingevoerd, vind je zo niet. Je begint immers bij wat er al staat.',
          ],
          why: [
            'Een regel in het systeem lijkt een feit. Pas naast de werkelijkheid zie je of hij dat is.',
          ],
          simpler: [
            'Denk aan je boodschappenbon. Je loopt elke regel na: ligt dit echt in je tas? Zo vind je een artikel dat dubbel is aangeslagen, maar niet wat de kassa vergat.',
          ],
          ask: ['r0'],
        },
        {
          id: 'missing',
          title: 'Van vloer naar systeem',
          teach: [
            'De tweede richting, van vloer naar systeem, begint op de werkplek. Kijk een tijdje mee, of pak een bron buiten het systeem, zoals een logboek, de belregistratie of een papieren werkbon. Noteer wat je ziet gebeuren en zoek daarna op of het is vastgelegd. Wat je niet terugvindt, is wat ontbreekt.',
            'In de tabel zie je per richting waar je begint, wat je opzoekt en wat je vindt. Houd het klein, bijvoorbeeld een halve dienst. Zeg vooraf dat je de registratie controleert en niet de mensen. Accountants controleren ook in twee richtingen; dat we dit op cijfers van de werkvloer toepassen, is onze eigen vertaling.',
          ],
          why: [
            'Deze richting start bij wat echt gebeurt. Daardoor kan iets opduiken dat in geen enkele lijst staat.',
            'Zonder uitleg voelt meekijken als toezicht. Dan gedraagt iedereen zich anders en controleer je een toneelstuk.',
          ],
          simpler: [
            'Denk aan gasten bij een feest. Je kijkt wie er binnen staat en zoekt hun naam op de lijst. Zo vind je wie er wel is, maar nooit is genoteerd.',
            'Denk aan een rijles. De instructeur zegt van tevoren dat hij op je spiegels let. Dan weet je waar het om gaat en hoef je niet bang te zijn.',
          ],
          pictures: [{ id: 'perf.data.twoway.directions', alt: 'Tabel met de twee richtingen: waar je begint, wat je opzoekt en wat je vindt.' }],
          ask: ['r1', 'c2'],
        },
        {
          id: 'lean',
          title: 'Welke kant op',
          teach: [
            'Noteer bij elk verschil welke kant het op gaat. Ontbreken er stops, dan is de stilstand op het bord te laag. Staat een klus dubbel, dan is het aantal te hoog. In een totaal is twee kanten op minder erg dan één kant.\n\nBij een kleine steekproef (een deel van de gevallen) lees je de richting, niet een scherp percentage. Noteer wat je vond, met het aantal, zoals: 3 van de 12 geziene stops niet ingevoerd.', 'Klopt een cijfer niet, vertel het dan je eigen projectleider en overleg wie het meldt aan degene die het cijfer beheert. Verander zelf niets in het systeem; wie dat mag, staat in de les Wie mag een cijfer aanpassen? Maak er geen verwijt van aan wie invoert.'
          ],
          why: [
            'De richting zegt of het cijfer op het bord mooier of slechter is dan het werk. Dat heb je nodig om het te lezen.', 'Zo komt de fout bij iemand die er iets mee kan. Wie zelf stil aanpast, laat niemand zien dat het cijfer niet klopte.'
          ],
          simpler: [
            'Denk aan de kassa tellen aan het eind van de dag. De ene keer een euro te veel, de andere keer te weinig: dat valt mee. Is er elke keer te weinig, dan wil je weten waar het geld blijft.', null
          ],
          example: {
            kind: 'worked',
            text: 'Oefenvoorbeeld bij een verzonnen onderdelenfabrikant: de stilstand van lijn 3.\n\nVan systeem naar vloer: tien regels nagevraagd, negen kloppen, één staat dubbel.\nVan vloer naar systeem: een ochtend meegekeken, twaalf stops gezien, negen teruggevonden. De drie die ontbreken duurden elk een paar minuten.\n\nDe dubbele regel maakt het cijfer iets te hoog, de gemiste korte stops maken het te laag. Na overleg met je projectleider vraag je wie het cijfer beheert om erbij te zetten: korte stops ontbreken.',
          },
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'again',
          title: 'Af en toe herhalen',
          teach: [
            'Een controle geldt voor het moment waarop je hem doet. Daarna verandert er van alles: een nieuwe ploeg, een ander formulier, drukte, of een cijfer dat opeens belangrijk wordt. Herhaal de controle daarom af en toe, bijvoorbeeld eens per kwartaal en na zo’n verandering. Spreek af wie het doet.\n\nKies telkens andere momenten, ook eens de nachtdienst of een drukke dag.',
          ],
          why: [
            'De manier van noteren verandert langzaam, zonder dat iemand het merkt. Wie een jaar niet kijkt, stuurt op een beeld van toen.',
          ],
          simpler: [
            'Denk aan de banden van een auto. Eén keer oppompen is niet genoeg. Je kijkt af en toe, en zeker voor een lange rit of na een klap tegen de stoeprand.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben het gecheckt, wat erin staat klopt.”',
      recall: [
        {
          q: 'Je pakt tien meldingen uit het storingssysteem en belt de monteurs. Negen zijn zo gebeurd, één staat er twee keer in. Wat heb je daarmee gecontroleerd?',
          options: ['Of de storingen die er waren in het systeem terechtkwamen', 'Of wat in het systeem staat ook echt zo is gebeurd', 'Of de monteurs hun meldingen op tijd afsluiten', 'Of het systeem oude meldingen bewaart'],
          answer: 'Of wat in het systeem staat ook echt zo is gebeurd',
          why: 'Je ging van een regel naar het werk. Een storing die nooit is gemeld, zat niet bij je tien.',
        },
        {
          kind: 'best',
          q: 'Bij een netbeheerder worden spoedklussen telefonisch gemeld. Daarna moet iemand ze in het systeem zetten. Welke controle vindt het beste de spoedklussen die in het systeem ontbreken?',
          options: ['Een paar spoedklussen uit het systeem nabellen bij de monteur', 'Het aantal spoedklussen vergelijken met dat van vorig jaar', 'De monteurs vragen of hun spoedklussen goed in het systeem staan', 'De lijst met binnengekomen telefoontjes naast het systeem leggen'],
          answer: 'De lijst met binnengekomen telefoontjes naast het systeem leggen',
          close: 'De monteurs vragen of hun spoedklussen goed in het systeem staan',
          why: 'De telefoonlijst ontstaat buiten het systeem, dus je ziet ook de klus die er nooit in kwam. Vragen helpt als er geen tweede bron is, maar op iemands geheugen kun je niet bouwen. Een zoekgeraakte sok vind je ook niet door in de la te kijken: je begint bij de was.',
        },
        {
          q: 'Je vergelijkt een ochtend lang wat je ziet met het bord. Vier korte stops staan er niet op, en één stop staat er dubbel op. Wat meld je het beste aan de teamleider?',
          options: ['De stilstand is waarschijnlijk hoger dan het bord laat zien', 'Het bord klopt niet, dus we kunnen het voorlopig niet gebruiken', 'Er staan er vier te weinig en één te veel op, dus het valt mee', 'De operators voeren stops slordig in, dus daar moeten we iets van zeggen'],
          answer: 'De stilstand is waarschijnlijk hoger dan het bord laat zien',
          why: 'Er missen vier stops en er is er maar één te veel, dus het bord is te gunstig. Weet hij welke kant het op wijkt, dan kan hij het bord nog steeds gebruiken en korte stops makkelijker laten invoeren. Verwijten maken levert alleen minder meldingen op.',
        },
        {
          q: 'In maart heb je nagekeken of de tijden die een ploeg noteert kloppen. Daarna komt er een nieuwe ploeg, met een ander formulier. Wat doe je met de uitkomst van maart?',
          options: ['Die uitkomst blijft gelden, want de controle is al gedaan', 'Die vervalt, en het cijfer gaat tot volgend jaar van het bord', 'Je controleert opnieuw, want de manier van noteren is anders', 'Je telt de fout van maart voortaan bij de nieuwe cijfers op'],
          answer: 'Je controleert opnieuw, want de manier van noteren is anders',
          why: 'Een andere ploeg en een ander formulier kunnen andere fouten geven. De oude uitkomst zegt daar niets over.',
        },
      ],
      practice: [
        {
          q: 'Je wilt weten of alles wat op de werkplek gebeurt ook in het systeem komt. Zet de stappen van die controle in de goede volgorde.',
          kind: 'order',
          items: ['Vertel de ploeg wat je gaat doen en waarom', 'Kijk een halve dienst mee en noteer wat er gebeurt', 'Zoek wat je noteerde op in het systeem', 'Schrijf op wat daar ontbreekt en welke kant het cijfer op wijkt'],
          why: 'Vertel het eerst, anders denkt de ploeg dat je hén controleert en werkt ze misschien anders dan normaal. Daarna heb je je eigen aantekeningen nodig om iets op te zoeken. Pas na dat opzoeken weet je wat er ontbreekt, en of het cijfer te hoog of te laag is.',
        },
        {
          q: 'Je maakt cijfers over klussen en stilstand en vindt drie soorten fouten in de gegevens. Koppel elke fout aan wat die met het cijfer doet.',
          kind: 'match',
          pairs: [
            ['Een klus staat twee keer in het systeem', 'Het aantal klussen is te hoog'],
            ['Korte stops zijn niet ingevoerd', 'De stilstand is te laag'],
            ['Een eindtijd is soms vroeger, soms later dan echt', 'De duur wijkt naar twee kanten af'],
          ],
          why: 'Dubbel telt op, gemist haalt weg, en schatten gaat beide kanten op.',
        },
        {
          q: 'Je vermoedt dat niet alle storingen en klussen in het onderhoudssysteem staan. Waarmee kun je vinden wat erin ontbreekt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Meekijken op de werkplek', 'Het logboek van de storingsdienst', 'Een grafiek van het systeem over een jaar', 'De papieren werkbonnen van een dag', 'Een uitdraai uit hetzelfde systeem'],
          answers: ['Meekijken op de werkplek', 'Het logboek van de storingsdienst', 'De papieren werkbonnen van een dag'],
          why: 'Die drie ontstaan buiten het systeem. Een uitdraai en een grafiek laten zien wat erin zit, niet wat ontbreekt.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen netbeheerder is volgens het systeem 96 procent van de storingen binnen de afgesproken tijd verholpen. De manager zegt: “Dat hebben we vorige maand nog nagelopen: twintig meldingen, en ze klopten.”',
        ask: 'Wat zeg je?',
        model: 'Mooi, dan weten we dat wat erin staat waarschijnlijk klopt. We weten nog niet wat er niet in staat. Zal ik van één week de telefoontjes bij de storingsdienst naast het systeem leggen, om te zien of elke storing erin staat? Dat kost me een ochtend.',
        rubric: [
          'Waardeert de controle die al is gedaan',
          'Stelt voor van een bron buiten het systeem naar het systeem te gaan',
          'Houdt het klein en concreet',
        ],
        pushback: {
          lines: [
            'Waarom zou er iets niet in staan? Melden is verplicht.',
            'En als er een paar ontbreken, wat dan nog?',
          ],
          model: 'Verplicht wil niet zeggen dat het op een drukke nacht lukt, en dat is niemands schuld. Ontbreken er een paar, dan wil ik weten of het juist de lange storingen zijn, want dan is 96 te mooi. Zijn het willekeurige, dan kunnen we het cijfer met een korte toelichting gebruiken.',
          rubric: [
            'Maakt van het ontbreken geen verwijt',
            'Legt uit welke richting het cijfer op kan wijken',
            'Zegt wat je bij elke uitkomst doet',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een controle vanuit het systeem niet vindt wat ontbreekt.',
      terms: [
        { term: 'Van systeem naar vloer', def: 'Regels uit het systeem nagaan bij het werk zelf: is dit gebeurd?' },
        { term: 'Van vloer naar systeem', def: 'Wat je ziet gebeuren opzoeken in het systeem: is dit vastgelegd?' },
      ],
    },
    {
      id: 'perf.data.goodenough',
      gist: 'Leg de mogelijke fout naast het besluit: verandert de fout het besluit niet, dan is het cijfer goed genoeg.',
      title: 'Goed genoeg om op te sturen?',
      pre: [
        {
          q: 'Het bord zegt 78 procent. Onder de 90 komt er een actie. Het cijfer kan er een paar punten naast zitten. Wat betekent dat voor de actie?',
          options: ['Eerst het cijfer repareren, want met een afwijking kun je niet goed werken', 'De actie gaat door, want ook met een paar punten erbij haal je 90 niet', 'De actie wacht tot je weet hoeveel punten de afwijking groot is', 'De actie vervalt, want de afwijking kan het cijfer ook hoger maken'],
          answer: 'De actie gaat door, want ook met een paar punten erbij haal je 90 niet',
          why: 'Een paar punten veranderen hier niets aan wat je doet. Repareren mag, maar de actie hoeft er niet op te wachten.',
        },
      ],
      parts: [
        {
          id: 'beside',
          title: 'De fout naast het besluit',
          teach: [
            'Een cijfer hoeft niet perfect te zijn, wel goed genoeg voor wat je ermee doet. Stel: je hebt een actiegrens van 90, en het cijfer kan er 3 punten naast zitten.\n\nStaat er op het bord 78, dan is de echte waarde 75 tot 81. Die blijft eronder: de fout doet er niet toe. Staat er 91, dan is dat 88 tot 94. De echte waarde kan eronder liggen: de fout doet er wel toe.',
            'En een controle zonder fouten is geen bewijs. Loot 20 regels, pak niet de bovenste. Is er geen fout bij, dan kunnen er in het hele bestand nog tot ongeveer 15 van de 100 fout zijn. Over ontbrekende regels zegt dit niets. Meer in de les Meten voordat je concludeert.',
          ],
          why: [
            'Zo gaat je tijd naar de fouten die iets veranderen. Aan de andere fouten hoef je nu niets te doen.',
            'Een kleine steekproef kan fouten makkelijk missen. Niets gevonden is iets anders dan niets aan de hand.',
          ],
          simpler: [
            'Denk aan een viaduct met drie meter doorrijhoogte. Is je vrachtwagen twee meter hoog, dan maakt een centimeter niet uit. Is hij bijna drie meter, dan wil je het precies weten.',
            'Denk aan appels in een kist. Je pakt er een paar en ze zijn gaaf. Dat is goed nieuws, maar er kan onderin nog een rotte liggen.',
          ],
          pictures: [{ id: 'perf.data.goodenough.range', alt: 'Tabel: bij 78 blijft het cijfer onder de actiegrens van 90, bij 91 kan het eronder zijn.' }],
          ask: ['r0', 'c0', 'c2'],
        },
        {
          id: 'choices',
          title: 'Vier keuzes',
          teach: [
            'Je hebt vier keuzes. Gebruiken: de fout verandert het besluit niet. Gebruiken met een kanttekening: de lezer moet iets weten. Eerst repareren: de fout kan het besluit omdraaien en is te herstellen. Niet meer tonen: niet te herstellen, en het stuurt mensen verkeerd.\n\nAls adviseur stel je de keuze voor; wie het cijfer beheert, beslist. Niet meer tonen is ook een keuze: een cijfer dat blijft staan, blijft meewegen.',
          ],
          why: [
            'Zonder de vier keuzes blijft het bij “de data kloppen niet”, en gebeurt er niets of gaat alles gewoon door.',
          ],
          simpler: [
            'Denk aan een benzinemeter die raar doet. Je kunt erop vertrouwen, onthouden dat hij te veel aangeeft, hem laten maken, of er niet meer op letten en de kilometers tellen.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'note',
          title: 'Een kanttekening schrijven',
          teach: [
            'Een goede kanttekening zegt drie dingen: wat er mis kan zijn, welke kant het cijfer op wijkt en wat dat voor het besluit betekent. Bijvoorbeeld: “Korte stops ontbreken, dus de echte stilstand is hoger. Lijn 3 zit al boven de grens, dus aan het besluit om hem aan te pakken verandert dat niets.”\n\nZet hem bij het cijfer zelf, niet in een bijlage. “Data kunnen onnauwkeurig zijn” helpt niemand.',
          ],
          why: [
            'De lezer beslist met wat hij ziet. Staat de waarschuwing ergens anders, dan beslist hij zonder.',
          ],
          simpler: [
            'Denk aan een briefje op een koffieautomaat. “Kan stuk zijn” zegt weinig. “Geeft geen wisselgeld, betaal gepast” vertelt je wat er mis is en wat je moet doen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'engineer',
          title: 'Vragen aan de engineer',
          teach: [
            'Komt het cijfer van een meetmiddel, zoals een schuifmaat of een sensor, dan ben jij niet de expert. Stel vragen. Wanneer is het meetmiddel voor het laatst gecontroleerd? Komen twee mensen bij hetzelfde product op dezelfde waarde uit? Hoe groot is de meetfout vergeleken met de marge waarop we beslissen?\n\nWat de antwoorden technisch betekenen, legt de engineer uit. Meer in de les Meetsysteemanalyse voorbij het kopgetal.',
          ],
          why: [
            'Met deze vragen help je hem de fout naast het besluit te leggen, zonder dat jij zijn vak overneemt.',
          ],
          simpler: [
            'Denk aan de garage. Je hoeft de motor niet te snappen om te vragen wanneer dit is nagekeken, hoe zeker ze zijn en of het uitmaakt voor je reis.',
          ],
          ask: ['r3'],
        },
        {
          id: 'five',
          title: 'Vijf vragen bij elk cijfer',
          teach: [
            'Laat iemand je een cijfer zien, stel dan vijf vragen.\n\n1. Waar komt het vandaan?\n2. Wat telt mee, en wat niet?\n3. Wat ontbreekt?\n4. Naar welke kant zou een fout het cijfer trekken?\n5. Welk besluit hangt eraan, en zou de fout dat besluit veranderen?\n\nDit is een handige lijst uit de praktijk, niet in onderzoek getest. Hoe je een cijfer controleert dat je zelf naar het bord stuurt, staat in de les Wie is eigenaar van de definitie? van de module Indicatoren die sturen.',
          ],
          why: [
            'De laatste vraag maakt de andere vier nuttig: een fout doet ertoe als hij verandert wat je doet.',
          ],
          simpler: [
            'Denk aan een tweedehands auto kopen. Je vraagt waar hij vandaan komt, wat erbij zit, wat ontbreekt, wat mooier lijkt dan het is en of dat je keuze verandert.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een onderhoudsmanager laat zien: 92 procent van het preventief onderhoud is op tijd. Zakt het onder de 90, dan vraagt hij extra mensen. Je ontdekt dat een klus met een verschoven datum als op tijd telt, en dat dit om ongeveer 5 van de 100 klussen gaat.',
            ask: 'Welke van de vier keuzes past, en wat zet je in de kanttekening?',
            reveal: 'Eerst repareren: tel voortaan met de eerste geplande datum. Tot die tijd gebruik je het met een kanttekening. Waren die 5 klussen allemaal te laat, dan is het 87 en niet 92.\n\n“Klussen met een verschoven datum tellen nu als op tijd. Het echte cijfer kan rond 87 liggen, onder de grens van 90. Besluit nog niet dat er geen extra mensen nodig zijn.”',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “De cijfers kloppen niet helemaal, maar het is wat we hebben.”',
      recall: [
        {
          q: 'Komt levering op tijd onder de 95 procent, dan grijpt het team in. Het bord zegt nu 96, maar dat cijfer kan er een paar punten naast zitten. Wat zeg je tegen het team?',
          options: ['96 is boven de grens, dus er hoeft nu niets te gebeuren', 'Er zit een fout in het cijfer, dus je kunt er niets mee besluiten', 'Een paar punten is weinig, dus behandel 96 als een vaste uitkomst', 'Het echte cijfer kan onder de 95 liggen, zoek uit of 96 te hoog is'],
          answer: 'Het echte cijfer kan onder de 95 liggen, zoek uit of 96 te hoog is',
          why: 'Is het cijfer twee punten te hoog, dan is het echt 94 en moet het team ingrijpen. De fout kan het besluit dus omdraaien. Had er 80 gestaan, dan maakten een paar punten niets uit: dan grijp je toch in.',
        },
        {
          q: 'Een team kiest welk werk eerst gaat met een overzicht van de wachttijd per ploeg. Van één ploeg ontbreken de gegevens, en die komen ook niet meer. Wat doe je met het overzicht?',
          options: ['Niet meer laten zien, en het team vertellen waarom het weg is', 'Blijven gebruiken, want een deel van de cijfers is beter dan niets', 'Laten zien met een voetnoot, en er de volgorde mee blijven bepalen', 'Zelf een schatting invullen voor de ploeg die ontbreekt'],
          answer: 'Niet meer laten zien, en het team vertellen waarom het weg is',
          why: 'Het team ziet niet hoelang het werk van die ploeg wacht, dus dat komt achteraan te liggen terwijl het misschien haast heeft. Een voetnoot lost dat niet op: mensen lezen het overzicht en kiezen er toch mee. Een eigen schatting ziet eruit als een meting en stuurt net zo goed verkeerd.',
        },
        {
          q: 'Op het bord komt te staan hoeveel uur de lijn deze week stilstond. Korte stops voert niemand in. Welke zin zet je bij het cijfer, zodat de lezer het goed begrijpt?',
          options: ['De gegevens over stilstand kunnen op onderdelen onnauwkeurig zijn', 'Aan het invoeren van korte stops wordt op dit moment hard gewerkt', 'Korte stops ontbreken, de echte stilstand ligt dus hoger dan dit', 'Dit cijfer komt uit het storingssysteem, uitdraai van maandag'],
          answer: 'Korte stops ontbreken, de echte stilstand ligt dus hoger dan dit',
          why: 'De lezer weet nu wat er mist en dat de echte stilstand hoger is. Dat er “onnauwkeurigheden” zijn of dat er hard aan gewerkt wordt, helpt hem niet: hij weet dan nog niet of het cijfer te hoog of te laag is.',
        },
        {
          q: 'Een engineer meet een onderdeel op. Eén maat valt 0,1 millimeter binnen de grens. Is hij in werkelijkheid groter dan die grens, dan moet het onderdeel worden afgekeurd. Welke vraag stel je de engineer?',
          options: ['Kun je de maat nog eens nemen, tot hij ruim binnen de grens valt?', 'Hoeveel kan je meting ernaast zitten: meer of minder dan 0,1 millimeter?', 'Kunnen we de grens iets ruimer zetten, zodat het onderdeel erin past?', 'Weet je zeker dat de operator dit onderdeel wel goed heeft gemaakt?'],
          answer: 'Hoeveel kan je meting ernaast zitten: meer of minder dan 0,1 millimeter?',
          why: 'Kan de meting er meer dan 0,1 millimeter naast zitten, dan weet je niet of het onderdeel goed is. Hoeveel een meting ernaast kan zitten, heet de meetfout. Opnieuw meten tot het past of de grens verschuiven maakt het onderdeel niet beter.',
        },
        {
          q: 'Een leverancier toont 99 procent op tijd en jij moet beslissen of je erop kunt bouwen. Welke vraag levert het meest op?',
          options: ['Op hoeveel leveringen van dit jaar is dit cijfer gebaseerd?', 'Tellen jullie per maand op dezelfde manier?', 'Wie bij jullie heeft dit cijfer berekend en nagekeken?', 'Wat telt er mee, en welke leveringen vallen erbuiten?'],
          answer: 'Wat telt er mee, en welke leveringen vallen erbuiten?',
          why: 'Misschien tellen leveringen die op verzoek zijn verschoven niet mee, of alleen de hele orders. Dan zegt 99 procent weinig over wat jij gaat krijgen. Het aantal en de rekenaar zijn ook goed om te weten, maar die laten zo’n uitzondering niet zien.',
        },
      ],
      practice: [
        {
          q: 'Een cijfer mag niet onder de 90 komen, anders moet er iets gebeuren. Door meetfouten weet je alleen tussen welke waarden het echte cijfer ligt. Bij welke uitkomsten maakt die fout uit voor het besluit? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['67 tot 73', '85 tot 91', '89 tot 95', '94 tot 100', '88 tot 94'],
          answers: ['85 tot 91', '89 tot 95', '88 tot 94'],
          why: 'In die drie ligt de grens van 90 binnen wat mogelijk is. De andere liggen er in hun geheel onder of boven.',
        },
        {
          q: 'Een cijfer waar een team op stuurt blijkt niet helemaal te kloppen. Wat je met het cijfer doet, hangt af van hoe erg dat is. Koppel elke toestand aan de juiste keuze.',
          kind: 'match',
          pairs: [
            ['De afwijking verandert het besluit niet', 'Gebruiken'],
            ['De lezer moet iets weten om het goed te lezen', 'Gebruiken met een kanttekening'],
            ['De fout kan het besluit omdraaien en is te herstellen', 'Eerst repareren'],
            ['Niet te herstellen en stuurt de verkeerde kant op', 'Niet meer tonen'],
          ],
          why: 'Blijft het besluit hetzelfde, dan kun je het cijfer gebruiken. Kan een lezer het verkeerd begrijpen, dan helpt een kanttekening. Draait het besluit misschien om, dan repareer je eerst. Lukt dat niet en stuurt het cijfer het team verkeerd, dan is geen cijfer beter.',
        },
        {
          q: 'Je hebt 20 willekeurig gekozen werkbonnen nagekeken en geen fout gevonden. Wat zeg je het beste tegen de manager?',
          options: ['We vonden niets, maar een deel van de bonnen kan nog fout zijn', 'De registratie is hiermee bewezen goed, nakijken kan stoppen', 'Twintig bonnen zeggen niets, we moeten de hele stapel nakijken', 'Het percentage fouten is nul, dat kunnen we zo op het bord zetten'],
          answer: 'We vonden niets, maar een deel van de bonnen kan nog fout zijn',
          why: 'Twintig goede bonnen is goed nieuws, maar geen bewijs. Stel dat één op de twintig bonnen fout is. Dan trek je nog ruim één op de drie keer twintig goede. Of twintig genoeg is, hangt af van wat je met het cijfer gaat besluiten.',
        },
        {
          q: 'Een collega meldt: “90 procent van de klachten is binnen een week opgelost.” Welke vragen helpen je beslissen of je erop kunt sturen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Welk besluit neem je met dit percentage?', 'Is het hoger dan het cijfer van vorige maand?', 'Welke klachten tellen niet mee?', 'Hebben andere afdelingen ook zo’n cijfer?', 'Zijn er klachten die niet in het systeem komen?'],
          answers: ['Welk besluit neem je met dit percentage?', 'Welke klachten tellen niet mee?', 'Zijn er klachten die niet in het systeem komen?'],
          why: 'Wat meetelt, wat ontbreekt en welk besluit eraan hangt zeggen of je erop kunt sturen. Een vergelijking zegt dat niet.',
        },
      ],
      situation: {
        scene: 'Een plantmanager wil maandag besluiten of lijn 2 extra onderhoud krijgt. Volgens het bord draaide de lijn 89 procent van de geplande tijd, berekend uit de ingevoerde stops. Onder de 85 komt er onderhoud bij. Je weet dat korte stops niet worden ingevoerd.',
        ask: 'Wat zeg je tegen hem?',
        model: '89 lijkt boven de grens, maar korte stops staan er niet in, dus de lijn draaide minder dan dat. Ik weet nog niet hoeveel. Zullen we deze week een halve dienst meekijken voor u maandag beslist? Lukt dat niet, dan vraag ik wie het bord beheert om erbij te zetten: hooguit 89, mogelijk onder 85.',
        rubric: [
          'Legt de fout naast de grens en het besluit',
          'Zegt welke kant de fout op gaat',
          'Kiest wat er met het cijfer gebeurt en maakt dat concreet',
        ],
        pushback: {
          lines: [
            'Het staat op 89, dat is boven 85. Klaar.',
            'Dan vertrouw ik geen enkel cijfer meer van jullie.',
          ],
          model: '89 is wat is ingevoerd, en de gemiste stops halen het omlaag. Het cijfer is niet waardeloos: lees het als bovengrens. Blijken de korte stops samen weinig, dan heb jij gelijk en verandert er niets. Zullen we dat woensdag samen bekijken?',
          rubric: [
            'Legt uit wat het cijfer wel zegt',
            'Zegt wanneer de manager gelijk heeft',
            'Stelt een vast moment voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer een fout in een cijfer ertoe doet.',
      terms: [
        { term: 'Kanttekening', def: 'Een korte zin bij een cijfer die zegt hoe je het moet lezen.' },
        { term: 'Meetmiddel', def: 'Een instrument waarmee je meet, zoals een schuifmaat of een sensor.' },
        { term: 'Actiegrens', def: 'Een afgesproken waarde waarbij je iets gaat doen.' },
      ],
    },
    {
      id: 'perf.data.ratings',
      gist: 'Een score is een oordeel met een getal; kijk wie oordeelde en wie niet antwoordde voor je er een doel aan hangt.',
      title: 'Scores, oordelen en enquêtes',
      pre: [
        {
          q: 'De netheidsscore van een afdeling steeg van 3 naar 4. In dezelfde maand kwam er een nieuwe auditor. Wat kun je zeggen?',
          options: ['De werkplek is beter geworden, want een 4 is hoger dan een 3', 'De nieuwe auditor is milder, dus de score is ongeldig', 'Je weet niet of het werk of de beoordelaar is veranderd', 'De stijging is te klein om er iets over te kunnen zeggen'],
          answer: 'Je weet niet of het werk of de beoordelaar is veranderd',
          why: 'Twee dingen veranderden tegelijk. Welke van de twee de score verschoof, zie je aan het getal niet.',
        },
      ],
      parts: [
        {
          id: 'judged',
          title: 'Een oordeel met een cijfer',
          teach: [
            'Sommige cijfers tel je niet, die geef je: een auditscore, tevredenheid, een risicoscore. Iemand kijkt, oordeelt en kiest een getal. Een 5S-score (hoe netjes en overzichtelijk een werkplek is) is zo’n cijfer.\n\nHet getal ziet er hard uit, maar er zit een mens tussen. Vraag bij zo’n score: wie gaf hem, volgens welke omschrijving en wanneer? Zonder die drie weet je weinig over wat het getal betekent.',
          ],
          why: [
            'Een 3,4 nodigt uit tot rekenen en vergelijken, terwijl hij begonnen is als iemands indruk.',
          ],
          simpler: [
            'Denk aan een cijfer voor een restaurant. De een geeft een acht voor hetzelfde bord waar de ander een zes voor geeft. Wie het gaf, hoort bij het cijfer.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'scorer',
          title: 'Ander mens, andere score',
          teach: [
            'Verandert een score, dan kan het werk anders zijn, of de beoordelaar. Laat twee mensen dezelfde plekken los van elkaar scoren. In de tekening (een verzonnen voorbeeld) scoort beoordelaar B overal hoger dan beoordelaar A. Na een wissel van beoordelaar zegt een sprong dan weinig.\n\nTest dit op de plek zelf; hoe groot het verschil daar is, weet je pas na de test. Hoe je dat test, staat in de les Zeggen twee mensen hetzelfde?',
            'Maak de omschrijving scherper: wat zie je bij een 2 en wat bij een 4? Oefen samen op dezelfde plek en bespreek de verschillen. Noteer bij elke score wie hem gaf.',
          ],
          why: [
            'Zolang twee mensen hetzelfde anders scoren, meet je voor een deel de beoordelaar.',
            'Met dezelfde voorbeelden in het hoofd komen mensen dichter bij elkaar, en zie je later wie er scoorde.',
          ],
          simpler: [
            'Denk aan twee juryleden bij het schoonspringen. Geeft de een steevast hoger, dan hangt de uitslag ervan af wie er zit. Daarom spreken ze vooraf af wat een mooie sprong is.',
            'Denk aan de was sorteren. “Vies” betekent voor de een iets anders dan voor de ander, tot je samen een paar stukken bekijkt en afspreekt wat in welke mand gaat.',
          ],
          pictures: [{ id: 'perf.data.ratings.scorers', alt: 'Liggende staven: vier werkplekken, door twee beoordelaars gescoord. Beoordelaar B scoort bij elke plek hoger.' }],
          ask: ['r1', 'r2'],
        },
        {
          id: 'silent',
          title: 'Wie antwoordde niet',
          teach: [
            'Een lage respons (het deel dat invulde) maakt een uitkomst niet vanzelf vertekend, een hogere sluit vertekening niet uit. Ze komt wel vaak voor. Dit komt van Groves (2006), over huishoudonderzoek in de VS. Personeels- en klantenenquêtes zo lezen is onze eigen stap.\n\nVraag daarom: wie ontbreekt, en zou die anders antwoorden? Denk aan de nachtploeg of klanten die al weg zijn.',
          ],
          why: [
            'Vertekening ontstaat als de zwijgers anders denken dan de invullers. Het percentage zelf zegt niet of dat zo is.',
          ],
          simpler: [
            'Denk aan vragen of het feest leuk was aan wie er om middernacht nog is. Wie vroeg naar huis ging, telt niet mee, en die had misschien iets anders gezegd.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'talk',
          title: 'Gesprek of doel',
          teach: [
            'Zo’n score opent goed een gesprek: wat zag de auditor, wat vindt het team, wat verandert er? Als afrekendoel is hij zwakker. Dan gaat het lonen om de beoordelaar te kiezen, vlak voor de audit op te ruimen of tevreden klanten te vragen.\n\nPraktijkregel: maak er pas een doel van als beoordelaars het eens zijn, de omschrijving vastligt en er iets telbaars naast staat. Wat er gebeurt als een cijfer een doel wordt, staat in de les Als het cijfer het doel wordt van de module Gedrag en prikkels.',
          ],
          why: [
            'Een oordeel is makkelijker te beïnvloeden dan een telling. Hoe meer er van afhangt, hoe meer dat gaat spelen.',
          ],
          simpler: [
            'Denk aan een rapportcijfer voor netheid van een kinderkamer. Als praatje werkt het prima. Hangt er zakgeld aan, dan verdwijnt de rommel onder het bed.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. De directie wil de tevredenheidsscore van de onderhoudsdienst tot doel maken: gemiddeld een 8. Nu is het een 7,4, met 30 procent respons, vooral van afdelingen met weinig storingen.',
            ask: 'Wat adviseer je?',
            reveal: 'Nog geen doel. Zoek eerst uit wie niet antwoordde, vooral de afdelingen met veel storingen. Gebruik de score nu als start van een gesprek met die afdelingen, en zet ernaast wat je kunt tellen, zoals storingen die terugkomen.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zijn van een 2,8 naar een 3,9 gegaan.”',
      recall: [
        {
          q: 'De risicoscore van een klus zakt na een overleg van 12 naar 6. Wat wil je weten voor je dat als verbetering meldt?',
          options: ['Of de score van 6 onder het gemiddelde van vorig jaar ligt', 'Wat er aan het werk is veranderd, en wie de score heeft gegeven', 'Of de klus sindsdien ook in het systeem als gereed is gemeld', 'Hoe lang het overleg duurde en wie de afspraken heeft genoteerd'],
          answer: 'Wat er aan het werk is veranderd, en wie de score heeft gegeven',
          why: 'Een risicoscore is een oordeel. Is er aan het werk niets veranderd, dan is alleen het oordeel verschoven.',
        },
        {
          q: 'Twee auditors geven een score van 1 tot 5 voor hoe netjes een werkplek is. Sam geeft een lijn een 4, Noor geeft dezelfde lijn diezelfde ochtend een 2. Wat is het beste voorstel?',
          options: ['Het gemiddelde van de twee nemen en dat als score melden', 'Voortaan Sam laten scoren, want die is het meest op de vloer', 'De scores schrappen, want iedereen kijkt toch anders naar netheid', 'Samen een plek beoordelen en beter omschrijven wat een 2 of een 4 is'],
          answer: 'Samen een plek beoordelen en beter omschrijven wat een 2 of een 4 is',
          why: 'De lijn was die ochtend voor allebei hetzelfde. Dus verstaan ze iets anders onder een 2 en een 4. Spreken ze dat samen af, dan komen de scores dichter bij elkaar. Een gemiddelde verbergt het verschil, en de volgende keer is het er weer.',
        },
        {
          q: 'Sinds kort geeft een andere auditor de netheidsscores van de werkplekken. Meteen liggen de scores van alle afdelingen een punt hoger. Welke uitleg is het voorzichtigst?',
          options: ['De nieuwe auditor scoort mogelijk ruimer, dus vergelijk niet zomaar', 'De afdelingen hebben tegelijk opgeruimd, dus dat mag gevierd worden', 'De oude auditor was te streng, dus tel bij zijn scores een punt op', 'De sprong is toeval en zal volgende maand vanzelf weer verdwijnen'],
          answer: 'De nieuwe auditor scoort mogelijk ruimer, dus vergelijk niet zomaar',
          why: 'Een sprong bij de hele groep tegelijk past bij een andere beoordelaar. Zeker weet je het pas als beide dezelfde plekken scoren.',
        },
        {
          kind: 'best',
          q: 'Een klantenquête heeft een respons van 80 procent en geeft een 8,2. Wat zeg je het beste tegen de directie?',
          options: ['Met 80 procent is de 8,2 betrouwbaar genoeg om op te sturen', 'Zonder volledige respons mag de uitkomst niet op het bord komen', 'Kijk eerst wie de andere 20 procent zijn en of die anders denken', 'Als de respons hoger is dan vorig jaar, kun je op de 8,2 gaan bouwen'],
          answer: 'Kijk eerst wie de andere 20 procent zijn en of die anders denken',
          close: 'Met 80 procent is de 8,2 betrouwbaar genoeg om op te sturen',
          why: 'Je weet nog niet wie er zwijgt. Zijn dat juist de ontevreden klanten, dan is 8,2 te mooi. Een respons van 80 procent is hoog, en erop sturen is goed zodra je hebt gezien dat de anderen er niet anders over denken.',
        },
        {
          q: 'Een manager wil teamleiders een doel geven op de netheidsscore van hun eigen afdeling. Wat is het beste voorstel?',
          options: ['Het doel invoeren en de teamleiders elkaars afdeling laten scoren', 'Eerst zorgen dat beoordelaars hetzelfde scoren, dan pas een doel', 'De scores schrappen, want een oordeel is geen cijfer om op te sturen', 'Het doel invoeren met een hogere norm, zodat opruimen meer loont'],
          answer: 'Eerst zorgen dat beoordelaars hetzelfde scoren, dan pas een doel',
          why: 'Geeft de ene beoordelaar een 2 en de andere een 4, dan hangt het van de beoordelaar af of je het doel haalt. Laat je teamleiders elkaar scoren, dan kunnen ze elkaar matsen of juist dwarszitten. Een hogere norm maakt het oordeel niet eerlijker.',
        },
      ],
      practice: [
        {
          q: 'Welke cijfers zijn vooral een oordeel van iemand? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het tevredenheidscijfer van een klant', 'Het aantal gemelde storingen', 'De ernst die iemand aan een melding geeft', 'De risicoscore van een klus', 'De auditscore van een werkplek'],
          answers: ['Het tevredenheidscijfer van een klant', 'De ernst die iemand aan een melding geeft', 'De risicoscore van een klus', 'De auditscore van een werkplek'],
          why: 'Tevredenheid, ernst, risico en een auditscore zijn cijfers die iemand kiest. Een ander kan in hetzelfde geval een ander cijfer geven. Storingen tel je. Ook daarbij kan iets misgaan, maar het aantal hangt niet af van wat iemand ervan vindt.',
        },
        {
          q: 'Een score voor netheid en een enquête over tevredenheid zijn meningen van mensen, in een getal. Koppel elke situatie aan wat je dan doet.',
          kind: 'match',
          pairs: [
            ['Twee mensen geven dezelfde plek een andere score', 'De omschrijving van de scores verbeteren en samen oefenen'],
            ['Er komt een nieuwe beoordelaar en de score schiet omhoog', 'De stijging nog niet als verbetering melden'],
            ['De nachtploeg vulde de enquête nauwelijks in', 'Nagaan of die ploeg anders zou antwoorden'],
          ],
          why: 'Is de plek hetzelfde en de score niet, dan bedoelen de beoordelaars iets anders met hetzelfde getal. Bij een nieuwe beoordelaar weet je niet of het werk beter is of het oordeel milder. En zwijgt de nachtploeg, dan ontbreekt misschien juist haar mening.',
        },
        {
          q: 'Een auditor geeft elke werkplek een score van 1 tot 5 voor netheid. Een team vindt die score oneerlijk en wil ermee stoppen. Wat is het beste voorstel?',
          options: ['Stoppen met de score, want een oordeel overtuigt het team niet', 'De score houden en uitleggen dat de auditor er verstand van heeft', 'De score voortaan aan de leiding laten zien en niet aan het team', 'Samen vastleggen wat een 2 en een 4 zijn, en de score zo bespreken'],
          answer: 'Samen vastleggen wat een 2 en een 4 zijn, en de score zo bespreken',
          why: 'Staat vast wat een 2 en een 4 zijn, dan ziet het team waarom het een score krijgt en kan het ertegen ingaan. Stop je, of ziet het team de score niet meer, dan is het gesprek over netheid ook weg.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen onderdelenfabrikant is de netheidsscore van de montage van 2,8 naar 3,9 gestegen. De productiemanager wil dit maandag als succes melden. Je weet dat sinds vorige maand een andere collega scoort.',
        ask: 'Wat zeg je?',
        model: 'Mooi als het echt beter is, en dat wil ik graag kunnen laten zien. Alleen scoort sinds vorige maand iemand anders. Zullen we de vorige en de nieuwe beoordelaar deze week dezelfde werkplekken laten scoren? Liggen ze dicht bij elkaar, dan kunt u de stijging melden. Anders melden we wat er zichtbaar is veranderd.',
        rubric: [
          'Vraagt wie scoorde zonder iemand te verdenken',
          'Stelt voor de twee beoordelaars te vergelijken',
          'Geeft aan wat er intussen wel te melden is',
        ],
        pushback: {
          lines: [
            'Het team heeft hard gewerkt. Wil je dat afpakken?',
            'Voor maandag is daar geen tijd voor.',
          ],
          model: 'Nee, hun werk wil ik juist overeind houden: zakt de score later weer, dan kost dat ze meer. Voor maandag noemen we met het team twee zichtbare veranderingen, en we zeggen erbij dat iemand anders heeft gescoord. De vergelijking doen we daarna.',
          rubric: [
            'Erkent het werk van het team',
            'Biedt iets dat maandag wel kan',
            'Houdt vast aan het noemen van de andere beoordelaar',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer een score een gesprek mag openen maar geen doel mag zijn.',
      terms: [
        { term: 'Auditscore', def: 'Een cijfer dat een beoordelaar geeft na het bekijken van een werkplek of proces.' },
        { term: 'Respons', def: 'Het deel van de gevraagde mensen dat de enquête heeft ingevuld.' },
      ],
    },
  ],
};

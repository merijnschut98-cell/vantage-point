// pm.itproject (Nederlands): IT-projecten leiden: requirements en scope (MoSCoW, MVP), leverancier en SaaS kiezen en contracteren, ERP/MES invoeren (datamigratie, cutover, go-live, hypercare), testen en adoptie (UAT, training, verandering).
export default {
  lessons: [
    {
      id: 'pm.itproject.requirements',
      gist: 'Een requirement is toetsbaar en volgt het to-be-proces, niet de oude schermen: functioneel zegt wat het systeem doet, niet-functioneel hoe goed.',
      title: 'Wat een requirement is, en hoe je er een schrijft',
      pre: [
        {
          q: 'Een voedingsbedrijf vraagt zijn planners wat het nieuwe MES moet kunnen. Er komt een lijst terug van 240 regels, vaak “net als het oude scherm, maar beter”. Wat is het grootste risico van die lijst?',
          options: [
            'Hij is te kort om de leverancier een eerlijke en complete offerte te laten maken',
            'Planners mogen geen requirements schrijven; dat is het werk van de IT-afdeling',
            'Hij beschrijft het oude systeem, niet de nieuwe manier van werken',
            'De leverancier weigert een lijst van meer dan 100 regels te lezen en te prijzen',
          ],
          answer: 'Hij beschrijft het oude systeem, niet de nieuwe manier van werken',
          why: 'Een wensenlijst op basis van de oude schermen bouwt het oude systeem na, met al zijn omwegen. Requirements beginnen bij hoe het werk na de go-live loopt.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een requirement is',
          teach: [
            'Een requirement is iets wat het nieuwe systeem moet doen of moet zijn, zo opgeschreven dat je het later kunt controleren. Het is de basis voor de offerte van de leverancier, voor de tests en voor de acceptatie.\n\nEr zijn twee soorten. Een functionele eis zegt wat het systeem doet: “Het systeem blokkeert een batch die kwaliteit niet heeft vrijgegeven.” Een niet-functionele eis zegt hoe goed het dat doet: snelheid, beschikbaarheid, beveiliging. “Het etiket print binnen 3 seconden nadat de laatste doos is gewogen.”',
          ],
          why: [
            'Leverancier, tester en gebruiker lezen dezelfde regel. Alleen als die regel te controleren is, kunnen ze het eens worden over wat er geleverd moet worden.',
          ],
          simpler: [
            'Denk aan de bestelbon van de keukenzaak. Daarop staat welke kasten en welk blad er komen. De zaak rekent ermee, de monteur bouwt ermee en de klant vergelijkt bij levering wat er staat met wat er hangt. Wat niet op de bon staat, kan niemand controleren.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'process',
          title: 'Begin bij het proces',
          teach: [
            'Begin bij het proces, niet bij de schermen. Beschrijf eerst het to-be-proces: hoe het werk na de go-live loopt, stap voor stap. Vraag dan per stap wat het systeem moet doen om die te ondersteunen.\n\nBegin je bij het oude systeem, dan krijg je een wensenlijst: alles wat de oude schermen deden plus elke ergernis van de afgelopen tien jaar. Zo bouw je het oude systeem na in nieuwe kleuren, met al zijn omwegen.',
          ],
          why: [
            'Het oude systeem is gebouwd rond het oude werk, met alle omwegen. Wie daar begint, schrijft die omwegen opnieuw op als eis.',
          ],
          simpler: [
            'Denk aan de verhuizing naar het nieuwe huis. Wie de oude kamerindeling overneemt, zet de bank weer tegen de muur waar de kachel stond, ook al is die kachel weg. Bedenk hoe je in het nieuwe huis gaat wonen en kies dan pas de meubels.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'testable',
          title: 'Een eis die je kunt toetsen',
          teach: [
            'Een goede requirement is toetsbaar. “Het systeem moet gebruiksvriendelijk zijn” is dat niet: niemand kan zeggen of het geslaagd of gezakt is. “Na een uur training registreert een nieuwe operator een lijnstop in minder dan 30 seconden” wel.\n\nGeef elke requirement een nummer, een bron (wie vroeg erom en waarom) en later een prioriteit. Het nummer komt terug in de testscripts en in het contract, zodat je altijd kunt nagaan waar een regel vandaan komt.',
          ],
          why: [
            'Bij een regel waar niemand ja of nee op kan zeggen, beslist elke partij zelf of het gehaald is. Daar komt later de ruzie vandaan. Een nummer en een bron laten zien waar de regel vandaan komt.',
          ],
          simpler: [
            'Denk aan de hardloopwedstrijd in het park. Bij “ren zo snel mogelijk” kan niemand winnen of verliezen. Met de finishlijn en de stopwatch weet iedereen of de tijd gehaald is. Het startnummer op het shirt laat zien van wie die tijd is.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'needs',
          title: 'Behoefte of oplossing?',
          teach: [
            'Requirements schrijf je met de mensen die het werk kennen, de planners, operators en kwaliteitsmensen, samen met een businessanalist: degene die vertaalt tussen de business en IT en het precies opschrijft.\n\nLet op oplossingen die zich voordoen als requirement. “We willen een Excel-export van alle orders” is een oplossing. De echte behoefte is misschien: “De planner ziet de orders van morgen per lijn, met hun materialen.” Het nieuwe systeem kan dat misschien zonder Excel.',
          ],
          why: [
            'Een oplossing sluit andere mogelijkheden uit voordat iemand de behoefte heeft opgeschreven. Met de behoefte op papier is er ruimte voor een betere of goedkopere manier om die te dekken.',
          ],
          simpler: [
            'Denk aan de fietsenmaker. De klant vraagt om nieuwe remblokken, maar de echte klacht is dat de fiets piept. Met de klacht kan de monteur de oorzaak zoeken, bijvoorbeeld de ketting. Met alleen de remblokken staat de oplossing al vast.',
          ],
          example: {
            kind: 'worked',
            text: 'Een vleeswarenfabriek vervangt haar MES (manufacturing execution system, het systeem dat de orders op de vloer aanstuurt en de productie registreert). Drie workshops met planners, ploegleiders en kwaliteit leveren 240 wensen op.\n\nStap 1: dubbelingen eruit. 60 regels zeggen hetzelfde in andere woorden, dus er blijven er 180 over.\nStap 2: oplossingen herschrijven tot behoeften. “Excel-export van orders” wordt R-031: “De planner ziet de orders van morgen per lijn, met de materialen en hun voorraad.”\nStap 3: de 180 MES-behoeften toetsbaar maken. “Snelle etiketten” wordt R-047, een niet-functionele eis: “Het etiket print binnen 3 seconden nadat de laatste doos is gewogen, in 95 van de 100 tests.”\nStap 4: elke regel toetsen aan het to-be-proces. 36 regels horen bij geen enkele stap en gaan op een parkeerlijst.\n\nResultaat: 144 requirements, elk met een nummer, een bron en een test.',
            split: 'Stap 3: de 180',
          },
          ask: [
            'r4',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Wat vaak misgaat',
          teach: [
            'Wat vaak misgaat: de requirements worden in twee grote workshops opgehaald, niemand toetst ze aan het to-be-proces, en de leverancier offreert op 300 vage regels. Elke vage regel wordt later een discussie of iets wel “in scope” was, binnen de afgesproken inhoud van het project.\n\nEen scherpe vraag bij elke requirement: “Welke stap of welk besluit wordt hier beter van?” Kan niemand dat zeggen, dan is het waarschijnlijk gewoonte, geen behoefte.',
          ],
          why: [
            'Vage regels lijken in een workshop onschuldig. Pas bij de offerte en de bouw blijkt dat iedereen er iets anders onder verstaat, en dan kost elke uitleg tijd en geld.',
          ],
          simpler: [
            'Denk aan het opruimen van de garage voor de nieuwe auto. Weg gaat wat overbodig is, daarna wat nergens bij hoort. Wat blijft, past in de kasten en heeft een plek. Zo maak je ook een lange wensenlijst schoon.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een key user: “Zorg nou maar dat hij alles kan wat het oude systeem kon. Dan praten we daarna over extra’s.”',
      recall: [
        {
          q: 'Op de lijst van een magazijnchef voor een nieuw systeem staat: “Print elke vrijdag een leveroverzicht.” Ze zegt dat het magazijn dat altijd al had, maar kan niet zeggen wie het leest. Wat doe je met de regel?',
          options: [
            'Hem vandaag van de lijst schrappen, want zij weet zelf niet wie het leest',
            'Hem testbaar maken: het overzicht is vrijdag om 17.00 uur geprint',
            'Hem parkeren tot iemand kan zeggen waarvoor het overzicht gebruikt wordt',
            'Hem als Must labelen, want het magazijn heeft dat overzicht al jaren',
          ],
          answer: 'Hem parkeren tot iemand kan zeggen waarvoor het overzicht gebruikt wordt',
          why: 'Een requirement moet een stap of een besluit beter maken. Kan niemand zeggen welke, dan is de regel waarschijnlijk gewoonte, en de leverancier zou hem toch beprijzen en bouwen. Dat één persoon het niet weet, is nog geen reden om te schrappen; anderen gebruiken het misschien.',
          hint: 'Vraag je af wat een requirement beter moet maken.',
        },
        {
          q: 'Een eis zegt wat het systeem doet (functioneel) of hoe goed het dat doet (niet-functioneel). Welke van deze is niet-functioneel?',
          options: [
            'Het orderscherm opent binnen 2 seconden, ook bij 50 gebruikers tegelijk',
            'Het systeem blokkeert een batch die kwaliteit nog niet heeft vrijgegeven voor verzending',
            'Het systeem laat de planner de orders van morgen per lijn zien, met hun materialen',
            'Het systeem maakt automatisch een werkorder aan zodra een klantorder binnenkomt',
          ],
          answer: 'Het orderscherm opent binnen 2 seconden, ook bij 50 gebruikers tegelijk',
          why: 'Het zegt hoe goed het systeem werkt (snelheid onder belasting), niet wat het doet. De andere drie beschrijven functies.',
        },
        {
          q: 'Welke requirement is toetsbaar?',
          options: [
            'Het systeem moet intuïtief en logisch aanvoelen voor de operators op de vloer',
            'Het systeem ondersteunt de planner zo goed mogelijk bij zijn werk',
            'De schermen zien er modern en overzichtelijk uit, in de eigen huisstijl',
            'Na een uur training registreert een operator een stop binnen 30 seconden',
          ],
          answer: 'Na een uur training registreert een operator een stop binnen 30 seconden',
          why: 'Alleen deze geeft een meetbaar resultaat onder vaste voorwaarden, dus een test kan zeggen: geslaagd of gezakt.',
        },
        {
          q: 'Voor een nieuw systeem beschrijf je eerst hoe het werk straks moet lopen (het to-be-proces). Waarom doe je dat voordat je de eisen opschrijft?',
          options: [
            'Omdat de leverancier het to-be-proces nodig heeft om de licentieprijs te berekenen',
            'Zodat de requirements het nieuwe werk volgen, niet de oude schermen',
            'Omdat de ISA-95-norm een to-be-proces eist voordat je een requirement schrijft',
            'Zodat het project de gebruikersacceptatietest aan het eind kan overslaan',
          ],
          answer: 'Zodat de requirements het nieuwe werk volgen, niet de oude schermen',
          why: 'Requirements die vanuit het oude systeem geschreven zijn, bouwen de omwegen na. Het to-be-proces zegt wat het werk nodig heeft.',
        },
        {
          kind: 'all',
          q: 'Een zuivelfabriek verzamelt wensen voor een nieuw planningssysteem. Welke regels zijn een oplossing die zich voordoet als requirement? Kies alle juiste antwoorden.',
          options: [
            'Het systeem krijgt een knop waarmee de planner de orders uitprint',
            'De planner ziet bij de order of het materiaal in huis is',
            'We willen een dashboard met rode en groene vakjes voor de orders',
            'De ploegleider weet vóór de ochtendploeg welke lijn moet omstellen',
            'Het systeem zet iedere ochtend een mailtje klaar voor de planners',
          ],
          answers: [
            'Het systeem krijgt een knop waarmee de planner de orders uitprint',
            'We willen een dashboard met rode en groene vakjes voor de orders',
            'Het systeem zet iedere ochtend een mailtje klaar voor de planners',
          ],
          why: 'Een knop, een dashboard en een mailtje zijn manieren om iets te doen, geen behoefte. De behoefte is wat de planner of ploegleider moet weten of beslissen, zoals het materiaal in huis of de omstelling. Wie om een knop vraagt, krijgt een knop en houdt zijn probleem.',
        },
        {
          kind: 'order',
          q: 'Zet de stappen van het schrijven van requirements in de goede volgorde.',
          items: [
            'Het to-be-proces beschrijven, stap voor stap',
            'Per stap vragen wat het systeem moet doen',
            'De eis zo opschrijven dat je hem kunt toetsen',
            'De toetsbare eis een nummer en een bron geven',
          ],
          why: 'Eerst moet duidelijk zijn hoe het werk loopt, dan volgt per stap wat het systeem moet doen. Daarna maak je de eis toetsbaar en geef je hem een nummer en een bron, zodat je later kunt nagaan waar hij vandaan komt.',
        },
      ],
      situation: {
        scene: 'Een netbeheerder vervangt het systeem waarmee de monteurs hun werkorders afhandelen. De IT-lead laat je trots een requirementslijst van 320 regels zien: de functies van het oude systeem, scherm voor scherm, plus wensen uit een enquête. Over drie weken gaat de aanbesteding de deur uit.',
        ask: 'Wat zeg je, en wat stel je voor de komende drie weken voor?',
        model: '“Hier zit veel werk in, en het is een goed begin. Mijn zorg is dat we de markt vragen het oude systeem na te bouwen. Ik zou twee weken besteden aan het to-be-proces, met drie monteurs en een planner, van storingsmelding tot afgemelde klus, en elke regel daaraan toetsen. Regels zonder stap gaan op een parkeerlijst. En de vage regels zou ik herschrijven, zodat een test kan zeggen: geslaagd of gezakt.”',
        rubric: [
          'Erkent het werk voordat hij het risico benoemt',
          'Stelt voor het to-be-proces te beschrijven met de mensen die het werk doen',
          'Maakt requirements toetsbaar en parkeert regels zonder processtap',
        ],
        pushback: {
          lines: [
            '“We hebben geen tijd voor procesworkshops, de datum van de aanbesteding ligt vast.”',
            '“De monteurs hebben zelf om deze functies gevraagd. Als we ze schrappen, wijzen ze het systeem af.”',
          ],
          model: '“Dan houden we het klein: twee halve dagen, één klus van begin tot eind, en alleen de regels die in de aanbesteding komen. En er verdwijnt niets zonder hen: geparkeerde regels blijven zichtbaar, en de monteurs beslissen met ons welke echt hun werk dienen. Dan hebben ze juist meer te zeggen, niet minder.”',
          rubric: [
            'Laat het proceswerk passen binnen de vaste datum',
            'Houdt geparkeerde regels zichtbaar in plaats van ze te schrappen',
            'Geeft de monteurs de beslissing, niet alleen de lijst',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een functionele en een niet-functionele eis, en wat een requirement toetsbaar maakt.',
      terms: [
        {
          term: 'Requirement',
          def: 'Iets wat een nieuw systeem moet doen of zijn, zo opgeschreven dat je het later kunt controleren.',
        },
        {
          term: 'Functionele eis',
          def: 'Requirement die zegt wat het systeem doet, zoals een batch blokkeren die kwaliteit niet heeft vrijgegeven.',
        },
        {
          term: 'Niet-functionele eis',
          def: 'Requirement die zegt hoe goed het systeem werkt: snelheid, beschikbaarheid, beveiliging, gebruiksgemak.',
        },
        {
          term: 'To-be-proces',
          def: 'Hoe het werk na de go-live loopt, stap voor stap; de basis voor de requirements.',
        },
        {
          term: 'Businessanalist',
          def: 'Iemand die vertaalt tussen de business en IT en requirements precies opschrijft.',
        },
      ],
    },
    {
      id: 'pm.itproject.mvp',
      gist: 'MoSCoW: een Must is wat je de go-live laat uitstellen als het ontbreekt; een MVP dekt het hele proces dun maar compleet.',
      title: 'MoSCoW en de MVP',
      pre: [
        {
          q: 'In een ERP-project hebben gebruikers 80% van de requirements “essentieel” genoemd. Wat betekent dat meestal als het project een tegenvaller krijgt?',
          options: [
            'Het project gaat sneller, omdat iedereen al weet wat het belangrijkst is',
            'De leverancier moet wat essentieel is op eigen kosten leveren',
            'Het testen kan korter, omdat de requirements even belangrijk zijn',
            'Er valt niets meer te schrappen, dus de datum of het budget geeft mee',
          ],
          answer: 'Er valt niets meer te schrappen, dus de datum of het budget geeft mee',
          why: 'Als bijna alles essentieel is, kan de scope geen tegenvaller opvangen. Dan vangen tijd of geld hem op.',
        },
      ],
      parts: [
        {
          id: 'buckets',
          title: 'De vier bakken en de Must-toets',
          teach: [
            'MoSCoW is een manier om requirements in vier bakken te sorteren: Must have, Should have, Could have en Won’t have this time. De twee o’s staan er alleen in om het uitspreekbaar te maken.\n\nDai Clegg bedacht het in 1994, voor ontwikkelprojecten met weinig tijd. Later werd het een vast onderdeel van DSDM, een agile projectmethode die nu wordt beheerd door het Agile Business Consortium. In ERP- en MES-projecten is het de gangbaarste manier om te prioriteren.',
            'Een Must have is iets zonder wat de go-live geen zin heeft, of onveilig of onwettig is. DSDM noemt de Musts de Minimum Usable SubseT. De toetsvraag: “Als dit ontbreekt, stellen we de go-live dan uit?” Is het antwoord “nee, we werken eromheen”, dan is het geen Must.\n\nEen Should have is belangrijk, maar een tijdelijke omweg kan. Een Could have is mooi meegenomen en valt als eerste af als de tijd krap wordt.',
          ],
          why: [
            'MoSCoW dwingt een keuze af per regel, zodat niet alles “belangrijk” blijft. De vier bakken laten zien wat er moet, wat er kan en wat later komt.',
            'De toetsvraag maakt van een mening een controle: er is een duidelijke test, en elke regel die de test niet haalt, is geen Must.',
          ],
          simpler: [
            'Denk aan het dekken van de tafel voor visite. De borden en het bestek moeten er zijn, anders kan niemand eten. De servetten zijn belangrijk, maar je kunt kleine doekjes pakken. De bloemen zijn mooi als er tijd over is.',
            'Denk aan het inpakken van de rugzak voor de bergtocht. De vraag is steeds: kom ik de top nog op zonder dit? Zonder zonnebrandcrème lukt dat, zonder water niet. Dezelfde vraag voor ieder voorwerp geeft duidelijk ja of nee.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'wont',
          title: 'Won’t have en de vuistregels',
          teach: [
            'Won’t have this time betekent: afgesproken dat het er nu niet in komt. Het gaat toch op de lijst, zodat iedereen ziet dat het besproken is en het niet via de achterdeur terugkomt.\n\nDSDM geeft twee vuistregels: de Musts kosten meestal niet meer dan 60% van de inspanning, en de Coulds zo’n 20%. De Coulds zijn je reserve. Is alles een Must, dan kan de scope geen tegenvaller opvangen, en breekt de datum of het budget.',
          ],
          why: [
            'Een regel die er bewust niet in komt en toch genoteerd is, kan niet ongemerkt terugkeren. De reserve van de Coulds vangt een tegenvaller op zonder dat de datum schuift.',
          ],
          simpler: [
            'Denk aan het lijstje op de koelkast met “volgende keer”. Wat daar staat, is besproken en niet vergeten. Zo vraagt niemand de volgende week opnieuw om de pizzaoven. Is de tas bij de kassa al vol, dan blijft het extra snoep achter.',
          ],
          example: {
            kind: 'worked',
            text: 'Een spuitgieterij voert een MES in. Tot de go-live heeft het team 300 mensdagen bouwcapaciteit. De 40 requirements zijn met MoSCoW gesorteerd: Musts 210 dagen, Shoulds 30 dagen, Coulds 60 dagen. Precies 300, maar zonder enige ruimte.\n\nStap 1, controle: de Musts zijn 210 / 300 = 70% van de inspanning, boven de 60% van DSDM.\nStap 2 voor de MES: elke Must, samen 210 van de 300 dagen, toetsen met “stellen we de go-live zonder dit uit?”. Zes requirements, samen 45 dagen, hebben een werkbare omweg, zoals een weekrapport dat de planner een tijdje met de hand kan maken. Ze worden Should.\nStap 3, nieuwe verdeling: Musts 165 dagen (55%), Shoulds 75 dagen (25%), Coulds 60 dagen (20%).\n\nDe MVP-lijn ligt nu onder de Musts: 165 dagen, van order tot verzending op lijn 1. De Coulds zijn de reserve.',
            split: 'Stap 2 voor de MES',
          },
          ask: [
            'r2',
            'r0',
            'r4',
          ],
        },
        {
          id: 'term',
          title: 'Wat een MVP is',
          teach: [
            'MVP staat voor minimum viable product. Frank Robinson bedacht de term in 2001; Eric Ries maakte hem beroemd met The Lean Startup (2011), als de kleinste versie waarmee je het meest leert van echte gebruikers.\n\nIn ERP- en MES-projecten gebruiken mensen het losser: de kleinste scope waarmee je op een echte lijn live kunt. De MVP-lijn is de streep in de gesorteerde lijst: alles erboven moet klaar zijn voor de go-live.',
          ],
          why: [
            'De term komt uit de startupwereld, waar je met weinig bouwen veel leert. In een fabriek is leren duurder, dus het gaat daar om de kleinste scope waarmee je echt live kunt.',
          ],
          simpler: [
            'Denk aan de loopplank over de sloot. De plank is smal en kaal, maar loopt van oever naar oever. Je kunt er direct over en leren hoe stevig de plank is. De brede brug met leuningen komt later.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'whole',
          title: 'Het hele proces, dun maar compleet',
          teach: [
            'Een MVP moet het hele proces van begin tot eind dekken, dun maar compleet: order erin, produceren, etiketteren, verzenden, factureren. De helft van de schermen van elke stap is geen MVP; daar kan niemand mee werken.\n\nVoor een Lean-consultant is het herkenbaar: klein beginnen en eerst op één lijn leren. Waar het verschilt: wettelijke en veiligheids-Musts, zoals het traceren van voedselbatches, schaaf je nooit weg. Een scherpe vraag: “Wat doen we op de eerste maandag als dit er niet is?”',
          ],
          why: [
            'Een proces is zo sterk als de stap die ontbreekt: werkt die niet, dan loopt de lijn vast. Daarom dekt de MVP alle stappen, hoe eenvoudig ook.',
          ],
          simpler: [
            'Denk aan de tuinslang van de kraan tot de sproeier. Is de slang dun maar doorlopend, dan komt er water uit. Mist er in het midden een stuk, dan helpt de grootste sproeier niet. Dun en heel werkt, dik met een gat niet.',
          ],
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in een prioriteringsworkshop: “Alles op mijn lijst is een Must. Als het er bij de go-live niet in zit, krijgen we het nooit meer.”',
      recall: [
        {
          q: 'Een project heeft 450 mensdagen bouwcapaciteit tot de go-live. Hoeveel van die dagen mogen de Musts volgens de vuistregel van DSDM hooguit kosten?',
          options: [
            '90 mensdagen',
            '180 mensdagen',
            '270 mensdagen',
            '360 mensdagen',
          ],
          answer: '270 mensdagen',
          why: 'Musts kosten doorgaans niet meer dan 60% van de inspanning: 0,6 × 450 = 270 mensdagen.',
          hint: 'Haal terug hoe DSDM de einddatum beschermt als schattingen te laag blijken.',
        },
        {
          lintOk: 'In de praktijk telt de stem van een manager vaak als bewijs van een Must; de les vraagt naar de go-live.',
          q: 'Je deelt de wensen voor een nieuw systeem in bij Must, Should, Could en Won’t have. Met welke vraag toets je of een wens echt een Must have is?',
          hint: 'Vraag bij elk antwoord: kan iets dat hierop ja scoort toch gemist worden?',
          options: [
            'Als dit ontbreekt, stellen we de go-live dan uit?',
            'Heeft een senior manager er in de workshop om gevraagd?',
            'Zit het al in het standaardpakket van de leverancier?',
            'Zouden gebruikers het op de allereerste dag willen hebben?',
          ],
          answer: 'Als dit ontbreekt, stellen we de go-live dan uit?',
          why: 'Ga je toch live met een omweg, dan is het een Should of Could, geen Must.',
        },
        {
          lintOk: 'Wie leveranciers kent denkt aan geld per requirement; de lijst is er voor de afspraak met de gebruikers.',
          q: 'Je deelt wensen in bij Must, Should, Could en Won’t have. Waarom zet je een wens die er nu niet in komt (Won’t have this time) toch op de lijst?',
          hint: 'Bedenk waar de lijst voor dient, behalve de bouwers vertellen wat ze moeten maken.',
          options: [
            'Omdat de leverancier per regel op de requirementslijst rekent',
            'Zodat het vanzelf in de eerste sprint na de go-live wordt gebouwd',
            'Omdat DSDM voorschrijft dat een opgeschreven requirement niet meer wordt geschrapt',
            'Zodat iedereen ziet dat het besproken is en het niet terugsluipt',
          ],
          answer: 'Zodat iedereen ziet dat het besproken is en het niet terugsluipt',
          why: 'Opschrijven maakt de afspraak zichtbaar en voorkomt dat de discussie elke week opnieuw begint.',
        },
        {
          lintOk: 'Minimum wordt vaak gelezen als het goedkoopste; de les bedoelt het hele proces, dun uitgevoerd.',
          q: 'Hoe ziet een MVP voor een MES-go-live eruit?',
          hint: 'Toets elke optie aan beide woorden achter de letters: minimum en viable.',
          options: [
            'De schermen van het nieuwe systeem, maar zonder de rapporten',
            'Het hele proces dun maar compleet, van order tot verzending',
            'Het volledige functiepakket voor één afdeling, de andere afdelingen later',
            'De functies die de partner het goedkoopst en snelst kan bouwen',
          ],
          answer: 'Het hele proces dun maar compleet, van order tot verzending',
          why: 'Mensen kunnen er alleen mee werken als elke stap van het proces gedekt is, al is het eenvoudig.',
        },
        {
          kind: 'match',
          q: 'Een vleesverwerker sorteert zijn wensen voor een nieuw MES met MoSCoW. Koppel elke wens aan het bakje waar die thuishoort.',
          pairs: [
            [
              'Zonder dit stellen we de go-live uit',
              'Must have',
            ],
            [
              'Belangrijk, maar een tijdelijke omweg kan',
              'Should have',
            ],
            [
              'Mooi meegenomen, valt als eerste af',
              'Could have',
            ],
            [
              'Afgesproken dat het er nu niet in komt',
              'Won’t have',
            ],
          ],
          why: 'De Must-toets is of de go-live moet wachten. Een Should heeft een omweg, een Could valt als eerste af, en een Won’t have komt er bewust niet in en staat toch op de lijst.',
        },
        {
          q: 'Een MES-team zet zijn eisen op volgorde van belang en trekt in die lijst de MVP-lijn. Wat zegt die lijn?',
          options: [
            'Wat erboven staat, moet klaar zijn om live te kunnen gaan',
            'Wat eronder staat, wordt voorgoed van de lijst geschrapt',
            'Wat erboven staat, betaalt de leverancier binnen zijn prijs',
            'Wat erboven staat, wordt in de eerste sprint gebouwd',
          ],
          answer: 'Wat erboven staat, moet klaar zijn om live te kunnen gaan',
          why: 'De MVP-lijn is de streep in de gesorteerde lijst. Alles erboven moet klaar zijn om live te kunnen; wat eronder staat kan later komen en is niet daarmee afgeschreven.',
        },
        {
          kind: 'all',
          q: 'Een vleesverwerker bepaalt zijn Musts voor de go-live van een nieuw MES. Welke wensen zijn een Must? Kies alle juiste antwoorden.',
          options: [
            'Het kunnen traceren van de batches tot de klant, zoals de wet voor voedsel eist',
            'Een weekrapport dat de planner de eerste weken met de hand kan maken',
            'Het blokkeren van een batch die kwaliteit niet heeft vrijgegeven voor verzending',
            'Grafieken met de huisstijl van het bedrijf op de schermen van de planner',
            'Een extra kleurenthema voor de schermen in de nachtploeg',
          ],
          answers: [
            'Het kunnen traceren van de batches tot de klant, zoals de wet voor voedsel eist',
            'Het blokkeren van een batch die kwaliteit niet heeft vrijgegeven voor verzending',
          ],
          why: 'Een Must is iets zonder wat de go-live onveilig of onwettig is. Het volgen van batches en het blokkeren van niet-vrijgegeven batches horen daarbij. Een rapport met de hand is een omweg, en grafieken of een kleurenthema vallen als eerste af.',
        },
      ],
      situation: {
        scene: 'Bij een metaalbedrijf zit het ERP-project in de prioriteringsronde. De salesmanager heeft al zijn 35 requirements als Must gemarkeerd, ook een klantportaal en een dashboard met de verkoopprognose. De projectleider kijkt naar jou: “Praat jij met hem.”',
        ask: 'Hoe pak je het gesprek met de salesmanager aan?',
        model: '“Ik zie dat dit allemaal belangrijk voor je is, en ik wil niet dat er iets verdwijnt. Zullen we ze een voor een langslopen met één vraag: als dit er op de eerste maandag niet is, stellen we de go-live dan uit? Het klantportaal: nu bellen en mailen klanten, en dat kan een paar maanden doorgaan. Dan is het een Should, met een datum in de volgende release. Zo krijgen je echte Musts de ruimte die ze nodig hebben.”',
        rubric: [
          'Erkent zijn belang voordat hij de labels ter discussie stelt',
          'Gebruikt per requirement de toetsvraag in plaats van in het algemeen te discussiëren',
          'Biedt een datum in de volgende release voor wat zakt',
        ],
        pushback: {
          lines: [
            '“Als het geen Must is, wordt het nooit gebouwd. Dat heb ik in elk project gezien.”',
            '“Productie krijgt al haar wensen als Must. Waarom moet sales inleveren?”',
          ],
          model: '“Die angst is terecht, en daarom schrijven we de datum van de volgende release nu op, in het verslag van de stuurgroep. En voor productie geldt dezelfde toets: elke Must daar krijgt vandaag dezelfde vraag. Kunnen zij hem ook niet beantwoorden, dan zakken die ook.”',
          rubric: [
            'Neemt de angst serieus en maakt de volgende release concreet',
            'Past dezelfde regel toe op elke afdeling',
            'Blijft rustig en kiest geen partij',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat MoSCoW is, waarom de Musts onder zo’n 60% van de inspanning moeten blijven, en wat een MVP is in een ERP-project.',
      terms: [
        {
          term: 'MoSCoW',
          def: 'Requirements sorteren in Must have, Should have, Could have en Won’t have this time; bedacht door Dai Clegg in 1994.',
        },
        {
          term: 'Must have',
          def: 'Requirement zonder welke de go-live geen zin heeft of onveilig of onwettig is; zonder dit stel je de go-live uit.',
        },
        {
          term: 'Should have',
          def: 'Belangrijke requirement waarvoor een tijdelijke omweg mogelijk is.',
        },
        {
          term: 'Could have',
          def: 'Requirement die mooi meegenomen is en als eerste afvalt als de tijd krap wordt; samen de reserve.',
        },
        {
          term: 'Won’t have',
          def: 'Requirement waarvan is afgesproken dat hij er deze keer niet in komt, opgeschreven zodat hij niet terugsluipt.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product; in ERP- en MES-projecten de kleinste scope die het hele proces dekt en waarmee je live kunt.',
        },
      ],
    },
    {
      id: 'pm.itproject.fitgap',
      gist: 'Maatwerk kost bij elke update opnieuw; kies het alleen als het je onderscheidt of als de wet of een grote klant het eist.',
      title: 'Standaard of maatwerk: fit-to-standard',
      pre: [
        {
          q: 'Een bedrijf laat zijn nieuwe SaaS-ERP op 40 plekken aanpassen met eigen code. De leverancier brengt twee keer per jaar een update uit. Wat betekent dat voor de komende jaren?',
          options: [
            'Elke update moet tegen die 40 aanpassingen gecontroleerd en getest worden',
            'Er verandert niets, want de leverancier houdt alle eigen code gratis bij',
            'De updates worden automatisch overgeslagen voor elk deel dat is aangepast',
            'Testen hoeft niet meer, want de leverancier heeft zijn standaard al getest',
          ],
          answer: 'Elke update moet tegen die 40 aanpassingen gecontroleerd en getest worden',
          why: 'Eigen code zit bovenop de standaard. Elke keer dat de standaard verandert, moet iemand controleren of de aanpassingen nog werken.',
        },
      ],
      parts: [
        {
          id: 'gap',
          title: 'Passen of een gat',
          teach: [
            'Een ERP- of MES-pakket komt met standaardprocessen die de leverancier voor honderden klanten heeft gebouwd. Een fit-gapanalyse vergelijkt jouw proces stap voor stap met die standaard: past het (fit) of zit er een gat (gap)?\n\nVoor elk gat zijn er vier antwoorden: je proces aanpassen aan de standaard; het oplossen met configuratie; een uitbreiding naast het systeem; of maatwerk laten bouwen, eigen code in het systeem.',
          ],
          why: [
            'Een pakket is gebouwd voor honderden klanten tegelijk. Vergelijk je jouw werk stap voor stap met dat standaardwerk, dan zie je waar het schuurt en waar niet.',
          ],
          simpler: [
            'Denk aan het passen van de jas in de kledingzaak. Zit de jas goed, dan ga je ermee naar de kassa. Is de mouw te lang, dan kies je een andere maat, laat je de mouw korter maken of zoek je een jas die past.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'custom',
          title: 'Configuratie of maatwerk',
          teach: [
            'Configuratie is instellingen gebruiken die de leverancier ondersteunt: een veld dat verplicht wordt, een goedkeuringsstap, je eigen etiketlayout. Dat overleeft updates.\n\nMaatwerk is eigen code schrijven zodat het systeem zich anders gedraagt. Dat kost één keer geld, en bij elke update opnieuw, want iemand moet controleren en testen of het nog werkt. Bij SaaS, software die je huurt en die de leverancier draait, is maatwerk vaak beperkt tot uitbreidingen via vaste koppelingen, juist omdat de updates meerdere keren per jaar voor elke klant komen.',
          ],
          why: [
            'Instellingen horen bij het pakket, dus de leverancier neemt ze mee bij een update. Eigen code kent de leverancier niet, dus bij elke update moet iemand opnieuw testen of ze nog werkt.',
          ],
          simpler: [
            'Denk aan de wasmachine. De knop voor de temperatuur draai je zelf, en nieuwe software verandert dat niet. Bouw je de trommel om, dan moet je na elke reparatie opnieuw nagaan of alles nog draait. Instellen blijft goedkoop, ombouwen niet.',
          ],
          ask: [
            'r1',
            'r0',
          ],
        },
        {
          id: 'standard',
          title: 'Fit-to-standard: eerst zien werken',
          teach: [
            'Fit-to-standard is de naam die SAP in zijn invoeringsmethode SAP Activate gebruikt voor workshops waarin consultants het standaardproces laten zien in een sandbox, een oefensysteem met voorbeelddata, en gebruikers het beoordelen. Gaten gaan op een lijst.\n\nDe vraag draait om. Niet “wat wil je?”, maar “waarom zou je zo niet kunnen werken?” Gebruikers merken vaak dat de standaard goed genoeg is, als ze hem zien werken in plaats van erover te lezen.',
          ],
          why: [
            'Wie het standaardproces in het echt ziet werken, kan het beoordelen op wat het doet. Op papier lijkt elk verschil groter, omdat je de oude gewoonte als maat neemt.',
          ],
          simpler: [
            'Denk aan de proefrit in de showroom. In de folder vind je de auto vreemd. Zit je achter het stuur, dan merk je snel dat je went. Zo werkt de workshop: kijken hoe de standaard het doet, en dan pas zeggen wat echt niet kan.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'legit',
          title: 'Wanneer maatwerk terecht is',
          teach: [
            'Sommige gaten zijn terecht. Twee soorten: wat jouw bedrijf onderscheidt in de markt, en wat de wet of een grote klant eist, zoals het etiketformaat van een autoklant of de rapportage van een netbeheerder aan de toezichthouder. Voor de rest is het proces aanpassen meestal goedkoper.\n\nLaat een design authority over elk gat beslissen: een kleine groep proceseigenaren en een IT-architect die de kosten over de hele levensduur afwegen, niet alleen de bouwprijs.',
          ],
          why: [
            'Maatwerk loont alleen als het ergens voor staat dat niet anders kan: wat jullie anders maakt of wat de wet of een grote klant eist. Bij de rest weegt de prijs over de hele levensduur zwaarder dan de gewoonte.',
          ],
          simpler: [
            'Denk aan de steunzolen. Heeft iemand een afwijkende voet, dan loont de moeite van zolen op maat. Passen gewone schoenen goed, dan koop je die in de winkel. Zo beslist een kleine groep per gat of maatwerk loont.',
          ],
          example: {
            kind: 'faded',
            text: 'Een metaalbedrijf heeft de fit-to-standard-workshops voor een SaaS-ERP afgerond. Er zijn 60 gaten.\n\nStap 1, sorteren: 25 los je op door het proces aan te passen aan de standaard, 20 met configuratie, 15 vragen om maatwerk.\nStap 2, de kosten van die 15 keer maatwerk: bouwen kost zo’n 10 mensdagen per stuk, 150 dagen. De leverancier brengt twee updates per jaar uit; één aanpassing controleren en hertesten kost zo’n 1 dag per update. Over 5 jaar is dat 15 × 2 × 5 = 150 dagen. Totaal: 300 mensdagen.\nStap 3 bij de SaaS-ERP. De 15 aanpassingen kosten samen 300 mensdagen over 5 jaar: elk 10 dagen bouwen en 1 dag per update, met 2 updates per jaar. De design authority toetst ze aan de lijn “onderscheidend, wettelijk verplicht of geëist door een grote klant”. Vier halen het: twee etiketformaten van klanten, een berekening voor het eigen gepatenteerde product en een douaneaangifte.',
            split: 'Stap 3 bij de SaaS-ERP',
            ask: 'Wat kost het nu, en wat gebeurt er met de andere 11?',
            reveal: 'Vier aanpassingen kosten 4 × 10 = 40 dagen bouwen en 4 × 2 × 5 = 40 dagen hertesten over 5 jaar: 80 mensdagen in plaats van 300, een besparing van 220. De andere 11 los je op door het proces aan te passen, soms met een configuratie of een klein rapport. Elk besluit gaat met de reden in het besluitenlog, zodat de discussie na de go-live niet terugkomt.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'lean',
          title: 'Lean-reflex en de vuistregel',
          teach: [
            'Voor een Lean-consultant voelt dit tegennatuurlijk: Lean past het gereedschap aan het proces aan. Bij ERP ligt de balans anders. Maatwerk is als een speciale mal die bij elke omstelling extra kost, en hier is elke update een omstelling.\n\nEén verdedigbare lijn: standaard, tenzij het onderscheidend is, de wet het eist of een grote klant het eist. Een scherpe vraag: “Wat kost dit maatwerk bij elke update, en wie betaalt dat in jaar drie?”',
          ],
          why: [
            'Bij Lean pas je het gereedschap aan het werk aan. Bij een pakket dat vaak wordt bijgewerkt, ligt dat anders, omdat elke aanpassing mee moet bij elke update en dus blijft kosten.',
          ],
          simpler: [
            'Denk aan de sleutelmaker. Een sleutel op maat past precies, maar bij elk nieuw slot moet de sleutel opnieuw worden bijgeslepen. Een standaardsleutel past op het slot zoals het komt. Elke update is zo’n nieuw slot.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een plantmanager: “Wij zijn anders. De standaard is voor bedrijven die niet weten hoe ze werken.”',
      recall: [
        {
          q: 'Een bedrijf houdt 7 maatwerkaanpassingen in zijn SaaS-systeem. De leverancier brengt 4 updates per jaar uit, en één aanpassing hertesten kost 2 dagen per update. Hoeveel mensdagen hertesten is dat over 3 jaar?',
          options: [
            '42 mensdagen',
            '56 mensdagen',
            '168 mensdagen',
            '336 mensdagen',
          ],
          answer: '168 mensdagen',
          why: '7 aanpassingen × 4 updates × 2 dagen × 3 jaar = 168 mensdagen, bovenop de bouwkosten.',
          hint: 'Maatwerk kost bij elke update opnieuw, voor elk stuk eigen code.',
        },
        {
          q: 'De planners willen een extra goedkeuringsstap bij het afsluiten van een werkorder. De leverancier zegt dat dat met een standaardinstelling kan. Wat is dat, en wat betekent het bij updates?',
          options: [
            'Maatwerk: je moet bij iedere update opnieuw laten testen',
            'Configuratie: een instelling die je zelf aanbrengt en na updates opnieuw moet doen',
            'Maatwerk: een wijziging in de standaardcode van de leverancier, die buiten de updates valt',
            'Configuratie: een ondersteunde instelling, die updates overleeft',
          ],
          answer: 'Configuratie: een ondersteunde instelling, die updates overleeft',
          why: 'Instellingen overleven updates; eigen code moet bij elke update opnieuw gecontroleerd en getest worden.',
        },
        {
          q: 'Wat verandert er in een fit-to-standard-workshop vergeleken met een klassieke requirementsworkshop?',
          hint: 'Lees de naam van de workshop: wat moet waarop passen?',
          options: [
            'Gebruikers zien de standaard werken en zeggen waarom die niet zou passen',
            'Gebruikers schrijven hun wensen gedetailleerder op, per scherm en per veld',
            'De leverancier beslist zelf welke requirements in scope zijn',
            'De workshop gaat over de techniek van het pakket; gebruikers kijken mee zonder mee te doen',
          ],
          answer: 'Gebruikers zien de standaard werken en zeggen waarom die niet zou passen',
          why: 'De vraag draait van “wat wil je?” naar “waarom zou je zo niet kunnen werken?”',
        },
        {
          lintOk: 'Een rapport dat niet past is in de praktijk een van de meest gevraagde aanpassingen; het is geen terechte reden.',
          q: 'Een metaalbedrijf legt een nieuw softwarepakket naast zijn werk en vindt 15 punten waarop het niet past. Voor welk punt is eigen code (maatwerk) het meest waarschijnlijk terecht?',
          options: [
            'De planners maken de weekplanning in hun eigen Excel-lijst',
            'De controller rekent de kostprijs al jaren op zijn manier uit',
            'Een grote autoklant eist zijn eigen etiketformaat',
            'Het standaardrapport heeft één kolom meer dan de planners willen',
          ],
          answer: 'Een grote autoklant eist zijn eigen etiketformaat',
          why: 'Een eis van een grote klant, een wettelijke plicht of iets waarmee je je in de markt onderscheidt kan maatwerk rechtvaardigen. Een eigen manier van werken die al jaren bestaat is gewoonte.',
        },
        {
          kind: 'all',
          q: 'Een kunststofverwerker moet zijn klant later digitaal kunnen laten zien wie elke werkorder goedkeurde. Zijn nieuwe SaaS-ERP keurt anders goed dan hij nu doet: een gat. Welke antwoorden uit de fit-gapanalyse kunnen dat gat dichten? Kies alle juiste antwoorden.',
          options: [
            'Het gat laten staan en de gebruikers een omweg op papier geven',
            'Het eigen proces aanpassen aan de standaard van het pakket',
            'Het oplossen met een instelling die de leverancier ondersteunt',
            'Een uitbreiding naast het systeem laten bouwen',
            'Maatwerk laten bouwen: eigen code in het systeem',
          ],
          answers: [
            'Het eigen proces aanpassen aan de standaard van het pakket',
            'Het oplossen met een instelling die de leverancier ondersteunt',
            'Een uitbreiding naast het systeem laten bouwen',
            'Maatwerk laten bouwen: eigen code in het systeem',
          ],
          why: 'Voor een gat zijn er vier antwoorden: het proces aanpassen, configuratie, een uitbreiding naast het systeem of maatwerk. Een omweg op papier is geen van de vier en laat ook niets digitaals achter.',
        },
        {
          kind: 'match',
          q: 'Een team richt een nieuw softwarepakket in voor zijn bedrijf. Koppel elk begrip aan wat het betekent.',
          pairs: [
            [
              'Configuratie',
              'Ondersteunde instelling die updates overleeft',
            ],
            [
              'Maatwerk',
              'Eigen code die bij elke update opnieuw getest moet worden',
            ],
            [
              'Sandbox',
              'Oefensysteem met voorbeelddata',
            ],
            [
              'Design authority',
              'Kleine groep die beslist waar het pakket niet past, met oog op de kosten over de levensduur',
            ],
          ],
          why: 'Configuratie is een instelling die de leverancier ondersteunt en dus updates overleeft; maatwerk is eigen code die steeds opnieuw getest moet worden. De sandbox is het oefensysteem waarin gebruikers de standaard zien werken, en de design authority weegt de kosten over de hele levensduur.',
        },
      ],
      situation: {
        scene: 'Bij een fit-to-standard-workshop voor een nieuw ERP bij een zuivelfabriek zegt het hoofd planning na elke demo: “Zo doen wij het hier niet.” Na twee uur staan er 30 regels op de gatenlijst. De implementatiepartner schrijft ze vrolijk allemaal op: elk stuk maatwerk is extra werk voor hen.',
        ask: 'Wat doe je, in de zaal en daarna?',
        model: '“In de zaal zou ik bij elk gat vragen: wat gaat er mis als je werkt zoals de standaard? Vaak is het antwoord ‘niks, het is gewoon anders’, en dan schrijven we dat ook op. Daarna zou ik voorstellen dat een kleine design authority over elk gat beslist, met de kosten over vijf jaar ernaast, inclusief hertesten bij elke update. En ik zou de partner vragen dat bedrag per maatwerkaanpassing te geven.”',
        rubric: [
          'Vraagt wat er echt misgaat met de standaard',
          'Stelt een design authority voor die per gat beslist',
          'Maakt de kosten over de levensduur zichtbaar, inclusief het belang van de partner',
        ],
        pushback: {
          lines: [
            '“Onze planning is onze kracht. Als we de standaard nemen, raken we kwijt wat ons goed maakt.” (hoofd planning)',
            '“De klant beslist. Als die maatwerk wil, bouwen wij maatwerk.” (partner)',
          ],
          model: '“Als de planning echt jullie kracht is, is dat precies het soort gat dat we houden. Laten we benoemen welk deel het verschil maakt, en voor de rest de standaard nemen. En ja, de klant beslist, en daarom heeft de klant eerst de kosten per aanpassing over vijf jaar nodig.”',
          rubric: [
            'Neemt het argument van de kracht serieus en maakt het smaller',
            'Houdt de beslissing bij de klant',
            'Vraagt de partner om cijfers in plaats van zijn motief aan te vallen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen configuratie en maatwerk, en waarom maatwerk na de go-live geld blijft kosten.',
      terms: [
        {
          term: 'Fit-gapanalyse',
          def: 'Je proces stap voor stap vergelijken met de standaard van een pakket: waar het past en waar er een gat zit.',
        },
        {
          term: 'Configuratie',
          def: 'Een systeem aanpassen met instellingen die de leverancier ondersteunt; overleeft updates.',
        },
        {
          term: 'Maatwerk',
          def: 'Eigen code waardoor een pakket zich anders gedraagt; moet bij elke update opnieuw gecontroleerd en getest worden.',
        },
        {
          term: 'Fit-to-standard',
          def: 'Workshops waarin gebruikers het standaardproces zien werken en alleen gaten vastleggen die ze kunnen onderbouwen; de term van SAP.',
        },
        {
          term: 'Sandbox',
          def: 'Een oefensysteem met voorbeelddata waarin je zonder risico kunt laten zien en uitproberen.',
        },
        {
          term: 'Design authority',
          def: 'Kleine groep proceseigenaren en een architect die over gaten en ontwerpkeuzes beslist, met de kosten over de levensduur erbij.',
        },
      ],
    },
    {
      id: 'pm.itproject.scopegov',
      gist: 'Zet tijd en geld vast en laat de scope meebewegen; de Coulds, zo’n 20% van de inspanning, zijn de reserve die als eerste afvalt.',
      title: 'Vaste datum, flexibele scope',
      pre: [
        {
          q: 'Het oude ERP van een netbeheerder verliest op 31 december zijn ondersteuning, dus de go-live moet daarvoor. Halverwege loopt de leverancier vier weken achter. Wat kun je dan meestal het beste doen?',
          options: [
            'De go-live toch naar maart schuiven en de oude leverancier betalen voor extra ondersteuning',
            'Meer consultants aan het team toevoegen zodat het toch op tijd past',
            'De testfase met vier weken inkorten om de tijd terug te winnen',
            'Het deel van de scope met de laagste prioriteit naar een latere release schuiven',
          ],
          answer: 'Het deel van de scope met de laagste prioriteit naar een latere release schuiven',
          why: 'Bij een harde datum is de scope de knop. Testen inkorten schuift het risico naar de go-live; laat in een project extra mensen erbij zetten helpt zelden snel.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          title: 'Tijd, geld en scope',
          teach: [
            'Elk project balanceert tijd, geld en scope: de ijzeren driehoek. Traditionele projecten zetten de scope vast en laten tijd en geld uitlopen als het tegenzit.\n\nDSDM draait dat om: zet tijd en geld vast, en laat de scope meebewegen. MoSCoW is daar het instrument voor. In ERP-projecten past dat vaak bij de werkelijkheid, want de datum is hard: het oude systeem verliest zijn ondersteuning, de jaarafsluiting komt eraan, of het piekseizoen begint.',
          ],
          why: [
            'Tijd, geld en scope houden elkaar in evenwicht: wie één vastzet, laat een ander meegeven. Bij een harde datum is dat meestal de scope, want tijd en geld kunnen vaak niet mee.',
          ],
          simpler: [
            'Denk aan de picknickmand voor de wandeling die om een vast uur begint. De mand heeft een vaste maat. Wat erin moet, kies je vooraf: de drank, dan de broodjes en daarna het extra fruit dat mag blijven liggen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'reserve',
          title: 'De scopereserve',
          teach: [
            'Meebewegen werkt alleen met een scopereserve: een gepland deel van de scope dat je mag laten vallen. De vuistregel van DSDM is dat de Coulds zo’n 20% van de inspanning kosten. Komt er een tegenvaller, dan vallen eerst de Coulds af, dan de Shoulds, en niet de datum.\n\nSpreek dat vooraf af met de sponsor en de implementatiepartner. En kijk in het contract: een vaste prijs voor een vaste scope maakt van elke geschrapte regel een onderhandeling.',
          ],
          why: [
            'Zonder een gepland deel dat mag vallen, is elke tegenvaller een besluit onder druk. Met een reserve is het besluit al genomen: eerst vallen de Coulds af, dan de Shoulds.',
          ],
          simpler: [
            'Denk aan het diner voor gasten die laat komen. Het toetje is het onderdeel dat vervalt als de tijd krap wordt. Voorgerecht en hoofdgerecht blijven. Dat spreek je vooraf af, niet pas als de gasten op de stoep staan.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder vervangt zijn werkordersysteem. De go-live ligt vast op 1 januari: het oude systeem verliest op 31 december zijn ondersteuning. De bouw is gepland op 1.000 mensdagen: Musts 58%, Shoulds 22%, Coulds 20%.\n\nIn week 20 van 40 meldt de partner vier weken vertraging voor een team van 10.\nStap 1, de omvang: 10 mensen × 5 dagen × 4 weken = 200 mensdagen.\nStap 2, vergelijken: de Coulds zijn 20% van 1.000 = 200 mensdagen. Dat dekt het precies.',
            ask: 'Wat stel je de stuurgroep voor, en wat controleer je eerst?',
            reveal: 'Stel voor alle Coulds naar een vervolgrelease met een datum te schuiven, bijvoorbeeld april, en 1 januari te houden. Controleer eerst in de traceability-matrix dat geen enkele Could gekoppeld is aan een wettelijke rapportage of nodig is voor een test van een Must. Vertel de key users dezelfde week de datum in april, zodat de Coulds niet als Musts terugkomen. Leg het besluit vast in het besluitenlog. Loopt de vertraging verder op, dan zijn de Shoulds de volgende, met een risicocheck op de omwegen.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'matrix',
          title: 'De traceability-matrix',
          teach: [
            'Een traceability-matrix koppelt elke requirement aan de processtap die hij dient, het testscript dat hem bewijst, en de uitkomst die hij ondersteunt, zoals een kortere doorlooptijd van orders.\n\nDan beantwoord je lastige vragen snel. Welke Musts hebben nog geen test? Welke requirements dienen helemaal geen uitkomst? Dat zijn kandidaten voor Won’t have. De go-live is de output, wat het project oplevert; de uitkomst is de verandering in prestatie; de baten zijn het geld dat die verandering oplevert.',
          ],
          why: [
            'Een matrix zet de keten van behoefte tot bewijs in één tabel. Gaten in die keten, zoals een Must zonder test, vallen dan meteen op in plaats van pas bij de oplevering.',
          ],
          simpler: [
            'Denk aan de bibliotheek. Op de rug van ieder boek staat de code. De catalogus laat bij die code zien waar het boek staat en wie het heeft geleend. Zonder code is het boek zoek. Zo hoort bij iedere eis de stap, de test en de uitkomst.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'inflation',
          title: 'Must-inflatie en de vervolgrelease',
          teach: [
            'Let op Must-inflatie vlak voor de go-live: gebruikers promoveren Shoulds tot Musts, omdat ze bang zijn ze anders nooit te krijgen. Die angst is vaak terecht.\n\nHet antwoord is een geloofwaardige vervolgrelease: een tweede release met een datum, een budget en een team, afgesproken in de stuurgroep. “Won’t have this time” wordt alleen geloofd als er echt een volgende keer is.',
          ],
          why: [
            'Mensen promoveren wat ze later niet meer denken te krijgen. Is er een datum voor de volgende ronde, dan hoeft niemand nu te vechten voor een plek in deze ronde.',
          ],
          simpler: [
            'Denk aan de verlanglijst voor Sinterklaas. Wie denkt dat er nooit meer een kans komt, zet alles bovenaan. Weet het kind dat de verjaardag in het voorjaar komt, dan blijft de lijst kort. Zekerheid over de volgende ronde maakt de lijst korter.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'legal',
          title: 'Scope die niet kan meebewegen',
          teach: [
            'Waar experts verschillen: sommige scope kan niet meebewegen. De rapportage van een netbeheerder aan de toezichthouder of de batchtracering die een voedingsbedrijf wettelijk moet kunnen tonen, is nooit een Could. Laat de rest meebewegen.\n\nDe scherpe vraag voor de stuurgroep, voordat er iets misgaat: “Als we vier weken verliezen, welke 20% laten we dan vallen?” Kan niemand dat zeggen, dan bestaat de reserve alleen op papier.',
          ],
          why: [
            'Wat de wet of de toezichthouder eist, laat zich niet uitstellen zonder boete of stilstand. Daarom hoort die scope bij de vaste kern, wat het project ook meemaakt.',
          ],
          simpler: [
            'Denk aan de APK van de auto. Hoe krap de agenda ook is, zonder keuring mag de auto niet de weg op. De ruitenwisser met het mooie logo kan wachten, de remmen niet. Wat de wet vraagt, staat vooraan.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort van een sponsor: “De datum staat vast, het budget staat vast, en ik wil alles. Daar betalen we de partner voor.”',
      recall: [
        {
          q: 'Een project met een vaste datum verliest 3 weken: een team van 9 mensen, 5 werkdagen per week. De Coulds tellen op tot 110 mensdagen en vallen als eerste af. Hoeveel mensdagen aan Shoulds moeten er daarnaast nog vervallen?',
          options: [
            '0 mensdagen',
            '25 mensdagen',
            '135 mensdagen',
            '245 mensdagen',
          ],
          answer: '25 mensdagen',
          why: 'Er gaat 9 × 3 × 5 = 135 mensdagen capaciteit verloren. De Coulds dekken er 110, dus moeten er daarnaast 135 − 110 = 25 mensdagen aan Shoulds vervallen.',
          hint: 'Reken eerst uit hoeveel capaciteit wegvalt, en kijk dan wat de reserve al opvangt.',
        },
        {
          q: 'Een sponsor wil de aanpak van DSDM begrijpen voor een project met een harde go-livedatum. Wat zet DSDM vast en wat laat het meebewegen?',
          options: [
            'Het zet de scope vast, en laat tijd en geld meebewegen',
            'Het zet het geld vast, en laat tijd en scope meebewegen',
            'Het zet niets vast en plant de scope per sprint opnieuw',
            'Het zet tijd en geld vast, en laat de scope meebewegen',
          ],
          answer: 'Het zet tijd en geld vast, en laat de scope meebewegen',
          why: 'Het omgekeerde van de traditionele aanpak. MoSCoW bepaalt wat er gaat als de scope moet meebewegen.',
        },
        {
          q: 'De stuurgroep wil snel gaten zien in de keten van requirement tot test. Wat levert een traceability-matrix daarvoor op?',
          options: [
            'Welke Musts geen test hebben en welke requirements geen uitkomst dienen',
            'Welke consultant welke requirement bouwde, en hoeveel uur dat kostte',
            'Hoeveel een requirement bijdraagt aan de jaarlijkse licentie of het abonnement',
            'Welke gebruikers voor de go-live op welke schermen zijn getraind',
          ],
          answer: 'Welke Musts geen test hebben en welke requirements geen uitkomst dienen',
          why: 'Hij koppelt requirement, processtap, test en uitkomst, dus gaten in die keten vallen op.',
        },
        {
          q: 'Drie weken voor de go-live promoveren gebruikers Shoulds tot Musts, uit angst ze anders nooit te krijgen. Hoe ga je die Must-inflatie tegen?',
          options: [
            'De lijst bevriezen en tot de go-live iedere wijziging verbieden',
            'Een vervolgrelease afspreken met een datum, budget en team',
            'Iedere promotie tot Must accepteren, om conflict met de gebruikers te voorkomen',
            'De partner laten beslissen welke Musts echt zijn en welke niet',
          ],
          answer: 'Een vervolgrelease afspreken met een datum, budget en team',
          why: 'Gebruikers promoveren Shoulds omdat ze bang zijn ze nooit te krijgen. Een geloofwaardige volgende release neemt die angst weg.',
        },
        {
          kind: 'match',
          q: 'Een netbeheerder voert een nieuw systeem voor werkorders in. Koppel elk voorbeeld uit dat project aan het begrip dat erbij past.',
          pairs: [
            [
              'De go-live van het nieuwe systeem',
              'Output: wat het project oplevert',
            ],
            [
              'Kortere doorlooptijd van orders',
              'Uitkomst: de verandering in prestatie',
            ],
            [
              'Het geld dat die kortere doorlooptijd oplevert',
              'Baten: het geld dat de verandering oplevert',
            ],
            [
              'Een gepland deel van de scope dat mag vallen',
              'Scopereserve: meestal de Coulds',
            ],
          ],
          why: 'De go-live is de output, wat het project oplevert. De uitkomst is de verandering in prestatie, zoals een kortere doorlooptijd, en de baten zijn het geld dat dat oplevert. De scopereserve is het deel van de scope dat mag vallen.',
        },
        {
          kind: 'all',
          q: 'Een project heeft een vaste datum en budget en loopt vier weken achter. De eisen zijn verdeeld in Must, Should en Could. Welke maatregelen passen bij de agile aanpak DSDM? Kies alle juiste antwoorden.',
          options: [
            'De Coulds uit de planning halen',
            'De Shoulds laten vallen als de Coulds niet genoeg zijn',
            'De go-live een maand opschuiven',
            'Het budget verhogen om meer mensen toe te voegen',
            'Een vervolgrelease afspreken voor wat afvalt',
          ],
          answers: [
            'De Coulds uit de planning halen',
            'De Shoulds laten vallen als de Coulds niet genoeg zijn',
            'Een vervolgrelease afspreken voor wat afvalt',
          ],
          why: 'DSDM zet tijd en geld vast en laat de scope meebewegen: eerst vallen de Coulds, dan de Shoulds. Een vervolgrelease maakt dat geloofwaardig. De datum schuiven of het budget verhogen draait de aanpak om.',
        },
        {
          q: 'Een netbeheerder moet van de wet elk kwartaal een rapport aan de toezichthouder sturen. Het nieuwe systeem moet dat maken, maar het project loopt vier weken achter. Welke plek krijgt het rapport in de scope?',
          options: [
            'Als Must die blijft staan, ook als je andere eisen schrapt',
            'Als Could, want die eisen vallen als eerste bij een tegenvaller',
            'Als Should: een omweg kan de eerste maanden volstaan',
            'Als Won’t have: het rapport kan in een vervolgrelease komen',
          ],
          answer: 'Als Must die blijft staan, ook als je andere eisen schrapt',
          why: 'Wat de wet of de toezichthouder eist, kan niet meebewegen en is dus nooit een Could. De reserve bestaat uit de Coulds, het deel dat zonder gevolgen kan vallen.',
        },
      ],
      situation: {
        scene: 'Bij een snackfabrikant moet het MES live voor de kerstpiek; daarna is er tot maart geen ruimte. Het plan heeft geen Coulds: alles is Must of Should. De projectleider zegt: “Dat zien we wel als het zover is.”',
        ask: 'Wat breng je in, en wat wil je nu afgesproken hebben?',
        model: '“Ik zou het liever nu bekijken, nu het rustig is. Met een harde datum is de scope onze enige knop, en er valt nu niets te schrappen. Ik zou met de proceseigenaren de Shoulds doorlopen en zo’n vijfde markeren als eerste die gaat als we achterlopen, met een datum voor een vervolgrelease. En dat zou ik in het verslag van de stuurgroep zetten, zodat het later geen verrassing is.”',
        rubric: [
          'Legt uit waarom een harde datum de scope tot de knop maakt',
          'Stelt voor nu een reserve van zo’n 20% te markeren',
          'Laat het afspreken in de stuurgroep, met een vervolgrelease',
        ],
        pushback: {
          lines: [
            '“Als we nu dingen als schrapbaar markeren, denkt de business dat ze die helemaal niet krijgen.”',
            '“De partner heeft beloofd dat alles past. Waarom plannen op mislukking?”',
          ],
          model: '“Daarom krijgt de vervolgrelease een datum, zodat schrappen later betekent, niet nooit. En ik hoop dat de partner gelijk heeft. Maar een reserve kost niets als we hem niet nodig hebben, en als we hem wel nodig hebben, beslissen we rustig in plaats van in de laatste week voor kerst.”',
          rubric: [
            'Koppelt schrapbaar aan een vervolgrelease met datum',
            'Brengt de reserve als goedkope verzekering, niet als wantrouwen',
            'Wijst op de kosten van beslissen onder druk',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een project met een harde go-live-datum de scope moet laten meebewegen, en hoe je dat voorbereidt voordat er iets misgaat.',
      terms: [
        {
          term: 'IJzeren driehoek',
          def: 'De balans tussen tijd, geld en scope: staat er één vast, dan moet een ander meegeven.',
        },
        {
          term: 'Scopereserve',
          def: 'Een gepland deel van de scope, meestal de Coulds, dat je mag laten vallen om datum en budget te halen.',
        },
        {
          term: 'Traceability-matrix',
          def: 'Tabel die elke requirement koppelt aan de processtap, het testscript en de uitkomst die hij ondersteunt.',
        },
        {
          term: 'Vervolgrelease',
          def: 'Een latere release met een eigen datum, budget en team, voor wat uit de eerste is geschrapt.',
        },
      ],
    },
    {
      id: 'pm.itproject.saas',
      gist: 'Bij ERP en MES kies je meestal tussen kopen en huren (SaaS), en je legt vast wie wat doet: leverancier, implementatiepartner of jij.',
      title: 'Bouwen, kopen of huren: SaaS en wie wat doet',
      pre: [
        {
          q: 'Een bakkerijgroep kiest een SaaS-ERP. Het abonnement kost zo’n € 137.000 per jaar en de implementatiepartner offreert € 350.000 om het in te richten. Hoe verhoudt inrichten zich meestal tot het abonnement?',
          options: [
            'Inrichten kost ongeveer evenveel als een paar jaar abonnement',
            'Inrichten kost maar een klein deel van één jaar abonnement',
            'Bij SaaS is geen inrichting nodig, dus het systeem werkt vanaf de eerste dag',
            'De softwareleverancier betaalt de inrichting, als deel van het abonnement',
          ],
          answer: 'Inrichten kost ongeveer evenveel als een paar jaar abonnement',
          why: 'Configureren, data migreren, koppelingen bouwen, testen en trainen kost maanden werk. Die rekening ligt vaak in dezelfde orde als een paar jaar licenties.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Bouwen, kopen of huren',
          teach: [
            'Er zijn drie manieren om aan een nieuw systeem te komen. Zelf bouwen: maatwerksoftware die precies past, maar die je voor altijd zelf onderhoudt. Een pakket kopen en op je eigen servers draaien, on-premises. Of huren als SaaS, software as a service: je gebruikt het via de browser en de leverancier regelt alles.\n\nVoor ERP en MES wordt zelf bouwen nog maar zelden gedaan. De keuze gaat meestal tussen kopen en huren.',
          ],
          why: [
            'Wie bouwt, onderhoudt de software voor altijd zelf. Wie koopt, draait het pakket op eigen servers. Wie huurt, laat de leverancier alles regelen.',
          ],
          simpler: [
            'Denk aan wonen. Je laat zelf een huis bouwen, dan klopt alles maar het onderhoud blijft voor altijd van jou. Je koopt een huis en onderhoudt het zelf. Of je huurt: de verhuurder repareert het dak en jij betaalt maandelijks.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'parties',
          title: 'Leverancier en implementatiepartner',
          teach: [
            'Er zijn bijna altijd twee partijen. De softwareleverancier maakt het pakket, zoals SAP, Microsoft of een MES-maker. De implementatiepartner is een apart bedrijf dat het voor jou inricht, je data migreert, de koppelingen bouwt en je mensen traint.\n\nJe tekent vaak met allebei een contract. Gaat er iets mis, dan kan de een naar de ander wijzen. Spreek dus vroeg af wie waarvoor verantwoordelijk is.',
          ],
          why: [
            'Het pakket maken en het inrichten zijn verschillend werk, met andere vaardigheden. Daarom doen vaak twee bedrijven het, en bij een probleem kan het ene naar het andere wijzen.',
          ],
          simpler: [
            'Denk aan zonnepanelen. De fabrikant maakt de panelen, de installateur legt ze op het dak en sluit ze aan. Valt de opbrengst tegen, dan wijst de installateur naar de fabrikant en de fabrikant naar de installateur.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'money',
          title: 'Licentie of abonnement',
          teach: [
            'Het geld werkt anders. On-premises koop je een licentie, het recht om de software te gebruiken, met een groot bedrag vooraf en een jaarlijkse onderhoudsvergoeding. Bij SaaS betaal je een abonnement: een vast bedrag per gebruiker per maand, vaak voor drie tot vijf jaar, inclusief hosting en updates.\n\nDaarmee verschuiven de kosten van capex, een investering die je over jaren afschrijft, naar opex, bedrijfskosten in het resultaat van elk jaar. Een financieel directeur kijkt naar dat verschil.',
          ],
          why: [
            'Een licentie koop je in één keer en schrijf je over jaren af. Een abonnement betaal je elk jaar mee, als kosten in het resultaat. Daarom verschuift het geld van investering naar bedrijfskosten.',
          ],
          simpler: [
            'Denk aan de koffiemachine op kantoor. Koop je de machine, dan betaal je vooraf veel en schrijf je het bedrag over jaren af. Neem je de machine in abonnement, dan betaal je elke maand en regelt de leverancier het onderhoud en het bijvullen.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'plant',
          title: 'SaaS op de fabrieksvloer',
          teach: [
            'SaaS heeft eigen aandachtspunten voor een fabriek. Updates komen op het schema van de leverancier, meerdere keren per jaar, en je test ze elke keer. Het systeem hangt af van de internetverbinding, en een lijn kan niet stoppen als die wegvalt; een MES op de vloer houdt daarom vaak een lokaal deel dat doordraait.\n\nEn je data staat bij de leverancier: waar, onder welke regels, en hoe krijg je hem terug?',
          ],
          why: [
            'Een lijn staat niet stil voor een storing van de internetverbinding. Daarom blijft een deel van het systeem lokaal draaien, en spreek je vooraf af waar de data staat en hoe je die terugkrijgt.',
          ],
          simpler: [
            'Denk aan de pinautomaat in de bedrijfskantine. Valt de internetverbinding weg, dan blijft de automaat betalingen aannemen, bewaart ze en stuurt ze later door. Zo houdt de fabriek een lokaal deel dat doordraait.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'who',
          title: 'Wie doet wat',
          teach: [
            'Wat vaak misgaat: er wordt gekozen op een demo en de licentieprijs, terwijl inrichten minstens zoveel kost. En niemand heeft opgeschreven wie wat doet, dus de eerste weken gaan op aan “dat valt niet in onze scope”.\n\nEen scherpe vraag aan het begin: “Wie doet wat: de leverancier, de partner en wij?” Zet het antwoord in één tabel die alle drie tekenen.',
          ],
          why: [
            'Wie kiest op demo en prijs, ziet de inrichting en de verdeling van taken over het hoofd. Taken die niemand heeft, vallen door de mazen tussen de drie partijen.',
          ],
          simpler: [
            'Denk aan de afwas na het huisfeest. Zonder afspraak denkt ieder dat een ander de glazen wel doet, en de glazen blijven staan. Hangt er een lijstje met namen op de keukendeur, dan staat de taak niet meer open.',
          ],
          example: {
            kind: 'worked',
            text: 'Een bakkerijgroep met vier bakkerijen kiest een SaaS-ERP voor 120 gebruikers.\n\nHet abonnement: 120 gebruikers × € 95 per gebruiker per maand = € 11.400 per maand, dus € 136.800 per jaar. Het contract loopt 3 jaar: € 410.400.\nDe implementatiepartner offreert € 350.000 voor de inrichting: configuratie, datamigratie, koppelingen met de besturing van de ovens en de etiketprinters, testen en trainen.\n\nDan maakt de projectleider één tabel met drie kolommen, leverancier, partner en bakkerijgroep, en een rij per taak. Drie rijen hebben eerst geen eigenaar: de artikeldata opschonen, de koppeling met het systeem van de transportplanner, en de nachtploeg trainen. Die blijken bij de bakkerijgroep zelf te horen, en krijgen een naam voordat het contract getekend wordt.',
          },
          ask: [
            'r6',
            'r0',
          ],
        },
      ],
      said: 'Wat je hoort van een IT-manager: “Het is SaaS, dus de leverancier regelt alles. Wij loggen gewoon in.”',
      recall: [
        {
          q: 'Een bedrijf kiest een SaaS-systeem voor 40 gebruikers à € 100 per gebruiker per maand. De implementatiepartner offreert € 130.000 voor de inrichting, helemaal gefactureerd in het eerste jaar. Wat betaalt het bedrijf in het eerste jaar?',
          options: [
            '€ 48.000',
            '€ 134.000',
            '€ 178.000',
            '€ 1.608.000',
          ],
          answer: '€ 178.000',
          why: 'Het abonnement is 40 × € 100 × 12 = € 48.000 per jaar. Met de inrichting van € 130.000 kost het eerste jaar € 178.000: veel meer dan de abonnementsprijs doet denken.',
          hint: 'De abonnementsprijs is maar een deel van de rekening. Let op wat maandelijks betaald wordt en wat eenmalig.',
        },
        {
          q: 'Wat doet de implementatiepartner?',
          hint: 'Het pakket komt van de maker. Wat moet er nog gebeuren voordat jouw bedrijf ermee kan werken?',
          options: [
            'Ontwikkelt het softwarepakket en brengt de updates ervoor uit',
            'Beheert de servers en het datacenter voor de SaaS-leverancier',
            'Controleert het contract van de leverancier namens het bedrijf',
            'Richt het pakket voor jou in: configuratie, data, koppelingen',
          ],
          answer: 'Richt het pakket voor jou in: configuratie, data, koppelingen',
          why: 'De leverancier maakt het pakket; de partner past het aan jouw bedrijf aan. Vaak twee verschillende bedrijven met twee contracten.',
        },
        {
          q: 'Hoe verschuiven de kosten als een bedrijf van een on-premises licentie naar SaaS gaat?',
          options: [
            'Van jaarlijkse bedrijfskosten naar een eenmalige investering vooraf',
            'Er verschuift niets: SaaS is gewoon een andere naam voor een licentie',
            'Van een eenmalige investering naar jaarlijkse bedrijfskosten',
            'Van het budget van de fabriek naar het budget van de leverancier',
          ],
          answer: 'Van een eenmalige investering naar jaarlijkse bedrijfskosten',
          why: 'Een licentie is een groot bedrag vooraf (capex); een abonnement betaal je elk jaar (opex).',
        },
        {
          q: 'Waarom houdt een MES op de vloer vaak een lokaal deel, ook als SaaS?',
          options: [
            'Omdat SaaS-software in een fabriek geen machines mag aansturen',
            'Zodat de lijn door kan als de internetverbinding wegvalt',
            'Omdat de leverancier minder rekent voor data die lokaal staat',
            'Omdat operators lokale schermen makkelijker vinden dan een browser',
          ],
          answer: 'Zodat de lijn door kan als de internetverbinding wegvalt',
          why: 'Een lijn kan niet stoppen voor een internetstoring. Het lokale deel werkt door en stuurt de data later door.',
        },
        {
          kind: 'match',
          q: 'Er zijn drie manieren om aan een nieuw systeem te komen. Koppel elke omschrijving aan de manier.',
          pairs: [
            [
              'Maatwerksoftware die precies past en die je zelf blijft onderhouden',
              'Zelf bouwen',
            ],
            [
              'Een pakket kopen en op je eigen servers draaien',
              'On-premises',
            ],
            [
              'Software via de browser gebruiken terwijl de leverancier alles regelt',
              'Huren als SaaS',
            ],
          ],
          why: 'Zelf bouwen past precies maar kost je blijvend onderhoud. On-premises is een gekocht pakket op je eigen servers. Bij SaaS huur je het pakket en regelt de leverancier de rest.',
        },
        {
          kind: 'all',
          q: 'Een fabriek kiest een SaaS-MES voor de vloer. Welke aandachtspunten horen bij SaaS voor een fabriek? Kies alle juiste antwoorden.',
          options: [
            'Je betaalt vooraf een licentie voor het hele pakket',
            'Updates komen op het schema van de leverancier, dus je test ze bij iedere update',
            'Een lijn kan niet stoppen als de internetverbinding wegvalt',
            'Je beheert zelf de servers waarop het systeem draait',
            'De data staat bij de leverancier: waar, onder welke regels, en hoe krijg je die terug?',
          ],
          answers: [
            'Updates komen op het schema van de leverancier, dus je test ze bij iedere update',
            'Een lijn kan niet stoppen als de internetverbinding wegvalt',
            'De data staat bij de leverancier: waar, onder welke regels, en hoe krijg je die terug?',
          ],
          why: 'Bij SaaS volgen de updates het schema van de leverancier, hangt het systeem aan de internetverbinding en staat de data bij de leverancier. Een licentie vooraf en eigen servers horen bij on-premises.',
        },
        {
          q: 'Twee weken na de start zegt de implementatiepartner van een bakkerijgroep: “Dat valt niet in onze scope.” Wat had dat voorkomen?',
          options: [
            'Het contract met de partner op nacalculatie zetten in plaats van een vaste prijs',
            'Kiezen op de beste demo en de laagste prijs van de licentie voor het pakket',
            'Vooraf in één tabel vastleggen wie wat doet, getekend door alle partijen',
            'Het abonnement met de leverancier voor een langere looptijd afsluiten, tegen korting',
          ],
          answer: 'Vooraf in één tabel vastleggen wie wat doet, getekend door alle partijen',
          why: 'Taken zonder eigenaar vallen tussen de partijen door. Eén tabel met een rij per taak, getekend door alle drie, laat vooraf zien wie wat doet.',
        },
      ],
      situation: {
        scene: 'Een meubelmaker heeft getekend bij een SaaS-ERP-leverancier. De partner begint volgende maand. Bij de kick-off zegt de operationeel manager: “Het zit nu allemaal in de cloud, dus IT en de partner doen het. Mijn mensen blijven produceren.”',
        ask: 'Wat zeg je tegen de operationeel manager?',
        model: '“De leverancier draait de servers, dat klopt. Maar niemand buiten dit bedrijf kent jullie artikelen, jullie routings en jullie uitzonderingen. Je planners en ploegleiders moeten de data opschonen, hun eigen processen testen en collega’s helpen trainen. Ik zou één tabel maken van wie wat doet, leverancier, partner en jullie, en deze maand per afdeling een key user aanwijzen.”',
        rubric: [
          'Scheidt wat SaaS overneemt van wat bij het bedrijf blijft',
          'Noemt het concrete werk voor zijn mensen: data, testen, trainen',
          'Stelt een verantwoordelijkhedentabel en benoemde key users voor',
        ],
        pushback: {
          lines: [
            '“We betalen de partner een fortuin. Laat die het maar doen.”',
            '“Mijn planners draaien al overuren. Ik kan niemand missen.”',
          ],
          model: '“De partner kan configureren, maar kan niet weten welke van jullie 9.000 artikelen nog gebruikt worden. Die kennis zit bij je planners. Kun je ze niet missen, dan plannen we vervanging voor die maanden, of schuiven we de go-live. Live gaan zonder iemand van jullie in de tests is de dure optie.”',
          rubric: [
            'Legt uit wat de partner niet kan weten',
            'Biedt vervanging of een latere datum in plaats van toe te geven',
            'Noemt de kosten van live gaan zonder de business',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen de softwareleverancier en de implementatiepartner, en wat er bij SaaS nog steeds bij jou blijft.',
      terms: [
        {
          term: 'SaaS',
          def: 'Software as a service: je huurt complete software via de browser; de leverancier draait hem.',
        },
        {
          term: 'Softwareleverancier',
          def: 'Het bedrijf dat het pakket maakt en de updates uitbrengt, zoals SAP of een MES-maker.',
        },
        {
          term: 'Implementatiepartner',
          def: 'Het bedrijf dat het pakket voor jou inricht, data migreert, koppelingen bouwt en mensen traint.',
        },
        {
          term: 'Licentie',
          def: 'Het recht om software te gebruiken, meestal gekocht met een groot bedrag vooraf en een jaarlijkse onderhoudsvergoeding.',
        },
        {
          term: 'Abonnement',
          def: 'Een vast bedrag per gebruiker per maand voor SaaS, inclusief hosting en updates, vaak voor meerdere jaren.',
        },
        {
          term: 'Opex',
          def: 'Bedrijfskosten die in het resultaat van elk jaar landen, tegenover capex, een investering die je over jaren afschrijft.',
        },
      ],
    },
    {
      id: 'pm.itproject.selection',
      gist: 'Leg criteria en gewichten vast voordat je de voorstellen ziet, en laat elke leverancier jouw scenario’s tonen in een scripted demo.',
      title: 'Een selectie die standhoudt',
      pre: [
        {
          q: 'Twee MES-leveranciers scoren 3,55 en 3,65 van de 5 in een gewogen vergelijking. Wat betekent dat kleine verschil meestal?',
          options: [
            'De leverancier met 3,65 is duidelijk beter en moet gewoon gekozen worden',
            'De vergelijking is vast verkeerd gedaan en moet helemaal over',
            'Beide leveranciers zijn te zwak en de zoektocht moet opnieuw beginnen',
            'Het verschil valt binnen de onzekerheid van de scores, dus kijk verder',
          ],
          answer: 'Het verschil valt binnen de onzekerheid van de scores, dus kijk verder',
          why: 'Scores van 1 tot 5 zijn oordelen. Een verschil van 0,10 kan omslaan bij een kleine verandering in de gewichten, dus je kijkt waar ze echt verschillen.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Van longlist tot RFP',
          teach: [
            'Een selectie loopt in stappen. Een longlist van acht tot tien kandidaten uit marktonderzoek. Een RFI, request for information: een korte vragenlijst om te zien wie überhaupt past. Een shortlist van een stuk of drie. Dan een RFP, request for proposal: jouw requirements, scenario’s en contractvoorwaarden, waarop zij reageren met een voorstel en een prijs.\n\nNetbeheerders moeten bij grote opdrachten de aanbestedingsregels volgen: criteria vooraf vastgelegd en bekendgemaakt, en geen informele favorieten.',
          ],
          why: [
            'Elke stap maakt de groep kleiner en de vergelijking dieper. Goedkope vragen zeven af, en het dure werk van scenario’s en prijzen blijft voor de kandidaten die overblijven.',
          ],
          simpler: [
            'Denk aan het kiezen van de camping voor de zomer. Je zoekt op de kaart naar campings, stuurt een korte vraag of er plaats is en vraagt bij de overgebleven campings naar de prijs en de voorwaarden. Zo word je steeds kritischer zonder alles uit te zoeken.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'matrix',
          title: 'De beoordelingsmatrix',
          teach: [
            'Spreek de beoordelingsmatrix af voordat je de voorstellen ziet: de criteria, hun gewichten en wat een 1 en een 5 betekenen. Bijvoorbeeld: functionele fit 35%, totale kosten 25%, sterkte van de partner 20%, techniek en koppelingen 20%.\n\nElke leverancier krijgt per criterium een score van 1 tot 5; vermenigvuldig met het gewicht en tel op. Door de gewichten eerst vast te leggen, kan niemand de uitkomst achteraf sturen.',
          ],
          why: [
            'Gewichten die je kiest nadat de scores bekend zijn, nemen onbewust de kant van de favoriet. Vooraf vastleggen maakt de uitkomst eerlijk, ook voor de partij die verliest.',
          ],
          simpler: [
            'Denk aan de jury van de talentenjacht. De punten voor zang, show en originaliteit liggen vooraf vast. Veranderen ze nadat de acts klaar zijn, dan wint wie de jury toevallig mooi vond.',
          ],
          ask: [
            'r2',
            'r0',
          ],
        },
        {
          id: 'demo',
          title: 'De scripted demo',
          teach: [
            'De scripted demo is de kern. Elke leverancier laat jouw scenario’s zien met jouw data, volgens hetzelfde script: “Een batch die kwaliteit blokkeert, een herbewerkingsorder, een terugroepactie bij een klant.” Niet hun eigen gepolijste rondleiding.\n\nKey users scoren live, per scenario. Je ziet snel wie het echt in de standaard heeft en wie slides laat zien of belooft “dat staat op de roadmap”.',
          ],
          why: [
            'Een eigen rondleiding laat alleen zien wat goed werkt. Met jouw scenario’s en jouw data zie je wat het pakket zelf doet, en kun je de leveranciers naast elkaar leggen.',
          ],
          simpler: [
            'Denk aan de auditie voor het toneelstuk. Alle acteurs spelen dezelfde tekst, zodat de regisseur rechtstreeks vergelijkt. Laat iedere acteur een eigen monoloog kiezen, dan vergelijk je de teksten en niet de acteurs.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'reference',
          title: 'Referentiebezoek en partnerteam',
          teach: [
            'Dan een referentiebezoek: je bezoekt of belt een klant van vergelijkbare omvang en sector, liefst een die met dezelfde partner werkte. Vraag: “Wat zou je anders doen? Hoe gingen de eerste weken na de go-live? Hoeveel wijzigingsverzoeken had je?”\n\nHet team van de partner is net zo belangrijk als de software. Vraag naar de namen van de consultants die het werk echt gaan doen, en spreek ze.',
          ],
          why: [
            'Een klant die het project heeft doorgemaakt, vertelt wat de folder niet zegt. En omdat de consultants van de partner het werk doen, telt hun ervaring net zo zwaar als het pakket.',
          ],
          simpler: [
            'Denk aan het laten verbouwen van de badkamer. De folder van de aannemer is mooi. Een gezin dat vorig jaar verbouwde, vertelt of het werk op tijd klaar was. Je wilt ook weten wie van de ploeg in jouw badkamer komt werken.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Wat vaak misgaat',
          teach: [
            'Wat vaak misgaat: het besluit valt voor het proces, omdat de IT-directeur al een favoriet heeft; of de gewichten worden aangepast als de scores binnen zijn. Allebei maken ze van de matrix een versiering.\n\nLiggen de scores dicht bij elkaar, kies dan niet op de decimalen. Ga terug naar de scenario’s waarin de leveranciers echt verschillen, en naar de referenties. Een scherpe vraag: “Hebben we de gewichten vastgelegd voordat we de voorstellen openden?”',
          ],
          why: [
            'Een score met decimalen ziet er exact uit, maar de scores zijn schattingen. Een klein verschil valt binnen de onzekerheid, dus de decimalen beslissen niets.',
          ],
          simpler: [
            'Denk aan de personenweegschaal. Stap je er telkens opnieuw op, dan staan er iets andere cijfers achter de komma. Dat kleine verschil zegt niets over je gewicht. Kijk liever naar wat duidelijk verschilt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een kabelfabrikant vergelijkt twee MES-leveranciers op de shortlist. De gewichten lagen vast voordat de voorstellen binnenkwamen: functionele fit 35%, totale kosten 25%, partner 20%, techniek 20%.\n\nLeverancier A scoort 4, 3, 4, 3. Gewogen: 0,35 × 4 + 0,25 × 3 + 0,20 × 4 + 0,20 × 3 = 1,40 + 0,75 + 0,80 + 0,60 = 3,55.\nLeverancier B scoort 5, 2, 3, 4. Gewogen: 1,75 + 0,50 + 0,60 + 0,80 = 3,65.\n\nOp de MES-shortlist ligt leverancier B 0,10 voor op A. Als controle probeert het team andere redelijke gewichten: fit 30% en partner 25%. Dan scoort A 1,20 + 0,75 + 1,00 + 0,60 = 3,55 en B 1,50 + 0,50 + 0,75 + 0,80 = 3,55. Gelijkspel.\n\nDe decimalen beslissen dus niet. Het team gaat terug naar het demoscenario waarin ze het meest verschilden, de terugroepactie, en belt voor elk een tweede referentie.',
            split: 'Op de MES-shortlist',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort na een demo van een leverancier: “Zag je dat dashboard? Dat is precies wat we nodig hebben.”',
      recall: [
        {
          q: 'Een scoringsmatrix heeft deze gewichten: fit 50%, kosten 30%, partner 20%. Een leverancier scoort 5 op fit, 2 op kosten en 2 op partner. Wat is de gewogen score?',
          options: [
            '2,6',
            '3,0',
            '3,5',
            '9,0',
          ],
          answer: '3,5',
          why: '0,50 × 5 + 0,30 × 2 + 0,20 × 2 = 2,5 + 0,6 + 0,4 = 3,5.',
          hint: 'Elke score telt mee naar verhouding van zijn eigen gewicht.',
        },
        {
          q: 'Wat maakt een scripted demo anders dan een gewone demo van een leverancier?',
          hint: 'Bedenk wat het lastig maakt om twee gewone demo’s te vergelijken.',
          options: [
            'Elke leverancier toont jouw scenario’s met jouw data, op één script',
            'De demo is korter dan gewoonlijk en laat de hoogtepunten zien',
            'De demo wordt gegeven in de demo-omgeving van de leverancier, met standaard voorbeelddata',
            'De demo wordt gegeven door de implementatiepartner in plaats van de leverancier',
          ],
          answer: 'Elke leverancier toont jouw scenario’s met jouw data, op één script',
          why: 'Zo zijn leveranciers vergelijkbaar en zie je wat er echt in de standaard zit, in plaats van een gepolijste rondleiding.',
        },
        {
          q: 'Waarom leg je de gewichten van de beoordelingsmatrix vast voordat je de voorstellen opent?',
          options: [
            'Omdat de aanbestedingswet voor ieder bedrijf dezelfde gewichten voorschrijft',
            'Zodat niemand de uitkomst achteraf kan sturen door ze te veranderen',
            'Omdat de leveranciers de gewichten moeten kennen om hun prijs te bepalen',
            'Zodat het scoren minder tijd kost als de voorstellen binnenkomen',
          ],
          answer: 'Zodat niemand de uitkomst achteraf kan sturen door ze te veranderen',
          why: 'Gewichten die je kiest na het zien van de scores, bevoordelen meestal de optie die iemand al wilde.',
        },
        {
          q: 'Voordat je een softwarepakket kiest, bezoek je een bedrijf dat het al gebruikt. Welke vraag levert daar het meeste op?',
          options: [
            'Hoeveel gebruikers en vestigingen hebben jullie nu op het systeem?',
            'Zijn jullie tevreden over de software en over de leverancier?',
            'Welke versie van de software draaien jullie op dit moment?',
            'Wat zouden jullie nu anders doen, en hoe ging de go-live?',
          ],
          answer: 'Wat zouden jullie nu anders doen, en hoe ging de go-live?',
          why: 'Die haalt lessen en problemen boven. “Zijn jullie tevreden?” levert meestal een beleefd ja op.',
        },
        {
          kind: 'order',
          q: 'Zet de stappen van een leveranciersselectie in de goede volgorde.',
          items: [
            'Een longlist maken uit marktonderzoek',
            'Een RFI sturen om te zien wie past',
            'Een shortlist van de kandidaten kiezen',
            'Een RFP sturen met requirements en scenario’s',
          ],
          why: 'Je begint breed met de longlist en zeeft met de korte vragenlijst, de RFI, tot een shortlist. Pas dan vraag je van de overblijvers met de RFP een volledig voorstel en een prijs.',
        },
        {
          kind: 'all',
          q: 'Een voedingsbedrijf kiest een MES-leverancier met een scoretabel van criteria en gewichten. In welke situaties is die tabel alleen nog voor de vorm? Kies alle juiste antwoorden.',
          options: [
            'De criteria en gewichten staan vast voordat de voorstellen worden geopend',
            'De IT-directeur heeft al een favoriet voordat de scores binnen zijn',
            'De leveranciers laten dezelfde scenario’s zien met dezelfde data',
            'De gewichten worden aangepast nadat de scores bekend zijn',
            'Key users scoren de scenario’s tijdens de demo',
          ],
          answers: [
            'De IT-directeur heeft al een favoriet voordat de scores binnen zijn',
            'De gewichten worden aangepast nadat de scores bekend zijn',
          ],
          why: 'De matrix is alleen eerlijk als het besluit niet al valt voor het proces en de gewichten na de scores niet meer veranderen. Vaste criteria vooraf, dezelfde scenario’s voor iedere leverancier en scoren tijdens de demo horen bij een goede selectie.',
        },
      ],
      situation: {
        scene: 'Een verpakkingsbedrijf selecteert een nieuw ERP. Na de eerste demo zegt de IT-directeur: “Leverancier X is het, hun schermen zijn veel mooier. Laten we de andere twee demo’s overslaan en tijd besparen.” De beoordelingsmatrix is nog niet afgesproken.',
        ask: 'Wat stel je voor?',
        model: '“Mooie schermen zijn belangrijk voor de gebruikers, dus dat houden we als criterium. Maar voordat we kiezen, zou ik deze week de criteria en gewichten vastleggen, en alle drie de leveranciers hetzelfde script geven met onze drie lastigste scenario’s: een kwaliteitsblokkade, een spoedorder met een materiaaltekort, en een terugroepactie. Twee extra demo’s kosten twee dagen. Een verkeerde ERP-keuze kost jaren.”',
        rubric: [
          'Houdt het punt van de directeur als één criterium tussen andere',
          'Stelt voor criteria en gewichten vast te leggen voor de volgende demo’s',
          'Vraagt om dezelfde scripted scenario’s voor alle leveranciers',
        ],
        pushback: {
          lines: [
            '“Ik heb drie ERP-projecten gedaan. Ik zie het meteen als een systeem goed is.”',
            '“De andere twee zijn duidelijk zwakker. Waarom hun tijd en de onze verspillen?”',
          ],
          model: '“Juist door je ervaring wil ik graag dat jij de scenario’s mee schrijft. Is X de beste, dan laat de scripted demo dat zwart op wit zien, en dan kan het bestuur de keuze niet meer betwijfelen. Twee dagen nu beschermen jouw besluit later.”',
          rubric: [
            'Gebruikt zijn ervaring in plaats van ertegenin te gaan',
            'Brengt het proces als bescherming van zijn keuze',
            'Houdt de kosten van twee extra demo’s in verhouding',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een leveranciersselectie opzet, van longlist tot keuze, en waarom je eerst de beoordelingsmatrix vastlegt.',
      terms: [
        {
          term: 'RFI',
          def: 'Request for information: een korte vragenlijst om te zien welke leveranciers überhaupt passen.',
        },
        {
          term: 'RFP',
          def: 'Request for proposal: jouw requirements, scenario’s en voorwaarden, waarop leveranciers reageren met een voorstel en een prijs.',
        },
        {
          term: 'Shortlist',
          def: 'De paar kandidaten, vaak een stuk of drie, die na de eerste ronde overblijven en volledig vergeleken worden.',
        },
        {
          term: 'Beoordelingsmatrix',
          def: 'Criteria met gewichten en scores van 1 tot 5, afgesproken voordat de voorstellen geopend worden.',
        },
        {
          term: 'Scripted demo',
          def: 'Een demo waarin elke leverancier jouw scenario’s laat zien met jouw data, volgens hetzelfde script.',
        },
        {
          term: 'Referentiebezoek',
          def: 'Een vergelijkbare klant van de leverancier bezoeken of bellen om te horen hoe het project en de go-live echt gingen.',
        },
      ],
    },
    {
      id: 'pm.itproject.tco',
      gist: 'TCO zijn alle kosten over de levensduur, niet alleen de licentie; tel je eigen uren mee als ze vervanging nodig hebben of ander werk verdringen.',
      title: 'De totale kosten over vijf jaar',
      pre: [
        {
          q: 'Een ERP-voorstel vergelijkt leveranciers op licentieprijs. Welke kosten ontbreken het vaakst in zo’n vergelijking?',
          options: [
            'De btw op de licenties en op de maandelijkse facturen van de partner',
            'De uren van je eigen key users en hun vervanging',
            'De eigen marketing- en verkoopkosten van de leverancier voor de deal',
            'De kosten van het printen en tekenen van de contracten met beide partijen',
          ],
          answer: 'De uren van je eigen key users en hun vervanging',
          why: 'Key users steken maanden in ontwerp, testen en training. Moet iemand intussen hun gewone werk doen, dan kost dat echt geld, en dat staat in geen enkele offerte.',
        },
      ],
      parts: [
        {
          id: 'tco',
          title: 'Alle kosten over de levensduur',
          teach: [
            'TCO, total cost of ownership, zijn alle kosten van een systeem over zijn levensduur, meestal vergeleken over vijf jaar. Niet alleen de licentie of het abonnement.\n\nDe gebruikelijke lijst: licenties of abonnement; de implementatiepartner; je eigen uren; koppelingen met het MES, de weegschalen, de etiketprinters of het financiële systeem; datamigratie; training; hosting en hardware; ondersteuning en onderhoud; upgrades; en aan het eind de kosten van vertrekken.',
          ],
          why: [
            'De prijs in de offerte is maar een deel van wat het systeem kost. Pas als je alle kostenposten over vijf jaar optelt, kun je offertes eerlijk vergelijken.',
          ],
          simpler: [
            'Denk aan de printer die in de winkel weinig kost. Daarna koop je jarenlang inktpatronen en papier, en soms is er een reparatie. Wie alleen naar de prijs op het bord kijkt, kiest de verkeerde printer.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'hours',
          title: 'Je eigen uren en backfill',
          teach: [
            'Je eigen uren zijn de vaakst vergeten regel. Key users, de ervaren medewerkers die meehelpen met ontwerpen, testen en trainen, steken vaak maandenlang een groot deel van hun week in het project.\n\nMoet iemand anders hun gewone werk doen, dan is dat backfill: een tijdelijke vervanger of overuren, en dat kost geld. Reken het mee. Doe je dat niet, dan haalt het project ongemerkt capaciteit weg bij de productie.',
          ],
          why: [
            'Key users doen het projectwerk naast of in plaats van hun gewone werk. Dat werk blijft liggen of moet door een ander worden gedaan, en dat kost echt geld of capaciteit.',
          ],
          simpler: [
            'Denk aan de kassamedewerker die een week vrijkomt om de nieuwe kassa te testen. Wie vult de uren aan de kassa in de tussentijd? Een invalkracht of overwerk kost geld, en die kosten horen bij de nieuwe kassa, ook al staan ze niet op de rekening van de leverancier.',
          ],
          example: {
            kind: 'faded',
            text: 'Een metaalbewerker vergelijkt de TCO over vijf jaar van een SaaS-ERP. Ga eerst uit van geen prijsverhogingen.\n\nAbonnement: € 120.000 per jaar × 5 = € 600.000.\nImplementatiepartner: € 450.000.\nEigen uren: 6 key users steken 12 maanden lang 40% van hun tijd in het project, dus 6 × 0,4 = 2,4 voltijdjaren. Backfill kost € 70.000 per voltijdjaar: 2,4 × € 70.000 = € 168.000.\nKoppelingen met het MES en de weegschalen: € 80.000.',
            ask: 'Wat is de TCO over vijf jaar, en wat voegt een prijsindexatie van 4% per jaar vanaf jaar 2 toe?',
            reveal: 'Zonder indexatie: € 600.000 + € 450.000 + € 168.000 + € 80.000 = € 1.298.000. Met 4% per jaar vanaf jaar 2 wordt het abonnement € 120.000, € 124.800, € 129.800, € 135.000 en € 140.400: zo’n € 650.000, dus ongeveer € 50.000 meer. TCO zo’n € 1.348.000. De licentie is minder dan de helft van het verhaal. Vraag in het contract om een plafond op de indexatie.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'curves',
          title: 'Kostencurves en prijsindexatie',
          teach: [
            'De kostencurves verschillen. On-premises betekent een groot bedrag vooraf, dan onderhoud, en om de paar jaar nieuwe hardware. SaaS begint lager, maar loopt elk jaar door.\n\nOver vijf jaar liggen de twee vaak dicht bij elkaar; over tien jaar kan het veel schelen. Kijk naar de prijsindexatie in een SaaS-contract: de jaarlijkse prijsverhoging. Zonder plafond tellen een paar procent per jaar flink op.',
          ],
          why: [
            'Een abonnement loopt elk jaar door, dus een jaarlijkse verhoging werkt telkens door op het nieuwe bedrag. Zonder plafond stapelt elke stijging zich op de vorige.',
          ],
          simpler: [
            'Denk aan het abonnement van de sportschool. Stijgt de prijs elk jaar met een percentage over de vorige prijs, dan betaal je de volgende keer over een hoger bedrag. Staat er een plafond in de voorwaarden, dan blijft de stijging binnen de perken.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'estimates',
          title: 'Schattingen en exitkosten',
          teach: [
            'Schattingen voor de implementatie groeien meestal. Vraag de partner om een bandbreedte, niet om één getal, en houd een reserve aan. Vraag wat er niet in de offerte zit: reiskosten, licenties voor testomgevingen, de koppelingen met je andere systemen.\n\nEn kijk naar de exitkosten: wat het kost om te vertrekken, zoals je data eruit halen, een migratie naar het volgende systeem, of de rest van een contract afkopen.',
          ],
          why: [
            'Bij een schatting zit het onbekende nog in het werk, en dat blijkt later. Daarom vraag je een bandbreedte en houd je een reserve aan. Ook vertrekken kost geld, want die rekening komt aan het eind.',
          ],
          simpler: [
            'Denk aan het laten schilderen van het huis. De schilder noemt een bedrag, maar de rekening groeit als er houtrot onder de verf zit. Vraag daarom vooraf een marge, en vraag ook wat het kost om de stellingen weer weg te halen.',
          ],
          ask: [
            'r4',
            'r5',
          ],
        },
        {
          id: 'experts',
          title: 'Tel je eigen uren mee?',
          teach: [
            'Waar experts verschillen: moet je de uren van je eigen medewerkers wel meetellen, die worden toch al betaald? Eén verdedigbare lijn: tel ze mee als ze vervanging nodig hebben of ander werk verdringen. Voor key users is dat bijna altijd zo.\n\nEen scherpe vraag bij elk voorstel: “Welke kosten zitten in deze offerte, en welke komen bij ons terecht?” Zet allebei in één tabel over vijf jaar.',
          ],
          why: [
            'Betaalde uren zijn niet gratis als ze iets anders verdringen. De maat is of het werk blijft liggen of een vervanger kost.',
          ],
          simpler: [
            'Denk aan de vrijwilligers die het dorpsfeest opbouwen. Ze krijgen geen loon, maar als ze op een werkdag meedoen, ligt hun eigen werk stil. Dat kost iets, ook al staat er geen bedrag op een factuur.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in een directievergadering: “De SaaS-optie is € 120.000 per jaar. Dat is een stuk goedkoper dan wat we nu aan het oude systeem kwijt zijn.”',
      recall: [
        {
          q: 'Vier key users besteden elk 10 maanden lang 25% van hun tijd aan een project. Backfill (vervanging) kost € 5.000 per voltijdmaand. Wat kost de backfill over het hele project?',
          options: [
            '€ 12.500',
            '€ 50.000',
            '€ 60.000',
            '€ 200.000',
          ],
          answer: '€ 50.000',
          why: '4 × 0,25 × 10 = 10 voltijdmaanden; × € 5.000 = € 50.000.',
          hint: 'Reken eerst de deeltijduren van alle key users om naar voltijdmaanden.',
        },
        {
          q: 'Een directeur vergelijkt twee ERP-offertes en kijkt alleen naar de prijs van de licentie of het abonnement. Waar kan hij beter op vergelijken?',
          options: [
            'De licentieprijs per gebruiker per maand, keer het aantal gebruikers',
            'De kosten van de implementatiepartner, inclusief reiskosten',
            'De jaarlijkse onderhoudsvergoeding die de leverancier rekent voor support',
            'De TCO: alle kosten over de levensduur, meestal vijf jaar',
          ],
          answer: 'De TCO: alle kosten over de levensduur, meestal vijf jaar',
          why: 'Inclusief je eigen uren, koppelingen, training, hosting, upgrades en de kosten van vertrekken.',
        },
        {
          q: 'Twee SaaS-offertes hebben in jaar één dezelfde abonnementsprijs. Eén noemt geen plafond op de jaarlijkse prijsverhoging. Waarom is dat een risico?',
          options: [
            'Omdat elke stijging over vijf jaar op de vorige stapelt',
            'Omdat de leverancier zonder plafond functies uit het pakket mag halen',
            'Omdat indexatie in Nederlandse contracten niet is toegestaan',
            'Omdat zonder plafond het aantal gebruikers niet meer vastligt',
          ],
          answer: 'Omdat elke stijging over vijf jaar op de vorige stapelt',
          why: 'Bij 4% per jaar kost een abonnement van € 120.000 over vijf jaar zo’n € 50.000 meer. Een plafond beperkt dat.',
        },
        {
          q: 'Wanneer tel je de uren van je eigen medewerkers mee in de TCO?',
          options: [
            'Niet: ze staan op de loonlijst en worden toch betaald',
            'Pas als de implementatiepartner vraagt om ze mee te tellen',
            'Als ze vervanging nodig hebben of ander werk verdringen',
            'Voor de IT-medewerkers wel, voor de key users uit de business niet',
          ],
          answer: 'Als ze vervanging nodig hebben of ander werk verdringen',
          why: 'Dan kosten de uren echt geld of echte capaciteit, en dat is voor key users bijna altijd zo.',
        },
        {
          kind: 'all',
          q: 'De partner offreert de implementatie van een SaaS-ERP voor een metaalbewerker. Welke kosten staan vaak niet in zo’n offerte? Kies alle juiste antwoorden.',
          options: [
            'De uren van de partner voor het ontwerp',
            'Reiskosten van de consultants',
            'De configuratie die de partner zelf uitvoert',
            'Licenties voor de testomgevingen',
            'De koppelingen met je andere systemen',
          ],
          answers: [
            'Reiskosten van de consultants',
            'Licenties voor de testomgevingen',
            'De koppelingen met je andere systemen',
          ],
          why: 'Vraag altijd wat er niet in de offerte zit. Reiskosten, licenties voor testomgevingen en koppelingen met je andere systemen komen vaak bij je terecht. Het ontwerp en de configuratie staan wel in de offerte.',
        },
        {
          kind: 'match',
          q: 'Een metaalbewerker rekent uit wat een SaaS-ERP in totaal gaat kosten. Koppel elk begrip uit die berekening aan wat het is.',
          pairs: [
            [
              'Backfill',
              'Tijdelijke vervanging of overuren voor key users',
            ],
            [
              'Prijsindexatie',
              'De jaarlijkse prijsverhoging in het contract',
            ],
            [
              'Exitkosten',
              'Data eruit halen, migreren en het contract afkopen',
            ],
            [
              'Bandbreedte',
              'Een schatting met minimum en maximum in plaats van één getal',
            ],
          ],
          why: 'Backfill betaalt het gewone werk van key users in het project. Indexatie is de jaarlijkse stijging, exitkosten zijn wat vertrekken kost, en een bandbreedte laat zien hoe onzeker een schatting is.',
        },
      ],
      situation: {
        scene: 'Bij een voedingsbedrijf heeft de CFO twee ERP-voorstellen gekregen. Op één slide: SaaS € 110.000 per jaar, on-premises € 400.000 eenmalig plus € 80.000 onderhoud per jaar. Hij vraagt je: “Wat is goedkoper?”',
        ask: 'Wat antwoord je?',
        model: '“Op deze twee regels lijkt SaaS over vijf jaar goedkoper. Maar dit is misschien de helft van de kosten. Ik zou beide opties in één tabel over vijf jaar zetten: de partner, onze eigen key users en hun vervanging, koppelingen, hardware voor de on-premises optie, prijsverhogingen en de kosten van vertrekken. Dan is het verschil misschien kleiner, of omgekeerd. Ik kan die tabel volgende week klaar hebben.”',
        rubric: [
          'Beantwoordt eerst de vraag op de gegeven cijfers',
          'Noemt de ontbrekende kostenregels concreet',
          'Stelt één tabel over vijf jaar voor, met een datum',
        ],
        pushback: {
          lines: [
            '“Ik hoef geen studie, ik wil donderdag een getal.”',
            '“Onze eigen mensen staan al op de loonlijst. Blaas de cijfers niet op.”',
          ],
          model: '“Donderdag kan: ik geef je een bandbreedte in plaats van één getal, met de drie grootste onzekerheden erbij. En onze mensen staan op de loonlijst, klopt. Ik tel hun uren alleen mee waar we vervanging moeten inhuren of andere projecten uitstellen, en die laat ik apart zien, zodat jij kunt beslissen.”',
          rubric: [
            'Haalt de deadline met een bandbreedte',
            'Scheidt betaalde uren van echte extra kosten',
            'Laat de beslissing zichtbaar bij de CFO',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat TCO is, en welke drie kosten het vaakst ontbreken in een ERP-vergelijking.',
      terms: [
        {
          term: 'TCO',
          def: 'Total cost of ownership: alle kosten van een systeem over zijn levensduur, meestal vergeleken over vijf jaar.',
        },
        {
          term: 'Backfill',
          def: 'Tijdelijke vervanging of overuren om het gewone werk te doen van medewerkers die in het project zitten.',
        },
        {
          term: 'Prijsindexatie',
          def: 'De jaarlijkse prijsverhoging in een contract, vaak gekoppeld aan inflatie; liefst met een plafond.',
        },
        {
          term: 'Exitkosten',
          def: 'Wat het kost om een systeem te verlaten: data eruit halen, migreren en de rest van een contract afkopen.',
        },
      ],
    },
    {
      id: 'pm.itproject.contract',
      gist: 'Koppel betalingen aan geaccepteerde resultaten en leg in het contract vast hoe je al je data terugkrijgt als het contract stopt.',
      title: 'Het contract: wat je vastlegt voordat je tekent',
      pre: [
        {
          q: 'Een implementatiepartner stelt voor om 40% bij ondertekening, 40% na het ontwerp en 20% bij de go-live betaald te krijgen. Wat is het grootste risico voor de klant?',
          options: [
            'De partner kan misschien niet op de afgesproken datum met het project beginnen',
            'Bij ondertekening ligt de scope nog niet vast, dus de prijs kan nog stijgen',
            'De laatste 20% bij de go-live is te klein om de partner tot het eind betrokken te houden',
            'Het meeste geld is betaald voordat iets bewezen werkt',
          ],
          answer: 'Het meeste geld is betaald voordat iets bewezen werkt',
          why: '80% is betaald voor het testen. Faalt het systeem dan in de test, dan heeft de klant weinig drukmiddel over.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Vaste prijs of nacalculatie',
          teach: [
            'Er zijn meestal twee contracten. Het abonnement bij de softwareleverancier, met de service level agreement over beschikbaarheid en ondersteuning. En het implementatiecontract met de partner.\n\nVoor de implementatie is de grote keuze: vaste prijs of nacalculatie, in IT ook regie genoemd. Een vaste prijs, scope en prijs vooraf afgesproken, legt het risico bij de partner, maar vraagt een vaste scope; elke wijziging wordt een onderhandeling. Bij nacalculatie (time and materials) betaal je per gewerkt uur: flexibel, maar je moet zelf hard sturen.',
          ],
          why: [
            'Bij een vaste prijs draagt de partner het risico en verdedigt daarom de scope scherp. Bij nacalculatie draagt de klant dat risico en kan het werk meebewegen.',
          ],
          simpler: [
            'Denk aan de taxi naar het vliegveld. Spreek je vooraf een vast bedrag af, dan betaal je dat ook bij een omweg door de file, maar de chauffeur wil geen extra stop. Loopt de meter mee, dan kun je onderweg bijsturen, maar de rit kan duurder uitvallen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'milestones',
          title: 'Betalen na bewijs',
          teach: [
            'Een gangbare middenweg: nacalculatie tot en met het ontwerp, daarna een vaste prijs per fase als de scope helder is.\n\nKoppel betalingen aan bewijs. Een mijlpaalbetaling wordt betaald als een resultaat is geaccepteerd, niet als een datum voorbij is: na goedkeuring van het ontwerp, na de sign-off van de gebruikersacceptatietest, bij de go-live, en een laatste deel na de eerste weken ondersteuning.',
          ],
          why: [
            'Wie betaalt voordat iets bewezen werkt, heeft geen drukmiddel meer. Een betaling na acceptatie houdt de partner aan het resultaat gebonden.',
          ],
          simpler: [
            'Denk aan de bruiloftsfotograaf. Betaal je alles bij het boeken, dan weet je pas bij het album of de foto’s goed zijn. Betaal je een deel na de foto’s en de rest na het album, dan blijft de fotograaf tot het einde betrokken.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'exit',
          title: 'Exitclausule en lock-in',
          teach: [
            'Je data is van jou. Een exitclausule regelt hoe je al je data terugkrijgt als het contract stopt: in welk formaat, binnen hoeveel dagen, tegen welke kosten, en hoe lang de leverancier hem bewaart voordat hij wordt gewist.\n\nZonder die clausule loop je het risico op vendor lock-in: je blijft bij een leverancier niet omdat hij goed is, maar omdat vertrekken te veel kost.',
          ],
          why: [
            'Wie niet weg kan zonder de data kwijt te raken, moet blijven en elke prijsverhoging slikken. Een exitclausule maakt vertrekken betaalbaar en houdt de leverancier scherp.',
          ],
          simpler: [
            'Denk aan het overstappen van telefoonabonnement. Kun je je nummer en je contacten meenemen, dan stap je zonder gedoe over. Moet je alles opnieuw opbouwen, dan blijf je bij de oude aanbieder, ook al is die duur.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'gdpr',
          title: 'Persoonsgegevens en veiligheid',
          teach: [
            'Verwerkt de leverancier persoonsgegevens voor jou, zoals namen van medewerkers of klanten, dan eist de AVG een verwerkersovereenkomst: een contract over wat de leverancier met die gegevens mag en hoe hij ze beschermt. Vraag ook waar de data staat.\n\nVoor een netbeheerder, onderdeel van de vitale infrastructuur, komen daar beveiligingseisen bij en het recht om die te controleren.',
          ],
          why: [
            'Een leverancier die persoonsgegevens voor jou verwerkt, doet dat onder jouw verantwoordelijkheid. De wet wil daarom op papier weten wat er met die gegevens mag gebeuren.',
          ],
          simpler: [
            'Denk aan de hondenoppas tijdens je vakantie. Je geeft de sleutel en de gegevens van de dierenarts af. Je spreekt vooraf af wat de oppas wel en niet met je huis en je hond mag doen, en hoe de sleutel veilig blijft.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'watch',
          title: 'Waar je nog op let',
          teach: [
            'Kijk ook naar: het plafond op de prijsindexatie; of je het aantal gebruikers kunt verlagen, niet alleen verhogen; en wat erbij inbegrepen is, zoals testomgevingen.\n\nWaar experts verschillen: juristen richten zich op de aansprakelijkheidsgrenzen, terwijl ERP-projecten vooral mislukken op een vage scope en acceptatie. Steek je tijd waar het risico zit. Een scherpe vraag voor je tekent: “Op welke geaccepteerde resultaten betalen we, en hoe gaan we weg?”',
          ],
          why: [
            'Deze punten werken elk jaar door in wat je betaalt, en achteraf onderhandelen is moeilijker dan vooraf afspreken, omdat je dan geen alternatief meer hebt.',
          ],
          simpler: [
            'Denk aan de zorgverzekering. Je wilt weten wat erbij zit, of je later kunt afbouwen en of de premie onbeperkt kan stijgen. Wat je niet vooraf leest, ontdek je pas bij de rekening.',
          ],
          example: {
            kind: 'faded',
            text: 'Een voedingsbedrijf staat op het punt een implementatiecontract met een vaste prijs van € 450.000 te tekenen. De partner stelt voor: 40% bij ondertekening, 40% na het ontwerp, 20% bij de go-live.\n\nStap 1: je ziet dat er € 360.000 betaald zou zijn voor één enkele test.\nStap 2: je stelt een nieuw plan voor, elke betaling na een geaccepteerd resultaat: 10% bij ondertekening (€ 45.000), 20% als het ontwerp is goedgekeurd (€ 90.000), 30% na de sign-off van de gebruikersacceptatietest (€ 135.000), 25% bij de go-live (€ 112.500).',
            ask: 'Wat is het laatste deel, hoeveel is het, en onder welke voorwaarde wordt het betaald?',
            reveal: 'De laatste 15%, € 67.500, wordt betaald als de hypercare, de extra ondersteuning in de eerste weken na de go-live, is afgesloten op afgesproken criteria: bijvoorbeeld twee weken geen open prioriteit-1-tickets en de eerste maandafsluiting gedaan in het nieuwe systeem. Zo blijven de beste mensen van de partner op de vloer tot het systeem stabiel is. Controle: 10 + 20 + 30 + 25 + 15 = 100%.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort van de accountmanager van een partner: “Dit is ons standaardcontract. Al onze klanten tekenen het zoals het is.”',
      recall: [
        {
          q: 'Een conceptcontract betaalt de partner 30% op 1 juni, de dag dat het ontwerp klaar moet zijn. Wat verander je?',
          options: [
            'De datum naar 1 juli schuiven, zodat de partner een hele maand speling heeft',
            'Pas betalen als jij het ontwerp hebt goedgekeurd, welke datum het ook is',
            'Betalen zodra de partner de ontwerpdocumenten bij jou heeft ingeleverd',
            'Deze termijn naar de go-live schuiven, als het goedgekeurde systeem zich bewijst',
          ],
          answer: 'Pas betalen als jij het ontwerp hebt goedgekeurd, welke datum het ook is',
          why: 'Een betaling volgt op een geaccepteerd resultaat. Een nieuwe datum blijft een datum, inleveren is geen goedkeuren, en wachten tot de go-live laat het ontwerp zonder reden onbetaald.',
        },
        {
          q: 'Wat is het grootste nadeel van een vaste prijs voor een implementatie?',
          options: [
            'Elke wijziging in de vaste scope wordt een onderhandeling',
            'De klant draagt al het risico als het werk langer duurt dan gepland',
            'De partner kan op elk moment zonder opzegtermijn stoppen',
            'Hij is niet toegestaan voor SaaS-systemen onder het Nederlandse recht',
          ],
          answer: 'Elke wijziging in de vaste scope wordt een onderhandeling',
          why: 'De partner draagt het risico, dus hij verdedigt de scope scherp. Wijzigingen kosten tijd en geld om af te spreken.',
        },
        {
          q: 'Na twee jaar wil een bedrijf van zijn SaaS-ERP naar een ander pakket, maar de leverancier levert de data alleen in een eigen formaat en na maanden. Welke clausule had dat moeten regelen?',
          options: [
            'Een SLA: beschikbaarheid en reactietijden van de ondersteuning',
            'Een verwerkersovereenkomst: wat de leverancier met persoonsgegevens mag',
            'Een exitclausule: formaat, termijn, kosten en wissen van de data',
            'Een mijlpaalbetaling: betalen na een geaccepteerd resultaat',
          ],
          answer: 'Een exitclausule: formaat, termijn, kosten en wissen van de data',
          why: 'Formaat, termijn, kosten en wanneer de leverancier hem wist. Zonder clausule wordt vertrekken duur: vendor lock-in.',
        },
        {
          q: 'Een bedrijf koopt een SaaS-pakket. Onder welke voorwaarde eist de AVG een verwerkersovereenkomst met de leverancier?',
          options: [
            'Bij ieder softwarepakket dat het bedrijf koopt, ook zonder persoonsgegevens',
            'Als de leverancier namens het bedrijf persoonsgegevens verwerkt',
            'Pas als de data op servers buiten de Europese Unie staat',
            'Pas bij systemen met meer dan 250 gebruikers of 1.000 records',
          ],
          answer: 'Als de leverancier namens het bedrijf persoonsgegevens verwerkt',
          why: 'Dan is de leverancier verwerker, en de AVG eist een contract over wat hij met de gegevens mag en hoe hij ze beschermt.',
        },
        {
          kind: 'all',
          q: 'Een voedingsbedrijf onderhandelt over een SaaS-abonnement voor zijn ERP. Welke afspraken wil je vastleggen? Kies alle juiste antwoorden.',
          options: [
            'Een plafond op de jaarlijkse prijsverhoging',
            'Dat het aantal gebruikers na de start niet meer omlaag kan',
            'Dat je het aantal gebruikers ook kunt verlagen',
            'Welke testomgevingen bij de prijs inbegrepen zijn',
            'Dat de leverancier de prijs jaarlijks zonder grens mag verhogen',
          ],
          answers: [
            'Een plafond op de jaarlijkse prijsverhoging',
            'Dat je het aantal gebruikers ook kunt verlagen',
            'Welke testomgevingen bij de prijs inbegrepen zijn',
          ],
          why: 'Kijk naar het plafond op de prijsindexatie, of je het aantal gebruikers kunt verlagen en niet alleen verhogen, en wat erbij inbegrepen is, zoals testomgevingen. Niet kunnen verlagen en zonder grens verhogen werken tegen jou.',
        },
        {
          kind: 'match',
          q: 'Koppel elke contractterm aan wat hij regelt.',
          pairs: [
            [
              'Vaste prijs',
              'Prijs en scope vooraf, het risico ligt bij de partner',
            ],
            [
              'Nacalculatie',
              'Betalen per gewerkt uur, zelf hard sturen',
            ],
            [
              'Mijlpaalbetaling',
              'Betalen na een geaccepteerd resultaat',
            ],
            [
              'Exitclausule',
              'Hoe je de data terugkrijgt als het contract stopt',
            ],
          ],
          why: 'Bij een vaste prijs ligt het risico bij de partner, bij nacalculatie betaal je de gewerkte uren. Een mijlpaalbetaling hangt aan een geaccepteerd resultaat, en een exitclausule regelt het terugkrijgen van de data.',
        },
      ],
      situation: {
        scene: 'Een netbeheerder staat op het punt een SaaS-contract te tekenen voor zijn nieuwe systeem voor assetmanagement. In het concept staat geen exitclausule en geen verwerkersovereenkomst. De inkoopmanager zegt: “Juridische zaken heeft naar de aansprakelijkheid gekeken. Laten we tekenen, de leverancier wil het dit kwartaal rond.”',
        ask: 'Wat breng je in voordat er getekend wordt?',
        model: '“De aansprakelijkheid is geregeld, mooi. Er ontbreken twee dingen die later pijn doen. Een exitclausule: hoe we al onze assetdata terugkrijgen, in welk formaat en hoe snel, als we ooit weggaan. En een verwerkersovereenkomst, want het systeem bevat namen van onze monteurs. En voor vitale infrastructuur zou ik onze beveiligingseisen en een controlerecht toevoegen. Het kwartaal van de leverancier is hun deadline, niet de onze.”',
        rubric: [
          'Erkent wat er al gedaan is voordat hij de gaten benoemt',
          'Noemt de exitclausule en de verwerkersovereenkomst concreet',
          'Voegt het beveiligingspunt voor vitale infrastructuur toe',
        ],
        pushback: {
          lines: [
            '“Als we het contract nu weer openbreken, verliezen we de korting die ze boden.”',
            '“Het is een grote leverancier. Die gaat er niet met onze data vandoor.”',
          ],
          model: '“Laten we het ze vragen: de meeste grote leveranciers hebben een standaard exitbijlage en verwerkersovereenkomst klaarliggen, dus het kan dagen duren, geen maanden. En ik hoop dat ze er nooit ergens mee vandoor gaan. De clausule is voor de dag dat wij weg willen, of dat zij worden overgenomen. Een korting is weinig waard als vertrekken ons een jaar kost.”',
          rubric: [
            'Laat zien dat de oplossing snel en standaard kan zijn',
            'Legt uit dat de clausule voor gewone gebeurtenissen is, niet uit wantrouwen',
            'Weegt de korting af tegen de kosten van vertrekken',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je in een ERP- of SaaS-contract vastlegt voordat je tekent: betalingen, data en vertrekken.',
      terms: [
        {
          term: 'Nacalculatie',
          def: 'Contract waarbij je de werkelijk gewerkte uren betaalt (regie, time and materials); flexibel, maar je moet het werk zelf sturen.',
        },
        {
          term: 'Mijlpaalbetaling',
          def: 'Een betaling die volgt als een resultaat is geaccepteerd, niet als een datum voorbij is.',
        },
        {
          term: 'Exitclausule',
          def: 'Deel van een contract dat regelt hoe je je data terugkrijgt als het stopt: formaat, termijn, kosten en wissen.',
        },
        {
          term: 'Vendor lock-in',
          def: 'Vastzitten aan een leverancier omdat vertrekken te veel kost, niet omdat hij de beste is.',
        },
        {
          term: 'Verwerkersovereenkomst',
          def: 'Contract dat de AVG eist als een leverancier persoonsgegevens voor jou verwerkt.',
        },
      ],
    },
    {
      id: 'pm.itproject.rollout',
      gist: 'Een invoering is big bang of gefaseerd: gefaseerd kost extra maar verkleint het risico per stap; ga nooit live in je piekseizoen.',
      title: 'Hoe een invoering verloopt: big bang of gefaseerd',
      pre: [
        {
          q: 'Een zuivelgroep met drie fabrieken voert een nieuw MES in. Wat is het grootste voordeel van eerst bij één fabriek beginnen?',
          options: [
            'Er staat minder productie tegelijk op het spel, en je leert voor de rest',
            'Het is goedkoper dan de fabrieken gelijktijdig omzetten',
            'De leverancier geeft een flinke korting op de licenties voor een pilotfabriek',
            'Het oude systeem kan bij de drie fabrieken eerder uit',
          ],
          answer: 'Er staat minder productie tegelijk op het spel, en je leert voor de rest',
          why: 'Een gefaseerde start beperkt de schade van een slechte go-live en laat je het plan verbeteren voordat de grotere fabrieken volgen.',
        },
      ],
      parts: [
        {
          id: 'phases',
          title: 'ERP, MES en de fases',
          teach: [
            'Een ERP is het bedrijfssysteem voor orders, inkoop, voorraad en kosten, zoals SAP. Een MES is het systeem op de vloer dat de orders per lijn aanstuurt en registreert wat er gemaakt, verbruikt en afgekeurd wordt.\n\nInvoeren gaat in fases. De methode van SAP, SAP Activate, noemt de kernfases prepare, explore, realize, deploy en run: voorbereiden, de standaard naast je proces leggen, bouwen en testen, omschakelen, en draaiend houden. Elke leverancier gebruikt andere namen; de volgorde is dezelfde.',
          ],
          why: [
            'Een ERP en een MES doen ander werk en raken andere mensen, maar elke invoering volgt dezelfde volgorde van voorbereiden tot draaien. De namen verschillen per leverancier, de volgorde niet.',
          ],
          simpler: [
            'Denk aan het aanleggen van de moestuin. Je bereidt de grond voor, legt de bedden naast de plattegrond van je tuin, zaait en plant, laat de oogst beginnen en houdt de tuin daarna draaiend. Hoe de bedden heten, maakt niet uit; de volgorde blijft gelijk.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'golive',
          title: 'De go-live-dag',
          teach: [
            'De go-live is de dag dat het nieuwe systeem het officiële wordt: vanaf dan gaan nieuwe orders, voorraadmutaties en terugmeldingen alleen nog in het nieuwe systeem. Het oude, het legacysysteem, wordt niet meer gebruikt voor nieuw werk.\n\nAlles in het project wijst naar die dag. Daarom kies je de datum zorgvuldig.',
          ],
          why: [
            'Zolang het oude en het nieuwe systeem nieuwe orders aannemen, weet niemand welke voorraad klopt. Daarom is er een dag waarop het oude systeem stopt voor nieuw werk.',
          ],
          simpler: [
            'Denk aan de nieuwe bankpas. Vanaf de dag op de brief werkt de oude pas niet meer voor betalingen. Bleven de oude pas en de nieuwe pas samen werken, dan weet niemand meer welk saldo klopt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'bang',
          title: 'Big bang of gefaseerd',
          teach: [
            'Er zijn twee manieren om live te gaan. Big bang: alle vestigingen en afdelingen schakelen op dezelfde dag om. Het voordeel: één omschakeling, en geen tijdelijke koppelingen tussen oud en nieuw. Het nadeel: alles staat tegelijk op het spel.\n\nEen gefaseerde invoering gaat per vestiging, per lijn of per module. Vaak begint die met een pilot: één vestiging of lijn die voorgaat, zodat je leert voordat de rest volgt.',
          ],
          why: [
            'Bij een big bang is er één omschakeling en dus één moment van risico, maar dan voor alles tegelijk. Een gefaseerde invoering spreidt het risico, maar houdt oud en nieuw langer naast elkaar.',
          ],
          simpler: [
            'Denk aan het vervangen van de computers op school. Alle lokalen in het weekend is snel, maar valt iets uit, dan heeft de hele school geen les. Lokaal voor lokaal duurt langer en vraagt tijdelijke koppelingen, maar je leert van de lokalen die al klaar zijn.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'mes',
          title: 'MES per lijn, ERP per vestiging',
          teach: [
            'In fabrieken wordt een MES vaak per lijn of per fabriek ingevoerd. Een ERP omvat financiën en voorraad voor een heel bedrijf of een hele vestiging, dus dat schakelt meestal een hele vestiging tegelijk om.\n\nGefaseerd kost extra: tijdelijke koppelingen tussen oude en nieuwe systemen, en een langer project. Dat is de prijs van een kleiner risico per stap.',
          ],
          why: [
            'Een MES stuurt een lijn aan en kan lijn voor lijn over. Een ERP bindt financiën en voorraad van de hele vestiging, dus die gaat vaak in één keer. Gefaseerd kost extra: tijdelijke koppelingen en een langer project.',
          ],
          simpler: [
            'Denk aan de stoplichten in de stad. De installatie vervang je kruispunt voor kruispunt, net als een MES per lijn. De centrale besturing voor het hele stadscentrum gaat ineens om, net als een ERP voor de vestiging.',
          ],
          example: {
            kind: 'worked',
            text: 'Een zuivelgroep voert een nieuw MES in bij drie fabrieken. Fabriek A maakt 20% van het volume, B 35% en C 45%. December is de piek, met de kerstdesserts.\n\nOptie 1, big bang: alle drie de fabrieken schakelen in één weekend in oktober om. Gaat het mis, dan staat 100% van de productie op het spel, twee maanden voor de piek.\nOptie 2 voor de drie zuivelfabrieken, gefaseerd: A als pilot in maart, B in juni, C in september. Een tijdelijke koppeling houdt B en C een paar maanden verbonden met het oude systeem; de partner offreert daar € 40.000 voor, en het project duurt zes maanden langer.\n\nDe groep kiest optie 2. Gaat de pilot mis, dan staat 20% van het volume op het spel in plaats van 100%, en de lessen uit A maken B en C soepeler. C, de grootste, gaat in september live, met drie maanden om te stabiliseren voor december.',
            split: 'Optie 2 voor',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'timing',
          title: 'De timing: niet in het piekseizoen',
          teach: [
            'De timing telt net zo zwaar als de aanpak. In 1999 ging de Amerikaanse chocolademaker Hershey in juli live met een nieuw ERP, en kon volgens het blad CIO door orderproblemen in het Halloweenseizoen voor zo’n 100 miljoen dollar aan orders niet leveren.\n\nDe les: ga nooit live in je piekseizoen. Een scherpe vraag: “Wat is onze rustigste maand, en staat de go-live daar gepland?”',
          ],
          why: [
            'In het piekseizoen is er geen ruimte om problemen op te lossen, en elke gemiste order kost omzet die je niet meer inhaalt. Een rustige maand geeft tijd om te stabiliseren.',
          ],
          simpler: [
            'Denk aan de ijssalon. In januari kun je rustig de nieuwe kassa uitproberen. Wissel je de kassa op een hete zaterdag in juli, dan staat de rij tot buiten en kost elke fout klanten.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort van een plantmanager: “Zet het gewoon in één keer allemaal aan. Dan is de pijn in een week voorbij.”',
      recall: [
        {
          q: 'Een groothandel heeft één locatie, waar verkoop, voorraad en inkoop elke order binnen een uur afhandelen. De projectleider vraagt of die afdelingen tegelijk overgaan of een voor een. Welke redenering klopt?',
          options: [
            'Big bang, want één trainingsronde en één weekend maken het de veiligste weg',
            'Gefaseerd, want voorraad en inkoop merken niets zolang verkoop eerst gaat',
            'Gefaseerd, want zo kan een afdeling rustig haar eigen orderfouten oplossen',
            'Big bang, want bij splitsen gaan de orders heen en weer tussen de systemen',
          ],
          answer: 'Big bang, want bij splitsen gaan de orders heen en weer tussen de systemen',
          why: 'Bij afdelingen die zo nauw verbonden zijn, vraagt een voor een overgaan voor bijna elke order tijdelijke koppelingen tussen oud en nieuw. Eén overstap voorkomt die, tegen meer risico op die dag.',
          hint: 'Bedenk hoe een order door dit bedrijf loopt.',
        },
        {
          q: 'Wat betekent go-live?',
          hint: 'Denk aan het woord live, zoals bij een live-uitzending. Wat telt vanaf dat moment?',
          options: [
            'De dag dat de leverancier de software en de eerste licenties levert',
            'De dag dat de eerste test begint in de nieuwe testomgeving',
            'De dag dat de contracten met leverancier en partner getekend worden',
            'De dag dat het nieuwe systeem het officiële wordt voor nieuw werk',
          ],
          answer: 'De dag dat het nieuwe systeem het officiële wordt voor nieuw werk',
          why: 'Vanaf de go-live gaan nieuwe orders en voorraadmutaties alleen in het nieuwe systeem; het legacysysteem wordt niet meer gebruikt voor nieuw werk.',
        },
        {
          q: 'Wat is het grootste nadeel van een gefaseerde invoering?',
          options: [
            'Het hele bedrijf staat op één dag tegelijk op het spel',
            'Tijdelijke koppelingen en een langer project kosten extra',
            'Je kunt van de eerste vestiging niets leren voor de volgende',
            'De gebruikers bij de latere vestigingen krijgen geen training',
          ],
          answer: 'Tijdelijke koppelingen en een langer project kosten extra',
          why: 'Oude en nieuwe systemen moeten een tijd met elkaar praten, en het project duurt langer. Dat is de prijs van een kleiner risico.',
        },
        {
          q: 'Chocoladefabrikant Hershey ging in 1999 live met nieuwe systemen en kreeg daarna grote problemen met leveren. Welke les over de planning van een go-live leer je hieruit?',
          options: [
            'Gebruik altijd een big bang om de pijn kort te houden',
            'Gebruik nooit één systeem voor orders en voorraad',
            'Ga nooit live in je piekseizoen',
            'Ga altijd live op een maandagochtend',
          ],
          answer: 'Ga nooit live in je piekseizoen',
          why: 'Hershey ging live toen de Halloweenbestellingen binnenkwamen en kon dat seizoen voor zo’n 100 miljoen dollar aan orders niet leveren.',
        },
        {
          kind: 'match',
          q: 'Een zuivelgroep voert nieuwe software in. Koppel de twee systemen en de twee projectfasen aan hun omschrijving.',
          pairs: [
            [
              'Het bedrijfssysteem voor orders, inkoop, voorraad en kosten',
              'ERP',
            ],
            [
              'Het systeem op de vloer dat orders per lijn aanstuurt en registreert',
              'MES',
            ],
            [
              'De standaard naast je proces leggen',
              'Explore',
            ],
            [
              'Bouwen en testen',
              'Realize',
            ],
          ],
          why: 'Een ERP is het bedrijfssysteem voor orders, inkoop, voorraad en kosten; een MES stuurt de orders per lijn aan op de vloer. Bij SAP Activate is explore het naast elkaar leggen van de standaard en je proces en realize het bouwen en testen.',
        },
        {
          kind: 'all',
          q: 'Een zuivelfabriek denkt na over een big bang. Welke uitspraken horen bij een big bang? Kies alle juiste antwoorden.',
          options: [
            'De vestigingen en afdelingen schakelen op dezelfde dag om',
            'Eén vestiging gaat voor en de rest leert ervan',
            'Er zijn geen tijdelijke koppelingen tussen oud en nieuw',
            'Het project duurt langer door tijdelijke koppelingen',
            'Het hele bedrijf staat tegelijk op het spel',
          ],
          answers: [
            'De vestigingen en afdelingen schakelen op dezelfde dag om',
            'Er zijn geen tijdelijke koppelingen tussen oud en nieuw',
            'Het hele bedrijf staat tegelijk op het spel',
          ],
          why: 'Bij een big bang schakelt alles op één dag om. Dat geeft één omschakeling zonder tijdelijke koppelingen, maar alles staat tegelijk op het spel. Een pilot en een langer project met tijdelijke koppelingen horen bij gefaseerd.',
        },
      ],
      situation: {
        scene: 'Een kunststofverwerker met twee vestigingen plant zijn ERP-go-live op 1 november, omdat dan het budgetjaar afloopt. Sales vertelt je terloops dat november en december de drukste maanden zijn, met de helft van de jaarorders voor het tuinseizoen.',
        ask: 'Wat breng je in, en bij wie?',
        model: '“Ik zou het deze week bij de sponsor neerleggen, voordat het plan vastligt. Live gaan in de twee drukste maanden betekent dat elk opstartprobleem de helft van onze jaarorders raakt. Ik zou twee opties bekijken: eind augustus live, zodat we twee rustige maanden hebben om te stabiliseren, of in januari na de piek. Het budgetjaar is een financiële vraag; een verloren orderseizoen niet.”',
        rubric: [
          'Brengt het vroeg bij de sponsor',
          'Legt het risico uit in orders, niet in IT-termen',
          'Biedt twee concrete alternatieve datums',
        ],
        pushback: {
          lines: [
            '“Het budget is voor dit jaar. Gaan we in januari live, dan zijn we het geld kwijt.”',
            '“De partner zegt dat het systeem vanaf dag één stabiel is.”',
          ],
          model: '“Dan is augustus de optie: die blijft binnen dit budgetjaar. En ik hoop dat de partner gelijk heeft, maar bijna elke go-live heeft een paar lastige weken. Die heb ik liever in september dan in november, als elke gemiste order dubbel pijn doet.”',
          rubric: [
            'Vindt de optie die de budgetgrens respecteert',
            'Gaat realistisch om met de belofte van stabiel vanaf dag één, niet cynisch',
            'Houdt de focus op de kosten van problemen in de piek',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een big bang en een gefaseerde invoering, en waarom de datum van de go-live zo belangrijk is.',
      terms: [
        {
          term: 'Go-live',
          def: 'De dag dat het nieuwe systeem het officiële wordt: vanaf dan gaat nieuw werk er alleen nog in.',
        },
        {
          term: 'Legacysysteem',
          def: 'Het oude systeem dat het nieuwe vervangt.',
        },
        {
          term: 'Big bang',
          def: 'Alle vestigingen en afdelingen schakelen op dezelfde dag om naar het nieuwe systeem.',
        },
        {
          term: 'Gefaseerde invoering',
          def: 'Stap voor stap live gaan: per vestiging, per lijn of per module.',
        },
        {
          term: 'Pilot',
          def: 'De eerste vestiging of lijn die live gaat, zodat je leert voordat de rest volgt.',
        },
      ],
    },
    {
      id: 'pm.itproject.migration',
      gist: 'Ruim data op voordat je ze verhuist, oefen met proefmigraties en laat de business tekenen voor de afstemming van oud en nieuw.',
      title: 'Datamigratie: verhuizen, opschonen en tellen',
      pre: [
        {
          q: 'Bij een proefrun van een ERP-datamigratie worden 79 van de 9.950 artikelen geweigerd. Wat is de juiste reactie?',
          options: [
            'Accepteren: meer dan 99% geladen is goed genoeg om mee live te gaan',
            'De 79 artikelen tijdens het go-liveweekend een voor een met de hand laden',
            'Ze voorgoed uit het nieuwe systeem laten, want niemand zal ze missen',
            'Per oorzaak de data-eigenaar laten oplossen voor de volgende proef',
          ],
          answer: 'Per oorzaak de data-eigenaar laten oplossen voor de volgende proef',
          why: 'Elk geweigerd artikel kan voorraad of open orders hebben. De oorzaak zit meestal in de data, en de business moet die oplossen voor de echte migratie.',
        },
      ],
      parts: [
        {
          id: 'data',
          title: 'Stamdata en open posten',
          teach: [
            'Datamigratie is het verhuizen van data uit het oude systeem naar het nieuwe. Er zijn twee soorten. Stamdata zijn de vaste gegevens die veel orders gebruiken: artikelen, stuklijsten, routings, klanten, leveranciers. Open posten zijn wat op de dag van de go-live onderweg is: open orders, voorraad, onbetaalde facturen.\n\nHistorie, zoals orders van vorige jaren, wordt meestal niet gemigreerd. Die blijft leesbaar in het oude systeem of in een archief.',
          ],
          why: [
            'Stamdata zijn de vaste gegevens waar elke order op leunt, open posten zijn wat op de go-live-dag nog loopt. De historie kan in het oude systeem blijven, want die verandert niet meer.',
          ],
          simpler: [
            'Denk aan de nieuwe agenda-app. Je neemt de contactpersonen mee en de afspraken van de komende weken. De afspraken van jaren geleden blijven in de oude app of in het archief.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'cleanse',
          title: 'Eerst opschonen, door de business',
          teach: [
            'Voordat je data verhuist, ruim je op. Data opschonen betekent dubbelingen weghalen, artikelen die al jaren niemand gebruikt, verkeerde eenheden en lege velden. Rommel in het oude systeem wordt rommel in het nieuwe.\n\nOpschonen is werk voor de business, de mensen die eigenaar zijn van de data, zoals inkoop voor leveranciers en engineering voor stuklijsten. IT kan laten zien wat er mis is, maar kan niet weten welke van twee bijna gelijke artikelen het echte is.',
          ],
          why: [
            'Wat in het oude systeem rommelig is, wordt in het nieuwe rommelig. Alleen wie het werk kent, ziet welke van twee bijna gelijke artikelen het echte is, dus de business moet opschonen.',
          ],
          simpler: [
            'Denk aan de kledingkast voor de verhuizing. Alleen jijzelf weet welke trui je nog draagt en welke bijna dezelfde trui weg kan. Een ander kan wel lege hangers tellen, maar niet kiezen.',
          ],
          ask: [
            'r5',
            'r2',
          ],
        },
        {
          id: 'etl',
          title: 'Halen, omzetten, laden, oefenen',
          teach: [
            'De migratie zelf gaat in drie stappen: de data uit het oude systeem halen (extract), omzetten naar de nieuwe structuur (transform), en in het nieuwe systeem laden (load).\n\nDat oefen je meerdere keren in een proefmigratie: een proefrun naar een testomgeving. Elke proef is schoner en sneller dan de vorige. De laatste proef wordt precies getimed, want die tijd gaat in het draaiboek van het go-liveweekend.',
          ],
          why: [
            'Elke proefmigratie laat zien wat er misgaat voordat het echt telt. De laatste proef is getimed, zodat de duur in het draaiboek van het go-liveweekend klopt.',
          ],
          simpler: [
            'Denk aan het overzetten van de foto’s van de oude naar de nieuwe computer. Je haalt de map op, zet de bestanden om naar het nieuwe formaat en plaatst ze. Met een proefmap zie je wat misgaat en hoe lang het duurt.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'sign',
          title: 'Afstemming en akkoord',
          teach: [
            'Na elke lading volgt de afstemming (reconciliation): de getallen in het oude en het nieuwe systeem vergelijken en elk verschil verklaren. Hoeveel artikelen gingen eruit, hoeveel kwamen erin, hoeveel zijn geweigerd en waarom? Klopt de voorraadwaarde in euro’s? Kloppen de aantallen per magazijn?\n\nDe business tekent voor het resultaat, niet IT. Een controller tekent voor de voorraadwaarde, een planner voor de open orders.',
          ],
          why: [
            'Alleen de getallen in oud en nieuw naast elkaar bewijzen dat de data goed is aangekomen. De business tekent, omdat alleen die weet of de voorraadwaarde en de open orders kloppen.',
          ],
          simpler: [
            'Denk aan de inventarislijst bij het overdragen van een vakantiehuisje. Je telt samen wat er in de kast ligt en vergelijkt dat met de lijst; elk verschil krijgt een verklaring. De eigenaar tekent voor de lijst.',
          ],
          example: {
            kind: 'worked',
            text: 'Een maker van metalen onderdelen gaat over op een nieuw ERP. Dit is de tweede proefmigratie.\n\nOpschonen: het oude systeem heeft 12.480 artikelen. 2.530 zijn vijf jaar niet gebruikt en gaan naar het archief. Er moeten er dus 9.950 mee.\nLaden: er komen er 9.871 aan. 9.950 − 9.871 = 79 geweigerd. De oorzaak: 52 hebben geen eenheid, 27 hebben een tekeningnummer dat al bestaat.\nVoorraadwaarde: het oude systeem zegt € 4.212.000, het nieuwe € 4.198.500. Het verschil is € 13.500, 0,32%. Dat blijkt precies de voorraad van de 79 geweigerde artikelen te zijn.\n\nActie na de tweede proefmigratie: engineering lost de 27 dubbele tekeningnummers op, inkoop vult de 52 ontbrekende eenheden in, elk met een datum voor de derde proefmigratie. Het doel voor die proef: 0 geweigerd en een voorraadverschil van € 0, getekend door de controller.',
            split: 'Actie na de tweede',
          },
          ask: [
            'r3',
            'r0',
          ],
        },
        {
          id: 'late',
          title: 'Wat vaak misgaat',
          teach: [
            'Wat vaak misgaat: de migratie begint laat, en het opschonen begint pas bij de derde proef, een paar weken voor de go-live. Dan is er geen tijd meer, en gaat vuile data live “om later op te lossen”.\n\nEen scherpe vraag bij elk projectoverleg: “Hoeveel records zijn er bij de laatste proefmigratie mislukt, en wie is eigenaar van het oplossen?”',
          ],
          why: [
            'Opschonen kost tijd omdat mensen elke regel moeten beoordelen. Begint het laat, dan is er bij de proef voor de go-live geen tijd meer en gaat vuile data live.',
          ],
          simpler: [
            'Denk aan de tentamenweek. Wie pas de avond ervoor begint met leren, heeft geen tijd meer voor de lastige stof. Zo gaat vuile data live: het opschonen begon te laat.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort van een projectleider: “We migreren gewoon alles en ruimen het in het nieuwe systeem op. Dat is veel makkelijker.”',
      recall: [
        {
          q: 'Na een proefmigratie kloppen het aantal artikelen en de voorraadwaarde met het oude systeem. Wat vergelijk je nog voordat iemand tekent?',
          options: [
            'De totalen na een tweede lading, want één goede run kan toeval zijn',
            'De aantallen per magazijn, want twee fouten kunnen in een totaal wegvallen',
            'De orderhistorie van oude jaren, want planners zullen daarin willen zoeken',
            'De laadtijd per magazijn, want een trage stap kan het weekend verstoren',
          ],
          answer: 'De aantallen per magazijn, want twee fouten kunnen in een totaal wegvallen',
          why: 'Reconciliatie vergelijkt ook de aantallen per magazijn: een totaal kan kloppen terwijl de voorraad op de verkeerde plek staat.',
        },
        {
          q: 'Stamdata zijn de basisgegevens die lang hetzelfde blijven en door veel orders worden gebruikt. Welke hiervan hoort daarbij?',
          options: [
            'Een stuklijst van een eindproduct',
            'Een open klantorder voor volgende week',
            'De voorraad op een pallet in het magazijn',
            'Een onbetaalde factuur van een leverancier',
          ],
          answer: 'Een stuklijst van een eindproduct',
          why: 'Stamdata zijn vaste gegevens die veel orders gebruiken. Open orders, voorraad en facturen zijn open posten op de dag van de go-live.',
        },
        {
          lintOk: 'Opdrachtgevers verwachten vaak dat de partner de data opschoont; die kan niet weten welke artikelen kloppen.',
          q: 'In de proefmigratie blijken 2.500 artikelen dubbel of ongebruikt. Wie moet het meeste opschoonwerk doen?',
          options: [
            'De implementatiepartner, als deel van de offerte',
            'De IT-afdeling, omdat die het oude systeem al jaren beheert',
            'De business, de mensen die eigenaar zijn van de data',
            'De projectleider, omdat die de voortgang bewaakt',
          ],
          answer: 'De business, de mensen die eigenaar zijn van de data',
          why: 'IT kan laten zien wat er mis is, maar alleen inkoop, engineering en planning weten welke data klopt.',
        },
        {
          q: 'Na het laden van data in een nieuw systeem volgt de afstemming, ook wel reconciliatie. Wat doe je dan?',
          hint: 'Bedenk wat de business moet zien voordat ze de nieuwe data vertrouwt.',
          options: [
            'De data een tweede keer laden om zeker te weten dat alles is aangekomen',
            'De getallen in oud en nieuw vergelijken en elk verschil verklaren',
            'De geweigerde records wissen, zodat de tellingen weer kloppen',
            'De leverancier de gemigreerde data laten controleren en aftekenen',
          ],
          answer: 'De getallen in oud en nieuw vergelijken en elk verschil verklaren',
          why: 'Aantallen, hoeveelheden en waarden per magazijn, getekend door de business: dat is je bewijs dat de data goed is aangekomen.',
        },
        {
          kind: 'order',
          q: 'Zet de stappen van een datamigratie in de goede volgorde.',
          items: [
            'De data uit het oude systeem halen',
            'De data omzetten naar de nieuwe structuur',
            'De data in het nieuwe systeem laden',
          ],
          why: 'Eerst haal je de data uit het oude systeem (extract), dan zet je ze om naar de nieuwe structuur (transform), en pas dan laad je ze in het nieuwe systeem (load).',
        },
        {
          kind: 'all',
          q: 'Een maker van metalen onderdelen verhuist data naar een nieuw ERP. Welke gegevens neem je mee? Kies alle juiste antwoorden.',
          options: [
            'De orders van jaren geleden, voor de historie',
            'De artikelen die nog in gebruik zijn',
            'De stuklijsten en routings van de producten',
            'Artikelen die al jaren niemand heeft gebruikt',
            'De open klantorders op de dag van de go-live',
          ],
          answers: [
            'De artikelen die nog in gebruik zijn',
            'De stuklijsten en routings van de producten',
            'De open klantorders op de dag van de go-live',
          ],
          why: 'Je neemt stamdata mee, zoals artikelen, stuklijsten en routings, en de open posten op de dag van de go-live. Historie blijft in het oude systeem of in een archief, en artikelen die al jaren niemand gebruikt, horen in het archief.',
        },
        {
          q: 'De business begint het opschonen van de data pas bij de derde proefmigratie, enkele weken voor de go-live. Wat gebeurt er meestal?',
          options: [
            'De leverancier schoont de data automatisch op tijdens het laden',
            'Er is geen tijd meer, vuile data gaat live en blijft liggen',
            'De proefmigratie slaagt toch, omdat het laden de fouten herstelt',
            'De business kan het in de week voor de go-live rustig afronden',
          ],
          answer: 'Er is geen tijd meer, vuile data gaat live en blijft liggen',
          why: 'Opschonen kost weken, en dat blijkt bij de derde proef te laat. Dan gaat vuile data live “om later op te lossen”, en dat lukt zelden. Laden herstelt geen fouten.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder loopt de migratie van 180.000 assets, zoals kabels, moffen en stations, naar een nieuw systeem achter. De tweede proefmigratie weigerde 6.000 records. De data-eigenaar bij assetmanagement zegt: “Daar hebben we geen tijd voor. IT kan het oplossen.”',
        ask: 'Wat zeg je, en wat stel je voor?',
        model: '“Ik snap het, je team zit vol. Maar IT kan niet weten welke van twee moffen in de database de mof in de grond is. Ik zou de 6.000 sorteren op oorzaak; meestal verklaren drie of vier oorzaken het grootste deel, en sommige kun je in één keer oplossen. Dan spreken we met je team een aantal per week af en een datum voor de derde proefmigratie. Past dat niet, dan gaat het als risico voor de go-live naar de stuurgroep.”',
        rubric: [
          'Legt uit waarom alleen de data-eigenaar kan bepalen wat klopt',
          'Stelt voor op oorzaak te sorteren om het werk kleiner te maken',
          'Spreekt een weekdoel af en escaleert als het niet past',
        ],
        pushback: {
          lines: [
            '“We kunnen de data na de go-live oplossen, als het rustiger is.”',
            '“6.000 van de 180.000 is maar 3%. Dat is prima.”',
          ],
          model: '“Na de go-live wordt het nooit rustiger; dan komen de eerste problemen binnen. En 3% klinkt weinig, maar een monteur die naar een mof in de verkeerde straat wordt gestuurd, is een verloren dag, en die records staan straks helemaal niet in het nieuwe systeem. Laten we in elk geval de records met open werkorders voor de go-live oplossen.”',
          rubric: [
            'Zet de werkelijkheid tegenover het idee van na de go-live',
            'Vertaalt de 3% naar werk op straat',
            'Biedt een kleinere eerste stap: records met open werk',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat er bij een datamigratie komt kijken, van opschonen tot afstemming, en wie het werk moet doen.',
      terms: [
        {
          term: 'Datamigratie',
          def: 'Data uit het oude systeem naar het nieuwe verhuizen: stamdata en open posten.',
        },
        {
          term: 'Stamdata',
          def: 'Vaste gegevens die veel orders gebruiken, zoals artikelen, stuklijsten, routings en klanten.',
        },
        {
          term: 'Data opschonen',
          def: 'Dubbelingen, ongebruikte records, verkeerde eenheden en lege velden weghalen voor de migratie.',
        },
        {
          term: 'Proefmigratie',
          def: 'Een proefrun van de migratie naar een testomgeving; de laatste wordt getimed voor het draaiboek van de go-live.',
        },
        {
          term: 'Afstemming',
          def: 'De getallen in het oude en het nieuwe systeem vergelijken en elk verschil verklaren.',
        },
      ],
    },
    {
      id: 'pm.itproject.cutover',
      gist: 'Oefen het cutover-weekend in een generale repetitie; laat een benoemd persoon bij de go/no-go beslissen op vooraf afgesproken criteria.',
      title: 'Het cutover-weekend',
      pre: [
        {
          q: 'Je stapt in een weekend over op een ander systeem. Teruggaan naar het oude kost 10 uur, en maandag om 06:00 begint de eerste ploeg. Waarom spreek je vooraf een tijdstip af waarna je niet meer teruggaat?',
          options: [
            'Daarna zou terugzetten niet op tijd klaar zijn en zou nieuw werk verloren gaan',
            'Omdat de leverancier na dat moment een flinke extra vergoeding rekent voor het werk',
            'Omdat de Nederlandse wet een cutoverdraaiboek met zo’n moment voorschrijft',
            'Omdat de key users en de partner op dat moment naar huis gaan',
          ],
          answer: 'Daarna zou terugzetten niet op tijd klaar zijn en zou nieuw werk verloren gaan',
          why: 'Teruggaan kost tijd, en werk dat na dat moment in het nieuwe systeem is gedaan, moet over. Dus leg je het laatste veilige beslismoment vooraf vast.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Cutover, draaiboek en freeze',
          teach: [
            'De cutover is de geplande omschakeling van het oude naar het nieuwe systeem: het oude stoppen, de laatste data verhuizen, het nieuwe starten. Meestal gebeurt dat in een weekend of een geplande stop.\n\nHet cutoverdraaiboek is het script daarvoor, uur voor uur: elke taak met een eigenaar, een starttijd, een duur en een controle. Vaak 200 tot 400 regels. Niets daarin wordt geïmproviseerd.',
            'Het begint met een freeze: vanaf een vast moment, bijvoorbeeld vrijdag 18:00, voert niemand nog iets nieuws in het oude systeem in. Laatste orders, laatste goederenbewegingen, dan een laatste voorraadtelling.\n\nGaat de productie in het weekend door, dan wordt die op papier vastgelegd en daarna in het nieuwe systeem ingevoerd. Weken eerder is er ook een freeze op instellingen, zodat niemand op het laatste moment de configuratie verandert.',
          ],
          why: [
            'Een weekend heeft weinig uren, en een taak in de verkeerde volgorde kost er veel. Daarom staat elke taak met eigenaar, starttijd, duur en controle in een script.',
            'Tijdens het tellen en verhuizen mag de data niet veranderen. De freeze houdt het oude systeem stil, zodat het totaal blijft kloppen.',
          ],
          simpler: [
            'Denk aan de bevoorradingspost langs de wielerwedstrijd. Iedere helper heeft vooraf een taak en een plek, en de renner mag niet stilstaan. Niets daarvan wordt ter plekke bedacht.',
            'Denk aan de jaarlijkse voorraadtelling in de bouwmarkt. Terwijl er geteld wordt, verlaat niets de schappen. Anders klopt het totaal niet meer zodra je klaar bent.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'gono',
          title: 'De go/no-go',
          teach: [
            'Op vaste punten is er een go/no-go: het besluit om door te gaan of te stoppen, tegen criteria die vooraf zijn afgesproken. Bijvoorbeeld: de afstemming van voorraad en open orders valt binnen de tolerantie, de belangrijkste koppelingen werken, er zijn geen open blokkerende bevindingen, de key users zijn klaar.\n\nEen benoemd persoon beslist, meestal de sponsor of de plantmanager. Niet de partner, die er belang bij heeft om door te gaan.',
          ],
          why: [
            'Een besluit tegen vooraf afgesproken criteria laat zich niet meer beïnvloeden door de sfeer op de avond zelf. Wie er belang bij heeft om door te gaan, adviseert maar beslist niet.',
          ],
          simpler: [
            'Denk aan de scheidsrechter bij de wedstrijd die door regen op de rand staat. De regels voor afgelasting liggen vooraf vast, en de scheidsrechter beslist, niet de ploegen. Zo blijft het besluit eerlijk.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'ponr',
          title: 'Het point of no return',
          teach: [
            'Het point of no return is het laatste moment waarop je terug kunt naar het oude systeem zonder werk te verliezen. Daarvoor ligt er een terugdraaiplan klaar. Daarna los je problemen op in het nieuwe systeem, omdat teruggaan meer zou kosten.\n\nLeg het zo dat terugzetten ruim voor de eerste ploeg klaar zou zijn. Oefen het hele weekend één keer in een generale repetitie: een volledige proef van de cutover, met een stopwatch.',
          ],
          why: [
            'Terugzetten kost uren en nieuw werk gaat dan verloren. Vanaf het punt waarop dat niet meer op tijd lukt, is vooruit repareren goedkoper dan teruggaan.',
          ],
          simpler: [
            'Denk aan het kanovaren op de rivier. Boven de stroomversnelling kun je nog tegen de stroom terug roeien, maar na de bocht niet meer. Dan maak je het beste van de stroom en stuur je door.',
          ],
          example: {
            kind: 'faded',
            text: 'Een snackfabrikant schakelt in één weekend over op een nieuw ERP en MES. Het cutoverdraaiboek, getimed in de generale repetitie:\n\nVrijdag 18:00 freeze in het oude systeem. 18:00–21:00 laatste voorraadtelling. 21:00–06:00 migratie van open orders en voorraad (7,5 uur in de generale repetitie, plus 20% marge: 9 uur). Zaterdag 06:00–12:00 afstemming. Zaterdag 12:00 go/no-go 1. Zaterdag 12:00–20:00 koppelingen aan, testorders, testetiketten. Zaterdag 20:00 tot zondag 08:00 spelen key users de belangrijkste scenario’s na en lost het team bevindingen op. Zondag 08:00 go/no-go 2, tevens het point of no return: het oude systeem terugzetten kost 10 uur. Maandag 06:00 eerste ploeg op het nieuwe systeem.\n\nZaterdag 11:30 van het cutoverweekend, een half uur voor go/no-go 1: het voorraadverschil is 0,2%, binnen de afgesproken tolerantie van 0,5%. Maar de koppeling met de controleweegschalen werkt niet. Verderop in het draaiboek: zondag 08:00 go/no-go 2, het point of no return (terugzetten kost 10 uur), en maandag 06:00 de eerste ploeg.',
            split: 'Zaterdag 11:30 van',
            ask: 'Wat adviseer je bij go/no-go 1, en wat moet er zondag om 08:00 kloppen?',
            reveal: 'Go, met een voorwaarde. De koppeling met de controleweegschalen is pas vanaf maandag 06:00 nodig, dus er is tot zondag 08:00 tijd om hem te repareren. Dan moet hij werken, of moet een handmatige omweg getest zijn: operators voeren gewichten met de hand in, gecontroleerd door een tweede persoon. Klopt geen van beide om 08:00, dan is het no-go: het oude systeem staat zondag rond 18:00 weer, ruim voor de eerste ploeg op maandag. Het besluit gaat met de reden in het cutoverlogboek.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'clock',
          title: 'De klok van maandagochtend',
          teach: [
            'In een fabriek bepaalt maandagochtend de klok: de eerste ploeg heeft om 06:00 orders, etiketten en de weegschalen nodig. Reken vanaf die tijd terug.\n\nWat vaak misgaat: geen generale repetitie, dus het laden van de data duurt veel langer dan gepland, en de go/no-go wordt “we zijn te ver om nog te stoppen”. Een scherpe vraag: “Als de go/no-go op zaterdag nee zegt, wat doen de lijnen dan op maandag?”',
          ],
          why: [
            'In de fabriek bepaalt de klok van de eerste ploeg wat kan. Rekenen vanaf maandag 06:00 laat zien hoeveel tijd het terugzetten mag kosten.',
          ],
          simpler: [
            'Denk aan de schoolbus die op een vaste tijd vertrekt. Je rekent terug vanaf het vertrek: aankleden, ontbijt, tas. Wie het nooit heeft geoefend, merkt pas op de ochtend zelf dat het langer duurt.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
      ],
      said: 'Wat je om 02:00 in een cutovernacht hoort: “We zijn te ver om nog te stoppen. Gewoon doordrukken.”',
      recall: [
        {
          q: 'Zaterdag valt het besluit dat het nieuwe systeem niet live gaat. Een paar lijnen draaiden die ochtend en schreven hun productie op papier. In het plan staat al hoe het oude systeem weer aangaat. Wat ontbreekt nog?',
          options: [
            'Wie de papieren notities van het weekend in het nieuwe systeem zet, en wanneer',
            'Wie het oude systeem bevroren houdt tot er een nieuwe datum is, en hoe lang',
            'Wie de papieren notities van het weekend in het oude systeem zet, en wanneer',
            'Wie de eindtelling van de voorraad voor het nieuwe systeem overdoet, en hoe',
          ],
          answer: 'Wie de papieren notities van het weekend in het oude systeem zet, en wanneer',
          why: 'Na een nee draait het oude systeem door, dus wat op papier staat hoort daarin en de freeze vervalt.',
        },
        {
          q: 'Vrijdag 18:00 begint de freeze uit het cutoverdraaiboek. Wat betekent dat voor de planners en het magazijn?',
          hint: 'Bedenk wat stil moet liggen om de gegevens veilig te kunnen overzetten.',
          options: [
            'Het nieuwe systeem gaat nog één keer uit voor een laatste testronde',
            'De partner stopt het configuratie- en testwerk tot de go/no-go',
            'Vanaf dat moment gaat er niets nieuws meer in het oude systeem',
            'Het oude systeem gaat helemaal uit, zodat niemand er nog in kan kijken',
          ],
          answer: 'Vanaf dat moment gaat er niets nieuws meer in het oude systeem',
          why: 'Dan kun je de laatste data tellen en verhuizen zonder dat die onder je handen verandert. Weekendproductie gaat op papier.',
        },
        {
          q: 'Zaterdag om 12:00 staat de go/no-go gepland. De partner en de leverancier adviseren allebei door te gaan. Wie beslist?',
          options: [
            'De implementatiepartner, omdat die het systeem het best kent',
            'Een benoemd persoon aan de kant van de klant, zoals de sponsor',
            'De softwareleverancier, omdat die het productrisico draagt',
            'De key users samen, met een meerderheid van stemmen in de war room',
          ],
          answer: 'Een benoemd persoon aan de kant van de klant, zoals de sponsor',
          why: 'Tegen vooraf afgesproken criteria. De partner heeft belang bij doorgaan, dus die adviseert maar beslist niet.',
        },
        {
          q: 'In het draaiboek voor het go-liveweekend is zondag 08:00 het point of no return. Wat betekent dat voor een probleem dat daarna opduikt?',
          options: [
            'Je zet het oude systeem terug, ook als dat de eerste ploeg op maandag kost',
            'Je pauzeert het nieuwe systeem tot de leverancier de oorzaak heeft gevonden',
            'Je start een nieuwe go/no-go met de key users, die dan kan terugdraaien',
            'Je lost het vooruit op in het nieuwe systeem; terugzetten zou meer kosten',
          ],
          answer: 'Je lost het vooruit op in het nieuwe systeem; terugzetten zou meer kosten',
          why: 'Daarna los je problemen vooruit op in het nieuwe systeem, omdat teruggaan meer zou kosten dan repareren.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip uit het cutoverweekend aan wat het betekent.',
          pairs: [
            [
              'Cutover',
              'De geplande omschakeling van oud naar nieuw',
            ],
            [
              'Cutoverdraaiboek',
              'Het script voor het weekend, uur voor uur',
            ],
            [
              'Freeze',
              'Vanaf dan gaat er niets nieuws in het oude systeem',
            ],
            [
              'Generale repetitie',
              'Een volledige, getimede proef van het weekend',
            ],
          ],
          why: 'De cutover is de omschakeling, het draaiboek is het script daarvoor. De freeze houdt het oude systeem stil, en de generale repetitie oefent het hele weekend met een stopwatch.',
        },
        {
          kind: 'all',
          q: 'Zaterdag beslist een snackfabrikant of het nieuwe systeem echt live gaat (de go/no-go). Welke van deze punten zijn een goede reden om ja of nee te zeggen? Kies alle juiste antwoorden.',
          options: [
            'De afstemming van voorraad en open orders valt binnen de tolerantie',
            'Het weekend is al begonnen, dus we zijn te ver om nog te stoppen',
            'De belangrijkste koppelingen werken',
            'Er zijn geen open blokkerende bevindingen meer',
            'De partner wil graag doorgaan',
          ],
          answers: [
            'De afstemming van voorraad en open orders valt binnen de tolerantie',
            'De belangrijkste koppelingen werken',
            'Er zijn geen open blokkerende bevindingen meer',
          ],
          why: 'Een go/no-go toetst vooraf afgesproken criteria: de afstemming binnen de tolerantie, de belangrijkste koppelingen en geen open blokkerende bevindingen. “We zijn te ver” en de wens van de partner zijn geen criteria.',
        },
      ],
      situation: {
        scene: 'Een vleesverwerker gaat over drie weken live met een nieuw MES. Het cutoverdraaiboek van de partner is twee pagina’s, zonder tijden en zonder point of no return. Een generale repetitie is er niet geweest: “Geen tijd, en het laden ging bij de laatste proefmigratie prima.”',
        ask: 'Wat wil je geregeld hebben voor het go-liveweekend?',
        model: '“Het laden ging prima, mooi. Maar twee pagina’s is geen script voor een weekend waarin maandag zes lijnen moeten draaien. Ik wil drie dingen: een draaiboek per uur met eigenaren, twee go/no-gomomenten met criteria, en een point of no return dat zo ligt dat terugzetten ruim voor de eerste ploeg klaar is. En één generale repetitie volgend weekend, met een stopwatch, al is het alleen het laden en de koppelingen.”',
        rubric: [
          'Erkent de goede proefmigratie maar benoemt het gat',
          'Vraagt om een draaiboek per uur, go/no-gocriteria en een point of no return',
          'Houdt vast aan een getimede generale repetitie, zo nodig kleiner',
        ],
        pushback: {
          lines: [
            '“We hebben er vijftig van gedaan. Onze mensen weten wat ze moeten doen.” (partner)',
            '“Een generale repetitie betekent nog een weekend voor mijn key users.” (operationeel manager)',
          ],
          model: '“Vijftig is veel ervaring, dus opschrijven moet snel gaan, en dan kunnen onze mensen hun deel controleren. En ja, het kost een weekend. Maar in het echte weekend ontdekken dat het laden 14 uur duurt, kost een maandag met zes wachtende lijnen. Daar ruil ik graag één zaterdag voor.”',
          rubric: [
            'Gebruikt de ervaring van de partner als reden om het op te schrijven',
            'Erkent wat het de key users kost',
            'Vergelijkt het met de kosten van een mislukte maandag',
          ],
        },
      },
      sayIt: 'Loop in 60 seconden een cutover-weekend door, van de freeze tot de eerste ploeg op maandag, en zeg waar de go/no-go en het point of no return liggen.',
      terms: [
        {
          term: 'Cutover',
          def: 'De geplande omschakeling van het oude naar het nieuwe systeem: het oude stoppen, de laatste data verhuizen, het nieuwe starten.',
        },
        {
          term: 'Cutoverdraaiboek',
          def: 'Het script voor de cutover, uur voor uur: elke taak met een eigenaar, starttijd, duur en controle.',
        },
        {
          term: 'Freeze',
          def: 'Het moment vanaf wanneer er niets nieuws meer in het oude systeem wordt ingevoerd, of geen instellingen meer veranderen.',
        },
        {
          term: 'Go/no-go',
          def: 'Een beslismoment waarop iemand besluit door te gaan of te stoppen, tegen vooraf afgesproken criteria.',
        },
        {
          term: 'Point of no return',
          def: 'Het laatste moment waarop je terug kunt naar het oude systeem zonder werk te verliezen.',
        },
        {
          term: 'Generale repetitie',
          def: 'Een volledige, getimede proef van de cutover in een testomgeving, voor het echte weekend.',
        },
      ],
    },
    {
      id: 'pm.itproject.hypercare',
      gist: 'Hypercare is tijdelijke extra ondersteuning met een war room en vloerondersteuning; stop op exitcriteria, niet op een kalenderdatum.',
      title: 'Hypercare: de IT-kant van de eerste weken',
      pre: [
        {
          q: 'Vier weken na een ERP-go-live is het aantal nieuwe tickets met 75% gedaald. Is dat genoeg om de hypercare te stoppen?',
          options: [
            'Ja, een daling van 75% in nieuwe tickets laat zien dat het systeem nu stabiel is',
            'Ja, zolang de implementatiepartner het er ook mee eens is dat het stabiel is',
            'Niet op zich: kijk ook naar vastgelopen berichten en de eerste maandafsluiting',
            'Nee, hypercare moet minstens zes maanden na de go-live duren',
          ],
          answer: 'Niet op zich: kijk ook naar vastgelopen berichten en de eerste maandafsluiting',
          why: 'Minder tickets kan ook betekenen dat mensen omwegen hebben gevonden. De bedrijfscijfers laten zien of het werk echt loopt.',
        },
      ],
      parts: [
        {
          id: 'team',
          title: 'Hypercare, war room en tickets',
          teach: [
            'Hypercare is de extra ondersteuning direct na de go-live: vaak twee tot zes weken, met een einddatum, voordat de gewone ondersteuning het overneemt. Deze les gaat over wat de IT-kant in die weken doet.\n\nDrie dingen: een war room, vloerondersteuning, en een dagelijks ritme om problemen te sorteren.',
            'De war room is één ruimte, of één kanaal, waar key users, de consultants van de partner en je eigen IT samen zitten, zodat een probleem zonder mails van melding naar oplossing gaat. Vloerondersteuning betekent dat mensen die het systeem kennen de eerste ploegen bij de lijnen en in het magazijn staan, de nachtploeg ook.\n\nElk probleem wordt een ticket: een vastgelegde melding met een beschrijving, een prioriteit en een eigenaar. Prioriteit 1: een lijn staat stil of je kunt niet verzenden. Prioriteit 2: er is een omweg.',
          ],
          why: [
            'De eerste weken na de go-live brengen de problemen die geen test vond. Daarom komt er extra ondersteuning met een einddatum, zodat er geen gat valt tussen project en gewone ondersteuning.',
            'Als key users, partner en IT in één ruimte zitten, hoeft een probleem niet langs mails en wachtrijen. Een ticket legt vast wat er speelt en wie het oppakt, zodat niets verloren gaat.',
          ],
          simpler: [
            'Denk aan de weken na de opening van een nieuw zwembad. De bouwers blijven nog even in het gebouw, tot de badmeesters alles kennen. Daarna draait het zwembad op de gewone bezetting.',
            'Denk aan de meldkamer van het muziekfestival. Iedereen die iets kan oplossen zit bij elkaar, en elke melding krijgt een briefje met naam en prioriteit. Zo ligt niets te wachten in een mailbox.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'rhythm',
          title: 'Het dagelijks ritme',
          teach: [
            'Elke ochtend loopt de war room de open tickets met prioriteit 1 en 2 door. Maar kijk ook naar de bedrijfscijfers: orders op tijd verzonden, productie binnen de ploeg teruggemeld, berichten die vastzitten tussen MES en ERP, facturen verstuurd.\n\nTickets pieken meestal in de eerste week en dalen dan. Een dip in de prestaties in de eerste weken komt vaak voor; plan erop, bijvoorbeeld met extra voorraad die je voor de go-live opbouwt en minder orders in week 1.',
          ],
          why: [
            'Tickets tellen alleen wat mensen melden. De bedrijfscijfers laten zien of orders, productie en facturen echt doorlopen, ook als niemand klaagt.',
          ],
          simpler: [
            'Denk aan de verpleegkundige bij de patiënt. Die let niet alleen op de alarmbel, maar ook op de monitor met hartslag en zuurstof. Een stille bel betekent niet dat alles goed gaat.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'exit',
          title: 'Stoppen op exitcriteria',
          teach: [
            'Stop de hypercare op exitcriteria, niet op een kalenderdatum. Bijvoorbeeld: twee weken geen open tickets met prioriteit 1, de wachtrij van de koppeling elke dag leeg, en de eerste maandafsluiting, het afsluiten van de boeken aan het eind van de maand, gedaan in het nieuwe systeem.\n\nDan gaat het systeem naar applicatiebeheer: het team, intern of bij de partner, dat het vanaf dan onderhoudt, met afgesproken reactietijden.',
          ],
          why: [
            'Een datum zegt niets over de toestand van het systeem. Criteria zoals twee rustige weken en een gedane maandafsluiting bewijzen dat de hele keten werkt, en pas dan kan het beheer het overnemen.',
          ],
          simpler: [
            'Denk aan de oplevering van een nieuwbouwwoning. De bewoner tekent pas als de lijst met gebreken is afgewerkt en de verwarming een koude nacht heeft doorstaan. Een datum op de kalender is geen bewijs.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder is live gegaan met een nieuw systeem voor de werkorders van zijn monteurs. De hypercare was gepland op vier weken; het team van zes van de partner vertrekt vrijdag.\n\nNieuwe tickets per week: 180, 110, 70, 45. Sinds dag 9 geen open ticket met prioriteit 1. Tot nu toe ziet het er goed uit.\nMaar: 300 afgemelde werkorders zitten vast in de wachtrij naar het financiële systeem, dus hun kosten worden niet geboekt. Eén soort klus, meterwisselingen, gaat nog op papier omdat het formulier in de app niet past. En de eerste maandafsluiting is volgende week.',
            ask: 'Stop je de hypercare op vrijdag? Wat stel je voor?',
            reveal: 'Nee. Het aantal tickets daalt, maar de bedrijfscijfers zijn niet stabiel: de vastgelopen wachtrij betekent kosten die niet geboekt zijn, de papieren omweg is een verborgen ticket, en de maandafsluiting is nog niet gedaan. Stel twee weken verlenging voor met een kleiner partnerteam, twee mensen in plaats van zes, en duidelijke exitcriteria: de wachtrij vijf dagen lang elke dag leeg, de eerste maandafsluiting gedaan, en het meterformulier gerepareerd of de omweg formeel geaccepteerd. Draag dan over aan applicatiebeheer.',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Wat vaak misgaat',
          teach: [
            'Wat vaak misgaat: de hypercare stopt op de geplande datum terwijl de eerste maandafsluiting nog moet komen, of de beste consultants van de partner vertrekken na week twee. En omwegen worden ongemerkt blijvend; leg elke omweg vast als ticket.\n\nKoppel dit aan het contract: een laatste betaling na de hypercare houdt de partner op de vloer. Een scherpe vraag: “Welk bedrijfscijfer zegt ons dat we stabiel zijn, niet alleen het aantal tickets?”',
          ],
          why: [
            'De partner is op de geplande datum klaar met het contract, niet met het werk. Zonder slotbetaling en vastgelegde omwegen verdwijnt zowel het team als het zicht op wat nog niet af is.',
          ],
          simpler: [
            'Denk aan de bouwers van de speeltuin die op de afgesproken dag vertrekken terwijl de schommel nog los zit. Alleen een lijst met wat nog niet af is, en een betaling die wacht, houdt ze erbij.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je in week 3 hoort van een partner: “Het aantal tickets is flink gedaald. We ronden de hypercare vrijdag af, zoals gepland.”',
      recall: [
        {
          q: 'Een sausfabrikant gaat maandag live met een nieuw ERP. Verkoop heeft voor diezelfde week een grote actie gepland. Wat adviseer je vóór de go-live?',
          options: [
            'De actie houden en vooraf flink extra voorraad opbouwen als buffer',
            'De actie houden, en die week twee keer per dag de voorraad in het magazijn tellen',
            'De actie naar een latere week schuiven en hypercare stoppen als week 1 rustig is',
            'De actie naar een latere week schuiven en vooraf wat extra voorraad opbouwen',
          ],
          answer: 'De actie naar een latere week schuiven en vooraf wat extra voorraad opbouwen',
          why: 'De prestaties zakken in de eerste weken meestal even in. Daarop plannen betekent minder orders in week 1 en voorraad opbouwen vóór de go-live. Voorraad alleen helpt niet als het magazijn in de dip de extra orders niet kan verzenden.',
          hint: 'Denk na over hoeveel de eerste weken na de go-live aankunnen.',
        },
        {
          q: 'Na de go-live loopt een probleem van de nachtploeg via mails en wachten op de partner naar een oplossing. Wat richt je in de hypercare in om dat te verkorten?',
          options: [
            'Een war room: key users, partner en IT samen in één ruimte of kanaal',
            'Een extra stuurgroep die wekelijks over het extra budget beslist',
            'Een aparte trainingsruimte waar gebruikers voor hun ploeg oefenen',
            'Een serviceovereenkomst met de partner met een vaste reactietijd van twee dagen',
          ],
          answer: 'Een war room: key users, partner en IT samen in één ruimte of kanaal',
          why: 'Zodat een probleem zonder mails en wachten van melding naar oplossing gaat.',
        },
        {
          q: 'Het projectteam wil de hypercare na vier weken stoppen en vraagt waarop dat besluit moet rusten. Wat is het beste criterium?',
          options: [
            'De geplande einddatum in het projectplan en het contract is bereikt',
            'De implementatiepartner verklaart schriftelijk dat het systeem stabiel is',
            'Het aantal nieuwe tickets is lager dan in de week ervoor',
            'Twee weken geen prioriteit-1-tickets, eerste maandafsluiting gedaan',
          ],
          answer: 'Twee weken geen prioriteit-1-tickets, eerste maandafsluiting gedaan',
          why: 'Exitcriteria op basis van wat echt loopt, niet een datum of één enkele trend.',
        },
        {
          q: 'Planners tikken een batchnummer met de hand in omdat de scanner het niet kan lezen, en het werk loopt. Waarom leg je die omweg toch vast als ticket?',
          options: [
            'Omdat de partner per vastgelegd ticket een aparte factuur stuurt',
            'Omdat omwegen anders ongemerkt blijvend worden',
            'Omdat de wet de registratie van omwegen verplicht stelt',
            'Omdat een hoger aantal tickets goed staat in de stuurgroep',
          ],
          answer: 'Omdat omwegen anders ongemerkt blijvend worden',
          why: 'Een omweg is een probleem dat niet is opgelost. Niet vastgelegd, lost niemand het op.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip uit de hypercare aan wat het is.',
          pairs: [
            [
              'War room',
              'Key users, partner en IT samen in één ruimte of kanaal',
            ],
            [
              'Vloerondersteuning',
              'Mensen die het systeem kennen, bij de lijnen en in het magazijn',
            ],
            [
              'Ticket',
              'Een vastgelegde melding met beschrijving, prioriteit en eigenaar',
            ],
            [
              'Prioriteit 1',
              'Een lijn staat stil of je kunt niet verzenden',
            ],
          ],
          why: 'De war room houdt de lijnen kort, vloerondersteuning staat bij de lijnen zelf en een ticket legt een probleem vast met een eigenaar. Prioriteit 1 is het ergste: een lijn die stilstaat of niet kan verzenden.',
        },
        {
          kind: 'all',
          q: 'Een netbeheerder kijkt in de hypercare naar zijn bedrijfscijfers. Welke cijfers zeggen of het nieuwe systeem stabiel is? Kies alle juiste antwoorden.',
          options: [
            'Het aantal tickets dat in week 1 is binnengekomen',
            'Orders die op tijd zijn verzonden',
            'Berichten die vastzitten tussen MES en ERP',
            'Het aantal consultants van de partner op de vloer',
            'Facturen die zijn verstuurd',
          ],
          answers: [
            'Orders die op tijd zijn verzonden',
            'Berichten die vastzitten tussen MES en ERP',
            'Facturen die zijn verstuurd',
          ],
          why: 'Naast de tickets kijk je naar de bedrijfscijfers: orders op tijd verzonden, productie binnen de ploeg teruggemeld, berichten die vastzitten tussen MES en ERP en facturen die zijn verstuurd.',
        },
      ],
      situation: {
        scene: 'Drie weken na een ERP-go-live bij een meubelmaker wil de partner de hypercare stoppen. De tickets dalen. De financieel manager zegt op de gang dat ze nog geen maandafsluiting heeft geprobeerd, en het magazijn houdt nog een papieren lijst van pallets bij, “omdat het systeem ze soms kwijtraakt”.',
        ask: 'Wat doe je?',
        model: '“Ik zou beide punten morgen in het war-roomoverleg inbrengen. De papieren palletlijst is een ticket dat we nog niet hebben; laten we hem vastleggen en uitzoeken waarom pallets zoekraken. En ik zou voorstellen de hypercare te stoppen op criteria: de eerste maandafsluiting gedaan in het nieuwe systeem, het palletprobleem opgelost, en twee weken geen tickets met prioriteit 1. Duurt dat tien dagen langer, dan kan de partner blijven met een kleiner team.”',
        rubric: [
          'Maakt van de opmerkingen op de gang tickets en agendapunten',
          'Stelt exitcriteria voor in plaats van een datum',
          'Biedt een kleiner partnerteam om een verlenging aanvaardbaar te maken',
        ],
        pushback: {
          lines: [
            '“Hypercare was begroot op drie weken. Extra dagen staan niet in het contract.” (partner)',
            '“De maandafsluiting is een probleem van finance, niet van het project.” (projectleider)',
          ],
          model: '“Laten we dan samen in het contract kijken; als de laatste betaling gekoppeld is aan een stabiele werking, is dit precies dat. En de maandafsluiting is de eerste keer dat de hele keten, van magazijn tot boekhouding, echt draait. Breekt die, dan is het systeem van het project gebroken. Dan heb ik de partner liever hier als het gebeurt.”',
          rubric: [
            'Wijst rustig op de afspraken in het contract',
            'Legt uit waarom de maandafsluiting een systeemtest is',
            'Houdt de focus op stabiele werking, niet op schuld',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat IT in de hypercare doet, en waarom je die stopt op exitcriteria in plaats van op een datum.',
      terms: [
        {
          term: 'War room',
          def: 'Eén ruimte of kanaal waar key users, partner en IT samen problemen na de go-live oplossen.',
        },
        {
          term: 'Vloerondersteuning',
          def: 'Mensen die het nieuwe systeem kennen en de eerste ploegen bij de lijnen en in het magazijn staan.',
        },
        {
          term: 'Ticket',
          def: 'Een vastgelegde melding van een probleem, met een beschrijving, een prioriteit en een eigenaar.',
        },
        {
          term: 'Maandafsluiting',
          def: 'Het afsluiten van de boeken aan het eind van de maand; de eerste in een nieuw ERP test de hele keten.',
        },
        {
          term: 'Applicatiebeheer',
          def: 'Het team, intern of bij de partner, dat een systeem na de go-live onderhoudt, met afgesproken reactietijden.',
        },
      ],
    },
    {
      id: 'pm.itproject.uat',
      gist: 'In de UAT controleren key users, met scenario’s uit hun echte werk en data uit de proefmigratie, of het systeem hun werk ondersteunt.',
      title: 'De gebruikersacceptatietest',
      pre: [
        {
          q: 'Wie moet in een MES-project de gebruikersacceptatietest uitvoeren?',
          options: [
            'De implementatiepartner, omdat die het systeem het best kent',
            'Een extern testbureau, zodat de test volledig onafhankelijk blijft',
            'De IT-afdeling, omdat die het systeem na de go-live gaat beheren',
            'De toekomstige gebruikers: planners, ploegleiders, kwaliteit',
          ],
          answer: 'De toekomstige gebruikers: planners, ploegleiders, kwaliteit',
          why: 'Alleen de mensen die het werk gaan doen, kunnen beoordelen of het systeem dat ondersteunt. De partner heeft zijn eigen configuratie al getest.',
        },
      ],
      parts: [
        {
          id: 'levels',
          title: 'Testniveaus tot en met UAT',
          teach: [
            'Een ERP- of MES-project heeft meerdere testniveaus. Eerst test de partner de eigen configuratie: de systeemtest. Dan de ketentest: een heel proces over alle systemen heen, zoals order naar MES naar etiket naar verzending naar factuur.\n\nDan de UAT, de gebruikersacceptatietest (user acceptance test): de toekomstige gebruikers controleren of het systeem hun werk ondersteunt, en accepteren het. Volgens de woordenlijst van ISTQB, de internationale organisatie voor softwaretesten, draait acceptatietesten om de vraag of het systeem wordt geaccepteerd.',
          ],
          why: [
            'Elk testniveau vangt andere fouten: de partner test het eigen werk, de ketentest de overgangen tussen systemen, en pas de UAT toetst of het werk van de gebruikers past. Daarom kan het ene niveau het andere niet vervangen.',
          ],
          simpler: [
            'Denk aan een nieuwe boekenkast voor de woonkamer. De bouwer controleert elke plank, daarna kijk je of kast en muur samenpassen, en dan beslist het gezin of de kast bevalt. Wie alleen de planken controleert, weet nog niet of de boeken passen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'keyusers',
          title: 'Key users en scenario’s',
          teach: [
            'Het testen doen key users: ervaren medewerkers van elke afdeling die meehelpen het systeem te ontwerpen, het testen en later hun collega’s trainen. Niet de partner.\n\nZe testen met testscenario’s uit het echte werk: “Er komt een spoedorder binnen terwijl er van één materiaal te weinig is.” “Kwaliteit blokkeert een batch die al half verpakt is.” “Een klant stuurt een pallet terug.” Elk scenario verwijst terug naar de requirements, zodat je weet dat elke Must getest is.',
          ],
          why: [
            'Alleen mensen die het werk elke dag doen, herkennen wat er in een scenario ontbreekt of niet klopt. Met scenario’s die naar de requirements verwijzen, weet je ook of elke Must getest is.',
          ],
          simpler: [
            'Denk aan een nieuwe bureaustoel voor het kantoor. Wie de hele dag zit, merkt snel dat de leuning te laag staat; de verkoper ziet dat niet. Laat dus de mensen proberen die er de hele dag op werken.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'scripts',
          title: 'Testscripts met echte data',
          teach: [
            'Een testscript werkt een scenario uit: de stappen, de invoer en het verwachte resultaat. De tester voert het uit en schrijft op wat er echt gebeurde: geslaagd of gezakt.\n\nGebruik echte data, uit de laatste proefmigratie. Een key user ziet meteen dat een bekend artikel de verkeerde eenheid heeft of dat een routing een stap mist. Met verzonnen testdata blijven die fouten verborgen tot de go-live.',
          ],
          why: [
            'Een script maakt van een scenario een herhaalbare controle: stappen, invoer en verwacht resultaat liggen vast. Echte data laat fouten zien die alleen mensen herkennen die de artikelen kennen.',
          ],
          simpler: [
            'Denk aan de checklist van een piloot voor het opstijgen. Elke stap staat op papier, met wat je moet zien, en de piloot noteert of het klopt. Met de echte passagierslijst vallen ontbrekende namen meteen op; met een verzonnen lijst niet.',
          ],
          example: {
            kind: 'worked',
            text: 'Een voedingsbedrijf plant de UAT voor zijn nieuwe ERP. Vier processen worden getest: order tot betaling, productie, inkoop en kwaliteit. Samen hebben ze 120 testscripts, ook de lastige gevallen: een kwaliteitsblokkade, een terugroepactie, een spoedorder met een tekort.\n\nInspanning: één script kost gemiddeld 1,5 uur, inclusief het klaarzetten van de data. 120 × 1,5 = 180 uur voor de eerste ronde.\nCapaciteit: 8 key users, elk vrijgemaakt voor de helft van een werkweek van 36 uur, dus 18 uur. 8 × 18 = 144 uur per week.\nTijd: 180 / 144 = 1,25 week.\n\nDe som voor de UAT zegt 1,25 week, toch plant de projectleider twee weken voor ronde 1, om ruimte te houden voor bevindingen en wachten, en één week voor ronde 2: hertesten wat gezakt is. De vervanging van de key users wordt met de ploegleiders geregeld voordat de UAT begint.',
            split: 'De som voor de UAT',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'signoff',
          title: 'Sign-off, geen nieuwe wensen',
          teach: [
            'De UAT eindigt met een sign-off: de formele acceptatie door de proceseigenaren dat de test aan de afgesproken criteria voldeed. Vaak is daar een betaling aan de partner aan gekoppeld.\n\nUAT is niet de training, al helpt het de key users om te leren. En het is niet het moment voor nieuwe wensen: “Het zou handig zijn als…” gaat naar het wijzigingsproces, niet in de test.',
          ],
          why: [
            'Sign-off legt vast dat de proceseigenaren het werk hebben gezien en goedgekeurd tegen vooraf afgesproken criteria. Wensen horen niet in de test, want dan verschuift de maatlat tijdens het meten.',
          ],
          simpler: [
            'Denk aan de bezorging van een nieuwe bank. Je controleert de bank voordat je tekent op de bon, want klachten achteraf zijn moeilijker. Een wens om de poten anders te laten maken is een nieuwe bestelling, geen klacht.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Wat vaak misgaat',
          teach: [
            'Wat vaak misgaat: de bouw loopt uit, de UAT wordt van vier weken naar één geperst, en de key users testen tussen hun gewone werk door. Of ze testen alleen het “happy path”, waarin alles goed gaat.\n\nEen scherpe vraag bij het plannen van de UAT: “Wie test, hoeveel uur per week zijn ze ervoor vrijgemaakt, en met welke data?”',
          ],
          why: [
            'Als de bouw uitloopt, wordt de test het eerst ingekort, terwijl er dan juist meer fouten te vinden zijn. Zonder vrijgemaakte uren testen key users tussen het gewone werk door en blijven de lastige gevallen liggen.',
          ],
          simpler: [
            'Denk aan het oefenen voor het rijexamen. Wie alleen op lege, rustige wegen rijdt, schrikt in de spits. Plan de oefenuren vooraf in en neem de lastige kruispunten erbij.',
          ],
          ask: [
            'r0',
          ],
        },
      ],
      said: 'Wat je hoort van een partner: “Wij hebben alles al getest. De UAT is een formaliteit, een paar dagen.”',
      recall: [
        {
          q: 'Een UAT-ronde heeft 50 testscripts van elk 3 uur. 5 key users zijn elk 10 uur per week vrijgemaakt. Hoeveel weken duurt één ronde?',
          options: [
            '3 weken',
            '10 weken',
            '15 weken',
            '30 weken',
          ],
          answer: '3 weken',
          why: '50 × 3 = 150 uur testen. 5 × 10 = 50 uur per week. 150 / 50 = 3 weken.',
          hint: 'Vergelijk de uren die de ronde vraagt met de uren die het team per week heeft.',
        },
        {
          q: 'Wat controleert de ketentest?',
          hint: 'Zet het woord keten naast elke optie en vraag waarvan het dan een keten is.',
          options: [
            'Of een heel proces over alle systemen heen loopt',
            'Of één scherm op zichzelf goed werkt',
            'Of de server snel genoeg is voor alle gebruikers tegelijk',
            'Of de gebruikers het prettig vinden om met het systeem te werken',
          ],
          answer: 'Of een heel proces over alle systemen heen loopt',
          why: 'Bijvoorbeeld order naar MES naar etiket naar verzending naar factuur. De UAT controleert daarna of het het werk van de gebruikers ondersteunt.',
        },
        {
          q: 'Waarom test je met data uit de proefmigratie in plaats van verzonnen data?',
          options: [
            'Omdat verzonnen testdata onder de AVG niet is toegestaan',
            'Omdat gemigreerde data sneller in het testsysteem te laden is',
            'Omdat key users fouten zien in data die ze herkennen',
            'Omdat de partner erom vraagt in zijn standaard testplan',
          ],
          answer: 'Omdat key users fouten zien in data die ze herkennen',
          why: 'Een verkeerde eenheid of een ontbrekende routingstap valt op bij bekende artikelen. Met verzonnen data blijft het verborgen.',
        },
        {
          q: 'Een key user zegt tijdens de UAT: “Het zou handig zijn als dit scherm ook het telefoonnummer van de klant liet zien.” Wat gebeurt daarmee?',
          options: [
            'Het wordt vastgelegd als gezakt testscript met ernst 1',
            'Het gaat als nieuwe wens naar het wijzigingsproces',
            'De partner voegt het meteen toe, want het is klein',
            'De UAT stopt tot de partner het scherm heeft aangepast',
          ],
          answer: 'Het gaat als nieuwe wens naar het wijzigingsproces',
          why: 'De UAT controleert de afgesproken requirements. Over nieuwe wensen wordt in het wijzigingsproces beslist, met hun impact.',
        },
        {
          kind: 'match',
          q: 'Een voedingsbedrijf bereidt de UAT voor. Koppel elk begrip aan wat het betekent.',
          pairs: [
            [
              'Key user',
              'Ervaren medewerker van een afdeling die het systeem mee test',
            ],
            [
              'Testscript',
              'Een scenario uitgewerkt in stappen, invoer en verwacht resultaat',
            ],
            [
              'Systeemtest',
              'De partner test de eigen configuratie',
            ],
            [
              'Sign-off',
              'Formele acceptatie door de proceseigenaren',
            ],
          ],
          why: 'Key users testen met scenario’s, een script werkt een scenario uit, de systeemtest is het werk van de partner en de sign-off is de formele acceptatie door de proceseigenaren.',
        },
        {
          kind: 'all',
          q: 'Een kunststofverwerker zoekt testers voor de gebruikerstest (UAT) van een nieuw systeem en vraagt de key users. Wat klopt er over key users? Kies alle juiste antwoorden.',
          options: [
            'Ze zijn ervaren medewerkers van een afdeling',
            'Ze komen van de partner en kennen de configuratie',
            'Ze trainen later hun collega’s',
            'Ze zijn na de UAT niet meer bij het project betrokken',
            'Ze zijn medewerkers van de softwareleverancier',
          ],
          answers: [
            'Ze zijn ervaren medewerkers van een afdeling',
            'Ze trainen later hun collega’s',
          ],
          why: 'Key users zijn ervaren medewerkers van een afdeling, helpen het systeem testen en trainen later hun collega’s. Niet de partner of de leverancier doet de UAT. Laat de bouwer testen en alles werkt: hij stapt vanzelf over de losse stoeptegel heen.',
        },
      ],
      situation: {
        scene: 'Bij een kabelfabrikant loopt de bouw van het ERP drie weken achter. De partner stelt voor de UAT in te korten van vier weken naar één, “omdat we zelf grondig getest hebben”. De go-live blijft op 1 maart. De projectleider vraagt jouw mening.',
        ask: 'Wat adviseer je?',
        model: '“De partner heeft getest of het systeem doet wat zij gebouwd hebben. De UAT test of onze mensen er hun werk mee kunnen doen. Dat zijn verschillende vragen. In één week halen onze key users misschien een derde van de scripts. Ik zou minstens de scenario’s achter elke Must houden, en in de stuurgroep naar de go-livedatum kijken als dat niet past. Een afgeraffelde UAT verschuift het testen naar de eerste week na de go-live.”',
        rubric: [
          'Scheidt de test van de partner van de test van de gebruikers',
          'Maakt het effect concreet in scripts en Musts',
          'Legt de vraag over de datum bij de stuurgroep',
        ],
        pushback: {
          lines: [
            '“De go-live schuiven kost ons het team van de partner. Die zijn in april geboekt bij een andere klant.”',
            '“De key users zijn toch al nodig in de productie. Eén week is alles wat we kunnen missen.”',
          ],
          model: '“Dan zoeken we het midden: twee weken, alleen de Must-scenario’s, met vervanging zodat de key users echt kunnen testen. En laten we de partner vragen wat een week uitstel kost tegenover een slechte go-live. Als zij in april geboekt zijn, is een stabiele go-live ook in hun belang.”',
          rubric: [
            'Stelt een kleinere maar echte UAT voor',
            'Lost het probleem met de key users op met vervanging',
            'Laat het eigen belang van de partner bij een stabiele go-live zien',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een gebruikersacceptatietest is, wie hem doet, en met welke scenario’s en data.',
      terms: [
        {
          term: 'UAT',
          def: 'Gebruikersacceptatietest: de toekomstige gebruikers controleren of het systeem hun werk ondersteunt, en accepteren het.',
        },
        {
          term: 'Ketentest',
          def: 'Test van een heel proces over alle systemen heen, zoals order naar MES naar etiket naar verzending naar factuur.',
        },
        {
          term: 'Key user',
          def: 'Ervaren medewerker van een afdeling die het systeem mee ontwerpt en test, en later collega’s traint.',
        },
        {
          term: 'Testscenario',
          def: 'Een situatie uit het echte werk om te testen, zoals een spoedorder tijdens een materiaaltekort.',
        },
        {
          term: 'Testscript',
          def: 'Een scenario uitgewerkt in stappen, invoer en verwacht resultaat, waarop de tester geslaagd of gezakt noteert.',
        },
        {
          term: 'Sign-off',
          def: 'Formele acceptatie door de proceseigenaren dat een test of levering aan de afgesproken criteria voldeed.',
        },
      ],
    },
    {
      id: 'pm.itproject.defects',
      gist: 'Ernst is de impact van een bevinding, prioriteit hoe snel die opgelost moet worden; de proceseigenaar bepaalt de ernst, niet de partner.',
      title: 'Bevindingen, triage en exitcriteria',
      pre: [
        {
          q: 'Tijdens een UAT legt een key user 23 problemen vast. Na de dagelijkse bespreking blijken er 6 geen fout in het systeem te zijn. Wat kunnen die 6 zijn?',
          options: [
            'Verkeerde testdata, een gat in de training of een nieuwe wens',
            'Fouten die de partner probeert te verbergen voor de klant',
            'Problemen die na de go-live vanzelf verdwijnen',
            'Fouten in de standaard van de leverancier die niemand kan oplossen',
          ],
          answer: 'Verkeerde testdata, een gat in de training of een nieuwe wens',
          why: 'Niet elke afwijking is een fout in het systeem. Door ze snel te sorteren, blijft de partner aan echte fouten werken.',
        },
      ],
      parts: [
        {
          id: 'record',
          title: 'Bevinding, ernst en prioriteit',
          teach: [
            'Een bevinding (defect) is een testresultaat dat afwijkt van het verwachte resultaat. De tester legt de bevinding vast met de stappen, een schermafdruk en het nummer van het testscript, zodat een ander de stappen kan herhalen.\n\nNiet elke bevinding is een fout in het systeem. Het kan verkeerde testdata zijn, iets wat de tester nog niet geleerd heeft, of een nieuwe wens die zich voordoet als fout. Die laatste soort gaat naar het wijzigingsproces.',
            'Elke bevinding krijgt een ernst (severity): hoe groot de impact is. Een gangbare schaal: 1, blokkerend, het proces kan niet verder, bijvoorbeeld je kunt niet verzenden of geen voorraad boeken; 2, zwaar, maar er is een omweg; 3, klein; 4, cosmetisch, zoals een typefout.\n\nPrioriteit is iets anders: hoe snel het opgelost moet worden. Die volgt meestal de ernst, maar een datum kan de prioriteit verhogen, zoals een etiketformaat voor een klant die volgende maand lanceert.',
          ],
          why: [
            'Een bevinding met stappen, schermafdruk en scriptnummer kan een ander herhalen, en alleen dan kan er iets mee gebeuren. Niet elke bevinding is een fout in het systeem.',
            'Ernst meet de impact op het werk, prioriteit de haast, en die twee zijn niet altijd gelijk. Een datum bij een klant kan een kleine fout toch dringend maken.',
          ],
          simpler: [
            'Denk aan een melding bij de gemeente over een kapotte lantaarn. Met adres, foto en paalnummer kan de monteur de lantaarn vinden. Het kan ook een plek zijn waar niets kapot is.',
            'Denk aan de stapel post op je bureau. De belastingbrief weegt zwaarder dan de reclamefolder, maar de factuur die morgen verloopt, handel je vandaag af. Hoe zwaar iets weegt en hoe snel het weg moet, zijn verschillende vragen.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'triage',
          title: 'Triage met de proceseigenaar',
          teach: [
            'Triage is het dagelijkse overleg waarin bevindingen gesorteerd worden: de testcoördinator, de partner, key users en een proceseigenaar. Per nieuwe bevinding: is het echt een fout, wat is de ernst, wie lost die op en wanneer?\n\nVoor een Lean-consultant lijkt het op een andonreactie: problemen snel oppakken, dicht bij het werk, met de mensen die het kennen. De proceseigenaar heeft het laatste woord over de ernst, niet de partner.',
          ],
          why: [
            'Een dagelijks overleg met alle betrokkenen sorteert nieuwe bevindingen snel, dicht bij het werk. De proceseigenaar kent de impact op het werk, dus die beslist over de ernst.',
          ],
          simpler: [
            'Denk aan het ochtendoverleg op een bouwplaats. De uitvoerder, de loodgieter, de elektricien en de opdrachtgever lopen de nieuwe schades door. Wie het werk betaalt, bepaalt hoe zwaar een barst telt.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'retest',
          title: 'Hertest en regressietest',
          teach: [
            'Na een oplossing voert de tester het script opnieuw uit: een hertest. Slaagt die, dan wordt de bevinding gesloten.\n\nMaar een oplossing kan elders iets breken. Daarom is er een regressietest: een set scripts opnieuw uitvoeren die eerder geslaagd waren, om te controleren dat ze nog steeds slagen. Hoe groter de oplossing, hoe groter de set.',
          ],
          why: [
            'Een hertest bewijst dat de oplossing werkt; een regressietest bewijst dat er niets anders kapot ging. Een oplossing raakt soms een scherm of koppeling die eerder goed werkte, en daar kijkt de hertest niet naar.',
          ],
          simpler: [
            'Denk aan de reparatie van een dak. Je kijkt of de plek waar het lekte nu droog is. Maar je loopt ook over de rest van de zolder, want een verschoven pan kan elders een gat laten vallen.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'exit',
          title: 'Exitcriteria',
          teach: [
            'De UAT eindigt op exitcriteria: voorwaarden die voor de test zijn afgesproken en die zeggen wanneer de test klaar is. Bijvoorbeeld: 100% van de scripts uitgevoerd, minstens 95% geslaagd, geen open ernst 1, en ernst 2 alleen met een geaccepteerde omweg en een datum voor de oplossing.\n\nEen scherpe vraag aan het begin: “Wie bepaalt de ernst, en kan de partner die zelf verlagen?” Zo ja, dan zijn de exitcriteria maar zo sterk als de partner wil.',
          ],
          why: [
            'Een einde dat vooraf is afgesproken, laat zich niet oprekken als de planning krap wordt. Wie de ernst kan verlagen, kan de criteria halen zonder dat het systeem beter wordt.',
          ],
          simpler: [
            'Denk aan een diploma. De eisen liggen vooraf vast, en niemand verlaagt ze omdat het schooljaar bijna om is. Wie de eisen zelf mag aanpassen, haalt het diploma zonder de stof te kennen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dag 8 van de UAT voor een nieuw MES bij een kunststofverwerker. Van de 120 testscripts zijn er 112 uitgevoerd en 101 geslaagd. Er staan 23 bevindingen open.\n\nTriage: 6 zijn geen fout in het systeem: 3 zijn verkeerde testdata, 2 een gat in de training, 1 een nieuwe wens die naar het wijzigingsproces gaat. Er blijven er 17 over: ernst 1: 2 (een werkorder kan niet worden afgesloten; op het etiket ontbreekt het batchnummer), ernst 2: 5, ernst 3: 7, ernst 4: 3. Controle: 2 + 5 + 7 + 3 = 17.\n\nDe exitcriteria van deze UAT: alle 120 scripts uitgevoerd, minstens 95% geslaagd, geen open ernst 1. 95% van 120 is 114 en er zijn er 101 geslaagd, dus er moeten er nog 13 slagen, en beide bevindingen met ernst 1 moeten opgelost, hertest en gedekt zijn door een regressieset. De partner krijgt beide bevindingen met ernst 1 als eerste, met een datum.',
            split: 'De exitcriteria van deze UAT',
          },
          ask: [
            'r0',
          ],
        },
      ],
      said: 'Wat je hoort in een triageoverleg: “Dat is geen ernst 1, er is een omweg: ze kunnen het batchnummer er toch met de hand op schrijven.”',
      recall: [
        {
          q: 'In de laatste week van de UAT ligt het slagingspercentage net onder de afgesproken 95%. De partner stelt voor de grens op 90% te zetten, zodat de fase op tijd dicht kan. Wat is de beste reactie?',
          options: [
            '90% accepteren en dat de stuurgroep melden, want er staat geen ernst 1 open',
            'Het afgesproken niveau vasthouden en de stuurgroep een latere einddatum laten afwegen',
            'De gezakte scripts uit de set halen, zodat het percentage het afgesproken niveau haalt',
            'Het afgesproken niveau houden en scripts met een omweg als geslaagd tellen',
          ],
          answer: 'Het afgesproken niveau vasthouden en de stuurgroep een latere einddatum laten afwegen',
          why: 'Exitcriteria spreek je vóór de test af, zodat je ze niet verbuigt als de uitslag tegenvalt. Ze niet halen is een keuze over tijd en risico, voor de stuurgroep.',
          hint: 'Bedenk waarom de criteria al vóór het testen zijn vastgelegd.',
        },
        {
          q: 'Wat is het verschil tussen ernst en prioriteit?',
          options: [
            'De ernst bepaalt de partner, de prioriteit de softwareleverancier',
            'Ze zijn hetzelfde: twee woorden voor één en dezelfde schaal',
            'Ernst is de impact; prioriteit is hoe snel het opgelost moet worden',
            'Ernst geldt tijdens de UAT, en prioriteit is iets voor na de go-live',
          ],
          answer: 'Ernst is de impact; prioriteit is hoe snel het opgelost moet worden',
          why: 'Prioriteit volgt meestal de ernst, maar een datum, zoals een lancering bij een klant, kan hem verhogen.',
        },
        {
          q: 'Een fout die bij het testen is gevonden, is hersteld. Waarom draai je daarna ook een regressietest?',
          hint: 'Vergelijk met het hertesten van het defect zelf: waarom heeft een team beide nodig?',
          options: [
            'Om te controleren of de oplossing echt werkt voor de vastgelegde bevinding',
            'Om de gebruikers te trainen op de veranderde schermen na de oplossing',
            'Omdat het contract per bevinding twee aparte testrondes eist',
            'Om te zien of de oplossing niets brak wat eerder slaagde',
          ],
          answer: 'Om te zien of de oplossing niets brak wat eerder slaagde',
          why: 'De hertest controleert de oplossing; de regressietest controleert de rest.',
        },
        {
          q: 'Een key user vindt in de gebruikerstest een fout. Partner en klant zijn het oneens over hoe ernstig die is. Wie moet daarover het laatste woord hebben?',
          options: [
            'De partner, omdat die de oplossing moet bouwen',
            'De proceseigenaar aan de kant van de klant',
            'De testcoördinator, omdat die de triage leidt',
            'De key users, omdat zij de scripts uitvoeren',
          ],
          answer: 'De proceseigenaar aan de kant van de klant',
          why: 'De proceseigenaar kent de impact op het werk. Kan de partner de ernst zelf verlagen, dan verliezen de exitcriteria hun kracht.',
        },
        {
          kind: 'order',
          q: 'Een UAT-bevinding doorloopt een vaste route. Zet de stappen in de goede volgorde.',
          items: [
            'De tester legt de bevinding vast met stappen en schermafdruk',
            'De triage bepaalt of het een fout is en hoe ernstig',
            'Er wordt een oplossing gemaakt',
            'De tester voert het script opnieuw uit: de hertest',
            'De bevinding wordt gesloten',
          ],
          why: 'Eerst leg je de bevinding vast, dan sorteert de triage haar. Na de oplossing volgt de hertest, en pas als die slaagt wordt de bevinding gesloten.',
        },
        {
          kind: 'match',
          q: 'Een key user legt bevindingen vast tijdens de UAT. Koppel elke situatie aan de ernst ervan.',
          pairs: [
            [
              'Je kunt geen voorraad boeken',
              'Ernst 1',
            ],
            [
              'Zwaar probleem, maar met een omweg',
              'Ernst 2',
            ],
            [
              'Een klein ongemak op een scherm',
              'Ernst 3',
            ],
            [
              'Een typefout in een label',
              'Ernst 4',
            ],
          ],
          why: 'Ernst 1 blokkeert het proces, ernst 2 is zwaar maar heeft een omweg, ernst 3 is klein en ernst 4 is cosmetisch, zoals een typefout.',
        },
      ],
      situation: {
        scene: 'In de UAT van een nieuw ERP bij een bakkerijgroep heeft de partner twee blokkerende bevindingen verlaagd naar ernst 2: “Er is een omweg.” De omweg voor een ervan is dat de ploegleider bij elke order de deeghoeveelheden opnieuw uitrekent in Excel. In de exitcriteria staat: geen open ernst 1.',
        ask: 'Wat breng je in bij het volgende triageoverleg?',
        model: '“Ik zou de proceseigenaar vragen om samen naar beide omwegen te kijken. Een omweg waarbij je elke order in Excel opnieuw uitrekent, houd je geen maanden vol: het is elke ploeg een bron van nieuwe fouten. Zegt de proceseigenaar dat dat blokkerend is, dan blijft het ernst 1. En ik zou voorstellen dat vanaf nu de proceseigenaar de ernst bepaalt en de partner adviseert.”',
        rubric: [
          'Toetst of je echt met de omweg kunt leven',
          'Legt het besluit over de ernst bij de proceseigenaar',
          'Stelt een heldere regel voor de rest van de UAT voor',
        ],
        pushback: {
          lines: [
            '“Als we alles ernst 1 blijven noemen, halen we de exitcriteria nooit.” (partner)',
            '“De ploegleider is goed met Excel. Het is maar voor een paar weken.” (projectleider)',
          ],
          model: '“Eens, niet alles is ernst 1, en het grootste deel van de lijst ook niet. Deze twee gaan over de kern van het proces. En als het maar voor een paar weken is, schrijven we nu de datum van de oplossing op en accepteren we de omweg tot dan formeel, met instemming van de ploegleider. Dan is het een besluit, geen hoop.”',
          rubric: [
            'Geeft de partner gelijk waar hij gelijk heeft',
            'Maakt van een vage paar weken een geaccepteerde omweg met datum',
            'Betrekt de ploegleider die de omweg draagt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe de triage van bevindingen in een UAT werkt, en waar exitcriteria voor zijn.',
      terms: [
        {
          term: 'Bevinding',
          def: 'Een testresultaat dat afwijkt van het verwachte resultaat, zo vastgelegd dat een ander het kan herhalen.',
        },
        {
          term: 'Ernst',
          def: 'Hoe groot de impact van een bevinding is, van 1 (blokkerend) tot 4 (cosmetisch).',
        },
        {
          term: 'Triage',
          def: 'Het dagelijks sorteren van bevindingen: is het een fout, hoe ernstig, wie lost het op en wanneer.',
        },
        {
          term: 'Hertest',
          def: 'Een testscript na een oplossing opnieuw uitvoeren, om te controleren dat de bevinding is opgelost.',
        },
        {
          term: 'Regressietest',
          def: 'Scripts die eerder slaagden opnieuw uitvoeren, om te controleren dat een oplossing niets anders heeft gebroken.',
        },
        {
          term: 'Exitcriteria',
          def: 'Vooraf afgesproken voorwaarden die zeggen wanneer een testfase of een periode van ondersteuning klaar is.',
        },
      ],
    },
    {
      id: 'pm.itproject.roles',
      gist: 'Stel autorisaties en training per rol in, test autorisaties met echte gebruikersaccounts, en train via key users in een trainingsomgeving.',
      title: 'Rollen, autorisaties en training voor een nieuw systeem',
      pre: [
        {
          q: 'Op de maandag van een MES-go-live kunnen tien operators hun orders niet terugmelden: “Geen autorisatie.” Wat is er waarschijnlijk overgeslagen?',
          options: [
            'De datamigratie van de open orders van de operators',
            'De training van de operators op de nieuwe schermen',
            'Testen met de echte gebruikersaccounts en hun rollen',
            'De contractclausule over gebruikerslicenties met de leverancier',
          ],
          answer: 'Testen met de echte gebruikersaccounts en hun rollen',
          why: 'Testers werken vaak met brede testaccounts. Of elke echte gebruiker de juiste rechten heeft, zie je pas als je met hun eigen accounts test.',
        },
      ],
      parts: [
        {
          id: 'role',
          title: 'Rollen en rolgebaseerd trainen',
          teach: [
            'Een goede training leert een taak aan met één A4 per taak, voordoen en oefenen op de werkplek, en trainen vlak voor de go-live. Een nieuw systeem voegt een vraag toe: wie krijgt wat?\n\nEen rol is een set taken met de schermen en rechten die erbij horen, zoals “productieplanner”, “ploegleider” of “magazijnmedewerker”. Rolgebaseerd trainen betekent dat iedereen alleen de scenario’s van de eigen rol leert, op de schermen die bij die rol horen.',
          ],
          why: [
            'Wie alleen de taken van de eigen rol leert, houdt de training kort en ziet alleen schermen die echt bij het werk horen. Wat je meteen gebruikt, onthoud je ook.',
          ],
          simpler: [
            'Denk aan het uitdelen van partijen in een schoolorkest. De violist krijgt de partij voor de viool, de trompettist die voor de trompet. Niemand oefent de partijen van het hele orkest.',
          ],
          example: {
            kind: 'faded',
            text: 'Een vleesverwerker gaat over vijf weken live met een nieuw MES. Er zijn 260 gebruikers in vier rollen: 200 operators, 24 ploegleiders, 6 planners en 30 kwaliteitsmedewerkers. 12 key users gaan hen trainen. Een sessie duurt 2 uur, met maximaal 8 mensen, in de trainingsomgeving.\n\nStap 1, sessies per rol: operators 200 / 8 = 25; ploegleiders 24 / 8 = 3; kwaliteit 30 / 8 = 3,75, dus 4; planners 6, dus 1. Totaal 33 sessies.\nStap 2, verdeling: 33 sessies over 12 key users is ongeveer 3 elk, 6 uur training plus voorbereiding.',
            ask: 'Wanneer plan je de sessies, en wat komt er in de go/no-go?',
            reveal: 'In de laatste twee weken voor de go-live, zodat het niet vergeten wordt, en in elke ploeg, ook nacht en weekend, want operators werken in alle ploegen. In de go/no-go: minstens 90% van de operators getraind, 100% van de ploegleiders en planners getraind, en het account van elke gebruiker getest met zijn eigen rol. Wie er op de dag niet bij was, krijgt in de eerste week een korte sessie bij de lijn, van de key user van zijn ploeg.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'auth',
          title: 'Autorisaties en functiescheiding',
          teach: [
            'Een autorisatie is een recht in het systeem: wat een rol mag zien en doen. Stel ze per rol in en test ze in de UAT met echte gebruikersaccounts, niet met één breed testaccount. “Geen autorisatie” op maandagochtend is een klassieker.\n\nLet op functiescheiding: één persoon mag niet twee stappen doen die samen fraude mogelijk maken, zoals een leverancier aanmaken en die betalen. Accountants controleren dit.',
          ],
          why: [
            'Een recht dat niet is ingesteld, merk je pas als iemand het nodig heeft, vaak op maandagochtend. Een echt account per rol laat dat vooraf zien, en rechten die samen fraude mogelijk maken, houd je bij verschillende mensen.',
          ],
          simpler: [
            'Denk aan de kamerkaart van een hotel. De kaart opent jouw kamer en de lift, maar niet de kamer van een ander. Of dat klopt, merk je pas als je de kaart op de echte deur probeert.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'trainer',
          title: 'Train-the-trainer',
          teach: [
            'Train-the-trainer betekent dat de partner de key users traint, en de key users hun collega’s. Dat schaalt, bouwt draagvlak, en de trainer spreekt de taal van de vloer.\n\nEn diezelfde key users zijn de eerste hulp op de vloer in de eerste weken na de go-live. Een collega die het bij de lijn uitlegt, werkt beter dan een nummer van de helpdesk.',
          ],
          why: [
            'Een key user spreekt de taal van de vloer en blijft daarna bereikbaar voor collega’s. Zo bereik je veel mensen met weinig partnertijd en bouw je draagvlak.',
          ],
          simpler: [
            'Denk aan de uitleg van een nieuw bordspel op een familiefeest. Oom Jan leest de regels en legt ze uit aan de neven. Die helpen daarna de rest van de tafel, in gewone woorden, tijdens het spelen zelf.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'env',
          title: 'Trainingsomgeving en gereedheid',
          teach: [
            'Train in een trainingsomgeving: een kopie van het systeem met je eigen herkenbare data, die voor elke sessie wordt teruggezet. Oefenen in het echte systeem mengt trainingsorders met echte; oefenen met demodata leert schermen zonder betekenis.\n\nHoud de trainingsgereedheid bij: het deel van de gebruikers per rol dat getraind is en met een eigen account kan inloggen. Maak het een criterium in de go/no-go voor de go-live.',
          ],
          why: [
            'In een kopie met herkenbare data oefen je zonder echte orders te vervuilen, en door terugzetten start elke groep gelijk. Gereedheid per rol laat zien of een lijn echt kan draaien op de eerste dag.',
          ],
          simpler: [
            'Denk aan de oefenbaan van een verkeerspark voor kinderen. De borden en kruispunten lijken op het echte verkeer, maar een val kost niets. Na elke groep worden de kegels weer neergezet.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Wat vaak misgaat',
          teach: [
            'Wat vaak misgaat: de training is twee maanden te vroeg en wordt vergeten, of in een klaslokaal met demodata; de nachtploeg en de weekendploeg worden vergeten; accounts worden op vrijdag aangemaakt.\n\nWaar experts verschillen: sommigen willen iedereen in elke functie trainen, “voor het geval dat”. Eén verdedigbare lijn: eerst de rol, en extra alleen voor vervangers. Een scherpe vraag: “Kan elke gebruiker met een eigen account inloggen en de drie belangrijkste taken doen, getest?”',
          ],
          why: [
            'Wat te vroeg of met demodata is getraind, is bij de go-live vergeten. Wie het rooster of de accounts vergeet, laat de mensen zonder toegang die het systeem het vroegst nodig hebben.',
          ],
          simpler: [
            'Denk aan een concertbezoek. Kaarten die maanden te vroeg zijn gekocht, raak je kwijt. Het late voorprogramma ontbreekt in je schema, en kaartjes die pas aan de deur klaarliggen, leveren een rij op.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort van een HR-manager: “Geef iedereen gewoon de volledige training. Dan kunnen ze elkaar vervangen.”',
      recall: [
        {
          q: 'Key users hebben hun collega’s opgeleid voor een nieuw MES en helpen de eerste weken aan de lijn. Ze werken allemaal overdag, maar de lijnen draaien ook ’s nachts. Wat regel je?',
          options: [
            'Een deel van de key users in die eerste weken in de nachtdienst inplannen',
            'De nachtploeg het nummer van de helpdesk en een kaartje per taak geven',
            'De key users in de ochtend de problemen van de nacht met hen laten nalopen',
            'Een consultant van de partner in week vier de nachtploeg opnieuw laten trainen',
          ],
          answer: 'Een deel van de key users in die eerste weken in de nachtdienst inplannen',
          why: 'De eerste hulp op de vloer is een collega die het werk en het systeem kent, en de nacht heeft die net zo nodig als de dag.',
        },
        {
          q: 'De nachtploeg van een vleesverwerker moet maandag met het nieuwe MES werken. Hoe train je de operators het best?',
          options: [
            'Alleen taken en schermen van hun eigen rol, in de trainingsomgeving',
            'Elke functie van het systeem, voor het geval ze moeten invallen',
            'Eerst alleen de managers, die het aan hun teams doorgeven',
            'Eén demosessie voor de hele afdeling in een klaslokaal, met demodata',
          ],
          answer: 'Alleen taken en schermen van hun eigen rol, in de trainingsomgeving',
          why: 'Korter, relevanter en makkelijker te onthouden. Vervangers krijgen extra training voor de rol die ze overnemen.',
        },
        {
          q: 'Een medewerker kan in het nieuwe ERP zowel een leverancier aanmaken als de factuur van die leverancier betalen. Wat is hier het probleem?',
          options: [
            'Een autorisatieprobleem: de rol heeft te weinig rechten om het werk af te maken',
            'Een trainingsprobleem: iedereen moet de taken van zijn eigen rol kunnen',
            'Een testprobleem: training en testen zijn door dezelfde mensen gedaan',
            'Functiescheiding: één persoon mag niet beide stappen doen',
          ],
          answer: 'Functiescheiding: één persoon mag niet beide stappen doen',
          why: 'Zoals een leverancier aanmaken en die betalen. De rollen in het systeem moeten die gescheiden houden, en accountants controleren het.',
        },
        {
          q: 'Waarom train je in een trainingsomgeving en niet in het echte systeem?',
          hint: 'Stel je een training voor na de go-live, als het echte systeem draait. Welke redenen gelden dan nog?',
          options: [
            'Omdat het echte systeem te traag is als veel mensen tegelijk inloggen',
            'Zodat oefenorders niet tussen de echte komen en je de data per sessie kunt terugzetten',
            'Omdat de leverancier per trainingssessie in het live systeem een vergoeding rekent',
            'Omdat het echte systeem pas in het go-liveweekend wordt aangezet',
          ],
          answer: 'Zodat oefenorders niet tussen de echte komen en je de data per sessie kunt terugzetten',
          why: 'Een kopie met je eigen data geeft betekenis zonder risico, en terugzetten geeft elke groep dezelfde start.',
        },
        {
          kind: 'match',
          q: 'Een vleesverwerker bereidt de training voor het nieuwe MES voor. Koppel elk begrip aan wat het is.',
          pairs: [
            [
              'Rol',
              'Een set taken met de schermen en rechten die erbij horen',
            ],
            [
              'Autorisatie',
              'Wat een rol mag zien en doen in het systeem',
            ],
            [
              'Train-the-trainer',
              'De partner traint de key users, die hun collega’s trainen',
            ],
            [
              'Trainingsgereedheid',
              'Het deel van de gebruikers per rol dat getraind is en kan inloggen',
            ],
          ],
          why: 'Een rol is een set taken met schermen en rechten, een autorisatie bepaalt wat die rol mag, bij train-the-trainer geven key users de training door, en gereedheid meet per rol wie getraind is en kan inloggen.',
        },
        {
          kind: 'all',
          q: 'Een voedingsbedrijf plant de training voor een nieuw MES. Welke keuzes voorkomen de klassieke fouten? Kies alle juiste antwoorden.',
          options: [
            'Een klaslokaal met demodata voor de hele afdeling',
            'Trainen vlak voor de go-live',
            'De dagploeg trainen en de rest laten volgen',
            'De nachtploeg en de weekendploeg in het rooster zetten',
            'Accounts ruim van tevoren aanmaken en testen',
          ],
          answers: [
            'Trainen vlak voor de go-live',
            'De nachtploeg en de weekendploeg in het rooster zetten',
            'Accounts ruim van tevoren aanmaken en testen',
          ],
          why: 'Training vlak voor de go-live wordt niet vergeten, de nacht- en weekendploeg horen in het rooster en accounts maak en test je ruim vooraf. Een klaslokaal met demodata en alleen de dagploeg trainen zijn de klassieke fouten.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder gaat over vier weken de nieuwe werkorderapp live voor 400 monteurs. Het trainingsplan: volgende week één klassikale dag per regio, met de demodata van de leverancier. De gebruikersaccounts worden “in de week voor de go-live” aangemaakt.',
        ask: 'Wat stel je voor?',
        model: '“De klassikale dag is een goed begin voor het waarom, maar volgende week is drie weken voor de go-live, en demodata leren schermen zonder betekenis. Ik zou het praktijkdeel naar de laatste twee weken schuiven, in een trainingsomgeving met echte assets uit hun eigen regio, gegeven door key users uit de regio’s. En ik zou de accounts nu aanmaken, zodat elke monteur tijdens de training met zijn eigen rol inlogt. Dan is maandagochtend niet de eerste test.”',
        rubric: [
          'Houdt vast wat goed is aan het huidige plan',
          'Schuift het oefenen naar de go-live toe, met echte regionale data en key users',
          'Maakt en test de accounts tijdens de training, niet erna',
        ],
        pushback: {
          lines: [
            '“De trainers zijn voor volgende week geboekt. 400 monteurs opnieuw inplannen is een nachtmerrie.”',
            '“De accounts kunnen niet eerder aangemaakt worden, de rollen liggen nog niet vast.”',
          ],
          model: '“Dan houden we volgende week voor het waarom, en voegen we in de laatste twee weken per team één korte sessie toe, aan het begin van hun dienst, gegeven door hun eigen key user. En als de rollen vier weken voor de go-live nog niet vastliggen, is dat een risico voor de go/no-go. Laten we ze deze week vastleggen, en dan de accounts aanmaken.”',
          rubric: [
            'Houdt de boeking en voegt een lichte tweede stap toe',
            'Gebruikt key users en de start van de dienst om het praktisch te houden',
            'Benoemt rollen die niet vastliggen als risico voor de go-live',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom rollen en autorisaties ertoe doen voor de training, en wat je voor de go-live controleert.',
      terms: [
        {
          term: 'Rol',
          def: 'Een set taken met de schermen en rechten die erbij horen, zoals planner of ploegleider.',
        },
        {
          term: 'Autorisatie',
          def: 'Een recht in het systeem: wat een rol mag zien en doen.',
        },
        {
          term: 'Functiescheiding',
          def: 'Stappen die samen fraude mogelijk maken, zoals een leverancier aanmaken en betalen, bij verschillende mensen leggen.',
        },
        {
          term: 'Train-the-trainer',
          def: 'De partner traint de key users, die daarna hun collega’s trainen.',
        },
        {
          term: 'Trainingsomgeving',
          def: 'Een kopie van het systeem met je eigen herkenbare data, voor elke sessie teruggezet.',
        },
        {
          term: 'Trainingsgereedheid',
          def: 'Het deel van de gebruikers per rol dat getraind is en met een eigen account kan inloggen.',
        },
      ],
    },
    {
      id: 'pm.itproject.change',
      gist: 'Meet adoptie in de gebruiksdata; een schaduwsysteem of workaround is een signaal dat het systeem nog niet past, geen sabotage.',
      title: 'Adoptie: wordt het systeem echt gebruikt?',
      pre: [
        {
          q: 'Acht weken na een MES-go-live houden de planners nog steeds hun eigen Excel-planning naast het nieuwe systeem bij. Wat is de nuttigste eerste reactie?',
          options: [
            'Het Excel-bestand verbieden en IT het direct op het bedrijfsnetwerk laten blokkeren',
            'Afwachten: het stopt vanzelf als mensen eraan gewend raken',
            'De leverancier vragen een export te bouwen van het systeem naar de Excel van de planners',
            'De planners vragen wat het Excel-bestand hun geeft dat het systeem niet geeft',
          ],
          answer: 'De planners vragen wat het Excel-bestand hun geeft dat het systeem niet geeft',
          why: 'Een schaduwbestand is meestal een signaal dat er iets ontbreekt of niet klopt in het systeem. Zoek dat eerst, en haal dan het bestand weg.',
        },
      ],
      parts: [
        {
          id: 'usage',
          title: 'Adoptie meten met gebruiksdata',
          teach: [
            'Adoptie is of mensen een nieuwe werkwijze echt oppakken. Bij een IT-systeem heb je een voordeel: je kunt het meten. Het systeem legt elke transactie vast.\n\nGebruiksdata laten zien wie het systeem gebruikt, waarvoor en wanneer. Bijvoorbeeld: het deel van de productie dat binnen de ploeg in het MES is teruggemeld, het aantal handmatige voorraadcorrecties, orders die achteraf zijn ingevoerd.',
          ],
          why: [
            'Een IT-systeem legt elke transactie vast, dus gebruik hoef je niet te raden. De cijfers laten zien welke ploeg of lijn achterloopt, voordat iemand er een mening over heeft.',
          ],
          simpler: [
            'Denk aan de stappenteller op je telefoon. Die laat zien hoeveel je loopt, ook als je zelf denkt dat je veel beweegt. De cijfers geven geen mening maar een stand.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'shadow',
          title: 'Schaduwsysteem als signaal',
          teach: [
            'Een schaduwsysteem is een Excel-lijst, whiteboard of papieren formulier dat naast het nieuwe systeem draait, omdat het systeem nog niet past. Het is een signaal, geen sabotage.\n\nVind ze door te vragen: “Wat open je ’s ochtends als eerste?” Vraag dan wat de lijst toevoegt. Vaak is het informatie die het systeem mist, zoals de echte omsteltijden die niet in de routing staan.',
          ],
          why: [
            'Een lijst naast het systeem bestaat omdat die iets geeft wat het systeem niet geeft. Wie vraagt wat de lijst toevoegt, vindt de echte ontbrekende informatie in plaats van schuldigen.',
          ],
          simpler: [
            'Denk aan de papieren kaart naast de navigatie-app in de auto. De kaart blijft open liggen omdat de app een smal weggetje mist. Vraag waarom de kaart nog nodig is, en je weet wat de app mist.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'workaround',
          title: 'Workarounds en de baten',
          teach: [
            'Een workaround is een omweg rond een probleem in het systeem, zoals een batchnummer met de hand intikken omdat de scanner het niet kan lezen. Elke omweg kost tijd en veroorzaakt fouten. Verzamel ze, en los ze op of accepteer ze bewust.\n\nVoor de baten telt de keten: de go-live is output; de uitkomst is een verandering in prestatie, zoals de voorraadbetrouwbaarheid van 92% naar 98%; de baten zijn het geld. Zonder gebruik geen uitkomst.',
          ],
          why: [
            'Een omweg kost elke keer tijd en veroorzaakt fouten, dus bewust kiezen is beter dan laten gebeuren. Zonder gebruik is er geen uitkomst, en zonder uitkomst geen baten.',
          ],
          simpler: [
            'Denk aan een klemmende deur in huis. Je duwt er elke dag tegenaan en went eraan, maar de klem verdwijnt niet. Noteer het en lijst op wat je repareert en waar je bewust mee leeft.',
          ],
          example: {
            kind: 'faded',
            text: 'Acht weken na de go-live van een nieuw ERP en MES bij een kabelfabrikant kijk je naar de gebruiksdata.\n\nOrders binnen de ploeg teruggemeld: lijn 1 tot 3 rond de 95%, lijn 4 55%. Handmatige voorraadcorrecties: 140 per week, tegen een doel van minder dan 30. En de planners houden nog steeds hun eigen Excel-planning bij.\n\nStap 1: bij lijn 4, met maar 55% van de orders op tijd teruggemeld, hoor je waarom. De afgewerkte kabelhaspels staan op het buitenterrein, en in de kou kan de handscanner de etiketten vaak niet lezen. Operators schrijven de haspelnummers op papier en melden aan het eind van de ploeg terug.\nStap 2: de meeste voorraadcorrecties komen van lijn 4: haspels die laat of met een tikfout zijn teruggemeld. Eén oorzaak, twee symptomen. De oplossing: etiketten die tegen de kou kunnen en een vaste scanner bij de poort van het terrein.',
            split: 'Stap 1',
            ask: 'Wat doe je met de Excel van de planners en het oude planningsprogramma?',
            reveal: 'Vraag de planners wat de Excel toevoegt. Hier: de echte omsteltijden tussen kabeltypes, die niet in de routings staan. Zet die in de stamdata, zodat het systeem ermee plant. Spreek dan een datum af waarop het oude planningsprogramma op alleen-lezen gaat, en volg de voorraadbetrouwbaarheid als uitkomst: dalen de correcties richting 30 per week?',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'phaseout',
          title: 'Uitfaseren van het oude systeem',
          teach: [
            'Uitfaseren betekent het oude systeem uitzetten. Zolang mensen er nog in kunnen invoeren, gaan sommigen terug. Zet het daarom voor een vaste periode op alleen-lezen: mensen kunnen historie opzoeken, maar niets veranderen. Daarna archiveer je de data en gaat het systeem uit.\n\nBesluit de datum bij de go/no-go, en vertel het iedereen. Een oud systeem zonder einddatum houdt de helft van je gebruikers in het verleden.',
          ],
          why: [
            'Zolang het oude systeem beschrijfbaar is, gaan sommige mensen ernaar terug. Alleen-lezen laat opzoeken toe zonder dat er nieuw werk in komt, en een einddatum maakt het besluit zichtbaar.',
          ],
          simpler: [
            'Denk aan het sluiten van een oude brug naast de nieuwe brug. Loop je er nog overheen, dan blijft het verkeer verdeeld. Sluit de brug voor auto’s, laat voetgangers nog kijken en kondig de dag van de afbraak aan.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'experts',
          title: 'Afdwingen of eerst luisteren',
          teach: [
            'Waar experts verschillen: afdwingen of eerst luisteren? Te vroeg afdwingen verstopt problemen; mensen voeren data in om het scherm tevreden te houden. Alleen luisteren laat de oude manier voortleven.\n\nEén verdedigbare lijn: gebruik de data om te vinden wie het systeem niet gebruikt, vraag waarom, los de drie belangrijkste redenen op, en zet de oude manier dan op een datum uit. Een scherpe vraag: “Wat zeggen de gebruiksdata over wie het niet gebruikt, en waarom?”',
          ],
          why: [
            'Te vroeg dwingen verstopt problemen omdat mensen het scherm tevreden houden; alleen luisteren houdt de oude manier in leven. Data om de niet-gebruikers te vinden, met een datum erbij, verbindt die twee.',
          ],
          simpler: [
            'Denk aan een nieuwe afvalbak in het park. Zet je meteen een boete neer, dan gooien mensen afval onder de struik. Vraag je alleen om begrip, dan blijft de oude gewoonte. Zoek uit waar mensen de bak mijden, los dat op en noem een datum.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je twee maanden na de go-live van een planner hoort: “Het systeem is prima voor de boekhouding. De echte planning doe ik nog in mijn eigen sheet.”',
      recall: [
        {
          q: 'Een lijn meldt zijn orders pas de volgende ochtend in één keer gereed in het MES. Het weekrapport laat zien dat elke order gereedgemeld is. Welke conclusie klopt?',
          options: [
            'Het rapport toont gebruik: de orders staan erin, dus de lijn gebruikt het systeem',
            'Het rapport zegt niets over de juistheid: kloppende aantallen tonen echt gebruik',
            'Het rapport zegt niets over het moment: tijdens de dienst liep het systeem achter',
            'Het rapport toont een trainingstekort: de dienst van de lijn moet opnieuw oefenen',
          ],
          answer: 'Het rapport zegt niets over het moment: tijdens de dienst liep het systeem achter',
          why: 'Gebruiksdata laat ook zien wanneer iets is vastgelegd. Achteraf ingevoerde orders betekenen dat het systeem het werk nog niet volgt, ook al komt elke order er uiteindelijk in.',
          hint: 'Vraag je af wat het rapport meet, en wat het openlaat.',
        },
        {
          q: 'Maanden na de go-live draait bij de planners naast het nieuwe MES nog een eigen Excel-lijst. Hoe benoem je dat, en wat zegt het je?',
          options: [
            'Een schaduwsysteem: het systeem mist iets wat de lijst wel geeft',
            'Een testsysteem: de planners oefenen nog en gebruiken de lijst als kopie',
            'Een leerfase: de planners wennen en de lijst verdwijnt vanzelf',
            'Het oude systeem als archief, bewaard voor de historie',
          ],
          answer: 'Een schaduwsysteem: het systeem mist iets wat de lijst wel geeft',
          why: 'Een signaal dat er iets ontbreekt in het systeem. Zoek uit wat het toevoegt, en los dat op.',
        },
        {
          q: 'Waarom zet je het oude systeem voor een vaste periode op alleen-lezen?',
          options: [
            'Omdat de softwareleverancier het eist in de licentievoorwaarden',
            'Zodat het oude systeem als reserve blijft draaien als het nieuwe uitvalt',
            'Mensen kunnen historie opzoeken, maar er niet meer in werken',
            'Omdat oude data op geen andere manier te archiveren is',
          ],
          answer: 'Mensen kunnen historie opzoeken, maar er niet meer in werken',
          why: 'Zolang het oude systeem beschrijfbaar is, gaan sommige mensen ernaar terug. Na de periode archiveer je.',
        },
        {
          q: 'Na de go-live werkt een deel van de gebruikers nog niet in het nieuwe systeem. Wat is de beste aanpak?',
          options: [
            'Het oude systeem op de allereerste dag blokkeren, wat hun redenen ook zijn',
            'In de data opzoeken wie het zijn, vragen waarom, dat oplossen en pas dan een einddatum zetten',
            'Eerst het gebruik bij de ploegleiders afdwingen en de rest laten volgen',
            'Een verplichte e-learning laten volgen en daarna de toegang tot het oude systeem sluiten',
          ],
          answer: 'In de data opzoeken wie het zijn, vragen waarom, dat oplossen en pas dan een einddatum zetten',
          why: 'Eerst luisteren vindt de echte problemen; een datum zorgt dat de oude manier echt stopt.',
        },
        {
          kind: 'all',
          q: 'Acht weken na de go-live wil een kabelfabriek weten of mensen het nieuwe systeem echt gebruiken. Welke gegevens laten dat zien? Kies alle juiste antwoorden.',
          options: [
            'Het deel van de productie dat binnen de ploeg is teruggemeld',
            'De tevredenheid van de directie over het systeem',
            'Het aantal handmatige voorraadcorrecties',
            'Orders die achteraf zijn ingevoerd',
            'De hoogte van de offerte voor het systeem',
            'Het aantal gebruikers dat zich per week aanmeldt',
          ],
          answers: [
            'Het deel van de productie dat binnen de ploeg is teruggemeld',
            'Het aantal handmatige voorraadcorrecties',
            'Orders die achteraf zijn ingevoerd',
            'Het aantal gebruikers dat zich per week aanmeldt',
          ],
          why: 'Gebruiksdata komen uit wat het systeem vastlegt: wie het gebruikt, waarvoor en wanneer. Een mening van de directie of de hoogte van een offerte staan niet in de transacties.',
        },
        {
          kind: 'match',
          q: 'Een kabelfabriek kijkt naar de resultaten van het nieuwe systeem. Koppel elk begrip aan wat het is.',
          pairs: [
            [
              'Workaround',
              'Een omweg rond een probleem in het systeem',
            ],
            [
              'Output',
              'De go-live zelf',
            ],
            [
              'Uitkomst',
              'Een verandering in prestatie',
            ],
            [
              'Baten',
              'Het geld dat die verandering oplevert',
            ],
          ],
          why: 'Een workaround is een omweg rond een probleem. In de keten is de go-live de output, de verandering in prestatie de uitkomst en het geld de baten.',
        },
      ],
      situation: {
        scene: 'Drie maanden na een ERP-go-live bij een verpakkingsbedrijf zegt de algemeen directeur: “Het project is op tijd en binnen budget opgeleverd. Maar de voorraad klopt nog steeds niet en de planners klagen. Was het het waard?” Het project is al afgesloten.',
        ask: 'Wat antwoord je, en wat stel je voor?',
        model: '“Op tijd en binnen budget is de output. Of het het waard was, hangt af van de uitkomst, en die hebben we nog niet gemeten. Ik zou twee weken naar de gebruiksdata kijken: waar de voorraad met de hand wordt gecorrigeerd, wie laat terugmeldt, welke Excel-lijsten nog draaien. Dat wijst meestal naar drie of vier oorzaken. Los die op, zet de oude manieren op een datum uit, en meet elke maand de voorraadbetrouwbaarheid. Dan kunnen we je vraag met cijfers beantwoorden.”',
        rubric: [
          'Scheidt output van uitkomst',
          'Stelt voor de gebruiksdata te gebruiken om oorzaken te vinden',
          'Belooft de uitkomst over tijd te meten',
        ],
        pushback: {
          lines: [
            '“Het project is gesloten. Er is geen budget voor meer advies.”',
            '“De planners klagen altijd. Ze wilden geen nieuw systeem.”',
          ],
          model: '“Daar is geen project voor nodig: één analist twee weken en de proceseigenaren kunnen dit, en ik kan ze coachen. En misschien is een deel van het klagen weerstand, maar de data laten het zien. Staat er in de Excel van de planners informatie die het systeem mist, dan is dat een oplossing, geen stemming.”',
          rubric: [
            'Maakt de opvolging klein en legt die bij de lijn',
            'Laat de data weerstand van echte problemen scheiden',
            'Maakt van een klacht een concrete check',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je meet of een nieuw systeem echt gebruikt wordt, en wat je doet met schaduwsystemen.',
      terms: [
        {
          term: 'Gebruiksdata',
          def: 'Wat het systeem vastlegt over wie het gebruikt, waarvoor en wanneer; de basis om adoptie te meten.',
        },
        {
          term: 'Schaduwsysteem',
          def: 'Een Excel-lijst, whiteboard of papieren formulier dat naast het nieuwe systeem draait omdat het nog niet past.',
        },
        {
          term: 'Workaround',
          def: 'Een omweg rond een probleem in het systeem, zoals een batchnummer met de hand intikken.',
        },
        {
          term: 'Uitfaseren',
          def: 'Het oude systeem uitzetten, meestal na een periode waarin het alleen-lezen beschikbaar is.',
        },
        {
          term: 'Alleen-lezen',
          def: 'Toegang waarbij je gegevens in een systeem kunt opzoeken maar niets kunt veranderen; in IT vaak read-only genoemd.',
        },
      ],
    },
  ],
};

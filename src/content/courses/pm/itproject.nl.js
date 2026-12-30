// pm.itproject (Nederlands): IT-projecten leiden: requirements en scope (MoSCoW, MVP), leverancier en SaaS kiezen en contracteren, ERP/MES invoeren (datamigratie, cutover, go-live, hypercare), testen en adoptie (UAT, training, verandering).
export default {
  lessons: [
    {
      id: 'pm.itproject.requirements',
      gist: 'Een requirement is toetsbaar en volgt het to-be-proces, niet de oude schermen: functioneel zegt wat het systeem doet, niet-functioneel hoe goed.',
      title: 'Wat een requirement is, en hoe je er een schrijft',
      pre: [
        {
          q: 'Een fabriek krijgt nieuwe software om orders over de lijnen te verdelen. De planners schrijven op wat die moet kunnen: 240 regels, vaak “net als het oude scherm, maar beter”. Wat is het grootste risico van die lijst?',
          options: [
            'De lijst is te kort om een goede prijs op te kunnen vragen',
            'De planners mogen zo’n lijst niet schrijven; dat doet IT',
            'Je bouwt het oude systeem na, met de omwegen erbij',
            'De leverancier leest een lijst van 240 regels niet',
          ],
          answer: 'Je bouwt het oude systeem na, met de omwegen erbij',
          why: 'Het oude scherm zit vol omwegen die ooit nodig waren. Bestel je dat na, dan betaal je veel geld om op dezelfde manier te blijven werken. Vraag eerst hoe het werk straks moet lopen, en pas dan wat het systeem moet kunnen.',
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
          q: 'Je maakt een lijst met wat een nieuw systeem moet kunnen. Een magazijnchef wil elke vrijdag een geprint leveroverzicht. “Dat hadden we altijd al.” Wie het leest, weet ze niet. Wat doe je met die wens?',
          options: [
            'Hem verplicht maken, want het magazijn heeft het overzicht al jaren',
            'Hem duidelijker opschrijven: het overzicht is vrijdag om 17.00 uur geprint',
            'Hem apart zetten tot iemand kan zeggen waar het overzicht voor dient',
            'Hem vandaag schrappen, want zij weet zelf niet wie het overzicht leest',
          ],
          answer: 'Hem apart zetten tot iemand kan zeggen waar het overzicht voor dient',
          why: 'Alles op de lijst wordt gebouwd en betaald, ook als niemand het gebruikt. Vraag dus eerst welke beslissing er beter van wordt. Meteen schrappen is te snel: misschien gebruikt een collega het elke maandag wel.',
          hint: 'Wat wordt er beter door dit overzicht, en wie kan dat vertellen?',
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
          why: 'Tonen, blokkeren en aanmaken zijn dingen die het systeem doet. De snelheid gaat over hoe goed het dat doet. Schrijf dat ook op: een systeem dat alles kan maar een minuut laadt, gebruikt niemand graag.',
        },
        {
          q: 'Een team schrijft op wat een nieuw systeem moet kunnen. Aan het eind wil het per regel kunnen testen of die gehaald is: ja of nee. Bij welke regel lukt dat?',
          options: [
            'Het systeem moet logisch aanvoelen voor operators op de vloer',
            'Het systeem helpt de planner zo goed mogelijk bij zijn werk',
            'De schermen zien er modern uit, in de stijl van het bedrijf',
            'Na een uur training meldt een operator een stop binnen 30 seconden',
          ],
          answer: 'Na een uur training meldt een operator een stop binnen 30 seconden',
          why: 'Met een stopwatch weet je het na een uur training. Over “logisch”, “zo goed mogelijk” en “modern” kun je blijven praten: jij vindt van wel, de leverancier vindt van niet, en niemand heeft ongelijk.',
        },
        {
          q: 'Een team kiest een nieuw systeem. Voordat het opschrijft wat dat systeem moet kunnen, beschrijft het hoe het werk straks loopt. Waarom in die volgorde?',
          options: [
            'Zo hoeft het team het nieuwe systeem straks niet te testen',
            'Zo passen de eisen bij het nieuwe werk, en niet bij de oude schermen',
            'Zo voldoet het team aan de norm voor systemen in fabrieken',
            'Zo kan de leverancier uitrekenen wat het nieuwe systeem gaat kosten',
          ],
          answer: 'Zo passen de eisen bij het nieuwe werk, en niet bij de oude schermen',
          why: 'Vraag je mensen direct wat ze willen, dan beschrijven ze het scherm van nu, met alle omwegen erbij. Weet je hoe het werk straks loopt, dan zie je per stap wat er echt nodig is. Dat nieuwe verloop heet het to-be-proces.',
        },
        {
          kind: 'all',
          q: 'Een fabriek verzamelt wensen voor een nieuw planningssysteem. Een goede wens zegt wat iemand moet weten of kunnen, niet hoe het systeem eruitziet. Welke wensen noemen toch al een oplossing? Kies alle juiste antwoorden.',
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
          why: 'Vraag bij een knop: waar heb je hem voor nodig? Misschien wil de planner weten of het materiaal er is, en dan is een melding beter. Schrijf je de knop op, dan krijg je een knop en houd je het probleem.',
        },
        {
          kind: 'order',
          q: 'Een team schrijft op wat een nieuw systeem moet kunnen. Zet de stappen in de juiste volgorde.',
          items: [
            'Beschrijven hoe het werk straks stap voor stap loopt',
            'Per stap vragen wat het systeem daarvoor moet doen',
            'Dat zo opschrijven dat je het later kunt testen',
            'De eis een nummer geven, en noteren van wie hij komt',
          ],
          why: 'Weet je niet hoe het werk straks loopt, dan vraag je vanzelf om het oude scherm. Pas als een eis er staat, kun je hem zo maken dat een test ja of nee geeft. Het nummer komt als laatste, zodat het bij de goede tekst hoort.',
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
          q: 'Een bedrijf voert een nieuw systeem in. Gebruikers noemen 80% van hun wensen “echt nodig”. Halverwege loopt het project tegen een tegenvaller aan. Wat gebeurt er dan meestal?',
          options: [
            'Het project gaat sneller, want iedereen weet wat belangrijk is',
            'De leverancier levert wat echt nodig is op eigen kosten',
            'Het team kan korter testen, want de wensen zijn even belangrijk',
            'Er kan niets af, dus het wordt later klaar of duurder',
          ],
          answer: 'Er kan niets af, dus het wordt later klaar of duurder',
          why: 'Bij een tegenvaller moet er iets af: wensen, tijd of geld. Is bijna alles echt nodig, dan kunnen de wensen niet af. Daarom vraag je aan het begin al wat mag wachten. Dat is dan je reserve.',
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
          model: { id: 'pm.itproject.mvp.term', after: 0 },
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
          model: { id: 'pm.itproject.mvp.whole', after: 0 },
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
          q: 'Een team heeft 450 werkdagen om een systeem te bouwen, en de datum staat vast. De aanpak DSDM adviseert: besteed hooguit 60% aan wat echt moet. Hoeveel werkdagen zijn dat hier?',
          options: [
            '90 werkdagen',
            '180 werkdagen',
            '270 werkdagen',
            '360 werkdagen',
          ],
          answer: '270 werkdagen',
          why: '0,60 × 450 = 270. De andere 180 dagen gaan naar dingen die mogen afvallen. Loopt het tegen, dan laat je die vallen en haal je de datum toch. Vul je alles met wat moet, dan is er geen ruimte voor een tegenvaller.',
          hint: 'Neem 60% van het totaal.',
        },
        {
          lintOk: 'In de praktijk telt de stem van een manager vaak als bewijs van een Must; de les vraagt naar de go-live.',
          q: 'Een team sorteert de wensen voor een nieuw systeem. De belangrijkste groep heet Must: zonder die wensen kan het systeem niet in gebruik. Met welke vraag controleer je of een wens daar echt bij hoort?',
          hint: 'Kan een wens die hierop “ja” scoort, toch gemist worden?',
          options: [
            'Zouden we de start uitstellen als dit ontbreekt?',
            'Heeft iemand uit de directie hierom gevraagd?',
            'Zit het al in het standaardpakket van de leverancier?',
            'Willen gebruikers dit graag hebben op de eerste dag?',
          ],
          answer: 'Zouden we de start uitstellen als dit ontbreekt?',
          why: 'Gebruikers willen graag veel op dag één, en een directeur ook. Maar kun je de eerste weken zonder, desnoods met een lijstje op papier, dan hoeft de start er niet op te wachten. Dan hoort de wens in een lagere groep.',
        },
        {
          lintOk: 'Wie leveranciers kent denkt aan geld per requirement; de lijst is er voor de afspraak met de gebruikers.',
          q: 'Een team besluit samen dat een wens voor het nieuwe systeem er nu niet in komt. Toch blijft hij op de lijst staan, onder “nu niet”. Waarom haalt het team hem niet gewoon weg?',
          hint: 'Wat gebeurt er over een maand met een wens die nergens meer staat?',
          options: [
            'De leverancier bouwt hem dan meteen na de start alsnog',
            'De regels verbieden om een wens van de lijst te halen',
            'De leverancier rekent zijn prijs per wens op de lijst',
            'Iedereen ziet zo dat hierover al samen besloten is',
          ],
          answer: 'Iedereen ziet zo dat hierover al samen besloten is',
          why: 'Is de wens verdwenen, dan komt hij over drie weken terug als nieuw idee en begint het gesprek opnieuw. Nu wijs je de lijst aan. Voor een latere versie kun je hem altijd nog kiezen. In de indeling MoSCoW heet dit Won’t have.',
        },
        {
          lintOk: 'Minimum wordt vaak gelezen als het goedkoopste; de les bedoelt het hele proces, dun uitgevoerd.',
          q: 'Een fabriek wil snel beginnen met een nieuw systeem en bouwt eerst een kleine versie. Mensen moeten er wel echt mee kunnen werken. Welke versie kiest ze?',
          hint: 'Kan een order er helemaal doorheen, van binnenkomst tot vrachtwagen?',
          options: [
            'Het nieuwe scherm voor orders, met zo veel mogelijk functies erop',
            'De stappen van order tot verzending, in een eenvoudige vorm',
            'De onderdelen die de leverancier het snelst kan bouwen',
            'De schermen voor de directie, zodat die de voortgang ziet',
          ],
          answer: 'De stappen van order tot verzending, in een eenvoudige vorm',
          why: 'Een order moet van begin tot eind door het systeem kunnen, anders houdt iedereen er papier naast. Mooi hoeft het nog niet. Zo’n kleinste bruikbare versie heet een MVP, minimum viable product.',
        },
        {
          kind: 'match',
          q: 'Een team sorteert de wensen voor een nieuw systeem in vier groepen: MoSCoW. Wat betekent elke groep?',
          pairs: [
            [
              'Zonder deze wens kan het systeem niet in gebruik',
              'Must have',
            ],
            [
              'Belangrijk, maar het kan een tijdje op een andere manier',
              'Should have',
            ],
            [
              'Leuk om te hebben, en het eerste wat afvalt',
              'Could have',
            ],
            [
              'Samen besloten: deze keer niet',
              'Won’t have',
            ],
          ],
          why: 'Loopt het project tegen, dan vallen eerst de Coulds af en dan pas de Shoulds, zonder ruzie. Dat werkt alleen als er weinig Musts zijn. Noemt iedereen zijn wens een Must, dan valt er niets meer te kiezen.',
        },
        {
          q: 'Een team zet de wensen voor een nieuw systeem op volgorde van belang en trekt ergens een streep. Alles boven de streep heet samen de MVP. Wat betekent die streep?',
          options: [
            'Wat erboven staat, moet af zijn voordat het systeem in gebruik gaat',
            'Wat erboven staat, wordt in de eerste twee weken gebouwd',
            'Wat onder de streep staat, komt er ook later niet meer in',
            'Wat erboven staat, betaalt de leverancier uit zijn eigen zak',
          ],
          answer: 'Wat erboven staat, moet af zijn voordat het systeem in gebruik gaat',
          why: 'Onder de streep staat werk dat later komt, dus het is niet weg. De streep dwingt tot een keuze: wil iemand er iets boven hebben, dan vraag je of de start daarop moet wachten.',
        },
        {
          kind: 'all',
          q: 'Een vleesfabriek bepaalt wat een nieuw systeem op dag één moet kunnen. Verplicht is alleen wat nodig is om veilig en volgens de wet te leveren. Welke wensen zijn verplicht? Kies alle juiste antwoorden.',
          options: [
            'Van een partij vlees is te zien bij welke klanten die terechtkwam',
            'De planner krijgt een weekrapport, dat hij ook zelf kan maken',
            'Een afgekeurde partij vlees kan de deur niet uit',
            'De schermen van de planner zijn in de huisstijl van de fabriek',
            'De nachtploeg kan de schermen een andere kleur geven',
          ],
          answers: [
            'Van een partij vlees is te zien bij welke klanten die terechtkwam',
            'Een afgekeurde partij vlees kan de deur niet uit',
          ],
          why: 'Zonder deze twee kan er vlees bij een klant komen dat niet deugt, of kun je het niet terugroepen. Een rapport maak je een paar weken zelf in Excel, en kleuren of een huisstijl kunnen altijd later.',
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
          q: 'Een bedrijf huurt een softwarepakket en laat op 40 plekken eigen code toevoegen. De leverancier brengt twee keer per jaar een nieuwe versie uit. Wat betekent dat voor de komende jaren?',
          options: [
            'Na een nieuwe versie moet iemand testen of die 40 dingen nog werken',
            'Er verandert niets, want de leverancier houdt die code gratis bij',
            'De nieuwe versie slaat de 40 aangepaste plekken vanzelf over',
            'Testen hoeft niet, want de leverancier heeft de nieuwe versie al getest',
          ],
          answer: 'Na een nieuwe versie moet iemand testen of die 40 dingen nog werken',
          why: 'Eigen code leunt op het pakket. Verandert het pakket, dan kan die code stuk gaan zonder dat iemand het ziet. De leverancier test zijn eigen deel, maar niet het jouwe. Daarom blijft eigen code ieder jaar geld kosten.',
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
          model: { id: 'pm.itproject.fitgap.custom', after: 0 },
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
          q: 'Een bedrijf liet 7 dingen bijbouwen in zijn softwarepakket. De leverancier brengt 4 keer per jaar een nieuwe versie uit. Dan moet elk van de 7 opnieuw getest worden, in 2 dagen per stuk. Hoeveel werkdagen kost dat in 3 jaar?',
          options: [
            '42 werkdagen',
            '56 werkdagen',
            '168 werkdagen',
            '336 werkdagen',
          ],
          answer: '168 werkdagen',
          why: '7 × 4 × 2 = 56 werkdagen per jaar, en dat drie jaar lang: 168. Dit staat bijna nooit in het voorstel om iets te laten bouwen. Reken het dus zelf voor, voordat iemand ja zegt.',
          hint: 'Reken eerst uit wat het in één jaar kost.',
        },
        {
          q: 'Planners willen dat een baas elke afgesloten werkorder nog goedkeurt. In het nieuwe pakket kun je dat aanzetten met een vinkje, zonder iets te bouwen. De leverancier brengt elk halfjaar een nieuwe versie uit. Wat gebeurt er dan met die goedkeuring?',
          options: [
            'Die moet na een nieuwe versie weer opnieuw gebouwd worden',
            'Die verdwijnt, want het is een afwijking van het pakket',
            'Die moet je na een nieuwe versie opnieuw aanzetten',
            'Die blijft werken, want het is een instelling van het pakket',
          ],
          answer: 'Die blijft werken, want het is een instelling van het pakket',
          why: 'Het vinkje hoort bij het pakket, dus de leverancier zorgt dat het blijft werken. Dat heet configuratie. Laat je zelf iets bijbouwen, dan heet het maatwerk: dat moet je na iedere nieuwe versie opnieuw testen en soms herstellen.',
        },
        {
          q: 'Een bedrijf koopt een kant-en-klaar softwarepakket. Het houdt een workshop “fit to standard”: zo dicht mogelijk bij het pakket blijven. Hoe gaat zo’n workshop?',
          hint: 'Lees de naam: wat moet er waarop passen?',
          options: [
            'Gebruikers zien het pakket werken en zeggen waar het echt niet past',
            'De leverancier beslist welke wensen van gebruikers hij gaat bouwen',
            'Gebruikers schrijven per scherm op wat ze in het pakket willen zien',
            'IT bekijkt de techniek van het pakket, en gebruikers horen de uitkomst',
          ],
          answer: 'Gebruikers zien het pakket werken en zeggen waar het echt niet past',
          why: 'Je draait de vraag om: niet “wat wil je?”, maar “waarom zou dit niet kunnen?” Vaak blijkt een wens een gewoonte te zijn. Wat overblijft, past echt niet, en daar kun je dan een oplossing voor kiezen.',
        },
        {
          lintOk: 'Een rapport dat niet past is in de praktijk een van de meest gevraagde aanpassingen; het is geen terechte reden.',
          q: 'Een nieuw softwarepakket past op vier punten niet bij hoe een metaalbedrijf werkt. Zelf iets laten bijbouwen is duur, ook later nog. Voor welk punt is dat het meest de moeite waard?',
          options: [
            'De planners maken de weekplanning liever in hun eigen Excel',
            'De controller rekent de kostprijs al jaren anders uit',
            'Een grote klant weigert dozen zonder zijn eigen etiket',
            'Het rapport heeft een kolom meer dan de planners willen',
          ],
          answer: 'Een grote klant weigert dozen zonder zijn eigen etiket',
          why: 'Zonder dat etiket verlies je de klant, dus daar kun je niet omheen. Hetzelfde geldt voor een wet. De andere drie zijn gewoontes: daar kan het bedrijf zelf in veranderen, en dat kost bijna niets.',
        },
        {
          kind: 'all',
          q: 'Een fabriek moet later digitaal kunnen bewijzen wie een order goedkeurde. Het nieuwe pakket doet dat anders dan de fabriek nu. Dat verschil heet een gat. Hoe kun je het oplossen? Kies alle juiste antwoorden.',
          options: [
            'De goedkeuring van een order op papier zetten en bewaren',
            'Zelf gaan werken zoals het pakket het doet',
            'Een instelling van het pakket gebruiken',
            'In het pakket zelf iets laten bijbouwen',
            'Een apart programmaatje naast het pakket laten bouwen',
          ],
          answers: [
            'Zelf gaan werken zoals het pakket het doet',
            'Een instelling van het pakket gebruiken',
            'In het pakket zelf iets laten bijbouwen',
            'Een apart programmaatje naast het pakket laten bouwen',
          ],
          why: 'Probeer ze in deze volgorde: eerst zelf anders werken, dan een instelling, dan iets ernaast en pas als laatste zelf bouwen in het pakket. Iedere stap kost meer geld en onderhoud. Papier lost niets op, want er is digitaal bewijs nodig.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf voert een kant-en-klaar softwarepakket in. In het project vallen vier begrippen. Wat betekenen ze?',
          pairs: [
            [
              'Configuratie',
              'Een instelling van het pakket aanpassen, zonder te bouwen',
            ],
            [
              'Maatwerk',
              'Eigen code laten bouwen, die je zelf moet onderhouden',
            ],
            [
              'Sandbox',
              'Een oefensysteem om het pakket uit te proberen',
            ],
            [
              'Design authority',
              'Een kleine groep die beslist of er iets gebouwd mag worden',
            ],
          ],
          why: 'Configuratie of maatwerk maakt jarenlang verschil in kosten: een instelling onderhoudt de leverancier, eigen code jij. Daarom probeer je het pakket eerst uit in een oefensysteem, en beslist een vaste groep of bouwen echt nodig is.',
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
          q: 'Een nieuw systeem moet er op 31 december zijn, want dan stopt de hulp bij het oude. Halverwege loopt het project vier weken achter. Wat kun je dan meestal het beste doen?',
          options: [
            'Overstappen in maart, en tot dan extra hulp voor het oude systeem kopen',
            'Meer adviseurs in het project zetten, zodat de datum toch gehaald wordt',
            'Vier weken korter testen, zodat het project de achterstand inhaalt',
            'De minst belangrijke onderdelen in een tweede versie later opleveren',
          ],
          answer: 'De minst belangrijke onderdelen in een tweede versie later opleveren',
          why: 'De datum staat vast, dus je levert minder op, en je begint bij wat het minst gemist wordt. Minder testen lijkt winst, maar dan vind je de fouten pas als iedereen ermee werkt. Nieuwe mensen moet je eerst inwerken, en dat kost juist tijd.',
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
          model: { id: 'pm.itproject.scopegov.reserve', after: 0 },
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
          q: 'De datum van een project staat vast, maar een team van 9 mensen valt drie weken uit, van vijf werkdagen. Voor 110 werkdagen aan minst belangrijke wensen mag vervallen. Hoeveel werkdagen aan andere wensen moeten er dan nog af?',
          options: [
            '0 werkdagen',
            '25 werkdagen',
            '135 werkdagen',
            '245 werkdagen',
          ],
          answer: '25 werkdagen',
          why: 'Je verliest 9 × 3 × 5 = 135 werkdagen. De minst belangrijke wensen vangen er 110 op, dus 135 − 110 = 25 moet uit de groep daarboven komen. Zo zie je meteen wat drie weken uitval kost, zonder de datum te schuiven.',
          hint: 'Reken eerst uit hoeveel werkdagen het team kwijt is.',
        },
        {
          q: 'Een project heeft een vaste einddatum en een vast budget. DSDM is een aanpak die daarvoor bedoeld is. Halverwege blijkt er te veel werk te zijn. Wat past DSDM aan?',
          options: [
            'De datum: het project loopt door tot het werk af is',
            'Het geld: er komen meer mensen bij om het werk af te maken',
            'De kwaliteit: het team test minder om tijd te winnen',
            'De wensen: minder belangrijke onderdelen vervallen of komen later',
          ],
          answer: 'De wensen: minder belangrijke onderdelen vervallen of komen later',
          why: 'Eén van de drie moet meegeven: tijd, geld of wat je oplevert. DSDM kiest vooraf voor het laatste. Daarom verdeel je de wensen al aan het begin in wat moet en wat mag vervallen. De kwaliteit gaat niet omlaag.',
        },
        {
          q: 'Een team houdt een tabel bij voor een nieuw systeem. Op elke rij staat een eis, met erachter waarom die nodig is en welke test hem controleert. Bij drie eisen is het vakje “test” leeg. Wat vertelt dat je?',
          options: [
            'Van die eisen zou niemand merken dat ze niet werken',
            'Die eisen zijn niet belangrijk en kunnen van de lijst',
            'De leverancier heeft die eisen nog niet gebouwd',
            'Die eisen zijn zo eenvoudig dat ze vanzelf goed gaan',
          ],
          answer: 'Van die eisen zou niemand merken dat ze niet werken',
          why: 'Zonder test merk je pas na de start dat iets niet werkt. Een leeg vakje bij “waarom” is ook een signaal: dan betaal je misschien voor iets wat niemand nodig heeft. Zo’n tabel heet een traceability-matrix.',
        },
        {
          kind: 'best',
          q: 'Drie weken voor de start van een nieuw systeem noemen gebruikers veel “kan later” opeens “moet nu”. De startdatum staat vast. Ze zeggen: “Van later komt nooit iets, dat zagen we de vorige keer.” Wat is de beste reactie?',
          options: [
            'De nieuwe eisen toelaten en het testen ervoor inkorten',
            'Een tweede versie vastleggen, met datum, geld en team',
            'Uitleggen waarom de lijst zo kort voor de start vaststaat',
            'Per nieuwe eis laten kiezen welke andere eis eruit gaat',
          ],
          answer: 'Een tweede versie vastleggen, met datum, geld en team',
          close: 'Per nieuwe eis laten kiezen welke andere eis eruit gaat',
          why: 'Ze zijn bang dat later nooit komt. Een echte tweede versie, met geld en mensen, neemt die angst weg. Ruilen is het beste als één eis bij de start echt niet gemist kan worden, maar bij veel eisen tegelijk wordt het een gevecht. Minder testen maakt de start onveilig.',
        },
        {
          kind: 'match',
          q: 'Een netbeheerder voert een nieuw systeem in om sneller te werken. In het projectplan staan vier begrippen. Welk voorbeeld hoort bij welk begrip?',
          pairs: [
            [
              'Het nieuwe systeem is in gebruik',
              'Output: wat het project aflevert',
            ],
            [
              'Een order is nu in drie dagen klaar in plaats van vijf',
              'Uitkomst: wat er daardoor in het werk verandert',
            ],
            [
              'Dat scheelt 80.000 euro per jaar',
              'Baten: wat die verandering aan geld oplevert',
            ],
            [
              'Een extra rapport, dat desnoods niet doorgaat',
              'Scopereserve: wensen die mogen vervallen als het tegenzit',
            ],
          ],
          why: 'Een systeem dat draait, is nog geen winst: die komt pas als het werk sneller gaat, en het geld volgt daar weer op. Meet dus niet alleen of je op tijd startte. De scopereserve geeft je ruimte als het project tegenzit.',
        },
        {
          kind: 'all',
          q: 'Een project loopt vier weken achter. Het volgt DSDM, een aanpak waarbij datum en budget vaststaan en de wensen meegeven. Die zijn verdeeld in wat moet (Must), wat eigenlijk moet (Should) en wat leuk is (Could). Wat past hierbij? Kies alle juiste antwoorden.',
          options: [
            'Eerst laten vervallen wat leuk is',
            'Is dat te weinig, ook iets schrappen wat eigenlijk moet',
            'De start van het systeem een maand opschuiven',
            'Meer budget vragen om extra mensen in te zetten',
            'Een tweede versie afspreken voor wat nu afvalt',
          ],
          answers: [
            'Eerst laten vervallen wat leuk is',
            'Is dat te weinig, ook iets schrappen wat eigenlijk moet',
            'Een tweede versie afspreken voor wat nu afvalt',
          ],
          why: 'Je begint bij wat het minst gemist wordt. Is dat niet genoeg, dan volgt de laag erboven. Een tweede versie zorgt dat mensen dat kunnen accepteren. Schuif je de datum of het budget, dan laat je juist los wat vaststond.',
        },
        {
          q: 'De wet verplicht een netbeheerder om elk kwartaal een rapport te sturen. Het nieuwe systeem moet dat maken. Het project loopt achter en er moeten wensen af. Wat doe je met het rapport?',
          options: [
            'Het blijft erin, ook als je daarvoor andere wensen schrapt',
            'Het valt als eerste af, want niemand in het bedrijf leest het',
            'Het komt later, want de eerste maanden kan het wel zonder',
            'Het komt in een tweede versie, samen met de andere wensen',
          ],
          answer: 'Het blijft erin, ook als je daarvoor andere wensen schrapt',
          why: 'Zonder dat rapport overtreedt het bedrijf de wet, en dat haal je niet in met een latere versie. Zoek dus wensen die je echt kunt missen. Een verplichting hoort nooit in de groep die mag vervallen.',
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
          q: 'Een bedrijf huurt een nieuw softwarepakket voor 137.000 euro per jaar. Een adviesbureau richt het nog in: gegevens overzetten, koppelen, testen en mensen trainen. Dat duurt maanden. Een directeur verwacht dat dat een paar duizend euro kost. Wat zeg jij?',
          options: [
            '“Reken op een paar keer de huur van een jaar.”',
            '“Dat klopt, want de software zelf is al af.”',
            '“Het kost niets extra, dat zit in de huur.”',
            '“Reken op ongeveer een maand huur.”',
          ],
          answer: '“Reken op een paar keer de huur van een jaar.”',
          why: 'Bij het inrichten zijn mensen maanden bezig, van het bureau en van je eigen bedrijf. Een bureau dat daar 350.000 euro voor vraagt, zit al op ruim tweeënhalf keer de jaarhuur. Vraag dus twee offertes voordat je kiest: voor de huur en voor het inrichten.',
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
          q: 'Een bedrijf huurt software voor 40 gebruikers: 100 euro per gebruiker per maand. Een adviesbureau richt het systeem in voor eenmalig 130.000 euro. Wat betaalt het bedrijf in het eerste jaar in totaal?',
          options: [
            '€ 48.000',
            '€ 134.000',
            '€ 178.000',
            '€ 1.608.000',
          ],
          answer: '€ 178.000',
          why: 'De huur is 40 × 100 × 12 = 48.000 euro per jaar. Met het inrichten erbij is dat 178.000 euro. Vanaf het tweede jaar betaal je alleen de huur. Kijk je alleen naar de huur, dan schrik je dus van het eerste jaar.',
          hint: 'Wat betaal je per maand, en wat één keer?',
        },
        {
          q: 'Een bedrijf heeft een softwarepakket gekocht bij een grote leverancier. Het huurt ook een tweede bedrijf in: de implementatiepartner. Wat doet dat tweede bedrijf vooral?',
          hint: 'Het pakket is af, maar kent jouw bedrijf nog niet. Wat moet er dan gebeuren?',
          options: [
            'Nieuwe versies van het pakket maken en uitbrengen',
            'Uitzoeken welk pakket het best bij het bedrijf past',
            'De computers beheren waar het pakket op draait',
            'Het pakket instellen, en de mensen ermee leren werken',
          ],
          answer: 'Het pakket instellen, en de mensen ermee leren werken',
          why: 'Het pakket kent je producten, klanten en andere systemen nog niet. De partner regelt dat, samen met jouw mensen. Nieuwe versies maakt de leverancier, en de keuze is hier al gemaakt. Het zijn vaak twee contracten, dus leg vast wie wat doet, anders wijzen ze naar elkaar.',
        },
        {
          q: 'Een bedrijf kocht vroeger software: één groot bedrag, en dan jaren gebruiken op eigen computers. Nu wil het software huren via internet (SaaS). Wat verandert er aan de kosten?',
          options: [
            'Van een bedrag per jaar naar een groot bedrag vooraf',
            'Er verandert niets, want de software blijft dezelfde',
            'Van een groot bedrag vooraf naar een bedrag per jaar',
            'Het bedrijf betaalt voortaan pas als het de software gebruikt',
          ],
          answer: 'Van een groot bedrag vooraf naar een bedrag per jaar',
          why: 'Bij kopen ben je vooraf veel kwijt, en daarna alleen onderhoud. Bij huren begint het klein, maar het stopt nooit. Reken daarom over vijf jaar, anders lijkt huren altijd goedkoper. Boekhouders noemen dit van capex naar opex.',
        },
        {
          q: 'Een fabriek huurt software die via internet werkt. Die vertelt de machines welke order ze moeten maken. Toch zet de leverancier ook een computer in de fabriek zelf. Waarom?',
          options: [
            'Omdat een machine geen software via internet mag gebruiken',
            'Zodat de lijn door kan draaien als het internet uitvalt',
            'Omdat software op een eigen computer goedkoper is',
            'Zodat operators bij de machines geen beeldscherm nodig hebben',
          ],
          answer: 'Zodat de lijn door kan draaien als het internet uitvalt',
          why: 'Zonder die computer staat de lijn stil zodra het internet hapert. Nu bewaart hij de orders en de meldingen, en stuurt hij die later door. Vraag wel hoelang hij zo zelfstandig door kan: een uur is iets anders dan een dag.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf heeft een nieuw systeem nodig en kan kiezen uit drie manieren. Welke omschrijving hoort bij welke manier?',
          pairs: [
            [
              'Precies wat je wilt, maar je moet het zelf onderhouden',
              'Zelf laten bouwen',
            ],
            [
              'Een bestaand pakket, op computers die je zelf beheert',
              'Kopen (on-premises)',
            ],
            [
              'Een bestaand pakket via internet; de leverancier beheert het',
              'Huren (SaaS)',
            ],
          ],
          why: 'Bij zelf laten bouwen bepaal je het meest, maar moet je ook het meest onderhouden. Bij huren regelt de leverancier bijna alles, maar bepaalt hij ook wanneer er iets verandert. De meeste bedrijven kopen of huren wat al bestaat.',
        },
        {
          kind: 'all',
          q: 'Een fabriek wil de software die haar machines aanstuurt gaan huren via internet (SaaS). Waar moet ze bij huren op letten? Kies alle juiste antwoorden.',
          options: [
            'De fabriek betaalt vooraf één groot bedrag voor het hele pakket',
            'De leverancier kiest wanneer er een nieuwe versie komt',
            'De machines moeten doordraaien als het internet uitvalt',
            'De fabriek moet zelf de computers voor het pakket beheren',
            'De gegevens staan bij de leverancier, dus regel hoe je ze terugkrijgt',
          ],
          answers: [
            'De leverancier kiest wanneer er een nieuwe versie komt',
            'De machines moeten doordraaien als het internet uitvalt',
            'De gegevens staan bij de leverancier, dus regel hoe je ze terugkrijgt',
          ],
          why: 'Je geeft het beheer uit handen. Daardoor bepaalt een ander wanneer er iets verandert en waar je gegevens staan, en heb je internet nodig. Een groot bedrag vooraf en eigen computers horen juist bij kopen.',
        },
        {
          q: 'Een bedrijf voert een nieuw pakket in, met een leverancier en een adviesbureau. Twee weken na de start zegt het bureau: “Mensen trainen? Dat doen wij niet.” De leverancier zegt hetzelfde. Hoe had het bedrijf dit kunnen voorkomen?',
          options: [
            'Door een bureau te kiezen dat dit pakket al vaker invoerde',
            'Door één partij te kiezen die software en advies levert',
            'Door vooraf samen per taak vast te leggen wie die doet',
            'Door de mensen al voor de start een training te geven',
          ],
          answer: 'Door vooraf samen per taak vast te leggen wie die doet',
          why: 'Ieder dacht dat een ander het deed. Met een tabel met een rij per taak zie je een leeg vakje voordat er getekend is. Een training voor de start is goed, maar ook die moet iemand op zich nemen, en het volgende gat zie je zo niet. Dat geldt ook met een ervaren bureau of één partij.',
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
          q: 'Een team gaf twee leveranciers cijfers van 1 tot 5, op prijs, kwaliteit en service. De ene komt uit op 3,55 en de andere op 3,65. Wat doe je met dat verschil?',
          options: [
            'De leverancier met 3,65 kiezen, want die is duidelijk beter',
            'De cijfers helemaal opnieuw geven, want er klopt iets niet',
            'Een andere leverancier zoeken, want 3,65 van 5 is te laag',
            'Verder kijken, want zo’n klein verschil zegt bijna niets',
          ],
          answer: 'Verder kijken, want zo’n klein verschil zegt bijna niets',
          why: 'Een cijfer van 1 tot 5 is een mening. Had één collega een 4 gegeven in plaats van een 3, dan stond de volgorde andersom. Kijk dus waar de twee echt verschillen, of vraag bij hun klanten na.',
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
          model: { id: 'pm.itproject.selection.matrix', after: 0 },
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
          model: { id: 'pm.itproject.selection.demo', after: 0 },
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
          q: 'Een team geeft leveranciers cijfers. Hoe goed de software past telt voor 50%, de prijs voor 30% en het adviesbureau voor 20%. Een leverancier krijgt een 5, een 2 en een 2. Wat is zijn eindcijfer?',
          options: [
            '2,6',
            '3,0',
            '3,5',
            '9,0',
          ],
          answer: '3,5',
          why: '0,50 × 5 = 2,5; 0,30 × 2 = 0,6; 0,20 × 2 = 0,4. Samen 3,5. Het gewone gemiddelde is 3,0. Omdat de software zelf het zwaarst telt, trekt de 5 het cijfer omhoog. Kijk dus ook naar de losse cijfers.',
          hint: 'Een cijfer dat voor 50% telt, neem je voor de helft mee.',
        },
        {
          q: 'Drie leveranciers laten hun software zien. Bij de eerste keer koos ieder zijn eigen verhaal, en kon je ze niet vergelijken. Nu vraag je om een “scripted demo”. Wat verandert er?',
          hint: 'Wat moet er gelijk zijn om drie leveranciers eerlijk te vergelijken?',
          options: [
            'Ze laten dezelfde situaties zien, uit jouw eigen bedrijf',
            'Ze krijgen minder tijd en laten de mooiste onderdelen zien',
            'Ze laten hun eigen voorbeelden zien, op hun eigen kantoor',
            'Ze laten een adviesbureau de software aan je voorstellen',
          ],
          answer: 'Ze laten dezelfde situaties zien, uit jouw eigen bedrijf',
          why: 'In een eigen verhaal laat iedereen alleen zien wat goed gaat. Moeten ze alle drie dezelfde spoedorder verwerken, met jouw gegevens, dan zie je wie het kan en wie eromheen praat. Het kost je vooraf wel werk om de situaties te bedenken.',
        },
        {
          q: 'Een team gaat offertes vergelijken met cijfers. Vooraf spreekt het af hoe zwaar prijs, kwaliteit en service tellen. Waarom doet het dat voordat de offertes opengaan?',
          options: [
            'Omdat de wet voorschrijft hoe zwaar de prijs moet tellen',
            'Zodat niemand de uitkomst kan sturen naar zijn favoriet',
            'Omdat leveranciers daarmee hun prijs moeten berekenen',
            'Zodat het cijfers geven straks minder tijd kost',
          ],
          answer: 'Zodat niemand de uitkomst kan sturen naar zijn favoriet',
          why: 'Wie de cijfers al kent, kan net zo lang aan de percentages draaien tot zijn favoriet wint, soms zonder dat hij het merkt. Staan ze vooraf vast, dan volgt de uitkomst uit wat het team belangrijk vond.',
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
          why: 'Iemand die terugkijkt, vertelt over de fouten en wat het echt kostte. Daar heb jij nog iets aan. Op “Zijn jullie tevreden?” volgt meestal een beleefd ja, zeker als de leverancier het bezoek heeft geregeld.',
        },
        {
          kind: 'order',
          q: 'Een bedrijf zoekt een leverancier voor een nieuw systeem. Een volledig voorstel laten maken kost veel tijd, voor beide kanten. Zet de stappen in de juiste volgorde.',
          items: [
            'Een lange lijst met mogelijke leveranciers maken',
            'Ze korte vragen sturen om te zien wie er past',
            'De beste drie of vier overhouden',
            'Die een volledig voorstel met een prijs laten maken',
          ],
          why: 'Je begint met iets wat weinig kost: namen zoeken en korte vragen stellen (een RFI). Daarmee vallen de meeste af. Pas van de paar die overblijven vraag je een volledig voorstel met prijs (een RFP). Andersom lees je twintig dikke voorstellen voor niets.',
        },
        {
          kind: 'all',
          q: 'Een fabriek kiest een leverancier met een tabel vol cijfers. Soms is zo’n tabel alleen voor de vorm: de uitkomst stond eigenlijk al vast. Waaraan merk je dat? Kies alle juiste antwoorden.',
          options: [
            'Het team spreekt vooraf af hoe zwaar ieder punt telt',
            'De IT-directeur heeft al een favoriet voordat er cijfers zijn',
            'De leveranciers laten dezelfde situaties zien met dezelfde gegevens',
            'Iemand verandert na de cijfers nog hoe zwaar een punt telt',
            'De gebruikers geven hun cijfers tijdens de presentatie',
          ],
          answers: [
            'De IT-directeur heeft al een favoriet voordat er cijfers zijn',
            'Iemand verandert na de cijfers nog hoe zwaar een punt telt',
          ],
          why: 'De tabel moet het besluit maken, niet goedpraten. Stond de winnaar al vast of schuift iemand achteraf met de percentages, dan zijn de cijfers versiering. Vooraf afspreken en iedereen dezelfde opdracht geven maakt de keuze juist eerlijk.',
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
          q: 'Een bedrijf vergelijkt leveranciers van een nieuw systeem op de prijs van de software. Welke grote kostenpost wordt dan het vaakst vergeten?',
          options: [
            'De btw op de software en op de rekeningen van het adviesbureau',
            'De uren van je eigen mensen, en wie hun werk intussen doet',
            'De kosten die de leverancier maakt om de opdracht te winnen',
            'De kosten van het printen en tekenen van de contracten',
          ],
          answer: 'De uren van je eigen mensen, en wie hun werk intussen doet',
          why: 'Ervaren mensen denken maandenlang mee, testen en geven training. Intussen moet iemand hun gewone werk doen, en dat kost geld. Geen leverancier zet dat in zijn offerte, dus moet je er zelf aan denken.',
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
          model: { id: 'pm.itproject.tco.hours', after: 0 },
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
          q: 'Vier ervaren medewerkers werken tien maanden mee aan een project, ieder voor een kwart van hun tijd. Voor hun gewone werk huur je vervanging in. Een voltijds vervanger kost 5.000 euro per maand. Wat kost de vervanging in totaal?',
          options: [
            '€ 12.500',
            '€ 50.000',
            '€ 60.000',
            '€ 200.000',
          ],
          answer: '€ 50.000',
          why: 'Vier keer een kwart is samen één voltijdbaan. Tien maanden × 5.000 euro = 50.000 euro. Dit bedrag staat in geen enkele offerte, dus zet het zelf in je begroting. Het heet backfill.',
          hint: 'Hoeveel voltijders zijn vier keer een kwart samen?',
        },
        {
          q: 'Een directeur vergelijkt twee softwarepakketten. Hij kijkt alleen naar de prijs per jaar van de software zelf. Wat kun je hem beter laten vergelijken?',
          options: [
            'Wat een adviesbureau vraagt om de software in te richten',
            'Wat het pakket kost per gebruiker per maand',
            'Wat de leverancier vraagt voor hulp en onderhoud',
            'Wat het pakket in totaal kost over een jaar of vijf',
          ],
          answer: 'Wat het pakket in totaal kost over een jaar of vijf',
          why: 'Een goedkoop pakket kan duur worden door inrichten, trainen, koppelen en later weer vertrekken. Tel daarom alles op over een jaar of vijf, ook de uren van je eigen mensen. Dat totaal heet de TCO, total cost of ownership.',
        },
        {
          q: 'Een bedrijf huurt software voor vijf jaar. In de offerte staat dat de prijs ieder jaar omhoog mag, maar niet hoeveel hooguit. Waarom is dat een risico?',
          options: [
            'Kleine verhogingen tellen op tot een groot bedrag',
            'De leverancier mag dan delen van de software weghalen',
            'Een verhoging per jaar is in Nederland verboden',
            'Het aantal gebruikers in de offerte telt dan niet meer',
          ],
          answer: 'Kleine verhogingen tellen op tot een groot bedrag',
          why: 'De verhoging van dit jaar komt boven op die van vorig jaar. Bij 4% per jaar kost software van 120.000 euro over vijf jaar al zo’n 50.000 euro extra. Overstappen is dan duur, dus spreek vooraf een grens af.',
        },
        {
          q: 'Een planner werkt een halfjaar lang twee dagen per week mee aan een project voor een nieuw systeem. Een collega zegt: “Dat kost niets, ze staat toch al op de loonlijst.” Wanneer reken je haar uren toch mee?',
          options: [
            'Pas als het project over zijn budget heen gaat',
            'Pas als ze meer verdient dan de andere planners',
            'Als haar gewone werk blijft liggen of iemand haar vervangt',
            'Niet, want haar salaris betaal je ook zonder het project',
          ],
          answer: 'Als haar gewone werk blijft liggen of iemand haar vervangt',
          why: 'Haar eigen planning moet ook gemaakt worden. Huur je iemand in, dan betaal je. Blijft het liggen, dan betaal je op een andere manier. Had ze echt tijd over, dan kosten haar uren niets extra, maar dat komt bij ervaren mensen weinig voor.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf krijgt van een adviesbureau een offerte voor het inrichten van een nieuw pakket. Zo’n bureau rekent daarin meestal alleen de uren aan het pakket zelf. Welke kosten vallen daarom vaak tegen? Kies alle juiste antwoorden.',
          options: [
            'De uren van het bureau om het ontwerp te maken',
            'Het verbinden van het pakket met je andere systemen',
            'De uren van het bureau om het pakket in te stellen',
            'De reiskosten van de adviseurs',
            'De extra versies van het pakket om in te testen',
          ],
          answers: [
            'Het verbinden van het pakket met je andere systemen',
            'De reiskosten van de adviseurs',
            'De extra versies van het pakket om in te testen',
          ],
          why: 'Het bureau rekent voor zijn eigen werk: ontwerpen en instellen. Wat daaromheen gebeurt, komt later als losse rekening. Vraag dus altijd om een lijst met wat er niet in zit, en tel dat op voordat je twee bureaus vergelijkt.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf rekent uit wat een nieuw systeem over vijf jaar gaat kosten. In het rekenblad staan vier posten. Wat betekenen ze?',
          pairs: [
            [
              'Backfill',
              'Vervanging voor mensen die aan het project meewerken',
            ],
            [
              'Prijsindexatie',
              'De prijs van het abonnement stijgt ieder jaar',
            ],
            [
              'Exitkosten',
              'Wat het kost om later weer van het systeem af te gaan',
            ],
            [
              'Bandbreedte',
              'Een laagste en een hoogste schatting in plaats van één getal',
            ],
          ],
          why: 'Vervanging, prijsstijging en vertrekken worden vaak vergeten, omdat ze niet in de offerte van de software staan. Een bandbreedte maakt je som eerlijk: aan het begin weet je nog weinig, dus één getal lijkt zekerder dan het is.',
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
          q: 'Een adviesbureau gaat een nieuw systeem inrichten. Het wil 40% van het geld bij het tekenen, 40% als het ontwerp er is en 20% bij de start. Wat is voor jou als klant het grootste risico?',
          options: [
            'Het bureau kan misschien niet op tijd met het werk beginnen',
            'De prijs kan nog omhoog, want er is nog geen ontwerp',
            'Het bureau heeft bij de start geen reden meer om te helpen',
            'Je hebt het meeste al betaald voordat je weet of het werkt',
          ],
          answer: 'Je hebt het meeste al betaald voordat je weet of het werkt',
          why: 'Een ontwerp is papier. Of het systeem werkt, weet je pas na het testen, en dan heb je al 80% betaald. Gaat het daar mis, dan heb je weinig over om mee te dreigen. Betaal daarom meer zodra iets echt werkt.',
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
          q: 'Een klein adviesbureau ontwerpt je nieuwe systeem. Het contract zegt: 30% betalen op 1 juni, want dan is het ontwerp klaar. Bij een andere klant leverde het bureau op tijd een half ontwerp in. Wat maak je van die afspraak?',
          options: [
            'De helft op 1 juni betalen, en de rest een maand later',
            'De 30% betalen als jij het ontwerp hebt goedgekeurd',
            'De 30% betalen als het ontwerp bij jou is ingeleverd',
            'De 30% betalen als het systeem straks in gebruik is',
          ],
          answer: 'De 30% betalen als jij het ontwerp hebt goedgekeurd',
          why: 'Een datum of een inlevering zegt niets over de kwaliteit. Met jouw akkoord als voorwaarde heeft het bureau er zelf belang bij om het goed af te maken. Wachten tot het systeem draait geeft jou zekerheid, maar dan werkt een klein bureau maanden zonder geld. Bewaar daarvoor een laatste deel.',
        },
        {
          q: 'Een bedrijf laat een systeem bouwen voor één vast bedrag. Dat geeft zekerheid. Wat is het grootste nadeel van zo’n afspraak?',
          options: [
            'Over een nieuwe wens moet je opnieuw onderhandelen',
            'Je betaalt zelf bij als het werk langer duurt dan gepland',
            'De bouwer mag zonder reden met het werk stoppen',
            'Je mag zo’n afspraak voor software niet maken',
          ],
          answer: 'Over een nieuwe wens moet je opnieuw onderhandelen',
          why: 'De bouwer betaalt zelf als het langer duurt, dus hij doet precies wat er staat en niets meer. Bedenk je halverwege iets anders, dan volgt er een nieuwe prijs en een gesprek. Bij betalen per uur ligt dat risico juist bij jou.',
        },
        {
          q: 'Een bedrijf gaat planningssoftware huren. Stapt het na drie jaar over, dan mag de planning geen week stilliggen. De verkoper zegt: “De gegevens blijven van jullie, dat staat in het contract.” Wat moet er in elk geval nog bij?',
          options: [
            'Met welke termijn en welke boete het kan opzeggen',
            'In welk land en hoe beveiligd ze worden bewaard',
            'Binnen hoeveel dagen en in welke vorm het ze krijgt',
            'Hoeveel jaar en op welke plek ze bewaard blijven',
          ],
          answer: 'Binnen hoeveel dagen en in welke vorm het ze krijgt',
          why: 'Eigenaar zijn betekent nog niet dat je ze hebt. Zonder deze afspraak krijg je ze misschien na maanden, in een vorm die het nieuwe systeem niet kan lezen. Makkelijk opzeggen is ook nodig, maar dan sta je zonder gegevens buiten. Dit heet een exitclausule; leg ook de prijs vast.',
        },
        {
          q: 'Een bedrijf huurt drie pakketten via internet. In welk geval eist de privacywet (AVG) een extra contract met de leverancier, een verwerkersovereenkomst?',
          options: [
            'Voor een pakket waarvoor het contract langer dan een jaar loopt',
            'Voor een pakket waarin namen en verzuim van medewerkers staan',
            'Voor een pakket van een leverancier buiten Europa',
            'Voor een pakket waarin het bedrijf zijn tekeningen bewaart',
          ],
          answer: 'Voor een pakket waarin namen en verzuim van medewerkers staan',
          why: 'Namen en verzuim gaan over mensen, en de leverancier bewaart die voor jou. In zo’n contract staat wat hij ermee mag, hoe hij ze beveiligt en wat er gebeurt als ze uitlekken. Waar de computers staan of hoe groot je bent, maakt niet uit.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf gaat software huren en betaalt per gebruiker. Het onderhandelt nog over het contract. Welke afspraken beschermen het bedrijf tegen kosten die later tegenvallen? Kies alle juiste antwoorden.',
          options: [
            'De prijs mag ieder jaar hooguit een afgesproken percentage stijgen',
            'Het aantal gebruikers mag na de start niet meer omlaag',
            'Het aantal gebruikers mag ook omlaag, en dan daalt de prijs',
            'Er staat in welke testversies bij de prijs horen',
            'De leverancier mag de prijs jaarlijks zelf bepalen',
          ],
          answers: [
            'De prijs mag ieder jaar hooguit een afgesproken percentage stijgen',
            'Het aantal gebruikers mag ook omlaag, en dan daalt de prijs',
            'Er staat in welke testversies bij de prijs horen',
          ],
          why: 'Vertrekken er mensen, dan wil je minder betalen. Stijgt de prijs, dan wil je weten hoever. En moet je straks los bijbetalen om te kunnen testen, dan is dat een verrassing. Vraag het nu, want na het tekenen heb je minder te zeggen.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf laat een systeem bouwen en maakt afspraken met de bouwer. In het contract staan vier termen. Wat betekenen ze?',
          pairs: [
            [
              'Vaste prijs',
              'Eén bedrag voor alles; duurt het langer, dan betaalt de bouwer dat',
            ],
            [
              'Nacalculatie',
              'Je betaalt de uren die er gewerkt zijn, dus let zelf goed op',
            ],
            [
              'Mijlpaalbetaling',
              'Je betaalt een deel zodra je een resultaat hebt goedgekeurd',
            ],
            [
              'Exitclausule',
              'Hoe je je gegevens terugkrijgt als het contract stopt',
            ],
          ],
          why: 'Bij een vaste prijs betaalt de bouwer als het tegenzit, bij nacalculatie jij. Een mijlpaalbetaling houdt de bouwer scherp, want er is pas geld als iets goedgekeurd is. De exitclausule heb je nodig op de dag dat je uit elkaar gaat.',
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
          q: 'Een groep met drie zuivelfabrieken krijgt een nieuw systeem dat de productie aanstuurt. Ze begint in één fabriek, en de andere volgen later. Wat is het grootste voordeel?',
          options: [
            'Een fout raakt minder productie, en de andere twee leren ervan',
            'Het is goedkoper dan de drie fabrieken tegelijk laten beginnen',
            'De leverancier geeft korting aan de fabriek die begint',
            'Het oude systeem kan in de drie fabrieken eerder uit',
          ],
          answer: 'Een fout raakt minder productie, en de andere twee leren ervan',
          why: 'Gaat het mis, dan staan er twee fabrieken gewoon te draaien. En wat in de eerste fout ging, los je op voordat de rest begint. Goedkoper is het niet: het project duurt langer en je hebt een tijd twee systemen.',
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
          model: { id: 'pm.itproject.rollout.timing', after: 0 },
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
          q: 'In een groothandel gaat elke order binnen een uur langs verkoop, voorraad en inkoop. Er komt een nieuw systeem. Laat je de drie afdelingen tegelijk overstappen of na elkaar? Welke redenering klopt?',
          options: [
            'Na elkaar, want dan kan een afdeling rustig haar fouten oplossen',
            'Na elkaar, want inkoop merkt niets zolang verkoop eerst gaat',
            'Tegelijk, want één weekend is de veiligste manier om over te stappen',
            'Tegelijk, want anders springt een order heen en weer tussen twee systemen',
          ],
          answer: 'Tegelijk, want anders springt een order heen en weer tussen twee systemen',
          why: 'Stapt alleen verkoop over, dan moet iedere order van het nieuwe systeem naar het oude en weer terug. Dat moet iemand bouwen of overtikken. Tegelijk overstappen (big bang) voorkomt dat, maar er staat die dag wel meer op het spel, dus oefen het goed.',
          hint: 'Waar loopt een order langs als één afdeling al over is?',
        },
        {
          q: 'Een fabriek bouwt en test maandenlang aan een nieuw systeem, terwijl ze met het oude werkt. Op 1 maart is de go-live. Wat gebeurt er die dag?',
          hint: 'Wat telt er vanaf dat moment echt?',
          options: [
            'De leverancier levert de software en de licenties',
            'De gebruikers beginnen met testen in het nieuwe systeem',
            'Het contract met de leverancier wordt getekend',
            'Het echte werk gaat vanaf nu via het nieuwe systeem',
          ],
          answer: 'Het echte werk gaat vanaf nu via het nieuwe systeem',
          why: 'Vanaf dan telt wat er in het nieuwe systeem staat: orders, voorraad, facturen. Een fout is geen oefening meer. Daarom staan er die dag extra mensen klaar om te helpen. Het oude systeem blijft nog wel even te lezen.',
        },
        {
          q: 'Een bedrijf met vijf vestigingen voert een nieuw systeem in, vestiging voor vestiging. Zo leert het van de eerste. Wat is het grootste nadeel van die aanpak?',
          options: [
            'Er gaat op één dag in het hele bedrijf iets mis',
            'Het duurt langer, en intussen moet je oud en nieuw verbinden',
            'De laatste vestigingen krijgen geen training meer',
            'De leverancier rekent per vestiging een nieuwe licentie',
          ],
          answer: 'Het duurt langer, en intussen moet je oud en nieuw verbinden',
          why: 'Een maandlang of langer werkt de ene vestiging in het nieuwe systeem en de andere in het oude. Voorraad en orders moeten daartussen heen en weer. Dat bouwen en bijhouden is de prijs die je betaalt voor minder risico.',
        },
        {
          q: 'Chocolademaker Hershey ging in 1999 over op nieuwe systemen, net toen de bestellingen voor Halloween binnenkwamen. Er ging veel mis en het bedrijf kon orders ter waarde van ongeveer 100 miljoen dollar niet leveren. Wat leer je hiervan?',
          options: [
            'Stap over op een maandagochtend, dan is iedereen er',
            'Stap over in één keer, dan is de pijn het kortst',
            'Stap niet over in de tijd dat je het het drukst hebt',
            'Stap niet over met orders en voorraad in één systeem',
          ],
          answer: 'Stap niet over in de tijd dat je het het drukst hebt',
          why: 'Bij een nieuw systeem gaat het werk de eerste weken trager, ook als alles goed getest is. In een rustige maand vang je dat op. In je drukste weken niet, en juist dan kost elke gemiste order het meest.',
        },
        {
          kind: 'match',
          q: 'Een fabriek voert twee systemen in met software van SAP. Het projectplan gebruikt vier namen: twee voor de systemen, twee voor fases. Wat betekenen ze?',
          pairs: [
            [
              'Orders, inkoop, voorraad en kosten van het hele bedrijf',
              'ERP, een systeem',
            ],
            [
              'Welke order er nu op welke lijn draait',
              'MES, een systeem',
            ],
            [
              'Kijken of het pakket past bij hoe je werkt',
              'Explore, een fase',
            ],
            [
              'Het systeem instellen, bouwen en testen',
              'Realize, een fase',
            ],
          ],
          why: 'ERP gaat over het hele bedrijf en over geld, MES over wat er vandaag op de lijn gebeurt. Eerst kijk je waar het pakket past en waar niet, en pas dan bouw je. Andersom bouw je dingen die het pakket al had.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf met drie vestigingen wil in één weekend met alles overstappen op een nieuw systeem: een big bang. Wat hoort daarbij? Kies alle juiste antwoorden.',
          options: [
            'De drie vestigingen gaan op dezelfde dag over',
            'De eerste vestiging leert, en de andere gebruiken die lessen',
            'Je hoeft oud en nieuw niet tijdelijk te verbinden',
            'Het project duurt langer dan bij stap voor stap overgaan',
            'Gaat er iets mis, dan heeft het hele bedrijf daar last van',
          ],
          answers: [
            'De drie vestigingen gaan op dezelfde dag over',
            'Je hoeft oud en nieuw niet tijdelijk te verbinden',
            'Gaat er iets mis, dan heeft het hele bedrijf daar last van',
          ],
          why: 'Na dat weekend is het oude systeem weg, dus er hoeft niets tussen oud en nieuw te lopen. Daar staat tegenover dat een fout overal tegelijk toeslaat. Leren van een eerste vestiging kan dan niet meer, dus oefen het weekend vooraf.',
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
          q: 'Een bedrijf zet als proef 9.950 artikelen over naar een nieuw systeem. Het systeem weigert er 79, bijvoorbeeld omdat een gewicht ontbreekt. Wat doe je?',
          options: [
            'Het zo laten, want meer dan 99% is wel goed gegaan',
            'De 79 artikelen in het weekend van de start met de hand intypen',
            'Ze weglaten uit het nieuwe systeem en later kijken wie ze mist',
            'Per oorzaak laten herstellen door wie de gegevens beheert',
          ],
          answer: 'Per oorzaak laten herstellen door wie de gegevens beheert',
          why: 'Bij een geweigerd artikel kan voorraad liggen of een order lopen, en die klopt dan niet. Los de oorzaak op, dan verdwijnen er vaak tientallen tegelijk. Wie de gegevens beheert, weet wat er had moeten staan. Een proef is er om dat op tijd te merken.',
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
            'Voordat je data verhuist, ruim je op. Data opschonen betekent dubbelingen weghalen, artikelen die al jaren niemand gebruikt, verkeerde eenheden en lege velden. Rommel in het oude systeem wordt rommel in het nieuwe. Een migratie is een verhuisbus, geen wasmachine.\n\nOpschonen is werk voor de business, de mensen die eigenaar zijn van de data, zoals inkoop voor leveranciers en engineering voor stuklijsten. IT kan laten zien wat er mis is, maar kan niet weten welke van twee bijna gelijke artikelen het echte is.',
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
          q: 'Een bedrijf met vijf magazijnen zette als proef zijn voorraad over naar een nieuw systeem. Het totale aantal en de totale waarde kloppen met het oude. Wat controleer je nog?',
          options: [
            'Of het totaal bij een tweede keer overzetten weer klopt',
            'Of het aantal ook in ieder magazijn apart klopt',
            'Of de orders van jaren geleden ook over zijn',
            'Of het overzetten per magazijn snel genoeg gaat',
          ],
          answer: 'Of het aantal ook in ieder magazijn apart klopt',
          why: 'Staan er honderd stuks te veel in het ene magazijn en honderd te weinig in het andere, dan klopt het totaal gewoon. Maandag zoekt iemand dan voor een leeg vak. Kijk dus een niveau dieper dan het totaal.',
        },
        {
          q: 'Stamdata zijn de basisgegevens die lang hetzelfde blijven en door veel orders worden gebruikt. Welke hiervan hoort daarbij?',
          options: [
            'De lijst met onderdelen waaruit een product bestaat',
            'Een order van een klant voor de volgende week',
            'De voorraad op een pallet in het magazijn',
            'Een factuur voor een order die vorige week is geleverd',
          ],
          answer: 'De lijst met onderdelen waaruit een product bestaat',
          why: 'De lijst met onderdelen van een product blijft jaren hetzelfde, en elke order leest eruit. Een order, een pallet of een factuur is er één keer en verandert steeds. Een fout in stamdata werkt dus door in alles wat erna komt.',
        },
        {
          lintOk: 'Opdrachtgevers verwachten vaak dat de partner de data opschoont; die kan niet weten welke artikelen kloppen.',
          q: 'Een bedrijf verhuist naar een nieuw systeem. In het oude staan “bout M8” en “bout M8 nieuw”. Een van de twee moet weg. Wie kan het best zeggen welke?',
          options: [
            'IT, want die ziet welke van de twee het laatst is gebruikt',
            'Het adviesbureau, want dat richt het nieuwe systeem in',
            'Engineering, want die zet de bouten in de ontwerpen',
            'De projectleider, want die bewaakt de planning',
          ],
          answer: 'Engineering, want die zet de bouten in de ontwerpen',
          why: 'Engineering weet welke bout echt in de producten zit. IT kan laten zien wat dubbel lijkt en wanneer het gebruikt is, en dat helpt, maar de laatst gebruikte kan ook de verkeerde zijn. Bij duizenden artikelen kost dit weken, dus begin op tijd.',
        },
        {
          q: 'Een bedrijf heeft zijn gegevens overgezet naar een nieuw systeem. Voordat iemand ermee werkt, volgt de afstemming (reconciliatie). Wat doet het bedrijf dan?',
          hint: 'Waardoor zou jij de nieuwe getallen vertrouwen?',
          options: [
            'De gegevens nog een keer overzetten, voor de zekerheid',
            'Tellingen in oud en nieuw vergelijken, en verschillen uitzoeken',
            'De geweigerde regels wissen, zodat de telling klopt',
            'De leverancier laten tekenen dat het overzetten is gelukt',
          ],
          answer: 'Tellingen in oud en nieuw vergelijken, en verschillen uitzoeken',
          why: 'Het systeem zegt ook “gelukt” als er honderd orders ontbreken. Pas als je oud en nieuw naast elkaar legt, zie je dat. De afdelingen tekenen zelf, want zij moeten maandag op die getallen vertrouwen.',
        },
        {
          kind: 'order',
          q: 'Een bedrijf zet de gegevens uit zijn oude systeem over naar een nieuw systeem, dat ze anders opslaat. Zet de stappen in de juiste volgorde.',
          items: [
            'De gegevens uit het oude systeem halen',
            'De gegevens aanpassen aan het nieuwe systeem',
            'De gegevens in het nieuwe systeem zetten',
          ],
          why: 'Je kunt pas iets aanpassen als je het eruit hebt gehaald. En je moet het aanpassen vóór het erin gaat, want het nieuwe systeem weigert wat niet in zijn vakjes past. Daarom vind je de meeste fouten in de middelste stap.',
        },
        {
          kind: 'all',
          q: 'Een maker van metalen onderdelen gaat naar een nieuw systeem. Hij neemt alleen mee wat hij nodig heeft om maandag verder te werken. Wat hoort daarbij? Kies alle juiste antwoorden.',
          options: [
            'De orders van jaren geleden',
            'De artikelen die nog in gebruik zijn',
            'De onderdelenlijsten en de bewerkingen per product',
            'De artikelen die al jaren niemand gebruikt',
            'De orders die nog niet geleverd zijn',
          ],
          answers: [
            'De artikelen die nog in gebruik zijn',
            'De onderdelenlijsten en de bewerkingen per product',
            'De orders die nog niet geleverd zijn',
          ],
          why: 'Alles wat je meeneemt, moet je opschonen en controleren. Oude orders en vergeten artikelen kosten dus werk, terwijl niemand ze maandag mist. Bewaar ze in een archief, dan kun je ze nog opzoeken.',
        },
        {
          q: 'Een bedrijf stapt over een paar weken over op een nieuw systeem. Nu pas beginnen de afdelingen met het verbeteren van fouten in hun oude gegevens. Wat gebeurt er meestal?',
          options: [
            'De leverancier verbetert de fouten tijdens het overzetten',
            'De fouten gaan mee naar het nieuwe systeem en blijven daar staan',
            'Het nieuwe systeem herstelt de fouten zelf bij het inlezen',
            'De afdelingen krijgen het in de laatste week rustig af',
          ],
          answer: 'De fouten gaan mee naar het nieuwe systeem en blijven daar staan',
          why: 'Duizenden regels nalopen kost weken. De datum staat vast, dus de fouten gaan mee, met de belofte dat iemand het later oplost. Dan is iedereen druk met het nieuwe systeem en blijft het liggen. Begin dus maanden eerder.',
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
          q: 'Een bedrijf stapt in een weekend over op een nieuw systeem. Teruggaan naar het oude kost 10 uur. Maandag om 06:00 begint de eerste ploeg. Waarom spreekt het vooraf een tijdstip af waarna teruggaan niet meer kan?',
          options: [
            'Later beginnen betekent maandag te laat klaar zijn',
            'De leverancier rekent na dat tijdstip een hoger tarief',
            'De wet schrijft voor een overstap zo’n tijdstip voor',
            'De mensen van het project gaan op dat tijdstip naar huis',
          ],
          answer: 'Later beginnen betekent maandag te laat klaar zijn',
          why: 'Besluit je zondag om 23:00 terug te gaan, dan staat de ploeg maandag voor een systeem dat nog niet werkt. In de nacht en onder druk stel je zo’n besluit graag uit. Een tijd die vooraf op papier staat, voorkomt dat.',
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
          model: { id: 'pm.itproject.cutover.clock', after: 0 },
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
          q: 'Een fabriek zou zaterdag overstappen op een nieuw systeem, maar het gaat niet door. Die ochtend schreven de lijnen hun productie op papier. Het plan zegt hoe het oude systeem weer aangaat. Wat moet er nog meer in staan?',
          options: [
            'Wie de papieren in het nieuwe systeem invoert, en wanneer',
            'Wie het oude systeem dichthoudt tot er een nieuwe datum is',
            'Wie de papieren in het oude systeem invoert, en wanneer',
            'Wie de voorraad telt voor het nieuwe systeem, en wanneer',
          ],
          answer: 'Wie de papieren in het oude systeem invoert, en wanneer',
          why: 'Maandag werkt iedereen weer in het oude systeem. Staat de productie van zaterdag er niet in, dan klopt de voorraad niet en zoekt iemand naar spullen die er wel zijn. In het nieuwe systeem heeft niemand er nu iets aan.',
        },
        {
          q: 'Een bedrijf stapt dit weekend over op een nieuw systeem. In het plan staat: “Vrijdag 18:00: freeze”. Freeze is Engels voor bevriezen. Wat betekent dat voor het magazijn?',
          hint: 'Wat moet stilstaan om goed te kunnen tellen?',
          options: [
            'Het nieuwe systeem gaat nog een keer uit om te testen',
            'Het adviesbureau stopt met werken tot maandagochtend',
            'Het mag niets meer boeken in het oude systeem',
            'Het kan ook niets meer opzoeken in het oude systeem',
          ],
          answer: 'Het mag niets meer boeken in het oude systeem',
          why: 'Je telt wat er in het oude systeem staat en zet dat over. Boekt iemand intussen nog een pallet, dan klopt de telling niet meer. Wordt er toch gewerkt, dan gaat dat even op papier. Lezen in het oude systeem kan nog wel.',
        },
        {
          q: 'Een bedrijf stapt dit weekend over op een nieuw systeem. Zaterdag om 12:00 valt het besluit: gaan we door of niet? Het adviesbureau en de leverancier zeggen allebei: doorgaan. Wie beslist?',
          options: [
            'Het adviesbureau, want dat kent het nieuwe systeem het best',
            'Eén persoon van het bedrijf zelf, die vooraf is aangewezen',
            'De leverancier, want die heeft de software gemaakt',
            'De gebruikers van het systeem samen, door erover te stemmen',
          ],
          answer: 'Eén persoon van het bedrijf zelf, die vooraf is aangewezen',
          why: 'Gaat het maandag mis, dan heeft het bedrijf de schade, niet het bureau. En het bureau wil graag door, want dan is zijn werk klaar. Het geeft dus advies. Eén naam vooraf voorkomt dat er zaterdag nog over gestemd moet worden.',
        },
        {
          q: 'Een bedrijf stapt in een weekend over op een nieuw systeem. In het plan staat bij zondag 08:00 “point of no return”: daarna kan het niet meer terug. Om 11:00 werkt het printen van etiketten niet. Wat doet het team?',
          options: [
            'Het zet het oude systeem terug, ook als maandag dan niet lukt',
            'Het zet het nieuwe systeem stil tot de oorzaak bekend is',
            'Het laat de gebruikers stemmen over teruggaan of doorgaan',
            'Het lost het op in het nieuwe systeem en gaat door',
          ],
          answer: 'Het lost het op in het nieuwe systeem en gaat door',
          why: 'Teruggaan kost uren, en dan is het oude systeem maandagochtend niet klaar. Een kapotte printer kost minder. Daarom kijkt het team vóór 08:00 extra goed: later is er nog maar één richting.',
        },
        {
          kind: 'match',
          q: 'Een fabriek stapt in één weekend over op een nieuw systeem. In het plan staan vier begrippen. Wat betekenen ze?',
          pairs: [
            [
              'Cutover',
              'De overstap van het oude naar het nieuwe systeem',
            ],
            [
              'Cutoverdraaiboek',
              'Het plan voor het weekend, van uur tot uur',
            ],
            [
              'Freeze',
              'Vanaf dan boekt niemand meer in het oude systeem',
            ],
            [
              'Generale repetitie',
              'Het hele weekend een keer oefenen, met de klok erbij',
            ],
          ],
          why: 'Ze horen bij elkaar: het plan zegt wat er wanneer gebeurt, stilleggen zorgt dat er intussen niets verandert, en oefenen laat zien of het in één weekend past. Sla je dat laatste over, dan merk je pas zondagnacht dat je tijd tekortkomt.',
        },
        {
          kind: 'all',
          q: 'Een snackfabriek beslist zaterdag of ze doorgaat met de overstap op een nieuw systeem. Welke punten zijn een goede reden om door te gaan? Kies alle juiste antwoorden.',
          options: [
            'De voorraad en open orders in oud en nieuw komen overeen',
            'Het weekend is al begonnen en er is al veel werk gedaan',
            'De belangrijkste verbindingen met andere systemen werken',
            'Er staan geen fouten meer open die het werk stilleggen',
            'Het adviesbureau wil graag dat de overstap doorgaat',
          ],
          answers: [
            'De voorraad en open orders in oud en nieuw komen overeen',
            'De belangrijkste verbindingen met andere systemen werken',
            'Er staan geen fouten meer open die het werk stilleggen',
          ],
          why: 'Deze drie zeggen of het bedrijf maandag kan werken. Dat het weekend al begonnen is of dat het bureau graag wil, zegt daar niets over. Schrijf de punten daarom weken vooraf op: zaterdag wil iedereen graag door.',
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
          lintOk: 'De drukte van de eerste week is de gewone reden om te stoppen; de maandafsluiting komt nog.',
          q: 'Een bedrijf begon op 3 maart met een nieuw systeem voor orders en boekhouding. Een extra team helpt sindsdien mee. Het is nu 28 maart, en er komen 75% minder meldingen dan in de eerste week. Kan het team weg?',
          options: [
            'Ja, want de grootste drukte is duidelijk voorbij',
            'Ja, mits er voor open problemen een omweg is',
            'Nee, want de eerste maandafsluiting moet nog komen',
            'Nee, want er zijn deze week nog meldingen',
          ],
          answer: 'Nee, want de eerste maandafsluiting moet nog komen',
          why: 'Eind maart sluit de boekhouding voor het eerst een maand af in het nieuwe systeem. Juist dan blijkt of alles klopt. Dat er nog meldingen zijn is gewoon: dat houdt nooit helemaal op. Minder meldingen is een goed teken, maar soms hebben mensen stil een omweg gevonden. Deze periode heet hypercare.',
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
          q: 'Een sausfabriek werkt vanaf maandag met een nieuw systeem. De afdeling verkoop heeft voor diezelfde week een grote aanbieding gepland. Wat adviseer je?',
          options: [
            'De aanbieding houden en veel extra voorraad maken',
            'De aanbieding houden en twee keer per dag de voorraad tellen',
            'De aanbieding uitstellen en na één rustige week de extra hulp stoppen',
            'De aanbieding uitstellen en vooraf wat extra voorraad maken',
          ],
          answer: 'De aanbieding uitstellen en vooraf wat extra voorraad maken',
          why: 'In de eerste weken gaat alles trager, want iedereen moet wennen. Minder orders en wat extra voorraad vangen dat op. Alleen voorraad is te weinig: ook inpakken en verzenden gaat trager. Na één rustige week weet je nog niet genoeg om de extra hulp te stoppen.',
          hint: 'Hoe snel gaat het werk in de eerste week met een nieuw systeem?',
        },
        {
          q: 'Een fabriek werkt net met een nieuw systeem. De nachtploeg mailt een probleem, en de mail gaat langs drie mensen naar het adviesbureau. Dat heeft dan nog vragen, maar de ploeg is al naar huis. Wat verkort dit het meest?',
          options: [
            'Eén ruimte waar gebruikers, bureau en IT dag en nacht zitten',
            'Eén mailadres dat direct bij het bureau binnenkomt',
            'Eén formulier waarop de ploeg de spoed aangeeft',
            'Eén afspraak dat het bureau binnen een dag reageert',
          ],
          answer: 'Eén ruimte waar gebruikers, bureau en IT dag en nacht zitten',
          why: 'Het heen en weer vragen kost de tijd, niet alleen het doorsturen. Zit er ook ’s nachts een gebruiker naast de oplosser, dan is een vraag in een minuut beantwoord. Eén mailadres scheelt drie mensen, en is genoeg als meldingen meteen duidelijk zijn. Zo’n ruimte heet een war room.',
        },
        {
          q: 'Een bedrijf werkt vier weken met een nieuw systeem. Een extra team helpt nog mee. Het wil met een goede reden kunnen zeggen: dat team mag weg. Wat is de beste reden?',
          options: [
            'De einddatum uit het projectplan en het contract is bereikt',
            'Het adviesbureau heeft opgeschreven dat het systeem goed werkt',
            'Er kwamen deze week minder meldingen dan vorige week',
            'Twee weken geen stilstand, en de maandafsluiting is gelukt',
          ],
          answer: 'Twee weken geen stilstand, en de maandafsluiting is gelukt',
          why: 'Dit laat zien dat het werk loopt, ook op het moeilijkste moment van de maand. Een datum in het plan is gekozen toen niemand nog wist hoe het zou gaan. Een lager aantal meldingen is een goed teken, maar zegt nog niet of de boekhouding klopt.',
        },
        {
          q: 'Een fabriek werkt net met een nieuw systeem. De scanner kan een nummer niet lezen, dus de planners typen het over. Het werk loopt gewoon door. Hoort dit op de lijst met problemen?',
          options: [
            'Nee, want de planners hebben het zelf al opgelost',
            'Ja, want met overtypen gaat er vroeg of laat een nummer mis',
            'Nee, want de lijst is voor problemen die het werk stilleggen',
            'Ja, want met een lange lijst krijg je het adviesbureau weer aan het werk',
          ],
          answer: 'Ja, want met overtypen gaat er vroeg of laat een nummer mis',
          why: 'Wie iedere dag een nummer overtikt, maakt vroeg of laat een tikfout, en dan ligt de verkeerde partij bij een klant. Maar het werk loopt, dus niemand klaagt. Pas als het op de lijst staat, gaat iemand de scanner maken.',
        },
        {
          kind: 'match',
          q: 'Een fabriek werkt net met een nieuw systeem en krijgt nog extra hulp. In het plan staan vier begrippen. Wat betekenen ze?',
          pairs: [
            [
              'War room',
              'Gebruikers, adviesbureau en IT zitten bij elkaar om problemen op te lossen',
            ],
            [
              'Hulp op de vloer',
              'Mensen die het systeem kennen, lopen rond bij de lijnen',
            ],
            [
              'Ticket',
              'Een melding die vastligt: wat is er, hoe erg, en wie pakt het op',
            ],
            [
              'Prioriteit 1',
              'De lijn staat stil of er kan niets verzonden worden',
            ],
          ],
          why: 'Zo loopt een probleem: iemand op de vloer helpt meteen, wat overblijft wordt een melding, en die gaat naar de plek waar alle kennis bij elkaar zit. De hoogste prioriteit gaat voor, want stilstand kost direct geld.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf werkt een paar weken met een nieuw systeem. Het wil weten of het gewone werk er goed doorheen loopt. Welke cijfers laten dat zien? Kies alle juiste antwoorden.',
          options: [
            'Hoeveel meldingen er in de eerste week binnenkwamen',
            'Hoeveel orders op tijd verzonden zijn',
            'Hoeveel berichten tussen twee systemen blijven hangen',
            'Hoeveel adviseurs er op de vloer rondlopen',
            'Hoeveel facturen de deur uit zijn',
          ],
          answers: [
            'Hoeveel orders op tijd verzonden zijn',
            'Hoeveel berichten tussen twee systemen blijven hangen',
            'Hoeveel facturen de deur uit zijn',
          ],
          why: 'Deze drie volgen een order van begin tot geld. Blijft er onderweg iets hangen, dan zie je het hier. Het aantal meldingen in week 1 is altijd hoog en zegt weinig over nu. Hoeveel adviseurs er rondlopen, zegt iets over hulp, niet over het werk.',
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
          q: 'Een fabriek krijgt een nieuw systeem om de productie te sturen. Vlak voor de start is er een laatste test: kunnen we hier ons werk mee doen? Wie voert die test uit?',
          options: [
            'Het adviesbureau, want dat kent het systeem het best',
            'Een bureau van buiten de fabriek, want dat is onafhankelijk',
            'De IT-afdeling, want die gaat het systeem beheren',
            'De mensen die er straks mee werken, zoals planners',
          ],
          answer: 'De mensen die er straks mee werken, zoals planners',
          why: 'Een planner merkt dat hij een spoedorder nergens kwijt kan; een tester van buiten weet niet eens dat die bestaan. Het bureau en IT testen eerder al of het technisch werkt. Deze test heet de gebruikersacceptatietest, of UAT.',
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
          model: { id: 'pm.itproject.uat.keyusers', after: 0 },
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
          q: 'Vijf medewerkers gaan een nieuw systeem testen. Er zijn 50 testen van elk 3 uur. Iedere medewerker heeft er 10 uur per week voor. Hoeveel weken duurt dat?',
          options: [
            '3 weken',
            '10 weken',
            '15 weken',
            '30 weken',
          ],
          answer: '3 weken',
          why: '50 × 3 = 150 uur werk. Samen hebben ze 5 × 10 = 50 uur per week. 150 : 50 = 3 weken. Vind je fouten, dan moet een deel nog een keer. Plan dus meer dan deze drie weken.',
          hint: 'Hoeveel uur werk is het, en hoeveel uur hebben ze samen per week?',
        },
        {
          q: 'Een order komt binnen in het verkoopsysteem, gaat naar het systeem van de fabriek en eindigt als factuur in de boekhouding. Vóór de start doet het bedrijf een “ketentest”. Wat test het dan?',
          hint: 'Waaruit bestaat een keten?',
          options: [
            'Of een order door de drie systemen heen komt',
            'Of een order goed op het scherm van verkoop staat',
            'Of de systemen snel genoeg zijn als iedereen inlogt',
            'Of de gebruikers het prettig vinden om ermee te werken',
          ],
          answer: 'Of een order door de drie systemen heen komt',
          why: 'Elk systeem kan apart goed werken, terwijl de order onderweg blijft hangen. Dat merk je pas als je er één van begin tot eind volgt. De fouten zitten vaak op de plek waar het ene systeem iets doorgeeft aan het andere.',
        },
        {
          q: 'Medewerkers testen een nieuw systeem. Ze doen dat met hun eigen artikelen en klanten, niet met verzonnen voorbeelden. Waarom?',
          options: [
            'Omdat de privacywet verzonnen voorbeelden verbiedt',
            'Omdat eigen gegevens sneller in te lezen zijn',
            'Omdat ze fouten zien in gegevens die ze kennen',
            'Omdat de leverancier van het systeem dat zo voorschrijft',
          ],
          answer: 'Omdat ze fouten zien in gegevens die ze kennen',
          why: 'Staat er bij hun eigen artikel “doos” in plaats van “stuk”, dan ziet een magazijnmedewerker dat meteen. Bij “Testartikel 1” valt niemand iets op. Je test zo ook of de gegevens goed zijn overgezet.',
        },
        {
          q: 'Een medewerker test of een nieuw systeem doet wat er is afgesproken. Ze zegt: “Handig als dit scherm ook het telefoonnummer van de klant liet zien.” Dat was niet afgesproken. Wat gebeurt daarmee?',
          options: [
            'Het wordt een ernstige fout, want het scherm is niet compleet',
            'Het gaat op de lijst met wijzigingen, en daar wordt over beslist',
            'Het adviesbureau voegt het meteen toe, want het is klein',
            'Het testen stopt tot het scherm is aangepast',
          ],
          answer: 'Het gaat op de lijst met wijzigingen, en daar wordt over beslist',
          why: 'Er is niets kapot, dus het is geen fout. Voeg je het meteen toe, dan volgen er nog twintig van die kleine dingen en moet je alles opnieuw testen. Leg de wens vast en beslis later rustig wat hij kost en oplevert.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf gaat een nieuw systeem testen voordat het in gebruik gaat. In het testplan staan vier begrippen. Wat betekenen ze?',
          pairs: [
            [
              'Key user',
              'Ervaren medewerker die namens zijn afdeling meetest',
            ],
            [
              'Testscript',
              'Stap voor stap wat je doet en wat eruit moet komen',
            ],
            [
              'Systeemtest',
              'Het adviesbureau controleert zijn eigen werk',
            ],
            [
              'Sign-off',
              'De eigenaar van het werk keurt het systeem goed',
            ],
          ],
          why: 'Het bureau test eerst zijn eigen werk, anders vinden de gebruikers fouten die er allang uit hadden gekund. Daarna volgen zij hun stappen, op papier, zodat een ander het kan nadoen. Pas als dat klopt, tekent iemand die er ook last van heeft als het misgaat.',
        },
        {
          kind: 'all',
          q: 'Een bedrijf voert een nieuw systeem in en kiest per afdeling een key user. Dat is de vaste gebruiker die het project helpt en die collega’s om hulp vragen. Wie kies je, en wat doet die? Kies alle juiste antwoorden.',
          options: [
            'Iemand die het werk van de afdeling goed kent',
            'Iemand van het adviesbureau die het systeem goed kent',
            'Hij leert het systeem later aan zijn collega’s',
            'Hij is klaar met het project zodra de test voorbij is',
            'Iemand die bij de softwareleverancier werkt',
          ],
          answers: [
            'Iemand die het werk van de afdeling goed kent',
            'Hij leert het systeem later aan zijn collega’s',
          ],
          why: 'Je zoekt iemand die weet hoe het werk echt gaat en naar wie collega’s luisteren. Iemand van buiten kent het systeem wel, maar het werk niet. Na het testen begint het pas: dan komen de vragen van collega’s.',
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
          q: 'Medewerkers testen een nieuw systeem en schrijven 23 problemen op. Bij 6 daarvan blijkt het systeem precies te doen wat is afgesproken. Hoe kan het dat die toch op de lijst staan?',
          options: [
            'De testgegevens klopten niet, of iemand kende het scherm niet',
            'De testers hebben één fout zes keer opgeschreven',
            'De 6 problemen komen te weinig voor om ze te laten herstellen',
            'Het zijn fouten die de leverancier niet wil oplossen',
          ],
          answer: 'De testgegevens klopten niet, of iemand kende het scherm niet',
          why: 'Voor de tester voelt het als een fout, maar de oplossing is anders: gegevens verbeteren, iets uitleggen of een wens opschrijven. Loop de lijst daarom dagelijks samen door. Dan werkt de bouwer aan de 17 echte fouten.',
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
          q: 'Een bedrijf sprak af: we gaan pas verder als 95% van de testen slaagt. In de laatste week zit het daar net onder. Het adviesbureau zegt: “Maak er 90% van, dan halen we de datum.” Wat is de beste reactie?',
          options: [
            'Akkoord gaan met 90%, en het achteraf aan de directie melden',
            'De 95% houden, en de directie over een latere datum laten beslissen',
            'De mislukte testen weghalen, zodat de 95% wel gehaald wordt',
            'De 95% houden, en testen met een omweg als geslaagd tellen',
          ],
          answer: 'De 95% houden, en de directie over een latere datum laten beslissen',
          why: 'De grens is afgesproken toen er nog geen druk was. Verlaag je hem nu, dan meet hij niets meer. Later starten kost geld, starten met fouten ook. De directie moet die twee tegen elkaar afwegen, niet het bureau.',
          hint: 'Waarom spreek je zo’n grens af voordat het testen begint?',
        },
        {
          q: 'Bij een testfout noteer je twee dingen: de ernst en de prioriteit. In een nieuw systeem mislukt de jaarafsluiting helemaal. Het is nu februari, en die afsluiting is pas in december nodig. Wat vul je in?',
          options: [
            'Lage ernst en hoge prioriteit',
            'Hoge ernst en hoge prioriteit',
            'Hoge ernst en lage prioriteit',
            'Lage ernst en lage prioriteit',
          ],
          answer: 'Hoge ernst en lage prioriteit',
          why: 'Ernst gaat over de schade: zonder jaarafsluiting zit het bedrijf vast. Prioriteit gaat over hoeveel haast het heeft, en er is nog tien maanden tijd. Meestal gaan ze samen op, maar een datum kan ze uit elkaar trekken.',
        },
        {
          q: 'Bij het testen printte een nieuw systeem de verkeerde etiketten. Dat is hersteld en opnieuw getest: het werkt. Toch doet het team ook een aantal oude testen over die al geslaagd waren. Waarom?',
          hint: 'Wat kan er misgaan in delen waar niemand aan wilde komen?',
          options: [
            'Om te zien of het etiket nu echt goed wordt geprint',
            'Om de gebruikers te laten wennen aan het nieuwe etiket',
            'Omdat het contract per fout twee testen voorschrijft',
            'Om te zien of de verbetering niets anders kapotmaakte',
          ],
          answer: 'Om te zien of de verbetering niets anders kapotmaakte',
          why: 'In software hangt veel aan elkaar. De verbetering van het etiket kan de pakbon stukmaken, en dat merk je anders pas bij de klant. De eerste test kijkt of de fout weg is, deze kijkt naar de rest. Hij heet regressietest.',
        },
        {
          q: 'Bij het testen van een nieuw systeem duikt een fout op in het magazijnscherm. Het adviesbureau noemt hem klein, de testers noemen hem ernstig. Wie heeft het laatste woord?',
          options: [
            'Het adviesbureau, want dat weet hoeveel werk het herstel is',
            'De magazijnchef, want die gaat over het werk daar',
            'De testleider, want die houdt de lijst met fouten bij',
            'De testers, want die hebben de fout zelf gezien',
          ],
          answer: 'De magazijnchef, want die gaat over het werk daar',
          why: 'Hoe erg een fout is, hangt af van wat er op de vloer door stilvalt. Dat weet degene die over het werk gaat, en die moet er straks mee leven. Hoeveel werk het herstel is, zegt iets anders: ook een fout van vijf minuten kan het magazijn stilleggen.',
        },
        {
          kind: 'order',
          q: 'Een medewerker vindt tijdens het testen iets wat niet werkt. Zet de stappen in de juiste volgorde.',
          items: [
            'De tester schrijft op wat hij deed en wat er misging',
            'Het team bepaalt of het een fout is, en hoe ernstig',
            'De bouwer lost de fout op',
            'De tester doet de opgeschreven stappen opnieuw, en nu werkt het',
            'De melding gaat dicht',
          ],
          why: 'Zonder beschrijving kan niemand het probleem nadoen, en zonder oordeel lost iemand misschien iets op wat geen fout is. De melding gaat pas dicht als degene die hem vond heeft gezien dat het werkt. Zegt alleen de bouwer dat, dan komt hij vaak terug.',
        },
        {
          kind: 'match',
          q: 'Een bedrijf test een nieuw systeem en geeft fouten een cijfer. Ernst 1 is het ergst, ernst 4 het minst erg. Welk cijfer krijgt elke fout?',
          pairs: [
            [
              'Niemand kan nog voorraad boeken, dus het magazijn ligt stil',
              'Ernst 1',
            ],
            [
              'Verzenden lukt niet in het systeem, maar wel met een lijst op papier',
              'Ernst 2',
            ],
            [
              'Een zoekveld is onhandig, maar je vindt wat je zoekt',
              'Ernst 3',
            ],
            [
              'Er staat “magazjin” op een scherm',
              'Ernst 4',
            ],
          ],
          why: 'De vraag is steeds: kan het werk door? Ligt het stil, dan los je dat vóór de start op. Is er een omweg, dan heb je even tijd. Een typefout kan wachten. Zo besteedt de bouwer zijn tijd aan wat het meeste pijn doet.',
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
          q: 'Maandag begint een fabriek met een nieuw systeem. Tien operators kunnen hun orders niet melden. Op het scherm staat: “Geen toegang tot deze functie.” Wat is er vooraf waarschijnlijk overgeslagen?',
          options: [
            'Het overzetten van de open orders naar het nieuwe systeem',
            'De training van de operators op de nieuwe schermen',
            'Het testen met het eigen account van de operators',
            'Een afspraak met de leverancier over het aantal gebruikers',
          ],
          answer: 'Het testen met het eigen account van de operators',
          why: 'Testers krijgen vaak een account dat alles mag, dus zij merken niets. Laat daarom iedereen een week vooraf één keer met zijn eigen naam inloggen en zijn eigen werk doen. Een kwartier per persoon voorkomt zo’n maandag.',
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
          q: 'Een fabriek draait dag en nacht en werkt net met een nieuw systeem. Acht ervaren collega’s die het goed kennen, helpen de eerste weken aan de lijn. Hoe zet je ze in?',
          options: [
            'Een paar ’s nachts, ook al zijn er dan minder overdag',
            'Overdag, met een telefoonnummer voor de nachtploeg',
            'Overdag, en ’s ochtends lopen ze de nacht na',
            'Overdag, want dan zijn er de meeste mensen te helpen',
          ],
          answer: 'Een paar ’s nachts, ook al zijn er dan minder overdag',
          why: 'Om drie uur ’s nachts heb je iemand naast je nodig, geen telefoonnummer. De nacht heeft bovendien minder mensen om op terug te vallen. ’s Ochtends de problemen nalopen helpt ook, maar dan heeft de ploeg er al een nacht mee gezeten.',
        },
        {
          q: 'De nachtploeg van een vleesfabriek werkt vanaf maandag met een nieuw systeem. Hoe leer je de operators er het best mee werken?',
          options: [
            'Ze oefenen zelf met de schermen die ze in hun werk gebruiken',
            'Ze leren het hele systeem, voor als ze moeten invallen',
            'Hun leidinggevenden krijgen training en vertellen het door',
            'De hele afdeling kijkt samen naar een presentatie met voorbeelden',
          ],
          answer: 'Ze oefenen zelf met de schermen die ze in hun werk gebruiken',
          why: 'Een operator gebruikt misschien drie schermen. Oefent hij die een paar keer zelf, dan zitten ze erin. Bij honderd schermen of een presentatie is hij maandag alles kwijt. Wie ook invalt voor een ander, krijgt die schermen erbij.',
        },
        {
          q: 'In een nieuw systeem kan één medewerker een leverancier toevoegen én de rekening van die leverancier betalen. Waarom is dat een probleem?',
          options: [
            'Hij heeft te weinig rechten om zijn werk af te maken',
            'Hij heeft voor die twee taken te weinig training gehad',
            'Zijn werk is door hemzelf getest, dus de test telt niet',
            'Hij kan ongemerkt geld overmaken naar een nepbedrijf',
          ],
          answer: 'Hij kan ongemerkt geld overmaken naar een nepbedrijf',
          why: 'Hij kan een bedrijf verzinnen en er geld naartoe overmaken, zonder dat iemand het ziet. Ook een eerlijke vergissing valt niet op. Verdeel je de stappen over twee mensen, dan kijkt er altijd iemand mee. Dat heet functiescheiding.',
        },
        {
          q: 'Een bedrijf werkt al met een nieuw systeem. Nieuwe collega’s leren het in een oefensysteem: een kopie, los van het echte. Waarom niet gewoon in het echte?',
          hint: 'Wat gebeurt er met een order die iemand voor de oefening intypt?',
          options: [
            'Het echte systeem wordt te traag als er veel mensen oefenen',
            'Een oefenorder zou dan als echte order de fabriek in gaan',
            'De leverancier rekent geld voor oefenen in het echte systeem',
            'Het echte systeem gaat pas aan in het weekend van de start',
          ],
          answer: 'Een oefenorder zou dan als echte order de fabriek in gaan',
          why: 'In het echte systeem gaat een oefenorder gewoon naar de fabriek, en iemand maakt hem. In een kopie mag alles misgaan, en na de les zet je haar terug. Neem wel eigen artikelen en klanten, dan herkennen ze het.',
        },
        {
          kind: 'match',
          q: 'Een vleesfabriek leert haar mensen werken met een nieuw systeem. In het trainingsplan staan vier begrippen. Wat betekenen ze?',
          pairs: [
            [
              'Rol',
              'Taken die bij elkaar horen, met de schermen die je ervoor nodig hebt',
            ],
            [
              'Autorisatie',
              'Wat iemand in het systeem mag zien en doen',
            ],
            [
              'Train-the-trainer',
              'Het bureau leert het een paar collega’s, en die leren het de rest',
            ],
            [
              'Trainingsgereedheid',
              'Hoeveel mensen getraind zijn en kunnen inloggen',
            ],
          ],
          why: 'Wat iemand doet, bepaalt wat hij mag zien en welke training hij nodig heeft. Leren van een eigen collega werkt goed, want die kent het werk. Meet per functie wie klaar is: een gemiddelde van 90% verbergt een nachtploeg die nog niets heeft gehad.',
        },
        {
          kind: 'all',
          q: 'Een fabriek begint over twee maanden met een nieuw systeem en maakt een plan voor de training. Welke keuzes zorgen dat iedereen er op dag één mee kan werken? Kies alle juiste antwoorden.',
          options: [
            'Eén presentatie over het systeem met verzonnen voorbeelden',
            'De training vlak voor de start geven',
            'De dagploeg trainen, die het later aan de rest uitlegt',
            'Ook training inplannen voor de nacht en het weekend',
            'De accounts ruim vooraf maken en uitproberen',
          ],
          answers: [
            'De training vlak voor de start geven',
            'Ook training inplannen voor de nacht en het weekend',
            'De accounts ruim vooraf maken en uitproberen',
          ],
          why: 'Wat je twee maanden te vroeg leert, ben je kwijt. De nacht en het weekend worden snel vergeten, terwijl daar minder hulp is. En met een account dat niet werkt, heb je niets aan je training.',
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
          q: 'Acht weken na de start van een nieuw planningssysteem houden de planners ook nog hun eigen Excel-lijst bij. Wat doe je als eerste?',
          options: [
            'Een einddatum voor de lijst afspreken met de planners',
            'De planners een extra training in het systeem geven',
            'Het systeem automatisch gegevens naar hun Excel laten sturen',
            'Vragen wat de lijst hun geeft dat het systeem niet geeft',
          ],
          answer: 'Vragen wat de lijst hun geeft dat het systeem niet geeft',
          why: 'Niemand doet dubbel werk voor zijn plezier. Meestal mist er iets, zoals een overzicht van de hele week. Een training of einddatum lost dat niet op: ze houden de lijst bij en jij weet nog niets. Los eerst op wat er mist, dan kan de lijst weg.',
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
          q: 'Operators horen een order meteen in het systeem te melden als hij klaar is. Eén lijn doet dat pas de volgende ochtend, alles tegelijk. In het weekrapport staat elke order als gemeld. Wat zegt dat rapport niet?',
          options: [
            'Of de lijn het systeem ooit gebruikt',
            'Of het aantal gemelde orders wel klopt',
            'Of het systeem op tijd wist wat er klaar was',
            'Of de lijn haar orders wel heeft gemaakt',
          ],
          answer: 'Of het systeem op tijd wist wat er klaar was',
          why: 'Het rapport telt alleen of een order gemeld is. ’s Avonds denkt de planner dus dat er nog niets klaar is, terwijl de pallets er al staan. Kijk ook naar het tijdstip van de melding, dan zie je het wel.',
          hint: 'Wat ziet de planner om acht uur ’s avonds?',
        },
        {
          q: 'Planners werken al maanden goed met een nieuw systeem en vertrouwen de cijfers. Toch houden ze een eigen Excel-lijst bij, met één extra kolom: hoe lang het ombouwen van een machine echt duurt. Wat vertelt die lijst je?',
          options: [
            'Het systeem mist iets wat ze voor hun werk gebruiken',
            'De planners willen nog wat extra training in het systeem',
            'De planners zijn nog gehecht aan hun oude manier',
            'Het oude systeem is eerder uitgezet dan goed was',
          ],
          answer: 'Het systeem mist iets wat ze voor hun werk gebruiken',
          why: 'Met de tijden uit het systeem klopt hun planning niet, dus houden ze de echte zelf bij. Gewenning zou je verwachten als de lijst hetzelfde bevatte als het systeem. Neem de kolom over in het systeem, dan verdwijnt de lijst. Zo’n lijst naast het echte systeem heet een schaduwsysteem.',
        },
        {
          q: 'Een bedrijf werkt met een nieuw systeem. Het oude blijft nog een jaar aan, maar je kunt er alleen in lezen. Waarom doet het bedrijf dat zo?',
          options: [
            'De leverancier van het oude systeem schrijft dat voor',
            'Zo kan het bedrijf terug als het nieuwe systeem uitvalt',
            'Mensen kunnen oude orders opzoeken, maar niet blijven hangen',
            'Oude gegevens kun je op geen andere manier bewaren',
          ],
          answer: 'Mensen kunnen oude orders opzoeken, maar niet blijven hangen',
          why: 'Kun je er nog in schrijven, dan blijven sommigen het oude gebruiken en staan orders op twee plekken. Zet je het helemaal uit, dan kan niemand een oude klacht nazoeken. Na dat jaar bewaar je de gegevens in een archief.',
        },
        {
          q: 'Een bedrijf werkt met een nieuw systeem, maar een deel van de mensen gebruikt het oude nog. Wat is de beste aanpak?',
          options: [
            'Een einddatum afspreken en die ruim van tevoren vertellen',
            'De reden zoeken en oplossen, en dan een einddatum afspreken',
            'De ploegleiders vragen om het goede voorbeeld te geven',
            'Een verplichte cursus geven en dan het oude systeem afsluiten',
          ],
          answer: 'De reden zoeken en oplossen, en dan een einddatum afspreken',
          why: 'Vaak is er een echte reden: een scherm dat traag is, of een functie die mist. Kondig je alleen een datum aan, dan komt er een Excel-lijst voor in de plaats. Een cursus helpt pas als ze het niet snappen. Zonder datum blijft een deel hangen.',
        },
        {
          kind: 'all',
          q: 'Een kabelfabriek werkt acht weken met een nieuw systeem. Ze wil weten of mensen het echt en op tijd gebruiken. Welke gegevens laten dat zien? Kies alle juiste antwoorden.',
          options: [
            'Hoeveel productie nog tijdens de dienst wordt gemeld',
            'Hoeveel mensen de training hebben gevolgd',
            'Hoe vaak iemand de voorraad met de hand moet verbeteren',
            'Hoeveel orders later pas worden ingevoerd',
            'Hoeveel storingen het systeem heeft gehad',
            'Hoeveel mensen er per week iets in invoeren',
          ],
          answers: [
            'Hoeveel productie nog tijdens de dienst wordt gemeld',
            'Hoe vaak iemand de voorraad met de hand moet verbeteren',
            'Hoeveel orders later pas worden ingevoerd',
            'Hoeveel mensen er per week iets in invoeren',
          ],
          why: 'Zo zie je wie erin werkt en wanneer. Moet er vaak met de hand iets rechtgezet worden, dan is er eerder iets niet geboekt. Wie de training volgde, kan daarna nog steeds op papier werken. En storingen zeggen iets over het systeem, niet over wie het gebruikt.',
        },
        {
          kind: 'match',
          q: 'Een kabelfabriek kijkt wat haar nieuwe systeem heeft gebracht. Welk voorbeeld hoort bij welk begrip?',
          pairs: [
            [
              'Workaround',
              'Een batchnummer overtikken omdat de scanner het niet leest',
            ],
            [
              'Output',
              'Het nieuwe systeem is in gebruik',
            ],
            [
              'Uitkomst',
              'Een order is een dag eerder klaar',
            ],
            [
              'Baten',
              'Per jaar gaat er 60.000 euro minder uit aan spoedtransport',
            ],
          ],
          why: 'Output, uitkomst en baten volgen op elkaar: eerst is er een systeem, dan verandert het werk, en daarna pas komt er geld. Stop je met meten bij het eerste, dan weet je alleen dat het aanstaat. Een omweg is een teken dat er nog iets niet werkt.',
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

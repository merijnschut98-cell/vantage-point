// perf.data (Nederlands, concept): onderwerp D2 Waar komt het cijfer vandaan?, vier niveaus: de weg van werkvloer naar bord, een uitdraai vragen en nakijken, twee bronnen regel voor regel vergelijken, en regels voor het aanpassen van cijfers.
// Niveaus: Basis (path) leert de vijf stappen die een cijfer aflegt. Werkkennis (extract) leert bruikbare gegevens uit een systeem halen en controleren. Gevorderd (reconcile) leert kiezen tussen twee bronnen. Expert (corrections) leert het cijfer binnen een organisatie beschermen.
export default {
  lessons: [
    {
      id: 'perf.data.path',
      gist: 'Een cijfer op het bord heeft een weg afgelegd, en bij elke stap kan iets wegvallen of veranderen.',
      title: 'De weg van werkvloer naar bord',
      pre: [
        {
          q: 'Een engineer zegt: “Die 42 minuten stilstand op het bord kloppen niet.” Wat wil je als eerste weten?',
          options: ['Wie het bord vanochtend heeft bijgewerkt, en hoe vaak hij dat doet', 'Hoe het getal tot stand kwam, van de stop zelf tot aan het bord', 'Wat het gemiddelde van die lijn was over de hele vorige maand', 'Of de engineer zelf tijdens die dienst gisteren op de vloer stond'],
          answer: 'Hoe het getal tot stand kwam, van de stop zelf tot aan het bord',
          why: 'Tussen de stop en het bord schrijft iemand iets op, bewaart een systeem het en telt iets de minuten op. Bij elke stap kan een fout ontstaan. Ken je die stappen, dan kun je ze nalopen. Een gemiddelde of een naam zegt niet waar het misging.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Vijf stappen',
          teach: [
            'Een cijfer op een bord begint als iets dat gebeurt. Daarna volgen nog vier stappen.\n\n1. Er gebeurt iets: de pers op lijn 3 stopt.\n2. Vastleggen: een operator typt de stop in, of een sensor meldt hem.\n3. Opslaan: een systeem bewaart de regel.\n4. Selecteren en rekenen: iemand neemt de stops van de vroege dienst en telt ze op.\n5. Bord: de uitkomst wordt zichtbaar voor het team.',
            'Drie woorden kom je hierbij tegen. De bron is de plek waar een gegeven voor het eerst is vastgelegd, bijvoorbeeld het storingssysteem. Een uitdraai (extract) is een kopie van een selectie uit die bron, vaak in Excel. Een rapport is de berekende weergave die mensen lezen, zoals een maandoverzicht of een dashboard.',
          ],
          why: [
            'Het bord laat alleen het eindpunt zien. Wie de stappen ervoor kent, weet aan wie hij wat moet vragen.',
            'Mensen noemen alle drie “de data”. Met aparte woorden weet je of iemand het origineel, een kopie of een uitkomst bedoelt.',
          ],
          simpler: [
            'Denk aan een pakketje. Het wordt ingepakt, gescand, in een magazijn gelegd, uitgezocht en bezorgd. Wat jij aan de deur krijgt, is het eind van een hele reis.',
            'Denk aan koken. De voorraadkast is de bron, wat je eruit op het aanrecht zet is de uitdraai en het bord eten op tafel is het rapport.',
          ],
          ask: ['r0'],
        },
        {
          id: 'loss',
          title: 'Bij elke stap verlies',
          teach: [
            'Bij iedere overgang kan iets verdwijnen of veranderen. Een korte stop wordt niet opgemerkt. Een langere stop vult de operator pas aan het eind van de dienst in, uit het hoofd. Dan wordt hij vergeten of geschat. Het systeem bewaart alleen de laatste status, de eerdere is overschreven. Een regel valt buiten de selectie. Op het bord is 89,5% afgerond tot 90%.\n\nNiemand hoeft daarvoor iets verkeerds te willen.',
            'Dit speelt niet alleen op een perslijn. In een studie naar werkorders voor gebouwonderhoud (Conte en collega’s, 2021) werkten lege velden door in de uitkomsten. Onderzoekers van het technologiebedrijf ABB (Gitzel en collega’s, 2018) beschrijven na zes praktijkgevallen in hun eigen bedrijf dat gegevens uit onderhoudssystemen problemen hebben die berekeningen kunnen vertekenen.',
          ],
          why: [
            'Elke stap zet het gegeven om in iets anders, en bij omzetten kan er iets wegblijven.',
            'Aan een uitkomst zie je niet hoeveel er leeg was. Het getal ziet er even netjes uit.',
          ],
          simpler: [
            'Denk aan het doorfluisterspelletje. Iedereen doet zijn best, en toch komt er aan het eind van de rij iets anders uit dan aan het begin is gezegd.',
            'Denk aan een kasboekje waarin je soms vergeet een bonnetje te noteren. De optelling onderaan klopt, maar het is niet wat je echt hebt uitgegeven.',
          ],
          pictures: [
            { id: 'perf.data.path.steps', alt: 'Vijf stappen onder elkaar, van gebeurtenis tot bord. Bij elke stap staat wat daar kan wegvallen of veranderen.' },
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'walk',
          title: 'Eén cijfer teruglopen',
          teach: [
            'Wil je weten wat een cijfer waard is, loop de weg dan terug: van het bord naar de berekening, naar de opgeslagen regels, naar de invoer en naar wat er echt gebeurde. Vraag bij elke stap: wat ging erin en wat kwam eruit?\n\nDoe het met één getal van één dag. Dat is te overzien, en je hebt meteen een concreet voorbeeld om te bespreken.',
          ],
          why: [
            'Over gisteren kunnen mensen nog vertellen wat er gebeurde. Over een heel kwartaal weet niemand dat meer.',
          ],
          simpler: [
            'Denk aan een vreemd bedrag op je bankafschrift. Je zoekt niet het hele jaar na. Je pakt die ene betaling en volgt haar terug tot de winkel en het bonnetje.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen onderdelenfabrikant. Op het bord staat: lijn 3, 42 minuten stilstand, vroege dienst. Je loopt terug.\n\nBord: de teamleider schreef het over uit het dagrapport.\nRekenen: het rapport telt alleen stops met de code “storing”.\nOpslaan: het systeem heeft voor die dienst drie storingsregels van 20, 12 en 10 minuten.\nVastleggen: de operator vulde ze om 13.50 uur in één keer in.\nGebeurtenis: de operator vertelt dat hij korte stops niet invoert, en dat een halfuur wachten op materiaal onder een andere code staat.\n\nDe 42 klopt als optelling van de storingsregels. Het is niet de tijd dat de lijn stilstond.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Het staat toch in het systeem?”',
      recall: [
        {
          q: 'Een planner mailt je de storingen van mei als Excelbestand uit het storingssysteem. Je ziet een foute eindtijd. Waar moet die worden verbeterd om goed te blijven?',
          options: ['In het Excelbestand, want daar heb jij de fout gevonden', 'In het maandrapport, want dat leest de leiding over storingen', 'In het storingssysteem, want daar is hij eerst vastgelegd', 'Op het bord, want op dat getal stuurt het team'],
          answer: 'In het storingssysteem, want daar is hij eerst vastgelegd',
          why: 'Het storingssysteem is de bron en het bestand is een kopie. Een volgende uitdraai komt weer uit de bron.',
        },
        {
          q: 'Monteurs van een netbeheerder melden hun klussen meestal vrijdag af, ook het werk van maandag. Het systeem neemt de dag van afmelden over als einddatum. Een planner telt per einddatum de klaar gemelde klussen. Wat ziet hij?',
          options: ['Te veel klussen op vrijdag en te weinig op de dagen ervoor', 'Het juiste beeld, want niemand typt de datum zelf in', 'Minder klussen in de week, want late meldingen vallen weg', 'Een vrijdagpiek die echt is, omdat dan het meeste werk af is'],
          answer: 'Te veel klussen op vrijdag en te weinig op de dagen ervoor',
          why: 'De einddatum legt het moment van afmelden vast. Werk van eerder in de week schuift zo naar vrijdag.',
        },
        {
          q: 'Een teamleider laat je in het systeem een afgeronde klus zien die niet in de maandtelling van het rapport zit. In welke stap zoek je eerst?',
          options: ['Bij het bord: of het getal verkeerd is overgetypt', 'Bij het opslaan: of het systeem de regel wel goed heeft bewaard', 'Bij het vastleggen: of monteurs hun klussen wel netjes afsluiten', 'Bij selecteren en rekenen: welke regels het rapport meeneemt'],
          answer: 'Bij selecteren en rekenen: welke regels het rapport meeneemt',
          why: 'De regel bestaat en staat opgeslagen. Dan is de kans groot dat een filter of periode hem overslaat.',
        },
        {
          q: 'Op het bord staat dat een lijn in één dienst 42 minuten stillag. Je wilt weten of dat klopt en waar het getal vandaan komt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Zoek uit met welke optelling het bord aan 42 komt', 'Open de regels die in die optelling zitten', 'Vraag de operator hoe en wanneer hij die regels invulde', 'Toets wat hij vertelt aan wat er op die tijden op de lijn gebeurde'],
          why: 'Weet je hoe het bord telt, dan weet je welke regels erin zitten. Met die regels voor je kun je de operator gericht vragen hoe hij ze invulde. En pas als je zijn verhaal kent, kun je het vergelijken met wat er echt gebeurde, bijvoorbeeld met de teller van de machine.',
        },
      ],
      practice: [
        {
          q: 'Bij een netbeheerder gaat een cijfer (welk deel van de storingen op tijd is verholpen) van monteur naar systeem, dan door een berekening naar het bord. Koppel elke stap aan wat daar misging.',
          kind: 'match',
          pairs: [
            ['Vastleggen', 'De monteur vult de eindtijd een dag later uit zijn hoofd in'],
            ['Opslaan', 'Een nieuwe status wist de vorige'],
            ['Selecteren en rekenen', 'Eén regio valt buiten het filter'],
            ['Bord', '96,5% komt er als 97% op te staan'],
          ],
          why: 'Uit het hoofd invullen gaat mis bij de monteur, nog vóór het systeem. Een gewiste status gaat mis bij het bewaren. Een vergeten regio gaat mis bij het kiezen van de regels. En afronden gebeurt pas op het bord. Zo weet je bij elke fout wie je erover moet spreken.',
        },
        {
          q: 'Een dashboard zegt welk deel van de nieuwe stroomaansluitingen dit kwartaal op tijd klaar was. Het lijkt te mooi. Je hebt één uur om na te gaan of er iets mis is. Wat doe je?',
          options: ['Het kwartaal nog eens uitrekenen met dezelfde uitdraai', 'Voor één dag elke aansluiting navragen bij wie hem uitvoerde', 'Met de manager bespreken welk cijfer hij had verwacht', 'De formule van het dashboard met IT regel voor regel nalopen'],
          answer: 'Voor één dag elke aansluiting navragen bij wie hem uitvoerde',
          why: 'Voor één dag lukt het in een uur om na te vragen of het werk echt klaar was op de datum in het systeem. Klopt dat niet, dan weet je waar je verder zoekt. Opnieuw rekenen of de formule nalopen vindt zo’n foute datum niet: de regels zelf blijven dan fout.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen onderdelenfabrikant staat op het bord dat perslijn 3 gisteren 42 minuten stilstond. De onderhoudsengineer zegt: “Onzin, we hebben daar de halve ochtend gestaan.”',
        ask: 'Wat zeg je tegen hem, en wat ga je doen?',
        model: 'Ik zou zeggen: misschien hebben we allebei gelijk. Die 42 minuten komen uit een paar stappen, en bij elke stap kan iets zijn weggevallen. Zullen we gisterochtend samen teruglopen: wat het rapport optelt, welke regels er in het systeem staan, wanneer de operator ze invoerde en wat hij nog weet? Dan zien we welk deel van de ochtend er niet in zit, en waarom.',
        rubric: [
          'Neemt de twijfel serieus zonder het cijfer meteen af te schrijven',
          'Stelt voor de weg terug te lopen voor die ene dienst',
          'Noemt ten minste één plek waar iets kan zijn weggevallen',
        ],
        pushback: {
          lines: [
            'Daar heb ik geen tijd voor. Het systeem is gewoon onbetrouwbaar.',
            'Als de operator het verkeerd invult, moet hij beter opletten.',
          ],
          model: 'Het kost ons een halfuur voor één dienst. Daarna weten we of het aan de invoer, de codes of de berekening ligt, in plaats van aan “het systeem”. Als de operator korte stops niet invoert, wil ik eerst horen waarom dat voor hem niet werkt. Zullen we hem om half twee samen opzoeken?',
          rubric: [
            'Houdt de vraag klein en concreet',
            'Zoekt de oorzaak in de stappen en niet bij een schuldige',
            'Stelt een vast moment voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een nieuwe collega uit welke weg een cijfer aflegt voordat het op het bord staat.',
      terms: [
        { term: 'Bron', def: 'De plek waar een gegeven voor het eerst is vastgelegd, zoals het storingssysteem.' },
        { term: 'Uitdraai', def: 'Een kopie van een selectie uit een bron (extract), vaak in Excel.' },
        { term: 'Rapport', def: 'Een berekende weergave van gegevens die mensen lezen, zoals een maandoverzicht.' },
      ],
    },
    {
      id: 'perf.data.extract',
      gist: 'Vraag duidelijk welke regels, periode, velden en filters je wilt, en controleer de uitdraai voordat je ermee rekent.',
      title: 'Een uitdraai vragen en nakijken',
      pre: [
        {
          q: 'Je mailt IT: “Kun je me de werkorders van vorig jaar sturen?” Wat is het waarschijnlijkste probleem?',
          options: ['IT mag zulke gegevens niet delen buiten de eigen afdeling', 'Het bestand wordt te groot om in Excel te openen', 'De orders van vorig jaar zijn al uit het systeem verwijderd', 'IT moet zelf raden welke orders en kolommen je bedoelt'],
          answer: 'IT moet zelf raden welke orders en kolommen je bedoelt',
          why: 'De vraag laat open welke orders, op welke datum en met welke velden. Iemand moet dat invullen.',
        },
      ],
      parts: [
        {
          id: 'ask',
          title: 'Een vraag die klopt',
          teach: [
            'Wie in IT of planning een uitdraai maakt, kan niet in je hoofd kijken. Zet daarom vier dingen in je vraag.\n\nWelke regels: bijvoorbeeld één regel per werkorder.\nWelke periode: van wanneer tot wanneer, en op welke datum je telt.\nWelke velden: de kolommen die je nodig hebt.\nWelke filters: wat wel en niet meedoet, zoals geannuleerde orders.',
            'Zet er ook bij wat je wilt weten en wanneer je het nodig hebt. Dan kan de ander je waarschuwen als een veld niet betekent wat jij denkt. Namen van mensen laat je weg als je er niets mee doet.\n\nZo kan je mail eruitzien: “Kun je me alle storingsorders sturen die in maart zijn gemeld, ook de orders die nog openstaan? Eén regel per order, met ordernummer, machine, datum van de melding, minuten stilstand en status. Ik wil zien welke machines het langst stilstaan. Lukt dat vóór vrijdag?”',
          ],
          why: [
            'Elk gat in je vraag vult de maker zelf in, en dat merk jij pas laat of nooit.',
            'Wie je doel kent, weet welke valkuilen er in zijn systeem zitten. Met alleen een kolommenlijst krijg je die kennis niet.',
          ],
          simpler: [
            'Denk aan boodschappen die iemand anders voor je haalt. Met “iets voor bij de koffie” krijg je van alles. Met een lijstje en een aantal krijg je wat je bedoelt.',
            'Denk aan een kluswinkel. Zeg je dat je een plank aan een gipswand wilt hangen, dan haalt de verkoper je van de verkeerde schroef af.',
          ],
          ask: ['r0'],
        },
        {
          id: 'total',
          title: 'Eerst het totaal',
          teach: [
            'Kijk vóór het filteren en rekenen of het totaal lijkt op een getal dat mensen al kennen. De planning zegt: ongeveer 400 storingen per maand. Je vroeg één maand. Staan er dan 1.900 regels in je bestand, dan telt er iets anders mee, bijvoorbeeld elke statuswijziging als een eigen regel. Staan er 150, dan ontbreekt er iets, zoals een regio.\n\nEen klein verschil hoeft geen fout te zijn. Vraag wel waar het vandaan komt.',
          ],
          why: [
            'Een totaal dat ver afwijkt, verraadt een fout in de vraag of de selectie voordat je er uren in steekt.',
          ],
          simpler: [
            'Denk aan de rekening na een etentje. Voor je elke regel naloopt, kijk je of het eindbedrag ongeveer past bij wat jullie hebben besteld.',
          ],
          ask: ['r1'],
        },
        {
          id: 'edges',
          title: 'Randen, leeg, dubbel, onmogelijk',
          teach: [
            'Controleer daarna vier dingen.\n\nRanden: wat is de eerste en de laatste datum, en passen die bij je periode?\nLeeg: welke velden zijn niet ingevuld, en hoe vaak?\nDubbel: staat dezelfde gebeurtenis er twee keer in?\nOnmogelijk: minuten onder nul, klaar vóór de melding, een datum in de toekomst.',
            'Vakmensen in datakwaliteit noemen dit volledigheid (is alles ingevuld?), uniciteit (staat elk feit er één keer in?) en validiteit (kan deze waarde bestaan?). Die begrippen komen terug in de module Data en digitale productie, bij de zes dimensies van datakwaliteit. Voor je uitdraai zijn de gewone vragen genoeg.',
          ],
          why: [
            'Deze fouten veranderen een telling of gemiddelde flink, en met sorteren vind je ze in een paar minuten.',
            'Met de vaktermen kun je een data-engineer vertellen wat er mis is, maar zoeken doe je met de vragen zelf.',
          ],
          simpler: [
            'Denk aan een gastenlijst. Je kijkt of niemand er dubbel op staat, of overal een naam is ingevuld en of er geen gast van vorig jaar tussen zit.',
            null,
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen onderdelenfabrikant. Je vroeg alle storingsorders van 1 tot en met 31 maart. Acht regels uit het bestand (order, machine, datum, minuten):\n\n101, pers 1, 1 maart, 45\n102, pers 2, 4 maart, leeg\n103, zaag, 9 maart, 30\n103, zaag, 9 maart, 30\n104, pers 1, 12 maart, -20\n105, robot, 18 maart, 75\n106, pers 2, 27 maart, 15\n107, zaag, 2 april, 60\n\nZo kijk je. Randen: 107 valt buiten maart. Leeg: bij 102 ontbreken de minuten. Dubbel: 103 staat er twee keer. Onmogelijk: -20 minuten bij 104.\n\nJe vraagt onderhoud wat er bij 102, 103 en 104 is gebeurd, en de maker van het bestand waarom 107 erin zit. Zelf iets invullen doe je niet.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'original',
          title: 'Het origineel bewaren',
          teach: [
            'Bewaar het bestand zoals je het kreeg, met de datum en je vraag erbij, en verander er niets in. Werk in een kopie. Haal je regels weg of vul je iets aan, schrijf dan op wat en waarom.\n\nZo kun je later uitleggen hoe je aan je getal kwam, en opnieuw beginnen als je te veel hebt weggegooid.',
          ],
          why: [
            'Een opgeschoond bestand zonder spoor kan niemand controleren, ook jijzelf niet na drie weken.',
          ],
          simpler: [
            'Denk aan een oude familiefoto die je wilt bijwerken. Je werkt op een kopie. Gaat er iets mis of vraagt iemand hoe hij eruitzag, dan heb je het origineel nog.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik heb de data al, IT heeft alles gestuurd.”',
      recall: [
        {
          kind: 'best',
          q: 'Je wilt weten hoeveel aansluitafspraken in mei niet zijn gehaald. Welke vraag aan de planner is het beste?',
          options: ['Alle afspraken van mei met elke kolom die het systeem heeft, dan zoek ik zelf uit wat ik nodig heb', 'Alle afspraken gepland in mei, ook geannuleerde: nummer, geplande en echte datum en status', 'Een uitdraai van mei met per week het percentage niet gehaalde afspraken', 'De lijst met niet gehaalde afspraken van mei, zoals je die elke maand voor het overleg klaarzet'],
          answer: 'Alle afspraken gepland in mei, ook geannuleerde: nummer, geplande en echte datum en status',
          close: 'Alle afspraken van mei met elke kolom die het systeem heeft, dan zoek ik zelf uit wat ik nodig heb',
          why: 'Je weet precies wat je wilt tellen, dus regels, periode, velden en filter kunnen vast. Alle kolommen vragen past als je nog niet weet wat je zoekt, maar laat open welke datum telt en wat meedoet. Een maandlijst of percentage is al gefilterd, dus je ziet niet wat eruit is gelaten.',
        },
        {
          q: 'Een uitdraai met de klachten van een kwartaal heeft 90 regels. De klantenservice zegt dat er ongeveer 300 binnenkwamen. Wat doe je?',
          options: ['Het percentage op die 90 regels uitrekenen, dat is een flinke steekproef', 'De 90 uit de uitdraai aanhouden, want een schatting is minder hard', 'Navragen wat de selectie meenam, zoals welke kanalen en welke statussen', 'Beide aantallen op de slide zetten, met een voetnoot over het verschil'],
          answer: 'Navragen wat de selectie meenam, zoals welke kanalen en welke statussen',
          why: 'Zo’n groot verschil wijst op iets wat buiten de selectie viel, bijvoorbeeld alle klachten per telefoon. Dan zijn die 90 geen steekproef, want één soort ontbreekt helemaal. Een percentage daarover zegt dus niets over de 300.',
        },
        {
          q: 'In je uitdraai staat een werkorder die volgens het systeem een dag vóór de melding al klaar was. Wat doe je ermee?',
          options: ['Apart zetten, navragen hoe dat kan en noteren wat je ermee doet', 'Meteen wissen, want zo’n regel hoort niet in een gemiddelde', 'Aan IT vragen dit te herstellen, en het intussen gewoon laten meetellen', 'De twee datums omdraaien, want dit is duidelijk een typfout geweest'],
          answer: 'Apart zetten, navragen hoe dat kan en noteren wat je ermee doet',
          why: 'De waarde kan niet kloppen, maar je weet nog niet wat er wel gebeurd is. Wissen of omdraaien is gokken.',
        },
        {
          q: 'Je haalde storingen uit het systeem en telde ze. Een week later vraagt een engineer waarom jij er 12 minder hebt dan hij. Wat helpt je het meest?',
          options: ['Je werkbestand, waaruit je de dubbele regels al netjes hebt weggehaald', 'Een verse uitdraai van vandaag, zodat de cijfers actueel zijn', 'De grafiek die je ervan maakte, want die hebben jullie al besproken', 'Het onaangeraakte bestand en je notitie van wat je hebt weggehaald'],
          answer: 'Het onaangeraakte bestand en je notitie van wat je hebt weggehaald',
          why: 'Daarmee laat je regel voor regel zien welke storingen je weghaalde en waarom. In je werkbestand zijn die al verdwenen. En het systeem kan in een week veranderd zijn, dus een verse uitdraai is niet meer wat jij telde.',
        },
      ],
      practice: [
        {
          q: 'Je krijgt een bestand met regels uit het systeem en wilt er een cijfer mee berekenen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Bewaar het bestand zoals je het kreeg', 'Controleer in een kopie het totaal en de lege en vreemde waarden', 'Reken met die gecontroleerde kopie je cijfer uit', 'Schrijf bij het cijfer wat je uit die kopie hebt weggelaten'],
          why: 'Bewaar eerst het origineel, anders kun je niet meer terug. Controleer vóór je rekent, want een dubbele of lege regel zit anders al in je cijfer. Pas daarna weet je wat je wegliet. Staat dat erbij, dan kan een ander je cijfer narekenen.',
        },
        {
          q: 'Je hebt een uitdraai van storingen in juni gesorteerd. Wat vraag je na voordat je rekent? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De kolommen staan in een andere volgorde dan je vroeg', 'Dertig regels hebben geen eindtijd', 'De machinenamen in de uitdraai staan in hoofdletters', 'Eén meldnummer staat er twee keer met dezelfde tijden in', 'De eerste regel is van drie weken vóór juni'],
          answers: ['Dertig regels hebben geen eindtijd', 'Eén meldnummer staat er twee keer met dezelfde tijden in', 'De eerste regel is van drie weken vóór juni'],
          why: 'Leeg, dubbel en buiten de periode veranderen je uitkomst. Kolomvolgorde en hoofdletters doen dat niet.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen netbeheerder stuurt een analist van IT je een bestand met “alle storingen van dit jaar”. Je teamleider wil vanmiddag de gemiddelde hersteltijd op een slide.',
        ask: 'Wat doe je, en wat zeg je tegen je teamleider?',
        model: 'Ik zou zeggen: dat cijfer krijg je vanmiddag, maar ik wil het eerst een halfuur controleren. Ik bewaar het bestand, vergelijk het aantal met het aantal dat de meldkamer kent, en zoek lege, dubbele en onmogelijke tijden. Vanmiddag krijg je het gemiddelde met één regel erbij: op hoeveel storingen het rust en hoeveel ik niet kon gebruiken.',
        rubric: [
          'Controleert totaal, randen en vreemde waarden vóór het rekenen',
          'Houdt het origineel apart',
          'Meldt erbij wat niet meetelt en waarom',
        ],
        pushback: {
          lines: [
            'Het komt rechtstreeks uit het systeem. Wat valt er te controleren?',
            'Gooi de rare regels gewoon weg, dan heb je een net cijfer.',
          ],
          model: 'Het systeem bewaart wat erin is gezet, ook fouten en dubbelingen. Weggooien kan, maar dan schrijf ik op hoeveel en waarom, en kijk ik of het vooral lange storingen zijn. Anders staat er straks een mooier cijfer dan wat de klant meemaakte. Een halfuur is genoeg voor die controle.',
          rubric: [
            'Legt uit waarom een systeem geen garantie is',
            'Wil weggelaten regels tellen en verklaren',
            'Houdt de controle haalbaar in tijd',
          ],
        },
      },
      sayIt: 'Vraag in 60 seconden hardop een uitdraai aan, met regels, periode, velden en filters.',
      terms: [
        { term: 'Filter', def: 'De voorwaarde die bepaalt welke regels wel en niet in een selectie komen.' },
        { term: 'Validiteit', def: 'Of een waarde kan bestaan; minuten onder nul zijn niet valide.' },
      ],
    },
    {
      id: 'perf.data.reconcile',
      gist: 'Leg twee lijsten regel voor regel naast elkaar, zoek de oorzaken van het verschil en spreek af welke bron leidt.',
      title: 'Twee systemen, twee cijfers',
      pre: [
        {
          q: 'Het planningssysteem telt 52 afgeronde klussen, de Excellijst van de teamleider 47. Je wilt weten waar het verschil vandaan komt. Wat doe je?',
          options: ['Het gemiddelde van de twee nemen en dat getal op het bord zetten', 'Afspreken dat het planningssysteem gelijk heeft, want dat is officieel', 'Uitzoeken welke klussen in de ene lijst staan en niet in de andere', 'Beide getallen tonen, zodat de lezer zelf kan kiezen welke klopt'],
          answer: 'Uitzoeken welke klussen in de ene lijst staan en niet in de andere',
          why: 'Het verschil is vijf, maar er kunnen meer klussen niet kloppen. Misschien mist de lijst er acht en het systeem drie. Leg je de klussen één voor één naast elkaar, dan zie je welke het zijn en waarom. Een gemiddelde of een officieel systeem vertelt je dat niet.',
        },
      ],
      parts: [
        {
          id: 'side',
          title: 'Naast elkaar leggen',
          teach: [
            'Twee totalen vergelijken vertelt alleen dát er een verschil is. Leg daarom de regels naast elkaar. Kies een sleutel: iets wat in beide lijsten hetzelfde is, zoals het ordernummer. Zoek dan per nummer of het in de andere lijst staat.\n\nOok bij gelijke totalen is dit nodig: een gemiste regel en een dubbele regel heffen elkaar op.',
            'Controleer vóór het koppelen vier dingen: gebruiken beide lijsten dezelfde definitie, periode, hetzelfde filter en hetzelfde verversmoment (wanneer de gegevens voor het laatst zijn opgehaald)? Zet die eerst gelijk. Wat daarna nog verschilt, vind je alleen in de regels.',
          ],
          why: [
            'Een regel die je kunt aanwijzen, kun je navragen bij iemand die het werk deed. Een totaal niet.',
            'De instellingen nakijken kost minuten en verklaart soms honderden regels tegelijk.',
          ],
          simpler: [
            'Denk aan twee mensen die na een feest de glazen tellen en allebei op dertig komen. Lopen ze glas voor glas na, dan blijkt de een een vaas te hebben meegeteld en een glas te hebben gemist.',
            'Denk aan twee klokken die niet gelijk lopen. Voor je gaat ruziën over wie te laat was, kijk je of ze op dezelfde tijd staan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'piles',
          title: 'Vier stapels',
          teach: [
            'Elke regel valt in één van vier stapels. Die bepaalt wat je doet.\n\nIn beide en gelijk: klaar.\nIn beide, maar verschillend: bijvoorbeeld een andere einddatum.\nAlleen in A.\nAlleen in B.\n\nNeem uit de andere drie stapels een paar regels en zoek de oorzaak, zoals te laat ingevoerd, dubbel geboekt of buiten het systeem om gedaan. Tel daarna per oorzaak en begin bij de grootste.',
          ],
          why: [
            'Elke stapel wijst naar een ander soort oorzaak. Door elkaar zie je alleen een lange lijst met verschillen.',
          ],
          simpler: [
            'Denk aan de was uitzoeken. Eerst de sokken die een paar vormen, dan de paren die niet goed bij elkaar passen, dan de losse van links en rechts.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verzonnen netbeheerder vergelijkt voor één maand het werkordersysteem (A) met de lijst van de meldkamer (B), op meldnummer. 180 nummers staan in beide met dezelfde eindtijd, 14 in beide met een andere eindtijd, 3 alleen in A en 22 alleen in B. Van die 22 zijn er 18 ’s nachts gemeld.',
            ask: 'Welke stapel pak je eerst, wat vermoed je en hoe controleer je dat?',
            reveal: 'Begin bij de 22 die alleen in B staan: het zijn er veel en ze hebben iets gemeen. Een vermoeden is dat er ’s nachts geen werkorder wordt gemaakt. Neem er vijf en vraag het de nachtploeg. Daarna komen de 14 met een andere eindtijd. De totalen, 197 tegen 216, hadden je niet verteld waar je moest kijken.',
          },
          pictures: [
            { id: 'perf.data.reconcile.piles', alt: 'Tabel met de vier stapels en wat je bij elke stapel doet: in beide en gelijk, in beide maar verschillend, alleen in A, alleen in B.' },
          ],
          ask: ['r1', 'c0', 'c2'],
        },
        {
          id: 'leads',
          title: 'Welke bron leidt',
          teach: [
            'Kies per besluit de leidende bron, niet één winnaar voor alles. Voor de betaling aan een aannemer telt de afgetekende werkbon. Voor de planning van morgen telt het planbord, omdat dat vandaag is bijgewerkt. Vraag per bron: wie voert in, op welk moment, en wat staat er voor die persoon op het spel?\n\nSchrijf de keuze op, met de reden.',
          ],
          why: [
            'Een bron kan goed genoeg zijn voor het ene gebruik en te laat of te grof voor het andere.',
          ],
          simpler: [
            'Denk aan de weg naar een afspraak. Voor de afstand kijk je op de kaart, voor de file van nu op je telefoon. Geen van beide is altijd de beste.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'excel',
          title: 'Het Excel-lijstje',
          teach: [
            'Vaak houdt iemand een eigen lijstje bij “omdat het systeem niet klopt”. Verbied dat niet meteen. Vraag wat erin staat dat het systeem mist, zoals de reden van een vertraging, spoedklussen of een afspraak met de klant.\n\nDaarna kies je. Het veld komt in het systeem, het lijstje wordt officieel met een eigenaar, of het stopt omdat niemand er iets mee besluit.',
          ],
          why: [
            'Niemand houdt voor zijn plezier een extra lijst bij. Die lijst laat zien wat in het systeem niet past.',
          ],
          simpler: [
            'Denk aan een briefje op de koelkast naast de gedeelde agenda. Voor je het weggooit, vraag je wat erop staat dat niet in de agenda kan.',
          ],
          ask: ['r3'],
        },
        {
          id: 'gap',
          title: 'Wanneer een verschil mag',
          teach: [
            'Niet elk verschil hoeft weg. Is de oorzaak bekend, is het klein naast wat er op het spel staat en verandert het je besluit niet, noteer het dan bij het cijfer en ga door. Spreek af boven welke grens je opnieuw kijkt.\n\nEen geval met een veiligheidsrisico zoek je wel uit, hoe klein het verschil ook is.',
          ],
          why: [
            'Uitzoeken kost uren die niet naar het werk gaan, en sommige verschillen veranderen niets aan wat je doet.',
          ],
          simpler: [
            'Denk aan je kleingeld. Mis je een paar cent, dan ga je niet de hele avond zoeken. Mis je je huissleutel, dan wel, ook al is het maar één ding.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Welke regels staan in het ene systeem en niet in het andere?”',
      recall: [
        {
          q: 'Twee systemen tellen allebei 40 storingen in mei. Een collega zegt dat ze dus overeenkomen. Wat zeg je?',
          options: ['Dat weet je pas als dezelfde meldnummers in beide lijsten staan', 'Akkoord, bij gelijke totalen hoef je regels niet meer te vergelijken', 'Ja, als beide systemen op hetzelfde moment zijn ververst', 'Ja, als de monteurs zelf ook op 40 storingen uitkomen'],
          answer: 'Dat weet je pas als dezelfde meldnummers in beide lijsten staan',
          why: 'Gemiste en dubbele regels kunnen elkaar opheffen. Alleen per nummer zie je of het dezelfde storingen zijn.',
        },
        {
          kind: 'best',
          q: 'Na het vergelijken staan 30 klussen wel in de lijst van de aannemer en niet in jullie systeem. Wat is de beste volgende stap?',
          options: ['De 30 in het systeem zetten, dan zijn de totalen gelijk', 'Een paar van de 30 navragen om te zien wat ze gemeen hebben', 'De 30 stuk voor stuk tot op de bodem uitzoeken voor je iets meldt', 'Ze buiten de telling houden, want jullie systeem is de officiële bron'],
          answer: 'Een paar van de 30 navragen om te zien wat ze gemeen hebben',
          close: 'De 30 stuk voor stuk tot op de bodem uitzoeken voor je iets meldt',
          why: 'Een kleine greep uit de stapel wijst vaak al de oorzaak aan, en die kun je dan voor alle 30 oplossen. Alles uitzoeken past als het er maar een paar zijn, of als de greep geen gedeelde oorzaak laat zien.',
        },
        {
          q: 'Na een storing wil de directie weten hoe laat klanten weer stroom hadden. De meter in het net zegt 14:10. De werkorder is om 15:05 op “klaar” gezet. Welke tijd geef je door?',
          options: ['15:05, want de werkorder is de officiële administratie', '15:05, want pas toen was de storing helemaal klaar', 'Allebei, met erbij dat de twee systemen elkaar tegenspreken', '14:10, want die tijd is in het net zelf gemeten'],
          answer: '14:10, want die tijd is in het net zelf gemeten',
          why: 'De directie vraagt wanneer klanten weer stroom hadden, en dat zie je in het net. De monteur ruimde daarna misschien nog op en vulde toen pas de werkorder in. Die zegt dus wanneer de klus is afgemeld; voor de rekening van de aannemer is dat juist de goede bron. De systemen spreken elkaar niet tegen: ze meten iets anders.',
        },
        {
          q: 'Een planner houdt naast het systeem een eigen lijst met spoedklussen bij. Zijn manager wil die verbieden. Wat raad je aan?',
          options: ['Eerst bij IT navragen of het systeem klopt, en de lijst dan verbieden', 'De lijst voortaan als bron nemen, want hij kent het werk', 'Eerst nagaan wat erin staat dat hij in het systeem niet kwijt kan', 'De lijst laten bestaan en er niet naar vragen, zolang het werk loopt'],
          answer: 'Eerst nagaan wat erin staat dat hij in het systeem niet kwijt kan',
          why: 'Pas als je weet wat de lijst opvangt, kun je kiezen: veld toevoegen, lijst officieel maken of stoppen.',
        },
        {
          q: 'De telling in het magazijn en die in het systeem verschillen elke maand een paar goedkope boutjes. De oorzaak is bekend. Wat is verstandig?',
          options: ['Maandelijks de boutjes uitzoeken tot de telling en het systeem gelijk zijn', 'Noteren met de oorzaak en een grens afspreken waarboven je opnieuw kijkt', 'De voorraad in het systeem zonder melding gelijktrekken met de telling', 'Stoppen met tellen, omdat er toch maand na maand hetzelfde uitkomt'],
          answer: 'Noteren met de oorzaak en een grens afspreken waarboven je opnieuw kijkt',
          why: 'Het verschil is bekend en klein en verandert geen besluit. De grens zorgt dat je merkt wanneer dat niet meer zo is.',
        },
      ],
      practice: [
        {
          q: 'Je vergelijkt twee lijsten met orders. Lijst A komt uit het werkordersysteem, lijst B houdt de teamleider zelf bij. Je verdeelt de orders in stapels om te zien waar het verschil zit. In welke stapel hoort elke order?',
          kind: 'match',
          pairs: [
            ['Order 12: in A klaar op 3 mei, in B op 4 mei', 'In beide, verschillend'],
            ['Order 15: in A en in B klaar op 6 mei', 'In beide en gelijk'],
            ['Order 17: staat in A, maar niet in B', 'Alleen in A'],
            ['Order 18: staat in B, maar niet in A', 'Alleen in B'],
          ],
          why: 'Kijk eerst of het nummer in beide lijsten staat, en vergelijk dan pas de datum. Elke stapel heeft een eigen soort oorzaak. Alleen in B: iemand vergat de order te boeken. In beide maar verschillend: een van de twee datums klopt niet.',
        },
        {
          q: 'Twee systemen geven een ander cijfer over hetzelfde. Je moet kiezen op welke van de twee het team een besluit neemt. Welke vragen helpen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wie voert het in, en op welk moment?', 'Welk systeem geldt als het officiële?', 'Past de bron bij wat het besluit vraagt?', 'Wat staat er voor de invoerder op het spel?', 'Welke bron geeft het gunstigste cijfer?'],
          answers: ['Wie voert het in, en op welk moment?', 'Past de bron bij wat het besluit vraagt?', 'Wat staat er voor de invoerder op het spel?'],
          why: 'Wie pas na een week invult, of zelf op het cijfer wordt beoordeeld, zit er sneller naast. En een bron die iets anders meet dan je moet besluiten, helpt niet. Dat een systeem officieel is of een mooi cijfer geeft, zegt niet dat het cijfer klopt.',
        },
        {
          q: 'Het planningssysteem en de lijst van de teamleider tellen niet evenveel klussen. Je wilt weten waar het verschil vandaan komt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Kijk of beide lijsten dezelfde periode en hetzelfde filter hebben', 'Zoek in beide lijsten de regels met hetzelfde klusnummer bij elkaar', 'Verdeel de regels daarna in vier stapels: gelijk, verschillend, alleen in de ene lijst, alleen in de andere', 'Zoek per stapel de oorzaken en tel ze'],
          why: 'Gaan de lijsten over een andere periode, dan verschillen ze vanzelf en is verder zoeken zinloos. Pas als regels per klusnummer naast elkaar liggen, zie je in welke stapel ze horen. En per stapel zoek je naar één soort oorzaak, in plaats van naar alles tegelijk.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen onderdelenfabrikant zegt het ERP (het bedrijfssysteem) dat 91% van de orders op tijd was. De lijst van de expeditiechef zegt 78%. Beide staan op de agenda van het overleg.',
        ask: 'Wat stel je voor aan de productieleider?',
        model: 'Ik zou zeggen: laten we in dit overleg nog niet kiezen. Ik controleer eerst of beide lijsten dezelfde periode, hetzelfde filter en dezelfde afgesproken datum gebruiken. Daarna leg ik de orders van vorige maand op ordernummer naast elkaar en zoek ik per stapel een paar oorzaken. Volgende week kunnen we per gebruik zeggen welke bron leidt, en wat het lijstje vangt dat het ERP mist.',
        rubric: [
          'Vergelijkt per order in plaats van tussen twee percentages te kiezen',
          'Controleert eerst periode, filter en definitie',
          'Belooft een keuze per besluit, met de reden',
        ],
        pushback: {
          lines: [
            'Het ERP is de officiële bron. Die 78% is iemands privélijstje.',
            'We kunnen toch gewoon 85% aanhouden tot IT het oplost?',
          ],
          model: 'Het ERP blijft misschien leidend, maar dan wil ik weten waarom die lijst 13 punten lager uitkomt. Misschien meet de chef tegen de datum die de klant vroeg. Een middenweg van 85% klopt voor niemand en verbergt het verschil. Geef me een week en de orders van één maand.',
          rubric: [
            'Neemt de lijst serieus als aanwijzing',
            'Wijst een middeling af met een reden',
            'Vraagt om een beperkte, concrete periode',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je twee cijfers die elkaar tegenspreken uit elkaar haalt.',
      terms: [
        { term: 'Sleutel', def: 'Een gegeven dat in beide lijsten hetzelfde is en waarmee je regels koppelt, zoals een ordernummer.' },
        { term: 'Leidende bron', def: 'De bron waarvan je afspreekt dat zij telt voor een bepaald besluit.' },
      ],
    },
    {
      id: 'perf.data.corrections',
      gist: 'Corrigeren is goed, stil veranderen niet: spreek af tot wanneer, door wie en met welk zichtbaar spoor.',
      title: 'Wie mag een cijfer aanpassen?',
      pre: [
        {
          q: 'Een week na het overleg ontdekt een teamleider dat drie storingen dubbel zijn geteld. Wat hoort er te gebeuren?',
          options: ['Het oude cijfer laten staan, want het is al besproken en ook gebruikt', 'De telling verbeteren en zichtbaar maken wat er veranderde en waarom', 'De dubbele regels stil verwijderen, zodat het systeem weer klopt', 'Het verschil verrekenen met het cijfer van de week die nu loopt'],
          answer: 'De telling verbeteren en zichtbaar maken wat er veranderde en waarom',
          why: 'Verbeter je het stil, dan ziet iemand een ander getal dan in zijn verslag en vertrouwt hij het cijfer niet meer. Staat erbij wat er veranderde en waarom, dan kan iedereen het volgen. Verreken je het met deze week, dan kloppen er twee weken niet.',
        },
      ],
      parts: [
        {
          id: 'normal',
          title: 'Corrigeren is normaal',
          teach: [
            'Fouten ontdek je vaak later: een dubbele regel, een klus in de verkeerde week, een eindtijd die uit het hoofd is ingevuld. Corrigeren is dan goed werk.\n\nHet gevaar zit in stil veranderen. Ziet iemand dat het cijfer van vorige week ineens anders is, zonder uitleg, dan gaat hij ook aan de andere cijfers twijfelen.',
          ],
          why: [
            'Vertrouwen ontstaat doordat je kunt nagaan wat er is gebeurd. Dat een cijfer nooit verandert, betekent nog niet dat het klopt.',
          ],
          simpler: [
            'Denk aan een afschrift van de bank. Een teruggedraaide betaling is niet erg, je ziet haar staan. Een saldo dat zomaar anders is, maakt je wel ongerust.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rules',
          title: 'Tot wanneer en door wie',
          teach: [
            'Spreek drie dingen af: tot wanneer een week nog gewoon verbeterd kan worden, bijvoorbeeld tot dinsdag daarna, wie dat doet en aan wie je het meldt. Na dat sluitmoment kan het nog, maar met een reden en een melding.\n\nLaat het niet alleen over aan degene die op het cijfer wordt beoordeeld. Een tweede persoon controleert de wijziging voordat die erin gaat.',
            'In grotere organisaties heeft elk soort gegeven een data-eigenaar: de manager die beslist wat het betekent en wie erop let dat het klopt. De module Data en digitale productie gaat daarop in bij data-eigenaarschap. Jouw afspraken over corrigeren leg je bij die persoon neer, als die er is.',
          ],
          why: [
            'Een sluitmoment zorgt dat mensen over hetzelfde getal praten. Een tweede paar ogen beschermt de beoordeelde ook tegen verdenking.',
            'Een afspraak zonder iemand die erover gaat, verwatert zodra het een keer lastig wordt.',
          ],
          simpler: [
            'Denk aan de uitslag van een wedstrijd. De speler mag zeggen dat de telling niet klopt, maar iemand anders past het scorebord aan.',
            'Denk aan een gedeelde keuken met één persoon die beslist wat waar staat. Wil je de indeling veranderen, dan spreek je dat met die persoon af.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verzonnen onderdelenfabrikant. De teamleider onderhoud wordt beoordeeld op het aandeel klussen dat op tijd klaar is. Hij kan zelf einddatums wijzigen, ook van maanden terug, en de oude datum verdwijnt dan. De controller vertrouwt het cijfer niet meer.',
            ask: 'Welke afspraken stel je voor, en hoe leg je ze voor aan de teamleider?',
            reveal: 'Stel een sluitmoment per week voor, daarna alleen wijzigen met een reden. De oude datum blijft zichtbaar, met wie en wanneer. De planner controleert de verzoeken van de teamleider en voert ze door. Zeg erbij dat het hem beschermt: als iemand twijfelt, kan hij laten zien wat er is gebeurd. De controller krijgt elke week de lijst met wijzigingen.',
          },
          ask: ['r1', 'c1'],
        },
        {
          id: 'trace',
          title: 'Een zichtbaar spoor',
          teach: [
            'Laat bij elke correctie een spoor achter. Leg daarvoor vijf dingen vast, elk in een eigen veld: oude waarde, nieuwe waarde, wie, wanneer en waarom. De oude waarde haal je niet weg. Bij het cijfer staat een korte noot: “week 12 van 31 naar 28 storingen: dubbele meldingen”. In dit voorbeeld deed de planner van dienst de correctie op 26 maart.\n\nDeze afspraken over corrigeren zijn goede praktijk. Ze zijn niet met proeven bewezen.',
          ],
          why: [
            'Met oud en nieuw naast elkaar kan iedereen zelf zien hoe groot de wijziging was en welke kant ze op ging.',
          ],
          simpler: [
            'Denk aan een doorgestreept bedrag op een bon met een paraaf ernaast. Je leest nog wat er stond, wat er nu staat en wie het heeft veranderd.',
          ],
          pictures: [
            { id: 'perf.data.corrections.trace', alt: 'Tabel met één correctie: oude waarde, nieuwe waarde, wie, wanneer en waarom, elk op een eigen regel.' },
          ],
          ask: ['r2'],
        },
        {
          id: 'justfix',
          title: '“Pas het even aan”',
          teach: [
            'Een uur voor het overleg zegt een manager: “Zet die klus even op vorige week, dan staan we op groen.” Zeg niet alleen nee. Vraag wat er echt gebeurd is en kijk het na. Klopt de datum niet, dan corrigeer je volgens de afspraak. Klopt hij wel, dan blijft het cijfer rood en help je met een korte toelichting die de manager in het overleg kan gebruiken.',
          ],
          why: [
            'De manager wil vaak vooral niet overvallen worden. Een goede toelichting geeft dat, zonder dat het getal onwaar wordt.',
          ],
          simpler: [
            'Denk aan een vriend die vraagt of je wilt zeggen dat hij op tijd was. Je kijkt samen hoe laat het echt was en helpt hem het uit te leggen.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Kun je dat cijfer nog even aanpassen voor het overleg?”',
      recall: [
        {
          q: 'Het cijfer van vorige week staat vandaag drie punten hoger dan in het overleg van toen, zonder toelichting. Wat is het grootste risico?',
          options: ['Het team krijgt een somberder beeld van vorige week', 'Het besluit van vorige week moet opnieuw worden genomen en vastgelegd', 'Mensen gaan ook twijfelen aan de cijfers die niet zijn veranderd', 'De trendlijn over het kwartaal is door die drie punten niet te lezen'],
          answer: 'Mensen gaan ook twijfelen aan de cijfers die niet zijn veranderd',
          why: 'Wie niet kan zien waarom een getal verschoof, weet ook niet welke andere getallen kunnen verschuiven.',
        },
        {
          q: 'Een regiomanager wordt afgerekend op de hersteltijd en wil als enige de tijden kunnen corrigeren. Wat is het beste voorstel?',
          options: ['Hij doet voorstellen, en een ander controleert ze en voert ze door', 'Akkoord, hij kent de storingen en wordt op het cijfer aangesproken', 'Niemand verandert de tijden achteraf, dan kan er geen discussie ontstaan', 'IT voert de wijziging in die hij aanlevert, dan komt hij niet in het systeem'],
          answer: 'Hij doet voorstellen, en een ander controleert ze en voert ze door',
          why: 'Zijn kennis blijft nodig, maar niet als enige. Alles bevriezen laat bekende fouten staan. Wie alleen invoert wat hij aanlevert, controleert niets.',
        },
        {
          q: 'Een planner verandert in het systeem het tijdstip waarop een stroomstoring voorbij was. Later moet iedereen kunnen nagaan wat er is gebeurd. Wat leg je daarvoor vast? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De eindtijd van vóór de wijziging', 'De kleur die het cijfer daarna krijgt', 'Wie het wijzigde en op welke dag', 'De reden van de wijziging', 'Het oordeel over de monteur van de storing', 'De eindtijd van na de wijziging'],
          answers: ['De eindtijd van vóór de wijziging', 'Wie het wijzigde en op welke dag', 'De reden van de wijziging', 'De eindtijd van na de wijziging'],
          why: 'In het spoor staan oud en nieuw, wie, wanneer en waarom. De kleur van het cijfer en een beoordeling horen er niet bij.',
        },
        {
          q: 'Voor de kwartaalrapportage wil een manager drie klachten als “vraag” laten boeken: “Het waren geen echte klachten.” Wat zeg je?',
          options: ['Laten we ze samen nalopen, en dan beslis jij welke klachten meetellen', 'Goed, jij kent die klachten beter dan ik, dus ik boek ze vandaag nog om', 'Ik boek ze niet om en laat de directie weten dat je dat aan mij vroeg', 'Laten we ze toetsen aan onze definitie van een klacht en dat vastleggen'],
          answer: 'Laten we ze toetsen aan onze definitie van een klacht en dat vastleggen',
          why: 'Misschien heeft de manager gelijk. Dat toets je aan de afspraak, en de uitkomst is daarna te volgen. Laat je de manager beslissen, dan bepaalt iemand met belang het cijfer.',
        },
      ],
      practice: [
        {
          q: 'Je manager vraagt over een klus die als deze week klaar in het systeem staat: “Zet die even op vorige week.” Zet in de goede volgorde wat je doet.',
          kind: 'order',
          items: ['Vraag wanneer de klus volgens de betrokkenen echt klaar was', 'Kijk bij de bron of dat antwoord klopt', 'Verander de datum alleen als die daaruit fout blijkt', 'Schrijf voor het overleg op wat je deed en waarom'],
          why: 'Je manager kan gelijk hebben, dus vraag eerst wat er gebeurde. De bron laat zien of dat antwoord klopt, en pas dan weet je of de datum fout is. Opschrijven kan als je weet wat je deed. Schuif je meteen, dan verandert een cijfer omdat iemand erom vraagt.',
        },
        {
          q: 'Elke dinsdag worden de cijfers van de vorige week definitief gemaakt. Op donderdag blijkt een storing in de verkeerde week te staan. Wat doe je?',
          options: ['Laten staan, want na dinsdag ligt het getal nu eenmaal vast', 'Meteen verplaatsen, want voor één storing hoef je niemand te berichten', 'Alsnog verbeteren, met de reden en een bericht aan wie het cijfer leest', 'Alsnog verbeteren, en de reden in je eigen aantekeningen zetten'],
          answer: 'Alsnog verbeteren, met de reden en een bericht aan wie het cijfer leest',
          why: 'Ook een definitief cijfer verbeter je als er een fout in zit. Maar anderen hebben het oude getal misschien al in een verslag gezet. Horen zij niets, dan lopen er twee getallen rond. Een notitie voor jezelf lost dat niet op.',
        },
      ],
      situation: {
        scene: 'Bij een verzonnen netbeheerder belt de afdelingsmanager je een uur voor het overleg: “Die storing van zondagnacht valt eigenlijk in vorige week. Verplaats hem even, dan zitten we onder de norm.”',
        ask: 'Wat zeg je, en wat doe je in dat uur?',
        model: 'Ik zou zeggen dat ik het meteen nakijk. Ik zoek bij de meldkamer op wanneer de melding binnenkwam en welke afspraak geldt voor de weekgrens. Hoort hij in vorige week, dan verplaats ik hem met reden en noot. Hoort hij in deze week, dan blijft hij staan en krijg je van mij twee zinnen over wat er gebeurde en wat de ploeg eraan doet.',
        rubric: [
          'Zegt geen ja of nee voordat de feiten zijn nagekeken',
          'Houdt zich aan de afgesproken grens en laat een spoor achter',
          'Biedt de manager een toelichting voor het overleg',
        ],
        pushback: {
          lines: [
            'Het is één storing. Niemand die dat merkt.',
            'Ik ben je manager. Ik neem de verantwoordelijkheid.',
          ],
          model: 'Dat snap ik, en wat we erover zeggen is aan jou. Maar het tijdstip van de melding ligt vast, daar kunnen we allebei niets aan veranderen. Als het later uitkomt, gaan mensen ook aan onze andere cijfers twijfelen. Ik zet het echte cijfer neer, met twee zinnen waarmee je in het overleg kunt uitleggen wat er gebeurde.',
          rubric: [
            'Blijft rustig en zonder verwijt',
            'Legt het risico voor het vertrouwen uit',
            'Onderscheidt het besluit van de manager van de feiten',
          ],
        },
      },
      sayIt: 'Zeg in 60 seconden tegen een manager waarom je een cijfer niet zomaar aanpast, en wat je wel voor hem doet.',
      terms: [
        { term: 'Sluitmoment', def: 'Het afgesproken moment waarna een periode alleen nog met reden en melding wordt gewijzigd.' },
        { term: 'Spoor', def: 'De vastlegging van een wijziging: oude waarde, nieuwe waarde, wie, wanneer en waarom.' },
      ],
    },
  ],
};

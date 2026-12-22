// perf.conversation (Nederlands, concept): onderwerp C3 Afspraken en aanspreken, vier niveaus.
// Basis (owner): van wie is deze actie. Werkkennis (agree): een afspraak die houdt. Gevorderd (promise): niet nagekomen.
// Expert (peers): een team dat elkaar aanspreekt, en jij stapt terug.
export default {
  lessons: [
    {
      id: 'perf.conversation.owner',
      gist: 'Geef elke actie één naam, één dag en iets wat je kunt zien als hij af is.',
      title: 'Van wie is deze actie?',
      pre: [
        {
          q: 'Aan het eind van een overleg zegt iemand: “We kijken ernaar.” Wat gebeurt er waarschijnlijk mee?',
          options: ['Niemand doet het, omdat ieder denkt dat een ander het doet', 'De teamleider pakt het vanzelf op, want hij zat erbij', 'Het wordt sneller gedaan, omdat het overleg de actie al kent', 'Het komt vanzelf terug op het bord bij het volgende overleg'],
          answer: 'Niemand doet het, omdat ieder denkt dat een ander het doet',
          why: 'Zonder naam voelt niemand zich aangesproken. Het woord “we” klinkt als samen, maar er is niemand die morgen begint.',
        },
      ],
      parts: [
        {
          id: 'we',
          title: '“We pakken het op”',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Je zit bij het dagoverleg; de mensen werken niet voor jou. De teamleider verdeelt het werk.\n\n“We pakken het op” klinkt goed, maar er staat geen naam bij. Ieder kan denken dat een ander het doet.',
            'Je mag er wel naar vragen, ook als gast. De zin die je in het overleg zegt: “Wie zorgt dat dit gebeurt?” Vraag het rustig, als vraag en niet als verwijt.',
          ],
          why: [
            'Een actie zonder naam blijft liggen tot iemand hem toevallig ziet. In de tussentijd gelooft iedereen dat het geregeld is.',
            'Een vraag over de actie beschuldigt niemand. Ze maakt zichtbaar wat er ontbreekt, en de groep vult het zelf in.',
          ],
          simpler: [
            'Denk aan een studentenhuis. “We moeten de vuilnis buiten zetten” levert een volle keuken op. “Zet jij hem vanavond buiten?” niet.',
            'Denk aan een etentje met vrienden. Iedereen zegt dat er nog wijn gehaald moet worden. Pas als iemand vraagt wie het doet, gaat er iemand.',
          ],
          ask: ['r0'],
        },
        {
          id: 'day',
          title: 'Eén naam, één dag',
          teach: [
            'Een actie heeft drie dingen: één naam, één dag en iets wat je kunt zien als hij af is. Niet “Sara en Mark”, want dan wacht de een op de ander. Niet “snel”, maar een dag.',
            '“Iets wat je kunt zien” is bijvoorbeeld een lijst op het bord of een onderdeel op de plank. De zin die je in het overleg zegt: “Wat ligt er donderdag?”',
          ],
          why: [
            'Met twee namen is niemand echt de eigenaar. Met een dag weet de ander wanneer hij moet beginnen, en jij wanneer je kunt kijken.',
            'Iets zichtbaars voorkomt een discussie over of het klaar is. Je kijkt er samen naar in plaats van erover te praten.',
          ],
          simpler: [
            'Denk aan een pakje. “Het komt binnenkort” helpt je niet. “Donderdag bij de voordeur” wel, want dan weet je waar je moet kijken.',
            'Denk aan een verjaardagstaart. Als twee mensen hem zouden halen, staan er nul of twee taarten. Eén persoon, één dag, en hij staat er.',
          ],
          ask: ['r1', 'c1', 'c2'],
        },
        {
          id: 'arrange',
          title: 'Zorgen dat, of zelf doen',
          teach: [
            'De eigenaar zorgt dat het gebeurt. Hij hoeft het niet zelf te doen: hij mag een collega vragen, iets bestellen of een ander laten helpen. Hij is wel degene die weet hoe het ervoor staat.',
            'Meer over eigenaren staat in Plannen (Rollen en de sponsor) en in Uitvoeren (Issues bijhouden en oplossen). De zin in het overleg: “Jij zorgt ervoor; wie doet het werk?”',
          ],
          why: [
            'Wie denkt dat eigenaar zijn betekent alles zelf doen, zegt liever niets. Dan blijft de actie zonder naam.',
            'Eén persoon die de stand weet, is genoeg om niet te hoeven rondbellen. Het werk zelf mag verdeeld worden.',
          ],
          simpler: [
            'Denk aan het regelen van een uitje. Eén persoon zorgt dat er een bus is, maar hij rijdt hem niet zelf.',
            'Denk aan een lekkende kraan in een huurhuis. Jij zorgt dat hij gemaakt wordt; de loodgieter doet het eigenlijke werk.',
          ],
          ask: ['r2', 'c0', 'c3'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: vier vage acties',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Een dagoverleg in een werkplaats. Aan het eind staan er vier vage acties op het bord. Met de teamleider maak je ze concreet; in de tabel staat per actie vaag en duidelijk.\n\nVaag: “Voorraad checken.” Duidelijk: “Kees telt de lagers, donderdag, aantal op het bord.”\nVaag: “Planning bellen.” Duidelijk: “Sara belt de planning, vandaag, nieuwe datum op de bon.”\nVaag: “Instructie maken.” Duidelijk: “Mark zorgt voor de instructie, vrijdag, bij de machine.”\nVaag: “Er even naar kijken.” Duidelijk: “Ahmed test de pomp, morgen, uitslag in het logboek.”\n\nOf de actie daarna ook geholpen heeft, staat in de les “Acties die echt dicht gaan”.',
          },
          pictures: [
            {
              id: 'perf.conversation.owner.table',
              alt: 'Tabel met vier acties: in de ene kolom vaag, in de andere duidelijk met naam, dag en zichtbaar resultaat.',
            },
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Daar hadden we het toch over? Ik dacht dat jij het deed.”',
      recall: [
        {
          q: 'De teamleider zegt aan het eind: “Dat moeten we echt even regelen.” Je mag meedenken. Wat zeg je?',
          options: ['“Goed punt. Ik noteer het, klaar.”', '“Goed punt. Ik pak het wel zelf op, dan is het geregeld.”', '“Goed punt. Wiens naam komt er bij die actie te staan?”', '“Goed punt. Volgende week kijken we er nog eens samen naar in het overleg.”'],
          answer: '“Goed punt. Wiens naam komt er bij die actie te staan?”',
          why: 'Op de lijst zetten geeft nog geen eigenaar. Neem je het zelf, dan doet de consultant het werk van de ploeg. Uitstellen laat het liggen.',
        },
        {
          q: 'Op het bord staat: “Sara en Mark: pompen nakijken, deze week.” Wat verander je als eerste?',
          options: ['Er een derde naam bij zetten, zodat er genoeg handen aan de pompen zijn', 'Het woord “pompen” uitschrijven met de types erbij', 'De actie bovenaan het bord zetten, zodat iedereen die ziet en er iets mee doet', 'Eén naam kiezen, een dag noemen en wat er dan te zien is'],
          answer: 'Eén naam kiezen, een dag noemen en wat er dan te zien is',
          why: 'Met twee namen wacht de een op de ander. Een type erbij of een hogere plek verandert niet wie begint en wanneer.',
        },
        {
          q: 'Kees zegt: “Ik kan geen eigenaar zijn, ik kan die pomp zelf niet maken.” Wat zeg je?',
          options: ['“Dan zoeken we iemand in de ploeg die hem wel zelf kan repareren.”', '“Repareren hoeft niet. Kun jij zorgen dat het gebeurt en weten hoe het staat?”', '“Snap ik. Dan zet ik mijn eigen naam er zolang bij.”', '“Kom op, met wat moeite krijg je dat zelf wel voor elkaar, dan is het klaar.”'],
          answer: '“Repareren hoeft niet. Kun jij zorgen dat het gebeurt en weten hoe het staat?”',
          why: 'Een eigenaar regelt en weet de stand. Jouw naam erbij haalt het uit de ploeg, en aandringen maakt van een vraag een verwijt.',
        },
        {
          q: 'Welke regels zijn duidelijk genoeg om te controleren? Kies alles wat klopt.',
          kind: 'all',
          options: ['“Kees telt de filters, woensdag, aantal op het bord.”', '“De ploeg denkt in het overleg aan de filters.”', '“Sara zorgt voor de nieuwe sticker, vrijdag, op de machine.”', '“Filters worden zo snel mogelijk nagekeken.”', '“Mark en Ahmed regelen de levering.”'],
          answers: ['“Kees telt de filters, woensdag, aantal op het bord.”', '“Sara zorgt voor de nieuwe sticker, vrijdag, op de machine.”'],
          why: 'Die twee hebben één naam, een dag en iets om te zien. “De ploeg”, “zo snel mogelijk” en twee namen laten open wie en wanneer.',
        },
      ],
      practice: [
        {
          q: 'In het dagoverleg zegt Sara: “Dat doen we even.” De teamleider kijkt naar jou. Wat zeg je?',
          options: ['“Zeg eens duidelijk wat je bedoelt, met zo’n actie kunnen we niets.”', '“Prima, dan komt die actie vanzelf goed.”', '“Daar bemoei ik me niet mee, het is jullie eigen overleg.”', '“Wie van jullie is daar de eigenaar van?”'],
          answer: '“Wie van jullie is daar de eigenaar van?”',
          why: 'Scherpe toon maakt Sara verdedigend, en aannemen dat het goed komt laat de actie zonder naam. Wegkijken helpt de teamleider niet.',
        },
        {
          q: 'Mark antwoordt: “Ik wel, maar ik weet niet wanneer het lukt.” Wat zeg je nu?',
          options: ['“Kies een dag waarop je iets kunt laten zien, ook als het nog niet af is.”', '“Geen probleem, doe het gewoon wanneer je er tijd voor hebt, we zien het wel.”', '“Dan moet de actie morgen klaar, anders schuift hij.”', '“Dan kan iemand anders de actie beter doen, iemand die wel een dag weet.”'],
          answer: '“Kies een dag waarop je iets kunt laten zien, ook als het nog niet af is.”',
          why: 'Zonder dag komt er niets. Een opgelegde dag of een wissel van eigenaar haalt de keuze bij Mark weg, die de agenda kent.',
        },
        {
          q: 'Koppel elke vage zin aan wat eraan ontbreekt.',
          kind: 'match',
          pairs: [
            ['“We regelen een nieuwe kar.”', 'Een naam'],
            ['“Kees belt de leverancier.”', 'Een dag'],
            ['“Sara kijkt vrijdag naar de instructie.”', 'Iets om te zien'],
            ['“Zo snel mogelijk opruimen.”', 'Alle drie'],
          ],
          why: 'Elke actie heeft een naam, een dag en iets zichtbaars nodig. Wat ontbreekt, vraag je hardop.',
        },
        {
          q: 'De teamleider zegt: “Jij hebt het gezien, zet jouw naam er maar bij.” Het is werk voor zijn ploeg. Wat zeg je?',
          options: ['“Prima, dan regel ik het zelf, ik weet er toch al wat van.”', '“Dat doe ik niet, het is werk van jouw ploeg en niet van mij.”', '“Ik help graag meedenken. Wie uit jouw ploeg zorgt ervoor?”', '“Zet ons allebei als naam neer, dan zien we wel wie de actie doet en wanneer.”'],
          answer: '“Ik help graag meedenken. Wie uit jouw ploeg zorgt ervoor?”',
          why: 'Zet jij je naam neer, dan stopt de ploeg met kijken. Hard weigeren kost goodwill, en met twee namen is niemand eigenaar.',
        },
      ],
      situation: {
        scene: 'Je zit als junior consultant bij het dagoverleg van een onderhoudsploeg. Teamleider Ingrid sluit af met: “Die trillende ventilator, daar kijken we naar.” Niemand schrijft iets op.',
        ask: 'Wat zeg je?',
        model: '“Voor we afsluiten: wie zorgt dat iemand naar die ventilator kijkt, en wat ligt er donderdag?” Ik kijk Ingrid aan, zij verdeelt. Zegt iemand ja, dan herhaal ik het in één zin en schrijft die persoon het op het bord.',
        rubric: [
          'Vraagt om een naam en een dag',
          'Vraagt wat er dan te zien is',
          'Laat de teamleider en de ploeg zelf kiezen',
        ],
        pushback: {
          lines: [
            'Dat hoeft toch niet allemaal zo officieel?',
            'We weten heus wel wie dat doet.',
          ],
          model: 'Het hoeft niet officieel, één regel op het bord is genoeg. Als iedereen het al weet, kost het tien seconden om de naam erbij te zetten. En wie er morgen niet was, ziet het dan ook.',
          rubric: [
            'Houdt het klein',
            'Legt uit wat de naam oplevert',
            'Dringt niet aan als een verwijt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waaraan je een actie herkent die echt van iemand is.',
      terms: [
        { term: 'Eigenaar', def: 'De ene persoon die zorgt dat het gebeurt en weet hoe het staat.' },
        { term: 'Vage actie', def: 'Een actie zonder naam, dag of iets om te zien.' },
      ],
    },
    {
      id: 'perf.conversation.agree',
      gist: 'Vraag het direct, check tijd, kunnen en mogen, en maak een eerlijke nee mogelijk.',
      title: 'Een afspraak maken die houdt',
      pre: [
        {
          q: 'Je vraagt een monteur iets voor donderdag. Welk antwoord is het minst betrouwbaar?',
          options: ['“Donderdag lukt niet, maar vrijdag na de lunch wel.”', '“Ja joh, komt wel goed.”', '“Ja, mits het er is.”', '“Ik moet dat eerst met mijn teamleider overleggen.”'],
          answer: '“Ja joh, komt wel goed.”',
          why: 'Een ja zonder dag of voorwaarde zegt weinig over wat er gebeurt. Een nee, een voorwaarde of eerst overleggen zijn eerlijker.',
        },
      ],
      parts: [
        {
          id: 'direct',
          title: 'Vraag het direct',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Je vraagt mensen iets wat ze met jou afspreken; zij werken niet voor jou.\n\nVraag bij naam en met een dag: “Ahmed, kun jij dinsdag de telling klaar hebben?”',
            'Daarna zwijg je. Stilte geeft hem tijd om te denken. Vul je die in met “het hoeft niet perfect hoor”, dan haal je de vraag weer weg. Meer over zwijgen staat in de les “Stilte als instrument”.',
          ],
          why: [
            'Een vraag aan de hele groep levert een knik op. Een vraag aan één persoon vraagt om een echt antwoord.',
            'Wie meteen verder praat, hoort het antwoord niet. Een paar tellen stilte voelen lang, en de ander gebruikt ze.',
          ],
          simpler: [
            'Denk aan een verhuizing. “Wie kan er helpen?” in de groep blijft stil. “Sam, kun jij zaterdag om tien uur?” krijgt antwoord.',
            'Denk aan een huwelijksaanzoek. Na de vraag wacht je. Praat je door, dan weet niemand meer wat er gevraagd was.',
          ],
          ask: ['r0'],
        },
        {
          id: 'check',
          title: 'Tijd, kunnen, mogen',
          teach: [
            'Een ja is pas wat waard als drie dingen kloppen. Heeft hij de tijd? Kan hij het, dus weet hij hoe? En mag hij het, bijvoorbeeld van zijn teamleider of bij een systeem?',
            'Vraag het los en kort: “Past dit in je week?”, “Heb je alles wat je nodig hebt?”, “Moet iemand hier akkoord voor geven?” Gaat het om zijn uren, dan beslist zijn teamleider, niet jij en niet hij alleen.',
          ],
          why: [
            'Mensen zeggen ja uit beleefdheid. Deze drie vragen halen de gewone redenen naar boven waarom een ja toch niet lukt.',
            'Een ja dat later door de teamleider wordt teruggedraaid, kost jullie allebei. Vraag het hem daarom vooraf.',
          ],
          simpler: [
            'Denk aan de oppas vragen. Is ze vrij, kan ze met een baby omgaan, en mag ze van haar ouders tot elf uur? Pas dan heb je een oppas.',
            'Denk aan iemand vragen de auto te lenen. Hij moet hem thuis hebben, kunnen missen en er zelf over mogen beslissen.',
          ],
          ask: ['r1', 'c0', 'c2'],
        },
        {
          id: 'no',
          title: 'Een eerlijke nee is winst',
          teach: [
            'Maak het makkelijk om nu nee te zeggen: “Als het niet past, hoor ik dat liever nu dan donderdag.” Een nee nu geeft tijd voor een andere dag of een andere weg. Stil blijven en niet leveren geeft die tijd niet.',
            'Zegt hij nee, dan vraag je wat wel kan. Ga niet duwen tot hij toch ja zegt: dat ja houdt niet. Meer over nee zeggen staat in Onderhandelen en voet bij stuk houden.',
          ],
          why: [
            'Wie ja moet zeggen om van je af te komen, doet het niet. De afspraak bestaat dan alleen op papier.',
            'Met een nee op tafel kun je samen ruilen, verschuiven of het aan de teamleider vragen. Met stilte kan dat niet.',
          ],
          simpler: [
            'Denk aan een etentje. Liever hoor je dinsdag dat een vriend niet komt, dan dat je zaterdag met een lege stoel zit.',
            'Denk aan een klusser die eerlijk zegt dat hij pas over drie weken kan. Vervelend, maar je kunt ermee plannen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'if',
          title: '“Als het woensdag niet lukt”',
          teach: [
            'Bedenk vooraf het als-dan: “Als het onderdeel woensdag niet binnen is, wat doe je dan?” Hij kiest zelf de stap, bijvoorbeeld bellen of een ander werk eerst doen.',
            'Onderzoek, vooral naar persoonlijke doelen zoals sporten of gezondheid, vond dat zo’n vooraf bedacht als-dan mensen helpt te doen wat ze van plan waren. Dat het bij werkafspraken ook zo is, is onze eigen stap.',
          ],
          why: [
            'Een tegenslag die je vooraf hebt besproken, is geen verrassing meer. Dan hoeft hij niet op het moment zelf te verzinnen wat te doen.',
            'Wat je zelf kiest, onthoud je vaak beter dan wat een ander voorzegt. Vraag daarom zijn stap, en geef hem niet.',
          ],
          simpler: [
            'Denk aan een wandeling. Je spreekt af: bij regen gaan we de andere dag. Dan hoeft niemand op het moment te twijfelen.',
            'Denk aan hardlopen. Wie vooraf weet dat hij bij regen op de loopband gaat, slaat de training minder snel over.',
          ],
          ask: ['r3'],
        },
        {
          id: 'repeat',
          title: 'Laat het herhalen',
          teach: [
            'Vraag hem de afspraak terug te zeggen: “Zeg nog eens wat we afspraken, dan weet ik dat ik het goed heb gezegd.” Zo ligt de fout bij jouw uitleg en niet bij hem.',
            'Hoor je iets anders dan je bedoelde, dan herstel je dat meteen. Schrijf het daarna op waar hij het ziet. Dit is gewoonte uit de praktijk; dat het meer afspraken laat nakomen, is niet bewezen.',
          ],
          why: [
            'Twee mensen kunnen in hetzelfde gesprek iets anders horen. Terugzeggen maakt dat zichtbaar voordat er een week verloren is.',
            'Zeg je dat het om jouw uitleg gaat, dan voelt het niet als een overhoring. Anders klinkt het alsof je hem niet vertrouwt.',
          ],
          simpler: [
            'Denk aan de bestelling in een café. De ober herhaalt hem, en zo hoor je dat de thee koffie werd.',
            'Denk aan een adres aan de telefoon. Je leest het even hardop terug, want een cijfer is zo verkeerd verstaan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: een ja dat klopt',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Je vraagt Sara, werkvoorbereider, om de onderdelenlijst.\n\nJij: “Sara, kun jij mij donderdag de onderdelenlijst sturen?” Je wacht.\nSara: “Ik denk het wel.”\nJij: “Past dat in je week, heb je de gegevens, en moet je teamleider het weten?”\nSara: “De gegevens heb ik. Kees moet het wel goedvinden.”\nJij: “Dan vraag ik Kees vandaag. En als woensdag blijkt dat het niet lukt?”\nSara: “Dan bel ik je.”\nJij: “Zeg je het nog even terug? Dan weet ik of ik het goed zei.”',
          },
          ask: ['r5', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Hij zei toch ja? Dan had hij het toch moeten doen.”',
      recall: [
        {
          q: 'Je wilt dat Sara dinsdag de storingslijst aanlevert. Welke zin past het best?',
          options: ['“Kan iemand mij dinsdag die storingslijst sturen?”', '“Sara, als je toch bezig bent, die storingslijst komt vast wel een keer deze week, hè?”', '“Sara, kun jij mij dinsdag de storingslijst sturen?”', '“Sara, ik heb die lijst dinsdag nodig, daar reken ik op.”'],
          answer: '“Sara, kun jij mij dinsdag de storingslijst sturen?”',
          why: 'Aan “iemand” voelt niemand zich gevraagd. Vaag vragen levert een vaag ja op, en zeggen dat je erop rekent is een bevel zonder vraag.',
        },
        {
          q: 'Ahmed zegt ja. Welke vragen helpen je te weten of dat ja haalbaar is? Kies alles wat klopt.',
          kind: 'all',
          options: ['“Past dit in je week?”', '“Weet je hoe de telling moet?”', '“Vind je de telling belangrijk genoeg?”', '“Moet je teamleider hier akkoord voor geven?”', '“Je doet dit toch wel echt?”'],
          answers: ['“Past dit in je week?”', '“Weet je hoe de telling moet?”', '“Moet je teamleider hier akkoord voor geven?”'],
          why: 'Tijd, kunnen en mogen gaan over de taak. “Vind je de telling belangrijk genoeg” en “toch wel echt” vragen om trouw en niet om een feit.',
        },
        {
          q: 'Kees zegt: “Dinsdag gaat niet, ik heb drie storingen liggen.” Wat zeg je?',
          options: ['“Kom op, het is maar een half uurtje, dat past vast wel in je week.”', '“Jammer. Dan vraag ik het aan iemand anders in de ploeg.”', '“Zet hem toch op dinsdag, dan zien we wel.”', '“Fijn dat je het zegt. Welke dag lukt wel?”'],
          answer: '“Fijn dat je het zegt. Welke dag lukt wel?”',
          why: 'Duwen geeft een ja dat niet houdt. Meteen een ander zoeken leert dat nee zeggen gevaarlijk is, en toch plannen maakt de datum onwaar.',
        },
        {
          q: 'De levering is onzeker. Wat vraag je om een als-dan af te spreken?',
          options: ['“Als het onderdeel woensdag er niet is, wat doe je dan?”', '“Je belt toch als het misgaat, neem ik aan?”', '“Zullen we afspreken dat je dan gewoon wacht tot het onderdeel binnen is?”', '“Als het onderdeel te laat is, is dat jouw fout of die van de leverancier?”'],
          answer: '“Als het onderdeel woensdag er niet is, wat doe je dan?”',
          why: 'De ander bedenkt zelf zijn stap. “Je belt toch” zegt niet wat hij doet, wachten is geen stap, en de schuldvraag helpt niemand.',
        },
        {
          q: 'Je wilt weten of jullie hetzelfde hebben afgesproken. Wat zeg je?',
          options: ['“Herhaal eens wat ik zei, dan weet ik of je hebt geluisterd.”', '“Wil je het even terugzeggen? Dan weet ik of ik het goed zei.”', '“Dat is duidelijk toch? Dan hoef ik de afspraak niet verder uit te leggen.”', '“Ik mail je de afspraak nog, dan staat hij op papier.”'],
          answer: '“Wil je het even terugzeggen? Dan weet ik of ik het goed zei.”',
          why: '“Of je hebt geluisterd” klinkt als een overhoring. “Duidelijk toch” krijgt een knik, en een mail achteraf komt te laat om een misverstand te zien.',
        },
        {
          q: 'Sara zegt: “Ja, als mijn teamleider het goed vindt.” De teamleider is er niet. Wat doe je?',
          options: ['De teamleider om akkoord vragen en daarna de dag afspreken', 'De actie op het bord zetten, want Sara heeft al ja gezegd', 'Sara vragen de lijst buiten de teamleider om te maken', 'De onderdelenlijst zelf maken, dan is die er snel'],
          answer: 'De teamleider om akkoord vragen en daarna de dag afspreken',
          why: 'Haar uren zijn van haar teamleider. Zonder akkoord staat de actie los, buiten de teamleider om werken kost vertrouwen, en zelf doen is niet jouw rol.',
        },
      ],
      practice: [
        {
          q: 'Je vraagt Ahmed om de telling voor dinsdag. Hij zegt: “Ja, is goed.” Wat zeg je?',
          options: ['“Top, dan zie ik de telling dinsdag wel verschijnen. Succes ermee!”', '“Zeker weten? Ik wil dinsdag in het overleg niet met lege handen staan.”', '“Fijn. Past het naast je gewone werk, en heb je alles wat je nodig hebt?”', '“Mooi, dan zet ik je naam met een uitroepteken op het bord.”'],
          answer: '“Fijn. Past het naast je gewone werk, en heb je alles wat je nodig hebt?”',
          why: 'Een los “ja” zegt weinig. Aandringen op “zeker” of een uitroepteken zet druk zonder dat je iets te weten komt.',
        },
        {
          q: 'Ahmed: “Eerlijk gezegd weet ik niet hoe ik die telling moet doen.” Wat zeg je nu?',
          options: ['“Dan vraag ik het aan Mark, die weet vast hoe de telling moet.”', '“Dat had je eerder kunnen zeggen, we hadden dinsdag al afgesproken.”', '“Kijk in de map, daar staat de telling vast beschreven.”', '“Zullen we het samen één keer doen, voor dinsdag? Wanneer heb je tijd?”'],
          answer: '“Zullen we het samen één keer doen, voor dinsdag? Wanneer heb je tijd?”',
          why: 'Hij durft te zeggen wat hij niet kan. Straf je dat of schuif je het door, dan krijg je volgende keer een vals ja.',
        },
        {
          q: 'Koppel elke reactie aan het probleem dat erachter zit.',
          kind: 'match',
          pairs: [
            ['“Ik zit vol deze week.”', 'Tijd'],
            ['“Ik heb dat nooit gedaan.”', 'Kunnen'],
            ['“Mijn teamleider moet dat goedkeuren.”', 'Mogen'],
          ],
          why: 'Elk probleem vraagt een andere stap: een andere dag, samen doen, of de teamleider erbij halen.',
        },
        {
          q: 'Zet de stappen van een afspraak in de juiste volgorde.',
          kind: 'order',
          items: ['Bij naam en met een dag vragen', 'Tijd, kunnen en mogen nakijken', 'Als-dan bedenken voor tegenslag', 'Hem de afspraak laten terugzeggen'],
          why: 'Eerst is er een vraag, dan een haalbaar ja, dan het plan bij tegenslag. Terugzeggen komt aan het eind, want dan staat alles erin.',
        },
      ],
      situation: {
        scene: 'Je hebt met werkvoorbereider Mark besproken dat hij voor jouw verbeteranalyse de doorlooptijden aanlevert. Hij zegt: “Ja hoor, komt goed.” Zijn teamleider is Kees.',
        ask: 'Wat zeg je nu tegen Mark?',
        model: '“Fijn. Kun je het donderdag hebben, naast je gewone werk? Heb je de gegevens en weet je welke ik bedoel? En moet Kees ervan weten? Liever een nee nu dan donderdag. Zeg je het nog even terug? Dan weet ik of ik het goed zei.”',
        rubric: [
          'Vraagt naar een dag en naar tijd, kunnen en mogen',
          'Maakt een nee nu mogelijk',
          'Vraagt om terug te zeggen zonder te overhoren',
        ],
        pushback: {
          lines: [
            'Wat een vragenlijst voor zoiets kleins.',
            'Kees hoeft hier niet bij, ik doe het wel even.',
          ],
          model: 'Je hebt gelijk dat het klein is, dan zijn het drie korte vragen. Kees hoeft niet mee te kijken, maar het zijn zijn uren. Zullen we hem één regel sturen? Dan sta jij niet alleen als het uitloopt.',
          rubric: [
            'Houdt het kort en neemt de ergernis serieus',
            'Laat de teamleider over de uren beslissen',
            'Zegt wat Mark er zelf aan heeft',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een eerlijke nee beter is dan een vaag ja.',
      terms: [
        { term: 'Als-dan', def: 'Vooraf afgesproken: als dit misgaat, dan doe ik dat.' },
        { term: 'Terugzeggen', def: 'De ander herhaalt de afspraak, zodat misverstanden blijken.' },
      ],
    },
    {
      id: 'perf.conversation.promise',
      gist: 'Niet nagekomen? Zeg het snel en vlak, vraag wat er gebeurde, en kies bij elke herhaling een zwaardere stap.',
      title: 'Als een afspraak niet is nagekomen',
      pre: [
        {
          q: 'Een collega had beloofd donderdag cijfers te sturen. Vrijdag zijn ze er niet. Wat is een goed begin?',
          options: ['Wachten tot volgende week, de cijfers komen misschien vanzelf', 'Het vlak zeggen en vragen wat er gebeurde', 'Zijn teamleider meteen mailen', 'In het overleg noemen dat zijn cijfers weer te laat zijn'],
          answer: 'Het vlak zeggen en vragen wat er gebeurde',
          why: 'Een late actie is nog geen persoon die faalt. Eerst hoor je wat er in de weg zat, daarna pas beslis je wat erbij past.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'De eerste zin',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Het gaat om afspraken die iemand met jou maakte. Afspraken tussen de teamleider en zijn mensen zijn van hem.\n\nZeg het snel en vlak: “We spraken donderdag af. Ik heb het nog niet. Wat is er gebeurd?”',
            'Vlak betekent: zonder zucht, zonder “weer” en zonder uitleg over hoe vervelend het voor jou is. Een late actie is geen mislukte persoon. Zoek eerst wat in de weg zat.',
          ],
          why: [
            'Wacht je te lang, dan lijkt het of de afspraak er niet toe deed. Wat je nu zegt, hoeft later niet in een opeengestapelde ergernis.',
            'Een vraag laat ruimte voor een gewone oorzaak. Een verwijt maakt dat de ander zich verdedigt voordat je iets weet.',
          ],
          simpler: [
            'Denk aan een vriend die je fiets leent en niet terugbrengt. “Zou je hem vrijdag brengen? Is er iets?” werkt beter dan “jij ook altijd”.',
            'Denk aan een trein die niet komt. Eerst vraag je wat er aan de hand is, pas daarna beslis je of je een taxi neemt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'once',
          title: 'De eerste keer',
          teach: [
            'De eerste keer vraag en help je. Misschien was de tijd te krap, ontbrak iets of was de afspraak anders begrepen. Neem de hindernis samen weg, en kies een nieuwe dag die hij zelf noemt.',
            'Zegt hij dat hij het vergat, neem dat ook serieus. Vraag wat hem helpt: een herinnering, een briefje bij de machine. Ga niet preken: één keer vergeten is menselijk.',
          ],
          why: [
            'Meestal zit er iets in de weg dat je niet ziet. Wie dat wegneemt, krijgt het de volgende keer vaker wel.',
            'Preken na één keer leert de ander dat fouten toegeven gevaarlijk is. Dan hoor je ze voortaan te laat.',
          ],
          simpler: [
            'Denk aan een huisgenoot die de vuilnis vergat. Een kalender op de koelkast helpt meer dan een preek van tien minuten.',
            'Denk aan een kind dat zijn gymtas vergeet. Je helpt met een vaste plek bij de deur, niet met een boze blik.',
          ],
          pictures: [
            {
              id: 'perf.conversation.promise.flow',
              alt: 'Stroomschema in drie stappen: eerste keer vragen en helpen, tweede keer het patroon noemen, derde keer naar wie beslist.',
            },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'twice',
          title: 'De tweede keer: het patroon',
          teach: [
            'De tweede keer noem je het patroon, als feit: “Dit is de tweede keer dat de dag voorbij is.” Daarna vraag je wat er steeds in de weg zit. Spreek iets kleiners of een latere dag af dat hij wel haalt.',
            'Eerste, tweede en derde keer is een vuistregel uit de praktijk, geen onderzoek. Gaat het om veiligheid, dan wacht je niet: bij gevaar ga je meteen naar de leidinggevende op de vloer.',
          ],
          why: [
            'Twee keer is geen pech meer, maar nog geen oordeel. Het patroon noemen is eerlijk en laat hem meedenken.',
            'Een kleinere stap die lukt, is meer waard dan een grote belofte die weer niet uitkomt. Je bouwt vertrouwen op.',
          ],
          simpler: [
            'Denk aan een bus die twee keer te laat is. Je denkt niet dat de chauffeur lui is, je vraagt je af wat er op die route steeds misgaat.',
            'Denk aan een sportmaatje dat twee keer afzegt. Misschien past het uur niet. Spreek een ander uur af dat wel lukt.',
          ],
          ask: ['r2', 'c4'],
        },
        {
          id: 'third',
          title: 'Derde keer: eerst naar hem',
          teach: [
            'De derde keer gaat het naar iemand die kan beslissen, meestal zijn teamleider. Hij hoort dat eerst van jou: “Ik ga dit met Kees bespreken, omdat ik zonder die cijfers niet verder kan. Wil je erbij zijn?”',
            'Vertel Kees de feiten: wat er is afgesproken, wat er niet kwam en wat je al probeerde. Geen oordeel over de persoon. Over zijn inzet beslist de teamleider.',
          ],
          why: [
            'Hoort hij het van een ander, dan voelt het als een aanval achter zijn rug. Van jou kan hij zelf nog iets doen.',
            'De teamleider verdeelt tijd en werk. Jij kunt niet beslissen wat voorgaat, hij wel.',
          ],
          simpler: [
            'Denk aan een buurman met harde muziek. Na twee keer vragen ga je naar de beheerder, maar je zegt de buurman eerst dat je dat doet.',
            'Denk aan een groepsopdracht. Voor je naar de docent gaat, zeg je het tegen de klasgenoot zelf. Dan kan hij nog reageren.',
          ],
          ask: ['r3', 'c2', 'c3'],
        },
        {
          id: 'where',
          title: 'In de groep of apart?',
          teach: [
            'Een niet nagekomen afspraak bespreek je meestal apart, onder vier ogen. In de groep voelt het als een veroordeling, en mensen gaan hun gezicht redden. Alleen de stand mag zichtbaar zijn: op het bord staat dat de actie openstaat.',
            'Raakt het een heel team, zoals een afspraak van de ploeg samen, dan kan het wel in de groep. Dan praat je over de actie en niet over wie er faalde.',
          ],
          why: [
            'Niemand leert iets terwijl hij zich te schande voelt. Apart kan hij eerlijk zeggen wat er misging.',
            'Een groepsgesprek over een groepsafspraak helpt iedereen mee te denken. Over één persoon wordt het een openbare rekening.',
          ],
          simpler: [
            'Denk aan een koorlid dat een noot mist. Na de repetitie even praten werkt beter dan het voor het hele koor zeggen.',
            'Denk aan een gezin. Als iedereen de taken vergat, bespreek je het aan tafel. Als één kind zijn taak vergat, doe je dat even apart.',
          ],
          ask: ['r4'],
        },
        {
          id: 'older',
          title: 'Als hij ouder is dan jij',
          teach: [
            'Is hij veel ouder of ervarener, zeg dan dezelfde zin, zonder sorry vooraf en zonder lesje. Vraag naar zijn kennis: “Wat zie jij dat ik niet zag?” Respect zit in het vragen, niet in het zwijgen.',
            'Ga niet om de kwestie heen uit ontzag. Zeg het, onder vier ogen, en blijf bij de afspraak. Iemand die hoger staat tegenspreken staat in Onderhandelen en voet bij stuk houden (Het oneens zijn met iemand die hoger staat).',
          ],
          why: [
            'Zwijgen uit respect helpt niemand: jij hebt de cijfers niet en hij weet niet dat het telt. Een rustige zin doet geen schade.',
            'Iemand met veel ervaring ziet vaak een reden die jij niet kent. Ernaar vragen haalt die reden op tafel.',
          ],
          simpler: [
            'Denk aan een opa die beloofde je fiets te maken. Vriendelijk vragen hoe het staat, is niet brutaal. Zwijgen en lopen kost jou.',
            'Denk aan een oudere buur die een pakketje zou aannemen. Je vraagt het gewoon even, met een glimlach, en luistert.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: de tweede keer',
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Mark zou je op dinsdag de storingscijfers sturen. De eerste keer dat ze uitbleven zei hij dat het druk was, en kwamen ze woensdag. Nu is er weer een dinsdag voorbij zonder cijfers.',
            ask: 'Wat zeg je tegen Mark, en wat spreek je af?',
            reveal: 'Onder vier ogen: “Dit is de tweede keer dat de dinsdag voorbij is. Wat zit er steeds in de weg?” Zit dinsdag vol, dan spreken jullie een latere dag of minder cijfers af. Gebeurt het een derde keer, dan zeg je Mark eerst dat je naar zijn teamleider gaat.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik heb er maar niks van gezegd, hij is hier al twintig jaar.”',
      recall: [
        {
          q: 'Kees had beloofd donderdag de meetwaarden aan te leveren. Ze zijn er niet. Wat zeg je?',
          options: ['“Weer te laat, Kees. Donderdag was toch duidelijk?”', '“Kees, stuur maar wanneer het uitkomt.”', '“Kees, ik heb het aan je teamleider doorgegeven, dan weet je dat.”', '“Kees, donderdag was de dag. Wat zat er in de weg?”'],
          answer: '“Kees, donderdag was de dag. Wat zat er in de weg?”',
          why: 'Met “weer” gaat hij zich verdedigen. “Wanneer het uitkomt” haalt de afspraak weg, en meteen doorgeven slaat de vraag over.',
        },
        {
          q: 'Kees zegt voor de eerste keer: “Ik heb het gewoon vergeten.” Wat doe je?',
          options: ['Een herinnering of vaste plek afspreken en een nieuwe dag', 'Uitleggen waarom afspraken voor het project zo belangrijk zijn', 'Zijn teamleider vragen er iets van te zeggen', 'De cijfers zelf uit het systeem halen en de afspraak laten zitten'],
          answer: 'Een herinnering of vaste plek afspreken en een nieuwe dag',
          why: 'Eén keer vergeten vraagt hulp, geen preek of baas. Doe je het zelf, dan leert Kees dat jij het altijd opvangt.',
        },
        {
          q: 'De tweede keer is de dag voorbij. Welke stappen passen hierbij? Kies alles wat klopt.',
          kind: 'all',
          options: ['Zeggen dat hij de afspraak blijkbaar niet belangrijk vindt', 'Zeggen dat dit de tweede keer is', 'Vragen wat er telkens in de weg zit', 'Meteen de directeur op de hoogte brengen', 'Iets kleiners of een latere dag afspreken'],
          answers: ['Zeggen dat dit de tweede keer is', 'Vragen wat er telkens in de weg zit', 'Iets kleiners of een latere dag afspreken'],
          why: 'Het patroon noem je als feit en je zoekt de oorzaak. Een oordeel over zijn inzet of de directeur erbij halen is een sprong.',
        },
        {
          q: 'Kees levert de derde keer niets. Wat zeg je tegen hem?',
          options: ['“Ik zeg er niets meer over, maar je teamleider hoort het vanmiddag van mij.”', '“Zo zit je het project in de weg en dat weet je zelf ook.”', '“Ik ga dit met je teamleider bespreken en dat wil ik je eerst zeggen.”', '“Laat maar, ik zoek iemand anders die de meetwaarden wel levert.”'],
          answer: '“Ik ga dit met je teamleider bespreken en dat wil ik je eerst zeggen.”',
          why: 'Achter zijn rug gaan verwoest vertrouwen. Een oordeel over hem helpt niet, en een vervanger zoeken is niet aan jou.',
        },
        {
          q: 'Een monteur heeft zijn actie voor jou niet af. Waar bespreek je dat?',
          options: ['In het dagoverleg, zodat de ploeg ervan leert', 'Apart, onder vier ogen, en op het bord staat dat hij openstaat', 'In een mail aan de hele ploeg met zijn naam bij de actie', 'Nergens, want een actie die niet af is, overkomt de beste weleens'],
          answer: 'Apart, onder vier ogen, en op het bord staat dat hij openstaat',
          why: 'Voor de groep gaat hij zijn gezicht redden. Een mail aan allen is openbaar, en zwijgen maakt de afspraak waardeloos.',
        },
        {
          q: 'De monteur die niet leverde is twintig jaar ouder en kent de machine beter dan jij. Wat zeg je?',
          options: ['“Sorry dat ik het zeg, het zal aan mij liggen, maar ik wacht op de actie.”', '“Met jouw ervaring had ik eerlijk gezegd beter verwacht.”', '“We spraken dinsdag af. Wat zie jij aan die machine dat ik niet zag?”', '“Ik zeg niets over de afspraak, jij weet vast wat je doet.”'],
          answer: '“We spraken dinsdag af. Wat zie jij aan die machine dat ik niet zag?”',
          why: 'Sorry zeggen maakt de vraag klein, een verwijt over ervaring kwetst, en zwijgen laat jou zonder gegevens. Een vraag haalt zijn kennis op.',
        },
        {
          q: 'Mark zegt dat dinsdag vol zit met storingen. Welke afspraak past?',
          options: ['Toch dinsdag houden, dan leert hij het inplannen', 'De cijfers voortaan zelf uit het systeem halen, dat scheelt hem werk', 'Zijn teamleider om een opdracht vragen', 'Een latere dag of minder cijfers, die hij haalt'],
          answer: 'Een latere dag of minder cijfers, die hij haalt',
          why: 'Een kleinere of latere afspraak die lukt, is meer waard. Vasthouden, zelf doen of meteen naar de teamleider slaat die stap over.',
        },
      ],
      practice: [
        {
          q: 'Ahmed zou je maandag de lijst sturen, voor het eerst te laat. Wat zeg je?',
          options: ['“Ahmed, ik mis de lijst van maandag. Lukt er iets niet?”', '“Ahmed, ik had de lijst maandag verwacht. Dat was wel de afspraak.”', '“Geen stress, ik kijk of ik de lijst zelf kan maken.”', '“Ahmed, zo kan ik niet werken, begrijp je dat?”'],
          answer: '“Ahmed, ik mis de lijst van maandag. Lukt er iets niet?”',
          why: 'De open vraag maakt het makkelijk om te zeggen wat er speelt. Een verwijt of zelf overnemen sluit dat gesprek af.',
        },
        {
          q: 'Ahmed: “De export doet het niet sinds de update.” Wat zeg je nu?',
          options: ['“We spraken maandag af, dat had je toen ook kunnen melden.”', '“Dan zoeken we het samen uit. Welke dag kun je dan de lijst hebben?”', '“Vervelend voor je, maar de lijst blijft nodig.”', '“Dan regel ik de export met ICT en hoef jij niets te doen, ik geef je de lijst.”'],
          answer: '“Dan zoeken we het samen uit. Welke dag kun je dan de lijst hebben?”',
          why: 'De hindernis komt nu op tafel. Verwijt of alleen de eis herhalen helpt niet, en alles overnemen haalt de afspraak bij hem weg.',
        },
        {
          q: 'Koppel elke keer aan de passende stap.',
          kind: 'match',
          pairs: [
            ['Eerste keer', 'Vragen en helpen'],
            ['Tweede keer', 'Het patroon noemen en kleiner afspreken'],
            ['Derde keer', 'Naar wie beslist, na het hem te zeggen'],
          ],
          why: 'De stap wordt zwaarder als het zich herhaalt. Bij elke stap blijf je bij de feiten.',
        },
        {
          q: 'Zet de stappen van de derde keer in de juiste volgorde.',
          kind: 'order',
          items: ['Hem zeggen dat je het met de teamleider bespreekt', 'De teamleider de feiten vertellen', 'De teamleider laten kiezen wat er gebeurt'],
          why: 'Hij hoort het eerst. Dan pas de feiten aan de teamleider, en hij beslist over tijd en inzet.',
        },
        {
          q: 'Je ziet een monteur aan een machine werken zonder de kap. Een actie daarover is nog niet te laat. Wat doe je?',
          options: ['Meteen de leidinggevende op de vloer erbij halen', 'Wachten tot de dag van de actie over de kap voorbij is', 'De ontbrekende kap in de volgende vergadering over veiligheid noemen', 'Een notitie maken, voor de derde keer'],
          answer: 'Meteen de leidinggevende op de vloer erbij halen',
          why: 'Veiligheid wacht niet op een vuistregel over herhaling. Wachten, vergaderen of noteren laat het gevaar bestaan.',
        },
      ],
      situation: {
        scene: 'Nu ben je niet de consultant: je bent aanvoerder van je hockeyteam. Wim, twintig jaar ouder dan jij, zou de doelkeeperspullen meenemen. Ze waren er niet, voor het eerst. Na de training staan jullie bij de auto’s.',
        ask: 'Wat zeg je tegen Wim?',
        model: '“Wim, de keeperspullen waren er vanmiddag niet. Is er iets tussengekomen?” Ik wacht. Vergat hij ze, dan zeg ik: “Kan gebeuren. Zal ik je donderdagavond een berichtje sturen, of zet je ze nu in je kofferbak?”',
        rubric: [
          'Zegt het vlak, zonder sorry en zonder verwijt',
          'Vraagt wat er in de weg zat',
          'Biedt hulp aan voor de volgende keer',
        ],
        pushback: {
          lines: [
            'Ik speel hier al langer dan jij leeft.',
            'Het was toch maar een training?',
          ],
          model: 'Dat klopt, en daarom vraag ik het aan jou: jij weet hoe het hoort. Het was een training, maar de keeper kon niet meedoen. Helpt het als ik donderdag even een berichtje stuur?',
          rubric: [
            'Erkent zijn ervaring zonder de zaak te laten vallen',
            'Noemt wat het gevolg was',
            'Komt met iets voor de volgende keer',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je anders doet bij de eerste, tweede en derde keer.',
      terms: [
        { term: 'Patroon van te laat', def: 'Dezelfde afspraak die meer dan eens niet lukt.' },
        { term: 'Escaleren', def: 'Het naar iemand brengen die kan beslissen, nadat de ander dat van jou hoorde.' },
      ],
    },
    {
      id: 'perf.conversation.peers',
      gist: 'Zolang jij iedereen achterna zit, hoeft het team het niet: geef het terug en stap terug.',
      title: 'Een team dat elkaar aanspreekt',
      pre: [
        {
          q: 'Jij herinnert elke week iedereen aan zijn actie, en het werkt. Wat gebeurt er als je vertrekt?',
          options: ['Het team gaat door, want de gewoonte om acties te doen zit er nu in', 'De acties gaan sneller zonder jouw berichtjes', 'Waarschijnlijk stopt het, omdat jij de motor was', 'Iemand in het team neemt je herinneringen meteen over'],
          answer: 'Waarschijnlijk stopt het, omdat jij de motor was',
          why: 'Wie altijd herinnerd wordt, hoeft niet zelf op te letten. Gaat de herinnering weg, dan is er niets voor in de plaats.',
        },
      ],
      parts: [
        {
          id: 'chase',
          title: 'Jij zit iedereen achterna',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Je begeleidt een team; jij bent niet hun baas en je vertrekt een keer.\n\nZolang jij iedereen achterna zit, hoeft niemand elkaar aan te spreken. Dat wordt ook in Mensen leiden (Teamdynamiek) genoemd.',
            'Meestal doe je dit uit goede wil: het moet toch gebeuren. Toch leert het team zo dat jij de afspraken bewaakt. In groepstaken doen mensen vaak minder als niemand hun aandeel ziet; één trekker verbergt dat.',
          ],
          why: [
            'Een consultant die de motor is, levert een resultaat dat bij zijn vertrek stopt. De klant betaalt juist om het zelf te kunnen.',
            'Als jij altijd vraagt, hoeft de teamleider niet te vragen. Dan blijft de vraag van jou.',
          ],
          simpler: [
            'Denk aan een ouder die elke ochtend de schooltas controleert. Zo leert het kind niet om het zelf te doen.',
            'Denk aan een vriend die steeds de datum van het etentje navraagt. De anderen onthouden het niet meer, want hij doet het.',
          ],
          ask: ['r0'],
        },
        {
          id: 'own',
          title: 'Afspraken van het team zelf',
          teach: [
            'Laat het team zijn eigen doel en afspraken kiezen. Elk stuk krijgt een eigenaar die iedereen ziet, op het bord. De teamleider stelt de vraag, niet jij: “Wie heeft iets dat openstaat, en wat heb je nodig?” Vraagt een teamlid een ander naar zijn actie, laat dat dan gebeuren.',
            'Of teams die elkaar aanspreken ook beter presteren, weten we niet zeker; het onderzoek is dun. Het doel is dat het werk ook loopt zonder jou.',
          ],
          why: [
            'Wat mensen zelf kozen, verdedigen en bewaken ze eerder. Een zichtbare naam maakt stil afhaken moeilijk.',
            'De teamleider is er nog als jij weg bent. Zijn vraag blijft, de jouwe niet.',
          ],
          simpler: [
            'Denk aan een groep vrienden die samen het uitje plant. Ieder kiest een taak en iedereen ziet wie wat doet.',
            'Denk aan een klas die zelf de klassenregels maakt. Ze zeggen elkaar er eerder iets van dan bij regels van de leraar.',
          ],
          ask: ['r1', 'c3'],
        },
        {
          id: 'between',
          title: 'Tussen twee afdelingen',
          teach: [
            'Twee afdelingen denken allebei dat de ander eigenaar is, bijvoorbeeld van een levering. Zolang niemand het uitspreekt, blijft het liggen.',
            'Breng de twee teamleiders samen en vraag: “Van wie is dit stuk, en wat verwacht de ander ervan?” Jij mag de vraag stellen en helpen het op te schrijven. Wie de eigenaar wordt, beslissen zij, of anders hun gezamenlijke baas.',
          ],
          why: [
            'Twee ploegen die elk naar de ander wijzen, hebben meestal allebei een goede reden. Zonder gesprek wint niemand.',
            'Kies jij de eigenaar, dan is het jouw besluit en kan elk van beide het later negeren.',
          ],
          simpler: [
            'Denk aan twee buren met een gedeelde heg. Ieder denkt dat de ander hem snoeit, en hij groeit. Eén gesprek lost het op.',
            'Denk aan twee huisgenoten die samen één koelkast gebruiken. Zolang niemand hardop zegt wie hem schoonmaakt, gebeurt het gewoon niet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mine',
          title: 'Je eigen gemiste afspraak',
          teach: [
            'Mis jij zelf een afspraak, zeg het dan eerst, voor iedereen die erbij was: “Ik had de lijst vrijdag beloofd. Die is er niet. Dat ligt aan mij, ik heb hem dinsdag.”',
            'Kort: wat je beloofde, dat het er niet is, en wanneer wel. Geen lange excuses. Zo ziet het team dat een gemiste afspraak uitgesproken mag worden.',
          ],
          why: [
            'Wat jij doet met je eigen fout, leert meer dan wat je over die van anderen zegt. Zwijg je erover, dan zwijgen zij ook.',
            'Een lange uitleg klinkt als verdediging. Een korte zin en een nieuwe dag zijn genoeg.',
          ],
          simpler: [
            'Denk aan een coach die te laat is en dat gewoon zegt. Daarna durven de spelers het ook te zeggen.',
            'Denk aan een ouder die een belofte vergat en dat toegeeft. Het kind leert zo dat toegeven niet eng is.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'back',
          title: 'Een stap terug',
          teach: [
            'Zeg vooraf tegen de teamleider dat je ophoudt met herinneren, en vraag of hij het overneemt. Stop dan echt. Er zal een keer iets blijven liggen. Laat het team dat zelf zien en oplossen.',
            'Is het gevaarlijk of kost het de klant veel, dan ga je naar de leidinggevende op de vloer of de teamleider. Hoe je de actielijst zelf kort houdt, staat in de les “Acties die echt dicht gaan”.',
          ],
          why: [
            'Zonder een gemiste actie merkt het team niet dat het nu zelf moet kijken. Kleine schade leert meer dan jouw bericht.',
            'Stoppen is geen weglopen als je het aankondigt en iemand het overneemt. Zomaar verdwijnen is dat wel.',
          ],
          simpler: [
            'Denk aan de zijwieltjes van een fiets. Eraf halen geeft een keer een wiebel, en daarna kan het kind het zelf.',
            'Denk aan een ouder die niet meer vraagt of het huiswerk af is. Een keer gaat het mis, en daarna let het kind op.',
          ],
          ask: ['r4', 'c0', 'c1'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: de eerste stille maandag',
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een montageteam heeft een bord met acties. Jij stuurde elke maandag de herinneringen en bent daarmee gestopt, zoals afgesproken met de teamleider. De actie van Ahmed, een nieuwe sticker op de kar, blijft liggen.',
            ask: 'Wat doe jij, en wat doet de teamleider?',
            reveal: 'Jij zegt niets en wacht. Er is geen gevaar. De teamleider vraagt in het overleg: “Wie heeft iets dat openstaat?” Ahmed noemt het zelf, of een collega vraagt ernaar. Na afloop bespreek je met de teamleider wat goed ging.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Zolang jij erbij bent, gebeurt het. Daarna weet ik het niet.”',
      recall: [
        {
          q: 'Je merkt dat alle acties pas bewegen na jouw berichtje. Wat is de beste eerste stap?',
          options: ['Vaker een berichtje sturen, zodat het tempo erin blijft', 'Een strenger berichtje sturen met de teamleider in kopie', 'De acties zelf overnemen, dan zijn ze zeker op tijd', 'Met de teamleider bespreken hoe het team zelf kan kijken'],
          answer: 'Met de teamleider bespreken hoe het team zelf kan kijken',
          why: 'Meer of strenger berichten maakt jou een grotere motor. Zelf overnemen haalt het werk helemaal bij het team weg.',
        },
        {
          q: 'Welke dingen helpen dat het team elkaar zelf aanspreekt? Kies alles wat klopt.',
          kind: 'all',
          options: ['De consultant belt wie achterloopt', 'Het team kiest zelf de afspraken', 'Een boete voor wie een afspraak te laat nakomt', 'Bij de stukken staat een zichtbare naam', 'De consultant schrijft de acties voor'],
          answers: ['Het team kiest zelf de afspraken', 'Bij de stukken staat een zichtbare naam'],
          why: 'Bellen en voorschrijven houden het bij jou. Een boete maakt van aanspreken straffen, en dan houdt men fouten stil.',
        },
        {
          q: 'Planning en magazijn zeggen allebei dat de ander de afroep moet doen. Wat doe je?',
          options: ['Zelf kiezen dat het magazijn de afroep doet, om verder te kunnen', 'De twee teamleiders samen vragen van wie het stuk is', 'De regels voor de afroep mailen naar de betrokkenen', 'Wachten tot een van de twee afdelingen de afroep oppakt'],
          answer: 'De twee teamleiders samen vragen van wie het stuk is',
          why: 'Kies jij, dan is het jouw regel. Een mail aan velen leest niemand als de zijne, en wachten laat de afroep liggen.',
        },
        {
          q: 'Je beloofde de analyse voor vrijdag en hebt hem niet. Wat zeg je in het overleg?',
          options: ['“De analyse komt eraan, er speelde de laatste tijd veel op het werk.”', '“Er zat een probleem in de data van de analyse, daar kon ik niets aan doen.”', '“Ik stuur de analyse na, laten we het niet te groot maken.”', '“Ik had hem vrijdag beloofd en heb hem niet. Dinsdag staat hij er.”'],
          answer: '“Ik had hem vrijdag beloofd en heb hem niet. Dinsdag staat hij er.”',
          why: 'Vaag zijn of de data de schuld geven klinkt als uitvlucht. Klein maken leert het team dat een gemiste dag niet telt.',
        },
        {
          q: 'Na jouw stap terug blijft een actie liggen. Niemand zit in gevaar. Wat doe je?',
          options: ['Wachten en in het overleg laten zien wat openstaat, zodat zij het zien', 'Meteen weer zelf herinneren, anders blijft de actie liggen', 'De teamleider zeggen dat zijn team de actie niet kan dragen en hulp nodig heeft', 'De actie zelf afmaken en er niets over zeggen'],
          answer: 'Wachten en in het overleg laten zien wat openstaat, zodat zij het zien',
          why: 'Spring je meteen in, dan is er niets geleerd. Een oordeel over het team is te vroeg, en stil afmaken verbergt het probleem.',
        },
        {
          q: 'Volgende week vergeet de teamleider zelf de vraag te stellen. Wat doe je?',
          options: ['Zelf de vraag stellen, zodat de acties toch doorgaan', 'In het overleg zeggen dat hij de vraag nu vergeet', 'Na het overleg met hem bespreken wat in de weg zat', 'De vraag laten zitten, want het is nu zijn overleg'],
          answer: 'Na het overleg met hem bespreken wat in de weg zat',
          why: 'Spring je in, dan ben jij weer de motor. In het overleg erop wijzen kost hem gezicht, en zwijgen laat hem er alleen mee.',
        },
      ],
      practice: [
        {
          q: 'De teamleider vraagt: “Jij herinnert ze toch wel weer?” Wat zeg je?',
          options: ['“Ja, dat doe ik, dan kan het team op de wekelijkse herinnering rekenen.”', '“Ik wil ermee stoppen. Wil jij die vraag in jullie overleg stellen?”', '“Nee, dat is nu echt niet mijn taak, dat had je moeten weten.”', '“Misschien, als ik die week tijd heb voor de acties.”'],
          answer: '“Ik wil ermee stoppen. Wil jij die vraag in jullie overleg stellen?”',
          why: 'Ja zeggen houdt jou de motor. Bot weigeren kost goodwill, en “misschien” laat niemand weten waar hij aan toe is.',
        },
        {
          q: 'Hij zegt: “En als er dan iets misgaat?” Wat zeg je nu?',
          options: ['“Dat is dan voor de afdeling zelf, ik ben er tegen die tijd niet meer.”', '“Dan neem ik de acties weer over, maak je daar niet druk om.”', '“Dan zien jullie het op het bord. Bij gevaar ga ik meteen naar de leidinggevende.”', '“Dat gaat niet gebeuren, het team kan die acties heus wel dragen en ik zie het wel.”'],
          answer: '“Dan zien jullie het op het bord. Bij gevaar ga ik meteen naar de leidinggevende.”',
          why: 'Wegwuiven of alles beloven lost zijn zorg niet op. Zeg wat hij wel kan zien en wanneer jij toch ingrijpt.',
        },
        {
          q: 'Koppel wat je ziet aan wat je doet.',
          kind: 'match',
          pairs: [
            ['Acties bewegen pas na jouw bericht', 'Met de teamleider de vraag aan het team geven'],
            ['Twee ploegen wijzen naar elkaar', 'De teamleiders samen laten kiezen'],
            ['Jij mist zelf een afspraak', 'Hardop zeggen en een nieuwe dag noemen'],
          ],
          why: 'Elk geval vraagt iets anders, maar telkens komt de eigenaar weer zichtbaar te liggen.',
        },
        {
          q: 'Een monteur zegt in het overleg tegen een ander: “Jij had dit toch?” Wat doe je?',
          options: ['Ingrijpen en uitleggen hoe je een afspraak netjes navraagt', 'De vraag zelf overnemen', 'Na afloop de vrager zeggen dat niet te doen', 'Even niets doen en de ander laten antwoorden'],
          answer: 'Even niets doen en de ander laten antwoorden',
          why: 'Zo ziet aanspreken eruit. Spring je ertussen of verbied je het, dan stopt het team ermee en ben jij weer de scheidsrechter.',
        },
      ],
      situation: {
        scene: 'Je begeleidt al twee maanden als junior consultant een montageteam. Elke maandag stuur jij de herinneringen. Teamleider Sara zegt: “Fijn dat jij dat doet, ik kom er niet aan toe.” Over zes weken vertrek je.',
        ask: 'Wat zeg je tegen Sara?',
        model: '“Over zes weken ben ik weg, dus ik wil nu stoppen met herinneren. Wil jij op maandag in het overleg vragen: wat staat open en wat heb je nodig? Ik zit er de eerste weken bij en zeg niets, tenzij er gevaar is. Waar loop jij op vast als je dat wilt doen?”',
        rubric: [
          'Kondigt aan dat hij stopt en waarom',
          'Laat de teamleider de vraag overnemen',
          'Vraagt wat haar daarbij in de weg zit',
        ],
        pushback: {
          lines: [
            'Ik heb daar echt geen tijd voor.',
            'Als jij stopt, gebeurt er niets meer.',
          ],
          model: 'Dat de tijd krap is, geloof ik. Het is een vraag van vijf minuten in een overleg dat er al is. Valt er iets stil, dan zie je het op het bord, en daar kunnen we samen over praten zolang ik er nog ben.',
          rubric: [
            'Erkent dat haar tijd krap is',
            'Maakt de stap klein',
            'Geeft toe dat er iets kan blijven liggen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een consultant op tijd moet stoppen met herinneren.',
      terms: [
        { term: 'Elkaar aanspreken', def: 'Teamleden vragen zelf naar elkaars afspraken.' },
        { term: 'Stap terug', def: 'Aangekondigd ophouden met bewaken, zodat het team het overneemt.' },
      ],
    },
  ],
};

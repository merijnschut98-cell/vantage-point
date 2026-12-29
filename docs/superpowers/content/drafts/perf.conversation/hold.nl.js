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
          q: 'Aan het eind van een overleg over een lekkende kraan zegt iemand: “We kijken ernaar.” Wat gebeurt er daarna waarschijnlijk met de lekkage?',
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
            'In deze les ben je junior Lean-consultant bij een klant. Je zit bij het dagoverleg; de mensen werken niet voor jou. De teamleider verdeelt het werk.\n\n“We pakken het op” klinkt goed, maar het blijft een vage actie: er staat geen naam bij. Ieder kan denken dat een ander het doet.',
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
          ask: ['r1', 'c2', 'c3'],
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
          ask: ['r2', 'c0', 'c1'],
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
          model: { id: 'perf.conversation.owner.example', after: 'example' },
        },
      ],
      said: 'Wat je hoort in projecten: “Daar hadden we het toch over? Ik dacht dat jij het deed.”',
      recall: [
        {
          q: 'De teamleider zegt aan het eind: “Dat moeten we echt even regelen.” Je mag meedenken. Wat zeg je?',
          options: ['“Goed punt. Ik noteer het, klaar.”', '“Goed punt. Ik pak het wel zelf op, dan is het geregeld.”', '“Goed punt. Wiens naam komt er bij die actie te staan?”', '“Goed punt. Volgende week kijken we er nog eens samen naar in het overleg.”'],
          answer: '“Goed punt. Wiens naam komt er bij die actie te staan?”',
          why: 'Op de lijst zetten zegt nog niet wie het gaat doen. Neem je het zelf, dan doet de consultant het werk van de ploeg. Uitstellen laat het liggen.',
        },
        {
          q: 'Op het actiebord staat: “Sara en Mark: pompen nakijken, deze week.” Je wilt volgende week kunnen zien of het gebeurd is. Welke regel kun je daarvoor het beste opschrijven?',
          options: ['“Sara en Mark: samen de pompen langslopen, voor vrijdag klaar.”', '“Ploeg: pompen nakijken, vrijdag, uitslag op het bord.”', '“Sara: pompen nakijken, deze week, zodra het rustig is.”', '“Sara: pompen nakijken, vrijdag, uitslag op het bord.”'],
          answer: '“Sara: pompen nakijken, vrijdag, uitslag op het bord.”',
          why: 'Met twee namen of met “ploeg” kan ieder op een ander wachten. “Zodra het rustig is” zegt niet wanneer je kijkt.',
        },
        {
          q: 'Op het actiebord staat een kapotte pomp. Je vraagt Kees om eigenaar van die actie te worden. Hij zegt: “Ik kan geen eigenaar zijn, ik kan die pomp zelf niet maken.” Wat zeg je?',
          options: ['“Dan zoeken we iemand in de ploeg die hem wel zelf kan repareren.”', '“Repareren hoeft niet. Kun jij zorgen dat het gebeurt en weten hoe het staat?”', '“Snap ik. Dan zet ik mijn eigen naam er zolang bij.”', '“Kom op, met wat moeite krijg je dat zelf wel voor elkaar, dan is het klaar.”'],
          answer: '“Repareren hoeft niet. Kun jij zorgen dat het gebeurt en weten hoe het staat?”',
          why: 'Eigenaar zijn is niet hetzelfde als zelf repareren: een eigenaar zorgt dat het gebeurt en weet hoe het staat. Zet jij je naam erbij, dan is de actie niet meer van de ploeg, en aandringen maakt van een vraag een verwijt.',
        },
        {
          q: 'Op het actiebord staan vijf regels met afspraken. Bij welke kun je later controleren of het echt gebeurd is? Kies alles wat klopt.',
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
          q: 'In het overleg vraag je wie een actie oppakt. Mark zegt: “Ik wel, maar ik weet niet wanneer het lukt.” Wat zeg je nu?',
          options: ['“Kies een dag waarop je iets kunt laten zien, ook als het nog niet af is.”', '“Geen probleem, doe het gewoon wanneer je er tijd voor hebt, we zien het wel.”', '“Dan moet de actie morgen klaar, anders schuift hij.”', '“Dan kan iemand anders de actie beter doen, iemand die wel een dag weet.”'],
          answer: '“Kies een dag waarop je iets kunt laten zien, ook als het nog niet af is.”',
          why: 'Zonder dag komt er niets. Leg jij een dag op of zoek je iemand anders, dan haal je de keuze bij Mark weg, terwijl hij zijn eigen week kent.',
        },
        {
          q: 'Na een overleg staan er vier vage zinnen op het bord. Koppel elke zin aan wat eraan ontbreekt.',
          kind: 'match',
          pairs: [
            ['“Vrijdag is er een nieuwe kar.”', 'Een naam'],
            ['“Kees mailt de leverancier een foto van de schade.”', 'Een dag'],
            ['“Sara kijkt vrijdag naar de instructie.”', 'Iets om te zien'],
            ['“We gaan er zo snel mogelijk naar kijken.”', 'Alle drie'],
          ],
          why: 'Elke actie heeft een naam, een dag en iets zichtbaars nodig. Wat ontbreekt, vraag je hardop.',
        },
        {
          q: 'Je ziet iets kapots dat de ploeg van een teamleider moet oplossen. Hij zegt: “Jij hebt het gezien, zet jouw naam er maar bij op het actiebord.” Wat zeg je?',
          options: ['“Prima, dan regel ik het zelf, ik weet er toch al wat van.”', '“Dat doe ik niet, het is werk van jouw ploeg en niet van mij.”', '“Ik help graag meedenken. Wie uit jouw ploeg zorgt ervoor?”', '“Zet ons allebei als naam neer, dan zien we wel wie de actie doet en wanneer.”'],
          answer: '“Ik help graag meedenken. Wie uit jouw ploeg zorgt ervoor?”',
          why: 'Zet jij je naam neer, dan stopt de ploeg met kijken. Hard weigeren kost goede wil, en met twee namen voelt niemand zich echt verantwoordelijk.',
        },
      ],
      situation: {
        scene: 'Je zit als junior consultant bij het dagoverleg van een onderhoudsploeg. Teamleider Ingrid sluit af met: “Die trillende ventilator, daar kijken we naar.” Niemand schrijft iets op.',
        ask: 'Wat zeg je?',
        model: '“Voor we klaar zijn: wie zorgt dat iemand naar die ventilator kijkt, en wat ligt er donderdag? Ingrid, wie van de ploeg wil je daarvoor vragen?”',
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
          options: ['“Donderdag lukt niet, maar vrijdag na de lunch wel.”', '“Ja joh, komt wel goed.”', '“Ja, als het binnen is.”', '“Ik moet dat eerst met mijn teamleider overleggen.”'],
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
            'Zegt hij nee, dan vraag je wat wel kan. Ga niet duwen tot hij toch ja zegt: dat ja houdt niet. Meer over nee zeggen staat in Onderhandelen en voet bij stuk houden (Nee zeggen en een ruil aanbieden).',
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
          model: { id: 'perf.conversation.agree.no', after: 1 },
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
            'Een stap die hij zelf bedenkt, past meestal beter bij zijn werk dan een stap die jij voorzegt. Vraag daarom zijn stap, en geef hem niet.',
          ],
          simpler: [
            'Denk aan een wandeling. Je spreekt af: bij regen gaan we de andere dag. Dan hoeft niemand op het moment te twijfelen.',
            'Denk aan hardlopen. Wie vooraf weet dat hij bij regen op de loopband gaat, slaat de training minder snel over.',
          ],
          ask: ['r3'],
          model: { id: 'perf.conversation.agree.if', after: 1 },
        },
        {
          id: 'repeat',
          title: 'Laat het herhalen',
          teach: [
            'Vraag hem de afspraak terug te zeggen: “Zeg nog eens wat we afspraken, dan weet ik dat ik het goed heb gezegd.” Zo ligt de fout bij jouw uitleg en niet bij hem.',
            'Hoor je iets anders dan je bedoelde, dan herstel je dat meteen. Schrijf het daarna op waar hij het ziet. Terugzeggen is een gewoonte uit de praktijk; dat het meer afspraken laat nakomen, is niet bewezen.',
          ],
          why: [
            'Twee mensen kunnen in hetzelfde gesprek iets anders horen. Terugzeggen maakt dat zichtbaar voordat er een week verloren is.',
            'Zeg je dat het om jouw uitleg gaat, dan voelt het niet als een overhoring. Anders klinkt het alsof je hem niet vertrouwt.',
          ],
          simpler: [
            'Denk aan de bestelling in een café. De ober herhaalt hem, en zo hoor je dat de thee koffie werd.',
            'Denk aan een adres aan de telefoon. Je leest het even hardop terug, want een cijfer is zo verkeerd verstaan.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Je vraagt Sara, werkvoorbereider, om de onderdelenlijst.\n\nJij: “Sara, kun jij mij donderdag de onderdelenlijst sturen?” Je wacht.\nSara: “Ik denk het wel.”\nJij: “Past dat in je week, heb je de gegevens, en moet je teamleider het weten?”\nSara: “De gegevens heb ik. Kees moet het wel goedvinden.”\nJij: “Dan vraag ik Kees vandaag. En als woensdag blijkt dat het niet lukt?”\nSara: “Dan bel ik je.”\nJij: “Zeg je het nog even terug? Dan weet ik of ik het goed zei.”',
          },
          ask: ['r4', 'r5', 'c3'],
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
          q: 'Je vraagt Ahmed om voor dinsdag iets te tellen. Hij zegt ja. Met welke vragen merk je of hij dat echt kan halen? Kies alles wat klopt.',
          kind: 'all',
          options: ['“Past dit in je week?”', '“Weet je hoe de telling moet?”', '“Vind je de telling belangrijk genoeg?”', '“Moet je teamleider hier akkoord voor geven?”', '“Je doet dit toch wel echt?”'],
          answers: ['“Past dit in je week?”', '“Weet je hoe de telling moet?”', '“Moet je teamleider hier akkoord voor geven?”'],
          why: 'Tijd, weten hoe het moet en toestemming gaan over de taak zelf. “Belangrijk genoeg” en “toch wel echt” vragen om een belofte en niet om een feit.',
        },
        {
          q: 'Je vraagt Kees om dinsdag een half uur met je mee te kijken. Hij zegt: “Dinsdag gaat niet, ik heb drie storingen liggen.” Wat zeg je?',
          options: ['“Kom op, het is maar een half uurtje, dat past vast wel in je week.”', '“Jammer. Dan vraag ik het aan iemand anders in de ploeg.”', '“Zet hem toch op dinsdag, dan zien we wel.”', '“Fijn dat je het zegt. Welke dag lukt wel?”'],
          answer: '“Fijn dat je het zegt. Welke dag lukt wel?”',
          why: 'Duwen geeft een ja dat niet houdt. Meteen een ander zoeken leert dat nee zeggen gevaarlijk is, en toch plannen maakt de datum onwaar.',
        },
        {
          q: 'Mark haalt vrijdag voor jou cijfers uit een systeem dat er soms uit ligt. Je wilt nu samen een als-dan afspreken: wat hij doet als dat gebeurt. Wat vraag je?',
          options: ['“Stel dat het systeem vrijdag uitligt, wat doe jij dan?”', '“Je laat het me wel weten als het vrijdag misgaat, hè?”', '“Zullen we afspreken dat je dan gewoon wacht tot het weer werkt?”', '“Het systeem ligt er vrijdag toch niet weer uit, hoop ik?”'],
          answer: '“Stel dat het systeem vrijdag uitligt, wat doe jij dan?”',
          why: 'Hij bedenkt zelf zijn stap. “Je laat het me wel weten” zegt niet wat hij doet, wachten is geen stap, en hopen is geen plan.',
        },
        {
          q: 'Je wilt weten of jullie hetzelfde hebben afgesproken. Wat zeg je?',
          options: ['“Herhaal eens wat ik zei, dan weet ik of je hebt geluisterd.”', '“Vertel eens wat jij nu gaat doen? Dan hoor ik of ik duidelijk was.”', '“Dat is duidelijk toch? Dan hoef ik de afspraak niet verder uit te leggen.”', '“Ik mail je de afspraak nog, dan staat hij op papier.”'],
          answer: '“Vertel eens wat jij nu gaat doen? Dan hoor ik of ik duidelijk was.”',
          why: '“Of je hebt geluisterd” klinkt als een overhoring. “Duidelijk toch” krijgt een knik, en een mail achteraf komt te laat om een misverstand te zien.',
        },
        {
          q: 'Je vraagt Sara om voor vrijdag een lijst met reserveonderdelen te maken. Ze zegt: “Ja, als mijn teamleider het goed vindt.” De teamleider is er niet. Wat doe je?',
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
          q: 'Ahmed zei toe dat hij voor dinsdag iets zou tellen. Nu zegt hij: “Eerlijk gezegd weet ik niet hoe ik die telling moet doen.” Wat zeg je?',
          options: ['“Dan vraag ik het aan Mark, die weet vast hoe de telling moet.”', '“Dat had je eerder kunnen zeggen, we hadden dinsdag al afgesproken.”', '“Kijk in de map, daar staat de telling vast beschreven.”', '“Zullen we het samen één keer doen, voor dinsdag? Wanneer heb je tijd?”'],
          answer: '“Zullen we het samen één keer doen, voor dinsdag? Wanneer heb je tijd?”',
          why: 'Hij durft te zeggen wat hij niet kan. Straf je dat of schuif je het door, dan krijg je volgende keer een vals ja.',
        },
        {
          q: 'Je vraagt drie mensen om een taak en krijgt drie verschillende antwoorden. Waar zit het probleem bij elk antwoord?',
          kind: 'match',
          pairs: [
            ['“Ik zit vol deze week.”', 'Hij heeft er geen tijd voor'],
            ['“Ik heb dat nooit gedaan.”', 'Hij weet niet hoe het moet'],
            ['“Mijn teamleider moet dat goedkeuren.”', 'Hij mag het niet zelf beslissen'],
          ],
          why: 'Elk probleem vraagt een andere stap: een andere dag, het samen doen, of de teamleider erbij halen.',
        },
        {
          q: 'Je vraagt een collega om iets te doen en wilt dat de afspraak echt lukt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Vraag het hem bij naam en noem een dag', 'Kijk of dat verzoek haalbaar is: tijd, kunnen en mogen', 'Is het haalbaar, laat hem dan bedenken wat hij doet als het die dag tegenzit', 'Laat hem de hele afspraak, met dat plan, terugzeggen'],
          why: 'Eerst is er een vraag, dan een haalbaar ja, dan het plan bij tegenslag. Terugzeggen komt aan het eind, want dan staat alles erin.',
        },
      ],
      situation: {
        scene: 'Je hebt met werkvoorbereider Mark besproken dat hij voor jouw verbeteranalyse de doorlooptijden aanlevert. Hij zegt: “Ja hoor, komt goed.” Zijn teamleider is Kees.',
        ask: 'Wat zeg je nu tegen Mark?',
        model: '“Mooi. Lukt donderdag naast je gewone werk?” Ik wacht. “Heb je de gegevens, en moet Kees dit weten? Liever nu een nee dan donderdag niets.” Ik wacht weer. “Wil je even zeggen wat we afspreken? Dan weet ik of ik duidelijk was.”',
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
          q: 'Een collega had beloofd je donderdag cijfers te sturen. Het is vrijdag en je hebt niets. Wat is een goed begin?',
          options: ['Wachten tot volgende week, de cijfers komen misschien vanzelf', 'Zeggen dat ze er niet zijn en vragen wat er gebeurde', 'Zijn teamleider meteen mailen', 'In het overleg noemen dat zijn cijfers weer te laat zijn'],
          answer: 'Zeggen dat ze er niet zijn en vragen wat er gebeurde',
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
            'Wacht je te lang, dan lijkt het of de afspraak er niet toe deed. Zeg je het nu, dan kan de ergernis zich niet opstapelen.',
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
            'Eerste, tweede en derde keer is een vuistregel uit de praktijk, geen onderzoek. Bij gevaar tel je geen keren. Kan iemand nu iets overkomen, bijvoorbeeld door een lek met hete olie, dan ga je meteen naar de leidinggevende op de vloer. Een actie die alleen te laat is, is dat niet.',
          ],
          why: [
            'Twee keer is geen pech meer, maar nog geen oordeel. Het patroon noemen is eerlijk en laat hem meedenken.',
            'Een kleinere stap die lukt, is meer waard dan een grote belofte die weer niet uitkomt. Je bouwt vertrouwen op.',
          ],
          simpler: [
            'Denk aan een bus die twee keer te laat is. Je denkt niet dat de chauffeur lui is, je vraagt je af wat er op die route steeds misgaat.',
            'Denk aan een sportmaatje dat twee keer afzegt. Misschien past het uur niet. Spreek een ander uur af dat wel lukt.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Mark zou je op dinsdag de storingscijfers sturen. De eerste keer dat ze uitbleven zei hij dat het druk was, en kwamen ze woensdag. Nu is er weer een dinsdag voorbij zonder cijfers.',
            ask: 'Wat zeg je tegen Mark, en wat spreek je af?',
            reveal: 'Onder vier ogen: “Dit is de tweede keer dat de dinsdag voorbij is. Wat zit er steeds in de weg?” Zit dinsdag vol, dan spreken jullie een latere dag of minder cijfers af. Gebeurt het een derde keer, dan zeg je Mark eerst dat je naar zijn teamleider gaat.',
          },
          ask: ['r2', 'c4'],
        },
        {
          id: 'third',
          title: 'Derde keer: eerst naar hem',
          teach: [
            'De derde keer ga je escaleren: je brengt het bij iemand die kan beslissen, meestal zijn teamleider. Hij hoort dat eerst van jou: “Ik ga dit met Kees bespreken, omdat ik zonder die cijfers niet verder kan. Wil je erbij zijn?”',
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
            'Beloofde de hele ploeg jou iets, dan kan het wel in de groep. Dan praat je over de actie en niet over wie er faalde.',
          ],
          why: [
            'Niemand leert iets terwijl hij zich te schande voelt. Apart kan hij eerlijk zeggen wat er misging.',
            'Een groepsgesprek over een groepsafspraak helpt iedereen mee te denken. Gaat het over één persoon, dan wordt het een openbare afrekening.',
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
            'Denk aan een opa die beloofde je fiets te maken. Vriendelijk vragen hoe het staat, is niet brutaal. Zwijg je, dan blijf jij lopen.',
            'Denk aan een oudere buur die een pakketje zou aannemen. Je vraagt het gewoon even, met een glimlach, en luistert.',
          ],
          ask: ['r5'],
          model: { id: 'perf.conversation.promise.older', after: 1 },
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
          q: 'Kees had beloofd cijfers aan te leveren en deed het niet. Het is de eerste keer. Hij zegt: “Ik heb het gewoon vergeten.” Wat doe je?',
          options: ['Een herinnering of vaste plek afspreken en een nieuwe dag', 'Uitleggen waarom afspraken voor het project zo belangrijk zijn', 'Zijn teamleider vragen er iets van te zeggen', 'De cijfers zelf uit het systeem halen en de afspraak laten zitten'],
          answer: 'Een herinnering of vaste plek afspreken en een nieuwe dag',
          why: 'Eén keer vergeten vraagt hulp, geen preek of baas. Doe je het zelf, dan leert Kees dat jij het altijd opvangt.',
        },
        {
          q: 'Kees beloofde je iets en haalt voor de tweede keer de afgesproken dag niet. Welke stappen passen nu? Kies alles wat klopt.',
          kind: 'all',
          options: ['Zeggen dat hij de afspraak blijkbaar niet belangrijk vindt', 'Zeggen dat dit de tweede keer is', 'Vragen wat er telkens in de weg zit', 'Meteen de directeur op de hoogte brengen', 'Iets kleiners of een latere dag afspreken'],
          answers: ['Zeggen dat dit de tweede keer is', 'Vragen wat er telkens in de weg zit', 'Iets kleiners of een latere dag afspreken'],
          why: 'Het patroon noem je als feit en je zoekt de oorzaak. Een oordeel over zijn inzet of de directeur erbij halen is een sprong.',
        },
        {
          q: 'Kees beloofde meetwaarden. Nu heeft hij ze voor de derde keer niet geleverd, ook niet na een nieuwe dag. Wat zeg je tegen hem?',
          options: ['“Ik zeg er niets meer over, maar je teamleider hoort het vanmiddag van mij.”', '“Zo zit je het project in de weg en dat weet je zelf ook.”', '“Ik ga hiermee naar je teamleider. Dat hoor je eerst van mij.”', '“Laat maar, ik zoek iemand anders die de meetwaarden wel levert.”'],
          answer: '“Ik ga hiermee naar je teamleider. Dat hoor je eerst van mij.”',
          why: 'Achter zijn rug gaan verwoest vertrouwen. Een oordeel over hem helpt niet, en een vervanger zoeken is niet aan jou.',
        },
        {
          q: 'Een monteur heeft zijn actie voor jou niet af. Waar bespreek je dat?',
          options: ['In het dagoverleg, zodat de ploeg ervan leert', 'Apart, onder vier ogen, en op het bord staat dat hij openstaat', 'In een mail aan de hele ploeg met zijn naam bij de actie', 'Nergens, want een actie die niet af is, overkomt de beste weleens'],
          answer: 'Apart, onder vier ogen, en op het bord staat dat hij openstaat',
          why: 'Voor de groep gaat hij zijn gezicht redden. Een mail aan allen is openbaar, en zwijgen maakt de afspraak waardeloos.',
        },
        {
          q: 'Je sprak dinsdag met een monteur af dat hij iets aan een machine zou nakijken. Hij deed het niet. Hij is twintig jaar ouder dan jij en kent de machine beter. Wat zeg je?',
          options: ['“Sorry dat ik het zeg, het zal aan mij liggen, maar ik wacht op de actie.”', '“Met jouw ervaring had ik eerlijk gezegd beter verwacht.”', '“We spraken dinsdag af. Wat zie jij aan die machine dat ik niet zag?”', '“Ik zeg niets over de afspraak, jij weet vast wat je doet.”'],
          answer: '“We spraken dinsdag af. Wat zie jij aan die machine dat ik niet zag?”',
          why: 'Sorry zeggen maakt de vraag klein, een verwijt over ervaring kwetst, en zwijgen laat jou zonder gegevens. Een vraag haalt zijn kennis op.',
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
          q: 'Ahmed had beloofd je een lijst uit het systeem te geven. Die is er niet. Hij zegt: “De export doet het niet sinds de update.” Wat zeg je nu?',
          options: ['“We spraken maandag af, dat had je toen ook kunnen melden.”', '“Dan zoeken we het samen uit. Welke dag kun je dan de lijst hebben?”', '“Vervelend voor je, maar de lijst blijft nodig.”', '“Dan regel ik de export met ICT en hoef jij niets te doen, ik geef je de lijst.”'],
          answer: '“Dan zoeken we het samen uit. Welke dag kun je dan de lijst hebben?”',
          why: 'Wat hem tegenhoudt ligt nu op tafel. Een verwijt of alleen de eis herhalen helpt niet, en alles overnemen haalt de afspraak bij hem weg.',
        },
        {
          q: 'Iemand levert niet wat hij je beloofde. Koppel de eerste, tweede en derde keer aan de stap die dan past.',
          kind: 'match',
          pairs: [
            ['Eerste keer', 'Vragen wat er gebeurde en helpen'],
            ['Tweede keer', 'Zeggen dat het vaker gebeurt en iets kleiners afspreken'],
            ['Derde keer', 'Naar zijn teamleider, nadat je het hem hebt gezegd'],
          ],
          why: 'De stap wordt zwaarder als het zich herhaalt. Bij elke stap blijf je bij de feiten.',
        },
        {
          q: 'Een collega levert voor de derde keer niet wat hij beloofde, en je gaat ermee naar zijn teamleider. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Zeg tegen de collega dat je naar zijn teamleider gaat', 'Vertel de teamleider de feiten, en dat de collega het weet', 'Laat de teamleider op basis van die feiten kiezen wat er gebeurt'],
          why: 'Hij hoort het eerst. Dan pas de feiten aan de teamleider, en hij beslist over tijd en inzet.',
        },
        {
          q: 'Je ziet een monteur aan een draaiende machine werken zonder de beschermkap. Op het actiebord staat al een actie over die kap, met een dag die nog niet voorbij is. Wat doe je?',
          options: ['Meteen de leidinggevende op de vloer erbij halen', 'Wachten tot de afgesproken dag van die actie voorbij is', 'De ontbrekende kap in de volgende vergadering over veiligheid noemen', 'Hem er morgen onder vier ogen op aanspreken'],
          answer: 'Meteen de leidinggevende op de vloer erbij halen',
          why: 'Veiligheid wacht niet op een vuistregel over herhaling. Wachten, vergaderen of tot morgen uitstellen laat het gevaar bestaan.',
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
        { term: 'Niet nagekomen afspraak', def: 'Wat beloofd was en er op de afgesproken dag niet is.' },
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
            'In deze les ben je junior Lean-consultant bij een klant. Je begeleidt een team; jij bent niet hun baas en je vertrekt een keer.\n\nZolang jij iedereen achterna zit, hoeft niemand elkaar aan te spreken. Mensen leiden (Teamdynamiek) noemt het als herkenningsteken: alleen de consultant loopt achter gemiste acties aan.',
            'Meestal doe je dit uit goede wil: het moet toch gebeuren. In de praktijk leert het team zo dat jij de afspraken bewaakt. In groepstaken doen mensen vaak minder als niemand hun aandeel ziet. Een naam die iedereen ziet, helpt daartegen.',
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
            'Spreek met de teamleider af dat het team zelf zijn doel en afspraken kiest. Elk stuk krijgt een eigenaar die iedereen ziet, op het bord. De teamleider stelt de vraag, niet jij: “Wie heeft iets dat openstaat, en wat heb je nodig?” Vraagt een teamlid een ander naar zijn actie, laat dat dan gebeuren.',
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
            'Stel voor dat de twee teamleiders samen gaan zitten, en vraag: “Van wie is dit stuk, en wat verwacht de ander ervan?” Jij mag de vraag stellen en helpen het op te schrijven. Wie de eigenaar wordt, beslissen zij, of anders hun gezamenlijke baas.',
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
            'Zet een stap terug: zeg vooraf tegen de teamleider dat je ophoudt met herinneren, en vraag of hij het overneemt. Stop dan echt. Er zal een keer iets blijven liggen. Laat het team dat zelf zien en oplossen. Slaat de teamleider zijn vraag een keer over, stel die dan niet zelf, maar praat onder vier ogen met hem.',
            'Bij gevaar wacht je niet: ga meteen naar de leidinggevende op de vloer. Gevaar betekent dat iemand gewond kan raken. Dreigt er grote schade voor de klant, meld dat dan aan de teamleider. Hoe je de actielijst zelf kort houdt, staat in de les “Acties die echt dicht gaan”.',
          ],
          why: [
            'Zonder een gemiste actie merkt het team niet dat het nu zelf moet kijken. Kleine schade leert meer dan jouw bericht.',
            'Stoppen is geen weglopen als je het aankondigt en iemand het overneemt. Zomaar verdwijnen is dat wel.',
          ],
          simpler: [
            'Denk aan de zijwieltjes van een fiets. Eraf halen geeft een keer een wiebel, en daarna kan het kind het zelf.',
            'Denk aan een ouder die niet meer vraagt of het huiswerk af is. Een keer gaat het mis, en daarna let het kind op.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een montageteam heeft een bord met acties. Jij stuurde elke maandag de herinneringen en bent daarmee gestopt, zoals afgesproken met de teamleider. De actie van Ahmed, een nieuwe sticker op de kar, blijft liggen.',
            ask: 'Wat doe jij, en wat doet de teamleider?',
            reveal: 'Jij zegt niets en wacht. Er is geen gevaar. De teamleider vraagt in het overleg: “Wie heeft iets dat openstaat?” Ahmed noemt het zelf, of een collega vraagt ernaar. Na afloop bespreek je met de teamleider wat goed ging.',
          },
          ask: ['c0', 'c1', 'r4'],
          model: { id: 'perf.conversation.peers.back', after: 'example' },
        },
      ],
      said: 'Wat je hoort in projecten: “Zolang jij erbij bent, gebeurt het. Daarna weet ik het niet.”',
      recall: [
        {
          q: 'Je merkt dat een team zijn acties pas oppakt nadat jij een berichtje stuurt. Wat is de beste eerste stap?',
          options: ['Vaker een berichtje sturen, zodat het tempo erin blijft', 'Een strenger berichtje sturen met de teamleider in kopie', 'De acties zelf overnemen, dan zijn ze zeker op tijd', 'Met de teamleider bespreken hoe het team dit zelf bijhoudt'],
          answer: 'Met de teamleider bespreken hoe het team dit zelf bijhoudt',
          why: 'Meer of strenger berichten sturen maakt jou nog meer degene die alles draaiende houdt. Zelf de acties overnemen haalt het werk helemaal bij het team weg.',
        },
        {
          q: 'Je wilt dat de mensen in een team elkaar zelf aanspreken op hun afspraken. Wat helpt daarbij? Kies alles wat klopt.',
          kind: 'all',
          options: ['De consultant belt wie achterloopt', 'Het team kiest zelf de afspraken', 'Een boete voor wie een afspraak te laat nakomt', 'Bij elke actie staat zichtbaar een naam', 'De consultant schrijft de acties voor'],
          answers: ['Het team kiest zelf de afspraken', 'Bij elke actie staat zichtbaar een naam'],
          why: 'Bel jij of schrijf jij de acties voor, dan blijft het bij jou. Een boete maakt van aanspreken straffen, en dan verzwijgen mensen hun fouten.',
        },
        {
          q: 'Planning en magazijn zeggen allebei dat de ander het materiaal uit het contract moet afroepen, dus laten leveren. Er gebeurt niets. Wat doe je?',
          options: ['Zelf kiezen dat het magazijn gaat afroepen, om verder te kunnen', 'De twee teamleiders samen vragen van wie dit werk is', 'De regels voor het afroepen mailen naar de betrokkenen', 'Wachten tot een van de twee afdelingen het afroepen oppakt'],
          answer: 'De twee teamleiders samen vragen van wie dit werk is',
          why: 'Kies jij, dan is het jouw regel. Een mail aan veel mensen leest niemand als de zijne, en bij wachten wordt er niets geleverd.',
        },
        {
          q: 'Je beloofde de analyse voor vrijdag en hebt hem niet. Wat zeg je in het overleg?',
          options: ['“De analyse komt eraan, er speelde de laatste tijd veel op het werk.”', '“Er zat een probleem in de data van de analyse, daar kon ik niets aan doen.”', '“Ik stuur de analyse na, laten we het niet te groot maken.”', '“Ik had hem vrijdag beloofd en heb hem niet. Dinsdag staat hij er.”'],
          answer: '“Ik had hem vrijdag beloofd en heb hem niet. Dinsdag staat hij er.”',
          why: 'Vaag zijn of de data de schuld geven klinkt als uitvlucht. Klein maken leert het team dat een gemiste dag niet telt.',
        },
        {
          q: 'Jij en een teamleider spraken af dat hij in zijn weekoverleg zelf vraagt hoe de acties staan. Een week later vergeet hij dat. Wat doe je?',
          options: ['Zelf de vraag stellen, zodat de acties toch doorgaan', 'In het overleg zeggen dat hij de vraag nu vergeet', 'Na het overleg met hem bespreken wat in de weg zat', 'De vraag laten zitten, want het is nu zijn overleg'],
          answer: 'Na het overleg met hem bespreken wat in de weg zat',
          why: 'Spring je in, dan leunt iedereen weer op jou. In het overleg erop wijzen kost hem gezicht, en zwijgen laat hem er alleen mee.',
        },
      ],
      practice: [
        {
          q: 'Je bent bijna klaar bij deze klant. Tot nu toe stuurde jij het team elke week een herinnering aan de acties. De teamleider vraagt: “Jij herinnert ze toch wel weer?” Wat zeg je?',
          options: ['“Ja, dat doe ik, dan kan het team op de wekelijkse herinnering rekenen.”', '“Ik wil ermee stoppen. Wil jij in jullie overleg naar de acties vragen?”', '“Nee, dat is nu echt niet mijn taak, dat had je moeten weten.”', '“Misschien, als ik die week tijd heb voor de acties.”'],
          answer: '“Ik wil ermee stoppen. Wil jij in jullie overleg naar de acties vragen?”',
          why: 'Zeg je ja, dan blijft het aan jou hangen, ook als je weg bent. Bot weigeren kost goede wil, en bij “misschien” weet niemand waar hij aan toe is.',
        },
        {
          q: 'Je stopt met herinneren: het team houdt zijn acties zelf bij op een bord. De teamleider vraagt bezorgd: “En als er dan iets misgaat?” Wat zeg je?',
          options: ['“Dat is dan voor de afdeling zelf, ik ben er tegen die tijd niet meer.”', '“Dan neem ik de acties weer over, maak je daar niet druk om.”', '“Je ziet het op het bord. Bij gevaar ga ik naar de leidinggevende op de vloer.”', '“Dat gaat niet gebeuren, het team kan die acties heus wel dragen en ik zie het wel.”'],
          answer: '“Je ziet het op het bord. Bij gevaar ga ik naar de leidinggevende op de vloer.”',
          why: 'Wegwuiven of alles beloven lost zijn zorg niet op. Zeg wat hij wel kan zien en wanneer jij toch ingrijpt.',
        },
        {
          q: 'Je werkt als consultant met een team en stapt langzaam terug. Koppel wat er gebeurt aan wat jij doet.',
          kind: 'match',
          pairs: [
            ['Acties bewegen pas na jouw bericht', 'De teamleider voortaan zelf naar de acties laten vragen'],
            ['Twee ploegen wijzen naar elkaar over wie iets doet', 'De twee teamleiders samen laten kiezen wie het doet'],
            ['Jij haalt zelf een afspraak niet', 'Het hardop zeggen en een nieuwe dag noemen'],
          ],
          why: 'Elk geval vraagt iets anders, maar elke keer wordt weer duidelijk van wie het is.',
        },
        {
          q: 'Je wilt dat een ploeg elkaar zelf aanspreekt. In het overleg zegt een monteur tegen een ander, over een actie die is blijven liggen: “Jij had dit toch?” Wat doe je?',
          options: ['Ingrijpen en uitleggen hoe je een afspraak netjes navraagt', 'De vraag zelf overnemen', 'Na afloop de vrager zeggen dat niet te doen', 'Even niets doen en de ander laten antwoorden'],
          answer: 'Even niets doen en de ander laten antwoorden',
          why: 'Zo klinkt het als collega’s elkaar aanspreken. Spring je ertussen of verbied je het, dan stoppen ze ermee en ben jij weer de scheidsrechter.',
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

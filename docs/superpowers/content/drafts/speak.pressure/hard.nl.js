// speak.pressure (NL), onderwerp hard: Onderbrekingen en lastige vragen. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.pressure.abc',
      gist: 'Word je onderbroken, laat dan horen dat het aankwam, geef eerst antwoord en vraag of het genoeg is.',
      title: 'Erken, antwoord, check',
      pre: [
        {
          q: 'Je bent halverwege je verhaal en de directeur vraagt: “En wat kost dat?” Je weet het: ongeveer 6.000 euro. Je wilt dat hij daarna weer meeluistert. Wat doe je?',
          hint: 'Waar zit hij met zijn hoofd op het moment dat hij het vraagt?',
          options: [
            'Je zegt dat je er op het eind op terugkomt, en gaat door',
            'Je noemt de 6.000 euro en vraagt of dat zo genoeg is',
            'Je legt eerst rustig uit waar dat bedrag uit bestaat',
            'Je zegt dat het een goede vraag is en maakt je verhaal af',
          ],
          answer: 'Je noemt de 6.000 euro en vraagt of dat zo genoeg is',
          why: 'Hij wil nu een getal, dus dat krijgt hij. Daarna hoor je of hij verder wil. “Ik kom erop terug” redt je opbouw, maar hij zit de rest van je verhaal op dat bedrag te wachten.',
        },
      ],
      parts: [
        {
          id: 'hear',
          title: 'Laat horen dat het aankwam',
          teach: [
            'Je vertelt bij een groothandel in medicijnen over de retouren: dozen die apotheken terugsturen. Carla praat erdoorheen: “Ligt dat niet aan de vrijdag?”\n\nGa je meteen verdedigen, dan lijkt het of je haar niet hoorde. Zeg eerst een woord of twee: “Snap ik.” Of noem het ding zelf: “De vrijdag, ja.” Dat heet erkennen in één woord.\n\n“Klopt” zeg je pas als het klopt. Horen is iets anders dan gelijk geven.',
          ],
          why: [
            'Wie onderbreekt, wil eerst weten of zijn punt is aangekomen. Merkt hij dat niet, dan zegt hij het vaak nog een keer, en harder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'answer',
          title: 'Dan meteen het antwoord',
          teach: [
            'Na je woord komt het antwoord, in de eerstvolgende zin. Niet de aanloop, niet hoe je het hebt gemeten. In “Je antwoord in de eerste zin” heb je dat geoefend; midden in een verhaal telt het nog zwaarder.\n\nCarla: “Ligt dat niet aan de vrijdag?” Jij: “De vrijdag, ja. Nee, ook op dinsdag liggen ze vier dagen.”\n\nWeet je het niet, dan is dat je antwoord: “Dat weet ik niet, ik kijk het na.”',
          ],
          why: [
            'Begin je met uitleg, dan hoort de ander pas aan het eind of het ja of nee is. Tot dan luistert hij half.',
          ],
          ask: ['r1'],
        },
        {
          id: 'check',
          title: 'Vraag of het genoeg is',
          model: { id: 'speak.pressure.abc.check', after: 0 },
          teach: [
            'Na je antwoord weet je niet of je haar vraag had. Dus vraag je het: “Is dat genoeg voor nu?” of “Helpt dat?” Dan ben je stil.\n\nZegt ze ja, dan ga je met één zin terug: “Goed, de tweede tafel dus.” Zegt ze nee, dan hoor je wat er nog ontbreekt.\n\nDit heet checken. “Snap je?” doet het niet: dat klinkt alsof jij haar overhoort.',
          ],
          why: [
            'Zonder die vraag raad je. Misschien praat je door terwijl zij nog bij haar punt zit, en dan komt de onderbreking terug.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Je zegt: “Retouren liggen nu vier dagen voor ze zijn gecontroleerd.”\n\nGijs, de ploegleider van het magazijn, valt in: “Wij hebben ’s ochtends geen tijd voor die retouren, hoor.”\n\nJij: “De ochtend, ja. Daarom staat de tweede controletafel ’s middags. Helpt dat?”\n\nGijs: “En waar moet die tafel komen te staan?”\n\nJij: “Naast de laaddeur, daar is plek. Is dat genoeg voor nu?”\n\nHij knikt. “Goed,” zeg je. “Dan wat het oplevert.”',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Een ronde met een onderbreking',
          teach: [
            'Nu een ronde Onder druk. De app stelt je een vraag over een proef, je begint te antwoorden, en onderweg komt iemand ertussen.\n\nOnthoud deze feiten, want de app geeft er geen: omstellen duurde 40 minuten en in de proef 28. Jij wilt door met een tweede machine. Komt de onderbreking, maak dan je verhaal niet af. Ga eerst naar hem: je woord, je antwoord, je vraag.',
          ],
          why: [
            'Op papier lijken drie stappen makkelijk. Met iemand die door je zin heen praat, moet je ze een paar keer gedaan hebben.',
          ],
          drill: { id: 'pressure', promptId: 'pressure:p01' },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat een directeur na een overleg kan zeggen: “Fijn dat ik gewoon even iets kon vragen.”',
      recall: [
        {
          q: 'Je stelt een tweede controletafel voor de retouren voor. Gijs, de ploegleider, valt in: “Daar hebben wij geen mensen voor.” Jij denkt dat het met de ploeg van nu wel kan. Met welk begin laat je horen dat het aankwam, zonder hem gelijk te geven?',
          hint: 'Welk begin noemt zijn zorg, en zegt nog niet wie er gelijk heeft?',
          options: [
            '“De mensen, ja. Volgens mij kan het met wie er nu is.”',
            '“Klopt, Gijs. Al denk ik dat het met deze ploeg wel kan.”',
            '“Volgens het rooster zijn er ’s middags mensen genoeg.”',
            '“Daar heb ik over nagedacht, laat me even verder gaan.”',
          ],
          answer: '“De mensen, ja. Volgens mij kan het met wie er nu is.”',
          why: '“De mensen, ja” laat horen wat je hoorde, zonder te zeggen dat hij gelijk heeft. Met “Klopt” zeg je eerst ja en daarna het tegendeel. Het rooster is een antwoord, maar hij merkt niet dat zijn zorg is aangekomen.',
        },
        {
          q: 'Carla vraagt midden in je verhaal: “Geldt dit ook voor de dozen uit de koeling?” Die zaten niet in de proef, en je weet niet hoe het daar uitpakt. In maart wil je ze testen. Welke reacties geven haar meteen antwoord? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Weet ze na de tweede zin waar ze aan toe is?',
          options: [
            '“Snap ik. Dat bewijst deze proef niet, die ging om de gewone dozen.”',
            '“De koeling, ja. Daar zitten weer heel eigen regels aan.”',
            '“De koeling, ja. Nog niet, die testen we in maart apart.”',
            '“Snap ik. Eerst even hoe we die proef hebben opgezet.”',
            '“De koeling, ja. Dat weet ik niet, die zat niet in de proef.”',
          ],
          answers: [
            '“Snap ik. Dat bewijst deze proef niet, die ging om de gewone dozen.”',
            '“De koeling, ja. Nog niet, die testen we in maart apart.”',
            '“De koeling, ja. Dat weet ik niet, die zat niet in de proef.”',
          ],
          why: 'Niet bewezen, nog niet en weet ik niet zijn alle drie een antwoord. “Daar zitten eigen regels aan” klinkt deskundig, maar ze weet nog niet of het nu geldt. Hoe de proef was opgezet, komt pas als ze ernaar vraagt.',
        },
        {
          q: 'Gijs vroeg wat de tweede tafel kost. Je zei: “Twee uur werk per middag.” Hij kijkt nog even bedenkelijk. Waarover hij twijfelt, weet je niet. Wat zeg je?',
          hint: 'Wie moet zeggen of het antwoord genoeg was?',
          options: [
            '“Duidelijk zo? Mooi, dan ga ik door met de retouren.”',
            '“Snap je wat ik bedoel met die twee uur per middag?”',
            '“Heb je zo je antwoord, of zit je nog ergens mee?”',
            '“Ik leg die twee uur per middag nog eens uitgebreider uit.”',
          ],
          answer: '“Heb je zo je antwoord, of zit je nog ergens mee?”',
          why: 'Hij mag zeggen wat er nog zit. “Duidelijk zo? Mooi” beantwoordt zichzelf, en “Snap je” legt het bij hem. Nog meer uitleg kan verkeerd gokken: je weet niet wat hem dwarszit.',
        },
        {
          q: 'Carla onderbreekt: “Vier dagen? Vorige maand zei je drie.” Die drie ging over één rustige week, de vier over de hele maand. Ze kijkt je fronsend aan. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wat weet je na je antwoord nog niet over haar?',
          options: [
            '“Nee hoor, ik zei toen ongeveer drie. Dat is wel iets anders.”',
            '“Snap ik. Na afloop stuur ik je de cijfers van beide weken.”',
            '“Klopt, drie was een rustige week. De maand is vier. Dan nu de kosten.”',
            '“Klopt, drie was een rustige week. De maand is vier. Helpt dat?”',
          ],
          answer: '“Klopt, drie was een rustige week. De maand is vier. Helpt dat?”',
          close: '“Klopt, drie was een rustige week. De maand is vier. Dan nu de kosten.”',
          why: 'Beide goede antwoorden leggen het verschil uit. Maar ze fronst: met “Helpt dat?” hoor je of haar punt weg is. Ga je meteen naar de kosten, dan zit zij misschien nog bij die drie dagen en onderbreekt ze je weer. Doorgaan is prima als je haar al ziet knikken.',
        },
        {
          q: 'Je stelt een tweede controletafel voor de retouren voor. Carla onderbreekt: “Is zo’n tweede tafel niet een dure grap?” De tafel kost twee uur per dag en scheelt twee dagen wachten. Zet je reactie in de goede volgorde.',
          kind: 'order',
          hint: 'Wat moet ze eerst merken, voordat cijfers zin hebben?',
          items: [
            '“De kosten, ja.”',
            '“Twee uur per dag, en retouren liggen twee dagen korter.”',
            '“Is dat genoeg voor nu?”',
            '“Goed. Dan de planning.”',
          ],
          why: 'Eerst merkt ze dat het aankwam, dan krijgt ze antwoord, dan mag ze zeggen of er nog iets zit. Pas na haar ja ga je terug naar je verhaal.',
        },
      ],
      practice: [
        {
          q: 'Aan de keukentafel vertel je over je vakantie. Je moeder valt in: “Hebben jullie daar wel goed gegeten?” Koppel elke stap aan de zin.',
          kind: 'match',
          hint: 'Zoek eerst de zin die niets anders doet dan laten horen dat je haar hoorde.',
          pairs: [
            ['Laten horen dat het aankwam', '“Het eten, ja.”'],
            ['Antwoord geven', '“Elke avond vis, mam.”'],
            ['Checken', '“Ben je nu gerust?”'],
            ['Terug naar je verhaal', '“Goed, die veerboot dus.”'],
          ],
          why: 'Zo krijgt je moeder haar antwoord en jij je veerboot. Sla je het checken over, dan komt halverwege de overtocht de vraag of je ook groente at.',
        },
      ],
      situation: {
        scene: 'Je praat het MT van de groothandel bij over de retouren. Bij je tweede zin zegt de directeur: “Wat levert zo’n tweede tafel nou op?” Je weet uit de proef: retouren liggen dan twee dagen in plaats van vier.',
        ask: 'Wat zeg je, in drie korte zinnen?',
        model: '“De opbrengst, ja. Retouren liggen dan twee dagen in plaats van vier. Is dat genoeg voor nu?”',
        rubric: [
          'Je laat eerst in een paar woorden horen dat het aankwam',
          'Het antwoord zit in de zin die daarop volgt',
          'Je eindigt met een vraag of het genoeg is, en bent dan stil',
        ],
      },
      sayIt: 'Welke onderbreking verwacht je deze week? Zeg hardop je paar woorden, je antwoord en je vraag of het genoeg is.',
      terms: [
        { term: 'erkennen in één woord', def: 'Met een woord of twee laten horen dat de onderbreking aankwam, zonder al gelijk te geven.' },
        { term: 'checken', def: 'Na je antwoord vragen of het genoeg is, en dan wachten.' },
      ],
    },
    {
      id: 'speak.pressure.floor',
      gist: 'Houd het woord met één rustige zin, of geef het bewust weg en neem het daarna terug.',
      title: 'Je zin afmaken',
      pre: [
        {
          q: 'In een overleg bij een drukkerij praat de planner door je zin heen met een kleine aanvulling. Je zin is bijna af. Je wilt je punt maken en hem niet voor het hoofd stoten. Wat probeer je?',
          hint: 'Hoeveel heb je nog nodig, en wat mag hij daarna?',
          options: [
            'Je praat wat harder door, tot hij vanzelf ophoudt',
            'Je stopt, luistert en begint daarna je zin opnieuw',
            'Je zegt rustig dat je je zin afmaakt, en doet dat',
            'Je wacht tot hij klaar is en laat jouw zin zitten',
          ],
          answer: 'Je zegt rustig dat je je zin afmaakt, en doet dat',
          why: 'Eén gewone zin, en iedereen weet dat hij zo aan de beurt is. Harder praten werkt even, maar dan verstaat niemand nog iets. Stoppen is goed als hij iets belangrijks weet, maar dit is klein en je zin is bijna af.',
        },
      ],
      parts: [
        {
          id: 'finish',
          title: 'Eén rustige zin',
          teach: [
            'Je legt Petra, de directeur van een drukkerij, uit waarom orders vrijdag te laat weggaan. Niels, de planner, praat erdoorheen.\n\nZeg, op dezelfde toon en niet harder: “Ik maak mijn zin even af, dan hoor ik je.” Maak daarna die ene zin af, niet je hele verhaal. Kijk dan naar Niels: nu is hij.\n\nDat heet het woord houden. Het past als zijn punt kan wachten.',
          ],
          why: [
            'Je vraagt weinig: een paar tellen. Juist omdat het zo weinig is, gunnen mensen het je. Houd je daarna toch door, dan geloven ze de zin de volgende keer niet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'give',
          title: 'Geef het woord bewust weg',
          teach: [
            'Soms is stoppen slimmer. Geef het woord als hij iets weet wat jij niet weet, als het niet kan wachten, als de directeur iets vraagt, of als iemand zichtbaar boos is.\n\nZeg hardop “Ga maar”, en zet op je blad één woord: waar jij was.\n\nDan heb jij gekozen. Stilvallen omdat een ander harder praat, is iets anders.',
          ],
          why: [
            'Praat je door terwijl de ander iets weet wat je verhaal verandert, dan leg je netjes iets uit dat niet meer klopt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'back',
          title: 'Neem het daarna terug',
          model: { id: 'speak.pressure.floor.back', after: 0 },
          teach: [
            'Niels is klaar. Wacht je nu, dan gaat het gesprek zijn kant op.\n\nZeg zijn punt in een paar woorden terug, en dan waar je was: “De inkt neem ik mee. Ik was bij de tweede oorzaak.” Dat heet het woord terugnemen.\n\nGeen “zoals ik al zei” en geen “mag ik nu”. Het eerste klinkt als een verwijt, het tweede als een leerling.',
          ],
          why: [
            'Zijn punt terugzeggen kost vier woorden. Hij weet dat het niet verdwijnt, en hoeft het niet te blijven herhalen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Je zegt: “De eerste oorzaak: de platen voor de pers worden aan het eind van de dag gemaakt, in…”\n\nGijs: “Ja, en die plaatmachine hapert sinds maandag ook nog.”\n\nDat wist je niet. “Ga maar,” zeg je, en je schrijft op: platen.\n\nGijs vertelt over de machine. Als hij ademhaalt, zeg je: “Die haperende machine neem ik mee. Ik was bij de platen: die worden in één keer gemaakt, aan het eind van de dag.”',
          },
          ask: ['r2'],
        },
        {
          id: 'third',
          title: 'De derde keer',
          teach: [
            'Niels komt voor de derde keer. Nog een keer dezelfde zin, of harder praten, helpt nu weinig.\n\nZeg hardop dat je merkt dat het hem hoog zit, zonder verwijt. Stel voor dat hij eerst alles vertelt en dat jij daarna je verhaal afmaakt. Is er een voorzitter, dan kun je haar ook vragen om jou twee minuten te geven.\n\nEn zoek hem na afloop even op.',
          ],
          why: [
            'Drie keer hetzelfde punt betekent meestal dat hij denkt dat niemand het meeneemt. Dat los je niet op door je zin beter te verdedigen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'Een ronde: de derde keer',
          teach: [
            'Nu een ronde Echte situaties. Iemand onderbreekt je voor de derde keer en jij pakt het woord terug.\n\nLees de opdracht, ga staan en kijk naar een lege stoel: daar zit hij. Zeg je zin tegen die stoel, rustig en niet harder dan je praat. Houd het kort: hij moet na jouw zin nog aan de beurt kunnen komen.',
          ],
          why: [
            'Vlak na de derde keer is de neiging om te snauwen groot. Heb je de zin al eens hardop gezegd, dan ligt er iets rustigers klaar.',
          ],
          drill: { id: 'real', promptId: 'work:w21' },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Twee mensen, één verhaal',
          teach: [
            'Nu hardop. Petra vraagt waarom de vrijdagorders te laat weggaan. De feiten blijven in beeld.\n\nPraat gewoon door: onderweg komt Niels ertussen. Kies zelf: je zin afmaken, of het woord geven en terugnemen. Eindig bij je voorstel.\n\nNeem je niet op? Tik dan zelf op “Volgende zin”, midden in een zin.',
          ],
          why: [
            'Je weet dat hij komt, maar niet bij welk woord. Zo gaat het in een overleg ook, en dan wil je al snel harder of sneller gaan praten.',
          ],
          voice: {
            kind: 'reply',
            text: 'Oorzaak één: klanten sturen bestanden laat. Twee: drukplaten worden in één ronde gemaakt, aan het eind van de dag. Voorstel: twee rondes, elf en drie uur, twee weken proef.',
            lines: [
              'Vertel. Waarom gaan onze vrijdagorders steeds te laat de deur uit?',
              'Ho, wacht even. Mijn mensen treuzelen niet met die platen. Wij krijgen de bestanden soms pas om vier uur binnen.',
            ],
            cutIn: 15,
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['cameBack', 'decisionSaid', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat een collega in de gang kan zeggen: “Knap. Je liet hem uitpraten en toch kreeg je je voorstel erdoor.”',
      recall: [
        {
          q: 'Je zegt net dat de platen te laat klaar zijn, en Niels roept: “En de inkt dan!” Je zin is bijna af. Je wilt die zin afmaken en het rustig houden. Wat zeg je?',
          hint: 'Wat krijgt hij met jouw zin te horen over wat er zo gaat gebeuren?',
          options: [
            '“Nog vijf woorden, Niels, en dan de inkt.”',
            '“Niels, nu praat je door mij heen. Dat is lastig.”',
            '“Ik vertel eerst mijn verhaal, daarna de vragen.”',
            '“Sorry, de inkt. Zeg maar, ik wacht wel even.”',
          ],
          answer: '“Nog vijf woorden, Niels, en dan de inkt.”',
          why: 'Hij weet dat jij nog even praat en dat de inkt daarna komt. Zeggen dat hij door je heen praat klopt, maar dan gaat het over hem. “Eerst mijn verhaal” vraagt veel meer dan een zin, en hij wacht dat niet af.',
        },
        {
          q: 'Je legt Petra, de directeur, uit waarom vrijdagorders te laat weggaan, en er komt steeds iemand tussen. In welke gevallen geef je het woord bewust weg? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel bij elk geval: kan dit wachten tot je zin af is?',
          options: [
            'Niels zegt dat de nieuwe inkt sinds gisteren niet droogt, nieuw voor jou',
            'Niels wil even kwijt dat het dinsdag ook erg druk was',
            'Petra vraagt of dit de klant van aanstaande vrijdag raakt',
            'Een collega maakt een grapje over de koffie uit de automaat',
            'Een drukker zegt fel dat zijn ploeg de schuld krijgt',
          ],
          answers: [
            'Niels zegt dat de nieuwe inkt sinds gisteren niet droogt, nieuw voor jou',
            'Petra vraagt of dit de klant van aanstaande vrijdag raakt',
            'Een drukker zegt fel dat zijn ploeg de schuld krijgt',
          ],
          why: 'Een nieuw feit en een vraag van de directeur gaan voor. Wie fel zegt dat zijn ploeg de schuld krijgt, hoort je uitleg pas als hij zelf is gehoord. De drukke dinsdag kan na je zin, en een grapje over de koffie vraagt hooguit een glimlach.',
        },
        {
          q: 'Niels is klaar over de pers die vlekken geeft. Jij was bij de tweede oorzaak: de bestanden komen laat. Met welke zin ga je daar verder, zonder dat Niels zich weggezet voelt?',
          hint: 'Wat hoort Niels over zijn punt, en wat hoort de rest over waar je bent?',
          options: [
            '“Zoals ik al aan het zeggen was: de bestanden komen laat.”',
            '“De pers noteer ik. Terug naar oorzaak twee: de bestanden.”',
            '“Ben je klaar? Dan kan ik nu eindelijk naar de bestanden.”',
            '“Sterk punt. Misschien moeten we daar maar eerst over praten.”',
          ],
          answer: '“De pers noteer ik. Terug naar oorzaak twee: de bestanden.”',
          why: 'Zijn punt blijft staan en jij bent weer bij het jouwe. “Zoals ik al aan het zeggen was” klinkt als een tik op de vingers. En wie voorstelt eerst over de pers te praten, geeft het hele verhaal weg.',
        },
        {
          q: 'Je legt de ploeg iets uit en hebt geen haast. Niels onderbreekt je voor de derde keer, weer over de machine. Twee keer zei je al: “Straks ben jij.” Hij wordt er alleen maar feller van. Wat is nu het beste?',
          kind: 'best',
          hint: 'Wat heb je de vorige twee keer al geprobeerd?',
          options: [
            '“Ik maak mijn zin even af, Niels. Daarna ben jij.”',
            '“Niels, dit is de derde keer. Zo werkt dit niet, hoor.”',
            '“Prima, vertel jij het verder maar, jij weet dit beter.”',
            '“Niels, dit zit je hoog. Vertel alles, dan rond ik af.”',
          ],
          answer: '“Niels, dit zit je hoog. Vertel alles, dan rond ik af.”',
          close: '“Ik maak mijn zin even af, Niels. Daarna ben jij.”',
          why: 'Wachten hielp twee keer niet: de machine zit hem dwars, en zolang hij dat niet kwijt kan, komt hij terug. Laat hem dus vertellen, en spreek af dat jij daarna verdergaat. De eerste keer was “ik maak mijn zin even af” wel goed. Tellen hoe vaak hij het deed, geeft ruzie.',
        },
        {
          q: 'Niels valt in met iets wat jij niet wist, over de nieuwe lijm. Jij zegt “Ga maar”. Zet het vervolg in de goede volgorde.',
          kind: 'order',
          hint: 'Wat kun je pas terugzeggen als je het helemaal gehoord hebt?',
          items: [
            'Je zet één woord op je blad: waar jij was',
            'Je luistert tot hij klaar is',
            'Je zegt zijn punt in een paar woorden terug',
            'Je zegt waar je was en gaat verder',
          ],
          why: 'Het woord op je blad zet je meteen, want na zijn verhaal ben je het kwijt. Dan luister je, zeg je zijn punt terug en pak je je eigen draad.',
        },
        {
          q: 'Je bent net aan je voorstel begonnen en Niels valt in: “Twee plaatrondes, dat trekt mijn ploeg niet!” Jij kent zijn rooster niet. Zonder zijn ploeg kan je plan niet doorgaan. Wat doe je?',
          hint: 'Wie van jullie weet hier het meest van?',
          options: [
            'Je geeft hem het woord, want hij weet iets wat jij niet weet',
            'Je maakt eerst je hele voorstel af, dan snapt hij het verband',
            'Je zegt dat twee rondes in een proef best te doen moeten zijn',
            'Je belooft het later uit te zoeken en praat verder over je plan',
          ],
          answer: 'Je geeft hem het woord, want hij weet iets wat jij niet weet',
          why: 'Of de ploeg het trekt, beslist over je voorstel. Praat je eerst af, dan leg je iets uit dat misschien niet kan. “Best te doen” zeg je zonder het rooster te kennen.',
        },
      ],
      practice: [
        {
          q: 'Je neefje van zes komt voor de derde keer door je verhaal met een dinosaurus. Twee keer zei je “zo meteen”. Wat werkt nu?',
          hint: 'Wat wil hij eigenlijk, en wat wil jij daarna nog?',
          options: [
            '“Nu even niet!” en dan iets harder verder vertellen',
            '“Vertel alles over die T. rex, daarna mag ik weer.”',
            '“Zo meteen, zei ik al,” en doorpraten alsof hij weg is',
            '“Jij wint,” en je eigen verhaal dan maar laten zitten',
          ],
          answer: '“Vertel alles over die T. rex, daarna mag ik weer.”',
          why: 'Een derde “zo meteen” gelooft hij niet meer. Laat hem dus eerst vertellen, en spreek af dat jij daarna aan de beurt bent. Met een collega die steeds over hetzelfde begint, werkt het net zo.',
        },
        {
          q: 'Je vertelt iets in een overleg en een collega praat door je heen. Wat doe je op elk van deze vier momenten?',
          kind: 'match',
          hint: 'Kijk per moment: wie heeft nu iets wat de zaal nodig heeft?',
          pairs: [
            ['Hij vult iets kleins aan en je zin is bijna af', 'Je zin afmaken'],
            ['Hij weet iets wat jouw verhaal verandert', 'Stoppen en hem laten vertellen'],
            ['Hij is uitgesproken en iedereen kijkt rond', 'Zijn punt kort herhalen en zelf verdergaan'],
            ['Hij komt voor de derde keer met hetzelfde', 'Zeggen dat je merkt dat het hem dwarszit'],
          ],
          why: 'Is het klein, dan kan het wachten tot na je zin. Is het nieuw en belangrijk, dan moet iedereen het horen. Is hij klaar, ga dan zelf verder, anders begint iemand anders. En komt hij steeds terug, dan helpt alleen vragen wat er speelt.',
        },
      ],
      situation: {
        scene: 'Werkoverleg bij de drukkerij. Je zegt: “Vorige week gingen zes orders te laat weg, en vier daarvan…” De chef verkoop valt in: “Maar die klanten leverden zelf te laat aan.” Je weet dat dat voor twee orders klopt. Je zin is nog niet af, en zijn punt kan even wachten.',
        ask: 'Wat zeg je, en wat doe je daarna?',
        model: '“Ik maak mijn zin even af. Vier daarvan wachtten op platen.” Dan kijk ik hem aan: “Jij zei: klanten leveren laat aan. Dat klopt voor twee.”',
        rubric: [
          'Je houdt het woord met één rustige zin, zonder verwijt',
          'Je maakt alleen die zin af, niet je hele verhaal',
          'Daarna krijgt zijn punt de beurt',
        ],
      },
      sayIt: 'Zeg hardop, staand: je zin om het woord te houden, en je zin om het terug te nemen. Drie keer, steeds even rustig.',
      terms: [
        { term: 'het woord houden', def: 'Terwijl iemand je in de rede valt: met één rustige zin zeggen dat je je zin afmaakt, en alleen dat doen.' },
        { term: 'het woord terugnemen', def: 'Nadat de ander is uitgepraat: zijn punt kort terugzeggen en dan zeggen waar je was.' },
      ],
    },
    {
      id: 'speak.pressure.loaded',
      gist: 'Hoor wat een vraag voor waar aanneemt, geef toe wat klopt, benoem de aanname en geef antwoord.',
      title: 'Een vraag met een addertje',
      pre: [
        {
          q: 'Op een bloemenveiling vraagt een teamleider: “Waarom maken jullie alles ingewikkelder?” Jullie voerden één extra scan in. Wat valt je op?',
          hint: 'Wat moet al waar zijn voordat je op “waarom” kunt antwoorden?',
          options: [
            'Hij neemt al aan dat het ingewikkelder is',
            'Hij wil weten hoe lang die scan duurt',
            'Hij is tegen de scan en wil er niet aan',
            'Hij vraagt om uitleg van het hele plan',
          ],
          answer: 'Hij neemt al aan dat het ingewikkelder is',
          why: 'Leg je meteen uit waarom, dan zeg je eigenlijk dat het ingewikkelder is. Dat staat nog niet vast. Of hij tegen de scan is, weet je ook niet: hij kan best een punt hebben. Vraag dus eerst wat er voor hem lastiger werd.',
        },
      ],
      parts: [
        {
          id: 'spot',
          title: 'Wat neemt de vraag aan?',
          teach: [
            'Op de veiling vraagt Ronald, ploegleider: “Waarom duurt die nieuwe scan van jullie zo lang?” Wie begint met uitleggen, heeft al toegegeven dat hij lang duurt. Misschien is dat niet eens gemeten.\n\nWat een vraag stilletjes voor waar houdt, heet hier de aanname. Zit er iets in waar je last van krijgt, dan zit er een addertje onder.\n\nNiet elke scherpe vraag heeft er een. “Waar staat de scanner?” is gewoon een vraag.',
          ],
          why: [
            'Een aanname hoor je slecht, omdat ze niet als bewering klinkt. Zet er in je hoofd “is dat zo?” achter, en ze komt boven.',
          ],
          ask: ['r0'],
        },
        {
          id: 'fair',
          title: 'Geef toe wat klopt',
          teach: [
            'Nog eens Ronald: “Waarom duurt die scan van jullie zo lang?” Drie stappen. Eerst wat terecht is: “Vanochtend stond er een rij bij de poort, dat klopt.” Dan de aanname, rustig en zonder zijn woord te herhalen: “Of dat door de scan komt, weet ik nog niet.” Dan antwoord: “Morgen klok ik met en zonder.”\n\nZeg niet “hij duurt niet lang”. Dan hangt het woord ‘lang’ nog een keer in de zaal, nu met jouw stem.',
          ],
          why: [
            'Een handleiding voor presentaties van Northern Illinois University raadt aan niet terug aan te vallen: haal de terechte kritiek uit de aanval en geef daar antwoord op. Dat is advies, geen proef.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dodge',
          title: 'Niet ontwijken',
          model: { id: 'speak.pressure.loaded.dodge', after: 0 },
          teach: [
            'Na de aanname komt er een antwoord. Ontwijken kan op drie manieren: over iets anders beginnen, een vraag terugwerpen, of alleen zeggen dat de aanname niet klopt en dan stoppen.\n\n“Zo zit het niet” is geen antwoord. “Zo zit het niet: de oude scanner blijft er tot april naast staan” wel.\n\nKlopt de aanname gewoon? Sla het rechtzetten dan over en antwoord.',
          ],
          why: [
            'Wie iets vraagt en niets terugkrijgt, denkt al snel dat er iets te verbergen is. De mensen eromheen denken dat ook.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. In de kantine van de veiling vraagt Ronald, met zijn ploeg erbij: “Jullie hebben zeker al besloten dat mijn nachtploeg te duur is?”\n\nJe weet: er is niets besloten. De nacht draait wel de meeste overuren, en die ga je volgende week meten.',
            ask: 'Wat is terecht, wat is de aanname, en wat antwoord je?',
            reveal: '“Ik kijk naar de nacht, dat klopt: daar zitten de meeste overuren. Besloten is er niets. Volgende week meet ik waar die uren aan opgaan, en ik wil dat jij meekijkt.”\n\nEr staat nergens “te duur”. Hij hoort wat waar is, wat niet, en wat er nu gebeurt.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Een ronde met een directeur',
          teach: [
            'Nu een ronde Spreekstructuren. Een directeur stelt je een vraag met een addertje. De app laat de drie stappen zien, dus kiezen hoef je niet.\n\nNeem een paar tellen. Zoek eerst wat de vraag voor waar houdt, en daarna wat eraan klopt. Begin dan pas met praten, en eindig bij je antwoord.',
          ],
          why: [
            'Bij zo’n vraag wil je lijf meteen verdedigen. Twee tellen zoeken naar de aanname haalt de scherpte uit je eerste zin.',
          ],
          drill: { id: 'frame', promptId: 'frame:f67', frameKnown: true },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: '“Hoe oud ben jij eigenlijk?”',
          teach: [
            'Nu hardop. Een man van de veiling twijfelt aan jou: je leeftijd, je ervaring. De feiten blijven in beeld.\n\nGeef toe wat klopt, zonder jezelf kleiner te maken. Zeg wat je wel komt doen. En beweer niets wat je niet hebt gezien.\n\nHij wacht misschien niet tot je klaar bent.',
          ],
          why: [
            'Over je leeftijd win je geen discussie, en dat hoeft ook niet. Wel over wat je hebt gezien en wat je daarna doet.',
          ],
          voice: {
            kind: 'reply',
            text: 'Je bent 28, drie jaar consultant, nooit op een veiling gewerkt. Je liep twee dagen mee: karren wachten het langst bij de uitgang van de koeling.',
            lines: [
              'Hoe oud ben jij eigenlijk? Wij doen dit al twintig jaar, en nu komt iemand zonder ervaring ons vertellen dat het fout gaat?',
              'En wat heb jij in twee dagen gezien dat wij nog niet wisten?',
            ],
            cutIn: 20,
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['namedAssumption', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat een ploegleider later kan zeggen: “Ik zat je te pesten met die vraag, en je gaf gewoon antwoord.”',
      recall: [
        {
          q: 'Je staat bij de ochtendploeg van de veiling. In sommige vragen zit al een bewering verstopt die je niet zomaar moet slikken. In welke vragen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zet achter elke vraag “is dat zo?” en kijk bij welke dat iets betekent.',
          options: [
            '“Hoeveel karren gaan er op een ochtend door de poort?”',
            '“Sinds wanneer mogen consultants onze planning overhoop gooien?”',
            '“Wie van jullie is er morgenochtend om zes uur bij?”',
            '“Waarom moet mijn ploeg jullie fouten weer oplossen?”',
            '“Stoppen jullie er straks ook weer halverwege mee?”',
          ],
          answers: [
            '“Sinds wanneer mogen consultants onze planning overhoop gooien?”',
            '“Waarom moet mijn ploeg jullie fouten weer oplossen?”',
            '“Stoppen jullie er straks ook weer halverwege mee?”',
          ],
          why: 'Overhoop gooien, jullie fouten en weer halverwege stoppen staan al vast in de vraag. Hoeveel karren er gaan en wie er om zes uur is, vraagt gewoon om een antwoord.',
        },
        {
          q: 'Ronald zegt: “Die route van jullie heeft dinsdag alles vertraagd.” Dinsdag liep het traag, maar er stond ook een lift stil. Je wilt eerlijk zijn, zonder meer te beweren dan je weet. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Er zijn twee dingen in zijn zin. Welke daarvan staat vast?',
          options: [
            '“Dinsdag liep het traag. Woensdag meet ik opnieuw, dan weten we meer.”',
            '“Dinsdag liep het traag. Of het de route was, weet ik niet: de lift stond stil.”',
            '“De route heeft niets vertraagd. Dat was de lift, dat zag je zelf.”',
            '“Ik snap dat je baalt. Een nieuwe route vraagt gewoon wat gewenning.”',
          ],
          answer: '“Dinsdag liep het traag. Of het de route was, weet ik niet: de lift stond stil.”',
          close: '“Dinsdag liep het traag. Woensdag meet ik opnieuw, dan weten we meer.”',
          why: 'Hij krijgt gelijk over dinsdag, en hoort dat de oorzaak nog open is. Alleen opnieuw meten is netjes, en genoeg als je niets van een andere oorzaak weet. Maar jij weet van de lift, en zonder die zin blijft “het was de route” staan. Dat het de lift was, weet je ook niet.',
        },
        {
          q: 'Je wilt dat karren in het magazijn minder lang wachten. De mensen blijven. Marit, hoofd logistiek, vraagt voor de hele groep: “Hoeveel banen kost dit grapje?” Wat antwoord je?',
          hint: 'Wat wil de groep na jouw zin weten?',
          options: [
            '“Geen. We pakken het wachten aan, en iedereen blijft.”',
            '“Daar gaat het niet om. We pakken karren aan die wachten.”',
            '“Maak je geen zorgen over banen. Zo is dit niet bedoeld.”',
            '“Wie heeft jou verteld dat er banen weg zouden gaan?”',
          ],
          answer: '“Geen. We pakken het wachten aan, en iedereen blijft.”',
          why: 'Ze vraagt hoeveel, dus begin met het getal. “Daar gaat het niet om” is waar, maar de groep hoort dat je de vraag ontwijkt. Geruststellen zonder getal maakt mensen juist ongerust, en met een vraag terug krijgt Marit een verhoor.',
        },
        {
          q: 'Jullie proef werd duurder, omdat je extra karren moest huren. De financieel directeur vraagt scherp: “Waarom kostte die proef meer dan gepland?” Wat zeg je?',
          hint: 'Is wat de vraag aanneemt waar of niet?',
          options: [
            '“Duurder was hij wel, maar of hij té duur was, zie je later pas.”',
            '“Dat klopt, maar de proef verdient zich straks snel terug.”',
            '“Dat klopt, en dat spijt me. De volgende keer reken ik beter.”',
            '“Door de huur van extra karren. Die had ik niet meegerekend.”',
          ],
          answer: '“Door de huur van extra karren. Die had ik niet meegerekend.”',
          why: 'De toon is scherp, maar de vraag klopt en je weet het antwoord. Er valt niets recht te zetten, dus geef je de reden. Na “dat spijt me” of “verdient zich terug” weet hij nog steeds niet waaróm het duurder werd, en vraagt hij het nog een keer.',
        },
        {
          q: 'Jullie nieuwe planbord hangt er een maand. De dag- en de avondploeg gebruiken het, de nachtploeg niet. De teamleider van de nacht vraagt: “Dat bord is toch al mislukt?” Je wilt eerlijk zijn én het bord verdedigen. Wat zeg je?',
          hint: 'Welk deel van “mislukt” kun je bevestigen?',
          options: [
            '“Mislukt is het niet. Twee van de drie ploegen gebruiken het.”',
            '“In de nacht loopt het nog niet, dat klopt. De andere ploegen gebruiken het.”',
            '“Zoiets heeft tijd nodig. De nacht gaat het vanzelf ook gebruiken.”',
            '“Tja, het loopt niet. We kijken of we er beter mee kunnen stoppen.”',
          ],
          answer: '“In de nacht loopt het nog niet, dat klopt. De andere ploegen gebruiken het.”',
          why: 'Je geeft toe wat klopt, en zet daarna het beeld recht met een feit. “Twee van de drie” is ook een feit, maar je verzwijgt zijn eigen ploeg. Dan gelooft hij de rest ook minder. Stoppen geeft meer toe dan waar is.',
        },
        {
          q: 'Ronald vraagt voor zijn ploeg: “Jij bent toch 28? Wat weet jij nou van bloemen?” Je komt meten hoe lang de karren wachten. Je wilt dat ze straks met je meewerken. Wat antwoord je?',
          hint: 'Waar heb je hem voor nodig, en wat kom jij brengen?',
          options: [
            '“Mijn leeftijd doet er niet toe, ik heb dit vaker gedaan dan je denkt.”',
            '“28, ja. Maar bloemen of niet, mijn bureau heeft dit vaker gedaan.”',
            '“Van bloemen weinig, klopt. Ik meet de wachttijd, en daarvoor heb ik jullie nodig.”',
            '“Klopt, ik weet er weinig van. Ik hoop dat jullie wat geduld met me hebben.”',
          ],
          answer: '“Van bloemen weinig, klopt. Ik meet de wachttijd, en daarvoor heb ik jullie nodig.”',
          why: 'Je geeft toe wat waar is en zegt wat jij wel komt doen. Je leeftijd of je bureau verdedigen gaat over jou. Om geduld vragen maakt je kleiner en beantwoordt niets.',
        },
      ],
      practice: [
        {
          q: 'In sommige vragen zit al iets verstopt dat de vrager voor waar houdt. Wat is dat bij elk van deze vragen?',
          kind: 'match',
          hint: 'Welke zin moet al kloppen voordat de vraag zin heeft?',
          pairs: [
            ['“Wanneer halen jullie dat bord weer weg?”', 'Het bord gaat verdwijnen'],
            ['“Waarom wil niemand meer in de nacht werken?”', 'De nacht is niet gewild'],
            ['“Hoe lossen jullie je eigen rommel op?”', 'De rommel komt van jullie'],
          ],
          why: 'Elke vraag doet alsof er al iets vaststaat. Wie meteen uitlegt wanneer, waarom of hoe, zegt daarmee ongemerkt dat het klopt. Kijk dus eerst of het wel waar is.',
        },
        {
          q: 'Ronald zegt: “Door jullie staat mijn ploeg te wachten.” Ze wachtten dinsdag echt, bij de koeling. Zet je antwoord in de goede volgorde.',
          kind: 'order',
          hint: 'Wat mag hij eerst horen: waar je het mee eens bent, of waar niet?',
          items: [
            '“Dinsdag stonden ze te wachten, dat klopt.”',
            '“Dat het door ons komt, is niet gemeten.”',
            '“Morgen meet ik bij de koeling.”',
          ],
          why: 'Eerst het deel dat waar is, dan de aanname, dan wat er nu gebeurt. Begin je met wat niet klopt, dan hoort hij de rest niet meer.',
        },
      ],
      situation: {
        scene: 'Overleg bij de bloemenveiling. De chef van de koeling zegt hardop: “Jullie komen zeker vertellen dat wij te langzaam werken?” Je hebt gemeten dat karren het langst bij de uitgang van de koeling wachten. Waarom, weet je nog niet.',
        ask: 'Wat zeg je, in drie zinnen?',
        model: '“Ik kijk naar de koeling, dat klopt: daar wachten de karren het langst. Dat het aan jullie tempo ligt, heb ik niet gezien. Dinsdag wil ik met jou uitzoeken waarop ze wachten.”',
        rubric: [
          'Je geeft toe wat klopt',
          'Je benoemt de aanname zonder ‘te langzaam’ te herhalen',
          'Je eindigt met wat jij nu gaat doen',
        ],
      },
      sayIt: 'Welke vraag met een addertje kun jij deze week krijgen? Zeg hardop wat klopt, wat de aanname is en wat je antwoordt.',
      terms: [
        { term: 'aanname', def: 'Wat een vraag voor waar houdt zonder het te zeggen.' },
        { term: 'addertje', def: 'Het stuk in een vraag dat je bijt als je gewoon antwoordt.' },
      ],
    },
    {
      id: 'speak.pressure.dontknow',
      gist: 'Zeg bij elke vraag wat je weet, wat je denkt en wat niet, hoor wanneer het om vertrouwen gaat en beloof klein.',
      title: '“Dat weet ik niet” in een volle zaal',
      pre: [
        {
          q: 'Volle zaal bij een waterbedrijf. De manager vraagt waarom het nachtverbruik in wijk West stijgt. Je vermoedt een lek. Onderzocht is dat nog niet. Wat zeg je?',
          hint: 'Wat heb je gemeten, en wat heb je erbij bedacht?',
          options: [
            '“Het is een lek, dat zie je aan het verbruik ’s nachts.”',
            '“Dat het stijgt, zien we. Een lek is mijn vermoeden.”',
            '“Daar kan ik op dit moment nog niets over zeggen.”',
            '“Dat kan aan de zomer of aan een lek liggen, geen idee.”',
          ],
          answer: '“Dat het stijgt, zien we. Een lek is mijn vermoeden.”',
          why: 'Zo geef je wat je hebt en zegt je erbij hoe zeker het is. “Het is een lek” maakt van je vermoeden een feit. Niets zeggen is veilig, maar dan gaat de zaal zelf raden.',
        },
      ],
      parts: [
        {
          id: 'split',
          title: 'Weten, denken, niet weten',
          model: { id: 'speak.pressure.dontknow.split', after: 0 },
          teach: [
            'Jaap, de lekexpert van het waterbedrijf, vraagt wat er in West speelt. Zet voor elke zin het label: “We zien dat de meter drie nachten meer aangeeft. Ik denk aan een lek. Waar, weet ik niet.”\n\nWeten en denken zeg je met verschillende woorden, zodat niemand ze hoeft te raden. In “Professioneel tijd kopen”, bij Projecten, zag je dat voor één vraag. Hier zit een zaal mee te luisteren.',
          ],
          why: [
            'Klinkt alles even zeker, dan onthoudt de zaal je vermoeden als feit. Volgende week krijg je dat terug.',
          ],
          ask: ['r0'],
        },
        {
          id: 'row',
          title: 'Drie vragen achter elkaar',
          teach: [
            'Waar zit het lek? Hoeveel water? Hoe oud is de leiding? Drie keer moet je zeggen dat je het niet weet, en het voelt alsof je verhaal wegloopt.\n\nGa niet sneller praten, en vul de derde niet met een gok om er toch één te hebben. Zeg kort dat je dit ook niet weet, en zet dan neer wat wel overeind staat: “Drie nachten meer in West, de andere wijken gelijk.”',
          ],
          why: [
            'Na drie gaten onthoudt de zaal de gaten. Eén zin met wat wel vaststaat, geeft ze weer iets om aan vast te houden.',
          ],
          ask: ['r1'],
        },
        {
          id: 'trust',
          title: 'Gaat het nog om het lek?',
          model: { id: 'speak.pressure.dontknow.trust', after: 0 },
          teach: [
            'Soms is de vraag geen vraag naar een feit: “Hebben jullie dit wel goed gemeten?” Of dezelfde twijfel komt terug in andere woorden. Dan is het een vertrouwensvraag.\n\nEen getal erbij helpt dan weinig. Laat zien hoe je weet wat je weet: wie mat, waarmee, wat er mis kan zijn. En vraag hun expert mee te kijken. Neemt de vraag iets aan wat niet klopt, zeg dat rustig.',
          ],
          why: [
            'Jaap kent die leidingen al jaren. Zegt een buitenstaander dat de meting goed is, dan gelooft hij dat minder snel dan zijn eigen ogen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'promise',
          title: 'Wat je voor iedereen belooft',
          teach: [
            'In een volle zaal belooft het snel. Beloof alleen wat jij zelf kunt leveren, met een dag, en noem wie je erbij nodig hebt.\n\nNiet: “Voor de zomer zijn de oude leidingen vervangen.” Wel: “Woensdag heb je van mij een lijst van de oudste leidingen. Daar heb ik iemand van het archief bij nodig.”\n\nWat je niet in de hand hebt, beloof je niet. Zeg wel wat de volgende stap is.',
          ],
          why: [
            'Een belofte voor twintig mensen onthoudt iedereen. Haal je haar niet, dan twijfelen ze ook aan de meting die wel klopte.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Aan het eind vraagt Heleen, directeur bij het waterbedrijf: “Dus wanneer is dat lek dicht?”\n\nJe hebt drie nachten meting. De meter is niet getest; dat kan Jaap donderdag doen. Zoeken en graven plant een andere afdeling, en die planning ken je niet.',
            ask: 'Wat weet je, wat beloof je, en wie noem je?',
            reveal: '“Dat weet ik niet, want eerst moet vaststaan dat er een lek is en waar. Donderdag test Jaap de meter. Vrijdag hoor je van mij de uitkomst en wie dan gaat zoeken.”\n\nGeen datum voor het dichten. Wel een dag, een naam en een volgende stap die je zelf kunt halen.',
          },
          ask: ['r3'],
        },
        {
          id: 'reply',
          title: 'Drie vragen, hardop',
          teach: [
            'Nu hardop. De zaal zit vol en de vragen komen achter elkaar. De feiten blijven in beeld.\n\nZeg bij elk antwoord in welk vakje het zit: we zien, ik denk, weet ik niet. Luister bij de derde goed: gaat het nog om het water?',
          ],
          why: [
            'Eén keer “weet ik niet” zeggen lukt wel. De derde keer, met dezelfde rustige stem, moet je geoefend hebben.',
          ],
          voice: {
            kind: 'reply',
            text: 'Drie nachten: wijk West 12 procent meer, andere wijken gelijk. Vermoeden: lek. Plek onbekend. Meter niet getest; hun expert Jaap kan dat donderdag doen.',
            lines: [
              'Oké, waar zit dat lek dan precies?',
              'En hoeveel water zijn we daar per dag aan kwijt?',
              'Hebben jullie dit eigenlijk wel goed gemeten? Wanneer weten we het nou zeker?',
            ],
            seconds: 120,
            measure: ['pauses', 'pace'],
            check: ['knowThink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4', 'c0', 'c1'],
        },
      ],
      said: 'Wat hun eigen expert na afloop kan zeggen: “Je zei drie keer dat je iets niet wist. Daarom geloof ik de rest.”',
      recall: [
        {
          q: 'Je las drie nachten lang de meters van alle wijken uit. Alleen die van West gaf steeds 12 procent meer aan. In West liggen ook de oudste leidingen. Welke zinnen mag je met “we zien” beginnen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Wat stond er echt op de meters, en wat heeft iemand erbij gedacht?',
          options: [
            '“…dat er die nachten in West een leiding heeft gelekt.”',
            '“…dat de meter van West drie nachten hoger stond.”',
            '“…dat de oude leidingen voor de stijging zorgen.”',
            '“…dat de andere wijken in die nachten gelijk bleven.”',
            '“…dat het volgende week weer zo zal zijn.”',
          ],
          answers: [
            '“…dat de meter van West drie nachten hoger stond.”',
            '“…dat de andere wijken in die nachten gelijk bleven.”',
          ],
          why: 'Alleen de meterstanden zijn gezien. Een lek en de oude leidingen zijn verklaringen, en volgende week is een verwachting. Die kun je noemen, met “ik denk” ervoor.',
        },
        {
          q: 'Je onderzoekt waarom wijk West zoveel water verbruikt. Jaap vraagt waar het lek zit, hoeveel water het is en hoe oud de leiding is. Je weet het alle drie niet. Hij moet je ook volgende week nog geloven. Wat zeg je op de derde vraag?',
          hint: 'Waar moet de zaal na deze beurt aan kunnen vasthouden?',
          options: [
            '“Die leiding is een jaar of veertig, schat ik zo.”',
            '“Sorry, ik weet weinig vandaag. Ik kwam misschien te vroeg.”',
            '“Ook niet. Wat vaststaat: ’s nachts vraagt West meer water.”',
            '“Ook niet. Zullen we de vragen bewaren tot na het overleg?”',
          ],
          answer: '“Ook niet. Wat vaststaat: ’s nachts vraagt West meer water.”',
          why: 'Je bent eerlijk, en de mensen horen ook wat je wel weet. “Een jaar of veertig” is een gok, die ze zullen onthouden als feit. Sorry zeggen hoeft niet: dat je drie dingen nog niet weet, maakt je bezoek niet mislukt.',
        },
        {
          q: 'In de zaal vraagt lekexpert Jaap voor de derde keer: “Hoe weet je dat die watermeter klopt?” Je gaf al twee keer meetcijfers. Hij kent de meters hier al jaren, jij las ze alleen uit. Wat is het beste antwoord?',
          hint: 'Hij kreeg al cijfers. Waarom vraagt hij het dan nog eens?',
          options: [
            '“Drie nachten gaven hetzelfde beeld. Ik stuur je straks de hele reeks.”',
            '“Goede vraag. Dat zoek ik uit, en vrijdag krijg je van mij antwoord.”',
            '“Dat weet ik niet. Wat wel vaststaat: de andere wijken bleven gelijk.”',
            '“Dat weet ik niet zeker. Wil jij hem donderdag samen met mij testen?”',
          ],
          answer: '“Dat weet ik niet zeker. Wil jij hem donderdag samen met mij testen?”',
          why: 'Vraagt een kenner iets voor de derde keer, dan gaat het om vertrouwen. Bij een test ziet hij het zelf. Zeggen wat wel vaststaat, werkt goed als je feiten mist. Maar cijfers gaf je al twee keer, en een meter die fout staat, staat ook drie nachten fout.',
        },
        {
          q: 'Heleen vraagt voor iedereen: “Wanneer weten we hoeveel water we kwijt zijn?” Jaap kan maandag twee meters vergelijken. Het rekenwerk plant een andere afdeling. Wat beloof je?',
          hint: 'Wat heb jij zelf in de hand, en wanneer?',
          options: [
            '“Dinsdag weten we hoeveel er weglekt. Daar zorg ik voor.”',
            '“Dinsdag hoor je wat de twee meters zeggen. Jaap, doe jij mee?”',
            '“Zo snel als het kan. We gaan er hard mee aan de slag.”',
            '“Jaap kijkt maandag. Zodra er nieuws is, hoor je het.”',
          ],
          answer: '“Dinsdag hoor je wat de twee meters zeggen. Jaap, doe jij mee?”',
          why: 'Een dag, iets wat je kunt leveren, en de naam van wie je nodig hebt. Het aantal liters heb je niet in de hand. “Zodra er nieuws is” heeft geen dag, dus niemand weet wanneer hij mag vragen.',
        },
        {
          q: 'Je onderzoekt het waterverbruik in wijk West. Je hebt de meterstanden, een vermoeden van een lek en donderdag een test. Na drie vragen zegt Heleen: “Dus eigenlijk weten jullie niks.” Je wilt dat ze een eerlijk beeld krijgt. Wat zeg je?',
          hint: 'Wat neemt haar zin aan, en wat daarvan is waar?',
          options: [
            '“West gebruikt meer, dat staat vast. De plek weet ik nog niet.”',
            '“Dat is te sterk. We weten intussen best veel van die wijk.”',
            '“Klopt, er is nu weinig zeker. Donderdag weten we meer.”',
            '“We weten dat West lekt. De plek zoeken we nog even op.”',
          ],
          answer: '“West gebruikt meer, dat staat vast. De plek weet ik nog niet.”',
          why: 'Je laat met één feit zien dat “niks” niet klopt, en je bent eerlijk over de rest. “Best veel” zegt niet wat je dan weet. Met “er is weinig zeker” doe je alsof je meting niet telt. En dat West lekt, is nog maar een vermoeden.',
        },
      ],
      practice: [
        {
          q: 'De weerman op de radio doet het goed. Koppel elke zin aan wat hij ermee zegt.',
          kind: 'match',
          hint: 'Welke zin gaat over iets wat al gebeurd is?',
          pairs: [
            ['“Vannacht viel er twaalf millimeter.”', 'Dat weet hij'],
            ['“Morgenmiddag komt er waarschijnlijk een bui.”', 'Dat denkt hij'],
            ['“Of je barbecue over drie weken droog blijft? Geen idee.”', 'Dat weet hij niet'],
          ],
          why: 'Niemand zet de radio uit omdat de weerman over drie weken niets weet. Juist omdat hij dat zegt, neem je zijn bui van morgen serieus.',
        },
        {
          q: 'Je onderzoekt een mogelijk waterlek in wijk West. Je hebt al twee keer “weet ik niet” gezegd en daar komt de derde vraag, weer iets wat je niet weet. Zet je antwoord in volgorde.',
          kind: 'order',
          hint: 'Waar vroeg diegene naar, en waarmee wil je eindigen?',
          items: [
            '“Ook dat weet ik niet.”',
            '“Wat wel vaststaat: West gebruikt ’s nachts meer.”',
            '“Dinsdag hoor je van mij wat de meting zegt.”',
          ],
          why: 'Eerst een eerlijk antwoord op de vraag, dan wat je wel weet, dan wanneer ze meer horen. Eindig je met “weet ik niet”, dan is dat wat de mensen onthouden.',
        },
      ],
      situation: {
        scene: 'Bewonersavond van het waterbedrijf, volle zaal. Een raadslid vraagt: “Kunt u garanderen dat de druk morgen weer goed is?” Je weet dat de ploeg om zeven uur begint aan de leiding. Hoe lang het duurt, weet niemand.',
        ask: 'Wat zeg je, en wat beloof je?',
        model: '“Dat kan ik niet garanderen: we weten niet hoe lang het herstel duurt. Om zeven uur begint de ploeg. Om twaalf uur staat er op onze website hoe het gaat, daar zorg ik zelf voor.”',
        rubric: [
          'Je zegt eerlijk wat je niet weet',
          'Je zegt wat er wel vaststaat',
          'Je belooft iets met een tijd dat jij zelf kunt leveren',
        ],
      },
      sayIt: 'Neem een onderwerp van je werk. Zeg hardop één zin met “we zien”, één met “ik denk” en één met “dat weet ik niet”.',
      terms: [
        { term: 'weten en denken', def: 'Hardop uit elkaar houden wat gemeten of gezien is en wat jij erbij vermoedt.' },
        { term: 'vertrouwensvraag', def: 'Een vraag die niet om een feit gaat, maar om of ze jou en je meting geloven.' },
      ],
    },
  ],
};

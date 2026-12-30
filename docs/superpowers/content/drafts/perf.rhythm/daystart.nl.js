// perf.rhythm (Nederlands, concept): onderwerp R2 De dagstart, vier niveaus: wat er in een goede start gebeurt, zelf de start leiden, per probleem kiezen waar het heen gaat, een tweede team erbij.
// Niveaus: Basis (tenminutes) leert de volgorde en wat er niet in hoort. Werkkennis (leadstart) leert voor de groep staan. Gevorderd (triage) leert kiezen waar een probleem heen gaat en het patroon lezen. Expert (moreteams) leert de start zelf beoordelen voor er een team bij komt. Alle voorbeelden zijn verzonnen.
export default {
  lessons: [
    {
      id: 'perf.rhythm.tenminutes',
      gist: 'Een dagstart duurt tien tot vijftien minuten: veiligheid, gisteren, vandaag, hulp en wie wat doet; oplossen doe je erna.',
      title: 'Tien minuten aan het bord',
      pre: [
        {
          q: 'Een team staat elke ochtend even bij zijn bord. Waar is dat korte overleg vooral voor?',
          options: ['De chef laten zien wat ieder gisteren heeft gedaan', 'Samen zien wat vandaag in de weg zit en wie dat oppakt', 'De problemen van gisteren met de hele groep uitzoeken en oplossen', 'De cijfers van de maand doornemen, zodat het doel helder blijft'],
          answer: 'Samen zien wat vandaag in de weg zit en wie dat oppakt',
          why: 'Het draait om het werk van vandaag. Verslag doen aan de chef, uitgebreid oplossen en maandcijfers horen bij andere momenten.',
        },
      ],
      parts: [
        {
          id: 'purpose',
          title: 'Waarvoor je bij elkaar staat',
          teach: [
            'Een dagstart is een kort overleg van een team bij zijn bord, aan het begin van de dag of de dienst. Iedereen staat.\n\nJe staat er om samen te zien wat het werk van vandaag in de weg zit, en wie daar iets aan doet.\n\nDe dagstart is de onderste laag van getrapt overleg, waarin problemen een niveau omhoog kunnen. Dat staat in Landen (Getrapt overleg en escaleren).',
            'Meestal duurt een dagstart tien tot vijftien minuten. Dat is gewoonte uit de praktijk, geen uitkomst van onderzoek.\n\nOok is niet aangetoond dat een dagstart de resultaten van een fabriek verbetert. In de zorg zijn er wel aanwijzingen dat teams er informatie beter door delen, al waren die onderzoeken niet sterk.',
          ],
          why: [
            'Wie pas ’s middags hoort dat er een onderdeel ontbreekt, is de halve dag kwijt. Aan het begin kun je het werk nog anders verdelen.',
            'Dan beloof je een klant niet meer dan je kunt waarmaken, en kijk je zelf of de start iets oplevert.',
          ],
          simpler: [
            'Denk aan een gezin dat aan het ontbijt even afstemt: wie haalt de kinderen op, heeft iemand de auto nodig? Een paar zinnen, en daarna loopt niemand vast.',
            'Denk aan een huismiddeltje dat veel mensen gebruiken. Het kan best helpen, maar niemand heeft het echt goed uitgetest. Dus zeg je: veel mensen doen dit, kijk of het bij jou werkt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'order',
          title: 'De volgorde',
          teach: [
            'Houd elke dag dezelfde volgorde aan:\n1. Veiligheid: is er iets gevaarlijk, of was er een bijna-ongeluk?\n2. Gisteren: eerst de afgesproken acties, dan de cijfers.\n3. Vandaag: wat staat er op de planning, en wat ontbreekt?\n4. Wie heeft hulp nodig?\n5. Wie doet wat, en voor wanneer?\n\nEen actie is een klus die iemand op zich nam, zoals “Samir belt de leverancier”.',
            'Waarom veiligheid eerst? Een gevaar kan vandaag iemand pijn doen, en over een paar minuten staan mensen weer aan het werk.\n\nEen week- of maandoverleg opent meestal met de acties van de vorige keer. Daar gaat het om opvolgen over langere tijd. Aan het bord gaat het eerst om de mensen die zo beginnen.',
          ],
          why: [
            'Een vaste volgorde hoeft niemand te bedenken. Iedereen weet wanneer hij aan de beurt is, en een overgeslagen stap valt meteen op.',
            'Wat je als eerste bespreekt, krijgt volle aandacht en valt niet weg als de tijd op is.',
          ],
          simpler: [
            'Denk aan vertrekken met de auto. Eerst de gordels, dan wat er misging op de vorige rit, waar je nu heen gaat en wie wat meeneemt. Elke keer hetzelfde rijtje, dus niets vergeten.',
            'Denk aan een zwemles. De juf kijkt eerst of iemand in gevaar is, en pas daarna of de oefening van vorige week al lukt. Wat nu pijn kan doen, gaat voor.',
          ],
          pictures: [{ id: 'perf.rhythm.tenminutes.steps', alt: 'Stroomschema van de vijf stappen van een dagstart met hun minuten, van veiligheid tot wie wat doet.' }],
          ask: ['r1', 'c2'],
        },
        {
          id: 'not',
          title: 'Wat er niet in hoort',
          teach: [
            'Drie dingen houd je liever buiten de dagstart. Dat is een werkwijze uit de praktijk, geen uitkomst van onderzoek.\n\nOplossen: je noemt het probleem en wie het oppakt. Uitzoeken doe je erna, met wie nodig is.\n\nVerslag doen aan de baas: het team praat met elkaar over het werk. Het is geen rondje voor de chef.\n\nLange verhalen: wat gisteravond gebeurde, kan in twee zinnen.',
            'Onderzoekers keken mee bij softwareteams. Zo’n dagelijks overleg ging tegenstaan als het verslag doen aan de baas werd, te lang duurde of te vaak kwam. Problemen delen en oplossen vonden mensen juist nuttig. Aan een bord met de hele ploeg kies je toch voor oplossen erna, omdat de rest anders staat te wachten. Het was geen fabriek.',
          ],
          why: [
            'Wat maar een paar mensen aangaat, kost de rest wachttijd. Gebeurt dat vaak, dan haken mensen af.',
            'Zo weet je waar je op let als jij aan het bord staat: tegen wie mensen praten, en de klok.',
          ],
          simpler: [
            'Denk aan de rust bij een wedstrijd. De coach zegt wie op welke tegenstander let. Hij gaat niet tien minuten met één speler oefenen terwijl de rest toekijkt.',
            'Denk aan een groepsapp waarin iedereen elke dag moet melden wat hij deed, zodat één persoon kan meekijken. Na een tijdje typt niemand meer iets nuttigs.',
          ],
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'example',
          title: 'Een dagstart, minuut voor minuut',
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een fabriek van metalen beugels, een ploeg van zeven. Ploegleider Ans begint om 7:00.\n\nVeiligheid, 1 minuut (7:00): er ligt olie bij pers 3. Sem ruimt het nu op.\n\nGisteren, 4 minuten (7:01): eerst de acties: de nieuwe mal is besteld. Dan de cijfers: 40 beugels te weinig. Reden op het bord: wachten op plaatstaal.\n\nVandaag, 3 minuten (7:05): twee spoedorders. Het plaatstaal komt om tien uur.\n\nWie heeft hulp nodig, 2 minuten (7:08): Noor krijgt de nieuwe lasklem niet afgesteld.\n\nWie doet wat, 2 minuten (7:10): Sem helpt Noor om 7:15. Ans belt om 7:30 over het staal.\n\nKlaar om 7:12.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Goed punt, maar dat zoeken we hierna uit. Wie heeft er vandaag hulp nodig?”',
      recall: [
        {
          q: 'Je team houdt elke ochtend om zeven uur een kort overleg over het werk, de dagstart. Een monteur vraagt: “Waarom moet dit om zeven uur? Het kan toch ook bij de lunch?” Wat is het sterkste antwoord?',
          options: ['Om zeven uur kunnen we het werk van vandaag nog anders verdelen', 'Om zeven uur zijn de cijfers van gisteren het nauwkeurigst uitgerekend', 'Om zeven uur is de chef er nog om ieders verhaal te horen', 'Om zeven uur is iedereen het frist en luistert men naar elkaar'],
          answer: 'Om zeven uur kunnen we het werk van vandaag nog anders verdelen',
          why: 'Het gaat om wat vandaag in de weg zit. ’s Ochtends kun je nog schuiven met mensen en klussen; bij de lunch is de halve dag voorbij.',
        },
        {
          kind: 'order',
          q: 'Deze zinnen hoor je bij een dagstart. Zet ze in de volgorde waarin ze horen te vallen.',
          items: ['“De beschermkap van de zaag zit los.”', '“De mal is besteld, en we haalden 180 van de 200.”', '“Vanmiddag komt de spoedorder voor de pomphuizen.”', '“Ik kom niet uit het meten, wie kijkt er mee?”', '“Dus Bas kijkt om acht uur met je mee.”'],
          why: 'Eerst het gevaar, dan gisteren, dan vandaag, dan wie hulp nodig heeft en tot slot wie wat doet.',
        },
        {
          kind: 'all',
          q: 'Welke punten horen in de dagstart zelf? Kies alle juiste antwoorden.',
          options: ['Uitzoeken waarom de freesbank al een maand trilt', 'Dat gisteren bijna iemand van een trapje viel', 'Dat de lasser vandaag om elf uur weg moet', 'Een overzicht voor de chef van wat ieder afmaakte', 'Dat het afdichtmateriaal voor vandaag ontbreekt'],
          answers: ['Dat gisteren bijna iemand van een trapje viel', 'Dat de lasser vandaag om elf uur weg moet', 'Dat het afdichtmateriaal voor vandaag ontbreekt'],
          why: 'Een bijna-ongeluk, een gat in de bezetting en ontbrekend materiaal raken vandaag. De trilling uitzoeken doe je erna, en een overzicht voor de chef is verslag doen.',
        },
        {
          q: 'Je leidt de dagstart, het korte ochtendoverleg. Om 7:06 begint een operator stap voor stap te vertellen hoe hij de storing van gisteren vond. Jullie zijn al bij het werk van vandaag. Wat doe je?',
          options: ['Vraag hem dat na afloop te delen met wie er iets aan heeft', 'Laat hem uitpraten, want zijn aanpak is leerzaam voor de ploeg', 'Zeg dat storingen van gisteren niet meer genoemd mogen worden', 'Ga met de ploeg na of de storing te voorkomen was geweest'],
          answer: 'Vraag hem dat na afloop te delen met wie er iets aan heeft',
          why: 'Zijn kennis is nuttig, maar voor een paar mensen. Laten uitpraten of samen nakijken kost de hele ploeg tijd, en een verbod maakt dat hij niets meer vertelt.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Elke ochtend houdt je team een kort overleg bij een bord, de dagstart. Daar staat al dagen: “pers 2 haalt het uurdoel niet”. Wat is het beste om in dat overleg zelf te doen?',
          options: ['Eén persoon het na afloop laten uitzoeken, met een datum erbij', 'Vaststellen dat het bekend is en naar het volgende punt gaan', 'Met de hele ploeg tien minuten naar mogelijke oorzaken zoeken', 'De operator van pers 2 zich tegenover de chef laten verantwoorden'],
          answer: 'Eén persoon het na afloop laten uitzoeken, met een datum erbij',
          close: 'Met de hele ploeg tien minuten naar mogelijke oorzaken zoeken',
          why: 'Alleen noemen verandert niets. Samen zoeken lijkt nuttig, maar houdt iedereen vast voor iets wat twee mensen kunnen doen. Eén persoon en een datum houden het overleg kort en het probleem in beweging.',
        },
        {
          kind: 'match',
          q: 'Koppel elke zin uit een dagstart aan wat je ermee doet.',
          pairs: [
            ['“De noodstop bij lijn 4 doet het niet.”', 'Meteen oppakken, vóór alles'],
            ['“Ik zat de hele nacht aan die motor, eerst dacht ik …”', 'Kort houden, de rest erna'],
            ['“Morgen ben ik er niet, wie doet de keuring?”', 'Nu een naam afspreken'],
            ['“De chef wil weten wie het meest maakte.”', 'Niet aan het bord bespreken'],
          ],
          why: 'Gevaar gaat voor. Lange verhalen en lijstjes voor de chef horen niet in de start, iemand die morgen ontbreekt wel.',
        },
        {
          q: 'Een nieuwe teamleider wil de dagstart openen met de actielijst, “net als het maandoverleg”. Wat leg je uit?',
          options: ['De actielijst kan beter helemaal uit de dagstart wegblijven', 'De volgorde maakt niet uit, zolang iedereen maar aan bod komt', 'Eerst de cijfers, want daar wordt het team op aangesproken', 'Aan het bord eerst wat vandaag gevaarlijk is, dan de acties'],
          answer: 'Aan het bord eerst wat vandaag gevaarlijk is, dan de acties',
          why: 'De acties horen er wel in, bij “gisteren”. Alleen gaan mensen zo aan het werk, dus eerst wat hen kan raken.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder staat een monteursploeg elke ochtend een halfuur bij het bord. De ploegleider vertelt eerst wat het management wil, daarna vertelt elke monteur zijn hele dag van gisteren.',
        ask: 'Wat stel je de ploegleider voor?',
        model: 'Zullen we morgen eens een vaste volgorde proberen? Eerst veiligheid, dan wat er van gisteren openstaat, dan vandaag, wie hulp nodig heeft en wie wat doet. Wat je met twee man kunt uitzoeken, doen jullie erna. En over twee weken vragen we de ploeg wat ze eraan hebben.',
        rubric: [
          'Stelt een vaste volgorde voor met veiligheid eerst',
          'Haalt oplossen en lange verhalen uit de start, maar geeft ze een plek erna',
          'Maakt er een proef van en vraagt later de ploeg zelf',
        ],
        pushback: {
          lines: [
            'Als ze niet vertellen wat ze gisteren deden, weet ik niet of er gewerkt is.',
            'Dat halfuur is het enige moment dat ik ze allemaal zie.',
          ],
          model: 'Dat snap ik, je wilt weten hoe het gaat. Maar daar heb je niet ieders hele dag voor nodig: vraag wat niet af kwam en waarom. En wil je ze langer spreken, plan dat dan apart. Dan staat niet iedereen op elkaar te wachten.',
          rubric: [
            'Neemt zijn zorg serieus',
            'Geeft een korte vraag die hem toch zicht op het werk geeft',
            'Biedt een ander moment voor wat niet in de start past',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een ploegleider uit wat er in een dagstart zit en wat erna komt.',
      terms: [
        { term: 'Dagstart', def: 'Het korte staande overleg van een team bij zijn bord aan het begin van de dag of dienst.' },
        { term: 'Actie', def: 'Een klus die iemand in een overleg op zich neemt, met een moment waarop die klaar is.' },
        { term: 'Bijna-ongeluk', def: 'Iets wat net goed afliep, maar iemand had kunnen raken.' },
      ],
    },
    {
      id: 'perf.rhythm.leadstart',
      gist: 'Begin op tijd, vraag bij stilte één persoon bij naam, geef lange verhalen een eigen moment en sluit hardop af.',
      title: 'Zelf de dagstart leiden',
      pre: [
        {
          q: 'Het is zeven uur, de afgesproken tijd voor de dagstart die jij leidt. Vijf van de acht mensen staan bij het bord. Wat doe je?',
          options: ['Even wachten tot iedereen er is, zodat niemand iets mist', 'Twee van de mensen de anderen laten gaan ophalen', 'Nu gewoon beginnen met de vijf mensen die er al staan', 'De start overslaan en de punten vandaag per mail rondsturen'],
          answer: 'Nu gewoon beginnen met de vijf mensen die er al staan',
          why: 'Op de afgesproken tijd beginnen laat zien dat die tijd telt. Wie later komt, sluit aan.',
        },
      ],
      parts: [
        {
          id: 'first',
          model: { id: 'perf.rhythm.leadstart.first', after: 1 },
          title: 'Je eerste zin',
          teach: [
            'Begin op de afgesproken tijd, met wie er staat. Wie later komt, sluit aan. Herhaal niets voor hem in de kring.\n\nHeeft hij iets gemist wat hij moet weten, zoals een gevaar, dan vertel je dat hem meteen na de start.',
            'Bedenk je eerste zin van tevoren. Zeg de tijd, wat er nu gebeurt en stel een vraag:\n\n“Goedemorgen, het is zeven uur, we beginnen met veiligheid. Is er iets gevaarlijk of bijna misgegaan?”\n\nLaat je stem bij “we beginnen” omlaag gaan, dan klinkt het niet alsof je om toestemming vraagt. Zie Hoe je het zegt (Zinseinden).\n\nDaarna open je elke stap met één zin: “Gisteren: welke acties staan nog open?” “Vandaag: wat ontbreekt er?” “Wie heeft hulp nodig?”',
          ],
          why: [
            'Wacht je vandaag vijf minuten, dan komt morgen niemand op tijd. Wie er wel stond, betaalt daarvoor.',
            'Het begin is het spannendst, omdat iedereen naar jou kijkt. Een zin die klaarligt hoef je niet te zoeken.',
          ],
          simpler: [
            'Denk aan een sportles die om acht uur begint. Begint de trainer pas als de laatste binnen is, dan komt de week erna iedereen een paar minuten later.',
            'Denk aan een spreekbeurt op school. Ken je de eerste zin uit je hoofd, dan ben je al op gang voor de zenuwen kunnen toeslaan.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'silent',
          model: { id: 'perf.rhythm.leadstart.silent', after: 0 },
          title: 'Als het stil blijft',
          teach: [
            'Stel je de groep een vraag en blijft het stil, tel dan in je hoofd rustig tot vijf. Vaak begint er dan iemand.\n\nGebeurt er niets, vraag dan één persoon bij naam iets kleins over zijn eigen werk: “Farid, wat heb jij vandaag nodig bij de kraan?” Vraag niet waarom iets niet af is. Zegt hij “niks”, bedank hem dan en ga door. Dat is ook een antwoord.\n\nMeer over wachten staat in Hoe je het zegt (Stilte als instrument).',
          ],
          why: [
            'Bij een vraag aan iedereen wacht elk op de ander. Een naam met een kleine vraag is makkelijk te beantwoorden.',
          ],
          simpler: [
            'Denk aan een verjaardag waar je roept: wie wil er nog iets? Niemand reageert. Vraag je aan één gast of hij koffie wil, dan krijg je meteen antwoord.',
          ],
          ask: ['r1'],
        },
        {
          id: 'long',
          model: { id: 'perf.rhythm.leadstart.long', after: 1 },
          title: 'Als iemand blijft praten',
          teach: [
            'Praat iemand te lang, onderbreek dan bij een adempauze. Komt die niet, zeg dan rustig zijn naam en wacht tot hij je aankijkt. Doe drie dingen achter elkaar:\n• erken het: “Goed punt.”\n• zeg waar het heen gaat: “Blijven jij en Lotte hierna even staan?”\n• ga door: “Wie heeft er vandaag hulp nodig?”\n\nDat heet parkeren: het onderwerp krijgt een eigen moment met de mensen die het aangaat.',
            'Doe daarna wat je zei: zorg dat dat gesprek er komt.\n\nIs het dringend of gevaarlijk, dan wacht het niet. Stuur de mensen die nodig zijn meteen, en maak de start met de rest af.',
          ],
          why: [
            'Zeg je alleen “hou het kort”, dan denkt de spreker dat zijn probleem niet telt. Met namen en een moment blijft het bestaan.',
            'Parkeren is een belofte. De spreker stopt omdat hij erop rekent dat zijn punt later aan bod komt.',
          ],
          simpler: [
            'Denk aan een ouder die aan tafel zegt: mooi verhaal over je toneelstuk, vertel het me na het eten. Het kind hoort dat het telt, en de rest kan verder.',
            'Denk aan iemand die belooft terug te bellen en het niet doet. De volgende keer hang je niet zo makkelijk meer op. Bij brand bel je niet later, dan ga je nu.',
          ],
          ask: ['r2', 'c1', 'c2'],
        },
        {
          id: 'test',
          title: 'Als iemand je test',
          teach: [
            'Soms zegt iemand: “Jij loopt hier net een week. Wat weet jij van deze lijn?” Vaak is dat een test: blijf je rustig?\n\nVerdedig je niet en bijt niet terug. Geef toe wat klopt, vraag om zijn kennis en ga door: “Klopt, jij kent deze lijn beter. Waar moet ik vandaag op letten?”',
            'Jij hoeft het werk niet beter te weten dan het team. Je leidt het overleg. En straks moet iemand uit de lijn, zoals de teamleider, dat zonder jou kunnen.',
          ],
          why: [
            'Ga je jezelf verdedigen, dan wordt het een wedstrijd met publiek. Met een vraag krijg je informatie en houd je de leiding.',
            'Speel je de deskundige, dan gaan mensen aan jou verslag doen in plaats van met elkaar te praten.',
          ],
          simpler: [
            'Denk aan een nieuwe scheidsrechter die hoort dat hij er niets van snapt. Gaat hij ruziën, dan ligt de wedstrijd stil. Blijft hij rustig en fluit hij door, dan gaat het spel verder.',
            'Denk aan de voorzitter van een buurtavond. Hij hoeft niet alles van riolen te weten. Hij zorgt dat de mensen die het weten aan het woord komen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'close',
          model: { id: 'perf.rhythm.leadstart.close', after: 1 },
          title: 'Hardop afsluiten',
          teach: [
            'Sluit af door de acties hardop te herhalen: wie, wat, wanneer. “Sem helpt Noor om kwart over zeven. Ans belt om half acht over het staal.”\n\n“We kijken ernaar” is geen actie. Vraag dan: “Wie kijkt, en wanneer horen we het?”',
            'Kom er de volgende ochtend op terug. Is iets niet gedaan, vraag dan kort wat in de weg zat en wanneer het wel kan. Komt iemand vaker zijn afspraak niet na, dan bespreekt zijn teamleider dat apart met hem, niet in de kring. Was de afspraak met jou, zie dan de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties.',
          ],
          why: [
            'Wat iedereen net heeft gehoord, hoeft later niemand uit zijn geheugen te halen. Een verkeerde naam wordt meteen verbeterd.',
            'Iemand in de kring de les lezen, leert de anderen vooral om niets meer op zich te nemen.',
          ],
          simpler: [
            'Denk aan de ober die je bestelling even herhaalt. Klopt er iets niet, dan zeg je het nu, en niet pas als het verkeerde bord voor je staat.',
            'Denk aan een huisgenoot die het vuilnis vergat. Je vraagt even wanneer het wel lukt. Het grote gesprek over taken in huis voer je later met z’n tweeën.',
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Bij een netbeheerder leid je voor het eerst de start van een monteursploeg. Om 7:00 staan er zes van de zeven.\n\nJij: “Goedemorgen, zeven uur, we beginnen met veiligheid. Iets gevaarlijk of bijna misgegaan?”\n\nStilte. Je telt tot vijf. “Farid, hoe was de werkplek gisteren aan de Molenweg?” Farid: “Het hek stond open.”\n\nDaarna begint Wim over de nieuwe kabellier en houdt niet op. Jij: “Goed punt, Wim. Kunnen jij en Priya hierna even naar de lier kijken? Wie heeft vandaag hulp nodig?”\n\nAan het eind: “Priya en Wim kijken om kwart over zeven naar de lier. Farid meldt het open hek om acht uur bij de werkvoorbereider.”',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Goed punt. Blijven jullie twee hierna even staan?”',
      recall: [
        {
          q: 'Gisteren wachtte je tien minuten op laatkomers. Nu is het zeven uur en Kevin, die de storingscijfers bijhoudt, is er niet. Wat doe je?',
          options: ['Beginnen, en na de start even de cijfers bij Kevin ophalen', 'Wachten op Kevin, want zonder zijn cijfers mist er iets', 'Beginnen, en hem bij binnenkomst vragen waar hij bleef', 'Beginnen, en het stuk over gisteren vandaag maar overslaan'],
          answer: 'Beginnen, en na de start even de cijfers bij Kevin ophalen',
          why: 'Op tijd beginnen leert de groep dat de tijd telt. Alleen zijn cijfers komen later. Hem in de kring aanspreken haalt de aandacht van het werk, en de acties van gisteren kun je gewoon bespreken.',
        },
        {
          q: 'In de dagstart die je leidt vraag je: “Wie heeft er vandaag hulp nodig?” Het blijft stil, ook na vijf tellen. Wat zeg je?',
          options: ['“Kom op, er is vast wel iets waar je hulp bij kunt gebruiken?”', '“Oké, niemand dus. Dan gaan we snel door naar het volgende punt.”', '“Mila, waarom is jouw rapport van gisteren nu eigenlijk nog niet af?”', '“Mila, jij start de nieuwe kalibratie. Wat heb je daarvoor nodig?”'],
          answer: '“Mila, jij start de nieuwe kalibratie. Wat heb je daarvoor nodig?”',
          why: 'Op je naam met een kleine vraag geef je meestal antwoord, en anderen volgen. Na de aansporing volgt zwijgen of gemopper. Snel doorgaan leert dat zwijgen genoeg is. De vraag naar het rapport zet Mila klem, en de rest houdt zich stil.',
        },
        {
          q: 'Je leidt de dagstart, het korte ochtendoverleg bij het bord. Rob praat al drie minuten over een klep die af en toe druppelt. De anderen kijken weg. Hij haalt adem. Wat zeg je?',
          options: ['“Rob, dit duurt te lang. Aan het bord houden we het voortaan bij twee zinnen.”', '“Interessant. Vertel eens, sinds wanneer druppelt die klep nu?”', '“Goed dat je het noemt. Ik bel zelf de leverancier, dan is het geregeld.”', '“Goed dat je het noemt. Kunnen jij en Isa daar na afloop naar kijken?”'],
          answer: '“Goed dat je het noemt. Kunnen jij en Isa daar na afloop naar kijken?”',
          why: 'Rob voelt zich gehoord en weet wanneer het verdergaat. Na het verwijt zegt hij de volgende keer niets meer. Doorvragen verlengt het verhaal. Bel je zelf, dan is het probleem niet meer van het team en wacht Rob op jou.',
        },
        {
          q: 'Bij een klant leid je als adviseur de dagstart van een montageploeg. Monteur Bert zegt: “Vroeger deden we dit niet, en toen ging het ook.” Wat zeg je?',
          options: ['“Je ploegleider wil dit zo, Bert, dus ik reken op je.”', '“Klopt, het ging ook. Wat moet hier langs, zodat jij er iets aan hebt?”', '“Ik doe dit ook maar omdat het in mijn opdracht staat. We houden het wel kort.”', '“Bij andere klanten ging er daarna minder mis. Ik kan je dat straks laten zien.”'],
          answer: '“Klopt, het ging ook. Wat moet hier langs, zodat jij er iets aan hebt?”',
          why: 'Bert krijgt gelijk waar hij gelijk heeft en een vraag terug; grote kans dat hij iets noemt. Na een beroep op de ploegleider doet hij mokkend mee. Zeggen dat het alleen je opdracht is, geeft hem gelijk. Met verhalen van elders begin je een discussie voor de hele groep.',
        },
        {
          kind: 'match',
          q: 'Koppel elke zin aan het eind van een dagstart aan wat er nog ontbreekt.',
          pairs: [
            ['“Jeroen kijkt even naar de pomp.”', 'Wanneer het klaar is'],
            ['“Voor tien uur belt er iemand de klant.”', 'Wie het doet'],
            ['“Nadia regelt dat voor elf uur.”', 'Wat er precies gebeurt'],
            ['“Tom bestelt voor twaalf uur de pakkingen.”', 'Niets, dit is compleet'],
          ],
          why: 'Een actie heeft een naam, een duidelijke klus en een moment. Ontbreekt er één, vraag er dan meteen naar.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Welke openingszinnen werken bij een dagstart? Kies alle juiste antwoorden.',
          options: ['“Zullen we misschien maar eens beginnen, of wachten we nog even?”', '“Goedemorgen, kwart over zes. Eerst veiligheid: is er iets gevaarlijk?”', '“Sorry dat ik ophoud, heel kort dan: is er nog iets met de veiligheid?”', '“Goedemorgen, we starten. Veiligheid eerst: wie heeft er iets gezien?”', '“Morgen allemaal. Hoe was het weekend, nog iets leuks gedaan?”'],
          answers: ['“Goedemorgen, kwart over zes. Eerst veiligheid: is er iets gevaarlijk?”', '“Goedemorgen, we starten. Veiligheid eerst: wie heeft er iets gezien?”'],
          why: 'Een goede opening zegt dat je begint en stelt de eerste vraag. Twijfelen, je verontschuldigen of over het weekend beginnen laat de groep wachten.',
        },
        {
          q: 'In de dagstart, het korte ochtendoverleg bij het bord, vroeg je Rob en Isa om na afloop naar een druppelende klep te kijken. Rob zegt: “Nee, hij spuit nu. Straks staat alles stil.” Wat antwoord je?',
          options: ['“Dan bespreken we het nu met z’n allen, tot we weten wat het is.”', '“Snap ik, maar de regel is de regel: aan het bord lossen we niets op.”', '“Dan gaan jij en Isa er nu heen. Wij gaan zonder jullie verder.”', '“Laat die klep maar aan mij, ik zorg dat er vandaag iemand komt.”'],
          answer: '“Dan gaan jij en Isa er nu heen. Wij gaan zonder jullie verder.”',
          why: 'Dringend wacht niet, maar heeft geen acht mensen nodig. Met z’n allen praten houdt Rob juist aan het bord. Op de regel staan maakt hem boos. Neem je het over, dan gaat er nu niemand kijken.',
        },
        {
          kind: 'order',
          q: 'Je leidt de dagstart, het korte ochtendoverleg van je team. Een collega praat veel te lang over iets wat wel belangrijk is. Zet wat je doet in de juiste volgorde.',
          items: ['Wacht tot hij ademhaalt', 'Zeg dat wat hij noemt ertoe doet', 'Geef het dan een plek: noem wie er na afloop met hem verder praat', 'Stel de volgende vraag aan de groep', 'Kijk na afloop of dat gesprek er echt komt'],
          why: 'Eerst het moment, dan erkennen, dan het onderwerp een plek geven en doorgaan. De belofte los je erna in.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabriek leid jij de eerste keren de dagstart, tot teamleider Sara, die erbij staat, het overneemt. Halverwege begint Henk, al twintig jaar operator, uitgebreid over de planning die “nooit deugt”. Anderen knikken mee.',
        ask: 'Wat zeg je?',
        model: 'Henk, ik hoor dat de planning jullie dwarszit, en dat wil ik niet wegwuiven. Wat gaat daardoor vandaag mis? … Oké. De rest is groter dan deze tien minuten. Kunnen jij, Sara en de planner daar om tien uur voor gaan zitten? Dan nu: wie heeft er vandaag hulp nodig?',
        rubric: [
          'Erkent het probleem en haalt eruit wat vandaag raakt',
          'Geeft de rest een eigen moment met namen',
          'Gaat daarna zelf door met de volgende vraag',
        ],
        pushback: {
          lines: [
            'Dat parkeren ken ik. Daarna hoor je er nooit meer wat van.',
            'Jij bent hier over een paar weken weer weg. Wie zegt dat dat gesprek er komt?',
          ],
          model: 'Ik snap dat je dat denkt. Daarom zet ik het nu op het bord: planning, jij, Sara en de planner, tien uur. Sara hoort dit en zij blijft, dus het hangt niet aan mij. En morgen hoor je hier wat eruit kwam, ook als het antwoord nee is.',
          rubric: [
            'Neemt zijn twijfel serieus zonder in discussie te gaan',
            'Maakt de afspraak zichtbaar en legt hem bij iemand die blijft',
            'Belooft een antwoord op een vast moment',
          ],
        },
      },
      sayIt: 'Zeg hardop je openingszin, en daarna de zin waarmee je iemand onderbreekt die te lang praat.',
      terms: [
        { term: 'Parkeren', def: 'Een onderwerp uit het overleg halen en het een eigen moment geven met de mensen die het aangaat.' },
        { term: 'De lijn', def: 'De leidinggevenden en mensen die het werk elke dag zelf doen en aansturen, niet de adviseur.' },
      ],
    },
    {
      id: 'perf.rhythm.triage',
      gist: 'Kies per probleem snel: nu fixen, erna met twee, een laag hoger of laten; en lees over weken wat het patroon zegt.',
      title: 'Nu oplossen, later of omhoog?',
      pre: [
        {
          q: 'Een team bespreekt elke ochtend de problemen van die dag. Al vier weken is er geen enkel probleem doorgegeven aan de afdelingsleider. Wat weet je dan?',
          options: ['Dat het team de problemen zelf oplost en dus goed draait', 'Dat de teamleider de problemen voor zijn baas achterhoudt', 'Dat de afgesproken drempel om iets te melden te hoog ligt', 'Nog weinig: het kan rust zijn, of mensen melden niet meer'],
          answer: 'Nog weinig: het kan rust zijn, of mensen melden niet meer',
          why: 'Een leeg bord heeft meer dan één mogelijke oorzaak. Je moet op de vloer gaan kijken voor je weet welke.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Vier wegen',
          teach: [
            'Kies snel een van vier wegen:\n• Nu fixen: klein, bekend en veilig te doen. Eén persoon regelt het meteen, de start gaat gewoon door.\n• Erna, met twee: uitzoeken of meer werk, en dat kan het team zelf.\n• Een laag hoger: een andere afdeling is nodig, of iemand hoger beslist.\n• Laten: niet de moeite waard; zeg waarom.\n\nIets een laag hoger brengen heet escaleren. De regel daarvoor staat in Landen (Getrapt overleg en escaleren).\n\nDeze vier wegen komen uit de praktijk; onderzoek heeft ze niet getest.',
            'Stel de vragen in een vaste volgorde.\n• Kan iemand gewond raken? Ja: eerst veilig maken, dan verder. Nee: volgende vraag.\n• Iemand van buiten nodig? Ja: een laag hoger. Nee: volgende vraag.\n• Klein en bekend? Ja: nu fixen. Nee: volgende vraag.\n• Wel de moeite waard? Ja: erna, met twee. Nee: laten.\n\nJe hebt ook iemand van buiten nodig als het team er niet over mag beslissen. Een veiligheidsmelding laat je nooit liggen.',
          ],
          why: [
            'Zonder keuze blijft een probleem in de kring hangen: iedereen praat erover en niemand pakt het. Een weg kiezen is nog niet oplossen.',
            'De volgorde voorkomt twee fouten: iets gevaarlijks uitstellen, en weken zelf proberen wat het team niet kan beslissen.',
          ],
          simpler: [
            'Denk aan de post thuis. Een folder gooi je weg, een rekening betaal je meteen, een vraag over de vakantie bespreek je vanavond samen, en een lek dak meld je bij de verhuurder.',
            'Denk aan iets wat in de keuken misgaat. Eerst kijk je of iemand zich kan branden. Pas dan of je het zelf kunt maken of dat er een monteur moet komen.',
          ],
          pictures: [{ id: 'perf.rhythm.triage.ways', alt: 'Stroomschema met vragen onder elkaar: bij ja staat de weg in het vak, bij nee ga je omlaag. Van veiligheid tot laten.' }],
          ask: ['r0', 'r1'],
        },
        {
          id: 'eight',
          title: 'Acht problemen op een ochtend',
          teach: [
            'In het echt komen problemen door elkaar. Kies per stuk, hardop, en ga door. Zet bij “erna” en “hoger” meteen een naam en een moment. Raakt iets vandaag een klant of iemands veiligheid, dan wacht het niet tot na de start.\n\nEen gemist uur of dag? Schrijf de reden erbij. Eén misser start geen zoektocht. Komt een reden steeds terug, dan wordt het een actie met een eigenaar.',
          ],
          why: [
            'Zolang mensen de reden nog weten, kost opschrijven niets. Pas als iets terugkomt, is zoeken naar een vaste oorzaak de moeite waard.',
          ],
          simpler: [
            'Denk aan te laat komen op school. Eén keer door een lekke band schrijf je op en klaar. Staat er elke maandag dat de bus te laat was, dan ga je er iets aan doen.',
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Dagstart van een onderhoudsploeg in een groot kantoor. Dit komt langs:\nA. Een trapleuning zit los.\nB. De lamp boven de balie knippert.\nC. De liftfirma reageert al een week niet.\nD. De klacht over tocht is er voor de derde keer en niemand weet waardoor.\nE. Gisteren bleef één klus liggen door een wolkbreuk.\nF. Een huurder wil dat de ploeg ook dozen gaat verhuizen.\nG. De zekeringen zijn op.\nH. Iemand vindt de nieuwe koffie niet lekker.',
            ask: 'Welke weg krijgt elk probleem?',
            reveal: '• A: eerst veilig maken: afzetten, en dan meteen repareren.\n• B en G: nu fixen, met een naam en een tijd.\n• C en F: een laag hoger, want over het contract en de taken van de ploeg beslist het team niet.\n• D: erna, met twee.\n• E: nu fixen: de klus opnieuw inplannen en de reden noteren.\n• H: laten, en zeggen dat het hier niet thuishoort.',
          },
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'nothing',
          title: 'Als er niets omhooggaat',
          teach: [
            'Kijk na een paar weken terug. Gaat er nooit iets omhoog, dan is dat op zichzelf geen goed nieuws. Misschien is er echt weinig. Het kan ook dat mensen het hebben opgegeven, of het stilletjes zelf oplossen.\n\nKijk rond en vraag: “Waar moet je omheen werken?”',
            'Zo’n noodoplossing heet een workaround: een emmer onder een lek, een eigen lijstje naast het systeem. Vraag waarom niemand het meldt. Durven mensen niet, dan is dat een onderwerp op zich.',
          ],
          why: [
            'Een leeg bord ziet er net zo uit als een team zonder problemen. Alleen op de werkvloer zie je het verschil.',
            'Een workaround verbergt een probleem dat nog niet is opgelost, en de volgende ploeg weet er vaak niets van.',
          ],
          simpler: [
            'Denk aan een klas waar nooit iemand een vraag stelt. Misschien is alles duidelijk, misschien durft niemand meer. Je merkt het pas als je in de schriften kijkt.',
            'Denk aan een deur thuis die klemt. Iedereen heeft geleerd er met de schouder tegen te duwen, dus niemand zegt nog iets. Een logé staat wel voor een dichte deur.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'all',
          model: { id: 'perf.rhythm.triage.all', after: 0 },
          title: 'Als alles omhooggaat',
          teach: [
            'Gaat bijna alles omhoog, dan mag het team waarschijnlijk te weinig zelf beslissen, of weet het niet wat mag.\n\nSpreek dat af met de leidinggevende: wat beslist het team zelf, tot welk bedrag of hoeveel tijd? Schrijf het op het bord.',
            'Beide patronen zijn vuistregels uit de praktijk, niet door onderzoek bewezen. Zie ze als reden om te gaan kijken, niet als oordeel over het team of de leider.',
          ],
          why: [
            'Als elk klein ding naar boven gaat, wacht het werk op antwoorden en krijgt de leidinggevende te veel op zijn bureau.',
            'Een vol of leeg bord kan ook een gewone oorzaak hebben, zoals een rustige periode of één kapotte machine.',
          ],
          simpler: [
            'Denk aan een kind dat bij elke boterham vraagt of het mag. Spreek je af wat het zelf mag pakken, dan komen alleen de echte vragen nog bij jou.',
            'Denk aan koorts. De thermometer zegt dat je verder moet kijken, niet wat je hebt. Zo is een vol of leeg bord een reden om te gaan vragen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'back',
          title: 'Het antwoord komt terug',
          teach: [
            'Alles wat omhooggaat, krijgt antwoord op het teambord: wat er besloten is, of wie ermee bezig is en wanneer je meer hoort. Ook een nee is een antwoord, als de reden erbij staat. Waarom dat zo belangrijk is, staat ook in Landen (Getrapt overleg en escaleren).',
            'Is er op het afgesproken moment niets, zeg dat dan in de dagstart en noem een nieuw moment. “Nog niet” is beter dan niets.',
          ],
          why: [
            'Wie meldt en niets terughoort, meldt de volgende keer niet. Zo ontstaat een leeg bord terwijl de problemen er nog zijn.',
            'Het team ziet dan dat het niet vergeten is, en weet waar het op kan rekenen.',
          ],
          simpler: [
            'Denk aan een klacht bij een winkel. Ook als het antwoord nee is, ben je minder boos met een uitleg dan als je nooit meer iets hoort.',
            'Denk aan een pakketje dat te laat is. Een bericht met een nieuwe dag stelt gerust. Hoor je niets, dan ga je zelf bellen of geef je het op.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Dat lossen we niet hier op. Wie gaat ermee naar boven, en wanneer horen we iets?”',
      recall: [
        {
          q: 'In de dagstart, het ochtendoverleg bij het bord, zegt een lasser: “Logistiek wisselt de gasflessen weer te laat, voor de derde keer deze week.” Wat doe je met dit probleem?',
          options: ['Meteen zelf: de lasser haalt een volle fles uit het magazijn', 'Na afloop: twee lassers zoeken uit hoe ze zuiniger lassen', 'Naar de leiding: een andere afdeling moet hier iets veranderen', 'Laten: een fles wisselen hoort bij het werk en kost weinig'],
          answer: 'Naar de leiding: een andere afdeling moet hier iets veranderen',
          why: 'Zelf een fles halen helpt vandaag, maar het komt terug. Het team beslist niet hoe logistiek werkt, dus dit moet naar de leiding.',
        },
        {
          kind: 'all',
          q: 'Welke punten kan het team zelf oppakken, zonder iemand van buiten? Kies alle juiste antwoorden.',
          options: ['Een extra medewerker erbij voor het team', 'Versleten vloertape bij de looproute van het team', 'Uitzoeken waarom een mal soms klemt', 'De lege handschoenenbak van het team bijvullen', 'Overstappen op een andere leverancier'],
          answers: ['Versleten vloertape bij de looproute van het team', 'Uitzoeken waarom een mal soms klemt', 'De lege handschoenenbak van het team bijvullen'],
          why: 'Tape, handschoenen en een klemmende mal kan het team zelf aan. Over mensen en leveranciers beslist iemand anders.',
        },
        {
          q: 'Je leidt de dagstart, het ochtendoverleg bij het bord. De inpaklijn haalde gisteren 380 van de 400 dozen, de eerste misser in weken. Wat doe je in dat overleg?',
          options: ['Een oorzakenonderzoek starten, want een misser telt', 'De reden bij die dag op het bord schrijven en verdergaan', 'Niets opschrijven, want één dag zegt niets over de lijn', 'De afdelingsleider om extra mensen voor vandaag vragen'],
          answer: 'De reden bij die dag op het bord schrijven en verdergaan',
          why: 'Noteer de reden nu mensen haar nog weten. Een onderzoek na één dag is te veel, en niets noteren maakt herhaling onzichtbaar.',
        },
        {
          q: 'Een team gaf zes weken lang geen enkel probleem door aan de leiding. Op de werkvloer zie je tape om een slang en een eigen Excel-bestand naast het voorraadsysteem. Wat doe je eerst?',
          options: ['Vragen waar ze omheen werken en wat het melden tegenhoudt', 'De teamleider vragen wekelijks minstens één probleem te melden', 'De teamleider prijzen omdat zijn mensen dingen zelf oplossen', 'De tape en het Excel-bestand door de chef laten weghalen'],
          answer: 'Vragen waar ze omheen werken en wat het melden tegenhoudt',
          why: 'Tape en een eigen bestand zijn omwegen: mensen redden zich zelf en melden niets. Een verplicht punt levert verzinsels op, een compliment bevestigt het zwijgen, en weghalen laat het probleem staan.',
        },
        {
          q: 'Teams zetten op een bord de problemen voor hun leidinggevende. Bij één team gaat nu bijna alles naar boven, tot een kapotte stoel aan toe. Wat stel je voor?',
          options: ['Geen grens meer stellen, zodat de leidinggevende meer hoort', 'Op het bord zetten wat het team zelf mag beslissen', 'Het team verbieden nog kleine dingen te melden', 'Een tweede overleg per dag voor de open punten'],
          answer: 'Op het bord zetten wat het team zelf mag beslissen',
          why: 'Het team heeft ruimte nodig die het kent. Een verbod maakt het stil, en meer overleg of alles melden houdt de beslissing boven.',
        },
        {
          q: 'Maandag bracht je team een probleem naar de leiding, met antwoord beloofd voor woensdag. Het is woensdag en er is niets. Wat zeg je in de dagstart, het ochtendoverleg?',
          options: ['“Niets gehoord. Ik haal het van het bord tot er nieuws is.”', '“Ze zijn er boven mee bezig, dat komt deze week vast goed.”', '“Nog geen antwoord. Ik vraag het na en meld het morgen.”', '“Als het zo lang duurt, los het dan zelf maar even op.”'],
          answer: '“Nog geen antwoord. Ik vraag het na en meld het morgen.”',
          why: 'Het team hoort eerlijk hoe het staat en wanneer het meer weet. Van het bord halen of sussen leert dat melden verdwijnt, en teruggeven kan niet als het team er niet over beslist.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'In de dagstart, het korte ochtendoverleg, komen vier problemen op tafel. Koppel elk aan wat het team ermee doet.',
          pairs: [
            ['Er hangt een kastdeurtje aan één schroef', 'Meteen zelf oplossen'],
            ['Een printer geeft soms een vage storing', 'Na afloop met twee mensen uitzoeken'],
            ['Het contract dekt deze pomp niet', 'Naar de leiding brengen'],
            ['Iemand wil liever een blauwe bordstift', 'Laten liggen'],
          ],
          why: 'Klein en bekend doe je meteen, uitzoeken doe je erna, een contract beslist iemand hoger, en de stift is de moeite niet.',
        },
        {
          kind: 'best',
          q: 'Aan het bord blijkt dat een klant vandaag mogelijk verkeerde onderdelen krijgt. Wat is de beste stap?',
          options: ['Het met de hele ploeg uitzoeken voor de start verdergaat', 'Twee mensen nu laten kijken en zeggen wanneer ze melden', 'Het op het bord zetten en er morgenochtend op terugkomen', 'Het per mail aan de afdelingsleider melden en afwachten'],
          answer: 'Twee mensen nu laten kijken en zeggen wanneer ze melden',
          close: 'Het met de hele ploeg uitzoeken voor de start verdergaat',
          why: 'Het raakt vandaag een klant, dus het wacht niet. De hele ploeg is ook op tijd, maar kost te veel mensen. Morgen is te laat, en een mail alleen regelt niets.',
        },
        {
          kind: 'all',
          q: 'Wat kan erop wijzen dat problemen niet gemeld worden? Kies alle juiste antwoorden.',
          options: ['Een eigen lijstje naast het systeem', 'Een kapotte pomp met een bon in het systeem', 'Een lijst met per actie een naam erbij', 'Een stuk karton onder een wiebeltafel'],
          answers: ['Een eigen lijstje naast het systeem', 'Een stuk karton onder een wiebeltafel'],
          why: 'Een eigen lijstje en een stuk karton zijn omwegen: mensen redden zich zelf in plaats van te melden. Een pomp met een bon in het systeem is al gemeld, en namen bij acties zijn gewoon goed bijhouden.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de ploegleider na zes weken dagstart: “Mooi, bij ons gaat er nooit iets omhoog. Wij regelen het zelf.” In de loods zie je dat elke monteur een eigen voorraadje kabelklemmen in de bus heeft.',
        ask: 'Wat zeg je tegen hem?',
        model: 'Knap dat jullie zoveel zelf oplossen. Ik zie wel dat iedereen zijn eigen voorraad klemmen heeft. Weet je waarom? Als het magazijn te traag levert, kan de ploeg dat niet zelf veranderen. Zullen we het morgen aan het bord vragen?',
        rubric: [
          'Waardeert wat het team zelf oplost',
          'Noemt de workaround als iets wat je zag, zonder verwijt',
          'Stelt voor het aan het team te vragen en wat omhoog moet te melden',
        ],
        pushback: {
          lines: [
            'Als ik dat omhoog breng, lijkt het of ik mijn ploeg niet in de hand heb.',
            'Ze hebben vroeger vaak genoeg gemeld. Er kwam nooit wat terug.',
          ],
          model: 'Dat snap ik. Maar je brengt geen klacht: je brengt een feit en een vraag aan de afdelingsleider. Ik spreek eerst met hem af dat hij binnen twee dagen antwoordt, ook als het nee is. Dat antwoord zetten we op het bord.',
          rubric: [
            'Neemt zijn zorg serieus',
            'Maakt het melden klein en feitelijk',
            'Regelt dat er een antwoord terugkomt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden de vier wegen uit aan een nieuwe teamleider, met één voorbeeld per weg.',
      terms: [
        { term: 'Workaround', def: 'Een noodoplossing waarmee mensen om een probleem heen werken in plaats van het te melden.' },
        { term: 'Eigenaar', def: 'De persoon die voor iets verantwoordelijk is; bij een actie zegt die ook wanneer die klaar is.' },
      ],
    },
    {
      id: 'perf.rhythm.moreteams',
      gist: 'Voeg pas een team toe als de eerste dagstart echt iets doet en de manager er zelf komt; repareer anders eerst.',
      title: 'Een tweede team erbij',
      pre: [
        {
          q: 'De dagstart bij één team loopt zes weken. De manager wil er nu overal een. Wat kijk je eerst na?',
          options: ['Of de andere teamleiders al weten hoe je een dagstart leidt', 'Of iemand dagelijks kan aftekenen dat de start is gehouden', 'Of dit team er echt iets aan heeft en of hij er zelf bij komt', 'Of de andere teams dezelfde cijfers als dit team kunnen bijhouden'],
          answer: 'Of dit team er echt iets aan heeft en of hij er zelf bij komt',
          why: 'Kopieer je een start die niets doet, dan heb je straks meer lege overleggen. Borden, lijstjes en cijfers komen later.',
        },
      ],
      parts: [
        {
          id: 'condition',
          title: 'De voorwaarde vooraf',
          teach: [
            'Eén dagstart loopt en de manager wil er meer. Spreek dan eerst een voorwaarde af: hij komt zelf een tijd bij deze start, bijvoorbeeld vier weken lang twee keer per week.\n\nHoe een leidinggevende zulke vaste bezoeken inplant, staat in Landen (Leiderstandaardwerk en de gembawalk).',
            'Spreek de voorwaarde af vóór je begint, in gewone woorden, met een datum om terug te kijken. Deze voorwaarde, de weken en de aantallen zijn een werkwijze uit de praktijk, geen uitkomst van onderzoek.',
          ],
          why: [
            'Het team ziet aan zijn komst of de start ertoe doet. En hij merkt zelf wat een start vraagt voor hij er meer bestelt.',
            'Achteraf klinkt een voorwaarde als tegenwerken. Vooraf is het een afspraak die jullie allebei kunnen controleren.',
          ],
          simpler: [
            'Denk aan een kind dat een tweede huisdier wil. Eerst zorgt het zelf een maand voor het eerste. Dan weet iedereen wat het kost en of het gemeend is.',
            'Denk aan een proefperiode. Je spreekt vooraf af wanneer je terugkijkt en waarop, zodat niemand later zegt dat de regels zijn veranderd.',
          ],
          ask: ['r0'],
        },
        {
          id: 'which',
          title: 'Welk team hierna?',
          teach: [
            'Kies het tweede team samen met hem. Let op drie dingen:\n• De teamleider wil het zelf.\n• Het team heeft elke dag iets af te stemmen.\n• De manager kan er ook komen, dus niet precies tegelijk met de eerste.\n\nUitrollen in golven en met een voorbeeldlijn staat in Landen (Yokoten: uitrollen naar andere lijnen).',
            'Het team met de grootste problemen ligt voor de hand, maar is vaak niet de beste keuze. Daar is het al druk en gespannen. Mislukt de start daar, dan gelooft de rest er ook niet meer in.',
          ],
          why: [
            'Met een leider die niet wil, meet je vooral zijn weerstand, en leer je niet of de start bij een ander team werkt.',
            'Een geslaagde tweede start maakt de derde makkelijker. Een mislukte maakt elke volgende verdacht.',
          ],
          simpler: [
            'Denk aan een nieuw recept laten uitproberen. Je vraagt een vriend die graag kookt en tijd heeft, niet degene die al roept dat het niets wordt.',
            'Denk aan leren zwemmen. Je begint niet in een woeste zee, want na een slechte eerste keer wil niemand meer het water in.',
          ],
          ask: ['r1'],
        },
        {
          id: 'same',
          model: { id: 'perf.rhythm.moreteams.same', after: 0 },
          title: 'Wat gelijk blijft',
          teach: [
            'Gelijk voor alle teams:\n• voor elk team een vaste begintijd, en tien tot vijftien minuten;\n• dezelfde volgorde, met veiligheid eerst;\n• dezelfde manier om een probleem een laag hoger te brengen.\n\nHet team vult zelf in welke cijfers op het bord komen, wie leidt en waar het bord hangt. Cijfers kiezen staat in de les Kiezen en schrappen.',
            'In Nederland moet de ondernemingsraad soms instemmen als een werkgever een regeling voor werkoverleg invoert of verandert. Of een dagstart daaronder valt, is een vraag voor HR. Stel die vroeg. Dit is geen juridisch advies.',
          ],
          why: [
            'Wat gelijk is, maakt dat de manager bij elk bord de weg weet. Wat eigen is, maakt dat het team het als zijn eigen overleg ziet.',
            'Een overleg dat na de start moet worden teruggedraaid, kost meer vertrouwen dan even wachten op een antwoord.',
          ],
          simpler: [
            'Denk aan de elftallen van één voetbalclub. Ze spelen allemaal met dezelfde spelregels, maar elke trainer kiest wel zijn eigen opstelling en aanvoerder.',
            'Denk aan klussen in een huurhuis. Je vraagt eerst de verhuurder of het mag, want terugbouwen is veel meer werk dan even wachten.',
          ],
          ask: ['r2', 'c1', 'c0'],
        },
        {
          id: 'ritual',
          title: 'Een dagstart voor de vorm',
          teach: [
            'Een dagstart kan blijven bestaan zonder nog iets te doen. Zo’n dagstart voor de vorm herken je hieraan:\n• niemand vraagt om hulp;\n• iedereen zegt “geen bijzonderheden”;\n• na afloop verandert er niets: geen actie, geen ander plan.',
            'Eén rustige ochtend zegt niets. Kijk een paar weken mee en tel: hoe vaak vroeg iemand hulp, en wat gebeurde daarna?\n\nZeg tegen de manager wat je ziet, zonder iemand de schuld te geven. Kopieer je dit team, dan kopieer je ook de lege vorm.',
          ],
          why: [
            'Van buiten ziet het goed uit: iedereen staat er, op tijd en kort. Alleen wat er daarna gebeurt, laat zien of het iets doet.',
            'Een oordeel na één dag kan toeval zijn. Een telling kan de manager zelf nakijken.',
          ],
          simpler: [
            'Denk aan een sportschoolpas die je elke week laat scannen zonder te trainen. Op de teller ziet het er goed uit, maar je wordt niet sterker.',
            'Denk aan het weer. Eén zonnige dag maakt nog geen zomer. Pas na een paar weken kun je zeggen wat voor seizoen het is.',
          ],
          ask: ['r3', 'c3'],
        },
        {
          id: 'repair',
          title: 'Eerst repareren',
          teach: [
            'Repareer voor je uitbreidt. Vraag het team wat de start oplevert en wat niet. Kies dan één ding, bijvoorbeeld: elke vraag om hulp krijgt binnen twee dagen antwoord.\n\nSpreek een datum af waarop jullie opnieuw kijken of een tweede team kan.',
          ],
          why: [
            'Mensen melden pas weer iets als ze zien dat melden wat oplevert. Een poster met regels verandert dat niet.',
          ],
          simpler: [
            'Denk aan een lekkende emmer. Je koopt er geen tweede van hetzelfde soort bij. Eerst maak je het gat dicht, dan kijk je of je meer emmers nodig hebt.',
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Op een kantoor voor werkvoorbereiding loopt acht weken een dagstart in team Tekeningen. De manager kwam de eerste week en daarna niet meer. Het duurt zes minuten, niemand vraagt hulp en de actielijst is al drie weken leeg. Nu vraagt hij: “Zet er maandag ook een op bij Inkoop.”',
            ask: 'Wat zie je, en wat stel je voor?',
            reveal: 'Dit is een start voor de vorm: geen vragen, geen acties, en de manager komt niet. Stel voor eerst te repareren. Vraag team Tekeningen wat hen zou helpen. Spreek met de manager af dat hij vier weken lang twee keer per week komt en binnen twee dagen antwoordt. Prik nu al de datum waarop jullie over Inkoop beslissen, en vraag de teamleider daar of hij wil.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in een project: “Eerst zorgen dat deze start iets doet, dan praten we over het volgende team.”',
      recall: [
        {
          q: 'Bij één team loopt sinds kort een dagstart, een kort overleg elke ochtend. De manager zegt: “Ik heb het druk, de teams redden het wel. Voer het gewoon overal in.” Wat stel je voor?',
          options: ['Meteen invoeren en hem maandelijks over de teams mailen', 'Dat hij eerst vier weken geregeld zelf bij deze dagstart komt', 'De teamleiders wekelijks laten aftekenen dat het is gedaan', 'Wachten tot de teams erom vragen en tot dan niets afspreken'],
          answer: 'Dat hij eerst vier weken geregeld zelf bij deze dagstart komt',
          why: 'Zijn aanwezigheid is de voorwaarde. Een mail of handtekening laat zien dat er iets gebeurt, niet of het helpt, en wachten zonder afspraak laat het liggen.',
        },
        {
          kind: 'best',
          q: 'Bij één team werkt de dagstart, een kort ochtendoverleg, goed. De manager wil er een tweede team mee laten beginnen en kan uit vier teams kiezen. Welk is het beste tweede team?',
          options: ['Het team met de meeste storingen, want daar is veel te winnen', 'Het team dat op exact dezelfde minuut begint als het eerste', 'Het team op een andere locatie dat weinig hoeft af te stemmen', 'Het team waarvan de leider wil en dat elke dag werk verdeelt'],
          answer: 'Het team waarvan de leider wil en dat elke dag werk verdeelt',
          close: 'Het team met de meeste storingen, want daar is veel te winnen',
          why: 'Een leider die wil en werk om af te stemmen geven de meeste kans. Een mislukking bij het drukste team raakt alle volgende. Op dezelfde minuut kan de manager niet bij beide zijn, en zonder afstemming heeft overleg weinig zin.',
        },
        {
          kind: 'all',
          q: 'Een team houdt elke ochtend een kort overleg bij een bord, de dagstart. Nu begint een tweede team ermee. Wat houd je bij beide teams gelijk? Kies alle juiste antwoorden.',
          options: ['De volgorde van de onderwerpen', 'De cijfers die op het bord staan', 'De persoon die het overleg leidt', 'Hoe een probleem bij de leiding terechtkomt', 'De tijdsduur en een vaste begintijd'],
          answers: ['De volgorde van de onderwerpen', 'Hoe een probleem bij de leiding terechtkomt', 'De tijdsduur en een vaste begintijd'],
          why: 'De onderwerpen, de duur en de weg naar de leiding zijn gelijk. Cijfers en voorzitter kiest het team zelf.',
        },
        {
          q: 'Je kijkt mee bij de dagstart, het korte ochtendoverleg van een team. Het duurt keurig acht minuten, iedereen is op tijd en al twee weken zegt elk “geen bijzonderheden”. Daarna werkt iedereen verder zoals altijd. Wat zeg je tegen de manager?',
          options: ['“Deze dagstart loopt strak, die kunnen we zo naar andere teams kopiëren.”', '“Het team is niet gemotiveerd. Kun jij ze er eens op aanspreken?”', '“Twee rustige weken is heel normaal. Laten we het tweede team starten.”', '“Ik zie na afloop weinig gebeuren. Zullen we dat eerst uitzoeken?”'],
          answer: '“Ik zie na afloop weinig gebeuren. Zullen we dat eerst uitzoeken?”',
          why: 'Strak is niet hetzelfde als nuttig. Kopiëren verspreidt een overleg dat niets doet, het team de schuld geven maakt het stiller, en twee lege weken normaal noemen slaat het uitzoeken over.',
        },
        {
          q: 'Een team zegt: “Wat we melden, daar horen we niets van.” Wat is je eerste stap?',
          options: ['Afspreken dat elke melding binnen twee dagen antwoord krijgt', 'Een poster ophangen met de afgesproken regels voor de dagstart', 'Verplichten dat iedereen elke ochtend een punt inbrengt', 'De dagstart van vijftien naar twintig minuten verlengen'],
          answer: 'Afspreken dat elke melding binnen twee dagen antwoord krijgt',
          why: 'Het team mist een antwoord, dus dat herstel je. Regels, plicht en extra tijd veranderen daar niets aan.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Eén team begint met een dagstart, een kort overleg elke ochtend. De manager wil later ook een tweede team. Zet de stappen daarheen in een logische volgorde.',
          items: ['Spreek af onder welke voorwaarde een tweede team mag, en op welke datum je kijkt', 'Kijk tot die datum of de eerste dagstart iets doet', 'Doet die iets, kies dan samen een team waarvan de leider wil', 'Spreek met dat team af wat gelijk is en wat het zelf invult', 'Laat het tweede team beginnen'],
          why: 'Eerst de afspraak, dan kijken of de eerste het waard is, dan pas kiezen, inrichten en beginnen.',
        },
        {
          kind: 'match',
          q: 'Eén team houdt al een dagstart, een kort overleg elke ochtend. Een tweede team wil het ook en stelt iets voor. Koppel elk voorstel aan je oordeel.',
          pairs: [
            ['“Wij beginnen om half acht, niet om zeven uur.”', 'Prima, de manager kan bij beide'],
            ['“Wij zetten andere cijfers op ons bord.”', 'Prima, dat kiest het team zelf'],
            ['“Veiligheid slaan wij over, wij zitten op kantoor.”', 'Niet doen, de onderwerpen en hun volgorde blijven'],
            ['“Problemen mailen wij vrijdag aan de chef.”', 'Niet doen, de weg naar de leiding blijft gelijk'],
          ],
          why: 'Tijdstip en cijfers mogen verschillen. De volgorde van de onderwerpen en de weg naar de leiding zijn voor alle teams gelijk.',
        },
        {
          q: 'Bij een klant begeleid je de dagstart van team Montage. Daar komt niets meer uit: niemand vraagt hulp en er verandert niets. De teamleider van team Inpak vraagt je ook bij hem een dagstart te beginnen. Wat zeg je?',
          options: ['“Graag. Kom maandag kijken en neem het bord en de agenda van Montage maar over.”', '“Liever niet. Ik denk dat een dagstart niet past bij hoe jullie hier werken.”', '“Graag, maar eerst help ik Montage weer op gang. Zullen we over een maand kijken?”', '“Prima, als jij dan de dagstart van Montage overneemt, want voor twee heb ik geen tijd.”'],
          answer: '“Graag, maar eerst help ik Montage weer op gang. Zullen we over een maand kijken?”',
          why: 'Je houdt het aanbod open met een moment. Overnemen kopieert een overleg dat niets doet, afwijzen oordeelt te snel en ruilen lost niets op.',
        },
        {
          kind: 'all',
          q: 'Waaraan zie je dat een dagstart alleen nog voor de vorm is? Kies alle juiste antwoorden.',
          options: ['Het overleg is na tien minuten klaar', 'Er komt al weken geen vraag om hulp', 'Niemand werkt anders na wat er is gezegd', 'De agenda is al weken dezelfde'],
          answers: ['Er komt al weken geen vraag om hulp', 'Niemand werkt anders na wat er is gezegd'],
          why: 'Geen vragen en geen gevolg wijzen op een overleg dat niets meer doet. Kort is juist goed, en een vaste agenda hoort erbij.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabriek loopt de dagstart van de montage goed. De operationeel manager zegt: “Vanaf maandag op alle zes afdelingen.” Zelf is hij in zes weken twee keer komen kijken.',
        ask: 'Wat zeg je tegen hem?',
        model: 'Mooi dat je ermee verder wilt. Met zes tegelijk ben ik bang dat we vooral lege borden krijgen. Zullen we afspreken dat jij vier weken lang twee keer per week bij de montage staat? Daarna kiezen we samen één afdeling waarvan de leider het wil. Vrijdag over vier weken kijken we.',
        rubric: [
          'Steunt de wens en zegt eerlijk wat het risico van zes tegelijk is',
          'Stelt de eigen aanwezigheid als voorwaarde, concreet',
          'Stelt één volgend team voor met een datum om te besluiten',
        ],
        pushback: {
          lines: [
            'Ik heb de directie al zes afdelingen beloofd.',
            'Als ik er twee keer per week heen moet, kom ik aan mijn eigen werk niet toe.',
          ],
          model: 'Dan laten we de directie zien hoe we er komen: nu montage en een tweede, de rest als die twee goed lopen. En die twee keer zijn elk een kwartier. Lukt zelfs dat niet, dan zou ik nu nog niet met zes beginnen: de teams zien aan jou of het ertoe doet.',
          rubric: [
            'Neemt de belofte en de drukte serieus',
            'Laat een weg zien die de directie kan volgen',
            'Houdt vast aan de voorwaarde en legt uit waarom',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een manager uit wat hij zelf moet doen voordat er een tweede dagstart komt.',
      terms: [
        { term: 'Voorwaarde', def: 'Wat vooraf geregeld moet zijn voor je verdergaat, afgesproken met een datum om te controleren.' },
        { term: 'Dagstart voor de vorm', def: 'Een dagstart die nog gehouden wordt, maar waar niemand iets vraagt en niets door verandert.' },
        { term: 'Ondernemingsraad', def: 'De gekozen vertegenwoordiging van werknemers die bij sommige regelingen eerst moet instemmen.' },
      ],
    },
  ],
};

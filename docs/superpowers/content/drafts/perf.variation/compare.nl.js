// perf.variation (Nederlands, concept): onderwerp V2 Eerlijk vergelijken, vier niveaus: iemand is altijd laatste, na een slechte week komt een betere, kleine aantallen en ranglijsten, de vergelijking die de directie maakt.
// De woorden ruis en signaal en de regel voor rood komen uit V1 en worden hier niet opnieuw uitgelegd. Alle voorbeelden en cijfers zijn verzonnen; studies staan met hun grenzen in de les.
export default {
  lessons: [
    {
      id: 'perf.variation.fair',
      gist: 'Kijk voor je twee teams vergelijkt of het om hetzelfde gaat, en over meer dan één week.',
      title: 'Wie staat er onderaan?',
      pre: [
        {
          q: 'Zes teams doen precies even goed werk. Je zet ze op volgorde van hun cijfer van deze week. Wat verwacht je?',
          options: [
            'Ze staan allemaal op dezelfde plek, want ze werken even goed',
            'De volgorde van deze week blijft de komende weken zo',
            'Het team dat onderaan staat, heeft deze week iets fout gedaan',
            'Eén team staat onderaan, ook al is het niet slechter',
          ],
          answer: 'Eén team staat onderaan, ook al is het niet slechter',
          why: 'Cijfers bewegen van week tot week door toeval. Zet je ze op een rij, dan komt er altijd iemand onderaan uit.',
        },
      ],
      parts: [
        {
          id: 'last',
          title: 'Iemand is altijd laatste',
          teach: [
            'In de grafiek staan zes teams die even goed zijn, met hun cijfer van één week: het deel van de orders dat op tijd klaar was. De streep bij 85 is het gemiddelde. Het verzonnen verschil tussen boven en onder is ruis.\n\nToch is er een laatste plaats. Een ranglijst maakt van toeval een verliezer, en volgende week kan dat een ander zijn.',
          ],
          why: ['Wie de laatste aanspreekt op ruis, leert het team niets en kost vertrouwen. Daarom vraag je eerst of het verschil iets betekent.'],
          simpler: ['Denk aan zes mensen die elk tien keer met een muntje gooien. Iemand heeft het minst vaak kop. Die gooit niet slechter; bij een nieuwe ronde is het waarschijnlijk een ander.'],
          pictures: [{ id: 'perf.variation.fair.six', alt: 'Liggende staven: zes even goede teams op volgorde van hun cijfer van één week, met een streep bij het gemiddelde.' }],
          ask: ['r0', 'c1'],
        },
        {
          id: 'same',
          title: 'Vergelijk je hetzelfde?',
          teach: [
            'Voor je twee teams of fabrieken vergelijkt, stel je drie vragen.\n\nTellen ze op dezelfde manier? Zie Een definitie veranderen, onder Fabrieken vergelijken.\n\nGaat het om dezelfde periode? Een vakantieweek naast een gewone week zegt weinig.\n\nDoen ze hetzelfde soort werk? Een team met veel spoedklussen scoort anders. Waarom een totaal dan misleidt, staat in Als het totaal iets anders zegt dan de delen.',
          ],
          why: ['Is een van de drie nee, dan meet het verschil iets anders dan hoe goed een team werkt.'],
          simpler: ['Denk aan twee hardlopers. De een liep vlak, de ander een heuvel op, en de een telde de tijd vanaf de start, de ander vanaf het eerste bord. Zo vergelijk je niets.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'weeks',
          title: 'Meer dan één week',
          teach: [
            'Zet de twee teams week na week naast elkaar. In de grafiek staan team A en team B, twaalf weken. De lijnen kruisen elkaar steeds: nu eens staat de een boven, dan de ander. Dan zie je geen blijvend verschil.\n\nBlijft een lijn bijna steeds onder de andere, dan is het de moeite waard om verder te kijken. Wat een signaal is, lees je in Een grafiek met grenzen lezen.',
          ],
          why: ['Eén week is te weinig om een team van een ander te onderscheiden. Over weken zie je of het toeval is dat wisselt of een verschil dat blijft.'],
          simpler: ['Denk aan twee vrienden die samen darten. Na één worp weet je niet wie beter is. Na een hele avond zie je of er een steeds voorligt of dat het om en om gaat.'],
          pictures: [{ id: 'perf.variation.fair.two', alt: 'Twee lijnen over twaalf weken, team A en team B, die elkaar steeds kruisen.' }],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Vorige week was team Noord 88 procent op tijd en team Zuid 79. De manager wil Zuid aanspreken.\n\nZelfde telling? Ja, beide tellen de beloofde datum. Zelfde periode? Ja. Zelfde werk? Nee: Zuid kreeg die week de meeste spoedstoringen. Meer weken? In tien weken stond Noord zes keer boven en Zuid vier keer.\n\nConclusie: er is geen grond om Zuid slechter te noemen. Kijk wel hoe het spoedwerk verdeeld wordt.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Team Zuid staat weer onderaan, daar moet iets gebeuren.”',
      recall: [
        {
          q: 'De manager zegt: “Team F is laatste van de zes, ik ga ze erop aanspreken.” Wat zeg je?',
          options: [
            '“Doe dat vandaag nog, dan weet het team dat de ranglijst telt.”',
            '“Spreek liever de zes teams aan, dan is niemand de dupe.”',
            '“Haal de ranglijst van het bord, dan is het probleem weg.”',
            '“Iemand is altijd laatste. Zullen we eerst de weken ervoor bekijken?”',
          ],
          answer: '“Iemand is altijd laatste. Zullen we eerst de weken ervoor bekijken?”',
          why: 'Eén laatste plaats kan ruis zijn. De weken ervoor laten zien of er een blijvend verschil is. Alle zes aanspreken lost niets op, en zonder ranglijst weet je nog steeds niet of er iets speelt.',
        },
        {
          kind: 'all',
          q: 'Je wilt twee fabrieken vergelijken op te late orders. Wat ga je eerst na? Kies alle juiste antwoorden.',
          options: [
            'Of ze “te laat” op dezelfde manier tellen',
            'Of de cijfers over dezelfde weken gaan',
            'Of de fabrieken even veel mensen in dienst hebben',
            'Of ze hetzelfde soort werk doen',
            'Of de fabrieken hetzelfde doel kregen',
          ],
          answers: ['Of ze “te laat” op dezelfde manier tellen', 'Of de cijfers over dezelfde weken gaan', 'Of ze hetzelfde soort werk doen'],
          why: 'Telling, periode en soort werk bepalen of de cijfers te vergelijken zijn. Het aantal mensen en het doel zeggen niet of de cijfers hetzelfde meten.',
        },
        {
          q: 'Je zet team Oost en team West over twaalf weken in één grafiek en de lijnen kruisen steeds. Wat zeg je?',
          options: [
            '“Oost stond vorige week onder, dus daar begin ik.”',
            '“Ik zie geen blijvend verschil tussen deze twee teams.”',
            '“De twee teams doen het even slecht, dus beide actie.”',
            '“Kruisende lijnen betekenen dat de telling niet klopt.”',
          ],
          answer: '“Ik zie geen blijvend verschil tussen deze twee teams.”',
          why: 'Bij lijnen die om en om boven liggen, wisselt de plaats door toeval. Over hoe goed ze allebei zijn, zeggen de kruisingen niets.',
        },
        {
          q: 'Fabriek 1 telt een order op tijd als hij de beloofde datum haalt, fabriek 2 gebruikt de gewijzigde datum. Wat doe je?',
          options: [
            'Eerst één telling afspreken en daarna pas vergelijken',
            'Het verschil van fabriek 2 er handmatig vanaf trekken',
            'De cijfers vergelijken en de telling in een voetnoot zetten',
            'Fabriek 2 uit de vergelijking laten tot volgend jaar',
          ],
          answer: 'Eerst één telling afspreken en daarna pas vergelijken',
          why: 'Zonder dezelfde telling meet je twee dingen. Met een voetnoot blijft de rangorde staan, en zelf aftrekken is gokken.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een manager vraagt welk van twee teams beter is. Zet je stappen in volgorde.',
          items: [
            'Ga na of de twee teams hetzelfde meten',
            'Zet hun weken naast elkaar in één grafiek',
            'Kijk of één team steeds onder het andere ligt',
            'Vertel wat je ziet, ook als dat “geen verschil” is',
          ],
          why: 'Eerst of het te vergelijken is, dan de cijfers over tijd, dan pas een oordeel.',
        },
        {
          kind: 'best',
          q: 'Een ploegleider vraagt: “Waarom staan wij laatste?” Je weet het nog niet. Wat is het beste antwoord?',
          options: [
            '“Dat zoek ik uit, maar ga ervan uit dat jullie iets missen.”',
            '“Daar ga ik niet over, vraag het aan de manager.”',
            '“Laatste zijn is puur toeval, daar hoef je niets mee te doen.”',
            '“Ik zie het nog niet. Ik kijk eerst hoe het de weken ervoor was.”',
          ],
          answer: '“Ik zie het nog niet. Ik kijk eerst hoe het de weken ervoor was.”',
          close: '“Daar ga ik niet over, vraag het aan de manager.”',
          why: 'Eerlijk zeggen wat je nog niet weet, met de volgende stap erbij, houdt hem aan boord. Doorverwijzen laat hem staan, en roepen dat het toeval is, weet je ook niet.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder hangt een ranglijst van zes teams op het bord. De operationeel manager zegt: “Team Delta staat onderaan. Ik wil vrijdag een verbeterplan van ze zien.” Je hebt alleen het cijfer van deze week gezien.',
        ask: 'Wat zeg je?',
        model: 'Ik snap dat de laatste plek opvalt. Zes teams zetten altijd iemand onderaan, ook als ze even goed zijn. Mag ik eerst de cijfers van de weken ervoor naast elkaar zetten en nagaan of Delta hetzelfde soort werk heeft? Dat heb ik woensdag, ruim voor vrijdag.',
        rubric: ['Legt uit dat iemand altijd laatste is', 'Vraagt naar meer weken en naar het soort werk', 'Noemt wanneer hij terugkomt'],
        pushback: {
          lines: ['Het cijfer is het cijfer, laatste is laatste.', 'Als ik niets doe, denken ze dat het niet uitmaakt.'],
          model: 'Het cijfer klopt, dat betwist ik niet. De vraag is of het verschil blijft. Zeg gerust dat het telt en dat we woensdag samen kijken. Blijkt Delta week na week onder, dan is een plan op zijn plaats.',
          rubric: ['Erkent het cijfer', 'Houdt vast aan eerst over meer weken kijken', 'Zegt wanneer de manager gelijk heeft'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom er in een ranglijst altijd iemand laatste is.',
      terms: [
        { term: 'Ranglijst', def: 'Teams of vestigingen op volgorde van hun cijfer.' },
        { term: 'Periode', def: 'De tijd waarover een cijfer is geteld.' },
      ],
    },
    {
      id: 'perf.variation.regress',
      gist: 'Na een uitschieter komt meestal een gewonere week; vergelijk een actie daarom met het gewone niveau, niet met de slechtste week.',
      title: 'Na een slechte week komt een betere',
      pre: [
        {
          q: 'Een team had zijn slechtste week van het jaar. De leider doet niets bijzonders. Wat verwacht je de week erna?',
          options: [
            'Nog een slechte week, want het gaat nu de verkeerde kant op',
            'Dezelfde soort week, tot iemand iets verandert aan het werk',
            'Een gewonere week, ook al heeft niemand iets veranderd',
            'De beste week van het jaar, om het verlies goed te maken',
          ],
          answer: 'Een gewonere week, ook al heeft niemand iets veranderd',
          why: 'Een uitschieter is vaak deels pech. Die pech komt zelden twee keer op rij, dus de volgende week ligt meestal dichter bij het gewone.',
        },
      ],
      parts: [
        {
          id: 'extreme',
          title: 'Extreem blijft zelden extreem',
          teach: [
            'De grafiek laat drie weken zien van zes even goede teams. Niemand heeft iets veranderd. Elke week is een ander het laagste team, en het team dat vorige week laagste was, komt weer omhoog. Een rondje is het laagste team, een vierkantje het laagste van vorige week.\n\nDit heet terugkeer naar het gemiddelde (regression to the mean). Na een uitschieter, naar boven of naar beneden, volgt meestal een gewonere waarde.',
          ],
          why: ['Wie dit niet weet, ziet in elk herstel een gevolg van wat hij deed, en in elke terugval een teken dat het misgaat.'],
          simpler: ['Denk aan een slechte dag op de fiets: tegenwind, een lekke band, rood licht. De dag erna ga je vaak vlotter, zonder dat je iets anders doet. Zo gewoon is het.'],
          pictures: [{ id: 'perf.variation.regress.three', alt: 'Drie weken met dezelfde zes teams. Het laagste team krijgt een merk, en het laagste team van vorige week een ander merk.' }],
          ask: ['r0'],
        },
        {
          id: 'blame',
          title: 'Straf lijkt te werken',
          teach: [
            'Na een goede week prijs je, na een slechte mopper je. Na de goede week valt het vaak terug en na de slechte gaat het vaak beter, met of zonder woorden. Dan lijkt prijzen te schaden en een uitbrander te helpen.\n\nTversky en Kahneman beschreven vlieginstructeurs die precies dit over landingen zeiden. Zij noemden de conclusie ongegrond. Het was een opmerking uit een gesprek, geen proef.',
            'Twee teams hadden elk een even slechte week; alleen bij team C volgde een uitbrander. Zeg eerst wat je voor de week erna verwacht, en kijk dan in de grafiek. Het rondje is de slechte week, de verticale stippellijn de uitbrander.',
          ],
          why: ['Zo wordt een manager strenger dan hij wil, omdat strengheid lijkt te werken en een compliment niet.', 'Eerst voorspellen maakt het verschil zichtbaar tussen wat je denkt dat hielp en wat ook zonder had gebeurd.'],
          simpler: ['Denk aan een kind dat slecht slaapt en de volgende nacht weer goed, met of zonder preek. Wie gepreekt heeft, denkt dat de preek hielp, terwijl het ook vanzelf kwam.', null],
          pictures: [{ id: 'perf.variation.regress.blame', alt: 'Twee lijnen over tien weken. Beide teams hebben in week 6 een slechte week; alleen bij team C volgt een uitbrander.' }],
          ask: ['r1'],
        },
        {
          id: 'action',
          title: 'Heeft de actie geholpen?',
          teach: [
            'Na de slechtste maand start iemand een actie. De volgende maand is beter, en de actie krijgt de eer. Maar vergeleken met de slechtste maand lijkt bijna alles een verbetering.\n\nVergelijk daarom met het gewone niveau van de maanden ervoor. Ligt de maand na de actie daar ongeveer, dan is er nog niets bewezen.',
          ],
          why: ['Een actie die niets doet, kan dan blijven bestaan en geld en tijd kosten, omdat de grafiek haar gelijk lijkt te geven.'],
          simpler: ['Denk aan pijn die je het ergst voelt op de dag dat je een middel koopt. Een week later is het minder. Dat kan het middel zijn, of het herstel dat toch al kwam.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'checks',
          title: 'Drie controles',
          teach: [
            'Drie controles kun je zelf doen.\n\n1. Vergelijk met het gewone niveau over meer weken of maanden, niet met de slechtste.\n2. Kijk naar een team waar niets gedaan is, liefst ook na een slechte maand. Gaat dat net zo omhoog, dan komt de stijging niet per se door de actie.\n3. Wacht en kijk of het hoger blijft.\n\nOnderzoekers gebruiken een vergelijkingsgroep om dezelfde reden.',
          ],
          why: ['Met deze drie controles kun je eerlijk zeggen of er iets veranderd is, ook als dat antwoord “dat weten we nog niet” is.'],
          simpler: ['Denk aan een nieuwe meststof. Je kijkt naar de plant met mest, naar een plant zonder mest en of het verschil na een maand nog er is. Eén mooie week zegt weinig.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een ploeg doet gemiddeld 85 procent op tijd. In maart was het 72, de manager startte een dagelijkse bespreking. In april is het 84.\n\nTegen maart lijkt dat 12 punten winst. Tegen het gewone niveau is april gewoon. Bij de ploeg ernaast, zonder bespreking, ging het ook van 73 naar 85.\n\nConclusie: nog geen bewijs dat de bespreking iets deed. Kijk drie maanden verder, tegen 85.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Sinds ik ze erop aansprak, gaat het weer goed.”',
      recall: [
        {
          q: 'Na een uitzonderlijk goede week prijst de leider het team. De week erna zakt het cijfer. Wat is het meest waarschijnlijk?',
          options: [
            'Het compliment heeft de ploeg lui gemaakt',
            'De goede week was fout geteld en is nu rechtgezet',
            'De ploeg verzet zich omdat ze zich bekeken voelde',
            'Een gewonere week, die ook zonder woorden kwam',
          ],
          answer: 'Een gewonere week, die ook zonder woorden kwam',
          why: 'Na een uitschieter naar boven volgt meestal iets gewoners. Of het compliment iets deed, kun je aan deze twee weken niet zien.',
        },
        {
          q: 'Een manager zegt: “Sinds mijn uitbrander is team B weer beter.” Wat zeg je?',
          options: [
            '“Dan weten we dat een uitbrander werkt, doe dat vaker.”',
            '“Uitbranders werken niet, dat is bewezen.”',
            '“Fijn. Laten we ze nu wekelijks aanspreken, dan blijft het zo.”',
            '“Fijn. Was het na zo’n week niet vanzelf ook beter geworden?”',
          ],
          answer: '“Fijn. Was het na zo’n week niet vanzelf ook beter geworden?”',
          why: 'Na een slechte week komt meestal een betere. Die ene week zegt niet dat de uitbrander het deed, en ook niet dat uitbranders nooit helpen.',
        },
        {
          q: 'Een actie begon na de slechtste maand. De volgende maand is veel beter. Waarmee vergelijk je die maand?',
          options: [
            'Met het gewone niveau van de maanden ervoor',
            'Met de slechtste maand, want toen begon de actie',
            'Met dezelfde maand van het beste jaar',
            'Met het doel dat de directie voor volgend jaar stelde',
          ],
          answer: 'Met het gewone niveau van de maanden ervoor',
          why: 'Vergeleken met de slechtste maand lijkt bijna elke volgende maand beter. Het gewone niveau laat zien of er echt iets is bijgekomen.',
        },
        {
          kind: 'all',
          q: 'Een team zegt dat hun nieuwe overleg helpt. Welke controles kun je doen? Kies alle juiste antwoorden.',
          options: [
            'Vergelijken met het niveau van de maanden ervoor',
            'Vooral de eerste week na de start bekijken',
            'Een team zonder overleg over dezelfde weken bekijken',
            'Een paar maanden kijken of het hoger blijft',
            'Vragen of het team het overleg prettig vindt',
          ],
          answers: ['Vergelijken met het niveau van de maanden ervoor', 'Een team zonder overleg over dezelfde weken bekijken', 'Een paar maanden kijken of het hoger blijft'],
          why: 'Die drie laten zien of het cijfer echt verschoof. Eén week is te kort, en of het prettig is, zegt niets over het cijfer.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'De directeur wil de actie na de slechtste maand meteen in alle teams invoeren. Wat is het beste advies?',
          options: [
            '“Goed idee, hoe sneller de andere teams meedoen, hoe beter.”',
            '“Niet doen, de verbetering was vast gewoon toeval.”',
            '“Eerst een paar maanden kijken, ook bij een team zonder actie.”',
            '“Eerst vragen wie de actie leuk vindt, dan beslissen.”',
          ],
          answer: '“Eerst een paar maanden kijken, ook bij een team zonder actie.”',
          close: '“Goed idee, hoe sneller de andere teams meedoen, hoe beter.”',
          why: 'Of de actie werkt, weet je nog niet, en ook niet dat ze niets doet. Kijken met een team zonder actie kost weinig en voorkomt dat je niets invoert op gezag van één maand.',
        },
        {
          kind: 'match',
          q: 'Koppel elke uitspraak aan wat er waarschijnlijk speelt.',
          pairs: [
            ['“Na mijn praatje ging het meteen beter.”', 'Een gewonere week na een slechte'],
            ['“Sinds ik ze prees, zakken ze weg.”', 'Een gewonere week na een goede'],
            ['“Sinds we meten, blijft het hoger, ook na maanden.”', 'Er lijkt echt iets veranderd'],
          ],
          why: 'Eén week na een uitschieter zegt weinig. Een verschil dat maanden blijft, vraagt een andere verklaring dan toeval.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderhoudsbedrijf zegt de teamleider: “Maart was 71 procent op tijd, ik heb ze flink toegesproken, en april was 86. Het werkt.” Het gewone niveau van januari en februari was ongeveer 85.',
        ask: 'Wat zeg je?',
        model: 'Fijn dat april goed was. Tegen maart lijkt het een grote stap, maar april ligt rond het gewone niveau van 85. Dat was na zo’n maand ook zonder toespraak te verwachten. Zullen we de komende drie maanden tegen 85 houden en ernaar kijken bij een ploeg die niets hoorde?',
        rubric: ['Vergelijkt april met het gewone niveau', 'Zegt dat herstel ook zonder toespraak kon komen', 'Stelt een concrete controle voor'],
        pushback: {
          lines: ['Je zegt dus dat mijn gesprek niets deed.', 'Als ik niets zeg na zo’n maand, denken ze dat het goed is.'],
          model: 'Nee, dat zeg ik niet. Met één maand kunnen we het niet zien. Praten na een slechte maand is prima, ga vooral door. Alleen de conclusie dat het werkt, zou ik nog niet trekken.',
          rubric: ['Ontkent het gesprek niet', 'Houdt vast dat één maand niet genoeg is', 'Laat de teamleider zijn gesprek houden'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een uitbrander na een slechte week lijkt te werken.',
      terms: [
        { term: 'Terugkeer naar het gemiddelde', def: 'Na een uitschieter volgt meestal een gewonere waarde (regression to the mean).' },
        { term: 'Gewone niveau', def: 'Waar een cijfer over meer weken of maanden rond beweegt.' },
        { term: 'Vergelijkingsgroep', def: 'Een team waar niets is gedaan, om naast te leggen.' },
      ],
    },
    {
      id: 'perf.variation.smallcounts',
      gist: 'Bij kleine aantallen weegt één geval zwaar; toon het aantal erbij, neem perioden samen of deel in groepen in plaats van een ranglijst.',
      title: 'Kleine aantallen en ranglijsten',
      pre: [
        {
          q: 'Van 6 vestigingen staan de twee kleinste helemaal boven en helemaal onder in de ranglijst. Wat is daarvan de meest waarschijnlijke reden?',
          options: [
            'Kleine vestigingen worden slechter aangestuurd dan grote',
            'Bij een klein aantal weegt één order heel zwaar mee',
            'Grote vestigingen tellen hun orders op een andere manier',
            'De ranglijst is op de verkeerde datum gemaakt',
          ],
          answer: 'Bij een klein aantal weegt één order heel zwaar mee',
          why: 'Eén te late order op vijf is twintig punten. Op tweehonderd is het een halve punt. Daarom schieten kleine vestigingen naar beide uiteinden.',
        },
      ],
      parts: [
        {
          id: 'small',
          title: 'Klein betekent wild',
          teach: [
            'In de grafiek staan zes verzonnen vestigingen, met het deel van de orders dat op tijd was. Bovenaan en onderaan zie je een kleine vestiging, de grote staan ertussen. Bij 5 orders is één te late order 20 punten, bij 200 een halve punt.\n\nEen rondje markeert een kleine vestiging. De statisticus Wainer beschreef dit voor nierkanker per Amerikaans district: de laagste én de hoogste cijfers kwamen uit dunbevolkte districten. Soms doet grootte zelf ook iets, dat kan naast elkaar bestaan.',
          ],
          why: ['Zonder dit te weten geef je de kleinste vestiging de prijs of de schuld, terwijl het aantal het meeste verklaart.'],
          simpler: ['Denk aan een quiz met twee vragen naast een quiz met honderd vragen. Bij twee vragen haalt iemand makkelijk alles goed of alles fout. Bij honderd komt iedereen dichter bij zijn eigen niveau.'],
          pictures: [{ id: 'perf.variation.smallcounts.sites', alt: 'Liggende staven: zes vestigingen op volgorde, met het aantal orders bij elke naam. De kleine vestigingen staan bovenaan en onderaan.' }],
          ask: ['r0'],
        },
        {
          id: 'count',
          title: 'Aantal naast percentage',
          teach: [
            'Toon het aantal naast het percentage, zoals 3 van 5. Dan ziet de lezer hoeveel het cijfer kan dragen. Bij kleine aantallen neem je perioden samen: tel de gevallen en de te late op, en deel dan.\n\nBij ongevallencijfers speelt hetzelfde: zie Veiligheidsindicatoren: LTIF, voorlopende indicatoren en de wet van Campbell.',
          ],
          why: ['Een percentage zonder aantal nodigt uit tot vergelijken. Met het aantal erbij stelt de lezer zelf de goede vraag.'],
          simpler: ['Denk aan een restaurant met twee beoordelingen van vijf sterren. Je kijkt ook hoeveel mensen stemden. Over een heel jaar stemmen er meer, en dan zegt het cijfer meer.'],
          ask: ['r1'],
        },
        {
          id: 'group',
          title: 'Rangschikken of groeperen',
          teach: [
            'Een ranglijst geeft plek 1 tot 6, ook als het verschil toeval is. Groeperen is eerlijker: duidelijk beter, gewoon, duidelijk slechter, met de meeste in “gewoon”. Een ontevreden team hoeft niet laatste te zijn om iets te verbeteren.\n\nWat een ranglijst met mensen doet, staat in Als het cijfer het doel wordt. Grenzen voor aantallen staan in De juiste regelkaart kiezen.',
          ],
          why: ['Een volgorde suggereert dat plek 3 beter is dan plek 4. Een groep zegt wat je wel kunt zien.'],
          simpler: ['Denk aan cijfers voor een opstel. Een verschil van een tiende zegt weinig. Zeggen “goed, voldoende, onvoldoende” is eerlijker dan iedereen een eigen plek geven.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'funnel',
          title: 'Een trechterplot lezen',
          teach: [
            'Een trechterplot (funnel plot) zet elke vestiging als stip. Naar rechts staat het aantal orders, omhoog het percentage. In het midden loopt een lijn voor het gemiddelde, met een grens erboven en eronder. Links liggen de grenzen ver uit elkaar, rechts dicht bij elkaar, zoals een trechter op zijn kant.\n\nBinnen de grenzen is er geen grond om te rangschikken. Een stip erbuiten is een bezoek waard; kijk eerst of daar goed is geteld.',
          ],
          why: ['De trechter laat de grootte en het verschil in één keer zien. Een kleine vestiging mag verder afwijken dan een grote.'],
          simpler: ['Denk aan een speelruimte langs de weg die bij een klein kruispunt breed is en bij een snelweg smal. Wie erbinnen blijft, is niet bijzonder. Wie erbuiten valt, vraagt aandacht.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Vier depots, te late leveringen deze maand: depot Noord 1 van 4, depot Oost 45 van 300, depot Zuid 80 van 320, depot West 2 van 6. De directie wil vrijdag een ranglijst.',
            ask: 'Wat laat jij zien, en wat zeg je over depot Zuid?',
            reveal: 'Geen ranglijst. Toon bij elk depot het aantal: 1 van 4, 45 van 300, 80 van 320, 2 van 6. Noord en West zijn te klein om te rangschikken; neem meer maanden samen. Zuid is met 25 procent ruim boven Oost, met 15 procent, op veel orders: vraag een trechterplot of grenzen en bekijk eerst de telling.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Depot West is dit jaar onze beste en de slechtste van vorige maand.”',
      recall: [
        {
          q: 'Een kleine vestiging haalt 100 procent op tijd en staat bovenaan. De directie wil haar aanpak overal invoeren. Wat zeg je?',
          options: [
            '“Goed plan, een score van 100 procent spreekt voor zich.”',
            '“Kleine vestigingen tellen niet mee, die kun je weglaten.”',
            '“Met zo weinig orders kan dat toeval zijn. Kijken we over een jaar?”',
            '“Geef liever de grootste vestiging de prijs, die heeft het meeste werk.”',
          ],
          answer: '“Met zo weinig orders kan dat toeval zijn. Kijken we over een jaar?”',
          why: 'Bij weinig orders is 100 procent snel gehaald. Over een jaar zie je of het blijft. Weglaten of de grootste belonen lost niet op dat je het nog niet weet.',
        },
        {
          q: 'Je hebt voor drie maanden per vestiging te late en alle orders. Hoe neem je de maanden samen?',
          options: [
            'Het gemiddelde nemen van de drie maandpercentages',
            'De maand met de meeste orders als cijfer gebruiken',
            'De beste maand van de drie als cijfer voor de vestiging nemen',
            'Te late orders en alle orders optellen en dan delen',
          ],
          answer: 'Te late orders en alle orders optellen en dan delen',
          why: 'Een maand met weinig orders mag niet even zwaar wegen als een drukke maand. Optellen en dan delen regelt dat.',
        },
        {
          kind: 'all',
          q: 'De manager vraagt om een ranglijst van acht depots. Wat kun je beter voorstellen? Kies alle juiste antwoorden.',
          options: [
            'De depots met hun percentage en aantal ernaast',
            'Drie groepen: duidelijk beter, gewoon, duidelijk slechter',
            'Een ranglijst met de plekken 1 tot 8 en een prijs',
            'Het gemiddelde van de acht percentages als één cijfer',
            'Een lijst van de depots met het laagste percentage',
          ],
          answers: ['De depots met hun percentage en aantal ernaast', 'Drie groepen: duidelijk beter, gewoon, duidelijk slechter'],
          why: 'Het aantal en de groepen laten zien wat je kunt weten. Een ranglijst of een lijst met de laagste doet alsof de volgorde iets zegt, en een gemiddelde verbergt welk depot afwijkt.',
        },
        {
          q: 'In een trechterplot ligt een kleine vestiging onder het gemiddelde maar binnen de grenzen. Wat zeg je ervan?',
          options: [
            'Ze is de slechtste en moet een verbeterplan maken',
            'Ze staat onder het gemiddelde, dus ze is zwak',
            'Aan deze stip is geen bijzonder verschil te zien',
            'De grenzen zijn te ruim, dus die maak je smaller',
          ],
          answer: 'Aan deze stip is geen bijzonder verschil te zien',
          why: 'Binnen de grenzen past het verschil bij het toeval voor die grootte. Smallere grenzen maken van toeval weer een oordeel.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'De directeur zegt: “Ik wil weten wie de slechtste vestiging is, punt.” Wat is het beste antwoord?',
          options: [
            '“Dat kan niet, met cijfers valt niets te zeggen.”',
            '“Hier is de ranglijst, de onderste is de slechtste.”',
            '“Ik laat zien wie duidelijk afwijkt en wie nog niet.”',
            '“Geef me een maand, dan staat de ranglijst vast.”',
          ],
          answer: '“Ik laat zien wie duidelijk afwijkt en wie nog niet.”',
          close: '“Dat kan niet, met cijfers valt niets te zeggen.”',
          why: 'Zo krijgt hij een antwoord dat klopt. Weigeren geeft niets, en de onderste van een lijst is niet vanzelf de slechtste, ook niet na een maand.',
        },
        {
          kind: 'match',
          q: 'Koppel elke situatie aan wat je doet om het eerlijk te tonen.',
          pairs: [
            ['Een vestiging met vier orders per maand', 'Perioden samennemen'],
            ['Een percentage op een scherm zonder verdere uitleg', 'Het aantal erbij zetten'],
            ['Acht depots en de vraag om een volgorde', 'In groepen delen'],
          ],
          why: 'Weinig gevallen vraagt om meer periode, een los percentage om het aantal en een verzoek om volgorde om groepen.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een regionaal bedrijf staat depot West bovenaan met 100 procent op tijd, 4 orders. Depot Zuid staat onderaan met 82 procent van 250 orders. De directeur wil West belonen en Zuid aanspreken.',
        ask: 'Wat zeg je?',
        model: 'Mag ik één ding vooraf zeggen? West had vier orders, dan is 100 procent al snel gehaald. Zuid heeft er 250, dat cijfer zegt meer. Ik zou de aantallen erbij zetten en over een jaar kijken. Over Zuid vraag ik een trechterplot voor we iemand aanspreken.',
        rubric: ['Noemt dat West te weinig orders heeft om te rangschikken', 'Noemt de aantallen naast de percentages', 'Stelt voor over meer tijd of met grenzen te kijken'],
        pushback: {
          lines: ['Dan beloon ik niemand, dat motiveert niemand.', 'Zuid is gewoon onderaan, dat zie ik zelf.'],
          model: 'Belonen kan, maar niet op vier orders. Kies iets dat West zelf kan sturen en dat over meer tijd te zien is. Bij Zuid zou ik eerst kijken of 82 duidelijk onder de rest ligt, met grenzen. Is dat zo, dan is een gesprek terecht.',
          rubric: ['Ontkent het belang van belonen niet', 'Houdt vast aan aantallen voor een oordeel', 'Zegt wanneer een gesprek met Zuid terecht is'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom kleine vestigingen zo vaak bovenaan en onderaan staan.',
      terms: [
        { term: 'Trechterplot', def: 'Een tekening met elke eenheid als stip, het aantal naar rechts en grenzen die naar rechts smaller worden (funnel plot).' },
        { term: 'Perioden samennemen', def: 'Meer weken of maanden optellen zodat er genoeg gevallen zijn.' },
      ],
    },
    {
      id: 'perf.variation.boardcompare',
      gist: 'Kijk wat een vergelijking met vorig jaar, budget of jaar tot nu toe verbergt, en breng de betere zelf mee, onder vier ogen.',
      title: 'De vergelijking die de directie maakt',
      pre: [
        {
          q: 'Deze maand levering op tijd 85 procent, dezelfde maand vorig jaar 96. De directeur schrikt. Wat wil je als eerste weten?',
          options: [
            'Of dezelfde maand vorig jaar een gewone maand was',
            'Wie er deze maand verantwoordelijk was voor de levering',
            'Hoe groot de daling in procentpunten is geweest',
            'Of de directeur vorig jaar ook al zo schrok',
          ],
          answer: 'Of dezelfde maand vorig jaar een gewone maand was',
          why: 'Een uitschieter vorig jaar kan de daling veroorzaken, ook als deze maand gewoon is. Wie verantwoordelijk was, komt pas als je weet of er iets is.',
        },
      ],
      parts: [
        {
          id: 'lastyear',
          title: 'Tegen vorig jaar',
          teach: [
            'Een vergelijking met vorig jaar neemt één maand als maat. Die kan een uitschieter zijn, en seizoen en groei vallen er ook onder.\n\nIn de grafiek staan 24 maanden. Ongeveer 85 is het gewone niveau, maar maand 12, dezelfde maand vorig jaar, lag op 96. Deze maand, 24, is gewoon. Toch ziet de directie een daling van 11 punten. Het rondje is maand 12, het vierkantje deze maand.',
          ],
          why: ['Een daling ten opzichte van een uitschieter leidt tot actie tegen niets, en een stijging tegen een slechte maand tot lof zonder reden.'],
          simpler: ['Denk aan iemand die zegt dat hij veel minder slaapt dan op vakantie. Dat klopt, maar de vakantie was de uitzondering. Je wilt weten hoe hij slaapt in een gewone week.'],
          pictures: [{ id: 'perf.variation.boardcompare.years', alt: 'Een lijn over 24 maanden rond 85 procent, met een uitschieter in maand 12 en een merk bij maand 24.' }],
          ask: ['r0'],
        },
        {
          id: 'budget',
          title: 'Tegen budget',
          teach: [
            'Een budget is een schatting die maanden eerder is gemaakt, soms als onderhandeling. Een verschil kan zeggen dat het werk anders liep, of dat de schatting niet klopte.\n\nVraag daarom: hoe is dit budget gemaakt, en is er sindsdien iets veranderd, zoals het aantal orders of de prijs van materiaal?',
          ],
          why: ['Wie een verschil met een gok uitlegt als prestatie, beloont of straft de schatter in plaats van het team.'],
          simpler: ['Denk aan een vakantiebudget. Je gaf meer uit omdat de prijzen stegen en je een extra dag bleef. Dat zegt niets over hoe zuinig je was, wel over de schatting.'],
          ask: ['r1'],
        },
        {
          id: 'ytd',
          title: 'Wat het jaarcijfer verbergt',
          teach: [
            'Het jaar tot nu toe telt alle maanden samen. Een goede start kan een slecht kwartaal dekken.\n\nIn de grafiek, met elke maand evenveel orders, staat per maand de waarde en daarnaast het jaar tot nu toe. Januari tot maart waren 95, daarna 83, 82 en 84. Het jaar tot nu toe is in juni 89: boven het doel van 88, terwijl de laatste drie maanden er allemaal onder lagen.',
          ],
          why: ['Een groen jaarcijfer haalt de aandacht weg van een probleem dat al drie maanden loopt.'],
          simpler: ['Denk aan een spaarpot die na een goede start nog vol lijkt. Als je de laatste maanden alleen maar uitgaf, zie je dat pas als je per maand kijkt.'],
          pictures: [{ id: 'perf.variation.boardcompare.ytd', alt: 'Twee lijnen over zes maanden: de waarde per maand en het jaar tot nu toe, met een streep voor het doel.' }],
          ask: ['r2', 'c1'],
        },
        {
          id: 'better',
          title: 'Een betere vergelijking meenemen',
          teach: [
            'Zeg niet alleen dat een vergelijking niet klopt, breng een betere mee. Bijvoorbeeld de laatste twaalf maanden in één lijn, of deze maand naast het gewone niveau, of de laatste drie maanden naast het doel.\n\nHoud het op één pagina, met bron en periode erbij. Zo kan de ander het zelf controleren.',
          ],
          why: ['Kritiek zonder alternatief voelt als een aanval. Een beter beeld geeft de ander iets om mee te werken.'],
          simpler: ['Denk aan een vriend die zegt dat jouw route omweg is. Hij helpt pas als hij ook de kaart laat zien. Met de kaart kun je zelf kiezen.'],
          ask: ['r3'],
        },
        {
          id: 'polite',
          title: 'Beleefd tegenspreken',
          teach: [
            'Spreek iemand met macht aan als hij alleen is, eerst. Begin bij wat klopt: “De daling staat er inderdaad.” Leg dan de betere vergelijking ernaast, als vraag. Laat hem die daarna zelf aan de anderen tonen. Zo verliest niemand zijn gezicht.\n\nDit is werkwijze uit de praktijk, niet getest in onderzoek. Vraag je projectleider als je niet weet of dit bij jouw opdracht hoort.',
          ],
          why: ['Wie in een zaal gelijk krijgt, verliest vaak het gesprek daarna. Onder vier ogen kan de ander zijn beeld aanpassen zonder verlies.'],
          simpler: ['Denk aan spinazie tussen de tanden van je baas. Je zegt het niet in de vergadering, wel even apart en zonder ophef. Hij kan het zelf oplossen.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. De directeur heeft de dia klaar: “Levering op tijd 11 punten lager dan vorig jaar.” De vergadering is morgen. Je weet dat maand 12 vorig jaar 96 was en de andere maanden rond 85.',
            ask: 'Wat doe je vandaag?',
            reveal: 'Vraag hem kort apart. Begin bij de daling die er staat. Vraag dan: “Mag ik u de 24 maanden laten zien? Vorig jaar die maand was een uitschieter.” Geef hem de grafiek en laat hem zelf kiezen hoe hij hem vertelt.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zijn elf punten gezakt ten opzichte van vorig jaar.”',
      recall: [
        {
          q: 'De directie zegt: “Elf punten lager dan vorig jaar.” Je weet dat die maand vorig jaar een uitschieter was. Wat zeg je?',
          options: [
            '“De daling is er, maar vorig jaar die maand was ongewoon hoog.”',
            '“Dat klopt niet, die daling is er in het geheel niet.”',
            '“Laat vorig jaar maar weg, dan is het probleem opgelost.”',
            '“Daar heb je gelijk in, we moeten direct iets doen aan levering.”',
          ],
          answer: '“De daling is er, maar vorig jaar die maand was ongewoon hoog.”',
          why: 'Je begint bij wat klopt en voegt toe wat ontbreekt. De daling ontkennen is onwaar, en meteen handelen doet iets tegen een uitschieter.',
        },
        {
          q: 'De kosten liggen 8 procent boven het budget. Welke vraag stel je als eerste?',
          options: [
            'Hoe is het budget gemaakt, en wat veranderde er daarna?',
            'Wie heeft deze maand het meeste geld uitgegeven?',
            'Kunnen we het budget voortaan strakker maken?',
            'Welke ploeg veroorzaakte het verschil met het budget?',
          ],
          answer: 'Hoe is het budget gemaakt, en wat veranderde er daarna?',
          why: 'Een budget is een schatting. Eerst weten of de schatting of het werk afweek, dan pas een oordeel.',
        },
        {
          q: 'Het jaar tot nu toe staat op groen, de laatste drie maanden lagen onder het doel. Wat toon je erbij?',
          options: [
            'Het jaarcijfer, want dat vat de maanden samen',
            'De drie maanden apart, naast het jaar tot nu toe',
            'Een doel dat lager ligt, zodat beide groen zijn',
            'Het cijfer van de beste maand, als voorbeeld',
          ],
          answer: 'De drie maanden apart, naast het jaar tot nu toe',
          why: 'Zo ziet de lezer de goede start én wat er daarna gebeurde. Het doel verlagen verbergt het probleem.',
        },
        {
          q: 'Je vindt een vergelijking van de directeur misleidend. Wat neem je mee als je hem spreekt?',
          options: [
            'Een lijst met de fouten in zijn dia’s van dit jaar',
            'Een betere vergelijking op één pagina, met bron en periode',
            'De mening van collega’s dat zijn vergelijking niet klopt',
            'Een voorstel om de dia’s voortaan zelf te maken',
          ],
          answer: 'Een betere vergelijking op één pagina, met bron en periode',
          why: 'Met een beeld dat hij kan controleren, kan hij zelf kiezen. Een foutenlijst of de mening van anderen zet hem klem.',
        },
        {
          kind: 'best',
          q: 'De directeur presenteert morgen zijn daling aan het managementteam. Wat is het beste moment en de beste manier?',
          options: [
            '“In de vergadering zelf corrigeren, zodat iedereen het hoort.”',
            '“Na de vergadering een mail sturen aan de aanwezigen.”',
            '“Vandaag onder vier ogen, en hem de grafiek zelf laten brengen.”',
            '“Niets zeggen, hij merkt het wel als het misgaat.”',
          ],
          answer: '“Vandaag onder vier ogen, en hem de grafiek zelf laten brengen.”',
          close: '“Na de vergadering een mail sturen aan de aanwezigen.”',
          why: 'Onder vier ogen en vooraf kan hij bijstellen zonder verlies. In de zaal of per mail aan iedereen dwing je hem zich te verdedigen, en zwijgen laat de fout staan.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Je wilt een directeur laten zien dat zijn vergelijking misleidt. Zet de stappen in volgorde.',
          items: [
            'Vraag hem kort apart, vóór de vergadering',
            'Begin met wat aan zijn cijfer klopt',
            'Leg de betere vergelijking ernaast als vraag',
            'Laat hem die zelf aan de anderen vertellen',
          ],
          why: 'Eerst alleen en veilig, dan instemmen met wat klopt, dan het betere beeld, en het blijft van hem.',
        },
        {
          kind: 'match',
          q: 'Koppel elke vergelijking aan wat ze kan verbergen.',
          pairs: [
            ['Tegen dezelfde maand vorig jaar', 'Een uitschieter of seizoen'],
            ['Tegen het budget', 'Een schatting die niet klopte'],
            ['Het jaar tot nu toe', 'Een slecht kwartaal na een goede start'],
          ],
          why: 'Elke maat heeft een eigen blinde vlek. Wie die kent, weet welke vraag erbij hoort.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een directeur zegt je in de gang: “Morgen zeg ik het team dat we elf punten zakten ten opzichte van vorig jaar.” Je hebt gezien dat die maand vorig jaar een uitschieter van 96 was.',
        ask: 'Wat zeg je?',
        model: 'Die daling staat er inderdaad. Mag ik u twee minuten iets laten zien? Die maand vorig jaar was 96, de andere maanden lagen rond 85. Deze maand is 85. Zou u de 24 maanden erbij willen zetten? Dan kunt u zelf vertellen wat er wel speelt.',
        rubric: ['Begint bij wat klopt', 'Toont de betere vergelijking met de 24 maanden', 'Laat de directeur zelf kiezen en vertellen'],
        pushback: {
          lines: ['Dat cijfer staat al in de dia’s, ik ga niet op het laatste moment zakken.', 'Vorig jaar is de enige maat die de raad kent.'],
          model: 'Ik begrijp dat het laat is. U hoeft niets te zakken: houd de vergelijking en zet de 24 maanden als tweede dia ernaast. Dan staat de raad niet voor verrassingen als de vraag komt.',
          rubric: ['Vraagt geen gezichtsverlies', 'Biedt een kleine stap die nu nog kan', 'Legt uit wat de directeur eraan heeft'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je iemand beleefd tegenspreekt op een vergelijking.',
      terms: [
        { term: 'Jaar tot nu toe', def: 'Alle maanden van dit jaar samen, tot en met de laatste.' },
        { term: 'Budget', def: 'Wat vooraf is geschat of afgesproken dat iets zal kosten of opleveren.' },
        { term: 'Onder vier ogen', def: 'Alleen met de persoon zelf, zonder anderen erbij.' },
      ],
    },
  ],
};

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
            'Stel: zes teams zijn precies even goed. Elk team had deze week 50 orders, en elke order had evenveel kans om op tijd klaar te zijn. De grafiek toont per team het deel dat op tijd was. De streepjeslijn bij 85 is het gemiddelde.\n\nToch zit er 10 punten tussen boven en onder. Dat is ruis: het gewone op en neer van een cijfer. Een ranglijst maakt van toeval een verliezer, en volgende week kan dat een ander zijn.',
          ],
          why: ['Wie de laatste aanspreekt op ruis, leert het team niets en kost vertrouwen. Daarom vraag je eerst of het verschil iets betekent.'],
          simpler: ['Denk aan zes mensen die elk tien keer met een muntje gooien. Iemand heeft het minst vaak kop. Die gooit niet slechter; bij een nieuwe ronde is het waarschijnlijk een ander.'],
          pictures: [{ id: 'perf.variation.fair.six', alt: 'Liggende staven: zes even goede teams op volgorde van hun cijfer van één week, met een streep bij het gemiddelde.' }],
          ask: ['r0', 'c1'],
        },
        {
          id: 'same',
          title: 'Vergelijk je hetzelfde?',
          model: { id: 'perf.variation.fair.same', after: 0 },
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
            'Zet de twee teams week na week naast elkaar. In de grafiek staan team A en team B, twaalf weken. De as begint bij 70, niet bij nul. De lijnen kruisen elkaar steeds: nu eens staat de een boven, dan de ander. Gemiddeld zitten ze allebei op 85. Je ziet dus geen blijvend verschil.\n\nBlijft een lijn bijna steeds onder de andere, dan is het de moeite waard om verder te kijken. Wat een signaal is, lees je in Een grafiek met grenzen lezen.',
          ],
          why: ['Eén week is te weinig om een team van een ander te onderscheiden. Over weken zie je of het toeval is dat wisselt of een verschil dat blijft.'],
          simpler: ['Denk aan twee vrienden die samen darten. Na één worp weet je niet wie beter is. Na een hele avond zie je of er een steeds voorligt of dat het om en om gaat.'],
          pictures: [{ id: 'perf.variation.fair.two', alt: 'Twee lijnen over twaalf weken, team A en team B, die elkaar steeds kruisen.' }],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Vorige week had team Noord 88 procent op tijd klaar en team Zuid 79. De manager wil Zuid aanspreken.\n\nZelfde telling? Ja, beide tellen de beloofde datum. Zelfde periode? Ja. Zelfde werk? Nee: Zuid kreeg die week de meeste spoedstoringen. Meer weken? In tien weken stond Noord zes keer boven en Zuid vier keer.\n\nConclusie: er is geen grond om Zuid slechter te noemen. Kijk wel hoe het spoedwerk verdeeld wordt.',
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
            '“Vraag ze eerst wat er deze week misging, dan weet je de oorzaak.”',
            '“Stonden ze de weken ervoor ook onderaan? Dat zoek ik eerst uit.”',
          ],
          answer: '“Stonden ze de weken ervoor ook onderaan? Dat zoek ik eerst uit.”',
          why: 'Eén laatste plaats kan toeval zijn. De weken ervoor laten zien of er een blijvend verschil is. Alle zes aanspreken lost niets op, en wie om een oorzaak vraagt, krijgt er een, ook als het toeval was.',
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
          q: 'Team Oost heeft in elf van de twaalf weken een lager percentage op tijd dan team West. Ze tellen op dezelfde manier en doen hetzelfde soort werk. De manager vraagt wat je ervan vindt. Wat zeg je?',
          options: [
            '“Oost werkt slechter, dus Oost moet een plan maken.”',
            '“Dit lijkt geen toeval meer. Ik zoek uit hoe het komt.”',
            '“Bij twee teams staat er één onder, dus dit is toeval.”',
            '“West lag één week onder, dus het wisselt gewoon.”',
          ],
          answer: '“Dit lijkt geen toeval meer. Ik zoek uit hoe het komt.”',
          why: 'Bij twee even goede teams wisselt de plaats. Elf van de twaalf weken onder is dan heel onwaarschijnlijk. Waardoor het komt, weet je nog niet, dus een oordeel over Oost is te vroeg.',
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
        model: 'Ik snap dat de laatste plek opvalt. Maar bij zes teams staat er altijd één onderaan, ook als ze even goed zijn. Mag ik eerst de cijfers van de weken ervoor naast elkaar zetten en nagaan of Delta hetzelfde soort werk heeft? Dat heb ik woensdag, ruim voor vrijdag.',
        rubric: ['Legt uit dat iemand altijd laatste is', 'Vraagt naar meer weken en naar het soort werk', 'Noemt wanneer hij terugkomt'],
        pushback: {
          lines: ['Het cijfer is het cijfer, laatste is laatste.', 'Als ik niets doe, denken ze dat het niet uitmaakt.'],
          model: 'Het cijfer klopt, dat betwist ik niet. De vraag is of het verschil blijft. Zeg gerust dat het telt en dat we woensdag samen kijken. Staat Delta week na week onderaan, dan is een plan op zijn plaats.',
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
            'De grafiek laat drie weken zien van zes even goede teams. Niemand heeft iets veranderd. Elke week is een ander het laagste team, en het team dat vorige week laagste was, komt weer omhoog. Een ring is het laagste team, een vierkantje het laagste van vorige week.\n\nDit heet terugkeer naar het gemiddelde (regression to the mean). Na een uitschieter, omhoog of omlaag, volgt meestal een gewonere waarde.\n\nLigt een punt buiten de grenzen, wacht dan niet: eerst de telling controleren, dan de oorzaak in het werk zoeken.',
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
            'Team C en team D zijn even goed. In week 6 hebben ze allebei een slechte week. Team C krijgt een uitbrander, tegen team D zegt niemand iets.\n\nWat verwacht je van week 7, bij team C en bij team D? Bedenk eerst je antwoord en ga dan verder.',
            'De ring is de slechte week. Daarna zitten beide teams weer rond het gewone niveau van 85, met en zonder uitbrander. De as begint bij 70, niet bij nul.\n\nWie na een slechte week moppert, ziet het vaak beter gaan. Wie na een goede week prijst, ziet het vaak zakken. Tversky en Kahneman beschreven vlieginstructeurs die daaruit afleidden dat straf helpt en lof schaadt. Die conclusie klopt niet. Het was een gesprek, geen proef. Of een uitbrander ooit helpt, zie je hier niet aan.',
          ],
          why: ['Eerst voorspellen maakt het verschil zichtbaar tussen wat je denkt dat hielp en wat ook zonder had gebeurd.', 'Zo wordt een manager strenger dan hij wil, omdat strengheid lijkt te werken en een compliment niet.'],
          simpler: [null, 'Denk aan een kind dat slecht slaapt en de volgende nacht weer goed, met of zonder preek. Wie gepreekt heeft, denkt dat de preek hielp, terwijl het misschien vanzelf kwam.'],
          pictures: [{ id: 'perf.variation.regress.blame', alt: 'Twee lijnen over tien weken. Beide teams hebben in week 6 een slechte week van 74 en zitten daarna weer rond 85; alleen team C kreeg een uitbrander.' }],
          ask: ['r1'],
        },
        {
          id: 'action',
          title: 'Heeft de actie geholpen?',
          model: { id: 'perf.variation.regress.action', after: 0 },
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
          model: { id: 'perf.variation.regress.checks', after: 0 },
          teach: [
            'Drie controles kun je zelf doen.\n\n1. Vergelijk met het gewone niveau over meer weken of maanden, niet met de slechtste.\n2. Kijk naar een team waar niets gedaan is, liefst ook na een slechte maand. Gaat dat net zo omhoog, dan komt de stijging niet per se door de actie.\n3. Wacht en kijk of het hoger blijft.\n\nOnderzoekers gebruiken een vergelijkingsgroep om dezelfde reden.',
          ],
          why: ['Met deze drie controles kun je eerlijk zeggen of er iets veranderd is, ook als dat antwoord “dat weten we nog niet” is.'],
          simpler: ['Denk aan een nieuwe meststof. Je kijkt naar de plant met mest, naar een plant zonder mest en of het verschil na een maand nog er is. Eén mooie week zegt weinig.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een ploeg levert gemiddeld 85 procent op tijd; de maanden van het afgelopen jaar lagen tussen 74 en 94. In maart was het 74 en startte de manager een dagelijkse bespreking. In april is het 84.\n\nTegen maart lijkt dat 10 punten winst. Tegen het gewone niveau is april gewoon. Bij de ploeg ernaast, zonder bespreking, ging het ook van 75 naar 85.\n\nConclusie: nog geen bewijs dat de bespreking iets deed. Kijk drie maanden verder, tegen 85.',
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
            'Er kwam een gewonere week, los van het compliment',
          ],
          answer: 'Er kwam een gewonere week, los van het compliment',
          why: 'Na een uitschieter naar boven volgt meestal iets gewoners. Of het compliment iets deed, kun je aan deze twee weken niet zien.',
        },
        {
          q: 'Team B had een slechte week en kreeg van de manager een uitbrander. De week erna ging het beter. De manager zegt: “Zie je, dat helpt.” Wat zeg je?',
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
          q: 'Na de slechtste maand van het jaar voerde één team een nieuwe controlelijst in. De maand erna ging het beter. De directeur wil de lijst meteen in alle teams invoeren. Wat is het beste advies?',
          options: [
            '“Goed idee, hoe sneller de andere teams meedoen, hoe beter.”',
            '“Niet doen, de verbetering was vast gewoon toeval.”',
            '“Eerst een paar maanden kijken, ook bij een team zonder lijst.”',
            '“Eerst vragen wie de lijst prettig vindt, dan beslissen.”',
          ],
          answer: '“Eerst een paar maanden kijken, ook bij een team zonder lijst.”',
          close: '“Goed idee, hoe sneller de andere teams meedoen, hoe beter.”',
          why: 'Na een heel slechte maand komt meestal vanzelf een betere. Je weet dus nog niet of de lijst helpt, en ook niet dat ze niets doet. Kijken kost weinig. Invoeren past als het verschil blijft.',
        },
        {
          kind: 'match',
          q: 'Drie leidinggevenden vertellen wat er met hun weekcijfer gebeurde nadat ze iets deden. Koppel elke uitspraak aan wat er waarschijnlijk speelt.',
          pairs: [
            ['“Ik sprak ze streng toe en de week erna ging het beter.”', 'Een gewonere week na een slechte'],
            ['“Ik gaf ze een compliment en de week erna ging het minder.”', 'Een gewonere week na een goede'],
            ['“Sinds we elke dag meten, ligt het al maanden hoger.”', 'Er lijkt echt iets veranderd'],
          ],
          why: 'Wie streng toespreekt of complimenteert, doet dat meestal na een uitschieter, en daarna volgt een gewonere week. Een verschil dat maanden blijft, vraagt een andere verklaring dan toeval.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderhoudsbedrijf zegt de teamleider: “Maart was 74 procent op tijd, ik heb ze flink toegesproken, en april was 86. Het werkt.” Je hebt de maanden van het afgelopen jaar gezien: ze lagen tussen 74 en 94, gemiddeld 85.',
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
          why: 'Eén te late order op vijf is twintig punten. Op tweehonderd is het een half punt. Daarom schieten kleine vestigingen naar beide uiteinden.',
        },
      ],
      parts: [
        {
          id: 'small',
          title: 'Klein betekent wild',
          teach: [
            'In de grafiek staan zes verzonnen vestigingen, met het deel van de orders dat op tijd was. Een ring is een kleine vestiging: die staan bovenaan en onderaan. De grote liggen dicht bij elkaar. Bij 5 orders is één te late order 20 punten, bij 200 een half punt.\n\nDe statisticus Wainer beschreef dit voor nierkanker per Amerikaans district: de laagste én de hoogste cijfers kwamen uit dunbevolkte districten. Soms doet grootte zelf ook iets, dat kan naast elkaar bestaan.',
          ],
          why: ['Zonder dit te weten geef je de kleinste vestiging de prijs of de schuld, terwijl het aantal het meeste verklaart.'],
          simpler: ['Denk aan een quiz met twee vragen naast een quiz met honderd vragen. Bij twee vragen haalt iemand makkelijk alles goed of alles fout. Bij honderd komt iedereen dichter bij zijn eigen niveau.'],
          pictures: [{ id: 'perf.variation.smallcounts.sites', alt: 'Liggende staven: zes vestigingen op volgorde, met het aantal orders bij elke naam. De kleine vestigingen staan bovenaan en onderaan.' }],
          ask: ['r0'],
        },
        {
          id: 'count',
          title: 'Aantal naast percentage',
          model: { id: 'perf.variation.smallcounts.count', after: 0 },
          teach: [
            'Toon het aantal naast het percentage, zoals 3 van 5. Dan ziet de lezer hoeveel het cijfer kan dragen. Perioden samennemen helpt bij kleine aantallen. Tel alle orders van die maanden op, tel ook alle orders op tijd op, en deel dan pas.\n\nBij ongevallencijfers speelt hetzelfde: zie Veiligheidsindicatoren: LTIF, voorlopende indicatoren en de wet van Campbell.',
          ],
          why: ['Een percentage zonder aantal nodigt uit tot vergelijken. Met het aantal erbij stelt de lezer zelf de goede vraag.'],
          simpler: ['Denk aan een restaurant met twee beoordelingen van vijf sterren. Je kijkt ook hoeveel mensen stemden. Over een heel jaar stemmen er meer, en dan zegt het cijfer meer.'],
          ask: ['r1'],
        },
        {
          id: 'group',
          title: 'Rangschikken of groeperen',
          model: { id: 'perf.variation.smallcounts.group', after: 0 },
          teach: [
            'Een ranglijst geeft plek 1 tot 6, ook als het verschil toeval is. Groeperen is eerlijker: duidelijk beter, gewoon, duidelijk slechter, met de meeste in “gewoon”. Wat “duidelijk” is, bepaal je met grenzen; die staan in de volgende stap. Heeft een vestiging te weinig orders, zeg dat dan.\n\nWat een ranglijst met mensen kan doen, staat in de les Meten om te leren of om te oordelen van de module Gedrag en prikkels. Grenzen voor aantallen staan in De juiste regelkaart kiezen.',
          ],
          why: ['Een volgorde suggereert dat plek 3 beter is dan plek 4. Een groep zegt wat je wel kunt zien.'],
          simpler: ['Denk aan cijfers voor een opstel. Een verschil van een tiende zegt weinig. Zeggen “goed, voldoende, onvoldoende” is eerlijker dan iedereen een eigen plek geven.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'funnel',
          title: 'Hoe ver gaat toeval?',
          teach: [
            'Hoe klein een vestiging is, bepaalt hoe ver toeval haar cijfer kan duwen. Stel dat alle vestigingen even goed zijn en gemiddeld 85 procent halen. Kijk wat er dan past bij toeval:\n\n• 5 orders: 20 tot 100 procent\n• 20 orders: 55 tot 100 procent\n• 100 orders: 73 tot 95 procent\n• 400 orders: 79 tot 90 procent\n\nDat zijn de grenzen voor die grootte. Je hoeft ze niet uit te rekenen; vraag ze aan een analist.',
            'Ligt een vestiging binnen haar grenzen, dan zegt haar plek op een ranglijst niets. Ligt ze erbuiten, dan is dat een signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken.\n\nIn één grafiek heet dit een trechterplot (funnel plot). Elke stip is een vestiging. Hoe verder naar rechts, hoe meer orders; omhoog staat het percentage op tijd, vanaf 50. De streepjeslijn is het gemiddelde. De stippellijnen zijn de grenzen: door toeval alleen valt een vestiging er bijna nooit buiten. Eén vestiging ligt buiten de grenzen: de ring.',
          ],
          why: ['Een kleine vestiging mag verder afwijken dan een grote. Met één grens voor iedereen krijgt de kleinste steeds de schuld of de prijs.', 'Zo ga je alleen op bezoek waar waarschijnlijk iets aan de hand is, en niet bij wie deze maand pech had.'],
          simpler: ['Denk aan een munt. Gooi je vijf keer, dan kan het vijf keer kop zijn. Gooi je honderd keer, dan zit je altijd ergens rond de helft. Hoe vaker je gooit, hoe kleiner de rol van toeval.', null],
          pictures: [{ id: 'perf.variation.smallcounts.funnel', alt: 'Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén vestiging, met 180 orders en 68 procent, ligt onder de grens.' }],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Vier depots, te late leveringen deze maand: depot Noord 1 van 4, depot Oost 45 van 300, depot Zuid 80 van 320, depot West 2 van 6. De directie wil vrijdag een ranglijst.',
            ask: 'Wat laat jij zien, en wat zeg je over depot Zuid?',
            reveal: 'Geen ranglijst. Toon bij elk depot het aantal: 1 van 4, 45 van 300, 80 van 320, 2 van 6. Noord en West zijn te klein om te rangschikken; neem meer maanden samen. Zuid heeft 25 procent te laat en Oost 15, allebei op driehonderd orders of meer. Dat verschil is te groot om te negeren. Vraag eerst of ze hetzelfde tellen en hetzelfde soort werk doen.',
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
          q: 'Een vestiging heeft weinig orders, dus je neemt drie maanden samen tot één percentage te late orders. Van elke maand weet je hoeveel orders er waren en hoeveel te laat kwamen. Hoe reken je dat uit?',
          options: [
            'Het gemiddelde nemen van de drie maandpercentages',
            'De maand met de meeste orders als cijfer gebruiken',
            'De beste maand van de drie als cijfer voor de vestiging nemen',
            'Te late orders en alle orders optellen en dan delen',
          ],
          answer: 'Te late orders en alle orders optellen en dan delen',
          why: 'Zo telt een drukke maand zwaarder mee dan een stille. Bij het gemiddelde van drie percentages weegt een maand met weinig orders even zwaar, en dat vertekent het beeld.',
        },
        {
          kind: 'all',
          q: 'De manager wil acht depots op een ranglijst naar het percentage orders dat op tijd was. Sommige depots hebben maar weinig orders. Wat kun je beter voorstellen? Kies alle juiste antwoorden.',
          options: [
            'Een ranglijst met één cijfer achter de komma erbij',
            'De depots met hun percentage en aantal orders ernaast',
            'Het gemiddelde van de acht percentages als één cijfer',
            'Drie groepen: duidelijk beter, gewoon, duidelijk slechter',
            'Een lijst van de depots met het laagste percentage',
          ],
          answers: ['De depots met hun percentage en aantal orders ernaast', 'Drie groepen: duidelijk beter, gewoon, duidelijk slechter'],
          why: 'Het aantal orders en de groepen laten zien wat je echt weet. Een ranglijst doet alsof elk verschil iets betekent, en één gemiddelde verbergt welk depot afwijkt.',
        },
        {
          q: 'Alle vestigingen samen leveren 85 procent op tijd, een kleine vestiging 70. Een analist rekent uit dat een vestiging die even goed werkt als de rest, met zo weinig orders tussen 55 en 100 procent kan uitkomen. Dat zijn haar grenzen. Wat zeg je?',
          options: [
            'Ze zit 15 punten lager, dus daar is iets mis',
            'Ze doet het prima, want ze zit binnen de grenzen',
            'Die 70 kan hier gewoon door toeval komen',
            'De grenzen zijn te ruim om iets te kunnen zien',
          ],
          answer: 'Die 70 kan hier gewoon door toeval komen',
          why: '70 ligt binnen wat toeval kan geven. Dat bewijst niet dat ze het goed doet: met meer maanden samen weet je meer. Bij weinig orders telt elke order zwaar, daarom zijn de grenzen zo ruim.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'De directeur zegt: “Ik wil weten wie de slechtste vestiging is, punt.” Wat is het beste antwoord?',
          options: [
            '“Dat kan ik niet zeggen, want toeval speelt hier mee.”',
            '“Hier is de ranglijst, de onderste is de slechtste.”',
            '“Ik laat zien wie duidelijk afwijkt en wie nog niet.”',
            '“Geef me een maand, dan staat de ranglijst vast.”',
          ],
          answer: '“Ik laat zien wie duidelijk afwijkt en wie nog niet.”',
          close: '“Dat kan ik niet zeggen, want toeval speelt hier mee.”',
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
        model: 'Mag ik één ding vooraf zeggen? West had vier orders, dan is 100 procent al snel gehaald. Zuid heeft er 250, dat cijfer zegt meer. Ik zou de aantallen erbij zetten en over een jaar kijken. Voor Zuid vraag ik de analist om grenzen, voor we iemand aanspreken.',
        rubric: ['Noemt dat West te weinig orders heeft om te rangschikken', 'Noemt de aantallen naast de percentages', 'Stelt voor over meer tijd of met grenzen te kijken'],
        pushback: {
          lines: ['Dan beloon ik niemand, dat motiveert niemand.', 'Zuid is gewoon onderaan, dat zie ik zelf.'],
          model: 'Belonen kan, maar niet op vier orders. Kies iets dat West zelf kan sturen en dat over meer tijd te zien is. Bij Zuid zou ik eerst kijken of 82 duidelijk onder de rest ligt, met grenzen. Is dat zo, dan is een gesprek terecht.',
          rubric: ['Ontkent het belang van belonen niet', 'Houdt vast aan aantallen voor een oordeel', 'Zegt wanneer een gesprek met Zuid terecht is'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom kleine vestigingen zo vaak bovenaan en onderaan staan.',
      terms: [
        { term: 'Trechterplot', def: 'Een grafiek met elke vestiging als stip en grenzen die dichter bij elkaar komen naarmate het aantal groter is (funnel plot).' },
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
          why: 'Een uitschieter vorig jaar kan de daling veroorzaken, ook als deze maand gewoon is. Een naam zoeken helpt niet zolang je niet weet of er iets aan de hand is.',
        },
      ],
      parts: [
        {
          id: 'lastyear',
          title: 'Tegen vorig jaar',
          teach: [
            'December naast december zetten is slim als er een seizoen is. Maar je meet dan tegen één maand, en die kan een uitschieter zijn.\n\nIn de grafiek staan 24 maanden; de as begint bij 70, niet bij nul. Het gewone niveau is ongeveer 85. De ring is dezelfde maand vorig jaar: 96. Het vierkantje is deze maand: 85, heel gewoon. Toch ziet de directie een daling van 11 punten. Vraag ook wat er vorig jaar anders was: een telfout, of iets goeds dat je kunt herhalen?',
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
          why: ['Klopte de schatting niet, dan krijgt het team lof of schuld voor een gok die een ander maanden eerder deed.'],
          simpler: ['Denk aan een vakantiebudget. Je gaf meer uit omdat de prijzen stegen en je een extra dag bleef. Dat zegt niets over hoe zuinig je was, wel over de schatting.'],
          ask: ['r1'],
        },
        {
          id: 'ytd',
          title: 'Wat het jaarcijfer verbergt',
          teach: [
            'Het jaar tot nu toe telt alle maanden samen. Een goede start kan een slecht kwartaal dekken.\n\nDe grafiek toont het cijfer per maand en het jaar tot nu toe, met elke maand evenveel orders. De as begint bij 75, niet bij nul. Januari tot maart waren 95, daarna 83, 82 en 84. Het jaar tot nu toe is in juni 89: boven het doel van 88, terwijl de laatste drie maanden er allemaal onder lagen.',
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
          simpler: ['Denk aan een vriend die zegt dat jouw route een omweg is. Hij helpt pas als hij ook de kaart laat zien. Met de kaart kun je zelf kiezen.'],
          ask: ['r3'],
        },
        {
          id: 'polite',
          title: 'Beleefd tegenspreken',
          teach: [
            'Spreek de ander onder vier ogen, vóór de vergadering. Begin bij wat klopt: “Dat klopt, we zitten elf punten lager.” Leg dan jouw vergelijking ernaast, als vraag: “Mag ik je de andere maanden laten zien?” Laat hem die zelf aan de rest tonen.\n\nHoor je het pas in de vergadering, wacht dan tot na afloop. Valt er meteen een besluit, vraag dan: “Mag ik er één grafiek bij laten zien?”\n\nDit is ervaring uit de praktijk, niet onderzocht. Twijfel je, vraag dan eerst je projectleider.',
          ],
          why: ['Wie in een zaal gelijk krijgt, verliest vaak het gesprek daarna. Onder vier ogen kan de ander zijn beeld aanpassen zonder verlies.'],
          simpler: ['Denk aan spinazie tussen de tanden van je baas. Je zegt het niet in de vergadering, wel even apart en zonder ophef. Hij kan het zelf oplossen.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. De directeur heeft de dia klaar: “Levering op tijd 11 punten lager dan vorig jaar.” De vergadering is morgen. Je weet dat maand 12 vorig jaar 96 was en de andere maanden rond 85.',
            ask: 'Wat doe je vandaag?',
            reveal: 'Vraag of hij vijf minuten heeft. Begin bij wat klopt: “De elf punten kloppen.” Vraag dan: “Mag ik u de 24 maanden laten zien? Die ene maand vorig jaar was een uitschieter.” Geef hem de grafiek en laat hem zelf kiezen wat hij ermee doet.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zijn elf punten gezakt ten opzichte van vorig jaar.”',
      recall: [
        {
          q: 'De directie zegt: “De levering op tijd ligt elf punten lager dan in dezelfde maand vorig jaar.” Jij weet dat die maand van vorig jaar ver boven de maanden eromheen lag. Wat zeg je?',
          options: [
            '“De daling klopt, maar die ene maand vorig jaar was ongewoon hoog.”',
            '“Dat is gewoon toeval, zo’n daling hoort bij dit cijfer.”',
            '“Vergelijk liever met vorige maand, dat geeft een eerlijker beeld.”',
            '“Daar hebt u gelijk in, we moeten direct iets doen aan levering.”',
          ],
          answer: '“De daling klopt, maar die ene maand vorig jaar was ongewoon hoog.”',
          why: 'Je begint bij wat klopt en voegt toe wat ontbreekt. Dat het toeval is, weet je niet zonder de andere maanden. Vorige maand is weer maar één maand. En meteen handelen lost niets op als deze maand gewoon is.',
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
          q: 'Je maakt een overzicht voor de directie. Alle maanden van dit jaar bij elkaar halen het doel, maar de laatste drie maanden lagen er elk onder. Wat toon je?',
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
          q: 'Een directeur vergelijkt deze maand met een uitzonderlijk goede maand en schrikt van de daling. Je vindt die vergelijking misleidend en gaat met hem praten. Wat neem je mee?',
          options: [
            'Een uitleg over statistiek, zodat hij de vergelijking kan beoordelen',
            'Een betere vergelijking op één pagina, met bron en periode',
            'De mening van collega’s dat zijn vergelijking niet klopt',
            'Een voorstel om de dia’s voortaan zelf te maken',
          ],
          answer: 'Een betere vergelijking op één pagina, met bron en periode',
          why: 'Met een beeld dat hij kan controleren, kan hij zelf kiezen. Na een uitleg over statistiek heeft hij nog steeds geen betere vergelijking, en de mening van anderen zet hem klem.',
        },
        {
          kind: 'best',
          q: 'In de vergadering vergelijkt de directeur deze maand met een uitzonderlijk goede maand, zodat het slecht lijkt. Jij weet dat de andere maanden ongeveer net zo waren als deze. Er wordt vandaag niets besloten. Wat kun je het beste doen?',
          options: [
            'Ik zeg het in de vergadering, rustig en beleefd, waar de anderen bij zijn',
            'Ik mail na afloop de betere grafiek aan iedereen die erbij was',
            'Ik vraag hem na afloop apart en laat hem de andere maanden zien',
            'Ik vraag de financieel manager of zij het hem wil vertellen',
          ],
          answer: 'Ik vraag hem na afloop apart en laat hem de andere maanden zien',
          close: 'Ik mail na afloop de betere grafiek aan iedereen die erbij was',
          why: 'Zo kan hij het zelf rechtzetten. In de zaal of per mail aan iedereen moet hij zich verdedigen, ook als je beleefd bent. Via een ander hoort hij dat jij over hem praat. Haast is er niet, want er wordt niets besloten.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een directeur heeft een dia klaar die deze maand vergelijkt met een uitzonderlijk goede maand. Je wilt hem laten zien dat dat misleidt. Zet de stappen in volgorde.',
          items: [
            'Vraag hem kort apart, vóór de vergadering',
            'Begin met wat aan zijn cijfer klopt',
            'Leg je eigen vergelijking ernaast, met een vraag erbij',
            'Laat hem jouw vergelijking zelf aan de anderen tonen',
          ],
          why: 'Eerst onder vier ogen, dan instemmen met wat klopt, daarna het betere beeld. Vertelt hij het zelf, dan blijft het zijn verhaal.',
        },
        {
          kind: 'match',
          q: 'Een overzicht zet een cijfer op drie manieren naast iets anders. Koppel elke vergelijking aan wat ze kan verbergen.',
          pairs: [
            ['Tegen dezelfde maand vorig jaar', 'Dat die maand van toen ongewoon hoog of laag was'],
            ['Tegen het budget', 'Dat de schatting vooraf niet klopte'],
            ['Het jaar tot nu toe', 'Dat de laatste maanden slecht waren na een goede start'],
          ],
          why: 'Elke maat heeft een eigen blinde vlek. Wie die kent, weet welke vraag erbij hoort: was die maand gewoon, hoe is de schatting gemaakt, en hoe liep het de laatste maanden?',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Op de gang zegt de directeur: “Levering op tijd staat dit jaar op 89, boven het doel van 88. Morgen zeg ik het managementteam dat het goed gaat.” Jij hebt de maanden gezien. Januari tot en met maart waren 95, april, mei en juni waren 83, 82 en 84.',
        ask: 'Wat zeg je?',
        model: 'Dat klopt, over het hele jaar zitten we boven het doel. Hebt u twee minuten? Ik heb de maanden op één pagina gezet. Het eerste kwartaal was 95. De laatste drie maanden waren 83, 82 en 84, alle drie onder het doel. Wilt u die erbij laten zien? Dan hoort het team het morgen van u.',
        rubric: ['Begint bij wat klopt', 'Zet de laatste drie maanden naast het jaarcijfer', 'Laat de directeur zelf kiezen en vertellen'],
        pushback: {
          lines: ['De dia’s zijn klaar, daar ga ik nu niet meer aan sleutelen.', 'We sturen op het jaarcijfer, en dat is groen.'],
          model: 'Uw dia kan blijven zoals hij is, want het jaarcijfer klopt. Deze pagina kunt u er zo achter zetten. Vraagt iemand hoe het de laatste maanden gaat, dan hebt u het antwoord bij de hand. Gaat het zo door, dan zakt het jaarcijfer ook onder het doel. U beslist wat u laat zien.',
          rubric: ['Laat het jaarcijfer staan', 'Biedt een kleine stap die nu nog kan', 'Legt uit wat de directeur eraan heeft'],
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

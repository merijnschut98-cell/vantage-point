// perf.rhythm (Nederlands, concept): onderwerp R3 De maand- en kwartaalreview, vier niveaus: wat een maandreview beslist, een maandreview leiden die beslist, halverwege het jaar bijsturen, de kwartaalreview.
// Niveaus: Basis (decidemonth) leert waarom er een trager overleg is en een rij van de bowlingkaart lezen. Werkkennis (monthly) is de oude les pm.perform.monthly in delen. Gevorderd (adjust) leert kiezen wat een slecht half jaar vraagt. Expert (quarter) leert besluiten terugkijken. Alle voorbeelden zijn verzonnen.
export default {
  lessons: [
    {
      id: 'perf.rhythm.decidemonth',
      gist: 'Een maandreview kijkt naar de trend over maanden en beslist over mensen en geld; lees altijd de maand en het jaar tot nu toe samen.',
      title: 'Wat een maandreview beslist',
      pre: [
        {
          q: 'Een fabriek heeft al een dagstart en een weekoverleg. Waar is een maandoverleg dan nog voor nodig?',
          options: [
            'Om over maanden te zien waar het heen gaat en mensen of geld te verschuiven',
            'Om de problemen van de dagen nog eens met de chefs na te lopen',
            'Om de teams te vertellen welke acties er volgende week moeten gebeuren',
            'Om de cijfers per maand netjes te bewaren in een rapport',
          ],
          answer: 'Om over maanden te zien waar het heen gaat en mensen of geld te verschuiven',
          why: 'Dagen en weken gaan over het werk van nu. Of iets over maanden de goede kant op gaat, en of daar mensen of geld bij moeten, zie je pas in een trager overleg.',
        },
      ],
      parts: [
        {
          id: 'speeds',
          title: 'Sneller en langzamer',
          teach: [
            'Een dagstart en een weekoverleg zijn snel: ze gaan over wat vandaag of deze week moet gebeuren.\n\nSommige vragen kun je zo niet beantwoorden. Is de onderhoudsploeg al maanden te klein? Lopen de opleveringen langzaam terug? Dat zie je alleen aan de trend: de richting van een cijfer over meerdere maanden.',
            'Daarvoor is de maandreview: het maandelijkse overleg van de plantmanager met zijn afdelingshoofden. Daar kunnen ze mensen of geld verschuiven, bijvoorbeeld een monteur van de ene ploeg naar de andere, of geld van het ene potje naar het andere.\n\nHet blijft schuiven met de mensen en het budget van dit jaar. Een grote nieuwe keuze, zoals een tweede leverancier, hoort in het kwartaaloverleg (les “Welk overleg waarvoor?”).\n\nWat vandaag dringend is, wacht daar niet op.',
          ],
          why: [
            'Een ploeg aan het bord kan niet zelf een collega van een andere afdeling halen. Daar is iemand voor nodig die over beide gaat.',
            'Een besluit over mensen of geld draai je niet zomaar terug. Dan wil je meer zien dan één goede of slechte week.',
          ],
          simpler: [
            'Denk aan je eigen geld. In de winkel beslis je per dag wat je koopt. Of je huur te hoog is, zie je pas als je een paar maanden naast elkaar legt.',
            'Denk aan een sporter. Een slechte training is snel vergeten. Gaat het drie maanden achteruit, dan verandert de trainer het schema.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'row',
          title: 'Eén rij lezen',
          teach: [
            'Veel fabrieken zetten de maandcijfers op een bowlingkaart (bowling chart). Elk doel krijgt een rij, ook wel een regel genoemd. Voor elke maand staat er wat het plan was en wat het werkelijk werd. Haalt de maand het plan, dan is het vak groen, anders rood.\n\nOp je telefoon staat de rij hieronder gekanteld: de maanden staan onder elkaar. Het is gepland onderhoud: het plan is elke maand minstens 40 klussen klaar. Gedaan: januari 42, februari 41, maart 36, april 37.',
          ],
          why: ['Met plan naast werkelijk hoeft niemand te onthouden wat er was afgesproken. Het verschil staat er gewoon.'],
          simpler: ['Denk aan een scoreformulier bij bowlen. Elke beurt krijgt een vakje, en aan het eind van de rij zie je hoe het tot nu toe ging.'],
          pictures: [{ id: 'perf.rhythm.decidemonth.row', alt: 'Tabel met gepland onderhoud van januari tot en met april: plan en werkelijk, met het woord groen of rood.' }],
          ask: ['r2'],
        },
        {
          id: 'ytd',
          title: 'Maand en jaar tot nu toe',
          teach: [
            'Naast de maanden staat het jaar tot nu toe (year-to-date): wat er sinds januari in totaal gedaan is, tegenover wat er in totaal gepland was. Bij aantallen tel je gewoon op.\n\nIn de tabel: januari 42 van 40, februari 83 van 80, maart 119 van 120, april 156 van 160. De eerste twee zijn groen, de laatste twee rood.',
            'De maand en het jaar kunnen iets anders zeggen. Een groene maand kan in een rood jaar vallen, en andersom. Zeg daarom altijd allebei.',
          ],
          why: ['Een optelling vanaf januari laat zien hoeveel je nog in te halen hebt.', 'Alleen de laatste maand laat zien hoe het nu gaat. Alleen het jaar laat zien of je nog op schema ligt. Een besluit heeft beide nodig.'],
          simpler: ['Denk aan sparen voor een vakantie. Deze maand heb je netjes je bedrag opzij gezet, maar je loopt nog achter omdat je het in het voorjaar twee keer oversloeg.', null],
          pictures: [{ id: 'perf.rhythm.decidemonth.ytd', alt: 'Tabel met gepland onderhoud per maand en het jaar tot nu toe, 156 van 160 in april, rood gemarkeerd met een woord.' }],
          ask: ['r1'],
        },
        {
          id: 'example',
          title: 'Een voorbeeld',
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Bij een netbeheerder leest het hoofd onderhoud de rij in de maandreview hardop voor, in deze volgorde: wat we willen, de maand, het jaar tot nu toe, wat dat betekent.\n\n“Gepland onderhoud, minstens 40 klussen per maand. April: 37, rood. Vanaf januari: 156 van 160, rood. We lopen vier klussen achter.”\n\nOf maart en april iets bijzonders zijn, zegt hij niet: met vier maanden weet je dat nog niet. Hoe je dat aanpakt, staat in “Een maandreview die beslist”.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Deze maand is groen. En hoe staan we vanaf januari?”',
      recall: [
        {
          q: 'Een plantmanager zegt: “Ik zie de cijfers elke week al. Waarom nog een maandreview?” Wat antwoord je?',
          options: [
            '“In de maand staan de cijfers netter bij elkaar, dus je hoeft de weken niet te onthouden.”',
            '“In één week zie je de richting niet. Over maanden wel, en dan kun je mensen of geld verschuiven.”',
            '“Het hogere management verwacht een maandrapport, en daar heb je dit overleg voor nodig.”',
            '“Per maand kun je de gemiste dagen nog eens rustig op oorzaken nalopen.”',
          ],
          answer: '“In één week zie je de richting niet. Over maanden wel, en dan kun je mensen of geld verschuiven.”',
          why: 'De maandreview is er voor de trend over maanden en voor keuzes die een ploeg niet zelf kan maken. Netter opschrijven, een rapport of gemiste dagen nalopen is daar niet het doel van.',
        },
        {
          q: 'In de maandreview, het maandelijkse overleg over de cijfers, gaat het over opleveringen. In mei waren het er 23 bij een plan van 20 (groen). Van januari tot en met mei zijn het er 91, bij een plan van 100 (rood). Wat zeg je?',
          options: [
            '“Mei is groen, dus de achterstand van eerder dit jaar is ingelopen.”',
            '“Mei was goed, maar over het jaar staan we negen opleveringen achter.”',
            '“Het jaar staat rood, dus ook mei heeft het plan niet gehaald.”',
            '“Mei is goed en het jaar rood, dus die twee heffen elkaar op.”',
          ],
          answer: '“Mei was goed, maar over het jaar staan we negen opleveringen achter.”',
          why: '91 van 100 is nog negen te weinig. Een goede maand verandert dat niet in één keer, en de maand en het jaar streep je niet tegen elkaar weg.',
        },
        {
          kind: 'match',
          q: 'Een fabriek gebruikt in haar maandoverleg een tabel met maanden, de bowlingkaart. Koppel elk stukje daarvan aan wat het je vertelt.',
          pairs: [
            ['Een hele rij', 'Hoe het met één doel gaat, maand na maand'],
            ['Plan in juni', 'Wat we in die maand wilden halen'],
            ['Werkelijk in juni', 'Wat er in die maand echt uitkwam'],
            ['Rood in juni', 'Dat die maand het plan niet haalde'],
          ],
          why: 'Een rij hoort bij één doel. Plan en werkelijk staan per maand naast elkaar. Rood zegt alleen dat het plan niet gehaald is, niet waardoor.',
        },
        {
          kind: 'all',
          q: 'In de maandreview gaat het over het aantal onderhoudsklussen. Maart en april waren rood. In mei: 45 gedaan, plan 40. Van januari tot en met mei: 201 gedaan, 200 gepland. Wat klopt? Kies alle juiste antwoorden.',
          options: [
            'Ook maart en april zijn nu groen geworden',
            'Mei haalt het plan voor de maand',
            'Het jaar blijft nu tot en met december groen',
            'Over het jaar ligt de ploeg één klus voor',
            'De rode maanden hoeven niet meer op het overzicht te staan',
          ],
          answers: ['Mei haalt het plan voor de maand', 'Over het jaar ligt de ploeg één klus voor'],
          why: 'Een goede mei maakt maart en april niet achteraf groen en zegt niets over later. Wel is het jaar nu 201 tegenover 200.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'In de maandreview, het maandelijkse overleg over de cijfers, leest iemand voor: “Aanvragen afgehandeld, april, rood.” Welke vraag is de beste om het beeld compleet te krijgen?',
          options: [
            '“Welke medewerker deed in april de minste aanvragen?”',
            '“Hoeveel aanvragen waren het in april van vorig jaar?”',
            '“Hoeveel aanvragen verwachten we in mei binnen te krijgen?”',
            '“Wat was het plan, en hoe staan we sinds januari?”',
          ],
          answer: '“Wat was het plan, en hoe staan we sinds januari?”',
          close: '“Hoeveel aanvragen waren het in april van vorig jaar?”',
          why: 'Zonder plan en jaar tot nu toe weet je niet hoe ver het afwijkt. Vorig jaar kan later helpen, maar dat heb je nu niet als eerste nodig. Een naam zoeken helpt niet.',
        },
        {
          kind: 'all',
          q: 'Welke vragen horen bij de maandreview van een storingsdienst? Kies alle juiste antwoorden.',
          options: [
            'Welke monteur van de storingsdienst rijdt vanochtend naar Zuid?',
            'Duurt het oplossen van storingen al maanden langer dan gepland?',
            'Gaat er geld van opleiding naar gereedschap voor storingen?',
            'Bouwen we volgend jaar een tweede werkplaats in het noorden?',
            'Verschuiven we een planner van projecten naar storingen?',
          ],
          answers: [
            'Duurt het oplossen van storingen al maanden langer dan gepland?',
            'Gaat er geld van opleiding naar gereedschap voor storingen?',
            'Verschuiven we een planner van projecten naar storingen?',
          ],
          why: 'De trend over maanden en het schuiven van mensen of geld horen in de maand. Wie er vanochtend rijdt, regel je vandaag. Een tweede werkplaats is een grote nieuwe keuze, voor het kwartaal.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Je helpt bij een onderdelenfabriek. De plantmanager zegt: “Dat maandoverleg sla ik voortaan over. We hebben toch al een weekoverleg.”',
        ask: 'Wat zeg je?',
        model: 'Dat snap ik, je ziet de cijfers al elke week. Alleen kun je aan een week niet zien of iets al maanden terugloopt, en in het weekoverleg zit niemand die een monteur van een andere afdeling kan vrijmaken. Zullen we de maandreview kort houden: een rij per doel, met de maand en het jaar tot nu toe, en alleen de keuzes die jij moet maken?',
        rubric: ['Erkent dat de plantmanager de weekcijfers al ziet', 'Noemt de trend over maanden en keuzes over mensen of geld', 'Stelt een korte opzet voor in plaats van alleen nee te zeggen'],
        pushback: {
          lines: ['Alles wat ik moet weten, hoor ik in de week.', 'Nog een overleg kost mijn mensen weer een uur.'],
          model: 'Wat deze week speelt hoor je daar zeker. De vraag is of je in de week ook merkt dat iets al vier maanden een beetje slechter gaat. Probeer het twee keer met een uur en alleen de rijen die een keuze van jou vragen. Vraagt niets een keuze, dan zijn we eerder klaar.',
          rubric: ['Geeft toe wat het weekoverleg al goed doet', 'Legt uit wat een week niet laat zien', 'Stelt een kleine proef voor met een manier om te beoordelen'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een fabriek naast de week ook een maandreview nodig heeft, en hoe je een rij leest.',
      terms: [
        { term: 'Maandreview', def: 'Het maandelijkse overleg van de plantmanager over de trend van de cijfers en over mensen en geld.' },
        { term: 'Plantmanager', def: 'De leidinggevende van de hele fabriek, boven de afdelingshoofden.' },
      ],
    },
    {
      id: 'perf.rhythm.monthly',
      gist: 'Het maandoverleg gaat over trends en besluiten: het jaar tot nu toe toont waar je uit koers ligt, en je stuurt op uitzonderingen.',
      title: 'Een maandreview die beslist',
      pre: [
        {
          q: 'Bij bowlen heeft het scoreblad een rij per speler en een vakje per beurt. Een fabriek gebruikt in het maandoverleg een “bowlingkaart” die er net zo uitziet. Wat staat daarop?',
          hint: 'Bij bowlen vul je het formulier het hele spel lang in, beurt voor beurt. Wat zou een bedrijf op die manier willen bijhouden?',
          options: ['Per team de plek in de ranglijst van de maand', 'Per machine het grootste verlies van het jaar', 'Per doel en maand het plan en wat het werd', 'Per dag de productie van een ploeg'],
          answer: 'Per doel en maand het plan en wat het werd',
          why: 'Een rij per doel, een vakje per maand, met groen of rood erin. Zo zie je in één keer of een doel vaker wordt gemist, en dat zie je niet als je alleen naar deze maand kijkt. Een grafiek van dagen of verliezen laat het plan er niet naast zien.',
        },
      ],
      parts: [
        {
          id: 'chart',
          title: 'De bowlingkaart kort',
          teach: [
            'Het maandelijks prestatieoverleg, ook maandreview, is waar de plantmanager en zijn afdelingshoofden kijken naar de trage cijfers en de doorbraakdoelen, vaak in 60 tot 90 minuten. Het gaat over trends en over besluiten over mensen en geld, niet over de dag van gisteren.\n\nIn hoshin kanri is dit de maandelijkse check op elk doel (les “Hoshin kanri en catchball”).',
            'Het hulpmiddel is de bowlingkaart (bowling chart): één regel per doel of KPI, twaalf maandkolommen met plan en werkelijk, rood of groen.\n\nVoeg een kolom “jaar tot nu toe” (year-to-date) toe: het werkelijke cijfer tot nu toe dit jaar tegenover het plan tot nu toe. Eén groene maand kan een rood jaar verbergen. Is het een percentage en is elke maand ongeveer even groot, dan is dat het gemiddelde van de maanden.',
          ],
          why: ['Een maandoverleg met trage cijfers kijkt verder dan de dag, zodat besluiten over mensen en geld een plek hebben.', 'Plan naast werkelijk per maand laat in één blik zien welke doelen achterlopen, zonder dat iemand een verhaal hoeft te vertellen.'],
          simpler: [null, 'Denk aan een rapport op school met per periode een cijfer en aan het eind het gemiddelde tot nu toe. Eén goed cijfer maakt een zwak jaar nog niet goed.'],
          ask: ['r0'],
        },
        {
          id: 'exceptions',
          title: 'Alleen de uitzonderingen',
          teach: [
            'Sturen op uitzonderingen (management by exception) betekent: bespreek de rode regels, plus groene regels die te mooi lijken om waar te zijn. Sla de rest over.',
            'Waarom ook groen? Een cijfer dat ineens veel beter is, zonder dat iemand weet waarom, kan anders geteld zijn: een andere definitie, een nieuw systeem of gevallen die ontbreken. Kijk eerst naar de telling.',
          ],
          why: ['De tijd van een maandoverleg is schaars. Die gaat naar wat een besluit vraagt, niet naar wat gewoon loopt.', 'Een groene regel die niet klopt, verbergt een probleem waar niemand meer naar kijkt.'],
          simpler: ['Denk aan het dashboard van een auto. Je kijkt naar het lampje dat brandt, en niet de hele rit naar alle andere knoppen en meters.', 'Staat de brandstofmeter ineens vol zonder te tanken, dan klopt de meter niet. Zo’n goed nieuws kijk je eerst na.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'signal',
          title: 'Eerst: is er een signaal?',
          teach: [
            'Een ernstig voorval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Dat wacht niet op dit overleg.\n\nVraag bij elke andere rode regel:\n1. Is de actiegrens overschreden? Doe wat is afgesproken.\n2. Zo niet: is er een grafiek met grenzen en zo’n tien punten? Nee: “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt.\n3. Is er een signaal? Ja: controleer eerst de telling, zoek dan de oorzaak. Nee: “binnen de gewone schommeling”.\n\nNiveau niet goed genoeg, signaal of niet: verbeterproject.',
            'Een bowlingkaart heeft hooguit twaalf punten, en in het voorjaar maar een paar. Daarom brengt de eigenaar van een rode regel meer punten mee dan de kaart laat zien: een kortere periode per punt, of vorig jaar erbij.\n\nEen actiegrens is de afgesproken waarde waarbij iemand iets doet. Hoe je een signaal ziet, staat in Spreiding en besluiten (Signaal en ruis in het overleg). Losse gemiste dagen horen in de dagstart, niet hier.',
          ],
          why: [
            'Rood zegt dat het plan niet gehaald is, niet dat er iets veranderd is. Zonder die vraag gaat het overleg oorzaken verzinnen voor gewone ruis.',
            'Met een paar maandpunten kun je nog niets zien, dus je hebt er meer nodig.',
          ],
          simpler: [
            'Denk aan de weegschaal. Vandaag een kilo meer zegt weinig. Pas als je een reeks ziet, weet je of er iets verschuift.',
            null,
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'counter',
          title: 'De tegenmaatregel op één pagina',
          teach: [
            'Voor een rode regel die actie vraagt brengt de eigenaar een tegenmaatregel (countermeasure) op één pagina: het gat, de oorzaak voor zover bekend, de actie, de eigenaar, de datum en het verwachte resultaat. Sommige fabrieken gebruiken een A3, één vel A3-papier.\n\nAndere rode regels krijgen een korte notitie.',
            'Wat misgaat: “nauwlettend volgen” als actie, groen prijzen en rood bestraffen, waardoor regels groen worden door ze anders te definiëren.',
          ],
          why: ['Op één pagina ziet iedereen wat er gebeurt en wie het doet.', 'Een pagina met actie, eigenaar en datum kun je volgende maand als eerste nakijken. Een belofte om op te letten kun je niet nakijken.'],
          simpler: ['Denk aan een lekkende kraan. “Ik hou het in de gaten” lost niets op. “Jan vervangt zaterdag het rubbertje” kun je zondag controleren.', null],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een extrusiebedrijf, plan voor de uitval elke maand 3,0%, ongeveer hetzelfde volume per maand. Werkelijk: januari 3,4% rood, februari 3,1% rood, maart 3,6% rood, april 2,9% groen. Jaar tot nu toe: 3,25% rood.\n\nHet hoofd productie zegt: “April is groen, we liggen weer op koers. Uitval nauwlettend volgen.”\n\nIn het overleg: het jaar is rood en volgen is geen actie. Met vier maanden is het nog te vroeg om over een signaal te spreken: de planner maakt voor 1 juni een grafiek van de weken. Het niveau is niet goed genoeg, dus er komt een verbeterproject: Ruud, procesengineer, start het voor 1 juni.',
          },
          pictures: [{ id: 'perf.rhythm.monthly.scrap', alt: 'Tabel met uitval per maand, plan en werkelijk, januari tot en met maart rood, april groen en het jaar tot nu toe rood.' }],
          ask: ['r3', 'c2'],
        },
        {
          id: 'before',
          title: 'Twee dagen vooraf',
          teach: [
            'Stuur alles twee dagen vooraf, zodat het overleg is om te besluiten, niet om te lezen. De eigenaars moeten hun regels en pagina’s dus eerder klaar hebben. Het overleg zelf opent met wat er de vorige keer is afgesproken. Zestig slides voorlezen hoort er niet bij.',
            'Een rode regel hoort al bekend te zijn uit de tier-overleggen, de korte dagelijkse overleggen per niveau; is dit de eerste plek waar het probleem opduikt, dan werkt het escaleren niet. Zie Landen (Getrapt overleg en escaleren). Vraag elk afdelingshoofd wat de teams eraan deden, en gebruik dezelfde definities als op de vloer (les “Een cijfer zonder definitie is een mening”).\n\nEen scherpe vraag: “Welk besluit moeten we vandaag nemen dat we niet in een dagelijks overleg konden nemen?”',
          ],
          why: ['Wie de pagina al gelezen heeft, hoeft niet te luisteren naar wat erop staat. Dan is er tijd om te kiezen.', 'Zo verrast de maand niemand en hoort hij alleen wat nog een besluit vraagt.'],
          simpler: ['Denk aan een familie die een vakantie kiest. Stuur je de opties eerst rond, dan gaat het gesprek over welke je kiest, niet over wat er allemaal in de folder staat.', null],
          ask: ['r2', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zijn deze maand groen, dus door naar het volgende punt.”',
      recall: [
        {
          q: 'Een fabriek wil hooguit 3,0% van de stukken weggooien. In januari was het 3,4%, in februari 3,1%, in maart 3,6% en in april 2,9%. Iedere maand maakte ze evenveel stuks. Hoeveel procent is het over deze vier maanden samen?',
          hint: 'Bij gelijke volumes per maand neem je gewoon het gemiddelde van de maandwaarden.',
          number: 3.25,
          tolerance: 0.01,
          unit: '%',
          why: '3,4 + 3,1 + 3,6 + 2,9 = 13,0, en 13,0 ÷ 4 = 3,25%. April was dus goed, maar over het hele jaar tot nu toe zit de fabriek nog boven de 3,0%. Dat heet year-to-date. Je mag het gewone gemiddelde nemen omdat er iedere maand evenveel is gemaakt.',
        },
        {
          q: 'In een maandoverleg staan twintig regels op het bord en je hebt drie kwartier. Wat betekent sturen op uitzonderingen dan?',
          hint: 'Reken uit wat elke regel krijgt als je ze alle twintig even lang bespreekt. Is dat genoeg om iets te besluiten?',
          options: ['Iedere regel kort bespreken zodat er niks gemist wordt', 'De rode regels bespreken, en groene die te mooi lijken', 'De regels bespreken die de plantmanager kiest', 'Uitzonderingen één keer per kwartaal behandelen in plaats van maandelijks'],
          answer: 'De rode regels bespreken, en groene die te mooi lijken',
          why: 'Zo gaat je tijd naar de regels waar je iets aan kunt doen. Kijk ook naar groen dat te mooi lijkt, want misschien telt iemand anders of meldt hij iets niet. Bespreek je alle twintig regels, dan heb je er ruim twee minuten voor en los je niets op.',
        },
        {
          q: 'In het maandoverleg komt een probleem boven dat de hele maand in geen enkel dag- of weekoverleg is genoemd. Wat zegt dat?',
          options: ['Het maandoverleg doet zijn werk door problemen te vinden', 'Het probleem was te klein voor de dagelijkse overleggen', 'Het doorgeven van problemen naar boven werkt niet', 'De plantmanager moet dit cijfer voortaan iedere week bekijken'],
          answer: 'Het doorgeven van problemen naar boven werkt niet',
          why: 'Een ploeg die iets niet zelf kan oplossen, hoort dat dezelfde dag nog door te geven aan wie dat wel kan. Dat doorgeven heet escaleren. Hoor je het pas na een maand, dan heeft iemand het gezien en niet gemeld, of gemeld en niets teruggehoord. Zoek uit waar het bleef liggen.',
        },
        {
          q: 'In het maandoverleg staat lijn 2 op rood, omdat er te veel stukken worden weggegooid. Het team bedenkt wat het daaraan gaat doen. Welke afspraak helpt echt?',
          hint: 'Denk aan wat je een paar weken later kunt nakijken.',
          options: ['“Ana past voor 15 mei de schoonmaakregels voor de mal van lijn 2 aan”', '“We volgen de uitval op lijn 2 de komende weken extra nauwlettend”', '“We maken de operators in de diensten meer bewust van de uitval”', '“We bespreken de uitval volgende maand opnieuw met het hele team”'],
          answer: '“Ana past voor 15 mei de schoonmaakregels voor de mal van lijn 2 aan”',
          why: 'Je weet wat er verandert, wie het doet en wanneer het klaar is, dus je kunt nagaan of er daarna minder wordt weggegooid. Volgen, opnieuw bespreken en bewust maken klinken actief, maar aan de lijn verandert er niets door.',
        },
        {
          q: 'Levering op tijd was in april voor het eerst dit jaar rood. De eigenaar van dit cijfer heeft vier maandcijfers. Hij wil in de maandreview kunnen zeggen of april iets bijzonders is, en vraagt wat hij nog meeneemt. Wat zeg je?',
          options: [
            '“De oorzaak van april, met een actie en een datum erbij.”',
            '“Het cijfer van april vorig jaar, om het mee te vergelijken.”',
            '“Niets, want met vier maanden is er toch niets te zeggen.”',
            '“De weekcijfers van het afgelopen half jaar, op volgorde.”',
          ],
          answer: '“De weekcijfers van het afgelopen half jaar, op volgorde.”',
          why: 'Aan vier maandpunten zie je niet of er iets veranderd is, aan een half jaar weken wel. April vorig jaar is ook maar één punt. En een oorzaak zoek je pas als je ziet dat er echt iets veranderd is.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Op een overzicht met maandcijfers staan de klachten ineens ver in het groen: van ongeveer 20 per maand naar 2, en niemand weet waardoor. Wat is het beste om te doen?',
          options: [
            'Het team complimenteren en zijn werkwijze naar andere teams brengen',
            'Eerst nagaan of klachten nog op dezelfde manier en volledig geteld worden',
            'Dit cijfer overslaan, want aan groen besteed je geen overlegtijd',
            'Het doel direct verlagen naar 2 klachten per maand, nu dat kan',
          ],
          answer: 'Eerst nagaan of klachten nog op dezelfde manier en volledig geteld worden',
          close: 'Het team complimenteren en zijn werkwijze naar andere teams brengen',
          why: 'Zo’n sprong zonder verklaring kan een telfout zijn. Complimenten en overnemen kunnen later, als blijkt dat de daling echt is. Overslaan of het doel verlagen bouwt op een getal dat je nog niet vertrouwt.',
        },
        {
          q: 'De doorlooptijd (hoe lang een klus van begin tot eind duurt) haalt al het hele jaar het plan niet. De weekgrafiek met grenzen toont geen signaal van verandering. De eigenaar zegt: “Geen signaal, dus noteren en door.” Wat antwoord je?',
          options: [
            '“Dan zoeken we nu uit waarom juist de laatste maand rood was.”',
            '“Akkoord, zonder signaal hoeft er met dit cijfer niets te gebeuren.”',
            '“Klopt voor deze maand. Wie trekt een project om het niveau te verbeteren?”',
            '“Laat de grenzen opnieuw berekenen, dan komt het signaal er wel uit.”',
          ],
          answer: '“Klopt voor deze maand. Wie trekt een project om het niveau te verbeteren?”',
          why: 'Zonder signaal zoek je geen oorzaak voor één maand. Maar een heel jaar rood is als niveau niet goed genoeg, en dat vraagt een verbeterproject met een eigenaar. Nieuwe grenzen lossen niets op.',
        },
        {
          kind: 'all',
          q: 'Bij een cijfer dat in de maandreview rood staat, ligt een korte pagina: “Uitval 3,4% tegen plan 3,0%. Oorzaak onbekend. Actie: matrijzen nakijken. Klaar: zo snel mogelijk.” Wat ontbreekt er? Kies alle juiste antwoorden.',
          options: ['Het verschil met het plan in cijfers', 'Een eigenaar die de actie doet', 'Een grafiek van de dagen in de maand', 'Een echte datum voor de actie', 'Het resultaat dat je ervan verwacht'],
          answers: ['Een eigenaar die de actie doet', 'Een echte datum voor de actie', 'Het resultaat dat je ervan verwacht'],
          why: 'Het gat staat er al: 3,4% tegen 3,0%. “Zo snel mogelijk” is geen datum, en niemand staat genoemd. Een dagelijkse grafiek is niet nodig op deze pagina.',
        },
        {
          kind: 'order',
          q: 'Voor de maandreview, het maandelijkse overleg over de cijfers, leveren mensen hun stukken aan. Zet de stappen in de goede volgorde.',
          items: ['Wie over een cijfer gaat, vult het in met een korte toelichting', 'Die toelichtingen gaan twee dagen voor het overleg rond', 'Iedereen leest wat is rondgestuurd', 'Daarna valt in het overleg het besluit', 'Een maand later kijk je eerst of dat besluit is uitgevoerd'],
          why: 'Eerst vullen, dan sturen en lezen, pas daarna besluiten. Een afspraak die je niet als eerste terugziet, verdwijnt.',
        },
      ],
      situation: {
        scene: 'Je helpt de plantmanager van een zuivelfabriek zijn maandoverleg voor te bereiden. Vorige maand duurde het drie uur: 58 slides, elke KPI voorgelezen door de eigenaar, en de twee besluiten die hij nodig had, werden uitgesteld wegens tijdgebrek.',
        ask: 'Wat stel je voor volgende maand voor?',
        model: 'Ik zou één bowlingkaart voorstellen met de ongeveer twaalf doelen en KPI’s en een kolom “jaar tot nu toe”. Bij elke rode regel een actie of een korte notitie, en alleen waar actie nodig is een pagina. Twee dagen vooraf versturen. De agenda: acties van vorige maand, de rode regels en de verdachte groene, de twee besluiten, nieuwe acties; negentig minuten. De volledige slideset blijft beschikbaar als voorleesstuk voor wie details wil.',
        rubric: [
          'Vervangt de slideset door één overzicht met per rode regel een actie of notitie',
          'Gebruikt een voorleesstuk en een vaste agenda waarin de besluiten staan',
          'Houdt de details beschikbaar zonder ze te bespreken',
        ],
        pushback: {
          lines: [
            'Het concern wil al die cijfers zien. Ik kan niet zomaar slides schrappen.',
            'Als we alleen rood bespreken, denken mensen dat groen er niet toe doet.',
          ],
          model: 'Het concern krijgt nog steeds elk cijfer: de slideset gaat mee als voorleesstuk. Het overleg is voor wat jouw besluit nodig heeft. Groen doet ertoe, en daarom hoeft niemand het tien minuten te verdedigen; groen dat te mooi lijkt, checken we wel. Zullen we het volgende maand proberen en de tijd en de genomen besluiten vergelijken?',
          rubric: [
            'Erkent wat het concern wil zien en de waarde van groen',
            'Herhaalt het doel van het overleg: besluiten over rood',
            'Stelt een proef van een maand voor met een manier om te vergelijken',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe een bowlingkaart en sturen op uitzonderingen een maandoverleg kort en nuttig houden.',
      terms: [
        { term: 'Maandelijks prestatieoverleg', def: 'Het maandelijkse overleg van de plantmanager over trage cijfers en doorbraakdoelen: trends, besluiten, middelen.' },
        { term: 'Actiegrens', def: 'De afgesproken waarde waarbij iemand iets doet, los van het doel.' }, { term: 'Bowlingkaart', def: 'Een tabel met één regel per doel en twaalf maandkolommen met plan en werkelijk, rood of groen gekleurd.' },
        { term: 'Jaar tot nu toe', def: 'Het totaal of gemiddelde vanaf het begin van het jaar tot nu, vergeleken met het plan over dezelfde periode.' },
        { term: 'Sturen op uitzonderingen', def: 'Overlegtijd alleen besteden aan wat uit koers ligt, plus resultaten die te mooi lijken.' },
        { term: 'Tegenmaatregel', def: 'Een antwoord op één pagina op een rode regel die actie vraagt: gat, oorzaak, actie, eigenaar, datum en verwacht resultaat.' },
      ],
    },
    {
      id: 'perf.rhythm.adjust',
      gist: 'Lijkt een jaardoel onhaalbaar, kies dan openlijk: anders werken, mensen of geld verschuiven, minder verwachten of het doel veranderen.',
      title: 'Bijsturen halverwege het jaar',
      pre: [
        {
          q: 'Het is juni en een jaardoel lijkt niet meer haalbaar. Welke reactie doet op den duur de meeste schade?',
          options: [
            'Hardop zeggen dat de verwachting nu lager uitvalt dan het doel',
            'Een tweede maatregel proberen naast de eerste die niet genoeg doet',
            'Vragen of er mensen van ander werk tijdelijk bij kunnen komen',
            'Het doel stilletjes bijstellen, zodat het overzicht weer groen kleurt',
          ],
          answer: 'Het doel stilletjes bijstellen, zodat het overzicht weer groen kleurt',
          why: 'Wie later ontdekt dat het doel ongemerkt is verschoven, gelooft de volgende cijfers ook niet meer. De andere drie zijn zichtbare keuzes waar je over kunt praten.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Vier wegen',
          teach: [
            'Juni. Een netbeheerder wil dit jaar 1200 nieuwe aansluitingen opleveren. Er zijn er 460. In dit tempo halen ze het niet.\n\nDan zijn er vier wegen: anders werken (een andere tegenmaatregel), mensen of geld verschuiven, openlijk zeggen dat je minder verwacht, of het doel veranderen.',
            'Die vier kunnen samen: anders werken, een ploeg erbij en toch zeggen dat je minder verwacht. Niets doen en hopen op het najaar is geen vijfde weg: dan valt het besluit pas in december, als er niets meer te kiezen is.',
          ],
          why: ['Met vier benoemde wegen kiest iemand bewust, in plaats van te hopen.', 'In juni kun je nog iets veranderen. Hoe later je kiest, hoe minder maanden een maatregel nog heeft om iets te doen.'],
          simpler: ['Denk aan een lange autorit waarbij je te laat dreigt te komen. Je kunt een andere route nemen, een collega vragen die dichterbij is, bellen dat je later bent, of de afspraak verzetten. Niets zeggen en doorrijden is het slechtst.', null],
          ask: ['r0'],
        },
        {
          id: 'numbers',
          title: 'Willen, verwachten, geven',
          teach: [
            'Houd drie getallen uit elkaar.\nWat we willen is het jaardoel: 1200.\nWat we verwachten is waar we eerlijk geschat uitkomen: in dit tempo 940.\nWat we erin geven, de inzet, is mensen en geld: nu vier ploegen.\n\nGeef je er meer in, dan schat je opnieuw. Het doel verandert daar niet van.\n\nSommige managementboeken raden aan ze nooit door elkaar te halen. Dat is een idee uit de praktijk, geen uitkomst van onderzoek. Een doel stel je op in de les “Doelen waar mensen in geloven”.',
            'De grafiek telt op vanaf januari. De doorgetrokken lijn is werkelijk, tot en met juni. De streepjeslijn is de verwachting: in dit tempo kom je op 940. De liggende lijn is het jaardoel, 1200. Tot nu toe kwamen er ongeveer 80 per maand bij. Voor het doel zijn er vanaf juli ruim 120 per maand nodig.',
          ],
          why: ['Zet je het doel als verwachting neer, dan ziet niemand meer dat er een gat is. Zet je de verwachting als doel neer, dan is de ambitie weg.', 'Met de verwachting als streepjeslijn naast het doel zie je het gat in één blik.'],
          simpler: ['Denk aan een marathon. Je wilt onder de vier uur, je verwacht na de helft vier uur tien, en je geeft wat je nog in je benen hebt. Drie verschillende dingen.', null],
          pictures: [{ id: 'perf.rhythm.adjust.year', alt: 'Lijngrafiek van januari tot december: werkelijk tot en met juni, de verwachting tot 940 en het jaardoel op 1200.' }],
          ask: ['r1', 'c1'],
        },
        {
          id: 'change',
          title: 'Wanneer het doel wél mag',
          teach: [
            'Een doel mag veranderen als iets waar het op rustte niet meer klopt: een nieuwe regel van de gemeente, een grote klant die vertrekt, een leverancier die omvalt. Niet omdat het zwaar is.\n\nSpreek af dat alleen wie het doel stelde, of wie er nu over gaat, het wijzigt. Dat is een werkwijze uit de praktijk. Het gebeurt openlijk: het oude getal blijft zichtbaar, met het nieuwe ernaast, de reden en de datum. Stil bijstellen is de dure weg.',
            'Jij verandert nooit zelf een doel. Je zegt wat je ziet, eerst tegen je projectleider, en samen leg je het voor.\n\nWaarom stil herplannen fout gaat in projecten, staat in Uitvoeren (Herplannen en reserves).',
          ],
          why: ['Mensen die een verschuiving zelf ontdekken, gaan elk cijfer wantrouwen. Een openlijke wijziging kun je uitleggen en later nakijken.', 'Het doel hoort bij wie het stelde, dus die moet weten wat je ziet.'],
          simpler: ['Denk aan een afspraak om het huis voor de zomer te verven. Mag de buitenkant ineens niet meer geverfd worden van de gemeente, dan praat je erover. Laat je het stilletjes zitten, dan voelt de ander zich voor de gek gehouden.', null],
          ask: ['r2', 'c0'],
        },
        {
          id: 'shift',
          title: 'Mensen of geld verschuiven',
          teach: [
            'Een verschuiving haalt ergens iets weg. Neem bij elk voorstel drie dingen mee: wat het naar schatting oplevert, wat daardoor blijft liggen en tot wanneer, en wie over die mensen of dat geld gaat.\n\nIn het voorbeeld: een extra ploeg van onderhoud vanaf augustus geeft ongeveer 100 aansluitingen erbij, dus 1040 in plaats van 940. Onderhoud dat die ploeg zou doen, schuift op. Het doel van 1200 blijft buiten bereik.\n\nVeiligheidskeuringen gaan gewoon door. Vraag het hoofd onderhoud welke dat zijn.',
          ],
          why: ['Wie alleen de opbrengst noemt, laat de ander later schrikken van wat niet meer gebeurt.'],
          simpler: ['Denk aan een vriend die je komt helpen verhuizen. Fijn voor jou, maar hij maakt die dag zijn eigen klus niet af. Dat spreek je vooraf af.'],
          ask: ['r3'],
        },
        {
          id: 'practise',
          title: 'Oefenen: juni',
          teach: [
            'Breng het samen met je projectleider, en zo dat de ander kan kiezen. Open je met de vraag of het doel omlaag mag, dan krijg je een nee voordat de feiten op tafel liggen.\n\nHoeveel er ontbreekt, weet je pas als je meetelt wat jullie zelf nog kunnen doen. En dat zegt pas iets als duidelijk is waar het nu heen gaat.',
          ],
          why: ['Zo kiest de ander met alle feiten op tafel, en lijkt het niet of jij het doel al hebt opgegeven.'],
          simpler: ['Denk aan de monteur die zegt: dit is er kapot, dit kunnen we doen, dit blijft dan over, wat wil jij? Hij beslist niet voor jou.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een onderdelenfabriek wil dit jaar 24 nieuwe onderdelen vrijgeven. Tot en met juni zijn het er 9. In dit tempo worden het er 18. Een extra engineer vanaf juli levert er naar schatting 3 bij.',
            ask: 'Wat leg je voor de juni-review op tafel, met je projectleider?',
            reveal: 'Willen 24, verwachten 18, geven: eventueel een engineer extra, dan ongeveer 21. Ook zeggen welk werk die engineer laat liggen.\n\nMet 21 ontbreken er nog 3. Dat zeg je openlijk. Of het doel van 24 verandert, kiest wie het stelde, en alleen als de reden erachter niet meer klopt. Anders blijft het staan en staat 21 als verwachting ernaast.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zetten het doel niet lager. We zeggen eerlijk wat we verwachten.”',
      recall: [
        {
          kind: 'match',
          q: 'Een magazijn loopt achter op zijn jaardoel. Koppel elke zin aan wat de spreker daarmee doet.',
          pairs: [
            ['“We leggen de best verkochte artikelen voortaan vooraan.”', 'Het werk anders aanpakken'],
            ['“Twee mensen van inkoop helpen tot oktober mee.”', 'Mensen of geld verschuiven'],
            ['“Reken op 430, niet op de 500 die we willen.”', 'Openlijk minder verwachten'],
            ['“De directie heeft van 500 nu 430 gemaakt.”', 'Het doel veranderen'],
          ],
          why: 'Anders werken en verschuiven veranderen wat je doet. Minder verwachten laat het doel staan; een nieuw doel vervangt het, en dat beslist wie het stelde.',
        },
        {
          q: 'De regiomanager zegt: “Zet de verwachting ook maar op 1200, dan blijft het doel overeind.” De verwachting is 940. Wat antwoord je?',
          options: [
            '“Dan weet niemand meer wat we echt halen. Laat beide getallen staan.”',
            '“Goed, een verwachting onder het doel haalt de druk er maar af.”',
            '“Goed, dan zet ik in de toelichting dat 1200 krap gaat worden.”',
            '“Dan zetten we liever het doel op 940, zodat beide kloppen.”',
          ],
          answer: '“Dan weet niemand meer wat we echt halen. Laat beide getallen staan.”',
          why: 'Het doel zegt wat je wilt, de verwachting wat je denkt te halen. Maak je ze gelijk, door welk getal ook te veranderen, dan verdwijnt het gat uit beeld.',
        },
        {
          kind: 'best',
          q: 'Een netbeheerder heeft een doel voor hoeveel huizen hij dit jaar op het stroomnet zet. In juli kijkt hij of dat doel nog klopt. In welk geval is wijzigen van het doel het beste te verdedigen?',
          options: [
            'Het eerste halfjaar liep veel slechter dan iedereen had gedacht',
            'Het verdeelstation voor 400 aansluitingen is pas een jaar later klaar',
            'De ploegen vinden het doel ontmoedigend en haken vaker af',
            'Een andere regio koos een lager doel en doet het daar goed mee',
          ],
          answer: 'Het verdeelstation voor 400 aansluitingen is pas een jaar later klaar',
          close: 'Het eerste halfjaar liep veel slechter dan iedereen had gedacht',
          why: 'Het doel rekende op dat station, en het komt er dit jaar niet. Een tegenvallend halfjaar vraagt eerst om anders werken, verschuiven of openlijk minder verwachten.',
        },
        {
          kind: 'all',
          q: 'Een netbeheerder loopt achter met nieuwe aansluitingen. Je stelt voor dat een onderhoudsploeg tijdelijk helpt aansluiten. Wat zet je in je voorstel? Kies alle juiste antwoorden.',
          options: [
            'De zekerheid dat het jaardoel hiermee gehaald wordt',
            'Welk onderhoud daardoor blijft liggen, en tot wanneer',
            'De uitslag van vorig jaar voor een andere regio',
            'Hoeveel aansluitingen het naar schatting extra oplevert',
            'Wie over die ploeg gaat en ermee moet instemmen',
          ],
          answers: ['Welk onderhoud daardoor blijft liggen, en tot wanneer', 'Hoeveel aansluitingen het naar schatting extra oplevert', 'Wie over die ploeg gaat en ermee moet instemmen'],
          why: 'De ander moet weten wat het oplevert, wat het kost en wie ja moet zeggen. Zekerheid kun je niet beloven, en een andere regio zegt hier weinig.',
        },
        {
          kind: 'order',
          q: 'Je bespreekt in juni een jaardoel van 120 opleveringen met degene die het stelde. Zet de zinnen van dat gesprek in de goede volgorde.',
          items: ['“Tot en met juni zijn het er 40, in dit tempo komen we op 80.”', '“Een extra medewerker en een andere werkwijze brengen ons op ongeveer 95.”', '“Dan ontbreken er nog 25 om aan 120 te komen.”', '“Jij stelde de 120: blijft die staan, met 95 als verwachting?”'],
          why: 'Eerst waar je staat en heen gaat, dan wat bijsturen oplevert, dan wat overblijft, en tot slot de keuze bij wie het doel stelde.',
        },
      ],
      practice: [
        {
          q: 'Je maakt bij een klant elke maand een pagina met de cijfers. Daarop staat ineens een jaardoel van 1000 in plaats van 1200, zonder toelichting. Wat doe je?',
          options: [
            'Het nieuwe getal overnemen, want de pagina is van de klant',
            'Zelf het oude doel terugzetten voor iemand anders het ziet',
            'Wachten tot de kwartaalreview en het daar in de zaal noemen',
            'Met je projectleider navragen wie dit koos, en beide getallen tonen',
          ],
          answer: 'Met je projectleider navragen wie dit koos, en beide getallen tonen',
          why: 'Een doel dat stil verschuift, maakt de cijfers ongeloofwaardig. Overnemen of zelf terugzetten houdt dat in stand, en het pas in de kwartaalreview noemen, met iedereen erbij, maakt er een verwijt van.',
        },
        {
          kind: 'match',
          q: 'Koppel elke zin uit een maandreview aan het soort getal.',
          pairs: [
            ['“Dit jaar 500 opleveringen.”', 'Wat we willen'],
            ['“In dit tempo komen we op 430.”', 'Wat we verwachten'],
            ['“Drie ploegen en het afgesproken budget.”', 'Wat we erin geven'],
          ],
          why: 'Het doel is de wens, de verwachting is de eerlijke schatting en de ploegen en het budget zijn wat je ertegenover zet.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Het is juni. De regiomanager van een netbeheerder zegt: “Zet in het rapport gewoon 1000 als jaardoel. De directie kijkt toch niet terug.” Je werkt er samen met je projectleider.',
        ask: 'Wat antwoord je?',
        model: 'Dat doe ik niet ongemerkt. Als iemand het later ziet, gelooft niemand de andere cijfers meer. Ik zou 1200 laten staan en 940 als verwachting ernaast zetten, met wat een extra ploeg oplevert. Wil je het doel echt aanpassen, dan leg ik dat graag samen met mijn projectleider aan de directie voor, met de reden erbij.',
        rubric: ['Weigert het doel stil te veranderen en zegt waarom', 'Biedt verwachting naast doel als eerlijke weergave', 'Verwijst de wijziging naar wie het doel stelde, met de projectleider erbij'],
        pushback: {
          lines: ['Als ik 940 laat zien, krijg ik de directie op mijn dak.', 'Jij bent ingehuurd om me te helpen, niet om het moeilijker te maken.'],
          model: 'Ik snap dat 940 een lastig gesprek wordt. Daar kan ik juist bij helpen: we brengen het met wat we eraan doen en wat we nodig hebben, dan kom je niet met alleen een tegenvaller. Komt het pas in december boven, dan is het gesprek veel zwaarder.',
          rubric: ['Erkent dat het gesprek met de directie lastig is', 'Biedt concrete hulp bij het brengen van de boodschap', 'Houdt vast aan het zichtbaar houden van doel en verwachting'],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vier wegen er zijn als een jaardoel in juni onhaalbaar lijkt.',
      terms: [
        { term: 'Jaardoel', def: 'Wat je dit jaar wilt bereiken, vastgesteld door wie erover gaat.' },
        { term: 'Verwachting', def: 'De eerlijke schatting van waar je uitkomt, los van wat je wilt.' },
        { term: 'Inzet', def: 'De mensen en het geld die je voor een doel beschikbaar stelt.' },
      ],
    },
    {
      id: 'perf.rhythm.quarter',
      gist: 'Een kwartaalreview kijkt terug op de besluiten: wat verwachtten we, wat kwam eruit, zouden we het weer doen, kloppen de doelen, wat stopt?',
      title: 'De kwartaalreview',
      pre: [
        {
          q: 'De plantmanager bekijkt de cijfers al elke maand in een maandreview, en dat gaat goed. Wat voegt een kwartaalreview daar vooral aan toe?',
          options: [
            'Eerdere besluiten nalopen en kiezen wat doorgaat en wat stopt',
            'De drie maanden optellen, zodat het management minder pagina’s hoeft te lezen',
            'De rode cijfers van het kwartaal nog eens laten verklaren door de eigenaar',
            'De doelen voor volgend jaar alvast per afdeling vaststellen en verdelen',
          ],
          answer: 'Eerdere besluiten nalopen en kiezen wat doorgaat en wat stopt',
          why: 'Cijfers volg je al per maand. Drie maanden later kun je zien of een besluit deed wat je ervan verwachtte, en daaruit leren.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'Een andere vraag',
          teach: [
            'De maandreview vraagt: waar gaat het cijfer heen? De kwartaalreview vraagt: wat hebben we besloten, deed het wat we verwachtten, en wat doen we nu? Ook grote nieuwe keuzes vallen in dit overleg (les “Welk overleg waarvoor?”); deze les gaat over het terugkijken.\n\nHet management zit voor en oordeelt over zijn eigen besluiten. Jij bereidt de lijst voor, met je projectleider die meekijkt. Deze werkwijze komt uit de praktijk. Dat zij de resultaten verbetert, is niet aangetoond.',
          ],
          why: ['Wie alleen naar cijfers kijkt, leert niet of zijn eigen keuzes werkten. Dan neem je dezelfde soort keuze weer op dezelfde manier.'],
          simpler: ['Denk aan koken voor gasten. Na afloop vraag je niet alleen of het lekker was, maar of je de volgende keer weer dit recept en deze winkel zou kiezen.'],
          ask: ['r0'],
        },
        {
          id: 'list',
          title: 'Vijf vakjes per besluit',
          teach: [
            'Maak een lijst van de besluiten van vorig kwartaal. Elk besluit is een regel op de lijst, met vijf vakjes: Besluit, Wanneer en wie, Toen bekend, Verwacht en Tot nu toe. Zet bij Verwacht de verwachte uitkomst en wanneer die te zien zou zijn.\n\nHaal het uit de besluitenlijst van het team, waarin elk besluit meteen is genoteerd, en uit de notulen. Niet uit je geheugen. Zie Uitvoeren (Besluiten voor elkaar krijgen).',
            'De tabel geeft een voorbeeld, met de vakjes onder elkaar.\nExtra controle op lijn 3.\n14 april, kwaliteitschef.\nToen bekend: zes klachten in maart.\nVerwacht: hoogstens drie in juni.\nTot nu toe: zes in juni.\n\nStond er geen verwachting opgeschreven? Zeg dat eerlijk en verzin er achteraf geen. Schrijf voor het volgende besluit wel op wat je verwacht.',
          ],
          why: [
            'Met dezelfde vakjes per besluit kun je ze later eerlijk naast elkaar leggen.',
            'Wie het achteraf uit zijn hoofd opschrijft, maakt zijn verwachting vanzelf netter dan die was.',
          ],
          simpler: [
            'Denk aan een weddenschap met een vriend. Schrijf je vooraf op wat je voorspelt, dan kan niemand later zeggen dat hij het altijd al wist.',
            null,
          ],
          pictures: [{ id: 'perf.rhythm.quarter.row', alt: 'Tabel met de vijf vakjes van één besluit: extra controle op lijn 3, 14 april, zes klachten in maart, hoogstens drie verwacht, zes in juni.' }],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. In de notulen van 8 april staat: “De onderhoudschef zet vanaf mei een extra monteur in de nachtdienst. ’s Nachts wachten machines nu gemiddeld 50 minuten op hulp. Eind juni moet dat onder de 30 zijn.” Op 30 juni is het 35 minuten.',
            ask: 'Maak hier één besluit voor de lijst van, vakje voor vakje. Schrijf het op of zeg het hardop.',
            reveal: 'Besluit: extra monteur in de nachtdienst.\nWanneer en wie: 8 april, onderhoudschef.\nToen bekend: ’s nachts 50 minuten wachten op hulp.\nVerwacht: onder de 30 minuten, eind juni.\nTot nu toe: 35 minuten op 30 juni.\n\nHeb je “bijna gelukt” of “mislukt” opgeschreven? Haal dat weg. Het oordeel is aan het management.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'again',
          title: 'Zouden we het weer doen?',
          teach: [
            'Per besluit vraagt het management: zouden we dit weer zo besluiten, met wat we toen wisten? De antwoorden: ja, nee, ja maar anders, of nog niet te zeggen, met een datum.\n\nEen goed besluit kan slecht aflopen. Meer daarover in Spreiding en besluiten (Beslissen onder druk).',
            'Neem de controle op lijn 3. Er kwamen evenveel klachten als voorheen. Toch begin je bij april: wat wisten we toen? Daarna pas: wat verwachten we van nog drie maanden?\n\nJij en je projectleider zeggen niet of het besluit goed was. Het management kiest: doorgaan met een datum, anders doen of stoppen.',
          ],
          why: [
            'Oordeel je alleen op de afloop, dan durft niemand meer iets te besluiten dat fout kan gaan.',
            'Zo blijft het een oordeel van wie het besluit nam, en geen rapportcijfer van buiten.',
          ],
          simpler: [
            'Denk aan een paraplu meenemen omdat er regen werd voorspeld. Bleef het daarna de hele dag droog, dan was meenemen nog steeds slim.',
            null,
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'goals',
          title: 'Kloppen de doelen nog?',
          teach: [
            'Loop daarna de doelen langs. Vraag per doel: klopt de reden nog waarom we dit wilden? Een doel dat op iets rustte dat is veranderd, bespreek je openlijk, zoals in “Bijsturen halverwege het jaar”.\n\nKijk je terug op een heel project, dan is dat een andere oefening: Landen (Reflecteren: hansei en de after-action review).',
          ],
          why: ['Een doel dat niemand meer nodig heeft, kost toch elke maand tijd en aandacht.'],
          simpler: ['Denk aan sparen voor een auto terwijl je intussen verhuisd bent naar een plek met een station voor de deur. Het sparen loopt, maar is de auto nog wat je wilt?'],
          ask: ['r3'],
        },
        {
          id: 'stop',
          title: 'Wat stopt er?',
          teach: [
            'Sluit af met wat stopt: een maatregel die niet brengt wat verwacht werd, of een project waarvan de reden weg is. Zeg wie het de mensen vertelt en waar hun tijd heen gaat.\n\nWat er al in gestopt is, is geen reden om door te gaan. Zie Uitvoeren (Bijsturen of stoppen).',
          ],
          why: ['Zonder stoppen komt er elk kwartaal alleen werk bij, en krijgt niets meer genoeg tijd.'],
          simpler: ['Denk aan een volle kast. Koop je elke maand iets nieuws en gooi je nooit iets weg, dan vind je op den duur niets meer.'],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Met wat we toen wisten, zouden we het weer doen?”',
      recall: [
        {
          q: 'Het kwartaal loopt af en er komt een kwartaalreview met de plantmanager. Hij vraagt wat jij daarvoor voorbereidt. Wat is het nuttigst?',
          options: [
            'De maandpagina’s van het kwartaal achter elkaar in één bundel',
            'Per rood cijfer van het kwartaal een nieuwe maatregel om te kiezen',
            'Een lijst met besluiten die jij zelf voor het volgende kwartaal aanraadt',
            'De besluiten van vorig kwartaal, met wat verwacht werd en wat uitkwam',
          ],
          answer: 'De besluiten van vorig kwartaal, met wat verwacht werd en wat uitkwam',
          why: 'Het kwartaal kijkt of eerdere keuzes werkten. Een bundel of nieuwe maatregelen herhalen de maand, en jouw eigen keuzes horen niet in de plaats van die van het management.',
        },
        {
          kind: 'all',
          q: 'Het management besloot tot een extra ploeg. Jij houdt voor de kwartaalreview een lijst bij van zulke besluiten en hoe ze uitpakken. Welke aantekeningen zet je bij dit besluit? Kies alle juiste antwoorden.',
          options: [
            '“Besloten op 3 april door de plantmanager.”',
            '“Toen bekend: orders boven capaciteit tot en met juni.”',
            '“Achteraf gezien was dit duidelijk een fout.”',
            '“Verwacht: achterstand weg vóór 1 juni.”',
            '“Tot nu toe: achterstand gehalveerd, stand 30 juni.”',
            '“Zelf had ik die tweede ploeg liever niet gezien.”',
          ],
          answers: ['“Besloten op 3 april door de plantmanager.”', '“Toen bekend: orders boven capaciteit tot en met juni.”', '“Verwacht: achterstand weg vóór 1 juni.”', '“Tot nu toe: achterstand gehalveerd, stand 30 juni.”'],
          why: 'Zo’n lijst houdt vast wat besloten is, wat bekend was, wat verwacht werd en wat tot nu toe zichtbaar is. Een oordeel achteraf of jouw voorkeur hoort er niet in.',
        },
        {
          kind: 'match',
          q: 'Het management loopt vier besluiten langs. Koppel elke zin aan het antwoord dat erbij hoort op “zouden we het weer doen?”',
          pairs: [
            ['“De leverancier ging failliet. Dat kon niemand weten, en hij was toen de beste keus.”', 'Ja'],
            ['“We wisten in maart al dat die machine weg zou gaan. We hadden er niets meer aan moeten doen.”', 'Nee'],
            ['“Een planner erbij was goed, maar we wisten toen al dat het bij inkoop vastliep.”', 'Ja, maar anders'],
            ['“De nieuwe indeling draait pas twee weken. We kijken op 1 september.”', 'Nog niet te zeggen'],
          ],
          why: 'Je oordeelt met wat toen bekend was. Een slechte afloop maakt een goede keuze niet fout. Wat je toen al wist en niet gebruikte, telt wel. En nog niet te zeggen mag, met een datum.',
        },
        {
          q: 'Het doel “minder spoedorders” was er omdat één klant vaak spoed vroeg. Die klant is in mei vertrokken. Wat stel je voor?',
          options: [
            'Het doel openlijk opnieuw bekijken, want de reden erachter is weg',
            'Het doel laten staan, want halverwege een jaar verander je niets',
            'Het doel als gehaald afvinken, want de spoed daalt nu vanzelf',
            'Het doel stil vervangen, zodat niemand het als mislukt ziet',
          ],
          answer: 'Het doel openlijk opnieuw bekijken, want de reden erachter is weg',
          why: 'Waar het doel op rustte klopt niet meer. Dan beslist wie het stelde, zichtbaar. Laten staan, afvinken of stil vervangen geeft een vals beeld.',
        },
        {
          q: 'Een nieuw planbord kostte weken werk, maar sinds het nieuwe systeem kijkt niemand erop. De teamchef zegt: “Zonde van al dat werk.” Wat zeg je?',
          options: [
            '“Houd het nog een kwartaal bij, anders was al dat werk voor niets.”',
            '“Dat werk is gedaan. Wat levert het bijhouden nu nog op?”',
            '“Stoppen kan pas als iemand bewijst dat niemand het ooit mist.”',
            '“Zet er iemand op die het mooier maakt, dan kijkt men weer.”',
          ],
          answer: '“Dat werk is gedaan. Wat levert het bijhouden nu nog op?”',
          why: 'Wat al is gedaan komt niet terug, welke keuze je ook maakt. De vraag gaat over wat het van nu af nog oplevert.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Een team houdt van elk groot besluit vier vakjes bij, zodat het later kan terugkijken. Koppel elke aantekening aan het vakje waarin ze hoort.',
          pairs: [
            ['“Planner extra bij aanvragen, vanaf 1 mei”', 'Besluit'],
            ['“Aanvragen lagen drie weken te wachten”', 'Toen bekend'],
            ['“Wachttijd onder één week vóór 1 juli”', 'Verwacht'],
            ['“Twee weken wachttijd op 30 juni”', 'Tot nu toe'],
          ],
          why: 'Wat je toen wist staat los van wat je verwachtte, en wat eruit kwam is een stand met een datum.',
        },
        {
          q: 'In de kwartaalreview loopt het management eerdere besluiten na. Over één besluit zegt iemand: “Of dat goed was, is nog niet te zeggen.” Wat vraag je dan?',
          options: [
            '“Zullen we het als goed besluit noteren tot het tegendeel blijkt?”',
            '“Op welke datum kijken we weer, en wat willen we dan zien?”',
            '“Kun je toch ja of nee zeggen, dan kan het besluit van de lijst?”',
            '“Zal ik het besluit weghalen, zodat de lijst kort en leesbaar blijft?”',
          ],
          answer: '“Op welke datum kijken we weer, en wat willen we dan zien?”',
          why: '“Nog niet te zeggen” mag, maar met een datum. Zonder datum komt het besluit nooit meer terug, en een ja of nee zonder bewijs is gokken.',
        },
        {
          kind: 'all',
          q: 'In de kwartaalreview beslist het management ook waarmee het stopt. Wat zet je daarvoor op tafel? Kies alle juiste antwoorden.',
          options: [
            'Een maatregel die na een half jaar niet brengt wat verwacht werd',
            'Een maatregel die werkt, maar waar de manager op uitgekeken is',
            'Een weekrapport voor een overleg dat niet meer bestaat',
            'Een doel dat tot nu toe achterloopt op het plan',
            'Een project waarvan de klantvraag is vervallen',
          ],
          answers: ['Een maatregel die na een half jaar niet brengt wat verwacht werd', 'Een weekrapport voor een overleg dat niet meer bestaat', 'Een project waarvan de klantvraag is vervallen'],
          why: 'Stoppen past bij werk dat niets oplevert of geen reden meer heeft. Iets wat werkt houd je, en een achterstand vraagt om bijsturen.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een afdeling die facturen verwerkt, is over een week de kwartaalreview. De afdelingsmanager zegt: “Laat gewoon de cijfers zien. Oude besluiten oprakelen voelt als afrekenen.”',
        ask: 'Wat stel je voor, en wat doe je vooraf?',
        model: 'Ik snap dat het niet als afrekenen mag voelen. Daarom kijken we naar wat we toen wisten en verwachtten, niet naar wie er fout zat, en jullie oordelen zelf. Ik maak een korte lijst van de vijf grootste besluiten, mijn projectleider kijkt mee, en jij ziet de lijst eerder dan de rest. Daarna drie vragen: weer doen, kloppen de doelen, wat stopt?',
        rubric: ['Neemt de zorg over afrekenen serieus en zegt hoe je dat voorkomt', 'Stelt een lijst van besluiten met verwachting en uitkomst voor', 'Laat het management zelf oordelen en noemt de projectleider'],
        pushback: {
          lines: ['We hadden niet bij elk besluit opgeschreven wat we verwachtten.', 'Mijn mensen gaan zich toch aangevallen voelen als hun besluit erbij staat.'],
          model: 'Dan zeggen we dat eerlijk bij die regels en verzinnen we niets achteraf. Vanaf nu schrijven we de verwachting erbij. En de lijst gaat over besluiten van het management, met wat er toen bekend was. Staat een naam gevoelig, dan bespreek ik dat vóór het overleg eerst met jou.',
          rubric: ['Gaat eerlijk om met ontbrekende verwachtingen', 'Verzint niets achteraf en stelt iets voor voor later', 'Biedt de manager vooraf inzage bij gevoelige punten'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een kwartaalreview doet dat een maandreview niet doet.',
      terms: [
        { term: 'Kwartaalreview', def: 'Een overleg per drie maanden over de besluiten: wat werd verwacht, wat kwam eruit en wat doen we nu.' },
        { term: 'Besluitenlijst', def: 'Een lijst waarin besluiten staan met datum, wie besloot en waarom.' },
        { term: 'Verwachte uitkomst', def: 'Wat je dacht dat een besluit zou opleveren, en wanneer je dat zou zien.' },
      ],
    },
  ],
};

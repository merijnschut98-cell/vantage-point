// eng.drawings (NL): Tekeningen en regeling, 4 onderwerpen × 4 niveaus: een technische tekening lezen, toleranties en GD&T, P&ID’s en schema’s, regelkringen en PID.
export default {
  lessons: [
    // Onderwerp: Een technische tekening lezen
    {
      id: 'eng.drawings.views',
      gist: 'Een onderdeel staat getekend in aanzichten, doorsneden en details; lees de maten en meet nooit met een liniaal op een print.',
      title: 'Een technische tekening lezen',
      pre: [
        {
          q: 'Je pakt een tekening die bij een machine ligt. Waar kijk je eerst om te weten welke versie je in handen hebt?',
          options: [
            'Naar het grootste aanzicht, meestal het vooraanzicht',
            'Naar de maat die het minst mag afwijken',
            'Naar de revisieletter in het vak rechtsonder',
            'Naar de datum waarop de tekening is geprint',
          ],
          answer: 'Naar de revisieletter in het vak rechtsonder',
          why: 'Dat vak heet de stempel. Vergelijk de letter met de laatste versie in het systeem. De printdatum zegt niets, want ook een oude versie kun je vandaag printen. Werken met een oude versie is een bekende oorzaak van afkeur.',
        },
      ],
      parts: [
        {
          id: 'projection',
          title: 'Aanzichten en projectie',
          model: { id: 'eng.drawings.views.projection', after: 0 },
          teach: [
            'Een onderdeel staat getekend in aanzichten (views): platte plaatjes recht van voren, van boven en van opzij, elk vanuit één richting, zonder perspectief.\n\nEuropa gebruikt de Europese projectie, de VS de Amerikaanse (third angle); beide zijn geldig. Een klein kegelsymbool in de stempel, het vak rechtsonder op de tekening, zegt welke. Haal je ze door elkaar, dan spiegel je het onderdeel: in de Europese projectie staat het bovenaanzicht ónder het vooraanzicht, in de Amerikaanse erboven.',
          ],
          why: [
            'Een aanzicht is wat je krijgt als je het onderdeel op een plat vlak projecteert. Europa zet dat vlak achter het onderdeel, de VS ervoor, als de wand van een glazen doos. Daardoor komt het bovenaanzicht op een andere plek.',
          ],
          simpler: [
            'Denk aan de schaduw van een stoel op een muur. Zo’n schaduw is plat en laat maar één kant zien. Een aanzicht is ook zo’n platte schaduw van het onderdeel, van voren, van boven of van opzij. Welke afspraak er geldt voor de plek op het blad, staat als symbool op de tekening.',
          ],
          ask: ['r2'],
        },
        {
          id: 'section',
          title: 'Doorsnede, detail, isometrisch',
          teach: [
            'Een doorsnede laat de binnenkant zien: een denkbeeldige snede langs een lijn A-A met pijlen. Arcering (hatching), dunne schuine lijntjes, markeert het materiaal waar de snede doorheen gaat.\n\nEen detail vergroot een klein stuk, bijvoorbeeld “Detail B, schaal 5:1”. Een isometrisch aanzicht, het 3D-achtige plaatje in een hoek, is alleen voor de oriëntatie; daar haal je nooit maten uit.',
          ],
          why: [
            'Een doorsnede is een denkbeeldige zaagsnede: het voorste stuk gaat weg en je kijkt in het gat. Alleen wat de snede raakt is massief materiaal, dus alleen dat krijgt arcering. Holle ruimtes blijven leeg.',
          ],
          simpler: [
            'Denk aan een brood dat je opensnijdt. Aan het snijvlak zie je hoe het van binnen is, en de korst blijft aan de buitenkant. Een doorsnede doet dat met het onderdeel: je kijkt naar wat er onder de buitenkant zit, en het doorgesneden materiaal krijgt schuine lijntjes.',
          ],
          ask: ['r1'],
        },
        {
          id: 'scale',
          title: 'Schaal en maten',
          teach: [
            'De schaal zegt hoe groot de tekening is vergeleken met het echte onderdeel: 1:2 betekent op halve grootte getekend, 2:1 op dubbele grootte.\n\nMeet nooit met een liniaal op een print: papier rekt en prints worden verkleind om op het papier te passen. Lees de maten, de getallen op de tekening. Op veel tekeningen staat het er gewoon op: “niet schalen”.\n\nHet papier zelf is wel precies bedacht: A0 is zo goed als 1 m², en elk volgend formaat is de helft. Een A4 is dus een zestiende vierkante meter.',
          ],
          why: [
            'Een groot onderdeel past niet op ware grootte op een blad, dus de tekening wordt verkleind of vergroot. De schaal zegt hoeveel. Een print kan daarna zelf krimpen of rekken, dus alleen het getal op de tekening klopt.',
          ],
          simpler: [
            'Denk aan de plattegrond van een huis. Een kamer past niet op ware grootte op een blad, dus alles is kleiner getekend en de schaal zegt hoeveel kleiner. Toch lees je de maat die erbij staat en pak je geen liniaal, want een print kan krimpen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'stamp',
          title: 'Stempel en versiebeheer',
          teach: [
            'De stempel (title block) rechtsonder is waar je begint: tekeningnummer, benaming, materiaal, schaal, projectiesymbool, de algemene tolerantie, getekend, gecontroleerd en vrijgegeven door, en de revisieletter. De revisietabel laat zien wat er per revisie veranderd is, en wanneer.\n\nDe algemene tolerantie geldt voor elke maat zonder eigen tolerantie. Bij algemene tolerantie klasse m (middel) mag een maat van 50 mm bijvoorbeeld tussen 49,7 en 50,3 mm liggen.',
            'Wat misgaat is zelden het lezen; het is versiebeheer. Een oude print in een plastic hoesje bij de machine wint van elke procedure. Goede bedrijven tonen tekeningen op een scherm, uit het PDM-systeem (de database met de vrijgegeven tekeningen).\n\nEngineers discussiëren nu over 2D-tekeningen vervangen door een 3D-model dat zijn eigen toleranties bevat. Een scherpe vraag: als er een nieuwe revisie vrijkomt, hoe verdwijnen de oude prints van de vloer?',
          ],
          why: [
            'Een tekening heeft veel maten, en niet elke maat kan zijn eigen tolerantie dragen. Daarom geldt er één regel voor alle maten zonder tolerantie, op een vaste plek waar je altijd eerst kijkt: de stempel.',
            'Een print is een kopie van één moment. Verandert de tekening later, dan blijft de kopie hetzelfde en veroudert ze, zonder dat dit eraan te zien is. Alleen een scherm dat uit het archief toont, is altijd actueel.',
          ],
          simpler: [
            'Denk aan het plaatje op de achterkant van een wasmachine met het type, het nummer en de regels. Alles wat je over het apparaat moet weten, zit op één vaste plek. De stempel van een tekening is zo’n plaatje: nummer, materiaal, schaal en de regel voor maten zonder eigen tolerantie.',
            'Denk aan een gedrukte wegenkaart in je auto. Toen de kaart gedrukt werd, klopte alles, maar een nieuwe rotonde staat er niet op. Zo gaat het met een oude print: de tekening is intussen veranderd, maar de print laat dat niet zien. Een scherm met de nieuwste versie heeft dat probleem niet.',
          ],
          example: {
            kind: 'worked',
            text: 'Tekening 4711-203, beugel, staal S235 (een gangbaar constructiestaal), schaal 1:1, algemene tolerantie klasse m, revisie C. De revisietabel: rev B (maart 2024) veranderde gat Ø8,5 in Ø9; rev C (januari 2025) veranderde de buigradius van R2 naar R3.\n\nBij de kantbank, de machine die plaat buigt, werkt de insteller met een geprinte rev B in een plastic hoesje. Resultaat: 400 beugels met R2, afgekeurd bij de klant.\n\nDe oplossing is niet “beter opletten”: het zijn tekeningen op een scherm bij de machine, rechtstreeks uit het PDM-systeem, zodat alleen de actuele revisie op de vloer bestaat.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Met welke revisie werk je? Want die R3 kwam met rev C, en op die print staat B.”',
      recall: [
        {
          q: 'Op een beugeltekening met schaal 1:2 staat geen maat voor de afstand tussen twee gaten. Een collega wil een liniaal op de print leggen en de aflezing omrekenen met de schaal. Waarom is dat onbetrouwbaar?',
          options: [
            'Een liniaal toont echte millimeters, dus de schaal zit al in het getal verwerkt',
            'De print is geen exacte kopie, dus de schaal erop kan een beetje afwijken',
            'Bij schaal 1:2 is de helft van het onderdeel getekend, dus de aflezing is onvolledig',
            'De revisie op de print kan verouderd zijn, dus de schaal is niet meer te vertrouwen',
          ],
          answer: 'De print is geen exacte kopie, dus de schaal erop kan een beetje afwijken',
          hint: 'Bedenk wat een liniaal meet: de lijn op het papier of het onderdeel zelf?',
          why: 'Een print is een kopie die kan krimpen of rekken, dus een liniaalmeting is niet beter dan het papier. Lees de maat af, en als die ontbreekt, vraag je de ontwerper.',
        },
        {
          q: 'Op een tekening is een deel van het onderdeel gevuld met dunne schuine lijntjes. Wat betekent dat?',
          options: [
            'Daar moet nog materiaal af',
            'Daar is het materiaal doorgesneden getekend',
            'Daar is het aan beide kanten gelast',
            'Dat deel zit verstopt achter iets anders',
          ],
          answer: 'Daar is het materiaal doorgesneden getekend',
          why: 'De tekenaar doet alsof het onderdeel is doorgezaagd, zodat je erin kunt kijken. Waar de zaag door materiaal gaat, komen schuine lijntjes: de arcering. Een holte blijft wit, want daar is niets om door te zagen. Een verstopte rand teken je met streepjes.',
        },
        {
          q: 'Een leverancier krijgt een Amerikaanse tekening. Hij kijkt niet naar het kegelsymbool en leest de aanzichten alsof het een Europese tekening is. Alle maten neemt hij goed over. Wat gaat er mis?',
          options: [
            'Het onderdeel wordt in spiegelbeeld gemaakt',
            'Het onderdeel wordt in inches gemaakt',
            'Het onderdeel wordt op halve grootte gemaakt',
            'Het onderdeel wordt van een oude revisie gemaakt',
          ],
          answer: 'Het onderdeel wordt in spiegelbeeld gemaakt',
          why: 'In Amerika staan de aanzichten op een andere plek dan in Europa. Wie dat verwisselt, ziet het bovenaanzicht aan voor het onderaanzicht. De maten kloppen dan, maar het onderdeel is gespiegeld en past vaak niet. Het symbool in de stempel, het vak rechtsonder, zegt welke indeling geldt.',
        },
        {
          q: 'Op een tekening staat bij één maat niet hoeveel hij mag afwijken. Waar vind je wat er voor die maat geldt?',
          options: ['In de tabel met wijzigingen, bij de laatste versie', 'In het 3D-plaatje van het onderdeel op het blad', 'Bij de maat ernaast, want die geldt ook voor deze', 'Bij de algemene tolerantie in het vak rechtsonder'],
          answer: 'Bij de algemene tolerantie in het vak rechtsonder',
          why: 'De tekenaar schrijft één regel voor alle maten zonder eigen grens, bijvoorbeeld ISO 2768-m. Die staat in de stempel, het vak met gegevens. Zo hoeft er niet bij elke maat een getal te staan. Een maat ernaast zegt niets over deze.',
        },
      ],
      practice: [
        {
          q: 'Je krijgt een technische tekening in handen met deze woorden en aanduidingen erop. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Doorsnede', 'Je kijkt in het onderdeel langs een denkbeeldige snede'],
            ['Detail', 'Een klein stuk van het onderdeel vergroot'],
            ['Isometrisch aanzicht', 'Een 3D-achtig plaatje, alleen voor de oriëntatie'],
            ['Schaal 2:1', 'Het onderdeel is op dubbele grootte getekend'],
          ],
          why: 'Een detail neem je als iets op de gewone tekening te klein is om te lezen. Bij een schaal staat de tekening voorop: 2:1 is twee keer zo groot als echt, 1:2 is half zo groot. Meet nooit in het 3D-plaatje, want dat vertekent.',
        },
        {
          q: 'Rechtsonder op een tekening staat een vak met gegevens over het onderdeel: de stempel. Welke gegevens vind je daarin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het materiaal van het onderdeel',
            'De prijs van het onderdeel',
            'De schaal van de tekening',
            'Het ordernummer van de klant',
            'De revisieletter',
          ],
          answers: ['Het materiaal van het onderdeel', 'De schaal van de tekening', 'De revisieletter'],
          why: 'Materiaal, schaal en revisieletter horen bij het onderdeel en blijven bij iedere bestelling gelijk. De prijs en het ordernummer veranderen per klant of per keer. Die staan daarom op de order en niet op de tekening.',
        },
      ],
      situation: {
        scene: 'Je bent bij een plaatbewerker na een klacht van de klant. De productiemanager zegt: “We hebben het precies volgens tekening gemaakt. Hun tekening klopt niet.”',
        ask: 'Wat vraag je eerst?',
        model: 'Met welk tekeningnummer en welke revisie hebben we gewerkt, en op welke revisie heeft de klant besteld? Kunnen we samen de revisietabel bekijken? Als die niet overeenkomen, is de volgende vraag hoe er een oude print bij de machine terecht is gekomen, en niet wiens schuld het is.',
        rubric: [
          'Vraagt aan beide kanten naar tekeningnummer en revisie',
          'Kijkt in de revisietabel in plaats van in discussie te gaan',
          'Kijkt naar het systeem voor documentbeheer (document control), niet naar schuld',
        ],
      },
      sayIt: 'Leg een nieuwe operator in 60 seconden uit hoe je controleert of een tekening de juiste is en waar je de belangrijkste informatie vindt.',
      terms: [
        { term: 'Doorsnede', def: 'Aanzicht van een denkbeeldige snede door het onderdeel, met arcering op het doorgesneden materiaal. Het woord betekent ook: de dwarsdoorsnede van een onderdeel op één plek.' },
        { term: 'Stempel', def: 'Vak rechtsonder met tekeningnummer, materiaal, schaal, toleranties en revisie.' },
        { term: 'Revisie', def: 'De versie van een tekening; elke wijziging krijgt een nieuwe letter en een regel in de tabel.' },
        { term: 'Europese projectie', def: 'First-angle-indeling; het bovenaanzicht staat onder het vooraanzicht.' },
        { term: 'Schaal', def: 'Grootte van de tekening vergeleken met het echte onderdeel: 1:2 is half zo groot, 2:1 dubbel.' },
        { term: 'Algemene tolerantie', def: 'De tolerantie in de stempel die geldt voor elke maat zonder eigen tolerantie.' },
      ],
    },
    {
      id: 'eng.drawings.assembly',
      gist: 'Elke lijnsoort heeft een betekenis; de onderdelenlijst van een samenstellingstekening geeft per positienummer aantal, artikelnummer en omschrijving.',
      title: 'Lijnen, samenstellingstekeningen en de onderdelenlijst',
      pre: [
        {
          q: 'Op een samenstellingstekening staan kleine rondjes met een nummer aan het eind van dunne lijntjes naar de onderdelen. Waar zijn ze voor?',
          hint: 'Een monteur heeft het blad naast een bak onderdelen liggen. Wat moet hij van elk onderdeel weten, behalve waar het zit?',
          options: [
            'Ze markeren op de onderdelen de punten voor een meetmachine',
            'Ze laten zien waar elke las op het frame komt',
            'Ze tellen de montagestappen in hun volgorde',
            'Ze koppelen elk onderdeel aan zijn regel in de onderdelenlijst',
          ],
          answer: 'Ze koppelen elk onderdeel aan zijn regel in de onderdelenlijst',
          why: 'In de onderdelenlijst zoek je hetzelfde nummer op. Daar lees je wat het onderdeel is, hoeveel je er nodig hebt en onder welk nummer je het bestelt. Zo blijft de tekening zelf leeg genoeg om te lezen.',
        },
      ],
      parts: [
        {
          id: 'lines',
          title: 'Lijnsoorten',
          teach: [
            'Elke lijn op een tekening betekent iets. Een dikke doorgetrokken lijn is een zichtbare rand. Een dunne streeplijn is een verborgen lijn (hidden line): een rand achter materiaal. Een dunne streep-puntlijn is een hartlijn (centre line): de as van een gat of as.\n\nDunne doorgetrokken lijnen dragen maten en arcering. Een dunne lijn met twee puntjes tussen de streepjes toont een naastgelegen onderdeel of de uiterste stand van een bewegend deel.',
          ],
          why: [
            'Een tekening is één plat plaatje en daar moet alles in: randen die je ziet, randen achter materiaal, assen en maatlijnen. Het verschil zit in de lijn zelf, dik, streep of streep-punt, zodat het zonder woorden duidelijk is.',
          ],
          simpler: [
            'Denk aan een knutselvel. Langs de doorgetrokken lijn knip je, langs de stippellijn vouw je, en niemand hoeft het uit te leggen. Op een tekening werkt het net zo: dik, onderbroken of met puntjes. Zo lees je wat zichtbaar is, wat verborgen ligt en waar het hart van een gat zit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'types',
          title: 'Onderdeel en samenstelling',
          teach: [
            'Een onderdeeltekening (part drawing, ook detailtekening) toont één onderdeel met elke maat die je nodig hebt om het te maken. Een samenstellingstekening (assembly drawing) toont hoe onderdelen in elkaar gaan. Er staan weinig maten op, vooral die na de montage tellen.\n\nElk onderdeel krijgt een positienummer (item number) in een ballonnetje: een rondje aan een dun verwijslijntje. Een explosietekening (exploded view) trekt de onderdelen uit elkaar in de montagerichting, handig voor wie het bouwt.',
          ],
          why: [
            'Wie een onderdeel maakt, heeft elke maat nodig. Wie het inbouwt, wil alleen weten hoe het past. Daarom krijgen ze elk een eigen tekening, en verbindt het ballonnetje met het positienummer ze met elkaar.',
          ],
          simpler: [
            'Denk aan de gebruiksaanwijzing van een kast uit een doos. Het boekje laat zien hoe de delen in elkaar gaan en geeft elk deel een nummer. Hoe je een plank zaagt, staat daar niet in. Zo is een samenstellingstekening: die toont de montage, niet het maken van de losse delen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'list',
          title: 'De onderdelenlijst',
          teach: [
            'De onderdelenlijst (parts list) is de tabel op de samenstellingstekening: positienummer, aantal, artikelnummer, omschrijving, en materiaal of norm. Een ingekocht normdeel heeft geen eigen tekening; de normaanduiding zegt alles, zoals “ISO 4762 M8×25”: een inbusbout, M8-draad, 25 mm lang.\n\nDe stuklijst (bill of materials, BOM) in het ERP-systeem hoort hiermee overeen te komen; het ERP-systeem bestelt en verzamelt de onderdelen per order (kitting) vanuit die stuklijst, niet vanaf het papier.',
          ],
          why: [
            'Een samenstelling bestaat uit onderdelen die terugkomen, zoals bouten en lagers. In een tabel met aantal hoef je ze niet te tekenen of te tellen. Een normdeel heeft een code die het volledig beschrijft, dus geen eigen tekening.',
          ],
          simpler: [
            'Denk aan een boodschappenlijst voor een maaltijd: bij alles wat erop staat, staat hoeveel je nodig hebt. Zo werkt de onderdelenlijst. Een pak pasta hoef je niet te beschrijven, de naam op het pak zegt genoeg. Zo zegt ook een code voor een bout of lager precies wat het is.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'notes',
          title: 'Opmerkingen en gelijkloop',
          teach: [
            'Algemene opmerkingen (general notes) gelden voor de hele tekening, tenzij een maat iets anders zegt: “alle maten in mm”, “scherpe kanten breken”, “tenzij anders vermeld”, een coating of warmtebehandeling. Een samenstellingstekening kan montage-instructies toevoegen: een aanhaalmoment, een draadborging, een controle na montage.\n\nLees de opmerkingen voordat je begint. Daar zit vaak de dure eis, zoals “alle kanten ontbramen” op 400 gaten.',
            'De klassieke fout is niet het lezen maar het synchroniseren: de tekening krijgt een nieuwe revisie, de stuklijst in het ERP niet, en de kit voor de montage komt met de oude bout. Positienummers die na een wijziging opnieuw gebruikt worden, geven dezelfde puinhoop.\n\nEen scherpe vraag: wie houdt de stuklijst in het ERP gelijk met de onderdelenlijst op de tekening, en hoeveel dagen na een revisie is hij bijgewerkt?',
          ],
          why: [
            'Een tekening is één blad, en wat voor alle maten geldt, past niet bij elke maat apart. Daarom staat het eenmaal in de algemene opmerkingen. Wie ze overslaat, mist vaak juist de duurste eis.',
            'Tekening en stuklijst zijn twee kopieën van dezelfde lijst, in twee systemen. Verandert er één, dan klopt de ander niet meer, tot iemand hem bijwerkt. Daarom moet de wijziging ook het ERP-systeem aanpassen.',
          ],
          simpler: [
            'Denk aan het kleine lettertje onderaan een huurcontract. Het geldt voor het hele contract, tenzij een artikel iets anders zegt, en het bevat vaak de afspraak die later het meeste geld kost. Zo zijn de opmerkingen op een tekening: lees ze voor je begint.',
            'Denk aan het telefoonboek op je telefoon en een papieren adresboekje. Verhuist een vriend en pas je maar één van de twee aan, dan bel je later het oude nummer. Tekening en stuklijst zijn zulke twee boekjes: ze moeten samen worden bijgewerkt.',
          ],
          example: {
            kind: 'worked',
            text: 'Samenstellingstekening 5520-100, lagereenheid, rev D. Onderdelenlijst: positie 1 huis 5520-101, aantal 1; positie 2 as 5520-102, aantal 1; positie 3 kogellager 6205-2RS, aantal 2; positie 4 borgveer DIN 471 25×1,2, aantal 2; positie 5 bout ISO 4762 M8×25, aantal 4.\n\nDe order van deze week is 60 stuks: 120 lagers, 120 borgveren en 60 × 4 = 240 bouten. Aan de werkbank vindt de monteur M8×20-bouten in de kit: de stuklijst in het ERP volgt nog rev C, toen de flens van het huis dunner was. De oplossing is een check in het wijzigingsproces: de ERP-stuklijst wordt bijgewerkt voordat een revisie naar de vloer gaat.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat monteurs zeggen: “Positie vijf op de tekening zegt M8 bij 25, in de kit zitten twintigers. Wat klopt er, het papier of het systeem?”',
      recall: [
        {
          q: 'Een monteur wil weten hoe twee onderdelen in elkaar gaan. Een draaier wil weten hoe groot het gat in het huis wordt. Welke tekening pakt wie?',
          options: [
            'De monteur de onderdeeltekening, de draaier de samenstellingstekening',
            'Allebei de samenstellingstekening, want daar staan de maten op',
            'Allebei de onderdeeltekening, want daar staan de verbindingen op',
            'De monteur de samenstellingstekening, de draaier de onderdeeltekening',
          ],
          answer: 'De monteur de samenstellingstekening, de draaier de onderdeeltekening',
          why: 'Een samenstellingstekening toont hoe delen in elkaar gaan en heeft weinig maten. Een onderdeeltekening heeft elke maat die je nodig hebt om het deel te maken.',
        },
        {
          q: 'Op een tekening zie je binnen een onderdeel een dunne lijn van losse streepjes. Wat laat die lijn zien?',
          options: [
            'Het hart van een gat of as',
            'Een rand die achter materiaal zit',
            'De omtrek van het deel ernaast',
            'Een lijn waar een maat op staat',
          ],
          answer: 'Een rand die achter materiaal zit',
          why: 'De streepjes betekenen: deze rand is er wel, maar er zit materiaal voor. Voor een hartlijn wisselen streepjes en puntjes elkaar af. Een lijn met telkens twee puntjes toont een onderdeel dat ernaast zit.',
        },
        {
          q: 'Je gaat een machine in elkaar zetten en wilt weten hoeveel je van elk onderdeel nodig hebt. Waar kijk je?',
          options: [
            'In de algemene opmerkingen onderaan het blad',
            'In het vak met het nummer en de schaal van de tekening',
            'In de onderdelenlijst op de samenstellingstekening',
            'In een los aanzicht, door de getekende delen te tellen',
          ],
          answer: 'In de onderdelenlijst op de samenstellingstekening',
          why: 'De lijst noemt per onderdeel het aantal, het nummer en een omschrijving. Tellen in een aanzicht gaat mis: bouten aan de achterkant zie je niet, en gelijke delen zijn soms maar één keer getekend.',
        },
        {
          q: 'In de onderdelenlijst van een machine staat een gekocht kogellager met de code 6205-2RS. De zelfgemaakte onderdelen hebben elk een eigen tekening met maten. Wat is er voor het lager nodig?',
          options: [
            'Niets extra: met de code bestel je het juiste lager',
            'Een eigen tekening met de maten en toleranties erop',
            'Losse tekeningen van de kogels en de ringen erin',
            'Een lassymbool op de tekening van het huis eromheen',
          ],
          answer: 'Niets extra: met de code bestel je het juiste lager',
          why: 'De maten van zo’n lager liggen vast in een norm. Iedere fabrikant die 6205 levert, maakt dezelfde buitenmaten. Een eigen tekening zou alleen een extra plek zijn waar een fout in kan sluipen.',
        },
        {
          q: 'Op de tekening van een machine heeft elk onderdeel een nummer, dat naar een regel in de onderdelenlijst wijst. Onderdeel 4 vervalt. De ontwerper geeft nummer 4 aan een heel ander onderdeel. Wat is het risico?',
          options: [
            'Oude orders en notities met nummer 4 wijzen naar het verkeerde onderdeel',
            'De tekening wordt door het tekeningensysteem ongeldig verklaard',
            'Het bestelsysteem weigert de nieuwe lijst, omdat nummer 4 al bestaat',
            'Dat is er niet, want het nummer staat op de tekening zelf en nergens anders',
          ],
          answer: 'Oude orders en notities met nummer 4 wijzen naar het verkeerde onderdeel',
          why: 'Iemand in het magazijn leest “4” op een oude lijst en pakt het nieuwe onderdeel, of andersom. Geef een nieuw onderdeel daarom een nieuw nummer en laat het oude leeg.',
        },
      ],
      practice: [
        {
          q: 'Een monteur gaat een pomp in elkaar zetten. Hij heeft alleen de samenstellingstekening met de onderdelenlijst erop. Wat kan hij in die lijst opzoeken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het positienummer',
            'De prijs per onderdeel',
            'Het aantal per samenstelling',
            'De volgorde waarin de onderdelen gemonteerd worden',
            'Het artikelnummer',
            'De omschrijving van het onderdeel',
          ],
          answers: ['Het positienummer', 'Het aantal per samenstelling', 'Het artikelnummer', 'De omschrijving van het onderdeel'],
          why: 'De lijst zegt wat erin gaat en hoeveel. Een prijs verandert vaker dan de tekening en staat bij inkoop. In welke volgorde je bouwt, staat in de werkinstructie.',
        },
        {
          q: 'Je bouwt een machine uit losse onderdelen en werkt met de tekeningen en de onderdelenlijst. Wat doet elk van deze vier?',
          kind: 'match',
          pairs: [
            ['Positienummer', 'Koppelt een onderdeel aan zijn regel in de lijst'],
            ['Explosietekening', 'Trekt de onderdelen uit elkaar in de montagerichting'],
            ['Stuklijst in het ERP', 'Hiermee bestel en verzamel je de onderdelen per order'],
            ['Algemene opmerking', 'Geldt voor de hele tekening, tenzij een maat iets anders zegt'],
          ],
          why: 'Je leest een nummer op de tekening en zoekt het op in de lijst. Hoe het in elkaar schuift, laat de explosietekening zien. Het ERP is het bestelsysteem van de fabriek: dat rekent met zijn eigen stuklijst uit wat er moet komen.',
        },
      ],
      situation: {
        scene: 'Bij een montagelijn voor pompen geven kitfouten (verkeerde of ontbrekende delen in de doos met onderdelen per order) zo’n één stop per dag. De logistiek leider geeft de orderpickers de schuld.',
        ask: 'Waar kijk je naar voordat je de pickers de schuld geeft?',
        model: 'Laten we de laatste tien kitfouten nemen en elke kit vergelijken met de onderdelenlijst op de actuele revisie van de tekening en met de stuklijst in het ERP. Loopt de ERP-stuklijst achter op de tekening, dan deden de pickers precies wat het systeem zei. Dan is de vraag wie de stuklijst bijwerkt als een tekening verandert, en hoe snel.',
        rubric: [
          'Vergelijkt kit, onderdelenlijst op tekening en ERP-stuklijst voor echte gevallen',
          'Checkt of de stuklijst de actuele revisie volgt',
          'Kijkt naar het wijzigingsproces, niet naar de pickers',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden het verschil uit tussen een onderdeeltekening en een samenstellingstekening, en waarom de onderdelenlijst met het ERP moet kloppen.',
      terms: [
        { term: 'Verborgen lijn', def: 'Een dunne streeplijn: een rand die in dat aanzicht achter materiaal ligt.' },
        { term: 'Hartlijn', def: 'Een dunne streep-puntlijn die de as van een gat, as of symmetrische vorm aangeeft.' },
        { term: 'Samenstellingstekening', def: 'Een tekening die laat zien hoe onderdelen in elkaar gaan, met positienummers en een onderdelenlijst.' },
        { term: 'Positienummer', def: 'Het nummer in een ballonnetje dat een onderdeel op een samenstellingstekening koppelt aan zijn regel in de onderdelenlijst.' },
        { term: 'Onderdelenlijst', def: 'De tabel op een samenstellingstekening: positie, aantal, artikelnummer, omschrijving, materiaal of norm.' },
        { term: 'Algemene opmerkingen', def: 'Opmerkingen die voor de hele tekening gelden tenzij een maat iets anders zegt, zoals kanten breken of coating.' },
      ],
    },
    {
      id: 'eng.drawings.callouts',
      gist: 'Schroefdraad, gaten, ruwheid en lassen staan als korte codes: M10 is metrische draad van 10 mm met grove spoed 1,5 mm.',
      title: 'Aanduidingen: schroefdraad, gaten, ruwheid en lassen',
      pre: [
        {
          q: 'Op een tekening staat bij een gat “M10”, meer niet. Je zoekt een bout die past. Wat is de spoed, de afstand tussen twee draadtoppen?',
          options: [
            '1,5 mm, de gewone grove draad',
            '1,0 mm, de fijne draad',
            'De spoed ontbreekt, dus je vraagt het de tekenaar',
            'Dat hangt af van het materiaal van het deel',
          ],
          answer: '1,5 mm, de gewone grove draad',
          why: 'Bij metrische draad is grof de gewone keuze, dus die schrijft niemand erbij. Wijkt de tekenaar daarvan af, dan staat de spoed achter de maat: M10×1,25 is fijne draad. Een bout met fijne draad past niet in een gat met grove draad.',
        },
      ],
      parts: [
        {
          id: 'thread',
          title: 'Schroefdraad en tapgat',
          teach: [
            'Schroefdraad: “M10” is metrische draad met een nominale diameter van 10 mm en de grove spoed (pitch), de afstand tussen twee draadtoppen, van 1,5 mm. Fijne draad wordt uitgeschreven: M10×1,25. Een tolerantieklasse, zoals 6H, volgt daarna.\n\nEen tapgat staat vaak als “M8 – 16 diep, boren Ø6,8 – 20 diep”. De boor is dunner dan de draad, want de draad wordt in de wand van het gat gesneden. En de boor gaat dieper dan de draad, zodat de draad over de volle lengte kan lopen.',
          ],
          why: [
            'Een draad is een spiraalvormige groef. De spoed is hoeveel een bout per omwenteling opschuift. Omdat de grove reeks de standaard is, hoeft een tekening alleen af te wijken te vermelden: dat staat dan uitgeschreven.',
          ],
          simpler: [
            'Denk aan het deksel van een jampot. De draad is een spiraal en bij het draaien schuift het deksel een stukje verder. Dat stukje is de spoed. Een tapgat is iets smaller dan de draad zelf, want de spiraal wordt in de wand van het gat gesneden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'holes',
          title: 'Kamerboring en verzinking',
          teach: [
            'Gaten voor boutkoppen: een kamerboring (counterbore) is een verwijding met een vlakke bodem, zodat de kop van een inbusbout onder het oppervlak zit; een verzinking (countersink) is een kegel voor een platkopschroef. ASME-tekeningen gebruiken voor beide symbolen, met een ↧ voor de diepte; ISO-tekeningen tonen ze vaak in een doorsnede of schrijven ze uit.\n\n“4× Ø9, kamerboring Ø15, 9 diep” betekent vier gaten voor M8-inbusbouten, elk met een kamer voor de kop.',
          ],
          why: [
            'Een kop die boven het oppervlak uitsteekt, blijft overal achter haken. Een uitholling laat de kop zakken. De vorm van de kop bepaalt welke: een cilinder past in een kamerboring met een vlakke bodem, een kegel in een verzinking.',
          ],
          simpler: [
            'Denk aan een brillenkoker met een uitsparing die precies de vorm heeft van wat erin moet. Een kamerboring is zo’n uitsparing voor een kop met rechte zijkanten, een verzinking voor een kop die als een kegel taps toeloopt. Zo ligt de kop netjes onder het oppervlak.',
          ],
          ask: ['r0'],
        },
        {
          id: 'roughness',
          title: 'Ruwheidssymbool',
          teach: [
            'Het ruwheidssymbool (surface texture symbol) is een vinkje met een waarde, zoals Ra 1,6: een gemiddelde ruwheid van 1,6 µm. Een streep over het vinkje betekent dat er materiaal af moet, door verspanen; een rondje erin betekent dat er geen materiaal af mag.\n\nISO 21920-1 verving in 2021 ISO 1302 voor dit symbool, en de tekening legt nu ook vast hoe het oppervlak gemeten wordt.',
          ],
          why: [
            'Elk bewerkt oppervlak heeft kleine pieken en dalen. Ra is hun gemiddelde hoogte: hoe lager, hoe gladder. Het symbool zegt ook hoe het oppervlak moet ontstaan, want een bewerkt oppervlak is anders dan een gegoten.',
          ],
          simpler: [
            'Denk aan schuurpapier. Grof papier laat diepe krasjes achter, fijn papier ondiepe. Ra is een getal voor hoe diep die krasjes gemiddeld zijn. Het symbool zegt of het oppervlak daarvoor bewerkt moet worden, of juist zo moet blijven als het is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'weld',
          title: 'Het lassymbool',
          teach: [
            'Een lassymbool (weld symbol, ISO 2553) heeft een pijllijn die naar de naad wijst en eindigt op een referentielijn. In het Europese systeem loopt er een streeplijn naast, erboven of eronder. Een symbool op de doorgetrokken lijn betekent: las aan de pijlzijde; op de streeplijn: aan de andere kant.\n\nEen driehoekje is een hoeklas (fillet weld), de las in de hoek tussen twee platen. “a5” betekent een a-maat (throat) van 5 mm; “z7” een beenlengte van 7 mm. Een vlaggetje betekent lassen op locatie; een rondje, rondom.',
          ],
          why: [
            'Een las is metaal in een hoek: de tekening moet zeggen waar het zit en hoe groot. Een pijl wijst naar de naad, en of het symbool op de doorgetrokken of de streeplijn staat, kiest de kant van de naad.',
          ],
          simpler: [
            'Denk aan een lerares die met een stok naar een plek op het bord wijst, met een briefje ernaast dat zegt wat daar moet gebeuren. De pijllijn is de stok en wijst naar de naad. Het symbool is het briefje: welke las het is, en aan welke kant van de referentielijn het staat, zegt aan welke kant van de naad.',
          ],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'az',
          title: 'A tegenover z',
          teach: [
            'De dure verwarring is a tegenover z. De a-maat van een hoeklas is de beenlengte gedeeld door ongeveer 1,41 (√2), dus z7 is maar zo’n a5. Lassers die z5 als a5 lezen, leggen twee keer zoveel lasmetaal; andersom is de las te zwak.\n\nAmerikaanse tekeningen (AWS A2.4) hebben geen streeplijn: onder de lijn is pijlzijde. Een scherpe vraag: is deze maat a of z, en welke norm gebruikt de tekening?',
          ],
          why: [
            'Een hoeklas is een driehoekje. De a-maat is de dikte, de z-maat de lengte van een poot, en de dikte is ongeveer 0,7 maal de poot. Hetzelfde getal betekent dus twee verschillende lassen.',
          ],
          simpler: [
            'Denk aan een vierkante zakdoek die je schuin omvouwt tot een driehoek. De rechte zijkant is langer dan de afstand van de rechte hoek tot de vouw. Een las heeft ook een poot, z, en een dikte, a. Noem je voor allebei hetzelfde getal, dan is de las met a kleiner.',
          ],
          example: {
            kind: 'faded',
            text: 'Een frametekening toont een hoeklassymbool met “z6”, lengte 2× 150 mm, aan de pijlzijde. De lasser legt een a6-hoeklas, want “6 is 6”. Een z6-las heeft een a-maat van ongeveer 4,2 mm, dus de gelegde las bevat ongeveer twee keer zoveel lasmetaal als de tekening vraagt.',
            ask: 'Wat ging er mis, en wat stel je voor zodat het niet weer gebeurt?',
            reveal: 'De lasser las z, de beenlengte, als a, de a-maat, en dat zijn verschillende lassen. De te grote las kost extra metaal en tijd, en meer warmte geeft meer vervorming van het frame.\n\nVoorstel: een kaartje met lassymbolen bij de lascellen, en op elke nieuwe tekening laten controleren of er a of z staat.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat lassers zeggen: “Is dat een z of een a? Want een z-zes is eigenlijk een a-vier, en ik leg de hele ochtend al zessen.”',
      recall: [
        {
          q: 'Een platkopschroef heeft een kop die naar onderen schuin toeloopt. De kop mag niet boven de plaat uitsteken. Welk gat vraagt de tekening?',
          options: [
            'Een kamerboring, met een vlakke bodem',
            'Een verzinking, die naar boven breder wordt',
            'Een tapgat, met schroefdraad tot bovenaan',
            'Een gewoon gat in de plaat, net zo wijd als de kop',
          ],
          answer: 'Een verzinking, die naar boven breder wordt',
          why: 'De schuine kop moet overal steunen, en dat kan in een gat met dezelfde schuine wand. In een kamerboring rust hij op een rand: die is voor een kop met rechte zijkanten, zoals van een inbusbout. Is het hele gat zo wijd als de kop, dan valt de schroef erdoor.',
        },
        {
          q: 'Een las in een hoek is van opzij een driehoek. Op de tekening staat a6: 6 mm dik op het dunste punt. De lasser maakt in plaats daarvan de zijkanten 6 mm. Wat is het gevolg?',
          options: [
            'Geen: met zulke zijkanten is de las ook 6 mm dik',
            'De las wordt dikker, dus er is meer lasmetaal nodig',
            'De las wordt dunner, dus zwakker dan de tekening vraagt',
            'De las wordt even sterk, want het gaat om 6 mm staal',
          ],
          answer: 'De las wordt dunner, dus zwakker dan de tekening vraagt',
          why: 'In zo’n driehoek is de dikte ongeveer 0,7 keer de zijkant, hier dus zo’n 4 mm in plaats van 6. De las kan de berekende kracht dan niet dragen. Voor de zijkant bestaat een eigen letter, de z. Andersom, z lezen als a, wordt de las juist te dik.',
        },
        {
          q: 'Een ruwheidssymbool is een vinkje met een waarde. Bij dit symbool sluit een streepje de bovenkant van het vinkje af, zodat er een driehoekje staat. Wat vraagt dat streepje?',
          hint: 'Een streep maakt van een vrije keuze een eis. Over welke keuze in de werkplaats kan het gaan?',
          options: [
            'Het oppervlak moet spiegelglad gepolijst worden',
            'Er mag geen materiaal van het oppervlak af',
            'De waarde geldt ook voor de aangrenzende vlakken',
            'Er moet materiaal af, door verspanen',
          ],
          answer: 'Er moet materiaal af, door verspanen',
          why: 'Een streep betekent dat materiaal verwijderen verplicht is; een rondje dat het niet mag.',
        },
        {
          q: 'Op een ISO-tekening (Europees systeem) staat een lassymbool op de streeplijn onder de referentielijn. Waar zit de las?',
          options: [
            'Aan de pijlzijde van de naad',
            'Aan de andere kant dan de pijl',
            'Aan beide kanten van de naad tegelijk',
            'Rondom het deel, als één gesloten ring',
          ],
          answer: 'Aan de andere kant dan de pijl',
          why: 'Een las staat soms op een plek waar je met de pijl niet bij kunt. Dan wijst de pijl naar de naad en zegt de streeplijn: las aan de achterkant. Staat het symbool op de doorgetrokken lijn, dan las je aan de kant van de pijl.',
        },
        {
          q: 'Een tapgat voor M8 wordt op de tekening geboord met Ø6,8, dunner dan de draad. Waarom?',
          options: [
            'De draad wordt in de wand gesneden, dus het gat moet dunner zijn dan de draad',
            'De boor slijt tijdens het tappen, dus het gat wordt groter dan getekend',
            'Een dunner gat laat de bout vastlopen, en dat maakt de verbinding sterker',
            'Een dunner gat is nodig omdat fijne draad kleiner is dan grove draad',
          ],
          answer: 'De draad wordt in de wand gesneden, dus het gat moet dunner zijn dan de draad',
          why: 'Een tap is een gereedschap dat de draad in de wand van het gat snijdt. Daarvoor moet er nog materiaal zitten. Boor je het gat meteen 8 mm, dan is er niets over om draad in te snijden en valt de bout erdoorheen.',
        },
      ],
      practice: [
        {
          q: 'Op een lastekening staan vier tekens bij een las. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Driehoekje', 'Een hoeklas, in de hoek tussen twee platen'],
            ['Vlaggetje', 'Lassen op locatie'],
            ['Rondje', 'Rondom lassen'],
            ['a5', 'De las is op zijn dunst 5 mm dik'],
          ],
          why: 'Het driehoekje lijkt op de doorsnede van zo’n las in een hoek. Het rondje zegt dat de las helemaal om het deel heen loopt. De a is de dikte van de las. Een vlaggetje is van belang voor de planning: die las maak je pas op de plek zelf.',
        },
        {
          q: 'Op een Europese lastekening wijst een pijl naar de hoek tussen twee platen. De pijl zit vast aan een liggende, doorgetrokken lijn. Daarop staan een driehoekje en “a5”. Wat vertel je een nieuwe lasser? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De 5 is de lengte van de las langs de plaat, de beenlengte',
            'Dit las je pas als het onderdeel op locatie staat',
            'De las komt aan de kant waar de pijl naar wijst',
            'Het driehoekje zegt dat je de rand eerst schuin moet slijpen',
            'De las komt in de hoek en is 5 mm dik op het dunste punt',
          ],
          answers: ['De las komt aan de kant waar de pijl naar wijst', 'De las komt in de hoek en is 5 mm dik op het dunste punt'],
          why: 'De pijl zegt waar, de liggende lijn zegt wat. Op de doorgetrokken lijn betekent: aan de pijlzijde. Het driehoekje is een hoeklas en “a” is de dikte. Voor de beenlengte schrijf je een z: verwissel je die twee, dan wordt de las te dun. Lassen op locatie herken je aan een vlaggetje.',
        },
      ],
      situation: {
        scene: 'Bij een bouwer van machineframes liggen de lasuren per frame 30% boven de calculatie. De lasleider zegt dat de tekeningen “onleesbaar” zijn. Je ziet z-maten op sommige tekeningen en a-maten op andere.',
        ask: 'Wat vraag je en wat stel je voor?',
        model: 'Kunnen we vijf frames nemen en de lasmaten op de tekening, a of z, vergelijken met wat er echt gelast is, gemeten met een lasmal? Als lassers z als a lezen, leggen we tot twee keer zoveel lasmetaal. Dan zou ik met de tekenkamer één afspraak maken, een symboolkaartje bij de cellen hangen, en na een maand de uren opnieuw bekijken.',
        rubric: [
          'Vergelijkt getekende en werkelijke lasmaten op echte frames',
          'Benoemt de a/z-verwarring en het effect op lasmetaal',
          'Stelt één afspraak plus een check van het effect voor',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden uit hoe je een draadaanduiding en een hoeklassymbool leest, en waarom a en z niet hetzelfde zijn.',
      terms: [
        { term: 'Spoed', def: 'Afstand tussen twee draadtoppen; zoveel schuift de moer op per omwenteling.' },
        { term: 'Kamerboring', def: 'Een verwijding van een gat met een vlakke bodem, zodat een schroefkop onder het oppervlak zit.' },
        { term: 'Ruwheidssymbool', def: 'Een vinkje met een waarde zoals Ra 1,6; een streep betekent verspanen verplicht, een rondje geen materiaal verwijderen.' },
        { term: 'Lassymbool', def: 'Pijllijn, referentielijn en symbool die zeggen welke las waar komt, en hoe groot (ISO 2553).' },
        { term: 'A-maat', def: 'De maat a van een hoeklas: de diepte van de hoek tot het lasoppervlak; ongeveer de beenlengte gedeeld door 1,41.' },
      ],
    },
    {
      id: 'eng.drawings.change',
      gist: 'Een wijziging gaat van ECR via ECN naar een nieuwe revisie; het ingangsmoment zegt vanaf wanneer ze geldt.',
      title: 'Tekeningbeheer: wijzigingen, ingangsmoment en het 3D-model',
      pre: [
        {
          q: 'Een gat in een onderdeel wordt iets groter gemaakt, zodat het monteren makkelijker gaat. Oude en nieuwe delen passen en werken overal hetzelfde. Hoe leg je die wijziging meestal vast?',
          options: [
            'Met een nieuw artikelnummer, zodat je ze apart kunt opslaan',
            'Met een notitie bij de order, want het deel werkt nog hetzelfde',
            'Met een nieuwe revisie van de tekening, onder hetzelfde nummer',
            'Met een nieuw serienummer per deel met het grotere gat',
          ],
          answer: 'Met een nieuwe revisie van de tekening, onder hetzelfde nummer',
          why: 'Oud en nieuw zijn uitwisselbaar, dus het maakt niet uit welke van de twee iemand uit de bak pakt: één nummer is genoeg. Paste het nieuwe deel niet meer overal, dan kreeg het wel een nieuw nummer. Met alleen een notitie maakt de volgende leverancier weer het oude gat.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Van verzoek tot revisie',
          model: { id: 'eng.drawings.change.steps', after: 0 },
          teach: [
            'Een tekeningwijziging loopt in stappen. Een ECR (engineering change request, wijzigingsverzoek) vraagt erom. Die wordt beoordeeld op kosten, voorraad en risico. Een ECN (engineering change notice, ook ECO) keurt hem goed: wat verandert er, waarom en vanaf wanneer.\n\nDan komt de nieuwe revisie vrij in het PDM-systeem en vervalt de oude. Statussen zijn meestal: in bewerking, in review, vrijgegeven, vervallen. Alleen vrijgegeven tekeningen horen op de vloer.',
          ],
          why: [
            'Wie een wijziging vraagt, is niet degene die beslist. Een verzoek wordt eerst beoordeeld op wat het kost en raakt, en pas daarna goedgekeurd. Zo is er op elk moment één vrijgegeven versie.',
          ],
          simpler: [
            'Denk aan een aanvraag voor een nieuwe laptop op je werk. Je dient hem in, je leidinggevende beoordeelt wat het kost en of het nodig is, en pas na goedkeuring mag je kopen. Zo gaat een tekeningwijziging ook: eerst een verzoek, dan beoordeling en goedkeuring, en pas daarna geldt de nieuwe tekening.',
          ],
          ask: ['r4'],
        },
        {
          id: 'effectivity',
          title: 'Ingangsmoment en nummer',
          teach: [
            'Het ingangsmoment (effectivity) zegt vanaf wanneer een wijziging geldt: vanaf een datum, een serienummer, een batch, of “eerst voorraad opmaken”. Bij een veiligheids-, passings- of klantprobleem geldt hij direct; is de wijziging alleen een gemak, dan kan de oude voorraad nog op.\n\nUitwisselbaarheid bepaalt het nummer. Past het nieuwe deel nog overal waar het oude zat, met dezelfde vorm, passing en functie, dan is de gangbare regel een nieuwe revisieletter. Zo niet, dan krijgt het een nieuw artikelnummer, anders raken oude en nieuwe delen gemengd in het magazijn.',
          ],
          why: [
            'Op de vloer liggen oude delen, in het magazijn en in het onderhanden werk. Het ingangsmoment zegt voor welke delen de nieuwe versie geldt. Past het nieuwe deel niet overal, dan zou één nummer twee delen betekenen.',
          ],
          simpler: [
            'Denk aan zakken voor een stofzuiger. Past de nieuwe versie nog in alle oude stofzuigers, dan blijft het dezelfde zak met een nieuwe versie. Past de nieuwe versie niet meer in de oude stofzuigers, dan krijgt de zak een nieuwe naam en nummer, anders koopt iemand de verkeerde. Het ingangsmoment zegt vanaf wanneer de nieuwe versie telt.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'model',
          title: '3D-model en eerste artikel',
          teach: [
            'Modelgebaseerde definitie (model-based definition, MBD): het 3D-model draagt de maten, toleranties en opmerkingen als PMI (product and manufacturing information); ASME Y14.41 en ISO 16792 beschrijven hoe. Een CMM-programma kan de PMI direct inlezen, zonder overtypen.\n\nMaar de vloer wil vaak nog een 2D-print. Spreken model en tekening elkaar tegen, dan moet het bedrijf hebben vastgelegd welke leidend is, de master. Vraag welke.',
            'Een eerste-artikelinspectie (first article inspection, FAI) meet de eerste delen tegen elk kenmerk op de tekening. Elk kenmerk krijgt een nummer in een ballonnetje op een kopie, de geballonde tekening, en een regel in het rapport. De luchtvaart gebruikt daarvoor AS9102; de auto-industrie doet het binnen PPAP, de goedkeuringsprocedure voor serieonderdelen.\n\nNa een revisie meet een delta-FAI alleen wat veranderd is, niet het hele deel opnieuw.',
          ],
          why: [
            'Een model met alle eisen is één bron voor machines en software. Een CMM leest de eisen direct, zonder overtypen. Staan model en tekening er allebei, dan kunnen ze elkaar tegenspreken, dus één moet leidend zijn.',
            'Het eerste deel toont of de hele keten werkt: tekening, programma en gereedschap. Daarom meet je het volledig en nummer je elk kenmerk. Na een kleine wijziging is de rest gelijk, dus meet je alleen het verschil.',
          ],
          simpler: [
            'Denk aan een pakket met een streepjescode die de scanner in het depot inleest, zodat niemand het adres hoeft over te typen. Zit er ook een handgeschreven etiket op met een ander adres, dan moet je weten welk adres geldt.',
            'Denk aan een drukker die de eerste proefdruk van een boek bekijkt. Alle pagina’s worden nagelopen en afgevinkt. Is er later alleen een hoofdstuk herschreven, dan hoeft alleen dat hoofdstuk opnieuw nagelopen te worden.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'default',
          title: 'Het ingangsmoment is een besluit',
          teach: [
            'De gebruikelijke fout: de ECN zegt “direct”, maar er liggen 3.000 oude delen in het magazijn, in het onderhanden werk en bij de leverancier, die nog de oude revisie heeft. Engineers willen wijzigingen snel; planners willen ze goedkoop. Allebei hebben ze gelijk, dus het ingangsmoment is een besluit, geen standaardinstelling.\n\nEen scherpe vraag: wat is het ingangsmoment van deze wijziging, en wie heeft voorraad, onderhanden werk en de tekening bij de leverancier gecheckt?',
          ],
          why: [
            'Een wijziging gaat op papier in, maar de delen liggen al ergens. Zolang er oude delen zijn, gaat de wijziging in de praktijk later in. Het ingangsmoment kiest wat er met die oude delen gebeurt.',
          ],
          simpler: [
            'Denk aan een sportclub die een nieuwe regel invoert terwijl er nog leden rondlopen met een pasje van de oude regel. Het besluit is niet alleen dat de regel nieuw is, maar vanaf wanneer ze geldt en wat er met de oude pasjes gebeurt.',
          ],
          example: {
            kind: 'faded',
            text: 'ECN 2025-118 brengt beugel 4711-203 van rev C naar rev D: gat Ø9 wordt Ø9,5, zodat de montage makkelijker gaat. Het deel blijft uitwisselbaar. Er liggen 2.400 oude beugels in het magazijn en het onderhanden werk, en de lijn gebruikt er 400 per week: dat is zes weken voorraad. De ECN stelt als ingangsmoment voor: “voorraad opmaken”.',
            ask: 'Is “voorraad opmaken” hier een goede keuze, en wat moet er verder gebeuren?',
            reveal: 'Ja. Rev C werkt nog, hij maakt de montage alleen lastiger, dus zes weken oude beugels opmaken kost niets extra.\n\nWel moet de oude voorraad duidelijk als “opmaken” gemarkeerd zijn, en moet het magazijn geen rev C meer bijbestellen. Anders is de nieuwe revisie over zes weken nog steeds niet aan de lijn.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Ingangsmoment is ‘opmaken’. Prima, maar wie heeft het de leverancier verteld? Want hun volgende batch wordt nog op rev C gesneden.”',
      recall: [
        {
          q: 'Een beugel in een hijswerktuig blijkt te kunnen breken. De tekening is verbeterd. In het magazijn liggen nog 200 beugels van de oude versie. Wat doe je daarmee?',
          options: [
            'Eerst opmaken, want weggooien kost te veel geld',
            'Gebruiken tot de volgende serie, zodat de lijn doorloopt',
            'Meteen blokkeren, en daarna herstellen of weggooien',
            'Een jaar gebruiken, zodat de leverancier tijd krijgt',
          ],
          answer: 'Meteen blokkeren, en daarna herstellen of weggooien',
          why: 'Als een beugel breekt, kan iemand gewond raken. Geen oude beugel mag dus nog de vloer op. Voorraad opmaken is alleen een goed idee als de oude versie nog veilig werkt.',
        },
        {
          q: 'Een goedgekeurd wijzigingsbericht (ECN) zegt dat een deel per direct verandert, omdat het oude kan lekken. De nieuwe tekening staat in het systeem, maar er is nog niets nieuws gemaakt. Er bestaan 3.000 oude delen. Wat vraag je het eerst?',
          options: [
            'Wie heeft het wijzigingsverzoek beoordeeld?',
            'Wie weet waar die oude delen nu overal liggen?',
            'Wie gaat het eerste nieuwe deel nameten?',
            'Wie heeft de oude tekening laten vervallen?',
          ],
          answer: 'Wie weet waar die oude delen nu overal liggen?',
          why: '“Direct” werkt pas als je de oude delen vindt en tegenhoudt: in het magazijn, in het werk dat al loopt en bij de leverancier. Anders gaan er vandaag nog lekkende delen naar de klant. Nameten komt als er nieuwe zijn. De beoordeling en de tekening zijn al geregeld.',
        },
        {
          q: 'Een meetmachine keurt onderdelen. Nu typt iemand de eisen van de tekening over in het meetprogramma. Voortaan moet het programma ze zelf uit het 3D-bestand halen. Hoe moeten de eisen dan in dat bestand staan?',
          options: [
            'Als gegevens die vastzitten aan de vlakken en gaten',
            'Als tekening in pdf die bij het model is gevoegd',
            'Als tekst in het opmerkingenveld van het model',
            'Als lijst met meetpunten in de volgorde van meten',
          ],
          answer: 'Als gegevens die vastzitten aan de vlakken en gaten',
          why: 'Het programma moet weten welke tolerantie bij welk gat hoort. Dat kan als de eis in het model aan dat gat vastzit; dit heet PMI. Een pdf of een tekstveld kan een mens lezen, maar dan moet er alsnog iemand overtypen. Een lijst met meetpunten zegt waar je meet, niet wat er mag.',
        },
        {
          q: 'Een nieuwe tekening staat in het systeem op “in review”. Twee collega’s moeten hem nakijken. De eerste is klaar en vond niets. De productie heeft vandaag tijd over en wil beginnen. Wat zeg je?',
          options: [
            'Begin maar, want de eerste collega vond geen fouten',
            'Maak vast één stuk, dan zien we of de tekening klopt',
            'Wacht tot de klant de tekening ook heeft gezien',
            'Wacht tot de tekening in het systeem is vrijgegeven',
          ],
          answer: 'Wacht tot de tekening in het systeem is vrijgegeven',
          why: 'De tweede collega kan nog een fout vinden, en dan verandert de tekening. Wat al gemaakt is, klopt dan niet meer. Een proefstuk laat zien of je het kunt maken, niet of de maten goed zijn. Vrijgegeven betekent: gecontroleerd en goedgekeurd. Vraag de tweede collega dus of het vandaag kan.',
        },
        {
          kind: 'match',
          q: 'Een fabriek wil een groter gat in een beugel. Dat gaat in vier stappen. Wat gebeurt er in welke stap?',
          pairs: [
            ['Verzoek', 'Een monteur schrijft op dat de bout te krap past'],
            ['Beoordeling', 'Een team telt hoeveel oude beugels er nog liggen'],
            ['Goedkeuring', 'Er is besloten: vanaf 1 maart geldt het grotere gat'],
            ['Nieuwe revisie', 'Rev C staat in het systeem en rev B is vervallen'],
          ],
          why: 'Het verzoek heet vaak ECR en de goedkeuring ECN. De voorraad telt al mee vóór het besluit, want oude beugels kosten geld als ze niet meer mogen. Pas na de goedkeuring komt de tekening vrij. Anders bouwt iemand iets wat niemand heeft goedgekeurd.',
        },
      ],
      practice: [
        {
          q: 'De tekening van een deel is gewijzigd: één gat zit op een andere plek. Je meet het eerste nieuwe product na, als bewijs voor de klant. Hoe pak je dat aan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Eén product meten en daarmee de hele serie goedkeuren',
            'Op een kopie van de tekening elke eis een nummer geven',
            'De maten met een tolerantie onder 0,1 mm meten, de rest niet',
            'Opnieuw meten wat door de wijziging anders kan zijn',
          ],
          answers: [
            'Op een kopie van de tekening elke eis een nummer geven',
            'Opnieuw meten wat door de wijziging anders kan zijn',
          ],
          why: 'Dit heet een eerste-artikelinspectie. Met de nummers zie je dat elke eis een meting heeft gekregen. Eén product zegt nog niets over de hele serie, en ook een ruime maat kan fout zijn. Wat door de wijziging niet veranderd kan zijn, is al eerder bewezen.',
        },
      ],
      situation: {
        scene: 'Bij een machinebouwer kreeg een klant dit kwartaal drie keer machines met onderdelen van een oude revisie. Engineering zegt: “Wij geven wijzigingen op tijd vrij; productie volgt niet.”',
        ask: 'Wat vraag je?',
        model: 'Voor die drie gevallen: welk ingangsmoment stond er in de ECN, en wie checkte voorraad, onderhanden werk en de leverancier? Veranderden de ERP-stuklijst en de tekening bij de leverancier op dezelfde dag als het PDM? Laten we het wijzigingsproces in kaart brengen, van ECR tot het eerste nieuwe deel aan de lijn, en kijken waar de oude revisie doorlekt.',
        rubric: [
          'Vraagt naar het ingangsmoment in elke ECN',
          'Checkt voorraad, onderhanden werk, ERP-stuklijst en leverancier, niet alleen het PDM',
          'Stelt voor het wijzigingsproces van begin tot eind in kaart te brengen',
        ],
      },
      sayIt: 'Leg een operations manager in 60 seconden uit wat een ingangsmoment is en waarom “direct” op een ECN zelden direct is.',
      terms: [
        { term: 'ECN', def: 'Engineering change notice: de goedgekeurde wijziging, met wat, waarom en vanaf wanneer; ook ECO genoemd.' },
        { term: 'Ingangsmoment', def: 'Vanaf wanneer een wijziging geldt: een datum, een serienummer, een batch, of nadat oude voorraad op is.' },
        { term: 'Uitwisselbaarheid', def: 'Of een nieuw deel overal past waar het oude zat, met dezelfde vorm, passing en functie.' },
        { term: 'PMI', def: 'Product and manufacturing information: maten, toleranties en opmerkingen in het 3D-model.' },
        { term: 'Eerste-artikelinspectie', def: 'De eerste delen meten tegen elk kenmerk op de tekening, genummerd op een geballonde tekening. Kort: FAI.' },
      ],
    },
    // Onderwerp: Toleranties en GD&T
    {
      id: 'eng.drawings.dims',
      gist: 'Een tolerantie staat als ±, eenzijdig, grensmaten of passingscode; een maat zonder tolerantie valt onder de algemene tolerantie (ISO 2768) in de stempel.',
      title: 'Maten en tolerantieaanduidingen lezen',
      pre: [
        {
          q: 'Een maat op een tekening staat tussen haakjes: (25). Wat betekent dat?',
          options: [
            'Een referentiemaat, alleen ter informatie',
            'De maat is optioneel: de maker mag hem aanpassen',
            'Hij staat in inches in plaats van millimeters',
            'Zijn tolerantie is twee keer de algemene tolerantie',
          ],
          answer: 'Een referentiemaat, alleen ter informatie',
          why: 'De haakjes zeggen: deze maat kun je ook uitrekenen uit de andere maten. Hij staat er om te helpen, en niemand keurt erop. Zou hij wel meetellen, dan had je twee eisen voor hetzelfde stuk.',
        },
      ],
      parts: [
        {
          id: 'writing',
          title: 'Maten en toleranties lezen',
          teach: [
            'Een maat is een getal op een maatlijn, in mm tenzij de tekening iets anders zegt. Een symbool ervoor zegt wat hij meet: Ø een diameter, R een straal, SØ een boldiameter, □ een vierkant, M een schroefdraad.\n\nEen getal tussen haakjes, zoals (25), is een referentiemaat (reference dimension): hij volgt uit andere maten en is alleen ter informatie. Een getal in een kadertje is een exacte maat zonder eigen ±: de tolerantie staat dan elders.',
            'Een tolerantie kan op vier manieren staan. Symmetrisch: 50 ±0,1. Eenzijdig of ongelijk: 10 +0,1/0, of 30 +0,2/−0,1. Als grensmaten (limit dimensions), de grootste boven de kleinste: 10,2 boven 10,0. Of als passingscode zoals Ø20 H7.\n\nEen maat zonder een van deze valt onder de algemene tolerantie in de stempel. Bij een passingscode is een hoofdletter een gattolerantie en een kleine letter een astolerantie.',
          ],
          why: [
            'Een tekening heeft per maat maar één plek, dus elk symbool moet zeggen wat het getal meet. Een referentiemaat staat er alleen ter lezing en volgt uit andere maten. Kreeg hij ook een tolerantie, dan kon die de rest tegenspreken.',
            'Een maat kan nooit exact gemaakt worden, dus de tekening zegt hoeveel hij mag afwijken. Dat kan symmetrisch, eenzijdig of met grensmaten. Een passingscode is kortschrift voor een gat of as met een standaardtolerantie.',
          ],
          simpler: [
            'Denk aan het maatlabel in een broek met een getal voor de taille en een getal voor de lengte. Alleen de plek vertelt wat een getal meet. Zo vertelt het symbool voor een maat of die een diameter, een straal of een schroefdraad aangeeft. Een getal tussen haakjes is slechts ter informatie.',
            'Denk aan een sleutel in een slot. De sleutel hoeft niet exact de maat van het slot te hebben, maar mag niet te dik zijn en niet te dun. Een tolerantie zegt hoeveel te dik of te dun nog kan. Je schrijft dat met plus en min, of met een bovengrens en een ondergrens.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'general',
          title: 'De algemene tolerantie',
          teach: [
            'Voor maten zonder eigen tolerantie geldt een algemene tolerantie, in klassen: f (fijn), m (middel), c (grof) en v (zeer grof). De norm heet ISO 2768-1. In de stempel staat dan bijvoorbeeld “ISO 2768-m”: klasse m. Hoe groter de maat, hoe ruimer de tolerantie.\n\nBij klasse m mag een ongetolereerde maat van 80 mm tussen 79,7 en 80,3 mm liggen. Klasse f is nauwer, klasse c ruimer.',
          ],
          why: [
            'Een tekening heeft veel maten, en niet elke maat past een eigen tolerantie. Eén regel voor alle maten zonder tolerantie scheelt schrijfwerk. Hij is ruimer bij grote maten, want een groot onderdeel is minder precies te maken.',
          ],
          simpler: [
            'Denk aan de standaardinstelling van een app. Alles werkt volgens die instelling, tenzij je bij een onderdeel iets anders instelt. De algemene tolerantie is zo’n standaard: ze geldt voor elke maat zonder eigen tolerantie. Grote maten krijgen meer ruimte, omdat een groot onderdeel moeilijker precies te maken is.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'chain',
          title: 'Ketting of basis',
          teach: [
            'Hoe de maten zijn opgezet, doet ertoe. Kettingmaatvoering (chain dimensioning) zet elke maat vanaf het vorige kenmerk, dus de toleranties tellen op langs de ketting. Parallelle maatvoering (baseline dimensioning) zet elke maat vanaf één rand, dus elke maat blijft los.\n\nDrie gaten in een ketting op 40 ±0,1 zetten het derde gat op 120 van de rand op ±0,3 worst case; vanaf één basis ±0,1.',
          ],
          why: [
            'In een ketting begint elke maat bij het vorige gat, dus de afwijkingen van alle stappen tellen mee bij het laatste. Vanaf één rand wijkt elk gat alleen af met zijn eigen tolerantie.',
          ],
          simpler: [
            'Denk aan het ophangen van planken aan een muur. Meet je elke plank vanaf de vorige, dan telt elke kleine afwijking mee bij de volgende, en zit de laatste plank er flink naast. Meet je steeds vanaf de hoek, dan heeft elke plank alleen zijn eigen kleine fout.',
          ],
          example: {
            kind: 'worked',
            text: 'Een stalen plaat, stempel “ISO 2768-m”. De lengte is 160 zonder tolerantie: klasse m, boven 120 tot en met 400, geeft ±0,5, dus 159,5 tot 160,5 mm. Een boring staat als Ø30 +0,1/0: 30,0 tot 30,1 mm.\n\nDrie gaten staan in een ketting vanaf de linkerrand: 40, 40, 40, elk ±0,1. Worst case zit het derde gat op 120 ±0,3 van de rand. Dat gat moet op een pen van het tegenstuk passen, dus de ontwerper kiest parallelle maatvoering: 40, 80 en 120, elk ±0,1 vanaf de rand.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'fits',
          title: 'Passingen en tekenfouten',
          model: { id: 'eng.drawings.dims.fits', after: 0 },
          teach: [
            'Een passingscode heeft twee delen, gat en as. Bij H7/g6 schuift de as in het gat; bij H7/p6 moet hij erin geperst worden.\n\nDe gebruikelijke tekeningfouten zijn een ontbrekende maat, zodat iemand op de print gaat meten, of een maat die twee keer staat met verschillende waarden. Een scherpe vraag: welke maat is functioneel, en is hij vanaf de juiste rand getolereerd?',
          ],
          why: [
            'Een gat en een as passen door hun toleranties. Bij H7/g6 is de as altijd iets kleiner dan het gat, bij H7/p6 iets groter. Dubbele of ontbrekende maten laten de maker raden, of gaan meten op de print.',
          ],
          simpler: [
            'Denk aan een puzzelstuk dat net iets te groot is: het moet erin worden gedrukt. Is het iets kleiner, dan valt het er los in. Zo bepalen de toleranties van gat en as of een as schuift of vastzit. Staat er een maat niet op, dan gaat iemand meten op de print.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet die gaten niet in een ketting, maatvoer ze allemaal vanaf referentierand A. Anders loopt de laatste drie tiende weg.”',
      recall: [
        {
          q: 'Op een tekening staan twee maten zonder tolerantie: 20 mm en 200 mm. In het vak met gegevens staat dat voor zulke maten klasse m geldt. Wat zegt dat over hoeveel ze mogen afwijken?',
          options: [
            'Allebei evenveel, want er geldt voor de tekening één klasse',
            'De 20 mm meer, want een kleine maat is lastiger te meten',
            'De 200 mm meer, want een grote maat krijgt meer ruimte',
            'Zoveel als de maker wil, want er staat geen tolerantie bij',
          ],
          answer: 'De 200 mm meer, want een grote maat krijgt meer ruimte',
          why: 'Een lange maat is lastiger net zo nauwkeurig te maken als een korte. Daarom groeit de ruimte mee: in klasse m, de middelste klasse, is het ±0,2 mm bij 20 mm en ±0,5 mm bij 200 mm.',
        },
        {
          q: 'Een as is in een ketting van vier stappen gemaatvoerd, elk ±0,05, en de totale lengte staat er zelf niet bij. Hoe ver kan de totale lengte in het slechtste geval ernaast zitten?',
          options: [
            'Hooguit ±0,05, de tolerantie van één stap',
            'Meer dan ±0,05, omdat de toleranties van de stappen oplopen',
            'Minder dan ±0,05, omdat de toleranties van de stappen elkaar deels opheffen',
            'Die volgt uit de algemene tolerantie in de stempel',
          ],
          answer: 'Meer dan ±0,05, omdat de toleranties van de stappen oplopen',
          why: 'Elke stap brengt een eigen afwijking mee, dus in het slechtste geval lopen ze op: vier stappen van ±0,05 geven ±0,2 op het totaal. Vanaf één rand houdt elke plek alleen zijn eigen tolerantie.',
        },
        {
          q: 'Alle gaten zijn gemaatvoerd vanaf één rand. De ontwerper verandert de plek van gat 3. Wat gebeurt er met gat 4?',
          options: [
            'Het schuift mee met gat 3, omdat het daar vandaan gemeten wordt',
            'De tolerantie wordt ruimer, omdat gat 3 veranderd is',
            'Niets: het wordt vanaf de rand gemeten, dus alleen gat 3 verplaatst',
            'Het moet eerst opnieuw vanaf gat 3 gemaatvoerd worden',
          ],
          answer: 'Niets: het wordt vanaf de rand gemeten, dus alleen gat 3 verplaatst',
          why: 'Vanaf één rand is elke plek een eigen maat, dus verandert er één, dan blijven de andere liggen. In een ketting zouden alle latere gaten meeschuiven.',
        },
        {
          q: 'Een as en een gat passen in elkaar. Bij het ene staat op de tekening “Ø20 H7”, bij het andere “Ø20 g6”. Waaraan zie je welke van de twee het gat is?',
          options: ['Aan het cijfer 7, want een gat krijgt de ruimste tolerantie', 'Aan het teken Ø, want dat is de maat van een gat', 'Aan de maat 20, want die staat bij een gat vooraan', 'Aan de hoofdletter H, want die hoort bij een gat'],
          answer: 'Aan de hoofdletter H, want die hoort bij een gat',
          why: 'Een gat krijgt een hoofdletter, een as een kleine letter. De letter zegt waar de toegestane maten liggen, het cijfer hoe krap ze zijn. H7 om g6 schuift net in elkaar.',
        },
        {
          q: 'Een maat staat twee keer op de tekening, met twee verschillende waarden. Wat is de beste eerste stap?',
          options: [
            'De tekenkamer vragen welke waarde klopt',
            'De ruimste van de twee waarden aanhouden',
            'Op de print meten en zelf een waarde kiezen',
            'Het gemiddelde van de twee waarden nemen',
          ],
          answer: 'De tekenkamer vragen welke waarde klopt',
          why: 'Een dubbele maat met twee waarden is een tekenfout. Alleen de tekenkamer weet welke maat functioneel is en welke waarde klopt; zelf de ruimste kiezen is ook gokken. Check ook altijd de eenheid: mm, tenzij de tekening iets anders zegt. In 1999 ging NASA’s onbemande Mars Climate Orbiter verloren doordat Engelse eenheden niet naar metrisch waren omgerekend.',
        },
      ],
      practice: [
        {
          q: 'Op een tekening staan vier maten in millimeters. Bij welke kun je aan de maat zelf zien dat er een eigen grens geldt voor hoeveel hij mag afwijken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['(25)', 'Ø20 H7', '160', '50 ±0,1'],
          answers: ['Ø20 H7', '50 ±0,1'],
          why: 'Bij 50 ±0,1 staat de grens er gewoon achter. Bij Ø20 H7 is H7 een code: in een tabel vind je de grens. Bij 160 staat niets, dus daar geldt de algemene regel van de tekening. Haakjes betekenen: alleen ter informatie.',
        },
        {
          q: 'Voor maten zonder eigen tolerantie kiest een tekening één van vier klassen. De letters staan voor Engelse woorden, zoals fine en coarse. Zet ze van de minste naar de meeste ruimte om af te wijken.',
          kind: 'order',
          items: ['Klasse f', 'Klasse m', 'Klasse c', 'Klasse v'],
          why: 'De f is van fine (fijn), de m van medium, de c van coarse (grof) en de v van very coarse. Een fijne klasse kost meer: de maker moet langzamer werken en vaker meten. Kies hem dus alleen waar het nodig is.',
        },
      ],
      situation: {
        scene: 'Bij een plaatbewerker keurt de klant vaak delen af op de positie van het laatste gat in een rij, terwijl elke losse maat goed meet.',
        ask: 'Waar kijk je naar op de tekening?',
        model: 'Laten we kijken hoe de gaten gemaatvoerd zijn. Staan ze in een ketting, dan kan elke stap binnen tolerantie zijn terwijl het laatste gat niet meer op het tegenstuk past. Welke maat telt echt voor de klant: de positie vanaf één rand, of de steek? Als het de positie is, zou ik de klant vragen of de tekening naar parallelle maatvoering kan.',
        rubric: [
          'Checkt kettingmaatvoering tegenover parallelle maatvoering',
          'Legt uit hoe toleranties in een ketting optellen',
          'Vraagt welke maat functioneel is en stelt een tekeningwijziging voor',
        ],
      },
      sayIt: 'Leg een operator in 60 seconden de vier manieren uit waarop een tolerantie kan staan, en wat er geldt als een maat er geen heeft.',
      terms: [
        { term: 'Referentiemaat', def: 'Een maat tussen haakjes die uit andere maten volgt; alleen ter informatie, niet gecontroleerd.' },
        { term: 'Grensmaten', def: 'Een tolerantie geschreven als de grootste en kleinste maat, boven elkaar.' },
        { term: 'ISO 2768-1', def: 'De norm voor algemene toleranties op lengtes en hoeken, in klassen f, m, c en v.' },
        { term: 'Kettingmaatvoering', def: 'Elke maat vanaf het vorige kenmerk, zodat toleranties langs de ketting optellen.' },
        { term: 'Parallelle maatvoering', def: 'Elke maat vanaf één rand of referentie, zodat elke tolerantie los blijft.' },
      ],
    },
    {
      id: 'eng.drawings.gdt',
      gist: 'Een ±-tolerantie bepaalt alleen de maat; GD&T voegt vorm en plaats toe via een tolerantiekader en referentievlakken, waarvan de volgorde telt.',
      title: 'Toleranties op tekening en GD&T',
      pre: [
        {
          q: 'Op een tekening staat Ø0,2 mm bij de plek van een gat. Dat is het gebied waarin het midden van het gat moet liggen. Welke vorm heeft dat gebied?',
          hint: 'Let op het teken vóór de 0,2. Waar kom je dat teken verder tegen op een tekening?',
          options: ['Een vierkant van 0,2 bij 0,2 mm', 'Een rondje van 0,2 mm groot', 'Een strook, een zone van 0,2 mm breed', 'Een rechthoek van 0,1 bij 0,2 mm'],
          answer: 'Een rondje van 0,2 mm groot',
          why: 'Het teken Ø betekent diameter, dus het gebied is rond. Dat past bij een bout in een gat: die kan naar alle kanten evenveel schuiven. Het midden mag dus hooguit 0,1 mm van de ideale plek liggen.',
        },
      ],
      parts: [
        {
          id: 'frame',
          title: 'Maat, vorm en plaats',
          model: { id: 'eng.drawings.gdt.frame', after: 0 },
          teach: [
            'Een ±-tolerantie, hoeveel een maat mag afwijken, bepaalt de maat. Niet de vorm (vlak, rond, recht), en ook niet waar kenmerken (features) ten opzichte van elkaar zitten.\n\nGD&T (vorm- en plaatstoleranties; in Europa volgens ISO, in de VS volgens ASME) voegt dat toe, in een tolerantiekader: een vakje met een symbool, een tolerantie en de referenties waar het naar verwijst.',
          ],
          why: [
            'Een ±-tolerantie meet alleen een afstand tussen twee punten. Vorm en plaats zijn geen afstand, dus daar hoort een eigen tolerantie bij, met een zone en een referentie om vanaf te meten.',
          ],
          simpler: [
            'Denk aan een schilderij dat je ophangt. De lijst kan precies de goede maat hebben en toch scheef hangen of op de verkeerde plek. Een maattolerantie controleert alleen de lijst. GD&T controleert ook hoe recht het hangt en waar.',
          ],
          ask: ['r4'],
        },
        {
          id: 'datum',
          title: 'Referentievlakken',
          teach: [
            'Een referentievlak (datum) is een vlak of kenmerk waar het onderdeel op gepositioneerd wordt, aangeduid met een driehoekje en een letter. Denk aan de hoek van een kamer.\n\nPrimair A: het onderdeel ligt erop (drie punten). Secundair B: het wordt ertegenaan geduwd (twee punten). Tertiair C: één punt. De volgorde telt, want zo zit het onderdeel in de opspanning en op de CMM, de 3D-meetmachine die het onderdeel met een taster aftast en posities berekent.',
          ],
          why: [
            'Een onderdeel ligt pas vast als alle zes bewegingen weg zijn. Drie punten leggen het op een vlak, twee punten tegen een rand, een punt tegen een tweede rand. Een andere volgorde laat het anders liggen.',
          ],
          simpler: [
            'Denk aan een tegel die niet perfect vierkant is en die je in de hoek van een vloer legt. Leg de tegel plat op de vloer, druk hem tegen de ene muur en dan tegen de andere. Wissel je de twee muren om, dan ligt de tegel een fractie anders, omdat de tegel en de hoek niet perfect zijn.',
          ],
          ask: ['r1'],
        },
        {
          id: 'symbols',
          title: 'Symbolen in gewone taal',
          teach: [
            'De symbolen in gewone taal. Vlakheid: het vlak ligt tussen twee vlakken die 0,05 uit elkaar liggen. Haaksheid: haaks op een referentie. Evenwijdigheid: evenwijdig aan een referentie.\n\nEen positietolerantie: het hart van een gat binnen een ronde zone rond de exacte plek. Slag (runout): hoeveel een vlak slingert als het onderdeel om zijn as draait. Profiel: een vlak binnen een band rond de ideale vorm.',
          ],
          why: [
            'Elke tolerantie beschrijft een zone waarin het kenmerk moet liggen. Vlakheid is een band tussen twee vlakken, positie een ronde zone rond het exacte punt. Daarom heet het een zone en is het geen afstand tussen twee punten.',
          ],
          simpler: [
            'Denk aan een weiland met een hek. De koe mag overal binnen het hek lopen, maar niet erbuiten. Een tolerantie is zo’n hek: een band, een cirkel of een tunnel waarbinnen het kenmerk moet blijven. Het symbool zegt welke vorm het hek heeft.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'basic',
          title: 'Exacte maten en Ⓜ',
          teach: [
            'Een theoretisch exacte maat (basic dimension) staat in een kadertje: een exacte waarde zonder ±; de tolerantie staat in het tolerantiekader. Een ronde zone die precies om een vierkant van ±0,1 past (Ø0,28), heeft 57% meer oppervlak, dus meer delen die passen worden goedgekeurd.\n\nEen Ⓜ in het kader betekent maximum-materiaalvoorwaarde (MMC), de maat met het meeste materiaal: het kleinste gat. Naarmate het gat groter gemeten wordt, krijgt het bonustolerantie.',
            'De gebruikelijke fout: leverancier en klant meten vanaf verschillende referenties, en allebei hebben ze gelijk. Een kader met referenties in een andere volgorde geeft een ander onderdeel een andere uitkomst.\n\nEen scherpe vraag: waar liggen A, B en C op dit onderdeel, en hebben we in die volgorde uitgelijnd?',
          ],
          why: [
            'Een tolerantie meet je vanaf een exacte plek, dus die staat als exacte maat in een kadertje. Een gat dat groter uitvalt heeft meer speling voor de bout, en mag bij Ⓜ dus verder van zijn plek zitten.',
            'Een meting hangt af van hoe het onderdeel ligt. Beide partijen moeten dus op dezelfde referenties uitlijnen, in dezelfde volgorde, anders meet je een andere afwijking.',
          ],
          simpler: [
            'Denk aan een parkeervak met een auto erin. Is het vak veel breder dan de auto, dan maakt het weinig uit of de auto precies in het midden staat. Zo krijgt een gat dat groter uitvalt meer ruimte voor een fout in de plaats.',
            'Denk aan wandelaars die dezelfde afstand lopen, de ene gemeten vanaf de voordeur en de andere vanaf het hek. Allemaal meten ze goed en toch komen ze op een ander getal uit. Pas als ze afspreken waar ze beginnen, kunnen ze vergelijken.',
          ],
          example: {
            kind: 'worked',
            text: 'Een plaat heeft vier gaten Ø10,2 +0,1/0 voor M10-bouten, positie Ø0,3 Ⓜ ten opzichte van A B C. A is het ondervlak, B de lange zijkant, C de korte zijkant.\n\nEén gat staat theoretisch exact op 25 van B en 40 van C. De 3D-meetmachine meet het hart 0,12 ernaast in X en 0,09 in Y.\n\nSamengenomen is dat een positieafwijking van Ø0,30: precies op de grens. Maar het gat meet Ø10,25, 0,05 boven de kleinste maat, dus met Ⓜ krijgt het 0,05 bonus: toegestaan 0,35. Het onderdeel is goed.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Positie is nul-komma-drie op MMC naar A-B-C. Heb je vanaf de referenties gemeten, of vanaf de kant waar je toevallig tegenaan spande?”',
      recall: [
        {
          q: 'Het midden van een gat mag hooguit 0,09 mm van de ideale plek liggen, naar welke kant dan ook. Een meetmachine meldt: 0,06 mm te ver naar rechts en 0,08 mm te hoog. Beide getallen zijn kleiner dan 0,09. Waarom is het gat toch fout?',
          options: [
            'Omdat de machine de twee richtingen niet apart kan meten',
            'Omdat je de twee afwijkingen bij elkaar op moet tellen',
            'Omdat het schuin gemeten verder ligt dan elk getal apart',
            'Omdat een gat hoger mag liggen, maar niet naar rechts',
          ],
          answer: 'Omdat het schuin gemeten verder ligt dan elk getal apart',
          why: 'Het midden ligt 0,06 opzij én 0,08 omhoog. De rechte lijn van de ideale plek naar het midden loopt schuin en is 0,10 mm: langer dan elk van de twee. Gewoon optellen klopt niet, want je loopt niet eerst opzij en dan omhoog.',
        },
        {
          q: 'De plek van een gat wordt gemeten vanaf drie vlakken van het onderdeel. Op de tekening staan ze in de volgorde A, B, C. Wat betekent het dat A vooraan staat?',
          options: [
            'Vlak A is van het onderdeel het nauwkeurigst',
            'Tegen vlak A leg je het onderdeel het eerst',
            'In vlak A zit het gat dat je meet',
            'Vlak A wordt als laatste bewerkt',
          ],
          answer: 'Tegen vlak A leg je het onderdeel het eerst',
          why: 'Leg je het onderdeel eerst tegen A, dan ligt het stabiel op dat vlak. B en C bepalen daarna de rest. Begin je met een ander vlak, dan ligt een iets scheef onderdeel anders en meet je het gat op een andere plek.',
        },
        {
          q: 'Op een tekening staat bij een gat de maat 40 in een vierkant kader, zonder ± erbij. Wat betekent dat kader?',
          options: [
            'De maat is ter informatie, dus niemand controleert hem',
            'De maat is de ideale plek; de grens staat ergens anders',
            'Voor de maat geldt de algemene tolerantie van het blad',
            'De maat is een advies; de maker mag ervan afwijken',
          ],
          answer: 'De maat is de ideale plek; de grens staat ergens anders',
          why: 'Het kader om de maat zegt: dit is de ideale plek, reken vanaf hier. Hoeveel het gat ernaast mag zitten, staat ergens anders, in het tolerantiekader. Zo hoeft de afwijking maar op één plek te staan.',
        },
        {
          q: 'Bij veel eisen op een tekening vergelijk je een vlak of gat met een ander vlak, de referentie. Bij één van deze eisen is dat niet nodig. Welke is dat?',
          options: ['Dit gat zit op de juiste plek', 'Dit vlak staat haaks', 'Dit vlak loopt evenwijdig', 'Dit vlak is overal vlak'],
          answer: 'Dit vlak is overal vlak',
          why: 'Haaks en evenwijdig zijn altijd haaks of evenwijdig aan iets, en een plek meet je ergens vandaan. Of een tafelblad vlak is, zie je aan het blad zelf, ook als de tafel scheef staat.',
        },
        {
          q: 'Twee gaten hebben allebei de juiste diameter, maar het tweede zit 1 mm te ver van het eerste. Welke tolerantie had dat moeten afvangen?',
          options: [
            'Een positietolerantie met referenties',
            'Een ±-tolerantie op de diameter',
            'Een vlakheidstolerantie op het oppervlak',
            'Een tolerantie op de ruwheid van de wand',
          ],
          answer: 'Een positietolerantie met referenties',
          why: 'Een ±-tolerantie op de diameter zegt niets over waar het gat zit. Daarvoor is een positietolerantie nodig, die vanaf referenties meet.',
        },
      ],
      practice: [
        {
          q: 'Op de tekening van een draaiend deel staan vier eisen. Wat begrenst elke eis?',
          kind: 'match',
          pairs: [
            ['Vlakheid', 'Hoe groot de bulten en kuilen in een vlak zijn'],
            ['Haaksheid', 'Of een vlak recht op een ander vlak staat'],
            ['Positie', 'Waar het hart van een gat zit'],
            ['Slag', 'Hoeveel een vlak slingert als het deel draait'],
          ],
          why: 'Een vlak kan mooi vlak zijn en toch scheef staan: daarom zijn vlakheid en haaksheid twee eisen. De positie gaat over waar een gat zit. Slag zie je pas als je het deel ronddraait met een meetklok ertegen.',
        },
        {
          q: 'Het midden van een gat moest binnen een vierkantje vallen. De nieuwe tekening geeft een cirkel, die net om dat vierkantje heen past. Welke uitspraken kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een gat dat eerst goed was, is nu ook goed',
            'De cirkel is strenger bij de hoeken van het vierkantje',
            'Een deel van de gaten die eerst fout waren, is nu goed',
            'De cirkel is recht opzij krapper dan het vierkantje',
            'Een gat net naast het midden wordt nu afgekeurd',
          ],
          answers: ['Een gat dat eerst goed was, is nu ook goed', 'Een deel van de gaten die eerst fout waren, is nu goed'],
          why: 'Teken het maar: het vierkantje ligt helemaal in de cirkel, met de hoeken op de rand. Aan de vier zijden steekt de cirkel uit. Gaten die daar vallen, passen net zo goed om de bout, maar werden eerst voor niets afgekeurd.',
        },
      ],
      situation: {
        scene: 'Je bent bij een verspaner. Hun klant heeft een partij afgekeurd op gatpositie. De kwaliteitsengineer van de leverancier zegt: “Met onze schuifmaat is het goed, hun meetmachine zit ernaast.”',
        ask: 'Wat vraag je?',
        model: 'Hoe hebben jullie de positie gemeten: vanaf referenties A, B en C in die volgorde, zoals het kader zegt, of vanaf de kanten die makkelijk bereikbaar waren met de schuifmaat? Als de referenties verschillen, kunnen beide metingen kloppen en toch niet overeenkomen. Kunnen we twee delen meten zoals de klant dat doet, het liefst op een meetmachine met dezelfde uitlijning?',
        rubric: [
          'Vraagt hoe het onderdeel op de referenties is uitgelijnd',
          'Legt uit dat andere referenties andere uitkomsten geven',
          'Stelt voor een paar delen op de manier van de klant te meten',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat referenties en een positietolerantie zijn, en waarom je die niet met een schuifmaat controleert.',
      terms: [
        { term: 'Referentievlak', def: 'Datum: een vlak of as met een letter (A, B, C) waar je vanaf meet, in vaste volgorde.' },
        { term: 'Tolerantiekader', def: 'Het rijtje vakjes met symbool, tolerantiewaarde en referenties van een geometrisch kenmerk.' },
        { term: 'Positietolerantie', def: 'Het hart van een gat of pen ligt binnen een cilindertje rond de ideale plek.' },
        { term: 'Theoretisch exacte maat', def: 'Maat in een kader zonder ±; de tolerantie staat in een tolerantiekader.' },
        { term: 'MMC', def: 'Maximum material condition: kleinste gat of dikste as; op MMC geeft afwijking van die maat bonustolerantie.' },
        { term: 'CMM', def: '3D-meetmachine: meet punten in 3D ten opzichte van de referentievlakken.' },
      ],
    },
    {
      id: 'eng.drawings.gdtsymbols',
      gist: 'GD&T-symbolen vormen families: vorm, richting, plaats, slag en profiel; de waarde is de volle breedte van de tolerantiezone, met Ø een cilinder.',
      title: 'De GD&T-symbolen verdiept: vorm, slag en profiel',
      pre: [
        {
          q: 'Op een tekening staat bij een oppervlak een vlakheidstolerantie van 0,05 mm. Hoeveel hoogteverschil mag er hooguit zijn tussen het laagste en het hoogste punt?',
          options: [
            '0,10 mm, want een punt mag 0,05 omhoog en 0,05 omlaag',
            '0,025 mm, want je verdeelt het over twee kanten',
            'Zoveel als de tolerantie op de maat toestaat',
            '0,05 mm, want dat getal is de hele ruimte',
          ],
          answer: '0,05 mm, want dat getal is de hele ruimte',
          why: 'Stel je twee vlakke glasplaten voor, 0,05 mm uit elkaar. Het hele vlak moet daartussen passen. Dat getal is dus de volle ruimte, van de laagste tot de hoogste plek, en geen afwijking naar twee kanten.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'Families van symbolen',
          teach: [
            'ISO 1101 deelt de symbolen in families. Vorm, zonder referentie: vlakheid, rechtheid, rondheid, cilindriciteit. Richting, met referentie: haaksheid, evenwijdigheid, hoekzuiverheid. Plaats: positie, en in ISO ook concentriciteit en symmetrie. Slag: rondloop en totale slag. Profiel, van een lijn of een vlak, kan als vorm, richting of plaats werken.\n\nDe ASME-norm kent concentriciteit en symmetrie niet meer, zodat er 12 symbolen overblijven; ISO houdt ze. Oudere tekeningen dragen ze nog, en die lees je volgens de norm waarnaar ze getekend zijn.',
          ],
          why: [
            'Een tolerantie begrenst één soort afwijking: vorm, richting, plaats of slingeren. Vorm kijkt naar het kenmerk zelf, de rest naar een referentie. Profiel past in meer families, afhankelijk van hoe je het gebruikt.',
          ],
          simpler: [
            'Denk aan een gereedschapskist met laden. In een la ligt een soort gereedschap. Zo zijn de symbolen gegroepeerd per soort afwijking: de vorm van het kenmerk, de richting, de plaats en het slingeren. Wie de la kent, vindt het symbool.',
          ],
          ask: ['r4'],
        },
        {
          id: 'zones',
          title: 'De tolerantiezone',
          teach: [
            'De tolerantiezone (tolerance zone) is de ruimte waarin het kenmerk moet liggen. Een waarde met Ø ervoor betekent een cilinder, voor een as. Zonder Ø zijn het twee evenwijdige vlakken of lijnen. Rondheid ligt tussen twee cirkels met hetzelfde middelpunt; cilindriciteit tussen twee coaxiale cilinders.\n\nDe waarde is altijd de volle breedte: vlakheid 0,05 is een band van 0,05 breed, niet ±0,05.',
          ],
          why: [
            'Een tolerantie is een zone in de ruimte waarin het kenmerk moet blijven. Een as kan in elke richting afwijken, dus de zone is een cilinder; een vlak wijkt alleen opzij uit, dus de zone is een band.',
          ],
          simpler: [
            'Denk aan een bowlingbaan met goten. De bal moet binnen de goten blijven. Een tolerantiezone is zo’n baan voor het kenmerk. Een as mag in alle richtingen uitwijken en krijgt een ronde buis, een vlak krijgt een plat bandje, en de waarde is de volle breedte.',
          ],
          ask: ['r2'],
        },
        {
          id: 'runout',
          title: 'Slag meten',
          teach: [
            'Slag (runout) meet je met een meetklok, een meter met een wijzer, terwijl het deel om zijn referentie-as draait, vaak twee lagerzittingen samen A-B. Rondloop (circular runout) checkt elke doorsnede apart; totale slag (total runout) bestrijkt het hele vlak, en vangt dus ook een conus.\n\nDe uitkomst is de totale wijzeruitslag (full indicator movement, FIM): hoogste aflezing min laagste. Slag hangt direct samen met slingeren bij lagers en afdichtingen.',
          ],
          why: [
            'Een slingerende as draait niet om zijn eigen hartlijn. De meetklok volgt het oppervlak terwijl het onderdeel draait. Rondloop kijkt per doorsnede, totale slag over het hele vlak, en alleen die laatste ziet een conus.',
          ],
          simpler: [
            'Denk aan een fietswiel dat een beetje slingert. Hou je een vinger vlak bij de velg terwijl het wiel draait, dan voel je de speling. Een meetklok doet dat nauwkeurig. Kijk je alleen op die plek, dan mis je een wiel dat verderop slingert.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'profile',
          title: 'Profiel van een vlak',
          teach: [
            'Profieltolerantie van een vlak (profile of a surface): het vlak moet in een band rond de exacte CAD-vorm liggen, vastgelegd met theoretisch exacte maten. Met referenties legt hij ook de plaats vast; zonder alleen de vorm. Veel gebruikt bij gietstukken, plaatwerk en kunststof delen.\n\nEen profieltolerantie van 0,4 is een band van 0,4 breed, standaard 0,2 aan elke kant van de ideale vorm. Een toevoeging kan de band naar één kant schuiven: UZ in ISO, U in ASME.',
          ],
          why: [
            'Een gebogen vlak is niet met een lijn of afstand te beschrijven. Daarom geeft de tekening de ideale vorm en een band eromheen. Met referenties legt de band ook de plaats vast; zonder alleen de vorm.',
          ],
          simpler: [
            'Denk aan een sjabloon waarmee je een vorm uit karton knipt. Je knipwerk mag een klein stukje buiten of binnen de lijn vallen. Die strook rond de lijn is de band van het profiel, en de lijn zelf is de exacte vorm uit het CAD-model.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modifiers',
          title: 'Toevoegingen',
          teach: [
            'Toevoegingen (modifiers) veranderen de betekenis. Ⓜ geeft bonustolerantie op MMC; Ⓛ doet hetzelfde op minimum-materiaal (LMC), om een wanddikte te beschermen. Ⓔ is de ISO-enveloppe-eis. Ⓟ, de geprojecteerde tolerantiezone (projected tolerance zone), checkt de positie van een tapgat boven het oppervlak, waar de bout uitsteekt. Ⓕ betekent gemeten in vrije toestand, voor buigzame delen.\n\nEen scherpe vraag: hoe wordt dit kader gemeten, en is de opspanning op dezelfde referenties gebouwd?',
          ],
          why: [
            'Een tolerantie heeft een standaardbetekenis. Een toevoeging past die aan op het doel: Ⓜ geeft bonus voor een bout, Ⓛ beschermt een wand die niet te dun mag worden, Ⓟ checkt waar de bout het tegenstuk raakt.',
          ],
          simpler: [
            'Denk aan een kleermaker. Een standaardpak past op de meeste mensen, maar met een kleine aanpassing aan de mouw of de pijp zit het precies. Een toevoeging bij een tolerantie is zo’n aanpassing: de standaardbetekenis wordt toegesneden op wat het onderdeel moet doen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een pompas heeft twee lagerzittingen, samen referentie A-B. Het afdichtingsvlak, Ø40 h7, heeft totale slag 0,03 A-B. De controleur draait de as in V-blokken en beweegt de meetklok langs het afdichtingsvlak. De uitslag, de FIM, is 0,033 mm. Per doorsnede laat geen enkele cirkel meer dan 0,018 mm zien.',
            ask: 'Is de as goed, en waarom zou een check op rondloop hem hebben goedgekeurd?',
            reveal: 'Nee: 0,033 is meer dan de toegestane 0,03, dus afkeur.\n\nElke losse doorsnede blijft binnen 0,018, dus rondloop van 0,03 zou goed zijn. Het extra komt uit de verandering over de lengte: het vlak loopt conisch of is krom tussen de doorsneden. Totale slag ziet dat; een afdichting die erop loopt, ziet het ook.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat controleurs zeggen: “Elke doorsnede is goed, maar strijk er van begin tot eind langs en je krijgt drieëndertig micron. Totale slag, geen rondloop. Hij is af.”',
      recall: [
        {
          q: 'Je draait een as rond met een meetklok ertegen. De wijzer gaat heen en weer tussen een laagste en een hoogste waarde. Welk getal vergelijk je met de tolerantie?',
          options: [
            'De hoogste aflezing, want die is het slechtst',
            'Het gemiddelde van de laagste en de hoogste aflezing',
            'Het verschil tussen de hoogste en de laagste aflezing',
            'De laagste aflezing, want die ligt het dichtst bij nul',
          ],
          answer: 'Het verschil tussen de hoogste en de laagste aflezing',
          why: 'Een slingerende as geeft een heen-en-weer beweging van de wijzer. De tolerantie gaat over de totale uitslag, dus het verschil tussen hoogste en laagste aflezing.',
        },
        {
          q: 'Een gebogen vlak mag een beetje afwijken van zijn ideale vorm. De tekening geeft daarvoor een band van 0,6 mm (een vlakprofiel) en zegt niet aan welke kant. Hoeveel mag het vlak naar buiten en naar binnen afwijken?',
          options: [
            '0,6 mm naar buiten en 0,6 mm naar binnen',
            '0,6 mm naar binnen en 0 mm naar buiten',
            '0,6 mm naar buiten en 0 mm naar binnen',
            '0,3 mm naar buiten en 0,3 mm naar binnen',
          ],
          answer: '0,3 mm naar buiten en 0,3 mm naar binnen',
          why: 'Het getal is de hele breedte van de band, en die ligt standaard netjes verdeeld om de ideale vorm. Lees je 0,6 als “aan elke kant”, dan keur je delen goed die twee keer zo ver afwijken als mag.',
        },
        {
          q: 'Een gat hoort op één ideale plek te zitten. Het hart mag daar 0,1 mm naast liggen, naar elke kant. Samen is dat een rond gebied van 0,2 mm breed. Hoe zet je dat op de tekening?',
          options: [
            'Als eis aan de plaats, met Ø voor de 0,2',
            'Als eis aan de vlakheid, met ± voor de 0,2',
            'Als eis aan de omtrek van het deel, zonder Ø',
            'Als eis aan de evenwijdigheid, zonder Ø',
          ],
          answer: 'Als eis aan de plaats, met Ø voor de 0,2',
          why: 'Ø0,2 geeft een rond gebied: 0,1 mm naar alle kanten. Door de diepte van het gat heen is dat een dunne cilinder. Zonder Ø zou je een strook krijgen, dus maar in één richting een grens.',
        },
        {
          q: 'Een bout gaat door een dikke plaat en draait vast in een gat met schroefdraad (een tapgat) in het blok eronder. Bij de plek van dat gat staat Ⓟ op de tekening: controleer de plek niet in het gat, maar erboven. Waarom?',
          options: [
            'Omdat de meting anders de draad van het tapgat beschadigt',
            'Omdat een scheve bout de plaat raakt, niet het blok',
            'Omdat de bout dan in een dieper gat past',
            'Omdat het gat dan verder van zijn plek mag zitten',
          ],
          answer: 'Omdat een scheve bout de plaat raakt, niet het blok',
          why: 'Staat het schroefgat een beetje scheef, dan staat de bout dat ook. In het blok merk je er weinig van, maar hoe verder hij uitsteekt, hoe verder hij opzij komt. Daar moet hij door de plaat passen.',
        },
        {
          q: 'Op een tekening uit 1995 staat een symbool voor concentriciteit: twee cirkels die hetzelfde midden moeten hebben. Een collega zegt dat zijn nieuwe tekennorm dat symbool niet meer kent. Wat doe je?',
          options: [
            'Je slaat de eis over, want het symbool bestaat niet meer',
            'Je zet er zelf een nieuw symbool voor in de plaats',
            'Je keurt de tekening af, want het symbool is ongeldig',
            'Je leest het volgens de norm die op de tekening staat',
          ],
          answer: 'Je leest het volgens de norm die op de tekening staat',
          why: 'Een tekening blijft betekenen wat hij betekende toen hij gemaakt werd. De Amerikaanse norm heeft het symbool in 2018 geschrapt, maar ISO kent het nog. Vervang je het zelf, dan verander je misschien de eis.',
        },
      ],
      practice: [
        {
          q: 'Een tekening van een as geeft grenzen voor plaats en vorm. Soms staat er een Ø voor het getal. Je leest ook hoeveel de as mag slingeren als hij draait. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Wel een Ø voor het getal', 'Het toegestane gebied is een cilinder'],
            ['Geen Ø voor het getal', 'Het toegestane gebied is een strook of een laag'],
            ['Rondloop', 'Je meet het slingeren op elke plek apart'],
            ['Totale slag', 'Je meet het slingeren over het hele vlak samen'],
          ],
          why: 'Een as kan op elke plek apart mooi rondlopen en toch taps of krom zijn. Dat zie je pas als je het hele vlak in één keer langsloopt. Totale slag is daarom strenger dan rondloop.',
        },
        {
          q: 'Achter een tolerantie op een tekening staat soms een letter in een rondje. Die verandert hoe je de eis moet lezen. Bij welke letters klopt de uitleg? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ⓕ: het deel is gemeten met een vaste mal',
            'Ⓜ: een ruimer gat mag verder van zijn plek zitten',
            'Ⓟ: het kleinste gat krijgt de meeste tolerantie',
            'Ⓛ: er blijft genoeg wand over naast het gat',
            'Ⓔ: de hele pen moet binnen zijn grootste maat passen',
          ],
          answers: ['Ⓜ: een ruimer gat mag verder van zijn plek zitten', 'Ⓛ: er blijft genoeg wand over naast het gat', 'Ⓔ: de hele pen moet binnen zijn grootste maat passen'],
          why: 'Bij Ⓜ geeft een ruimer gat de bout speling, dus het mag verder ernaast zitten. Ⓛ kijkt juist naar het minste materiaal en bewaakt de wand. Ⓕ betekent: los gemeten, niet geklemd. Ⓟ betekent: gemeten waar de bout uitsteekt.',
        },
      ],
      situation: {
        scene: 'Een pompenfabrikant ziet afdichtingen binnen weken lekken. De assen zijn “goedgekeurd”. Je ziet dat de tekening totale slag 0,03 vraagt, maar het keuringsplan rondloop op drie doorsneden checkt.',
        ask: 'Wat vraag je?',
        model: 'Checkt het keuringsplan wat de tekening vraagt? Totale slag bestrijkt het hele afdichtingsvlak; drie rondloopchecks kunnen een conische of kromme as goedkeuren. Kunnen we tien assen van begin tot eind meten, ook een paar uit lekkende pompen, en vergelijken? Keuren ze af, dan verandert eerst het plan, en daarna kijken we waarom de assen afwijken.',
        rubric: [
          'Ziet het verschil tussen tekening (totaal) en keuringsplan (rondloop)',
          'Stelt voor echte assen te meten zoals de tekening vraagt',
          'Repareert eerst de keuring voordat het proces wordt aangepakt',
        ],
      },
      sayIt: 'Leg een controleur in 60 seconden het verschil uit tussen rondloop en totale slag, en waarom de tolerantie een volle band is en geen ±.',
      terms: [
        { term: 'Tolerantiezone', def: 'De ruimte waarin een kenmerk moet liggen: een band, een cilinder of twee cirkels, zo breed als de tolerantie.' },
        { term: 'Slag', def: 'Hoeveel een vlak beweegt op een meetklok terwijl het deel om zijn referentie-as draait; rondloop per doorsnede, totale slag over het vlak.' },
        { term: 'Totale wijzeruitslag', def: 'De hoogste aflezing van de meetklok min de laagste bij een slagmeting. Kort: FIM.' },
        { term: 'Profieltolerantie', def: 'Het vlak moet in een band rond de exacte CAD-vorm liggen, vastgelegd met theoretisch exacte maten.' },
        { term: 'Geprojecteerde tolerantiezone', def: 'Ⓟ: de positie van een tapgat gecheckt boven het oppervlak, waar de bout het tegenstuk raakt.' },
      ],
    },
    {
      id: 'eng.drawings.gps',
      gist: 'Eerste vraag bij een tekeninggeschil is welke regels gelden, ISO of ASME; dezelfde kromme pen krijgt onder beide een ander oordeel.',
      title: 'ISO tegenover ASME, en tekeninggeschillen beslechten',
      pre: [
        {
          q: 'Een pen moet Ø20 ±0,05 mm zijn. Overal waar je de dikte meet, klopt de maat, maar de pen is iets krom. De tekening volgt de ISO-normen en eist niets over recht zijn. Is de pen goed?',
          hint: 'De tekening noemt één eis. Voldoet de pen daaraan?',
          options: [
            'Nee, want een pen die niet recht is, is in ISO fout',
            'Nee, want de pen moet dan door een ring van 20,05 mm',
            'Ja, want de tekening eist iets van de maat, niet de vorm',
            'Dat weet je pas als een meetmachine de vorm heeft gemeten',
          ],
          answer: 'Ja, want de tekening eist iets van de maat, niet de vorm',
          why: 'In ISO gelden maat en vorm los van elkaar. Moet de pen ook recht zijn, dan zet je dat erbij, bijvoorbeeld met Ⓔ. In de Amerikaanse norm ASME zit die eis er standaard al in, dus daar kan dezelfde pen worden afgekeurd.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Welke regels gelden?',
          teach: [
            'Eerste vraag in elk geschil: welke regels gelden? De stempel hoort ISO 8015 te noemen (de ISO GPS-standaardregels) of ASME Y14.5 met de uitgave. Volgens ISO 8015:2011 roep je met één ISO GPS-norm het hele systeem aan.\n\nNoemt de tekening niets, dan gaan leverancier en klant elk uit van hun eigen regels, en daar begint het geschil.',
          ],
          why: [
            'Een tekening is pas eenduidig als vaststaat welke regels hem lezen. ISO en ASME hebben verschillende standaardregels, dus dezelfde tekening kan twee uitkomsten geven. Daarom hoort de stempel de norm te noemen.',
          ],
          simpler: [
            'Denk aan een bordspel dat je speelt met vrienden uit verschillende landen. Zonder afspraak speelt ieder volgens de eigen regels, en bij de eerste ruzie blijkt dat. Een goede tekening noemt daarom welke regels gelden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'envelope',
          title: 'Onafhankelijkheid of enveloppe',
          teach: [
            'Onafhankelijkheid tegenover enveloppe. ISO: maat en vorm staan los, tenzij Ⓔ, de enveloppe-eis (envelope requirement), is toegevoegd. ASME Rule #1: op de maximum-materiaalmaat moet de vorm perfect zijn.\n\nDezelfde kromme pen, twee oordelen. Een gaat-ring, een ring op de grootste toegestane maat, checkt de enveloppe; een micrometer checkt alleen de lokale maat. Het meetmiddel dat je kiest, bepaalt dus stilletjes welke regel je toepaste.',
          ],
          why: [
            'Bij onafhankelijkheid meet je de maat op elk punt apart; bij de enveloppe moet het hele onderdeel in een denkbeeldige maat passen. Een kromme pen kan op elk punt de goede dikte hebben en toch niet door de ring.',
          ],
          simpler: [
            'Denk aan een gebogen rietje dat je in een koker steekt. Meet je het rietje alleen op de dikte, dan is het goed. Moet het door de koker, dan past het niet. Hetzelfde rietje, twee regels, twee uitkomsten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'general',
          title: 'Algemene toleranties en uitgaven',
          teach: [
            'Algemene toleranties. ISO 2768-1, voor lengtes en hoeken, is nog geldig. ISO 2768-2, de algemene vorm- en plaatstoleranties achter de K in “ISO 2768-mK”, is in 2021 ingetrokken en vervangen door ISO 22081.\n\nVeel tekeningen zeggen nog mK, dus het contract moet vastleggen welke uitgave geldt. ASME heeft geen norm voor algemene toleranties; Amerikaanse stempels geven hun eigen, zoals “X.X ±0.1”.',
          ],
          why: [
            'Algemene toleranties staan in een norm, en een norm krijgt nieuwe uitgaven. Wordt een deel ingetrokken, dan verwijst de oude code naar iets wat niet meer bestaat. Daarom moet het contract zeggen welke uitgave geldt.',
          ],
          simpler: [
            'Denk aan een reisgids die al lang in de kast staat. De titel is hetzelfde, maar de adressen zijn veranderd. Een code als mK verwijst naar een uitgave van een norm. Staat niet vast welke, dan lees je misschien het oude boekje.',
          ],
          ask: ['r2'],
        },
        {
          id: 'measure',
          title: 'Het kader meten',
          teach: [
            'Het kader meten. Een CMM moet uitlijnen in de volgorde van de referenties. Een functioneel kaliber (functional gauge), een vast blok met pennen, checkt positie op MMC in één keer: zijn pen is de virtuele maat (virtual condition), de kleinste gatmaat min de positietolerantie.\n\nEn een beslisregel (decision rule): volgens ISO 14253-1 bewijst een leverancier conformiteit alleen met een meting binnen de spec, versmald met de meetonzekerheid, de veiligheidsband (guard band). Sinds 2017 is ruim 80% van die onzekerheid meestal genoeg.',
          ],
          why: [
            'Een kaliber bootst het slechtst toegestane geval na: zijn pen heeft de virtuele maat. Past het deel erop, dan is het goed. Elke meting heeft onzekerheid, en een beslisregel zegt wat je doet met een uitkomst vlak bij de grens.',
          ],
          simpler: [
            'Denk aan het metalen kader op een vliegveld waar je handbagage in moet passen. Past de tas erin, dan is die goed. Zit een tas er vlak op, dan twijfel je, want ook het kader is niet perfect. Daar helpt een afspraak over wat je dan doet.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'dispute',
          title: 'Een geschil beslechten',
          teach: [
            'Een geschil beslechten: spreek de norm en uitgave af, de referenties in volgorde, het kaliber of CMM-programma, en de beslisregel. Meet dan dezelfde drie tot vijf delen op beide manieren en vergelijk.\n\nIs de tolerantie echt te krap, verander hem dan netjes: een deviatie voor deze partij of een ECN voor de tekening, nooit een informeel “we accepteren het”. Een scherpe vraag: welke norm, welke referenties, welke beslisregel gebruiken we allebei?',
          ],
          why: [
            'Een geschil los je op door dezelfde meting te herhalen met gelijke regels. Blijft de tolerantie dan te krap, dan is dat een tekenprobleem, en dat los je op papier op, met een deviatie of een ECN.',
          ],
          simpler: [
            'Denk aan buren die hun gewicht op een andere weegschaal meten en ruzie krijgen over het getal. Ze lossen dat niet op door te roepen, maar door zich op dezelfde weegschaal te laten wegen en daar te kijken.',
          ],
          example: {
            kind: 'faded',
            text: 'Een plaat heeft gaten Ø10,2 +0,1/0 met positie Ø0,3 Ⓜ naar A B C. De klant checkt met een functioneel kaliber met een pen van Ø9,9, de leverancier met een CMM. Deel 1: gat Ø10,20, positieafwijking Ø0,32. Deel 2: gat Ø10,28, positieafwijking Ø0,36.',
            ask: 'Zijn de twee delen goed volgens de CMM, en volgens het kaliber?',
            reveal: 'Deel 1 is af: op de kleinste gatmaat is er geen bonus en is 0,30 toegestaan, dus 0,32 is te veel. De pen zou er ook niet in gaan.\n\nDeel 2 is goed: het gat is 0,08 groter dan zijn kleinste maat, dus is 0,38 toegestaan en past 0,36. De pen gaat erin. CMM en kaliber zijn het eens zodra beide Ⓜ toepassen.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Onze tekening zegt ISO 2768-mK, die van hen is ASME. Voordat we over microns ruziën: laten we eerst afspreken in welk regelboek we zitten.”',
      recall: [
        {
          q: 'Een pen is krom. Met een micrometer meet je de dikte op een paar plekken: goed. Maar de pen gaat niet door een ring die net zo groot is als zijn grootste toegestane maat. Welke eis controleert de ring, en de micrometer niet?',
          options: [
            'Dat de pen op de gemeten plekken dik genoeg is',
            'Dat de pen als geheel nergens buiten zijn maat komt',
            'Dat de pen los gemeten is, zonder hem vast te klemmen',
            'Dat de maat van de pen aan één kant afwijkt',
          ],
          answer: 'Dat de pen als geheel nergens buiten zijn maat komt',
          why: 'Een kromme pen neemt meer ruimte in dan een rechte van dezelfde dikte. De micrometer ziet steeds maar één plek, de ring de hele pen. Deze eis heet de enveloppe-eis: het deel moet passen in zijn denkbeeldige omhulsel.',
        },
        {
          q: 'Een as moet tussen 49,95 en 50,05 mm dik zijn. Een meting kan er 0,01 mm naast zitten. Wanneer bewijst de meting van de leverancier dat de as echt goed is?',
          options: [
            'Als hij tussen 49,95 en 50,05 mm uitkomt',
            'Als hij tussen 49,96 en 50,04 mm uitkomt',
            'Als hij tussen 49,94 en 50,06 mm uitkomt',
            'Als het meetmiddel op tijd gekalibreerd is',
          ],
          answer: 'Als hij tussen 49,96 en 50,04 mm uitkomt',
          why: 'Meet je 50,05, dan kan de as in werkelijkheid 50,06 zijn: te dik. Meet je 50,04, dan is hij ook met de grootste meetfout nog goed. Wie iets wil bewijzen, blijft dus aan beide kanten 0,01 binnen de grens. De norm ISO 14253-1 geeft er regels voor.',
        },
        {
          q: 'Op een tekening staat “ISO 2768-mK” voor alles zonder eigen tolerantie. De m gaat over maten, de K over vorm, zoals hoe vlak iets is. Waarom is die K tegenwoordig een probleem?',
          options: [
            'De K vraagt dat het deel voor de meting gehard wordt',
            'De K is een klasse voor hoeken, en die hoort bij de maten',
            'De K verwijst naar de Amerikaanse regels, niet naar ISO',
            'De K verwijst naar een norm die in 2021 is ingetrokken',
          ],
          answer: 'De K verwijst naar een norm die in 2021 is ingetrokken',
          why: 'Het deel over maten (ISO 2768-1) bestaat nog, het deel over vorm (ISO 2768-2) niet meer. Spreek dus in het contract af welke uitgave geldt, anders leest de leverancier de K anders dan jij.',
        },
        {
          q: 'Je leverancier meet dat een gat goed zit. Jij meet hetzelfde onderdeel en keurt het af. Allebei de meetapparaten zijn pas gecontroleerd. De tekening noemt geen norm. Wat spreken jullie het eerst af?',
          options: [
            'Welke norm geldt en vanaf welke vlakken je meet',
            'Welk meetapparaat jullie gebruiken en wie het nakijkt',
            'Hoeveel delen jullie opnieuw meten en wie daarbij is',
            'Hoe groot de meetfout mag zijn en wie dat bepaalt',
          ],
          answer: 'Welke norm geldt en vanaf welke vlakken je meet',
          why: 'Meet je vanaf een ander vlak, dan krijg je bij hetzelfde gat een ander getal, ook met een goed apparaat. Jullie kunnen dus allebei goed gemeten hebben. Het apparaat, de meetfout en het aantal delen spreek je ook af, maar daarna: het apparaat moet passen bij de vlakken die je kiest.',
        },
        {
          q: 'Een tekening noemt geen norm voor de toleranties. Jouw bedrijf leest tekeningen met de Europese regels (ISO), je leverancier met de Amerikaanse (ASME). Wat kan er gebeuren?',
          options: [
            'Niets, want zonder norm geldt vanzelf de Europese',
            'Niets, want de klant kiest de norm na de levering',
            'Hij keurt een onderdeel goed dat jij afkeurt, of andersom',
            'De algemene tolerantie op de tekening vervangt de norm',
          ],
          answer: 'Hij keurt een onderdeel goed dat jij afkeurt, of andersom',
          why: 'Een kromme pen kan bijvoorbeeld in ISO goed zijn en in ASME fout. Dan hebben jullie allebei gelijk volgens de eigen regels en ligt er een partij waar niemand voor betaalt. Eén regel op de tekening voorkomt dat.',
        },
      ],
      practice: [
        {
          q: 'Jij keurt gaten af die volgens je leverancier goed zitten. Zet de stappen om dat meningsverschil op te lossen in de goede volgorde.',
          kind: 'order',
          items: [
            'Afspreken welke norm voor de tekening geldt',
            'Met die norm lezen vanaf welke vlakken je de gaten meet',
            'Een meetmiddel kiezen dat vanaf die vlakken kan meten',
            'Er allebei dezelfde delen mee meten en vergelijken',
          ],
          why: 'De norm zegt hoe je de vlakken op de tekening leest. Pas met die vlakken weet je wat het meetmiddel moet kunnen. Meet je eerder, dan vergelijk je getallen die niet over hetzelfde gaan, en begint het gesprek opnieuw.',
        },
        {
          q: 'Jij en een leverancier controleren pennen en gaten met vier meetmiddelen. Wat kom je met elk te weten?',
          kind: 'match',
          pairs: [
            ['Een ring waar de pen doorheen moet', 'Of de hele pen past, ook als hij krom is'],
            ['Een micrometer', 'Hoe dik de pen op één plek is'],
            ['Een mal met vaste pennen', 'Of alle gaten samen goed zitten, in één keer'],
            ['Een meetmachine die punten aftast (CMM)', 'Hoeveel een gat ernaast zit, na uitlijnen van het deel'],
          ],
          why: 'Een ring en een mal zeggen alleen goed of fout, maar doen dat voor de hele vorm. Een micrometer ziet een kromming niet. De meetmachine geeft getallen, maar moet eerst weten hoe het deel ligt.',
        },
      ],
      situation: {
        scene: 'Een Nederlandse leverancier maakt behuizingen voor een Amerikaanse klant. De klant keurt 8% af op “vorm”, volgens ASME-tekeningen; de keuring van de leverancier volgt ISO-gewoontes en vindt niets mis.',
        ask: 'Wat stel je voor?',
        model: 'Eerst de tekening checken: die roept ASME Y14.5 aan, dus Rule #1 geldt en de maat begrenst de vorm. Onze micrometer checkt alleen de lokale maat, dus we kunnen missen wat hun gaat-kaliber vangt. Kunnen we hun kaliber of programma krijgen, vijf afgekeurde behuizingen op beide manieren meten, en de beslisregel afspreken? Dan zien we of het een meetverschil is of een echt procesprobleem.',
        rubric: [
          'Herkent de norm op de tekening en wat Rule #1 betekent',
          'Legt uit waarom lokale maatchecks enveloppefouten missen',
          'Stelt voor dezelfde delen op beide manieren te meten en regels af te spreken',
        ],
      },
      sayIt: 'Leg een commercieel manager in 60 seconden uit waarom hetzelfde deel in Nederland goed en in de VS fout kan zijn, en wat je in het contract afspreekt.',
      terms: [
        { term: 'ISO 8015', def: 'De ISO GPS-standaardregels, met het onafhankelijkheidsbeginsel: maat en vorm staan los, tenzij anders vermeld.' },
        { term: 'Enveloppe-eis', def: 'Ⓔ in ISO, standaard Rule #1 in ASME: op de maximum-materiaalmaat moet de vorm perfect zijn.' },
        { term: 'Functioneel kaliber', def: 'Een meetmal met pennen op de exacte plekken: past het deel erop, dan is de positie goed.' },
        { term: 'Virtuele maat', def: 'De worst-case grens van een kenmerk op MMC: bij een gat de kleinste maat min de positietolerantie.' },
        { term: 'Beslisregel', def: 'De afgesproken regel wanneer een meting conformiteit bewijst, zoals bij ISO 14253-1 de spec, versmald met een strook voor de meetonzekerheid.' },
      ],
    },
    // Onderwerp: P&ID’s, schema’s en het besturingssysteem
    {
      id: 'eng.drawings.pid',
      gist: 'Een P&ID toont, niet op schaal, wat in een installatie met wat verbonden is; lijnsoorten en tags zeggen wat elk ding is.',
      title: 'Een P&ID lezen',
      pre: [
        {
          q: 'Op het leidingschema van een fabriek staat een rondje met “PT 101”. Zo’n rondje is een instrument: de eerste letter zegt wat het meet, de tweede wat het doet. Wat is dit?',
          options: ['Een pomp met het nummer 101', 'Een aftakking in leiding nummer 101', 'Een drukmeter die zijn waarde doorstuurt', 'Een temperatuurmeter in leiding 101'],
          answer: 'Een drukmeter die zijn waarde doorstuurt',
          why: 'De P is van pressure (druk), de T op de tweede plek van transmit (doorsturen). Vooraan zou een T temperatuur betekenen. Het nummer 101 laat zien bij welke regeling het instrument hoort.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een P&ID laat zien',
          teach: [
            'Een P&ID (piping and instrumentation diagram) is een schema van leidingen, apparatuur, appendages (kleppen en afsluiters) en instrumenten in een procesinstallatie: voeding, chemie, water, energie.\n\nHet is niet op schaal en laat niet zien hoe de leidingen echt lopen. Het laat zien wat met wat verbonden is, en hoe het gemeten en geregeld wordt. Een wijziging in de installatie begint met een bijgewerkte P&ID.',
          ],
          why: [
            'Een P&ID tekent verbindingen en regeling, geen afstanden. Daarom hoeft hij niet op schaal en blijft het schema leesbaar. Een wijziging begint hier, want alleen hier staat de hele samenhang op één blad.',
          ],
          simpler: [
            'Denk aan een stamboom. Die laat zien wie met wie verwant is, maar niet hoe ver mensen van elkaar wonen. Een P&ID doet hetzelfde: je ziet wat met wat verbonden is en hoe het geregeld wordt, maar niet hoe lang een leiding echt is.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lines',
          title: 'Lijnen en pijlen',
          teach: [
            'Lijnen: een dikke doorgetrokken lijn is procesleiding, met een leidingnummer zoals DN150-CW-1203 (de maat, het medium koelwater en een volgnummer). Een stippellijn is een elektrisch signaal. Een lijn met dubbele schuine streepjes is pneumatisch, een signaal met perslucht. Pijlen geven de stroomrichting.\n\nApparatuur heeft eigen tags: P-101 een pomp, T-101 een tank, E-101 een warmtewisselaar.',
          ],
          why: [
            'Een lijnstijl is een code voor wat erdoor gaat: een vloeistof, een elektrisch signaal of perslucht. Zo zie je in één oogopslag of een verbinding materiaal vervoert of alleen informatie. Pijlen geven de richting.',
          ],
          simpler: [
            'Denk aan gekleurde bakken voor afval. De kleur vertelt wat erin hoort, zonder dat je een label leest. Zo vertelt de lijnsoort op een P&ID wat erdoor gaat: een vloeistof, een elektrisch signaal of perslucht.',
          ],
          ask: ['r2'],
        },
        {
          id: 'valves',
          title: 'Kleppen',
          teach: [
            'Afsluiters worden getekend als een strikje. Zwart ingevuld: normaal dicht.\n\nEen strikje met een koepeltje erop is een regelklep: een klep die een regelaar open en dicht stuurt, bewogen door een pneumatische aandrijving (actuator), een zuiger of membraan op perslucht. Een terugslagklep laat maar één kant op door. Een veiligheidsklep (PSV) is een klep met een veer die vanzelf opengaat bij een ingestelde druk: de laatste verdediging tegen overdruk.',
          ],
          why: [
            'Een klep bepaalt wat er gebeurt als het misgaat. Een regelklep volgt een regelaar, een terugslagklep heeft geen aandrijving nodig en een PSV opent door de druk zelf. Die laatste werkt dus ook zonder signaal of stroom.',
          ],
          simpler: [
            'Denk aan het ventiel van een luchtbed. Er gaat lucht in, maar er komt niets uit, ook niet als je erop gaat liggen. Een terugslagklep doet dat met een vloeistof. Een veiligheidsklep is de stop die opent als de druk te hoog wordt.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'tags',
          title: 'Tags van instrumenten',
          teach: [
            'Elk instrument heeft een tagnummer, opgebouwd volgens ISA 5.1. Eerste letter: wat je meet: F flow (debiet), P druk, T temperatuur, L niveau. Volgende letters: wat het doet: I aanwijzen, T transmitter, C regelen, A alarm, S schakelaar, V klep.\n\nFT 201 is een flowtransmitter die een signaal van 4–20 mA stuurt; TIC 305 een temperatuurregelaar met aanwijzing. Een los rondje zit in het veld; een rondje in een vierkant staat op het scherm van het DCS, het centrale besturingssysteem van de fabriek.',
          ],
          why: [
            'Een tag is een code: de eerste letter is wat gemeten wordt, de rest wat het instrument doet. Zo lees je wat het is. Een los rondje zit in het veld, een rondje in een vierkant op het scherm.',
          ],
          simpler: [
            'Denk aan een kenteken. De letters en cijfers zijn geen gok: ze volgen een vaste opbouw, dus je leest erin wat het is. Een tag op een P&ID werkt zo. De eerste letter zegt wat je meet en de volgende letters zeggen wat het instrument doet.',
          ],
          ask: ['r1', 'r3', 'c1'],
        },
        {
          id: 'asbuilt',
          title: 'Klopt de tekening nog?',
          teach: [
            'De klassieke fout: de P&ID klopt niet meer met de fabriek. Een klep die in een weekend is bijgeplaatst, een bypass die nooit getekend is. Een actuele tekening heet as-built, en de fabriek doorlopen om hem te controleren heet een walkdown.\n\nBedrijven passen ISA 5.1 ook op hun eigen manier aan, dus lees altijd het legendablad, de eerste pagina die de symbolen uitlegt. Een scherpe vraag: wanneer is deze P&ID voor het laatst in het veld gecontroleerd?',
          ],
          why: [
            'Een installatie verandert sneller dan haar tekening: een bijgeplaatste klep staat pas op papier als iemand het bijwerkt. Daarom vergelijkt een walkdown de tekening met de fabriek, en zegt het legendablad hoe de symbolen bedoeld zijn.',
          ],
          simpler: [
            'Denk aan een handleiding van een ouder model die in de doos van een nieuwer apparaat zit. De plaatjes lijken te kloppen, maar een knop zit nu ergens anders. Zo riskant is een P&ID die niet is bijgewerkt na een wijziging in de fabriek.',
          ],
          example: {
            kind: 'worked',
            text: 'Tank T-101 is een grote opslagtank. Op de zijkant zit LT 101, een niveautransmitter. Een stippellijn loopt naar LIC 101, een rondje in een vierkant: de niveauregelaar in het DCS. Nog een stippellijn loopt naar LV 101, een regelklep in de uitlaat.\n\nLezing: de regelaar houdt het niveau op setpoint, de streefwaarde, door de uitlaat open of dicht te sturen. LAH 101, een hoog-niveaualarm, waarschuwt de operator bij een hoog niveau.\n\nLos daarvan is LSHH 102, op 95%, bedraad om inlaatklep XV 103 te sluiten: een onafhankelijke veiligheidsfunctie, geen onderdeel van de normale regeling.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “LIC honderdeen knijpt de uitlaat, maar de hoog-hoog op honderdtwee trapt XV honderddrie dicht. Haal de regelkring en de beveiliging niet door elkaar.”',
      recall: [
        {
          q: 'Een operator wijst naar een handkraan in een leiding. Op het leidingschema van de fabriek staat hij niet, maar hij zit er al jaren. Je wilt met het schema werk aan die leiding voorbereiden. Wat doe je eerst?',
          options: [
            'Ik volg het schema, want dat is de goedgekeurde versie',
            'Ik laat de leiding buiten nalopen en met het schema vergelijken',
            'Ik ga door, want een belangrijke kraan was wel getekend',
            'Ik laat de operator de kraan uit zijn hoofd erbij tekenen',
          ],
          answer: 'Ik laat de leiding buiten nalopen en met het schema vergelijken',
          hint: 'Bedenk wat er eerst was: de afsluiter of de tekening?',
          why: 'Een installatie verandert sneller dan haar tekening. Staat er één kraan niet op, dan kunnen er meer dingen ontbreken, en dan sluit je misschien de verkeerde leiding af. Uit het hoofd tekenen is geen controle: loop de leiding na.',
        },
        {
          q: 'Op het leidingschema van een fabriek staat een instrument met de letters TIC. De eerste letter zegt wat er gemeten wordt, de andere letters wat het instrument doet. Wat is het?',
          options: [
            'Een temperatuurregelaar die de waarde ook toont',
            'Een temperatuurtransmitter voor het DCS',
            'Een temperatuurschakelaar met een eigen schermpje',
            'Een aansluiting om de installatie te testen',
          ],
          answer: 'Een temperatuurregelaar die de waarde ook toont',
          why: 'De letters zijn Engels: T van temperature, I van indicate (tonen) en C van control (regelen). Een transmitter stuurt zijn waarde alleen door naar het besturingssysteem (DCS); die krijgt een tweede T. Een schakelaar krijgt een S.',
        },
        {
          q: 'Op het leidingschema van een fabriek zijn de leidingen dikke, doorgetrokken lijnen. Tussen een meter en een regelaar loopt een dunne streepjeslijn. Wat stelt die voor?',
          options: ['Een leiding met koelwater', 'Een leiding die nog moet komen', 'Een elektrisch signaal', 'Een leiding die iets afvoert'],
          answer: 'Een elektrisch signaal',
          why: 'De meter stuurt zijn waarde naar de regelaar: daar loopt een signaal, geen vloeistof. Streepjes staan meestal voor elektrisch. Bij een signaal met perslucht staan er steeds twee schuine streepjes door de lijn.',
        },
        {
          q: 'Op het leidingschema van een fabriek staat bij een tank een instrument met de letters LSHH. De L is van level, het Engelse woord voor niveau. Wat doet dit instrument?',
          options: ['Het meet het niveau en ook de temperatuur', 'Het schakelt als het niveau veel te hoog wordt', 'Het regelt het niveau en houdt het hoog', 'Het waarschuwt als het niveau te laag wordt'],
          answer: 'Het schakelt als het niveau veel te hoog wordt',
          why: 'De S is van switch, schakelaar. HH is high-high: hoger dan het gewone hoog-alarm. Een schakelaar op dat punt zet meestal iets stil, zoals de pomp die de tank vult.',
        },
        {
          q: 'Een collega legt een liniaal op het leidingschema (P&ID) van een fabriek, om te weten hoe lang de leiding tussen twee tanks is. Waarom klopt dat getal niet?',
          options: [
            'Omdat de lengte van een leiding op een apart blad staat',
            'Omdat de leiding dikker getekend is dan de tanks',
            'Omdat de tanks op het schema geen nummer hebben',
            'Omdat het schema laat zien wat vastzit, niet hoe ver',
          ],
          answer: 'Omdat het schema laat zien wat vastzit, niet hoe ver',
          why: 'Op zo’n schema zie je welke leiding naar welke tank gaat. De tekenaar zet de tanks waar het goed leesbaar is, en tekent bochten en lengtes niet na. Voor de lengte meet je buiten, of je pakt een tekening op schaal.',
        },
        {
          q: 'Een tank mag niet boven een bepaalde druk komen, ook niet als de regeling, het alarm en de stroom uitvallen. Welke klep is daarvoor de laatste redding?',
          options: [
            'Een regelklep, die met perslucht open en dicht gaat',
            'Een terugslagklep, die de stroom één kant op doorlaat',
            'Een veiligheidsklep, die met een veer dichtgehouden wordt',
            'Een handkraan, die de operator voor de pomp dichtdraait',
          ],
          answer: 'Een veiligheidsklep, die met een veer dichtgehouden wordt',
          why: 'Wordt de druk hoger dan de kracht van de veer, dan duwt hij de klep zelf open. Daar is geen regelaar, stroom of mens voor nodig. Op een leidingschema staat deze klep vaak als PSV.',
        },
      ],
      practice: [
        {
          q: 'Op het leidingschema van een fabriek staan vier soorten kleppen. Wat doet elk?',
          kind: 'match',
          pairs: [
            ['Regelklep', 'Wordt door een regelaar open en dicht gestuurd'],
            ['Terugslagklep', 'Laat de stroom maar één kant op door'],
            ['Veiligheidsklep (PSV)', 'Opent vanzelf bij een ingestelde druk'],
            ['Zwart ingevuld strikje', 'Een afsluiter die normaal dicht is'],
          ],
          why: 'Een regelklep wacht op een signaal van de regelaar. De terugslagklep en de veiligheidsklep werken zonder signaal: de eerste op de stroming, de tweede op de druk. Zwart ingevuld lees je als “dicht”: hier komt normaal niets door.',
        },
        {
          q: 'Op het leidingschema van een fabriek heeft alles een code. Een instrument heeft minstens twee letters: wat het meet en wat het doet. Een pomp of vat heeft er één. Welke codes zijn van een instrument? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['FT 201', 'P-101', 'TIC 305', 'E-101', 'LAH 101'],
          answers: ['FT 201', 'TIC 305', 'LAH 101'],
          why: 'FT is flow transmitter: meet de stroming en stuurt die door. TIC regelt en toont een temperatuur. LAH is level alarm high: alarm bij een hoog niveau. P-101 is een pomp, en E-101 een warmtewisselaar.',
        },
      ],
      situation: {
        scene: 'Je zit in een projectoverleg bij een zuivelfabriek. Een procesengineer heeft de P&ID op tafel en stelt voor een handbediende bypassklep (een handklep in een leiding die om de regelklep heen loopt) weg te halen, “want niemand gebruikt hem”.',
        ask: 'Wat vraag je voordat de wijziging doorgaat?',
        model: 'Is deze P&ID as-built, klopt hij met wat er vandaag echt in de fabriek staat? Wat gebeurt er als de regelklep faalt of onderhoud nodig heeft: is die bypass hoe ze dan blijven draaien? En zit er in deze kring iets wat onderdeel is van een veiligheidsfunctie of interlock, zodat dit via een formele wijzigingsprocedure (management of change) moet?',
        rubric: [
          'Vraagt of de P&ID actueel is (as-built)',
          'Vraagt waar de bypass voor is bij storing of onderhoud',
          'Vraagt naar veiligheidsfuncties en de wijzigingsprocedure',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe je een instrumenttag als FIC 201 op een P&ID leest.',
      terms: [
        { term: 'P&ID', def: 'Piping and instrumentation diagram: wat met wat verbonden is en hoe het geregeld wordt.' },
        { term: 'Tagnummer', def: 'Code zoals PT 101: gemeten grootheid, functie, kringnummer.' },
        { term: 'Transmitter', def: 'Instrument dat meet en een signaal, meestal 4–20 mA, naar het besturingssysteem stuurt.' },
        { term: 'Regelklep', def: 'Klep met een aandrijving die een regelaar open en dicht stuurt om het proces bij te sturen.' },
        { term: 'Veiligheidsklep', def: 'Klep die vanzelf opengaat bij een ingestelde druk, om apparatuur tegen overdruk te beschermen.' },
        { term: 'DCS', def: 'Distributed control system: de centrale besturing en bedieningsschermen van een procesfabriek.' },
      ],
    },
    {
      id: 'eng.drawings.plc',
      gist: 'Een PLC leest ingangen en stuurt uitgangen; een interlock beschermt machine en product, een apart ontworpen veiligheidsfunctie beschermt mensen.',
      title: 'PLC, HMI, SCADA en veiligheid',
      pre: [
        {
          q: 'Een hekdeur van een robotcel gaat open terwijl de robot draait. Wat hoort de robot te stoppen?',
          options: [
            'De normale stopstap in het PLC-programma',
            'De operator die op stop drukt op de HMI',
            'De eigen botsdetectie van de robot, die onverwachte kracht voelt',
            'Een veiligheidsrelais of veiligheids-PLC die daarvoor bedraad is',
          ],
          answer: 'Een veiligheidsrelais of veiligheids-PLC die daarvoor bedraad is',
          why: 'Een gewoon programma of een scherm kan vastlopen, en een mens kan te laat zijn. Een veiligheidsschakeling is apart gebouwd en controleert ook zichzelf: valt er iets uit, dan stopt de robot. Botsdetectie voelt pas iets als de robot je al raakt.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een PLC doet',
          teach: [
            'Een PLC (programmable logic controller) is een industriële computer die ingangen leest (sensoren, knoppen) en uitgangen stuurt (motoren, kleppen) in een snelle cyclus, vaak elke 10 ms. Bekende merken: Siemens, Rockwell (Allen-Bradley), Beckhoff, Omron.\n\nMachinesequenties zijn in stappen geschreven: stap 10 klemmen, stap 20 boren, stap 30 lossen, elk wachtend op een voorwaarde.',
          ],
          why: [
            'Een PLC werkt in een vaste, snelle cyclus: ingangen lezen, logica doorlopen, uitgangen zetten. Een machinesequentie is zo opgebouwd uit stappen die elk op een voorwaarde wachten, en dat maakt de machine voorspelbaar.',
          ],
          simpler: [
            'Denk aan een pianola. De rol met gaatjes bepaalt wanneer welke toets omlaag gaat, en het ding leest de gaatjes steeds opnieuw. Een PLC leest sensoren op dezelfde manier en zet daarna motoren en kleppen aan of uit, stap voor stap.',
          ],
          ask: ['r4'],
        },
        {
          id: 'hmi',
          title: 'HMI en SCADA',
          teach: [
            'De HMI (human-machine interface) is het touchscreen bij de machine: start, stop, recepten, alarmen, setpoints.\n\nSCADA (supervisory control and data acquisition) houdt toezicht op veel PLC’s: overzichtsschermen, trends, alarmen voor een hele fabriek of een heel net; netbeheerders draaien SCADA voor hun stations. In procesfabrieken combineert een DCS regeling en schermen in één systeem.',
          ],
          why: [
            'Een HMI hoort bij één machine en laat de operator bedienen. SCADA kijkt over veel PLC’s heen, dus het toont trends en alarmen van een hele fabriek of net. Het verschil is het bereik, niet de techniek.',
          ],
          simpler: [
            'Denk aan het scherm bij één zwembad en aan de uitkijktoren boven een heel strand. Bij het bad bedien je één ding. Vanaf de toren zie je alles tegelijk. Zo is een HMI voor één machine en overziet SCADA veel besturingen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'interlock',
          title: 'Interlock of veiligheidsfunctie',
          teach: [
            'Een interlock is een voorwaarde die een actie blokkeert: de pomp mag niet starten als de zuigklep dicht is. Procesinterlocks beschermen machine en product.\n\nEen veiligheidsfunctie beschermt mensen en wordt apart ontworpen: een veiligheids-PLC of veiligheidsrelais, met een eigen betrouwbaarheidsniveau (zoals PL of SIL): hoe hoger het niveau, hoe betrouwbaarder de functie moet zijn. Die overbrug je nooit met een draadje.',
          ],
          why: [
            'Een procesinterlock mag soms falen zonder dat iemand gewond raakt, een veiligheidsfunctie niet. Daarom krijgt die een eigen apparaat en een betrouwbaarheidsniveau, en haal je hem nooit weg met een draadje.',
          ],
          simpler: [
            'Denk aan een trein. De machinist regelt de snelheid om op tijd te rijden. De automatische rem die de trein bij een rood sein stopt, staat daar los van: die beschermt mensen en hangt niet af van de machinist. Een veiligheidsfunctie staat op dezelfde manier los van de gewone regeling.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'change',
          title: 'Voor je een sequentie verandert',
          teach: [
            'Voordat je een sequentie verandert, vraag je: wat beschermt deze stap? Is hij onderdeel van een veiligheidsfunctie, waarvoor een risicobeoordeling en validatie nodig zijn? Wie is eigenaar van de code, en is er een back-up? Hoe testen we en hoe draaien we terug?\n\nEn vraag naar de overbruggingslijst. Een overbrugging (bypass) is een sensor of interlock die bewust uitgezet of doorverbonden is; in veel fabrieken staan ze al jaren “tijdelijk”.',
          ],
          why: [
            'Een stap in een sequentie kan iets beschermen wat je niet ziet. Daarom vraag je eerst wat hij beschermt, en of je terug kunt draaien. Overbruggingen die “tijdelijk” bleven, zijn beveiligingen die niemand meer meetelt.',
          ],
          simpler: [
            'Denk aan een piloot voor het opstijgen. Die loopt een lijst af, ook al vliegt het toestel al jaren. Voor je een stap in een machine verandert doe je dat ook: wat beschermt deze stap, wie heeft de code en kun je terug?',
          ],
          ask: ['r3'],
        },
        {
          id: 'bypass',
          title: 'Beveiligingen omzeilen',
          teach: [
            'Beveiligingen omzeilen gebeurt veel: een Duitse enquête van de wettelijke ongevallenverzekeraars schatte dat ruim een derde van de beschermingsvoorzieningen op machines gemanipuleerd was, tijdelijk of blijvend. Meestal omdat de beveiliging het werk in de weg zit.\n\nDe oplossing is dus vaak een beter ontwerp, niet een strengere regel. Een scherpe vraag bij een rondgang: welke overbruggingen staan er nu actief, wie heeft ze goedgekeurd, en wanneer lopen ze af?',
          ],
          why: [
            'Mensen omzeilen een beveiliging die hun werk in de weg zit. Een strengere regel verplaatst dat alleen, terwijl een ontwerp dat de beveiliging niet in de weg laat zitten de reden wegneemt.',
          ],
          simpler: [
            'Denk aan een gat in een haag waar mensen doorheen lopen omdat het pad eromheen lang is. Een bord dat het verbiedt helpt weinig. Een poort op de plek waar mensen lopen helpt wel. Zo gaat het met beveiligingen die het werk in de weg zitten.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verpakkingsmachine draait 28 seconden per cyclus. Het team wil de duwer laten starten voordat sensor B12 “doos op positie” bevestigt, wat 3 seconden scheelt.\n\nDe besturingsengineer checkt: stap 40 wacht op B12 om vastlopers te voorkomen, een procesinterlock, geen veiligheidsfunctie. Het lichtscherm op de invoer, een rij lichtstralen die de machine stopt als iemand erin grijpt, hangt aan de veiligheids-PLC (PL d) en blijft onaangeroerd.\n\nPlan: back-up van programma v2.3, wijziging in testmodus, één ploeg draaien, meten. Resultaat: cyclus 25 seconden, nog steeds 2 vastlopers per ploeg. Op een ploeg van 8 uur zijn dat zo’n 123 extra cycli.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die wachtstap kunnen we best overslaan, dat is gewoon een procesinterlock. Maar het lichtscherm hangt aan de veiligheids-PLC, daar komt niemand aan zonder risicobeoordeling.”',
      recall: [
        {
          q: 'Een machine maakt elke 20 seconden een product en wacht daarbij 2 seconden in een vaste stap. Iemand wil die wachtstap weghalen. De lijn draait de hele dag. Wat is de beste manier om te bepalen of dat de moeite waard is?',
          options: [
            'Vraag de operators of de lijn sneller aanvoelt als de stap weg is',
            'Kijk naar het percentage: 10% sneller is de moeite waard',
            'Reken uit wat het per dag oplevert, en vraag waar de stap voor is',
            'Wacht tot de volgende grote onderhoudsbeurt en beslis het dan',
          ],
          answer: 'Reken uit wat het per dag oplevert, en vraag waar de stap voor is',
          why: 'Twee seconden lijkt niets, maar over een dag zijn het honderden extra producten. Toch kan de stap er met een reden zijn: lijm die moet drogen, of een arm die eerst weg moet zijn. Je moet beide kanten kennen.',
        },
        {
          q: 'Een machine stopt soms vanzelf. Meestal is dat om de machine of het product te sparen. Eén van deze stops is een veiligheidsfunctie, waarvoor strengere eisen gelden. Welke is dat?',
          hint: 'Vraag bij elk voorbeeld: wat gaat er mis als het niet werkt, een product of een mens?',
          options: [
            'Een pomp die niet start als de zuigklep dicht is',
            'Een transportband die stopt als de volgende machine verderop helemaal vol staat',
            'Een lichtscherm dat een robot stopt als iemand erin grijpt',
            'Een stap die wacht tot een doos op positie is',
          ],
          answer: 'Een lichtscherm dat een robot stopt als iemand erin grijpt',
          why: 'Bij de andere drie gaat het om schade of een verstoring. Hier kan iemand gewond raken als de stop het niet doet. Daarom wordt die apart ontworpen en regelmatig getest. De andere stops heten procesinterlocks.',
        },
        {
          q: 'In een fabriek heeft de operator een HMI bij zijn machine, een scherm met knoppen. In de controlekamer draait SCADA. Wat is het verschil?',
          options: [
            'SCADA toont veel machines samen, een HMI één machine',
            'SCADA werkt via kabels, een HMI werkt draadloos',
            'SCADA beschermt de mensen, een HMI regelt de machine',
            'SCADA is de nieuwe versie, een HMI de oude versie',
          ],
          answer: 'SCADA toont veel machines samen, een HMI één machine',
          why: 'Een HMI is het scherm waarmee de operator één machine bedient. SCADA verzamelt de gegevens van alle machines, zodat iemand in de controlekamer de hele fabriek ziet. Mensen beschermen is van geen van beide de taak.',
        },
        {
          q: 'Een machine wacht bij elke ronde even voordat haar arm beweegt. Een collega wil die wachtstap uit het programma halen, om tijd te winnen. Wat vraag je als eerste?',
          options: [
            '“Hoeveel seconden per ronde winnen we ermee?”',
            '“In welke programmeertaal is dit geschreven?”',
            '“Wanneer kunnen we de operators trainen?”',
            '“Waarvoor is die wachtstap er ooit in gezet?”',
          ],
          answer: '“Waarvoor is die wachtstap er ooit in gezet?”',
          why: 'Misschien wacht de arm tot er niemand meer bij kan, of tot een klem open is. Dan levert de gewonnen tijd een ongeluk of schade op. Beschermt de stap mensen, dan moet er eerst een risicobeoordeling komen.',
        },
        {
          q: 'Een machine wordt bestuurd door een PLC, een kleine industriële computer. Die doorloopt vele keren per seconde hetzelfde rondje. Wat doet hij in zo’n rondje?',
          options: [
            'Hij leest de sensoren en zet motoren en kleppen aan of uit',
            'Hij meet hoe snel de motoren draaien en bewaart die cijfers',
            'Hij laat op een scherm aan de operator zien hoe het gaat',
            'Hij kijkt of er mensen te dichtbij staan en stopt dan de machine',
          ],
          answer: 'Hij leest de sensoren en zet motoren en kleppen aan of uit',
          why: 'Zo reageert de machine bijna meteen: is de doos er, dan start de band. Laten zien hoe het gaat is het werk van een scherm (HMI). Mensen beschermen doet een aparte veiligheidsschakeling.',
        },
      ],
      practice: [
        {
          q: 'Een programmeur van machinebesturingen praat met je over een machine. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['Procesinterlock', 'Beschermt machine en product'],
            ['Veiligheidsfunctie', 'Beschermt mensen en wordt apart ontworpen'],
            ['Overbrugging (bypass)', 'Een bewust uitgezette of doorverbonden sensor of interlock'],
            ['HMI', 'Het touchscreen bij één machine'],
          ],
          why: 'Een deur die dicht moet zijn om morsen te voorkomen, is een procesinterlock. Een lichtscherm dat een hand ziet, is een veiligheidsfunctie. Een overbrugging schakelt zo’n controle uit. Daarom schrijf je op wie dat doet, waarom en tot wanneer.',
        },
        {
          q: 'Je gaat het programma van een draaiende machine voorzichtig veranderen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Een kopie van het huidige programma maken om op terug te vallen', 'Met die kopie achter de hand de wijziging in testmodus doen', 'Na een goede test een ploeg met de wijziging laten draaien', 'De cijfers van die ploeg met de oude situatie vergelijken'],
          why: 'Zonder kopie kun je niet terug als de test misgaat, dus die komt voor alles. In testmodus maakt een fout geen product of machine kapot. En pas als er een hele ploeg mee gedraaid is, heb je cijfers om te vergelijken.',
        },
      ],
      situation: {
        scene: 'Je loopt door de fabriek bij een klant in de bouwmaterialen. Bij de palletizer, de machine die producten op pallets stapelt, is in de kast een sensor overbrugd met een draadje. De teamleider zegt: “Die gaf valse stops, dus onderhoud heeft hem vorig jaar overbrugd.”',
        ask: 'Wat vraag je?',
        model: 'Wat beschermt die sensor: hoort hij bij de afscherming of is het alleen een procescheck? Wie heeft de overbrugging goedgekeurd, en staat hij op een overbruggingslijst? Als hij veiligheidsgerelateerd is, moet dit vandaag opgelost worden; zo niet, dan moeten de valse stops alsnog echt verholpen worden in plaats van een blijvende brug. Ik wil dat de onderhoudsleider en de veiligheidskundige er nu naar kijken.',
        rubric: [
          'Vraagt of de sensor veiligheidsgerelateerd is',
          'Vraagt naar goedkeuring en een overbruggingslijst',
          'Escaleert passend en vraagt om de echte oorzaak op te lossen',
        ],
      },
      sayIt: 'Leg een projectsponsor in 60 seconden het verschil uit tussen een procesinterlock en een veiligheidsfunctie, en waarom dat voor je project uitmaakt.',
      terms: [
        { term: 'PLC', def: 'Programmable logic controller: de kleine industriële computer die de volgorde van een machine aanstuurt.' },
        { term: 'HMI', def: 'Human-machine interface: het scherm waarop de operator statussen en alarmen ziet en recepten kiest.' },
        { term: 'SCADA', def: 'Supervisory control and data acquisition: systeem om een hele installatie op schermen te bewaken en te bedienen.' },
        { term: 'Interlock', def: 'Een regel in de PLC die de volgende stap blokkeert tot alle checks OK zijn.' },
        { term: 'Veiligheidsfunctie', def: 'Wat het veiligheidssysteem doet als een risico optreedt, zoals de robot stoppen als de deur opengaat.' },
        { term: 'Overbrugging', def: 'Een sensor of interlock die bewust uitgezet of doorverbonden is; vraagt goedkeuring, registratie en een einddatum.' },
      ],
    },
    {
      id: 'eng.drawings.electrical',
      gist: 'Contacten staan getekend in rust; een referentieaanduiding zegt functie, locatie en apparaat, en contactnummers eindigend op 3-4 zijn maakcontacten, op 1-2 verbreekcontacten.',
      title: 'Een elektrisch schema lezen',
      pre: [
        {
          q: 'Een relais is een schakelaar die omgaat als er stroom door zijn spoel loopt. In welke stand staan zijn contacten getekend in een elektrisch schema?',
          hint: 'Een tekening moet één vaste stand kiezen. Welke stand kan iedereen zich zonder uitleg voorstellen?',
          options: [
            'In rust: spoel uit, niets ingedrukt',
            'In de toestand terwijl de machine draait',
            'Gesloten, zodat het stroomloopschema makkelijk leest',
            'Bekrachtigd: spoel aan, zodat je de werking ziet',
          ],
          answer: 'In rust: spoel uit, niets ingedrukt',
          why: 'Iedereen tekent dezelfde stand: geen stroom, en niemand drukt ergens op. Van daaruit volg je wat er gebeurt als iemand op start drukt. Een contact dat open getekend is, kan in de draaiende machine dus gesloten zijn.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Soorten schema’s',
          teach: [
            'Een stroomloopschema (circuit diagram) laat zien hoe een schakeling werkt, met symbolen uit IEC 60617; een aansluitschema (wiring diagram) toont de echte draden en klemmen; een kastindeling waar de componenten in de kast zitten. Contacten staan getekend in rust: geen spanning op de spoel, niets ingedrukt.\n\nDe meeste machineschema’s scheiden een hoofdstroomkring (voeding, beveiliging, magneetschakelaar, thermisch relais, motor) van een stuurstroomkring op 24 V DC of 230 V AC: knoppen, spoelen en PLC-in- en uitgangen.',
          ],
          why: [
            'Een schakeling roept drie vragen op: hoe werkt hij, welke draden lopen waar, en waar zit alles. Elk soort schema beantwoordt er een, dus je gebruikt ze naast elkaar. Contacten in rust maken de werking te volgen.',
          ],
          simpler: [
            'Denk aan een orkest. De partituur laat zien hoe het stuk klinkt, het zitplan laat zien waar de muzikanten zitten en de kabellijst voor de microfoons laat zien wat aan wat hangt. Zo zijn er verschillende soorten schema’s voor een schakeling.',
          ],
          ask: ['r4'],
        },
        {
          id: 'refs',
          title: 'Referentieaanduiding',
          teach: [
            'Elke component heeft een referentieaanduiding (reference designation, IEC 81346). Het teken zegt welk aspect: “=” wat het doet (functie), “+” waar het zit (locatie, zoals +CAB1), “−” welk apparaat het is (product).\n\nGangbare letters: −Q1 een magneetschakelaar, −M1 een motor, −K1 een relais, −F1 een zekering of thermisch relais, −S1 een drukknop. Oudere tekeningen gebruiken andere codes, zoals K1M voor een magneetschakelaar.',
          ],
          why: [
            'Een code als =PUMP1+CAB1−Q1 zegt in een regel wat het doet, waar het zit en wat het is. Zo vind je een onderdeel in kast en schema terug zonder te raden, ook bij oudere tekeningen met andere codes.',
          ],
          simpler: [
            'Denk aan een adres. Straat, huisnummer en plaats zeggen samen waar iets is. Een referentieaanduiding doet dat voor een onderdeel in een kast: het teken ervoor zegt of je de functie, de plek of het apparaat leest.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'contacts',
          title: 'Maak- en verbreekcontacten',
          teach: [
            'Contactnummers vertellen het type. Een maakcontact (normally open, NO) sluit als hij bediend wordt; zijn klemmen eindigen op 3-4, zoals 13-14. Een verbreekcontact (normally closed, NC) opent; hij eindigt op 1-2, zoals 11-12. Een spoel is A1-A2; hoofdcontacten 1-2, 3-4, 5-6; het verbreekcontact van het thermisch relais 95-96.\n\nOnder elke spoel zegt een tabelletje, de kruisverwijzing (cross-reference), op welke pagina en kolom elk van zijn contacten staat: /5.3 is pagina 5, kolom 3.',
          ],
          why: [
            'De laatste cijfers van de klemnummers zeggen hoe een contact reageert: eindigt het op 3-4, dan sluit het bij bediening, eindigt het op 1-2, dan opent het. Zo lees je het gedrag zonder symbool, ook in een kruisverwijzing.',
          ],
          simpler: [
            'Denk aan een alarmlus langs de ramen. Zolang de lus gesloten is, loopt er stroom en blijft het stil. Wordt de draad doorgeknipt, dan gaat het alarm. Zo is een verbreekcontact: in rust gesloten, bij bediening open. Een deurbel werkt andersom, zoals een maakcontact.',
          ],
          ask: ['r1'],
        },
        {
          id: 'selfhold',
          title: 'Zelfhouding',
          teach: [
            'De klassieke start-stopschakeling: het verbreekcontact 95-96 van het thermisch relais en de stopknop (verbreek) in serie, dan de startknop (maak), met een maakcontact van de magneetschakelaar zelf parallel. Druk op start, de spoel trekt op, en dat eigen contact houdt hem vast als je loslaat: zelfhouding (self-holding).\n\nStop is bewust een verbreekcontact: een gebroken draad stopt de machine. Spoelen hebben ook genoeg spanning nodig: IEC 60947 eist dat een magneetschakelaar sluit overal tussen 85% en 110% van zijn nominale spoelspanning; daaronder is sluiten niet gegarandeerd.',
          ],
          why: [
            'Het eigen contact parallel aan start neemt de knop over zodra de spoel optrekt: de spoel houdt zichzelf aan. Stop is een verbreekcontact, zodat een gebroken draad de machine stopt in plaats van aan te laten.',
          ],
          simpler: [
            'Denk aan de knop bij een zebrapad met verkeerslicht. Je drukt kort en het wachtlampje blijft branden ook als je loslaat, omdat het circuit zichzelf aan houdt. Zo houdt de spoel zichzelf vast met een eigen contact.',
          ],
          ask: ['r2', 'r0', 'c1'],
        },
        {
          id: 'use',
          title: 'Het schema gebruiken',
          teach: [
            'In de praktijk: klem X1:12 is klem 12 op klemmenstrook X1, dus de tekening zegt precies waar er gemeten moet worden. Jij leest; een daartoe aangewezen vakbekwaam persoon meet, volgens NEN 3140 (Veilig werken op de vloer en in het station).\n\nDe gebruikelijke fout is dezelfde als bij P&ID’s: de kast is aangepast en het schema in het deurvak niet. Een scherpe vraag: is het schema in deze kast de as-built revisie?',
          ],
          why: [
            'Een schema vertelt precies waar er gemeten moet worden, maar alleen als het bij de kast past. Is de kast aangepast en het schema niet, dan meet je op de verkeerde plek.',
          ],
          simpler: [
            'Denk aan de stickers in een meterkast. Na een verbouwing zijn de groepen anders bedraad, maar de stickers zijn niet vervangen. Wie erop vertrouwt, schakelt de verkeerde groep uit. Een schema dat niet bij de kast past is net zo gevaarlijk.',
          ],
          example: {
            kind: 'faded',
            text: 'Transportbandmotor −M1 start niet. Schema pagina 4, stuurstroomkring op 24 V DC: −F2 (95-96) → −S0 stop (11-12) → −S1 start (13-14), met −Q1 (13-14) parallel → spoel −Q1 (A1-A2). De elektricien meet, met de startknop ingedrukt: 24 V op klemmen 11 en 12 van −S0, 24 V op klem 13 van −S1, 0 V op klem 14. Het thermisch relais is niet uitgeschakeld.',
            ask: 'Waar zit de fout, en welke delen van de keten zijn in orde?',
            reveal: 'De spanning komt aan op −S1 klem 13 maar niet op 14 terwijl start ingedrukt is, dus het maakcontact van de startknop sluit niet: een versleten of kapotte knop, of een losse draad erop.\n\nStop en thermisch relais zijn in orde: beide laten 24 V door.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat elektriciens zeggen: “Vierentwintig op dertien, niks op veertien met start ingedrukt. Het is de knop, niet de magneetschakelaar. Eerst checken of de tekening as-built is voordat ik iets wissel.”',
      recall: [
        {
          q: 'Een magneetschakelaar zet een motor aan: een spoel trekt hem dicht tegen een veer in. De spoel is gemaakt voor 24 volt. De schakelaar gaat soms niet dicht, en de elektricien meet dan 19 volt op de spoel. Wat zoek je nu uit?',
          options: [
            'Welke nieuwe spoel past, want deze is doorgebrand',
            'Of het aan de motor ligt, want 19 volt is genoeg',
            'Welke stopknop openstaat, want er is geen spanning',
            'Waar onderweg naar de spoel 5 volt verloren gaat',
          ],
          answer: 'Waar onderweg naar de spoel 5 volt verloren gaat',
          why: 'Met te weinig spanning trekt de spoel te zwak en wint de veer het soms. De spoel zelf kan dus goed zijn. Vaak zit het in een lange dunne draad, een slecht contact of een voeding die te zwaar belast is.',
        },
        {
          q: 'Een relais heeft een contact met de nummers 21 en 22. Aan het laatste cijfer van elk nummer zie je op een schema wat voor contact het is: 1-2 of 3-4. Wat doet dit contact als het relais aangaat?',
          options: [
            'Het contact gaat dicht, zodat er stroom loopt',
            'Het zet spanning op de spoel van het relais',
            'Het contact gaat open, zodat de stroom stopt',
            'Het voert de zware stroom naar de motor',
          ],
          answer: 'Het contact gaat open, zodat de stroom stopt',
          why: 'Eindigen de nummers op 1 en 2, dan is het een verbreekcontact: dicht in rust, open als het relais aangaat. Op 3 en 4 eindigt een maakcontact, dat andersom werkt. De 2 vooraan zegt alleen dat het het tweede contact is.',
        },
        {
          q: 'Je drukt kort op de startknop van een motor en laat los. De motor blijft draaien. De motorschakelaar heeft naast de startknop een eigen contact, dat dichtgaat zodra hij aangaat. Wat doet dat contact?',
          options: [
            'Het stopt de motor als die te zwaar belast wordt',
            'Het houdt de schakelaar aan nadat je hebt losgelaten',
            'Het beschermt de startknop tegen slijtage en vonken',
            'Het voert de zware stroom die de motor laat draaien',
          ],
          answer: 'Het houdt de schakelaar aan nadat je hebt losgelaten',
          why: 'De stroom loopt eerst door de knop, en na het loslaten door dit contact eromheen. Dat heet zelfhouding. Valt de stroom weg, dan gaat ook het contact open, en start de motor niet vanzelf als de stroom terugkomt.',
        },
        {
          q: 'In een elektrisch schema heeft een apparaat de code =PUMP1+CAB1−Q1. CAB is kort voor cabinet, een schakelkast. Wat vertelt het stuk met de plus dus?',
          hint: 'Elk van de drie tekens beantwoordt een eigen vraag over een apparaat. Lees PUMP1, CAB1 en Q1: welke vraag hoort bij de plus?',
          options: ['Waar het apparaat zit', 'Wat voor apparaat het is', 'Waar het apparaat voor is', 'Op welke klem de draad zit'],
          answer: 'Waar het apparaat zit',
          why: 'De code leest als een adres in drie stukken. Achter = staat waar het voor dient (pomp 1), achter + waar het zit (kast 1) en achter − welk apparaat het is (schakelaar Q1). Zo vind je het terug in een hal vol kasten.',
        },
        {
          q: 'Een motor start niet. De elektricien snapt al hoe de schakeling werkt en waar de kast staat. Nu wil hij weten welke draad op klem 12 hoort te zitten. Wat pakt hij erbij?',
          options: [
            'Het aansluitschema',
            'Het stroomloopschema',
            'De kastindeling',
            'De stuklijst',
          ],
          answer: 'Het aansluitschema',
          why: 'Het aansluitschema noemt elke klem met de draad die erop zit. Het stroomloopschema laat zien hoe de schakeling werkt, de kastindeling waar elk apparaat zit en de stuklijst wat je moet bestellen.',
        },
        {
          q: 'Volgens het schema staat er 230 volt op een klem in de schakelkast. Jij wilt weten of dat klopt, en je weet precies waar er gemeten moet worden. Wie meet het?',
          options: [
            'Jij, want je kunt het schema goed lezen',
            'De operator, als jij hem de klem aanwijst',
            'Een vakman die daarvoor is aangewezen',
            'Een ingehuurde elektricien, vanwege zijn diploma',
          ],
          answer: 'Een vakman die daarvoor is aangewezen',
          why: 'Meten in een kast onder spanning kan je een schok of een vlamboog opleveren. Jij of de operator is dus gevaarlijk, ook met het juiste schema. Een diploma alleen is niet genoeg: volgens NEN 3140 moet iemand voor dit werk zijn aangewezen. Jouw deel is zeggen welke klem het is.',
        },
      ],
      practice: [
        {
          q: 'Op een elektrisch schema krijgt elk apparaat een streepje, een letter en een nummer. Welk apparaat hoort bij welke code?',
          kind: 'match',
          pairs: [
            ['−Q1', 'De zware schakelaar die de motor aanzet'],
            ['−M1', 'Motor'],
            ['−K1', 'Een relais: een kleine schakelaar in de besturing'],
            ['−S1', 'Drukknop'],
          ],
          why: 'De S is van schakelaar en de M van motor. K en Q lijken op elkaar: allebei schakelen ze. K doet het lichte werk in de besturing, Q voert de zware stroom naar de motor. Die zware heet een magneetschakelaar.',
        },
        {
          q: 'Na een druk op start houdt de motorschakelaar van een transportband zichzelf vast, zolang hij stroom krijgt. De motor raakt overbelast en een beveiliging onderbreekt die stroom. Wat gebeurt er nu en daarna? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De band loopt door tot iemand op stop drukt',
            'De motorschakelaar valt af en de band stopt',
            'Je moet eerst op stop drukken, anders werkt start niet',
            'Na het resetten staat de band stil tot iemand op start drukt',
            'De band loopt vanzelf weer zodra de beveiliging is gereset',
          ],
          answers: ['De motorschakelaar valt af en de band stopt', 'Na het resetten staat de band stil tot iemand op start drukt'],
          why: 'Zonder stroom laat de schakelaar los, en dan houdt niets hem nog vast. Na het resetten is er wel weer spanning, maar pas de startknop trekt hem opnieuw aan. Dat is veilig: de band begint niet onverwacht te lopen.',
        },
      ],
      situation: {
        scene: 'Bij een voedingsmiddelenbedrijf stopt een vuller een paar keer per week met “motorstoring”. Elke keer zoekt een elektricien een uur naar de oorzaak, omdat, zegt hij, “de tekeningen in de kast niks waard zijn”.',
        ask: 'Wat vraag je?',
        model: 'Is het schema in die kast de as-built revisie, of zijn er sindsdien wijzigingen gedaan? Kloppen de tekeningen niet, dan kost elke storing een uur zoeken, en is de oplossing ze bijwerken, niet snellere elektriciens. Kunnen we de volgende vijf storingen vastleggen met waar ze op de tekening gevonden zijn, en vragen wie eigenaar is van het bijwerken van de schema’s na een wijziging?',
        rubric: [
          'Vraagt of het schema in de kast as-built is',
          'Koppelt foute tekeningen aan lang storingzoeken',
          'Stelt voor storingen vast te leggen en een eigenaar voor het bijwerken te benoemen',
        ],
      },
      sayIt: 'Leg een onderhoudsplanner in 60 seconden uit hoe je een contactnummer en een referentieaanduiding op een elektrisch schema leest.',
      terms: [
        { term: 'Stroomloopschema', def: 'Een schema dat laat zien hoe een schakeling werkt, met contacten getekend in rust (symbolen uit IEC 60617).' },
        { term: 'Referentieaanduiding', def: 'De code van een component volgens IEC 81346: “=” functie, “+” locatie, “−” product, zoals −Q1.' },
        { term: 'Maakcontact', def: 'Een contact dat sluit als het bediend wordt; klemmen eindigend op 3-4. Kort: NO.' },
        { term: 'Verbreekcontact', def: 'Een contact dat opent als het bediend wordt; klemmen eindigend op 1-2. Kort: NC.' },
        { term: 'Zelfhouding', def: 'Een eigen maakcontact van de magneetschakelaar parallel aan start, dat de spoel vasthoudt na loslaten.' },
        { term: 'Kruisverwijzing', def: 'De notitie onder een spoel die zegt op welke pagina en kolom elk van zijn contacten staat.' },
      ],
    },
    {
      id: 'eng.drawings.sis',
      gist: 'Een procesfabriek beschermt in lagen; een veiligheidsfunctie is sensor, logica en eindelement, en het SIL zegt hoeveel risicoreductie nodig is.',
      title: 'Beveiligingen en veiligheidsfuncties op de tekening',
      pre: [
        {
          q: 'Een beveiliging op een tank moet een klep sluiten als het niveau te hoog wordt. Dat was in drie jaar niet nodig, en niemand heeft het getest. Een collega zegt: “Dan werkt hij dus goed.” Wat is het beste antwoord?',
          options: [
            '“Nee, na drie jaar is de sensor versleten.”',
            '“Nee, het niveau staat dan verkeerd ingesteld.”',
            '“Dat weet je niet: een vaste klep valt nu niet op.”',
            '“Ja, want een kapotte klep had al een storing gegeven.”',
          ],
          answer: '“Dat weet je niet: een vaste klep valt nu niet op.”',
          why: 'Een beveiliging wacht stil. Zit de klep vast of is de sensor dood, dan merkt niemand dat, en er komt niet vanzelf een storing. Je ontdekt het pas als de tank overloopt, en dat is gevaarlijk. Een periodieke functietest laat zien of alles werkt. Of er nu iets stuk is, weet je zonder test niet.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Lagen van bescherming',
          model: { id: 'eng.drawings.sis.layers', after: 0 },
          teach: [
            'Een procesfabriek beschermt in lagen: de basisregeling (de DCS-kringen), alarmen met een operator die reageert, dan een instrumenteel beveiligingssysteem (safety instrumented system; op de vloer zeggen ze meestal gewoon SIS) met eigen sensoren, logica en kleppen, en daarna mechanische ontlasting zoals een veiligheidsklep.\n\nIEC 61511 is de norm voor het SIS in procesfabrieken. Op de P&ID hebben de SIS-instrumenten vaak een eigen tagreeks of markering; het legendablad zegt welke.',
          ],
          why: [
            'Een laag kan falen, dus een fabriek beschermt zich in lagen die onafhankelijk werken. Zo wordt een falende regeling of een operator die te laat is niet meteen een ongeluk.',
          ],
          simpler: [
            'Denk aan een kasteel met een gracht, een muur en een toren. Valt de gracht, dan houdt de muur nog. Zo beschermt een fabriek zich in lagen: regeling, alarm met een operator, een beveiligingssysteem en daarna een veiligheidsklep.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'sif',
          title: 'Sensor, logica, eindelement',
          model: { id: 'eng.drawings.sis.sif', after: 0 },
          teach: [
            'Elke instrumentele beveiligingsfunctie (safety instrumented function, SIF) is sensor, logica en eindelement: LSHH 102 ziet hoog-hoog niveau, de logica sluit XV 103. Het SIL (safety integrity level) volgt uit de benodigde risicoreductie; voor zelden aangesproken functies: SIL 1 is een factor 10 tot 100, elk hoger niveau een factor 10 meer.\n\nDie factor is 1/PFD, de gemiddelde faalkans bij aanspraak (probability of failure on demand). Een HAZOP (een gestructureerde wat-als-review) vindt gevaren; een LOPA (layer of protection analysis) bepaalt het doel. Een SIF heeft meestal een eigen sensor.',
          ],
          why: [
            'Een beveiliging is een keten van sensor, logica en klep, en zo sterk als de zwakste schakel. Daarom krijgt de hele keten een SIL: de faalkans van de som, niet van de klep alleen.',
          ],
          simpler: [
            'Denk aan een sprinklerkop met een glazen balletje. Het balletje voelt de hitte, springt kapot en het water stroomt. Voelen, beslissen en handelen zitten hier in het kleine ding zelf. Bij een veiligheidsfunctie zijn het een sensor, een logica en een klep.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'ce',
          title: 'De cause-and-effectmatrix',
          model: { id: 'eng.drawings.sis.ce', after: 0 },
          teach: [
            'De cause-and-effectmatrix (C&E) toont alle beveiligingen op één blad. Rijen zijn oorzaken (causes), de initiators zoals LSHH 102 of PSHH 205; kolommen zijn gevolgen (effects), zoals XV 103 sluiten of P-101 stoppen. Een X op het kruispunt betekent dat die oorzaak dat gevolg geeft.\n\nLees een rij om alles te zien wat één beveiliging doet; lees een kolom om alles te zien wat één pomp stopt.',
          ],
          why: [
            'Een beveiliging met veel oorzaken en gevolgen laat zich in tekst niet overzien. De matrix zet ze in rijen en kolommen, zodat je ziet wat één oorzaak stopt of wat één pomp laat stoppen.',
          ],
          simpler: [
            'Denk aan een lesrooster op school. In de rijen staan de klassen en in de kolommen de lessen. Een kruisje zegt waar iets samenvalt. Zo zegt een X in een matrix welke oorzaak welk gevolg heeft.',
          ],
          ask: ['r2'],
        },
        {
          id: 'failsafe',
          title: 'Faalveilig en proeftest',
          teach: [
            'Faalveilig: beveiligingskleppen staan getekend met een faalstand (fail position), FC (fail closed, valt dicht), FO (fail open, valt open) of FL (fail last, blijft staan), volgens ISA 5.1. Beveiligingen werken meestal volgens het ruststroomprincipe (de-energise-to-trip): spanning weg is trippen, zodat ook uitval van stroom of lucht de klep naar veilig stuurt.\n\nEen periodieke functietest (proof test) bewijst dat een SIF echt werkt, bijvoorbeeld jaarlijks: de sensor naar zijn trippunt, en zien dat de klep beweegt. Een overbrugging tijdens de test wordt vastgelegd en weer opgeheven.',
          ],
          why: [
            'Een beveiliging moet werken als alles uitvalt, dus uitval van stroom of lucht moet naar dezelfde stand sturen als een trip. Daarom drukt een veer de klep naar veilig en trip je door spanning weg te nemen.',
          ],
          simpler: [
            'Denk aan de rem van een lift. Een veer drukt de rem dicht en alleen stroom houdt hem open. Valt de stroom uit, dan blijft de lift staan. Zo valt een beveiligingsklep bij verlies van lucht of signaal naar de veilige stand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'failure',
          title: 'Hoe beveiligingen falen',
          teach: [
            'Faalwijzen: een beveiliging overbrugd voor het opstarten en vergeten; valse trips die operators leren te overbruggen; een tripwaarde in het DCS veranderd zonder review; een C&E-matrix die na een wijziging niet is bijgewerkt en niet meer klopt met de logica.\n\nEen overbrugging is hier extra gevaarlijk, want ze schakelt een beveiliging uit.\n\nElke wijziging aan een beveiliging gaat door wijzigingsbeheer (management of change, MOC): een formele review voordat ze in bedrijf gaat. Een scherpe vraag: welke beveiligingen staan nu in overbrugging, sinds wanneer, en is de C&E-matrix as-built?',
          ],
          why: [
            'Een beveiliging faalt zelden door techniek, vaker door wat eromheen verandert: een overbrugging, een tripwaarde of een matrix die niet is bijgewerkt. Daarom gaat elke wijziging door een review en blijft de tekening as-built.',
          ],
          simpler: [
            'Denk aan een controlelampje in een auto waar iemand een stukje plakband op heeft geplakt omdat het blijft branden. Het probleem is niet weg, alleen niet meer zichtbaar. Zo gaat het met een overbrugde beveiliging die niemand meer bijhoudt.',
          ],
          example: {
            kind: 'faded',
            text: 'De overvulbeveiliging LSHH 102 van tank T-101 is één niveauschakelaar. Vorig jaar trapte hij 6 keer uit, allemaal vals: de schakelaar was vervuild. Elke valse trip legt de fabriek 3 uur stil, bij 12 ton per uur: samen 216 ton gemiste productie. Het team stelt drie niveautransmitters met 2oo3-stemming voor.',
            ask: 'Lost 2oo3 dit probleem op, en maakt het de beveiliging zwakker?',
            reveal: 'Het lost het op en maakt de beveiliging niet zwakker: één vervuilde transmitter legt de fabriek niet meer stil, en als er één gevaarlijk faalt, trippen de andere twee nog.\n\nDe 216 ton valse stilstand verdwijnt dus. De wijziging zelf is wel een wijziging aan een beveiliging en vraagt dus zorg.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die hoog-hoog heeft ons zes keer voor niks stilgelegd. Prima, ga naar twee-uit-drie, maar het gaat via MOC en de C&E wordt dezelfde dag bijgewerkt.”',
      recall: [
        {
          q: 'Een beveiliging sluit de toevoer van een tank als de druk te hoog wordt. Hoe zwaar de eis is, staat in een niveau: SIL 1 tot 4. Deze beveiliging moet van SIL 1 naar SIL 2. Wat vraagt dat?',
          options: [
            'Ze moet een stuk sneller ingrijpen dan nu, zodra de druk te hoog is',
            'Ze moet later ingrijpen, zodat de operator eerst zelf iets kan doen',
            'Ze moet een klep erbij krijgen, want bij een hoger niveau hoort een extra klep',
            'Ze moet betrouwbaarder zijn: hooguit 1 op de 100 keer weigeren, niet 1 op de 10',
          ],
          answer: 'Ze moet betrouwbaarder zijn: hooguit 1 op de 100 keer weigeren, niet 1 op de 10',
          why: 'Elk niveau maakt de toegestane kans op weigeren tien keer kleiner. Hoe je dat haalt, staat niet vast: betere sensoren, vaker testen of iets dubbel uitvoeren. Een tweede klep kan dus helpen, maar hoort niet vanzelf bij een niveau.',
        },
        {
          q: 'Eén schakelaar beschermt een tank tegen overlopen. Het team wil hem vervangen door drie meters, waarvan er twee het eens moeten zijn. Iemand zegt: “Dat is veiliger, dus we kunnen het morgen ombouwen.” Wat antwoord je?',
          options: [
            'Eerst beoordelen we de wijziging, en we testen voor gebruik.',
            'Eerst passen we de tekening aan, en dan bouwen we om.',
            'Eerst bouwen we om, en we testen bij de jaarlijkse controle.',
            'Eerst wachten we de volgende risicostudie van de fabriek af.',
          ],
          answer: 'Eerst beoordelen we de wijziging, en we testen voor gebruik.',
          why: 'Ook een verbetering kan een fout bevatten, en zonder beoordeling en test merk je die pas als de tank overloopt. Een kloppende tekening of een test maanden later haalt dat gevaar niet weg. Zo’n beoordeling heet management of change (MOC). Je hoeft er de grote risicostudie niet voor af te wachten.',
        },
        {
          q: 'Pomp P-101 viel vannacht vanzelf uit. In de cause-and-effectmatrix staat elke oorzaak in een rij en elk gevolg in een kolom. Je wilt weten welke beveiligingen deze pomp kunnen stoppen. Waar kijk je?',
          hint: 'Is een pomp die stopt een oorzaak of een gevolg?',
          options: [
            'In één rij: bij welke kolommen een kruisje staat',
            'In één kolom: bij welke rijen een kruisje staat',
            'In één kolom: bij welke rijen het vak leeg is',
            'In één rij: bij welke kolommen het vak leeg is',
          ],
          answer: 'In één kolom: bij welke rijen een kruisje staat',
          why: 'Een pomp die stopt is een gevolg, dus de pomp heeft een eigen kolom. Elk kruisje daarin hoort bij een oorzaak die de pomp stopt. Een rij lees je voor de omgekeerde vraag: wat doet deze ene beveiliging allemaal? Een leeg vak zegt dat de twee niets met elkaar te maken hebben.',
        },
        {
          q: 'Op het leidingschema van een fabriek staan bij een klep in een gasleiding de letters FC, van fail closed. De klep wordt met perslucht bediend. Wat gebeurt er als die perslucht wegvalt?',
          options: [
            'Hij blijft staan waar hij stond',
            'Hij gaat open, zodat er druk af kan',
            'Hij gaat dicht, ook zonder perslucht',
            'Hij gaat open of dicht, dat is toeval',
          ],
          answer: 'Hij gaat dicht, ook zonder perslucht',
          why: 'Fail closed betekent: dicht bij een storing. Een veer duwt de klep dicht zodra de lucht wegvalt. De ontwerper kiest dat als dicht de veilige stand is, zoals hier bij gas. Bij koelwater kan juist open veiliger zijn: fail open (FO).',
        },
        {
          q: 'Een tank raakt te vol. De gewone regeling krijgt het niet onder controle en op het alarm reageert niemand. De druk is nog normaal. Wat hoort nu als eerste in te grijpen?',
          options: [
            'De gewone regeling, met een tweede klep als reserve',
            'Een aparte beveiliging met een eigen sensor en klep',
            'De veiligheidsklep, die bij te hoge druk opengaat',
            'Een tweede alarm, dat bij een andere operator afgaat',
          ],
          answer: 'Een aparte beveiliging met een eigen sensor en klep',
          why: 'De regeling en de mens hebben allebei al gefaald, dus nu moet iets ingrijpen dat van geen van beide afhangt. Zo’n aparte beveiliging heet een SIS. De veiligheidsklep is de laag daarna: die opent pas bij te hoge druk en laat dan iets ontsnappen. Een tweede alarm vertrouwt weer op een mens.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Een tank heeft een alarm voor de operator en een aparte beveiliging die de toevoer afsluit. Valt de ene uit, dan moet de andere het nog doen. Wat kan ervoor zorgen dat ze toch samen uitvallen? Kies alle juiste antwoorden.',
          options: [
            'Ze gebruiken dezelfde niveausensor',
            'Ze grijpen in bij een ander niveau',
            'Ze draaien in dezelfde besturing',
            'Ze staan op dezelfde tekening',
          ],
          answers: [
            'Ze gebruiken dezelfde niveausensor',
            'Ze draaien in dezelfde besturing',
          ],
          why: 'Twee lagen helpen alleen als ze los van elkaar werken. Blijft een gedeelde sensor steken, dan zien ze allebei een halfvolle tank. Valt een gedeelde besturing uit, dan doen ze het allebei niet. Daarom heeft een SIS eigen sensoren en eigen logica. Een ander niveau is juist de bedoeling: eerst het alarm, dan de beveiliging.',
        },
        {
          q: 'Een team ontwerpt de beveiliging van een nieuwe chemische installatie. In de vergadering vallen vier afkortingen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['SIF', 'Eén beveiliging: een sensor, een besturing en een klep'],
            ['HAZOP', 'Samen stap voor stap nagaan wat er mis kan gaan'],
            ['LOPA', 'Bepalen hoeveel beveiliging er nog bij moet'],
            ['PFD', 'De kans dat de beveiliging niet werkt als het moet'],
          ],
          why: 'Ze volgen op elkaar. Met een HAZOP zoek je de gevaren, met een LOPA kijk je of er genoeg bescherming is. Is er te weinig, dan bouw je een SIF. De PFD laat zien of die betrouwbaar genoeg is.',
        },
      ],
      situation: {
        scene: 'Bij een klant in de chemie blijkt uit het ploegenlogboek dat een hogedrukbeveiliging op een reactor al vijf weken in overbrugging staat “voor het opstarten”. Productie zegt dat hij steeds vals tript en dat ze de stops niet kunnen betalen.',
        ask: 'Wat vraag je en wat stel je voor?',
        model: 'Wie heeft deze overbrugging goedgekeurd, staat hij op de lijst, en wat compenseert hem nu: extra rondes, een handmatige wacht? Vijf weken is geen opstarten. De valse trips zijn echte kosten, dus laten we hun oorzaak oplossen, of het nu de sensor, de tripwaarde of de stemming is, via MOC, en de beveiliging weer in bedrijf nemen. Ik escaleer vandaag naar de fabrieksmanager en de procesveiligheidsengineer.',
        rubric: [
          'Vraagt naar goedkeuring, de lijst en compenserende maatregelen',
          'Ziet de valse trips als oorzaak om op te lossen, niet als reden om te overbruggen',
          'Escaleert naar fabrieksleiding en procesveiligheid',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden uit hoe je een cause-and-effectmatrix leest, en waarom een overbrugde beveiliging een managementzaak is.',
      terms: [
        { term: 'Instrumenteel beveiligingssysteem', def: 'De aparte sensoren, logica en kleppen die een proces naar een veilige toestand brengen als de regeling faalt (IEC 61511). Kort: SIS.' },
        { term: 'Instrumentele beveiligingsfunctie', def: 'Eén beschermende functie van het SIS: sensor, logica en eindelement, met een eigen SIL. Kort: SIF.' },
        { term: 'Cause-and-effectmatrix', def: 'Een tabel met tripoorzaken als rijen en gevolgen als kolommen; een X betekent dat die oorzaak dat gevolg geeft. Kort: C&E.' },
        { term: 'Faalstand', def: 'Waar een klep heen gaat bij verlies van lucht of signaal: FC valt dicht, FO valt open, FL blijft staan.' },
        { term: 'Periodieke functietest', def: 'Een periodieke test dat een veiligheidsfunctie echt werkt, van sensor tot klep.' },
      ],
    },
    // Onderwerp: Regelkringen en PID
    {
      id: 'eng.drawings.loop',
      gist: 'Een regelkring meet, vergelijkt met het setpoint en corrigeert; SP, PV en OP samen laten zien of de kring het nog aankan.',
      figure: 'eng.drawings.loop',
      title: 'De regelkring',
      pre: [
        {
          q: 'Een vaatwasser draait een vast programma van 90 minuten zonder te meten hoe schoon de vaat is. Wat voor regeling is dat?',
          options: ['Gesloten regelkring', 'Open sturing', 'Cascaderegeling', 'PID-regeling'],
          answer: 'Open sturing',
          why: 'Het programma stopt na 90 minuten, ook als er nog vuil op de borden zit. Niets kijkt naar het resultaat, dus niets stuurt bij. Een gesloten regelkring zou meten hoe vuil het water nog is en dan langer of korter wassen.',
        },
      ],
      parts: [
        {
          id: 'parts',
          title: 'De delen van een regelkring',
          teach: [
            'Elke regelkring (control loop) heeft vier delen. Een sensor meet de proceswaarde (PV), zeg 72,4 °C. De regelaar (controller) vergelijkt die met het setpoint (SP), de streefwaarde, zeg 75 °C, en berekent de regelafwijking: SP − PV = 2,6 °C.\n\nEen actuator, het deel dat ingrijpt, bijvoorbeeld een stoomklep, verandert het proces. Wat de regelaar hem stuurt, is de uitgang (OP), 0 tot 100%. En het proces reageert, met enige vertraging.',
          ],
          why: [
            'Een regelkring sluit een lus: meten, vergelijken, ingrijpen. De afwijking SP − PV is alles wat de regelaar nodig heeft om te weten wat hij moet doen, en het proces reageert met vertraging.',
          ],
          simpler: [
            'Denk aan de thermostaat thuis. Een voeler meet de kamertemperatuur, de thermostaat vergelijkt die met wat je hebt ingesteld, en de ketel gaat harder of zachter. Het huis warmt daarna langzaam op. Zo werken de vier delen van een regelkring samen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'feedback',
          title: 'Terugkoppeling of niet',
          teach: [
            'Gesloten regelkring betekent terugkoppeling (feedback): meten, vergelijken, corrigeren, en weer opnieuw, vele keren per seconde.\n\nOpen sturing betekent dat het resultaat niet gemeten wordt: een timer, een vaste klepstand, een recept dat zegt “10 minuten verwarmen”. Open sturing kan niet corrigeren voor verstoringen (disturbances), veranderingen van buitenaf zoals kouder product of lagere stoomdruk.',
          ],
          why: [
            'Alleen een gemeten resultaat kan teruggekoppeld worden. Bij open sturing weet niets of het resultaat klopt, dus een verstoring van buitenaf blijft onopgemerkt en ongecorrigeerd.',
          ],
          simpler: [
            'Denk aan een koorddanser. Met open ogen merk je meteen dat je scheef hangt en corrigeer je. Met een blinddoek een vast stappenplan afwerken laat een zijwind onopgemerkt. Het ene is terugkoppeling, het andere open sturing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'faceplate',
          title: 'SP, PV en OP lezen',
          teach: [
            'Elk regelaarvenster (faceplate), het kleine venster op het bedieningsscherm, toont drie getallen: SP, PV en OP. Samen vertellen ze het verhaal.\n\nPV onder SP met OP op 100%: de actuator zit aan zijn maximum, helemaal open, en de kring kan niet meer; de klep is te klein of de stoomtoevoer te laag. OP op 0% en PV nog steeds boven SP: de verstoring is groter dan de actuator aankan.',
          ],
          why: [
            'SP, PV en OP samen laten zien of de regelaar kan wat hij vraagt. Staat OP op een grens terwijl PV naast SP zit, dan ligt het aan de actuator of het proces, niet aan de regelaar.',
          ],
          simpler: [
            'Denk aan een sporthorloge dat je doel, je huidige hartslag en je inspanning laat zien. Zit je ver onder je doel terwijl je al op maximale inspanning zit, dan helpt harder proberen niet. Zo vertellen SP, PV en OP samen het verhaal van een kring.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modes',
          title: 'Standen van een regelaar',
          teach: [
            'Standen: AUTO, de regelaar regelt. HAND (MAN), de operator zet de uitgang zelf. CAS (cascade), het setpoint komt van een andere regelaar.\n\nOnderzoeken sinds de jaren negentig vinden steeds weer dat maar zo’n derde van de regelkringen goed presteert, en dat veel kringen in hand staan. “Hoeveel kringen staan er in hand, en waarom?” is een vraag waarmee je de aandacht van een engineer hebt.',
          ],
          why: [
            'De stand zegt wie de uitgang bepaalt: de regelaar, de operator of een andere regelaar. Staat een kring in hand, dan corrigeert niets meer voor verstoringen, dus veel kringen in hand betekent veel onbewaakt proces.',
          ],
          simpler: [
            'Denk aan een camera met een automatische en een handmatige stand. In de automatische stand kiest de camera zelf de sluitertijd. In de handmatige stand doe jij dat, en past niemand zich nog aan als het licht verandert. Zo is een regelaar in hand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'delays',
          title: 'Vertragingen in het proces',
          teach: [
            'De vertraging doet ertoe. Dode tijd (dead time) is de tijd voordat de PV überhaupt begint te bewegen; traagheid (lag) is hoe langzaam hij daarna volgt. Hoe langer de vertragingen, hoe rustiger de regelaar moet zijn, anders gaat de kring slingeren.\n\nIn de figuur kun je het proberen: een tankniveau met een klep, een regelaar in Hand, P of PI, en een storing op de afvoer. Een scherpe vraag bij elke kring: wat doet de PV als iemand verderop een klep opendraait?',
          ],
          why: [
            'Een correctie werkt pas na de dode tijd en dan traag door de traagheid. Corrigeert de regelaar in die tijd te hard, dan schiet hij door en moet hij terug: de kring slingert.',
          ],
          simpler: [
            'Denk aan een douche met een lange leiding. Draai je de kraan warmer, dan komt er eerst niets, en dan pas verandert het water. Wie intussen blijft draaien, brandt zich straks. Zo gaat het met een regelaar die te hard corrigeert bij een vertraging.',
          ],
          example: {
            kind: 'worked',
            text: 'Een melkpasteur moet het product 15 seconden op 72 °C houden. TT 401, de temperatuurtransmitter, meet 71,2 °C. TIC 401, de regelaar, heeft een setpoint van 72,5 °C, dus de regelafwijking is 1,3 °C. De uitgang stijgt van 45% naar 58%, heetwaterklep TV 401 gaat verder open, en in zo’n 40 seconden is de temperatuur 72,5.\n\nLos daarvan: als de temperatuur onder 72,0 °C zakt, stuurt een omschakelklep (divert valve) de melk terug naar de balanstank. Dat is een voedselveiligheidsfunctie, onafhankelijk van de regelkring.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die kring staat al maanden in hand op veertig procent. Niemand vertrouwt hem in automaat, dus de operators zitten er maar bovenop.”',
      recall: [
        {
          q: 'Een tank wordt verwarmd met stoom. Een regelaar houdt hem met de stoomklep op 60 graden. De meting staat nu op 63 graden. Wat doet de regelaar?',
          options: [
            'Hij zet de stoomklep iets verder dicht, want er is minder warmte nodig',
            'Hij zet de stoomklep iets verder open, want de meting is gestegen',
            'Hij laat de stoomklep staan, want hij grijpt pas in onder de 60 graden',
            'Hij zet de stoomklep helemaal open, om sneller terug te zijn op 60',
          ],
          answer: 'Hij zet de stoomklep iets verder dicht, want er is minder warmte nodig',
          hint: 'Is de tank te warm of te koud? En wat doet stoom met de tank?',
          why: 'De tank is 3 graden te warm, dus er moet minder stoom in. De regelaar trekt de gemeten waarde (PV) af van de gewenste waarde (SP): 60 − 63 = −3. Die min betekent hier dat de klep verder dicht moet.',
        },
        {
          q: 'Een regelaar houdt een tank warm met een stoomklep. De tank is al uren veel te koud, en de regelaar vraagt de hele tijd 100%: de klep helemaal open. Wat zegt dat?',
          options: [
            'De regelaar is te zacht ingesteld en moet harder gaan sturen',
            'De temperatuurmeter is kapot, want de tank kan niet zo koud zijn',
            'De gewenste temperatuur is verkeerd ingevoerd en moet lager',
            'De regelaar doet al wat hij kan: er komt te weinig warmte binnen',
          ],
          answer: 'De regelaar doet al wat hij kan: er komt te weinig warmte binnen',
          why: 'Harder sturen dan helemaal open kan niet, dus anders instellen helpt niet. Kijk waarom de warmte tekortschiet: een klep die blijft hangen, te weinig stoom, of een klep die te klein is voor deze tank.',
        },
        {
          q: 'Open sturing betekent: iets doen zonder te meten of het gelukt is. Welk apparaat werkt zo?',
          hint: 'Vraag bij elk voorbeeld: kijkt het ergens naar wat het resultaat is?',
          options: [
            'Een thermostaat die de verwarming schakelt op temperatuur',
            'De cruisecontrol van een auto op de snelweg',
            'Een regelaar die een tank op 60% gevuld houdt',
            'Een timer die een pomp 10 minuten laat draaien',
          ],
          answer: 'Een timer die een pomp 10 minuten laat draaien',
          why: 'De pomp stopt na 10 minuten, ook als de tank dan nog leeg is of allang overloopt. De andere drie meten iets (temperatuur, niveau, snelheid) en sturen bij als het afwijkt.',
        },
        {
          q: 'Een regelaar stuurt een klep en houdt zo een tank op temperatuur. De operator zet hem op HAND. Wie bepaalt nu hoe ver de klep openstaat?',
          options: [
            'De operator: de klep blijft staan zoals hij hem zet',
            'De regelaar, die nu zo hard mogelijk bijstuurt',
            'Een andere regelaar, die de temperatuur doorgeeft',
            'Niemand: de klep valt vanzelf dicht en blijft dicht',
          ],
          answer: 'De operator: de klep blijft staan zoals hij hem zet',
          why: 'De regelaar meet nog wel, maar doet niets meer met de klep. Wordt de tank te warm of te koud, dan moet een mens dat zien en zelf ingrijpen. Daarom wil je een regelaar niet zonder reden lang op hand laten staan.',
        },
        {
          q: 'Een regelaar stuurt met een klep de temperatuur van een tank. Wat de klep doet, merk je pas na tien minuten. Na elke correctie schiet de temperatuur door en slingert ze. Welke aanpassing past het best?',
          options: [
            'De regelaar harder laten corrigeren, zodat de afwijking snel weg is',
            'De regelaar zachter laten corrigeren, zodat het effect eerst aankomt',
            'De gewenste temperatuur lager zetten, zodat de afwijking kleiner is',
            'De klep met de hand bedienen, zodat de tien minuten wegvallen',
          ],
          answer: 'De regelaar zachter laten corrigeren, zodat het effect eerst aankomt',
          why: 'Tien minuten lang lijkt een correctie niets te doen. Corrigeert de regelaar intussen hard door, dan is het straks veel te veel. Met de hand sturen helpt niet: de vertraging zit in de tank, niet in de regelaar.',
        },
      ],
      practice: [
        {
          q: 'Een regelaar houdt een oven op temperatuur en herhaalt daarvoor de hele tijd dezelfde vier stappen. Zet ze op volgorde, te beginnen bij de meting.',
          kind: 'order',
          items: [
            'Een sensor meet hoe warm de oven is',
            'De regelaar vergelijkt die meting met de gewenste warmte',
            'Bij verschil stuurt hij de gasklep bij',
            'Door die andere klepstand wordt de oven warmer of kouder',
          ],
          why: 'Zonder meting is er niets te vergelijken, en zonder verschil weet de regelaar niet welke kant hij op moet. Pas daarna verandert de oven, en die verandering wordt weer gemeten. Zo is de kring rond. Daarom heet het een regelkring.',
        },
        {
          q: 'Een technicus zet een stoomklep verder open en kijkt wat de temperatuur van een tank doet. Hij gebruikt vier woorden. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Dode tijd', 'De tijd voordat de temperatuur begint te veranderen'],
            ['Traagheid (lag)', 'Hoe langzaam de temperatuur daarna verder oploopt'],
            ['Verstoring', 'Een verandering van buitenaf, zoals kouder water'],
            ['Setpoint', 'De temperatuur die je wilt hebben'],
          ],
          why: 'Eerst gebeurt er niets: dat is de dode tijd. Daarna komt de temperatuur langzaam op gang: de traagheid. Hoe langer beide duren, hoe rustiger een regelaar moet sturen, anders stuurt hij bij voordat hij het effect ziet.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant met een sproeidroger, die een vloeistof met hete lucht tot poeder droogt. Operators klagen dat de uitlaattemperatuur schommelt, en dat raakt het vochtgehalte van het product. In het DCS zie je dat TIC 210 in HAND staat, op 40% uitgang.',
        ask: 'Wat vraag je?',
        model: 'Waarom staat deze kring in hand, en sinds wanneer? Als hij in hand is gezet omdat hij in automaat ging slingeren, kan de oorzaak de inregeling zijn of een plakkende klep, en dat is op te lossen. Zolang hij in hand staat, wordt elke verandering in voeding of weer met de hand gecorrigeerd, dus die schommelingen zijn logisch. Wie zou er deze week met de operators naar kunnen kijken?',
        rubric: [
          'Ziet dat de kring in hand staat en vraagt waarom',
          'Koppelt de handstand aan de temperatuurschommelingen',
          'Stelt voor een regeltechnicus naar inregeling of klep te laten kijken',
        ],
      },
      sayIt: 'Leg een operator in 60 seconden uit wat SP, PV en OP betekenen op een regelaarvenster.',
      terms: [
        { term: 'Setpoint (SP)', def: 'De waarde die de regelaar probeert te bereiken.' },
        { term: 'Proceswaarde (PV)', def: 'De gemeten werkelijke waarde.' },
        { term: 'Uitgang (OP)', def: 'Wat de regelaar naar de actuator stuurt, 0 tot 100%.' },
        { term: 'Regelafwijking', def: 'Setpoint min proceswaarde: hoe ver het proces van zijn streefwaarde zit.' },
        { term: 'Gesloten regelkring', def: 'Regelen met terugkoppeling: meten, vergelijken, corrigeren, herhalen.' },
        { term: 'Open sturing', def: 'Sturen zonder het resultaat te meten, zoals een timer; kan verstoringen niet corrigeren.' },
      ],
    },
    {
      id: 'eng.drawings.pid_control',
      gist: 'P reageert op de afwijking, I haalt de blijvende afwijking weg maar kan doorschieten, D remt af; de meeste industriële kringen draaien PI.',
      title: 'PID-regeling: het gevoel erachter',
      pre: [
        {
          q: 'Een regelaar houdt een tank op 60 graden. Hoe verder de tank onder de 60 zit, hoe verder hij de stoomklep opent. Meer doet hij niet. Nu komt er de hele dag kouder water binnen. Waar komt de temperatuur tot rust?',
          options: [
            'Op 60 graden, want de klep opent tot de afwijking weg is',
            'Iets onder de 60 graden, want anders gaat de klep weer dicht',
            'Ze komt niet tot rust, want ze slingert rond de 60 graden',
            'Ver onder de 60 graden, want de klep merkt het koude water niet',
          ],
          answer: 'Iets onder de 60 graden, want anders gaat de klep weer dicht',
          why: 'Er is nu meer stoom nodig, dus de klep moet verder open blijven. Dat doet deze regelaar pas bij een verschil. Op 60 graden zou de extra stoom stoppen. Wat overblijft, heet de blijvende afwijking. Een regelaar met een I-deel werkt die weg.',
        },
      ],
      parts: [
        {
          id: 'p',
          title: 'P: evenredig reageren',
          teach: [
            'Een PID-regelaar combineert drie acties, P, I, D. Elk kijkt op een eigen manier naar de afwijking (error), het verschil tussen setpoint en proceswaarde.\n\nP (proportioneel): de uitgang verandert evenredig met de huidige afwijking. De versterking (gain) bepaalt hoeveel: de verandering van de uitgang is de versterking maal de verandering van de afwijking. Meer versterking betekent een sterkere, snellere reactie.',
          ],
          why: [
            'P duwt evenredig met de afwijking: meer versterking is een sterkere duw. Duw je te sterk, dan schiet de waarde voorbij het setpoint en moet de regelaar terugduwen.',
          ],
          simpler: [
            'Denk aan een elastiek waaraan je trekt. Hoe verder je het uitrekt, hoe harder het terugtrekt. P werkt zo: hoe groter de afwijking, hoe groter de uitgang. De versterking bepaalt hoe stug het elastiek is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'offset',
          title: 'I haalt de afwijking weg',
          teach: [
            'Alleen P laat een blijvende afwijking achter, de offset: die gaat nooit weg, omdat P een afwijking nodig heeft om uitgang te geven. Te veel versterking laat de kring slingeren (oscillate), op en neer gaan.\n\nI (integrerend): telt de afwijking op in de tijd en blijft duwen tot de afwijking nul is. Dat haalt de offset weg. Te veel I geeft doorschot, de waarde schiet voorbij het setpoint, en langzaam slingeren.',
          ],
          why: [
            'P heeft een afwijking nodig om uitgang te geven, dus er blijft een restafwijking. I telt de afwijking op in de tijd en blijft duwen tot die nul is, maar te veel I schiet door.',
          ],
          simpler: [
            'Denk aan de vlotter in een stortbak. Het vlotterventiel sluit pas als het water bijna op niveau is, dus zolang er water gebruikt wordt, blijft een klein tekort. Een geduldige hand die het ventiel steeds verder opendraait tot het tekort weg is, doet wat I doet.',
          ],
          ask: ['r1'],
        },
        {
          id: 'windup',
          title: 'Windup en D',
          model: { id: 'eng.drawings.pid_control.windup', after: 0 },
          teach: [
            'Integrator-windup: als de actuator lang tegen zijn grens zit, blijft de I-term groeien, en daarna schiet de kring flink door. Moderne regelaars hebben anti-windup die dat groeien stopt.\n\nD (differentiërend): reageert op hoe snel de afwijking verandert, en remt dus af vóór het doorschieten. Hij is gevoelig voor ruis op de meting, dus de meeste industriële kringen draaien PI, met D uit.',
          ],
          why: [
            'Zit de actuator tegen zijn grens, dan kan I de afwijking niet wegwerken en blijft groeien. Bij de omslag duwt die opgebouwde waarde de kring voorbij het setpoint. D remt vooruit, maar versterkt ook ruis.',
          ],
          simpler: [
            'Denk aan een klemmende deur waar je steeds harder tegen duwt. De deur beweegt niet, dus je kracht blijft groeien. Geeft de deur dan mee, dan val je erdoorheen. Dat is windup: de opgebouwde kracht schiet door als de blokkade weg is.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'trend',
          title: 'Gedrag op een trend',
          teach: [
            'Op een trend: een trage kring kruipt in minuten naar het setpoint zonder doorschot. Een agressieve kring schiet door en slingert daarna langzaam uit. Een instabiele kring slingert steeds harder.\n\nMaar slingeren ligt niet altijd aan de inregeling (tuning): een plakkende klep (stiction, van static friction) geeft een zaagtand op de uitgang en blokvormige stappen in de proceswaarde. Check de klep voordat je opnieuw inregelt.',
          ],
          why: [
            'Elk gedrag op een trend heeft een oorzaak: te trage, te agressieve of instabiele inregeling, of een klep die blijft hangen. Een zaagtand en blokstappen wijzen op de klep, niet op de inregeling.',
          ],
          simpler: [
            'Denk aan een kind op een schommel. Een zacht duwtje geeft een rustige beweging. Te hard duwen laat de schommel doorschieten en uitzwaaien. Duw je op het verkeerde moment, dan zwaait de schommel hoger en hoger. Zo zien trage, agressieve en instabiele kringen eruit.',
          ],
          example: {
            kind: 'worked',
            text: 'Een PI-niveauregeling op een buffertank, setpoint 60%. De trend laat het niveau elke 4 minuten slingeren tussen 52 en 68%, met de uitgang tussen 20 en 80%.\n\nDe regeltechnicus zet de kring in hand op 50%: het slingeren stopt, dus de kring veroorzaakt het zelf. Daarna een kleptest: uitgang van 50 naar 51%, niets beweegt; naar 53%, de klep springt.\n\nDe oplossing is de klep (de pakking, de afdichting om de klepsteel, en de positioner, die de klep in de stand zet die de regelaar vraagt), niet een nieuwe inregeling.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'tuning',
          title: 'Inregelen kiezen',
          teach: [
            'Inregelen is de versterking en de integratietijd kiezen. Engineers discussiëren over de methode: de klassieke regels van Ziegler-Nichols mikken erop dat elke slinger een kwart is van de vorige, en dat is agressief. Veel procesfabrieken kiezen nu voor lambda-tuning, waarbij je kiest hoe snel de kring tot rust moet komen.\n\nIn de praktijk draaien veel kringen nog op de fabrieksinstellingen. Een scherpe vraag: wanneer is deze kring voor het laatst ingeregeld, en is de klep eerst getest?',
          ],
          why: [
            'Inregelen kiest hoe hard en hoe snel de regelaar reageert. Ziegler-Nichols zoekt de grens van stabiliteit op, lambda-tuning kiest de gewenste snelheid zelf. Een klep die slecht werkt, maakt elke inregeling waardeloos.',
          ],
          simpler: [
            'Denk aan een gitaar stemmen. Je draait aan een pin tot de toon klopt. Een gitaar met een gebroken snaar stem je niet goed, hoe lang je ook draait. Zo moet de klep eerst werken voordat je een kring opnieuw inregelt.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat je aan de inregeling zit: zet hem in hand en geef de klep een stapje. Heel vaak is het een plakkende klep, niet de PID.”',
      recall: [
        {
          q: 'Een regelaar houdt het niveau in een tank vast. Hoe groter de afwijking, hoe verder hij de klep verzet, en meer doet hij niet. De operator zet hem twee keer zo fel. Wat gebeurt er bij dezelfde afwijking als eerst?',
          options: [
            'De klep gaat even ver, maar hij beweegt eerder',
            'De klep gaat twee keer zo ver, en de afwijking gaat helemaal weg',
            'De klep gaat verder en verder, tot de afwijking weg is',
            'De klep gaat twee keer zo ver, en er blijft een kleine afwijking',
          ],
          answer: 'De klep gaat twee keer zo ver, en er blijft een kleine afwijking',
          hint: 'Deze regelaar beweegt de klep vanwege een afwijking. Wat doet hij als die er niet meer is?',
          why: 'Hij vertaalt de afwijking in een klepstand, en dat doet hij nu dubbel. De afwijking wordt kleiner, maar gaat niet naar nul: zonder afwijking zou de klep weer teruggaan. Steeds verder blijven duwen doet alleen een regelaar met een I-deel.',
        },
        {
          q: 'Een regelaar heeft drie delen. P kijkt hoe groot de afwijking nu is, I telt de afwijking op in de tijd en D kijkt hoe snel ze verandert. Een tank blijft de hele dag 2 graden te koud. Welk deel lost dat op?',
          options: ['P, want 2 graden is een vaste en kleine afwijking', 'D, want dat deel reageert van de drie het snelst', 'I, want daar wordt de correctie met de tijd groter', 'Geen van de drie, want de meting staat verkeerd'],
          answer: 'I, want daar wordt de correctie met de tijd groter',
          why: 'P ziet de hele dag dezelfde 2 graden en doet dus de hele dag hetzelfde. D ziet niets veranderen. Bij I telt elke minuut mee, dus de klep gaat verder open tot de 2 graden weg zijn. I is de collega die blijft terugkomen tot het echt geregeld is.',
        },
        {
          q: 'De temperatuur van een oven gaat op en neer, en elke keer een stukje verder. Een regelaar stuurt de brander. Wat is er waarschijnlijk aan de hand?',
          options: [
            'De regelaar corrigeert te zacht en loopt achter de oven aan',
            'De regelaar corrigeert te hard en jaagt het slingeren zelf op',
            'De regelaar mist het deel dat een vaste afwijking wegwerkt',
            'De meting wijkt de hele tijd evenveel af van de echte waarde',
          ],
          answer: 'De regelaar corrigeert te hard en jaagt het slingeren zelf op',
          why: 'Elke correctie schiet door, en dan is de volgende correctie nog groter. Vergelijk het met een stuur dat je te ver omgooit. Zet de regelaar minder fel. Een te zachte regelaar is traag, maar maakt de uitslag niet groter.',
        },
        {
          q: 'Een regelaar stuurt een klep. Je ziet twee lijnen op het scherm. Wat de regelaar vraagt, loopt langzaam op en zakt dan weer. De temperatuur staat steeds een tijd stil en verspringt dan ineens. Wat vermoed je?',
          options: ['De klep blijft plakken en schiet dan los', 'De regelaar stuurt te zacht en is te traag', 'De temperatuurmeter geeft een onrustig signaal', 'De gewenste temperatuur staat te hoog'],
          answer: 'De klep blijft plakken en schiet dan los',
          why: 'De regelaar vraagt langzaam meer, maar de klep zit vast, dus er verandert niets. Dan schiet hij los en springt te ver, en begint het andersom. Anders instellen helpt niet; de klep moet onderhoud krijgen.',
        },
        {
          q: 'Een regelaar kan ook letten op hoe snel de gemeten waarde verandert. Dat is het D-deel. In veel fabrieken staat dat deel uit. Wat is de reden?',
          options: [
            'Het werkt een vaste afwijking weg, en die is er meestal niet',
            'Het werkt met de hand wel, maar in automaat niet',
            'Het ziet kleine trillingen in de meting als grote veranderingen',
            'Het reageert zo traag dat de klep te laat beweegt',
          ],
          answer: 'Het ziet kleine trillingen in de meting als grote veranderingen',
          why: 'Bijna elke meting trilt een beetje. Zo’n trilling is klein maar snel, en D let nu eenmaal op snelheid. De klep gaat dan de hele tijd heen en weer en slijt. Daarom gebruiken veel regelaars alleen P en I.',
        },
        {
          q: 'Een engineer stelt een regelaar in met lambda-tuning. Daarbij kiest ze zelf één getal. De andere instellingen rekent ze uit met hoe het proces reageert. Wat zegt het getal dat ze kiest?',
          hint: 'Lambda is een tijd. Waar zou een engineer in gewone woorden om vragen als een kring te wild reageert?',
          options: [
            'Hoe ver de klep in normaal bedrijf openstaat',
            'Hoeveel de waarde er blijvend naast mag zitten',
            'Hoe snel de waarde weer rustig moet zijn',
            'Hoe lang de klep erover doet om te bewegen',
          ],
          answer: 'Hoe snel de waarde weer rustig moet zijn',
          why: 'Kiest ze een korte tijd, dan moet de regelaar hard ingrijpen, met kans op doorschieten. Een lange tijd geeft een rustig proces dat trager herstelt. Hoe het proces zelf reageert, kan ze niet kiezen, alleen meten.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Een regelaar houdt een oven op temperatuur met een gasklep. Je kijkt een tijd mee naar de klep en de temperatuur. Welk deel van de regelaar zie je aan het werk?',
          pairs: [
            ['P', 'De oven is ineens veel te koud en de klep gaat meteen een flink stuk open'],
            ['I', 'De oven blijft een klein beetje te koud en de klep gaat langzaam verder open'],
            ['D', 'De oven is nog te koud maar warmt heel snel op, en de klep gaat alvast wat dicht'],
            ['Anti-windup', 'De klep stond lang helemaal open, en toch schiet de oven niet ver door'],
          ],
          why: 'P kijkt naar nu: een grote afwijking geeft een grote stap. I telt op wat geweest is en duwt door, ook bij een kleine afwijking. D let op de snelheid en remt vooruit. Anti-windup stopt het optellen van I zolang de klep niet verder kan.',
        },
        {
          q: 'Een regelaar houdt een tank op temperatuur. Op het scherm zie je hoe de temperatuur verloopt na een verandering. Welke beelden wijzen op een regelaar die te hard corrigeert? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze kruipt er minuten over om op de gewenste waarde te komen',
            'Ze staat steeds even stil en verspringt dan ineens',
            'Ze schiet voorbij de gewenste waarde en zwaait dan uit',
            'Ze slingert, en elke slingering is groter dan de vorige',
          ],
          answers: ['Ze schiet voorbij de gewenste waarde en zwaait dan uit', 'Ze slingert, en elke slingering is groter dan de vorige'],
          why: 'Een te harde correctie schiet voorbij het doel, en als de slingering groeit, maakt elke correctie het erger. Naar de gewenste waarde kruipen is juist te zacht. Stilstaan en verspringen wijst op een klep die blijft hangen en dan losschiet.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant in de chemie. Een operator zegt: “De stoomdrukregeling is slecht, hij slingert altijd. Iemand moet hem opnieuw inregelen.” De regeltechnicus is twee weken op vakantie.',
        ask: 'Wat vraag of stel je voor?',
        model: 'Heeft iemand hem een paar minuten in hand gezet: stopt het slingeren dan? Zo ja, dan veroorzaakt de kring het zelf, en is de volgende check of de klep soepel beweegt bij kleine stapjes in de uitgang. Blijft hij in hand ook slingeren, dan zit de oorzaak stroomopwaarts, een verstoring, en helpt opnieuw inregelen niet. Hoe dan ook: laten we dat verzamelen voordat de technicus terug is.',
        rubric: [
          'Stelt de handtest voor om te zien of de kring het slingeren veroorzaakt',
          'Noemt het controleren van de klep op stiction',
          'Scheidt een kringprobleem van een verstoring stroomopwaarts',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden in gewone woorden uit wat P, I en D elk doen.',
      terms: [
        { term: 'P, I, D', def: 'Proportioneel (reageer op afwijking), integrerend (haal offset weg), differentiërend (rem bij snelle verandering).' },
        { term: 'Versterking', def: 'Hoe sterk de uitgang reageert op de afwijking: versterking 2 maakt van 5% afwijking 10% uitgang.' },
        { term: 'Offset', def: 'Een blijvende afwijking die overblijft bij alleen P-regeling.' },
        { term: 'Doorschot', def: 'De proceswaarde die voorbij het setpoint schiet voordat hij tot rust komt.' },
        { term: 'Integrator-windup', def: 'De I-term die blijft groeien terwijl de actuator tegen zijn grens zit, met daarna flink doorschot.' },
        { term: 'Stiction', def: 'Een klep die blijft plakken en dan springt, waardoor de kring gaat slingeren.' },
      ],
    },
    {
      id: 'eng.drawings.tuning',
      gist: 'Een staptest levert procesversterking, dode tijd en tijdconstante; bij lambda-tuning kies je λ, dan is Kc = τ / (Kp × (λ + θ)).',
      title: 'Een kring inregelen: staptest en inregelmethodes',
      pre: [
        {
          q: 'Een engineer wil de regelaar van een oventemperatuur goed instellen. De klep voor het gas heeft ze al nagekeken: die werkt. Wat doet ze nu eerst?',
          options: [
            'De instellingen overnemen van een andere oven in de fabriek',
            'De regelaar feller zetten tot de operators beginnen te klagen',
            'De regelaar sneller laten bijsturen tot de temperatuur rustig is',
            'De klep zelf iets verzetten en bijhouden wat de temperatuur doet',
          ],
          answer: 'De klep zelf iets verzetten en bijhouden wat de temperatuur doet',
          why: 'Elke oven reageert anders. Pas als ze weet hoe lang het duurt en hoeveel de temperatuur verandert, kan ze goede instellingen uitrekenen. Deze proef heet een staptest.',
        },
      ],
      parts: [
        {
          id: 'bump',
          title: 'De staptest',
          model: { id: 'eng.drawings.tuning.bump', after: 0 },
          teach: [
            'Inregelen begint met een staptest (bump test): de kring in hand, de uitgang een paar procent verzet, de PV vastgelegd. Er komen drie getallen uit. Procesversterking (process gain): de PV-verandering gedeeld door de uitgangsverandering, beide in % van het bereik. Dode tijd: tot de PV begint te bewegen. Tijdconstante: vanaf dan tot hij 63% van zijn eindverandering heeft gemaakt.',
          ],
          why: [
            'Je zet de kring in hand zodat de regelaar niet meecorrigeert: dan zie je puur hoe het proces op een stap reageert. Die reactie geeft de versterking, de dode tijd en de tijdconstante.',
          ],
          simpler: [
            'Denk aan kloppen op een muur om te horen hoe hol die is. Je geeft een korte tik en luistert naar wat terugkomt. Een staptest is zo’n tik op het proces: je verzet de uitgang een beetje en kijkt hoe de PV antwoordt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'lambda',
          title: 'Lambda-tuning',
          teach: [
            'Lambda-tuning voor een PI-regelaar: je kiest λ (lambda), hoe snel de kring tot rust moet komen, vaak één tot drie tijdconstanten en nooit korter dan de dode tijd.\n\nDan is de regelaarversterking Kc = τ / (Kp × (λ + θ)), met τ de tijdconstante, Kp de procesversterking en θ de dode tijd. De integratietijd Ti is gelijk aan τ. Een zo ingeregelde kring voert een setpointwijziging uit in zo’n 4λ, zonder doorschot. Niveaukringen op tanks vragen andere formules.',
          ],
          why: [
            'De regelaar neemt het procesgedrag over: een grotere λ geeft minder versterking en dus een tragere, rustigere kring. Zo bepaal je zelf hoe snel de kring tot rust komt, zonder doorschot.',
          ],
          simpler: [
            'Denk aan het opwarmen van een pan melk. Je kiest zelf hoe snel de melk heet moet worden. Op laag vuur duurt het langer maar kookt de melk nauwelijks over; op hoog vuur gaat het snel maar moet je opletten. Zo kies je bij lambda-tuning hoe snel de kring tot rust komt en volgt de rest daaruit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'zn',
          title: 'Ziegler-Nichols',
          teach: [
            'Ziegler-Nichols (1942) werkt anders: verhoog een P-versterking tot de kring blijvend slingert. Die kritische versterking is Ku, de slingertijd Pu. Voor PI: Kc = 0,45 × Ku en Ti = Pu / 1,2.\n\nDe instellingen mikken erop dat elke slinger een kwart is van de vorige: snel, maar met doorschot. En een draaiende fabriek blijvend laten slingeren is riskant. Veel praktijkmensen noemen het een slechte keuze voor productieprocessen; het blijft nuttige geschiedenis.',
          ],
          why: [
            'Ziegler-Nichols zoekt de grens van stabiliteit op en neemt een vast deel daarvan. Je moet de kring dus laten slingeren, en de gekozen instellingen laten de kring daarna doorschieten.',
          ],
          simpler: [
            'Denk aan een duikplank waarop je veert tot de plank blijft meeveren. Zo vind je de grens: nog net stabiel veren. Ziegler-Nichols doet dat met een regelaar. In een draaiende fabriek wil je zo’n grens liever niet opzoeken.',
          ],
          ask: ['r3'],
        },
        {
          id: 'units',
          title: 'De eenhedenval',
          teach: [
            'De eenhedenval. Sommige regelaars vragen een proportionele band (proportional band) in plaats van een versterking: PB = 100 / Kc, in %, dus versterking 2 is een band van 50%. De integratie kan staan in minuten, seconden, of herhalingen per minuut (repeats per minute), wat 1 / Ti is.\n\nInstellingen overnemen tussen twee DCS-merken zonder om te rekenen is een klassieke fout, net als PID-vormen (ideaal, serie, parallel) door elkaar halen zodra D aanstaat.',
          ],
          why: [
            'Merken schrijven dezelfde instelling anders op: band of versterking, minuten of seconden. Neem je het getal over zonder de eenheid, dan krijgt de kring een versterking of tijd die ver naast de bedoelde ligt.',
          ],
          simpler: [
            'Denk aan een recept uit het buitenland met een oventemperatuur in Fahrenheit. Lees je het getal alsof het Celsius is, dan wordt de oven veel te heet. Hetzelfde getal betekent iets anders in een andere eenheid, ook bij een regelaar van een ander merk.',
          ],
          ask: ['r2'],
        },
        {
          id: 'experts',
          title: 'Waar experts over discussiëren',
          teach: [
            'Waar experts over discussiëren: inregelen op setpointwijzigingen of op verstoringen, waar de meeste proceskringen vooral mee te maken hebben; strak regelen of rustig regelen.\n\nDe meeste DCS’en hebben een autotuner die de staptest voor je doet, maar die heeft nog steeds een werkende klep en een rustig proces tijdens de test nodig. Een scherpe vraag: op welke staptest is deze inregeling gebaseerd, en hoe snel moet deze kring zijn?',
          ],
          why: [
            'Een autotuner automatiseert de staptest, niet het oordeel. Staat de klep te plakken of beweegt het proces tijdens de test, dan meet hij ruis en rekent daar netjes verkeerde instellingen uit.',
          ],
          simpler: [
            'Denk aan een stuurautomaat op een boot. Die houdt de koers, maar alleen als het roer vrij beweegt en de wind niet net wegvalt. Een autotuner is zo’n hulp: die neemt het werk over, niet het oordeel over de omstandigheden.',
          ],
          example: {
            kind: 'faded',
            text: 'Een temperatuurkring, bereik 0–150 °C. Staptest in hand: uitgang van 40 naar 45%. De temperatuur begint na 20 seconden te bewegen en komt 7,5 °C hoger tot rust: 5% van het bereik, dus de procesversterking is 1,0. Na 80 seconden had hij 63% van die stijging gemaakt, dus de tijdconstante is 60 seconden. De technicus kiest λ = 60 seconden voor een rustige kring en vult Kc = 0,75 en Ti = 60 s in.',
            ask: 'Past dit bij een rustige kring, en wat verwacht je van een setpointwijziging?',
            reveal: 'Ja: Kc = 60 / (1,0 × (60 + 20)) = 0,75 en Ti is gelijk aan τ. Een setpointwijziging is in zo’n 240 seconden klaar, zonder doorschot.\n\nWil de technicus het sneller, dan kiest hij een kleinere λ, maar nooit korter dan de dode tijd van 20 seconden.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat regeltechnici zeggen: “Geef me eerst een schone stap. Zonder versterking, dode tijd en tau is elke inregeling een gok met decimalen.”',
      recall: [
        {
          q: 'Een engineer wil weten hoe de temperatuur van een tank op de klep reageert. Ze zet de automatische regelaar uit en verzet de klep zelf een stukje. Waarom moet de regelaar daarbij uit?',
          options: [
            'Anders meet je de temperatuur minder nauwkeurig',
            'Anders slijt de klep tijdens de test sneller',
            'Anders duurt de test te lang voor de ploeg',
            'Anders stuurt hij tegen en zie je iets anders',
          ],
          answer: 'Anders stuurt hij tegen en zie je iets anders',
          why: 'De regelaar wil elke verandering meteen wegwerken. Je ziet dan de tank en de regelaar samen, en niet wat de tank uit zichzelf doet. Instellingen die je daaruit berekent, kloppen niet.',
        },
        {
          q: 'Bij lambda-tuning kies je hoeveel tijd een regelaar krijgt om een afwijking weg te werken: λ. Een engineer kiest λ groter dan eerst. Wat gebeurt er met de versterking, dus hoe hard hij ingrijpt, en met de snelheid?',
          options: [
            'De versterking wordt hoger en hij is eerder klaar',
            'De versterking wordt lager en hij is later klaar',
            'De versterking blijft gelijk en hij is later klaar',
            'De versterking wordt lager en hij is eerder klaar',
          ],
          answer: 'De versterking wordt lager en hij is later klaar',
          why: 'De versterking zegt hoe hard de regelaar ingrijpt. Wie meer tijd krijgt, hoeft minder hard te duwen, dus die gaat omlaag. Je kiest dit voor een proces dat rustig moet blijven, en je accepteert dat een afwijking langer duurt.',
        },
        {
          q: 'Een fabriek vervangt een regelaar door een ander merk. Een monteur typt de oude instellingen één op één over. De nieuwe regelaar slingert hevig. Wat kan er mis zijn gegaan?',
          options: [
            'Hetzelfde getal betekent bij het andere merk iets anders',
            'De nieuwe regelaar weigert getallen van een ander merk',
            'Het proces reageert trager door het nieuwe merk regelaar',
            'De sensor meet een andere waarde door het nieuwe merk',
          ],
          answer: 'Hetzelfde getal betekent bij het andere merk iets anders',
          why: 'Bij het ene merk maakt een hoger getal de regelaar feller, bij het andere juist zachter. Ook tijden staan soms in seconden en soms in minuten. Je moet instellingen dus omrekenen voordat je ze overneemt.',
        },
        {
          q: 'Bij de methode van Ziegler en Nichols zet je een regelaar feller en feller, tot hij het proces niet meer tot rust krijgt. Uit dat punt reken je de instellingen uit. Wat is het bezwaar op een draaiende fabriek?',
          options: [
            'Het product gaat tijdens de test op en neer, en de regelaar blijft daarna fel',
            'De methode is gemaakt voor tanks, en werkt dus niet voor een temperatuur',
            'Je hebt vooraf een compleet rekenmodel van de fabriek nodig',
            'De methode kijkt niet naar hoe het proces op de klep reageert',
          ],
          answer: 'Het product gaat tijdens de test op en neer, en de regelaar blijft daarna fel',
          why: 'Je brengt een draaiend proces met opzet aan het slingeren, en dat kan afkeur geven. De instellingen die eruit komen, laten de waarde ook later nog flink doorschieten. Een kleine proef met de klep geeft minder onrust.',
        },
        {
          q: 'Een autotuner, software die de klep zelf verzet en de reactie meet, stelt een regelaar voor je in. Wat heeft hij nog steeds nodig om goede instellingen te geven?',
          options: [
            'Een klep die goed werkt en een rustig proces tijdens de hele test',
            'De instellingen van een vergelijkbare kring in een andere fabriek',
            'Een operator die de uitgang tijdens de test met de hand bijstuurt',
            'Een versterking die hoog genoeg is om de kring te laten slingeren',
          ],
          answer: 'Een klep die goed werkt en een rustig proces tijdens de hele test',
          why: 'De autotuner automatiseert de test, niet het oordeel. Plakt de klep of beweegt het proces tijdens de test, dan meet hij dat mee en rekent hij daar nette maar verkeerde instellingen uit.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Een engineer zet een klep 10% verder open en schrijft op wat de temperatuur doet. Na 30 seconden begint die te stijgen. Nog eens 2 minuten later is 63% van de stijging gehaald. Uiteindelijk is de temperatuur 5% van het meetbereik hoger. Welke waarde hoort bij elk begrip?',
          pairs: [
            ['Procesversterking', '0,5'],
            ['Dode tijd', '30 seconden'],
            ['Tijdconstante', '2 minuten'],
            ['Stap van de klep', '10%'],
          ],
          why: 'De procesversterking is de verandering van de temperatuur gedeeld door de stap van de klep: 5% gedeeld door 10% is 0,5. De dode tijd loopt tot de eerste beweging. De tijdconstante begint pas daarna, dus de 30 seconden tellen daar niet in mee.',
        },
        {
          q: 'Een engineer stelt een temperatuurregelaar opnieuw in. Zet haar stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Nakijken of de klep soepel beweegt',
            'De klep zelf iets verzetten, met de regelaar op hand',
            'Aflezen hoe snel en hoe sterk de temperatuur reageert',
            'Een gewenste snelheid kiezen en de instellingen berekenen',
          ],
          why: 'Een plakkende klep zou de proef bederven, dus die kijk je eerst na. Zonder proef is er niets af te lezen. En zonder die gegevens over de reactie valt er niets te berekenen.',
        },
      ],
      situation: {
        scene: 'Bij een brouwerij is een nieuwe heetwaterkring in bedrijf genomen met instellingen die van het oude DCS zijn overgenomen. Hij schiet flink door. De inbedrijfstellingsengineer zegt dat de nieuwe klep “te agressief” is.',
        ask: 'Wat vraag je?',
        model: 'Zijn de instellingen omgerekend tussen de twee systemen? Gebruikte het oude een proportionele band en herhalingen per minuut en het nieuwe een versterking en minuten, dan betekenen de overgenomen getallen iets anders. Kunnen we de eenheden checken, en dan, na een korte klepcheck, een staptest op de nieuwe kring doen om hem in te regelen op zijn eigen versterking, dode tijd en tijdconstante?',
        rubric: [
          'Vraagt of de instellingen tussen de systemen zijn omgerekend',
          'Benoemt de eenhedenval: band tegenover versterking, herhalingen tegenover minuten',
          'Stelt een staptest voor en inregelen op de eigen data van de kring',
        ],
      },
      sayIt: 'Leg een procesengineer in 60 seconden uit wat een staptest oplevert en hoe lambda-tuning daar instellingen van maakt.',
      terms: [
        { term: 'Staptest', def: 'In hand de uitgang van een regelaar een stap geven en de PV vastleggen, om versterking, dode tijd en tijdconstante te vinden.' },
        { term: 'Procesversterking', def: 'Hoeveel de PV verandert per eenheid uitgangsverandering, beide in % van het bereik.' },
        { term: 'Dode tijd', def: 'De vertraging voordat een meting enig effect laat zien; in een leiding het leidingvolume gedeeld door het debiet.' },
        { term: 'Tijdconstante', def: 'De tijd die een grootheid nodig heeft om na een stap ongeveer 63% van haar eindverandering te maken.' },
        { term: 'Lambda-tuning', def: 'Een inregelmethode waarbij je kiest hoe snel de kring tot rust komt (λ) en versterking en integratietijd uit de staptest berekent.' },
        { term: 'Proportionele band', def: 'Een andere manier om de versterking in te stellen: PB = 100 / versterking, in %; een band van 50% is versterking 2.' },
      ],
    },
    {
      id: 'eng.drawings.loopaudit',
      gist: 'Een kringaudit rangschikt kringen met historiandata, en je repareert eerst die op de bottleneck, kwaliteit en energie: minder spreiding betaalt zich uit.',
      title: 'Kringprestaties: de kringen vinden die geld kosten',
      pre: [
        {
          q: 'De temperatuur van een tank slingert. Je zet de automatische regelaar uit en de klep vast in één stand. Het slingeren gaat gewoon door. Waar zoek je de oorzaak?',
          options: [
            'In de regelaar, die te fel staat ingesteld',
            'In de klep, die plakt en in stapjes springt',
            'Buiten deze regeling, bijvoorbeeld in de toevoer',
            'In de tank, die te traag reageert op de klep',
          ],
          answer: 'Buiten deze regeling, bijvoorbeeld in de toevoer',
          why: 'De regelaar en de klep doen nu niets meer. Toch slingert de temperatuur, dus zij kunnen het niet veroorzaken. Iets anders duwt haar heen en weer, zoals een toevoer die zelf warmer en kouder wordt.',
        },
      ],
      parts: [
        {
          id: 'rank',
          title: 'Kringen op cijfers rangschikken',
          teach: [
            'Een fabriek heeft honderden kringen en niemand kan ze allemaal inregelen. Een kringaudit (loop audit) rangschikt ze op een paar getallen uit de historian, de database die elke meting in de tijd bewaart: aandeel tijd in normale stand, tijd met de uitgang vast op 0 of 100%, slingeren, de spreiding van de afwijking, en klepslag en omkeringen.\n\nVeel DCS-leveranciers verkopen software voor regelkwaliteitsbewaking (control performance monitoring) die dit dagelijks doet.',
          ],
          why: [
            'Niemand regelt honderden kringen met de hand na, dus laat je de historian kijken: wie staat in hand, zit tegen een grens of slingert. Die cijfers sorteren het werk.',
          ],
          simpler: [
            'Denk aan de spoedeisende hulp. Niet iedereen kan tegelijk geholpen worden, dus kijkt een verpleegkundige snel naar een paar tekenen en bepaalt wie het hardst hulp nodig heeft. Een kringaudit doet dat met een paar cijfers uit de historian.',
          ],
          ask: ['r0'],
        },
        {
          id: 'value',
          title: 'Op waarde rangschikken',
          teach: [
            'Rangschik daarna op waarde, niet op aantal. Kringen op de bottleneck, kringen die een kwaliteitsgrootheid bepalen zoals het vocht uit een droger, en kringen die energie sturen komen eerst.\n\nMinder spreiding betaalt zich uit als je het setpoint dichter naar een grens kunt schuiven: squeeze and shift. Tien kringen gerepareerd waar het geld zit, verslaan honderd willekeurig ingeregelde.',
          ],
          why: [
            'Tijd en geld zijn beperkt, dus de volgorde telt: kringen die de bottleneck, de kwaliteit of de energie sturen leveren per reparatie het meest op. Minder spreiding laat het setpoint dichter naar een grens schuiven.',
          ],
          simpler: [
            'Denk aan wieden in een grote tuin. Je begint niet bij het hoekje dat niemand ziet, maar bij het pad en het groentebed. Daar levert het meeste op. Zo begin je bij kringen die geld verdienen: de bottleneck, de kwaliteit en de energie.',
          ],
          ask: ['r1'],
        },
        {
          id: 'patterns',
          title: 'Het patroon lezen',
          teach: [
            'Diagnose uit het patroon. Slingert hij in hand nog: een verstoring of een andere kring. Alleen in automaat: inregeling of stiction. Veel kringen in één gebied die met dezelfde periode slingeren: één bron die zich verspreidt; zoek de kring die als eerste begint.\n\nKlepdimensionering zie je ook in de data: een klep die alleen tussen 5 en 15% open werkt, is waarschijnlijk te groot en regelt grof; een klep die vaak op 100% staat, is waarschijnlijk te klein.',
          ],
          why: [
            'Het patroon wijst de oorzaak aan: slingert een kring in hand nog, dan komt het van buiten, slingert hij alleen in automaat, dan zit het in de kring. Eén gedeelde periode wijst op één bron.',
          ],
          simpler: [
            'Denk aan rimpels in een vijver. Zie je overal dezelfde golven, dan is er ergens een steen in gevallen, en je zoekt waar ze beginnen. Zo is het met veel kringen die dezelfde periode slingeren: je zoekt de bron die als eerste begint.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'structure',
          title: 'Als de opbouw het probleem is',
          teach: [
            'Soms is de opbouw het probleem, niet de inregeling. Een lange dode tijd ten opzichte van de tijdconstante vraagt rustig inregelen of dodetijdcompensatie, zoals een Smith-predictor, een model dat het vertraagde effect voorspelt. Een grote verstoring die je kunt meten vraagt voorwaartskoppeling (feedforward); een snelle binnenverstoring cascade; meerdere kringen die elkaar beïnvloeden modelgebaseerde regeling (MPC).',
          ],
          why: [
            'Een lange dode tijd of een meetbare grote verstoring los je niet op met afstellen. Dan verander je de opbouw: een model dat de vertraging voorspelt, voorwaartskoppeling of cascade.',
          ],
          simpler: [
            'Denk aan een paraplu. Je pakt hem als je de wolken ziet aankomen, niet pas als je nat bent. Voorwaartskoppeling doet hetzelfde met een verstoring die je kunt meten: de regelaar grijpt in voordat de PV beweegt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lasting',
          title: 'Verbetering vasthouden',
          teach: [
            'Verbeteringen slijten. Een eenmalige inregelactie ziet er maanden goed uit, dan slijten kleppen, veranderen producten en gaan kringen terug in hand. Wat blijft: een KPI voor kringgezondheid (loop health KPI), zoals het aandeel belangrijke kringen in normale stand, maandelijks besproken; een eigenaar, meestal een regeltechnicus; klepwerk ingepland in het onderhoudssysteem.\n\nEen scherpe vraag: wie is na het project eigenaar van de kringprestaties, en naar welk getal kijkt die elke maand?',
          ],
          why: [
            'Een kring is geen eenmalige reparatie: kleppen slijten en producten veranderen. Wat blijft werken is een getal dat iemand elke maand bekijkt, een eigenaar en ingepland klepwerk.',
          ],
          simpler: [
            'Denk aan een gedeelde keuken die je grondig schoonmaakt. Na maanden is het weer een puinhoop, tenzij iemand de baas is en er een vaste plek voor alles is. Een kringverbetering blijft ook alleen staan met een eigenaar en een cijfer dat iemand bekijkt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een audit van 240 kringen bij een melkpoederfabriek: 58 in hand, 24% van de kringen. Van de kringen staan er 31 meer dan 30% van de tijd tegen een grens en 44 slingeren. Bovenaan de waarderangschikking staat het uitlaatvocht van de droger: spec hoogstens 4,0%, standaardafwijking 0,4%, gedraaid op 2,8% om drie standaardafwijkingen marge te houden. Inregelen plus een klepreparatie halveert de standaardafwijking naar 0,2%, en het setpoint kan dan naar 3,4%.',
            ask: 'Waarom pak je eerst de droger aan en niet de kringen in hand, en wat levert het op?',
            reveal: 'Het setpoint gaat van 2,8 naar 3,4%: 0,6 procentpunt meer vocht, verkocht als poeder tegen poederprijs. Bij 10 ton per uur is dat grofweg 60 kg per uur extra verkoopbaar product.\n\nDe 58 kringen in hand komen op de tweede plaats: ze zijn een symptoom, de droger is het geld.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat regeltechnici zeggen: “Kom niet met een lijst van 240 kringen. Kom met de tien die geld kosten, met hun trends.”',
      recall: [
        {
          q: 'Een fabriek heeft honderden automatische regelaars. Operators kunnen elke regelaar uitzetten en de klep zelf bedienen. Je telt bij elke regelaar hoeveel procent van de tijd hij aanstaat. Waarom is dat een nuttig cijfer?',
          options: [
            'Een regelaar die aanstaat, kun je makkelijker instellen',
            'Een regelaar die uitstaat, heeft meestal een te grote klep',
            'Een regelaar die uitstaat, spaart de klep en gaat langer mee',
            'Een regelaar die uitstaat, vangt niets op als er iets verandert',
          ],
          answer: 'Een regelaar die uitstaat, vangt niets op als er iets verandert',
          why: 'Staat een regelaar uit, dan blijft de klep staan tot een mens iets ziet. Staat hij vaak uit, dan is er meestal een reden: hij werkt niet goed en de operators vertrouwen hem niet. Zo vind je waar je moet kijken.',
        },
        {
          q: 'Een melkpoederfabriek verkoopt alles wat ze maakt. Tientallen automatische regelaars werken slecht, en je hebt tijd voor één. De droger is de traagste machine van de fabriek. Welke regelaar pak je het eerst aan?',
          options: [
            'Die van het vocht in het poeder uit de droger',
            'Die van de tank die in de fabriek de meeste meldingen geeft',
            'Die van de pomp die al een jaar met de hand gaat',
            'Die van de oven, want daar heb je weinig tijd voor nodig',
          ],
          answer: 'Die van het vocht in het poeder uit de droger',
          why: 'De droger bepaalt hoeveel de fabriek maakt, en het vocht bepaalt of het poeder goed is. Iets rustiger regelen levert daar elke dag geld op. Een regelaar die op de hand staat of veel meldingen geeft, valt meer op en is ook aan de beurt, maar zegt niets over wat het oplevert.',
        },
        {
          q: 'In één deel van een fabriek slingeren tien temperaturen en drukken, allemaal in hetzelfde ritme. Elk heeft een eigen regelaar. Naar welke regelaar ga je op zoek?',
          options: [
            'De regelaar die de grootste uitslag laat zien',
            'De regelaar die het felst staat ingesteld',
            'De regelaar die als eerste begon te slingeren',
            'De regelaar die de meeste meldingen geeft',
          ],
          answer: 'De regelaar die als eerste begon te slingeren',
          why: 'Tien regelaars die toevallig even snel slingeren, is onwaarschijnlijk: één duwt de rest aan. Die herken je aan de tijd, want hij begint het eerst. De grootste uitslag kan ook verderop ontstaan, waar de onrust versterkt wordt. Een felle instelling verdenk je als één regelaar alleen slingert.',
        },
        {
          q: 'Een regelaar grijpt pas in als de temperatuur van een tank al afwijkt. Met een extra meter kan hij de klep ook vooraf bijsturen. In welke situatie helpt zo’n extra meter?',
          options: [
            'Als de klep blijft plakken en dan met een sprong beweegt',
            'Als er soms veel koud water aankomt en je dat vroeg kunt meten',
            'Als de operators de klep al een jaar met de hand bedienen',
            'Als de temperatuurmeter zelf vaak een verkeerde waarde geeft',
          ],
          answer: 'Als er soms veel koud water aankomt en je dat vroeg kunt meten',
          why: 'De regelaar kan de klep dan al openen voordat het koude water de tank afkoelt. Dat heet voorwaartskoppeling. Een plakkende klep of een slechte meter moet je repareren; een extra meting verandert daar niets aan.',
        },
        {
          q: 'Een specialist stelde vorig jaar alle regelaars van een fabriek opnieuw in. Een half jaar later bedienen operators veel kleppen weer met de hand: kleppen zijn versleten en producten veranderd. Hoe voorkom je dat dit weer gebeurt?',
          options: [
            'De specialist elk jaar terug laten komen voor alle regelaars',
            'Elke maand zien welke regelaars uitstaan, en hun kleppen nakijken',
            'Operators trainen, zodat ze de regelaars vaker aan laten staan',
            'Regelaars kopen die hun eigen instelling steeds aanpassen',
          ],
          answer: 'Elke maand zien welke regelaars uitstaan, en hun kleppen nakijken',
          why: 'Slijtage en nieuwe producten komen het hele jaar door, dus kijk er ook het hele jaar naar. Een jaarlijkse ronde komt hier te laat: na een half jaar was het al mis. En geen instelling of training maakt een versleten klep beter. Een regelaar die uitstaat, is het eerste teken dat er iets speelt.',
        },
      ],
      practice: [
        {
          q: 'Vier automatische regelaars houden elk met een klep een temperatuur vast. Bij elke zie je iets anders. Wat is de waarschijnlijke oorzaak?',
          kind: 'match',
          pairs: [
            ['Slingert door, ook met de regelaar uit', 'Er komt onrust van buiten deze regeling'],
            ['Slingert alleen met de regelaar aan', 'De regelaar staat te fel of de klep plakt'],
            ['Klep staat meestal maar 5 tot 15% open', 'De klep is te groot en regelt grof'],
            ['Klep staat vaak helemaal open', 'De klep is te klein'],
          ],
          why: 'Zet je de regelaar uit en stopt het slingeren, dan kwam het uit de regeling zelf. Gaat het door, dan van buiten. Een te grote klep laat bij elk stapje meteen veel door. Een te kleine kan op een zware dag niet meer geven.',
        },
        {
          q: 'Een fabriek heeft al haar temperatuur- en drukregelaars goed laten instellen. Ze wil dat ze over drie jaar nog goed werken. Welke maatregelen helpen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Maandelijks een cijfer bespreken over hoe goed de regelaars werken',
            'Iemand aanwijzen die over de regelaars gaat',
            'Een bureau vragen om de regelaars nog één keer in te stellen',
            'Onderhoud aan de kleppen vast inplannen',
            'De operators vragen om niet met de hand te sturen',
          ],
          answers: [
            'Maandelijks een cijfer bespreken over hoe goed de regelaars werken',
            'Iemand aanwijzen die over de regelaars gaat',
            'Onderhoud aan de kleppen vast inplannen',
          ],
          why: 'Kleppen slijten en producten veranderen, dus een eenmalige actie zakt weer weg. Een operator stuurt vaak met de hand omdat er iets niet goed werkt; een verzoek lost dat niet op. Wat wel blijft: een cijfer, iemand die erop let en onderhoud.',
        },
      ],
      situation: {
        scene: 'Bij een grote procesfabriek wil de vestigingsdirecteur dat een aannemer in een blitz van zes weken “alle kringen opnieuw inregelt”. De regeltechnicus is sceptisch.',
        ask: 'Wat stel je voor?',
        model: 'Voordat we alles opnieuw inregelen: laten we de kringen op waarde rangschikken, eerst bottleneck-, kwaliteits- en energiekringen, met de auditgetallen uit de historian. Bij de top tien eerst de kleppen, dan de inregeling, dan kijken of er een andere opbouw nodig is, zoals voorwaartskoppeling. En spreek nu af wie eigenaar is van de kringgezondheid als de aannemer weg is, met één maandelijkse KPI.',
        rubric: [
          'Stelt voor kringen op waarde te rangschikken met historiandata',
          'Zet klepchecks vóór inregelen en kijkt naar de opbouw',
          'Benoemt een eigenaar en een KPI om de winst vast te houden',
        ],
      },
      sayIt: 'Leg een vestigingsdirecteur in 60 seconden uit waarom tien goed gekozen kringen meer opleveren dan alles opnieuw inregelen.',
      terms: [
        { term: 'Kringaudit', def: 'De kringen van een fabriek rangschikken op tijd in normale stand, verzadiging, slingeren, spreiding van de afwijking en klepslag.' },
        { term: 'Regelkwaliteitsbewaking', def: 'Software die de getallen van een kringaudit uit historiandata berekent, vaak dagelijks.' },
        { term: 'Smith-predictor', def: 'Een dodetijdcompensatie: een model in de regelaar dat het vertraagde effect van zijn eigen uitgang voorspelt.' },
        { term: 'KPI voor kringgezondheid', def: 'Een getal dat de kringprestaties in de tijd volgt, zoals het aandeel belangrijke kringen in normale stand.' },
      ],
    },
  ],
};

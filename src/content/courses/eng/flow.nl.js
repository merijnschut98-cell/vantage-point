// eng.flow (NL): Capaciteit en flow, in 4 onderwerpen × 4 niveaus: takt en lijnbalans, bottleneck en capaciteit, OEE en verliezen, omstellen en seriegrootte.
export default {
  lessons: [
    {
      id: 'eng.flow.takt',
      gist: 'Takt is het tempo dat de klant vraagt, cyclustijd wat de lijn echt doet; ligt de cyclustijd boven de takt, dan haal je het niet.',
      title: 'Takt, cyclustijd en doorlooptijd',
      pre: [
        {
          q: 'Een stalen beugel krijgt 4 minuten echte bewerking (knippen, zetten, lassen). Hoe lang zit hij meestal in de fabriek, van plaatstaal tot verzending?',
          options: ['Ongeveer 4 minuten', 'Ongeveer een uur', 'Een paar dagen', 'Ongeveer één dienst'],
          answer: 'Een paar dagen',
          why: 'Het grootste deel van die tijd is wachten: in wachtrijen en in kleine voorraden tussen de stappen. Bewerken is vaak minder dan 1% van het totaal.',
        },
      ],
      parts: [
        {
          id: 'takt',
          title: 'Takt: het tempo van de klant',
          teach: [
            'Takttijd (takt time) is het tempo dat de klant vraagt: beschikbare tijd gedeeld door de klantvraag. Het woord komt van het Duitse Takt, de maat in muziek.\n\nBeschikbare tijd is de dienst min geplande pauzes en overleg, maar niet min storingen: die verliezen moet de lijn zelf opvangen. Bij een dienst van 7,5 netto uur (27.000 seconden) en een vraag van 450 stuks is de takt 60 seconden: elke minuut één goed product.',
          ],
          why: [
            'De klant koopt in een eigen tempo en dat tempo kan de fabriek niet afdwingen. Door de beschikbare tijd door de vraag te delen, vertaal je dat tempo naar seconden per product.',
          ],
          simpler: [
            'Denk aan de supermarktkassa op zaterdag. De rij bepaalt hoe snel er gescand moet worden, niet de scanner zelf. Wie dat tempo niet haalt, ziet de rij langer worden. De klanten stellen de maat, de kassa volgt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'demand',
          title: 'Takt volgt de vraag',
          teach: [
            'Takt hangt af van de vraag, niet van de machine. Bestelt de klant 20% minder, dan wordt de takt langer. Haalt verkoop een grote order binnen, dan wordt de takt korter en moet elk station meekomen.\n\nBeschikbare tijd en vraag horen dus samen: verandert een van de twee, dan verandert de takt.',
          ],
          why: [
            'De beschikbare tijd van een dienst ligt vast, het aantal klanten niet. Meer klanten in dezelfde tijd laten minder seconden per product over, minder klanten juist meer.',
          ],
          simpler: [
            'Denk aan de bezorgers van de buurtpizzeria. Op rustige dinsdagen druppelen de bestellingen binnen en is er tijd genoeg. Op vrijdagavond stromen ze binnen en moet elke pizza sneller de deur uit. De bestellingen bepalen het tempo, niet de oven.',
          ],
          ask: ['r1'],
        },
        {
          id: 'cycle',
          title: 'Cyclustijd tegenover takt',
          teach: [
            'Cyclustijd (cycle time) is wat de lijn echt doet: de tijd tussen twee goede producten van een station, of van het eind van de lijn. Je meet hem met een stopwatch, of leest hem af van de stukteller op de machine.\n\nLigt de cyclustijd boven de takt, dan loop je bij elk product verder achter en heb je overwerk, een extra dienst of een extra machine nodig.',
            'Engineers plannen de cyclustijd meestal op 85 tot 90% van de takt, zodat er ruimte is voor stops en uitval (scrap: producten die weg moeten). Bij een takt van 60 seconden ontwerp je de lijn dus op 51 tot 54 seconden, niet op 60.',
          ],
          why: [
            'Takt is wat de klant wil, cyclustijd wat de lijn kan. Is de lijn trager dan de wens, dan komt er bij elk product wat achterstand bij, en dat telt op.',
            'Op papier loopt een lijn nooit zonder stops. Wie precies op de takt plant, heeft geen ruimte meer om een storing of een afgekeurd product op te vangen.',
          ],
          simpler: [
            'Denk aan hozen in een lekke roeiboot. Schep je het water er langzamer uit dan het binnenkomt, dan stijgt het water in de boot met elke minuut. Vanzelf loopt het nooit weg: alleen sneller scheppen of een tweede paar handen haalt het in.',
            'Denk aan de reistijd naar het station. Wie precies op tijd vertrekt, mist de trein bij het minste of geringste: rood licht, lekke band. Wie wat marge neemt, staat nog steeds op het perron.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lead',
          title: 'Doorlooptijd: de wachttijd',
          teach: [
            'Doorlooptijd (lead time) is de kalendertijd die één product erover doet van grondstof tot verzending, wachten meegerekend. Een onderdeel met 4 minuten bewerking heeft vaak 3 tot 10 dagen doorlooptijd, omdat het in buffers (kleine voorraden tussen twee stappen), in het magazijn en in wachtrijen staat.\n\nBewerken is dus vaak minder dan 1% van de doorlooptijd. Een lange doorlooptijd is bijna altijd een wachtprobleem, geen snelheidsprobleem van de machine.',
          ],
          why: [
            'Een product wordt maar even bewerkt en staat de rest van de tijd te wachten op de volgende stap. De kalender telt die wachttijd mee, de machinetijd niet.',
          ],
          simpler: [
            'Denk aan pakketjes die langs sorteercentra en depots reizen. Ze worden maar even gescand en ingeladen, en liggen de rest van de reis te wachten tot de volgende wagen vertrekt. De reis duurt dagen, het werk aan het pakketje bijna niets.',
          ],
          model: { id: 'eng.flow.takt.lead', after: 0 },
          ask: ['r2', 'c0'],
        },
        {
          id: 'which',
          title: 'Welke cyclustijd bedoel je?',
          teach: [
            '“Cyclustijd” betekent voor iedereen iets anders: de machinecyclus (alleen de tijd dat de machine snijdt of beweegt), de cyclus van de operator, of de tijd tussen goede producten die de lijn verlaten. Vraag altijd welke.\n\nEen robotcyclus van 38 seconden kan nog steeds maar elke 45 seconden een goed product opleveren als je laden, korte stops en afkeur (rejects: producten die de controle niet halen) meetelt. Scherpe vraag: “Is dat de machinecyclus, of de tijd tussen goede producten?”',
          ],
          why: [
            'De machine telt alleen de tijd dat ze bezig is. Alles wat eromheen gebeurt, zoals laden of een stop, zit niet in dat getal maar kost wel tijd tussen twee goede producten.',
          ],
          simpler: [
            'Denk aan printers die op de doos hoge paginasnelheden beloven. Dat is de snelheid van de papierdoorvoer. Met papier bijvullen, vastgelopen vellen en mislukte afdrukken komt er in de praktijk veel minder bruikbaars uit.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verpakkingslijn moet 2.400 dozen per week leveren: 5 dagen, één dienst van 8 uur per dag. Geplande pauzes: 2 × 15 minuten, plus een startoverleg van 10 minuten.\n\nBeschikbare tijd per dag: 480 − 40 = 440 minuten = 26.400 seconden. Vraag per dag: 2.400 / 5 = 480 dozen. Takt = 26.400 / 480 = 55 seconden per doos.\n\nDe lijn maakt elke 52 seconden een doos: hij haalt het, maar met maar 3 seconden (zo’n 5%) marge, dus een paar storinkjes (een doos die vastloopt) per dienst en je loopt achter. De doorlooptijd is 3 dagen, omdat de dozen in het magazijn wachten.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “We draaien 52 seconden op een takt van 55, dus één slecht uur en we lopen de hele dag achter.”',
      recall: [
        {
          q: 'Een dienst duurt 8 uur, met 40 minuten pauze en overleg. Door storingen gaat meestal nog een halfuur verloren. Welke tijd deel je door de klantvraag om de takt te krijgen?',
          options: ['De volle 8 uur', '8 uur min pauze en overleg', 'Wat overblijft na pauze, overleg en storingen', 'De uren waarin er goede producten uitkwamen'],
          answer: '8 uur min pauze en overleg',
          hint: 'Welke stops zijn gepland, en welke zijn verrassingen?',
          why: 'Pauzes en overleg zijn gepland, dus in die tijd verwacht niemand productie. Storingen zijn verliezen die de lijn moet opvangen. Trek je ze ook af, dan wordt de takt korter dan de klant vraagt en verstop je het probleem in je rekensom.',
        },
        {
          q: 'De klant bestelt 20% minder. Jullie werken evenveel uren als eerst. Wat gebeurt er met de tijd die er per product beschikbaar is, de takt?',
          options: ['Die wordt korter: er is minder te doen', 'Die blijft gelijk: de machine bepaalt de tijd', 'Die wordt langer: dezelfde uren voor minder stuks', 'Die verandert pas als de machine sneller wordt'],
          answer: 'Die wordt langer: dezelfde uren voor minder stuks',
          why: 'Takt is de beschikbare tijd gedeeld door wat de klant vraagt. Minder stuks in dezelfde uren geeft meer tijd per stuk. De machine zelf wordt daar niet sneller of trager van.',
        },
        {
          q: 'Een klant vraagt hoelang een onderdeel bij jullie onderweg is: van het staal dat binnenkomt tot de doos die de deur uitgaat. Welke tijd zoek je voor hem op?',
          options: ['De cyclustijd', 'De doorlooptijd', 'De takttijd', 'De bewerkingstijd'],
          answer: 'De doorlooptijd',
          why: 'Tussen het staal en de doos ligt een onderdeel vooral te wachten, en alleen de doorlooptijd telt dat mee: vaak dagen. De bewerkingstijd is de paar minuten werk eraan. Cyclustijd en takt zeggen hoe vaak er een klaar is of klaar moet zijn, niet hoelang één onderdeel onderweg is.',
        },
        {
          q: 'De klant heeft iedere 60 seconden een product nodig. Eén werkplek doet er 70 seconden over. Wat betekent dat?',
          options: ['De werkplek raakt achter: er is minder werk of meer hulp nodig', 'Het is goed genoeg: 10 seconden verschil valt niet op', 'De klant krijgt voortaan iedere 70 seconden een product', 'De machine op deze werkplek moet worden gerepareerd'],
          answer: 'De werkplek raakt achter: er is minder werk of meer hulp nodig',
          why: 'Bij elk product komt er 10 seconden achterstand bij. Na een uur is dat al ruim acht minuten. Je verdeelt het werk dus anders of zet er iemand bij. De 60 seconden heet de takt, de 70 de cyclustijd.',
        },
        {
          q: 'Een machine is 30 seconden bezig met één product. Toch telt de teller gemiddeld maar elke 36 seconden een goed product. Wat kan dat verschil verklaren? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Laden en lossen van het product', 'De klant wil de producten eerder hebben', 'Foute producten, die de teller overslaat', 'De klant bestelt deze week meer', 'Korte haperingen tussen twee producten'],
          answers: ['Laden en lossen van het product', 'Foute producten, die de teller overslaat', 'Korte haperingen tussen twee producten'],
          why: 'Die 30 seconden is het bewerken zelf, de machinecyclus. Laden, haperingen en foute producten kosten ook tijd, en die zie je aan de teller. Wat de klant wil, verandert niet hoe snel de machine werkt.',
        },
      ],
      practice: [
        {
          q: 'Een onderdeel is vier dagen in de fabriek, terwijl er maar een paar minuten aan wordt gewerkt. Wat gebeurt er op elke plek?',
          kind: 'match',
          pairs: [['Machine', 'Hier wordt een paar minuten echt aan het onderdeel gewerkt'], ['Buffer', 'Een kleine voorraad ligt tussen twee stappen'], ['Wachtrij', 'Onderdelen staan te wachten voor een drukke machine'], ['Magazijn', 'Klare producten wachten op verzending']],
          why: 'Alleen de minuten op de machine zijn werk. Buffers, wachtrijen en het magazijn zijn wachten, en samen maken ze de doorlooptijd dagen lang.',
        },
        {
          q: 'Je wilt weten of een werkplek aan de lijn de takt haalt, het tempo dat de klant vraagt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Spreek af welke cyclustijd je bedoelt',
            'Meet die cyclustijd op de werkplek',
            'Leg de gemeten tijd naast de takt',
            'Haal werk weg als de werkplek te traag blijkt',
          ],
          why: 'Cyclustijd betekent voor iedereen iets anders, dus spreek eerst af welke je meet: hier de tijd tussen twee goede producten. Wat je meet, leg je naast de takt. Pas als de werkplek trager blijkt, weet je dat er werk weg moet.',
        },
      ],
      situation: {
        scene: 'Je loopt door de fabriek bij een automotive toeleverancier (een bedrijf dat onderdelen maakt voor autofabrikanten). De productiemanager zegt: “Onze takt is 40 seconden.” Op het scherm bij de robotcel (een robot met een eigen afgeschermde werkplek) staat een cyclustijd van 38 seconden.',
        ask: 'Wat vraag je om te weten of deze cel het echt bijhoudt?',
        model: 'Is die 40 seconden gebaseerd op de huidige vraag en op de netto tijd na pauzes? En is die 38 seconden de robotcyclus, of de echte tijd tussen twee goede producten uit de cel, inclusief laden en afkeur? Als het alleen de robot is, zit het echte interval misschien al boven de takt, en met 2 seconden (5%) marge is er sowieso weinig ruimte.',
        rubric: [
          'Vraagt hoe de takt is berekend (vraag en netto beschikbare tijd)',
          'Maakt onderscheid tussen machinecyclus en het echte interval tussen goede producten',
          'Ziet dat 2 seconden (5%) marge krap is',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden het verschil uit tussen takt, cyclustijd en doorlooptijd.',
      terms: [
        { term: 'Takttijd', def: 'Netto beschikbare tijd gedeeld door de klantvraag: het tempo dat je nodig hebt.' },
        { term: 'Cyclustijd', def: 'De echte tijd tussen twee goede producten van een station of lijn.' },
        { term: 'Doorlooptijd', def: 'De totale kalendertijd die één product in het proces zit, wachten meegerekend.' },
        { term: 'Beschikbare tijd', def: 'Diensttijd min geplande pauzes en overleg; storingen trek je er niet af.' },
        { term: 'Buffer', def: 'Een kleine voorraad tussen twee stappen, zodat de ene stap door kan als de andere stilstaat.' },
      ],
    },
    {
      id: 'eng.flow.balance',
      gist: 'Verdeel het werk zo dat elk station net onder de takt zit, want de lijn loopt op het tempo van het langzaamste station.',
      title: 'Lijnbalancering',
      pre: [
        {
          q: 'Een assemblagelijn heeft 160 seconden werk per product en een takt van 60 seconden. Wat is het minimale aantal stations (werkplekken langs de lijn)?',
          options: ['2', '3', '4', '5'],
          answer: '3',
          why: '160 / 60 = 2,7, naar boven afgerond 3. De meeste mensen gokken uit gewoonte 4.',
        },
      ],
      parts: [
        {
          id: 'stations',
          title: 'Werk verdelen over stations',
          teach: [
            'Lijnbalancering (line balancing) verdeelt het werk aan één product over de stations van een lijn, zodat elk station net onder de takt zit. De werkinhoud is de som van alle taaktijden voor één product: op een assemblagelijn elke schroef, elke kabel en elke controle.\n\nMinimaal aantal stations = werkinhoud / takt, naar boven afgerond. 300 seconden werk bij een takt van 60 seconden vraagt minstens 5 stations.',
          ],
          why: [
            'Elk station kan per product maar zoveel werk doen als in de takt past. Past er meer werk in dan één station aankan, dan moet het werk over meer stations worden verdeeld.',
          ],
          simpler: [
            'Denk aan de estafette op de atletiekbaan. Het hele parcours wordt in even lange stukken verdeeld, zodat geen loper veel meer te doen heeft dan de rest. Kloppen de stukken, dan loopt het team vlot door.',
          ],
          ask: ['r0'],
        },
        {
          id: 'slowest',
          title: 'Het langzaamste station telt',
          teach: [
            'Een lijn loopt op het tempo van zijn langzaamste station. Stations van 50, 30, 45 en 40 seconden geven een lijncyclus van 50 seconden.\n\nDe rest wacht elke cyclus. Dat wachten heet balansverlies (balance loss): het deel van de betaalde tijd dat operators niets kunnen doen. Hier wachten de andere stations samen 35 van de 200 seconden: iets meer dan een zesde van de tijd van je operators.',
          ],
          why: [
            'Een product kan pas naar het volgende station als het huidige klaar is. Het langzaamste station bepaalt dus hoe snel producten doorstromen, en de snellere stations wachten tot het klaar is.',
          ],
          simpler: [
            'Denk aan de weg waar iedereen achter de trekker rijdt. Hoe krachtig de auto’s erachter ook zijn, de hele rij kruipt op het tempo van de trekker. Sneller rijden voor of achter de trekker haalt niets uit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'spread',
          title: 'Eén traag station raakt iedereen',
          teach: [
            'Eén traag station raakt iedereen. Zit het boven de takt, dan haalt de hele lijn de vraag niet, bouwt er WIP (onderhanden werk) op vóór het station en vallen de stations erna droog.\n\nSpreiding telt ook: een station dat gemiddeld 55 seconden doet bij een takt van 60, maar tussen 45 en 75 seconden schommelt, houdt de lijn regelmatig op. Het gemiddelde zegt niet genoeg: vraag naar de spreiding, verklein hem, of zet een buffer (kleine voorraad) achter het station.',
          ],
          why: [
            'Elke trage cyclus laat de volgende stations even wachten. Die seconden haal je niet in met een snelle cyclus, want een station kan niet werken aan een product dat er nog niet is.',
          ],
          simpler: [
            'Denk aan de bus die gemiddeld op tijd aankomt maar soms ruim te laat is. Wie moet overstappen, mist dan geregeld de aansluiting. Het gemiddelde klinkt prima, de uitschieters bepalen hoe de reis verloopt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'shift',
          title: 'Werk verschuiven en de volgorde',
          teach: [
            'Oplossingen: werkelementen (kleine, losse taken) van het trage station naar stations met ruimte schuiven, een taak opsplitsen, een tweede operator, of automatiseren.\n\nDe montagevolgorde (precedence) beperkt wat kan schuiven: sommige taken moeten vóór andere, en je zet de schroef niet vóór de beugel. Engineers tekenen eerst een volgordediagram, hokjes met pijlen, voordat ze taken gaan schuiven.',
          ],
          why: [
            'Een taak is een los stukje werk. Haal je zo’n stukje bij een overvol station weg en leg je het bij een station met ruimte, dan daalt het eerste en vult het tweede. Maar sommige stukjes kunnen pas na andere.',
          ],
          simpler: [
            'Denk aan verhuizers die dozen de trap op doorgeven. Heeft de ene verhuizer stapels klaarstaan terwijl de volgende wacht, dan leg je dozen om. Het werk blijft hetzelfde, het is alleen anders verdeeld.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'yamazumi',
          title: 'De Yamazumi en verouderde tijden',
          teach: [
            'Het standaardplaatje is een Yamazumi (Japans voor “opgestapeld”): een gestapelde balk per station, elk blokje één taak, met de taktlijn erdoorheen. In één oogopslag zie je welke balk uitsteekt.\n\nEen typische fout: balanceren op oude standaardtijden terwijl de echte tijden op de vloer anders zijn. Scherpe vraag: “Wanneer zijn deze taaktijden voor het laatst op de lijn gemeten, en door wie?”',
          ],
          why: [
            'Een balk per station zet alle tijden naast elkaar op dezelfde schaal. Klopt een taaktijd niet meer met de werkelijkheid, dan klopt de hele stapel niet, en alles wat je erop baseert ook niet.',
          ],
          simpler: [
            'Denk aan torens van bouwblokken naast elkaar, met op de muur de taktstreep. Je ziet direct welke toren erboven uitsteekt. Maar kloppen de blokken niet met wat er echt gebouwd is, dan wijst de streep naar het verkeerde.',
          ],
          example: {
            kind: 'worked',
            text: 'Een assemblagelijn voor e-bike motoren met een takt van 72 seconden. Stations: 65, 80, 50 en 70 seconden, samen 265. Station 2 zit boven de takt, dus de lijncyclus is 80 seconden: 3.600 / 80 = 45 motoren per uur in plaats van de benodigde 50.\n\nMinimaal aantal stations: 265 / 72 = 3,7, dus 4 is genoeg. Schuif 12 seconden kabels leggen van station 2 naar station 3: 65, 68, 62, 70. Het langzaamste is nu 70 seconden, onder de takt: de lijn haalt de 50 motoren per uur en het wachten is veel korter geworden.',
          },
          model: { id: 'eng.flow.balance.yamazumi', after: 0 },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Station twee zit boven de takt, kijk maar naar de Yamazumi. Kunnen we het kabels leggen naar drie schuiven?”',
      recall: [
        {
          q: 'Je richt een lijn in. Aan één product zit 280 seconden werk, en iedere 60 seconden moet er een af zijn. Hoe reken je uit hoeveel werkplekken je minstens nodig hebt?',
          options: ['De langste taak delen door 60, en naar boven afronden', 'De 280 delen door 60, en naar boven afronden', 'Het aantal taken delen door het aantal mensen', 'De 60 delen door 280, en naar boven afronden'],
          answer: 'De 280 delen door 60, en naar boven afronden',
          why: 'Op elke werkplek past hoogstens 60 seconden werk. 280 / 60 is 4,7, en omdat je geen 0,7 werkplek kunt bouwen, worden het er vijf. De 280 seconden heet de werkinhoud, de 60 seconden de takt.',
        },
        {
          q: 'Een lijn heeft vier stations. Per product doen ze 40, 55, 50 en 35 seconden werk. Wat gebeurt er bij de drie snellere stations?',
          options: ['Ze lopen op hun eigen tempo, dus de lijn doet gemiddeld 45 seconden per product', 'Ze wachten elke cyclus op het station van 55 seconden: betaalde tijd zonder output', 'Ze geven hun vrije seconden door, zodat het station van 55 seconden bijkomt', 'Ze bouwen een voorraad klare producten op die de lijn aan het eind verstuurt'],
          answer: 'Ze wachten elke cyclus op het station van 55 seconden: betaalde tijd zonder output',
          why: 'Een product kan pas verder als het langzaamste station klaar is. De snellere stations wachten elke cyclus, en dat betaalde wachten heet balansverlies.',
        },
        {
          q: 'Iedere 60 seconden moet er een product verder op de lijn. Eén werkplek doet er gemiddeld 50 seconden over, maar de ene keer 35 en de andere keer 80. Wat betekent dat voor de lijn?',
          options: ['Niets: het gemiddelde ligt 10 seconden onder de 60', 'Geef de hele lijn 80 seconden per product', 'De lijn stokt vaak: maak de tijden gelijker of leg er een buffer', 'De operator moet hier gewoon beter opletten'],
          answer: 'De lijn stokt vaak: maak de tijden gelijker of leg er een buffer',
          why: 'Duurt het een keer 80 seconden, dan staan de werkplekken erna te wachten. Die tijd komt niet terug als het daarna 35 is. Zoek dus uit waarom de tijden zo verschillen. De 60 seconden heet de takt: het tempo dat de klant vraagt.',
        },
        {
          q: 'Op een lijn heeft werkplek 1 het druk en werkplek 4 heeft tijd over. Een collega wil daarom het vastschroeven van de motor naar werkplek 4 schuiven. Op werkplek 2 gaat de kap eroverheen. Wat is het probleem?',
          options: ['De schroeven moeten vast vóór de kap erop gaat', 'Het product krijgt meer werk door het schuiven', 'De klant bepaalt wat er op welke werkplek gebeurt', 'Werkplek 4 krijgt dan te weinig werk te doen'],
          answer: 'De schroeven moeten vast vóór de kap erop gaat',
          why: 'Als de kap erop zit, kan niemand meer bij de schroeven. Sommige taken moeten nu eenmaal vóór andere. Daarom teken je eerst welke taak op welke wacht, en schuif je dan pas met werk.',
        },
        {
          q: 'Het werk op een lijn is verdeeld met taaktijden van drie jaar geleden. Nu stapelt het werk zich op bij station 3. De ploegleider vraagt daar een extra operator. Wat is de beste eerste stap?',
          options: ['De extra operator geven, dan loopt de lijn vandaag door', 'Klokken hoe lang de taken op de stations nu duren', 'Een taak van station 3 naar station 4 verhuizen', 'De takt verlengen, zodat station 3 het weer haalt'],
          answer: 'Klokken hoe lang de taken op de stations nu duren',
          why: 'De oude tijden kloppen misschien niet meer. Zolang je de echte tijden niet kent, weet je niet wat er bij station 3 te veel is, en of station 4 ruimte heeft. Een extra operator lost de drukte misschien op, maar kost geld en verbergt de oorzaak. Een langere takt betekent minder producten.',
        },
      ],
      practice: [
        {
          q: 'Aan een lijn doet één werkplek langer over haar taken dan de takt, het tempo dat de klant vraagt. Wat kun je doen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een taak opsplitsen over twee stations',
            'De takt verlengen tot het station hem haalt',
            'Werkelementen naar een station met ruimte schuiven',
            'Het snelste station nog sneller maken',
            'Het trage station vaker laten stilstaan',
          ],
          answers: [
            'Een taak opsplitsen over twee stations',
            'Werkelementen naar een station met ruimte schuiven',
          ],
          why: 'Je verlaagt de last van het trage station door werk te verschuiven of op te splitsen. De takt komt van de klant, sneller maken waar geen knelpunt is levert niets op, en stilstaan verlaagt de output.',
        },
        {
          q: 'Je gaat het werk aan een lijn opnieuw over de werkplekken verdelen. Welk woord gebruik je waarvoor?',
          kind: 'match',
          pairs: [
            ['Lijnbalancering', 'Werk zo verdelen dat elk station onder de takt zit'],
            ['Werkinhoud', 'De totale tijd van alle taken voor één product'],
            ['Werkelement', 'Een kleine, losse taak die tussen stations kan schuiven'],
            ['Yamazumi', 'Gestapelde balken per station met de taktlijn'],
          ],
          why: 'Het hele werk per product is een vast aantal seconden. Dat knip je in kleine taken, zodat je ermee kunt schuiven. Op de Yamazumi zie je meteen welke balk boven de taktlijn uitsteekt en welke nog ruimte heeft.',
        },
      ],
      situation: {
        scene: 'Je staat bij een assemblagelijn voor warmtepompen die zijn dagtarget niet haalt. De supervisor wil een zevende operator.',
        ask: 'Wat vraag je voordat je instemt met een extra persoon?',
        model: 'Kunnen we de cyclustijd per station tegen de takt zien, in een Yamazumi? Als één station boven de takt zit en andere ruimte hebben, lossen we het misschien op door werk te verschuiven, zonder extra persoon. Als de totale werkinhoud gedeeld door de takt al 7 stations vraagt, dan ja, dan hebben we die operator nodig.',
        rubric: [
          'Vraagt om de cyclustijd per station tegen de takt',
          'Checkt het minimale aantal stations: werkinhoud gedeeld door takt',
          'Overweegt herbalanceren voordat er mensen bij komen',
        ],
      },
      sayIt: 'Leg een supervisor in 60 seconden uit waarom één traag station de hele lijn beperkt.',
      terms: [
        { term: 'Lijnbalancering', def: 'Werkinhoud zo over stations verdelen dat elk net onder de takt zit.' },
        { term: 'Werkinhoud', def: 'De totale tijd van alle taken voor één product.' },
        { term: 'Balansverlies', def: 'De tijd die operators wachten omdat het langzaamste station het tempo bepaalt.' },
        { term: 'Montagevolgorde', def: 'De verplichte volgorde van taken: wat vóór wat moet gebeuren.' },
        { term: 'Yamazumi', def: 'Gestapeld staafdiagram van het werk per station, met de taktlijn.' },
      ],
    },
    {
      id: 'eng.flow.precedence',
      gist: 'Een volgordediagram laat zien welke taken vrij te verdelen zijn; de RPW-methode vult stations met de zwaarste taken eerst.',
      title: 'Balanceren met volgorde en spreiding',
      pre: [
        {
          q: 'Je verdeelt het werk van een montagelijn over de werkplekken. Sommige taken moeten vóór andere. Welke taak zet je meestal als eerste op werkplek 1?',
          options: ['De taak met de kortste taaktijd', 'De taak waar het meeste werk op volgt', 'De taak met het duurste gereedschap', 'De taak die de meeste fouten oplevert bij de eindcontrole'],
          answer: 'De taak waar het meeste werk op volgt',
          why: 'Een taak waar veel werk achter hangt, blokkeert de rest als je hem laat plaatst. Dat is het idee achter het positionele gewicht.',
        },
      ],
      parts: [
        {
          id: 'diagram',
          title: 'Het volgordediagram',
          teach: [
            'Een volgordediagram (precedence diagram) tekent elk werkelement als een hokje met zijn taaktijd, en een pijl voor “moet vóór”. De beugel moet vastzitten voordat de motor erop kan; dat is een pijl van beugel naar motor.\n\nTaken zonder pijl ertussen mogen in elke volgorde, of op verschillende stations tegelijk. Hoe minder pijlen, hoe meer vrijheid je hebt om te balanceren.',
          ],
          why: [
            'Sommige taken hebben het resultaat van een andere taak nodig. Een pijl legt vast welke taak klaar moet zijn voordat de volgende kan beginnen, zodat niemand een taak plant die nog niet kan.',
          ],
          simpler: [
            'Denk aan woningbouw. De dakpannen kunnen pas op de dakbalken, en die pas op de muren. Zulke volgorde teken je met pijlen. Taken zonder pijl ertussen, zoals de tuinhekjes schilderen, doe je wanneer het uitkomt.',
          ],
          model: { id: 'eng.flow.precedence.diagram', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'rpw',
          title: 'Positioneel gewicht en RPW',
          teach: [
            'Het positionele gewicht (positional weight) van een taak is zijn eigen tijd plus de tijd van alle taken die erna moeten komen. De RPW-methode (ranked positional weight) van Helgeson en Birnie, uit 1961, gebruikt dat gewicht.\n\nSorteer de taken van zwaar naar licht. Vul station 1 met de zwaarste taken waarvan de voorgangers al geplaatst zijn, tot het vol is. Dan station 2. Het is een vuistregel: snel en meestal goed, maar niet gegarandeerd de beste verdeling.',
          ],
          why: [
            'Een taak met veel werk erachter houdt dat werk tegen zolang de taak niet klaar is. Zet je de taak vroeg, dan blijft er later ruimte over voor losse taken die flexibel kunnen schuiven.',
          ],
          simpler: [
            'Denk aan de kofferbak laden voor de vakantie. Wie de grote koffers vroeg inlaadt, houdt ruimte over voor de losse tassen. Begin je met de kleine spullen, dan past het grote niet meer. Hetzelfde idee: het zwaarste werk gaat vooraan.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'planned',
          title: 'Plannen met marge',
          teach: [
            '“Vol” is niet de takt zelf. Je plant op een geplande cyclustijd (planned cycle time) van zo’n 85 tot 90% van de takt (het tempo dat de klant vraagt), zodat er ruimte is voor kleine stops.\n\nSpreiding telt mee: een taak die soms 10 en soms 25 seconden duurt, zet je niet op een station dat al tegen de grens zit. Zo’n station krijgt meer marge, of een kleine buffer erachter. Het minimale aantal stations is dan de werkinhoud gedeeld door die geplande cyclustijd, nog steeds naar boven afgerond.',
          ],
          why: [
            'Elk station heeft soms een langere cyclus door een stop of een trage taak. Staat het altijd tot de rand vol, dan kan het die schommelingen niet opvangen en loopt de hele lijn vast.',
          ],
          simpler: [
            'Denk aan de agenda met afspraken die strak op elkaar aansluiten. Loopt de ene afspraak uit, dan schuift de hele dag op. Wie wat lucht tussen afspraken laat, vangt dat op en blijft op schema.',
          ],
          ask: ['r2'],
        },
        {
          id: 'zones',
          title: 'Zones en andere grenzen',
          teach: [
            'Volgorde is niet de enige grens. Een zonebeperking (zone constraint) zegt waar een taak moet gebeuren: werk aan de onderkant van een kast op het station met de kantelaar, of alle aanhaalmomenten op het station met de momentsleutel (een sleutel die op een ingestelde kracht stopt).\n\nOok veiligheid en de lengte van de lijn beperken wat kan. Een balans die alleen naar de pijlen kijkt, valt op de vloer vaak om.',
          ],
          why: [
            'Sommige taken hebben iets nodig dat maar op één plek staat: een kantelaar, een momentsleutel of veilige ruimte. Zo’n taak kan alleen daar gebeuren, hoeveel tijd er elders ook over is.',
          ],
          simpler: [
            'Denk aan keukenlades. De pannen horen bij het fornuis, de messen bij de snijplank. Hoe vrij je ook plant, bepaalde klussen kunnen alleen op de plek waar het gereedschap ligt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'walk',
          title: 'Lopen, pakken en software',
          teach: [
            'De bekendste fout: een balans op papier die klopt, met taaktijden zonder lopen en pakken. Een operator die per product 4 meter loopt naar een rek, verliest al snel 3 tot 5 seconden.\n\nExperts verschillen over software: voor lijnen met tientallen taken loont een optimalisatieprogramma, voor een kleine lijn is een whiteboard met een Yamazumi (gestapelde balk per station) genoeg. Scherpe vraag: “Zitten loop- en paktijden in deze taaktijden?”',
          ],
          why: [
            'De stopwatch meet het werk met de handen. Lopen en pakken gebeuren tussen twee taken in en blijven vaak buiten de meting, terwijl ze wel seconden kosten bij elk product.',
          ],
          simpler: [
            'Denk aan de wasmachine in de kelder. Het programma duurt maar zo lang als de trommel draait, maar de trap af en weer op kost ook tijd. In de planning staat alleen het programma, dus de dag lijkt ruimer dan ze is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een kleine montage met zes taken en een geplande cyclustijd van 50 seconden per station. A 20 s (eerst); B 25 s en C 15 s (allebei na A); D 30 s (na B); E 20 s (na C); F 25 s (na D en E). Werkinhoud 135 s, dus minstens 135 / 50 = 2,7, afgerond 3 stations.\n\nGewichten: F = 25. A = alles = 135. B = 25 + 30 + 25 = 80. C = 15 + 20 + 25 = 60.',
            ask: 'Wat zijn de gewichten van D en E? Vul daarna de stations op volgorde van gewicht, met maximaal 50 seconden per station.',
            reveal: 'D = 30 + 25 = 55, E = 20 + 25 = 45. Volgorde: A, B, C, D, E, F.\n\nStation 1: A + B = 45 s (C erbij wordt 60, te veel). Station 2: C + D = 45 s (E erbij wordt 65). Station 3: E + F = 45 s. Drie stations van 45 seconden: de lijn draait op 45 s, nul balansverlies, en 5 seconden marge per station.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Op papier hebben we nul balansverlies, maar station drie loopt elke cyclus naar het rek. Die meter lopen staat nergens in.”',
      recall: [
        {
          q: 'Een team verdeelt taken over de werkplekken van een lijn. Het wil eerst de taken plaatsen waar veel ander werk op wacht. Het geeft daarom elke taak een cijfer. Welk cijfer past bij dat doel?',
          hint: 'Zoek een cijfer dat hoog wordt als er veel werk op de taak wacht.',
          options: ['De tijd van de langste taak die erna komt', 'Het aantal taken dat eerst klaar moet zijn', 'De eigen tijd gedeeld door de tijd per werkplek', 'De eigen tijd plus de tijd van wat erna komt'],
          answer: 'De eigen tijd plus de tijd van wat erna komt',
          why: 'Een korte taak kan belangrijk zijn als er veel achter hangt: is zij laat, dan is alles erna ook laat. Daarom tel je ál het werk dat erop wacht mee. Dat cijfer heet het positionele gewicht, en de methode RPW.',
        },
        {
          q: 'RPW is een rekenregel om taken over een lijn te verdelen. Elke taak krijgt een cijfer, het positionele gewicht, en de hoogste gaat eerst. Waarom die volgorde?',
          options: ['Ze hebben de langste enkele taaktijd van de hele lijn', 'Ze horen volgens de kwaliteitsnorm op het eerste station van de lijn', 'Er hangt veel werk achter; laat plaatsen blokkeert de rest', 'Zo blijft het eerste station het minst belaste station van de lijn'],
          answer: 'Er hangt veel werk achter; laat plaatsen blokkeert de rest',
          why: 'Het gewicht telt het werk dat op de taak wacht. Plaats je zo’n taak laat, dan kan al dat werk ook pas laat.',
        },
        {
          q: 'Je plant per station iets minder werk dan er tijd is, zodat er ruimte blijft voor kleine stops. Al het werk voor één product, gedeeld door die geplande tijd, is 5,6. Hoeveel stations heb je minimaal nodig?',
          options: ['5, want de ruimte voor kleine stops vangt die 0,6 op', '5, als de operators het werk handig onder elkaar verdelen', '6, want met 5 krijgt elk station meer werk dan gepland', '7, want taken zijn in het echt niet netjes te verdelen'],
          answer: '6, want met 5 krijgt elk station meer werk dan gepland',
          why: 'Je rondt een minimum naar boven af. De extra ruimte is er voor kleine stops; vul je die met werk, dan loopt de lijn bij elke hapering vast. Handig verdelen maakt het werk niet minder. Een zevende station kan later nodig blijken, omdat taken niet altijd passen, maar dat is niet het minimum.',
        },
        {
          q: 'Op papier heeft een station 44 seconden werk, en 48 is de grens. Toch komt de operator steeds tijd tekort. Zijn onderdelen pakt hij uit een rek, 6 meter verderop. Wat controleer je eerst?',
          options: ['Wat er in die 44 seconden wel en niet is meegeteld', 'Of hij even snel werkt als de operators naast hem', 'Of de grens van 48 seconden niet te krap is gekozen', 'Of er een taak naar een buurstation kan verhuizen'],
          answer: 'Wat er in die 44 seconden wel en niet is meegeteld',
          why: 'Een balans op papier vergeet vaak het lopen en pakken. 6 meter heen en 6 meter terug kost al snel meer dan de 4 seconden die over zijn. Meet dus eerst de echte tijd. Een taak verhuizen kan daarna nodig zijn, maar nu weet je nog niet hoeveel er weg moet.',
        },
        {
          q: 'Op een montagelijn moeten een kabel en een ventilator erin voordat de kap dichtgaat. In het volgordediagram loopt tussen de kabel en de ventilator geen pijl, ook niet via andere taken. De werkplek die beide doet, heeft te veel werk. Wat mag je doen?',
          options: ['De kabel verplaatsen naar een werkplek na de kap', 'De ventilator aan een andere werkplek geven, vóór de kap', 'Niets, want de kabel moet er vóór de ventilator in', 'De kap eerder dichtdoen, dan is er meer tijd'],
          answer: 'De ventilator aan een andere werkplek geven, vóór de kap',
          why: 'Zonder pijl is er geen volgorde afgesproken, dus de kabel en de ventilator hoeven niet bij elkaar te blijven. Van allebei loopt wel een pijl naar de kap: die komt altijd als laatste.',
        },
        {
          q: 'Je verdeelt de taken over een lijn en let alleen op de volgorde: welke taak vóór welke moet. Op papier klopt het, maar op de vloer kun je de lijn zo niet neerzetten. Waar had je ook op moeten letten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Of een taak aan één plek vastzit, bijvoorbeeld door een grote machine', 'De pauzetijden van de operators', 'Of taken veilig naast elkaar kunnen gebeuren', 'Hoeveel operators er graag aan de lijn willen staan', 'Hoeveel meter ruimte er op de vloer is'],
          answers: ['Of een taak aan één plek vastzit, bijvoorbeeld door een grote machine', 'Of taken veilig naast elkaar kunnen gebeuren', 'Hoeveel meter ruimte er op de vloer is'],
          why: 'Naast de volgorde tellen de plek waar een taak moet gebeuren (een zone), de veiligheid en de ruimte op de vloer: een lijn kan niet langer worden dan de hal toelaat. Pauzes zitten al in de beschikbare tijd en het aantal operators volgt uit de verdeling, niet andersom.',
        },
      ],
      practice: [
        {
          q: 'Je verdeelt taken over de werkplekken van een nieuwe lijn met RPW, een rekenregel die per taak kijkt hoeveel werk eraan vastzit. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Bereken het positionele gewicht van elke taak',
            'Sorteer de taken van zwaar naar licht',
            'Vul station 1 met de zwaarste taken waarvan de voorgangers al staan',
            'Ga naar station 2 zodra station 1 vol is',
          ],
          why: 'Je kunt pas sorteren als elke taak een gewicht heeft. De zwaarste gaan eerst, omdat daar het meeste werk op wacht. Je begint pas aan station 2 als er op station 1 niets meer past, anders houd je daar tijd over.',
        },
        {
          q: 'Je gaat montagetaken over de werkplekken van een lijn verdelen. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Volgordediagram', 'Hokjes met taken en pijlen voor wat vóór wat moet'],
            ['Positioneel gewicht', 'Eigen taaktijd plus de taken die erna komen'],
            ['RPW-methode', 'Taken op gewicht sorteren en zo stations vullen'],
            ['Zonebeperking', 'Een grens op waar een taak mag gebeuren'],
          ],
          why: 'Het schema laat zien wat op wat wacht. Daaruit reken je het gewicht uit: hoeveel werk hangt er achter een taak? De RPW-methode plaatst de zwaarste eerst. Een zone houdt een taak op haar plek, bijvoorbeeld bij een vaste kraan.',
        },
      ],
      situation: {
        scene: 'Je bent als junior Lean-consultant bij een fabrikant van schakelkasten (stalen kasten vol elektrische componenten). Er komt een nieuw kastmodel op de lijn. De engineer laat een Excel-balans zien met nul procent balansverlies en zegt: “Klaar, dit werkt.”',
        ask: 'Wat check je voordat de nieuwe balans op de vloer gaat?',
        model: 'Mooie balans. Drie dingen check ik graag. Klopt de volgorde, en zijn er zones: werk dat alleen op een station met de kantelaar of de momentsleutel kan? Zitten loop- en paktijden in de taaktijden, en zijn ze op de lijn gemeten? En welke taken schommelen sterk? Die wil ik niet op een station dat al tegen de 48 seconden zit.',
        rubric: [
          'Checkt volgorde en zonebeperkingen, niet alleen de optelsom',
          'Vraagt of loop- en paktijden gemeten en meegenomen zijn',
          'Kijkt naar spreiding per taak, niet alleen naar gemiddelden',
        ],
      },
      sayIt: 'Leg een nieuwe procesengineer in 60 seconden uit hoe je met positionele gewichten een lijn balanceert, en waar dat misgaat.',
      terms: [
        { term: 'Volgordediagram', def: 'Hokjes voor de taken met hun tijd, en pijlen voor wat vóór wat moet gebeuren.' },
        { term: 'Positionele gewicht', def: 'De tijd van een taak plus de tijd van alle taken die erna moeten komen.' },
        { term: 'RPW-methode', def: 'Ranked positional weight: taken op gewicht sorteren en zo de stations vullen. Een vuistregel uit 1961.' },
        { term: 'Geplande cyclustijd', def: 'De tijd waarop je een station vult: meestal 85 tot 90% van de takt, voor marge.' },
        { term: 'Zonebeperking', def: 'Een grens op waar een taak mag gebeuren, door gereedschap, kant van het product of veiligheid.' },
      ],
    },
    {
      id: 'eng.flow.staffing',
      gist: 'Verandert de vraag, dan verandert de takt en dus het aantal mensen: werkinhoud gedeeld door takt, met standaardwerk per vraagniveau.',
      title: 'Bemensing als de vraag verandert',
      pre: [
        {
          q: 'Aan een product zit 300 seconden handwerk. De klant wil meer: er moet nu iedere 50 seconden een product af, eerst was dat iedere 60. Hoeveel mensen heb je minstens nodig?',
          options: ['5 mensen, net als eerst', '4 mensen', '7 mensen', '6 mensen'],
          answer: '6 mensen',
          why: 'In 50 seconden doet één persoon 50 seconden werk. Voor 300 seconden heb je dus 300 / 50 = 6 mensen nodig. Eerst waren dat er 300 / 60 = 5. De tijd per product die de klant je geeft, heet de takt.',
        },
      ],
      parts: [
        {
          id: 'operators',
          title: 'Operators volgen de takt',
          teach: [
            'Als de vraag verandert, verandert de takt, en dan moet de lijn mee. Op een handmatige lijn waar elke operator één station bemant, geldt: aantal operators = werkinhoud / takt, naar boven afgerond.\n\nVoorbeeld: 300 seconden werk per product. Bij een takt van 55 seconden is dat 300 / 55 = 5,5, dus 6 mensen. Zakt de vraag tot een takt van 75 seconden, dan is het 300 / 75 = 4. Vul je stations tot een geplande cyclustijd onder de takt, deel dan door die tijd.',
          ],
          why: [
            'Elk open station vraagt één operator en kan per product maar zoveel werk doen als in de takt past. Meer werk per product of een kortere takt vraagt dus meer stations, en dus meer mensen.',
          ],
          simpler: [
            'Denk aan het zwembad met banenzwemmen. Elke open baan heeft toezicht nodig. Komen er meer zwemmers, dan gaan er meer banen open en is er meer personeel nodig. Bij weinig zwemmers gaan banen dicht.',
          ],
          ask: ['r0'],
        },
        {
          id: 'levels',
          title: 'Balansen per vraagniveau',
          teach: [
            'Goede fabrieken balanceren vooraf voor drie of vier vraagniveaus: een lijn met 4, 5 of 6 operators. Elk niveau heeft zijn eigen standaardwerk (standard work): de vastgelegde volgorde en tijd van de taken per station.\n\nDaar heb je mensen voor nodig die meerdere stations kunnen. Een skillsmatrix (skills matrix) laat per operator zien welke stations iemand beheerst. Wie op één station vastzit, maakt elke herbalancering lastig.',
          ],
          why: [
            'Een nieuwe balans uitwerken kost dagen en de vraag wacht niet. Ligt de balans al klaar en weet iedereen wat te doen, dan schakel je om zonder te zoeken wie wat kan.',
          ],
          simpler: [
            'Denk aan kleren klaarleggen voor verschillende weertypen: zonnig, regenachtig, ijskoud. ’s Ochtends kies je in seconden en hoef je niet te zoeken. Alles ligt op vaste plekken in de kast.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'mixed',
          title: 'Varianten door elkaar',
          teach: [
            'Op een mixed-model lijn rijden varianten met verschillende werkinhoud door elkaar. Je balanceert dan op de gewogen werkinhoud: het gemiddelde, gewogen naar de aantallen. 70% van 200 seconden plus 30% van 300 seconden is 230 seconden.\n\nMaar komen er vijf zware varianten achter elkaar, dan zit een station vijf keer boven de takt en loopt de achterstand op. Een goede volgorde, zwaar en licht om en om, houdt de lijn in de maat.',
          ],
          why: [
            'Een zware variant vraagt langer op elk station. Een lichte variant erna geeft ruimte om in te halen, maar meer zware achter elkaar laten die ruimte niet toe, dus de achterstand groeit.',
          ],
          simpler: [
            'Denk aan fietsen door heuvelachtig gebied. Komen er achter elkaar steile stukken, dan zijn je benen leeg en raak je achterop. Wisselen steile en vlakke stukken elkaar af, dan herstel je tussendoor en hou je het vol.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'money',
          title: 'Wat wachttijd kost',
          teach: [
            'Wat de manager weegt: balansverlies is geld. Met 6 operators en 10% balansverlies betaal je 0,6 fte om te wachten (fte: één voltijdbaan).\n\nKomt de berekening uit op 5,2 mensen, dan kies je tussen 6 mensen met wachttijd, of 5 met overwerk en een betere balans. Overwerk kost een toeslag die per cao verschilt; vraag HR naar het eigen getal voordat je rekent.',
          ],
          why: [
            'Een bemand station kost loon per uur, ook als er even niets te doen is. Wachttijd is dus loon zonder output, en overwerk moet je tegen dat verlies afwegen.',
          ],
          simpler: [
            'Denk aan het sportschoolabonnement dat je betaalt maar niet gebruikt. De maandelijkse rekening loopt gewoon door, of je nu traint of niet. Zo loopt het loon van wachtende operators ook door, zonder dat er iets uitkomt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'plan',
          title: 'Heijunka en de valkuil',
          teach: [
            'Experts verschillen over hoe je met schommelende vraag omgaat. Lean zegt: egaliseer de vraag eerst met heijunka (egaliseren: elke dag ongeveer dezelfde mix en hoeveelheid plannen), zodat de lijn niet elke week om hoeft. Finance wil zo weinig mogelijk mensen per stuk.\n\nDe valkuil: pas bemensen als de achterstand er al is, met uitzendkrachten die de stations niet kennen. Scherpe vraag: “Bij welk vraagniveau gaan we van 5 naar 6 mensen, en ligt die balans al klaar?”',
          ],
          why: [
            'Schommelt de vraag van dag tot dag, dan moet de bezetting steeds meeschommelen. Egaliseren vlakt de vraag af, zodat dezelfde bezetting en balans langer blijven passen.',
          ],
          simpler: [
            'Denk aan studeren voor tentamens. Wie dagelijks wat leert, houdt elke avond hetzelfde ritme aan. Wie alles opspaart tot de nacht ervoor, moet ineens veel meer uren draaien. Gelijkmatige belasting is voor iedereen het makkelijkst.',
          ],
          example: {
            kind: 'faded',
            text: 'Een lijn heeft 240 seconden werk per product. Er zijn drie vraagscenario’s met een takt van 60, 50 en 40 seconden; de lijn wordt telkens op de takt zelf gebalanceerd.\n\nBij een takt van 60: 240 / 60 = 4 operators.',
            ask: 'Hoeveel operators heb je bij een takt van 50 en bij 40 seconden? En wat zegt dat over de balans bij 50?',
            reveal: 'Bij 50: 240 / 50 = 4,8, dus 5 operators. De vijfde is maar voor een deel bezet, dus daar zit wat wachttijd. Bij 40: 240 / 40 = 6 operators.\n\nDrie balansen, drie keer standaardwerk, en een skillsmatrix die laat zien wie welk station kan.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben de vijfmansbalans al klaarliggen. Als de vraag in maart aantrekt, schakelen we binnen een dag om.”',
      recall: [
        {
          q: 'Aan één product zit 330 seconden werk en iedere 60 seconden moet er een af zijn. Je geeft elke werkplek voor 54 seconden werk, zodat er wat speling is. Waarom heb je dan meer mensen nodig dan 330 gedeeld door 60?',
          options: ['Mensen gaan trager werken in de loop van de dienst', 'Het product krijgt meer werk zodra je speling geeft', 'Er past minder werk op een plek, dus er komen plekken bij', 'De klant wil het product dan sneller hebben'],
          answer: 'Er past minder werk op een plek, dus er komen plekken bij',
          why: '330 gedeeld door 54 is ruim 6, dus zeven werkplekken in plaats van zes. Die speling is geen luxe: niemand werkt iedere keer precies even snel. Het hele werk per product heet de werkinhoud, de 60 seconden heet de takt.',
        },
        {
          q: 'Eén lijn bouwt variant A (200 seconden werk) en variant B (300 seconden) door elkaar. Voor het aantal mensen reken je met de gewogen werkinhoud, een gemiddelde van die twee. Wat moet je daarvoor weten?',
          hint: 'A duurt korter dan B. Stel dat je bijna alleen B maakt: wat moet je dus weten voor je een gemiddelde neemt?',
          options: ['Het gewone gemiddelde van 200 en 300 seconden, want de lijn bouwt beide', 'Het verwachte aandeel van elke variant in de aantallen, want dat is het gewicht', 'De werkinhoud van B alleen, want de langste variant bepaalt het tempo', 'De volgorde waarin de varianten lopen, want de reeks bepaalt het gewicht'],
          answer: 'Het verwachte aandeel van elke variant in de aantallen, want dat is het gewicht',
          why: 'De gewogen werkinhoud is het gemiddelde gewogen met de aantallen, dus je hebt het aandeel van elke variant nodig. Een gewoon gemiddelde negeert de aantallen en B alleen geeft te veel mensen als A het grootste deel is; de volgorde telt pas later, voor de achterstand.',
        },
        {
          q: 'Op één lijn lopen lichte en zware uitvoeringen door elkaar. Gemiddeld past het werk binnen de takt, het tempo dat de klant vraagt. Toch loopt de lijn vast bij vijf zware achter elkaar. Waarom?',
          options: ['De takt wordt langer zodra er een zware variant komt', 'Ze zitten op sommige stations boven de takt; achter elkaar stapelt dat op', 'Het gemiddelde klopt niet meer zodra de mix verandert', 'Operators werken trager aan zware varianten, en dat zit nergens in de balans'],
          answer: 'Ze zitten op sommige stations boven de takt; achter elkaar stapelt dat op',
          why: 'Eén zware variant vangt het station op met de lichte erna. Vijf achter elkaar niet: de volgorde moet zwaar en licht mengen.',
        },
        {
          q: 'De klant bestelt drie maanden lang 25% minder van wat jouw montagelijn maakt. Wat is meestal de beste eerste stap?',
          options: ['Dezelfde bemensing houden en met de vrije uren voorraad gaan opbouwen', 'De lijn sneller laten draaien dan de takt', 'Overschakelen naar een vooraf gemaakte werkverdeling met minder operators', 'Een station automatiseren om mensen te sparen'],
          answer: 'Overschakelen naar een vooraf gemaakte werkverdeling met minder operators',
          why: 'Bij minder vraag mag elk product langer duren en zijn er minder mensen nodig. Ligt er voor dat aantal al een werkverdeling met vaste werkwijze klaar, dan is overschakelen snel gedaan.',
        },
        {
          q: 'Een berekening geeft 4,3 operators voor een lijn. Welke keuze heeft de manager in de praktijk?',
          options: ['Vijf met wachttijd, of vier met overwerk en een betere balans', 'Vier mensen, en de achterstand laten oplopen zonder maatregel', 'Vier en een beetje mensen, want operators kun je verdelen', 'Vijf mensen, met een kortere takt zodat de vijfde vol bezig is'],
          answer: 'Vijf met wachttijd, of vier met overwerk en een betere balans',
          why: 'Je kunt geen deel van een operator aannemen. Vijf geeft wachttijd, vier vraagt overwerk of een betere balans, en die twee weeg je tegen elkaar af. De takt komt uit de vraag, dus die kun je niet inkorten om iemand vol te krijgen.',
        },
        {
          q: 'Een lijn moet de ene week 500 stuks maken en de andere week 900, en heeft dus telkens andere aantallen mensen nodig. Een collega wil die schommeling zelf wegnemen met heijunka. Wat stelt hij voor?',
          hint: 'Drie van de plannen helpen je om te gaan met wisselende weken. Wat verandert er aan de weken zelf?',
          options: ['Voor beide aantallen vooraf een werkverdeling klaarleggen', 'Overuren in de ene week ruilen tegen vrije uren in de andere', 'Operators opleiden zodat ze meer stations aankunnen', 'De orders spreiden tot ongeveer 700 stuks per week'],
          answer: 'De orders spreiden tot ongeveer 700 stuks per week',
          why: 'Heijunka maakt de vraag aan de lijn gelijkmatig, zodat je met dezelfde mensen en werkverdeling kunt draaien. Wel heb je een kleine voorraad nodig om verschillen op te vangen. Een vooraf gemaakte verdeling of breed opgeleide mensen zijn goed als de vraag blijft schommelen, maar de schommeling zelf blijft dan.',
        },
      ],
      practice: [
        {
          q: 'Je richt een lijn in waarop meerdere uitvoeringen van een product worden gemaakt. Wat betekent elk van deze woorden?',
          kind: 'match',
          pairs: [
            ['Standaardwerk', 'De vastgelegde volgorde en tijd van taken op een station'],
            ['Skillsmatrix', 'Overzicht van welke operator welke stations beheerst'],
            ['Mixed-model lijn', 'Een lijn waar varianten door elkaar rijden'],
            ['Gewogen werkinhoud', 'Het gemiddelde werk, gewogen naar de aantallen'],
          ],
          why: 'Lichte en zware uitvoeringen vragen elk een andere hoeveelheid werk. Met het gewogen gemiddelde bepaal je hoeveel mensen er nodig zijn. Met het standaardwerk doet iedereen de taken hetzelfde, en in de skillsmatrix zie je wie waar kan invallen.',
        },
        {
          q: 'In het voorjaar vraagt de klant 30% meer van je lijn. Voor verschillende aantallen mensen ligt er al een werkverdeling klaar. Hoe pak je het aan, stap voor stap?',
          kind: 'order',
          items: [
            'Reken uit hoeveel tijd er straks per product is',
            'Deel het werk per product door die tijd: zoveel mensen',
            'Pak de werkverdeling die voor dat aantal klaarligt',
            'Zoek bij elke werkplek uit die verdeling iemand die het kan',
          ],
          why: 'Meer vraag betekent minder tijd per product: de takt wordt korter. Daaruit volgt hoeveel mensen je nodig hebt. Pas dan weet je welke verdeling je pakt, en welke werkplekken je moet bemannen. Wie wat kan, staat in de skillsmatrix.',
        },
      ],
      situation: {
        scene: 'Je bent bij een fabrikant van koffiemachines voor kantoren. Verkoop verwacht in het voorjaar 30% meer vraag. De productiemanager wil daarom twee uitzendkrachten aannemen “voor de zekerheid”.',
        ask: 'Wat vraag je voordat er mensen worden aangenomen?',
        model: 'Wat wordt de takt bij die 30% extra, en wat is de werkinhoud? Dan weten we hoeveel operators het echt worden, misschien één, misschien twee. Ligt die balans al klaar, met standaardwerk per station? En wie kan welk station volgens de skillsmatrix? Nieuwe mensen zet je liefst op de makkelijkste stations, zodat ervaren operators de lastige overnemen.',
        rubric: [
          'Rekent het aantal operators uit via werkinhoud en nieuwe takt',
          'Vraagt naar een vooraf gemaakte balans met standaardwerk',
          'Betrekt de skillsmatrix en de inwerktijd van nieuwe mensen',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe je de bemensing van een lijn laat meebewegen met de vraag.',
      terms: [
        { term: 'Standaardwerk', def: 'De vastgelegde volgorde en tijd van de taken op een station.' },
        { term: 'Skillsmatrix', def: 'Een overzicht van welke operator welke stations beheerst.' },
        { term: 'Mixed-model lijn', def: 'Een lijn waar varianten met verschillende werkinhoud door elkaar rijden.' },
        { term: 'Gewogen werkinhoud', def: 'De gemiddelde werkinhoud, gewogen naar de aantallen per variant.' },
        { term: 'Heijunka', def: 'Egaliseren: elke dag ongeveer dezelfde mix en hoeveelheid plannen.' },
      ],
    },
    {
      id: 'eng.flow.bottleneck',
      gist: 'De langzaamste stap bepaalt de output van de hele lijn; je herkent hem aan het onderhanden werk dat zich vóór hem opstapelt.',
      figure: 'eng.flow.line',
      title: 'De bottleneck bepaalt de output',
      pre: [
        {
          q: 'Vier stations op een rij doen 35, 48, 60 en 42 seconden. Het station van 35 seconden wordt 10 seconden sneller. Wat gebeurt er met de output van de lijn?',
          options: ['De output stijgt, want één station is sneller', 'De output stijgt een beetje, want de gemiddelde stationstijd daalt', 'De output daalt, want het snellere station gaat langer wachten', 'Niets; het station van 60 seconden bepaalt nog steeds het tempo'],
          answer: 'Niets; het station van 60 seconden bepaalt nog steeds het tempo',
          hint: 'Welk station bepaalt het tempo van de hele lijn?',
          why: 'De lijn maakt één product per 60 seconden, het tempo van het langzaamste station. Een sneller station wacht alleen langer; pas als het station van 60 seconden sneller wordt, stijgt de output.',
        },
      ],
      parts: [
        {
          id: 'neck',
          title: 'De langzaamste stap',
          teach: [
            'Een lijn produceert nooit sneller dan zijn langzaamste stap: de bottleneck, ook wel de constraint of het knelpunt. Denk aan de hals van een fles: hoe breed de fles ook is, het loopt eruit op het tempo van de hals.\n\nStations van 40, 55 en 45 seconden per product geven één product per 55 seconden, zo’n 65 per uur. Het station van 40 seconden sneller maken levert niks op; dat staat alleen nog meer te wachten.',
          ],
          why: [
            'Elk product moet alle stappen langs en elke stap geeft het product door op het eigen werktempo. De langzaamste stap bepaalt daarom hoeveel er per uur doorheen komt.',
          ],
          simpler: [
            'Denk aan de sluis in het kanaal. Hoeveel boten er ook wachten, en hoe snel ze erna varen, de sluis laat ze stuk voor stuk door. De sluis bepaalt hoeveel boten per uur voorbijkomen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'spot',
          title: 'Zo herken je hem',
          teach: [
            'Hoe herken je hem: WIP (work in progress, onderhanden werk: producten die gestart maar nog niet af zijn) stapelt zich op vóór hem. Het station erna valt droog (starved): het wacht op aanvoer. Een station ervoor staat soms vast (blocked): klaar, maar het kan zijn product nergens kwijt. De bottleneck zelf staat bijna nooit stil.\n\nLet op: een grote stapel kan ook nog van de storing van gisteren zijn. Het echte teken is welke machine continu draait.',
          ],
          why: [
            'Vóór de bottleneck komt meer aan dan er verwerkt kan worden, dus daar groeit een rij. Erna komt minder aan dan de volgende stap aankan, dus die wacht. Op de bottleneck zelf ligt altijd werk, dus die draait door.',
          ],
          simpler: [
            'Denk aan de achtbaan in het pretpark. Bij de ingang staat de lange rij, op het pad erachter is het rustig. De karretjes zelf draaien de hele dag door. Zo zie je waar de beperking zit.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'protect',
          title: 'Bescherm de bottleneck',
          teach: [
            'Een uur verloren op de bottleneck is een uur verloren voor de hele fabriek. Een uur gewonnen ergens anders is een luchtspiegeling.\n\nDus bescherm hem: een kleine buffer ervoor, pauzes laten aflossen zodat hij doordraait, een kwaliteitscheck ervoor zodat hij nooit afkeur bewerkt, en onderhoud eromheen plannen. Dat is de kern van de Theory of Constraints, uit Eli Goldratts managementroman The Goal (1984).',
          ],
          why: [
            'Elke minuut dat de bottleneck stilstaat, gaat er een minuut output verloren die niemand kan inhalen. Andere stappen hebben reserve en halen een verloren minuut later weer in.',
          ],
          simpler: [
            'Denk aan de pinautomaat op de markt. Staat die stil, dan staat de hele rij stil en lopen kopers weg. Daarom houd je dat apparaat vrij van onnodig gebruik en zorg je dat het nooit zonder briefjes zit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'little',
          title: 'De wet van Little',
          teach: [
            'De wet van Little koppelt voorraad aan tijd: doorlooptijd = WIP / throughput. Throughput is de goede output per uur: het tempo waarin afgewerkte producten de deur uitgaan.\n\nMet 300 stuks in het systeem en een output van 60 per uur is de doorlooptijd 5 uur. Breng de WIP terug naar 120 en de doorlooptijd zakt naar 2 uur, zonder dat er één machine sneller gaat. De wet geldt gemiddeld, voor een proces waarvan de voorraad niet groeit of krimpt.',
          ],
          why: [
            'In een stabiel proces gaat er per uur evenveel uit als erin. Bij dezelfde uitstroom duurt het langer voordat een product aan de beurt is als er meer producten in het proces zitten.',
          ],
          simpler: [
            'Denk aan de regenton met de kraan open. Staat er veel water in, dan blijft elke druppel er lang in. Staat er weinig in, dan is het water er snel uit. Bij dezelfde stroom bepaalt de hoeveelheid hoe lang het blijft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shift',
          title: 'De bottleneck verschuift',
          teach: [
            'Bottlenecks verschuiven. Los je er één op, dan neemt de op-één-na-langzaamste het over. Een andere productmix kan hem ook verplaatsen, omdat sommige producten op de ene machine veel langer duren dan op de andere.\n\nExperts verschillen over de remedie: Theory of Constraints zegt: stuur op die ene bottleneck; lean (de Toyota-manier van verspilling weghalen) zegt: maak de flow gelijkmatig. Hoe dan ook: eerst vinden. Vraag de ploegleider: “Welke machine mag nooit stilstaan?”',
          ],
          why: [
            'Haal je de smalste stap weg, dan is de volgende smalste de nieuwe beperking. De output stijgt maar tot het tempo van die nieuwe stap, en bij een andere mix kan die plek weer anders liggen.',
          ],
          simpler: [
            'Denk aan de afvoer van de wasbak met nauwe stukken. Haal je de ergste verstopping weg, dan blijkt het volgende nauwe stuk de nieuwe rem. Het water stroomt sneller, maar nooit sneller dan dat stuk toelaat.',
          ],
          example: {
            kind: 'worked',
            text: 'Een bewerkingscel: zagen 30 seconden, CNC (een computergestuurde freesmachine) 90 seconden, ontbramen (scherpe randjes weghalen) 45 seconden, wassen 40 seconden per stuk. Output = 3.600 / 90 = 40 stuks per uur, bepaald door de CNC.\n\nEr zitten 480 stuks in de cel, waarvan 360 wachten vóór de CNC. Wet van Little: 480 / 40 = 12 uur doorlooptijd.\n\nEen snellere ontbraammachine kopen: nul winst. Een tweede CNC erbij: de CNC-stap levert nu elke 45 seconden een product, ontbramen wordt de bottleneck op 45 seconden, en de output gaat naar 80 per uur, precies het dubbele.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Laat die wasser maar, de CNC is de bottleneck. Elke minuut dat die stilstaat ben je kwijt.”',
      recall: [
        {
          q: 'Een product gaat langs vier stations op een rij. Elk station doet per product: 35, 48, 60 en 42 seconden. Hoeveel stuks per uur maakt de lijn, als er geen stops zijn?',
          options: ['75 stuks per uur', '103 stuks per uur', '60 stuks per uur', '86 stuks per uur'],
          answer: '60 stuks per uur',
          hint: 'Zoek eerst het langzaamste station. Hoeveel seconden zitten er in een uur?',
          why: 'Het station van 60 seconden is de bottleneck: 3.600 / 60 = 60 stuks per uur.',
        },
        {
          q: 'Een fabriek maakt genoeg stuks per dag, maar een order is pas na drie weken klaar. Er liggen overal half afgemaakte producten te wachten. Voor snellere machines is geen geld. Wat raad je aan?',
          options: ['De drukste machine nog voller plannen dan nu', 'Nieuwe orders eerder starten, zodat ze eerder klaar zijn', 'Minder werk tegelijk starten bij dezelfde output', 'Vóór de stations een extra voorraad neerleggen'],
          answer: 'Minder werk tegelijk starten bij dezelfde output',
          why: 'Het is als een rij bij de kassa: met minder mensen in de rij ben je sneller aan de beurt, ook als de kassa even snel werkt. Eerder starten maakt de rij juist langer. Dit verband heet de wet van Little.',
        },
        {
          q: 'Je loopt door een fabriek en zoekt de plek die bepaalt hoeveel er per dag uitkomt. Welk teken wijst die plek het betrouwbaarst aan?',
          options: ['De duurste machine', 'Het station met de meeste operators', 'Het station met de meeste storingsmeldingen in het onderhoudssysteem', 'Het station dat nooit op werk wacht en waar werk zich opstapelt'],
          answer: 'Het station dat nooit op werk wacht en waar werk zich opstapelt',
          why: 'Werk stapelt zich op waar het niet snel genoeg weg kan. De stations erna wachten juist op werk. Zo vind je de bottleneck met je ogen. Een dure machine of veel storingen zeggen nog niet dat de rest erop moet wachten.',
        },
        {
          q: 'De langzaamste machine van een lijn bepaalt hoeveel er uitkomt. Je zet er een tweede, gelijke machine naast. Komt er nu twee keer zoveel uit de lijn?',
          options: ['Ja, want de langzaamste machine is nu twee keer zo snel', 'Dat hangt ervan af: nu bepaalt de volgende langzaamste het', 'Nee, er komt evenveel uit als eerst', 'Dat hangt ervan af: er moet eerst meer voorraad op de lijn'],
          answer: 'Dat hangt ervan af: nu bepaalt de volgende langzaamste het',
          why: 'De lijn gaat sneller tot een andere machine het niet meer bijhoudt. Kan die 20% meer aan dan de oude langzaamste, dan win je dus 20%. Kijk daarom vóór het kopen hoeveel ruimte de rest heeft. De bottleneck is dan verhuisd.',
        },
        {
          q: 'Eén machine is de langzaamste van de fabriek. Staat zij een uur stil, dan verliest de hele fabriek een uur. Welke maatregelen helpen om haar goed door te laten draaien? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een kleine voorraad werk vlak voor haar klaarleggen', 'De machine voor haar sneller laten draaien', 'Haar door een collega laten bedienen tijdens de pauze', 'Foute stukken eruit halen voordat ze bij haar komen', 'Haar onderhoud plannen als er geen productie is'],
          answers: ['Een kleine voorraad werk vlak voor haar klaarleggen', 'Haar door een collega laten bedienen tijdens de pauze', 'Foute stukken eruit halen voordat ze bij haar komen', 'Haar onderhoud plannen als er geen productie is'],
          why: 'Zo heeft deze machine, de bottleneck, altijd werk en besteedt ze haar tijd aan goede stukken. De machine voor haar sneller maken helpt niet: dan ligt er alleen meer werk te wachten.',
        },
      ],
      practice: [
        {
          q: 'Je loopt met een engineer langs een productielijn en hij gebruikt deze woorden. Wat bedoelt hij met elk woord?',
          kind: 'match',
          pairs: [
            ['Bottleneck', 'De langzaamste stap, die de output bepaalt'],
            ['WIP', 'Producten die gestart maar nog niet af zijn'],
            ['Starved', 'Een station dat wacht op aanvoer'],
            ['Blocked', 'Een station dat zijn product nergens kwijt kan'],
          ],
          why: 'De bottleneck bepaalt de output, WIP stapelt zich voor hem op, het station erna valt droog (starved) en een station ervoor kan vastzitten (blocked).',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in de voedingsmiddelenindustrie. Het team wil een snellere etiketteermachine kopen van €80.000, “want daar gaat het altijd mis”.',
        ask: 'Wat vraag je voordat ze de order tekenen?',
        model: 'Welk station draait continu en heeft een wachtrij vóór zich? Als de etiketteerder de helft van de tijd op product staat te wachten, levert een snellere geen enkel stuk extra op. Kunnen we een week output- en stilstanddata per station trekken, en uitrekenen hoeveel stuks per uur extra die €80.000 echt oplevert?',
        rubric: [
          'Vraagt waar de WIP zich ophoopt en welk station nooit stilvalt door gebrek aan product',
          'Koppelt de investering aan extra throughput, niet aan lokale snelheid',
          'Vraagt om data: stilstandregistratie en cyclustijden per station',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een niet-bottleneck versnellen de output niet verhoogt.',
      terms: [
        { term: 'Bottleneck', def: 'De langzaamste stap, die de output van de hele lijn bepaalt. Ook constraint of knelpunt.' },
        { term: 'WIP', def: 'Work in progress, onderhanden werk: producten die gestart maar nog niet af zijn.' },
        { term: 'Throughput', def: 'Goede output per tijdseenheid, bijvoorbeeld stuks per uur die de lijn verlaten. Als geld, in het rekenen volgens de Theory of Constraints: omzet min totaal variabele kosten.' },
        { term: 'Wet van Little', def: 'Doorlooptijd = WIP / throughput, gemiddeld genomen.' },
        { term: 'Starved', def: 'Een station dat stilstaat omdat er geen aanvoer is.' },
        { term: 'Blocked', def: 'Een station dat stilstaat omdat het zijn afgewerkte product niet kwijt kan.' },
      ],
    },
    {
      id: 'eng.flow.capacity',
      gist: 'Plan op realistische capaciteit, beschikbare tijd gedeeld door cyclustijd maal OEE, niet op het getal van het typeplaatje.',
      title: 'Capaciteit en bezettingsgraad',
      pre: [
        {
          q: 'Een machine is 80% van de tijd bezig en heeft dus nog 20% lucht om pieken op te vangen. Nu wordt ze 95% bezet: nog maar 5% lucht. Wat gebeurt er ongeveer met de wachttijd in de rij ervoor?',
          options: ['Die wordt zo’n 15% langer', 'Die wordt ongeveer twee keer zo lang', 'Die wordt bijna vijf keer zo lang', 'De wachttijd blijft vrijwel gelijk'],
          answer: 'Die wordt bijna vijf keer zo lang',
          why: 'Werk komt niet gelijkmatig binnen. Met 20% lucht loopt een rij snel weer leeg, met 5% bijna niet. Van 20 naar 5% is een kwart van de lucht, dus de rij wordt vier tot vijf keer zo lang. Net als op een volle snelweg.',
        },
      ],
      parts: [
        {
          id: 'paper',
          title: 'Papier en praktijk',
          teach: [
            'Capaciteit (capacity) is wat een machine of lijn in een periode kan maken, na verliezen: beschikbare tijd / cyclustijd, gecorrigeerd voor OEE (het deel van de geplande tijd dat echt goede stuks op volle snelheid oplevert).\n\nEén dienst van 7,5 netto uur bij een cyclus van 60 seconden is op papier 450 stuks; bij 75% OEE zo’n 340. Plan op het realistische getal, niet op de papieren capaciteit: het getal van de fabrikant, zoals op het typeplaatje (nameplate) van de machine.',
          ],
          why: [
            'Stilstand, langzaam draaien en afkeur halen een deel van de papieren uren weg. Wat overblijft is het deel dat echt goede stuks oplevert, en alleen dat kun je beloven.',
          ],
          simpler: [
            'Denk aan het verbruik dat de autofolder belooft. In het verkeer, met stoplichten en regen, haal je dat zelden. Wie de tankbeurten plant op het foldercijfer, staat vroeg of laat langs de weg.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'shifts',
          title: 'Het ploegenrooster',
          teach: [
            'Het ploegenrooster (shift model) bepaalt de uren: 1, 2 of 3 ploegen per dag, 5 of 7 dagen per week. Van twee- naar drieploegendienst geeft 50% meer uren, maar kost ploegentoeslag voor de nacht, is lastiger te bemensen en laat minder tijd over voor onderhoud.\n\nEen fabriek die 24/7 draait, heeft geen rustig moment meer om iets te repareren of te verbeteren.',
          ],
          why: [
            'Meer uren draaien betekent minder uren waarin de machine vrij is voor onderhoud en verbetering. De winst in uren wordt deels opgegeten door extra kosten en slijtage.',
          ],
          simpler: [
            'Denk aan een hele dag wandelen zonder te stoppen. Je komt verder, maar schoenen, benen en humeur raken uitgeput. Pas als je de rust inplant, kun je morgen dezelfde route weer lopen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'load',
          title: 'Bezetting en wachtrij',
          teach: [
            'Bezettingsgraad (utilisation) = bezette tijd / beschikbare tijd. Belasting (load) = vraag in uren / effectieve capaciteit in uren. Managers willen op allebei 100%.\n\nMaar aanvoer en bewerkingstijden variëren, en de wachttijd groeit ongeveer met u / (1 − u), waarbij u de bezettingsgraad is. Bij 50% is die factor 1, bij 75% is het 3, bij 95% is het 19. In de laatste 10 tot 15% exploderen de wachtrijen.',
            'Die factor komt uit de wachtrijtheorie (de formule van Kingman, een benadering voor een enkele bediende met schommelende aanvoer), die erbij zegt dat de wachttijd ook groeit met hoeveel aanvoer en bewerkingstijden schommelen.',
          ],
          why: [
            'Bij een bijna volle machine is er geen reserve om een toevallige drukte weg te werken. Elke piek in aanvoer blijft dan hangen als wachtrij, en die groeit steeds sneller naarmate de machine voller zit.',
            'Schommelingen zorgen dat drukte zich plots ophoopt. Hoe voller de machine, hoe langer elke ophoping blijft hangen voordat ze is weggewerkt.',
          ],
          simpler: [
            'Denk aan de snelweg in de spits. Is het bijna vol, dan veroorzaakt elke auto die even remt direct een file die lang blijft staan. Is het rustig, dan lost hetzelfde remmen zich snel op.',
            null,
          ],
          ask: ['r1'],
        },
        {
          id: 'reserve',
          title: 'Plan met reserve',
          teach: [
            'Plan de bottleneck dus op zo’n 80 tot 85% belasting na OEE, met ruimte voor storingen en spoedorders. Niet-bottlenecks hebben nog meer reserve nodig, zodat ze na een verstoring kunnen inhalen en de bottleneck blijven voeden. Een fabriek die op 100% is ingepland, heeft lange doorlooptijden en blust permanent brandjes.',
          ],
          why: [
            'Reserve is de ruimte waarmee een verstoring wordt ingehaald zonder dat de bottleneck stilvalt. Zonder die ruimte blijft elke achterstand bestaan en loopt die verder op.',
          ],
          simpler: [
            'Denk aan de dienstregeling waarin de trein wat speling heeft. Bij korte vertraging haalt de machinist de tijd bij het volgende station weer in. Staat alles strak ingepland, dan raakt de hele dag achterop.',
          ],
          ask: ['r3'],
        },
        {
          id: 'variation',
          title: 'Variatie en finance',
          teach: [
            'Variatie verminderen (minder storingen, gelijkmatiger aanvoer) is wat je in staat stelt veilig op een hogere belasting te draaien.\n\nFinance ziet reservecapaciteit vaak als verspilling; flow-experts zien het als de prijs van korte doorlooptijden. Allebei hebben ze dezelfde getallen nodig. De vraag waarmee je serieus genomen wordt: wat is de geplande belasting van de bottleneck, in uren, na OEE, en niet tegen papieren uren?',
          ],
          why: [
            'Een wachtrij ontstaat uit schommelingen, niet uit de gemiddelde drukte. Minder schommeling betekent minder reserve nodig voor dezelfde wachttijd.',
          ],
          simpler: [
            'Denk aan de balie van de bibliotheek. Komen de leners gelijkmatig binnen, dan lukt het met weinig personeel. Komt de hele schoolklas tegelijk, dan groeit de rij meteen, ook als de dag verder rustig is.',
          ],
          example: {
            kind: 'worked',
            text: 'Een CNC-bottleneck moet 1.200 stuks per week maken van 4 minuten per stuk: 80 uur vraag. Twee ploegen × 5 dagen × 7,5 netto uur = 75 uur.\n\nBij 70% OEE zijn dat ruim 50 effectieve uren: de belasting is zo’n 150%. Gaat niet.\n\nDrie ploegen geven ruim 110 uur; bij 70% OEE zo’n 79 uur, nog steeds boven de 100%. Drie ploegen en OEE naar 80% geven 90 uur: belasting 89%. Haalbaar, maar krap, dus de doorlooptijden blijven lang.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “De planner laat 98% belasting zien op de vijfassige freesmachine. Dat is geen efficiëntie, dat is een wachtrij in wording.”',
      recall: [
        {
          q: 'De fabrikant zegt dat een machine 1.000 stuks per dag kan. Een planner wil een klant beloven wanneer zijn order klaar is. Met welk aantal rekent hij?',
          hint: 'Stel dat je op grond van dit getal een order voor vrijdag belooft. Wat kan er tot dan allemaal misgaan aan de machine?',
          options: ['Met de 1.000 stuks die de fabrikant noemt', 'Met de beste dag die de machine ooit had', 'Met de goede stuks die ze gemiddeld echt haalt', 'Met het midden tussen 1.000 stuks en de bestelling'],
          answer: 'Met de goede stuks die ze gemiddeld echt haalt',
          why: 'Het getal van de fabrikant kent geen storingen, haperingen of afkeur. Die komen toch, dus met 1.000 beloof je te veel. Hoeveel er van de geplande tijd echt aan goede stuks overblijft, heet de OEE.',
        },
        {
          q: 'Een machine is 80% van de tijd bezig. Er komt werk bij en nu is het 90%. De ruimte om pieken op te vangen, gaat dus van 20% naar 10%. Wat gebeurt er met de wachttijd in de rij ervoor?',
          options: ['Die wordt zo’n 10% langer', 'Die blijft ongeveer gelijk', 'Die wordt korter, want de machine is drukker', 'Die wordt ongeveer twee keer zo lang'],
          answer: 'Die wordt ongeveer twee keer zo lang',
          why: 'Met de helft van de ruimte duurt het zeker twee keer zo lang voor een piek is weggewerkt. Daarom groeit een rij niet netjes mee met de drukte, maar veel harder. Plan een machine dus niet tot de laatste minuut vol.',
        },
        {
          q: 'Eén machine houdt de hele fabriek op. Ze draait bijna vol en de rij ervoor groeit. Wat maakt het veiliger om haar zo vol te plannen?',
          options: ['Eerder werk vrijgeven, zodat de rij niet leeg raakt', 'Voortaan plannen op de uren van het typeplaatje', 'Spoedorders aannemen om de rustige gaten te vullen', 'Zorgen voor minder storingen en gelijkmatiger aanvoer'],
          answer: 'Zorgen voor minder storingen en gelijkmatiger aanvoer',
          why: 'De rij komt uit schommelingen: storingen en werk dat met pieken binnenkomt. Hoe minder die schommelen, hoe korter de rij bij dezelfde drukte.',
        },
        {
          q: 'In een fabriek bepaalt de langzaamste machine hoeveel er uitkomt. De machines ervoor kunnen meer aan dan zij. Een manager vindt dat verspilling en wil ze even krap maken. Waarom is die extra ruimte toch nuttig?',
          options: ['Na een storing kunnen ze achterstand inhalen', 'Langzaam draaien spaart energie en slijtage', 'Stilstand verlaagt daar de kostprijs per stuk', 'De klant schrijft die ruimte voor in de order'],
          answer: 'Na een storing kunnen ze achterstand inhalen',
          why: 'Een storing komt overal weleens voor. Kan een machine daarna niet iets sneller, dan haalt ze de verloren tijd nooit in. Dan krijgt de langzaamste machine, de bottleneck, geen werk meer en verliest de hele fabriek output.',
        },
        {
          q: 'Een fabriek gaat met haar lijnen van vijf naar zeven dagen per week om uren te winnen. Een jaar later zijn er meer storingen. Wat is het meest waarschijnlijke verband?',
          options: ['Weekendoperators maken meer fouten dan operators doordeweeks', 'Er is geen rustig moment meer om de machines te onderhouden', 'De extra uren verlagen de ideale cyclustijd van de machines', 'Meer ploegen maken de OEE-definitie strenger voor storingen'],
          answer: 'Er is geen rustig moment meer om de machines te onderhouden',
          why: 'Meer draaiuren laten minder rustige momenten over voor onderhoud. Een fabriek die dag en nacht draait, heeft geen tijd meer om te repareren of te verbeteren, dus slijtage haalt haar in.',
        },
      ],
      practice: [
        {
          q: 'Je wilt weten op hoeveel goede stuks per week je bij een machine echt kunt rekenen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Zoek in het rooster hoeveel tijd er is', 'Deel die tijd door de cyclustijd: dat kan er op papier', 'Haal van dat papieren aantal de verliezen af, met de OEE', 'Plan op wat er dan overblijft'],
          why: 'De tijd uit het rooster gedeeld door de cyclustijd geeft het aantal op papier. De OEE is het deel van de geplande tijd dat echt goede stuks op volle snelheid oplevert. Wat na die correctie overblijft, kun je aan de klant beloven.',
        },
        {
          q: 'Een planner rekent na of een machine het werk van volgende week aankan en gebruikt deze woorden. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Bezettingsgraad', 'Hoeveel procent van de tijd de machine bezig is'],
            ['Belasting', 'Hoeveel uren werk de orders vragen, naast de uren die er echt zijn'],
            ['Typeplaatje', 'Wat de machine volgens de fabrikant kan'],
            ['Ploegenrooster', 'Hoe de werkuren over dagen en ploegen zijn verdeeld'],
          ],
          why: 'De orders bepalen het werk, het rooster bepaalt de uren. Is er meer werk dan echte uren, dan redt de machine het niet. Reken dan niet met het typeplaatje: dat kent geen storingen. En een bezettingsgraad vlak bij 100% geeft lange rijen.',
        },
      ],
      situation: {
        scene: 'Je zit in het overleg tussen verkoop en productie (S&OP: waar ze afspreken wat je de klant belooft) bij een plaatbewerker. Verkoop wil een grote order aannemen. De planner zegt: “We hebben capaciteit, de lasersnijder zit op 85%, dus er is 15% vrij.”',
        ask: 'Wat vraag je voordat de order wordt aangenomen?',
        model: 'Is die 85% tegen papieren uren of na OEE? Als het papieren uren zijn, zit de echte belasting misschien al boven de 100%. En hoe lang is de wachtrij voor de laser nu? Richting 100% exploderen de doorlooptijden, dus laten we uitrekenen welke levertijd we eerlijk kunnen beloven, of wat een extra ploeg oplevert.',
        rubric: [
          'Checkt de basis: papieren uren tegenover effectieve uren na OEE',
          'Wijst erop dat wachtrijen en doorlooptijden richting 100% exploderen',
          'Maakt er opties van: levertijdbelofte, extra ploeg of OEE-verbetering',
        ],
      },
      sayIt: 'Leg een salesmanager in 60 seconden uit waarom 100% bezettingsgraad niet het doel is.',
      terms: [
        { term: 'Capaciteit', def: 'Wat een machine of lijn in een periode kan maken, na verliezen.' },
        { term: 'Papieren capaciteit', def: 'De opgave van de fabrikant, vóór verliezen; plan er nooit op.' },
        { term: 'Ploegenrooster', def: 'Hoe de uren zijn ingedeeld: 1, 2 of 3 ploegen, 5 of 7 dagen.' },
        { term: 'Bezettingsgraad', def: 'Bezette tijd gedeeld door beschikbare tijd.' },
        { term: 'Belasting', def: 'Vraag in uren gedeeld door effectieve capaciteit in uren.' },
      ],
    },
    {
      id: 'eng.flow.toc',
      gist: 'De vijf focusstappen: vind de bottleneck, benut hem, onderschik de rest, verhoog zijn capaciteit, en begin opnieuw.',
      title: 'De vijf focusstappen en drum-buffer-rope',
      pre: [
        {
          q: 'Eén machine bepaalt hoeveel de hele fabriek kan maken: de bottleneck. Ze staat elke dag een uur stil tijdens pauzes. Wat is volgens de Theory of Constraints de eerste stap?',
          options: ['Pauzes aflossen zodat ze doordraait', 'Een tweede machine bestellen', 'De machine voor de bottleneck sneller laten draaien', 'Meer voorraad aan het begin van de lijn'],
          answer: 'Pauzes aflossen zodat ze doordraait',
          why: 'Een uur stilstand op de bottleneck is een uur verloren voor de hele fabriek. Pauzes aflossen kost weinig en kan morgen. Dat heet benutten: eerst alles halen uit wat je hebt. Een tweede machine komt pas later. En de machine ervoor sneller zetten geeft een grotere stapel.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'De vijf focusstappen',
          teach: [
            'De Theory of Constraints (TOC) van Eli Goldratt geeft een vaste aanpak: de vijf focusstappen (five focusing steps), uit The Goal (1984).\n\n1. Vind de bottleneck (de langzaamste stap). 2. Benut hem: haal er het maximale uit. 3. Onderschik de rest aan dat besluit. 4. Verhoog zijn capaciteit, met investering. 5. Is hij geen bottleneck meer, begin dan opnieuw, en laat oude regels je niet tegenhouden.',
          ],
          why: [
            'Elke stap bouwt voort op de vorige. Pas als je weet waar de beperking zit, heeft benutten zin, en pas als dat is uitgeput, loont het geld uit te geven.',
          ],
          simpler: [
            'Denk aan de fietsketting met de zwakste schakel. Daar breekt de ketting, dus daar begin je. Je maakt die schakel schoon en strak, en pas als dat niet genoeg is, koop je nieuwe onderdelen.',
          ],
          model: { id: 'eng.flow.toc.steps', after: 0 },
          ask: ['r0', 'c0'],
        },
        {
          id: 'exploit',
          title: 'Benutten zonder geld',
          teach: [
            'Benutten (exploit) is meer goede output uit de bottleneck zonder geld uit te geven. Pauzes aflossen, zodat hij doordraait. Een kwaliteitscheck vóór hem, zodat hij nooit een stuk bewerkt dat later toch wordt afgekeurd. Omstellen voorbereiden terwijl hij nog draait.\n\nRekenvoorbeeld: een bottleneck van 40 stuks per uur die dagelijks een uur stilstaat in pauzes. Aflossen levert 40 stuks per dag op, gratis.',
          ],
          why: [
            'De bottleneck bepaalt de output van de hele fabriek, dus elke minuut winst daar telt volledig mee. Winst die niets kost, zoals aflossen in pauzes, is direct extra output.',
          ],
          simpler: [
            'Denk aan de tuinslang met knikken. Voor je nieuwe pomp koopt, haal je de knikken eruit. Dat kost niets en geeft direct meer water.',
          ],
          ask: ['r1'],
        },
        {
          id: 'subordinate',
          title: 'Drum, buffer en rope',
          teach: [
            'Onderschikken (subordinate) betekent: de rest van de fabriek werkt voor de bottleneck. Dus niet meer werk de vloer op sturen dan hij aankan.\n\nDrum-buffer-rope (DBR) regelt dat. De drum (trommel) is het tempo van de bottleneck. De tijdbuffer (time buffer) is werk dat een paar uur vóór de bottleneck klaarligt, zodat een storing ervoor hem niet droog laat vallen. De rope (touw) is het signaal dat nieuw werk pas aan het begin vrijgeeft als de bottleneck er ruimte voor heeft.',
          ],
          why: [
            'Werkt de rest sneller dan de bottleneck, dan hoopt het werk zich alleen op vóór de bottleneck. De rope houdt die stapel klein en de buffer vangt storingen eerder in de lijn op.',
          ],
          simpler: [
            'Denk aan de stoet van de carnavalsoptocht. De wagen vooraan bepaalt het tempo, de rest loopt erachter op dezelfde snelheid. Nieuwe groepen sluiten pas aan als er ruimte in de stoet is.',
          ],
          model: { id: 'eng.flow.toc.subordinate', after: 0 },
          ask: ['r2', 'c1'],
        },
        {
          id: 'elevate',
          title: 'Verhogen en beleid',
          teach: [
            'Pas bij stap 4, verhogen (elevate), geef je geld uit: een extra ploeg, een tweede machine, werk uitbesteden. Daarna verschuift de bottleneck vaak, en begin je bij stap 1.\n\nDe bottleneck is niet altijd een machine. Het kan de markt zijn (je kunt meer maken dan je verkoopt), of een regel: “we draaien altijd volle series” of “elke machine moet vol”. Zo’n beleidsbeperking (policy constraint) kost niets om op te heffen, behalve discussie.',
          ],
          why: [
            'Na verhogen is de oude bottleneck sneller, dus de volgende stap bepaalt de output. Een regel kan de output ook begrenzen zonder dat een machine iets mankeert, en die opheffen kost vooral overtuigingskracht.',
          ],
          simpler: [
            'Denk aan het bordje dat al jaren op het gras staat terwijl de reden allang weg is. Het bordje weghalen kost niets, maar het gebeurt pas als iemand erover begint.',
          ],
          ask: ['r4'],
        },
        {
          id: 'fault',
          title: 'De bekendste fout',
          teach: [
            'De bekendste fout: iedere afdeling wordt afgerekend op zijn eigen bezettingsgraad. Dan geeft iedereen maximaal werk vrij, stapelt de WIP (onderhanden werk) zich op en wordt de doorlooptijd langer, terwijl er niets meer de deur uitgaat.\n\nLean en TOC verschillen in nadruk, niet in doel: lean maakt de flow overal gelijkmatig, TOC begint bij die ene stap. Scherpe vraag: “Hoe bepalen we wanneer een order de vloer op mag?”',
          ],
          why: [
            'Wie op eigen bezetting wordt beoordeeld, geeft werk vrij ook als de bottleneck het niet aankan. Dat werk blijft op de vloer wachten, dus de doorlooptijd stijgt terwijl de uitvoer gelijk blijft.',
          ],
          simpler: [
            'Denk aan het gemeentehuis waar elke ambtenaar lof krijgt voor het aantal dossiers dat doorgaat. De stapel bij de ambtenaar die tekent groeit elke dag, en inwoners wachten langer op antwoord dan eerst.',
          ],
          example: {
            kind: 'faded',
            text: 'Een lasrobot is de bottleneck: 30 stuks per uur, twee ploegen van 7,5 netto uur. Per ploeg staat hij 30 minuten stil in de pauze, en verliest hij ook nog 20 minuten met wachten op aanvoer.\n\nPauzes aflossen levert samen 1 uur per dag op: 30 stuks extra.',
            ask: 'Hoeveel stuks per dag levert het op als hij nooit meer op aanvoer wacht, bijvoorbeeld met een tijdbuffer ervoor? En hoeveel samen met het aflossen?',
            reveal: 'Wachten: 40 minuten per dag, dat is twee derde uur; twee derde × 30 = 20 stuks. Samen 30 + 20 = 50 stuks per dag erbij, zonder één euro investering.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Zolang de lasrobot in de pauze stilstaat, hoeven we het over een tweede robot niet te hebben.”',
      recall: [
        {
          q: 'Eén machine is de langzaamste en houdt de hele fabriek op. De directeur wil er een tweede naast kopen. Wat probeer je eerst, voordat jullie dat geld uitgeven?',
          hint: 'Een extra machine kost veel geld en tijd. Wat kost bijna niets en levert ook output op?',
          options: ['De andere machines voller laten draaien', 'Meer voorraad aan het begin van de lijn leggen', 'De klant vragen of hij langer wil wachten', 'Haar beter gebruiken en de rest op haar afstemmen'],
          answer: 'Haar beter gebruiken en de rest op haar afstemmen',
          why: 'Pauzes doordraaien en geen foute stukken op die machine: dat kost bijna niets. De aanpak werd bekend door de roman The Goal. Daar houdt Herbie, de langzaamste, een wandeling op. Loopt hij vooraan met een lichtere rugzak, dan blijft de groep bij elkaar en is ze er sneller.',
        },
        {
          q: 'De langzaamste machine van een fabriek staat stil als de operator pauze heeft. Voortaan neemt een collega van een rustige werkplek het dan over. Wat levert dat op?',
          options: ['Meer output van die ene machine, verder niets', 'Meer output van de hele fabriek, zonder iets te kopen', 'Niets, want de andere machines blijven even snel', 'Meer voorraad vóór de machine, en dus meer drukte'],
          answer: 'Meer output van de hele fabriek, zonder iets te kopen',
          why: 'De andere machines kunnen al meer aan dan deze. Ze wachten op haar, dus wat zij extra maakt, komt er ook echt uit. De voorraad ervoor wordt juist kleiner. Zo’n machine heet de bottleneck.',
        },
        {
          q: 'Een fabriek zet elke ochtend nieuw werk op de vloer, hoe vol het ook staat voor de langzaamste machine. De rij daar groeit. Ze zeggen met drum-buffer-rope te werken, een manier om het werk rond die machine te regelen. Wat ontbreekt er?',
          options: ['Een tweede machine direct naast de bottleneck', 'Een signaal dat werk vrijgeeft als de bottleneck ruimte heeft', 'Een grotere voorraad stuks vlak vóór de bottleneck', 'Een tempo dat uit de orderportefeuille van de klant volgt'],
          answer: 'Een signaal dat werk vrijgeeft als de bottleneck ruimte heeft',
          why: 'De rope koppelt de vrijgave aan het begin aan het tempo van de drum. De voorraad vóór de bottleneck is de buffer.',
        },
        {
          q: 'De langzaamste machine van een fabriek werkt soms aan stukken die al een fout hebben. Achteraf wordt 3% van haar werk daarom afgekeurd. Je kunt die fout al zien vóór deze machine. Waar controleer je?',
          options: ['Na deze machine, want dan is het stuk meer waard', 'Aan het eind van de lijn, want daar kijkt men toch al', 'Waar controleren het goedkoopst is, want een fout stuk blijft fout', 'Vóór deze machine, want haar tijd is het kostbaarst'],
          answer: 'Vóór deze machine, want haar tijd is het kostbaarst',
          why: 'De andere machines hebben tijd over, deze niet. Elke minuut aan een fout stuk ben je kwijt, en de hele fabriek levert dan minder. Haal je de fout er eerder uit, dan werkt ze alleen aan stukken die je kunt verkopen.',
        },
        {
          q: 'Een fabriek draait volle series, ook als de klant kleinere orders wil, en de output blijft achter. Wat voor beperking is dat?',
          options: ['Een machinebeperking: er moet een tweede machine bij', 'Een marktbeperking: er is te weinig vraag', 'Een beleidsbeperking: een regel, die weinig kost om op te heffen', 'Een personeelsbeperking: er zijn te weinig operators voor de orders'],
          answer: 'Een beleidsbeperking: een regel, die weinig kost om op te heffen',
          why: 'Machines en mensen zijn er genoeg, en de klant wil bestellen. Alleen de eigen regel “altijd volle series” houdt kleine orders tegen. Zo’n regel kun je veranderen zonder iets te kopen, maar je moet er wel met elkaar over praten.',
        },
      ],
      practice: [
        {
          q: 'In een bakkerij kan alles sneller dan de oven. De bakker wil meer brood maken en pas geld uitgeven als het echt moet. Zet haar stappen in de goede volgorde.',
          kind: 'order',
          items: ['Zien dat er steeds deeg op de oven ligt te wachten', 'De oven ook tijdens de pauze laten bakken', 'Niet meer deeg maken dan de oven zonder pauze aankan', 'Een tweede oven kopen, want de eerste is echt vol', 'Merken dat nu het inpakken te traag is, en daar beginnen'],
          why: 'Eerst haal je uit de oven wat er al in zit, dat kost niets. Dan stem je het deeg erop af, anders groeit alleen de stapel. Pas als dat niet genoeg is, koop je iets. Daarna is vaak een andere stap de langzaamste. Dit zijn de vijf focusstappen.',
        },
        {
          q: 'In een fabriek is de lasrobot de langzaamste machine. Het werk eromheen is geregeld met drum-buffer-rope. Welk woord hoort bij welke situatie?',
          kind: 'match',
          pairs: [
            ['Drum', 'De robot last 12 stuks per uur, dus de fabriek plant er 12'],
            ['Tijdbuffer', 'Voor de robot ligt altijd drie uur laswerk klaar'],
            ['Rope', 'De zaag krijgt pas staal als de robot weer ruimte heeft'],
            ['Benutten', 'Een collega laadt de robot ook tijdens de pauze'],
          ],
          why: 'De robot bepaalt hoeveel er kan, dus zijn tempo geldt voor iedereen. Het werk dat klaarligt, vangt een storing bij de zaag op. Zonder signaal naar de zaag groeit de stapel voor de robot. Doordraaien in de pauze is geen planning, maar meer halen uit wat je hebt.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba walk (een rondgang over de werkvloer om met eigen ogen te kijken) bij een plaatwerkbedrijf. De poedercoatlijn is de bottleneck. Toch geeft de planning op maandag alle orders van de week tegelijk vrij, en overal staan karren met halffabricaten.',
        ask: 'Wat stel je de planner en de productiemanager voor?',
        model: 'De coatlijn bepaalt wat we per dag kunnen leveren, dus laten we het werk op zijn tempo vrijgeven. Geef aan het begin pas nieuwe orders vrij als er ruimte vóór de coatlijn is, en houd daar een buffer van een paar uur werk aan. Dan krimpt de WIP, worden de doorlooptijden korter, en zien we sneller wat er vastzit. Zullen we bijhouden hoe vaak die buffer bijna leeg is?',
        rubric: [
          'Koppelt de vrijgave van orders aan het tempo van de bottleneck',
          'Stelt een tijdbuffer vóór de bottleneck voor',
          'Verwacht minder WIP en kortere doorlooptijd, en wil dat meten',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden de vijf focusstappen en drum-buffer-rope uit.',
      terms: [
        { term: 'Vijf focusstappen', def: 'Vinden, benutten, onderschikken, verhogen, opnieuw beginnen: de aanpak van de Theory of Constraints.' },
        { term: 'Benutten', def: 'Meer goede output uit de bottleneck halen zonder investering.' },
        { term: 'Onderschikken', def: 'De rest van de fabriek laten werken op het tempo en voor het belang van de bottleneck.' },
        { term: 'Drum-buffer-rope', def: 'Planning op het tempo van de bottleneck, met een buffer ervoor en een signaal dat de vrijgave regelt.' },
        { term: 'Tijdbuffer', def: 'Werk dat een paar uur vóór de bottleneck klaarligt, zodat een storing ervoor hem niet stillegt.' },
      ],
    },
    {
      id: 'eng.flow.throughput',
      gist: 'Een uur verloren op de bottleneck kost de hele fabriek dat uur aan throughput; elders is een uur vaak niets waard.',
      title: 'Wat een uur op de bottleneck waard is',
      pre: [
        {
          q: 'De langzaamste machine van een fabriek zit helemaal vol. Product A levert €50 per stuk op en vraagt daar 5 minuten. Product B levert €30 op en vraagt 2 minuten. Van allebei kun je meer verkopen dan je maakt. Welk product geef je voorrang?',
          options: ['A, want met een stuk A verdien je €20 meer', 'A, want de machine hoeft er minder stuks van te maken', 'B, want in een uur verdien je er meer mee', 'Dat weet je pas met de kostprijs per stuk erbij'],
          answer: 'B, want in een uur verdien je er meer mee',
          why: 'A: €50 / 5 = €10 per minuut. B: €30 / 2 = €15 per minuut. De minuten op deze machine, de bottleneck, zijn op. Een stuk A brengt meer op, maar in dezelfde tijd had je er meer dan twee van B gemaakt.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie getallen',
          teach: [
            'Throughput accounting, uit de Theory of Constraints, rekent met drie getallen. Throughput (T) is hier geld: omzet min de totaal variabele kosten (totally variable costs), de kosten die met elk verkocht stuk meegaan, zoals materiaal, inkoopdelen en vracht.\n\nDe operationele kosten (operating expense) zijn alles wat je hoe dan ook betaalt: lonen, huur, afschrijving. Investering is het geld dat vastzit in voorraad en machines. Winst = T min operationele kosten.',
          ],
          why: [
            'Alleen kosten die met elk verkocht stuk meegroeien, horen bij dat stuk. De rest betaal je toch, dus die verandert niet door één order meer of minder.',
          ],
          simpler: [
            'Denk aan de kraam op de markt. Wat je overhoudt na het betalen van de kratten fruit die je verkocht, is wat de verkoop oplevert. De huur van de standplaats betaal je toch, ook als je niets verkoopt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'value',
          title: 'Waard per uur',
          teach: [
            'Daarmee zie je wat een uur op de bottleneck waard is. Maakt hij 20 stuks per uur en brengt elk stuk €45 throughput op, dan kost een uur stilstand de hele fabriek €900, als je het niet inhaalt.\n\nEen uur stilstand op een machine met ruim reserve kost bijna niets, zolang de bottleneck doordraait. Dat verschil bepaalt waar onderhoud, overwerk en de beste mensen naartoe moeten.',
          ],
          why: [
            'De bottleneck bepaalt wat de fabriek verkoopt. Elk uur stilstand van de bottleneck is dus echt verloren output, terwijl een machine met reserve het verlies later zelf inhaalt.',
          ],
          simpler: [
            'Denk aan de brug naar het eiland. Is de brug dicht, dan staat het hele eiland stil. Is het fietspad in het dorp dicht, dan merkt bijna niemand het.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'mix',
          title: 'Productmix',
          teach: [
            'Productmix: zit de bottleneck vol met verkochte orders, dan rangschik je producten op throughput per bottleneckminuut (throughput per constraint minute), niet op marge per stuk.\n\nEen product met €60 throughput dat 6 minuten op de bottleneck vraagt, levert €10 per minuut. Een product met €40 en 2 minuten levert €20. Het tweede verdient de bottlenecktijd, ook al lijkt het eerste per stuk winstgevender.',
          ],
          why: [
            'De bottlenecktijd is schaars, dus wat telt is wat elke minuut ervan oplevert. Een product dat per stuk veel verdient maar veel minuten vraagt, laat in totaal minder over.',
          ],
          simpler: [
            'Denk aan een kleine moestuin met volle bedden. Een pompoen brengt per stuk het meest op, maar een enkele plant vult een heel bed. Kruiden brengen per bosje minder op, maar in een bed passen er veel. Per bed gerekend verdienen de kruiden meer.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'limit',
          title: 'Wanneer het werkt',
          teach: [
            'Bij een investering in bottleneckcapaciteit reken je: extra throughput per jaar min extra operationele kosten, tegen het bedrag dat je investeert. Een klassieke kostprijs (cost price), waarin vaste kosten over alle machine-uren zijn verdeeld, telt elk uur even zwaar en kan dan misleiden.\n\nControllers en TOC-mensen verschillen hierover. Voor de jaarrekening blijft de kostprijs nodig; throughput accounting is een hulpmiddel voor beslissingen op korte termijn.',
            'Het werkt alleen als de bottleneck echt vol zit met werk dat verkocht is. Is de markt de beperking, dan levert een extra bottleneckuur niets op; dan gaat het om verkopen.\n\nTypische fout: een order weigeren omdat de kostprijs boven de prijs ligt, terwijl hij op machines met reserve draait en wel throughput oplevert. Scherpe vraag: “Zit de bottleneck vol met verkochte orders, en wat levert een extra uur daar op?”',
          ],
          why: [
            'De kostprijs verdeelt vaste kosten over alle uren, ook uren die toch al betaald worden. Voor de keuze tussen orders telt alleen wat een order extra oplevert of kost.',
            'Extra bottlenecktijd levert alleen iets op als er klanten zijn die de extra output kopen. Bij te weinig vraag verandert extra capaciteit niets aan de omzet.',
          ],
          simpler: [
            'Denk aan het gezinsbudget. De vaste lasten verdeel je over de maanden, maar bij de vraag of je dit weekend uit eten gaat, kijk je naar wat het nu extra kost.',
            'Denk aan de ijsverkoper op het strand bij regenweer. Zijn er snellere machines, dan helpt dat niets zolang er geen klanten langskomen en niemand ijs wil kopen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een lasersnijder is de bottleneck bij een plaatwerker. Product A: prijs €120, materiaal €70, dus T = €50, en 5 minuten op de laser: €10 per laserminuut. Product B: prijs €90, materiaal €60, dus T = €30, en 2 minuten op de laser.\n\nDe laser zit de komende maand vol met orders voor allebei, meer dan hij aankan.',
            ask: 'Wat levert B per laserminuut op, welk product geef je voorrang, en wat is een laseruur dan waard?',
            reveal: 'B: €30 / 2 = €15 per laserminuut, dus B gaat voor. Een uur vol met B is 60 × €15 = €900 throughput; met A is het 60 × €10 = €600.\n\nDie €900 per uur is ook wat een uur storing op de laser de fabriek kost.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Op kostprijs lijkt die order verliesgevend, maar hij komt niet op de laser. Hij draait op de kantbank, en die heeft ruimte.”',
      recall: [
        {
          q: 'De bottleneck, de machine die het tempo van de fabriek bepaalt, zit vol met verkochte orders. Product P brengt per stuk meer op, maar product Q vraagt per stuk veel minder tijd op die machine. Waarop rangschik je ze?',
          options: ['Op prijs min materiaal, per minuut op de bottleneck', 'Op prijs min materiaal, per verkocht stuk', 'Op prijs min materiaal, per minuut op bottleneck en rest samen', 'Op prijs min de volledige kostprijs, per verkocht stuk'],
          answer: 'Op prijs min materiaal, per minuut op de bottleneck',
          why: 'De minuten op de bottleneck zijn schaars, dus je wilt per minuut zoveel mogelijk verdienen. Daardoor kan Q boven P komen. Prijs min materiaal heet throughput. Per stuk rangschikken is goed als er machinetijd over is en je maar een beperkt aantal stuks kunt verkopen.',
        },
        {
          q: 'De langzaamste machine van de fabriek staat een uur stil. Er wachten klanten op de producten. Hoe reken je uit wat dat uur de fabriek kost?',
          options: ['Het uurtarief van de machine, voor één uur', 'De kostprijs per stuk maal de gemiste stuks', 'De prijs min het materiaal, maal de gemiste stuks', 'De winst op de stuks die die dag wél zijn gemaakt'],
          answer: 'De prijs min het materiaal, maal de gemiste stuks',
          why: 'De gemiste stuks worden nergens meer ingehaald, dus je loopt de hele verkoopprijs mis. Alleen het materiaal hoefde je niet te kopen. Lonen en huur betaal je toch. Prijs min materiaal heet throughput, en de langzaamste machine de bottleneck.',
        },
        {
          q: 'Een klant biedt minder dan de kostprijs, maar meer dan het materiaal en de vracht kosten. De order past op machines met ruime reserve en komt niet langs de bottleneck, de machine die het tempo bepaalt. Wat adviseer je?',
          options: ['Weigeren, want de order betaalt te weinig mee aan huur en lonen', 'Weigeren, want de order kost tijd die je anders kunt verkopen', 'Aannemen, want de order brengt meer op dan hij extra kost', 'Aannemen, want de kostprijs daalt vanzelf bij meer volume'],
          answer: 'Aannemen, want de order brengt meer op dan hij extra kost',
          why: 'Huur en lonen betaal je toch, met of zonder deze order. Wat er boven materiaal en vracht overblijft, zou je anders mislopen. Weigeren is goed als de order tijd kost op een volle bottleneck, want dan verdringt hij beter werk. Als vaste prijs voor alles werkt dit niet: huur en lonen moeten wel betaald worden.',
        },
        {
          q: 'Een machine met veel tijd over staat een uur stil. De langzaamste machine van de fabriek draait gewoon door, want er ligt nog genoeg werk voor haar. Hoeveel omzet loopt de fabriek mis?',
          options: ['Evenveel als wanneer de langzaamste een uur stilstond', 'Het uurtarief van de machine die stilstond', 'Ongeveer de helft van een uur op de langzaamste', 'Bijna niets, want er komt evenveel uit'],
          answer: 'Bijna niets, want er komt evenveel uit',
          why: 'Hoeveel er uitkomt, hangt af van de langzaamste machine, en die merkt er niets van. De andere haalt het uur later in. Duurt de stilstand zo lang dat het werk vóór de langzaamste opraakt, dan kost het wel geld.',
        },
        {
          q: 'In de Theory of Constraints is throughput het geld dat één extra verkocht stuk oplevert. Een product wordt verkocht voor €200. Het materiaal en de vracht kosten €140. Aan lonen en huur rekent de fabriek €20 per stuk. Wat is de throughput per stuk?',
          hint: 'Welke kosten maak je alleen als je dit ene stuk verkoopt? Lonen en huur betaal je toch wel.',
          options: ['€200', '€60', '€180', '€40'],
          answer: '€60',
          why: 'Van de €200 gaat €140 meteen naar materiaal en vracht, dus er blijft €60 over. De lonen en de huur trek je hier niet af, want die betaal je ook als je dit stuk niet verkoopt. Met die €20 eraf krijg je €40: dat is de winst volgens de gewone kostprijs.',
        },
      ],
      practice: [
        {
          q: 'De Theory of Constraints, een aanpak die om de bottleneck draait, kijkt anders naar geld dan de gewone kostprijsberekening. Wat betekent elk van deze begrippen?',
          kind: 'match',
          pairs: [
            ['Throughput', 'Omzet min totaal variabele kosten'],
            ['Operationele kosten', 'Wat je hoe dan ook betaalt, zoals lonen en huur'],
            ['Investering', 'Geld dat vastzit in voorraad en machines'],
            ['Kostprijs', 'Materiaal plus een deel van de vaste kosten'],
          ],
          why: 'Lonen en huur betaal je ook als een order niet doorgaat. Daarom kijkt deze aanpak naar wat een order extra oplevert: de prijs min het materiaal. De gewone kostprijs verdeelt de vaste kosten over de stuks, en kan een goede order dan duur laten lijken.',
        },
        {
          q: 'De langzaamste machine zit vol, dus je kunt niet alle orders maken. Je wilt weten welk product voorrang krijgt om zoveel mogelijk te verdienen. In welke volgorde pak je dat aan?',
          kind: 'order',
          items: ['Trek per product de materiaalkosten van de prijs af', 'Deel wat er overblijft door de minuten op die machine', 'Zet de producten op volgorde van dat bedrag per minuut', 'Plan eerst de producten die bovenaan die lijst staan'],
          why: 'De minuten op deze machine zijn schaars, dus je wilt weten wat één minuut oplevert. Daarvoor heb je eerst nodig wat een stuk oplevert. Dat bedrag heet de throughput. Pas met een rangorde weet je wat voorgaat.',
        },
      ],
      situation: {
        scene: 'Je zit in een overleg met de controller en de plantmanager van een fabrikant van stalen trappen. De kantbank (de pers die plaat zet) is de bottleneck en zit maanden vol. De controller wil product A pushen “want dat heeft de beste marge per stuk”.',
        ask: 'Hoe breng je throughput per bottleneckminuut in het gesprek, zonder de controller af te vallen?',
        model: 'De marge per stuk klopt, en voor de jaarrekening blijft die nodig. Maar zolang de kantbank vol zit, is zijn tijd het schaarse goed. Kunnen we per product de throughput, dus prijs min materiaal, delen door de minuten op de kantbank? Als B per kantbankminuut meer oplevert, verdienen we meer door B voorrang te geven, ook al is de marge per stuk lager.',
        rubric: [
          'Erkent de kostprijs en de rol van de controller',
          'Rekent throughput per minuut op de bottleneck uit',
          'Koppelt de productmix aan de volle bottleneck',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden uit wat een uur op de bottleneck waard is, en waarom dat iets anders is dan het uurtarief.',
      terms: [
        { term: 'Throughput accounting', def: 'Rekenen met throughput (omzet min totaal variabele kosten), operationele kosten en investering.' },
        { term: 'Totaal variabele kosten', def: 'Kosten die met elk verkocht stuk meegaan, zoals materiaal, inkoopdelen en vracht.' },
        { term: 'Operationele kosten', def: 'Kosten die je hoe dan ook betaalt: lonen, huur, afschrijving.' },
        { term: 'Throughput per bottleneckminuut', def: 'Throughput van een product gedeeld door de minuten die het op de bottleneck vraagt.' },
        { term: 'Kostprijs', def: 'Materiaal plus een deel van alle vaste kosten, verdeeld over de stuks of machine-uren.' },
      ],
    },
    {
      id: 'eng.flow.oee',
      gist: 'OEE is beschikbaarheid maal performance maal kwaliteit, en elk van de drie verlies je aan twee van de zes grote verliezen.',
      title: 'OEE en de zes grote verliezen',
      pre: [
        {
          q: 'Een machine scoort 90% op beschikbaarheid (deel van de geplande tijd dat hij draait), 90% op performance (deel van de volle snelheid) en 90% op kwaliteit (deel goede stuks). Wat is de OEE, de totaalscore?',
          options: ['90%', '81%', '270%', '73%'],
          answer: '73%',
          why: 'Elk verlies komt boven op het vorige: van de 90% draaitijd haal je 90% van de snelheid, en daarvan is 90% goed. 0,9 × 0,9 × 0,9 = 0,73. Drie mooie cijfers geven zo samen toch ruim een kwart verlies.',
        },
      ],
      parts: [
        {
          id: 'score',
          title: 'Eén getal voor de machine',
          teach: [
            'OEE (overall equipment effectiveness) vraagt: van de tijd dat een machine gepland stond, hoeveel ging er op aan goede stuks op volle snelheid? Het zijn drie percentages vermenigvuldigd: beschikbaarheid × performance × kwaliteit.\n\nVermenigvuldigen, nooit middelen: 90% × 90% × 90% is 73%, geen 90%. Snelle check zonder de drie delen: OEE = goede stuks × ideale cyclustijd / geplande productietijd.',
          ],
          why: [
            'Elk verlies haalt een deel weg van wat de vorige stap overliet. Daarom vermenigvuldig je: de verliezen stapelen zich op elkaar en een gemiddelde zou ze verbergen.',
          ],
          simpler: [
            'Denk aan de waterleiding met lekke koppelingen. Bij elke koppeling ontsnapt water van wat er nog was. Wat uit de kraan komt, is wat na alle lekken overblijft.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'three',
          title: 'Beschikbaarheid, performance, kwaliteit',
          teach: [
            'Beschikbaarheid (availability) = looptijd / geplande productietijd. Die verlies je door storingen en omstellen (de machine ombouwen voor een ander product).\n\nPerformance = ideale cyclustijd × gemaakte stuks / looptijd. De ideale cyclustijd is de snelste bewezen tijd per stuk. Performance verlies je door langzaam draaien en microstops.\n\nKwaliteit (quality) = goede stuks / gemaakte stuks. Die verlies je door afkeur en herbewerking (rework: een fout stuk alsnog repareren).',
          ],
          why: [
            'Elk deel meet een ander soort verlies: de machine staat stil, draait te langzaam, of maakt stukken die niet goed zijn. Door ze te splitsen zie je waar je moet zoeken.',
          ],
          simpler: [
            'Denk aan de autoreis naar de camping. Je verliest tijd door file en pech, door langzamer te rijden dan mag, en door de verkeerde afslag. Dat zijn heel verschillende soorten verlies.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'six',
          title: 'De zes grote verliezen',
          teach: [
            'De zes grote verliezen komen uit TPM (total productive maintenance) van Seiichi Nakajima. Beschikbaarheid: storingen, en omstellen en afstellen. Performance: microstops (vastlopers korter dan zo’n 5 minuten) en verlaagde snelheid. Kwaliteit: opstartafkeur en productieafkeur.\n\nMicrostops zijn de verborgen post: niemand vult een formulier in voor een vastloper van 40 seconden, maar 30 daarvan per dienst is 20 minuten, 4% van een dienst van 8 uur.',
          ],
          why: [
            'Een korte stop lijkt te klein om op te schrijven, maar ze komen vaak voor. Opgeteld halen ze net zoveel tijd weg als een enkele grote storing.',
          ],
          simpler: [
            'Denk aan de druppelende kraan. Elke druppel lijkt niets, maar aan het eind van de dag is de emmer vol. Zo tellen kleine stops uiteindelijk mee.',
          ],
          model: { id: 'eng.flow.oee.six', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'good',
          title: 'Wat is een goede OEE?',
          teach: [
            'Wat is goed? Je hoort vaak 85% als “world class”. Dat getal komt uit de TPM-literatuur van Nakajima en past bij ongeveer 90% × 95% × 99%. Zie het als referentiepunt, niet als norm: er is geen vaste specificatie van wat world class is. Eerlijk gemeten zit je in de discrete maakindustrie (losse producten maken, geen vloeistoffen) meestal ruim daaronder: rond de 60% is gangbaar, en lager is geen uitzondering.',
            'Een fabriek die 90% rapporteert, rekent zich meestal rijk: omstellen niet meetellen in de geplande tijd, of een trage “ideale” cyclustijd gebruiken. En 100% zou betekenen: geen enkele stop, elk stuk op ideale snelheid, nul afkeur. Dat gebeurt nooit.',
          ],
          why: [
            'Het getal hangt af van wat je meetelt en welke ideale cyclustijd je kiest. Zonder dezelfde regels zijn twee OEE-cijfers niet te vergelijken.',
            'Elke keuze die verliezen buiten de geplande tijd houdt of de ideale cyclus trager maakt, tilt het getal omhoog zonder dat er iets verbetert.',
          ],
          simpler: [
            'Denk aan het gewicht op de weegschaal. Weeg je pas na het ontbijt, met kleren aan, dan lees je een ander gewicht af dan zonder kleren. Het getal klopt pas als iedereen op dezelfde manier meet.',
            null,
          ],
          ask: ['r5'],
        },
        {
          id: 'use',
          title: 'Hoe je OEE gebruikt',
          teach: [
            'Experts discussiëren of OEE wel een doel moet zijn. Verhoog je hem op een niet-bottleneck, dan maak je alleen meer WIP; stuur je mensen op één getal, dan buigen ze de definities.\n\nGebruik hem als kaart van waar de tijd heen gaat, eerst op de bottleneck. De vragen waarmee je serieus genomen wordt: OEE van welke machine, tegen welke ideale cyclustijd, en wat laat je buiten de geplande tijd?',
          ],
          why: [
            'Op een niet-bottleneck levert hogere OEE geen extra verkoop op, alleen voorraad. Wie op het getal wordt afgerekend, past de definitie aan in plaats van het proces.',
          ],
          simpler: [
            'Denk aan de stappenteller aan de pols. Het cijfer maakt niemand fitter, maar het laat zien op welke dagen je stilzat. Pas als je daarop reageert, heeft het nut.',
          ],
          example: {
            kind: 'worked',
            text: 'Dienst van 480 minuten met 30 minuten pauze: geplande tijd 450 minuten. Storingen en omstellen kosten samen 75 minuten: looptijd 375 minuten. Beschikbaarheid = 375 / 450 = 83%.\n\nIdeale cyclus 30 seconden, 600 stuks gemaakt: 300 ideale minuten. Performance = 300 / 375 = 80%. Van de 600 stuks zijn er 570 goed: kwaliteit = 95%.\n\nOEE = 0,83 × 0,80 × 0,95 = ongeveer 63%.\n\nWaar bleef de tijd? Beschikbaarheid kost 75 minuten, performance ook 75 minuten (microstops en langzaam draaien), kwaliteit maar 15 minuten. Er zijn dus twee grote hefbomen, niet één.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Beschikbaarheid is prima, het zijn de microstops die onze performance slopen. Niemand registreert een vastloper van 30 seconden.”',
      recall: [
        {
          q: 'Een machine draait 80% van de tijd, op 90% van zijn snelheid, en 95% van de producten is goed. Wat weet je over de OEE, die deze drie samenneemt?',
          options: ['Die ligt onder de laagste, dus onder 80%', 'Die is het gemiddelde, ongeveer 88%', 'De drie maten samen geven iets tussen 80% en 95%', 'Die is gelijk aan de laagste van de drie maten'],
          answer: 'Die ligt onder de laagste, dus onder 80%',
          hint: 'Vermenigvuldig, nooit middelen. Wat doet een getal als je het met een fractie onder de één vermenigvuldigt?',
          why: 'Je vermenigvuldigt de drie, dus elk verlies komt boven op het vorige. Van de tijd blijft 80% over, daarvan 90%, en daarvan weer 95%. Zo kom je op ruim 68%: lager dan de zwakste van de drie.',
        },
        {
          q: 'Een machine was 400 minuten gepland en maakte 600 goede stuks. Op topsnelheid kost één stuk een halve minuut. Je wilt één score voor alle verlies samen: stilstand, traagheid en foute stuks. Wat deel je door de 400 minuten?',
          options: ['De tijd die de machine echt heeft gedraaid', 'De tijd die de machine heeft stilgestaan', 'De tijd die 600 goede stuks op topsnelheid kosten', 'De tijd die de gemaakte stuks echt hebben gekost'],
          answer: 'De tijd die 600 goede stuks op topsnelheid kosten',
          why: '600 goede stuks kosten op topsnelheid 300 minuten. Dat is 75% van de 400. De andere 100 minuten zijn dus op een of andere manier verloren. Deze score heet de OEE. Alleen de draaitijd nemen laat traagheid en foute stuks buiten beeld.',
        },
        {
          q: 'Een klant zegt trots dat zijn machine 92% scoort op OEE: goede stuks, vergeleken met wat er in de geplande tijd kon. Dat is ongewoon hoog. Wat is de beste eerste vraag?',
          options: ['Welke machine is jullie beste, en hoe krijgen we de rest zover?', 'Wat heeft de machine nodig om naar 100% te gaan?', 'Welke tijd telt niet mee, en met welke topsnelheid rekenen jullie?', 'Welke storingen kosten nu nog de laatste acht procent?'],
          answer: 'Welke tijd telt niet mee, en met welke topsnelheid rekenen jullie?',
          why: 'Laat je het ombouwen weg, of zet je de topsnelheid te laag, dan stijgt de score vanzelf. Weet dus eerst hoe er is gemeten. Vragen naar de laatste storingen is zinvol als het cijfer blijkt te kloppen.',
        },
        {
          q: 'Een machine kan op drie manieren output verliezen: ze staat stil, ze draait trager dan ze kan, of ze maakt foute stuks. Welk verlies hoort bij de tweede groep, “trager dan ze kan”?',
          hint: 'Ga per verlies na: staat de machine lang stil, is het stuk fout, of komt er gewoon minder uit?',
          options: ['Heel korte haperingen en een lagere snelheid', 'Ombouwen voor een ander product', 'Foute stuks tijdens het opstarten', 'Een storing van 2 uur aan de vulmachine'],
          answer: 'Heel korte haperingen en een lagere snelheid',
          why: 'Een hapering van een paar seconden schrijft niemand op als stilstand. Je merkt het pas doordat er minder stuks uitkomen. Daarom telt ze als snelheidsverlies: performance. Ombouwen en storingen heten beschikbaarheid, foute stuks heten kwaliteit. Samen vormen ze de OEE.',
        },
        {
          q: 'Een machine kan op drie manieren output verliezen: ze staat een tijd stil, ze draait trager dan ze kan, of ze maakt foute stuks. Welke verliezen horen bij de eerste groep, “ze staat een tijd stil”? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Storingen die een uur of langer duren', 'Foute stuks bij het opstarten', 'Ombouwen en opnieuw afstellen', 'Haperingen van een paar seconden', 'Draaien op een lagere snelheid'],
          answers: ['Storingen die een uur of langer duren', 'Ombouwen en opnieuw afstellen'],
          why: 'Een storing of ombouw schrijf je op als stilstand; die groep heet beschikbaarheid. Haperingen van een paar seconden schrijft niemand op, dus die tellen samen met een lage snelheid als performance. Foute stuks bij het opstarten horen bij kwaliteit.',
        },
        {
          q: 'OEE is een score voor hoe goed een machine draait. Vaak hoor je dat 85% “world class” is. Waar komt dat getal vandaan, en hoe ga je ermee om?',
          options: ['Uit de TPM-literatuur; een referentiepunt, geen norm', 'Uit een wettelijke norm voor de maakindustrie', 'Uit een grens waarboven een machine wordt afgekeurd', 'Uit het gemiddelde van de maakindustrie'],
          answer: 'Uit de TPM-literatuur; een referentiepunt, geen norm',
          why: 'Het getal komt van Nakajima, de man achter TPM, een aanpak voor onderhoud. Er is geen vaste afspraak over wat world class is, dus leg je eigen meting ernaast zonder er een eis van te maken.',
        },
      ],
      practice: [
        {
          q: 'OEE is een score voor hoe goed een machine draait. Bij die score horen deze woorden. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Beschikbaarheid', 'Looptijd gedeeld door geplande productietijd'],
            ['Performance', 'Ideale cyclustijd × gemaakte stuks, gedeeld door looptijd'],
            ['Kwaliteit', 'Goede stuks gedeeld door gemaakte stuks'],
            ['Rework', 'Een fout stuk alsnog repareren'],
          ],
          why: 'Elk deel vangt een ander verlies: stilstaan, te langzaam draaien en foute stuks maken. Een gerepareerd stuk telt niet als in één keer goed. Het heeft de machine of een mens extra tijd gekost, dus het hoort bij het kwaliteitsverlies.',
        },
        {
          q: 'Na een dienst reken je de OEE van een machine uit, de score voor goede stuks op volle snelheid. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Trek de stilstand van de geplande tijd af: dat is de looptijd', 'Bepaal hoeveel stuks er in die looptijd konden', 'Deel de gemaakte stuks door dat aantal: dat is de performance', 'Vermenigvuldig die performance met beschikbaarheid en kwaliteit'],
          why: 'Performance vergelijkt wat er gemaakt is met wat er in de looptijd kon. Daarom heb je eerst de looptijd nodig en dan het mogelijke aantal. Beschikbaarheid is looptijd gedeeld door geplande tijd, kwaliteit is goede stuks gedeeld door gemaakte stuks.',
        },
      ],
      situation: {
        scene: 'Je zit in de dagstart (het korte overleg aan het begin van de dienst) bij een voedingsmiddelenfabriek. De OEE van lijn 3 is deze week gezakt van 68% naar 61%. De ploegleider zegt: “De machine is gewoon oud.”',
        ask: 'Hoe breng je het gesprek van mening naar oorzaak?',
        model: 'Welke van de drie is gezakt: beschikbaarheid, performance of kwaliteit? Als het performance is, kijken we naar microstops en snelheid; als het beschikbaarheid is, welke storingen of omstellingen. Kunnen we de stilstandregistratie (de lijst met stops en hun oorzaak) van deze week naast die van vorige week leggen, per oorzaak?',
        rubric: [
          'Splitst OEE in beschikbaarheid, performance en kwaliteit',
          'Vraagt om verliesdata per oorzaak, deze week tegenover vorige week',
          'Neemt geen vage oorzaak aan zonder data',
        ],
      },
      sayIt: 'Leg een nieuwe teamleider in 60 seconden uit wat OEE is en waarom 100% niet het doel is.',
      terms: [
        { term: 'OEE', def: 'Overall equipment effectiveness: beschikbaarheid × performance × kwaliteit.' },
        { term: 'Beschikbaarheid', def: 'Looptijd gedeeld door geplande productietijd; verlies door storingen en omstellen.' },
        { term: 'Performance', def: 'In OEE: ideale cyclustijd × gemaakte stuks, gedeeld door looptijd; verlies door microstops en langzaam draaien.' },
        { term: 'Ideale cyclustijd', def: 'De snelste bewezen tijd per stuk; de meetlat voor performance.' },
        { term: 'Microstops', def: 'Korte vastlopers en stops, meestal onder 5 minuten en zelden geregistreerd.' },
        { term: 'Zes grote verliezen', def: 'Storingen, omstellen, microstops, verlaagde snelheid, opstartafkeur, productieafkeur.' },
      ],
    },
    {
      id: 'eng.flow.downtime',
      gist: 'Registreer elke stop met een korte, vaste lijst oorzaakcodes, en pak met een pareto de paar oorzaken aan die de meeste tijd kosten.',
      title: 'Stilstand registreren en de pareto',
      pre: [
        {
          q: 'Een lijn heeft deze week 60 korte vastlopers van 1 minuut en 1 storing van 40 minuten. Wat kost de meeste tijd?',
          options: ['De storing van 40 minuten', 'De vastlopers samen', 'Ze kosten evenveel', 'Dat kun je niet zeggen zonder de OEE'],
          answer: 'De vastlopers samen',
          why: '60 × 1 minuut = 60 minuten, meer dan de ene storing van 40. Daarom sorteer je op minuten, niet op het gevoel.',
        },
      ],
      parts: [
        {
          id: 'log',
          title: 'Stilstand registreren',
          teach: [
            'OEE zegt hoeveel tijd je verliest, niet waarom. Daarvoor heb je stilstandregistratie (downtime log): bij elke stop de begintijd, de duur, de machine en een oorzaakcode.\n\nDat gebeurt op een formulier, een tablet bij de lijn, of automatisch: de besturing van de machine (de PLC, een kleine industriële computer) meldt de stop, en de operator kiest alleen nog de oorzaak.',
          ],
          why: [
            'Zonder oorzaak per stop weet je wel hoeveel tijd er weg is, maar niet waar je moet beginnen. Door de besturing de tijd te laten vastleggen, hoeft de operator alleen de oorzaak te kiezen.',
          ],
          simpler: [
            'Denk aan het logboek van de kapitein. Bij elke stop in de haven schrijft de kapitein op hoe laat het was, hoe lang het duurde en waarom. Pas met die lijst zie je welke stops het vaakst terugkomen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'codes',
          title: 'Oorzaakcodes',
          teach: [
            'Een oorzaakcode (reason code) is een vaste keuze uit een korte lijst, zoals “storing etiketteerder”, “wachten op materiaal” of “omstellen”. Een gangbare richtlijn is zo’n 10 tot 20 codes per machine, in de woorden van de operators, gegroepeerd naar de zes grote verliezen.\n\nTe veel codes en iedereen kiest “overig”. Vuistregel: staat meer dan zo’n 10% van de stilstand op overig, dan deugt de codelijst niet.',
          ],
          why: [
            'Bij een lange lijst kost zoeken meer tijd dan de stop duurt, dus kiezen mensen de snelste knop. Een korte lijst in eigen woorden laat een stop zich in seconden vastleggen.',
          ],
          simpler: [
            'Denk aan de postvakjes op kantoor. Zijn het er te veel, dan gooit iedereen de brieven bij diversen. Zijn het er weinig en duidelijk benoemd, dan weet iedereen waar de brief hoort.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pareto',
          title: 'De pareto op minuten',
          teach: [
            'Een pareto-diagram (Pareto chart) zet de oorzaken op volgorde van verloren minuten, de grootste links, met een lijn die het opgetelde percentage toont. Meestal kost een handvol oorzaken het grootste deel van de tijd; de bekende 80/20-regel is een vuistregel, geen wet.\n\nSorteer op minuten, niet op aantal. Zestig vastlopers van een minuut wegen zwaarder dan één storing van veertig minuten.',
          ],
          why: [
            'Wat output kost is verloren tijd, niet het aantal keren. Daarom bepaalt de som van de minuten per oorzaak wat je eerst aanpakt.',
          ],
          simpler: [
            'Denk aan het dak met meerdere lekken. Je dicht eerst het lek dat het meeste water doorlaat, niet het lek dat het vaakst drupt. Een lek dat bij elke bui naar binnen gutst, kan veel meer doorlaten dan een druppel die vaak valt.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'micro',
          title: 'Microstops vinden',
          teach: [
            'Microstops (korte vastlopers van minder dan een paar minuten) schrijft bijna niemand op. Je vindt ze toch: reken uit hoeveel stuks de looptijd had moeten opleveren op ideale snelheid, en vergelijk dat met de teller.\n\nVoorbeeld: 400 minuten looptijd met een ideale cyclustijd van 20 seconden is 1.200 stuks. De teller zegt 1.020: de 180 ontbrekende stuks zijn 60 minuten aan microstops en langzaam draaien.',
          ],
          why: [
            'Een korte stop is te kort om te noteren, maar het laat wel minder stuks achter. Het verschil tussen verwachte en getelde stuks is dus een meting van wat niemand opschreef.',
          ],
          simpler: [
            'Denk aan het stroomverbruik thuis. Je ziet niet welk apparaat stroom lekt, maar de meter laat zien dat er meer verbruikt wordt dan je verwachtte. Dat verschil is je spoor.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rhythm',
          title: 'Het ritme in de week',
          teach: [
            'Het ritme maakt het verschil. Een uurbord (hourly board) naast de lijn toont per uur het plan, het werkelijke aantal en een korte reden als het achterloopt. In de dagstart (het korte overleg aan het begin van de dienst) bespreek je de grootste oorzaken van gisteren, met een eigenaar per actie.\n\nScherpe vraag: “Welke drie oorzaken kostten vorige week de meeste minuten, en wie werkt eraan?”',
          ],
          why: [
            'Een achterstand die per uur zichtbaar is, kun je dezelfde dienst nog bijsturen. Een eigenaar per actie zorgt dat een oorzaak ook echt wordt aangepakt.',
          ],
          simpler: [
            'Denk aan het scorebord in de sporthal. Je ziet de stand tijdens het spel en kunt dus nog bijsturen. De uitslag achteraf in de krant helpt daar niet meer bij.',
          ],
          example: {
            kind: 'worked',
            text: 'Een week stilstand op een afvullijn: omstellen 400 minuten (12 keer), storing etiketteerder 310 minuten (14 keer), wachten op materiaal 220 minuten (9 keer), vastlopers 180 minuten (zo’n 270 stops van 40 seconden, berekend uit de teller), overig 90 minuten. Totaal 1.200 minuten.\n\nPareto: omstellen 33%, etiketteerder 26%, materiaal 18%, vastlopers 15%, overig 7,5%. De top twee is samen 59%, de top drie 77,5%.\n\nOverig zit onder de 10%: de codes zijn bruikbaar. Twee acties hebben de grootste hefboom: een SMED-ronde op het omstellen, en de storingen aan de etiketteerder.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die vastlopers registreert niemand, maar de teller liegt niet: we missen elke dienst een uur aan stuks.”',
      recall: [
        {
          q: 'Een machine stond deze week stil: 6 keer 50 minuten door ombouwen, 20 keer 12 minuten door storingen en 4 keer 30 minuten door wachten op materiaal. Wat kostte de meeste productie?',
          options: ['De storingen, want de machine viel het vaakst stil', 'Het ombouwen, want dat was samen de langste tijd', 'Het wachten, want dan staan de operators ook stil', 'De storingen, want die komen het meest onverwacht'],
          answer: 'Het ombouwen, want dat was samen de langste tijd',
          why: 'In een verloren minuut maak je niets, hoe vaak het ook gebeurt. Ombouwen kostte 300 minuten, de storingen 240 en het wachten 120. In een pareto-diagram, met staven van groot naar klein, staat ombouwen dus links. Dat storingen onverwacht komen, is vervelend, maar kost niet meer minuten.',
        },
        {
          q: 'Een pareto-diagram zet oorzaken op volgorde van groot naar klein. Je wilt zien welke oorzaak van stilstand de meeste productie kost. Waarop sorteer je?',
          hint: 'Een stop van een uur en een stop van twee minuten tellen niet even zwaar. Wat wil je dus zien?',
          options: ['Op het aantal stops per oorzaak', 'Op de datum van de eerste melding', 'Op de machine met de meeste operators', 'Op de verloren minuten per oorzaak'],
          answer: 'Op de verloren minuten per oorzaak',
          why: 'Verloren tijd is wat output kost. Veel korte stops kunnen meer tijd kosten dan één lange.',
        },
        {
          q: 'Een machine liep 300 minuten bij een ideale cyclustijd van 30 seconden per stuk en de teller zegt 500 stuks. Op ideale snelheid hadden die stuks minder dan 300 minuten nodig. Waar is het verschil gebleven?',
          options: ['In geplande pauzes, die al uit de looptijd van 300 minuten zijn gehaald', 'In omstellingen en storingen, die de besturing van de machine als stop vastlegt', 'In microstops en langzaam lopen die nooit op de stilstandlijst zijn gezet', 'In wachten op materiaal, dat de operators op de stilstandlijst boeken'],
          answer: 'In microstops en langzaam lopen die nooit op de stilstandlijst zijn gezet',
          why: 'Looptijd min de tijd die de stuks op ideale snelheid nodig hadden (500 × 30 s = 250 minuten) is het snelheidsverlies: 50 minuten korte stops en langzaam lopen. Die zijn te kort om als stilstand te worden vastgelegd, dus ze blijven verborgen.',
        },
        {
          q: 'In de stilstandregistratie is “overig” de grootste post, met 30% van de minuten. Wat doe je eerst?',
          options: ['De codelijst met de operators herzien en inkorten', 'Overig uit de pareto weglaten', 'De operators vragen minder vaak “overig” te kiezen', 'Een duurder registratiesysteem kopen dat zelf de oorzaak raadt'],
          answer: 'De codelijst met de operators herzien en inkorten',
          why: 'Als 30% op overig staat, passen de codes niet bij wat er echt gebeurt. Weglaten verstopt juist de grootste post. Vraag je alleen om minder “overig”, dan verhuizen de minuten naar een verkeerde code.',
        },
        {
          q: 'Een machine staat af en toe stil. Je wilt later kunnen zien welke oorzaak de meeste tijd kost. Wat leg je bij elke stop minimaal vast?',
          options: ['De oorzaak in vrije tekst; de rest volgt uit de planning', 'De begintijd, de duur, de machine en een oorzaakcode', 'De naam van de operator en de oorzaak in vrije tekst', 'De totale duur van de dienst en de OEE'],
          answer: 'De begintijd, de duur, de machine en een oorzaakcode',
          why: 'Met een vaste code en de duur kun je per oorzaak de minuten optellen. In vrije tekst schrijft iedereen iets anders, en dan valt er niets op te tellen. De naam van de operator zegt niets over de oorzaak.',
        },
        {
          q: 'Een ploeg vult ieder uur een bord in. Van negen tot tien staat er: plan 100, gemaakt 60. De teamleider wil vandaag nog kunnen ingrijpen. Wat mist hij het meest op dat bord?',
          hint: 'Je loopt langs het bord en hebt tien seconden. Wat moet je zien om vandaag nog iets te kunnen doen?',
          options: ['De score van de lijn over deze maand', 'Waardoor er dat uur 40 te weinig zijn', 'Wie er dat uur aan de lijn stonden', 'Hoeveel er gisteren in dat uur is gemaakt'],
          answer: 'Waardoor er dat uur 40 te weinig zijn',
          why: 'Staat er “band klemt”, dan kun je dat om tien uur nog herstellen. Een maandcijfer komt te laat, en gisteren vertelt niet wat er nu misgaat. Namen maken mensen bang, en dan klopt het bord al snel niet meer. Zo’n bord heet een uurbord.',
        },
      ],
      practice: [
        {
          q: 'Je hebt een lijst met alle stops van een machine. Je wilt er een grafiek van maken die laat zien welke oorzaak de meeste tijd kost. In welke volgorde werk je?',
          kind: 'order',
          items: ['Tel per oorzaak de verloren minuten op', 'Sorteer die totalen, van veel naar weinig minuten', 'Teken in die volgorde de staven, de grootste links', 'Teken boven de staven een lijn die ze bij elkaar optelt'],
          why: 'Zonder totalen valt er niets te sorteren, en zonder volgorde weet je niet waar elke staaf komt. De lijn telt de staven van links naar rechts op. Zo zie je dat een paar oorzaken de meeste tijd kosten. Dit is een pareto-diagram.',
        },
        {
          q: 'Je gaat met een team bijhouden waarom een machine stilstaat. Wat betekent elk van deze woorden?',
          kind: 'match',
          pairs: [
            ['Oorzaakcode', 'Vaste keuze uit een korte lijst voor een stop'],
            ['Pareto-diagram', 'Oorzaken op volgorde van verloren minuten'],
            ['Microstop', 'Korte vastloper die niemand opschrijft'],
            ['Uurbord', 'Plan, werkelijk aantal en reden per uur'],
          ],
          why: 'Met vaste oorzaken kun je optellen: bij vrije tekst schrijft iedereen iets anders. De grafiek laat dan zien wat de meeste minuten kost. Korte vastlopers staan niet op de lijst, dus die zie je pas aan het bord, als er minder stuks zijn dan gepland.',
        },
      ],
      situation: {
        scene: 'Je krijgt bij een zuivelfabriek een Excel met drie maanden stilstand van de afvullijn. Er zijn 60 oorzaakcodes, en “overig” is met 30% de grootste. De teamleider zegt: “Zie je wel, het is overal een beetje.”',
        ask: 'Hoe maak je van deze data iets waar het team mee aan de slag kan?',
        model: 'Met 30% op overig weten we eigenlijk niet waar de tijd heen gaat. Zullen we met twee operators de codes terugbrengen naar een stuk of vijftien, in hun eigen woorden? Dan registreren we twee weken opnieuw, maken een pareto op minuten, en pakken we de bovenste twee aan. Intussen kan ik uit de teller halen hoeveel tijd er in microstops zit.',
        rubric: [
          'Ziet dat 30% op overig betekent dat de codes niet deugen',
          'Stelt een korte codelijst voor, samen met de operators',
          'Maakt een pareto op minuten en kiest de grootste oorzaken',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit hoe je met stilstandregistratie en een pareto de grootste verliezen vindt.',
      terms: [
        { term: 'Stilstandregistratie', def: 'Een lijst van alle stops met tijd, duur, machine en oorzaak.' },
        { term: 'Oorzaakcode', def: 'Een vaste keuze uit een korte lijst om een stop een oorzaak te geven.' },
        { term: 'Pareto-diagram', def: 'Oorzaken op volgorde van verloren tijd, de grootste eerst, met het opgetelde percentage.' },
        { term: 'Microstop', def: 'Een korte vastloper van minder dan een paar minuten die niemand opschrijft; je vindt hem via de teller.' },
        { term: 'Uurbord', def: 'Een bord bij de lijn met per uur het plan, het werkelijke aantal en de reden van achterstand.' },
      ],
    },
    {
      id: 'eng.flow.teep',
      gist: 'OEE hangt af van wat je meetelt; leg één definitie vast, en gebruik TEEP om ook de tijd buiten de planning te zien.',
      title: 'OEE eerlijk definiëren, en TEEP',
      pre: [
        {
          q: 'Twee fabrieken hebben dezelfde machine. Ze meten met de OEE hoeveel goeds die maakt in de geplande tijd: fabriek A haalt 78%, fabriek B 62%. De directeur wil dat B van A leert. Wat zoek je eerst uit?',
          options: ['Wat ze allebei als geplande tijd tellen', 'Welke stops in fabriek B de meeste tijd kosten', 'Wat de operators in fabriek A anders doen', 'Of 78% voor fabriek B wel haalbaar is'],
          answer: 'Wat ze allebei als geplande tijd tellen',
          why: 'Misschien laat fabriek A het ombouwen buiten de geplande tijd en telt B het mee. Dan lijkt A beter, terwijl de machines even goed draaien. Vergelijk dus eerst de manier van tellen. Daarna heeft het zin om naar stops en operators te kijken.',
        },
      ],
      parts: [
        {
          id: 'choices',
          title: 'De keuzes in OEE',
          teach: [
            'OEE (beschikbaarheid × performance × kwaliteit) hangt af van keuzes. De grootste: wat telt in de geplande productietijd? Pauzes en “geen orders” laat bijna iedereen erbuiten. Omstellen en gepland onderhoud zetten sommige fabrieken erbinnen, andere erbuiten.\n\nGeen van beide is fout, zolang je één keuze maakt en daaraan vasthoudt. Leg een OEE-definitie (OEE definition) vast: wat binnen en buiten de geplande tijd valt, en welke ideale cyclustijd per product geldt.',
          ],
          why: [
            'Het percentage is een verhouding, en wat je in de noemer telt verandert de uitkomst. Alleen met dezelfde regels zijn twee getallen vergelijkbaar.',
          ],
          simpler: [
            'Denk aan mensen die hun maandelijkse uitgaven vergelijken. Telt de ene de huur mee en de andere niet, dan lijkt de ene veel zuiniger. Pas met dezelfde regels is de vergelijking eerlijk.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ideal',
          title: 'De ideale cyclustijd',
          teach: [
            'De ideale cyclustijd is de tweede keuze. Neem je de ontwerpsnelheid van de fabrikant, of de snelste tijd die je ooit hebt gehaald? Een te trage standaard maakt de performance mooier dan hij is.\n\nEen performance boven de 100% is het bewijs: de machine draait sneller dan zijn eigen “ideale” tijd. Dan zit de fout in de standaard, niet in de machine.',
          ],
          why: [
            'Performance is de werkelijke snelheid gedeeld door de ideale. Is de ideale te laag gekozen, dan komt de uitkomst te hoog uit, tot boven de 100%, wat niet kan.',
          ],
          simpler: [
            'Denk aan het bord met de maximumsnelheid. Staat daar onzin, bijvoorbeeld een veel te lage limiet, dan lijkt iedereen te hard te rijden. Dan klopt het bord niet, en niet de chauffeurs.',
          ],
          ask: ['r2'],
        },
        {
          id: 'teep',
          title: 'TEEP: de hele kalender',
          teach: [
            'TEEP (total effective equipment performance) kijkt naar alle tijd in de kalender: TEEP = OEE × kalenderbezetting. De kalenderbezetting (calendar utilisation) is geplande tijd gedeeld door alle tijd; een week heeft 168 uur.\n\nVoorbeeld van oee.com: 80 geplande uren van de 168 is 47,6%. Bij 65% OEE is de TEEP 31%. TEEP laat zien hoeveel capaciteit er nog zit in nachten en weekenden, vóór je een machine koopt.',
          ],
          why: [
            'OEE kijkt alleen naar de uren die je gepland hebt. TEEP zet daar de uren naast waarin de machine niet was ingepland, zodat je ziet wat er ongebruikt blijft.',
          ],
          simpler: [
            'Denk aan de winkel die in de avond en op zondag dicht is. Ook als de kassa tijdens openingstijd vol draait, blijft de rest van de week onbenut. Dat zie je pas als je naar de hele week kijkt.',
          ],
          model: { id: 'eng.flow.teep.teep', after: 0 },
          ask: ['r0', 'c0'],
        },
        {
          id: 'line',
          title: 'OEE van een lijn',
          teach: [
            'Bij een lijn met meerdere machines achter elkaar middel je de losse OEE’s niet. Je meet de lijn-OEE (line OEE): de goede output aan het eind van de lijn tegen de ideale cyclustijd van de bottleneck (de langzaamste machine).\n\nVergelijken tussen fabrieken mag alleen met dezelfde definitie. Anders wint de fabriek die het slimst definieert, niet die het best draait.',
          ],
          why: [
            'De lijn levert alleen wat aan het eind uitkomt, en het tempo daarvan wordt begrensd door de bottleneck. Een gemiddelde van losse machines zegt daar niets over.',
          ],
          simpler: [
            'Denk aan de bagageband op het vliegveld. Wat aan het eind van de band uitkomt telt, niet hoe druk elk station onderweg was. Zo meet je ook de lijn aan het eind.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'shuffle',
          title: 'Stil schuiven',
          teach: [
            'Experts discussiëren of omstellen binnen de geplande tijd hoort. Erbinnen is strenger: de OEE is lager, maar elke minuut SMED-winst (sneller omstellen) wordt zichtbaar. Erbuiten oogt beter, maar dan verstopt het omstellen zich.\n\nDe typische fout is stil schuiven: een maand omstellen erbuiten laten en de OEE “verbetert” met 8 punten. Scherpe vraag: “Staat omstellen binnen of buiten de geplande tijd, en sinds wanneer?”',
          ],
          why: [
            'Haal je tijd uit de noemer, dan stijgt de uitkomst zonder dat er een stuk bijkomt. Daardoor lijkt verbetering te bestaan, terwijl niets is veranderd aan het proces.',
          ],
          simpler: [
            'Denk aan het schoolrapport. Wie de zwakke vakken uit het gemiddelde haalt, ziet het cijfer stijgen zonder iets bij te leren. Het cijfer is hoger, de kennis niet.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verpakkingsmachine draait twee ploegen, vijf dagen per week: 75 geplande uren na pauzes. Een week heeft 168 uur. De OEE is 60%.\n\nKalenderbezetting = 75 / 168 = 45%.',
            ask: 'Wat is de TEEP, en hoeveel volledig productieve uren (goede stuks op ideale snelheid) haalt de machine per week?',
            reveal: 'TEEP = 0,60 × 0,45 = 27%. Volledig productief: 0,60 × 75 = 45 uur, en 45 / 168 is ook zo’n 27%.\n\nDus driekwart van de week maakt de machine geen goede stuks op volle snelheid. Er zit capaciteit in een derde ploeg (meer kalenderbezetting) en in een betere OEE. Pas als beide op zijn, is een tweede machine aan de orde.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die 78% is mooi, maar zij laten omstellen buiten de geplande tijd. Met onze definitie zitten ze op 64%.”',
      recall: [
        {
          q: 'Een machine draait overdag heel goed, maar staat ’s nachts en in het weekend stil. Haar gewone score, de OEE, kijkt naar de geplande uren en is hoog. Een tweede score, de TEEP, kijkt naar alle uren. Wat laat die extra zien?',
          hint: 'Een week heeft 168 uur. Welke daarvan komen in de ene meting wel voor en in de andere niet?',
          options: ['Hoeveel foute stuks ze overdag maakt', 'Hoeveel ze nog zou kunnen in de lege uren', 'Hoe snel ze draait vergeleken met haar topsnelheid', 'Hoe lang het ombouwen overdag duurt'],
          answer: 'Hoeveel ze nog zou kunnen in de lege uren',
          why: 'Foute stuks, snelheid en ombouwen zitten al in de gewone score. De tweede telt ook de 100 of meer uren per week waarin niemand werkt. Handig voordat je een nieuwe machine koopt: misschien is een extra ploeg genoeg.',
        },
        {
          q: 'De OEE zegt hoeveel goeds een machine maakt in de geplande tijd. Een fabriek telt het ombouwen voortaan niet meer als geplande tijd. De OEE springt van 62 naar 74 procent. Wat zeg je tegen de trotse manager?',
          options: ['“Mooi. Meet nog een maand door, dan weet je of het blijft.”', '“Terecht: tijdens het ombouwen kan de machine niets maken.”', '“Er komt geen stuk meer uit, en ombouwverlies zie je niet meer.”', '“Dat kan niet: de OEE hoort hierdoor juist te zakken.”'],
          answer: '“Er komt geen stuk meer uit, en ombouwverlies zie je niet meer.”',
          why: 'Er komt geen stuk meer uit. Je deelt door minder tijd, dus het cijfer wordt hoger. Bouwt iemand de machine sneller om, dan zie je dat ook niet meer terug. Een mooi cijfer verbergt zo juist waar winst zit.',
        },
        {
          q: 'Volgens het normblad kost één stuk minstens 12 seconden, dus in 300 minuten kunnen er 1.500 stuks uit. De teller staat op 1.650. Wat is de meest waarschijnlijke verklaring?',
          options: ['De ploeg was zo goed dat andere lijnen het moeten overnemen', 'De klant vraagt minder, dus de lijn mag sneller', 'De operators lieten de machine te snel draaien', 'De 12 seconden op het blad klopt niet, dus meet die opnieuw'],
          answer: 'De 12 seconden op het blad klopt niet, dus meet die opnieuw',
          why: 'Meer maken dan er kan, bestaat niet. Dan is het blad te ruim of verouderd. Alle scores die daarmee zijn berekend, zoals de OEE, vallen dan te mooi uit. Herstel dus eerst de norm, en trek daarna pas conclusies over de ploeg.',
        },
        {
          q: 'Vijf machines staan achter elkaar in één lijn. Je wilt één score voor de hele lijn: hoeveel goeds maakt ze van wat er had gekund? Waarmee reken je?',
          options: ['Met het gemiddelde van de vijf losse scores', 'Met wat er goed uitkomt en het tempo van de langzaamste', 'Met de score van de eerste machine, die de rest voedt', 'Met de laagste score van de vijf machines'],
          answer: 'Met wat er goed uitkomt en het tempo van de langzaamste',
          why: 'De klant krijgt alleen wat er aan het eind goed uitkomt. En meer dan de langzaamste machine aankan, kan er nooit uitkomen. Een gemiddelde telt ook machines mee die tijd over hebben, en zegt dus weinig over de lijn. Deze score heet de lijn-OEE.',
        },
        {
          q: 'Drie fabrieken willen de score van hun machines vergelijken: hoeveel goeds maken ze, vergeleken met wat er in de geplande tijd kon? Welke afspraken moeten ze eerst maken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wie de cijfers per fabriek doorgeeft', 'Welke uren als geplande tijd tellen', 'Hoeveel winst een machine moet maken', 'Of ombouwen en pauzes buiten die tijd vallen', 'Wat per product de snelst mogelijke tijd is'],
          answers: ['Welke uren als geplande tijd tellen', 'Of ombouwen en pauzes buiten die tijd vallen', 'Wat per product de snelst mogelijke tijd is'],
          why: 'De score deelt wat er goed is gemaakt door wat er kon. Wat er kon, hangt af van de tijd en de snelheid waarmee je rekent. Kiest iedereen die anders, dan vergelijk je appels met peren. De score heet OEE.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil weten hoe goed ze haar machines gebruikt. Vier collega’s stellen elk een andere vraag. Welke maat geeft het antwoord?',
          kind: 'match',
          pairs: [
            ['TEEP', '“Kunnen we ’s nachts bijmaken, of moet er een machine bij?”'],
            ['Kalenderbezetting', '“Welk deel van de week staat deze machine in het rooster?”'],
            ['Lijn-OEE', '“Hoeveel goeds komt er uit de hele rij machines samen?”'],
            ['Ideale cyclustijd', '“Hoe snel kan één stuk als alles meezit?”'],
          ],
          why: 'De TEEP kijkt naar alle uren, dus ook naar nachten en weekenden waarin nog ruimte zit. De kalenderbezetting zegt alleen wat er gepland is, niet hoe goed het draait. Bij een rij machines telt wat er aan het eind goed uitkomt. En de snelste tijd per stuk is de meetlat voor snelheid.',
        },
        {
          q: 'TEEP zegt wat een machine haalt van alle uren in de week, ook nachten en weekend. Je wilt hem weten voordat je een machine koopt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Zoek in het rooster hoeveel uur per week gepland is', 'Deel die uren door 168: dat is de kalenderbezetting', 'Vermenigvuldig die kalenderbezetting met de OEE: dat is de TEEP', 'Zie aan de TEEP of extra uren een nieuwe machine besparen'],
          why: 'Een week heeft 168 uur. De kalenderbezetting is het deel daarvan dat gepland is, en de OEE zegt wat de machine in die tijd haalt. Samen geven ze de TEEP. Is die laag, dan zit er nog capaciteit in nachten en weekenden.',
        },
      ],
      situation: {
        scene: 'Je doet een benchmark voor de directeur operations van een concern met twee fabrieken. Nederland meldt 78% OEE op de verpakkingslijnen, Polen 62%. De directeur wil het Poolse team een week naar Nederland sturen om te leren.',
        ask: 'Wat vraag je voordat de reis geboekt wordt?',
        model: 'Goed idee om van elkaar te leren, maar eerst wil ik zeker weten dat we hetzelfde meten. Staat omstellen bij allebei binnen de geplande tijd? Welke ideale cyclustijd gebruiken ze per product, de ontwerpsnelheid of iets langzamers? En meten ze aan het eind van de lijn of per machine? Als ik beide met één definitie doorreken, weten we of het verschil echt is.',
        rubric: [
          'Vraagt naar wat binnen en buiten de geplande tijd valt',
          'Vraagt welke ideale cyclustijd beide fabrieken gebruiken',
          'Stelt voor beide met één definitie opnieuw te berekenen',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit waarom twee OEE-getallen niet vergelijkbaar zijn zonder dezelfde definitie, en wat TEEP toevoegt.',
      terms: [
        { term: 'OEE-definitie', def: 'De vastgelegde regels: wat binnen en buiten de geplande tijd valt, en welke ideale cyclustijd geldt.' },
        { term: 'TEEP', def: 'Total effective equipment performance: OEE × kalenderbezetting, gemeten tegen alle tijd.' },
        { term: 'Kalenderbezetting', def: 'Geplande productietijd gedeeld door alle tijd; een week heeft 168 uur.' },
        { term: 'Lijn-OEE', def: 'De OEE van een hele lijn: goede output aan het eind tegen de ideale cyclustijd van de bottleneck.' },
      ],
    },
    {
      id: 'eng.flow.oeecase',
      gist: 'Eén OEE-punt is geplande tijd maal ideale snelheid maal één procent; op de bottleneck is dat verborgen capaciteit die je in euro\'s uitdrukt.',
      title: 'Van OEE-punten naar capaciteit en geld',
      pre: [
        {
          q: 'Een machine staat 100 uur per week gepland en kan op volle snelheid 30 stuks per uur maken. Een deel daarvan gaat verloren. Hoeveel goede stuks per week win je als je 1% van dat maximum terughaalt?',
          options: ['3 stuks per week', '300 stuks per week', '100 stuks per week', '30 stuks per week'],
          answer: '30 stuks per week',
          why: '100 uur maal 30 stuks is hoogstens 3.000 stuks per week. Eén procent daarvan is 30. Zo reken je een score om naar iets wat je kunt verkopen. Zo’n stap van één procent heet een OEE-punt.',
        },
      ],
      parts: [
        {
          id: 'point',
          title: 'Wat is een OEE-punt waard?',
          teach: [
            'Eén OEE-punt (OEE point) is één procentpunt OEE. Wat het oplevert: geplande tijd × ideale snelheid × 1%.\n\nVoorbeeld: een machine met 75 geplande uren per week en een ideale snelheid van 60 stuks per uur kan in theorie 4.500 stuks maken. Eén OEE-punt is dan 45 goede stuks per week. Als de machine de bottleneck is en elk stuk €20 throughput (prijs min materiaal) oplevert, is dat €900 per week.',
          ],
          why: [
            'Een procent van het theoretische maximum is wat je krijgt als de OEE een punt stijgt. Hoe groter de geplande tijd en de snelheid, hoe meer een punt waard is.',
          ],
          simpler: [
            'Denk aan de spaarrente. Elk procentpunt extra rente is op een groot saldo veel geld en op een klein saldo weinig. Het saldo bepaalt dus wat dat punt waard is.',
          ],
          ask: ['r4'],
        },
        {
          id: 'invest',
          title: 'OEE tegenover investering',
          teach: [
            'Zet het naast een investering. Van 60% naar 70% OEE is 70 / 60 = 1,17: bijna 17% meer output, ongeveer een zesde machine erbij.\n\nDat is verborgen capaciteit (hidden capacity): output die je al betaalt maar niet krijgt. Een nieuwe machine kost vaak een flink bedrag, plus ruimte en mensen. OEE-punten zijn niet gratis, maar de eerste punten zijn meestal goedkoper dan staal.',
          ],
          why: [
            'De uren, het personeel en de energie betaal je toch, ook als de machine niet goed draait. Een hogere OEE haalt meer output uit wat al betaald is.',
          ],
          simpler: [
            'Denk aan het isoleren van het huis voordat je zonnepanelen koopt. Je wint de energie terug die je al betaalt en door de kieren verliest. Pas daarna loont nieuwe opwek.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'money',
          title: 'Waar zit het geld?',
          teach: [
            'Let op waar het geld zit. Alleen op de bottleneck, met verkochte orders, worden OEE-punten extra omzet. Op een machine met reserve levert een hogere OEE minder benodigde uren op: minder overwerk, of een ploeg minder.\n\nDat is ook geld, maar in kosten, niet in omzet. Wie die twee verwart, belooft de directie omzet die nooit komt.',
          ],
          why: [
            'Extra omzet vraagt dat de fabriek meer verkoopt, en dat kan alleen als de bottleneck meer maakt. Elders levert een snellere machine alleen eerder stilstand op.',
          ],
          simpler: [
            'Denk aan tandartspraktijken. Is de wachtkamer vol, dan levert sneller werken extra patiënten op. Is de wachtkamer leeg, dan levert het alleen eerder vrij op.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'where',
          title: 'Waar begin je, en het spel',
          teach: [
            'Waar begin je? Een verliesboom (loss tree) splitst de verloren tijd van de geplande tijd tot de oorzaken: eerst beschikbaarheid, performance en kwaliteit, dan per oorzaak uit de pareto. Pak de grootste tak: omstellen met SMED, storingen met onderhoud, microstops met kleine technische fixes.\n\nZet een doel tegen je eigen nulmeting (baseline): de gemeten OEE vóór je begint, met een vaste definitie. Het bekende “world class” getal van 85% is een richtpunt uit de TPM-literatuur, geen norm voor elke machine.',
            'Een OEE-doel voor mensen wordt snel een spel met definities: omstellen buiten de geplande tijd, een tragere ideale cyclustijd. Het getal stijgt, de output niet.\n\nDaarom kijken goede managers naar de goede stuks en de grootste verliestak, niet alleen naar het percentage. Scherpe vraag: “Wat levert één OEE-punt op deze machine op, in stuks en in euro’s, en is het de bottleneck?”',
          ],
          why: [
            'De grootste tak bevat de meeste verloren tijd, dus daar levert verbeteren het meeste op. Een eigen nulmeting met vaste definitie zorgt dat winst echt winst is.',
            'Wie op een percentage wordt afgerekend, kan het ook verhogen door de definitie te veranderen. Goede stuks laten zich minder makkelijk vervormen.',
          ],
          simpler: [
            'Denk aan het opruimen van de zolder. Je begint bij de grootste stapel, want daar win je de meeste ruimte, en je weet vooraf hoe vol alles stond.',
            'Denk aan de spelcomputer die punten geeft voor het aantal zetten. Spelers gaan zetten tellen in plaats van winnen. Het scorebord stijgt, het spel wordt er niet beter van.',
          ],
          example: {
            kind: 'faded',
            text: 'Een pers is de bottleneck: 120 geplande uren per week, ideale snelheid 50 stuks per uur. In theorie 6.000 stuks per week. De OEE is 55%, dus 3.300 goede stuks. Elk stuk brengt €12 throughput op en alles wordt verkocht.\n\nHet team mikt op 65% OEE, vooral door sneller omstellen en minder storingen.',
            ask: 'Hoeveel stuks per week extra is dat, met hoeveel procent stijgt de output, en wat levert het per week op?',
            reveal: '10 punten × 60 stuks per punt = 600 stuks per week extra; 600 / 3.300 = 18%. Throughput: 600 × €12 = €7.200 per week.\n\nZet dat naast een tweede pers. En check eerst of de afnemers die 600 stuks ook echt willen hebben.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Tien OEE-punten op de pers is een zesde machine. Die koop je niet voor de prijs van een SMED-workshop en een onderhoudsplan.”',
      recall: [
        {
          q: 'Door minder haperingen kan een machine al maanden 32 goede stuks per week meer maken. Een collega vermenigvuldigt dat met de verkoopprijs en noemt het extra omzet. Wat controleer je eerst?',
          options: ['Of de verkoopprijs dit jaar gelijk is gebleven', 'Of de fabriek op deze machine wachtte met orders', 'Of de haperingen misschien weer terugkomen', 'Of de kosten van de extra stuks er al af zijn'],
          answer: 'Of de fabriek op deze machine wachtte met orders',
          why: 'Alleen als deze machine de rest ophield en er orders wachtten, verkoop je de extra stuks. Anders maak je dezelfde orders in minder uren: dat bespaart kosten, maar is geen omzet. Materiaal trek je af om te weten wat de extra omzet echt oplevert. Dat is de stap erna.',
        },
        {
          q: 'Van alles wat een machine in haar geplande tijd zou kunnen maken, kwam eerst 50% er echt goed uit. Nu is dat 60%, in evenveel tijd. Hoeveel meer goede stuks zijn dat?',
          options: ['Ongeveer een vijfde meer', 'Ongeveer 10% meer', 'Ongeveer 60% meer', 'Evenveel goede stuks als eerst'],
          answer: 'Ongeveer een vijfde meer',
          why: 'Stel dat er 1.000 stuks kunnen. Eerst kreeg je er 500, nu 600. Dat zijn er 100 bij op 500: een vijfde, dus 20%. Het cijfer steeg 10 punten, maar het aantal stuks steeg harder. Dit cijfer heet de OEE.',
        },
        {
          q: 'Een machine heeft tijd over: ze kan ruim aan wat de klant vraagt. Door minder storingen maakt ze nu meer goede stuks per uur. De klant bestelt niet meer dan eerst. Wat levert de verbetering op?',
          options: ['Minder uren: dezelfde orders zijn eerder klaar', 'Meer omzet: er worden meer stuks verkocht', 'Niets: deze machine had al tijd genoeg', 'Een hogere prijs: de stuks zijn beter'],
          answer: 'Minder uren: dezelfde orders zijn eerder klaar',
          why: 'Meer maken heeft geen zin als niemand het koopt. Maar het werk is eerder klaar, en die uren kun je gebruiken voor onderhoud, een ander product of minder ploegen. Was deze machine de langzaamste en wachtten er klanten, dan had het meer omzet opgeleverd.',
        },
        {
          q: 'De OEE is een score voor hoeveel goeds een machine maakt in haar geplande tijd. In een fabriek verschillen de machines en producten sterk, en ook de oorzaken van tijdverlies. Welk doel voor volgend jaar is het beste?',
          options: ['De machines gaan samen naar 85%, want dat geldt als wereldklasse', 'De machines gaan ieder vijf punten omhoog, zodat het eerlijk is', 'De machines pakken ieder hun grootste verlies aan, vanaf hun eigen score', 'De machines gaan naar de score van de beste machine in de fabriek'],
          answer: 'De machines pakken ieder hun grootste verlies aan, vanaf hun eigen score',
          why: 'Een machine die vaak wordt omgebouwd, kan niet hetzelfde halen als een die weken hetzelfde maakt. Begin dus bij haar eigen score en haar grootste verlies. Vijf punten erbij lijkt eerlijk, maar is voor de ene makkelijk en voor de andere onhaalbaar. Eén score voor alle past alleen bij gelijke machines en producten.',
        },
        {
          q: 'Stel dat de OEE van een machine, haar score in procenten, één punt omhoog gaat. Wat bepaalt hoeveel extra goede stuks per week dat oplevert?',
          options: ['De kostprijs van de machine', 'Geplande tijd × ideale snelheid × 1%', 'Het aantal operators dat de stuks per week maakt', 'De OEE van de beste machine in de fabriek'],
          answer: 'Geplande tijd × ideale snelheid × 1%',
          why: 'Geplande tijd keer ideale snelheid is wat de machine hooguit kan maken. Eén OEE-punt is daar 1% van. Kan ze er in een week 10.000 maken, dan levert een punt dus 100 goede stuks extra op.',
        },
      ],
      practice: [
        {
          q: 'Een machine haalt 55% van wat ze in de geplande tijd zou kunnen: haar OEE. Je legt een directeur uit wat er te winnen valt. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['OEE-punt', 'Een stap van 55 naar 56%'],
            ['Verborgen capaciteit', 'Wat de machine nog meer kan zonder iets te kopen'],
            ['Verliesboom', 'Een schema dat verloren tijd splitst tot de oorzaken'],
            ['Nulmeting', 'De 55% van nu, om later mee te vergelijken'],
          ],
          why: 'Je begint met de score van nu, anders kun je later niet laten zien wat er is gewonnen. Het schema laat zien waar de tijd blijft. En met stappen van één punt reken je om naar stuks, zodat een directeur ziet wat het waard is.',
        },
        {
          q: 'Je weet waar een machine haar tijd verliest: aan ombouwen, aan storingen en aan korte haperingen. Nu kies je per verlies een aanpak die het verlies zelf kleiner maakt. Welke combinaties kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Ombouwen: meer voorbereiden terwijl de machine draait', 'Storingen: ze niet meer meetellen in het cijfer', 'Storingen: beter en op tijd onderhoud', 'Ombouwen: een tweede machine kopen', 'Korte haperingen: kleine technische aanpassingen'],
          answers: ['Ombouwen: meer voorbereiden terwijl de machine draait', 'Storingen: beter en op tijd onderhoud', 'Korte haperingen: kleine technische aanpassingen'],
          why: 'Een ander cijfer op papier haalt geen storing weg. Een tweede machine kost veel geld, terwijl de eerste nog tijd verspilt. De andere drie pakken de oorzaak aan. Voorbereiden tijdens het draaien hoort bij SMED, een aanpak voor sneller ombouwen.',
        },
      ],
      situation: {
        scene: 'De plantdirecteur van een kunststofverwerker wil een tweede spuitgietmachine kopen van €350.000. De huidige machine is de bottleneck en draait op 58% OEE. Hij vraagt jou, als junior consultant, om de businesscase te checken.',
        ask: 'Wat zet je naast die investering?',
        model: 'Mag ik eerst uitrekenen wat de OEE-punten op deze machine waard zijn? Elk punt is geplande tijd keer ideale snelheid keer 1%, en omdat hij de bottleneck is, wordt dat omzet. Van 58% naar 68% is zo’n 17% meer output. Als de verliesboom laat zien dat omstellen en storingen de grootste takken zijn, zijn een SMED-ronde en een onderhoudsplan misschien goedkoper. En dan weten we beter of die tweede machine nodig is.',
        rubric: [
          'Rekent uit wat een OEE-punt oplevert in stuks en geld',
          'Vergelijkt de OEE-winst met de capaciteit van een extra machine',
          'Gebruikt de verliesboom om te kiezen waar je begint',
        ],
      },
      sayIt: 'Leg een plantdirecteur in 60 seconden uit hoe je OEE-punten vertaalt naar capaciteit en geld, en wanneer een nieuwe machine toch nodig is.',
      terms: [
        { term: 'OEE-punt', def: 'Eén procentpunt OEE; waard: geplande tijd × ideale snelheid × 1%.' },
        { term: 'Verborgen capaciteit', def: 'Output die je al betaalt in uren en machines, maar verliest aan stops, traagheid en afkeur.' },
        { term: 'Verliesboom', def: 'Een boom die de verloren tijd splitst van beschikbaarheid, performance en kwaliteit tot de oorzaken.' },
        { term: 'Nulmeting', def: 'De gemeten waarde vóór je begint te verbeteren, met een vaste definitie.' },
      ],
    },
    {
      id: 'eng.flow.changeover',
      gist: 'Omsteltijd loopt van het laatste goede stuk A tot het eerste goede stuk B; SMED maakt zoveel mogelijk werk extern, terwijl de machine draait.',
      title: 'Omstellen en SMED',
      pre: [
        {
          q: 'Een omstelling (een machine ombouwen van het ene product naar het volgende) duurt 60 minuten. Hoeveel kun je daar meestal vanaf halen door alleen voor te bereiden terwijl de machine nog draait, zonder investering?',
          options: ['Vaak 30 tot 50%', 'Zo’n 70 tot 80%', 'Zo’n 5%', 'Bijna de hele omsteltijd'],
          answer: 'Vaak 30 tot 50%',
          why: 'Gereedschap, matrijzen en papieren halen tijdens de stop is heel gewoon, en makkelijk naar vóór de stop te halen.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat telt als omstellen',
          teach: [
            'Een omstelling (changeover, ook setup) is een machine ombouwen van product A naar product B: ander gereedschap, andere instellingen, ander materiaal. De omsteltijd loopt van het laatste goede product A tot het eerste goede product B op volle snelheid.\n\nDus de proefruns en het afstellen aan het eind tellen mee, en daar zit veel verborgen tijd. Op een pers of spuitgietmachine ben je al snel een uur of meer kwijt.',
          ],
          why: [
            'De machine maakt pas weer geld als er goede stuks op volle snelheid uitkomen. Alles daarvoor, ook proefstukken en bijstellen, is nog omstellen.',
          ],
          simpler: [
            'Denk aan de pitstop in de autorace. De tijd loopt van het moment dat de wagen stopt tot de wagen weer op volle snelheid rijdt. Alleen de banden wisselen meten zou veel te mooi zijn.',
          ],
          ask: ['r2'],
        },
        {
          id: 'internal',
          title: 'Intern en extern werk',
          teach: [
            'Intern werk kan alleen als de machine stilstaat: de matrijs wisselen (het gereedschap waarin de vorm van het product zit; in de kunststof zegt men ook wel mal). Extern werk kan terwijl de machine nog draait: de volgende matrijs halen, voorverwarmen, gereedschap en papieren klaarleggen.\n\nIn de meeste fabrieken is een groot deel van de stop extern werk op het verkeerde moment: mensen die rondlopen op zoek naar een kraan, een klem of de instelkaart (het blad met de juiste machine-instellingen per product).',
          ],
          why: [
            'Extern werk heeft de stilstaande machine niet nodig, dus het kan vooraf. Elke minuut ervan die toch in de stop valt, verlengt de stilstand zonder reden.',
          ],
          simpler: [
            'Denk aan het diner met gasten. De tafel dekken kan al terwijl de gasten nog onderweg zijn. Het eten opscheppen kan pas als ze er zijn. Wie alles pas doet bij de deur, laat iedereen wachten.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'smed',
          title: 'SMED in stappen',
          teach: [
            'SMED (single-minute exchange of die) mikt op omstellingen onder de 10 minuten: een aantal minuten van één cijfer. Shigeo Shingo werkte de aanpak vanaf de jaren vijftig uit, in fabrieken als die van Mazda en Toyota.\n\nDe stappen: film een omstelling en schrijf elke stap op; markeer intern of extern; haal extern werk uit de stop; maak intern werk extern (matrijzen voorverwarmen, gereedschap naast de machine voorinstellen); stroomlijn daarna wat overblijft, bijvoorbeeld snelspanners in plaats van bouten.',
          ],
          why: [
            'Elke stap haalt een ander soort tijd uit de stilstand. Eerst zichtbaar maken wat er gebeurt, dan werk verplaatsen naar vóór de stop, en pas daarna het overblijvende werk sneller maken.',
          ],
          simpler: [
            'Denk aan de verbouwing van de winkel in de nacht. Alles wat vooraf kan, doe je overdag, zodat de winkel zo kort mogelijk dicht is. Pas daarna ga je het werk in de nacht zelf versnellen.',
          ],
          model: { id: 'eng.flow.changeover.smed', after: 0 },
          ask: ['r1', 'c0'],
        },
        {
          id: 'adjust',
          title: 'Afstellen: de grootste vreter',
          teach: [
            'Afstellen is de grootste tijdvreter: proberen en bijstellen is vaak de helft van een omstelling.\n\nDe technische oplossing: vaste aanslagen (waar het gereedschap tegenaan schuift), paspennen, standaard matrijshoogtes en instelkaarten, zodat de instelling in één keer goed is. Moeten afstellen betekent dat de instelling niet vastligt. Scherpe vraag op de vloer: “Hoeveel proefstuks heb je nodig voor het eerste goede, en waarom?”',
          ],
          why: [
            'Als de goede instelling niet vastligt, moet je ernaar zoeken met proefstukken. Een vaste aanslag of paspen legt de instelling vast, zodat zoeken niet meer nodig is.',
          ],
          simpler: [
            'Denk aan het afstellen van de radiozender. Draaien, luisteren, terugdraaien kost tijd. Met de knop die op de zender klikt, zit je er direct op.',
          ],
          ask: ['r4'],
        },
        {
          id: 'batch',
          title: 'Omsteltijd en seriegrootte',
          teach: [
            'Dan de afweging met seriegrootte (batch size): hoeveel stuks je maakt tussen twee omstellingen. De gemiddelde voorraad is ongeveer een halve serie. Bij lange omsteltijden draaien planners grote series om minder tijd te verliezen, en dan groeien voorraad en doorlooptijd.\n\nHalveer de omsteltijd en je kunt de serie halveren bij hetzelfde tijdverlies: de helft minder voorraad. Of houd de serie gelijk en win capaciteit, maar dat loont alleen op de bottleneck (de langzaamste stap).',
          ],
          why: [
            'Omstellen kost tijd per serie, dus bij lange omsteltijd maak je liever veel stuks per keer. Wordt omstellen korter, dan kun je vaker wisselen en blijft er minder voorraad liggen.',
          ],
          simpler: [
            'Denk aan de boodschappen. Ligt de winkel dichtbij, dan haal je weinig per bezoek. Ligt de winkel ver weg, dan koop je veel tegelijk in. Hoe korter de reis, hoe kleiner de voorraad thuis.',
          ],
          example: {
            kind: 'worked',
            text: 'Spuitgieten (gesmolten kunststof in een matrijs persen), matrijswissel 90 minuten. De video laat zien: 25 minuten matrijs, kraan en gereedschap halen; 15 minuten koelwater aansluiten; 20 minuten matrijs opwarmen; 30 minuten proefschoten (teststukken tot ze goed zijn).\n\nAlles vooraf klaarzetten scheelt 25 minuten. Voorverwarmen op een apart opwarmstation scheelt 20. Snelkoppelingen (slangen die je erop klikt) brengen het water van 15 naar 5 minuten.\n\nNieuwe omsteltijd: 5 + 30 = 35 minuten. Bij 4 omstellingen per dag levert dat 4 × 55 = 220 minuten per dag op.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “De helft van onze omsteltijd staan we te wachten op de heftruck met de volgende matrijs. Dat is extern werk dat we intern doen.”',
      recall: [
        {
          q: 'Je bouwt een pers om van het ene product naar het andere. SMED, een aanpak om dat sneller te doen, splitst het werk in intern en extern werk. Welke van deze klussen is extern?',
          options: ['De oude matrijs losschroeven', 'De volgende matrijs voorverwarmen op een apart station', 'Proefschieten tot de eerste producten weer helemaal goed zijn', 'De opspanplaten wisselen'],
          answer: 'De volgende matrijs voorverwarmen op een apart station',
          why: 'Extern werk kan gebeuren terwijl de machine nog het vorige product maakt, zoals voorverwarmen op een apart station. Losschroeven, opspanplaten wisselen en proefschieten kunnen alleen op een pers die uit productie is: dat is intern werk.',
        },
        {
          q: 'Een team wil een machine sneller ombouwen. Het heeft een ombouw van 50 minuten gefilmd en elke handeling op een lijst gezet. Wat is de beste volgende stap?',
          options: ['Bouten vervangen door snelle klemmen', 'De mensen vragen om sneller te werken', 'Bij elke handeling nagaan of de machine ervoor stil moet staan', 'Het ombouwen voortaan door de volgende ploeg laten doen'],
          answer: 'Bij elke handeling nagaan of de machine ervoor stil moet staan',
          hint: 'Welke stap kost niets en laat zien waar de winst zit?',
          why: 'Wat kan terwijl de machine draait, haal je uit de stilstand: gratis winst. Daarvoor moet je eerst weten welke handelingen dat zijn. Snelle klemmen zijn ook goed, maar kosten geld en komen later. Moet de machine stil, dan heet het intern werk, anders extern.',
        },
        {
          q: 'Een machine maakt product A en wordt omgebouwd voor product B. Welke tijd telt als omsteltijd?',
          hint: 'Stel dat je alleen de tijd van het gereedschap wisselen telt. Welke verloren tijd zou je dan missen?',
          options: ['De tijd die het wisselen van het gereedschap zelf kost', 'Van de laatste goede A tot de eerste goede B op volle snelheid', 'De tijd tot de machine weer draait, ook zonder goede stuks', 'De tijd waarin de operator gereedschap in zijn handen heeft'],
          answer: 'Van de laatste goede A tot de eerste goede B op volle snelheid',
          why: 'Proefruns en afstellen aan het eind horen erbij, want pas daarna maakt de machine weer goede stuks op volle snelheid.',
        },
        {
          q: 'Een machine wordt om de beurt omgebouwd voor twee producten. Dat ombouwen duurt nu half zo lang. Waardoor kan de voorraad in het magazijn dan omlaag?',
          options: ['Je hebt minder operators nodig voor het ombouwen', 'De machine draait sneller als ze aan het werk is', 'Er zijn minder foute stuks per serie', 'Je kunt vaker wisselen en telkens minder maken'],
          answer: 'Je kunt vaker wisselen en telkens minder maken',
          why: 'Van het product dat niet aan de beurt is, moet er genoeg liggen tot de volgende keer. Wissel je vaker, dan is dat eerder en hoeft er minder te liggen. Dat kost niet meer tijd, want elke wissel is korter geworden.',
        },
        {
          q: 'Een ploeg stelt een machine om naar een ander product. De juiste instellingen staan nergens opgeschreven. Waar gaat dan meestal de meeste tijd in zitten?',
          options: ['Het halen van het gereedschap uit de kast', 'Het aansluiten van slangen en kabels', 'Proberen en bijstellen tot het goed is', 'Het schoonmaken van de machine'],
          answer: 'Proberen en bijstellen tot het goed is',
          why: 'Zonder vaste instelling maakt de ploeg een proefstuk, meet het, draait iets bij en begint opnieuw. Dat is vaak de helft van de omstelling. Leg je de goede instelling vast, dan valt veel daarvan weg. Gereedschap halen kost ook tijd, maar meestal minder.',
        },
      ],
      practice: [
        {
          q: 'Een machine staat stil terwijl een team haar ombouwt voor een ander product. Welke ideeën maken die stilstand korter? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Gereedschap klaarleggen voordat de machine stopt', 'Grotere series draaien, zodat je minder vaak ombouwt', 'Een klus aanpassen, zodat hij kan terwijl de machine draait', 'Voor de zekerheid een extra proefrun aan het eind', 'Snelle klemmen gebruiken in plaats van bouten'],
          answers: ['Gereedschap klaarleggen voordat de machine stopt', 'Een klus aanpassen, zodat hij kan terwijl de machine draait', 'Snelle klemmen gebruiken in plaats van bouten'],
          why: 'Alles wat kan terwijl de machine nog draait, haal je uit de stilstand. Wat overblijft, maak je sneller. Deze aanpak heet SMED. Met grotere series bouw je minder vaak om, maar één keer ombouwen duurt nog even lang.',
        },
        {
          q: 'Een team gaat het ombouwen van een machine naar een ander product korter maken. Wat betekent elk van deze woorden?',
          kind: 'match',
          pairs: [
            ['Intern werk', 'Kan alleen als de machine stilstaat'],
            ['Extern werk', 'Kan terwijl de machine nog draait'],
            ['Instelkaart', 'Blad met de juiste instellingen per product'],
            ['Vaste aanslag', 'Waar het gereedschap tegenaan schuift'],
          ],
          why: 'Hoe meer intern werk je extern maakt, hoe korter de machine stilstaat. De instelkaart en de vaste aanslag helpen bij wat overblijft: je hoeft niet te zoeken naar de goede stand, dus er zijn minder proefstukken nodig.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsbedrijf. De planning wil grotere series omdat omstellen 2 uur duurt. Verkoop klaagt over lange levertijden, en het magazijn staat vol.',
        ask: 'Wat stel je voor voordat de seriegrootte omhoog gaat?',
        model: 'Voordat we grotere series vastleggen: kunnen we één omstelling filmen en die opsplitsen in intern en extern werk? Als we van 2 uur naar 1 uur gaan, kunnen we twee keer zoveel kleinere series draaien voor hetzelfde tijdverlies: minder voorraad en kortere levertijden. En is deze lijn de bottleneck? Zo niet, dan kosten extra omstellingen daar bijna niks.',
        rubric: [
          'Stelt voor een echte omstelling te meten en intern van extern te scheiden',
          'Koppelt omsteltijd aan seriegrootte, voorraad en doorlooptijd',
          'Checkt of de lijn de bottleneck is',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden SMED uit en de afweging met seriegrootte.',
      terms: [
        { term: 'Omstelling', def: 'Een machine ombouwen voor een ander product; gemeten van het laatste goede product A tot het eerste goede product B op volle snelheid.' },
        { term: 'Intern werk', def: 'Omstelwerk waarvoor de machine stil moet staan.' },
        { term: 'Extern werk', def: 'Omstelwerk dat kan terwijl de machine nog draait.' },
        { term: 'Matrijs', def: 'Het gereedschap waarin de vorm van het product zit; in de kunststof ook mal genoemd.' },
        { term: 'SMED', def: 'Single-minute exchange of die: een methode om omsteltijd te verkorten, liefst tot onder de 10 minuten.' },
        { term: 'Seriegrootte', def: 'Het aantal stuks dat je maakt tussen twee omstellingen.' },
      ],
    },
    {
      id: 'eng.flow.smed',
      gist: 'Een SMED-workshop filmt één hele omstelling, splitst elke stap in intern en extern, en zet het externe werk vóór de stop.',
      title: 'Een SMED-workshop op de vloer',
      pre: [
        {
          q: 'Eén persoon deed 30 minuten over het ombouwen van een machine. Voortaan doen twee mensen het samen, dus de machine staat korter stil. Hoeveel werktijd kost dat van die twee samen?',
          options: ['De helft, want ze verdelen het werk', 'Het dubbele, want er zijn twee mensen', 'Ongeveer evenveel, of iets meer', 'Bijna niets, want de machine staat korter stil'],
          answer: 'Ongeveer evenveel, of iets meer',
          why: 'Twee mensen van 15 minuten is samen ook 30 minuten, plus wat overleg. Het werk wordt dus niet minder. De winst is dat de machine eerder weer draait, en dat is op een drukke machine veel meer waard.',
        },
      ],
      parts: [
        {
          id: 'pick',
          title: 'Kies en film',
          teach: [
            'Een SMED-workshop begint met een keuze: de machine waar omstellen het meeste kost, meestal de bottleneck of de machine met de meeste omstellingen. Het team: de operator, de omsteller (die de machine ombouwt), iemand van onderhoud en een begeleider.\n\nJe filmt één hele omstelling, van het laatste goede product tot het eerste goede product van de volgende order. Film het proces, niet de persoon, en zeg dat vooraf hardop. Mensen onderschatten hun eigen zoek- en looptijd; de video toont elke stap.',
          ],
          why: [
            'Op de bottleneck of de machine met de meeste omstellingen levert elke minuut winst het meest op. Film je het proces en niet de persoon, dan gaat het gesprek over de werkwijze en niet over schuld.',
          ],
          simpler: [
            'Denk aan de voetbaltrainer die de wedstrijdbeelden terugkijkt. De trainer begint bij de fase waarin de meeste doelpunten tegen vielen, en kijkt naar hoe het team speelde, niet naar wie de schuld had.',
          ],
          ask: ['r3'],
        },
        {
          id: 'analyse',
          title: 'Samen kijken en tekenen',
          teach: [
            'Daarna kijk je samen de video. In een omstelanalyse (changeover analysis) schrijf je elke stap op met begin- en eindtijd, en of hij intern is (machine moet stil) of extern (kan terwijl hij draait). De externe stappen zijn de stappen die je naar vóór de stop kunt halen.\n\nTeken ook het looppad op een plattegrond: een spaghettidiagram (spaghetti diagram). Een omsteller die 400 meter loopt voor één omstelling is geen uitzondering; elke lijn op de tekening is tijd zonder dat de machine draait.',
          ],
          why: [
            'Wie het werk doet, merkt de eigen zoek- en looptijd nauwelijks. Door elke stap met tijd en elke looproute op papier te zetten, wordt zichtbaar wat anders onzichtbaar blijft.',
          ],
          simpler: [
            'Denk aan de gps-track van de fietstocht. Op de kaart zie je waar je omreed, terwijl het tijdens het fietsen niet opviel. Pas dan weet je waar tijd verloren ging.',
          ],
          ask: ['r1'],
        },
        {
          id: 'quick',
          title: 'Snelle winst: extern vooraf',
          teach: [
            'De snelle winst zit in extern werk naar vóór de stop halen. Een checklist van wat klaar moet staan. Een omstelkar (changeover cart) met alle gereedschap, klemmen en de instelkaart op vaste plekken. De volgende matrijs al bij de machine.\n\nParallel werken (parallel working), twee mensen tegelijk aan het interne werk, verkort de stilstand maar niet de mensuren. Doe het op de bottleneck, waar elke minuut stilstand output kost.',
          ],
          why: [
            'Werk dat vooraf kan, hoeft de machine niet stil te zetten. Parallel werken splitst het interne werk, maar dat vraagt afstemming, dus de stilstand daalt minder dan de helft.',
          ],
          simpler: [
            'Denk aan de scènewissel in het theater. De volgende decorstukken staan al klaar achter het gordijn en alle gereedschap ligt op vaste plekken. Dan is de wissel zo gebeurd.',
          ],
          ask: ['r0'],
        },
        {
          id: 'standard',
          title: 'De standaard vastleggen',
          teach: [
            'Leg het nieuwe werk vast in een omstelstandaard (standard changeover sheet): de stappen in volgorde, wie wat doet, en de doeltijd. Meet de volgende omstellingen en zet de tijd op het bord bij de lijn.\n\nIn een eerste ronde is 30 tot 50% korter een veelgehoorde uitkomst, zonder investering. Daarna wordt het technischer: snelspanners, vaste aanslagen, voorinstellen buiten de machine.',
          ],
          why: [
            'Zonder vastgelegde stappen valt iedereen terug op eigen gewoontes. Een gemeten doeltijd op het bord laat meteen zien wanneer de omstelling weer langer duurt.',
          ],
          simpler: [
            'Denk aan de checklist van de piloot voor de start. Elke stap staat er in volgorde, zodat niemand op het geheugen hoeft te vertrouwen. Wie afwijkt, ziet het direct.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'trap',
          title: 'Valkuil en weerstand',
          teach: [
            'De bekendste valkuil: de workshopwinst zakt binnen een paar maanden weg, omdat niemand eigenaar is van de standaard en de omstelkar leeg raakt.\n\nOok weerstand is normaal. Een omsteller die al twintig jaar omstelt, kan de camera opvatten als bewijs van te langzaam werken. Laat de omsteller zelf de verspilling in de video aanwijzen. Scherpe vraag: “Wie is eigenaar van de omstelstandaard, en wanneer meten we de volgende vijf omstellingen?”',
          ],
          why: [
            'Een nieuwe werkwijze blijft alleen bestaan als iemand erop let en het bijhoudt. Wie zelf de verspilling ziet, voelt zich niet beoordeeld en werkt dus mee aan de verbetering.',
          ],
          simpler: [
            'Denk aan de gedeelde koelkast op het werk. Na een grote schoonmaak blijft hij een tijd netjes, maar zonder iemand die eigenaar is, is de oude rommel binnen enkele weken terug. Met een vaste persoon en een vaste dag blijft hij schoon.',
          ],
          example: {
            kind: 'worked',
            text: 'Een kantbank (een pers die plaat zet) heeft een omstelling van 48 minuten. De video laat zien: 12 minuten gereedschap zoeken en halen, 4 minuten het programma laden, 16 minuten gereedschap wisselen, 16 minuten proefbuigen en meten.\n\nZoeken gaat naar vóór de stop met een omstelkar: 12 minuten extern. Het programma laden kan terwijl de vorige order nog loopt: 4 minuten extern. Met een vaste hoekmeting en de juiste instelwaarden van de vorige keer zakt proefbuigen van 16 naar 12 minuten.\n\nNieuwe omstelling: 16 + 12 = 28 minuten, 20 minuten (42%) korter. Bij 3 omstellingen per dag is dat een uur per dag terug.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Twaalf minuten van de omstelling liep hij rond met een klem in zijn hand. Met de omstelkar is dat weg.”',
      recall: [
        {
          q: 'Een machine staat 30 minuten stil terwijl één persoon haar ombouwt. Voortaan doen twee mensen dat samen. Ze moeten daarbij wel een paar minuten overleggen. Hoe lang staat de machine dan stil?',
          options: ['Korter, maar langer dan 15 minuten, door het overleg', '15 minuten, want twee mensen verdelen het werk', 'Weer 30 minuten, want het werk is hetzelfde', 'Langer dan 30 minuten, want overleg kost meer dan het oplevert'],
          answer: 'Korter, maar langer dan 15 minuten, door het overleg',
          why: 'Het werk zelf verdeel je: 15 minuten elk. Kost het overleg 4 minuten, dan staat de machine 19 minuten stil. Dat is flink korter, maar geen helft. Reken dus nooit op een nette halvering als je mensen toevoegt.',
        },
        {
          q: 'Een team schrijft op wat er gebeurt terwijl een machine stilstaat om haar om te bouwen. Een deel van dat werk kan ook als ze nog draait, zoals gereedschap halen. Wat doe je met dat deel?',
          options: ['Dat deel schrappen, want het is overbodig', 'Dat deel met twee mensen tegelijk doen tijdens de stop', 'Dat deel vooraf doen, zodat de stop korter wordt', 'Dat deel aan het eind van de stop doen, als er tijd over is'],
          answer: 'Dat deel vooraf doen, zodat de stop korter wordt',
          why: 'De machine hoeft voor dit werk niet te wachten, dus haal je het uit de stilstand. Dit heet extern werk. Zo ook een hockeywissel: je staat al klaar bij de middenlijn, bitje in en stick in de hand. Wie dan nog zijn scheenbeschermers zoekt, is te laat.',
        },
        {
          q: 'Een team heeft het ombouwen van een machine een stuk korter gemaakt. Wat zorgt ervoor dat die winst blijft?',
          options: ['Een tweede workshop over een jaar', 'De video goed bewaren als instructie voor nieuwe mensen', 'Een bonus voor snelle omstellingen', 'Een vaste werkwijze met een eigenaar en een gemeten tijd'],
          answer: 'Een vaste werkwijze met een eigenaar en een gemeten tijd',
          why: 'Zonder vaste werkwijze doet iedereen het na een tijd weer op zijn eigen manier. De gemeten tijd laat zien dat het langzamer wordt, en de eigenaar doet er dan iets aan. Een bonus beloont haast, en een video alleen houdt niemand bij de les.',
        },
        {
          q: 'Je wilt het ombouwen van een machine korter maken. Waarom film je het, in plaats van de omsteller te vragen hoe het gaat?',
          options: ['Zo kun je de omsteller later beoordelen', 'Mensen onderschatten zoeken en lopen; de video toont elke stap', 'De klant eist bij elke audit een video van elke omstelling op de lijn', 'Een video is sneller dan een gesprek'],
          answer: 'Mensen onderschatten zoeken en lopen; de video toont elke stap',
          why: 'Wie druk bezig is, merkt niet dat hij drie keer naar de kast loopt. Op de video kun je elke stap terugkijken en de tijd erbij schrijven. Film het werk en niet de persoon: wie zich beoordeeld voelt, werkt anders dan normaal.',
        },
        {
          q: 'Een team bracht het ombouwen van een machine van 48 naar 28 minuten, met een vaste werkwijze en een kar met gereedschap. Welke signalen waarschuwen dat het weer langzamer gaat worden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Niemand is verantwoordelijk voor de vaste werkwijze', 'Iemand uit het team bedenkt een volgende verbetering', 'Er verdwijnt gereedschap van de kar', 'De spullen voor de volgende ombouw liggen vooraf klaar', 'De ombouwtijden worden niet meer opgeschreven'],
          answers: ['Niemand is verantwoordelijk voor de vaste werkwijze', 'Er verdwijnt gereedschap van de kar', 'De ombouwtijden worden niet meer opgeschreven'],
          why: 'Zonder meten valt het niet op als het 30 of 35 minuten wordt. Zonder iemand die erop let, blijft de kar leeg en gaat iedereen weer zoeken. Nieuwe ideeën en spullen die klaarliggen, laten juist zien dat de werkwijze leeft.',
        },
      ],
      practice: [
        {
          q: 'Een team bereidt het ombouwen van een machine nu beter voor. Zonder geld uit te geven duurt het al 40% korter. Wat is meestal de volgende stap om het nóg korter te maken?',
          options: ['Hetzelfde ombouwen opnieuw filmen met een ander team', 'Techniek: snelle klemmen en vaste standen', 'Een bonus geven aan wie het snelst ombouwt', 'Langere series draaien, zodat je minder vaak ombouwt'],
          answer: 'Techniek: snelle klemmen en vaste standen',
          why: 'Wat je kon voorbereiden, is nu voorbereid. De rest moet echt aan de stilstaande machine gebeuren, dus maak je dat werk zelf sneller. Langere series maken het ombouwen niet korter, en een bonus lokt fouten uit.',
        },
        {
          q: 'Je helpt een team om het ombouwen van een machine korter te maken. Wat bedoelen ze met elk van deze hulpmiddelen?',
          kind: 'match',
          pairs: [
            ['Omstelanalyse', 'Elke stap met tijd, intern of extern'],
            ['Spaghettidiagram', 'Het looppad op een plattegrond'],
            ['Omstelkar', 'Gereedschap en instelkaart op vaste plekken'],
            ['Omstelstandaard', 'Stappen, wie wat doet en de doeltijd'],
          ],
          why: 'Met de analyse zie je welke stappen tijd kosten, en met de tekening hoeveel iemand daarbij loopt. De kar maakt een einde aan het zoeken. Zonder een vastgelegde werkwijze doet iedereen het na een maand weer op zijn eigen manier.',
        },
      ],
      situation: {
        scene: 'Je begeleidt je eerste SMED-workshop bij een maker van kunststof verpakkingen. De ervaren omsteller zegt: “Ik doe het al zo snel als het kan, en ik wil niet gefilmd worden.”',
        ask: 'Wat zeg je om hem mee te krijgen?',
        model: 'Dat snap ik, en ik geloof dat je snel werkt. We filmen niet om jou te beoordelen, maar om de omstelling: het zoeken, het lopen, het wachten op de heftruck. Jij weet het beste waar het knelt. Mag ik voorstellen dat jij straks de video stilzet en aanwijst wat beter kan? Wat we afspreken, leggen we samen vast, en jij bent er de eigenaar van.',
        rubric: [
          'Neemt de zorg serieus en erkent zijn vakmanschap',
          'Legt uit dat het om het proces gaat, niet om de persoon',
          'Geeft hem een actieve rol en eigenaarschap van de standaard',
        ],
      },
      sayIt: 'Leg een omsteller in 60 seconden uit hoe een SMED-workshop verloopt en wat hij eraan heeft.',
      terms: [
        { term: 'Omstelanalyse', def: 'Elke stap van een omstelling met tijd, gemarkeerd als intern of extern.' },
        { term: 'Spaghettidiagram', def: 'Het looppad van een persoon, getekend op een plattegrond.' },
        { term: 'Omstelkar', def: 'Een kar met alle gereedschap en materiaal voor een omstelling op vaste plekken.' },
        { term: 'Parallel werken', def: 'Twee mensen tegelijk aan het interne werk: korter stil, niet minder mensuren.' },
        { term: 'Omstelstandaard', def: 'De vastgelegde stappen, taakverdeling en doeltijd van een omstelling.' },
      ],
    },
    {
      id: 'eng.flow.batch',
      gist: 'De juiste seriegrootte weegt omstelkosten tegen voorraadkosten; de EOQ-formule geeft een startpunt, kortere omstellingen maken kleinere series goedkoop.',
      title: 'De juiste seriegrootte',
      pre: [
        {
          q: 'Hoeveel stuks maak je achter elkaar? De beste serie volgt de wortel van de ombouwkosten. Eén keer ombouwen kost nu de helft, en de wortel van 0,5 is ongeveer 0,7. Wat gebeurt er met de beste serie?',
          options: ['De serie wordt half zo groot', 'De serie wordt zo’n 30% kleiner', 'De serie wordt twee keer zo groot', 'De serie blijft even groot'],
          answer: 'De serie wordt zo’n 30% kleiner',
          why: 'De nieuwe serie is 0,7 keer de oude, dus 30% kleiner. Je hoeft het ombouwen over minder stuks te verdelen, omdat het goedkoper is. Door de wortel gaat de serie wel minder hard omlaag dan de kosten.',
        },
      ],
      parts: [
        {
          id: 'costs',
          title: 'Twee kosten trekken tegen elkaar',
          teach: [
            'Bij de seriegrootte (het aantal stuks tussen twee omstellingen) trekken twee kosten tegen elkaar in. Omstelkosten (setup cost): wat elke omstelling kost aan uren, opstartafval en verloren output. Grote series betekenen minder omstellingen.\n\nVoorraadkosten (holding cost): wat een stuk op voorraad per jaar kost aan geld dat vastzit, ruimte, verzekering en het risico dat het verouderd raakt. Vaak genoemd: 20 tot 30% van de voorraadwaarde per jaar, maar vraag de controller naar het eigen getal.',
          ],
          why: [
            'Een grote serie spreidt de omstelkosten over veel stuks, maar laat meer voorraad liggen. Een kleine serie houdt de voorraad laag, maar betaalt vaker voor omstellen.',
          ],
          simpler: [
            'Denk aan de brandhoutvoorraad bij de kachel. Elke rit naar het bos kost tijd, dus je haalt veel tegelijk. Maar grote stapels nemen ruimte in en kunnen nat worden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'eoq',
          title: 'De klassieke formule',
          teach: [
            'De klassieke formule is de EOQ (economic order quantity), van Ford Harris uit 1913. Hij weegt de omstelkosten per keer af tegen de voorraadkosten per stuk per jaar, bij een gegeven vraag per jaar.\n\nDe beste serie groeit met de wortel van de omstelkosten, niet evenredig: halveer je de omstelkosten, dan wordt de beste serie zo’n 30% kleiner. Maakt de machine de serie zelf, dan geeft een variant (economic production quantity) een iets grotere serie.',
          ],
          why: [
            'Met hogere omstelkosten loont een grotere serie, maar de voorraadkosten groeien mee met de serie. Daardoor verschuift het beste punt minder dan de kosten zelf.',
          ],
          simpler: [
            'Denk aan de bevoorrading van de berghut met de helikopter. Is elke vlucht duur, dan bestel je veel per keer. Wordt de vlucht goedkoper, dan bestel je kleinere ladingen, al niet precies evenredig.',
          ],
          model: { id: 'eng.flow.batch.eoq', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'stock',
          title: 'Cyclusvoorraad en reserve',
          teach: [
            'De gemiddelde voorraad door het seriegewijs maken heet de cyclusvoorraad (cycle stock): ongeveer een halve serie. Een serie van 1.000 geeft zo’n 500 stuks die gemiddeld op de plank liggen.\n\nDe formule neemt een gelijkmatige vraag aan, en omstelkosten die echt geld zijn. Op een machine met ruim reserve kost een omstelling alleen het uur van de omsteller en wat opstartafval: geen verloren output. Dan is de juiste serie ook klein.',
          ],
          why: [
            'Direct na het maken is de voorraad vol en vlak voor de volgende serie bijna leeg. Het gemiddelde ligt daar ongeveer midden tussen, dus een kleinere serie geeft minder voorraad.',
          ],
          simpler: [
            'Denk aan de koffievoorraad op kantoor. Net na de levering is de kast vol, vlak voor de volgende levering bijna leeg. Gemiddeld zit er dus tussen vol en leeg in.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'bottleneck',
          title: 'Op de bottleneck: het budget',
          teach: [
            'Op de bottleneck (de langzaamste stap) is het andersom: elke omstelminuut kost output van de hele fabriek. Daar reken je eerst met een omsteltijdbudget (changeover time budget): beschikbare tijd min productietijd is de tijd die overblijft voor omstellen.\n\n80 uur beschikbaar, 68 uur productie: 12 uur budget. Bij 45 minuten per omstelling passen er 16 per week. Met 8 producten draait elk product twee keer per week.',
          ],
          why: [
            'Op de bottleneck gaat elke minuut stilstand van de output af, dus geld als maatstaf werkt niet. Je kijkt eerst hoeveel tijd er overblijft en verdeelt die over de omstellingen.',
          ],
          simpler: [
            'Denk aan het weekbudget aan vrije tijd. Wat overblijft na werk en slapen is de tijd die je voor reizen kunt gebruiken. Daar plan je de reizen binnen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'lean',
          title: 'Lean tegenover EOQ',
          teach: [
            'Lean en de EOQ verschillen van uitgangspunt. De EOQ neemt de omstelkosten als gegeven; lean zegt: maak de omstelling korter met SMED, dan wordt de juiste serie vanzelf kleiner.\n\nDe typische fout: een seriegrootte die jaren geleden in het ERP-systeem (de software voor planning en voorraad) is gezet en nooit meer is herzien. Scherpe vraag: “Welke omsteltijd en voorraadkosten zitten in die seriegrootte, en is dit de bottleneck?”',
          ],
          why: [
            'De EOQ vraagt je de omstelkosten te accepteren. Lean verandert ze juist, waardoor de afweging helemaal anders uitvalt. Een oude seriegrootte in het systeem negeert dat.',
          ],
          simpler: [
            'Denk aan het thermostaatschema dat jaren geleden is ingesteld en dat niemand heeft herzien. Het blijft stoken terwijl de bewoners al lang anders leven.',
          ],
          example: {
            kind: 'faded',
            text: 'Een machine heeft 75 uur per week beschikbaar. Voor de vraag van deze week is 63 uur productie nodig. Een omstelling duurt 40 minuten. Er draaien 6 producten.\n\nOmsteltijdbudget = 75 − 63 = 12 uur = 720 minuten; 720 / 40 = 18 omstellingen per week.',
            ask: 'Hoe vaak per week kan elk product draaien, als elk even vaak langskomt? En wat zijn de serie en de cyclusvoorraad van een product met een vraag van 1.200 stuks per week?',
            reveal: '18 / 6 = 3 keer per week per product. Serie: 1.200 / 3 = 400 stuks; cyclusvoorraad ongeveer de helft, 200 stuks.\n\nMet SMED van 40 naar 20 minuten passen er 36 omstellingen: elk product 6 keer per week, series van 200, cyclusvoorraad 100. Of je houdt de series en wint 6 uur capaciteit, maar dat loont alleen op de bottleneck.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die serie van 5.000 staat al sinds de invoering van het ERP-systeem. De omsteltijd is sindsdien gehalveerd.”',
      recall: [
        {
          q: 'Hoeveel stuks maak je achter elkaar? Een formule weegt de kosten van ombouwen af tegen die van voorraad. De beste serie groeit mee met de wortel van de ombouwkosten. Ombouwen kost nu nog maar een kwart. Wat wordt de beste serie?',
          options: ['Een kwart van de oude serie, want de serie volgt de kosten één op één', 'Even groot als nu, want de voorraadkosten zijn niet veranderd', 'De helft van de oude serie, want de wortel van een kwart is een half', 'Groter dan nu, want goedkoop ombouwen maakt lange series aantrekkelijk'],
          answer: 'De helft van de oude serie, want de wortel van een kwart is een half',
          why: 'Grote series maak je om het ombouwen over veel stuks te verdelen. Kost ombouwen weinig, dan is dat minder nodig. De serie wordt kleiner en er ligt minder voorraad. Zo levert sneller ombouwen dus ook geld op. De formule heet EOQ.',
        },
        {
          q: 'Op een drukke machine is per week een vaste hoeveelheid tijd over om haar om te bouwen. Eén keer ombouwen gaat half zo lang duren. Wat gebeurt er met het aantal keren dat je kunt ombouwen?',
          options: ['Het aantal blijft gelijk', 'Het aantal verdubbelt ongeveer', 'Het aantal halveert ook', 'Het aantal daalt met zo’n 30%'],
          answer: 'Het aantal verdubbelt ongeveer',
          why: 'Het budget aan tijd blijft gelijk. Duurt een omstelling half zo lang, dan passen er ongeveer twee keer zoveel in.',
        },
        {
          q: 'Je maakt een product in series van 1.000 stuks. De klant neemt iedere dag evenveel af. Is de voorraad bijna op, dan maak je een nieuwe serie. Hoeveel ligt er gemiddeld in het magazijn?',
          options: ['Ongeveer 250 stuks', 'Ongeveer 500 stuks', 'Ongeveer 1.000 stuks', 'Bijna niets'],
          answer: 'Ongeveer 500 stuks',
          why: 'Direct na het maken liggen er 1.000 en vlak voor de volgende serie bijna geen. Gemiddeld is dat de helft. Maak je kleinere series, dan zakt dat gemiddelde mee. Deze voorraad heet de cyclusvoorraad.',
        },
        {
          q: 'Een machine heeft veel tijd over. Een planner rekent uit wat één keer ombouwen kost, om te kiezen hoe groot een serie wordt. Welke kosten tellen hier echt mee?',
          options: ['De omzet die je misloopt terwijl de machine stilstaat', 'Geen: ombouwen is gratis op een machine met tijd over', 'Het volle uurtarief van de machine tijdens het ombouwen', 'De uren van wie ombouwt en de foute stuks bij het opstarten'],
          answer: 'De uren van wie ombouwt en de foute stuks bij het opstarten',
          why: 'De stilstand haalt deze machine later gewoon in, dus je verkoopt er niets minder door. Ombouwen is hier dus goedkoper dan het lijkt. Daarom kun je kleinere series maken en minder voorraad houden. Op een volle machine telt de gemiste omzet wel.',
        },
        {
          q: 'Je kiest hoeveel stuks je maakt voordat je een machine omstelt. Bij een grotere serie daalt de ene kostenpost en stijgt de andere. Welke twee zijn dat?',
          options: ['Materiaal daalt, loon stijgt', 'Omstellen daalt, voorraad stijgt', 'Transport daalt, energie stijgt', 'Voorraad daalt, omstellen stijgt'],
          answer: 'Omstellen daalt, voorraad stijgt',
          why: 'Met grote series stel je weinig om, maar ligt er veel voorraad die geld en ruimte kost. Met kleine series is het omgekeerd. Je zoekt dus de grootte waarbij die twee samen het laagst zijn. Materiaal kost per stuk ongeveer even veel, hoe groot de serie ook is.',
        },
        {
          q: 'Een fabriek kan machines veel sneller ombouwen dan vroeger. Toch blijft de voorraad hoog. Welke fout zit er dan vaak in de seriegroottes in het planningssysteem?',
          options: ['De seriegrootte wordt wekelijks opnieuw berekend', 'De seriegrootte is jaren geleden gezet en nooit herzien', 'De seriegrootte is per machine anders ingesteld', 'De seriegrootte weegt voorraadkosten te zwaar'],
          answer: 'De seriegrootte is jaren geleden gezet en nooit herzien',
          why: 'Bij een kortere omsteltijd past een kleinere serie. Zolang de oude waarde in het systeem staat, blijft de fabriek grote series maken en blijven voorraad en doorlooptijd onnodig hoog.',
        },
      ],
      practice: [
        {
          q: 'Je wilt weten hoe vaak je een drukke machine per week kunt ombouwen, en voor welke producten. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Neem alle uren die de machine per week heeft', 'Trek daar de uren af die ze moet produceren', 'Deel de uren die overblijven door de tijd van één ombouw', 'Verdeel dat aantal keren over de producten'],
          why: 'Produceren gaat voor: de klant wacht op zijn stuks. Wat daarna aan uren overblijft, kun je aan ombouwen besteden. Pas als je weet hoe vaak dat past, kun je kiezen welk product vaker aan de beurt komt.',
        },
        {
          q: 'Een planner kiest hoe groot een serie van één product wordt en gebruikt deze begrippen. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['Omstelkosten', 'Uren, opstartafval en verloren output per omstelling'],
            ['Voorraadkosten', 'Vastzittend geld, ruimte, verzekering en veroudering'],
            ['Cyclusvoorraad', 'Ongeveer een halve serie gemiddeld op voorraad'],
            ['EOQ', 'Klassieke formule voor de beste serie'],
          ],
          why: 'Grote series betekenen weinig ombouwen, maar veel voorraad. Kleine series betekenen het omgekeerde. De EOQ zoekt de serie waarbij die twee kosten samen het laagst zijn. Gemiddeld ligt er een halve serie, omdat de voorraad langzaam leegloopt.',
        },
      ],
      situation: {
        scene: 'Je bent bij een koekjesfabriek. Het magazijn staat vol en verkoop klaagt dat er van sommige smaken toch niets is. De planner draait elke smaak in series van 5.000 dozen, “want zo staat het in het systeem”.',
        ask: 'Wat vraag je om de seriegrootte ter discussie te stellen?',
        model: 'Weten we waar die 5.000 vandaan komt, en met welke omsteltijd en voorraadkosten hij ooit is berekend? Als het omstellen sindsdien korter is, is de juiste serie kleiner. Is deze lijn de bottleneck? Zo niet, dan kost een extra omstelling vooral het uur van de omsteller. Dan kunnen we elke smaak vaker draaien, met minder voorraad en minder lege plekken.',
        rubric: [
          'Vraagt welke omsteltijd en voorraadkosten in de seriegrootte zitten',
          'Checkt of de lijn de bottleneck is',
          'Koppelt kleinere series aan minder voorraad en betere beschikbaarheid',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit hoe omstelkosten en voorraadkosten de seriegrootte bepalen, en waarom dat op de bottleneck anders is.',
      terms: [
        { term: 'Omstelkosten', def: 'Wat één omstelling kost: uren, opstartafval en, op de bottleneck, verloren output.' },
        { term: 'Voorraadkosten', def: 'Wat een stuk op voorraad per jaar kost: vastgezet geld, ruimte, verzekering en veroudering.' },
        { term: 'EOQ', def: 'Economic order quantity: de serie met de laagste totale kosten, √(2 × D × S / H).' },
        { term: 'Cyclusvoorraad', def: 'De gemiddelde voorraad door seriegewijs maken: ongeveer een halve serie.' },
        { term: 'Omsteltijdbudget', def: 'Beschikbare tijd min productietijd: de tijd die overblijft voor omstellen.' },
      ],
    },
    {
      id: 'eng.flow.wheel',
      gist: 'Een productwiel draait producten in een vaste volgorde; de lengte van één ronde is de EPEI, en die bepaalt seriegrootte en voorraad.',
      title: 'Productwiel en omstelvolgorde',
      pre: [
        {
          q: 'Een machine maakt witte, gele en zwarte kunststof. Welke volgorde kost meestal de minste reinigingstijd?',
          options: ['Zwart, geel, wit', 'Geel, zwart, wit', 'Wit, geel, zwart', 'De volgorde maakt niet uit'],
          answer: 'Wit, geel, zwart',
          why: 'Van licht naar donker verdwijnt een restje van de vorige kleur in de volgende. Van zwart naar wit moet alles grondig schoon.',
        },
      ],
      parts: [
        {
          id: 'epei',
          title: 'EPEI: het interval',
          teach: [
            'EPEI (every part every interval; het Lean Enterprise Institute schrijft EPEx) is hoe vaak elk product langskomt op een machine. Draait een machine al zijn producten in 2 dagen, dan is de EPEI 2 dagen.\n\nEen kortere EPEI betekent kleinere series, minder voorraad en sneller kunnen reageren. Maar het kost meer omstellingen. Lange omsteltijden en veel producten maken de EPEI vanzelf lang.',
          ],
          why: [
            'Kom je vaker langs, dan hoeft elke serie minder te dekken, dus de serie en de voorraad krimpen. Elke keer langskomen betekent wel een omstelling, dus de omsteltijd begrenst hoe kort het kan.',
          ],
          simpler: [
            'Denk aan de ronde van de postbode. Hoe korter de ronde, hoe vaker elke straat post krijgt. Maar de postbode moet dan ook vaker de wijk in en weer terug.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wheel',
          title: 'Het productwiel',
          teach: [
            'Een productwiel (product wheel) is een vaste volgorde die steeds herhaald wordt op een machine die meerdere producten maakt. Peter King beschrijft het in The Product Wheel Handbook. De lengte van één ronde is de EPEI.\n\nHardlopers (high runners) komen elke ronde langs. Langzaamlopers (slow movers) draaien elke tweede of vierde ronde, met wat meer voorraad om de tussentijd te overbruggen. Zo blijven de omstellingen binnen het omsteltijdbudget (de tijd die naast productie overblijft).',
          ],
          why: [
            'Een vaste volgorde maakt omstellingen voorspelbaar en laat voorraad overeenkomen met de vaste tussentijd. Langzaamlopers hoeven niet elke ronde, omdat hun vraag klein genoeg is om hun voorraad langer te laten duren.',
          ],
          simpler: [
            'Denk aan de vaste route van de afvalwagen. Het restafval wordt wekelijks opgehaald, het oud papier om de week. Zo past de route binnen de dag en blijft alles gedekt.',
          ],
          model: { id: 'eng.flow.wheel.wheel', after: 0 },
          ask: ['r3'],
        },
        {
          id: 'matrix',
          title: 'De omstelmatrix',
          teach: [
            'Vaak hangt de omsteltijd af van de volgorde: een volgordeafhankelijke omstelling (sequence-dependent changeover). Een omstelmatrix (changeover matrix) zet de tijd van elk product naar elk ander product in een tabel.\n\nLicht naar donker, allergeenvrij naar allergeen (stoffen waar mensen allergisch voor zijn), dun naar dik: kort. Andersom: lang reinigen. De volgorde van het wiel volgt de korte route door de matrix.',
          ],
          why: [
            'Een restje van het vorige product moet verdwijnen voordat het volgende begint. Hoe groter het verschil tussen twee producten, hoe meer reiniging, dus de volgorde bepaalt de totale omsteltijd.',
          ],
          simpler: [
            'Denk aan het schilderen van de kamers. Begin met licht, daarna donker: de kwast hoeft nauwelijks schoon. Andersom moet de roller grondig worden schoongemaakt, anders schemert de donkere verf door.',
          ],
          model: { id: 'eng.flow.wheel.matrix', after: 0 },
          ask: ['r2', 'c0'],
        },
        {
          id: 'length',
          title: 'De lengte van het wiel',
          teach: [
            'De lengte van het wiel kies je met twee getallen. Het omsteltijdbudget bepaalt hoeveel rondes er per week passen. De voorraad die je wilt houden bepaalt hoe lang een ronde mag duren: elke serie moet de vraag dekken tot de volgende ronde.\n\nReserveer per ronde wat tijd voor storingen en spoed, anders schuift het hele wiel elke keer op. Het idee lijkt op heijunka (egaliseren: elke periode dezelfde mix plannen).',
          ],
          why: [
            'De tijd voor omstellen zegt hoeveel rondes je kunt draaien. De voorraad die je mag houden zegt hoe lang een ronde mag duren. Beide samen leggen de lengte vast.',
          ],
          simpler: [
            'Denk aan de bakker met een enkele oven die om beurten verschillende broden bakt. Elke wissel kost opwarmtijd, en dat begrenst hoeveel rondes er op een dag passen. Elk brood in het schap moet het uithouden tot het volgende baksel, en de ruimte in het schap begrenst hoe lang een ronde mag duren.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'trap',
          title: 'Planners en lean',
          teach: [
            'Planners en lean-mensen verschillen hierover. Een vast wiel geeft rust, kleinere series en voorspelbare omstellingen. Plannen op klantorder via het ERP-systeem voelt flexibeler, maar geeft willekeurige volgordes en lange reinigingen.\n\nDe valkuil: elke spoedorder breekt het wiel, tot er niets van over is. Spreek af wanneer spoed mag. Scherpe vraag: “Wat is onze EPEI nu, en wat zou hij zijn met de omsteltijd na SMED?”',
          ],
          why: [
            'Een wiel werkt alleen als de volgorde standhoudt. Breekt elke spoedorder de volgorde, dan keren de lange reinigingen en de wisselende series terug.',
          ],
          simpler: [
            'Denk aan het schoonmaakrooster in een studentenhuis. Mag iedereen naar believen ruilen, dan is er binnen enkele weken niets meer van over. Een duidelijke afspraak over wanneer ruilen mag, houdt het rooster overeind.',
          ],
          example: {
            kind: 'faded',
            text: 'Een compoundeerlijn (een machine die kunststof met kleurstof mengt) maakt wit, geel en zwart. Omstelmatrix in minuten: wit naar geel 10, geel naar zwart 15, zwart naar wit 60 (grondig reinigen), wit naar zwart 20, zwart naar geel 50, geel naar wit 40.\n\nWiel 1: wit, geel, zwart, en terug naar wit: 10 + 15 + 60 = 85 minuten omstellen per ronde.',
            ask: 'Hoeveel minuten kost wiel 2: wit, zwart, geel, en terug naar wit? Welk wiel kies je?',
            reveal: 'Wiel 2: 20 + 50 + 40 = 110 minuten per ronde. Wiel 1 is 25 minuten per ronde korter.\n\nDe grote post blijft zwart naar wit (60 minuten); daar ligt de volgende SMED-kans, bijvoorbeeld een aparte schoonmaakset of een vaste reinigingsprocedure.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “We plannen nu op leverdatum, dus gaan we drie keer per week van zwart naar wit. Met een wiel is dat één keer.”',
      recall: [
        {
          q: 'Een machine maakt tien producten in een vaste volgorde die zich herhaalt, een productwiel. Alle uren voor ombouwen zijn op, en meer uren komen er niet. De directie wil dat elk product vaker aan de beurt komt. Wat helpt?',
          options: ['De series langer maken, zodat er minder tijd aan ombouwen verdwijnt', 'De omstellingen korter maken, zodat er meer rondes in de week passen', 'De voorraad vergroten, zodat een product langer op zijn beurt kan wachten', 'De volgorde loslaten, zodat een product komt als de klant het bestelt'],
          answer: 'De omstellingen korter maken, zodat er meer rondes in de week passen',
          why: 'Het wiel draait zo vaak als de ombouwuren toelaten. Duurt één omstelling korter, dan passen er meer in dezelfde uren en komt elk product vaker langs. De tijd tussen twee beurten heet de EPEI. Langere series zijn goed als je juist meer wilt maken, maar het wiel gaat er trager van draaien.',
        },
        {
          q: 'Een machine maakt tien producten in een vaste volgorde en begint dan weer vooraan. Welke twee dingen bepalen samen hoe lang zo’n ronde mag duren?',
          options: ['De uren voor onderhoud aan de machine en de levertijd', 'De uren voor ombouwen en de voorraad die je wilt houden', 'De uren per ploeg en het aantal operators bij de machine', 'De uren tot de levering en de afstand van machine tot klant'],
          answer: 'De uren voor ombouwen en de voorraad die je wilt houden',
          why: 'Een korte ronde betekent vaak ombouwen, en daar zijn maar beperkt uren voor. Een lange ronde betekent dat je van ieder product veel voorraad nodig hebt tot het weer aan de beurt is. Daartussen kies je. Zo’n vaste ronde heet een productwiel. Onderhoud en ploegen bepalen hoeveel uren er in totaal zijn, niet hoe je ze verdeelt.',
        },
        {
          q: 'Een lijn vult elke week milde, pittige en heel pittige saus. Bij elke wissel maak je de lijn schoon. Een restje mild in pittig proeft niemand, een restje pittig in mild wel. Welke vaste volgorde kost de minste schoonmaaktijd?',
          options: ['Mild, heel pittig, pittig, en dan weer mild', 'Heel pittig, pittig, mild, en dan weer heel pittig', 'Mild, pittig, heel pittig, en dan weer mild', 'De volgorde maakt niet uit: drie wissels per week'],
          answer: 'Mild, pittig, heel pittig, en dan weer mild',
          why: 'Van mild naar pittiger is een korte schoonmaak genoeg. Nu ga je maar één keer per week terug, van heel pittig naar mild. In de andere volgordes ga je twee keer terug naar milder, en dat is twee keer lang schoonmaken.',
        },
        {
          q: 'Een machine maakt elke week zes kleuren verf in een vaste volgorde. Van paars verkoopt de fabriek maar 40 blikken per week, en ombouwen naar paars kost twee uur. Klanten willen paars wel meteen mee kunnen nemen. Hoe plan je paars in?',
          options: ['Om de week 80 blikken, met wat meer voorraad', '40 blikken per week, net als bij de andere kleuren', 'Eén keer per jaar 2.000 blikken, en die opslaan', 'Pas ombouwen als een klant om paars vraagt'],
          answer: 'Om de week 80 blikken, met wat meer voorraad',
          why: 'Zo ben je maar half zo vaak twee uur kwijt, en ligt er genoeg voor de week ertussen. Elke week kan ook, maar dat kost veel ombouwtijd voor weinig blikken. Een jaar voorraad is geld en ruimte die vastzit, en op bestelling laat je de klant wachten.',
        },
        {
          q: 'EPEI is de tijd waarin een machine al haar producten één keer heeft gemaakt. Je maakt die tijd korter, bij dezelfde vraag van klanten. Wat gebeurt er?',
          options: ['Je krijgt kleinere series, minder voorraad en minder omstellingen', 'Je krijgt kleinere series, minder voorraad, en je bouwt vaker om', 'De voorraad stijgt, want je bouwt vaker om en maakt kleinere series', 'Je krijgt grotere series en minder omstellingen, met minder voorraad'],
          answer: 'Je krijgt kleinere series, minder voorraad, en je bouwt vaker om',
          why: 'Komt elk product vaker aan de beurt, dan hoeft een serie maar kort mee te gaan tot de volgende keer. Je maakt er dus minder en legt minder neer. Daar staat tegenover dat je vaker ombouwt. Maak de omstelling daarom eerst korter, anders gaat er productietijd verloren.',
        },
        {
          q: 'Een planner wil de vaste volgorde van producten op een machine loslaten en puur op de leverdata van klanten plannen, om flexibeler te zijn. Wat krijgt de fabriek meestal?',
          options: ['Kleinere series, met minder voorraad en minder omstellingen in totaal', 'Willekeurige volgordes, met meer lange reinigingen tussen producten', 'Dezelfde omsteltijd, in een andere volgorde verdeeld', 'Een kortere ronde langs de producten, omdat orders op leverdatum draaien'],
          answer: 'Willekeurige volgordes, met meer lange reinigingen tussen producten',
          why: 'Leverdata houden geen rekening met schoonmaken, dus komt een donkere kleur vóór een lichte en keren de lange reinigingen terug. Een vaste volgorde, een productwiel, houdt de korte wissels bij elkaar.',
        },
      ],
      practice: [
        {
          q: 'Eén machine maakt om de beurt tien verschillende producten. De planner gebruikt daarbij deze woorden. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['EPEI', 'De tijd tot alle producten één keer zijn gemaakt'],
            ['Productwiel', 'De vaste volgorde waarin de producten terugkomen'],
            ['Hardloper', 'Een product dat veel verkoopt en elke ronde wordt gemaakt'],
            ['Omstelmatrix', 'Een tabel met de ombouwtijd van elk product naar elk ander'],
          ],
          why: 'Met de tabel kies je een volgorde met weinig ombouwtijd: het wiel. Daaruit volgt hoe lang een ronde duurt, de EPEI. Hoe korter die is, hoe minder voorraad je nodig hebt. Producten die weinig verkopen, slaan soms een ronde over.',
        },
        {
          q: 'Je ontwerpt een productwiel: de vaste volgorde waarin een machine haar producten steeds opnieuw maakt. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: ['Kies de volgorde met het minste ombouwwerk', 'Bepaal hoeveel van zulke rondes er per week passen', 'Maak elke serie groot genoeg tot de volgende ronde', 'Zet die series in het rooster, met tijd vrij voor storingen'],
          why: 'De volgorde bepaalt hoeveel ombouwtijd één ronde kost. Daarmee weet je hoe vaak het wiel per week rond kan, en dus hoe lang elke serie moet meegaan. De vrije tijd in het rooster zorgt dat één storing niet het hele wiel opschuift.',
        },
      ],
      situation: {
        scene: 'Je bent bij een verffabriek. De planner plant op leverdatum, dus de kleuren komen in willekeurige volgorde langs. Reinigen kost een kwart van de tijd op de menglijn, en toch komen orders te laat.',
        ask: 'Wat stel je voor, en hoe krijg je de planner mee?',
        model: 'Kunnen we samen een omstelmatrix maken: hoe lang duurt reinigen van elke kleur naar elke andere? Dan zien we welke volgorde het kortst is, van licht naar donker. Met een vast wiel van bijvoorbeeld een week komt elke grote kleur elke ronde langs en de kleine om de ronde, met wat voorraad. We spreken af wanneer een spoedorder het wiel mag breken, zodat jij nog steeds kunt ingrijpen.',
        rubric: [
          'Stelt een omstelmatrix voor om de volgorde te kiezen',
          'Stelt een vast productwiel voor met hardlopers en langzaamlopers',
          'Houdt rekening met de planner door spoedregels af te spreken',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit wat een productwiel is, en hoe EPEI en omstelvolgorde samenhangen.',
      terms: [
        { term: 'EPEI', def: 'Every part every interval: hoe vaak elk product langskomt op een machine.' },
        { term: 'Productwiel', def: 'Een vaste, steeds herhaalde volgorde van producten op een gedeelde machine.' },
        { term: 'Volgordeafhankelijke omstelling', def: 'Een omstelling waarvan de tijd afhangt van welk product ervoor en erna komt.' },
        { term: 'Omstelmatrix', def: 'Een tabel met de omsteltijd van elk product naar elk ander product.' },
      ],
    },
  ],
};

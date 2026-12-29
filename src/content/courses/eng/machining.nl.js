// eng.machining (NL): Verspanen: draaien, frezen, boren, slijpen, CNC, snijwaarden, gereedschap, opspanning, kwaliteit.
export default {
  lessons: [
    {
      id: 'eng.machining.processes',
      gist: 'Draaien maakt ronde delen, frezen vlakken en sleuven, boren gaten; slijpen haalt ±0,005 mm of beter, maar is traag en alleen voor waar het moet.',
      film: 'eng.machining.processes',
      title: 'Draaien, frezen, boren, slijpen',
      pre: [
        {
          q: 'Je hebt een ronde stalen as nodig met twee kragen (plekken waar de diameter een stap omhoog of omlaag maakt) en een groef rondom. Welke machine maakt die uit een ruwe staaf?',
          options: ['Een freesmachine', 'Een kolomboormachine', 'Een draaibank', 'Een rondslijpmachine'],
          answer: 'Een draaibank',
          why: 'Ronde delen komen van draaien op een draaibank: het werkstuk draait en een stilstaande beitel geeft het vorm. Een freesmachine laat juist het gereedschap draaien, een kolomboormachine maakt alleen gaten, en een rondslijpmachine haalt alleen het laatste beetje van een as die al rond is.',
        },
      ],
      parts: [
        {
          id: 'turn',
          title: 'Verspanen en draaien',
          teach: [
            'Verspanen betekent een onderdeel maken door materiaal weg te snijden in kleine krulletjes, de spanen (chips), tot de vorm van de tekening overblijft. Je begint met een staaf, plaat of gietstuk dat te groot is.\n\nHet is het omgekeerde van gieten of spuitgieten, waar je materiaal in een vorm duwt. Verspanen is nauwkeurig en flexibel, maar elke gram die eraf gaat kost machinetijd en wordt schroot.',
            'Draaien, op een draaibank (lathe): het werkstuk draait en een stilstaande beitel (cutting tool), het snijgereedschap, beweegt erlangs. Zo maak je ronde vormen: assen, bussen (korte buisjes), flenzen (ronde schijven met boutgaten), schroefdraad, groeven en boringen (nauwkeurige gaten in het midden).\n\nOp de vloer hoor je een gelijkmatig gesis en zie je spanen wegvliegen. Veel moderne draaibanken hebben ook aangedreven gereedschap: kleine frezen en boren met een eigen motor, voor een vlak of een dwarsgat (een gat dwars door het werkstuk) zonder naar een andere machine te gaan.',
          ],
          why: [
            'Een snijkant kan alleen materiaal wegschillen, nooit bijmaken. Je begint dus altijd te groot, en alles wat eraf gaat kost tijd en eindigt als spaan.',
            'Draait het werkstuk om zijn eigen as en staat de beitel stil, dan haalt de beitel rondom overal evenveel weg. Daardoor komt er altijd een rond deel uit.',
          ],
          simpler: [
            'Denk aan iemand die een houten eend snijdt uit een blok. Alles wat geen eend is, valt als krullen op de grond. Bij verspanen begin je ook te groot en snijd je weg wat niet bij het onderdeel hoort.',
            'Denk aan een pottenbakker bij een draaiende schijf. De klei draait en de hand blijft er stil tegenaan staan. Daardoor wordt het werkstuk altijd rond. Een draaibank doet dit met metaal, met een stalen beitel in plaats van een hand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mill',
          title: 'Frezen',
          teach: [
            'Frezen: het gereedschap draait en het werkstuk, vastgezet op de tafel, beweegt eronder. Zo maak je vlakken, kamers (uitsparingen), sleuven en contouren (gebogen omtrekken).\n\nEen typische gefreesde sleuf is een spiebaan: een sleuf in de as waar een spie, een stalen blokje, in valt, zodat een tandwiel of poelie met de as meedraait. Een gewone freesmachine beweegt in drie richtingen, de assen: links-rechts (X), voor-achter (Y), op-neer (Z). Vijfassige machines kantelen ook het werkstuk of de gereedschapskop, voor vormen als pompwaaiers (schoepenwielen).',
          ],
          why: [
            'Een draaiende frees snijdt alleen waar hij het werkstuk raakt. De vorm hangt dus af van hoe het werkstuk eronder schuift: in een rechte lijn geeft dat een vlak of een sleuf.',
          ],
          simpler: [
            'Denk aan een grasmaaier. Het mes draait en jij duwt de maaier langs het gras. Duw je recht, dan komt er een rechte baan; duw je in een boog, dan een boog. Een freesmachine doet dat met metaal, met veel meer kracht.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drill',
          title: 'Boren',
          teach: [
            'Boren: een draaiende boor maakt ronde gaten, meestal op een freesmachine. Een geboord gat wordt een paar honderdsten tot een tiende millimeter te groot.\n\nVoor een nauwkeurig gat boor je iets te klein en ga je erdoor met een ruimer: een gereedschap dat de laatste 0,1 tot 0,3 mm weghaalt. Voor schroefdraad gebruik je een tap, een snijdend schroefje. Gaten dieper dan zo’n vijf keer de diameter worden traag en riskant: spanen lopen vast en boren breken.',
          ],
          why: [
            'In een diep gat kunnen de spanen er niet uit. Ze stapelen zich op, de boor wordt heet en loopt vast. Hoe dieper het gat in verhouding tot de diameter, hoe groter dat probleem.',
          ],
          simpler: [
            'Denk aan een gootsteen met een afvoer vol haren. Het water kan niet weg en blijft staan. In een diep gat kunnen de spanen er ook niet uit: ze blijven zitten, en de boor loopt vast.',
          ],
          ask: ['r0'],
        },
        {
          id: 'grind',
          title: 'Slijpen',
          teach: [
            'Slijpen: een snel draaiende slijpschijf, van harde korrels zoals heel fijn schuurpapier, haalt piepkleine beetjes weg. Zo haal je een nauwe tolerantie, hoeveel de maat van de tekening mag afwijken, en een fijn oppervlak, ook op gehard staal (door warmtebehandeling heel hard gemaakt), waar gewoon gereedschap snel op slijt.\n\nDraaien haalt zo’n ±0,02 mm; slijpen ±0,005 mm of beter. Slijpen is traag en vraagt een eigen machine, dus je slijpt alleen waar de tekening het eist, zoals lagerzittingen: de diameters waar een kogellager op zit.',
          ],
          why: [
            'Een slijpschijf haalt met heel veel kleine korrels telkens een minuscuul beetje weg, zonder grote krachten. Daardoor werkt hij heel nauwkeurig en kan hij ook hard staal aan.',
          ],
          simpler: [
            'Denk aan een nagelvijl: met kleine halen haal je een heel dun laagje weg. Het gaat langzaam, maar je krijgt een glad en precies randje. Zo werkt slijpen op metaal, ook op staal dat hard is.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'route',
          title: 'Een as in route',
          example: {
            kind: 'worked',
            text: 'Een uitgaande as van een tandwielkast. De routing, de lijst met stappen en machines: een stalen staaf van Ø55 mm (55 mm diameter) op lengte zagen (1 minuut). Op een CNC-draaibank, een computergestuurde draaibank, naar Ø50 draaien met kragen, met 0,2 mm extra op de lagerzitting van Ø35 om later te slijpen (6 minuten). Een spiebaan van 10 mm breed frezen (3 minuten).\n\nHarden bij een externe harderij, die het staal verhit en snel afkoelt zodat het hard wordt (3 dagen). De lagerzitting slijpen naar Ø35 k6, een standaard maatklasse die 16 µm toestaat, oftewel 0,016 mm (4 minuten).\n\nBewerkingstijd: 14 minuten. Doorlooptijd, de kalendertijd van start tot klaar: zo’n 6 dagen, bijna allemaal harden, transport en wachten.',
          },
          film: true,
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “We draaien hem, frezen de spiebaan, sturen hem weg om te harden, en dan slijpen we de lagerzittingen. Het slijpen is vier minuten, de harderij drie dagen.”',
      recall: [
        {
          q: 'Een collega kijkt naar een tekening en zegt: “Dat gat is maar een paar centimeter diep, dus dat boren we zo.” Wat wil je weten voor je het daarmee eens bent?',
          options: [
            'Het materiaal, want in een zacht metaal doet de diepte er amper toe',
            'De diameter, want diepte moet je afzetten tegen de dikte van de boor',
            'De machine, want een stijve spindel voorkomt dat de spanen vastlopen',
            'De tolerantie, want een krappe maat laat boren diep in het gat breken',
          ],
          answer: 'De diameter, want diepte moet je afzetten tegen de dikte van de boor',
          hint: 'Stel je voor hoe de spanen langs de boor naar buiten moeten. Wat bepaalt hoe lastig die weg is?',
          why: 'Diepte tel je ten opzichte van de diameter: een paar centimeter is ondiep voor een dikke boor en diep voor een dunne. Voorbij ongeveer vijf keer de diameter lopen de spanen vast en breken boren.',
        },
        {
          q: 'Een as krijgt een spiebaan: een rechte sleuf waarin een blokje metaal (de spie) past, zodat een wiel niet kan doordraaien. Met welk proces maak je die sleuf?',
          options: ['Frezen, met een draaiend gereedschap', 'Draaien, met een ronddraaiende as', 'Ruimen, met een pen in een gat', 'Slijpen, met een draaiende steen'],
          answer: 'Frezen, met een draaiend gereedschap',
          why: 'Een frees is een draaiend gereedschap dat over een stilliggend werkstuk schuift, en zo ontstaat een rechte sleuf. Draaien maakt alles rondom rond, en ruimen maakt een bestaand gat alleen nauwkeuriger.',
        },
        {
          q: 'Op een as moet een lager komen. De plek waar dat lager op komt, is hard gemaakt en mag maar 0,005 mm van de maat afwijken. Met welk proces werk je die plek af?',
          options: ['Boren', 'Voordraaien', 'Zagen', 'Slijpen'],
          answer: 'Slijpen',
          why: 'Een slijpsteen haalt heel dunne laagjes weg, ook van hard staal. Zo haal je een maat van een paar duizendsten van een millimeter. Draaien, zagen en boren halen veel meer tegelijk weg en zijn daar te grof voor.',
        },
        {
          q: 'Op een draaibank maak je van een ruwe staaf een nette ronde as. Dat heet draaien. Wat draait er dan rond?',
          hint: 'Denk aan een pottenbakker. Zoek op de draaibank wat de rol van de klei heeft en wat die van de hand.',
          options: ['Het gereedschap', 'Het werkstuk', 'Allebei', 'De tafel'],
          answer: 'Het werkstuk',
          why: 'Het werkstuk draait en de beitel schuift er rustig langs. Daardoor wordt het vanzelf rond. Bij frezen is het andersom: daar draait het gereedschap en kun je ook platte vlakken maken.',
        },
        {
          q: 'Een asstekening vraagt maar ±0,1 mm op de hoofddiameter en heeft geen lagerzitting. Een collega wil hem voor de zekerheid laten slijpen. Wat zeg je?',
          options: ['Slijpen is nauwkeuriger, dus voor de zekerheid slijp je de hele as', 'Slijpen kan alleen op assen die eerst gehard zijn', 'Draaien haalt die tolerantie al; slijpen kost alleen tijd en geld', 'Slijpen gaat sneller dan draaien en bespaart dus machinetijd'],
          answer: 'Draaien haalt die tolerantie al; slijpen kost alleen tijd en geld',
          why: 'Draaien haalt ongeveer ±0,02 mm, ruim binnen ±0,1. Slijpen is traag en heeft een eigen machine nodig, dus je gebruikt het alleen waar de tekening het eist.',
        },
      ],
      practice: [
        {
          q: 'Een werkplaats kan een stuk metaal op vier manieren bewerken. Wat maak je vooral met elk?',
          kind: 'match',
          pairs: [
            ['Draaien', 'Ronde delen zoals assen en bussen'],
            ['Frezen', 'Vlakken, sleuven en kamers'],
            ['Boren', 'Ronde gaten'],
            ['Slijpen', 'Heel nauwe maten, ook in hard staal'],
          ],
          why: 'Draait het werkstuk, dan wordt het rond. Draait het gereedschap en schuift het opzij, dan krijg je een vlak of sleuf. Een boor gaat recht naar beneden en maakt een gat. Een slijpsteen haalt heel weinig weg, dus daarmee haal je de nauwste maten.',
        },
        {
          q: 'Een stalen bus moet een gehard, nauwkeurig lagergat krijgen. Zet de route in een verstandige volgorde.',
          kind: 'order',
          items: ['Zaag de staaf op lengte', 'Draai de bus op maat, met een beetje extra in het gat', 'Laat hem harden', 'Slijp het gat op eindmaat'],
          why: 'Slijpen kan ook op gehard staal en haalt de nauwste maat, dus het komt als laatste. Voor het harden laat je een beetje extra staan om weg te slijpen.',
        },
      ],
      situation: {
        scene: 'Je bent bij een verspaningsbedrijf. Verkoop klaagt dat een standaardas drie weken levertijd heeft, terwijl de bewerkingstijd maar 14 minuten is. De productiemanager zegt dat de machines vol zitten.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we de routing doorlopen: welke stappen, welke machines, en wat gebeurt er tussendoor? Hoeveel van die drie weken is het externe harden, plus het transport en wachten eromheen? En met welke seriegrootte, het aantal stuks dat in één keer gemaakt wordt, draaien we per stap? Een serie van 200 die bij elke machine wacht, voegt dagen toe zonder dat iemand het merkt.',
        rubric: [
          'Vraagt naar de volledige routing, stap voor stap',
          'Vraagt naar uitbestede stappen en het wachten eromheen',
          'Vraagt naar seriegroottes tussen de stappen',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit welk verspaningsproces welke vorm maakt, en waarom slijpen extra kost.',
      terms: [
        { term: 'Draaien', def: 'Het werkstuk draait tegen een stilstaande beitel; maakt ronde delen. Gebeurt op een draaibank. In gewone taal ook: ronddraaien, of iets laten lopen, zoals een simulatie.' },
        { term: 'Frezen', def: 'Een draaiend gereedschap snijdt in een werkstuk dat eronder beweegt; maakt vlakken, kamers en sleuven. ‘Frezen’ is ook het meervoud van frees, het gereedschap zelf.' },
        { term: 'Spiebaan', def: 'Een sleuf in een as voor een spie, een stalen blokje, zodat een tandwiel of poelie meedraait.' },
        { term: 'Ruimer', def: 'Gereedschap dat een iets te klein geboord gat op een nauwkeurige maat brengt.' },
        { term: 'Slijpen', def: 'Een slijpschijf haalt piepkleine beetjes weg voor nauwe toleranties en een fijn oppervlak, ook op gehard staal.' },
        { term: 'Tolerantie', def: 'Hoeveel een maat mag afwijken van de tekening, bijvoorbeeld ±0,02 mm.' },
      ],
    },
    {
      id: 'eng.machining.cutting',
      gist: 'Snijsnelheid bepaalt het grootste deel van de warmte en slijtage, dus verhoog eerst voeding en snedediepte en pas daarna de snijsnelheid.',
      film: 'eng.machining.cutting',
      figure: 'eng.machining.lathe',
      title: 'Snijsnelheid, voeding en snedediepte',
      pre: [
        {
          q: 'Je draait een stalen as met een hardmetalen wisselplaat, een snijpuntje van heel hard materiaal dat goed tegen hitte kan. Een wandelaar haalt zo’n 80 meter per minuut. Hoe snel gaat het staal ongeveer langs het puntje?',
          options: ['Zo’n 2 m/min', 'Zo’n 20 m/min', 'Zo’n 200 m/min', 'Zo’n 2.000 m/min'],
          answer: 'Zo’n 200 m/min',
          why: 'Hardmetaal in staal draait ruwweg op 150 tot 300 meter per minuut, het tempo van een hardloper. Veel langzamer kan ook, maar dan verdien je de dure plaat niet terug. Veel sneller verbrandt de snijkant. Dit heet de snijsnelheid.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Snijsnelheid en toerental',
          teach: [
            'Snijsnelheid (Vc, in meter per minuut) is hoe snel de snijkant door het materiaal gaat. Gereedschap en materiaal bepalen hem.\n\nMeestal snij je met een hardmetalen wisselplaat: een klein, vervangbaar puntje van heel hard wolfraamcarbide, vastgeklemd in een houder. Hardmetaal draait 150 tot 300 m/min in staal, 100 tot 200 in rvs, 300 tot 1.000 of meer in aluminium, 40 tot 80 in titanium. Ouder gereedschap van HSS (snelstaal) gaat zo’n 30 in staal.',
            'Het toerental n, in omwentelingen per minuut, volgt uit de diameter D in mm: n = Vc × 1.000 / (π × D). Een werkstuk van Ø50 (50 mm diameter) op 200 m/min vraagt 200.000 / 157 = 1.273 omw/min.\n\nEen kleinere diameter vraagt meer toeren voor dezelfde snijsnelheid. Daarom hoor je een draaibank optoeren als de beitel naar het midden gaat: de besturing houdt Vc gelijk, tot een ingesteld maximumtoerental.',
          ],
          why: [
            'Het materiaal schuurt met die snelheid langs de snijkant. Hoe sneller, hoe meer wrijving en warmte, dus de goede snelheid hangt af van wat je snijdt en waarmee.',
            'Een werkstuk legt per omwenteling zijn omtrek af, en die is kleiner bij een kleinere diameter. Voor dezelfde snelheid langs de snijkant moet een dun werkstuk dus vaker ronddraaien.',
          ],
          simpler: [
            'Denk aan je handen tegen elkaar wrijven. Wrijf je langzaam, dan blijven ze koel; wrijf je snel, dan worden ze heet. Bij de snijkant is het net zo: sneller door het metaal betekent meer warmte.',
            'Denk aan een grote en een kleine draaimolen waarbij je even hard langs de rand wilt razen. Op de kleine draai je vaker rond, want elk rondje is korter. Zo heeft een dun werkstuk meer toeren nodig.',
          ],
          ask: ['r0'],
        },
        {
          id: 'feed',
          title: 'Voeding en snedediepte',
          teach: [
            'Voeding is hoe ver het gereedschap opschuift terwijl het snijdt. Bij draaien in mm per omwenteling (f, zeg 0,25). Bij frezen in mm per tand van de frees (fz, zeg 0,1), dus tafelvoeding in mm/min = fz × aantal tanden × toerental.\n\nSnedediepte (ap) is hoe diep het gereedschap erin gaat, in mm. Het weggehaalde metaal per minuut, in cm³, is Vc (m/min) × ap (mm) × f (mm). Alle drie verhogen dat volume even sterk, maar de snijsnelheid bepaalt ook het meeste van de warmte en de slijtage.',
          ],
          why: [
            'Het gereedschap neemt per omwenteling een stukje op en laat een spoor achter. Hoe verder het opschuift, hoe breder en dieper dat spoor, en hoe ruwer het oppervlak.',
          ],
          simpler: [
            'Denk aan een boer die een veld ploegt. De ploeg gaat diep de grond in en schuift per rondje een stuk op. Meer van allebei verzet veel grond, maar wijd uit elkaar liggende voren zijn grof.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trade',
          title: 'Sneller of langer meegaan',
          teach: [
            'Tijd voor één draaisnede = lengte / (f × n). Een hogere snijsnelheid maakt de cyclustijd korter, maar sloopt de standtijd, hoe lang een snijkant meegaat. Vuistregel bij hardmetaal: 20% sneller halveert die ruwweg. Meer voeding kost minder standtijd, maar geeft een ruwer oppervlak.\n\nDus verhogen engineers eerst voeding en snedediepte, dan pas de snijsnelheid. Voorbewerken haalt het meeste metaal weg; een aparte, rustigere nabewerkingssnede geeft de eindmaat en het oppervlak.',
          ],
          why: [
            'Een snijkant slijt van warmte. Een hogere snijsnelheid maakt veel meer warmte per snede, terwijl meer voeding vooral een dikkere spaan geeft. Daarom kost snelheid veel meer standtijd dan voeding.',
          ],
          simpler: [
            'Denk aan een auto die je steeds op vol gas laat rijden. Hij is eerder thuis, maar de banden en de motor zijn veel sneller op. Zo kost een hogere snijsnelheid veel standtijd; meer voeding kost veel minder.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'floor',
          title: 'Luisteren naar de snede',
          teach: [
            'Op de vloer klinkt een goede snede als een gelijkmatig gesis. Een hoog gejank of gegil is chatter: trilling die een golvend oppervlak achterlaat. Spanen horen te breken in korte krulletjes, in de vorm van een 6 of een 9; lange slierten wikkelen zich om het werkstuk.\n\nEngineers steggelen over de waarden uit de catalogus van de gereedschapsleverancier tegenover “wat altijd werkte”. Goede vraag: wie heeft de huidige waarden bepaald, en wanneer zijn ze voor het laatst getest?',
          ],
          why: [
            'Trilling in snijkant en werkstuk komt als geluid naar buiten en laat een golfpatroon achter. Een goede snede loopt rustig, dus hoor en zie je aan geluid en spanen of het proces klopt.',
          ],
          simpler: [
            'Denk aan een fietsketting. Loopt hij goed, dan hoor je een zacht gezoem; schuurt of piept hij, dan weet je dat er iets mis is. Zo luistert een insteller naar de snede: gelijkmatig gesis is goed, gejank niet.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'pass',
          title: 'Voordraaien van een as',
          example: {
            kind: 'worked',
            text: 'Voordraaien van een as Ø60 over 200 mm in C45 (een gangbaar middelhard koolstofstaal) met een hardmetalen wisselplaat, Vc 220 m/min, f 0,3 mm/omw. n = 220.000 / (π × 60) = 220.000 / 188,5 = 1.167 omw/min. Voedingssnelheid (feed rate), de afstand die de beitel per minuut aflegt: 0,3 × 1.167 = 350 mm/min. Tijd per snede = 200 / 350 = 0,57 min, 34 seconden.\n\nVerhoog de voeding bij het voordraaien naar 0,4: 467 mm/min, 26 seconden, zo’n 8,6 seconden winst per snede. Met 3 voorbewerkingssneden per stuk (voor het gemak elk met deze zelfde tijd gerekend) en 5.000 stuks per jaar is dat zo’n 36 uur machinetijd per jaar.\n\nDe nabewerkingssnede blijft op 0,15 mm/omw voor het oppervlak.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Draai de snijsnelheid niet op, dan vreet je alleen maar wisselplaten. Geef meer voeding op het voordraaien en laat de nabewerking met rust.”',
      recall: [
        {
          q: 'Een beitel draait een staaf af en beweegt naar het midden, terwijl de snijsnelheid gelijk blijft. Wat doet het toerental van de spil?',
          options: ['Het blijft gelijk', 'Het gaat omlaag', 'Het gaat omhoog', 'Het is niet meer te regelen'],
          answer: 'Het gaat omhoog',
          why: 'Een kleinere diameter heeft een kortere omtrek. Voor dezelfde snelheid langs de snijkant moet de spil dus vaker ronddraaien.',
        },
        {
          q: 'Bij het draaien schuift de beitel bij elke omwenteling een stukje op langs de as: de voeding. Je zet die hoger en laat de rest gelijk. Hoelang duurt de snede dan?',
          options: ['Korter, want de beitel is eerder aan het eind', 'Langer, want de beitel haalt een dikkere spaan weg', 'Even lang, want de as draait nog even snel', 'Dat hangt van de snijsnelheid af, niet van de voeding'],
          answer: 'Korter, want de beitel is eerder aan het eind',
          why: 'De beitel legt dezelfde weg af in grotere stapjes, dus hij is er sneller. Het kost wel iets: de groefjes staan verder uit elkaar, dus het oppervlak wordt ruwer.',
        },
        {
          q: 'Een snijkant slijt vooral door hitte. Je mag bij het draaien één instelling lager zetten om de snijkant veel langer mee te laten gaan. Welke kies je?',
          options: ['De snedediepte: hoe dik de laag is die eraf gaat', 'De snijsnelheid: hoe snel het metaal voorbijkomt', 'De voeding: hoe ver de beitel per omwenteling schuift', 'De snedelengte: hoe ver de beitel langs de as gaat'],
          answer: 'De snijsnelheid: hoe snel het metaal voorbijkomt',
          why: 'Hoe sneller het metaal langs de snijkant gaat, hoe heter die wordt, en heet materiaal slijt snel. De snedediepte en de voeding tellen ook mee, maar veel minder. Daarom draai je bij te veel slijtage eerst de snijsnelheid terug.',
        },
        {
          q: 'Je draait een as en laat de beitel per omwenteling een groter stukje opschuiven. Je verhoogt dus de voeding. Wat gebeurt er met het oppervlak?',
          options: ['Het wordt gladder', 'De spaanvorm verandert, het oppervlak niet', 'Het wordt ruwer', 'Dat hangt van de snijsnelheid af'],
          answer: 'Het wordt ruwer',
          why: 'De beitel laat een fijne schroefgroef achter, zoals een naald op een plaat. Schuift hij verder per omwenteling, dan liggen de groeven verder uit elkaar en worden ze dieper. Daarom kies je voor de laatste snede juist weinig voeding.',
        },
        {
          q: 'Een operator zegt dat zijn snelheid en voeding altijd goed werkten. De catalogus van de leverancier geeft andere waarden. Welke vraag helpt het meest?',
          options: ['Welke operator draait deze waarden al het langst op de machine?', 'Welke waarden zijn het goedkoopst voor deze snijkant?', 'Welke machine van de leverancier is het nieuwst?', 'Wie koos die waarden, en wanneer zijn ze nog getest?'],
          answer: 'Wie koos die waarden, en wanneer zijn ze nog getest?',
          why: 'Zonder te weten wie de waarden koos en wanneer ze voor het laatst zijn getest, kun je ze niet vergelijken met de catalogus. De andere vragen zeggen niets over de waarden zelf.',
        },
        {
          q: 'Een draaierij snijdt een as eerst snel en grof. Daarna gaat ze er nog een keer rustig overheen. Waarom doet ze dat in twee keer?',
          options: ['Het gereedschap moet tussendoor afkoelen, anders klopt de maat niet', 'Grof werken haalt snel metaal weg, het rustige werk geeft maat en glad oppervlak', 'Hoe sneller de tweede keer gaat, hoe gladder het oppervlak wordt', 'De eerste keer geeft de goede maat, de tweede keer haalt de spanen weg'],
          answer: 'Grof werken haalt snel metaal weg, het rustige werk geeft maat en glad oppervlak',
          why: 'Voorbewerken draait hard om snel metaal weg te halen en laat een ruw oppervlak achter. Een aparte rustiger slag met lage voeding geeft daarna de eindmaat en het oppervlak, zonder die belasting op het werkstuk.',
        },
      ],
      practice: [
        {
          q: 'Je verandert bij het draaien van een as telkens één ding. Koppel elke verandering aan het gevolg dat het best past.',
          kind: 'match',
          pairs: [
            ['Meer snijsnelheid', 'Veel minder standtijd'],
            ['Meer voeding', 'Een ruwer oppervlak'],
            ['Kleinere diameter bij dezelfde snijsnelheid', 'Een hoger toerental'],
            ['Meer snedediepte', 'Per slag gaat er een dikkere laag af'],
          ],
          why: 'Snel langs de snijkant geeft hitte, dus slijtage. Meer voeding zet de groeven verder uit elkaar. Een dunne as heeft een korte omtrek en moet vaker rond voor dezelfde snelheid. En een diepere snede neemt een dikkere laag mee.',
        },
        {
          q: 'Je hoort en ziet het volgende bij het draaien. Welke dingen wijzen op een probleem met de snede? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een gelijkmatig gesis', 'Een hoog gejank of gegil', 'Spanen die breken in korte krulletjes', 'Lange spaanslierten die om het werkstuk wikkelen', 'Een golvend oppervlak na de snede'],
          answers: ['Een hoog gejank of gegil', 'Lange spaanslierten die om het werkstuk wikkelen', 'Een golvend oppervlak na de snede'],
          why: 'Gejank wijst op trilling, die een golvend oppervlak achterlaat, en lange slierten wijzen op spanen die niet breken. Een gelijkmatig gesis en korte krulletjes horen bij een goede snede.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant met een verspanerij. De productiemanager wil alle snijsnelheden in de werkplaats met 30% verhogen, “om meer uit de machines te halen”.',
        ask: 'Wat vraag je?',
        model: 'Welke machines zijn echt de bottleneck, de stap die de totale output beperkt? De rest versnellen levert geen enkel stuk extra op. En 30% sneller kan de standtijd meer dan halveren, dus meer gereedschapswissels en meer kans op afkeur. Kunnen we de bottleneckmachine pakken, eerst naar voeding en snedediepte kijken, en met de gereedschapsleverancier één artikel testen voordat we iets uitrollen?',
        rubric: [
          'Vraagt waar de bottleneck zit',
          'Benoemt de kosten in standtijd en afkeur van een hogere snijsnelheid',
          'Stelt een gecontroleerde test voor, te beginnen bij voeding en snedediepte',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat snijsnelheid, voeding en snedediepte zijn, en waarom sneller niet altijd goedkoper is.',
      terms: [
        { term: 'Snijsnelheid', def: 'Vc: snelheid van de snijkant door het materiaal, in m/min.' },
        { term: 'Toerental', def: 'Omwentelingen per minuut, uit snijsnelheid en diameter.' },
        { term: 'Voeding', def: 'Hoe ver het gereedschap opschuift per omwenteling (draaien) of per tand (frezen).' },
        { term: 'Snedediepte', def: 'ap: hoe diep het gereedschap in het materiaal snijdt, in mm.' },
        { term: 'Wisselplaat', def: 'Een klein vervangbaar snijpuntje van hardmetaal, vastgeklemd in een houder.' },
        { term: 'Standtijd', def: 'Hoe lang een snijkant meegaat voordat hij gewisseld moet worden.' },
      ],
    },
    {
      id: 'eng.machining.turnfinish',
      gist: 'Theoretische ruwheid is voeding² gedeeld door hoekradius; overhang boven zo’n 3 × D vraagt de losse kop, boven zo’n 6 × D ook een bril.',
      film: 'eng.machining.turnfinish',
      title: 'Nadraaien: ruwheid, spanen en slanke delen',
      pre: [
        {
          q: 'Een as draait rond, en een snijplaatje haalt er bij de laatste, fijne snede een dun laagje af. Wat bepaalt vooral hoe ruw het oppervlak wordt?',
          options: ['Hoe snel de as ronddraait tijdens die laatste snede', 'Hoe ver het plaatje per rondje opschuift en hoe rond zijn punt is', 'Hoe dik het laagje is dat het plaatje in die snede weghaalt', 'Hoe hard het metaal is aan het oppervlak van de as'],
          answer: 'Hoe ver het plaatje per rondje opschuift en hoe rond zijn punt is',
          why: 'De punt van het plaatje laat een fijn schroefspoor achter. Hoe ver het per rondje opschuift (de voeding) is de afstand tussen de groefjes. Hoe ronder de punt, hoe minder diep ze zijn.',
        },
      ],
      parts: [
        {
          id: 'groove',
          title: 'Ruwheid bij nadraaien',
          teach: [
            'Bij nadraaien laat de wisselplaat een spoor achter als de groef in een grammofoonplaat: een fijne schroeflijn. De afstand tussen twee groeven is de voeding per omwenteling.\n\nDe punt van de wisselplaat is afgerond. Die ronding heet de hoekradius, meestal 0,4, 0,8 of 1,2 mm. Een grotere hoekradius maakt de groefjes ondieper, dus het oppervlak gladder. Meer voeding zet de groefjes verder uit elkaar, en maakt ze dieper.\n\nRuwheid geef je op als Ra: de gemiddelde afwijking van de middellijn van het oppervlak, in µm (duizendsten van een millimeter).',
            'De vuistregel uit de vakliteratuur: Ra ≈ f² / (32 × r) × 1.000, met de voeding f in mm/omw, de hoekradius r in mm en Ra in µm. Bij f 0,2 en r 0,8 is dat 0,04 / 25,6 × 1.000 = 1,56 µm.\n\nLet op het kwadraat: halveer je de voeding, dan wordt Ra een kwart. Dit is de theoretische waarde van een scherpe plaat in een stijve opspanning. In de praktijk meet je vaak hoger, tot zo’n twee keer, door slijtage en trilling.',
          ],
          why: [
            'De punt van de plaat trekt een schroeflijn en laat tussen de groeven toppetjes metaal staan. Liggen de groeven verder uit elkaar of is de punt scherper, dan worden die toppetjes hoger.',
            'Een boogje van een cirkel wordt veel hoger naarmate het breder wordt: de hoogte groeit met het kwadraat van de breedte. Daarom telt de voeding kwadratisch mee, en daarom helpt een grotere hoekradius.',
          ],
          simpler: [
            'Denk aan de rijen in een gebreide sjaal. Wijd uit elkaar liggende rijen voelen ruwer dan fijne rijen. Bij nadraaien zijn de groefjes de rijen: hoe verder uit elkaar, hoe ruwer het oppervlak voelt.',
            'Denk aan een knikker die je over een golfplaat rolt. Liggen de golven ver uit elkaar, dan zakt hij diep in elk dal; liggen ze dicht bij elkaar, dan rolt hij bijna recht door. Wijdere groeven geven zo veel diepere dalen.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'chips',
          title: 'Spanen die breken',
          teach: [
            'Op de bovenkant van de wisselplaat zit een vormpje, de spaanbreker, dat de spaan omkrult tot hij breekt. Elke spaanbreker werkt in een venster van voeding en snedediepte; de catalogus tekent dat als een vlakje.\n\nBij nadraaien zit je met weinig voeding en snedediepte vaak onder dat venster: lange slierten die om het werkstuk draaien en het oppervlak krassen. Wat leveranciers aanraden: een wisselplaat met een nabewerkingsspaanbreker, iets meer snedediepte of voeding, of een kleinere hoekradius.',
          ],
          why: [
            'Een spaan breekt pas als hij stevig genoeg omkrult. De spaanbreker krult hem om, maar bij een dunne nabewerkingssnede krult hij te weinig en blijft hij als sliert aan het werkstuk hangen.',
          ],
          simpler: [
            'Denk aan een puntenslijper. Een dikke krul breekt vanzelf af, maar slijp je heel dun, dan komt er een lange sliert uit die niet breekt. Bij nadraaien zijn de spanen dun, dus er ontstaan slierten.',
          ],
          ask: ['r3'],
        },
        {
          id: 'slender',
          title: 'Slanke delen',
          teach: [
            'Een as die ver uit de klauwplaat (chuck) steekt, buigt weg onder de beitel, of gaat trillen. De maat die telt is de slankheid: de uitsteeklengte, hoe ver het deel vrij uitsteekt, gedeeld door de diameter (L/D).\n\nVuistregel van machinebouwers: tot zo’n 3 × D gaat het in de klauwplaat alleen. Daarboven steunt de losse kop het vrije eind met een center. Boven zo’n 6 × D komt er een bril bij: een steun met rollen halverwege.',
          ],
          why: [
            'Een uitstekend deel buigt als een duikplank: hoe langer in verhouding tot de dikte, hoe meer het meegeeft onder de beitel. Daarom zegt de verhouding L/D, niet de lengte alleen, wanneer het deel steun nodig heeft.',
          ],
          simpler: [
            'Denk aan een liniaal die je over de rand van een tafel laat steken. Steekt er weinig uit, dan blijft hij stijf; steekt er veel uit, dan veert hij bij een tik. Een lange as buigt zo onder de beitel.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'shaft',
          title: 'Een as op Ra 1,6',
          example: {
            kind: 'faded',
            text: 'Een as van Ø40 in C45 (een gangbaar middelhard staal) moet Ra 1,6 µm halen; zo staat het op tekening. De insteller draait na met een hoekradius van 0,8 mm en een voeding van 0,25 mm/omw.\n\nTheoretisch: 0,25² / (32 × 0,8) × 1.000 = 0,0625 / 25,6 × 1.000 = 2,4 µm. Te ruw, nog voordat er slijtage bij komt. Het team wil marge en mikt theoretisch op de helft van de tekeningwaarde, 0,8 µm, omdat de praktijk tot twee keer hoger kan uitkomen.',
            ask: 'Welke voeding geeft met deze hoekradius theoretisch 0,8 µm? Reken f terug uit de formule.',
            reveal: 'f = √(Ra × 32 × r / 1.000) = √(0,8 × 32 × 0,8 / 1.000) = √0,02048 = 0,143, dus zo’n 0,14 mm/omw. Controle: 0,14² / 25,6 × 1.000 = 0,77 µm. De nabewerking duurt daardoor 0,25 / 0,14 = 1,8 keer zo lang.\n\nAlternatief: een hoekradius van 1,2 mm met een voeding van 0,18 geeft 0,0324 / 38,4 × 1.000 = 0,84 µm. Maar een grotere radius duwt harder tegen het werkstuk. Op deze stijve as kan dat; op een slanke as vraag je om chatter.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Ra 1,6 haal je niet met 0,25 voeding op een radius van 0,8. Pak de 1,2 en ga naar 0,18, die as is stijf genoeg.”',
      recall: [
        {
          q: 'Je draait een as na en wilt een gladder oppervlak. Je kunt twee dingen veranderen: hoeveel de beitel per omwenteling opschuift (voeding) en hoe rond zijn punt is (hoekradius). Wat doe je?',
          options: ['Minder voeding en een grotere hoekradius', 'De voeding omhoog en de punt scherper', 'Minder voeding en een kleinere hoekradius', 'De voeding omhoog en een grote hoekradius'],
          answer: 'Minder voeding en een grotere hoekradius',
          why: 'Minder voeding zet de groefjes dichter bij elkaar en een grotere hoekradius maakt ze ondieper. Allebei geven een gladder oppervlak.',
        },
        {
          lintOk: '"Ra stays the same" is the null answer beside half, quarter and double: what someone says who thinks only the tip radius sets the finish.', q: 'De ruwheid van een gedraaid oppervlak hangt volgens de formule af van de voeding in het kwadraat: drie keer zoveel voeding geeft negen keer zoveel ruwheid. Je halveert de voeding. Wat gebeurt er met de ruwheid?',
          options: ['Die wordt ongeveer de helft', 'Die wordt een kwart', 'Die blijft gelijk', 'Die verdubbelt'],
          answer: 'Die wordt een kwart',
          why: 'De helft maal de helft is een kwart. Een beetje minder voeding maakt het oppervlak dus al een stuk gladder. In het echt haal je de berekende waarde niet helemaal, door slijtage en trilling.',
        },
        {
          q: 'Een as steekt uit de klem van een draaibank. Vuistregel: tot 3 keer zijn dikte kan dat los, daarboven steun je het eind, en boven 6 keer ook het midden. Jouw as is 20 mm dik en steekt 160 mm uit. Wat doe je?',
          options: ['Los laten draaien, want 160 mm is kort genoeg', 'Het eind én het midden steunen', 'De as steviger in de klem zetten', 'De as sneller laten draaien in de draaibank'],
          answer: 'Het eind én het midden steunen',
          why: '160 / 20 = 8 keer de dikte, dus boven de 6. Zonder steun buigt de as weg voor de beitel, trilt hij en wordt hij in het midden dikker. Het eind steun je met de losse kop, het midden met een bril.',
        },
        {
          q: 'Bij de laatste, fijne snede van een as breken de metaalkrullen niet af. Ze worden lange slierten die zich om de as wikkelen. Wat helpt?',
          options: ['De as een stuk langzamer laten draaien, zodat de krullen korter worden', 'Veel meer koelvloeistof gebruiken om de slierten weg te spoelen', 'Het snijplaatje per rondje verder laten opschuiven voor een dikkere krul', 'Een snijplaatje met een rondere punt nemen, zodat de krul meer draait'],
          answer: 'Het snijplaatje per rondje verder laten opschuiven voor een dikkere krul',
          why: 'Een dunne, slappe krul buigt mee en breekt niet. Schuift het plaatje per rondje verder op, of snijd je iets dieper, dan wordt hij dikker en knapt hij. Een plaatje met een spaanbreker doet dat ook bij dunne krullen. Een rondere punt maakt de krul juist dunner.',
        },
        {
          q: 'Volgens de formule wordt een gedraaid oppervlak 1,0 µm ruw. Op het werkstuk meet je 1,8 µm. Wat is de verstandigste reactie?',
          options: ['Vreemd: de formule klopt niet en moet worden vervangen', 'Normaal: de formule rekent met een scherpe plaat zonder trilling', 'Vreemd: het meten ging fout, want ruwer dan de formule kan niet', 'Vreemd: de voeding stond op de machine twee keer zo hoog'],
          answer: 'Normaal: de formule rekent met een scherpe plaat zonder trilling',
          why: 'De formule geeft het beste geval: een scherpe wisselplaat in een stijve opstelling. Slijtage en trilling duwen de echte waarde omhoog, in de praktijk tot ongeveer twee keer de theorie.',
        },
      ],
      practice: [
        {
          q: 'Deze woorden horen bij het nadraaien van een as. Wat is elk?',
          kind: 'match',
          pairs: [
            ['Voeding', 'De afstand tussen twee groeven'],
            ['Hoekradius', 'De afronding van de punt van de wisselplaat'],
            ['Ra', 'De gemiddelde ruwheid van het oppervlak'],
            ['Spaanbreker', 'Een vorm op de plaat die de spaan laat breken'],
          ],
          why: 'Elke omwenteling schuift de beitel één voeding op en laat een groef achter. Een rondere punt maakt die groef ondieper. Samen bepalen ze de ruwheid, en die geef je op met Ra. De spaanbreker heeft een andere taak: hij voorkomt lange slierten.',
        },
        {
          q: 'Een as zit met één kant vast in de draaibank. Hoe langer hij uitsteekt, hoe meer steun hij nodig heeft. Zet de steun in volgorde van een korte naar een lange as.',
          kind: 'order',
          items: ['Alleen de klauwplaat, die de as aan één kant vasthoudt', 'Ook de losse kop, die het vrije eind steunt', 'Daarbij nog een bril, die het midden steunt'],
          why: 'Een korte as is stijf genoeg in de klauwplaat. Boven ongeveer drie keer de diameter buigt het vrije eind weg voor de beitel, dus steun je dat. Boven ongeveer zes keer buigt ook het midden door, en dan komt de bril erbij.',
        },
      ],
      situation: {
        scene: 'Gembawalk bij een toeleverancier van hydrauliek. Op één draaibank gaat 8% van de zuigerstangen (lange, dunne assen) af op ruwheid, vooral in het midden van de stang. De operator heeft de voeding al twee keer verlaagd.',
        ask: 'Wat vraag je?',
        model: 'Hoe ver steekt de stang uit, en hoe dik is hij: steunt de losse kop hem, en staat er een bril? Zit de afkeur echt in het midden, waar hij het meest kan uitbuigen? Zie of hoor je chatter? Als het een slankheidsprobleem is, helpt lager voeden weinig en kost het wel tijd. Dan is betere ondersteuning, of een kleinere hoekradius die minder hard duwt, de eerste test.',
        rubric: [
          'Vraagt naar uitsteeklengte, diameter en ondersteuning',
          'Koppelt de plek van de afkeur aan uitbuigen of trillen van de stang',
          'Ziet dat steeds lager voeden het echte probleem niet oplost',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de ruwheid van een gedraaid deel van de voeding en de hoekradius afhangt, en waarom een lange dunne as extra steun nodig heeft.',
      terms: [
        { term: 'Hoekradius', def: 'De ronding van de punt van een wisselplaat, meestal 0,4, 0,8 of 1,2 mm; groter geeft een gladder oppervlak maar meer kracht op het werkstuk.' },
        { term: 'Spaanbreker', def: 'Een vormpje op de wisselplaat dat de spaan omkrult tot hij breekt, binnen een venster van voeding en snedediepte.' },
        { term: 'Slankheid', def: 'De uitsteeklengte gedeeld door de diameter (L/D); hoe hoger, hoe meer een deel wegbuigt en trilt.' },
        { term: 'Uitsteeklengte', def: 'Hoe ver een werkstuk of gereedschap vrij uitsteekt buiten zijn klem of houder.' },
        { term: 'Losse kop', def: 'Het tegenoverliggende deel van een draaibank dat met een center het vrije eind van een lang werkstuk steunt.' },
        { term: 'Bril', def: 'Een steun met rollen die een lange, slanke as halverwege ondersteunt tijdens het draaien.' },
      ],
    },
    {
      id: 'eng.machining.turncell',
      gist: 'Een draaifreescentrum maakt een deel compleet in één machine en wint van twee machines wanneer afkeur door een tweede opspanning, doorlooptijd of onbemande uren meetellen.',
      film: 'eng.machining.turncell',
      title: 'Draaifreescentra: alles in één opspanning',
      pre: [
        {
          q: 'Een flens wordt gedraaid op een draaibank en krijgt daarna op een freesmachine zijn boutgaten. Er bestaat een machine die allebei kan, maar die is duurder per uur. Waarom kan hij toch lonen?',
          options: ['Het boren van de gaten gaat op zo’n machine veel sneller', 'De flens wordt één keer vastgezet en hoeft niet te wachten', 'De plaats van de gaten hoef je niet meer te programmeren', 'Het gereedschap slijt minder, want het blijft in één machine'],
          answer: 'De flens wordt één keer vastgezet en hoeft niet te wachten',
          why: 'Elke keer dat een stuk opnieuw wordt vastgezet, kost dat tijd en schuift het een beetje. Ook ligt het vaak te wachten op de volgende machine. In één keer vastgezet zitten de gaten recht ten opzichte van het draaiwerk. Het boren zelf duurt even lang, en programmeren blijft nodig.',
        },
      ],
      parts: [
        {
          id: 'cell',
          title: 'Een draaibank die ook freest',
          teach: [
            'Een draaifreescentrum is een CNC-draaibank die ook kan frezen en boren. Het werkstuk draait in de hoofdspil zoals altijd, maar de revolver (turret), de draaiende schijf met gereedschappen, heeft ook aangedreven gereedschap: frezen en boren met een eigen motortje.\n\nZo maakt één machine een as met een vlak, een spiebaan en dwarsgaten, of een flens met een boutgatenpatroon. Dat heet compleetbewerking: van staaf tot klaar onderdeel in één machine.',
          ],
          why: [
            'Een gereedschap met een eigen motor kan ook draaien als de hoofdspil stilstaat. Daardoor kan een draaibank frezen en boren, zodat het werkstuk niet naar een tweede machine hoeft.',
          ],
          simpler: [
            'Denk aan een zakmes met een mes, een schroevendraaier en een tangetje. Je hoeft voor elk klusje niet naar de gereedschapskist. Een draaifreescentrum is zo’n zakmes: draaien, frezen en boren in dezelfde machine.',
          ],
          ask: ['r0'],
        },
        {
          id: 'axes',
          title: 'C-as, Y-as en tegenspil',
          teach: [
            'Twee extra assen maken dat mogelijk. De C-as zet de hoofdspil op een gestuurde hoek stil, of laat hem langzaam meedraaien: zo boor je zes gaten op precies 60° van elkaar. De Y-as beweegt het gereedschap boven of onder het hart, zodat je een vlak of spiebaan recht kunt frezen.\n\nVeel machines hebben ook een tweede spil, de tegenspil (sub-spindle). Die neemt het werkstuk over, zodat de achterkant ook af komt zonder dat iemand het omdraait.',
          ],
          why: [
            'Een gestuurde hoek van de spil en een zijwaartse beweging van het gereedschap geven je plekken rondom het werkstuk. Zonder die twee kan het gereedschap alleen langs het hart bewegen.',
          ],
          simpler: [
            'Denk aan een draaiplateau midden op tafel. Je zet het stil bij het schaaltje waar je bij wilt, en pakt er wat van. De C-as zet het werkstuk op dezelfde manier stil op een hoek, zodat het gereedschap er rondom bij kan.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'night',
          title: 'Onbemand draaien',
          teach: [
            'Onbemand draaien. Een staafaanvoer duwt een staaf van zo’n 3 meter steeds een stukje verder de spil in. De machine maakt een stuk, steekt het af (snijdt het los) en begint aan het volgende. Zo draait hij na de laatste ploeg door, de nacht in.\n\nDat lukt alleen als drie dingen kloppen: de spanen breken kort, zodat er niets vastloopt; de standtijd wordt bewaakt, met zustergereedschap (identieke reservegereedschappen) klaar; en de maat blijft stabiel, of de machine meet hem zelf.',
          ],
          why: [
            'Een machine kan alleen onbemand draaien als niemand hoeft in te grijpen. Daarom moeten materiaalaanvoer, spaanafvoer en gereedschapsslijtage alle drie vanzelf geregeld zijn.',
          ],
          simpler: [
            'Denk aan een broodbakmachine die je ’s avonds vult en ’s nachts laat draaien. Deeg, tijd en warmte moeten vooraf kloppen, anders staat er ’s ochtends een mislukt brood. Onbemand draaien vraagt dat alles vooraf is geregeld.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'wins',
          title: 'Wanneer wint de complete machine',
          teach: [
            'Wanneer wint één complete machine van twee eenvoudige? Het uurtarief (kosten per machine-uur) van een draaifreescentrum ligt flink hoger, en programmeren en omstellen zijn ingewikkelder. Hij wint als de tweede opspanning afkeur geeft op de positie tussen draai- en freeswerk, als de doorlooptijd telt, of als onbemande uren de kosten per uur omlaag halen.\n\nGoede vragen: hoeveel uur per week draait hij onbemand? Wat kost de tweede opspanning nu aan wachten en afkeur? Hoeveel capaciteit gaat op aan omstellen?',
          ],
          why: [
            'Een complete machine kost per uur meer. Daar staat tegenover dat elke overdracht tussen twee machines wachttijd, omstellen en een nieuwe opspanning kost, en dat staat niet in het uurtarief.',
          ],
          simpler: [
            'Denk aan een verhuizing waarbij je kiest tussen meerdere ritten met kleine busjes of de grote verhuiswagen. De wagen is zelf duurder, maar je bespaart het heen-en-weer, het wachten en de kans dat er iets zoekraakt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flange',
          title: 'Een flens: een of twee machines',
          example: {
            kind: 'faded',
            text: 'Een flens van Ø80 gaat nu over twee machines: 4,0 minuten op een CNC-draaibank à €70 per uur, en 3,0 minuten op een CNC-freesmachine à €80 per uur (aangenomen uurtarieven). Dat is 4,0 / 60 × 70 + 3,0 / 60 × 80 = €4,67 + €4,00 = €8,67 machinekosten per stuk.\n\nEen draaifreescentrum maakt hem compleet in 6,0 minuten. Neem aan dat het bemande uurtarief €120 is. Dan kost hij 6,0 / 60 × 120 = €12,00 per stuk: duurder.',
            ask: 'Bij welk uurtarief kost het draaifreescentrum per stuk evenveel als de twee machines samen? En wat zegt dat over onbemande uren?',
            reveal: '€8,67 per stuk gedeeld door 6,0 minuten, maal 60: €86,70 per uur. Bemand, à €120, verliest hij op machinekosten.\n\nHij wint als een flink deel van de uren onbemand is, zonder operator in het tarief, of als de tweede opspanning nu echt geld kost: afkeur op de positie van de gaten, een extra omstelling per order, en dagen wachten tussen de machines. Reken die mee voordat je de investering goedkeurt of afwijst.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Op uurtarief verliest hij altijd. Je koopt hem voor de nachten met de staafaanvoer, en omdat de gaten dan eindelijk goed zitten ten opzichte van de draaimaat.”',
      recall: [
        {
          q: 'Een bedrijf wil gaten dwars door het hart van een as boren, zonder de as naar een freesmachine te brengen. Zijn draaibank kan de spil al onder elke gewenste hoek stilzetten. Wat mist de machine nog?',
          hint: 'Denk aan een gat dwars in de zijkant. Een draaibeitel kan dat niet maken: wat ontbreekt een gewone draaibank dan?',
          options: ['Een tweede spil die de as van de eerste overneemt', 'Een aanvoer die de staaf telkens verder naar voren schuift', 'Een houder waarin boren en frezen zelf ronddraaien', 'Een extra as die het gereedschap naast het hart laat werken'],
          answer: 'Een houder waarin boren en frezen zelf ronddraaien',
          why: 'Een boor moet zelf draaien om te snijden, en bij een dwarsgat staat de as stil. Daarvoor is er aangedreven gereedschap, met een eigen motor. Een extra as (de Y-as) heb je nodig als je naast het hart wilt werken, een tweede spil als de achterkant ook af moet.',
        },
        {
          q: 'Een draaibank heeft ook een boor met een eigen motor. Er moet een gat in de zijkant van een ronde as, op één vaste plek. Wat doet de C-as van de machine daarbij?',
          options: ['Hij beweegt de boor zijwaarts langs de as', 'Hij zet de spil stil op precies de goede hoek', 'Hij schuift een nieuw stuk staaf de spil in', 'Hij klemt het werkstuk steviger vast in de spil'],
          answer: 'Hij zet de spil stil op precies de goede hoek',
          why: 'Tijdens het draaien gaat de spil snel rond, en dan kun je geen gat in de zijkant boren. De C-as zet de spil stil op de goede hoek. Voor een tweede gat draait hij de as een stukje verder.',
        },
        {
          q: 'Een werkplaats wil een draaibank ’s nachts laten doorwerken zonder dat er iemand bij is. Wat moet daarvoor geregeld zijn?',
          options: ['De stukken moeten sneller klaar zijn, zodat de nacht genoeg oplevert', 'De machine moet sneller snijden dan overdag, zodat de serie op tijd af is', 'Het programma moet voor de producten van die nacht hetzelfde zijn', 'Nieuw materiaal schuift zelf aan, en bot gereedschap wordt op tijd vervangen'],
          answer: 'Nieuw materiaal schuift zelf aan, en bot gereedschap wordt op tijd vervangen',
          why: '’s Nachts kan niemand een staaf aanvoeren of een botte snijkant opmerken. De machine moet dat zelf doen. Ook moeten de metaalkrullen kort blijven, anders lopen ze vast. Sneller snijden maakt gereedschap juist eerder bot.',
        },
        {
          q: 'Flenzen worden nu op de ene machine gedraaid en op een andere gefreesd. Eén machine die allebei kan, is per uur veel duurder en snijdt niet sneller. ’s Nachts zonder operator draaien kan niet. Welke vraag beslist of hij loont?',
          options: ['Wat kost het overzetten nu aan wachten en afkeur?', 'Hoeveel onbemande uren draait hij straks per week?', 'Hoeveel minuten snijtijd scheelt hij per flens?', 'Hoeveel stuks gereedschap passen er in de houder?'],
          answer: 'Wat kost het overzetten nu aan wachten en afkeur?',
          why: 'De duurdere machine kan hier maar op één plek geld terugverdienen: het overzetten vervalt, met het wachten en de stukken die daarna scheef vastzitten. Onbemande uren zijn vaak een sterke reden, maar kunnen hier niet. De snijtijd blijft gelijk en plaats voor gereedschap levert op zichzelf niets op.',
        },
        {
          q: 'Een werkstuk moet ook aan de achterkant bewerkt worden, zonder dat iemand het met de hand omdraait. Wat heeft de machine nodig?',
          options: ['Een C-as, want die draait het werkstuk om', 'Een grotere revolver met meer aangedreven gereedschap', 'Een tegenspil die het werkstuk overneemt', 'Een staafaanvoer die de staaf verder duwt'],
          answer: 'Een tegenspil die het werkstuk overneemt',
          why: 'Een tegenspil neemt het werkstuk over van de hoofdspil, zodat de achterkant bewerkt wordt zonder dat iemand het omdraait. Een C-as zet de spil alleen stil op een hoek.',
        },
      ],
      practice: [
        {
          q: 'Op een draaibank draait het werkstuk rond. Sommige draaibanken kunnen er ook in frezen en boren. Daarvoor hebben ze vier extra’s. Wat doet elk?',
          kind: 'match',
          pairs: [
            ['C-as', 'Zet het werkstuk stil in precies de hoek die je wilt'],
            ['Y-as', 'Laat het gereedschap ook naast het midden van het werkstuk werken'],
            ['Tegenspil', 'Neemt het werkstuk over, zodat de achterkant bewerkt kan worden'],
            ['Aangedreven gereedschap', 'Draait zelf rond met een eigen motor, zoals een frees of boor'],
          ],
          why: 'Aangedreven gereedschap kan alleen op een vaste plek frezen of boren als de spil stilstaat, en dat regelt de C-as. Met de Y-as kun je ook naast het hart werken. De tegenspil geeft je de achterkant zonder omspannen.',
        },
        {
          q: 'Een draaibank draait ’s nachts alleen door, gevoed met een lange staaf. Zet wat er per stuk gebeurt in volgorde.',
          kind: 'order',
          items: ['De staafaanvoer schuift de staaf een stukje de spil uit', 'De machine draait een stuk aan dat uitgeschoven eind', 'Het klare stuk wordt van de staaf afgestoken', 'Alles begint opnieuw voor het volgende stuk'],
          why: 'De beitel kan pas snijden als er staaf uit de spil steekt, dus het schuiven komt eerst. Afsteken komt na het draaien, want los van de staaf houdt niets het stuk meer vast. Daarna is er weer ruimte om te schuiven.',
        },
      ],
      situation: {
        scene: 'Directieoverleg bij een familiebedrijf in de Achterhoek. De werkplaatschef wil een draaifreescentrum kopen om twee oude machines te vervangen. De financieel directeur ziet alleen een veel hoger uurtarief.',
        ask: 'Welke vragen stel je om het gesprek op de goede getallen te krijgen?',
        model: 'Welke onderdelen gaan erop, en hoeveel daarvan lopen nu over twee machines? Wat kost die tweede opspanning ons nu: wachttijd, een extra omstelling per order, afkeur op de positie tussen draai- en freeswerk? Hoeveel uur per week kan hij met een staafaanvoer onbemand draaien, en is ons programmeren daar klaar voor? Dan vergelijken we kosten per stuk, niet het uurtarief.',
        rubric: [
          'Vraagt welke onderdelen nu twee opspanningen hebben',
          'Brengt de kosten van de tweede opspanning in beeld: wachten, omstellen, afkeur',
          'Vraagt naar onbemande uren en vergelijkt kosten per stuk in plaats van uurtarief',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit wanneer één dure draaifreesmachine goedkoper is dan twee eenvoudige machines.',
      terms: [
        { term: 'Draaifreescentrum', def: 'Een CNC-draaibank met aangedreven gereedschap en extra assen, die een onderdeel ook kan frezen en boren.' },
        { term: 'Aangedreven gereedschap', def: 'Frezen en boren met een eigen motor in de revolver van een draaibank.' },
        { term: 'C-as', def: 'De gestuurde draaiing van de hoofdspil, zodat je op een vaste hoek kunt boren of frezen.' },
        { term: 'Y-as', def: 'Op een draaifreescentrum: beweging van het gereedschap boven of onder het hart van het werkstuk.' },
        { term: 'Staafaanvoer', def: 'Een apparaat dat steeds een stuk staaf de spil in duwt, zodat een draaibank zonder operator doordraait.' },
        { term: 'Compleetbewerking', def: 'Een onderdeel helemaal klaar maken in één machine, zonder het naar een tweede machine te brengen.' },
      ],
    },
    {
      id: 'eng.machining.mill',
      gist: 'Een bewerkingscentrum wisselt zelf gereedschap, en een ronde frees laat een binnenhoek achter met minstens de straal van de frees.',
      film: 'eng.machining.mill',
      figure: 'eng.machining.mill',
      title: 'Frezen: het bewerkingscentrum',
      pre: [
        {
          q: 'Een blok staal moet gefreesd, geboord en getapt worden. Een bewerkingscentrum doet dat achter elkaar, terwijl de operator iets anders doet. Hoe kan dat?',
          hint: 'Frezen, boren en tappen vragen elk iets anders.',
          options: ['Eén gereedschap kan er frezen, boren en tappen', 'De machine pakt zelf telkens een ander gereedschap', 'Het blok schuift vanzelf door naar een volgende machine', 'Er draaien drie gereedschappen tegelijk in het blok'],
          answer: 'De machine pakt zelf telkens een ander gereedschap',
          why: 'Voor frezen, boren en tappen heb je verschillend gereedschap nodig, en dat komt na elkaar aan de beurt. Op een gewone freesmachine wisselt de operator het. Een bewerkingscentrum heeft een magazijn vol gereedschap en wisselt zelf in een paar seconden, volgens het programma. Het blok blijft al die tijd vastzitten.',
        },
      ],
      parts: [
        {
          id: 'centre',
          title: 'Het bewerkingscentrum',
          teach: [
            'De meeste gefreesde delen komen van een bewerkingscentrum: een CNC-freesmachine die zelf zijn gereedschap wisselt. Achter een deur met een raam zit de tafel, met het werkstuk erop vast in een bankschroef of mal. Boven de tafel zit de spil, die het gereedschap laat draaien.\n\nOpzij zit het magazijn met tientallen gereedschappen in houders. Het programma roept een gereedschap op, de gereedschapswisselaar (tool changer) zet het in een paar seconden in de spil, en de volgende bewerking begint.',
            'Drie assen. Bij een verticaal bewerkingscentrum, de meest voorkomende soort, staat de spil rechtop. X is links-rechts, Y voor-achter en Z op-neer; meestal beweegt de tafel in X en Y en de spil in Z.\n\nBij een horizontaal bewerkingscentrum ligt de spil plat en draait de tafel, zodat je vier kanten van een blok bereikt. Die zie je bij series en zwaar werk, vaak met twee pallets: de operator spant het ene werkstuk op terwijl het andere bewerkt wordt.',
          ],
          why: [
            'Een gereedschapswissel kost stilstand, tenzij de machine hem zelf doet. Met een magazijn en een wisselaar volgt de ene bewerking meteen op de andere, zonder dat iemand iets hoeft om te bouwen.',
            'Drie richtingen leggen elke plek in de ruimte vast. De spil kan zo overal bij, maar alleen van één kant; bij een horizontaal centrum draait de tafel mee, en dat geeft meer kanten.',
          ],
          simpler: [
            'Denk aan een jukebox. Hij pakt zelf het plaatje dat je kiest uit de stapel, zet het op de speler, en de muziek begint. Zo pakt een bewerkingscentrum zelf een gereedschap uit het magazijn en zet het in de spil.',
            'Denk aan een grijpmachine op de kermis. De klauw gaat links-rechts, voor-achter en op-neer, en zo kan hij overal in de kist bij. Een freesmachine beweegt op dezelfde manier.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'cutters',
          title: 'Vlakfrees en vingerfrees',
          teach: [
            'Twee soorten frezen. Een vlakfrees is een brede schijf met wisselplaten rondom: hij maakt de bovenkant van een blok in een paar banen vlak. Een vingerfrees is een smalle staaf met snijkanten op de zijkant en de punt: hij maakt sleuven, zijkanten en kamers.\n\nVingerfrezen zijn vaak van massief hardmetaal en hebben een paar snijkanten, die je tanden noemt. Hoe meer tanden, hoe sneller hij kan voeden, maar hoe minder ruimte er is voor de spanen.',
          ],
          why: [
            'Een brede schijf met platen rondom neemt in elke baan een groot vlak mee, terwijl een smalle staaf met snijkanten aan de zijkant en de punt dieper en nauwer snijdt. De vorm bepaalt dus wat je maakt.',
          ],
          simpler: [
            'Denk aan een dunschiller en een puntig mes. Met de brede dunschiller haal je een vlak laagje van een groot oppervlak; met de punt van het puntige mes steek je kleine groefjes uit.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shapes',
          title: 'Kamers, contouren en hoeken',
          teach: [
            'Wat je freest. Een kamer is een uitsparing met een bodem, zoals een bakje in het werkstuk. Een contour is de omtrek: de vingerfrees loopt met zijn zijkant langs de buitenkant of binnenkant van de vorm.\n\nEen ronde frees maakt nooit een scherpe binnenhoek: de hoek wordt minstens zo rond als de straal van de frees. Een frees van Ø10 laat een binnenhoek met een radius van 5 mm achter. Wil de tekening het scherper, dan wordt het een kleinere, tragere frees, of vonkeroderen (EDM).',
          ],
          why: [
            'De frees heeft zelf een ronde doorsnede. Een ronde vorm past nooit helemaal in een scherpe hoek, dus de hoek wordt minstens zo rond als de frees.',
          ],
          simpler: [
            'Denk aan een ronde lepel waarmee je een vierkante bak leegschept. Hoe scherp je ook probeert, in de hoek blijft een rondje achter. De frees is rond, dus de binnenhoek wordt ook rond.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'lid',
          title: 'Een deksel voor een pomphuis',
          example: {
            kind: 'worked',
            text: 'Een deksel voor een pomphuis uit een aluminium blok van 100 × 80 × 25 mm, op een verticaal bewerkingscentrum. Het programma, met de tijden die de CAM-software (het programma dat de route van het gereedschap plant) voorspelt:\n\nT1, vlakfrees: de bovenkant vlak, 1 minuut. T2, vingerfrees Ø10: een kamer van 60 × 40 mm en 8 mm diep voorfrezen, 3 minuten. T3, vingerfrees Ø8: de kamer en de buitencontour nafrezen, 2 minuten. T4 en T5: vier gaten aanboren (een kort startkuiltje maken) en boren, 1 minuut.\n\nSamen 7 minuten, plus 1 minuut laden en lossen: 8 minuten per stuk. De binnenhoeken van de kamer krijgen een radius van 4 mm, de straal van de Ø8-frees.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Een scherpe binnenhoek gaat niet met een frees van tien. Vraag de klant of er een radius van vijf mag; anders wordt het een klein freesje en een veel langere cyclus.”',
      recall: [
        {
          q: 'De buitenomtrek van een rechthoekige plaat wordt gefreesd met de zijkant van een vingerfrees. Een collega zegt: de frees is rond, dus de vier hoeken van de plaat worden ook rond. Wat antwoord je?',
          options: [
            'Ze worden rond, want een ronde frees laat zijn eigen straal achter in een hoek',
            'Ze worden rond, want de frees zwenkt aan de buitenkant in een boog voorbij',
            'Ze kunnen scherp worden, want de frees gaat er aan de buitenkant omheen',
            'Ze kunnen scherp worden, want de vlakke kop van de frees snijdt ze haaks af',
          ],
          answer: 'Ze kunnen scherp worden, want de frees gaat er aan de buitenkant omheen',
          hint: 'Teken de plaat en een cirkel die langs de rand rolt. Wat raakt de cirkel bij de hoek?',
          why: 'Een ronde frees past niet helemaal in een binnenhoek, maar bij een buitenomtrek gaat hij buitenom de hoek. Beide rechte kanten worden tot het einde doorgesneden en komen dus scherp samen.',
        },
        {
          q: 'De bovenkant van een ruw blok staal, 20 bij 20 centimeter, moet in een paar banen recht en glad worden. Welk gereedschap zet de frezer in de machine?',
          hint: 'Bedenk bij elk gereedschap welke vorm het achterlaat op een werkstuk.',
          options: ['Een ruimer: die maakt een gat in een blok op maat', 'Een vlakfrees: een brede schijf met snijplaatjes rondom', 'Een tap: die snijdt schroefdraad in een gat', 'Een vingerfrees: een smalle staaf voor sleuven en zijkanten'],
          answer: 'Een vlakfrees: een brede schijf met snijplaatjes rondom',
          why: 'Een vlakfrees neemt een brede strook mee, dus na een paar banen is het vlak klaar. Een vingerfrees kan het ook, maar is smal: dan heb je veel meer banen nodig en zie je de randjes ertussen. Een ruimer en een tap werken in een gat.',
        },
        {
          q: 'Een freesmachine met een staande spil beweegt langs drie assen. X en Y verschuiven meestal de tafel: links-rechts en voor-achter. Wat doet Z?',
          options: ['De tafel schuin kantelen', 'De tafel laten ronddraaien', 'De spil op en neer bewegen', 'Het werkstuk omdraaien'],
          answer: 'De spil op en neer bewegen',
          why: 'Het gereedschap zit in de spil, dus Z bepaalt hoe diep je in het werkstuk snijdt. Daarom let een insteller extra op Z: een fout getal daar laat het gereedschap te diep zakken, en dat geeft een botsing.',
        },
        {
          q: 'Op de tekening van een blok staat dat er een kamer in gefreesd moet worden. Wat komt er dan in het blok?',
          options: ['Een opstaande rand boven op het blok', 'Een gat dwars door het blok heen', 'Een ronding langs de buitenkant', 'Een uitsparing met een bodem erin'],
          answer: 'Een uitsparing met een bodem erin',
          why: 'Een kamer is als een bakje: wanden rondom en een bodem. De frees moet er van boven in, dus de spanen kunnen moeilijker weg. En omdat de frees rond is, houden de binnenhoeken een ronding.',
        },
        {
          q: 'Een klant wil in een uitgefreesde holte (kamer) een messcherpe binnenhoek. Een frees is rond, dus ook de kleinste laat daar een ronding achter. Wat is de verstandigste reactie?',
          options: ['Een grotere frees nemen en daarmee langzamer frezen', 'Een brede vlakfrees nemen, want die snijdt scherpe hoeken', 'Eerst vragen of een kleine ronding ook goed is', 'De hoek overslaan en de holte gewoon frezen'],
          answer: 'Eerst vragen of een kleine ronding ook goed is',
          why: 'Een scherpe binnenhoek kan wel met vonkeroderen: vonken branden dan het metaal weg. Dat is traag en duur. Vaak vindt de klant een kleine ronding prima, dus vraag dat voordat je kosten maakt.',
        },
      ],
      practice: [
        {
          q: 'Je kijkt naar een freesmachine die een blok metaal bewerkt. Welk onderdeel doet wat?',
          kind: 'match',
          pairs: [
            ['Vlakfrees', 'De bovenkant van een blok in een paar banen vlak maken'],
            ['Vingerfrees', 'Sleuven, zijkanten en kamers maken'],
            ['Z-as', 'De spil op en neer bewegen'],
            ['Gereedschapswisselaar', 'Een gereedschap uit het magazijn in de spil zetten'],
          ],
          why: 'Een brede vlakfrees dekt een vlak in weinig banen, maar past niet in een sleuf. Daarvoor is de slanke vingerfrees. De Z-as bepaalt hoe diep ze gaan. Omdat een blok vaak beide nodig heeft, wisselt de machine zelf.',
        },
        {
          q: 'Een freesmachine gebruikt voor één werkstuk meerdere gereedschappen en wisselt die zelf. Zet de stappen van zo’n wissel in volgorde.',
          kind: 'order',
          items: ['Het programma roept een gereedschap op', 'De wisselaar pakt het gereedschap uit het magazijn', 'Hij zet het gereedschap in de spil', 'De volgende bewerking begint'],
          why: 'De wisselaar weet pas welk gereedschap hij moet pakken als het programma erom vraagt. En snijden kan pas als het in de spil vastzit. Dit duurt een paar seconden, dus een programma met veel wissels verliest ongemerkt tijd.',
        },
      ],
      situation: {
        scene: 'Je loopt met een productiemanager door de freesafdeling. Hij wijst naar een bewerkingscentrum met de deur open: “Die staat de helft van de tijd stil, terwijl er werk genoeg ligt.” Een operator is aan het omspannen en zoekt een gereedschapshouder.',
        ask: 'Wat vraag je?',
        model: 'Waar gaat de stilstand heen: omspannen, gereedschap zoeken en inmeten, wachten op een programma of op de eerste-stukcontrole? Hoeveel opspanningen heeft een gemiddeld werkstuk? En staat het gereedschap voor de volgende order al klaar voordat deze klaar is? Laten we één dienst bijhouden wat er gebeurt als de spil niet draait.',
        rubric: [
          'Vraagt waar de stilstand concreet heen gaat',
          'Vraagt naar opspanningen en het klaarzetten van gereedschap',
          'Stelt voor één dienst te meten in plaats van te gissen',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit wat een bewerkingscentrum is en hoe een freesprogramma een blok in een deksel verandert.',
      terms: [
        { term: 'Bewerkingscentrum', def: 'Een CNC-freesmachine die zelf zijn gereedschap wisselt uit een magazijn.' },
        { term: 'Vlakfrees', def: 'Een brede frees met wisselplaten rondom, om grote vlakken te frezen.' },
        { term: 'Vingerfrees', def: 'Een smalle frees die met zijkant en punt snijdt; voor sleuven, zijkanten en kamers.' },
        { term: 'Kamer', def: 'Een uitsparing met een bodem, gefreesd in het werkstuk.' },
        { term: 'Contour', def: 'De omtrek van een vorm, die de frees met zijn zijkant volgt.' },
      ],
    },
    {
      id: 'eng.machining.millfeeds',
      gist: 'Reken bij frezen in snijsnelheid en voeding per tand, niet in S en F: toerental omhoog met F gelijk laat de frees schrapen.',
      film: 'eng.machining.millfeeds',
      figure: 'eng.machining.mill',
      title: 'Snijwaarden bij frezen',
      pre: [
        {
          q: 'Een frees met 4 tanden draait 1.000 omw/min. Hoe vaak per minuut neemt een snijkant een hapje uit het materiaal?',
          options: ['250 keer', '1.000 keer', '4.000 keer', '40.000 keer'],
          answer: '4.000 keer',
          why: 'Bij elke omwenteling snijdt elke tand één keer: 4 × 1.000 = 4.000 hapjes per minuut.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Toerental en voeding per tand',
          teach: [
            'Bij frezen draait het gereedschap, dus het toerental volgt uit de diameter van de frees: n = Vc × 1.000 / (π × D), dezelfde formule als bij draaien.\n\nNeem een vingerfrees van Ø12 in staal en een snijsnelheid van 150 m/min, een gangbare startwaarde voor hardmetaal in staal. Dan is n = 150.000 / (π × 12) = 150.000 / 37,7 = 3.980 omw/min. De echte snijsnelheid komt uit de catalogus van de gereedschapsleverancier, per materiaal en per frees.',
            'Voeding per tand (fz) is hoeveel elke snijkant per omwenteling opschuift: de dikte van het hapje dat hij neemt. Meestal een paar honderdsten tot een tiende millimeter.\n\nDe tafelvoeding (vf) is de snelheid waarmee frees en werkstuk langs elkaar bewegen, in mm/min: vf = fz × aantal tanden (z) × toerental (n). Met fz 0,05 mm, 3 tanden en 3.980 omw/min: 0,05 × 3 × 3.980 = 597 mm/min. Dat getal staat als F in het programma.',
          ],
          why: [
            'De snijsnelheid hangt af van de omtrek die langs de snijkant gaat. Een grotere frees heeft een grotere omtrek, dus hij draait trager om dezelfde snelheid langs de snijkant te houden.',
            'Elke tand neemt per omwenteling een hapje. De snelheid waarmee tafel en werkstuk langs elkaar gaan volgt dus uit de dikte van dat hapje, het aantal tanden en hoe vaak de frees ronddraait.',
          ],
          simpler: [
            'Denk aan een meetwiel waarmee je afstanden op de grond meet. Een klein wiel moet vaker rond om dezelfde afstand te halen dan een groot. Zo draait een kleine frees sneller dan een grote.',
            'Denk aan een kaasrasp met veel gaatjes. Elk gaatje neemt bij elke haal een klein stukje kaas mee. Haal je sneller en zijn er meer gaatjes, dan komt er veel meer kaas af.',
          ],
          ask: ['r0'],
        },
        {
          id: 'engage',
          title: 'Snedediepte, snedebreedte en volume',
          teach: [
            'Hoeveel de frees aanpakt, zit in twee maten. De snedediepte (ap) is hoe diep hij in de lengterichting van de frees snijdt. De snedebreedte (ae) is hoe ver hij opzij in het materiaal zit.\n\nHet verspaningsvolume, de hoeveelheid metaal per minuut, is Q = ap × ae × vf / 1.000, in cm³/min. Met ap 10 mm, ae 3 mm en vf 597 mm/min: 10 × 3 × 597 / 1.000 = 17,9 cm³/min. Met dat getal vergelijk je twee aanpakken eerlijk.',
          ],
          why: [
            'Wat de frees per minuut weghaalt, is het volume van de sleuf die hij trekt: breedte, diepte en de afstand die hij aflegt. Daarom bepalen die drie samen het verspaningsvolume.',
          ],
          simpler: [
            'Denk aan een sloot graven. Hoeveel aarde je in dezelfde tijd verzet, hangt af van hoe breed en hoe diep de sloot is en hoe snel je vooruitloopt. Die maten samen bepalen wat er weggaat.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'floor',
          title: 'Waar het op de vloer misgaat',
          teach: [
            'Waar het op de vloer misgaat. Wie het toerental verhoogt en de F in het programma laat staan, verlaagt de voeding per tand. De snijkant schraapt dan in plaats van te snijden: warmte, slijtage, soms chatter. Andersom kan een te grote voeding per tand de snijkant breken.\n\nDaarom denken engineers in fz en Vc, niet in F en S. Goede vraag als iemand zegt dat een frees “niet lang meegaat”: welke fz geeft de catalogus, en welke draaien jullie echt?',
          ],
          why: [
            'De snijkant snijdt pas goed als elke tand een hapje van de juiste dikte neemt. Draait de frees sneller bij gelijke tafelvoeding, dan wordt het hapje dunner, en een te dunne spaan schraapt in plaats van te snijden.',
          ],
          simpler: [
            'Denk aan een verfkrabber. Met genoeg druk komt er een net strookje verf af, maar met te weinig druk schuurt hij alleen over de verf, en wordt hij warm en bot. Een te dunne spaan doet hetzelfde.',
          ],
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'pocket',
          title: 'Een kamer voorfrezen',
          example: {
            kind: 'worked',
            text: 'Een kamer van 60 × 40 mm en 10 mm diep voorfrezen in staal, met een vingerfrees Ø12 met 3 tanden. Aannames uit de catalogus: Vc 150 m/min, fz 0,05 mm.\n\nToerental: 150.000 / (π × 12) = 150.000 / 37,7 = 3.980 omw/min. Tafelvoeding: 0,05 × 3 × 3.980 = 597 mm/min. Met ap 10 mm (de volle diepte) en ae 3 mm (een kwart van de frees): Q = 10 × 3 × 597 / 1.000 = 17,9 cm³/min.\n\nDe kamer is 60 × 40 × 10 = 24.000 mm³ = 24 cm³. Dus minstens 24 / 17,9 = 1,3 minuut verspanen, plus in- en uitlopen.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Je hebt S opgehoogd maar F laten staan, dus hij schraapt. Reken het terug naar voeding per tand, dan zie je dat hij op de helft van de catalogus zit.”',
      recall: [
        {
          q: 'Bij frezen schuift de tafel het werkstuk langs de draaiende frees. Hoe snel dat gaat, in mm per minuut, reken je uit. Welke gegevens heb je daarvoor nodig?',
          hint: 'De tafelvoeding is een afstand per minuut. Welke getallen moet je met elkaar vermenigvuldigen om daar te komen?',
          options: ['De diameter van de frees en hoe diep hij snijdt', 'Hoe diep en hoe breed de frees snijdt, en de koeling', 'Het materiaal, de coating en de lengte van de frees', 'Het hapje per tand, het aantal tanden en het toerental'],
          answer: 'Het hapje per tand, het aantal tanden en het toerental',
          why: 'Elke tand neemt per omwenteling één hapje. Hapje maal tanden is de weg per omwenteling, en maal het toerental is de weg per minuut. Dat heet de tafelvoeding. Snedediepte en breedte bepalen hoeveel metaal je dan weghaalt.',
        },
        {
          q: 'Een frees snijdt een sleuf in een blok metaal. Je wilt weten hoeveel metaal er per minuut af gaat. Wat heb je daarvoor nodig?',
          options: ['Hoe snel de frees ronddraait en hoeveel tanden hij heeft', 'Hoe diep en hoe breed hij snijdt, en hoe snel hij vooruitgaat', 'Hoe dik en hoe lang de frees is, en van welk materiaal', 'Hoe hard het metaal is en hoe lang het werk duurt'],
          answer: 'Hoe diep en hoe breed hij snijdt, en hoe snel hij vooruitgaat',
          why: 'Het volume per minuut is het volume van de sleuf: hoe diep, hoe breed en hoe ver de frees per minuut vooruitkomt. Die drie samen bepalen het verspaningsvolume.',
        },
        {
          q: 'Een operator laat een frees twee keer zo snel draaien. De tafel met het werkstuk schuift nog even snel. Wat gebeurt er met het hapje dat elke tand neemt (de voeding per tand)?',
          options: ['Dat wordt twee keer zo dik en belast de snijkant meer', 'Dat blijft even dik, want de tafel schuift even snel', 'Dat wordt half zo dik, dus de snijkant gaat schrapen', 'Dat wordt een kwart zo dik, dus de snijkant blijft koel'],
          answer: 'Dat wordt half zo dik, dus de snijkant gaat schrapen',
          why: 'De frees maakt twee keer zoveel hapjes over dezelfde weg, dus elk hapje is half zo dik. Een te dunne spaan wordt niet gesneden maar weggeduwd: de snijkant schuurt, wordt heet en slijt. Verhoog bij meer toeren dus ook de tafelvoeding.',
        },
        {
          q: 'In de catalogus van een frees staat hoe dik het hapje van elke tand mag zijn (voeding per tand, fz). Hoe snel de tafel moet schuiven, in mm per minuut (F), staat er niet in. Waarom niet?',
          hint: 'Neem twee frezen met een verschillend aantal tanden en dezelfde F. Wat is er dan anders in de snede?',
          options: ['Omdat F ook afhangt van je toerental en het aantal tanden', 'Omdat de voeding F op een andere machine hetzelfde blijft', 'Omdat fz voor een ander materiaal gewoon hetzelfde blijft', 'Omdat F niets zegt over hoe snel de tafel schuift'],
          answer: 'Omdat F ook afhangt van je toerental en het aantal tanden',
          why: 'Een te dik hapje breekt de snijkant, een te dun hapje schuurt. Die dikte weet de leverancier. Hoe snel jouw frees draait, weet hij niet. Dus reken je F zelf uit: voeding per tand keer aantal tanden keer toerental.',
        },
        {
          q: 'Een programmeur laat de tafel met het werkstuk twee keer zo snel schuiven om tijd te winnen. De frees draait nog even snel. Wat gebeurt er met het hapje dat elke tand neemt (de voeding per tand)?',
          options: ['Dat wordt half zo dik, dus de frees gaat schrapen', 'Dat blijft even dik, want de frees draait even snel', 'Dat wordt twee keer zo dik en kan de snijkant breken', 'Dat hangt af van de diameter van de frees'],
          answer: 'Dat wordt twee keer zo dik en kan de snijkant breken',
          why: 'In dezelfde tijd komen er evenveel tanden langs, maar het werkstuk schuift twee keer zo ver door. Elke tand moet dus twee keer zoveel weghalen. Dat kan te veel zijn. Kijk eerst in de catalogus wat de frees per tand aankan.',
        },
      ],
      practice: [
        {
          q: 'In de catalogus van een frees staan vier symbolen. De f staat voor voeding, de z voor tand, de v voor snelheid en de a voor de maat van de snede. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['fz', 'Voeding per tand'],
            ['vf', 'Tafelvoeding in mm/min'],
            ['ap', 'Snedediepte: hoe diep de frees in de lengterichting snijdt'],
            ['ae', 'Snedebreedte: hoe ver de frees opzij in het materiaal zit'],
          ],
          why: 'Je kiest eerst het hapje per tand (fz), en daaruit volgt hoe snel de tafel schuift (vf). De twee a’s zeggen hoe groot de snede is: ap in de lengte van de frees, ae opzij. Verwissel je die, dan kan de frees breken.',
        },
        {
          q: 'Een operator laat een frees sneller draaien, maar verandert niet hoe snel het werkstuk eronderdoor schuift. Wat kan er misgaan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De snijkant breekt doordat de spaan te dik is', 'De snijkant schraapt in plaats van te snijden', 'De snijkant blijft langer scherp', 'De snijkant wordt warmer', 'De snijkant slijt sneller'],
          answers: ['De snijkant schraapt in plaats van te snijden', 'De snijkant wordt warmer', 'De snijkant slijt sneller'],
          why: 'De frees maakt meer hapjes over dezelfde weg, dus elk hapje wordt dunner. De snijkant schraapt dan en wordt heter, ook door de hogere snelheid. Zo slijt hij sneller. In het programma moet dus ook de voeding (F) mee omhoog.',
        },
      ],
      situation: {
        scene: 'Een tooling engineer bij een maker van landbouwmachines klaagt dat de nieuwe hardmetalen vingerfrezen “maar een halve dienst meegaan”. De leverancier zegt dat ze drie keer zo lang horen mee te gaan.',
        ask: 'Wat vraag je om het boven tafel te krijgen?',
        model: 'Welke snijsnelheid en voeding per tand geeft de leverancier voor dit materiaal, en wat draaien we echt? Reken de S en F in het programma terug naar Vc en fz. Hoe ver steekt de frees uit, en hoeveel snedebreedte nemen we? Als we op de helft van de voeding uit de catalogus zitten, gaat hij schrapen. Kunnen we één proefsnede draaien met de waarden uit de catalogus, met de leverancier erbij?',
        rubric: [
          'Vraagt naar de waarden uit de catalogus tegenover de echte waarden',
          'Rekent S en F terug naar snijsnelheid en voeding per tand',
          'Stelt een gezamenlijke proefsnede met de leverancier voor',
        ],
      },
      sayIt: 'Leg een operator in 60 seconden uit waarom je bij een hoger toerental ook de tafelvoeding moet verhogen.',
      terms: [
        { term: 'Voeding per tand', def: 'fz: hoeveel elke snijkant van een frees per omwenteling opschuift, de dikte van het hapje, in mm.' },
        { term: 'Tafelvoeding', def: 'vf: hoe snel frees en werkstuk langs elkaar bewegen, in mm/min; vf = fz × z × n.' },
        { term: 'Snedebreedte', def: 'ae: hoe ver de frees opzij in het materiaal zit, in mm.' },
        { term: 'Verspaningsvolume', def: 'Q: de hoeveelheid metaal die per minuut wordt weggehaald, in cm³/min; Q = ap × ae × vf / 1.000.' },
      ],
    },
    {
      id: 'eng.machining.millstrategy',
      gist: 'Meelopend frezen is standaard op moderne CNC-machines; bij kleine snedebreedte corrigeer je de voeding per tand voor spaanverdunning, en trochoïdaal frezen haalt vaak meer volume.',
      film: 'eng.machining.millstrategy',
      figure: 'eng.machining.mill',
      title: 'Freesstrategie: meelopend, spaanverdunning, trochoïdaal',
      pre: [
        {
          q: 'Een frees snijdt maar met 10% van zijn diameter in de zijkant van het werkstuk. Je houdt de voeding per tand gelijk. Wat gebeurt er met de echte spaandikte?',
          hint: 'Teken de cirkelbaan van een tand die maar net de rand raakt. Hoe dik is het schijfje dat hij daar pakt?',
          options: ['Die wordt dikker', 'Die wordt dunner dan de voeding per tand', 'Die blijft gelijk aan de voeding per tand', 'Die wordt nul'],
          answer: 'Die wordt dunner dan de voeding per tand',
          why: 'Als de frees maar een klein stukje opzij in het materiaal zit, raakt elke tand het metaal onder een flauwe hoek. De spaan wordt dunner dan de ingestelde voeding per tand.',
        },
      ],
      parts: [
        {
          id: 'climb',
          title: 'Meelopend en tegenlopend',
          teach: [
            'Bij meelopend frezen gaat elke tand dik het materiaal in en komt hij er dun uit. Bij tegenlopend frezen is het andersom: de tand begint op nul dikte, schuurt even over het oppervlak en eindigt dik.\n\nOp een moderne CNC-machine is meelopend de standaard: minder warmte, langere standtijd, een beter oppervlak. Tegenlopend kies je nog op een oude machine met speling in de aandrijving van de tafel; meelopend kan die tafel naar voren rukken.',
          ],
          why: [
            'Bij meelopend frezen begint de tand dik, waar hij meteen snijdt. Bij tegenlopend schuurt hij eerst over het oppervlak voordat hij pakt, en dat geeft warmte en slijtage.',
          ],
          simpler: [
            'Denk aan het snijden van een tomaat. Zet je het scherpe mes recht op de schil, dan snijdt het meteen; sleep je het eerst plat over de schil, dan glijdt en kneust het tot het grijpt. Meelopend frezen pakt meteen dik, tegenlopend schuurt eerst.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'thin',
          title: 'Spaanverdunning',
          teach: [
            'Spaanverdunning. Zit de frees maar een klein stukje in het materiaal, dan wordt de spaan dunner dan de voeding per tand. De maximale spaandikte is hex = 2 × fz × √(D × ae − ae²) / D.\n\nBij een frees van Ø10 en een snedebreedte van 1 mm: √(10 − 1) = 3, dus hex = 0,6 × fz. Vul je de fz uit de catalogus gewoon in, dan schraapt de frees; dus verhoog je fz tot de echte spaan klopt.',
          ],
          why: [
            'Een frees die maar een klein stukje opzij zit, snijdt een smalle boog van zijn omtrek. Daardoor is de spaan dun en wordt hij nooit zo dik als de voeding per tand zegt.',
          ],
          simpler: [
            'Denk aan een bijl die een boomstam maar net raakt. Er komt een heel dun spaantje af, veel dunner dan de afstand die de bijl per zwaai opschuift. Zo is de spaan bij kleine snedebreedte dunner dan de voeding per tand.',
          ],
          ask: ['r0'],
        },
        {
          id: 'troch',
          title: 'Trochoïdaal frezen',
          teach: [
            'Trochoïdaal frezen. CAM-software (het programma dat de route van het gereedschap plant) kan een sleuf of kamer frezen met kleine, ronde banen: de frees zit maar zo’n 5 tot 15% van zijn diameter opzij in het materiaal, maar snijdt over bijna zijn hele lengte. Leveranciers noemen het ook adaptief of dynamisch frezen.\n\nOmdat elke tand maar kort snijdt, blijven warmte en kracht laag. Zo gebruik je de hele snijkant in plaats van alleen de punt, met een veel hogere tafelvoeding en een langere standtijd.',
            'Wat de procesengineer afweegt. Een volle sleuf in één keer belast de frees rondom en geeft makkelijk trilling. Trochoïdaal haalt vaak meer volume per minuut, maar het programma wordt langer en de machine moet snel kunnen versnellen in de bochten.\n\nGoede vragen bij een strategiekeuze: is de voeding gecorrigeerd voor de snedebreedte? Hoeveel van de snijlengte gebruiken we? En wat zegt het verspaningsvolume, niet de tafelvoeding, van de oude en de nieuwe aanpak?',
          ],
          why: [
            'Een tand die maar kort in het materiaal zit, heeft tijd om af te koelen voordat hij weer snijdt. Zo kun je diep en snel snijden zonder dat hij te heet wordt.',
            'Een volle sleuf belast de frees rondom tegelijk, wat trilling geeft. Kleine banen verdelen de belasting, maar maken het programma langer en vragen een machine die snel in bochten kan versnellen.',
          ],
          simpler: [
            'Denk aan een bezem. Met korte, snelle halen langs de rand veeg je het vuil weg zonder dat je arm moe wordt. Alles tegelijk door de hele breedte duwen is veel zwaarder. Trochoïdaal frezen neemt telkens een smal stukje.',
            'Denk aan een wandelaar die een steile berg op moet. Recht omhoog is zwaar en hij raakt snel uitgeput; een slingerpad is langer maar veel rustiger. Trochoïdaal frezen is zo’n slingerpad: een langer programma, maar een rustiger proces.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'pocket',
          title: 'Een kamer in staal',
          example: {
            kind: 'faded',
            text: 'Een kamer in staal wordt trochoïdaal gefreesd met een vingerfrees Ø10 met 4 tanden, op 6.000 omw/min en met een snedebreedte van 1 mm. De catalogus geeft een spaandikte van 0,05 mm. De programmeur vult fz 0,05 in: tafelvoeding 0,05 × 4 × 6.000 = 1.200 mm/min.\n\nMaar bij een snedebreedte van 1 mm is de echte spaan 2 × √(10 × 1 − 1) / 10 = 0,6 keer fz: 0,6 × 0,05 = 0,03 mm. De frees schraapt en slijt snel.',
            ask: 'Welke voeding per tand en welke tafelvoeding horen hierbij, zodat de echte spaan weer 0,05 mm is?',
            reveal: 'fz = 0,05 / 0,6 = 0,083 mm. Tafelvoeding: 0,083 × 4 × 6.000 = 2.000 mm/min, zo’n 67% sneller dan eerst.\n\nDat voelt eng voor de operator, maar de frees snijdt nu echt en gaat langer mee. Probeer het op één kamer, kijk naar de spanen en de spilbelasting, en leg de nieuwe waarden vast in de gereedschapsbibliotheek van de CAM-software, zodat de volgende programmeur ze ook gebruikt.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Met een millimeter opzij heb je spaanverdunning, dan moet de voeding omhoog. Op twaalfhonderd schraapt hij, op tweeduizend snijdt hij.”',
      recall: [
        {
          q: 'Een frees snijdt met alleen zijn rand: hij zit maar een klein stukje opzij in het materiaal. Daardoor neemt elke tand een dunner hapje dan je hebt ingesteld. Wat doe je met de voeding per tand?',
          options: ['Verlagen, want de rand van de frees wordt zwaarder belast', 'Zo laag mogelijk zetten, want een dun hapje is veilig', 'Verhogen, tot het echte hapje zo dik is als bedoeld', 'Gelijk houden, want in de catalogus staat de goede waarde'],
          answer: 'Verhogen, tot het echte hapje zo dik is als bedoeld',
          why: 'Een te dun hapje wordt niet gesneden maar weggeduwd: de tand schuurt, wordt heet en slijt. Stel je meer voeding in, dan wordt het hapje weer dik genoeg. Je bent ook nog eerder klaar. Dit heet spaanverdunning.',
        },
        {
          q: 'Je freest de zijkant van een blok. Bij meelopend frezen draait de tand met de beweging van het werkstuk mee, bij tegenlopend ertegenin. Hoe snijdt een tand bij meelopend frezen?',
          hint: 'Kijk waar een tand het materiaal in gaat als hij met de voeding meedraait. Hoeveel staat daar voor hem klaar?',
          options: ['Hij begint heel dun en eindigt dik', 'Hij begint dik en eindigt heel dun', 'Hij schuurt eerst en wordt daardoor heet', 'Hij snijdt van begin tot eind even dik'],
          answer: 'Hij begint dik en eindigt heel dun',
          why: 'Bij meelopend hapt de tand meteen in het volle metaal en loopt hij er dun uit. Bij tegenlopend begint hij op nul en schuurt hij eerst. Meelopend geeft dus minder hitte, een gladder vlak en een frees die langer meegaat.',
        },
        {
          q: 'Je freest een diepe sleuf in staal in kleine rondjes, zodat de frees telkens maar een smal strookje meeneemt (trochoïdaal). Waarom helpt dat?',
          options: ['Zo houd je het programma korter en de machine een stuk eenvoudiger', 'Omdat de machine een grotere snedebreedte in staal niet aankan', 'Omdat de spaan zo dikker wordt en de frees minder snel schraapt', 'Warmte en kracht blijven laag, dus de frees kan snel vooruit'],
          answer: 'Warmte en kracht blijven laag, dus de frees kan snel vooruit',
          why: 'Elke tand snijdt maar kort, dus hij koelt af tussen twee hapjes. Daardoor kun je diep en snel snijden.',
        },
        {
          lintOk: 'Choosing the milling direction by workpiece material is a real misconception; aluminium and soft chips answer the "when" of the question.', q: 'Bij meelopend frezen trekt elke tand het werkstuk met de tafel mee, bij tegenlopend duwt hij het terug. Meelopend is op moderne machines de gewoonte. Wanneer kies je toch voor tegenlopend?',
          hint: 'Meelopend trekt het gereedschap het werkstuk mee. Bij welke toestand van een machine is dat een probleem?',
          options: ['Op een oude machine met speling in de tafel', 'Bij aluminium, want dat geeft zachte spanen', 'Bij de laatste snede, want dan wordt het gladder', 'Op een nieuwe machine, want die is stijver'],
          answer: 'Op een oude machine met speling in de tafel',
          why: 'Zit er speling in de aandrijving, dan rukt de frees de tafel met een schok naar zich toe. De spaan wordt ineens te dik en de frees kan breken. Bij tegenlopend blijft de tafel netjes tegen de aandrijving gedrukt.',
        },
        {
          q: 'Een leverancier zegt dat frezen in kleine rondjes (trochoïdaal) twee keer zo snel is, omdat de tafel in het programma twee keer zo snel beweegt. Welk getal vraag je om dat te controleren?',
          options: ['Het aantal tanden en de diameter van de frees', 'De lengte van het programma in regels code', 'De metaalafname per minuut, in cm³ per minuut', 'De topsnelheid van de assen van de machine'],
          answer: 'De metaalafname per minuut, in cm³ per minuut',
          why: 'Op een smalle baan neemt de frees maar een dun streepje mee, dus een hogere tafelvoeding hoeft niet meer metaal te betekenen. Het volume per minuut combineert diepte, breedte en voeding, en laat zien of de nieuwe aanpak echt meer wegneemt.',
        },
      ],
      practice: [
        {
          q: 'Bij meelopend frezen begint elke tand met een dikke spaan en eindigt hij dun. Wat levert dat op een moderne CNC-machine op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De tand schuurt eerst en begint dan te snijden', 'Er ontstaat minder warmte bij de tand', 'De frees gaat langer mee', 'De spaan blijft aan de tand vastzitten', 'De tafel schokt naar voren door speling'],
          answers: ['Er ontstaat minder warmte bij de tand', 'De frees gaat langer mee'],
          why: 'De tand snijdt meteen in plaats van eerst te schuren. Minder schuren is minder warmte, en dus blijft de frees langer scherp. Tegenlopend begint op nul dikte en schuurt wel. Schokken door meelopend zie je vooral bij oude machines met speling.',
        },
        {
          q: 'Deze begrippen gaan over hoe een frees door het materiaal gaat. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Meelopend', 'De spaan begint dik en eindigt dun'],
            ['Tegenlopend', 'De spaan begint op nul en eindigt dik'],
            ['Spaanverdunning', 'Een dunnere spaan bij een kleine snedebreedte'],
            ['Trochoïdaal', 'Kleine ronde banen met een kleine snedebreedte'],
          ],
          why: 'Een tand die op nul begint schuurt eerst, en dat geeft hitte. Dik beginnen voorkomt dat. Neem je een smal strookje, dan wordt de spaan dunner dan ingesteld, dus kan de voeding omhoog. Trochoïdaal frezen maakt daar slim gebruik van.',
        },
      ],
      situation: {
        scene: 'Overleg met een CAM-programmeur en de teamleider frezen. De programmeur wil alle kamers voortaan trochoïdaal frezen; de teamleider vindt de programma’s “te lang en eng snel”.',
        ask: 'Hoe help je ze tot een besluit te komen?',
        model: 'Laten we het op één veelvoorkomend werkstuk meten: cyclustijd, verspaningsvolume, standtijd van de frees en het oppervlak, oud tegen nieuw. Zijn de voedingen gecorrigeerd voor spaanverdunning, en haalt deze machine die tafelvoeding echt in de bochten? Als het per stuk tijd en gereedschap scheelt, maken we het de standaard voor die machines, en leggen we de operators uit waarom het zo snel mag.',
        rubric: [
          'Stelt een meting op één werkstuk voor, oud tegen nieuw',
          'Vraagt naar spaanverdunning en wat de machine aankan',
          'Denkt aan uitleg voor de operators bij de invoering',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom een frees die maar een klein stukje opzij snijdt, sneller moet voeden.',
      terms: [
        { term: 'Meelopend frezen', def: 'Frezen waarbij elke tand dik het materiaal in gaat en dun eruit komt; de standaard op moderne CNC-machines.' },
        { term: 'Tegenlopend frezen', def: 'Frezen waarbij elke tand op nul dikte begint en dik eindigt; nog gebruikt op machines met speling.' },
        { term: 'Spaanverdunning', def: 'Bij een kleine snedebreedte wordt de echte spaan dunner dan de voeding per tand, dus moet de voeding omhoog.' },
        { term: 'Trochoïdaal frezen', def: 'Frezen met kleine ronde banen, een kleine snedebreedte en bijna de hele snijlengte, met hoge voeding.' },
      ],
    },
    {
      id: 'eng.machining.fiveaxis',
      gist: 'Een vijfassige machine bespaart opspanningen; 3+2 doen de meeste toeleveranciers, simultaan bewegen is nodig voor vrije vormen zoals pompwaaiers en turbinebladen.',
      film: 'eng.machining.fiveaxis',
      figure: 'eng.machining.fiveaxis',
      title: 'Vijfassig frezen: 3+2 of simultaan',
      pre: [
        {
          q: 'Een blok moet aan vijf kanten bewerkt worden. Op een drieassige machine bereikt de frees alleen de bovenkant. Hoe vaak moet het blok dan minstens omgespannen worden?',
          hint: 'Tel de vlakken die bewerkt moeten worden en bedenk hoeveel er in de eerste opspanning al klaar zijn.',
          options: ['Niet één keer', 'Eén keer', 'Vier keer', 'Twee keer'],
          answer: 'Vier keer',
          why: 'Per keer vastzetten is er één kant bereikbaar. De eerste keer is de bovenkant aan de beurt, en voor de andere vier kanten moet het blok telkens om. Een vijfassige machine kantelt het blok zelf en doet dit in één keer.',
        },
      ],
      parts: [
        {
          id: 'machine',
          title: 'Vijf assen en 3+2',
          teach: [
            'Een vijfassige machine heeft naast X, Y en Z twee draaiassen. Meestal zit het werkstuk op een draai-kanteltafel: een tafel die kantelt en ronddraait. Bij grote machines kantelt de spilkop in plaats van de tafel.\n\nZo bereikt de frees vijf kanten van een blok in één opspanning; alleen de onderkant, waar het op vastzit, blijft over.',
            'Bij 3+2-bewerking kantelt de machine het werkstuk naar een vaste hoek, zet de draaiassen vast en freest dan gewoon met X, Y en Z. Dan de volgende hoek. Het programmeren lijkt op drieassig werk, en de vastgezette assen houden de machine stijf.\n\nDit doen de meeste toeleveranciers met een vijfassige machine: blokken, behuizingen, mallen. De winst zit in minder opspanningen en kortere gereedschappen: je kantelt het werkstuk naar de frees toe, in plaats van een lange frees met een grote uitsteeklengte diep in te steken.',
          ],
          why: [
            'Een tafel die kantelt en draait, wijst elke kant van het blok naar de frees. Zo hoeft het werkstuk niet los voor een nieuwe kant.',
            'Staan de draaiassen vast tijdens het frezen, dan is de machine zo stijf als een gewone drieassige. Je profiteert van het kantelen zonder het lastige programmeerwerk van tegelijk bewegen.',
          ],
          simpler: [
            'Denk aan een wereldbol op een standaard. Je draait en kantelt hem en haalt zo elk land naar je toe zonder hem op te pakken. Een kanteltafel doet dat met een werkstuk onder de frees.',
            'Denk aan een fotograaf die eerst het statief op de goede hoek zet, de kop vastdraait en dan pas een foto neemt. Een vaste stand is stabiel. Zo kantelt de machine eerst, zet de assen vast en freest dan.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'sim',
          title: 'Simultaan vijfassig',
          teach: [
            'Bij simultaan vijfassig bewegen alle vijf assen tegelijk, zodat de frees steeds schuin op een gekromd oppervlak blijft staan. Dat is nodig voor vrije vormen: de schoepen van een pompwaaier (het draaiende schoepenwiel in een pomp), turbinebladen, sommige matrijzen (moulds, dies).\n\nHet vraagt duurdere CAM-software, ervaren programmeurs, een simulatie die botsingen vooraf vindt, en een nauwkeurige machine. Voor een blok met een paar schuine gaten is het overkill.',
          ],
          why: [
            'Een gekromd oppervlak heeft op elke plek een andere stand. Houdt de frees steeds dezelfde hoek tot dat oppervlak, dan moeten alle assen tegelijk meebewegen.',
          ],
          simpler: [
            'Denk aan een kapper die rond een rond hoofd knipt. De schaar blijft steeds in een goede hoek, ook als de kapper om het hoofd heen werkt, doordat hand en schaar voortdurend meekantelen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'pay',
          title: 'Wanneer het zich terugbetaalt',
          teach: [
            'Wanneer betaalt het zich terug? Elke opspanning die wegvalt, scheelt ombouwtijd, handelingen per stuk en een kans op positiefouten tussen kenmerken op verschillende kanten. Daar staan een duurdere machine en duurder programmeerwerk tegenover, en vaak een kleiner werkbereik (de ruimte die hij kan bereiken) dan een even grote drieassige machine.\n\nGoede vragen: hoeveel opspanningen hebben onze werkstukken gemiddeld? Hoeveel afkeur zit er op maten tussen twee kanten? En gebruiken we de machine simultaan, of eigenlijk alleen 3+2?',
          ],
          why: [
            'Elke keer dat je een werkstuk losmaakt en opnieuw vastzet, ligt het een fractie anders. Daardoor kloppen maten tussen twee kanten minder goed en kost het tijd.',
          ],
          simpler: [
            'Denk aan een schilderij dat je steeds van de muur haalt en weer ophangt. Telkens hangt het een fractie anders. Zo komt een werkstuk dat telkens opnieuw wordt opgespannen ook net iets anders te liggen.',
          ],
          ask: ['r0', 'r3', 'c1'],
        },
        {
          id: 'housing',
          title: 'Een behuizing op vijf kanten',
          example: {
            kind: 'faded',
            text: 'Een aluminium behuizing heeft kenmerken op vijf kanten. Op een drieassige machine kost hij 4 opspanningen, op een vijfassige 1. Aannames: series van 50 stuks, 40 series per jaar. Elke extra opspanning kost per serie 30 minuten ombouwen en inmeten, plus 3 minuten per stuk om om te spannen.\n\nPer serie scheelt dat 3 × 30 = 90 minuten ombouwen, en 3 × 3 × 50 = 450 minuten omspannen.',
            ask: 'Hoeveel uur per jaar scheelt dat, en wat wil je nog meer weten voordat je de investering steunt?',
            reveal: '90 + 450 = 540 minuten = 9 uur per serie; × 40 series = 360 uur per jaar. Dat is ongeveer een vijfde van de uren van één ploeg van 8 uur in een jaar van 220 werkdagen (1.760 uur).\n\nVraag daarnaast naar de afkeur op maten tussen twee kanten, die bij één opspanning grotendeels verdwijnt, en naar de bezetting: kan de vijfassige machine de vrijgekomen uren vullen? Zet het naast het verschil in machineprijs en uurtarief.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben een vijfasser, maar eigenlijk draaien we er bijna alles 3+2 op. Simultaan doen we alleen voor de waaiers.”',
      recall: [
        {
          q: 'Een metalen behuizing heeft gaten aan alle kanten. Nu moet iemand hem vier keer anders vastzetten in de machine. Op een vijfassige machine hoeft dat maar één keer. Wat is de grootste winst?',
          options: ['De frees kan sneller snijden, want hij komt overal beter bij', 'Minder tijd kwijt, en de gaten passen beter bij elkaar', 'De frees slijt minder, want hij maakt één lange snede', 'De machine heeft genoeg aan een kleinere spil'],
          answer: 'Minder tijd kwijt, en de gaten passen beter bij elkaar',
          why: 'Elke keer omspannen kost tijd: losmaken, schoonmaken, vastzetten en uitlijnen. En het stuk ligt daarna nooit precies hetzelfde, dus gaten aan verschillende kanten verschuiven ten opzichte van elkaar. In één opspanning valt dat allebei weg.',
        },
        {
          q: 'Een leverancier biedt een 3+2-bewerking aan op een vijfassige machine. Wat betekent dat voor de manier van frezen?',
          hint: 'Lees de naam als twee groepen assen. Welke groep beweegt tijdens het snijden, en wat doet de andere?',
          options: ['Drie gereedschappen die in twee slagen snijden', 'De vijf assen bewegen tegelijk tijdens het snijden van het werkstuk', 'Het werkstuk kantelt naar een vaste hoek, dan frees je op 3 assen', 'Drie opspanningen op een machine met twee spillen'],
          answer: 'Het werkstuk kantelt naar een vaste hoek, dan frees je op 3 assen',
          why: 'De 2 staat voor twee bewegingen die het stuk schuin zetten en dan vastgaan. De 3 staat voor X, Y en Z, waarmee je daarna gewoon freest. Voor schuine gaten en vlakken is dat genoeg, en het programma blijft eenvoudig.',
        },
        {
          q: 'Een werkplaats met een vijfassige machine bekijkt vier werkstukken. Voor welk werkstuk heb je echt simultaan vijfassig frezen nodig?',
          options: ['De schoepen van een pompwaaier', 'Een blok met schuine gaten aan vijf kanten', 'Een deel met een vlakke, schuine wand', 'Een as met een spiebaan'],
          answer: 'De schoepen van een pompwaaier',
          why: 'Gekromde vrije vormen vragen een frees die steeds van hoek verandert. Schuine gaten en een vlakke, schuine wand hebben elk één vaste hoek, dus die kunnen prima met 3+2.',
        },
        {
          q: 'Een werkstuk krijgt gaten aan twee kanten. Vandaag boort de machine de ene kant, morgen de andere, met hetzelfde programma. De afstand tussen de kanten klopt net niet. Wat is de waarschijnlijkste oorzaak?',
          options: ['De machine boort de tweede kant met een botte boor', 'De koeling bereikt de tweede kant van het stuk slechter', 'Het programma is na een nacht iets verlopen', 'Het stuk ligt de tweede keer net anders vast'],
          answer: 'Het stuk ligt de tweede keer net anders vast',
          why: 'Zet je een stuk opnieuw vast, dan ligt het nooit precies zoals daarvoor. De ene kant is dan net verschoven ten opzichte van de andere. Blijft het stuk zitten, dan meet de machine beide kanten vanaf hetzelfde punt.',
        },
        {
          q: 'Een dure freesmachine kan vijf assen tegelijk bewegen. Meestal zet een bedrijf een stuk schuin vast en freest dan met drie assen. De freestijd is gelijk aan die op een gewone machine. Waaraan zie je of hij loont?',
          options: ['Hoeveel omspannen hij scheelt en hoe vaak vijf assen nodig zijn', 'Hoe vaak vijf assen bewegen en hoe je dat aandeel verhoogt', 'Hoeveel sneller hij freest en hoeveel stukken dat per uur scheelt', 'Hoeveel de machine nu kost en wat een andere leverancier vraagt'],
          answer: 'Hoeveel omspannen hij scheelt en hoe vaak vijf assen nodig zijn',
          why: 'Ook schuin vastzetten verdient geld terug: je spant minder om en de gaten passen beter bij elkaar. Vijf assen tegelijk betaal je mee, dus kijk of je werk dat nodig heeft. Sneller frezen doet hij hier niet. Het aandeel verhogen is geen doel: voor een blok met schuine gaten maakt het het programmeren duurder.',
        },
      ],
      practice: [
        {
          q: 'Op een vijfassige freesmachine kan het werkstuk ook kantelen en draaien. Deze woorden horen daarbij. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Draai-kanteltafel', 'Een tafel die kantelt en ronddraait'],
            ['3+2-bewerking', 'Kantelen naar een vaste hoek, dan frezen met X, Y en Z'],
            ['Simultaan vijfassig', 'Alle vijf assen bewegen tegelijk'],
            ['Werkbereik', 'De ruimte die de machine kan bereiken'],
          ],
          why: 'De tafel zorgt voor de twee extra bewegingen. Bij 3+2 staan die stil tijdens het frezen, en dat is genoeg voor schuine gaten en vlakken. Alleen voor een gebogen vlak moeten alle vijf tegelijk bewegen, en dat is moeilijker te programmeren.',
        },
        {
          q: 'Een vijfassige freesmachine kan het gereedschap of het werkstuk kantelen. Je hoeft het werkstuk dan minder vaak los te maken en om te draaien. Welke nadelen heeft zo’n machine? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Je bent per stuk meer tijd kwijt aan omdraaien en vastzetten', 'De machine is duurder', 'Het programma maken kost meer', 'De kanten van het stuk passen minder goed op elkaar', 'Er past vaak een minder groot werkstuk in'],
          answers: ['De machine is duurder', 'Het programma maken kost meer', 'Er past vaak een minder groot werkstuk in'],
          why: 'Twee extra assen maken de machine duurder en het programma ingewikkelder. En een tafel die kantelt, neemt ruimte in. Omdraaien kost juist minder tijd. De kanten passen ook beter op elkaar, want het stuk blijft vastzitten.',
        },
      ],
      situation: {
        scene: 'Investeringsoverleg bij een toeleverancier voor de halfgeleiderindustrie in de regio Eindhoven. Engineering wil een simultaan vijfassige machine; de directeur vraagt jou of dat “de toekomst” is.',
        ask: 'Wat vraag je om het concreet te maken?',
        model: 'Welke werkstukken gaan erop, en hoeveel daarvan hebben echt vrije vormen, tegenover blokken die met 3+2 ook kunnen? Hoeveel opspanningen en ombouwuren besparen we per jaar, en hoeveel afkeur zit er nu op maten tussen kanten? En hebben we de CAM-licenties, de programmeurs en de simulatie om simultaan veilig te draaien? Dan weten we of dit de toekomst is, of een dure 3+2-machine.',
        rubric: [
          'Splitst de werkstukken in vrije vormen en 3+2-werk',
          'Vraagt naar bespaarde opspanningen en afkeur tussen kanten',
          'Vraagt naar CAM, programmeurs en simulatie als voorwaarde',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit wat het verschil is tussen 3+2 en simultaan vijfassig, en wanneer welke loont.',
      terms: [
        { term: 'Draai-kanteltafel', def: 'Een machinetafel die kantelt en ronddraait, zodat de frees vijf kanten van een werkstuk bereikt.' },
        { term: '3+2-bewerking', def: 'Het werkstuk naar een vaste hoek kantelen en dan met X, Y en Z frezen; de draaiassen staan vast.' },
        { term: 'Simultaan vijfassig', def: 'Alle vijf assen bewegen tegelijk; nodig voor gekromde vrije vormen zoals schoepen.' },
      ],
    },
    {
      id: 'eng.machining.drill',
      gist: 'Een spiraalboor maakt goedkope maar onnauwkeurige gaten, een paar honderdsten te groot; lees op de tekening welk gat het moet zijn.',
      film: 'eng.machining.drill',
      figure: 'eng.machining.drill',
      title: 'Boren: de basis',
      pre: [
        {
          lintOk: '"Both equally fast" is the central mistake here: equal cutting speed taken for equal spindle speed.', q: 'Een boor van 6 mm en een boor van 24 mm dik moeten aan de buitenrand even snel langs het metaal gaan. Hoe snel laat je ze ronddraaien?',
          options: ['De dikke vier keer zo snel als de dunne', 'Allebei even snel', 'De dunne vier keer zo snel als de dikke', 'De dunne twee keer zo snel als de dikke'],
          answer: 'De dunne vier keer zo snel als de dikke',
          why: 'De rand van de dikke boor legt per rondje een vier keer zo lange weg af. De dunne moet dus vier keer zo vaak rond om dezelfde snelheid te halen. Die snelheid langs het metaal heet de snijsnelheid.',
        },
      ],
      parts: [
        {
          id: 'drill',
          title: 'De spiraalboor',
          teach: [
            'Bijna elk onderdeel heeft gaten: voor bouten, pennen, olie of kabels. Het standaardgereedschap is de spiraalboor: een staaf met twee snijkanten aan de punt en twee groeven die er als een spiraal omheen lopen. Langs elke spaangroef draaien de spanen naar buiten.\n\nDe punt is een kegel. De hoek van die kegel heet de tophoek: bij gewone boren van snelstaal (HSS) is dat 118°. Boren van hardmetaal, een veel harder gereedschapsmateriaal, zijn duurder, maar boren veel sneller.',
          ],
          why: [
            'Twee snijkanten aan de punt snijden mee in een kegel, en de spiralen voeren de spanen naar buiten. Zo is de boor een compleet gereedschap voor een rond gat.',
          ],
          simpler: [
            'Denk aan een schroef van Archimedes, de spiraal die water omhoog brengt. De draaiende spiraal voert het water langs de groeven naar boven. Een spiraalboor voert de spanen op dezelfde manier langs zijn groeven af, terwijl de snijkanten aan de punt het snijwerk doen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'walk',
          title: 'Aanboren tegen weglopen',
          teach: [
            'Een boor die op een vlak oppervlak begint, glijdt een fractie opzij voordat hij grijpt. Dat heet weglopen. Daarom zet je eerst een kort kuiltje met een centreerboor: een korte, stijve boor met een brede punt. Daarin vindt de spiraalboor meteen zijn plek.\n\nOp CNC-machines gebruiken ze daar vaak een NC-aanboorder (spot drill) voor; het idee is hetzelfde.',
          ],
          why: [
            'Op een vlak oppervlak heeft de punt geen houvast en glijdt hij opzij voordat hij grijpt. Een kuiltje geeft de punt een plek om in te vallen.',
          ],
          simpler: [
            'Denk aan een wandelstok op gladde tegels. Zonder houvast glijdt de punt weg; staat hij in een kuiltje tussen de tegels, dan blijft hij staan. Zo geeft een aanboorder de boor houvast.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'rpm',
          title: 'Toerental per diameter',
          teach: [
            'Het toerental reken je als bij draaien: n = Vc × 1.000 / (π × D), met Vc de snijsnelheid in m/min en D de diameter in mm. Een HSS-boor loopt in gewoon zacht staal op zo’n 20 tot 30 m/min, een hardmetalen boor op zo’n 80 tot 120.\n\nEen HSS-boor van Ø8 op 25 m/min: 25.000 / (π × 8) = 25.000 / 25,1 = 995 omw/min. Wie één toerental voor alle boren laat staan, verbrandt de dikke en laat de dunne schrapen.',
          ],
          why: [
            'Een dikke boor heeft een grotere omtrek, dus bij hetzelfde toerental snijdt hij veel sneller. Laat je het toerental staan, dan wordt de dikke boor te heet en loopt de dunne te langzaam.',
          ],
          simpler: [
            'Denk aan een plafondventilator. Bij hetzelfde toerental raast de punt van een blad veel sneller door de lucht dan het stuk bij de as. Een brede boor is zo’n bladpunt: hij snijdt sneller en wordt te heet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'holes',
          title: 'Soorten gaten',
          teach: [
            'Een gat is niet zomaar een gat. Op tekening kan het een doorgaand gat zijn of een blind gat, met een bodem. Het kan een gat voor schroefdraad zijn, of een passend gat voor een pen, met een tolerantie van een paar honderdsten.\n\nEen geboord gat is goedkoop maar niet precies: een paar honderdsten te groot, en de plek schuift een beetje. Voor alles wat nauwer moet, komt er een tweede gereedschap achteraan. Lees dus altijd wat er bij het gat op tekening staat.',
          ],
          why: [
            'Een boor snijdt nooit helemaal rond en recht: de punt en de snijkanten wijken een fractie af. Daardoor is een geboord gat wat te groot en niet precies op zijn plek, dus nauwe passingen vragen een tweede gereedschap.',
          ],
          simpler: [
            'Denk aan een broek die in de winkel ruw op lengte is geknipt. Hij is nooit precies goed, dus de kleermaker stikt hem bij op maat. Een geboord gat is ruw op maat, en een vervolgstap maakt hem precies.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'plate',
          title: 'Vier gaten in een plaat',
          example: {
            kind: 'worked',
            text: 'Een stalen plaat krijgt vier doorgaande gaten van Ø8 voor bouten, 20 mm diep, op een bewerkingscentrum.\n\nStap 1: aanboren met een NC-aanboorder, een paar seconden per gat. Stap 2: boren met een HSS-spiraalboor van Ø8 op 25 m/min: 995 omw/min. Bij een voeding van 0,15 mm/omw, aangenomen uit de tabel van de boorleverancier, is de voedingssnelheid 0,15 × 995 = 149 mm/min. Dus 20 / 149 = 0,13 minuut: zo’n 8 seconden per gat.\n\nMet een hardmetalen boor op 100 m/min en dezelfde voeding: 3.980 omw/min, 597 mm/min, 2 seconden per gat. Vier keer sneller, maar de boor kost veel meer.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Eerst aanboren, anders loopt hij weg. En zet die achtjes niet op dezelfde toeren als de drietjes, dan brand je ze op.”',
      recall: [
        {
          q: 'Je boort met kleine en grote boren en laat één toerental staan voor allemaal. Wat gebeurt er?',
          options: ['De dikke boor verbrandt en de dunne schraapt', 'De dunne boor verbrandt en de dikke schraapt', 'De boren snijden even snel, de diameter doet er niet toe', 'De boorsteel wordt warm, de snijkanten blijven koel'],
          answer: 'De dikke boor verbrandt en de dunne schraapt',
          why: 'Een dikke boor heeft een grotere omtrek en snijdt bij hetzelfde toerental veel sneller, dus hij wordt te heet. Een dunne boor snijdt dan te langzaam en schraapt.',
        },
        {
          q: 'Voordat je met een spiraalboor een gat boort, maak je met een korte, stijve boor een klein kuiltje. Waarom?',
          hint: 'Stel je de punt van een lange boor voor op een glad vlak. Wat doet die op het eerste moment?',
          options: ['Om de spiraalboor bij het uitkomen te beschermen', 'Zodat de spiraalboor bij het begin niet opzij glijdt', 'Om bij de eerste slag minder koelvloeistof te gebruiken', 'Omdat de boor anders te heet wordt'],
          answer: 'Zodat de spiraalboor bij het begin niet opzij glijdt',
          why: 'De punt van een spiraalboor is in het midden niet scherp, en de boor is lang en buigzaam. Op een glad vlak zoekt hij dus zijn eigen weg. In het kuiltje ligt de punt meteen vast, en komt het gat op de goede plek.',
        },
        {
          q: 'De punt van een spiraalboor is een kegel. Een heel spitse punt slijt snel in staal, een vlakke punt glijdt weg. Welke hoek heeft de punt van een gewone boor van snelstaal (HSS)?',
          options: ['60°', '90°', '118°', '180°'],
          answer: '118°',
          why: '118° is iets stomper dan een rechte hoek: sterk genoeg voor gewoon staal en nog spits genoeg om te centreren. Slijp je zelf na, houd dan deze hoek aan.',
        },
        {
          q: 'Een gat moet volgens de tekening 10 mm breed zijn en mag hooguit 0,015 mm groter uitvallen. Is een gewone boor daar genoeg voor?',
          options: ['Ja, een boor van 10 mm maakt een gat van 10 mm', 'Ja, als de boor scherp is en het toerental goed staat', 'Nee, daar is een iets grotere boor voor nodig', 'Nee, na het boren komt er nog een ruimer aan te pas'],
          answer: 'Nee, na het boren komt er nog een ruimer aan te pas',
          why: 'Een boor trilt en slingert iets, dus het gat valt een paar honderdsten tot een tiende millimeter te groot uit. Dat is al meer dan mag. Boor daarom iets te klein, en laat een ruimer het laatste beetje weghalen.',
        },
        {
          q: 'Een order heeft maar een paar gaten, een andere duizenden. Waarom loont een dure hardmetalen boor eerder bij de grote order?',
          options: ['Omdat hardmetaal veel nauwkeuriger boort dan HSS', 'De tijdwinst per gat telt op, tegen een hogere prijs van de boor', 'Omdat HSS-boren boven een bepaalde ordergrootte niet te gebruiken zijn', 'Omdat hardmetaal geen centreerboor of aanboorder nodig heeft'],
          answer: 'De tijdwinst per gat telt op, tegen een hogere prijs van de boor',
          why: 'Een hardmetalen boor is duur maar boort veel sneller. Bij een paar gaten haal je de prijs niet terug, bij duizenden gaten wel.',
        },
      ],
      practice: [
        {
          q: 'Je ziet een collega een gat boren en hoort deze vier woorden. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Spiraalboor', 'Twee snijkanten aan de punt en spiraalvormige groeven'],
            ['Tophoek', 'De hoek van de kegelvormige punt'],
            ['Weglopen', 'De boor glijdt opzij voordat hij grijpt'],
            ['Centreerboor', 'Een korte, stijve boor voor een startkuiltje'],
          ],
          why: 'Een spiraalboor heeft in het midden van de punt geen scherpe snijkant, dus op een glad vlak glijdt hij eerst opzij. Dat is weglopen. Een korte, stijve centreerboor maakt vooraf een kuiltje, en daarin vindt de kegelpunt houvast.',
        },
        {
          q: 'In een stalen plaat moet een gat komen voor een pen die er strak in past. Het gat mag hooguit een honderdste millimeter afwijken. In welke volgorde maak je het?',
          kind: 'order',
          items: ['Met een korte, stijve boor een kuiltje op de juiste plek maken', 'Met een spiraalboor in dat kuiltje een iets te klein gat boren', 'Dat gat met een ruimer op de juiste maat brengen'],
          why: 'Zonder kuiltje loopt de spiraalboor over het gladde staal weg. Een geboord gat wijkt al snel een paar honderdsten af, en dat is te grof voor deze pen. De ruimer haalt er nog een dun laagje af. Hij volgt het gat dat er al is, dus een scheef gat maakt hij niet recht.',
        },
      ],
      situation: {
        scene: 'Gembawalk in een plaatwerkerij die ook verspaant. Bij een kolomboormachine liggen drie gebroken boren op de werkbank. De operator zegt: “Die boren zijn tegenwoordig rommel.”',
        ask: 'Wat vraag je?',
        model: 'Op welk toerental en met welke voeding boor je, en waar komen die waarden vandaan? Zet je eerst een centreergat? Welke boren breken: de dunne of de dikke, en bij het aansnijden, halverwege of bij het doorboren? Als het toerental voor alle maten gelijk staat, krijgt een dikke boor te veel snijsnelheid en een dunne te weinig. Kunnen we een tabel met toerentallen per diameter aan de machine hangen?',
        rubric: [
          'Vraagt naar toerental en voeding, en waar die vandaan komen',
          'Vraagt naar centreren en het moment van breken',
          'Stelt een simpele toerentaltabel per diameter voor',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit hoe een spiraalboor werkt en waarom een geboord gat niet altijd goed genoeg is.',
      terms: [
        { term: 'Spiraalboor', def: 'De standaardboor: twee snijkanten aan de punt en twee spiraalvormige groeven voor de spanen.' },
        { term: 'Spaangroef', def: 'De spiraalvormige groef in een boor of frees waarlangs de spanen naar buiten gaan.' },
        { term: 'Tophoek', def: 'De hoek van de kegelvormige punt van een boor; 118° bij gewone HSS-boren.' },
        { term: 'Weglopen', def: 'Een boor die bij het aansnijden een fractie opzij glijdt, waardoor het gat op de verkeerde plek of scheef komt.' },
        { term: 'Centreerboor', def: 'Een korte, stijve boor die een kuiltje maakt, zodat de spiraalboor niet wegloopt.' },
        { term: 'Blind gat', def: 'Een gat met een bodem, dat niet door het werkstuk heen gaat.' },
      ],
    },
    {
      id: 'eng.machining.holes',
      gist: 'Een passend gat krijgt een ISO 286-code zoals H7 (bij Ø10: 0 tot +0,015 mm); boor iets te klein en ruim of kotter op maat.',
      film: 'eng.machining.holes',
      figure: 'eng.machining.drill',
      title: 'Gaten op maat: ruimen, tappen, kotteren',
      pre: [
        {
          lintOk: 'H read as hardness (as in HB or HRC) is a real mix-up for someone who does not know the ISO tolerance letters.', q: 'Op een tekening staat bij een gat “Ø10 H7”. Wat betekent H7?',
          hint: 'Het is een hoofdletter met een cijfer, direct achter de maat. Waar zou zoiets achter een maat over gaan?',
          options: ['Het gat moet 7 mm diep zijn, met een kleine marge', 'De hardheidsklasse van het materiaal rond het gat', 'Een tolerantie: het gat mag 10,000 tot 10,015 mm zijn', 'Een patroon van zeven gaten van Ø10'],
          answer: 'Een tolerantie: het gat mag 10,000 tot 10,015 mm zijn',
          why: 'De maat voor het gat is 10 mm, en H7 zegt hoeveel hij mag afwijken: hier van 10,000 tot 10,015 mm. Zo past een pen van een andere leverancier ook. De letter geeft de ligging en het cijfer hoe breed de band is (norm ISO 286).',
        },
      ],
      parts: [
        {
          id: 'h7',
          title: 'De H7-tolerantie',
          teach: [
            'Een passend gat krijgt een tolerantie als een letter met een cijfer, volgens de norm ISO 286. H7 is de meest gebruikte voor gaten: de H zegt dat het gat nooit kleiner mag zijn dan de nominale maat (de kale maat op tekening), het cijfer 7 hoe breed de band is. Bij Ø10 is dat 0 tot +0,015 mm, bij Ø40 0 tot +0,025 mm.\n\nDe as of pen die erin gaat, heeft ook zo’n code. Samen heten ze een passing.',
          ],
          why: [
            'Een pen en een gat moeten op elkaar passen, en dat kan alleen met afspraken over hoe groot elk mag zijn. De letter zegt waar de band begint en het cijfer hoe breed hij is.',
          ],
          simpler: [
            'Denk aan een brievenbus en een brief. De sleuf moet minstens zo groot zijn als de brief, maar ook niet veel groter. De tolerantie van een gat geeft zo de ondergrens en de breedte van de marge.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fit',
          title: 'Passingen en kalibers',
          teach: [
            'De passing bepaalt hoe het aanvoelt. H7/g6 is een spelingspassing (clearance fit): de pen schuift erin. H7/p6 is een perspassing (interference fit): de pen is iets dikker dan het gat, moet erin geperst worden en zit dan vast.\n\nBij de machine controleer je een H7-gat vaak met een gaat/gaat-niet-kaliber: de ene pen moet erin, de andere niet. Geen getal aflezen, dus snel en moeilijk fout te doen.',
          ],
          why: [
            'Of een pen schuift of vastzit, hangt af van of hij kleiner of groter is dan het gat. Een kaliber toetst dat zonder meten: past de ene pen wel en de andere niet, dan zit het getal binnen de band.',
          ],
          simpler: [
            'Denk aan een sleutel en een slot. Past de sleutel net, dan draait hij soepel; is de sleutel te dik, dan moet je forceren. Een kaliber is zo’n sleutel: past hij wel, dan zit het gat binnen de maat.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'ream',
          title: 'Ruimen en kotteren',
          teach: [
            'Ruimen. Voor een H7-gat boor je iets te klein en haalt een ruimer de laatste 0,1 tot 0,3 mm op de diameter weg. Voor Ø10 H7: boren op Ø9,8, ruimen op Ø10.\n\nKotteren. Grotere passende gaten, zoals Ø40 H7 voor een lager, maak je met een kotterkop (boring head): een gereedschap met één verstelbare snijkant dat het voorgeboorde gat uitdraait. De snijkant is op een paar micron (duizendsten van een millimeter) in te stellen.',
          ],
          why: [
            'Een boor maakt het gat te groot en wat ruw, dus laat je een paar tienden over voor een gereedschap dat alleen nog afwerkt. Een ruimer snijdt dat laatste laagje licht en gelijkmatig weg.',
          ],
          simpler: [
            'Denk aan een zandbak. Eerst schep je ruw het zand weg, daarna haal je met een lat het laatste laagje glad. Zo doet de boor het ruwe werk en haalt de ruimer het laatste laagje weg.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tap',
          title: 'Schroefdraad tappen',
          teach: [
            'Tappen. Voor schroefdraad boor je eerst het kerngat: de maat van de schroef min de spoed (pitch), de afstand tussen twee gangen. Voor M8, met een spoed van 1,25 mm, is dat 8 − 1,25 = 6,75, en in de praktijk een boor van 6,8.\n\nDaarna snijdt een tap de draad. Taps breken makkelijk, vooral in een blind gat waar de spanen niet weg kunnen. Een gebroken tap in een bijna klaar werkstuk betekent vaak afkeur.',
          ],
          why: [
            'Een tap snijdt schroefdraad door materiaal weg te nemen. Het kerngat moet daarom net zo groot zijn als de kern van de schroef, anders blijft er te veel of te weinig materiaal voor de draad over.',
          ],
          simpler: [
            'Denk aan een schroef in een muurplug. Is het boorgat te groot, dan zit de plug los; is het te klein, dan krijg je de plug er niet in en breekt hij. Het gat voor de draad moet net passen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'plate',
          title: 'Paspengaten en draadgaten',
          example: {
            kind: 'worked',
            text: 'Een stalen plaat krijgt twee paspengaten van Ø10 H7, voor pennen die de plaat precies op zijn plek zetten, en vier draadgaten M8.\n\nPaspengaten: aanboren, boren op Ø9,8, ruimen op Ø10 H7. Het gat moet tussen 10,000 en 10,015 mm meten. De ruimer haalt 0,2 mm op de diameter weg, binnen de 0,1 tot 0,3 die leveranciers aanraden.\n\nDraadgaten: aanboren, kerngat Ø6,8, tappen M8. Controle: een gaat/gaat-niet-pen Ø10 H7 voor de paspengaten, een draadkaliber (thread gauge) voor de M8. Vijf gereedschappen voor zes gaten.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Boor hem op negen-acht en ruim hem na, dan zit je midden in de H7. Rechtstreeks met een tienmillimeterboor zit je er zo een paar honderdsten boven.”',
      recall: [
        {
          q: 'Een nieuwe operator boort het gat voor schroefdraad duidelijk kleiner dan de kerngatmaat, in de hoop op een sterkere draad, en gaat dan tappen. Wat verwacht je?',
          options: [
            'De tap breekt sneller, want hij moet dan veel meer metaal wegsnijden',
            'De tap breekt minder snel, want een krap gat houdt hem mooi recht',
            'De tap snijdt een kleinere draad, want het gat bepaalt welke maat eruit komt',
            'De tap breekt sneller, want een dunnere boor laat een ruwe wand achter',
          ],
          answer: 'De tap breekt sneller, want hij moet dan veel meer metaal wegsnijden',
          hint: 'Denk aan wat er voor de tap nog te doen is als de boor eruit is.',
          why: 'Een kleiner gat laat meer metaal over voor de tap. Dat vraagt meer kracht en geeft de spanen minder ruimte, dus de tap breekt eerder, en dat betekent vaak afkeur van een bijna klaar werkstuk.',
        },
        {
          q: 'Een gat moet volgens de tekening tussen 10,000 en 10,015 mm zijn (Ø10 H7). Je meet 9,995 mm. Een collega zegt: “Dat scheelt maar vijf duizendste.” Wat doe je?',
          hint: 'Leg de gemeten maat naast de twee grenzen op de tekening. Wat merkt de pen die erin moet?',
          options: ['Goedkeuren, want het scheelt minder dan een honderdste', 'Goedkeuren, want het gat mag ook iets onder de 10 zitten', 'Afkeuren, want het gat is kleiner dan de ondergrens', 'Afkeuren, want het gat is groter dan de bovengrens'],
          answer: 'Afkeuren, want het gat is kleiner dan de ondergrens',
          why: 'De pen die erin moet, rekent op minstens 10,000 mm. Is het gat kleiner, dan klemt hij. Bij een hoofdletter H is de genoemde maat de ondergrens. Een te klein gat kun je vaak nog redden met een ruimer.',
        },
        {
          lintOk: 'A 40 mm twist drill at low speed is what many would try first for a 40 mm hole; the why says a big drill is too inaccurate.', q: 'In een huis komt een lager. Het gat moet 40 mm wijd zijn en mag hooguit 0,025 mm te groot uitvallen (Ø40 H7). Hoe maak je zo’n gat?',
          options: ['Met een tap, want die snijdt een nauwkeurig gat', 'Kleiner boren en dan uitdraaien met een verstelbare snijkant', 'Met een spiraalboor van Ø40 op een laag toerental', 'Met een centreerboor en een goede stroom koelvloeistof'],
          answer: 'Kleiner boren en dan uitdraaien met een verstelbare snijkant',
          why: 'Een grote boor zit er al gauw een tiende naast, veel meer dan 0,025 mm. Daarom boor je eerst te klein. Daarna haalt een snijkant die je heel fijn kunt verstellen het laatste randje weg. Dat heet kotteren.',
        },
        {
          q: 'Je wilt een pen in een gat steken. Op de tekening staat bij het gat H7 en bij de pen g6. Wat weet je pas als je die twee codes samen leest?',
          hint: 'Denk aan het gewone woord: kleding die past. Wat wordt daarbij met wat vergeleken?',
          options: ['Hoe ruim het gat zelf mag uitvallen', 'Met welke boor je het gat maakt', 'Of de pen straks schuift of klem zit', 'Hoe je het werkstuk vastzet bij het boren'],
          answer: 'Of de pen straks schuift of klem zit',
          why: 'H7 zegt iets over het gat, g6 over de pen. Pas samen weet je hoeveel ruimte ertussen blijft. Met g6 schuift de pen, met p6 moet je hem erin persen. Zo’n combinatie heet een passing.',
        },
        {
          q: 'Een pen moet vrij in een gat schuiven en er makkelijk weer uit komen. Een passing zegt hoe de maten van pen en gat bij elkaar horen. Welke kies je?',
          options: ['Een pen die iets dikker is dan het gat (H7/p6)', 'Een pen die nog dikker is dan bij H7/p6, voor de zekerheid', 'Dat maakt niet uit, want de ruimer bepaalt de maat', 'Een pen die iets dunner is dan het gat (H7/g6)'],
          answer: 'Een pen die iets dunner is dan het gat (H7/g6)',
          why: 'Met een beetje speling schuift de pen. Is hij dikker dan het gat, dan moet hij erin geperst worden en blijft hij zitten: dat wil je bij een lager, niet bij een pen die eruit moet. Het heet een spelingspassing en een perspassing.',
        },
      ],
      practice: [
        {
          q: 'Deze codes en woorden kom je tegen bij gaten en pennen op een tekening. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['H7', 'Een gat dat niet kleiner mag zijn dan de nominale maat'],
            ['g6', 'Een spelingspassing: de pen schuift erin'],
            ['p6', 'Een perspassing: de pen moet erin geperst worden'],
            ['Gaat/gaat-niet-kaliber', 'De ene pen moet erin, de andere niet'],
          ],
          why: 'De hoofdletter hoort bij het gat, de kleine letter bij de pen. Het gat blijft H7 en je kiest de pen erbij: g6 valt net kleiner uit en schuift, p6 valt groter uit en klemt. Een kaliber voelt snel of het gat klopt.',
        },
        {
          q: 'Je snijdt schroefdraad in een gat dat niet door het werkstuk heen gaat. Dat doe je met een tap, een dun gereedschap in de vorm van een schroef. Wat kan er misgaan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De tap breekt', 'Het gat in het werkstuk wordt door de tap dieper', 'De spanen kunnen niet weg', 'Een bijna klaar werkstuk wordt afgekeurd', 'De afstand tussen de draadgangen verandert'],
          answers: ['De tap breekt', 'De spanen kunnen niet weg', 'Een bijna klaar werkstuk wordt afgekeurd'],
          why: 'In een dicht gat hopen de spanen zich onderin op. De tap loopt vast en knapt af, en een stuk gehard staal krijg je er bijna niet meer uit. Omdat tappen vaak als laatste komt, gooi je een bijna klaar stuk weg.',
        },
      ],
      situation: {
        scene: 'Een kwaliteitsengineer bij een machinebouwer laat je een bak afgekeurde frames zien: de paspennen gaan er niet in, of zitten los. Het gat staat op tekening als Ø10 H7.',
        ask: 'Wat vraag je?',
        model: 'Hoe wordt het gat nu gemaakt: alleen geboord, of geboord en geruimd? Met welke voorboormaat, dus hoeveel laten we over voor de ruimer? Hoe controleren we het bij de machine, met een gaat/gaat-niet-pen of met een schuifmaat? En welke pen gaat erin, voor een spelingspassing of een perspassing? Als we nu rechtstreeks op Ø10 boren, is boren op 9,8 en ruimen de eerste stap.',
        rubric: [
          'Vraagt naar de bewerkingsvolgorde: boren, ruimen',
          'Vraagt naar de meetmethode bij de machine',
          'Vraagt welke passing de tekening bedoelt',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat H7 betekent en waarom een passend gat meer kost dan een boutgat.',
      terms: [
        { term: 'Passing', def: 'De combinatie van de toleranties van gat en as, die bepaalt of een deel schuift of vastzit.' },
        { term: 'H7', def: 'De meest gebruikte tolerantieklasse voor gaten (ISO 286): nooit kleiner dan nominaal, bij Ø10 tot 0,015 mm groter.' },
        { term: 'Kerngat', def: 'Het gat dat je boort voordat je tapt: schroefmaat min spoed, bijvoorbeeld 6,8 mm voor M8.' },
        { term: 'Tappen', def: 'Schroefdraad in een gat snijden met een tap.' },
        { term: 'Kotteren', def: 'Een voorgeboord gat uitdraaien op een nauwkeurige maat met een verstelbare kotterkop.' },
      ],
    },
    {
      id: 'eng.machining.deephole',
      gist: 'Boven zo’n 3 tot 5 × D draait diep boren om spaanafvoer; onder meer pikken, koeling door de spil en een kanonboor lossen dat op.',
      film: 'eng.machining.deephole',
      figure: 'eng.machining.drill',
      title: 'Diep boren: spanen eruit krijgen',
      pre: [
        {
          q: 'Een boor van 20 mm dik maakt zonder moeite een gat van 20 mm diep. Een boor van 2 mm dik, op de goede snelheid, breekt bij dezelfde diepte steeds. Wat helpt waarschijnlijk het meest?',
          options: ['Harder doordrukken, zodat de boor korter in het gat zit', 'Een boor van harder staal nemen, die minder snel slijt', 'Dikkere koelvloeistof gebruiken, die beter blijft plakken', 'De boor af en toe terugtrekken, zodat de krullen eruit komen'],
          answer: 'De boor af en toe terugtrekken, zodat de krullen eruit komen',
          why: 'Het dunne gat is tien keer zo diep als breed, het dikke maar één keer. In zo’n smalle schacht raken de groeven van de boor vol met spanen (metaalkrullen). Hij loopt vast en breekt. Harder drukken maakt meer spanen, en harder staal breekt juist sneller.',
        },
      ],
      parts: [
        {
          id: 'ld',
          title: 'De verhouding L/D',
          teach: [
            'Het getal dat bij diepe gaten alles bepaalt, is de diepte gedeeld door de diameter: L/D. Een gat van Ø6 en 90 mm diep is 15 × D.\n\nTot zo’n 3 tot 5 × D boort een gewone spiraalboor in één keer door. Daarboven raakt elke spaangroef vol, de spanen lopen vast, de punt wordt heet en de boor breekt of loopt scheef. Boven zo’n 10 × D spreken leveranciers van diepboren, met eigen technieken.',
          ],
          why: [
            'Een boor voert spanen af door zijn groeven. Hoe dieper het gat in verhouding tot de diameter, hoe langer die weg, en hoe eerder de groeven volstoppen.',
          ],
          simpler: [
            'Denk aan een milkshake door een rietje. Door een kort, wijd rietje stroomt alles vlot. Is het rietje lang en smal, dan blijft de dikke massa erin steken. Zo lopen de groeven van een boor dicht in een diep, smal gat.',
          ],
          ask: ['r1'],
        },
        {
          id: 'peck',
          title: 'Pikken en koeling door de spil',
          teach: [
            'Bij pikboren gaat de boor een stukje in, trekt zich terug om de spanen te lossen, en gaat weer verder. In G-code, de taal van het CNC-programma, is dat de boorcyclus G83. Het werkt met gewone boren, maar elke terugtrekking kost tijd.\n\nBij koeling door de spil krijgt een hardmetalen boor met koelkanalen koelvloeistof onder hoge druk door de spil en de boor heen. De vloeistof koelt de punt en spoelt de spanen langs de groeven naar buiten, vaak zonder te pikken.',
          ],
          why: [
            'Terugtrekken haalt de boor uit het gat, zodat de spanen uit de groeven kunnen vallen. Koeling door de spil duwt ze juist onder druk naar buiten, zonder dat de boor hoeft te stoppen.',
          ],
          simpler: [
            'Denk aan een zwabber. Na elk stuk vloer stop je om hem uit te spoelen, en dat kost tijd. Een zwabber die zichzelf schoonspoelt terwijl je doorgaat, scheelt al dat stoppen. Pikken is het stoppen en uitspoelen; koeling door de spil spoelt onderweg door.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'gun',
          title: 'Kanonboor en afweging',
          teach: [
            'Zulke boren halen volgens leveranciers zo’n 12 tot 30 × D, met eerst een korte boor voor een geleidegat (pilot hole). Nog dieper, of extreem recht, wordt het een kanonboor: een boor met één snijkant en een holle schacht. De koelvloeistof gaat met hoge druk door de schacht en neemt de spanen mee via een groef aan de buitenkant.\n\nDiep boren draait dus om spaanafvoer: de spanen eruit krijgen voordat ze vastlopen. De snede zelf is het probleem niet.',
            'Wat de procesengineer afweegt: pikken met een goedkope boor op een machine zonder koeling door de spil, of een dure hardmetalen boor die in één keer doorboort maar een machine met hogedrukkoeling vraagt. Bij een paar stuks wint vaak pikken; bij series meestal koeling door de spil.\n\nKijk ook in de spanenbak: lange slierten of blauw verkleurde spanen betekenen dat de afvoer of de koeling tekortschiet.',
          ],
          why: [
            'Een kanonboor heeft maar een snijkant en volgt zijn eigen gat. Vloeistof onder hoge druk gaat door de holle schacht naar de punt en neemt de spanen mee naar buiten via de groef.',
            'Een goedkope boor met pikken betaalt in tijd per gat. Een dure boor met hogedrukkoeling betaalt vooraf in gereedschap en machine, en wint die tijd terug als er veel stuks zijn.',
          ],
          simpler: [
            'Denk aan iemand die een put boort met een holle buis. Water gaat door de buis omlaag en perst de modder langs de buitenkant omhoog. Zo blijft de bodem schoon, ook als het gat heel diep wordt.',
            'Denk aan een klusser die zo nu en dan een gat in de muur boort: een goedkope handboor is prima. Een aannemer die voortdurend gaten boort, koopt een duur apparaat dat sneller werkt.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'block',
          title: 'Een hydraulisch blok',
          example: {
            kind: 'faded',
            text: 'Een hydraulisch blok krijgt per stuk één gat van Ø6 en 90 mm diep (15 × D); 10.000 stuks per jaar. Optie A: een HSS-boor, pikboren in stappen van 6 mm. Aangenomen voedingssnelheid 100 mm/min: 90 / 100 = 0,9 minuut = 54 seconden snijden. Plus 15 keer terugtrekken en weer insteken, elk zo’n 2 seconden: 30 seconden. Samen 84 seconden.\n\nOptie B: een hardmetalen boor met koeling door de spil, op een aangenomen 400 mm/min, zonder pikken. Het korte geleidegat laten we buiten beschouwing.',
            ask: 'Hoe lang duurt optie B per gat, en hoeveel uur per jaar scheelt het?',
            reveal: 'B: 90 / 400 = 0,225 minuut = 13,5 seconden. Verschil: 84 − 13,5 = 70,5 seconden per gat; × 10.000 = 705.000 seconden = 196 uur per jaar.\n\nDaar staan tegenover: een duurdere boor, een machine met koeling door de spil of een ombouw, en het geleidegat. Bij 196 uur per jaar is dat meestal snel terugverdiend. Vraag wel of de machine die druk echt haalt aan de boor, en of de koelvloeistof goed gefilterd wordt.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Vijftien keer D met een HSS-boor, dan sta je de hele dag te pikken. Zet er een boor met interne koeling in, dan gaat hij er in één keer doorheen.”',
      recall: [
        {
          q: 'Bij een diep gat trek je de boor steeds even terug om de spanen los te laten. Dat heet pikken. Waarom duurt het boren daardoor langer?',
          options: ['De boor draait bij het pikken veel langzamer', 'Elke keer terugtrekken en insteken kost tijd zonder snijden', 'De spanen worden bij het pikken dikker en zwaarder en blijven haken', 'Pikken vraagt een zwaardere spil en meer vermogen'],
          answer: 'Elke keer terugtrekken en insteken kost tijd zonder snijden',
          why: 'Zolang de boor omhoog en weer omlaag gaat, haalt hij geen metaal weg. Hoe dieper het gat, hoe vaker en hoe verder hij heen en weer moet. Koelvloeistof door de boor spoelt de spanen weg terwijl hij doorsnijdt, en dat scheelt die tijd.',
        },
        {
          q: 'De groeven van een gewone spiraalboor voeren de spanen goed af tot zo’n 3 à 5 keer de diameter. Je moet een gat van 10 mm breed en 30 mm diep boren. Wat heeft de boor nodig?',
          options: ['Niets bijzonders: hij kan in één keer door', 'Een lange kanonboor, want dit is al een diep gat', 'Vaak even terugtrekken om de spanen te lossen', 'Eerst een ruimer, om het gat open te maken'],
          answer: 'Niets bijzonders: hij kan in één keer door',
          why: '30 mm is drie keer de diameter, dus de spanen komen er vanzelf uit. Tussendoor terugtrekken (pikken) kost hier tijd en levert niets op. Pas bij diepere gaten lopen de groeven vol en is pikken of koeling door de boor nodig.',
        },
        {
          lintOk: 'Keeping the part from expanding is a real job of coolant, but not the main one in deep drilling.', q: 'Voor een heel diep gat gebruik je een boor waar koelvloeistof dwars doorheen stroomt. Koelvloeistof van buitenaf is niet genoeg. Wat doet de vloeistof onder in het gat vooral?',
          hint: 'Denk aan de onderkant van het gat. Wat maakt boren daar lastiger dan vlak onder het oppervlak?',
          options: ['Het gat gladder maken, zodat nabewerken niet nodig is', 'De boor smeren, zodat hij veel sneller kan draaien', 'De punt koelen en de metaalkrullen het gat uit spoelen', 'Het werkstuk koel houden, zodat het gat niet uitzet'],
          answer: 'De punt koelen en de metaalkrullen het gat uit spoelen',
          why: 'Van buitenaf komt vloeistof niet tot onder in een diep gat. Door de boor heen wel: ze komt precies bij de punt uit, waar de hitte ontstaat. Op de weg terug neemt ze de spanen mee door de groeven, zodat die niet vastlopen.',
        },
        {
          q: 'Een gat moet kaarsrecht worden en 40 keer zo diep als het breed is. Welk gereedschap past daar het best bij?',
          options: ['Een extra lange spiraalboor in één keer door', 'Een kanonboor met koeling onder hoge druk', 'Een hardmetalen spiraalboor met extra voeding', 'Een lange staaf met een beitel aan het eind'],
          answer: 'Een kanonboor met koeling onder hoge druk',
          why: 'Zo diep komen spanen er niet vanzelf uit. Een kanonboor heeft een holle schacht waar koelvloeistof onder hoge druk doorheen gaat, en die spoelt ze weg. Hij steunt ook op de gatwand, dus hij blijft recht. Een lange staaf of boor buigt.',
        },
        {
          q: 'Een klant bestelt een kleine serie met een diep gat. Je machine kan geen koeling door de boor heen spuiten. Wat is meestal het slimste?',
          options: ['Eerst een machine met hogedrukkoeling kopen', 'De HSS-boor in één keer laten doorboren zonder terug te trekken', 'Met een goedkope boor steeds even terugtrekken en meer tijd nemen', 'De diameter van het gat groter maken'],
          answer: 'Met een goedkope boor steeds even terugtrekken en meer tijd nemen',
          why: 'Bij een kleine serie telt de tijdwinst van dure koeling niet op. Zonder pikken lopen de groeven vol en breekt de boor.',
        },
      ],
      practice: [
        {
          q: 'Bij een diep gat raken de spanen moeilijk weg en dwaalt een lange boor snel af. Wat doet elk van deze middelen daaraan?',
          kind: 'match',
          pairs: [
            ['Pikboren', 'De boor trekt terug om spanen te lossen'],
            ['Koeling door de spil', 'Vloeistof onder druk spoelt de spanen weg'],
            ['Kanonboor', 'Een snijkant en een holle schacht voor heel diepe gaten'],
            ['Geleidegat', 'Een kort gat dat de lange boor in het spoor zet'],
          ],
          why: 'Hoe dieper het gat, hoe moeilijker de spanen eruit komen. Pikken lost dat op met heen en weer gaan, wat tijd kost. Spoelen door de spil gaat sneller. Een kanonboor is voor het diepste werk, en zo lang en slap dat hij een geleidegat nodig heeft.',
        },
        {
          q: 'Je boort diepe gaten in staal en kijkt in de bak met metaalkrullen. Welke krullen waarschuwen dat ze niet goed breken of dat het gat te heet wordt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Kleine, losse krullen', 'Lange slierten', 'Glanzende, schone krullen', 'Blauw verkleurde krullen', 'Een grote hoop krullen'],
          answers: ['Lange slierten', 'Blauw verkleurde krullen'],
          why: 'Lange slierten laten zien dat de krullen niet breken en blauwe krullen dat het gat te heet is geweest. Kleine losse krullen en een grote hoop zijn normaal.',
        },
      ],
      situation: {
        scene: 'Bij een maker van hydraulische blokken breken op één bewerkingscentrum elke week een paar boren in de lange olieboringen. De teamleider wil de pikstap kleiner zetten, “dan breken ze niet meer”.',
        ask: 'Wat vraag je voordat de pikstap wordt aangepast?',
        model: 'Wat is de L/D van die boringen, en welke boor zit erin: HSS, of hardmetaal met koelkanalen? Heeft de machine koeling door de spil, en welke druk komt er echt aan bij de boor? Hoe zien de spanen eruit? Een kleinere pikstap kost bij elk gat tijd. Als de spanen het probleem zijn, is koeling door de spil vaak de echte oplossing, en die kunnen we doorrekenen.',
        rubric: [
          'Vraagt naar L/D en het type boor',
          'Vraagt naar koeling door de spil en de echte druk',
          'Benoemt dat een kleinere pikstap cyclustijd kost en rekent het alternatief door',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom diepe gaten om spaanafvoer draaien, en wanneer koeling door de spil zich terugverdient.',
      terms: [
        { term: 'Pikboren', def: 'Boren in stapjes: de boor trekt zich steeds terug om de spanen te lossen (cyclus G83).' },
        { term: 'Koeling door de spil', def: 'Koelvloeistof onder hoge druk door de spil en de boor naar de punt, die de spanen naar buiten spoelt.' },
        { term: 'Kanonboor', def: 'Een boor met één snijkant en een holle schacht voor heel diepe, rechte gaten, met koelvloeistof onder hoge druk.' },
        { term: 'Spaanafvoer', def: 'Het afvoeren van de spanen uit het gat; bij diep boren het hoofdprobleem.' },
      ],
    },
    {
      id: 'eng.machining.holequality',
      gist: 'Een gat met de goede maat kan op de verkeerde plek zitten; positie is een diameter, dus check of de CMM diameter of straal rapporteert.',
      figure: 'eng.machining.drill',
      title: 'Gatkwaliteit: positie en haaksheid',
      pre: [
        {
          q: 'Een gat zit 0,03 mm te ver naar rechts en 0,04 mm te hoog. Een collega telt op: “Dan zit het hart 0,07 mm van de goede plek.” Wat zeg je?',
          options: ['Dat klopt, want je telt de twee afwijkingen op', 'Dat is te veel, want schuin is de weg korter', 'Dat is te weinig, want schuin is de weg langer', 'Dat is te veel, want de grootste van de twee telt'],
          answer: 'Dat is te veel, want schuin is de weg korter',
          why: 'Eerst opzij en dan omhoog is een omweg. De rechte lijn van de goede plek naar het hart is korter: hier 0,05 mm. Dat reken je uit met de stelling van Pythagoras, of de meetmachine doet het voor je.',
        },
      ],
      parts: [
        {
          id: 'tol',
          title: 'Positietolerantie',
          model: { id: 'eng.machining.holequality.tol', after: 0 },
          teach: [
            'Een gat kan de goede maat hebben en toch op de verkeerde plek zitten. Daarvoor heeft de tekening een positietolerantie volgens ISO 1101, de norm voor vorm- en plaatstoleranties: een kader met het teken ⌖, bijvoorbeeld Ø0,1, en de referentievlakken A, B en C (datums): de vlakken waarvandaan je meet.\n\nDe exacte plek staat er als theoretisch exacte maat: een maat in een rechthoekje, zonder eigen tolerantie. De as van het gat moet binnen een cilinder van Ø0,1 rond die exacte plek liggen.',
          ],
          why: [
            'De tolerantie legt een cilinder rond de exacte plek en kijkt alleen naar waar de as van het gat loopt. De maat van het gat zelf doet er daarbij niet toe.',
          ],
          simpler: [
            'Denk aan een dartbord. Het maakt niet uit hoe dik de pijl is; alleen telt waar de punt zit ten opzichte van het midden. Een positietolerantie is zo’n cirkel rond het doel, en het hart van het gat moet erin vallen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'calc',
          title: 'Afstand of positie?',
          teach: [
            'Een meetmachine (CMM) meet de afwijking in X en Y en rekent de positie uit: 2 × √(dx² + dy²). De factor 2 zit erin omdat de tolerantie een diameter is. Een gat dat 0,03 en 0,04 mm verschoven zit, ligt 0,05 mm van de exacte plek: positie 0,10.\n\nValkuil: sommige rapporten geven de afstand tot de exacte plek (een straal), andere de positie als diameter. Een afstand van 0,06 mm is positie 0,12, dus buiten een tolerantie van Ø0,1.',
          ],
          why: [
            'De tolerantie is een diameter, de gemeten afwijking is een afstand vanaf het midden. Een afstand is een straal, en een straal is de helft van een diameter. Daarom wordt hij verdubbeld.',
          ],
          simpler: [
            'Denk aan een pannenkoek op een bord. Je meet hoe ver hij van het midden ligt, de straal. Wil je weten hoe breed de cirkel is waarin hij mag liggen, dan moet je die afstand naar beide kanten rekenen.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.position', alt: 'Dezelfde verschuiving als afstand en als positie: 0,03 en 0,04 mm is een afstand van 0,05 mm en positie 0,10; een afstand van 0,06 mm is positie 0,12.' },
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Waarom verschuift een gat?',
          teach: [
            'Haaksheid zegt of het gat recht staat: de as moet loodrecht op referentievlak A staan, binnen bijvoorbeeld een cilinder van Ø0,05 over de diepte. Een boor die op een schuin of ruw oppervlak begint, kan scheef weglopen.\n\nOorzaken van een verschoven positie: een boor die zonder aanboren wegloopt, een grote uitsteeklengte, een mal die niet goed positioneert, een verkeerde offset (een opgeslagen correctiewaarde), en een machine die opwarmt. Opwarmen herken je doordat alle gaten in de loop van de dag langzaam dezelfde kant op schuiven.',
          ],
          why: [
            'Een boor die op een schuin of ruw oppervlak begint, wijkt af. Warmte laat de machine groeien, dus alle gaten schuiven in de loop van de werkdag dezelfde kant op.',
          ],
          simpler: [
            'Denk aan een stalen brug in de zon. Hij wordt warm en wordt langer, waardoor het uiteinde langzaam opschuift. Zo schuiven de gaten mee met een machine die opwarmt.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.causes', alt: 'Oorzaken van een verschoven positie: een boor die wegloopt, een grote uitsteeklengte, een mal die niet goed positioneert, een verkeerde offset en een machine die opwarmt.' },
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'manager',
          title: 'Wat de manager vraagt',
          teach: [
            'Wat de manager weegt. Positie meet je op de CMM; bij series vaak ook met een functioneel kaliber aan de lijn: een plaat met pennen op de exacte plekken, waar het deel op moet passen. Een capabel proces gebruikt maar een deel van de tolerantie; dat meet je met Cpk (hoe ruim de spreiding binnen de tolerantie past), uit de module over kwaliteit.\n\nGoede vragen: welk deel van de tolerantie gebruiken we nu? Rapporteert de CMM diameter of straal? Schuiven de gaten mee met de temperatuur van de machine?',
          ],
          why: [
            'Een functioneel kaliber toont of het deel past, een CMM laat zien hoeveel van de tolerantie al op is. Met die twee antwoorden weet je of het proces ruimte heeft of op de rand zit.',
          ],
          simpler: [
            'Denk aan de incheckbalie van een luchthaven. Een maatbak laat zien of een tas past; de weegschaal laat zien hoe dicht je bij de grens zit. Zo vullen kaliber en meetmachine elkaar aan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pump',
          title: 'Een pompdeksel',
          example: {
            kind: 'faded',
            text: 'Een pompdeksel heeft vier boutgaten met positie Ø0,1 ten opzichte van A, B en C. De CMM meldt dat gat 3 op 0,04 mm van de exacte plek zit: een afstand, nog geen positie.\n\nIn de ochtend lagen alle gaten binnen een positie van 0,03. In de middag schuiven ze allemaal dezelfde kant op.',
            ask: 'Is gat 3 nog goed, hoeveel van de tolerantie is gebruikt, en wat zegt het patroon?',
            reveal: 'De positie is twee keer de afstand: 2 × 0,04 = 0,08 mm. Nog goed, maar 80% van de tolerantie is op.\n\nAlle gaten die in de loop van de dag dezelfde kant op schuiven, wijzen naar warmte: de machine groeit als hij opwarmt. Vraag of er een opwarmprogramma draait, of de machine thermisch compenseert, en of een tastermeting, waarbij de machine het werkstuk met een taster aanraakt, het nulpunt tussendoor kan bijstellen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Maat is goed, positie niet. ’s Middags lopen ze allemaal twee honderdsten naar rechts; dat is de machine die warm wordt.”',
      recall: [
        {
          q: 'Een meetmachine vindt het hart van een gat 0,04 mm naast de exacte plek. In het rapport staat positie 0,08. Een collega denkt dat het rapport fout is. Wat leg je uit?',
          options: ['De afstand is een straal, de positie is een diameter', 'De afstand geldt voor opzij, de positie telt omhoog erbij', 'De afstand is de meting, de positie telt de meetfout erbij', 'De afstand geldt bovenin, de positie ook onder in het gat'],
          answer: 'De afstand is een straal, de positie is een diameter',
          why: 'De tekening geeft voor de positie een diameter: het hart mag ergens in een rond gebied liggen. Vanuit het midden is 0,04 mm een straal, dus vergelijk je twee keer die afstand met de tekening. Opzij en omhoog zijn al samengevoegd in die ene afstand van 0,04 mm.',
        },
        {
          q: 'Op een tekening heeft een gat door een dikke plaat een positietolerantie van Ø0,1. Wat betekent dat voor de hartlijn van het gat?',
          hint: 'Let op het Ø-teken vóór 0,1, en op de dikte van de plaat.',
          options: ['Die mag 0,1 mm van de exacte plek liggen, naar welke kant ook', 'De hartlijn mag 0,05 mm opzij en ook 0,05 mm omhoog afwijken', 'Die moet over de hele diepte binnen een cilinder van Ø0,1 blijven', 'Die moet aan de bovenkant binnen een cirkel van Ø0,1 liggen'],
          answer: 'Die moet over de hele diepte binnen een cilinder van Ø0,1 blijven',
          why: 'De tolerantie is een diameter, dus het hart mag hooguit 0,05 mm van de exacte plek liggen. Wijkt het opzij én omhoog 0,05 mm af, dan ligt het schuin gemeten verder weg en dus erbuiten. En een gat dat bovenin goed zit maar scheef loopt, valt onderin alsnog buiten de cilinder.',
        },
        {
          q: 'Gaten op een bewerkingscentrum schuiven in de loop van de dag langzaam allemaal dezelfde kant op. Wat is de waarschijnlijkste oorzaak?',
          options: ['De machine die opwarmt', 'Een versleten boor', 'Een fout in de tekening', 'Een scheef geplaatste mal'],
          answer: 'De machine die opwarmt',
          why: 'Een langzame, gelijke verschuiving van alle gaten past bij warmte; een versleten boor geeft eerder maat- en oppervlakteproblemen.',
        },
        {
          q: 'Een gat heeft op de tekening een positietolerantie van Ø0,1. De meetmachine meldt dat het hart van het gat 0,07 mm van de exacte plek ligt. Goed of fout?',
          options: ['Goed, 0,07 mm is minder dan de tolerantie van 0,1', 'Goed, positie telt niet bij boutgaten', 'Dat kun je niet zeggen zonder de maat van het gat', 'Fout: als diameter is dat 0,14, meer dan 0,1'],
          answer: 'Fout: als diameter is dat 0,14, meer dan 0,1',
          why: 'Ø0,1 is een rondje van 0,1 mm breed om de goede plek. Van het midden tot de rand is dat maar 0,05 mm. Het hart zit er 0,07 mm vandaan, dus buiten het rondje. Als diameter uitgedrukt: 2 × 0,07 = 0,14.',
        },
        { q: 'Bij een serie platen zit één gat net te ver van zijn plek. Dat is dit jaar de eerste keer. De manager wil weten of dit toeval was of dat het vaker gaat gebeuren. Welke vraag moet hij stellen?',
          options: ['Met welke boor en in welke mal is dit gat gemaakt?', 'Hoeveel ruimer mag de eis op de tekening van de klant?', 'Hoeveel gaten per order meten we op dit moment na?', 'Hoe dicht bij de grens zitten de goedgekeurde gaten?'],
          answer: 'Hoe dicht bij de grens zitten de goedgekeurde gaten?',
          why: 'Zitten ook de goede gaten steeds dicht bij de grens, dan is het proces krap en valt er vaker een buiten, bijvoorbeeld als de machine opwarmt. Zitten ze ruim binnen, dan was dit een uitzondering. Boor en mal helpen om dit ene gat te verklaren, niet om de volgende te voorspellen.',
        },
        {
          q: 'Een nieuwe leverancier stuurt meetrapporten van gaten. Bij elk gat staat precies de helft van wat jij zelf meet als positie. Wat is de waarschijnlijkste verklaring?',
          options: ['Zijn machine is tweemaal zo nauwkeurig als de jouwe in het boren van gaten', 'Zijn rapport toont de afstand, het jouwe de positie als diameter', 'Hij boort de gaten op een andere plek dan op de tekening staat', 'Zijn tekening heeft een andere maat voor de gaten in het rapport'],
          answer: 'Zijn rapport toont de afstand, het jouwe de positie als diameter',
          why: 'Een afstand is een straal en de positie een diameter, dus de helft van de positie. Controleer dus altijd wat het rapport rapporteert.',
        },
      ],
      practice: [
        {
          q: 'Een gat zit niet precies op zijn plek. De tekening zegt: het midden mag ergens in een klein cirkeltje rond de juiste plek liggen. Hoe controleer je dat? Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Meet hoeveel het gat naar opzij en naar boven afwijkt', 'Reken die twee om naar één afstand tot de juiste plek', 'Verdubbel die afstand, want de tekening geeft de breedte van het cirkeltje', 'Vergelijk de uitkomst met de tekening'],
          why: 'De afstand volgt uit de afwijking naar rechts en naar boven samen, dus eerst meten. Die afstand is een straal, maar de tolerantie op de tekening is een diameter. Daarom verdubbel je hem, anders keur je te ruim goed.',
        },
        {
          q: 'Bij een serie stalen platen hebben de gaten de goede maat, maar ze zitten een stukje naast hun plek. Welke oorzaken ga je na? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een boor die bij het begin opzij glijdt', 'Een gereedschap dat ver uit de spil steekt', 'Een botte ruimer, die het geboorde gat op maat brengt', 'Een verkeerd ingevoerd nulpunt', 'Een mal waarin de plaat niet goed ligt'],
          answers: ['Een boor die bij het begin opzij glijdt', 'Een gereedschap dat ver uit de spil steekt', 'Een verkeerd ingevoerd nulpunt', 'Een mal waarin de plaat niet goed ligt'],
          why: 'Een boor kan bij het begin wegglijden, een lang gereedschap buigt opzij, een fout nulpunt verschuift alles en in een slechte mal ligt de plaat scheef. Een ruimer volgt het gat dat er al is. Is hij bot, dan worden de maat of de wand slechter, maar de plek blijft gelijk.',
        },
      ],
      situation: {
        scene: 'Escalatieoverleg bij een toeleverancier: de klant keurt een partij frames af op de positie van vier boutgaten. Volgens de eigen CMM zijn ze goed. De kwaliteitsmanager vraagt jou het gesprek met de klant voor te bereiden.',
        ask: 'Welke vragen zet je op de agenda?',
        model: 'Rapporteren beide meetmachines de positie als diameter, of als afstand? Meten we vanaf dezelfde referentievlakken A, B en C, en spannen we het frame op dezelfde manier op? Hoeveel van de tolerantie gebruiken onze gaten, ook als we goed meten? En is er een patroon in de tijd of per malpositie, zoals opwarmen? Laten we vijf frames aan beide kanten meten met hetzelfde meetplan.',
        rubric: [
          'Vraagt naar diameter tegenover afstand in het rapport',
          'Vraagt naar dezelfde referentievlakken en opspanning bij het meten',
          'Vraagt naar het gebruikte deel van de tolerantie en naar patronen in de tijd',
        ],
      },
      sayIt: 'Leg een accountmanager in 60 seconden uit waarom een gat de goede maat kan hebben en toch afgekeurd wordt.',
      terms: [
        { term: 'Positietolerantie', def: 'Hoe ver de as van een gat van zijn exacte plek mag liggen, als diameter van een cilinder rond die plek (ISO 1101).' },
        { term: 'Theoretisch exacte maat', def: 'Een maat in een rechthoekje op tekening, zonder eigen tolerantie: de exacte plek waar de positietolerantie omheen ligt.' },
        { term: 'Haaksheid', def: 'Hoe loodrecht een gat of vlak op een referentievlak staat, binnen een tolerantiezone.' },
        { term: 'Functioneel kaliber', def: 'Een meetmal met pennen op de exacte plekken: past het deel erop, dan is de positie goed.' },
      ],
    },
    {
      id: 'eng.machining.cnc',
      gist: 'CNC voert een G-code-programma uit; de meeste crashes en afgekeurde eerste stukken komen door verkeerde offsets, dus meet het eerste stuk volledig.',
      film: 'eng.machining.cnc',
      figure: 'eng.machining.gcode',
      title: 'CNC: de basis',
      pre: [
        {
          q: 'Na een omstelling (de machine ombouwen voor een nieuwe order) meet de insteller, die de machine klaarmaakt, het eerste stuk voordat de serie draait. Waarom?',
          options: ['Omdat de klant het eerste stuk apart wil ontvangen', 'Om te controleren of de machine genoeg koelvloeistof heeft voor de serie', 'Zodat de operator het programma op het eerste stuk kan leren', 'Eén fout in instelling, gereedschap of programma kan de serie verpesten'],
          answer: 'Eén fout in instelling, gereedschap of programma kan de serie verpesten',
          why: 'Een machine doet precies wat je zegt. Eén fout getal in een omstelling herhaalt zich op elk stuk tot iemand het controleert.',
        },
      ],
      parts: [
        {
          id: 'cnc',
          title: 'Machine, assen en G-code',
          teach: [
            'CNC (computer numerical control) betekent dat een computer de motoren van de machine aanstuurt, volgens een programma. De spil is de draaiende as die het werkstuk (draaibank) of het gereedschap (freesmachine) vasthoudt, aangedreven door een motor van meestal 10 tot 40 kW.\n\nOp een draaibank bepaalt X de diameter en loopt Z langs de spil. Op een freesmachine bewegen X en Y de tafel en beweegt Z de spil op en neer; een vierde en vijfde as draaien het werkstuk of de spilkop.',
            'Het programma is G-code: een lijst korte commando’s. G00 is een ijlgang (snel verplaatsen, niet snijden), G01 een rechte snede, G02 en G03 cirkelbogen. M03 start de spil, M08 de koeling (de koelvloeistof), M06 wisselt het gereedschap. F is de voeding (hoe snel het gereedschap opschuift), S het toerental van de spil, T het gereedschap.\n\nDe meeste programma’s maak je in CAM-software (computer-aided manufacturing), die het 3D-model van het onderdeel omzet in G-code. Dat gaat naar de besturing, de computer op de machine (Fanuc, Siemens, Heidenhain).',
          ],
          why: [
            'De besturing leest het programma regel voor regel en zet elke regel om in beweging van de motoren. De assen hebben vaste richtingen, dus een code als X of Z betekent op elke machine hetzelfde.',
            'CAM-software rekent uit waar de snijkant moet lopen en schrijft dat uit als regels G-code. De besturing hoeft zelf niets te bedenken, hij voert alleen de lijst uit.',
          ],
          simpler: [
            'Denk aan een pianola. De papieren rol met gaatjes bepaalt welke toets wanneer wordt aangeslagen. De machine doet alleen wat de rol voorschrijft. Zo is de G-code de rol voor de machine.',
            'Denk aan een choreograaf die de danspassen opschrijft, waarna de dansers ze uitvoeren. De CAM-software schrijft het pad op, de besturing is de danser die het uitvoert.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'zero',
          title: 'Nulpunten en offsets',
          teach: [
            'Nulpunten. Het machinenulpunt is een vaste thuispositie. Het werkstuknulpunt (G54) vertelt de machine waar het werkstuk op de tafel ligt. Een gereedschapscorrectie bewaart de lengte en radius van een gereedschap, want elk gereedschap steekt anders uit.\n\nDe insteller meet die getallen en typt ze in; samen heten ze de offsets. De meeste crashes (gereedschap raakt werkstuk of klemmen) en afgekeurde eerste stukken komen door verkeerde offsets, niet door verkeerde programma’s.',
          ],
          why: [
            'De machine weet alleen waar haar eigen as staat, niet waar het werkstuk ligt of hoe lang het gereedschap is. Die twee getallen worden met de hand gemeten en ingetypt, dus daar sluipen de fouten in.',
          ],
          simpler: [
            'Denk aan een navigatie-app. Hij weet waar de satelliet je ziet, maar niet dat je voor het verkeerde huisnummer staat als jij het adres verkeerd intypt. Zo vertrouwt de machine op de ingetypte offsets.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'first',
          title: 'De eerste-stukcontrole',
          teach: [
            'Vóór de eerste snede laat een zorgvuldige insteller een nieuw programma in enkelregel lopen (één regel per druk op de knop), met de ijlgang langzamer gezet en een hand op de stopknop.\n\nDan de eerste-stukcontrole: na elke omstelling, programmawijziging of gereedschapswissel meet je het eerste stuk volledig voordat de serie draait. Veel bedrijven controleren ook het laatste stuk. Het kost 10 tot 20 minuten en kan een serie van 200 foute stukken voorkomen.',
          ],
          why: [
            'Een fout in instelling, gereedschap of programma herhaalt zich op elk stuk van de serie. Meet je het eerste stuk meteen, dan gaat hooguit dat ene stuk verloren in plaats van de hele serie.',
          ],
          simpler: [
            'Denk aan een kok die een lepel soep proeft voordat de hele pan wordt opgediend. Zit er te veel zout in, dan merk je dat meteen en is niet de hele pan verpest.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'master',
          title: 'De masterversie',
          teach: [
            'Waar engineers over steggelen: wijzigingen aan de machine. Als een insteller een programma op de besturing repareert en die fix komt nooit terug in het CAM-bestand, keert de oude fout terug bij de volgende herhaalorder.\n\nGoede vragen: is dit programma beproefd, dus al eerder zonder problemen gedraaid? Waar staat de masterversie? Hoeveel crashes vorig jaar, en wat kostten ze? Een spilcrash kan €5.000 tot €30.000 aan reparatie kosten, plus dagen tot weken stilstand.',
          ],
          why: [
            'Een fix die alleen op de besturing is gemaakt, staat niet in het CAM-bestand. Bij de volgende order wordt het programma opnieuw uit CAM gegenereerd, en dan komt de oude fout terug.',
          ],
          simpler: [
            'Denk aan een gebruiksaanwijzing waarin je een fout met de hand verbetert, terwijl de fabriek hetzelfde boekje opnieuw laat drukken. De verbetering is weg zodra de nieuwe oplage komt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'flange',
          title: 'Een verkeerde boorlengte',
          example: {
            kind: 'worked',
            text: 'Een insteller begint aan een order van 200 flenzen. Hij zet G54 door de bek van de bankschroef (een klem met twee bekken) af te tasten met een taster, een meetpen in de spil.\n\nVoor gereedschap 5, een boor, typt hij een lengte van 112,43 mm in plaats van 121,43. De machine denkt dat de boor 9 mm korter is dan hij is, dus hij boort 9 mm dieper.\n\nDe eerste-stukcontrole vindt een gat dat 9 mm te diep is: één stuk afgekeurd, €35. Zonder die controle: 200 × €35 = €7.000 afkeur, en als het gat net boven een dunne bodem moet stoppen, misschien een gebroken boor en een beschadigde mal (de houder die voor dit werkstuk gemaakt is).',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Eerste stuk is goed, serie mag draaien. Maar check de lengte van T5 de volgende keer even dubbel, dat is de tweede tikfout deze maand.”',
      recall: [
        {
          q: 'Midden in een serie wisselt een insteller een versleten gereedschap voor een nieuw van hetzelfde type. Wat doet een zorgvuldig bedrijf met het volgende stuk?',
          options: ['Niets bijzonders, want het gereedschap is van hetzelfde type', 'Het laatste stuk van de serie meten', 'Het volledig meten voordat de serie doorgaat', 'Het werkstuknulpunt G54 opnieuw zetten en opnieuw beginnen'],
          answer: 'Het volledig meten voordat de serie doorgaat',
          why: 'Een nieuw gereedschap kan net anders zitten en de lengte wordt met de hand ingevoerd. Na elke gereedschapswissel meet je het eerste stuk volledig, zodat een fout één stuk kost in plaats van de rest van de serie.',
        },
        {
          q: 'Een blok ligt ergens op de tafel van een CNC-freesmachine. Bovenaan het programma staat de code G54. Wat vertelt die aan de machine?',
          options: ['Hoe snel de spil straks moet draaien', 'Waar het nulpunt van het blok ligt', 'Welk gereedschap hij moet pakken', 'Dat de koelvloeistof aan moet'],
          answer: 'Waar het nulpunt van het blok ligt',
          why: 'Het programma rekent vanaf een hoek van het blok, maar de machine weet niet waar dat ligt. De insteller meet die plek en slaat hem op. G54 zegt: gebruik dat punt als nul. Klopt het niet, dan zit elke maat ernaast.',
        },
        {
          q: 'Op een CNC-draaibank beweegt de beitel in twee richtingen. De Z-as loopt langs het draaiende werkstuk. De X-as staat daar haaks op. Wat bepaal je met X?',
          options: ['Hoe lang het gedraaide deel wordt', 'Hoe snel het werkstuk ronddraait', 'Hoe dik het gedraaide deel wordt', 'Welk gereedschap er aan de beurt is'],
          answer: 'Hoe dik het gedraaide deel wordt',
          why: 'X brengt de beitel dichter bij het hart of verder ervan af. Hoe dichterbij, hoe dunner het werkstuk wordt. Met Z bepaal je hoe ver je langs het stuk snijdt, dus de lengte.',
        },
        {
          q: 'Een computergestuurde freesmachine is omgesteld naar een ander product, met een programma dat eerder goed liep. Het eerste stuk wordt afgekeurd. Waar zit de fout het vaakst?',
          options: ['In het ingevoerde startpunt of de ingevoerde lengte van het gereedschap', 'In de software waarmee het programma ooit is gemaakt', 'In het materiaal, dat van een verkeerde soort is', 'In de lagers van de machine, die in de loop van de tijd zijn versleten'],
          answer: 'In het ingevoerde startpunt of de ingevoerde lengte van het gereedschap',
          why: 'Startpunt en gereedschapslengtes meet en typt iemand bij elke omstelling opnieuw, en daar sluipt snel een foutje in. Het programma liep al eerder goed. Kijk dus eerst naar wat er vandaag is ingevoerd.',
        },
        {
          q: 'Een manager vraagt hoe je het crashrisico van een programma inschat voordat het op de machine draait. Welke vraag zegt het meest?',
          options: ['Wie heeft het programma geschreven, en hoe lang programmeert die al?', 'Hoeveel regels code heeft het programma?', 'Heeft het al eens goed gedraaid, en waar staat de originele versie?', 'Welk besturingsmerk draait het programma?'],
          answer: 'Heeft het al eens goed gedraaid, en waar staat de originele versie?',
          why: 'Een programma dat eerder zonder problemen heeft gedraaid, is al op de machine getest, en één masterversie voorkomt dat oude fouten terugkomen. Lengte, schrijver en besturingsmerk zeggen weinig over het risico.',
        },
        {
          q: 'Een insteller typt de lengte van een nieuw gereedschap bij een offset een paar millimeter te lang. Wat doet de machine?',
          options: ['De machine meldt een fout zodra het gereedschap gaat bewegen', 'De machine meet het gereedschap bij de eerste snede en corrigeert zichzelf', 'De machine gaat te diep en botst op het werkstuk', 'De machine denkt dat het gereedschap langer is en stopt voor het werkstuk'],
          answer: 'De machine denkt dat het gereedschap langer is en stopt voor het werkstuk',
          why: 'De machine vertrouwt op de ingetypte lengte. Is die te lang, dan stopt de besturing de spil te hoog, zodat het gereedschap lucht snijdt of het werkstuk maar net raakt.',
        },
      ],
      practice: [
        {
          q: 'Een programma voor een CNC-machine bestaat uit korte codes. Een G gaat meestal over bewegen, een M schakelt iets, en de S komt van het Engelse speed. Wat doet elke code?',
          kind: 'match',
          pairs: [
            ['G00', 'Ijlgang, snel verplaatsen zonder te snijden'],
            ['G01', 'Rechte snede op voeding'],
            ['M06', 'Gereedschap wisselen'],
            ['S', 'Toerental van de spil'],
          ],
          why: 'Vooral G00 en G01 moet je uit elkaar houden. G01 snijdt rustig, G00 gaat op volle snelheid en is bedoeld voor lucht. Staat er per ongeluk G00 waar metaal zit, dan botst het gereedschap.',
        },
        {
          q: 'Een insteller heeft de freesmachine omgebouwd voor een order van 200 stuks. Hij wil geen botsing en geen 200 foute stukken. In welke volgorde werkt hij?',
          kind: 'order',
          items: ['Het nulpunt en de lengte van de gereedschappen invoeren', 'Het programma regel voor regel het eerste stuk laten maken', 'Dat eerste stuk helemaal meten', 'De andere 199 stuks laten maken'],
          why: 'Met een fout nulpunt botst het gereedschap al bij de eerste beweging, dus dat komt voorop. Regel voor regel kan hij nog op tijd stoppen. Pas daarna is er een stuk om te meten. En pas als dat goed is, mag de rest van de serie erachteraan.',
        },
      ],
      situation: {
        scene: 'Je bent bij een loonbedrijf, een bedrijf dat kleine series op bestelling verspaant voor veel klanten. Eén op de vier omstellingen levert een afgekeurd eerste stuk op. De productiemanager wil de CAM-programmeurs op cursus sturen.',
        ask: 'Wat vraag je voordat die cursus geboekt wordt?',
        model: 'Wat waren de oorzaken van de laatste 20 afgekeurde eerste stukken: programmafouten, offsets, verkeerd gereedschap, problemen met de opspanning? Als het meeste handmatig ingetypte offsets zijn, helpt een cursus voor de programmeurs niet; het werkstuk aftasten en gereedschap voorinstellen op een apart meetapparaat buiten de machine misschien wel. Kunnen we deze week met de instellers de afkeurbonnen doorlopen?',
        rubric: [
          'Vraagt naar de echte oorzaken van afgekeurde eerste stukken',
          'Vraagt zich af of de programmeurs de juiste doelgroep zijn',
          'Stelt voor de instellers erbij te betrekken en naar offsetfouten te kijken',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit wat een omstelling op een CNC inhoudt en waarom het eerste stuk gecontroleerd wordt.',
      terms: [
        { term: 'Spil', def: 'De draaiende as die het werkstuk (draaibank) of het gereedschap (freesmachine) vasthoudt.' },
        { term: 'G-code', def: 'De programmeertaal van CNC-machines: bewegingen, toerentallen, gereedschapswissels.' },
        { term: 'Werkstuknulpunt', def: 'G54 en verwanten: vertelt de machine waar het nulpunt van het werkstuk ligt.' },
        { term: 'Gereedschapscorrectie', def: 'De opgeslagen lengte en radius van elk gereedschap.' },
        { term: 'Eerste-stukcontrole', def: 'Volledige controle van het eerste stuk na een omstelling, voordat de serie draait.' },
        { term: 'Beproefd', def: 'Al eerder zonder problemen gebruikt, zoals een programma dat al gedraaid heeft.' },
      ],
    },
    {
      id: 'eng.machining.gcode',
      gist: 'Lees G-code regel voor regel met de vraag waar het gereedschap nu staat en heen gaat; let op modale codes, G90 tegenover G91 en ijlgangen.',
      film: 'eng.machining.gcode',
      figure: 'eng.machining.gcode',
      title: 'Een G-code-programma lezen',
      pre: [
        {
          q: 'In een CNC-programma staat op de ene regel G01 Z-3 F150. G01 is een rechte snede met een rustige voeding. Op de volgende regel staat alleen Y40. Hoe beweegt het gereedschap dan?',
          options: ['Op volle snelheid, want er staat geen code in de regel', 'In een rechte snede, want G01 blijft gelden', 'Het beweegt niet, want G01 staat er niet meer', 'Het stopt, want de besturing geeft een alarm'],
          answer: 'In een rechte snede, want G01 blijft gelden',
          why: 'Zo’n code blijft gelden tot een andere bewegingscode hem vervangt (dat heet modaal). De regel zegt dus alleen waar het gereedschap heen gaat, niet dat het anders moet. Dat houdt programma’s kort, maar je moet terugkijken wat nog aanstaat.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Woorden en regels',
          teach: [
            'Een programma is een lijst regels; elke regel heet een programmaregel (block). De besturing leest ze van boven naar beneden, één regel tegelijk. Een regel begint met een regelnummer (N10, N20) en bevat een paar woorden: een letter plus een getal.\n\nG-woorden zeggen hoe er bewogen wordt, X, Y en Z waarheen. F is de voeding (op een freesmachine in mm/min), S het toerental in omw/min, T het gereedschapsnummer.',
          ],
          why: [
            'De besturing leest elke regel van boven naar beneden. Elk woord bestaat uit een letter die zegt wat het is en een getal dat de waarde geeft, dus F640 zegt dat de voeding 640 is.',
          ],
          simpler: [
            'Denk aan een bestelling bij de koffiebar: ‘cappuccino, groot, havermelk’. Elk woord heeft een vaste plek: wat, welke maat, welke melk. Een woord in een regel is ook zo: een letter die zegt wat het is, met een getal erachter.',
          ],
          ask: ['r0'],
        },
        {
          id: 'modal',
          title: 'Modale codes en absoluut',
          teach: [
            'De meeste codes zijn modaal: ze blijven actief tot een andere code uit dezelfde groep ze vervangt. Schrijf één keer G01, en elke volgende regel met alleen coördinaten is ook een rechte snede met dezelfde F. Dat houdt programma’s kort, maar je moet terug omhoog lezen om te weten wat een regel doet.\n\nG90 zet absoluut programmeren aan: X20 betekent 20 mm vanaf het nulpunt (G54). G91 zet incrementeel programmeren aan: X20 betekent 20 mm verder dan waar het gereedschap nu is. Die twee verwarren is een klassieke crash.',
          ],
          why: [
            'Een modale code blijft staan tot een andere uit dezelfde groep hem vervangt. Bij G91 telt een coördinaat vanaf de plek waar het gereedschap nu staat, bij G90 vanaf het nulpunt.',
          ],
          simpler: [
            'Denk aan een radio die op een zender staat. Hij blijft die zender spelen tot je een andere kiest, ook al raak je hem een tijd niet aan. Een modale code werkt precies zo.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'codes',
          title: 'De bewegings- en M-codes',
          teach: [
            'De bewegingscodes: G00 een ijlgang, zo snel als de machine kan en nooit in het materiaal; G01 een rechte snede op voeding F; G02 een cirkelboog met de klok mee en G03 tegen de klok in, met R de straal.\n\nEen M-functie is een schakelaar van de machine: M03 spil aan met de klok mee, M05 spil stop, M06 gereedschapswissel, M08 koeling aan, M09 koeling uit, M30 einde programma. Elke besturing heeft extra’s, maar deze basis volgt ISO 6983 en is bijna overal gelijk.',
          ],
          why: [
            'G-codes bepalen hoe het gereedschap beweegt, M-codes schakelen onderdelen van de machine aan of uit. Een ijlgang rijdt zo snel als de machine kan, dus hij hoort nooit in het materiaal te eindigen.',
          ],
          simpler: [
            'Denk aan een boot: het roer en de motor bepalen hoe je vaart, de schakelaars voor lampen en pomp zetten iets aan of uit. G-codes zijn het sturen, M-codes de schakelaars.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'read',
          title: 'Een programma lezen',
          teach: [
            'Zo leest een insteller een nieuw programma: eerst de kop (welk nulpunt, welke gereedschappen, welke toerentallen), dan de eerste bewegingen van elk gereedschap, met steeds de vraag: waar staat het gereedschap nu, en waar gaat het heen?\n\nDe gevaarlijke regels zijn ijlgangen vlak bij het werkstuk. Een G00 naar Z2, 2 mm boven het werkstuk, is prima; een G00 naar Z-3 gaat op volle snelheid het materiaal in. Daarom kijkt de insteller bij de eerste run naar de restweg (distance-to-go): hoe ver de huidige beweging nog moet.',
          ],
          why: [
            'Het gereedschap bewaakt zichzelf niet. Een ijlgang het materiaal in gaat daarom op volle snelheid door, tenzij de insteller bij de eerste run ziet dat de restweg niet klopt en op stop drukt.',
          ],
          simpler: [
            'Denk aan iemand die een kast uit een bouwpakket in elkaar zet. Eerst kijk je naar de onderdelenlijst, dan naar de eerste stappen per onderdeel, en bij de stappen waar één verkeerde beweging het hout laat splijten let je extra op. Zo leest een insteller een nieuw programma.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'slot',
          title: 'Een sleuf in een stalen plaat',
          example: {
            kind: 'worked',
            text: 'Een sleuf in een stalen plaat, 3 mm diep, met een vingerfrees van 10 mm (gereedschap 3). Het programma:\n\nN10 G90 G54\nN20 T3 M06\nN30 S3200 M03\nN40 G00 G43 H3 Z25 M08\nN50 X0 Y-10\nN60 G01 Z-3 F150\nN70 Y40 F640\nN80 G02 X20 Y60 R20\nN90 G00 Z25 M09\nN100 M30\n\nN10: absoluut, vanaf nulpunt G54. N20: gereedschap 3 erin. N30: 3.200 omw/min, met de klok mee. N40: in ijlgang naar 25 mm boven het werkstuk, met de gereedschapslengte aan (het volgende niveau legt G43 uit), koeling aan. N50: ijlgang boven het startpunt. N60: op voeding naar 3 mm diep, 150 mm/min. N70: nog steeds G01, een rechte snede van 50 mm (Y-10 naar Y40) op 640 mm/min, aangenomen als 0,05 mm per tand × 4 tanden × 3.200 omw/min. N80: een kwart cirkel met straal 20 mm, met de klok mee. N90: omhoog, koeling uit. N100: einde.\n\nEén verbeterpunt: N60 gaat 28 mm op voeding, van Z25 naar Z-3, op 150 mm/min: 11 seconden, grotendeels door de lucht. Eerst een G00 naar Z2 laat 5 mm op voeding over: 2 seconden. Op 2.000 stuks scheelt dat 9 × 2.000 = 18.000 seconden, 5 uur.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “N60 voedt helemaal vanaf vijfentwintig naar beneden. Eerst in ijlgang naar twee, nu snijd je negen seconden per stuk lucht.”',
      recall: [
        {
          q: 'Je kijkt mee in het programma van een freesmachine en ziet deze regel: G01 Y40 F640. Wat zegt F640?',
          options: ['Het toerental waarmee de spil ronddraait', 'De diepte van de snede in het werkstuk', 'De voeding: hoe snel het gereedschap opschuift', 'Het nummer van het gereedschap in het magazijn'],
          answer: 'De voeding: hoe snel het gereedschap opschuift',
          why: 'F is de voeding, in mm/min op een freesmachine. Het toerental heeft de letter S en het gereedschap de letter T.',
        },
        {
          q: 'In een programma staan al G90 (maten vanaf het nulpunt) en G01 (rechte snede). Een code geldt tot er een van dezelfde soort komt. Nu volgt G00 X50, een snelle verplaatsing. Wat geldt er daarna nog?',
          options: ['Alleen G01, want G00 gaat over de plek', 'Alleen G90, want G00 gaat over bewegen', 'Geen van beide, want G00 begint opnieuw', 'Allebei, want G00 telt één regel lang'],
          answer: 'Alleen G90, want G00 gaat over bewegen',
          why: 'G00 en G01 zeggen allebei hoe het gereedschap beweegt, dus de nieuwe vervangt de oude. G90 zegt waar je vandaan meet, en dat is een andere soort. X50 is dus nog steeds 50 mm vanaf het nulpunt.',
        },
        {
          q: 'Een frees staat op X30. De besturing staat in G91: elke maat telt vanaf de plek waar het gereedschap nu is. De volgende regel zegt X20. Waar komt de frees uit?',
          options: ['Op X20: 20 mm vanaf het nulpunt', 'Op X50: 20 mm verder dan nu', 'Op X10: 20 mm terug vanaf nu', 'Op X30: hij blijft gewoon staan'],
          answer: 'Op X50: 20 mm verder dan nu',
          why: 'In G91 tel je op bij waar je bent: 30 + 20 = 50. In G90 telt een maat vanaf het nulpunt, en dan was het X20 geworden. Vergeet iemand terug te schakelen naar G90, dan gaat het gereedschap naar een plek die niemand verwacht.',
        },
        {
          q: 'Het gereedschap staat vlak boven het werkstuk. In welke regel van het programma is een fout dan het gevaarlijkst?',
          options: ['M08: koelvloeistof aan', 'G00 Z-3: in ijlgang omlaag', 'S3200 M03: spil aan', 'M30: einde van het programma'],
          answer: 'G00 Z-3: in ijlgang omlaag',
          why: 'Een ijlgang gaat op volle snelheid, ook als er metaal in de weg zit. Eén verkeerd getal en het gereedschap slaat in het werkstuk of de klem. Loop daarom bij een nieuw programma vooral de ijlgangen naar beneden na.',
        },
        {
          lintOk: 'An alarm for a G01 without F is what a control does when no feed was ever set, so it is a real half-knowledge answer about modal F.', q: 'In het programma van een freesmachine staat op één regel F300: de voeding, dus hoe snel het gereedschap opschuift. Drie regels later staat een snijdende beweging zonder F. Hoe snel gaat die?',
          options: ['Op volle snelheid, want er staat op die regel geen voeding', 'Met een voeding die de machine zelf uitrekent', 'Met F300, want die blijft gelden tot er een nieuwe staat', 'Hij beweegt niet: zonder F komt er een alarm'],
          answer: 'Met F300, want die blijft gelden tot er een nieuwe staat',
          why: 'De machine onthoudt de laatste F tot er een nieuwe komt. Dat scheelt typen, maar het is ook een valkuil: haal je een regel met een F weg, dan verandert de snelheid van alles wat erna komt. Zulke codes heten modaal. Een beter geheugen dan jij na de lunch.',
        },
        {
          q: 'In een CNC-programma snijdt G02 X20 Y60 R20 een boog met de klok mee. Een programmeur maakt van G02 een G03 en laat de getallen staan. Wat verandert er?',
          options: ['De boog loopt nu tegen de klok in', 'De boog wordt een rechte lijn', 'De boog wordt op volle snelheid gemaakt', 'De boog komt aan de onderkant van het stuk'],
          answer: 'De boog loopt nu tegen de klok in',
          why: 'Begin, eind en straal blijven gelijk, alleen loopt het gereedschap nu de andere kant op. De boog bolt daardoor naar de andere kant uit. Met de verkeerde code krijg je dus een holte waar een bult hoort.',
        },
      ],
      practice: [
        {
          q: 'In een CNC-programma staan deze codes. G90 en G91 zeggen vanaf waar je een maat telt, en een M-code schakelt iets. Wat doet elke code?',
          kind: 'match',
          pairs: [
            ['G90', 'Coördinaten vanaf het nulpunt'],
            ['G91', 'Coördinaten vanaf de huidige plek'],
            ['M05', 'Spil stop'],
            ['M30', 'Einde van het programma'],
          ],
          why: 'Verwar G90 en G91 niet: X20 is bij G90 een vaste plek, en bij G91 20 mm verder dan waar je staat. Blijft G91 per ongeluk aan, dan loopt het gereedschap steeds verder weg. M05 stopt alleen de spil, M30 het hele programma.',
        },
        {
          q: 'Een insteller controleert een nieuw CNC-programma, eerst op papier en dan bij de eerste keer draaien. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['In de kop lezen welke gereedschappen er gebruikt worden', 'Per gereedschap uit de kop de eerste bewegingen bekijken', 'In die bewegingen de snelle stukken bij het werkstuk nalopen', 'De machine laten lopen en meekijken op het scherm'],
          why: 'De kop vertelt welke gereedschappen er komen, dus zonder kop weet je niet wat je per gereedschap moet nakijken. Bij die eerste bewegingen zitten de gevaarlijke ijlgangen. Pas als die op papier kloppen, laat je de machine echt bewegen.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk bij een loonbedrijf draait een insteller een nieuw programma regel voor regel, één hand op de stopknop. De productiemanager naast je zucht: “Elk nieuw programma kost ons zo een uur.”',
        ask: 'Wat vraag je?',
        model: 'Hoeveel nieuwe programma’s per week, en hoeveel daarvan gaan bij de eerste run echt mis? Welke regels controleert hij het zorgvuldigst: de ijlgangen vlak bij het werkstuk? Wordt het programma gesimuleerd voordat het bij de machine komt? Als een uur voorzichtig draaien één crash voorkomt, is het goedkoop. Als bijna alle programma’s gewoon goed lopen, kunnen simulatie of beproefde sjablonen het korter maken.',
        rubric: [
          'Vraagt hoe vaak een eerste run echt misgaat',
          'Snapt waarom de insteller ijlgangen vlak bij het werkstuk controleert',
          'Vraagt of het programma gecontroleerd wordt voordat het bij de machine komt',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit hoe je een regel G-code leest, en waarom één regel meer kan betekenen dan er staat.',
      terms: [
        { term: 'Programmaregel', def: 'Eén regel van een CNC-programma, die als één stap gelezen en uitgevoerd wordt.' },
        { term: 'Modaal', def: 'Een code die op de volgende regels actief blijft tot een andere code uit zijn groep hem vervangt.' },
        { term: 'Absoluut programmeren', def: 'G90: coördinaten worden gemeten vanaf het nulpunt.' },
        { term: 'Incrementeel programmeren', def: 'G91: coördinaten zijn afstanden vanaf de huidige positie.' },
        { term: 'M-functie', def: 'Een schakelaar van de machine in het programma: spil, koeling, gereedschapswissel, einde programma.' },
      ],
    },
    {
      id: 'eng.machining.offsets',
      gist: 'Het programma beschrijft het werkstuk, de offsets het gereedschap; crashes komen meestal door een tabel die niet klopt, niet door het programma.',
      film: 'eng.machining.offsets',
      figure: 'eng.machining.gcode',
      title: 'Correcties en offsets: waarom crashes gebeuren',
      pre: [
        {
          lintOk: 'Ignoring 0.02 mm as too small is a real shop-floor thought about exactly this measured cutter.', q: 'Een insteller meet een nieuwe vingerfrees van 10 mm op 9,98 mm. Waar voert hij dat in, zodat het programma hetzelfde kan blijven?',
          options: ['Hij past de coördinaten in het programma aan', 'In de radiuscorrectie van dat gereedschap, zodat de baan opschuift', 'Hij vraagt de programmeur het programma te herschrijven', 'Nergens: 0,02 mm is te weinig om uit te maken'],
          answer: 'In de radiuscorrectie van dat gereedschap, zodat de baan opschuift',
          why: 'De straal is nu 4,99 in plaats van 5 mm. Met dat getal schuift de machine de baan 0,01 mm dichter naar het werkstuk, en klopt de maat weer. Het programma beschrijft het werkstuk, en dat is niet veranderd.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'De drie correcties',
          teach: [
            'Het programma beschrijft het werkstuk, niet het gereedschap. De besturing voegt het gereedschap toe uit tabellen, de offsets. Drie tellen. Het werkstuknulpunt (G54 tot G59) zegt waar het nulpunt van het werkstuk ligt. De lengtecorrectie (G43 met een H-nummer) telt op hoe ver elk gereedschap uit de spil steekt. De radiuscorrectie (G41 links van de contour, G42 rechts, met een D-nummer) verschuift de baan zijwaarts met de straal van het gereedschap.\n\nG49 en G40 zetten ze weer uit.',
          ],
          why: [
            'Het programma kent alleen de vorm van het werkstuk. Waar dat ligt en hoe lang en breed het gereedschap is, staat in tabellen die de besturing er bij het lopen bij optelt.',
          ],
          simpler: [
            'Denk aan een routeplanner voor een vrachtwagen. De kaart is voor iedereen gelijk; hoe hoog en hoe breed de wagen is, staat in een aparte lijst. Pas je die lijst aan, dan blijft de kaart dezelfde.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'split',
          title: 'Waarom splitsen?',
          teach: [
            'Waarom die splitsing: de programmeur schrijft de contour van het werkstuk één keer. Meet een nieuwe vingerfrees van 10 mm 9,98 mm, dan voert de insteller straal 4,99 in en maakt hetzelfde programma nog steeds de goede maat.\n\nBovenop elke gemeten waarde zit een slijtagecorrectie: een kleine correctie die de operator invoert als maten verlopen. Meet een boring 0,01 mm te klein op de diameter? Dan past hij de radius aan met 0,005 mm, de helft van de fout, want een straal telt twee keer in een diameter.',
          ],
          why: [
            'De programmeur beschrijft de contour van het werkstuk, de insteller de afwijking van dit ene gereedschap. Zo hoeft bij een afwijkende frees alleen een getal te veranderen en niet het hele programma.',
          ],
          simpler: [
            'Denk aan een brilmontuur dat voor iedereen hetzelfde is, terwijl de opticien per persoon alleen de sterkte van de glazen aanpast. Zo blijft het ontwerp gelijk en verandert alleen het getal dat bij jou hoort.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'crash',
          title: 'Waar crashes vandaan komen',
          teach: [
            'Een crash is gereedschap of spil die het werkstuk, de mal of de machine raakt. Typische oorzaken: een fout ingetypt getal (121,43 wordt 112,43), het verkeerde H-nummer (gereedschap 5 met de lengte van gereedschap 3), het verkeerde nulpunt actief (G55 terwijl het werkstuk op G54 ligt), een gereedschap in de verkeerde plek van het magazijn, of een incrementele beweging waar absoluut bedoeld was.\n\nDe rode draad: een tabel die niet klopt met de werkelijkheid. Het programma zelf is meestal goed.',
          ],
          why: [
            'De machine voert de tabel uit zonder zelf na te denken. Staat er een verkeerde lengte, een verkeerd H-nummer of een verkeerd nulpunt, dan beweegt de spil precies naar de verkeerde plek, ook al klopt het programma.',
          ],
          simpler: [
            'Denk aan een keukenweegschaal die niet op nul staat. Alles wat je weegt, komt verkeerd uit, terwijl het recept klopt. De fout zit in de nulstand, niet in wat je doet.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'auto',
          title: 'Metingen automatiseren',
          teach: [
            'Wat de procesengineer beslist: welke getallen met de hand ingetypt worden, en welke gemeten. Een voorinstelapparaat (presetter), een meetopstelling naast de machine, stuurt gereedschapslengtes elektronisch naar de besturing; een taster in de spil zet G54 zelf; een gereedschapsmeter (tool setter) in de machine controleert de lengte na elke wissel.\n\nElke automatische stap haalt een kans op een tikfout weg. De vraag voor de engineer: welke crashes hadden we, en welke stap had elk ervan tegengehouden?',
          ],
          why: [
            'Elk getal dat iemand overtikt, is een kans op een tikfout. Meet een apparaat de waarde en stuurt het die rechtstreeks naar de besturing, dan valt die kans weg.',
          ],
          simpler: [
            'Denk aan een supermarkt waar de kassa de prijs uit een barcode leest in plaats van dat de kassier hem intypt. De scanner maakt geen tikfouten en leest altijd wat er staat.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cell',
          title: 'Een cel met crashes',
          example: {
            kind: 'faded',
            text: 'Een cel had vorig jaar 6 crashes. Oorzaken volgens de rapporten: 3 keer een fout ingetypte gereedschapslengte, 2 keer een verkeerd H-nummer, 1 keer een verkeerd werkstuknulpunt. Elke crash kostte gemiddeld €12.000 aan reparatie en verloren machine-uren (het eigen cijfer van het bedrijf, als aanname).\n\nVoorstel: een voorinstelapparaat dat gereedschapsdata elektronisch naar de besturing stuurt, aangenomen €25.000 inclusief de koppeling. Het haalt ingetypte lengtes en verwisselde H-nummers weg. Voor het werkstuknulpunt doet het niets.',
            ask: 'Welke crashes had het voorkomen, wat bespaart dat per jaar, en wat is de terugverdientijd?',
            reveal: '3 + 2 = 5 van de 6 crashes: 5 × €12.000 = €60.000 per jaar. Terugverdientijd: €25.000 / €60.000 = 0,42 jaar, zo’n 5 maanden.\n\nDe zesde crash, het verkeerde nulpunt, vraagt een andere oplossing: het nulpunt zetten met een taster, of een controle aan het begin van het programma die stopt als het verkeerde nulpunt actief is. Vraag ook of vorig jaar normaal was: zes crashes in één cel is veel.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het programma klopte. Hij riep H3 aan op gereedschap 5, dus hij dacht dat de boor veertig millimeter korter was. Koppel die presetter en niemand typt nog lengtes in.”',
      recall: [
        {
          q: 'Een gefreesde boring is te klein in diameter. De besturing kan de baan van de frees opschuiven (radiuscorrectie). Waarom pas je die aan met de helft van de fout?',
          options: ['Een straal telt dubbel in een diameter', 'De meetmachine rekent bij de diameter dubbel', 'De besturing deelt een correctie door twee', 'Het gereedschap slijt aan twee kanten gelijk'],
          answer: 'Een straal telt dubbel in een diameter',
          why: 'De diameter is twee stralen, dus de fout in de diameter is dubbel zo groot als de fout in de radius. De helft in de radiuscorrectie herstelt de maat.',
        },
        {
          q: 'Elk gereedschap heeft een andere lengte. Die lengtes staan genummerd in een tabel in de machine. Voor de eerste snede staat in het programma G43 H5. Wat doet die regel?',
          options: ['Hij haalt gereedschap 5 uit het magazijn', 'Hij rekent met lengte nummer 5 uit de tabel', 'Hij schuift de baan opzij met straal nummer 5', 'Hij zet het nulpunt van het werkstuk op plek 5'],
          answer: 'Hij rekent met lengte nummer 5 uit de tabel',
          why: 'De H staat voor het nummer in de lengtetabel. De machine telt die lengte mee bij het zakken, zodat de punt van het gereedschap op de juiste hoogte komt en niet de spil. Een verkeerd nummer kan een botsing geven.',
        },
        {
          q: 'Een machine heeft van elk gereedschap de lengte opgeslagen, zodat de punt op de goede hoogte komt. In het programma staat per ongeluk de lengte van een ander gereedschap, dat 40 mm korter is. Wat gebeurt er?',
          options: ['Niets, want de besturing meet het zelf na', 'Het gereedschap stopt 40 mm boven het werkstuk', 'Het gereedschap gaat 40 mm te diep en botst', 'De besturing geeft een alarm en stopt vooraf'],
          answer: 'Het gereedschap gaat 40 mm te diep en botst',
          why: 'De machine denkt dat de punt 40 mm hoger zit dan in het echt. Om het werkstuk te bereiken zakt de spil dus 40 mm te ver. De besturing merkt dat niet, want zij kent alleen het getal. Controleer daarom het nummer achter de H.',
        },
        {
          q: 'Een programmeur beschrijft de vorm van het werkstuk. De straal van de frees typt de insteller apart in, en de machine schuift de baan zelf zoveel op (radiuscorrectie). Wat is daar handig aan?',
          options: ['Het laat het gereedschap met een hogere voeding door het materiaal snijden', 'Het programma blijft goed, ook als de frees iets dunner is', 'Het voorkomt dat het gereedschap in de hoeken trilt', 'De besturing kan zonder niet langs een baan bewegen'],
          answer: 'Het programma blijft goed, ook als de frees iets dunner is',
          why: 'Een frees die is geslepen, is iets dunner. De insteller typt dan de nieuwe straal in en de machine schuift de baan op. Zonder deze correctie moest iemand het hele programma opnieuw maken.',
        },
        {
          q: 'Een machine botste. Een operator had de lengte van een gereedschap verkeerd ingetypt: 80 in plaats van 180 mm. Welke maatregel voorkomt dit het best?',
          options: ['Een tweede operator de ingetypte lengte laten nalezen', 'De machine na een wissel eerst langzaam laten bewegen', 'Een apparaat de lengte laten meten en doorsturen', 'De operators opnieuw leren hoe ze een lengte intypen'],
          answer: 'Een apparaat de lengte laten meten en doorsturen',
          why: 'Met 80 mm denkt de machine dat het gereedschap korter is dan het is, dus ze gaat te diep. Meet en verstuurt een apparaat de lengte, dan typt niemand meer en kan die fout niet ontstaan. Een tweede paar ogen helpt, maar ziet ook weleens iets over het hoofd.',
        },
        {
          q: 'Midden in een serie komt er een nieuw gereedschap in de machine. Klopt de ingevoerde lengte niet, dan kan het te diep zakken. Welke stap vangt dat op voor de eerste snede?',
          options: ['Een taster zoekt het nulpunt van het werkstuk opnieuw op', 'Het eerste stuk wordt na de serie gemeten', 'Een meter in de machine tast de punt van het gereedschap af', 'De machine rekent met de dikte van het gereedschap'],
          answer: 'Een meter in de machine tast de punt van het gereedschap af',
          why: 'De meter voelt waar de punt echt zit en zet dat getal zelf in de tabel. Zo hoeft niemand iets over te typen. Het nulpunt en de dikte zeggen niets over de lengte, en meten na de serie is te laat.',
        },
      ],
      practice: [
        {
          q: 'Een CNC-machine moet weten waar het werkstuk ligt en hoe lang en hoe dik het gereedschap is. Daarvoor zijn deze codes. Wat doet elke code?',
          kind: 'match',
          pairs: [
            ['G54', 'Zeggen waar het nulpunt van het werkstuk ligt'],
            ['G43', 'Rekenen met de lengte van het gereedschap'],
            ['G41', 'De baan opschuiven met de straal, naar links'],
            ['G40', 'Die verschuiving met de straal weer uitzetten'],
          ],
          why: 'Zo hoeft het programma alleen de vorm van het werkstuk te beschrijven. De insteller meet plek, lengte en straal, en de machine schuift zelf op. Zet radiuscorrectie na de contour weer uit, anders blijft de volgende beweging verschoven.',
        },
        {
          q: 'Een freesmachine beweegt blind: ze rekent met wat de insteller heeft ingevoerd. Door welke fouten kan het gereedschap ergens tegenaan botsen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De lengte van het gereedschap is verkeerd ingetypt', 'De machine gebruikt de lengte van een ander gereedschap', 'De regels van het programma hebben korte nummers', 'Het gereedschap is nieuw en erg scherp', 'De machine rekent vanaf het verkeerde startpunt'],
          answers: ['De lengte van het gereedschap is verkeerd ingetypt', 'De machine gebruikt de lengte van een ander gereedschap', 'De machine rekent vanaf het verkeerde startpunt'],
          why: 'Klopt een lengte of het startpunt niet, dan gaat het gereedschap naar een andere plek dan je denkt, en misschien dwars door een klem. Regelnummers en scherpte verplaatsen niets.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier van verspaande behuizingen laat de fabrieksdirecteur je de crashlijst zien: zeven dit jaar, allemaal in de nachtploeg. Hij wil een tweede insteller voor de nacht aannemen.',
        ask: 'Wat vraag je voordat hij iemand aanneemt?',
        model: 'Wat was de oorzaak van elke crash: ingetypte lengtes, een verkeerd H-nummer, een verkeerd nulpunt, een gereedschap in de verkeerde plek? Wie heeft die orders ingesteld, en wanneer zijn de getallen ingetypt: ’s nachts, of de middag ervoor? Als het vooral tikfouten zijn, haalt een presetterkoppeling of een tastcyclus de oorzaak weg; een tweede persoon voegt alleen een controle toe. Zullen we de zeven rapporten samen sorteren?',
        rubric: [
          'Vraagt naar de oorzaak van elke crash',
          'Scheidt tikfouten van andere oorzaken',
          'Weegt de tikstap weghalen af tegen een extra persoon',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de meeste crashes uit de correctietabellen komen en niet uit het programma.',
      terms: [
        { term: 'Lengtecorrectie', def: 'G43 met een H-nummer: de besturing telt de opgeslagen gereedschapslengte op bij elke Z-beweging.' },
        { term: 'Radiuscorrectie', def: 'G41 of G42 met een D-nummer: de besturing verschuift de baan zijwaarts met de straal van het gereedschap.' },
        { term: 'Slijtagecorrectie', def: 'Een kleine correctie bovenop de gemeten gereedschapswaarde, ingevoerd als maten verlopen.' },
        { term: 'Crash', def: 'Gereedschap of spil die het werkstuk, de mal of de machine raakt.' },
      ],
    },
    {
      id: 'eng.machining.cam',
      gist: 'CAM maakt de gereedschapsbaan en een postprocessor vertaalt die per machine naar G-code; simulatie vangt botsingen, maar is zo goed als zijn modellen.',
      film: 'eng.machining.cam',
      figure: 'eng.machining.gcode',
      title: 'CAM, simulatie en proefdraaien',
      pre: [
        {
          lintOk: 'Treating programming hours as free overhead is a real accounting view on which hour costs more.', q: 'Een nieuw onderdeel kost 6 uur CAM-programmeren op kantoor en 3 uur voorzichtig eerste draaien op de machine. Welk soort uur kost meestal meer per uur?',
          options: ['Een uur CAM: programmeurs kosten meer dan machines per uur', 'Een uur op de machine: daar zit het machinetarief in', 'Ze kosten hetzelfde, want beide zijn betaald werk', 'Geen van beide: programmeeruren zijn overhead'],
          answer: 'Een uur op de machine: daar zit het machinetarief in',
          why: 'Een uur op de machine kost het machinetarief plus de insteller, en de machine maakt in dat uur niets anders.',
        },
      ],
      parts: [
        {
          id: 'post',
          title: 'CAM en de postprocessor',
          teach: [
            'CAM-software (computer-aided manufacturing) maakt van het 3D-model een gereedschapsbaan: de route van het gereedschap, met voedingen en toerentallen, per vormelement gekozen door de programmeur. Een kamer krijgt een adaptieve voorbewerkingsbaan, een gat een boorcyclus, een vlak een nabewerkingssnede.\n\nDaarna vertaalt een postprocessor die baan naar het G-code-dialect van één specifieke machine en besturing. Zelfde onderdeel, twee machines: twee posts, twee programma’s. Een slechte post is een verborgen crashrisico in elk programma dat hij maakt.',
          ],
          why: [
            'Elke besturing spreekt een eigen dialect van G-code. De CAM-baan zelf is neutraal en wordt pas door de post omgezet in de regels die precies deze machine begrijpt.',
          ],
          simpler: [
            'Denk aan een vertaler. Dezelfde tekst gaat naar elk land, maar elk land krijgt hem in zijn eigen taal. Een slechte vertaler maakt in elke vertaling dezelfde fout.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sim',
          title: 'Simulatie',
          teach: [
            'Een simulatie draait de geposte G-code op een digitale kopie van de machine, met de mal, de houders en het ruwe werkstuk. Je ziet botsingen, sneden in de klemmen en achtergebleven materiaal, voordat de echte machine het programma ziet.\n\nHij is zo goed als zijn modellen: een mal die 10 mm te laag getekend is, geeft een schone simulatie en een echte crash. Vraag of de simulatie de echte G-code na de post draait, of alleen de CAM-baan.',
          ],
          why: [
            'Een simulatie controleert het programma tegen een digitaal model, niet tegen de echte machine. Verschilt het model van de werkelijkheid, dan toont de simulatie veilig terwijl de machine botst.',
          ],
          simpler: [
            'Denk aan een vluchtsimulator. Piloten oefenen op een nagebootste cockpit. Klopt de nabootsing niet met het echte vliegtuig, dan leer je gewoontes die in de lucht verkeerd uitpakken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trial',
          title: 'Proefdraaien en vrijgeven',
          teach: [
            'Proefdraaien is de eerste echte run van een nieuw programma: regel voor regel (single block: de machine stopt na elke regel), ijlgangen langzamer, soms eerst in de lucht. Dan de vrijgave na de eerste-stukcontrole: het eerste stuk volledig gemeten, en het programma vrijgegeven als beproefd. Wijzigingen aan de machine moeten terug in CAM, anders begint de volgende herhaalorder met de oude fout.\n\nGoede bedrijven houden bij hoeveel uur proefdraaien een nieuw programma kost, en waarom. Dat laat zien of het programmeren de bottleneck is, of het vertrouwen erin.',
          ],
          why: [
            'Bij een nieuw programma weet niemand zeker of de simulatie klopt. Regel voor regel lopen en trage ijlgangen geven tijd om te stoppen voordat het gereedschap in het materiaal slaat.',
          ],
          simpler: [
            'Denk aan een toneelrepetitie voor de première. Scène voor scène oefent de cast rustig, zodat fouten niet voor een volle zaal gebeuren. Zo is proefdraaien de repetitie van het programma.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'manage',
          title: 'Wat de manager weegt',
          teach: [
            'Wat een manager afweegt. Programmeertijd groeit met de complexiteit en het aantal nieuwe onderdelen; bij kleine series kan hij groter zijn dan de machinetijd. Hefbomen: sjablonen voor terugkerende vormen, een gevalideerde post per machine, simulatie van de complete machine, en een gereedschapsbibliotheek in CAM die klopt met het echte gereedschapsrek.\n\nGeloofwaardige vragen: hoeveel uur per nieuw programma op de machine? Hoeveel programma’s worden aan de machine gewijzigd en nooit teruggezet? Welke machine heeft een post die niemand vertrouwt?',
          ],
          why: [
            'Programmeertijd en proefdraaitijd zijn kosten per nieuw onderdeel, en bij kleine series wegen ze zwaar. Sjablonen en een gevalideerde post hergebruiken wat al werkt, zodat die uren niet bij elk nieuw onderdeel terugkomen.',
          ],
          simpler: [
            'Denk aan een restaurant dat vaste basissauzen vooraf maakt. Elk nieuw gerecht gebruikt ze weer, dus de kok hoeft ze niet telkens opnieuw te bedenken en uit te proberen.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'toolshop',
          title: 'Een loonbedrijf',
          example: {
            kind: 'faded',
            text: 'Een loonbedrijf schrijft zo’n 150 nieuwe programma’s per jaar. Nu: CAM 4 uur per programma (programmeur à €70 per uur) en proefdraaien 2,5 uur op de machine (machine en insteller samen à €110 per uur). Dit zijn de eigen cijfers van het bedrijf, als aanname.\n\nVoorstel: simulatiesoftware voor de complete machine, aangenomen €20.000 per jaar inclusief ondersteuning. Het bedrijf verwacht dat proefdraaien naar 1 uur gaat, terwijl de CAM-tijd 0,25 uur stijgt om de simulatie te draaien.',
            ask: 'Wat bespaart het per jaar, na aftrek van de extra programmeertijd, en is het de €20.000 waard?',
            reveal: 'Machine: 1,5 uur × 150 × €110 = €24.750 bespaard. Programmeur: 0,25 × 150 × €70 = €2.625 extra. Netto €22.125 per jaar tegen €20.000: op uren alleen maar €2.125 in de plus.\n\nDe case rust dus op twee andere dingen: de crashes die het voorkomt, en de 225 machine-uren die vrijkomen (1,5 × 150), die alleen tellen als er werk voor is. Vraag naar de crashkosten van vorig jaar voordat je beslist.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De post was goed, het malmodel niet. De simulatie zei schoon, en we raakten de klem in de tweede bewerking.”',
      recall: [
        {
          q: 'Een insteller laat een nieuw programma regel voor regel lopen, met langzame verplaatsingen. In de simulatie ging het goed. Een collega vindt dit zonde van de tijd. Wat is het belangrijkste argument van de insteller?',
          options: ['Zo komt de machine rustig op temperatuur voor de serie', 'Zo zie ik hoeveel minuten het programma per stuk kost', 'Zo kan ik meteen meten of het eerste stuk op maat is', 'Zo kan ik stoppen als een klem anders staat dan getekend'],
          answer: 'Zo kan ik stoppen als een klem anders staat dan getekend',
          why: 'Een simulatie is zo goed als haar model. Staat een klem in het echt 10 mm hoger dan getekend, dan is de simulatie schoon en volgt er toch een botsing. Regel voor regel is er tijd om te stoppen. Meten van het eerste stuk hoort er ook bij, maar komt daarna.',
        },
        {
          q: 'Een programmeur wisselt van machine en moet in CAM een andere postprocessor kiezen. Wat doet een postprocessor?',
          hint: 'Let op het woord post: wat komt er na het werk in CAM, en wat heeft de machine dan nodig?',
          options: ['Hij meet het eerste stuk op de machine', 'Hij vertaalt de CAM-baan naar G-code voor één machine', 'Hij controleert het programma op botsingen met de mal', 'Hij bewaart de gereedschapslengtes van de machine'],
          answer: 'Hij vertaalt de CAM-baan naar G-code voor één machine',
          why: 'CAM berekent waar het gereedschap langs moet. Maar elke machine schrijft haar codes net iets anders, zoals dialecten van één taal. De postprocessor zet de baan om in het dialect van jouw machine. Met de verkeerde kan de machine iets anders doen dan je bedoelt.',
        },
        {
          q: 'De simulatie toonde geen botsing, maar de machine raakte een klem. Wat is de waarschijnlijkste oorzaak?',
          options: ['De besturing maakte een fout bij het lezen van het programma', 'De opspanning in het model wijkt af van de echte situatie', 'De voeding in het programma stond te hoog', 'De simulatie draaide op een andere snelheid dan de machine'],
          answer: 'De opspanning in het model wijkt af van de echte situatie',
          why: 'De computer ziet alleen wat iemand heeft getekend. Staat een klem in het echt hoger of op een andere plek dan in het model, dan lijkt de baan vrij terwijl dat niet zo is. Vergelijk dus voor de start het model met de echte tafel.',
        },
        {
          q: 'Een programma is op de computer gemaakt in CAM-software. Een insteller verbetert een fout aan de machine zelf. In CAM verandert niemand iets. Wat gebeurt er als dezelfde order terugkomt?',
          options: ['Niets, want de besturing onthoudt de verbetering', 'De fout komt terug, want het origineel is niet aangepast', 'De software ziet het verschil en neemt de verbetering over', 'De simulatie vindt de fout voordat de machine start'],
          answer: 'De fout komt terug, want het origineel is niet aangepast',
          why: 'Het bestand in CAM is het origineel, en daar zit de fout nog in. Bij een nieuwe order maakt het bedrijf er opnieuw code van. Geef een verbetering aan de machine dus altijd door aan de programmeur.',
        },
        {
          q: 'Nieuwe programma’s lopen urenlang proef op een freesmachine die dag en nacht nodig is. Operators vinden dan steeds fouten die al in het programma zaten. Vrijwel elke order is nieuw. Waar valt de meeste machinetijd te winnen?',
          options: ['Op de computer: het programma eerst op een model laten draaien', 'Bij de operators: leren hoe je fouten in het programma snel herstelt', 'In het archief: verbeteringen van de operators netjes terugzetten', 'In de planning: het proefdraaien naar de nachtploeg verplaatsen'],
          answer: 'Op de computer: het programma eerst op een model laten draaien',
          why: 'De fouten zitten al in het programma, dus een simulatie van de hele machine vindt ze terwijl de echte doorwerkt. Verbeteringen terugzetten is goud waard als orders terugkomen, maar dat gebeurt hier bijna niet. Verplaatsen naar de nacht helpt niet, want dan is de machine ook nodig.',
        },
        {
          q: 'Een werkplaats freest kleine series van steeds nieuwe onderdelen, meestal met hetzelfde soort kamers en gaten. Programmeren kost meer uren dan frezen. Programma’s worden al gesimuleerd. Wat verlaagt de kosten per onderdeel het meest?',
          options: ['Snellere frezen kopen voor kamers en gaten', 'Een taster die het eerste stuk zelf nameet', 'Sjablonen maken voor vormen die terugkomen', 'Series samenvoegen tot grotere orders'],
          answer: 'Sjablonen maken voor vormen die terugkomen',
          why: 'Het geld zit hier in het programmeren. Wat al eens goed liep, hoef je niet opnieuw te bedenken en te testen. Snellere frezen lonen als het frezen de grootste post is. Grotere orders zouden de uren over meer stuks verdelen, maar hier is elk onderdeel nieuw, dus er valt niets samen te voegen.',
        },
      ],
      practice: [
        {
          q: 'Een programmeur krijgt de tekening van een nieuw product voor de freesmachine. Een botsing op de machine kost een dure spil. In welke volgorde werkt hij?',
          kind: 'order',
          items: ['In CAM-software kiezen langs welke baan de frees gaat', 'Een postprocessor die baan laten vertalen naar code voor deze machine', 'De vertaalde code simuleren, met de klemmen in beeld', 'De gecontroleerde code regel voor regel proefdraaien op de machine'],
          why: 'Je simuleert pas na het vertalen, want dan controleer je de code die de machine echt krijgt; bij het vertalen kan ook iets misgaan. Proefdraaien komt het laatst. Een botsing op het scherm is gratis, op de machine niet. Klopt de klem in het model niet, dan mist de simulatie hem.',
        },
        {
          q: 'Een programma voor een CNC-machine maak je vaak op de computer, met CAM-software. Deze woorden kom je daarbij tegen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Gereedschapsbaan', 'De route van het gereedschap uit CAM'],
            ['Postprocessor', 'Vertaler naar de G-code van een machine'],
            ['Simulatie', 'Controle tegen een digitaal model'],
            ['Proefdraaien', 'De eerste echte run, regel voor regel'],
          ],
          why: 'CAM rekent één baan uit, maar elke machine leest zijn eigen soort code, dus moet er een vertaler tussen. De simulatie vindt botsingen gratis, zolang het model klopt. Een vergeten klem zie je pas bij het proefdraaien.',
        },
      ],
      situation: {
        scene: 'In een overleg met het hoofd engineering van een machinebouwer. Hij wil een derde CAM-programmeur aannemen, want “programmeren is onze bottleneck”. De planner zegt dat nieuwe orders op de machines wachten, niet op programma’s.',
        ask: 'Wat vraag je om uit te zoeken wie gelijk heeft?',
        model: 'Waar wachten nieuwe orders het langst: in de CAM-wachtrij, of tussen programma klaar en eerste goede stuk? Hoeveel uur proefdraaien kost een nieuw programma op de machine, en hoeveel programma’s worden daar gewijzigd? Als orders wachten op proefdraaien, voegt een derde programmeur alleen programma’s toe aan dezelfde rij; een betrouwbare post en simulatie maken die misschien korter. Zullen we vijf nieuwe orders volgen van bestelling tot eerste goede stuk?',
        rubric: [
          'Vraagt waar nieuwe orders echt wachten',
          'Scheidt CAM-tijd van proefdraaitijd op de machine',
          'Stelt voor echte orders te volgen voordat er gekozen wordt',
        ],
      },
      sayIt: 'Leg een fabrieksdirecteur in 60 seconden uit wat er gebeurt tussen een 3D-model en het eerste goede stuk, en waar de uren zitten.',
      terms: [
        { term: 'CAM', def: 'Computer-aided manufacturing: software die van een 3D-model gereedschapsbanen en een CNC-programma maakt.' },
        { term: 'Gereedschapsbaan', def: 'De route die het gereedschap volgt, met voedingen en toerentallen, zoals gepland in CAM.' },
        { term: 'Postprocessor', def: 'De vertaler van CAM-baan naar de G-code van één specifieke machine en besturing.' },
        { term: 'Simulatie', def: 'Het programma draaien op een digitale kopie van de machine om botsingen te vinden vóór de echte run.' },
        { term: 'Proefdraaien', def: 'De eerste voorzichtige echte run van een nieuw programma, tot een goedgekeurd eerste stuk.' },
      ],
    },
    {
      id: 'eng.machining.toolbasics',
      gist: 'Snijgereedschap moet hard blijven als het heet is: hardmetaal snijdt minstens drie tot vier keer sneller dan HSS maar is bros.',
      figure: 'eng.machining.insert',
      title: 'Snijgereedschap: materialen, wisselplaten en houders',
      pre: [
        {
          q: 'Een boor van hardmetaal is veel duurder dan een boor van gereedschapsstaal (HSS). Toch werken de meeste CNC-bedrijven met hardmetaal. Wat is de belangrijkste reden?',
          options: ['Hij kan beter tegen stoten, dus hij breekt minder snel', 'Hij blijft hard als hij heet wordt, dus hij snijdt veel sneller', 'Hij is op de werkvloer makkelijker te slijpen', 'Hij is nodig omdat gereedschapsstaal te zacht is voor staal'],
          answer: 'Hij blijft hard als hij heet wordt, dus hij snijdt veel sneller',
          why: 'Snel snijden geeft hitte. HSS wordt dan zacht en bot, hardmetaal niet. In gewoon staal mag een boor van hardmetaal drie tot vier keer zo snel. Dat scheelt machinetijd, en die is duurder dan de boor. Tegen stoten kan hardmetaal juist slechter: het is bros.',
        },
      ],
      parts: [
        {
          id: 'material',
          title: 'HSS, hardmetaal en coating',
          model: { id: 'eng.machining.toolbasics.material', after: 0 },
          teach: [
            'Snijgereedschap is een harde, scherpe kant die een spaan van een zachter werkstuk afschilt. Die snijkant wordt erg heet, dus het gereedschapsmateriaal moet hard blijven als het heet is.\n\nHSS (snelstaal, high-speed steel) is taai gereedschapsstaal: goedkoop, makkelijk scherp te slijpen, gebruikt voor kleine boren, tappen en speciaal gereedschap. Hardmetaal is piepkleine korrels wolfraamcarbide, gebonden met kobalt: veel harder, en het blijft hard als het heet is, dus het snijdt minstens drie tot vier keer sneller. Maar het is bros.',
            'Het meeste hardmetalen gereedschap heeft een coating: een laagje van een paar duizendste millimeter dat tegen hitte en slijtage kan. Je ziet het als kleur: goud, grijsviolet, zwart.\n\nDunne lagen (PVD, zo’n 1 tot 7 µm) houden de snijkant scherp en passen bij frezen, waar de snede steeds begint en stopt. Dikkere lagen (CVD, zo’n 5 tot 20 µm) kunnen tegen hitte en passen bij doorlopend draaien van staal.',
          ],
          why: [
            'Een snijkant wordt heet, en de meeste staalsoorten worden dan zacht. Hardmetaal blijft hard bij hitte en snijdt daardoor veel sneller, maar de harde korrels breken sneller dan taai staal.',
            'Een coating is een harde, hittebestendige huid om de snijkant. Ze houdt de warmte en het schuren van de spaan tegen, zodat de kern van de plaat niet zo snel slijt.',
          ],
          simpler: [
            'Denk aan een glazen schaal en een koekenpan. Glas is hard en houdt hitte uit, maar valt het op de grond, dan breekt het. Staal is taai en buigt. Hardmetaal gedraagt zich als het glas.',
            'Denk aan een regenjas. Een dun laagje houdt het water tegen, zonder dat de jas zelf verandert. Een coating beschermt de snijkant tegen hitte en schuren op dezelfde manier.',
          ],
          ask: ['r3'],
        },
        {
          id: 'insert',
          title: 'De wisselplaat',
          teach: [
            'Klein gereedschap is vaak helemaal van hardmetaal: massieve boren en vingerfrezen, die nageslepen worden als ze bot zijn. Voor draaien en grotere frezen gebruiken bedrijven wisselplaten: kleine hardmetalen plaatjes met meerdere snijkanten.\n\nDe wisselplaat zit in een gereedschapshouder: het stalen lichaam dat de plaat vastklemt en in de revolver van een draaibank of de spil van een freesmachine past. Snijkant versleten? Draai de plaat naar de volgende kant. Niet naslijpen, en de maat blijft gelijk.',
          ],
          why: [
            'Een wisselplaat heeft meerdere snijkanten op een plaatje. Is een kant bot, dan draai je het plaatje naar een nieuwe kant. Die zit op dezelfde plek in de houder, dus de maat blijft gelijk.',
          ],
          simpler: [
            'Denk aan een gum met scherpe hoeken. Is een hoek vies, dan draai je hem naar een schone hoek en ga je door. Je hoeft er niets bij te schuren en hij blijft even groot.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'code',
          title: 'De ISO-code lezen',
          teach: [
            'Op de doos staat een ISO-code (ISO 1832), bijvoorbeeld CNMG 120408. Lees hem van links naar rechts. C: de vorm, een ruit met hoeken van 80°. N: geen vrijloophoek onder de snijkant (0°), dus beide kanten bruikbaar. M: de tolerantieklasse. G: een gat om te klemmen en spaanbrekers aan beide kanten. 12: de snijkantlengte in hele millimeters; bij deze ruit een ingeschreven cirkel van 12,7 mm (de grootste cirkel die erin past). 04: de dikte, 4,76 mm. 08: de hoekradius, de afronding van de punt, 0,8 mm.',
          ],
          why: [
            'De code is een rij vaste plaatsen. Elke letter of elk cijfer zegt op zijn plek iets anders over de plaat, zoals vorm, dikte en punt, zodat je de plaat kunt kiezen zonder hem te meten.',
          ],
          simpler: [
            'Denk aan een kenteken. Elke letter en elk cijfer staat op een vaste plek en zegt iets, zoals het type voertuig of de serie. Lees je de rij van links naar rechts, dan weet je wat je hebt.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.code', alt: 'De ISO-code CNMG 120408 letter voor letter: C de vorm, N geen vrijloophoek, M de tolerantieklasse, G een klemgat, 12 de lengte, 04 de dikte, 08 de hoekradius.' },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'group',
          title: 'De materiaalgroepen',
          teach: [
            'De tweede regel op de doos is de soort (grade): het hardmetaal en de coating, gekozen voor een materiaalgroep (ISO 513). P, blauw: staal. M, geel: roestvast staal. K, rood: gietijzer. N, groen: aluminium en andere non-ferrometalen. S, bruin: hittebestendige legeringen en titaan. H, grijs: gehard staal.\n\nEen P-soort in rvs werkt wel, maar slecht. Goede vraag bij de machine: welke materiaalgroep is deze order, en klopt de soort op de doos?',
          ],
          why: [
            'De soort bepaalt hoe hard en hoe taai het hardmetaal is en welke coating erop zit. Een soort die voor staal is gekozen, slijt in roestvast staal snel, omdat dat materiaal anders met de snijkant omgaat.',
          ],
          simpler: [
            'Denk aan afvalbakken met kleuren. Elke kleur is voor een ander soort afval, en gooi je glas in de bak voor papier, dan gaat het mis. Zo hoort elke kleur op de doos bij een andere groep materiaal.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.groups', alt: 'De zes materiaalgroepen met hun kleur: P blauw staal, M geel roestvast staal, K rood gietijzer, N groen aluminium, S bruin superlegeringen, H grijs gehard staal.' },
          ],
          ask: ['r2'],
        },
        {
          id: 'shaft',
          title: 'Een stalen as voordraaien',
          example: {
            kind: 'worked',
            text: 'Een insteller zoekt een wisselplaat om een stalen as voor te draaien. De doos zegt CNMG 120408 met een P-soort. Lees het: ruit van 80°, beide kanten bruikbaar, maat 12,7 mm, 4,76 mm dik, hoekradius 0,8 mm, voor staal. De goede plaat.\n\nDeze vorm heeft twee bruikbare hoeken van 80° per kant, en twee kanten: 4 snijkanten. Reken €14 per plaat (prijs van dit bedrijf): €3,50 per snijkant. Elke kant doet 70 stuks: €3,50 / 70 = €0,05 aan wisselplaat per stuk.\n\nEen HSS-beitel is goedkoper in aanschaf, maar op een kwart van de snijsnelheid of minder duurt elke snede minstens vier keer zo lang. Bij €90 per uur machinetijd kost dat veel meer dan vijf cent per stuk.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een M-soort, die is voor rvs. Pak de blauwe doos, de P-soort, voor deze as.”',
      recall: [
        {
          q: 'In een beitel zit een wisselplaat: een klein los snijplaatje met meerdere snijkanten. Is één kant bot, dan draait de insteller het plaatje een slag in plaats van het te slijpen. Waarom?',
          options: ['Slijpen vraagt een slijpmachine naast elke draaibank', 'Elke kant is een verse snijkant op dezelfde plek, dus de maat blijft gelijk', 'Het omdraaien bespaart de insteller het lezen van het gereedschapsnummer', 'Een geslepen plaatje heeft een andere dikte en past in geen enkele houder'],
          answer: 'Elke kant is een verse snijkant op dezelfde plek, dus de maat blijft gelijk',
          why: 'De nieuwe snijkant zit op dezelfde plek als de oude. De machine kan dus gewoon verder met dezelfde maat. Slijp je het plaatje, dan wordt het kleiner en moet je de machine opnieuw instellen.',
        },
        {
          q: 'Op een doosje wisselplaten staat CNMG 120408. De 12 is de lengte van de snijkant in millimeters en de 04 gaat over de dikte. Wat vertelt de 08?',
          options: ['De breedte van de houder: 8 mm', 'De afronding van de punt: 0,8 mm', 'Het aantal snijkanten: 8', 'De soort hardmetaal: nummer 8'],
          answer: 'De afronding van de punt: 0,8 mm',
          why: 'De afronding staat in tienden van een millimeter: 08 is 0,8 mm. Een kleinere, zoals 04, past in een scherp hoekje. Een grotere is sterker en geeft een gladder oppervlak, dus het getal helpt je kiezen.',
        },
        {
          q: 'Drie dozen wisselplaten hebben dezelfde maat en vorm. Op de ene staat een P met blauw, op de tweede een M met geel en op de derde een K met rood. Wat is het verschil?',
          options: ['Voor welk metaal ze zijn', 'In welke houder ze passen', 'Hoe vaak je ze kunt draaien', 'Hoe dik de wisselplaten zijn'],
          answer: 'Voor welk metaal ze zijn',
          why: 'P met blauw is voor gewoon staal, M met geel voor roestvast staal en K met rood voor gietijzer. Elk metaal belast de snijkant anders. Pak je de verkeerde doos, dan snijdt de plaat wel, maar hij slijt veel sneller. Kijk dus eerst welk metaal je hebt.',
        },
        {
          q: 'HSS is gereedschapsstaal. Hardmetaal is harder en kan sneller snijden. Toch worden kleine boren en tappen (gereedschap voor schroefdraad) nog vaak van HSS gemaakt. Waarom?',
          hint: 'Denk aan wat er met een heel dunne boor gebeurt als je hem scheef houdt. Waarom is de hardste keus dan niet vanzelf de beste?',
          options: ['Ze behouden hun hardheid beter bij hitte', 'Ze zijn taai en goedkoop, en breken minder snel', 'Ze slijten veel langzamer dan hardmetaal', 'Ze zijn het enige materiaal dat in een boorhouder past'],
          answer: 'Ze zijn taai en goedkoop, en breken minder snel',
          why: 'Een dun gereedschap buigt en krijgt klappen, vooral bij tappen. HSS geeft dan een beetje mee. Hardmetaal is harder maar bros: het knapt meteen af, en het stuk blijft in het gat zitten. Voor grotere gaten in serie wint hardmetaal wel, want dat boort veel sneller.',
        },
        {
          q: 'Een insteller draait een serie in roestvast staal. Hij gebruikt snijplaatjes (wisselplaten) van groep P, die voor gewoon staal zijn. Ze snijden wel. Wat merkt hij na een tijdje?',
          options: ['Niets bijzonders: hardmetaal is hardmetaal', 'Het roestvast staal gaat later toch roesten', 'De plaatjes gaan los zitten in de houder', 'De plaatjes zijn veel sneller bot dan anders'],
          answer: 'De plaatjes zijn veel sneller bot dan anders',
          why: 'Een P-plaatje is gemaakt voor gewoon staal. In roestvast staal slijt het snel, dus de insteller moet vaker stoppen om te wisselen. Hardmetaal is er in soorten, en elke soort past bij een groep materiaal. Voor roestvast staal is dat groep M, met geel op de doos.',
        },
      ],
      practice: [
        {
          q: 'Snijgereedschap is gemaakt van verschillende materialen en delen. HSS is een staalsoort, hardmetaal een veel harder materiaal. Wat hoort bij elk?',
          kind: 'match',
          pairs: [
            ['HSS', 'Taai en goedkoop, voor kleine boren en tappen'],
            ['Hardmetaal', 'Blijft hard bij hitte, maar is bros'],
            ['Coating', 'Beschermt de snijkant tegen hitte en slijtage'],
            ['Gereedschapshouder', 'Stalen lichaam dat de plaat vastklemt'],
          ],
          why: 'Hard en taai gaan zelden samen. Hardmetaal kan tegen hitte, maar breekt sneller bij een stoot. HSS is taaier en verliest zijn hardheid bij hitte. Een coating en een stevige houder helpen de plaat, maar snijden zelf niet.',
        },
        {
          lintOk: 'Cutting speeds are printed on the same insert box, so a learner may think the ISO code carries them.', q: 'Een wisselplaat, het vervangbare snijplaatje van een beitel, heeft de code CNMG 120408. Wat kun je daaruit aflezen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De vorm van de plaat', 'De dikte van de plaat', 'Het toerental waarop hij draait', 'De prijs van de plaat', 'De hoekradius van de punt'],
          answers: ['De vorm van de plaat', 'De dikte van de plaat', 'De hoekradius van de punt'],
          why: 'De letters beginnen met de vorm, en de cijfers geven de maten: lengte van de snijkant, dikte en afronding van de punt. Daarmee weet je of de plaat in de houder past. Prijs en toerental hangen af van leverancier en klus.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk op een draaiafdeling zie je bij één machine drie verschillende dozen wisselplaten voor dezelfde order. De insteller zegt dat elke ploeg pakt “wat er in de kast ligt”.',
        ask: 'Wat vraag je?',
        model: 'Welke wisselplaat en soort staan op de gereedschapslijst voor deze order? Waarin verschillen de drie dozen: soort, spaanbreker, hoekradius? Verschillen standtijd of afkeur per ploeg? Als de gereedschapslijst duidelijk is en er alleen de voorgeschreven platen in de kast liggen, draait elke ploeg de order op dezelfde manier en kun je de resultaten eerlijk vergelijken.',
        rubric: [
          'Vraagt wat de gereedschapslijst voorschrijft',
          'Vraagt waarin de drie dozen verschillen',
          'Koppelt de plaatkeuze per ploeg aan verschillen in resultaat',
        ],
      },
      sayIt: 'Leg een nieuwe inkoper in 60 seconden uit wat de code op een doos wisselplaten betekent en waarom de soort ertoe doet.',
      terms: [
        { term: 'HSS', def: 'Snelstaal: taai, goedkoop gereedschapsstaal voor boren, tappen en speciaal gereedschap.' },
        { term: 'Hardmetaal', def: 'Korrels wolfraamcarbide gebonden met kobalt: heel hard en hittebestendig, maar bros.' },
        { term: 'Coating', def: 'Een laagje van een paar µm op gereedschap dat tegen hitte en slijtage kan.' },
        { term: 'Gereedschapshouder', def: 'Het stalen lichaam dat de wisselplaat vastklemt en in de revolver of spil past.' },
        { term: 'ISO-code', def: 'De letters en cijfers op een doos wisselplaten (ISO 1832): vorm, vrijloop, tolerantie, type, maat, dikte, hoekradius.' },
        { term: 'Materiaalgroep', def: 'ISO 513-groepen P, M, K, N, S, H, elk met een kleur, die een soort aan een werkstukmateriaal koppelen.' },
      ],
    },
    {
      id: 'eng.machining.tools',
      gist: 'Slijtage laat zich onder meer zien aan maatverloop en spilbelasting; stel de standtijd per snijkant in: te laat kost afkeur, te vroeg verspilt goedkope snijkanten.',
      film: 'eng.machining.tools',
      figure: 'eng.machining.insert',
      title: 'Slijtage, standtijd en koeling',
      pre: [
        {
          lintOk: '"About equal" is the plain middle guess between tool cost and machine time, the two things the question compares.', q: 'Een CNC-machine maakt een gewoon onderdeel. Daarbij slijt snijgereedschap en gaat er tijd op de machine voorbij. Wat kost per onderdeel meer?',
          options: ['Het snijgereedschap, veruit', 'De machinetijd, veruit', 'Ongeveer gelijk', 'De koelvloeistof'],
          answer: 'De machinetijd, veruit',
          why: 'Een snijkant kost een paar euro en maakt vaak tientallen stukken. Een uur op de machine kost al gauw tientallen euro’s. Gereedschap is vaak zo’n 3% van de stuksprijs. Een duurdere snijkant die sneller werkt, loont dus vaak.',
        },
      ],
      parts: [
        {
          id: 'wear',
          title: 'Soorten slijtage en signalen',
          teach: [
            'Gereedschap slijt op verschillende manieren. Vrijloopslijtage: de snijkant zelf slijt weg, te zien als een dof randje langs de kant. Kolkslijtage: er ontstaat een kuiltje bovenop, waar de hete spaan overheen schuurt.\n\nUitbrokkelen: er springen stukjes uit de snijkant. Opbouwsnede: materiaal van het werkstuk last zich vast op de snijkant, vaak bij aluminium en zacht staal. Elk type wijst naar een andere oorzaak: snelheid, warmte, trilling of plakken.',
            'Slijtage groeit eerst langzaam, dan snel. Je ziet het aan maatverloop, een slechter oppervlak, bramen (scherpe randjes aan de kanten) en een stijgende spilbelasting: de motor moet harder werken, de besturing toont dat als percentage.\n\nVaak hoor je het eerst: de snede klinkt harder of gaat piepen. Daarna breekt het gereedschap, en dat kan het stuk afkeuren en de machine beschadigen.',
          ],
          why: [
            'Elke slijtagevorm ontstaat door iets anders: schuren geeft een dof randje, de hete spaan een kuiltje, trilling uitbrokkelen en plakkend materiaal een opbouwsnede. De vorm wijst dus naar de oorzaak.',
            'Een botte snijkant moet harder duwen om te snijden. Daardoor stijgt de belasting, schuift de maat op en wordt het oppervlak ruwer, wat je merkt voordat het gereedschap breekt.',
          ],
          simpler: [
            'Denk aan de zolen van een paar schoenen. De rand slijt dof, het midden krijgt een kuiltje en soms springt er een stukje af. Waar je loopt en hoe, bepaalt hoe de zool slijt.',
            'Denk aan een stuk zeep. Het wordt langzaam kleiner en dan lijkt het plotseling op. Een gereedschap slijt ook langzaam en dan snel, dus je let op signalen voordat het gedaan is.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'life',
          title: 'De standtijd instellen',
          teach: [
            'De standtijd zet je in snijminuten of in stuks per snijkant, bijvoorbeeld 15 minuten of 120 stuks. De besturing telt mee. Op de grens roept hij een zustergereedschap op, een identiek reservegereedschap in het magazijn (de gereedschapsopslag van de machine), of stopt hij voor een wissel.\n\nTe laat betekent afkeur; te vroeg verspilt snijkanten, maar die zijn goedkoop. Een wisselplaat van €12 met 4 snijkanten is €3 per kant.',
          ],
          why: [
            'De besturing telt snijminuten of stuks mee en grijpt in op de grens, voordat de slijtage de maat of het gereedschap kapotmaakt. Een goedkope snijkant wisselen kost minder dan een afgekeurd stuk.',
          ],
          simpler: [
            'Denk aan een zaklamp met batterijen. Je vervangt ze op tijd, niet pas als het licht uitvalt in het donker. Een goedkope batterij wisselen is makkelijker dan op een donker pad te staan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'coolant',
          title: 'Koelsmeermiddel',
          teach: [
            'Koelsmeermiddel koelt, smeert en spoelt spanen weg. De meeste bedrijven gebruiken emulsie: olie gemengd met water, meestal 5 tot 8% olie. Dat meet je met een refractometer, een klein handmeetapparaatje dat het olieaandeel uit een druppel afleest.\n\nTe mager: roest, korte standtijd, bacteriën; na een weekend stilstand kan de tank naar rotte eieren stinken. Te vet: schuim en huidproblemen. Hogedrukkoeling, zo’n 70 bar (70 keer de gewone luchtdruk), door het gereedschap gepompt, breekt de spanen in diepe gaten.',
          ],
          why: [
            'Koelsmeermiddel koelt en smeert de snijkant en spoelt spanen weg, maar alleen als de emulsie de goede sterkte heeft. Te weinig olie smeert en beschermt tegen roest niet genoeg, te veel geeft schuim.',
          ],
          simpler: [
            'Denk aan een tuinslang waarmee je een terras schoonspuit. Het water spoelt vuil weg en koelt de stenen. Is er te weinig kracht, dan blijft het vuil liggen. Zo werkt koelvloeistof bij de spanen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mgmt',
          title: 'Gereedschapsbeheer',
          teach: [
            'Gereedschapsbeheer bepaalt hoeveel tijd de machine echt kan verspanen. Voorinstellen betekent dat je lengte en radius van elk gereedschap op een apart apparaat meet voordat het de machine in gaat, zodat de machine niet stilstaat terwijl de insteller meet. Klaarzetten betekent alle gereedschap voor de volgende order vooraf verzamelen.\n\nOperators en engineers steggelen over standtijd oprekken. Goede vraag: hoe is de standtijdgrens bepaald, en hoe vaak breekt een gereedschap vóór die grens?',
          ],
          why: [
            'Tijd waarin de machine meet of wacht op gereedschap is tijd waarin hij niet verspaant. Alles wat buiten de machine kan, zoals voorinstellen en klaarzetten, houdt de spil draaiend.',
          ],
          simpler: [
            'Denk aan een operatiekamer. De instrumenten liggen al klaar op het plateau voordat de operatie begint, zodat de chirurg niet hoeft te wachten. Zo houden voorinstellen en klaarzetten de machine bezig.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'insertlife',
          title: 'Wisselplaten oprekken',
          example: {
            kind: 'worked',
            text: 'Een wisselplaat kost €12 en heeft 4 snijkanten: €3 per snijkant. Elke kant doet 80 stuks: €0,0375 aan wisselplaat per stuk. Oprekken naar 100 stuks bespaart €0,0075 per stuk, €7,50 per 1.000 stuks.\n\nMaar een opgerekte snijkant breekt zo’n keer per 1.000 stuks. Elke breuk keurt een stuk van €45 af en zet de machine 30 minuten stil à €90 per uur: nog eens €45. Je bespaart €7,50 en riskeert €90. Wisselen op 80 is goedkoper.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Stop met die wisselplaten oprekken. We besparen zeven vijftig aan hardmetaal per duizend stuks en verliezen negentig euro elke keer dat er eentje knapt.”',
      recall: [
        {
          q: 'Een CNC-machine telt hoeveel minuten een gereedschap heeft gesneden. De werkplaats heeft een grens ingesteld. Wat doet de machine als die grens bereikt is?',
          options: ['Doorsnijden tot de maat van een stuk niet meer klopt', 'Een reservegereedschap pakken of stoppen voor een wissel', 'De maat bijstellen voor de slijtage en dan doorgaan', 'Met hetzelfde gereedschap langzamer verder snijden'],
          answer: 'Een reservegereedschap pakken of stoppen voor een wissel',
          why: 'De grens ligt met opzet iets voor het moment waarop de snijkant meestal opraakt. Zo wissel je op tijd, en niet pas als er een stuk is afgekeurd of een gereedschap is gebroken. Bijstellen of langzamer snijden maakt een versleten snijkant niet scherp. Staat er een reservegereedschap klaar, dan draait de machine gewoon door.',
        },
        {
          lintOk: 'A worn tool taken for a slower cycle is a real mix-up; the why says that the feed is fixed in the program.', q: 'Een freesmachine draait al uren hetzelfde programma met dezelfde frees. Wat verraadt dat de frees bot wordt?',
          options: ['De motor moet steeds harder werken en de maten verlopen', 'De motor hoeft minder hard te werken bij dezelfde snede', 'Het programma duurt langer dan in het begin', 'Spanen die glanzender worden'],
          answer: 'De motor moet steeds harder werken en de maten verlopen',
          why: 'Een botte snijkant heeft meer kracht nodig, dus de spilbelasting stijgt: zo heet hoe hard de motor moet werken. En hij snijdt iets anders naarmate hij slijt, dus de maten verlopen. Het programma duurt even lang, want daarin staat vast hoe snel de frees beweegt.',
        },
        {
          q: 'Veel bedrijven meten de lengte en straal van gereedschap vooraf op een apart apparaat (voorinstellen). Waarom?',
          options: ['Het gereedschap slijt er langzamer door in de snede', 'De machine blijft snijden terwijl gereedschap wordt gemeten', 'Klanten eisen dat gereedschap buiten de machine wordt gemeten', 'Het vervangt de eerste-stukcontrole op het eerste stuk'],
          answer: 'De machine blijft snijden terwijl gereedschap wordt gemeten',
          why: 'Meet je een gereedschap in de machine, dan staat die zolang stil, en dat is dure tijd. Op een apart apparaat meet iemand het terwijl de machine aan de vorige order werkt. Het gereedschap slijt er niet minder door.',
        },
        {
          q: 'De concentratie van de emulsie (het aandeel olie in het water) is gezakt naar 2%, terwijl 5 tot 8% de norm is. Wat verwacht je?',
          options: ['Een beter oppervlak', 'Meer schuim', 'Niets, de concentratie maakt niet uit', 'Roest en een kortere standtijd'],
          answer: 'Roest en een kortere standtijd',
          why: 'De olie in het water smeert de snede en beschermt het metaal tegen roest. Met te weinig olie wordt de snijkant heter en roest de machine. Meet de concentratie daarom regelmatig: water verdampt of wordt bijgevuld, en dan verandert ze.',
        },
        {
          q: 'Een operator vindt de standtijdgrens te laag, omdat de wisselplaten bij de grens nog goed lijken. Welke vraag helpt het meest?',
          options: ['Hoe is de grens bepaald, en hoe vaak breekt een snijkant ervoor?', 'Welk merk wisselplaten gebruiken andere werkplaatsen?', 'Kan de operator de teller op drukke dagen overslaan?', 'Is de koelvloeistoftank groot genoeg voor een langere standtijd?'],
          answer: 'Hoe is de grens bepaald, en hoe vaak breekt een snijkant ervoor?',
          why: 'Een grens is een afweging tussen weggegooide snijkantlevensduur en het risico op breuk. Als je weet hoe de grens is bepaald en hoe vaak een kant eerder breekt, zie je of hij kan opschuiven.',
        },
      ],
      practice: [
        {
          q: 'Je bekijkt een gebruikte snijkant onder een loep. Er zijn vier soorten slijtage. Hoe ziet elke soort eruit?',
          kind: 'match',
          pairs: [
            ['Vrijloopslijtage', 'Een dof randje langs de kant'],
            ['Kolkslijtage', 'Een kuiltje bovenop'],
            ['Uitbrokkelen', 'Stukjes springen uit de snijkant'],
            ['Opbouwsnede', 'Werkstukmateriaal last zich vast'],
          ],
          why: 'Aan de slijtage zie je wat je moet veranderen. Een gelijk dof randje is normaal. Een kuiltje wijst op te veel hitte: langzamer. Uitbrokkelen wijst op stoten of trillen: stijver opspannen. Vastgelast materiaal wijst juist op te langzaam snijden.',
        },
        {
          q: 'Een freesmachine staat bij iedere order lang stil, omdat de insteller dan zijn gereedschap nog zoekt en opmeet. In welke volgorde werkt hij, zodat de machine zo kort mogelijk wacht?',
          kind: 'order',
          items: ['Het gereedschap voor de order verzamelen', 'Lengte en radius meten op het voorinstelapparaat', 'Het gereedschap met zijn maten in het magazijn laden', 'De order starten'],
          why: 'Verzamelen en meten gebeuren buiten de machine, dan laad je alles, en pas dan start de order zodat de spil niet hoeft te wachten.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant met een verspanerij. De nachtploeg heeft drie boorbreuken per week op één bewerking. De ploegleider wil overstappen op een goedkopere boorleverancier, “want ze breken toch steeds”.',
        ask: 'Wat vraag je?',
        model: 'Staat er een standtijdteller op die boor, en waar staat die op? Wat is de emulsieconcentratie op die machine, en komt de koeling echt bij de punt van de boor? En is het alleen ’s nachts? Zo ja, wat is er ’s nachts anders: materiaalpartij, gereedschapswissels, wie stelt in? Een goedkopere boor onder dezelfde omstandigheden breekt waarschijnlijk vaker.',
        rubric: [
          'Vraagt naar de instelling van de standtijd',
          'Vraagt naar emulsieconcentratie en toevoer van de koeling',
          'Vraagt wat er anders is in de nachtploeg',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom het goedkoopste snijgereedschap zelden het goedkoopste onderdeel oplevert.',
      terms: [
        { term: 'Vrijloopslijtage', def: 'Slijtage langs de snijkant, te zien als een dof randje; de belangrijkste maat voor een versleten gereedschap.' },
        { term: 'Opbouwsnede', def: 'Materiaal van het werkstuk dat op de snijkant vastlast en maat en oppervlak verpest.' },
        { term: 'Spilbelasting', def: 'Hoe hard de spilmotor werkt, als percentage op de besturing.' },
        { term: 'Zustergereedschap', def: 'Een identiek reservegereedschap in het magazijn dat het overneemt aan het eind van de standtijd.' },
        { term: 'Emulsie', def: 'Koelsmeermiddel van olie gemengd met water, meestal 5 tot 8% olie.' },
        { term: 'Voorinstellen', def: 'Lengte en radius van gereedschap buiten de machine meten.' },
      ],
    },
    {
      id: 'eng.machining.toollife',
      gist: 'De Taylorvergelijking toont hoe de standtijd met de snelheid daalt: bij n = 0,25 laat 25 % meer snelheid minder dan de helft over.',
      figure: 'eng.machining.insert',
      title: 'Standtijd: Taylor, slijtagegrenzen en gereedschapsbeheer',
      pre: [
        {
          lintOk: '"Down by 25 %, in step" is the linear intuition that the Taylor lesson is meant to correct.', q: 'Bij hardmetaal kost 10% sneller snijden al ongeveer een derde van de tijd dat een snijkant meegaat. Een bedrijf gaat 25% sneller snijden. Wat gebeurt er ongeveer met die tijd?',
          options: ['Die wordt ongeveer een kwart korter', 'Die wordt ongeveer 10% korter', 'Die wordt meer dan de helft korter', 'Die wordt ongeveer 25% langer'],
          answer: 'Die wordt meer dan de helft korter',
          why: 'Elke stap van 10% haalt weer een derde weg van wat over is. Na twee stappen is er nog minder dan de helft, en 25% is nog iets meer. De formule van Taylor geeft hier zo’n 59% korter. Iets sneller is dus veel meer slijtage.',
        },
      ],
      parts: [
        {
          id: 'taylor',
          model: { id: 'eng.machining.toollife.taylor', after: 0 },
          title: 'De Taylorvergelijking',
          teach: [
            'In 1907 publiceerde F.W. Taylor hoe de standtijd afhangt van de snijsnelheid. De Taylorvergelijking: V × Tⁿ = C. V is de snijsnelheid in m/min, T de standtijd in snijminuten, n en C zijn constanten voor één gereedschap en werkstukmateriaal.\n\nDe Taylor-exponent n is klein: leerboeken geven zo’n 0,1 tot 0,2 voor HSS en zo’n 0,2 tot 0,5 voor hardmetaal. Hoe kleiner n, hoe harder de standtijd op de snelheid reageert.',
          ],
          why: [
            'De standtijd gaat met een macht van de snelheid, niet in een rechte lijn. Is de exponent klein, dan is die macht groot, dus een kleine stap in snelheid geeft een grote verandering in standtijd.',
          ],
          simpler: [
            'Denk aan een kampvuur. Blaas je een klein beetje harder, dan brandt het hout veel sneller op. De hitte neemt snel toe, dus de brandtijd daalt sterk. Zo reageert een snijkant op snelheid.',
          ],
          ask: ['r1'],
        },
        {
          id: 'speed',
          title: 'Sneller of langzamer',
          teach: [
            'Omgeschreven: T2 = T1 × (V1 / V2) tot de macht 1/n. Bij n = 0,25 is die macht 4. Zet de snelheid 25 % hoger, van 200 naar 250 m/min: T2 = T1 × 0,8⁴ = 0,41 × T1. Meer dan de helft van de standtijd weg voor 25 % meer snelheid.\n\nAndersom werkt het ook: 20 % langzamer en de standtijd verdubbelt ruim. Daarom zien operators die hem “een tikje terugdraaien” hun gereedschap veel langer meegaan, terwijl de cyclustijd ongemerkt oploopt.',
          ],
          why: [
            'Een hogere snelheid maakt de snijkant heter en de hitte versnelt de slijtage meer dan evenredig. Omgekeerd levert een tikje langzamer veel standtijd op, tegen een kleine stijging van de cyclustijd.',
          ],
          simpler: [
            'Denk aan een hardloper. Een tikje langzamer en de loper houdt het veel langer vol. Op topsnelheid is de adem snel op. De snijkant gedraagt zich net zo.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.speed', alt: 'Wat een andere snelheid met de standtijd doet: 25 % sneller geeft 0,41 keer de standtijd, 20 % langzamer geeft ruim het dubbele.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'end',
          title: 'Wanneer is het gereedschap op?',
          teach: [
            'Wanneer is een gereedschap op? Laboratoriumtests gebruiken een slijtagecriterium: meestal een vrijloopslijtage (VB) van gemiddeld 0,3 mm, of 0,6 mm op het slechtste punt (ISO 3685, de standaard standtijdtest). Op de vloer is het echte criterium het werkstuk: maat, oppervlak of bramen die buiten de specificatie gaan.\n\nDus de engineer zet de standtijd per bewerking op basis van data: het aantal stuks per snijkant waarbij de kwaliteit begint te zakken, min een veiligheidsmarge.',
          ],
          why: [
            'In een test is gereedschap op als de slijtage een afgesproken waarde haalt. In de productie is het op als het werkstuk buiten de specificatie valt, dus de grens komt uit data van het echte werk.',
          ],
          simpler: [
            'Denk aan een tandenborstel. Je vervangt hem als de haren omgebogen zijn en niet meer goed schoonmaken, niet pas als hij kapot is. Het resultaat bepaalt wanneer hij op is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mgmt',
          title: 'Gereedschapsbeheer',
          teach: [
            'Gereedschapsbeheer maakt daar routine van: een teller per gereedschap in de besturing, een zustergereedschap (een identiek reservegereedschap in het magazijn) dat het overneemt als de teller op is, en gereedschapsbewaking die de spilbelasting volgt en de machine stopt als een gereedschap breekt.\n\nOnbemande ploegen draaien erop. Vraag: hoe is elke standtijdgrens bepaald, hoe vaak faalt een gereedschap vóór zijn grens, en is er een zustergereedschap voor elk gereedschap dat ’s nachts op raakt?',
          ],
          why: [
            'Een teller, een zustergereedschap en bewaking nemen de beslissing uit de handen van de operator. Daardoor draait een machine ook door als niemand kijkt, en stopt hij als een gereedschap breekt.',
          ],
          simpler: [
            'Denk aan een voetbalteam met een bank. De trainer wisselt een vermoeide speler op tijd, en een wisselspeler neemt meteen over, zodat het spel niet stilvalt.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.management', alt: 'Gereedschapsbeheer in drie stappen: een teller per gereedschap, een zustergereedschap dat het overneemt en gereedschapsbewaking die de machine stopt bij een breuk.' },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'turning',
          title: 'Een draaibewerking',
          example: {
            kind: 'faded',
            text: 'Een draaibewerking loopt op 200 m/min met een hardmetalen wisselplaat. De standtijd is 15 snijminuten per snijkant en elk stuk vraagt 0,5 minuut snijden, dus één snijkant maakt 30 stuks. De gegevens van de leverancier geven n = 0,25.\n\nDe planner wil kortere cycli en stelt 220 m/min voor, 10 % sneller. Op die snelheid zakt de standtijd naar ongeveer 10 minuten en de snijtijd per stuk naar ongeveer 0,45 minuut: zo’n 22 stuks per snijkant.',
            ask: 'Loont die 10 % extra snelheid? Wat vergelijk je voordat je beslist?',
            reveal: 'Elk stuk gaat zo’n 10 % sneller, maar één snijkant maakt ongeveer een kwart minder stuks, dus je wisselt vaker. Het loont alleen als de bespaarde machinetijd meer waard is dan de extra snijkanten en de extra stops. Vergelijk de kosten van een snijkant en de wisseltijd met de machinetijd: dat rekent het volgende niveau uit.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Je bent van tweehonderd naar tweeëntwintig gegaan en snapt niet waarom de snijkanten een derde korter meegaan? Dat is Taylor, niet de leverancier.”',
      recall: [
        {
          q: 'Een operator laat het metaal iets langzamer langs de snijkant gaan. Wat gebeurt er met hoelang die meegaat (de standtijd) en met de tijd per stuk (de cyclustijd)?',
          options: ['De standtijd stijgt licht, de cyclustijd stijgt sterk', 'De standtijd en de cyclustijd veranderen nauwelijks', 'De standtijd stijgt sterk, de cyclustijd maar licht', 'De standtijd daalt, de cyclustijd daalt ook'],
          answer: 'De standtijd stijgt sterk, de cyclustijd maar licht',
          why: 'Langzamer snijden geeft minder hitte, en juist hitte laat de snijkant slijten. Ga je bij hardmetaal 10% langzamer, dan gaat hij al zo’n anderhalf keer zo lang mee. Het snijden zelf duurt dan maar zo’n 11% langer.',
        },
        {
          q: 'Een getal n zegt hoe een snijkant op snelheid reageert. Snijd je twee keer zo snel, dan verlies je bij n = 0,5 driekwart van de standtijd, en bij n = 0,25 ruim 90%. Jouw wisselplaat heeft een nog kleinere n. Wat merk je?',
          options: ['De snijkant slijt even snel, bij welke snelheid ook', 'De snijkant slijt veel sneller bij iets meer snelheid', 'De snijkant slijt langzamer bij iets meer snelheid', 'De snijkant is te hard voor het materiaal'],
          answer: 'De snijkant slijt veel sneller bij iets meer snelheid',
          why: 'Hoe kleiner n, hoe harder de standtijd daalt bij iets meer snelheid. Bij zo’n plaat houd je je dus aan de opgegeven snelheid. De n komt uit de formule van Taylor. Hij had meer talenten: in 1881 won hij met Clarence Clark het eerste Amerikaanse dubbelkampioenschap tennis.',
        },
        {
          q: 'Een lab vergelijkt hoe lang draaiplaten meegaan. Het bekijkt de snijkant steeds onder een microscoop en wil stoppen voordat de plaat breekt. Welk moment geldt vaak als het einde?',
          options: ['Als er een stukje van de plaat afbreekt', 'Als het afgesleten randje zo’n 0,3 mm breed is', 'Als het snijden twee keer zoveel kracht kost', 'Als het draaien de motor te zwaar belast'],
          answer: 'Als het afgesleten randje zo’n 0,3 mm breed is',
          why: 'Het afgesleten randje (vrijloopslijtage) groeit geleidelijk, dus je kunt het bij elke plaat op hetzelfde punt meten. Breuk is toeval en geeft geen eerlijke vergelijking. De 0,3 mm komt uit de norm ISO 3685.',
        },
        {
          lintOk: 'Running slower at night is a real habit; it only moves the moment the limit is reached and changes no tool.', q: '’s Nachts draait een machine zonder mensen. Een snijkant is om 2 uur aan het eind van zijn ingestelde tijd. Hoe voorkom je dat de machine dan stopt?',
          options: ['Een hogere voeding zodat de serie vóór 2 uur klaar is', 'Met een tweede, gelijk gereedschap dat het dan overneemt', 'Een lager toerental voor de gereedschappen in het programma', 'Een langer programma dat hetzelfde stuk twee keer maakt'],
          answer: 'Met een tweede, gelijk gereedschap dat het dan overneemt',
          why: 'De machine telt hoelang een gereedschap snijdt. Is de tijd om, dan pakt zij zelf het reservegereedschap uit het magazijn. Dat heet een zustergereedschap. Een hoger tempo laat de snijkant juist eerder opraken.',
        },
        {
          q: 'Een planner wil dat een draaibank sneller klaar is en laat de as sneller draaien. Wat betekent dat voor het wisselen van de snijkanten?',
          options: ['Je wisselt minder vaak, want een stuk is sneller klaar', 'Er verandert niets, want snelheid heeft geen invloed op slijtage', 'De snijkanten gaan langer mee, want ze snijden korter per stuk', 'Je wisselt vaker, en of het loont hangt af van wat dat kost'],
          answer: 'Je wisselt vaker, en of het loont hangt af van wat dat kost',
          why: 'Een snijkant die sneller snijdt, wordt heter en is veel eerder bot. Je wint dus tijd per stuk, maar staat vaker stil om te wisselen en gebruikt meer snijkanten. Reken dat uit voordat je de snelheid verhoogt.',
        },
      ],
      practice: [
        {
          q: 'Je draait dezelfde as, maar laat het metaal sneller langs de snijkant gaan. Wat gebeurt er? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De snijtijd per stuk wordt korter', 'De snijkant gaat langer mee', 'De snijkant gaat veel korter mee', 'De maat van de as wordt vanzelf kleiner', 'De snijkant blijft even koel'],
          answers: ['De snijtijd per stuk wordt korter', 'De snijkant gaat veel korter mee'],
          why: 'De beitel is eerder klaar, dus per stuk win je tijd. Maar de snijkant wordt heter en slijt veel sneller, zodat je vaker wisselt. Of sneller loont, hangt af van wat een wissel kost. De maat van de as stel je apart in.',
        },
        {
          q: 'Een werkplaats bewaakt hoe lang gereedschap meegaat. Wat is de taak van elk?',
          kind: 'match',
          pairs: [
            ['Teller', 'Houdt de snijminuten of stuks van een gereedschap bij'],
            ['Zustergereedschap', 'Neemt over als de teller op is'],
            ['Gereedschapsbewaking', 'Stopt de machine bij een breuk'],
            ['Slijtagecriterium', 'De grens waarbij een gereedschap op is'],
          ],
          why: 'Eerst kies je wanneer een gereedschap op is, en dat vertaal je naar een aantal minuten of stuks. De teller houdt dat bij en roept het reservegereedschap op. Breekt het toch eerder, dan grijpt de bewaking in.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier van draaiwerk wil de fabrieksdirecteur op alle draaibanken 15 % sneller draaien om capaciteit te winnen. De gereedschapsengineer waarschuwt dat “de rekening voor wisselplaten door het dak gaat”.',
        ask: 'Wat vraag je om aan beide kanten getallen te zetten?',
        model: 'Wat zijn nu de standtijd en het aantal stuks per snijkant op de belangrijkste orders, en kennen we de Taylor-exponent van deze soorten van de leverancier? Bij n = 0,25 kost 15 % sneller zo’n 40 % standtijd. Hoe vaak wisselen we dan, en moet daar iemand bij zijn? Kunnen we het een week op één order proberen en stuks per snijkant en afkeur tellen?',
        rubric: [
          'Vraagt naar de huidige standtijd en stuks per snijkant',
          'Gebruikt het Taylorverband om het effect te schatten',
          'Stelt een korte proef voor met getelde resultaten',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit waarom een beetje meer snijsnelheid veel standtijd kost.',
      terms: [
        { term: 'Taylorvergelijking', def: 'V × Tⁿ = C: het verband tussen snijsnelheid en standtijd.' },
        { term: 'Taylor-exponent', def: 'De constante n in de Taylorvergelijking; een kleine n betekent dat de standtijd sterk op snelheid reageert.' },
        { term: 'Slijtagecriterium', def: 'De afgesproken hoeveelheid slijtage waarbij een gereedschap als versleten telt, bijvoorbeeld VB 0,3 mm.' },
        { term: 'Gereedschapsbewaking', def: 'De besturing volgt de spilbelasting en stopt de machine als een gereedschap breekt of versleten is.' },
      ],
    },
    {
      id: 'eng.machining.toolcost',
      gist: 'Snijkosten per stuk zijn machinetijd, gereedschapswissels en gereedschapskosten; sneller snijden verkleint alleen de machinetijd, dus het totaal heeft een minimum.',
      figure: 'eng.machining.insert',
      title: 'Gereedschapskosten per stuk: de economische snijsnelheid',
      pre: [
        {
          q: 'Snijgereedschap is zo’n 3 procent van de kostprijs van een gefreesd onderdeel. Een nieuwe snijkant is twee keer zo duur, maar freest in een proef een kwart sneller en gaat even veel stuks mee. Wat adviseer je?',
          options: ['Niet doen, want de gereedschapskosten per stuk verdubbelen', 'Overstappen, want de machinetijd per stuk is een grotere post', 'Overstappen, want op zo’n klein deel valt het verschil niet op', 'Niet doen, want met duur gereedschap draai je juist langzamer'],
          answer: 'Overstappen, want de machinetijd per stuk is een grotere post',
          why: 'De snijkant is goedkoop, maar bepaalt hoe lang de dure machine bezig is. Daar valt meer te winnen dan de snijkant extra kost. Duur gereedschap laat je vaak rustiger lopen om er langer mee te doen, maar hier gaat het even lang mee. “Het valt niet op” is geen reden om iets te kopen.',
        },
      ],
      parts: [
        {
          id: 'pieces',
          title: 'De drie kostendelen',
          teach: [
            'De kosten per stuk uit het verspanen hebben drie delen. Machinetijd: snijtijd × het machine-uurtarief (de kostprijsmodule legt uit waar dat tarief vandaan komt). Wissels: de tijd om een snijkant te wisselen, verdeeld over de stuks per snijkant. Gereedschap: de prijs van een snijkant, op dezelfde manier verdeeld.\n\nSneller snijden maakt het eerste deel kleiner en de andere twee groter, omdat de standtijd snel daalt (Taylor). Daartussen ligt het laagste totaal: de economische snijsnelheid.',
          ],
          why: [
            'Sneller snijden verkleint alleen de machinetijd. Door de hogere hitte gaat de snijkant eerder op, dus wissels en gereedschap worden groter. Daardoor ligt het laagste totaal ergens in het midden.',
          ],
          simpler: [
            'Denk aan een leerling die voor een toets leert. Sneller lezen scheelt tijd, maar er blijft minder hangen en dan moet je vaker teruglezen. De beste manier zit ergens in het midden.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.pieces', alt: 'De drie delen van de kosten per stuk: machinetijd wordt kleiner bij sneller snijden, wissels en gereedschap worden groter.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'levers',
          model: { id: 'eng.machining.toolcost.levers', after: 1 },
          title: 'Twee hefbomen',
          teach: [
            'De uitkomst uit het leerboek geeft de economische standtijd: T = (1/n − 1) × (wisseltijd + kosten per snijkant / machinekosten per minuut). Bij n = 0,25 is de eerste factor 3.\n\nVoorbeeld: een snijkant wisselen duurt 1 minuut, een snijkant kost €3, de machine kost €90 per uur, dus €1,50 per minuut. €3 / €1,50 = 2 minuten. T = 3 × (1 + 2) = 9 minuten. Zet de snelheid zo dat een snijkant zo’n 9 snijminuten meegaat.',
            'Daar volgen twee hefbomen uit. Een kortere wisseltijd, met een zustergereedschap of een snelwisselhouder, maakt de economische standtijd korter, dus je mag sneller snijden. Duur gereedschap, zoals een massieve hardmetalen vingerfrees van €60, maakt hem langer, dus die laat je rustiger lopen.\n\nDe kostencurve is vlak rond het minimum: een beetje ernaast kost meestal weinig. Ver ernaast, traag uit gewoonte of snel uit hoop, kost echt geld.',
          ],
          why: [
            'De standtijd moet de hele kosten van een wissel terugverdienen: de tijd die de machine stilstaat plus de prijs van de snijkant. Wordt wisselen goedkoper, dan loont een kortere standtijd en dus snelheid.',
            'Een duur gereedschap maakt elke snijkant zwaarder om weg te gooien. Zo loont het om hem rustig te laten lopen, zodat hij langer meegaat. De kostencurve is rond het minimum vlak, dus kleine afwijkingen kosten weinig.',
          ],
          simpler: [
            'Denk aan een lamp. Gaat het wisselen van een lamp snel, dan vervang je hem liever vroeg. Kost het veel moeite, dan laat je hem zo lang mogelijk branden.',
            'Denk aan een dure vaas en een goedkope mok. De vaas zet je op een veilige plek en je behandelt hem voorzichtig; de mok gooi je in de gootsteen. Zo loopt dure gereedschap rustiger.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.levers', alt: 'Twee hefbomen op de economische standtijd: een kortere wisseltijd geeft sneller snijden, duur gereedschap geeft rustiger lopen.' },
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'std',
          title: 'Standaardisatie',
          teach: [
            'Het grotere geld zit vaak in gereedschapsstandaardisatie: minder verschillende wisselplaten en houders, hetzelfde gereedschap voor dezelfde vorm op elke machine. Dat betekent minder artikelen op voorraad, grotere inkoopvolumes, minder gereedschapswissels tussen orders, en beproefde snijgegevens die elke insteller kent.\n\nGeloofwaardige vragen: hoeveel soorten wisselplaten hebben we op voorraad, en hoeveel hebben we nodig? Wie bepaalt de snijgegevens, en waarmee? Kopen we gereedschap per stuk of betalen we per verspaand onderdeel?',
          ],
          why: [
            'Met minder verschillende artikelen koop je meer van elk in en zit er minder voorraad. Iedereen kent dan dezelfde gereedschappen en snijgegevens, dus er worden minder wissels en fouten gemaakt bij een nieuwe order.',
          ],
          simpler: [
            'Denk aan een keuken met één soort bestek. Je koopt makkelijk bij, de la is overzichtelijk en niemand hoeft te zoeken welk lepeltje waarbij hoort.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sister',
          title: 'Een zustergereedschap',
          example: {
            kind: 'faded',
            text: 'De wisselplaat uit de standtijdles snijdt op 200 m/min en doet 15 minuten per snijkant. Een snijkant wisselen kost de operator 2 minuten, een snijkant kost €4 en de machine kost €90 per uur. Dit zijn de cijfers van het bedrijf, als aanname.\n\nUitgerekend met de formule voor economische standtijd is de goedkoopste standtijd zo’n 14 minuten, bij ongeveer 204 m/min, dus de huidige snelheid klopt ongeveer. Met een zustergereedschap zakt de stop voor een wissel naar ongeveer 0,3 minuut: de goedkoopste standtijd wordt zo’n 9 minuten, bij ongeveer 228 m/min.',
            ask: 'Waarom schuift een zustergereedschap de goedkoopste snijsnelheid omhoog, en wat zegt dat over wanneer je sneller mag snijden?',
            reveal: 'Een wissel kost nu bijna geen machinetijd, dus een snijkant sneller opgebruiken is goedkoop. Een kortere standtijd loont dan, en de laagste totaalkosten liggen bij een hogere snelheid. Sneller wordt pas goedkoper als wisselen goedkoop is.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Jaag niet op de goedkoopste wisselplaat, jaag op het goedkoopste stuk. Kost een wissel twee minuten, draai dan rustiger; maak de wissel sneller en je kunt harder.”',
      recall: [
        {
          q: 'Een werkplaats laat een draaibank steeds sneller snijden. Eerst worden de stukken goedkoper, maar vanaf een bepaalde snelheid weer duurder. Hoe komt dat?',
          options: ['De machine loopt dan tegen haar maximale snelheid aan', 'Een stuk is dan te heet om nog goed te meten', 'Je wint machinetijd, maar verslijt steeds meer snijkanten', 'De koelvloeistof raakt dan sneller op in de tank'],
          answer: 'Je wint machinetijd, maar verslijt steeds meer snijkanten',
          why: 'Sneller snijden scheelt tijd op de machine. Maar de snijkant is dan eerder bot, dus je koopt er meer en staat vaker stil om te wisselen. Eerst wint de tijdwinst, later winnen die kosten. Ertussenin zit de goedkoopste snelheid.',
        },
        {
          q: 'Een werkplaats snijdt op de goedkoopste snelheid. Dan wordt het wisselen van een versleten snijkant veel korter: 1 minuut in plaats van 5. Wat kan ze nu het best met de snijsnelheid doen?',
          options: ['Gelijk houden, want de snijkant slijt nog even hard', 'Verhogen, want vaker wisselen kost nu veel minder', 'Verlagen, want dan hoeft de snijkant nog minder vaak gewisseld', 'Verhogen, want een nieuwe snijkant blijft nu langer scherp'],
          answer: 'Verhogen, want vaker wisselen kost nu veel minder',
          why: 'Sneller snijden scheelt machinetijd, maar de snijkant slijt sneller. Tijdens een wissel staat de dure machine stil. Duurt dat korter, dan is vaker wisselen minder erg en ligt de goedkoopste snelheid, de economische snijsnelheid, hoger. De slijtage zelf verandert niet.',
        },
        {
          q: 'Een dure hardmetalen frees vervangt een goedkope. De economische standtijd is hoe lang je een snijkant het beste kunt gebruiken voor de laagste kosten. Wat gebeurt daarmee?',
          options: ['Hij wordt langer, dus je draait langzamer', 'Hij wordt korter, dus je draait sneller', 'Hij blijft gelijk, want de prijs doet er niet toe', 'Hij doet er niet meer toe, want het gereedschap is nu zo goed'],
          answer: 'Hij wordt langer, dus je draait langzamer',
          why: 'Een dure snijkant is zijn prijs alleen waard als hij langer snijdt, dus de goedkoopste standtijd wordt langer.',
        },
        {
          q: 'In een werkplaats heeft elke machine haar eigen soorten gereedschap. De snijsnelheden zijn overal al goed gekozen. Voortaan gebruiken alle machines zoveel mogelijk dezelfde soorten. Wat levert dat vooral op?',
          hint: 'Stel je de gereedschapskast voor nadat iedereen dezelfde keuze gebruikt. Wat is er anders voor wie de volgende klus klaarzet?',
          options: ['Snijkanten die langer meegaan op dezelfde snelheid', 'Minder voorraad en minder wisselen tussen twee orders', 'Hogere snijsnelheden met dezelfde slijtage', 'Gereedschap dat nauwkeuriger binnen de tolerantie snijdt'],
          answer: 'Minder voorraad en minder wisselen tussen twee orders',
          why: 'Met minder soorten hoef je minder te bewaren, en gereedschap kan tussen twee orders in de machine blijven zitten. Een snijkant wordt er niet sterker van: snelheid en standtijd waren al goed gekozen. Dat zou anders zijn als sommige machines nu met slecht gekozen gereedschap werkten.',
        },
        {
          q: 'Bij 200 meter per minuut zijn de totale kosten per stuk het laagst: machinetijd, wissels en snijkanten samen. De planner kiest voor de zekerheid 190. Wat gebeurt er met de totale kosten per stuk?',
          options: ['Die blijven bijna gelijk, want rond het laagste punt is de lijn vlak', 'Die stijgen ongeveer 5 procent, want de machine snijdt zoveel trager', 'Die stijgen sterk, want de standtijd reageert sterk op de snelheid', 'Die dalen iets, want de snijkanten gaan nu langer mee'],
          answer: 'Die blijven bijna gelijk, want rond het laagste punt is de lijn vlak',
          why: 'Er zijn twee effecten tegelijk: de machine is iets langer bezig, maar je verslijt minder snijkanten. Vlak bij het laagste punt heffen die elkaar bijna op. Onder het laagste punt kom je niet, dus dalen kan niet. Veel te langzaam draaien kost wel echt geld.',
        },
      ],
      practice: [
        {
          q: 'Je laat een machine sneller snijden. Wat gebeurt er dan met elk deel van de kosten per stuk?',
          kind: 'match',
          pairs: [
            ['Machinetijd per stuk', 'Wordt kleiner bij sneller snijden'],
            ['Wisselkosten per stuk', 'Worden groter, want er wordt vaker gewisseld'],
            ['Gereedschapskosten per stuk', 'Worden groter, want snijkanten gaan sneller op'],
            ['Het totaal', 'Heeft een laagste punt ertussenin'],
          ],
          why: 'Het snijden duurt korter, maar de snijkant slijt sneller. Je betaalt dus meer snijkanten en meer stilstand om te wisselen. Tel je alles op, dan daalt het totaal eerst en stijgt het daarna. Ergens ertussenin zit de goedkoopste snelheid.',
        },
        {
          q: 'Een draaierij wil sneller draaien. De snijkanten zijn dan eerder bot, dus ze moeten vaker gewisseld worden. Wat zorgt ervoor dat dat vaker wisselen weinig kost? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een houder waarmee je in seconden wisselt', 'Duurdere snijkanten, zodat je er zuiniger op bent', 'Een reservegereedschap dat al in de machine klaarstaat', 'Een grotere voorraad snijkanten in het magazijn', 'De machine na een wissel opnieuw laten instellen'],
          answers: ['Een houder waarmee je in seconden wisselt', 'Een reservegereedschap dat al in de machine klaarstaat'],
          why: 'Vaker wisselen kost vooral tijd waarin de machine stilstaat. Een snelle houder en een reservegereedschap in de machine (een zustergereedschap) maken die tijd kort, en dan kan sneller draaien uit. Duurdere snijkanten en opnieuw instellen maken elke wissel juist duurder. Met meer voorraad in het magazijn staat de machine nog even lang stil.',
        },
      ],
      situation: {
        scene: 'In een overleg met de inkoopmanager van een verspaningsbedrijf. Ze heeft 15 % korting op wisselplaten afgesproken met een nieuwe leverancier en wil volgende maand alle machines omzetten.',
        ask: 'Wat vraag je vóór de overstap?',
        model: 'Welk deel van onze kostprijs is wisselplaten, en welk deel machinetijd? Halen de nieuwe platen hetzelfde aantal stuks per snijkant bij dezelfde snijgegevens? We kunnen ze testen op twee hoofdorders en stuks per snijkant en afkeur tellen. Als de standtijd 20 % zakt, kunnen de extra wissels de 15 % besparing opeten. En vervangt de overstap artikelnummers, of komen er nieuwe naast de oude?',
        rubric: [
          'Vergelijkt gereedschapskosten met machinetijd',
          'Vraagt om een proef die stuks per snijkant telt',
          'Denkt aan het effect op het aantal gereedschapsartikelen',
        ],
      },
      sayIt: 'Leg een inkoopmanager in 60 seconden uit waarom de goedkoopste wisselplaat niet hetzelfde is als het goedkoopste stuk.',
      terms: [
        { term: 'Economische snijsnelheid', def: 'De snijsnelheid met de laagste totale kosten per stuk: machinetijd, wissels en gereedschap samen.' },
        { term: 'Economische standtijd', def: 'De standtijd bij die laagste kosten: (1/n − 1) × (wisseltijd + kosten per snijkant / machinekosten per minuut).' },
        { term: 'Wisseltijd', def: 'De tijd dat de machine stilstaat om een snijkant of gereedschap te wisselen.' },
        { term: 'Gereedschapsstandaardisatie', def: 'Minder, afgesproken gereedschappen gebruiken voor dezelfde vormen op elke machine.' },
      ],
    },
    {
      id: 'eng.machining.fixtures',
      gist: 'Opspanning houdt het werkstuk elke keer op dezelfde plek en stevig vast zonder te vervormen; het 3-2-1-principe zet de zes vrijheidsgraden vast.',
      figure: 'eng.machining.fixture',
      title: 'Opspanning en omstellen',
      pre: [
        {
          q: 'Een bedrijf maakt kleine series op bestelling. Tussen de series door wordt de CNC-machine omgebouwd, wordt er gemeten en wordt er gewacht. Welk deel van de tijd snijdt de machine echt metaal?',
          options: ['Zo’n 30–50%', 'Zo’n 80–90%', 'Zo’n 65%', 'Bijna 100%'],
          answer: 'Zo’n 30–50%',
          why: 'Bij kleine series komt het ombouwen steeds terug, en intussen staat de machine stil. Ook meten, laden en wachten op gereedschap kosten tijd. Met korter omstellen win je dus vaak meer dan met sneller snijden.',
        },
      ],
      parts: [
        {
          id: 'hold',
          title: 'Opspannen',
          teach: [
            'Opspanning is hoe het werkstuk vastgehouden wordt: een bankschroef (een klem met twee bekken), een klauwplaat op een draaibank (drie bekken die om het werkstuk sluiten), een spantang (een ingezaagde huls die een staaf vastknijpt), of een mal, een houder gemaakt voor één specifiek werkstuk.\n\nDe taak: het werkstuk elke keer op precies dezelfde plek leggen en het stevig vasthouden tegen de snijkrachten, zonder het te vervormen.',
          ],
          why: [
            'Het werkstuk moet de snijkrachten uit de snede kunnen weerstaan en elke keer op dezelfde plek liggen. Het gereedschap past bij de vorm: een bek voor blokken, een klauwplaat voor ronde delen en een mal voor een eigen vorm.',
          ],
          simpler: [
            'Denk aan een hand die een pen vasthoudt. Stevig genoeg om te schrijven zonder dat hij wegglipt, maar niet zo hard dat hij doorbuigt. Een opspanning doet dat met een werkstuk.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dof',
          title: 'Zes vrijheidsgraden',
          model: { id: 'eng.machining.fixtures.dof', after: 0 },
          teach: [
            'Een los werkstuk kan op zes manieren bewegen: schuiven in drie richtingen en draaien om drie assen. Dat zijn de zes vrijheidsgraden.\n\nHet 3-2-1-principe zet ze alle zes vast: drie steunpunten onder het hoofdvlak, twee langs een zijkant, één aan het eind. Goede mallen positioneren op de referentievlakken, de vlakken die de tekening A, B en C noemt, en spannen het werkstuk naar die punten toe, nooit de lucht in.',
          ],
          why: [
            'Een werkstuk kan alleen niet bewegen als elke manier van bewegen door een steunpunt wordt geblokkeerd. Zes manieren vragen dus zes punten, en meer punten geven een wiebelend en overbepaald werkstuk.',
          ],
          simpler: [
            'Denk aan een boek dat je tegen een hoek van een kamer zet. De vloer en de muren houden het op zijn plek, zonder iets vast te lijmen. Zo houdt het principe een werkstuk vast.',
          ],
          ask: ['r0'],
        },
        {
          id: 'force',
          title: 'Spankracht',
          teach: [
            'Spankracht is een balans. Te weinig en het werkstuk verschuift onder de snede; te veel en een dunne wand buigt tijdens het bewerken en veert terug na het lossen.\n\nOplossingen: spannen op een dik deel, aandraaien met een momentsleutel (een sleutel die op een vaste draaikracht afslaat), of zachte bekken gebruiken: aluminium bekken die precies in de vorm van het werkstuk gefreesd zijn, zodat ze over een groot oppervlak grijpen.',
          ],
          why: [
            'Een dunne wand geeft mee onder de klem. Het werkstuk wordt tijdens het snijden rond gefreesd terwijl het is ingedrukt, en veert na het lossen terug naar zijn eigen vorm, dus het meet dan onrond.',
          ],
          simpler: [
            'Denk aan een plastic bekertje. Knijp je hard, dan deukt hij; maak je een gat terwijl hij is ingeknepen en laat je hem los, dan klopt het gat niet meer. Dunne wanden veren zo terug.',
          ],
          ask: ['r2'],
        },
        {
          id: 'change',
          title: 'Omstellen',
          teach: [
            'Omsteltijd is alles van het laatste goede stuk van de ene order tot het eerste goede stuk van de volgende: oude mal eraf, nieuwe erop, gereedschap laden, offsets zetten, eerste-stukcontrole. Meestal 30 minuten tot 3 uur.\n\nEen pallet is een basisplaat waar het werkstuk buiten de machine al op gespannen is. Een nulpuntspansysteem, een snelsluiting op de machinetafel, zet elke pallet binnen 0,005 mm op dezelfde plek terug, dus hij gaat erin en draait.',
          ],
          why: [
            'Alles wat na het laatste goede stuk moet gebeuren staat de machine stil. Een pallet en nulpuntsysteem verplaatsen het spannen en uitlijnen naar buiten de machine, waar de spil gewoon doorverspaant.',
          ],
          simpler: [
            'Denk aan een printer met een cartridge. De nieuwe ligt al klaar, past precies en klikt erin, en je kunt direct weer printen. Het voorbereiden gebeurde daarvoor al elders.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'error',
          title: 'Opspanfouten',
          model: { id: 'eng.machining.fixtures.error', after: 0 },
          teach: [
            'Opspanfouten zijn een grote bron van afkeur: een spaan onder het werkstuk (het kantelt), te veel spankracht, een werkstuk dat niet helemaal tegen de aanslagen (de vaste punten waar het tegenaan hoort te liggen) ligt, versleten bekken.\n\nHerkenbaar aan: een maat die verschilt tussen opspanningen maar niet binnen één, of één malpositie die altijd slechter is dan de andere. Goede vraag: volgt de afkeur de malpositie, de operator of het tijdstip van de dag?',
          ],
          why: [
            'Een fout in de opspanning is klein, maar elke snede neemt hem over. Daardoor valt hij op doordat de afkeur de malpositie volgt en niet de operator of de tijd.',
          ],
          simpler: [
            'Denk aan een tafelpoot met een kruimel eronder. De hele tafel wiebelt, maar alleen aan die ene kant. Zo wijst een fout die vastzit aan één positie naar de opspanning daar.',
          ],
          ask: ['r3'],
        },
        {
          id: 'housing',
          title: 'Een dunwandige behuizing',
          example: {
            kind: 'worked',
            text: 'Een aluminium behuizing met wanden van 2 mm en een boring van Ø40 H7 (een maatklasse die 0,025 mm toestaat). Hard vastgezet in een bankschroef meet de boring rond in de machine. Na het lossen is hij 0,04 mm onrond: afkeur.\n\nOplossing: spannen op de dikke flens, aangedraaid met een momentsleutel, en de boring blijft binnen 0,008 mm. Tweede probleem: spanen onder het werkstuk laten het 0,05 mm kantelen, dus een keer afblazen vóór het laden komt in de werkinstructie.\n\nHet omstellen gaat ook van 90 naar 25 minuten met een nulpuntpallet die buiten de machine geladen wordt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “In de machine meet hij perfect en op de 3D-meetmachine is hij ovaal. Je spant hem te hard, hij veert terug.”',
      recall: [
        {
          q: 'Op de tekening worden de gaten van een beugel gemeten vanaf de linkerkant. De mal duwt juist de rechterkant tegen de aanslagen, en de ruwe beugels zijn niet allemaal even breed. Wat gebeurt er met de gaten?',
          options: [
            'Vanaf links kloppen ze nog, want de machine boort op dezelfde plek',
            'Vanaf links kloppen ze nog, want de klemmen drukken de beugel stevig aan',
            'Vanaf links verschillen ze, want een bredere beugel wordt losser geklemd',
            'Vanaf links verschillen ze, want die kant komt dan anders te liggen',
          ],
          answer: 'Vanaf links verschillen ze, want die kant komt dan anders te liggen',
          hint: 'Welk vlak ligt bij iedere beugel op dezelfde plek, en vanaf welk vlak zijn de gaten bemaat?',
          why: 'De aanslagen bepalen waar de beugel ligt. Ligt de rechterkant ertegen, dan schuift de linkerkant mee met elk verschil in breedte, terwijl de gaten in de machine op hun plek blijven. Positioneer dus op het referentievlak van waaruit de tekening bemaat is.',
        },
        {
          q: 'Een nulpuntpallet is een plaat met werkstukken erop die op één vaste plek in de machine vastklikt. Waarom wordt het omstellen daarmee veel korter?',
          options: ['De spil kan sneller draaien met een pallet erop', 'De machine meet de werkstukken zelf op de pallet', 'De werkstukken worden buiten de machine al vastgezet', 'De pallet is lichter en dus sneller op te tillen'],
          answer: 'De werkstukken worden buiten de machine al vastgezet',
          why: 'Het langzame werk, vastzetten en uitlijnen, doe je naast de machine terwijl die nog aan de vorige order snijdt. In de machine is het dan nog maar een kwestie van wisselen. De spil staat dus kort stil.',
        },
        {
          lintOk: 'A wrong program is a standard first suspect for an out-of-shape part, though it would also show in the machine.', q: 'Een dunwandig werkstuk meet rond in de machine, maar ovaal na het lossen. Wat is de waarschijnlijke oorzaak?',
          options: ['Gereedschapsslijtage', 'Vervorming door het opspannen', 'Een fout programma', 'De temperatuur van de koeling'],
          answer: 'Vervorming door het opspannen',
          why: 'Een dunne wand buigt mee als de klem erop drukt. In die gebogen stand maakt de machine hem mooi rond. Maak je hem los, dan veert de wand terug en is hij ovaal. Klem dus zachter of verdeel de druk rondom.',
        },
        {
          q: 'Vier werkstukken staan elk in hun eigen klem op één plaat en worden met hetzelfde programma en gereedschap bewerkt. Die uit klem 3 zijn telkens slechter. Waar kijk je eerst?',
          options: ['Naar fouten in het programma', 'Naar slijtage van het gereedschap', 'Naar de ervaring van de operator', 'Naar klem 3 zelf: vuil of slijtage'],
          answer: 'Naar klem 3 zelf: vuil of slijtage',
          why: 'Programma, gereedschap en operator zijn voor alle vier gelijk, dus die kunnen het verschil niet verklaren. Alleen klem 3 is anders. Kijk of er spanen onder het stuk liggen en of de aanslagen of bekken versleten zijn.',
        },
        {
          q: 'Een staaf van rond materiaal moet op een draaibank vast. Wat past het best?',
          hint: 'Denk aan de vorm van de staaf en aan het ronddraaien. Wat moet de klem daarom doen?',
          options: ['Een bankschroef met twee bekken op de freestafel', 'Een klauwplaat met bekken rond de staaf', 'Een mal die voor een vierkant blok is gemaakt', 'Een momentsleutel op de spil'],
          answer: 'Een klauwplaat met bekken rond de staaf',
          why: 'Een klauwplaat sluit rondom op een rond werkstuk, en de draaibank draait hem mee. Een bankschroef is voor blokken op een freesmachine.',
        },
        {
          q: 'Een gegoten behuizing ligt op vier vaste steunen in de machine en wiebelt een beetje. Wat gebeurt er als je de klemmen gewoon strak aandraait en gaat frezen?',
          options: ['Hij ligt dan vlak, dus het resultaat wordt beter', 'Hij buigt mee, en veert na het losmaken terug', 'De steunen slijten iets, en het probleem is weg', 'Hij scheurt zodra de klemmen strak zitten'],
          answer: 'Hij buigt mee, en veert na het losmaken terug',
          why: 'De klemmen trekken de behuizing krom op de steunen, en in die stand freest de machine haar vlak. Maak je haar los, dan veert ze terug en is het vlak weer scheef. Zoek dus eerst uit waardoor ze wiebelt, en ondersteun die plek.',
        },
      ],
      practice: [
        {
          q: 'Tijdens het bewerken moet een werkstuk muurvast zitten. Waarvoor gebruik je elk van deze houders?',
          kind: 'match',
          pairs: [
            ['Bankschroef', 'Blokken op een freesmachine'],
            ['Klauwplaat', 'Ronde delen op een draaibank'],
            ['Spantang', 'Een staaf die wordt vastgeknepen'],
            ['Mal', 'Een houder voor een specifiek werkstuk'],
          ],
          why: 'Een goede klem pakt het werkstuk over een groot vlak. Rechte bekken drukken goed op een blok, maar raken iets ronds alleen op twee smalle lijnen. Daarom sluiten klauwen en een tang rondom. Een mal loont pas als je het stuk vaak maakt.',
        },
        {
          q: 'Een machine wordt omgesteld van de ene order op de andere. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De oude mal van de tafel halen', 'De nieuwe mal op de lege tafel zetten', 'Gereedschap laden en het nulpunt op die mal zetten', 'Het eerste stuk maken en controleren'],
          why: 'De nieuwe mal past pas op de tafel als de oude weg is. Het nulpunt hoort bij die mal, dus dat kun je pas meten als hij er staat. En zonder gereedschap en nulpunt is er nog geen eerste stuk om te controleren.',
        },
      ],
      situation: {
        scene: 'Je staat bij een CNC-cel, een paar machines die als één eenheid draaien, met 6% afkeur op een beugel. De programmeur geeft de operators de schuld. Je ziet overal spanen liggen op de mallen en de machinetafel.',
        ask: 'Wat vraag je?',
        model: 'Wanneer ontstaat de afkeur: na het herladen, op bepaalde malposities, of willekeurig door de serie heen? Welke maat is af, en hoeveel? Als het vlakheid of positie is die verschilt tussen opspanningen, zijn spanen onder het werkstuk een goede verdachte, en een keer afblazen en schoonmaken in de werkinstructie kost bijna niets om te proberen.',
        rubric: [
          'Vraagt wanneer en waar de afkeur ontstaat',
          'Vraagt welke maat afwijkt en hoeveel',
          'Koppelt de zichtbare spanen aan een mogelijke opspanoorzaak',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom opspanning en mallen zoveel afkeur en omsteltijd veroorzaken.',
      terms: [
        { term: 'Mal', def: 'Een houder gemaakt voor één werkstuk, die het positioneert en vastspant tijdens het verspanen.' },
        { term: 'Vrijheidsgraden', def: 'De zes manieren waarop een los werkstuk kan bewegen: drie verschuivingen, drie rotaties.' },
        { term: '3-2-1-principe', def: 'Drie, twee en één positioneerpunten leggen alle zes vrijheidsgraden vast.' },
        { term: 'Referentievlakken', def: 'Vlakken die op de tekening A, B, C heten; maten worden ervandaan gemeten.' },
        { term: 'Nulpuntspansysteem', def: 'Snelwisselsysteem voor pallets dat binnen 0,005 mm op dezelfde plek terugkomt.' },
        { term: 'Omsteltijd', def: 'Van het laatste goede stuk van de ene order tot het eerste goede stuk van de volgende.' },
      ],
    },
    {
      id: 'eng.machining.quality',
      gist: 'Meet met een resolutie van zo’n tiende van de tolerantie, bij 20 °C: 200 mm staal is bij 30 °C 0,023 mm langer.',
      figure: 'eng.machining.fixture',
      title: 'Ruwheid, meten en fouten',
      pre: [
        {
          q: 'Een boring (een nauwkeurig gat) heeft een tolerantie van ±0,005 mm. Waarmee meet je die?',
          options: ['Een stalen liniaal met fijne streepjes', 'Een schuifmaat met digitaal display', 'Een rolmaat van 5 m', 'Een binnenmeter of luchtmeter'],
          answer: 'Een binnenmeter of luchtmeter',
          why: 'Een schuifmaat, het meetgereedschap met een schuivende bek, is in de praktijk goed tot zo’n ±0,02 à 0,03 mm. Dit vraagt een speciale gatmeter: een boringmeter met kleine meetpennen, of een luchtmeter die via luchtstroom meet.',
        },
      ],
      parts: [
        {
          id: 'ra',
          title: 'Oppervlakteruwheid',
          model: { id: 'eng.machining.quality.ra', after: 0 },
          teach: [
            'Oppervlakteruwheid geef je aan met Ra: de gemiddelde hoogte van de piepkleine pieken en dalen in het oppervlak, in µm (duizendsten van een millimeter). Voordraaien geeft Ra 3,2 tot 6,3, nadraaien 0,8 tot 1,6, slijpen 0,2 tot 0,8.\n\nAfdichtvlakken (vlakken waar een pakking of afdichting op ligt) en lagerzittingen hebben een lage Ra nodig. Een notitie als “Ra 0,8” op tekening betekent een nabewerkingssnede of slijpen, dus extra kosten.',
          ],
          why: [
            'Ra is het gemiddelde van de hoogte van alle pieken en dalen. Een fijnere afwerking vraagt een scherpere snede of een tweede gang, dus een lage Ra is een ruwheidswens die extra bewerkingstijd kost.',
          ],
          simpler: [
            'Denk aan een grindpad en een glad asfaltwegdek. Over grind schud je op en neer, over asfalt glijd je. Ra meet hoe hoog de heuvels en dalen gemiddeld zijn, dus lager is gladder.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meas',
          title: 'Het goede meetmiddel',
          teach: [
            'Meetmiddelen bij de machine. Een schuifmaat, het meetgereedschap met een schuivende bek, leest 0,01 mm af maar is echt nauwkeurig tot zo’n ±0,02 à 0,03, prima voor toleranties van ±0,1. Een micrometer, een meetklem met een fijne schroef, leest 0,001 mm af, voor ±0,01.\n\nEen meetmiddel hoort zo’n tien keer fijner af te lezen dan de tolerantie die het controleert: bij ±0,01 mm lees je af tot 0,001 mm. Meetmiddelen worden volgens schema gekalibreerd: vergeleken met een bekende referentie.',
          ],
          why: [
            'Een meetmiddel kan alleen verschillen zien die groter zijn dan zijn eigen afleesstap. Is de tolerantie veel groter dan de stap, dan zie je de afwijking goed; is hij net zo klein, dan verdwijnt de afwijking in de afrondfout.',
          ],
          simpler: [
            'Denk aan een zandloper en een stopwatch. Wil je een korte tijd precies weten, dan heeft de zandloper een te grove schaal. De stopwatch ziet het verschil wel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'holes',
          title: 'Gaten meten',
          teach: [
            'Gaten: een boringmeter of luchtmeter, of tolerantiedoorns, ook wel gaat/gaat-niet-kalibers: vaste pennen waarvan de ene kant erin moet passen en de andere niet. Geen getal aflezen, dus snel en moeilijk fout te doen.\n\nEen 3D-meetmachine (CMM, coordinate measuring machine) tast punten af in 3D met een taster, een meetpennetje, en rapporteert ze ten opzichte van de referentievlakken op de tekening. Hij staat in een ruimte op 20 °C.',
          ],
          why: [
            'Een gaat/gaat-niet-kaliber vergelijkt de maat met twee vaste grenzen, dus er hoeft niets afgelezen te worden. De CMM tast daarentegen punten af en rekent alles uit ten opzichte van de referentievlakken.',
          ],
          simpler: [
            'Denk aan een munt in een muntsleuf. Past hij erdoor, dan is hij klein genoeg; blijft hij steken, dan is hij te dik. Je hoeft nergens een getal af te lezen.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'temp',
          title: 'Temperatuur',
          teach: [
            'Temperatuur telt. Staal groeit zo’n 0,0115 mm per meter per °C; aluminium twee keer zoveel. Een stalen deel van 200 mm dat je op 30 °C meet, warm uit de machine, is 0,023 mm groter dan op 20 °C: meer dan veel toleranties.\n\nDus meet op 20 °C, laat delen afkoelen op een vaste plek, of reken het om.',
          ],
          why: [
            'Metaal zet uit als het warm wordt, aluminium meer dan staal. Een deel dat warm uit de machine komt is groter dan op 20 °C, dus een maat binnen tolerantie kan afgekoeld te klein zijn.',
          ],
          simpler: [
            'Denk aan een thermometer. De vloeistof zet uit bij warmte en stijgt in het buisje. Metaal doet hetzelfde, maar je ziet het alleen met een heel fijn meetmiddel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'errors',
          title: 'Fouten en oorzaken',
          teach: [
            'Typische fouten en hun gebruikelijke oorzaken. Maatverloop: gereedschapsslijtage of de machine die opwarmt. Chatter: een golfpatroon door trilling, omdat het gereedschap te ver uitsteekt, de wanden dun zijn of het toerental niet klopt. Bramen, scherpe randjes aan de kanten: versleten gereedschap, of randen waar het gereedschap eruit loopt.\n\nSlecht oppervlak: versleten wisselplaat of te hoge voeding. Positiefouten: mal of offset. Onrondheid: opspanning.',
          ],
          why: [
            'Elke fout laat een eigen patroon achter, dus het patroon wijst naar de oorzaak. Een regelmatig golfpatroon wijst op trilling, een geleidelijk verschuivende maat op slijtage of warmte.',
          ],
          simpler: [
            'Denk aan een huisarts die symptomen aan oorzaken koppelt. Koorts, hoesten of pijn: elk teken wijst een andere kant op. Zo leest een engineer de sporen op een werkstuk.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shaft',
          title: 'Een warme as',
          example: {
            kind: 'worked',
            text: 'Een as Ø30 h6, een standaard maatklasse: hij moet tussen 29,987 en 30,000 mm meten. De operator meet hem met een micrometer direct uit de machine, op 35 °C: 29,990, binnen de tolerantie.\n\nOp 20 °C, 15 °C kouder, krimpt hij ongeveer 0,005 mm, naar 29,985: buiten de tolerantie. De klant meet op 20 °C en keurt de partij af.\n\nOplossing: meten nadat het stuk 15 minuten op een vaste plek is afgekoeld, of het meetmiddel instellen met een meesterstuk (een referentiestuk met bekende maat) op dezelfde temperatuur.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Je hebt hem warm gemeten. Laat hem een kwartier afkoelen en hij is vijf micron kleiner, en dan is hij af.”',
      recall: [
        {
          q: 'Een deel komt warm uit de machine en wordt meteen gemeten. Waarom is dat een risico?',
          options: ['De meetmachine raakt oververhit van het warme deel', 'Het deel is warm groter dan op 20 °C en krimpt later, waardoor de maat verandert', 'Het deel is koud groter dan warm, dus de meting valt hoger uit', 'De ruwheid van het oppervlak is warm hoger dan koud'],
          answer: 'Het deel is warm groter dan op 20 °C en krimpt later, waardoor de maat verandert',
          why: 'Metaal zet uit als het warm is, en de maat op een tekening geldt bij 20 °C. Meet je warm, dan lijkt een stuk groter dan het straks is. Het kan nu goed lijken en na afkoelen te klein zijn. Laat het dus eerst afkoelen.',
        },
        {
          q: 'Op een gedraaide as zie je een regelmatig golfpatroon, als een wasbord. Tijdens het snijden hoorde je een hoge toon. Wat is de waarschijnlijkste oorzaak?',
          hint: 'Let op het ritme en de toon. Welke van de oorzaken kan dat maken terwijl het gereedschap snijdt?',
          options: ['Trillen, door een dunne wand of een lange beitel', 'Verkeerd staal, door een verwisselde staaf', 'Te veel koelvloeistof op de beitel', 'Te veel voeding voor de laatste snede'],
          answer: 'Trillen, door een dunne wand of een lange beitel',
          why: 'Een beitel die ver uitsteekt of een dunne wand veert mee en gaat trillen. Elke trilling laat een golfje na, vandaar het ritme en de toon. Dit heet chatter. Span korter en stijver op, of verander het toerental.',
        },
        {
          q: 'Een as heeft een tolerantie van ±0,01 mm. Welk meetmiddel gebruik je bij de machine?',
          options: ['Een schuifmaat', 'Een stalen liniaal', 'Een micrometer', 'Een rolmaat'],
          answer: 'Een micrometer',
          why: 'Je meetmiddel moet veel fijner zijn dan de tolerantie. Een micrometer leest 0,001 mm af. Een schuifmaat zit er zelf al gauw 0,02 mm naast, dus dan weet je niet of het stuk goed is of niet.',
        },
        {
          q: 'Op een tekening staat bij een vlak “Ra 0,8”. In de nieuwe versie is dat “Ra 0,4” geworden. Ra meet hoe hoog de bultjes en putjes gemiddeld zijn. Wat vraagt de klant nu?',
          hint: 'Wat voelt je vinger als de bultjes half zo hoog zijn?',
          options: ['Een ruwer oppervlak', 'Een gladder oppervlak', 'Een harder oppervlak', 'Een krappere maat'],
          answer: 'Een gladder oppervlak',
          why: 'Lagere bultjes voelen gladder, dus een lagere Ra is een gladder vlak. Dat vraagt vaak een extra slag of slijpen, en kost dus geld. Over hardheid of de maat van het stuk zegt Ra niets.',
        },
        {
          q: 'Een operator moet in een grote serie bij elk stuk snel zien of een gat goed is. Hoe groot het gat precies is, hoeft hij niet te weten. Wat geef je hem?',
          options: ['Een micrometer voor buitenmaten', 'Een gatmeter die de maat op een display toont', 'Een meetmachine in de meetkamer', 'Een gaat/gaat-niet-kaliber'],
          answer: 'Een gaat/gaat-niet-kaliber',
          why: 'Zo’n kaliber heeft twee pennen: de ene moet erin passen, de andere niet. Dat zie je in een paar tellen, zonder iets af te lezen. Je weet dan alleen niet of de maat langzaam wegloopt. Meet daarom af en toe ook met een gatmeter.',
        },
        {
          q: 'De hal warmt 10 °C op. Wat groeit meer, een aluminium blok of een stalen blok van dezelfde afmeting?',
          hint: 'Gelijke maat en gelijke opwarming: dan telt alleen het materiaal. Wat weet je van de uitzetting van beide metalen?',
          options: ['Het aluminium blok, want aluminium zet ongeveer twee keer zo veel uit', 'Het stalen blok, want staal is het zwaardere metaal', 'Beide groeien evenveel, want ze hebben dezelfde afmeting', 'Geen van beide groeit, want warmte verandert hooguit het oppervlak'],
          answer: 'Het aluminium blok, want aluminium zet ongeveer twee keer zo veel uit',
          why: 'Per graad zet aluminium ongeveer twee keer zo veel uit als staal. Dezelfde temperatuurstijging verschuift de maat van een aluminium stuk dus ongeveer twee keer zo ver.',
        },
      ],
      practice: [
        {
          q: 'Een gat moet op een honderdste millimeter nauwkeurig zijn. Welke meetmiddelen kun je daarvoor gebruiken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een stalen liniaal', 'Een rolmaat', 'Een gatmeter met kleine meetpennen', 'Een doorn die er wel of niet in past', 'Een micrometer die om een pen klemt'],
          answers: ['Een gatmeter met kleine meetpennen', 'Een doorn die er wel of niet in past'],
          why: 'Je hebt iets nodig dat in het gat past en fijn genoeg is. Een gatmeter geeft een getal, een doorn alleen goed of fout, en dat is genoeg in een serie. Een liniaal is te grof, en een micrometer met bek past om een pen, niet in een gat.',
        },
        {
          q: 'Een serie stukken is niet goed. Aan het soort fout zie je vaak waar het vandaan komt. Welke oorzaak past het best bij elke fout?',
          kind: 'match',
          pairs: [
            ['Maten die langzaam weglopen', 'De machine warmt in de loop van de dag op'],
            ['Golfjes in het oppervlak (chatter)', 'Een lange beitel of dunne wand die trilt'],
            ['Bramen: scherpe randjes die blijven staan', 'Een botte snijkant, die metaal wegduwt'],
            ['Een rond stuk dat ovaal is', 'Te hard of scheef vastgeklemd'],
          ],
          why: 'Langzaam weglopen past bij iets wat langzaam verandert, zoals warmte. Trilling laat een golfpatroon na. Een botte kant duwt metaal over de rand in plaats van het af te snijden. En een klem die te hard drukt, buigt het stuk; los veert het terug.',
        },
      ],
      situation: {
        scene: 'Je bent bij een toeleverancier. De 3D-meetmachine (CMM) van de klant zegt dat een boring 0,012 mm te groot is. De eigen controle van de leverancier bij de machine zegt dat hij goed is. Er gaan boze mails heen en weer.',
        ask: 'Wat vraag je om het op te lossen?',
        model: 'Bij welke temperatuur is elke meting gedaan: warm bij de machine, of in een ruimte van 20 °C? Met welk meetmiddel, en wanneer is dat voor het laatst gekalibreerd? En hebben beide partijen op dezelfde diepte en vanaf dezelfde referentievlakken gemeten? Als we drie delen aan beide kanten onder dezelfde omstandigheden meten, kunnen de mails stoppen.',
        rubric: [
          'Vraagt naar de temperatuur bij het meten',
          'Vraagt naar de meetmiddelen en de kalibratie',
          'Stelt een gezamenlijke vergelijking onder gelijke omstandigheden voor',
        ],
      },
      sayIt: 'Leg een nieuwe kwaliteitscontroleur in 60 seconden uit waarom een onderdeel goed kan meten bij de machine en fout bij de klant.',
      terms: [
        { term: 'Ra', def: 'Gemiddelde oppervlakteruwheid in µm; lager is gladder.' },
        { term: 'Micrometer', def: 'Meetklem met een fijne schroef die 0,001 mm afleest.' },
        { term: 'Gaat/gaat-niet', def: 'Vast kaliber waarvan de ene kant moet passen en de andere niet: goed of fout zonder een getal af te lezen.' },
        { term: 'CMM', def: '3D-meetmachine: meet punten in 3D ten opzichte van de referentievlakken.' },
        { term: 'Chatter', def: 'Trilling tijdens het verspanen die een golvend patroon en een gierend geluid geeft.' },
        { term: 'Bramen', def: 'Scherpe randjes metaal aan de kanten waar het gereedschap eruit loopt.' },
      ],
    },
    {
      id: 'eng.machining.metrology',
      gist: 'Resolutie zegt niet hoe goed een meting is; gauge R&R test het hele meetsysteem, en volgens AIAG is boven 30 % van de tolerantie onaanvaardbaar.',
      figure: 'eng.machining.cmm',
      title: 'Meten waar je op kunt bouwen: meetonzekerheid en gauge R&R',
      pre: [
        {
          lintOk: 'The 0.01 mm caliper and dial gauge are the central trap of the question: a step too coarse by the ten-percent rule.', q: 'Een maat mag in totaal 0,04 mm verschillen (±0,02). Vuistregel: de kleinste stap op je meetmiddel is hooguit een tiende daarvan. Welk meetmiddel is fijn genoeg?',
          options: ['Een schuifmaat met stappen van 0,01 mm', 'Een micrometer met stappen van 0,001 mm', 'Een stalen liniaal met stappen van 0,5 mm', 'Een meetklok met stappen van 0,01 mm'],
          answer: 'Een micrometer met stappen van 0,001 mm',
          why: 'Een tiende van 0,04 is 0,004 mm. Stappen van 0,01 zijn dus te grof: vlak bij de grens weet je niet of het stuk goed is. Fijn aflezen is niet genoeg, want ook de spreiding tussen metingen moet klein zijn.',
        },
      ],
      parts: [
        {
          id: 'res',
          title: 'Resolutie en onzekerheid',
          model: { id: 'eng.machining.metrology.res', after: 0 },
          teach: [
            'Elke meting heeft een meetonzekerheid: een bereik rond de aflezing waarin de echte waarde ligt. Die komt van het meetmiddel, de persoon, het werkstuk, de temperatuur en de methode.\n\nDe les over meten gaf de ladder van meetmiddelen en de regel dat een meetmiddel tien keer fijner afleest dan de tolerantie. Die regel gaat over de resolutie: de kleinste stap die het meetmiddel toont. De 10 %-regel: resolutie hooguit een tiende van de tolerantieband. Maar een meter kan 0,001 mm tonen en toch 0,005 spreiden.',
          ],
          why: [
            'Resolutie zegt alleen hoe fijn het display afleest, niet hoe dicht de aflezing bij de echte waarde komt. Een instrument kan dus fijn tonen en toch bij elke meting een ander getal geven.',
          ],
          simpler: [
            'Denk aan een camera met heel veel pixels in een trillende hand. Het beeld bevat fijn detail, maar elke foto komt net anders uit. Het detail is fijn, het resultaat niet betrouwbaar.',
          ],
          ask: ['r3'],
        },
        {
          id: 'grr',
          title: 'Gauge R&R',
          teach: [
            'Daarom test je het hele meetsysteem met een gauge R&R-studie. Een gangbare opzet: 10 werkstukken, 3 operators, elk stuk 2 of 3 keer gemeten, blind en in willekeurige volgorde.\n\nHerhaalbaarheid is de spreiding als één persoon hetzelfde stuk steeds opnieuw meet: vooral het meetmiddel. Reproduceerbaarheid is het verschil tussen mensen: methode en hantering. Samen geven ze de GRR, meestal uitgedrukt als 6 standaardafwijkingen (standard deviations: de gewone spreiding van metingen rond hun gemiddelde) ten opzichte van de tolerantieband.',
          ],
          why: [
            'Een meetsysteem bestaat uit meetmiddel, persoon, methode en omgeving, dus je test ze samen. Herhaalbaarheid laat de eigen spreiding van het instrument zien, reproduceerbaarheid hoe mensen en methode het resultaat verschuiven.',
          ],
          simpler: [
            'Denk aan een jury bij het kunstschaatsen. Geeft een jurylid steeds een ander cijfer voor dezelfde sprong, dan is dat jurylid zelf onzeker. Geven de juryleden onderling andere cijfers, dan verschilt hun manier van kijken.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'judge',
          title: 'De beoordeling',
          teach: [
            'De gangbare beoordeling, uit het AIAG MSA-handboek van de auto-industrie: onder 10 % van de tolerantie is goed, 10 tot 30 % is voorwaardelijk acceptabel afhankelijk van hoe kritisch de maat is, boven 30 % is niet acceptabel. Een tweede check is het aantal onderscheidbare categorieën (ndc), hoeveel groepen het systeem over de stukken heen uit elkaar kan houden: minstens 5.\n\nEen slechte uitslag wijst waar je moet zoeken: slechte herhaalbaarheid naar het meetmiddel of hoe het stuk vastgehouden wordt, slechte reproduceerbaarheid naar de methode of de training.',
          ],
          why: [
            'De grenzen zijn afspraken uit de praktijk. Hoe meer van de tolerantie het meetsysteem zelf opeet, hoe minder ruimte er voor het proces overblijft, dus een kritische maat vraagt een strengere norm.',
          ],
          simpler: [
            'Denk aan een rapportcijfer. Onder een bepaalde grens is het onvoldoende, ertussen is het net aan, en een vak dat zwaarder telt, vraagt een hoger cijfer. De grens hangt dus af van wat er op het spel staat.',
          ],
          ask: ['r1'],
        },
        {
          id: 'why',
          title: 'Waarom dit telt',
          teach: [
            'Waarom de procesengineer dit belangrijk vindt: een meetsysteem dat 30 % van de tolerantie opeet, laat 70 % over voor het proces. Goede stukken worden afgekeurd, slechte komen erdoor, en procescapabiliteit (de kwaliteitsmodule legt Cpk uit) verliest zijn betekenis.\n\nVoordat iemand over een proces discussieert: check het meten. Vraag: wanneer was de laatste gauge R&R op deze maat, wat kwam eruit, en zat het in de herhaalbaarheid of de reproduceerbaarheid?',
          ],
          why: [
            'Elke meting is de echte maat plus een meetfout. Is die fout groot, dan lezen goede stukken buiten de tolerantie en slechte erbinnen, dus ook elke capabiliteit die je uit de metingen rekent klopt niet.',
          ],
          simpler: [
            'Denk aan een rookmelder die vaak piept zonder brand en soms zwijgt bij vuur. Je gelooft hem niet meer, dus elk signaal wordt onbetrouwbaar. Een slecht meetsysteem doet dat met elke meting.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'shaft',
          title: 'Een as met GRR',
          example: {
            kind: 'faded',
            text: 'Een as van Ø20 ±0,02 mm: een tolerantieband van 0,04 mm. Een gauge R&R-studie met een digitale micrometer, 10 stuks × 3 operators × 3 herhalingen, laat zien dat het meetsysteem alleen al ongeveer 0,009 mm spreidt. Dat is 22,5 % van de band.',
            ask: 'Is deze micrometer acceptabel voor deze maat, en wat zou je eraan doen?',
            reveal: 'Bij 22,5 % is hij voorwaardelijk acceptabel. Bruikbaar voor een niet-kritische diameter, niet voor een passing of een veiligheidsmaat.\n\nOpties: een statief dat micrometer en werkstuk vasthoudt, een luchtmeter (air gauge, meet met luchtdruk) voor deze diameter, of één afgesproken methode voor alle drie de operators als de reproduceerbaarheid het grootste deel is. Bij een tolerantie van ±0,05 (band 0,1) zou hetzelfde systeem 9 % geven: goed.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Tweeëntwintig procent GRR op een as van plus-min twee honderdste. Voordat we aan het proces komen, maken we het meten in orde.”',
      recall: [
        {
          q: 'Bij een gauge R&R, een test van je meetsysteem, komt er een percentage uit. Welke twee dingen zet dat percentage tegenover elkaar?',
          options: ['De spreiding van het meetsysteem met het procesgemiddelde', 'De spreiding van het meetsysteem met de tolerantieband', 'De resolutie met de tolerantieband', 'Het aantal operators met het aantal werkstukken'],
          answer: 'De spreiding van het meetsysteem met de tolerantieband',
          why: 'Zes standaardafwijkingen van het meetsysteem gaan tegen de tolerantieband. Zo zie je welk deel van de tolerantie het meten zelf opeet.',
        },
        {
          q: 'Je meet dezelfde stukken een paar keer. De metingen verschillen zoveel dat dat verschil 35% van de tolerantie opeet. De gangbare grens is 30%. Wat concludeer je?',
          options: ['Het meten is goed genoeg, want het is minder dan de helft', 'Het meten is goed genoeg, als de maat minder belangrijk is', 'Het meten is niet goed genoeg en moet eerst beter', 'Het proces spreidt te veel en moet stoppen'],
          answer: 'Het meten is niet goed genoeg en moet eerst beter',
          why: 'Bij zoveel meetspreiding keur je goede stukken af en laat je slechte door. Over het proces weet je dan nog niets, want je ziet vooral je eigen meetfout. Zo’n test heet een gauge R&R.',
        },
        {
          q: 'Drie operators meten dezelfde stukken met dezelfde meter. Meet iemand opnieuw, dan krijgt hij hetzelfde getal. Maar de drie komen gemiddeld elk op iets anders uit. Waar zit het probleem?',
          options: ['In de meter, die telkens iets anders aangeeft', 'In het verschil tussen de mensen en hoe ze meten', 'In de kleinste stap, die op de meter te grof is', 'In de stukken, die tijdens het meten warmer worden'],
          answer: 'In het verschil tussen de mensen en hoe ze meten',
          why: 'De meter is niet het probleem, want iedereen herhaalt zijn eigen getal. Ze meten elk op hun eigen manier, bijvoorbeeld met een andere druk of plek. Spreek één manier af. Verschil tussen mensen heet reproduceerbaarheid.',
        },
        {
          q: 'Een micrometer toont maten tot op 0,001 mm. Je meet hetzelfde stuk drie keer, en de uitkomsten verschillen 0,01 mm. Wat is er aan de hand?',
          options: ['Het display is te fijn afgesteld voor deze maat', 'Hij leest fijn af, maar meet minder nauwkeurig', 'De tolerantie is te ruim voor dit meetmiddel', 'Het stuk zelf verandert tussendoor van maat'],
          answer: 'Hij leest fijn af, maar meet minder nauwkeurig',
          why: 'Veel cijfers op het display zeggen niets over hoe goed je meet. Je drukt de ene keer harder dan de andere, of houdt hem net schuin. Met een gauge R&R, een test van het hele meetsysteem, zie je hoe groot die verschillen zijn.',
        },
        {
          q: 'De maten van een onderdeel lopen uiteen, en een afdeling wil het proces verbeteren. Ze meet al jaren met hetzelfde apparaat, en daar klaagde nooit iemand over. Wat is de verstandigste eerste stap?',
          options: ['Het proces bijstellen op het gemiddelde van de metingen', 'Een duurdere meetmachine kopen voor deze maat', 'Nagaan hoeveel van het verschil uit het meten komt', 'Meer stukken per uur meten, zodat je sneller iets ziet'],
          answer: 'Nagaan hoeveel van het verschil uit het meten komt',
          why: 'Misschien verschillen niet de stukken, maar de metingen. Dan stel je een goed proces bij en maak je het slechter. Laat een paar mensen dezelfde stukken een paar keer meten: dat is een gauge R&R, en die is snel gedaan.',
        },
        {
          q: 'Een leverancier meet een maat waar de veiligheid van afhangt. Het meten zelf spreidt 22% van de tolerantie. Onder 10% geldt als goed, boven 30% als onbruikbaar. Wat adviseer je?',
          options: ['Voor deze maat is het te weinig: verbeter eerst het meten', 'Voor deze maat is het goed, want het blijft onder de 30%', 'Voor deze maat is het goed, want de meter leest fijn af', 'Voor deze maat is het te weinig: verruim de tolerantie'],
          answer: 'Voor deze maat is het te weinig: verbeter eerst het meten',
          why: 'Tussen 10 en 30% hangt het af van wat er op het spel staat. Bij een veiligheidsmaat kan één doorgelaten slecht stuk iemand schaden, dus daar neem je geen genoegen mee. De tolerantie verruimen maakt het onderdeel zelf onveiliger.',
        },
      ],
      practice: [
        {
          q: 'Je wilt weten of je een meting kunt vertrouwen. Wat betekent elk begrip dat daarbij hoort?',
          kind: 'match',
          pairs: [
            ['Herhaalbaarheid', 'Spreiding als een persoon hetzelfde stuk opnieuw meet'],
            ['Reproduceerbaarheid', 'Verschil tussen mensen en methoden'],
            ['Resolutie', 'De kleinste stap die het meetmiddel toont'],
            ['Gauge R&R', 'Test van het hele meetsysteem tegen de tolerantie'],
          ],
          why: 'Verschilt één persoon met zichzelf, dan ligt het vaak aan de meter. Verschillen mensen onderling, dan ligt het aan de manier van meten. Een fijn display lost geen van beide op. Een gauge R&R laat zien welk deel het grootst is.',
        },
        {
          q: 'Je meet stukken met een meter die telkens iets anders aangeeft. Waar kan dat in de praktijk toe leiden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een proces dat vanzelf beter wordt', 'Goede stukken worden afgekeurd', 'Slechte stukken komen erdoor', 'Een tolerantie die automatisch ruimer wordt', 'Het cijfer voor je proces (de Cpk) zegt weinig meer'],
          answers: ['Goede stukken worden afgekeurd', 'Slechte stukken komen erdoor', 'Het cijfer voor je proces (de Cpk) zegt weinig meer'],
          why: 'Een stuk vlak bij de grens lijkt de ene keer goed en de andere keer fout, dus je maakt fouten naar beide kanten. Ook cijfers als de Cpk kloppen dan niet, want die rekenen met die metingen. Het proces en de tolerantie blijven gewoon zoals ze zijn.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier laat de kwaliteitsengineer je een boring zien met een Cpk van 0,9. De productiemanager wil een nieuwe kotterkop kopen van €15.000.',
        ask: 'Wat vraag je eerst?',
        model: 'Is er op de meter van die boring een gauge R&R gedaan, en wat was de %GRR? Als het meten een derde van de tolerantie opeet, zegt de Cpk net zoveel over de meter als over de kotterkop. Kunnen we een snelle studie doen, 10 stuks en 3 operators, voordat we €15.000 uitgeven?',
        rubric: [
          'Vraagt om een gauge R&R voordat het proces beoordeeld wordt',
          'Legt uit hoe meetspreiding de schijnbare capabiliteit verlaagt',
          'Stelt een snelle studie voor vóór de investering',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom je eerst het meten controleert voordat je het proces de schuld geeft.',
      terms: [
        { term: 'Meetonzekerheid', def: 'Het bereik rond een aflezing waarin de echte waarde ligt.' },
        { term: 'Resolutie', def: 'De kleinste stap die een meetmiddel toont; volgens de 10 %-regel hooguit een tiende van de tolerantieband.' },
        { term: 'Gauge R&R', def: 'Een studie naar hoeveel spreiding het meetsysteem zelf toevoegt: herhaalbaarheid plus reproduceerbaarheid.' },
        { term: 'Herhaalbaarheid', def: 'De spreiding als één persoon hetzelfde stuk steeds opnieuw meet met één meetmiddel.' },
        { term: 'Reproduceerbaarheid', def: 'Het verschil tussen operators die dezelfde stukken meten.' },
      ],
    },
    {
      id: 'eng.machining.capable',
      gist: 'Een capabel verspaningsproces houdt de Cpk de hele dag hoog ondanks slijtage en thermische groei; onder meer een opwarmprogramma helpt daarbij.',
      figure: 'eng.machining.cmm',
      title: 'Een capabel verspaningsproces',
      pre: [
        {
          lintOk: 'Blaming the Monday operator is the common first reaction to bad first parts on Monday.', q: 'Op een freesmachine zitten de eerste stukken op maandagochtend 0,02 mm naast de maat. Na een uur kloppen ze, zonder dat iemand iets wijzigt. Operator, programma en materiaal zijn hetzelfde als vrijdag. Wat is de waarschijnlijkste oorzaak?',
          options: ['De snijkanten zijn vrijdag bot geworden', 'De machine is koud en zet uit bij het opwarmen', 'Het nulpunt is na het weekend verkeerd ingevoerd', 'De klem drukt het stuk tijdens het frezen krom'],
          answer: 'De machine is koud en zet uit bij het opwarmen',
          why: 'De fout verdwijnt vanzelf, dus zoek iets wat in dat uur vanzelf verandert: de temperatuur. Spil en frame zetten uit tot de machine warm is. Een bot mes, een verkeerd nulpunt of een kromme klemming geven ook maatfouten, maar die blijven tot iemand ingrijpt.',
        },
      ],
      parts: [
        {
          id: 'growth',
          title: 'Thermische groei',
          teach: [
            'Een capabel proces maakt elk stuk ruim binnen de tolerantie, de hele dag, elke dag, niet alleen het eerste stuk. Bij verspanen knabbelen vier effecten aan die marge: gereedschapsslijtage, thermische groei, vervorming door het opspannen en het meten zelf.\n\nThermische groei: spil, kogelomloopspindels (ball screws, de schroefspindels die de assen aandrijven) en frame warmen op en zetten uit. Staal groeit zo’n 0,0115 mm per meter per °C, dus een paar graden over een machine verschuift posities met honderdsten van een millimeter, vooral terwijl de machine opwarmt.',
          ],
          why: [
            'Een machine is een groot stuk staal dat bij gebruik warm wordt, en warm staal is langer. Elke as verschuift daardoor iets, vooral terwijl de machine opwarmt, en met die verschuiving schuift elk gat mee.',
          ],
          simpler: [
            'Denk aan spoorrails in een hete zomer. Ze worden langer en hebben ruimte nodig om uit te zetten. Een machine van staal verandert ook van afmeting als hij warm wordt, ook al zie je het niet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'counter',
          title: 'Tegenmaatregelen',
          teach: [
            'Tegenmaatregelen: een opwarmprogramma, dat spil en assen in stappen laat draaien vóór de productie (machinebouwers leveren er een mee; Haas bijvoorbeeld een van zo’n 20 minuten), een stabiele temperatuur in de hal, en de thermische compensatie van de besturing zelf.\n\nVervorming door het opspannen, het werkstuk dat onder de klem buigt en terugveert, kwam in de les over opspanning aan bod. Op dit niveau is de vraag of het stabiel is: elke keer dezelfde vervorming kun je in het programma corrigeren, een wisselende niet.',
          ],
          why: [
            'Het meeste uitzetten gebeurt in de opwarmfase en daarna wordt de temperatuur stabiel. Warmdraaien voor de productie laat de machine eerst op temperatuur komen, zodat de stukken daarna op een stabiele machine ontstaan.',
          ],
          simpler: [
            'Denk aan een orkest dat stemt voor het concert. Het wil niet met een koud instrument beginnen, dat verstemt nog tijdens het spelen. Eerst stemmen en inspelen, dan klinkt alles stabiel.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'cpk',
          title: 'De Cpk',
          teach: [
            'Capabiliteit op één maat: Cpk vergelijkt de afstand van het procesgemiddelde tot de dichtstbijzijnde tolerantiegrens met drie standaardafwijkingen van het proces (de kwaliteitsmodule legt het uit). Cpk 1,33 betekent dat die afstand vier standaardafwijkingen is. Veel klanten in de auto-industrie vragen 1,67 voor een nieuw proces en 1,33 in serie.\n\nBij verspanen schuift het gemiddelde door slijtage en warmte, dus de Cpk kan door de dag heen dalen terwijl de spreiding gelijk blijft.',
          ],
          why: [
            'Cpk zet de afstand tot de dichtstbijzijnde grens naast de spreiding van het proces. Schuift het gemiddelde naar een grens toe, dan wordt die afstand kleiner en daalt de Cpk, ook als de spreiding gelijk blijft.',
          ],
          simpler: [
            'Denk aan een bowler. Hoe dichter de gemiddelde bal bij de goot ligt en hoe breder de ballen verspreid liggen, hoe groter de kans dat er een in de goot gaat.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'loop',
          title: 'Meten in de machine',
          teach: [
            'Meten in de machine sluit de lus: een taster in de spil meet een kritische maat in de machine, en de besturing past de slijtagecorrectie aan voordat de volgende stukken uit de tolerantie lopen. Het kost cyclustijd, en het werkt alleen als de taster zelf gekalibreerd is en een gauge R&R heeft gehad.\n\nGeloofwaardige vragen: welke maten veroorzaken de afkeur? Zakt de Cpk tussen ochtend en middag? Draait het opwarmprogramma, en wie controleert dat?',
          ],
          why: [
            'Een taster meet de maat in de machine, en de besturing past de correctie aan voordat het gemiddelde te ver schuift. Zo wordt het gemiddelde teruggetrokken, maar de taster moet zelf betrouwbaar zijn.',
          ],
          simpler: [
            'Denk aan een kas met een sensor die de ramen opent als het te warm wordt en weer sluit als het afkoelt. De gemeten waarde stuurt de correctie, voordat de planten schade krijgen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'bore',
          title: 'Een boring door de dag',
          example: {
            kind: 'faded',
            text: 'Een boring van Ø25 ±0,015 mm met een kleine spreiding. ’s Ochtends ligt het gemiddelde op de nominale maat en is de Cpk 1,67. Tegen de middag hebben warmte en slijtage het gemiddelde naar een grens geschoven, met dezelfde spreiding, en is de Cpk gezakt naar 1,0. Met meten in de machine, dat het gemiddelde binnen 0,001 mm van nominaal houdt, blijft de Cpk de hele dag rond 1,56.',
            ask: 'De klant vraagt 1,33. Wat zegt de waarde ’s middags je, en wat los je op: de spreiding of het gemiddelde?',
            reveal: '’s Middags is 1,0 onder de 1,33 die een serieklant vraagt. De spreiding veranderde niet; alleen het centreren. De oplossing is dus geen betere machine, maar het gemiddelde op zijn plek houden: opwarmen, meten in de machine, slijtagecorrecties. Als de spreiding het probleem was, hielp meten in de machine niet.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De spreiding is prima, het gemiddelde wandelt. Tast de boring elk tiende stuk af en laat de besturing de slijtagecorrectie bijstellen.”',
      recall: [
        {
          q: 'Een klant eist een Cpk van minstens 1,33. Je krijgt dat getal door de afstand van het gemiddelde tot de dichtstbijzijnde grens te delen door drie keer de standaardafwijking (de maat voor spreiding). Wat vraagt de klant dus?',
          options: ['Dat hooguit 1,33% van de stukken wordt afgekeurd', 'Dat de spreiding 1,33 keer zo breed is als de tolerantie', 'Dat er vier standaardafwijkingen ruimte is tot de grens', 'Dat de tolerantie op de tekening 1,33 mm breed is'],
          answer: 'Dat er vier standaardafwijkingen ruimte is tot de grens',
          why: '1,33 keer drie is vier. Er moeten dus vier standaardafwijkingen passen tussen het gemiddelde en de grens. Zo blijft er ruimte over als het proces een beetje verschuift, bijvoorbeeld door warmte of slijtage.',
        },
        { q: 'De Cpk, een getal voor hoe veilig de maten binnen de tolerantie blijven, zakt van 1,6 ’s ochtends naar 1,0 ’s middags. De spreiding blijft gelijk. Wat is er veranderd?',
          options: ['Het meetsysteem', 'Het gemiddelde is verschoven, door warmte of slijtage', 'De tolerantie op de tekening', 'De stukken zijn onderling meer gaan verschillen'],
          answer: 'Het gemiddelde is verschoven, door warmte of slijtage',
          why: 'Zelfde spreiding, lagere Cpk: het gemiddelde is naar een grens geschoven. Als de stukken onderling meer verschilden, was de spreiding juist gegroeid.',
        },
        {
          q: 'Een freesmachine heeft een meetpen (taster). Na het snijden meet ze zelf het werkstuk. Wat doet ze daarna met die meting?',
          options: ['Ze slaat de controle van het eerste stuk voortaan over', 'Ze stelt zichzelf een klein beetje bij voor het volgende stuk', 'Ze bepaalt ermee hoe lang het gereedschap buiten de machine is', 'Ze geeft een alarm en wacht tot iemand de maat bijstelt'],
          answer: 'Ze stelt zichzelf een klein beetje bij voor het volgende stuk',
          why: 'Een maat loopt langzaam weg door slijtage of warmte. De machine ziet dat op tijd en schuift een klein beetje op, voordat er een stuk buiten de grens valt. Omdat meten en bijstellen steeds doorgaan, heet dit een gesloten lus.',
        },
        {
          q: 'Een freesmachine staat maandagochtend koud. Voor het eerste werkstuk laat de operator haar een opwarmprogramma draaien. Wat is daar het nut van?',
          hint: 'Denk aan wat opwarmen met de maten van een machine doet, en aan wat je van het eerste stuk verwacht.',
          options: ['De koelvloeistof is dan schoon voor het eerste stuk', 'De machine groeit dan nauwelijks nog tijdens het werk', 'Het programma van vandaag is dan op botsingen getest', 'De meetpen is dan opgeladen voor de eerste meting'],
          answer: 'De machine groeit dan nauwelijks nog tijdens het werk',
          why: 'Metaal zet uit als het warm wordt, ook dat van de machine zelf. Begin je koud, dan verschuiven de maten in het eerste uur. Laat je alles eerst rustig draaien, dan is het grootste deel van die groei voorbij voor het eerste stuk.',
        },
        {
          q: 'De hal houdt de temperatuur de hele dag stabiel. Waarom helpt dat voor de nauwkeurigheid van de stukken?',
          options: ['Het houdt de bedieners alerter, dus er worden minder fouten gemaakt', 'Machine en stuk groeien en krimpen niet mee met de lucht', 'Het laat de snijkanten langzamer slijten', 'Het verkleint de kans op roest op het werkstuk'],
          answer: 'Machine en stuk groeien en krimpen niet mee met de lucht',
          why: 'Machine en stuk veranderen van maat bij elke graad hallentemperatuur. Een stabiele hal houdt beide op hun plek.',
        },
        {
          q: 'Op een machine is de spreiding ’s ochtends en ’s middags gelijk, maar de Cpk (hoe veilig de maten binnen de tolerantie blijven) is ’s middags lager. Wat helpt het meest?',
          options: ['Een nauwkeurigere machine kopen met een kleinere spreiding', 'Het gemiddelde op zijn plek houden: opwarmen en meten', 'De tolerantie van de maat verkleinen', 'De spreiding van het proces verder verkleinen'],
          answer: 'Het gemiddelde op zijn plek houden: opwarmen en meten',
          why: 'De maten liggen ’s middags even dicht bij elkaar, maar allemaal een stukje dichter bij een grens. Dat komt doordat de machine warm wordt en het gereedschap slijt. Opwarmen, en tussendoor meten en bijstellen, zet het midden terug. Een machine met minder spreiding verloopt net zo goed, en een krappere tolerantie maakt de ruimte alleen kleiner.',
        },
      ],
      practice: [
        {
          q: 'Maten kunnen in de loop van de dag verlopen. Wat vangt elke maatregel op?',
          kind: 'match',
          pairs: [
            ['Opwarmprogramma', 'Verschuiving in het begin, terwijl de machine warm wordt'],
            ['Stabiele temperatuur in de hal', 'Groei doordat de hal warmer of kouder wordt'],
            ['Thermische compensatie', 'Groei die de besturing zelf uitrekent en bijstelt'],
            ['Meten in de machine', 'Maten die langzaam weglopen door slijtage en warmte'],
          ],
          why: 'Een machine groeit als zij warm wordt. In het begin is dat haar eigen warmte, dus laat je haar vooraf warmlopen. Later is het de hal. Wat dan nog overblijft, rekent de besturing uit of vind je door te meten.',
        },
        {
          q: 'Een machine meet elk stuk zelf met een taster en stuurt zichzelf daarna bij. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De taster meet de maat van het stuk', 'De besturing vergelijkt die meting met de tekening', 'De besturing past met dat verschil haar instelling aan', 'Het volgende stuk wordt met de nieuwe instelling gesneden'],
          why: 'Zonder meting is er niets om te vergelijken, en zonder vergelijking weet de besturing niet hoeveel ze moet bijstellen. Dat moet klaar zijn voor het volgende stuk, want anders krijgt dat dezelfde afwijking.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier van remonderdelen eist de kwaliteitsengineer van de klant een Cpk van 1,33 op een kritische boring; nu is het 1,1. De fabrieksdirecteur heeft het over een nieuw bewerkingscentrum.',
        ask: 'Wat vraag je vóór de investering?',
        model: 'Zit het probleem in de spreiding of in het centreren? Als het gemiddelde door de dag heen schuift, kunnen een opwarmprogramma en meten in de machine op die boring ons boven 1,33 brengen voor een fractie van een nieuwe machine. Heeft de meter op die boring een gauge R&R gehad? En hoe ziet de Cpk eruit per tijdstip van de dag?',
        rubric: [
          'Scheidt spreiding van verschuiving van het gemiddelde',
          'Stelt opwarmen en meten in de machine voor vóór een nieuwe machine',
          'Controleert eerst het meetsysteem',
        ],
      },
      sayIt: 'Leg een fabrieksdirecteur in 60 seconden uit wat een verspaningsproces capabel maakt, en waarom een nieuwe machine niet altijd het antwoord is.',
      terms: [
        { term: 'Thermische groei', def: 'Een machine of werkstuk dat uitzet bij het opwarmen, waardoor posities en maten verschuiven.' },
        { term: 'Opwarmprogramma', def: 'Een programma dat spil en assen in stappen laat draaien tot de machine op een stabiele temperatuur is.' },
        { term: 'Cpk', def: 'Afstand van het procesgemiddelde tot de dichtstbijzijnde tolerantiegrens, gedeeld door drie standaardafwijkingen.' },
        { term: 'Meten in de machine', def: 'Een maat meten met een taster in de machine, zodat de besturing de slijtagecorrectie kan aanpassen.' },
      ],
    },
  ],
};

// eng.switchgear (NL): Schakelinstallaties en beveiliging, 4 onderwerpen × 4 niveaus: schakelapparaten; MS-installaties en stations; beveiliging en kortsluiting; veilig schakelen.
export default {
  lessons: [
    {
      id: 'eng.switchgear.devices',
      gist: 'Een vermogensschakelaar kan een kortsluiting onderbreken, een lastscheider niet, en een scheider bedien je alleen stroomloos.',
      film: 'eng.switchgear.devices',
      title: 'Vermogensschakelaars, lastscheiders, scheiders en zekeringen',
      pre: [
        {
          q: 'Een graafmachine raakt een stroomkabel. Er loopt ineens duizenden ampères: kortsluiting. Eén apparaat kan die stroom veilig stoppen en na de reparatie gewoon weer inschakelen, zonder nieuw onderdeel. Welk apparaat is dat?',
          options: ['Een scheider: die maakt een open stuk tussen twee kabels', 'Een lastscheider: die schakelt een kabel met gewoon verbruik', 'Een vermogensschakelaar: die is gebouwd voor zware stromen', 'Een zekering: die smelt door als de stroom te groot wordt'],
          answer: 'Een vermogensschakelaar: die is gebouwd voor zware stromen',
          why: 'Een zekering stopt de kortsluiting ook, maar is daarna gesmolten: je moet een nieuwe plaatsen. Een scheider en een lastscheider kunnen zo’n grote stroom niet stoppen. De vermogensschakelaar kan het telkens opnieuw.',
        },
      ],
      parts: [
        {
          id: 'breaker',
          title: 'De vermogensschakelaar',
          teach: [
            'Een schakelinstallatie (switchgear) is de apparatuur die delen van het net schakelt, beveiligt en scheidt. Vraag bij elk apparaat twee dingen: wat kan hij inschakelen, en wat kan hij onderbreken?\n\nEen vermogensschakelaar kan normale belasting schakelen en ook een kortsluitstroom onderbreken; MS-vermogensschakelaars zijn meestal gebouwd voor 16 tot 25 kA. Een beveiligingsrelais bewaakt de stroom en geeft hem de opdracht om te openen als het een fout ziet. Moderne MS-schakelaars doven de boog (arc), de vonk tussen de contacten die uit elkaar gaan, in een vacuümbuis.',
          ],
          why: [
            'Bij een kortsluiting loopt er enorm veel stroom, en bij het openen trekken de contacten een boog. Daarom heeft de schakelaar een blusbuis en een krachtige aandrijving. Het relais is alleen het brein: het meet en geeft opdracht.',
          ],
          simpler: [
            'Denk aan een goederentrein. De machinist ziet een obstakel en geeft opdracht te remmen, maar de remmen moeten sterk genoeg zijn voor zo’n zware trein. Het relais is de machinist die kijkt en beslist. De vermogensschakelaar is de rem die het zware werk doet.',
          ],
          film: true,
          ask: ['r5'],
        },
        {
          id: 'faultlevel',
          title: 'Het kortsluitvermogen',
          teach: [
            'Het kortsluitvermogen (fault level) is het vermogen of de stroom die op een punt in het net beschikbaar is bij een kortsluiting: hoe hard een fout daar aankomt. In een 10 kV-net vlak bij een onderstation is dat meestal een paar honderd MVA, ruwweg 15 tot 20 kA. Elke vermogensschakelaar moet zwaarder zijn dan het kortsluitvermogen op zijn plek.\n\nVermogensschakelaars zitten in onderstations aan het begin van elke uitgaande middenspanningskabel (MS) die een ring van stations voedt, en in schakelstations en grote klantstations.',
          ],
          why: [
            'Een fout wordt gevoed door alle bronnen die op dat punt samenkomen: transformatoren, generatoren, motoren. Hoe meer bronnen, en hoe korter de kabel ertussen, hoe harder de klap. Daarom verschilt het kortsluitvermogen per plek.',
          ],
          simpler: [
            'Denk aan een menigte bij een nooduitgang. Hoe meer mensen er van alle kanten naartoe stromen, en hoe breder de gangen zijn, hoe harder de druk bij de deur. Bij een fout duwt elke bron en elke korte kabel zo mee, en de schakelaar moet daar tegen kunnen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'loadbreak',
          title: 'Lastscheider en zekering',
          teach: [
            'Een lastscheider kan normale belastingstroom in- en uitschakelen en inschakelen op een fout, maar kan geen kortsluiting onderbreken. Het is het standaardapparaat voor de ringkabels in netstations (secondary substations), de kleine stations die de straten voeden: daarmee schakelen monteurs delen van de ring in en uit.\n\nEen zekering onderbreekt een fout door door te smelten, één keer; daarna moet hij vervangen worden. De transformator in een netstation wordt vaak beveiligd met MS-zekeringen in combinatie met een lastscheider.',
          ],
          why: [
            'Een lastscheider kan de boog van een normale stroom doven, maar die van een kortsluiting is veel groter. Een zekering stopt een fout door zijn smeltdraad te laten doorbranden, en dat draadje is daarna weg.',
          ],
          simpler: [
            'Denk aan een breekpen op een scheepsschroef. Raakt de schroef vast, dan breekt de pen en blijft de motor heel, maar daarna moet er een nieuwe pen in. De zekering is zo’n pen. De lastscheider is gewoon de schakelaar voor dagelijks gebruik, niet gemaakt voor zo’n klap.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'disconnector',
          title: 'Scheider en aardingsschakelaar',
          teach: [
            'Een scheider mag alleen stroomloos bediend worden. Zijn taak is een veilige, betrouwbare scheiding maken, zodat er achter gewerkt kan worden.\n\nEen aardingsschakelaar verbindt een spanningsloos deel met aarde, zodat bij onverwachte spanning de stroom naar aarde gaat en niet door een mens. In moderne installaties zitten die functies vaak in één schakelaar, met vergrendelingen (interlocks): aarden kan pas als die schakelaar open is.\n\nOf de kabel spanningsloos is, weet de vergrendeling niet: er kan nog spanning van het andere kabeleind komen. Meet dus altijd eerst.',
          ],
          why: [
            'Een scheider heeft geen blussysteem: openen onder stroom trekt een boog die niet dooft. Een aardingsschakelaar geeft verdwaalde spanning een veilige weg naar aarde. Een vergrendeling ziet alleen de stand van de eigen schakelaar, niet de spanning op de kabel.',
          ],
          simpler: [
            'Denk aan een ophaalbrug. Je zet hem pas open als er geen verkeer meer overheen rijdt, en dan staat hij duidelijk open. Een scheider werkt zo: hij maakt een veilige scheiding als er geen stroom loopt. Het slot let alleen op de slagboom aan jouw kant. Komt er iemand van de overkant? Dat kijk je zelf na.',
          ],
          ask: ['r1'],
        },
        {
          id: 'capability',
          title: 'Weten wat elk apparaat kan',
          teach: [
            'Een scheider onder belasting bedienen, of een schakelaar inschakelen op een fout die hij niet aankan, kan een vlamboog (arc flash) geven: een klap van hitte, licht en druk die de bediener kan verbranden (zie Veilig werken op de vloer en in het station). Weten wat elk apparaat kan is basisveiligheid, geen weetje.\n\nExperts discussiëren over vergrendelingen tegenover training: vergrendelingen houden de meeste fouten tegen, maar oudere installaties missen er een deel van. Een scherpe vraag: “Wat kan deze schakelaar onderbreken, en wat houdt iemand tegen die hem verkeerd gebruikt?”',
          ],
          why: [
            'In een vlamboog komt de elektrische energie in een fractie van een seconde vrij als hitte, licht en een drukgolf. Hoe meer stroom een apparaat niet aankan, hoe groter die klap.',
          ],
          simpler: [
            'Denk aan een hijskraan met een plaatje voor de maximale last. Hang je er meer aan dan het plaatje zegt, dan breekt de kabel en valt de last. Schakelaars werken zo: weten wat een apparaat aankan is veiligheid, geen weetje, want een verkeerde keuze geeft een klap.',
          ],
          example: {
            kind: 'worked',
            text: 'Een 10 kV-veld in een onderstation is beveiligd met een vermogensschakelaar van 20 kA. De ring loopt langs netstation 12, met twee lastscheiders voor de ringkabels en een lastscheider met zekeringen voor de transformator van 400 kVA. Een graafmachine raakt de ringkabel: het relais in het onderstation ziet 8 kA en opent de vermogensschakelaar in zo’n 0,3 s.\n\nDe lastscheiders in netstation 12 hadden dat niet gekund. Als het veld spanningsloos is, opent een monteur de lastscheiders rond het beschadigde stuk om het vrij te schakelen, en daarna gaat de vermogensschakelaar weer in.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die kun je niet onder belasting trekken, dat is een scheider. Eerst de lastscheider open.”',
      recall: [
        {
          q: 'Een netbeheerder koopt een vermogensschakelaar: die moet bij kortsluiting de stroom stoppen. Vlak bij een groot onderstation kan een kortsluiting veel zwaarder zijn dan ver weg. Welk getal bepaalt hoe sterk de schakelaar minstens moet zijn?',
          options: ['De stroom op een gewone dag, plus wat extra', 'De spanning van de hoogspanningslijn naar het onderstation', 'De stroom die op die plek bij kortsluiting kan lopen', 'De tijd die de schakelaar nodig heeft om open te gaan'],
          answer: 'De stroom die op die plek bij kortsluiting kan lopen',
          why: 'De schakelaar moet de zwaarste kortsluiting stoppen die daar kan ontstaan. Dat heet het kortsluitvermogen van die plek. De stroom op een gewone dag is veel kleiner: kies je daarop, dan kan de schakelaar bij een kortsluiting kapotgaan.',
        },
        {
          q: 'In een schakelkast zit een scheider: een schakelaar die je niet mag openen zolang er stroom loopt. Waarvoor zit hij er dan?',
          hint: 'Deze schakelaar kan geen vlamboog doven. Wat moet er dus al gebeurd zijn voordat je hem opent?',
          options: ['Om een deel veilig los te houden waar iemand gaat werken', 'Om bij een kortsluiting de stroom snel te onderbreken', 'Om huizen af te schakelen als er te veel stroom loopt', 'Om door te smelten voordat een kabel te heet wordt'],
          answer: 'Om een deel veilig los te houden waar iemand gaat werken',
          why: 'Een andere schakelaar stopt eerst de stroom. Daarna gaat de scheider open en maakt hij een betrouwbare opening. Open je hem terwijl er stroom loopt, dan ontstaat een vlamboog, een vonk die blijft staan, en die kan hij niet doven. Dat is levensgevaarlijk. Meet daarna altijd of er echt geen spanning is.',
        },
        {
          q: 'In een netstation (transformatorhuisje) heeft een zekering een kortsluiting gestopt. De oorzaak is gevonden en opgelost. Wat moet er met de zekering gebeuren voordat de stroom weer aan kan?',
          hint: 'Bedenk wat er binnenin echt gebeurt als er te veel stroom loopt.',
          options: ['Niets: hij schakelt na een paar seconden zelf weer in', 'Een medewerker zet hem op afstand weer aan', 'Een monteur zet het knopje van de zekering weer omhoog', 'Een monteur haalt hem eruit en plaatst een nieuwe'],
          answer: 'Een monteur haalt hem eruit en plaatst een nieuwe',
          why: 'In de zekering zit een dun metalen strookje dat bij te veel stroom smelt. Dat stopt de kortsluiting, maar het strookje is dan weg. Er zit dus niets in dat weer aan kan.',
        },
        {
          q: 'Een monteur wil een stuk stroomkabel tussen twee netstations (transformatorhuisjes) uitzetten voor onderhoud. Er loopt gewoon stroom door naar de huizen, er is geen storing. Welke schakelaar zit daar meestal voor in het station?',
          options: ['Een vermogensschakelaar, die ook kortsluiting kan stoppen', 'Een lastscheider, die gewone stroom kan schakelen', 'Een zekering, die smelt bij te veel stroom', 'Een scheider, die pas open mag als de stroom uit is'],
          answer: 'Een lastscheider, die gewone stroom kan schakelen',
          why: 'De monteur schakelt terwijl er gewone stroom loopt. Dat kan een lastscheider en een scheider niet. Een vermogensschakelaar kan het ook, maar is hier niet nodig: kortsluiting stopt de schakelaar aan het begin van de kabel, in het grote onderstation.',
        },
        {
          q: 'In een station van de netbeheerder zitten vier apparaten die stroom kunnen onderbreken of een kabel losmaken. Welk apparaat kan wat?',
          kind: 'match',
          pairs: [
            ['Vermogensschakelaar', 'Schakelt gewone stroom en stopt ook een kortsluiting, telkens opnieuw'],
            ['Lastscheider', 'Schakelt gewone stroom, maar kan geen kortsluiting stoppen'],
            ['Zekering', 'Stopt een kortsluiting één keer, door zelf te smelten'],
            ['Scheider', 'Mag pas open als er geen stroom meer loopt'],
          ],
          why: 'Vraag bij elk apparaat: welke stroom kan het stoppen, en hoe vaak? Een lastscheider openen bij kortsluiting of een scheider openen onder stroom is gevaarlijk: de vlamboog (een vonk die blijft staan) tussen de contacten gaat dan niet uit.',
        },
        {
          q: 'Een graafmachine raakt een stroomkabel. Binnen een seconde gaat in het onderstation, kilometers verderop, de vermogensschakelaar van die kabel open. Er is niemand aanwezig. Wat gaf de schakelaar opdracht?',
          hint: 'Bedenk hoe de schakelaar te weten komt dat er ver van zijn contacten een kabelfout is.',
          options: ['Een monteur die de storing op zijn telefoon zag', 'Een relais: een kastje dat de stroom meet', 'De grote stroom zelf, die de schakelaar openduwt', 'Een zekering in de kabel, die eerst doorsmelt'],
          answer: 'Een relais: een kastje dat de stroom meet',
          why: 'Het relais meet voortdurend hoeveel stroom er loopt. Ziet het een kortsluiting, dan stuurt het een signaal en gaat de schakelaar open. Een mens is daarvoor te traag.',
        },
      ],
      practice: [
        {
          q: 'Een graafmachine raakt een kabel die langs meerdere netstations (transformatorhuisjes) loopt. In welke volgorde gaat het verder, tot de meeste huizen weer stroom hebben?',
          kind: 'order',
          items: [
            'De graafmachine raakt de kabel en er ontstaat kortsluiting',
            'Het relais, een meetkastje in het onderstation, ziet de grote stroom',
            'De vermogensschakelaar aan het begin van de kabel gaat open',
            'Een monteur zet de schakelaars aan beide kanten van de schade open en op slot',
            'De vermogensschakelaar gaat weer dicht, en de rest heeft weer stroom',
          ],
          why: 'Eerst moet de kortsluiting weg, dan maakt de monteur het kapotte stuk los. Zet je de stroom eerder aan, dan voed je de kortsluiting opnieuw. Aan het losse stuk werkt nog niemand: eerst moet gemeten zijn dat er geen spanning op staat, en daarna moet het geaard zijn.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om storingen sneller op te lossen. Iemand stelt voor dat monteurs “het netstation gewoon al schakelen terwijl de fout er nog op staat, dat scheelt tijd”.',
        ask: 'Wat vraag je?',
        model: 'Wat kunnen de schakelaars in die netstations onderbreken? Lastscheiders kunnen geen kortsluitstroom onderbreken, dus als je ze bedient terwijl de fout nog gevoed wordt, krijg je een gevaarlijke vlamboog. De vermogensschakelaar in het onderstation moet de fout eerst afschakelen. Misschien kunnen we de tijd ergens anders winnen, bijvoorbeeld door het defecte stuk sneller te vinden.',
        rubric: [
          'Vraagt wat de apparaten kunnen inschakelen en onderbreken',
          'Benoemt het veiligheidsrisico van een fout schakelen met een lastscheider',
          'Zoekt de tijdwinst in een veilig deel van het proces',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden het verschil uit tussen een vermogensschakelaar, een lastscheider, een scheider en een zekering.',
      terms: [
        { term: 'Vermogensschakelaar', def: 'Schakelt belasting en onderbreekt kortsluitstromen, telkens opnieuw, op commando van een relais.' },
        { term: 'Kortsluitvermogen', def: 'Het vermogen of de stroom die op een punt in het net beschikbaar is bij een kortsluiting.' },
        { term: 'Lastscheider', def: 'Schakelt normale belasting en kan inschakelen op een fout, maar kan geen kortsluiting onderbreken.' },
        { term: 'Zekering', def: 'Onderbreekt een fout door te smelten, één keer; daarna moet hij vervangen worden.' },
        { term: 'Scheider', def: 'Wordt stroomloos bediend om een veilige scheiding te maken voor werk.' },
        { term: 'Aardingsschakelaar', def: 'Verbindt een deel met aarde nadat is gemeten dat het spanningsloos is, zodat terugkerende spanning naar aarde gaat en niet door een mens.' },
      ],
    },
    {
      id: 'eng.switchgear.ratings',
      gist: 'Elke toegekende waarde op de typeplaat moet minstens de belasting op die plek zijn, en het kortsluitvermogen kan groeien na de bouw.',
      title: 'De typeplaat lezen: wat een installatie aankan',
      pre: [
        {
          q: 'Een stroomnet heet een “10 kV-net” (10.000 volt), maar de spanning kan af en toe wat hoger zijn. Je koopt er een schakelinstallatie (schakelkast) voor. Op de typeplaat van elke kast staat de hoogste spanning die hij aankan. Welke kast kies je?',
          hint: 'De spanning is nooit helemaal gelijk. Hoeveel ruimte wil je boven de naam van het net?',
          options: ['Een kast voor 10 kV: zo hoog is de spanning van het net', 'Een kast voor 8 kV: dan slijt hij minder', 'Een kast voor 20 kV: dan zit je op het dubbele', 'Een kast voor 12 kV: dat is de eerstvolgende standaardmaat'],
          answer: 'Een kast voor 12 kV: dat is de eerstvolgende standaardmaat',
          why: 'Met 10 kV zit er geen ruimte in als de spanning even stijgt, en 8 kV is te laag. 20 kV is meer dan nodig. Daarom is 12 kV de standaardmaat voor een 10 kV-net, en 24 kV voor een 20 kV-net.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'Spanning en stroom op de plaat',
          teach: [
            'Elk veld van een schakelinstallatie heeft een typeplaat (nameplate): een metalen plaatje met de toegekende waarden (ratings), die de fabrikant garandeert en in beproevingen heeft aangetoond volgens de normenreeks IEC 62271.\n\nDe toegekende spanning (rated voltage) is de hoogste netspanning waarvoor de apparatuur gebouwd is. Dat is een standaardstap boven de nominale netspanning: 12 kV voor een 10 kV-net, 24 kV voor 20 kV. De toegekende stroom (rated current) is de stroom die hij continu kan voeren zonder te warm te worden, vaak 400, 630 of 1.250 A.',
          ],
          why: [
            'Stroom verwarmt de geleiders: boven een grens wordt de installatie te warm. Spanning belast de isolatie: boven een grens slaat er een vonk over. Die twee grenzen staan als toegekende waarden op de plaat.',
          ],
          simpler: [
            'Denk aan een bord voor een tunnel met de maximale hoogte en het maximale gewicht. Wie zich niet aan het bord houdt, blijft vastzitten of beschadigt de tunnel. Een typeplaat is zo’n bord: hij zegt hoeveel spanning en stroom het apparaat veilig aankan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'faultvalues',
          title: 'Kortstondige stroom en piekstroom',
          teach: [
            'Dan de foutwaarden. De kortstondig toelaatbare stroom (short-time withstand current), ofwel kortsluitvastheid, is met zijn duur de foutstroom die het gesloten veld zonder schade kan voeren: bijvoorbeeld 20 kA gedurende 1 s, de standaardduur.\n\nDe toelaatbare piekstroom (peak withstand current) dekt de eerste piek van een fout, die veel hoger kan zijn dan de blijvende foutstroom; de magnetische krachten proberen dan rails te verbuigen en contacten open te drukken. Bij 50 Hz legt de norm hem op 2,5 keer die waarde: 50 kA bij 20 kA.',
          ],
          why: [
            'In de eerste fractie van een fout is de stroom het hoogst en duwen sterke magnetische krachten op rails en contacten. Daarna blijft een lagere foutstroom verwarmen. De piekwaarde dekt de kracht, de kortstondige waarde de warmte.',
          ],
          whyMore: [
            'De kracht tussen twee geleiders groeit met het kwadraat van de stroom, dus een piek van 2,5 keer de blijvende stroom geeft ruim zes keer de kracht. De hitte hangt van stroom en tijd af, daarom hoort bij de kortstondige waarde een duur.',
          ],
          simpler: [
            'Denk aan een stalen balk. Een zware klap kan hem meteen verbuigen, en een lasbrander kan hem daarna langzaam te heet maken. Een fout doet allebei: ze begint met een scherpe piek die duwt, daarna blijft de stroom verwarmen. Daarom heeft de plaat een waarde voor allebei.',
          ],
          ask: ['r0'],
        },
        {
          id: 'making',
          title: 'Inschakel- en uitschakelvermogen',
          teach: [
            'Een vermogensschakelaar heeft er nog twee. Zijn uitschakelvermogen (breaking capacity) is de grootste kortsluitstroom die hij kan onderbreken, meestal gelijk aan de kortstondige waarde. Zijn inschakelvermogen (making capacity) is de piekstroom waarop hij kan inschakelen zonder dat zijn contacten vastlassen, weer 2,5 keer.\n\nEen lastscheider heeft een inschakelvermogen, omdat iemand hem op een fout kan inschakelen, maar geen uitschakelvermogen voor fouten. Dat is dezelfde vraag als bij elk apparaat, wat kan het inschakelen en wat onderbreken, nu in getallen op een plaatje.',
          ],
          why: [
            'Schakel je in op een fout, dan loopt er al stroom voordat de contacten sluiten: ze raken elkaar met een vonk en een grote piekstroom. Zonder voldoende inschakelvermogen lassen de contacten vast.',
          ],
          simpler: [
            'Denk aan een tuinpoort die je tijdens een harde storm moet dichtduwen. De wind duwt terug, dus scharnieren en slot moeten die kracht aankunnen. Een schakelaar die inschakelt op een fout moet ook de enorme kracht van de stroom verdragen, anders raakt hij beschadigd.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rule',
          title: 'Elke waarde boven de eis',
          teach: [
            'De regel is simpel: elke waarde moet minstens zo hoog zijn als wat er op die plek kan optreden: de toegekende stroom boven de belasting, de foutwaarden boven het kortsluitvermogen. De netbeheerder berekent het kortsluitvermogen op elke rail en bij elke klantaansluiting; grote klanten krijgen die waarde als ze hun eigen MS-installatie ontwerpen.\n\nOp de plaat staat vaak ook de interne-boogklasse (internal arc classification), bijvoorbeeld IAC AFL 20 kA 1 s: beproefd op een boog binnen in het veld, veilig voor bevoegde mensen aan de voor- en zijkant.',
          ],
          why: [
            'Een waarde op de plaat beschermt alleen als de installatie op die plek nooit meer te verduren krijgt dan bewezen is. Leg daarom elke waarde naast wat daar kan optreden: stroom naast belasting, foutwaarden naast kortsluitvermogen.',
          ],
          simpler: [
            'Denk aan een tent voor een kampeertocht. Hij helpt alleen als hij is gemaakt voor de zwaarste storm die je op die plek kunt krijgen, niet voor mooi weer. Zo werkt de regel: elke waarde op de plaat moet minstens zo hoog zijn als wat daar kan gebeuren.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Typeplaten in de praktijk',
          teach: [
            'In de praktijk lees je typeplaten op velddeuren, in bestekken voor aanbestedingen en in het assetregister, de database met alle apparatuur. Typische fout: de waarden zijn één keer gecontroleerd, bij de bouw, en daarna groeide het kortsluitvermogen, door een grotere transformator of een nieuwe generator in de buurt.\n\nExperts discussiëren hoeveel marge je koopt: een veld van 25 kA kost meer, maar overleeft decennia groei. Een scherpe vraag: “Voor welk kortsluitvermogen is dit veld gekozen, en wat is het vandaag?”',
          ],
          why: [
            'Het kortsluitvermogen komt van de bronnen in het net, niet van het veld. Groeit het net, dan groeit dat vermogen mee en blijft de plaat gelijk. Wat vandaag past, past later misschien niet meer.',
          ],
          simpler: [
            'Denk aan een winterjas die precies past. Wie hem draagt groeit door, de jas niet. Na een tijd zit hij te krap, terwijl er aan de jas niets is veranderd. Zo past een veld bij een kortsluitvermogen: het net groeit, de plaat blijft staan.',
          ],
          example: {
            kind: 'worked',
            text: 'Stedin ontwerpt een nieuw netstation in een 10 kV-ring. Het kortsluitvermogen op die plek is 250 MVA, de hoogste belasting op de ringkabel 400 A.\n\nToegekende spanning: 10 kV-net, dus apparatuur van 12 kV. Toegekende stroom: 630 A, boven de 400 A. Een kortsluitvermogen van 250 MVA geeft een foutstroom van zo’n 14,4 kA, dus de kortstondig toelaatbare stroom moet minstens dat zijn; de standaard-RMU met 16 kA gedurende 1 s past. De eerste piek is dan zo’n 36 kA, en de plaat zegt 40 kA. Alle vier de waarden liggen boven wat daar kan optreden, met wat ruimte voor groei.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is een installatie van 16 kA op een plek van 14 kA. Prima vandaag, maar nog één trafo erbij en we zitten erboven.”',
      recall: [
        {
          q: 'Een schakelkast kan bij kortsluiting één seconde lang 25 kA (25.000 ampère) aan. De allereerste piek is nog hoger dan de stroom daarna. Welke piek moet de kast volgens de norm aankunnen, in een net van 50 Hz?',
          options: ['Ook 25 kA: daar is de kast een seconde lang op getest', 'Zo’n 35 kA: de top van wisselstroom is 1,4 keer zo hoog', 'Zo’n 50 kA: de eerste piek is twee keer zo hoog', 'Zo’n 63 kA: de eerste piek is 2,5 keer zo hoog'],
          answer: 'Zo’n 63 kA: de eerste piek is 2,5 keer zo hoog',
          why: 'Een kortsluiting begint met een uitschieter. Juist dan duwen de magnetische krachten het hardst tegen het metaal in de kast. De norm rekent daarom met 2,5 keer de stroom die daarna blijft lopen: 2,5 × 25 is ongeveer 63. De 1,4 geldt voor gewone wisselstroom, zonder die uitschieter.',
        },
        {
          q: 'Op de typeplaat van een schakelinstallatie (schakelkast) staat “toegekende stroom 630 A”. Een collega denkt dat dit de stroom is die de kast bij kortsluiting aankan. Wat zegt het getal echt?',
          hint: 'Denk aan een gewone dag zonder storing. Wat gebeurt er met metaal waar urenlang stroom door loopt?',
          options: ['De stroom die de kast bij kortsluiting één seconde aankan', 'De stroom die er dag en nacht door mag zonder te veel hitte', 'De stroom waarbij de beveiliging de kast uitschakelt', 'De hoogste piek in het begin van een kortsluiting'],
          answer: 'De stroom die er dag en nacht door mag zonder te veel hitte',
          why: '630 A gaat over gewoon gebruik: urenlang stroom geeft warmte, en die moet weg kunnen. Bij kortsluiting loopt er veel meer, duizenden ampères. Daarvoor staan er andere getallen op de typeplaat.',
        },
        {
          q: 'Een monteur zet een schakelaar aan. Wat hij niet weet: op de kabel erachter zit nog kortsluiting. De schakelaar moet dan kunnen sluiten zonder dat de contacten aan elkaar smelten. Welk getal op de typeplaat gaat daarover?',
          options: ['Het inschakelvermogen', 'Het uitschakelvermogen', 'De toegekende stroom', 'De toegekende spanning'],
          answer: 'Het inschakelvermogen',
          why: 'De klap komt hier bij het inschakelen. Het inschakelvermogen zegt welke stroom de schakelaar op dat moment aankan. Het uitschakelvermogen gaat over kortsluiting stoppen: dat kan een zekering of een vermogensschakelaar.',
        },
        {
          q: 'De schakelinstallatie (schakelkast) van een fabriek kan een kortsluiting van 16 kA aan. Door een nieuwe transformator in de buurt kan een kortsluiting daar nu 18 kA worden. In gewoon gebruik merkt niemand iets. Wat is het probleem?',
          options: ['Geen: de fabriek gebruikt niet meer stroom dan eerst', 'De beveiliging schakelt voortaan ook uit bij gewoon gebruik', 'Een zware kortsluiting kan de kast nu kapotmaken', 'De spanning in de fabriek wordt te hoog voor de machines'],
          answer: 'Een zware kortsluiting kan de kast nu kapotmaken',
          why: 'De kast is getest tot 16 kA. Bij 18 kA is niet bewezen dat hij heel blijft of de stroom kan stoppen. Dat merk je pas bij de eerste zware kortsluiting, en dan is het te laat.',
        },
        {
          q: 'Op de typeplaat van een schakelinstallatie (schakelkast) staan vier gegevens over wat hij aankan. Welke uitleg hoort bij welk gegeven?',
          kind: 'match',
          pairs: [
            ['Toegekende spanning', 'De hoogste spanning van het net waarvoor de kast gebouwd is'],
            ['Kortstondig toelaatbare stroom', 'De kortsluitstroom die een gesloten kast een korte tijd, vaak 1 s, doorlaat zonder schade'],
            ['Uitschakelvermogen', 'De grootste kortsluitstroom die de vermogensschakelaar kan stoppen'],
            ['Interne-boogklasse', 'Getest op een vlamboog in de kast: bevoegde mensen aan de voor- en zijkant blijven veilig'],
          ],
          why: 'Let op het verschil tussen doorlaten en stoppen. Een gesloten kast hoeft de kortsluiting maar even te verdragen, tot een schakelaar hem stopt. Alleen die schakelaar heeft een uitschakelvermogen nodig. Een vlamboog is een vonk die blijft staan.',
        },
      ],
      practice: [
        {
          q: 'In een wijk kan een kortsluiting zwaarder worden dan vroeger. Je kijkt op de typeplaat of de schakelinstallatie (schakelkast) dat aankan. Welke getallen gaan over kortsluiting? Kies alle juiste.',
          kind: 'all',
          options: ['De hoogste stroompiek die de kast kan verdragen', 'De stroom die er dag en nacht door mag: 630 A', 'De grootste stroom die de vermogensschakelaar kan stoppen', 'De stroom die de kast één seconde kan verdragen'],
          answers: ['De hoogste stroompiek die de kast kan verdragen', 'De grootste stroom die de vermogensschakelaar kan stoppen', 'De stroom die de kast één seconde kan verdragen'],
          why: 'De kast moet de eerste piek overleven (toelaatbare piekstroom) en het volhouden tot de stroom stopt (kortstondig toelaatbare stroom). De vermogensschakelaar moet de stroom kunnen stoppen (uitschakelvermogen). De 630 A is de toegekende stroom, voor gewoon gebruik: die vergelijk je met wat de wijk verbruikt.',
        },
      ],
      situation: {
        scene: 'Je ondersteunt het projectteam voor een uitbreiding bij een levensmiddelenfabriek met een eigen 10 kV-installatie. De installateur wil twee reservevelden uit 1995 hergebruiken, “want ze zijn hetzelfde als de rest”. De netbeheerder heeft net een nieuw, hoger kortsluitvermogen voor de aansluiting gestuurd.',
        ask: 'Wat vraag je?',
        model: 'Wat staat er op de typeplaten van die velden, vooral de kortstondig toelaatbare stroom, de toelaatbare piekstroom en het uitschakelvermogen? En hoe verhouden die zich tot het nieuwe kortsluitvermogen van de netbeheerder? Hetzelfde als de rest kan ook betekenen dat de rest nu te licht is. Kan de installateur de waarden naast de nieuwe waarde leggen voordat we besluiten?',
        rubric: [
          'Vraagt naar de foutwaarden op de typeplaat, niet alleen het type',
          'Vergelijkt ze met het nieuwe kortsluitvermogen van de netbeheerder',
          'Merkt op dat de bestaande velden ook te licht kunnen zijn',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat de belangrijkste getallen op een typeplaat betekenen en waarom ze boven het kortsluitvermogen moeten liggen.',
      terms: [
        { term: 'Toegekende spanning', def: 'De hoogste netspanning waarvoor de apparatuur gebouwd is: 12 kV voor een 10 kV-net, 24 kV voor 20 kV.' },
        { term: 'Toegekende stroom', def: 'De stroom die de apparatuur continu kan voeren zonder te warm te worden.' },
        { term: 'Kortstondig toelaatbare stroom', def: 'De foutstroom die een gesloten veld een opgegeven tijd, vaak 1 s, zonder schade kan voeren.' },
        { term: 'Toelaatbare piekstroom', def: 'De eerste piek van een fout die de apparatuur verdraagt; bij 50 Hz 2,5 keer de kortstondig toelaatbare stroom.' },
        { term: 'Uitschakelvermogen', def: 'De grootste kortsluitstroom die een vermogensschakelaar kan onderbreken.' },
        { term: 'Inschakelvermogen', def: 'De piekfoutstroom waarop een schakelaar zonder schade kan inschakelen.' },
      ],
    },
    {
      id: 'eng.switchgear.interruption',
      gist: 'Een vermogensschakelaar dooft de boog bij de stroomnuldoorgang en moet dan sneller isoleren dan de wederkerende spanning stijgt; schakelaars slijten ook.',
      title: 'Hoe een vermogensschakelaar stroom onderbreekt',
      pre: [
        {
          lintOk: 'Wie relais en schakelaar door elkaar haalt, denkt dat het uitschakelsignaal de stroom al stopt; dan loopt hij nog.',
          q: 'Een vermogensschakelaar moet een kortsluiting stoppen. De contacten gaan uit elkaar, maar daartussen blijft een vlamboog (een vonk die blijft staan) bestaan, waar de stroom gewoon doorheen loopt. Wisselstroom zakt 100 keer per seconde even naar nul. Wanneer stopt de stroom echt?',
          options: ['Als hij door nul gaat en de boog niet terugkomt', 'Zodra de contacten elkaar niet meer raken', 'Als de beveiliging het signaal geeft om uit te schakelen', 'Als de contacten zo ver mogelijk uit elkaar staan'],
          answer: 'Als hij door nul gaat en de boog niet terugkomt',
          why: 'De opening alleen is niet genoeg: de boog geleidt stroom. Op de stroomnuldoorgang, het moment dat de stroom nul is, krijgt de boog geen energie. De schakelaar moet er dan voor zorgen dat hij niet opnieuw ontsteekt.',
        },
      ],
      parts: [
        {
          id: 'arc',
          title: 'Boog, nuldoorgang en herstelspanning',
          model: { id: 'eng.switchgear.interruption.arc', after: 0 },
          teach: [
            'Als de contacten van een vermogensschakelaar onder belasting uit elkaar gaan, blijft de stroom lopen door een boog (arc): een kanaal van heet, geleidend gas of metaaldamp. Die knip je niet zomaar door.\n\nWat hij gebruikt is de stroomnuldoorgang (current zero): wisselstroom gaat twee keer per periode door nul, 100 keer per seconde bij 50 Hz. Op dat moment heeft de boog even geen energie. De taak van de schakelaar: de ruimte tussen de contacten snel genoeg weer laten isoleren, zodat de boog na de nul niet opnieuw ontsteekt.',
            'Vlak na de nul duwt het net een spanning terug over de open contacten: de wederkerende spanning (transient recovery voltage, TRV). Die stijgt in microseconden. Is de ruimte nog niet sterk genoeg, dan slaat hij door en komt de boog terug voor nog een halve periode.\n\nEen vacuümschakelbuis wint die race goed: de boog brandt in metaaldamp die binnen microseconden neerslaat, en de contacten hoeven maar zo’n centimeter te bewegen. SF6-schakelaars blazen in plaats daarvan koud gas door de boog. In MS heeft vacuüm het nu overgenomen.',
          ],
          why: [
            'Een boog is geleidend gas, en hitte houdt dat gas geleidend. Wisselstroom gaat echter 100 keer per seconde door nul. Dan krijgt de boog geen energie meer, en kan de schakelaar hem laten doven.',
            'Na de nul bouwt het net binnen microseconden spanning op over de open contacten. Is de ruimte dan nog vol hete, geleidende deeltjes, dan slaat er weer een boog door. In vacuüm slaan die deeltjes meteen neer.',
          ],
          whyMore: [
            null,
            'In een SF6-schakelaar blaast koud gas de boog weg en vangt het gas vrije elektronen. In vacuüm is er bijna niets om te ioniseren: de boog bestaat alleen uit metaaldamp van de contacten en dooft zodra die neerslaat.',
          ],
          simpler: [
            'Denk aan een bal die je recht omhoog gooit. Op het hoogste punt staat hij even stil, en dat is het moment waarop je hem makkelijk vangt. Wisselstroom wordt zo ook steeds even nul. Dan heeft de boog geen aandrijving meer en kan de schakelaar hem stoppen.',
            'Denk aan een kaars die je net hebt uitgeblazen. De lont gloeit nog en een zuchtje wind laat de vlam terugkomen, tenzij de lont snel afkoelt. Bij een schakelaar moet de ruimte tussen de contacten ook snel genoeg afkoelen, voordat de spanning terugkomt en de boog weer aanslaat.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'dc',
          model: { id: 'eng.switchgear.interruption.dc', after: 0 },
          title: 'De gelijkstroomcomponent',
          teach: [
            'Een fout die op een ongelukkig moment begint, heeft een gelijkstroomcomponent (DC component): de stroom ligt naar één kant verschoven en dooft uit over tientallen milliseconden. De eerste piek kan zo’n 2,5 keer de blijvende foutstroom halen (zoals een meter hem aanwijst); de precieze factor hangt van het net af, en IEC 62271 legt 2,5 vast voor 50 Hz: de factor op de typeplaat. De schakelaar moet ook zo’n verschoven stroom kunnen onderbreken.\n\nSnelle schakelaars openen terwijl de gelijkstroomcomponent nog groot is, dus de typekeuringen van schakelaars nemen hem mee.',
          ],
          why: [
            'Een kabel en transformator verzetten zich tegen een plotselinge stroomsprong. Begint een fout midden in de golf, dan schuift de stroom daardoor naar één kant. Pas als de weerstand die verschuiving heeft opgebruikt, wordt de golf weer symmetrisch.',
          ],
          simpler: [
            'Denk aan een hangmat die je plotseling naar één kant trekt. Hij zwaait niet netjes om het midden, maar hangt in het begin scheef en komt pas na een tijd weer recht. Een foutstroom kan zo ook scheef beginnen, met alle stroom naar één kant, en trekt pas daarna recht.',
          ],
          ask: ['r5'],
        },
        {
          id: 'life',
          title: 'Levensduurklassen van schakelaars',
          teach: [
            'Vermogensschakelaars slijten. IEC 62271-100 kent levensduurklassen. Mechanische levensduur (mechanical endurance): klasse M1 is beproefd voor 2.000 schakelingen, M2 voor 10.000. Elektrische levensduur (electrical endurance): klasse E2 kan zijn volledige reeks kortsluitonderbrekingen doen zonder onderhoud tussendoor; E1 heeft een basisniveau.\n\nCondensatoren of lange kabels schakelen is apart: de spanning over de contacten kan herontsteken (restrike), dus daarvoor zijn er klassen C1 en C2, C2 met een heel kleine kans op herontsteking.',
          ],
          why: [
            'Elke keer dat de contacten een stroom onderbreken of sluiten, slijten ze door de boog en door de beweging. Daarom heeft een schakelaar een grens aan het aantal schakelingen, en een aparte grens voor kortsluitingen, die zwaarder slijten.',
          ],
          simpler: [
            'Denk aan een schoenzool. Elke stap slijt hem een beetje, en een stap over scherp grind slijt hem veel meer. Een schakelaar is er ook op gebouwd om een aantal gewone schakelingen te doorstaan, terwijl zware foutonderbrekingen hem extra laten slijten.',
          ],
          example: {
            kind: 'faded',
            text: 'Een industriële klant plaatst een grote batterij achter zijn 10 kV-aansluiting, om zijn pieken af te vlakken. De MS-vermogensschakelaar van de batterij gaat hem ongeveer één keer per dag in- en uitschakelen, elke dag, 30 jaar lang. De installateur biedt een standaardschakelaar aan met mechanische levensduurklasse M1, “dezelfde als de andere velden”.',
            ask: 'Is die schakelaar geschikt, en wat vraag je?',
            reveal: 'Dagelijks schakelen geeft in 30 jaar zo’n 10.950 schakelingen. Dat is ver boven de 2.000 van klasse M1 en zelfs net boven de 10.000 van M2. Vraag dus om een M2-schakelaar en een plan voor revisie of vervanging van de schakelbuis tijdens zijn leven, of om een apparaat dat voor vaak schakelen gemaakt is, zoals een vacuümmagneetschakelaar (vacuum contactor), een elektrisch bediende schakelaar voor veel schakelingen, als de foutbelasting dat toelaat.\n\nVraag ook of de omvormer of filters van de batterij condensatoren op de lijn zetten; dan telt klasse C2 ook. De andere velden schakelen een paar keer per jaar, dus “dezelfde” is niet de goede toets.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'practice',
          title: 'Slijtage en onzichtbaar falen',
          teach: [
            'Ter plaatse zie je een schakelteller op de schakelaar en, bij oudere types, een aanwijzer voor contactslijtage. Een vacuümschakelbuis kan langzaam zijn vacuüm verliezen zonder dat je iets ziet; dan onderbreekt hij misschien helemaal niet. Specialisten controleren dat bij onderhoud met een hoogspanningstest over de open contacten.\n\nExperts discussiëren of tellen van schakelingen en onderbroken foutstromen vaste onderhoudstermijnen kan vervangen. Een scherpe vraag: “Hoeveel schakelingen en foutonderbrekingen heeft deze schakelaar gedaan, en waarvoor is hij gebouwd?”',
          ],
          why: [
            'Een vacuümbuis is dicht en ziet er van buiten onveranderd uit, ook als er langzaam lucht in komt. Zonder vacuüm kan de boog niet goed doven. Daarom meet een hoogspanningstest wat je niet ziet.',
          ],
          simpler: [
            'Denk aan een fietsband die langzaam lucht verliest. Hij ziet er van buiten normaal uit, en je merkt het pas als je erop rijdt. Zo kan een vacuümbuis zijn vacuüm kwijtraken: je ziet niets, tot hij bij een fout de stroom niet meer onderbreekt.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Die schakelaar is M1, gemaakt voor een paar duizend schakelingen in zijn hele leven. Voor dagelijks schakelen wil je M2 of een magneetschakelaar.”',
      recall: [
        {
          q: 'Op een afgelegen plek komt een vermogensschakelaar die vaak kortsluiting moet stoppen. Hij moet dat werk aankunnen zonder tussendoor onderhoud. In de folder staan verschillende klassen. Op welke let je?',
          options: ['Klasse M1: zoveel keer kan hij open en dicht', 'Klasse E2: zoveel kortsluitingen kan hij stoppen', 'Klasse C2: zo goed schakelt hij lange kabels', 'De toegekende stroom: zoveel mag er dag en nacht door'],
          answer: 'Klasse E2: zoveel kortsluitingen kan hij stoppen',
          why: 'De E staat voor elektrisch: slijtage door kortsluitingen. E2 betekent dat hij zijn hele reeks aankan zonder onderhoud. De M gaat over het mechaniek dat open en dicht gaat, de C over lange kabels en condensatoren.',
        },
        {
          q: 'Een vermogensschakelaar heeft net een kortsluiting gestopt: de contacten staan open en de vlamboog (een vonk die blijft staan) ertussen is uit. Meteen loopt er spanning op over die opening. Waarom is dat het spannendste moment?',
          options: ['De spanning kan de contacten weer naar elkaar toe trekken', 'De spanning kan de huizen op de kabel te veel volt geven', 'De spanning kan de beveiliging voor de gek houden', 'De spanning kan door de opening slaan, en dan is de boog terug'],
          answer: 'De spanning kan door de opening slaan, en dan is de boog terug',
          why: 'Het net duwt binnen microseconden (miljoensten van een seconde) spanning over de open contacten. De opening moet dan al goed genoeg isoleren. Zo niet, dan slaat de boog weer over en loopt de kortsluiting door. Die spanning heet de wederkerende spanning.',
        },
        {
          q: 'Als een vermogensschakelaar onder stroom opengaat, ontstaat er een vlamboog (een vonk die blijft staan) tussen de contacten. In een buis zonder lucht (vacuüm) dooft die boog heel snel, terwijl de contacten maar een centimeter uit elkaar gaan. Hoe komt dat?',
          options: ['Zonder lucht kan er geen boog ontstaan tussen de contacten', 'Een straal lucht blaast de boog tussen de contacten weg', 'De boog bestaat uit metaaldamp, en die is in een oogwenk weg', 'De contacten gaan sneller open dan de boog kan volgen'],
          answer: 'De boog bestaat uit metaaldamp, en die is in een oogwenk weg',
          why: 'Er is wel een boog: die brandt op verdampt metaal van de contacten. Gaat de stroom door nul, dan slaat die damp binnen microseconden neer op het metaal. Dan is er niets meer dat stroom geleidt.',
        },
        {
          q: 'Een vermogensschakelaar gaat elke dag een paar keer open en dicht. Klasse M1 is getest voor 2.000 keer, dus die is na een jaar of twee op. Je kiest M2. Wat koop je daarmee?',
          options: ['Een schakelaar die 2.000 zware kortsluitingen kan stoppen', 'Een schakelaar waarvan het mechaniek 10.000 beurten haalt', 'Een schakelaar die twee keer zo veel stroom doorlaat', 'Een schakelaar die zijn leven lang geen onderhoud vraagt'],
          answer: 'Een schakelaar waarvan het mechaniek 10.000 beurten haalt',
          why: 'De M staat voor mechanisch: hoe vaak het mechaniek open en dicht kan. M2 haalt vijf keer zoveel als M1. Over hoeveel stroom hij aankan of hoeveel onderhoud nodig is, zegt deze klasse niets.',
        },
        {
          q: 'Een engineer legt uit wat er gebeurt als een vermogensschakelaar een kortsluiting stopt. Hij gebruikt vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Stroomnuldoorgang', 'Het moment waarop wisselstroom even nul is, 100 keer per seconde'],
            ['Wederkerende spanning', 'De spanning die over de open contacten komt, vlak nadat de vlamboog uit is'],
            ['Gelijkstroomcomponent', 'Een kortsluitstroom die eerst naar één kant verschoven is en daarna bijtrekt'],
            ['Mechanische levensduur', 'Hoeveel keer open en dicht waarvoor de schakelaar is getest'],
          ],
          why: 'Bij nul kan de vlamboog (een vonk die blijft staan) tussen de contacten uitgaan. Daarna probeert de oplopende spanning hem weer aan te steken. Een verschoven stroom maakt de eerste piek hoger, dus zwaarder voor de schakelaar.',
        },
        {
          q: 'Wisselstroom gaat heen en weer, even ver naar beide kanten. Begint een kortsluiting op een ongelukkig moment, dan ligt de stroom eerst naar één kant verschoven; na tientallen milliseconden is dat weg. Wat betekent dat voor de vermogensschakelaar?',
          hint: 'Stel je een golf voor die in zijn geheel omhoog is geschoven. Hoe hoog komt de eerste top dan?',
          options: ['De eerste piek is hoger, en hij moet ook zo’n verschoven stroom stoppen', 'De stroom is kleiner, dus hij krijgt het juist makkelijker', 'Hij moet een paar seconden wachten tot de stroom weer recht ligt', 'De eerste piek is voorbij voordat hij opengaat, dus die telt niet mee'],
          answer: 'De eerste piek is hoger, en hij moet ook zo’n verschoven stroom stoppen',
          why: 'Door de verschuiving (de gelijkstroomcomponent) kan de eerste piek 2,5 keer zo hoog worden als de stroom daarna. Een snelle schakelaar gaat open terwijl de stroom nog verschoven is. Daarom wordt hij ook met zo’n verschoven stroom getest.',
        },
      ],
      practice: [
        {
          q: 'Een vermogensschakelaar stopt een kortsluiting. Dat duurt een fractie van een seconde, maar er gebeuren vier dingen na elkaar. Zet ze op volgorde.',
          kind: 'order',
          items: [
            'De contacten gaan uit elkaar en er ontstaat een vlamboog',
            'De stroom is even nul en de vlamboog gaat uit',
            'Er komt snel spanning over de open contacten',
            'De opening houdt het, dus de vlamboog komt niet terug',
          ],
          why: 'Zolang de vlamboog (een vonk die blijft staan) brandt, loopt de stroom door. Pas als de stroom nul is, kan de boog uitgaan. Dan is het een wedstrijd: isoleert de opening sneller dan de spanning oploopt, dan is de kortsluiting gestopt. De spanning in stap drie heet de wederkerende spanning.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Onderhoud wil de revisietermijn van 300 MS-vermogensschakelaars oprekken van 8 naar 12 jaar om ploegen vrij te spelen. De assetmanager vraagt je het voorstel mee te beoordelen.',
        ask: 'Wat vraag je?',
        model: 'Wat weten we per schakelaar: type, vacuüm of SF6 of olie, aantal schakelingen, aantal en grootte van foutonderbrekingen, en wat eerdere revisies vonden? Schakelaars die weinig schakelen en weinig fouten zien kunnen best langer; die op drukke velden of met een bekend typeprobleem misschien niet. En hoe vinden we een vacuümschakelbuis die zijn vacuüm kwijt is, als we minder vaak kijken?',
        rubric: [
          'Vraagt naar schakelingen, foutonderbrekingen en bevindingen per schakelaar',
          'Scheidt weinig gebruikte schakelaars van zwaar belaste of zwakke types',
          'Noemt het onzichtbare falen van een vacuümschakelbuis',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit waarom een vermogensschakelaar een stroomnuldoorgang nodig heeft om stroom te stoppen, en wat er vlak daarna mis kan gaan.',
      terms: [
        { term: 'Stroomnuldoorgang', def: 'Het moment, 100 keer per seconde bij 50 Hz, waarop wisselstroom door nul gaat en een boog kan doven.' },
        { term: 'Wederkerende spanning', def: 'De spanning die vlak na de stroomnuldoorgang over de open contacten van een schakelaar oploopt.' },
        { term: 'Gelijkstroomcomponent', def: 'De eenzijdige verschuiving in een foutstroom die over tientallen milliseconden uitdooft en de eerste piek verhoogt.' },
        { term: 'Mechanische levensduur', def: 'Voor hoeveel schakelingen een schakelaar beproefd is: klasse M1 2.000, klasse M2 10.000.' },
        { term: 'Elektrische levensduur', def: 'Hoeveel kortsluitonderbrekingen een schakelaar doet voor onderhoud: klasse E1 basis, klasse E2 uitgebreid.' },
      ],
    },
    {
      id: 'eng.switchgear.faultlevel',
      gist: 'Het kortsluitvermogen kan stijgen terwijl de installatie gelijk blijft; reken bij elke netwijziging in de buurt opnieuw na en vergelijk met de typeplaat.',
      title: 'Als het kortsluitvermogen de installatie ontgroeit',
      pre: [
        {
          q: 'Een onderstation heeft twee even grote transformatoren die samen een wijk voeden. Er komt een derde bij. Bij een kortsluiting levert elke transformator stroom naar de fout. Hoe zwaar kan een kortsluiting daar nu worden?',
          options: ['Even zwaar: de spanning in de wijk blijft gelijk', 'Lichter: drie transformatoren verdelen het werk', 'Ongeveer de helft zwaarder: drie leveren in plaats van twee', 'Twee keer zo zwaar: een extra transformator telt dubbel'],
          answer: 'Ongeveer de helft zwaarder: drie leveren in plaats van twee',
          why: 'Drie transformatoren leveren anderhalf keer zo veel als twee: het kortsluitvermogen stijgt. Dat geldt zolang het hoogspanningsnet erachter sterk genoeg is. De vermogensschakelaars in het onderstation moeten die zwaardere kortsluiting aankunnen.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Waarom het kortsluitvermogen stijgt',
          model: { id: 'eng.switchgear.faultlevel.sources', after: 0 },
          teach: [
            'Kortsluitvermogens stijgen. Een grotere of extra transformator, een gesloten koppeling tussen rails, een gasmotor of een grote motor in de buurt: elk voegt een bron toe die een fout voedt. Omvormers (inverters) van zonneparken en batterijen voegen weinig toe, meestal 1 tot 1,5 keer hun nominale stroom.\n\nDe schakelinstallatie verandert niet mee. Een installatie die 30 jaar geleden voor 16 kA is gekozen, staat nu misschien op een plek van 20 kA. Er gebeurt niets tot de eerste zware fout: dan onderbreekt een schakelaar niet, of scheurt een veld open.',
          ],
          why: [
            'Elke bron die op het net is aangesloten duwt mee in de fout, en alle bronnen werken tegelijk. Een grotere transformator of een motor in de buurt voegt dus stroom toe, ook al verandert er niets aan de installatie zelf.',
          ],
          simpler: [
            'Denk aan mensen die samen een zware kar voortduwen. Elke extra duwer voegt kracht toe. Een fout wordt zo door elke bron voortgeduwd. De installatie is ongewijzigd, maar de duwkracht groeit, en daarmee de klap die de schakelaar moet doorstaan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'typetest',
          title: 'Typekeuring en kortsluitberekening',
          teach: [
            'Waarden worden bewezen met een typekeuring (type test): een beproeving in een hoogvermogenlaboratorium, zoals KEMA Labs in Arnhem, op volle foutstroom. Een veld dat niet typegekeurd is voor een waarde, is daar gewoon niet voor bewezen, hoe stevig het er ook uitziet.\n\nDaarom hoort bij elke verandering in het net vlak bij een installatie een kortsluitberekening: de netbeheerder rekent opnieuw en vergelijkt met elke typeplaat. Veel netbeheerders houden een lijst bij van installaties die dicht bij hun grens zitten.',
          ],
          why: [
            'Een berekening gaat uit van een model; een proef gebruikt het echte veld. In het lab loopt een volle foutstroom door het veld en blijkt of krachten, hitte en boog het overleven. Dat is het enige echte bewijs.',
          ],
          simpler: [
            'Denk aan een klimhelm. De fabrikant kan op papier uitrekenen dat hij sterk genoeg is, maar pas als in een lab een zwaar gewicht op de helm valt, weet je zeker dat hij standhoudt. Zo is een typekeuring de proef die een veld echt bewijst.',
          ],
          ask: ['r2'],
        },
        {
          id: 'knobs',
          title: 'De knoppen om het te beperken',
          teach: [
            'De knoppen, van goedkoop naar duur. Railsplitsing (busbar splitting), de rail gesplitst bedrijven: de railkoppeling openen, het veld met een schakelaar dat twee railsecties verbindt, zodat elke helft door minder transformatoren gevoed wordt; de prijs is minder flexibiliteit als een transformator uitvalt. Een transformator met een hogere impedantie, of een smoorspoel (reactor), een spoel in serie die de stroom beperkt, maar verliezen en spanningsval kost.\n\nEen kortsluitstroombegrenzer (fault current limiter): een apparaat dat de foutstroom in de eerste milliseconden afkapt, zoals een pyrotechnische of een supergeleidende begrenzer.',
          ],
          why: [
            'Een foutstroom wordt bepaald door het aantal bronnen en de impedantie, de weerstand tegen stroom, ertussen. De knoppen verminderen een van die twee, of kappen de stroom af voordat hij zijn piek haalt.',
          ],
          simpler: [
            'Denk aan een kruispunt vol verkeer. Je kunt wegen dichtzetten, zodat er minder verkeer aankomt, een weg smaller maken, zodat er minder doorheen past, of een verkeerslicht plaatsen dat alles meteen tegenhoudt. Zo verlagen de knoppen de foutstroom.',
          ],
          example: {
            kind: 'faded',
            text: 'Een HS/MS-onderstation van Liander heeft twee transformatoren van 40 MVA, elk met een impedantie van 12%, die een 10 kV-rail in twee helften voeden. De railkoppeling staat normaal open. De 10 kV-installatie heeft een waarde van 20 kA. De planner wil de koppeling vast sluiten, zodat beide transformatoren de groeiende belasting delen.',
            ask: 'Wat gebeurt er met het kortsluitvermogen, en wat vraag je?',
            reveal: 'Met een sterk HS-net erachter beperkt één transformator het kortsluitvermogen tot zo’n 333 MVA, ruwweg 19,2 kA: net onder de waarde van 20 kA. Met de koppeling dicht voeden ze allebei de fout: zo’n 667 MVA, ruwweg 38,5 kA, bijna het dubbele van de waarde. Dat zijn snelle schattingen: de impedantie van het HS-net haalt er iets af, de spanningsfactor uit de norm telt er iets bij op. De marge is hoe dan ook weg.\n\nVraag: kan de belasting anders verdeeld worden, door velden tussen de helften te verplaatsen? Moet de koppeling toch dicht, welke knop dan: een kortsluitstroombegrenzer in de koppeling, of een nieuwe installatie van 31,5 kA? En wie tekent de kortsluitcontrole af voordat de koppeling dichtgaat?',
          },
          ask: ['r1'],
        },
        {
          id: 'retrofit',
          title: 'Vervangen en wie betaalt',
          teach: [
            'Aan de dure kant: de installatie vervangen. Soms kan een retrofit: een nieuwe schakelwagen (breaker truck), het uitrijdbare deel met de schakelbuis, in de oude kast, als een typekeuring die combinatie dekt.\n\nWie betaalt is een echte vraag. Een nieuwe klant wiens generator het kortsluitvermogen verhoogt, moet misschien de maatregelen betalen; de oude buurman wiens eigen installatie te licht wordt, is verantwoordelijk voor zijn eigen installatie. De netbeheerder informeert; de eigenaar besluit.',
          ],
          why: [
            'Een veld is een samenstel van schakelbuis, rails, kast en isolatie, en de proef geldt voor die hele combinatie. Verwissel je een onderdeel, dan is het bewijs alleen geldig als iemand die nieuwe combinatie opnieuw heeft beproefd.',
          ],
          simpler: [
            'Denk aan een recept dat in de keuken is uitgetest. Wissel je een ingrediënt, dan weet je pas of het nog smaakt als iemand het opnieuw heeft geproefd. Zo geldt de typekeuring voor de hele combinatie, en niet voor een los onderdeel.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Hoe ver plan je vooruit?',
          teach: [
            'Experts discussiëren hoe ver je vooruit plant: overal 25 kA kopen geeft decennia marge; 16 kA kopen bespaart nu geld en riskeert later een dure vervanging. Ze discussiëren ook over rails splitsen, wat het kortsluitvermogen verlaagt maar de reserve wegneemt als één transformator uitvalt.\n\nEen scherpe vraag: “Welke installaties in dit gebied zitten binnen 10% van hun waarde, en welke projecten gaan daar het kortsluitvermogen verhogen?”',
          ],
          why: [
            'Het kortsluitvermogen groeit met elke nieuwe bron, en een veld wordt maar eens in decennia vervangen. Een zwaarder veld nu kost meer, maar koopt ruimte voor die groei; een lichter veld bespaart nu en betaalt later.',
          ],
          simpler: [
            'Denk aan een koffer die je koopt voor een reis. Een iets grotere koffer kost nu meer, maar past ook als je later meer meeneemt. Een krappe koffer bespaart nu geld, en moet daarna vervangen worden. Met velden is dat de afweging.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Doe je die koppeling dicht, dan zit de installatie ver boven zijn waarde. Of er komt een begrenzer in, of de installatie gaat eruit.”',
      recall: [
        {
          q: 'Dertig jaar geleden is een schakelinstallatie (schakelkast) gekozen die sterk genoeg was voor een kortsluiting op die plek. Nu komen er in de buurt een grotere transformator en een gasmotor die stroom maakt. Wat verandert er?',
          options: ['Een kortsluiting wordt zwaarder, terwijl de kast even sterk blijft', 'Er verandert niets: de kast bepaalt hoe zwaar een kortsluiting wordt', 'Een kortsluiting wordt lichter: meer bronnen verdelen het werk', 'Een kortsluiting wordt zwaarder, maar de kast schakelt dan eerder uit'],
          answer: 'Een kortsluiting wordt zwaarder, terwijl de kast even sterk blijft',
          why: 'Elke bron in de buurt stuurt stroom naar een kortsluiting. Meer bronnen maken die dus zwaarder: het kortsluitvermogen stijgt. Aan de kast zelf zie je niets, tot de eerste zware kortsluiting: dan kan hij openscheuren.',
        },
        {
          q: 'In een onderstation hangen twee transformatoren aan één lange metalen geleider (de rail). Een kortsluiting wordt daar te zwaar. De netbeheerder zet de schakelaar in het midden (de railkoppeling) open, zodat elke transformator zijn eigen helft voedt. Wat doet dat met een kortsluiting?',
          options: ['Hij wordt lichter: er is nog maar één transformator die hem voedt', 'Hij wordt zwaarder: de helften van de rail zijn korter', 'Hij blijft even zwaar: er staan nog evenveel transformatoren', 'Hij wordt lichter: de spanning op de rail wordt lager'],
          answer: 'Hij wordt lichter: er is nog maar één transformator die hem voedt',
          why: 'De transformator van de andere helft kan er niet meer bij. Dit heet railsplitsing. De prijs is minder reserve: valt een transformator uit, dan heeft zijn helft geen stroom tot iemand de schakelaar weer sluit.',
        },
        {
          q: 'Een verkoper zegt dat zijn schakelinstallatie (schakelkast) een kortsluiting van 20 kA aankan. “Kijk maar hoe stevig hij is.” Jij vraagt om een typekeuring. Wat is dat?',
          hint: 'Een folder en een berekening zijn papier. Hoe weet je zeker wat een echte kast doet?',
          options: ['Een berekening die de kortsluiting op jouw plek schat', 'Een controle op locatie, nadat de kast is geplaatst', 'Een verklaring van klanten die dezelfde kast gebruiken', 'Een test in een lab waarin zo’n kast die stroom echt kreeg'],
          answer: 'Een test in een lab waarin zo’n kast die stroom echt kreeg',
          why: 'Stevig uitzien is geen bewijs. Bij een typekeuring gaat de volle kortsluitstroom door een kast van dit ontwerp. Daarna weet je of hij heel blijft en de stroom kan stoppen.',
        },
        {
          lintOk: 'Dat de toezichthouder zo’n geval beslist klinkt logisch als twee klanten botsen; de les legt het bij de eigenaar.',
          q: 'Een nieuw bedrijf krijgt gasmotoren die stroom maken. Daardoor kan een kortsluiting ook bij de fabriek ernaast zwaarder worden dan de schakelinstallatie (schakelkast) van die fabriek aankan. De netbeheerder heeft de fabriek gewaarschuwd. Wie moet zorgen dat de kast veilig is?',
          options: ['Het nieuwe bedrijf, want dat veroorzaakt de verandering', 'De fabriek, want de schakelkast is van haar', 'De installateur die de kast ooit heeft gebouwd', 'De toezichthouder, die per geval beslist'],
          answer: 'De fabriek, want de schakelkast is van haar',
          why: 'Wie de eigenaar is, is ook verantwoordelijk voor de veiligheid. De netbeheerder rekent en waarschuwt. Wie de kosten betaalt, is een aparte vraag: het kan zijn dat het nieuwe bedrijf moet meebetalen.',
        },
        {
          q: 'Een kortsluiting in een onderstation kan te zwaar worden voor de oude schakelinstallaties (schakelkasten). In het overleg vallen vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Typekeuring', 'Een ontwerp in een lab testen met de volle kortsluitstroom'],
            ['Railsplitsing', 'Het station in twee helften laten werken, zodat minder transformatoren een kortsluiting voeden'],
            ['Kortsluitstroombegrenzer', 'Een apparaat dat een kortsluiting in de eerste milliseconden al afknijpt'],
            ['Retrofit', 'Een nieuwe schakelaar in een oude kast zetten, als die combinatie is getest'],
          ],
          why: 'Splitsen en begrenzen maken de kortsluiting lichter. Een retrofit maakt juist de kast sterker. De typekeuring is het bewijs dat een kast, oud of nieuw, de stroom echt aankan.',
        },
      ],
      practice: [
        {
          q: 'Een kortsluiting in een onderstation kan te zwaar worden voor de schakelinstallaties (schakelkasten). Er zijn vier oplossingen. Zet ze van goedkoop naar duur.',
          kind: 'order',
          items: [
            'Het station in twee helften laten werken door één schakelaar open te zetten',
            'Een spoel inbouwen die de stroom afremt',
            'Een speciaal apparaat inbouwen dat een kortsluiting in milliseconden afknijpt',
            'Alle schakelkasten vervangen door sterkere',
          ],
          why: 'Railsplitsing, de eerste oplossing, kost alleen een handeling, al heb je daarna minder reserve. Een smoorspoel is een gewoon onderdeel, een kortsluitstroombegrenzer (het snelle apparaat) een bijzonder. Alles vervangen kost het meest: nieuwe kasten, werk en tijd.',
        },
      ],
      situation: {
        scene: 'Je zit bij Enexis in een overleg over een nieuwe locatie met een batterij van 20 MW en gasmotoren naast een ouder bedrijventerrein. De aansluitstudie zegt dat het kortsluitvermogen in het onderstation van het terrein stijgt van 17 naar 21 kA. De projectleider zegt: “Dat lossen de beveiligingsengineers wel op.”',
        ask: 'Wat vraag je?',
        model: 'Welke installaties in dat onderstation en bij de klanten erachter hebben een waarde onder 21 kA? Beveiligingsinstellingen repareren geen installatie die de fout niet aankan. Welke maatregel is gepland: de rail splitsen, een begrenzer of een nieuwe installatie, en op welke termijn? Wie informeert de klanten wier eigen installatie te licht wordt, en wie betaalt wat?',
        rubric: [
          'Scheidt een probleem met de waarde van een probleem met instellingen',
          'Vraagt welke installaties onder het nieuwe kortsluitvermogen vallen, ook bij klanten',
          'Vraagt naar de gekozen maatregel, de termijn en wie betaalt',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom een nieuwe generator de installatie van een buurman onveilig kan maken, en wat de opties zijn.',
      terms: [
        { term: 'Typekeuring', def: 'Een beproeving in een hoogvermogenlaboratorium op volle waarden die een ontwerp bewijst.' },
        { term: 'Railsplitsing', def: 'De railkoppeling openen zodat elke helft door minder bronnen gevoed wordt en het kortsluitvermogen daalt.' },
        { term: 'Kortsluitstroombegrenzer', def: 'Een apparaat dat een foutstroom in de eerste milliseconden afkapt, voordat hij zijn piek bereikt.' },
        { term: 'Retrofit', def: 'Een nieuwe schakelaar in een bestaande kast plaatsen, alleen toegestaan als een typekeuring de combinatie dekt.' },
      ],
    },
    {
      id: 'eng.switchgear.installations',
      gist: 'SF6 isoleert uitstekend maar is een sterk broeikasgas, dus nieuwe MS-installaties tot 24 kV mogen er vanaf 2026 geen meer gebruiken.',
      title: 'MS-installaties en RMU’s',
      pre: [
        {
          q: 'In veel schakelinstallaties (schakelkasten) zit SF6, een gas dat stroom goed tegenhoudt. Lekt er één kilo weg, dan warmt dat het klimaat op. Met hoeveel kilo CO2 kun je dat ongeveer vergelijken?',
          options: ['Zo’n 2 kilo CO2', 'Zo’n 23.000 kilo CO2', 'Zo’n 100 kilo CO2', '0 kilo: SF6 is geen broeikasgas'],
          answer: 'Zo’n 23.000 kilo CO2',
          why: 'Eén kilo SF6 weegt voor het klimaat even zwaar als ruim 23 ton CO2. Daarom telt ook een klein lek. Van de gassen die de industrie veel gebruikt, is het een van de sterkste broeikasgassen.',
        },
      ],
      parts: [
        {
          id: 'fields',
          title: 'Velden, AIS en GIS',
          pictures: [{ id: 'eng.switchgear.installations.airgas', alt: "Tabel met luchtgeïsoleerde installaties (AIS), groot met lucht, en gasgeïsoleerde installaties (GIS), veel compacter met een gesloten tank met SF6." }],
          teach: [
            'In een onderstation is de MS-installatie een rij stalen kasten. Elke kast is een veld (panel), één per uitgaande kabel of transformator, met een vermogensschakelaar, meettransformatoren die stroom en spanning terugschalen, en een beveiligingsrelais.\n\nOudere luchtgeïsoleerde installaties (AIS) zijn groot: de lucht tussen de spanningvoerende delen isoleert, dus die hebben afstand nodig. Gasgeïsoleerde installaties (GIS) zetten de spanningvoerende delen in een gesloten tank met SF6, een isolerend gas, en zijn daardoor veel compacter.',
          ],
          why: [
            'Lucht houdt spanning maar over een bepaalde afstand tegen; daarna slaat er een vonk over. SF6 houdt veel meer spanning tegen over dezelfde afstand. In een gesloten tank met SF6 mogen de spanningvoerende delen dus dichter bij elkaar zitten.',
          ],
          simpler: [
            'Denk aan kunstwerken in een museum. Zonder afscherming moet je veel afstand houden. Achter glazen vitrines kan alles dicht bij elkaar staan. Een gasgeïsoleerde installatie zet de spanningvoerende delen als het ware in zo’n vitrine, en is daardoor veel compacter.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rmu',
          title: 'De RMU in het netstation',
          pictures: [{ id: 'eng.switchgear.installations.rmu', alt: "Een RMU bestaat uit twee kabelvelden voor de ring en één transformatorveld." }],
          teach: [
            'In een netstation is het MS-deel meestal een RMU, een ring main unit: één compact blok met twee kabelvelden voor de ring en één transformatorveld. Veel RMU’s van de afgelopen decennia zijn met SF6 geïsoleerd.\n\nOudere types staan nog in heel veel Nederlandse netstations, zoals de Magnefix, die met vaste kunsthars geïsoleerd is in plaats van gas. Voor sommige oudere types hebben netbeheerders extra regels over hoe en wanneer ze bediend mogen worden.',
          ],
          why: [
            'Een netstation heeft weinig ruimte en niemand die er dagelijks werkt. Eén gesloten blok met alle benodigde velden is klein, standaard en snel te plaatsen. Daarom is de RMU de standaard geworden in de ring.',
          ],
          simpler: [
            'Denk aan een kampeerkeuken in een camper. Alles wat je nodig hebt zit in één compact blok dat je op zijn plek schuift. Een RMU is zo’n blok: de aansluitingen voor de ring en voor de transformator zitten samen in één kast in een klein station.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sf6',
          title: 'SF6 en de F-gassenregel',
          teach: [
            'SF6 isoleert en dooft vlambogen extreem goed, maar het is een van de sterkste broeikasgassen die veel gebruikt worden: zo’n 23.500 keer CO2 per kilo. Door de Europese F-gassenverordening (2024/573) mogen nieuwe MS-installaties tot 24 kV vanaf 2026 niet meer met F-gassen zoals SF6 in bedrijf komen, en tot 52 kV vanaf 2030.\n\nDe alternatieven onderbreken de boog in een vacuümschakelbuis, een gesloten buis met vacuüm erin, en isoleren met droge lucht of vaste materialen.',
          ],
          why: [
            'SF6 is een heel stabiel gas dat in de lucht nauwelijks afbreekt en veel warmte vasthoudt. Een kilo die ontsnapt, werkt daardoor eeuwenlang als broeikasgas, dus een paar kilo telt al zwaar.',
          ],
          whyMore: [
            'Dezelfde eigenschap maakt SF6 een goed isolatiegas: de moleculen vangen vrije elektronen weg, waardoor een vonk of boog zich niet kan opbouwen en snel dooft. Het gas reageert verder met bijna niets, dus het is ook rustig voor de contacten.',
          ],
          simpler: [
            'Denk aan een deken om je heen. Hoe dikker hij is, hoe meer warmte hij binnenhoudt. SF6 is een bijzonder dikke deken voor de aarde, en wat ontsnapt blijft heel lang liggen. Daarom telt een kleine hoeveelheid van dit gas zwaarder dan het gewicht doet vermoeden.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder heeft 20.000 RMU’s met SF6, elk met zo’n 1,5 kg gas: 30 ton SF6. Lekt er 0,1% per jaar, dan is dat 30 kg gas, met een klimaateffect van zo’n 705.000 kg CO2-equivalent: ruwweg 700 ton per jaar.\n\nVanaf 2026 moeten nieuwe RMU’s tot 24 kV vrij zijn van F-gassen. De netbeheerder past zijn standaard netstationontwerp aan naar een RMU met vacuüm en droge lucht, schoolt de monteurs om op de nieuwe bedieningsstappen, en heeft een plan om SF6 uit vervangen installaties veilig in te zamelen.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'arc',
          title: 'Blindschema en interne boog',
          teach: [
            'Ter plaatse zie je een blindschema (mimic diagram) op de voorkant van de installatie: een lijntekening van het circuit met standaanwijzers die laten zien welke schakelaar open, dicht of geaard is. Een drukmeter laat zien of het gas er nog in zit. Vergrendelingen en hangsloten blokkeren veel verkeerde handelingen, maar meten geen spanning.\n\nHet grootste risico is een interne boog, een fout binnen in de kast. Goede installaties zijn daarop beproefd (internal arc classification), zodat de klap weg van de bediener wordt afgevoerd.',
          ],
          why: [
            'In een gesloten kast heeft de boog nergens heen: de hitte zet het gas razendsnel onder druk. Zonder uitweg kan de kast openbarsten. Een geteste installatie leidt die druk langs een bekende route, weg van de bediener.',
          ],
          simpler: [
            'Denk aan een snelkookpan. De stoom kan er niet uit, dus de druk loopt op. Daarom heeft de pan een ventiel dat de stoom op een veilige plek naar buiten laat. Een geteste installatie voert de klap van een interne boog zo af, weg van de bediener.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'practice',
          title: 'Een installatie staat tientallen jaren',
          teach: [
            'Keuzes voor installaties zijn langjarig: een installatie staat er 30 tot 50 jaar. Daarom zijn ze een groot onderwerp in standaardisatie, inkoop en veiligheid. Experts discussiëren of SF6-vrije installaties zich in de praktijk al bewezen hebben; netbeheerders antwoorden dat de wet weinig ruimte laat.\n\nEen scherpe vraag als iemand het over “de installatie” heeft: “Welk type is het?” Het antwoord vertelt je hoe hij bediend, onderhouden en vervangen wordt.',
          ],
          why: [
            'Een installatie is duur om te vervangen en moet decennia meegaan. Een keuze nu legt dus vast hoe er 30 tot 50 jaar wordt bediend, onderhouden en vervangen, en dat is moeilijk terug te draaien.',
          ],
          simpler: [
            'Denk aan een tegelvloer die je laat leggen. Is hij gelegd, dan ligt hij er heel lang, en de tegels en het patroon dat je nu kiest bepalen hoe je er later mee leeft, schoonmaakt en repareert. Zo bepaalt het type installatie hoe je er jarenlang mee werkt.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Nieuwe stations worden vanaf nu SF6-vrij. Zelfde maat, andere bediening, dus iedereen gaat op cursus.”',
      recall: [
        {
          q: 'Netbeheerders kochten jarenlang schakelinstallaties (schakelkasten) met het gas SF6, hoewel het heel slecht is voor het klimaat. Een inkoper vraagt waarom. Wat was het voordeel?',
          options: ['Het gas is lichter dan lucht, dus een lek is ongevaarlijk voor mensen', 'Het gas houdt stroom veel beter tegen dan lucht, dus de kast kan klein zijn', 'Het gas valt in de lucht snel uit elkaar, dus het leek onschuldig', 'Het gas was wettelijk verplicht, dus er was geen keuze'],
          answer: 'Het gas houdt stroom veel beter tegen dan lucht, dus de kast kan klein zijn',
          why: 'In lucht moeten delen onder spanning ver uit elkaar staan, anders slaat de stroom over. In SF6 kan dat veel dichter bij elkaar. Ook dooft het gas een vlamboog (een vonk die blijft staan) tussen de contacten goed. De ruimte in een netstation (transformatorhuisje) is klein, dus dat telde.',
        },
        {
          q: 'Een stroomkabel loopt langs alle netstations (transformatorhuisjes) in een wijk: hij komt een station in en gaat er weer uit. In het station maakt een transformator er 400 volt van. Welke drie schakelaars heb je daar minstens nodig?',
          hint: 'Volg de stroom: waar komt hij het station in, waar gaat hij eruit, en waar gaat hij naar de straat?',
          options: ['Drie voor de straat: één per kabel naar de huizen', 'Eén voor de transformator en twee voor de huizen', 'Twee voor de kabel en één voor de transformator', 'Eén voor de kabel en twee voor twee transformatoren'],
          answer: 'Twee voor de kabel en één voor de transformator',
          why: 'Zo kun je elk deel apart uitzetten. Werk je aan de transformator, dan loopt de stroom door de kabel gewoon door naar het volgende station. Zo’n compact blok met drie schakelaars heet een RMU (ring main unit).',
        },
        {
          lintOk: 'Dat nieuwere techniek ook goedkoper is, is een gewone gok; de les noemt de compacte bouw als voordeel.',
          q: 'Een netbeheerder moet een onderstation bouwen op een krap stuk grond in de stad. Hij kan schakelinstallaties (schakelkasten) kiezen met lucht erin of met een isolerend gas. Waarom helpt het gas hier?',
          hint: 'Bedenk wat voorkomt dat delen onder spanning overslaan, en wat er verandert als dat materiaal beter wordt.',
          options: ['Dan kunnen de delen onder spanning dichter bij elkaar', 'Dan kost een schakelkast in de winkel minder geld', 'Dan kunnen de schakelaars een zwaardere kortsluiting stoppen', 'Dan kan een monteur de schakelkast makkelijker openmaken'],
          answer: 'Dan kunnen de delen onder spanning dichter bij elkaar',
          why: 'Het gas houdt stroom beter tegen dan lucht, dus de kast wordt veel kleiner. Hoe zwaar een kortsluiting mag zijn, hangt af van de schakelaar. En een gesloten tank met gas maak je juist minder makkelijk open.',
        },
        {
          q: 'In schakelinstallaties (schakelkasten) hield het gas SF6 de stroom tegen en doofde het soms ook de vlamboog (een vonk die blijft staan) die bij het schakelen ontstaat. Voor nieuwe kasten in het middenspanningsnet mag dat gas bijna niet meer. Wat gebruiken fabrikanten nu?',
          options: ['Een kast vol olie, voor allebei die taken', 'Een hogere spanning, zodat er minder stroom door de contacten loopt', 'Een ander sterk broeikasgas, onder druk in een gesloten tank', 'Een buis zonder lucht voor de boog, en droge lucht of kunststof eromheen'],
          answer: 'Een buis zonder lucht voor de boog, en droge lucht of kunststof eromheen',
          why: 'Voor elke taak is er nu iets anders. In een vacuümschakelbuis dooft de boog vanzelf snel. Droge lucht of vast materiaal houdt de delen onder spanning gescheiden. Geen van beide warmt het klimaat op zoals SF6.',
        },
        {
          q: 'Een monteur laat je zien wat er in een netstation (transformatorhuisje) staat om stroom te schakelen. Hij gebruikt vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Veld', 'Eén kast in de rij, voor één kabel of één transformator'],
            ['RMU', 'Klein blok met drie schakelaars: kabel erin, kabel eruit en transformator'],
            ['SF6', 'Gas dat stroom goed tegenhoudt, maar het klimaat heel sterk opwarmt'],
            ['Vacuümschakelbuis', 'Gesloten buis zonder lucht, waarin de vlamboog bij het schakelen dooft'],
          ],
          why: 'Een onderstation heeft een hele rij kasten naast elkaar. In een station is daar geen plaats voor, dus zit alles in één klein blok. De buis zonder lucht vervangt nu het gas dat de vlamboog (een vonk die blijft staan) doofde.',
        },
        {
          q: 'Je staat voor een gesloten kast met schakelaars voor 10.000 volt. Wat is het grootste gevaar voor jou, en waarop is een goede kast daarom getest?',
          options: ['De kast wordt te warm door veel stroom; getest met een dag volle belasting', 'Er lekt gas uit de kast; getest met een proef onder hoge druk', 'Binnen ontstaat een vlamboog met een harde klap; getest of die klap van jou weg gaat', 'Er komt vocht in de kast; getest door er water op te sproeien'],
          answer: 'Binnen ontstaat een vlamboog met een harde klap; getest of die klap van jou weg gaat',
          why: 'Ontstaat er in de kast een vlamboog (een vonk die blijft staan), dan wordt de lucht in één klap gloeiend heet. Zonder uitweg vliegt de deur eraf. Een geteste kast leidt de druk en het hete gas weg van de plek waar je staat. Dat staat op de typeplaat als interne-boogklasse.',
        },
      ],
      practice: [
        {
          q: 'Je staat met een monteur voor een schakelinstallatie (schakelkast) en kijkt naar de voorkant. Wat kun je daar meestal zien, zonder iets open te maken? Kies alle juiste.',
          kind: 'all',
          options: ['Een tekening met wijzers (blindschema): is de schakelaar open, dicht of met aarde verbonden', 'Een kaart waarop staat waar de kabels in de straat liggen', 'Een meter die laat zien of het gas nog in de kast zit', 'Vergrendelingen (sloten) die een verkeerde handeling tegenhouden', 'Een scherm met de temperatuur in de kast'],
          answers: ['Een tekening met wijzers (blindschema): is de schakelaar open, dicht of met aarde verbonden', 'Een meter die laat zien of het gas nog in de kast zit', 'Vergrendelingen (sloten) die een verkeerde handeling tegenhouden'],
          why: 'De voorkant laat zien in welke stand de kast staat en houdt veel fouten tegen. Maar let op: of een kabel spanningsloos is, weten die wijzers en sloten niet. Dat moet je altijd meten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project voor de uitrol van een nieuwe SF6-vrije RMU. De planning gaat ervan uit dat monteurs hem vanaf dag één kunnen bedienen, “want een schakelaar is een schakelaar”.',
        ask: 'Wat vraag je?',
        model: 'Zijn de bedieningsstappen hetzelfde als bij de huidige RMU’s, inclusief aarden en vergrendelingen? Als ze verschillen, hebben monteurs een training en aangepaste werkinstructies nodig voordat de eerste in bedrijf gaat, en twee types door elkaar in één ring geeft extra risico. Wanneer staat de training gepland, en wie tekent af dat de instructies klaar zijn?',
        rubric: [
          'Vraagt of de bedieningsstappen verschillen van het huidige type',
          'Koppelt een nieuw type aan training en werkinstructies',
          'Vraagt wie verantwoordelijk is voor de gereedheid vóór ingebruikname',
        ],
      },
      sayIt: 'Leg een duurzaamheidsmanager in 60 seconden uit waarom SF6 ertoe doet voor netbeheerders en wat ervoor in de plaats komt.',
      terms: [
        { term: 'Veld', def: 'Eén kast in een installatie, voor één kabel of transformator.' },
        { term: 'Luchtgeïsoleerde installatie', def: 'AIS: lucht tussen de spanningvoerende delen isoleert; groot.' },
        { term: 'Gasgeïsoleerde installatie', def: 'GIS: spanningvoerende delen in een gesloten tank met isolerend gas; compact.' },
        { term: 'RMU', def: 'Ring main unit: compacte MS-installatie in een netstation met twee ringvelden en een transformatorveld.' },
        { term: 'SF6', def: 'Isolatiegas met een heel sterk broeikaseffect, dat wordt uitgefaseerd in nieuwe MS-installaties.' },
        { term: 'Vacuümschakelbuis', def: 'Gesloten buis met vacuüm waarin de contacten openen en de boog dooft.' },
      ],
    },
    {
      id: 'eng.switchgear.automation',
      gist: 'Kortsluitverklikkers en afstandsbediende schakelaars op een paar sleutelstations per ring kunnen de uitval voor de meeste klanten van een à twee uur tot minuten inkorten.',
      film: 'eng.switchgear.automation',
      title: 'Distributieautomatisering',
      pre: [
        {
          lintOk: 'Wachten op de reparatie is wat wie de ring niet kent verwacht; de voeding kan van de andere kant komen.',
          q: 'Een kabel gaat stuk en een wijk zit zonder stroom. Vroeger reed een monteur langs de netstations (transformatorhuisjes) om te schakelen: dat duurde één à twee uur. Nu kan de bedrijfsvoerder in een paar stations op afstand schakelen. Hoelang wachten de meeste huizen nu?',
          options: ['Zo’n dag, want de kabel moet eerst worden gerepareerd', 'Een paar minuten, want er hoeft niemand heen te rijden', 'Even lang, want de monteur moet het nog bevestigen', 'Een half uur, want de bedrijfsvoerder moet erheen'],
          answer: 'Een paar minuten, want er hoeft niemand heen te rijden',
          why: 'De bedrijfsvoerder schakelt het kapotte stuk los en geeft de rest stroom vanaf de andere kant. De huizen aan het kapotte stuk wachten langer: daar moet nog iemand komen.',
        },
      ],
      parts: [
        {
          id: 'remote',
          title: 'Bediening op afstand',
          teach: [
            'Zonder automatisering rijdt een monteur van station naar station, leest de verklikkers af en schakelt met de hand: één à twee uur zonder stroom voor de meeste klanten.\n\nDistributieautomatisering betekent bediening op afstand en bewaking van het MS-net. Een aantal netstations krijgt een afstandsbediende schakelaar: een lastscheider met motoraandrijving die het bedrijfsvoeringscentrum (control room) via een communicatieverbinding open en dicht kan zetten. De bedrijfsvoerder ziet waar de fout zit en schakelt in minuten.',
          ],
          why: [
            'Een schakelaar met motor kan door een signaal worden bediend, zonder dat iemand ernaartoe hoeft. De bedrijfsvoerder ziet via de verbinding waar de fout zit en stuurt de opdracht binnen minuten, terwijl een monteur eerst moet rijden.',
          ],
          simpler: [
            'Denk aan een slagboom bij een parkeerterrein. Zonder afstandsbediening moet iemand erheen lopen om hem te openen. Met een knop in het kantoor gaat hij meteen open. Zo scheelt het ook bij netstations: de bedrijfsvoerder schakelt vanuit het centrum, zonder rit.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'indicators',
          title: 'Kortsluitverklikkers',
          teach: [
            'Een kortsluitverklikker gaat branden of geeft een signaal als er foutstroom langs is gekomen. Foutstroom loopt van de bron naar de fout en niet verder, dus de fout zit tussen de laatste verklikker die hem zag en de eerste die niks zag.\n\nVerklikkers die naar het bedrijfsvoeringscentrum melden, besparen de rit om ze af te lezen. Ook zonder schakelen op afstand scheelt dat alleen al veel minuten. Hoe het bedrijfsvoeringscentrum de hele storing afhandelt, staat in Netbedrijf en assetmanagement.',
          ],
          why: [
            'Foutstroom loopt van de bron naar de fout en gaat niet verder. Elke verklikker langs de ring ziet die stroom wel of niet. De grens tussen “gezien” en “niet gezien” wijst zo de plek van de fout aan.',
          ],
          simpler: [
            'Denk aan natte voetafdrukken in een gang. Ze lopen tot de plek waar iemand is gestopt. Loop je het spoor na, dan zie je waar het ophoudt. Verklikkers laten zo zien tot waar de foutstroom is gekomen, en dus tussen welke stations de fout zit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'selfheal',
          title: 'De zelfherstellende ring',
          teach: [
            'Een zelfherstellende ring gaat een stap verder: het systeem vindt de fout, opent de schakelaars eromheen en sluit het openpunt, helemaal zelf, vaak binnen een minuut. Dat vraagt betrouwbare communicatie, kloppende netdata en goed geteste logica, dus netbeheerders voeren het stap voor stap in.\n\nExperts discussiëren over vertrouwen: sommige bedrijfsvoeringscentra willen dat een bedrijfsvoerder elke stap bevestigt; andere laten de logica zijn gang gaan.',
          ],
          why: [
            'Het systeem volgt dezelfde stappen als een bedrijfsvoerder, maar als vaste regels en zonder te wachten op een mens. Uit de meldingen van de verklikkers weet het waar de fout zit, dus het kan direct de juiste schakelaars bedienen.',
          ],
          simpler: [
            'Denk aan een automatische piloot. Hij ziet zelf dat er iets afwijkt en stuurt meteen bij, zonder dat iemand ingrijpt. Een zelfherstellende ring doet dat bij een storing: hij vindt de fout, schakelt eromheen en zet de stroom weer aan. Daarom bouw je het stap voor stap op.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'keystations',
          title: 'Sleutelstations en businesscase',
          teach: [
            'Elk netstation automatiseren is te duur. Netbeheerders kiezen per ring een paar sleutelstations, vaak twee of drie, waar een afstandsbediende schakelaar de ring in stukken verdeelt.\n\nDat is een businesscase: kosten per station tegenover minder klantminuten, het aantal klanten zonder stroom maal de minuten dat ze zonder zitten, en minder rijden. Een Nederlandse klant zit gemiddeld zo’n 20 tot 25 minuten per jaar zonder stroom door onvoorziene storingen (in 2025 zo’n 23: 23,4, Netbeheer Nederland), en de toezichthouder koppelt een deel van de inkomsten van netbeheerders aan kwaliteit.',
          ],
          why: [
            'Elk extra station verdeelt de ring in kleinere stukken, maar de winst per station wordt steeds kleiner terwijl de kosten gelijk blijven. De meeste klantminuten zijn al bespaard met schakelaars op de juiste plekken.',
          ],
          simpler: [
            'Denk aan een lange wandelroute met rustbankjes. De bankjes op de goede plekken helpen het meest, want zonder hen is elk stuk veel te lang. Elk extra bankje helpt minder en kost evenveel. Zo kiest een netbeheerder sleutelstations op de plekken waar ze het meeste opleveren.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ring voedt 1.200 klanten. Zonder automatisering zitten ze allemaal 90 minuten zonder stroom: samen 108.000 klantminuten. Met afstandsbediende schakelaars in twee sleutelstations schakelt het bedrijfsvoeringscentrum het defecte stuk in 3 minuten vrij: 1.000 klanten zijn na 3 minuten terug en 200 blijven 90 minuten zonder.\n\nDat zijn 3.000 klantminuten voor de eersten en 18.000 voor de rest: samen 21.000 klantminuten, zo’n 80% minder, met twee aangepaste netstations.',
          },
          ask: ['r2'],
        },
        {
          id: 'practice',
          title: 'Wat er ter plaatse misgaat',
          teach: [
            'Ter plaatse zie je in het station een kastje met een modem, een accu en de motoraandrijving op de schakelaar.\n\nTypische fouten: accu’s die leeg zijn als het erop aankomt, communicatie die wegvalt tijdens een storm, netdata die niet kloppen met de werkelijkheid. Een scherpe vraag: “Welke ringen veroorzaken de meeste klantminuten, en waar helpt één afstandsbediende schakelaar het meest?”',
          ],
          why: [
            'Afstandsbediening hangt aan een keten van delen: communicatie, voeding en motor. Valt één schakel stil, dan werkt het niet, juist bij een storm of storing, wanneer je het nodig hebt.',
          ],
          simpler: [
            'Denk aan een rookmelder. Hij werkt alleen als zijn batterij vol is, en je merkt pas dat hij leeg was als er brand is. Zo gaat het met een station op afstand: de accu, de modem en de motor moeten werken op het moment dat het nodig is.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De verklikkers zeggen tussen 6 en 7. Ik heb het op afstand vrijgeschakeld, de meesten zijn terug.”',
      recall: [
        {
          q: 'Een stroomkabel is kapot. Op afstand is een deel van de huizen weer aangezet; de rest zit nog zonder stroom. Een planner wil de monteurs daarom afzeggen. Wat zeg je?',
          options: ['Goed idee: de meeste huizen hebben stroom, dus de kabel kan zo blijven', 'Niet doen: de andere netstations schakel je met de hand, en de kabel moet gemaakt worden', 'Goed idee: de andere netstations zet je straks ook op afstand aan', 'Niet doen: schakelen op afstand houdt maar kort, dus de monteurs moeten het vastzetten'],
          answer: 'Niet doen: de andere netstations schakel je met de hand, en de kabel moet gemaakt worden',
          why: 'Op afstand schakelen kan alleen in netstations (transformatorhuisjes) met een motor op de schakelaar. In de andere moet een monteur het met de hand doen. En zolang de kabel stuk is, is er geen reserve als er nog iets misgaat.',
        },
        {
          q: 'Een kabel met tien transformatorhuisjes heeft kortsluiting. In elk huisje brandt een lampje als er een heel grote stroom langskwam. In huisje 1 tot en met 5 brandt het, in 6 tot en met 10 niet. Waar zoek je?',
          options: ['In huisje 1, waar het eerste lampje brandt', 'In huisje 10, aan het eind van de kabel', 'In de kabel tussen huisje 5 en huisje 6', 'In de kabel tussen huisje 1 en huisje 5'],
          answer: 'In de kabel tussen huisje 5 en huisje 6',
          why: 'De grote stroom loopt van het onderstation naar de kortsluiting en niet verder. Tot en met huisje 5 kwam hij langs, bij 6 niet meer. Zo hoeft de monteur niet elk huisje na te lopen. Zo’n lampje heet een kortsluitverklikker, en zo’n huisje een netstation.',
        },
        {
          lintOk: 'Afstand klinkt als de reden om iets op afstand te bedienen; het gaat om plekken die de ring goed verdelen.',
          q: 'Aan één stroomkabel hangen twintig netstations (transformatorhuisjes). De netbeheerder maakt er maar drie geschikt om op afstand te schakelen. Waarom niet alle twintig?',
          options: ['De andere stations moeten daarvoor eerst een nieuwe kabel krijgen', 'Op afstand schakelen werkt het best in stations ver van het onderstation', 'Een kortsluitverklikker in de andere doet al hetzelfde werk', 'Drie goed gekozen stations geven al bijna al het voordeel'],
          answer: 'Drie goed gekozen stations geven al bijna al het voordeel',
          why: 'Met drie schakelpunten knip je de kabel al in stukken, zodat de meeste huizen snel weer stroom krijgen. Een vierde of vijfde scheelt steeds minder tijd, maar kost evenveel geld. Een kortsluitverklikker wijst de fout aan, maar schakelt niets.',
        },
        {
          lintOk: 'Relais en ringlogica worden vaak verward: de logica schakelt na de beveiliging, zij vervangt die niet.',
          q: 'Een netbeheerder heeft een stroomkabel die zichzelf “herstelt” na een kortsluiting. Een klant denkt dat de kabel zich vanzelf repareert. Wat doet het systeem echt?',
          hint: 'Schakelen kan op afstand. Kan een gat in een kabel ook op afstand dicht?',
          options: ['Het schakelt het kapotte stuk los en geeft de rest stroom, vaak binnen een minuut', 'Het maakt het kapotte stuk kabel weer heel, zonder dat er een monteur komt', 'Het zet kabels die te warm worden uit voordat ze kapotgaan', 'Het belt een monteur en stuurt hem naar het kapotte stuk'],
          answer: 'Het schakelt het kapotte stuk los en geeft de rest stroom, vaak binnen een minuut',
          why: 'Zo’n zelfherstellende ring doet het schakelwerk dat anders een bedrijfsvoerder doet: hij zoekt de fout, zet de schakelaars eromheen open en voedt de rest vanaf de andere kant. De kabel zelf moet een monteur nog gewoon repareren.',
        },
        {
          q: 'Een netbeheerder wil dat huizen na een kabelstoring sneller weer stroom hebben. In het plan staan vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Afstandsbediende schakelaar', 'Schakelaar met een motor, die je vanuit de controlekamer bedient'],
            ['Kortsluitverklikker', 'Lampje of melding: hier kwam een heel grote stroom langs'],
            ['Zelfherstellende ring', 'Kabel waarvan het kapotte stuk vanzelf wordt losgeschakeld'],
            ['Klantminuten', 'Aantal klanten zonder stroom, maal de minuten dat het duurt'],
          ],
          why: 'De eerste drie maken de storing korter. Met klantminuten meet je of dat lukt: 1.000 huizen die 10 minuten wachten, zijn 10.000 klantminuten.',
        },
      ],
      practice: [
        {
          q: 'Een stroomkabel kan van twee kanten stroom krijgen; normaal staat in het midden één schakelaar open: het openpunt. Nu ontstaat er kortsluiting. Een automatisch systeem lost het op. In welke volgorde?',
          kind: 'order',
          items: [
            'Het zoekt in welk stuk de kortsluiting zit',
            'Het zet de schakelaars aan beide kanten van dat stuk open',
            'Het sluit de schakelaar in het midden, zodat de rest stroom krijgt',
          ],
          why: 'Sluit het systeem de middelste schakelaar te vroeg, dan voedt het de kortsluiting opnieuw en valt ook de goede helft uit. Daarom gaat eerst het kapotte stuk ertussenuit.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Het team wil volgend jaar in 500 netstations afstandsbediende schakelaars plaatsen, gekozen “waar het inbouwen het makkelijkst is”.',
        ask: 'Wat vraag je over de selectie?',
        model: 'Welke ringen veroorzaken nu de meeste klantminuten, en waar in die ringen zou een schakelpunt ze het best opdelen? Makkelijk inbouwen is fijn, maar het voordeel zit in ringen met veel klanten, veel storingen en lange reistijden. Kunnen we de kandidaten rangschikken op verwachte bespaarde klantminuten per euro, en daarna checken of inbouwen kan?',
        rubric: [
          'Vraagt om storingsdata per ring',
          'Koppelt de keuze aan klanten, storingsfrequentie en reistijd',
          'Stelt voor te rangschikken op voordeel per euro vóór inbouwgemak',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit waarom een paar afstandsbediende schakelaars in het MS-net de storingsduur zo sterk kunnen verkorten.',
      terms: [
        { term: 'Distributieautomatisering', def: 'Bediening op afstand en bewaking van het MS-net.' },
        { term: 'Afstandsbediende schakelaar', def: 'Lastscheider met motoraandrijving die het bedrijfsvoeringscentrum via een communicatieverbinding open en dicht zet.' },
        { term: 'Kortsluitverklikker', def: 'Indicator die laat zien of meldt dat er foutstroom langs is gekomen.' },
        { term: 'Zelfherstellende ring', def: 'Een ring die fouten automatisch vindt, scheidt en herstelt.' },
        { term: 'Klantminuten', def: 'Aantal klanten zonder stroom × minuten zonder stroom.' },
      ],
    },
    {
      id: 'eng.switchgear.substation',
      gist: 'Beveiliging hangt aan de stationsbatterij en een ononderbroken uitschakelcircuit; zijn die stil kapot, dan legt een fout een hele railsectie plat.',
      title: 'In het onderstation: rails, koppelingen en de batterij',
      pre: [
        {
          q: 'Door een storm is een onderstation zelf zonder gewone netstroom. Een uur later ontstaat er kortsluiting op een kabel. De vermogensschakelaar van die kabel gaat toch vanzelf open. Waar komt de energie voor het signaal vandaan?',
          options: ['Uit de kortsluiting: de grote stroom duwt de schakelaar open', 'Uit een batterij in het station, die voor zulke momenten klaarstaat', 'Van een monteur, die met een aggregaat naar het station rijdt', 'Van de zonnepanelen op de huizen, die stroom terugsturen'],
          answer: 'Uit een batterij in het station, die voor zulke momenten klaarstaat',
          why: 'Juist bij een storing valt de gewone stroom vaak weg. Daarom werken de relais (meetkastjes) en de spoelen die de schakelaars openen (uitschakelspoelen) op een eigen batterij. Die staat altijd geladen klaar.',
        },
      ],
      parts: [
        {
          id: 'rails',
          title: 'Rails en inkomende velden',
          teach: [
            'Een HS/MS-onderstation transformeert hoogspanning, bijvoorbeeld 150 kV, naar 10 of 20 kV voor de MS-velden. Het hart aan de MS-kant is de rail (busbar): de dikke geleider in een station waar alle inkomende en uitgaande circuits op aansluiten.\n\nTransformatoren voeden de rail via hun eigen schakelaar, het inkomende veld (incomer); elke uitgaande kabel vertrekt via zijn eigen veld. Een groot station heeft zijn rail in secties, zodat één fout of één klus niet alles platlegt.',
          ],
          why: [
            'Een rail is één elektrisch punt: een fout op de rail raakt alles wat eraan hangt. Door de rail in secties te verdelen blijft een fout of een werkklus beperkt tot één sectie.',
          ],
          simpler: [
            'Denk aan een stekkerdoos waar alles aan hangt. Valt hij uit, dan valt alles uit. Met losse stekkerdozen in verschillende kamers raakt een storing maar een deel van de apparaten. Zo beperken de secties van een rail de gevolgen van een fout of van onderhoud.',
          ],
          ask: ['r5'],
        },
        {
          id: 'couplers',
          title: 'Railkoppeling en schakelstation',
          model: { id: 'eng.switchgear.substation.couplers', after: 0 },
          teach: [
            'Twee secties zijn verbonden met een railkoppeling (bus coupler): een veld met een schakelaar dat ze verbindt of scheidt. Open heeft elke sectie zijn eigen transformator, wat het kortsluitvermogen laag houdt. Dicht delen beide transformatoren de belasting, en valt er één uit, dan gaat de ander door.\n\nSommige stations hebben een dubbel railsysteem (double busbar): twee parallelle rails, zodat je elk veld kunt omzetten, voor onderhoud zonder stroomonderbreking. Tussen onderstation en ring hebben sommige netbeheerders een schakelstation (switching station): een station met alleen MS en vermogensschakelaars, dat lange strengen opknipt.',
          ],
          why: [
            'Met de koppeling open staan twee secties los van elkaar, elk met eigen bronnen. Met de koppeling dicht zijn ze één elektrisch geheel. Dat deelt belasting en reserve, maar ook de foutstroom.',
          ],
          simpler: [
            'Denk aan twee zalen met een schuifwand ertussen. Een open railkoppeling is de wand dicht: elke zaal heeft eigen publiek en geluid. Een gesloten koppeling is de wand open: de drukte verdeelt zich over beide zalen, maar het lawaai uit de ene zaal hoor je dan ook in de andere.',
          ],
          ask: ['r1'],
        },
        {
          id: 'battery',
          title: 'De stationsbatterij',
          teach: [
            'Alles wat beveiligt, draait op gelijkspanning uit de stationsbatterij (station battery), vaak 110 V, met een lader aan de wisselspanning. Die voedt de relais, de uitschakelspoelen (trip coils) die de schakelaars openen, en de verbinding voor afstandsbediening. Zo werkt de beveiliging ook als een fout de wisselspanning heeft weggenomen, precies wanneer het nodig is.\n\nDe batterij is berekend op uren ruststroom plus de uitschakelpulsen aan het eind.',
          ],
          why: [
            'Een fout kan de wisselspanning wegnemen, precies als de beveiliging moet werken. Een batterij levert zelf gelijkspanning, ook als het net weg is. Daarom hangt alles wat moet schakelen eraan.',
          ],
          simpler: [
            'Denk aan een zaklamp in de la voor een stroomstoring. Hij werkt juist als het licht uitvalt, omdat hij zijn eigen batterij heeft. De stationsbatterij is zo het eigen reservelicht van de beveiliging: relais en uitschakelspoelen draaien erop als de wisselspanning wegvalt.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'tripcircuit',
          model: { id: 'eng.switchgear.substation.tripcircuit', after: 0 },
          title: 'Het uitschakelcircuit en de faalketen',
          teach: [
            'Een schakelaar opent alleen als zijn uitschakelcircuit, de bedrading van relais naar uitschakelspoel, heel is. Een losse draad of een doorgebrande spoel laat in normaal bedrijf niets zien. Uitschakelcircuitbewaking (trip circuit supervision) stuurt er voortdurend een klein stroompje door en alarmeert als het onderbroken is.\n\nDe faalketen is stil: batterij leeg of uitschakelcircuit kapot, fout op een veld, schakelaar gaat niet open. Dan schakelt de reservebeveiliging hogerop het inkomende veld van de transformator af, en ligt een hele railsectie plat in plaats van één veld.',
          ],
          why: [
            'Een losse draad of doorgebrande spoel breekt de keten zonder dat iets verandert. De bewaking stuurt er daarom steeds een klein stroompje doorheen, en een alarm volgt zodra dat stroompje stopt.',
          ],
          simpler: [
            'Denk aan een slinger kerstlampjes. Een stuk draad dat los zit, merk je pas als je hem aanzet. Met een klein testlampje dat steeds meeloopt, zie je het meteen. Zo werkt bewaking van het uitschakelcircuit: een klein stroompje loopt steeds mee en slaat alarm als het stopt.',
          ],
          example: {
            kind: 'faded',
            text: 'In een 150/10 kV-onderstation wordt een fout op een veld niet afgeschakeld door de schakelaar van dat veld, maar na 1,1 s door het inkomende veld van de transformator: 14 velden en 9.000 klanten zitten 40 minuten zonder stroom. Het gebeurtenissenlog laat een alarm “DC-storing” van de stationsbatterij zien dat drie weken eerder begon en dagelijks in het bedrijfsvoeringscentrum werd bevestigd.',
            ask: 'Wat is er waarschijnlijk gebeurd, en wat vraag je?',
            reveal: 'Waarschijnlijk was de batterij of de voeding ervan te zwak om de schakelaar van het veld uit te schakelen, dus schakelde de reservebeveiliging op het inkomende veld de fout af, later en breder: selectiviteit verloren door het gelijkspanningssysteem, niet door de instellingen.\n\nVraag: waarom is een DC-alarm drie weken bevestigd zonder werkorder? Wie is eigenaar van DC-alarmen, en welke prioriteit krijgen ze? Laten andere stations nu hetzelfde alarm zien? Zit hier uitschakelcircuitbewaking op, en is die aangesloten? En hoe telde het mee in de storingscijfers: 360.000 klantminuten door één stil alarm.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Batterijen en alarmen in de praktijk',
          teach: [
            'Ter plaatse zie je een aparte batterijruimte of -kast, een lader met alarmlampjes, en relais die “uitschakelcircuit gezond” laten zien. Veel netbeheerders testen batterijen jaarlijks met een belastingtest.\n\nTypische fouten: een laderalarm dat al weken aanstaat, batterijen over hun leeftijd, een alarm op het uitschakelcircuit dat is uitgezet omdat het steeds knipperde. Experts discussiëren over dubbele batterijen en spoelen in MS-stations; HS-stations hebben er meestal twee. Een scherpe vraag: “Wanneer is de stationsbatterij voor het laatst belast getest, en wie ziet de alarmen?”',
          ],
          why: [
            'Een alarm van de batterij of het uitschakelcircuit zegt dat de beveiliging niet meer zeker werkt, ook al lijkt alles normaal. Wie het alarm laat staan, blijft zonder zekerheid. Daarom hoort er een eigenaar en prioriteit bij.',
          ],
          simpler: [
            'Denk aan het verhaal van de jongen die steeds “wolf” riep. Niemand schrok nog toen er echt een wolf kwam. Een laderalarm dat weken aanstaat werkt zo: het lijkt gewoon geworden, terwijl het zegt dat de beveiliging niet meer te vertrouwen is.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De schakelaar van het veld kreeg nooit het uitschakelsignaal. De stationsbatterij was op, dus het inkomende veld heeft de hele sectie eruit gegooid.”',
      recall: [
        {
          q: 'In een onderstation staat een batterij die de beveiliging laat werken als de gewone stroom uitvalt. Een nieuw station krijgt er ook een. Waarvoor moet de batterij groot genoeg zijn?',
          hint: 'Vraag je af wat in het station van deze batterij afhangt, en in welke situatie hij nergens hulp van krijgt.',
          options: ['Om de huizen in de wijk na een storing een paar uur stroom te geven', 'Om de beveiliging uren te voeden en daarna nog schakelaars te openen', 'Om één schakelaar te openen, een paar seconden na het uitvallen', 'Om de grote transformator weer op te starten na de storing'],
          answer: 'Om de beveiliging uren te voeden en daarna nog schakelaars te openen',
          why: 'Een storing kan uren duren. Al die tijd gebruiken de relais (meetkastjes) en de verbinding op afstand een beetje stroom. Komt er aan het eind een kortsluiting, dan moet er nog genoeg over zijn om vermogensschakelaars te openen. Een wijk voeden kan zo’n batterij niet.',
        },
        {
          q: 'Een onderstation heeft twee transformatoren, elk voor een eigen helft van de wijk. Tussen de helften zit een schakelaar: de railkoppeling. Die staat nu dicht, dus de helften zijn met elkaar verbonden. Wat gebeurt er als één transformator uitvalt?',
          options: ['Allebei de helften vallen uit, want de railkoppeling geeft de fout door', 'De ene helft valt uit, want de andere transformator heeft een eigen helft', 'De andere transformator voedt dan ook zijn helft van de wijk', 'De batterij van het station neemt het werk over'],
          answer: 'De andere transformator voedt dan ook zijn helft van de wijk',
          why: 'Door de dichte railkoppeling zitten de twee helften aan elkaar vast. Valt er één transformator uit, dan gaat de ander door, als hij genoeg vermogen heeft. Staat de koppeling open, dan valt die helft wel uit. De prijs van dicht: bij een kortsluiting leveren ze allebei stroom, dus die wordt zwaarder.',
        },
        {
          lintOk: 'De koeling van de transformator lijkt ook vitaal bij een storing; zij draait op de gewone voeding, niet op de batterij.',
          q: 'In een onderstation staat een batterij voor als de gewone stroom uitvalt. Wat werkt er op die batterij?',
          hint: 'Welke apparaten moeten het juist doen op het moment dat er iets misgaat?',
          options: ['De relais en spoelen die bij kortsluiting uitschakelen', 'De grote transformator en de ventilatoren die hem koelen', 'De computers op het kantoor van de netbeheerder', 'De meters waarmee klanten hun rekening krijgen'],
          answer: 'De relais en spoelen die bij kortsluiting uitschakelen',
          why: 'Op de batterij zit alles wat bij een storing móét werken: relais (meetkastjes) die de kortsluiting zien, uitschakelspoelen die de vermogensschakelaar openen, en het contact met de controlekamer. De transformator en de computers hebben daarvoor veel te veel stroom nodig of een eigen voeding.',
        },
        {
          lintOk: 'Een verouderde instelling is een echte verborgen fout uit deze module, maar de bewaking kijkt naar de bedrading.',
          q: 'Bij kortsluiting moet een meetkastje (relais) via een draad een grote schakelaar openen. Door die draad loopt dag en nacht een heel klein stroompje. Op een dag gaat er een alarm af, zonder kortsluiting. Wat is er aan de hand?',
          hint: 'Het kleine stroompje loopt niet meer. Wat kan er dan met de draad zijn?',
          options: ['De huizen gebruiken te veel stroom voor de schakelaar', 'De schakelaar is te vaak gebruikt en moet worden vervangen', 'Er komt een kortsluiting aan, en het relais voelt die vooraf', 'De draad is ergens los, dus de schakelaar zou niet opengaan'],
          answer: 'De draad is ergens los, dus de schakelaar zou niet opengaan',
          why: 'Een losse draad merk je anders pas als het misgaat: bij een kortsluiting blijft de schakelaar dan dicht. Het kleine stroompje loopt niet meer, en dat geeft het alarm. Zo kun je de draad op tijd maken. Dit heet uitschakelcircuitbewaking.',
        },
        {
          q: 'Je loopt met een engineer door een groot onderstation. Hij wijst vier dingen aan. Welke uitleg hoort bij welk ding?',
          kind: 'match',
          pairs: [
            ['Rail', 'Dikke metalen geleider waar alle kabels en transformatoren op uitkomen'],
            ['Railkoppeling', 'Schakelaar die twee helften van een station verbindt of scheidt'],
            ['Stationsbatterij', 'Voeding voor de beveiliging als de gewone stroom uitvalt'],
            ['Uitschakelcircuitbewaking', 'Klein stroompje dat alarm geeft als de draad naar een vermogensschakelaar los is'],
          ],
          why: 'De eerste twee gaan over de grote stroom naar de wijk. De laatste twee zorgen dat een schakelaar echt opengaat bij kortsluiting: er moet energie zijn en de draad moet heel zijn.',
        },
        {
          q: 'In een onderstation komen alle kabels uit op één lange metalen geleider, de rail. Een groot station knipt die rail in stukken met schakelaars ertussen. Waarom?',
          options: ['Dan heeft het grote station minder transformatoren nodig', 'Dan wordt een kortsluiting op de rail zwaarder en dus sneller gezien', 'Dan zit bij een storing op de rail niet de hele wijk zonder stroom', 'Dan kunnen de stukken rail een verschillende spanning krijgen'],
          answer: 'Dan zit bij een storing op de rail niet de hele wijk zonder stroom',
          why: 'Gaat er op één stuk iets mis, of moet er iemand aan werken, dan zet je de schakelaar open en blijft de rest leveren. Bij één doorlopende rail ligt dan het hele station plat.',
        },
      ],
      practice: [
        {
          q: 'In een onderstation is een draad naar een vermogensschakelaar ongemerkt losgeraakt. Later loopt het daardoor uit op een grote storing. Zet op volgorde wat er gebeurt.',
          kind: 'order',
          items: [
            'De draad naar de schakelaar raakt los en niemand merkt het',
            'Weken later ontstaat er kortsluiting op één kabel',
            'De schakelaar van die kabel gaat niet open',
            'De beveiliging erboven grijpt in en zet de transformator uit',
            'Alle kabels aan die transformator zitten zonder stroom',
          ],
          why: 'Zonder de losse draad was één kabel uitgevallen. Nu moest een schakelaar hogerop het doen (reservebeveiliging), en die zet veel meer uit. Zo’n verborgen gebrek vind je alleen door te testen of te bewaken.',
        },
      ],
      situation: {
        scene: 'Je helpt een regionale netbeheerder de alarmlast in het bedrijfsvoeringscentrum te verlagen: 4.000 alarmen per dag. Een teamleider stelt voor alle alarmen over “DC” en “uitschakelcircuit” uit onderstations te onderdrukken, “want die knipperen vooral en niemand doet er toch wat mee”.',
        ask: 'Wat vraag je?',
        model: 'Die alarmen vertellen ons of de beveiliging nog kan uitschakelen; onderdrukken haalt het enige teken vóór een fout weg. Waarom knipperen ze: slechte contacten, verouderde batterijen, een verkeerde drempel? Ik zou liever per station de oorzaak oplossen en de echte alarmen met een vaste prioriteit naar een werkorder leiden. Kunnen we de lijst trekken van stations met de meeste van deze alarmen?',
        rubric: [
          'Legt uit wat DC- en uitschakelcircuitalarmen beschermen',
          'Vraagt naar de oorzaak van het knipperen in plaats van onderdrukken',
          'Stelt een route voor van alarm naar werkorder met prioriteit',
        ],
      },
      sayIt: 'Leg een manager van het bedrijfsvoeringscentrum in 60 seconden uit waarom een lege stationsbatterij van één fout op een veld een storing van een heel station kan maken.',
      terms: [
        { term: 'Rail', def: 'De dikke geleider in een station waar alle inkomende en uitgaande circuits op aansluiten.' },
        { term: 'Railkoppeling', def: 'Een veld met een schakelaar dat twee railsecties verbindt of scheidt.' },
        { term: 'Schakelstation', def: 'Een station met alleen MS en vermogensschakelaars dat lange strengen opknipt, tussen onderstation en ring.' },
        { term: 'Stationsbatterij', def: 'De gelijkspanningsvoeding, vaak 110 V, die relais, uitschakelspoelen en afstandsbediening laat werken zonder wisselspanning.' },
        { term: 'Uitschakelcircuitbewaking', def: 'Een klein constant stroompje door het uitschakelcircuit dat alarmeert als het circuit onderbroken is.' },
      ],
    },
    {
      id: 'eng.switchgear.sf6',
      gist: 'De F-gassenverordening stelt per spanning een datum voor nieuwe installaties zonder F-gas; wat er staat mag blijven, dus je beheert een gemengd bestand.',
      title: 'SF6 uitfaseren in een heel bestand',
      pre: [
        {
          q: 'Het is 2026. Een netbeheerder wil voor een nieuw netstation (transformatorhuisje) van 10.000 volt een schakelinstallatie (schakelkast) kopen met SF6, een heel sterk broeikasgas. Mag dat in Europa nog?',
          hint: 'Let op het jaartal en bedenk wat Europa met sterke broeikasgassen wil.',
          options: ['Ja, als hij jaarlijks meldt hoeveel gas erin zit', 'Ja, tot 2030, want dan pas begint het verbod', 'Nee, en ook de kasten die er al staan moeten weg', 'Nee, op een paar smalle uitzonderingen na'],
          answer: 'Nee, op een paar smalle uitzonderingen na',
          why: 'Sinds 1 januari 2026 verbiedt een Europese wet nieuwe kasten met zulke gassen tot 24.000 volt. Voor hogere spanningen begint het verbod later, bijvoorbeeld in 2030. Kasten die er al staan, mogen blijven. Een uitzondering is een kast die al vóór 11 maart 2024 is besteld.',
        },
      ],
      parts: [
        {
          id: 'dates',
          title: 'Datums per spanningsniveau',
          teach: [
            'De F-gassenverordening (EU) 2024/573 legt per spanning vast vanaf wanneer nieuwe schakelinstallaties met F-gassen niet meer in bedrijf mogen. MS tot 24 kV: vanaf 1 januari 2026. Boven 24 tot 52 kV: vanaf 1 januari 2030. HS van 52 tot 145 kV: vanaf 2028, en boven 145 kV (of boven 50 kA) vanaf 2032, voor gassen met een GWP van 1 of meer.\n\nGWP, het aardopwarmingsvermogen (global warming potential), vergelijkt een gas met CO2 over 100 jaar: CO2 is 1, SF6 zo’n 23.500.',
          ],
          why: [
            'De regels volgen wat technisch kan: voor lagere spanningen bestaan al goede alternatieven, voor de hoogste nog niet. Daarom gaat de verbodsdatum later naarmate de spanning stijgt en het apparaat zwaarder en moeilijker te vervangen is.',
          ],
          simpler: [
            'Denk aan het verbod op plastic rietjes. Waar een goed alternatief bestaat, gaat het verbod eerder in; bij zware toepassingen waar nog geen goede vervanger is, volgt het later. Zo loopt ook de datum voor SF6 op met de spanning van de installatie.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'exceptions',
          title: 'De smalle uitzonderingen',
          teach: [
            'De uitzonderingen zijn smal. Wat vóór 11 maart 2024 besteld is (contract getekend), mag nog geplaatst worden, met bewijs. Uitbreidingen die volledige vervanging voorkomen en reparaties met hetzelfde gas en dezelfde hoeveelheid mogen ook.\n\nDe uitzondering bij aanbesteding (tender exemption): vindt een aanbesteding geen of maar één leverancier van een geschikt F-gasvrij ontwerp, dan mag twee jaar lang een F-gas met een GWP onder 1.000. De netbeheerder meldt dat bij de ILT, de Inspectie Leefomgeving en Transport; elke nieuwe MS-installatie tot 24 kV met F-gas meld je daar ook.',
          ],
          why: [
            'Een verbod zonder uitzondering zou lopende bestellingen en projecten stilleggen. De uitzonderingen zijn smal en vragen bewijs: wat al besteld was, en wat nergens anders te krijgen is. Zo blijft de regel hard maar uitvoerbaar.',
          ],
          simpler: [
            'Denk aan een inleverdeadline voor een opdracht. Wie al voor de deadline bezig was, of kan bewijzen dat het materiaal nergens te krijgen was, krijgt uitstel. Zonder bewijs geldt de deadline gewoon. Zo werken de uitzonderingen op het verbod.',
          ],
          example: {
            kind: 'faded',
            text: 'Een project bij Enexis bouwt in 2027 een nieuwe 20 kV-ring voor een bedrijventerrein. De leverancier van de SF6-vrije RMU van 24 kV noemt 40 weken levertijd. In het magazijn staan 12 SF6-RMU’s over van een ouder raamcontract. De projectleider stelt voor die te gebruiken om de datum te halen.',
            ask: 'Mag dat, en wat vraag je?',
            reveal: 'Misschien, maar alleen als die RMU’s vóór 11 maart 2024 besteld zijn en dat aantoonbaar is, bijvoorbeeld met de bestel- en leverpapieren; anders is in bedrijf nemen sinds 2026 verboden. Vallen ze eronder, dan moet het in bedrijf nemen nog steeds gemeld worden bij de ILT.\n\nVraag: wanneer precies zijn ze besteld, en onder welk contract? Komt er zo nog een type bij in het installatiebestand van de regio, met eigen training? Wat betekenen 12 extra SF6-installaties voor de lekken en de terugwinning over 40 jaar? En is die levertijd van 40 weken echt de grens, of kan de klus gefaseerd?',
          },
          ask: ['r4'],
        },
        {
          id: 'installed',
          title: 'Wat er staat, mag blijven',
          teach: [
            'Wat er al staat, mag blijven. Maar vanaf 1 januari 2035 moet onderhoud in principe met gerecycled SF6: gas dat uit oude apparatuur is teruggewonnen en gereinigd, geen nieuw gemaakt gas. Elke installatie die eruit gaat, moet dus door gecertificeerde monteurs geleegd worden, en het gas geteld.\n\nVoor een netbeheerder is dit een programma van decennia: tienduizenden SF6-installaties blijven in bedrijf, terwijl elk nieuw station SF6-vrij is.',
          ],
          why: [
            'Het gas zit opgesloten in de installatie, dus wat al staat, vervuilt pas als het lekt. Alles slopen zou meer kosten dan het oplevert. Daarom regelt de wet vooral onderhoud en terugwinnen: zo blijft het gas binnen.',
          ],
          simpler: [
            'Denk aan een oude koelkast met koelgas erin. Zolang hij dicht blijft, doet het gas geen kwaad. Pas als hij wordt afgevoerd, moet iemand het gas netjes verwijderen. Zo gaat het met oude SF6-installaties: ze mogen blijven, maar het gas moet binnen blijven en netjes terug.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixed',
          title: 'Een gemengd installatiebestand',
          teach: [
            'De overgang geeft een gemengd installatiebestand (mixed fleet): SF6, vacuüm met droge lucht, vaste isolatie en oude Magnefix in één regio, vaak in één ring. Elk type heeft zijn eigen bedieningsstappen, reservedelen en training. Meer types betekent meer kans op een verkeerde stap.\n\nOok de alternatieven verschillen. Vacuüm met droge lucht is groter bij hogere spanningen; gasmengsels met fluornitrillen hebben een veel lagere GWP dan SF6, maar zijn nog steeds F-gassen en dus uitgesloten voor nieuwe MS tot 24 kV.',
          ],
          why: [
            'Elk type heeft zijn eigen onderdelen, bedieningsvolgorde en veiligheidsregels. Wie meer types in één regio beheert, moet al dat verschil onthouden en ondersteunen. Daar komt de kans op een verkeerde handeling vandaan.',
          ],
          simpler: [
            'Denk aan een sleutelbos met sleutels die er bijna hetzelfde uitzien. Hoe meer verschillende sleutels, hoe groter de kans dat je de verkeerde pakt. Zo is een regio met veel typen installaties: elk type heeft zijn eigen stappen, en een verkeerde stap ligt op de loer.',
          ],
          ask: ['r5'],
        },
        {
          id: 'register',
          title: 'Volgorde en register',
          teach: [
            'Experts discussiëren over de volgorde van vervangen. Sommigen zeggen: SF6-installaties pas aan het eind van hun leven vervangen, want ze lekken weinig. Anderen zeggen: eerst de lekkende installaties en types met bekende problemen, want één lek kan tonnen CO2 waard zijn.\n\nTypische fout: geen betrouwbaar register van hoeveel gas waar zit, zodat lekken en terugwinning niet te controleren zijn. Een scherpe vraag: “Weten we per station hoeveel SF6 er staat en hoeveel we vorig jaar hebben bijgevuld?”',
          ],
          why: [
            'Lekken zie je niet: het gas is kleurloos en geurloos, en een lek is klein. Alleen een register van wat erin zat en wat is bijgevuld laat het verschil zien. Zonder register is er niets om tegen te meten.',
          ],
          simpler: [
            'Denk aan het kasboek van een vereniging. Wie niet bijhoudt wat erin gaat en wat eruit, ziet niet dat er geld wegloopt. Zo kun je een lek van SF6 alleen vinden als je per station weet hoeveel gas er hoort te zitten en wat er is bijgevuld.',
          ],
          ask: ['r0', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die RMU’s in het magazijn zijn in 2023 besteld, de papieren hebben we. Anders blijven ze daar staan.”',
      recall: [
        {
          q: 'Een netbeheerder heeft duizenden schakelinstallaties (schakelkasten) met het broeikasgas SF6. De directie vraagt hoeveel er vorig jaar is weggelekt. Niemand weet het. Wat heb je nodig om dat te kunnen zeggen?',
          options: ['Per kast het type en de datum van de laatste controle', 'Per kast de hoeveelheid gas en het bouwjaar', 'Per type het lekpercentage dat de maker opgeeft', 'Per kast de hoeveelheid gas en wat er is bijgevuld'],
          answer: 'Per kast de hoeveelheid gas en wat er is bijgevuld',
          why: 'Wat je moet bijvullen, is eerder weggelekt. Met een lijst per kast tel je dat op en zie je ook welke kasten het zijn. Een percentage van de maker is bruikbaar voor een eerste schatting, maar mist juist de paar kasten die veel lekken.',
        },
        {
          q: 'Een netbeheerder plant een station van 30.000 volt. Nieuwe schakelinstallaties (schakelkasten) met sterke broeikasgassen zijn tot 24.000 volt al sinds 2026 verboden. Tot wanneer mag hij ze op 30.000 volt nog in gebruik nemen?',
          options: ['Tot 2026, dezelfde datum als voor lagere spanning', 'Tot 2030, want voor hogere spanning ligt het later', 'Tot 2035, de datum in de regels voor onderhoud', 'Zonder einddatum, want het verbod stopt bij 24.000 volt'],
          answer: 'Tot 2030, want voor hogere spanning ligt het later',
          why: 'Voor hogere spanning kregen fabrikanten meer tijd om kasten zonder zulke gassen te maken. Van 24.000 tot 52.000 volt gaat het verbod in op 1 januari 2030. In 2035 verandert iets anders: het gas dat je voor onderhoud mag gebruiken.',
        },
        {
          q: 'Je vergelijkt twee schakelinstallaties (schakelkasten) met een verschillend gas. In de folder staat bij het ene gas “GWP 23.500” en bij het andere “GWP 1”. Wat zegt dat getal?',
          hint: 'Waarom wil Europa van zulke gassen af? Daar gaat dit getal over.',
          options: ['Hoe lang een kilo gas in de lucht blijft, vergeleken met CO2', 'Hoe goed het gas stroom tegenhoudt, vergeleken met lucht', 'Hoe sterk een kilo gas het klimaat opwarmt, vergeleken met CO2', 'Hoe giftig een kilo gas voor mensen is, vergeleken met CO2'],
          answer: 'Hoe sterk een kilo gas het klimaat opwarmt, vergeleken met CO2',
          why: 'CO2 is de maatlat en heeft GWP 1. Een kilo gas met GWP 23.500 warmt het klimaat over honderd jaar even sterk op als 23.500 kilo CO2. Hoe lang het gas blijft hangen telt daarin mee, maar is niet het getal zelf. Hoe goed het isoleert, staat er los van.',
        },
        {
          q: 'Een netbeheerder heeft nog duizenden schakelinstallaties (schakelkasten) met het broeikasgas SF6. In 2035 worden de Europese regels strenger. Wat betekent dat voor kasten die er dan al staan?',
          options: ['Ze mogen blijven; bijvullen moet in principe met hergebruikt gas', 'Ze moeten er voor 1 januari 2035 uit en worden vervangen', 'Ze mogen blijven staan, maar niet meer worden geschakeld', 'Er verandert niets, want de regels gaan over nieuwe kasten'],
          answer: 'Ze mogen blijven; bijvullen moet in principe met hergebruikt gas',
          why: 'Weghalen hoeft niet. Maar nieuw SF6 maken voor onderhoud houdt in principe op: je gebruikt gas dat uit oude kasten is gehaald en schoongemaakt. Dus is het slim om dat gas nu al op te vangen en te tellen.',
        },
        {
          q: 'Europa verbiedt stap voor stap sterke broeikasgassen in nieuwe schakelinstallaties (schakelkasten). In een samenvatting van de regels staan vier begrippen. Welke uitleg hoort bij welk begrip?',
          kind: 'match',
          pairs: [
            ['Boven 24 tot 52 kV', 'Nieuwe kasten met zulke gassen zijn verboden vanaf 1 januari 2030'],
            ['GWP', 'Hoe sterk een gas het klimaat opwarmt, vergeleken met CO2'],
            ['Besteld vóór 11 maart 2024', 'Mag nog worden geplaatst, als je de datum kunt bewijzen'],
            ['Uitzondering bij aanbesteding', 'Twee jaar lang mag een zwakker broeikasgas nog, als bijna niemand een kast zonder zulk gas aanbiedt'],
          ],
          why: 'Hoe hoger de spanning, hoe later het verbod meestal ingaat. De uitzonderingen zijn smal: je moet aantonen dat je al besteld had, of dat er geen of maar één geschikte leverancier was.',
        },
        {
          q: 'In één wijk staan drie soorten schakelinstallaties (schakelkasten) door elkaar: oude met kunsthars, kasten met gas en nieuwe met een vacuümbuis. Een monteur komt in elk netstation (transformatorhuisje) iets anders tegen. Welk risico groeit daardoor?',
          options: ['Dat de wijk meer stroom verliest in de kabels', 'Dat de nieuwe kasten gas gaan lekken', 'Dat hij een verkeerde handeling doet', 'Dat een kortsluiting in de wijk zwaarder wordt'],
          answer: 'Dat hij een verkeerde handeling doet',
          why: 'Elke soort heeft eigen stappen om veilig te schakelen. Wie de ene gewend is, kan bij de andere een stap vergeten of omdraaien. Ook reservedelen en training verschillen per soort.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder heeft 5.000 schakelkasten met het broeikasgas SF6 en kan er dit jaar 200 vervangen. Per kast kent hij type, leeftijd, hoeveelheid gas en hoe vaak er is bijgevuld. Welke kasten eerst vervangen is het beste voor het klimaat?',
          kind: 'best',
          options: ['De oudste kasten, want die gaan straks het eerst lekken', 'De kasten die vaak zijn bijgevuld, want die lekken al', 'De kasten met het meeste gas, want daar kan het meeste uit', 'De kasten van een type dat vaker lekt, want die volgen straks'],
          answer: 'De kasten die vaak zijn bijgevuld, want die lekken al',
          close: 'De kasten van een type dat vaker lekt, want die volgen straks',
          why: 'Bijvullen betekent dat er gas is weggelekt, en zolang de kast blijft staan gaat dat door. Een type met bekende problemen is een goede tweede: daar begin je als nog geen enkele kast is bijgevuld. Een dichte kast doet het klimaat geen kwaad, ook niet als hij oud is of veel gas bevat.',
        },
        {
          q: 'Europa verbiedt sterke broeikasgassen in nieuwe schakelinstallaties (schakelkasten). Niet alles tegelijk: elke spanning heeft een eigen datum. Zet de groepen van de vroegste naar de laatste datum.',
          kind: 'order',
          items: [
            'Tot 24.000 volt: het net in wijken',
            'Van 52.000 tot 145.000 volt: het net tussen steden',
            'Van 24.000 tot 52.000 volt: een kleine groep ertussen',
            'Boven 145.000 volt: de zwaarste lijnen',
          ],
          why: 'De jaren zijn 2026, 2028, 2030 en 2032. Let op de tweede en derde: de kleine middengroep komt later aan de beurt dan de hogere spanning erboven. De zwaarste kasten zijn het lastigst zonder zulke gassen te maken.',
        },
      ],
      situation: {
        scene: 'Je zit bij Stedin in een stuurgroep over het SF6-programma. Finance stelt voor SF6-RMU’s pas aan het eind van hun leven te vervangen, “want de wet staat dat toe en vroeg vervangen vernietigt waarde”.',
        ask: 'Wat vraag je?',
        model: 'Geldt dat voor elke installatie? Weten we welke installaties en types lekken, en hoeveel we per station hebben bijgevuld? Eén lekkende installatie kan in CO2 zwaarder wegen dan honderden dichte, dus een volgorde op risico kan beter zijn dan puur einde levensduur. En wat kost het gemengde bestand ons aan training en fouten? Kunnen we rangschikken op lekhistorie, typeproblemen en conditie voordat we kiezen?',
        rubric: [
          'Vraagt naar lek- en bijvuldata per installatie of type',
          'Weegt klimaateffect en bedieningsrisico tegen boekwaarde',
          'Stelt een volgorde op risico voor in plaats van één regel voor alles',
        ],
      },
      sayIt: 'Leg een bestuurder in 60 seconden uit wat de F-gassenverordening de komende tien jaar betekent voor de schakelinstallaties van een netbeheerder.',
      terms: [
        { term: 'F-gassenverordening', def: 'EU-verordening 2024/573 die gefluoreerde gassen uitfaseert, ook in nieuwe schakelinstallaties per spanningsniveau.' },
        { term: 'GWP', def: 'Aardopwarmingsvermogen: hoe sterk een gas het klimaat over 100 jaar opwarmt, vergeleken met CO2 (CO2 = 1, SF6 zo’n 23.500).' },
        { term: 'Uitzondering bij aanbesteding', def: 'Tijdelijke toestemming voor een F-gas met een GWP onder 1.000 als een aanbesteding geen echt F-gasvrij aanbod laat zien.' },
        { term: 'Gerecycled SF6', def: 'SF6 dat uit oude apparatuur is teruggewonnen en gereinigd, verplicht voor onderhoud vanaf 2035.' },
        { term: 'Gemengd installatiebestand', def: 'Meerdere types schakelinstallaties naast elkaar in één regio of ring, elk met eigen stappen, onderdelen en training.' },
      ],
    },
    {
      id: 'eng.switchgear.protection',
      gist: 'Een beveiliging bestaat uit meettransformatoren, relais en schakelaar; de instellingen zijn een engineeringproduct dat bij netwijzigingen opnieuw gecontroleerd moet worden.',
      film: 'eng.switchgear.protection',
      title: 'Beveiligingsrelais, stroom- en spanningstransformatoren',
      pre: [
        {
          q: 'Een relais (een meetkastje) bewaakt een kabel waar honderden ampères doorheen lopen. Zelf kan het maar een paar ampère verdragen. Hoe weet het toch hoeveel stroom er in de kabel loopt?',
          options: ['De stroom van de kabel loopt eerst door het relais heen', 'De slimme meters bij de klanten sturen hun verbruik naar het relais', 'Een monteur leest de stroom af en typt hem in', 'Een transformator om de kabel maakt er een kleine stroom van'],
          answer: 'Een transformator om de kabel maakt er een kleine stroom van',
          why: 'Zo’n stroomtransformator maakt van bijvoorbeeld 400 ampère 1 of 5 ampère. Loopt er twee keer zoveel door de kabel, dan ziet het relais ook twee keer zoveel. Meters en monteurs zijn te traag voor een kortsluiting.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'Transformator, relais en schakelaar',
          teach: [
            'Een beveiliging heeft drie delen. Meettransformatoren schalen de echte waarden terug naar veilige, standaard waarden: een stroomtransformator van 400/1 A maakt van 400 A in de kabel 1 A; een spanningstransformator maakt van 10 kV zo’n 100 V.\n\nEen beveiligingsrelais vergelijkt die waarden met zijn instellingen (settings). Als het besluit dat er een fout is, geeft het een uitschakelsignaal (trip), en de vermogensschakelaar gaat open.',
          ],
          why: [
            'Een relais kan geen honderden ampères of tienduizenden volt aan, dus meettransformatoren zetten die echte waarden om in kleine, veilige signalen met een vaste verhouding. Het relais beslist, en de schakelaar levert de kracht.',
          ],
          whyMore: [
            'Een stroomtransformator werkt als een omgekeerde transformator: de kabel is de ene wikkeling, het relais zit op een andere met veel meer windingen. Daardoor is de stroom aan de relaiskant klein. Hij mag nooit open blijven staan, want dan loopt de spanning gevaarlijk hoog op.',
          ],
          simpler: [
            'Denk aan een landkaart. Een hele stad past op een blad, omdat alles in dezelfde verhouding kleiner is getekend. Een meettransformator doet dat met stroom en spanning: het relais ziet een klein beeld van de echte waarde en kan er veilig mee rekenen.',
          ],
          film: true,
          ask: ['r0', 'c0'],
        },
        {
          id: 'overcurrent',
          title: 'Overstroom in twee trappen',
          teach: [
            'Overstroombeveiliging schakelt af als de stroom een ingestelde tijd boven een ingestelde waarde blijft. Meestal zijn er twee trappen: een lagere instelling met vertraging, voor overbelasting en fouten ver weg, en een hoge instelling die vrijwel direct afschakelt bij zware kortsluiting dichtbij.\n\nDe lagere instelling moet boven de hoogste normale belasting liggen en onder de laagste foutstroom: de stroom bij een fout helemaal aan het eind van de streng, de uitgaande MS-kabel.',
          ],
          why: [
            'Een kabel verdraagt veel stroom kort en weinig stroom lang, want de opwarming hangt af van stroom en tijd. Daarom mag een kleine overstroom wachten, en moet een grote kortsluiting direct worden afgeschakeld.',
          ],
          simpler: [
            'Denk aan je hand boven een hete kookplaat. Een beetje warmte kun je lang verdragen, maar hoe heter het wordt, hoe sneller je hem wegtrekt. De trappen van het relais doen hetzelfde: een kleine overstroom mag even duren, een zware kortsluiting moet meteen weg.',
          ],
          example: {
            kind: 'worked',
            text: 'Een 10 kV-veld heeft een maximale belasting van 300 A en de kleinste foutstroom aan het eind is 2.000 A. De stroomtransformator is 400/1 A. De engineer zet de eerste trap op 450 A, 1,5 keer de maximale belasting, met 0,5 s vertraging: aan de relaiskant van die 400/1 A-transformator is dat 1,125 A.\n\nDe tweede trap komt op 4.000 A, zonder vertraging. Een fout aan het eind (2.000 A) schakelt af op trap één na 0,5 s; een fout vlak bij het onderstation (12.000 A) schakelt direct af op trap twee.',
          },
          ask: ['r1'],
        },
        {
          id: 'earthfault',
          title: 'Aardfoutbeveiliging en sterpunt',
          teach: [
            'Aardfoutbeveiliging kijkt naar stroom die naar aarde weglekt, gemeten als de som van de drie fasestromen, die nul is als alles goed is.\n\nHoe groot die stroom wordt, hangt af van hoe het sterpunt van het net geaard is: het gemeenschappelijke punt van de drie wikkelingen in de transformator. Nederlandse MS-netten verschillen: sommige aarden het via een weerstand, andere via een spoel, of helemaal niet. Met een spoel of zonder aarding is de stroom klein, dus moeten relais gevoelig zijn, vaak ook richtingsgevoelig (ze zien welke kant hij op gaat).',
          ],
          why: [
            'Bij een gezond net heffen de drie fasestromen elkaar op: samen zijn ze nul. Lekt er stroom naar aarde, dan klopt die som niet meer. Hoe groot die lek wordt, bepaalt hoe het sterpunt geaard is.',
          ],
          whyMore: [
            'De aardfoutstroom sluit zich via het sterpunt en via de capaciteit van de kabels tegen aarde. Met een spoel heffen die twee elkaar grotendeels op, dus blijft er weinig over; een weerstand laat juist een duidelijke stroom lopen.',
          ],
          simpler: [
            'Denk aan een tourbus. Bij het instappen tel je iedereen, en bij aankomst moeten er evenveel uitstappen. Klopt de som niet, dan is er onderweg iemand weggelopen. Zo meet aardfoutbeveiliging: wat de drie fasen heen sturen, moet via diezelfde fasen terugkomen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'settings',
          title: 'Instellingen en omvormers',
          teach: [
            'Moderne relais zijn digitaal: ze registreren ook gebeurtenissen en foutstromen, wat helpt na een uitschakeling. Instellingen zijn een engineeringproduct met een eigenaar en een versie, net als een tekening.\n\nEen verkeerde instelling geeft ongewenste uitschakelingen of, erger, helemaal geen uitschakeling. Als het net verandert, moeten de instellingen gecontroleerd worden. De omvormers (inverters) van een zon- of windpark leveren zelf wat foutstroom, en dat kan een deel van een fout verbergen voor een relais verderop richting onderstation.',
          ],
          why: [
            'Een relais doet precies wat zijn instelling zegt. Een te strenge instelling schakelt zonder reden af, een te losse mist een echte fout. Verandert het net, dan kloppen de oude instellingen niet meer.',
          ],
          simpler: [
            'Denk aan een bewegingssensor bij een poort. Staat hij te gevoelig, dan gaat hij af voor een kat; staat hij te ongevoelig, dan mist hij een echte indringer. Verandert de omgeving, bijvoorbeeld door een nieuwe haag, dan moet je hem opnieuw instellen. Een relais werkt zo.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Relais in het onderstation',
          teach: [
            'In het onderstation zie je relais met kleine schermpjes en lampjes in de deuren van de velden, en testaansluitingen waar monteurs stroom injecteren om een relais te testen. Veel netbeheerders testen relais om de paar jaar.\n\nExperts zijn het oneens over hoe vaak digitale relais, die zichzelf controleren, nog getest moeten worden. Typische fout: een instelling die ter plaatse is aangepast en nooit vastgelegd. Een scherpe vraag: “Wie is eigenaar van deze instellingen, en wanneer zijn ze voor het laatst tegen het net gecontroleerd?”',
          ],
          why: [
            'Een relais zit achter een deur en doet niets zolang het goed gaat. Alleen testen laat zien of het bij een fout werkt. Daarom sturen monteurs via testaansluitingen stroom in het relais om de keten te bewijzen.',
          ],
          simpler: [
            'Denk aan een ontruimingsoefening in een kantoor. Niemand weet of het alarm en de routes werken tot je het echt probeert, dus je oefent met opzet, met een nepalarm. Zo test een monteur een relais: de monteur stuurt van buitenaf een neppe fout in en kijkt of alles reageert.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Check de relaisinstellingen als dat zonnepark erop zit. De foutstromen op die streng zijn veranderd.”',
      recall: [
        {
          q: 'Een relais (een meetkastje) moet de spanning van een kabel van 10.000 volt in de gaten houden. Je sluit het niet rechtstreeks aan, maar via een transformator die er 100 volt van maakt. Waarom?',
          hint: 'Wat zou er gebeuren met een klein relais, en met wie eraan werkt, als er 10.000 volt op staat?',
          options: ['Het relais kan stroom meten en geen spanning', 'Het relais kan 10.000 volt aan, maar de monteurs lezen liever 100 volt af', 'De spanning schommelt, en de transformator maakt hem vlak', 'Het relais en de monteur eraan zouden 10.000 volt niet overleven'],
          answer: 'Het relais en de monteur eraan zouden 10.000 volt niet overleven',
          why: 'Het relais is gebouwd voor lage spanning, en er werken mensen aan. De spanningstransformator maakt de spanning honderd keer kleiner. Schommelt de spanning op de kabel, dan schommelt de 100 volt gewoon mee: dat wil je juist zien.',
        },
        {
          q: 'Door een kabel loopt op de drukste dag 300 ampère. Bij de zwakste kortsluiting loopt er 900 ampère. Een relais (meetkastje) moet de kabel uitzetten bij kortsluiting. Bij welke stroom stel je het in?',
          options: ['Bij 280 ampère: dan ben je er op tijd bij', 'Bij 500 ampère: tussen druk en kortsluiting in', 'Bij 300 ampère: gelijk aan de drukste dag', 'Bij 1.000 ampère: dan gaat hij niet voor niets uit'],
          answer: 'Bij 500 ampère: tussen druk en kortsluiting in',
          why: 'Bij 280 of 300 ampère kan de wijk op een drukke dag al uitvallen, zonder dat er iets kapot is. Bij 1.000 ampère ziet het relais de zwakste kortsluiting niet. Je moet er dus tussenin zitten. Dit heet overstroombeveiliging.',
        },
        {
          lintOk: 'De aardingsweerstand wordt echt gemeten, bij een inspectie; het woord aarde leidt je erheen, maar het relais kijkt naar stroom.',
          q: 'Een stroomkabel met drie draden is beschadigd en lekt een klein beetje stroom naar de grond. De stroom in elke draad blijft ver onder de grens. Hoe kan de beveiliging het lek toch merken?',
          options: ['Ze meet of er tussen twee draden nog spanning staat', 'Ze meet hoe warm de kabel aan de buitenkant wordt', 'Ze telt de drie stromen bij elkaar op en vindt geen nul', 'Ze meet de weerstand van de grond om de kabel heen'],
          answer: 'Ze telt de drie stromen bij elkaar op en vindt geen nul',
          why: 'Als alles goed is, heffen de drie stromen elkaar op: samen zijn ze nul. Wat naar de grond weglekt, komt niet via de andere draden terug, dus klopt de som niet meer. Zo vindt deze aardfoutbeveiliging ook een lek dat te klein is om als te veel stroom op te vallen.',
        },
        {
          q: 'Een stroomkabel krijgt al jaren stroom vanuit één kant, het onderstation. De beveiliging is daarop ingesteld. Nu wordt halverwege een zonnepark aangesloten. Wat moet er met de beveiliging gebeuren?',
          options: ['Opnieuw instellen, want ook het park levert stroom bij kortsluiting', 'Niets: de beveiliging kijkt naar de kabel en niet naar wat eraan hangt', 'Weghalen, want het park heeft zijn eigen beveiliging', 'De vermogensschakelaar vervangen door een zwaardere, en de instellingen zo laten'],
          answer: 'Opnieuw instellen, want ook het park levert stroom bij kortsluiting',
          why: 'Bij een kortsluiting komt er nu stroom van twee kanten. Het onderstation levert dan een ander deel dan waarop is gerekend. De beveiliging kan een kortsluiting te laat zien, of uitschakelen terwijl de eigen kabel gezond is.',
        },
        {
          q: 'Je leert hoe een onderstation zichzelf beschermt tegen kortsluiting. In de uitleg vallen vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Stroomtransformator', 'Maakt van honderden ampères een kleine stroom die je kunt meten'],
            ['Spanningstransformator', 'Maakt van duizenden volts zo’n 100 volt, zodat je veilig kunt meten'],
            ['Overstroombeveiliging', 'Schakelt uit als er te lang te veel stroom loopt'],
            ['Sterpunt', 'Punt waar de drie wikkelingen van een transformator samenkomen; de aarding daarvan bepaalt hoeveel stroom naar de grond kan lopen'],
          ],
          why: 'De eerste twee vertalen grote waarden naar kleine. De derde beslist wat “te veel” is, en hoelang dat mag duren. Het sterpunt is geen beveiliging, maar bepaalt wel of een lek naar de grond groot of klein is, en dus hoe gevoelig je moet meten.',
        },
      ],
      practice: [
        {
          q: 'Een graafmachine raakt een kabel en er loopt ineens veel te veel stroom. Binnen een seconde is de kabel uitgeschakeld. Zet op volgorde wat er in het onderstation gebeurt.',
          kind: 'order',
          items: [
            'Een stroomtransformator maakt van de grote stroom een kleine meetstroom',
            'Het relais, een meetkastje, vergelijkt die met de ingestelde grens',
            'Het relais stuurt een signaal: uitschakelen',
            'De vermogensschakelaar gaat open en de stroom stopt',
          ],
          why: 'Meten, vergelijken, opdracht geven, uitvoeren. Gaat één stap mis, dan blijft de stroom lopen. Daarom test een netbeheerder ze allemaal en niet alleen de schakelaar.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een veld is in een maand twee keer onverwacht uitgeschakeld, zonder zichtbare fout. De planner wil weten “of we het relais niet gewoon wat hoger kunnen zetten”.',
        ask: 'Wat vraag je?',
        model: 'Wat heeft het relais bij die uitschakelingen geregistreerd: welke trap, welke stroom, en wat was de belasting op dat moment? Als de belasting gegroeid is, zit de instelling misschien te dicht op de normale belasting; maar hem blind verhogen kan betekenen dat een echte fout ver weg op de streng niet meer gezien wordt. Wie is eigenaar van de instellingen, en kan die het controleren tegen de huidige minimale foutstroom?',
        rubric: [
          'Vraagt naar de geregistreerde gebeurtenissen van het relais',
          'Ziet het risico van een instelling die echte fouten niet meer ziet',
          'Betrekt de eigenaar van de instellingen voor een goede controle',
        ],
      },
      sayIt: 'Leg een niet-technische manager in 60 seconden uit hoe een beveiligingsrelais weet wanneer het een vermogensschakelaar moet laten afschakelen.',
      terms: [
        { term: 'Stroomtransformator', def: 'Schaalt hoge stromen terug naar 1 of 5 A voor relais en meters.' },
        { term: 'Spanningstransformator', def: 'Schaalt hoge spanningen terug naar zo’n 100 V.' },
        { term: 'Beveiligingsrelais', def: 'Apparaat dat gemeten stroom en spanning vergelijkt met zijn instellingen en de vermogensschakelaar het uitschakelsignaal geeft.' },
        { term: 'Overstroombeveiliging', def: 'Schakelt af als de stroom een ingestelde tijd boven een ingestelde waarde blijft.' },
        { term: 'Aardfoutbeveiliging', def: 'Schakelt af bij stroom die naar aarde weglekt, gezien als de som van de drie fasestromen.' },
        { term: 'Sterpunt', def: 'Het gemeenschappelijke punt van de drie wikkelingen van een transformator; hoe het geaard is bepaalt de aardfoutstroom.' },
      ],
    },
    {
      id: 'eng.switchgear.selectivity',
      gist: 'Selectiviteit betekent dat alleen de beveiliging het dichtst bij de fout afschakelt, zodat zo min mogelijk klanten zonder stroom komen.',
      film: 'eng.switchgear.selectivity',
      figure: 'eng.switchgear.selectivity',
      title: 'Selectiviteit',
      pre: [
        {
          q: 'In de laagspanningskabel onder één straat ontstaat kortsluiting. Het stroomnet is goed ontworpen. Wat schakelt er uit?',
          options: ['Alleen de zekering van die ene kabel', 'Het netstation van de hele wijk', 'Alle netstations aan dezelfde kabel van het stroomnet', 'De schakelaar in het grote onderstation'],
          answer: 'Alleen de zekering van die ene kabel',
          why: 'Zo zit alleen die straat zonder stroom. De zekering het dichtst bij de fout is het snelst. De andere beveiligingen zien de kortsluiting ook, maar wachten net iets langer. Dat heet selectiviteit.',
        },
      ],
      parts: [
        {
          id: 'nearest',
          title: 'Alleen de dichtstbijzijnde schakelt af',
          teach: [
            'Selectiviteit betekent dat alleen de beveiliging die het dichtst bij de fout zit afschakelt, zodat zo min mogelijk klanten zonder stroom komen. Alles daarboven, dichter bij de bron, blijft aan.\n\nEen fout in een straatkabel op laagspanning (LS) moet de zekering van die kabel in het netstation laten doorslaan, niet de MS-zekering van de transformator, en zeker niet de vermogensschakelaar van het veld in het onderstation.',
          ],
          why: [
            'Een foutstroom loopt door elk apparaat tussen bron en fout, dus elk van hen zou kunnen afschakelen. Alleen het apparaat vlak voor de fout laat de rest van het net aan. Daarom moet juist dat apparaat reageren.',
          ],
          simpler: [
            'Denk aan een struik met een zieke tak. Je knipt die tak weg, niet de hele struik, zodat de rest blijft groeien. Zo is het met een fout: alleen de beveiliging het dichtst bij de fout mag afschakelen, anders valt er onnodig veel van het net uit.',
          ],
          film: true,
          ask: ['r5'],
        },
        {
          id: 'grading',
          title: 'Tijdselectiviteit en de tijdtrap',
          teach: [
            'Tijdselectiviteit (time grading) is de meest gebruikte methode voor relais. Het relais het dichtst bij de fout staat het snelst ingesteld; elk relais erboven wacht net wat langer. In Nederlandse MS-netten zitten zulke relais in onderstations, schakelstations en grote klantstations; gewone netstations hebben er geen.\n\nDe extra vertraging per stap is de tijdtrap, meestal 0,3 tot 0,4 s. Die dekt de openingstijd van de vermogensschakelaar, het kleine naijlen van het relais nadat de stroom weg is, en meetonnauwkeurigheden.',
          ],
          why: [
            'Relais boven elkaar kunnen niet overleggen, maar ze kunnen wel wachten. Het relais dicht bij de fout is het snelst; elk relais erboven wacht net lang genoeg om het onderliggende relais zijn werk te laten doen.',
          ],
          simpler: [
            'Denk aan een school waar elke klas een eigen leraar heeft. Een leerling met een probleem gaat naar de eigen leraar. Pas als die er niet is, loopt de leerling door naar de leraar erboven. Zo wacht elk relais net lang genoeg tot het relais eronder zijn werk heeft gedaan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'backup',
          title: 'Reservebeveiliging en de prijs',
          teach: [
            'Tijdselectiviteit geeft ook reservebeveiliging: als de dichtstbijzijnde vermogensschakelaar niet opent, schakelt de volgende erboven de fout alsnog af, alleen later en met meer klanten zonder stroom.\n\nDe prijs is snelheid: het relais het dichtst bij de bron wacht het langst, terwijl fouten daar de hoogste stroom hebben. Experts discussiëren hoe ver je dat oprekt; relais die via een verbinding met elkaar praten kunnen sneller afschakelen zonder de selectiviteit te verliezen.',
          ],
          why: [
            'Een schakelaar kan haperen: een relais, batterij of mechaniek kan falen. Staat er hogerop een tweede relais met een iets langere wachttijd, dan komt de fout alsnog weg. De prijs is dat dat relais langer wacht.',
          ],
          simpler: [
            'Denk aan een parachutist met een reserveschermer. Opent de hoofdschermer niet, dan trekt de parachutist aan de reserve: de landing komt later en riskanter, maar de grond wordt toch veilig bereikt. Zo werkt reservebeveiliging: de volgende schakelaar erboven doet het werk alsnog, maar later.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'fuses',
          title: 'Zekeringen afstemmen',
          teach: [
            'Zekeringen stem je af op grootte en op hun tijd-stroomkarakteristiek: een grafiek van hoe snel een zekering of relais afschakelt bij elke stroom. Voor gewone LS-zekeringen van hetzelfde type is de vuistregel dat de zekering erboven minstens zo’n 1,6 keer de waarde van die eronder heeft.\n\nTussen de MS-zekering van een netstation en de LS-zekeringen leggen engineers de karakteristieken naast elkaar, zodat de LS-zekering het eerst gaat.',
            'Zonder selectiviteit wordt een kleine fout een grote storing: één kapotte straatkabel legt een hele ring met 2.000 klanten plat. Selectiviteit kan ook kapotgaan als het net verandert: een nieuw voedingspunt, een kabelstuk dat naar een andere ring gaat, of grotere zekeringen die erin gezet zijn “omdat ze steeds doorsloegen”.\n\nEen scherpe vraag na een grote storing: “Welk apparaat had deze fout moeten afschakelen, en waarom deed het dat niet?”',
          ],
          why: [
            'Twee zekeringen in serie krijgen dezelfde foutstroom. De kleinste smelt eerder, maar alleen als de grotere duidelijk zwaarder is. Zijn ze te dicht bij elkaar, dan overlappen hun tijdcurven en smelten ze allebei.',
            'Elke zekering is afgestemd op wat zijn kabel verdraagt. Een grotere erin is een zekering die later smelt, zodat de zekering hogerop eerder doorslaat en een groter deel van het net uitvalt.',
          ],
          simpler: [
            'Denk aan twee wekkers. Zet je ze op bijna dezelfde tijd, dan weet je niet welke het eerst gaat; je hebt een duidelijk verschil nodig om zeker te zijn wie voorgaat. Zo moeten ook zekeringen genoeg van elkaar verschillen, zodat altijd de kleinste het eerst doorslaat.',
            'Denk aan een zwakke schakel in een ketting. Die breekt eerst en beschermt daarmee de rest. Vervang je hem door een sterkere, dan breekt de ketting ergens anders, waar de schade groter is. Zo werkt het met zekeringen die steeds een maatje groter worden gemaakt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netstation voedt zes LS-kabels, elk met een zekering van 250 A. Een monteur vervangt op één kabel een zekering die steeds doorslaat door een van 400 A. Maanden later slaat bij een fout op die kabel de 400 A-zekering niet snel genoeg door; de MS-zekering van de transformator gaat eerst.\n\nGevolg: alle zes kabels, 180 woningen, zonder stroom in plaats van 30. De oplossing: terug naar 250 A op die kabel, en uitzoeken waarom hij steeds doorsloeg, waarschijnlijk een overbelaste kabel die gesplitst of verzwaard moet worden.',
          },
          ask: ['r2', 'r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Iemand heeft er een grotere zekering in gezet en nu is het niet meer selectief. De trafozekering gaat eerst.”',
      recall: [
        {
          q: 'Op een lange stroomkabel zitten drie beveiligingen achter elkaar. De achterste schakelt meteen uit, de middelste wacht iets, die vooraan bij het onderstation wacht het langst. Zo valt er zo min mogelijk uit. Wat is het nadeel?',
          options: ['Vlak bij het onderstation, waar de stroom het grootst is, duurt een kortsluiting het langst', 'Vlak bij het onderstation is de stroom klein, dus die kortsluiting wordt niet gezien', 'Weigert de achterste beveiliging, dan is er niets meer dat de kortsluiting stopt', 'De achterste beveiliging moet op de andere twee wachten, dus het duurt aan het eind langer'],
          answer: 'Vlak bij het onderstation, waar de stroom het grootst is, duurt een kortsluiting het langst',
          why: 'Bij een kortsluiting vooraan ziet alleen de voorste beveiliging hem, en die is juist traag ingesteld. Kabels en kasten krijgen daar dus de zwaarste stroom én de langste tijd. Dat is de prijs van deze manier van instellen, tijdselectiviteit.',
        },
        {
          q: 'Aan het begin van een stroomkabel zit een beveiliging, en halverwege nog een. Achter de tweede ontstaat kortsluiting. Hoe stel je ze in, zodat er zo min mogelijk huizen uitvallen?',
          hint: 'Volg de stroom van het begin naar de fout. Wie zit er zonder stroom als je op elke plek afschakelt?',
          options: ['Allebei meteen, want dan is het gevaar het snelst weg', 'Die aan het begin meteen, die halverwege iets later', 'Allebei iets later, want vaak gaat de fout vanzelf weg', 'Die halverwege meteen, die aan het begin iets later'],
          answer: 'Die halverwege meteen, die aan het begin iets later',
          why: 'Schakelt de beveiliging halverwege af, dan houden de huizen daarvoor stroom. Weigert ze, dan schakelt die aan het begin even later alsnog uit; meestal is dat 0,3 tot 0,4 seconde. Gaan ze allebei meteen, dan valt de hele kabel uit. Zelf laten weggaan is gevaarlijk: een kortsluiting kan brand geven. Dit heet tijdselectiviteit.',
        },
        {
          q: 'In een netstation (transformatorhuisje) slaat steeds dezelfde zekering door. Een monteur wil er een grotere in zetten, dan is het gezeur voorbij. Waarom is dat riskant?',
          options: ['De grotere zekering slaat sneller door, dus de straat valt vaker uit', 'Nu kan een zekering hogerop eerst doorslaan, en dan valt er meer uit', 'De grotere zekering laat de spanning in de huizen zakken', 'De grotere zekering maakt een kortsluiting in de straat zwaarder'],
          answer: 'Nu kan een zekering hogerop eerst doorslaan, en dan valt er meer uit',
          why: 'De zekeringen zijn zo gekozen dat de kleinste, het dichtst bij de fout, als eerste gaat. Maak je die groter, dan klopt die volgorde (de selectiviteit) niet meer. En je weet nog steeds niet waarom hij doorslaat: te veel verbruik of een beschadigde kabel.',
        },
        {
          q: 'Op een kabel zitten twee beveiligingen achter elkaar. De tweede, dichter bij het onderstation, wacht 0,3 seconde langer. Er ontstaat kortsluiting en de eerste weigert. Wat gebeurt er?',
          options: ['De kortsluiting dooft vanzelf, want de stroom kan niet blijven groeien', 'De eerste krijgt na 0,3 seconde nog een kans om uit te schakelen', 'De tweede schakelt 0,3 seconde later uit; er zitten wel meer huizen zonder stroom', 'De huizen krijgen stroom via een andere kabel, dus ze merken er niets van'],
          answer: 'De tweede schakelt 0,3 seconde later uit; er zitten wel meer huizen zonder stroom',
          why: 'De tweede ziet dezelfde grote stroom en telt af. Is die na 0,3 seconde nog niet weg, dan grijpt hij in. Hij zit dichter bij het onderstation, dus hij zet een groter stuk uit. Dat heet reservebeveiliging.',
        },
        {
          q: 'Bij een kortsluiting wil een netbeheerder zo min mogelijk huizen zonder stroom. In het ontwerp staan vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Selectiviteit', 'Doel: de beveiliging het dichtst bij de fout schakelt uit, de rest blijft aan'],
            ['Tijdtrap', 'De extra wachttijd per beveiliging, zo’n 0,3 tot 0,4 seconde'],
            ['Reservebeveiliging', 'De volgende beveiliging grijpt in als de eerste weigert'],
            ['Tijd-stroomkarakteristiek', 'Grafiek: hoe groter de stroom, hoe sneller een zekering uitschakelt'],
          ],
          why: 'Het eerste is wat je wilt. De wachttijd zorgt daarvoor, en geeft meteen een vangnet als er iets weigert. Met de grafieken naast elkaar kijk je vooraf of de juiste zekering het eerst gaat.',
        },
        {
          q: 'Bij jou thuis is een broodrooster stuk. Eén groep in de meterkast slaat uit, de rest van het huis houdt stroom. Een netbeheerder regelt zijn net net zo. Waarom?',
          options: ['Dan wordt een kortsluiting in de kabel minder zwaar', 'Dan zitten er bij een kapotte kabel zo min mogelijk mensen zonder stroom', 'Dan schakelen de beveiligingen tegelijk uit en is het net sneller veilig', 'Dan gaat de stroom bij een kortsluiting vanzelf via een andere kabel'],
          answer: 'Dan zitten er bij een kapotte kabel zo min mogelijk mensen zonder stroom',
          why: 'De beveiliging vlak bij de fout zet een klein stuk uit, en alles dichter bij het onderstation blijft aan. Dat heet selectiviteit. De kortsluiting zelf wordt er niet lichter van.',
        },
      ],
      practice: [
        {
          q: 'Bij een kortsluiting hoort de zekering het dichtst bij de fout als eerste uit te gaan. Dat werkte jarenlang goed. Door welke veranderingen kan die volgorde niet meer kloppen? Kies alle juiste.',
          kind: 'all',
          options: ['Een kapotte zekering is vervangen door een even grote', 'Er levert nu ook een andere bron stroom aan het net', 'De beveiliging is getest en niet versteld', 'Er is een grotere zekering in gezet, omdat de oude steeds doorsloeg', 'Er is een extra aarding aangebracht bij het netstation'],
          answers: ['Er levert nu ook een andere bron stroom aan het net', 'Er is een grotere zekering in gezet, omdat de oude steeds doorsloeg'],
          why: 'Een andere bron verandert hoeveel stroom elke beveiliging bij kortsluiting ziet. Een grotere zekering gaat later dan bedoeld, soms later dan die hogerop. Een even grote zekering, een test of een aarding verandert niets aan die volgorde.',
        },
      ],
      situation: {
        scene: 'Je bekijkt storingsdata bij een regionale netbeheerder. Bij een aantal LS-storingen viel het hele netstation uit in plaats van één straatkabel. Het veldteam zegt: “Dat gebeurt nou eenmaal soms.”',
        ask: 'Wat vraag je?',
        model: 'Welke zekering sloeg er in die gevallen door, en zaten er op die kabels zekeringen van de standaardwaarde? Als er grotere zekeringen in gezet zijn om steeds doorslaan te voorkomen, kan de selectiviteit met de transformatorzekering weg zijn. Kunnen we in die netstations de geplaatste zekeringen naast de standaard leggen, en kijken waarom de oorspronkelijke zekeringen doorsloegen?',
        rubric: [
          'Vraagt welk apparaat aansprak en welke zekeringwaarden er zitten',
          'Koppelt afwijkende zekeringen aan verlies van selectiviteit',
          'Vraagt naar de oorzaak van het oorspronkelijke doorslaan',
        ],
      },
      sayIt: 'Leg een teamleider klantenservice in 60 seconden uit waarom een fout in één straat soms een hele wijk platlegt.',
      terms: [
        { term: 'Selectiviteit', def: 'Alleen de beveiliging die het dichtst bij de fout zit schakelt af; alles daarboven blijft aan.' },
        { term: 'Tijdselectiviteit', def: 'Relais hogerop staan steeds trager ingesteld dan die eronder.' },
        { term: 'Tijdtrap', def: 'De extra vertraging per stap, meestal 0,3 tot 0,4 s.' },
        { term: 'Reservebeveiliging', def: 'Het volgende apparaat erboven dat de fout later alsnog afschakelt als het dichtstbijzijnde faalt.' },
        { term: 'Tijd-stroomkarakteristiek', def: 'Grafiek van hoe snel een zekering of relais afschakelt bij elke stroom; gebruikt om selectiviteit te checken.' },
      ],
    },
    {
      id: 'eng.switchgear.shortcircuit',
      gist: 'De maximale foutstroom bepaalt de waarden van installaties en kabels; de minimale, aan het eind van de streng, toetst of de beveiliging nog afschakelt.',
      title: 'Kortsluitstroom berekenen',
      pre: [
        {
          q: 'Een engineer rekent uit hoeveel stroom er bij kortsluiting loopt: het meeste dat kan, en ook het minste. Bij een kortsluiting helemaal aan het eind van een lange kabel is het namelijk het minst. Waarvoor heeft hij dat kleinste getal nodig?',
          options: ['Om te zien of de beveiliging zo’n fout nog opmerkt', 'Om te berekenen hoeveel warmte de transformator dan verliest', 'Om te kiezen hoe sterk de schakelkast moet zijn', 'Om de spanning in de huizen goed in te stellen'],
          answer: 'Om te zien of de beveiliging zo’n fout nog opmerkt',
          why: 'De beveiliging schakelt pas uit boven een ingestelde grens. Blijft de zwakste kortsluiting (de minimale kortsluitstroom) eronder, dan loopt de stroom gewoon door. Voor de sterkte van kasten en kabels gebruik je juist het grootste getal.',
        },
      ],
      parts: [
        {
          id: 'ohm',
          title: 'Wet van Ohm bij een fout',
          teach: [
            'Hoe groot is een foutstroom? De internationale methode is IEC 60909. De kern is de wet van Ohm: de begin-kortsluitstroom (initial short-circuit current), de foutstroom in de eerste perioden, is de bronspanning gedeeld door alles tussen de bron en de fout.\n\nAls formule: stroom = c × U / (1,73 × Z), met U de netspanning en Z de kortsluitimpedantie (short-circuit impedance), de totale weerstand tegen stroom van net, transformator en kabel tot aan de fout, in ohm.',
          ],
          why: [
            'Een foutstroom is een kwestie van spanning tegen weerstand: hoe hoger de bronspanning en hoe lager de impedantie tot de fout, hoe meer stroom. Meer is er niet: elke berekening bouwt op die ene wet.',
          ],
          simpler: [
            'Denk aan een slee op een heuvel. Hoe steiler de helling, hoe harder hij gaat, en hoe zachter de sneeuw, hoe trager. Een foutstroom is zo: de spanning is de steilte, en alles tussen bron en fout is de zachte sneeuw die de stroom afremt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'factor',
          title: 'Maximale en minimale foutstroom',
          model: { id: 'eng.switchgear.shortcircuit.factor', after: 0 },
          teach: [
            'De spanningsfactor (voltage factor) c dekt dat de spanning vóór een fout hoger of lager kan zijn dan nominaal. Voor MS gebruikt IEC 60909 c = 1,1 voor de maximale foutstroom en c = 1,0 voor de minimale.\n\nDe maximale, met alle bronnen aan en c = 1,1, bepaalt de waarden van installaties en kabels. De minimale kortsluitstroom (minimum fault current), met de zwakste bronnen en de fout helemaal aan het eind, controleert dat de beveiliging nog afschakelt, vaak voor een tweefasige fout: zo’n 87% van de driefasige waarde.',
          ],
          why: [
            'De spanning in een net is nooit precies nominaal. Voor de maximale foutstroom ga je uit van de hoogste spanning die kan voorkomen, voor de minimale van de laagste. Daarom is de factor voor het maximum groter.',
          ],
          simpler: [
            'Denk aan een planning voor een reis. Voor de snelste aankomst reken je met een lege weg, voor de traagste met drukte. Zo reken je ook met de foutstroom: voor het hoogste geval alle bronnen en de hoogste spanning, voor het laagste de zwakste bronnen en de laagste spanning.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'impedance',
          title: 'Impedanties van de typeplaat',
          teach: [
            'De impedanties komen van de typeplaten. De impedantie van een transformator staat er als percentage, uk: het deel van zijn nominale spanning dat nodig is om nominale stroom door een kortsluiting te drijven. Een transformator van 40 MVA met uk = 12% levert op 10 kV achter een sterk net zo’n 333 MVA, ruwweg 19,2 kA. Een hogere uk beperkt het kortsluitvermogen meer, maar geeft meer spanningsval.',
          ],
          why: [
            'Een transformator heeft interne wikkelingen die stroom tegenhouden, en uk is een maat voor hoeveel. Een hogere uk betekent meer tegenstand, dus minder foutstroom. Dezelfde tegenstand geeft ook meer spanningsval bij gewone belasting.',
          ],
          simpler: [
            'Denk aan een koffiefilter. Hoe dichter het papier, hoe minder koffie er per moment doorheen komt, ook als je veel water giet. Een transformator met een hoge uk is zo’n dicht filter: hij laat bij een fout minder stroom door, maar houdt ook bij gewoon gebruik wat tegen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sources',
          title: 'Net, kabels en bronnen',
          teach: [
            'Het HS-net achter de transformator voegt een kleine impedantie toe; kabels voegen impedantie per kilometer toe, dus de foutstroom daalt langs een streng. Generatoren en grote motoren voegen foutstroom toe; omvormers maar weinig, meestal 1 tot 1,5 keer hun nominale stroom.\n\nEen echte studie telt de impedanties op als complexe getallen in software zoals Vision of PowerFactory. De gewone waarden met de hand optellen geeft een snelle schatting, goed genoeg om te zien of een vraag krap is.',
          ],
          why: [
            'Elke kilometer kabel voegt tegenstand toe, dus de foutstroom wordt kleiner naarmate de fout verder weg zit. Generatoren en motoren draaien nog even door en voeden de fout, omvormers kappen hun stroom snel zelf af.',
          ],
          simpler: [
            'Denk aan het geluid van een luidspreker. Hoe verder je ervandaan staat, hoe zachter je hem hoort; zo daalt de foutstroom langs de streng. Een draaiende generator is een extra luidspreker die meezingt, een omvormer een kleintje dat zichzelf zachter zet.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'customers',
          title: 'Het kortsluitvermogen voor klanten',
          teach: [
            'Netbeheerders geven klanten het kortsluitvermogen bij hun aansluiting; klanten hebben het nodig om hun eigen installatie te kiezen en hun hoofdbeveiliging in te stellen. De waarde verandert als het net verandert, dus een waarde van tien jaar geleden kan fout zijn.\n\nExperts discussiëren welke bronsituaties je meetelt voor de minimale: een zeldzame situatie kan de minimale zo laag maken dat instellen lastig wordt. Een scherpe vraag: “Is dit de maximale of de minimale foutstroom, en met welke bronnen aan?”',
          ],
          why: [
            'De waarde hangt af van het net op dat moment: welke bronnen aan staan en welke koppelingen gesloten zijn. Verandert het net, dan verandert de waarde, dus een oude opgave is een opname van vroeger.',
          ],
          simpler: [
            'Denk aan een weerbericht van lang geleden. Het klopte toen, maar wie het vandaag gebruikt, kleedt zich voor het verkeerde weer. Een kortsluitvermogen van de netbeheerder werkt zo: het beschrijft het net op dat moment, en het net verandert.',
          ],
          example: {
            kind: 'faded',
            text: 'Een 150/10 kV-onderstation heeft één transformator van 40 MVA, uk 12%. Het kortsluitvermogen van het 150 kV-net is 5.000 MVA. Een 10 kV-streng loopt 8 km, met zo’n 0,16 Ω per km. De installatie heeft een waarde van 20 kA; de eerste trap van het relais op de streng staat op 2.000 A.',
            ask: 'Wat concludeer je over de installatie en over de beveiliging van de streng, en wat vraag je?',
            reveal: 'In ohm is de transformator 0,3 Ω en het 150 kV-net erachter zo’n 0,022 Ω: samen zo’n 0,322 Ω op de rail. Daarmee komt de maximale foutstroom op zo’n 19,7 kA, vlak bij de waarde van 20 kA. Aan het eind van de streng telt de kabel er zo’n 1,3 Ω bij op, samen zo’n 1,60 Ω: de minimale foutstroom is daar zo’n 3,6 kA, of zo’n 3,1 kA bij een tweefasige fout, nog ruim boven de trap van 2.000 A.\n\nConclusie: de beveiliging is in orde, maar de installatie heeft bijna geen marge. Elke extra bron op deze rail vraagt eerst een kortsluitcontrole.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is de maximale, met c is 1,1. Voor de instellingen heb ik de minimale aan het eind van de streng nodig.”',
      recall: [
        {
          q: 'Twee even grote transformatoren. Op de typeplaat van de ene staat “uk 5%”, op die van de andere “uk 10%”. Hoe hoger dat getal, hoe meer hij de stroom bij kortsluiting afremt. Achter welke wordt een kortsluiting het zwaarst?',
          options: ['Achter die van 5%: ongeveer twee keer zo zwaar', 'Achter die van 10%: ongeveer twee keer zo zwaar', 'Achter allebei even zwaar, want ze zijn even groot', 'Achter die van 10%: een klein beetje zwaarder'],
          answer: 'Achter die van 5%: ongeveer twee keer zo zwaar',
          why: 'Uk is de kortsluitspanning. Die van 5% remt half zo sterk, dus er loopt ruwweg dubbel zoveel stroom. Waarom dan niet overal 10%? Omdat die rem ook in gewoon gebruik werkt: de spanning zakt dan meer als het druk is.',
        },
        {
          q: 'Voordat een nieuw stroomnet wordt gebouwd, rekent een ontwerper uit hoe groot de stroom bij de zwaarste kortsluiting kan worden. Welke keuze maakt hij met dat getal?',
          options: ['Vanaf welke kleine stroom de beveiliging moet uitschakelen', 'Hoeveel huizen er op één kabel mogen', 'Hoe dik de kabel moet zijn voor een drukke dag', 'Hoe sterk de schakelkasten en kabels moeten zijn'],
          answer: 'Hoe sterk de schakelkasten en kabels moeten zijn',
          why: 'Bij de zwaarste kortsluiting zijn de hitte en de krachten op het metaal het grootst, en ook dan moet alles heel blijven. Voor de grens van de beveiliging kijk je juist naar de zwakste kortsluiting.',
        },
        {
          q: 'Een net van 10.000 volt zit soms wat hoger, bijvoorbeeld op 10.500. Een kortsluiting op dat moment is dan ook zwaarder. Je berekent de zwaarste kortsluiting die kan voorkomen. Met welk getal vermenigvuldig je de 10.000 volt volgens de norm?',
          options: ['Met 0,9: 10% lager, want bij kortsluiting zakt de spanning', 'Met 1,1: 10% hoger, om aan de veilige kant te zitten', 'Met 1,0: gewoon de spanning uit de naam', 'Met 2,5: zo hoog is de eerste piek van een kortsluiting'],
          answer: 'Met 1,1: 10% hoger, om aan de veilige kant te zitten',
          why: 'Voor het zwaarste geval neem je de spanning wat ruimer dan de naam zegt. Zo kies je geen schakelkast die net te zwak is. De 1,1 heet de spanningsfactor. De 2,5 is iets anders: die gaat over de eerste stroompiek, niet over de spanning.',
        },
        {
          q: 'Vlak bij het onderstation loopt er bij kortsluiting 15.000 ampère. Tien kilometer verderop, op dezelfde kabel, is dat veel minder. Hoe komt dat?',
          options: ['De beveiligingen onderweg nemen een deel van de stroom op', 'De huizen onderweg gebruiken een deel van de stroom', 'Elke kilometer kabel remt de stroom een beetje af', 'Het onderstation levert minder als de fout ver weg zit, om stroom te sparen'],
          answer: 'Elke kilometer kabel remt de stroom een beetje af',
          why: 'Een kabel heeft weerstand (impedantie), net als een lange tuinslang. Hoe langer de weg, hoe minder stroom erdoor past bij dezelfde spanning. Daardoor is een kortsluiting aan het eind ook moeilijker te onderscheiden van druk verbruik.',
        },
        {
          q: 'Een engineer berekent hoe zwaar een kortsluiting kan worden. In zijn rapport staan vier woorden. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['IEC 60909', 'Internationale afspraak over hoe je een kortsluiting uitrekent'],
            ['Begin-kortsluitstroom', 'De stroom vlak na het begin van de kortsluiting: de uitkomst'],
            ['Kortsluitimpedantie', 'Alles wat de stroom afremt, van de bron tot aan de fout'],
            ['Spanningsfactor', 'Getal dat de spanning iets hoger maakt, voor het zwaarste geval'],
          ],
          why: 'De som zelf is eenvoudig: spanning gedeeld door alles wat afremt. De norm zorgt dat iedereen dezelfde spanning en dezelfde stappen gebruikt. Zo kun je uitkomsten van twee bureaus vergelijken.',
        },
        {
          q: 'Bij een onderstation komen twee nieuwe bronnen van 5 megawatt: een zonnepark, dat zijn stroom via elektronica levert, en een gasmotor met een zware draaiende generator. Welke van de twee maakt een kortsluiting in de buurt veel zwaarder?',
          options: ['Het zonnepark, want elektronica reageert sneller dan een motor', 'Allebei evenveel, want ze zijn allebei 5 megawatt', 'De gasmotor, want zijn generator levert bij kortsluiting een veelvoud', 'Geen van de twee, want ze leveren stroom en gebruiken die niet'],
          answer: 'De gasmotor, want zijn generator levert bij kortsluiting een veelvoud',
          why: 'De elektronica van een zonnepark (de omvormers) laat maar iets meer stroom door dan normaal: 1 tot 1,5 keer. Een draaiende generator heeft geen rem en duwt bij kortsluiting veel meer stroom de kabel in.',
        },
      ],
      practice: [
        {
          q: 'Bij een kortsluiting in een onderstation stroomt er van alle kanten stroom naar de fout. Welke veranderingen maken die kortsluiting zwaarder? Kies alle juiste.',
          kind: 'all',
          options: ['Naast de transformator gaat een tweede draaien', 'Een kabel naar de wijk wordt een kilometer langer', 'In de buurt komt een fabriek met een heel grote motor', 'Honderd nieuwe huizen krijgen een aansluiting op die kabel', 'Twee helften van het station worden met elkaar verbonden'],
          answers: ['Naast de transformator gaat een tweede draaien', 'In de buurt komt een fabriek met een heel grote motor', 'Twee helften van het station worden met elkaar verbonden'],
          why: 'Elke extra bron voedt de fout mee: een tweede transformator, of die van de andere helft. Een grote motor draait bij een fout nog even door en werkt dan kort als generator. Huizen doen dat niet, en een langere kabel remt de stroom juist.',
        },
      ],
      situation: {
        scene: 'Je bent bij een fabrikant die zijn 10 kV-installatie uitbreidt. Het ontwerp van de installateur gebruikt een kortsluitvermogen uit een brief van de netbeheerder uit 2014. Sindsdien is een transformator in een onderstation in de buurt vervangen door een grotere.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we de netbeheerder vragen om het huidige kortsluitvermogen bij onze aansluiting, zowel maximaal als minimaal? Een grotere transformator betekent meestal een hogere maximale waarde, die boven de waarde van onze installatie kan liggen, en de minimale telt voor de instellingen van onze hoofdbeveiliging. Tot we de nieuwe waarden hebben, rust het ontwerp op een getal dat misschien niet meer klopt.',
        rubric: [
          'Stelt de leeftijd van de waarde ter discussie',
          'Vraagt naar maximaal en minimaal en waar elk voor dient',
          'Koppelt een grotere transformator aan een hoger kortsluitvermogen',
        ],
      },
      sayIt: 'Leg een projectengineer in 60 seconden het verschil uit tussen de maximale en de minimale foutstroom, en waar elk voor dient.',
      terms: [
        { term: 'IEC 60909', def: 'Internationale norm voor het berekenen van kortsluitstromen in driefasige wisselstroomnetten.' },
        { term: 'Begin-kortsluitstroom', def: 'De foutstroom in de eerste perioden van een fout, voordat hij uitdooft.' },
        { term: 'Kortsluitimpedantie', def: 'De totale weerstand tegen stroom van net, transformator en kabel tussen de bron en de fout, in ohm.' },
        { term: 'Spanningsfactor', def: 'Factor c in IEC 60909 voor de spanning vóór de fout: voor MS 1,1 voor de maximale, 1,0 voor de minimale.' },
        { term: 'Minimale kortsluitstroom', def: 'De kleinste foutstroom, aan het eind en met de zwakste bronnen; de beveiliging moet hem nog zien.' },
      ],
    },
    {
      id: 'eng.switchgear.studies',
      gist: 'Zonneparken en andere opwekkers op MS-strengen kunnen onterecht afschakelen, eilandbedrijf en soms verblinding veroorzaken, dus doe de beveiligingsstudie opnieuw als een grote opwekker aansluit.',
      title: 'Beveiliging in een net vol zonneparken',
      pre: [
        {
          q: 'Een stroomkabel loopt van het onderstation naar een dorp en is al jaren beveiligd tegen kortsluiting. Nu komt er bij het dorp een groot zonnepark. Waarom moet iemand die beveiliging opnieuw bekijken?',
          options: ['Het park is een grote klant, dus de kabel raakt te vol', 'Het park maakt de stroom groter, dus de beveiliging is te traag', 'De stroom kan nu ook van het dorp naar het onderstation lopen', 'De spanning wordt lager, dus de beveiliging valt uit'],
          answer: 'De stroom kan nu ook van het dorp naar het onderstation lopen',
          why: 'Op een zonnige dag levert het park meer dan het dorp gebruikt. De stroom loopt dan terug, en daar is de beveiliging niet op gebouwd. Ze kan een kortsluiting dan missen, of de kabel uitzetten terwijl er niets mis is.',
        },
      ],
      parts: [
        {
          id: 'blinding',
          title: 'Verblinding en onterecht afschakelen',
          model: { id: 'eng.switchgear.studies.blinding', after: 0 },
          teach: [
            'Beveiliging is ontworpen voor stroom die één kant op loopt: van het onderstation naar de klanten. Zonneparken, windturbines en batterijen op MS-strengen veranderen dat. Stroom kan nu terug lopen, en een deel van een foutstroom komt uit het midden van de streng.\n\nDat kan drie dingen geven: verblinding (protection blinding), onterecht afschakelen (sympathetic tripping) en eilandbedrijf (islanding). Ze zijn een reden om de beveiligingsstudie opnieuw te doen als een grote opwekker aansluit.',
            'Verblinding: een park tussen het onderstation en een fout levert zelf een deel van de foutstroom, dus het relais in het onderstation ziet minder. Een fout helemaal aan het eind schakelt dan soms niet of te laat af. In Nederlandse kabelnetten, met veel foutstroom, is dat zeldzaam.\n\nOnterecht afschakelen: een fout op een streng ernaast trekt stroom uit het park, achteruit door zijn eigen streng. Een niet-richtingsgevoelig relais daar schakelt een gezonde streng af. Wat meestal helpt: richtingsgevoelige overstroombeveiliging (directional overcurrent protection), die alleen afschakelt bij stroom de streng in.',
          ],
          why: [
            'Een relais kijkt alleen naar de stroom die er zelf doorheen loopt. Staat er een bron halverwege de streng, dan loopt een deel van de foutstroom langs het relais of juist achteruit. Daar komen de problemen vandaan.',
            'Een relais ziet hoeveel stroom er langskomt, niet waar die heen gaat, tenzij het richtinggevoelig is. Stroom naar een fout op een andere streng ziet het dan als een eigen fout. Richting geeft dat verschil.',
          ],
          simpler: [
            'Denk aan een portier die alleen de mensen telt die naar binnen lopen. Komen er ook mensen via een zijingang, of lopen er mensen terug naar buiten, dan klopt de telling niet meer. Zo kijkt beveiliging gewoonlijk naar stroom die maar één kant op loopt.',
            'Denk aan een windmeter die alleen de windkracht meet. Hij zegt dat het waait, niet vanwaar. Met een windwijzer erbij weet je ook of de wind van links of van rechts komt. Een richtingsgevoelig relais is zo’n meter met wijzer: het ziet de stroom én de kant.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij Liander is een 10 kV-streng met een zonnepark van 12 MW in twee maanden vier keer uitgeschakeld zonder fout op die streng. Elke keer was er op hetzelfde moment een kabelfout op een andere streng van hetzelfde onderstation. Het relais op de streng van het park is een niet-richtingsgevoelig overstroomrelais uit 2004.',
            ask: 'Wat is er waarschijnlijk aan de hand, en wat vraag je?',
            reveal: 'Waarschijnlijk onterecht afschakelen: tijdens de fout op de andere streng voedde het park stroom achteruit door zijn eigen streng naar de rail en verder de fout in, en het niet-richtingsgevoelige relais schakelde af. Het park en zijn klanten verloren hun voeding door een fout elders.\n\nVraag: laten de relaisregistraties richting en grootte van de stroom op die momenten zien? Is er een beveiligingsstudie gedaan toen het park aansloot, en keek die naar fouten op de strengen ernaast? De gebruikelijke oplossing is een richtingsgevoelig relais of element op deze streng. En meteen: ziet het relais in het onderstation ook de kleinste fout aan het eind nog?',
          },
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'island',
          title: 'Eilandbedrijf en netontkoppeling',
          teach: [
            'Eilandbedrijf: de schakelaar van de streng gaat open, maar het park houdt in zijn eentje een stuk net onder spanning. Dat brengt ploegen in gevaar die verwachten dat het spanningsloos is, en kan apparatuur beschadigen als de schakelaar niet synchroon weer inschakelt.\n\nNetontkoppelbeveiliging (loss-of-mains protection) herkent dat aan spanning en frequentie, of aan een signaal uit het onderstation, en schakelt het park binnen seconden af.',
          ],
          why: [
            'Een park kan een stuk net zelf onder spanning houden, ook al is de schakelaar open. Zonder het net om mee gelijk te lopen wijken spanning en frequentie af, en dat meet de ontkoppelbeveiliging.',
          ],
          simpler: [
            'Denk aan een eiland dat bij vloed is afgesneden. Wie er woont, heeft misschien nog licht van een eigen generator, terwijl de reddingsploeg aan de wal denkt dat alles donker is. Zo houdt een park een deel van het net onder spanning terwijl ploegen denken dat het dood is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ridethrough',
          title: 'Fault ride-through',
          teach: [
            'De tegenovergestelde eis is fault ride-through: Europese regels voor aansluiting (NC RfG, in Nederland via de Systeemcode elektriciteit) eisen dat grotere opwekkers aangesloten blijven bij een korte spanningsdip door een fout elders, zodat één fout niet honderden megawatts van het net gooit.\n\nHet park moet dus aanblijven bij een dip, maar afgaan bij een echt eiland. Allebei goed krijgen is zorgvuldig instelwerk.',
          ],
          why: [
            'Bij een fout elders zakt de spanning kort over een groot gebied. Schakelen alle opwekkers dan tegelijk af, dan valt er ineens veel vermogen weg en gaat het net van slag. Ze moeten de dip dus uitzitten.',
          ],
          simpler: [
            'Denk aan een roeiploeg die door een korte golf schommelt. Blijven ze doorroeien, dan houdt de boot koers. Haken ze allemaal tegelijk af, dan valt de boot stil en kan hij zelfs kantelen. Zo is een korte spanningsdip ook: de opwekkers moeten doorroeien.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Omvormers en de studie',
          teach: [
            'Omvormers leveren meestal maar zo’n 1 tot 1,5 keer hun nominale stroom in een fout, veel minder dan een draaiende generator. De foutstromen verschuiven dus maar een beetje, maar op manieren die aan de randen ertoe doen.\n\nIn de praktijk hoort bij een aansluitaanvraag voor een park een beveiligingsstudie; instellingen veranderen; relais worden vervangen door richtingsgevoelige. Experts discussiëren over adaptieve beveiliging die instellingen aanpast aan de situatie. Een scherpe vraag: “Is de beveiligingsstudie voor dit park opnieuw gedaan, en wie heeft de strengen ernaast bekeken?”',
          ],
          why: [
            'Een omvormer levert weinig foutstroom, maar zijn invloed zit in de randen: een klein verschil kan een relais net wel of net niet laten reageren. Daarom is per aansluiting een nieuwe studie nodig en geen vuistregel.',
          ],
          simpler: [
            'Denk aan een balans met een heel klein gewicht erbij. Staat hij ver uit evenwicht, dan maakt het niets uit; hangt hij op het randje, dan kantelt hij ervan. Zo is een omvormer: klein, maar bij een relais dat op het randje staat telt het wel.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is geen fout op die streng, het is onterecht afschakelen. Dat relais moet richtingsgevoelig worden nu het park erop zit.”',
      recall: [
        {
          q: 'Een kapotte kabel wordt in het onderstation uitgezet. Er hangen huizen aan, en ook een zonnepark. De eigenaar van het park zegt: “Laat ons aanblijven, dan houden de huizen stroom.” Wat antwoord je?',
          options: ['“Dat kan, zolang de huizen niet meer vragen dan jullie leveren.”', '“Dat kan, als wij de monteurs melden dat het park aanstaat.”', '“Nee, monteurs rekenen erop dat zo’n kabel geen spanning heeft.”', '“Nee, dan loopt er te veel stroom terug naar het onderstation.”'],
          answer: '“Nee, monteurs rekenen erop dat zo’n kabel geen spanning heeft.”',
          why: 'Zo’n stuk net dat op zichzelf doordraait, heet een eiland, en dat is levensgevaarlijk voor wie aan de kabel komt. Een bericht aan de monteurs is niet genoeg. De beveiliging in het park schakelt het daarom binnen seconden zelf uit. Meten of er spanning staat, blijft altijd verplicht. Terug naar het station kan niets, want daar is de kabel los.',
        },
        {
          q: 'Halverwege een lange kabel staat een zonnepark. Helemaal aan het eind ontstaat kortsluiting. De beveiliging in het onderstation schakelt niet uit, terwijl ze dat vóór de komst van het park wel deed. Hoe kan dat?',
          hint: 'De beveiliging meet alleen wat er uit het onderstation komt. Wie levert er nu nog meer stroom?',
          options: ['Het park levert een deel, dus het onderstation ziet minder stroom', 'Het park zet de beveiliging in het onderstation op afstand uit', 'Het park maakt de kabel langer, dus de kortsluiting is te ver weg', 'Het park heeft de batterij van het onderstation leeggetrokken'],
          answer: 'Het park levert een deel, dus het onderstation ziet minder stroom',
          why: 'De beveiliging meet alleen wat er uit het onderstation komt. Levert het park een deel, dan kan dat onder de ingestelde grens blijven. Engineers noemen dat verblinding.',
        },
        {
          lintOk: 'De directe trap hoger zetten is de voor de hand liggende ingreep; het relais ziet dan nog steeds niet welke kant de stroom op loopt.',
          q: 'Kabel A heeft kortsluiting. Het zonnepark aan de gezonde kabel B stuurt stroom terug naar die fout, en daardoor schakelt ook B uit. Bij een fout op B zelf moet die wel even snel en zeker uitschakelen. Hoe los je dit op?',
          options: ['Met een beveiliging op B die pas bij meer stroom uitschakelt', 'Met een beveiliging op B die ook de stroomrichting ziet', 'Met een beveiliging op B die wat langer wacht', 'Met een beveiliging op B die nog sneller uitschakelt'],
          answer: 'Met een beveiliging op B die ook de stroomrichting ziet',
          why: 'De beveiliging zag veel stroom en dacht aan een fout op B. Maar die stroom liep B uit, niet in. Met de richting erbij blijft B aan. Langer wachten kan ook werken, maar dan brandt een echte fout op B langer door. Een hogere grens kan zo’n fout missen. Dat is gevaarlijk.',
        },
        {
          q: 'Voor een groot zonnepark gelden twee regels. Zakt de spanning even, dan moet het aanblijven. Is de verbinding met het net helemaal weg, dan moet het uit. Waarom zijn die regels tegengesteld?',
          hint: 'Wat gebeurt er als alle parken bij een korte dip tegelijk stoppen? En als een los stuk net blijft doordraaien?',
          options: ['Bij een dip blijft het park heel, zonder net gaat het kapot', 'Bij een dip is er vraag naar stroom, op een los stuk net niet', 'Het park verdient anders te weinig bij een korte dip', 'Bij een dip helpt het park, op een los stuk net is het gevaarlijk'],
          answer: 'Bij een dip helpt het park, op een los stuk net is het gevaarlijk',
          why: 'Gaan bij een korte dip alle parken tegelijk uit, dan mist het net ineens heel veel stroom. Aanblijven heet fault ride-through. Is de verbinding weg, dan denken monteurs dat de kabel dood is, terwijl het park hem onder spanning houdt. De regels beschermen dus het net en de mensen, niet het park zelf.',
        },
        {
          q: 'Een zonnepark wordt aangesloten op een stroomkabel. Een engineer onderzoekt wat er bij een storing kan misgaan. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Verblinding', 'Het park levert een deel van de stroom, dus de beveiliging merkt een kortsluiting niet op'],
            ['Onterecht afschakelen', 'De fout zit op de kabel ernaast, maar de gezonde kabel van het park gaat ook uit'],
            ['Eilandbedrijf', 'De kabel is uitgezet, maar het park houdt er spanning op'],
            ['Netontkoppelbeveiliging', 'Zet het park uit zodra de verbinding met het net weg is'],
          ],
          why: 'De eerste drie zijn problemen: niet uitschakelen, voor niets uitschakelen, en niet echt uit zijn. De vierde is de oplossing voor het derde probleem, zodat monteurs geen kabel onder spanning aantreffen.',
        },
      ],
      practice: [
        {
          q: 'Uit een onderstation lopen kabel A en kabel B. Aan B hangt een zonnepark. Er ontstaat kortsluiting op A, en toch valt ook de gezonde kabel B uit. Zet op volgorde hoe dat gaat.',
          kind: 'order',
          items: [
            'Op kabel A ontstaat kortsluiting',
            'Het park aan B stuurt stroom terug naar het station, richting de fout',
            'De beveiliging van B ziet veel stroom, maar niet welke kant die op gaat',
            'Kabel B wordt uitgeschakeld, terwijl er niets aan mankeert',
          ],
          why: 'Stroom zoekt de fout op, ook vanuit het park. De beveiliging van B denkt dat de fout op haar eigen kabel zit. Een richtingsgevoelige beveiliging ziet ook de richting, en dan blijft B aan.',
        },
      ],
      situation: {
        scene: 'Je helpt Stedin aansluitingen van zonneparken te versnellen. Een manager stelt voor de beveiligingsstudie te schrappen voor parken onder 10 MW, “want omvormers voegen toch nauwelijks foutstroom toe”.',
        ask: 'Wat vraag je?',
        model: 'Het klopt dat omvormers weinig foutstroom toevoegen, maar verblinding, onterecht afschakelen en eilandbedrijf hebben niet veel nodig: ze hangen af van waar het park zit en hoe de strengen ernaast beveiligd zijn. Kunnen we zien waar de studies echt tijd kosten? Een standaardstudie voor standaardsituaties, of een checklist die zegt wanneer een volledige studie nodig is, kan het meeste tijd besparen zonder het risico.',
        rubric: [
          'Scheidt de grootte van de foutstroom van de drie effecten',
          'Vraagt waar de tijd van de studie echt naartoe gaat',
          'Stelt standaardiseren voor in plaats van de studie overslaan',
        ],
      },
      sayIt: 'Leg een assetmanager in 60 seconden uit waarom een zonnepark aansluiten gezonde strengen kan laten afschakelen.',
      terms: [
        { term: 'Verblinding', def: 'Een opwekker op de streng levert een deel van de foutstroom, zodat het relais in het onderstation te weinig ziet.' },
        { term: 'Onterecht afschakelen', def: 'Een gezonde streng schakelt af omdat een opwekker erop een fout op een streng ernaast voedt.' },
        { term: 'Eilandbedrijf', def: 'Een opwekker houdt een deel van het net onder spanning nadat de schakelaar van de streng is opengegaan.' },
        { term: 'Netontkoppelbeveiliging', def: 'Beveiliging die een opwekker afschakelt als die merkt dat hij in een eiland draait.' },
        { term: 'Fault ride-through', def: 'De plicht uit de aansluitregels voor opwekkers om aangesloten te blijven bij een korte spanningsdip door een fout ver weg.' },
      ],
    },
    {
      id: 'eng.switchgear.safety',
      gist: 'Spanningsloos werken volgt de vijf veiligheidsregels altijd in volgorde; wie een stap overslaat omdat “hij echt uit is”, riskeert een ernstig ongeval.',
      title: 'Veilig werken: de vijf veiligheidsregels en NEN 3140',
      pre: [
        {
          q: 'Een monteur moet aan een kabel van 10.000 volt werken. Hij heeft de kabel aan alle kanten uitgeschakeld en de schakelaars op slot gezet. Wat moet hij nog doen voordat hij de kabel aanraakt?',
          options: ['Niets: hij is uitgeschakeld en op slot, dus veilig', 'Vijf minuten wachten, zodat de laatste stroom kan weglopen', 'Meten of er geen spanning op staat, dan aarden en kortsluiten', 'De controlekamer bellen en laten bevestigen dat de kabel uit is'],
          answer: 'Meten of er geen spanning op staat, dan aarden en kortsluiten',
          why: 'Het kan de verkeerde kabel zijn, of er komt spanning van een andere kant. Alleen meten bewijst dat hij dood is, met een spanningzoeker (tester) die vlak ervoor en erna is gecontroleerd. Aarden en kortsluiten beschermt hem als er later toch spanning op komt.',
        },
      ],
      parts: [
        {
          id: 'rules',
          model: { id: 'eng.switchgear.safety.rules', after: 0 },
          title: 'De vijf veiligheidsregels',
          teach: [
            'Het meeste werk aan het net gebeurt spanningsloos (dead): het deel waaraan je werkt is uitgeschakeld en veilig gemaakt. Daarvoor geeft de Europese norm EN 50110 (in Nederland NEN-EN 50110) de vijf veiligheidsregels, altijd in deze volgorde.\n\n1. Vrijschakelen, aan alle kanten waar spanning vandaan kan komen. 2. Beveiligen tegen herinschakelen, met een slot en een label.\n\n3. Spanningsloosheid vaststellen, met een spanningzoeker die vlak ervoor en erna op een bekende spanningsbron is getest. 4. Aarden en kortsluiten.\n\n5. Afschermen van delen in de buurt die nog onder spanning staan.',
          ],
          why: [
            'Elke regel sluit een ander gat: vrijschakelen haalt de bron weg, vergrendelen houdt hem weg, meten bewijst het, aarden vangt wat toch binnenkomt en afschermen dekt wat nog onder spanning staat.',
          ],
          simpler: [
            'Denk aan een duiker die vóór de duik de uitrusting nakijkt: lucht open, slangen vast, ventiel getest, reserve klaar. Elke controle vangt iets anders dat mis kan gaan, en geen ervan vervangt een andere.',
          ],
          ask: ['r1'],
        },
        {
          id: 'why',
          title: 'Wat elke regel afdekt',
          teach: [
            'Elke regel dekt een echte fout: het verkeerde veld schakelen; iemand die weer inschakelt; terugvoeding, spanning die van de andere kant binnenkomt, uit een aggregaat, zonnepanelen of een andere ring; geïnduceerde of achtergebleven spanning; een spanningvoerend deel binnen handbereik.\n\nAarden komt pas na spanningsloos meten: een deel aarden dat nog onder spanning staat geeft kortsluiting en een vlamboog bij de monteur. Een stap overslaan omdat “hij is echt uit” is precies hoe ernstige ongevallen gebeuren.',
          ],
          why: [
            'Terugvoeding, inductie of achtergebleven lading komen niet via de schakelaar die je opende. Aarden en kortsluiten geeft die spanning een weg met zeer lage weerstand naar aarde, zodat ze het deel niet kan opladen en de beveiliging afschakelt.',
          ],
          simpler: [
            'Een loodgieter sluit de hoofdkraan en haalt toch een leiding open om te zien of er nog water uit komt, want een andere toevoer kan de leiding nog vullen. Pas als de leiding droog blijft, begint de loodgieter te zagen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'standards',
          title: 'De normen en de rollen',
          teach: [
            'In Nederland past NEN 3140 deze regels toe op laagspanningsinstallaties, tot 1.000 V wisselspanning of 1.500 V gelijkspanning, en NEN 3840 op hogere spanningen, dus MS en HS. Beide bouwen op NEN-EN 50110; netbeheerders werken daarbovenop met eigen sectorregels (BEI, voor LS en HS).\n\nDe belangrijkste rollen: de IV, de installatieverantwoordelijke, die verantwoordelijk is voor de veilige bedrijfsvoering en toestemming geeft voor werk; en de WV, de werkverantwoordelijke, die één klus ter plaatse leidt.',
          ],
          why: [
            'De normen splitsen op spanning omdat het gevaar en de aanpak daar verschillen: op MS en HS is een fout zwaarder en het werk ingewikkelder. Beide delen de basis van EN 50110, zodat de vijf regels overal gelijk zijn.',
          ],
          simpler: [
            'Denk aan een zwembad: er zijn algemene regels voor alle baden en daarbovenop huisregels van elk bad. De norm geeft de basis, en de netbeheerder voegt toe wat bij zijn eigen werk past.',
          ],
          ask: ['r0'],
        },
        {
          id: 'skilled',
          title: 'VP, VOP en de aanwijzing',
          teach: [
            'Een VP, een vakbekwaam persoon (skilled person), heeft de opleiding en ervaring om de elektrische risico’s te beoordelen; een VOP, een voldoende onderricht persoon (instructed person), heeft genoeg geleerd voor bepaalde taken. Ieder ander is een leek.\n\nDe werkgever geeft ieder een schriftelijke aanwijzing voor een rol, bepaalde werkzaamheden en bepaalde installaties, nadat hij de bekwaamheid heeft gecheckt. Kunde alleen is niet genoeg om als VP te werken; de aanwijzing telt. Als consultant ben je leek: je gaat alleen naar binnen met een bevoegd persoon, en je raakt niks aan.',
          ],
          why: [
            'Bekwaamheid is een oordeel over wat iemand kan, de aanwijzing legt vast wat hij hier mag. De werkgever koppelt die twee, zodat niemand werkt buiten wat is getoetst.',
          ],
          simpler: [
            'Lassers met een goed diploma mogen nog niet elke las op een drukvat zetten: het bedrijf wijst hen aan voor dit soort werk, na controle van wat ze echt kunnen. Het papier maakt het werk toegestaan, niet het diploma alleen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'practice',
          title: 'Veiligheid ter plaatse',
          teach: [
            'Ter plaatse zie je waarschuwingsborden op de deur van het station, hangsloten en labels op schakelaars, aardgarnituren die op de geleiders geklemd zijn, en ploegen in boogbestendige kleding.\n\nTypische fouten: een aanwijzing die verlopen is, een schakelstap uit het hoofd, een spanningzoeker die niet gecontroleerd is. Experts discussiëren hoe vaak aanwijzingen herbeoordeeld moeten worden; veel bedrijven doen dat om de paar jaar. Een scherpe vraag: “Wie is hier de IV, en wie is de WV voor deze klus?”',
          ],
          why: [
            'Een verlopen aanwijzing of overgeslagen controle werkt als een ontbrekende schakel: er gebeurt niets tot de situatie erom vraagt. Daarom let je ter plaatse op bewijs, niet op aannames.',
          ],
          simpler: [
            'Bouwvakkers op de rand van een dak klikken hun harnas vast voordat ze gaan lopen. Een vergeten haak merk je pas bij de val. Zo gaat het ook met een stap die je overslaat: het gat blijft onzichtbaar tot het misgaat.',
          ],
          example: {
            kind: 'worked',
            text: 'Werk aan een MS-kabel tussen netstation 8 en 9. Het bedrijfsvoeringscentrum en de IV maken een schakelprogramma. Een monteur opent de schakelaars in beide stations (regel 1), vergrendelt ze en hangt labels op (regel 2).\n\nIn beide stations meet hij dat alle drie de aders spanningsloos zijn, met een spanningzoeker die hij vooraf en achteraf test (regel 3). Hij sluit de aardingsschakelaars aan beide kanten (regel 4) en schermt delen onder spanning in het netstation af (regel 5). Pas dan geeft de WV de kabel vrij voor de moffenploeg. In de sleuf zoekt de ploeg vóór het doorzagen de juiste kabel op en bewijst weer dat die spanningsloos is, bijvoorbeeld door hem op afstand aan te schieten (spiking).',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij is vrijgeschakeld, vergrendeld en aan beide kanten geaard. Je kunt beginnen, maar meet eerst zelf.”',
      recall: [
        {
          q: 'Voor veilig werken aan elektriciteit geldt NEN 3140 tot 1.000 volt wisselspanning en NEN 3840 daarboven. Maandag werkt een monteur aan een straatkabel van 400 V, dinsdag aan een kabel van 10 kV. Welke norm geldt wanneer?',
          options: ['Beide dagen NEN 3140', 'Maandag NEN 3140, dinsdag NEN 3840', 'Maandag NEN 3840, dinsdag NEN 3140', 'Beide dagen NEN 3840'],
          answer: 'Maandag NEN 3140, dinsdag NEN 3840',
          why: '400 volt ligt onder de grens van 1.000 volt. Let dinsdag op de k: die betekent duizend, dus 10 kV is 10.000 volt, ver boven de grens. Boven de 1.000 volt is een fout gevaarlijker en het werk ingewikkelder, daarom is er een aparte norm. De vijf veiligheidsstappen zijn bij allebei gelijk.',
        },
        {
          q: 'Een monteur heeft een kabel uitgeschakeld en gemeten: er staat geen spanning op. Er zit nog geen slot op de schakelaar. “Je hebt gemeten, dus je kunt aan het werk”, zegt een collega. Wat antwoordt de monteur?',
          options: ['“Nee, want iemand kan hem nu nog gewoon weer aanzetten.”', '“Ja, want het slot is er voor als ik straks even weg ben.”', '“Nee, want ik moet de kabel aarden voordat ik meet.”', '“Ja, want op de drie aders stond echt geen spanning.”'],
          answer: '“Nee, want iemand kan hem nu nog gewoon weer aanzetten.”',
          why: 'Een meting geldt voor dat ene moment. Zonder slot kan een ander de schakelaar een minuut later sluiten, en dan zegt de meting niets meer. Dus: uit, op slot, en dan opnieuw meten, met een spanningzoeker (tester) die hij ervoor en erna controleert. Pas daarna mag hij aarden, en dan pas werken.',
        },
        {
          q: 'Een ervaren monteur begint bij een nieuw bedrijf. Hij heeft de juiste diploma’s en vijftien jaar ervaring. Toch mag hij nog niet zelfstandig aan de elektrische installatie werken. Wat ontbreekt er?',
          options: ['Een extra diploma voor deze installatie, van de netbeheerder', 'Vijf jaar ervaring bij dit nieuwe bedrijf', 'Een ervaren collega die zegt dat hij het goed kan', 'Een brief van zijn werkgever met wat hij mag doen'],
          answer: 'Een brief van zijn werkgever met wat hij mag doen',
          why: 'De werkgever controleert wat iemand kan en legt dan schriftelijk vast welk werk hij mag doen, en aan welke installaties. Dat heet een aanwijzing. Zonder dat papier telt zijn kennis niet als toestemming.',
        },
        {
          q: 'Een monteur heeft gemeten: er staat geen spanning op de kabel. Toch verbindt hij alle aders (draden) nog met elkaar en met de aarde voordat hij begint. Waarom?',
          options: ['Dan hoeft hij de tester na het werk niet meer te controleren', 'Komt er toch spanning op, dan gaat de stroom niet door hem heen', 'Dan kan hij zien hoeveel stroom er nog in de kabel zit', 'Dan kan de controlekamer de kabel na het werk sneller aanzetten'],
          answer: 'Komt er toch spanning op, dan gaat de stroom niet door hem heen',
          why: 'De meting geldt voor dat ene moment. Daarna kan iemand een fout maken, of er komt spanning van een aggregaat of zonnepanelen. Door de aarding ontstaat dan kortsluiting en schakelt de beveiliging de kabel uit.',
        },
        {
          q: 'Een aannemer komt werken aan een installatie van 10.000 volt. In de veiligheidspapieren staan drie rollen en één gevaar. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['IV', 'Is verantwoordelijk voor de hele installatie en geeft toestemming voor werk'],
            ['WV', 'Leidt één klus op de plek zelf'],
            ['VP', 'Heeft genoeg kennis en ervaring om het gevaar te beoordelen'],
            ['Terugvoeding', 'Spanning die van een andere kant komt op een deel dat al is uitgeschakeld'],
          ],
          why: 'De installatieverantwoordelijke (IV) en de werkverantwoordelijke (WV) beslissen: de een over de installatie, de ander over de klus. Vakbekwaam persoon (VP) gaat over wat iemand kan, en dat moet de werkgever op papier zetten. Terugvoeding is de reden dat je na het uitschakelen toch meet.',
        },
      ],
      practice: [
        {
          q: 'Voordat iemand aan een elektrische installatie werkt, maakt hij die veilig met vijf stappen. De volgorde is altijd hetzelfde. Zet de stappen goed.',
          kind: 'order',
          items: [
            'Uitschakelen, aan alle kanten waar spanning vandaan kan komen',
            'Op slot zetten, zodat niemand hem weer aanzet',
            'Meten of er echt geen spanning meer op staat',
            'Alle aders met elkaar en met de aarde verbinden',
            'Afschermen wat ernaast nog onder spanning staat',
          ],
          why: 'De vijf regels in vaktaal: vrijschakelen, beveiligen, spanningsloosheid vaststellen, aarden en kortsluiten, afschermen. Zonder slot is je meting een minuut later niets waard. Aard je zonder te meten, dan maak je misschien kortsluiting op een kabel onder spanning, met een vlamboog (een vonk die blijft staan) vlak bij je.',
        },
      ],
      situation: {
        scene: 'Je leidt een productiviteitsproject bij een regionale netbeheerder. Een manager oppert dat ploegen “twintig minuten per klus kunnen besparen door de extra meting over te slaan als het bedrijfsvoeringscentrum al heeft bevestigd dat hij uit is”.',
        ask: 'Hoe reageer je?',
        model: 'Aan de veiligheidsstappen zou ik niet komen: ter plaatse spanningsloos meten is precies wat beschermt tegen een verkeerd veld of terugvoeding die het bedrijfsvoeringscentrum niet ziet. Laten we de twintig minuten ergens anders zoeken, bijvoorbeeld in wachten op het schakelen, reistijd tussen stations of het voorbereiden van het schakelprogramma. Kunnen we de ploegen vragen waar zij tijd verliezen?',
        rubric: [
          'Weigert een veiligheidsregel in te ruilen voor productiviteit',
          'Legt uit waarom meten ter plaatse ertoe doet',
          'Zoekt de tijdwinst samen met de ploegen in andere stappen',
        ],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden de vijf veiligheidsregels uit en waarom elke regel ertoe doet.',
      terms: [
        { term: 'Vijf veiligheidsregels', def: 'Vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen, aarden en kortsluiten, naastgelegen delen onder spanning afschermen: altijd in deze volgorde.' },
        { term: 'Terugvoeding', def: 'Spanning die een vrijgeschakeld deel van een andere kant binnenkomt, zoals uit een aggregaat, zonnepanelen of een andere ring.' },
        { term: 'NEN 3140', def: 'Nederlandse norm voor de veilige bedrijfsvoering van laagspanningsinstallaties, gebouwd op NEN-EN 50110.' },
        { term: 'IV', def: 'Installatieverantwoordelijke: verantwoordelijk voor de veilige bedrijfsvoering van de installatie en geeft toestemming voor werk eraan.' },
        { term: 'WV', def: 'Werkverantwoordelijke: leidt één bepaalde klus ter plaatse.' },
        { term: 'Aanwijzing', def: 'De schriftelijke aanwijzing door de werkgever voor een rol, zoals VP of WV, voor bepaalde werkzaamheden en installaties.' },
      ],
    },
    {
      id: 'eng.switchgear.earthing',
      gist: 'Op MS toon je spanningsloosheid aan met een vooraf gecontroleerde aanwijzer of spanningzoeker; aard met een aardingsschakelaar of een aardgarnituur dat het kortsluitvermogen aankan.',
      title: 'Spanningsloos aantonen en aarden op MS',
      pre: [
        {
          q: 'Een monteur wil een kabel van 10.000 volt aarden. Op de schakelinstallatie (schakelkast) zit een spanningsaanwijzer: een lampje dat brandt als er spanning op staat. Het lampje is uit. Wat doet hij eerst?',
          options: ['Meteen aarden: geen licht betekent geen spanning', 'Controleren of het lampje werkt, en dan alle drie de aders aflezen', 'Een minuut wachten en dan nog een keer naar het lampje kijken', 'Een collega vragen of het lampje vanmorgen nog brandde'],
          answer: 'Controleren of het lampje werkt, en dan alle drie de aders aflezen',
          why: 'Een kapot lampje is ook uit. Pas als vaststaat dat de aanwijzer werkt, zegt “uit” iets, en dan voor alle drie de aders (draden). Daarna controleert hij de aanwijzer nog een keer. Aarden op een kabel onder spanning kan een vlamboog (een vonk die blijft staan) geven.',
        },
      ],
      parts: [
        {
          id: 'indicator',
          title: 'Het spanningsaanwijssysteem',
          teach: [
            'Regel 3, spanningsloosheid vaststellen, ziet er op MS anders uit dan op LS. Je kunt geen kleine tester tegen een 10 kV-geleider houden in een gesloten RMU. Daarom heeft de meeste MS-apparatuur een spanningsaanwijssysteem (voltage detecting system): ingebouwde capacitieve sensoren per fase met contactbussen of lampjes aan de voorkant, genormeerd in IEC 61243-5.\n\nDe monteur controleert eerst de aanwijzer zelf, met een testkastje of op een veld dat zeker onder spanning staat. Dan leest hij alle drie de fasen van de kabel af en controleert hij de aanwijzer opnieuw.',
          ],
          why: [
            'Een geleider onder spanning laadt via een kleine capaciteit een sensor op, die een signaal geeft zonder aan te raken. Dat werkt alleen als de sensor intact is, dus test je de aanwijzer vooraf op een bekend veld.',
          ],
          simpler: [
            'Een peilglas aan de zijkant van een tank laat zien hoeveel erin zit, zonder dat je het deksel opent. Een aanwijssysteem doet dat voor spanning in een gesloten kast. Maar een kapot glas toont ook leeg, dus controleer je het glas zelf.',
          ],
          ask: ['r5'],
        },
        {
          id: 'detector',
          title: 'De spanningzoeker',
          teach: [
            'Waar geleiders open liggen, zoals in oudere luchtgeïsoleerde velden of bij een kabeleind, gebruikt de monteur een spanningzoeker (voltage detector): een draagbare tester op een isolerende stok, voor de juiste spanning, vlak voor en na gebruik gecontroleerd op een deel onder spanning.\n\nDe regels van de netbeheerder zeggen welke aanwijzer als bewijs telt. Een donker lampje alleen niet: dat kan ook een kapot lampje of een kapotte sensor betekenen.',
          ],
          why: [
            'Een tester die donker blijft, kan dat doen omdat er geen spanning is of omdat hij kapot is. Door hem vlak ervoor en erna op een bekende bron te testen, bewijs je dat hij tijdens de meting werkte.',
          ],
          simpler: [
            'Een koortsthermometer die niets aanwijst, zegt weinig als je niet weet of hij werkt. Je houdt hem eerst in warm water en meet daarna pas. Voor een spanningzoeker geldt hetzelfde: test hem op een bekende bron, en dan pas op het deel.',
          ],
          ask: ['r1'],
        },
        {
          id: 'earthing',
          title: 'Aardingsschakelaar en aardgarnituur',
          teach: [
            'Dan regel 4. In een moderne RMU doet de aardingsschakelaar het: vergrendeld met de lastscheider, zodat hij alleen dicht kan als de kabelschakelaar open is. Aardingsschakelaars met een inschakelvermogen (klasse E1 of E2 in IEC 62271-102) kunnen een paar keer op een kabel onder spanning inschakelen; klasse E0 niet.\n\nOp de werkplek zelf, zoals een geopende kabel in een sleuf, plaatst de ploeg een aardgarnituur (earthing set): draagbare klemmen en kabels die alle drie de fasen met elkaar en met aarde verbinden, zichtbaar ter plaatse.',
          ],
          why: [
            'De aardingsschakelaar sluit de kabel kort naar aarde, zodat spanning die toch binnenkomt een weg met zeer lage weerstand vindt. Door de vergrendeling kan hij alleen dicht als de kabelschakelaar open is. Spanning van het andere eind ziet die niet.',
          ],
          simpler: [
            'Een bliksemafleider geeft de ontlading een dikke, korte route naar de grond, zodat ze niet door het dak en de muren zoekt. Een aarding doet dat voor onverwachte spanning: de stroom kiest de weg met de minste weerstand.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rating',
          title: 'Waarde van het aardgarnituur',
          teach: [
            'Een aardgarnituur moet berekend zijn op het kortsluitvermogen op die plek, in kA gedurende een opgegeven tijd: schakelt iemand per ongeluk in, dan moet hij de foutstroom voeren tot de beveiliging afschakelt, zonder te smelten. Een garnituur onder het kortsluitvermogen kan doorbranden precies wanneer hij nodig is.\n\nLange kabels die naast kabels onder spanning lopen, kunnen geïnduceerde spanning (induced voltage) krijgen, erin gedrukt door het magneetveld van de kabel onder spanning. Daarom worden beide einden geaard, en blijven de aardingen erop tot iedereen weg is.',
          ],
          why: [
            'Bij een fout stroomt de volle kortsluitstroom door het garnituur tot de beveiliging afschakelt. Die stroom verhit de kabels en trekt de klemmen met grote kracht uit elkaar; is het garnituur te licht, dan smelt of breekt het.',
          ],
          simpler: [
            'Een plank waar iemand over moet lopen kies je op het zwaarste gewicht dat erop kan komen, niet op een gewone situatie. Een te zwakke plank breekt precies op het moment dat iemand erop staat.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'practice',
          title: 'Aarden in de praktijk',
          teach: [
            'Ter plaatse zie je monteurs een tester in de contactbussen van elke fase steken, aardgarnituren in gelabelde tassen met hun kA-waarde, en een bord in het station waarop staat waar aardingen zitten. Typische fouten: een aanwijzer als bewijs nemen zonder hem te controleren, een garnituur te licht voor een station vlak bij een onderstation, een aarding die erop blijft als de kabel weer ingeschakeld wordt.\n\nEen scherpe vraag: “Hoe toon je hier aan dat deze kabel spanningsloos is, en is de aardgarnituur berekend op het kortsluitvermogen van dit station?”',
          ],
          why: [
            'Elke vraag ter plaatse controleert een schakel waar bewijs kan ontbreken: werkt de aanwijzer, hoeveel stroom kan hier komen, en zit er nog een aarding op. Gaat een daarvan mis, dan faalt de veiligheid onzichtbaar.',
          ],
          simpler: [
            'Voordat je op een ladder stapt, kijk je naar de poten, de sporten en of hij voor jouw gewicht gemaakt is. Zo werkt het bij aarden: je ziet dat het garnituur bij de plek past voordat je erop vertrouwt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ploeg van Liander moet een mof vervangen in een 10 kV-kabel tussen station 14 en 15. In station 14 opent de monteur de kabelschakelaar, vergrendelt hem, steekt het testkastje in de contactbussen van de spanningsaanwijzer om te controleren dat die werkt, leest alle drie de fasen af (geen spanning) en controleert de aanwijzer daarna nog eens. Pas dan sluit hij de aardingsschakelaar. Zijn collega doet hetzelfde in station 15.\n\nIn de sleuf tussen station 14 en 15 zoekt de moffenploeg de kabel op, schiet hem op afstand aan (een kabelschiettoestel slaat vanaf afstand een pen door de kabel, om te bewijzen dat hij spanningsloos is) en plaatst een aardgarnituur aan beide kanten van de mof. Het kortsluitvermogen hier is 12 kA; hun garnituur heeft een waarde van 16 kA gedurende 1 s, dus hij kan een fout voeren tot de beveiliging afschakelt. De WV legt beide stationsaardingen en beide werkaardingen vast, en ze gaan er na afloop in omgekeerde volgorde af.',
            split: 'In de sleuf',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Aanwijzer gecontroleerd, drie fasen spanningsloos, aardingsschakelaar erin. Nu jouw garnituur bij de mof, en check dat het die van 16 kA is.”',
      recall: [
        {
          q: 'Een ploeg aardt een spanningsloze kabel met een aardgarnituur: een set zware klemmen en kabels. De set kan 6.000 ampère aan. Bij een kortsluiting kan er op die plek 16.000 ampère lopen. Wat is er mis?',
          options: ['Niets: er loopt geen stroom, want de kabel is uitgeschakeld', 'De set is te licht en kan doorbranden als iemand de kabel aanzet', 'Niets, zolang de ploeg aan beide kanten van de kabel zo’n set plaatst', 'De set is te zwaar voor deze kabel, en dat vertraagt het werk'],
          answer: 'De set is te licht en kan doorbranden als iemand de kabel aanzet',
          why: 'De set is er juist voor het moment dat het misgaat. Dan moet hij de volle kortsluitstroom dragen tot de beveiliging uitschakelt. Smelt hij eerder, dan is de ploeg haar bescherming kwijt.',
        },
        {
          q: 'Op een schakelinstallatie (schakelkast) brandt een lampje (de spanningsaanwijzer) als er spanning op de kabel staat. Nu is het uit. Een nieuwe collega zegt: “Dan is de kabel dood, begin maar.” Waarom klopt dat niet?',
          options: ['Het lampje werkt op 400 volt en niet op 10.000 volt', 'Het lampje laat zien of de kabel is geaard', 'Het lampje heeft na het uitschakelen een minuut nodig', 'Het lampje kan stuk zijn, en dan is het ook uit'],
          answer: 'Het lampje kan stuk zijn, en dan is het ook uit',
          why: 'Daarom controleer je het lampje vlak voor en vlak na het aflezen, en lees je alle drie de aders (draden) af. Werkt het beide keren, dan zegt “uit” echt iets. Ga pas daarna aarden.',
        },
        {
          q: 'Een kabel is uitgeschakeld en gemeten: geen spanning. De ploeg klemt er nu een aardgarnituur op: dikke kabels die alle drie de aders (draden) met elkaar en met de aarde verbinden. Iemand zet de kabel per ongeluk aan. Wat gebeurt er?',
          hint: 'De stroom kiest de makkelijkste weg. Welke weg is dat hier?',
          options: ['De stroom loopt door de dikke kabels en de beveiliging schakelt uit', 'Een alarm op de klemmen waarschuwt de ploeg, zodat die op tijd weg kan', 'De schakelaar gaat niet dicht, want de klemmen zetten hem op slot', 'De dikke kabels houden de stroom klein, zodat aanraken geen kwaad kan'],
          answer: 'De stroom loopt door de dikke kabels en de beveiliging schakelt uit',
          why: 'De stroom kiest de makkelijke weg en niet de monteur. De kortsluiting is juist groot, zodat de beveiliging snel ingrijpt. De ploeg blijft wel van de kabel af tot alles weer is gecontroleerd.',
        },
        {
          q: 'Een lange kabel is uitgeschakeld voor werk. Ernaast, over kilometers, ligt een kabel die aan blijft. De ploeg aardt de uitgeschakelde kabel aan beide kanten. Waarom is dat nodig?',
          options: ['Dan verdeelt een kortsluiting in de kabel zich over twee sets, die dus lichter mogen zijn', 'Dan kan de beveiliging in het onderstation zien dat er wordt gewerkt', 'De kabel ernaast kan door zijn magneetveld spanning in de dode kabel wekken', 'De kabel ernaast kan warm worden en moet zijn warmte kwijt'],
          answer: 'De kabel ernaast kan door zijn magneetveld spanning in de dode kabel wekken',
          why: 'Zo komt er spanning op een kabel die toch echt is uitgeschakeld: geïnduceerde spanning. Door beide kanten te aarden blijft hij veilig. De aarding blijft zitten tot iedereen klaar en weg is.',
        },
        {
          q: 'Een ploeg gaat veilig werken aan een kabel van 10.000 volt. In de werkinstructie staan drie hulpmiddelen en één gevaar. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Spanningsaanwijssysteem', 'Vaste sensoren in een gesloten kast, met lampjes of meetpunten aan de voorkant'],
            ['Spanningzoeker', 'Losse tester op een lange stok die geen stroom geleidt'],
            ['Aardgarnituur', 'Klemmen en dikke kabels die alle aders met elkaar en met de aarde verbinden'],
            ['Geïnduceerde spanning', 'Spanning die een kabel ernaast opwekt in een uitgeschakelde kabel'],
          ],
          why: 'Met de eerste twee bewijs je dat er geen spanning op staat: de vaste sensoren bij een gesloten kast, de stok waar je bij de geleider kunt. Beide controleer je voor en na het meten. De klemmen beschermen je daarna.',
        },
        {
          q: 'Thuis houd je een kleine tester tegen een draad om te zien of er spanning op staat. Bij een schakelinstallatie (schakelkast) van 10.000 volt zitten de sensoren vast ingebouwd: het spanningsaanwijssysteem. Waarom?',
          options: ['Een tester kan 10.000 volt niet nauwkeurig genoeg meten', 'De sensoren aarden de kabel vanzelf zodra de spanning weg is', 'De kast is helemaal dicht, dus je kunt niet bij de draden', 'De sensoren maken het slot open als er spanning op staat'],
          answer: 'De kast is helemaal dicht, dus je kunt niet bij de draden',
          why: 'De kast is dicht om je te beschermen, dus een losse tester kan er niet bij. De ingebouwde sensoren geven per ader aan of er spanning is. Ook die moet je controleren voordat je ze gelooft.',
        },
      ],
      practice: [
        {
          q: 'Een kabel van 10.000 volt tussen twee netstations is kapot. Een ploeg moet hem in een geul repareren, en daar liggen meer kabels die erop lijken. Zet de stappen op volgorde, van uitschakelen tot veilig beginnen.',
          kind: 'order',
          items: [
            'In beide stations de schakelaar van de kabel openen en op slot zetten',
            'In beide stations controleren of de spanningsaanwijzer (een lampje) werkt',
            'Alle drie de aders aflezen: geen spanning. Dan de aanwijzer nog eens controleren',
            'De kabel in beide stations aarden',
            'In de geul de kabel opzoeken, er van afstand een pen door schieten, en ook daar aarden',
          ],
          why: 'Spanning kan van beide kanten komen, dus maak je beide kanten veilig. Kabel schieten (de pen) bewijst dat dit de goede is: staat er toch spanning op, dan is er niemand bij. Op de werkplek komt dan het aardgarnituur: klemmen die de aders met elkaar en met de aarde verbinden. Pas daarna begint het werk.',
        },
      ],
      situation: {
        scene: 'Je helpt een aannemer die voor meerdere netbeheerders werkt zijn gereedschap te standaardiseren. De inkoper wil één type aardgarnituur voor alle ploegen, “de lichtste, want de ploegen klagen over het gewicht”.',
        ask: 'Wat vraag je?',
        model: 'Welke kortsluitvermogens komen onze ploegen tegen? Vlak bij onderstations kan dat 16 tot 20 kA zijn, en een garnituur onder het kortsluitvermogen kan smelten als hij nodig is. Misschien twee types, een lichte voor lage kortsluitvermogens en een zware die duidelijk gemarkeerd is voor stations bij onderstations, met een regel welke waar. Kunnen we de kortsluitvermogens bij de netbeheerders opvragen?',
        rubric: [
          'Koppelt de waarde van de garnituur aan het kortsluitvermogen op de werkplek',
          'Legt uit wat er gebeurt met een te lichte garnituur',
          'Stelt een praktische regel voor in plaats van één garnituur voor alles',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit hoe een ploeg een MS-kabel spanningsloos aantoont en aardt.',
      terms: [
        { term: 'Spanningsaanwijssysteem', def: 'Ingebouwde capacitieve sensoren per fase met contactbussen of lampjes op MS-installaties, om op spanning te controleren (IEC 61243-5).' },
        { term: 'Spanningzoeker', def: 'Draagbare tester op een isolerende stok voor een bepaalde spanning, voor en na gebruik gecontroleerd op een deel onder spanning.' },
        { term: 'Aardgarnituur', def: 'Draagbare klemmen en kabels die alle fasen op de werkplek met elkaar en met aarde verbinden.' },
        { term: 'Geïnduceerde spanning', def: 'Spanning die door het magnetisch veld van kabels onder spanning in een spanningsloze kabel ernaast wordt gedrukt.' },
      ],
    },
    {
      id: 'eng.switchgear.bei',
      gist: 'Gevaarlijke schakelhandelingen vragen een aanwijzing; de IV draagt de werkplek schriftelijk over aan de WV, en pas na terugmelding mag er weer worden ingeschakeld.',
      title: 'Wie mag schakelen: aanwijzing, overdracht en BEI',
      pre: [
        {
          q: 'Een ploeg monteurs werkt de ene week voor netbeheerder Liander en de volgende week voor Stedin. Het zijn verschillende bedrijven, en toch zijn de veiligheidsregels bijna hetzelfde. Hoe komt dat?',
          options: ['Liander en Stedin nemen elkaars handboek over', 'De aannemer schrijft de regels voor allebei', 'De wet schrijft voor hoe een ploeg moet schakelen', 'Er zijn gedeelde regels afgesproken: de BEI'],
          answer: 'Er zijn gedeelde regels afgesproken: de BEI',
          why: 'De BEI bouwt op de Nederlandse veiligheidsnormen, zodat een ploeg niet bij elk bedrijf iets anders hoeft te leren. Dat voorkomt fouten. Elke netbeheerder kan er nog wel iets aan toevoegen.',
        },
      ],
      parts: [
        {
          id: 'sector',
          title: 'BEI-BHS en BEI-BLS',
          teach: [
            'Nederlandse netbeheerders delen hun sectorregels: BEI-BHS voor hoogspanning, wat in de praktijk MS en hoger betekent, en BEI-BLS voor laagspanning. Ze maken van NEN 3840 en NEN 3140 één manier van bedrijfsvoering en één aanwijzingsbeleid voor de hele sector, zodat een ploeg van een aannemer op dezelfde manier werkt bij Liander, Stedin of Enexis.\n\nElke netbeheerder voegt daar eigen aanvullingen aan toe. TenneT voegt bijvoorbeeld regels toe voor zijn platforms op zee.',
          ],
          why: [
            'Gedeelde sectorregels maken werkwijze en aanwijzing voor alle netbeheerders gelijk. Een aannemer hoeft dan niet bij elke beheerder opnieuw te leren wat een handeling inhoudt, en fouten door verwarring nemen af.',
          ],
          simpler: [
            'Een voetbalcompetitie heeft gedeelde spelregels voor alle clubs, met per club eigen huisregels. Zo kan een scheidsrechter overal fluiten zonder opnieuw te hoeven leren hoe het spel werkt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'actions',
          title: 'Bedieningshandelingen en aanwijzing',
          teach: [
            'Kijken mag, schakelen niet zomaar. Een bedieningshandeling (operating action) die gevaar kan opleveren, zoals een MS-vermogensschakelaar uitrijden, mag alleen iemand doen die ervoor is opgeleid en aangewezen. Bij netbeheerders geldt dat volgens hun eigen regels, de BEI, ook voor schakelen op afstand. Een storingsmelding aflezen is geen bediening.\n\nDe schriftelijke aanwijzing zegt ook of iemand uit zichzelf mag schakelen of alleen op opdracht van de IV of WV. Hoe een schakelprogramma (switching plan) geschreven en goedgekeurd wordt, staat in Netbedrijf en assetmanagement.',
          ],
          why: [
            'De aanwijzing hangt aan het gevaar van de handeling: wie een vermogensschakelaar uitrijdt, staat dicht bij energie die bij een fout vrijkomt. Op afstand sta je zelf veilig, maar een ander kan op dat moment aan het net werken.',
          ],
          simpler: [
            'Een cirkelzaag gebruik je pas na een training, terwijl een schroevendraaier iedereen mag pakken. Het verschil zit in wat er gebeurt als iemand een fout maakt, niet in hoe vaak je het gereedschap gebruikt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'handover',
          title: 'Overdracht en terugmelding',
          teach: [
            'De kern van veilig werken is de overdracht (handover). De IV, of het bedrijfsvoeringscentrum namens hem, maakt de werkplek veilig en draagt hem over aan de WV: schriftelijk, met wat er uitgeschakeld is, waar de sloten en aardingen zitten, en waar het veilige gebied ophoudt.\n\nAan het eind meldt de WV terug (handback): iedereen weg, werkaardingen eraf, gereedschap eruit. Pas dan mag de IV weer inschakelen. Twee klussen op één sectie betekent twee overdrachten, en weer inschakelen wacht op allebei.',
          ],
          why: [
            'Een verantwoordelijke tegelijk voorkomt dat twee mensen denken dat de ander het regelt. De schriftelijke overdracht legt vast wat veilig is, en de terugmelding bewijst dat niemand meer in het gebied staat voordat het weer onder spanning komt.',
          ],
          simpler: [
            'Bij een estafette gaat de stok in een vak van hand naar hand: pas als de aflopende loper hem loslaat en de nieuwe hem vast heeft, is de wissel klaar. Zo draagt de IV de werkplek over, en later weer terug.',
          ],
          example: {
            kind: 'faded',
            text: 'Stedin plant op één dag twee klussen op dezelfde 10 kV-kabelsectie: een mofreparatie door ploeg A en een kabelomlegging voor een nieuwe weg door ploeg B, een aannemer. De planner stelt één overdracht voor aan de WV van ploeg A, “die ploeg B eronder kan laten werken, dat scheelt tijd”.',
            ask: 'Wat zou je controleren, en wat stel je voor?',
            reveal: 'Eén overdracht voor twee ploegen betekent dat ploeg B werkt in een veilig gebied dat hij nooit heeft ontvangen en dat zijn eigen WV niet heeft gecontroleerd. Meldt ploeg A eerst terug, dan kan de IV inschakelen terwijl ploeg B nog in de sleuf staat.\n\nStel twee overdrachten voor, één per WV, elk met eigen sloten en werkaardingen, en een regel dat de sectie pas weer ingeschakeld wordt als allebei hebben teruggemeld. De tijdwinst kan komen uit één gedeelde schakelactie: één keer uitschakelen, één keer aarden in de stations, en twee keer overdragen. Vraag het bedrijfsvoeringscentrum of zijn formulier twee WV’s op één sectie ondersteunt.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'repeat',
          title: 'Herhaalprocedure en rol van IV',
          teach: [
            'Opdrachten per telefoon of portofoon volgen een herhaalprocedure (repeat-back): de ontvanger herhaalt de opdracht woord voor woord, de zender bevestigt, en pas dan wordt hij uitgevoerd en gereedgemeld. Zo vang je het verkeerde stationsnummer of de verkeerde schakelaar op voordat het te laat is.\n\nIn een grote organisatie wordt de rol van IV opgeknipt: per regio, per type installatie, per dienst. NEN 3840 vraagt dat alleen te doen waar het nodig is, want elke grens tussen twee IV’s is een plek waar iets tussen wal en schip kan vallen.',
          ],
          why: [
            'Door een opdracht woord voor woord terug te zeggen laat de ontvanger zien wat hij echt gehoord heeft. De zender hoort een verhaspeling, zoals een verkeerd stationsnummer, direct en kan corrigeren voordat er geschakeld wordt.',
          ],
          simpler: [
            'Een ober herhaalt de bestelling aan tafel, zodat je hoort of het goed is opgeschreven. Een foute bestelling vang je zo aan tafel, niet pas als het bord in de keuken staat.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Overdrachten in de praktijk',
          teach: [
            'In de praktijk zie je overdrachtsformulieren, steeds vaker in een app, aardingsregisters in het station, en medewerkers van het bedrijfsvoeringscentrum die streng zijn op de exacte herhaling. Typische fouten: alleen een mondelinge overdracht, een tweede ploeg die begint op een overdracht voor de eerste, een sectie die weer ingeschakeld wordt terwijl er nog een werkaarding op zat.\n\nExperts discussiëren of digitale overdrachten werk veiliger maken of uitnodigen tot doorklikken. Een scherpe vraag: “Laat me de overdracht voor deze klus zien: wat staat er als veilig, en wie heeft teruggemeld?”',
          ],
          why: [
            'Een formulier is alleen veilig als het klopt met de situatie ter plaatse. Daarom vraag je bij elke klus naar het formulier: wat erop staat is veilig gemaakt, en wat ontbreekt, is dat niet.',
          ],
          simpler: [
            'Voor een reis loop je een paklijst af: wat erop staat zit in de tas, en wat ontbreekt val je op. Een overdrachtsformulier werkt zo: het dwingt je elk punt te benoemen voordat iemand vertrekt.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Herhaal maar: station 23, kabel naar 24, aardingsschakelaar erin. Correct, ga je gang.”',
      recall: [
        {
          q: 'Er zijn Nederlandse normen voor veilig werken aan elektriciteit. Daarnaast hebben de netbeheerders de BEI. Een aannemer vraagt waarom er twee stapels papier zijn. Wat voegt de BEI toe?',
          hint: 'De normen zijn algemeen. Wat wil een aannemer die voor meerdere netbeheerders werkt?',
          options: ['De BEI vervangt de normen, die nog wel voor huizen gelden', 'De BEI regelt wat netbeheerders voor het werk betalen', 'De BEI maakt van de normen één gedeelde werkwijze', 'De BEI geeft per station de schakelstappen op een rij'],
          answer: 'De BEI maakt van de normen één gedeelde werkwijze',
          why: 'De normen gelden voor iedereen en laten ruimte over. De netbeheerders hebben die ruimte samen ingevuld, ook wie wat mag. De normen blijven dus gewoon gelden, en de stappen voor één klus staan in een apart plan.',
        },
        {
          lintOk: 'SF6 klinkt gevaarlijk, dus ook het aflezen van de meter lijkt een taak voor een aangewezen persoon; er wordt niets bediend.',
          q: 'In een station van 10.000 volt mag je sommige dingen pas doen als je ervoor bent opgeleid en je werkgever je schriftelijk heeft aangewezen, omdat het gevaar kan opleveren. Voor welke van deze vier geldt dat?',
          hint: 'Stel je elke handeling voor. Waar staat de persoon, en wat gebeurt er met hem als het misgaat?',
          options: ['Een vermogensschakelaar op wielen uit zijn kast rijden', 'Op een bedieningspaneel verderop een storingsmelding lezen', 'De meter aflezen die laat zien hoeveel gas er in de kast zit', 'Op de tekening kijken of een schakelaar open staat'],
          answer: 'Een vermogensschakelaar op wielen uit zijn kast rijden',
          why: 'Bij het uitrijden sta je vlak bij delen onder spanning. Gaat dat mis, dan sta je naast een vlamboog (een vonk die blijft staan). Lezen en kijken verandert niets. Let op: volgens de BEI vraagt bij netbeheerders ook schakelen op afstand een aanwijzing. En het station in mag je alleen met iemand die daar bevoegd is.',
        },
        {
          q: 'Een kabel is uitgezet, op slot gedaan en geaard. De installatieverantwoordelijke belt de leider van de ploeg: “Alles is uit, jullie kunnen aan het werk.” Wat doet de ploegleider?',
          options: ['Beginnen, want de installatieverantwoordelijke gaat hierover', 'Wachten tot op papier staat wat uit is en waar het veilig is', 'Zelf de sloten nalopen, en beginnen als ze dicht zijn', 'Zelf de kabel nameten, en beginnen als er niets op staat'],
          answer: 'Wachten tot op papier staat wat uit is en waar het veilig is',
          why: 'Eén kast verder kan nog spanning staan. Op papier staat wat uit is, waar sloten en aardingen zitten en waar het veilige gebied ophoudt. Na een telefoontje onthoudt iedereen net iets anders. Sloten bekijken of meten moet ook, maar alleen daarop beginnen is gevaarlijk: je kent de grens nog niet.',
        },
        {
          q: 'Bij een netbeheerder is één persoon, de IV (installatieverantwoordelijke), verantwoordelijk voor de veiligheid van een installatie. Iemand stelt voor om die taak over vier mensen te verdelen. De norm zegt: doe dat alleen waar het echt nodig is. Waarom?',
          options: ['Vier mensen kosten meer overleg, en dat maakt het werk duurder', 'Een werkgever mag per installatie maar één brief schrijven', 'Vier mensen hebben ieder een eigen opleiding nodig', 'Tussen twee mensen kan een taak blijven liggen'],
          answer: 'Tussen twee mensen kan een taak blijven liggen',
          why: 'Ieder denkt soms dat de ander het regelt. Bij een schakelaar die open moet, kan dat levensgevaarlijk zijn. Is verdelen toch nodig, dan moet de grens tussen de taken heel duidelijk zijn.',
        },
        {
          q: 'Een aannemer die in stations van 10.000 volt werkt, krijgt een kaartje met vier begrippen. Welke uitleg hoort bij welk begrip?',
          kind: 'match',
          pairs: [
            ['BEI-BHS', 'De veiligheidsregels die de netbeheerders samen gebruiken voor hoge spanning'],
            ['Bedieningshandeling', 'Iets bedienen wat gevaar kan geven, zoals een vermogensschakelaar uit zijn kast rijden'],
            ['Overdracht', 'Op papier doorgeven wat veilig is gemaakt, en na het werk weer terug'],
            ['Herhaalprocedure', 'Een opdracht door de telefoon woord voor woord nazeggen voordat je hem uitvoert'],
          ],
          why: 'Het herhalen vangt een verkeerd stationsnummer op voordat iemand de verkeerde schakelaar omzet. De overdracht doet hetzelfde voor de werkplek: iedereen weet waar het veilig is en waar niet.',
        },
      ],
      practice: [
        {
          q: 'Een ploeg repareert een installatie van 10.000 volt. De installatieverantwoordelijke (IV) gaat over de installatie, de werkverantwoordelijke (WV) leidt de ploeg. Zet op volgorde wat er gebeurt.',
          kind: 'order',
          items: [
            'De IV of de controlekamer laat de werkplek veilig maken',
            'De IV geeft op papier aan de WV door wat veilig is',
            'De ploeg doet het werk',
            'De WV meldt: iedereen is weg en onze aardingen zijn eraf',
            'De IV laat de stroom weer aanzetten',
          ],
          why: 'De stroom mag pas aan na de melding van de WV. Tot die tijd weet de IV niet zeker of er nog iemand aan de kabel staat. Ook de aarding in het station moet er eerst af. Zijn er twee ploegen, dan wacht hij op allebei.',
        },
      ],
      situation: {
        scene: 'Je zit in een lean-project bij een regionale netbeheerder om de schakeltijd te verkorten. Een teamleider stelt voor de herhaalprocedure over de portofoon te schrappen voor “simpele” schakelstappen, omdat “het de portofoontijd verdubbelt en iedereen weet wat hij doet”.',
        ask: 'Hoe reageer je?',
        model: 'Aan de herhaalprocedure zou ik niet komen: die vangt juist het verkeerde station of de verkeerde schakelaar op bij de simpele stappen, waar de aandacht wegzakt. Waar gaat de schakeltijd echt naartoe? Vaak is het wachten op de portofoon, rijden tussen stations of schakelprogramma’s die niet klaar zijn. Kunnen we een paar schakeldagen van begin tot eind meten en daar eerst kijken?',
        rubric: [
          'Houdt de herhaalprocedure en legt uit wat die opvangt',
          'Merkt op dat fouten juist bij simpele stappen doorglippen',
          'Stelt voor te meten waar de schakeltijd echt naartoe gaat',
        ],
      },
      sayIt: 'Leg een nieuwe projectmanager in 60 seconden uit wat een overdracht tussen IV en WV is en waarom die schriftelijk moet.',
      terms: [
        { term: 'BEI-BHS', def: 'De gedeelde regels van de Nederlandse netbeheerders voor bedrijfsvoering van en werk aan hoogspanningsinstallaties, MS en hoger, gebouwd op NEN 3840.' },
        { term: 'BEI-BLS', def: 'De gedeelde regels van de Nederlandse netbeheerders voor bedrijfsvoering van en werk aan laagspanningsinstallaties, gebouwd op NEN 3140.' },
        { term: 'Bedieningshandeling', def: 'Een handeling aan een installatie, zoals een schakelaar uitrijden, die gevaar kan opleveren en een opgeleid, aangewezen persoon vraagt.' },
        { term: 'Overdracht', def: 'Het schriftelijk overdragen van een veilige werkplek van IV aan WV, en na het werk terug van WV aan IV.' },
        { term: 'Herhaalprocedure', def: 'De ontvanger herhaalt een schakelopdracht woord voor woord en de zender bevestigt voordat hij wordt uitgevoerd.' },
      ],
    },
    {
      id: 'eng.switchgear.customer',
      gist: 'Achter de eigendomsgrens is de klant verantwoordelijk: met een IV, een periodieke inspectie en een hoofdbeveiliging die selectief moet zijn met die van de netbeheerder.',
      title: 'De eigen MS-installatie van de klant',
      pre: [
        {
          lintOk: 'De leverancier is de partij die een klant kent van de rekening; de verantwoordelijkheid ligt bij de eigenaar.',
          q: 'Een fabriek krijgt stroom van 10.000 volt. Achter de aansluiting is een ruimte met schakelinstallaties (schakelkasten) en een transformator. Wie moet zorgen dat die ruimte veilig is?',
          options: ['De fabriek zelf: die wijst een verantwoordelijke aan', 'De netbeheerder, want de ruimte zit vast aan zijn net', 'De installateur die de ruimte ooit heeft gebouwd', 'Het energiebedrijf dat de stroom levert'],
          answer: 'De fabriek zelf: die wijst een verantwoordelijke aan',
          why: 'Wat achter de aansluiting staat, is van de fabriek, net als de groepenkast bij jou thuis van jou is. Heeft de fabriek zelf geen kennis van zulke spanning, dan huurt ze iemand in. Verantwoordelijk blijft ze zelf. Die persoon heet de installatieverantwoordelijke (IV).',
        },
      ],
      parts: [
        {
          id: 'station',
          title: 'Eigendomsgrens en eigen IV',
          model: { id: 'eng.switchgear.customer.station', after: 0 },
          teach: [
            'Een grote klant, zoals een fabriek, ziekenhuis of datacenter, heeft vaak een eigen MS-installatie: een klantstation (customer station) met eigen schakelinstallatie, transformatoren en kabels achter de netaansluiting. De eigendomsgrens (ownership boundary), vastgelegd in de aansluitovereenkomst (connection agreement), verdeelt het: aan de ene kant de netbeheerder, aan de andere kant de klant.\n\nAchter die grens is de klant eigenaar en verantwoordelijk. Volgens NEN 3840 betekent dat een IV voor de installatie, vaak een externe IV van een servicebedrijf als het bedrijf zelf geen MS-kennis heeft.',
          ],
          why: [
            'De netbeheerder kan alleen beheren wat hij bezit en kent. Daarom legt de aansluitovereenkomst vast waar zijn verantwoordelijkheid ophoudt, en moet de klant daarachter zelf iemand aanwijzen die de installatie veilig bedrijft.',
          ],
          simpler: [
            'Bij de brievenbus houdt de bezorger op: wat erin ligt is van jou. Zo werkt de eigendomsgrens: voorbij die grens ben jij eigenaar en dus ook degene die moet zorgen dat het veilig blijft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'protection',
          title: 'De hoofdbeveiliging van de klant',
          teach: [
            'De netbeheerder stelt eisen aan de grens. De belangrijkste is de hoofdbeveiliging (main protection): de inkomende vermogensschakelaar van de klant met relais die sneller moeten afschakelen dan de schakelaar van het veld van de netbeheerder, zodat een fout in de fabriek niet de hele streng platlegt. Dat is selectiviteit over de grens heen.\n\nSchakelt het relais van de netbeheerder af na 0,7 s, en is de tijdtrap 0,3 s, dan moet de hoofdbeveiliging van de klant binnen 0,4 s afschakelen.',
          ],
          why: [
            'Door de hoofdbeveiliging van de klant sneller in te stellen dan het relais van de netbeheerder, schakelt een fout in de fabriek af voordat de streng reageert. Het verschil in tijd is de tijdtrap.',
          ],
          simpler: [
            'In een winkelcentrum springt bij kortsluiting in een winkel de groep van die winkel uit, niet de groep van het hele centrum. Zo blijven de andere winkels licht houden.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inspection',
          title: 'Inspectie en stand der techniek',
          teach: [
            'NEN 3840 vraagt een periodieke inspectie (periodic inspection): minstens eens per jaar een visuele controle van de schakelruimten, en de IV beslist of er metingen nodig zijn, zoals aardverspreidingsweerstand (earth resistance), thermografie (warmtebeelden) of partiële ontladingen (partial discharge), kleine vonkjes in isolatie.\n\nDe maatstaf is de stand der techniek (state of the art): het veiligheidsniveau van nu, niet dat van het bouwjaar. Volgens NEN 3840 is een afwijking daarvan een gebrek, en de IV beoordeelt het risico, van “nu uitschakelen” tot “accepteren”.',
          ],
          why: [
            'Isolatie, contacten en verbindingen verouderen langzaam en onzichtbaar, tot een fout. Periodiek kijken en meten vindt de veroudering voordat ze een storing wordt, en vergelijken met de stand van nu laat zien wat niet meer volstaat.',
          ],
          simpler: [
            'Bij een speeltuin kijkt de beheerder periodiek naar roest, losse bouten en versleten scharnieren, ook als niemand klaagt. Veel gebreken zie je alleen door er gericht naar te kijken.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'old',
          title: 'Oude installaties en het net',
          teach: [
            'Veel klantinstallaties zijn oud: oliegevulde vermogensschakelaars uit de jaren zeventig of tachtig, velden zonder interne-boogklasse, relais met instellingen die niemand kan vinden. Onderhoud schiet er vaak bij in omdat de installatie “gewoon werkt” en uitschakelen de productie stillegt.\n\nAls het net verandert, merkt de klant dat misschien niet: een hoger kortsluitvermogen, nieuwe instellingen bij de netbeheerder. De netbeheerder informeert; de klant moet handelen.',
          ],
          why: [
            'Een installatie is gebouwd voor het kortsluitvermogen van toen. Groeit het net, dan stroomt er bij een fout meer stroom dan de schakelaars aankunnen, ook als de klant zelf niets veranderde.',
          ],
          simpler: [
            'Een oude schuur is gebouwd voor wat er toen op het erf kwam: een kleine tractor. Komt er later een veel zwaardere machine, dan houdt de vloer dat misschien niet. Het gebouw is niet veranderd, de belasting wel.',
          ],
          ask: ['r5'],
        },
        {
          id: 'practice',
          title: 'De klantkant in de praktijk',
          teach: [
            'In de praktijk zie je een afgesloten MS-ruimte met de naam van de IV op de deur, een inspectierapport met openstaande gebreken, en een schakelpunt van de netbeheerder waar de fabriek niet aan mag komen. Experts discussiëren over externe IV’s die twee keer per jaar langskomen: hebben die het echt in de hand?\n\nEen scherpe vraag bij een fabriek: “Wie is jullie IV voor de MS-installatie, wanneer was de laatste inspectie, en wat staat daar nog van open?”',
          ],
          why: [
            'Een externe IV ziet alleen wat er tijdens een bezoek te zien is. Gebreken die zich tussendoor ontwikkelen, zoals een verdwenen instelling of een schakelaar die onder zijn waarde komt, blijven onopgemerkt tot de volgende fout.',
          ],
          simpler: [
            'Een imker kijkt in de kasten, niet alleen naar buiten: de bijen kunnen van buiten gezond lijken terwijl er een ziekte in de raten zit. Een inspecteur die af en toe langskomt ziet dus vooral wat zichtbaar is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een levensmiddelenfabriek in Brabant heeft een eigen 10 kV-installatie uit 1986: oliegevulde vermogensschakelaars, relais uit hetzelfde jaar, laatste onderhoud twaalf jaar geleden. De rol van IV ligt bij de technisch manager, die geen MS-opleiding heeft. Enexis laat de fabriek weten dat zijn relais op de streng nu op 0,7 s staat, met een tijdtrap van 0,3 s, en dat het kortsluitvermogen bij de aansluiting gestegen is naar 15 kA. De vermogensschakelaars hebben een waarde van 12,5 kA.',
            ask: 'Wat zet je op de actielijst van de fabriek, en in welke volgorde?',
            reveal: 'Eerst de rol: wijs een bekwame IV aan, intern of extern, want de huidige IV kan MS-risico’s niet beoordelen. Dan het dringende gebrek: de schakelaars hebben een waarde van 12,5 kA op een plek van 15 kA, dus een zware fout wordt misschien niet onderbroken; de IV besluit over tijdelijke maatregelen en plant vervanging.\n\nDe hoofdbeveiliging moet binnen 0,4 s afschakelen, een tijdtrap eerder dan het relais van Enexis; controleer de oude relaisinstellingen daartegen, anders legt de volgende fout in de fabriek ook de streng van Enexis plat. Daarna een inspectie volgens de stand der techniek, en een onderhoudsplan met geplande stilstanden, afgestemd met de productie.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is de klantkant van de grens. Wij geven het kortsluitvermogen en de instelling door; zij moeten ermee aan de slag.”',
      recall: [
        {
          q: 'Een fabriek en een woonwijk hangen aan dezelfde stroomkabel. De netbeheerder schakelt die kabel bij kortsluiting na 1 seconde uit. De fabriek heeft ook een eigen beveiliging. Hoe snel moet die zijn bij een kortsluiting in de fabriek?',
          hint: 'Twee beveiligingen zien dezelfde fout in de fabriek. Wat merken de buren als de verkeerde eerst uitgaat?',
          options: ['Sneller dan 1 seconde, zodat de wijk stroom houdt', 'Ook 1 seconde, zodat beide tegelijk uitschakelen', 'Trager dan 1 seconde, zodat de netbeheerder eerst kan ingrijpen', 'Dat maakt niet uit, want de netbeheerder schakelt toch uit'],
          answer: 'Sneller dan 1 seconde, zodat de wijk stroom houdt',
          why: 'Is de hoofdbeveiliging van de fabriek eerder, dan is de fout weg voordat de netbeheerder iets hoeft te doen. Alleen de fabriek zit dan zonder stroom. Er moet wel genoeg tijd tussen zitten, meestal minstens 0,3 seconde.',
        },
        {
          lintOk: 'De terreingrens is een logische gok voor een eigendomsgrens; de les wijst naar de aansluitovereenkomst.',
          q: 'In een fabriek staat een ruimte met schakelinstallaties (schakelkasten) van 10.000 volt. Een deel is van de netbeheerder, een deel van de fabriek. Er gaat een kast stuk. Hoe weet je wie hem moet repareren?',
          options: ['Kijken aan welke kant van de meter de kast staat', 'Kijken of de kast binnen of buiten het hek staat', 'Kijken in het contract waar de grens ligt', 'Kijken wie de kast het laatst heeft bediend'],
          answer: 'Kijken in het contract waar de grens ligt',
          why: 'In het aansluitcontract staat de eigendomsgrens: tot welk punt de spullen van de netbeheerder zijn. Alles daarachter is van de fabriek, ook als het in dezelfde ruimte staat. Een hek of een meter zegt daar niets over.',
        },
        {
          lintOk: 'De handleiding is waar je bij onderhoud naar kijkt; de norm neemt het veiligheidsniveau van nu.',
          q: 'Een inspecteur controleert de schakelinstallaties (schakelkasten) van een fabriek. Ze komen uit 1978. De fabrieksbaas zegt: “Toen ze werden gebouwd, waren ze goedgekeurd.” Waaraan toetst de inspecteur?',
          options: ['Aan de regels van 1978, zolang de kasten niet zijn verbouwd', 'Aan de voorschriften van de maker, zolang die er nog zijn', 'Aan de eisen van de netbeheerder, want die levert de stroom', 'Aan het veiligheidsniveau van nu, ook al zijn ze oud'],
          answer: 'Aan het veiligheidsniveau van nu, ook al zijn ze oud',
          why: 'De mensen die er nu werken, lopen nu het risico. Daarom telt de stand der techniek: wat we vandaag veilig vinden. Een verschil daarmee is een gebrek, en de verantwoordelijke beoordeelt hoe groot het risico is. De regels van 1978 leggen uit waarom de kast zo gebouwd is, niet of hij nu veilig genoeg is.',
        },
        {
          q: 'Een fabriek heeft een eigen ruimte met schakelinstallaties (schakelkasten) van 10.000 volt. Er is nooit iets mis, dus er komt nooit iemand. Hoe vaak moet er volgens de norm minstens iemand gaan kijken?',
          options: ['Na een storing in de ruimte', 'Eén keer per jaar, storing of niet', 'Eén keer per vijf jaar, bij een keuring', 'Als er iets wordt verbouwd in de ruimte'],
          answer: 'Eén keer per jaar, storing of niet',
          why: 'Vocht, stof en losse verbindingen zie je bij een rondje al, voordat ze een storing geven. In vijf jaar kan er te veel gebeuren. De verantwoordelijke beslist of er ook moet worden gemeten, bijvoorbeeld met een warmtecamera.',
        },
        {
          q: 'Een fabriek met een eigen installatie van 10.000 volt praat met de netbeheerder. In het verslag staan vier begrippen. Welke uitleg hoort bij welk begrip?',
          kind: 'match',
          pairs: [
            ['Klantstation', 'Eigen ruimte van een grote klant met schakelkasten en transformatoren'],
            ['Eigendomsgrens', 'Punt waar de spullen van de netbeheerder ophouden en die van de klant beginnen'],
            ['Hoofdbeveiliging', 'Vermogensschakelaar waar de stroom binnenkomt, sneller ingesteld dan die van de netbeheerder'],
            ['Stand der techniek', 'Wat we nu veilig vinden, ook voor een oude installatie'],
          ],
          why: 'De grens bepaalt wie iets moet repareren. De snelle hoofdbeveiliging zorgt dat een fout in de fabriek binnen de fabriek blijft. De laatste is de maatlat bij een keuring.',
        },
        {
          q: 'In de hoogspanningsruimte van een fabriek zit al twintig jaar dezelfde beveiliging. Het stroomnet eromheen is veranderd, en de instellingen kloppen niet meer. De netbeheerder heeft dat gemeld. Wie moet ze laten aanpassen?',
          options: ['De netbeheerder, want hij heeft het net veranderd', 'De fabriek, want de ruimte achter de aansluiting is van haar', 'De installateur, want hij heeft de beveiliging ingesteld', 'De toezichthouder, want die controleert de instellingen'],
          answer: 'De fabriek, want de ruimte achter de aansluiting is van haar',
          why: 'De netbeheerder moet het laten weten, maar mag niet zomaar aan andermans installatie komen. Doet de fabriek niets, dan kan een fout in de fabriek ook de buren zonder stroom zetten.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek heeft oude schakelinstallaties (schakelkasten) van 10.000 volt. Niemand is er verantwoordelijk voor, en een paar vermogensschakelaars kunnen bij een zware kortsluiting openbarsten. Zet op volgorde: eerst wie erover gaat, dan van dringend naar minder dringend.',
          kind: 'order',
          items: [
            'Iemand die zulke installaties kent aanstellen als installatieverantwoordelijke (IV)',
            'De vermogensschakelaars aanpakken die kunnen openbarsten',
            'Controleren of de beveiliging op tijd uitschakelt',
            'Een plan maken voor keuring en onderhoud in de jaren erna',
          ],
          why: 'Zonder iemand met kennis kan niemand het gevaar beoordelen. Daarna gaat voor wat mensen kan verwonden. De beveiliging bepaalt hoelang een fout duurt en wie er mee uitvalt. Het plan houdt het daarna veilig.',
        },
      ],
      situation: {
        scene: 'Je bent bij een kunststoffabriek die 24/7 draait. De fabrieksmanager zegt: “Onze MS-ruimte is de zaak van de netbeheerder, die komen langs als er iets kapot is. We hebben geen tijd om stil te leggen voor onderhoud.”',
        ask: 'Wat vraag je?',
        model: 'Waar ligt de eigendomsgrens in jullie aansluitovereenkomst? Daarachter is de installatie van jullie, inclusief de plicht om een IV te hebben, te inspecteren en te onderhouden. Wie is nu jullie IV, en wanneer was de laatste inspectie? Als stilstand het probleem is, kunnen we die dan met de productie plannen, bijvoorbeeld tijdens een jaarlijkse stop, in plaats van te wachten tot een schakelaar bij een fout faalt?',
        rubric: [
          'Maakt via de eigendomsgrens duidelijk wie wat bezit',
          'Noemt de plichten van de klant: IV, inspectie, onderhoud',
          'Maakt van het stilstandprobleem een planningsvraag',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden uit wat het voor hem betekent om eigenaar van een MS-installatie te zijn.',
      terms: [
        { term: 'Klantstation', def: 'De eigen MS-installatie van een grote klant, met schakelinstallatie en transformatoren achter de netaansluiting.' },
        { term: 'Eigendomsgrens', def: 'Het punt, vastgelegd in de aansluitovereenkomst, waar de apparatuur van de netbeheerder ophoudt en die van de klant begint.' },
        { term: 'Hoofdbeveiliging', def: 'De inkomende vermogensschakelaar en relais van de klant, ingesteld om sneller af te schakelen dan de beveiliging van de netbeheerder.' },
        { term: 'Periodieke inspectie', def: 'De terugkerende controle van een installatie volgens NEN 3840, minstens een jaarlijkse visuele controle, plus metingen waar de IV dat besluit.' },
        { term: 'Stand der techniek', def: 'Het veiligheidsniveau van nu, waartegen een installatie wordt beoordeeld, welk bouwjaar ze ook heeft.' },
      ],
    },
  ],
};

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
          q: 'Welk apparaat kan een kortsluitstroom van duizenden ampères veilig onderbreken en daarna weer inschakelen?',
          options: ['Een scheider met motoraandrijving', 'Een lastscheider', 'Een vermogensschakelaar', 'Een zekering'],
          answer: 'Een vermogensschakelaar',
          why: 'Alleen een vermogensschakelaar kan kortsluitstromen herhaaldelijk onderbreken; een zekering doet het één keer en moet dan vervangen worden.',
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
          q: 'Een netbeheerder kiest een vermogensschakelaar voor een veld op een 10 kV-rail, waar bij een fout enkele honderden MVA beschikbaar is. Waarvoor moet de schakelaar vooral gebouwd zijn?',
          options: ['De normale belastingstroom van de ring, plus wat marge', 'De spanning van het hoogspanningsnet erachter', 'Het kortsluitvermogen op zijn plek in het net', 'De snelheid waarmee het relais zijn signaal geeft'],
          answer: 'Het kortsluitvermogen op zijn plek in het net',
          why: 'Een vermogensschakelaar moet zwaarder zijn dan het kortsluitvermogen op zijn plek: hij moet de fout kunnen onderbreken die daar kan ontstaan. De belastingstroom is een lagere, aparte waarde.',
        },
        {
          q: 'In een installatie voor middenspanning zit naast de gewone schakelaars ook een scheider. Waarvoor gebruik je een scheider?',
          hint: 'Zijn contacten zijn niet gemaakt om een vlamboog te doven. Wat volgt daaruit voor het moment waarop je hem bedient?',
          options: ['Om stroomloos een veilige opening te maken tussen twee delen', 'Om een kortsluiting te onderbreken als het relais dat vraagt', 'Om de volle belastingstroom van de ring in en uit te schakelen', 'Om één keer door te smelten bij een fout en dan te vervangen'],
          answer: 'Om stroomloos een veilige opening te maken tussen twee delen',
          why: 'Een scheider kan geen vlamboog doven. Trek je hem open terwijl er stroom loopt, dan blijft de boog staan, en dat is levensgevaarlijk. Een andere schakelaar onderbreekt dus eerst de stroom; de scheider zorgt daarna voor de veilige afstand.',
        },
        {
          q: 'Wat gebeurt er met een zekering nadat hij een fout heeft onderbroken?',
          hint: 'Bedenk wat er binnenin echt gebeurt als er te veel stroom loopt.',
          options: ['Hij reset zichzelf na een paar seconden', 'Een relais sluit hem weer vanuit het bedrijfsvoeringscentrum', 'Hij schakelt over naar de andere kant van de ring', 'Hij is doorgesmolten en moet vervangen worden'],
          answer: 'Hij is doorgesmolten en moet vervangen worden',
          why: 'In de zekering zit een dun draadje of strookje dat bij een te grote stroom smelt. Dat onderbreekt de fout, maar het is dan weg. Een vermogensschakelaar kan het wel telkens opnieuw.',
        },
        {
          q: 'Welk apparaat wordt in een netstation meestal voor de ringkabels gebruikt?',
          options: ['Een schakelaar met relais', 'Een lastscheider', 'Een zekering', 'Een gewone scheider'],
          answer: 'Een lastscheider',
          why: 'Bij werk aan de ring wil je stukken in- en uitschakelen terwijl er gewoon stroom loopt. Dat kan een lastscheider, en een scheider niet. Kortsluitingen hoeft hij niet te onderbreken: dat doet de vermogensschakelaar in het onderstation.',
        },
        {
          q: 'Koppel elk apparaat aan wat het kan.',
          kind: 'match',
          pairs: [
            ['Vermogensschakelaar', 'Schakelt belasting en onderbreekt kortsluiting, telkens opnieuw'],
            ['Lastscheider', 'Schakelt belasting, maar onderbreekt geen kortsluiting'],
            ['Zekering', 'Onderbreekt een fout door te smelten, één keer'],
            ['Scheider', 'Wordt alleen stroomloos bediend, voor een veilige scheiding'],
          ],
          why: 'Wat een apparaat kan inschakelen en onderbreken bepaalt waar het hoort: alleen de vermogensschakelaar onderbreekt een kortsluiting herhaaldelijk, en de scheider hoort bij stroomloos werk.',
        },
        {
          q: 'Wat zorgt ervoor dat een vermogensschakelaar opent bij een kabelfout in de ring?',
          hint: 'Bedenk hoe de schakelaar te weten komt dat er ver van zijn contacten een kabelfout is.',
          options: ['Een monteur die ter plaatse de schakelaar bedient', 'Het beveiligingsrelais dat de fout ziet en hem opdracht geeft', 'De foutstroom zelf, die de contacten uit elkaar drukt', 'Een zekering in de kabel die eerst doorsmelt'],
          answer: 'Het beveiligingsrelais dat de fout ziet en hem opdracht geeft',
          why: 'Het relais bewaakt de stroom en geeft de opdracht om te openen als het een fout ziet. De schakelaar zelf onderbreekt de stroom, telkens opnieuw.',
        },
      ],
      practice: [
        {
          q: 'Er gaat iets mis met een kabel van een middenspanningsring. Zet op volgorde wat er gebeurt, van eerst naar laatst.',
          kind: 'order',
          items: [
            'Een graafmachine raakt de ringkabel',
            'Het relais ziet de foutstroom en geeft opdracht om te openen',
            'De vermogensschakelaar onderbreekt de fout',
            'Een monteur opent en vergrendelt de lastscheiders aan beide kanten van de schade',
            'Het beschadigde stuk is los, dus de vermogensschakelaar gaat weer in',
          ],
          why: 'Het relais ziet de fout en de vermogensschakelaar onderbreekt hem. Pas als het veld spanningsloos is, openen monteurs de lastscheiders rond de schade en vergrendelen ze die. Dan krijgt de rest van de ring weer stroom. Aan het beschadigde stuk werkt nog niemand: eerst moet zijn gemeten dat het spanningsloos is en moet het geaard zijn.',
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
          q: 'Een netbeheerder bedrijft zijn MS-net op 10 kV. Welke toegekende spanning staat er meestal op de typeplaat van de schakelinstallatie?',
          hint: 'De spanning van een net is nooit precies constant. Wat betekent dat voor waarop de apparatuur gebouwd moet zijn?',
          options: ['10 kV, gelijk aan de netspanning', '8 kV, lager dan de netspanning om de installatie te sparen', '20 kV, het dubbele van de netspanning', '12 kV, één normstap hoger'],
          answer: '12 kV, één normstap hoger',
          why: 'Apparatuur krijgt een waarde voor de hoogste spanning die het net kan bereiken. Voor 10 kV-netten is dat de standaardwaarde 12 kV; voor 20 kV-netten 24 kV.',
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
          q: 'De typeplaat van een veld noemt een kortstondig toelaatbare stroom van 25 kA bij 50 Hz. Hoe hoog is de toelaatbare piekstroom ruwweg ten opzichte daarvan?',
          options: ['Even hoog, want de fabrikant geeft voor een fout één waarde op', 'Ongeveer de helft, omdat een piek maar kort duurt en dus minder energie heeft', 'Ongeveer tien keer zo hoog, omdat de magnetische krachten zo groot zijn', 'Ongeveer 2,5 keer zo hoog, omdat de eerste piek hoger is dan de rest'],
          answer: 'Ongeveer 2,5 keer zo hoog, omdat de eerste piek hoger is dan de rest',
          why: 'De norm legt de toelaatbare piekstroom bij 50 Hz op 2,5 keer de kortstondige waarde: de eerste piek van een fout is veel hoger dan de blijvende foutstroom, en de magnetische krachten zijn dan het grootst.',
        },
        {
          q: 'Wat vertelt de toegekende stroom op een typeplaat je?',
          hint: 'De typeplaat hoort bij het apparaat, niet bij de instellingen. Wat begrenst het op een gewone dag zonder fout?',
          options: ['De foutstroom die hij in een fractie van een seconde onderbreekt', 'De stroom die hij continu kan voeren zonder te warm te worden', 'De stroom waarop het beveiligingsrelais is ingesteld', 'De eerste piek van een fout, als de magnetische krachten het grootst zijn'],
          answer: 'De stroom die hij continu kan voeren zonder te warm te worden',
          why: 'De toegekende stroom gaat over normale, continue belasting; de foutwaarden zijn aparte getallen.',
        },
        {
          q: 'Een monteur schakelt een lastscheider in, terwijl er op de kabel erachter nog een kortsluiting zit. Welke waarde zegt of de lastscheider dat aankan?',
          options: ['Inschakelvermogen', 'Uitschakelvermogen', 'Zijn nominale stroom bij normaal bedrijf', 'Zijn toegekende spanning'],
          answer: 'Inschakelvermogen',
          why: 'Het inschakelvermogen zegt welke kortsluitstroom hij bij het sluiten aankan. Onderbreken kan een lastscheider die stroom niet: dat doet een zekering of de vermogensschakelaar.',
        },
        {
          q: 'Het kortsluitvermogen bij de MS-aansluiting van een klant is boven de kortstondig toelaatbare stroom van zijn installatie gestegen. Wat betekent dat?',
          options: ['Niks, zolang de toegekende stroom nog hoog genoeg is', 'Het beveiligingsrelais schakelt gewoon wat sneller af dan eerst', 'Een zware fout daar kan groter zijn dan waarvoor het veld beproefd is', 'De netbeheerder moet de toegekende spanning op de typeplaat flink verhogen'],
          answer: 'Een zware fout daar kan groter zijn dan waarvoor het veld beproefd is',
          why: 'De foutwaarden moeten minstens het kortsluitvermogen op die plek zijn; anders is het veld niet bewezen voor de fout die het kan krijgen.',
        },
        {
          q: 'In de papieren van een schakelinstallatie staan vier waarden en klassen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Toegekende spanning', 'De hoogste netspanning waarvoor de apparatuur gebouwd is, bijvoorbeeld 12 kV bij een 10 kV-net'],
            ['Kortstondig toelaatbare stroom', 'De foutstroom die een gesloten veld een opgegeven tijd, vaak 1 s, zonder schade voert'],
            ['Uitschakelvermogen', 'De grootste kortsluitstroom die een vermogensschakelaar kan onderbreken'],
            ['Interne-boogklasse', 'Beproefd op een boog binnen in het veld, veilig voor bevoegde mensen aan de voor- en zijkant'],
          ],
          why: 'De toegekende spanning gaat over de netspanning, de kortstondige stroom over een gesloten veld in een fout, het uitschakelvermogen over onderbreken, en de interne-boogklasse over een boog binnen in de kast.',
        },
      ],
      practice: [
        {
          q: 'Je controleert of een schakelveld sterk genoeg is voor een kortsluiting op die plek, het kortsluitvermogen. Welke waarden van het veld vergelijk je daarmee? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De toelaatbare piekstroom', 'De toegekende stroom van 630 A', 'Het uitschakelvermogen van de vermogensschakelaar', 'De kortstondig toelaatbare stroom'],
          answers: ['De toelaatbare piekstroom', 'Het uitschakelvermogen van de vermogensschakelaar', 'De kortstondig toelaatbare stroom'],
          why: 'De foutwaarden, kortstondige stroom, piekstroom en uitschakelvermogen, moeten minstens het kortsluitvermogen op die plek aankunnen. De toegekende stroom gaat over de normale belasting en leg je naast de belastingstroom.',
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
          q: 'Op welk moment stopt een vermogensschakelaar in een wisselstroomnet echt de stroom?',
          options: ['Bij een stroomnuldoorgang, als de boog dooft', 'Op het moment dat de contacten uit elkaar gaan', 'Als het beveiligingsrelais zijn uitschakelsignaal geeft', 'Nadat de stroom is teruggebracht tot de belastingstroom'],
          answer: 'Bij een stroomnuldoorgang, als de boog dooft',
          why: 'Openende contacten trekken een boog die de stroom laat doorlopen. Wisselstroom gaat 100 keer per seconde door nul; bij een nul sterft de boog, en de schakelaar moet voorkomen dat hij weer ontsteekt.',
        },
      ],
      parts: [
        {
          id: 'arc',
          title: 'Boog, nuldoorgang en herstelspanning',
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
          q: 'Een netbeheerder wil weten hoe vaak een vermogensschakelaar zijn volledige reeks kortsluitingen mag onderbreken zonder onderhoud ertussen. Welke classificatie op de typeplaat vertelt hem dat?',
          options: ['Mechanische levensduurklasse M1', 'Elektrische levensduurklasse E2', 'Schakelklasse C2 voor condensatoren', 'De toegekende stroom van de schakelaar'],
          answer: 'Elektrische levensduurklasse E2',
          why: 'Klasse E gaat over de elektrische levensduur: E2 kan zijn volledige reeks kortsluitonderbrekingen doen zonder onderhoud tussendoor. Klasse M telt schakelingen, en klasse C gaat over het schakelen van condensatoren.',
        },
        {
          q: 'Een vermogensschakelaar onderbreekt een kortsluiting in een wisselstroomnet. Wat is de wederkerende spanning daarbij?',
          options: ['De normale netspanning nadat de fout is afgeschakeld', 'De spanning die het relais via zijn spanningstransformator meet', 'De spanningsval langs de kabel tussen de schakelaar en de fout', 'De spanning over de contacten vlak na de stroomnuldoorgang'],
          answer: 'De spanning over de contacten vlak na de stroomnuldoorgang',
          why: 'Hij stijgt binnen microseconden; de ruimte moet dan al isoleren, anders ontsteekt de boog opnieuw.',
        },
        {
          q: 'Een netbeheerder kiest vacuümschakelaars voor een MS-station. Waarom onderbreekt vacuüm MS-stromen zo goed?',
          options: ['Vacuüm geleidt geen stroom, dus er ontstaat geen boog', 'De boog wordt uitgeblazen met een straal perslucht', 'De metaaldamp slaat binnen microseconden neer', 'De contacten gaan veel wijder open dan in andere schakelaars'],
          answer: 'De metaaldamp slaat binnen microseconden neer',
          why: 'Er ontstaat wel een boog in de metaaldamp, maar de ruimte herstelt heel snel; de contacten bewegen maar zo’n centimeter.',
        },
        {
          q: 'Op de typeplaat van een vermogensschakelaar staat mechanische levensduurklasse M2. Wat betekent dat?',
          options: ['Hij is beproefd voor 2.000 schakelingen', 'Hij is beproefd voor 10.000 schakelingen', 'Hij is geschikt om condensatorbanken te schakelen', 'Hij heeft zijn hele leven geen onderhoud nodig'],
          answer: 'Hij is beproefd voor 10.000 schakelingen',
          why: 'M1 dekt 2.000 schakelingen; M2 is voor vaak schakelen, 10.000 schakelingen.',
        },
        {
          q: 'Een engineer legt uit hoe een schakelaar een stroom onderbreekt. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Stroomnuldoorgang', 'Het moment, 100 keer per seconde bij 50 Hz, waarop wisselstroom door nul gaat en een boog kan doven'],
            ['Wederkerende spanning', 'De spanning die vlak na de nuldoorgang over de open contacten oploopt'],
            ['Gelijkstroomcomponent', 'De eenzijdige verschuiving in een foutstroom die over tientallen milliseconden uitdooft'],
            ['Mechanische levensduur', 'Voor hoeveel schakelingen een schakelaar beproefd is: klasse M1 2.000, klasse M2 10.000'],
          ],
          why: 'De boog dooft bij de nuldoorgang, de wederkerende spanning loopt daarna snel op, een gelijkstroomcomponent verhoogt de eerste piek, en de levensduurklasse zegt voor hoeveel schakelingen de schakelaar beproefd is.',
        },
        {
          q: 'Een kortsluiting in een 50 Hz-net begint op een ongelukkig moment, zodat de foutstroom naar één kant is verschoven. Wat betekent die gelijkstroomcomponent voor de schakelaar?',
          hint: 'Stel je de stroomgolf voor, naar één kant opgeschoven. Wat gebeurt er met de eerste top, en met de stroom die de contacten moeten onderbreken?',
          options: ['De eerste piek ligt hoger en de schakelaar moet zo’n verschoven stroom ook onderbreken', 'De foutstroom is kleiner dan normaal, omdat de gelijkstroom de wisselstroom opheft', 'De component dooft pas na enkele seconden uit, dus de schakelaar moet zo lang wachten', 'Voor de schakelaar telt de blijvende foutstroom; de eerste piek valt buiten zijn taak'],
          answer: 'De eerste piek ligt hoger en de schakelaar moet zo’n verschoven stroom ook onderbreken',
          why: 'Een fout die op een ongelukkig moment begint, heeft een gelijkstroomcomponent die over tientallen milliseconden uitdooft. De eerste piek kan zo’n 2,5 keer de blijvende foutstroom halen, en de schakelaar moet ook zo’n verschoven stroom onderbreken.',
        },
      ],
      practice: [
        {
          q: 'Zet in volgorde wat er gebeurt als een vermogensschakelaar een fout onderbreekt.',
          kind: 'order',
          items: [
            'De contacten gaan uit elkaar en trekken een boog',
            'De stroom gaat door nul en de boog heeft even geen energie',
            'De wederkerende spanning loopt snel op over de open contacten',
            'De ruimte tussen de contacten isoleert en de boog komt niet terug',
          ],
          why: 'De boog houdt de stroom gaande tot de nuldoorgang. Dan loopt de wederkerende spanning op, en de schakelaar onderbreekt alleen als de open ruimte sneller isoleert dan die spanning stijgt.',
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
          q: 'De 10 kV-rail van een onderstation wordt gevoed door twee parallelle transformatoren. Er komt een derde, gelijke parallel bij. Wat gebeurt er ruwweg met het kortsluitvermogen op de rail?',
          options: ['Het blijft gelijk, want de spanning blijft gelijk', 'Het daalt, omdat meer transformatoren de last delen', 'Het stijgt met ongeveer de helft: meer bronnen voeden een fout', 'Het verdubbelt meteen, hoe groot of klein de transformatoren ook zijn'],
          answer: 'Het stijgt met ongeveer de helft: meer bronnen voeden een fout',
          why: 'Elke transformator levert zijn eigen deel foutstroom. Drie parallel leveren zo’n 1,5 keer wat twee leveren, als het HS-net erachter sterk is.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Waarom het kortsluitvermogen stijgt',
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
          q: 'In de buurt van een 10 kV-installatie komen een gasmotor en een grotere transformator bij. Wat betekent dat voor het kortsluitvermogen en voor de bestaande installatie?',
          options: ['Het kortsluitvermogen stijgt, terwijl de installatie even zwaar blijft', 'Het kortsluitvermogen blijft gelijk, want de installatie bepaalt de foutstroom', 'Het kortsluitvermogen daalt, omdat meer bronnen de belasting delen', 'Het kortsluitvermogen stijgt en de waarde van de installatie groeit vanzelf mee'],
          answer: 'Het kortsluitvermogen stijgt, terwijl de installatie even zwaar blijft',
          why: 'Elke extra bron voedt een fout: het kortsluitvermogen stijgt, terwijl de installatie niet meegroeit. Er gebeurt niets tot de eerste zware fout.',
        },
        {
          q: 'Een onderstation splitst zijn rail in twee helften. Wat doet railsplitsing met het kortsluitvermogen?',
          options: ['Het daalt: elke helft wordt door minder bronnen gevoed', 'Het stijgt, omdat de railsecties korter en dus sterker worden', 'Het blijft gelijk, omdat de transformatoren dezelfde blijven', 'Het daalt, omdat de spanning op elke helft zakt'],
          answer: 'Het daalt: elke helft wordt door minder bronnen gevoed',
          why: 'Met de railkoppeling open wordt een fout op één helft alleen gevoed door de transformatoren op die helft. De prijs is minder reserve als een transformator uitvalt.',
        },
        {
          q: 'Een fabrikant levert bij een schakelveld een typekeuring als bewijs van de foutwaarde. Waarom is die keuring het beslissende bewijs?',
          hint: 'Vraag je af wat een berekening of folder niet kan laten zien over een veld bij een zware fout.',
          options: ['Het is goedkoper dan een berekening van het kortsluitvermogen', 'De netbeheerder doet hem op de velden die hij plaatst', 'Hij controleert de instellingen van het veld tegen het huidige net', 'Hij bewijst in een lab dat het ontwerp die stroom overleeft'],
          answer: 'Hij bewijst in een lab dat het ontwerp die stroom overleeft',
          why: 'Een waarde is alleen bewezen als het ontwerp op die stroom beproefd is; er stevig uitzien is geen bewijs.',
        },
        {
          lintOk: 'Dat de toezichthouder zo’n geval beslist klinkt logisch als twee klanten botsen; de les legt het bij de eigenaar.',
          q: 'De gasmotoren van een nieuwe klant verhogen het kortsluitvermogen bij de aansluiting van een buurman tot boven de waarde van diens installatie. Wie besluit over de eigen installatie van de buurman?',
          options: ['De nieuwe klant, die de verandering veroorzaakt', 'De buurman, als eigenaar van de installatie', 'De installateur die de installatie ooit bouwde', 'De toezichthouder ACM, per geval'],
          answer: 'De buurman, als eigenaar van de installatie',
          why: 'De netbeheerder rekent en informeert; de eigenaar van een installatie is ervoor verantwoordelijk. Wie de maatregelen betaalt is een aparte vraag.',
        },
        {
          q: 'De stroom bij een kortsluiting wordt te groot voor oude schakelkasten. In het overleg hierover vallen vier termen. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Typekeuring', 'Een beproeving in een hoogvermogenlaboratorium die een ontwerp op volle waarden bewijst'],
            ['Railsplitsing', 'De railkoppeling openen, zodat elke helft door minder bronnen gevoed wordt'],
            ['Kortsluitstroombegrenzer', 'Kapt een foutstroom af in de eerste milliseconden'],
            ['Retrofit', 'Een nieuwe schakelwagen in een bestaande kast, mits een typekeuring de combinatie dekt'],
          ],
          why: 'Een typekeuring bewijst een waarde, railsplitsing en een begrenzer verlagen de foutstroom, en een retrofit vervangt alleen het schakeldeel in een oude kast.',
        },
      ],
      practice: [
        {
          q: 'In een onderstation is het kortsluitvermogen te hoog voor de installatie. Zet de maatregelen op volgorde, van goedkoop naar duur.',
          kind: 'order',
          items: [
            'De railkoppeling openen, zodat de rail in twee helften werkt',
            'Een transformator met hogere impedantie of een smoorspoel (een spoel in serie)',
            'Een begrenzer die de foutstroom in milliseconden afkapt',
            'De hele installatie door een zwaardere vervangen',
          ],
          why: 'De rail splitsen is alleen anders schakelen. Een smoorspoel is een gewoon onderdeel erbij, een begrenzer een bijzonder apparaat. Een nieuwe installatie vervangt alles tegelijk en is dus het duurst.',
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
          q: 'SF6, het gas in veel MS-installaties, is een broeikasgas. Hoeveel sterker dan CO2 is het ongeveer, per kilo, over 100 jaar?',
          options: ['Zo’n 2 keer', 'Zo’n 23.000 keer', 'Zo’n 100 keer', 'Het is geen broeikasgas'],
          answer: 'Zo’n 23.000 keer',
          why: 'SF6 heeft een opwarmingsvermogen van zo’n 23.500 (IPCC 2013; het rapport van 2021 noemt zo’n 24.300), het hoogste van alle gangbare industriële gassen.',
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
          q: 'Een inkoper vraagt waarom netbeheerders jarenlang SF6-installaties kochten, terwijl dat gas zo slecht is voor het klimaat. Wat is het antwoord?',
          options: ['Het is lichter dan lucht, dus een lek stijgt weg van de mensen in de buurt', 'Het isoleert en dooft vlambogen heel goed, dus de kast kan klein zijn', 'Het breekt in de lucht snel af, dus netbeheerders zagen geen klimaatprobleem', 'Het was voor MS-installaties wettelijk verplicht, dus er was geen keuze'],
          answer: 'Het isoleert en dooft vlambogen heel goed, dus de kast kan klein zijn',
          why: 'SF6 isoleert veel beter dan lucht en dooft vlambogen goed, waardoor een installatie klein kan zijn. Het nadeel is het enorme broeikaseffect per kilo.',
        },
        {
          q: 'In een netstation in de wijk staat een compact schakelblok voor middenspanning, de RMU. Het station hangt aan een ring van kabels. Wat zit er meestal in zo’n RMU?',
          hint: 'Begin bij de naam, ring main unit. Wat moet zo’n kast voor de ring doen, en wat voor de straat?',
          options: ['Een rij velden met eigen vermogensschakelaars en relais', 'Een transformator met een lastscheider en LS-zekeringen', 'Twee kabelvelden voor de ring en één transformatorveld', 'Een transformatorveld; de ringkabels worden apart geschakeld'],
          answer: 'Twee kabelvelden voor de ring en één transformatorveld',
          why: 'De ring komt met één kabel binnen en gaat met een andere weer weg, dus twee velden. Het derde voedt de transformator, die er 400 V van maakt voor de straat. Zo kun je elk van de drie apart uitschakelen.',
        },
        {
          lintOk: 'Dat nieuwere techniek ook goedkoper is, is een gewone gok; de les noemt de compacte bouw als voordeel.',
          q: 'Wat is het grootste voordeel van een gasgeïsoleerde installatie ten opzichte van een luchtgeïsoleerde?',
          hint: 'Bedenk wat voorkomt dat delen onder spanning overslaan, en wat er verandert als dat materiaal beter wordt.',
          options: ['Hij is veel compacter', 'Hij is goedkoper in aanschaf', 'Hij onderbreekt zwaardere kortsluitingen', 'Hij is makkelijker op locatie te repareren'],
          answer: 'Hij is veel compacter',
          why: 'SF6 isoleert veel beter dan lucht, dus de delen kunnen dichter op elkaar. Hoe zwaar een kortsluiting mag zijn, hangt af van de vermogensschakelaar, niet van het isolatiegas.',
        },
        {
          q: 'Nieuwe schakelkasten voor middenspanning mogen het gas SF6 bijna niet meer bevatten. Wat gebruiken fabrikanten in plaats daarvan meestal?',
          options: ['Olie voor zowel de isolatie als het doven van de boog', 'Een hogere bedrijfsspanning, zodat er minder stroom door de contacten loopt', 'Een ander F-gas met een lagere GWP, onder druk in een gesloten tank', 'Vacuüm voor de boog en droge lucht of vaste isolatie'],
          answer: 'Vacuüm voor de boog en droge lucht of vaste isolatie',
          why: 'SF6 deed vaak twee dingen: isoleren en soms ook de boog doven. Nu dooft een vacuümbuis de boog, en houden droge lucht of vast materiaal de delen onder spanning uit elkaar. Geen van beide is een broeikasgas zoals SF6.',
        },
        {
          q: 'Een monteur laat je de schakelinstallatie in een netstation zien. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Veld', 'Eén kast in een installatie, voor één kabel of transformator'],
            ['RMU', 'Compact MS-blok in een netstation met twee ringvelden en een transformatorveld'],
            ['SF6', 'Isolatiegas met een heel sterk broeikaseffect, dat in nieuwe MS-installaties wordt uitgefaseerd'],
            ['Vacuümschakelbuis', 'Gesloten buis met vacuüm waarin de contacten openen en de boog dooft'],
          ],
          why: 'Een veld is één kast, een RMU het compacte blok in het netstation, SF6 het gas dat verdwijnt uit nieuwe installaties, en de vacuümschakelbuis het alternatief om de boog te doven.',
        },
        {
          q: 'Schakelaars voor middenspanning staan in een gesloten kast. Wat is daarin het grootste gevaar voor wie ervoor staat, en hoe beproeft de fabrikant de kast daarop?',
          options: ['Overbelasting van de rail; beproefd met een langdurige belastingstest', 'Gaslekkage; beproefd met een drukproef op de tank', 'Een vlamboog in de kast; beproefd of de klap van je weg gaat', 'Vocht in de kabelaansluiting; beproefd met een regentest'],
          answer: 'Een vlamboog in de kast; beproefd of de klap van je weg gaat',
          why: 'Slaat er in de kast een vlamboog over (een interne boog), dan wordt de lucht in één klap gloeiend heet. Zonder uitweg vliegt de deur eraf. Een beproefde kast leidt de druk en het hete gas weg van de plek waar je staat.',
        },
      ],
      practice: [
        {
          q: 'Wat zie je ter plaatse aan de voorkant van een installatie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een blindschema met standaanwijzers voor open, dicht of geaard', 'Een kaart met de ligging van de kabels in de straat', 'Een drukmeter die laat zien of het gas er nog in zit', 'Vergrendelingen en hangsloten tegen verkeerde handelingen', 'Een display met de temperatuur van het veld'],
          answers: ['Een blindschema met standaanwijzers voor open, dicht of geaard', 'Een drukmeter die laat zien of het gas er nog in zit', 'Vergrendelingen en hangsloten tegen verkeerde handelingen'],
          why: 'Aan de voorkant zie je een blindschema met standaanwijzers, een drukmeter voor het gas, en vergrendelingen en hangsloten. De ligging van kabels in de straat of de temperatuur van het veld lees je daar niet af.',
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
          q: 'Een MS-ring heeft in een paar netstations schakelaars die op afstand bediend worden. Hoe lang duurt het na een kabelstoring meestal om de meeste klanten terug te schakelen?',
          options: ['Zo’n dag, tot de ploeg de fout gevonden heeft', 'Minuten in plaats van één à twee uur', 'Even lang als zonder automatisering', 'Pas als de kabel gerepareerd is'],
          answer: 'Minuten in plaats van één à twee uur',
          why: 'Het bedrijfsvoeringscentrum kan de fout vrijschakelen en op afstand schakelen, zonder te wachten tot een monteur ter plaatse is.',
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
          q: 'Na een kabelstoring hebben afstandsbediende schakelaars in twee netstations een deel van de ring weer van stroom voorzien. Een planner wil de ploeg nu afzeggen. Wat antwoord je?',
          options: ['Eens: de ring krijgt nu van twee kanten stroom, dus de kapotte kabel kan zo blijven', 'Oneens: andere stations en de kabel vragen werk ter plaatse, dus de ploeg gaat door', 'Eens: een motoraandrijving werkt op afstand, dus de andere stations kunnen ook zo', 'Oneens: een motoraandrijving houdt maar even, dus de ploeg moet de stand borgen'],
          answer: 'Oneens: andere stations en de kabel vragen werk ter plaatse, dus de ploeg gaat door',
          why: 'Schakelen op afstand kan alleen waar zo’n schakelaar zit. De andere stations in het spanningsloze deel worden met de hand geschakeld, en de kapotte kabel moet nog gerepareerd worden.',
        },
        {
          q: 'Hoe helpen kortsluitverklikkers een fout te vinden?',
          options: ['Ze meten de temperatuur van de kabelstukken en melden het warmste aan het bedrijfsvoeringscentrum', 'Ze schakelen het defecte stuk automatisch af voordat de vermogensschakelaar uitschakelt', 'De fout zit tussen de laatste verklikker die foutstroom zag en de eerste die niks zag', 'Ze laten de spanning bij de woningen op de ring zien'],
          answer: 'De fout zit tussen de laatste verklikker die foutstroom zag en de eerste die niks zag',
          why: 'Foutstroom loopt van het onderstation tot aan de fout en niet verder. Heeft station 5 iets gezien en station 6 niet, dan zit de fout in de kabel daartussen. De ploeg hoeft dan niet alle stations langs.',
        },
        {
          lintOk: 'Afstand klinkt als de reden om iets op afstand te bedienen; het gaat om plekken die de ring goed verdelen.',
          q: 'Waarom automatiseren netbeheerders niet elk netstation?',
          options: ['Het kan pas als de hele ring eerst met zelfherstellende logica is uitgerust', 'Afstandsbediening werkt het best in stations die ver van het onderstation liggen', 'Kortsluitverklikkers geven in de andere stations al dezelfde tijdwinst', 'Het kost te veel; sleutelstations op de goede plekken geven al het meeste voordeel'],
          answer: 'Het kost te veel; sleutelstations op de goede plekken geven al het meeste voordeel',
          why: 'Twee of drie schakelpunten verdelen de ring in stukken die je los kunt terugschakelen. Een verklikker wijst het defecte stuk aan, maar schakelen moet daar nog met de hand.',
        },
        {
          lintOk: 'Relais en ringlogica worden vaak verward: de logica schakelt na de beveiliging, zij vervangt die niet.',
          q: 'Een netbeheerder voert een zelfherstellende ring in voor zijn MS-net. Wat doet die ring bij een kabelstoring?',
          hint: 'Bedenk wat een ploeg moet doen voordat het licht weer brandt, lang voordat de kapotte kabel hersteld is.',
          options: ['Hij schakelt de fout eraf en geeft de rest stroom, vaak binnen een minuut', 'Hij repareert het defecte kabelstuk zelf, zonder dat er een monteur nodig is', 'Hij voorkomt storingen door kabels die te warm lopen vooraf af te schakelen', 'Hij vervangt de beveiligingsrelais in het onderstation door software'],
          answer: 'Hij schakelt de fout eraf en geeft de rest stroom, vaak binnen een minuut',
          why: 'Het systeem doet de schakelstappen die anders een bedrijfsvoerder doet: fout vinden, dat stuk afscheiden, de rest van de andere kant voeden. De kapotte kabel zelf moet een monteur nog gewoon repareren.',
        },
        {
          q: 'Een netbeheerder wil klanten na een kabelstoring sneller weer stroom geven. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Afstandsbediende schakelaar', 'Lastscheider met motoraandrijving die het bedrijfsvoeringscentrum op afstand open en dicht zet'],
            ['Kortsluitverklikker', 'Laat zien of meldt dat er foutstroom langs is gekomen'],
            ['Zelfherstellende ring', 'Vindt, scheidt en herstelt fouten automatisch'],
            ['Klantminuten', 'Het aantal klanten zonder stroom maal de minuten dat ze zonder zitten'],
          ],
          why: 'De afstandsbediende schakelaar en de verklikker zijn de apparaten, de zelfherstellende ring de volgende stap, en klantminuten de maat waarmee je de winst telt.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder heeft een ring die een kabelfout zelf herstelt. Zet op volgorde wat het systeem doet.',
          kind: 'order',
          items: [
            'Het systeem vindt de fout',
            'Het systeem opent de schakelaars rond de fout',
            'Het systeem sluit het openpunt, zodat de rest weer stroom krijgt',
          ],
          why: 'Sluit het systeem het openpunt voordat de fout is afgescheiden, dan voedt het de kortsluiting opnieuw en valt ook de goede helft uit. Daarom gaat het stuk met de fout er eerst tussenuit.',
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
          q: 'Een storm haalt de wisselspanning weg voor de eigen verlichting en stopcontacten van een onderstation. Daarna komt een kabelfout op één veld. Waardoor kan de beveiliging de schakelaar toch uitschakelen?',
          options: ['De foutstroom zelf duwt de schakelaar open', 'De stationsbatterij', 'Een monteur die erheen rijdt en de schakelaar met de hand opent', 'Niets; zonder wisselspanning kan de schakelaar niet uit'],
          answer: 'De stationsbatterij',
          why: 'Relais, uitschakelspoelen en afstandsbediening draaien op gelijkspanning uit een stationsbatterij, zodat de beveiliging werkt als de wisselspanning weg is.',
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
          q: 'Een netbeheerder dimensioneert de stationsbatterij van een nieuw onderstation. Waarop moet die berekend zijn?',
          hint: 'Vraag je af wat in het station van deze batterij afhangt, en in welke situatie hij nergens hulp van krijgt.',
          options: ['De stroom van de klanten op de rail voor de duur van een uitval van het net', 'Uren ruststroom van relais en afstandsbediening, plus de uitschakelpulsen aan het eind', 'Een paar seconden, genoeg om één schakelaar te openen zodra er een fout komt', 'Energie om het station na een uitval van het net opnieuw op te starten'],
          answer: 'Uren ruststroom van relais en afstandsbediening, plus de uitschakelpulsen aan het eind',
          why: 'Relais, uitschakelspoelen en afstandsbediening draaien op de batterij. Hij is berekend op uren ruststroom plus de uitschakelpulsen aan het eind, zodat de beveiliging werkt als de wisselspanning wegvalt.',
        },
        {
          q: 'In een onderstation is de koppeling midden in de rail ingeschakeld. Wat doet die koppeling dan?',
          options: ['Hij splitst de rail, zodat een fout daar door minder bronnen gevoed wordt', 'Hij aardt de railsectie, zodat ploegen er veilig onderhoud aan doen', 'Hij verbindt twee railsecties, zodat de transformatoren de last delen', 'Hij meet de stroom die vanaf de HS-kant het station in gaat'],
          answer: 'Hij verbindt twee railsecties, zodat de transformatoren de last delen',
          why: 'Dicht werken beide secties en hun transformatoren samen; de prijs is een hoger kortsluitvermogen.',
        },
        {
          lintOk: 'De koeling van de transformator lijkt ook vitaal bij een storing; zij draait op de gewone voeding, niet op de batterij.',
          q: 'Een monteur zoekt uit welke delen van een onderstation aan de stationsbatterij hangen. Welke zijn dat?',
          hint: 'Vraag je af welke delen nog moeten werken als de wisselspanning weg is, om te beveiligen en te schakelen.',
          options: ['De relais, de uitschakelspoelen en de verbinding voor afstandsbediening', 'De vermogenstransformator en zijn koeling', 'De kantoorcomputers van het bedrijfsvoeringscentrum', 'De meters waarmee de netbeheerder zijn klanten afrekent'],
          answer: 'De relais, de uitschakelspoelen en de verbinding voor afstandsbediening',
          why: 'De batterij voedt wat bij een fout moet werken: relais, uitschakelspoelen en afstandsbediening. De transformator en de kantoorapparatuur draaien op de gewone voeding.',
        },
        {
          lintOk: 'Een verouderde instelling is een echte verborgen fout uit deze module, maar de bewaking kijkt naar de bedrading.',
          q: 'Een veld heeft een stille fout in zijn uitschakelcircuit. Wat meldt de uitschakelcircuitbewaking?',
          hint: 'Kijk naar de naam: er wordt een circuit bewaakt. Wat kan er met een circuit misgaan zonder dat iemand het merkt?',
          options: ['Een beveiligingsinstelling die niet meer bij het nieuwe net past', 'Een schakelaar die te veel schakelingen heeft gedaan', 'Een fout op het veld voordat het relais hem ziet', 'Een onderbreking in de bedrading van relais naar uitschakelspoel'],
          answer: 'Een onderbreking in de bedrading van relais naar uitschakelspoel',
          why: 'Een kapot uitschakelcircuit laat in normaal bedrijf niets zien; de bewaking maakt het zichtbaar voordat een fout dat doet.',
        },
        {
          q: 'Je loopt met een engineer door een onderstation. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Rail', 'De dikke geleider waar alle inkomende en uitgaande circuits op aansluiten'],
            ['Railkoppeling', 'Een veld met een schakelaar dat twee railsecties verbindt of scheidt'],
            ['Stationsbatterij', 'De gelijkspanningsvoeding voor relais, uitschakelspoelen en afstandsbediening'],
            ['Uitschakelcircuitbewaking', 'Een klein constant stroompje dat alarmeert als het uitschakelcircuit onderbroken is'],
          ],
          why: 'De rail verbindt de velden, de koppeling verbindt of scheidt secties, de batterij voedt de beveiliging zonder wisselspanning en de bewaking ziet een stil kapot uitschakelcircuit.',
        },
        {
          q: 'Een groot onderstation heeft zijn MS-rail in secties verdeeld in plaats van één doorlopende rail. Wat levert dat op?',
          options: ['De rail kan zonder transformator van de hoogspanningskant gevoed worden', 'De foutstroom wordt groter, zodat relais sneller aanspreken', 'Eén fout of één klus legt niet de hele rail plat', 'Iedere sectie heeft een eigen stationsbatterij nodig'],
          answer: 'Eén fout of één klus legt niet de hele rail plat',
          why: 'Tussen de secties zit een schakelaar. Gaat er op één sectie iets mis, of moet er iemand aan werken, dan zet je die open en blijft de andere sectie leveren. Bij één doorlopende rail zit dan het hele station zonder stroom.',
        },
      ],
      practice: [
        {
          q: 'In een onderstation zit een gebrek dat niemand ziet tot er iets misgaat. Zet op volgorde wat er gebeurt.',
          kind: 'order',
          items: [
            'De batterij raakt leeg of het uitschakelcircuit gaat ongemerkt kapot',
            'Later ontstaat er een fout op een veld',
            'De schakelaar van dat veld gaat daardoor niet open',
            'De reservebeveiliging schakelt nu het inkomende veld van de transformator af',
            'Een hele railsectie ligt plat in plaats van één veld',
          ],
          why: 'Een stille fout in de batterij of het uitschakelcircuit laat in normaal bedrijf niets zien. Pas bij een fout opent de veldschakelaar niet, en schakelt de reservebeveiliging hogerop een hele railsectie af.',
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
          q: 'Mag een Nederlandse netbeheerder sinds 1 januari 2026 een nieuwe RMU van 10 kV met SF6-isolatie in bedrijf nemen?',
          hint: 'Let op de datum en het spanningsniveau, en bedenk wat de EU met dit gas deed voor nieuwe apparatuur.',
          options: ['Ja, als het gas elk jaar aan de toezichthouder gemeld wordt', 'Ja, zolang de RMU minder dan 0,1% per jaar lekt', 'Alleen in stations waar al SF6-installaties staan', 'In principe niet; alleen smalle uitzonderingen blijven'],
          answer: 'In principe niet; alleen smalle uitzonderingen blijven',
          why: 'De F-gassenverordening verbiedt vanaf 2026 nieuwe MS-installaties tot 24 kV die op F-gassen draaien. Er zijn uitzonderingen, bijvoorbeeld voor apparatuur besteld vóór 11 maart 2024 of na een aanbesteding zonder echte alternatieven.',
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
          q: 'Een netbeheerder wil weten of zijn SF6-bestand lekt en hoeveel hij vorig jaar heeft bijgevuld, maar weet per station niet hoeveel gas er staat. Wat moet hij als eerste op orde brengen?',
          options: ['Een planning om de SF6-installaties binnen een jaar te vervangen', 'Een aanvraag voor een uitzondering bij de ILT voor het hele bestand', 'Een vaste lekmarge van 1% per jaar voor het hele bestand', 'Een betrouwbaar register van hoeveel gas waar zit en wat is bijgevuld'],
          answer: 'Een betrouwbaar register van hoeveel gas waar zit en wat is bijgevuld',
          why: 'Zonder register weet je niet hoeveel gas er waar zit en hoeveel is bijgevuld, dus lekken en terugwinning zijn niet te controleren. Dat is de typische fout.',
        },
        {
          q: 'Vanaf wanneer zijn nieuwe schakelinstallaties met F-gassen boven 24 kV tot 52 kV verboden?',
          options: ['1 januari 2026, dezelfde datum als voor 24 kV', '1 januari 2030', '1 januari 2035, samen met nieuw SF6', 'Geen verbod boven 24 kV'],
          answer: '1 januari 2030',
          why: 'Tot 24 kV: 2026; boven 24 tot 52 kV: 2030. De datum 2035 gaat over onderhoud met gerecycled SF6.',
        },
        {
          q: 'Bij het kiezen van een isolatiegas noem je het GWP. Wat vergelijkt die waarde?',
          hint: 'Bedenk waarom SF6 wordt uitgefaseerd, en wat een weggelekte kilo nog lang na het lek doet.',
          options: ['Hoe snel een gas door een afdichting lekt, vergeleken met lucht', 'Hoe goed een gas isoleert, vergeleken met droge lucht', 'Hoe sterk een gas het klimaat opwarmt, vergeleken met CO2', 'Hoeveel terugwinnen kost, vergeleken met SF6'],
          answer: 'Hoe sterk een gas het klimaat opwarmt, vergeleken met CO2',
          why: 'Aardopwarmingsvermogen over 100 jaar: CO2 is 1, SF6 zo’n 23.500. Ook Nike vulde ooit luchtzolen met SF6; sinds 2006 zit er stikstof in.',
        },
        {
          q: 'Wat verandert er vanaf 1 januari 2035 voor het geplaatste SF6-bestand?',
          options: ['Onderhoud moet in principe met gerecycled SF6', 'De geplaatste SF6-installaties moeten eruit', 'SF6-installaties mogen niet meer bediend worden', 'Niets; de regels zijn voor nieuwe apparatuur bedoeld'],
          answer: 'Onderhoud moet in principe met gerecycled SF6',
          why: 'Geplaatste installaties mogen blijven; bijvullen en onderhoud gebeuren dan met teruggewonnen en gereinigd gas, met smalle uitzonderingen.',
        },
        {
          q: 'Een netbeheerder leest de Europese regels voor F-gassen, zoals SF6, in schakelkasten. Wat hoort bij wat?',
          kind: 'match',
          pairs: [
            ['Boven 24 tot 52 kV', 'Nieuwe installaties met F-gas verboden vanaf 1 januari 2030'],
            ['GWP', 'Hoe sterk een gas het klimaat over 100 jaar opwarmt, vergeleken met CO2'],
            ['Besteld vóór 11 maart 2024', 'Mag nog geplaatst worden, met bewijs'],
            ['Uitzondering bij aanbesteding', 'Twee jaar een F-gas met een GWP onder 1.000, als geen echt F-gasvrij aanbod bestaat'],
          ],
          why: 'De datum hangt af van de spanning, het GWP vergelijkt gassen met CO2, en de uitzonderingen zijn smal: een bestelling van vóór 11 maart 2024, of een aanbesteding zonder echt F-gasvrij aanbod.',
        },
        {
          q: 'Een regio krijgt in één ring SF6-RMU’s, vacuümtypes met droge lucht en oude Magnefix-types naast elkaar. Wat wordt daardoor het grootste operationele risico?',
          options: ['Hogere netverliezen, omdat de types elk een eigen spanningsval hebben', 'Een lagere beschikbaarheid van gas, omdat SF6 schaars wordt', 'Een verkeerde bedieningsstap, want elk type heeft eigen stappen en training', 'Een lager kortsluitvermogen op de rail, omdat de types verschillen'],
          answer: 'Een verkeerde bedieningsstap, want elk type heeft eigen stappen en training',
          why: 'Elk type heeft zijn eigen bedieningsstappen, reservedelen en training. Meer types in één ring betekent meer kans op een verkeerde stap.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder moet kiezen welke SF6-installaties hij het eerst vervangt. Wat is de beste eerste stap?',
          kind: 'best',
          options: ['De installaties vervangen in volgorde van leeftijd, oudste eerst', 'Eerst de installaties met lekhistorie of bekende typeproblemen vervangen', 'Eerst de installaties met het meeste gas vervangen, los van de lekhistorie', 'Wachten tot het einde van de levensduur, omdat SF6-installaties weinig lekken'],
          answer: 'Eerst de installaties met lekhistorie of bekende typeproblemen vervangen',
          close: 'Wachten tot het einde van de levensduur, omdat SF6-installaties weinig lekken',
          why: 'Eén lekkende installatie kan in CO2 zwaarder wegen dan veel dichte, dus een volgorde op lekhistorie en typeproblemen is beter dan puur einde levensduur. Wachten kan verdedigbaar zijn voor installaties waarvan het register laat zien dat ze dicht zijn.',
        },
        {
          q: 'Zet de spanningsniveaus op volgorde van de datum waarop nieuwe installaties met F-gas verboden zijn, van vroeg naar laat.',
          kind: 'order',
          items: [
            'MS tot 24 kV',
            'HS van 52 tot 145 kV',
            'Boven 24 tot 52 kV',
            'Boven 145 kV',
          ],
          why: 'MS tot 24 kV gaat in 2026 als eerste, HS van 52 tot 145 kV volgt in 2028, boven 24 tot 52 kV in 2030 en boven 145 kV in 2032.',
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
          q: 'Een beveiligingsrelais bij een 10 kV-veld moet de stroom weten, en die kan honderden ampères zijn. Hoe meet het die?',
          options: ['Het zit rechtstreeks in de 10 kV-kabel', 'Via de slimme meters van de klanten verderop op de streng', 'Iemand leest de stroom ter plaatse af en typt hem met de hand in het relais', 'Via een stroomtransformator die het terugbrengt naar zo’n 1 of 5 A'],
          answer: 'Via een stroomtransformator die het terugbrengt naar zo’n 1 of 5 A',
          why: 'Stroom- en spanningstransformatoren schalen stroom en spanning terug naar veilige, standaard waarden voor relais en meters.',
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
          q: 'Een spanningstransformator maakt van 10 kV zo’n 100 V. Waarom sluit je het relais niet gewoon direct op de 10 kV aan?',
          hint: 'Wat zou er in een relais en zijn kast nodig zijn om 10 kV rechtstreeks aan te kunnen?',
          options: ['Een relais is gemaakt om stroom te meten, dus de spanning wordt apart beveiligd', 'De 100 V is voor meters die monteurs aflezen, dus het relais zelf kan 10 kV aan', 'De netspanning schommelt te veel voor een instelling, dus die wordt eerst vlak gemaakt', '10 kV is gevaarlijk voor relais en monteurs, dus de spanning gaat eerst omlaag'],
          answer: '10 kV is gevaarlijk voor relais en monteurs, dus de spanning gaat eerst omlaag',
          why: 'Een spanningstransformator schaalt de netspanning terug naar een veilige standaardwaarde, zodat relais en mensen eromheen niet met 10 kV in aanraking komen.',
        },
        {
          q: 'Een relais beschermt een uitgaande kabel. Je kiest boven welke stroom het na een korte vertraging uitschakelt, de lagere overstroominstelling. Waar leg je die?',
          options: ['Net onder de normale belastingstroom, voor de zekerheid', 'Boven de hoogste normale belasting en onder de laagste foutstroom', 'Op de kabelbelastbaarheid, de stroom die de kabel aankan', 'Boven de hoogste foutstroom, zodat hij niet per ongeluk afschakelt, ook niet even'],
          answer: 'Boven de hoogste normale belasting en onder de laagste foutstroom',
          why: 'Anders schakelt hij af bij normale belasting of mist hij echte fouten. Op een schema staat dit vaak als 50/51: geen breuk, maar twee functienummers, 50 voor direct en 51 voor vertraagd.',
        },
        {
          lintOk: 'De aardingsweerstand wordt echt gemeten, bij een inspectie; het woord aarde leidt je erheen, maar het relais kijkt naar stroom.',
          q: 'Wat meet aardfoutbeveiliging meestal?',
          options: ['De spanning tussen twee van de fasen', 'De stroom in de zwaarst belaste fase', 'De som van de drie fasestromen', 'De aardingsweerstand van het station'],
          answer: 'De som van de drie fasestromen',
          why: 'In een gezond net is de som nul; stroom die naar aarde weglekt maakt hem ongelijk aan nul. Kijken of de stroom in een fase te hoog wordt, is het werk van de overstroombeveiliging.',
        },
        {
          q: 'Er komt een nieuw zonnepark op een streng (uitgaande MS-kabel). Wat moet er met de beveiliging gebeuren?',
          options: ['De instellingen moeten gecontroleerd worden tegen de nieuwe foutstromen', 'Niks: de beveiliging werkt helemaal los van wat er op het net aangesloten zit', 'Het relais moet eruit, want het park beveiligt zichzelf', 'De vermogensschakelaar van het veld moet vervangen worden door een zwaardere'],
          answer: 'De instellingen moeten gecontroleerd worden tegen de nieuwe foutstromen',
          why: 'De relais zijn ingesteld op foutstroom die alleen uit het onderstation komt. Het park levert bij een fout zelf ook stroom. Daardoor kan een relais een fout te laat zien, of juist afschakelen terwijl zijn eigen streng gezond is.',
        },
        {
          q: 'Je leert hoe de beveiliging in een onderstation werkt. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Stroomtransformator', 'Schaalt hoge stromen terug naar 1 of 5 A voor relais en meters'],
            ['Spanningstransformator', 'Schaalt hoge spanningen terug naar zo’n 100 V'],
            ['Overstroombeveiliging', 'Schakelt af als de stroom een ingestelde tijd boven een ingestelde waarde blijft'],
            ['Sterpunt', 'Het gemeenschappelijke punt van de drie wikkelingen; hoe het geaard is bepaalt de aardfoutstroom'],
          ],
          why: 'De meettransformatoren schalen terug, de overstroombeveiliging bewaakt de stroom in de tijd, en het sterpunt bepaalt hoe groot een aardfoutstroom wordt.',
        },
      ],
      practice: [
        {
          q: 'In een middenspanningskabel loopt ineens veel te veel stroom. Zet op volgorde hoe de beveiliging van meten tot uitschakelen werkt.',
          kind: 'order',
          items: [
            'De stroomtransformator maakt van de kabelstroom een kleine meetstroom',
            'Het relais vergelijkt die meetstroom met zijn instellingen',
            'De waarde is te hoog, dus het relais geeft een uitschakelsignaal',
            'Op dat signaal gaat de vermogensschakelaar open',
          ],
          why: 'Een beveiliging heeft drie delen: meettransformatoren schalen terug, het relais vergelijkt met zijn instellingen en geeft het uitschakelsignaal, en de vermogensschakelaar gaat open.',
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
          q: 'Er ontstaat kortsluiting in één LS-straatkabel. Wat schakelt er in een goed ontworpen net uit?',
          options: ['Alleen de zekering die het dichtst bij de fout zit', 'Het hele netstation', 'De hele MS-ring met stations', 'De vermogensschakelaar in het onderstation'],
          answer: 'Alleen de zekering die het dichtst bij de fout zit',
          why: 'Selectiviteit betekent dat de beveiliging die het dichtst bij de fout zit hem afschakelt, en alles daarboven aan blijft.',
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
          q: 'Een relais hoger in het net, dichter bij de bron, is trager ingesteld dan het relais eronder. Wat is de prijs daarvan?',
          options: ['Dicht bij de bron wacht het relais, dus de zwaarste foutstromen duren het langst', 'Het relais bij de bron ziet minder stroom, dus het merkt een fout te laat op', 'De reservebeveiliging van hogerop valt weg, dus een gemiste fout wordt niet afgeschakeld', 'De relais eronder moeten ook wachten, dus vlak bij een fout gaat het trager'],
          answer: 'Dicht bij de bron wacht het relais, dus de zwaarste foutstromen duren het langst',
          why: 'Elke stap omhoog voegt een tijdtrap toe, dus het relais het dichtst bij de bron wacht het langst, terwijl fouten daar de hoogste stroom hebben. Dat is de prijs van tijdselectiviteit.',
        },
        {
          q: 'Wat doet tijdselectiviteit?',
          hint: 'Hoeveel van de streng wordt donker bij een fout aan het eind? Dat hangt af van welk relais opent.',
          options: ['De relais langs de streng op hetzelfde moment laten afschakelen, zodat het net zo snel mogelijk weer veilig is', 'De ring na een fout automatisch omschakelen naar de andere kant', 'De lengte van de kabel tot aan de fout meten vanuit het onderstation', 'Het dichtstbijzijnde relais eerst laten afschakelen en de relais erboven net wat langer laten wachten'],
          answer: 'Het dichtstbijzijnde relais eerst laten afschakelen en de relais erboven net wat langer laten wachten',
          why: 'Elke stap omhoog krijgt extra vertraging, zodat het dichtstbijzijnde apparaat de fout eerst afschakelt.',
        },
        {
          q: 'Waarom is een grotere zekering erin zetten “omdat hij steeds doorsloeg” riskant?',
          options: ['Een grotere zekering schakelt sneller af, dus er valt onnodig veel van het net uit', 'De selectiviteit kan verdwijnen, zodat een zekering erboven eerst doorslaat', 'Een grotere zekering verhoogt het kortsluitvermogen op de streng, waardoor relais erboven ingrijpen', 'Een grotere zekering laat de spanning voor de klanten aan die kabel zakken'],
          answer: 'De selectiviteit kan verdwijnen, zodat een zekering erboven eerst doorslaat',
          why: 'Een zekering die blijft doorslaan, wijst op een oorzaak: overbelasting of een fout. Met een grotere zoek je die niet meer. En bij een echte fout kan nu de zekering erboven het eerst gaan, zodat veel meer klanten zonder stroom zitten.',
        },
        {
          q: 'In een net staan beveiligingen achter elkaar, en hoe dichter bij de bron, hoe langer ze wachten (tijdselectiviteit). Wat heb je daaraan als de beveiliging vlak bij de fout weigert?',
          options: ['De klanten krijgen dan stroom van de andere kant van de ring', 'De geweigerde beveiliging krijgt even later een tweede signaal', 'De beveiliging erboven schakelt de fout even later alsnog af', 'De fout dooft vanzelf uit voordat er iets kan beschadigen'],
          answer: 'De beveiliging erboven schakelt de fout even later alsnog af',
          why: 'De volgende beveiliging ziet dezelfde foutstroom en wacht net iets langer. Is de fout dan nog niet weg, dan grijpt zij in. Er vallen meer klanten uit, maar de fout blijft niet doorlopen.',
        },
        {
          q: 'Een netbeheerder wil dat bij een fout zo min mogelijk klanten uitvallen. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Selectiviteit', 'Alleen de beveiliging die het dichtst bij de fout zit schakelt af'],
            ['Tijdtrap', 'De extra vertraging per stap, meestal 0,3 tot 0,4 s'],
            ['Reservebeveiliging', 'Het volgende apparaat erboven schakelt de fout later alsnog af'],
            ['Tijd-stroomkarakteristiek', 'Grafiek van hoe snel een zekering of relais afschakelt bij elke stroom'],
          ],
          why: 'Selectiviteit is het doel, de tijdtrap het middel bij relais, de reservebeveiliging het vangnet, en de tijd-stroomkarakteristiek het gereedschap om het te checken.',
        },
        {
          q: 'Waarom wil een netbeheerder selectiviteit in zijn net?',
          options: ['Zodat de foutstroom in het net lager blijft', 'Zodat bij een fout zo min mogelijk klanten zonder stroom komen', 'Zodat de beveiligingen bij een fout op hetzelfde moment afschakelen', 'Zodat een fout automatisch door de ring omgeleid wordt'],
          answer: 'Zodat bij een fout zo min mogelijk klanten zonder stroom komen',
          why: 'Alleen de beveiliging die het dichtst bij de fout zit schakelt af, dus zo min mogelijk klanten komen zonder stroom. Alles daarboven, dichter bij de bron, blijft aan. Thuis wil je hetzelfde: een kapot broodrooster legt één groep plat, niet de hele straat.',
        },
      ],
      practice: [
        {
          q: 'Wat kan de selectiviteit in een bestaand net kapotmaken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe zekering van dezelfde waarde als de oude', 'Een nieuw voedingspunt in het net', 'Het periodiek testen van de relais', 'Een grotere zekering omdat de oude telkens doorsloeg', 'Een extra aarding bij het netstation'],
          answers: ['Een nieuw voedingspunt in het net', 'Een grotere zekering omdat de oude telkens doorsloeg'],
          why: 'Selectiviteit kan kapotgaan als het net verandert, bijvoorbeeld door een nieuw voedingspunt, of door grotere zekeringen die erin gezet zijn omdat ze steeds doorsloegen. Een zekering van dezelfde waarde, testen en een aarding veranderen niets aan de afstemming.',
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
          q: 'Een beveiligingsengineer berekent zowel de grootst als de kleinst mogelijke foutstroom op een streng. Waar dient de kleinste vooral voor?',
          options: ['Checken of het relais een fout ver weg ziet', 'De verliezen in de transformator berekenen', 'De waarde van installatie en kabels kiezen', 'De spanning op de trafoschakelaar instellen'],
          answer: 'Checken of het relais een fout ver weg ziet',
          why: 'De maximale foutstroom bepaalt de apparatuur; de minimale moet nog boven de instelling van het relais liggen, anders wordt een fout ver weg gemist.',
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
          q: 'Twee transformatoren van gelijk vermogen hebben een impedantie uk van 5% en 10%, achter een sterk net. Hoe verhouden hun kortsluitvermogens aan de MS-kant zich?',
          options: ['De transformator met 5% levert ruwweg twee keer zoveel', 'De transformator met 10% levert ruwweg twee keer zoveel', 'De twee leveren evenveel, want het vermogen is gelijk', 'De transformator met 5% levert ruwweg de helft'],
          answer: 'De transformator met 5% levert ruwweg twee keer zoveel',
          why: 'De transformator beperkt het kortsluitvermogen tot ongeveer zijn vermogen gedeeld door uk. Bij de helft van de uk is dat dus ruwweg twee keer zoveel; een hogere uk beperkt meer, maar geeft meer spanningsval.',
        },
        {
          q: 'Een ontwerper berekent voor een nieuw net de grootste stroom die er bij een kortsluiting kan lopen. Waar heeft hij dat getal vooral voor nodig?',
          options: ['Om te zien of het relais een fout aan het eind merkt', 'Om de wachttijd tussen twee relais in te stellen', 'Om te berekenen hoeveel klanten er zonder stroom komen', 'Om installaties en kabels te kiezen die dat aankunnen'],
          answer: 'Om installaties en kabels te kiezen die dat aankunnen',
          why: 'Bij de grootste foutstroom worden de krachten en de hitte het hoogst, en ook dan mag er niets bezwijken. Of een relais een fout aan het eind nog ziet, controleer je juist met de kleinste foutstroom.',
        },
        {
          q: 'Vlak voor een kortsluiting kan de spanning in het net iets afwijken van de waarde op papier. De norm IEC 60909 vermenigvuldigt die waarde daarom met een factor c. Welke c hoort in een middenspanningsnet bij de grootste kortsluitstroom?',
          options: ['0,9', '1,1', '1,0', '2,5'],
          answer: '1,1',
          why: 'De spanning vóór een fout kan wat hoger zijn dan de naam van het net zegt, en dan is de foutstroom ook groter. Daarom rekent de norm voor het zwaarste geval met 10% extra. Voor de minimale foutstroom is c in MS-netten 1,0.',
        },
        {
          q: 'De foutstroom is aan het eind van een lange MS-streng veel lager dan aan het begin. Waarom daalt de foutstroom langs een streng?',
          options: ['De relais onderweg nemen een deel van de stroom op', 'De spanningsfactor c zakt met elke kilometer', 'De kabel voegt met elke kilometer impedantie toe', 'Klanten op de streng nemen een deel van de foutstroom af'],
          answer: 'De kabel voegt met elke kilometer impedantie toe',
          why: 'De spanning van de bron blijft gelijk, maar de stroom moet door steeds meer kabel. Meer impedantie bij dezelfde spanning geeft minder stroom. Daardoor is een fout aan het eind voor een relais ook moeilijker te zien.',
        },
        {
          q: 'Een engineer berekent hoe groot de stroom bij een kortsluiting wordt. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['IEC 60909', 'Internationale norm voor het berekenen van kortsluitstromen in driefasige wisselstroomnetten'],
            ['Begin-kortsluitstroom', 'De foutstroom in de eerste perioden van een fout, voordat hij uitdooft'],
            ['Kortsluitimpedantie', 'De totale weerstand tegen stroom van net, transformator en kabel tussen de bron en de fout'],
            ['Spanningsfactor', 'Factor c voor de spanning vóór de fout: voor MS 1,1 voor de maximale en 1,0 voor de minimale'],
          ],
          why: 'De norm geeft de methode, de begin-kortsluitstroom is wat je berekent, de impedantie bepaalt hoe groot hij wordt en de spanningsfactor c verschilt voor de maximale en minimale.',
        },
        {
          q: 'Op een rail komen twee nieuwe bronnen: een zonnepark met omvormers en een draaiende generator van gelijk vermogen. Welke van de twee voegt de meeste foutstroom toe?',
          options: ['Het zonnepark, want omvormers voeden een fout met een veelvoud van hun nominale stroom', 'Ze voegen evenveel toe, want het vermogen is gelijk', 'De generator, want omvormers leveren maar 1 tot 1,5 keer hun nominale stroom', 'Geen van beide, want bronnen voegen belasting toe en geen foutstroom'],
          answer: 'De generator, want omvormers leveren maar 1 tot 1,5 keer hun nominale stroom',
          why: 'Generatoren en grote motoren voegen veel foutstroom toe; omvormers maar weinig, meestal 1 tot 1,5 keer hun nominale stroom.',
        },
      ],
      practice: [
        {
          q: 'Bij een kortsluiting stroomt er van alle kanten stroom naar de fout. Welke veranderingen maken die stroom op de rail van een onderstation duidelijk groter, al is het maar in het eerste moment? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Er komt een transformator naast de bestaande te draaien', 'Een kabelstreng wordt een kilometer langer gemaakt', 'In de buurt wordt een grote motor aangesloten', 'Extra woningen gaan stroom afnemen', 'De schakelaar tussen twee railsecties gaat dicht'],
          answers: ['Er komt een transformator naast de bestaande te draaien', 'In de buurt wordt een grote motor aangesloten', 'De schakelaar tussen twee railsecties gaat dicht'],
          why: 'Elke extra bron voedt de fout mee: een tweede transformator, of de transformator van de andere railsectie. Een grote motor draait bij een fout nog even door en werkt dan kort als generator. Woningen doen dat niet, en een langere kabel remt de stroom juist.',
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
      gist: 'Zonneparken en andere opwekkers op MS-strengen kunnen verblinding, onterecht afschakelen en eilandbedrijf veroorzaken, dus doe de beveiligingsstudie opnieuw als een grote opwekker aansluit.',
      title: 'Beveiliging in een net vol zonneparken',
      pre: [
        {
          q: 'Beveiliging van een MS-streng is gebouwd voor stroom die van het onderstation naar de klanten loopt. Wat verandert er als een zonnepark op die streng wordt aangesloten?',
          options: ['Niets: het park is een extra klant en trekt stroom', 'De foutstroom wordt groter, dus relais schakelen sneller af', 'Stroom kan ook de andere kant op lopen, dus een relais kan een fout verkeerd zien', 'De streng krijgt een hogere spanning, dus de relais moeten opnieuw geijkt worden'],
          answer: 'Stroom kan ook de andere kant op lopen, dus een relais kan een fout verkeerd zien',
          why: 'Een park voedt stroom in het net, dus de stroom op de streng kan ook van de klant naar het onderstation lopen. Beveiliging die één richting verwacht, kan een fout dan verkeerd zien of missen.',
        },
      ],
      parts: [
        {
          id: 'blinding',
          title: 'Verblinding en onterecht afschakelen',
          teach: [
            'Beveiliging is ontworpen voor stroom die één kant op loopt: van het onderstation naar de klanten. Zonneparken, windturbines en batterijen op MS-strengen veranderen dat. Stroom kan nu terug lopen, en een deel van een foutstroom komt uit het midden van de streng.\n\nDat geeft drie klassieke problemen: verblinding (protection blinding), onterecht afschakelen (sympathetic tripping) en eilandbedrijf (islanding). Elk is een reden om de beveiligingsstudie opnieuw te doen als een grote opwekker aansluit.',
            'Verblinding: een park tussen het onderstation en een fout levert zelf een deel van de foutstroom, dus het relais in het onderstation ziet minder. Een fout helemaal aan het eind kan onder zijn instelling zakken en niet of te laat afschakelen.\n\nOnterecht afschakelen: een fout op een streng ernaast trekt stroom uit het park, achteruit door zijn eigen streng. Een niet-richtingsgevoelig relais daar schakelt een gezonde streng af. De gebruikelijke oplossing is richtingsgevoelige overstroombeveiliging (directional overcurrent protection), die alleen afschakelt bij stroom die naar de fout wegloopt.',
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
            reveal: 'Waarschijnlijk onterecht afschakelen: tijdens de fout op de andere streng voedde het park stroom achteruit door zijn eigen streng naar de rail en verder de fout in, en het niet-richtingsgevoelige relais schakelde af. Het park en zijn klanten verloren hun voeding door een fout elders.\n\nVraag: laten de relaisregistraties richting en grootte van de stroom op die momenten zien? Is er een beveiligingsstudie gedaan toen het park aansloot, en keek die naar fouten op de strengen ernaast? De gebruikelijke oplossing is een richtingsgevoelig relais of element op deze streng. En meteen: is het relais in het onderstation nog verblind voor fouten aan het eind?',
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
          q: 'De schakelaar van een MS-streng gaat open, maar het zonnepark erop houdt een stuk net onder spanning. Wat is daarvan het gevaar, en wat voorkomt het?',
          options: ['Het relais ziet te weinig foutstroom doordat het park meevoedt; richtingsgevoelige beveiliging voorkomt dat', 'Het park schakelt zichzelf uit bij een korte spanningsdip; fault ride-through voorkomt dat', 'De streng blijft onder spanning terwijl ploegen die dood denken; netontkoppelbeveiliging schakelt het park af', 'Het park trekt te veel stroom uit het net; een grotere zekering in het veld voorkomt dat'],
          answer: 'De streng blijft onder spanning terwijl ploegen die dood denken; netontkoppelbeveiliging schakelt het park af',
          why: 'Eilandbedrijf brengt ploegen in gevaar die verwachten dat het spanningsloos is, en kan apparatuur beschadigen. Netontkoppelbeveiliging herkent het eiland en schakelt het park binnen seconden af.',
        },
        {
          q: 'Een studie voor een nieuw park op een streng noemt het risico van verblinding. Wat is verblinding van de beveiliging?',
          hint: 'Het relais in het onderstation heeft nu een tweede bron op de streng naast zich. Wie voedt de fout?',
          options: ['Een park op de streng laat het relais minder foutstroom zien', 'Een relais schakelt een gezonde streng af door stroom uit een park', 'Een park houdt een stuk net onder spanning nadat de schakelaar openging', 'Het scherm van een relais gaat uit als de stationsbatterij faalt'],
          answer: 'Een park op de streng laat het relais minder foutstroom zien',
          why: 'Het park levert zelf een deel van de foutstroom, dus het relais in het onderstation ziet minder en kan een fout ver weg missen of te laat afschakelen.',
        },
        {
          lintOk: 'De directe trap hoger zetten is de voor de hand liggende ingreep; het relais ziet dan nog steeds niet welke kant de stroom op loopt.',
          q: 'Een park op een streng zorgt dat een gezonde streng onterecht afschakelt. Welke verandering aan de beveiliging lost dat meestal op?',
          options: ['Een hogere directe trap op de velden in het station', 'Richtingsgevoelige overstroombeveiliging op de streng', 'Een grotere zekering in het transformatorveld van het park', 'Het park afschakelen bij een spanningsdip'],
          answer: 'Richtingsgevoelige overstroombeveiliging op de streng',
          why: 'Een richtingsgevoelig relais schakelt alleen af bij stroom die naar een fout op zijn eigen streng loopt, niet bij stroom die uit het park terugkomt.',
        },
        {
          q: 'Een zonnepark krijgt twee regels. Fault ride-through gaat over korte spanningsdips door een fout ver weg. Netontkoppelbeveiliging gaat over een stuk net dat los is geraakt (een eiland). Waarom kunnen die twee elkaar tegenwerken?',
          hint: 'De ene regel gaat over een korte spanningsdip, de andere over een losgeraakt stuk net. Wat moet het park bij elk doen?',
          options: ['Ze worden allebei door één relais in het onderstation ingesteld', 'Fault ride-through geldt voor windparken, niet voor zonneparken', 'Netontkoppelbeveiliging is in Nederland niet toegestaan', 'Het park moet bij een dip blijven draaien en bij een eiland stoppen'],
          answer: 'Het park moet bij een dip blijven draaien en bij een eiland stoppen',
          why: 'Bij een korte dip moet het park aanblijven, anders valt er ineens veel vermogen weg. In een eiland moet het juist afgaan, omdat ploegen denken dat het net dood is. In het begin lijken die twee op elkaar, dus de instellingen moeten ze uit elkaar houden.',
        },
        {
          q: 'Op een uitgaande kabel (streng) komt een zonnepark. Bij het onderzoek van de beveiliging vallen vier termen. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Verblinding', 'Een opwekker op de streng levert een deel van de foutstroom, zodat het relais te weinig ziet'],
            ['Onterecht afschakelen', 'Een gezonde streng schakelt af omdat een opwekker een fout op een streng ernaast voedt'],
            ['Eilandbedrijf', 'Een opwekker houdt een deel van het net onder spanning nadat de schakelaar is opengegaan'],
            ['Netontkoppelbeveiliging', 'Schakelt een opwekker af als die merkt dat hij in een eiland draait'],
          ],
          why: 'Verblinding, onterecht afschakelen en eilandbedrijf zijn de drie problemen van een opwekker op een streng, en de netontkoppelbeveiliging is het antwoord op het eiland.',
        },
      ],
      practice: [
        {
          q: 'Een zonnepark hangt aan een uitgaande kabel (streng) van een onderstation. Die kabel wordt afgeschakeld terwijl er niets mee is. Zet op volgorde hoe dat gaat.',
          kind: 'order',
          items: [
            'Er ontstaat een fout op een andere streng van hetzelfde onderstation',
            'Het park voedt nu stroom achteruit door zijn eigen streng naar de rail',
            'Het relais op de parkstreng ziet die stroom, maar niet de richting ervan',
            'De gezonde streng van het park schakelt onterecht af',
          ],
          why: 'Tijdens de fout elders voedt het park stroom achteruit door zijn eigen streng. Een niet-richtingsgevoelig relais ziet die stroom en schakelt een gezonde streng af.',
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
          q: 'Een monteur heeft een MS-kabel vrijgeschakeld en de schakelaar vergrendeld. Wat moet hij doen voordat hij hem aanraakt?',
          options: ['Niks: hij is uitgeschakeld en vergrendeld, dus veilig', 'Vijf minuten wachten, zodat achtergebleven lading kan weglopen', 'Meten dat hij spanningsloos is, en dan aarden en kortsluiten', 'Het bedrijfsvoeringscentrum telefonisch laten bevestigen dat hij uit is'],
          answer: 'Meten dat hij spanningsloos is, en dan aarden en kortsluiten',
          why: 'Uitgeschakeld is niet bewezen spanningsloos: het kan de verkeerde kabel zijn, of er komt spanning van een andere kant. Controleer de tester vlak voor én na het meten. Aarden en kortsluiten beschermt je als er later toch spanning op komt.',
        },
      ],
      parts: [
        {
          id: 'rules',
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
          ask: ['r1', 'c0'],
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
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij is vrijgeschakeld, vergrendeld en aan beide kanten geaard. Je kunt beginnen, maar meet eerst zelf.”',
      recall: [
        {
          q: 'Een monteur gaat werken aan een 10 kV-kabel. Welke Nederlandse norm geldt voor die installatie?',
          options: ['NEN 3140, want dat is de norm voor elektrische installaties in het algemeen', 'NEN 3840, want die geldt voor installaties boven 1.000 V wisselspanning', 'NEN-EN 50110 zelf, zonder Nederlandse toepassing', 'BEI-BLS, want die regelt het werk aan netinstallaties'],
          answer: 'NEN 3840, want die geldt voor installaties boven 1.000 V wisselspanning',
          why: 'NEN 3140 past de vijf regels toe op laagspanning, tot 1.000 V wisselspanning; NEN 3840 geldt voor hogere spanningen, dus MS en HS. Beide bouwen op NEN-EN 50110.',
        },
        {
          q: 'Een monteur moet aan een kabel werken. Voordat hij mag aarden, moet hij drie dingen doen: meten dat er geen spanning staat, vergrendelen, en aan alle kanten vrijschakelen. In welke volgorde?',
          options: ['Vrijschakelen, vergrendelen, meten', 'Vergrendelen, meten, vrijschakelen', 'Meten, vrijschakelen, vergrendelen', 'Vrijschakelen, meten, vergrendelen'],
          answer: 'Vrijschakelen, vergrendelen, meten',
          why: 'Zonder vergrendeling kan iemand de kabel weer inschakelen, ook vlak na je meting. Dus eerst vrijschakelen, dan op slot, dan meten, met een tester die je ervoor en erna controleert. Pas daarna aarden en kortsluiten.',
        },
        {
          q: 'Wat maakt dat een vakkundige monteur in Nederland als VP aan een installatie mag werken?',
          options: ['Een technisch diploma op het juiste niveau', 'Vijf jaar ervaring met dit type installatie', 'Het oordeel van collega’s dat de monteur het goed kan', 'Een schriftelijke aanwijzing van de werkgever'],
          answer: 'Een schriftelijke aanwijzing van de werkgever',
          why: 'Opleiding en ervaring zijn nodig, maar pas de schriftelijke aanwijzing van de werkgever maakt iemand VP voor dat werk.',
        },
        {
          q: 'Waarom aarden en kortsluiten nadat je spanningsloos hebt gemeten?',
          options: ['Dat is sneller dan tijdens het werk opnieuw meten', 'Om te beschermen tegen terugvoeding of iemand die per ongeluk inschakelt', 'Om de stroom te meten die nog in de kabel loopt', 'Omdat het bedrijfsvoeringscentrum de kabel dan weer automatisch kan inschakelen'],
          answer: 'Om te beschermen tegen terugvoeding of iemand die per ongeluk inschakelt',
          why: 'Komt er toch spanning op, dan voert de aarding die af en schakelt de beveiliging af.',
        },
        {
          q: 'Een aannemer gaat werken in een middenspanningsruimte. Welke uitleg hoort bij welke afkorting of term?',
          kind: 'match',
          pairs: [
            ['IV', 'Installatieverantwoordelijke: geeft toestemming voor werk en is verantwoordelijk voor de veilige bedrijfsvoering'],
            ['WV', 'Werkverantwoordelijke: leidt één klus ter plaatse'],
            ['VP', 'Vakbekwaam persoon: heeft de opleiding en ervaring om de elektrische risico’s te beoordelen'],
            ['Terugvoeding', 'Spanning die een vrijgeschakeld deel van een andere kant binnenkomt'],
          ],
          why: 'De IV geeft toestemming en de WV leidt de klus; een VP mag de risico’s beoordelen op grond van een aanwijzing, en terugvoeding is een van de fouten die de regels afdekken.',
        },
      ],
      practice: [
        {
          q: 'Voordat iemand aan een installatie werkt, maakt hij die veilig met vijf regels. Zet ze in de goede volgorde.',
          kind: 'order',
          items: [
            'Vrijschakelen, aan alle kanten',
            'Beveiligen tegen herinschakelen',
            'Spanningsloosheid vaststellen',
            'Aarden en kortsluiten',
            'Naastgelegen delen onder spanning afschermen',
          ],
          why: 'Elke stap maakt de volgende veilig. Vergrendel je niet, dan is je meting een minuut later niets waard. Aard je zonder te meten, dan maak je misschien kortsluiting op een kabel onder spanning. Als laatste scherm je af wat ernaast nog onder spanning staat.',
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
          q: 'Op een RMU geeft de ingebouwde spanningsaanwijzer van een kabel geen licht. Wat doet een monteur voordat hij de aardingsschakelaar sluit?',
          options: ['Meteen sluiten: geen licht betekent geen spanning', 'De aanwijzer controleren, dan alle drie de fasen aflezen', 'Een minuut wachten en dan weer naar die aanwijzer kijken', 'Een collega vragen of het lampje eerder brandde'],
          answer: 'De aanwijzer controleren, dan alle drie de fasen aflezen',
          why: 'Geen licht kan ook een kapotte aanwijzer betekenen. De aanwijzer wordt eerst gecontroleerd, op alle drie de fasen, voordat de kabel als spanningsloos telt.',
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
          q: 'De ploeg heeft een aardgarnituur van 6 kA gedurende 1 s en werkt in een station met een kortsluitvermogen van 10 kA. Wat betekent dat?',
          options: ['Dat is voldoende, want de garnituur hoeft de belasting van de kabel te voeren', 'De garnituur is te licht: hij kan doorbranden op het moment dat hij nodig is', 'Dat is voldoende zolang de ploeg de garnituur aan beide kanten plaatst', 'De garnituur is te zwaar voor deze plek, wat de ploeg vertraagt'],
          answer: 'De garnituur is te licht: hij kan doorbranden op het moment dat hij nodig is',
          why: 'Een aardgarnituur moet berekend zijn op het kortsluitvermogen op die plek. Schakelt iemand per ongeluk in, dan moet hij de foutstroom voeren tot de beveiliging afschakelt, zonder te smelten.',
        },
        {
          q: 'Waarom is een donker lampje van de spanningsaanwijzer op een RMU niet genoeg bewijs dat een kabel spanningsloos is?',
          options: ['Het lampje is bedoeld voor laagspanningskabels', 'Het lampje toont de aardverbinding, niet de drie fasen', 'Het lampje moet na het schakelen een volle minuut opwarmen', 'Het lampje of de sensor kan gewoon kapot zijn'],
          answer: 'Het lampje of de sensor kan gewoon kapot zijn',
          why: 'Een kapot lampje is ook donker. Controleer de aanwijzer daarom vlak voor én vlak na het aflezen, en lees alle drie de fasen af. Werkt hij beide keren, dan zegt donker echt iets. Ga pas daarna aarden.',
        },
        {
          q: 'Een monteur heeft gemeten dat een kabel spanningsloos is en zet er op de werkplek klemmen met dikke kabels op, een aardgarnituur. Wat doet dat garnituur?',
          hint: 'Hij komt erop nadat is vastgesteld dat er geen spanning staat. Wat moet er gebeuren als er tóch spanning terugkomt?',
          options: ['Het verbindt alle fasen met elkaar en met aarde', 'Het meet tijdens het werk of er weer spanning op komt', 'Het vergrendelt de schakelaar in het station', 'Het maakt de foutstroom klein als iemand inschakelt'],
          answer: 'Het verbindt alle fasen met elkaar en met aarde',
          why: 'Schakelt iemand per ongeluk in, dan loopt de stroom door het garnituur en niet door de monteur. De kortsluiting is juist groot, zodat de beveiliging snel afschakelt. De ploeg ziet bovendien dat het erop zit.',
        },
        {
          q: 'Waarom worden beide einden van een spanningsloze kabel geaard, ook als maar één einde ingeschakeld kan worden?',
          options: ['Het halveert de foutstroom die door een afzonderlijk aardgarnituur loopt', 'Eén garnituur heeft bij een lange kabel te veel weerstand om de fout af te voeren', 'Parallelle kabels onder spanning kunnen er spanning op induceren', 'Zo kan de beveiliging in het onderstation de aarding zien en meten'],
          answer: 'Parallelle kabels onder spanning kunnen er spanning op induceren',
          why: 'Een lange spanningsloze kabel naast kabels onder spanning kan spanning oppikken; aardingen aan beide einden houden hem op aardpotentiaal.',
        },
        {
          q: 'Bij veilig werken aan een middenspanningskabel hoor je deze vier termen. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Spanningsaanwijssysteem', 'Ingebouwde capacitieve sensoren per fase, met contactbussen of lampjes aan de voorkant'],
            ['Spanningzoeker', 'Draagbare tester op een isolerende stok, voor en na gebruik gecontroleerd'],
            ['Aardgarnituur', 'Draagbare klemmen en kabels die alle fasen met elkaar en met aarde verbinden'],
            ['Geïnduceerde spanning', 'Spanning die het magnetisch veld van een kabel onder spanning in een spanningsloze kabel drukt'],
          ],
          why: 'Op een gesloten RMU gebruik je het aanwijssysteem, bij open geleiders de spanningzoeker, ter plaatse het aardgarnituur, en geïnduceerde spanning is de reden dat beide einden worden geaard.',
        },
        {
          q: 'Waarom heeft MS-apparatuur een ingebouwd spanningsaanwijssysteem?',
          options: ['Een tester meet bij 10 kV niet nauwkeurig genoeg', 'Het systeem sluit de aardingsschakelaar zelf zodra de kabel dood is', 'De geleiders zitten in een gesloten kast, dus een kleine tester kan er niet bij', 'De vergrendeling gaat open zodra het systeem spanning aanwijst'],
          answer: 'De geleiders zitten in een gesloten kast, dus een kleine tester kan er niet bij',
          why: 'In een gesloten kast kan een kleine tester de geleider niet raken. Daarom zitten er vaste capacitieve sensoren in, die per fase aanwijzen of er spanning is.',
        },
      ],
      practice: [
        {
          q: 'Een ploeg moet in een sleuf een middenspanningskabel repareren. Die komt uit een schakelkast (RMU) in een netstation. Aan het andere eind van de kabel doet een collega hetzelfde als in dit station. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De kabelschakelaar openen en vergrendelen',
            'De spanningsaanwijzer controleren met het testkastje, een kleine spanningsbron',
            'Alle drie de fasen aflezen: geen spanning. Daarna de aanwijzer nog eens controleren',
            'De aardingsschakelaar sluiten',
            'In de sleuf van afstand een pen door de kabel schieten (aanschieten) en dan het aardgarnituur plaatsen',
          ],
          why: 'Eerst scheiden en vergrendelen, dan meten met een aanwijzer die vooraf en achteraf is gecontroleerd, pas dan aarden. In de sleuf zoekt de ploeg eerst de juiste kabel op. Raakt de pen alle aders, dan is bewezen dat die dood is; gaat het mis, dan staat er niemand bij. Daarna komt het aardgarnituur: draagbare klemmen en kabels naar aarde.',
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
          q: 'Een ploeg van een aannemer werkt de ene week bij Liander en de volgende bij Stedin. Waarom werken ze bij allebei met grotendeels dezelfde bedrijfsvoeringsregels?',
          options: ['De netbeheerders kopiëren elkaars handboek', 'De aannemer schrijft de regels voor allebei', 'Allebei volgen dezelfde wet, die de stappen noemt', 'Netbeheerders delen sectorregels, de BEI'],
          answer: 'Netbeheerders delen sectorregels, de BEI',
          why: 'BEI-BHS en BEI-BLS maken van NEN 3840 en NEN 3140 één set regels en één aanwijzingsbeleid voor de Nederlandse netbeheerders.',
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
            'Niet elke handeling vraagt een aanwijzing. Volgens NEN 3840 mag een bedieningshandeling (operating action) die gevaar kan opleveren, zoals een MS-vermogensschakelaar uitrijden, alleen door iemand die ervoor is opgeleid en aangewezen. Een drukknop indrukken op een bedieningslessenaar is niet zo’n handeling.\n\nDe schriftelijke aanwijzing zegt ook of iemand uit zichzelf mag schakelen of alleen op opdracht van de IV of WV. Hoe een schakelprogramma (switching plan) geschreven en goedgekeurd wordt, staat in Netbedrijf en assetmanagement.',
          ],
          why: [
            'De aanwijzing hangt aan het gevaar van de handeling: wie een vermogensschakelaar uitrijdt, staat dicht bij energie die bij een fout vrijkomt. Een knop op afstand heeft die blootstelling niet.',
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
          q: 'Een aannemer hoort over BEI-BHS en BEI-BLS bij het werken in MS-stations. Wat doen die twee documenten?',
          hint: 'NEN-normen zijn algemeen. Wat ligt er dan nog open voor een aannemer die voor meerdere netbeheerders werkt?',
          options: ['Ze vervangen NEN 3140 en 3840', 'Ze leggen de tarieven vast voor schakelwerk door aannemers', 'Ze maken van de NEN-normen gedeelde sectorregels', 'Ze geven de schakelprogramma’s voor de Nederlandse onderstations'],
          answer: 'Ze maken van de NEN-normen gedeelde sectorregels',
          why: 'BEI bouwt op de normen en vervangt ze niet; het geeft één aanwijzingsbeleid en werkwijze over de netbeheerders heen.',
        },
        {
          lintOk: 'SF6 klinkt gevaarlijk, dus ook het aflezen van de meter lijkt een taak voor een aangewezen persoon; er wordt niets bediend.',
          q: 'Sommige handelingen in een middenspanningsstation mag volgens NEN 3840 alleen iemand doen die daarvoor is opgeleid en aangewezen. Voor welke geldt dat?',
          hint: 'Stel je elke handeling voor. Waar staat de persoon, en wat gebeurt er met hem als het misgaat?',
          options: ['Een MS-vermogensschakelaar uitrijden', 'Op een knop van een bedieningslessenaar drukken', 'De SF6-drukmeter aflezen', 'De stand van een schakelaar aflezen op het schema'],
          answer: 'Een MS-vermogensschakelaar uitrijden',
          why: 'Bij het uitrijden trek je de schakelaar uit zijn vak, vlak bij delen onder spanning. Gaat dat mis, dan sta je naast een vlamboog. Aflezen verandert niets aan de installatie, en bij de lessenaar sta je op afstand.',
        },
        {
          q: 'Voor het werk begint draagt de installatieverantwoordelijke (IV) de werkplek schriftelijk over aan wie de klus leidt, de werkverantwoordelijke (WV). Wat staat er in die overdracht?',
          options: ['De naam van de monteur die de kabel repareert en de planning van de klus', 'Wat is uitgeschakeld, waar sloten en aardingen zitten en waar het veilige gebied ophoudt', 'Het schakelprogramma van het hele net en de uitslag van de laatste inspectie', 'De spanningswaarden die het bedrijfsvoeringscentrum op dat moment meet'],
          answer: 'Wat is uitgeschakeld, waar sloten en aardingen zitten en waar het veilige gebied ophoudt',
          why: 'De overdracht legt vast wat veilig is gemaakt: wat is uitgeschakeld, waar de sloten en aardingen zitten en waar het veilige gebied ophoudt.',
        },
        {
          q: 'Volgens de norm voor hoogspanning (NEN 3840) verdeel je de rol van installatieverantwoordelijke (IV) alleen over meer mensen waar dat nodig is. Waarom?',
          options: ['Omdat meer IV’s meer overleg kosten, wat de bedrijfsvoering duurder maakt', 'Omdat een opgeknipte rol niet past bij de aanwijzing door de werkgever', 'Omdat de netbeheerder dan meer aanwijzingen moet bijhouden', 'Omdat er op elke grens tussen twee IV’s een taak kan blijven liggen'],
          answer: 'Omdat er op elke grens tussen twee IV’s een taak kan blijven liggen',
          why: 'Waar twee mensen samen verantwoordelijk zijn voor één installatie, denkt ieder soms dat de ander iets regelt. Op zo’n grens kan bijvoorbeeld een schakelopdracht tussen wal en schip vallen.',
        },
        {
          q: 'Een aannemer die in middenspanningsstations werkt, krijgt deze vier termen te horen. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['BEI-BHS', 'Gedeelde regels van de netbeheerders voor hoogspanning, MS en hoger, gebouwd op NEN 3840'],
            ['Bedieningshandeling', 'Een handeling zoals een schakelaar uitrijden, die gevaar kan opleveren en een aangewezen persoon vraagt'],
            ['Overdracht', 'Het schriftelijk overdragen van een veilige werkplek van IV aan WV, en na het werk terug'],
            ['Herhaalprocedure', 'De ontvanger herhaalt een schakelopdracht woord voor woord en de zender bevestigt'],
          ],
          why: 'De BEI maakt van de normen gedeelde regels, een bedieningshandeling vraagt een aanwijzing, de overdracht legt de veilige werkplek vast en de herhaalprocedure vangt een verkeerde opdracht op.',
        },
      ],
      practice: [
        {
          q: 'Aan een middenspanningsinstallatie wordt gewerkt. De installatieverantwoordelijke (IV) gaat over de installatie, de werkverantwoordelijke (WV) leidt de klus. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De IV of het bedrijfsvoeringscentrum maakt de werkplek veilig',
            'De IV draagt de veiliggemaakte werkplek schriftelijk over aan de WV',
            'De ploeg voert het werk uit',
            'De WV meldt terug: iedereen weg, werkaardingen eraf',
            'De IV schakelt weer in',
          ],
          why: 'Eerst de veilige werkplek en de schriftelijke overdracht, dan het werk. Pas na de terugmelding van de WV, met iedereen weg en de werkaardingen eraf, laat de IV ook de aarding in het station weghalen en schakelt hij weer in. Wie eerder inschakelt, kan iemand onder spanning zetten.',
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
          q: 'Een fabriek heeft een eigen 10 kV-installatie achter zijn netaansluiting. Wie is verantwoordelijk voor de veilige bedrijfsvoering van die installatie?',
          options: ['Het bedrijf zelf, dat een eigen IV moet aanwijzen', 'De netbeheerder, want hij zit op zijn net', 'De installateur die hem bouwde, zijn hele leven lang', 'De energieleverancier die de stroom verkoopt'],
          answer: 'Het bedrijf zelf, dat een eigen IV moet aanwijzen',
          why: 'Achter de eigendomsgrens is de installatie van de klant; volgens NEN 3840 en de Arbowet regelt de klant een IV.',
        },
      ],
      parts: [
        {
          id: 'station',
          title: 'Eigendomsgrens en eigen IV',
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
          q: 'Het relais op de streng van de netbeheerder schakelt een fout af na 1,0 s. Hoe moet de hoofdbeveiliging van de klant zich daartoe verhouden?',
          hint: 'Twee beveiligingen zien een fout in de fabriek. Welke moet eerst handelen, en wat gebeurt er met de buren als dat niet zo is?',
          options: ['Hij moet sneller afschakelen, zodat een fout in de fabriek de streng niet platlegt', 'Hij moet even snel afschakelen, zodat beide tegelijk uitgaan', 'Hij moet trager afschakelen, zodat de netbeheerder eerst kan ingrijpen', 'Hij hoeft zich er niet toe te verhouden, want de netbeheerder beveiligt de hele installatie'],
          answer: 'Hij moet sneller afschakelen, zodat een fout in de fabriek de streng niet platlegt',
          why: 'De hoofdbeveiliging van de klant moet sneller afschakelen dan het relais van de netbeheerder, met minstens een tijdtrap verschil. Dat is selectiviteit over de grens heen.',
        },
        {
          lintOk: 'De terreingrens is een logische gok voor een eigendomsgrens; de les wijst naar de aansluitovereenkomst.',
          q: 'Wat scheidt bij een MS-aansluiting de apparatuur van de netbeheerder van die van de klant?',
          options: ['De hoofdzekering in de eigen LS-verdeelkast van het gebouw', 'De meter van de energieleverancier in de MS-ruimte', 'De eigendomsgrens die in het contract is vastgelegd', 'Het hek rond het fabrieksterrein'],
          answer: 'De eigendomsgrens die in het contract is vastgelegd',
          why: 'De aansluitovereenkomst legt de grens vast; daarachter is de klant eigenaar van de installatie en ervoor verantwoordelijk.',
        },
        {
          lintOk: 'De handleiding is waar je bij onderhoud naar kijkt; de norm neemt het veiligheidsniveau van nu.',
          q: 'De installatieverantwoordelijke (IV) van een fabriek inspecteert haar oude middenspanningsinstallatie. Tegen welk veiligheidsniveau beoordeelt hij die volgens de norm (NEN 3840)?',
          options: ['Het niveau van het bouwjaar', 'Het niveau in de handleiding van de fabrikant', 'Het niveau dat de netbeheerder aan zijn kant hanteert', 'De stand der techniek van nu'],
          answer: 'De stand der techniek van nu',
          why: 'Bepalend is hoe veilig zo’n installatie naar de inzichten van nu is. Ze hoeft niet aan elke bouwnorm van nu te voldoen, maar een afwijking is een gebrek waarvan de IV het risico beoordeelt.',
        },
        {
          q: 'Hoe vaak vraagt NEN 3840 minstens een visuele controle van een MS-installatie?',
          options: ['Pas na een storing', 'Eens per jaar', 'Eens per vijf jaar', 'Pas bij een uitbreiding'],
          answer: 'Eens per jaar',
          why: 'Vocht, stof en losse verbindingen zie je bij een ronde langs de installatie, voordat ze een storing geven. Om de vijf jaar is daarvoor te weinig. De installatieverantwoordelijke (IV) beslist of er ook metingen nodig zijn, zoals warmtebeelden.',
        },
        {
          q: 'Een fabriek met een eigen middenspanningsinstallatie overlegt met de netbeheerder. Welke uitleg hoort bij welke term?',
          kind: 'match',
          pairs: [
            ['Klantstation', 'De eigen MS-installatie van een grote klant, achter de netaansluiting'],
            ['Eigendomsgrens', 'Het punt in de aansluitovereenkomst waar de apparatuur van de netbeheerder ophoudt'],
            ['Hoofdbeveiliging', 'De inkomende schakelaar en relais van de klant, sneller ingesteld dan die van de netbeheerder'],
            ['Stand der techniek', 'Het veiligheidsniveau van nu, waartegen een installatie wordt beoordeeld'],
          ],
          why: 'Het klantstation staat achter de eigendomsgrens, de hoofdbeveiliging maakt het selectief met het net, en de stand der techniek is de maatstaf bij inspectie.',
        },
        {
          q: 'Een fabriek draait al jaren op zijn oude MS-installatie en de relaisinstellingen zijn nergens vastgelegd. De netbeheerder meldt een hoger kortsluitvermogen bij de aansluiting. Wie moet nu handelen?',
          options: ['De netbeheerder, want de installatie hangt aan zijn net', 'De klant als eigenaar; de netbeheerder informeert', 'De installateur die de installatie ooit bouwde', 'De toezichthouder, die gebreken in klantinstallaties meldt'],
          answer: 'De klant als eigenaar; de netbeheerder informeert',
          why: 'Achter de eigendomsgrens is de klant eigenaar en verantwoordelijk. De netbeheerder informeert, de klant moet handelen.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek heeft een oude eigen 10 kV-installatie. De installatieverantwoordelijke (IV) kent er te weinig van, de schakelaars zijn te licht en de relais oud. Zet de aanpak op volgorde, het dringendste eerst.',
          kind: 'order',
          items: [
            'Wijs een verantwoordelijke (IV) aan die middenspanning wel kent',
            'Laat die IV de schakelaars aanpakken die bij een zware fout kunnen openbarsten',
            'Controleer of de relais op tijd afschakelen, vóór die van de netbeheerder',
            'Plan een volledige inspectie en een onderhoudsplan voor de jaren erna',
          ],
          why: 'Zonder bekwame IV kan niemand de risico’s beoordelen. Een te lichte schakelaar kan bij een zware fout openbarsten terwijl er iemand naast staat, dus die gaat voor. Dan de relais: die bepalen hoe lang een fout duurt en wie er mee uitvalt. Inspectie en onderhoudsplan gaan over de jaren erna.',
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

// eng.reliability (NL): Betrouwbaarheid en assetstrategie als 4 onderwerpen × 4 niveaus: falen en faalpatronen, FMEA en kritikaliteit, RCM en assetstrategie, betrouwbaarheidsdata en besluiten.
export default {
  lessons: [
    // Topic: Falen en faalpatronen
    {
      id: 'eng.reliability.mechanisms',
      gist: 'Faalwijze, faalmechanisme en grondoorzaak zijn drie verschillende dingen, en het mechanisme bepaalt de taak: degradatie geeft meestal een waarschuwing, overbelasting niet.',
      title: 'Hoe onderdelen fysiek falen',
      pre: [
        {
          q: 'Een pompas brak na twee jaar normaal draaien. Het breukvlak toont een gladde strook met gebogen lijnen, als rimpels op een strand, en aan één rand een kleine ruwe zone. Wat is er gebeurd?',
          options: [
            'Eén plotselinge overbelasting, zoals een blokkade in de pomp',
            'Een scheur groeide door tot de as brak',
            'Roest heeft de as in twee jaar langzaam van buitenaf weggevreten',
            'Het materiaal van de as was te zacht gekozen',
          ],
          answer: 'Een scheur groeide door tot de as brak',
          why: 'Dat is vermoeiing: een scheur die bij elke belastingswissel groeit, laat gebogen lijnen achter op het gladde deel; de kleine ruwe zone is waar het laatste stuk staal in één keer scheurde.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie woorden',
          teach: [
            'Drie woorden lopen vaak door elkaar. De faalwijze (failure mode) is wat je ziet falen: “het lager loopt vast”. Het faalmechanisme (failure mechanism) is het fysieke proces erachter: vermoeiing, slijtage, corrosie, overbelasting of veroudering. De grondoorzaak (root cause) is waarom dat proces begon: te weinig vet, een scheve as.\n\nDe juiste onderhoudstaak hangt af van het mechanisme. Een groeiende scheur of slijtage kun je meten; een plotselinge overbelasting zie je niet aankomen.',
          ],
          why: [
            'Het zichtbare falen is alleen het eindpunt van een proces dat eerder begon. Wie alleen de faalwijze kent, weet niet of er een waarschuwing bestond en kiest de taak op de gok.',
          ],
          simpler: [
            'Denk aan een druipende kraan. Dat druipen is wat je ziet. Dat de rubber ring is verhard, is het proces erachter, en dat het kalkwater al jaren door de leiding stroomt, is de reden dat het begon. Pas als je die lagen uit elkaar houdt, weet je of een nieuwe ring genoeg is.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'load',
          title: 'Belasting tegen sterkte',
          model: { id: 'eng.reliability.mechanisms.load', after: 0 },
          teach: [
            'Een handig beeld: een onderdeel faalt als de belasting hoger is dan de sterkte. Overbelasting (overload) is één belasting ver boven normaal, zoals een blokkade, een kortsluiting of blikseminslag. Die kan op elke leeftijd toeslaan en lijkt daardoor willekeurig.\n\nBij degradatie daalt de sterkte in de loop van de tijd door vermoeiing, slijtage, corrosie of veroudering, tot een normale belasting genoeg is. Degradatie geeft meestal een waarschuwing en hangt af van de leeftijd; daarom werken conditiebewaking en gepland vervangen daar.',
          ],
          why: [
            'Een onderdeel breekt pas als de belasting de sterkte haalt. Dat kan door een piek in de belasting, of doordat de sterkte langzaam wegzakt. Alleen dat tweede proces is op tijd te volgen.',
          ],
          simpler: [
            'Denk aan het touw van een schommel. Een enorme ruk kan het touw op elk moment doen knappen, hoe nieuw het ook is. Maar een touw dat jarenlang in weer en wind heeft gehangen, rafelt en wordt zwakker, en dat zie je aankomen als je ernaar kijkt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fatigue',
          title: 'Vermoeiing en lagers',
          teach: [
            'Vermoeiing (fatigue) is scheurvorming door herhaalde belasting. Een scheur begint bij een spanningsconcentratie: een scherpe hoek, een spiebaan (de gleuf die een wiel op de as vastzet) of een kras, en groeit bij elke wisseling. Een as op 1.500 toeren krijgt meer dan twee miljoen wisselingen per etmaal.\n\nOok wentellagers bezwijken onder het oppervlak door vermoeiing: er breken schilfers uit (spalling). De levensduur daalt veel sneller dan de belasting stijgt (ISO 281, derde macht): bij dubbele belasting haalt een kogellager nog maar een achtste van de levensduur.',
          ],
          why: [
            'Op een scherpe plek concentreert zich de spanning, en bij elke wisseling geeft het staal daar een klein beetje op. Dat stukje scheur groeit steeds, tot het overgebleven staal de belasting niet meer houdt.',
          ],
          simpler: [
            'Buig een paperclip voorzichtig en hij veert terug. Blijf je hem heen en weer buigen, dan wordt de knik warm en breekt hij op dat punt, terwijl je nooit hard trok. Zo groeit een scheur op een scherpe plek.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wear',
          title: 'Slijtage, corrosie en isolatie',
          teach: [
            'Slijtage is materiaal dat wegslijt door wrijving: door harde deeltjes in de olie, of metaal op metaal als de smeerfilm breekt. Corrosie is chemische aantasting, zoals roest, en gaat sneller met vocht, zout en chemicaliën; putcorrosie (pitting) kan zich onder verf verstoppen.\n\nBeide gaan geleidelijk en zijn te meten: wanddikte, deeltjes in de olie, spelingen. Daarmee zijn ze goede kandidaten voor een inspectie- of conditietaak, zolang iemand iets doet met de meting.',
            'Elektrische installaties falen vooral door isolatieveroudering (insulation ageing): het papier in een transformator of het kunststof van een kabel verliest langzaam sterkte door warmte, vocht en elektrische belasting. Bij normaal transformatorpapier verdubbelt de verouderingssnelheid ruwweg per 6 °C dat het heetste punt boven 98 °C komt (IEC 60076-7, de belastingsgids).\n\nNetbeheerders zien vaak dat moffen (joints, de verbindingen tussen twee kabelstukken) en eindsluitingen meer storingen geven dan de kabel zelf. De vraag na elke storing: “Wat was het mechanisme, en waarom was de belasting deze keer hoger dan de sterkte?”',
          ],
          why: [
            'Wrijving en chemische aantasting nemen steeds een klein beetje materiaal weg. Dat verlies stapelt zich op en gaat stap voor stap, dus je kunt het meten voordat het onderdeel faalt.',
            'Warmte versnelt de chemische afbraak van het papier. Brozer papier houdt een elektrische belasting minder goed tegen, tot een gewone belasting genoeg is voor een doorslag.',
          ],
          simpler: [
            'Denk aan de zolen van wandelschoenen. Elke wandeling slijt er een laagje af en je ziet het profiel langzaam vlakker worden. Strooizout vreet bovendien aan het leer. Door af en toe te kijken weet je wanneer het tijd wordt voor nieuwe.',
            'Een krant die in de zon op de vensterbank ligt, wordt geel en bros, en op een warme plek gaat dat sneller. Op een gegeven moment scheurt het papier bij de lichtste aanraking. Zo verliest isolatiepapier sterkte, en hitte versnelt dat.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'case',
          title: 'Lagers openzagen',
          example: {
            kind: 'worked',
            text: 'Een chemische fabriek had in een jaar zes uitgevallen pomplagers. De reliability engineer zaagde de oude lagers open in plaats van ze weg te gooien.\n\nVier toonden spalling in een baan aan één kant van de buitenring: vermoeiing door extra belasting door uitlijnfouten, waarbij de as van motor en pomp niet in één lijn liggen. Een lasermeting op de andere pompen vond afwijkingen die de lagerbelasting met zo’n 25% verhoogden; bij kogellagers kost dat ongeveer de helft van de levensduur.\n\nTwee toonden bruine, uitgesmeerde loopbanen: de smeerfilm was gebroken door te weinig vet. Twee mechanismen, twee oplossingen: laseruitlijnen na elke motorwissel, en een smeerronde met de juiste hoeveelheid per lager. Het jaar daarna viel er één lager uit.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Zeg niet dat het lager kapot is. Zeg hoe: spalling, uitsmeren of roest?”',
      recall: [
        {
          q: 'Een kogellager dat twee keer zo zwaar belast wordt, haalt nog maar een achtste van zijn levensduur. Door een scheve as is een lager 50% zwaarder belast dan gepland. Wat gebeurt er met zijn levensduur?',
          options: [
            'Ongeveer de helft gaat eraf, net als bij de belasting',
            'Bijna niets, zolang het lager goed gesmeerd blijft',
            'Ze wordt korter, maar pas als het lager warm wordt',
            'Ongeveer twee derde gaat eraf, dus veel meer dan de helft',
          ],
          answer: 'Ongeveer twee derde gaat eraf, dus veel meer dan de helft',
          why: 'De levensduur daalt met de derde macht: 1,5 × 1,5 × 1,5 is ongeveer 3,4. Er blijft dus minder dan een derde over. Daarom is een as netjes uitlijnen goedkoper dan steeds nieuwe lagers.',
        },
        {
          q: 'Machineonderdelen gaan op verschillende manieren stuk. Vaak kun je het vooraf meten, omdat het onderdeel langzaam slechter wordt. Wat kan een onderdeel op elke leeftijd ineens breken, zonder dat je het ziet aankomen?',
          options: [
            'Vermoeiingsscheur in een as bij een scherpe hoek',
            'Slijtage van een stortgootbekleding door het product',
            'Overbelasting door een plotselinge blokkade',
            'Corrosie van een tankwand in een vochtige ruimte',
          ],
          answer: 'Overbelasting door een plotselinge blokkade',
          why: 'Bij een blokkade krijgt een onderdeel in één klap meer kracht dan het aankan, of het nu nieuw is of oud. Een scheur, slijtage en roest groeien langzaam, dus die kun je onderweg meten.',
        },
        {
          q: 'De papierisolatie in een transformator veroudert ruwweg twee keer zo snel bij elke 6 °C boven 98 °C. Op het heetste punt is het lange tijd 110 °C. Hoe snel veroudert het papier daar, vergeleken met 98 °C?',
          options: [
            'Ongeveer even snel',
            'Ongeveer vier keer zo snel',
            'Ongeveer twee keer zo snel',
            'Ongeveer twaalf keer zo snel',
          ],
          answer: 'Ongeveer vier keer zo snel',
          why: '110 is 12 °C boven 98, dus twee stappen van 6 °C. Het tempo verdubbelt twee keer: 2 × 2 = 4. Verouderd papier herstelt niet, dus een warme zomer met zware belasting kost blijvend levensduur.',
        },
        {
          q: 'Een onderdeel kan op verschillende manieren stukgaan, bijvoorbeeld door slijtage of overbelasting. Waarom doet die manier ertoe als je een onderhoudstaak kiest?',
          options: [
            'Het bepaalt of je het ziet aankomen en of leeftijd telt',
            'Het laat zien welke persoon de storing heeft veroorzaakt',
            'Het bepaalt of de fabrikant de storing moet vergoeden',
            'Het bepaalt hoe snel de storing gerepareerd moet worden',
          ],
          answer: 'Het bepaalt of je het ziet aankomen en of leeftijd telt',
          why: 'Slijtage zie je aankomen: je kunt meten of op tijd vervangen. Een plotselinge overbelasting niet, en een nieuw onderdeel breekt dan net zo goed. Daar helpt alleen het ontwerp of het gebruik veranderen. Hetzelfde onderhoud voor beide werkt dus niet.',
        },
        {
          q: 'Een monteur meldt: “Het lager is kapot, nieuw lager erin.” Wat is de beste vervolgvraag?',
          options: [
            'Welke schade zie je op het lager, en wat zette die in gang?',
            'Hoeveel lagers van dit type liggen er nog op voorraad in het magazijn?',
            'Past een duurder merk lager beter in deze pomp?',
            'Hoe snel kan de pomp weer draaien?',
          ],
          answer: 'Welke schade zie je op het lager, en wat zette die in gang?',
          why: 'Het schadebeeld laat het mechanisme zien en daarmee de oorzaak. Snel vervangen of een duurder lager bestrijdt alleen het symptoom, en de storing komt terug.',
        },
      ],
      practice: [
        {
          q: 'Een lager in een pomp valt uit, en je wilt de drie lagen uit elkaar houden. Welk woord hoort bij elk voorbeeld?',
          kind: 'match',
          pairs: [
            ['Het lager loopt vast', 'Faalwijze'],
            ['De smeerfilm breekt en metaal slijt metaal', 'Faalmechanisme'],
            ['Niemand controleert de smeerronde', 'Grondoorzaak'],
          ],
          why: 'Wat je ziet (vastgelopen) zegt nog niet hoe het kwam. De gebroken smeerfilm vertelt hoe het metaal kapotging, en de vergeten smeerronde waarom. Los je alleen het eerste op met een nieuw lager, dan komt de storing terug.',
        },
        {
          q: 'Machines en leidingen kunnen op allerlei manieren kapotgaan. Bij welke van deze manieren kun je vooraf meten dat het eraan komt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Slijtage van een tandwiel', 'Blikseminslag op een bovenleiding', 'Corrosie van een leiding', 'Een plotselinge blokkade in een machine'],
          answers: ['Slijtage van een tandwiel', 'Corrosie van een leiding'],
          why: 'Slijtage en corrosie nemen stap voor stap materiaal weg, en dat meet je met wanddikte of deeltjes in de olie. Een bliksemslag en een blokkade zijn losse overbelastingen die niets aankondigen.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. Een middenspanningsstreng, één kabelroute van het onderstation een wijk in, had in een maand drie kabelstoringen. Het team stelt voor de hele kabel van 4 km te vervangen.',
        ask: 'Wat vraag je eerst?',
        model: 'Waar zat elke storing precies: in de kabel zelf, in een mof waar twee stukken aan elkaar zitten, of bij een eindsluiting? Hoe zagen de kapotte stukken eruit: vocht, slecht vakwerk, of graafschade, wat een overbelasting van buitenaf is? Zitten alle storingen in moffen van één type of uit één periode, dan vervangen we misschien die moffen in plaats van 4 km kabel.',
        rubric: [
          'Vraagt waar elke storing zat: kabel, mof of eindsluiting',
          'Vraagt naar het mechanisme, aan de hand van de kapotte stukken',
          'Overweegt een gerichte oplossing voordat de hele kabel vervangen wordt',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden het verschil uit tussen een faalwijze, een faalmechanisme en een grondoorzaak.',
      terms: [
        {
          term: 'Faalwijze',
          def: 'De specifieke gebeurtenis die een functionele storing veroorzaakt, zoals een lager dat vastloopt door gebrek aan vet.',
        },
        {
          term: 'Faalmechanisme',
          def: 'Het fysieke proces achter een storing: vermoeiing, slijtage, corrosie, overbelasting of veroudering.',
        },
        {
          term: 'Overbelasting',
          def: 'Eén belasting boven de sterkte van het onderdeel, zoals een blokkade of kortsluiting; kan op elke leeftijd toeslaan.',
        },
        {
          term: 'Vermoeiing',
          def: 'Scheurvorming door herhaalde belasting, ook ruim onder de belasting die het onderdeel in één keer zou breken: een scheur groeit bij elke wisseling een stukje tot het onderdeel breekt.',
        },
        {
          term: 'Corrosie',
          def: 'Chemische aantasting van een materiaal, zoals roest; gaat sneller met vocht, zout en chemicaliën.',
        },
        {
          term: 'Isolatieveroudering',
          def: 'Het langzame sterkteverlies van elektrische isolatie door warmte, vocht en elektrische belasting.',
        },
      ],
    },
    {
      id: 'eng.reliability.weibull',
      gist: 'Een Weibull-fit beschrijft met èta en bèta hoe een onderdeel uitvalt; bèta onder 1, rond 1 of boven 1 vraagt elk een andere strategie.',
      title: 'Storingsdata en Weibull in gewone taal',
      pre: [
        {
          q: 'Van een soort pompafdichting vallen nieuwe exemplaren vaker uit dan exemplaren die al een tijd draaien. Het hoofd onderhoud wil ze elke 6 maanden vervangen om storingen te verminderen. Wat gebeurt er waarschijnlijk?',
          options: [
            'Minder storingen, want nieuwe afdichtingen zijn betrouwbaarder dan oude',
            'Meer storingen, want nieuwe zitten in hun riskantste fase',
            'Evenveel storingen, want zulke uitval is puur toeval',
            'Minder storingen, als je het interval nog korter maakt',
          ],
          answer: 'Meer storingen, want nieuwe zitten in hun riskantste fase',
          why: 'Een afdichting die de eerste maanden overleeft, doet het daarna juist goed. Met elke vervanging begint de riskante beginperiode opnieuw. Zoek liever uit wat er bij montage of opstart misgaat. In een Weibull-analyse zie je dit patroon aan een bèta onder 1.',
        },
      ],
      parts: [
        {
          id: 'data',
          title: 'Levensduurdata',
          teach: [
            'Betrouwbaarheidswerk begint met levensduurdata (time-to-failure data): hoe lang draaide elke unit tot hij uitviel, per faalwijze, de specifieke manier waarop een onderdeel stukgaat? Noteer ook elke suspensie: een unit die om een andere reden is weggehaald of nog draait, zonder storing. Laat je die weg, dan lijkt de levensduur korter dan hij is.\n\nEen Weibull-fit, een curve vernoemd naar de Zweedse ingenieur Waloddi Weibull, maakt van die lijst twee getallen die beschrijven hoe het onderdeel sterft.',
          ],
          why: [
            'Een unit die nog draait, heeft al laten zien dat hij ten minste zo lang meegaat. Telt hij niet mee, dan blijven alleen de vroege storingen over en komt de levensduur te laag uit.',
          ],
          simpler: [
            'Denk aan een hardloopwedstrijd waarvan je de gemiddelde looptijd wilt weten. Tel je alleen wie al over de streep is, dan lijkt de tijd korter dan hij is, want de trage lopers ontbreken. Wie nog onderweg is, vertelt ook iets: die doet er minstens zo lang over.',
          ],
          ask: ['r3'],
        },
        {
          id: 'eta',
          title: 'Èta en bèta',
          teach: [
            'De karakteristieke levensduur, èta, is een leeftijd: op dat moment is 63,2% van de units uitgevallen, welk patroon ook. Èta van 12 maanden op een pompafdichting betekent dat bijna twee op de drie afdichtingen binnen een jaar weg zijn.\n\nDe vormparameter, bèta (β, ook vormfactor genoemd), zegt hoe de faalkans verandert met de leeftijd. De faalkans (failure rate) is de kans dat een unit die nog draait de komende maand of het komende uur uitvalt. Onder 1, rond 1 of boven 1: elk vraagt een andere strategie.',
          ],
          why: [
            'Elk patroon van uitval heeft een schaal in de tijd en een vorm. Èta legt de schaal vast, en dat die leeftijd bij 63,2% hoort, volgt uit de wiskunde van de verdeling zelf. Bèta legt de vorm vast.',
          ],
          simpler: [
            'Neem popcorn in de magnetron. Je kunt vragen na hoeveel tijd het grootste deel is geknald, en hoe het knallen verloopt: veel vroege knallers, een gelijkmatig geknal, of een golf rond een bepaald moment. De tijd is de schaal, het verloop de vorm.',
          ],
          ask: ['r0'],
        },
        {
          id: 'shape',
          title: 'Vroeg, willekeurig of slijtage',
          teach: [
            'Bèta onder 1: vroege uitval, ook wel kindersterfte (infant mortality). De faalkans daalt met de leeftijd. Oorzaken: montagefouten, slechte inbedrijfname (de eerste opstart en controles), productiefouten en schade door onderhoud zelf. Oplossing: beter monteren, uitlijnen (assen in één lijn), smeren en opstarten; vervangen op een vast interval maakt het erger.\n\nBèta rond 1: willekeurige uitval. Een oud onderdeel valt net zo snel uit als een nieuw, dus een vast interval levert niets op. Opties: conditiebewaking (trillingen of olie volgen om uitval aan te zien komen), herontwerp, of doordraaien tot storing.',
            'Bèta boven 1: slijtage. Storingen clusteren rond een leeftijd, dus gepland vervangen kan werken, maar alleen als het cluster smal is. Slijtage en vermoeiing (scheurtjes door herhaalde belasting) geven vaak een bèta van ongeveer 2 tot 4 (een vuistregel uit de praktijk; vermoeiing van kogellagers zit vaak dichter bij 1,5).\n\nDe klassieke luchtvaartstudie van Nowlan en Heap (United Airlines-data, 1978) vond dat maar bij zo’n 6% van de onderdelen uitgesproken slijtage optrad. Neem dat getal niet over voor jouw fabriek; neem de les mee: slijtage is zeldzamer dan mensen denken.',
          ],
          why: [
            'Bij vroege uitval zit de fout in montage of opstart, en wie alles vervangt, zet elk onderdeel opnieuw in die risicovolle fase. Bij willekeurige uitval verandert leeftijd niets aan de kans, dus een vast interval helpt niet.',
            'Slijtage laat de sterkte met de tijd zakken, daarom vallen onderdelen rond een leeftijd uit en kun je op die leeftijd vervangen. Veel onderdelen kennen die geleidelijke achteruitgang niet, en dan wijst de leeftijd niets aan.',
          ],
          simpler: [
            'Denk aan zaailingen in de tuin. De zwakke gaan snel dood, en wie dat overleeft, blijft lang staan. Alles na een week weer uitgraven en vervangen zet de nieuwe in dezelfde gevaarlijke start. Een plant die bij een storm omwaait, doet dat op elke leeftijd.',
            'Bananen in de fruitschaal worden rond een bepaalde leeftijd bruin. Daarop kun je plannen, want de rijping loopt geleidelijk. Maar niet alles werkt zo: een appel kan op elke dag een plek krijgen zonder dat leeftijd het verklaart.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'trust',
          title: 'Hoeveel data is genoeg',
          teach: [
            'Wat je in de praktijk tegenkomt: een fit op vier storingen, of één fit op alle storingen van een tandwielkast. Onder grofweg 5 tot 10 storingen per faalwijze is bèta erg onzeker, en analisten zijn het niet eens over hoeveel data genoeg is.\n\nFaalwijzen mengen is erger: vroege lageruitval plus late tandwielslijtage kan uitkomen op een bèta rond 1 die geen van beide beschrijft. De vraag die een zwakke analyse blootlegt: “Op hoeveel storingen is dit gefit, per faalwijze, en zitten de units die niet uitvielen erin?”',
          ],
          why: [
            'Met weinig punten ligt een curve vrijwel overal doorheen, dus de vorm zegt weinig. Twee patronen door elkaar gemengd middelen elkaar bovendien uit tot een vorm die op geen van beide lijkt.',
          ],
          simpler: [
            'Wie een munt maar kort opgooit en vaker kop ziet, weet nog niets over de munt; pas na veel worpen komt het echte beeld. Gooi je verschillende munten door elkaar, dan beschrijft het gemiddelde geen enkele munt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'De reductoren',
          example: {
            kind: 'worked',
            text: 'Een distributiecentrum heeft 40 identieke reductoren op de transportbanden (tandwielkasten die het hoge motortoerental omzetten in de lage bandsnelheid). In drie jaar vielen er 14 uit. Een eerste Weibull-fit op alleen die 14 gaf bèta = 1,1: de 26 die nooit uitvielen, waren weggelaten. De conclusie: “Willekeurige uitval, dus laten draaien tot ze stukgaan.”\n\nDe reliability engineer leest de werkorders van de 14 uitgevallen reductoren en vindt twee soorten storingen: lageruitval, meestal binnen vier maanden na een revisie (een complete opknapbeurt), en tandslijtage bij reductoren ouder dan zes jaar.\n\nDe engineer splitst de data per faalwijze en voegt de 26 die nooit uitvielen toe als suspensies. De lageruitval geeft nu een bèta onder 1, vroege uitval, dus kijkt de engineer naar de revisie: uitlijnen, lagers monteren, smeermiddel en opstartcontrole. De tandslijtage geeft een bèta boven 1, slijtage, dus olieanalyse (olie testen op metaaldeeltjes) of gepland vervangen rond de leeftijd waarop de slijtage begint. Eén fit op gemengde faalwijzen verborg twee oplosbare problemen.',
            split: 'De reliability engineer',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Bèta is 0,8 op die afdichtingen. Vaker wisselen betekent gewoon meer vroege uitval.”',
      recall: [
        {
          q: 'Een leverancier zegt: “Onze afdichtingen hebben een karakteristieke levensduur van 20.000 uur, dus daar kun je op rekenen.” In de kleine letters staat dat dan 63% is uitgevallen. Hoe lees je die 20.000 uur?',
          options: [
            'Als een middelpunt: de helft van de afdichtingen draait dan nog',
            'Als een minimum: eerder hoort er geen afdichting uit te vallen',
            'Als een late leeftijd: de meeste afdichtingen zijn dan al kapot',
            'Als een begin: vanaf dan vallen de eerste afdichtingen uit',
          ],
          answer: 'Als een late leeftijd: de meeste afdichtingen zijn dan al kapot',
          hint: 'Stel dat je honderd van deze afdichtingen hebt. Hoeveel draaien er nog na 20.000 uur?',
          why: 'Bij 20.000 uur is bijna twee op de drie al kapot. Plan je daarop, dan heb je vooral storingen. Vraag naar de leeftijd waarop pas 10% is uitgevallen (de B10). De karakteristieke levensduur heet in een Weibull-analyse èta.',
        },
        {
          q: 'Uit de storingen van een onderdeel bereken je het getal bèta. Onder 1 vallen vooral nieuwe onderdelen uit; bij 1 maakt de leeftijd niet uit. Jij komt op 3,5. Wat betekent dat voor dit onderdeel?',
          options: [
            'Leeftijd speelt geen rol, dus op tijd vervangen helpt niet',
            'De meeste vallen uit in de eerste weken na het monteren',
            'Vooral oude vallen uit, dus op tijd vervangen kan werken',
            'Er zijn te weinig storingen om iets over de leeftijd te zeggen',
          ],
          answer: 'Vooral oude vallen uit, dus op tijd vervangen kan werken',
          why: 'Ruim boven 1 stijgt de kans op uitval met de leeftijd, zoals bij slijtage. De storingen zitten dan dicht bij elkaar rond één leeftijd. Vervang je vlak daarvoor, dan voorkom je de meeste. Bij bèta 1 zou vervangen op leeftijd niets opleveren.',
        },
        {
          q: 'Een compressor valt uit door kleppen, afdichtingen of de motor. Je gooit al die storingen op één hoop en ziet geen verband met de leeftijd. Wat doe je voordat je onderhoud kiest?',
          options: [
            'Accepteren dat de compressor willekeurig uitvalt',
            'Een ingewikkelder rekenmodel op de hele hoop loslaten',
            'Eerst nog vijf jaar aan storingen verzamelen',
            'De storingen per soort splitsen en apart bekijken',
          ],
          answer: 'De storingen per soort splitsen en apart bekijken',
          why: 'Kleppen kunnen slijten terwijl afdichtingen juist vroeg uitvallen. Op één hoop middelt dat uit en lijkt het toeval. Per soort zie je wel een patroon, en elke soort vraagt zijn eigen onderhoud.',
        },
        {
          q: 'Je berekent hoe lang een onderdeel meegaat. Van de vijftig zijn er tien kapotgegaan; de andere veertig draaien nog. Waarom neem je die veertig ook mee in de berekening?',
          options: [
            'Anders lijkt het onderdeel korter mee te gaan dan het doet',
            'Dan komt de levensduur wat lager en dus veiliger uit',
            'Anders klopt het aantal in de onderhoudssoftware niet meer',
            'Zij laten zien welke onderdelen er binnenkort uitvallen',
          ],
          answer: 'Anders lijkt het onderdeel korter mee te gaan dan het doet',
          why: 'Kijk je alleen naar de tien, dan tel je juist de zwakste. De veertig die nog draaien hebben laten zien dat ze langer meegaan, ook al weet je niet hoeveel langer. In een Weibull-analyse heten ze suspensies.',
        },
        {
          q: 'Je onderzoekt of een onderdeel door slijtage uitvalt. Je hebt maar acht storingen. De berekening wijst op slijtage. Wat is een eerlijke conclusie?',
          options: [
            'Het lijkt op slijtage, maar acht storingen is weinig bewijs',
            'Het is slijtage, dus kies nu een vast moment om te vervangen',
            'Voeg andere soorten storingen toe, dan is het betrouwbaarder',
            'Met minder dan honderd storingen zegt de berekening niets',
          ],
          answer: 'Het lijkt op slijtage, maar acht storingen is weinig bewijs',
          why: 'Met acht storingen kan één toevallige uitschieter de uitkomst flink veranderen. Zeg dus wat je ziet én hoe weinig erachter zit. Een vast vervangmoment is te vroeg, maar niets zeggen gooit nuttige informatie weg.',
        },
      ],
      practice: [
        {
          q: 'Het getal bèta laat zien hoe de kans op uitval verandert als een onderdeel ouder wordt. Onder 1 daalt die kans, boven 1 stijgt ze. Zet deze soorten uitval van de laagste bèta naar de hoogste.',
          kind: 'order',
          items: ['Vroege uitval door montagefouten', 'Willekeurige uitval, zoals door blikseminslag', 'Uitval door slijtage'],
          why: 'Montagefouten laten zich vroeg zien, dus wie dat overleeft loopt minder kans: bèta onder 1. Een blikseminslag kiest geen leeftijd: rond 1. Bij slijtage wordt de kans elk jaar groter: boven 1. Alleen dan helpt vervangen op leeftijd.',
        },
        {
          q: 'Het getal bèta laat zien hoe de kans op uitval verandert als een onderdeel ouder wordt. Onder 1 daalt die kans, boven 1 stijgt ze. Welke aanpak past bij welke waarde?',
          kind: 'match',
          pairs: [
            ['Bèta van 0,7', 'Beter monteren en opstarten'],
            ['Bèta van 1,0', 'De conditie meten, of laten draaien tot het stukgaat'],
            ['Bèta van 3,0', 'Op een vaste leeftijd vervangen'],
          ],
          why: 'Bij 0,7 gaat het vroeg mis, dus zoek je bij montage en opstart. Bij 1,0 is een nieuw onderdeel niet beter dan een oud, dus kijk je naar de conditie. Bij 3,0 komt de uitval met de jaren, en kun je hem voor zijn.',
        },
      ],
      situation: {
        scene: 'Je bent bij een voedingsmiddelenfabriek. De onderhoudschef stelt voor om alle 60 motorlagers van de transportbanden elk halfjaar te vervangen, “want ze blijven kapotgaan”. De plantmanager vraagt wat jij ervan vindt.',
        ask: 'Wat vraag je voordat je ermee instemt?',
        model: 'Wanneer gaan ze stuk: weken na een lagerwissel, of na lange tijd draaien? Kunnen we de storingen uitsplitsen per faalwijze, zoals smering, vervuiling en montageschade? Als veel lagers kort na vervanging uitvallen, zit het probleem in hoe we ze monteren en smeren, en maakt vaker wisselen het erger. Gaan ze pas na lange tijd stuk en ligt dat moment dicht bij elkaar, dan kan een vast interval of trillingsmeting lonen: een sensor die lagerschade weken van tevoren oppikt.',
        rubric: [
          'Vraagt wanneer in de levensduur van het lager de storingen optreden',
          'Vraagt de storingen per faalwijze uit te splitsen',
          'Wijst erop dat vaker vervangen vroege uitval erger maakt',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit wat bèta onder, rond en boven 1 betekent voor hoe je een onderdeel onderhoudt.',
      terms: [
        {
          term: 'Faalkans',
          def: 'De kans dat een unit die nog draait het komende uur of de komende maand uitvalt; die kan dalen, gelijk blijven of stijgen met de leeftijd.',
        },
        {
          term: 'Suspensie',
          def: 'Een unit die om een andere reden is weggehaald of nog draait zonder storing; telt nog steeds mee als data.',
        },
        {
          term: 'Karakteristieke levensduur',
          def: 'Èta in een Weibull-fit: de leeftijd waarop 63,2% van de units is uitgevallen.',
        },
        {
          term: 'Vormparameter',
          def: 'Bèta in een Weibull-fit: onder 1 daalt de faalkans met de leeftijd, rond 1 blijft hij gelijk, boven 1 stijgt hij.',
        },
        {
          term: 'Vroege uitval',
          def: 'Storingen kort na montage of onderhoud, door productiefouten, montage- of onderhoudsfouten, met een dalende faalkans (bèta onder 1); ook wel kindersterfte.',
        },
        {
          term: 'Slijtage',
          def: 'Storingen die rond een leeftijd clusteren, met een stijgende faalkans (bèta boven 1); alleen hier kan vast vervangen helpen. Als faalmechanisme: materiaal dat door gebruik wegslijt.',
        },
      ],
    },
    {
      id: 'eng.reliability.rca',
      gist: 'Een grondoorzaakanalyse bewaart eerst het bewijs en zoekt dan de fysieke, menselijke en latente oorzaak; de latente oplossen stopt de storing op vergelijkbare assets.',
      title: 'Grondoorzaakanalyse van storingen',
      pre: [
        {
          q: 'Een lager in een tandwielkast viel dit jaar voor de derde keer uit. Elke keer vervingen de monteurs het lager en sloten ze de werkorder af met “lager defect”. Wat ontbreekt er?',
          options: [
            'Een groter lager van een sterker en duurder type',
            'Een snellere reparatie van het lager bij de volgende storing',
            'Een nieuwe leverancier voor de complete kast',
            'Een analyse waarom het lager blijft uitvallen',
          ],
          answer: 'Een analyse waarom het lager blijft uitvallen',
          why: 'Het onderdeel vervangen lost het symptoom op. Een herhaalstoring betekent dat de oorzaak er nog is, en alleen een analyse van waarom het faalt, voorkomt de vierde.',
        },
      ],
      parts: [
        {
          id: 'triggers',
          title: 'Wanneer analyseer je',
          teach: [
            'Een grondoorzaakanalyse van een storing (root cause failure analysis, RCFA) is een gestructureerde zoektocht naar waarom een asset uitviel, met als doel dat het niet weer gebeurt. Spreek triggers af: elk veiligheidsvoorval, elke storing boven een afgesproken bedrag (zeg €10.000), elke stop van de bottleneck (de traagste stap van de lijn) boven vier uur, elke herhaalstoring.\n\nZonder triggers analyseert een site alles oppervlakkig of niets. Hulpmiddelen zijn 5 keer waarom (steeds “waarom?” vragen tot je bij de oorzaak bent) en het visgraatdiagram (oorzaken per categorie op een rij).',
          ],
          why: [
            'Een analyse kost tijd en aandacht, en die zijn beperkt. Vooraf afgesproken triggers richten de inzet op de storingen waar het leren het meeste oplevert, in plaats van op wat toevallig opvalt.',
          ],
          simpler: [
            'Denk aan de controle van onkostendeclaraties. Niemand kijkt elke bon na. Je spreekt af dat alles boven een bepaald bedrag, en elke verdachte herhaling, wordt nagekeken. Zo gaat de aandacht naar waar het ertoe doet en niet naar wat toevallig opvalt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'evidence',
          title: 'Het bewijs bewaren',
          teach: [
            'Bewaar het bewijs: het kapotte onderdeel is je beste getuige. Fotografeer het voordat het in de schrootbak belandt op zijn plek, bewaar alle stukken, markeer hoe ze zaten, neem een oliemonster en sla de trenddata en het log van de besturing op.\n\nEen breukvlak schoonmaken of het oude lager weggooien wist het verhaal uit. Veel sites hebben een quarantainebak in de werkplaats waar kapotte delen, met een label, wachten tot de analyse klaar is.',
          ],
          why: [
            'Het breukvlak en de plek eromheen laten zien hoe het onderdeel faalde, maar alleen zolang ze onaangeraakt zijn. Schoonmaken of weggooien wist die sporen, en dan blijft alleen een verhaal van horen zeggen over.',
          ],
          simpler: [
            'Valt een vaas en veeg je de scherven meteen op, dan kun je niet meer zien hoe de vaas brak. Laat je alles liggen en maak je foto’s, dan vertellen de scherven zelf het verhaal.',
          ],
          ask: ['r4'],
        },
        {
          id: 'read',
          title: 'Het onderdeel lezen',
          teach: [
            'Lees het onderdeel. Vermoeiing laat rustlijnen (beach marks) achter: gebogen lijnen op een glad vlak, en een ruwe restbreuk. Eén overbelasting geeft een ruw, korrelig of getordeerd vlak over het hele breukvlak. Slijtage geeft gepolijste of gegroefde banen; corrosie putjes en roest.\n\nLagers vertellen meer. Een spallingbaan die naar één kant verschoven is, wijst op een uitlijnfout. Riffels (fluting), een wasbordpatroon van groefjes, wijzen op elektrische stroom door het lager, vaak bij motoren aan een frequentieregelaar.',
          ],
          why: [
            'Elk mechanisme beschadigt het metaal op een eigen manier. Een scheur die langzaam groeit, polijst het vlak, terwijl een plotselinge breuk een ruw vlak achterlaat. Daardoor lees je aan het vlak af wat er gebeurde.',
          ],
          simpler: [
            'Op het strand zie je aan voetsporen of iemand rende of rustig liep, en of die iets zwaars droeg. Zo vertelt het breukvlak van een onderdeel wat het onderdeel overkwam, zodra je weet waar je op moet letten.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levels',
          title: 'Fysiek, menselijk, latent',
          model: { id: 'eng.reliability.rca.levels', after: 0 },
          teach: [
            'PROACT, van adviesbureau Reliability Center, onderscheidt drie niveaus. De fysieke oorzaak (physical root) is het mechanisme, zoals een vermoeiingsscheur bij de spiebaan. De menselijke oorzaak (human root) is een beslissing of handeling, zoals een koppeling monteren zonder uit te lijnen. De latente oorzaak (latent root) is het systeem dat het toeliet: geen uitlijngereedschap, geen standaard, druk om snel op te starten.\n\nDe fysieke oorzaak oplossen vervangt een onderdeel. De latente oorzaak oplossen stopt de storing op elke vergelijkbare asset. Een menselijke oorzaak is een beslissing om te begrijpen, geen schuldige.',
            'Sluit de kring: elke actie krijgt een eigenaar en een datum, en na zes tot twaalf maanden kijk je of de storing terugkwam.\n\nTypische fouten: een RCFA-formulier na elke storing, als papierwerk; analyses die stoppen bij “bedieningsfout”; acties die alleen “opnieuw trainen” zeggen. Teams verschillen in hoeveel analyses ze doen, maar de meesten vinden enkele diepe analyses beter dan veel oppervlakkige. De scherpe vraag: “Welke latente oorzaak hebben we opgelost, en op hoeveel vergelijkbare assets?”',
          ],
          why: [
            'Achter elke handeling zit een systeem dat die handeling mogelijk of waarschijnlijk maakte. Pas als dat systeem verandert, verdwijnt de oorzaak voor alle vergelijkbare assets en niet alleen voor dit onderdeel.',
            'Een actie zonder eigenaar en datum blijft liggen, want niemand voelt zich verantwoordelijk. Pas een controle achteraf laat zien of de oorzaak echt weg is of alleen even uit beeld.',
          ],
          simpler: [
            'Een kamerplant hangt slap. Fysiek: de aarde is kurkdroog. Menselijk: niemand gaf water. Systeem: er hangt geen rooster en geen herinnering, dus de plant hangt bij de volgende vakantie weer slap. Alleen water geven lost het dan niet blijvend op.',
            'Na een reparatie van het dak wacht je op de volgende storm om te zien of het nog lekt. Zonder die controle weet je alleen dat er gewerkt is, niet dat het probleem weg is. Daarom krijgt elke afspraak een naam en een datum.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'case',
          title: 'De extrudertandwielkast',
          example: {
            kind: 'faded',
            text: 'Bij een kunststoffabriek is het lager op de ingaande as van de extrudertandwielkast (de kast die het hoge motortoerental omzet in het lage toerental van de schroef) in tien maanden drie keer uitgevallen. Elke storing legde de extruder 14 uur stil, à €1.500 marge per uur: samen €63.000.\n\nHet laatste lager toont spalling in een baan aan één kant van de buitenring. De motor is elf maanden geleden door een aannemer vervangen; op de werkorder staat “koppeling teruggeplaatst”, zonder uitlijnrapport. De site heeft geen laseruitlijnapparaat; aannemers lijnen assen uit met een liniaal.',
            ask: 'Wat zijn de fysieke, menselijke en latente oorzaak, en wat doe je?',
            reveal: 'Fysieke oorzaak: vermoeiingsspalling door de extra belasting van een uitlijnfout. Menselijke oorzaak: de koppeling is gemonteerd zonder precisie-uitlijning. Latente oorzaak: geen uitlijnstandaard, geen gereedschap en geen acceptatiecontrole voor aannemers.\n\nActies: lijn de tandwielkast nu met een laser uit en leg de waarden vast; schrijf een uitlijnstandaard met een tolerantie, en maak het uitlijnrapport een voorwaarde om een motor- of koppelingsklus af te sluiten; koop of huur een laserapparaat. Controleer daarna de andere aandrijvingen die dezelfde aannemer monteerde, en kijk over twaalf maanden opnieuw.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Bewaar dat lager, gooi het niet weg. Ik wil de loopbaan zien voordat iemand zegt wat de oorzaak was.”',
      recall: [
        {
          q: 'Een pomp valt voor de derde keer dit jaar uit, met dezelfde schade. Elke keer kost dat € 2.000 en een uur, en de lijn loopt door. De onderhoudschef wil hem weer repareren. Wanneer onderzoek je de grondoorzaak?',
          options: [
            'Nu, want de reparatie haalt de oorzaak blijkbaar niet weg',
            'Later, als één storing de fabriek echt veel geld kost',
            'Later, als de lijn door de pomp stil komt te staan',
            'Later, als de pomp nog eens uitvalt: nu kan het nog toeval zijn',
          ],
          answer: 'Nu, want de reparatie haalt de oorzaak blijkbaar niet weg',
          why: 'Drie keer dezelfde schade is geen toeval meer: de vierde komt ook. Daarom zet je een herhaalstoring apart op de lijst met redenen voor onderzoek, naast veiligheid, hoge kosten en lange stilstand. Eén van die redenen is genoeg, ook als elke storing los bekeken klein is.',
        },
        {
          q: 'PROACT, een methode voor oorzakenanalyse, kent drie soorten oorzaken. Een monteur plaatst een nieuwe afdichting maar spoelt de leiding niet door, waarna vuil de afdichting beschadigt. Wat voor oorzaak is het overgeslagen doorspoelen?',
          options: [
            'Een fysieke oorzaak: het faalmechanisme zelf',
            'Een menselijke oorzaak: een handeling of beslissing',
            'Een latente oorzaak: het systeem erachter dat het toeliet',
            'Geen oorzaak maar een symptoom',
          ],
          answer: 'Een menselijke oorzaak: een handeling of beslissing',
          why: 'Een stap overslaan is een handeling van iemand. De fysieke oorzaak is de beschadigde afdichting; de latente oorzaak is wat het mogelijk maakte, zoals geen checklist of geen tijd om door te spoelen.',
        },
        {
          q: 'Een frequentieregelaar regelt het toerental van een motor door de spanning razendsnel te schakelen. In een lager van die motor zit een wasbordpatroon van fijne groefjes. Waar wijst dat op?',
          options: [
            'Er is veel te veel vet in het lager geperst',
            'Het lager is nieuw en nog aan het inlopen',
            'Er loopt elektrische stroom door het lager',
            'Er is water in het vet van het lager gekomen',
          ],
          answer: 'Er loopt elektrische stroom door het lager',
          why: 'Door het snelle schakelen zoekt een beetje stroom een weg door het lager. Elk vonkje smelt een puntje metaal weg, en samen geven ze dat wasbordpatroon (fluting). Een nieuw lager alleen helpt niet; een geïsoleerd lager of een aardingsring op de as wel.',
        },
        {
          q: 'Een fabriek zocht vorig jaar uit waardoor haar storingen kwamen. De meeste onderzoeken eindigden met “bedieningsfout” en de actie “opnieuw trainen”. Wat zegt dat over die onderzoeken?',
          options: [
            'Ze waren grondig, want meestal is een mens de laatste oorzaak',
            'Ze hadden vaker een fout van de bediening moeten zoeken',
            'Ze hadden vooral meer bewijs van de bediener nodig',
            'Ze vroegen niet door naar wat die fout mogelijk maakte',
          ],
          answer: 'Ze vroegen niet door naar wat die fout mogelijk maakte',
          why: 'Iemand maakt een fout om een reden: haast, een onduidelijke knop, geen checklist. Die reden heet de latente oorzaak. Blijft ze bestaan, dan maakt de volgende dezelfde fout, ook na een training.',
        },
        {
          q: 'Na een storing ligt het kapotte lager nog in de schrootbak naast de machine. De analyse begint morgen. Wat doe je nu?',
          options: [
            'Het lager schoonmaken, zodat het breukvlak beter te zien is',
            'Het lager labelen, fotograferen en het logboek veiligstellen',
            'Het lager weggooien en een nieuw lager monteren',
            'De werkorder lezen is genoeg, want het lager vertelt weinig',
          ],
          answer: 'Het lager labelen, fotograferen en het logboek veiligstellen',
          why: 'Aan het lager kun je zien hoe het stukging: groefjes, roest, verkleuring. Morgen kan het bij het oud ijzer liggen, en poetsen veegt de sporen weg. Het logboek laat zien wat er vlak daarvoor gebeurde, zoals een hoge temperatuur.',
        },
        {
          q: 'Een lager is stuk en je gaat uitzoeken waarom. In welke volgorde werk je?',
          kind: 'order',
          items: [
            'Bewaar het kapotte onderdeel en de gegevens van de storing',
            'Lees op dat bewaarde onderdeel af welke schade het toont',
            'Zoek vanuit die schade de oorzaak: in het onderdeel, de handeling en de organisatie',
            'Spreek per oorzaak een actie af, met eigenaar en datum',
          ],
          why: 'Gooit iemand het lager weg, dan valt er niets meer af te lezen. Zonder de schade te bekijken is een oorzaak een gok. Zoek door tot achter de handeling: waarom kon iemand het lager verkeerd monteren? Een actie zonder die oorzaak pakt misschien het verkeerde aan.',
        },
      ],
      practice: [
        {
          q: 'Een lager ging stuk. Een oorzaak kan fysiek zijn (wat er met het materiaal gebeurde), menselijk (wat iemand deed) of latent (wat er in de organisatie ontbrak). Wat voor oorzaak is elk van deze?',
          kind: 'match',
          pairs: [
            ['Het vet hield het metaal niet meer uit elkaar, dus het sleet', 'Fysieke oorzaak'],
            ['De monteur vulde het vet aan op gevoel', 'Menselijke oorzaak'],
            ['Er is geen gereedschap en niemand controleert de smeerronde', 'Latente oorzaak'],
          ],
          why: 'Pak vooral de latente oorzaak aan. Een nieuw lager lost het fysieke op tot de volgende keer, en een gesprek met de monteur helpt alleen bij hem. Met goed gereedschap en een controle gaat het bij iedereen goed.',
        },
      ],
      situation: {
        scene: 'Je bent bij een voedingsmiddelenfabriek. Na een slechte maand wil de plantmanager een grondoorzaakanalyse op elke storing, zo’n 60 per maand, uit te voeren door de twee reliability engineers van de site.',
        ask: 'Wat stel je in plaats daarvan voor?',
        model: 'Zestig per maand worden zestig formulieren en geen echte oorzaken. Kunnen we triggers afspreken: elk veiligheidsvoorval, elke storing boven een afgesproken bedrag, bottleneckstops boven vier uur en elke herhaalstoring? Dat geeft er misschien vier tot zes per maand, en die doen we goed: bewijs bewaard, fysieke, menselijke en latente oorzaak, acties met een eigenaar, en na zes maanden een controle. De ploegen doen bij de rest een korte 5 keer waarom.',
        rubric: [
          'Stelt duidelijke triggers voor in plaats van elke storing te analyseren',
          'Vraagt om diepgang: bewijs, latente oorzaken en acties met een eigenaar',
          'Neemt een controle op dat de storing niet terugkwam',
        ],
      },
      sayIt: 'Leg een onderhoudschef in 60 seconden uit waarom “bedieningsfout” geen grondoorzaak is, met de fysieke, menselijke en latente oorzaak.',
      terms: [
        {
          term: 'Grondoorzaakanalyse van een storing',
          def: 'Een gestructureerde zoektocht naar waarom een asset uitviel, met als doel dat het niet weer gebeurt. Kort: RCFA.',
        },
        {
          term: 'Rustlijnen',
          def: 'Gebogen lijnen op het gladde deel van een vermoeiingsbreuk, die uitwaaieren vanaf het startpunt van de scheur; elke lijn markeert een fase in de groei.',
        },
        {
          term: 'Fysieke oorzaak',
          def: 'Het fysieke mechanisme van een storing, zoals een vermoeiingsscheur bij een spiebaan.',
        },
        {
          term: 'Menselijke oorzaak',
          def: 'De beslissing of handeling die de storing in gang zette, zoals een koppeling monteren zonder uit te lijnen.',
        },
        {
          term: 'Latente oorzaak',
          def: 'Het systeem achter een menselijke oorzaak, zoals een ontbrekende standaard, gereedschap of controle, waardoor de storing elders terugkomt.',
        },
      ],
    },
    {
      id: 'eng.reliability.lifedata',
      gist: 'Op een Weibull-plot krijgt elke storing een mediaanrang en passen suspensies die aan; rapporteer bèta met zijn betrouwbaarheidsinterval en beslis op een B-levensduur, niet èta.',
      title: 'Zelf een Weibull fitten',
      pre: [
        {
          q: 'Een Weibull-fit op zes afdichtingsstoringen geeft een vorm (bèta) van 2,4. Hoe zeker weet je dat de afdichtingen slijten, met een faalkans die stijgt met de leeftijd?',
          options: [
            'Heel zeker, want 2,4 ligt al ruim boven 1',
            'Niet erg: bij zes storingen is de marge op bèta groot',
            'Geen idee: zes storingen zeggen niets',
            'Volledig zeker, als de R² van de fit boven 0,95 uitkomt',
          ],
          answer: 'Niet erg: bij zes storingen is de marge op bèta groot',
          why: 'Zes storingen geven een ruwe schatting. Het betrouwbaarheidsinterval op bèta kan makkelijk tot in de buurt van 1 reiken, waar uitval willekeurig is; slijtage is dus waarschijnlijk, maar niet bewezen.',
        },
      ],
      parts: [
        {
          id: 'plot',
          title: 'De Weibull-plot',
          teach: [
            'Een Weibull-plot begint met de faalleeftijden, gesorteerd van kort naar lang. Elke storing krijgt een mediaanrang (median rank): de beste schatting van het deel van de units dat op die leeftijd is uitgevallen. Software rekent dat uit; de eerste van vijf storingen krijgt ongeveer 13%.\n\nOp Weibull-papier zijn de assen zo geschaald dat een Weibull een rechte lijn is. De helling is bèta; de leeftijd waar de lijn 63,2% kruist, is èta.',
            'Suspensies, units die nog draaien of zonder storing zijn weggehaald, veranderen de rangen: ze duwen de rangen van latere storingen omlaag. Handmethoden passen de rangen aan (methode van Johnson); de meeste software gebruikt maximum likelihood (MLE), die de bèta en èta zoekt waarbij de waargenomen data het meest waarschijnlijk zijn.\n\nBij kleine steekproeven kiezen analisten vaak rangregressie, bij veel data MLE, een gangbare vuistregel. Ze discussiëren erover; vraag welke methode is gebruikt.',
          ],
          why: [
            'Een rechte lijn is het makkelijkst te beoordelen. Door de assen te schalen wordt het Weibull-verband zo’n lijn, en dan lees je de twee getallen direct af uit de helling en uit een vaste doorsnijding.',
            'Een unit zonder storing laat zien dat de levensduur minstens zo lang is, maar niet hoe lang. De rangen en de fit houden daar rekening mee, zodat wie het overleeft niet uit beeld raakt.',
          ],
          simpler: [
            'Denk aan een tekenraster dat met opzet is uitgerekt, zodat een gebogen lijn recht uitkomt. Dan zie je meteen de helling en lees je af waar de lijn een vaste stand passeert. Zo werkt Weibull-papier voor storingen.',
            'Een tomatenkweker wil weten hoe lang planten nodig hebben om te rijpen. Planten die nog groen zijn, horen toch bij die gegevens: ze tonen dat rijpen langer duurt dan hun leeftijd tot nu toe. Software zoekt de waarden waarbij alles wat je zag het meest waarschijnlijk is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'blife',
          title: 'De B-levensduur',
          teach: [
            'Voor besluiten is een B-levensduur vaak nuttiger dan èta. De B10-levensduur is de leeftijd waarop 10% van de units is uitgevallen. Bij èta 20.000 uur en bèta 2 ligt hij rond 6.500 uur, ongeveer een derde van èta.\n\nLagerfabrikanten geven de L10-levensduur op dezelfde manier. Gebruik een B-levensduur voor een vervangleeftijd of een garantie, niet èta: op èta zijn al bijna twee op de drie units weg.',
          ],
          why: [
            'Een garantie of vervangleeftijd moet de eerste uitvallers beschermen, en die zitten ver vóór de gemiddelde leeftijd. Een percentiel als B10 kijkt naar dat vroege deel van de verdeling.',
          ],
          simpler: [
            'Een horlogefabrikant die garantie geeft, wil weten wanneer de vroege klachten komen, niet wanneer het grootste deel van de horloges stukgaat. De fabrikant kijkt dus naar het vroege uiteinde van de levensduur en kiest de garantietermijn daarop.',
          ],
          ask: ['r1'],
        },
        {
          id: 'interval',
          title: 'Onzekerheid en knikken',
          teach: [
            'Elke fit heeft onzekerheid, uitgedrukt in een betrouwbaarheidsinterval (confidence interval): het bereik waarin de echte waarde waarschijnlijk ligt. Bij vijf storingen kan een gefitte bèta van 2 net zo goed ergens tussen ongeveer 1 en 4 liggen. Rapporteer bèta met zijn interval.\n\nKromme plots zijn een waarschuwing. Punten die aan het begin afbuigen, kunnen wijzen op een storingsvrije beginperiode, met een Weibull met drie parameters (three-parameter Weibull), of op gemengde faalwijzen. Een knik, twee rechte lijnen, betekent twee faalwijzen. Repareer de data voordat je een ingewikkelder model pakt.',
          ],
          why: [
            'Met weinig data geeft elke steekproef een iets ander beeld. Een interval laat zien hoe ver de echte waarde redelijkerwijs kan afwijken. Een knik betekent dat twee groepen met elk een eigen vorm door elkaar zitten.',
          ],
          simpler: [
            'Een opiniepeiling onder een kleine groep geeft een uitkomst met een grote foutmarge: de echte uitkomst kan er ver naast liggen. Daarom hoort er een marge bij. Mengt de peiling heel verschillende groepen, dan beschrijft het gemiddelde geen enkele groep.',
          ],
          ask: ['r3'],
        },
        {
          id: 'system',
          title: 'Onderdeel of systeem',
          teach: [
            'Weibull beschrijft de levensduur van één onderdeel dat door een nieuw wordt vervangen. Een hele machine die steeds weer gerepareerd wordt, is een repareerbaar systeem (repairable system): kijk dan of de tijd tussen storingen in kalendertijd korter of langer wordt.\n\nEen Crow-AMSAA-plot zet het cumulatieve aantal storingen tegen de cumulatieve tijd op log-log-assen: een helling onder 1 betekent verbetering, boven 1 verslechtering. Hij beantwoordt “werkt ons betrouwbaarheidsprogramma?”. De scherpe vraag: “Is dit een onderdeellevensduur of een systeemtrend, en wat is het interval op bèta?”',
          ],
          why: [
            'Een vervangen onderdeel begint opnieuw, dus de levensduur vertelt alles. Een repareerbaar systeem blijft bestaan, dus de vraag is of de storingen met de tijd vaker of minder vaak komen.',
          ],
          simpler: [
            'Bij een cv-ketel die telkens weer wordt gerepareerd, vraag je niet hoe lang een onderdeel meegaat. Je vraagt of de ketel steeds vaker of juist minder vaak een monteur nodig heeft. Dat is een trend van het hele apparaat.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'case',
          title: 'De afdichtingen',
          example: {
            kind: 'faded',
            text: 'Acht identieke pompen bij een waterzuivering. De mechanische afdichtingen faalden na 2.100, 3.400, 4.000, 5.200 en 6.300 draaiuren; drie pompen draaien op 6.500 uur nog op hun eerste afdichting (suspensies).\n\nEen MLE-fit geeft bèta ongeveer 2,3 en èta ongeveer 6.900 uur, met een 90%-betrouwbaarheidsinterval op bèta van ongeveer 1,2 tot 4,1. De onderhoudsleider wil elke afdichting op 6.000 uur vervangen, “net onder èta”.',
            ask: 'Waar ligt de B10-levensduur ongeveer, hoeveel afdichtingen vallen vóór 6.000 uur uit, en is gepland vervangen gerechtvaardigd?',
            reveal: 'De B10 ligt rond 2.600 uur: dan is één afdichting op de tien al weg. Op 6.000 uur is ongeveer de helft van de afdichtingen uitgevallen, dus de geplande wissel komt voor de meeste te laat. Vervangen op 6.000 uur voorkomt weinig.\n\nHet interval op bèta reikt tot 1,2, dus slijtage is waarschijnlijk maar niet bewezen. Splits vóór het besluit de storingen per faalwijze, kijk of vroege storingen na een revisie kwamen, en vergelijk de kosten van een geplande wissel met een lekcontrole die een afdichting vangt die begint te zweten.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Bèta 2,3 op vijf storingen? Laat me eerst het interval zien, dan pas een vervanginterval.”',
      recall: [
        {
          q: 'Je zet per leeftijd uit welk deel van de onderdelen kapot is. Op Weibull-papier wordt dat een rechte lijn. Bèta zegt hoe dicht storingen bijeen zitten, èta is een leeftijd waarop de meeste kapot zijn. Waar lees je ze af?',
          options: [
            'Bèta bij 63,2% kapot, èta aan hoe steil de lijn loopt',
            'Bèta aan hoe steil de lijn loopt, èta bij 63,2% kapot',
            'Bèta aan hoe steil de lijn loopt, èta bij 10% kapot',
            'Bèta bij 10% kapot, èta aan hoe steil de lijn loopt',
          ],
          answer: 'Bèta aan hoe steil de lijn loopt, èta bij 63,2% kapot',
          why: 'Een steile lijn betekent dat alles kort na elkaar kapotgaat: een hoge bèta. Èta is per afspraak de leeftijd waarop 63,2% kapot is. Bij 10% lees je de B10 af, en die gebruik je bijvoorbeeld voor een garantie.',
        },
        {
          q: 'Een fabrikant kiest de garantietermijn van een pomp. Èta is de leeftijd waarop zo’n 63% van de pompen is uitgevallen, B10 de leeftijd waarop 10% dat is. Waarom past B10 hier beter?',
          options: [
            'Èta is bij weinig data te onzeker om iets mee te doen',
            'Op èta is het meeste al weg; B10 toont de eerste uitvallers',
            'Een B-levensduur hoeft niet gefit te worden en is dus goedkoper',
            'De B10 valt meestal later dan èta en maakt de garantie mooier',
          ],
          answer: 'Op èta is het meeste al weg; B10 toont de eerste uitvallers',
          why: 'Bij een garantie op èta zou je bijna twee op de drie pompen moeten vergoeden. Met B10 is dat ongeveer één op de tien, en dat kun je begroten. Voor een veiligheidsonderdeel kies je een nog vroegere leeftijd, zoals B1.',
        },
        {
          q: 'Je telt van een groep compressoren alle storingen bij elkaar op en zet dat totaal uit tegen de tijd (een Crow-AMSAA-plot). Komen storingen in een vast tempo, dan is de helling 1. Jij vindt 1,4. Wat zegt dat?',
          hint: 'Het totaal groeit hier sneller dan de tijd. Wat betekent dat voor de tijd tussen twee storingen?',
          options: [
            'De storingen volgen elkaar steeds sneller op',
            'Eén onderdeel in de compressoren slijt langzaam',
            'De aanpak om storingen te verminderen werkt goed',
            'Er zijn te weinig storingen om iets te zeggen',
          ],
          answer: 'De storingen volgen elkaar steeds sneller op',
          why: 'Boven 1 groeit het aantal storingen sneller dan de tijd, dus er zit steeds minder tijd tussen. Onder 1 zou het beter gaan. De plot gaat over de hele groep. Welk onderdeel het veroorzaakt, moet je nog uitzoeken.',
        },
        {
          q: 'Op Weibull-papier zet je uit op welke leeftijd onderdelen kapotgingen. Slijten ze op dezelfde manier, dan krijg je één rechte lijn. Jij ziet twee rechte stukken met een knik ertussen. Wat doe je eerst?',
          options: [
            'Een model kiezen met een kromme lijn die beter past',
            'De vroege punten weglaten, want die lijken uitschieters',
            'Nog een jaar storingen verzamelen voor een rechtere lijn',
            'Per storing nagaan wat er stukging, en ze zo splitsen',
          ],
          answer: 'Per storing nagaan wat er stukging, en ze zo splitsen',
          why: 'Een knik wijst op twee manieren van kapotgaan, bijvoorbeeld een montagefout bij jonge onderdelen en slijtage bij oude. Elke groep heeft een eigen aanpak nodig. Een krom model kan passen als er één oorzaak is, maar verbergt hier juist het verschil. Meer data maakt de knik alleen duidelijker.',
        },
        {
          q: 'Een fabriek wil uit storingen afleiden op welke leeftijd ze afdichtingen het best vervangt. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Verzamel leeftijden van kapotte én nog werkende afdichtingen',
            'Bereken daaruit welk deel er op elke leeftijd uitvalt',
            'Kijk hoe onzeker die berekening is',
            'Kies met die onzekerheid erbij een leeftijd om te vervangen',
          ],
          why: 'Neem ook afdichtingen mee die nog werken, anders lijkt de levensduur te kort. Uit die leeftijden bereken je het verloop (de Weibull-analyse). Bij weinig storingen is dat onzeker, en dan kies je liever een vroegere leeftijd.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek houdt bij na hoeveel uur haar pompen uitvallen, om te voorspellen hoe het met de rest gaat. Wat betekent elk woord uit die analyse?',
          kind: 'match',
          pairs: [
            ['Mediaanrang', 'Het geschatte deel van de pompen dat op een bepaalde leeftijd is uitgevallen'],
            ['Suspensie', 'Een pomp die nog draait of zonder storing is weggehaald'],
            ['Betrouwbaarheidsinterval', 'Het bereik waarin de echte waarde waarschijnlijk ligt'],
            ['Crow-AMSAA-plot', 'Een grafiek die laat zien of storingen vaker of minder vaak komen'],
          ],
          why: 'De mediaanrang zegt hoe hoog je elke storing in de grafiek zet. Pompen die nog draaien tellen mee: laat je ze weg, dan lijken je pompen slechter dan ze zijn. Een breed interval waarschuwt voor te weinig gegevens. De laatste grafiek gebruik je voor machines die je repareert en die opnieuw uitvallen.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. Een analist presenteert een Weibull-fit op 60 storingen van distributietransformatoren uit een park van 9.000, en voorspelt een golf van storingen binnen tien jaar. Finance wil het vervangingsbudget met 40% verhogen.',
        ask: 'Wat vraag je voordat het budget verschuift?',
        model: 'Hoe zijn de 8.940 transformatoren die niet uitvielen meegenomen: zitten ze erin als suspensies, met hun echte leeftijd? Zijn de faalwijzen gemengd, bijvoorbeeld blikseminslag en overbelasting samen met isolatieveroudering? Wat is het betrouwbaarheidsinterval op bèta en èta? En is het echt leeftijd, of een bepaald type, een partij of een belastingsniveau? Drijft één type het, dan richten we ons op dat type in plaats van het hele park.',
        rubric: [
          'Vraagt hoe de units die het overleefden zijn meegenomen',
          'Vraagt of de faalwijzen zijn gesplitst',
          'Vraagt naar de onzekerheid en naar type- of partij-effecten',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit waarom een Weibull-uitkomst zijn betrouwbaarheidsinterval en zijn suspensies nodig heeft voordat hij een budget mag sturen.',
      terms: [
        {
          term: 'Mediaanrang',
          def: 'Het geschatte deel van de units dat is uitgevallen op de leeftijd van de i-de storing; Bernard: (i − 0,3) ÷ (n + 0,4).',
        },
        {
          term: 'B10-levensduur',
          def: 'De leeftijd waarop naar verwachting 10% van de units is uitgevallen.',
        },
        {
          term: 'Betrouwbaarheidsinterval',
          def: 'Het bereik waarin de echte waarde waarschijnlijk ligt, gegeven hoeveel data je hebt.',
        },
        {
          term: 'Repareerbaar systeem',
          def: 'Een asset die steeds weer gerepareerd wordt in plaats van vervangen, zoals een hele compressor.',
        },
        {
          term: 'Crow-AMSAA-plot',
          def: 'Cumulatieve storingen tegen cumulatieve tijd op log-log-assen; een helling onder 1 betekent verbetering, boven 1 verslechtering.',
        },
      ],
    },
    // Topic: FMEA en kritikaliteit
    {
      id: 'eng.reliability.criticality',
      gist: 'Een kritikaliteitsranking geeft focus en telt pas als hij verandert wat mensen doen; het productiegevolg hangt af van redundantie, buffer en bottleneck.',
      title: 'Kritikaliteit: waar richt je je op',
      pre: [
        {
          q: 'Welke asset komt in een kritikaliteitsanalyse (een rangschikking van machines naar hoeveel pijn hun uitval doet) waarschijnlijk als meest kritiek uit de bus?',
          options: [
            'De machine met de meeste storingen in het afgelopen jaar',
            'De oudste machine op de hele site, gebouwd in 1987',
            'De duurste machine op de site om nieuw te kopen',
            'De bottleneck zonder reserve en zonder buffer erachter',
          ],
          answer: 'De bottleneck zonder reserve en zonder buffer erachter',
          why: 'Kritikaliteit gaat over het gevolg van een storing. De bottleneck is de traagste stap, die de output van de lijn bepaalt; zonder reserve en zonder buffer (voorraad die de volgende stap laat doorlopen) legt zijn uitval de hele site stil.',
        },
      ],
      parts: [
        {
          id: 'ranking',
          title: 'Wat is kritikaliteit',
          teach: [
            'Een kritikaliteitsanalyse rangschikt assets naar wat er gebeurt als ze uitvallen, gecombineerd met hoe waarschijnlijk uitval is. Kritikaliteit is die combinatie: hoe zwaar de uitval van deze machine weegt. Gescoorde gevolgen zijn meestal veiligheid, milieu, productie, kwaliteit en kosten.\n\nHet doel is focus. De ranking bepaalt welke assets een gedetailleerde onderhoudsanalyse, conditiebewaking (slijtage meten terwijl de asset draait), kritieke reservedelen en de snelste respons krijgen. Een bruikbare ranking zet maar een klein deel in de hoogste klasse, vaak A genoemd; 10 tot 20% is een gangbare vuistregel.',
          ],
          why: [
            'Zonder rangschikking krijgt elke machine dezelfde zorg, en dat spreidt tijd en geld te dun. Gevolg en kans combineren brengt de weinige machines bovenaan waar een storing echt pijn doet.',
          ],
          simpler: [
            'Op de spoedeisende hulp krijgt niet iedereen tegelijk een arts. Wie de ergste gevolgen kan hebben, gaat voor, ook al zat die niet het langst in de wachtkamer. Zo komt schaarse aandacht waar het ertoe doet. Een ranking van machines doet hetzelfde.',
          ],
          ask: ['r3'],
        },
        {
          id: 'matrix',
          title: 'De risicomatrix',
          model: { id: 'eng.reliability.criticality.matrix', after: 0 },
          teach: [
            'De meeste sites gebruiken een risicomatrix: een raster met het gevolg op de ene as en de kans op de andere. Scoor het gevolg per categorie van 1 tot 5, de kans van 1 tot 5, en vermenigvuldig: gevolg 5 en kans 2 geeft 10 van de 25.\n\nVeel sites nemen de hoogste categoriescore als gevolg, niet de som, zodat drie lichte effecten nooit boven één serieus veiligheidsrisico uitkomen. De praktijk verschilt, en risicospecialisten discussiëren of je scores überhaupt mag vermenigvuldigen; vraag hoe de site het doet.',
          ],
          why: [
            'Gevolg en kans zeggen elk iets anders over risico, en vermenigvuldigen brengt ze op één schaal. De hoogste score als gevolg te nemen, voorkomt dat veel kleine effecten één groot gevolg overstemmen.',
          ],
          simpler: [
            'Denk aan de kleurcode van een weerwaarschuwing. Een bui is bijna zeker maar onschuldig; een zware storm is zeldzaam maar gevaarlijk. De kleur combineert hoe waarschijnlijk en hoe erg, zodat je niet alleen naar kans of alleen naar schade kijkt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'process',
          title: 'Het gevolg voor de productie',
          teach: [
            'Het productiegevolg hangt af van het proces, niet van de machine. Vraag drie dingen. Is er redundantie: een reserve- of parallelle unit die het overneemt? Is er een buffer, voorraad tussen twee stappen die de volgende stap laat doordraaien, en hoe lang houdt die het uit? Is het de bottleneck, de traagste stap die de output van de hele lijn bepaalt?\n\nEen menger met vier uur buffer erachter is minder kritiek dan een vuller zonder buffer. Een ranking vanuit de assetlijst, zonder procesblik, zit hier naast.',
            'Redundantie is zelden compleet. Een gemeenschappelijke oorzaak (common cause), zoals één voeding of één koelcircuit voor beide units, kan de reserve tegelijk uitschakelen. En een reserve die niemand test, start misschien niet.\n\nTypische fouten in de analyse zelf: iedereen scoort de eigen machine als kritiek, een commissie gokt scores zonder data, en de ranking wordt nooit bijgewerkt als de lijn verandert. Kalibreer met een ankerasset: één machine die iedereen A vindt en één duidelijke C, als eerste gescoord, zodat de rest daartegen wordt beoordeeld.',
          ],
          why: [
            'Of een storing de output raakt, hangt af van wat eromheen staat. Een reserve, voorraad na de stap of een langzamere stap vangt het verlies op; zonder die vangnetten werkt de storing direct door.',
            'Een reserve helpt alleen als ze onafhankelijk van de hoofdunit kan falen, en dat bepalen gedeelde onderdelen en testen. Een ankerasset geeft iedereen hetzelfde meetpunt, zodat scores vergelijkbaar worden.',
          ],
          simpler: [
            'Een regenton achter de kraan laat het sproeien doorgaan als de kraan even dichtgaat. Een reserve-aansluiting kan het overnemen. Zonder ton of reserve stopt het water meteen als de kraan stokt. Wat eromheen staat, bepaalt dus hoe erg een uitval is.',
            'Lampen die aan dezelfde stekkerdoos hangen, lijken elkaars reserve. Valt de stekkerdoos uit, dan gaan ze samen uit. En een reservelamp die je nooit aanzet, brandt misschien niet als je haar nodig hebt.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'act',
          title: 'De ranking in gebruik',
          teach: [
            'De vraag die een zwakke ranking blootlegt: “Als dit vannacht uitvalt, wat gebeurt er dan precies, en hoe lang duurt het voordat het pijn doet?” Vraag daarna wie eigenaar is van de ranking en wanneer hij voor het laatst is bijgewerkt.\n\nEen ranking telt pas als hij verandert wat mensen doen. A-assets krijgen een reservedelencheck, een meetronde en een responstijd; C-assets mogen draaien tot ze stukgaan. Krijgen A en C hetzelfde preventieve onderhoud, dan was de ranking papierwerk.',
          ],
          why: [
            'Een ranking die niets verandert, kost tijd en levert niets op. Pas als de volgorde bepaalt wie reservedelen, metingen en snelle hulp krijgt, werkt ze door in het onderhoud.',
          ],
          simpler: [
            'Een griepprik krijgen alleen mensen voor wie griep gevaarlijk is. Kreeg iedereen dezelfde zorg, dan was het onderscheid zinloos. Zo hoort een ranking de zorg te verdelen: wie bovenaan staat, krijgt extra, wie onderaan staat gewoon niets bijzonders.',
          ],
          ask: ['r4'],
        },
        {
          id: 'case',
          title: 'De frisdrankfabriek',
          example: {
            kind: 'worked',
            text: 'Een frisdrankfabriek hield een kritikaliteitsworkshop over 350 assets. Uitkomst: 210 in klasse A, “kritiek”. Dat is 60%, dus er is geen echte ranking, en het plan van de onderhoudsmanager om alle 210 maandelijks op trillingen te meten zou het budget veel te dun uitsmeren. De reliability engineer scoort opnieuw met een procesblik.\n\nBij het herscoren in de frisdrankfabriek blijft de vuller A: dat is de bottleneck zonder reserve en hij legt de site stil. De parallelle etiketteermachines zakken, want één kan de volle lijnsnelheid aan. De persluchtcompressor zakt voor productie, want er staat een reserve-unit naast, maar het team voegt een test toe dat de reserve start. De palletwikkelaar (die folie om volle pallets wikkelt) heeft een handmatige noodoplossing en zakt naar C.\n\nDe vuller en de wikkelaar worden de ankerassets om de rest tegen te scoren. Na het herscoren zijn 42 assets A, 12%, en die krijgen maandelijkse trillingsmetingen; de C-assets draaien tot ze stukgaan.',
            split: 'Bij het herscoren',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Als alles kritiek is, is niets kritiek. Welke drie machines leggen de site stil?”',
      recall: [
        {
          q: 'Je geeft een extruder een score voor de gevolgen van een storing. De ploegleider zegt: “Een 5, want dan staat de hele site stil.” Een logboek bewaart alle stops, met de stilstand van de lijn. Hoe stel je de score het best vast?',
          options: [
            'Zoek in het logboek op hoe vaak de extruder de afgelopen twaalf maanden stopte',
            'Houd de 5 aan, want de ploegleider draait deze lijn al heel wat jaren',
            'Zoek in het logboek op hoe lang de lijn stilstond als de extruder stopte',
            'Laat iedereen in de zaal een score geven en neem daarvan het gemiddelde',
          ],
          answer: 'Zoek in het logboek op hoe lang de lijn stilstond als de extruder stopte',
          hint: 'Vraag je af wat zou laten zien of de ploegleider gelijk heeft.',
          why: 'De score gaat over het gevolg, en dat is hoe lang de lijn echt stilstond. Hoe vaak de extruder stopte is iets anders: dat is de kans. Ervaring en meningen zijn waardevol, maar hier heb je metingen om ze aan te toetsen.',
        },
        {
          q: 'In een kritikaliteitsanalyse krijgt een asset een gevolgscore per categorie, zoals veiligheid, milieu en productie. Waarom nemen veel sites de hoogste van die scores en niet de som?',
          options: [
            'Zodat de scores sneller klaar zijn en minder discussie geven',
            'Zodat lichte effecten één zwaar veiligheidsrisico niet verslaan',
            'Omdat de risicomatrix dat zo voorschrijft',
            'Zodat productiescores zwaarder tellen dan de scores voor veiligheid',
          ],
          answer: 'Zodat lichte effecten één zwaar veiligheidsrisico niet verslaan',
          why: 'Stel: veiligheid scoort 5 en vier andere punten scoren 1. Een andere machine scoort overal 2. Tel je op, dan lijkt die bijna even erg, terwijl daar niemand gewond raakt. Met de hoogste score blijft het ergste gevolg de doorslag geven.',
        },
        {
          q: 'Je geeft machines een score voor hoe erg het voor de productie is als ze uitvallen. Twee gelijke machines draaien naast elkaar, en één kan al het werk aan. Wat doet dat met hun score?',
          options: [
            'Die verdubbelt, want er kunnen nu twee machines uitvallen',
            'Die blijft gelijk, want de machines zelf veranderen niet',
            'Die daalt, want bij een storing draait de productie door',
            'Die vervalt, want je kunt een tweetal niet samen scoren',
          ],
          answer: 'Die daalt, want bij een storing draait de productie door',
          why: 'Valt er één uit, dan draait de andere door en merkt de productie niets. Het gevolg van een storing is dus klein. Let wel op dingen die ze delen, zoals stroom of koelwater: valt dat uit, dan staan ze allebei stil.',
        },
        {
          q: 'Een workshop verdeelt de machines in klassen A, B en C, met A als belangrijkste. 75% van alles komt in A. Wat is het grootste probleem?',
          options: [
            'Je ziet niet meer welke machines eerst moeten',
            'Er zijn te weinig machines in klasse C',
            'De scores voor kans en gevolg zijn te laag',
            'De fabriek heeft meer monteurs voor de machines nodig',
          ],
          answer: 'Je ziet niet meer welke machines eerst moeten',
          why: 'Een indeling helpt je kiezen: welke machine krijgt de monteur, het reservedeel en het geld eerst? Als driekwart voorrang heeft, heeft niets voorrang. Leg de lat hoger, bijvoorbeeld tot 10 à 20% in A valt.',
        },
        {
          q: 'Een fabriek deelt haar machines in op hoe erg het is als ze uitvallen. De meest kritieke staan in klasse A. Wat krijgen die machines, als de fabriek de indeling echt gebruikt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Gebruik tot ze stukgaan, zonder onderhoud',
            'Een controle op reservedelen',
            'Een vaste meetronde',
            'Een snelle responstijd bij storing',
          ],
          answers: ['Een controle op reservedelen', 'Een vaste meetronde', 'Een snelle responstijd bij storing'],
          why: 'De ranking is er om tijd en geld te richten. Valt een A-machine uit, dan doet dat veel pijn, dus wil je haar slijtage volgen, delen klaar hebben liggen en snel een monteur sturen. Laten draaien tot ze stukgaat past bij machines waar een storing weinig kost.',
        },
        {
          q: 'Een ranking noemt een compressor “kritiek”, zonder uitleg. Welke vraag legt bloot of dat klopt?',
          options: [
            'Hoe oud is de compressor, en wanneer is hij gekocht en door wie geleverd?',
            'Wat gebeurt er als hij vannacht uitvalt, en hoe snel doet het pijn?',
            'Hoeveel kost een nieuwe compressor van dit type, en wat is de levertijd?',
            'Welke afdeling heeft de compressor aangevraagd, en in welk jaar?',
          ],
          answer: 'Wat gebeurt er als hij vannacht uitvalt, en hoe snel doet het pijn?',
          why: 'Kritiek is een machine als haar uitval veel pijn doet, en dat hoor je met deze vraag. Is er een reserve, een voorraadje of een andere route, dan valt het mee. Leeftijd en prijs zeggen niets over wat er morgenochtend stilstaat.',
        },
      ],
      practice: [
        {
          q: 'Je beoordeelt hoe erg het is voor de productie als een machine uitvalt. Wat betekent elk begrip daarbij?',
          kind: 'match',
          pairs: [
            ['Redundantie', 'Een reserve- of parallelle unit die het overneemt'],
            ['Buffer', 'Voorraad tussen twee stappen die de volgende laat doorlopen'],
            ['Bottleneck', 'De traagste stap, die de output van de lijn bepaalt'],
            ['Ankerasset', 'Een machine waar iedereen het over eens is, eerst gescoord'],
          ],
          why: 'Een reserve of een buffer verzacht een storing, een bottleneck maakt haar erger: wat je daar verliest haal je niet meer in. De ankerasset score je eerst, zodat je de andere machines ermee kunt vergelijken.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. Het team rangschikt middenspanningsruimtes (de kleine stations die een wijk voeden) voor een inspectieprogramma en heeft elk station dezelfde score gegeven, “want ze voeden allemaal klanten”.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we het gevolg scoren op hoeveel klanten een station voedt en of er kritieke klanten aan hangen, zoals een ziekenhuis? Zit het station in een ring, een kabellus die we kunnen omschakelen zodat het van de andere kant wordt gevoed, en hoe lang duurt dat vergeleken met een station zonder ring? Hoe snel is een ploeg ter plaatse? Dan krijgen we een ranking die zegt waar we eerst moeten inspecteren.',
        rubric: [
          'Stelt voor het gevolg te scoren op klanten en kritieke aansluitingen',
          'Vraagt naar redundantie, zoals omschakelen in een ring',
          'Neemt hersteltijd of aanrijtijd mee',
        ],
      },
      sayIt: 'Leg een onderhoudsteam in 60 seconden uit waarom een kritikaliteitsranking met 60% in klasse A niets oplevert.',
      terms: [
        {
          term: 'Kritikaliteit',
          def: 'Hoe zwaar de uitval van een asset weegt: gevolg gecombineerd met kans.',
        },
        {
          term: 'Risicomatrix',
          def: 'Raster dat gevolg tegen kans zet, meestal elk van 1 tot 5, om risico’s te rangschikken.',
        },
        {
          term: 'Redundantie',
          def: 'Een reserve- of parallelle unit die het overneemt als er één uitvalt, waardoor het gevolg kleiner wordt.',
        },
        {
          term: 'Buffer',
          def: 'Een kleine voorraad tussen twee stappen, zodat de ene stap door kan als de andere stilstaat.',
        },
        {
          term: 'Bottleneck',
          def: 'De langzaamste stap, die de output van de hele lijn bepaalt. Ook constraint of knelpunt.',
        },
        {
          term: 'Ankerasset',
          def: 'Een asset waar iedereen het over eens is, als eerste gescoord, zodat de andere scores daartegen worden gekalibreerd.',
        },
      ],
    },
    {
      id: 'eng.reliability.fmeca',
      gist: 'Een FMECA zet per onderdeel faalwijzen met effect en oorzaak op een rij en voegt kritikaliteit toe; ga meestal omlaag tot de onderhoudbare eenheid.',
      title: 'FMEA en FMECA op installaties',
      pre: [
        {
          q: 'In een machine-FMEA, een tabel van hoe elk deel van een machine kan falen en wat er dan gebeurt, schrijft het team voor een transportbandaandrijving als enige regel: “motor defect”. Wat is daar mis mee?',
          hint: 'Stel dat jij met deze regel een onderhoudstaak moet kiezen. Wat weet je dan nog niet?',
          options: [
            'Niets: de faalwijze staat erin en de oorzaak komt later',
            'Motoren horen in een proces-FMEA, niet in een machine-FMEA',
            'Er staat geen onderdeel, mechanisme of oorzaak, dus geen taak',
            'Hij moet eerst gescoord worden voordat hij in de tabel mag staan',
          ],
          answer: 'Er staat geen onderdeel, mechanisme of oorzaak, dus geen taak',
          why: '“Motor defect” kan een lager, een wikkeling, een aansluitkast of een ventilator zijn. Elk heeft een eigen oorzaak en een eigen taak, dus de regel moet worden opgesplitst tot er een taak uit volgt.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'FMEA en FMECA',
          teach: [
            'Een machine-FMEA (equipment FMEA, failure mode and effects analysis) deelt een asset op in onderdelen of functies en zet per onderdeel de faalwijzen, hun effecten, oorzaken en huidige beheersmaatregelen op een rij. Een FMECA voegt per faalwijze een kritikaliteitsscore toe, zodat het team ziet welke faalwijzen het zwaarst wegen.\n\nIEC 60812 (2018) is de internationale norm voor FMEA en FMECA. Een machine-FMEA is de kern van RCM (reliability-centred maintenance). Een proces- of ontwerp-FMEA kijkt naar een product of werkwijze vóór de lancering; deze les gaat over draaiende installaties.',
          ],
          why: [
            'Een tabel dwingt je per onderdeel te kijken hoe het kan falen, in plaats van over de machine in het algemeen te praten. De kritikaliteitsscore sorteert die lijst op wat het zwaarst weegt.',
          ],
          simpler: [
            'Voor een kampeertocht loop je per onderdeel na wat kan misgaan: de tent lekt, het gasstel brandt niet. Bij elk punt schrijf je op wat dat betekent en hoe je het merkt. Daarna zie je welke punten de tocht echt zouden verpesten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'columns',
          title: 'De kolommen',
          teach: [
            'De kolommen: onderdeel of functie, faalwijze, faaleffect (failure effect), faaloorzaak (failure cause), hoe je het ontdekt en de huidige taak. Schrijf het faaleffect als een verhaal dat een operator herkent: “lijn stopt binnen twee minuten, alarm op het scherm, 40 flessen op de vloer.”\n\nSplits het effect in lokaal (wat er bij het onderdeel gebeurt) en eindeffect (wat er met de lijn, veiligheid en milieu gebeurt). Het effect bepaalt het gevolg; de faaloorzaak bepaalt de kans en wijst naar de taak.',
          ],
          why: [
            'Elke kolom beantwoordt een andere vraag: wat faalt, wat merk je ervan, waarom, en wat doe je eraan. Een effect als herkenbaar verhaal maakt voor operators en managers meteen duidelijk hoe erg het is.',
          ],
          simpler: [
            'Wie een lekkage meldt, zegt niet “leiding defect” maar: het water komt uit de muur bij de badkamer en het plafond beneden wordt nat. Zo’n verhaal laat meteen zien hoe ernstig het is en waar je moet zoeken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scoring',
          title: 'Scoren',
          model: { id: 'eng.reliability.fmeca.scoring', after: 0 },
          teach: [
            'Het scoren verschilt. Veel fabrieken scoren ernst, kans op optreden en detectie van 1 tot 10 en vermenigvuldigen die tot een RPN, het risicoprioriteitsgetal. Het automotive-handboek van AIAG-VDA (2019) verving de RPN door Action Priority, die eerst naar de ernst kijkt.\n\nVoor installaties scoren veel sites gevolg en kans liever op hun eigen kritikaliteitsmatrix, zodat de FMECA en de assetranking dezelfde taal spreken. Welke methode ook: controleer dat een faalwijze met hoge ernst nooit wegvalt achter een laag totaal.',
          ],
          why: [
            'Een score haalt de discussie weg over wat belangrijk voelt. Vermenigvuldigen kan een ernstige maar zeldzame faalwijze verbergen achter een laag product, daarom kijken nieuwere methoden eerst naar de ernst.',
          ],
          simpler: [
            'Het jaargemiddelde van de temperatuur klinkt veilig, maar een nacht met strenge vorst kan de hele bloesem doden. Daarom kijk je naar het ergste moment apart en niet alleen naar het totaal.',
          ],
          ask: ['r5'],
        },
        {
          id: 'depth',
          title: 'Detailniveau en onderhoud',
          teach: [
            'Kies het juiste detailniveau. Te grof, “machine defect”, geeft geen taak; te fijn, elke bout, geeft 2.000 regels die niemand leest. Ga omlaag tot de onderhoudbare eenheid (maintainable item), waar je een taak zou plannen of een reservedeel op voorraad zou leggen.\n\nEen centrifugaalpomp eindigt meestal met een paar dozijn faalwijzen. Niet elke faalwijze heeft een taak nodig: een goedkope, veilige storing mag doorlopen. Gebruik de storingshistorie, de ervaring van de monteurs en de gegevens van de fabrikant; een sjabloon van een andere site is een begin, geen antwoord.',
            'Typische fouten: de FMEA wordt één keer geschreven voor de inbedrijfname en dan opgeborgen; hij wordt gekopieerd voor een andere operationele context (operating context); niemand van onderhoud of productie zat erbij; bij de oorzaak staat “slijtage” zonder te zeggen wat er slijt en waarom.\n\nEen levende FMECA wordt bijgewerkt na elke belangrijke storing die er nog niet in stond. De scherpe vraag: “Welke regel in deze FMECA leidde tot welke taak in het onderhoudsplan, en welke storingen van vorig jaar staan er niet in?”',
          ],
          why: [
            'Een taak plan je op een onderdeel dat je kunt vervangen of controleren. Kijk je grover, dan is er geen taak; kijk je fijner, dan verdrinkt de lijst in regels die niets veranderen.',
            'Installaties en gebruik veranderen, en onverwachte storingen laten zien wat het model miste. Een FMECA die niet wordt bijgewerkt, beschrijft een machine die er niet meer is.',
          ],
          simpler: [
            'Op een wereldkaart vind je het station niet, en op een kaart met elke steen zie je de route niet. De schaal waarop je kunt besluiten waar je afslaat, is de goede.',
            'Een oud telefoonboek bevat nog mensen die verhuisd zijn en mist alle nieuwe. Pas als je elk nieuw nummer bijschrijft, blijft het bruikbaar.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'case',
          title: 'De vacuümpomp',
          example: {
            kind: 'worked',
            text: 'Een verpakkingslijn gebruikt een schottenvacuümpomp (rotary vane pump) om folie vast te houden. Het team schrijft drie FMECA-regels en scoort elk op de 1-tot-5-matrix van de site, gevolg × kans.\n\nSchotten slijten: het vacuüm zakt langzaam, de lijn gaat trager; gevolg 3, kans 4 (zo’n elke 18 maanden): score 12. Taak: maandelijks vacuüm aflezen, schotten wisselen bij de afgesproken grens.\n\nUitlaatfilter raakt verstopt: de pomp wordt te heet en valt binnen uren uit; gevolg 4, kans 5: score 20. Taak: een drukmeter van €150 over het filter en een wekelijkse controle.\n\nMotorlager loopt vast: plotselinge stop; gevolg 5, kans 2: score 10. Taak: in de trillingsronde.\n\nHet filter krijgt de eerste actie; het had nog helemaal geen taak.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Als er bij oorzaak alleen ‘slijtage’ staat, zijn we nog niet klaar. Slijtage van wat, waardoor?”',
      recall: [
        {
          q: 'In een FMEA krijgt elke faalwijze een score voor ernst, voor kans en voor detectie (laag is makkelijk te zien). Die drie vermenigvuldig je tot de RPN. Een sensor gaat één faalwijze vroeg vangen. Wat gebeurt er met die regel?',
          options: [
            'De RPN daalt, omdat de ernstscore van de faalwijze mee daalt',
            'De RPN daalt via de detectiescore; de ernst blijft gelijk',
            'De RPN blijft gelijk, want een sensor verandert de oorzaak, niet de score',
            'De RPN stijgt, omdat de sensor een extra onderdeel toevoegt dat kan falen',
          ],
          answer: 'De RPN daalt via de detectiescore; de ernst blijft gelijk',
          why: 'Een sensor maakt de faalwijze makkelijker te detecteren, dus de detectiescore daalt en de RPN mee. Wat de storing doet als hij optreedt, de ernst, verandert niet.',
        },
        {
          q: 'Een FMEA is een tabel met de manieren waarop een machine kan falen en wat er dan gebeurt. Wat voegt een FMECA daaraan toe?',
          hint: 'Let op de extra letter C. Wat wil je kunnen doen met een tabel van tachtig regels?',
          options: [
            'Een score voor hoe zwaar elke manier telt',
            'Een schatting van de kosten per machine',
            'Een lijst van de reservedelen van de machine',
            'Een weekplanning voor de monteurs',
          ],
          answer: 'Een score voor hoe zwaar elke manier telt',
          why: 'De C staat voor criticality. Een tabel heeft al snel tientallen regels, en je kunt ze niet allemaal tegelijk aanpakken. Met een score zet je de zwaarste bovenaan en begin je daar.',
        },
        {
          q: 'Je maakt een tabel van hoe een machine kan falen (een FMEA), om er onderhoud bij te kiezen. Je kunt een regel schrijven voor de hele machine, of voor elk boutje. Tot hoe ver splits je?',
          options: [
            'Tot de losse bouten, ringen en afdichtingen van de machine',
            'Tot de machine als geheel, dan blijft de tabel lekker kort',
            'Tot de delen die het afgelopen jaar zijn uitgevallen',
            'Tot het deel dat je controleert, vervangt of op voorraad legt',
          ],
          answer: 'Tot het deel dat je controleert, vervangt of op voorraad legt',
          why: 'Je vult de tabel in om te weten wat je moet doen. Bij “de machine” weet je dat niet, en bij elk boutje krijg je honderden regels waar niemand iets mee doet. Kijk je alleen naar vorig jaar, dan mis je wat nog kan komen.',
        },
        {
          q: 'Een team schreef 32 manieren op waarop een pomp kan falen. Voor maar een klein deel daarvan staat een taak in het onderhoudsplan. Wat is een goede reactie?',
          options: [
            'Voor de hele lijst een preventieve taak schrijven, dan is niets onbeheerd',
            'Per manier bewust kiezen, want soms mag de pomp uitvallen',
            'De regels zonder taak schrappen, want die horen er niet in',
            'Wachten tot er storingen komen en daarna taken toevoegen',
          ],
          answer: 'Per manier bewust kiezen, want soms mag de pomp uitvallen',
          why: 'Sommige storingen zijn goedkoop en ongevaarlijk; daar is niets doen een prima keuze. Schrijf die keuze wel op. Dan weet je later dat het geen vergeten regel was, en kun je hem herzien als de gevolgen veranderen.',
        },
        {
          q: 'Een FMECA is een tabel over hoe delen van een machine kunnen falen. Wat staat er in elke kolom?',
          kind: 'match',
          pairs: [
            ['Faalwijze', 'Hoe het onderdeel faalt'],
            ['Faaleffect', 'Wat er met de lijn, veiligheid en milieu gebeurt'],
            ['Faaloorzaak', 'Waarom het gebeurt, en dat wijst naar de taak'],
          ],
          why: 'De drie kolommen leiden samen naar een taak. Het effect zegt hoe erg het is en dus of je iets doet. De oorzaak zegt wat je dan doet: een lager dat vastloopt door te weinig vet vraagt om smeren.',
        },
        {
          q: 'Een fabriek schrijft op hoe een pomp kan falen en geeft elke regel een score. Ze gebruikt dezelfde scoretabel waarmee ze eerder haar machines naar belang rangschikte. Waarom is dat handig?',
          options: [
            'Een score betekent dan in beide lijsten hetzelfde',
            'De norm schrijft voor dat je die tabel gebruikt',
            'De scores worden zo nauwkeuriger dan met drie cijfers',
            'De machines komen dan op ongeveer gelijke scores uit',
          ],
          answer: 'Een score betekent dan in beide lijsten hetzelfde',
          why: 'Een 4 voor productie betekent dan overal evenveel stilstand. Zo kun je een regel van de pomp eerlijk vergelijken met een andere machine en het geld naar het zwaarste risico sturen. Een norm als IEC 60812 laat de scoretabel vrij.',
        },
      ],
      practice: [
        {
          q: 'Een FMEA is een tabel met hoe een machine kan falen, waardoor, en wat er dan gebeurt. Welke fouten komen vaak voor als een team zo’n tabel maakt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De tabel wordt na een belangrijke storing bijgewerkt',
            'De tabel is gekopieerd van een machine die ander werk doet',
            'Niemand van onderhoud of productie zat erbij',
            'Bij de oorzaak staat “slijtage” zonder te zeggen wat er slijt',
            'De regels gaan tot het deel waar je onderhoud aan doet',
          ],
          answers: [
            'De tabel is gekopieerd van een machine die ander werk doet',
            'Niemand van onderhoud of productie zat erbij',
            'Bij de oorzaak staat “slijtage” zonder te zeggen wat er slijt',
          ],
          why: 'Een pomp met schoon water slijt anders dan een pomp met zand, dus een kopie klopt niet. Monteurs en operators weten wat er echt misgaat. En bij “slijtage” weet je nog niet wat je moet doen. Bijwerken en genoeg detail zijn juist goed.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder die 400 ringkabelschakelaars (RMU’s) van een nieuw type gaat plaatsen: compacte middenspanningsinstallaties in wijkstations. De leverancier biedt zijn eigen FMEA aan, en het team wil die zo overnemen.',
        ask: 'Wat vraag je voordat je hem overneemt?',
        model: 'Is hij geschreven voor onze operationele context: vochtige compacte stations, hoe vaak wij schakelen, onze monteurs en ons net? Welke effecten dekt hij op klanten, op het net en op de veiligheid van monteurs, bijvoorbeeld een interne boog? Kunnen we hem toetsen aan onze storingsdata van het vorige type? Ik wil twee van onze monteurs en iemand van de bedrijfsvoering hem samen met de leverancier laten doorlopen vóór de uitrol.',
        rubric: [
          'Vraagt of de FMEA past bij de eigen operationele context van de netbeheerder',
          'Vraagt naar effecten op klanten, net en veiligheid van monteurs',
          'Stelt een review voor met eigen data en mensen uit het veld',
        ],
      },
      sayIt: 'Leg een assetmanager in 60 seconden uit wat een FMECA op een installatie is en hoe die aansluit op het onderhoudsplan.',
      terms: [
        {
          term: 'Machine-FMEA',
          def: 'Een tabel per asset met van elk onderdeel de faalwijzen, effecten, oorzaken en huidige beheersmaatregelen.',
        },
        {
          term: 'FMECA',
          def: 'Een FMEA met een kritikaliteitsscore per faalwijze, zodat de faalwijzen te rangschikken zijn.',
        },
        {
          term: 'Faaleffect',
          def: 'Wat er gebeurt als een faalwijze optreedt, bij het onderdeel zelf en voor de lijn, veiligheid en milieu.',
        },
        {
          term: 'Faaloorzaak',
          def: 'Waarom een faalwijze optreedt, zoals te weinig vet of een scheve as; die wijst naar de taak.',
        },
        {
          term: 'Onderhoudbare eenheid',
          def: 'Het niveau van een asset waarop je een taak zou plannen of een reservedeel op voorraad zou leggen.',
        },
        {
          term: 'IEC 60812',
          def: 'De internationale norm voor FMEA en FMECA (editie 2018).',
        },
      ],
    },
    {
      id: 'eng.reliability.redundancy',
      gist: 'In serie vermenigvuldigen beschikbaarheden, parallel verbetert redundantie ze, maar een common-cause-storing die beide units raakt, begrenst de winst.',
      title: 'Redundantie, reserve-units en gemeenschappelijke oorzaken',
      pre: [
        {
          q: 'Twee koelwaterpompen zijn elk 95% van de tijd beschikbaar, en de fabriek heeft er maar één nodig. Als hun storingen onafhankelijk zijn: hoeveel van de tijd is er minstens één pomp beschikbaar?',
          options: ['90,25%', '95%', '97,5%', '99,75%'],
          answer: '99,75%',
          why: 'Ze liggen alleen 5% × 5% = 0,25% van de tijd tegelijk stil, dus minstens één draait 99,75% van de tijd, zolang niets ze allebei tegelijk uitschakelt. De 90,25% is de kans dat ze allebei draaien.',
        },
      ],
      parts: [
        {
          id: 'series',
          title: 'In serie',
          teach: [
            'Engineers tekenen een systeem als een betrouwbaarheidsblokschema (reliability block diagram): blokken in serie waar elk deel nodig is, naast elkaar waar één het kan overnemen. In een seriesysteem (series system) vermenigvuldigen de beschikbaarheden: drie machines achter elkaar, elk 95% beschikbaar, halen samen maar zo’n 86%.\n\nDaarom verliezen lange lijnen zonder buffers zoveel tijd: een buffer (voorraad tussen twee stappen) ontkoppelt ze. Elk extra blok in serie maakt het geheel minder beschikbaar dan het zwakste deel.',
          ],
          why: [
            'In serie heeft elk deel een eigen kans op stilstand, en een stilstaand deel stopt alles. Alle stilstanden tellen dus mee, en daarom ligt het geheel altijd onder het zwakste deel.',
          ],
          simpler: [
            'Een slinger kerstverlichting waarin de lampjes in een rij hangen, gaat helemaal uit zodra ergens in de rij iets stukgaat. Hoe meer lampjes, hoe groter de kans dat de slinger ergens uitvalt. De slinger is dus minder betrouwbaar dan het zwakste lampje.',
          ],
          ask: ['r0'],
        },
        {
          id: 'parallel',
          title: 'Parallel en N-1',
          model: { id: 'eng.reliability.redundancy.parallel', after: 0 },
          teach: [
            'Parallelle redundantie (parallel redundancy): units waarvan er minder dan alle nodig zijn, zoals twee pompen waarvan één genoeg is (1-uit-2). Het systeem ligt alleen stil als beide stilliggen. Twee pompen van 95% zijn samen 99,75% beschikbaar, want ze liggen maar 5% van 5% van de tijd tegelijk stil. Algemener is k-uit-n: bijvoorbeeld drie van de vier gelijkrichters nodig.\n\nNetbeheerders ontwerpen op N-1: het net blijft leveren als één willekeurig component uitvalt. In Nederlandse netten geldt dat vooral op de hogere spanningsniveaus.',
          ],
          why: [
            'Bij parallel werk moeten alle units tegelijk stilliggen om het systeem te stoppen. Die kans is veel kleiner dan de kans dat één unit stilligt, dus de beschikbaarheid stijgt flink.',
          ],
          simpler: [
            'Als de lift uitvalt, neem je de trap. Pas als lift en trap tegelijk dicht zijn, kom je er niet. Die kans is veel kleiner dan de kans dat alleen de lift defect is. Zo maakt een alternatieve route het geheel veel betrouwbaarder.',
          ],
          ask: ['r3', 'r4', 'c0'],
        },
        {
          id: 'standby',
          title: 'De reserve-unit',
          teach: [
            'Een reserve-unit (standby) staat stil en moet starten als hij nodig is, dus zijn storing is verborgen tot dat moment. Faalt hij willekeurig, dan staat hij gemiddeld de helft van het testinterval defect zonder dat iemand het weet. Een reserve met een MTBF (gemiddelde tijd tussen storingen) van 10 jaar, elk halfjaar getest, is zo gemiddeld zo’n 2,5% van de tijd niet beschikbaar.\n\nVaker testen verlaagt dat evenredig, maar elke test belast de installatie en kan een klep of instelling verkeerd achterlaten.',
          ],
          why: [
            'Een reserve staat stil, dus als hij stukgaat merkt niemand het tot hij moet starten. Hoe langer tussen twee tests, hoe langer een defecte reserve onopgemerkt blijft.',
          ],
          simpler: [
            'Een rookmelder in de gang doet maanden niets, tot het ooit nodig is. Je weet pas dat de batterij leeg is als je hem test. Hoe langer je wacht met testen, hoe langer hij onopgemerkt stuk kan zijn.',
          ],
          ask: ['r1'],
        },
        {
          id: 'common',
          title: 'Gedeelde oorzaken',
          teach: [
            'Een common-cause-storing (common-cause failure) is één gebeurtenis die beide units uitschakelt: een gedeelde voeding, één koelcircuit, dezelfde monteur die op dezelfde dag dezelfde fout maakt op beide pompen, een overstroomde pompput.\n\nHet model van de bètafactor (beta factor) zegt dat een deel bèta van de storingen van een unit alle redundante units tegelijk raakt. Zelfs 5% telt: twee pompen van 95% halen dan ongeveer 99,5% in plaats van 99,75%, omdat common causes de stilstand ruwweg verdubbelen.',
            'In de praktijk: spreid het onderhoud van redundante units over verschillende dagen en verschillende mensen, geef ze aparte voedingen en kabelroutes, en test de reserve zoals hij straks moet werken, met een automatische start bij drukval, niet met een startknop.\n\nEen reserve die alleen ooit met de hand start, bewijst weinig. De scherpe vraag: “Welke ene gebeurtenis schakelt ze allebei uit, en wanneer hebben we voor het laatst bewezen dat de reserve vanzelf start?”',
          ],
          why: [
            'Redundantie rekent met onafhankelijke storingen. Een gedeelde oorzaak breekt die aanname, want één gebeurtenis legt alle units tegelijk plat. Dat deel van de storingen telt dan als één geheel en houdt de beschikbaarheid laag.',
            'Een reserve die nooit onder echte omstandigheden is getest, is een aanname. Spreiden van onderhoud en voeding haalt gedeelde oorzaken weg, en een echte test bewijst dat de reserve vanzelf start.',
          ],
          simpler: [
            'Wie alle eieren in dezelfde mand draagt, verliest ze samen als de mand valt, hoe sterk elk ei ook is. Verdeel je ze over meerdere manden en draag je die op verschillende manieren, dan raakt een val niet alles.',
            'Bij een ontruimingsoefening loop je de uitgang echt af, in plaats van alleen te kijken of het bord aan de muur hangt. Zo ontdek je of de route werkt zoals bedoeld, en niet alleen of hij op papier bestaat.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'case',
          title: 'Twee pompen op één MCC',
          example: {
            kind: 'faded',
            text: 'Het koelwatersysteem van een chemische fabriek heeft twee pompen, elk 98% van de tijd beschikbaar; één is genoeg. Beide worden gevoed uit één motor control centre (MCC: de kast met de motorstarters), dat 99,5% van de tijd beschikbaar is.\n\nHet veiligheidsrapport van de site claimt 99,96% beschikbaarheid voor de koeling, alleen op basis van de twee pompen. Vorig jaar zijn beide pompen door dezelfde aannemer op dezelfde zaterdag onderhouden.',
            ask: 'Wat is de echte beschikbaarheid, wat bepaalt die vooral, en wat zou je veranderen?',
            reveal: 'De pompen alleen halen inderdaad 99,96%. Met het MCC in serie ervoor zakt de koeling naar ongeveer 99,46%. De onbeschikbaarheid is zo’n 0,54%, ruim dertien keer de 0,04% uit het rapport, en bijna alles daarvan is dat ene MCC.\n\nVeranderingen: voed de tweede pomp uit een apart MCC of een aparte railsectie; test de automatische start van de reservepomp; onderhoud de twee pompen op verschillende dagen, met een controle na elke beurt. Zoek daarna naar andere gedeelde onderdelen, zoals één zuigleiding of één koeltorenbassin.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Twee pompen op één MCC is geen redundantie, dat is één storing die zich als twee voordoet.”',
      recall: [
        {
          q: 'Een vullijn heeft vier stations achter elkaar, zonder buffers ertussen. Hoe verhoudt de beschikbaarheid van de lijn zich tot die van het slechtste station?',
          options: [
            'Gelijk: de lijn is zo goed als haar zwakste station',
            'Lager: de stilstanden van alle stations tellen op',
            'Hoger: vier stations vangen elkaar op',
            'Gelijk aan het gemiddelde van de vier stations',
          ],
          answer: 'Lager: de stilstanden van alle stations tellen op',
          why: 'De lijn draait alleen als alle vier de stations draaien. Staat het beste station een uur stil, dan staat de lijn dat uur ook stil, bovenop de uren van het slechtste. Een buffer tussen de stations vangt korte stops op.',
        },
        {
          q: 'Een noodstroomaggregaat staat stil tot de stroom uitvalt. Gaat het stuk, dan merkt niemand dat tot de volgende test. Je test voortaan elk half jaar in plaats van elk jaar. Wat gebeurt er met het deel van de tijd dat het ongemerkt stuk is?',
          options: [
            'Het halveert, want een storing blijft half zo lang verborgen',
            'Het blijft gelijk, want het aggregaat gaat even vaak stuk',
            'Het daalt naar een kwart, want je test twee keer zo vaak',
            'Het daalt naar nul, want je vindt een storing op tijd',
          ],
          answer: 'Het halveert, want een storing blijft half zo lang verborgen',
          why: 'Een storing blijft gemiddeld de halve tijd tussen twee tests verborgen. Bij een jaar is dat zes maanden, bij een half jaar drie. Helemaal weg is het niet, want er kan altijd iets stukgaan vlak na een test.',
        },
        {
          q: 'Twee pompen staan parallel, zodat er altijd één kan draaien. Welke van deze is de grootste bedreiging voor dat paar?',
          options: [
            'Pompen van twee verschillende fabrikanten in het paar',
            'De twee pompen om de week om beurten laten draaien',
            'Eén gedeelde voeding voor beide pompen tegelijk',
            'Aparte voedingen en kabelroutes voor beide pompen',
          ],
          answer: 'Eén gedeelde voeding voor beide pompen tegelijk',
          why: 'Een reserve helpt alleen als niet allebei tegelijk uitvallen. Valt de gedeelde voeding uit, dan staan ze samen stil. Zo’n gedeelde oorzaak heet een common cause. Twee fabrikanten, aparte kabels en om beurten draaien maken die kans juist kleiner.',
        },
        {
          q: 'Een netbeheerder zegt dat zijn hoogspanningsnet aan het N-1-criterium voldoet. Wat vraagt dat criterium van het net?',
          hint: 'Lees de naam als een som: N is alles wat er is. Welke situatie beschrijft die, en wat moet het net dan kunnen?',
          options: [
            'Dat er maar één storing per jaar mag zijn',
            'Dat de levering doorgaat als één component uitvalt',
            'Dat één op de N klanten zonder stroom mag komen te zitten',
            'Dat een kabel na een storing binnen een uur gerepareerd is',
          ],
          answer: 'Dat de levering doorgaat als één component uitvalt',
          why: 'De N staat voor alle onderdelen van het net, de 1 voor het ene dat uitvalt. Een kabel kan altijd stukgaan, dus moet er een andere weg voor de stroom zijn. Zo kun je ook een onderdeel uitzetten voor onderhoud.',
        },
        {
          q: 'Vier gelijkrichters maken samen gelijkstroom voor een installatie. Voor de volle belasting zijn er drie nodig. Wat voor opzet is dat?',
          options: [
            'Een 3-uit-4-opzet: er mag er één uitvallen',
            'Een seriesysteem: de vier moeten tegelijk werken',
            'Een 1-uit-2-opzet: er mogen er twee uitvallen',
            'Een opzet zonder reserve: drie zijn er nodig',
          ],
          answer: 'Een 3-uit-4-opzet: er mag er één uitvallen',
          why: 'Bij k-uit-n heb je n apparaten en zijn er k nodig. Hier heb je er vier en zijn er drie nodig, dus er mag er één uitvallen. Zo’n ingebouwde reserve heet redundantie. Vallen er twee uit, dan is er te weinig stroom.',
        },
        {
          q: 'Twee pompen krijgen stroom uit dezelfde kast en worden op dezelfde dag door dezelfde monteur onderhouden. Welke vraag legt de gedeelde oorzaken het scherpst bloot?',
          options: [
            'Hoe oud zijn de pompen?',
            'Welke ene gebeurtenis schakelt ze allebei uit?',
            'Wat kost een extra pomp?',
            'Hoeveel uur per jaar draaien de pompen op de lijn?',
          ],
          answer: 'Welke ene gebeurtenis schakelt ze allebei uit?',
          why: 'Twee pompen helpen alleen als ze niet samen uitvallen. Deze vraag dwingt je te zoeken naar wat ze delen: de kast, de onderhoudsdag en de monteur, die bij allebei dezelfde fout kan maken. Leeftijd, prijs en draaiuren laten dat niet zien.',
        },
      ],
      practice: [
        {
          q: 'Een machine is 95% van de tijd beschikbaar. Je kunt hem op drie manieren inzetten. Zet ze op volgorde, van het vaakst stil naar het minst vaak stil.',
          kind: 'order',
          items: ['Drie van die machines achter elkaar, die alle drie moeten draaien', 'Eén machine alleen', 'Twee machines naast elkaar, waarvan er één genoeg is'],
          why: 'Achter elkaar stopt de lijn al als één van de drie uitvalt, dus dan ben je nog maar zo’n 86% van de tijd beschikbaar. Naast elkaar sta je pas stil als ze allebei tegelijk stuk zijn, en dat gebeurt zelden: 99,75% beschikbaar.',
        },
        {
          q: 'Een fabriek heeft een reservepomp naast de gewone pomp. Toch kunnen ze samen falen. Welke maatregel verkleint welk probleem?',
          kind: 'match',
          pairs: [
            ['Aparte voedingen en kabelroutes', 'Eén gebeurtenis die beide units uitschakelt'],
            ['Onderhoud op verschillende dagen', 'Dezelfde fout op beide units'],
            ['Een test met automatische start', 'Een reserve die niet blijkt te starten'],
          ],
          why: 'Een reserve is alleen iets waard als ze werkt en niet samen met de eerste uitvalt. Aparte voedingen en gespreid onderhoud voorkomen dat één fout ze allebei raakt. En zonder test weet je pas dat de reserve stuk is als je haar nodig hebt.',
        },
      ],
      situation: {
        scene: 'Je bent bij een voedingsmiddelenfabriek. De perslucht komt van twee compressoren, één als reserve. Beide worden door dezelfde aannemer op dezelfde dag onderhouden, en vorig jaar startte de reserve niet toen de draaiende compressor uitviel. De site noemt de persluchtvoorziening “volledig redundant”.',
        ask: 'Wat vraag je?',
        model: 'Wat delen de twee compressoren: de droger, het buffervat, de voeding, de besturingskast? Elk daarvan is een common cause. Hoe wordt de reserve getest: start hij vanzelf als de druk zakt, of alleen met de hand? Kunnen we de twee op verschillende dagen onderhouden en na elke beurt controleren dat hij draait? Dan kunnen we een echt beschikbaarheidscijfer op de perslucht zetten.',
        rubric: [
          'Zoekt gedeelde onderdelen die een common cause zijn',
          'Vraagt hoe de start van de reserve wordt getest',
          'Stelt voor het onderhoud te spreiden en daarna te controleren',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom twee pompen een koelsysteem niet 99,9% beschikbaar maken als ze één voeding delen.',
      terms: [
        {
          term: 'Betrouwbaarheidsblokschema',
          def: 'Een tekening van een systeem als blokken in serie, waar elk deel nodig is, en parallel, waar één het kan overnemen.',
        },
        {
          term: 'Seriesysteem',
          def: 'Een systeem waarin elk deel nodig is; de beschikbaarheden vermenigvuldigen.',
        },
        {
          term: 'Parallelle redundantie',
          def: 'Twee of meer units waarvan er minder genoeg zijn, zodat het systeem pas stilligt als er te veel tegelijk stilliggen.',
        },
        {
          term: 'N-1',
          def: 'Het net blijft leveren als één willekeurig component uitvalt.',
        },
        {
          term: 'Common-cause-storing',
          def: 'Eén gebeurtenis die meerdere redundante units tegelijk uitschakelt, zoals een gedeelde voeding.',
        },
        {
          term: 'Bètafactor',
          def: 'Het deel van de storingen van een unit waarvan je aanneemt dat het alle redundante units tegelijk raakt, vaak 1 tot 10%.',
        },
      ],
    },
    {
      id: 'eng.reliability.riskbased',
      gist: 'Risico in euro’s is kans per jaar maal gevolg: grijp in als het weggenomen risico de jaarkosten overtreft; veiligheidsrisico boven de grens gaat altijd omlaag.',
      title: 'Risico in euro’s: risicogestuurde assetbesluiten',
      pre: [
        {
          q: 'Asset A heeft 1% kans per jaar om uit te vallen, met een gevolg van €2 miljoen. Asset B heeft 20% kans per jaar, met een gevolg van €50.000. Welke draagt meer risico, in euro’s per jaar?',
          options: [
            'A, met zo’n €20.000 per jaar',
            'B, met zo’n €10.000 per jaar',
            'Evenveel: kans en gevolg heffen elkaar op',
            'Je kunt geld niet met kans vergelijken',
          ],
          answer: 'A, met zo’n €20.000 per jaar',
          why: 'Risico per jaar = kans per jaar × gevolg: A is 0,01 × €2.000.000 = €20.000; B is 0,20 × €50.000 = €10.000. De zeldzame grote storing draagt twee keer zoveel risico.',
        },
      ],
      parts: [
        {
          id: 'money',
          title: 'Risico in euro’s',
          teach: [
            'Risico in euro’s (monetised risk) maakt van kritikaliteit geld: de kans op falen per jaar maal het gevolg in euro’s geeft een risico in euro’s per jaar. Zo vergelijk je een zeldzame, grote storing met een vaak voorkomende kleine, en het risico dat je wegneemt met wat de ingreep kost.\n\nGevolgen zijn ook veiligheid, milieu en klanten, niet alleen reparatiekosten. Om daar euro’s op te zetten heb je een waarderingskader (value framework) nodig: afgesproken bedragen per gevolg, zoals een prijs per verloren klantminuut. Daar begint de discussie.',
          ],
          why: [
            'Kans en gevolg zijn verschillende eenheden, dus je kunt ze alleen vergelijken door ze in dezelfde munt te zetten. Kans maal gevolg geeft per jaar wat een asset gemiddeld kost aan niet-opgeloste uitval.',
          ],
          simpler: [
            'Een brandverzekering kost elk jaar iets en loont als kans maal schade hoog genoeg is. Een zeldzame grote brand en een vaak voorkomend klein lek zet je zo op dezelfde schaal. Je kunt ze dan met elkaar en met de premie vergelijken.',
          ],
          ask: ['r0'],
        },
        {
          id: 'health',
          title: 'De kans uit de conditie',
          teach: [
            'De kans komt vaak uit een health index: een score van de conditie van een asset op basis van leeftijd, inspecties, testresultaten en storingshistorie, waarmee je de kans op falen schat. Bij een transformator is de olietest op opgeloste gassen een typische bron.\n\nIn Groot-Brittannië gebruiken de distributienetbeheerders één gezamenlijke methode, goedgekeurd door toezichthouder Ofgem: CNAIM (Common Network Asset Indices Methodology), om per asset de conditie en het risico in euro’s, daar ponden, te berekenen.',
          ],
          why: [
            'Een asset die slecht verouderd is of slechte testuitslagen heeft, valt vaker uit. Een score die die signalen bundelt, laat de kans op falen met de conditie meebewegen, in plaats van alleen met de leeftijd.',
          ],
          simpler: [
            'Een arts weegt bij een gezondheidscheck de leeftijd, de bloeduitslag en eerdere klachten tot een risicoscore. Niemand weet precies wie ziek wordt, maar de score laat zien bij wie de kans groter is. Een health index doet dat voor machines.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rule',
          title: 'De beslisregel',
          teach: [
            'De beslisregel: grijp in als het risico dat je per jaar wegneemt groter is dan de jaarlijkse kosten van de ingreep. Spreid de prijs over de levensduur als equivalente jaarkosten, zoals een hypotheeklast.\n\nVoorbeeld: een kabelstuk vervangen kost €300.000 en gaat 40 jaar mee; bij 4% per jaar komt dat neer op zo’n €15.000 per jaar. Het gevolg van falen (consequence of failure) blijft gelijk, maar de vervanging verlaagt het risico van €40.000 naar €5.000 per jaar. €35.000 wegnemen voor €15.000 per jaar: doen.',
          ],
          why: [
            'Een ingreep loont als hij per jaar meer risico wegneemt dan hij per jaar kost. Daarom reken je de prijs om naar een bedrag per jaar, zodat beide op dezelfde tijdschaal staan.',
          ],
          simpler: [
            'Dakisolatie kost nu veel, maar bespaart elk jaar stookkosten. Om te weten of het loont, zet je de aanschaf om naar een bedrag per jaar en leg je dat naast de jaarlijkse besparing. Zo vergelijk je gelijksoortige dingen.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'Grenzen en valkuilen',
          teach: [
            'Sommige risico’s ruil je niet tegen geld. Een veiligheidsrisico boven de grens van het bedrijf moet omlaag, wat de business case ook zegt. Het Britse principe ALARP, as low as reasonably practicable, vraagt een risico te blijven verlagen tot de kosten grof onevenredig zijn aan de winst.\n\nRisico in euro’s en de risicomatrix van de site horen dezelfde kant op te wijzen. Toets ze op ankergevallen die iedereen kent; zet het model een bekende bad actor laag, dan klopt het model niet.',
            'Valkuilen: schijnprecisie, zoals een kans van 0,37% uit een health index vol gokwerk; gevolgbedragen waar niemand voor tekende; en een model dat simpelweg zegt “vervang alles wat oud is”.\n\nGebruik het om opties te rangschikken en om het budget te bepleiten in capexrondes, de besluiten over grote investeringen, niet als machine die beslist. De scherpe vraag: “Welke getallen hier zijn gemeten, welke geschat, en verandert de ranking als de schattingen een factor twee naast zitten?”',
          ],
          why: [
            'Een geldbedrag kan niet alles wegen: een veiligheidsrisico boven de grens moet omlaag, ook als de som anders zegt. ALARP zet de lat bij wat redelijkerwijs haalbaar is, niet bij nul risico.',
            'Een model rekent alleen zo goed als zijn invoer. Geschatte getallen die er precies uitzien, wekken schijnzekerheid, dus zeg welke getallen gemeten zijn en wat er gebeurt als ze twee keer te hoog of laag zijn.',
          ],
          simpler: [
            'Een helmplicht op de bouwplaats hangt niet af van een berekening of de kans op een val de kosten van de helm rechtvaardigt. Sommige risico’s hebben voorrang, en een rekenmodel mag die grens niet wegpoetsen.',
            'Een wijnproever die de jaargang tot op de dag claimt, wekt meer zekerheid dan de smaak kan geven. Zo doet een health index die een kans tot op de honderdste procent noemt, terwijl de invoer grotendeels geschat is.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'case',
          title: 'Twee kabelstukken',
          model: { id: 'eng.reliability.riskbased.case', after: 'example' },
          example: {
            kind: 'faded',
            text: 'Een netbeheerder kan dit jaar één middenspanningskabelstuk vervangen. Stuk X: oude papiergeïsoleerde kabel, naar verwachting zo’n 1,2 storingen per jaar, elk €25.000 (€15.000 reparatie plus €10.000 voor verloren klantminuten tegen de afgesproken waarde). Stuk Y: vergelijkbare leeftijd, zo’n 0,2 storingen per jaar, €60.000 per storing omdat er een ziekenhuis aan hangt, al zit het in een ring die binnen een minuut automatisch omschakelt.\n\nX vervangen kost €500.000, Y €450.000; beide gaan 40 jaar mee en verminderen de storingen met zo’n 90%. Omgerekend naar jaarkosten is dat zo’n €25.000 voor X en €22.700 voor Y.',
            ask: 'Welk stuk gaat op risico in euro’s eerst, en wat controleer je voordat je tekent?',
            reveal: 'Het risico nu is voor X zo’n €30.000 per jaar en voor Y zo’n €12.000. Vervanging neemt van X ongeveer €27.000 per jaar weg, voor jaarkosten van ongeveer €25.000: dat verdient zich net terug. Bij Y is dat ongeveer €10.800 tegen €22.700: dat loont niet. X eerst.\n\nControleer: zitten de storingen van X in moffen, die veel goedkoper te vervangen zijn? Wordt de automatische omschakeling van Y echt getest, of is dat een verborgen storing? En blijft X eerst als de waarde per klantminuut halveert?',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Laat me niet de kleur van de health index zien. Laat me zien hoeveel euro per jaar het wegneemt, en welk getal erin een gok is.”',
      recall: [
        {
          q: 'Een fabriek wil het risico van haar machines vergelijken, in euro’s per jaar. Welke twee getallen vermenigvuldigt ze daarvoor per machine?',
          hint: 'De uitkomst staat in euro’s per jaar. Zoek de twee eenheden die samen precies dat opleveren.',
          options: [
            'De kans op uitval per jaar en de schade in euro’s',
            'De leeftijd in jaren en de prijs van een nieuwe',
            'Het aantal storingen en de kosten van het onderhoud',
            'De onderhoudskosten per jaar en de levensduur',
          ],
          answer: 'De kans op uitval per jaar en de schade in euro’s',
          why: 'Een machine met 1% kans per jaar en €2 miljoen schade kost gemiddeld €20.000 per jaar. Zo kun je een zeldzame ramp vergelijken met een klein probleem dat vaak terugkomt. Wat het onderhoud kost, zet je daar pas daarna naast.',
        },
        {
          q: 'Een netbeheerder weegt of hij een kabelsectie zal aanpakken, door het risico in euro’s te rekenen. Welke twee getallen vergelijkt hij dan?',
          options: [
            'Het risico vóór de ingreep met de prijs van de ingreep',
            'Het risico dat per jaar wegvalt met de jaarkosten van de ingreep',
            'Het risico dat overblijft met de reparatiekosten van één storing',
            'Het gevolg van één storing met de equivalente jaarkosten',
          ],
          answer: 'Het risico dat per jaar wegvalt met de jaarkosten van de ingreep',
          why: 'De ingreep levert niet het hele risico op, maar alleen het deel dat verdwijnt. En risico telt per jaar, terwijl je de prijs in één keer betaalt. Smeer die dus uit over de jaren dat de ingreep werkt. Is het verdwenen risico hoger, dan loont het.',
        },
        {
          q: 'Een veiligheidsrisico ligt net onder de grens van het bedrijf. Een maatregel kost €60.000 per jaar en haalt voor €45.000 per jaar aan risico weg. Het bedrijf volgt het ALARP-principe voor veiligheid. Wat betekent dat hier?',
          hint: 'De L staat voor low en de P voor practicable. Wanneer mag een bedrijf stoppen met verder verlagen?',
          options: [
            'Niet doen, want de maatregel kost meer dan hij oplevert',
            'Niet doen, maar het risico volgend jaar opnieuw wegen',
            'Wel doen, want een veiligheidsrisico moet naar nul',
            'Wel doen, want de kosten zijn niet buiten verhouding',
          ],
          answer: 'Wel doen, want de kosten zijn niet buiten verhouding',
          why: 'Ook onder de grens ga je bij veiligheid door, tot de kosten grof onevenredig zijn. Dat is hier niet zo, en laten liggen betekent dat mensen gevaar blijven lopen. Een gewone investering zou je zo niet doen. Boven de grens moet het risico hoe dan ook omlaag. Nul risico vraagt ALARP niet.',
        },
        {
          q: 'Van een transformator heb je de olietests en de leeftijd. Daaruit heb je de kans geschat dat hij volgend jaar uitvalt. Nu wil je het risico weten, om te bepalen of hij voorgaat. Wat zoek je nog uit?',
          hint: 'Risico bestaat uit twee delen. Over welk deel zeggen olie en leeftijd niets?',
          options: ['Hoe snel de olie slechter werd sinds de vorige olietest', 'Hoe vaak transformatoren van dit type uitvallen', 'Hoeveel klanten zonder stroom komen als hij uitvalt', 'Hoe oud de andere transformatoren in het net zijn'],
          answer: 'Hoeveel klanten zonder stroom komen als hij uitvalt',
          why: 'Risico is kans maal gevolg, en de kans heb je al. Het gevolg ontbreekt: hoeveel klanten eraan hangen, hoelang, en of een andere het kan overnemen. De trend in de olie en de storingen van dit type maken alleen je schatting van de kans beter. Dat is nuttig als je aan die kans twijfelt.',
        },
        {
          q: 'Je beslist met risico in euro’s of een ingreep aan een asset loont. In welke volgorde reken je?',
          kind: 'order',
          items: [
            'Schat het risico per jaar zonder de ingreep',
            'Schat welk deel van dat risico na de ingreep overblijft',
            'Trek die twee van elkaar af: zoveel risico neemt de ingreep per jaar weg',
            'Vergelijk wat je wegneemt met de kosten van de ingreep per jaar',
          ],
          why: 'Eerst het risico van nu, dan wat ervan overblijft. Het verschil is wat de ingreep per jaar oplevert. Is dat meer dan de prijs van de ingreep, omgerekend naar een bedrag per jaar, dan loont hij.',
        },
        {
          q: 'Een analist meldt een risico van €18.437 per jaar. Dat bedrag rust vooral op schattingen. Je gebruikt het om te kiezen welke machine het eerst aan de beurt is. Welke zin is het eerlijkst?',
          options: [
            '“Het is €18.437 per jaar, dus begroot dat bedrag”',
            '“Het is meer dan €18.000 per jaar, dus plan daar minstens op”',
            '“Ongeveer €18.000; ik toets of de volgorde bij het dubbele klopt”',
            '“In euro’s kan dit niet, dus noem het hoog, midden of laag”',
          ],
          answer: '“Ongeveer €18.000; ik toets of de volgorde bij het dubbele klopt”',
          why: 'Een bedrag tot op de euro klinkt preciezer dan de schattingen zijn. Voor je keuze telt vooral de volgorde. Blijft deze machine bovenaan als het bedrag twee keer zo hoog of half zo laag is, dan kun je veilig kiezen.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder rekent voor zijn kabels en transformatoren uit hoeveel risico hij loopt, in euro’s. Wat betekent elk begrip dat hij daarbij gebruikt?',
          kind: 'match',
          pairs: [
            ['Health index', 'Een cijfer voor de conditie, waarmee je de kans op uitval schat'],
            ['Waarderingskader', 'Afgesproken eurobedragen per soort schade, zoals een minuut zonder stroom'],
            ['ALARP', 'Het risico verlagen tot een volgende stap veel te duur is voor wat hij oplevert'],
            ['Gevolg van falen', 'Wat een storing aanricht: gewonden, milieu, klanten en geld'],
          ],
          why: 'Kans maal gevolg geeft het risico. De health index helpt de kans schatten, het waarderingskader zet elk gevolg om in euro’s. Bij veiligheid reken je niet zuiver op winst: ALARP vraagt je door te gaan tot de kosten echt buiten verhouding zijn.',
        },
      ],
      situation: {
        scene: 'Je zit in de capexcommissie van een fabrikant. Er liggen 25 vervangingsaanvragen ter waarde van €8 miljoen tegenover een budget van €3 miljoen. Elke engineer zegt dat de eigen machine kritiek is.',
        ask: 'Wat stel je voor?',
        model: 'Kunnen we elke aanvraag door één methode halen: risico in euro’s per jaar nu en na het werk, de jaarkosten van het werk, en dan rangschikken op weggenomen risico per euro? Veiligheidsrisico’s boven onze grens gaan eerst, wat de getallen ook zeggen. Laten we de methode toetsen op twee machines die we allemaal kennen, en laten zien hoe de ranking verschuift als de schattingen een factor twee naast zitten.',
        rubric: [
          'Stelt één methode voor met risico voor en na en de kosten',
          'Zet veiligheidsrisico’s boven de grens eerst, buiten de ranking',
          'Toetst de methode op bekende gevallen en op gevoeligheid',
        ],
      },
      sayIt: 'Leg een capexcommissie in 60 seconden uit hoe risico in euro’s per jaar helpt kiezen tussen vervangingsaanvragen, en waar het je kan misleiden.',
      terms: [
        {
          term: 'Risico in euro’s',
          def: 'Kans op falen per jaar maal het gevolg in euro’s: risico in euro’s per jaar.',
        },
        {
          term: 'Waarderingskader',
          def: 'Afgesproken eurobedragen voor gevolgen zoals veiligheid, milieu en klantminuten, zodat risico’s vergelijkbaar worden.',
        },
        {
          term: 'Health index',
          def: 'Een score van de conditie van een asset uit leeftijd, inspecties, tests en historie, waarmee je de kans op falen schat.',
        },
        {
          term: 'Gevolg van falen',
          def: 'Wat een storing aanricht aan veiligheid, milieu, klanten en geld; de ene helft van risico, naast de kans.',
        },
        {
          term: 'ALARP',
          def: 'As low as reasonably practicable: een risico verlagen tot de kosten grof onevenredig zijn aan de winst.',
        },
      ],
    },
    // Topic: RCM en assetstrategie
    {
      id: 'eng.reliability.functions',
      gist: 'Begin bij de functie met een getal: de eis van de gebruikers, niet wat de machine kan; de asset faalt zodra hij die niet haalt.',
      title: 'Functies: wat moet de asset doen?',
      pre: [
        {
          q: 'Voordat je onderhoud kiest, schrijf je per installatie op wat ze moet doen. Zo weet je later wanneer ze faalt. Wat schrijf je op voor de persluchtvoorziening van een fabriek?',
          options: [
            'Altijd genoeg perslucht maken voor alle machines in de fabriek',
            'Betrouwbaar draaien, zonder storingen of onverwachte stops',
            'Minstens 6,5 bar leveren bij elke machine, tot 900 m³/h',
            'Een modern, zuinig en goed onderhouden systeem zijn',
          ],
          answer: 'Minstens 6,5 bar leveren bij elke machine, tot 900 m³/h',
          why: 'Meet je bij een machine 5,8 bar, dan zie je meteen dat de installatie tekortschiet. Bij “genoeg”, “betrouwbaar” of “modern” kan iedereen iets anders bedenken, en weet je nooit zeker of er iets mis is.',
        },
      ],
      parts: [
        {
          id: 'functions',
          title: 'Hoofd- en nevenfuncties',
          teach: [
            'Betrouwbaarheidswerk begint bij wat de asset voor zijn gebruikers moet doen, niet bij de asset zelf. Een functie is een werkwoord, een object en een eis: “perslucht leveren van 6,5 tot 7 bar, tot 900 m³/h (kubieke meter per uur), aan de verpakkingshal.”\n\nDe hoofdfunctie (primary function) is de belangrijkste reden dat de asset bestaat. Zonder getal kun je niet zien of hij werkt; met een getal kan iedereen dat.',
            'Nevenfuncties (secondary functions) zijn alles wat gebruikers verder verwachten. Insluiten: geen lekkage. Beveiligen: een overdrukventiel dat opengaat, een beveiliging die de motor stopt. Regelen, veiligheid, wettelijke grenzen voor geluid of uitstoot, zuinigheid.\n\nVeel storingen met grote gevolgen zijn storingen van nevenfuncties: een lekkende afdichting op een chemicaliënpomp, een overdrukventiel dat niet opengaat. Een goede analyse noemt ze allemaal, want elk kan eigen faalwijzen en een eigen taak hebben.',
          ],
          why: [
            'Onderhoud kan alleen mikken op wat het kan meten. Een getal maakt van “werkt” een controle in plaats van een mening, dus de storing is zichtbaar zodra de asset eronder zakt.',
            'Een storing treft ook wat de asset insluit en beveiligt, niet alleen wat hij produceert. Daarom hoort elke nevenfunctie in de lijst, met eigen faalwijzen en een eigen taak.',
          ],
          simpler: [
            'Bestel je bij de pizzeria alleen “iets lekkers”, dan kan niemand zeggen of de bestelling klopt. Noem je de soort, de grootte en het tijdstip, dan kan iedereen nagaan of het gelukt is. Een functie met een getal werkt zo.',
            'Een paraplu is er om je droog te houden. Toch verwacht je ook dat de naden niet lekken en dat de stang niet doorbuigt in de wind. Die extra verwachtingen zijn de nevenfuncties, en een paraplu die ze mist, geldt voor jou als stuk.',
          ],
          ask: ['r2'],
        },
        {
          id: 'standard',
          title: 'De prestatie-eis',
          teach: [
            'De prestatie-eis (performance standard) is het niveau dat de gebruikers nodig hebben, niet wat de machine kan. Wat hij kan, is zijn oorspronkelijke capaciteit (initial capability). Een pomp die 150 m³/h kan waar het proces 120 nodig heeft, heeft marge; onderhoud houdt de capaciteit boven de eis terwijl de pomp slijt.\n\nLigt de capaciteit vanaf dag één onder de eis, dan helpt geen enkel onderhoud. Dat is een ontwerp- of capaciteitsprobleem, en het een onderhoudsprobleem noemen kost geld.',
          ],
          why: [
            'Onderhoud kan slijtage opvangen, maar een te kleine capaciteit niet goedmaken. Daarom moet je eerst weten of de machine de eis ooit kon halen.',
          ],
          simpler: [
            'Een trui die te kort is gebreid, los je niet op met wassen of strijken. Daarvoor moet je opnieuw beginnen met een grotere maat. De lengte die de drager nodig heeft, telt, niet de wol die in huis lag.',
          ],
          ask: ['r0'],
        },
        {
          id: 'failure',
          title: 'De functionele storing',
          teach: [
            'Een functionele storing (functional failure) betekent dat de asset de eis niet meer haalt, ook als hij nog draait. Een pomp die draait maar 90 van de 120 m³/h levert, is gefaald. Spreek met de gebruikers af wat als gefaald telt; de productie beslist, niet onderhoud alleen.',
          ],
          why: [
            'Falen meet je aan de eis van de gebruikers, niet aan of de machine draait. Wie bepaalt wanneer de eis niet meer gehaald wordt, bepaalt wat als storing telt, en dat zijn de gebruikers.',
          ],
          simpler: [
            'Een zaklamp die nog brandt maar zo zwak schijnt dat je het pad niet ziet, doet zijn werk niet meer. Wat als te zwak telt, bepaalt degene die ermee loopt, niet degene die de batterijen koopt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'context',
          title: 'Context en praktijk',
          teach: [
            'De operationele context (operating context) verandert alles: dezelfde pomp alleen of met een reserve, dag en nacht of één dienst, op schoon water of slurry. Daarom gaat een onderhoudsplan kopiëren van een andere site zo vaak mis.',
            'In de praktijk vinden teams eisen lastig en schrijven ze “naar behoefte”. Vraag het de operators: welk debiet, welke druk of kwaliteit heb je nodig, en wat gebeurt er daaronder?\n\nVanuit de functies en functionele storingen zoek je daarna de faalwijzen en kies je taken. De scherpe vraag hier: “Bij welk getal noemen we deze asset gefaald, en wie heeft dat afgesproken?”',
          ],
          why: [
            'Slijtage en gevolgen hangen af van hoe en waar de asset draait. Een plan dat voor de ene situatie klopt, kan voor een andere de verkeerde taken bevatten.',
            'Operators weten wat er onder de grens gebeurt. Vraag je naar een getal en naar het gevolg eronder, dan krijg je een eis die je kunt toetsen.',
          ],
          simpler: [
            'Dezelfde regenjas is prima voor een wandeling door de stad en te dun voor een nacht op de hei. Wat de omgeving vraagt, bepaalt of de jas goed genoeg is. Neem dus geen uitrusting over zonder te kijken waar die voor bedoeld was.',
            'Wie voor een verhuizing om “voldoende dozen” vraagt, krijgt te weinig of te veel. Vraag je hoeveel boeken er in de kamer staan en wat er gebeurt als de dozen op zijn, dan krijg je een getal waar iemand mee kan werken.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'case',
          title: 'De persluchtinstallatie',
          model: { id: 'eng.reliability.functions.case', after: 'example' },
          example: {
            kind: 'worked',
            text: 'De machines van een voedingsmiddelenfabriek hebben minstens 6,5 bar nodig om te draaien. De compressor levert 7,5 bar aan zijn uitgang; droger, filters en leidingen verliezen onderweg 0,6 bar. De verste machine ziet dus 6,9 bar: een marge van 0,4 bar.\n\nHet team schrijft de hoofdfunctie: “Minstens 6,5 bar leveren bij de verste machine, tot 900 m³/h.” Raakt een filter verstopt en komt er 0,5 bar verlies bij, dan ziet de machine nog 6,4 bar: een functionele storing, terwijl de compressor gewoon draait. Filterverstopping wordt dus een faalwijze, met een drukverschilmeter over het filter als controle.\n\nNevenfuncties: insluiten (lekkage), droge lucht leveren (een dauwpunt afgesproken met kwaliteit), beveiligen (overdrukventiel).',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De compressor is prima, hij draait. — Ja, maar de machines hebben zesenhalve bar nodig en ze krijgen er zes. Dat is een storing.”',
      recall: [
        {
          q: 'Een nieuwe pomp kan op zijn best 100 m³/h leveren, terwijl het proces 120 m³/h nodig heeft. Wat voor probleem is dat?',
          options: [
            'Een onderhoudsprobleem: de pomp vaker inspecteren',
            'Een ontwerp- of capaciteitsprobleem: er is een grotere pomp nodig',
            'Een onderhoudsprobleem: een betere smeerroute',
            'Een bedieningsprobleem: de pomp langer laten draaien per dienst',
          ],
          answer: 'Een ontwerp- of capaciteitsprobleem: er is een grotere pomp nodig',
          why: 'Ligt de capaciteit vanaf dag één onder de prestatie-eis, dan kan geen onderhoud dat oplossen. Onderhoud houdt de capaciteit alleen boven de eis terwijl de pomp slijt.',
        },
        {
          q: 'Een pomp draait nog, maar levert 70 m³/h waar de gebruikers 100 m³/h nodig hebben. Wat is dit?',
          options: [
            'Geen storing, want de pomp draait nog gewoon',
            'Een verborgen storing die nog geen operator zag',
            'Een storing van een nevenfunctie, niet van de hoofdfunctie',
            'Een functionele storing: de pomp haalt de eis niet',
          ],
          answer: 'Een functionele storing: de pomp haalt de eis niet',
          why: 'Of een pomp faalt, hangt af van wat de gebruikers nodig hebben, niet van of hij draait. Hij komt 30 m³ per uur tekort, dus het proces erachter heeft er last van. Zo merk je een probleem al voordat de pomp helemaal stilvalt.',
        },
        {
          q: 'De hoofdfunctie van een machine is de reden dat je haar koopt. Een nevenfunctie is wat ze daarnaast ook moet kunnen. Een pomp verpompt zuur. Welke van deze is een nevenfunctie?',
          hint: 'Verpompen is de hoofdzaak. Wat verwacht je daarnaast, juist omdat het om zuur gaat?',
          options: [
            'Per uur 40 m³ zuur naar de reactor brengen',
            'Het zuur binnen houden, zonder lekkage',
            'Dag en nacht draaien in drie diensten',
            'Een reservepomp hebben die de pomp overneemt',
          ],
          answer: 'Het zuur binnen houden, zonder lekkage',
          why: 'Je koopt de pomp om zuur te verplaatsen, maar het zuur moet wel binnen blijven. Een pomp die genoeg levert en toch lekt, faalt dus ook, en dat kan gevaarlijker zijn dan te weinig zuur. Draaien in ploegen of een reserve ernaast beschrijft de situatie, geen taak van deze pomp.',
        },
        {
          q: 'Twee gelijke pompen kunnen heel ander onderhoud nodig hebben, omdat ze in een andere situatie draaien. Wat hoort bij die situatie, de operationele context? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De aanschafprijs van de pomp',
            'Of er een reservepomp naast staat',
            'Of de pomp dag en nacht draait of één dienst',
            'Of er schoon water of water met zand doorheen gaat',
          ],
          answers: ['Of er een reservepomp naast staat', 'Of de pomp dag en nacht draait of één dienst', 'Of er schoon water of water met zand doorheen gaat'],
          why: 'Water met zand slijt een pomp veel sneller. Wie dag en nacht draait, heeft geen stil moment voor een reparatie. En zonder reserve legt een storing alles stil. De aanschafprijs verandert niets aan hoe de pomp slijt of wat een storing doet.',
        },
        {
          q: 'Een persluchtinstallatie levert druk en debiet nog netjes. Welke storing ziet een team over het hoofd dat alleen naar de hoofdfunctie kijkt?',
          options: [
            'Een compressor die midden in de nachtdienst stilvalt',
            'Een drukval over de leidingen naar de verste hal',
            'Geluid boven de wettelijke grens in de compressorruimte',
            'Een filter dat langzaam verstopt raakt en drukverlies geeft',
          ],
          answer: 'Geluid boven de wettelijke grens in de compressorruimte',
          why: 'De installatie heeft meer taken dan druk leveren: ze moet ook binnen de geluidsgrens blijven, omdat mensen anders gehoorschade krijgen. Zo’n extra eis heet een nevenfunctie. De andere storingen merk je vanzelf aan de druk of de hoeveelheid lucht.',
        },
      ],
      practice: [
        {
          q: 'Voordat je onderhoud kiest, leg je vast wat een machine moet doen. Wat betekent elk begrip daarbij?',
          kind: 'match',
          pairs: [
            ['Hoofdfunctie', 'De belangrijkste reden dat de asset bestaat'],
            ['Nevenfunctie', 'Wat gebruikers verder verwachten, zoals insluiten'],
            ['Prestatie-eis', 'Het niveau dat de gebruikers nodig hebben'],
            ['Oorspronkelijke capaciteit', 'Wat een nieuwe asset kan leveren'],
          ],
          why: 'Vergelijk de laatste twee: wat de gebruikers nodig hebben moet onder de capaciteit liggen, met wat ruimte voor slijtage. Vergeet de nevenfuncties niet: een pomp die genoeg levert maar lekt, faalt ook.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. Het assetteam schrijft een onderhoudsconcept voor zijn 10 kV-stations. Op het functieblad staat alleen: “betrouwbaar elektriciteit verdelen”.',
        ask: 'Wat vraag je om het scherper te maken?',
        model: 'Wat moet een station precies doen, met getallen: hoeveel last dragen, welke velden schakelen, een kortsluiting binnen hoeveel milliseconden afschakelen, op afstand bedienbaar zijn vanuit de bedrijfsvoeringscentrale? En de nevenfuncties: monteurs veilig houden bij een boog, olie of SF6-gas binnenhouden, binnen de geluidsgrenzen blijven. Wie gebruikt het, de centrale en de monteurs, en bij welk punt noemen zij het gefaald?',
        rubric: [
          'Vraagt naar de hoofdfunctie met getallen',
          'Noemt nevenfuncties zoals veiligheid en insluiten',
          'Vraagt de gebruikers af te spreken wanneer het station als gefaald telt',
        ],
      },
      sayIt: 'Leg een onderhoudsteam in 60 seconden uit waarom een functie een getal nodig heeft, en wat een functionele storing is.',
      terms: [
        {
          term: 'Hoofdfunctie',
          def: 'De belangrijkste reden dat een asset bestaat, geschreven als werkwoord, object en eis.',
        },
        {
          term: 'Nevenfunctie',
          def: 'Alles wat gebruikers verder van de asset verwachten, zoals insluiten, beveiligen, regelen of wettelijke grenzen halen.',
        },
        {
          term: 'Prestatie-eis',
          def: 'Het prestatieniveau dat de gebruikers nodig hebben, zoals een debiet of druk, waartegen falen wordt beoordeeld.',
        },
        {
          term: 'Oorspronkelijke capaciteit',
          def: 'Wat een nieuwe asset kan leveren; dat moet boven de prestatie-eis liggen, wil onderhoud hem werkend houden.',
        },
        {
          term: 'Functionele storing',
          def: 'De asset haalt de prestatie-eis van zijn gebruikers niet meer, ook als hij nog draait.',
        },
        {
          term: 'Operationele context',
          def: 'De omstandigheden waarin een asset werkt, zoals in bedrijf of reserve, draaiuren en medium; die verandert gevolgen en taken.',
        },
      ],
    },
    {
      id: 'eng.reliability.rcm',
      gist: 'RCM stelt per asset zeven vragen en kiest taken op gevolg: een verborgen storing vraagt een failure-finding-taak, en elke taak moet kunnen en lonen.',
      title: 'Reliability-centred maintenance (RCM)',
      pre: [
        {
          q: 'RCM is een methode om stap voor stap te bepalen welk onderhoud een machine nodig heeft. Met welke vraag begin je bij een pomp?',
          options: [
            'Welke onderdelen van deze pomp gaan het vaakst stuk?',
            'Wat schrijft de handleiding van de fabrikant voor?',
            'Wat moet deze pomp doen, en hoe goed moet dat?',
            'Welke taken staan er nu in het onderhoudsplan?',
          ],
          answer: 'Wat moet deze pomp doen, en hoe goed moet dat?',
          why: 'Je weet pas wat falen is als je weet wat de pomp moet halen. Levert hij 70 m³ per uur, dan is dat goed of slecht, afhankelijk van wat er nodig is. De handleiding kent jouw fabriek niet, en het huidige plan toets je pas later.',
        },
      ],
      parts: [
        {
          id: 'seven',
          title: 'Zeven vragen per asset',
          teach: [
            'Reliability-centred maintenance (RCM) is een methode om te bepalen welk onderhoud elke asset echt nodig heeft. Ze groeide uit de onderhoudsplanning van luchtvaartmaatschappijen in de jaren 60 en 70; de norm SAE JA1011 (1999) legt vast wat RCM mag heten.\n\nPer asset stel je zeven vragen: wat zijn de functies en prestatie-eisen; hoe kan hij daarin tekortschieten; wat veroorzaakt elke storing; wat gebeurt er dan; waarom doet dat ertoe; welke taak kan het voorspellen of voorkomen; en wat als er geen goede taak is?',
          ],
          why: [
            'De vragen lopen van wat de asset moet doen naar wat je eraan doet, in een vaste volgorde. Zo kies je een taak pas als je weet wat faalt en wat het kost.',
          ],
          simpler: [
            'Een piloot loopt voor de vlucht dezelfde vragen langs: wat moet het toestel doen, wat kan uitvallen, waardoor, wat gebeurt er dan en wat doe ik eraan. Pas als die antwoorden er zijn, kiest de piloot een maatregel.',
          ],
          ask: ['r5'],
        },
        {
          id: 'start',
          title: 'Begin bij de functie',
          model: { id: 'eng.reliability.rcm.start', after: 0 },
          teach: [
            'Begin bij de functie, met een getal. “120 m³/h (kubieke meter per uur) verpompen bij 4 bar naar tank T2” is een functie; “water pompen” niet. Een pomp die nog draait maar 90 m³/h haalt, heeft een functionele storing: hij haalt de eis niet die zijn gebruikers nodig hebben.\n\nElke faalwijze moet specifiek zijn: “lager loopt vast door gebrek aan vet”, niet “pomp kapot”. Een faalwijze die zo vaag is, kun je niet aan een taak koppelen.',
          ],
          why: [
            'Een taak past bij een oorzaak, niet bij een algemeen gevoel dat iets kapot is. Pas als je weet wat er precies faalt en waardoor, kun je een taak kiezen die dat tegenhoudt.',
          ],
          simpler: [
            'Een routeplanner die zegt “ergens rechts” helpt niet. “Bij de rotonde met de fontein rechtaf” wel. Zo geeft een precieze faalwijze houvast om een taak te kiezen, en een vage melding niet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hidden',
          title: 'Gevolgen en verborgen storingen',
          teach: [
            'De gevolgen bepalen de keuze. Zoek eerst naar een verborgen storing: een storing die niemand merkt in normaal bedrijf, tot de beveiliging nodig is, zoals een reservepomp die niet start of een overdrukventiel (dat opengaat om te hoge druk af te laten) dat vastzit.\n\nDaarna komen veiligheid en milieu, dan operationele gevolgen (productieverlies) en niet-operationele (alleen reparatiekosten). Een verborgen storing vraagt een failure-finding-taak: test het apparaat op een vast interval om te ontdekken of het nog werkt.',
          ],
          why: [
            'Een beveiliging doet pas iets als er iets misgaat. Tot dan ziet ze er hetzelfde uit of ze werkt of niet, dus alleen uitproberen op een vast interval laat het verschil zien.',
          ],
          simpler: [
            'Een brandblusser hangt jaren aan de muur zonder dat iemand merkt dat de druk eruit lekt. Pas als het brandt, blijkt het. Daarom loop je een rondje en kijk je of de wijzer nog in het groene vak staat.',
          ],
          ask: ['r2'],
        },
        {
          id: 'task',
          title: 'Kiezen en laten draaien',
          model: { id: 'eng.reliability.rcm.task', after: 1 },
          teach: [
            'Een taak moet technisch kunnen en de moeite waard zijn. Een conditiegestuurde taak, zoals trillings- of olieanalyse, vraagt een P-F-interval: de tijd tussen het eerste meetbare signaal (P, potential failure) en de storing zelf (F). Een gangbare vuistregel is inspecteren op de helft van het P-F-interval.',
            'Gepland vervangen werkt alleen bij een duidelijke slijtageleeftijd. Werkt niets: laten draaien tot storing (run to failure), of herontwerpen; in klassieke RCM (Moubray) is herontwerp verplicht als veiligheid op het spel staat.',
          ],
          why: [
            'Een waarschuwing helpt alleen als je er tijd voor hebt om te reageren. Meet je binnen het P-F-interval vaak genoeg, dan zie je het signaal voordat de storing komt.',
            'Een taak die niets voorkomt of te veel kost, is geen goede taak. Zonder goede taak kies je op gevolg: laten draaien als het alleen geld kost, herontwerpen als het gevaarlijk wordt.',
          ],
          simpler: [
            'Een kaars gaat sputteren voordat de vlam uitgaat. Kijk je regelmatig, dan zie je het sputteren nog op tijd om een nieuwe kaars klaar te zetten. Kijk je te zelden, dan merk je het pas als het donker is.',
            'Een wegwerpaansteker vervang je niet op een vast moment; je gebruikt hem tot hij leeg is en pakt dan een nieuwe, want leeg is niet gevaarlijk. Is leeg wel gevaarlijk, dan moet je de situatie anders inrichten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'interval',
          title: 'Het testinterval',
          teach: [
            'Voor het testinterval geeft Moubray een formule voor één beveiliging die willekeurig uitvalt: interval = 2 × MTBF (mean time between failures, gemiddelde tijd tussen storingen) × geaccepteerde onbeschikbaarheid, het deel van de tijd dat je accepteert dat hij niet werkt. Het is een benadering, omstreden bij systemen met een reserve.',
            'De vraag die een zwak preventief-onderhoudsplan (PM-plan) blootlegt: “Welke faalwijze pakt deze taak aan?” Veel plannen kopiëren de handleiding van de fabrikant (OEM). Volledige RCM kost veel workshoptijd, dus de meeste sites doen het alleen voor kritieke assets.',
          ],
          why: [
            'Hoe zeldzamer de beveiliging uitvalt en hoe meer onbeschikbaarheid je accepteert, hoe langer je kunt wachten met testen. De formule zet die twee naast elkaar.',
            'Een taak zonder faalwijze is een gewoonte, geen onderhoud. Elke taak moet iets tegenhouden, en volledige RCM loont vooral waar de gevolgen groot zijn.',
          ],
          simpler: [
            'Een schilderij hangt aan een haak. Hoe zeldzamer de haak loskomt en hoe meer risico je durft te nemen, hoe minder vaak je hoeft te kijken of hij nog vastzit.',
            'In een agenda vol vaste klusjes vraag je bij elk klusje wat het voorkomt. Klusjes die niets voorkomen, schrap je, zodat er tijd overblijft voor de klusjes die dat wel doen.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'case',
          title: 'Het koelwatersysteem',
          example: {
            kind: 'worked',
            text: 'Een RCM-workshop over het koelwatersysteem van een chemische fabriek. Pomp A draait; reservepomp B start automatisch als de druk zakt. In het PM-plan staat een maandelijkse visuele inspectie van pomp B: “geen lekkage, geen geluid, ziet er goed uit”. In acht jaar heeft niemand getest of pomp B echt start.\n\nDe begeleider van de workshop laat het team reservepomp B niet als afgedekt afvinken. Dat hij niet start, is een verborgen storing: in normaal bedrijf merkt niemand het, en je komt erachter op de dag dat pomp A tript (uitvalt op een storing). Een visuele check ziet lekkage, niet of de drukschakelaar, de besturing en de motor de pomp laten starten.\n\nHet team schrijft een failure-finding-taak: de druk laten zakken en controleren of pomp B start en levert. De MTBF van pomp B is zo’n 15 jaar en de fabriek accepteert 1% onbeschikbaarheid; de formule geeft ongeveer 0,3 jaar, dus een test elke drie à vier maanden. Daarna stellen ze dezelfde vraag over elke beveiliging in het systeem.',
            split: 'De begeleider',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een verborgen storing. Dat de reservepomp niet start, merk je pas op de dag dat je hem nodig hebt.”',
      recall: [
        {
          q: 'In een onderhoudsanalyse schrijf je op hoe een pomp kan falen, zodat je er een taak bij kunt kiezen. Welke regel is daarvoor bruikbaar?',
          options: [
            'Pomp kapot tijdens de nachtdienst',
            'Pomp heeft weer een probleem met de lagers',
            'Onderhoud aan de pomp is twee maanden te laat',
            'Lager loopt vast door te weinig vet',
          ],
          answer: 'Lager loopt vast door te weinig vet',
          why: 'Hier staat wat er faalt (het lager), hoe (het loopt vast) en waardoor (te weinig vet). Dus weet je wat je moet doen: beter smeren. Bij “pomp kapot” of “probleem met de lagers” weet je dat nog niet.',
        },
        {
          q: 'De riem van een ventilator knapt ongeveer eens per jaar. Een nieuwe is goedkoop en zit er in minuten op. Intussen gaat er niets verloren en loopt niemand gevaar. Een bedrijf biedt tweewekelijkse metingen aan, die slijtage vooraf laten zien. Wat adviseer je?',
          options: [
            'Accepteren: de slijtage is weken vooraf te zien, dus de bezoeken zien die op tijd',
            'Afwijzen: een jaar aan bezoeken kost meer dan één geknapte riem',
            'Accepteren: een storing voorkomen is goedkoper dan hem achteraf repareren',
            'Afwijzen: de bezoeken vinden de slijtage, maar voorkomen de storing zelf niet',
          ],
          answer: 'Afwijzen: een jaar aan bezoeken kost meer dan één geknapte riem',
          hint: 'Zet een jaar met de bezoeken naast een jaar zonder.',
          why: 'De metingen werken: ze vinden de slijtage op tijd. Maar je betaalt 26 bezoeken per jaar om één goedkope riem voor te zijn. Voorkomen loont pas als de storing meer kost dan de taak, of als iemand gevaar loopt.',
        },
        {
          q: 'Een overdrukventiel gaat open als de druk te hoog wordt. Dat is nog nooit nodig geweest. Welke onderhoudstaak past bij zo’n ventiel?',
          options: [
            'Op vaste tijden testen of het nog opengaat',
            'Laten zitten tot het faalt en het dan vervangen',
            'Een monteur er maandelijks naar laten kijken',
            'Maandelijks de trillingen van het ventiel meten',
          ],
          answer: 'Op vaste tijden testen of het nog opengaat',
          why: 'Zit het ventiel vast, dan merkt niemand dat, tot de druk te hoog wordt en het te laat is. Van buiten zie je het ook niet. Alleen een test op vaste tijden toont dat het opengaat. RCM noemt dat een failure-finding-test.',
        },
        {
          q: 'Een reservepomp test je met een interval van 2 × de MTBF × de onbeschikbaarheid die je accepteert. De MTBF is 10 jaar. Wat gebeurt er met het interval als de fabriek 4% in plaats van 2% onbeschikbaarheid accepteert?',
          options: [
            'Het interval blijft gelijk, want de MTBF verandert niet',
            'Het interval wordt twee keer zo kort',
            'Het interval wordt twee keer zo lang',
            'Het interval wordt tien keer zo lang',
          ],
          answer: 'Het interval wordt twee keer zo lang',
          why: 'Het interval volgt uit 2 × MTBF × onbeschikbaarheid, dus het groeit evenredig mee: tweemaal zoveel onbeschikbaarheid geeft tweemaal zo lange tussenpozen.',
        },
        {
          q: 'Als een onderdeel uitvalt, kost dat alleen de reparatie, en geen inspectie of vaste vervanging is die kosten waard. Wat zegt RCM, de methode om onderhoud te kiezen?',
          options: [
            'De asset direct vervangen door een duurder type',
            'Laten draaien tot de asset faalt en dan repareren',
            'Toch wekelijks inspecteren, voor de zekerheid',
            'Het onderdeel jaarlijks vervangen',
          ],
          answer: 'Laten draaien tot de asset faalt en dan repareren',
          why: 'Onderhoud moet meer opleveren dan het kost. Hier lukt dat niet, en niemand loopt gevaar, dus wachten tot het stukgaat is de goedkoopste keuze. Leg wel een onderdeel klaar als het vaak nodig is. Bij een veiligheidsrisico mag je dit niet kiezen.',
        },
        {
          q: 'RCM is een methode die met zeven vragen bepaalt welk onderhoud een machine nodig heeft. Welke van deze vragen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wie heeft de machine ingekocht?',
            'Hoe kan de machine haar werk niet meer goed doen?',
            'Wat merk je ervan als dat gebeurt?',
            'Welke taak kan dat voorspellen of voorkomen?',
          ],
          answers: ['Hoe kan de machine haar werk niet meer goed doen?', 'Wat merk je ervan als dat gebeurt?', 'Welke taak kan dat voorspellen of voorkomen?'],
          why: 'De vragen bouwen op elkaar: wat moet de machine, hoe kan dat misgaan, waardoor, wat merk je, hoe erg is het, wat kun je doen, en wat als er niets te doen is? Wie haar kocht verandert niets aan het onderhoud.',
        },
      ],
      practice: [
        {
          q: 'Je kiest voor vier onderdelen van een fabriek de onderhoudstaak die het best past. Welke situatie hoort bij welke taak?',
          kind: 'match',
          pairs: [
            ['Af en toe testen of het nog werkt', 'Een reservepomp die nooit hoeft te draaien'],
            ['De trillingen volgen', 'Lagerschade die weken van tevoren zichtbaar wordt'],
            ['Op een vaste leeftijd vervangen', 'Een onderdeel met een duidelijke slijtageleeftijd'],
            ['Het ontwerp aanpassen', 'Een gevaar dat met geen enkele taak klein genoeg wordt'],
          ],
          why: 'Een kapotte reservepomp merk je pas bij een test. Lagerschade kondigt zich aan, dus die kun je volgen. Bij slijtage op een vaste leeftijd ben je de storing voor. Helpt geen enkele taak tegen gevaar, dan moet het ontwerp anders.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. Het assetteam schrijft een nieuw onderhoudsplan voor de middenspanningsinstallaties (MS-installaties: de schakelaars en vermogensschakelaars die de kabels verbinden) in 3.000 middenspanningsruimtes, de kleine stations die een wijk voeden. Ze hebben de intervallen uit de OEM-handleiding overgenomen voor elk station.',
        ask: 'Wat vraag je?',
        model: 'Welke faalwijze pakt elke taak aan, en wat gebeurt er in het net als die optreedt? Ondersteunen onze eigen storings- en inspectiegegevens de OEM-intervallen, of zijn die geschreven voor zwaardere omstandigheden? Kunnen we eerst een echte RCM doen op de stationstypes met de zwaarste gevolgen, en de rest simpel houden?',
        rubric: [
          'Vraagt welke faalwijze elke taak aanpakt',
          'Vraagt of de intervallen gedekt zijn door eigen data van de netbeheerder',
          'Stelt voor volledige RCM te richten op de assets met de zwaarste gevolgen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat een verborgen storing is en waarom een visuele inspectie die niet afdekt.',
      terms: [
        {
          term: 'Verborgen storing',
          def: 'Een storing die niemand merkt in normaal bedrijf, meestal van een beveiliging of reserve-unit.',
        },
        {
          term: 'Failure-finding-taak',
          def: 'Een geplande test van een beveiliging of reserve-unit om te ontdekken of die nog werkt.',
        },
        {
          term: 'P-F-interval',
          def: 'De tijd tussen het eerste meetbare teken van falen (P) en de storing zelf (F).',
        },
        {
          term: 'Geaccepteerde onbeschikbaarheid',
          def: 'Het deel van de tijd dat de fabriek accepteert dat een beveiliging niet zou werken als die nodig is.',
        },
        {
          term: 'Laten draaien tot storing',
          def: 'Een asset bewust laten falen en dan repareren, als geen taak loont en een storing alleen reparatiekosten geeft.',
        },
      ],
    },
    {
      id: 'eng.reliability.program',
      gist: 'Een betrouwbaarheidsprogramma is een kringloop van data, analyse, aanpassing en meting; begin met bruikbare storingscodes en snelle winst, zoals een bad-actorlijst.',
      title: 'Een betrouwbaarheidsprogramma opzetten',
      pre: [
        {
          q: 'Een fabriek wil een betrouwbaarheidsprogramma starten: een blijvende inspanning om machines minder te laten uitvallen. Waar loopt het meestal als eerste op vast?',
          options: [
            'Op te weinig software die storingen vooraf voorspelt',
            'Op te weinig sensoren op de kritieke machines',
            'Op slechte storingsdata en storingen die de tijd opslokken',
            'Op een tekort aan budget voor nieuwe machines',
          ],
          answer: 'Op slechte storingsdata en storingen die de tijd opslokken',
          why: 'Wie de hele dag repareert, heeft geen uur over om storingen te voorkomen. En zonder goede gegevens weet niemand welke storing het vaakst terugkomt. Sensoren en software lossen dat niet op: ook daar moet iemand tijd voor hebben. Begin dus klein, met de paar ergste machines.',
        },
      ],
      parts: [
        {
          id: 'cycle',
          title: 'De kringloop en de data',
          model: { id: 'eng.reliability.program.cycle', after: 0 },
          teach: [
            'Een betrouwbaarheidsprogramma is een kringloop: storingsdata vastleggen, de slechtste assets analyseren, de onderhoudsstrategie of het ontwerp aanpassen, en het effect meten.\n\nDe data beginnen meestal in de werkorders in het CMMS, de onderhoudssoftware: asset, faalwijze, oorzaak, stilstand. Op de meeste sites staat er “defect” en “gerepareerd”. Breng eerst de storingscodes op orde, en houd de codelijst zo kort, een stuk of twaalf tot twintig, dat monteurs hem echt gebruiken.',
          ],
          why: [
            'Zonder bruikbare data weet je niet welke assets de slechtste zijn, en zonder meting weet je niet of een aanpassing werkte. Pas dan sluit de kringloop.',
          ],
          simpler: [
            'Wie een lastig muziekstuk instudeert, neemt zichzelf op, luistert waar het hapert, past de vingerzetting aan en neemt opnieuw op om te horen of het beter klinkt. Zo’n kringloop werkt alleen als de opname er echt is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'roles',
          title: 'Rollen en wrench time',
          teach: [
            'Rollen doen ertoe. Een reliability engineer analyseert en past de strategie aan; een werkvoorbereider (planner) maakt klussen klaar, met onderdelen, gereedschap en vergunningen, zodat monteurs hun tijd aan het werk zelf besteden; chefs sturen de planning; operators doen basisverzorging en melden vroege signalen.\n\nWordt de reliability engineer bij elke storing de vloer op getrokken, dan sterft het programma. Wrench time, het deel van een dienst dat echt aan handwerk opgaat, is in reactieve fabrieken vaak maar 25 tot 35%: een vuistregel uit planningshandboeken.',
          ],
          why: [
            'Wie analyseert, moet daar tijd voor houden, en wie repareert, moet niet naar onderdelen hoeven zoeken. Rollen scheiden beschermt allebei het werk dat het programma nodig heeft.',
          ],
          simpler: [
            'In een koor zingt iedereen, maar moet de dirigent steeds zelf bijspringen als iemand de toon mist, dan komt die niet meer aan dirigeren toe. Rollen werken alleen als ieder bij de eigen taak blijft.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wins',
          title: 'Bad actors en herhaalstoringen',
          teach: [
            'Quick wins bouwen draagvlak. Ten eerste een bad-actorlijst: een bad actor is een van de weinige assets die de meeste stilstand of kosten veroorzaken, dus zet de slechtste tien op een rij.\n\nTen tweede elke herhaalstoring: zelfde asset, zelfde faalwijze, drie keer of vaker in een jaar. Elk is een grondoorzaakanalyse (root-cause analysis) waard, een gestructureerde zoektocht naar de echte oorzaak, bijvoorbeeld door vijf keer “waarom” te vragen. Herhalingen vind je goedkoop in de data, en ze laten zien waar de vorige fix faalde.',
          ],
          why: [
            'Een klein deel van de assets veroorzaakt het grootste deel van het verlies, dus de eerste winst zit daar. Een herhaling betekent dat de oorzaak nog niet is weggenomen.',
          ],
          simpler: [
            'Bij een verhuurbedrijf voor steigers komen klachten binnen. Pak je de typen met de meeste klachten aan, dan verdwijnt het grootste deel snel. En komt dezelfde klacht terug, dan was de vorige oplossing niet de echte.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lube',
          title: 'Smering en PM-optimalisatie',
          teach: [
            'Ten derde smering. Verkeerd vet, te veel of te weinig: SKF, de lagerfabrikant, wijt zo’n derde van de voortijdige lageruitval aan slechte smering.\n\nTen vierde PM-optimalisatie: schrap taken voor preventief onderhoud die geen faalwijze aanpakken, en zet die uren in op taken die dat wel doen. Laat binnen drie maanden geld zien. Sceptici op de vloer hebben programma’s zien komen en gaan; een opgeloste bad actor overtuigt ze meer dan een slide.',
          ],
          why: [
            'Een lager heeft het juiste smeermiddel in de juiste hoeveelheid nodig, anders slijt het snel. Taken die niets voorkomen, nemen tijd weg van taken die dat wel doen.',
          ],
          simpler: [
            'Een hekscharnier dat droog draait, begint te piepen en slijt snel; te veel vet trekt juist zand aan. Het juiste smeermiddel in de juiste hoeveelheid voorkomt veel schade; te veel vet doet net zoveel kwaad als te weinig.',
          ],
          ask: ['r3', 'r6'],
        },
        {
          id: 'measure',
          title: 'Voorlopend en achterlopend',
          teach: [
            'Meet beide soorten resultaat. Een voorlopende indicator (leading indicator) laat zien dat het werk verandert voordat de resultaten dat doen: PM-compliance (geplande preventieve taken op tijd gedaan), het aandeel gepland werk, de backlog (werkvoorraad) in weken. Een achterlopende indicator (lagging) toont de uitkomst: MTBF (gemiddelde tijd tussen storingen), stilstand, kosten.\n\nReactieve sites plannen vaak minder dan de helft van hun werk; sterke sites het meeste (grove benchmark). De vraag die een vastlopend programma blootlegt: “Wie heeft hier elke week beschermde tijd voor, en wat leerden de laatste drie herhaalstoringen ons?”',
          ],
          why: [
            'Uitkomsten als stilstand bewegen pas maanden na een verandering. Maten voor het werk zelf laten eerder zien of het programma op koers ligt.',
          ],
          simpler: [
            'Wie wil afvallen, ziet de wandelingen en de gezonde maaltijden al vaker voorkomen lang voordat de weegschaal omlaag gaat. Wie alleen naar de weegschaal kijkt, denkt te vroeg dat het niet werkt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'De verpakkingsklant',
          example: {
            kind: 'faded',
            text: 'Een verpakkingsklant had vorig jaar 2.000 werkorders; 70% was storing. In 60% van de werkorders staat in het veld storingscode “overig”.\n\nDe enige reliability engineer staat de meeste dagen op de vloer om te helpen met storingen. De plantmanager heeft net een demo gezien van een AI-platform voor predictive maintenance, software die storingen voorspelt uit sensordata, en wil het kopen om “storingen voor te zijn”.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Rem de aankoop af zonder de ambitie dood te slaan. Het platform heeft goede data nodig en mensen met tijd om op de meldingen te reageren, en de site heeft nog geen van beide. Begin met het stilstandlog, dat meestal beter is dan de werkordercodes: maak een top-10 van bad actors en doe een echte grondoorzaakanalyse op de bovenste drie.\n\nBreng de storingscodes terug naar een stuk of twaalf, gekozen samen met de monteurs. Bescherm twee à drie dagen per week van de reliability engineer en volg het aandeel gepland werk. Loopt dat, pilot dan conditiebewaking op twee of drie A-assets, waar een waarschuwing echt verandert wat mensen doen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben het te druk met repareren om te voorkomen dat het stukgaat. Juist daarom beginnen we met de bad-actorlijst.”',
      recall: [
        {
          q: 'Een reactieve fabriek ziet dat de monteurs ongeveer 30% van een dienst aan handwerk besteden. De manager wil twee monteurs extra aannemen, want het team heeft geen handen over. Wat antwoord je?',
          options: [
            'Aannemen: met zo weinig handwerk is het team gewoon te klein voor het werk',
            'De monteurs trainen om sneller te werken, zodat het aandeel handwerk stijgt',
            'Eerst uitzoeken waar de rest van de dienst blijft en dat met planning oplossen',
            'Per monteur bijhouden hoeveel handwerk hij doet, om uit te zoeken wie traag is',
          ],
          answer: 'Eerst uitzoeken waar de rest van de dienst blijft en dat met planning oplossen',
          hint: 'Vraag je af wat het cijfer zegt over de capaciteit van het team.',
          why: '25 tot 35% handwerk is gewoon in een fabriek die van storing naar storing rent. De rest gaat op aan wachten, lopen en zoeken naar onderdelen en vergunningen. Met meer mensen wacht er alleen een groter team. Planning haalt dat verlies weg.',
        },
        {
          q: 'Monteurs kiezen de eerste code in een lijst van negentig storingscodes, dus de data zeggen weinig. Wat is de beste eerste oplossing?',
          options: [
            'Wachten tot de data beter zijn voordat je iets analyseert',
            'De lijst inkorten tot een dozijn codes die monteurs mee kiezen',
            'Software kopen die de slechte data voor je opschoont',
            'De monteurs opnieuw trainen op de bestaande codelijst',
          ],
          answer: 'De lijst inkorten tot een dozijn codes die monteurs mee kiezen',
          why: 'Bij negentig codes zoekt niemand met vieze handen de juiste op. Uit een korte lijst in hun eigen woorden kiezen monteurs wel goed, zeker als ze zelf meedachten. De oude data wordt er niet beter van, maar na een paar maanden kun je de nieuwe vertrouwen.',
        },
        {
          q: 'Een fabriek werkt aan minder storingen. Ze wil een cijfer dat deze maand al laat zien of ze op de goede weg is, voordat het aantal storingen daalt. Welk cijfer past?',
          hint: 'Welke maat kun je deze maand al zien bewegen, voordat er minder storingen zijn?',
          options: [
            'De uren stilstand op de lijn vorig kwartaal',
            'De tijd tussen storingen over dit jaar',
            'De onderhoudskosten per jaar voor de site',
            'Het deel van het werk dat vooraf is gepland',
          ],
          answer: 'Het deel van het werk dat vooraf is gepland',
          why: 'Wie meer werk vooraf plant, ziet dat meteen in dit cijfer. Minder stilstand en lagere kosten volgen pas maanden later. Zo kun je bijsturen voordat het te laat is. Een cijfer dat vooruitloopt op het resultaat heet een voorlopende indicator (leading indicator).',
        },
        {
          q: 'Elke maand maakt een monteur een tandwielkast open om erin te kijken. Verplicht is het niet, en je vindt geen storing die hij ermee voorkomt. Hij zegt: “Een extra controle kan geen kwaad.” Wat doe je?',
          options: [
            'Laten staan, want hij kent deze machine het best',
            'Schrappen, en de uren aan een andere storing besteden',
            'Eens per kwartaal laten doen, als veilige middenweg',
            'Aan de operators geven, dan kost het geen monteur',
          ],
          answer: 'Schrappen, en de uren aan een andere storing besteden',
          why: 'Het kan wel kwaad: met elk openen komt er vuil in de kast. En de uren leveren niets op. Eens per kwartaal of door een operator blijft het een taak zonder doel. Een taak houd je als je kunt zeggen welke storing ze voorkomt.',
        },
        {
          q: 'Een fabriek zoekt de diepere oorzaak pas uit bij een herhaalstoring, want elke storing uitzoeken kost te veel tijd. Bij welke pomp doet ze dat?',
          hint: 'Een analyse kost tijd. Denk aan wat er gelijk moet zijn, en aan hoe vaak het terug moet komen.',
          options: [
            'In pomp A liep in één jaar drie keer hetzelfde lager vast',
            'Pomp B stond één keer een hele week stil, de langste stop van het jaar',
            'Pomp C kreeg een storing die de monteur niet zelf kon maken',
            'Pomp D had drie storingen: een lager, een zekering en een lekke slang',
          ],
          answer: 'In pomp A liep in één jaar drie keer hetzelfde lager vast',
          why: 'Loopt hetzelfde lager steeds weer vast, dan nam de reparatie de oorzaak niet weg, en komt de volgende storing ook. Drie keer per jaar is een gangbare grens. Pomp D had er ook drie, maar telkens iets anders. Een lange stop is ook een onderzoek waard, maar is nog geen herhaling.',
        },
        {
          q: 'Een programma om machines minder te laten uitvallen draait als een kringloop. In welke volgorde begin je?',
          kind: 'order',
          items: ['Leg de storingsdata vast', 'Zoek in die data de slechtste machines en analyseer ze', 'Verander de onderhoudsaanpak of het ontwerp van wat je vond', 'Meet of die verandering iets uithaalt'],
          why: 'Zonder data weet je niet welke machine het slechtst is, en zonder analyse niet wat je moet veranderen. Meten kan pas als de verandering een tijd loopt. Die meting is weer nieuwe data, dus begint de kringloop opnieuw.',
        },
        {
          q: 'Een fabriek wil dat haar machines minder vaak uitvallen, en wil binnen een paar maanden al verschil zien. Met welke acties begin je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De tien machines met de meeste problemen op een rij zetten', 'Extra preventieve taken toevoegen voor de zekerheid', 'De oorzaak wegnemen van een storing die steeds terugkomt', 'De smering op orde brengen: het juiste vet in de juiste hoeveelheid'],
          answers: ['De tien machines met de meeste problemen op een rij zetten', 'De oorzaak wegnemen van een storing die steeds terugkomt', 'De smering op orde brengen: het juiste vet in de juiste hoeveelheid'],
          why: 'Een paar machines en een paar steeds terugkerende storingen geven vaak de meeste stilstand, dus daar win je het snelst. Verkeerd smeren is een bekende oorzaak van lagerschade en goedkoop te verhelpen. Extra taken kosten juist uren die je niet hebt.',
        },
      ],
      practice: [],
      situation: {
        scene: 'Je zit in een stuurgroep bij een productieklant. De onderhoudsmanager meldt 95% PM-compliance, maar de storingsuren zijn in een jaar niet gedaald. De sponsor vraagt jou wat er aan de hand is.',
        ask: 'Wat vraag je?',
        model: 'Pakken onze PM-taken de faalwijzen aan die achter onze grootste stilstand zitten? Kunnen we de top-10 stilstandoorzaken naast de inhoud van de PM’s leggen en kijken waar ze overlappen? Ik wil ook zien wat “klaar” betekent bij een PM: gemeten waarden, of afgevinkte hokjes. En hoeveel herhaalstoringen hadden we dit jaar, en is er voor één daarvan een grondoorzaakanalyse gedaan?',
        rubric: [
          'Vraagt of PM-compliance wel de juiste taken meet',
          'Stelt voor de grootste stilstandoorzaken naast de PM-inhoud te leggen',
          'Vraagt naar PM-kwaliteit of herhaalstoringen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een betrouwbaarheidsprogramma begint met een bad-actorlijst en niet met een softwareplatform.',
      terms: [
        {
          term: 'Bad actor',
          def: 'Een van de weinige assets die de meeste stilstand of onderhoudskosten veroorzaken.',
        },
        {
          term: 'Wrench time',
          def: 'Het deel van een dienst dat een monteur echt aan handwerk besteedt.',
        },
        {
          term: 'PM-compliance',
          def: 'Het aandeel geplande preventieve onderhoudstaken dat op tijd is uitgevoerd.',
        },
        {
          term: 'Herhaalstoring',
          def: 'Dezelfde faalwijze op dezelfde asset die terugkomt, een teken dat de grondoorzaak niet is opgelost.',
        },
        {
          term: 'Voorlopende indicator',
          def: 'Een maat die beweegt voordat de resultaten dat doen en laat zien dat het werk verandert, zoals het aandeel gepland werk.',
        },
        {
          term: 'Achterlopende indicator',
          def: 'Een maat voor de uitkomst, zoals stilstand, MTBF of onderhoudskosten; die beweegt pas nadat het werk is veranderd.',
        },
      ],
    },
    {
      id: 'eng.reliability.assetmgmt',
      gist: 'Assetmanagement haalt waarde uit assets over hun hele levensduur; line of sight verbindt doelen met werkorders, en ISO 55001 vraagt criteria voor besluiten.',
      title: 'Assetmanagement en ISO 55001',
      pre: [
        {
          q: 'Een bedrijf krijgt een certificaat voor ISO 55001, de norm voor het beheer van machines en installaties. Wat laat dat certificaat zien?',
          hint: 'Zo’n certificaat toetst geen losse machine. Waar kijkt een norm voor managementsystemen wel naar?',
          options: [
            'Dat de machines en installaties in goede staat zijn',
            'Dat het volgens een vast systeem over zijn machines beslist',
            'Dat het onderhoud de handleidingen van de bouwers volgt',
            'Dat de machines in een onderhoudsprogramma op de computer staan',
          ],
          answer: 'Dat het volgens een vast systeem over zijn machines beslist',
          why: 'De norm toetst hoe het bedrijf kiest: zijn er doelen, plannen en regels voor beslissingen, en leert het ervan? Een machine kan dus versleten zijn terwijl het certificaat klopt, als dat een bewuste keuze is.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'Wat assetmanagement is',
          teach: [
            'Assetmanagement is wat een organisatie doet om waarde uit haar assets te halen over hun hele levensduur: plannen, kopen, gebruiken, onderhouden en afvoeren, met een afweging tussen kosten, risico en prestaties. Het is breder dan onderhoud.\n\nISO 55000 geeft de begrippen, het overzicht en de principes; ISO 55001 de eisen aan het managementsysteem waarop een bedrijf gecertificeerd kan worden; ISO 55002 de toelichting. ISO 55000 en 55001 zijn in 2024 herzien; de eerste edities zijn van 2014.',
          ],
          why: [
            'Een asset kost en levert gedurende zijn hele leven, niet alleen in het onderhoud. Wie het hele leven overziet, kan kosten, risico en prestatie tegen elkaar afwegen.',
          ],
          simpler: [
            'Een boom in een stadspark vraagt niet alleen snoeien. De boom wordt geplant, verzorgd en ooit gerooid. Goed beheer kijkt naar dat hele leven, en niet alleen naar de snoeironde van dit jaar.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sight',
          title: 'Line of sight',
          teach: [
            'Het kernidee is line of sight: een ononderbroken lijn van de bedrijfsdoelen, zoals leveringszekerheid, output of uitstoot, naar de assetmanagementdoelen, naar de plannen per assetklasse, tot aan de werkorders.\n\nHet document dat die vertaling maakt, is het SAMP, het strategic asset management plan (strategisch assetmanagementplan); daaronder hangen assetmanagementplannen per klasse, zoals pompen of middenspanningskabels. Is een taak niet terug te voeren op een doel, of heeft een doel geen plan, dan is de lijn gebroken.',
          ],
          why: [
            'Elke taak moet terug te voeren zijn op een doel van de organisatie. Waar die keten breekt, wordt werk gedaan zonder reden of een doel gehaald zonder plan.',
          ],
          simpler: [
            'Op een wandelroute staat bij elke splitsing een wegwijzer die naar de volgende verwijst, tot je bij de bestemming bent. Ontbreekt een wegwijzer, dan raak je de weg kwijt. Zo hoort ook elke werkorder naar een doel te wijzen.',
          ],
          ask: ['r0', 'r6'],
        },
        {
          id: 'criteria',
          title: 'Criteria voor besluiten',
          model: { id: 'eng.reliability.assetmgmt.criteria', after: 0 },
          teach: [
            'ISO 55001 vraagt om criteria voor besluiten over risico, levensduurkosten en prestaties. Die criteria bouw je met gereedschappen als kritikaliteit, FMECA, RCM, Weibull, reservedelen en levensduurkosten.\n\nEen buurnorm, IEC 60300-1, gaat over het beheren van bedrijfszekerheid (dependability): betrouwbaarheid, onderhoudbaarheid (hoe makkelijk je repareert) en ondersteunbaarheid (reservedelen, gereedschap, mensen) samen, beheerd vanaf het ontwerp. De kern: betrouwbaarheid erin ontwerpen is goedkoper dan hem er later in onderhouden.',
          ],
          why: [
            'Besluiten worden vergelijkbaar als ze dezelfde maatstaven gebruiken. Betrouwbaarheid vroeg in het ontwerp kost minder dan later repareren, omdat het ontwerp de kosten vastlegt.',
          ],
          simpler: [
            'Een balansweegschaal met vaste gewichten laat je pakketten eerlijk vergelijken. Zo maken vaste maatstaven voor risico, kosten en prestatie besluiten vergelijkbaar, en je legt ze beter vast voor het pakket wordt gekozen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'grid',
          title: 'Netbeheerders',
          teach: [
            'Netbeheerders zijn het schoolvoorbeeld: veel assets, lange levensduren, een toezichthouder die meekijkt. Nederlandse netbeheerders werken volgens NTA 8120, de Nederlandse norm voor assetmanagement van elektriciteits- en gasnetten, en een aantal heeft ook een ISO 55001-certificaat.\n\nMinder fabrikanten zijn gecertificeerd, maar de logica is dezelfde: capexbesluiten (grote investeringen) en onderhoudsstrategie horen in één systeem, beoordeeld met dezelfde criteria.',
          ],
          why: [
            'Veel assets met lange levensduren en een toezichthouder dwingen tot een vast systeem. Voor een fabriek geldt dezelfde logica: investeringen en onderhoud beslis je samen.',
          ],
          simpler: [
            'Een waterschap beheert dijken over grote afstanden, die generaties meegaan, onder toezicht van anderen. Dan loont een vast systeem waarin elk besluit over onderhoud of verhoging dezelfde lijn volgt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'traps',
          title: 'Valkuilen',
          teach: [
            'Valkuilen: certificering als doel, met mappen vol procedures terwijl besluiten nog steeds naar wie het hardst roept gaan; een assetregister dat te onvolledig is om er iets op te besluiten; finance, productie en onderhoud die elk hun eigen budget optimaliseren.\n\nDe scherpe vraag: “Laat me één recent vervangingsbesluit zien: welk doel, welk risico en welke levensduurvergelijking gaven de doorslag?”',
          ],
          why: [
            'Een systeem telt pas als het besluiten verandert. Papier en een eigen budget per afdeling laten de organisatie als geheel niets opleveren.',
          ],
          simpler: [
            'Wie een rijbewijs haalt door alleen de theorie van buiten te leren, heeft een papier maar kan nog niet inparkeren. Een certificaat zonder andere besluiten is hetzelfde: het bewijs bestaat, de vaardigheid niet.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'case',
          title: 'De verpakkingsgroep',
          example: {
            kind: 'faded',
            text: 'Een verpakkingsgroep met vier fabrieken wil binnen 12 maanden een ISO 55001-certificaat, “om de bank te laten zien”. Elke plantmanager beslist zelf over capex; de onderhoudsbudgetten zijn drie jaar lang met 10% per jaar gekort, en het aantal storingen stijgt.\n\nIn twee fabrieken ontbreekt zo’n 30% van de assets in het assetregister. Er is geen gezamenlijke kritikaliteitsmethode; elke fabriek rangschikt anders.',
            ask: 'Wat adviseer je de groepsdirectie?',
            reveal: 'Een certificaat in 12 maanden kan op papier, maar het verandert geen enkel besluit. Begin bij de inhoud: groepsdoelen vertaald in een SAMP; één kritikaliteitsmethode voor alle fabrieken; eerst de assetregisters van de kritieke assets compleet; één beslisregel voor vervangingen, op basis van risico in euro’s en levensduurkosten.\n\nTest het in één fabriek en rol het dan uit. Toets ook de bezuinigingen: wat zijn de kosten van onbetrouwbaarheid nu, vergeleken met drie jaar geleden? Certificering komt als laatste, als controle dat het systeem werkt.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “We zijn door de audit. De mappen zijn prachtig. Niemand heeft ze sindsdien opengeslagen.”',
      recall: [
        {
          q: 'De directie van een netbeheerder wil minder uitval. Het team voor pompen en het team voor kabels hebben elk een eigen plan, maar niemand kan zeggen hoeveel elk plan aan dat doel bijdraagt. Welk document mist er?',
          hint: 'Wat staat er nu tussen het doel van de directie en het werk van de teams?',
          options: [
            'Een register dat per asset de staat en de uitval bijhoudt',
            'Een berekening die per vervanging de levensduurkosten optelt',
            'Een norm die per soort asset het onderhoud voorschrijft',
            'Een plan dat het doel vertaalt naar keuzes per soort asset',
          ],
          answer: 'Een plan dat het doel vertaalt naar keuzes per soort asset',
          why: '“Minder uitval” zegt een team nog niet wat het moet doen. Het SAMP, het strategisch assetmanagementplan, maakt er keuzes van: hoeveel uitval is acceptabel, en wat vraagt dat van pompen of kabels? Een register en een kostenberekening helpen bij die keuzes, maar leggen de verbinding met het doel niet.',
        },
        {
          q: 'Een machine is bedrijfszeker als je erop kunt rekenen dat ze werkt wanneer je haar nodig hebt. Welke drie dingen horen daarbij volgens de norm IEC 60300?',
          options: [
            'Lage kosten, een goede kwaliteit en een korte levertijd',
            'Weinig storingen, makkelijk herstel en hulp bij de hand',
            'Een veilige machine, veel draaiuren en lage kosten',
            'Veel draaiuren, een hoge snelheid en weinig afkeur',
          ],
          answer: 'Weinig storingen, makkelijk herstel en hulp bij de hand',
          why: 'Het gaat om drie vragen: hoe vaak gaat ze stuk, hoe makkelijk krijg je haar weer aan de praat, en zijn de mensen, onderdelen en gereedschappen er? De norm noemt dat betrouwbaarheid, onderhoudbaarheid en ondersteunbaarheid.',
        },
        {
          q: 'Bij een derde van de werkorders kan niemand zeggen aan welk doel van het bedrijf ze bijdragen. Monteurs weten zeker dat een deel ervan nodig is, maar niet meer waarom. Wat doe je?',
          options: [
            'De werkorders zonder bekend doel stoppen, en zien wat er misgaat',
            'Per soort werk nagaan of er een doel bij hoort, en anders schrappen',
            'Een procedure invoeren waarin nieuwe werkorders een doel krijgen',
            'Meer werkorders nakijken, zodat het aandeel zeker klopt',
          ],
          answer: 'Per soort werk nagaan of er een doel bij hoort, en anders schrappen',
          why: 'Er zit werk tussen dat nodig is, en werk dat uren kost voor niets. Dat verschil zie je pas als je per soort kijkt. Meteen stoppen is gevaarlijk: misschien test zo’n order een beveiliging. Een procedure voor nieuwe orders is zinvol, maar laat het oude werk liggen.',
        },
        {
          q: 'Finance, productie en onderhoud houden elk hun eigen budget zo laag mogelijk. Wat betekent dat voor het bedrijf als geheel?',
          options: [
            'Het verliest, want kosten schuiven naar een andere afdeling',
            'Het wint, want beter bewaakte budgetten geven betere besluiten',
            'Het wint, want drie lage budgetten geven samen lage kosten',
            'Het merkt niets, zolang de drie binnen hun budget blijven',
          ],
          answer: 'Het verliest, want kosten schuiven naar een andere afdeling',
          why: 'Bespaart onderhoud op smeren, dan betaalt productie later met stilstand. Op papier haalt onderhoud zijn budget, maar het bedrijf verliest. Kijk daarom bij een besluit naar de kosten van alle afdelingen samen.',
        },
        {
          q: 'Een fabriek wil een certificaat voor de manier waarop ze haar machines beheert. Welke norm heeft ze daarvoor nodig?',
          options: ['ISO 55000, met de begrippen en de principes', 'ISO 55001, met de eisen aan het beheer', 'ISO 55002, met uitleg over hoe je de norm uitvoert', 'NTA 8120, voor beheerders van stroom- en gasnetten'],
          answer: 'ISO 55001, met de eisen aan het beheer',
          why: 'Een certificaat krijg je als je aan eisen voldoet, en die staan in ISO 55001. ISO 55000 legt de begrippen uit en ISO 55002 helpt bij de uitvoering. NTA 8120 stelt wel eisen, maar is voor netbeheerders gemaakt.',
        },
        {
          q: 'Assetmanagement is met vaste regels kiezen wanneer je installaties onderhoudt of vervangt. Beheerders van stroom- en gasnetten zijn er het bekendste voorbeeld van. Waarom juist zij?',
          options: [
            'Hun installaties gaan vaker stuk dan die van een fabriek',
            'Hun installaties lijken op elkaar, dus één plan is genoeg',
            'Hun installaties gaan lang mee, en een toezichthouder kijkt mee',
            'Hun installaties zijn van de overheid, dus de wet kiest voor hen',
          ],
          answer: 'Hun installaties gaan lang mee, en een toezichthouder kijkt mee',
          why: 'Een kabel ligt er tientallen jaren, dus een keuze van nu werkt lang door. En de toezichthouder vraagt waarom een netbeheerder juist dit vervangt en iets anders niet. Zonder vaste regels kan hij dat niet uitleggen. De wet kiest niet voor hem. Fabrieken kunnen dezelfde aanpak gebruiken.',
        },
        {
          q: 'Elk werk aan een asset moet terug te voeren zijn op een doel (line of sight). Zet die keten van boven naar beneden.',
          kind: 'order',
          items: ['Bedrijfsdoelen', 'Assetmanagementdoelen', 'Plannen per assetklasse', 'Werkorders'],
          why: 'Elke laag haalt haar richting uit de laag erboven. Zonder bedrijfsdoel weet je niet wat de machines moeten opleveren, en zonder plan is een werkorder een los klusje. Zo kan een monteur uitleggen waarom zijn werk nodig is.',
        },
      ],
      practice: [
        {
          q: 'In assetmanagement, het sturen op de waarde van assets, kom je deze begrippen tegen. Wat is elk ervan?',
          kind: 'match',
          pairs: [
            ['SAMP', 'Vertaalt bedrijfsdoelen naar assetmanagementdoelen en plannen'],
            ['ISO 55001', 'De norm met de eisen aan een assetmanagementsysteem'],
            ['Line of sight', 'Lijn van bedrijfsdoelen tot aan de werkorders'],
            ['NTA 8120', 'Nederlandse norm voor assetmanagement van energienetten'],
          ],
          why: 'ISO 55001 vraagt dat je onderhoud aan je doelen koppelt. Het SAMP beschrijft hoe, en de line of sight is het resultaat: van elke werkorder kun je zeggen welk doel ze dient. NTA 8120 doet dit voor Nederlandse netbeheerders.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. De directie wil volgend jaar een ISO 55001-audit. Het assetteam stelt voor eerst alle 140 procedures te herschrijven.',
        ask: 'Wat stel je voor?',
        model: 'Voordat we procedures herschrijven: kunnen we één assetklasse nemen, zeg middenspanningskabels, en de line of sight van begin tot eind laten zien? Welk bedrijfsdoel, welke risicocriteria, welk plan, welke werkorders, en één recent besluit met de onderbouwing. Waar die keten breekt, zit het echte werk. De auditor wil zien dat besluiten criteria volgen, niet meer papier.',
        rubric: [
          'Stelt voor één assetklasse van begin tot eind te volgen',
          'Richt zich op besluiten en criteria in plaats van documenten',
          'Gebruikt de gevonden gaten om prioriteiten te stellen',
        ],
      },
      sayIt: 'Leg een directielid in 60 seconden uit wat ISO 55001 vraagt en waarom een certificaat alleen weinig bewijst.',
      terms: [
        {
          term: 'Assetmanagement',
          def: 'Wat een organisatie doet om waarde uit haar assets te halen over hun hele levensduur, met een afweging tussen kosten, risico en prestaties.',
        },
        {
          term: 'ISO 55001',
          def: 'De norm met de eisen aan een assetmanagementsysteem; bedrijven kunnen erop gecertificeerd worden (herzien in 2024).',
        },
        {
          term: 'Line of sight',
          def: 'De ononderbroken lijn van bedrijfsdoelen naar assetplannen en verder tot aan de afzonderlijke werkorders.',
        },
        {
          term: 'SAMP',
          def: 'Strategic asset management plan (strategisch assetmanagementplan): vertaalt bedrijfsdoelen naar assetmanagementdoelen en plannen.',
        },
        {
          term: 'Bedrijfszekerheid',
          def: 'Betrouwbaarheid, onderhoudbaarheid en ondersteunbaarheid samen, zoals IEC 60300 ze behandelt.',
        },
        {
          term: 'NTA 8120',
          def: 'De Nederlandse norm voor assetmanagement van elektriciteits- en gasnetten.',
        },
      ],
    },
    // Topic: Betrouwbaarheidsdata en besluiten
    {
      id: 'eng.reliability.mtbf',
      gist: 'MTBF is geen levensduur maar de inverse van de faalkans; bij een constante faalkans haalt maar ongeveer een derde van de units de MTBF.',
      title: 'Betrouwbaarheid in getallen: kans, faalkans en MTBF',
      pre: [
        {
          q: 'Een netbeheerder heeft 2.000 distributietransformatoren en er vallen er zo’n 10 per jaar uit. Dat geeft een MTBF van 200 jaar per transformator. Gaat een transformator 200 jaar mee?',
          options: [
            'Ja, dat is de gemiddelde levensduur van één trafo',
            'Ja, zolang de units goed onderhouden worden',
            'Nee: het betekent dat de helft na 100 jaar is uitgevallen',
            'Nee: het zegt hoe vaak ze nu falen, geen levensduur',
          ],
          answer: 'Nee: het zegt hoe vaak ze nu falen, geen levensduur',
          why: 'De MTBF komt uit de willekeurige storingen in het huidige park. Slijtage na 40 tot 60 jaar zit helemaal niet in die getallen.',
        },
      ],
      parts: [
        {
          id: 'reliab',
          title: 'Betrouwbaarheid als getal',
          teach: [
            'Betrouwbaarheid (reliability) als getal is de kans dat een asset na een bepaalde tijd onder vastgelegde omstandigheden nog werkt, geschreven als R(t). R(1 jaar) = 0,95 betekent dat 95 van de 100 units naar verwachting een jaar zonder storing draaien.\n\nBij één machine volg je de MTBF en de MTTR (mean time to repair, gemiddelde reparatietijd) uit de storingslijst. Hier gaat het om wat die getallen voor een heel park betekenen, en wat niet.',
          ],
          why: [
            'Een kans per unit laat zich omrekenen naar een aantal units in een park. Zo wordt een getal over de tijd een verwachting voor het hele park.',
          ],
          simpler: [
            'Van een doos batterijen werken er na een jaar in de la nog de meeste. Dat deel is de kans dat een batterij na een jaar nog werkt, en daarmee kun je voorspellen hoeveel er in een grote doos nog goed zijn.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rate',
          title: 'Faalkans en MTBF',
          teach: [
            'Uit parkdata haal je een faalkans (failure rate): storingen gedeeld door de tijd die alle units samen draaiden. 2.000 transformatoren gedurende één jaar zijn 2.000 unitjaren (unit-years); 10 storingen geven 0,005 per unitjaar, 0,5% per jaar.\n\nDe MTBF (mean time between failures, gemiddelde tijd tussen storingen) is één gedeeld door die faalkans: 200 jaar. Voor onderdelen die je weggooit in plaats van repareert, zoals een lager of een zekering, zeggen engineers MTTF, mean time to failure.',
          ],
          why: [
            'Een park draait veel meer uren dan één unit, dus je telt de uren van alle units op. Eén gedeeld door de faalkans geeft de gemiddelde tijd tussen storingen.',
          ],
          simpler: [
            'Tel in een stad alle uren die alle stoplichten samen brandden en deel het aantal uitvallers daardoor. Dan weet je hoe vaak per uur een stoplicht uitvalt, en dat getal omdraaien geeft de gemiddelde tijd tussen uitval.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'notlife',
          title: 'MTBF is geen levensduur',
          teach: [
            'MTBF is geen levensduur. De 200 jaar beschrijft de willekeurige storingen van het huidige park, vooral jonge en middelbare units; slijtage na 40 tot 60 jaar zit er niet in.\n\nHetzelfde geldt voor een datasheet: een harde schijf met “1,2 miljoen uur MTBF” draait geen 137 jaar. Het betekent dat binnen zijn ontwerplevensduur ruwweg 0,7% van de schijven per draaijaar uitvalt.',
          ],
          why: [
            'De MTBF komt uit hoe vaak het park nu uitvalt en zegt niets over wanneer een enkele unit versleten is. Slijtage komt pas later en zit er nog niet in.',
          ],
          simpler: [
            'Dat er in een groot bos gemiddeld elke week wel ergens een tak afbreekt, zegt niets over hoe lang een tak blijft zitten. Het zegt hoe vaak het in het hele bos gebeurt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'const',
          title: 'Constante faalkans',
          model: { id: 'eng.reliability.mtbf.const', after: 0 },
          teach: [
            'Is uitval willekeurig, dan heb je een constante faalkans (constant failure rate, Weibull-bèta rond 1), en R(t) = e^(−t ÷ MTBF). Op t = MTBF is R ongeveer 37%: maar ongeveer een derde van de units haalt de MTBF.\n\nVoor korte tijden is R ongeveer 1 − t ÷ MTBF. Een pomp met een MTBF van 5 jaar heeft zo’n 82% kans op een jaar zonder storing. Bij een constante faalkans tellen de faalkansen van onderdelen in serie gewoon op.',
          ],
          why: ['Bij willekeurige uitval is elk moment even riskant, dus vallen er ook vroeg al units uit. Daardoor haalt maar een minderheid de MTBF.'],
          simpler: [
            'Gooi je een dobbelsteen tot een bepaald getal komt, dan is het gemiddeld aantal worpen een eerlijke verwachting. Toch zijn veel spelers op dat moment nog niet klaar.',
          ],
          ask: ['r1'],
        },
        {
          id: 'traps',
          title: 'Valkuilen',
          teach: [
            'Valkuilen: een MTBF uit drie storingen, wat nauwelijks meer is dan een gok; kalenderuren en draaiuren door elkaar; en MTBF’s middelen in plaats van faalkansen optellen.\n\nDe scherpe vraag bij elke MTBF: “In welke uren, uit hoeveel storingen, en over welke leeftijden?” Een getal van een leverancier uit een handboekvoorspelling kan ver afliggen van wat jouw site ziet.',
          ],
          why: [
            'Een getal is zo goed als de uren en storingen erachter. Met weinig storingen of verkeerde uren zegt het gemiddelde weinig over het park.',
          ],
          simpler: [
            'Een attractie in een pretpark is alleen in het seizoen open. Meet je storingen per kalenderuur in plaats van per draaiuur, dan lijkt de attractie betrouwbaarder dan ze is. En een attractie met weinig historie zegt weinig.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'case',
          title: 'De transportbandaandrijvingen',
          example: {
            kind: 'worked',
            text: 'Een distributiecentrum heeft 120 identieke transportbandaandrijvingen, die elk 6.000 uur per jaar draaien. In twee jaar vielen er 18 aandrijvingen uit.\n\nDat zijn 1.440.000 unituren en dus een faalkans van zo’n 0,0000125 per uur. De MTBF is 80.000 draaiuren, zo’n 13 jaar draaien.\n\nVerwachte storingen per jaar in het hele park: 9. De kans dat één aandrijving een jaar zonder storing draait, bij willekeurige uitval: ongeveer 93%.\n\nHet magazijn rekent dus op zo’n negen aandrijvingsstoringen per jaar, niet op “MTBF 13 jaar, dus er gaat niets stuk”.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “MTBF tweehonderd jaar? Prima, voor het park. Vertel me hoeveel er komende winter uitvallen.”',
      recall: [
        {
          q: 'Een site heeft 500 identieke afsluiters en telt de storingen in één jaar. Hoe kom je aan de faalkans?',
          options: [
            'Deel de storingen door de leeftijd van de oudste afsluiter',
            'Deel het aantal afsluiters door het aantal reparaties',
            'Deel de storingen door de unitjaren die de afsluiters draaiden',
            'Deel de unitjaren door de kosten van de storingen',
          ],
          answer: 'Deel de storingen door de unitjaren die de afsluiters draaiden',
          why: 'Vijfhonderd afsluiters die een jaar draaien geven samen 500 draaijaren. Vallen er 5 uit, dan is de kans 5 op 500: 1% per jaar. De leeftijd van de oudste zegt niets over wat de andere 499 deden. Reparaties en kosten zijn andere vragen.',
        },
        {
          q: 'Een soort motor valt willekeurig uit, met een gemiddelde tijd tussen storingen (MTBF) van 10 jaar. Elk jaar valt dus ongeveer 1 op de 10 motoren uit die nog draaien. Welke uitspraak klopt het best?',
          options: [
            'De meeste halen het eerste jaar; ruim een derde haalt 10 jaar',
            'Bijna geen motor komt het eerste jaar door zonder storing',
            'De helft haalt 10 jaar, want dat is de gemiddelde tijd',
            'Een motor draait ongeveer 10 jaar en valt dan voorgoed uit',
          ],
          answer: 'De meeste halen het eerste jaar; ruim een derde haalt 10 jaar',
          why: 'Na één jaar draait nog ongeveer 90%. Daarna gaat er elk jaar weer zo’n 10% af van wat over is, en na 10 jaar is nog ruim een derde over. Een gemiddelde van 10 jaar is dus geen belofte dat een motor zo lang meegaat.',
        },
        {
          q: 'Honderd lampen vallen willekeurig uit. Per maand valt ongeveer 10% uit van de lampen die dan nog branden. De gemiddelde tijd tot uitval (MTBF) is daarom ongeveer 10 maanden. Hoeveel branden er na die 10 maanden nog ongeveer?',
          options: ['Ongeveer 63', 'Ongeveer 90', 'Ongeveer 37', 'Ongeveer 50'],
          answer: 'Ongeveer 37',
          why: 'Na één maand zijn er 90, na twee 81, na drie 73. Zo kom je na tien maanden uit op ruim een derde. De precieze waarde bij willekeurige uitval is 37%. Reken bij een MTBF dus niet op de helft: 63% is dan al uitgevallen.',
        },
        {
          q: 'Een machine stopt zodra een van haar twee onderdelen uitvalt. Van beide weet je hoeveel storingen per jaar ze gemiddeld geven. Hoeveel storingen per jaar verwacht je voor de machine?',
          options: [
            'Het gemiddelde van de twee aantallen',
            'De twee aantallen met elkaar vermenigvuldigd',
            'Het laagste van de twee aantallen',
            'De twee aantallen bij elkaar opgeteld',
          ],
          answer: 'De twee aantallen bij elkaar opgeteld',
          why: 'Elke storing van het ene én van het andere onderdeel legt de machine stil, dus ze tellen allemaal mee. Geeft het ene 0,2 en het andere 0,3 storing per jaar, dan stopt de machine 0,5 keer per jaar. Zo’n opstelling heet in serie.',
        },
        {
          q: 'De betrouwbaarheid van een soort unit na 1 jaar, geschreven als R(1 jaar), is 0,95. Wat betekent dat voor een groot park van die units?',
          options: [
            'Na een jaar is naar verwachting ongeveer 5% van het park uitgevallen',
            'Een unit gaat gemiddeld ongeveer 0,95 jaar mee en slijt dan',
            'Na een jaar is naar verwachting ongeveer 95% van het park uitgevallen',
            'Na een jaar is 5% van de storingsoorzaken opgelost',
          ],
          answer: 'Na een jaar is naar verwachting ongeveer 5% van het park uitgevallen',
          why: 'De R staat voor reliability: de kans dat één unit het jaar zonder storing doorkomt. Bij duizend units draaien er na een jaar dus nog zo’n 950. Hoe lang een unit gemiddeld meegaat, zegt dit getal niet.',
        },
        {
          q: 'Een fabrikant noemt voor een kabelsoort een MTBF (gemiddelde tijd tussen storingen) van 100 jaar. Jouw bedrijf heeft 100 van die kabels. Wat mag je verwachten?',
          options: [
            'Dat een kabel ongeveer 100 jaar meegaat',
            'Dat na 100 jaar de helft is uitgevallen',
            'Dat je ze na 100 jaar moet vervangen',
            'Dat er ongeveer één kabel per jaar uitvalt',
          ],
          answer: 'Dat er ongeveer één kabel per jaar uitvalt',
          why: 'De MTBF komt uit de storingen van een grote groep kabels: per 100 kabeljaren is er één storing. Met 100 kabels maak je elk jaar 100 kabeljaren. Hoe oud één kabel wordt, zegt het getal niet, want slijtage zit er niet in.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek heeft honderden gelijke kleppen en telt hoeveel er per jaar uitvallen. Daaruit wil je de MTBF halen: de gemiddelde tijd tussen twee storingen van één klep. Zet de stappen op volgorde.',
          kind: 'order',
          items: ['Tel van alle kleppen de draaijaren bij elkaar op', 'Deel het aantal storingen door dat totaal aan jaren', 'Deel 1 door die uitkomst, de kans op uitval per jaar'],
          why: 'Vijfhonderd kleppen die elk een jaar draaien geven 500 unitjaren. Vallen er 5 uit, dan is de kans 5 gedeeld door 500: 1% per jaar. Eén gedeeld door 1% geeft een MTBF van 100 jaar. Elke stap heeft het getal van de vorige nodig.',
        },
        {
          q: 'De MTBF is de gemiddelde tijd tussen storingen: de draaitijd gedeeld door het aantal storingen. Wat maakt zo’n getal misleidend? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Rekenen met een lange reeks storingen',
            'Rekenen met maar drie storingen',
            'Soms kalenderuren tellen en soms draaiuren',
            'Voor een hele lijn de MTBF’s van de machines middelen',
          ],
          answers: [
            'Rekenen met maar drie storingen',
            'Soms kalenderuren tellen en soms draaiuren',
            'Voor een hele lijn de MTBF’s van de machines middelen',
          ],
          why: 'Bij drie storingen beslist toeval over de uitkomst. Kalenderuren tellen ook de tijd dat een machine uitstaat. En twee machines van elk 10 jaar achter elkaar geven samen elke 5 jaar een storing, terwijl het gemiddelde 10 blijft zeggen.',
        },
      ],
      situation: {
        scene: 'Je bent bij een fabrikant die 40 nieuwe servoregelaars koopt. De leverancier noemt een MTBF van 50.000 uur. De inkoper zegt: “Dan gaan ze bijna zes jaar mee bij dag en nacht draaien. We hebben geen reserve nodig.”',
        ask: 'Wat zeg en vraag je?',
        model: 'MTBF is geen levensduur. Met 40 regelaars die 8.760 uur per jaar draaien, geeft 40 × 8.760 ÷ 50.000 ongeveer zeven storingen per jaar, als dat getal klopt. Komt het uit velddata of uit een handboekvoorspelling, en bij welke kasttemperatuur? Laten we een paar reserves houden voor de bottleneckmachines en in het eerste jaar onze eigen faalkans bijhouden.',
        rubric: [
          'Legt uit dat MTBF geen levensduur is',
          'Rekent het verwachte aantal storingen per jaar voor het park uit',
          'Vraagt waar het getal vandaan komt en onder welke omstandigheden',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom een MTBF van 50.000 uur niet betekent dat een onderdeel 50.000 uur meegaat.',
      terms: [
        {
          term: 'Betrouwbaarheid',
          def: 'De kans dat een asset na een bepaalde tijd onder vastgelegde omstandigheden nog werkt, geschreven als R(t).',
        },
        {
          term: 'Unitjaren',
          def: 'De totale tijd die alle units in een park samen draaiden, zoals 2.000 units gedurende één jaar.',
        },
        {
          term: 'MTBF',
          def: 'Mean time between failures: draaitijd gedeeld door het aantal storingen.',
        },
        {
          term: 'MTTF',
          def: 'Mean time to failure: de MTBF van onderdelen die je weggooit in plaats van repareert.',
        },
        {
          term: 'Constante faalkans',
          def: 'Een faalkans die niet verandert met de leeftijd, zoals bij willekeurige uitval; dan R(t) = e^(−t ÷ MTBF).',
        },
      ],
    },
    {
      id: 'eng.reliability.availability',
      gist: 'Operationele beschikbaarheid telt ook het wachten, vaak het grootste deel van de stilstand; meld hoe vaak en hoe lang, niet alleen het percentage.',
      title: 'Beschikbaarheid en waar de stilstand blijft',
      pre: [
        {
          q: 'Een pomp valt ongeveer elke 2.000 draaiuren uit. De reparatie zelf duurt 4 uur, maar wachten op de monteur en de onderdelen kost er per storing 20 uur bij. Welke verandering verhoogt zijn beschikbaarheid het meest?',
          options: [
            'Onderdelen ter plaatse en een oproepbare monteur',
            'Een snellere reparatie die één uur scheelt',
            'Een nieuwe pomp met 10% langere tijd tussen storingen',
            'Een extra inspectieronde langs de pomp',
          ],
          answer: 'Onderdelen ter plaatse en een oproepbare monteur',
          why: 'Twintig van de 24 verloren uren per storing zijn wachten. Dat wachten terugbrengen tot een paar uur scheelt veel meer dan een uur van de reparatie of 10% meer tijd tussen storingen.',
        },
      ],
      parts: [
        {
          id: 'split',
          title: 'Twee soorten beschikbaarheid',
          teach: [
            'Beschikbaarheid is MTBF ÷ (MTBF + MTTR): het deel van de tijd dat de asset kan draaien.\n\nHandboeken splitsen hem in tweeën. Inherente beschikbaarheid (inherent availability) telt alleen de actieve reparatietijd (active repair time), het echte sleutelwerk: wat het ontwerp en de vaardigheid van de monteurs toelaten. Operationele beschikbaarheid (operational availability) telt de hele stop, van storing tot weer draaien, en dat is wat een MTTR uit de storingslijst je geeft.',
          ],
          why: ['Wie alleen het sleutelwerk telt, ziet wat het ontwerp toelaat. Wie de hele stop telt, ziet wat de fabriek echt beleeft.'],
          simpler: [
            'Een bezoek aan de tandarts duurt zelf kort. Maar de afwezigheid van je werk telt ook het wachten, de formulieren en het zoeken naar een vrije stoel. Alleen de behandeling is inherent; de hele afwezigheid is operationeel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wait',
          title: 'Waar de tijd blijft',
          teach: [
            'Het verschil is het wachten: de storing opmerken, een monteur vinden, een werkvergunning krijgen, en de logistieke wachttijd (logistic delay) op onderdelen. Voorbeeld: bij een MTBF van 2.000 uur en 4 uur actieve reparatie is de inherente beschikbaarheid 99,80%.\n\nTel je 20 uur wachten op, dan is de hele stop 24 uur en daalt de operationele beschikbaarheid naar 98,81%. Bij 8.000 draaiuren per jaar zijn dat 4 storingen: 96 uur verloren in plaats van 16.',
          ],
          why: [
            'Wachten telt even zwaar als repareren, want de machine staat in beide gevallen stil. Bij veel wachten per storing loopt de verloren tijd snel op.',
          ],
          simpler: [
            'Zelf invullen van een paspoortaanvraag kost weinig tijd, maar op een afspraak, op de pasfoto en op de bezorging wachten kost dagen. Het wachten is het grootste deel van de tijd tot je het document hebt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'lever',
          title: 'Reservedelen en reactietijd',
          model: { id: 'eng.reliability.availability.lever', after: 0 },
          teach: [
            'In veel fabrieken is wachten het grootste deel van de stilstand, niet de reparatie. Daarmee zijn reservedelen en reactietijd net zo goed betrouwbaarheidshefbomen als de MTBF: een deel op de plank naast de lijn, een kit klaar voor de klus, een monteur met consignatiedienst (oproepbaar, on call) voor de bottleneck.\n\nHoeveel van zo’n deel je op voorraad houdt, is een eigen afweging tussen kosten en risico.',
          ],
          why: [
            'Stilstand per storing hangt af van de reparatie én van het wachten. Wie het wachten verkort, wint evenveel tijd als wie de storing zelf zeldzamer maakt.',
          ],
          simpler: [
            'Wie een reservesleutel in een sleutelkastje bij de poort heeft, staat veel korter buiten dan wie een slotenmaker moet laten komen. Dichtbij en klaar scheelt meer dan sneller sleutelen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cost',
          title: 'Wat stilstand kost',
          teach: [
            'Stilstandkosten per jaar = storingen per jaar × uren stil per storing × kosten per uur. De kosten per uur zijn alleen gemiste marge waar de productie echt verloren gaat, op een bottleneck of een uitverkochte lijn; elders zijn het vooral overuren om in te halen.\n\nBij 4 storingen van 24 uur en €1.200 per uur is dat €115.200 per jaar. Brengt het wachten de stop terug naar 8 uur, dan is het nog €38.400: een besparing van €76.800 per jaar.',
          ],
          why: ['Stilstand kost alleen echt geld als de productie niet meer is in te halen. Waar dat wel kan, zitten de kosten in het inhalen.'],
          simpler: [
            'Een kapper die een uur dicht is, mist alleen de klanten die niet terugkomen. Een klant die de volgende dag komt, wordt gewoon later geholpen en kost hooguit extra moeite.',
          ],
          ask: ['r1'],
        },
        {
          id: 'report',
          title: 'Percentage en patroon',
          teach: [
            'Beschikbaarheid alleen kan misleiden. 99% klinkt hoog, maar bij een asset die het hele jaar draait is dat 87,6 uur stil. Dezelfde 99% uit één lange stop of vijftig korte doet anders pijn: korte, vaak voorkomende stops verstoren kwaliteit en opstarten.',
            'Netbeheerders splitsen uitvalminuten net zo: in 2024 zat een Nederlandse klant door onvoorziene onderbrekingen zo’n 24 minuten zonder stroom, uit zo’n 0,34 onderbrekingen van elk zo’n 70 minuten (Netbeheer Nederland). Meld altijd hoe vaak en hoe lang, niet alleen het percentage.',
          ],
          why: [
            'Een percentage verbergt hoe de stilstand is verdeeld. Veel korte stops en weinig lange stops geven hetzelfde getal maar een ander probleem.',
            'Uitvalduur is frequentie maal duur. Die twee zijn verschillende knoppen, dus je rapporteert ze apart.',
          ],
          simpler: [
            'Een trein die de meeste ritten op tijd rijdt, kan toch een dag helemaal uitvallen. Een reiziger merkt het verschil tussen steeds wat te laat en een dag niets.',
            'Een weerstation meldt niet alleen de neerslag van het jaar, maar ook hoeveel buien er waren en hoe lang ze duurden. Een zware bui is een ander probleem dan veel lichte.',
          ],
          ask: ['r5'],
        },
        {
          id: 'case',
          title: 'De vuller op de bottleneck',
          example: {
            kind: 'worked',
            text: 'Een vuller op de bottleneck draait 6.000 uur per jaar en valt 6 keer uit: MTBF 1.000 uur. Elke reparatie kost 1,5 uur sleutelwerk, maar de onderdelen komen uit een centraal magazijn op 2 km en de monteur staat vaak bij een andere lijn: gemiddeld 3,5 uur wachten. Gemiste marge: €2.000 per uur.\n\nDe inherente beschikbaarheid is 99,85%, de operationele 99,50%. De stilstand is 6 stops van 5 uur: 30 uur, ofwel €60.000 per jaar.\n\nHet team legt een kit kritieke reservedelen van €5.000 bij de lijn en geeft de vuller voorrang bij de monteur. Het wachten zakt naar 1 uur: 6 stops van 2,5 uur, 15 uur, €30.000 per jaar. Besparing €30.000 per jaar voor een kit van €5.000.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “De reparatie duurde een uur. De andere vier waren de wandeling naar het magazijn en het zoeken naar de sleutel.”',
      recall: [
        {
          q: 'Je wilt weten welk deel van de tijd een machine echt kan draaien, met ook het wachten na een storing meegerekend (de operationele beschikbaarheid). Welke twee gegevens heb je nodig?',
          hint: 'Teken een week als tijdlijn met blokken draaien en blokken stilstand. Waardoor verandert het beeld van die lijn?',
          options: [
            'De tijd tussen storingen, en hoelang het sleutelen duurt',
            'De kosten per storing, en hoe vaak er een storing is',
            'De draaiuren per week, en het aantal goede producten',
            'De tijd tussen storingen, en hoelang elke stop duurt',
          ],
          answer: 'De tijd tussen storingen, en hoelang elke stop duurt',
          why: 'Draait een machine steeds 90 uur en staat ze dan 10 uur stil, dan kan ze 90% van de tijd draaien. Tel je alleen het sleutelen, dan vergeet je het wachten op een monteur of een onderdeel, en lijkt het beter dan het is. Verbeteren kan dus door minder storingen én door kortere stops.',
        },
        {
          q: 'Een pers is geen bottleneck: de lijn erachter heeft ruimte over. Hoe tel je de kosten per uur van de stilstand van de pers?',
          options: [
            'Als overwerk om in te halen, niet als gemiste marge',
            'Tegen de volle marge per uur, zoals op een bottleneck',
            'Tegen nul, want stilstand van die pers kost niets',
            'Tegen het uurtarief van de monteur voor de reparatie',
          ],
          answer: 'Als overwerk om in te halen, niet als gemiste marge',
          why: 'De lijn erachter kan het verloren uur later inhalen, dus er gaat geen verkoop verloren. Je betaalt wel extra uren om bij te komen. Bij een bottleneck is dat anders: wat je daar mist, haal je nergens meer in, en dan telt de volle marge.',
        },
        {
          q: 'Een machine stond 24 uur stil: 4 uur sleutelen, en 20 uur wachten op een onderdeel. De directeur zegt: “Dit ontwerp deugt niet, we kopen een andere.” Wat stel je voor?',
          options: [
            'Akkoord, want een dag stilstand komt door het ontwerp',
            'Eerst de monteurs trainen, zodat ze sneller sleutelen',
            'Eerst het onderdeel op voorraad leggen, dat scheelt het meest',
            'Eerst meer onderhoud plannen, want dan telt de stop niet mee',
          ],
          answer: 'Eerst het onderdeel op voorraad leggen, dat scheelt het meest',
          why: '20 van de 24 uur liggen aan de organisatie, niet aan de machine. Sneller sleutelen kan hooguit 4 uur schelen. Twee cijfers laten dit zien: de inherente beschikbaarheid telt alleen het sleutelen, de operationele ook het wachten. Een groot verschil daartussen los je op met voorraad en planning.',
        },
        {
          q: 'Twee assets halen allebei 99% beschikbaarheid over het jaar. De ene stond één keer lang stil, de andere vaak kort. Wat klopt?',
          options: [
            'De asset met veel korte stops is de betrouwbaardere',
            'De percentages verschillen, omdat de stops niet hetzelfde zijn',
            'Beide verloren evenveel tijd, maar de problemen verschillen',
            'De asset met één lange stop is minder beschikbaar',
          ],
          answer: 'Beide verloren evenveel tijd, maar de problemen verschillen',
          why: 'Hetzelfde percentage betekent evenveel verloren uren. Eén lange stop en veel korte zijn verschillende problemen: korte stops verstoren kwaliteit en opstarten.',
        },
        {
          q: 'Je wilt dat een machine meer beschikbaar is. Waarom helpen reservedelen en een snelle reactie daarbij net zo goed als een hogere MTBF, de tijd tussen storingen?',
          options: [
            'Ze verhogen de MTBF van de asset zelf',
            'Ze verkorten de stilstand per storing',
            'Ze verkorten de actieve reparatietijd van het sleutelwerk',
            'Ze verlagen het aantal storingen per jaar',
          ],
          answer: 'Ze verkorten de stilstand per storing',
          why: 'Verloren tijd is storingen maal stilstand per storing. Het wachten verkorten verkleint de tweede factor, net zoals een hogere MTBF de eerste verkleint.',
        },
        {
          q: 'Een machine was vorige maand 95% van de tijd beschikbaar. Je baas wil weten wat er misging. Wat meld je naast dat percentage? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wat de machine bij aankoop kostte', 'Hoe vaak de machine stilstond', 'Hoe lang een stop duurde', 'Hoeveel klanten er zijn bediend'],
          answers: ['Hoe vaak de machine stilstond', 'Hoe lang een stop duurde'],
          why: '5% stilstand kan één storing van anderhalve dag zijn, of elke dag een uur gedoe. Dat vraagt een heel andere aanpak: een reservedeel klaarleggen, of zoeken waarom het steeds hapert. Prijs en aantal klanten zeggen daar niets over.',
        },
      ],
      practice: [
        {
          q: 'Een machine staat stil na een storing. Je wilt weten hoeveel van die tijd echt sleutelen was en hoeveel wachten. Wat meet elk begrip?',
          kind: 'match',
          pairs: [
            ['Inherente beschikbaarheid', 'Het deel van de tijd dat de machine kan draaien, zonder wachttijd mee te tellen'],
            ['Operationele beschikbaarheid', 'Het deel van de tijd dat de machine kan draaien, met alle wachttijd erbij'],
            ['Actieve reparatietijd', 'De tijd dat een monteur echt aan de storing werkt'],
            ['Logistieke wachttijd', 'De tijd dat het werk stilligt tot de onderdelen er zijn'],
          ],
          why: 'Zijn de twee beschikbaarheden bijna gelijk, dan wacht je weinig en moet je de machine zelf verbeteren. Ligt de operationele veel lager, dan zit het verlies in wachten: op een monteur, een onderdeel of een vergunning.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. De uitvalminuten per klant in één regio stegen vorig jaar met een derde. Het assetteam stelt voor kabels sneller te vervangen.',
        ask: 'Wat vraag je voordat je instemt?',
        model: 'Stegen de minuten doordat er meer onderbrekingen waren, of doordat elke onderbreking langer duurde? Gaat het om duur: waar bleef de tijd, bij het aanrijden, het zoeken naar de fout, het terugschakelen van klanten? Op afstand bedienbare schakelaars of meer monteurs met consignatiedienst kunnen de minuten sneller en goedkoper omlaag brengen dan kabels vervangen. Gaat het om meer onderbrekingen: welke assets en welke mechanismen veroorzaakten ze?',
        rubric: [
          'Splitst uitvalminuten in hoe vaak en hoe lang',
          'Vraagt waar de tijd in elke onderbreking blijft',
          'Vergelijkt sneller herstellen met assets vervangen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom wachttijd, niet reparatietijd, vaak de beschikbaarheid bepaalt.',
      terms: [
        {
          term: 'Beschikbaarheid',
          def: 'MTBF / (MTBF + MTTR): het deel van de tijd dat de asset kan draaien. De beschikbaarheid in de OEE telt ook omstellen mee, dus die is meestal lager.',
        },
        {
          term: 'Actieve reparatietijd',
          def: 'De tijd die echt aan het verhelpen van een storing wordt besteed, zonder wachten.',
        },
        {
          term: 'Inherente beschikbaarheid',
          def: 'Beschikbaarheid met alleen de actieve reparatietijd: wat het ontwerp en de vaardigheid van de monteurs toelaten.',
        },
        {
          term: 'Operationele beschikbaarheid',
          def: 'Beschikbaarheid met de hele stop, inclusief wachten op mensen, vergunningen en onderdelen.',
        },
        {
          term: 'Logistieke wachttijd',
          def: 'Tijd die verloren gaat met wachten tot reservedelen of gereedschap bij de klus zijn.',
        },
      ],
    },
    {
      id: 'eng.reliability.spares',
      gist: 'Houd een reservedeel aan als de verwachte kosten van het niet hebben hoger zijn dan die van aanhouden; levertijd is de grote hefboom.',
      title: 'Reservedelen: voorraad tegenover risico',
      pre: [
        {
          q: 'Een reservereductor van €80.000 ligt al zes jaar ongebruikt op de plank. Finance noemt het verspilling. Klopt dat?',
          options: [
            'Ja: zes jaar zonder gebruik bewijst dat de fabriek hem niet nodig heeft',
            'Ja, tenzij de handleiding van de OEM zegt dat hij op voorraad moet',
            'Dat hangt af van de stilstand die het voorkomt tegenover de voorraadkosten',
            'Nee: kritieke reservedelen zijn geen verspilling, wat ze ook kosten',
          ],
          answer: 'Dat hangt af van de stilstand die het voorkomt tegenover de voorraadkosten',
          why: 'Zo’n reservedeel is een verzekering. Beoordeel het op de stilstand die het bespaart terwijl je op een nieuwe wacht (de levertijd), vergeleken met de jaarlijkse kosten om het aan te houden (de voorraadkosten), niet op hoe vaak het gebruikt wordt.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Drie soorten reservedelen',
          teach: [
            'Reservedelen vallen in drie groepen. Verbruiksdelen, zoals filters en riemen, gebruik je regelmatig en lopen op een bestelpunt: zakt de voorraad tot dat niveau, dan bestel je opnieuw. Revisiedelen, zoals motoren en pompen, gaan naar een werkplaats voor revisie en komen terug.\n\nEen verzekeringsdeel, ook kritiek reservedeel genoemd, gebruik je zelden, is duur en lastig te krijgen, en beschermt een kritieke asset. Beoordeel het op het risico dat het afdekt, niet op hoe vaak het beweegt.',
          ],
          why: [
            'Elke groep heeft een eigen logica: verbruik stuurt de bestelling, revisie gaat heen en weer, en een verzekering beoordeel je op risico. Zo kies je per deel de juiste regel.',
          ],
          simpler: [
            'In een EHBO-doos gebruik je pleisters vaak en vul je ze aan als de doos bijna leeg is. Een AED hangt jaren zonder gebruik, maar mag niet ontbreken. Pleisters stuur je op verbruik, de AED op risico.',
          ],
          ask: ['r4'],
        },
        {
          id: 'basis',
          title: 'De basistoets',
          teach: [
            'De basistoets: houd het deel op voorraad als de verwachte kosten van het niet hebben hoger zijn dan de kosten van aanhouden.\n\nVoorraadkosten zijn de jaarlijkse kosten van het aanhouden: vastgelegd kapitaal, ruimte, verzekering, veroudering en incourantheid (het deel wordt onbruikbaar). Voor reservedelen zet men ze vaak op 15 tot 25% van de waarde per jaar, een vuistregel. Verwachte tekortkosten zijn de kans op uitval per jaar maal de stilstandkosten tijdens de levertijd.',
          ],
          why: ['Een deel op de plank kost elk jaar geld, en het ontbreken ervan kost geld met een bepaalde kans. De toets zet die twee tegen elkaar.'],
          simpler: [
            'Een reservebril in de la kost bijna niets, maar bespaart dagen zonder zicht als de bril breekt. Je bewaart hem als niet kunnen zien duurder is dan de ruimte in de la.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'lead',
          title: 'Levertijd als hefboom',
          teach: [
            'Levertijd, van bestellen tot het deel op locatie is, is de grote hefboom. Een nieuwe reductor kan 16 weken duren; een revisiebedrijf bouwt er misschien een op in twee weken; een zusterfabriek leent er een uit in twee dagen.\n\nKortere levertijd betekent minder stilstand en kan het deel op de plank overbodig maken. Reserves delen of lenen, zoals een mobiele unit die meerdere regio’s kan bedienen, verkort daarom de levertijd; de laatste jaren zijn de levertijden voor nieuwe transformatoren in veel landen opgelopen.',
          ],
          why: ['Het deel op de plank dekt de wachttijd tot een nieuw deel er is. Wordt die wachttijd korter, dan is er minder om af te dekken.'],
          simpler: [
            'Wie bloemen nodig heeft voor morgen, hoeft er geen te bewaren als de bloemist dezelfde dag bezorgt. Hoe korter de levertijd, hoe minder je zelf in huis hoeft te halen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'shelf',
          title: 'Werken op de dag zelf',
          teach: [
            'Een deel op de plank moet het doen op de dag zelf. Assen van motoren en reductoren in opslag moet je af en toe ronddraaien om de lagers te sparen; rubberen afdichtingen verouderen; elektronica kan firmware of batterijen nodig hebben.\n\nDe vraag die een zwak reservedelenbeleid blootlegt: “Wanneer hebben we voor het laatst gecheckt of dit deel past en werkt, en staat in het CMMS waar het ligt?” Het CMMS is de onderhoudssoftware met de assets, werkorders en voorraad.',
          ],
          why: [
            'Een deel dat jaren ligt, verandert: lagers, rubber en batterijen verouderen. Pas als je het test, weet je dat het op de dag zelf nog werkt.',
          ],
          simpler: [
            'Een boormachine die jaren in de schuur ligt, heeft een lege accu en stugge ringen. Wie de machine niet af en toe test, merkt dat pas als je haar nodig hebt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'dead',
          title: 'Dode voorraad',
          teach: [
            'De gewone verspilling zit ergens anders: dode voorraad. Delen voor machines die jaren geleden zijn gesloopt, hetzelfde deel onder drie artikelnummers, en min/max-niveaus die een monteur ooit instelde en niemand meer bekeek. Min/max betekent: bestel bij als de voorraad het minimum raakt, tot aan het maximum.\n\nEen reservedelenreview schrapt eerst die dode voorraad, voordat je aan de verzekeringsdelen komt. Over de reductor kunnen finance en onderhoud ruziën; niemand pleit voor delen van een machine die in 2015 vertrok.',
          ],
          why: [
            'Dode voorraad kost geld en beschermt niets, dus het schrappen ervan is onomstreden. Dat levert ruimte en kapitaal op voordat je de lastige keuzes maakt.',
          ],
          simpler: [
            'Op een zolder staan spullen voor apparaten die al lang weg zijn, en van veel dingen liggen er te veel. Opruimen begint daar, niet bij de kostbare noodvoorraad.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'case',
          title: 'De reservereductor',
          example: {
            kind: 'faded',
            text: 'Een kunststoffabriek heeft een reservereductor van €80.000 voor de hoofdextruder (de machine die kunststof smelt en door een matrijs perst). De extruder draait 24/7 en kost €1.500 marge per uur als hij stilstaat. Een nieuwe reductor heeft 14 weken levertijd.\n\nUit de historie blijkt dat de reductor ongeveer eens in de 20 jaar uitvalt. De voorraadkosten zijn 20% per jaar. De controller wil het deel verkopen om werkkapitaal (working capital, het geld dat in voorraad vastzit) vrij te maken.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Reken het eerst door. De voorraadkosten zijn 20% van €80.000: €16.000 per jaar. Zonder reserve betekent een storing 14 weken stilstand, ruim 2.300 uur, tegen €1.500 per uur ongeveer €3,5 miljoen.\n\nBij 5% kans per jaar (eens in de 20 jaar) zijn de verwachte tekortkosten ongeveer €176.000 per jaar, elf keer de voorraadkosten. Houden dus.\n\nToets daarna de alternatieven die het antwoord kunnen veranderen: kan een revisiebedrijf de reductor in twee weken opbouwen, kan een zusterfabriek één reserve delen, kan de OEM een kortere levertijd garanderen? En check of het deel nog in goede staat is.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Die reductor is een verzekering. Een verzekering beoordeel je niet op hoe vaak je claimt.”',
      recall: [
        {
          q: 'Je twijfelt of je een duur reservedeel op voorraad legt. Je schat eerst wat het per jaar kost om het niet te hebben. Hoe reken je dat uit?',
          options: [
            'De prijs van het deel maal de kans op een storing per jaar',
            'De kosten van bewaren gedeeld door de levertijd van het deel',
            'De kans op een storing per jaar maal de schade tijdens het wachten',
            'De schade per uur stilstand maal de 8.760 uren van een jaar',
          ],
          answer: 'De kans op een storing per jaar maal de schade tijdens het wachten',
          why: 'Zonder reserve sta je bij een storing stil tot het nieuwe deel er is. Is de kans op zo’n storing 5% per jaar en kost het wachten €400.000, dan is dat €20.000 per jaar. Vergelijk dat met wat bewaren per jaar kost.',
        },
        {
          q: 'Een fabriek wil een tandwielkast van 80.000 euro als reserve op de plank leggen. Finance rekent met 3.000 euro rente per jaar en verder niets. Welke schatting van de kosten per jaar is het meest compleet?',
          options: ['Zo’n 4.000 euro: rente en een plek op de plank', 'Zo’n 7.000 euro: rente, ruimte en verzekering', 'Zo’n 40.000 euro: na twee jaar is hij niets meer waard', 'Zo’n 16.000 euro: ook de waarde die hij verliest telt mee'],
          answer: 'Zo’n 16.000 euro: ook de waarde die hij verliest telt mee',
          why: 'Een deel op de plank kost rente, ruimte en verzekering. Het veroudert ook, en past misschien niet meer als de machine wordt vervangen. Samen rekent men vaak 15 tot 25% van de waarde per jaar, een vuistregel: hier 12.000 tot 20.000 euro. Zet dat naast de stilstand die de kast voorkomt.',
        },
        {
          q: 'Een fabriek heeft voor €80.000 een reservereductor liggen, omdat een nieuwe negen maanden levertijd heeft. Door welke verandering kan ze zonder die reserve?',
          options: [
            'Een nieuwe reductor bestellen zodra er een wordt gebruikt',
            'Een bedrijf vinden dat er binnen een paar dagen een levert',
            'De reserve in een magazijn dichter bij de machine leggen',
            'De reserve voortaan jaarlijks laten nakijken en smeren',
          ],
          answer: 'Een bedrijf vinden dat er binnen een paar dagen een levert',
          why: 'De reserve ligt er alleen om het wachten te overbruggen. Kan een ander snel leveren, zoals een revisiebedrijf of een groep fabrieken die samen één reserve deelt (een pool), dan is er weinig stilstand meer om te voorkomen.',
        },
        {
          q: 'Een reservemotor ligt al vier jaar in het magazijn. Wat hoort er bij het onderhoud in opslag?',
          options: [
            'Af en toe de as ronddraaien om de lagers te sparen',
            'Niets: gesloten motoren verouderen niet zolang ze in opslag liggen',
            'De motor buiten bewaren zodat de motor kan ademen',
            'De lagers jaarlijks vervangen, ook zonder gebruik',
          ],
          answer: 'Af en toe de as ronddraaien om de lagers te sparen',
          why: 'Stilstaan, zeker met trillingen in de buurt, kan lagers beschadigen; ronddraaien verdeelt het vet en verplaatst de belasting naar een vers punt. Een kaas op de plank draai je ook af en toe om.',
        },
        {
          q: 'Een fabriek stuurt versleten motoren naar een werkplaats en legt ze daarna weer op de plank. Bij welke groep reservedelen horen ze?',
          options: ['Verbruiksdelen: je bestelt nieuwe bij zodra er weinig liggen', 'Revisiedelen: er ligt er een klaar terwijl de andere weg is', 'Verzekeringsdelen: je hebt ze zelden nodig, maar dan meteen', 'Dode voorraad: de machine waar ze bij horen is weg'],
          answer: 'Revisiedelen: er ligt er een klaar terwijl de andere weg is',
          why: 'Een versleten motor laat je opknappen, vaak goedkoper dan een nieuwe kopen. Hij gaat dus rond: van de machine naar de werkplaats en terug op de plank. Een verbruiksdeel, zoals een filter, gooi je weg en bestel je opnieuw. Een verzekeringsdeel ligt er vooral voor een zeldzame, dure storing.',
        },
        {
          q: 'In een magazijn ligt vaak dode voorraad: delen die geld en ruimte kosten en waar niemand nog iets aan heeft. Welke van deze horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een duur deel dat klaarligt voor een kritieke machine',
            'Delen voor een machine die jaren geleden is gesloopt',
            'Dubbele delen, omdat ze onder drie nummers zijn besteld',
            'Een filter dat je nabestelt als er nog vijf liggen',
          ],
          answers: [
            'Delen voor een machine die jaren geleden is gesloopt',
            'Dubbele delen, omdat ze onder drie nummers zijn besteld',
          ],
          why: 'Voor een gesloopte machine heb je geen delen meer nodig. En staat hetzelfde deel onder drie nummers, dan koop je het telkens opnieuw terwijl er nog twee liggen. Een kritiek deel dat ongebruikt blijft is iets anders: dat is een verzekering tegen lange stilstand.',
        },
        {
          q: 'Een fabriek gebruikt ongeveer twee filters per week. Een bestelling komt na drie weken binnen. Wanneer bestel je nieuwe filters?',
          options: [
            'Als er nog vijf filters in het schap liggen',
            'Als er nog twee filters in het schap liggen',
            'Als er nog zeven filters in het schap liggen',
            'Op de eerste van de maand, hoeveel er ook liggen',
          ],
          answer: 'Als er nog zeven filters in het schap liggen',
          why: 'Tijdens de levertijd gebruik je nog zes filters. Daar komt een kleine marge bij, dus zeven. Die voorraad heet het bestelpunt. Bestel je bij vijf, dan grijp je in de derde week mis. Bij twee is het schap na een week al leeg.',
        },
      ],
      practice: [
        {
          q: 'Je kiest welke reservedelen je op voorraad houdt. Wat is elk van deze begrippen daarbij?',
          kind: 'match',
          pairs: [
            ['Verzekeringsdeel', 'Zelden gebruikt, duur, beschermt een kritieke asset'],
            ['Voorraadkosten', 'Wat aanhouden per jaar kost: kapitaal, ruimte, veroudering'],
            ['Levertijd', 'Van bestellen tot het deel op locatie is'],
            ['Min/max', 'Bijbestellen bij het minimum, tot het maximum'],
          ],
          why: 'Bij een verzekeringsdeel weeg je twee dingen: wat het per jaar kost om het te bewaren, en hoeveel stilstand het bespaart. Hoe langer de levertijd, hoe meer het bespaart. Voor gewone delen die vaak nodig zijn, is min/max genoeg.',
        },
      ],
      situation: {
        scene: 'Je zit bij een magazijnreview van een netbeheerder. Finance wil de voorraadwaarde met 30% verlagen en heeft alle artikelen opgelijst die in drie jaar niet bewogen. Op de lijst staan ook twee reservedistributietrafo’s van 630 kVA (een gangbare maat voor een wijkstation; kVA is de maat voor hoeveel vermogen hij kan leveren).',
        ask: 'Wat vraag je?',
        model: 'Welke artikelen op deze lijst zijn verzekeringsdelen voor assets waar een storing klanten zonder stroom zet? Wat is daarvoor de levertijd van een nieuwe, en is er een pool of mobiele unit in een andere regio? Laten we eerst de dode voorraad schrappen: delen voor installaties die we niet meer hebben en dubbelingen onder andere nummers. Daarna beoordelen we de trafo’s op risico, niet op beweging.',
        rubric: [
          'Maakt onderscheid tussen verzekeringsdelen en dode voorraad',
          'Vraagt naar levertijd en alternatieven zoals een pool',
          'Stelt voor eerst incourante en dubbele voorraad te schrappen',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden uit waarom een deel van €80.000 dat nooit gebruikt is het beste geld op de plank kan zijn.',
      terms: [
        {
          term: 'Verzekeringsdeel',
          def: 'Een zelden gebruikt, duur reservedeel dat je aanhoudt tegen het risico van lange stilstand op een kritieke asset.',
        },
        {
          term: 'Voorraadkosten',
          def: 'Wat een stuk op voorraad per jaar kost: vastgezet geld, ruimte, verzekering en veroudering.',
        },
        {
          term: 'Levertijd',
          def: 'De tijd van bestellen tot de onderdelen er zijn; een langere levertijd vraagt meer voorraad.',
        },
        {
          term: 'Bestelpunt',
          def: 'Het voorraadniveau waarop je opnieuw bestelt, zo gekozen dat nieuwe delen binnen zijn voordat de plank leeg is.',
        },
        {
          term: 'Min/max',
          def: 'Voorraadniveaus: bij het minimum bestel je bij, tot aan het maximum.',
        },
        {
          term: 'Dode voorraad',
          def: 'Delen die nooit meer gebruikt worden: voor gesloopte machines, dubbelingen onder andere nummers, of veel te veel.',
        },
      ],
    },
    {
      id: 'eng.reliability.lcc',
      gist: 'Levensduurkosten tellen alles op wat een asset kost, gedisconteerd naar vandaag; bij repareren of vervangen tellen alleen toekomstige kosten, niet sunk cost.',
      title: 'Levensduurkosten en repareren of vervangen',
      pre: [
        {
          q: 'Welke kostenpost is over de levensduur van een industriële pomp die het grootste deel van het jaar draait meestal het grootst?',
          options: ['De aanschafprijs', 'Energie', 'Reparaties', 'Installatie'],
          answer: 'Energie',
          why: 'Bij pompen, ventilatoren en compressoren die veel draaien, is energie meestal vele malen groter dan de aanschafprijs (een vuistregel uit de handleidingen van de pompindustrie; check het per geval).',
        },
      ],
      parts: [
        {
          id: 'total',
          title: 'Alle kosten over het leven',
          teach: [
            'Levensduurkosten (LCC) tellen alles op wat een asset over zijn leven kost: aanschaf, installatie, energie, bediening, onderhoud, stilstand en afvoer. De aanschafprijs is alleen het zichtbare deel.\n\nBij pompen, ventilatoren en compressoren die het grootste deel van het jaar draaien, is energie vaak de grootste post en kan de aanschaf 10% of minder zijn. Dat is een vuistregel, gesteund door handleidingen uit de pompindustrie, zoals de gids van Europump en het Hydraulic Institute over levensduurkosten van pompen (2001).',
          ],
          why: ['De aanschafprijs is eenmalig, maar energie en onderhoud lopen elk jaar door. Over een lang leven weegt dat laatste vaak zwaarder.'],
          simpler: [
            'Een goedkoop koffiezetapparaat kost bij aanschaf weinig, maar de bonen, het ontkalken en de kapotte kan komen er nog bij. Na jaren is de aanschaf maar een klein deel van het totaal.',
          ],
          ask: ['r4'],
        },
        {
          id: 'discount',
          title: 'Terugrekenen naar vandaag',
          teach: [
            'Vergelijk opties over dezelfde periode, en reken toekomstige kosten terug naar vandaag met een discontovoet (discount rate): het jaarlijkse rendement dat het bedrijf op zijn geld verwacht. Bij 8% per jaar heeft €1 die je over tien jaar uitgeeft een contante waarde van ongeveer €0,46.\n\nZonder verdisconteren wegen toekomstige kosten te zwaar: opties die nu goedkoop zijn maar later duur, lijken slechter dan ze zijn, en opties met een grote investering juist beter.',
          ],
          why: [
            'Geld dat je nu hebt, kun je laten renderen. Daarom is een uitgave later vandaag minder waard, en vergelijk je opties pas eerlijk als je ze naar dezelfde dag terugrekent.',
          ],
          simpler: [
            'Als iemand je geld belooft dat je pas over lange tijd krijgt, neem je liever nu een iets kleiner bedrag: dat zet je op een spaarrekening en het groeit. Zo is een uitgave later vandaag minder waard.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'annual',
          title: 'Jaarkosten en rente',
          teach: [
            'Equivalente jaarkosten maken van het totaal van elke optie één jaarbedrag, zoals een hypotheeklast. Dat helpt als de levensduren verschillen: een pomp van 10 jaar tegen een van 15 jaar.\n\nWelke rente je kiest, is een klassieke discussie. Finance gebruikt vaak de eigen kapitaalkosten (cost of capital: wat het bedrijf voor zijn geld betaalt), meestal rond 6 tot 10%; netbeheerders werken met een rente die de toezichthouder vaststelt. Een hogere rente bevoordeelt opties die nu goedkoop zijn. Vraag welke rente is gebruikt en wat er verschuift bij twee procentpunt meer.',
          ],
          why: [
            'Een optie met een lang leven kost in totaal meer maar ook langer. Door het totaal over de jaren te verdelen, vergelijk je wat het per jaar kost.',
          ],
          simpler: [
            'Wie een kortlevende en een langlevende stofzuiger vergelijkt, deelt het totaal van elk over de jaren dat die meegaat. Dan zie je pas wat de stofzuiger per jaar kost.',
          ],
          ask: ['r6', 'c0'],
        },
        {
          id: 'replace',
          title: 'Repareren of vervangen',
          model: { id: 'eng.reliability.lcc.replace', after: 1 },
          teach: [
            'Repareren of vervangen is niet “reparatiekosten tegen nieuwprijs”. Vergelijk de toekomstige kosten van het oude houden (reparaties, toenemende storingen, stilstand, energie) met de toekomstige kosten van het nieuwe, inclusief de prijs.\n\nWat je in het verleden aan het oude hebt uitgegeven, is sunk cost (verzonken kosten) en telt niet mee. Sommige bedrijven hanteren “vervangen als de reparatie meer dan 50 tot 60% van nieuw kost”; dat is een grove vuistregel, geen analyse.',
            'Wanneer is een asset aan vervanging toe, ook als hij het nog doet? Hoe langer je hem houdt, hoe minder de aanschaf per jaar kost, maar hoe meer je per jaar kwijt bent aan onderhoud, storingen en energie. Het aantal jaren waarbij die twee samen het laagst zijn, heet de economische levensduur (economic life).',
          ],
          why: [
            'Wat al is uitgegeven, krijg je niet terug, welke keuze je ook maakt. Alleen wat de opties vanaf nu verschillend kosten, kan het besluit sturen.',
            'De aanschaf betaal je één keer, dus die verdeel je over steeds meer jaren. Slijtage doet het omgekeerde en maakt elk volgend jaar duurder. Ergens daartussen ligt het goedkoopste punt.',
          ],
          simpler: [
            'Wie al veel geld in het repareren van een oude wasmachine stak, kijkt nu alleen naar wat houden of vervangen vanaf nu kost. Het verleden krijg je niet terug, welke keuze je ook maakt.',
            'Een oude fiets rijdt nog, maar elk jaar komt er iets bij: een band, een ketting, nieuwe remmen. Op een dag kost hij per jaar meer dan een andere fiets. Hij is dan niet kapot, maar wel aan vervanging toe.',
          ],
          ask: ['r1'],
        },
        {
          id: 'downtime',
          title: 'De kosten van stilstand',
          teach: [
            'Stilstandkosten geven vaak de doorslag en zijn het meest omstreden getal. Gemiste marge telt alleen als je de productie niet kunt inhalen, meestal op een bottleneck. Elders zijn de echte kosten vaak overuren.\n\nDe vraag die een zwakke business case blootlegt: “Waar komt dit uurbedrag vandaan, en verliezen we echt de verkoop?” Kijk daarna hoeveel het antwoord verschuift als de energieprijs of de faalkans verandert.',
          ],
          why: [
            'Een uurbedrag voor stilstand is een aanname over verloren verkoop. Toets het, want een kleine verandering ervan kan het hele besluit omkeren.',
          ],
          simpler: [
            'Als een veiling een uur later begint, wordt alles nog steeds verkocht, alleen later: de kosten zitten in overwerk. Valt de veiling uit zonder inhaaldag, dan is de omzet weg.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'De oude compressor',
          example: {
            kind: 'faded',
            text: 'Een 20 jaar oude persluchtcompressor van 90 kW met vast toerental heeft een revisie van het schroefelement nodig (airend: het paar schroeven dat de lucht samenperst): offerte €18.000. Hij gebruikt zo’n 500.000 kWh per jaar à €0,20 per kWh. Een nieuwe toerengeregelde (VSD) compressor, waarvan de motor langzamer draait als er minder lucht nodig is, kost €65.000; de leverancier belooft 25% energiebesparing.\n\nOnderhoud aan de oude kost €8.000 per jaar en stijgt; aan de nieuwe zo’n €3.000. De onderhoudsmanager wil repareren: “€18k is een stuk minder dan €65k.”',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Vergelijk de toekomstige kosten, niet de twee prijzen. Energie kost zo’n €100.000 per jaar, dus 25% bespaart €25.000 per jaar. Onderhoudsbesparing: zo’n €5.000 per jaar. De extra investering is €47.000, dus een simpele terugverdientijd van ongeveer 1,6 jaar.\n\nDat ziet er sterk uit, maar toets de belofte. VSD-besparing hangt af van hoeveel de luchtvraag schommelt; bij een vrijwel constante vollast is die klein. Log twee weken de echte vraag voordat je beslist.\n\nCheck ook eerst de lekkages: lekken kosten vaak 20 tot 30% van de perslucht (een vuistregel uit de persluchtrichtlijnen van het Amerikaanse ministerie van Energie, DOE), en ze dichten verkleint de last voor beide opties.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Vertel me niet dat repareren goedkoper is. Vertel me wat de komende tien jaar kosten, allebei.”',
      recall: [
        {
          q: 'Over tien jaar moet je een groot onderdeel vervangen. Je rekent dat bedrag terug naar vandaag, met 8% per jaar. Hoeveel telt de uitgave dan vandaag, vergeleken met het bedrag zelf?',
          options: [
            'Minder dan de helft van het bedrag',
            'Net zoveel als het bedrag zelf',
            'Meer dan het bedrag, want de prijzen stijgen',
            'Ongeveer 80% van het bedrag',
          ],
          answer: 'Minder dan de helft van het bedrag',
          why: 'Geld dat je nu nog niet uitgeeft, kan tien jaar lang iets opleveren. Bij 8% per jaar groeit €0,46 van vandaag uit tot ongeveer €1. Daarom weegt een uitgave ver weg veel minder dan een van nu.',
        },
        {
          q: 'Een machine kreeg vorig jaar een revisie van €120.000. Nu is er weer een reparatie van €30.000 nodig. Je kiest tussen repareren en vervangen, en de oude machine levert niets meer op. Hoe telt die €120.000 mee?',
          options: [
            'Volledig, want bij vervangen is de revisie voor niets geweest',
            'Verdeeld over de jaren die de machine nog mee kan',
            'Niet, want bij allebei de keuzes ben je dat geld kwijt',
            'Voor een deel, want de revisie is pas een jaar gebruikt',
          ],
          answer: 'Niet, want bij allebei de keuzes ben je dat geld kwijt',
          why: 'Vergelijk wat repareren en vervangen vanaf nu kosten. De €120.000 is bij allebei even hard weg. Zulk geld heet sunk cost. Het voelt als een reden om door te gaan, juist omdat het zoveel was. Kon je de machine door de revisie nog duur verkopen, dan telde die opbrengst wel mee.',
        },
        {
          q: 'Je moet kiezen: een machine repareren of een nieuwe kopen. In de berekening staat dat elk uur stilstand €3.000 aan gemiste verkoop kost. De lijn kan meer maken dan klanten nu bestellen. Welke vraag stel je eerst?',
          options: [
            'Hoe lang gaat de nieuwe machine mee?',
            'Hoeveel uur per jaar staat de oude machine stil?',
            'Klopt de prijs van €3.000 ook volgend jaar nog?',
            'Lopen we bij stilstand echt verkoop mis?',
          ],
          answer: 'Lopen we bij stilstand echt verkoop mis?',
          why: 'Zo’n lijn kan het verloren uur later inhalen. Dan mis je geen verkoop en betaal je misschien alleen overwerk. Ook met het juiste aantal uren stilstand klopt de som dan niet. Controleer dus eerst het bedrag dat de uitkomst bepaalt.',
        },
        {
          q: 'Je krijgt van twee pompen de kosten over hun leven. Bij pomp A zijn aankoop en onderhoud over vijf jaar opgeteld, bij pomp B aankoop, onderhoud én stroom over tien jaar. Pomp B lijkt veel duurder. Wat doe je?',
          hint: 'Zet per pomp op een rij wat er is meegeteld.',
          options: [
            'Allebei over dezelfde jaren en met dezelfde posten narekenen',
            'Allebei delen door hun jaren, zodat je ze per jaar vergelijkt',
            'Allebei terugrekenen naar vandaag met dezelfde rente',
            'Allebei vergelijken op wat het onderhoudsbudget betaalt',
          ],
          answer: 'Allebei over dezelfde jaren en met dezelfde posten narekenen',
          why: 'Bij pomp A ontbreken jaren én de stroom, en stroom is bij een pomp die veel draait vaak de grootste post. Delen door de jaren helpt als de posten gelijk zijn, maar dan mist de stroom nog steeds. Dezelfde rente is ook nodig, maar die vult geen kosten aan die er niet staan.',
        },
        {
          q: 'Je vergelijkt twee machines op levensduurkosten: alles wat een machine je kost van aankoop tot sloop. Welke van deze tellen mee? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De winst op wat de machine maakt',
            'De energie over al haar draaijaren',
            'Stilstand door storingen',
            'Afvoer aan het einde van het leven',
          ],
          answers: ['De energie over al haar draaijaren', 'Stilstand door storingen', 'Afvoer aan het einde van het leven'],
          why: 'Een goedkope machine die veel stroom vraagt of vaak stilstaat, is over tien jaar vaak de duurste. Daarom tel je alles wat ze kost bij elkaar. De winst op je producten is geen kostenpost, en is bij beide machines meestal gelijk.',
        },
        {
          q: 'Een bedrijf koopt een nieuwe machine zodra een reparatie meer dan de helft van de nieuwprijs kost. Wat voor regel is dat?',
          options: [
            'Een voorschrift van de toezichthouder voor oude machines',
            'Een grove vuistregel, want de jaren erna tellen niet mee',
            'Een nauwkeurige berekening van de kosten over de jaren',
            'Een regel die kijkt naar wat je er eerder aan uitgaf',
          ],
          answer: 'Een grove vuistregel, want de jaren erna tellen niet mee',
          why: 'De regel kijkt naar de prijzen van vandaag. Een nieuwe machine kan veel minder stroom en onderhoud vragen, of de oude kan na de reparatie nog tien jaar mee. Gebruik de regel als begin en reken grote keuzes uit.',
        },
        {
          q: 'Repareren kost €10.000 en geeft een machine nog vijf jaar. Een nieuwe kost €15.000 en gaat tien jaar mee. Je rekent beide om naar een bedrag per jaar, en niet naar één totaal. Waarom?',
          hint: 'Wat kan er tussen twee opties verschillen, behalve de prijs?',
          options: [
            'Dan telt mee dat geld van later nu minder waard is',
            'Dan zie je in welk jaar de nieuwe zich terugverdient',
            'Dan kun je twee verschillende levensduren vergelijken',
            'Dan zie je wat het onderhoudsbudget er per jaar aan betaalt',
          ],
          answer: 'Dan kun je twee verschillende levensduren vergelijken',
          why: 'Als totaal lijkt repareren goedkoper, maar na vijf jaar moet je opnieuw betalen. Per jaar (de equivalente jaarkosten) kost repareren zo’n €2.000 en nieuw zo’n €1.500. Dat later geld minder waard is, kun je ook in een totaalbedrag verwerken: daarvoor heb je het jaarbedrag niet nodig.',
        },
      ],
      practice: [
        {
          q: 'Je vergelijkt twee machines op kosten over hun hele leven. Wat is elk van deze begrippen daarbij?',
          kind: 'match',
          pairs: [
            ['Levensduurkosten', 'Alle kosten van een asset over zijn leven'],
            ['Discontovoet', 'Het percentage waarmee je toekomstig geld terugrekent'],
            ['Contante waarde', 'Wat een toekomstige uitgave vandaag waard is'],
            ['Equivalente jaarkosten', 'Levensduurkosten omgerekend naar een jaarbedrag'],
          ],
          why: 'Een uitgave over tien jaar weegt vandaag minder, want intussen kan het geld iets opleveren. De discontovoet zegt hoeveel minder. Pas als alles naar vandaag en dan naar een jaarbedrag is omgerekend, kun je de twee machines eerlijk vergelijken.',
        },
      ],
      situation: {
        scene: 'Je bent bij een netbeheerder. Het team twijfelt of ze 40 jaar oude oliegeïsoleerde MS-ringkabelschakelaars (ring main units, RMU’s: compacte middenspanningsinstallaties in een wijkstation) moeten reviseren of vervangen door nieuwe installaties. De revisieofferte is een derde van de vervangingsprijs, en het team neigt naar reviseren.',
        ask: 'Wat vraag je?',
        model: 'Wat kosten de komende 20 jaar bij allebei de opties: inspecties, onderhoud, faalrisico en uitvaluren voor klanten? Levert de OEM nog onderdelen voor het oude type? Oudere ontwerpen hebben vaak geen interne-boogclassificatie (internal arc classification), een test die aantoont dat de kast iemand die ervoor staat beschermt bij een kortsluitflits binnenin; wat betekent dat voor de veiligheid van de monteurs? En hoeveel geplande onderbrekingsuren vraagt elke optie?',
        rubric: [
          'Vraagt naar de volledige toekomstige kosten van beide opties over dezelfde periode',
          'Brengt onderdelenondersteuning en veiligheid van het oude ontwerp in',
          'Neemt de gevolgen van uitval of stilstand mee, niet alleen de offertes',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit waarom “repareren is goedkoper dan nieuw” de verkeerde vergelijking is.',
      terms: [
        {
          term: 'Levensduurkosten',
          def: 'Alle kosten van een asset over zijn leven: aanschaf, energie, bediening, onderhoud, stilstand en afvoer. Kort: LCC.',
        },
        {
          term: 'Discontovoet',
          def: 'Het jaarlijkse percentage waarmee je toekomstig geld terugrekent naar vandaag; meestal het vereiste rendement van het bedrijf.',
        },
        {
          term: 'Contante waarde',
          def: 'Wat een toekomstige uitgave vandaag waard is na verdisconteren tegen een gekozen rente.',
        },
        {
          term: 'Equivalente jaarkosten',
          def: 'De levensduurkosten van een optie omgerekend naar één jaarbedrag, zodat opties met een andere levensduur vergelijkbaar zijn.',
        },
        {
          term: 'Verzonken kosten',
          def: 'Geld dat al is uitgegeven en dat geen besluit terugbrengt; het telt niet mee in toekomstige besluiten.',
        },
      ],
    },
  ],
};

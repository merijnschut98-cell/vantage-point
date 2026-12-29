// eng.gridplanning (NL): Netplanning en de energietransitie, 4 onderwerpen × 4 niveaus: belasting en prognose; netontwerp en redundantie; investeringsplanning; flexibiliteit en alternatieven voor verzwaren.
export default {
  lessons: [
    {
      id: 'eng.gridplanning.demand',
      gist: 'Piek van een groep is aantal maal losse piek maal gelijktijdigheidsfactor; de factor zakt naarmate de groep groter wordt en verschilt per apparaat.',
      title: 'Van woning tot station: gelijktijdigheid',
      pre: [
        {
          lintOk: 'De helft nemen klinkt voorzichtig en verstandig; de les laat zien dat de echte piek nog veel lager ligt.',
          q: 'Een planner kiest een transformator voor een oude straat met 100 huizen op gas. Elk huis kan op zijn hoogst 17 kW tegelijk gebruiken. Hoeveel moest zo’n transformator vroeger op het drukste moment leveren?',
          options: ['Zo’n 100 tot 150 kW', 'Zo’n 850 kW, de helft', 'Zo’n 1.700 kW, de huizen samen', 'Zo’n 17 kW, één huis tegelijk'],
          answer: 'Zo’n 100 tot 150 kW',
          why: 'De een kookt, de ander is niet thuis, en bijna niemand gebruikt op hetzelfde moment alles wat hij kan. Planners noemen dat gelijktijdigheid. Over de hele straat blijft er maar 1 tot 1,5 kW per huis over. Met warmtepompen gaat dat niet meer op, want die draaien op een koude avond bijna allemaal samen.',
        },
      ],
      parts: [
        {
          id: 'factor',
          title: 'De gelijktijdigheidsfactor',
          teach: [
            'Elke netplanning begint met de vraag hoeveel vermogen er straks tegelijk loopt. Gelijktijdigheid is het deel van ieders maximum dat op hetzelfde moment optreedt.\n\nPlanners rekenen met een gelijktijdigheidsfactor (coincidence factor): de gezamenlijke piek gedeeld door de som van de losse pieken. Piek van een groep = aantal × losse piek × factor. Een factor 0,1 betekent dat de groep in de piek een tiende vraagt van wat alle aansluitingen samen kunnen.',
          ],
          why: [
            'Niet iedereen zet op hetzelfde moment alles aan: de een wast, de ander kookt, een derde is niet thuis. Zo vallen de pieken van losse aansluitingen deels naast elkaar en is de gezamenlijke piek kleiner dan de som.',
          ],
          simpler: [
            'Denk aan een lift in een flatgebouw. Alle bewoners kunnen op hetzelfde moment de lift willen, maar dat gebeurt nooit. De liftbouwer rekent met het deel dat echt tegelijk komt. Zo rekent de planner met de gelijktijdigheidsfactor: welk deel van alle maxima in de piek echt tegelijk loopt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'group',
          model: { id: 'eng.gridplanning.demand.group', after: 0 },
          title: 'Grotere groep, lagere piek',
          teach: [
            'De factor zakt naarmate de groep groter wordt (vuistregels, die per netbeheerder verschillen). Eén woning piekt even op zo’n 5 tot 8 kVA, als oven, waterkoker en vaatwasser samen aanstaan. Tien woningen samen zitten op zo’n 2 tot 3 kVA per woning.\n\nVanaf zo’n honderd woningen, op het netstation of hoger, rekende men voor een gasgestookte woning met 1 tot 1,5 kVA: de piek per woning na gelijktijdigheid (after-diversity peak). Daarom ziet een onderstation per woning een lagere piek dan een LS-kabel.',
          ],
          why: [
            'Bij weinig woningen kan een enkele grote gebruiker de piek bepalen. Hoe meer woningen, hoe meer de uitschieters van de een worden uitgemiddeld door de rustige momenten van de ander, en dus zakt de piek per woning.',
          ],
          simpler: [
            'Denk aan regen op een dak. Op een tegel kan een bui even flink neerkomen, maar over het hele dak middelen harde en zachte druppels uit. Zo gaat het ook met woningen: een woning schiet even omhoog, een grote groep levert samen een vlakkere piek per woning.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'categories',
          title: 'Elke categorie een eigen factor',
          teach: [
            'Nieuwe apparaten hebben elk hun eigen factor, dus planners rekenen per categorie. Warmtepompen draaien op een koude avond bijna allemaal: factor 0,8 tot 1. Laadpalen van 11 kW zonder slim laden: in een straat zo’n 0,2 tot 0,3. Zonnepanelen leveren op een zonnige middag allemaal tegelijk terug.\n\nEen studie uit 2025 met slimmemeterdata, voor RVO en Netbeheer Nederland (de branchevereniging van netbeheerders), mat zo’n 2,3 kW per volledig elektrische woning na gelijktijdigheid; planners rekenen met marge voor koudere winters.',
          ],
          why: [
            'Elk soort apparaat volgt een eigen ritme: een warmtepomp reageert op het weer, dus op alle huizen tegelijk, een laadpaal op wanneer mensen thuiskomen. Hoe meer apparaten door dezelfde oorzaak starten, hoe hoger hun factor.',
          ],
          simpler: [
            'Denk aan een stuk strand. Breekt de zon door, dan springen alle badgasten tegelijk het water in, want het weer is voor iedereen hetzelfde. Een picknick begint verspreid, want ieder heeft een eigen tijd. Zo telt de planner apparaten die op hetzelfde weer reageren zwaarder mee.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'levels',
          title: 'Grote klanten en netniveaus',
          teach: [
            'Grote klanten tellen anders mee: met hun gecontracteerd transportvermogen (GTV), het vermogen dat de netbeheerder met ze heeft afgesproken, maal een eigen factor, want ook zij pieken niet allemaal tegelijk. Een kantorenwijk piekt overdag, een woonwijk ’s avonds; samen op één station geeft dat een lagere piek dan de som.\n\nDe factor geldt per netniveau: LS-kabel, netstation, MS-streng, onderstation. Elke stap omhoog dempt de pieken verder.',
          ],
          why: [
            'Elke laag voedt meer klanten, en die piekken op andere momenten. Een kantoor piekt overdag en een woonwijk ’s avonds, dus de pieken liggen naast elkaar en de som is lager dan de losse pieken opgeteld.',
          ],
          simpler: [
            'Een schoonmaakploeg die een kantoor, een school en een sporthal bedient, hoeft niet te rekenen op de drukste momenten van allemaal tegelijk, want ze zijn op andere uren vol. Zo is de piek van een gedeeld deel van het net lager dan de som van de losse pieken, en dempt elk niveau de pieken verder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen en de scherpe vraag',
          teach: [
            'Valkuilen: factoren uit een oude wijk overnemen voor een wijk met warmtepompen, of één getal per woning gebruiken terwijl de mix verandert. Slimme meters geven nu echte, opgetelde profielen per straat, maar alleen binnen de grenzen van de privacy.\n\nExperts discussiëren hoe snel slim laden de factor van laadpalen omlaag brengt. Een scherpe vraag: “Met welke gelijktijdigheid per categorie rekenen we hier, en op welk netniveau?”',
          ],
          why: [
            'Een factor hoort bij een bepaalde mix van apparaten en een bepaalde groepsgrootte. Verandert de mix, bijvoorbeeld door warmtepompen, dan klopt het oude getal niet meer, want het is gemeten aan gedrag dat er niet meer is.',
          ],
          simpler: [
            'Een recept voor soep voor een gezin neem je niet zomaar over voor een kantine. Het klopt niet meer als de gasten andere porties eten. Zo is een factor uit een oude wijk onbruikbaar zodra de mix aan apparaten verandert. Vraag dus altijd waar het getal voor gemaakt is.',
          ],
          example: {
            kind: 'worked',
            text: 'Een nieuwbouwwijk krijgt 120 volledig elektrische woningen. De planner rekent per categorie met een eigen factor: 1,5 kVA per woning na gelijktijdigheid voor het basisverbruik, warmtepompen van 3 kW met factor 0,9 op een koude avond, en 60 laadpalen van 11 kW met factor 0,25. Dat geeft 180 kVA voor het basisverbruik, 324 kVA voor de warmtepompen en 165 kVA voor de laadpalen (kW en kVA hier ongeveer gelijk).\n\nSamen is dat 669 kVA: 106% van een netstation van 630 kVA. Met slim laden zakt de factor van de laadpalen naar 0,1; dan blijft er 570 kVA over, 90%. De keuze voor slim laden bepaalt dus of één station genoeg is.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Op de kabel rekenen we drie kVA per huis, op het station anderhalf: hoe meer huizen, hoe minder ze tegelijk pieken.”',
      recall: [
        {
          q: 'Een transformator voedt een woonwijk en een kantorenwijk. De woningen gebruiken op hun drukste moment 400 kW, de kantoren ook. Toch hoeft de transformator nooit 800 kW te leveren. Waarom niet?',
          options: ['Kantoren gebruiken per vierkante meter veel minder dan woningen', 'Een transformator hoeft het gemiddelde aan te kunnen, niet de piek', 'De kantoren zijn overdag druk, en de woningen vooral ’s avonds', 'De netbeheerder heeft het contract van beide wijken verlaagd'],
          answer: 'De kantoren zijn overdag druk, en de woningen vooral ’s avonds',
          why: 'Je mag pieken alleen optellen als ze op hetzelfde moment vallen. Om vier uur ’s middags draaien de kantoren, om zes uur ’s avonds koken de woningen. Samen blijft de transformator dus ruim onder 800 kW, en kan hij kleiner zijn.',
        },
        {
          q: 'In een wijk staat niet alles tegelijk aan. Een planner wil weten hoeveel er op het drukste moment samenvalt. Wat past bij elk van deze vier?',
          kind: 'match',
          pairs: [
            ['Warmtepompen op een koude avond', 'Bijna allemaal tegelijk'],
            ['Laadpalen van 11 kW zonder slim laden', 'Ongeveer een kwart tegelijk, want auto’s komen op verschillende tijden thuis'],
            ['Zonnepanelen op een zonnige middag', 'Allemaal tegelijk, maar dan sturen ze stroom terug'],
            ['Eén woning op het drukste moment', 'Even zo’n 5 tot 8 kW, met oven, waterkoker en vaatwasser samen aan'],
          ],
          why: 'Een koude avond is voor iedereen koud, en een zonnige middag voor alle daken zonnig. Zulke dingen vallen samen. Auto’s laden en koken doet iedereen op zijn eigen moment. Daarom kijkt een planner apart naar elk soort apparaat.',
        },
        {
          lintOk: 'Minder verlies op MS is waar, maar verklaart de lagere piek per woning niet: de juiste zin bij de verkeerde vraag.',
          q: 'Een planner rekent per woning met een lagere stroompiek als hij naar duizenden huizen samen kijkt dan bij één straat. Waarom?',
          options: ['Duizenden huizen hangen aan een grotere transformator, en die vangt pieken op', 'Hoe meer huizen, hoe kleiner het deel dat op hetzelfde moment piekt', 'Onderweg naar veel huizen gaat er per huis minder stroom verloren', 'In een grote groep huizen verbruikt ieder huis per jaar minder'],
          answer: 'Hoe meer huizen, hoe kleiner het deel dat op hetzelfde moment piekt',
          why: 'In een grote groep middelen de pieken uit, tenzij iedereen tegelijk hetzelfde doet. Na de strafschoppen Engeland tegen West-Duitsland in 1990 sprong de Britse vraag met 2.800 MW omhoog: ruim een miljoen waterkokers.',
        },
        {
          q: 'Onderzoekers maten in nieuwe woningen met een warmtepomp een piek van 2,3 kW per woning. Dat was in een zachte winter. Een planner rekent voor zulke woningen toch met meer. Waarom?',
          options: ['Omdat meters in woningen bij een piek te weinig aangeven', 'Omdat het net het ook in een veel koudere winter moet houden', 'Omdat de piek per woning groter wordt als er meer woningen bij komen', 'Omdat hij de kosten van een zwaardere kabel mag doorberekenen'],
          answer: 'Omdat het net het ook in een veel koudere winter moet houden',
          why: 'Een meting vertelt wat er in die ene winter gebeurde. Een kabel ligt er tientallen jaren, en er komt een keer een strenge winter. Dan draaien de warmtepompen langer en vaker samen, juist als niemand zonder verwarming kan.',
        },
        {
          q: 'Honderd huizen kunnen samen 1.000 kW gebruiken. Op het drukste moment gebruiken ze samen 100 kW. Een planner noemt dat een gelijktijdigheidsfactor van 0,1. Wat klopt er over zo’n factor? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij is hoger als er meer huizen in de groep zitten', 'Je deelt de piek van de groep door de losse pieken samen', 'De factor kan boven de 1 komen als het heel koud is', 'Bij 0,1 is op het drukste moment een tiende van alles in gebruik'],
          answers: ['Je deelt de piek van de groep door de losse pieken samen', 'Bij 0,1 is op het drukste moment een tiende van alles in gebruik'],
          why: '100 gedeeld door 1.000 is 0,1. Boven de 1 kan niet: de groep kan nooit meer gebruiken dan alle huizen samen kunnen. En bij meer huizen daalt de factor juist, want hoe groter de groep, hoe meer de pieken over de avond verspreid raken.',
        },
        {
          q: 'Een planner weet hoeveel stroom een huis in een oude wijk op het drukste moment vraagt. Dat getal wil hij ook gebruiken voor een nieuwe wijk zonder gas. Wat kan een collega het beste zeggen?',
          options: ['“Goed, maar tel een kwart op bij dat getal, voor de zekerheid.”', '“Goed, want nieuwe huizen zijn juist zuiniger met stroom.”', '“Neem liever het gemiddelde van een paar oude wijken.”', '“Reken apart uit wat de warmtepompen samen vragen.”'],
          answer: '“Reken apart uit wat de warmtepompen samen vragen.”',
          why: 'Zonder gas verwarmt iedereen met stroom. Koken en wassen doet elk huis op zijn eigen moment, maar op een koude avond draaien bijna alle warmtepompen samen. Een oud getal is dan veel te laag, en een kwart erbij is een gok. Per soort apparaat rekenen laat zien waar de piek vandaan komt.',
        },
      ],
      practice: [
        {
          q: 'Een planner deelt de piek van een groep woningen door het aantal woningen. Zet de groepen op volgorde, van de hoogste naar de laagste piek per woning.',
          kind: 'order',
          items: [
            'Eén woning, als oven, waterkoker en vaatwasser samen aanstaan',
            'Tien woningen samen',
            'Honderd woningen op een netstation',
          ],
          why: 'Eén huis kan even alles tegelijk aan hebben: 5 tot 8 kW. In een groep van tien is er altijd wel iemand die niets doet, en blijft er 2 tot 3 kW per huis over. Bij honderd huizen is dat nog maar 1 tot 1,5 kW.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over een nieuwbouwwijk van 400 woningen zonder gas. De projectontwikkelaar heeft “400 × 17 kVA = 6,8 MVA” in zijn plan gezet en schrikt van de kosten van elf netstations.',
        ask: 'Hoe help je het gesprek op het juiste getal te krijgen?',
        model: 'Ik zou uitleggen dat het net niet op de som van alle aansluitingen wordt gebouwd, maar op de piek na gelijktijdigheid. Dan zou ik de netplanner vragen met welke factor per categorie hij rekent: basisverbruik, warmtepompen, laadpalen. En ik zou de ontwikkelaar vragen of slim laden in de koopcontracten kan, want dat verlaagt de piek van de laadpalen het meest.',
        rubric: [
          'Legt uit dat het net op de gezamenlijke piek wordt ontworpen, niet op de som',
          'Vraagt naar de factor per categorie',
          'Zoekt een maatregel die de piek verlaagt, zoals slim laden',
        ],
      },
      sayIt: 'Leg een projectontwikkelaar in 60 seconden uit waarom 400 aansluitingen van 17 kVA geen 6,8 MVA aan net vragen.',
      terms: [
        { term: 'Gelijktijdigheid', def: 'Het deel van ieders maximale belasting dat op hetzelfde moment optreedt.' },
        { term: 'Gelijktijdigheidsfactor', def: 'De gezamenlijke piek van een groep gedeeld door de som van de losse pieken; zakt naarmate de groep groter wordt.' },
        { term: 'Piek per woning na gelijktijdigheid', def: 'Het deel van de groepspiek dat je per woning rekent; traditioneel 1 tot 1,5 kVA voor een woning op gas.' },
        { term: 'Gecontracteerd transportvermogen', def: 'Het maximale vermogen in kW dat de netbeheerder voor een aansluiting heeft afgesproken te transporteren.' },
      ],
    },
    {
      id: 'eng.gridplanning.loadflow',
      gist: 'Een loadflow rekent stroom per kabel en trafo en spanning per punt uit; een streng kan vol zijn terwijl het station ruimte heeft.',
      film: 'eng.gridplanning.loadflow',
      title: 'Loadflow in gewone woorden',
      pre: [
        {
          q: 'Twee identieke kabels voeren dezelfde stroom: de ene ligt in vochtige grond, de andere in droge grond. Welke wordt het eerst te warm?',
          options: ['Allebei even snel, want de stroom bepaalt de warmte', 'Die in vochtige grond, want water maakt de kabel warmer', 'Die in droge grond, want de warmte kan er slechter weg', 'Geen van beide, want kabels hebben geen last van de grond'],
          answer: 'Die in droge grond, want de warmte kan er slechter weg',
          why: 'Stroom verwarmt de kabel en de warmte moet de grond in. Droge grond voert warmte slecht af, dus die kabel wordt eerder te heet.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'Wat een loadflow beantwoordt',
          teach: [
            'Een loadflow, of loadflowberekening, beantwoordt één vraag: met al het verbruik en alle opwek op een bepaald moment, welke stroom loopt er door elke kabel en trafo, en welke spanning krijgt elk punt in het net? Nederlandse netplanners rekenen dat in tools als Vision of PowerFactory.\n\nPer asset krijg je twee getallen terug: de belasting, de stroom in % van wat de asset mag dragen, en de spanning in % van de nominale spanning. Rood is boven de 100% of buiten de spanningsband.',
          ],
          why: [
            'Een loadflow lost de wetten van stroom en spanning voor het hele net tegelijk op: wat de een verbruikt of opwekt, moet via de kabels aankomen. Zo krijg je per kabel een stroom en per punt een spanning.',
          ],
          simpler: [
            'Denk aan het waterleidingnet van een stad. Weet je waar elke kraan openstaat en waar het water de stad in komt, dan kun je uitrekenen hoeveel water door elke pijp gaat en welke druk elke kraan krijgt. Een loadflow doet dat voor stroom en spanning in het net.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Belastbaarheid van kabel en trafo',
          teach: [
            'Elke kabel en trafo heeft een belastbaarheid: de stroom die hij continu kan dragen zonder te warm te worden. Bij een kabel hangt dat af van doorsnede, grondsoort, grondtemperatuur en kabels ernaast (zie Transformatoren en kabels).\n\nVuistregel: een gangbare aluminium MS-kabel (middenspanning, 10 of 20 kV) draagt grofweg 250 tot 300 A, op 10 kV zo’n 4 tot 5 MVA. MVA (schijnbaar vermogen) ligt voor de meeste apparaten dicht bij MW. Stroom: I = S / (√3 × U), dus 2,5 MVA op 10 kV is zo’n 144 A.',
          ],
          why: [
            'Stroom door een kabel verwarmt hem, en die warmte moet de grond in. Een kabel in droge grond of met buren ernaast raakt zijn warmte slecht kwijt en wordt eerder te heet, dus kan hij minder stroom aan.',
          ],
          simpler: [
            'Een elektrische kachel in een kleine kast wordt veel heter dan in de open lucht, want de warmte kan niet weg. Een kabel gaat net zo. Is de grond droog of liggen er warme kabels naast, dan mag er minder stroom door. Dat is zijn belastbaarheid.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'voltage',
          title: 'Spanning en de spanningsband',
          teach: [
            'Spanning. Stroom door de weerstand van een kabel kost onderweg spanning (voltage drop). Lange, zwaarbelaste strengen eindigen op een winteravond laag; straten vol zonnepanelen lopen op een zonnige middag op.\n\nBij de klant moet LS (laagspanning) binnen 230 V ±10% blijven, dus 207 tot 253 V: dat is de spanningsband. Van de gemiddelden over tien minuten moet per week 95% daarin liggen, en boven 253 V mag nooit. Wordt de spanning te hoog, dan schakelen omvormers (inverters) van zonnepanelen zichzelf af. De planner verdeelt de band over het MS- en het LS-deel van het net.',
          ],
          why: [
            'Elke meter kabel heeft weerstand, en stroom door weerstand kost spanning. Bij verbruik is de spanning aan het eind lager; bij invoeding duwt de stroom de andere kant op en loopt de spanning aan het eind op.',
          ],
          simpler: [
            'Denk aan een lange tuinslang met de kraan aan het eind open. Hoe meer water er doorheen stroomt, hoe meer druk onderweg verloren gaat en hoe zwakker de straal aan het eind. Zo daalt de spanning langs een lange, zwaarbelaste kabel, en die moet binnen de band blijven.',
          ],
          ask: ['r2'],
        },
        {
          id: 'feeder',
          title: 'Eén streng kan vol zijn',
          teach: [
            'Een streng is één uitgaande MS-kabelroute vanuit een onderstation, met de MS-stations erop. De stationstrafo draagt de som van al zijn strengen, en die pieken niet tegelijk. Eén streng met een nieuw bedrijventerrein of drie zonneparken zit op 100% terwijl de rest op 40% zit.\n\nGroen op de openbare capaciteitskaart op stationsniveau betekent dus niet dat er ruimte is op jouw adres. Een planner kijkt naar het station, de streng en de spanning aan het eind.',
          ],
          why: [
            'Een station voedt veel strengen die elk op een ander moment of door andere klanten piekken. Het station ziet de som, maar een streng met veel nieuwe belasting kan zijn eigen grens halen terwijl het station nog ruimte heeft.',
          ],
          simpler: [
            'Denk aan een kantine met veel loketten. Er is genoeg eten in de keuken, maar bij het loket waar iedereen heen wil, loopt de rij vast. Zo kan een station nog ruimte hebben terwijl een streng al vol zit: de ruimte telt per kabel, niet als gemiddelde.',
          ],
          ask: ['r3'],
        },
        {
          id: 'moments',
          title: 'De twee slechtste momenten',
          teach: [
            'Twee slechtste momenten: de winteravondpiek (warmtepompen, laadpalen, weinig zon) voor afname (offtake), stroom van het net halen; en een zonnige voorjaarsmiddag met weinig verbruik voor invoeding, stroom op het net zetten.\n\nHetzelfde net, twee problemen: afnamecongestie en invoedingscongestie. Of die twee momenten te voorzichtig zijn, behandelt de les over tijdreeksen. Vraag in elk planningsoverleg: “Wat is hier maatgevend, afname of invoeding?”',
          ],
          why: [
            'Het net moet beide uitersten aankunnen. Bij hoge vraag zakt de spanning bij de klant; bij veel opwek keert de stroom om en stijgt de spanning. Elk uiterste test een ander deel van het ontwerp.',
          ],
          simpler: [
            'Een brug moet niet alleen het zwaarste verkeer dragen, maar ook de strengste vorst overleven, als het materiaal krimpt. Elke belasting vraagt een eigen controle. Zo test een planner het net op de koude winteravond en op de zonnige middag: elk moment heeft een eigen probleem.',
          ],
          example: {
            kind: 'worked',
            text: 'Een 10 kV-streng heeft een belastbaarheid van 300 A en piekt op een winteravond op 210 A. Het HS/MS-station erboven heeft 80 MVA aan trafo’s en piekt op 45 MVA. Een voedingsmiddelenfabriek aan het eind van de streng vraagt 2,5 MVA extra afname aan, vooral ’s avonds. Sales zegt: “Het station is amper half vol.”\n\nDie 2,5 MVA hoort bij zo’n 144 A. De streng piekt dan op 354 A, 118% van de belastbaarheid: de streng is de beperking, niet het station. Daarna de spanning aan het eind checken. Opties: het normaal openpunt verleggen zodat de buurstreng een deel overneemt, een eigen kabel vanaf het station, of de 2,5 MVA non-firm of buiten de avondpiek aanbieden tot er verzwaard is.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Het station heeft ruimte, maar die streng zit in de winterpiek op 95% en de spanning aan het eind zit al tegen de grens.”',
      recall: [
        {
          q: 'Een stroomkabel ligt al jaren in de grond en wordt niet te warm. Nu komen er vlak naast drie andere kabels, die ook warm worden. Er loopt nog evenveel stroom door de oude kabel. Wat verandert er voor die kabel?',
          options: ['Hij kan minder stroom aan, want de grond eromheen wordt warmer', 'Er gaat meer stroom doorheen, want de buurkabels duwen die erin', 'Niets, want wat een kabel aankan ligt aan zijn dikte en de grondsoort', 'Niets, want de klanten aan die kabel vragen niet meer dan eerst'],
          answer: 'Hij kan minder stroom aan, want de grond eromheen wordt warmer',
          hint: 'Een kabel wordt warm van de stroom. Waar moet die warmte heen?',
          why: 'Een kabel moet zijn warmte kwijt aan de grond. Is die grond al warm door de buren, dan lukt dat minder goed. Dezelfde stroom kan dan ineens te veel zijn. Hoeveel een kabel aankan, heet de belastbaarheid. Die hangt dus ook af van wat ernaast ligt.',
        },
        {
          q: 'Een grote stroomkabel in de wijk kan 250 tot 300 ampère aan. Een nieuwe fabriek heeft er 173 nodig. Wat betekent dat voor de kabel?',
          options: ['Er is nog volop ruimte, want dit is minder dan een kwart', 'Dit past niet, want het is veel meer dan de kabel aankan', 'Deze ene klant neemt al ruim de helft van de kabel in', 'Dit past nog net niet, want het is iets meer dan de kabel aankan'],
          answer: 'Deze ene klant neemt al ruim de helft van de kabel in',
          why: '173 van de 300 is al 58%, en van de 250 zelfs 69%. Aan zo’n kabel hangen ook nog een heleboel huizen en winkels. Eén grote klant kan daarom bepalen of er een nieuwe kabel moet komen. Het vermogen hierbij is 3 MVA, op 10.000 volt.',
        },
        {
          q: 'In een nieuwbouwwijk heeft elk dak zonnepanelen. Op zonnige middagen schakelen de omvormers zichzelf steeds uit: de kastjes die zonnestroom geschikt maken voor het stopcontact. Wat is de meest waarschijnlijke oorzaak?',
          options: ['De huizen gebruiken dan te veel stroom voor de transformator', 'De spanning in de straat loopt te hoog op', 'De kabels in de straat zijn te dik gekozen', 'Er is een storing in het grote onderstation'],
          answer: 'De spanning in de straat loopt te hoog op',
          why: 'Alle daken duwen op hetzelfde moment stroom de kabel in, en dat drukt de spanning omhoog. Boven zo’n 253 volt schakelt een omvormer zichzelf uit, om de apparaten in huis te beschermen. Even later probeert hij het opnieuw.',
        },
        {
          q: 'Uit een groot transformatorstation lopen twaalf kabels de stad in. Eén kabel is overbelast, en toch heeft het station zelf nog ruimte. Hoe kan dat?',
          options: ['Het station mag korter overbelast worden dan een kabel', 'Een kabel kan meer aan dan de transformatoren in het station', 'Een station heeft een vaste grens, en een kabel niet', 'De ene kabel is druk terwijl er door de andere weinig stroom loopt'],
          answer: 'De ene kabel is druk terwijl er door de andere weinig stroom loopt',
          why: 'Het station levert de som van alle kabels op dat moment. Zit er aan één kabel een grote fabriek en aan de andere vooral huizen, dan is die ene kabel vol terwijl het totaal meevalt. Een grotere transformator lost dit dus niet op.',
        },
        {
          q: 'Een planner laat een computer uitrekenen hoe de stroom door een wijk loopt. Zo’n berekening heet een loadflow. Wat vertelt de computer hem daarna? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoeveel klanten er aan een kabel zitten', 'Hoe vol een kabel of transformator zit', 'Hoe groot de kans is dat een kabel stukgaat', 'Of de spanning bij de klanten goed blijft'],
          answers: ['Hoe vol een kabel of transformator zit', 'Of de spanning bij de klanten goed blijft'],
          why: 'De berekening gaat over stroom en spanning, dus die twee komen eruit. Hoeveel klanten er zijn, moet je er juist zelf instoppen. En of een kabel stukgaat, hangt af van slijtage en graafwerk; daar weet deze berekening niets van.',
        },
        {
          q: 'Een planner bekijkt een wijk op drie verschillende momenten. Welk probleem kan er op elk moment ontstaan?',
          kind: 'match',
          pairs: [
            ['Een koude winteravond, met alle warmtepompen aan', 'De huizen vragen meer stroom dan het net kan brengen'],
            ['Een zonnige lentemiddag, terwijl bijna niemand thuis is', 'De daken leveren meer stroom dan het net kan afvoeren'],
            ['Een zonnige middag, aan het eind van een heel lange kabel', 'De spanning bij het laatste huis wordt te hoog'],
          ],
          why: 'Hetzelfde net kan op twee manieren vol raken: door verbruik en door opwek. Wie alleen de winteravond doorrekent, mist de zonnige middag. En in een lange kabel krijg je klachten over de spanning, ook als de kabel zelf nog lang niet vol is.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek vraagt extra vermogen aan. Daarmee zou de kabelstreng op 118% komen van wat hij mag dragen, terwijl het station erboven half vol is. Wat is de beste volgende stap van de planner?',
          options: ['Een zwaardere trafo in het station laten plaatsen', 'De spanning aan het eind checken en opties voor de streng zoeken', 'De aanvraag afwijzen, want een streng boven 100% kan niets meer aan', 'Wachten tot de volgende winterpiek en dan opnieuw meten'],
          answer: 'De spanning aan het eind checken en opties voor de streng zoeken',
          why: 'De streng is de beperking, niet het station. De planner checkt ook de spanning aan het eind en zoekt opties: het openpunt verleggen, een eigen kabel of de aanvraag non-firm aanbieden. Een zwaardere trafo helpt de streng niet.',
        },
        {
          q: 'Een fabriek vraagt extra vermogen aan op een middenspanningsstreng. De planner gaat na of de streng dat kan dragen. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De extra stroom van de aanvraag bepalen',
            'Die optellen bij de piek van de streng',
            'Het resultaat naast de belastbaarheid van de streng leggen',
          ],
          why: 'Eerst de extra stroom, dan de nieuwe piek van de streng, en dan de toets op de belastbaarheid. De spanning aan het eind toets je daarnaast apart.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder als Enexis, in een project over doorlooptijden van aansluitingen. Een accountmanager is gefrustreerd: “Op de openbare capaciteitskaart staat ons gebied als beschikbaar, maar netplanning zegt nee tegen deze klant. Klanten denken dat we iets verbergen.”',
        ask: 'Wat vraag je de netplanner om dat verschil uitlegbaar te maken?',
        model: 'Ik zou vragen op welk niveau de kaart capaciteit laat zien: alleen het station, of ook de strengen? Dan: wat is voor deze klant de beperking, de belasting van de streng of de spanning aan het eind, en in welke situatie, afname of invoeding? Laat de kaart alleen stations zien, dan hebben de accountmanagers één zin nodig om het aan klanten uit te leggen, en misschien moet er op de kaart een waarschuwing bij dat strengen vol kunnen zitten.',
        rubric: [
          'Vraagt op welk netniveau de capaciteitskaart ruimte laat zien',
          'Vraagt welke asset en welke situatie (afname of invoeding) maatgevend is',
          'Maakt van het antwoord iets wat accountmanagers aan klanten kunnen vertellen',
        ],
      },
      sayIt: 'Leg een nieuwe accountmanager in 60 seconden uit waarom een station met ruimte toch nee kan betekenen voor een klant.',
      terms: [
        { term: 'Loadflow', def: 'Berekening van stromen en spanningen in elk deel van het net op een bepaald moment.' },
        { term: 'Belastbaarheid', def: 'De stroom die een kabel of trafo continu kan dragen zonder te warm te worden.' },
        { term: 'Belasting', def: 'De stroom die een kabel of trafo moet dragen; in een loadflow uitgedrukt in % van zijn belastbaarheid.' },
        { term: 'Spanningsband', def: 'Het toegestane bereik bij de klant: 230 V ±10% op LS, dus 207 tot 253 V.' },
        { term: 'Streng', def: 'Eén uitgaande MS-kabelroute vanuit een onderstation, met de MS-stations erop.' },
        { term: 'Invoeding', def: 'Stroom op het net zetten, uit zonnepanelen, windmolens of batterijen; het omgekeerde van afname.' },
      ],
    },
    {
      id: 'eng.gridplanning.forecast',
      gist: 'Een prognose telt gemeten piek, toegezegde capaciteit maal realisatiefactor, autonome groei en scenariogroei op; het eerste jaar boven de grens is het knelpunt.',
      title: 'Prognose per station: van scenario naar knelpunt',
      pre: [
        {
          q: 'Een transformatorstation leverde vorig jaar op het drukste moment 36 MVA en kan er 45 aan. Nieuwe klanten hebben 6 MVA beloofd gekregen, maar gebruiken die nog niet. Waar rekent een planner mee voor de komende jaren?',
          options: ['Met 36, plus een deel van de beloofde 6, plus groei bij de oude klanten', 'Met 36, want dat is wat er in het echt is gemeten', 'Met 45 plus de beloofde 6, want dat is samen het maximum', 'Met 36, plus de aanvragen uit de hele regio, voor de zekerheid'],
          answer: 'Met 36, plus een deel van de beloofde 6, plus groei bij de oude klanten',
          why: 'De 36 is een goed begin, maar het blijft niet zo: de nieuwe klanten gaan straks draaien, en de oude kopen warmtepompen en auto’s. Laat je dat weg, dan lijkt er 9 MVA vrij die er straks niet meer is.',
        },
      ],
      parts: [
        {
          id: 'layers',
          model: { id: 'eng.gridplanning.forecast.layers', after: 0 },
          title: 'De lagen van een stationsprognose',
          teach: [
            'Een stationsprognose bouwt een planner uit lagen. Eerst de gemeten piek, gecorrigeerd voor temperatuur en ontdaan van omschakelingen na storingen. Daarbovenop de toegezegde capaciteit van klanten die nog bouwen. Dan de autonome groei (autonomous growth): bestaande klanten die elk jaar iets meer gebruiken.\n\nTot slot de groei uit scenario’s: warmtepompen, laadpalen en zonnepanelen per wijk, uit warmteplannen van gemeenten en de regionale energiestrategieën (RES).',
          ],
          why: [
            'Elke laag heeft een eigen bron en onzekerheid: wat gemeten is staat vast, wat toegezegd is komt waarschijnlijk, wat uit scenario’s volgt is een verwachting. Gescheiden houden laat zien waar de prognose zeker is.',
          ],
          simpler: [
            'Een bouwtekening van een huis begint met wat er al staat, krijgt daarbovenop de vergunde aanbouw en tot slot de plannen die de bewoners nog hebben. Elke laag is minder zeker. Zo bouwt de planner de prognose op: eerst meting, dan toezeggingen, dan groei.',
          ],
          ask: ['r0'],
        },
        {
          id: 'scenarios',
          title: 'Landelijke scenario’s per station',
          teach: [
            'Die scenario’s komen landelijk van Netbeheer Nederland. De Scenario’s Editie 2025, de basis voor de investeringsplannen van 2026, bouwen voort op II3050 en hebben vier beelden: Koersvaste Middenweg, de verwachte koers op basis van trends en beleid, en drie verkenningen daaromheen: Eigen Vermogen, Gezamenlijke Balans en Horizon Aanvoer.\n\nPlanners verdelen die landelijke getallen over buurten en stations, bijvoorbeeld met het Energietransitiemodel (ETM). Elke netbeheerder kiest zelf welk scenario hij in zijn plan gebruikt.',
          ],
          why: [
            'Niemand weet hoe snel mensen warmtepompen en auto’s kopen, dus kiest men samenhangende verhalen over de toekomst. Een scenario houdt zijn aannames bij elkaar, zodat alle netbeheerders vanuit hetzelfde beeld kunnen plannen en verschillen uitlegbaar blijven.',
          ],
          simpler: [
            'Een reisbureau legt verschillende reisroutes naast elkaar: langs de kust, door de bergen, langs de meren. Het zegt niet welke je rijdt, maar elke route is een samenhangend plan. Zo geven de landelijke scenario’s elk een beeld van de toekomst, en kiest de netbeheerder er een om mee te plannen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'promises',
          title: 'Toegezegd is niet gebouwd',
          teach: [
            'Niet alles wat is toegezegd, komt ook. Planners rekenen daarom met een realisatiefactor (realisation factor): het deel van de toegezegde capaciteit dat naar verwachting echt gebruikt wordt, vaak ergens tussen de helft en driekwart (vuistregel; elke netbeheerder kiest zijn eigen waarde). GOTORK, een regeling, haalt ongebruikte capaciteit terug.\n\nEén grote aanvraag, zoals een datacenter of een elektrolyser, telt niet als groeipercentage maar als aparte stap in het jaar dat hij aansluit.',
          ],
          why: [
            'Een toezegging is een recht, geen bouwvergunning of een draaiend bedrijf. Klanten vragen vaak meer dan ze uiteindelijk bouwen of gebruiken, dus telt een planner maar een deel mee. Een groot project komt als een sprong, niet als glijdende groei.',
          ],
          simpler: [
            'Een organisator van een bruiloft weet dat niet iedereen die toezegt ook komt. De planning gaat daarom uit van minder gasten dan toezeggingen. Zo telt de planner maar een deel van de toegezegde capaciteit mee. Een groot gezelschap wordt apart gerekend, op de dag dat het komt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'exceedance',
          title: 'Het jaar van overschrijding',
          teach: [
            'De uitkomst per asset en per scenario is het jaar van overschrijding (year of exceedance): het eerste jaar waarin de prognose boven de grens komt. Dat wordt een knelpunt in het investeringsplan.\n\nDe afstand tussen het lage en het hoge scenario laat zien hoe onzeker dat jaar is. Liggen ze ver uit elkaar, dan zijn no-regretstappen (stappen die in elk scenario nuttig zijn) extra waardevol.',
          ],
          why: [
            'Zet je de groeilijn uit de prognose tegen de vaste grens van een asset, dan snijden ze elkaar in een bepaald jaar. Verschilt de groei per scenario, dan schuift dat snijpunt, en de afstand ertussen is de onzekerheid.',
          ],
          simpler: [
            'Een kind groeit langs de streepjes op de deurpost. De streep waar het kind de bovenkant van het kozijn raakt, is het moment dat het er niet meer onderdoor kan. Groeit het snel of langzaam, dan komt dat moment eerder of later. Zo vind je het jaar waarop een asset vol zit.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen in de prognose',
          teach: [
            'Valkuilen: dubbeltelling, als laadpleinen al in de wachtrij staan én in de scenariogroei zitten; een zachte winter als basis; alleen naar afname kijken terwijl invoeding eerder knelt. In april 2026 schreef de ACM het begrijpelijk te vinden dat netbeheerders uitgaan van het scenario dat het meest van hun net vraagt, maar dat ze zo het risico lopen meer te investeren dan nodig.\n\nEen scherpe vraag: “Welk deel van deze groei is toegezegd, welk deel scenario, en tellen we iets dubbel?”',
          ],
          why: [
            'Elke groeibron kan hetzelfde stuk vraag al bevatten: een toegezegd laadplein zit ook in het scenario met meer auto’s. Tel je beide op, dan tel je dezelfde auto’s twee keer; je basis bepaalt de uitkomst.',
          ],
          simpler: [
            'Een vogeltelling die een vogel vanuit elk uitkijkpunt noteert, telt dezelfde vogel telkens opnieuw. Zo gaat het ook met groei: een laadplein dat in de wachtrij staat en in het scenario zit, telt dan onterecht opnieuw mee. Vraag dus uit welke bron elk stuk groei komt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een onderstation heeft een vaste capaciteit van 40 MVA. De gemeten, temperatuurgecorrigeerde piek is 31 MVA in 2026. Toegezegd aan bouwende klanten: 8 MVA, met een realisatiefactor van 75%: dat telt voor 6 MVA mee, dus 37 MVA in 2026. Autonome groei: 0,5 MVA per jaar. Het hoge scenario voegt vanaf 2027 1,5 MVA per jaar toe voor warmtepompen, het lage 0,5 MVA.\n\nIn het hoge scenario groeit het station met 2 MVA per jaar en staat het in 2028 op 41 MVA, boven de grens. In het lage scenario is dat 1 MVA per jaar en gebeurt het pas in 2030. Telt alles wat is toegezegd mee, dan is het al in 2027 zover.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Het jaar van overschrijding hangt even sterk af van de aanname over de toezeggingen als van het scenario: 2028 of 2030, en 2027 als alles komt. Laat beide gevoeligheden zien en vraag accountmanagement welke toezeggingen echt gaan bouwen. Pas daarna is het jaar scherp genoeg om te beslissen wanneer de uitbreiding moet starten.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “In het hoge scenario zit hij in 2028 vol, in het lage in 2030. Maar als al die toezeggingen echt komen, is het volgend jaar al.”',
      recall: [
        {
          q: 'Een planner voorspelt hoe druk een station over tien jaar is. Hij telt drie dingen op: de gemeten piek van nu, wat er aan nieuwe klanten is beloofd, en de verwachte groei. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['“Groei” gaat over nieuwe klanten die nog een aansluiting krijgen', 'De piek van nu is gemeten, de groei blijft een verwachting', 'Een belofte telt maar voor een deel, want sommigen gebruiken minder', 'Je telt belofte en groei samen als één getal, dat is het duidelijkst', 'Houd je de drie apart, dan zie je wat zeker is en wat niet', 'De gemeten piek verbeter je eerst voor een zachte of strenge winter'],
          answers: ['De piek van nu is gemeten, de groei blijft een verwachting', 'Een belofte telt maar voor een deel, want sommigen gebruiken minder', 'Houd je de drie apart, dan zie je wat zeker is en wat niet', 'De gemeten piek verbeter je eerst voor een zachte of strenge winter'],
          why: 'De groei komt van bestaande klanten, bijvoorbeeld door warmtepompen. Zou je alles op één hoop gooien, dan zie je niet meer welk deel vaststaat en welk deel een verwachting is. En na een zachte winter is de gemeten piek te laag om mee te beginnen.',
        },
        {
          q: 'Een station raakt in 2028 vol als het stroomverbruik snel groeit, en in 2030 als het langzaam groeit. Wat heeft een planner aan die twee jaartallen?',
          options: ['Hij kan 2030 vergeten, want van het vroegste jaar uitgaan is veiliger', 'Hij ziet hoe onzeker het is, en begint met stappen die in allebei goed zijn', 'Hij kan met 2029 rekenen, want dat ligt in het midden', 'Hij ziet dat er een fout in zit, want een station heeft maar één zo’n jaar'],
          answer: 'Hij ziet hoe onzeker het is, en begint met stappen die in allebei goed zijn',
          why: 'Niemand weet hoe snel mensen warmtepompen kopen. Twee jaartallen laten eerlijk zien hoeveel dat uitmaakt. Alvast grond kopen is in beide gevallen nuttig. Met bouwen kun je wachten tot je ziet welke kant het op gaat.',
        },
        {
          q: 'Het stroomverbruik kan snel of langzaam groeien. Een planner gaat voor alle stations uit van snelle groei. Wat is het grootste risico?',
          options: ['Dat hij de piek van vorig jaar niet meer kan gebruiken', 'Dat de stations veel later vol raken in zijn plan dan in het echt', 'Dat er stations worden gebouwd die straks half leeg staan', 'Dat klanten op de wachtlijst hun plek kwijtraken'],
          answer: 'Dat er stations worden gebouwd die straks half leeg staan',
          why: 'Snelle groei kan, maar is niet zeker. Bouw je overal op de snelste, dan staan er straks stations half leeg, en waren de ploegen ergens anders harder nodig. Vergelijk daarom een snel en een langzaam pad, en begin met stappen die in allebei goed zijn.',
        },
        {
          q: 'Een datacentrum vraagt evenveel stroom aan als een kleine stad. Het gaat over drie jaar open. Een planner voorspelt hoe druk het station de komende tien jaar wordt. Hoe neemt hij het datacentrum mee?',
          options: ['Als een iets snellere groei, ieder jaar een paar procent extra', 'Niet, want grote klanten zitten al in de landelijke verwachting', 'In tien gelijke stukjes, zodat de lijn netjes blijft lopen', 'Als één grote sprong, in het jaar waarin het opengaat'],
          answer: 'Als één grote sprong, in het jaar waarin het opengaat',
          why: 'Een wijk groeit huis voor huis, maar een datacentrum gaat in één keer aan. Smeer je dat uit over tien jaar, dan lijkt het station pas veel later vol, en komt de nieuwe transformator te laat.',
        },
        {
          q: 'Hoeveel stroom is er later nodig? Netbeheerders gebruiken landelijke scenario’s: uitgewerkte toekomstbeelden, waarvan er één Koersvaste Middenweg heet. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Netbeheerders moeten van de ACM hetzelfde scenario gebruiken', 'Koersvaste Middenweg gaat uit van de trends en het beleid van nu', 'Planners verdelen de landelijke getallen over buurten en stations', 'Een netbeheerder kiest zelf welk scenario hij in zijn plan gebruikt'],
          answers: ['Koersvaste Middenweg gaat uit van de trends en het beleid van nu', 'Planners verdelen de landelijke getallen over buurten en stations', 'Een netbeheerder kiest zelf welk scenario hij in zijn plan gebruikt'],
          why: 'Planners verdelen de landelijke getallen over buurten en stations, zodat ze zien waar het knelt. Koersvaste Middenweg is de verwachte koers op basis van trends en beleid. De ACM schrijft geen scenario voor: elke netbeheerder kiest zelf.',
        },
      ],
      practice: [
        {
          q: 'Nieuwe klanten hebben samen 8 MVA beloofd gekregen op een station. Niemand weet hoeveel ze straks echt gebruiken. Een planner wil voorspellen in welk jaar het station vol is. Hoe telt hij die 8 het beste mee?',
          kind: 'best',
          options: ['Helemaal, zodat hij zeker niet te laat is met bouwen', 'Nog niet, en hij past het aan zodra de klanten draaien', 'Voor een deel, en hij toont ook het jaar bij een ander deel', 'Zoals het buurstation: daar gebruikten klanten de helft'],
          answer: 'Voor een deel, en hij toont ook het jaar bij een ander deel',
          close: 'Helemaal, zodat hij zeker niet te laat is met bouwen',
          why: 'Hoeveel klanten straks gebruiken, is een aanname. Laat je twee aannames naast elkaar zien, dan weet iedereen hoe zeker het jaar is. Helemaal meetellen is goed als de contracten getekend zijn en er al gebouwd wordt, maar anders bouw je misschien voor niets.',
        },
        {
          q: 'Drie planners voorspellen hoe vol een station wordt, en maken elk een fout. Wat gaat er daardoor mis?',
          kind: 'match',
          pairs: [
            ['Hij telt een nieuw laadplein mee bij de aanvragen, en nog eens bij de groei', 'Het station lijkt eerder vol dan het echt is'],
            ['Hij begint met de piek van een heel zachte winter', 'Het station lijkt langer ruimte te hebben dan het echt heeft'],
            ['Hij kijkt alleen naar verbruik, terwijl er veel zonnepanelen bij komen', 'Het station raakt op een zonnige middag vol, en niemand zag dat komen'],
          ],
          why: 'De eerste bouwt te vroeg en de andere twee te laat. Te vroeg kost geld en ploegen die elders nodig zijn, te laat betekent dat klanten moeten wachten. Daarom kijkt een collega de aannames na, en niet alleen de som.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om de prognoses voor het investeringsplan te verbeteren. Elke regio rekent met een andere realisatiefactor voor toezeggingen, van 50% tot 100%, en niemand weet meer waarom.',
        ask: 'Wat stel je voor om dat recht te trekken?',
        model: 'Ik zou eerst terugkijken: van de toezeggingen van drie tot vijf jaar geleden, welk deel wordt nu echt gebruikt, per type klant? Dat geeft een gemeten realisatiefactor in plaats van een gevoel. Daarna zou ik voorstellen één factor per klanttype af te spreken, met de onderbouwing erbij, en die elk jaar bij te werken. Grote aanvragen zou ik apart houden en per stuk beoordelen.',
        rubric: [
          'Wil de factor meten uit oude toezeggingen in plaats van aannemen',
          'Stelt een gedeelde, onderbouwde factor per klanttype voor',
          'Houdt grote losse aanvragen apart',
        ],
      },
      sayIt: 'Leg een wethouder in 60 seconden uit waarom het station op papier al vol zit terwijl de meter nog ruimte laat zien.',
      terms: [
        { term: 'Autonome groei', def: 'De jaarlijkse groei van het verbruik van bestaande klanten, los van nieuwe aanvragen en scenario’s.' },
        { term: 'Koersvaste Middenweg', def: 'Het scenario van Netbeheer Nederland (Editie 2025) dat de verwachte koers van de energietransitie volgt op basis van trends en beleid.' },
        { term: 'Realisatiefactor', def: 'Het deel van de toegezegde capaciteit dat naar verwachting echt gebruikt gaat worden.' },
        { term: 'Jaar van overschrijding', def: 'Het eerste jaar waarin de prognose van een asset in een scenario boven zijn grens komt.' },
      ],
    },
    {
      id: 'eng.gridplanning.timeseries',
      gist: 'Een tijdreeks rekent alle uren van het jaar door en toont hoe vaak en hoeveel een grens wordt overschreden, niet alleen de piek.',
      title: 'Tijdreeksen en hostingcapaciteit',
      pre: [
        {
          q: 'Een planner rekent een straatkabel door voor één moment: de koudste avond van het jaar, met alle warmtepompen aan. De kabel blijkt dan te zwaar belast. Wat weet hij nog niet?',
          options: ['Niets, want het zwaarste moment is het enige dat telt', 'Hoeveel het graven per meter straat gaat kosten', 'Of dat 3 uur per jaar gebeurt, of 300 uur', 'Of de spanning bij het laatste huis laag wordt'],
          answer: 'Of dat 3 uur per jaar gebeurt, of 300 uur',
          why: 'Voor de oplossing maakt dat veel uit. Gaat het om een paar uur per jaar, dan kun je misschien de laadpalen even zachter zetten. Gaat het om honderden uren, dan heb je een dikkere kabel nodig. Daarvoor moet je alle uren van het jaar doorrekenen.',
        },
      ],
      parts: [
        {
          id: 'series',
          title: 'Alle uren van het jaar',
          teach: [
            'De klassieke methode rekent twee momentopnamen door: de winteravond voor afname en de zonnige middag voor invoeding, met vaste gelijktijdigheid. Dat is veilig, maar vaak te voorzichtig.\n\nEen tijdreeksberekening (time-series load flow) rekent de loadflow voor alle 8.760 uren of 35.040 kwartieren van een jaar, met een profiel per type aansluiting. Per asset krijg je dan de overschrijdingsduur (hoeveel uur) en de energie boven de grens, af te lezen in de belastingduurkromme: alle uren van het jaar gesorteerd van hoogste naar laagste belasting.',
          ],
          why: [
            'Een momentopname kijkt naar het ergste moment, dat zelden voorkomt. Reken je alle uren door, dan zie je hoe vaak en hoe lang een grens echt wordt geraakt, en hoeveel marge in de aanname zat.',
          ],
          simpler: [
            'Een winkelier noteert alleen de drukste minuut van een zaterdag en denkt dat het altijd zo druk is. Pas met de tellingen van alle uren blijkt dat het maar kort zo was. Zo laat de berekening van alle uren zien hoe vaak en hoe lang een grens echt geraakt wordt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'draws',
          title: 'Trekkingen en percentielen',
          teach: [
            'De profielen komen uit opgetelde meetdata van slimme meters, uit standaardprofielen per klantsoort en uit modellen: warmtepompen die meegaan met de buitentemperatuur, laadsessies van auto’s.\n\nEen probabilistische loadflow (probabilistic load flow) gaat verder: hij trekt honderden keren willekeurig wie een warmtepomp of auto heeft en wanneer die laadt, en rekent elke trekking door. Je krijgt een verdeling van de piek. Planners kiezen dan een percentiel, bijvoorbeeld het 95e: de piek die in 95% van de trekkingen niet wordt overschreden.',
          ],
          why: [
            'Wie een warmtepomp heeft en wanneer een auto laadt, is toeval. Door honderden keren willekeurig te trekken zie je hoe de piek in de praktijk uitvalt, en met een percentiel kies je hoe voorzichtig je wilt zijn.',
          ],
          simpler: [
            'Iemand gooit steeds opnieuw met dobbelstenen om te zien hoe vaak een hoog totaal valt. Na veel worpen blijkt welk totaal je bijna nooit overtreft. Zo trekt de planner willekeurig wie een warmtepomp heeft, rekent elke trekking na en kiest een veilige uitkomst uit de reeks.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hosting',
          title: 'Hostingcapaciteit',
          teach: [
            'Hostingcapaciteit (hosting capacity) is hoeveel extra invoeding of afname er op een punt bij kan voordat een grens wordt geraakt: belastbaarheid, spanningsband of beveiliging. Aan het eind van een lange streng is die meestal het laagst, omdat de spanning daar bij invoeding het eerst buiten de band loopt.\n\nDe openbare capaciteitskaart is een grove versie per station; hostingcapaciteit per streng of per kabel is fijner.',
          ],
          why: [
            'Een punt kent meerdere grenzen: stroom die de kabel verhit, spanning die uit de band loopt, beveiliging die niet afschakelt. De strengste grens bepaalt wat erbij kan, aan het eind van een lange streng vaak de spanning.',
          ],
          simpler: [
            'Denk aan een kanaal met een sluis. Een schip moet door de ondiepste plek en door de smalste sluisdeur. Die strengste grens bepaalt hoe groot een schip mag zijn. Zo is hostingcapaciteit: hoeveel er nog bij kan voordat een grens in het net wordt geraakt.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'value',
          title: 'Wat het oplevert en vraagt',
          teach: [
            'Wat het oplevert: vaak blijkt een grens maar een paar uur per jaar geraakt te worden, en dan is flexibiliteit goedkoper dan verzwaren. Wat het vraagt: een kloppende netopbouw in het GIS en goede meetdata.\n\nEn een referentiejaar (reference year): het weerjaar waarmee je rekent. Een zacht jaar onderschat de warmtepompen; veel netbeheerders kiezen een koud jaar, bijvoorbeeld een winter die eens in de tien jaar voorkomt.',
          ],
          why: [
            'Een rekenmodel laat zien dat een grens maar kort wordt gehaald; dan hoeft het net niet zwaarder, alleen ontlast. Het model is zo goed als zijn gegevens: een fout in het GIS of een gemiste meter schuift de uitkomst.',
          ],
          simpler: [
            'Een agenda lijkt vol, tot je ziet dat afspraken maar op enkele momenten echt over elkaar vallen. Dan neem je geen assistent aan, maar verschuif je een afspraak. Zo laat de berekening zien dat een grens zelden geraakt wordt. Dat werkt alleen als de agenda klopt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'risk',
          title: 'Hoeveel risico neem je?',
          teach: [
            'Experts discussiëren hoeveel risico het 95e percentiel neemt: in een op de twintig gevallen zit de echte piek erboven, en wie draagt dat? Voorstanders zeggen dat worst-case rekenen straten jaren te vroeg openlegt; tegenstanders wijzen op de eerste echt koude week.\n\nValkuil: een mooi model op slechte netdata. Een scherpe vraag: “Welk percentiel, welk referentiejaar, en wat gebeurt er in het slechtste uur?”',
          ],
          why: [
            'Een percentiel kiest een kans: wie het 95e neemt, accepteert dat de echte piek soms hoger uitvalt. Hoe hoger het percentiel, hoe zekerder maar ook hoe eerder de verzwaring; het is dus een keuze over wie het restrisico draagt.',
          ],
          simpler: [
            'Een bakker kiest hoeveel broden er gebakken worden. Bak je voor de allerdrukste dag, dan blijft er meestal veel liggen. Bak je voor een gewone dag, dan is het brood soms uitverkocht. Zo kiest een planner een percentiel: hoeveel kans op een tekort nog wordt geaccepteerd.',
          ],
          example: {
            kind: 'faded',
            text: 'Een LS-kabel met een belastbaarheid van 230 kVA voedt 60 woningen, waarvan veel binnenkort een warmtepomp en een laadpaal krijgen. De klassieke momentopname met vaste factoren geeft 260 kVA, 113% van de belastbaarheid. Het plan: de kabel verzwaren.\n\nEen probabilistische berekening met 1.000 trekkingen en een koud referentiejaar geeft: het 95e percentiel van de jaarpiek is 215 kVA, zo’n 93% van de belastbaarheid. De slechtste trekking komt op 245 kVA, met in dat jaar 6 uur boven de 230 kVA.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Zelfs de slechtste trekking zit maar 6 uur per jaar boven de grens. Kabels kunnen korte overbelasting hebben, dus nu verzwaren is waarschijnlijk te vroeg.\n\nZet een meting op het netstation, spreek een grens af (bijvoorbeeld: verzwaren zodra de gemeten piek 90% haalt) en bespreek slim laden met de gemeente. Leg vast welk risico je neemt en wie het draagt. Combineer het verzwaren later met ander graafwerk in de straat.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Op de momentopname is hij rood, maar in de tijdreeks zit hij maar een paar uur per jaar boven de grens. Dat lossen we eerst met slim laden op.”',
      recall: [
        {
          q: 'Een computer rekent 1.000 mogelijke winters door en geeft voor elke winter de hoogste belasting van een kabel. De planner kiest de kabel op het 95e percentiel daarvan. Wat betekent dat getal?',
          hint: 'Zet de 1.000 winters in gedachten op een rij van licht naar zwaar. Waar staat de gekozen winter?',
          options: ['In 950 van de 1.000 winters blijft de belasting eronder', 'In 50 van de 1.000 winters blijft de belasting eronder', 'In een gewone winter zit de belasting er 95% van de tijd onder', 'In de zwaarste winter zit de belasting er 5% boven'],
          answer: 'In 950 van de 1.000 winters blijft de belasting eronder',
          why: 'Zet de 1.000 uitkomsten op een rij van laag naar hoog en loop naar nummer 950. In één op de twintig winters komt de belasting er dus toch boven. Hoeveel uur dat dan duurt, zegt dit getal niet. De planner neemt het risico bewust, want een kabel voor de allerzwaarste winter is veel duurder.',
        },
        {
          q: 'Een boer wil zonnepanelen op een grote schuur aan het eind van een lange kabel. Een planner zoekt uit hoeveel zonnestroom er nog bij kan. Wat bepaalt dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoeveel de boer voor zijn aansluiting betaalt', 'Hoeveel stroom de kabel en de transformator aankunnen', 'Of de beveiliging nog goed werkt met stroom van twee kanten', 'Of de spanning bij de klanten binnen de grenzen blijft', 'Hoe oud de kabel volgens de administratie is'],
          answers: ['Hoeveel stroom de kabel en de transformator aankunnen', 'Of de beveiliging nog goed werkt met stroom van twee kanten', 'Of de spanning bij de klanten binnen de grenzen blijft'],
          why: 'De eerste grens die je raakt, bepaalt hoeveel erbij kan. Bij een lange kabel is dat vaak de spanning, ook als de kabel nog lang niet vol is. Leeftijd zegt weinig: een oude kabel in goede staat kan evenveel aan. Vaktaal voor wat er nog bij kan: hostingcapaciteit.',
        },
        {
          q: 'Een planner kan een kabel doorrekenen voor alle uren van een jaar, of alleen voor de zwaarste avond. Voor een eerste controle kiest hij vaak die ene avond. Waarom?',
          options: ['Een jaar doorrekenen zegt niets over de spanning', 'Het gaat snel, en je zit aan de veilige kant', 'Eén avond geeft een beter beeld van het hele jaar', 'Voor een heel jaar heb je geen gegevens van klanten nodig'],
          answer: 'Het gaat snel, en je zit aan de veilige kant',
          why: 'Kan de kabel de zwaarste avond aan, dan ook de rest van het jaar, en ben je klaar. Lukt dat niet, dan weet je nog niet of het om drie uur of om driehonderd uur gaat. Pas dan loont het om alle uren door te rekenen.',
        },
        {
          q: 'Twee boeren aan dezelfde lange kabel willen zonnepanelen. De ene woont vlak bij het station, de andere aan het eind. Bij de tweede past veel minder zonnestroom. Waarom?',
          options: ['Aan het eind liggen vaak de oudste en dunste kabels', 'Aan het eind ontbreekt vaak een goede beveiliging', 'Aan het eind loopt de spanning het eerst te hoog op', 'Aan het eind wonen in een dorp de meeste klanten'],
          answer: 'Aan het eind loopt de spanning het eerst te hoog op',
          why: 'Teruggeleverde stroom duwt de spanning op, en bij elke meter kabel komt er een beetje bij. Vlak bij het station merk je daar weinig van. Aan het eind is alles opgeteld, en komt de spanning als eerste boven de grens.',
        },
        {
          q: 'Een planner onderzoekt hoe vol een stroomnet kan worden. Hij gebruikt vier vaktermen. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['Tijdreeksberekening', 'Alle uren van een jaar na elkaar doorrekenen'],
            ['Probabilistische loadflow', 'Duizenden mogelijke jaren doorrekenen, en kijken hoe vaak het te druk wordt'],
            ['Hostingcapaciteit', 'Hoeveel zonnepanelen of verbruik er op een plek nog bij kan'],
            ['Referentiejaar', 'Het jaar waarvan je het weer gebruikt, vaak een jaar met een koude winter'],
          ],
          why: 'De eerste laat zien hoeveel uur het te druk is, de tweede hoe groot de kans daarop is. Met de derde geef je een klant antwoord. En kies je voor het weer een zachte winter, dan valt de uitkomst te mooi uit.',
        },
        {
          q: 'Een collega heeft een heel jaar doorgerekend voor de kabel in een straat. “Zie je wel, we hoeven geen dikkere kabel te leggen.” Wat vraag je het beste als eerste?',
          kind: 'best',
          options: ['Hoeveel een dikkere kabel per meter zou kosten, met graven en al', 'Van welke winter hij uitging, en hoe zwaar het drukste uur dan was', 'Hoeveel huizen in de straat nu al een warmtepomp hebben, en sinds wanneer', 'Hoe goed de gegevens over de kabels en huizen in de straat zijn, en hoe oud'],
          answer: 'Van welke winter hij uitging, en hoe zwaar het drukste uur dan was',
          close: 'Hoe goed de gegevens over de kabels en huizen in de straat zijn, en hoe oud',
          why: 'Met een zachte winter lijkt elke kabel dik genoeg. Eerst wil je dus weten hoe zwaar hij de kabel op de proef stelde. Of de gegevens kloppen, is de goede tweede vraag. Die gaat voor als je al weet dat er fouten in zitten.',
        },
      ],
      practice: [
        {
          q: 'Een planner weet niet wie er straks een warmtepomp of elektrische auto koopt. Daarom laat hij de computer duizend keer een mogelijke wijk verzinnen. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De computer loot welk huis een warmtepomp of auto krijgt',
            'De computer rekent uit hoe zwaar de kabel in die wijk belast wordt',
            'De planner zet de duizend uitkomsten op een rij, van laag naar hoog',
            'De planner kiest een kabel die bijna alle uitkomsten aankan',
          ],
          why: 'Eén verzonnen wijk zegt weinig, want die kan toevallig heel druk of heel rustig zijn. Pas met duizend naast elkaar zie je wat vaak voorkomt en wat zelden. Dan kun je kiezen hoeveel risico je neemt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over het verzwaringsprogramma voor LS-netten. Het team wil alle straten verzwaren die in de momentopname boven de 100% komen: zo’n 2.000 kabels. Een data-analist zegt dat tijdreeksen dat aantal misschien halveren.',
        ask: 'Wat vraag je voordat het programma wordt aangepast?',
        model: 'Ik zou vragen om een proef op een paar honderd kabels: hoeveel vallen er met tijdreeksen en een koud referentiejaar onder de grens, en met welk percentiel? Dan: hoe goed zijn de netdata van die kabels, want een model op foute data verschuift alleen het risico. En ik zou afspreken wat er gebeurt met de kabels die eraf vallen: meten en een grens afspreken waarop je alsnog verzwaart.',
        rubric: [
          'Wil eerst een proef op een deel van de kabels',
          'Vraagt naar datakwaliteit, percentiel en referentiejaar',
          'Regelt een vangnet voor kabels die niet verzwaard worden',
        ],
      },
      sayIt: 'Leg een manager in 60 seconden uit waarom een kabel die in de berekening rood is, toch nog jaren mee kan.',
      terms: [
        { term: 'Tijdreeksberekening', def: 'Een loadflow voor alle uren of kwartieren van een jaar, met een profiel per type aansluiting.' },
        { term: 'Probabilistische loadflow', def: 'Veel willekeurige trekkingen van wie wat heeft en wanneer het draait, met een verdeling van de piek als uitkomst.' },
        { term: 'Percentiel', def: 'De waarde waar een bepaald deel van de uitkomsten onder blijft; het 95e percentiel wordt in 95% van de gevallen niet overschreden.' },
        { term: 'Hostingcapaciteit', def: 'Hoeveel extra invoeding of afname er op een punt bij kan voordat een grens van belasting, spanning of beveiliging wordt geraakt.' },
        { term: 'Referentiejaar', def: 'Het weerjaar waarmee een tijdreeksberekening rekent, vaak een koud jaar zodat warmtepompen niet onderschat worden.' },
        { term: 'Belastingduurkromme', def: 'Alle kwartier- of uurwaarden van een jaar, gesorteerd van hoog naar laag; laat zien hoe lang de belasting boven een grens zit.' },
      ],
    },
    {
      id: 'eng.gridplanning.criteria',
      gist: 'Elk netontwerp moet door vier toetsen: thermisch, spanning, kortsluiting en reserve; de toets die het eerst faalt is maatgevend.',
      title: 'Ontwerpcriteria: vier toetsen voor elk netontwerp',
      pre: [
        {
          q: 'Een ontwerper kiest een kabel voor een lange straat. De kabel wordt nergens te warm. Toch keurt een collega het ontwerp af. Kan dat terecht zijn?',
          options: ['Nee, want een kabel die koel blijft, is dik genoeg', 'Nee, want een kabel in een straat heeft geen reserve nodig', 'Ja, want een kabel mag per meter niet te duur zijn', 'Ja, want de spanning in het laatste huis kan te laag zijn'],
          answer: 'Ja, want de spanning in het laatste huis kan te laag zijn',
          why: 'Niet te warm is maar één van de eisen. In een lange kabel gaat onderweg spanning verloren, en dan flikkert achteraan het licht. Ook kan de stroom bij kortsluiting daar zo klein zijn dat de zekering te traag smelt. Beide zijn een goede reden om af te keuren.',
        },
      ],
      parts: [
        {
          id: 'checks',
          model: { id: 'eng.gridplanning.criteria.checks', after: 0 },
          title: 'De vier toetsen',
          teach: [
            'Elk netontwerp moet door vier toetsen. Thermisch: blijft de stroom onder de belastbaarheid van kabels en trafo’s? Spanning: blijft de klant binnen de spanningsband? Kortsluiting: kan de apparatuur de kortsluitstroom aan, en is die stroom aan het eind van de kabel groot genoeg om de beveiliging snel te laten afschakelen? Reserve: wat gebeurt er als er iets uitvalt?\n\nDe toets die het eerst faalt, is maatgevend.',
          ],
          why: [
            'Een net kan op vier manieren falen: een te hete kabel, een spanning buiten de band, een te grote of te kleine kortsluitstroom, of een uitval zonder reserve. Elke toets vangt een andere zwakte, dus alle vier moeten slagen.',
          ],
          simpler: [
            'Een hijskraan wordt gekeurd op draagvermogen, op wind, op de stabiliteit van de voet en op de noodstop. Is alles goed behalve de voet, dan mag de kraan niet werken. Zo toetst een planner een netontwerp aan alle toetsen, en de zwakste toets bepaalt wat je moet aanpassen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'structure',
          title: 'Netstructuur en reserve',
          teach: [
            'De netstructuur (network structure) bepaalt hoeveel reserve er kan zijn. Een stralennet (radial network) heeft één weg van station naar klant: valt die uit, dan wacht de klant op reparatie. Zo zijn de meeste Nederlandse LS-netten gebouwd.\n\nMS-netten zijn ringen die op één punt openstaan, zodat je na een storing van de andere kant kunt voeden. Hoogspanningsnetten zijn vermaasd (meshed): gesloten lussen, zodat de stroom zonder onderbreking een andere weg neemt.',
          ],
          why: [
            'Reserve kan alleen als er een andere weg bestaat. Een stralennet heeft die niet, een ring heeft twee wegen die elkaar overnemen, en een vermaasd net heeft zoveel wegen dat de stroom zonder onderbreking een andere kant op gaat.',
          ],
          simpler: [
            'Een eiland met alleen een veerboot zit vast als die uitvalt. Met ook een tunnel is er een omweg, en met veel verbindingen merk je een afsluiting nauwelijks. Zo bepaalt de vorm van het net hoeveel reserve er kan zijn.',
          ],
          ask: ['r2'],
        },
        {
          id: 'voltage',
          title: 'Het spanningsbudget',
          teach: [
            'De spanningsband van 207 tot 253 V moet over het hele net verdeeld worden: het spanningsbudget (voltage budget). Het onderstation regelt de MS-spanning, de trafo in het netstation staat op een vaste aftakking, en de rest van de daling of stijging moet in de MS- en LS-kabels passen.\n\nNetbeheerders leggen in hun ontwerprichtlijnen vast hoeveel procent elk deel mag gebruiken; voor de LS-kabel is enkele procent gangbaar. Daling over een geleider is stroom maal weerstand.',
          ],
          why: [
            'Het onderstation zet de MS-spanning, de trafo staat op een vaste stand en elke kabel kost spanning. Wat een deel opmaakt, is voor het volgende weg, dus verdeel je de band over alle delen.',
          ],
          simpler: [
            'Denk aan een tank benzine voor een lange rit. Elke etappe verbruikt een deel, en wat vroeg is opgesoupeerd, ontbreekt later. Zo is de spanningsband een voorraad: elk deel van het net mag er een stuk van gebruiken, en wat het ene deel neemt, heeft het volgende niet meer.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'shortcircuit',
          title: 'Kortsluitvastheid',
          teach: [
            'Kortsluitvastheid (short-circuit withstand) is of schakelaars, kabels en rails de enorme stroom bij een kortsluiting een korte tijd doorstaan. Meer opwek en zwaardere trafo’s verhogen die stroom, dus een nieuwe trafo kan een oude installatie te zwak maken.\n\nAan het eind van een lange, dunne LS-kabel is de kortsluitstroom juist klein, en dan smelt de zekering te traag. Ontwerpers gebruiken standaardkabels en -trafo’s, zodat deze toetsen grotendeels vooraf gedaan zijn.',
          ],
          why: [
            'Bij kortsluiting begrenzen alleen de weerstand van bron en kabel de stroom. Een sterke bron dichtbij geeft een enorme stroom die apparatuur kan beschadigen, een zwakke bron ver weg te weinig om de zekering snel te laten smelten.',
          ],
          simpler: [
            'Bij een storm waait de wind vol door een brede straat vlak bij de kust, maar aan het eind van een lange, smalle steeg is er nog maar een briesje. Zo is de kortsluitstroom bij een sterk net enorm en kan hij apparatuur beschadigen, terwijl een lange, dunne kabel te weinig stroom geeft om de zekering snel te laten werken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen bij de toetsen',
          teach: [
            'Valkuilen: alleen thermisch toetsen terwijl de spanning het eerst knelt; een zwaardere trafo plaatsen zonder de kortsluitvastheid van de installatie te checken. Experts discussiëren of je nu al voor 2050 moet ontwerpen, met dikkere kabels die nog jaren half leeg liggen, of stap voor stap.\n\nDe eisen aan spanningskwaliteit staan in de Systeemcode elektriciteit en EN 50160; de rest is beleid van de netbeheerder zelf. Een scherpe vraag: “Welke van de vier toetsen is hier maatgevend?”',
          ],
          why: [
            'Een ontwerp is zo sterk als zijn zwakste toets. Wie alleen de stroom controleert, mist dat de spanning eerder knelt; wie een zwaardere trafo plaatst, laat de kortsluitstroom stijgen voor apparatuur die daar niet voor is gebouwd.',
          ],
          simpler: [
            'Wie een ketting ophangt aan een stevige haak maar de schakels niet nakijkt, merkt de zwakte pas als hij knapt. Zo kijkt een ontwerper alleen naar de stroom terwijl de spanning knelt, of plaatst een zwaardere trafo zonder te checken of de schakelaars die kortsluitstroom aankunnen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een nieuwe LS-kabel (aluminium, 150 mm²) van 300 m gaat naar 40 woningen. Belastbaarheid zo’n 250 A. De ontwerprichtlijn geeft de LS-kabel een spanningsbudget van 5%, zo’n 11,5 V. De woningen krijgen warmtepompen, dus de planner rekent 3,5 kVA per woning na gelijktijdigheid: 140 kVA samen.\n\nThermisch hoort daar zo’n 202 A bij, 81% van 250 A: in orde. Spanning, voorzichtig gerekend met alle belasting aan het eind en evenwichtig over de fasen: de daling komt op zo’n 12,7 V, 5,5% van 230 V: net boven het budget. De spanning is hier maatgevend, niet de stroom. Oplossing: de woningen over twee kabels verdelen, of een dikkere kabel.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Thermisch kan hij het makkelijk, maar met die lengte haal je de spanning aan het eind niet.”',
      recall: [
        {
          q: 'Aan het eind van een lange straat flikkert ’s avonds het licht: onderweg door de kabel gaat te veel spanning verloren. Wat maakt dat verlies groter? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een paar huizen in de straat die leeg staan', 'Meer laadpalen in de straat, dus meer stroom', 'Een dunnere kabel, die de stroom meer tegenhoudt', 'Een dikkere kabel, die de stroom minder tegenhoudt'],
          answers: ['Meer laadpalen in de straat, dus meer stroom', 'Een dunnere kabel, die de stroom meer tegenhoudt'],
          why: 'Het verlies is stroom maal weerstand. Meer laadpalen geven meer stroom, een dunnere of langere kabel geeft meer weerstand. Staan er huizen leeg of leg je een dikkere kabel, dan wordt het verlies juist kleiner en brandt het licht rustiger.',
        },
        {
          q: 'Uit een stopcontact moet tussen 207 en 253 volt komen. In de kabel van een straat mag maar een klein deel van dat verschil verloren gaan. Waarom niet alles?',
          options: ['Eerder in het net, tot aan de straat, gaat er ook al spanning verloren', 'Door een straatkabel loopt zo weinig stroom dat er niets verloren gaat', 'De transformator bij de straat vult het verlies in de kabel weer aan', 'De meter in huis geeft een te lage spanning aan, en dat moet je aftrekken'],
          answer: 'Eerder in het net, tot aan de straat, gaat er ook al spanning verloren',
          why: 'De stroom heeft al een hele reis achter de rug: door het grote station, een lange kabel naar de wijk en een kleine transformator. Elk stuk gebruikt een beetje van de speelruimte. Neemt de straatkabel alles, dan komt het laatste huis onder de 207 volt.',
        },
        {
          q: 'Van een groot station loopt een stroomkabel in een ring langs de netstations (transformatorhuisjes) in een wijk, en weer terug. Hoe staat zo’n ring in Nederland op een gewone dag meestal?',
          options: ['Helemaal gesloten, zodat de stroom van twee kanten komt', 'In losse stukken, die niet aan elkaar kunnen worden gemaakt', 'Op één plek open, zodat elk huisje van één kant stroom krijgt', 'Dubbel uitgevoerd, met twee kabels naast elkaar naar elk huisje'],
          answer: 'Op één plek open, zodat elk huisje van één kant stroom krijgt',
          why: 'Die open plek heet het normaal openpunt. Gaat er iets stuk, dan valt maar de helft van de ring uit. Daarna sluit de netbeheerder het openpunt, en krijgen de meeste huisjes stroom van de andere kant. Zou de ring altijd dicht zijn, dan viel bij één fout alles tegelijk uit.',
        },
        {
          q: 'Een lange laagspanningskabel blijft koel genoeg. Toch flikkert bij de laatste huizen het licht, en vallen er apparaten uit. Wat kijk je als eerste na?',
          options: ['Of er op die plek genoeg spanning overblijft', 'Of het netstation in de straat een kortsluiting aankan', 'Of de trafo in het netstation te zwaar belast is', 'Of er reserve is als er een kabel uitvalt'],
          answer: 'Of er op die plek genoeg spanning overblijft',
          why: 'Hoe langer de kabel, hoe meer spanning er onderweg verloren gaat. Bij de laatste huizen is de daling het grootst, en dat geeft vaak eerder problemen dan de stroom. Is de trafo te zwaar belast, dan merken ook de eerste huizen dat.',
        },
        {
          q: 'Aan het eind van een lange, dunne straatkabel ontstaat kortsluiting. De zekering aan het begin hoort dan snel door te smelten, maar dat duurt hier gevaarlijk lang. Hoe komt dat?',
          options: ['Er loopt juist te veel stroom, en dan blijft een zekering heel', 'De spanning is daar te hoog, en dat houdt de zekering koel', 'De lange kabel houdt de stroom tegen, dus er loopt te weinig', 'De kabel is daar te dik, dus de warmte komt niet bij de zekering'],
          answer: 'De lange kabel houdt de stroom tegen, dus er loopt te weinig',
          why: 'Een zekering smelt sneller als er meer stroom doorheen gaat. Een lange, dunne kabel remt ook de kortsluitstroom. Dan smelt de zekering traag, terwijl er al die tijd gevaar is. Daarom rekent een ontwerper dit na, ook als de kabel verder dik genoeg is.',
        },
        {
          q: 'Een ontwerper controleert een nieuwe kabel op vier punten. Welke vraag stelt hij bij elk punt?',
          kind: 'match',
          pairs: [
            ['Thermisch', 'Wordt de kabel nergens te warm?'],
            ['Spanning', 'Krijgt het laatste huis nog minstens 207 volt?'],
            ['Kortsluiting', 'Smelt de zekering snel genoeg als er iets misgaat?'],
            ['Reserve', 'Is er een andere weg voor de stroom als de kabel stukgaat?'],
          ],
          why: 'Het ontwerp is pas goed als alle vier kloppen. Welke het eerst misgaat, verschilt: in een korte, drukke straat is dat vaak de warmte, in een lange straat de spanning. Die zwakste bepaalt hoe dik de kabel moet worden.',
        },
      ],
      practice: [
        {
          q: 'Een nieuwe kabel voedt 40 huizen met warmtepompen. Hij wordt niet te warm: er loopt 81% van de stroom die hij aankan. Maar bij het laatste huis zakt de spanning iets te ver. Wat is de beste oplossing?',
          options: ['Het zo laten, want de kabel heeft nog 19% ruimte over', 'De huizen over twee kabels verdelen, of een dikkere kabel leggen', 'Afspreken dat de spanning in deze straat verder mag zakken', 'Een zwaardere transformator aan het begin van de straat zetten'],
          answer: 'De huizen over twee kabels verdelen, of een dikkere kabel leggen',
          why: 'Een dikkere kabel houdt de stroom minder tegen, en met minder huizen per kabel loopt er minder stroom. Allebei helpen ze tegen het spanningsverlies. Een zwaardere transformator kan meer leveren, maar verandert niets aan de kabel tot het laatste huis.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om ontwerpen sneller goed te keuren. Ontwerpers zeggen dat elk LS-ontwerp opnieuw met de hand op alle vier toetsen wordt gecontroleerd, ook als het een standaardsituatie is.',
        ask: 'Welke vraag stel je om de controle lichter te maken zonder risico?',
        model: 'Ik zou vragen voor welke situaties de standaardkabels en -trafo’s alle vier toetsen al vooraf halen: tot welke lengte en welk aantal woningen. Binnen die grenzen kan een ontwerp met een eenvoudige check door; daarbuiten volgt de volledige berekening. Ik zou ook vragen hoe vaak de handcontrole de laatste jaren echt iets vond, en welke toets dat was.',
        rubric: [
          'Zoekt de grenzen waarbinnen standaardontwerpen vooraf getoetst zijn',
          'Maakt onderscheid tussen een lichte check en een volledige berekening',
          'Vraagt om bewijs hoe vaak de handcontrole iets vindt',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit waarom een kabel die de stroom makkelijk aankan, toch afgekeurd kan worden.',
      terms: [
        { term: 'Netstructuur', def: 'Hoe kabels en stations met elkaar verbonden zijn: als straal, open ring of vermaasd net.' },
        { term: 'Stralennet', def: 'Een net met één weg van station naar klant, zonder omschakelmogelijkheid; zo zijn de meeste LS-netten gebouwd.' },
        { term: 'Vermaasd', def: 'Een net met gesloten lussen, waarin de stroom bij uitval van een verbinding zonder onderbreking een andere weg neemt.' },
        { term: 'Spanningsbudget', def: 'Het deel van de spanningsband dat elk deel van het net, van onderstation tot woning, mag gebruiken.' },
        { term: 'Kortsluitvastheid', def: 'Of schakelaars, kabels en rails de stroom bij een kortsluiting een korte tijd doorstaan.' },
      ],
    },
    {
      id: 'eng.gridplanning.structures',
      gist: 'Een MS-ring heeft volledige reserve als de som van beide strengen onder de belastbaarheid van één streng blijft.',
      title: 'De MS-ring: reserve door omschakelen',
      pre: [
        {
          q: 'Twee kabels voeden elk een halve wijk en zijn elkaars reserve. Elke kabel kan 250 ampère aan. Op het drukste moment loopt er door kabel A 170 en door kabel B 140. Kabel A gaat stuk. Kan B alles overnemen?',
          options: ['Ja, want beide kabels zitten onder de 250', 'Ja, als er binnen een uur wordt omgeschakeld', 'Nee, want samen is het 310, en dat is te veel', 'Nee, want een kabel kan er niets bij hebben'],
          answer: 'Nee, want samen is het 310, en dat is te veel',
          why: 'Na de storing moet B zijn eigen 140 én de 170 van A dragen. Op een gewone dag lijkt er dus ruimte genoeg, maar de reserve is er niet meer. Dat merk je pas op de avond dat het misgaat, tenzij je de twee vooraf optelt.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'Hoe een MS-ring werkt',
          teach: [
            'Een MS-ring bestaat uit twee strengen die elkaar raken bij een normaal openpunt: een schakelaar die openstaat. Valt een stuk kabel uit, dan scheiden monteurs het af en sluiten ze het openpunt, zodat de andere streng het gezonde deel overneemt.\n\nVoor de planner telt één vraag: is er na het omschakelen genoeg ruimte?',
          ],
          why: [
            'De strengen van een ring zijn met elkaar verbonden via een open schakelaar. Valt een stuk uit, dan sluit je die schakelaar en voedt de andere streng het gezonde deel, zonder te wachten op de reparatie.',
          ],
          simpler: [
            'Naar de stad lopen sporen, met ertussen een verbinding die normaal ongebruikt blijft. Ligt een stuk van het ene spoor eruit, dan gebruikt de trein de verbinding en rijdt over het andere spoor verder. Zo werkt een ring: het normaal openpunt wordt gesloten en de andere streng voedt het gezonde deel.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'reserve',
          title: 'De omschakelreserve',
          teach: [
            'Die ruimte is de omschakelreserve (switching reserve). Moet één streng in de piek alles van de andere kunnen overnemen, dan mag de som van beide niet boven de belastbaarheid van één streng komen; bij twee gelijke strengen betekent dat elk hooguit zo’n 50%.\n\nIn de praktijk laten planners vaak meer toe, rond 60 tot 70% (vuistregel, per netbeheerder anders), omdat bij een storing meestal maar een deel van de streng overgaat en kabels kort wat meer kunnen hebben.',
          ],
          why: [
            'De overnemende streng draagt zijn eigen belasting plus die van de ander. Past de som niet binnen zijn grens, dan wordt hij te warm. Daarom moet de som onder de belastbaarheid van een streng blijven.',
          ],
          simpler: [
            'Een buurman neemt tijdelijk de gasten van de overkant over. Zijn eigen gezin zit al aan tafel. Is de tafel te klein voor iedereen, dan past het niet. De omschakelreserve is de ruimte aan tafel die vrij moet blijven om de ander op te vangen.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'openpoint',
          title: 'Openpunt verleggen of koppelen',
          teach: [
            'De goedkoopste eerste stap als één helft groeit, is het normaal openpunt verleggen, zodat de belasting eerlijker over de twee strengen verdeeld is. Dat verandert de som niet: zit de som al te hoog, dan helpt alleen een extra verbinding of een nieuwe streng.\n\nEen stationskoppeling (inter-station link) verbindt strengen van twee verschillende onderstations. Dan kan een buurstation bijspringen als een heel onderstation uitvalt.',
          ],
          why: [
            'Het openpunt verlegt alleen waar de grens tussen de strengen loopt: wat de ene streng erbij krijgt, verliest de andere. De totale belasting blijft gelijk, alleen de verdeling verandert; een extra kabel voegt wel capaciteit toe.',
          ],
          simpler: [
            'Een schuifwand in een zaal verdeelt de stoelen over de zijkanten. Is een kant vol en de overkant leeg, dan schuif je de wand op. Zijn er in de hele zaal te veel mensen, dan helpt verschuiven niet: dan moet er een zaal bij.',
          ],
          ask: ['r2'],
        },
        {
          id: 'restoration',
          title: 'Hersteltijd',
          teach: [
            'De hersteltijd (restoration time) is hoe lang klanten zonder stroom zitten tot er omgeschakeld is. Met de hand, monteurs die naar de stations rijden, is dat vaak één tot twee uur. Met afstandsbediende schakelaars, die vanuit het bedrijfsvoeringscentrum werken, kan het in minuten.\n\nWaar je die schakelaars plaatst, is een planningskeuze: waar zitten de meeste klanten maal de meeste minuten? Dat stuurt de jaarlijkse uitvalduur: de minuten per klant per jaar zonder stroom.',
          ],
          why: [
            'Een klant zonder stroom wacht tot iemand schakelt. Een monteur moet naar het station rijden, een afstandsbediende schakelaar werkt vanuit het bedrijfsvoeringscentrum. De wachttijd is dus de rijtijd van een mens of de seconden van een signaal.',
          ],
          simpler: [
            'Een lamp valt uit in huis. Moet je naar de meterkast lopen om de groep om te zetten, dan duurt het. Zit er een schakelaar bij de bank, dan is het zo opgelost. Zo kost omschakelen met de hand veel meer tijd dan met een afstandsbediende schakelaar.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfall',
          title: 'De reserve verdwijnt ongemerkt',
          teach: [
            'Valkuil: nieuwe aansluitingen komen steeds op één helft, en de omschakelreserve verdwijnt ongemerkt. Niemand merkt het tot de eerste storing in de winter. Experts discussiëren of je beter in automatisering investeert of in extra kabel; automatisering verkort de onderbreking, maar maakt geen ruimte.\n\nEen scherpe vraag bij elke nieuwe aansluiting: “Kan de buurstreng deze streng in de winterpiek nog overnemen?”',
          ],
          why: [
            'Elke nieuwe aansluiting op een streng neemt een stuk van de ruimte die de buurstreng bij een storing nodig heeft. De reserve slijt dus zonder dat iemand een kabel verandert, en je merkt het pas als de reserve nodig is.',
          ],
          simpler: [
            'Een noodpot in een la raakt leeg doordat steeds iemand er wat uit pakt voor kleine uitgaven. Niemand merkt het, tot de wasmachine kapotgaat. Zo slijt de omschakelreserve door nieuwe aansluitingen, tot een storing in de winter.',
          ],
          example: {
            kind: 'worked',
            text: 'Strengen A en B vormen een ring en kunnen elk 300 A dragen. A piekt op 190 A, B op 150 A. Een storing vlak bij het onderstation zet heel streng A zonder voeding.\n\nAlles van A naar B komt op 340 A, 113% van 300 A: te veel. De helft van A naar B, zo’n 95 A, geeft B 245 A, 82%: dat kan. De andere helft wacht op de reparatie, of gaat via een derde verbinding. De reserve is dus maar gedeeltelijk.\n\nVoor volledige reserve van streng A via streng B moeten beide pieken samen, 340 A, onder 300 A blijven: er is 40 A te veel. Het openpunt verleggen helpt niet, want de som blijft gelijk. Opties: een koppeling met een streng van een buurstation, of een nieuwe streng die een deel van A overneemt.',
            split: 'Voor volledige reserve van streng A via streng B moeten beide pieken samen, 340 A,',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke streng zit netjes onder de grens, maar samen kunnen ze elkaar niet meer opvangen. De reserve is opgegeten.”',
      recall: [
        {
          q: 'Twee even dikke kabels voeden samen een wijk. Gaat er één stuk, dan moet de andere alles overnemen. Hoeveel stroom mag er op het drukste moment hooguit door de twee samen lopen?',
          options: ['De helft van wat één kabel aankan', 'Evenveel als beide kabels samen aankunnen', 'Evenveel als één kabel aankan', 'Twee derde van wat beide samen aankunnen'],
          answer: 'Evenveel als één kabel aankan',
          why: 'Na een storing gaat alles door de kabel die over is, dus het totaal moet daarin passen. Verdeel je het eerlijk, dan zit elke kabel normaal maar voor de helft vol. Dat lijkt zonde, maar die lege helft is precies de reserve.',
        },
        {
          q: 'Kabel A en kabel B zijn elkaars reserve en kunnen elk 250 ampère aan. Op het drukste moment loopt er 90 door A en 130 door B. Dan gaat A stuk. Wat kan B?',
          options: ['Een deel van A overnemen, want B is zelf al half vol', 'Alles van A overnemen, want samen is dat 220', 'Niets overnemen, want B heeft zijn eigen klanten', 'Alles overnemen, als B zelf eerst onder de 100 komt'],
          answer: 'Alles van A overnemen, want samen is dat 220',
          why: '90 + 130 = 220, en dat past in één kabel van 250. Dat B zelf al halfvol is, maakt niet uit: het gaat om het totaal. Komt er later een klant van 40 ampère bij, dan past het niet meer.',
        },
        {
          q: 'Twee kabelstrengen voeden een ring van stations, elk één helft. Waar ze elkaar raken staat de ring open. Eén helft krijgt veel nieuwe klanten, de andere niet. Wat is meestal de goedkoopste eerste stap?',
          options: ['Een nieuwe streng vanaf het onderstation leggen', 'Het punt waar de ring openstaat verleggen', 'De stations in de ring op afstand bedienbaar maken', 'De trafo in het onderstation vervangen'],
          answer: 'Het punt waar de ring openstaat verleggen',
          why: 'Verleg je het open punt, dan verhuizen er stations van de volle naar de rustige streng. Dat is een kwestie van schakelen, zonder graven. Een nieuwe streng of trafo kost veel meer.',
        },
        {
          q: 'In een wijk valt de stroom ongeveer één keer per jaar uit. Een monteur rijdt dan langs de stations om de stroom om te leiden. De netbeheerder maakt die schakelaars op afstand bedienbaar. Wat merkt de wijk?',
          options: ['De stroom valt minder vaak uit, want de kabels gaan langer mee', 'De stroom valt niet meer uit, want er is een reservekabel', 'Niets, want de kapotte kabel moet toch gerepareerd worden', 'De stroom valt even vaak uit, maar is veel eerder terug'],
          answer: 'De stroom valt even vaak uit, maar is veel eerder terug',
          why: 'Rijden en zoeken kost een uur of meer, op een knop drukken een paar minuten. De klanten krijgen dan stroom via een andere weg, en de kapotte kabel kan later gerepareerd worden. De kabels zelf blijven even kwetsbaar. Wil je minder storingen, dan moet je dus iets anders doen.',
        },
        {
          q: 'De netstations (transformatorhuisjes) van een wijk liggen aan een ring van twee kabels. Op één plek staat die ring open. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Bij de open plek kunnen de twee kabels aan elkaar worden gemaakt', 'Op een gewone dag loopt de stroom de hele ring rond', 'Na een storing krijgen de meeste huisjes stroom van de andere kant', 'Bij een storing is de hele wijk donker tot de kabel is gemaakt'],
          answers: ['Bij de open plek kunnen de twee kabels aan elkaar worden gemaakt', 'Na een storing krijgen de meeste huisjes stroom van de andere kant'],
          why: 'Door de open plek, het normaal openpunt, valt bij een storing maar één helft uit. Monteurs sluiten het kapotte stuk af en zetten het openpunt dicht. Dan neemt de andere kabel de gezonde huisjes over, en kan de reparatie rustig de volgende dag.',
        },
        {
          q: 'Twee strengen voeden samen een ring; valt er één uit, dan neemt de andere over. Alle nieuwe klanten komen op dezelfde streng. Die blijft net onder zijn grens. Wat gebeurt er met de reserve?',
          options: ['Die verdwijnt, en dat merk je pas bij een storing in de winter', 'Die groeit mee, omdat de andere streng nu minder belast is', 'Die blijft gelijk, want geen streng komt boven zijn grens', 'Die komt terug zodra de schakelaars op afstand werken'],
          answer: 'Die verdwijnt, en dat merk je pas bij een storing in de winter',
          why: 'Bij een storing moet één streng alles van beide dragen. Elke nieuwe klant maakt die som groter, tot de buurstreng het niet meer aankan. Op gewone dagen zie je dat niet, want de volle streng blijft onder zijn grens.',
        },
      ],
      practice: [
        {
          q: 'Stations in een wijk hangen aan een ring van twee kabelstrengen, die op één punt openstaat. Er gaat een kabel stuk. Hoe komt de stroom terug? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Een stuk kabel valt uit',
            'Monteurs scheiden het defecte stuk af',
            'Het open punt in de ring wordt gesloten',
            'De andere streng voedt het gezonde deel',
          ],
          why: 'Sluit je het open punt terwijl het kapotte stuk er nog aan zit, dan schakel je opnieuw op de storing. Daarom eerst afscheiden. Daarna kan de andere streng het gezonde deel voeden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. Een accountmanager wil een laadplein van 1,5 MVA aansluiten op een streng die volgens de loadflow nog 20% ruimte heeft. De netplanner aarzelt en noemt de omschakelreserve.',
        ask: 'Hoe help je de twee elkaar te begrijpen?',
        model: 'Ik zou de planner vragen om het in één zin uit te leggen: als de buurstreng uitvalt, moet deze streng die klanten overnemen, en dan is die 20% nodig. Dan zou ik vragen of het laadplein non-firm kan, zodat het teruggeregeld wordt tijdens een omschakeling, en hoe vaak dat naar verwachting gebeurt. Daarmee heeft de accountmanager een aanbod in plaats van een nee.',
        rubric: [
          'Laat de omschakelreserve in gewone woorden uitleggen',
          'Zoekt een aanbod waarbij de klant tijdens omschakelen terugregelt',
          'Vraagt hoe vaak dat in de praktijk nodig is',
        ],
      },
      sayIt: 'Leg een accountmanager in 60 seconden uit waarom een streng met 20% ruimte toch vol kan zijn.',
      terms: [
        { term: 'Normaal openpunt', def: 'De schakelaar in een MS-ring die openstaat; je sluit hem om een deel van de andere kant te voeden.' },
        { term: 'Omschakelreserve', def: 'De ruimte die een streng moet hebben om na een storing de klanten van de buurstreng over te nemen.' },
        { term: 'Stationskoppeling', def: 'Een verbinding tussen strengen van twee onderstations, zodat het ene station het andere kan helpen.' },
        { term: 'Hersteltijd', def: 'Hoe lang klanten na een storing zonder stroom zitten tot ze via een andere weg weer gevoed worden.' },
      ],
    },
    {
      id: 'eng.gridplanning.redundancy',
      gist: 'N-1 betekent dat het net blijft leveren als één component uitvalt; de vaste capaciteit is wat het station levert zonder het grootste component.',
      film: 'eng.gridplanning.redundancy',
      figure: 'eng.gridplanning.n1',
      title: 'N-1 en redundantie',
      pre: [
        {
          q: 'Een groot station maakt van hoogspanning middenspanning en heeft twee even grote transformatoren. De wet eist dat het blijft leveren als er één uitvalt. Hoeveel stroom mag de netbeheerder dan vast beloven aan klanten?',
          options: ['Zoveel als de twee samen aankunnen', 'Driekwart van wat één transformator aankan', 'De helft van wat één ervan aankan', 'Zoveel als één ervan aankan'],
          answer: 'Zoveel als één ervan aankan',
          why: 'Valt er één uit, dan moet de andere alles dragen. De helft van het station staat dus klaar als reserve. Vaktaal voor deze eis is N-1: het werkt ook met één onderdeel minder. Beloof je meer, dan gaat bij een storing in de winter het licht uit.',
        },
      ],
      parts: [
        {
          id: 'n1',
          title: 'Wat N-1 wel en niet dekt',
          teach: [
            'N-1 betekent dat het net blijft leveren als één willekeurig component uitvalt: een trafo, een kabel, een lijn, een rail (de dikke geleider in een station waar alle inkomende en uitgaande circuits op aansluiten). N is alles in bedrijf; min één is de zwaarste enkele uitval.\n\nHet dekt niet twee storingen tegelijk, of een storing terwijl een ander deel in onderhoud is. Tijdens gepland werk draai je vaak zonder reserve, en daarom plan je onderhoud op momenten met weinig belasting.',
          ],
          why: [
            'Het ontwerp wordt getoetst door een onderdeel weg te denken en te kijken of de rest de belasting draagt. Twee storingen tegelijk, of een storing tijdens onderhoud, is een ander geval: dan ontbreekt meer dan het ontwerp dekt.',
          ],
          simpler: [
            'Een vliegtuig kan doorvliegen als de ene motor uitvalt, want de andere neemt het over. Valt ook de andere motor uit, dan niet meer. N-1 geeft zo’n garantie voor een losse uitval. Staat een deel ook nog in onderhoud, dan ontbreekt de reserve.',
          ],
          film: true,
          ask: ['r1', 'c0'],
        },
        {
          id: 'firm',
          title: 'Vaste capaciteit kost ruimte',
          teach: [
            'Wat het kost. Een station met twee trafo’s van 40 MVA heeft een vaste capaciteit van zo’n 40 MVA, geen 80: wat het kan leveren als het grootste component eruit ligt. Het grootste deel van het jaar staat de helft stil als reserve.\n\nVoor een paar kabels geldt hetzelfde. “Het station is half leeg” en “het station is vol” kunnen dus allebei waar zijn. Trafo’s kun je bij koud weer een paar uur overbelasten, dus planners rekenen soms iets boven de 40.',
          ],
          why: [
            'Valt de ene trafo uit, dan moet de andere alles dragen. Normaal mag je dus niet meer vragen dan een trafo kan, anders is de reserve weg. De helft die stilstaat is de prijs voor het opvangen van die uitval.',
          ],
          simpler: [
            'Een bedrijfsbus heeft altijd een reservewiel in de kofferbak. Dat wiel draagt op gewone dagen niets, maar zonder dat wiel sta je bij een lekke band stil. Zo staat in een station de reserve-trafo stil: hij telt niet mee in wat je gewoon mag leveren.',
          ],
          ask: ['r0'],
        },
        {
          id: 'levels',
          title: 'Regels per spanningsniveau',
          teach: [
            'De regels verschillen per spanningsniveau. Sinds 1 januari 2026 eist de Energiewet zelf de enkelvoudige storingsreserve op het transmissienet: 110 kV en hoger, inclusief de trafo’s naar het regionale net. Eén storing mag hooguit een korte onderbreking geven; de precieze grenzen staan in de actuele codes, dus check die.\n\nMS-ringen hebben die eis niet: de reserve is omschakelen binnen enkele uren. In LS wachten klanten op de reparatie.',
          ],
          why: [
            'Hoe hoger het spanningsniveau, hoe meer klanten van een verbinding afhangen en hoe groter het gevolg van een uitval. Daarom is reserve op hoogspanning wettelijk geëist, bouwt men in MS ringen en accepteert men in LS het wachten op reparatie.',
          ],
          simpler: [
            'Een ziekenhuis heeft een noodstroomaggregaat, een woonhuis een zaklamp. Hoe meer mensen van een voorziening afhangen, hoe zwaarder je de reserve maakt. Zo geldt de strengste reserve-eis op de hoogste spanning, en kunnen straten wachten op reparatie.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'nonfirm',
          title: 'Non-firm: de vluchtstrook',
          teach: [
            'Wanneer netbeheerders het loslaten. Met congestie overal gingen netbeheerders de reserve uitgeven als non-firm capaciteit: een klant mag die in normaal bedrijf gebruiken, maar wordt teruggeregeld of afgeschakeld als een component uitvalt of in onderhoud is. TenneT noemde dat de vluchtstrook gebruiken, net als op de snelweg.\n\nJe ruilt leveringszekerheid in voor capaciteit nu. In het contract moet staan wie dat risico draagt, en het bedrijfsvoeringscentrum (control room) moet er binnen minuten op kunnen sturen.',
          ],
          why: [
            'De reserve is capaciteit die in gewone tijden ongebruikt blijft. Verkoop je die aan een klant die hem inlevert zodra een component uitvalt, dan gebruik je de ruimte nu zonder te bouwen, maar de levering is niet meer gegarandeerd.',
          ],
          simpler: [
            'Een hotel houdt een kamer vrij voor het geval een gast in nood komt. Verhuurt het de kamer aan iemand die moet vertrekken zodra het nodig is, dan wordt de kamer gebruikt zonder aan te bouwen. Die gast weet dat het verblijf niet vaststaat.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfalls',
          title: 'Strikt N-1 of niet',
          teach: [
            'Experts discussiëren of strikte N-1 overal nog betaalbaar is, of dat sommige klanten liever een zeldzame onderbreking accepteren dan jaren wachten. Valkuil: non-firm contracten verkocht, maar niemand heeft getest of het bedrijfsvoeringscentrum ze echt kan terugregelen.\n\nTwee scherpe vragen: “Is deze grens thermisch, of is het de N-1-reserve?” en “Wat gebeurt er als die andere trafo in onderhoud is?”',
          ],
          why: [
            'Hoe strenger de eis, hoe meer capaciteit als reserve stilstaat terwijl klanten wachten. Daarom weegt men een zeldzame uitval af tegen het jaren wachten van klanten, en daarom moet een contract dat terugregelen belooft ook echt getest zijn.',
          ],
          simpler: [
            'Een school wil bij elke klas een reserveleerkracht. Dat is veilig, maar het kost veel, en intussen zijn er klassen zonder leraar. Soms kies je liever voor een kleine kans dat een les uitvalt. Zo wegen netexperts hoe streng de reserve moet zijn.',
          ],
          example: {
            kind: 'faded',
            text: 'Een HS/MS-station heeft twee trafo’s van 40 MVA, dus een vaste capaciteit van zo’n 40 MVA. De piekbelasting is 46 MVA en groeit met zo’n 2 MVA per jaar. Valt in de piek een trafo uit, dan draagt de andere 46 MVA, 115%. In normaal bedrijf staat 34 MVA aan trafocapaciteit stil. Er is een nieuw station in de buurt gepland, maar dat duurt nog 6 jaar; over 3 jaar is de piek al 52 MVA.\n\nEr liggen twee nieuwe aanvragen: een koelhuis van 3 MVA en een batterij van 4 MVA.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Het station zit al 6 MVA boven N-1, dus nieuwe vaste aanvragen kunnen niet. De 115% is een paar koude uren te overleven, maar alleen als je belasting kunt verplaatsen: vraag dus hoeveel MVA je via het MS-net naar buurstations kunt omschakelen.\n\nOmdat een groot deel in normaal bedrijf stilstaat, kun je beide aanvragen wel non-firm aanbieden: normaal volle capaciteit, teruggeregeld als een trafo eruit ligt. Let op de groei: de reserve wordt elk jaar dunner.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Op papier is hij half leeg, maar dat is onze N-1-reserve. Die kunnen we alleen non-firm uitgeven.”',
      recall: [
        {
          q: 'Een station heeft een transformator van 40 MVA en een van 20. Het moet blijven leveren als er één uitvalt. “Dan kunnen we 40 beloven”, zegt een collega. Wat antwoord je?',
          options: ['Klopt: valt de kleine uit, dan levert de grote de 40 gewoon door', 'Klopt: de grote doet het meeste werk, dus die bepaalt wat kan', 'Klopt niet: ze draaien samen, dus je kunt 60 beloven', 'Klopt niet: valt de grote uit, dan is er nog maar 20'],
          answer: 'Klopt niet: valt de grote uit, dan is er nog maar 20',
          hint: 'Stel je de ene uitval voor die dit station het hardst raakt.',
          why: 'Je weet niet welke van de twee het begeeft, dus je rekent met de vervelendste: de grote. Dan blijft de kleine over. Zijn twee transformatoren verschillend, dan kijk je altijd wat er overblijft zonder de grootste.',
        },
        {
          q: 'Een station heeft twee transformatoren die elkaars reserve zijn. Eén ervan moet een week uit voor onderhoud. De netbeheerder kiest daarvoor een rustige week in het voorjaar. Waarom?',
          options: ['Dan werken de monteurs sneller, omdat het buiten warmer is', 'Dan kan de andere het aan, want reserve is er die week niet', 'Dan is reserve niet nodig, want die eis geldt voor de winter', 'Dan mag het van de wet, want in de winter is onderhoud verboden'],
          answer: 'Dan kan de andere het aan, want reserve is er die week niet',
          why: 'Een week lang hangt alles aan één transformator: er is geen N-1 meer, zeggen vakmensen. In de winter zou die het misschien niet alleen aankunnen. In een rustige week wel, en gaat er toch iets mis, dan zijn de gevolgen kleiner. Helemaal zonder risico is het nooit.',
        },
        {
          q: 'Bij graafwerk is een kabel in een middenspanningsring kapotgetrokken. Klanten zitten zonder stroom. Hoe krijgen ze die vóór de reparatie meestal terug?',
          options: ['Via het punt in de ring dat normaal openstaat', 'Via een tweede kabel die meteen overneemt', 'Via een batterij in een station in de wijk', 'Via een noodaggregaat bij de klanten'],
          answer: 'Via het punt in de ring dat normaal openstaat',
          why: 'Een ring kan van twee kanten stroom krijgen, maar staat normaal op één punt open. Monteurs scheiden het kapotte stuk af en sluiten dat punt. Dan komt de stroom van de andere kant.',
        },
        {
          q: 'Een station houdt ruimte vrij voor als er een transformator uitvalt. Een batterij-eigenaar mag die ruimte zolang gebruiken. De netbeheerder noemt dat “rijden op de vluchtstrook”. Wat moet de eigenaar daarvoor accepteren?',
          hint: 'Denk aan de vluchtstrook langs de snelweg: soms mag je erop rijden. Wanneer moet je eraf?',
          options: ['Dat hij meer betaalt dan de andere klanten', 'Dat hij pas na de andere klanten wordt aangesloten', 'Dat hij moet stoppen als er iets uitvalt', 'Dat hij de ruimte ’s nachts krijgt, en overdag niet'],
          answer: 'Dat hij moet stoppen als er iets uitvalt',
          why: 'Zolang alles werkt, staat de reserve toch leeg en kan de batterij hem gebruiken. Valt er een transformator uit, dan hebben de andere klanten die ruimte zelf nodig. Voor een batterij is dat prima, voor een ziekenhuis niet.',
        },
        {
          q: 'In het stroomnet gaat ergens een kabel stuk. Hoe snel is er weer stroom? Dat hangt af van welke kabel het is.',
          kind: 'match',
          pairs: [
            ['Een hoogspanningslijn tussen steden', 'Bijna meteen: er is een tweede weg, dat eist de wet'],
            ['Een kabel in de ring langs de netstations (transformatorhuisjes) van een wijk', 'Meestal binnen een paar uur: eerst moet er worden geschakeld'],
            ['De kabel onder één straat', 'Pas als de kabel is gemaakt: er is geen tweede weg'],
          ],
          why: 'Hoe meer mensen er van een kabel afhangen, hoe meer reserve erbij hoort. Aan een hoogspanningslijn hangen steden, aan een straatkabel een paar tientallen huizen. Onder elke straat een tweede kabel leggen zou veel te duur zijn.',
        },
        {
          q: 'Een station heeft reserveruimte voor noodgevallen. Die is nu verkocht aan klanten die beloven te stoppen zodra er iets uitvalt. Wat moet de planner nu als eerste regelen?',
          options: ['Nog meer van zulke klanten zoeken, zodat de reserve goed benut is', 'De eis van reserve voor dit station laten vallen, nu die verkocht is', 'Een lijst van deze klanten maken voor de directie', 'Proberen of die klanten echt binnen een paar minuten stoppen'],
          answer: 'Proberen of die klanten echt binnen een paar minuten stoppen',
          why: 'Bij een storing is er geen tijd om te bellen en te wachten. Stoppen de klanten niet snel genoeg, dan raakt de transformator die over is overbelast en valt alles uit. Een belofte op papier is pas een reserve als je haar hebt getest.',
        },
      ],
      practice: [
        {
          q: 'Een station is zo gebouwd dat het blijft leveren als er één onderdeel uitvalt. Bij welke gebeurtenissen houden de klanten dus stroom? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Twee onderdelen gaan op dezelfde dag stuk', 'Eén van de transformatoren gaat stuk', 'Er gaat iets stuk terwijl een ander deel in onderhoud is', 'Eén van de kabels naar het station gaat stuk', 'Eén van de rails die de stroom in het station verdelen gaat stuk'],
          answers: ['Eén van de transformatoren gaat stuk', 'Eén van de kabels naar het station gaat stuk', 'Eén van de rails die de stroom in het station verdelen gaat stuk'],
          why: 'Vakmensen noemen dit N-1: één tegelijk vangt het station op, twee niet. Onderhoud telt ook mee: is er al een deel uit, dan is de reserve op, en kan er niets meer bij stukgaan. Daarom plant een netbeheerder onderhoud in een rustige tijd, zoals het voorjaar.',
        },
      ],
      situation: {
        scene: 'Je zit bij een congestiesessie van een regionale netbeheerder. Een vertegenwoordiger van een bedrijventerrein zegt: “Volgens jullie eigen cijfers zitten beide trafo’s op 45%. Jullie zitten op de helft van je capaciteit en zeggen toch nee.”',
        ask: 'Hoe help je de netbeheerder dit te beantwoorden zonder zich achter jargon te verschuilen?',
        model: 'Ik zou gewoon zeggen dat die tweede helft de reserve is die het licht aanhoudt als één trafo uitvalt. Dan zou ik de netplanner vragen of die reserve non-firm aangeboden kan worden: normaal bruikbaar, teruggeregeld bij een storing of onderhoud. En ik zou de bedrijven vragen wie daarmee kan leven, en hoeveel uur per jaar.',
        rubric: [
          'Legt de reserve uit in één gewone zin',
          'Brengt non-firm gebruik van de N-1-reserve in als optie',
          'Vraagt welke klanten terugregelen accepteren, en hoe vaak',
        ],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit waarom een half leeg onderstation toch vol kan zijn.',
      terms: [
        { term: 'N-1', def: 'Het net blijft leveren als één willekeurig component uitvalt.' },
        { term: 'Rail', def: 'De dikke geleider in een station waar alle inkomende en uitgaande circuits op aansluiten.' },
        { term: 'Vaste capaciteit', def: 'Wat een station kan leveren als het grootste component uit bedrijf is.' },
        { term: 'Non-firm', def: 'Capaciteit die de netbeheerder mag terugregelen, bijvoorbeeld als de reserve nodig is.' },
        { term: 'Vluchtstrook', def: 'Het beeld van TenneT voor de N-1-reserve: capaciteit die je mag gebruiken tot een storing of onderhoud hem terug nodig heeft.' },
      ],
    },
    {
      id: 'eng.gridplanning.riskdesign',
      gist: 'Risicogestuurd ontwerpen weegt kans maal niet-geleverde energie maal waarde per MWh tegen de jaarkosten van de maatregel.',
      title: 'Risicogestuurd ontwerpen: wanneer N-1 loslaten',
      pre: [
        {
          q: 'Een extra kabel kost €2 miljoen. Zonder die kabel is er een kleine kans dat een wijk dagenlang te weinig stroom heeft. De een vindt dat onacceptabel, de ander vindt de kans te klein. Welke vergelijking helpt jullie besluiten?',
          options: ['De schade van één zo’n uitval naast de prijs van de kabel', 'De kans op uitval hier naast de kans in andere wijken', 'De prijs van deze kabel naast die van de vorige kabel', 'Het risico per jaar in euro’s naast de kosten per jaar'],
          answer: 'Het risico per jaar in euro’s naast de kosten per jaar',
          why: 'Je collega’s kijken elk naar de helft: de een naar de schade, de ander naar de kans. Kans maal schade geeft euro’s per jaar, en die leg je naast de kabelkosten per jaar. Alleen de schade van één uitval laat de kans weg, en dan lijkt bijna iedere kabel de moeite waard.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risico in euro’s per jaar',
          teach: [
            'Strikte N-1 is deterministisch: het ontwerp voldoet of niet. Risicogestuurd ontwerpen vraagt hoeveel een tekort kost. Risico in euro’s is de kans op falen per jaar maal het gevolg in euro’s.\n\nBij een net is het gevolg vooral niet-geleverde energie (energy not served): de MWh die klanten niet krijgen, plus schade en herstelkosten. Zo kun je een zeldzame, grote onderbreking vergelijken met een maatregel die elk jaar geld kost.',
          ],
          why: [
            'Strikte N-1 zegt alleen of het ontwerp voldoet. Door kans en gevolg te vermenigvuldigen krijg je een bedrag per jaar, zodat een zeldzame grote onderbreking en een maatregel die elk jaar geld kost, in dezelfde eenheid te vergelijken zijn.',
          ],
          simpler: [
            'Een verzekering rekent met kans maal schade. Een kleine kans op enorme schade kan in euro’s per jaar even zwaar wegen als een grote kans op een kleine schade. Zo zet een planner een zeldzame lange onderbreking om in euro’s per jaar, om hem naast een maatregel te leggen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voll',
          title: 'Wat een niet-geleverde MWh waard is',
          teach: [
            'Wat is een niet-geleverde MWh waard? De ACM stelde in 2022, na onderzoek van Ecorys en SEO, de VOLL (value of lost load) vast op €68.887 per MWh: zo’n €69 per kWh, gemiddeld over huishoudens en bedrijven. Die waarde is bedoeld voor de leveringszekerheid van het hele systeem.\n\nNetbeheerders gebruiken voor netbesluiten vaak hun eigen waarderingskader, bijvoorbeeld een bedrag per klantminuut. Het verschil tussen die waarden kan de uitkomst omdraaien, dus noem altijd welke waarde je gebruikt.',
          ],
          why: [
            'Wat een uur zonder stroom kost, hangt af van wie de stroom mist: een fabriek verliest productie, een huishouden gemak. De VOLL middelt dat tot een bedrag per MWh. Een andere waarde verandert het risico en kan de uitkomst omdraaien.',
          ],
          simpler: [
            'Wat een dag zonder internet kost, hangt af van wie het mist: een webwinkel verliest omzet, een gepensioneerde een filmavond. Een gemiddelde waarde voor een niet-geleverde MWh stopt dat in een bedrag. Neem je een andere waarde, dan verandert de uitkomst.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sum',
          title: 'Risico tegen jaarkosten',
          teach: [
            'De rekensom: kans dat het misgaat per jaar × niet-geleverde energie als het misgaat × waarde per MWh. Daartegenover staan de equivalente jaarkosten van de maatregel: bij 4% rente over 40 jaar zo’n 5,05% van de prijs per jaar.\n\nIs het weggenomen risico groter dan de jaarkosten, dan loont de maatregel. Is het kleiner, dan kun je beter met non-firm contracten, omschakelen of een mobiele trafo als noodmaatregel werken.',
          ],
          why: [
            'Een maatregel loont als het risico dat hij wegneemt groter is dan zijn kosten per jaar. Daarom reken je de prijs om naar een bedrag per jaar met rente en levensduur, en zet je het risico ook per jaar neer.',
          ],
          simpler: [
            'Een duur fietsslot loont als de kans op diefstal maal de waarde van de fiets groter is dan wat het slot per jaar kost. Zo zet een planner het weggenomen risico naast de jaarkosten van de maatregel, en kiest een goedkopere optie als het risico kleiner is.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'Waar de wet het niet toestaat',
          teach: [
            'Grenzen. Waar de Energiewet N-1 eist, op 110 kV en hoger inclusief de HS/MS-trafo’s, kan een netbeheerder het niet op eigen rekensom loslaten: daar is een ontheffing (exemption) van de ACM voor nodig. Die gaf de ACM bijvoorbeeld aan TenneT en aan Liander. Een onderbreking tot tien minuten en 100 MW mag, bij 110 tot 220 kV.\n\nOp MS en LS is meer ruimte voor eigen afwegingen. En sommige gevolgen ruil je niet tegen geld: een ziekenhuis of een veiligheidsrisico weegt mee buiten de euro’s, zoals bij ALARP.',
          ],
          why: [
            'Een wet kent geen prijs: N-1 op hoogspanning is een eis, geen rekenuitkomst. Wie ervan af wil, heeft toestemming nodig. Sommige gevolgen, zoals een ziekenhuis dat uitvalt, passen bovendien niet in euro’s en wegen extra mee.',
          ],
          simpler: [
            'Een snelheidsbord is geen uitkomst van een afweging van jou: ook als je weet dat het veilig kan, mag je niet harder zonder ontheffing. Sommige regels ruil je niet tegen geld, zoals een veiligheidsrisico. Zo is het ook met N-1 op het hoogspanningsnet.',
          ],
          ask: ['r3'],
        },
        {
          id: 'debate',
          title: 'Wie tekent voor het risico?',
          teach: [
            'Experts discussiëren of risicogestuurd ontwerpen meer klanten sneller aansluit of het net stilletjes kwetsbaarder maakt. Voorstanders: strikte N-1 houdt overal de helft stil. Tegenstanders: de staart, een zeldzame lange storing, wordt onderschat.\n\nValkuil: schijnprecisie met kansen die niemand gemeten heeft. Een scherpe vraag: “Welk risico in euro’s nemen we hiermee bewust, met welke waarde per MWh, en wie tekent ervoor?”',
          ],
          why: [
            'Risicogestuurd rekenen gebruikt een gemiddelde over jaren, maar een zeldzame lange storing is precies de staart van die verdeling. Hoe kleiner de kans, hoe slechter hij te meten is, en dus hoe makkelijker hij wordt onderschat.',
          ],
          simpler: [
            'Een brandweerkazerne staat er voor een brand die zeldzaam is: meestal gebeurt er niets. Toch rechtvaardigt die grote brand de kazerne. Zo kan een rekensom op de gemiddelde kans een lange storing onderschatten. Tegenstanders vrezen precies dat.',
          ],
          example: {
            kind: 'faded',
            text: 'Een HS/MS-station heeft twee trafo’s van 40 MVA en een piek boven de vaste capaciteit. Een derde trafo kost met velden en bouw €3 miljoen en gaat 40 jaar mee. De equivalente jaarkosten zijn bij 4% zo’n €151.500 per jaar.\n\nZonder derde trafo: de kans dat een trafo in de winter uitvalt is zo’n 1% per jaar. Herstel duurt vier weken; zelfs na omschakelen via het MS-net kan dan zo’n 250 MWh niet geleverd worden, dus verwacht je 2,5 MWh per jaar. Met de eigen waarde van de netbeheerder, €20 per kWh, is dat €50.000 risico per jaar. Met de VOLL van de ACM, €68.887 per MWh, zo’n €172.000 per jaar.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Met de VOLL ligt het risico boven de jaarkosten: bouwen loont. Met €20 per kWh ligt het eronder: dan niet. De waarde per MWh beslist dus.\n\nLeg beide uitkomsten voor, vraag wat er aan het station hangt (een ziekenhuis verandert het beeld), en kijk naar tussenwegen: een mobiele trafo op afroep of non-firm contracten voor nieuwe klanten. Toets ook of de kans van 1% gemeten is of gegokt. En de wet eist hier N-1: het tekort laten bestaan kan alleen met een ontheffing van de ACM.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Met onze eigen waarde per kWh loont die derde trafo niet, met de VOLL wel. Dat is geen technische vraag meer, dat is een keuze.”',
      recall: [
        {
          q: 'Eens in de vijftig jaar valt een station misschien een paar dagen uit. Een planner wil dat risico uitdrukken in euro’s per jaar. Wat vermenigvuldigt hij met elkaar?',
          options: ['De kans per jaar, het aantal klanten en de uren zonder stroom', 'De stroom die klanten missen, wat die waard is en de herstelduur', 'De kans per jaar, de stroom die klanten missen en wat die waard is', 'De kans per jaar, de prijs van een reservestation en zijn levensduur'],
          answer: 'De kans per jaar, de stroom die klanten missen en wat die waard is',
          why: 'Eens in de vijftig jaar is een kans van 2% per jaar. Missen klanten voor €5 miljoen aan stroom, dan is het risico €100.000 per jaar. Met klanten en uren weet je hoeveel mensen er last van hebben, maar nog geen euro’s. Zonder de kans weet je hoe erg één keer is.',
        },
        {
          q: 'Een netbeheerder overweegt een tweede kabel tegen storingen. Die kost omgerekend € 100.000 per jaar. Wanneer is hij dat geld waard?',
          options: ['Als hij per jaar voor meer dan € 100.000 aan risico wegneemt', 'Als hij langer dan veertig jaar meegaat zonder onderhoud', 'Als de kans op een storing nu kleiner is dan 1% per jaar', 'Als de toezichthouder de tweede kabel heeft goedgekeurd'],
          answer: 'Als hij per jaar voor meer dan € 100.000 aan risico wegneemt',
          why: 'Zou je zonder kabel gemiddeld € 150.000 per jaar aan storingen verliezen en met kabel bijna niets, dan verdien je hem terug. Bespaart hij maar € 40.000, zoek dan iets goedkopers, zoals klanten die bij een storing even stoppen.',
        },
        {
          q: 'Valt de stroom uit, dan staat een fabriek stil en bederft eten in winkels. De toezichthouder liet uitrekenen wat dat gemiddeld kost voor elke megawattuur (1.000 kWh) die klanten missen. Waar kwam men op uit?',
          hint: 'Het is veel meer dan de prijs van de stroom zelf: denk aan wat een fabriek in een uur zonder stroom misloopt.',
          options: ['Zo’n € 69', 'Zo’n € 690', 'Zo’n € 69.000', 'Zo’n € 6,9 miljoen'],
          answer: 'Zo’n € 69.000',
          why: 'Een megawattuur stroom kopen kost maar een fractie daarvan. Hem missen kost veel meer: machines staan stil en mensen kunnen niet werken. Het precieze getal uit 2022 is € 68.887. Het heet de VOLL (value of lost load), en netbeheerders bepalen ermee of extra reserve zijn geld waard is.',
        },
        {
          q: 'Een netbeheerder wil een groot station op het net van 110 kilovolt bouwen zonder reservetransformator. Volgens zijn eigen berekening is het risico klein, en het scheelt miljoenen. Waarom mag dat niet zomaar?',
          options: ['De wet schrijft voor met welk bedrag hij het risico berekent', 'De wet laat dit besluit over aan de landelijke netbeheerder', 'De wet vraagt eerst een tweede berekening door een ander', 'De wet eist hier reserve, tenzij hij een ontheffing krijgt'],
          answer: 'De wet eist hier reserve, tenzij hij een ontheffing krijgt',
          why: 'Van zo’n station hangt soms een hele stad af. Daarom eist de wet hier N-1: valt er één onderdeel uit, dan mag de stroom hooguit even wegblijven. Een betere berekening verandert dat niet. Heeft hij een goede reden, dan kan hij de toezichthouder om een ontheffing vragen. Op lagere spanningen mag hij meer zelf afwegen.',
        },
        {
          q: 'Een netbeheerder wil weten of een reservekabel zijn geld waard is. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Schatten hoe vaak het misgaat, en hoeveel stroom klanten dan missen',
            'Uitrekenen hoeveel euro dat risico per jaar waard is',
            'Dat bedrag naast de kosten van de kabel per jaar leggen',
          ],
          why: 'Euro’s per jaar kun je alleen vergelijken met euro’s per jaar. Daarom moet eerst het risico worden omgerekend. Zonder de eerste schatting heb je niets om om te rekenen, en wie met de kosten begint, zoekt vaak een risico dat erbij past.',
        },
        {
          q: 'Een tweede kabel naar een ziekenhuis en een woonwijk kost € 300.000 per jaar. Een planner schat de schade door uitval op € 200.000 per jaar: kans maal gevolg. “Dus niet doen”, zegt hij. Wat klopt daar niet aan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij kijkt te veel naar de wet en te weinig naar geld', 'Schat je de schade per uitval hoger, dan kan de uitkomst omslaan', 'De kans op uitval is geschat, dus het bedrag is niet zeker', 'Een storing die zelden voorkomt, had hij niet mogen meetellen', 'Wat uitval voor het ziekenhuis betekent, past niet in een bedrag'],
          answers: ['Schat je de schade per uitval hoger, dan kan de uitkomst omslaan', 'De kans op uitval is geschat, dus het bedrag is niet zeker', 'Wat uitval voor het ziekenhuis betekent, past niet in een bedrag'],
          why: 'De € 200.000 rust op twee schattingen: hoe vaak het misgaat en wat dat kost. Kies je die anders, dan kan de kabel wel lonen. In het ziekenhuis gaat het om patiënten, en die weeg je apart, naast het geld. Een zeldzame storing telt gewoon mee, want de schade kan groot zijn.',
        },
      ],
      practice: [
        {
          q: 'Een reservekabel loont als je rekent met het bedrag dat de toezichthouder noemt voor stroom die klanten missen. Met het lagere bedrag dat jullie zelf gebruiken, loont hij net niet. Wat zet je in het voorstel aan de directie?',
          options: ['De uitkomst met het officiële bedrag van de toezichthouder', 'Beide uitkomsten, met het bedrag dat bij elke uitkomst hoort', 'De uitkomst met het bedrag dat jullie bij andere kabels gebruiken', 'De uitkomst met het gemiddelde van deze twee bedragen'],
          answer: 'Beide uitkomsten, met het bedrag dat bij elke uitkomst hoort',
          why: 'Voor elk van de twee bedragen valt iets te zeggen, en juist daarom hangt het besluit aan die keuze. Laat je één uitkomst zien, dan heb jij die keuze al voor de directie gemaakt. Een gemiddelde lijkt eerlijk, maar verbergt dat het antwoord omslaat. Gaven beide bedragen hetzelfde antwoord, dan was één genoeg.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over een station met een N-1-tekort. Assetmanagement wil een derde trafo; netplanning wil non-firm contracten en geld sparen. Ze rekenen met verschillende waarden voor een niet-geleverde kWh en komen er niet uit.',
        ask: 'Hoe help je het overleg verder?',
        model: 'Ik zou voorstellen eerst één afgesproken waarderingskader te kiezen, of beide uitkomsten naast elkaar te zetten zodat zichtbaar is dat de waarde beslist. Dan zou ik vragen wat er aan het station hangt dat niet in euro’s past, zoals een ziekenhuis. En ik zou het besluit expliciet bij iemand neerleggen die het risico mag accepteren, met de tussenoptie van een mobiele trafo erbij.',
        rubric: [
          'Maakt de waarde per kWh zichtbaar als de beslissende aanname',
          'Vraagt naar gevolgen die buiten de euro’s vallen',
          'Legt het besluit bij iemand die het risico mag accepteren',
        ],
      },
      sayIt: 'Leg een directielid in 60 seconden uit waarom een derde trafo met de ene waarde loont en met de andere niet.',
      terms: [
        { term: 'Risico in euro’s', def: 'Kans op falen per jaar maal het gevolg in euro’s: risico in euro’s per jaar.' },
        { term: 'Niet-geleverde energie', def: 'De energie die klanten door een onderbreking niet krijgen, in MWh.' },
        { term: 'VOLL', def: 'Value of lost load: de waarde van niet-geleverde stroom; de ACM stelde die in 2022 op €68.887 per MWh.' },
        { term: 'Equivalente jaarkosten', def: 'De levensduurkosten van een optie omgerekend naar één jaarbedrag, zodat opties met een andere levensduur vergelijkbaar zijn.' },
        { term: 'Ontheffing', def: 'Toestemming van de ACM om van een wettelijke regel, zoals N-1, af te wijken.' },
        { term: 'ALARP', def: 'As low as reasonably practicable: een risico verlagen tot de kosten grof onevenredig zijn aan de winst.' },
      ],
    },
    {
      id: 'eng.gridplanning.plan',
      gist: 'Netbeheerders maken elke twee jaar een plan voor minstens tien jaar vooruit; de ACM toetst het en meldt onderinvestering aan de minister.',
      title: 'Het investeringsplan',
      pre: [
        {
          lintOk: 'De branchevereniging bundelt de cijfers van netbeheerders, dus toetsen lijkt haar werk; dat doet de toezichthouder.',
          q: 'Een netbeheerder schrijft op welke kabels en stations hij gaat bouwen. Hij is de enige in zijn gebied, dus klanten kunnen niet naar een ander. Wie controleert of dat plan redelijk is?',
          options: ['De vereniging van netbeheerders', 'Het ministerie van Klimaat', 'De toezichthouder, de ACM', 'De provincies, voor hun eigen deel'],
          answer: 'De toezichthouder, de ACM',
          why: 'De ACM let op bedrijven zonder concurrentie en is onafhankelijk van de politiek en van de netbeheerders. Zij kijkt elke twee jaar naar een nieuw plan. Kan een netbeheerder niet genoeg bouwen, dan meldt de ACM dat bij de minister.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Wat er in het plan staat',
          teach: [
            'Elke netbeheerder, regionaal en TenneT, maakt elke twee jaar een investeringsplan. Het kijkt minstens tien jaar vooruit, de zichttermijn (planning horizon), en beschrijft de scenario’s, de knelpunten, de maatregelen, wat dat kost en wat niet op tijd lukt.\n\nDe recente rondes heten IP2024 en IP2026; de ACM toetste de plannen voor 2026 in april 2026. Gemeenten en provincies lezen het plan voor hun eigen ruimtelijke plannen.',
          ],
          why: [
            'Een net bouw je jaren van tevoren, dus de beheerder moet nu opschrijven wat hij verwacht, gaat doen en niet haalt. Doordat het openbaar is, kunnen gemeenten en toezichthouder het toetsen en er hun eigen plannen op afstemmen.',
          ],
          simpler: [
            'Een woningcorporatie publiceert een onderhoudsplan: welke complexen aan de beurt komen, waarom en wat het kost. Huurders en gemeente kunnen er hun eigen werk op afstemmen. Zo is het investeringsplan van een netbeheerder: een openbaar plan met knelpunten, maatregelen en wat niet op tijd lukt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'review',
          title: 'De toets door de ACM',
          teach: [
            'Onder de Energiewet, sinds 1 januari 2026, toetst de ACM de plannen elke twee jaar: zijn ze redelijk, transparant en navolgbaar? Is een plan onvoldoende, dan kan de ACM een bindende gedragslijn (binding course of conduct) opleggen: verplichte verbeteringen voor het volgende plan.\n\nBlijkt uit een plan dat een netbeheerder niet alle noodzakelijke investeringen op tijd kan doen, dan meldt de ACM die onderinvestering (under-investment) aan de minister (artikel 5.8 Energiewet).',
          ],
          why: [
            'Een toezichthouder kan een plan alleen toetsen aan redelijkheid en navolgbaarheid, dus moet de beheerder aannames en keuzes open op papier zetten. Blijkt dat investeringen niet op tijd passen, dan volgt een melding aan de minister.',
          ],
          simpler: [
            'Een leerling levert een werkstuk in. De docent kijkt niet of het idee leuk is, maar of de redenering klopt en te volgen is. Is dat niet zo, dan moet het opnieuw. Zo toetst de toezichthouder een investeringsplan: is het redelijk en navolgbaar, en lukt het ook echt?',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'april',
          title: 'De ronde van april 2026',
          teach: [
            'In april 2026 gaf de ACM alle netbeheerders groen licht om hun IP2026 vast te stellen. Tegelijk meldde ze onderinvestering voor Coteq, Enexis, Liander, Stedin, TenneT en Westland Infra, en vond ze de plannen van Coteq, RENDO en Westland Infra onvoldoende navolgbaar: zij krijgen een bindende gedragslijn voor 2028.\n\nDe ACM zag ook dat netbeheerders slimmer gebruik van het bestaande net nog te weinig meenemen.',
          ],
          why: [
            'De toezichthouder weegt elk plan apart tegen dezelfde vragen: zijn de aannames helder, past het werk bij de verwachte vraag, is slimmer gebruik meegenomen? Waar dat niet blijkt, volgt een verplichte verbetering voor het volgende plan.',
          ],
          simpler: [
            'Een keurmeester loopt langs alle voertuigen op het terrein: bijna allemaal mogen ze door, sommige krijgen een herkeuring, en de keurmeester merkt op dat te weinig bestuurders de goedkope bandencontrole doen. Zo keurt de toezichthouder de plannen: de meeste goed, sommige terug, plus een opmerking over slimmer benutten.',
          ],
          ask: ['r3'],
        },
        {
          id: 'money',
          title: 'Geld en de planningscyclus',
          teach: [
            'Het geld: netbeheerders verwachten samen meer dan €200 miljard te moeten investeren in de komende jaren. Onder de kostengebaseerde regulering van 2027–2031 krijgen ze efficiënte kosten terug, en toetst de ACM de plannen inhoudelijker.\n\nHet plan is de openbare kant van een interne cyclus: prognose, knelpunten, oplossingen, prioriteren, werkpakket. De volgende lessen lopen die stappen door.',
          ],
          why: [
            'Een net bouwen kost geld dat de beheerder voorschiet; hij verdient het terug via tarieven die klanten betalen. Daarom bepaalt de regulering welke kosten hij mag terugvragen, en daarom kijkt de toezichthouder naar de inhoud van de plannen.',
          ],
          simpler: [
            'Een buurtwinkel koopt een nieuwe koelkast, betaalt de koelkast uit de kas en rekent een deel door in de prijzen. De eigenaar mag niet zomaar elke prijs vragen. Zo schiet een netbeheerder geld voor en krijgt het terug via tarieven, binnen de regels van de toezichthouder.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfall',
          title: 'Een plan dat te veel belooft',
          teach: [
            'Valkuil: een plan dat meer belooft dan de organisatie kan bouwen. Experts discussiëren of netbeheerders op het zwaarste scenario moeten plannen; de ACM vroeg de minister in april 2026 om scherpere politieke keuzes, zodat niet tegelijk voor alle toekomsten gebouwd hoeft te worden.\n\nEen scherpe vraag: “Welke investeringen uit het vorige plan zijn niet op tijd gelukt, en waarom?”',
          ],
          why: [
            'Een plan dat meer belooft dan mensen en materialen kunnen bouwen, wordt niet gebouwd: de uitvoeringscapaciteit is de grens, niet het geld in het plan. Daarom hoort er een eerlijk antwoord bij op wat in het vorige plan niet lukte.',
          ],
          simpler: [
            'Een kok zet het hele menu op de kaart, terwijl zijn keuken klein is. Dan komen de gerechten te laat of helemaal niet. Wat je belooft, moet in de keuken passen. Zo is een plan dat meer belooft dan de organisatie kan bouwen, een belofte op papier.',
          ],
          example: {
            kind: 'worked',
            text: 'De afdeling investeringsplanning van een regio telt 120 knelpunten in de komende tien jaar. De teams lossen er gemiddeld 9 per jaar op, dus 90 in tien jaar: 30 knelpunten, een kwart, komen niet op tijd. Het investeringsplan moet dat eerlijk laten zien, want dan volgt een melding van onderinvestering. Een maatregel kost gemiddeld zo’n €4 miljoen, dus het programma zo’n €480 miljoen.\n\nDe discussie gaat dan over drie routes: meer per jaar oplossen (standaardiseren, meer werkvoorbereiders), minder knelpunten (flexibiliteit, slimmer benutten) of een eerlijke volgorde (prioriteren).',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “In het IP staan 120 knelpunten, maar we halen er negen per jaar. Dat staat er nu ook eerlijk in.”',
      recall: [
        {
          q: 'Een haven wil over acht jaar twee keer zoveel stroom gebruiken. Ze leest het investeringsplan van de netbeheerder om te zien of het net dat dan aankan. Wat vindt ze daarin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wat de haven straks per maand voor stroom betaalt', 'Hoe de vraag naar stroom volgens de netbeheerder kan groeien', 'Waar het net de komende jaren te vol wordt', 'In welke volgorde de netbeheerder bedrijven op de wachtlijst aansluit', 'Wat hij gaat bouwen en wat dat kost', 'Wat hij niet op tijd klaar krijgt'],
          answers: ['Hoe de vraag naar stroom volgens de netbeheerder kan groeien', 'Waar het net de komende jaren te vol wordt', 'Wat hij gaat bouwen en wat dat kost', 'Wat hij niet op tijd klaar krijgt'],
          why: 'Het plan kijkt minstens tien jaar vooruit: scenario’s, knelpunten, maatregelen, kosten en wat niet op tijd lukt. Zo ziet de haven of er op haar plek gebouwd wordt. Het gaat over het net zelf. Wat een klant betaalt en wie op de wachtlijst voorgaat, staat er niet in.',
        },
        {
          q: 'Een netbeheerder maakt een plan met alle kabels en stations die hij gaat bouwen. De toezichthouder, de ACM, keurt dat. Hoe vaak komt er zo’n nieuw plan om te keuren?',
          hint: 'Het verbruik verandert snel, maar bouwen duurt jaren. Welk ritme past daarbij?',
          options: ['Ieder jaar, samen met de tarieven', 'Om de twee jaar', 'Om de vijf jaar', 'Als een klant of gemeente klaagt'],
          answer: 'Om de twee jaar',
          why: 'Vijf jaar is te lang: in die tijd komen er zoveel warmtepompen en laadpalen bij dat het plan niet meer klopt. Elk jaar een nieuw plan zou weer te veel werk zijn, want bouwen duurt jaren. Een klacht is dus niet nodig om de ACM te laten kijken.',
        },
        {
          q: 'Een netbeheerder schrijft in zijn plan dat hij niet alle nodige kabels op tijd kan aanleggen. De toezichthouder, de ACM, leest dat. Wat doet die?',
          options: ['De ACM meldt het bij de minister', 'De ACM verhoogt de tarieven van de netbeheerder', 'De netbeheerder raakt zijn net tijdelijk kwijt', 'De ACM schrapt de kabels die te laat komen'],
          answer: 'De ACM meldt het bij de minister',
          why: 'De toezichthouder controleert, maar heeft zelf geen monteurs en bouwt niets. Kan het echt niet op tijd, dan is het een zaak voor de politiek. In april 2026 deed de ACM zo’n melding voor zes netbeheerders tegelijk.',
        },
        {
          lintOk: 'Vervanging van oude kabels is een bekend zorgpunt bij netten; de ACM wees op iets anders.',
          q: 'In april 2026 beoordeelde de toezichthouder de bouwplannen van de netbeheerders. Ze stonden vol nieuwe kabels en stations. Wat miste de toezichthouder nog vooral?',
          options: ['Het vervangen van oude kabels en transformatoren', 'Slimmer gebruik van de kabels die er al liggen', 'De groei van het aantal zonnepanelen op daken', 'De kosten van grond en vergunningen'],
          answer: 'Slimmer gebruik van de kabels die er al liggen',
          why: 'Bouwen duurt jaren en er zijn te weinig monteurs. Intussen zijn veel kabels maar een paar uur per dag vol. Met batterijen, of klanten die hun verbruik verschuiven, past er nu al meer bij. Dat hoort dus ook in zo’n plan.',
        },
        {
          q: 'Achter het investeringsplan van een netbeheerder zit een ronde die steeds terugkomt. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De prognose maken: hoeveel vraag komt er',
            'De knelpunten vinden: waar wordt het te vol',
            'Per knelpunt oplossingen bedenken',
            'Prioriteren: kiezen welke oplossing eerst gaat',
            'Van de gekozen oplossingen het werkpakket samenstellen',
          ],
          why: 'Elke stap gebruikt de vorige: zonder prognose weet je niet waar het vol raakt, en zonder oplossingen valt er niets te kiezen. Er is te weinig menskracht voor alles, dus pas na het kiezen maak je het werkpakket.',
        },
        {
          q: 'Een investeringsplan belooft meer dan de organisatie kan bouwen. Welke vraag helpt dat te voorkomen?',
          options: ['Hoeveel investeringen het plan in totaal bevat, en wat ze kosten', 'Of het plan ook openbaar staat voor gemeenten en bewoners', 'Hoeveel gemeenten het plan hebben gelezen en beoordeeld', 'Welke investeringen uit het vorige plan niet lukten, en waarom'],
          answer: 'Welke investeringen uit het vorige plan niet lukten, en waarom',
          why: 'Lukte vorig jaar maar de helft, en is het nieuwe plan net zo vol, dan gebeurt het weer. Door na te gaan waarom projecten bleven liggen, zie je hoeveel je mensen echt aankunnen. Een lijst met bedragen laat dat niet zien.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder laat zijn bouwplan controleren door de toezichthouder, de ACM. In het antwoord staan drie moeilijke woorden. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Zichttermijn', 'Hoe ver het plan vooruitkijkt: minstens tien jaar'],
            ['Bindende gedragslijn', 'Een opdracht: dit moet in het volgende plan beter'],
            ['Onderinvestering', 'De netbeheerder kan niet op tijd bouwen wat nodig is'],
          ],
          why: 'De eerste is een eis aan ieder plan. De tweede krijg je als het plan niet goed genoeg is, bijvoorbeeld omdat niemand de keuzes kan volgen. De derde is het ernstigst: die gaat door naar de minister, want klanten komen dan zonder stroom te zitten of moeten lang wachten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. De ACM heeft gevraagd om het volgende investeringsplan navolgbaarder te maken: waarom staat elk project erin, en waarom in dat jaar? Het team heeft de onderbouwing verspreid over spreadsheets van verschillende planners.',
        ask: 'Waar begin je?',
        model: 'Ik zou eerst één project kiezen en met een planner de keten terugleggen: welke prognose, welk scenario, welke loadflow, welke oplossing en waarom dit jaar. Uit dat ene voorbeeld maak ik een vast formaat, dat voor elk knelpunt dezelfde vragen beantwoordt. Daarna zou ik kijken welke stappen nu handwerk zijn, zodat het formaat niet alleen voor de ACM wordt ingevuld maar ook het werk zelf helpt.',
        rubric: [
          'Legt één project van prognose tot jaartal terug',
          'Maakt daar een vast formaat van voor alle knelpunten',
          'Zorgt dat het formaat ook het eigen werk helpt, niet alleen de toetsing',
        ],
      },
      sayIt: 'Leg een raadslid in 60 seconden uit wat er in een investeringsplan staat en waarom de ACM het toetst.',
      terms: [
        { term: 'Investeringsplan', def: 'Het openbare plan waarin een netbeheerder elke twee jaar zijn knelpunten en geplande uitbreidingen beschrijft; de ACM toetst het.' },
        { term: 'Zichttermijn', def: 'Hoe ver een plan vooruitkijkt; voor een investeringsplan minstens tien jaar.' },
        { term: 'Bindende gedragslijn', def: 'Verplichte verbeteringen die de ACM een netbeheerder oplegt als zijn plan onvoldoende is.' },
        { term: 'Energiewet', def: 'De wet die sinds 1 januari 2026 het kader geeft voor netten en energiemarkten; verving de Elektriciteitswet 1998 en de Gaswet.' },
        { term: 'Onderinvestering', def: 'Een netbeheerder kan niet alle noodzakelijke investeringen op tijd doen; de ACM meldt dat aan de minister.' },
      ],
    },
    {
      id: 'eng.gridplanning.investment',
      gist: 'Netbeheerders plannen tegen scenario\'s en bouwen vóór de vraag zeker is, omdat de doorlooptijd lang is; no-regretstappen betalen zich in elk scenario terug.',
      title: 'Investeringsplanning',
      pre: [
        {
          q: 'Een stad heeft een nieuw, groot transformatorstation nodig. Hoe lang duurt dat in Nederland ongeveer, van het eerste plan tot het station stroom levert?',
          options: ['Zo’n 6 maanden tot een jaar', 'Zo’n 1 tot 2 jaar', 'Vaak 5 tot 10 jaar', 'Zo’n 2 tot 3 jaar, met vergunning'],
          answer: 'Vaak 5 tot 10 jaar',
          why: 'Het bouwen zelf is het kortste deel. Een plek vinden, bewoners meenemen en vergunningen krijgen kost de meeste jaren. Wie wacht tot het net vol is, is dus jaren te laat. Daarom begint een netbeheerder vaak al met grond zoeken voordat het nodig lijkt.',
        },
      ],
      parts: [
        {
          id: 'scenarios',
          title: 'Plannen tegen een scenario',
          teach: [
            'Netbeheerders plannen tegen een scenario, nooit tegen één prognose (forecast): een samenhangend beeld van toekomstige vraag en opwek.\n\nLandelijk zijn er gedeelde scenario’s voor 2030 tot 2050: II3050, de gezamenlijke verkenning van de netbeheerders, uitgewerkt in de scenario’s van Netbeheer Nederland. Regionaal tellen de regionale energiestrategieën (RES), de warmteplannen van gemeenten en de echte wachtrij (queue).',
          ],
          why: [
            'Een plan is alleen verdedigbaar als de toekomst waarop het steunt duidelijk is. Daarom gebruikt men gedeelde scenario’s als achtergrond en vult men ze regionaal aan met echte gegevens: plannen van gemeenten en de wachtrij.',
          ],
          simpler: [
            'Een boer kiest gewassen niet op het weer van vandaag, maar op een samenhangend beeld van het seizoen: een natte variant en een droge variant. Gekozen wordt wat in elk geval iets oplevert. Zo plant een netbeheerder tegen scenario’s, aangevuld met wat lokaal al bekend is.',
          ],
          ask: ['r4'],
        },
        {
          id: 'bottlenecks',
          title: 'De knelpuntenlijst',
          teach: [
            'De knelpuntenlijst. Draai loadflows per scenario per jaar en je ziet waar en wanneer elke asset over zijn grens gaat. Elk knelpunt krijgt een oplossing (een extra kabel, een derde trafo, een nieuw station), een prijs en een datum.\n\nZo wordt dit het investeringsplan dat de ACM toetst en dat gemeenten kunnen lezen. Vraag: “Welke knelpunten zijn verschoven sinds het vorige plan, en waarom?”',
          ],
          why: [
            'Draai je per scenario en per jaar de loadflow, dan zie je per asset het jaar waarin hij zijn grens haalt. Sorteer je dat, dan krijg je een lijst met waar en wanneer iets moet, plus oplossing, prijs en datum.',
          ],
          simpler: [
            'Een garagist die een auto doorloopt, noteert per onderdeel wanneer het aan vervanging toe is, wat het wordt en wat het kost. Zo wordt een knelpuntenlijst een plan: per asset het jaar, de oplossing en de prijs.',
          ],
          ask: ['r5'],
        },
        {
          id: 'queue',
          title: 'Voorrang in de wachtrij',
          teach: [
            'Prioriteren. Er is meer nodig dan er mensen en geld zijn, dus knelpunten worden gerangschikt op risico (overbelasting, veiligheid), wachtende klanten en hoe klaar de oplossing is.\n\nVoor de wachtrij van aansluitingen mag een netbeheerder van de ACM projecten met maatschappelijke waarde voorrang geven: eerst projecten die congestie verlichten, dan veiligheid (zoals ziekenhuizen, hulpdiensten en defensie), dan basisbehoeften (zoals wonen en onderwijs). Het herziene kader houdt die volgorde, en sinds 1 juli 2026 is er één wachtrij voor klein- en grootverbruik.',
          ],
          why: [
            'Er zijn te weinig mensen en geld voor alles tegelijk, dus de volgorde bepaalt wie het eerst geholpen wordt. Voorrang voor projecten die congestie verlichten of veiligheid dienen, houdt het net werkbaar voor een zo groot mogelijk maatschappelijk belang.',
          ],
          simpler: [
            'Op de spoedeisende hulp gaat de ernstigst zieke voor, niet wie het langst wacht. Zo krijgen projecten die congestie verlichten of veiligheid dienen voorrang in de wachtrij, en komen woningen en scholen daarna.',
          ],
          ask: ['r3'],
        },
        {
          id: 'leadtime',
          title: 'Doorlooptijden en vooruit bouwen',
          teach: [
            'Doorlooptijden (vuistregel): LS-verzwaring en nieuwe MS/LS-stations, maanden tot een jaar; MS-kabels en -stations, één tot drie jaar; een nieuw HS/MS-onderstation, 5 tot 10 jaar, vooral locatie en vergunningen.\n\nJe moet dus bouwen voordat de vraag zeker is: anticiperend investeren. De ACM accepteert dat als het volgt uit aannemelijke scenario’s. Experts discussiëren over de balans: te vroeg bouwen en assets staan stil; wachten op zekerheid en je bent altijd te laat.',
          ],
          why: [
            'Een station bouwen kost jaren omdat grond, vergunningen en ontwerp na elkaar komen. Wacht je tot de vraag zeker is, dan sta je zoveel jaren zonder capaciteit. Daarom bouw je op basis van waarschijnlijke scenario’s.',
          ],
          simpler: [
            'Een boom plant je niet pas als je schaduw nodig hebt: hij heeft tijd nodig om groot te worden. Zo moet een net vooruit gebouwd worden, op wat waarschijnlijk komt. Te vroeg bouwen kost geld voor niets, te laat bouwen laat de klant wachten.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'noregret',
          model: { id: 'eng.gridplanning.investment.noregret', after: 0 },
          title: 'No-regretstappen',
          teach: [
            'Een no-regretmaatregel is een stap die zich in elk scenario terugbetaalt. Vroeg een locatie kopen of vergunningen starten is dat vaak; het hele station bouwen vaak niet.\n\nVragen die in een planningsoverleg goed vallen: “Op welk scenario is dit gebaseerd?”, “Wat gebeurt er met de datum als de vraag sneller komt?” en “Welke stappen zijn no-regret?” Valkuil: een plan op één scenario waarvan iedereen vergeten is dat het er maar één was.',
          ],
          why: [
            'Sommige stappen zijn nodig in alle scenario’s: een plek reserveren of een vergunning regelen verandert niet als de vraag sneller of langzamer komt. Zo’n stap is dus nooit zonde, terwijl een volledig station dat wel kan zijn.',
          ],
          simpler: [
            'Een verhuizer zet eerst dozen klaar, vraagt een parkeervergunning aan voor de wagen en regelt de sleutels. Die stappen blijven nuttig, of er veel of weinig meubels mee gaan. Het uitladen van het hele huis begint pas als alles zeker is.',
          ],
          example: {
            kind: 'worked',
            text: 'Een regio heeft één team stationsengineers vrij om dit jaar één nieuw HS/MS-onderstation te starten. Station A gaat in 2029 in elk scenario over zijn grens, en er wacht 15 MW aan aanvragen achter. Station B gaat in het hoge scenario rond 2030 over zijn grens en in het lage pas rond 2045; de netbeheerder heeft daar al een locatie. Los daarvan zit streng C vandaag boven zijn grens; de oplossing is 2 km kabel, 18 maanden, door het kabelteam.\n\nStreng C gebruikt het kabelteam en niet de stationsengineers, dus nu starten. Station A: de vraag is zeker, en met 5 tot 10 jaar doorlooptijd is hij al te laat, dus het stationsteam start A, met non-firm contracten voor de 15 MW in de tussentijd. Station B krijgt een no-regretstap: vergunningen starten op de eigen locatie, en besluiten over bouwen als de scenario’s duidelijker zijn.',
            split: 'Streng C gebruikt het kabelteam en niet de stationsengineers, dus nu starten. Station A:',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “In het hoge scenario zit dat station in 2030 vol. Als we wachten tot het zeker is, staat het er pas in 2036.”',
      recall: [
        {
          q: 'Een nieuw onderstation moet in 2033 klaar zijn. Hoe bepaal je het jaar waarin het werk uiterlijk moet starten?',
          options: ['Je wacht tot de vraag zeker is en start dan', 'Je telt vanaf het huidige jaar vooruit met de gemiddelde groei', 'Je start in het jaar waarin de ACM het plan toetst', 'Je telt vanaf 2033 terug met de doorlooptijd van het project'],
          answer: 'Je telt vanaf 2033 terug met de doorlooptijd van het project',
          why: 'Een startdatum volgt uit de datum waarop iets klaar moet zijn, min de doorlooptijd. Bij 5 tot 10 jaar voor een onderstation ligt de start ruim voor de datum waarop de vraag zeker is.',
        },
        {
          q: 'Een netplanner verwacht dat een dorp over vijf jaar veel meer stroom gebruikt, maar zeker is dat niet. Hij kan nu al een extra station bouwen. Wat is daarvan het grootste risico?',
          options: ['Het geld is uitgegeven en het station wordt bijna niet gebruikt', 'De toezichthouder keurt de volgende plannen niet meer goed', 'De stroom in het dorp valt vaker uit door het extra station', 'Het bouwen duurt langer dan wanneer hij nog even wacht'],
          answer: 'Het geld is uitgegeven en het station wordt bijna niet gebruikt',
          why: 'Blijft de groei uit, dan zijn geld en ploegen besteed aan een leeg station, terwijl ergens anders klanten wachten. Wachten tot het zeker is kan ook niet, want bouwen duurt jaren. Daarom begint een planner vaak met de grond en de vergunning: die komen bijna altijd van pas.',
        },
        {
          lintOk: 'Geen spijt wordt vaak gelezen als weinig geld kwijt; de les bedoelt nuttig in elk scenario.',
          q: 'Een netbeheerder weet zeker dat er ooit een station bij moet, maar niet of dat over vijf of vijftien jaar is. Hij zoekt een stap waar hij nu geen spijt van krijgt. Welke past?',
          hint: 'Hij kent de toekomst niet. Bij welke uitgave maakt dat niet uit?',
          options: ['Het station nu bouwen, want bouwen duurt toch al jaren', 'Wachten tot de groei duidelijk is, want dat kost niets', 'De grond nu kopen, want geschikte grond is lastig te vinden', 'Plannen op de snelste groei, want dan zit je altijd goed'],
          answer: 'De grond nu kopen, want geschikte grond is lastig te vinden',
          why: 'De grond is hoe dan ook nodig. Komt de groei langzaam, dan ligt hij wat langer klaar. Een station dat tien jaar leeg staat, is wél spijt. Wachten lijkt gratis, maar grond en vergunningen kosten jaren, en die heb je bij snelle groei niet. Zo’n stap heet no-regret.',
        },
        {
          q: 'Het net in een gebied is vol en er staan vier projecten op de wachtlijst. Volgens de regels mag één soort project als allereerste. Welk?',
          options: ['Het project dat het langst op de lijst staat', 'Het project dat de meeste stroom vraagt', 'Het project dat er het meeste geld voor biedt', 'Het project dat ruimte maakt voor de anderen'],
          answer: 'Het project dat ruimte maakt voor de anderen',
          why: 'Een batterij die op drukke uren stroom teruggeeft, maakt de hele rij korter. Zo’n klant heet een congestieverzachter en gaat zelfs vóór politie en ziekenhuizen. Daarna komen veiligheid en basisbehoeften, en wie geen voorrang heeft, wacht op volgorde van aanvraag.',
        },
        {
          q: 'Een planner wil weten hoeveel stroom een regio over tien jaar nodig heeft. Welke gegevens helpen hem daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoeveel stations een aannemer per jaar kan bouwen', 'Waar de regio windmolens en zonneparken wil', 'Welke wijken de gemeente van het gas af haalt', 'Hoeveel nieuwe monteurs er per jaar bij komen', 'Welke bedrijven nu al op de wachtlijst staan'],
          answers: ['Waar de regio windmolens en zonneparken wil', 'Welke wijken de gemeente van het gas af haalt', 'Welke bedrijven nu al op de wachtlijst staan'],
          why: 'Wijken zonder gas krijgen warmtepompen, en bedrijven op de wachtlijst willen straks echt stroom. Dat bepaalt de vraag. Aannemers en monteurs bepalen iets anders: hoeveel je daarvan op tijd kunt bouwen. Houd die twee vragen uit elkaar.',
        },
        {
          q: 'Een netbeheerder heeft scenario’s voor hoeveel stroom er later nodig is. Hoe wordt dat een investeringsplan? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Per scenario en per jaar doorrekenen hoe vol het net wordt',
            'Zien waar en wanneer een kabel of trafo over zijn grens gaat',
            'Elk knelpunt een oplossing, een prijs en een datum geven',
            'Alles samenbrengen in het investeringsplan dat de ACM toetst',
          ],
          why: 'Een scenario is nog maar een verwachte vraag. Pas als je die op het net doorrekent, zie je waar het knelt en wanneer. Dan weet je wat je moet oplossen, en dat samen is het plan dat de ACM toetst.',
        },
      ],
      practice: [
        {
          q: 'Als het stroomverbruik snel groeit, is een station rond 2030 vol. Groeit het langzaam, dan duurt dat tot rond 2045. De netbeheerder heeft al grond voor een nieuw station. Vergunningen duren jaren. Wat kan de netbeheerder het beste doen?',
          kind: 'best',
          options: ['Het nieuwe station nu bouwen, want het kan snel gaan', 'De vergunning nu aanvragen, en later beslissen over bouwen', 'Het nieuwe station uit het plan halen, want het kan ook langzaam gaan', 'Wachten tot het zeker is, en dan de vergunning aanvragen'],
          answer: 'De vergunning nu aanvragen, en later beslissen over bouwen',
          close: 'Het nieuwe station nu bouwen, want het kan snel gaan',
          why: 'Een vergunning kost weinig en duurt lang, bouwen kost veel en kan later. Zo ben je op tijd als het snel gaat, en komt hij ook bij langzame groei van pas. Nu bouwen is goed als het station ook dan al rond 2030 vol is.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder en helpt het team investeringsplanning. Het team is elk kwartaal weken bezig om alle scenario’s voor alle stations opnieuw door te rekenen, en de uiteindelijke rangorde verandert nauwelijks.',
        ask: 'Wat vraag je voordat je een lichter proces voorstelt?',
        model: 'Ik zou vragen welke stations de afgelopen vier kwartalen echt verschoven in de rangorde, en waarom. Zijn het steeds dezelfde tien rond de grens, dan zou ik voorstellen om één keer per jaar alles door te rekenen en per kwartaal alleen de stations bij te werken die tegen hun grens zitten of grote nieuwe aanvragen hebben. En ik zou bij de gebruikers van de rangorde checken of een lichtere cyclus ze nog geeft wat ze nodig hebben.',
        rubric: [
          'Vraagt om bewijs hoe vaak de rangorde echt verandert',
          'Stelt voor de moeite te richten op stations die tegen hun grens zitten',
          'Checkt wat de gebruikers van de rangorde nodig hebben',
        ],
      },
      sayIt: 'Leg een ambtenaar van de gemeente in 60 seconden uit waarom de netbeheerder bouwt voordat de vraag zeker is.',
      terms: [
        { term: 'Scenario', def: 'Een samenhangend beeld van toekomstige vraag en opwek waartegen planners rekenen.' },
        { term: 'II3050', def: 'De Integrale Infrastructuurverkenning 2030–2050: scenario’s van de netbeheerders voor het energiesysteem.' },
        { term: 'Knelpunt', def: 'Een plek en een jaar waarin een asset in een scenario over zijn grens gaat.' },
        { term: 'Anticiperend investeren', def: 'Netcapaciteit bouwen voordat de vraag zeker is, omdat de doorlooptijden lang zijn.' },
        { term: 'No-regretmaatregel', def: 'Een stap die zich in elk scenario terugbetaalt.' },
      ],
    },
    {
      id: 'eng.gridplanning.prioritise',
      gist: 'Rangschik knelpunten op een handvol criteria en reken per maatregel met NCW; kijk ook wat een project oplevert per eenheid schaarste, zoals MW per teamjaar.',
      title: 'Prioriteren: risico, NCW en schaarse mensen',
      pre: [
        {
          q: 'Op tien plekken is het stroomnet te vol. Er zijn dit jaar genoeg monteurs voor drie. Hoe kies je welke drie?',
          options: ['De plekken met de oudste kabels en stations', 'De plekken waarover het eerst is geklaagd', 'De plekken die per monteur het meeste oplossen', 'De plekken met het grootste oppervlak'],
          answer: 'De plekken die per monteur het meeste oplossen',
          why: 'Monteurs zijn hier het schaarst. Helpt het ene project met tien monteurs honderd klanten, en het andere met dezelfde tien monteurs maar twintig, dan is de keuze snel gemaakt. Oud of vroeg gemeld zegt niets over hoeveel je ermee oplost.',
        },
      ],
      parts: [
        {
          id: 'criteria',
          title: 'Een handvol criteria',
          teach: [
            'Netbeheerders rangschikken knelpunten op een handvol criteria (per netbeheerder anders gewogen): wettelijke plicht en veiligheid, het risico in euro’s van het bestaande net, wachtende klanten in MW, en hoe klaar de oplossing is: grond, vergunning, ontwerp.\n\nLet op: het prioriteringskader van de ACM bepaalt de volgorde van klanten in de wachtrij, niet welk project eerst gebouwd wordt. In de praktijk kijken planners wel naar welke projecten maatschappelijke aanvragen ontsluiten.',
          ],
          why: [
            'Als er meer knelpunten zijn dan capaciteit, moet elk project op dezelfde manier gemeten worden. Door criteria als veiligheid, risico, wachtende klanten en gereedheid naast elkaar te zetten, komt het project dat het meeste oplost en het snelst kan, bovenaan.',
          ],
          simpler: [
            'Een eindredacteur kiest welk nieuws op de voorpagina komt: wat het belangrijkst is, wat de meeste lezers raakt en wat al klaar is om te drukken. Zo rangschikt een netbeheerder knelpunten op wettelijke plicht, risico, wachtende klanten en gereedheid.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'npv',
          title: 'De businesscase en de NCW',
          teach: [
            'Per maatregel hoort een businesscase. De NCW (netto contante waarde) telt alle toekomstige kasstromen, teruggerekend naar vandaag, min de investering; terugrekenen gaat met de discontovoet (discount rate). Netbeheerders nemen vaak het rendement dat de ACM ze op hun vermogen toestaat.\n\nBaten zijn weggenomen risico, vermeden verliezen en aangesloten klanten. Voor grote projecten maakt men soms een MKBA, een maatschappelijke kosten-batenanalyse (social cost-benefit analysis), die ook baten voor de samenleving telt.',
          ],
          why: [
            'Een euro later is minder waard dan een euro nu, want je kunt hem nu al ergens voor inzetten. De discontovoet rekent toekomstige baten terug naar vandaag, zodat je ze eerlijk naast de investering legt.',
          ],
          simpler: [
            'Een vriend belooft je een bedrag over een tijd. Liever heb je het nu, want dan kun je er direct iets mee doen. De belofte is dus minder waard dan hetzelfde bedrag nu. Zo rekent de netto contante waarde alle toekomstige baten terug naar vandaag.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundelen',
          teach: [
            'Bundelen (bundling) bespaart vaak meer dan slim rangschikken: verzwaring combineren met vervanging van oude kabels die toch aan de beurt zijn, en met straatwerk van de gemeente. Eén keer graven, één keer schakelen.\n\nDat kan betekenen dat een project iets eerder of later gaat dan de ranglijst zegt, omdat het bundelen de doorslag geeft.',
          ],
          why: [
            'Elke keer graven en elke keer schakelen kost vaste tijd en overlast, ongeacht hoeveel je in dat gat legt. Doe je verzwaring, vervanging en straatwerk in een klus, dan deel je die vaste kosten.',
          ],
          simpler: [
            'Een badkamer verbouwen terwijl de vloer toch open ligt, is slimmer dan later de leidingen vervangen en weer breken. De overlast en het opruimen komen dan maar bij dezelfde klus. Zo bundelt een netbeheerder verzwaring, vervanging en straatwerk.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scarcity',
          title: 'Schaarste als noemer',
          teach: [
            'Veel netbeheerders gebruiken een multicriteria-analyse (multi-criteria analysis): elk project krijgt scores op de criteria, met gewichten, en de som geeft de rang. Handig om te bespreken, maar de gewichten zijn keuzes.\n\nOmdat mensen schaarser zijn dan geld, helpt een tweede getal: wat levert een project op per eenheid schaarste, bijvoorbeeld MW ontsloten per teamjaar van de stationsengineers? Dat haalt projecten naar voren die weinig schaars werk vragen.',
          ],
          why: [
            'Een project dat veel MW ontsluit maar alle schaarse ingenieurs opeist, houdt andere projecten tegen. Deel je het resultaat door wat schaars is, dan zie je welk project per schaarse eenheid het meeste oplevert.',
          ],
          simpler: [
            'Een marktkoopman met een kleine kraam kijkt niet alleen naar wat een product oplevert, maar naar hoeveel plankruimte het inneemt. Producten die weinig plank vragen, gaan naar voren. Zo kijkt een planner naar wat een project oplevert per eenheid schaars werk.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen bij prioriteren',
          teach: [
            'Valkuilen: alles is “urgent”; gewichten die niemand kan uitleggen; een ranglijst die elk kwartaal omgegooid wordt. Experts discussiëren of maatschappelijke waarde in euro’s past, en hoe open je moet zijn tegen klanten die moeten wachten.\n\nEen scherpe vraag: “Op welke schaarste rangschikken we: geld, mensen of materiaal? En wat zegt de ranglijst als we die schaarste als noemer nemen?”',
          ],
          why: [
            'Als alles urgent heet, zegt het woord niets meer; als niemand de gewichten kan uitleggen, kan niemand de ranglijst verdedigen; en een lijst die steeds verandert, laat teams steeds opnieuw beginnen.',
          ],
          simpler: [
            'Een to-dolijst waar alles bovenaan staat, helpt niet bij kiezen. Een ranglijst die niemand kan uitleggen, gelooft niemand. En wie de volgorde steeds omgooit, begint aan van alles en maakt niets af. Zo gaat het ook met knelpunten: urgent betekent iets, of anders niets.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio heeft dit jaar 3 teamjaren stationsengineering. Drie kandidaten:\nP: €6 miljoen, ontsluit 20 MW uit de wachtrij, vraagt 3 teamjaren (zo’n 6,7 MW per teamjaar).\nQ: €2 miljoen, ontsluit 6 MW, vraagt 1 teamjaar (6 MW per teamjaar).\nR: €4 miljoen, verlaagt het risico van een oud station met €250.000 per jaar, 40 jaar lang; vraagt 1,5 teamjaar. Bij een discontovoet van 4% is de NCW van R zo’n €0,95 miljoen positief: R loont op zichzelf.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Met 3 teamjaren kun je P alleen doen (20 MW), of Q plus R (6 MW plus het risico). Op wachtende klanten wint P. Maar vraag eerst of het risico van R een veiligheidsrisico is: dan gaat R voor. Anders P nu, R volgend jaar, en kijk of een aannemer of standaardontwerp Q kan dragen zonder stationsengineers.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Geld hebben we wel. Het gaat om wat we met drie teamjaren stationsengineering het meest opleveren.”',
      recall: [
        {
          q: 'Kabel A levert volgend jaar € 1 miljoen op, kabel B pas over twintig jaar. Een planner telt dat miljoen bij B voor veel minder mee. Waarom?',
          options: ['Geld dat je later krijgt, is nu minder waard', 'De toezichthouder telt latere opbrengsten niet mee', 'Latere opbrengsten vallen in het echt vaak lager uit', 'Kosten en opbrengsten moeten in hetzelfde jaar vallen'],
          answer: 'Geld dat je later krijgt, is nu minder waard',
          why: 'Met een miljoen van volgend jaar kun je twintig jaar lang iets anders doen, of je hoeft minder te lenen. Daarom rekent een planner alles terug naar vandaag. Zo kun je een snelle en een trage oplossing eerlijk naast elkaar zetten.',
        },
        {
          q: 'Twee projecten geven evenveel klanten op de wachtlijst stroom. Het ene kost drie jaar werk van een gespecialiseerde ingenieur, het andere één jaar. Geld is er genoeg, zulke ingenieurs niet. Waarop vergelijk je de projecten het beste?',
          kind: 'best',
          options: ['Op wat ze in totaal kosten in euro’s', 'Op hoeveel ruimte ze geven per jaar ingenieurswerk', 'Op hoe oud het station is waar ze bij horen', 'Op hoeveel klanten er op de wachtlijst staan'],
          answer: 'Op hoeveel ruimte ze geven per jaar ingenieurswerk',
          close: 'Op wat ze in totaal kosten in euro’s',
          why: 'Deel het resultaat door wat het schaarst is. Dat zijn hier de ingenieurs: met drie jaar werk kun je ook drie van de andere projecten doen. De totale kosten zijn de beste maat als juist het geld op is en er mensen genoeg zijn.',
        },
        {
          lintOk: 'De ACM stelt echt de nettarieven vast, dus het lijkt haar onderwerp; dit kader gaat over de wachtrij.',
          q: 'De toezichthouder, de ACM, heeft een lijst gemaakt van wie er voorgaat als het stroomnet vol is. Politie en ziekenhuizen staan bijvoorbeeld hoog. Waar gaat die lijst over?',
          options: ['Over welke kabels en stations het eerst worden gebouwd', 'Over welke klant het eerst stroom krijgt als er ruimte komt', 'Over welke klanten het minst voor hun stroom betalen', 'Over welke klanten bij drukte het eerst minder krijgen'],
          answer: 'Over welke klant het eerst stroom krijgt als er ruimte komt',
          why: 'Komt er ergens ruimte vrij, dan bepaalt de lijst wie die mag gebruiken. Welke kabel het eerst wordt gelegd, kiest de netbeheerder zelf. En wie op drukke uren minder gebruikt, wordt apart afgesproken, tegen betaling.',
        },
        {
          q: 'Een netbeheerder zette zijn projecten altijd op volgorde van kosten. Nu kijkt hij eerst hoeveel ontwerpers en monteurs elk project vraagt. Wat is daar de beste reden voor?',
          options: ['Mensen zijn nu krapper dan budget', 'Projecten met weinig mensen zijn ook het goedkoopst', 'Mensen zijn de grootste kostenpost', 'Met weinig mensen gaat er minder mis'],
          answer: 'Mensen zijn nu krapper dan budget',
          why: 'Er is de laatste jaren veel geld bij gekomen, maar een ontwerper of monteur opleiden duurt jaren. Kies je het goedkoopste project en vraagt dat de meeste mensen, dan blijven er meer andere liggen.',
        },
        {
          q: 'Op de ranglijst van een netbeheerder staat een kabelverzwaring op plek 9 en het vervangen van oude kabels in dezelfde straat op plek 14. Wat is de beste afweging?',
          kind: 'best',
          options: ['De ranglijst strikt volgen, want de volgorde is al onderbouwd', 'De verzwaring doen en de vervanging laten wachten tot later', 'Beide combineren en iets later verzwaren, als dat graven scheelt', 'Beide combineren, ook als de verzwaring daardoor jaren later komt'],
          answer: 'Beide combineren en iets later verzwaren, als dat graven scheelt',
          close: 'Beide combineren, ook als de verzwaring daardoor jaren later komt',
          why: 'Eén keer graven bespaart vaak meer dan de precieze volgorde, dus iets later mag. Maar de verzwaring staat niet voor niets hoger: jaren wachten laat het knelpunt bestaan. Combineren met jaren uitstel is alleen goed als het knelpunt zelf ook pas over jaren komt.',
        },
        {
          q: 'Een netbeheerder maakt een ranglijst van projecten, omdat er te weinig mensen zijn om alles tegelijk te doen. Waardoor werkt zo’n lijst straks niet meer? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een kabel gaat eerder omdat de gemeente de straat toch openbreekt', 'Bijna ieder project krijgt het stempel “dringend”', 'Niemand kan uitleggen waar de punten vandaan komen', 'Naast de punten staat ook hoeveel monteurs een project kost', 'De volgorde wordt om de paar weken omgegooid'],
          answers: ['Bijna ieder project krijgt het stempel “dringend”', 'Niemand kan uitleggen waar de punten vandaan komen', 'De volgorde wordt om de paar weken omgegooid'],
          why: 'Is alles dringend, dan kiest de lijst niet meer. Snapt niemand de punten, dan wint wie het hardst roept. En ploegen kunnen niets voorbereiden als de volgorde blijft schuiven. Meeliften met werk van de gemeente is juist een goede reden om af te wijken.',
        },
      ],
      practice: [
        {
          q: 'Er zijn te weinig ingenieurs. Project P geeft 20 MW ruimte voor de wachtlijst. In dezelfde tijd kun je ook Q en R doen: 6 MW ruimte, en een oud station wordt betrouwbaarder. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Hoeveel uren van ingenieurs er per MW nodig zijn', 'Of een aannemer project Q kan voorbereiden', 'Wat er kan gebeuren als het oude station uitvalt', 'Hoeveel klanten er op de wachtlijst staan bij Q'],
          answer: 'Wat er kan gebeuren als het oude station uitvalt',
          close: 'Of een aannemer project Q kan voorbereiden',
          why: 'Kan er iemand gewond raken als het station uitvalt, dan gaat dat voor, hoeveel ruimte P ook geeft. Dat ene antwoord kan de keuze omdraaien. Uren per MW zegt alleen iets over ruimte, en daar wint P toch al. Is er geen gevaar, dan is de aannemer de beste volgende vraag: die maakt ingenieurs vrij.',
        },
        {
          q: 'Een netbeheerder kiest welke knelpunten het eerst worden aangepakt. Welke vraag stelt elk criterium?',
          kind: 'match',
          pairs: [
            ['Wettelijke plicht en veiligheid', 'Moet dit project om de wet of om de veiligheid?'],
            ['Risico in euro’s', 'Wat kost een storing van het bestaande net per jaar?'],
            ['Wachtende klanten', 'Hoeveel MW uit de wachtrij komt erdoor vrij?'],
            ['Klaar voor uitvoering', 'Zijn grond, vergunning en ontwerp geregeld?'],
          ],
          why: 'Een knelpunt met weinig risico kan toch voorgaan, omdat er veel klanten wachten of omdat de vergunning al rond is. Daarom kijk je naar meerdere vragen. Hoe zwaar elke vraag telt, verschilt per netbeheerder.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. De ranglijst van knelpunten komt uit een multicriteria-analyse met twaalf criteria. Elke maand vragen regiomanagers om een project hoger te zetten, en niemand kan uitleggen waarom het ene project boven het andere staat.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou de twaalf criteria terugbrengen tot de paar die de rang echt bepalen: kijk welke criteria de volgorde veranderen als je ze weglaat. Dan zou ik per project één getal per schaarse hulpbron toevoegen, zoals MW per teamjaar. En ik zou een vast moment per kwartaal afspreken om de lijst te wijzigen, met een korte onderbouwing per wijziging, zodat het maandelijkse geduw stopt.',
        rubric: [
          'Brengt de criteria terug tot wat de volgorde echt bepaalt',
          'Voegt een maat per schaarse hulpbron toe',
          'Spreekt een vast moment en onderbouwing voor wijzigingen af',
        ],
      },
      sayIt: 'Leg een regiomanager in 60 seconden uit waarom het project met de meeste MW niet altijd eerst gaat.',
      terms: [
        { term: 'NCW', def: 'Netto contante waarde: alle toekomstige kasstromen teruggerekend naar vandaag, min de investering.' },
        { term: 'Discontovoet', def: 'Het jaarlijkse percentage waarmee je toekomstig geld terugrekent naar vandaag; meestal het vereiste rendement van het bedrijf.' },
        { term: 'MKBA', def: 'Maatschappelijke kosten-batenanalyse: een businesscase die ook kosten en baten voor de samenleving telt.' },
        { term: 'Bundelen', def: 'Meerdere klussen in één straat of onderbreking combineren, zodat je één keer graaft en schakelt.' },
        { term: 'Multicriteria-analyse', def: 'Projecten scoren op meerdere criteria met gewichten; de gewogen som geeft de rang.' },
      ],
    },
    {
      id: 'eng.gridplanning.execution',
      gist: 'Een plan gaat zo snel als de smalste stap van de keten; verbeterwerk helpt meestal vooral bij wachten en herstelwerk, niet in het veld.',
      title: 'Van plan naar gebouwd net',
      pre: [
        {
          lintOk: 'Duur en schaars koper haalt het nieuws, dus het lijkt de oorzaak; de les wijst mensen en ploegen aan.',
          q: 'Een netbeheerder verdubbelt zijn budget voor netuitbreiding, maar bouwt daarna niet twee keer zoveel net. Wat houdt dat in Nederland het meest tegen?',
          options: ['Er zijn te weinig mensen en ploegen voor het werk', 'Aannemers verhogen hun tarieven als er meer werk is', 'De ACM geeft het extra geld pas na een jaar vrij', 'Koper en aluminium worden door de vraag schaarser'],
          answer: 'Er zijn te weinig mensen en ploegen voor het werk',
          why: 'Elke klus heeft mensen nodig die hem voorbereiden en uitvoeren, en die zijn in Nederland al jaren schaars. Met twee keer zoveel geld heb je niet ineens twee keer zoveel monteurs. Hogere tarieven en duur koper maken een klus duurder, maar zonder ploeg ligt hij helemaal stil.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'De smalste stap van de keten',
          teach: [
            'Een plan gaat zo snel als de smalste stap van de keten: ontwerp, werkvoorbereiding, vergunningen, materiaal, schakelen, ploegen, inbedrijfname (commissioning). Werkvoorbereiding maakt van een ontwerp een complete, bouwbare klus: tekeningen, materiaal, vergunningen, schakelplan.\n\nNederlandse netbeheerders komen al jaren monteurs en werkvoorbereiders tekort. Het budget verdubbelen helpt niks als de werkvoorbereiders maar zoveel klussen per week kunnen voorbereiden.',
          ],
          why: [
            'Werk gaat pas door naar de volgende stap als de vorige klaar is, dus de langzaamste stap bepaalt hoeveel er per jaar afkomt. Meer geld voor het hele plan verandert niets als alle klussen door dezelfde smalle stap moeten.',
          ],
          simpler: [
            'Giet je een emmer water in een trechter, dan loopt hij leeg met de snelheid van het smalle uiteinde. Een grotere emmer boven de trechter versnelt niets. Zo gaat een plan zo snel als de smalste stap: ontwerp, vergunning, materiaal of ploegen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'standard',
          title: 'Standaardiseren',
          teach: [
            'Standaardiseren is één ontwerp voor veel klussen: een standaard MS-station, een standaard indeling van een onderstation, een standaard materiaalpakket. Het scheelt ontwerptijd, maakt inkoop in grote aantallen mogelijk, laat materiaal naar een andere klus gaan als er een stilvalt, en maakt ploegen sneller omdat ze het werk kennen.\n\nElk afwijkend ontwerp kost voorbereidingsuren en herstelwerk: een deel van een klus opnieuw doen omdat er iets fout was of veranderde. Netbeheerders delen steeds vaker standaarden.',
          ],
          why: [
            'Een standaardontwerp hoeft maar een keer bedacht en gecontroleerd te worden, en alles eromheen (materiaal, gereedschap, mensen) past dan op elke klus. Een afwijkend ontwerp begint steeds bij nul en geeft eerder fouten.',
          ],
          simpler: [
            'Een fastfoodketen maakt overal hetzelfde broodje in dezelfde stappen. Het personeel kent het werk, de inkoop gaat in grote hoeveelheden en een medewerker kan zonder uitleg bij een andere vestiging werken. Zo scheelt een standaardontwerp tijd en fouten.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'contractors',
          title: 'Aannemers en raamcontracten',
          teach: [
            'Veel veldwerk doet een aannemer, een extern bedrijf, op een langlopend raamcontract: één contract voor een stroom klussen tegen vaste tarieven. Schakelen en bedrijfsvoering blijven meestal in eigen huis.\n\nAannemers hebben een gelijkmatige, voorspelbare stroom nodig: werkpakketten op tijd vrijgegeven, compleet, met de vergunningen geregeld. Geef je grillig vrij, dan staan ploegen stil, daarna komt er overwerk, en dan claims. Experts discussiëren of aannemers standaardklussen zelf mogen voorbereiden.',
          ],
          why: [
            'Een aannemer houdt vaste ploegen en materieel aan; die kosten lopen door, ook als er niets te doen is. Krijgt de aannemer werk grillig, dan staan ploegen stil of draaien ze overuren, en beide kosten geld dat wordt doorberekend.',
          ],
          simpler: [
            'Een taxibedrijf met vaste chauffeurs plant goed bij een gelijkmatige stroom ritten. Komen alle ritten ineens, dan staan er te weinig auto’s; vallen ze weg, dan staan chauffeurs stil. Zo hebben aannemers een voorspelbare stroom werk nodig.',
          ],
          ask: ['r2'],
        },
        {
          id: 'permits',
          title: 'Vergunningen en ruimte',
          teach: [
            'Vergunningen en ruimte. Een plek vinden voor een MS-station in een wijk, of een locatie voor een onderstation, kan langer duren dan het bouwen.\n\nGemeenten beslissen over ruimte, dus vroege afspraken, zoals plekken voor stations reserveren in nieuwe woonwijken, schelen jaren. Voor kabelwerk heb je een KLIC-melding nodig (opvragen waar andere kabels en leidingen liggen) en lokale graafvergunningen.',
          ],
          why: [
            'Een station heeft grond nodig, en die grond is van een gemeente of een particulier met eigen plannen. Vergunningen en onderhandelingen volgen een eigen procedure die niet sneller gaat met meer mensen, dus ruimte vooraf vastleggen scheelt jaren.',
          ],
          simpler: [
            'Wie een schuur bouwt, moet weten waar de schuur mag staan, en de buren, de gemeente en de leidingen in de grond hebben een mening. Het bouwen zelf is dan snel. Zo kan het vinden van een plek voor een station langer duren dan de bouw.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rework',
          title: 'Waar verbeterwerk helpt',
          teach: [
            'Waar verbeterwerk het meest helpt (vuistregel): niet in het veld, dat is vaak minder dan 10% van de doorlooptijd, maar in het wachten en herstelwerk eromheen.\n\nMik op first time right: een klus zo voorbereid dat hij zonder herstel of tweede bezoek gebouwd kan worden. Geef alleen klaar werk vrij, bundel klussen per gebied en onderbreking, egaliseer de stroom naar aannemers. Meet het aandeel klussen dat klaar wordt vrijgegeven, de planbetrouwbaarheid per week en de doorlooptijd per stap.',
          ],
          why: [
            'Een klus die niet meteen klopt, gaat terug naar een eerdere stap of krijgt een tweede bezoek. De doorlooptijd zit dus vooral in wachten en herstellen, niet in het werk zelf.',
          ],
          simpler: [
            'Een loodgieter die zonder het juiste onderdeel aankomt, moet terug. Het werk zelf is kort, het terugrijden en wachten kosten de tijd. Zo zit de doorlooptijd van een klus vooral in wachten en herstellen. Goed voorbereid in dezelfde beurt klaar scheelt het meest.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio plant volgend jaar 1.200 klussen aan MS/LS-stations. De aannemers zeggen dat ze er 1.300 kunnen bouwen.\n\nDe regio heeft 10 werkvoorbereiders. Zonder herstelwerk bereiden ze samen 880 klussen per jaar voor. Maar 30% van de voorbereide klussen komt terug voor herstel (ontwerpwijzigingen, verkeerde netdata), en dat kost elke keer nog de helft van de oorspronkelijke voorbereidingstijd. Netto komt de voorbereiding daardoor op zo’n 765 klussen uit.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De voorbereiding is de bottleneck, niet de aannemers. Die 1.200 gaat niet gebeuren; zeg dat nu en spreek af welke klussen voorgaan.\n\nPak dan de bottleneck aan: zoek de grootste oorzaken van herstelwerk (halveren naar 15% brengt het op zo’n 820 klussen), gebruik standaardontwerpen zodat een klus minder voorbereiding kost, en overweeg standaardklussen door de aannemer zelf te laten voorbereiden.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “De aannemers staan te springen om werk, maar wij krijgen de pakketten niet snel genoeg klaar.”',
      recall: [
        {
          q: 'Voordat een ploeg kan graven, maken werkvoorbereiders de klus klaar: tekening, vergunning, materiaal. Een team wil weten hoeveel klussen het per jaar aankan. Waar hangt dat van af?',
          options: ['Van hoeveel ploegen er buiten klaarstaan om te graven', 'Van hoeveel geld de netbeheerder dit jaar mag uitgeven', 'Van hoeveel mensen er zijn, en hoeveel ze over moeten doen', 'Van hoeveel klanten er op dit moment op stroom wachten'],
          answer: 'Van hoeveel mensen er zijn, en hoeveel ze over moeten doen',
          why: 'Vijf mensen die elk drie klussen per week doen, halen er zo’n 700 per jaar. Komt een derde terug omdat er iets niet klopte, dan zijn dat er veel minder. Fouten voorkomen kan dus evenveel opleveren als extra mensen aannemen.',
        },
        {
          lintOk: 'Een wettelijke plicht is een geloofwaardige reden voor standaarden; hij verklaart alleen niet waarom het sneller gaat.',
          q: 'Een netbeheerder bouwde elk netstation (transformatorhuisje) anders. Nu gebruikt hij voor bijna alle huisjes hetzelfde ontwerp. Waarom gaat het bouwen daardoor sneller?',
          options: ['De toezichthouder hoeft een vast ontwerp niet meer te keuren', 'Je tekent het één keer, koopt samen in en de ploeg kent het werk', 'Er is voor een vast ontwerp geen vergunning meer nodig', 'Een huisje met een vast ontwerp kan meer stroom aan'],
          answer: 'Je tekent het één keer, koopt samen in en de ploeg kent het werk',
          why: 'Het scheelt niet op één plek, maar op drie: tekenen, inkopen en bouwen. En is er bij de ene klus vertraging, dan kan het huisje naar een andere klus, want het past overal. Een vergunning blijft gewoon nodig.',
        },
        {
          q: 'Een netbeheerder werkt met aannemers op een raamcontract. Wat hebben die aannemers het meest nodig van de netbeheerder?',
          options: ['Hogere tarieven per uur', 'Minder inspecties op het werk', 'Een gelijkmatige stroom bouwklare pakketten', 'Eigen bevoegdheid om te schakelen in het net'],
          answer: 'Een gelijkmatige stroom bouwklare pakketten',
          why: 'Krijgt een ploeg de ene maand niets en de volgende maand tien klussen waarvan de helft niet klaar is, dan staat zij eerst stil en moet zij daarna overwerken. Dat kost de aannemer geld, en dat komt bij de netbeheerder terug. Regelmaat maakt het voor allebei goedkoper.',
        },
        {
          q: 'Een netbeheerder wil de netbouw versnellen met verbeterwerk. Waar levert verbeterwerk in de netbouw meestal het meest op?',
          options: ['Ploegen in het veld sneller laten werken', 'Meer bussen en gereedschap kopen voor de ploegen', 'Langere werkdagen in de zomer', 'Wachten en herstelwerk rond het veldwerk'],
          answer: 'Wachten en herstelwerk rond het veldwerk',
          why: 'Van een project van een jaar is de ploeg misschien een paar weken buiten bezig. Werkt die 20% sneller, dan scheelt dat dagen. Halveer je het wachten op een vergunning, materiaal of een verbeterde tekening, dan scheelt het maanden.',
        },
        {
          q: 'In een wijk die nog gebouwd moet worden, is over een paar jaar een transformatorstation nodig. Het ontwerp is standaard en het materiaal ligt klaar. Waarom ga je nu al met de gemeente praten?',
          options: ['Een plek en vergunning krijgen duurt vaak langer dan bouwen', 'De gemeente weet het best hoeveel stroom de wijk gaat gebruiken', 'De gemeente regelt voor jou waar andere kabels in de grond liggen', 'De gemeente betaalt mee als het station bij de wijk hoort'],
          answer: 'Een plek en vergunning krijgen duurt vaak langer dan bouwen',
          why: 'De gemeente beslist over de ruimte. Is de wijk eenmaal ingetekend, dan is er vaak geen plek meer en zoek je jaren. Een standaardontwerp helpt daar niet tegen. Hoeveel stroom er nodig is, reken je zelf uit, en de ligging van andere kabels vraag je op met een KLIC-melding.',
        },
        {
          q: 'Een ontwerp voor een nieuwe kabel is klaar. Welke stappen moet het nog door voordat er stroom door de kabel loopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuw raamcontract voor deze ene klus', 'Werkvoorbereiding: van het ontwerp een bouwbare klus maken', 'De vergunningen regelen', 'De tarieven van aannemers opnieuw vaststellen', 'De inbedrijfname'],
          answers: ['Werkvoorbereiding: van het ontwerp een bouwbare klus maken', 'De vergunningen regelen', 'De inbedrijfname'],
          why: 'Eerst wordt het ontwerp een bouwbare klus met vergunningen en materiaal, dan bouwt een ploeg, en na de inbedrijfname loopt er stroom. Met aannemers liggen afspraken en tarieven al vast in een raamcontract voor veel klussen samen.',
        },
      ],
      practice: [
        {
          q: 'Een regio wil 1.200 klussen bouwen. Aannemers kunnen er 1.300 aan, de eigen werkvoorbereiders krijgen er 765 klaar: 30 procent komt terug door verkeerde netgegevens en gewijzigde ontwerpen. Aannemers gebruiken dezelfde gegevens. Wat is de beste eerste actie?',
          kind: 'best',
          options: ['Standaardklussen door aannemers laten voorbereiden', 'De oorzaken van het terugkomen zoeken en wegnemen', 'Extra aannemers inhuren om achterstand in te lopen', 'Klussen eerder vrijgeven en stukken later nasturen'],
          answer: 'De oorzaken van het terugkomen zoeken en wegnemen',
          close: 'Standaardklussen door aannemers laten voorbereiden',
          why: 'De voorbereiding is de smalste stap, en die verliest veel tijd aan overdoen. Neem je de oorzaak weg, dan komt er tijd vrij zonder nieuwe mensen. Aannemers laten voorbereiden is een goede tweede stap, maar nu krijgen zij dezelfde verkeerde gegevens. Meer ploegen of halve klussen geven alleen wachten in het veld.',
        },
        {
          q: 'Een ploeg gaat een kabel leggen. Vooraf en achteraf gebeurt er van alles. Welk vakwoord past bij welke situatie?',
          kind: 'match',
          pairs: [
            ['Werkvoorbereiding', 'Een collega regelt de tekening, de vergunning en het materiaal'],
            ['Standaardiseren', 'Voor veel klussen wordt hetzelfde ontwerp gebruikt'],
            ['Herstelwerk', 'De tekening klopte niet, dus een deel moet over'],
            ['First time right', 'De ploeg komt één keer, en alles is meteen goed'],
          ],
          why: 'Het laatste is waar je naartoe wilt: in één keer goed. Dat lukt alleen als de klus goed is voorbereid, en een vast ontwerp helpt daarbij. Iets overdoen kost twee keer tijd: eerst van de voorbereider en dan van de ploeg.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. De directie wil volgend jaar 30% meer MS/LS-stations bouwen en heeft aannemers om extra ploegen gevraagd. Jij wordt gevraagd het programma te ondersteunen.',
        ask: 'Wat vraag je voordat de extra ploegen gecontracteerd worden?',
        model: 'Ik zou vragen waar de smalste stap in de keten zit: hoeveel klussen per week leveren voorbereiding, vergunningen en schakelen echt bouwklaar op? Leveren die nu al minder dan de ploegen kunnen bouwen, dan staan extra ploegen stil. Daarna zou ik vragen hoeveel herstelwerk er terugkomt uit het veld en door ontwerpwijzigingen, want dat verminderen is vaak de snelste winst.',
        rubric: [
          'Vraagt naar de capaciteit van elke stap, niet alleen van de ploegen',
          'Benoemt het risico van stilstaande ploegen als de voorbereiding de bottleneck is',
          'Vraagt naar herstelwerk als bron van capaciteit',
        ],
      },
      sayIt: 'Leg een directielid in 60 seconden uit waarom meer ploegen niet meer gebouwd net betekent.',
      terms: [
        { term: 'Werkvoorbereiding', def: 'Van een ontwerp een complete, bouwbare klus maken: tekeningen, materiaal, vergunningen, schakelplan.' },
        { term: 'Standaardiseren', def: 'Eén ontwerp of pakket gebruiken voor veel klussen, zodat elke klus minder ontwerp en voorbereiding vraagt.' },
        { term: 'Herstelwerk', def: 'Een deel van een klus opnieuw doen omdat er iets fout was of veranderde.' },
        { term: 'Aannemer', def: 'Een extern bedrijf dat voor de netbeheerder bouwt.' },
        { term: 'Raamcontract', def: 'Een langlopend contract met een aannemer voor een stroom klussen tegen vaste afspraken.' },
        { term: 'First time right', def: 'Een klus zo voorbereid dat hij zonder herstel of tweede bezoek gebouwd kan worden.' },
      ],
    },
    {
      id: 'eng.gridplanning.alternatives',
      gist: 'Slimmer benutten, zoals aftoppen, cable pooling en alternatieve transportrechten, maakt ruimte zonder bouwen, maar koopt vaak tijd.',
      title: 'Slimmer benutten in plaats van bouwen',
      pre: [
        {
          q: 'Een zonnepark kan op zijn best 10 MW leveren. Het mag maar 7 MW het net op sturen, omdat de kabel anders te vol raakt. Hoeveel stroom verliest het park daardoor over een heel jaar?',
          options: ['Zeven tiende, want het levert veel minder dagen', 'Drie tiende van de stroom, want 3 MW valt weg', 'De opbrengst van de zomer, want dan is de zon te sterk', 'Maar een paar procent, want de zon schijnt zelden zo fel'],
          answer: 'Maar een paar procent, want de zon schijnt zelden zo fel',
          why: 'Boven de 7 MW komt een park alleen op heldere middagen rond de zomer. ’s Ochtends, ’s avonds en als het bewolkt is, zit het er ver onder en merkt het niets van de grens. Voor de kabel scheelt het juist veel: er kan nog een ander park bij.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Eerst: kan het zonder bouwen?',
          teach: [
            'Bij elk knelpunt hoort de vraag: kan het zonder bouwen, of later? Het Landelijk Actieprogramma Netcongestie (LAN) noemt dat beter benutten, en in april 2026 schreef de ACM dat netbeheerders slimmer gebruik van het bestaande net nog te weinig in hun investeringsplannen meenemen.\n\nDit onderwerp bekijkt de opties vanuit de planner: hoeveel MW leveren ze op, in welke uren, en hoe zeker? Wat een klant zelf kan doen, staat in Het elektriciteitsnet.',
          ],
          why: [
            'Een net hoeft alleen groter voor de uren dat het te vol zit. Vermijd je die uren, dan kun je bouwen uitstellen of schrappen. Daarom vraagt een planner eerst wat zonder bouwen kan, en hoe zeker dat is.',
          ],
          simpler: [
            'Voor een bedrijf een nieuw magazijn bouwt omdat het vol zit, kijkt het eerst of de pallets slimmer gestapeld kunnen worden. Zo begint een planner bij elk knelpunt met de vraag of het zonder bouwen kan, en hoeveel dat oplevert.',
          ],
          ask: ['r4'],
        },
        {
          id: 'clipping',
          title: 'Aftoppen en cable pooling',
          teach: [
            'Aftoppen (clipping): een zonnepark aansluiten op zo’n 70% van zijn piekvermogen, gangbaar bij Nederlandse netbeheerders. Panelen halen hun piek zelden, dus het verlies is klein, een paar procent van de jaaropbrengst.\n\nCable pooling: een zonne- en een windpark delen één aansluiting. Zon levert vooral midden op de dag en in de zomer, wind vaker in de winter en ’s nachts, dus de gedeelde aansluiting hoeft veel kleiner te zijn dan de som.',
          ],
          why: [
            'Een zonnepark haalt zijn volle vermogen maar op enkele momenten. Een iets lagere aansluiting kost dus weinig energie. Wind en zon pieken op andere momenten, dus ze kunnen een aansluiting delen.',
          ],
          simpler: [
            'Een parkeerterrein is niet gebouwd voor de absolute topdag van het jaar. Dan verlies je weinig klanten en bespaar je veel grond. Een zonnepark op iets minder dan zijn piek aansluiten kost zo weinig opbrengst. Zon en wind pieken op andere momenten, dus ze kunnen dezelfde aansluiting delen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rights',
          title: 'Alternatieve transportrechten',
          teach: [
            'Alternatieve transportrechten (alternative transport rights): transport dat niet altijd gegarandeerd is. Een tijdsblokgebonden recht geeft capaciteit alleen in vaste blokken, op regionale netten; een tijdsduurgebonden recht in minstens 85% van de uren, op het hoogspanningsnet van TenneT. Beide staan sinds 1 april 2025 in de code. Non-firm geeft transport alleen als er ruimte is.\n\nVoor congestiemanagement nam de ACM eind 2025 het capaciteitssturingscontract (CSC) op in de code: de klant beperkt of verhoogt zijn gebruik op afroep of in vaste blokken, tegen een vergoeding.',
          ],
          why: [
            'Een gegarandeerd recht moet altijd gedekt zijn, ook op het ergste moment, en vraagt veel reserve. Een recht in bepaalde blokken of een deel van de uren mag de beheerder beperken; de klant ruilt zekerheid voor eerdere toegang.',
          ],
          simpler: [
            'Een reiziger met een gegarandeerde zitplaats betaalt meer dan een reiziger zonder reservering, die alleen zit als er plek is. Wie genoegen neemt met onzekerheid, kan eerder mee. Zo ruilt een klant met een tijdsgebonden recht zekerheid in voor eerder een aansluiting.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'groups',
          title: 'Samen één contract',
          teach: [
            'Klanten kunnen ook samen. Met een groepstransportovereenkomst (GTO) sluiten bedrijven één contract en verdelen ze het vermogen; check de actuele code voor wie hem moet aanbieden. Energiehubs combineren vraag, opwek en opslag op één terrein.\n\nVoor de planner telt het verschil tussen de som van de losse pieken en de gezamenlijke piek: dat is de ruimte die het oplevert.',
          ],
          why: [
            'Bedrijven piekken niet op hetzelfde moment, dus de gezamenlijke piek ligt onder de som van hun losse pieken. Delen ze een contract, dan hoeft de beheerder alleen die lagere gezamenlijke piek te dekken en komt er ruimte vrij.',
          ],
          simpler: [
            'Buren die een ladder delen, hebben er minder nodig dan wanneer ieder er een koopt, omdat ze hem op verschillende momenten gebruiken. Zo delen bedrijven een contract: hun pieken vallen niet samen, dus het net hoeft alleen de gezamenlijke piek te dragen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'Wat deze opties niet kunnen',
          teach: [
            'De grenzen: deze opties kopen vaak tijd, ze vervangen zelden verzwaring. Elk contract moet gemeten, gestuurd en gehandhaafd worden, en dat belast het bedrijfsvoeringscentrum. Experts discussiëren wie het risico draagt als een klant niet levert.\n\nEen scherpe vraag bij elk voorstel: “Wat levert dit in MW op, in welke uren, en hoe zeker is het?”',
          ],
          why: [
            'Een contract verandert niet wat er fysiek over de kabel kan; het verschuift het gebruik in de tijd. Het werkt dus alleen als klanten echt bijsturen, en dat vraagt meten, sturen en handhaven, wat het bedrijfsvoeringscentrum belast.',
          ],
          simpler: [
            'Een omleidingsbord stuurt auto’s langs een drukke plek, maar maakt de weg niet breder. Het helpt zolang bestuurders erop letten en iemand het bord plaatst en bewaakt. Zo kopen deze opties tijd: ze verschuiven het gebruik, maar vervangen een zwaardere kabel zelden.',
          ],
          example: {
            kind: 'worked',
            text: 'Een landelijke streng kan 12 MW invoeding dragen; er zit al 4 MW op. Aanvragen: een zonnepark van 10 MWp en een windpark van 6 MW. Los en vast aangesloten zou dat 20 MW zijn, veel te veel.\n\nStap 1, aftoppen: het zonnepark gaat op 70%, dus 7 MW. Stap 2, cable pooling: zon (7 MW) en wind (6 MW) delen één aansluiting van 8 MW. Alleen als beide tegelijk bijna vol leveren, moet er hooguit 5 MW teruggeregeld worden, en dat is zelden. Totaal op de streng is dan 4 MW plus 8 MW, 12 MW: het past. De parken verliezen een paar procent opbrengst, maar zijn jaren eerder aangesloten.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Los past het niet. Toppen we de zon af en zetten we hem met de wind op één kabel, dan wel.”',
      recall: [
        {
          q: 'Een bakkerij draait ’s nachts, een kantoor overdag en een sportclub ’s avonds. Elk heeft een eigen contract voor 100 kW. Nemen ze samen één contract, dan is er minder nodig dan 300 kW. Waar komt die winst vandaan?',
          options: ['Ze zijn nooit allemaal tegelijk druk', 'Ze krijgen samen een hogere spanning', 'Ze gebruiken samen minder stroom dan los', 'Ze betalen als groep een lager tarief'],
          answer: 'Ze zijn nooit allemaal tegelijk druk',
          why: 'Los houdt ieder zijn eigen 100 kW bezet, ook op uren dat hij niets doet. Samen gebruiken ze de ruimte om beurten. Hun verbruik blijft gelijk; alleen de piek is lager. Wat er overblijft, is voor klanten op de wachtlijst.',
        },
        {
          q: 'Het net is vol. Klanten die niet altijd stroom nodig hebben, kunnen toch terecht met een bijzondere afspraak. Wat houdt elke afspraak in?',
          kind: 'match',
          pairs: [
            ['Tijdsblokgebonden recht', 'Stroom in vaste uren, bijvoorbeeld alleen ’s nachts'],
            ['Tijdsduurgebonden recht', 'Stroom in minstens 85% van de uren, op het landelijke net'],
            ['Non-firm', 'Stroom zolang er ruimte is, zonder zekerheid'],
            ['Capaciteitssturingscontract', 'Geld krijgen om op verzoek minder of juist meer te gebruiken'],
          ],
          why: 'Bij de eerste weet je precies wanneer, bij de tweede hoeveel uren, en bij de derde weet je niets zeker. De vierde is anders: daar krijg je geld voor. Een batterij kan met alle vier leven, een ziekenhuis met geen enkele.',
        },
        {
          q: 'Een batterij-eigenaar krijgt een “tijdsduurgebonden” contract op het landelijke stroomnet. Dat is goedkoper dan een gewoon contract. Wat krijgt hij daarvoor?',
          hint: 'In de naam zit “duur”: het gaat om hoeveel tijd, niet om welke tijd.',
          options: ['Stroom in de nacht, tussen tien en zes uur', 'Stroom in minstens 85% van de uren van het jaar', 'Stroom voor tien jaar, en daarna stopt het contract', 'Stroom in het zomerhalfjaar, als er veel zon is'],
          answer: 'Stroom in minstens 85% van de uren van het jaar',
          why: 'Het gaat om hoeveel uren, niet om welke. In de andere uren, hooguit 15%, mag de netbeheerder hem beperken. Dat hoort hij een dag van tevoren. Een batterij kan daar prima omheen plannen.',
        },
        {
          q: 'Een zonnepark en een windpark willen samen één kabel gebruiken in plaats van elk een eigen. Dat scheelt veel geld en ruimte. Wat moet een planner vooral weten?',
          options: ['Hoe vaak het tegelijk hard waait en fel zonnig is', 'Of de twee parken dezelfde eigenaar hebben', 'Welke van de twee parken het eerst gebouwd is', 'Of de gemeente het delen van een kabel goedvindt'],
          answer: 'Hoe vaak het tegelijk hard waait en fel zonnig is',
          why: 'De kabel is pas te klein als beide parken samen op volle kracht draaien, en dat gebeurt weinig: hard waait het vooral in de winter, fel zonnig is het in de zomer. In die paar uur moet één van de twee wat minder leveren. Vaktaal: cable pooling.',
        },
        {
          q: 'Een kabel op het platteland raakt te vol. De netbeheerder denkt aan een dikkere, maar die ligt er pas over vijf jaar. Wat moet hij het beste als eerste vragen?',
          kind: 'best',
          options: ['Hoe lang het graven duurt, en wat een kilometer kabel kost', 'Hoeveel ruimte er te winnen is zonder een nieuwe kabel', 'Of de klanten aan de kabel meer willen betalen', 'Of de toezichthouder de dikkere kabel goedkeurt'],
          answer: 'Hoeveel ruimte er te winnen is zonder een nieuwe kabel',
          close: 'Hoe lang het graven duurt, en wat een kilometer kabel kost',
          why: 'Misschien kan een zonnepark iets minder leveren, of kunnen twee bedrijven een aansluiting delen. Dan is er volgend jaar al ruimte. Wat bouwen kost en hoelang het duurt, is de beste vraag zodra blijkt dat dit te weinig oplevert.',
        },
        {
          q: 'Een netbeheerder betaalt klanten om op drukke uren minder te gebruiken, zodat hij geen nieuwe kabel hoeft te leggen. Welke nadelen heeft dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij heeft daarna geen plannen voor kabels meer nodig', 'Het is meestal uitstel: de kabel moet er later toch komen', 'Iemand moet elke dag meten en controleren of klanten het doen', 'Zonneparken mogen hieraan meedoen, maar bedrijven niet', 'Er moet apart worden geregeld wie betaalt als een klant zich er niet aan houdt'],
          answers: ['Het is meestal uitstel: de kabel moet er later toch komen', 'Iemand moet elke dag meten en controleren of klanten het doen', 'Er moet apart worden geregeld wie betaalt als een klant zich er niet aan houdt'],
          why: 'Een kabel ligt er gewoon, maar een afspraak moet je elke dag laten werken. Toch is uitstel veel waard: klanten hoeven niet jaren te wachten. Bedrijven kunnen gewoon meedoen, en plannen maken blijft nodig, want het verbruik groeit door.',
        },
      ],
      practice: [
        {
          q: 'Een kabel kan 12 MW stroom aan en draagt al 4 MW. Een zonnepark van 10 MW en een windpark van 6 MW willen er ook op. Hoe zoek je een oplossing die past? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Alles optellen: 4 + 10 + 6 = 20 MW, dat is te veel',
            'Het zonnepark beperken van 10 tot 7 MW',
            'Dat kleinere zonnepark en het windpark samen hooguit 8 MW laten leveren',
            'Opnieuw optellen: 4 + 8 = 12 MW, dat past',
          ],
          why: 'Gewoon aansluiten past niet. Een zonnepark haalt zijn volle vermogen zelden, dus beperken tot 7 MW kost weinig stroom. Zon en wind pieken ook bijna nooit tegelijk, dus aan 8 MW samen hebben ze meestal genoeg. Met de 4 MW die er al was, kom je op 12 MW.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over het investeringsplan. Iemand zegt: “De ACM wil dat we slimmer benutten meenemen, maar we weten niet hoeveel het oplevert, dus we laten het eruit.”',
        ask: 'Hoe help je het team het toch mee te nemen?',
        model: 'Ik zou per knelpunt een eenvoudige schatting vragen: welke opties passen hier, aftoppen, cable pooling, een groepscontract of een CSC, en hoeveel MW leveren ze op in welke uren? Neem ze mee als bandbreedte, met de aanname erbij, in plaats van als nul. En ik zou afspreken dat het team na een jaar terugkijkt hoeveel er echt geleverd is, zodat de schatting beter wordt.',
        rubric: [
          'Vraagt per knelpunt welke opties passen en wat ze opleveren',
          'Neemt onzekere opties mee als bandbreedte in plaats van nul',
          'Spreekt een terugblik af om de schattingen te verbeteren',
        ],
      },
      sayIt: 'Leg een ontwikkelaar van zonneparken in 60 seconden uit waarom aftoppen en een gedeelde aansluiting hem jaren winst opleveren.',
      terms: [
        { term: 'Aftoppen', def: 'Een zonnepark aansluiten op een deel van zijn piekvermogen, meestal 70%, met weinig verlies aan opbrengst.' },
        { term: 'Cable pooling', def: 'Meerdere opwekinstallaties, zoals zon en wind, die samen één aansluiting delen.' },
        { term: 'Alternatieve transportrechten', def: 'Transport dat niet altijd gegarandeerd is, zoals in vaste tijdsblokken of in minstens 85% van de uren.' },
        { term: 'Capaciteitssturingscontract', def: 'CSC: een contract waarin een klant zijn gebruik op afroep of in vaste blokken beperkt of verhoogt tegen een vergoeding; het verruimt wat het CBC kon.' },
        { term: 'Groepstransportovereenkomst', def: 'GTO: één transportcontract voor een groep klanten, die het gecontracteerde vermogen onderling verdelen.' },
      ],
    },
    {
      id: 'eng.gridplanning.flex',
      gist: 'Een congestiestreng zit maar in weinig uren boven zijn grens, dus flexibiliteit in die uren maakt veel capaciteit vrij voor meer klanten.',
      film: 'eng.gridplanning.flex',
      title: 'Flexibiliteit en congestiemanagement',
      pre: [
        {
          q: 'Een stroomkabel is “vol”, zegt de netbeheerder. Er kan geen klant meer bij. Een jaar heeft 8.760 uur. Hoeveel van die uren is zo’n kabel meestal echt te druk?',
          options: ['Hooguit een paar honderd uur', 'Zo’n 2.000 tot 3.000 uur', 'Zo’n 4.000 tot 5.000 uur', 'Zo’n 6.000 tot 7.000 uur'],
          answer: 'Hooguit een paar honderd uur',
          why: 'Het gaat vaak om een paar uur op koude winteravonden. De rest van het jaar is er ruimte over. Een nieuwe klant die op die paar avonden zijn machines uitzet, kan dus gewoon meedoen. Daarom is het geld waard als klanten hun verbruik kunnen schuiven.',
        },
      ],
      parts: [
        {
          id: 'hours',
          title: 'Weinig uren boven de grens',
          teach: [
            'Netcongestie betekent dat er op sommige momenten meer transport wordt gevraagd dan het net veilig aankan. Dat zijn er weinig: een congestiestreng zit misschien maar een paar honderd van de 8.760 uur per jaar boven de grens.\n\nDaar speelt flexibiliteit op in. Als een paar klanten in die uren minder afnemen of invoeden, passen er meer klanten op hetzelfde net. De bovenste paar procent van de uren beperken maakt een veel groter deel van de capaciteit vrij.',
          ],
          why: [
            'Een net is gebouwd voor de hoogste piek, maar die piek duurt weinig uren. Haal je de top van die uren weg, dan zakt het benodigde vermogen voor het hele net, dus er past meer bij zonder nieuwe kabel.',
          ],
          simpler: [
            'Een stadion is gebouwd voor de grote finale, maar het is bijna nooit zo vol. Kiezen enkele bezoekers een andere dag, dan past de menigte in een veel kleiner stadion. Zo maakt het wegnemen van de piekuren veel capaciteit vrij.',
          ],
          film: true,
          ask: ['r2'],
        },
        {
          id: 'market',
          title: 'Congestiemanagement en GOPACS',
          teach: [
            'Congestiemanagement is afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit. Voordat een netbeheerder nee zegt, moet hij volgens de Systeemcode onderzoeken of dat ruimte kan maken. Zo ja, dan voorspelt hij de piek een dag vooruit, roept de flexibele klanten op en controleert met meetdata of ze hebben geleverd.\n\nVia GOPACS, het gezamenlijke platform van de netbeheerders, koopt hij vooral redispatch in: één partij binnen het gebied omlaag, één erbuiten omhoog, zodat de landelijke balans klopt.',
          ],
          why: [
            'Gebruikt een klant op afroep minder, dan komt er op dat moment ruimte vrij op de kabel. De beheerder voorspelt de piek, kiest wie bijstuurt en controleert met meetdata of de ruimte echt kwam.',
          ],
          simpler: [
            'Bij een uitverkochte film vraagt een bioscoop mensen om naar een latere voorstelling te komen, tegen een vergoeding. De baliemedewerker weet vooraf wie zich meldt en ziet daarna of de stoelen echt vrijkomen. Zo koopt de beheerder ruimte bij flexibele klanten.',
          ],
          ask: ['r1', 'r5', 'c0'],
        },
        {
          id: 'curtail',
          title: 'Terugregelen en de CSP',
          teach: [
            'Terugregelen is invoeding of afname beperken op momenten dat het net vol zit. Aftoppen van zonneparken, uit de vorige les, is een vaste vorm daarvan.\n\nWind- en zonneparken kun je ook vragen op bepaalde momenten terug te regelen, tegen vergoeding. Voor redispatch is een congestiedienstverlener (CSP, congestion service provider) verplicht: een partij die biedingen van klanten op GOPACS zet, want er moet binnen uren gereageerd worden.',
          ],
          why: [
            'Een zonnepark of windpark kan zijn uitvoer snel verlagen door omvormers of bladen bij te stellen. Daarom kunnen ze snel meehelpen op een vol net, tegen vergoeding van de gemiste opbrengst; een CSP bundelt de biedingen voor de beheerder.',
          ],
          simpler: [
            'De kraan van een bad is snel dichtgedraaid: het water stopt bijna direct. Zo kan een zonnepark zijn invoeding snel terugnemen als het net vol zit. De gemiste opbrengst krijgt het vergoed, en een tussenpartij zet het bod op het platform van de netbeheerder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'contracts',
          title: 'Contractvormen',
          teach: [
            'Contractvormen (namen en voorwaarden veranderen, check de actuele regels): een tijdsafhankelijk contract, met gegarandeerde capaciteit alleen buiten bepaalde uren, zoals de avondpiek; en contracten waarbij een klant betaald krijgt om op verzoek zijn gebruik aan te passen.\n\nDat laatste was het capaciteitsbeperkingscontract (CBC), dat alleen beperken kende. Eind 2025 voegde de ACM het capaciteitssturingscontract (CSC) toe; dat verruimt wat het CBC kon. Bestaande groepscontracten lopen door.',
          ],
          why: [
            'Een contract regelt wanneer capaciteit gegarandeerd is. Is het net alleen in de avondpiek vol, dan kan een klant daarbuiten de volle aansluiting krijgen en daarin minder: weinig last voor de klant, veel minder bouwwerk voor de beheerder.',
          ],
          simpler: [
            'Een zwembad geeft banenzwemmers een goedkoper abonnement dat niet geldt in de drukke uren. Zo past er meer in het bad zonder dat het groter wordt. Zo laat een contract met gegarandeerde capaciteit buiten de avondpiek meer klanten toe.',
          ],
          ask: ['r4'],
        },
        {
          id: 'limits',
          title: 'De grenzen van flex',
          teach: [
            'De grenzen. Flex werkt alleen als de flexibele partij echt reageert; het vraagt om voorspellen en meten, en wordt lastiger als de piek langer wordt: warmtepompen maken van korte pieken lange winteravonden. Het koopt tijd; het vervangt zelden verzwaring (de les over de waarde van uitstel rekent dat door).\n\nExperts discussiëren of vergoedingen voor flex de juiste klanten belonen of alleen wie toevallig in een congestiegebied zit. Vraag: “Hoeveel uur per jaar zit deze streng boven zijn grens, en groeit dat?”',
          ],
          why: [
            'Flex verschuift het gebruik, maar hoeveel ruimte het vrijmaakt hangt af van of klanten echt reageren en hoe lang. Wordt de piek langer, dan moet een warmtepomp of koelhuis langer wachten dan zijn buffer toelaat.',
          ],
          simpler: [
            'Een thermoskan houdt koffie een tijd warm, maar niet onbeperkt. Duurt het langer, dan koelt de koffie toch af. Zo reikt flex alleen zo ver als de buffer van de klant; wordt de piek langer, dan houdt de besparing op en blijft een zwaardere kabel nodig.',
          ],
          example: {
            kind: 'worked',
            text: 'Een streng kan 6 MW aan. De piek is 5,8 MW, op werkdagen in de winter van 17:00 tot 20:00; buiten dat venster komt hij nooit boven de 4,2 MW. Een koelhuis vraagt 1,5 MW aan en kan ’s middags voorkoelen en de compressoren drie uur uitzetten.\n\nVast past het niet: samen komt het op 7,3 MW, ruim boven de 6. Met een tijdsafhankelijk contract dat 17:00 tot 20:00 uitsluit wel: in de piek voegt het koelhuis niks toe, en daarbuiten komt de streng op hooguit 5,7 MW. Daarna: checken of het koelhuis echt drie uur op temperatuur blijft, afspreken hoe je meet, en rekening houden met een venster dat met warmtepompen kan oprekken naar 16:00 tot 21:00.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “We kunnen ze morgen aansluiten als ze een tijdsafhankelijk contract tekenen en tussen vijf en acht van het net af blijven.”',
      recall: [
        {
          q: 'Twee even grote zonneparken zitten aan één kabel. Park A mag nooit meer dan 70% leveren. Park B mag alles leveren, maar krijgt betaald om te minderen als de netbeheerder erom vraagt. Het is zonnig en de kabel heeft ruimte. Wat gebeurt er?',
          options: ['Beide leveren alles, want de kabel heeft toch ruimte', 'Beide leveren 70%, want zo is het afgesproken', 'A levert alles, en B wacht tot erom wordt gevraagd', 'B levert alles, en A blijft op 70% steken'],
          answer: 'B levert alles, en A blijft op 70% steken',
          hint: 'Bedenk wanneer elk van de twee regelingen effect heeft.',
          why: 'De grens van A zit vast in zijn aansluiting en geldt ook als het rustig is. B hoeft pas minder te doen als de kabel te vol dreigt te raken. Afspreken op verzoek verspilt dus minder zonnestroom, maar dan moet er wel iemand opletten en betalen.',
        },
        {
          lintOk: 'Capaciteitskaarten zijn ook een gezamenlijk product van de netbeheerders; ze worden met GOPACS verward.',
          q: 'De Nederlandse netbeheerders hebben samen een handelsplatform, GOPACS. Waarvoor gebruiken ze dat vooral?',
          hint: 'Voor welk probleem heeft een netbeheerder hulp van bedrijven nodig?',
          options: ['Om op een kaart te tonen waar het net vol is', 'Om rekeningen te sturen aan nieuwe klanten', 'Om bedrijven te betalen die een vol gebied helpen', 'Om graafwerk van netbeheerders op elkaar af te stemmen'],
          answer: 'Om bedrijven te betalen die een vol gebied helpen',
          why: 'Is het ergens morgenavond te druk, dan zet de netbeheerder daar een vraag uit. Een bedrijf in dat gebied gebruikt dan minder, en een bedrijf ergens anders evenveel meer. Zo blijft in heel Nederland het verbruik gelijk aan wat er wordt opgewekt.',
        },
        {
          q: 'Een netbeheerder zegt dat een kabel vol is. Toch kunnen er veel nieuwe klanten bij als een paar bedrijven af en toe minder stroom gebruiken. Hoe kan dat?',
          options: ['De kabel is maar zelden echt helemaal vol', 'Flexibele klanten betalen een hoger tarief', 'Flexibiliteit verlaagt de spanning in het net', 'TenneT neemt de piek dan over'],
          answer: 'De kabel is maar zelden echt helemaal vol',
          why: 'De drukste uren bepalen of een kabel vol heet. Gebruiken bedrijven juist dan minder, dan komt er in alle andere uren ruimte vrij die er al was, maar die niemand mocht gebruiken.',
        },
        {
          q: 'Een netbeheerder legt geen dikkere kabel, omdat een fabriek belooft op drukke avonden minder stroom te gebruiken. Wat kan er het makkelijkst misgaan?',
          options: ['De fabriek heeft voor de afspraak een zwaardere aansluiting nodig', 'De fabriek mindert niet, juist op de avond dat het nodig is', 'De fabriek mindert, en daardoor klopt de landelijke balans niet', 'De kabel mag door de afspraak later niet meer worden vervangen'],
          answer: 'De fabriek mindert niet, juist op de avond dat het nodig is',
          why: 'Een kabel werkt altijd; een belofte moet elke keer worden nagekomen. Heeft de fabriek die avond een spoedorder, dan raakt de kabel alsnog overbelast. Daarom meet de netbeheerder mee, en heeft hij iets achter de hand voor als het niet lukt.',
        },
        {
          q: 'Een bedrijf kan op drie manieren met de netbeheerder afspreken om de drukke uren te mijden. Wat houdt elk contract in?',
          kind: 'match',
          pairs: [
            ['Tijdsafhankelijk contract', 'Op vaste uren, zoals de avond, heb je geen recht op stroom'],
            ['Capaciteitsbeperkingscontract (CBC)', 'Je krijgt geld om op verzoek onder een grens te blijven'],
            ['Capaciteitssturingscontract (CSC)', 'Je krijgt geld om op verzoek minder te gebruiken, of juist meer'],
          ],
          why: 'Bij het eerste weet je vooraf welke uren het zijn. Bij de andere twee geeft de netbeheerder een seintje als het nodig is: de afroep. Het derde kan twee kanten op, en dat is handig bij veel zon: dan wil je dat iemand juist stroom gebruikt.',
        },
        {
          q: 'In één gebied is het stroomnet vanavond te vol. De netbeheerder lost dat op met een ruil tussen twee bedrijven. Wat hoort bij die ruil? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het gebied wordt een paar uur losgemaakt van de rest', 'Een bedrijf in het gebied gebruikt vanavond minder stroom', 'Een bedrijf buiten het gebied gebruikt evenveel meer', 'In heel Nederland blijft het totale verbruik gelijk'],
          answers: ['Een bedrijf in het gebied gebruikt vanavond minder stroom', 'Een bedrijf buiten het gebied gebruikt evenveel meer', 'In heel Nederland blijft het totale verbruik gelijk'],
          why: 'Zou alleen het bedrijf in het volle gebied minderen, dan was er landelijk stroom over. Daarom hoort er altijd een tegenbeweging bij, op een plek waar het net wel ruimte heeft. Vaktaal voor deze ruil is redispatch.',
        },
      ],
      practice: [
        {
          q: 'Morgen om zes uur wordt een stroomkabel waarschijnlijk te vol. Sommige bedrijven krijgen geld als ze dan minder gebruiken. In welke volgorde verloopt dat?',
          kind: 'order',
          items: [
            'De netbeheerder voorspelt de piek een dag vooruit',
            'Hij roept de bedrijven met zo’n contract op',
            'De bedrijven beperken hun gebruik of invoeding',
            'Hij controleert met meetdata of ze hebben geleverd',
          ],
          why: 'De oproep kan pas als je weet wanneer het vol wordt, en klanten hebben tijd nodig om hun gebruik te verschuiven. De meting komt achteraf: zonder controle weet je niet of de kabel de volgende keer echt ontlast wordt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om congestieonderzoeken te versnellen. Een onderzoek duurt gemiddeld 9 maanden. De planners zeggen dat het rekenwerk 3 weken kost; de rest is data ophalen bij klanten over hoe flexibel ze zijn.',
        ask: 'Wat vraag je om uit te zoeken waar die 9 maanden blijven?',
        model: 'Ik zou vragen om één recent onderzoek stap voor stap met me door te lopen: wanneer is elke klant gevraagd, wanneer kwam het antwoord, en hoe vaak was er een tweede ronde nodig? Als wachten op klanten het grootste deel is, zou ik een standaard flexvragenlijst vooraf testen met een vaste deadline, en een standaard contractaanbod als ze niet reageren.',
        rubric: [
          'Loopt één echt onderzoek stap voor stap door in plaats van gemiddelden',
          'Scheidt rekentijd van wachten op klanten',
          'Stelt een concrete verandering voor, zoals een standaard vragenlijst of deadline',
        ],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit waarom een tijdsafhankelijk contract hem jaren eerder aangesloten kan krijgen.',
      terms: [
        { term: 'Congestiemanagement', def: 'Afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit, zodat er meer klanten op een vol net passen.' },
        { term: 'GOPACS', def: 'Het gezamenlijke platform van de Nederlandse netbeheerders om flexibiliteit tegen congestie in te kopen, vooral als redispatch.' },
        { term: 'Redispatch', def: 'Productie of verbruik verschuiven van binnen een congestiegebied naar erbuiten.' },
        { term: 'Terugregelen', def: 'De invoeding of afname van een klant beperken op momenten dat het net vol zit.' },
        { term: 'Tijdsafhankelijk contract', def: 'Capaciteit die alleen buiten bepaalde uren of voor een deel van het jaar gegarandeerd is.' },
        { term: 'Capaciteitsbeperkingscontract', def: 'CBC: een klant krijgt betaald om onder een afgesproken grens te blijven als de netbeheerder erom vraagt; verruimd door het CSC.' },
      ],
    },
    {
      id: 'eng.gridplanning.storage',
      gist: 'Een batterij verschuift energie in de tijd: MW is vermogen, MWh is energie, en hij helpt vooral als hij op het lokale knelpunt stuurt.',
      film: 'eng.gridplanning.storage',
      title: 'Batterijen in het net',
      pre: [
        {
          q: 'In een gebied waar het stroomnet vol is, komt een grote batterij. De eigenaar koopt stroom als die goedkoop is en verkoopt als die duur is. Wordt het net daar rustiger van?',
          options: ['Ja, want een batterij haalt de drukte weg', 'Ja, als de batterij maar groot genoeg is', 'Nee, want batterijen kunnen een net niet helpen', 'Niet vanzelf: hij kan net op een druk uur gaan laden'],
          answer: 'Niet vanzelf: hij kan net op een druk uur gaan laden',
          why: 'De prijs volgt heel Nederland, de drukte alleen dit gebied. Is stroom landelijk goedkoop terwijl het hier al vol is, dan maakt de batterij het erger. Met een afspraak over de drukke uren kan hij wél helpen.',
        },
      ],
      parts: [
        {
          id: 'units',
          title: 'MW is vermogen, MWh is energie',
          teach: [
            'Een batterij verschuift energie in de tijd: nu laden, later ontladen. Hij heeft twee getallen. MW is zijn vermogen (power): hoe snel hij kan laden of ontladen. MWh is zijn energie: hoeveel erin past. Een batterij van 10 MW / 20 MWh levert 2 uur lang 10 MW.\n\nDe meeste netbatterijen houden 1 tot 4 uur vol. Om een avondpiek van 4 uur op te vangen heb je genoeg MWh nodig, niet alleen MW.',
          ],
          why: [
            'Een batterij heeft een maximale snelheid waarmee stroom erin of eruit kan (MW) en een inhoud (MWh). Hoe lang hij levert is die inhoud gedeeld door de snelheid, dus voor een lange piek heb je inhoud nodig, niet alleen vermogen.',
          ],
          simpler: [
            'Een melkfles heeft een schenktuit en een inhoud. De tuit bepaalt hoe snel je inschenkt, de inhoud hoe lang je kunt blijven schenken. Een fles met een wijde tuit maar weinig melk is snel leeg. Zo bepaalt het vermogen de snelheid, de energie de duur.',
          ],
          film: true,
          ask: ['r0', 'r1'],
        },
        {
          id: 'helps',
          title: 'Waar een batterij helpt',
          teach: [
            'Waar het helpt: achter het knelpunt geplaatst en gestuurd op het lokale probleem. In een gebied vol zon laadt hij ’s middags en loopt hij ’s avonds leeg.\n\nPeak shaving is de hoogste pieken van een aansluiting aftoppen. Een batterij achter de meter, aan de kant van de klant, kan de afnamepiek van een fabriek aftoppen, zodat het bedrijf met een kleinere aansluiting toe kan. Bij een druk LS-station kan een kleine batterij een trafowissel een paar jaar uitstellen.',
          ],
          why: [
            'Een batterij verlicht het knelpunt alleen als hij erachter staat en geladen is voor de piek. Laadt hij als het lokaal druk is, of ontlaadt hij waar de kabel al leeg is, dan maakt hij het erger.',
          ],
          simpler: [
            'Een blusemmer staat het best bij het vuur dat je wilt doven, niet bij de kraan. Zo helpt een batterij het meest als hij achter het knelpunt staat en laadt en ontlaadt als het lokaal nodig is. Dan kan hij een grote aansluiting zelfs kleiner houden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'worse',
          title: 'Waar het erger wordt',
          teach: [
            'Waar het erger wordt. Een batterij die handelt op de day-aheadmarkt, waar vandaag de prijs voor elk uur of kwartier van morgen wordt bepaald, reageert op landelijke prijzen, niet op jouw streng. Prijzen zakken als het hele land veel wind heeft, en dat kan precies jouw lokale avondpiek zijn, dus hij laadt op het slechtste moment.\n\nEen batterij vraagt ook zowel afname- als invoedingscapaciteit, en veel batterijen die op dezelfde prijs reageren, maken samen nieuwe pieken.',
          ],
          why: [
            'Een marktprijs weerspiegelt het hele land, niet jouw kabel. Zakt de prijs doordat het overal waait, dan laden alle batterijen op hetzelfde moment, ook als jouw streng al druk is. Gelijkgerichte reacties maken zo nieuwe pieken.',
          ],
          simpler: [
            'Als een supermarkt een aanbieding heeft, komen alle klanten tegelijk, ook als het in jouw straat al druk is. Zo reageert een batterij op een landelijke prijs en niet op de lokale kabel, en veel batterijen samen maken een nieuwe piek.',
          ],
          ask: ['r2'],
        },
        {
          id: 'contracts',
          title: 'Contracten voor batterijen',
          teach: [
            'Hoe netbeheerders ermee omgaan. Batterijen krijgen vaak non-firm of tijdsgebonden contracten aangeboden. Een tijdsduurgebonden transportrecht garandeert transport in minstens 85% van de uren van een jaar; het komt voort uit het ATR85-voorstel van TenneT, en de ACM maakte er een standaardproduct van op het net van TenneT, sinds april 2025 in de code. In de overige 15%, tot zo’n 1.300 uur, mag de netbeheerder beperken, minstens een dag van tevoren aangekondigd.\n\nEen aansluiting delen met een zonnepark werkt goed: de batterij vult het gat dat het park laat.',
          ],
          why: [
            'Een gegarandeerd transportrecht vraagt reserve voor elk uur van het jaar. Mag de beheerder in een klein deel van de uren beperken, dan hoeft hij minder te bouwen en krijgt de batterij toch het grootste deel van het jaar toegang.',
          ],
          simpler: [
            'Een kabelbaan rijdt op bijna alle dagen, maar sluit bij storm. Wie een kaartje heeft, komt bijna altijd boven. Zo krijgt een batterij een recht op transport in het grootste deel van de uren, en mag de beheerder in de overige uren beperken, mits van tevoren gemeld.',
          ],
          ask: ['r3'],
        },
        {
          id: 'control',
          title: 'Wie stuurt de batterij?',
          teach: [
            'Experts discussiëren over wie batterijen moet sturen. De Europese Elektriciteitsrichtlijn (2019/944) verbiedt netbeheerders om zelf batterijen te bezitten of te bedrijven, op een paar smalle uitzonderingen na, dus sturen ze via contracten en prijzen.\n\nValkuil: een contract dat de batterij in de verkeerde uren beperkt, omdat de lokale piek is verschoven. De vraag die het scherp maakt: “Wie bepaalt in het piekuur wat de batterij doet: het net of de markt?”',
          ],
          why: [
            'Wie een batterij bezit, kiest wanneer hij laadt en ontlaadt. Een netbeheerder die zelf handelt, verstoort een markt waar hij ook de regels maakt; daarom sturen ze via contracten en prijzen, en beslist de eigenaar in het piekuur.',
          ],
          simpler: [
            'Een scheidsrechter die ook meespeelt, is geen eerlijke scheidsrechter. Zo mag een netbeheerder niet zelf batterijen bezitten of bedrijven, anders speelt de beheerder mee in de markt die moet worden bewaakt. Sturen kan alleen met regels en prijzen, en de eigenaar beslist.',
          ],
          example: {
            kind: 'faded',
            text: 'Een LS-station in een dorp heeft een trafo van 400 kVA. Op werkdagen in de winter is de piek 460 kVA, van 17:00 tot 20:00: 60 kW te veel gedurende 3 uur, dus 180 kWh.\n\nEen lokale energiecoöperatie stelt een buurtbatterij van 150 kW / 300 kWh voor, en wil geld verdienen door op de day-aheadmarkt te handelen. De piek groeit met zo’n 20 kVA per jaar, en het piekvenster blijft 3 uur. Neem aan dat kVA en kW hier ongeveer gelijk zijn. Over 2 jaar is de overbelasting 100 kW, drie uur lang: 300 kWh, alles wat de batterij bevat. Over 3 jaar is het 120 kW: 360 kWh.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De batterij heeft het vermogen (150 kW) en de energie (300 kWh), dus technisch past het, maar alleen als hij om 17:00 op een winterdag vol is, als er weinig zon is. Hij moet dus ’s nachts of vroeg in de middag laden. En hij mag tussen 17:00 en 20:00 niet handelen: zet dat venster in de afspraak met de coöperatie.\n\nDe groei maakt hem na zo’n 2 jaar te klein: hij koopt dus tijd, daarna gaat de trafo alsnog naar 630 kVA.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Een batterij helpt als wij hem om vijf uur kunnen sturen. Jaagt hij op prijzen, dan is het gewoon weer een grote aansluiting.”',
      recall: [
        {
          q: 'Een kabel is vanavond een half uur lang 5 MW te zwaar belast. Er staat een batterij die maar 2 MW tegelijk kan leveren, maar dat wel tien uur volhoudt. Is dat genoeg?',
          options: ['Ja, want hij kan zijn stroom voor tien uur ook in een half uur leveren', 'Ja, want een half uur is kort en er zit ruim genoeg stroom in', 'Nee, want de kabel is 5 MW te vol, en hij haalt er maar 2 af', 'Nee, want een batterij reageert te traag op een piek van een half uur'],
          answer: 'Nee, want de kabel is 5 MW te vol, en hij haalt er maar 2 af',
          hint: 'De batterij heeft twee grenzen: hoeveel erin zit, en hoe snel het eruit kan.',
          why: 'Denk aan een grote emmer met een klein kraantje. Er zit genoeg in, maar het komt er niet sneller uit. MW is de grootte van het kraantje, MWh de grootte van de emmer. Je hebt allebei nodig: snel genoeg, en lang genoeg.',
        },
        {
          q: 'Een kabel is elke winteravond vier uur lang te vol. De netbeheerder zoekt een batterij om dat op te vangen. Waar moet hij vooral op letten?',
          options: ['Of de batterij het vier uur volhoudt, en niet alleen of hij sterk genoeg is', 'Of de batterij zo klein mogelijk is, zodat hij weinig kost', 'Of de batterij sterk genoeg is, want de duur komt dan vanzelf goed', 'Of de batterij ook stroom kan verhandelen als de prijs hoog is'],
          answer: 'Of de batterij het vier uur volhoudt, en niet alleen of hij sterk genoeg is',
          why: 'Veel batterijen zijn sterk genoeg, maar na twee uur leeg. Dan is de kabel de laatste twee uur alsnog te vol. Sterkte lees je af in MW, hoeveel erin past in MWh. Voor een lange piek is dat laatste vaak het probleem.',
        },
        {
          q: 'Vier batterijen staan in een gebied waar het stroomnet ’s avonds vol is. Welke maakt de drukte het makkelijkst erger?',
          options: ['De batterij die een kabel deelt met een zonnepark', 'De batterij die doet wat de netbeheerder vraagt', 'De batterij die een fabriek helpt om minder te pieken', 'De batterij die vooral op de stroomprijs let'],
          answer: 'De batterij die vooral op de stroomprijs let',
          why: 'De stroomprijs is landelijk. Die kan laag zijn omdat het op zee hard waait, terwijl het net hier al vol zit. Dan gaat deze batterij juist laden en komt er drukte bij. De andere drie letten op wat er hier op de kabel gebeurt.',
        },
        {
          q: 'Het net is vol, maar een batterij-eigenaar mag toch aansluiten. In het contract staat dat hij 85% van de uren in het jaar zeker stroom mag afnemen en leveren. Wat merkt hij daarvan?',
          options: ['Hij mag hooguit 85% van zijn vermogen gebruiken', 'Hij krijgt soms te horen dat hij de volgende dag niet mag', 'Hij mag in de winter niet, want dan is het net het drukst', 'Hij moet stoppen zodra zijn uren voor dat jaar op zijn'],
          answer: 'Hij krijgt soms te horen dat hij de volgende dag niet mag',
          why: 'De 85% gaat over uren, niet over vermogen. In de andere 15%, tot zo’n 1.300 uur per jaar, mag de netbeheerder hem beperken als het net druk is, minstens een dag vooraf aangekondigd. Een hele winter past daar niet in: dat is een kwart van het jaar. In ruil wacht de eigenaar geen jaren op een plek.',
        },
        {
          q: 'Een netbeheerder kijkt wanneer een batterij een vol stroomnet echt helpt. In welke gevallen is dat zo? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij laadt vol om zeven uur ’s avonds, als iedereen kookt', 'Hij levert een fabriek stroom op het moment dat die piekt', 'Hij laadt ’s middags met zonnestroom en geeft die ’s avonds terug', 'Hij laadt en ontlaadt als de landelijke prijs daar gunstig voor is', 'Hij helpt een wijk een paar jaar, tot er een grotere transformator komt'],
          answers: ['Hij levert een fabriek stroom op het moment dat die piekt', 'Hij laadt ’s middags met zonnestroom en geeft die ’s avonds terug', 'Hij helpt een wijk een paar jaar, tot er een grotere transformator komt'],
          why: 'Een batterij helpt als hij laadt op rustige uren en levert op drukke, op die ene plek. Laden terwijl iedereen kookt maakt het erger. En de landelijke prijs weet niets van deze wijk, dus dan is het maar net wat er gebeurt.',
        },
        {
          q: 'Een netbeheerder wil zelf een batterij kopen om een vol gebied te helpen. Dat mag in Europa bijna nooit. Hoe lost hij het dan meestal op?',
          options: ['Hij betaalt de eigenaar van een batterij om op drukke uren te helpen', 'Hij vraagt de gemeente om de batterij te kopen en te bedienen', 'Hij wacht, want batterijen zijn nog te duur om iets op te leveren', 'Hij legt een kabel, want een batterij helpt niet tegen te veel zon'],
          answer: 'Hij betaalt de eigenaar van een batterij om op drukke uren te helpen',
          why: 'Een netbeheerder is de enige in zijn gebied en mag daarom niet zelf handelen in stroom; dat zou oneerlijk zijn tegenover andere bedrijven. Met een contract kan hij toch afspreken wat een batterij op drukke uren doet. Op de regel bestaan maar een paar uitzonderingen.',
        },
      ],
      practice: [
        {
          q: 'Een netstation (transformatorhuisje) in een wijk is op winteravonden te zwaar belast. Iemand stelt een buurtbatterij voor. Zet op volgorde hoe je uitzoekt of dat een goed idee is.',
          kind: 'order',
          items: [
            'Meten hoeveel het te veel is, en hoeveel uur per avond',
            'Nagaan of de batterij dat aankan, en het zo lang volhoudt',
            'Uitrekenen hoeveel jaar dat goed gaat als er warmtepompen bij komen',
          ],
          why: 'Zonder de eerste stap weet je niet welke batterij je nodig hebt. En past hij vandaag, dan is de vraag of hij over drie jaar nog past. Zo niet, dan is het uitstel, en dat kan nog steeds de moeite waard zijn.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. Een manager zegt in een overleg: “Batterijen zijn de oplossing voor congestie, laten we gewoon elke batterij aansluiten die erom vraagt.” Netplanning kijkt ongemakkelijk.',
        ask: 'Wat vraag je om de discussie concreet te maken?',
        model: 'Ik zou vragen: wie stuurt de batterijen in de wachtrij in het lokale piekuur, het net of de markt? Dan: in welke van onze congestiegebieden is het probleem afname en waar invoeding, want daar helpt een batterij heel verschillend. En kunnen we batterijen eerst aansluiten waar ze een contract tekenen dat ze buiten de piekuren houdt?',
        rubric: [
          'Vraagt wie de batterij stuurt in het piekuur',
          'Maakt onderscheid tussen afname- en invoedingscongestie',
          'Koppelt sneller aansluiten aan contractvoorwaarden voor de piekuren',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit wanneer een batterij het net helpt en wanneer hij congestie erger maakt.',
      terms: [
        { term: 'MW', def: 'Vermogen, in megawatt: bij een batterij hoe snel hij kan laden of ontladen.' },
        { term: 'MWh', def: 'Energie, in megawattuur: bij een batterij hoeveel erin past; MWh / MW geeft de uren op vol vermogen.' },
        { term: 'Peak shaving', def: 'Met een batterij of flexibele belasting de hoogste pieken van een aansluiting aftoppen.' },
        { term: 'Achter de meter', def: 'Aan de kant van de klant van de aansluiting, zodat het verlaagt wat het net ziet.' },
        { term: 'Day-aheadmarkt', def: 'De markt waar vandaag de prijs voor elk uur of kwartier van morgen wordt bepaald.' },
        { term: 'Tijdsduurgebonden transportrecht', def: 'Contract waarin transport maar een deel van de tijd gegarandeerd is: minstens 85% van de uren van een jaar.' },
      ],
    },
    {
      id: 'eng.gridplanning.deferral',
      gist: 'Flex verschuift de datum van verzwaren; dat loont tot het omslagjaar, waarin flex per jaar meer kost dan het uitstel oplevert.',
      title: 'Flex of verzwaren: de waarde van uitstel',
      pre: [
        {
          q: 'Een kabelverzwaring van € 6 miljoen kan drie jaar wachten, als klanten tegen betaling op drukke uren minder gebruiken (flexcontracten). Wat is de belangrijkste winst van dat uitstel?',
          options: ['De verzwaring blijkt daarna niet meer nodig te zijn, ook niet op termijn', 'De ACM betaalt de flexkosten achteraf grotendeels aan je terug', 'Je hoeft niets achter de hand te hebben als klanten niet minderen', 'Het geld wordt later uitgegeven, en dat scheelt rente'],
          answer: 'Het geld wordt later uitgegeven, en dat scheelt rente',
          why: 'Over € 6 miljoen betaal je elk jaar rente. Drie jaar later lenen scheelt dus drie jaar rente. De kabel komt er meestal wel, en intussen betaal je de klanten die minder gebruiken. Uitstel loont zolang die betalingen lager zijn dan de rente.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'De waarde van uitstel',
          teach: [
            'Flex vervangt verzwaring zelden; het verschuift de datum. De winst is de waarde van uitstel (deferral value): een investering die later komt, kost vandaag minder. Bij een discontovoet van 4% (de rente waarmee je terugrekent): €5 miljoen drie jaar uitstellen bij 4% scheelt zo’n €0,56 miljoen.\n\nVuistregel per jaar: investering maal discontovoet. €8 miljoen een jaar later bij 4% scheelt zo’n €320.000.',
          ],
          why: [
            'Geld dat je later uitgeeft, kun je tot die tijd laten renderen, dus een uitgestelde investering kost nu minder. Hoe groter het bedrag en hoe hoger de discontovoet, hoe meer uitstel waard is.',
          ],
          simpler: [
            'Je spaart voor een nieuwe laptop. Koop je die later in plaats van nu, dan blijft het bedrag langer op je rekening staan en groeit het. Zo is uitstel van een investering geld waard: wat je later uitgeeft, kost je vandaag minder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cost',
          model: { id: 'eng.gridplanning.deferral.cost', after: 0 },
          title: 'Wat flex kost',
          teach: [
            'Daartegenover staan de kosten van flex. Een beschikbaarheidsvergoeding (availability payment) betaalt een klant per kW per jaar om klaar te staan; een activeringsvergoeding (activation payment) betaalt per keer of per MWh dat hij echt schuift.\n\nOp een groeiend knelpunt groeien die kosten elk jaar: meer uren boven de grens en meer MW per uur, zoals de belastingduurkromme laat zien. Het omslagjaar (break-even year) is het jaar waarin flex per jaar meer kost dan het uitstel oplevert. Dan moet de verzwaring er staan.',
          ],
          why: [
            'Flex kost per uur dat de klant klaarstaat of schuift. Op een groeiend knelpunt nemen de uren boven de grens toe, en ook de MW per uur, dus de kosten stijgen elk jaar tot ze de winst van uitstel overtreffen.',
          ],
          simpler: [
            'Een oppas is goedkoop zolang je zelden weg bent. Ga je vaker en langer weg, dan loopt de rekening op. Zo wordt flex steeds duurder naarmate het knelpunt groeit, tot het meer kost dan het uitstel oplevert. Dan moet je bouwen.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'risk',
          title: 'Als de flex niet komt',
          teach: [
            'Het risico: flex die niet komt. Een klant die niet terugregelt, of een koude week waarin te weinig flex beschikbaar is. De planner heeft dan een vangnet nodig: een afschakelplan, omschakelen, of een mobiele trafo.\n\nEn flex vraagt werk: contracten, metingen, een congestiedienstverlener (CSP) en een bedrijfsvoeringscentrum dat elke dag voorspelt en afroept. Die kosten horen ook in de som.',
          ],
          why: [
            'Flex is een afspraak, geen apparaat: levert de klant niet, dan is de ruimte er niet. Daarom heeft de planner een vangnet nodig dat los van de afspraak werkt, en moet de organisatie voorspellen, afroepen en controleren.',
          ],
          simpler: [
            'Een parachutist heeft een reserveparachute voor als de hoofdparachute niet opengaat. Zo heeft de planner een vangnet nodig voor als de flex niet komt: omschakelen, afschakelen of een mobiele trafo. En ook de hoofdparachute vraagt onderhoud: contracten, metingen en sturen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'regulation',
          title: 'De regulering speelt mee',
          teach: [
            'De regulering speelt mee. Onder kostengebaseerde regulering, 2027–2031, krijgen netbeheerders efficiënte kosten terug, of het nu investeringen of flexcontracten zijn.\n\nDe ACM schreef in april 2026 dat slimmer benutten de investeringsbehoefte kan verkleinen en dat netbeheerders dat nog te weinig meenemen. Experts discussiëren of flex bij netbeheerders genoeg gewicht krijgt naast de vertrouwde verzwaring.',
          ],
          why: [
            'Een netbeheerder kiest wat hij terugkrijgt. Betaalt de regulering efficiënte kosten van flexcontracten even goed als van kabels, dan is er geen financiële reden om verzwaring te verkiezen. Verschilt dat, dan trekt het geld de keuze.',
          ],
          simpler: [
            'Krijg je onkosten alleen vergoed als je een nieuwe machine koopt, dan koop je een nieuwe machine, ook als repareren volstaat. Zo bepaalt de vergoedingsregel wat een netbeheerder kiest. Wordt flex even goed vergoed als bouwen, dan is er geen prikkel om alleen te bouwen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'start',
          title: 'Op tijd beginnen met bouwen',
          teach: [
            'Valkuil: flex als vaste oplossing presenteren terwijl de piek elk jaar groeit, en de verzwaring te laat starten. Bij 5 tot 10 jaar doorlooptijd voor een station moet de bouw beginnen lang voordat het omslagjaar er is.\n\nEen scherpe vraag: “In welk jaar is flex duurder dan bouwen, wanneer moeten we dus starten, en wat doen we als de flex niet komt?”',
          ],
          why: [
            'Flex wordt duurder naarmate het knelpunt groeit, terwijl een station jaren bouwtijd heeft. Wacht je tot flex te duur wordt, dan duurt de bouw nog jaren en moet je die tijd met nog duurdere flex of zonder capaciteit overbruggen.',
          ],
          simpler: [
            'Een pleister helpt een tijd bij een slepende blessure, maar een operatie heeft een lange wachtlijst. Wacht je tot de pleister niet meer werkt, dan wacht je daarna nog lang. Zo moet de verzwaring starten lang voordat flex te duur wordt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verzwaring van €8 miljoen kan dit jaar starten. Met flexcontracten kan het knelpunt een tijd overbrugd worden; een jaar uitstel levert zo’n €320.000 op. Geschatte flexkosten: jaar 1 €150.000, jaar 2 €250.000, jaar 3 €400.000, jaar 4 €650.000, omdat de uren boven de grens snel groeien. Discontovoet 4%. Twee jaar uitstel scheelt zo’n €0,60 miljoen, de flex kost daarover contant zo’n €0,38 miljoen: netto zo’n €0,23 miljoen winst.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Jaar 1 en jaar 2 kosten minder dan een jaar uitstel oplevert; jaar 3 kost meer. Omslag in jaar 3: de verzwaring moet dan klaar zijn.\n\nStart de voorbereiding nu, zodat de verzwaring in jaar 3 echt staat, en leg een vangnet vast voor als de flex niet komt.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Twee jaar flex is goedkoper dan nu bouwen. Maar in jaar drie moet die kabel erin liggen, dus we beginnen nu met voorbereiden.”',
      recall: [
        {
          q: 'Een nieuwe kabel van € 10 miljoen kan een jaar later worden gelegd. De netbeheerder betaalt 5% rente op geld dat hij leent. Hoeveel levert dat jaar uitstel ongeveer op?',
          options: ['€ 10 miljoen, want dat geef je dit jaar niet uit', '€ 500.000, want je leent dat bedrag een jaar later', '€ 50.000, want je spaart een halve procent van de kabel', 'Niets, want de kabel moet er volgend jaar toch komen'],
          answer: '€ 500.000, want je leent dat bedrag een jaar later',
          why: '5% van € 10 miljoen is € 500.000. De € 10 miljoen zelf bespaar je niet, want de kabel komt er alsnog. Met dit getal weet je ook hoeveel je klanten hooguit kunt betalen om dat jaar op drukke uren minder te gebruiken.',
        },
        {
          q: 'Een netbeheerder betaalt een koelhuis om op drukke avonden minder stroom te gebruiken, zodat een nieuwe kabel kan wachten. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Beschikbaarheidsvergoeding', 'Een vast bedrag per jaar, om klaar te staan'],
            ['Activeringsvergoeding', 'Een bedrag voor elke keer dat het koelhuis echt mindert'],
            ['Omslagjaar', 'Het jaar waarin deze vergoedingen meer kosten dan het uitstel oplevert'],
          ],
          why: 'Het koelhuis krijgt dus ook geld als er een zachte winter komt en niemand belt. Wordt het elk jaar drukker, dan belt de netbeheerder vaker en loopt de tweede post op. Op een dag is de kabel dan goedkoper.',
        },
        {
          q: 'Een netbeheerder stelt een zwaardere kabel uit. Dat bespaart € 50.000 per jaar. Wel betaalt hij klanten om bij drukte minder te gebruiken: € 20.000 dit jaar, daarna € 35.000 en € 55.000. Wat is je conclusie?',
          options: ['Over drie jaar samen is er meer bespaard dan betaald: ga door', 'In jaar drie is de kabel goedkoper: start de bouw ruim ervoor', 'Zolang genoeg klanten meedoen, blijft betalen goedkoper dan bouwen', 'Wacht tot de kabel vol zit: dan pas is bouwen goedkoper'],
          answer: 'In jaar drie is de kabel goedkoper: start de bouw ruim ervoor',
          why: 'In het derde jaar kost uitstel meer dan het bespaart. Dat je in de eerste jaren iets overhield, verandert daar niets aan: elk jaar langer wachten kost dan geld. Bouwen duurt jaren, dus begin op tijd. Hoe vol de kabel is, zegt niets over wat goedkoper is.',
        },
        {
          q: 'Een netbeheerder betaalt klanten om op drukke avonden minder stroom te gebruiken. Het bedrag per keer ligt vijf jaar vast. Er komen steeds meer warmtepompen in de wijk. Waarom stijgt de rekening toch ieder jaar?',
          options: ['Het is vaker en langer te druk, dus hij roept meer hulp in', 'De stroom zelf wordt duurder, dus de klanten rekenen dat door', 'De klanten leveren minder, dus hij moet anderen erbij zoeken', 'De kabel slijt sneller, dus hij moet hem vaker laten nakijken'],
          answer: 'Het is vaker en langer te druk, dus hij roept meer hulp in',
          why: 'Eerst ging het om tien avonden van een uur, daarna om veertig avonden van drie uur. Iedere keer wordt er iemand betaald, ook al is het bedrag per keer gelijk. Daarom is dit meestal een oplossing voor een paar jaar, en bereid je de nieuwe kabel alvast voor.',
        },
        {
          q: 'Een netbeheerder stelt een zwaardere kabel uit. In plaats daarvan gebruiken klanten op drukke uren minder stroom (flex). Wat zet je klaar voor als ze dat een keer niet doen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe berekening waarin de kabel later nodig is', 'Een plan voor wie er bij nood wordt afgeschakeld', 'Een route om stroom via andere kabels te leiden', 'Een plan waarin de zwaardere kabel is geschrapt', 'Een mobiele trafo om neer te zetten'],
          answers: ['Een plan voor wie er bij nood wordt afgeschakeld', 'Een route om stroom via andere kabels te leiden', 'Een mobiele trafo om neer te zetten'],
          why: 'Doet een klant niet mee in een koude week, dan moet je die dag iets kunnen doen: omschakelen, een mobiele trafo neerzetten of in nood afschakelen. Een andere berekening of een geschrapte kabel haalt die avond geen stroom van het net.',
        },
        {
          q: 'Een netbeheerder kan een kabel leggen, of klanten betalen om op drukke uren minder te gebruiken. Welke van de twee kosten mag hij van 2027 tot 2031 doorrekenen in zijn tarieven?',
          options: ['Vooral de kabel, en van de betalingen aan klanten de helft', 'Wel de kabel, maar niet de betalingen aan klanten', 'Allebei, zolang het geld verstandig is uitgegeven', 'Geen van beide, want dat moet uit de winst komen'],
          answer: 'Allebei, zolang het geld verstandig is uitgegeven',
          why: 'De toezichthouder kijkt of de kosten zinnig zijn, niet of er een kabel van komt. Zo hoeft de netbeheerder niet te bouwen alleen omdat hij dat geld terugkrijgt. Hij kan gewoon de goedkoopste oplossing kiezen die goed werkt.',
        },
      ],
      practice: [
        {
          q: 'Klanten betalen om op drukke uren minder stroom te gebruiken, is nu goedkoper dan een zwaardere kabel. Over drie jaar is het duurder, want de wijk groeit. Een kabel voorbereiden en leggen duurt drie jaar. Wat is de beste planning?',
          options: ['Over drie jaar met de kabel beginnen, als hij goedkoper is', 'Nu met betalen stoppen, en de kabel met spoed laten leggen', 'Volgend jaar opnieuw rekenen, als de groei duidelijker is', 'Nu de kabel voorbereiden, en klanten betalen tot hij er ligt'],
          answer: 'Nu de kabel voorbereiden, en klanten betalen tot hij er ligt',
          why: 'Begin je pas als de kabel goedkoper is, dan betaal je nog drie jaar de hoge rekening. Opnieuw rekenen is verstandig als de groei onzeker is, maar kost hier een jaar. Stoppen laat de kabel nu overbelast raken. Maak ook een noodplan voor als klanten een keer niet leveren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. Een regio heeft drie knelpunten met flexcontracten overbrugd en is daar trots op. Niemand heeft een datum waarop de verzwaringen alsnog moeten starten.',
        ask: 'Welke vragen stel je?',
        model: 'Ik zou per knelpunt vragen hoe de flexkosten en de uren boven de grens zich de komende jaren ontwikkelen, en in welk jaar flex duurder wordt dan bouwen. Dan zou ik terugrekenen met de doorlooptijd: wanneer moet de voorbereiding starten om op tijd te zijn? En ik zou vragen wat er gebeurt in een koude week als de flex niet komt, en wie dat vangnet regelt.',
        rubric: [
          'Vraagt naar het omslagjaar per knelpunt',
          'Rekent met de doorlooptijd terug naar een startdatum',
          'Vraagt naar een vangnet als de flex niet levert',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit waarom flex geld oplevert, maar de verzwaring niet overbodig maakt.',
      terms: [
        { term: 'Waarde van uitstel', def: 'Wat het oplevert om een investering later te doen: het geld wordt later uitgegeven en is vandaag minder waard.' },
        { term: 'Beschikbaarheidsvergoeding', def: 'Een vast bedrag per kW per jaar om flexibel vermogen klaar te houden.' },
        { term: 'Activeringsvergoeding', def: 'Een bedrag per keer of per MWh dat een klant echt zijn gebruik aanpast.' },
        { term: 'Omslagjaar', def: 'Het jaar waarin flex per jaar meer kost dan uitstellen van de verzwaring oplevert.' },
        { term: 'CSP', def: 'Congestion service provider: een partij die het flexibele vermogen van klanten bundelt en aanbiedt voor congestiemanagement.' },
      ],
    },
  ],
};

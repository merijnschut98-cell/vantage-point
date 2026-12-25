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
          q: 'Een straat heeft 100 huizen die op gas verwarmen. Elke aansluiting kan zo’n 17 kVA leveren, samen 1.700 kVA. Met welke piek voor de hele straat rekende een netplanner van oudsher?',
          options: ['Zo’n 100 tot 150 kVA, ver onder die 1.700', 'Zo’n 850 kVA: de helft, voor de zekerheid', 'Zo’n 1.700 kVA: alle aansluitingen samen', 'Zo’n 17 kVA: zo groot als één aansluiting'],
          answer: 'Zo’n 100 tot 150 kVA, ver onder die 1.700',
          why: 'Niet iedereen gebruikt tegelijk het meeste: de een kookt, de ander is niet thuis. Daarom rekende men van oudsher met 1 tot 1,5 kVA per woning, dus 100 tot 150 kVA voor 100 huizen.',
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
          q: 'Een planner telt een kantorenwijk en een woonwijk op één netstation bij elkaar. Waarom is de gezamenlijke piek lager dan de som van de twee losse pieken?',
          options: ['Kantoren verbruiken per vierkante meter veel minder dan woningen', 'Een netstation rekent met het gemiddelde in plaats van met de piek', 'De wijken pieken op verschillende momenten van de dag', 'Het gecontracteerd transportvermogen van beide wijken is verlaagd'],
          answer: 'De wijken pieken op verschillende momenten van de dag',
          why: 'Kantoren pieken overdag en woningen ’s avonds. Wat op hetzelfde moment optreedt is kleiner dan de som van de maxima.',
        },
        {
          q: 'In een wijk staat niet alles tegelijk aan; een factor zegt welk deel wel. Wat doet elk van deze op het drukste moment?',
          kind: 'match',
          pairs: [
            ['Warmtepompen op een koude avond', 'Bijna allemaal tegelijk: factor 0,8 tot 1'],
            ['Laadpalen van 11 kW zonder slim laden', 'Een deel tegelijk: factor 0,2 tot 0,3 in een straat'],
            ['Zonnepanelen op een zonnige middag', 'Leveren allemaal tegelijk terug'],
            ['Eén woning op het drukste moment', 'Piekt even op zo’n 5 tot 8 kVA'],
          ],
          why: 'Elke categorie heeft een eigen factor, dus planners rekenen per categorie: warmtepompen draaien bij kou bijna tegelijk, laadpalen verspreiden zich, zonnepanelen leveren op dezelfde zonnige middag.',
        },
        {
          lintOk: 'Minder verlies op MS is waar, maar verklaart de lagere piek per woning niet: de juiste zin bij de verkeerde vraag.',
          q: 'Waarom rekent een planner op een onderstation met een lagere piek per woning dan op een LS-kabel?',
          options: ['Onderstations hebben grotere transformatoren die korte pieken opvangen', 'Hoe groter de groep, hoe kleiner het deel dat tegelijk piekt', 'Op MS-niveau zijn er minder netverliezen', 'Woningen op een onderstation verbruiken minder'],
          answer: 'Hoe groter de groep, hoe kleiner het deel dat tegelijk piekt',
          why: 'In een grote groep middelen de pieken uit; de factor zakt met het aantal aansluitingen. Tenzij iedereen tegelijk hetzelfde doet. Na de strafschoppen Engeland tegen West-Duitsland in 1990 sprong de Britse vraag met 2.800 MW: ruim een miljoen waterkokers.',
        },
        {
          q: 'Een onderzoek meet 2,3 kW piek per volledig elektrische woning. Waarom rekent een planner toch met een hogere waarde?',
          options: ['Omdat meters in woningen bij pieken te laag aflezen', 'Omdat de planner op een koudere winter ontwerpt dan in de meetperiode', 'Omdat de piek per woning toeneemt als de groep groter wordt', 'Omdat de netbeheerder het verschil mag doorberekenen aan klanten'],
          answer: 'Omdat de planner op een koudere winter ontwerpt dan in de meetperiode',
          why: 'Een meting geldt voor het weer van de meetperiode; een planner ontwerpt voor een koudere winter, waarin meer warmtepompen tegelijk draaien.',
        },
        {
          q: 'Niet alle huizen in een straat gebruiken op hetzelfde moment veel stroom. Een netplanner rekent daarom met een gelijktijdigheidsfactor. Wat klopt er over die factor? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij is gelijk aan het aantal aansluitingen in de groep', 'Hij is de gezamenlijke piek gedeeld door de som van de losse pieken', 'Een factor boven 1 laat zien dat aansluitingen elkaar in de piek versterken', 'Een factor van 0,1 betekent dat de groep in de piek een tiende vraagt van wat de aansluitingen samen kunnen'],
          answers: ['Hij is de gezamenlijke piek gedeeld door de som van de losse pieken', 'Een factor van 0,1 betekent dat de groep in de piek een tiende vraagt van wat de aansluitingen samen kunnen'],
          why: 'De factor is de gezamenlijke piek gedeeld door de som van de losse pieken, dus hij ligt tussen 0 en 1. Bij 0,1 vraagt de groep een tiende van wat de aansluitingen samen kunnen.',
        },
        {
          q: 'Voor een oude wijk op gas weet een planner welk deel van alle aansluitingen tegelijk piekt. Hij gebruikt dezelfde factor voor een nieuwe wijk met warmtepompen. Wat is de beste reactie van een collega?',
          options: ['De oude factor laten staan en er een veiligheidsmarge op zetten', 'Het aantal woningen in de nieuwe wijk lager aannemen tot de som klopt', 'De wijk in de berekening als één grote aansluiting behandelen', 'Vragen met welke factor hij per soort apparaat en per netniveau rekent'],
          answer: 'Vragen met welke factor hij per soort apparaat en per netniveau rekent',
          why: 'Warmtepompen draaien op een koude avond bijna allemaal tegelijk, dus de oude factor is te laag. Een marge verbergt dat. Vraag je naar de factor per soort apparaat en per netniveau, dan zie je waar de berekening niet klopt.',
        },
      ],
      practice: [
        {
          q: 'Zet de groepen van de hoogste naar de laagste piek per woning.',
          kind: 'order',
          items: [
            'Eén woning, als oven, waterkoker en vaatwasser samen aanstaan',
            'Tien woningen samen',
            'Honderd woningen op een netstation',
          ],
          why: 'Hoe groter de groep, hoe lager de piek per woning: ongeveer 5 tot 8 kVA, dan 2 tot 3 kVA, dan 1 tot 1,5 kVA.',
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
            'Spanning. Stroom door de weerstand van een kabel kost onderweg spanning (voltage drop). Lange, zwaarbelaste strengen eindigen op een winteravond laag; straten vol zonnepanelen lopen op een zonnige middag op.\n\nBij de klant moet LS (laagspanning) binnen 230 V ±10% blijven, gemeten als gemiddelde over 10 minuten (EN 50160), dus 207 tot 253 V: dat is de spanningsband. Wordt de spanning te hoog, dan schakelen omvormers (inverters) van zonnepanelen zichzelf af. De planner verdeelt de band over het MS- en het LS-deel van het net.',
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
          q: 'Vlak naast een bestaande kabel komen over een lang stuk meerdere zwaar belaste kabels te liggen. De klanten op die kabel blijven dezelfde. Wat moet de netplanner verwachten voor de belasting ervan?',
          options: ['Die gaat omhoog, want de warme grond eromheen verlaagt de belastbaarheid', 'Die gaat omhoog, want de buurkabels duwen er extra stroom doorheen', 'Die blijft gelijk, want de belastbaarheid volgt uit doorsnede en grondsoort', 'Die blijft gelijk, want de klanten op die kabel vragen niet meer dan eerst'],
          answer: 'Die gaat omhoog, want de warme grond eromheen verlaagt de belastbaarheid',
          hint: 'Belasting vergelijkt de stroom met een grens. Wat bepaalt die grens bij een kabel?',
          why: 'Belasting is de stroom in % van wat de kabel mag dragen. Belaste kabels ernaast warmen de grond op, dus de kabel raakt zijn eigen warmte slechter kwijt en zijn belastbaarheid daalt. Dezelfde stroom is dan een groter deel.',
        },
        {
          q: 'Een nieuwe aansluiting van 3 MVA op een 10 kV-streng vraagt zo’n 173 A. Wat betekent dat voor een gangbare aluminium MS-kabel van 250 tot 300 A?',
          options: ['Het is weinig: nog geen kwart van wat de kabel continu kan dragen', 'Het is ruim meer dan de kabel kan dragen', 'Het is ruim de helft van wat de kabel continu kan dragen', 'Het is net te veel voor één kabel van 300 A'],
          answer: 'Het is ruim de helft van wat de kabel continu kan dragen',
          why: 'Zo’n 173 A is ruim de helft van 250 tot 300 A: één aansluiting neemt dan al een flink deel van de belastbaarheid van de streng.',
        },
        {
          q: 'Op een zonnige middag vallen de omvormers in een nieuwbouwwijk steeds uit. Wat is de meest waarschijnlijke oorzaak?',
          options: ['De trafo is overbelast door het verbruik in huis', 'De spanning in de straat komt te hoog', 'De LS-kabels in de straat zijn te dik uitgevoerd', 'Er is een storing in het onderstation'],
          answer: 'De spanning in de straat komt te hoog',
          why: 'Invoeding duwt de spanning omhoog; boven zo’n 253 V schakelen omvormers zichzelf af.',
        },
        {
          q: 'Een onderstation voedt een aantal kabelstrengen. Eén streng is overbelast, terwijl het onderstation zelf nog ruimte heeft. Hoe kan dat?',
          options: ['Het onderstation rekent met een ruimere grens dan de strengen', 'Strengen zijn zwaarder uitgevoerd dan de trafo’s', 'Kabels hebben, anders dan trafo’s, geen vaste grens', 'De strengen pieken niet allemaal op hetzelfde moment'],
          answer: 'De strengen pieken niet allemaal op hetzelfde moment',
          why: 'Het station draagt de som van alle strengen. Verbruik en opwek zijn ongelijk verdeeld; één streng kan vol zitten terwijl de rest veel ruimte heeft.',
        },
        {
          q: 'Een planner laat de computer uitrekenen hoe de stroom door het net loopt (een loadflow). Welke getallen krijgt hij daarna terug? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het aantal klanten op de streng', 'De belasting van een kabel of trafo, in % van wat die mag dragen', 'De kans dat de kabel of trafo volgend jaar uitvalt', 'De spanning op een punt in het net, in % van de nominale spanning'],
          answers: ['De belasting van een kabel of trafo, in % van wat die mag dragen', 'De spanning op een punt in het net, in % van de nominale spanning'],
          why: 'Een loadflow rekent met stroom en spanning, dus die twee krijg je terug. Zo ziet de planner of een kabel of trafo te vol raakt en of de spanning overal goed blijft. Klanten en uitvalkansen komen uit andere gegevens.',
        },
        {
          q: 'Een planner kijkt op meer dan één slecht moment naar een wijknet. Welk probleem speelt in elke situatie?',
          kind: 'match',
          pairs: [
            ['Winteravond met warmtepompen en laadpalen, weinig zon', 'Afnamecongestie: te veel stroom van het net'],
            ['Zonnige voorjaarsmiddag met weinig verbruik', 'Invoedingscongestie: te veel stroom op het net'],
            ['Lange streng vol zonnepanelen op een zonnige middag', 'De spanning aan het eind loopt op boven de band'],
          ],
          why: 'Hetzelfde net heeft twee slechtste momenten: de winteravondpiek voor afname en de zonnige voorjaarsmiddag voor invoeding, met op een lange streng ook nog de spanning.',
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
          q: 'Een onderstation piekte vorig jaar op 36 MVA en kan 45 MVA dragen. Aan nieuwe klanten is 6 MVA toegezegd die nog niet gebruikt wordt. Wat hoort in de prognose?',
          options: ['De meting, een verwacht deel van de toezegging en de groei', 'De gemeten 36 MVA van vorig jaar, want dat loopt er echt', 'De toezegging van 6 MVA, opgeteld bij de 45 MVA capaciteit', 'De meting plus de aanvragen uit de hele regio, voor de zekerheid'],
          answer: 'De meting, een verwacht deel van de toezegging en de groei',
          why: 'De gemeten 36 MVA is het begin. Klanten gaan hun toezegging grotendeels nog gebruiken, en bestaande klanten groeien ook. Laat je dat weg, dan lijkt er 9 MVA vrij die er straks niet is.',
        },
      ],
      parts: [
        {
          id: 'layers',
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
          q: 'Een planner bouwt de prognose van een station op in lagen, zoals de gemeten piek, de toezeggingen en de groei. Welke uitspraken daarover kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Autonome groei is de groei door klanten die nog moeten aansluiten', 'De gemeten piek staat vast, de scenariogroei is een verwachting', 'Toezeggingen tellen voor een deel mee, want niet elke klant gebruikt alles', 'Toezeggingen en scenariogroei worden het best samengevoegd tot één getal', 'Gescheiden lagen laten zien waar de prognose zeker is en waar niet', 'De gemeten piek wordt gecorrigeerd voor temperatuur en omschakelingen'],
          answers: ['De gemeten piek staat vast, de scenariogroei is een verwachting', 'Toezeggingen tellen voor een deel mee, want niet elke klant gebruikt alles', 'Gescheiden lagen laten zien waar de prognose zeker is en waar niet', 'De gemeten piek wordt gecorrigeerd voor temperatuur en omschakelingen'],
          why: 'De meting ligt vast, na correctie voor het weer en omschakelingen; de groei is een verwachting. Toezeggingen tellen via een realisatiefactor voor een deel mee. Autonome groei komt juist van bestaande klanten. Door de lagen apart te houden zie je waar de prognose onzeker is.',
        },
        {
          q: 'Volgens de prognose komt een station bij snelle groei in 2028 vol, en bij langzame groei in 2030. Wat zegt dat verschil de planner?',
          options: ['Dat hij de langzame groei mag negeren, omdat de snelle de veilige keuze is', 'Dat het jaar onzeker is, dus stappen die altijd nuttig zijn lonen extra', 'Dat het station in 2029 vol komt, het midden van de twee', 'Dat de gemeten piek van het station niet klopt en opnieuw bepaald moet worden'],
          answer: 'Dat het jaar onzeker is, dus stappen die altijd nuttig zijn lonen extra',
          why: 'Hoe verder de jaren uit elkaar liggen, hoe minder je weet wanneer het station vol is. Dan loont een stap die bij snelle én langzame groei nuttig is (no regret), zoals alvast een locatie kopen.',
        },
        {
          q: 'Een planner neemt alleen het hoge scenario als basis voor het plan. Wat is het grootste risico?',
          options: ['Dat de gemeten piek niet meer meetelt in de prognose', 'Dat het knelpunt later wordt voorspeld dan het komt', 'Overbouw: er wordt gebouwd voor vraag die misschien uitblijft', 'Dat klanten in de wachtrij hun plek verliezen'],
          answer: 'Overbouw: er wordt gebouwd voor vraag die misschien uitblijft',
          why: 'Het hoge scenario geeft de vroegste en grootste vraag; komt die niet, dan is er gebouwd voor vraag die uitblijft.',
        },
        {
          q: 'Een datacenter van 60 MW vraagt aansluiting aan op een station. Hoe neemt de planner dat op in de prognose?',
          options: ['Als extra procent autonome groei per jaar', 'Niet: grote klanten zitten al in de scenario’s', 'Verdeeld over tien jaar, zodat de groei vloeiend blijft', 'Als aparte stap in het jaar dat het aansluit'],
          answer: 'Als aparte stap in het jaar dat het aansluit',
          why: 'Een grote aanvraag geeft een sprong, geen geleidelijke groei; als percentage komt het knelpunt op het verkeerde jaar.',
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
          q: 'Een netbeheerder heeft klanten samen 8 MVA toegezegd op een station. Niemand weet hoeveel ze echt gaan gebruiken. Een planner voorspelt in welk jaar het station vol is. Hoe telt hij die 8 MVA het beste mee?',
          kind: 'best',
          options: ['De toezeggingen volledig meetellen, zodat het knelpunt niet te laat komt', 'De toezeggingen weglaten tot de klanten echt zijn aangesloten, en dan bijstellen', 'Een deel meetellen en tonen hoe het jaar verschuift als dat deel anders is', 'Het gemiddelde nemen van wat de buurstations aan toezeggingen gebruiken'],
          answer: 'Een deel meetellen en tonen hoe het jaar verschuift als dat deel anders is',
          close: 'De toezeggingen volledig meetellen, zodat het knelpunt niet te laat komt',
          why: 'Elk getal is hier een aanname. Reken je met een aandeel (de realisatiefactor) en laat je ook een ander zien, dan blijkt hoe sterk het jaar waarin het station vol is daarvan afhangt. Alles meetellen is goed als de contracten getekend zijn en de bouw al loopt.',
        },
        {
          q: 'Een planner voorspelt hoe vol een station wordt. Wat gaat er mis bij elke valkuil?',
          kind: 'match',
          pairs: [
            ['Laadpleinen in de wachtrij én in de scenariogroei', 'Dubbeltelling: de prognose valt te hoog uit'],
            ['Een zachte winter als basis', 'De piek wordt onderschat'],
            ['Alleen naar afname kijken', 'Invoeding kan eerder knellen'],
          ],
          why: 'Dubbeltelling verschuift het knelpunt naar te vroeg, een zachte winter en alleen kijken naar afname verbergen de echte piek.',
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
          q: 'Een planner rekent een LS-kabel door voor één moment: de koudste avond, alle warmtepompen aan, een vaste factor voor laadpalen. Wat mis je daarmee?',
          options: ['Niks: de piek op dat ene moment is het enige wat telt', 'De kosten van het kabelwerk per meter gegraven sleuf', 'Hoe vaak en hoe lang de grens overschreden wordt', 'De spanning bij de klant aan het eind van de kabel'],
          answer: 'Hoe vaak en hoe lang de grens overschreden wordt',
          why: 'Een momentopname geeft één getal; of het om 3 of om 300 uur per jaar gaat, zie je niet.',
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
          q: 'Een computer rekent 1.000 mogelijke jaren door en geeft voor elk jaar de hoogste belasting van een kabel, de jaarpiek. De planner kiest het 95e percentiel daarvan. Wat betekent die gekozen piek?',
          hint: 'Zet de 1.000 jaarpieken in gedachten op een rij van laag naar hoog. Waar staat de gekozen piek daarin?',
          options: ['In 95% van de jaren blijft de jaarpiek onder deze waarde', 'Het is het gemiddelde van de hoogste 95% van de jaarpieken', 'Het is de zwaarste jaarpiek, met 5% eraf gehaald', 'In 95% van de jaren wordt de kabel te zwaar belast'],
          answer: 'In 95% van de jaren blijft de jaarpiek onder deze waarde',
          why: 'Zet je de 1.000 jaarpieken van laag naar hoog, dan liggen er 950 onder deze waarde. In één op de twintig jaren komt de piek er dus toch boven; dat risico neemt de planner bewust.',
        },
        {
          q: 'Wat bepaalt hoeveel extra invoeding of afname er op een punt in het net nog bij kan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De prijs die de klant voor de aansluiting betaalt', 'De belastbaarheid van kabels en trafo’s', 'De beveiliging in het net', 'De spanningsband bij de klant', 'De leeftijd van de kabel'],
          answers: ['De belastbaarheid van kabels en trafo’s', 'De beveiliging in het net', 'De spanningsband bij de klant'],
          why: 'De hostingcapaciteit is het ruimste wat er bij kan voordat een grens van belasting, spanning of beveiliging wordt geraakt.',
        },
        {
          q: 'Bij een momentopname rekent een planner maar één moment door. Waarom gebruiken planners die vaak nog voor een eerste toets?',
          options: ['Een tijdreeks kan geen spanning of belasting doorrekenen', 'Het is snel gedaan en veilig, maar vaak te voorzichtig', 'Een momentopname geeft een nauwkeuriger beeld van het jaar', 'Een tijdreeks heeft geen meetdata of profielen nodig'],
          answer: 'Het is snel gedaan en veilig, maar vaak te voorzichtig',
          why: 'Een momentopname rekent één slecht moment door: snel en veilig, maar het laat niet zien hoe vaak of hoe lang de grens wordt gehaald.',
        },
        {
          q: 'Hostingcapaciteit is wat er op een punt in het net nog bij kan. Waarom is die voor invoeding, zoals van zonnepanelen, meestal het laagst aan het eind van een lange streng?',
          options: ['Daar liggen vaak de dunste en oudste kabels van het net', 'Daar ontbreekt de beveiliging tegen kortsluiting', 'Daar loopt de spanning het eerst buiten de band', 'Daar zijn de meeste klanten aangesloten'],
          answer: 'Daar loopt de spanning het eerst buiten de band',
          why: 'Invoeding verhoogt de spanning over de hele kabellengte; aan het eind is de stijging het grootst.',
        },
        {
          q: 'Een planner rekent door hoe vol een net kan worden. Welke uitleg hoort bij elk begrip?',
          kind: 'match',
          pairs: [
            ['Tijdreeksberekening', 'Een loadflow voor alle uren van het jaar met een profiel per type aansluiting'],
            ['Probabilistische loadflow', 'Veel willekeurige trekkingen, met een verdeling van de piek als uitkomst'],
            ['Hostingcapaciteit', 'Hoeveel extra invoeding of afname erbij kan voor een grens wordt geraakt'],
            ['Referentiejaar', 'Het weerjaar waarmee je rekent, vaak een koud jaar'],
          ],
          why: 'Een tijdreeks laat zien hoe vaak het te vol wordt. Een probabilistische berekening laat zien hoe groot de kans daarop is. De hostingcapaciteit zegt wat er nog bij kan, en met een koud referentiejaar reken je je niet te rijk.',
        },
        {
          q: 'Een collega presenteert een tijdreeksberekening van een LS-straat als bewijs dat verzwaren niet hoeft. Welke vraag is de beste om als eerste te stellen?',
          kind: 'best',
          options: ['Hoeveel de verzwaring per meter kabel kost, bij een gemiddeld tracé', 'Welk percentiel en referentiejaar zijn gebruikt, en wat het slechtste uur is', 'Hoeveel woningen in de straat al een warmtepomp hebben, en sinds wanneer', 'Hoe goed de netdata en de meetdata van de straat zijn, en hoe oud'],
          answer: 'Welk percentiel en referentiejaar zijn gebruikt, en wat het slechtste uur is',
          close: 'Hoe goed de netdata en de meetdata van de straat zijn, en hoe oud',
          why: 'De collega zegt dat verzwaren niet hoeft. Of dat klopt, hangt af van het risico dat hij neemt: welk percentiel, welk jaar en hoe erg het slechtste uur is. Datakwaliteit is de goede tweede vraag, en gaat voor als je al weet dat de meetdata oud is of gaten heeft.',
        },
      ],
      practice: [
        {
          q: 'Bij een probabilistische loadflow rekent een planner met heel veel willekeurige gevallen, ‘trekkingen’. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Per trekking willekeurig bepalen wie een warmtepomp of auto heeft en wanneer die laadt',
            'Elke trekking als loadflow doorrekenen',
            'Uit alle trekkingen de verdeling van de piek bepalen',
            'Een percentiel van die verdeling kiezen, bijvoorbeeld het 95e',
          ],
          why: 'Eén trekking is één mogelijke wijk op één mogelijke dag. Pas als je ze allemaal hebt doorgerekend, zie je welke pieken vaak en welke zelden voorkomen. Dan kun je kiezen hoeveel risico je neemt: dat is het percentiel.',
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
          q: 'Een nieuwe LS-kabel blijft ruim onder zijn belastbaarheid. Kan het ontwerp dan toch worden afgekeurd?',
          options: ['Nee, want de belastbaarheid is de toets die voor een ontwerp telt', 'Nee, want een LS-kabel heeft geen reserve nodig', 'Ja, op de aanschafprijs van de kabel per meter', 'Ja, op de spanning of op de kortsluitstroom'],
          answer: 'Ja, op de spanning of op de kortsluitstroom',
          why: 'De belastbaarheid zegt alleen dat de kabel niet te heet wordt. Aan het eind kan de spanning toch te ver zakken, of is de kortsluitstroom zo klein dat de zekering te traag smelt. Ook dan keur je het ontwerp af.',
        },
      ],
      parts: [
        {
          id: 'checks',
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
          q: 'Wat vergroot de spanningsdaling over een LS-kabel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een kleinere stroom door de kabel', 'Een grotere stroom door de kabel', 'Een hogere weerstand van de kabel', 'Een lagere weerstand van de kabel'],
          answers: ['Een grotere stroom door de kabel', 'Een hogere weerstand van de kabel'],
          why: 'De daling over een geleider is stroom maal weerstand: meer stroom of meer weerstand geeft een grotere daling.',
        },
        {
          q: 'Bij de klant mag de spanning maar binnen vaste grenzen schommelen, de spanningsband. Waarom mag de laagspanningskabel in de straat daar maar een paar procent van gebruiken?',
          options: ['Omdat de band ook met het onderstation en de MS-kabels gedeeld moet worden', 'Omdat een LS-kabel nu eenmaal weinig stroom voert', 'Omdat de trafo in het netstation de rest van de daling opvangt', 'Omdat de klant de spanning aan het begin van de kabel meet, vlak bij het station'],
          answer: 'Omdat de band ook met het onderstation en de MS-kabels gedeeld moet worden',
          why: 'De band van 207 tot 253 V moet over het hele net verdeeld worden: onderstation, MS-kabels, trafo en LS-kabels delen het spanningsbudget.',
        },
        {
          q: 'Het middenspanningsnet (MS-net) brengt stroom van het onderstation naar de kleine stations in de wijk. Hoe is zo’n net in Nederland op een gewone dag meestal geschakeld?',
          options: ['Als web van kabels met de schakelaars dicht', 'Als losse takken zonder verbinding met elkaar', 'Als ring van kabels die op één punt openstaat', 'Met twee kabels naast elkaar naar een station'],
          answer: 'Als ring van kabels die op één punt openstaat',
          why: 'Door dat open punt krijgt elk station stroom van één kant, en blijft een storing beperkt tot één helft. Daarna sluit de netbeheerder het punt en komt de stroom van de andere kant.',
        },
        {
          q: 'Een lange laagspanningskabel wordt lang niet te warm, maar klanten aan het eind klagen over flikkerend licht en apparaten die uitvallen. Wat kijk je als eerste na?',
          options: ['Of de spanning aan het eind van de kabel te ver zakt', 'Of het netstation in de straat een kortsluiting aankan', 'Of de trafo in het netstation te zwaar belast is', 'Of er reserve is als er een kabel uitvalt'],
          answer: 'Of de spanning aan het eind van de kabel te ver zakt',
          why: 'Hoe langer de kabel, hoe meer spanning er onderweg verloren gaat. Aan het eind is de daling het grootst, en dat geeft vaak eerder problemen dan de stroom. De klachten zitten ook juist daar.',
        },
        {
          q: 'Een installateur meldt dat aan het eind van een lange, dunne LS-kabel een zekering bij een kortsluiting traag afschakelt. Wat is de oorzaak?',
          options: ['De kortsluitstroom is daar juist te groot voor de zekering', 'De spanning aan het eind is te laag voor de zekering', 'De kortsluitstroom is daar klein, dus de zekering smelt traag', 'De kabel heeft aan het eind geen eigen aarding'],
          answer: 'De kortsluitstroom is daar klein, dus de zekering smelt traag',
          why: 'Aan het eind van een lange, dunne kabel is de kortsluitstroom klein. Dan duurt het lang voor een zekering smelt, en dat is een toets op kortsluiting.',
        },
        {
          q: 'Een netontwerper keurt een ontwerp op vier punten. Welke vraag hoort bij welke toets?',
          kind: 'match',
          pairs: [
            ['Thermisch', 'Blijft de stroom onder de belastbaarheid van kabels en trafo’s?'],
            ['Spanning', 'Blijft de klant binnen de spanningsband?'],
            ['Kortsluiting', 'Kan de apparatuur de foutstroom aan en schakelt de beveiliging snel af?'],
            ['Reserve', 'Wat gebeurt er als er iets uitvalt?'],
          ],
          why: 'Elk ontwerp moet door alle vier de toetsen; de toets die het eerst faalt is maatgevend.',
        },
      ],
      practice: [
        {
          q: 'Een nieuwe laagspanningskabel naar 40 woningen met warmtepompen zit op 81% van de stroom die hij mag dragen. Tot het eind zakt de spanning net iets meer dan de richtlijn toestaat. Wat is de beste oplossing?',
          options: ['Het ontwerp zo laten: de kabel blijft onder zijn belastbaarheid', 'De woningen over twee kabels verdelen of een dikkere kabel leggen', 'Het spanningsbudget van de LS-kabel verhogen tot 10%', 'Een zwaardere trafo in het netstation plaatsen'],
          answer: 'De woningen over twee kabels verdelen of een dikkere kabel leggen',
          why: 'De spanning is maatgevend. Minder woningen per kabel of een dikkere kabel verlaagt de daling; een zwaardere trafo helpt de spanning aan het eind van de kabel niet.',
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
          q: 'Twee MS-strengen vormen samen een ring en kunnen elk 250 A dragen. Streng A piekt op 170 A, streng B op 140 A. Kan B na een storing aan het begin van A alle klanten van A overnemen?',
          options: ['Ja, want beide strengen zitten onder de 250 A', 'Ja, mits het omschakelen binnen een uur gebeurt', 'Nee, want samen komen ze boven de 250 A', 'Nee, want ringen kunnen niet omschakelen'],
          answer: 'Nee, want samen komen ze boven de 250 A',
          why: '170 + 140 = 310 A: meer dan één streng van 250 A kan dragen.',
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
          q: 'Twee even zware stroomkabels (strengen) voeden samen een ring van stations. Valt er één uit, dan moet de andere alles overnemen. Hoeveel mogen ze op het drukste moment samen hooguit leveren?',
          options: ['De helft van wat één streng aankan', 'Alles wat beide strengen samen aankunnen', 'Net zoveel als één streng alleen aankan', 'Twee derde van wat beide samen aankunnen'],
          answer: 'Net zoveel als één streng alleen aankan',
          why: 'Na een storing gaat alles door één streng. Samen mogen ze dus niet meer leveren dan die ene aankan: verdeel je het eerlijk, dan zit elk op hooguit zo’n 50%.',
        },
        {
          q: 'In een ring piekt streng A op 90 A en streng B op 130 A. Beide strengen kunnen 250 A dragen. Een storing zet heel A zonder voeding. Wat is de beste conclusie?',
          options: ['B kan alleen een deel van A overnemen, want B draagt zelf al 130 A', 'B kan alles van A overnemen, want de som blijft onder wat één streng draagt', 'B kan niets overnemen, want een streng draagt nooit de belasting van een andere', 'B kan alles overnemen, maar alleen als B zelf onder de 100 A zit'],
          answer: 'B kan alles van A overnemen, want de som blijft onder wat één streng draagt',
          why: 'Samen 220 A is minder dan één streng van 250 A draagt, dus de reserve is volledig. Dat B zelf al 130 A draagt, doet daar niets aan af.',
        },
        {
          q: 'Twee kabelstrengen voeden een ring van stations, elk één helft. Waar ze elkaar raken staat de ring open. Eén helft krijgt veel nieuwe klanten, de andere niet. Wat is meestal de goedkoopste eerste stap?',
          options: ['Een nieuwe streng vanaf het onderstation leggen', 'Het punt waar de ring openstaat verleggen', 'De stations in de ring op afstand bedienbaar maken', 'De trafo in het onderstation vervangen'],
          answer: 'Het punt waar de ring openstaat verleggen',
          why: 'Verleg je het open punt, dan verhuizen er stations van de volle naar de rustige streng. Dat is een kwestie van schakelen, zonder graven. Een nieuwe streng of trafo kost veel meer.',
        },
        {
          q: 'Stations in een wijk hangen aan een ring van kabels. Een netbeheerder maakt de schakelaars in die ring op afstand bedienbaar. Wat verandert daardoor?',
          options: ['De ruimte die de buurstreng heeft om over te nemen', 'De belastbaarheid van de kabels in de ring', 'De kans dat er ergens in de ring een kabelstoring optreedt', 'De tijd tot de stroom terug is: minuten in plaats van uren'],
          answer: 'De tijd tot de stroom terug is: minuten in plaats van uren',
          why: 'Na een storing hoeft er niemand meer naar elk station te rijden om te schakelen. De kabels zelf blijven hetzelfde, dus er past niet meer stroom door en ze gaan ook niet minder vaak stuk.',
        },
        {
          q: 'Middenspanningskabels voeden de stations van een wijk vaak in een ring (MS-ring). Hoe werkt zo’n ring? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Twee strengen komen samen bij een punt dat normaal openstaat', 'Op een gewone dag loopt de stroom rond en staan de schakelaars dicht', 'Na een kabelstoring scheiden monteurs het defecte stuk af en sluiten ze het open punt', 'Een kabelstoring legt de hele ring plat tot de reparatie klaar is'],
          answers: ['Twee strengen komen samen bij een punt dat normaal openstaat', 'Na een kabelstoring scheiden monteurs het defecte stuk af en sluiten ze het open punt'],
          why: 'Een MS-ring heeft een punt dat normaal openstaat, zodat een storing maar één helft raakt. Na het afscheiden sluit je dat punt, en neemt de andere streng het gezonde deel over. De klanten hoeven dus niet te wachten op de reparatie.',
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
          q: 'Een HS/MS-onderstation heeft twee even grote trafo’s. Hoeveel belasting kan het onder strikte N-1 (het station moet blijven leveren als één willekeurig component uitvalt) vast leveren?',
          options: ['De som van beide trafo’s, want beide staan in bedrijf', 'Driekwart van één trafo, met een kwart als reserve', 'De helft van één trafo, zodat de ander kan overnemen', 'Wat één trafo draagt, want de andere is de reserve'],
          answer: 'Wat één trafo draagt, want de andere is de reserve',
          why: 'Valt één trafo uit, dan moet de andere alles dragen. De helft van het opgestelde vermogen is reserve.',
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
          q: 'Een station heeft één grote trafo en een veel kleinere. Een collega zegt: de grote laat zien hoe sterk het station is, dus de vaste capaciteit is wat die kan dragen. Hoe beoordeel je dat?',
          options: ['Terecht: valt de kleine uit, dan neemt de grote over, dus reken met wat die draagt', 'Terecht: de grote doet het meeste werk, dus die bepaalt wat het station aankan', 'Onjuist: op een gewone dag draaien ze samen, dus reken met het vermogen van beide', 'Onjuist: de grote kan zelf ook uitvallen, dus reken met wat de kleine dan draagt'],
          answer: 'Onjuist: de grote kan zelf ook uitvallen, dus reken met wat de kleine dan draagt',
          hint: 'Stel je de ene uitval voor die dit station het hardst raakt.',
          why: 'Vaste capaciteit is wat het station levert als het grootste component eruit ligt. Hier kan juist de grote trafo uitvallen, en dan moet de kleine de belasting alleen dragen.',
        },
        {
          q: 'Waarom plant een netbeheerder gepland onderhoud op momenten met weinig belasting?',
          options: ['Omdat monteurs bij weinig belasting een stuk sneller en veiliger kunnen werken', 'Omdat de reserve dan even ontbreekt en een uitval dan minder gevolgen heeft', 'Omdat een net op drukke momenten geen reserve hoeft te hebben', 'Omdat de wet gepland onderhoud op drukke momenten verbiedt'],
          answer: 'Omdat de reserve dan even ontbreekt en een uitval dan minder gevolgen heeft',
          why: 'Tijdens gepland werk draai je vaak zonder reserve. Valt er dan iets uit, dan zijn de gevolgen bij weinig belasting kleiner.',
        },
        {
          q: 'Bij graafwerk is een kabel in een middenspanningsring kapotgetrokken. Klanten zitten zonder stroom. Hoe krijgen ze die vóór de reparatie meestal terug?',
          options: ['Via het punt in de ring dat normaal openstaat', 'Via een tweede kabel die meteen overneemt', 'Via een batterij in een station in de wijk', 'Via een noodaggregaat bij de klanten'],
          answer: 'Via het punt in de ring dat normaal openstaat',
          why: 'Een ring kan van twee kanten stroom krijgen, maar staat normaal op één punt open. Monteurs scheiden het kapotte stuk af en sluiten dat punt. Dan komt de stroom van de andere kant.',
        },
        {
          q: 'Op een vol station houdt de netbeheerder ruimte vrij voor als er een trafo uitvalt. Een nieuwe klant mag die reserve gebruiken: capaciteit “uit de vluchtstrook”. Wat betekent dat voor de klant?',
          hint: 'Denk aan de vluchtstrook langs de snelweg: soms mag je erop rijden. Wanneer moet je eraf?',
          options: ['De klant betaalt een hoger tarief dan een vaste klant', 'De klant krijgt bij een storing voorrang boven vaste klanten', 'De klant wordt teruggeregeld bij uitval of onderhoud', 'De klant wordt direct op het net van TenneT aangesloten'],
          answer: 'De klant wordt teruggeregeld bij uitval of onderhoud',
          why: 'De reserve is er voor storingen en onderhoud. Zolang alles werkt mag de klant hem gebruiken, maar valt er iets uit, dan heeft het station hem zelf nodig en moet de klant minder afnemen of leveren.',
        },
        {
          q: 'Niet elk deel van het stroomnet is even goed beschermd tegen uitval. Wat geldt na een storing op elk netniveau?',
          kind: 'match',
          pairs: [
            ['110 kV en hoger', 'De Energiewet eist een enkelvoudige storingsreserve: hooguit een korte onderbreking'],
            ['MS-ring', 'Omschakelen binnen enkele uren'],
            ['LS-net', 'Klanten wachten op de reparatie'],
          ],
          why: 'De eis verschilt per spanningsniveau: vermaasd en wettelijk op het transmissienet, omschakelen in MS-ringen, wachten op de reparatie in LS.',
        },
        {
          q: 'Een verkoopafdeling heeft de reserve van een station aan klanten verkocht als non-firm: transport dat bij een uitval mag worden teruggeregeld. Wat is de beste volgende stap van de planner?',
          options: ['Meer non-firm verkopen, zodat de reserve volledig wordt benut', 'De N-1-eis voor het station schrappen, nu de reserve verkocht is', 'Een overzicht van de non-firm klanten aan de directie geven', 'Testen of de klanten echt binnen minuten kunnen worden teruggeregeld'],
          answer: 'Testen of de klanten echt binnen minuten kunnen worden teruggeregeld',
          why: 'Een non-firm contract werkt alleen als de control room het in minuten kan uitvoeren. Een overzicht voor de directie helpt daar niet bij: zonder test weet niemand of het werkt.',
        },
      ],
      practice: [
        {
          q: 'Een station is volgens N-1 ontworpen: het moet blijven leveren, ook als er iets uitvalt. Welke gebeurtenissen vangt zo’n ontwerp op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Twee storingen tegelijk', 'Uitval van één trafo', 'Een storing terwijl een ander deel in onderhoud is', 'Uitval van één kabel', 'Uitval van één rail in het station'],
          answers: ['Uitval van één trafo', 'Uitval van één kabel', 'Uitval van één rail in het station'],
          why: 'N-1 vangt de uitval van één component op: een trafo, een kabel of een rail. Bij twee storingen tegelijk ontbreekt er meer dan het ontwerp dekt. Hetzelfde geldt tijdens onderhoud: dan is de reserve al in gebruik.',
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
          q: 'Een extra kabel voor een MS-ring kost €2 miljoen. Zonder die kabel is er een kleine kans dat klanten bij een storing in de winter dagenlang beperkt worden. Hoe beslis je risicogestuurd?',
          options: ['Bouwen, want een risico op dagenlange beperking is niet acceptabel', 'Niet bouwen, want de kans is klein genoeg om te negeren', 'Bouwen zodra de kabel ouder is dan veertig jaar', 'Het risico per jaar in euro’s naast de jaarkosten leggen'],
          answer: 'Het risico per jaar in euro’s naast de jaarkosten leggen',
          why: 'Kans maal gevolg geeft een risico per jaar; vergelijk dat met wat de maatregel per jaar kost.',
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
            'Grenzen. Waar de Energiewet N-1 eist, op 110 kV en hoger inclusief de HS/MS-trafo’s, kan een netbeheerder het niet op eigen rekensom loslaten: daar is een ontheffing (exemption) van de ACM voor nodig. Die gaf de ACM bijvoorbeeld aan TenneT en aan Liander.\n\nOp MS en LS is meer ruimte voor eigen afwegingen. En sommige gevolgen ruil je niet tegen geld: een ziekenhuis of een veiligheidsrisico weegt mee buiten de euro’s, zoals bij ALARP.',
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
          q: 'Een planner wil het risico van een zeldzame, lange storing in euro’s per jaar uitdrukken. Welke combinatie levert dat op?',
          options: ['De niet-geleverde energie maal de duur van de storing in uren, per klant', 'De herstelkosten gedeeld door het aantal getroffen klanten', 'De kans per jaar maal de niet-geleverde energie maal de waarde per MWh', 'De jaarkosten van de maatregel maal zijn levensduur'],
          answer: 'De kans per jaar maal de niet-geleverde energie maal de waarde per MWh',
          why: 'Risico in euro’s is de kans op falen per jaar maal het gevolg, en het gevolg is vooral niet-geleverde energie maal wat een MWh waard is.',
        },
        {
          q: 'Een maatregel tegen een storing kost omgerekend €100.000 per jaar. Wanneer is hij dat geld waard, als de netbeheerder op risico beslist?',
          options: ['Als het risico dat hij per jaar wegneemt groter is dan die €100.000', 'Als de maatregel meer dan 40 jaar meegaat, zonder onderhoud', 'Als de kans op de storing kleiner is dan 1% per jaar, zonder gevolgen', 'Als de netbeheerder de VOLL van de ACM gebruikt voor de uitkomst'],
          answer: 'Als het risico dat hij per jaar wegneemt groter is dan die €100.000',
          why: 'Een maatregel loont als het weggenomen risico per jaar groter is dan zijn equivalente jaarkosten; anders is een goedkopere route, zoals non-firm contracten, verstandiger.',
        },
        {
          q: 'Op welke waarde stelde de ACM in 2022 de VOLL vast, de waarde van niet-geleverde stroom?',
          hint: 'Het is veel meer dan de prijs van de stroom zelf: denk aan wat een fabriek in een uur zonder stroom misloopt.',
          options: ['Zo’n €69 per MWh', 'Zo’n €690 per MWh', 'Zo’n €69.000 per MWh', 'Zo’n €6,9 miljoen per MWh'],
          answer: 'Zo’n €69.000 per MWh',
          why: '€68.887 per MWh, zo’n €69 per kWh, na onderzoek van Ecorys en SEO.',
        },
        {
          q: 'Een onderstation moet blijven leveren als één onderdeel uitvalt (N-1). Een regionale netbeheerder berekent dat het risico klein is en wil die reserve weglaten. Waarom mag dat niet zomaar?',
          options: ['Omdat de wet verbiedt om risico in euro’s uit te drukken', 'Omdat trafo’s zelden langer dan een dag uitvallen', 'Omdat TenneT de regionale onderstations zelf ontwerpt', 'Omdat de wet het daar eist; afwijken vraagt een ontheffing'],
          answer: 'Omdat de wet het daar eist; afwijken vraagt een ontheffing',
          why: 'Voor deze stations staat de reserve in de Energiewet. Een eigen berekening zet een wet niet opzij, hoe gunstig de uitkomst ook is. De netbeheerder kan wel bij de ACM een ontheffing vragen.',
        },
        {
          q: 'Een netbeheerder wil op basis van risico beslissen of een maatregel tegen een storing zijn geld waard is. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De kans op falen per jaar en de niet-geleverde energie als het misgaat schatten',
            'Die energie met de waarde per MWh omrekenen tot een risico per jaar',
            'Dat risico naast de jaarkosten van de maatregel leggen',
          ],
          why: 'Het risico per jaar is kans maal gevolg, uitgedrukt in euro’s. Pas dan staat het in dezelfde eenheid als de jaarkosten van de maatregel, en kun je zien welke van de twee groter is.',
        },
        {
          q: 'Een netbeheerder berekent dat reserve op een station meer kost dan het risico in euro’s, en wil de reserve weglaten. Welke kanttekeningen maak je bij die berekening? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een wettelijke eis vervalt als de uitkomst in euro’s gunstig is', 'De waarde per MWh kan de uitkomst omdraaien', 'Een kans die niemand gemeten heeft, geeft schijnprecisie', 'Een storing die zelden voorkomt, hoeft niet mee te tellen', 'Een ziekenhuis aan het station weegt zwaarder dan de euro’s laten zien'],
          answers: ['De waarde per MWh kan de uitkomst omdraaien', 'Een kans die niemand gemeten heeft, geeft schijnprecisie', 'Een ziekenhuis aan het station weegt zwaarder dan de euro’s laten zien'],
          why: 'De uitkomst hangt af van een aangenomen waarde per MWh en van kansen die vaak geschat zijn. Uitval van een ziekenhuis past niet in euro’s. Een zeldzame, lange storing telt wel mee: risico is kans maal gevolg. En een wettelijke eis blijft gelden; daarvoor is een ontheffing nodig.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder waardeert niet-geleverde stroom zelf op €20 per kWh (€20.000 per MWh). De toezichthouder ACM stelde die waarde, de VOLL, vast op €68.887 per MWh. Wat is de beste manier om dat in een besluit te presenteren?',
          options: ['De hoogste waarde gebruiken, omdat die het veiligst is', 'Beide uitkomsten tonen en zeggen welke waarde je gebruikt', 'De eigen waarde gebruiken, omdat die goedkoper uitpakt', 'Het gemiddelde van beide waarden nemen'],
          answer: 'Beide uitkomsten tonen en zeggen welke waarde je gebruikt',
          why: 'Het verschil tussen de waarden kan de uitkomst omdraaien, dus noem altijd welke waarde je gebruikt en laat beide uitkomsten zien.',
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
          q: 'Wie toetst onder de Energiewet de investeringsplannen van de Nederlandse netbeheerders?',
          options: ['Netbeheer Nederland, de branchevereniging', 'Het ministerie van Klimaat en Groene Groei', 'De ACM, de toezichthouder op de netten', 'De provincies, voor hun deel van het land'],
          answer: 'De ACM, de toezichthouder op de netten',
          why: 'De ACM toetst de plannen elke twee jaar en meldt onderinvesteringen aan de minister.',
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
          q: 'Wat staat er in het investeringsplan van een netbeheerder? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het jaarverslag van de ACM', 'De scenario’s waartegen gepland is', 'De knelpunten in de komende jaren', 'De mening van de klanten over het plan', 'De maatregelen en wat die kosten', 'Wat niet op tijd lukt'],
          answers: ['De scenario’s waartegen gepland is', 'De knelpunten in de komende jaren', 'De maatregelen en wat die kosten', 'Wat niet op tijd lukt'],
          why: 'Het plan beschrijft de scenario’s, de knelpunten, de maatregelen, wat dat kost en wat niet op tijd lukt, minstens tien jaar vooruit. Het jaarverslag van de ACM en de mening van klanten horen er niet in.',
        },
        {
          q: 'Hoe vaak toetst de ACM onder de Energiewet de investeringsplannen?',
          hint: 'De toetsing volgt de plannen zelf. Hoe vaak moet een netbeheerder een nieuw plan publiceren?',
          options: ['Elk jaar, bij de tarieven', 'Elke twee jaar, per planronde', 'Elke vijf jaar, per reguleringsperiode', 'Bij een klacht van een klant of gemeente'],
          answer: 'Elke twee jaar, per planronde',
          why: 'Netbeheerders maken elke twee jaar een nieuw plan, omdat de vraag naar stroom snel verandert. De ACM toetst elk nieuw plan, dus niet jaarlijks en niet pas na een klacht.',
        },
        {
          q: 'Een investeringsplan laat zien dat de netbeheerder niet alle noodzakelijke investeringen op tijd kan doen. Wat doet de ACM?',
          options: ['Ze meldt de onderinvestering aan de minister', 'Ze verhoogt direct de tarieven van de netbeheerder', 'Ze neemt het netgebied tijdelijk over van de netbeheerder', 'Ze schrapt de late investeringen uit het plan'],
          answer: 'Ze meldt de onderinvestering aan de minister',
          why: 'De ACM houdt toezicht, maar bouwt zelf niets en neemt geen net over. Daarom gaat het naar de minister. In april 2026 deed de ACM zo’n melding voor zes netbeheerders (artikel 5.8 van de Energiewet).',
        },
        {
          lintOk: 'Vervanging van oude kabels is een bekend zorgpunt bij netten; de ACM wees op iets anders.',
          q: 'Wat vond de ACM in april 2026 dat netbeheerders nog te weinig meenemen in hun plannen?',
          options: ['De vervanging van oude kabels en trafo’s', 'Slimmer gebruik van het bestaande net', 'De groei van het aantal zonnepanelen', 'De kosten van vergunningen en grond'],
          answer: 'Slimmer gebruik van het bestaande net',
          why: 'Zoals alternatieve transportrechten, tijdsafhankelijke tarieven, batterijen en energiehubs.',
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
          why: 'Een plan zonder terugblik herhaalt de fout. De vraag naar wat niet gelukt is, laat zien wat de organisatie echt kan bouwen.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder legt zijn investeringsplan voor aan de toezichthouder, de ACM. Welke uitleg hoort bij elk begrip?',
          kind: 'match',
          pairs: [
            ['Zichttermijn', 'Hoe ver het plan vooruitkijkt: minstens tien jaar'],
            ['Bindende gedragslijn', 'Verplichte verbeteringen die de ACM oplegt voor het volgende plan'],
            ['Onderinvestering', 'De netbeheerder kan niet alle noodzakelijke investeringen op tijd doen'],
          ],
          why: 'De ACM toetst of het plan redelijk, transparant en navolgbaar is. Is het onvoldoende, dan volgt een bindende gedragslijn; kan de netbeheerder niet alles op tijd doen, dan meldt de ACM onderinvestering aan de minister.',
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
          q: 'Hoe lang duurt een nieuw HS/MS-onderstation in Nederland ongeveer, van eerste plan tot onder spanning (voor het eerst ingeschakeld)?',
          options: ['Zo’n 6 maanden tot een jaar', 'Zo’n 1 tot 2 jaar', 'Vaak 5 tot 10 jaar', 'Zo’n 2 tot 3 jaar, met vergunning'],
          answer: 'Vaak 5 tot 10 jaar',
          why: 'Een locatie vinden en vergunningen krijgen kost het meeste; bouwen is het kortere deel.',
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
            text: 'Een regio heeft één team stationsengineers vrij om dit jaar één nieuw HS/MS-onderstation te starten. Station A gaat in 2029 in elk scenario over zijn grens, en er wacht 15 MW aan aanvragen achter. Station B gaat alleen in het hoge scenario over zijn grens, rond 2030, maar de netbeheerder heeft daar al een locatie. Los daarvan zit streng C vandaag boven zijn grens; de oplossing is 2 km kabel, 18 maanden, door het kabelteam.\n\nStreng C gebruikt het kabelteam en niet de stationsengineers, dus nu starten. Station A: de vraag is zeker, en met 5 tot 10 jaar doorlooptijd is hij al te laat, dus het stationsteam start A, met non-firm contracten voor de 15 MW in de tussentijd. Station B krijgt een no-regretstap: vergunningen starten op de eigen locatie, en besluiten over bouwen als de scenario’s duidelijker zijn.',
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
          q: 'Wat is het nadeel van bouwen voordat de vraag zeker is?',
          options: ['Als de vraag uitblijft, staat er een station dat niet wordt benut', 'De netbeheerder verliest dan de goedkeuring van de ACM voor het plan', 'Het net wordt door te vroeg bouwen minder betrouwbaar', 'De doorlooptijd van het project wordt langer door vroeg te starten'],
          answer: 'Als de vraag uitblijft, staat er een station dat niet wordt benut',
          why: 'Bouwen voor vraag die uitblijft kost geld zonder baat; daarom beginnen planners liever met stappen die in elk scenario passen.',
        },
        {
          lintOk: 'Geen spijt wordt vaak gelezen als weinig geld kwijt; de les bedoelt nuttig in elk scenario.',
          q: 'Wat is een no-regretmaatregel in netplanning?',
          hint: 'Het plan heeft meerdere scenario’s. Waar is een planner bang voor nadat hij geld aan een maatregel heeft uitgegeven?',
          options: ['Een maatregel waar geen bewoner bezwaar tegen maakt', 'De goedkoopste optie op de korte lijst', 'Een stap die in elk scenario nuttig is', 'Een maatregel waarvoor geen vergunning of inspraak nodig is'],
          answer: 'Een stap die in elk scenario nuttig is',
          why: 'Zoals vroeg een locatie kopen: dat betaalt zich terug welk scenario er ook uitkomt.',
        },
        {
          q: 'Welk soort project gaat onder de prioriteringsregels van de ACM als eerste in de wachtrij voor aansluitingen?',
          options: ['De oudste aanvraag in de rij, wie eerst komt eerst maalt', 'De grootste aanvraag in MW, omdat die het zwaarst weegt', 'Projecten waarvan de eigenaar het meest betaalt', 'Projecten die congestie voor anderen verlichten'],
          answer: 'Projecten die congestie voor anderen verlichten',
          why: 'Zo’n project maakt ruimte voor anderen in de rij, zoals een batterij die het net op drukke uren ontlast. Daarom komt het nog vóór veiligheid en basisbehoeften. Wie geen voorrang heeft, wacht op volgorde van aanvraag.',
        },
        {
          q: 'Een netbeheerder schetst in een scenario hoe de vraag naar stroom in een regio groeit. Waarmee houdt hij voor die regio rekening? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het aantal stations dat aannemers per jaar kunnen bouwen', 'De regionale energiestrategieën (RES)', 'De warmteplannen van gemeenten', 'Het aantal nieuwe monteurs per jaar', 'De echte wachtrij van aanvragen'],
          answers: ['De regionale energiestrategieën (RES)', 'De warmteplannen van gemeenten', 'De echte wachtrij van aanvragen'],
          why: 'Landelijk gelden de gedeelde scenario’s; regionaal tellen de RES, de warmteplannen van gemeenten en de echte wachtrij mee.',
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
          q: 'Een station komt alleen in het hoge groeiscenario boven zijn grens, rond 2030. De netbeheerder heeft al een locatie voor een nieuw station. Wat is de beste stap?',
          kind: 'best',
          options: ['Het hele station nu bouwen, omdat het hoge scenario kan komen', 'Vergunningen starten op de eigen locatie en later beslissen over bouwen', 'Het uit het plan halen, omdat het lage scenario het niet vraagt', 'Wachten tot de vraag zeker is en dan de locatie zoeken'],
          answer: 'Vergunningen starten op de eigen locatie en later beslissen over bouwen',
          close: 'Het hele station nu bouwen, omdat het hoge scenario kan komen',
          why: 'Het nieuwe station is alleen in het hoge scenario nodig. Vergunningen duren lang, dus start je ze nu, dan ben je op tijd als dat scenario komt. Blijft het uit, dan heb je nog niets gebouwd. Nu alles bouwen is goed als de grens ook in het lage scenario wordt overschreden.',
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
          q: 'Waarop rangschikt een planner de knelpunten van een regio, als niet alles tegelijk kan?',
          options: ['Op de leeftijd van de assets in het knelpunt', 'Op de volgorde waarin de klachten binnenkwamen', 'Op het effect per schaarse eenheid mensen of tijd', 'Op de grootte van het gebied dat het knelpunt dekt'],
          answer: 'Op het effect per schaarse eenheid mensen of tijd',
          why: 'Als mensen en tijd schaars zijn, rangschik je op wat een knelpunt oplevert per schaarse eenheid, niet op leeftijd of volgorde van binnenkomst.',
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
          q: 'Waarom rekent een netbeheerder de toekomstige opbrengsten van een maatregel met de discontovoet terug naar vandaag?',
          options: ['Omdat geld dat later binnenkomt vandaag minder waard is', 'Omdat de ACM de opbrengsten van latere jaren niet toestaat', 'Omdat opbrengsten van latere jaren vaak lager uitvallen', 'Omdat kosten en baten in hetzelfde jaar moeten vallen'],
          answer: 'Omdat geld dat later binnenkomt vandaag minder waard is',
          why: 'De NCW telt alle toekomstige kasstromen teruggerekend naar vandaag, min de investering. Daarmee zijn opties met een andere looptijd vergelijkbaar.',
        },
        {
          q: 'Twee projecten ontsluiten ongeveer evenveel MW uit de wachtrij, maar het ene vraagt drie keer zoveel stationsengineers, en die zijn schaarser dan geld. Welke maat helpt de planner het beste kiezen?',
          kind: 'best',
          options: ['De totale kosten van het project in euro’s', 'MW ontsloten per teamjaar stationsengineering', 'De leeftijd van het station waar het project aan hangt', 'Het aantal klanten in de wachtrij dat het project helpt'],
          answer: 'MW ontsloten per teamjaar stationsengineering',
          close: 'De totale kosten van het project in euro’s',
          why: 'Beide projecten leveren evenveel MW, maar het ene kost drie keer zoveel van wat het schaarst is: de engineers. MW per teamjaar laat dat verschil zien. De totale kosten in euro’s zijn de beste maat als juist het geld op is en er mensen genoeg zijn.',
        },
        {
          lintOk: 'De ACM stelt echt de nettarieven vast, dus het lijkt haar onderwerp; dit kader gaat over de wachtrij.',
          q: 'De ACM heeft voor de netbeheerders een prioriteringskader opgesteld. Wat bepaalt dat kader eigenlijk?',
          options: ['Welke projecten in het investeringsplan eerst gebouwd worden', 'De volgorde van klanten in de wachtrij voor capaciteit', 'De hoogte van de nettarieven per klantgroep', 'Welke klanten bij congestie als eerste terugregelen'],
          answer: 'De volgorde van klanten in de wachtrij voor capaciteit',
          why: 'Het gaat over wie als eerste vrije capaciteit krijgt, niet over de bouwvolgorde. Terugregelen spreekt de netbeheerder apart af, in contracten.',
        },
        {
          q: 'Waarom rangschikken netbeheerders hun projecten steeds vaker op de mensen die ze vragen, in plaats van op het geld?',
          options: ['Mensen zijn nu krapper dan budget', 'De ACM verbiedt projecten op geld te rangschikken', 'Mensen zijn de grootste kostenpost', 'Geld telt pas mee na de bouw'],
          answer: 'Mensen zijn nu krapper dan budget',
          why: 'De budgetten groeiden hard; het aantal ontwerpers, voorbereiders en monteurs niet.',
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
          q: 'Een planner prioriteert knelpunten in een regio. Welke valkuilen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een project dat eerder gaat omdat bundelen graafwerk scheelt', 'Projecten worden bijna allemaal als urgent bestempeld', 'Gewichten die niemand kan uitleggen', 'Een tweede getal naast de score, zoals MW per teamjaar', 'Een ranglijst die telkens opnieuw wordt omgegooid'],
          answers: ['Projecten worden bijna allemaal als urgent bestempeld', 'Gewichten die niemand kan uitleggen', 'Een ranglijst die telkens opnieuw wordt omgegooid'],
          why: 'Valkuilen zijn dat alles urgent is, dat niemand de gewichten kan uitleggen en dat de ranglijst steeds wordt omgegooid. Bundelen met vervanging en een tweede getal per schaarse eenheid zijn juist goede redenen om van de score af te wijken.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder heeft te weinig stationsengineers. Hij kan project P doen, of Q en R samen. P helpt 20 MW uit de wachtrij, Q helpt 6 MW. R verkleint de kans dat een oud station uitvalt. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Welke van de drie projecten het goedkoopste is', 'Of een aannemer Q kan voorbereiden zonder stationsengineers', 'Of uitval bij R ook gevaar voor mensen geeft', 'Hoeveel klanten in de wachtrij achter Q zitten'],
          answer: 'Of uitval bij R ook gevaar voor mensen geeft',
          close: 'Of een aannemer Q kan voorbereiden zonder stationsengineers',
          why: 'Is uitval bij R gevaarlijk voor mensen, dan gaat R voor, hoeveel MW P ook ontsluit. Dat antwoord kan de hele keuze omdraaien, dus dat vraag je eerst. Gaat het bij R niet om veiligheid, dan is de vraag of een aannemer Q kan voorbereiden de beste volgende.',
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
          why: 'Het budget bepaalt niet hoeveel er gebouwd wordt; mensen en ploegen zijn de beperking, en die groeien niet mee met het geld.',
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
          q: 'Wat bepaalt hoeveel klussen een team werkvoorbereiders per jaar klaar krijgt voor de ploegen in het veld?',
          options: ['Het aantal ploegen in het veld en hun tarieven per uur van de aannemer', 'Het budget dat de netbeheerder voor het volgende jaar heeft vastgesteld', 'Mensen, klussen per week en werkweken, waarbij herstelwerk capaciteit kost', 'Het aantal aanvragen in de wachtrij van de netbeheerder voor het komende jaar'],
          answer: 'Mensen, klussen per week en werkweken, waarbij herstelwerk capaciteit kost',
          why: 'De voorbereiding is een capaciteit: mensen maal klussen per week maal werkweken. Herstelwerk kost elke keer opnieuw voorbereidingstijd en verlaagt wat er netto uitkomt.',
        },
        {
          lintOk: 'Een wettelijke plicht is een geloofwaardige reden voor standaarden; hij verklaart alleen niet waarom het sneller gaat.',
          q: 'Waarom versnellen standaardontwerpen de uitbreiding van het net van een netbeheerder?',
          options: ['De ACM verplicht ze, dus een aparte goedkeuring vervalt', 'Minder tekenwerk, inkoop in bulk en ploegen die het werk kennen', 'Ze maken een vergunning voor het graven overbodig', 'Ze maken kabels en trafo’s geschikt voor een hogere belasting'],
          answer: 'Minder tekenwerk, inkoop in bulk en ploegen die het werk kennen',
          why: 'Is elk station hetzelfde, dan teken je het één keer, koop je grote aantallen in en bouwt een ploeg sneller omdat hij het kent. Materiaal kan ook van de ene klus naar de andere. Vergunningen blijven gewoon nodig.',
        },
        {
          q: 'Een netbeheerder werkt met aannemers op een raamcontract. Wat hebben die aannemers het meest nodig van de netbeheerder?',
          options: ['Hogere tarieven per uur', 'Minder inspecties op het werk', 'Een gelijkmatige stroom bouwklare pakketten', 'Eigen bevoegdheid om te schakelen in het net'],
          answer: 'Een gelijkmatige stroom bouwklare pakketten',
          why: 'Grillig of onvolledig vrijgeven laat ploegen stilstaan en leidt tot overwerk en claims.',
        },
        {
          q: 'Een netbeheerder wil de netbouw versnellen met verbeterwerk. Waar levert verbeterwerk in de netbouw meestal het meest op?',
          options: ['Ploegen in het veld sneller laten werken', 'Meer bussen en gereedschap kopen voor de ploegen', 'Langere werkdagen in de zomer', 'Wachten en herstelwerk rond het veldwerk'],
          answer: 'Wachten en herstelwerk rond het veldwerk',
          why: 'Veldwerk is een klein deel van de doorlooptijd; het wachten en het herstelwerk zijn het grote deel.',
        },
        {
          q: 'Waarom kunnen vroege afspraken met gemeenten, zoals plekken voor stations reserveren in nieuwe wijken, de bouw van het net jaren versnellen?',
          options: ['Omdat locatie en vergunningen vaak langer duren dan bouwen', 'Omdat gemeenten het bouwen van het station zelf betalen', 'Omdat de KLIC-melding daardoor niet meer nodig is', 'Omdat standaardontwerpen dan niet meer hoeven te worden toegepast'],
          answer: 'Omdat locatie en vergunningen vaak langer duren dan bouwen',
          why: 'Een plek voor een MS-station of onderstation vinden kan langer duren dan het bouwen, en gemeenten beslissen over de ruimte. Daarom schelen vroege afspraken jaren.',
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
          q: 'Een regio wil volgend jaar 1.200 klussen laten bouwen. Aannemers kunnen er 1.300 aan, maar de werkvoorbereiders krijgen er zo’n 765 klaar: 30% van hun klussen komt terug voor herstel. Wat is de beste eerste actie?',
          kind: 'best',
          options: ['Extra aannemers inhuren om de 1.300 klussen te halen', 'De grootste oorzaken van herstelwerk zoeken en aanpakken', 'De werkvoorbereiders sneller laten werken met minder controle', 'De 1.200 klussen vrijgeven en zien wat er gebeurt'],
          answer: 'De grootste oorzaken van herstelwerk zoeken en aanpakken',
          close: 'Extra aannemers inhuren om de 1.300 klussen te halen',
          why: 'De voorbereiding is de smalste stap, dus extra ploegen buiten wachten alleen maar langer. Minder herstelwerk geeft diezelfde voorbereiders tijd terug, zonder nieuwe mensen. Aannemers inhuren is goed als het werk buiten de smalste stap is en er klussen klaarliggen.',
        },
        {
          q: 'Werk in het net moet voorbereid worden voor een ploeg het kan bouwen. Welke uitleg hoort bij elk begrip?',
          kind: 'match',
          pairs: [
            ['Werkvoorbereiding', 'Van een ontwerp een complete, bouwbare klus maken'],
            ['Standaardiseren', 'Eén ontwerp of pakket gebruiken voor veel klussen'],
            ['Herstelwerk', 'Een deel van een klus opnieuw doen omdat er iets fout was of veranderde'],
            ['First time right', 'Een klus zo voorbereid dat hij zonder herstel of tweede bezoek gebouwd kan worden'],
          ],
          why: 'Een klus die first time right is voorbereid, kost geen herstelwerk; standaardiseren en goede werkvoorbereiding maken dat mogelijk.',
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
          q: 'Een zonnepark wordt aangesloten op 70% van zijn piekvermogen. Wat gebeurt er met de jaaropbrengst van het park?',
          options: ['Het park levert nog maar 70% van de jaaropbrengst, want de rest wordt afgetopt', 'Het park verliest ongeveer 30% van de jaaropbrengst, want het mist de top', 'Het park mag nog maar in de winter leveren, want in de zomer is de streng vol', 'Het park verliest maar een paar procent, want panelen halen hun piek zelden'],
          answer: 'Het park verliest maar een paar procent, want panelen halen hun piek zelden',
          why: 'Panelen halen hun piek zelden, dus afkappen op 70% van het piekvermogen kost maar een paar procent van de jaaropbrengst.',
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
          q: 'Drie bedrijven op een terrein pieken los op verschillende momenten. Waar komt de ruimte die een groepscontract oplevert vandaan?',
          options: ['Uit het verschil tussen de som van de losse pieken en de gezamenlijke piek', 'Uit een hogere spanning op de gedeelde aansluiting', 'Uit het feit dat de bedrijven samen minder energie verbruiken dan los', 'Uit een lager tarief dat de netbeheerder voor groepen vraagt'],
          answer: 'Uit het verschil tussen de som van de losse pieken en de gezamenlijke piek',
          why: 'Een groepscontract verdeelt het vermogen onderling: de gezamenlijke piek is lager dan de som van de losse pieken, en dat verschil is de ruimte.',
        },
        {
          q: 'Op een vol net bieden netbeheerders ook transport aan dat niet altijd gegarandeerd is. Wat regelt elk recht of contract?',
          kind: 'match',
          pairs: [
            ['Tijdsblokgebonden recht', 'Capaciteit alleen in vaste blokken, op regionale netten'],
            ['Tijdsduurgebonden recht', 'Transport in minstens 85% van de uren, op het net van TenneT'],
            ['Non-firm', 'Transport alleen als er ruimte is'],
            ['Capaciteitssturingscontract', 'De klant beperkt of verhoogt zijn gebruik op afroep of in blokken, tegen een vergoeding'],
          ],
          why: 'Alternatieve transportrechten zijn transport dat niet altijd gegarandeerd is; ze verschillen in wanneer de capaciteit er wel is.',
        },
        {
          q: 'Wat is een tijdsduurgebonden transportrecht?',
          hint: 'In de naam zit tijdsduur. Wat denk je dat er beperkt is, en wat krijg je dan nog wel?',
          options: ['Transport in de nachtelijke uren, tussen tien uur ’s avonds en zes uur', 'Transport gegarandeerd in minstens 85% van de uren', 'Een aansluiting die na tien jaar vervalt als hij niet wordt gebruikt', 'Transport dat in het zomerhalfjaar wordt geleverd'],
          answer: 'Transport gegarandeerd in minstens 85% van de uren',
          why: 'In de overige uren mag de netbeheerder beperken, een dag van tevoren aangekondigd.',
        },
        {
          q: 'Een zonnepark en een windpark willen samen één aansluiting delen (cable pooling). Wat moet een planner daarbij vooral weten?',
          options: ['Of zon en wind tegelijk hun hoogste piek halen', 'Of beide parken van dezelfde eigenaar zijn', 'Of het windpark ouder is dan het zonnepark', 'Of de gemeente cable pooling heeft goedgekeurd'],
          answer: 'Of zon en wind tegelijk hun hoogste piek halen',
          why: 'Alleen als ze samen boven de gedeelde aansluiting komen, moet er teruggeregeld worden; dat is zelden.',
        },
        {
          q: 'Een netbeheerder ziet dat een kabelstreng in het buitengebied te vol raakt. Wat is de beste eerste vraag voordat hij een verzwaring plant?',
          kind: 'best',
          options: ['Hoe lang de verzwaring duurt en wat die kost per kilometer', 'Welke opties ruimte maken zonder bouwen, en hoeveel MW ze opleveren', 'Of de klanten op de streng bereid zijn meer te betalen voor transport', 'Of de ACM de verzwaring wil goedkeuren voordat de netbeheerder begint'],
          answer: 'Welke opties ruimte maken zonder bouwen, en hoeveel MW ze opleveren',
          close: 'Hoe lang de verzwaring duurt en wat die kost per kilometer',
          why: 'Misschien is bouwen niet nodig, of pas later. Dus vraag je eerst wat er zonder bouwen kan en hoeveel MW dat geeft. Hoe lang verzwaren duurt en wat het kost, is de beste vraag zodra blijkt dat die opties te weinig ruimte maken.',
        },
        {
          q: 'Een netbeheerder kan ook slimmer met het bestaande net omgaan in plaats van te verzwaren, bijvoorbeeld met flexcontracten. Welke beperkingen heeft dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Ze maken investeringsplannen overbodig', 'Ze kopen vaak tijd en vervangen zelden verzwaring', 'Contracten moeten gemeten, gestuurd en gehandhaafd worden', 'Ze gelden voor zonneparken, niet voor bedrijven', 'Het is nog niet duidelijk wie het risico draagt als een klant niet levert'],
          answers: ['Ze kopen vaak tijd en vervangen zelden verzwaring', 'Contracten moeten gemeten, gestuurd en gehandhaafd worden', 'Het is nog niet duidelijk wie het risico draagt als een klant niet levert'],
          why: 'Slimmer benutten koopt vaak tijd, belast het bedrijfsvoeringscentrum en laat de vraag open wie het risico draagt als een klant niet levert. Het maakt een plan niet overbodig.',
        },
      ],
      practice: [
        {
          q: 'Een kabelstreng kan 12 MW opgewekte stroom aan en draagt al 4 MW. Een zonnepark van 10 MW en een windpark van 6 MW willen erbij. Hoe zoek je een oplossing die past? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Alles optellen: 20 MW, dus zo past het niet op de streng',
            'Het zonnepark aftoppen op 70%, dus 7 MW',
            'Het afgetopte zonnepark en het windpark samen hooguit 8 MW laten leveren',
            'Opnieuw optellen: 4 + 8 = 12 MW, precies wat de streng aankan',
          ],
          why: 'Eerst blijkt dat gewoon aansluiten niet past. Aftoppen kost het zonnepark weinig. Zon en wind pieken zelden samen, dus aan één gedeelde aansluiting van 8 MW hebben ze samen bijna altijd genoeg. Met de 4 MW die er al was, wordt dat 12 MW.',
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
          q: 'Op drukke momenten gaat er te veel stroom door een middenspanningskabel. Hoeveel uur per jaar komt zo’n overvolle kabel meestal echt boven zijn grens?',
          options: ['Meestal een paar honderd uur of minder', 'Meestal ongeveer 2.000 tot 3.000 uur', 'Meestal ongeveer 4.000 tot 5.000 uur', 'Meestal ongeveer 6.000 tot 7.000 uur'],
          answer: 'Meestal een paar honderd uur of minder',
          why: 'Een jaar heeft 8.760 uur, en pieken zijn kort. Daarom is flexibiliteit zoveel waard: wie in die paar uur minder stroom gebruikt, maakt de rest van het jaar ruimte op de kabel.',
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
          q: 'Twee zonneparken met dezelfde panelen hangen aan één streng. Park A is afgetopt. Park B is aangesloten op het volle piekvermogen en regelt op verzoek terug, tegen vergoeding. Op een heldere middag heeft de streng ruimte over. Wat gebeurt er?',
          options: ['Beide leveren volop, want terugregelen speelt pas als het net vol zit', 'Beide blijven begrensd, want zo’n afspraak geeft een park vooraf een vast plafond', 'A levert volop, terwijl B wacht, want B mag pas invoeden na een verzoek', 'B levert volop, terwijl A begrensd blijft, want de grens van A staat vast'],
          answer: 'B levert volop, terwijl A begrensd blijft, want de grens van A staat vast',
          hint: 'Bedenk wanneer elk van de twee regelingen effect heeft.',
          why: 'Aftoppen is een vaste vorm van terugregelen: de kleinere aansluiting houdt park A ook tegen als de streng ruimte heeft. Park B regelt terug als erom gevraagd wordt, dus bij ruimte op de streng kan het volop leveren.',
        },
        {
          lintOk: 'Capaciteitskaarten zijn ook een gezamenlijk product van de netbeheerders; ze worden met GOPACS verward.',
          q: 'De Nederlandse netbeheerders hebben samen een platform, GOPACS. Waar gebruiken ze dat vooral voor?',
          hint: 'GOPACS is iets wat de netbeheerders delen. Welk probleem kunnen ze alleen met hulp van marktpartijen oplossen?',
          options: ['Kaarten publiceren waarop je ziet waar het net vol is', 'Aansluitkosten factureren aan nieuwe klanten', 'Bedrijven betalen om een vol stuk net te ontlasten', 'Kabelwerk van de netbeheerders plannen'],
          answer: 'Bedrijven betalen om een vol stuk net te ontlasten',
          why: 'Een bedrijf in het volle gebied gebruikt minder, een bedrijf erbuiten juist meer. Zo verdwijnt het knelpunt, en blijven vraag en aanbod in het land gelijk. Die ruil heet redispatch.',
        },
        {
          q: 'Een netbeheerder zegt dat een kabel vol is. Toch kunnen er veel nieuwe klanten bij als een paar bedrijven af en toe minder stroom gebruiken. Hoe kan dat?',
          options: ['De kabel is maar zelden echt helemaal vol', 'Flexibele klanten betalen een hoger tarief', 'Flexibiliteit verlaagt de spanning in het net', 'TenneT neemt de piek dan over'],
          answer: 'De kabel is maar zelden echt helemaal vol',
          why: 'De drukste uren bepalen of een kabel vol heet. Gebruiken bedrijven juist dan minder, dan komt er in alle andere uren ruimte vrij die er al was, maar die niemand mocht gebruiken.',
        },
        {
          q: 'Wat is voor een netbeheerder het grootste praktische risico van flexcontracten?',
          options: ['Ze vragen de klant om een zwaardere netaansluiting', 'De klant regelt niet echt terug als het moet', 'De landelijke balans raakt verstoord zodra de klant terugregelt', 'De kabel mag tijdens de looptijd van het contract niet worden verzwaard'],
          answer: 'De klant regelt niet echt terug als het moet',
          why: 'Flex is alleen echt als het geleverd en gemeten wordt; anders raakt de kabel alsnog overbelast. Verzwaren mag ondertussen gewoon doorgaan, en bij redispatch houdt een tegenbod de balans in orde.',
        },
        {
          q: 'Koppel elk contract aan wat het regelt.',
          kind: 'match',
          pairs: [
            ['Tijdsafhankelijk contract', 'Gegarandeerde capaciteit alleen buiten bepaalde uren, zoals de avondpiek'],
            ['Capaciteitsbeperkingscontract (CBC)', 'De klant krijgt betaald om onder een grens te blijven; kende alleen beperken'],
            ['Capaciteitssturingscontract (CSC)', 'De klant beperkt of verhoogt zijn gebruik op afroep; verruimt wat het CBC kon'],
          ],
          why: 'De namen en voorwaarden veranderen, dus check de actuele regels: het CSC verruimt het CBC, want het kent ook verhogen.',
        },
        {
          q: 'Een gebied zit vol. De netbeheerder lost dat op met redispatch via het platform GOPACS. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het congestiegebied wordt afgesloten van het landelijke net', 'Eén partij binnen het congestiegebied regelt omlaag', 'Eén partij buiten het congestiegebied regelt omhoog', 'De landelijke balans blijft kloppen'],
          answers: ['Eén partij binnen het congestiegebied regelt omlaag', 'Eén partij buiten het congestiegebied regelt omhoog', 'De landelijke balans blijft kloppen'],
          why: 'Redispatch koppelt een bod binnen het gebied aan een tegenbod erbuiten, zodat het knelpunt verdwijnt en de landelijke balans klopt.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van congestiemanagement bij een voorspelde piek in volgorde.',
          kind: 'order',
          items: [
            'De netbeheerder voorspelt de piek een dag vooruit',
            'Hij roept de flexibele klanten op',
            'De klanten beperken hun gebruik of invoeding',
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
          q: 'Er komt een grote batterij in een congestiegebied. Helpt die dan vanzelf tegen de congestie?',
          options: ['Ja, een batterij in het gebied haalt de piek weg', 'Ja, bij een batterij groter dan 10 MW bij het onderstation', 'Nee, batterijen helpen niet tegen congestie', 'Nee: op marktprijzen laadt hij soms in de piek'],
          answer: 'Nee: op marktprijzen laadt hij soms in de piek',
          why: 'Landelijke prijzen en lokale congestie zijn verschillende signalen; ze lopen niet altijd gelijk.',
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
          q: 'Achter een knelpunt staat een batterij met veel MWh, maar met een bescheiden vermogen in MW. Op een avond komt de kabel korte tijd boven zijn grens, met veel meer MW dan het vermogen van de batterij. Wat moet de netplanner verwachten?',
          options: ['De overbelasting is gedekt, want met zoveel MWh kan hij even meer vermogen leveren', 'De overbelasting is gedekt, want zo’n korte tijd vraagt weinig van zijn MWh', 'Een deel van de overbelasting blijft, want de batterij levert niet sneller dan zijn MW', 'Een deel van de overbelasting blijft, want een batterij reageert te traag op zo’n korte piek'],
          answer: 'Een deel van de overbelasting blijft, want de batterij levert niet sneller dan zijn MW',
          hint: 'Vraag je af waar elk van de twee getallen van de batterij een grens aan stelt.',
          why: 'MW is hoe snel de batterij kan leveren en MWh is hoeveel erin past. Veel opgeslagen energie maakt dat tempo niet hoger, dus wat boven zijn MW uitkomt blijft op de kabel staan.',
        },
        {
          q: 'Een netbeheerder wil een avondpiek van vier uur met een batterij opvangen. Waar moet hij vooral op letten bij de keuze?',
          options: ['Dat de batterij genoeg MWh heeft, niet alleen genoeg MW', 'Dat de batterij zo klein mogelijk is, om kosten te besparen', 'Dat de batterij genoeg MW heeft, want vermogen bepaalt alles', 'Dat de batterij op de day-aheadmarkt kan handelen'],
          answer: 'Dat de batterij genoeg MWh heeft, niet alleen genoeg MW',
          why: 'Vermogen (MW) zegt hoe snel hij kan ontladen, energie (MWh) hoe lang. Een piek van meerdere uren vraagt om genoeg MWh, niet alleen om genoeg MW.',
        },
        {
          q: 'Onder welke omstandigheid maakt een netbatterij lokale congestie in een gebied het eerst erger?',
          options: ['Als hij een aansluiting deelt met een zonnepark', 'Als de netbeheerder hem via een contract stuurt', 'Als hij achter de meter de pieken van een fabriek aftopt', 'Als hij vrij op landelijke prijzen handelt'],
          answer: 'Als hij vrij op landelijke prijzen handelt',
          why: 'Prijzen volgen het landelijke systeem, dus hij laadt misschien net als het lokale net het volst is.',
        },
        {
          q: 'De eigenaar van een batterij tekent een contract: 85% van de uren in het jaar mag hij zeker stroom afnemen en leveren. Wat geeft hij daarmee op?',
          options: ['Al het leveren van stroom, tot het contract afloopt', 'De zekerheid in de overige 15% van de uren', '15% van het vermogen, het hele jaar door', 'De vrijheid om op de stroommarkt te handelen'],
          answer: 'De zekerheid in de overige 15% van de uren',
          why: 'In die 15% mag de netbeheerder hem beperken. In ruil daarvoor kan hij eerder worden aangesloten. Het gaat over uren, niet over een kleiner vermogen; in de andere uren mag hij gewoon handelen.',
        },
        {
          q: 'Een netbeheerder zet een batterij in bij een knelpunt. Waar helpt die het net? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Als hij ’s avonds vol laadt, op het moment van de lokale piek', 'Achter de meter, als hij de afnamepiek van een fabriek aftopt', 'In een gebied vol zon, waar hij ’s middags laadt en ’s avonds ontlaadt', 'Als hij gestuurd wordt op de landelijke prijs in plaats van op het knelpunt', 'Op een druk LS-station, als een kleine batterij een trafowissel een paar jaar uitstelt'],
          answers: ['Achter de meter, als hij de afnamepiek van een fabriek aftopt', 'In een gebied vol zon, waar hij ’s middags laadt en ’s avonds ontlaadt', 'Op een druk LS-station, als een kleine batterij een trafowissel een paar jaar uitstelt'],
          why: 'Een batterij helpt als hij op het lokale knelpunt wordt gestuurd: de afnamepiek van een fabriek aftoppen, zon van de middag naar de avond verschuiven, of een trafowissel uitstellen. Laden in de lokale piek of alleen op landelijke prijs sturen werkt averechts.',
        },
        {
          q: 'Waarom kan een netbeheerder niet zelf batterijen bezitten en bedrijven om congestie op te lossen?',
          options: ['De richtlijn verbiedt dat op smalle uitzonderingen na; sturing gaat via contracten', 'Volgens de Europese richtlijn is batterijbezit voorbehouden aan overheden', 'Batterijen zijn voor een netbeheerder te duur om ooit rendabel te zijn', 'Een batterij kan technisch geen invoedingscongestie verlichten, wel afname'],
          answer: 'De richtlijn verbiedt dat op smalle uitzonderingen na; sturing gaat via contracten',
          why: 'Netbeheerders mogen batterijen volgens de Europese richtlijn (2019/944) op smalle uitzonderingen na niet zelf bezitten of bedrijven. Ze sturen dus via contracten en prijzen, en dan is de vraag wie in het piekuur beslist.',
        },
      ],
      practice: [
        {
          q: 'Een wijkstation is op winteravonden te zwaar belast en iemand stelt een buurtbatterij voor. Zet op volgorde hoe je dat beoordeelt.',
          kind: 'order',
          items: [
            'Het overbelaste vermogen en de duur van het piekvenster bepalen',
            'Toetsen of vermogen en energie van de batterij passen',
            'Kijken hoeveel jaar de groei van de piek de batterij nog toereikend laat',
          ],
          why: 'Eerst weet je hoe groot en hoe lang de overbelasting is, dan toets je of de batterij past, en tot slot kijk je hoe lang de oplossing meegaat.',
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
          q: 'Een verzwaring van €6 miljoen kan met flexcontracten drie jaar later. Wat is de belangrijkste winst van dat uitstel?',
          options: ['De verzwaring blijkt daarna niet meer nodig te zijn, ook niet op termijn', 'De ACM betaalt de flexkosten achteraf grotendeels aan je terug', 'Je hebt geen vangnet meer nodig voor als de flex niet komt', 'Het geld wordt later uitgegeven, en dat scheelt rente'],
          answer: 'Het geld wordt later uitgegeven, en dat scheelt rente',
          why: 'Uitstel verschuift de investering; geld dat je later uitgeeft is vandaag minder waard.',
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
          q: 'Een verzwaring van €10 miljoen wordt een jaar uitgesteld bij een discontovoet van 5%. Wat is de beste manier om de winst van dat jaar snel in te schatten?',
          options: ['Als het volledige bedrag, want het geld is een jaar niet uitgegeven', 'Als een paar procent van de investering: investering maal discontovoet', 'Als de jaarkosten van de flex gedeeld door de discontovoet', 'Als niets, want de verzwaring moet er toch komen'],
          answer: 'Als een paar procent van de investering: investering maal discontovoet',
          why: 'Een jaar later uitgeven scheelt de rente op het bedrag: investering maal discontovoet, hier zo’n €500.000. Het volledige bedrag scheelt het niet, want de verzwaring komt er alsnog.',
        },
        {
          q: 'Een netbeheerder betaalt een klant voor flexibiliteit om een verzwaring uit te stellen. Welke uitleg hoort bij elk begrip?',
          kind: 'match',
          pairs: [
            ['Beschikbaarheidsvergoeding', 'Een bedrag per kW per jaar om klaar te staan'],
            ['Activeringsvergoeding', 'Een bedrag per keer of per MWh dat de klant echt schuift'],
            ['Omslagjaar', 'Het jaar waarin flex per jaar meer kost dan het uitstel oplevert'],
          ],
          why: 'Flex kost een vaste vergoeding om klaar te staan en een vergoeding voor het echt schuiven; het omslagjaar is het jaar waarin die kosten het uitstel overtreffen.',
        },
        {
          q: 'Een netbeheerder stelt een kabelverzwaring uit en koopt in plaats daarvan flex in. Wanneer stopt het uitstellen met flex met lonen?',
          options: ['Als de klant met flex een hoger tarief betaalt', 'Als de flex per jaar meer kost dan het uitstel', 'Na vijf jaar, volgens de Systeemcode', 'Als de kabel meer dan 80% belast is'],
          answer: 'Als de flex per jaar meer kost dan het uitstel',
          why: 'Vanaf dat omslagjaar is bouwen goedkoper dan blijven schuiven.',
        },
        {
          q: 'Een netbeheerder koopt flex in voor een knelpunt dat blijft groeien. Waarom wordt flex op een groeiend knelpunt elk jaar duurder?',
          options: ['Elk jaar zijn er meer uren en MW boven de grens', 'De ACM verhoogt de gereguleerde flexprijs elk jaar een beetje', 'Batterijen slijten en worden elk jaar duurder om te vervangen', 'Klanten worden elk jaar minder flexibel en vragen meer geld'],
          answer: 'Elk jaar zijn er meer uren en MW boven de grens',
          why: 'De belastingduurkromme schuift omhoog, dus er moet vaker en meer geschoven worden.',
        },
        {
          q: 'Een netbeheerder stelt een zwaardere kabel uit. In plaats daarvan gebruiken klanten op drukke uren minder stroom (flex). Wat zet je klaar voor als ze dat een keer niet doen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe berekening waarin de kabel later nodig is', 'Een plan voor wie er bij nood wordt afgeschakeld', 'Een route om stroom via andere kabels te leiden', 'Een plan waarin de zwaardere kabel is geschrapt', 'Een mobiele trafo om neer te zetten'],
          answers: ['Een plan voor wie er bij nood wordt afgeschakeld', 'Een route om stroom via andere kabels te leiden', 'Een mobiele trafo om neer te zetten'],
          why: 'Doet een klant niet mee in een koude week, dan moet je die dag iets kunnen doen: omschakelen, een mobiele trafo neerzetten of in nood afschakelen. Een andere berekening of een geschrapte kabel haalt die avond geen stroom van het net.',
        },
        {
          q: 'Van 2027 tot 2031 geldt voor netbeheerders kostengebaseerde regulering. Wat betekent die voor flexcontracten, vergeleken met investeringen?',
          options: ['Flexcontracten krijgen een lager rendement dan verzwaringen van de kabel', 'Investeringen in kabels komen in aanmerking voor vergoeding, flexcontracten niet', 'De netbeheerder krijgt efficiënte kosten terug, ook die van flexcontracten', 'Flexcontracten moeten uit de winst van de netbeheerder betaald worden'],
          answer: 'De netbeheerder krijgt efficiënte kosten terug, ook die van flexcontracten',
          why: 'Onder kostengebaseerde regulering krijgen netbeheerders efficiënte kosten terug, of het nu investeringen of flexcontracten zijn.',
        },
      ],
      practice: [
        {
          q: 'Klanten betalen om minder stroom te gebruiken (flex) is nu goedkoper dan een zwaardere kabel. Over drie jaar is het duurder, en een kabel vraagt jaren voorbereiding. Wat is de beste planning?',
          options: ['Over drie jaar beginnen met de kabel, als flex te duur wordt, en dan snel bouwen', 'De flex blijven verlengen tot de zwaardere kabel niet meer nodig is', 'De kabel schrappen, omdat flex nu goedkoper is, en verder niets regelen', 'Nu voorbereiden, zodat de kabel er over drie jaar ligt, met een noodplan voor de flex'],
          answer: 'Nu voorbereiden, zodat de kabel er over drie jaar ligt, met een noodplan voor de flex',
          why: 'Wacht je tot flex te duur is, dan betaal je die hoge prijs nog jaren door terwijl de kabel wordt voorbereid. Het noodplan is er voor als klanten in die drie jaar een keer niet leveren.',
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

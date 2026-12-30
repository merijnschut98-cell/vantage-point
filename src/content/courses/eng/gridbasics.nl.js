// eng.gridbasics (NL): Het elektriciteitsnet, 4 onderwerpen × 4 niveaus: vermogen, belasting en spanning; het net van hoog naar laag; rollen, regels en geld; netcongestie en de energietransitie.
export default {
  lessons: [
    {
      id: 'eng.gridbasics.basics',
      gist: 'Vermogen is spanning × stroom en energie is vermogen × tijd; je betaalt per kWh, maar het net wordt gebouwd voor kW.',
      title: 'Volt, ampère, watt en kWh',
      pre: [
        {
          q: 'Een gemiddeld Nederlands huishouden verbruikt zo’n 2.700 kWh stroom per jaar. Wat is het gemiddelde vermogen over het jaar?',
          options: ['Zo’n 3 kW', 'Zo’n 0,3 kW', 'Zo’n 30 kW', 'Zo’n 2,7 kW'],
          answer: 'Zo’n 0,3 kW',
          why: '2.700 kWh verdeeld over de 8.760 uur van een jaar is zo’n 0,31 kW. De pieken zijn veel hoger, en daar moet het net op gebouwd zijn.',
        },
      ],
      parts: [
        {
          id: 'push',
          model: { id: 'eng.gridbasics.basics.push', after: 0 },
          title: 'Druk, stroming en vermogen',
          teach: [
            'Denk aan een waterleiding. Spanning (V, volt) is de druk: hoe hard de elektriciteit duwt. Stroomsterkte (A, ampère), kortweg stroom, is hoeveel er doorheen stroomt, zoals liters per seconde. Vermogen (W, watt) is hoe snel er energie wordt gebruikt: spanning maal stroom.\n\nEen waterkoker van 2.000 W op 230 V trekt zo’n 8,7 A. Waarom die ampères ertoe doen: hoe meer stroom, hoe warmer een draad wordt. Een zekering schakelt uit voordat de draad te heet wordt. Grote vermogens tel je in kilowatt (kW): 1 kW is 1.000 W.',
          ],
          why: [
            'Een dichte kraan met veel druk levert geen water, en een open kraan zonder druk ook niet. Alleen met druk én doorstroming gebeurt er iets. Daarom is vermogen druk maal stroom.',
          ],
          whyMore: [
            'Stroom is een stroom van kleine deeltjes, elektronen, door het metaal. Onderweg botsen ze op de atomen en geven daar een beetje energie als warmte af. Meer stroom is meer botsingen, dus een warmere draad.',
          ],
          simpler: [
            'Denk aan een fietspomp. Hoe harder je duwt, hoe meer druk; hoe sneller de lucht de band in stroomt, hoe meer lucht per seconde. Het werk dat je doet hangt van allebei af. Bij elektriciteit is de druk de spanning, de stroming de stroom en samen geven ze het vermogen.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'kwh',
          title: 'kW is niet kWh',
          teach: [
            'Energie is vermogen maal tijd, in kilowattuur (kWh). Laat die waterkoker van 2 kW drie minuten koken, dan gebruikt hij zo’n 0,1 kWh.\n\nJe energierekening telt kWh: hoeveel je in totaal hebt gebruikt. Het net kijkt naar iets anders: hoeveel kW er op één moment door de kabel moet. Een kabel moet het drukste moment van het jaar aankunnen, niet het jaartotaal. kW en kWh door elkaar halen is de meest gemaakte fout in gesprekken over het net.',
          ],
          why: [
            'Een kabel kan niet sparen. Ruimte die hij ’s nachts overhoudt, kun je niet bewaren voor de avond. De drukste minuut bepaalt wat hij moet aankunnen, terwijl je rekening gewoon alles optelt.',
          ],
          simpler: [
            'Denk aan een snelweg. De rekening is het totale aantal auto’s dat in een jaar voorbijkomt. Maar of de weg vastloopt, hangt af van hoeveel auto’s er tijdens de spits tegelijk op staan. Die drukte op één moment is kW, het totaal over de tijd is kWh.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'ac',
          title: 'Waarom het net wisselstroom gebruikt',
          teach: [
            'Het net werkt met wisselstroom (AC): de spanning gaat 50 keer per seconde heen en weer, 50 hertz (Hz). Een batterij en een zonnepaneel geven gelijkstroom (DC, direct current), die maar één kant op stroomt.\n\nWisselstroom won om één reden: een transformator kan wisselspanning makkelijk omhoog en omlaag zetten. Zo’n transformator is in de kern twee draadspoelen om een ijzeren kern.',
            'Waarom dat zo handig is: bij een hogere spanning heb je voor hetzelfde vermogen minder stroom nodig. Minder stroom betekent minder warmte in de draad, dus minder verlies.\n\nDaarom reist elektriciteit over lange afstand op hoge spanning. Vlak bij je huis zet een transformator hem weer omlaag naar 230 V.',
          ],
          why: [
            'Een transformator geeft energie door via magnetisme, en dat werkt alleen bij stroom die steeds van richting wisselt. Bij wisselstroom bouwt het magnetisme zich steeds op en af, en dat wekt in de tweede spoel stroom op. Gelijkstroom doet niets.',
            'Warmte in een draad komt van de stroom, niet van de spanning. Hetzelfde vermogen kun je sturen met veel druk en weinig stroom, of met weinig druk en veel stroom. Kies je het eerste, dan blijft de draad koel.',
          ],
          simpler: [
            'Denk aan twee tandwielen die in elkaar grijpen. Alleen als het ene wiel steeds draait, neemt het andere iets mee. Een transformator werkt zo: de wisselende stroom in de ene spoel stuurt de andere spoel aan. Een stroom die maar één kant op gaat, geeft niets door.',
            'Denk aan een vracht zand die je moet verplaatsen. Met een enorme vrachtwagen rijd je één keer, met een kruiwagen heel vaak en dat kost veel moeite. Hoge spanning is de vrachtwagen: weinig stroom voor dezelfde lading, dus weinig warmte onderweg. Vlak bij huis gaat de spanning weer omlaag.',
          ],
          ask: ['r3'],
        },
        {
          id: 'phases',
          title: 'Drie fasen',
          teach: [
            'Het grootste deel van het net is driefasig. Er lopen drie spanningvoerende draden, de fasen, plus een terugleider, de nul. Elke fase is wisselstroom, maar de drie bereiken hun hoogste punt om de beurt, steeds een derde trilling na elkaar.\n\nTussen een fase en de nul staat 230 V: dat is je stopcontact. Tussen twee fasen staat 400 V. Zware apparaten zoals een warmtepomp of een laadpaal gebruiken alle drie de fasen. Zo krijgen ze veel vermogen, zonder dat één draad te veel stroom hoeft te dragen.',
          ],
          why: [
            'Met drie draden die om de beurt hun hoogste punt hebben, duwt er altijd wel een. Zo loopt het vermogen gelijkmatig en deel je het werk over drie draden in plaats van één dikke draad.',
          ],
          whyMore: [
            'Twee fasen bereiken hun hoogste punt niet tegelijk. Daardoor is het verschil tussen twee fasen groter dan tussen één fase en de nul. Daar komt 400 V in plaats van 230 V vandaan.',
          ],
          simpler: [
            'Denk aan drie mensen die om de beurt aan een zwengel draaien. Er duwt altijd wel iemand, dus het gaat soepel en niemand hoeft heel zwaar te tillen. Drie draden die om de beurt hun hoogste punt hebben, werken zo. Zware apparaten delen het werk over alle drie.',
          ],
          ask: ['r2'],
        },
        {
          id: 'connection',
          title: 'Wat 3 × 25 A betekent',
          teach: [
            'Een gangbare huisaansluiting in Nederland is 3 × 25 A: drie fasen van elk hooguit 25 ampère. Dat maximum bewaakt de hoofdzekering (main fuse) in de meterkast: trekt het huis meer, dan schakelt die uit.\n\nOmgerekend kan het huis zo’n 17 kVA tegelijk trekken. Netbeheerders tellen in kVA (kilovoltampère) in plaats van kW; voor een woning is dat bijna hetzelfde getal.\n\nOudere woningen hebben soms 1 × 35 A: één fase, dus minder ruimte. Normaal gebruikt een huis maar een klein deel van zijn maximum.',
            'Waar komt die stroom vandaan? Onder de stoep ligt een kabel die tientallen huizen voedt: de laagspanningskabel, kortweg LS-kabel. Die begint in het netstation, een huisje in de wijk met een transformator erin.\n\nDie transformator zet de middenspanning (MS) van zo’n 10.000 V omlaag naar de spanning van je huis. Engineers zeggen kortweg LS en MS.',
          ],
          why: [
            'Elke draad wordt warm van de stroom die erdoor gaat. De zekering ligt daarom vast op een maximale stroom per fase. Vermenigvuldig die stroom met de spanning van alle drie de fasen, en je krijgt het maximale vermogen.',
            'Hoge spanning is handig voor transport, maar te gevaarlijk voor apparaten thuis. Daarom brengt een station in de wijk de spanning terug. Vanuit dat punt lopen kabels langs de huizen, dus alle huizen delen dezelfde kabel.',
          ],
          simpler: [
            'Denk aan een winkel met deuren waar maar zoveel mensen tegelijk doorheen kunnen. De zekering is zo’n deur: hij laat per fase een maximale stroom door. Een huis met drie fasen heeft drie van die deuren en kan dus meer aan dan één. Wordt het te druk, dan gaat de deur dicht.',
            'Denk aan een grote waterleiding onder de weg met aftakkingen naar elke straat. Het netstation is het punt waar de hoofdleiding op een zachtere druk wordt gezet voor de woonstraat. Daarna lopen de leidingen langs de huizen, en alle huizen in die straat delen dezelfde leiding.',
          ],
          ask: ['r1'],
        },
        {
          id: 'peak',
          title: 'De avondpiek',
          example: {
            kind: 'worked',
            text: 'Een gezin in Den Bosch verbruikt 2.700 kWh per jaar, gemiddeld maar zo’n 0,31 kW. Om 18:00 uur staan de oven, de waterkoker en de vaatwasser tegelijk aan: samen 7 kW.\n\nKomt er een elektrische auto bij die laadt op 11 kW, dan trekt het huis 18 kW. Dat is meer dan de 17 kVA die de aansluiting van 3 × 25 A toelaat, en de hoofdzekering schakelt uit.\n\nHet jaarverbruik is bescheiden; de piek is wat de kabels en zekeringen moeten dragen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Kijk niet naar de kWh, kijk naar de piek. Het jaartotaal interesseert de kabel niks.”',
      recall: [
        {
          q: 'Een elektrische boiler krijgt een verwarmingselement met veel meer vermogen. Er moet evenveel water warm worden; warmteverlies telt niet mee. Wat verandert er?',
          options: [
            'Meer kW, even lang aan, dus veel meer kWh',
            'Meer kW, korter aan, dus veel minder kWh',
            'Meer kW, korter aan, dus evenveel kWh',
            'Evenveel kW, korter aan, dus minder kWh',
          ],
          answer: 'Meer kW, korter aan, dus evenveel kWh',
          hint: 'Vraag je af wat het water nodig heeft, en wat de kabel merkt zolang het element aan staat.',
          why: 'Energie is vermogen maal tijd. Het water vraagt evenveel energie, dus een zwaarder element trekt korter meer kW. De aansluiting merkt de kW op dat moment, de rekening telt de kWh.',
        },
        {
          q: 'Een huis heeft een aansluiting van 3 × 25 A. De bewoner vraagt wat bepaalt hoeveel hij op één moment kan trekken. Wat zeg je?',
          options: [
            'Het aantal kWh dat het huis vorig jaar gebruikte',
            'De hoofdzekering: 25 A op elk van de drie fasen',
            'De lengte van de straatkabel naar het huis',
            'Het aantal apparaten in het huis',
          ],
          answer: 'De hoofdzekering: 25 A op elk van de drie fasen',
          why: 'De hoofdzekering begrenst de stroom per fase, en dus het vermogen op één moment. Het jaarverbruik zegt hoeveel energie er in totaal ging, niet hoeveel er tegelijk kan.',
        },
        {
          q: 'In een meterkast komen drie stroomdraden (fasen) binnen en één nuldraad. Tussen een fase en de nul staat 230 volt. Een installateur sluit een warmtepomp aan op twee fasen, zonder de nul. Welke spanning krijgt die?',
          options: ['230 volt, want een fase levert 230 volt', '460 volt, want twee keer 230 is 460', '0 volt, want zonder nul loopt er geen stroom', '400 volt, want de fasen lopen niet gelijk op'],
          answer: '400 volt, want de fasen lopen niet gelijk op',
          why: 'De spanning op de fasen gaat om de beurt op en neer. Als de ene op zijn hoogst is, zijn de andere twee dat niet. Het verschil tussen twee fasen is daardoor groter dan 230 volt, maar nooit twee keer zoveel: ongeveer 400 volt. Zware apparaten gebruiken dat, want dan is er minder stroom nodig.',
        },
        {
          q: 'Een collega vraagt waarom het net wisselstroom gebruikt, terwijl zonnepanelen gelijkstroom maken. Wat is de kern van je antwoord?',
          hint: 'Denk aan de lange weg van een windpark naar je stopcontact. Wat maakt het mogelijk veel vermogen met weinig verlies te vervoeren?',
          options: [
            'Een transformator kan wisselspanning omhoog en omlaag zetten',
            'Wisselstroom is veiliger om aan te raken dan gelijkstroom, dus kies je die in huis',
            'Wisselstroom kun je goed in batterijen opslaan voor de avond',
            'Huishoudelijke apparaten kunnen niet op gelijkstroom werken',
          ],
          answer: 'Een transformator kan wisselspanning omhoog en omlaag zetten',
          why: 'Met een transformator reist stroom op hoge spanning, met weinig verlies, en gaat hij vlak bij huis weer omlaag. Batterijen slaan juist gelijkstroom op.',
        },
        {
          q: 'Je legt elektriciteit uit met vier voorbeelden uit een huis. Welk woord hoort bij elk voorbeeld?',
          kind: 'match',
          pairs: [['Spanning', 'Staat op een stopcontact, ook als er niets in zit'], ['Stroom', 'Loopt pas door het snoer als je de lamp aanzet'], ['Vermogen', 'Is bij een waterkoker veel hoger dan bij een ledlamp'], ['Kilowatt', 'De eenheid waarin je een groot apparaat vergelijkt met een klein']],
          why: 'Spanning is de druk, en die staat er ook als er niets stroomt. Stroom loopt pas als de kring gesloten is, dus als het apparaat aan staat. Vermogen is spanning maal stroom: hoe snel een apparaat energie gebruikt. Dat tel je bij grote apparaten in kilowatt, 1.000 watt.',
        },
        {
          q: 'Een gezin met een aansluiting van 3 × 25 A heeft een bescheiden jaarverbruik, maar om 18:00 uur, midden in het pannenkoeken bakken, schakelt de hoofdzekering uit. Welke uitspraken kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het jaarverbruik bepaalt wat de hoofdzekering kan dragen', 'Er stonden apparaten tegelijk aan, dus het vermogen op dat moment was hoog', 'De aansluiting laat op één moment maximaal zo’n 17 kVA toe', 'Een bescheiden jaarverbruik sluit een hoge piek uit'],
          answers: ['Er stonden apparaten tegelijk aan, dus het vermogen op dat moment was hoog', 'De aansluiting laat op één moment maximaal zo’n 17 kVA toe'],
          why: 'Een zekering reageert op het vermogen op één moment, niet op het jaarverbruik. Een bescheiden jaartotaal kan een hoge piek verbergen.',
        },
      ],
      practice: [
        {
          q: 'Je vergelijkt elektriciteit met water in een leiding. In de leiding staat veel druk, maar er komt maar een dun straaltje uit. Wat komt daarmee overeen bij elektriciteit?',
          options: [
            'Hoge stroom zonder spanning',
            'Lage spanning met heel veel vermogen',
            'Hoge spanning met heel weinig stroom',
            'Hoge energie zonder vermogen',
          ],
          answer: 'Hoge spanning met heel weinig stroom',
          why: 'Druk is spanning en doorstroming is stroom. Hoge druk met een straaltje is hoge spanning met weinig stroom, dus een laag vermogen.',
        },
        {
          q: 'Een buurman zegt: “Mijn warmtepomp gebruikt 6 kW per jaar.” Wat is de beste manier om dat recht te zetten?',
          hint: 'Vergelijk met een auto: snelheid is iets anders dan de afstand die je in een jaar rijdt. Wat is hier wat?',
          kind: 'best',
          options: [
            'Zeg het liever in ampère, want dat ziet de zekering',
            'Benoem de verwarring: kW is vermogen op een moment, jaarverbruik is kWh',
            'Laat het zo, want kW en kWh betekenen in de praktijk hetzelfde',
            'Vraag hoeveel uur hij draait, zodat het getal om te rekenen is naar kWh',
          ],
          answer: 'Benoem de verwarring: kW is vermogen op een moment, jaarverbruik is kWh',
          close: 'Vraag hoeveel uur hij draait, zodat het getal om te rekenen is naar kWh',
          why: 'Hij haalt twee dingen door elkaar: kW is vermogen op één moment, en een jaarcijfer hoort in kWh. Als je dat eerst zegt, begrijpt hij ook waarom de uren tellen. Meteen naar de uren vragen is goed bij iemand die het verschil al kent en zich alleen versprak.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kick-off bij een regionale netbeheerder, het bedrijf dat de kabels in jouw regio beheert. Een planner zegt: “Deze wijk verbruikt maar 3 GWh per jaar (3 miljoen kWh), er is dus ruimte zat.” Een netontwerper fronst.',
        ask: 'Wat vraag je om de zorg van de netontwerper te begrijpen?',
        model: 'Zit de grens in de energie over het jaar, of in de piek op bepaalde momenten? Als kabels en transformatoren op kW gebouwd zijn, zegt 3 GWh weinig: het gaat om de hoogste belasting, bijvoorbeeld op een koude winteravond. Hebben we piekmetingen voor deze wijk?',
        rubric: [
          'Maakt onderscheid tussen energie (kWh) en vermogen (kW)',
          'Vraagt naar het piekmoment in plaats van het jaartotaal',
          'Vraagt om piekmetingen',
        ],
      },
      sayIt: 'Leg een vriend in 60 seconden het verschil uit tussen kW en kWh, en waarom het net om kW draait.',
      terms: [
        {
          term: 'Spanning',
          def: 'De elektrische druk, in volt (V); 230 V tussen fase en nul in een Nederlands huis.',
        },
        {
          term: 'Stroomsterkte',
          def: 'Hoeveel elektriciteit er doorstroomt, in ampère (A), kortweg stroom; die verwarmt kabels en laat zekeringen uitschakelen.',
        },
        {
          term: 'kW',
          def: 'Kilowatt, 1.000 W: vermogen, hoe snel je energie gebruikt.',
        },
        {
          term: 'kWh',
          def: 'Kilowattuur: energie, vermogen × tijd; daar rekent de energierekening mee.',
        },
        {
          term: 'Wisselstroom',
          def: 'AC: stroom die in Europa 50 keer per seconde (50 Hz) van richting wisselt; transformatoren kunnen de spanning ervan omzetten.',
        },
        {
          term: 'Driefasig',
          def: 'Drie wisselstroomdraden die om de beurt hun hoogste punt bereiken, plus nul; 230 V fase-nul, 400 V fase-fase.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.load',
      gist: 'Netcomponenten hebben een capaciteit in kVA; gelijktijdigheid is het deel van ieders maximum dat tegelijk optreedt, en warmtepompen en auto’s drijven dat omhoog.',
      film: 'eng.gridbasics.load',
      title: 'Capaciteit, piekbelasting en gelijktijdigheid',
      pre: [
        {
          q: 'In een straat staan 100 woningen. Elke woning kan hooguit 17 kW tegelijk gebruiken. Met welke piek voor de hele straat rekende een netplanner vroeger, vóór de warmtepompen en laadpalen?',
          options: ['1.700 kW: honderd keer het maximum', 'Zo’n 850 kW: de helft van de woningen doet mee', 'Zo’n 17 kW: één woning tegelijk', 'Zo’n 150 kW: 1,5 kW per woning'],
          answer: 'Zo’n 150 kW: 1,5 kW per woning',
          why: 'De een kookt om zes uur, de ander zet om negen uur de wasmachine aan. Zelden gebruiken twee woningen op hetzelfde moment hun maximum. Planners noemen dat gelijktijdigheid. Over een hele straat bleef er zo’n 1,5 kW per woning over. Met warmtepompen gaat dat niet meer op: die draaien op een koude avond bijna allemaal tegelijk.',
        },
      ],
      parts: [
        {
          id: 'kva',
          title: 'kVA, kW en arbeidsfactor',
          teach: [
            'De capaciteit van netcomponenten geef je op in kVA, schijnbaar vermogen (apparent power): wat de kabel of transformator echt moet dragen, inclusief een deel dat alleen heen en weer stroomt (door motoren en elektronica) en geen nuttig werk doet. kW is het nuttige deel.\n\nDe verhouding kW / kVA heet de arbeidsfactor (cos φ), voor woningen meestal 0,9 tot 1. Een transformator van 400 kVA kan zo’n 360 tot 400 kW leveren.',
          ],
          why: [
            'Een kabel voelt alle stroom die erdoor gaat, ook de stroom die alleen heen en weer pendelt. Die warmt hem op zonder dat er iets nuttigs uitkomt. Daarom geef je de capaciteit in kVA, want daar zit die stroom in.',
          ],
          whyMore: [
            'Motoren en elektronica nemen steeds even energie op en geven die weer terug. Die energie pendelt tussen apparaat en net, verwarmt onderweg de kabel, maar komt nergens als werk uit.',
          ],
          simpler: [
            'Denk aan een gang in een kantoor. Mensen die van A naar B lopen, komen ergens aan: dat is kW. Maar er lopen ook mensen steeds heen en weer zonder iets te bereiken, en die staan de gang ook in de weg. De gang moet allebei aankunnen: dat is kVA.',
          ],
          ask: ['r4'],
        },
        {
          id: 'simul',
          model: { id: 'eng.gridbasics.load.simul', after: 0 },
          title: 'Gelijktijdigheid',
          teach: [
            'Gelijktijdigheid is het kernbegrip in de netplanning: welk deel van ieders maximum op hetzelfde moment optreedt. Niet elke woning gebruikt tegelijk zijn maximum.\n\nTraditioneel rekenden planners met zo’n 1 tot 1,5 kVA per woning bij piekbelasting, de hoogste belasting van het jaar, meestal op een winteravond. Dat is ver onder de 17 kVA van elke aansluiting, en daarom zijn veel oude LS-netten relatief licht uitgevoerd.',
          ],
          why: [
            'Mensen leven niet in hetzelfde ritme: de een kookt vroeg, de ander laat, en veel apparaten staan nooit aan. De maxima van alle huizen tellen dus niet op. Het net hoeft alleen aan te kunnen wat echt samenvalt.',
          ],
          simpler: [
            'Denk aan een supermarkt. Je bouwt hem niet voor het geval alle klanten van de wijk tegelijk komen, maar voor de drukste spits. Zo ook bij het net: niet elk huis gebruikt tegelijk zijn maximum, dus het net hoeft alleen aan te kunnen wat echt samenvalt.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'heatpump',
          title: 'Warmtepompen en auto’s',
          teach: [
            'Warmtepompen en elektrische auto’s veranderen dat. Op een koude avond draaien bijna alle warmtepompen tegelijk: een gelijktijdigheid van bijna 1. Auto’s laden na het werk op maximaal 11 kW per stuk.\n\nDaarom zegt het jaarverbruik van een warmtepomp weinig: het net voelt de avond, niet het jaar.',
          ],
          why: [
            'Bij vorst willen alle huizen tegelijk verwarmen, en na werktijd laadt iedereen tegelijk de auto. De oorzaak is bij iedereen gelijk, dus het gedrag valt samen.',
          ],
          simpler: [
            'Denk aan een regenbui. Als het ineens giet, pakt iedereen tegelijk zijn paraplu. Met kou is het net zo: als het vriest, gaan alle warmtepompen tegelijk aan. En na werktijd steken veel mensen tegelijk hun auto in de lader. Dan valt de drukte samen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'solar',
          title: 'Teruglevering en spanning',
          teach: [
            'Zonnepanelen geven ’s middags een nieuwe piek de andere kant op: op een zonnige dag levert elk dak tegelijk terug. Het net moet nu ruimte hebben voor pieken waar het nooit voor ontworpen is.',
            'Te veel teruglevering laat de spanning aan het eind van een lange LS-kabel stijgen. Boven zo’n 253 V (230 V plus 10%, de bovengrens in de Europese norm voor spanningskwaliteit EN 50160) schakelt de omvormer, het kastje dat de gelijkstroom van de panelen omzet naar wisselstroom voor het net, af om het net te beschermen.\n\n“Mijn panelen vallen steeds uit” is dus vaak een spanningsprobleem, geen kapotte omvormer.',
          ],
          why: [
            'De zon schijnt op alle daken tegelijk. Op een zonnige middag maken alle panelen in de straat dus tegelijk veel stroom, terwijl er dan weinig verbruik is. Het overschot kan alleen de kabel in, de andere kant op.',
            'Stroom loopt van hoge naar lage spanning. Duwen de panelen stroom het net in, dan moet hun spanning hoger zijn dan bij het netstation. Wordt die te hoog, dan schakelt de omvormer zichzelf uit om apparaten te beschermen.',
          ],
          simpler: [
            'Denk aan een regenbui op een straat vol regentonnen. Als het regent, lopen alle tonnen tegelijk vol en moet het water ergens heen. Zo ook met de zon: alle panelen maken tegelijk stroom, en wat de huizen niet gebruiken, loopt via de kabel terug het net in.',
            'Denk aan een tuinslang waar je water in terug wilt duwen. Dan moet je harder duwen dan de druk die er al staat. Een omvormer moet zijn spanning ook hoger zetten dan het net, dus de spanning loopt langs de kabel op. Wordt die te hoog, dan stopt hij uit voorzichtigheid.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'argue',
          title: 'Waar experts over discussiëren',
          teach: [
            'De open vraag is met welke gelijktijdigheid je rekent voor warmtepompen en laadpalen. Te laag, en het net raakt overbelast in de eerste koude week; te hoog, en straten gaan jaren te vroeg open. Slim laden (smart charging), dat het laden van auto’s over de nacht spreidt, kan de piek flink verlagen, maar alleen als mensen het toestaan.\n\nEen scherpe vraag: op welke gelijktijdigheid is dit plan gebaseerd, en waar komt dat getal vandaan?',
          ],
          why: [
            'Niemand weet zeker hoeveel warmtepompen en auto’s er straks tegelijk aan staan: het hangt af van weer, gedrag en nieuwe apparaten. Het getal is dus een keuze, en elke keuze verschuift risico tussen te weinig en te veel bouwen.',
          ],
          simpler: [
            'Denk aan een bruiloftsdiner: hoeveel gasten komen er echt? Bestel je voor iedereen die is uitgenodigd, dan blijft er veel over. Bestel je te weinig, dan heeft iemand honger. Het net is net zo: de aanname over wie tegelijk komt bepaalt of je te zuinig of te ruim bouwt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'station',
          title: 'Een netstation krijgt warmtepompen',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een netstation van 400 kVA voedt 150 woningen. De oude piek is zo’n 225 kVA, 56% belast.\n\nNu krijgen 50 woningen een warmtepomp van 3 kW, die op een koude avond allemaal op zo’n 80% van hun vermogen draaien: er komt zo’n 120 kVA bij. En 40 woningen laden een auto op 11 kW, waarvan zo’n 30% tegelijk: er komt zo’n 132 kVA bij.\n\nDe nieuwe piek is zo’n 477 kVA, 119% van de transformator. Het jaarverbruik groeit veel minder hard: de piek wordt meer dan twee keer zo hoog.',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De gelijktijdigheid van die warmtepompen is bijna één. Als het vriest, draaien ze allemaal.”',
      recall: [
        {
          q: 'Op een zonnige middag maken 100 woningen met zonnepanelen allemaal meer stroom dan ze gebruiken. Wat doet dat bij de transformator van hun straat?',
          options: [
            'Er verandert niets bij de transformator, want panelen verlagen gewoon het jaarverbruik',
            'Er stroomt niets meer, want de panelen vervangen het net',
            'De transformator schakelt uit om energie te besparen',
            'Er stroomt stroom terug het net in, een piek de andere kant op',
          ],
          answer: 'Er stroomt stroom terug het net in, een piek de andere kant op',
          why: 'Het overschot van elk dak stroomt tegelijk terug: een terugleverpiek de andere kant op, waar het net niet voor ontworpen is.',
        },
        {
          q: 'Een straatkabel voedt twintig huizen. Elk huis heeft een piek van 4 kW, maar op verschillende tijden. Wat belast de kabel het zwaarst?',
          hint: 'Reken per antwoord uit hoeveel kW er op de drukste tijd bij kan komen.',
          options: [
            'Eén huis verdubbelt zijn piek, en de rest blijft gelijk',
            'De twintig pieken vallen voortaan op dezelfde tijd',
            'Tien huizen verschuiven hun piek van de avond naar de nacht',
            'Er komt een huis bij, met net zo’n piek als de rest',
          ],
          answer: 'De twintig pieken vallen voortaan op dezelfde tijd',
          why: 'Vallen alle pieken samen, dan vraagt de straat 20 keer 4 kW, dus 80 kW tegelijk. Eén zwaarder huis of een extra huis voegt hooguit 4 kW toe. De kabel merkt dus vooral hoeveel er samenvalt: de gelijktijdigheid. Schuiven naar de nacht helpt juist, zolang niet iedereen naar hetzelfde uur schuift.',
        },
        {
          q: 'Een warmtepomp verbruikt over een heel jaar niet zo heel veel stroom. Toch raakt de kabel in een straat vol warmtepompen snel te zwaar belast. Hoe kan dat?',
          options: [
            'Warmtepompen werken op gelijkstroom, en die belast een kabel zwaarder',
            'Warmtepompen draaien vooral in de zomer, als de kabel al vol zit',
            'Op koude avonden draaien ze bijna allemaal op hetzelfde moment',
            'Op koude dagen sturen ze stroom terug, en dat past er niet bij',
          ],
          answer: 'Op koude avonden draaien ze bijna allemaal op hetzelfde moment',
          why: 'Als het vriest, willen alle huizen op hetzelfde moment warmte. Het kWh-getal telt een heel jaar op en laat die ene avond niet zien. De kabel moet juist die avond aankunnen.',
        },
        {
          q: 'Een bewoner woont aan het eind van een lange straat met veel zonnepanelen. Op zonnige dagen schakelt zijn omvormer steeds uit, het kastje dat de zonnestroom geschikt maakt voor het stopcontact. Wat is een waarschijnlijke oorzaak?',
          hint: 'Op een zonnige middag sturen veel daken tegelijk stroom de straat in. Wat verandert daardoor op de kabel?',
          options: [
            'De spanning in de straatkabel wordt aan het eind te hoog',
            'De slimme meter in de meterkast is kapot en schakelt hem af',
            'De panelen zijn vies, waardoor de omvormer oververhit raakt',
            'De warmtepomp van de buren trekt te veel stroom uit de kabel',
          ],
          answer: 'De spanning in de straatkabel wordt aan het eind te hoog',
          why: 'Als veel daken tegelijk terugleveren, stijgt de spanning op de straatkabel, het meest aan het eind. Komt ze boven zo’n 253 V, dan schakelt de omvormer zichzelf uit. Hij is dan niet kapot. Een warmtepomp bij de buren verlaagt de spanning juist.',
        },
        {
          q: 'Een motor trekt meer stroom uit de kabel dan hij nuttig gebruikt. Een deel gaat alleen heen en weer. Een planner heeft daar drie woorden voor. Wat betekent elk woord?',
          kind: 'match',
          pairs: [['kVA', 'Alles wat de kabel moet dragen, ook wat heen en weer gaat'], ['kW', 'Het deel dat echt werk doet'], ['Arbeidsfactor', 'Welk deel van het totaal nuttig is, zoals 0,9']],
          why: 'Ook het deel dat alleen heen en weer gaat, het blindvermogen, maakt een kabel warm. Daarom kies je een kabel op kVA en niet op kW. Bij woningen is de arbeidsfactor 0,9 tot 1, dus daar schelen kVA en kW weinig. Bij een fabriek met veel motoren kan het verschil groter zijn.',
        },
        {
          q: 'Een planner rekent uit hoe zwaar 200 nieuwe warmtepompen het net belasten. Hij moet kiezen welk deel ervan tegelijk draait, de gelijktijdigheid, en vraagt jouw advies. Wat is het beste antwoord?',
          kind: 'best',
          options: [
            'Kies een hoge waarde, want een overbelast net is erger',
            'Reken met een hoge en een lage waarde, en zoek de bron op',
            'Neem de waarde waar een andere netbeheerder mee rekent',
            'Kies een lage waarde, want de pompen draaien zelden tegelijk',
          ],
          answer: 'Reken met een hoge en een lage waarde, en zoek de bron op',
          close: 'Kies een hoge waarde, want een overbelast net is erger',
          why: 'Experts zijn het niet eens over dit getal. Kijk dus of het plan bij een hoge en een lage waarde standhoudt, en waar het getal vandaan komt. Eén hoge waarde kan straten jaren te vroeg openleggen; die keuze is wel goed als de straat nu toch al open ligt. Bij een te lage waarde moet de straat later opnieuw open.',
        },
        {
          q: 'Een wijk gaat van het gas af. Welke dingen duwen de avondpiek omhoog? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Panelen die ’s middags terugleveren', 'Warmtepompen die op een koude avond bijna allemaal draaien', 'Auto’s die na het werk laden op 11 kW per stuk', 'Veel huishoudens die om 18:00 uur koken', 'Slim laden dat auto’s over de nacht spreidt'],
          answers: ['Warmtepompen die op een koude avond bijna allemaal draaien', 'Auto’s die na het werk laden op 11 kW per stuk', 'Veel huishoudens die om 18:00 uur koken'],
          why: 'Warmtepompen, laden na het werk en koken vallen in dezelfde avonduren. Panelen geven een piek om twaalf uur, de andere kant op, en slim laden verlaagt de avondpiek.',
        },
      ],
      practice: [
        {
          q: 'In een straat komen warmtepompen en laadpalen bij. Je controleert snel of het netstation dat aankan. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Zoek op hoe hoog de piek van het station nu is',
            'Schat wat de nieuwe apparaten op het uur van die piek extra vragen',
            'Tel die extra vraag bij de piek van nu op',
            'Vergelijk die som met wat de transformator kan dragen',
          ],
          why: 'Alleen wat op hetzelfde uur valt, telt op. Daarom zoek je eerst de piek van nu en schat je daarna wat er op dát uur bij komt. Warmtepompen en laders draaien ’s avonds bijna allemaal tegelijk, dus die tellen zwaar mee.',
        },
        {
          q: 'Elk huis in een straat heeft een eigen piek, maar niet allemaal tegelijk. Een planner rekent daarom met de gelijktijdigheid. Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'De gelijktijdigheid zegt welk deel van alle pieken op hetzelfde ___ valt.',
          accept: ['moment'],
          choices: ['moment', 'spanning', 'jaar', 'fase'],
          why: 'De een kookt om vijf uur, de ander om zeven uur. Op elk moment gebruikt dus maar een deel van de straat zijn maximum. Een jaar is te lang: een kabel voelt wat er nu tegelijk loopt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een planningssessie. Een gemeente wil binnen drie jaar een hele wijk van het gas halen met warmtepompen. De planner zegt dat de netstations maar voor 50% belast zijn.',
        ask: 'Wat vraag je?',
        model: 'Vijftig procent bij welke piek, en met welke aannames? De piek van nu is met gasverwarming; met warmtepompen gaat de gelijktijdigheid op een koude avond naar 1, en komen er auto’s bij, dan kan de piek verdubbelen. Kunnen we per netstation de piek doorrekenen met de geplande warmtepompen en de verwachte auto’s, en kijken welke boven de 100% komen?',
        rubric: [
          'Zet vraagtekens bij de huidige belasting als basis voor de toekomst',
          'Noemt de hoge gelijktijdigheid van warmtepompen op koude dagen',
          'Vraagt om doorrekening per netstation met de nieuwe belasting',
        ],
      },
      sayIt: 'Leg een beleidsmedewerker van een gemeente in 60 seconden uit waarom van het gas af gaan de belasting van het stroomnet zo sterk verandert.',
      terms: [
        {
          term: 'kVA',
          def: 'Schijnbaar vermogen: wat kabels en transformatoren moeten dragen, inclusief het deel dat geen nuttig werk doet.',
        },
        {
          term: 'Arbeidsfactor',
          def: 'Cos φ: het deel van de stroom dat nuttig werk doet; laag bij licht belaste motoren.',
        },
        {
          term: 'Gelijktijdigheid',
          def: 'Het deel van ieders maximale belasting dat op hetzelfde moment optreedt.',
        },
        {
          term: 'Piekbelasting',
          def: 'De hoogste belasting in een periode; bepaalt hoe groot de componenten moeten zijn.',
        },
        {
          term: 'Omvormer',
          def: 'Het kastje dat de gelijkstroom van zonnepanelen omzet naar wisselstroom voor het net; schakelt af als de spanning te hoog wordt.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.voltage',
      gist: 'Langs een kabel zakt de spanning bij afname en stijgt hij bij teruglevering; bij de klant moet hij tussen 207 en 253 V blijven.',
      title: 'Spanning langs de kabel: daling en stijging',
      pre: [
        {
          q: 'Wat gebeurt er op een zonnige middag meestal met de spanning aan het eind van een lange straatkabel met veel zonnepanelen?',
          options: [
            'Die blijft op 230 V, want het netstation regelt hem bij',
            'Die zakt, net als op een koude winteravond',
            'Die stijgt, want de stroom loopt terug naar het station',
            'Die valt weg, omdat de omvormers de kabel ontlasten',
          ],
          answer: 'Die stijgt, want de stroom loopt terug naar het station',
          why: 'De panelen duwen stroom de andere kant op, van het laatste huis naar het station. Stroom loopt van hoge naar lage spanning, dus de spanning moet aan het eind hoger zijn. Op een winteravond loopt de stroom naar het huis toe, en dan is het juist andersom.',
        },
      ],
      parts: [
        {
          id: 'drop',
          title: 'Weerstand en spanningsdaling',
          teach: [
            'Een kabel werkt de stroom een beetje tegen. Dat heet weerstand (resistance), in ohm (Ω). Hoe langer de kabel, hoe meer weerstand; hoe dikker, hoe minder. Vergelijk het met een lange, smalle tuinslang: aan het eind komt minder druk uit dan bij de kraan.\n\nIn een kabel is die druk de spanning. Elke ampère die door de weerstand loopt, kost een beetje spanning. Dat verlies heet spanningsdaling (voltage drop), en het is simpel: stroom maal weerstand.',
            'Een voorbeeld uit een woonstraat. Op een winteravond loopt er 150 A door een straatkabel van 400 meter. Onderweg zakt de spanning daardoor zo’n 12 V.\n\nDe laatste woning krijgt dus geen 230 V maar zo’n 218 V: lampen branden iets zwakker, maar alles werkt nog. Bij een kabel die twee keer zo lang is, is het verlies ook twee keer zo groot.',
          ],
          why: [
            'Stroom bestaat uit kleine deeltjes, elektronen, die door het metaal moeten. Onderweg botsen ze op de atomen en elke botsing kost wat duw. Een langere kabel betekent meer botsingen, een dikkere kabel meer ruimte om langs elkaar te gaan.',
            'Een kabel van dubbele lengte heeft dubbel zoveel atomen op de weg, dus dubbel zoveel verlies. Meer stroom tegelijk betekent meer duw die onderweg verdwijnt. Daarom is de daling het grootst op een winteravond.',
          ],
          simpler: [
            'Denk aan een mensenmassa die door een gang moet. In een lange of smalle gang worden mensen opgehouden, in een brede gang loopt het soepel. Een kabel is zo’n gang: hoe langer en smaller, hoe meer spanning er onderweg verloren gaat. Dat verlies is stroom maal weerstand.',
            'Denk aan een emmer water die lekt terwijl je ermee loopt. Hoe verder je loopt, hoe leger hij wordt. De laatste woning in een lange straat krijgt daarom iets minder dan de eerste: zo’n 218 V. Voor lampen en apparaten is dat nog prima.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'band',
          title: 'De spanningsband',
          teach: [
            'Apparaten zijn gebouwd voor 230 V, maar kunnen wat speling aan. Daarom is er een afgesproken marge: de spanningsband (voltage band). Bij elke klant moet de spanning tussen 207 en 253 V blijven. Dat is 230 V met 10% speling naar boven of naar beneden.\n\nZakt de spanning eronder, dan kan een warmtepomp of motor gaan haperen. Komt hij erboven, dan slijten apparaten sneller en schakelen omvormers van zonnepanelen zichzelf uit.',
            'De ACM, de toezichthouder op de energiemarkt, legt die band vast voor elke netbeheerder. Een korte uitschieter is geen overtreding: de spanning wordt beoordeeld in gemiddelden van tien minuten, en per week mag 5% daarvan onder de band liggen. Boven 253 V mag zo’n gemiddelde nooit komen.\n\nDe ruimte van 207 tot 253 V moet het hele net delen. De MS-kabel, de transformator en de LS-kabel nemen elk een stukje. Een lange straatkabel aan de dorpsrand houdt dus het minst over.',
          ],
          why: [
            'Apparaten hebben onderdelen die voor één spanning zijn berekend. Te laag, en motoren trekken extra stroom en worden warm; te hoog, en isolatie en elektronica slijten sneller. Daarom is er een grens aan beide kanten.',
            'Spanning schommelt de hele dag met het verbruik, en een korte piek doet apparaten geen kwaad. Daarom telt een gemiddelde van tien minuten. Elk deel van het net laat de spanning wat veranderen, dus ze delen de ruimte.',
          ],
          whyMore: [
            'Een motor levert een vast vermogen, en vermogen is spanning maal stroom. Is de spanning lager, dan moet de stroom hoger om hetzelfde te leveren. Die extra stroom verwarmt de wikkelingen, en daardoor haperen en verslijten motoren.',
            null,
          ],
          simpler: [
            'Denk aan de bandenspanning van je auto. Het boekje geeft geen exact getal maar een marge. Te zacht en de auto stuurt slecht, te hard en de banden slijten.\n\nMet spanning is het net zo: 230 V is het doel, alles tussen 207 en 253 V is goed. Daaronder haperen apparaten, daarboven slijten ze of schakelen ze uit.',
            'Denk aan een gedeelde taart. De hele marge tussen laag en hoog is de taart. De middenspanningskabel, de transformator en de straatkabel nemen er elk een stuk van. Wie als laatste komt, houdt het minste over. Een lange straatkabel aan de dorpsrand moet dus met het kleinste stukje toe.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rise',
          model: { id: 'eng.gridbasics.voltage.rise', after: 1 },
          title: 'Teruglevering keert het om',
          teach: [
            'Op een zonnige middag draait de stroom om. De panelen maken meer dan de huizen gebruiken, en dat overschot stroomt door de straatkabel terug naar het netstation. Stroom loopt van hoge naar lage spanning, dus nu is de spanning aan het eind van de kabel hoger dan bij het netstation. Dat heet spanningsstijging (voltage rise).\n\nHoeveel hoger, bereken je net als bij de daling: stroom maal weerstand. Meer teruglevering of een langere kabel geeft dus meer stijging.',
            'Netbeheerders zetten de spanning bij het netstation vaak iets boven 230 V, bijvoorbeeld op 236 V. Dat is voor de winteravond: dan zakt de spanning langs de kabel, en zo houdt de laatste woning genoeg over. Maar op een zonnige middag begint de stijging al op 236 V, en dan is 253 V snel bereikt.\n\nOp het platteland zijn kabels lang. Daar loopt de spanning vaak eerder tegen de grens dan de stroom.',
          ],
          why: [
            'Stroom loopt altijd van hoge naar lage spanning. Wil je stroom vanaf het dak de kabel in duwen, dan moet de spanning daar hoger zijn dan bij het netstation. Hoe meer je duwt, hoe hoger die daar moet zijn.',
            'Het netstation geeft ’s avonds wat extra, omdat de spanning dan langs de kabel zakt. Overdag staat dat extraatje er nog, en de stijging van de panelen komt erbovenop. Eén vaste instelling past dus maar bij één situatie.',
          ],
          simpler: [
            'Denk aan een tuinslang. Staat de kraan open, dan is de druk het hoogst bij de kraan. Pomp je aan het eind water terug, dan is de druk daar het hoogst.\n\nZonnepanelen doen dat met stroom: de spanning aan het eind van de kabel wordt hoger dan bij het netstation. Meer teruglevering of een langere kabel geeft meer stijging.',
            'Denk aan een thermostaat die je in de winter hoger zet omdat het koud is. Dat is fijn zolang het koud blijft, maar op een warme dag wordt het veel te heet. Zo is het met de spanning van het netstation: een hoge instelling helpt ’s avonds, maar op een zonnige middag schiet de spanning snel te hoog.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levers',
          title: 'Vier maatregelen',
          teach: [
            'Tegen te hoge spanning heb je vier maatregelen. Engineers noemen ze knoppen: dingen waar je aan kunt draaien.\n\nEen: een dikkere of extra kabel. Minder weerstand, dus minder stijging. Wel duur, want de stoep moet open.\n\nTwee: de transformator een stand lager zetten. In het netstation zit daarvoor een schakelaar met een paar standen, de aftakschakelaar (tap changer). Eén stand lager zet de spanning voor de hele straat zo’n 2,5% lager. Geen graafwerk, maar op een winteravond houdt de laatste woning minder over.',
            'Drie: de omvormers anders instellen. Als de spanning oploopt, kan een omvormer blindvermogen opnemen, stroom die heen en weer pendelt en geen energie levert maar de spanning wel wat omlaag drukt. Of hij levert tijdelijk minder terug.\n\nVier: de klant zelf. Minder terugleveren, of het overschot opslaan of zelf gebruiken, bijvoorbeeld om de auto te laden.\n\nWelke het goedkoopst is, verschilt per straat. Gaat de stoep toch open voor glasvezel, dan is een extra kabel ineens goedkoop.',
          ],
          why: [
            'De spanning aan het eind van de kabel is het startpunt plus de stijging. Een dikkere kabel maakt de stijging kleiner, een lagere transformatorstand verlaagt het startpunt. Beide brengen de eindspanning omlaag, op een andere manier.',
            'Omvormer en klant pakken de oorzaak zelf aan: de stroom die terug de kabel in gaat. Minder teruglevering betekent minder stijging, ook als de kabel zelf niet verandert. Daarom is dit vaak goedkoper dan graven.',
          ],
          whyMore: [
            null,
            'Een kabel heeft naast weerstand ook een soort traagheid voor wisselstroom. Pendelende stroom, blindvermogen, loopt daar tegenaan en laat de spanning aan het eind iets zakken. Zo remt de omvormer de stijging af zonder echt energie weg te gooien.',
          ],
          simpler: [
            'Denk aan een wandeling naar een uitkijkpunt. Hoe hoog je uitkomt, is de hoogte waar je start plus de klim onderweg. Wil je lager uitkomen, dan start je lager: de transformator een stand lager. Of je kiest een vlakker pad: een dikkere kabel, dus minder stijging.',
            'Denk aan iemand die een zaag heen en weer beweegt zonder te zagen: er gaat moeite in, maar er komt niets uit. Blindvermogen is zulke stroom: ze pendelt heen en weer zonder energie te leveren. Een omvormer die dat laat lopen, remt de spanningsstijging af. Of hij levert even minder terug.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'field',
          title: 'Stroom of spanning?',
          teach: [
            'Een kabel kan op twee manieren vol zitten. Vol op stroom: er loopt zoveel stroom door dat hij te warm wordt. Vol op spanning: de stroom is geen probleem, maar aan het eind komt de spanning buiten de band. Engineers noemen zo’n straatkabel vanuit het netstation een streng.\n\nEen veelgemaakte fout is alleen de stroom te controleren. Op papier heeft de kabel dan nog ruimte, terwijl de omvormers aan het eind al uitvallen. Daarom vragen engineers: “Zit deze kabel vol op stroom, of op spanning?”',
            'Hoe weet je het? Door te meten. Netbeheerders hangen kleine meetkastjes in netstations die per kabel de spanning vastleggen. Ook slimme meters bij woningen kunnen melden dat de spanning te hoog is, maar niet elke netbeheerder gebruikt die meldingen al.\n\nOveral meten is duur. Daarom beginnen ze vaak in de straten waar de klachten vandaan komen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een straatkabel van 600 meter voedt aan het eind 30 woningen met zonnepanelen. Het netstation staat op 236 V.\n\nOp een zonnige middag stroomt er per fase 120 A terug. Over de hele lengte duwt die stroom de spanning tot zo’n 14 V omhoog.',
            ask: 'Zit het eind van de kabel nog binnen de band, en wat vraag je de netbeheerder?',
            reveal: 'Het eind komt op zo’n 250 V: 236 plus 14. In werkelijkheid iets minder, want niet alle woningen zitten helemaal aan het eind. Het valt nog binnen de band, maar 3 V onder de 253 V. Een iets zonniger dag of een paar nieuwe installaties, en de omvormers vallen uit.\n\nVraag eerst of er metingen zijn. Kies dan de goedkoopste maatregel die werkt: de transformator een stand lager (houdt de laatste woning op een winteravond dan genoeg over?), een extra kabel als de straat toch open gaat, of afspraken over teruglevering. En vraag hoeveel woningen er nog panelen willen.',
          },
          why: [
            'Warmte hangt af van de stroom. De eindspanning hangt af van stroom maal weerstand, dus ook van de lengte. Een lange kabel met weinig stroom kan buiten de band komen, een korte met veel stroom wordt pas heet.',
            'Een kabel vertelt niet zelf wat zijn spanning doet. Die verschilt per plek en per moment, en op papier mis je wat er echt aankomt. Alleen een meter laat zien wat een bewoner krijgt.',
          ],
          simpler: [
            'Denk aan een lange tuinslang. Die kan op twee manieren tekortschieten. Er moet meer water door dan de slang aankan. Of de slang kan het water best aan, maar aan het eind is de druk te laag of te hoog.\n\nVol op stroom is het eerste, vol op spanning het tweede. Wie alleen de stroom controleert, mist het tweede.',
            'Denk aan het zoeken van een zachte band. Je kunt niet zomaar gokken, je moet erin voelen. Een kabel is net zo: op papier lijkt hij prima, tot je meet wat er echt aankomt. Daarom hangen netbeheerders meters op, en beginnen ze waar mensen klagen.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die streng zit niet vol op stroom, hij zit vol op spanning.”',
      recall: [
        {
          q: 'Onderweg door een kabel raakt stroom een beetje spanning kwijt. Door twee kabels van hetzelfde type loopt evenveel stroom. De ene is 200 meter lang, de andere 400. Wat weet je over het spanningsverlies?',
          options: [
            'In beide kabels gelijk, want er loopt evenveel stroom door',
            'In de lange kabel half zo groot, want de stroom verdeelt zich',
            'In de lange kabel twee keer zo groot, want de weerstand is dubbel',
            'In beide kabels nul, want de transformator vult het verlies aan',
          ],
          answer: 'In de lange kabel twee keer zo groot, want de weerstand is dubbel',
          why: 'Elke meter kabel houdt de stroom een beetje tegen. Twee keer zoveel meters betekent dus twee keer zoveel weerstand, en daarmee twee keer zoveel spanningsverlies. Daarom krijgt het laatste huis in een lange straat het eerst klachten. De transformator zit aan het begin en ziet dat verlies niet.',
        },
        {
          q: 'Een bewoner aan het eind van een lange straat meet op een winteravond 212 V in zijn stopcontact en belt de netbeheerder. Wat zeg je?',
          options: [
            'Dat is te laag: de spanning hoort op 230 V te staan',
            'Dat mag: het valt binnen de band van 207 tot 253 V',
            'Dat is te laag: onder 220 V is het een storing in de kabel',
            'Dat mag: tot 184 V valt het binnen de band',
          ],
          answer: 'Dat mag: het valt binnen de band van 207 tot 253 V',
          why: 'De spanningsband is 230 V met 10% speling, dus 207 tot 253 V. Aan het eind van een lange kabel op een winteravond is 212 V laag, maar toegestaan.',
        },
        {
          q: 'Op zonnige middagen sturen boerderijen stroom terug door een lange plattelandskabel. De kabel blijft koel, want er loopt weinig stroom. Toch wordt de spanning aan het eind te hoog. Waarom juist bij zo’n lange kabel?',
          options: [
            'Hoe langer de kabel, hoe meer de spanning oploopt, ook bij weinig stroom',
            'Zonnepanelen leveren gelijkstroom, en die krijgt op afstand meer spanning',
            'Een lange kabel is dikker, en in een dikke kabel stijgt de spanning sneller',
            'De omvormers verderop trekken extra stroom, en dat duwt de spanning op',
          ],
          answer: 'Hoe langer de kabel, hoe meer de spanning oploopt, ook bij weinig stroom',
          why: 'De stroom moet over de hele lengte door de weerstand van de kabel. Bij elke meter komt er een beetje spanningsverschil bij. In een korte stadskabel wordt de warmte meestal eerst een probleem, in een lange plattelandskabel de spanning: die komt al bij weinig stroom boven de grens van 253 volt.',
        },
        {
          q: 'In een straatkabel wordt de spanning op zonnige middagen te hoog: boven de grens van 253 volt. De gemeente wil de stoep niet openbreken. Welke maatregel helpt dan wel?',
          options: [
            'Een extra kabel naast de oude in de stoep leggen',
            'De hoofdzekeringen van de woningen verzwaren',
            'De transformator een stand lager zetten',
            'Een groter netstation op dezelfde plek bouwen',
          ],
          answer: 'De transformator een stand lager zetten',
          why: 'Een transformator heeft een schakelaar met een paar standen, de trappenschakelaar. Een monteur verzet die terwijl de transformator uit staat. Eén stand lager geeft de hele kabel wat minder spanning, zonder graven. Kijk wel of het laatste huis op een winteravond genoeg overhoudt. Zwaardere zekeringen laten meer stroom door, maar doen niets aan de spanning.',
        },
        {
          q: 'In een dorp schakelen omvormers van zonnepanelen uit. Je zoekt uit waarom en lost het op. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Vraag of de klachten van het eind van lange kabels komen',
            'Meet op die kabels hoe hoog de spanning wordt',
            'Kies op grond van die metingen de goedkoopste maatregel die werkt',
            'Controleer of die maatregel de spanning op winteravonden niet te laag maakt',
          ],
          why: 'Zoek eerst uit of het een spanningsprobleem is, meet het dan, kies de goedkoopste maatregel en controleer dat die geen nieuw probleem op een winteravond geeft.',
        },
        {
          q: 'Op een zonnige middag leveren zonnedaken terug via een lange straatkabel. Welke dingen duwen de spanning aan het eind verder omhoog? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Meer daken op de kabel die tegelijk terugleveren', 'Woningen op de kabel die ’s middags meer eigen stroom gebruiken', 'Een extra kabel naast de oude', 'Een transformator die een stand hoger staat', 'Een langere kabel naar de laatste woning'],
          answers: ['Meer daken op de kabel die tegelijk terugleveren', 'Een transformator die een stand hoger staat', 'Een langere kabel naar de laatste woning'],
          why: 'Meer teruglevering is meer stroom, een hogere stand laat de stijging hoger beginnen en een langere kabel heeft meer weerstand. Woningen die hun eigen stroom gebruiken, leveren minder terug, en een extra kabel verlaagt de weerstand.',
        },
      ],
      practice: [
        {
          q: 'In een dorp met veel zonnepanelen hebben huizen aan het eind van lange straatkabels storingen op zonnige middagen. Een collega wil meteen dikkere kabels leggen. Wat is de beste eerste vraag?',
          kind: 'best',
          options: [
            'Hoeveel zonnepanelen liggen er in totaal in het dorp?',
            'Hoe oud is de oudste kabel in het dorp?',
            'Hebben we metingen van de spanning op deze kabels?',
            'Is de kabel te zwaar belast, of de spanning te hoog?',
          ],
          answer: 'Is de kabel te zwaar belast, of de spanning te hoog?',
          close: 'Hebben we metingen van de spanning op deze kabels?',
          why: 'Stroom en spanning vragen elk een andere oplossing, dus eerst moet duidelijk zijn welke grens bereikt wordt. Dat vertelt je ook wát je moet meten en waar. Naar metingen vragen is de beste eerste vraag als je al weet dat het om de spanning gaat.',
        },
        {
          q: 'Een kabel wordt twee keer zo lang, en het laatste huis krijgt minder spanning. De stroom bleef gelijk. Wat werd er dan groter? Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Het spanningsverlies in een kabel is de stroom maal de ___.',
          accept: ['weerstand'],
          choices: ['weerstand', 'spanning', 'vermogen', 'frequentie'],
          why: 'Elke meter kabel houdt de stroom een beetje tegen: dat is weerstand. Meer meters geeft meer weerstand, en dus meer spanningsverlies bij dezelfde stroom. Een dikkere kabel heeft juist minder weerstand. Daarom helpt een extra of dikkere kabel het laatste huis.',
        },
      ],
      situation: {
        scene: 'Je zit bij netbeheerder Enexis in een overleg over klachten uit een dorp in Drenthe: veel omvormers vallen op zonnige dagen uit. Een teamleider stelt voor alle straatkabels in het dorp te verzwaren, “want ze zitten vol”.',
        ask: 'Wat vraag je?',
        model: 'Vol op stroom of op spanning? Als de klachten vooral aan het eind van lange kabels zitten, is het waarschijnlijk spanningsstijging, en dan zijn er goedkopere maatregelen dan graven: de transformator een stand lager, of een regelbare transformator die dat zelf doet. Zijn er spanningsmetingen per kabel of meldingen uit slimme meters, en hoe ziet de winteravond eruit als we de spanning verlagen?',
        rubric: [
          'Maakt onderscheid tussen een stroomgrens en een spanningsgrens',
          'Noemt een optie zonder graafwerk, zoals de aftakschakelaar',
          'Vraagt om spanningsmetingen en checkt de winteravond',
        ],
      },
      sayIt: 'Leg een bewoner in 60 seconden uit waarom zijn omvormer op zonnige dagen uitvalt terwijl er niets kapot is.',
      terms: [
        {
          term: 'Weerstand',
          def: 'Hoe sterk een kabel de stroom tegenwerkt, in ohm (Ω); groeit met de lengte en daalt met een dikkere kabel.',
        },
        {
          term: 'Spanningsdaling',
          def: 'Het spanningsverlies langs een kabel als er stroom naar de klant loopt: stroom × weerstand.',
        },
        {
          term: 'Spanningsband',
          def: 'De marge waarbinnen de spanning bij de klant moet blijven: 230 V ±10%, dus 207 tot 253 V.',
        },
        {
          term: 'Spanningsstijging',
          def: 'De spanning aan het eind van een kabel komt boven die van het netstation doordat klanten terugleveren.',
        },
        {
          term: 'Blindvermogen',
          def: 'Stroom die heen en weer pendelt zonder energie te leveren, in kvar; belast de kabels, maar kan de spanning ook wat omlaag drukken.',
        },
        {
          term: 'Aftakschakelaar',
          def: 'Schakelaar op een transformator met een paar standen; elke stand zet de spanning een paar procent hoger of lager.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.profile',
      gist: 'De belastingduurkromme zet de kwartieren van hoog naar laag; zo zie je overschrijdingsduur en energie boven de grens.',
      title: 'Meetdata en de belastingduurkromme',
      pre: [
        {
          q: 'Een onderstation heeft een piek van 32 MW en een grens van 30 MW. Wat wil je eerst weten voordat je zegt dat het vol zit?',
          options: [
            'Hoeveel klanten er bij komen',
            'Of de piek in de zomer viel',
            'Hoe vaak en hoe lang het erboven zat',
            'Hoeveel MWh het per jaar doorgeeft',
          ],
          answer: 'Hoe vaak en hoe lang het erboven zat',
          why: 'Eén piek zegt weinig. Zit het station twintig uur per jaar net boven de grens, dan vang je dat misschien op met schuiven. Zit het er elke winteravond uren boven, dan is er meer nodig. Nieuwe klanten zeggen iets over later, niet over nu. En in de MWh per jaar tellen ook alle rustige uren mee.',
        },
      ],
      parts: [
        {
          id: 'quarter',
          title: 'Kwartierwaarden',
          teach: [
            'Een netbeheerder meet de belasting van een station meestal per kwartier: het gemiddelde vermogen over vijftien minuten, een kwartierwaarde (quarter-hour value). Een jaar heeft er 35.040. In onderstations, de grote stations die een hele stad of regio voeden, en in grote netstations doen vaste meters dat.\n\nSlimme meters bij woningen geven ook kwartierwaarden. Vanwege de privacy mag de netbeheerder die maar beperkt gebruiken, vaak alleen opgeteld per straat.',
            'Waarom zo’n reeks meer zegt dan de piek: je ziet wanneer de piek valt, hoe lang hij duurt en hoe vaak hij terugkomt. Een station dat één koude avond per jaar even te vol zit, heeft een ander probleem dan een station dat elke werkdag om 18:00 uur te vol zit.',
          ],
          why: [
            'Een kabel of transformator warmt langzaam op: een piek van een paar seconden doet niets, een kwartier aanhoudend wel. Daarom is het kwartiergemiddelde het getal dat ertoe doet. Een meting per seconde zou vooral ruis geven.',
            'Eén getal is een foto, een reeks is een film. Pas met de reeks zie je of een piek eenmalig is of elke dag terugkomt. Dat bepaalt of het station bijna vol is of structureel te klein.',
          ],
          simpler: [
            'Denk aan de kilometerteller op een lange rit. Je noteert niet elke seconde je snelheid, maar elk kwartier je gemiddelde. Dat is genoeg om te zien wanneer het druk was. Een onderstation doet dat met de belasting: elk kwartier een getal, samen een heel jaar.',
            'Denk aan een weerbericht. Dat het ooit tropisch heet was, zegt weinig. Je wilt weten hoe vaak en hoe lang. Zo ook bij een station: de hoogste piek zegt weinig, maar alle kwartieren samen laten zien of het één koude avond is of elke werkdag.',
          ],
          ask: ['r0'],
        },
        {
          id: 'curve',
          model: { id: 'eng.gridbasics.profile.curve', after: 1 },
          title: 'De belastingduurkromme',
          teach: [
            'Een belastingduurkromme (load duration curve) maak je zo: zet alle kwartierwaarden van een jaar op volgorde, van hoogste naar laagste belasting, en teken ze als één lijn. Links staat het drukste kwartier, rechts het rustigste. Wanneer iets gebeurde, zie je niet meer; wel hoe vaak elke belasting voorkwam.\n\nTeken de grens van het station er als liggende lijn in. Waar de kromme boven die lijn zit, zat het station te vol. Zo zie je in één beeld hoeveel uur, en hoe ver.',
            'Bij veel stations loopt de kromme links heel steil: een paar procent van de uren ligt flink boven de rest. Voor een Lean-consultant is dat een Pareto-verhaal: een klein deel van de tijd veroorzaakt het probleem.\n\nDaar zit ook de kans. Zijn het maar een paar uur, dan helpt soms flexibiliteit, kortweg flex: klanten die tegen betaling hun verbruik in die uren verschuiven of beperken. Dat kan sneller dan jaren wachten op een zwaarder station.',
          ],
          why: [
            'Door te sorteren verlies je wanneer iets gebeurde, maar krijg je hoe vaak. Dat is wat telt voor de grens: niet op welke dag, maar hoeveel uur en hoe hoog boven de lijn.',
            'Een kabel trekt zich weinig aan van de piek zelf, maar van hoe lang hij hoog blijft. Een korte, steile piek is goedkoop te vermijden door verbruik te verschuiven, een brede niet. De kromme laat zien welke het is.',
          ],
          simpler: [
            'Denk aan je schoolcijfers van het jaar. Leg ze van hoog naar laag naast elkaar en trek een lijn bij de voldoende. Je ziet in één blik hoeveel er onder zitten, ook al weet je niet meer wanneer. Zo laat de kromme zien hoeveel uur het station boven zijn grens zat.',
            'Denk aan een wandelroute met één steile klim. Het grootste deel is vlak, maar die ene klim kost alle moeite. Zo is het ook met de piek: een paar uur veroorzaken het probleem. Kun je die uren een beetje verschuiven, dan is een zwaarder station niet nodig.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'numbers',
          title: 'Uren en energie boven de grens',
          teach: [
            'Twee getallen vertellen hoe groot het probleem is. De overschrijdingsduur (exceedance duration): hoeveel uur per jaar de belasting boven de grens zit. En de energie boven de grens, in MWh (duizend kWh): hoeveel stroom er in die uren verschoven of beperkt moet worden.\n\nEen voorbeeld. Een station zit 100 uur per jaar boven zijn grens, gemiddeld 2 MW erboven. Dan moet er hooguit zo’n 200 MWh per jaar schuiven: weinig, vergeleken met wat het station in een jaar doorgeeft.',
            'Ook de vorm telt. Korte middagpieken van zonnepanelen vragen iets anders dan lange winteravonden met warmtepompen. Een batterij die twee uur volhoudt, vangt een middagpiek op, maar geen avond van zes uur.',
          ],
          why: [
            'Eén uur en honderd uur boven de grens vragen om andere oplossingen. Met de uren weet je hoe lang je moet bijsturen, met de MWh hoeveel. Samen zie je of verschuiven volstaat.',
            'Een batterij is als een emmer: hij houdt maar een bepaalde hoeveelheid vast. Een kort, steil moment vult hem niet vol, een lange avond wel. De vorm van de piek bepaalt dus of de emmer groot genoeg is.',
          ],
          simpler: [
            'Denk aan een emmer onder een lekkende kraan. Hoe lang het lekt en hoeveel per minuut, samen bepalen of een emmer genoeg is. Zo ook hier: de uren boven de grens en de energie in die uren, in MWh, vertellen of een paar klanten het kunnen opvangen.',
            'Denk aan een emmer en een regenbui. Een korte, felle bui is snel voorbij en vult de emmer maar half. Een hele regenachtige dag loopt hem over. Een batterij die twee uur volhoudt, is zo’n emmer: goed voor een middagpiek, te klein voor een lange avond.',
          ],
          ask: ['r1'],
        },
        {
          id: 'traps',
          title: 'Valkuilen in de data',
          teach: [
            'Meetdata kunnen je op vier manieren misleiden.\n\nEen zachte winter. Warmtepompen draaien dan minder, dus de piek lijkt lager dan in een koude winter. Planners rekenen de metingen daarom om naar een koude referentiedag: temperatuurcorrectie.\n\nEen storing. Valt een buurstation uit, dan voedt de netbeheerder die klanten tijdelijk via jouw station. Dat geeft een week met een piek die normaal niet bestaat.',
            'Gaten in de data. Ontbrekende kwartieren of een verkeerd ingestelde meter maken de kromme onbetrouwbaar.\n\nBeloofd, maar nog niet gebruikt. Sommige klanten hebben al capaciteit toegezegd gekregen, maar gebruiken die nog niet, bijvoorbeeld een fabriek die nog wordt gebouwd. Ze staan niet in de meting, maar tellen straks wel mee.',
          ],
          example: {
            kind: 'faded',
            text: 'Een onderstation van netbeheerder Stedin heeft een grens van 30 MW. Vorig jaar zat het 400 kwartieren boven die grens: zo’n 100 uur. Gemiddeld zat het 1,5 MW te hoog.\n\nVan die kwartieren vallen er 120 (30 uur) in één week. In die week viel een buurstation uit en voedde de netbeheerder die klanten via dit station.',
            ask: 'Zit het station structureel boven zijn grens, en wat vraag je daarna?',
            reveal: 'Zonder die storingsweek blijven zo’n 70 uur over, ruwweg 105 MWh per jaar boven de grens. Dat is weinig: als een paar klanten in die uren hun verbruik verschuiven, is het voor nu opgelost.\n\nVraag daarna: was de winter zacht, en hoe ziet het eruit na temperatuurcorrectie? En hoeveel toegezegde capaciteit wordt nog niet gebruikt? Dan weet je of het probleem volgend jaar 70 uur is of 300.',
          },
          why: [
            'Een meting zegt wat er gebeurde, niet wat normaal is. Een zachte winter of een storing maakt het jaar anders dan een gewoon jaar. Corrigeren zet het terug naar het jaar waarvoor je het net moet bouwen.',
            'Data laat alleen zien wat er is gemeten. Wat ontbreekt of nog niet is gebruikt, staat er niet in, maar het net moet er straks wel mee rekenen. Dat maakt deze twee gevaarlijk: je ziet ze niet.',
          ],
          simpler: [
            'Denk aan je gewicht meten na een vakantie. Eén keer op de weegschaal zegt weinig: je weet niet of het aan de vakantie lag. Zo ook bij een station: een zachte winter of een storing maakt het jaar niet gewoon. Je rekent het terug naar een normaal jaar voordat je beslist.',
            'Denk aan een restaurant met reserveringen. De tafels zijn nu nog leeg, maar de gasten hebben al gereserveerd. Een fabriek met toegezegde capaciteit is zo’n reservering: nog niet in de metingen, maar het station moet er straks wel plek voor hebben.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'future',
          title: 'Verleden en scenario’s',
          teach: [
            'Metingen vertellen hoe het vorig jaar was. Maar het gebruik verandert snel: de piek van vorig jaar zegt weinig over een wijk die volgend jaar warmtepompen krijgt. Experts zijn het oneens over hoeveel je dan nog op de metingen kunt bouwen.\n\nDaarom combineren planners metingen met scenario’s: een paar uitgewerkte verwachtingen, bijvoorbeeld snel, gemiddeld en langzaam, voor hoeveel warmtepompen, auto’s en zonnepanelen erbij komen. De meting is het startpunt; het scenario zegt wat erbij komt.',
            'Een scherpe vraag aan een planner: “Laat me de duurkromme zien met de grens erin, gecorrigeerd voor temperatuur en storingen. En welk scenario zit er bovenop?”',
          ],
          why: [
            'Een meting kijkt achteruit, de belasting kijkt vooruit. Er komt iets bij wat er nog niet is: warmtepompen, auto’s, panelen. Een scenario zet die nieuwe belasting er alvast bovenop.',
            'Elke eis in de vraag hoort bij een valkuil: temperatuur en storingen uit de data halen, groei erbij zetten. Zo ontdek je waar een plan op een zwakke aanname rust.',
          ],
          simpler: [
            'Denk aan een weerbericht voor volgende week. Je kijkt naar het weer van vandaag, maar je weet dat het kan veranderen. Daarom geeft een weerbericht scenario’s. Planners doen dat met het net: de meting is het weer van nu, de scenario’s zeggen hoe het kan worden als er meer warmtepompen en auto’s komen.',
            'Denk aan een garagist die je auto keurt. Een goede vraag is: wat heb je precies gemeten, en wat heb je al weggehaald? Hier zeg je hetzelfde: toon de kromme met de grens, schoongemaakt voor kou en storingen, en zeg welk scenario erbovenop zit.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Haal die storingsweek eruit, dan zit hij nog zeventig uur boven de grens.”',
      recall: [
        {
          q: 'Twee stations hebben allebei een grens van 30 MW. Station A piekte dit jaar op 35 MW en zat 8 kwartieren boven de grens. Station B piekte op 32 MW en zat er 900 kwartieren boven. Welk station heeft het grootste probleem?',
          options: [
            'A, want daar kwam de piek het verst boven de grens',
            'B, want daar is het veel langer te druk',
            'Even groot, want allebei gingen ze over de grens',
            'Dat zie je pas als je het aantal klanten weet',
          ],
          answer: 'B, want daar is het veel langer te druk',
          why: 'De piek zegt hoe hoog; het aantal kwartieren zegt hoe lang. A zat twee uur te vol, en dat vang je misschien op met wat schuiven. B zit ruim tweehonderd uur te vol, zoals bij drukke winteravonden, en daar is veel meer voor nodig.',
        },
        {
          q: 'Een station zit 100 uur per jaar boven zijn grens, gemiddeld 2 MW erboven. Je wilt klanten vragen in die uren minder te gebruiken. Hoeveel energie is dat, vergeleken met wat het station in een jaar doorgeeft?',
          options: [
            'Klein: alleen de 2 MW boven de grens in die 100 uur moet schuiven',
            'Even groot als het jaarverbruik, want de hele belasting moet verschoven worden',
            'Groot, want een station boven zijn grens moet eerst volledig verzwaard worden',
            'Dat hangt af van de piek, niet van het aantal uren',
          ],
          answer: 'Klein: alleen de 2 MW boven de grens in die 100 uur moet schuiven',
          why: 'De energie boven de grens is het aantal uren boven de grens maal hoever je erboven zit. Een paar honderd MWh is klein naast de duizenden MWh die het station per jaar transporteert.',
        },
        {
          q: 'Van een station heb je alleen de belastingduurkromme: alle kwartieren van een jaar, van druk naar rustig. Een planner vraagt of de drukte vooral op winteravonden valt. Wat zeg je?',
          options: [
            '“Dat staat er niet in: ik heb de metingen met datum en tijd nodig.”',
            '“Dat lees je links af: de drukste kwartieren zijn de winteravonden.”',
            '“Dat lees je af aan de breedte: een brede top wijst op avonden.”',
            '“Dat lees je rechts af: de rustige kwartieren zijn de zomer.”',
          ],
          answer: '“Dat staat er niet in: ik heb de metingen met datum en tijd nodig.”',
          why: 'Door het sorteren raakt de datum kwijt. De kromme laat zien hoeveel uur het station te vol zat en hoe ver, maar niet wanneer. Links staan de drukste kwartieren, en dat kunnen ook zonnige middagen zijn. Wil je weten wanneer, kijk dan in de metingen zelf.',
        },
        {
          q: 'Vorig jaar viel een buurstation een week uit en nam jouw station die klanten over. Je bepaalt nu de belasting in een gewoon jaar. Later onderzoek je of het zo’n uitval weer aankan. Wat doe je met die week?',
          options: [
            'Laten meetellen, want deze waarden zijn echt gemeten',
            'Apart houden, en erbij schrijven wat er die week was',
            'Uit de reeks wissen, want deze week was niet gewoon',
            'Als hoogste piek nemen, want het station heeft dit gehaald',
          ],
          answer: 'Apart houden, en erbij schrijven wat er die week was',
          why: 'In die week droeg je station klanten die er normaal niet op zitten. Tel je hem mee, dan lijkt een gewoon jaar te vol en verzwaar je misschien voor niets. Wis je hem, dan ben je kwijt wat er gebeurt als de buur uitvalt. Voor die tweede vraag is het juist je beste meting.',
        },
        {
          q: 'Je wilt weten hoeveel uur per jaar een station te vol zit, en hoe ver. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Haal voor een heel jaar de belasting per kwartier op',
            'Zet die waarden van hoog naar laag in een grafiek',
            'Trek in die grafiek een streep op de grens van het station',
            'Lees af hoeveel uur en hoe ver de waarden boven de streep liggen',
          ],
          why: 'Je kunt pas sorteren als je de metingen hebt, en een grens pas tekenen in een grafiek die er is. Doordat alles van hoog naar laag staat, liggen de drukke uren links bij elkaar. Zo zie je in één keer of het om twintig uur gaat of om duizend.',
        },
        {
          q: 'Een planner bekijkt hoe zwaar een station vorig jaar belast was, om te zien of er straks nog klanten bij kunnen. Waardoor kan dat jaar een verkeerd beeld van de toekomst geven? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De metingen staan per kwartier in de grafiek', 'De winter was zacht, dus de drukste dag bleef uit', 'Door een storing voedde het station een week extra klanten', 'Er ontbreken metingen, of een meter was verkeerd ingesteld', 'De metingen staan in de grafiek van hoog naar laag', 'Klanten gebruiken de ruimte die hun beloofd is nog niet'],
          answers: ['De winter was zacht, dus de drukste dag bleef uit', 'Door een storing voedde het station een week extra klanten', 'Er ontbreken metingen, of een meter was verkeerd ingesteld', 'Klanten gebruiken de ruimte die hun beloofd is nog niet'],
          why: 'Een zachte winter en klanten die nog moeten beginnen, laten het station te leeg lijken. Een storingsweek laat het te vol lijken. Bij ontbrekende metingen weet je het gewoon niet. Per kwartier meten en van hoog naar laag zetten is alleen de manier waarop je de grafiek tekent (de belastingduurkromme).',
        },
        {
          q: 'Een bestaande wijk krijgt volgend jaar warmtepompen. Een planner wil de verzwaring baseren op de piek van vorig jaar. Wat is het beste antwoord?',
          kind: 'best',
          options: [
            'De piek van een strenge winter nemen in plaats van die van vorig jaar',
            'De piek van vorig jaar nemen, met een vaste marge van tien procent',
            'De metingen van nu nemen, met een scenario voor de warmtepompen erbij',
            'Een scenario voor de warmtepompen nemen in plaats van de metingen',
          ],
          answer: 'De metingen van nu nemen, met een scenario voor de warmtepompen erbij',
          close: 'Een scenario voor de warmtepompen nemen in plaats van de metingen',
          why: 'De metingen laten zien wat de wijk nu gebruikt, het scenario wat de warmtepompen erbij doen. Je hebt beide nodig, want de huizen van nu blijven staan. Alleen een scenario is goed voor een wijk die nog gebouwd moet worden. Een strenge winter of vaste marge telt de warmtepompen niet mee.',
        },
      ],
      situation: {
        scene: 'Je zit bij netbeheerder Liander. Een planner laat één getal zien: “Onderstation Noord zat vorig jaar op 104%.” Het voorstel is een verzwaring die zeven jaar duurt, en tot die tijd een wachtrij voor nieuwe klanten.',
        ask: 'Wat vraag je?',
        model: 'Hoeveel uur zat het station boven de 100%, en hoeveel MWh was dat? Mogen we de duurkromme zien, gecorrigeerd voor temperatuur en voor storingen? Als het om tientallen uren gaat, kunnen een paar flexibele klanten de wachtrij misschien korter maken terwijl de verzwaring loopt. En hoeveel toegezegde capaciteit zit er nog niet in de meting?',
        rubric: [
          'Vraagt naar uren en energie boven de grens, niet alleen de piek',
          'Vraagt om correctie voor temperatuur en storingen',
          'Koppelt het beeld aan flex en aan toegezegde capaciteit',
        ],
      },
      sayIt: 'Leg een manager in 60 seconden uit wat een belastingduurkromme is en waarom “104%” niet genoeg informatie is.',
      terms: [
        {
          term: 'Kwartierwaarde',
          def: 'Het gemiddelde vermogen over een kwartier; een jaar heeft er 35.040.',
        },
        {
          term: 'Belastingduurkromme',
          def: 'Alle kwartier- of uurwaarden van een jaar, gesorteerd van hoog naar laag; laat zien hoe lang de belasting boven een grens zit.',
        },
        {
          term: 'Overschrijdingsduur',
          def: 'Het aantal uren per jaar dat de belasting boven de grens van een kabel, trafo of station zit.',
        },
        {
          term: 'Temperatuurcorrectie',
          def: 'Gemeten belasting omrekenen naar een koude referentiedag, zodat een zachte winter de piek niet onderschat.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.levels',
      gist: 'Bij gelijk vermogen betekent tien keer zo hoge spanning tien keer minder stroom en honderd keer minder verlies, dus vermogen reist op hoge spanning.',
      figure: 'eng.gridbasics.levels',
      title: 'Spanningsniveaus en wie wat beheert',
      pre: [
        {
          q: 'Een groot windpark sluit aan op het 150 kV-net. Wie beheert dat net in Nederland?',
          options: ['Enexis, Liander of Stedin, per regio', 'De energieleverancier van het park', 'TenneT, de landelijke netbeheerder', 'De gemeente waar het park staat'],
          answer: 'TenneT, de landelijke netbeheerder',
          why: 'De grens ligt bij 110 kV. Alles daarop en daarboven is van TenneT, de landelijke netbeheerder. Enexis, Liander en Stedin beheren de lagere spanningen in hun eigen gebied, en een leverancier verkoopt alleen de energie.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Waarom hoogspanning?',
          teach: [
            'Vermogen is spanning maal stroom. Voor hetzelfde vermogen kies je dus: hoge spanning met weinig stroom, of lage spanning met veel stroom. Denk aan een tuinslang: veel druk met een dun straaltje, of weinig druk met een dikke stroom.\n\nStroom maakt een kabel warm, en die warmte is verloren energie. Verdubbel de stroom en het verlies wordt vier keer zo groot. Halveer hem en het verlies wordt een kwart.',
            'Maak de spanning 10 keer zo hoog en de stroom voor hetzelfde vermogen wordt 10 keer zo klein. Het verlies wordt dan 100 keer zo klein.\n\nDaarom reist stroom over grote afstand op heel hoge spanning. Pas vlak bij de gebruiker verlaagt een transformator, een kast die spanning omhoog of omlaag zet, de spanning.',
          ],
          example: {
            kind: 'worked',
            text: 'Een windpark levert 100 MW. Op 10 kV zou dat zo’n 5.800 A vragen, veel te veel voor een normale kabel. Op 150 kV is het nog maar zo’n 385 A.\n\nDat is 15 keer minder stroom, dus zo’n 225 keer minder verlies in dezelfde kabel.\n\nDaarom sluit zo’n windpark aan op een 150 kV-station van TenneT, de landelijke netbeheerder. Een losse windturbine of een klein zonnepark levert veel minder en sluit aan op het middenspanningsnet (MS) van de regionale netbeheerder.',
          },
          why: [
            'Door de weerstand van de kabel gaat een stukje spanning verloren, evenredig met de stroom. Dat stukje maal de stroom is de warmte, dus de stroom telt twee keer mee: dubbele stroom geeft vier keer zoveel warmte.',
            'Een transformator zet spanning om zonder noemenswaardig verlies: wat hij aan spanning wint, gaat in stroom af. Tien keer de spanning is een tiende van de stroom, en omdat de stroom twee keer meetelt, een honderdste van de warmte.',
          ],
          simpler: [
            'Denk aan water door een slang. Veel druk met een dun straaltje of weinig druk met een dikke stroom kan evenveel energie leveren. Maar de dikke stroom schuurt langs de wand en verliest onderweg meer. Zo ook in een kabel: liever hoge spanning en weinig stroom, want stroom maakt de kabel warm en die warmte is verloren.',
            'Denk aan pakketten over een lange afstand: stroom is het aantal vrachtwagens, spanning de lading per wagen. Grotere wagens betekenen minder wagens, en elke wagen kost onderweg iets. Zo reist stroom ver op hoge spanning: weinig stroom, dus veel minder warmteverlies. Vlak bij jou zet een transformator, een kast die spanning omhoog of omlaag zet, haar weer omlaag.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'levels',
          title: 'De Nederlandse spanningsniveaus',
          teach: [
            'Het net lijkt op het wegennet: snelwegen voor de lange afstand, straten voor de laatste meters. Bovenaan staat de extra hoogspanning (EHS) van 380 en 220 kV, met daaronder de hoogspanning (HS) van 150 en 110 kV.\n\nBeide beheert TenneT, de landelijke netbeheerder. Het bedrijf is eigendom van de Staat. In vaktaal heet het TSO (transmission system operator).',
            'Daaronder volgt middenspanning (MS), meestal 10 tot 20 kV. Die begint bij het onderstation, het station waar hoogspanning wordt omgezet. Van daar loopt ze door steden en dorpen naar de netstations, de kleine stations in de straten, en naar grote klanten zoals fabrieken en kassen.\n\nOnderaan staat laagspanning (LS), 400/230 V: de kabels in je straat en de aansluiting van je huis. Bijna elke woning hangt aan laagspanning.\n\nSoms zit tussen hoog- en middenspanning nog een tussenspanning van zo’n 50 of 25 kV.',
          ],
          why: [
            'Hogere spanning vervoert vermogen zuiniger, maar vraagt meer isolatie en afstand tot huizen en mensen. Daarom gebruik je de hoogste spanning voor de grote afstanden en komt die niet in de straat.',
            'De spanning gaat in trappen omlaag, omdat elke transformator één omzetting doet. Elk niveau is gemaakt voor zijn taak: veel vermogen over grote afstand bovenaan, weinig vermogen vlak bij de klant onderaan.',
          ],
          simpler: [
            'Zie het net als wegen: snelwegen voor de lange afstand, straten voor de laatste meters. De grootste verbindingen heten extra hoogspanning en hoogspanning. Die beheert TenneT, het bedrijf van de Staat dat het landelijke net runt. Het Engelse woord voor zo’n beheerder is TSO.',
            'Onder de snelwegen komen de provinciale wegen en dan je eigen straat. Middenspanning is de provinciale weg: van het onderstation door steden en dorpen naar de kleine stations in de straten. Laagspanning is je eigen straat en je voordeur, en bijna elke woning hangt eraan.',
          ],
          ask: ['r4', 'r1', 'c0'],
        },
        {
          id: 'dso',
          title: 'Wie de regionale netten beheert',
          teach: [
            'Onder TenneT beheren regionale netbeheerders het MS- en LS-net. In vaktaal heten ze DSO (distribution system operator). De drie grote zijn Enexis, Liander en Stedin; kleinere zijn bijvoorbeeld Westland Infra, Coteq en Rendo.\n\nIn zijn eigen gebied heeft elk een monopolie. Dat is logisch: er ligt maar één net in een straat, dus je kunt geen netbeheerder kiezen.',
            'Enexis beheert grote delen van het noorden, oosten en zuiden. Liander vooral Gelderland, Noord-Holland, Flevoland en Friesland. Stedin vooral Zuid-Holland, Utrecht en Zeeland.\n\nDe energieleverancier, waaraan je je rekening betaalt, beheert het net niet. Die verkoopt alleen de stroom.',
          ],
          why: [
            'In een straat past maar één stel kabels. Concurrentie zou dubbele kabels betekenen, dus elk gebied heeft één beheerder, en die heeft vanzelf een monopolie.',
            'De leverancier en de netbeheerder doen iets anders: de ene verkoopt stroom, de andere vervoert hem. Alle leveranciers gebruiken dezelfde kabels, dus die kabels horen bij een partij die zelf geen stroom verkoopt.',
          ],
          simpler: [
            'Het is als wegbeheer: elke regio heeft één wegbeheerder en je kunt er geen andere kiezen, want er ligt maar één weg. Zo beheren Enexis, Liander en Stedin elk hun eigen gebied zonder concurrent. Daarom heet het een monopolie.',
            'De wegbeheerder legt de weg aan, maar de winkels verkopen wat erover wordt aangevoerd. Zo beheert je netbeheerder het net in jouw wijk, terwijl je energieleverancier alleen de stroom verkoopt waarvoor jij de rekening betaalt.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'border',
          title: 'Aan wiens kant van het station?',
          teach: [
            'In het onderstation komen TenneT en de regionale netbeheerder samen. TenneT beheert de HS-kant. De regionale netbeheerder beheert de MS-kant, met de MS-rail (de dikke staaf waar alle MS-kabels op aansluiten) en de uitgaande kabels. Wie eigenaar is van de transformator daartussen, verschilt per station.',
            'Die transformator zet 150 kV om naar bijvoorbeeld 20 kV. Zit hij vol, dan kan er aan de MS-kant niets meer bij, hoe dik de kabels ook zijn.\n\nLoopt een project vast, dan is de nuttige vraag: zit de grens aan de HS-kant van TenneT of aan onze MS-kant, en wie moet er in actie komen?',
          ],
          why: [
            'Elke beheerder beheert zijn eigen spanningsniveau, en de transformator is waar het ene niveau in het andere overgaat. Daarom loopt de grens door het onderstation: TenneT’s hoogspanning aan de ene kant, de middenspanning van de regio aan de andere.',
            'Een transformator kan maar een maximaal vermogen doorgeven, anders wordt hij te warm. Alle kabels erachter delen dat ene plafond, dus dikkere kabels maken geen ruimte als de transformator vol zit.',
          ],
          simpler: [
            'Denk aan een grensovergang tussen twee landen. In het onderstation loopt zo’n grens: aan de ene kant beheert TenneT, aan de andere kant de regionale netbeheerder. De MS-rail is de dikke staaf waar alle kabels van de regionale beheerder aan vastzitten, zoals een stekkerdoos waar alles in steekt.',
            'Een trechter laat niet meer door dan zijn smalste punt. De transformator in het onderstation is zo’n smal punt. Zit hij vol, dan helpen dikkere kabels erachter niet. Vraag dus: zit de grens bij TenneT of bij ons?',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is de kant van TenneT in het station. Wij beginnen bij de 10 kV-rail.”',
      recall: [
        {
          q: 'In een kabel gaat stroom verloren als warmte. Een netbeheerder verdubbelt de spanning op zijn kabels, van 10 naar 20 kilovolt. Er gaat evenveel vermogen doorheen. Wat gebeurt er met het verlies?',
          options: [
            'Het wordt de helft, want er loopt nog maar half zoveel stroom',
            'Het blijft gelijk, want het vermogen en de kabels blijven gelijk',
            'Het wordt een kwart, want half zoveel stroom geeft veel minder warmte',
            'Het wordt dubbel, want de spanning wordt ook twee keer zo hoog',
          ],
          answer: 'Het wordt een kwart, want half zoveel stroom geeft veel minder warmte',
          hint: 'Doe het in twee stappen: eerst wat de stroom doet bij hetzelfde vermogen, dan hoe de warmte in een kabel van de stroom afhangt.',
          why: 'Met dubbele spanning heb je voor hetzelfde vermogen half zoveel stroom nodig. De warmte in een kabel daalt sneller dan de stroom: bij half zoveel stroom blijft er een kwart over (½ × ½). Daarom gaat stroom over lange afstanden op een zo hoog mogelijke spanning.',
        },
        {
          q: 'Een collega zegt dat een groot kassencomplex “op MS zit”: het is aangesloten op middenspanning, niet op de kabel in de straat en ook niet op de hoge masten. Welke spanning hoort daarbij?',
          options: ['10 tot 20 kV', '220 tot 380 kV', '230 tot 400 V', '110 tot 150 kV'],
          answer: '10 tot 20 kV',
          why: 'Een kas vol lampen vraagt meer stroom dan een straatkabel van 230 tot 400 volt aankan. Middenspanning is in Nederland meestal 10 tot 20 kilovolt en loopt door wijken en dorpen, dus dat is dichtbij genoeg. Vanaf 110 kilovolt zit je op het net van TenneT, voor heel grote klanten.',
        },
        {
          q: 'In een dorp in Zeeland valt bij tientallen huizen de stroom uit door een kapotte straatkabel. Wie moet de kabel repareren?',
          options: [
            'TenneT, want die beheert de kabels in het hele land',
            'De energieleverancier waaraan het dorp haar rekening betaalt',
            'De gemeente, want de straat is van haar',
            'Stedin, de regionale netbeheerder in dat gebied',
          ],
          answer: 'Stedin, de regionale netbeheerder in dat gebied',
          why: 'Een straatkabel is laagspanning, en dat net beheert de regionale netbeheerder; in Zeeland is dat Stedin. TenneT beheert 110 kV en hoger, en een leverancier verkoopt alleen de stroom.',
        },
        {
          q: 'Een collega vraagt waarom we niet gewoon 230 V door het hele land sturen, want hoogspanning lijkt een stuk gevaarlijker. Wat antwoord je?',
          options: ['Hoogspanning is veiliger voor wie onder de lijnen woont', 'Bij hoge spanning loopt er minder stroom, dus minder warmteverlies', 'Kabels voor hoge spanning zijn goedkoper dan kabels voor lage spanning', 'Woningen hebben hoge spanning nodig voor hun apparaten'],
          answer: 'Bij hoge spanning loopt er minder stroom, dus minder warmteverlies',
          why: 'Hetzelfde vermogen vraagt bij hogere spanning minder stroom, en het verlies volgt het kwadraat van de stroom. Daarom reist stroom op hoge spanning.',
        },
        {
          q: 'Stroom van een windpark gaat in stappen naar een woonhuis. Zet de spanningsniveaus waar hij langs komt op volgorde, van het hoogste naar het laagste.',
          kind: 'order',
          items: [
            '380 en 220 kV: extra hoogspanning',
            '150 en 110 kV: hoogspanning',
            '10 tot 20 kV: middenspanning',
            '400/230 V: laagspanning',
          ],
          why: 'Het net gaat stap voor stap omlaag: van de extra hoogspanning als ruggengraat via hoog- en middenspanning naar de laagspanningskabels in de straat.',
        },
        {
          q: 'Een nieuwe collega vraagt wie wat beheert. Koppel elke netbeheerder aan zijn net of gebied.',
          kind: 'match',
          pairs: [
            ['TenneT', 'Het net van 110 kV en hoger'],
            ['Enexis', 'Grote delen van het noorden, oosten en zuiden'],
            ['Liander', 'Gelderland, Noord-Holland, Flevoland en Friesland'],
            ['Stedin', 'Zuid-Holland, Utrecht en Zeeland'],
          ],
          why: 'TenneT beheert het landelijke net van 110 kV en hoger; de drie grote regionale netbeheerders hebben elk hun eigen gebied voor het MS- en LS-net.',
        },
        {
          q: 'Kwekers willen samen 20 MW extra. Jij werkt bij de regionale netbeheerder, en een collega zegt dat de 150/20 kV-transformator in het onderstation vol zit. Wat is de beste eerste vraag?',
          options: [
            'Van wie is die transformator: zit de grens bij TenneT of bij ons?',
            'Kunnen de kwekers zelf dikkere kabels in hun eigen straat leggen?',
            'Kan TenneT naast de kassen een nieuw 380 kV-station bouwen?',
            'Kan de leverancier voor het gebied meer kWh inkopen?',
          ],
          answer: 'Van wie is die transformator: zit de grens bij TenneT of bij ons?',
          why: 'Zoek eerst uit aan wiens kant de grens zit en wie in actie moet komen. Een nieuw 380 kV-station kan uiteindelijk nodig zijn, maar het staat ver van een eerste vraag. Dikkere kabels helpen niet als de transformator vol zit, en kWh van een leverancier zijn het probleem niet.',
        },
      ],
      practice: [
        {
          q: 'Onder de grond gaat een oude kabel van 10.000 volt stuk. Hij hoort bij het middenspanningsnet, tussen de hoge masten en de kabel in je straat. Een stadsdeel heeft geen stroom. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De huizen zaten rechtstreeks op deze kabel', 'De transformatorhuisjes in de wijk krijgen geen stroom meer', 'Een fabriek kan ook rechtstreeks op deze kabel zitten', 'TenneT moet de kabel repareren', 'De regionale netbeheerder moet de kabel repareren'],
          answers: ['De transformatorhuisjes in de wijk krijgen geen stroom meer', 'Een fabriek kan ook rechtstreeks op deze kabel zitten', 'De regionale netbeheerder moet de kabel repareren'],
          why: 'Voor een woning is 10.000 volt veel te hoog. Een transformatorhuisje (netstation) maakt er eerst 230 en 400 volt van. Een fabriek heeft vaak een eigen transformator. TenneT beheert de hoogspanning, vanaf 110.000 volt. Blijf ver weg van een beschadigde kabel: dat is levensgevaarlijk.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over een nieuw bedrijventerrein. Iemand zegt: “We hebben gewoon een dikkere kabel vanaf het TenneT-station nodig.” Een collega begint over de 150/20 kV-transformator.',
        ask: 'Wat vraag je om er grip op te krijgen?',
        model: 'Welk deel is van ons en welk deel van TenneT: is er in het station ruimte aan de 20 kV-kant, of is de 150/20 kV-transformator zelf de grens? Als die transformator vol zit, helpt een dikkere kabel vanaf het station niks en moet TenneT erbij. Wie praat er hierover met TenneT?',
        rubric: [
          'Maakt onderscheid tussen de hoogspanningskant van TenneT en de regionale MS-kant',
          'Vraagt waar de echte grens zit: kabel of transformator',
          'Vraagt wie de afstemming met TenneT doet',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden de Nederlandse spanningsniveaus uit en wie welk niveau beheert.',
      terms: [
        { term: 'TenneT', def: 'De landelijke netbeheerder, eigendom van de Staat. TenneT beheert de grote verbindingen van 110 kV en hoger door het hele land.' },
        { term: 'Hoogspanning', def: 'In Nederland 110 en 150 kV, plus extra hoogspanning van 220 en 380 kV. De snelwegen van het net, allemaal beheerd door TenneT.' },
        { term: 'Middenspanning', def: 'MS: meestal 10 tot 20 kV. Loopt van het onderstation door dorpen en steden naar de netstations en naar grote klanten, en wordt beheerd door de regionale netbeheerders.' },
        { term: 'Laagspanning', def: 'LS: 400/230 V. De kabels in de straat en de aansluiting van een woning.' },
        { term: 'Regionale netbeheerder', def: 'Het bedrijf dat in een gebied het MS- en LS-net beheert, zoals Enexis, Liander of Stedin. Het heeft daar een monopolie, en verkoopt zelf geen stroom.' },
      ],
    },
    {
      id: 'eng.gridbasics.path',
      gist: 'Het onderstation zet 150 of 110 kV om naar MS; MS-ringen voeden netstations, die met een transformator naar 400 V de straatkabels voeden.',
      film: 'eng.gridbasics.path',
      title: 'Van onderstation tot stopcontact',
      pre: [
        {
          q: 'Een kabel loopt in een ring vanuit een groot onderstation langs zo’n 15 netstations (transformatorhuisjes) en weer terug. Hoe staat zo’n ring normaal geschakeld?',
          options: ['Op één plek onderbroken: elk huisje krijgt stroom van één kant', 'Overal gesloten: elk huisje krijgt stroom van twee kanten tegelijk', 'Op elke plek onderbroken: elk huisje heeft een eigen kabel', 'Alleen overdag aan: ’s nachts is er weinig stroom nodig'],
          answer: 'Op één plek onderbroken: elk huisje krijgt stroom van één kant',
          why: 'De onderbreking heet het normaal openpunt. Daardoor werken de twee helften los van elkaar. Raakt een graafmachine de kabel, dan valt maar één helft uit. Monteurs sluiten het kapotte stuk af en zetten het openpunt dicht: de rest krijgt dan stroom van de andere kant. Bij een gesloten ring zou de storing van twee kanten gevoed worden.',
        },
      ],
      parts: [
        {
          id: 'substation',
          title: 'Het onderstation zet de spanning omlaag',
          teach: [
            'De stroom komt van TenneT binnen in een onderstation: een omheind terrein waar grote transformatoren de spanning van 150 of 110 kV omlaag zetten naar 10 of 20 kV. Vanaf de MS-rail (busbar), een dikke koperen staaf waar alle kabels op aansluiten, vertrekken MS-kabels alle kanten op.\n\nIn het onderstation komen het landelijke en het regionale net samen, en daar ligt vaak de capaciteit voor een hele stad of regio vast.',
          ],
          why: [
            'Het net vertakt van weinig grote verbindingen naar veel kleine. Eén transformator voedt via de MS-rail (de dikke koperen rail waar alle MS-kabels aan hangen) veel kabels tegelijk, dus zijn capaciteit begrenst alles wat erachter hangt.',
          ],
          simpler: [
            'Zie het als een groot verdeelcentrum voor pakketten: de vrachtwagens van de snelweg (hoogspanning) komen binnen en de pakketten gaan op kleinere bestelwagens naar alle wijken. In het onderstation zetten grote transformatoren de spanning omlaag. De MS-rail is de dikke staaf waar alle uitgaande kabels aan hangen. Hier ligt vaak de capaciteit van een hele stad vast.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ring',
          title: 'Ringen met een openpunt',
          teach: [
            'MS-kabels liggen in ringen: een kabel vertrekt uit het onderstation, gaat langs een reeks netstations en komt terug. De ring wordt op één punt open bedreven, het normaal openpunt, zodat elke helft van één kant gevoed wordt; een gesloten ring vraagt een veel ingewikkelder beveiliging (protection) om fouten te vinden.\n\nNa een kabelstoring schakelen de bedrijfsvoerders het kapotte stuk vrij en sluiten ze het openpunt. Zo hebben de meeste klanten weer stroom terwijl de kabel gerepareerd wordt.',
          ],
          why: [
            'Een lus geeft elk netstation twee wegen. Houd je hem open, dan komt de stroom steeds van één kant en is een fout makkelijk te vinden. Valt een stuk uit, dan sluit je het openpunt en voedt de andere kant.',
          ],
          whyMore: [
            'Een beveiliging is een automaat die bij een fout de stroom afschakelt. In een gesloten ring stroomt er van twee kanten stroom naar een fout, en moet elke automaat bepalen of hij of zijn buurman moet afschakelen. Eén voedingsrichting maakt dat simpel.',
          ],
          simpler: [
            'Denk aan een rondweg die op één punt is afgesloten, het openpunt, zodat elke helft van één kant bereikbaar is. De beveiliging, het automatische systeem dat een fout opspoort en de stroom afsluit, heeft het zo makkelijker. Valt een stuk uit, dan wordt dat stuk losgekoppeld en komt de stroom via de andere kant.',
          ],
          ask: ['r4'],
        },
        {
          id: 'street',
          title: 'Het netstation in de straat',
          teach: [
            'Het netstation, ook wel wijktrafo of trafohuisje, is het kleine stenen gebouwtje of de groene kast in je straat. Daarin: een MS-installatie (switchgear, de schakelaars) voor de ring, een transformator van 10 kV naar 400 V van meestal 400 of 630 kVA (oudere 250, sommige nieuwe 1.000), en een LS-rek met zekeringen voor elke uitgaande straatkabel.\n\nIn kantoorgebouwen en bij grote klanten staat de MS-apparatuur vaak in een aparte MS-ruimte.',
            'Planners rekenen met zo’n 2 kVA piekbelasting per woning, dus een transformator van 630 kVA voedt ruwweg 300 woningen, nog zonder marge voor groei.\n\nWarmtepompen en elektrische auto’s verhogen die piek, daarom zijn netstations vaak een knelpunt.',
          ],
          why: [
            'De transformator brengt de spanning terug naar wat een woning aankan. De zekeringen per straatkabel zorgen dat een fout of overbelasting in één straat alleen die straat uitschakelt.',
            'Een transformator is vol als de woningen erachter samen meer vragen dan hij levert. Het getal per woning is een gemiddelde piek, want niet elke woning piekt tegelijk. Een warmtepomp of auto verhoogt het, dus passen er minder woningen op.',
          ],
          simpler: [
            'Het netstation, ook wel wijktrafo, is het kleine gebouwtje of de groene kast in je straat. Erin zitten een transformator en een LS-rek: een rek met een zekering voor elke straatkabel, zoals de groepenkast in je huis. kVA (kilovoltampère) is het maximum dat de transformator kan leveren, zoals pk zegt hoeveel een motor maximaal kan.',
            'Plannen werkt als een bus: een bus heeft een vast aantal stoelen en je rekent hoeveel mensen er in de spits in moeten. Planners rekenen per woning met 2 kVA in de piek. Een transformator van 630 kVA voedt dan ruwweg 300 woningen. Warmtepompen en auto’s maken de piek hoger, dus de ruimte krapper.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'connection',
          title: 'Tot en met de meter',
          teach: [
            'Vanaf het netstation lopen LS-kabels door de straten, elk voor tientallen woningen. Naar elk huis loopt een aansluitkabel die eindigt bij de hoofdzekering, de zekering die de hele aansluiting beveiligt, en de meter in de meterkast.\n\nTot en met de meter is alles van de netbeheerder; alles daarna is van de eigenaar.',
          ],
          why: [
            'De meter meet en rekent af wat het net levert, dus daar ligt de grens van de verantwoordelijkheid. De hoofdzekering beschermt de aansluiting; wat erachter ligt, is de installatie van de klant.',
          ],
          simpler: [
            'Zie je woning als een huis aan een straat: de LS-kabel is de straat voor tientallen woningen, de aansluitkabel het pad naar jouw voordeur. In de meterkast eindigt het pad in de hoofdzekering, de beveiliging van de hele aansluiting, met de meter erbij. Alles tot en met de meter is van de netbeheerder, alles daarna is van jou.',
          ],
          ask: ['r3'],
        },
        {
          id: 'field',
          title: 'Met de hand of op afstand',
          teach: [
            'Wat je in het veld ziet: op veel plekken wordt het openpunt nog met de hand geschakeld, dus een monteur rijdt eerst naar het station. Nieuwere stations krijgen afstandsbediening en kortsluitverklikkers (fault passage indicators), kastjes die laten zien langs welk stuk de foutstroom ging. Daarom duurt herstel in het ene gebied 30 minuten en in het andere 2 uur.\n\nEen scherpe vraag: waar zit het openpunt, en kunnen we het op afstand schakelen?',
          ],
          example: {
            kind: 'worked',
            text: 'Een huis in Tilburg: TenneT levert 150 kV aan het onderstation, waar twee 150/10 kV-transformatoren een 10 kV-rail voeden. Een 10 kV-kabel vertrekt in een ring langs 12 netstations.\n\nNetstation 7 heeft een transformator van 400 kVA en zes LS-kabels; één daarvan loopt door de straat en voedt 35 woningen. De aansluitkabel van het huis eindigt bij een hoofdzekering van 3 × 25 A.\n\nValt de ringkabel tussen netstation 6 en 7 uit, dan openen de bedrijfsvoerders de schakelaars aan beide kanten van dat stuk en sluiten ze het normaal openpunt: netstation 7 krijgt weer stroom van de andere kant.',
          },
          film: true,
          why: [
            'Bij een storing moet je eerst weten waar de fout zit, en dan het openpunt omzetten. Verklikkers wijzen het stuk aan en afstandsbediening schakelt zonder rijden. Zonder die twee zoekt en rijdt een monteur, en dat kost uren.',
          ],
          simpler: [
            'Een slagboom op een rondweg: bij veel stations moet een monteur er eerst naartoe rijden om hem met de hand te bedienen. Nieuwere stations hebben afstandsbediening en kastjes die laten zien langs welk stuk de storing liep, zoals een rookmelder die aangeeft in welke kamer het brandt. Vraag: waar zit het openpunt, en kan het op afstand?',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben station 7 teruggevoed vanuit de andere helft van de ring. Het defecte stuk is vrijgeschakeld.”',
      recall: [
        {
          q: 'Een graafmachine raakt een van de straatkabels die uit een netstation komen, en de huizen aan die kabel vallen uit. Wat gebeurt er in de regel met een straat aan een andere kabel van hetzelfde station?',
          options: [
            'Die houdt stroom, want de kapotte kabel heeft een eigen zekering in het station',
            'Die houdt stroom, want het openpunt van de ring sluit en voedt die van elders',
            'Die valt ook uit, want de twee kabels delen samen één zekering in het station',
            'Die valt ook uit, want de ring moet eerst worden omgeschakeld voor er stroom is',
          ],
          answer: 'Die houdt stroom, want de kapotte kabel heeft een eigen zekering in het station',
          hint: 'Denk na over hoe het station zijn stroom over de straten verdeelt.',
          why: 'Het LS-rek in een netstation heeft zekeringen voor elke uitgaande straatkabel, dus een fout op één kabel zet alleen die kabel uit. De MS-ring en zijn openpunt spelen bij een storing in een straatkabel geen rol.',
        },
        {
          q: 'Een monteur opent een netstation, het huisje met stroomapparatuur in een woonstraat. Wat verwacht hij daarin te vinden?',
          hint: 'Volg de stroom: hij komt op middenspanning binnen en moet naar de huizen. Wat is daarvoor nodig, aan elke kant?',
          options: ['Een 150/10 kV-transformator met een rail voor hoogspanning', 'Een kleine centrale die de straat zelf van stroom voorziet', 'Schakelaars, een trafo van 10 kV naar 400 V en zekeringen', 'Een rij meters van de woningen, zonder transformator'],
          answer: 'Schakelaars, een trafo van 10 kV naar 400 V en zekeringen',
          why: 'De stroom komt binnen op 10 kV en moet als 400 V de straat in. Daarvoor is de transformator. Met de schakelaars zet je een stuk kabel uit, en de zekeringen beschermen de straatkabels. De meters hangen bij de mensen thuis.',
        },
        {
          q: 'Op een kaart wil je laten zien waar het landelijke net van TenneT overgaat in het regionale net. Waar ligt die overgang?',
          options: ['Bij de meter in huis', 'In het onderstation', 'In het netstation', 'Bij de centrale'],
          answer: 'In het onderstation',
          why: 'In het onderstation komt de stroom van TenneT binnen op 150 of 110 kV. Grote transformatoren maken er middenspanning van, en die kabels beheert de regionale netbeheerder. Het netstation in de straat ligt dus al helemaal in het regionale net.',
        },
        {
          q: 'Een bewoner vraagt tot waar de netbeheerder verantwoordelijk is voor zijn huisaansluiting. Wat zeg je?',
          options: ['Tot en met de straatkabel', 'Tot en met het netstation', 'Tot en met het eerste stopcontact', 'Tot en met de elektriciteitsmeter'],
          answer: 'Tot en met de elektriciteitsmeter',
          why: 'De kabel naar binnen, de aansluiting en de meter zijn van de netbeheerder. Alles daarna, zoals de groepenkast en de stopcontacten, is van de eigenaar. Bij een storing achter de meter bel je dus een installateur.',
        },
        {
          q: 'Een middenspanningskabel loopt als een ring, die normaal op één punt open staat. Er gaat een stuk kapot. Wat gebeurt er dan, van eerst naar laatst?',
          kind: 'order',
          items: [
            'Door de storing valt een stuk van de ring uit',
            'De bedrijfsvoerders schakelen dat kapotte stuk los van de rest',
            'Ze sluiten het open punt, nu het kapotte stuk los is',
            'Klanten hebben weer stroom terwijl het stuk wordt gerepareerd',
          ],
          why: 'Eerst wordt het kapotte stuk vrijgeschakeld, daarna gaat het openpunt dicht en voedt de andere kant van de ring de rest. De reparatie mag intussen rustig duren.',
        },
        {
          q: 'Een middenspanningskabel gaat kapot en klanten zitten zonder stroom. De netbeheerder wil dat ze voortaan sneller weer stroom hebben. Welke maatregelen helpen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een ring met een open punt dat je na een storing kunt sluiten', 'Schakelaars op afstand bedienen, zodat niemand eerst hoeft te rijden', 'Dikkere kabels voor laagspanning in de straten', 'Een grotere transformator in de netstations', 'Verklikkers die laten zien langs welk stuk de foutstroom ging'],
          answers: ['Een ring met een open punt dat je na een storing kunt sluiten', 'Schakelaars op afstand bedienen, zodat niemand eerst hoeft te rijden', 'Verklikkers die laten zien langs welk stuk de foutstroom ging'],
          why: 'Herstel draait om snel vinden welk stuk kapot is en daar omheen schakelen. De dikte van de LS-kabel of de grootte van de transformator verandert dat niet.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een team wil sneller de stroom terug hebben bij klanten na een MS-storing. Ze laten hersteltijden zien van 2 à 3 uur in sommige gebieden en 30 minuten in andere.',
        ask: 'Wat vraag je over de netstructuur?',
        model: 'Is het MS-net in de trage gebieden opgebouwd als ringen met een openpunt dat je kunt omschakelen, of liggen er radiale kabels, enkele voedingen zonder tweede route? En waar kan op afstand geschakeld worden, en waar moet een monteur eerst naar het netstation rijden? Het verschil zit misschien in de netstructuur en de reistijd, niet in de mensen.',
        rubric: [
          'Vraagt of er een ring is met een schakelbaar openpunt',
          'Vraagt naar schakelen op afstand versus ter plaatse',
          'Kijkt naar structuur en reistijd voordat de teams de schuld krijgen',
        ],
      },
      sayIt: 'Leg een familielid in 60 seconden uit hoe stroom van een onderstation in zijn stopcontact komt.',
      terms: [
        { term: 'Onderstation', def: 'Omheind station waar de 150 of 110 kV van TenneT wordt omgezet naar middenspanning (10 tot 20 kV). Hier komen het landelijke en het regionale net samen.' },
        { term: 'Normaal openpunt', def: 'De schakelaar die in een MS-ring openstaat, zodat elke helft van één kant gevoed wordt. Na een storing sluit je hem om klanten van de andere kant weer stroom te geven.' },
        { term: 'Netstation', def: 'Het kleine stenen gebouwtje of de groene kast in de straat (wijktrafo). Zet MS om naar 400/230 V voor de straatkabels.' },
        { term: 'MS-ruimte', def: 'Een ruimte met MS-apparatuur in een gebouw of bij een grote klant, in plaats van een los netstation in de straat.' },
        { term: 'Hoofdzekering', def: 'De zekering aan het eind van de huisaansluiting. Hij schakelt uit als het huis meer trekt dan de aansluiting aankan, bijvoorbeeld meer dan 3 × 25 A.' },
      ],
    },
    {
      id: 'eng.gridbasics.balance',
      gist: 'Het net slaat niets op: productie moet elke seconde gelijk zijn aan verbruik, en de frequentie van 50 Hz laat zien of dat klopt.',
      title: 'Balans en frequentie',
      pre: [
        {
          q: 'Ergens in Europa valt een grote elektriciteitscentrale uit. Er wordt dan meer stroom gebruikt dan gemaakt. Wat gebeurt er in Nederland in de eerste seconden?',
          options: ['Niets, want de centrale staat in een ander land', 'De draaiende centrales gaan een fractie langzamer draaien', 'Een deel van de huizen zit een paar tellen zonder stroom', 'Extra windmolens gaan aan om het tekort op te vangen'],
          answer: 'De draaiende centrales gaan een fractie langzamer draaien',
          why: 'De andere centrales vangen het tekort even op en vertragen, zoals een fietser die een heuvel op gaat. Alle generatoren in Europa zitten aan elkaar vast, dus je ziet het overal: de frequentie zakt iets onder de 50 hertz. Pas daarna springen reserves bij. Huizen afschakelen is de laatste noodstap.',
        },
      ],
      parts: [
        {
          id: 'frequency',
          model: { id: 'eng.gridbasics.balance.frequency', after: 1 },
          title: 'De frequentie laat de balans zien',
          teach: [
            'Elektriciteit sla je in het net zelf niet op. Elke seconde moet er evenveel stroom worden gemaakt als er wordt gebruikt: dat heet balans. Het is als een peloton wielrenners: zolang iedereen even hard trapt, blijft het samen.\n\nHet teken van balans is de frequentie: hoe vaak per seconde de wisselspanning heen en weer gaat, 50 Hz in heel continentaal Europa. Alle generatoren van Portugal tot Polen zijn gekoppeld en draaien in de maat van die 50.',
            'Wordt er meer verbruikt dan geproduceerd, dan worden de generatoren zwaarder belast. Ze gaan iets langzamer draaien, en de frequentie zakt, zoals een peloton dat tegen een helling opkomt. Bij te veel productie stijgt hij.\n\nOp een gewone dag gaat het om honderdsten van een hertz. Staat er 49,95, dan is er net iets te weinig productie.',
          ],
          why: [
            'Een kabel is geen tank. Stroom die wordt opgewekt, moet op hetzelfde moment ergens verbruikt worden, want er is niets in het net waar hij kan wachten. Daarom moeten productie en verbruik elke seconde gelijk zijn.',
            'Generatoren draaien mee met het net. Haalt het verbruik meer energie weg dan de centrales leveren, dan komt dat tekort uit de draaiende beweging van de generatoren. Ze gaan langzamer draaien en de frequentie zakt.',
          ],
          whyMore: [
            null,
            'Een grote generator heeft een zware draaiende as vol bewegingsenergie. Die energie komt vrij als het net iets tekortkomt, ten koste van het toerental. Zo is de frequentie een directe meter van tekort of overschot.',
          ],
          simpler: [
            'Stroom wordt niet bewaard: wat je nu gebruikt, wordt nu gemaakt. Zie alle generatoren als fietsers die aan elkaar vastzitten. De frequentie, 50 Hz, is hun snelheid: hoe snel de wisselspanning heen en weer gaat. Productie is het trappen, verbruik de wind en helling die remmen. Is dat gelijk, dan blijft de snelheid gelijk. Dit geldt voor heel continentaal Europa.',
            'Wordt er meer gebruikt dan gemaakt, dan remt dat de fietsers af, zoals een helling: de generatoren worden zwaarder belast en draaien iets langzamer. Dan zakt de frequentie. Bij te veel productie stijgt hij. Een stand van 49,95 betekent dus: net iets te weinig productie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reserves',
          title: 'Wie de balans bewaakt',
          teach: [
            'TenneT is in Nederland ook de systeembeheerder: naast het hoogspanningsnet bewaakt het de balans. Dat doet het niet met eigen centrales, maar met gekocht reservevermogen: producenten, batterijen en grote verbruikers die zich vooraf hebben aangemeld om op afroep meer of minder te leveren, en daarvoor betaald krijgen. Drie lagen springen na elkaar bij.',
            'De eerste laag is FCR (frequency containment reserve): reserve die automatisch binnen seconden op de frequentie reageert, zonder dat iemand iets beslist, zoals je reflex als je struikelt. FCR houdt de afwijking klein, maar brengt de frequentie nog niet terug.\n\nDan volgt aFRR (automatic frequency restoration reserve): reserve die TenneT automatisch aanstuurt, binnen minuten. Die brengt de frequentie terug naar 50 Hz.\n\nBij een langere afwijking volgt mFRR (manual frequency restoration reserve): een operator van TenneT roept het vermogen met de hand af. Dat duurt langer, tot ongeveer een kwartier.',
          ],
          why: [
            'Een afwijking kan elk moment komen en elke kant op. Daarom houdt TenneT reservevermogen achter de hand dat omhoog én omlaag kan, en betaalt het partijen voor hun beschikbaarheid, ook als er niets nodig blijkt.',
            'De lagen volgen de tijd. Eerst moet de frequentie ophouden met zakken, wat alleen automatisch en razendsnel kan. Daarna is er tijd om terug te sturen naar 50 Hz, en bij een lange afwijking voor handmatig afroepen.',
          ],
          simpler: [
            'TenneT houdt het net in balans zoals een trainer die wisselspelers klaar heeft staan. Producenten, batterijen en grote verbruikers hebben zich vooraf aangemeld en krijgen betaald om op afroep meer of minder te leveren. Drie lagen springen na elkaar bij, van snel naar langzaam.',
            'Drie lagen, van reflex tot handwerk. De eerste, FCR, grijpt automatisch in binnen seconden, zoals je reflex als je struikelt: ze houdt de afwijking klein maar herstelt niets. De tweede, aFRR, brengt de frequentie in minuten automatisch terug naar 50 Hz. De derde, mFRR, is handwerk: een operator roept het vermogen op, tot ongeveer een kwartier.',
          ],
          ask: ['r4'],
        },
        {
          id: 'brp',
          title: 'De balanceringsverantwoordelijke',
          teach: [
            'Elke aansluiting valt onder een balanceringsverantwoordelijke (balance responsible party, BRP): een bedrijf, vaak de energieleverancier. Voor 2026 heette dat de programmaverantwoordelijke; oudere stukken gebruiken die naam nog. De dag ervoor geeft de BRP aan TenneT op hoeveel zijn klanten gaan afnemen en zijn producenten gaan leveren: het programma.\n\nVergelijk het met een reservering voor 20 gasten waar er 26 komen: de keuken moet op het laatste moment extra bijspringen.',
            'Wijkt de werkelijkheid af van het programma, dan heet dat onbalans. De BRP betaalt dan de onbalansprijs: wat het reservevermogen kost dat TenneT daarvoor inzet. Zo voelt de markt wat balanceren kost.\n\nBalans gaat over het hele land, congestie over één plek: een kabel of transformator die vol zit. Een net kan in balans zijn en toch op één plek vol zitten, zoals genoeg water in het land maar één te smalle leiding.',
          ],
          why: [
            'Zonder vooraf opgegeven programma kan TenneT pas reageren als de afwijking er is. Weet het net vooraf wat iedereen verwacht te doen, dan hoeft alleen het verschil tussen plan en werkelijkheid te worden bijgestuurd.',
            'Wie afwijkt, laat TenneT reserve inzetten, en die reserve kost geld. TenneT rekent die kosten door aan wie uit balans was. Zonder die prijs heeft niemand reden zijn programma nauwkeurig te maken.',
          ],
          whyMore: [
            null,
            'Balans gaat over of de totale hoeveelheid klopt, congestie over of die door de juiste kabel past. Ook als er in het land genoeg stroom is, kan een kabel op één plek maar een bepaald vermogen dragen. Het zijn twee losse grenzen.',
          ],
          simpler: [
            'Het is als een school die de dag ervoor de lunches bestelt. De balanceringsverantwoordelijke (BRP), vaak de energieleverancier, geeft TenneT door hoeveel stroom zijn klanten gaan gebruiken en zijn producenten gaan leveren: het programma. Klopt dat niet, dan moet er op het laatste moment worden bijgesprongen.',
            'Een bestelling die niet klopt: wijkt de werkelijkheid af van het programma, dan betaalt de BRP de rekening voor het bijspringen van TenneT, de onbalansprijs. Balans gaat over het hele land. Congestie gaat over één plek waar een kabel of transformator vol zit: er kan genoeg water in het land zijn en toch een te smalle leiding op één plek.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'disturb',
          title: 'Grote verstoringen en inertie',
          teach: [
            'Waar rekenen de Europese beheerders op als het misgaat? Op het wegvallen van 3.000 MW tegelijk, zoals twee grote centrales die in dezelfde seconde uitvallen. Dat heet het referentie-incident, en de FCR is zo groot gemaakt dat Europa dat aankan.\n\nZakt de frequentie toch ver, tot rond 49 Hz, dan worden automatisch delen van het verbruik afgeschakeld: load shedding. Een noodrem: liever een paar wijken even zonder stroom dan het hele net.',
            'Ook inertie (inertia) helpt. Generatoren zijn zware draaiende massa’s, zoals een zwaar vliegwiel dat niet meteen stilstaat. Valt er productie weg, dan remt die massa de daling van de frequentie af. Zo winnen de reserves een paar seconden.\n\nZon en wind hangen via omvormers aan het net en draaien niet mee. Hoe meer zon en wind, hoe minder inertie, en hoe sneller de frequentie na een klap verandert. Netbeheerders zoeken daar nog oplossingen voor, zoals batterijen die razendsnel bijspringen.',
          ],
          why: [
            'Reserves zijn berekend op het grootste verlies dat je redelijkerwijs verwacht. Gaat het toch verder mis, dan schakel je liever een stuk verbruik af dan dat de frequentie zo ver zakt dat centrales zichzelf loskoppelen en het tekort groter wordt.',
            'Een draaiende massa wil blijven draaien, zoals een vliegwiel. Valt er productie weg, dan levert die massa tijdelijk energie en daalt het toerental langzaam. Een omvormer is elektronica zonder draaiende massa, dus hij remt niets af.',
          ],
          simpler: [
            'Europa is voorbereid op het ergste normale ongeluk: het wegvallen van 3.000 MW tegelijk, zoals twee grote centrales in dezelfde seconde. De snelle reserve is daarop gemaakt. Zakt de frequentie toch tot rond 49 Hz, dan gaat automatisch een deel van het verbruik uit, een noodrem: liever een paar wijken even donker dan het hele net.',
            'Inertie is als een zwaar vliegwiel: een zware massa blijft even doordraaien en remt een snelle daling af. Generatoren zijn zulke zware massa’s. Zon en wind hangen via omvormers aan het net en doen dat niet. Hoe meer zon en wind, hoe sneller de frequentie dus verandert na een klap.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'local',
          title: 'Balans en het regionale net',
          teach: [
            'Voor een regionale netbeheerder speelt balans op twee manieren. De eerste is netverliezen (grid losses). Elk net verliest een paar procent van wat het transporteert als warmte in kabels en transformatoren, zoals een lekkende tuinslang. Die stroom koopt de netbeheerder zelf in.',
            'De tweede is flex: verbruik of productie dat je kunt verschuiven, zoals een batterij die laadt of ontlaadt wanneer het schikt. Een batterij die TenneT helpt met de balans, kan lokaal juist congestie veroorzaken als hij op het verkeerde moment laadt.\n\nEen scherpe vraag: “Voor wie stuurt deze batterij: voor de markt, voor TenneT of voor ons lokale net?”',
          ],
          example: {
            kind: 'faded',
            text: 'Op een zonnige zondag in mei maken de Nederlandse zonnepanelen meer stroom dan het land verbruikt. De onbalansprijs wordt negatief: wie stroom afneemt, krijgt betaald, en wie produceert, betaalt.\n\nTegelijk ziet een regionale netbeheerder dat een batterij van 10 MW in een gebied vol zonneparken op volle kracht begint te laden.',
            ask: 'Is die batterij voor het lokale net goed of slecht nieuws, en wat vraag je?',
            reveal: 'Er is te veel productie: TenneT roept reserves af om productie terug te regelen, en de negatieve prijs betaalt partijen om meer af te nemen of minder te produceren. De batterij helpt de landelijke balans. De frequentie beweegt nauwelijks: een overschot in Nederland verdeelt zich over het hele Europese net.\n\nLokaal telt het moment. In een gebied vol zonneparken is het rond het middaguur het drukst, want dan voeden de parken in. Een batterij die dan laadt, neemt stroom op die anders over de drukke kabel moet: goed nieuws. Laadt dezelfde batterij om 18:00 op volle kracht in een gebied met een avondpiek in afname, dan is het slecht nieuws. Vraag dus welke afspraken er over het laadmoment zijn.',
          },
          why: [
            'Stroom door een kabel verwarmt hem, en die warmte is energie die niet bij de klant aankomt. Dat verlies moet iemand vervangen: de netbeheerder, door extra stroom in te kopen.',
            'Een batterij volgt het signaal waarop hij stuurt: een tekort in het hele land. Dat signaal laat niet zien of zijn laden op de lokale kabel past. Die kabel heeft een eigen plafond.',
          ],
          simpler: [
            'Een net verliest een paar procent van wat het transporteert. Kabels en transformatoren worden warm, net als je telefoonlader, en die warmte is stroom die verdwijnt. Dat zijn netverliezen. De regionale netbeheerder moet die stroom zelf bijkopen, in elk net.',
            'Flex is verbruik of productie dat je kunt verschuiven, zoals een batterij die laadt wanneer het jou uitkomt. Eén batterij kan meerdere bazen hebben: de markt, TenneT of het lokale net. Laadt hij op het verkeerde moment, dan kan hij TenneT helpen maar de lokale kabel drukker maken. Vraag dus: voor wie stuurt hij?',
          ],
          ask: ['r2', 'r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Landelijk staat alles in balans, maar deze trafo heeft daar niks aan.”',
      recall: [
        {
          q: 'De frequentie van het stroomnet hoort 50 hertz te zijn. In de controlekamer van TenneT zakt ze naar 49,95. Wat past daarbij?',
          options: [
            'In Spanje breekt de zon door boven de grote zonneparken',
            'In Utrecht wordt een straatkabel van het stroomnet te warm door warmtepompen',
            'In Polen vallen plotseling twee grote windparken uit',
            'In Europa gaan ’s avonds veel fabrieken tegelijk dicht',
          ],
          answer: 'In Polen vallen plotseling twee grote windparken uit',
          why: 'Vallen er windparken uit, dan wordt er even minder stroom gemaakt dan gebruikt. De frequentie zakt dan in heel Europa. Meer zon of minder verbruik laat haar juist stijgen. Een te warme kabel zie je hier niet. Begin 2018 bleef ze wekenlang iets te laag: klokken op het net liepen bijna zes minuten achter.',
        },
        {
          q: 'Een energieleverancier heeft aan TenneT opgegeven dat zijn klanten morgen samen 500 MWh gebruiken. Het wordt 560 MWh. Wat gebeurt er?',
          options: ['Niets, want de frequentie vangt het verschil vanzelf op', 'De regionale netbeheerder koopt het verschil in en rekent het later door', 'De klanten van de leverancier krijgen die dag minder stroom', 'De leverancier betaalt voor de afwijking: de onbalansprijs'],
          answer: 'De leverancier betaalt voor de afwijking: de onbalansprijs',
          hint: 'Het net moet elk moment in balans zijn, dus die extra 60 MWh komt ergens vandaan. Bedenk wat een opgegeven getal waard is.',
          why: 'Een leverancier is vaak de balanceringsverantwoordelijke (BRP). Afwijken van het opgegeven programma is onbalans, en de BRP betaalt de onbalansprijs. Het verschil wordt wel opgevangen, maar met reserves die geld kosten, en dat betaalt de BRP.',
        },
        {
          q: 'De jaarcijfers van een regionaal net laten zien dat er bij de meters van de klanten minder stroom aankomt dan erin ging. De apparatuur is in orde. Hoe leg je dat verschil uit aan een nieuwe collega?',
          options: [
            'Een fout, want goede kabels en trafo’s blijven koud, dus ergens lekt iets weg',
            'Normaal, want trafo’s houden een deel achter als reserve voor de drukke uren',
            'Een fout, want dit is onbalans, dus een leverancier gaf TenneT een verkeerd programma',
            'Normaal, want kabels en trafo’s worden warm, dus een deel bereikt de meter niet',
          ],
          answer: 'Normaal, want kabels en trafo’s worden warm, dus een deel bereikt de meter niet',
          hint: 'Denk na over wat er in een kabel gebeurt terwijl er stroom doorheen loopt.',
          why: 'Elk net verliest een paar procent van wat het transporteert als warmte in kabels en transformatoren. Die netverliezen zijn normaal, en de netbeheerder koopt die stroom zelf in. Onbalans is iets anders: een verschil met het programma dat aan TenneT is opgegeven.',
        },
        {
          q: 'In Nederland wordt vandaag genoeg stroom gemaakt voor iedereen. Toch kan een bedrijf op een industrieterrein geen extra stroom krijgen, omdat het net daar vol is. Hoe kan dat?',
          options: ['Er is genoeg stroom, maar de transformator daar kan niet meer doorlaten', 'Er is toch te weinig stroom, want een volle transformator wijst daarop', 'Er is genoeg stroom, dus de netbeheerder rekent het net te snel vol', 'Er is genoeg stroom, maar de frequentie op het terrein is te laag'],
          answer: 'Er is genoeg stroom, maar de transformator daar kan niet meer doorlaten',
          why: 'Het zijn twee verschillende problemen. Of er in het hele land genoeg stroom is, heet balans, en daar zorgt TenneT voor. Of die stroom ook op jouw plek kan komen, hangt af van de kabels en de transformator daar. Vergelijk het met genoeg water in de stad, maar een te dunne leiding naar jouw straat.',
        },
        {
          q: 'Na een uitval van een grote centrale springen drie soorten reserves bij. Zet ze op volgorde van hoe snel ze reageren, van de snelste naar de langzaamste.',
          kind: 'order',
          items: [
            'FCR: reageert vanzelf op de frequentie van het net',
            'aFRR: krijgt automatisch een signaal van TenneT',
            'mFRR: wordt door mensen van TenneT opgeroepen',
          ],
          why: 'Wie zelf voelt dat de frequentie zakt, hoeft op niemand te wachten en helpt binnen seconden. Een signaal van TenneT kost iets meer tijd: dat duurt minuten. Mensen die reserves oproepen, komen als laatste, voor een tekort dat blijft duren. Zo lost de een de ander af en is de snelste weer vrij voor de volgende klap.',
        },
        {
          q: 'Een collega zegt: “Straks zijn de kolen- en gascentrales dicht en komt de stroom van zon en wind via omvormers. Dan verandert de netfrequentie, normaal 50 Hz, na een storing sneller.” Wat is de reden?',
          options: [
            'Omvormers laten de frequentie boven 50 Hz stijgen',
            'Ze missen de zware draaiende massa die een daling vanzelf afremt',
            'Ze kunnen geen reservevermogen leveren',
            'Ze schakelen uit zodra de frequentie merkbaar van 50 Hz afwijkt',
          ],
          answer: 'Ze missen de zware draaiende massa die een daling vanzelf afremt',
          why: 'Grote generatoren draaien door als er een centrale uitvalt, zoals een zwaar vliegwiel. Dat geeft de reserves een paar seconden om bij te springen. Een zonnepaneel heeft niets wat draait. Omvormers kunnen dat remmen nadoen, maar dan moeten ze er wel voor gemaakt en ingesteld zijn.',
        },
        {
          q: 'Op een zonnige zondag wordt er in heel Nederland meer stroom gemaakt dan gebruikt. Wie stroom gebruikt, krijgt zelfs geld toe. Wat helpt op dat moment tegen het overschot? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['TenneT laat centrales minder stroom maken', 'Een fabriek zet juist nu haar grote ovens aan', 'Een zonnepark levert zoveel het kan, want de zon schijnt', 'Een batterij gaat nu laden', 'Een batterij wacht met laden tot het avond is'],
          answers: ['TenneT laat centrales minder stroom maken', 'Een fabriek zet juist nu haar grote ovens aan', 'Een batterij gaat nu laden'],
          why: 'Stroom moet meteen worden gebruikt. Bij een overschot helpt dus alles wat nu meer gebruikt of minder maakt: de ovens, de batterij die laadt en de centrales die lager gaan. Een zonnepark op vol vermogen maakt het overschot groter. En ’s avonds is de zon weg, dus dan komt de batterij te laat.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder legt drie begrippen uit aan een nieuwe collega. Koppel elke situatie aan het begrip.',
          kind: 'match',
          pairs: [
            ['Twee grote centrales vallen tegelijk uit; zoveel moet de snelle reserve kunnen opvangen', 'Referentie-incident'],
            ['De frequentie zakt tot rond 49 Hz en delen van het verbruik gaan automatisch uit', 'Load shedding'],
            ['Zware draaiende generatoren remmen de eerste seconden van een frequentiedaling af', 'Inertie'],
          ],
          why: 'Het referentie-incident (zo’n 3.000 MW) bepaalt hoe groot de snelle reserve is, load shedding is het laatste redmiddel rond 49 Hz, en inertie remt de eerste seconden van een frequentiedaling af.',
        },
      ],
      situation: {
        scene: 'Je werkt mee aan een project bij Stedin over flexibiliteit. Een leverancier wil een grote batterij plaatsen in een congestiegebied en zegt: “We helpen TenneT met de frequentie, dus we helpen het net.”',
        ask: 'Wat vraag je?',
        model: 'Welk net bedoelen we: de landelijke balans of onze lokale kabels? Een batterij die voor de frequentie of de markt laadt en ontlaadt, kan lokaal precies op het drukke moment extra belasting geven. Welke afspraken kunnen we maken over de momenten waarop hij niet mag laden of juist moet ontladen, en hoe controleren we dat met meetdata?',
        rubric: [
          'Maakt onderscheid tussen landelijke balans en lokale congestie',
          'Vraagt naar het laad- en ontlaadmoment van de batterij',
          'Stelt afspraken en controle met meetdata voor',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit wat de frequentie vertelt over de balans, en waarom balans iets anders is dan congestie.',
      terms: [
        { term: 'Frequentie', def: 'Hoe vaak de wisselspanning per seconde heen en weer gaat: 50 Hz in Europa. Zakt als er te weinig wordt geproduceerd, en stijgt bij te veel. Het teken van balans.' },
        { term: 'FCR', def: 'Frequency containment reserve: de snelste reserve. Reageert automatisch binnen seconden op een afwijking van de frequentie, als een reflex, en houdt de afwijking klein.' },
        { term: 'Balanceringsverantwoordelijke', def: 'BRP, vaak een energieleverancier. Geeft vooraf aan TenneT op hoeveel haar klanten gaan afnemen en produceren, en betaalt als het anders uitpakt. Voor 2026 programmaverantwoordelijke.' },
        { term: 'Onbalans', def: 'Het verschil tussen het opgegeven programma en wat er echt werd geproduceerd of afgenomen. Wie afwijkt, betaalt de onbalansprijs.' },
        { term: 'Inertie', def: 'De zware draaiende massa van generatoren, als een vliegwiel. Remt een snelle daling of stijging van de frequentie af, zodat reserves tijd hebben om bij te springen.' },
        { term: 'Netverliezen', def: 'Energie die als warmte verloren gaat in kabels en transformatoren, een paar procent van het transport. De netbeheerder koopt die stroom zelf in.' },
      ],
    },
    {
      id: 'eng.gridbasics.backbone',
      gist: 'Wind ver op zee komt als gelijkstroom aan land: boven ruwweg 80 tot 100 km neemt de laadstroom van een wisselstroomkabel te veel ruimte in.',
      title: 'De ruggengraat: 380 kV, net op zee en het buitenland',
      pre: [
        {
          q: 'Windparken dicht bij de kust sturen hun stroom als wisselstroom naar land, net als de stroom uit je stopcontact. Een park op ruim honderd kilometer doet dat met gelijkstroom. Waarom?',
          options: ['Een lange kabel raakt met wisselstroom vol met stroom om zichzelf op te laden', 'Grote windturbines leveren gelijkstroom, en omzetten op zee is te lastig', 'Gelijkstroom kan zonder extra stations zo het hoogspanningsnet op het land in', 'Een kabel in diep water kan de hoge spanning van wisselstroom niet verdragen'],
          answer: 'Een lange kabel raakt met wisselstroom vol met stroom om zichzelf op te laden',
          why: 'Een zeekabel werkt een beetje als een batterij die opgeladen moet worden. Wisselstroom keert steeds om, dus dat opladen begint telkens opnieuw. In een korte kabel valt dat mee, in een lange blijft er te weinig ruimte over. Gelijkstroom vraagt wel dure omzetstations aan beide kanten, dus dichtbij loont het niet.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'De 380 kV-ring',
          teach: [
            'Het 380 kV-net is de ruggengraat: een ring van verbindingen langs de grote productieplekken, zoals de Maasvlakte, de Eemshaven en Borssele, en de grote steden. Delen draaien op 220 kV. Vanuit 380/150 kV-stations wordt het 150 kV-net gevoed, en daaruit de regionale netten.\n\nTenneT ontwerpt dit net op N-1: het blijft werken als één verbinding of onderdeel uitvalt, zoals een snelweg met een omleiding voor als er een ongeluk is.',
            'Een uitbreiding in het hoogspanningsnet duurt al gauw zes tot tien jaar. Het bouwen van de lijnen zelf is het kortste deel. De meeste tijd gaat zitten in planvorming, vergunningen en bezwaarprocedures.',
          ],
          why: [
            'Op de grote afstanden tussen centrales en steden draagt de hoogste spanning het meeste vermogen met het minste verlies. Een ring geeft elk station twee wegen, zodat het uitvallen van één verbinding niemand afsnijdt.',
            'Een hoogspanningslijn loopt over land van veel mensen en raakt natuur, omwonenden en grondeigenaren. Voor elk daarvan is een eigen procedure, en die volgen elkaar op, dus het bouwen zelf is het snelste deel.',
          ],
          simpler: [
            'Het 380 kV-net is de snelweg-ring van Nederland, langs de grote centrales en steden. TenneT bouwt hem op N-1: valt één verbinding uit, dan rijdt het verkeer over een omleiding en blijft alles werken. Uit dit net wordt het 150 kV-net gevoed en daaruit de regionale netten.',
            'Een nieuwe snelweg kost vooral tijd in plannen, vergunningen en bezwaren; het asfalt leggen is het kortste deel. Zo ook bij hoogspanning: een uitbreiding duurt al gauw zes tot tien jaar, en de bouw zelf is daar het snelste stuk van.',
          ],
          ask: ['r4'],
        },
        {
          id: 'offshore',
          title: 'Wind van zee komt aan land',
          teach: [
            'Wind op zee komt binnen via het net op zee (offshore grid) van TenneT. Windturbines op zee sluiten aan op een platform: een station midden in zee, met een kabel naar land.\n\nDe eerste parken, zoals Borssele en Hollandse Kust, hebben platforms van 700 MW die met 220 kV-wisselstroom aan land komen.',
            'Verder op zee, zoals bij IJmuiden Ver, bouwt TenneT platforms van 2 GW met 525 kV-gelijkstroom: HVDC (high-voltage direct current). Een converterstation op zee zet wisselstroom om in gelijkstroom, en een op land maakt er weer wisselstroom van.\n\nWaarom zo’n hoge spanning? Bij hetzelfde vermogen betekent een hogere spanning minder stroom. Bijna drie keer zoveel vermogen op 220 kV zou veel te veel stroom in één kabel geven. Op 525 kV blijft de stroom ongeveer even groot als bij de oude platforms.',
          ],
          why: [
            'Op zee moet de stroom van veel turbines naar land. Een platform verzamelt hem eerst, zodat je één dikke kabel naar land legt in plaats van een kabel per turbine.',
            'Een kabel kan maar een bepaalde stroom aan zonder te warm te worden. Bij hetzelfde vermogen betekent hogere spanning minder stroom, dus wil je meer vermogen door één kabel, dan moet de spanning mee omhoog.',
          ],
          simpler: [
            'Een platform op zee is een knooppunt midden op het water: de windturbines sluiten erop aan en vanaf daar loopt een dikke kabel naar land. De eerste parken, zoals Borssele en Hollandse Kust, hebben platforms van 700 MW die met 220 kV-wisselstroom aan land komen.',
            'Verder weg gebruikt TenneT grotere platforms met gelijkstroom, HVDC. Een omvormer op zee maakt van wisselstroom gelijkstroom en een op land weer terug. Voor veel meer vermogen kies je een hogere spanning, 525 kV: dan blijft de stroom per kabel ongeveer even groot als bij de oude platforms. Zoals meer druk meer water door dezelfde slang geeft.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'dc',
          title: 'Waarom gelijkstroom ver weg',
          teach: [
            'Een zeekabel werkt als een lange waterzak: zet je er druk op, dan neemt hij eerst water op voordat er iets doorheen gaat. In vaktaal gedraagt een kabel zich als een condensator (capacitor): een onderdeel dat lading opneemt en weer loslaat. Bij wisselstroom wisselt de spanning 50 keer per seconde, dus de kabel vult en leegt zich 50 keer per seconde. Die pendelstroom heet laadstroom (charging current).',
            'Laadstroom neemt ruimte in de kabel in zonder iets nuttigs te vervoeren, en groeit met de lengte. Boven ruwweg 80 tot 100 km zeekabel blijft er te weinig ruimte over voor het eigenlijke transport.\n\nGelijkstroom staat constant onder druk en heeft dit probleem niet, maar vraagt dure converterstations aan beide kanten. Vuistregel: wisselstroom dichtbij, gelijkstroom ver weg. Dat geldt ook voor lange verbindingen met het buitenland.',
          ],
          why: [
            'Een zeekabel is een geleider in isolatie binnen een geaarde metalen mantel, als twee platen van een condensator. Bij wisselspanning wordt die condensator steeds opgeladen en ontladen, en die lading is stroom die door de kabel pendelt.',
            'Bij gelijkspanning wordt de kabel één keer opgeladen en loopt er daarna alleen nuttige stroom. Bij wisselspanning blijft de laadstroom pendelen, en een langere kabel bevat meer lading, dus hij groeit met de lengte.',
          ],
          whyMore: [
            null,
            'Een transformator werkt alleen met wisselstroom, dus gelijkstroom zet je er niet mee om. Een converterstation doet het met elektronica, en dat is groot en duur. Daarom loont gelijkstroom pas bij lange afstanden.',
          ],
          simpler: [
            'Een lange zeekabel is als een ballon die je steeds opblaast en leeg laat lopen. Bij wisselstroom wisselt de spanning 50 keer per seconde, dus de kabel vult en leegt zich 50 keer per seconde. Die heen en weer stroom is de laadstroom en vervoert niets nuttigs.',
            'Die laadstroom neemt plek in de kabel in en groeit met de lengte. Boven ongeveer 80 tot 100 km blijft er te weinig ruimte over, als een bus waarin de passagiers alleen heen en weer lopen. Gelijkstroom heeft dat niet, maar vraagt dure converterstations. Dus wisselstroom dichtbij, gelijkstroom ver weg.',
          ],
          ask: ['r2'],
        },
        {
          id: 'abroad',
          title: 'Verbindingen met het buitenland',
          teach: [
            'Interconnectoren zijn verbindingen tussen de netten van twee landen. Naar Duitsland en België lopen wisselstroomlijnen. Naar verder gelegen landen liggen gelijkstroomkabels: NorNed naar Noorwegen (700 MW), BritNed naar Groot-Brittannië (1.000 MW) en COBRAcable naar Denemarken (700 MW).',
            'Ze maken handel mogelijk: goedkope stroom van het ene land naar het andere. Ze helpen bij storingen: verliest het ene land een centrale, dan springen de buren bij.\n\nMaar ze kosten ook ruimte op het 380 kV-net. Stroom die doorloopt naar het buitenland neemt capaciteit in die dan niet voor Nederlandse klanten beschikbaar is, zoals doorgaand verkeer plaatsen op de snelweg inneemt.',
          ],
          why: [
            'Naar Duitsland en België is de afstand kort en gaat de verbinding over land, dus wisselstroom werkt. Over lange zeekabels speelt het laadstroomprobleem, en dan kies je gelijkstroom.',
            'Stroom stroomt van waar hij goedkoop is naar waar hij duur is, en gekoppelde netten helpen elkaar bij een tekort. Maar een kabel draagt maar een maximum, dus wat naar het buitenland gaat, gebruikt ruimte van de eigen klanten.',
          ],
          simpler: [
            'Zie een interconnector als een grensweg waarover stroom van land naar land gaat. Naar Duitsland en België loopt het met wisselstroom. Voor verder gelegen landen, zoals Noorwegen en Groot-Brittannië, liggen gelijkstroomkabels van 700 en 1.000 MW.',
            'Met een grensweg kun je goedkope spullen halen en elkaar helpen als iets misgaat: valt in het ene land een centrale uit, dan springen de buren bij. Maar het is ook doorgaand verkeer: stroom naar het buitenland bezet plek op het 380 kV-net die dan niet voor Nederlandse klanten is.',
          ],
          ask: ['r5'],
        },
        {
          id: 'higher',
          title: 'Grens hoger in het net',
          teach: [
            'Waarom dit de regio raakt: grote nieuwe vraag, zoals elektrische boilers in de industrie of datacenters, en grote productie van zee landen op een handvol 380 kV-stations. Zit daar geen ruimte, dan helpt geen enkele MS-kabel.',
            'Zo kan schaarste bij TenneT de wachtrij van de regionale netbeheerder bepalen: de rij klanten die op een aansluiting wachten, in hele regio’s.\n\nExperts discussiëren of nieuwe industrie naar de stroom aan de kust moet, of de stroom naar de industrie. Een scherpe vraag: “Zit deze grens bij ons, of bij TenneT op 150 of 380 kV?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een chemiebedrijf in Zeeland wil zijn gasgestookte stoomketels vervangen door elektrische boilers van samen 200 MW. Dat is veel meer dan het regionale net van Stedin kan dragen. Alleen het hoogspanningsnet van TenneT heeft daar de ruimte voor.\n\nHet dichtstbijzijnde 380 kV-station heeft volgens TenneT pas over acht jaar ruimte.',
            ask: 'Hoort dit bij de regionale netbeheerder, en welke vragen stel je voordat iemand een plan maakt?',
            reveal: 'Dit hoort duidelijk bij TenneT: 200 MW gaat over het hoogspanningsnet, niet over MS-kabels. Een langere MS-kabel vanuit het regionale net helpt dus niet.\n\nVragen: kan het bedrijf in fasen aansluiten, bijvoorbeeld een deel nu, met een contract waarin het bedrijf in drukke uren minder stroom krijgt (terugregelen)? Kan het een hybride opzet kiezen, boilers als er veel wind is en gas als reserve? En wie voert het gesprek met TenneT, het bedrijf of Stedin? Dan zijn de acht jaar geen eindpunt maar het begin van een plan in stappen.',
          },
          why: [
            'Alle regionale netten hangen onder de hogere niveaus. Er komt maar zoveel stroom in een regio als de 380- en 150 kV-stations toelaten, dus daar zit het plafond voor alles wat lager hangt, hoeveel kabels je daaronder ook legt.',
            'Een wachtrij ontstaat waar de vraag groter is dan het plafond erboven. Dat plafond ligt bij TenneT en alle klanten daaronder delen het, dus de regionale netbeheerder moet ze op volgorde zetten.',
          ],
          simpler: [
            'Het hoogspanningsnet is de poort naar het land. Komen er grote nieuwe klanten, zoals datacenters, of veel stroom van zee, dan landt dat op een handvol 380 kV-stations. Zit daar geen ruimte, dan helpt geen enkele MS-kabel in de regio, net als een nieuwe straat niet helpt als de snelweg ervoor vol zit.',
            'De wachtrij is de rij klanten die op een aansluiting wacht. Is er een tekort bij TenneT, dan kan een hele regio in die rij staan, als een file voor een afslag. De vraag: zit deze grens bij ons, of bij TenneT op 150 of 380 kV?',
          ],
          ask: ['r3', 'r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is geen MS-vraag meer. Tweehonderd megawatt gaat over het 380 kV-station, en daar beslist TenneT.”',
      recall: [
        {
          q: 'TenneT bouwt een platform voor een windpark ver op zee. Het moet 2 gigawatt naar land sturen, bijna drie keer zoveel als de oude platforms dicht bij de kust. Welke kabel past daarbij?',
          options: ['Wisselstroom van 220 kilovolt, zoals bij de oude platforms', 'Wisselstroom van 150 kilovolt, zoals het regionale net op land', 'Gelijkstroom van 525 kilovolt, meer dan twee keer de oude spanning', 'Gelijkstroom van 66 kilovolt, zoals tussen de turbines op zee'],
          answer: 'Gelijkstroom van 525 kilovolt, meer dan twee keer de oude spanning',
          why: 'Een kabel kan maar een bepaalde stroom aan. Wil je er veel meer vermogen door, dan moet de spanning omhoog. En over zo’n afstand gaat bij wisselstroom te veel ruimte op aan het steeds opladen van de kabel. Daarom HVDC: gelijkstroom op hoge spanning. Dicht bij de kust, met 700 megawatt, kon wisselstroom nog wel.',
        },
        {
          q: 'Oude windplatforms op zee sturen 700 megawatt naar land op 220 kilovolt. Nieuwe platforms sturen 2.000 megawatt, en TenneT koos daarvoor 525 kilovolt. Wat is het voordeel van die hogere spanning?',
          options: [
            'De stroom in de kabel blijft te doen, ook bij bijna drie keer zoveel vermogen',
            'De kabel laat dan ook gelijkstroom door, want die heeft een hoge spanning nodig',
            'Het zeewater dringt minder snel door in een kabel met een hoge spanning',
            'De toezichthouder keurt de kabel goed, want die eist 525 kilovolt op zee',
          ],
          answer: 'De stroom in de kabel blijft te doen, ook bij bijna drie keer zoveel vermogen',
          hint: 'Vermogen is spanning maal stroom. Wat gebeurt er met de stroom als je de spanning niet verandert?',
          why: 'Vermogen is spanning maal stroom. Met de oude spanning zou er bijna drie keer zoveel stroom door de kabel moeten. Dan heb je veel dikkere of meer kabels nodig, en die worden ook warmer. Gelijkstroom kan ook prima bij een lage spanning, zoals in een batterij.',
        },
        {
          q: '“Kan die kabel van 150 kilometer naar het windpark niet gewoon op wisselstroom, net als het net op land?” vraagt een collega. Wat antwoord je?',
          options: ['“Dat kan niet, want wisselstroom in zee is gevaarlijk voor vissen”', '“Dat kan niet, want turbines op zee maken gelijkstroom”', '“Dat kan, maar dan moet de kabel op zee extra isolatie krijgen”', '“Dan is de kabel zo druk met zichzelf opladen dat er weinig bij past”'],
          answer: '“Dan is de kabel zo druk met zichzelf opladen dat er weinig bij past”',
          why: 'Bij wisselstroom moet de kabel telkens opnieuw worden opgeladen, en hoe langer hij is, hoe meer dat vraagt. Bij 150 kilometer past er nauwelijks nog nuttige stroom bij. Gelijkstroom heeft dat niet. Wel heb je aan beide kanten een station nodig dat de stroom omzet, en dat is duur. Op korte afstand kies je dus wisselstroom.',
        },
        {
          q: 'Een bedrijventerrein moet wachten op een aansluiting, terwijl de middenspanningskabels van de regionale netbeheerder daar nog ruimte hebben. Wat is een waarschijnlijke verklaring?',
          options: ['De kabels van de bedrijven zelf zijn te dun', 'De grens zit een laag hoger, in het net van TenneT', 'De frequentie is in die regio net te laag', 'De klanten hebben hun aanvraag te laat ingediend'],
          answer: 'De grens zit een laag hoger, in het net van TenneT',
          why: 'De stroom voor de regionale kabels komt uit een groot station van TenneT erboven. Zit dat vol, dan kan er niets extra’s doorheen, hoeveel ruimte de kabels eronder ook hebben. Het is een brede straat achter een smalle brug. Vraag dus altijd in welke laag van het net het vastzit.',
        },
        {
          q: 'Een ambtenaar vraagt waarom een nieuwe verbinding in het hoogspanningsnet zes tot tien jaar duurt. Welke stap kost volgens jou meestal de meeste tijd?',
          options: [
            'De planvorming, de vergunningen en de bezwaren',
            'Het bouwen van de masten en het trekken van de lijnen',
            'Het bestellen en leveren van kabels en transformatoren',
            'Het ontwerpen en doorrekenen van het nieuwe net',
          ],
          answer: 'De planvorming, de vergunningen en de bezwaren',
          why: 'Een lijn loopt over het land van veel mensen en raakt natuur en omwonenden. Daar zijn plannen, vergunningen en bezwaarprocedures voor, en die kosten jaren. Het bouwen lijkt het grote werk, maar is juist het kortste deel. Sneller bouwen helpt dus minder dan eerder beginnen met plannen.',
        },
        {
          q: 'Een collega noemt de verbindingen met het buitenland door elkaar. Koppel elke verbinding aan het land of de landen waarmee ze Nederland verbindt.',
          kind: 'match',
          pairs: [
            ['NorNed', 'Noorwegen'],
            ['BritNed', 'Groot-Brittannië'],
            ['COBRAcable', 'Denemarken'],
            ['De wisselstroomlijnen', 'Duitsland en België'],
          ],
          why: 'In de namen zit een hulpje: Nor is Noorwegen, Brit is Groot-Brittannië. COBRAcable komt van Copenhagen, Brussels en Amsterdam, en gaat naar Denemarken. Die drie liggen lang door zee en werken op gelijkstroom. Duitsland en België liggen naast ons: daar lopen gewone masten met wisselstroom de grens over.',
        },
        {
          q: 'Een fabriek wil een elektrische boiler van 200 MW aansluiten. Het dichtstbijzijnde 380 kV-station van TenneT zit nog acht jaar vol. Wat is toch de moeite van onderzoeken waard? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De boiler in stappen aansluiten, en in drukke uren laten terugregelen', 'Een langere middenspanningskabel vanuit het regionale net', 'Elektrisch stoken bij veel wind, met gas als reserve', 'Acht jaar wachten en tot dan niets doen', 'Afspreken wie het gesprek met TenneT voert'],
          answers: ['De boiler in stappen aansluiten, en in drukke uren laten terugregelen', 'Elektrisch stoken bij veel wind, met gas als reserve', 'Afspreken wie het gesprek met TenneT voert'],
          why: 'De grens zit bij TenneT, dus een MS-kabel helpt niet, en niets doen verspilt de jaren. Fasering, een hybride opzet en een duidelijke trekker maken van de acht jaar een plan in stappen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een overleg tussen Liander en een provincie. Een gedeputeerde vraagt waarom er in haar regio niemand meer bij kan, “terwijl jullie toch net nieuwe MS-kabels hebben gelegd”.',
        ask: 'Hoe help je het gesprek verder?',
        model: 'Ik zou de vraag splitsen per laag. Zit de grens in het MS-net, in het 150 kV-station of bij TenneT op 380 kV? Als de knel hoog in het net zit, maken nieuwe MS-kabels lokaal ruimte maar niet voor de hele regio. Kunnen Liander en TenneT samen laten zien welke projecten welke laag oplossen, en wanneer?',
        rubric: [
          'Splitst de vraag per spanningsniveau',
          'Legt uit dat een knel hoger in het net lokale ruimte tenietdoet',
          'Vraagt om een gezamenlijk beeld van regionale netbeheerder en TenneT',
        ],
      },
      sayIt: 'Leg een vriend in 60 seconden uit hoe stroom van een windpark op zee in het Nederlandse net komt.',
      terms: [
        { term: 'Net op zee', def: 'De platforms en kabels van TenneT die windparken op zee met het landelijke net verbinden.' },
        { term: 'HVDC', def: 'High-voltage direct current: transport met gelijkstroom op hoge spanning. Wordt gebruikt voor lange zee- en landverbindingen, waar wisselstroom te veel aan laadstroom kwijt zou zijn.' },
        { term: 'Converterstation', def: 'Station dat wisselstroom omzet in gelijkstroom of omgekeerd. Staat aan beide kanten van een HVDC-verbinding, en is duur.' },
        { term: 'Laadstroom', def: 'De stroom die een kabel bij wisselstroom steeds opneemt en weer loslaat, 50 keer per seconde. Groeit met de lengte en vervoert niets nuttigs.' },
        { term: 'Interconnector', def: 'Verbinding tussen de netten van twee landen, voor handel en hulp bij storingen. Neemt capaciteit in op het eigen net.' },
      ],
    },
    {
      id: 'eng.gridbasics.roles',
      gist: 'Een netbeheerder sluit aan, transporteert, onderhoudt, herstelt storingen en plant het net; hij verkoopt geen energie en staat onder toezicht van de ACM, de toezichthouder.',
      title: 'Wat een netbeheerder doet',
      pre: [
        {
          q: 'Je vergelijkt stroomcontracten op een vergelijkingssite. Welk bedrijf verkoopt je de stroom die je thuis gebruikt?',
          options: ['Je energieleverancier', 'De regionale netbeheerder', 'TenneT', 'De gemeente'],
          answer: 'Je energieleverancier',
          why: 'De leverancier koopt stroom in en verkoopt die aan jou, en je mag er zelf een kiezen. De netbeheerder brengt de stroom naar je huis en onderhoudt de kabels. Daar heb je geen keus: er ligt maar één net in je straat. Daarom staan ze los van elkaar op je rekening.',
        },
      ],
      parts: [
        {
          id: 'tasks',
          title: 'Vijf taken, geen energieverkoop',
          teach: [
            'Een regionale netbeheerder beheert de kabels en stations in jouw wijk. Enexis, Liander en Stedin zijn voorbeelden. Denk aan een wegbeheerder: hij legt de weg aan en houdt hem open, maar hij verkoopt niets van wat erover rijdt.\n\nHij heeft vijf taken: klanten aansluiten; elektriciteit (en vaak gas) naar ze transporteren; het net onderhouden zodat het veilig en betrouwbaar blijft, ook een oude kabel vervangen voordat hij uitvalt; storingen verhelpen, dag en nacht; en het net van de toekomst plannen en bouwen.',
            'Elke twee jaar publiceert hij een investeringsplan: wat hij de komende jaren gaat bouwen en waarom.\n\nHij verkoopt geen energie: dat doen energieleveranciers zoals Eneco of Vattenfall, en die kies je zelf. Je netbeheerder kies je niet.',
          ],
          why: [
            'Aansluiten, transport, onderhoud en storingen hangen allemaal aan dezelfde kabels, dus één partij die het hele net kent houdt het veilig. En omdat hij alleen kabels beheert en geen stroom verkoopt, behandelt hij elke leverancier hetzelfde.',
            'Een kabel plan je jaren vooruit, want bouwen duurt lang. Het investeringsplan laat zien wat de netbeheerder verwacht en waarom hij daar geld voor nodig heeft. Een leverancier kies je omdat ze concurreren, de netbeheerder niet: er ligt één net.',
          ],
          simpler: [
            'Een netbeheerder is de wegbeheerder van het net in jouw wijk. Hij legt de wegen aan, houdt ze open, repareert ze dag en nacht en vervangt een slijtende weg voordat die kapotgaat. Verkopen doet hij niets. Zijn vijf taken: aansluiten, transporteren, onderhouden, storingen verhelpen en de toekomst bouwen.',
            'Zoals een gemeente een wegenplan publiceert, publiceert de netbeheerder elke twee jaar een investeringsplan. Hij verkoopt geen energie: dat doet je leverancier, zoals Eneco of Vattenfall, en die kies je zelf. Je netbeheerder kies je niet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'outage',
          title: 'Storingen en uitvalminuten',
          teach: [
            'De meeste storingen ontstaan in het MS- en LS-net: een graafmachine raakt een kabel, een oude mof (joint, de verbinding tussen twee kabelstukken) begeeft het, een zekering slaat door.\n\nMS is middenspanning: de kabels tussen de netstations in de wijk. LS is laagspanning: de kabels in de straat naar de huizen. Het landelijke hoogspanningsnet van TenneT (380 kV) is veel minder vaak de oorzaak dat een straat zonder stroom zit.',
            'Het Nederlandse net is een van de betrouwbaarste van Europa. Een klant zit door onvoorziene storingen gemiddeld zo’n twintig minuten per jaar zonder stroom, volgens Netbeheer Nederland, de brancheorganisatie van de netbeheerders. Gepland werk komt daar nog bovenop.\n\nNetbeheerders sturen op de jaarlijkse uitvalduur per klant, in de wandeling de uitvalminuten: hoeveel minuten een klant per jaar gemiddeld zonder stroom zit.',
          ],
          example: {
            kind: 'worked',
            text: 'Een klantminuut is één klant die één minuut zonder stroom zit; zo tel je storingen bij elkaar op. Deel je het totaal van een jaar door het aantal klanten, dan krijg je de uitvalminuten per klant.\n\nEén grote MS-storing waarbij 3.000 klanten 90 minuten zonder stroom zitten, is al 270.000 klantminuten. Daarom telt het zo om de meeste klanten snel terug te schakelen via een andere route, nog voordat de kabel gerepareerd is.',
          },
          why: [
            'In de straten ligt het meeste kabel, vlak onder de grond waar graafwerk zit. Het hoogspanningsnet is zo gebouwd dat één uitval niemand van stroom afsnijdt, dus een storing daar zet zelden een straat uit.',
            'Een gemiddelde per klant telt de minuten dat elke klant zonder stroom zat bij elkaar en deelt ze door het aantal klanten. Zo zie je met één getal hoe lang het net uitvalt, en kun je jaren en netbeheerders vergelijken.',
          ],
          simpler: [
            'Storingen komen meestal uit de wijk, niet uit het landelijke net: een graafmachine die een kabel raakt, een oude verbinding tussen twee kabelstukken die begeeft, een zekering die doorslaat. Dat is een lek in de straatleiding, niet in de hoofdleiding. MS-kabels lopen tussen de netstations, LS-kabels naar de huizen.',
            'Zoals je bij een treindienst vertraging in minuten telt, telt een netbeheerder uitvalminuten: hoeveel minuten een klant per jaar gemiddeld zonder stroom zit. Door onvoorziene storingen zijn dat zo’n twintig minuten, en gepland werk komt erbovenop. Daar sturen netbeheerders op.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'monopoly',
          title: 'Een gereguleerd monopolie',
          teach: [
            'Een netbeheerder is een monopolist: elk heeft zijn eigen gebied en als klant kun je niet kiezen. Er ligt maar één stel kabels in je straat, dus een concurrent met lagere prijzen is er niet. Een monopolist zou te veel kunnen vragen. Daarom staat hij onder toezicht: hij is een gereguleerd monopolie.',
            'De toezichthouder is de ACM (Autoriteit Consument & Markt), een overheidsorganisatie. Ze doet drie dingen: ze bepaalt hoeveel geld een netbeheerder via de tarieven mag ophalen, ze legt de spelregels voor aansluiten en transport vast in codes, en ze controleert de kwaliteit.\n\nDe wet daaronder is sinds 1 januari 2026 de Energiewet, die de Elektriciteitswet 1998 verving.',
          ],
          why: [
            'Een monopolist heeft geen concurrent die hem tot lage prijzen dwingt. De toezichthouder neemt die rol over: hij bepaalt hoeveel de netbeheerder mag ophalen, zodat een klant zonder keuze toch een eerlijk tarief betaalt.',
            'De ACM heeft drie middelen en elk dicht een ander gat. Het geld bepaalt wat het mag kosten, de codes leggen vast wat klanten mogen verwachten, en de controle laat zien of het ook echt zo gebeurt.',
          ],
          simpler: [
            'Als er maar één supermarkt in je dorp is, kun je er niet weg als hij te duur wordt. Zo is het met je netbeheerder: er ligt één stel kabels in je straat. Omdat hij te veel zou kunnen vragen, staat hij onder toezicht. Dat heet een gereguleerd monopolie.',
            'De ACM, de toezichthouder van de overheid, is de scheidsrechter voor de netbeheerders. Ze bepaalt hoeveel geld ze via tarieven mogen ophalen, legt in codes de spelregels voor aansluiten en transport vast en controleert de kwaliteit. De wet daarachter is sinds 1 januari 2026 de Energiewet.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'owners',
          title: 'Wie de netbeheerders bezit',
          teach: [
            'De regionale netbeheerders zijn van provincies en gemeenten. Volgens de wet mogen die aandelen niet aan private partijen verkocht worden, dus een particulier fonds kan ze niet kopen.\n\nNetbeheerders moeten miljarden investeren in de energietransitie: de overstap naar schone energie met meer zonnepanelen, warmtepompen en laadpalen. Daarom brengt de Staat ook kapitaal in, bijvoorbeeld bij Stedin.',
            'TenneT, het bedrijf dat het landelijke hoogspanningsnet beheert, is helemaal van de Staat.\n\nReken op politieke aandacht: tarieven, wachtrijen en investeringstempo zijn landelijk nieuws.',
          ],
          why: [
            'Een net is een monopolie dat iedereen nodig heeft, dus houdt de wet de eigenaar publiek, zodat niemand het uitknijpt voor winst. De transitie-miljarden kunnen provincies en gemeenten niet alleen ophoesten, daarom brengt de Staat kapitaal in.',
            'Het net is een voorziening waar iedereen op rekent. Tarieven, wachtrijen en tempo raken zo veel mensen tegelijk dat ze meteen politiek worden, ook omdat de eigenaar de overheid zelf is.',
          ],
          simpler: [
            'De netbeheerders zijn van provincies en gemeenten, en de wet verbiedt dat die aandelen aan private partijen worden verkocht. Ze moeten miljarden steken in de energietransitie: de overstap naar schone energie met meer zonnepanelen, warmtepompen en laadpalen. Daarom brengt ook de Staat geld in, bijvoorbeeld bij Stedin.',
            'TenneT is helemaal van de Staat. Tarieven, wachtrijen en het tempo van bouwen raken iedereen, dus er is veel politieke aandacht. Reken erop dat dit onderwerp landelijk nieuws is.',
          ],
          ask: ['r3'],
        },
        {
          id: 'work',
          title: 'Waar de uren naartoe gaan',
          teach: [
            'Het werk groeit snel. Door de energietransitie moeten netbeheerders meer klanten aansluiten en meer bouwen dan ooit, terwijl monteurs en materiaal schaars zijn. De sector komt duizenden monteurs tekort.\n\nDaarom werken ze aan standaardiseren: dezelfde klus steeds op dezelfde manier doen. En ze plannen werk in grotere pakketten: een hele straat in één keer in plaats van woning voor woning.',
            'Maar eerst moet je weten waar de tijd blijft, anders verbeter je het verkeerde stuk. Een aansluiting duurt weken, en daarvan is maar een deel handwerk. De rest is wachten op vergunningen, materiaal of planning.\n\nEen scherpe vraag voor elk verbeterproject: waar gaat de dag van een monteur echt naartoe?',
          ],
          why: [
            'Elke aansluiting kost werk van monteurs, en dat werk groeit sneller dan er monteurs bijkomen. Een straat in één keer doen betekent één keer reizen en opzetten, en standaard werken scheelt het telkens opnieuw uitzoeken hoe een klus gaat.',
            'Een aansluiting is een keten van stappen en de doorlooptijd is werk plus wachten. Sneller monteren helpt niet als het wachten op een vergunning of materiaal het grootste stuk is, dus eerst moet je zien waar de tijd blijft.',
          ],
          simpler: [
            'Net als op een bouwplaats met te weinig handen is er meer werk dan mensen. Door de energietransitie moeten netbeheerders meer aansluiten en bouwen, maar de sector komt duizenden monteurs tekort. Daarom doen ze dezelfde klus steeds op dezelfde manier en pakken ze een hele straat in één keer aan.',
            'Voordat je de werkdag versnelt, kijk je waar de tijd blijft, zoals bij een file: de oorzaak zit vaak niet waar je denkt. Een aansluiting duurt weken en daarvan is maar een deel handwerk; de rest is wachten op vergunning, materiaal of planning. Vraag dus eerst: waar gaat de dag van een monteur echt naartoe?',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We verkopen geen enkele kWh. We transporteren het, we sluiten aan, en we repareren het als het stukgaat.”',
      recall: [
        {
          q: 'Een graafmachine raakte een straatkabel, en een bewoner zat een middag zonder stroom. De netbeheerder noemt zo’n twintig minuten per jaar. “Dat kan niet kloppen”, zegt ze. Wat antwoord je?',
          options: [
            'Het klopt, want graafschade telt niet mee',
            'Het klopt, want het is een gemiddelde over alle klanten',
            'Het klopt niet, want twintig minuten is het maximum',
            'Het klopt niet, want haar storing tilt het gemiddelde hoog op',
          ],
          answer: 'Het klopt, want het is een gemiddelde over alle klanten',
          hint: 'Denk na over hoe dat jaarcijfer is opgebouwd.',
          why: 'Je telt alle minuten zonder stroom op en deelt door alle klanten. Veel klanten hadden geen storing, dus een paar lange passen bij een laag gemiddelde. Graafschade telt wel mee.',
        },
        {
          q: 'Een klant vindt dat haar regionale netbeheerder te veel rekent, en ze kan niet overstappen naar een andere. Wie bepaalt hoeveel de netbeheerder mag verdienen?',
          options: [
            'Haar energieleverancier, in haar contract',
            'De netbeheerder zelf, in overleg met zijn klanten',
            'De ACM, via toegestane inkomsten en regels',
            'TenneT, als landelijke netbeheerder',
          ],
          answer: 'De ACM, via toegestane inkomsten en regels',
          why: 'Een regionale netbeheerder is een gereguleerd monopolie, dus klanten kunnen niet overstappen. De ACM bepaalt hoeveel inkomsten hij via de tarieven mag halen. Je leverancier verkoopt alleen energie.',
        },
        {
          q: 'In één straat valt de stroom uit, een uur lang. Een paar straten verder brandt het licht gewoon. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Een centrale die geen stroom meer maakt', 'Een storing in het landelijke net van TenneT', 'Te veel stroomgebruik in de rest van het land', 'Een kapotte kabel of zekering in de buurt'],
          answer: 'Een kapotte kabel of zekering in de buurt',
          why: 'Valt er landelijk iets uit, dan merken veel meer mensen het dan één straat. De meeste storingen ontstaan dichtbij: een graafmachine raakt een kabel, een oude verbinding begeeft het of een zekering slaat door. Het landelijke net en de centrales zijn veel minder vaak de oorzaak.',
        },
        {
          q: 'Een particulier fonds wil een regionale netbeheerder kopen. Wie is nu eigenaar, en mogen die verkopen?',
          options: [
            'Energieleveranciers, die mogen verkopen als de ACM instemt',
            'Provincies en gemeenten; volgens de wet mogen ze niet aan private partijen verkopen',
            'Buitenlandse banken en beleggingsfondsen, die aan een particuliere koper mogen verkopen',
            'TenneT, dat over een verkoop beslist',
          ],
          answer: 'Provincies en gemeenten; volgens de wet mogen ze niet aan private partijen verkopen',
          why: 'De regionale netbeheerders zijn publiek eigendom en mogen volgens de wet niet geprivatiseerd worden. TenneT is zelf van de Staat en beslist niet over de regionale netbeheerders.',
        },
        {
          q: 'Een bewoner belt een regionale netbeheerder met vijf verzoeken. Welke daarvan zijn werk van de netbeheerder? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuw huis heeft een aansluiting nodig', 'De bewoner wil een lagere prijs per kWh', 'Een straat zit zonder stroom nadat een graafmachine een kabel raakte', 'Een oude kabel in de straat moet vervangen worden voordat hij uitvalt', 'De bewoner wil een vast contract voor twee jaar'],
          answers: ['Een nieuw huis heeft een aansluiting nodig', 'Een straat zit zonder stroom nadat een graafmachine een kabel raakte', 'Een oude kabel in de straat moet vervangen worden voordat hij uitvalt'],
          why: 'De netbeheerder gaat over de kabels: hij legt ze aan, onderhoudt ze en repareert ze. Stroom verkoopt hij niet. Voor een lagere prijs of een vast contract moet de bewoner dus bij een energieleverancier zijn. Die kan ze zelf kiezen, de netbeheerder niet: er ligt maar één net in de straat.',
        },
        {
          q: 'Een nieuwe woning aansluiten duurt bij een netbeheerder nu 12 weken, tegen 8 eerder, en monteurs zijn schaars. Jij krijgt de klus dit te verbeteren. Wat is de beste eerste vraag?',
          kind: 'best',
          options: [
            'Hoeveel van die 12 weken is werk, en hoeveel is wachten?',
            'Kunnen we aansluitingen per straat plannen, met minder ritten?',
            'Kunnen we monteurs van andere netbeheerders aannemen?',
            'Welke leverancier levert het materiaal het snelst?',
          ],
          answer: 'Hoeveel van die 12 weken is werk, en hoeveel is wachten?',
          close: 'Kunnen we aansluitingen per straat plannen, met minder ritten?',
          why: 'Je weet nog niet waar de vier extra weken zitten, dus zoek eerst uit wat werk is en wat wachten. Per straat plannen is een goed idee als blijkt dat de tijd in losse ritten gaat zitten. Aannemen is lastig als monteurs schaars zijn, en sneller materiaal helpt alleen als je op materiaal wacht.',
        },
      ],
      practice: [
        {
          q: 'Een huishouden heeft met drie partijen te maken voor zijn stroom. Koppel elke partij aan wat ze doet.',
          kind: 'match',
          pairs: [
            ['Energieleverancier', 'Verkoopt je energie, en die kies je zelf'],
            ['Regionale netbeheerder', 'Sluit aan, transporteert, onderhoudt en herstelt het net'],
            ['ACM', 'Bepaalt inkomsten en regels, en controleert kwaliteit'],
          ],
          why: 'Er ligt maar één net in je straat, dus je netbeheerder kun je niet kiezen. Daarom houdt de ACM toezicht op wat hij mag verdienen en hoe goed hij werkt. Leveranciers concurreren wel, dus die kies je zelf.',
        },
      ],
      situation: {
        scene: 'Je start een project bij een regionale netbeheerder. Je contactpersoon zegt: “We moeten volgend jaar 30% meer klanten aansluiten met hetzelfde aantal monteurs.”',
        ask: 'Wat vraag je om het werk te begrijpen?',
        model: 'Waar gaat de dag van een monteur nu naartoe: reizen, wachten op materiaal, vergunningen, herstelwerk, echt werk aan de kabel? En hoeveel van het werk zijn standaardaansluitingen en hoeveel maatwerk? Als we weten waar de uren weglekken, kunnen we zien of standaardiseren of betere werkvoorbereiding die 30% oplevert.',
        rubric: [
          'Vraagt hoe de tijd van een monteur echt besteed wordt',
          'Maakt onderscheid tussen standaardwerk en maatwerk',
          'Koppelt het antwoord aan standaardisatie en werkvoorbereiding',
        ],
      },
      sayIt: 'Leg een vriend in 60 seconden uit wat een regionale netbeheerder wel en niet doet.',
      terms: [
        { term: 'Energieleverancier', def: 'Het bedrijf dat je energie verkoopt, zoals Eneco of Vattenfall; die kun je kiezen, je netbeheerder niet.' },
        { term: 'Jaarlijkse uitvalduur', def: 'Gemiddeld aantal minuten zonder stroom per klant per jaar; ook wel uitvalminuten.' },
        { term: 'Gereguleerd monopolie', def: 'Een bedrijf met een eigen gebied zonder concurrentie, waarvan een toezichthouder de inkomsten en regels vastlegt.' },
        { term: 'ACM', def: 'De Autoriteit Consument & Markt: de toezichthouder die de inkomsten en regels van netbeheerders vastlegt en de kwaliteit controleert.' },
        { term: 'Investeringsplan', def: 'Het openbare plan waarin een netbeheerder elke twee jaar zijn knelpunten en geplande uitbreidingen beschrijft; de ACM toetst het.' },
      ],
    },
    {
      id: 'eng.gridbasics.law',
      gist: 'Onder de Energiewet krijg je een aansluiting binnen een redelijke termijn (aansluitplicht), maar de netbeheerder mag transport weigeren als er redelijkerwijs geen capaciteit is.',
      title: 'Wetten, codes en plichten',
      pre: [
        {
          q: 'Een bedrijf wil een aansluiting op het stroomnet. Op drukke momenten is het net in die streek vol. Wat moet de netbeheerder volgens de wet doen?',
          options: [
            'De aansluiting weigeren, want het net is al vol',
            'De aanvraag doorsturen naar de toezichthouder, die beslist',
            'Wel aansluiten, maar minder stroom beloven als er echt geen ruimte is',
            'Aansluiten en de gevraagde stroom volledig leveren, wat dat ook kost',
          ],
          answer: 'Wel aansluiten, maar minder stroom beloven als er echt geen ruimte is',
          why: 'De wet kent twee plichten. De kabel moet er komen, want een ander net is er niet: dat is de aansluitplicht. Stroom vervoeren moet ook, maar dat mag de netbeheerder beperken zolang het net het niet aankan: de transportplicht. Zo krijgt het bedrijf alvast wat er wél kan.',
        },
      ],
      parts: [
        {
          id: 'act',
          title: 'De Energiewet',
          teach: [
            'De wet voor het energienet is sinds 1 januari 2026 de Energiewet. Die verving twee oudere wetten: de Elektriciteitswet 1998 en de Gaswet. Onder de wet hangt het Energiebesluit, dat de details uitwerkt.',
            'In oudere contracten, beleidsstukken en presentaties staat dus nog “de Elektriciteitswet”. Die wet geldt niet meer. Veel regels zijn overgenomen, maar niet elke regel.\n\nVraag bij elke regel uit een oud document daarom: geldt dit onder de Energiewet nog zo?',
          ],
          why: [
            'Een wet geeft het kader en een besluit eronder werkt de details uit. Zo hoeft niet elk detail door het parlement, en kunnen details sneller veranderen dan de wet zelf.',
            'Een nieuwe wet vervangt de oude, en alleen wat hij opnieuw opschrijft, blijft gelden. Een regel uit een oud document kan dus vervallen of gewijzigd zijn, ook al zegt het document dat niet.',
          ],
          simpler: [
            'De Energiewet is het wetboek voor het energienet, zoals de Wegenverkeerswet dat is voor het verkeer. Sinds 1 januari 2026 staat hij op de plek van twee oudere wetten: de Elektriciteitswet 1998 en de Gaswet. Het Energiebesluit werkt de details onder de wet uit.',
            'Een oud document is als een plattegrond van een verbouwd huis: veel kamers zitten nog op dezelfde plek, maar niet allemaal. In oudere stukken staat nog de Elektriciteitswet, die niet meer geldt. Veel regels zijn overgenomen, niet elke. Vraag dus: geldt dit onder de Energiewet nog zo?',
          ],
          ask: ['r0'],
        },
        {
          id: 'codes',
          title: 'De codes van de ACM',
          teach: [
            'De wet geeft het kader; de details staan in codes. Een code is een regelboek dat de ACM, de toezichthouder, vaststelt. De belangrijkste is de Systeemcode elektriciteit: daarin staat hoe aansluiten, transport en congestiemanagement werken. Congestiemanagement is de aanpak als het net vol zit.\n\nTot februari 2026 heette die code de Netcode, en veel mensen zeggen dat nog.',
            'Twee andere codes zijn kleiner: de Tarievencode (hoe de tarieven zijn opgebouwd) en de Begrippencode (wat de vakwoorden betekenen). De officiële namen eindigen op “elektriciteit 2026”.\n\nDe netbeheerders stellen samen codewijzigingen voor via Netbeheer Nederland, hun brancheorganisatie; de ACM beslist. Die route, een formeel besluit van de ACM, kom je tegen zodra een idee niet binnen de code past.',
          ],
          why: [
            'Techniek en markt veranderen sneller dan een wet. Details in een code kan de ACM bijstellen zonder dat de wet door het parlement hoeft, zodat het kader stabiel blijft en de uitwerking kan meebewegen.',
            'Netbeheerders voeren de regels uit en zien dus als eersten waar ze knellen. Omdat ze er zelf belang bij hebben, beslist de ACM als onafhankelijke partij. Zo zijn de regels uitvoerbaar én eerlijk.',
          ],
          simpler: [
            'De wet geeft de grote lijn, de codes de details, zoals het spelregelboekje bij een bordspel. De ACM stelt ze vast. De belangrijkste is de Systeemcode elektriciteit, tot februari 2026 de Netcode. Daarin staat hoe aansluiten, transport en congestiemanagement werken, de aanpak als het net vol zit.',
            'Twee kleinere codes: de Tarievencode, hoe de tarieven zijn opgebouwd, en de Begrippencode, een woordenlijst van de vakwoorden. Een wijziging gaat zo: de netbeheerders stellen die samen voor via Netbeheer Nederland, hun brancheorganisatie, en de ACM beslist, zoals een club die een spelregelwijziging door een scheidsrechter laat goedkeuren.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'duties',
          title: 'Twee plichten: aansluiten, transport',
          teach: [
            'Twee plichten staan centraal, en ze zijn niet hetzelfde. Denk aan een bedrijfsterrein met een eigen afrit naar de snelweg. De afrit is de aansluiting. Of er in de spits ook auto’s bij kunnen, hangt af van hoe vol de snelweg zit. Dat is het transport.',
            'De aansluitplicht (duty to connect): wie een aansluiting vraagt, krijgt die, binnen een redelijke termijn. De transportplicht (duty to transport): de netbeheerder moet stroom ook echt transporteren, maar mag dat weigeren of beperken als er redelijkerwijs geen capaciteit is.\n\nDaarom kun je in een gebied waar het net vol zit wel een aansluiting krijgen, maar geen of beperkte transportcapaciteit (transport capacity). Dat verschil is de bron van veel verwarring bij klanten.',
          ],
          why: [
            'Een aansluiting is een fysieke verbinding die je één keer maakt. Transport is een doorlopende dienst die capaciteit van het net vraagt, en dat heeft een grens. Het eerste kun je vrij toezeggen, het tweede alleen zolang er ruimte is.',
            'Wordt een kabel te vol, dan raakt hij te warm of valt de spanning bij de klant te laag. Daarom mag de netbeheerder transport beperken als er geen ruimte is, ook al moet hij de aansluiting leveren.',
          ],
          simpler: [
            'Denk aan een parkeergarage met een toegangspas. De pas laat je de poort door: dat is de aansluiting. Of er ook een plek vrij is, hangt af van hoe vol de garage zit: dat is het transport. Twee plichten, twee vragen: kom je binnen, en kun je ook echt parkeren?',
            'De aansluitplicht: wie een aansluiting vraagt, krijgt die. De transportplicht: de stroom moet ook echt vervoerd worden, maar de netbeheerder mag dat weigeren of beperken als er redelijkerwijs geen ruimte is. Je hebt dus een pas voor de poort, maar de garage kan vol zijn. Transportcapaciteit is die ruimte om stroom af te nemen of in te voeden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'unbundling',
          title: 'Splitsing en gelijke behandeling',
          teach: [
            'Splitsing (unbundling): een netbeheerder mag niet in één groep zitten met productie of levering van energie.\n\nDe reden: de netbeheerder beheert het net voor alle leveranciers. Zat hij in één groep met een leverancier, dan kon hij die bevoordelen. Door splitsing behandelt hij elke klant en elke leverancier onder dezelfde regels.',
            'Daarom gingen netbeheerders en energiebedrijven die ooit bij elkaar hoorden uit elkaar, zoals Stedin en Eneco en Liander en Nuon.\n\nDe ACM houdt toezicht en kan boetes opleggen. Een klant met een geschil kan bij de ACM terecht.',
          ],
          why: [
            'Wie het net beheert, ziet als enige wie wat gebruikt en wie waar wil aansluiten. Is hij ook leverancier, dan kan hij dat voordeel gebruiken. Door de rollen te splitsen verdwijnt de prikkel om iemand te bevoordelen.',
            'Een scheiding op papier werkt alleen als overtreden iets kost. Daarom controleert de ACM en kan ze boetes opleggen, en kan een klant bij haar terecht als hij denkt dat hij oneerlijk is behandeld.',
          ],
          simpler: [
            'Een scheidsrechter mag niet bij een van de teams horen. Zo mag een netbeheerder niet in dezelfde groep zitten als een leverancier of producent: hij beheert het net voor alle leveranciers en zou anders de eigen kant kunnen bevoordelen. Dat heet splitsing.',
            'Daarom gingen bedrijven die ooit samen waren, zoals Stedin en Eneco en Liander en Nuon, uit elkaar. De ACM houdt toezicht en kan boetes opleggen, en een klant met een geschil kan er terecht.',
          ],
          ask: ['r3'],
        },
        {
          id: 'codechange',
          title: 'Wet, code of afspraak?',
          teach: [
            'Veel verbeterideeën botsen op een code. De wachtrij is de lijst van klanten die in een vol gebied wachten op transportcapaciteit. Een nieuw soort contract, een andere volgorde in de wachtrij of een andere tariefopbouw staan in de codes. De volgorde in de wachtrij volgt het prioriteringskader van de ACM: de regels voor wie eerst aan de beurt is. Wil je dit veranderen, dan is de route een codewijziging, en die duurt maanden.',
            'Andere dingen zijn van de netbeheerder zelf, zoals een interne checklist of een afspraak over hoe het werk wordt gepland. Die kan hij vandaag veranderen.\n\nExperts discussiëren of de codes snel genoeg meebewegen met de netcongestie. De ACM heeft de laatste jaren veel nieuwe regels versneld vastgesteld.\n\nEen scherpe vraag: “Is dit een interne afspraak die we zelf kunnen veranderen, of staat het in de code?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een tuinder in het Westland wil een warmtepomp van 2 MW (2.000 kW) en vraagt een zwaardere aansluiting aan bij Westland Infra, zijn netbeheerder. Het gebied heeft geen ruimte meer voor extra afname.\n\nStap 1, aansluiting: de netbeheerder moet de aansluiting maken, binnen een redelijke termijn. Stap 2, transport: in de piek is er geen ruimte, dus de extra transportcapaciteit komt op de wachtrij, of de tuinder krijgt een contract met beperkingen. Stap 3, regels: welke contracten mogen en hoe de wachtrij werkt, staat in de Systeemcode.\n\nDe tuinder hoort dus “ja” voor de aansluiting en “nog niet helemaal” voor het transport.',
          },
          why: [
            'Een code geldt voor alle netbeheerders en klanten tegelijk. Daarom is een besluit van de ACM nodig en geen losse afspraak: anders kon elke netbeheerder een eigen wachtrij en contract maken, en werd dezelfde klant op twee plekken anders behandeld.',
            'Een interne checklist raakt alleen de eigen werkwijze en niet de rechten van klanten, dus de netbeheerder mag hem zelf aanpassen. Wat klanten raakt, zoals volgorde en tarief, moet voor iedereen gelijk zijn en staat dus in de code.',
          ],
          simpler: [
            'Een regel veranderen is als de statuten van een vereniging wijzigen: staat hij erin, dan duurt het maanden. Denk aan een ander soort contract of een andere volgorde in de wachtrij, de lijst klanten die in een vol gebied op transportcapaciteit wacht. Die volgorde volgt het prioriteringskader van de ACM.',
            'Niet alles staat in de statuten: een interne checklist of een planningsafspraak is van de netbeheerder zelf, en die kan hij vandaag aanpassen. Experts vragen zich af of de codes snel genoeg meebewegen met congestie. De scherpe vraag: is dit een interne afspraak, of staat het in de code?',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Aansluiten moeten we altijd. Transporteren alleen als er ruimte is. Dat verschil moeten we elke klant uitleggen.”',
      recall: [
        {
          q: 'Een beleidsstuk uit 2024 noemt een regel “onder de Elektriciteitswet”. Wat doe je voordat je erop leunt?',
          options: [
            'Je gebruikt hem zoals hij er staat: regels uit een oudere wet blijven gelden',
            'Je checkt of hij onder de Energiewet, die de oude wet verving, nog zo geldt',
            'Je laat hem vallen: de Energiewet schrapte de regels van de oude wetten',
            'Je vraagt de ACM om een oordeel, want de ACM leest oude wetten voor netbeheerders',
          ],
          answer: 'Je checkt of hij onder de Energiewet, die de oude wet verving, nog zo geldt',
          why: 'De Energiewet verving de Elektriciteitswet 1998 en de Gaswet, dus een regel uit een oud document toets je aan de nieuwe wet. Veel regels gelden nog, maar dat mag je niet aannemen.',
        },
        {
          q: 'Een stuk uit 2025 zegt dat afspraken over een vol stroomnet de “Netcode” volgen, een oud pakket regels. Sinds 2026 staan die regels in nieuwe codes. In welke zoek je ze nu?',
          options: [
            'Tarievencode elektriciteit 2026',
            'Begrippencode elektriciteit 2026',
            'Systeemcode elektriciteit 2026',
            'Aansluitcode elektriciteit 2026',
          ],
          answer: 'Systeemcode elektriciteit 2026',
          why: 'In de Systeemcode staat hoe klanten worden aangesloten, hoe stroom wordt vervoerd en wat er bij een vol net moet gebeuren. In de Tarievencode staat wat klanten betalen, in de Begrippencode wat de vakwoorden betekenen. Lees je een ouder stuk, zoek dan dus eerst op waar de regel nu staat: hij kan zijn veranderd.',
        },
        {
          q: 'Een transportbedrijf vraagt stroom aan voor 20 laadpunten, in een streek waar het net vol is. De netbeheerder zegt: “De aansluiting krijg je, maar voorlopig niet al het vermogen.” Hoe leg je dat antwoord uit?',
          options: [
            'Dat klopt: aansluiten moet hij, maar vervoeren hoeft niet als er echt geen ruimte is',
            'Dat weet niemand: de toezichthouder beslist per klant hoeveel vermogen die krijgt',
            'Dat is netjes van hem: bij een vol net mag hij ook de aansluiting zelf weigeren',
            'Dat klopt niet: wie een aansluiting geeft, moet ook het volle vermogen leveren',
          ],
          answer: 'Dat klopt: aansluiten moet hij, maar vervoeren hoeft niet als er echt geen ruimte is',
          why: 'De kabel en de stroom erdoorheen zijn voor de wet twee dingen. De kabel is een plicht. Voor het vervoer geldt een uitzondering als er redelijkerwijs geen ruimte is. Voor het bedrijf is dat nuttig: het kan nu al een deel van de auto’s laden, of buiten de drukke uren. Bij ruzie kan het naar de toezichthouder.',
        },
        {
          q: 'Een netbeheerder wil de klanten in zijn gebied ook een eigen energiecontract aanbieden. Welke regel staat dat in de weg?',
          options: [
            'Netbeheerders kunnen zelf geen stroom opwekken',
            'Splitsing: net en levering horen niet in één groep',
            'De ACM legt de prijs van het energiecontract vast',
            'Een energiecontract van een netbeheerder moet eerst door de ACM worden goedgekeurd',
          ],
          answer: 'Splitsing: net en levering horen niet in één groep',
          why: 'De wet scheidt het monopolie op het net van de markt voor productie en levering, zodat de netbeheerder iedereen onder dezelfde regels behandelt.',
        },
        {
          q: 'Een regionale netbeheerder bedenkt vijf ideeën. Welke kan hij zelf invoeren, zonder dat de landelijke regels voor netbeheerders, de codes, veranderd moeten worden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe interne checklist om aanvragen sneller te behandelen', 'Een nieuw soort transportcontract dat die regels niet kennen', 'Een andere volgorde in de wachtrij dan de regels voorschrijven', 'Een andere tariefopbouw dan in de landelijke tariefregels', 'Een interne afspraak over hoe het werk wordt gepland'],
          answers: ['Een nieuwe interne checklist om aanvragen sneller te behandelen', 'Een interne afspraak over hoe het werk wordt gepland'],
          why: 'Interne afspraken en werkwijzen mag de netbeheerder zelf veranderen. Een nieuw soort contract, een andere volgorde in de wachtrij en een andere tariefopbouw staan in de codes, dus daarvoor is een codewijziging nodig.',
        },
      ],
      practice: [
        {
          q: 'Je werkt bij een netbeheerder en zoekt iets op in de drie landelijke codes, de regelboeken. Wat vind je in welke code?',
          kind: 'match',
          pairs: [
            ['Hoe de tarieven zijn opgebouwd', 'Tarievencode elektriciteit 2026'],
            ['Wat een vakterm betekent', 'Begrippencode elektriciteit 2026'],
            ['De regels voor aansluiten, transport en congestiemanagement', 'Systeemcode elektriciteit 2026'],
          ],
          why: 'Gaat je vraag over wie wanneer mag worden aangesloten, dan pak je de Systeemcode. Gaat het om geld, dan de Tarievencode. Twijfel je wat een woord precies betekent, dan zoek je het eerst op in de Begrippencode.',
        },
      ],
      situation: {
        scene: 'Je zit bij Stedin in een werksessie over de wachtrij. Een teamleider zegt: “Laten we klanten die snel kunnen bouwen gewoon voor laten gaan, dat is efficiënter.”',
        ask: 'Wat vraag je?',
        model: 'Mogen we dat? De volgorde in de wachtrij volgt de code en het prioriteringskader van de ACM, en een netbeheerder moet iedereen onder dezelfde regels behandelen. Als het idee goed is, is de route misschien een voorstel voor een codewijziging via Netbeheer Nederland. Welke delen van ons proces zijn interne afspraken die we wel zelf kunnen versnellen?',
        rubric: [
          'Checkt of het idee binnen de code en het prioriteringskader past',
          'Noemt het gelijkheidsbeginsel voor klanten',
          'Scheidt interne afspraken van regels die een codewijziging vragen',
        ],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit waarom hij wel een aansluiting krijgt, maar niet meteen het vermogen dat hij wil.',
      terms: [
        { term: 'Energiewet', def: 'De wet die sinds 1 januari 2026 het kader geeft voor netten en energiemarkten; verving de Elektriciteitswet 1998 en de Gaswet.' },
        { term: 'Systeemcode elektriciteit', def: 'Het regelboek van de ACM voor aansluiten, transport en congestiemanagement; tot februari 2026 de Netcode elektriciteit.' },
        { term: 'Aansluitplicht', def: 'De plicht van de netbeheerder om iedereen die erom vraagt binnen een redelijke termijn aan te sluiten.' },
        { term: 'Transportplicht', def: 'De plicht om stroom te transporteren, die de netbeheerder mag beperken als er redelijkerwijs geen capaciteit is.' },
        { term: 'Splitsing', def: 'De wettelijke scheiding tussen netbeheer en productie of levering van energie, zodat de netbeheerder niemand bevoordeelt.' },
      ],
    },
    {
      id: 'eng.gridbasics.contract',
      gist: 'Aansluitcapaciteit is de fysieke verbinding, het GTV het recht om te transporteren; in een congestiegebied kan ongebruikt GTV terug naar de netbeheerder (GOTORK).',
      title: 'Aansluiting, transport en tarief',
      pre: [
        {
          q: 'De kabel naar een fabriek kan 2.000 kW aan. In het contract met de netbeheerder staat 1.200 kW. Op een drukke dag wil de fabriek 1.500 kW tegelijk gebruiken. Mag dat?',
          options: [
            'Ja, want de kabel kan 2.000 kW aan',
            'Ja, zolang het bij die ene dag blijft',
            'Nee, want er is 1.200 kW afgesproken',
            'Nee, tenzij de leverancier extra stroom inkoopt',
          ],
          answer: 'Nee, want er is 1.200 kW afgesproken',
          why: 'De kabel is als een brede oprit, het contract zegt hoeveel auto’s er mogen rijden. Dat maximum heet het gecontracteerd transportvermogen (GTV). De netbeheerder telt alle contracten bij elkaar op om te weten of het station het aankan. Neemt iedereen wat zijn kabel aankan, dan raakt dat station te zwaar belast.',
        },
      ],
      parts: [
        {
          id: 'link',
          model: { id: 'eng.gridbasics.contract.link', after: 1 },
          title: 'Aansluiting en transport',
          teach: [
            'Een grootverbruiker (een fabriek, een distributiecentrum) heeft twee dingen die je moet scheiden. Denk aan een bedrijfsterrein met een afrit naar de snelweg.\n\nDe afrit is de aansluiting: de fysieke verbinding met kabel, schakelaars en meter. Zijn maximum is de aansluitcapaciteit (connection capacity), in kVA. Het transport is de afgesproken ruimte op de snelweg: het recht om stroom af te nemen of in te voeden, vastgelegd als gecontracteerd transportvermogen (GTV; contracted transport capacity), in kW.',
            'Ook als de afrit meer aankan, bepaalt het GTV hoeveel je mag sturen. Beide staan in één contract met de netbeheerder: de aansluit- en transportovereenkomst (ATO). Je energieleverancier en de balanceringsverantwoordelijke hebben eigen contracten.\n\nDe balanceringsverantwoordelijke zorgt dat afgenomen en ingekochte energie bij elkaar passen. Die regelt energie, geen transport.',
          ],
          why: [
            'Aansluiting en transport zijn twee losse beperkingen. De kabel heeft een fysiek maximum, en het net erachter heeft gedeelde capaciteit waar alle klanten tegelijk uit putten. Daarom leg je ze apart vast.',
            'Eén contract met de netbeheerder legt beide vast, omdat het over dezelfde kabels gaat. Energie is een andere vraag: leverancier en balanceringsverantwoordelijke regelen de stroom zelf, en geen van beide gaat over wat er door de kabel past.',
          ],
          simpler: [
            'Een bedrijf boekt een bus. De instapdeur bepaalt hoeveel mensen er per keer in kunnen: dat is de aansluiting met zijn maximum, de aansluitcapaciteit in kVA, de maat voor hoeveel de verbinding aankan. Het aantal gereserveerde stoelen bepaalt hoeveel er mogen meerijden: dat is het GTV, het recht om stroom af te nemen of in te voeden, in kW.',
            'Ook al is de deur breed, je mag niet meer stoelen gebruiken dan je hebt gereserveerd. Beide staan in één contract met de netbeheerder, de ATO. Je leverancier en je balanceringsverantwoordelijke hebben eigen contracten, over energie, niet over transport. Die laatste zorgt dat afgenomen en ingekochte energie bij elkaar passen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'tariff',
          title: 'Hoe klein en groot betalen',
          teach: [
            'Kleinverbruik (huishoudens en kleine winkels, aansluitingen tot 3 × 80 A) betaalt een vast capaciteitstarief per jaar. Het hangt alleen af van de grootte van de aansluiting. Een 3 × 25 A, de gangbare huisaansluiting, betaalt hetzelfde, hoeveel kWh er ook doorheen gaat. Eén drukke ochtend kost zo’n klant niets extra.',
            'Grootverbruik betaalt onder meer voor het GTV per jaar en voor de hoogste gemeten kwartierwaarde per maand, de kWmax: het gemiddelde vermogen van het drukste kwartier van die maand.\n\nEén korte piek kost een grootverbruiker dus echt geld, bijvoorbeeld als alle machines op maandagochtend tegelijk aangaan. Dit tarief betaal je aan de netbeheerder, niet aan je leverancier.',
          ],
          why: [
            'De kosten van het net zitten in de capaciteit die het beschikbaar houdt, niet in hoeveel er doorheen gaat. De aansluitgrootte bepaalt die capaciteit, dus je betaalt een vast bedrag naar grootte, ongeacht de kWh.',
            'Een grote klant kan met één piek veel capaciteit innemen, en het net moet die dragen. Daarom betaalt hij naar zijn hoogste kwartier, niet naar het gemiddelde: dat zegt niets over de ruimte die hij op het slechtste moment vraagt.',
          ],
          simpler: [
            'Een abonnement op de sportschool: je betaalt een vast bedrag per jaar voor de grootte van je lidmaatschap, niet per bezoek. Zo betaalt kleinverbruik, tot 3 × 80 A, een vast capaciteitstarief dat alleen van de grootte van de aansluiting afhangt. Een gewone woningaansluiting van 3 × 25 A betaalt hetzelfde, hoeveel kWh er ook doorheen gaat.',
            'Bij grootverbruik telt je drukste moment mee, zoals bij een parkeergarage waar het drukste kwartier van de maand de prijs bepaalt. Dat heet de kWmax: het gemiddelde vermogen van dat kwartier. Eén ochtend waarop alle machines tegelijk aangaan, kost dus echt geld. Dit betaal je aan de netbeheerder, niet aan je leverancier.',
          ],
          ask: ['r1'],
        },
        {
          id: 'waitlist',
          title: 'Wachtrij en GOTORK',
          teach: [
            'In een congestiegebied, waar het net op drukke momenten vol zit, komt een verzoek om een hoger GTV op de wachtrij, ook als de kabel het fysiek aankan. Het GTV is een recht dat de netbeheerder in de piek moet kunnen waarmaken.\n\nWie zijn GTV niet gebruikt, houdt dus ruimte bezet terwijl anderen wachten.',
            'Daarom mogen netbeheerders in congestiegebieden ongebruikt vermogen terugnemen: GOTORK, “gebruik op tijd of raak het kwijt” (use it or lose it).\n\nWie twaalf maanden hooguit de helft gebruikte, of 1 MW of meer liet liggen, kan na een gesprek een lager GTV krijgen (1 MW is 1.000 kW). Ziekenhuizen en andere vitale functies kunnen worden uitgezonderd. De regel geldt ook voor klanten die al jaren zijn aangesloten, niet alleen voor nieuwe.',
          ],
          why: [
            'Een recht op transport kan de netbeheerder alleen waarmaken als de ruimte in de piek echt vrij is. Wie ruimte vastlegt maar niet gebruikt, houdt hem bezet, en voor een ander is die ruimte dan dicht.',
            'Is ruimte schaars, dan is vastgelegd maar ongebruikt vermogen verspild. Door het terug te kunnen nemen komt het vrij voor wie wacht. Vitale functies zoals ziekenhuizen kunnen worden uitgezonderd: inkrimpen kan essentiële diensten direct in gevaar brengen.',
          ],
          simpler: [
            'Een gereserveerd tafeltje dat nooit gebruikt wordt, blijft bezet terwijl anderen buiten wachten. In een vol gebied komt een verzoek om meer GTV op de wachtrij, ook als de kabel het fysiek aankan, want de netbeheerder moet het recht in de piek kunnen waarmaken. Wie zijn GTV niet gebruikt, houdt dus ruimte bezet.',
            'Daarom mag een netbeheerder in een vol gebied een reservering terugnemen die niet gebruikt wordt: GOTORK, gebruik op tijd of raak het kwijt. Wie twaalf maanden hooguit de helft gebruikte, of 1 MW of meer liet liggen, kan na een gesprek een lager GTV krijgen. Ziekenhuizen kunnen worden uitgezonderd. Het geldt ook voor oude klanten.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'need',
          title: 'Welk GTV heb je nodig?',
          teach: [
            'Hier telt de klantkant: welk GTV heb je echt nodig? Klanten vragen vaak ruim aan “voor de zekerheid”. Dat maakt de wachtrij langer, want ruimte die jij vastlegt kan een ander niet krijgen.\n\nEen goed aanvraaggesprek gaat over het profiel: welke machines draaien wanneer, hoeveel tegelijk, en wat kan schuiven naar een rustig moment.',
            'Een voorbeeld: een laadplein heeft 20 laders van 50 kW. Staan ze allemaal tegelijk aan, dan is dat 1.000 kW.\n\nMet slim laden, waarbij de laders elkaar afwisselen, blijft de piek bij 600 kW. Dan is een GTV van 600 kW genoeg.',
          ],
          example: {
            kind: 'faded',
            text: 'Een distributiecentrum bij Tilburg heeft een GTV van 1.200 kW. De hoogste kwartierwaarde van de afgelopen twaalf maanden was 560 kW. Het gebied is congestiegebied.\n\nOver twee jaar wil het bedrijf 30 elektrische bestelbussen laden, elk op 22 kW. Alle bussen samen vragen ongeveer 660 kW.',
            ask: 'Wat adviseer je het bedrijf te doen met zijn laadplannen en zijn GTV?',
            reveal: 'Laden alle bussen tegelijk, dan komt de piek op de huidige 560 kW plus 660 kW, ongeveer 1.220 kW: net boven het GTV. Met slim laden, ’s nachts als de hallen rustig zijn, past het ruim, dus een hoger GTV is niet nodig.\n\nMaar het bedrijf gebruikt nu minder dan de helft van zijn GTV (560 van 1.200 kW). In een congestiegebied kan de netbeheerder dan met GOTORK een deel terugnemen. Zet de laadplannen dus nu concreet op papier, met aantallen en data, zodat het vermogen een onderbouwde bestemming heeft.',
          },
          why: [
            'Elke klant die ruim aanvraagt, legt ruimte vast voor een piek die er misschien nooit komt. In een vol gebied is ruimte schaars, dus wat jij vasthoudt, schuift een ander op in de rij.',
            'Pieken ontstaan doordat apparaten tegelijk draaien. Laat je ze afwisselen, dan vallen de pieken niet samen en tel je ze niet allemaal op. Twintig laders van 50 kW zijn alleen 1.000 kW als ze op hetzelfde moment aan staan.',
          ],
          simpler: [
            'Een restaurant dat voor tien gasten reserveert voor de zekerheid terwijl er meestal vier komen, laat anderen buiten staan. Zo is het met een te hoog GTV: wie ruim aanvraagt, maakt de wachtrij langer. Een goed gesprek gaat over het profiel: welke machines draaien wanneer, en wat kan naar een rustig moment?',
            'Een laadplein met 20 laders van 50 kW vraagt 1.000 kW als alles tegelijk aan staat. Laten de laders om beurten laden, zoals een gezin dat om beurten onder de douche gaat, dan blijft de piek op 600 kW. Een GTV van 600 kW is dan genoeg. Je vraagt minder en de wachtrij wordt korter.',
          ],
          ask: ['r4'],
        },
        {
          id: 'price',
          title: 'Prijs van capaciteit en fouten',
          teach: [
            'Experts discussiëren over de prijs van capaciteit. Een vast GTV kost evenveel of je het in de piek gebruikt of ’s nachts. Er bestaan inmiddels contracten met korting voor gebruik buiten de drukke uren, maar de tariefstructuur blijft in beweging.',
            'Twee typische fouten kosten geld. Een GTV dat jaren te hoog staat, kost elk jaar geld en houdt de wachtrij langer. Een hoge kWmax door één ochtend waarop alles tegelijk aanging, los je gratis op door het opstarten te spreiden.\n\nEen scherpe vraag: “Wat is ons GTV, wat was onze hoogste kwartierwaarde, en waarom verschillen die?”',
          ],
          why: [
            'Een vast GTV betaal je voor de ruimte die je vasthoudt, niet voor het moment waarop je hem gebruikt. De schaarste zit alleen op de drukke uren, dus een korting voor gebruik buiten die uren heeft een reden.',
            'Een te hoog GTV kost jaarlijks geld omdat je betaalt voor vastgelegde ruimte, ook als die leeg is. Een hoge kWmax komt van één kwartier, het hoogste van de maand. Spreid je het opstarten, dan verdwijnt dat kwartier.',
          ],
          simpler: [
            'Een parkeerabonnement kost evenveel of je in de spits of ’s nachts staat. Zo kost een vast GTV evenveel of je het in de piek gebruikt of ’s nachts. Er zijn nu contracten met korting voor gebruik buiten de drukke uren, maar de tariefstructuur beweegt nog.',
            'Een GTV dat jaren te hoog staat is als een abonnement dat je nooit gebruikt: het kost elk jaar geld en houdt de rij langer. Heeft één drukke ochtend, waarop alle machines tegelijk startten, je kWmax opgejaagd? Dat los je gratis op door de start te spreiden.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Ze hebben twaalfhonderd kilowatt gecontracteerd en halen nooit meer dan zeshonderd. Dat vermogen kan iemand op de wachtrij helpen.”',
      recall: [
        {
          q: 'De kabel naar een fabriek kan 1.500 kW aan. Met de netbeheerder is 900 kW afgesproken. Een nieuwe lijn brengt het gebruik op 1.200 kW. De directeur zegt: “Dat past, dus we kunnen bestellen.” Wat zeg je?',
          options: [
            '“Nog niet: eerst moet de netbeheerder 1.200 kW toezeggen.”',
            '“Nog niet: eerst moet er een dikkere kabel komen.”',
            '“Dat kan, zodra de energieleverancier 300 kW meer levert.”',
            '“Dat kan, want we blijven 300 kW onder de grens.”',
          ],
          answer: '“Nog niet: eerst moet de netbeheerder 1.200 kW toezeggen.”',
          why: 'De kabel is dik genoeg, maar het recht om 1.200 kW te gebruiken ontbreekt. Dat recht heet het gecontracteerd transportvermogen (GTV) en regel je met de netbeheerder. Doe dat vóór je de lijn koopt: is het net vol, dan kom je op een wachtlijst. De leverancier verkoopt stroom, maar gaat niet over de ruimte op de kabel.',
        },
        {
          q: 'Een bakker heeft een kleine stroomaansluiting en een fabriek een grote. Bij allebei staat op één ochtend alles tegelijk aan. Wie krijgt daardoor die maand een hogere rekening van de netbeheerder?',
          options: [
            'De bakker: een kleine klant betaalt voor zijn hoogste piek',
            'De fabriek: een grote klant betaalt voor zijn drukste kwartier',
            'Allebei evenveel, want de netbeheerder rekent per kWh',
            'Geen van beiden: de energieleverancier betaalt voor pieken',
          ],
          answer: 'De fabriek: een grote klant betaalt voor zijn drukste kwartier',
          why: 'Een grote klant kan met één piek het hele station zwaar belasten. Daarom telt zijn drukste kwartier van de maand mee op de rekening: de kWmax. Voor de fabriek loont het dus om machines na elkaar aan te zetten. De bakker betaalt een vast bedrag dat alleen afhangt van de grootte van zijn aansluiting.',
        },
        {
          q: 'Op een plek waar het net vol is, wacht een fabriek op 1 MW extra gecontracteerd vermogen (GTV), hoewel de kabel het aankan. Het magazijn ernaast gebruikt het hele jaar 1,5 MW van zijn GTV niet. Wat kan de netbeheerder doen?',
          options: [
            'Met het magazijn praten over een lager GTV, wat ruimte kan vrijmaken voor de fabriek',
            'De fabriek het 1 MW nu geven, want de kabel kan het gemakkelijk aan',
            'Het GTV van het magazijn meteen terugnemen en aan de fabriek geven, zonder gesprek',
            'Het magazijn een boete geven voor de ongebruikte 1,5 MW',
          ],
          answer: 'Met het magazijn praten over een lager GTV, wat ruimte kan vrijmaken voor de fabriek',
          why: 'In een congestiegebied kan ongebruikt GTV na een gesprek worden teruggenomen, en dat maakt ruimte voor wie wacht. De kabel alleen beslist niet: het GTV is een recht dat de netbeheerder moet kunnen geven.',
        },
        {
          q: 'Het net in een gebied is vol. Klanten hebben in hun contract een maximumvermogen staan (GTV). Van wie kan de netbeheerder een deel terugvragen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe winkel die drie maanden de helft gebruikte', 'Een magazijn dat een jaar lang hooguit de helft gebruikte', 'Een bedrijf dat een jaar lang ongeveer 80% gebruikte', 'Een fabriek die een jaar lang 1 MW overhield', 'Een oude klant die een jaar lang hooguit de helft gebruikte'],
          answers: ['Een magazijn dat een jaar lang hooguit de helft gebruikte', 'Een fabriek die een jaar lang 1 MW overhield', 'Een oude klant die een jaar lang hooguit de helft gebruikte'],
          why: 'Het gaat om hooguit de helft over twaalf maanden, of 1 MW of meer ongebruikt. Dat geldt ook voor klanten die al jaren zijn aangesloten. Drie maanden zegt te weinig, en wie 80% gebruikt, heeft zijn vermogen echt nodig. Ziekenhuizen en andere vitale functies kunnen worden uitgezonderd.',
        },
        {
          q: 'Het net rond een koelhuis is vol. Het koelhuis mag volgens contract 600 kW afnemen en piekte vorig jaar op 480 kW. Een nieuwe vrieslijn vraagt 150 kW extra. De bedrijfsleider wil 1.100 kW aanvragen “voor de zekerheid”. Wat is het beste advies?',
          options: [
            'Vraag ongeveer 650 kW aan: de piek plus de nieuwe lijn, met een kleine marge',
            'Vraag toch 1.100 kW aan en geef later terug wat te veel blijkt',
            'Vraag niets aan: in een congestiegebied is er geen ruimte',
            'Wacht tot de netbeheerder meer capaciteit heeft gebouwd en vraag dan pas aan',
          ],
          answer: 'Vraag ongeveer 650 kW aan: de piek plus de nieuwe lijn, met een kleine marge',
          why: 'Het gesprek gaat over het profiel: de piek plus de nieuwe lijn komt op ongeveer 630 kW, dus een kleine stap omhoog is genoeg. 1.100 kW aanvragen voor de zekerheid maakt de wachtrij langer, en wachten of niets aanvragen kost alleen tijd.',
        },
        {
          q: 'Een fabriek betaalt de netbeheerder voor haar drukste kwartier van de maand. Dat kwartier was vorige maand veel hoger dan normaal: de ploeg startte de fabriek op na een vrij weekend. Wat is de beste stap?',
          kind: 'best',
          options: [
            'Afspreken in welke volgorde de machines aangaan',
            'Meer vermogen in het contract vragen, zodat het past',
            'De netbeheerder vragen dat ene kwartier te schrappen',
            'Een leverancier zoeken die minder voor pieken rekent',
          ],
          answer: 'Afspreken in welke volgorde de machines aangaan',
          close: 'Meer vermogen in het contract vragen, zodat het past',
          why: 'De piek kwam doordat de machines tegelijk aangingen. Na elkaar aanzetten kost niets en voorkomt dat het weer gebeurt. Meer vermogen in het contract kost elk jaar geld; dat past alleen als zulke pieken bij het gewone werk horen. De piek betaal je aan de netbeheerder, dus een andere leverancier helpt niet.',
        },
      ],
      practice: [
        {
          q: 'Een bedrijf heeft drie vragen aan de netbeheerder. Welk begrip hoort bij elke vraag?',
          kind: 'match',
          pairs: [['Kan er een dikkere kabel met zwaardere schakelaars komen?', 'Aansluitcapaciteit'], ['Mogen we meer vermogen afnemen door de kabel die er al ligt?', 'Gecontracteerd transportvermogen (GTV)'], ['Waar staat op papier hoe zwaar onze kabel is en hoeveel we mogen afnemen?', 'Aansluit- en transportovereenkomst (ATO)']],
          why: 'Denk aan een afrit naar de snelweg. De aansluitcapaciteit is hoe breed de afrit is; daarvoor moet er iets gebouwd worden. Het GTV is hoeveel verkeer je er mag laten rijden; dat is een recht. Op een vol net kun je lang op meer wachten. Beide staan in de ATO.',
        },
      ],
      situation: {
        scene: 'Je helpt Liander het aanvraagproces voor zakelijke klanten te verbeteren. Uit de data blijkt dat grootverbruikers gemiddeld maar 45% van hun GTV gebruiken, terwijl de wachtrij groeit.',
        ask: 'Wat stel je voor?',
        model: 'Twee kanten. Bij nieuwe aanvragen een gesprek over het profiel, met een voorbeeldberekening van gelijktijdigheid en slim laden, zodat klanten niet “voor de zekerheid” te veel aanvragen. Bij bestaande klanten in congestiegebieden GOTORK zorgvuldig toepassen: eerst het gesprek en de plannen van de klant, dan pas terugnemen. Kunnen we meten hoeveel vermogen dat vrijmaakt voor de wachtrij?',
        rubric: [
          'Pakt de aanvraag aan met een gesprek over het profiel',
          'Noemt GOTORK met het gesprek en de plannen van de klant',
          'Koppelt het vrijgekomen vermogen aan de wachtrij',
        ],
      },
      sayIt: 'Leg een bedrijfsleider in 60 seconden het verschil uit tussen zijn aansluiting en zijn gecontracteerd transportvermogen.',
      terms: [
        { term: 'Aansluitcapaciteit', def: 'Het maximale vermogen dat de fysieke aansluiting kan dragen, in kVA.' },
        { term: 'Gecontracteerd transportvermogen', def: 'Het maximale vermogen in kW dat de netbeheerder voor een aansluiting heeft afgesproken te transporteren.' },
        { term: 'ATO', def: 'Aansluit- en transportovereenkomst: het contract tussen klant en netbeheerder over de aansluiting en het transport.' },
        { term: 'Kleinverbruik', def: 'Aansluitingen tot 3 × 80 A, op de LS-kabel in de straat.' },
        { term: 'kWmax', def: 'De hoogste kwartierwaarde van een maand: het gemiddelde vermogen van het drukste kwartier, waar grootverbruik voor betaalt.' },
        { term: 'GOTORK', def: '“Gebruik op tijd of raak het kwijt”: de netbeheerder mag in congestiegebieden structureel ongebruikt GTV terugnemen.' },
      ],
    },
    {
      id: 'eng.gridbasics.regulation',
      gist: 'Vanaf 2027 krijgt een netbeheerder zijn werkelijke efficiënte kosten terug plus een rendement, dus een besparing komt bij de klanten terecht.',
      title: 'Hoe een netbeheerder zijn geld verdient',
      pre: [
        {
          q: 'Een gemeente krijgt klachten: de nettarieven stijgen. Wie bepaalt hoeveel inkomsten de regionale netbeheerder via die tarieven mag ophalen?',
          options: [
            'De netbeheerder zelf, na overleg met zijn aandeelhouders',
            'Het ministerie, in de begroting voor het komende jaar',
            'De gemeenten, als eigenaar van de regionale netbeheerder',
            'De toezichthouder ACM, in een besluit voor enkele jaren',
          ],
          answer: 'De toezichthouder ACM, in een besluit voor enkele jaren',
          why: 'Klanten kunnen niet naar een andere netbeheerder. Zonder toezicht zou hij dus te veel kunnen vragen. Daarom legt de ACM, de Autoriteit Consument en Markt, vast hoeveel hij mag ophalen. Gemeenten zijn vaak wel aandeelhouder, maar bepalen de tarieven niet.',
        },
      ],
      parts: [
        {
          id: 'revenue',
          title: 'Wat de toegestane inkomsten dekken',
          teach: [
            'Een monopolist zonder toezicht zou te veel kunnen vragen. Daarom bepaalt de ACM hoeveel geld elke netbeheerder via de tarieven mag ophalen: de toegestane inkomsten (allowed revenue). Dat legt ze vast in een methodebesluit (method decision) voor een reguleringsperiode van vijf jaar, nu 2027 tot en met 2031. Uit het bedrag volgt elk jaar het nettarief dat klanten betalen.',
            'De inkomsten moeten de efficiënte kosten dekken: de bedrijfsvoering, de afschrijving van het net en een redelijk rendement op het geïnvesteerde geld.\n\nBedrijfsvoering zijn de lopende kosten, zoals monteurs en onderhoud. Afschrijving verdeelt de kosten van een kabel, die tientallen jaren meegaat, over die jaren. Het rendement zorgt dat de netbeheerder kan lenen en investeren. De energie zelf zit er niet in: die koop je bij je leverancier, op een aparte rekening.',
          ],
          why: [
            'Zonder concurrent bepaalt niets de prijs, dus stelt de ACM vooraf een bedrag vast dat de netbeheerder mag ophalen. Een periode van vijf jaar geeft rust om te investeren, en het tarief is dat bedrag verdeeld over de klanten.',
            'Een kabel is tientallen jaren nodig maar kost nu veel. Door de kosten te verdelen over de levensduur betaalt elke jaargang klanten een deel van wat hij gebruikt. Het rendement zorgt dat iemand het geld wil lenen.',
          ],
          simpler: [
            'De ACM geeft elke netbeheerder een budget, zoals een gemeente het bedrag voor wegonderhoud vastlegt. Dat bedrag, de toegestane inkomsten, legt ze vast voor een periode van vijf jaar, nu 2027 tot en met 2031. Daaruit volgt elk jaar het nettarief dat klanten betalen.',
            'Het budget dekt wat nette bedrijfsvoering kost, zoals bij een huurhuis: onderhoud en monteurs, de afschrijving (de kosten van een kabel verdeeld over de tientallen jaren dat hij meegaat) en een redelijk rendement, zodat de beheerder kan lenen en investeren. De energie zelf zit er niet in; die staat op de rekening van je leverancier.',
          ],
          ask: ['r0'],
        },
        {
          id: 'method',
          title: 'Van maatstaf naar werkelijke kosten',
          teach: [
            'Tot en met 2026 werkte de ACM met maatstafconcurrentie (yardstick competition): de netbeheerders werden met elkaar vergeleken, en hun tarieven volgden de gemiddelde kosten van de sector. Wie goedkoper werkte dan het gemiddelde, hield het verschil als winst. Wie duurder werkte, leverde in.',
            'Vanaf 2027 verandert dat. Bij kostengebaseerde regulering (cost-based regulation) krijgt een netbeheerder zijn werkelijke efficiënte kosten terug, plus een rendement dat de ACM vooraf vaststelt. Elk jaar worden de tarieven bijgesteld van schatting naar werkelijke kosten.\n\nDe reden: sturen op gemiddelde kosten liet te weinig ruimte voor de investeringen die de energietransitie vraagt.',
          ],
          why: [
            'Zonder echte concurrent maakt vergelijken met de anderen die prikkel na: wie minder uitgeeft dan het gemiddelde, houdt het verschil.',
            'Moeten alle netbeheerders tegelijk veel bouwen, dan stijgt het gemiddelde zelf en past het bij niemand. Een tarief dat de werkelijke kosten volgt, betaalt het bouwen zodra het nodig is. De ACM bewaakt dat de kosten redelijk zijn.',
          ],
          simpler: [
            'Tot en met 2026 was het een wedstrijd om de laagste kosten. De ACM vergeleek de netbeheerders en de tarieven volgden de gemiddelde kosten van de sector. Wie goedkoper werkte, hield het verschil als winst. Wie duurder was, leverde in.',
            'Vanaf 2027 werkt het als een declaratie: je krijgt je echte, efficiënte kosten terug plus een vooraf vastgesteld rendement. Elk jaar worden de tarieven bijgesteld van schatting naar werkelijkheid. De reden: sturen op gemiddelden liet te weinig ruimte voor de investeringen die de energietransitie vraagt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'invest',
          title: 'Waarom tarieven stijgen',
          teach: [
            'Netbeheerders investeren meer dan ooit, in zwaardere kabels en stations voor zonnepanelen, warmtepompen en laadpalen. In 2024 was dat ruim €8 miljard. Naar verwachting is het richting 2040 zo’n €15 miljard per jaar.\n\nOver alle jaren tot 2040 samen lopen de schattingen uiteen van zo’n €195 tot €235 miljard, afhankelijk van de aannames.',
            'Dat geld betalen klanten niet in één keer. De netbeheerder leent het en verdient het over tientallen jaren terug via de tarieven, als afschrijving en rendement.\n\nIn november 2026 stelde de ACM de tarieven voor 2027 vast. Een gemiddeld huishouden betaalt dan zo’n €89 per jaar meer voor het transport van stroom.',
          ],
          why: [
            'Elke warmtepomp en laadpaal vraagt meer stroom, en meer stroom per kabel betekent zwaardere kabels en stations. Dat is graafwerk en materiaal, dus de kosten per jaar stijgen mee.',
            'Een kabel gaat tientallen jaren mee, dus de kosten spreid je over de jaren dat hij dient. De netbeheerder leent het geld en betaalt het terug uit de tarieven, die daarom jaar na jaar iets hoger zijn.',
          ],
          simpler: [
            'Netbeheerders vervangen en verzwaren kabels en stations zoals een stad die alle wegen breder maakt. In 2024 was dat ruim €8 miljard. Richting 2040 gaat het om zo’n €15 miljard per jaar. Over alle jaren tot 2040 samen schat men zo’n €195 tot €235 miljard, afhankelijk van de aannames.',
            'Zoals bij een hypotheek leent de netbeheerder het geld nu en betaalt hij het over tientallen jaren terug via de tarieven, als afschrijving en rendement. Klanten betalen dus niet in één keer. In november 2026 stelde de ACM de tarieven voor 2027 vast: een gemiddeld huishouden betaalt zo’n €89 per jaar meer voor transport.',
          ],
          ask: ['r2'],
        },
        {
          id: 'efficiency',
          title: 'Hoe de ACM efficiëntie bewaakt',
          teach: [
            'Krijgt een netbeheerder zijn werkelijke kosten terug, dan moet iemand letten op onnodig hoge kosten. Dat doet de ACM. Ze toetst de bedrijfsvoeringsprocessen en volgt de kosten, ze kan een verbeterplan eisen, en ze vergoedt geen kosten die ze evident inefficiënt vindt.\n\nOok de investeringsplannen gaat ze inhoudelijker toetsen.',
            'De nieuwe methode kwam er na een akkoord tussen netbeheerders, netgebruikers en de ACM. Partijen spraken af niet naar de rechter te stappen over de methode, op één punt na: de afschrijving van het bestaande net.\n\nDaarnaast brengen de Staat en de aandeelhouders extra kapitaal in, zodat de investeringen betaald kunnen worden.',
          ],
          why: [
            'Als kosten worden terugbetaald, is er geen eigen prikkel meer om te besparen: elke euro die je uitgeeft komt terug. Daarom neemt de ACM die rol over met controle op of de kosten redelijk zijn.',
            'Een lening krijg je alleen als de uitlener erop vertrouwt dat het terugbetaald wordt. Een methode waar partijen het over eens zijn, geeft die zekerheid, en extra kapitaal van de Staat vult aan wat leningen niet dekken.',
          ],
          simpler: [
            'Wie zijn kosten vergoed krijgt, heeft een controleur nodig, zoals bij een declaratie. Dat is de ACM: ze toetst de bedrijfsvoering, volgt de kosten, kan een verbeterplan eisen en vergoedt geen kosten die ze evident inefficiënt vindt. Ook de investeringsplannen gaat ze inhoudelijker toetsen.',
            'Er kwam een akkoord tussen netbeheerders, netgebruikers en de ACM: niemand stapt naar de rechter over de nieuwe methode, behalve over de afschrijving van het bestaande net. Ook brengen de Staat en de aandeelhouders extra geld in, zodat er gebouwd kan worden.',
          ],
          ask: ['r3'],
        },
        {
          id: 'saving',
          title: 'Wat een besparing waard is',
          teach: [
            'Voor een verbeterproject telt dit bij elke businesscase. Bij kostengebaseerde regulering gaat een besparing niet naar beleggers. Via de jaarlijkse correctie komt ze bij de klanten terecht, als lagere tarieven of meer werk voor hetzelfde geld.',
            'Besparen blijft toch zinvol. De netbeheerder wint capaciteit: dezelfde mensen kunnen meer aansluiten en verzwaren terwijl de wachtrij groeit. En kosten ruim boven de sector roepen vragen op bij de ACM.\n\nEen typische valkuil: een besparing presenteren als winst. Een scherpe vraag: “Hoe telt deze besparing mee in de regulering, en zou de ACM haar sowieso verwachten?” Experts discussiëren ook of de nieuwe methode genoeg druk op de kosten houdt.',
          ],
          example: {
            kind: 'faded',
            text: 'De kosten per klant van een netbeheerder liggen 4% boven het sectorgemiddelde. Een Lean-programma, een aanpak om verspilling uit het werk te halen, zou zijn bedrijfskosten van €600 miljoen per jaar met 5% verlagen: ongeveer €30 miljoen per jaar. De directie vraagt of dat “geld oplevert”.',
            ask: 'Hoe antwoord je de directie, en adviseer je door te gaan?',
            reveal: 'Bij de kostengebaseerde methode vanaf 2027 blijft de besparing geen winst: via de jaarlijkse correctie gaat ze als lagere tarieven naar de klanten. De netbeheerder gaat van 4% boven het sectorgemiddelde naar net eronder.\n\nToch loont het. Kosten ruim boven de sector roepen vragen van de ACM op en misschien een verbeterplan, en kosten die evident inefficiënt zijn, worden niet vergoed. Het sterkste argument is capaciteit: dezelfde mensen kunnen meer aansluiten en verzwaren. Vraag de afdeling regulering hoe de ACM ernaar zal kijken.',
          },
          why: [
            'Een tarief volgt de werkelijke kosten, dus lagere kosten betekenen een lager tarief. Het voordeel gaat naar de klanten en niet naar de eigenaar, omdat de ACM het bij de volgende afrekening corrigeert.',
            'Wat een besparing wel oplevert, is tijd: dezelfde monteurs kunnen meer werk doen terwijl de vraag groeit. Ook valt een netbeheerder met hogere kosten dan de rest op bij de ACM, omdat die kosten vergelijkt.',
          ],
          simpler: [
            'Denk aan een gezamenlijke spaarpot: bij kostengebaseerde regulering gaat een besparing niet naar beleggers maar via de jaarlijkse correctie naar de klanten, als lagere tarieven of meer werk voor hetzelfde geld. Houd dat voor ogen bij elke businesscase.',
            'Besparen heeft toch zin, zoals een team dat sneller werkt: dezelfde mensen kunnen meer aansluiten en verzwaren terwijl de wachtrij groeit, en kosten ruim boven de sector roepen vragen op bij de ACM. De valkuil is een besparing als winst presenteren. Vraag: hoe telt deze besparing mee in de regulering?',
          ],
          ask: ['r4', 'r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Een besparing is bij ons geen winst. Het is meer net voor hetzelfde geld, en op termijn een lager tarief.”',
      recall: [
        {
          q: 'De toezichthouder bepaalt hoeveel geld een regionale netbeheerder bij zijn klanten mag ophalen. Welke kosten horen daarin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De monteurs en het dagelijkse werk', 'De stroom die klanten bij hun leverancier kopen', 'De winst die de leverancier op stroom maakt', 'De waarde die kabels en stations elk jaar verliezen', 'Een redelijke vergoeding voor het geld dat in het net zit'],
          answers: ['De monteurs en het dagelijkse werk', 'De waarde die kabels en stations elk jaar verliezen', 'Een redelijke vergoeding voor het geld dat in het net zit'],
          why: 'Het gaat om wat het net zelf kost: mensen, slijtage van kabels en stations, en een vergoeding voor wie er geld in steekt. Zonder dat laatste kan de netbeheerder niet lenen om te bouwen. Stroom koop je bij je leverancier. Dat is een andere rekening, ook al komt die vaak in dezelfde envelop.',
        },
        {
          q: 'De toezichthouder ACM bepaalt hoeveel geld een regionale netbeheerder via zijn tarieven mag ophalen. Waar baseert ze dat bedrag vanaf 2027 op?',
          options: [
            'Op de gemiddelde kosten van de sector, vast voor de hele periode',
            'Op zijn eigen efficiënte kosten, die ze jaarlijks bijstelt',
            'Op de tarieven uit zijn eigen begroting, achteraf niet bijgesteld',
            'Op wat hij werkelijk uitgeeft, ook als dat onnodig veel is',
          ],
          answer: 'Op zijn eigen efficiënte kosten, die ze jaarlijks bijstelt',
          why: 'Tot en met 2026 telde het gemiddelde van de sector: wie goedkoper werkte, hield het verschil. Dat gaf te weinig ruimte voor alle verzwaringen. Nu krijgt hij zijn werkelijke kosten vergoed, elk jaar bijgesteld. Maar kosten die de ACM duidelijk inefficiënt vindt, vergoedt ze niet.',
        },
        {
          q: 'Een huishouden vraagt waarom zijn nettarief stijgt terwijl het niet meer stroom gebruikt. Wat is de belangrijkste reden?',
          options: [
            'Er komen veel kabels en stations bij, en klanten betalen die mee',
            'Er vallen klanten weg, en de rest betaalt samen hun deel',
            'Stroom is duurder geworden, en de netbeheerder rekent dat door',
            'Er wordt meer stroom verspild, en klanten betalen dat verlies',
          ],
          answer: 'Er komen veel kabels en stations bij, en klanten betalen die mee',
          why: 'Netbeheerders investeren meer dan ooit voor de energietransitie, en dat geld komt over tientallen jaren via de nettarieven terug. De prijs van de stroom zelf betaal je aan je leverancier: dat is een ander deel van je kosten.',
        },
        {
          q: 'Eén netbeheerder werkt veel duurder dan de andere. Vanaf 2027 krijgt een netbeheerder zijn echte kosten vergoed, als die verstandig zijn. Wat kan de toezichthouder, de ACM, met deze dure netbeheerder doen?',
          options: [
            'Nagaan hoe hij werkt, een verbeterplan eisen en onnodige kosten niet vergoeden',
            'Hem het gemiddelde van de netbeheerders vergoeden, wat zijn kosten ook zijn',
            'Het bedrag voor de hele groep netbeheerders met een vast percentage verlagen',
            'Weinig, want met deze regels krijgt hij zijn echte kosten hoe dan ook terug',
          ],
          answer: 'Nagaan hoe hij werkt, een verbeterplan eisen en onnodige kosten niet vergoeden',
          why: '“Echte kosten” betekent niet: elke rekening. De ACM kijkt of de kosten verstandig zijn, en verspilling hoeven klanten niet te betalen. Terug naar het gemiddelde zou de oude methode zijn, waarbij netbeheerders met elkaar werden vergeleken. En de hele groep korten straft ook wie wél zuinig werkt.',
        },
        {
          q: 'Een netbeheerder bespaart structureel op zijn kosten. Waar komt dat op termijn vooral terecht?',
          options: [
            'Bij de klanten, via lagere tarieven',
            'Bij beleggers, als hoger dividend',
            'Bij TenneT, als extra budget voor 380 kV',
            'Bij de ACM, als extra geld voor het toezicht op de tarieven',
          ],
          answer: 'Bij de klanten, via lagere tarieven',
          why: 'Bij kostengebaseerde regulering stelt de ACM de tarieven elk jaar bij naar de werkelijke kosten, en de aandeelhouders zijn publieke partijen.',
        },
        {
          q: 'Wat een netbeheerder bespaart, gaat op termijn naar zijn klanten. Zijn kosten liggen rond het gemiddelde van de sector, en zijn wachtrij groeit. Wat is voor hemzelf het beste argument voor een Lean-programma?',
          kind: 'best',
          options: [
            'Zijn mensen kunnen straks meer aansluiten',
            'Zijn klanten betalen straks minder',
            'Zijn kosten vallen de ACM minder op',
            'Zijn aandeelhouders lopen minder risico',
          ],
          answer: 'Zijn mensen kunnen straks meer aansluiten',
          close: 'Zijn klanten betalen straks minder',
          why: 'Zijn grootste probleem is de wachtrij, en die wordt korter als dezelfde mensen meer werk aankunnen. Minder betalen klopt ook, en is het beste argument in een gesprek met klanten. Opvallen bij de ACM speelt vooral als je kosten ruim boven de sector liggen, en dat is hier niet zo.',
        },
      ],
      practice: [
        {
          q: 'Op je rekening staat een bedrag voor de netbeheerder: het nettarief. Hoe komt dat tot stand, en hoe wordt het daarna gecontroleerd? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De toezichthouder legt voor vijf jaar vast hoe er gerekend wordt',
            'Voor het komende jaar wordt het tarief berekend, met geschatte kosten',
            'In dat jaar geeft de netbeheerder echt geld uit',
            'Het verschil tussen schatting en echte kosten wordt verrekend',
          ],
          why: 'Het methodebesluit komt eerst en geldt voor vijf jaar. Het tarief van elk jaar wordt vooraf vastgesteld op schattingen; zodra de kosten bekend zijn, wordt het bijgesteld naar de werkelijke efficiënte kosten.',
        },
      ],
      situation: {
        scene: 'Je presenteert bij Enexis de businesscase van een verbeterprogramma. Een controller zegt: “Leuk, maar besparingen gaan toch naar de klant. Waarom zouden we dit doen?”',
        ask: 'Wat antwoord je?',
        model: 'Klopt, het gaat naar de klant via lagere tarieven, en vanaf 2027 sneller dan vroeger, omdat de ACM de werkelijke efficiënte kosten vergoedt. Dat is de bedoeling van een gereguleerd monopolie. Wat we winnen is capaciteit, met dezelfde mensen meer aansluiten en verzwaren terwijl de wachtrij groeit, en een kostenniveau waar de ACM geen vragen over stelt. Kunnen we de businesscase ook uitdrukken in extra aansluitingen per jaar?',
        rubric: [
          'Erkent hoe de regulering besparingen naar de klant brengt',
          'Noemt de efficiëntietoets van de ACM als reden om te handelen',
          'Herformuleert de waarde als capaciteit voor aansluiten en verzwaren',
        ],
      },
      sayIt: 'Leg een vriend in 60 seconden uit waarom zijn nettarief stijgt terwijl hij niet meer stroom gebruikt.',
      terms: [
        { term: 'Toegestane inkomsten', def: 'Het bedrag dat een netbeheerder volgens de ACM via de tarieven mag ophalen: de efficiënte kosten plus een redelijk rendement.' },
        { term: 'Methodebesluit', def: 'Het besluit van de ACM dat voor een reguleringsperiode vastlegt hoe de toegestane inkomsten worden berekend.' },
        { term: 'Reguleringsperiode', def: 'De periode waarvoor een methodebesluit geldt, voor de regionale netbeheerders vijf jaar.' },
        { term: 'Maatstafconcurrentie', def: 'Regulering waarbij netbeheerders met elkaar worden vergeleken: wie goedkoper werkt dan het gemiddelde houdt het verschil; de methode van de ACM tot en met 2026.' },
        { term: 'Kostengebaseerde regulering', def: 'Regulering waarbij de netbeheerder zijn werkelijke efficiënte kosten plus een vooraf vastgesteld rendement terugkrijgt; de methode van de ACM vanaf 2027.' },
        { term: 'Nettarief', def: 'Wat een klant de netbeheerder betaalt voor aansluiting en transport, los van de energierekening van de leverancier.' },
      ],
    },
    {
      id: 'eng.gridbasics.congestion',
      gist: 'Netcongestie is overbelasting op piekmomenten; bouwen duurt jaren, dus het bestaande net moet beter benut worden, bijvoorbeeld met flexibiliteit.',
      film: 'eng.gridbasics.congestion',
      title: 'Netcongestie',
      pre: [
        {
          q: 'Een onderstation is officieel “congestiegebied”. Hoeveel uur per jaar is het meestal echt overbelast?',
          options: ['Ongeveer het hele jaar, dag en nacht', 'Vaak tientallen tot een paar honderd uur', 'Ongeveer de helft van het jaar, in de zomer', 'Bijna geen uur: het station is op papier overbelast'],
          answer: 'Vaak tientallen tot een paar honderd uur',
          why: 'Het net zit vol op de drukste momenten, zoals een koude avond of een zonnige middag. De rest van het jaar is er ruimte. Daarom helpt het al veel als klanten alleen op die uren minder vragen.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat netcongestie is',
          teach: [
            'Netcongestie betekent dat op piekmomenten de vraag naar transportcapaciteit groter is dan wat een deel van het net, een kabel, transformator of onderstation, veilig kan dragen.\n\nDat kan aan de afnamekant zijn, bijvoorbeeld een bedrijventerrein dat meer vermogen wil, of aan de invoedingskant (feed-in), bijvoorbeeld zonneparken in een landelijk gebied die stroom het net op duwen. Grote delen van Nederland zitten inmiddels vol voor een van beide of allebei.',
          ],
          why: [
            'Een kabel of transformator mag maar een bepaalde stroom dragen, anders wordt hij te warm. Vragen alle klanten op één moment samen meer, dan is er congestie. Dat geldt ook voor stroom die het net op wordt gedrukt.',
          ],
          simpler: [
            'Netcongestie is een file: op piekmomenten willen er meer auto’s langs dan de weg aankan. De weg is de transportcapaciteit: hoeveel stroom een kabel, transformator of onderstation veilig kan doorlaten. Stroom staat niet stil in de file, maar het net raakt overbelast. Dat kan bij afname, zoals een bedrijventerrein, of invoeding, zoals zonneparken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'waiting',
          title: 'Wie er moet wachten',
          teach: [
            'In congestiegebieden komen nieuwe grootverbruikers (aansluitingen boven 3 × 80 A, zo’n 55 kVA: een supermarkt, een fabriek, een laadplein) en bestaande die meer capaciteit willen op een wachtrij (waiting list). Duizenden bedrijven wachten.\n\nVoor kleine aansluitingen, zoals woningen en winkels, werd capaciteit apart gehouden; sinds juli 2026 vallen ook zij onder dezelfde voorrangsregels, dus in sommige regio’s kunnen ook zij moeten wachten. De openbare capaciteitskaart laat zien waar nog ruimte is en waar niet.',
          ],
          why: [
            'Elke nieuwe aansluiting zet de piek verder boven de grens als het net al vol zit. De netbeheerder kan dus niet iedereen tegelijk aansluiten; wie niet kan, komt op de wachtrij en volgt als er ruimte vrijkomt.',
          ],
          simpler: [
            'Grote aansluitingen, zoals een supermarkt, fabriek of laadplein, komen bij een vol net op een wachtrij, zoals bij een druk restaurant zonder vrije tafels. Sinds juli 2026 gelden dezelfde regels voor kleine aansluitingen, dus ook huishoudens kunnen op sommige plekken moeten wachten. De capaciteitskaart toont waar nog ruimte is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'slow',
          title: 'Waarom bouwen jaren duurt',
          teach: [
            'Het net verzwaren kost jaren: een nieuw onderstation duurt vaak 5 tot 10 jaar, met vergunningen, grond en ruimte voor kabels onder de straat. MS-verzwaring gaat sneller, maar ook dat is maanden tot jaren. Monteurs, transformatoren en ruimte in de grond zijn allemaal schaars.\n\nAlleen bouwen lost netcongestie dit decennium dus niet op; het bestaande net moet beter benut worden.',
          ],
          why: [
            'Een station bouwen vraagt grond, vergunning en ruimte in de grond voor kabels, en elk daarvan duurt al lang. Omdat alle netbeheerders tegelijk bouwen, is er een tekort aan monteurs en transformatoren.',
          ],
          simpler: [
            'Het net uitbreiden is als een weg verbreden: je hebt vergunningen, grond en ruimte onder de straat nodig, en mensen en materiaal zijn schaars. Een nieuw onderstation duurt vaak 5 tot 10 jaar. MS-verzwaring, het middenspanningsnet sterker maken met bijvoorbeeld dikkere kabels, gaat sneller maar duurt nog maanden tot jaren. Alleen bouwen lost het dit decennium dus niet op.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hours',
          title: 'Maar een paar uur vol',
          teach: [
            'Een station met netcongestie zit zelden het hele jaar vol. Zet de 8.760 uur van een jaar van hoge naar lage belasting, en het deel boven de grens van het station is meestal maar tientallen tot een paar honderd uur.\n\nDaarom is de scherpe vraag bij elk vol station: hoeveel uur per jaar zit het echt boven zijn grens, en hoeveel erboven?',
          ],
          example: {
            kind: 'worked',
            text: 'Een bedrijventerrein hangt aan een onderstation van 30 MVA. De piekbelasting is 29 MVA, en drie bedrijven willen samen 6 MVA extra. Het antwoord: een wachtrij tot het nieuwe onderstation klaar is, over zo’n 7 jaar.\n\nDe netbeheerder kijkt beter: de belasting zit maar 180 uur per jaar boven de 24 MVA, zo’n 2% van de tijd. Een koelhuis verschuift tegen een vergoeding 4 MVA koeling weg uit die uren, en één bedrijf accepteert een contract zonder capaciteit op de piekuren. Twee van de drie kunnen binnen een jaar aansluiten.',
          },
          film: true,
          why: [
            'Een net moet de hoogste piek dragen, maar die piek duurt kort en de rest van het jaar is de belasting lager. Zo kan een station maar een paar honderd uur vol zitten en duizenden uren ruimte over hebben.',
          ],
          simpler: [
            'Een station zit zelden het hele jaar vol, zoals een snelweg die alleen in de spits vastzit. Van de 8.760 uur in een jaar zit het meestal maar tientallen tot een paar honderd uur boven zijn grens. Die grens, in MVA, is wat het station veilig aankan. Vraag dus: hoeveel uur zit het echt boven die grens?',
          ],
          ask: ['r0'],
        },
        {
          id: 'flex',
          title: 'Betalen om de piek te verschuiven',
          teach: [
            'Congestiemanagement betekent dat klanten betaald of gecontracteerd worden om op piekmomenten minder af te nemen of minder in te voeden. Netbeheerders kopen die flexibiliteit vaak in via GOPACS, het gezamenlijke platform van de Nederlandse netbeheerders waar zij verzoeken plaatsen en bedrijven aanbieden om te schuiven.\n\nEen flexibel contract geeft een klant capaciteit behalve op de piekuren, of voor een vast deel van het jaar, meestal tegen een lager tarief. Omdat congestie meestal maar een paar honderd uur per jaar speelt, levert een beetje flexibiliteit veel ruimte op.',
          ],
          why: [
            'Duurt de piek maar een paar honderd uur, dan hoef je alleen dat stuk te verschuiven om onder de grens te blijven. Bouwen voor een paar uur per jaar is duurder, dus betaalt de netbeheerder klanten om te verplaatsen.',
          ],
          simpler: [
            'Zoals bij spitsmijden: je krijgt een vergoeding als je buiten de spits reist. Zo betaalt een netbeheerder klanten om in de piek minder af te nemen of in te voeden. Vaak via GOPACS, het platform waar verzoeken en aanbiedingen om te schuiven samenkomen. Omdat congestie maar een paar honderd uur per jaar speelt, geeft een beetje flexibiliteit veel ruimte.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'first',
          title: 'Wie schaarse capaciteit eerst krijgt',
          teach: [
            'Waar experts over discussiëren: wie de schaarse capaciteit het eerst krijgt. Sinds 2024 mogen netbeheerders van de ACM maatschappelijke projecten voorrang geven, in plaats van wie het eerst komt: eerst projecten die congestie verlichten, dan veiligheid (zoals ziekenhuizen), dan basisbehoeften (zoals wonen en onderwijs). De rechter vernietigde dat eerste kader in maart 2025; het nieuwe houdt dezelfde volgorde en geldt sinds juli 2026 ook voor kleine aansluitingen. Wie verderop staat, wacht langer.',
          ],
          why: [
            'Is ruimte schaars, dan moet je kiezen wie hem krijgt, en wie het eerst komt negeert waarvoor de ruimte dient. Voorrang voor projecten die congestie verlichten maakt ruimte vrij, daarna volgt wat de maatschappij het hardst nodig heeft.',
          ],
          simpler: [
            'Bij een drukke afrit gaat de ambulance voor. Zo mogen netbeheerders van de ACM sinds 2024 maatschappelijke projecten voorrang geven: eerst projecten die congestie verlichten, dan veiligheid, dan wonen en onderwijs. De rechter vernietigde het eerste kader in maart 2025; het nieuwe houdt die volgorde en geldt ook voor kleine aansluitingen. Wie verderop staat, wacht langer.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Het station zit maar 200 uur per jaar vol. Vind klanten die in die uren willen schuiven (flex) en we kunnen mensen erop laten.”',
      recall: [
        {
          q: 'Een onderstation staat op de lijst van volle stations. Het zit 150 uur per jaar boven zijn grens. Een ondernemer vraagt wat “vol” hier betekent. Wat zeg je?',
          options: [
            'Het zit het grootste deel van het jaar boven de grens',
            'Het zit minder dan 2% van het jaar boven de grens',
            'Het is niet echt vol, want 150 uur is te weinig',
            'Het is veilig, want zo’n korte overbelasting kan geen kwaad',
          ],
          answer: 'Het zit minder dan 2% van het jaar boven de grens',
          why: 'In 150 uur zit de belasting boven de grens, iets minder dan 2% van de 8.760 uur van een jaar. Congestie gaat over de piekmomenten; in de meeste andere uren is er nog ruimte.',
        },
        {
          q: 'Een tomatenkweker wil uitbreiden en heeft daarvoor een veel zwaardere aansluiting nodig. In zijn streek is het stroomnet vol. Hij vraagt de aansluiting aan bij de netbeheerder. Wat gebeurt er waarschijnlijk?',
          options: [
            'Hij krijgt hem binnen een paar weken, want voor uitbreidingen blijft ruimte vrij',
            'Hij wordt voorgoed afgewezen, want grote klanten mogen daar niet meer aanvragen',
            'Hij krijgt hem meteen, als hij de extra kabel zelf betaalt',
            'Hij komt op een wachtlijst, tot er ruimte vrijkomt op het net',
          ],
          answer: 'Hij komt op een wachtlijst, tot er ruimte vrijkomt op het net',
          why: 'Een eigen kabel helpt niet: het knelt verderop, in het station dat de hele streek voedt. Nieuwe grote klanten en klanten die meer willen, wachten daarom tot daar ruimte is, door bouwen of doordat anderen minder gebruiken. Voorgoed nee is het niet. Vraag dus vroeg aan, want dan sta je eerder in de rij.',
        },
        {
          q: 'Een waterzuivering stemt ermee in het pompen uit te stellen tot na de avondpiek, tegen een vergoeding van de netbeheerder. Welke maatregel is dit?',
          options: [
            'Congestiemanagement: een klant wordt betaald om de piek te mijden',
            'Netverzwaring: de netbeheerder bouwt extra capaciteit bij het station',
            'Een wachtrij: de aanvraag wordt uitgesteld tot er capaciteit is',
            'Maatschappelijk prioriteren: projecten met een publiek doel gaan voor',
          ],
          answer: 'Congestiemanagement: een klant wordt betaald om de piek te mijden',
          why: 'De installatie wordt betaald om haar gebruik uit de piek te halen, zodat er capaciteit vrijkomt op het bestaande net op het moment dat het vol zit. Verzwaren bouwt nieuwe capaciteit, een wachtrij stelt een aanvraag uit en prioriteren zet projecten in een volgorde.',
        },
        {
          q: 'Een transformatorstation is ongeveer 120 uur per jaar te zwaar belast. Een koelhuis tekent een contract om zijn verbruik op drukke uren te verlagen. Waarom kan dat al genoeg zijn?',
          options: [
            'Het koelhuis verbruikt dan over het hele jaar veel minder',
            'Het station mag dan meer stroom doorlaten dan eerst',
            'Het verbruik daalt net in de uren dat het te veel is',
            'De netbeheerder bouwt dan snel een tweede station',
          ],
          answer: 'Het verbruik daalt net in de uren dat het te veel is',
          why: 'Een jaar heeft ruim 8.700 uur, en in bijna al die uren is er ruimte. Schuift het koelhuis op de drukke uren zijn koeling op, dan blijft het station onder zijn grens. De rest van het jaar draait het gewoon door. Zo’n afspraak heet een capaciteitsbeperkingscontract. Een nieuw station bouwen duurt jaren.',
        },
        {
          q: 'In een landelijk gebied delen een windpark en een nieuw laadplein een onderstation. Vink elke situatie aan die netcongestie is.',
          kind: 'all',
          options: ['Op een winderige nacht wil het windpark meer invoeden dan de kabel veilig kan dragen', 'Het onderstation is op het drukste moment van het jaar voor zo’n 60% belast', 'Een wijk valt een uur zonder stroom na een kabelfout', 'De netfrequentie wijkt een paar minuten licht af van 50 Hz', 'In de avondpiek wil het laadplein meer vermogen dan het onderstation veilig kan dragen'],
          answers: ['Op een winderige nacht wil het windpark meer invoeden dan de kabel veilig kan dragen', 'In de avondpiek wil het laadplein meer vermogen dan het onderstation veilig kan dragen'],
          why: 'Congestie is een vraag boven wat een deel van het net op piekmomenten veilig kan dragen, aan de invoedingskant (het windpark) of de afnamekant (het laadplein). Een station met 60% belasting heeft ruimte, een stroomstoring na een fout of een afwijkende frequentie is een ander probleem dan vraag boven wat het net kan dragen.',
        },
        {
          q: 'Een bedrijventerrein krijgt niet genoeg stroom. Een wethouder wil daarom binnen twee jaar een nieuw onderstation. Wat is het meest realistische antwoord?',
          options: [
            'Waarschijnlijk niet: meestal duurt dat 5 tot 10 jaar',
            'Dat kan als er meer monteurs worden aangenomen',
            'Dat kan als de gemeente snel de vergunningen geeft',
            'Dat kan als de transformator vroeg wordt besteld',
          ],
          answer: 'Waarschijnlijk niet: meestal duurt dat 5 tot 10 jaar',
          why: 'Er zijn vergunningen nodig, grond en ruimte voor kabels onder de straat. Dat duurt samen vaak 5 tot 10 jaar. Monteurs en transformatoren zijn ook schaars. Los je er één op, dan wacht je nog op de rest.',
        },
        {
          q: 'Een nieuwbouwwijk en een datacenter vragen op dezelfde dag schaarse capaciteit aan in een gebied met maatschappelijk prioriteren. Wat bepaalt wie het eerst wordt geholpen?',
          options: [
            'De grootte van de aansluiting, waarbij de kleinste aanvraag eerst komt',
            'Of het project congestie verlicht, veiligheid dient of basisbehoeften dekt',
            'De prijs die een aanvrager voor de capaciteit wil betalen',
            'De datum van de aanvraag, want wie het eerst komt, het eerst maalt blijft de regel',
          ],
          answer: 'Of het project congestie verlicht, veiligheid dient of basisbehoeften dekt',
          why: 'Bij maatschappelijk prioriteren volgt de volgorde wat het project doet: eerst projecten die congestie verlichten, dan veiligheid, dan basisbehoeften zoals wonen. Grootte, prijs en datum van aanvraag beslissen het niet; wie het eerst komt, het eerst maalt geldt als standaard zonder prioritering.',
        },
      ],
      practice: [
        {
          q: 'Een onderstation zit in de drukke uren vol en de netbeheerder zoekt een oplossing. Welke uitleg hoort bij welk woord?',
          kind: 'match',
          pairs: [
            ['Congestiemanagement', 'Klanten geld bieden om op de piek minder af te nemen of in te voeden'],
            ['GOPACS', 'Het gezamenlijke platform van de netbeheerders waar bedrijven aanbieden om te schuiven'],
            ['Flexibel contract', 'Capaciteit behalve op piekuren, meestal tegen een lager tarief'],
          ],
          why: 'Met congestiemanagement koopt de netbeheerder ruimte op de drukke uren, en GOPACS is de plek waar dat gebeurt. Bij een flexibel contract hoeft hij niets te kopen: de klant heeft vooraf afgesproken dat hij op die uren minder of niets krijgt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om de wachtrij voor zakelijke aansluitingen korter te maken. Een manager zegt: “Er kan niks tot het nieuwe onderstation er staat.”',
        ask: 'Wat vraag je?',
        model: 'Hoeveel uur per jaar zit het onderstation echt boven zijn grens, en hoeveel erboven? Als het om een paar honderd uur gaat: staan er klanten op de wachtrij die een tijdsgebonden of flexibel contract zouden accepteren, of zijn er bestaande klanten die tegen een vergoeding kunnen schuiven? Kunnen we het belastingprofiel en de wachtrij naast elkaar leggen?',
        rubric: [
          'Vraagt hoeveel uur en hoeveel het station overbelast is',
          'Stelt flexibele contracten of congestiemanagement voor',
          'Koppelt het belastingprofiel aan de wachtrij',
        ],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit waarom hij nu geen grotere aansluiting kan krijgen, en welke opties er wel zijn.',
      terms: [
        { term: 'Netcongestie', def: 'Overbelasting op piekmomenten: een kabel, transformator of station moet meer stroom vervoeren dan hij veilig kan dragen.' },
        { term: 'Grootverbruiker', def: 'Een klant met een aansluiting boven 3 × 80 A; in congestiegebieden wachten die op capaciteit.' },
        { term: 'Capaciteitskaart', def: 'Openbare kaart van de netbeheerders die laat zien waar het net nog ruimte heeft om stroom af te nemen en om stroom in te voeden.' },
        { term: 'Congestiemanagement', def: 'Klanten betalen of contracteren om op piekmomenten minder af te nemen of in te voeden (dat heet flex), zodat er meer klanten op een vol net passen.' },
        { term: 'GOPACS', def: 'Het gezamenlijke platform van de Nederlandse netbeheerders om flex tegen congestie in te kopen, vooral als redispatch: een bedrijf gaat op een afgesproken moment minder afnemen of produceren, en een ander juist meer.' },
        { term: 'Flexibel contract', def: 'Een aansluitcontract met capaciteit behalve op piekuren of voor een vast deel van het jaar, in ruil voor een lager tarief. Het bedrijf is dus flexibel in wanneer het stroom mag gebruiken.' },
      ],
    },
    {
      id: 'eng.gridbasics.scarcity',
      gist: 'Transportschaarste is een verwacht tekort: huidige piek plus toegezegde capaciteit en groei is groter dan de capaciteit; congestie is overbelasting nu.',
      title: 'Transportschaarste, de capaciteitskaart en de wachtrij',
      pre: [
        {
          q: 'Een gebied is rood op de capaciteitskaart, maar de kabels zijn vandaag nergens overbelast. Hoe kan dat?',
          options: ['De kaart loopt meestal een paar jaar achter', 'Rood betekent dat er ergens een storing is', 'De kaart toont de invoeding van zonneparken, niet het gebruik', 'Rood telt ook capaciteit die al is toegezegd'],
          answer: 'Rood telt ook capaciteit die al is toegezegd',
          why: 'Rood betekent transportschaarste: de verwachte piek, inclusief capaciteit die al aan nieuwe klanten is beloofd, is groter dan wat het net kan.',
        },
      ],
      parts: [
        {
          id: 'future',
          title: 'Overbelast nu, tekort straks',
          teach: [
            'Twee woorden lopen in gesprekken vaak door elkaar. Netcongestie in strikte zin is overbelasting nu: op piekmomenten vraagt het net meer dan een kabel of station veilig kan dragen. Transportschaarste (transport scarcity) is een verwachting: vandaag is er misschien ruimte, maar de netbeheerder verwacht dat het straks tekortkomt.',
            'Hoe rekent hij dat uit? Die toekomstige piek is de huidige piek, plus de capaciteit die al aan nieuwe klanten is toegezegd (ook als die nog bouwen), plus de natuurlijke groei bij bestaande klanten. Denk aan een restaurant: vanavond zitten er maar weinig gasten, maar alle tafels zijn al gereserveerd.\n\nWat in het nieuws “netcongestie” heet, is meestal transportschaarste.',
          ],
          why: [
            'Een net moet niet alleen vandaag veilig zijn, maar ook straks. Toegezegde aansluitingen gaan ruimte gebruiken en bouwen duurt jaren, dus kijkt de netbeheerder naar wat er komt en niet alleen naar nu.',
            'Een toegezegde aansluiting is een recht om de capaciteit te gebruiken, ook als de klant er nog niet is. Net als in het restaurant moet de netbeheerder dus rekenen met volle bezetting, niet met de lege tafels van vanavond.',
          ],
          simpler: [
            'Netcongestie is een file die er nu staat. Transportschaarste is een hotel dat vanavond nog leeg is maar al helemaal geboekt: vandaag is er ruimte, maar de netbeheerder verwacht dat het straks tekortkomt.',
            'Zo telt de netbeheerder het uit: de huidige piek, plus de capaciteit die al aan nieuwe klanten is toegezegd, ook als die nog bouwen, plus de groei bij bestaande klanten. Net als bij het hotel tellen de boekingen mee, niet de gasten van vanavond. Wat in het nieuws netcongestie heet, is meestal transportschaarste.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'map',
          title: 'Wat rood op de kaart betekent',
          teach: [
            'De capaciteitskaart (capacity map) is een openbare kaart van de netbeheerders. Hij laat per gebied zien of er nog ruimte is, apart voor afname (stroom van het net halen) en voor invoeding (stroom op het net zetten). Een gebied kan dus rood zijn voor afname en groen voor invoeding.',
            'Rood betekent transportschaarste: er komen geen nieuwe of zwaardere aansluitingen bij waarvan de capaciteit altijd beschikbaar is (vast transport), en aanvragen komen op een wachtrij. Rood is geen storing, en de kabels hoeven vandaag niet vol te zitten: het gaat om de verwachte piek. Tussenkleuren geven beperkte ruimte of een lopend onderzoek aan.\n\nDe kaart kijkt per station of gebied. Een rood gebied kan straten bevatten waar het lokale net nog ruimte heeft, en andersom.',
          ],
          why: [
            'Afname en invoeding belasten het net op eigen momenten: afname op winteravonden, invoeding op zonnige middagen. Daarom heeft elke richting een eigen grens en een eigen kleur.',
            'Rood komt uit een berekening van de verwachte piek, niet uit een meting van vandaag. Het station heeft nu misschien ruimte, maar toegezegde en verwachte vraag past er straks niet meer bij. De grens zit bij het station.',
          ],
          simpler: [
            'Een weerkaart voor het net: de capaciteitskaart laat per gebied zien of er nog ruimte is, apart voor afname (stroom halen) en invoeding (stroom terugzetten). Zo kan een gebied rood zijn voor afname en groen voor invoeding. Het is een openbare kaart van de netbeheerders.',
            'Rood is een volle agenda, geen kapotte lamp: de agenda is volgeboekt terwijl er vandaag nog tijd is. Rood betekent dat er geen nieuwe of zwaardere aansluitingen met altijd beschikbare capaciteit bij komen en dat aanvragen op de wachtrij gaan. De kabels hoeven vandaag niet vol te zitten; het gaat om de verwachte piek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'study',
          title: 'Eerst onderzoek, dan de wachtrij',
          teach: [
            'Voordat een netbeheerder nee zegt, moet hij onderzoeken of congestiemanagement ruimte kan maken. Dat betekent: zijn er klanten die tegen een vergoeding of met een ander contract hun piek willen verlagen? Dat verplicht de Systeemcode (tot februari 2026 de Netcode), het regelboek waaraan netbeheerders zich houden. Het onderzoek wordt gepubliceerd.',
            'Pas als het niet genoeg ruimte oplevert, komt de aanvraag op de wachtrij. Daar geldt standaard: wie het eerst komt, het eerst maalt. Zodra er capaciteit vrijkomt, wordt de klant aangesloten.\n\nBij maatschappelijk prioriteren gaan eerst projecten die congestie verlichten voor, dan veiligheid en dan basisbehoeften zoals wonen en onderwijs.',
          ],
          why: [
            'Een net benutten kan vaak sneller dan verzwaren. Pas als klanten hun piek niet willen of kunnen schuiven, bestaat er echt geen ruimte. Daarom moet de netbeheerder eerst onderzoeken en publiceren, zodat het controleerbaar is.',
            'Wie het eerst komt is de eenvoudigste en meest neutrale volgorde. Voorrang is een uitzondering die alleen kan als de maatschappelijke reden duidelijk is: een project dat congestie verlicht maakt voor iedereen meer ruimte.',
          ],
          simpler: [
            'Voordat een gemeente nee zegt tegen een vergunning, moet ze eerst kijken of het anders kan. Zo moet een netbeheerder eerst onderzoeken of klanten, tegen vergoeding of met een ander contract, hun piek willen verlagen: congestiemanagement. De Systeemcode, het regelboek van de netbeheerders, verplicht dat, en het onderzoek wordt gepubliceerd.',
            'Pas als er niet genoeg ruimte uit komt, gaat een aanvraag in de rij. Daar geldt standaard: wie het eerst komt, het eerst maalt, zoals bij een bakker. Komt er ruimte vrij, dan wordt de klant aangesloten. Bij maatschappelijk prioriteren gaan eerst projecten die congestie verlichten, dan veiligheid, dan wonen en onderwijs.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'queue',
          title: 'De wachtrij nu',
          teach: [
            'De wachtrij (queue) is de lijst klanten die op transportcapaciteit wachten. Medio 2026 stonden bij de regionale netbeheerders (Liander, Enexis, Stedin en kleinere) zo’n 15.500 aanvragen voor afname van bedrijven en instellingen op de wachtrij, samen zo’n 10 GW (voortgangsrapportage van het kabinet, najaar 2026). Het getal verandert steeds.',
            'Kleinverbruik (woningen, kleine winkels) en grootverbruik (fabrieken, supermarkten) hadden eerst elk een eigen reservering. Sinds 1 juli 2026 is er één wachtrij voor beide, met dezelfde voorrangsregels; de aparte reservering voor kleinverbruik is gestopt.\n\nEen gemeente die woningen en scholen bouwt, wil ook een plek in die rij. Sinds het najaar van 2026 kunnen gemeenten daarvoor tot tien jaar vooruit capaciteit aanvragen. Dat maakt geen extra ruimte, wel een tijdige plek in de rij.',
          ],
          why: [
            'De wachtrij is de optelsom van vragen die het net nog niet kan waarmaken. Hij schuift pas op als capaciteit vrijkomt door bouwen of door ruimte die iemand niet meer nodig heeft.',
            'Eén rij met dezelfde voorrangsregels behandelt alle klanten gelijk, in plaats van dat ruimte voor één groep vastligt. Een gemeente vraagt vooruit aan omdat bouwen jaren duurt: wie pas aanvraagt als de woningen er staan, is te laat.',
          ],
          simpler: [
            'De wachtrij is een wachtlijst, zoals bij een sportclub: iedereen staat erop tot er plek is. Medio 2026 stonden bij de regionale netbeheerders zo’n 15.500 aanvragen van bedrijven en instellingen, samen zo’n 10 GW. Het getal verandert steeds.',
            'Eerst hadden kleine en grote klanten elk een eigen wachtlijst. Sinds 1 juli 2026 is er één rij met dezelfde voorrangsregels. Een gemeente die woningen en scholen bouwt, kan nu tot tien jaar vooruit capaciteit aanvragen. Dat maakt geen extra ruimte, maar wel een tijdige plek in de rij.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'check',
          title: 'De piek van nu of beloftes?',
          teach: [
            'In projecten zie je steeds hetzelfde: klanten die niet weten of hun probleem bij de regionale netbeheerder of bij TenneT (de beheerder van het landelijke hoogspanningsnet) zit, aanvragen die “voor de zekerheid” te groot zijn, en wachtrijen die niemand goed uitlegt.',
            'Experts discussiëren of het meetellen van toegezegde maar ongebruikte capaciteit een gebied niet te vroeg rood maakt; GOTORK is een antwoord daarop. Dat is de regel dat toegezegde capaciteit die een klant niet gebruikt kan worden teruggenomen, zodat anderen erop kunnen.\n\nEen scherpe vraag: “Is dit gebied rood door de piek van nu, of door wat we al hebben toegezegd?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderstation van Liander kan 60 MW afname dragen. De piek vorig jaar was 48 MW, dus er lijkt 12 MW ruimte. Maar 9 MW is al toegezegd aan nieuwe klanten die nog bouwen, en bestaande klanten groeien zo’n 2 MW per jaar, twee jaar lang tot de verzwaring klaar is.\n\nSamen is de toekomstige piek 48 plus 9 plus 4, dus zo’n 61 MW. Dat is boven de 60 MW: transportschaarste, hoewel het station vandaag ruimte heeft. Nieuwe aanvragen komen op de wachtrij, en Liander start een onderzoek naar congestiemanagement.\n\nAls een deel van de 9 MW nooit gebruikt wordt, verandert het beeld; daarom telt GOTORK.',
          },
          why: [
            'De grens kan bij de regionale netbeheerder liggen of bij TenneT, en wat je doet verschilt per kant. Een aanvraag die voor de zekerheid te groot is, houdt ongebruikte ruimte vast en maakt de wachtrij langer dan nodig.',
            'Toegezegde capaciteit telt mee voor de verwachte piek, ook als niemand hem gebruikt. Daardoor kan een gebied rood zijn terwijl het net nog maar half vol is. GOTORK haalt die ongebruikte toezegging weg, zodat de som kleiner wordt.',
          ],
          simpler: [
            'Drie dingen zie je steeds: klanten die niet weten of het probleem bij de regionale netbeheerder of bij TenneT zit, aanvragen die voor de zekerheid te groot zijn en wachtrijen die niemand goed uitlegt. Zoals een route-app die zegt dat het druk is zonder te zeggen waar. TenneT beheert het landelijke hoogspanningsnet.',
            'Is een gebied rood door de drukte van nu of door beloftes? Zoals een restaurant dat zijn tafels al heeft toegezegd terwijl gasten niet komen opdagen. GOTORK, de regel dat toegezegde maar ongebruikte capaciteit kan worden teruggenomen, is een antwoord. Experts vragen zich af of het meetellen van beloftes een gebied te vroeg rood kleurt.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Vandaag is er ruimte, maar die is al weggegeven. Rood op de kaart gaat over morgen.”',
      recall: [
        {
          q: 'Een station kan 40 MW dragen en piekt vandaag op 31 MW. Er is 6 MW beloofd aan klanten die nog bouwen, en de netbeheerder verwacht 2 MW groei. Wat zeg je over de ruimte?',
          options: [
            'Er is 9 MW ruimte: voor nieuwe aanvragen telt de piek van vandaag',
            'Er is geen ruimte meer: de beloofde 6 MW telt dubbel mee',
            'Er blijft zo’n 1 MW over: de beloofde 6 MW en 2 MW groei gaan eraf',
            'Er is 9 MW ruimte, zolang die klanten hun 6 MW nog niet echt gebruiken',
          ],
          answer: 'Er blijft zo’n 1 MW over: de beloofde 6 MW en 2 MW groei gaan eraf',
          why: 'De toekomstige piek is 31 plus 6 plus 2, dus 39 MW van de 40. Beloofde capaciteit telt één keer mee, en al voordat de klanten haar gebruiken.',
        },
        {
          q: 'In streek A is het stroomnet nu al elke avond te vol. In streek B past alles nog, maar met wat er aan nieuwe klanten is beloofd, straks niet meer. Netbeheerders hebben daar twee woorden voor. Welke horen erbij?',
          options: [
            'Bij allebei netcongestie, want in beide streken krijgt een nieuwe klant nee',
            'Bij A transportschaarste, bij B netcongestie, want daar komt de file nog',
            'Bij A netcongestie, bij B transportschaarste, want daar is de ruimte al beloofd',
            'Bij allebei transportschaarste, want in beide streken is er te weinig stroom',
          ],
          answer: 'Bij A netcongestie, bij B transportschaarste, want daar is de ruimte al beloofd',
          why: 'Congestie is een file: de kabels zijn nu te vol. Schaarste betekent dat er geen ruimte meer te vergeven is, ook als je vandaag niets merkt. Voor een nieuwe klant is het antwoord hetzelfde, maar de oplossing niet: in A moet er nu iemand minderen, in B kun je ook ongebruikte beloften terugvragen.',
        },
        {
          q: 'Het net in een gebied zit vol. Een bakkerij vraagt meer capaciteit aan, en de netbeheerder wil haar meteen op de wachtrij zetten. Wat moet er volgens de landelijke regels eerst gebeuren?',
          options: [
            'Goedkeuring van de ACM, de toezichthouder, voor deze ene aanvraag',
            'Een nieuwe capaciteitskaart van het gebied voordat de aanvraag wordt behandeld',
            'Een openbaar onderzoek of andere klanten hun piek kunnen verlagen',
            'Een controle of de bakkerij eerst capaciteit bij TenneT heeft gevraagd',
          ],
          answer: 'Een openbaar onderzoek of andere klanten hun piek kunnen verlagen',
          why: 'Voordat een netbeheerder nee zegt, moet hij onderzoeken of klanten die hun piek willen verlagen ruimte kunnen maken. Pas als dat niet genoeg oplevert, komt de aanvraag op de wachtrij.',
        },
        {
          q: 'In een rood gebied vragen in dezelfde maand een kleine bakkerij en een grote fabriek capaciteit aan. Hoe behandelt de wachtrij hen sinds 1 juli 2026?',
          options: [
            'De bakkerij gaat voor, want kleinverbruik heeft een eigen reservering',
            'De fabriek gaat voor, want grotere aanvragen worden eerst behandeld',
            'De bakkerij moet wachten tot het gebied weer groen is',
            'Ze staan in één wachtrij met dezelfde voorrangsregels',
          ],
          answer: 'Ze staan in één wachtrij met dezelfde voorrangsregels',
          why: 'De aparte reservering voor kleinverbruik stopte op 1 juli 2026. Er is nu één wachtrij met dezelfde regels voor klein- en grootverbruik.',
        },
        {
          q: 'Op de kaart van de netbeheerder is een gebied rood voor wie stroom wil gebruiken, en groen voor wie stroom wil leveren. Wat kan daar waar zijn? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het gebied is rood omdat er een storing in het station is', 'Een fabriek die meer stroom wil, moet wachten', 'Een nieuw zonnepark wordt geweigerd, omdat het gebied rood is', 'De kabels zijn vandaag nog niet te zwaar belast', 'In sommige straten is op de kabel zelf nog ruimte'],
          answers: ['Een fabriek die meer stroom wil, moet wachten', 'De kabels zijn vandaag nog niet te zwaar belast', 'In sommige straten is op de kabel zelf nog ruimte'],
          why: 'Rood betekent: alles is gebruikt of al beloofd. Daarom kan het vandaag nog rustig zijn op de kabels. De kaart gaat over het station, dus in een straat kan nog ruimte zijn. Stroom leveren gaat de andere kant op en heeft een eigen kleur: groen, dus een zonnepark kan erbij.',
        },
        {
          q: 'Een gemeente plant voor 2033 zeshonderd woningen en een school. Wat kan ze in 2026 doen om een tijdige plek in de wachtrij te krijgen?',
          options: [
            'Wachten tot 2031, want aanvragen worden hooguit vijf jaar vooruit aangenomen',
            'Rechtstreeks aan TenneT vragen, want gemeenten vragen niet aan bij de regionale netbeheerder',
            'Nu aanvragen, wat extra ruimte op het station maakt voor deze projecten',
            'Nu tot tien jaar vooruit capaciteit aanvragen: dat geeft een plek, geen extra ruimte',
          ],
          answer: 'Nu tot tien jaar vooruit capaciteit aanvragen: dat geeft een plek, geen extra ruimte',
          why: 'Gemeenten kunnen voor woningbouw en scholen tot tien jaar vooruit aanvragen. Dat maakt geen extra ruimte op het station, maar zekert wel een tijdige plek in de rij.',
        },
        {
          q: 'Projectontwikkelaars kregen drie jaar geleden 20 megawatt beloofd en gebruiken nog niets. Daardoor geldt het station als vol, en andere bedrijven wachten. Wat geeft die bedrijven het snelst plek, zonder dat het station later te zwaar belast raakt?',
          options: [
            'De ontwikkelaars vragen in welk jaar ze gaan bouwen',
            'Het station laten verzwaren, zodat iedereen erop past',
            'Afspreken dat ongebruikte ruimte teruggaat naar het net',
            'De 20 megawatt niet meetellen zolang er niets staat',
          ],
          answer: 'Afspreken dat ongebruikte ruimte teruggaat naar het net',
          why: 'Pas als de ruimte is teruggegeven, kan een ander hem krijgen. Weten wanneer er gebouwd wordt, maakt geen plek vrij, en verzwaren duurt jaren. Beloften niet meetellen lijkt het snelst, maar is gevaarlijk: bouwen de ontwikkelaars dan toch, dan raakt het station te zwaar belast. Deze regel heet GOTORK.',
        },
      ],
      practice: [
        {
          q: 'Het net in een gebied is vol, en een bedrijf wil daar meer stroom. Zet op volgorde wat er met die aanvraag gebeurt.',
          kind: 'order',
          items: [
            'Het bedrijf vraagt meer vermogen aan',
            'De netbeheerder onderzoekt of andere klanten op drukke uren kunnen minderen',
            'Dat levert te weinig op, dus de aanvraag gaat op de wachtlijst',
            'Er komt ruimte vrij, en het bedrijf krijgt zijn vermogen',
          ],
          why: 'Een netbeheerder mag niet meteen nee zeggen. Eerst moet hij kijken of anderen tegen betaling op drukke uren minder willen gebruiken: dat heet congestiemanagement, en het gaat veel sneller dan bouwen. Pas als dat te weinig oplevert, moet het bedrijf wachten.',
        },
      ],
      situation: {
        scene: 'Je zit bij Enexis in een gesprek met een wethouder. Zij wijst op de capaciteitskaart: “Volgens jullie eigen metingen is het station maar voor 80% belast. Waarom is het dan rood?”',
        ask: 'Hoe leg je het uit, en wat vraag je terug?',
        model: 'Rood gaat over transportschaarste, niet over de belasting van vandaag: de huidige piek plus wat al is toegezegd aan klanten die nog bouwen, plus de groei. Die toezeggingen zijn beloftes die we moeten nakomen. Wat ik terug zou vragen: welke projecten van de gemeente zijn het belangrijkst, en vallen die onder maatschappelijk prioriteren? En is er bij de toezeggingen vermogen dat waarschijnlijk niet gebruikt wordt?',
        rubric: [
          'Legt het verschil uit tussen de belasting nu en transportschaarste',
          'Noemt toezeggingen en groei als onderdeel van de toekomstige piek',
          'Vraagt naar prioriteiten van de gemeente en ongebruikte toezeggingen',
        ],
      },
      sayIt: 'Leg een wethouder in 60 seconden uit waarom een gebied rood kan zijn op de kaart terwijl de kabels vandaag niet vol zitten.',
      terms: [
        { term: 'Transportschaarste', def: 'Het net is vandaag misschien nog niet vol, maar de verwachte piek (nu plus toegezegd plus groei) is groter dan wat het kan dragen.' },
        { term: 'Afname', def: 'Stroom van het net halen; het omgekeerde van invoeding.' },
        { term: 'Invoeding', def: 'Stroom op het net zetten, uit zonnepanelen, windmolens of batterijen; het omgekeerde van afname.' },
        { term: 'Wachtrij', def: 'De lijst klanten die wachten op transportcapaciteit, standaard op volgorde van binnenkomst.' },
        { term: 'Maatschappelijk prioriteren', def: 'Regels van de ACM, de toezichthouder, waarmee netbeheerders maatschappelijk belangrijke projecten voorrang geven in de wachtrij.' },
      ],
    },
    {
      id: 'eng.gridbasics.options',
      gist: 'Begin met het eigen profiel en verlaag de piek zelf, met peak shaving, een batterij of samen met buren in een energiehub.',
      title: 'Wat een grootverbruiker zelf kan doen',
      pre: [
        {
          q: 'Een bedrijf staat op de wachtrij voor 2 MW extra. Welke vraag levert meestal de meeste ruimte op?',
          options: ['Op welke uren heeft u dat vermogen echt nodig?', 'Hoeveel energie gebruikt u in een heel kalenderjaar?', 'Hoeveel mensen werken er op deze locatie?', 'Hoe lang ligt de kabel naar uw pand al in de grond?'],
          answer: 'Op welke uren heeft u dat vermogen echt nodig?',
          why: 'Het net zit maar een deel van de uren vol. Wie buiten die uren kan blijven, kan vaak eerder geholpen worden.',
        },
      ],
      parts: [
        {
          id: 'profile',
          title: 'Begin met je eigen profiel',
          teach: [
            'Een klant op de wachtrij hoeft niet stil te zitten. Begin met het eigen profiel: hoeveel vermogen vraag je op welk moment? Je meter legt dat elk kwartier vast (kwartierwaarden). Zet ze in een grafiek en je ziet vaak dat de piek op een paar ochtenden ontstaat, doordat alle machines tegelijk opstarten.',
            'Peak shaving betekent: de hoogste pieken afknippen. Peak shaving achter de meter, met een sturing die laders of koeling even terugzet, verlaagt die piek zonder iets aan het net te veranderen. Achter de meter is aan jouw kant van de aansluiting.\n\nDat helpt twee keer. De kWmax op de rekening wordt lager: dat is het hoogste kwartiervermogen van de maand, waar je voor betaalt. En je blijft binnen je GTV, het transportvermogen dat je met de netbeheerder hebt afgesproken.',
          ],
          why: [
            'Kwartierwaarden laten zien wanneer de vraag boven de rest uitsteekt. Een piek ontstaat vaak doordat alles tegelijk opstart, niet door het totaal, en dat verander je zonder iets aan het net te doen.',
            'Een lagere piek betekent minder vermogen vragen van het net. De rekening volgt het hoogste kwartier en het GTV is de ruimte die je moet kunnen waarmaken, dus één lagere piek helpt allebei.',
          ],
          simpler: [
            'Een wachtende klant begint met zijn eigen profiel, zoals je je bankrekening bekijkt voordat je gaat bezuinigen. De meter legt elk kwartier vast hoeveel vermogen je vraagt. Zet je dat in een grafiek, dan zie je vaak dat de piek op een paar ochtenden ontstaat, doordat alle machines tegelijk opstarten.',
            'Peak shaving is de hoogste pieken afkappen, zoals een pretpark dat de drukte spreidt met tijdvakkaartjes. Achter de meter, aan jouw kant van de aansluiting, zet een sturing laders of koeling even terug. Dat helpt twee keer: de kWmax op je rekening (het hoogste kwartiervermogen van de maand) wordt lager en je blijft binnen je GTV.',
          ],
          ask: ['r0'],
        },
        {
          id: 'battery',
          title: 'Batterij, eigen zon en hybride',
          teach: [
            'Een eigen batterij vangt pieken op: hij laadt als het rustig is en ontlaadt op de piek, zodat je op het drukste moment minder van het net haalt. Een batterij is wel duur.\n\nLet op als de batterij ook handelt op de stroommarkt. Dan laadt hij als stroom goedkoop is. Valt dat op het drukste moment van het net, dan komt zijn laden bovenop de piek in plaats van hem te verlagen.',
            'Eigen opwek, zoals zonnepanelen op het dak, dekt een deel van je gebruik ter plekke. Er komt dan minder van het net.\n\nEen hybride installatie (hybrid installation) heeft twee bronnen, zoals een elektrische boiler met de gasketel als reserve. Is er ruimte op het net, dan draait hij op stroom. Anders valt hij terug op gas.',
          ],
          why: [
            'Een batterij verplaatst energie in de tijd: hij haalt stroom als het rustig is en geeft hem terug in de piek. Zo haal je op het drukste moment minder uit het net, terwijl het jaartotaal gelijk blijft.',
            'Een hybride installatie kan op het drukste moment van bron wisselen: gas als het net vol zit, stroom als er ruimte is. Eigen opwek vult overdag direct aan, dus de kabel hoeft dat deel niet te dragen.',
          ],
          whyMore: [
            'Een stroomprijs volgt de markt, niet de belasting van de lokale kabel. Goedkoop kan betekenen dat er veel zon of wind is, terwijl dezelfde uren op het lokale net juist druk zijn. Een batterij die op de prijs stuurt, kan dus tegelijk met de piek laden.',
            null,
          ],
          simpler: [
            'Een batterij is een buffer, zoals een vriezer waar je brood bewaart: je vult hem als het rustig is en gebruikt hem als het druk is. Hij is wel duur. Pas op als hij ook op de stroommarkt handelt: laadt hij op het drukste moment van het net, dan komt dat laden bovenop de piek.',
            'Eigen opwek, zoals zonnepanelen, is een moestuin: een deel van wat je nodig hebt komt uit je eigen tuin, dus je haalt minder uit de winkel, het net. Een hybride installatie heeft twee bronnen: een elektrische boiler met een gasketel als reserve. Is er ruimte op het net, dan draait hij op stroom, anders op gas.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'hub',
          title: 'Energiehub en groepsafspraak',
          teach: [
            'Samen met buren kan meer. In een energiehub (energy hub) bundelen bedrijven op een terrein hun vraag, opwek en opslag, zodat de piek van het ene bedrijf in het dal van het andere valt. Een bakkerij draait ’s nachts, een koelhuis overdag, een laadplein ’s avonds. Samen vragen ze nooit alles tegelijk.',
            'Eind 2025 legde de ACM de groepstransportovereenkomst (GTO; group transport agreement) vast: bedrijven sluiten samen één transportcontract met de netbeheerder en verdelen het vermogen onderling. De eerste sloten netbeheerders al in 2025; vanaf 1 januari 2027 moeten ze hem aanbieden. De ACM is de toezichthouder op de energiemarkt.\n\nDe groep krijgt niet de som van de losse aanvragen. Ze heeft minder nodig, omdat de pieken niet samenvallen.',
          ],
          why: [
            'Pieken vallen niet samen als bedrijven op andere tijden werken. Een kabel moet de som van de gelijktijdige vraag dragen en niet de som van alle maxima. Bundelen maakt die som lager dan de optelling van losse aanvragen.',
            'Een gezamenlijk contract laat bedrijven ruimte onderling verdelen en tijd laten schuiven, want ze delen één plafond. Omdat hun pieken niet samenvallen, is dat plafond lager dan de optelsom van losse GTV’s.',
          ],
          simpler: [
            'Een energiehub is als een deelauto: bedrijven delen één voertuig omdat ze het op andere tijden nodig hebben. Een bakkerij draait ’s nachts, een koelhuis overdag, een laadplein ’s avonds. De piek van het ene valt in het dal van het andere, dus samen vragen ze nooit alles tegelijk.',
            'Het is als een gedeelde vergaderzaal: bedrijven sluiten samen één transportcontract met de netbeheerder en verdelen het vermogen onderling. Dat is de GTO, en de ACM legde hem vast. Vanaf 1 januari 2027 moeten netbeheerders hem aanbieden. De groep krijgt minder dan de som van de losse aanvragen, omdat de pieken niet samenvallen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pooling',
          title: 'Een kabel delen: cable pooling',
          teach: [
            'Bij cable pooling delen twee opwekkers één aansluiting. Dat werkt als hun pieken niet samenvallen: de zon levert vooral midden op de dag en in de zomer, wind vaker in de winter en ’s nachts. Zo past er meer opwek op dezelfde kabel.',
            'Twee zonneparken delen is minder slim, want die leveren op hetzelfde moment en vullen de kabel samen om twaalf uur ’s middags. Een centrale die dag en nacht draait is ook een slechte partner: die gebruikt de kabel altijd.\n\nVoor flexibele contracten met de netbeheerder zelf, zoals een contract met tijden waarop de capaciteit beperkt is, is er een andere les: Netplanning en de energietransitie.',
          ],
          why: [
            'Een kabel draagt maar een maximum, en een opwekker vult hem alleen als hij produceert. Zon en wind produceren op andere tijdstippen, dus als de een stilvalt, is de kabel vrij voor de ander. Samen gebruiken ze hem meer.',
            'Twee opwekkers met dezelfde piek vullen de kabel tegelijk en moeten dus afremmen. Een opwekker die altijd draait laat geen ruimte over. Alleen als de pieken verschillen, past de ene in de dalen van de ander.',
          ],
          simpler: [
            'Bij cable pooling delen twee opwekkers één aansluiting, zoals twee mensen één auto delen die op andere tijden rijden. Zon werkt vooral overdag en in de zomer, wind vaker ’s nachts en in de winter. Zo botsen ze zelden, en past er meer opwek op dezelfde kabel.',
            'Twee zonneparken zijn als twee collega’s met dezelfde dienst: ze willen de kabel op hetzelfde moment, om twaalf uur ’s middags. Een centrale die dag en nacht draait is ook een slechte partner, want die gebruikt de kabel altijd.',
          ],
          ask: ['r2'],
        },
        {
          id: 'together',
          title: 'Waar de opties op vastlopen',
          teach: [
            'Voor elke optie geldt: de klant moet het echt volhouden, ook in een koude week. In de praktijk lopen deze opties vaker vast op organisatie dan op techniek: wie is aansprakelijk als één bedrijf uit de hub stapt, wie meet, wie stuurt?',
            'Experts discussiëren of klanten zo het probleem van de netbeheerder oplossen, of de netbeheerder het hunne. Een netbeheerder is blij met klanten die zelf schuiven, want elk vermogen dat zij zelf wegschuiven hoeft niet gebouwd te worden.\n\nEen scherpe vraag aan elke wachtende klant: “Als u morgen 70% van uw aanvraag kon krijgen, buiten de piekuren, wat zou u dan doen?”',
          ],
          example: {
            kind: 'faded',
            text: 'Op een bedrijventerrein in het gebied van Enexis willen drie bedrijven samen 3 MW extra: een bakkerij (1,2 MW, vooral ’s nachts, met ’s avonds een kleine opstart), een koelhuis (1,0 MW, overdag, te verschuiven) en een laadplein voor bestelbussen (0,8 MW, ’s avonds). Het net op het terrein heeft op elk moment van de dag nog 2 MW over.',
            ask: 'Adviseer je ze om apart of samen aan te vragen, en wat moeten ze eerst regelen?',
            reveal: 'Samen. Los aangevraagd telt het op tot 3 MW, en dat past niet in de 2 MW die over is. Maar de pieken vallen op verschillende momenten: ’s nachts vraagt alleen de bakkerij 1,2 MW, overdag het koelhuis 1,0 MW, en ’s avonds de laders 0,8 MW plus de kleine opstart van de bakkerij. Dat blijft onder 2 MW, als de laders slim laden.\n\nMet een groepstransportovereenkomst van 2 MW kunnen ze samen op het net, mits ze vooraf afspreken wie meet, wie stuurt en wie wat betaalt als iemand eruit stapt.',
          },
          why: [
            'Een optie is alleen iets waard als hij werkt in de koude week waarin het net het drukst is. Bij gedeelde afspraken hangt het af van meer partijen: wie meet, wie stuurt en wie aansprakelijk is, bepaalt of het houdt.',
            'Elk vermogen dat een klant zelf wegschuift, hoeft de netbeheerder niet te bouwen. Het voordeel is dus wederzijds, en wie het meeste wint verschilt per geval.',
          ],
          simpler: [
            'Een afspraak werkt alleen als iedereen zich eraan houdt, ook in een koude week. In de praktijk lopen deze opties vaker vast op organisatie dan op techniek, zoals een carpool die stukloopt op wie rijdt: wie is aansprakelijk als één bedrijf uit de hub stapt, wie meet, wie stuurt?',
            'Experts vragen zich af wie hier wie helpt. Een netbeheerder is blij met klanten die zelf schuiven, want wat zij wegschuiven hoeft niet gebouwd te worden, zoals een stad die blij is met mensen die buiten de spits rijden. Een scherpe vraag aan elke wachtende: kon u morgen 70% van uw aanvraag krijgen, buiten de piekuren, wat dan?',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Samen vragen ze 3 MW en er is 2 MW. Als hub passen ze er toch alle drie op.”',
      recall: [
        {
          q: 'Een voedingsbedrijf staat op de wachtlijst voor een zwaardere aansluiting. Zijn hoogste piek, 1.000 kW, valt op maandagochtend, als de fabriek opstart. De rest van de week blijft hij onder 700 kW. Wat kan het bedrijf nu het best doen?',
          options: [
            'Wachten, want zonder zwaardere aansluiting blijft die piek',
            'De machines op maandag één voor één laten starten',
            'De hoofdzekering door een zwaardere laten vervangen',
            'De fabriek voortaan op zondagavond opstarten',
          ],
          answer: 'De machines op maandag één voor één laten starten',
          why: 'Na elkaar starten knipt de hoogste piek af, zonder iets aan het net te veranderen. Dat heet peak shaving. Op zondagavond alles tegelijk opstarten geeft dezelfde 1.000 kW, alleen op een andere dag. Een zwaardere zekering geeft geen recht op meer vermogen, en wachten lost nu niets op.',
        },
        {
          q: 'Een bakkerij draait ’s nachts, een koelhuis overdag en een laadplein ’s avonds. Ze willen samen een groepstransportovereenkomst sluiten met de netbeheerder. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De bedrijven houden daarnaast hun eigen transportcontract', 'De groep sluit samen één transportcontract', 'De groep krijgt de som van de drie losse aanvragen', 'Vanaf 1 januari 2027 moet de netbeheerder het aanbieden', 'De drie spreken zelf af wie hoeveel gebruikt'],
          answers: ['De groep sluit samen één transportcontract', 'Vanaf 1 januari 2027 moet de netbeheerder het aanbieden', 'De drie spreken zelf af wie hoeveel gebruikt'],
          why: 'Er is één contract met één maximum, en de bedrijven verdelen dat onderling. Hun drukste uren vallen op verschillende momenten, dus samen hebben ze minder nodig dan de drie losse aanvragen bij elkaar. Zo blijft er op een vol net ruimte over. Daarom verplicht de toezichthouder, de ACM, netbeheerders vanaf 2027 om het aan te bieden.',
        },
        {
          q: 'Een ontwikkelaar plant een nieuw zonnepark en wil één aansluiting delen via cable pooling. Welke partner belast de kabel op het drukste moment het minst?',
          options: [
            'Een tweede zonnepark een paar kilometer verderop',
            'Een biomassacentrale die dag en nacht draait',
            'Een windpark, met pieken in de winter en ’s nachts',
            'Een zonne-installatie op het dak van een nabijgelegen magazijn',
          ],
          answer: 'Een windpark, met pieken in de winter en ’s nachts',
          why: 'Zon en wind leveren meestal op verschillende momenten, dus hun pieken vallen zelden samen en de gedeelde kabel wordt beter benut. Een tweede zonnepark of een dakinstallatie piekt ook midden op de dag, en een centrale die dag en nacht draait gebruikt de kabel op elk moment.',
        },
        {
          q: 'Een koelhuis belooft zijn koeling uit de avondpiek te schuiven, zodat een buurman kan aansluiten. Wat moet de netbeheerder zeker weten voordat hij op die belofte bouwt?',
          options: [
            'Dat het schuiven minder kost dan het verzwaren van de kabel',
            'Dat het koelhuis het schuiven kan volhouden in zware weken',
            'Dat de buurman ook een flexibel contract tekent',
            'Dat het koelhuis als grootverbruiker telt',
          ],
          answer: 'Dat het koelhuis het schuiven kan volhouden in zware weken',
          why: 'De ruimte bestaat alleen als de klant de belofte nakomt wanneer het het zwaarst is, ook in een koude week. De kosten ten opzichte van verzwaren, het contract van de buurman en de grootte van de aansluiting zeggen niet of die ruimte er echt is.',
        },
        {
          q: 'Een bedrijf heeft een batterij. Die laadt als stroom goedkoop is, om geld te verdienen. Ze moet ook het hoogste verbruik van het bedrijf omlaag brengen. Wanneer zitten die twee doelen elkaar het meest in de weg?',
          options: [
            'Als stroom goedkoop is op het drukste moment van het bedrijf',
            'Als stroom duur is op een moment dat het bedrijf stilligt',
            'Als stroom goedkoop is op een zondag, met niemand aan het werk',
            'Als stroom duur is op het drukste moment van het bedrijf',
          ],
          answer: 'Als stroom goedkoop is op het drukste moment van het bedrijf',
          why: 'Goedkope stroom zegt: laden. Maar laden op het drukste moment komt boven op wat de machines al vragen, en dan wordt de piek juist hoger. Is stroom dan duur, dan levert de batterij stroom en helpt ze bij allebei. Spreek dus vooraf af welk doel voorgaat.',
        },
      ],
      practice: [
        {
          q: 'Een bedrijf wil op het drukste moment minder uit het net halen en bekijkt drie mogelijkheden. Hoe werkt elke mogelijkheid?',
          kind: 'match',
          pairs: [
            ['Batterij', 'Laadt als het rustig is en ontlaadt op de piek'],
            ['Hybride installatie', 'Gebruikt stroom als er ruimte is en anders gas'],
            ['Eigen zonnepanelen', 'Dekken een deel van het gebruik zelf, dus er komt minder van het net'],
          ],
          why: 'Bij een batterij gebruik je evenveel stroom, maar op een ander uur. De hybride installatie heeft gas als reserve voor de drukke uren. Panelen helpen alleen als de zon schijnt, dus niet bij een piek op een winteravond.',
        },
      ],
      situation: {
        scene: 'Je begeleidt bij Stedin een sessie met ondernemers van een bedrijventerrein die allemaal op de wachtrij staan. Ze zijn boos: “We kunnen niks tot het net er is.”',
        ask: 'Hoe help je het gesprek de goede kant op?',
        model: 'Ik zou eerst erkennen dat wachten pijn doet, en dan vragen naar hun profielen: wie heeft wanneer vermogen nodig? Als de pieken op verschillende momenten vallen, kan een energiehub met een groepstransportovereenkomst samen meer dan ieder apart. Daarnaast per bedrijf: kan peak shaving of een batterij de piek binnen het huidige contract houden? Wie wil een eerste profielanalyse laten maken?',
        rubric: [
          'Erkent de frustratie zonder te beloven wat niet kan',
          'Vraagt naar profielen en zoekt pieken die niet samenvallen',
          'Noemt een concrete volgende stap, zoals een profielanalyse',
        ],
      },
      sayIt: 'Leg een ondernemer op de wachtrij in 60 seconden uit wat hij zelf of samen met zijn buren kan doen.',
      terms: [
        { term: 'Peak shaving', def: 'De hoogste pieken van een aansluiting afknippen, met een batterij of door belasting even terug te zetten.' },
        { term: 'Hybride installatie', def: 'Een installatie die tussen stroom en een andere bron kan wisselen, zoals een elektrische boiler met een gasketel als reserve.' },
        { term: 'Energiehub', def: 'Bedrijven op één locatie die vraag, opwek en opslag bundelen en samen sturen.' },
        { term: 'Groepstransportovereenkomst', def: 'GTO: één transportcontract voor een groep klanten, die het gecontracteerde vermogen onderling verdelen.' },
        { term: 'Cable pooling', def: 'Meerdere opwekinstallaties, zoals zon en wind, die samen één aansluiting delen.' },
      ],
    },
    {
      id: 'eng.gridbasics.transition',
      gist: 'Het probleem is niet het jaarverbruik maar wanneer en waar vermogen nodig is: warmtepompen, auto’s en zonnepanelen geven pieken in beide richtingen.',
      title: 'De energietransitie en het net',
      pre: [
        {
          q: 'Het jaarlijkse stroomverbruik in Nederland bleef sinds 2015 ongeveer gelijk. Waarom zit het net toch vol?',
          options: ['De kabels zijn ouder geworden, en kunnen daardoor minder aan', 'De stroom komt van verder weg, en onderweg gaat meer verloren', 'De fabrieken gebruiken inmiddels meer stroom dan de huizen', 'De stroom wordt vaker op dezelfde momenten gevraagd en geleverd'],
          answer: 'De stroom wordt vaker op dezelfde momenten gevraagd en geleverd',
          why: 'Warmtepompen draaien samen op koude avonden, auto’s laden als iedereen thuiskomt, en zonnepanelen leveren samen op zonnige middagen. Een net moet dat drukste moment aankunnen, niet het jaartotaal. Vaak gebeurt het ook op plekken waar het net er niet op gebouwd is. Ouder worden de kabels ook, maar daar komt de drukte niet door.',
        },
      ],
      parts: [
        {
          id: 'peak',
          title: 'Een hogere piek, niet meer energie',
          teach: [
            'Het jaarverbruik van stroom bleef sinds 2015 ongeveer gelijk of daalde licht, door zuinigere apparaten en hoge prijzen na 2021. Het probleem zit dus niet in hoeveel, maar in wanneer en waar. Een net is, net als een snelweg, gebouwd op de spits: het moment waarop iedereen tegelijk stroom vraagt.\n\nWarmtepompen en elektrische auto’s maken die spits hoger. Zo’n 1,3 miljoen stekkerauto’s (begin 2024) en ruim 620.000 extra warmtepompen sinds 2015 vragen veel vermogen op dezelfde momenten: warmtepompen draaien het hardst op koude avonden, auto’s laden als mensen thuiskomen.',
            'Netbeheer Nederland is de brancheorganisatie van de netbeheerders. Netbeheer Nederland schat dat het gemiddelde vermogen per woning in de piek steeg van zo’n 1,5 naar zo’n 5 kW. Daardoor passen er veel minder woningen op één transformator, de kast in het netstation die de spanning omlaag brengt.',
          ],
          why: [
            'Een net is gebouwd op de hoogste vraag, niet op het jaartotaal. Warmtepompen en auto’s vragen veel op dezelfde avonduren, dus ze tellen op tot een hoge piek, ook als het jaarverbruik nauwelijks stijgt.',
            'Een transformator draagt een vast maximum. Vraagt elke woning in de piek meer, dan deel je dat maximum door een groter getal, en past er een kleiner aantal woningen op.',
          ],
          simpler: [
            'Een snelweg is gebouwd op de spits. Het jaarverbruik bleef sinds 2015 ongeveer gelijk; het probleem is wanneer en waar, niet hoeveel. Warmtepompen draaien het hardst op koude avonden en auto’s laden als mensen thuiskomen, dus de spits wordt hoger. Zo’n 1,3 miljoen stekkerauto’s en ruim 620.000 extra warmtepompen vragen veel op dezelfde momenten.',
            'Per woning groeide de piek van zo’n 1,5 naar zo’n 5 kW, volgens Netbeheer Nederland, de brancheorganisatie van de netbeheerders. Een transformator, de kast in het netstation die de spanning omlaag brengt, is als een bus met een vast aantal stoelen: neemt elke woning meer stoelen in, dan passen er veel minder woningen in.',
          ],
          ask: ['r0'],
        },
        {
          id: 'solar',
          title: 'Stroom de verkeerde kant op',
          teach: [
            'Aan de opwekkant groeide het vermogen aan zonnepanelen sinds 2015 van zo’n 1,5 GW naar bijna 29 GW, ruim negentien keer zoveel. In 2024 kwam voor het eerst meer dan de helft (54%) van de stroom uit hernieuwbare bronnen, zoals zon en wind.',
            'Op zonnige middagen produceert Nederland soms meer dan het verbruikt. Dan stroomt het “verkeerd om”: van woonwijken omhoog naar het hoogspanningsnet. Het net is oorspronkelijk gebouwd voor stroom van de centrale naar de wijk, niet andersom.\n\nVeel zonneparken liggen bovendien waar het net van oudsher dun is, op het platteland. Daar loopt de invoeding het eerst tegen de grens.',
          ],
          why: [
            'Panelen leveren alleen als de zon schijnt, en dan allemaal tegelijk. Veel panelen bij weinig verbruik leveren meer dan de woningen gebruiken, dus het overschot moet het net op. Daarom loopt de piek op zonnige middagen de andere kant op.',
            'Het net is ontworpen voor een verwachte richting: van de centrale naar de wijk. Teruglevering belast kabels en stations op andere momenten en plekken, en op het platteland, waar het net dun is, raakt de grens het eerst.',
          ],
          simpler: [
            'Sinds 2015 groeiden zonnepanelen van zo’n 1,5 GW naar bijna 29 GW, als een beekje dat een rivier wordt. In 2024 was voor het eerst meer dan de helft (54%) van onze stroom hernieuwbaar, zoals zon en wind.',
            'Op zonnige middagen stroomt het net verkeerd om, als een eenrichtingsstraat waar plots verkeer de andere kant op komt. Het net is gebouwd voor stroom van de centrale naar de wijk, niet terug. Veel zonneparken liggen bovendien op het platteland, waar het net van oudsher dun is. Daar loopt de invoeding het eerst tegen de grens.',
          ],
          ask: ['r1'],
        },
        {
          id: 'plan',
          title: 'Plannen, scenario’s en bouwtijd',
          teach: [
            'Wat er gebeurt: het Landelijk Actieprogramma Netcongestie (LAN), sinds eind 2022, bundelt de aanpak van het Rijk, de netbeheerders, de ACM (de toezichthouder) en de provincies en gemeenten: sneller bouwen, het net beter benutten, slimmer verdelen.',
            'Om te bouwen moet je weten wat er komt. Netbeheerders werken daarom met scenario’s: verhalen over hoe de vraag in 2030 tot 2050 kan uitpakken, bijvoorbeeld hoeveel warmtepompen er komen. Een scenario is geen voorspelling: de echte vraag kan hoger of lager uitvallen. Investeringsplannen rekenen met zulke scenario’s, zoals de Integrale Infrastructuurverkenning 2030–2050 (II3050).\n\nToch groeit de vraag sneller dan er gebouwd kan worden: een uitbreiding in het hoogspanningsnet duurt al gauw zes tot tien jaar. Wie pas begint als de aanvragen binnen zijn, begint dus te laat.',
          ],
          why: [
            'Bouwen vraagt regels en geld van het Rijk, tarieven van de ACM, bouwwerk van de netbeheerders en ruimte en vergunningen van provincies en gemeenten. Lopen die niet in dezelfde pas, dan wacht de ene op de andere.',
            'Bouwen duurt jaren, dus je bouwt voor een vraag die er nog niet is. Niemand weet vooraf hoe de vraag uitpakt, dus rekent men met scenario’s, elk een verhaal over hoe de wereld kan lopen.',
          ],
          simpler: [
            'Het Landelijk Actieprogramma Netcongestie (LAN) is een gezamenlijk plan, zoals een buurt die samen een dijk aanpakt: het Rijk, de netbeheerders, de ACM en de provincies en gemeenten werken sinds eind 2022 samen aan sneller bouwen, het net beter benutten en slimmer verdelen.',
            'Netbeheerders plannen met scenario’s over de vraag in 2030 tot 2050, zoals een bouwer die rekent met een goed, een gemiddeld en een slecht jaar. Een scenario is geen voorspelling: de echte vraag kan hoger of lager zijn. Een uitbreiding in het hoogspanningsnet duurt zes tot tien jaar, dus wie pas begint als de aanvragen binnen zijn, begint te laat.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dilemma',
          title: 'Vooruit bouwen of wachten',
          teach: [
            'De kern van het dilemma: bouw je voor wat zeker is, of voor wat waarschijnlijk komt? Anticiperend investeren (anticipatory investment) bouwt vooruit, met het risico van kabels die jaren ongebruikt blijven; wachten op zekerheid betekent wachtrijen. Voor ongebruikt net betalen klanten via hun tarief mee.\n\nDe ACM zegt dat het nieuwe methodebesluit alle nodige investeringen mogelijk maakt. Dat besluit bepaalt hoeveel een netbeheerder via de tarieven mag ophalen, dus ook hoeveel hij mag bouwen.',
            'Intussen verschuift het probleem. Warmtepompen draaien het hardst op koude winteravonden, dus een korte avondpiek wordt een lange koude winteravond van vele uren. Flexibiliteit, belasting schuiven naar een rustiger moment, helpt dan minder: bij een piek van twee uur kun je belasting naar daarna schuiven, bij een piek van acht uur is er weinig “daarna”.',
          ],
          why: [
            'Het is een afweging tussen twee fouten. Bouw je te vroeg, dan betaal je voor ongebruikt net; bouw je te laat, dan wachten klanten jaren. Bouwen duurt zo lang dat je niet kunt bijsturen als je de vraag ziet komen.',
            'Een warmtepomp draait zolang het koud is, en dat kan de hele avond zijn. Een piek van twee uur kun je verschuiven, maar een piek van acht uur laat geen rustig moment erna over.',
          ],
          simpler: [
            'Bouw je voor wat zeker is of voor wat waarschijnlijk komt? Vooruit bouwen is een school neerzetten voordat de wijk vol zit: lukt het niet, dan liggen er jaren lege kabels. Wachten betekent wachtrijen. Klanten betalen via hun tarief ook voor een net dat nog leeg is. De ACM zegt dat het nieuwe methodebesluit alle nodige investeringen mogelijk maakt.',
            'Een korte regenbui wacht je af, een regendag niet. Zo is een korte avondpiek iets anders dan een koude winteravond van vele uren met draaiende warmtepompen. Flexibiliteit, belasting naar later schuiven, helpt bij een piek van twee uur, want er is een daarna. Bij een piek van acht uur is er weinig daarna.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'workload',
          title: 'De transitie is je werkvoorraad',
          teach: [
            'Voor een consultant bij een netbeheerder is de energietransitie geen achtergrond maar de werkvoorraad: meer aansluitingen, meer verzwaringen, schaarse monteurs.',
            'Experts discussiëren of Nederland te veel tegelijk wil: elektrificatie van industrie en woningen, wind op zee, waterstof en woningbouw. Ze willen allemaal net, terwijl monteurs en materiaal schaars zijn. Prioriteren en tempo maken horen daarom bij elkaar.\n\nEen scherpe vraag: “Welk scenario zit onder dit plan, en wat doen we als het hoger of lager uitvalt?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een wijk van 600 woningen hangt aan vier netstations van 400 kVA, samen 1.600 kVA. Vandaag is de piek zo’n 900 kVA, 56% daarvan. De gemeente wil de wijk binnen tien jaar van het gas af, en Netbeheer Nederland noemt zo’n 5 kW per woning als nieuw gemiddelde. Dat zou de piek op zo’n 3.000 kVA brengen, bijna twee keer de capaciteit.',
            ask: 'De verbouwing loopt in fasen over tien jaar. Adviseer je alles in één keer te verzwaren, of stap voor stap, en wat vraag je eerst?',
            reveal: 'Die groei vraagt zo’n acht netstations van 400 kVA in plaats van vier, of vijf van 630 kVA, plus zwaardere kabels in de straat.\n\nDe keuze: alles in één keer verzwaren tijdens de gasvrije verbouwing (de straat gaat toch open), of stap voor stap meegroeien met het tempo van de warmtepompen. Stap voor stap volgt de echte vraag en voorkomt stations die jaren ongebruikt staan. En 5 kW is een gemiddelde: goed geïsoleerde huizen en slim laden kunnen het lager maken. Vraag dus eerst hoe snel de warmtepompen echt komen, en welke signalen ons dat op tijd vertellen.',
          },
          why: [
            'Elke nieuwe warmtepomp, laadpaal en zonnepaneel is een aansluiting of verzwaring die iemand moet doen. De vraag naar werk groeit dus mee met de transitie, terwijl monteurs schaars zijn.',
            'Dezelfde monteurs en transformatoren zijn nodig voor alle ambities tegelijk. Doe je alles tegelijk, dan wacht elk project op het schaarse materiaal van het andere, dus volgorde bepalen is net zo belangrijk als tempo maken.',
          ],
          simpler: [
            'Voor een consultant is de energietransitie geen achtergrond maar de werkvoorraad, zoals een aannemer in een stad vol bouwplaatsen: meer aansluitingen, meer verzwaringen en schaarse monteurs.',
            'Het is als een verhuizing waarbij alle meubels tegelijk door één deur moeten. Industrie, woningen, wind op zee, waterstof en woningbouw willen allemaal net, terwijl monteurs en materiaal schaars zijn. Prioriteren en tempo horen dus bij elkaar. De vraag: welk scenario zit onder dit plan, en wat als het hoger of lager uitvalt?',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het jaarverbruik is nauwelijks gestegen. Het is de piek die we niet meer kwijtkunnen.”',
      recall: [
        {
          q: 'Een planner kiest de transformator voor een wijk op het stroomverbruik per jaar. Alle huizen krijgen een warmtepomp en een laadpaal, en het jaarverbruik daarvan telt hij netjes mee. Waarom kan de transformator toch te klein zijn?',
          options: [
            'Hij moet het drukste moment aankunnen, en een jaartotaal toont dat niet',
            'Hij moet ook het verlies in de kabels leveren, en een jaartotaal mist dat',
            'Hij moet straks ook ’s nachts leveren, en daar is hij niet voor gemaakt',
            'Hij moet vaker aan en uit, en daar kan een transformator slecht tegen',
          ],
          answer: 'Hij moet het drukste moment aankunnen, en een jaartotaal toont dat niet',
          why: 'Een transformator wordt te heet als er op één moment te veel stroom door loopt. Op een koude avond draaien de warmtepompen terwijl de auto’s laden. Dat zie je niet aan een jaartotaal. Verlies in de kabels is er wel, maar klein. Vraag een planner dus naar de piek, niet naar kWh per jaar.',
        },
        {
          q: 'Op een zonnige middag moet een zonnepark op het platteland minder stroom leveren. De eigenaar snapt het niet: “Iedereen heeft toch stroom nodig?” Welke uitleg klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Nederland gebruikt per jaar veel meer stroom dan in 2015', 'De stroom gaat nu van de wijken omhoog naar het hoogspanningsnet', 'Warmtepompen vullen op dit moment de kabels', 'Het dunne net op het platteland kan niet al die stroom afvoeren', 'Nederland maakt op zo’n middag soms meer dan het gebruikt'],
          answers: ['De stroom gaat nu van de wijken omhoog naar het hoogspanningsnet', 'Het dunne net op het platteland kan niet al die stroom afvoeren', 'Nederland maakt op zo’n middag soms meer dan het gebruikt'],
          why: 'Op zonnige middagen kan de opwek het gebruik overtreffen, stroomt het verkeerd om, omhoog naar het hoogspanningsnet, en lopen zonneparken in dunne landelijke netten tegen de grens aan. Het jaarverbruik is sinds 2015 gelijk gebleven, en warmtepompen pieken op koude avonden, niet op zonnige middagen.',
        },
        {
          q: 'Een wijk stapt over op warmtepompen. De netbeheerder wil de piek verlagen door ze een paar uur later te laten draaien. Waarom helpt dat op een koude winteravond minder dan hij hoopt?',
          options: [
            'Warmtepompen draaien vooral overdag',
            'Warmtepompen leveren ’s avonds stroom terug',
            'Een paar uur later is het nog net zo druk',
            'Een warmtepomp kan niet later aangaan',
          ],
          answer: 'Een paar uur later is het nog net zo druk',
          why: 'Een piek van twee uur kun je met schuiven opvangen. Maar op een koude avond hebben de huizen urenlang warmte nodig, dus de piek duurt de hele avond. Dan is er geen rustig uur om het verbruik naartoe te schuiven.',
        },
        {
          q: 'Een ontwikkelaar plant 800 woningen, maar zegt niet wanneer de bouw start. In de buurt vraagt niemand anders om meer stroom, en er zijn genoeg monteurs. Wat is het grootste risico als de netbeheerder het net daar nu al verzwaart?',
          options: [
            'Dat klanten in andere wijken daardoor langer moeten wachten',
            'Dat de kabels verouderd zijn tegen de tijd dat er wordt gebouwd',
            'Dat andere klanten de ruimte innemen voordat de woningen er staan',
            'Dat de kabels jaren ongebruikt liggen terwijl klanten ervoor betalen',
          ],
          answer: 'Dat de kabels jaren ongebruikt liggen terwijl klanten ervoor betalen',
          why: 'Wie vooruit bouwt, gokt op de vraag. Komt die later of kleiner, dan betalen klanten via hun tarief voor net dat niets doet. Langer wachten elders is het grootste risico als monteurs schaars zijn, en dat is hier niet zo. Niet bouwen heeft ook een prijs: dan ontstaat er straks een wachtrij.',
        },
        {
          q: 'Netbeheerder A start een hoogspanningsuitbreiding pas als de aanvragen binnen zijn; netbeheerder B plant op basis van scenario’s voor 2030 tot 2050. Wat is het belangrijkste voordeel van B?',
          options: [
            'B betaalt minder voor de uitbreiding, want scenarioplannen zijn goedkoper te bouwen',
            'B vermijdt het risico op ongebruikte kabels, want scenario’s geven een betrouwbare voorspelling van de vraag',
            'De uitbreiding van B kan eerder klaar zijn, want bouwen duurt zes tot tien jaar',
            'B kan vandaag sneller klanten aansluiten, want vooruit plannen maakt ruimte vrij op het bestaande net',
          ],
          answer: 'De uitbreiding van B kan eerder klaar zijn, want bouwen duurt zes tot tien jaar',
          why: 'Een uitbreiding van het hoogspanningsnet duurt al gauw zes tot tien jaar, en de vraag groeit sneller dan er gebouwd kan worden. Wie op de aanvragen wacht, start die klok te laat. Scenario’s zijn geen voorspelling, dus het risico op ongebruikte kabels blijft.',
        },
        {
          q: 'Een programmamanager zegt: “Elektrificatie van industrie en woningen, wind op zee, waterstof en woningbouw hebben nu allemaal net nodig, dus we doen alles tegelijk.” Welk antwoord is het beste voor een consultant bij de netbeheerder?',
          options: [
            'Vragen welke projecten eerst komen: monteurs en materiaal zijn schaars',
            'Vragen om meer monteurs van andere netbeheerders in de regio, voor hulp',
            'Het eens zijn, want het net volgt de vraag toch wel',
            'De ACM vragen te bepalen welke sector voorgaat',
          ],
          answer: 'Vragen welke projecten eerst komen: monteurs en materiaal zijn schaars',
          why: 'Monteurs en materiaal zijn schaars, dus prioriteren en tempo maken horen bij elkaar. Meer monteurs kunnen helpen, maar ze zijn moeilijk te vinden, en het beantwoordt niet welk werk eerst moet. Alles tegelijk doen en de keuze aan de ACM laten prioriteert geen van beide.',
        },
      ],
      practice: [
        {
          q: 'In een artikel over het volle stroomnet kom je drie dingen tegen: het LAN, II3050 en een nieuwe hoogspanningslijn. Wat is wat?',
          kind: 'match',
          pairs: [
            ['LAN', 'Rijk, netbeheerders en regio’s pakken het volle net samen aan'],
            ['II3050', 'De netbeheerders schetsen hoe het net er in 2030 tot 2050 uit kan zien'],
            ['Een uitbreiding van het hoogspanningsnet', 'Een bouwproject dat al gauw zes tot tien jaar duurt'],
          ],
          why: 'LAN is het Landelijk Actieprogramma Netcongestie: wat we nu samen doen. II3050 zijn toekomstbeelden, om te kiezen wat er gebouwd moet worden. Dat vooruitkijken moet wel: een lijn waar je nu mee begint, is er pas over zes tot tien jaar.',
        },
      ],
      situation: {
        scene: 'Je zit bij Liander in een sessie over het investeringsplan. Een programmamanager zegt: “We plannen op het middenscenario, dat is het veiligst.” Het middenscenario ligt tussen een hoge en een lage inschatting van de vraag.',
        ask: 'Wat vraag je?',
        model: 'Veilig voor welk risico? Als de vraag hoger uitvalt, staan klanten jaren op de wachtrij; als hij lager uitvalt, ligt er ongebruikt net. Welke projecten zijn in alle scenario’s nodig, zodat we die nu starten? En voor de rest: welke signalen, zoals aanvragen of verkochte warmtepompen, laten ons op tijd bijsturen?',
        rubric: [
          'Benoemt beide risico’s: te laat en te vroeg bouwen',
          'Vraagt welke projecten in alle scenario’s nodig zijn',
          'Vraagt naar signalen om tijdig bij te sturen',
        ],
      },
      sayIt: 'Leg een familielid in 60 seconden uit waarom het net vol zit terwijl we niet meer stroom gebruiken dan tien jaar geleden.',
      terms: [
        { term: 'Elektrificatie', def: 'Overstappen van gas, benzine of diesel op stroom, zoals warmtepompen, elektrische auto’s en elektrische boilers.' },
        { term: 'Hernieuwbare bronnen', def: 'Energiebronnen die niet opraken, zoals zon en wind.' },
        { term: 'LAN', def: 'Landelijk Actieprogramma Netcongestie: de gezamenlijke aanpak van Rijk, netbeheerders, ACM en regio’s sinds eind 2022.' },
        { term: 'II3050', def: 'De Integrale Infrastructuurverkenning 2030–2050: scenario’s van de netbeheerders voor het energiesysteem.' },
        { term: 'Anticiperend investeren', def: 'Netcapaciteit bouwen voordat de vraag zeker is, omdat de doorlooptijden lang zijn.' },
        { term: 'Scenario', def: 'Een verhaal over hoe de vraag naar stroom kan uitpakken, hoger of lager; geen voorspelling.' },
      ],
    },
  ],
};

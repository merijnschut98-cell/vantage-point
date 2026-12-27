// eng.power (NL): Motoren, aandrijvingen en perslucht: elektriciteit en energie in de fabriek, elektromotoren, aanlopen en aandrijvingen, perslucht en hydrauliek; 4 onderwerpen × 4 niveaus.
export default {
  lessons: [
    // Onderwerp: Elektriciteit en energie in de fabriek
    {
      id: 'eng.power.basics',
      gist: 'Vermogen (kW) en energie (kWh = kW × tijd) zijn niet hetzelfde; rendementen in een keten vermenigvuldigen zich.',
      title: 'Vermogen, energie en draaistroom',
      pre: [
        {
          q: 'Een pomp trekt 6 uur lang constant 25 kW elektrisch vermogen. Hoeveel energie heeft hij verbruikt?',
          options: ['25 kWh', '4,2 kWh', '150 kW', '150 kWh'],
          answer: '150 kWh',
          why: 'kW is hoe snel de pomp energie gebruikt, kWh is hoeveel hij in totaal gebruikte. Elk uur komt er 25 kWh bij, dus na 6 uur is dat 6 × 25 = 150 kWh. 150 kW kan niet kloppen: dat is een snelheid, en die bleef de hele tijd 25.',
        },
      ],
      parts: [
        {
          id: 'kwh',
          title: 'Vermogen en energie',
          teach: [
            'Vermogen (power) is hoe snel je energie verbruikt, in watt (W) of kilowatt (kW, 1.000 W). Energie is vermogen × tijd, in kWh (kilowattuur). Een motor die 8 uur 15 kW trekt, verbruikt 120 kWh.\n\nDe energierekening rekent in kWh; de netaansluiting en piekkosten gaan over kW. Die twee door elkaar halen is de meest gemaakte fout in energiegesprekken.',
          ],
          why: [
            'Energie is vermogen dat een tijd doorloopt: hoe langer een machine trekt, hoe meer kWh erbij komen. Daarom kan een kleine machine die altijd draait meer energie kosten dan een grote die even aanstaat.',
          ],
          simpler: [
            'Denk aan een kraan en een badkuip. Hoe ver de kraan openstaat, is het vermogen: hoeveel water er per minuut komt. Hoeveel water er na een tijd in de kuip zit, is de energie. De rekening gaat over de volle kuip, de aansluiting over de kraan.',
          ],
          pictures: [{ id: 'eng.power.basics.kwh', alt: 'Tabel met vermogen in kW en energie in kWh: wat elk meet en waarvoor je ervoor betaalt.' }],
          ask: ['r0'],
        },
        {
          id: 'chain',
          title: 'Rendement in een keten',
          teach: [
            'Rendement is nuttige output gedeeld door input. Een motor met 93% rendement zet 93% van zijn elektrische input om in asvermogen; de rest wordt warmte. Verliezen vermenigvuldigen zich in een keten: motor 93%, tandwielkast 95%, pomp 70% geeft 0,93 × 0,95 × 0,70 = 62% van stopcontact tot water.\n\nDe zwakste schakel weegt dus het zwaarst: een slecht gekozen pomp verspilt meer dan een topmotor ooit kan besparen.',
          ],
          why: [
            'Elke schakel laat een deel van wat erin gaat als warmte ontsnappen, en de volgende schakel krijgt alleen wat overblijft. Daarom vermenigvuldigen de rendementen en ligt het totaal onder dat van de zwakste schakel.',
          ],
          simpler: [
            'Een rij mensen geeft een emmer water door. Iedereen morst een beetje, en de volgende krijgt alleen wat nog in de emmer zit. Aan het eind komt minder aan dan de slechtste morser alleen zou overhouden, want de verliezen stapelen zich op.',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwaterpomp moet 11 kW hydraulisch vermogen (het vermogen dat echt in het water gaat) leveren zolang hij draait, 6.000 uur per jaar. De pomp haalt 70% rendement, de motor 92%.\n\nSamen is dat 0,70 × 0,92, zo’n 64%, dus de pomp neemt 17,1 kW elektrisch op: 102.600 kWh per jaar, zo’n €15.400 bij €0,15 per kWh, waarschijnlijk meer dan de pomp heeft gekost.\n\nEen pomp van 80% in plaats van 70% neemt zo’n 15 kW op: ongeveer 13.000 kWh en €2.000 per jaar minder. Rendement is een lopende kostenpost, geen detail op een datasheet.',
          },
          pictures: [{ id: 'eng.power.basics.chain', alt: 'Een keten van motor, tandwielkast en pomp met hun rendement, en het rendement van de hele keten van stopcontact tot water.' }],
          ask: ['r2'],
        },
        {
          id: 'phases',
          title: 'Draaistroom',
          teach: [
            'De industrie draait op draaistroom: drie draden, elk met een spanning die 50 keer per seconde heen en weer slingert (50 Hz), steeds een derde periode na de vorige. In Europa is dat 400 V tussen twee fasen en 230 V tussen een fase en de nul, de retourdraad.\n\nHet elektrisch vermogen van een driefasige belasting is √3 × spanning × stroom × arbeidsfactor (hierna uitgelegd). Een motor die 30 A trekt bij 400 V met een arbeidsfactor van 0,85 neemt zo’n 17,7 kW op.',
          ],
          why: [
            'Drie spanningen die een derde slag achter elkaar aan lopen, leveren samen een gelijkmatig vermogen. De √3 komt doordat je het vermogen op de spanning tussen twee fasen baseert, en die is √3 keer de spanning van fase naar nul.',
          ],
          simpler: [
            'Een roeiboot met meerdere roeiers die elk op een ander moment doorhalen, krijgt steeds een duw en haperen is zeldzaam. Zo geeft elke fase op een eigen moment een duw aan de motor, en samen leveren ze een gelijkmatig vermogen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'factor',
          title: 'De arbeidsfactor',
          teach: [
            'De arbeidsfactor (cos φ) zegt welk deel van de stroom nuttig werk doet; de rest gaat alleen heen en weer om het magnetisch veld van de motor op te bouwen. Een vol belaste motor haalt zo’n 0,8 à 0,9; een licht belaste zakt daar ver onder, met ook een lager rendement.\n\nEen lage arbeidsfactor betekent meer stroom voor hetzelfde werk, dus dikkere kabels en grotere transformatoren. Sommige netcontracten rekenen dat blindvermogen extra af; condensatoren die de veldstroom ter plekke leveren, lossen het op (niveau 3).',
          ],
          why: [
            'Een motor heeft een magnetisch veld nodig, en dat opbouwen vraagt stroom die heen en weer pendelt zonder werk te doen. Die stroom warmt de kabels toch op, dus ze moeten dikker zijn voor hetzelfde nuttige vermogen.',
          ],
          simpler: [
            'Een glas bier met een flinke schuimkraag: je betaalt voor het hele glas, maar drinkt alleen het bier. Het bier is het nuttige werk, het schuim de stroom die alleen heen en weer gaat, en het glas is wat de kabel moet dragen. Veel schuim vraagt een groter glas.',
          ],
          ask: ['r4'],
        },
        {
          id: 'plate',
          title: 'Het typeplaatje',
          teach: [
            'Op het typeplaatje, het metalen plaatje op de behuizing, staat het nominaal vermogen (rated power), en dat is het mechanisch vermogen aan de as, niet de elektrische input, plus spanning, stroom, toerental, arbeidsfactor en rendementsklasse.\n\nIn de praktijk draaien veel motoren ver onder hun nominaal vermogen, vaak op de helft of minder. Een stroomtang (clamp meter) om één kabel geeft in seconden de echte stroom. Noemt iemand “kW”, vraag dan: asvermogen of opgenomen vermogen, nominaal of gemeten?',
          ],
          why: [
            'De fabrikant geeft op wat de motor aan de as kan afgeven zonder te heet te worden. Wat hij uit het net trekt, is meer, want een deel blijft als warmte in de motor zelf achter.',
          ],
          simpler: [
            'Een wielrenner levert aan de trappers maar een deel van wat het lichaam verbrandt; de rest wordt warmte. Het getal op een motorplaatje is wat er in de trappers terechtkomt, het vermogen aan de as, niet de energie die erin gaat.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is een motor van vijftien kW, maar hij trekt er maar negen. Dat is negen kW, geen vijftien, en met een belabberde cos phi.”',
      recall: [
        {
          q: 'Een pers vraagt veel vermogen als hij stoot, en weinig als hij wacht. Hoe bereken je hoeveel energie hij in één dienst heeft verbruikt?',
          options: ['Het hoogste vermogen keer de hele dienst', 'Het vermogen op één moment keer de hele dienst', 'Het vermogen per periode keer de duur, en dat optellen', 'Het vermogen van de aansluiting keer de hele dienst'],
          answer: 'Het vermogen per periode keer de duur, en dat optellen',
          hint: 'Denk aan wat het vermogen doet tijdens de dienst.',
          why: 'Energie is vermogen maal tijd, dus een wisselende belasting tel je deel voor deel. Met het hoogste vermogen kom je te hoog uit, en één meting kan net op een stoot vallen. De aansluiting zegt wat de pers mag vragen, niet wat hij vroeg.',
        },
        {
          q: 'Je hangt een stroomtang om de kabel van een driefasemotor en leest 50 A af. De spanning is 400 V. Je wilt weten hoeveel kW de motor opneemt. Welk gegeven mis je nog?',
          options: ['Hoe snel de motor draait en hoeveel polen hij heeft', 'Hoe zuinig de motor is en welke frequentie het net heeft', 'Welk deel van de stroom echt werk doet: de arbeidsfactor', 'Hoeveel vermogen er op het typeplaatje van de motor staat'],
          answer: 'Welk deel van de stroom echt werk doet: de arbeidsfactor',
          why: 'Een motor trekt ook stroom om zijn magneetveld op te bouwen, en die doet geen werk. Zonder arbeidsfactor schat je dus te hoog. Omdat er drie fasen zijn, vermenigvuldig je ook met √3, ongeveer 1,73. Het typeplaatje zegt wat de motor maximaal hoort te leveren, niet wat hij nu opneemt.',
        },
        {
          q: 'Een aandrijfketen heeft een motor van 96%, een tandwielkast van 94% en een pomp van 65% rendement. Hoe verhoudt het rendement van de hele keten zich tot dat van de pomp?',
          hint: 'Stop er in gedachten 100 in. Volg die één voor één door de drie onderdelen en vergelijk dan met de pomp alleen.',
          options: ['Het is ongeveer gelijk, want de pomp is de zwakste schakel en bepaalt de keten', 'Het ligt hoger, want motor en tandwielkast maken het verlies van de pomp deels goed', 'Het ligt lager, want de verliezen van de drie onderdelen vermenigvuldigen zich', 'Het ligt midden tussen de drie, ongeveer op het gemiddelde'],
          answer: 'Het ligt lager, want de verliezen van de drie onderdelen vermenigvuldigen zich',
          why: 'Rendementen in een keten vermenigvuldigen zich, dus het geheel ligt altijd onder de zwakste schakel: hier zo’n 59% tegen 65% voor de pomp.',
        },
        {
          lintOk: 'kW en kWh door elkaar halen is de bekendste fout bij vermogen; daarom staat dit antwoord erbij.',
          q: 'Op het typeplaatje van een motor staat 30 kW. Wat betekent dat getal?',
          options: ['Het elektrisch vermogen dat hij opneemt', 'Het nominale mechanische vermogen aan de as', 'Het piekvermogen van de motor bij het aanlopen', 'Zijn jaarlijkse energieverbruik in kWh'],
          answer: 'Het nominale mechanische vermogen aan de as',
          why: 'Op een motor staat wat hij kan leveren aan de as, bij volle belasting. Uit het net haalt hij dan iets meer, want een deel wordt warmte. Draait hij op halve kracht, dan gebruikt hij juist veel minder. Aan het plaatje kun je dus niet aflezen wat een motor nu verbruikt.',
        },
        {
          q: 'Een motor trekt stroom die werk doet, en stroom die alleen heen en weer gaat voor zijn magneetveld. De arbeidsfactor zegt hoe groot het nuttige deel is. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Met een hogere arbeidsfactor wordt de motor zelf zuiniger', 'Bij een arbeidsfactor van 1 doet alle stroom nuttig werk', 'Een motor die bijna niets hoeft te doen, heeft een lage arbeidsfactor', 'Door een lage arbeidsfactor gaat de motor langzamer draaien', 'Bij een lage arbeidsfactor loopt er meer stroom door de kabels'],
          answers: ['Bij een arbeidsfactor van 1 doet alle stroom nuttig werk', 'Een motor die bijna niets hoeft te doen, heeft een lage arbeidsfactor', 'Bij een lage arbeidsfactor loopt er meer stroom door de kabels'],
          why: 'Een deel van de stroom gaat heen en weer voor het magneetveld en doet geen werk. Bij een lichte last is dat deel groot, en dan is de arbeidsfactor laag. De motor zelf wordt er niet langzamer of slechter van, maar de kabels en de transformator moeten wel al die stroom aankunnen.',
        },
      ],
      practice: [
        {
          q: 'Je bekijkt met een monteur een elektromotor en zijn stroomverbruik. Er vallen vier woorden. Wat vertelt elk woord je?',
          kind: 'match',
          pairs: [
            ['kW', 'Hoe snel je energie verbruikt'],
            ['kWh', 'Hoeveel energie je in totaal verbruikt'],
            ['Rendement', 'Nuttige output gedeeld door input'],
            ['Typeplaatje', 'Toont het nominale asvermogen van de motor'],
          ],
          why: 'kW is de snelheid, kWh de afstand: een motor van 10 kW die 3 uur draait, verbruikt 30 kWh. Let op bij het typeplaatje: daar staat wat de as levert. Uit het net haalt de motor iets meer, want een deel wordt warmte. Hoeveel meer, zegt het rendement.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabriek. In een energieoverleg zegt iemand: “Onze drie compressoren zijn elk 75 kW, dus 225 kW keer 8.760 uur: bijna 2 miljoen kWh per jaar.”',
        ask: 'Wat vraag je?',
        model: 'Is die 75 kW het asvermogen op het typeplaatje, of het gemeten opgenomen vermogen? Draaien alle drie het hele jaar, en op vollast? Compressoren gaan in last en uit last; het echte verbruik hangt af van de uren per belasting. Kunnen we twee weken een meter op de compressorruimte zetten? Dan weten we de echte kWh, en zien we ook de basislast in het weekend.',
        rubric: [
          'Scheidt het kW op het typeplaatje van het gemeten opgenomen vermogen',
          'Zet vraagtekens bij de uren en de aangenomen belasting',
          'Stelt voor de kWh over een periode te meten',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden het verschil uit tussen kW en kWh, en waarom ze allebei op de rekening staan.',
      terms: [
        { term: 'kW', def: 'Kilowatt, 1.000 W: vermogen, hoe snel je energie gebruikt.' },
        { term: 'kWh', def: 'Kilowattuur: energie, vermogen × tijd; daar rekent de energierekening mee.' },
        { term: 'Rendement', def: 'Nuttige output gedeeld door input; verliezen in een keten vermenigvuldigen zich.' },
        { term: 'Draaistroom', def: 'De industriële voeding: drie wisselspanningen, in Europa 400 V tussen de fasen bij 50 Hz.' },
        { term: 'Arbeidsfactor', def: 'Cos φ: het deel van de stroom dat nuttig werk doet; laag bij licht belaste motoren.' },
        { term: 'Typeplaatje', def: 'Hierop lees je, op de motor zelf, voor welk vermogen, welke spanning, welke stroom en welk toerental hij is gemaakt, en hoe zuinig hij is (IE-klasse).' },
      ],
    },
    {
      id: 'eng.power.energy',
      gist: 'Begin bij het belastingprofiel (basislast, pieken) en kWh per product; verklein eerst de vraag en koop pas dan nieuwe installaties.',
      title: 'Energie in de fabriek: basislast, pieken en kWh per product',
      pre: [
        {
          lintOk: 'Verbruik zonder productie lijkt eerst een meetfout; de les laat zien dat het gewone basislast is.',
          q: 'Een fabriek meet 900 kW tijdens productie en 350 kW op een zondag zonder enige productie. Wat laat die 350 kW vooral zien?',
          options: ['Een fout in de hoofdmeter voor elektriciteit', 'Het vermogen dat de fabriek heeft gecontracteerd', 'De maandpiek waar de netbeheerder voor rekent', 'Wat blijft draaien: deels nodig, deels verspild'],
          answer: 'Wat blijft draaien: deels nodig, deels verspild',
          why: 'Dit heet de basislast. Een deel moet door, zoals koeling, IT en beveiliging. De rest zijn vaak compressoren, ventilatoren en machines die niemand heeft uitgezet. De maandpiek is het hoogste kwartier, en dat valt hier in de productie.',
        },
      ],
      parts: [
        {
          id: 'profile',
          model: { id: 'eng.power.energy.profile', after: 0 },
          title: 'Het belastingprofiel',
          teach: [
            'Begin met het belastingprofiel: het elektriciteitsverbruik per kwartier over een paar weken, uit de meter van de aansluiting of de eigen meters. Drie dingen springen eruit: de basislast, het vermogen als er niks gemaakt wordt; de pieken; en hoe het verbruik met de output meebeweegt.\n\nDe basislast is vaak verrassend hoog, en een deel ervan is te vermijden: compressoren die lekken voeden, afzuiging, verwarming en machines die stationair draaien.',
          ],
          why: [
            'Een meter die elk kwartier leest, legt vast hoe het verbruik door de dag en de week beweegt. Wat blijft staan als er niets gemaakt wordt, is de basislast; wat daar bovenuit steekt zijn de pieken.',
          ],
          simpler: [
            'Loop in een huis om middernacht rond: de koelkast zoemt, de router brandt en de tv staat op stand-by. Dat vaste verbruik is de basislast. Een meter die vaak genoeg leest, laat dat zien en ook wanneer de oven of föhn er een piek bovenop zet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'peak',
          title: 'Piekvermogen en kWh',
          teach: [
            'Energie (kWh) en piekvermogen (kW) worden apart betaald. In Nederland betalen grotere aansluitingen de netbeheerder, het bedrijf dat de lokale kabels beheert, voor het gecontracteerd transportvermogen: het maximale aantal kW dat voor de aansluiting is afgesproken. Daarnaast betalen ze voor de maandpiek, het hoogste kwartier van elke maand.\n\nEén onhandig kwartier, maandagochtend alle grote machines tegelijk aan, kan die kosten voor de hele maand bepalen.',
          ],
          why: [
            'De netbeheerder bouwt kabels en transformatoren voor het hoogste vermogen dat je kunt vragen, niet voor het gemiddelde. Daarom betaal je voor het hoogste kwartier en het afgesproken maximum, ook als je de rest van de maand veel minder trekt.',
          ],
          simpler: [
            'Een pizzeria moet genoeg ovens hebben voor de drukste zaterdagavond, ook al is het op dinsdag rustig. Wie op het drukste moment alle ovens tegelijk aanzet, bepaalt hoeveel ovens er moeten staan. Daarom rekent de eigenaar af op de piek, niet op het gemiddelde.',
          ],
          ask: ['r4'],
        },
        {
          id: 'congestion',
          title: 'Netcongestie',
          teach: [
            'Netcongestie betekent dat het lokale net vol is: de netbeheerder kan op drukke momenten niet meer vermogen transporteren. In veel Nederlandse regio’s is extra kW soms jarenlang gewoon niet beschikbaar.\n\nGespreid opstarten, een batterij of grote verbruikers om beurten schakelen kan een fabriek binnen haar gecontracteerd vermogen houden. Netbeheerders bieden sommige klanten nu ook flexibele contracten: alleen capaciteit op bepaalde uren, tegen een lager tarief.',
          ],
          why: [
            'Een kabel en een transformator kunnen maar een vast maximum aan stroom dragen voordat ze te heet worden. Zit een gebied daar op piekmomenten al tegenaan, dan past er niets bij, hoeveel energie er in totaal ook beschikbaar is.',
          ],
          simpler: [
            'Op een druk spoor kan in de spits geen trein meer bij, hoe graag de vervoerder ook wil. Buiten de spits is er wel ruimte. Zo is het stroomnet niet leeg, maar vol op drukke uren, en wie kan uitwijken naar rustige uren, kan er alsnog gebruik van maken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'intensity',
          title: 'kWh per product',
          teach: [
            'Meet de energie-intensiteit: energie per product, in kWh per ton, per stuk of per m³. Dan wordt energie van overhead een procesgetal waar teams op kunnen sturen.\n\nVergelijk ploegen, producten en lijnen; het verschil tussen de beste en de slechtste runs laat meestal de eerste besparingen zien. Een scherpe vraag: “Waarom gebruikte de nachtploeg 20% meer per ton?”',
          ],
          why: [
            'Het totale verbruik stijgt en daalt met de productie, dus het zegt niets over hoe zuinig er wordt gewerkt. Delen door wat er gemaakt is haalt het volumeverschil weg en laat zien hoeveel energie één product kost.',
          ],
          simpler: [
            'Een bus die veel brandstof verbruikt, is niet per se zuinig of onzuinig: hij kan gewoon ver of vol gereden hebben. Pas als je het verbruik deelt door het aantal passagiers kun je bussen vergelijken. Zo deel je het verbruik van een lijn door wat er werd gemaakt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'order',
          model: { id: 'eng.power.energy.order', after: 0 },
          title: 'De volgorde van aanpak',
          teach: [
            'De gebruikelijke volgorde: uitzetten wat niet nodig is (stationair draaien, weekenden), lekken en verliezen oplossen (perslucht, stoom), terugschroeven wat te hoog staat (druk, temperatuur, toerental), warmte terugwinnen, en pas dan nieuwe installaties kopen.\n\nWarmte elektrificeren met warmtepompen, die laagwaardige warmte opwaarderen tot een bruikbare temperatuur, of elektrische ketels is hét transitieonderwerp, en experts discussiëren over het tempo: het scheelt CO₂, maar vraagt kW die het net misschien niet heeft. Eerst de vraag verkleinen maakt de nieuwe installatie, en de aansluiting die ze nodig heeft, kleiner.',
          ],
          why: [
            'Elke maatregel verkleint wat de volgende nodig heeft. Wat je uitzet of dichtstopt, hoeft niet meer gekocht, gekoeld of aangesloten te worden. Begin je met kopen, dan dimensioneer je op een verbruik dat deels verspild was.',
          ],
          simpler: [
            'Wie verhuist naar een kleiner huis, ruimt eerst de zolder op en gooit weg wat niemand gebruikt. Pas daarna weet je hoe groot het nieuwe huis moet zijn. Zo ook in de fabriek: eerst uit wat niet nodig is en de lekken dicht, en dan pas kijken welke nieuwe installatie nog moet komen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een fabriek trekt 1.200 kW tijdens productie, twee ploegen, vijf dagen per week: 80 uur. De andere 88 uur van de week trekt ze nog 400 kW zonder iets te maken. Dat is zo’n 96.000 kWh in productie-uren tegen 35.200 kWh zonder productie: 27% van alle energie gaat op terwijl er niks gemaakt wordt.\n\nEen nachtelijke ronde vindt compressoren, afzuiging en twee ovens op stand-by. Als de helft van die 400 kW uit kan, scheelt dat bij 50 weken zo’n 880.000 kWh per jaar, ruwweg €132.000 bij €0,15 per kWh, zonder enige investering.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat we het over een warmtepomp hebben: kijk eens naar zondag. Vierhonderd kW en niemand in het gebouw.”',
      recall: [
        {
          q: 'Een fabriek draait in het weekend, als er niets gemaakt wordt, nog op een flinke basislast. Waar vind je het snelst een aanwijzing waar die vandaan komt?',
          options: ['In het gecontracteerd transportvermogen van de netaansluiting', 'In de maandpiek van het hoogste kwartier van vorige maand', 'Bij een ronde buiten productietijd, om te zien wat aan staat', 'In de kWh per ton van de afgelopen maand'],
          answer: 'Bij een ronde buiten productietijd, om te zien wat aan staat',
          why: 'De basislast is vaak vermijdbaar: compressoren die lekken voeden, afzuiging en machines op stand-by. Een ronde buiten productietijd laat dat in een uur zien.',
        },
        {
          q: 'Een fabriek verbruikte deze maand duidelijk minder elektriciteit dan vorige maand en een collega noemt dat een besparing. Hoe reageer je?',
          options: ['Mee eens, als er evenveel werkdagen waren', 'Je vraagt hoeveel er die maand gemaakt is', 'Je vraagt wat stroom die maand kostte', 'Je vraagt hoe hoog de vermogenspiek was'],
          answer: 'Je vraagt hoeveel er die maand gemaakt is',
          hint: 'Bedenk waar een totaal van afhangt, behalve van het rendement.',
          why: 'Een totaal volgt het volume: bij minder producten gaat er minder energie doorheen, ook als ieder product net zoveel kost als eerst. Deel door wat er gemaakt is en vergelijk dat getal. Ook met evenveel werkdagen kan er minder gemaakt zijn. De prijs en de piek beantwoorden een andere vraag.',
        },
        {
          q: 'Een Nederlandse fabriek wil een grote elektrische ketel plaatsen. In haar regio zit het stroomnet vol (netcongestie). Wat vraag je als eerste?',
          options: ['Wordt de stoom goedkoper dan met een gasketel', 'Past hij binnen het afgesproken vermogen', 'Hoeveel kWh hij in een jaar zal verbruiken', 'Hoeveel CO₂ de fabriek ermee bespaart'],
          answer: 'Past hij binnen het afgesproken vermogen',
          why: 'De fabriek heeft met de netbeheerder een maximum aan kW afgesproken. Is het net vol, dan krijgt ze daar voorlopig niets bij, hoe goedkoop de stoom ook is. Past de ketel er niet in, vraag dan of hij kan draaien op uren dat er wel ruimte is.',
        },
        {
          q: 'Een fabriek vraagt een offerte voor een grotere, zuinige compressor. Wat wil je eerst weten?',
          options: ['Of de nieuwe compressor in de ruimte past', 'Hoeveel lucht je nodig hebt als de lekken dicht zijn', 'Welke leverancier de beste servicecontracten biedt', 'Hoe lang de garantie op de nieuwe machine loopt'],
          answer: 'Hoeveel lucht je nodig hebt als de lekken dicht zijn',
          why: 'Een deel van de lucht lekt weg of gaat naar machines die uit kunnen. Koop je op het verbruik van nu, dan is de compressor te groot zodra dat is opgelost. Misschien heb je dan niet eens een nieuwe nodig. Garantie, plaats en service komen daarna.',
        },
        {
          q: 'Gecontracteerd transportvermogen is het vermogen dat een fabriek vooraf met de netbeheerder afspreekt. Welke uitspraken over haar piekvermogen (kW) en verbruik (kWh) kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De piekkosten gaan over het hoogste kwartier van de maand, niet over het jaargemiddelde', 'Zonnepanelen op het dak verlagen het gecontracteerd transportvermogen vanzelf', 'Een onhandig kwartier met veel machines tegelijk kan de kosten van de hele maand bepalen', 'De netbeheerder rekent kWh af, het vermogen in kW speelt daarbij geen rol', 'Het gecontracteerd transportvermogen past zich aan het verbruik van de maand aan'],
          answers: ['De piekkosten gaan over het hoogste kwartier van de maand, niet over het jaargemiddelde', 'Een onhandig kwartier met veel machines tegelijk kan de kosten van de hele maand bepalen'],
          why: 'Vergelijk het met water: je betaalt voor de liters (kWh) en apart voor hoe ver de kraan op zijn drukst openstond (kW). Start alles om zeven uur tegelijk, dan telt dat ene kwartier de hele maand. Machines na elkaar starten helpt dus, ook al gebruik je evenveel kWh. Het contract zelf verandert niet vanzelf mee.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil minder energie gebruiken en vraagt jou de boel te onderzoeken. In welke volgorde pak je dat aan?',
          kind: 'order',
          items: ['Het verbruik per kwartier van een paar weken ophalen', 'In die meetreeks de basislast en de pieken benoemen', 'Een nachtronde doen en uitzetten wat van die basislast niet nodig is', 'Kijken of er dan nog een investering nodig is'],
          why: 'Zonder meetreeks weet je niet waar je moet zoeken. De basislast laat zien hoeveel er doorloopt als er niets gebeurt; met een ronde in de nacht vind je welke apparaten dat zijn. Uitzetten kost bijna niets. Koop je eerder een nieuwe installatie, dan is die te groot voor wat er overblijft.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsklant. Ze willen hun gasketel vervangen door een warmtepomp van 2 MW om CO₂ te besparen. De netbeheerder zegt dat er tot 2030 geen extra transportvermogen beschikbaar is.',
        ask: 'Wat vraag je?',
        model: 'Wat is ons huidige gecontracteerd vermogen en hoe dicht zit onze echte piek daaronder: is er ruimte als we pieken afvlakken of verbruik verschuiven? Hoeveel warmte hebben we echt nodig na het oplossen van verliezen en het terugwinnen van warmte uit koelmachines (chillers) en compressoren? Kan een kleinere warmtepomp met warmteopslag draaien als het net ruimte heeft, met de gasketel als back-up? En heeft de netbeheerder een flexibel of tijdgebonden contract aangeboden?',
        rubric: [
          'Vraagt naar het gecontracteerd vermogen tegenover het echte piekprofiel',
          'Verkleint eerst de warmtevraag: verliezen en warmteterugwinning',
          'Verkent flexibele opties: kleinere installatie, opslag, flexibel netcontract',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een belastingprofiel de eerste stap is in elk energieproject.',
      terms: [
        { term: 'Belastingprofiel', def: 'Het vermogen door de tijd, meestal per kwartier, met basislast en pieken.' },
        { term: 'Basislast', def: 'Het vermogen dat wordt opgenomen als er niks wordt gemaakt.' },
        { term: 'Gecontracteerd transportvermogen', def: 'Het maximale vermogen in kW dat de netbeheerder voor een aansluiting heeft afgesproken te transporteren.' },
        { term: 'Maandpiek', def: 'Het hoogste kwartiervermogen van een maand; grotere Nederlandse aansluitingen betalen ervoor.' },
        { term: 'Netcongestie', def: 'Het lokale net is vol: op drukke momenten geen extra transportvermogen, soms jarenlang.' },
        { term: 'Energie-intensiteit', def: 'Energie per eenheid product, zoals kWh per ton.' },
      ],
    },
    {
      id: 'eng.power.reactive',
      gist: 'Kabels en transformatoren dragen kVA, niet kW; een lage arbeidsfactor kost capaciteit, en een condensatorbank bij frequentieregelaars moet gesperd zijn.',
      title: 'Arbeidsfactor en blindvermogen',
      pre: [
        {
          q: 'Van de stroom van een motor doet maar 80% werk: zijn arbeidsfactor is 0,8. Een andere motor levert evenveel, met een arbeidsfactor van 1,0. Hoeveel stroom loopt er door de kabels van de eerste, vergeleken met de tweede?',
          options: ['Evenveel stroom', '20% minder stroom', '25% meer stroom', '80% meer stroom'],
          answer: '25% meer stroom',
          why: 'Van elke 10 ampère doen er maar 8 werk. Om toch evenveel te leveren is er 1 / 0,8 = 1,25 keer zoveel stroom nodig. Die extra 25% levert niets op, maar maakt kabels en transformator wel warmer.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          model: { id: 'eng.power.reactive.triangle', after: 0 },
          title: 'Drie soorten vermogen',
          teach: [
            'Achter één meter zitten drie soorten vermogen. Werkelijk vermogen (active power), in kW, doet het werk. Blindvermogen, in kvar (kilovoltampère reactief), gaat alleen heen en weer om de magnetische velden van motoren en transformatoren op te bouwen. Schijnbaar vermogen (apparent power), in kVA, is wat kabels en transformatoren moeten dragen.\n\nSamen vormen ze een rechthoekige driehoek: kVA² = kW² + kvar². De arbeidsfactor is kW / kVA. Bij 0,8 vraagt 100 kW 125 kVA, waarvan 75 kvar blind.',
          ],
          why: [
            'Blindstroom en werkstroom lopen een kwart slag uit de pas, dus ze tellen niet gewoon op maar vormen samen een rechthoekige driehoek. De kabel voelt de langste zijde, de kVA, ook al doet maar één kant van de driehoek werk.',
          ],
          simpler: [
            'Iemand trekt een slee schuin omhoog aan een touw. Alleen het deel van de kracht dat langs de grond wijst, brengt de slee vooruit, maar het touw moet de hele schuine kracht dragen. Het werkelijk vermogen doet het werk, en de kabel draagt het schijnbare.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'causes',
          title: 'Waar een lage factor vandaan komt',
          teach: [
            'Een lage arbeidsfactor komt van licht belaste asynchrone motoren, bijna lege transformatoren, lasapparaten en oudere verlichting. Een gewone frequentieregelaar trekt bij 50 Hz weinig blindstroom, maar zijn pulserende stroom verlaagt de totale arbeidsfactor via harmonischen, vervormde golven (het volgende niveau van het onderwerp aandrijvingen).\n\nWat je ziet: een fabriek waar de kVA op de hoofdmeter flink boven de kW ligt, en een transformator die warm loopt terwijl de kW bescheiden lijken.',
          ],
          why: [
            'Een motor met weinig last heeft evengoed zijn volle magnetische veld nodig, dus de blindstroom blijft ongeveer gelijk terwijl het nuttige deel kleiner wordt. Het aandeel blindstroom is daardoor groter bij licht belaste motoren en bijna lege transformatoren.',
          ],
          simpler: [
            'Een bioscoop heeft de verlichting en de projector aan, hoeveel bezoekers er ook zitten. Bij een volle zaal valt dat vaste deel weg tegen de kaartverkoop, bij bijna niemand is het opeens het grootste deel van het verbruik. Zo is het magnetiseren bij een licht belaste motor.',
          ],
          ask: ['r4'],
        },
        {
          id: 'code',
          title: 'Netcode en capaciteit',
          teach: [
            'In Nederland verwacht de netcode (in de Systeemcode elektriciteit 2026, artikel 2.19) dat een aansluiting haar arbeidsfactor tussen 0,85 inductief en 1,0 houdt, tenzij de aansluitovereenkomst iets anders zegt. Daarbuiten rekent de netbeheerder het extra blindverbruik af per kvarh: het tarievenblad 2025 van Stedin noemde bijvoorbeeld €0,017 per kvarh.\n\nZie dat als voorbeeld en check het blad van je eigen netbeheerder. Vaak zit de grotere kostenpost verborgen: kVA vreet transformator- en kabelcapaciteit, en in een congestiegebied is die ruimte schaars.',
          ],
          why: [
            'Het net levert kW, en blindstroom neemt kabelcapaciteit en warmteruimte in zonder iets op te leveren. Daarom stelt de netbeheerder een grens aan de blindstroom die een aansluiting trekt, en rekent hij het meerverbruik af.',
          ],
          simpler: [
            'Een magazijn met planken vol lege dozen: er past niets nuttigs meer bij, hoewel de dozen niets wegen. Blindstroom is zo’n lege doos: hij neemt plaats in op de kabel en de transformator zonder dat er werk meekomt. Daarom let de beheerder erop.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bank',
          title: 'De condensatorbank',
          teach: [
            'De gebruikelijke oplossing is een condensatorbank (capacitor bank): condensatoren die de blindstroom ter plekke leveren, zodat het net dat niet hoeft te doen. Een automatische bank schakelt trappen bij en af als de belasting verandert; een vaste condensator bij één grote motor is de simpele variant.\n\nBereken hem met de tangens van de hoek (tan φ): benodigde kvar = kW × (tan φ nu − tan φ doel). Compenseer niet te veel: een capacitieve arbeidsfactor valt buiten die band, verhoogt de spanning en kan ook worden afgerekend.',
          ],
          why: [
            'Een condensator levert de blindstroom die een motor anders uit het net haalt: de blindstroom van een motor en die van een condensator werken elkaar tegen. Staat de bank bij de belasting, dan hoeft die stroom niet door de kabels.',
          ],
          simpler: [
            'Mensen die elkaar een bal toegooien over de hele zaal, hoeven niets door de zaal te vliegen als ze naast elkaar gaan staan. De motor en de condensator gooien de blindstroom naar elkaar, en door ze bij elkaar te zetten blijft die stroom uit de kabels.',
          ],
          ask: ['r2'],
        },
        {
          id: 'detune',
          title: 'Condensatoren en regelaars',
          teach: [
            'Condensatoren en frequentieregelaars bijten elkaar. De condensatoren en de transformator vormen een resonantiekring, en als die in de buurt van de 5e harmonische (250 Hz) van veel regelaars ligt, schieten de stromen op: zekeringen springen en condensatoren zwellen op.\n\nEen gesperde condensatorbank (detuned capacitor bank, ook verstemde compensatie) heeft per trap een smoorspoel (reactor) in serie, die hem afstemt onder 250 Hz, vaak op zo’n 189 Hz. De scherpe vraag voordat iemand koopt: welke harmonischen staan er op ons net, en is de bank gesperd?',
          ],
          why: [
            'Een condensator en de transformator vormen samen een schommel met een eigen frequentie: de stroom zwelt op als iets er precies op die frequentie tegen duwt. Een spoel in serie verlaagt die frequentie tot onder de harmonischen van de regelaars.',
          ],
          simpler: [
            'Een wijnglas heeft een toon waarop het meetrilt. Zingt iemand precies die toon, dan trilt het steeds harder tot het springt. De bank en de transformator hebben zo’n toon, en de regelaars zingen mee op hun harmonische. De smoorspoel verschuift de toon van de bank.',
          ],
          example: {
            kind: 'faded',
            text: 'Een kunststoffabriek trekt gemiddeld 600 kW bij een arbeidsfactor van 0,78; haar transformator van 1.000 kVA loopt warm en er komt een nieuwe lijn. De netbeheerder rekent blindverbruik af. Het doel is 0,95. De transformator draagt nu zo’n 769 kVA; bij 0,95 zou dat zo’n 632 kVA zijn, dus zo’n 138 kVA ruimte voor de nieuwe lijn. Daarvoor is een bank van zo’n 280 kvar nodig. De helft van de belasting zit op frequentieregelaars.',
            ask: 'Wat voor bank specificeer je, en wat doe je eerst?',
            reveal: 'Een gesperde bank van zo’n 300 kvar in automatische trappen: met de helft van de belasting op regelaars is een gewone bank te riskant, want die kan met de harmonischen in resonantie raken.\n\nEerst komt een week netkwaliteitsmetingen, om te zien welke harmonischen er op het net staan. De winst zit niet alleen in de besparing op blindverbruik, maar vooral in de 138 kVA transformatorruimte voor de nieuwe lijn.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat elektriciens zeggen: “Zet daar niet zomaar een condensatorbank neer. Met al die regelaars gaat hij resoneren op de vijfde. Gesperd, en eerst meten.”',
      recall: [
        {
          q: 'Een transformator kan 1.000 kVA aan. De meter toont maar 640 kW, en toch wordt hij erg warm. De kW-meter telt alleen de stroom die werk doet. Wat verklaart de warmte het best?',
          options: ['Er loopt ook veel stroom die geen werk doet, en die telt wel mee', 'De kW-meter loopt achter, dus het echte vermogen is hoger', 'De transformator zet stroom zonder werk om in extra kW', 'Een transformator hoort boven 60% van zijn vermogen erg warm te worden'],
          answer: 'Er loopt ook veel stroom die geen werk doet, en die telt wel mee',
          why: 'Motoren hebben ook stroom nodig voor hun magneetveld: blindstroom. Die levert geen kW, maar loopt wel door de transformator en verwarmt hem. Alle stroom samen telt in kVA, en daar ligt zijn grens. Staat er veel kVA tegenover weinig kW, dan is de arbeidsfactor laag.',
        },
        {
          q: 'In een fabriek doet een flink deel van de stroom geen werk: de arbeidsfactor is laag. Op de rekening kost dat weinig. Waarom kan het toch tellen als het stroomnet in de buurt vol is?',
          options: ['Die stroom bezet wel ruimte in de kabels en de transformator', 'Die stroom maakt een kWh bij de energieleverancier duurder', 'Die stroom laat de motoren in de fabriek langzamer draaien', 'Die stroom voorkomt dat de meter de maandpiek registreert'],
          answer: 'Die stroom bezet wel ruimte in de kabels en de transformator',
          why: 'Een kabel wordt warm van alle stroom, ook van stroom die geen werk doet. Die neemt dus plaats in die je voor een nieuwe machine nodig hebt. Is het net vol, dan krijg je er geen vermogen bij. Condensatoren kunnen die stroom ter plekke leveren, en dan komt er ruimte vrij.',
        },
        {
          q: 'Motoren trekken ook stroom die geen werk doet. Condensatoren kunnen die ter plekke leveren, zodat hij niet door de kabels van het net hoeft. Wat moet je weten om te bepalen hoe groot de condensatoren moeten zijn?',
          options: ['Het toerental van de motoren en hun aantal polen', 'Het aantal motoren en de leeftijd van de transformator', 'De spanning van het net en de lengte van de kabels', 'Het vermogen in kW, en de arbeidsfactor nu en straks'],
          answer: 'Het vermogen in kW, en de arbeidsfactor nu en straks',
          why: 'Hoe meer kW er draait en hoe verder de arbeidsfactor omhoog moet, hoe meer condensatoren je nodig hebt. De leverancier rekent dat uit in kvar. Vraag niet om een factor van precies 1: als er dan motoren uitgaan, leveren de condensatoren te veel en kan de spanning stijgen.',
        },
        {
          q: 'In een fabriek met veel frequentieregelaars springen steeds de zekeringen van de condensatoren. Die regelaars trekken hun stroom in schokjes. Daardoor lopen er extra, snellere stroomtrillingen door het net (harmonischen). Wat is de waarschijnlijkste oorzaak?',
          options: ['De condensatoren zijn te klein voor het verbruik van de fabriek', 'De motoren op de regelaars trekken bij het starten te veel stroom', 'De condensatoren leveren te veel en sturen stroom terug naar het net', 'De condensatoren versterken de trillingen, zodat er te veel stroom loopt'],
          answer: 'De condensatoren versterken de trillingen, zodat er te veel stroom loopt',
          why: 'Het werkt als een schommel: duw je in het juiste ritme, dan gaat hij steeds hoger. Condensatoren en transformator hebben samen ook zo’n ritme (resonantie). Spoelen vóór de condensatoren verschuiven dat ritme. Grotere zekeringen lossen niets op en zijn gevaarlijk. Motoren op een regelaar starten juist rustig.',
        },
        {
          q: 'De arbeidsfactor zegt welk deel van de stroom echt werk doet. Waardoor wordt die laag in een fabriek? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een dikkere kabel naar de hoofdverdeler', 'Licht belaste asynchrone motoren', 'Transformatoren die bijna leeg lopen', 'Een hoog rendement van de motoren', 'Lasapparaten', 'Oudere verlichting'],
          answers: ['Licht belaste asynchrone motoren', 'Transformatoren die bijna leeg lopen', 'Lasapparaten', 'Oudere verlichting'],
          why: 'Motoren, transformatoren en lasapparaten hebben stroom nodig voor hun magneetveld, en die doet geen werk. Doen ze weinig, zoals een motor met een lichte last, dan is dat het grootste deel. Een dikkere kabel verandert daar niets aan, en een hoog rendement gaat over iets anders: verlies in warmte.',
        },
      ],
      practice: [
        {
          q: 'Drie mensen in een fabriek willen elk iets anders weten over het vermogen. Naar welke eenheid op de meter kijken ze?',
          kind: 'match',
          pairs: [['Een productieleider: hoeveel vermogen gebruiken onze machines echt?', 'kW'], ['Een elektricien: hoeveel vermogen pendelt tussen het net en de motoren, zonder werk te doen?', 'kvar'], ['Een ontwerper: hoe zwaar moeten de kabel en de transformator zijn?', 'kVA']],
          why: 'Denk aan een glas bier: het bier is kW, het schuim kvar en het hele glas kVA. Je betaalt vooral voor het bier, maar het glas moet groot genoeg zijn voor allebei. Hoe meer bier in het glas, hoe hoger de arbeidsfactor. (Precies optellen mag je ze niet: het is een driehoek.)',
        },
      ],
      situation: {
        scene: 'Bij een voedingsfabriek laat de inkoopmanager je een energierekening zien met een regel “blindverbruik” van €1.400 per maand. Een leverancier biedt een condensatorbank van 400 kvar aan, en hij wil deze week tekenen.',
        ask: 'Wat vraag je voordat hij tekent?',
        model: 'Wat zeggen de meetgegevens: kW, kvar en arbeidsfactor per kwartier, niet één maandcijfer? Welke verbruikers veroorzaken het, en hoeveel frequentieregelaars staan er? Met regelaars moet de bank gesperd zijn, en een week netkwaliteitsmetingen geeft ons de grootte en de harmonischen. Is 400 kvar bemeten op zo’n 0,95, zonder capacitief te worden? En maakt het transformatorcapaciteit vrij die we toch nodig hebben?',
        rubric: [
          'Vraagt om kwartierdata van kW, kvar en arbeidsfactor in plaats van één rekening',
          'Noemt harmonischen van regelaars en de noodzaak van een gesperde bank',
          'Toetst de grootte aan een doelarbeidsfactor en de ruimte in de transformator',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden uit wat blindvermogen is, waarom de netbeheerder het afrekent en wat een condensatorbank doet.',
      terms: [
        { term: 'Werkelijk vermogen', def: 'Het deel van het vermogen dat werk doet, in kW.' },
        { term: 'Blindvermogen', def: 'Vermogen dat heen en weer gaat om magnetische velden op te bouwen, in kvar; het doet geen werk maar belast de kabels.' },
        { term: 'Schijnbaar vermogen', def: 'Wat kabels en transformatoren dragen, in kVA: kVA² = kW² + kvar².' },
        { term: 'Condensatorbank', def: 'Condensatoren die blindstroom ter plekke leveren, vaak in automatische trappen, om de arbeidsfactor te verhogen.' },
        { term: 'Gesperde condensatorbank', def: 'Een condensatorbank met per trap een smoorspoel in serie (ook verstemde compensatie), afgestemd onder de 5e harmonische zodat hij niet met regelaars kan resoneren.' },
      ],
    },
    {
      id: 'eng.power.baseline',
      gist: 'De besparing is wat de baseline (vast deel plus productie) voorspelt min het werkelijke verbruik; kWh per ton misleidt bij een basislast.',
      title: 'Energiebaselines en besparingen aantonen',
      pre: [
        {
          q: 'Na een compressorproject daalde het energieverbruik van een fabriek dit jaar met 10%. De productie daalde in hetzelfde jaar met 12%. Wat kun je zeggen over de besparing van het project?',
          options: ['Nog niets: eerst corrigeren voor de productie', 'Het project bespaarde 10% van de fabrieksenergie', 'Het project bespaarde 22% van de fabrieksenergie', 'Het project verhoogde het verbruik met zo’n 2%'],
          answer: 'Nog niets: eerst corrigeren voor de productie',
          why: 'Energie beweegt mee met de productie; zonder baseline die voor volume corrigeert, zegt die 10% niets over het project.',
        },
      ],
      parts: [
        {
          id: 'iso',
          title: 'ISO 50001',
          teach: [
            'ISO 50001 is de norm voor een energiemanagementsysteem: dezelfde plan-do-check-act-cirkel als ISO 9001, toegepast op energie. Het begint met een energiebeoordeling (energy review) die het significant energieverbruik (significant energy use) vindt: de paar gebruikers die domineren, zoals compressoren, ovens en koelmachines (chillers).\n\nPer gebruiker legt het indicatoren, een baseline, doelen en actieplannen vast. Het certificaat aan de muur zegt dat de cirkel bestaat; het bewijst niet dat het verbruik daalde.',
          ],
          why: [
            'Een norm geeft energie een vaste werkwijze: meten, doelen stellen, handelen en controleren, steeds opnieuw. Door eerst de grootste gebruikers aan te wijzen, stop je werk waar de meeste kWh zitten in plaats van overal een beetje.',
          ],
          simpler: [
            'Wie het eigen geld onder controle wil krijgen, schrijft eerst op waar het naartoe gaat. Meestal bepalen een paar grote posten, zoals de huur en de auto, bijna alles. Daar stel je een doel voor en je kijkt elke maand of het lukt. Een energiesysteem doet dat met kWh.',
          ],
          ask: ['r4'],
        },
        {
          id: 'model',
          title: 'Een model, geen kWh per ton',
          teach: [
            'De kWh per ton uit de les over energie misleidt als een fabriek een basislast heeft. In een rustige maand wordt de basislast over minder ton verdeeld, dus stijgt de kWh per ton terwijl niemand slechter werkte.\n\nEen EnPI (energieprestatie-indicator) die als model is opgezet, werkt beter: energie = vast deel + helling × productie (de rechte lijn uit Pompen, stroming en warmte), met regressie gefit op bijvoorbeeld 12 maanden. ISO 50006 geeft richtlijnen. Voeg de buitentemperatuur als graaddagen (degree days) toe waar verwarmen of koelen meetelt.',
          ],
          why: [
            'Een deel van het verbruik loopt door als er niets gemaakt wordt, en een deel groeit met elke ton die erbij komt. Een rechte lijn met een vast deel en een helling volgt dat beter dan één gemiddelde per ton.',
          ],
          simpler: [
            'Een taxirit kost een vast instaptarief plus een bedrag per kilometer. Deel je de rekening door de kilometers, dan lijkt een korte rit duur, terwijl de taxi niet slechter reed. Zo is het in een fabriek: een vast deel plus een deel dat meegroeit met het werk.',
          ],
          ask: ['r1'],
        },
        {
          id: 'baseline',
          model: { id: 'eng.power.baseline.baseline', after: 0 },
          title: 'De energiebaseline',
          teach: [
            'De energiebaseline is dat model voor een referentieperiode. Voor elke latere maand voorspelt het hoeveel energie de fabriek onder de omstandigheden van die maand zou hebben gebruikt. De besparing is het voorspelde verbruik min het werkelijke: vermeden energie.\n\nDat werkt alleen als het model past. Praktijkmensen kijken hoe goed het de referentiedata verklaart, en velen willen een R² (het deel van de variatie dat het model verklaart) van ruwweg 0,75 of meer voordat ze erop vertrouwen.',
          ],
          why: [
            'Het model leert hoe de fabriek zich bij bepaalde productie en weer gedroeg. Wat het voor een latere maand voorspelt, is wat er zonder verandering zou zijn verbruikt; het verschil met de meter is de besparing.',
          ],
          simpler: [
            'Iemand denkt dat nieuwe hardloopschoenen sneller zijn. Je vergelijkt niet met een tijd van lang geleden, maar met wat de loper bij dit weer en deze wind op de oude schoenen had gelopen. Dat verschil is de winst van de nieuwe schoenen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'mv',
          title: 'Meten en verifiëren',
          teach: [
            'Meten en verifiëren (M&V) is de methode om een besparing aan te tonen. Het IPMVP-protocol kent vier opties: A meet de belangrijkste parameter en schat de rest; B meet alles bij het project, met een eigen tussenmeter (submeter); C gebruikt de hoofdmeter van de locatie; D gebruikt een gekalibreerde simulatie.\n\nOptie C werkt alleen als de besparing boven de normale ruis van de meter uitsteekt, vaak genoemd: meer dan zo’n 10% van het verbruik. Verandert de fabriek, komt er een lijn bij, dan krijgt de baseline een vastgelegde correctie.',
          ],
          why: [
            'Een besparing is het verschil tussen twee grote getallen, en meetruis zit op beide. Is het verschil klein, dan verdwijnt het in die ruis, dus meet je dichter bij het project; de hoofdmeter volstaat pas bij een duidelijke besparing.',
          ],
          simpler: [
            'Wie wil weten hoeveel een passagier weegt, kan niet een hele veerboot met en zonder die passagier wegen: de golven en de lading schommelen meer dan het gewicht. Een weegschaal alleen voor die persoon geeft het antwoord. Zo meet je een klein project met een eigen tussenmeter.',
          ],
          ask: ['r2'],
        },
        {
          id: 'traps',
          title: 'Valkuilen bij besparingen',
          teach: [
            'Valkuilen voor experts: twee projecten die dezelfde kWh claimen, een besparing uit de folder van de leverancier in plaats van van een meter, en besparingen die later opgaan aan meer gebruik.\n\nDe Nederlandse energiebesparingsplicht, uitgelegd in Pompen, stroming en warmte, vraagt dezelfde zorg: maatregelen die zich binnen vijf jaar terugverdienen, elke vier jaar gemeld. Een verruiming naar zeven jaar vanaf 2027 is voorgesteld, dus check RVO (Rijksdienst voor Ondernemend Nederland). Een scherpe vraag: “Tegen welke baseline, gecorrigeerd waarvoor, gemeten met welke meter?”',
          ],
          why: [
            'Een besparing telt maar één keer en alleen als ze op een meter te zien is. Een folder meet in een lab, een tweede project kan dezelfde kWh claimen, en lager verbruik kan verdwijnen als er later meer gaat draaien.',
          ],
          simpler: [
            'Een reclame voor gazonvoeding belooft groener gras. Of dat klopt, zie je pas als je een stuk gazon met en een stuk zonder vergelijkt, terwijl weer en water gelijk blijven. Vraag bij elke besparing dus hoe en waartegen ze is gemeten.',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek heeft warmteterugwinning geplaatst. Haar baseline, gefit op het jaar ervoor, voorspelt voor een maand met 1.400 ton zo’n 276.000 kWh. De fabriek verbruikte 255.000 kWh: een besparing van 21.000 kWh, zo’n 7,6%. Het verbruik per ton was in het referentiejaar zo’n 184 kWh en is nu zo’n 182 kWh, nog geen 1% beter.',
            ask: 'Wat zegt dit over het project, en welk cijfer gebruik je om het aan te tonen?',
            reveal: 'De baseline laat een echte besparing van zo’n 7,6% zien. De kWh per ton verbergt het grootste deel ervan, omdat de basislast over minder ton wordt verdeeld.\n\nGebruik dus de besparing volgens de baseline, voorspeld minus werkelijk, en laat zien dat het model de referentiedata goed verklaart.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat energiemanagers zeggen: “De kWh per ton ging omhoog, dus de directie denkt dat we gefaald hebben. Zet het tegen de baseline en we hebben acht procent bespaard.”',
      recall: [
        {
          q: 'Een fabriek kreeg zuinige koeling. In mei gebruikte ze 640 MWh, meer dan de 600 in april. De baseline schat het verbruik zonder de nieuwe koeling. Voor mei, met de productie en het weer van die maand, was dat 700 MWh. Wat leverde de koeling in mei op?',
          options: [
            '60 MWh: er was 700 verwacht en er werd 640 gebruikt',
            'Niets: het verbruik ging met 40 MWh omhoog',
            '100 MWh: de voorspelling lag zoveel boven april',
            'Onbekend: daarvoor heb je mei van vorig jaar nodig',
          ],
          answer: '60 MWh: er was 700 verwacht en er werd 640 gebruikt',
          why: 'De besparing is de voorspelling min het echte verbruik: 700 min 640. In mei is meer gemaakt dan in april, dus zonder de nieuwe koeling was het verbruik nog hoger geweest. April zegt daarom weinig, en mei van vorig jaar ook: toen was de productie weer anders. Vraag wel of er in mei verder niets veranderde.',
        },
        {
          q: 'In een maand met weinig productie steeg het energieverbruik per ton. De instellingen, het aantal starts en het weer waren hetzelfde als de maand ervoor. Wat is de waarschijnlijkste reden?',
          options: ['De lijn startte vaker op, en opstarten kost energie', 'De fabriek stookte meer, omdat het buiten kouder was', 'Het vaste verbruik werd verdeeld over minder ton', 'De machines stonden verkeerd ingesteld voor weinig productie'],
          answer: 'Het vaste verbruik werd verdeeld over minder ton',
          why: 'Een fabriek gebruikt ook energie als er weinig uitkomt: verlichting, ventilatie, compressoren. Dat vaste deel, de basislast, blijft, terwijl het aantal ton daalt. Per ton stijgt het dus vanzelf. Vaker opstarten of kouder weer kan het ook verklaren, maar die waren hier gelijk.',
        },
        {
          q: 'Je wilt bewijzen wat een nieuwe compressor bespaart. Er hangt een eigen meter aan die vóór en na het project alle stroom van de compressor meet. Een protocol voor zulke bewijzen (IPMVP) kent vier manieren. Welke gebruik je hier?',
          options: ['Optie A: bij het project één ding meten en de rest schatten', 'Optie B: bij het project zelf alles meten wat telt', 'Optie C: het verbruik van de hele fabriek op de hoofdmeter volgen', 'Optie D: het verbruik nabootsen met een computermodel'],
          answer: 'Optie B: bij het project zelf alles meten wat telt',
          why: 'De meter hangt aan het project en je hoeft niets te schatten. Bij de hoofdmeter kan een drukke maand of een nieuwe lijn je besparing verbergen. Zo’n eigen meter kost wel geld. Is de besparing klein en draait iets heel gelijkmatig, dan kan één meting met een schatting genoeg zijn.',
        },
        {
          q: 'Een leverancier belooft in zijn folder 12% energiebesparing van een nieuw regelsysteem. Je wilt weten of dat cijfer iets zegt over jullie fabriek. Wat is de beste eerste vraag?',
          options: ['Hoeveel fabrieken in onze branche hebben dit systeem al?', 'Waarmee is die 12% vergeleken, en bij welke productie?', 'Wat betalen jullie terug als de 12% niet wordt gehaald?', 'Hoe snel is het systeem met 12% besparing terugverdiend?'],
          answer: 'Waarmee is die 12% vergeleken, en bij welke productie?',
          why: 'Twaalf procent minder dan wat? Maakte de fabriek uit de folder toen ook minder, dan zakte het verbruik vanzelf. Pas als je het uitgangspunt (de baseline) kent, kun je de 12% op jullie leggen. Een garantie is een goede vraag bij het contract, maar ook die heeft een duidelijk uitgangspunt nodig.',
        },
        {
          q: 'ISO 50001 is een norm voor bedrijven die planmatig aan hun energieverbruik willen werken. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een onderzoek dat de grootste energieverbruikers vindt', 'Een garantie dat het verbruik daalt zodra het certificaat er hangt', 'Voor de grote verbruikers een meetgetal, een beginpunt en een doel', 'Actieplannen, en steeds opnieuw kijken of ze hielpen'],
          answers: ['Een onderzoek dat de grootste energieverbruikers vindt', 'Voor de grote verbruikers een meetgetal, een beginpunt en een doel', 'Actieplannen, en steeds opnieuw kijken of ze hielpen'],
          why: 'ISO 50001 is een manier van werken: zoek de grote verbruikers, spreek per verbruiker af hoe je meet en wat het doel is, doe iets en kijk of het hielp. Daarna begin je opnieuw. Het certificaat zegt dat je zo werkt. Of het verbruik echt daalt, zie je alleen aan de metingen.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek heeft een besparingsproject gedaan. In welke volgorde toon je aan wat het in een maand opleverde?',
          kind: 'order',
          items: ['Leg met een periode vóór het project vast hoe verbruik en productie samenhangen: de baseline', 'Meet verbruik en productie in de maand na het project', 'Laat de baseline met die productie voorspellen wat er zonder project was verbruikt', 'Trek het gemeten verbruik van die voorspelling af'],
          why: 'De baseline moet van vóór het project zijn, anders zit de besparing er al in. De voorspelling heeft de productie van de nieuwe maand nodig, dus die meet je eerst. Zo vergelijk je eerlijk: niet met vorige maand, maar met wat deze maand zonder project had gekost.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsfabriek meldt het energieteam 15% besparing uit een programma voor verlichting en compressoren. De productie steeg 5% en de winter was zacht. De plantmanager wil het getal in het jaarverslag zetten.',
        ask: 'Wat vraag je voordat het getal in het verslag komt?',
        model: 'Hoe is die 15% berekend: van de hoofdmeter, of uit de ontwerpcijfers van de projecten? Is er een baseline die corrigeert voor productie en graaddagen, en hoe goed past die op het referentiejaar? Een zachte winter verlaagt het stookverbruik, wat we ook deden. Worden besparingen dubbel geteld tussen verlichting en compressoren? Laten we de besparing tegen de baseline melden, met de methode erbij, zodat ze een audit doorstaat.',
        rubric: [
          'Vraagt of de besparing gemeten is of uit ontwerpcijfers komt',
          'Corrigeert voor productie en weer met een baseline die past',
          'Checkt dubbeltellingen en vraagt de methode te vermelden',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom kWh per ton kan misleiden en hoe een energiebaseline een besparing aantoont.',
      terms: [
        { term: 'ISO 50001', def: 'De norm voor een energiemanagementsysteem: energiebeoordeling, indicatoren, baseline, doelen en een plan-do-check-act-cirkel.' },
        { term: 'Significant energieverbruik', def: 'Een van de paar gebruikers die het grootste deel van de energie van een locatie voor hun rekening nemen, zoals compressoren of ovens.' },
        { term: 'EnPI', def: 'Energieprestatie-indicator: een verhouding of model dat de energieprestatie volgt, het liefst gecorrigeerd voor productie en weer.' },
        { term: 'Energiebaseline', def: 'Een model van het energieverbruik in een referentieperiode, waarmee je voorspelt wat de fabriek later zou hebben gebruikt; het verschil is de besparing.' },
        { term: 'Meten en verifiëren', def: 'De methode om een energiebesparing met metingen aan te tonen; IPMVP kent vier opties, A tot D. Kort: M&V.' },
      ],
    },
    // Onderwerp: Elektromotoren
    {
      id: 'eng.power.motors',
      gist: 'Een asynchrone motor draait iets langzamer dan het synchrone toerental, 120 × frequentie / polen; het verschil heet slip, meestal 1 tot 5%.',
      film: 'eng.power.motors',
      title: 'Asynchrone motoren',
      pre: [
        {
          q: 'In een elektromotor draait een magneetveld rond dat de as meetrekt. Het veld draait 1.500 keer per minuut rond, de as maar 1.460 keer. Hoe komt dat?',
          options: ['De as moet achterlopen, anders trekt het veld hem niet mee', 'De motor is versleten en moet een keer worden nagekeken', 'Het stroomnet levert de motor net iets te weinig spanning', 'De as is eigenlijk te zwaar gemaakt voor deze motor'],
          answer: 'De as moet achterlopen, anders trekt het veld hem niet mee',
          why: 'Draaiden ze even snel, dan zou er geen stroom in het draaiende deel lopen en was er niets dat het meetrekt. Dat verschil heet slip en hoort bij zo’n motor. Bij een lichtere last wordt het kleiner.',
        },
      ],
      parts: [
        {
          id: 'field',
          title: 'Draaiveld en synchroon toerental',
          teach: [
            'De driefasige asynchrone motor (ook kooiankermotor of inductiemotor) drijft de meeste pompen, ventilatoren, transportbanden en compressoren aan: robuust, goedkoop, weinig onderhoud. De stator, het vaste buitendeel met koperen wikkelingen, maakt een draaiend magnetisch veld.\n\nDe rotor, het draaiende deel binnenin op de as, wordt door dat veld meegesleept. Het toerental hangt af van de netfrequentie en het aantal polen: de magnetische polen die de wikkelingen vormen, 2, 4, 6 of meer.',
            'Synchroon toerental, de snelheid van het draaiende veld, = 120 × frequentie / aantal polen. Bij 50 Hz: 2 polen geven 3.000 toeren per minuut, 4 polen 1.500, 8 polen 750.',
          ],
          why: [
            'Drie spoelen in de stator krijgen om de beurt hun piek, waardoor het magnetisch veld rondgaat. De rotor wil dat veld volgen, dus het veld sleept hem mee, en hij kan er niet precies gelijk mee draaien.',
            'Per slag van het net schuift het veld een vast stukje over de polen. Met meer polen is een rondje meer stukjes, dus het veld draait trager; dat staat als deling door het aantal polen in de formule.',
          ],
          simpler: [
            'Draai een sterke magneet onder een houten tafel, en een metalen bout erboven draait mee. De magneet is het draaiende veld van de stator, de bout is de rotor die wordt meegesleept. Bij een motor komt het draaiende veld niet van een magneet, maar van de wikkelingen.',
            'Iemand loopt in een cirkel over tegels en zet steeds even snel een stap naar de volgende. Liggen er veel tegels in de cirkel, dan duurt een rondje lang. Meer polen zijn meer tegels, dus het veld doet er langer over om rond te komen.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'slip',
          title: 'Slip',
          teach: [
            'De rotor draait altijd iets langzamer dan het synchrone toerental: dat verschil is de slip, meestal 1 tot 5%. Zonder slip zou het veld niet door de rotor snijden, en ontstaat er geen stroom en geen koppel. Een 4-polige motor draait zo’n 1.450 tot 1.480 toeren; meer belasting geeft iets meer slip.',
          ],
          why: [
            'Alleen een rotor die ten opzichte van het veld beweegt, ziet een veranderend veld en krijgt daardoor stroom. Draait hij exact mee, dan valt het koppel weg; meer belasting vraagt meer stroom en dus meer verschil.',
          ],
          simpler: [
            'Een schoep in een rivier wordt alleen geduwd als het water sneller gaat dan de schoep. Drijft de schoep precies even snel mee, dan voelt hij geen duw. Moet hij een zwaardere last meetrekken, dan blijft hij verder achter en duwt het water harder.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'torque',
          model: { id: 'eng.power.motors.torque', after: 0 },
          title: 'Koppel en vermogen',
          teach: [
            'Koppel (torque) en vermogen hangen samen via het toerental: vermogen (kW) = koppel (Nm) × toerental (tpm) / 9.550. Een motor van 15 kW op 1.460 toeren levert zo’n 98 Nm. Een tandwielkast verlaagt het toerental en verhoogt het koppel met dezelfde verhouding, min zijn verliezen.\n\nEen motor die duidelijk langzamer draait dan het toerental op zijn typeplaatje, draagt meer dan zijn nominale belasting.',
          ],
          why: [
            'Vermogen is kracht maal snelheid, en bij een draaiende as is dat koppel maal toerental. Een tandwielkast ruilt het ene tegen het andere: draait de uitgaande as langzamer, dan kan hij harder duwen, want er kan geen vermogen bij komen. Hoeveel koppel een motor geeft, hangt af van zijn toerental: uit stilstand het aanloopkoppel, onderweg een hoogste waarde en bij het synchrone toerental niets.',
          ],
          simpler: [
            'Met een breekijzer til je een zware kist op met weinig kracht, maar je hand beweegt over een lange weg terwijl de kist maar een stukje omhoogkomt. Zo ruilt de tandwielkast snelheid tegen kracht: de as draait langzamer en duwt harder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ie',
          title: 'Rendementsklassen',
          teach: [
            'Rendementsklassen lopen van IE1 tot IE5 (IEC 60034-30-1); de IE-klasse staat op het typeplaatje. EU-verordening 2019/1781 eist voor de meeste nieuwe motoren van 0,75 tot 1.000 kW minstens IE3 (sinds juli 2021), en IE4 voor de meeste motoren van 75 tot 200 kW (sinds juli 2023).\n\nEen hogere klasse levert het meest op bij motoren die veel uren draaien: 1% van 75 kW over 6.000 uur is 4.500 kWh per jaar. Het volgende niveau laat zien wanneer.',
          ],
          why: [
            'Een motor met een hoger rendement verliest minder in zijn wikkelingen, zijn plaatstaal en zijn ventilator. Dat komt door meer koper, beter staal en minder wrijving, en elk verlies dat verdwijnt is warmte die niet meer wordt betaald.',
          ],
          simpler: [
            'Een gloeilamp wordt vooral warm en geeft weinig licht, terwijl een ledlamp voor dezelfde hoeveelheid licht veel minder als warmte verliest. Een motor van een hogere klasse is de ledlamp: minder warmte in koper en staal. Dat telt vooral als hij veel uren brandt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ventilatormotor: 4 polen, 50 Hz, 30 kW, typeplaatje 1.470 toeren. Dat geeft een slip van 2% en een nominaal koppel van zo’n 195 Nm.\n\nHet is een oude IE1-motor met zo’n 90% rendement, die 6.000 uur per jaar 25 kW asvermogen levert en daarvoor zo’n 27,8 kW opneemt. Een nieuwe IE3-motor met zo’n 93,6% neemt zo’n 26,7 kW op.\n\nDe besparing is zo’n 1,1 kW: zo’n 6.400 kWh en €960 per jaar bij €0,15. De moeite waard als de oude motor kapotgaat; zelden een reden om een gezonde motor alleen daarvoor te vervangen.',
          },
          ask: ['r4'],
        },
        {
          id: 'wear',
          title: 'Hoe motoren uitvallen',
          teach: [
            'De meeste motorstoringen zitten in lagers en wikkelisolatie. De isolatieklasse geeft de hoogste temperatuur waarvoor de isolatie van de wikkeling gemaakt is: klasse F, de meest gangbare, is 155 °C. Warmte sloopt isolatie: als vuistregel halveert elke 10 °C boven de toegestane temperatuur ruwweg de levensduur van de wikkeling.\n\nLagerproblemen hoor je als gerommel of gejank, warmte voel je aan de behuizing. Experts discussiëren of herwikkelen (rewinding) van een doorgebrande motor loont, of dat een nieuwe IE3 over zijn levensduur goedkoper is. Vraag naar temperatuur, trillingen en starts per uur.',
          ],
          why: [
            'Isolatie is een kunststoflaag die bij hogere temperatuur sneller chemisch afbreekt, en elke stap omhoog versnelt dat. Lagers slijten doordat de smeerfilm verdwijnt of vervuilt, en dat geeft eerst geluid en trilling en daarna warmte.',
          ],
          simpler: [
            'Fruit bederft sneller in een warme keuken dan in een koele kelder: warmte versnelt het afbreken. Zo veroudert de isolatie in een motor. Een lager is als een scharnier zonder olie: eerst piept het, en daarna wordt het warm.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een vierpolige, dus 1.500 synchroon, 1.470 op het plaatje. Draait hij 1.420, dan is hij waarschijnlijk overbelast.”',
      recall: [
        {
          q: 'In een motor draait een magneetveld rond, en de as draait mee. Bij elke trilling van het net schuift dat veld van de ene magneetpool naar de volgende gelijke pool. Motor A heeft 2 polen, motor B 8. Welke draait sneller op hetzelfde net?',
          options: ['Motor B, want meer polen trekken de as harder mee', 'Geen van beide, want ze krijgen dezelfde frequentie', 'Dat hangt van de spanning af: meer spanning is sneller', 'Motor A, want zijn veld maakt per trilling een hele ronde'],
          answer: 'Motor A, want zijn veld maakt per trilling een hele ronde',
          hint: 'Bedenk wat er in de motor verandert als je polen toevoegt.',
          why: 'Bij 2 polen is de volgende gelijke pool een hele ronde verder, bij 8 polen maar een kwart ronde. Op 50 Hz geeft dat een veld van 3.000 tegen 750 toeren per minuut. Meer polen betekent dus langzamer, maar wel met meer koppel bij hetzelfde vermogen.',
        },
        {
          q: 'In een motor draait een magneetveld rond, en de as loopt daar iets op achter. Dat verschil heet slip. De motor krijgt nu een zwaardere last. Wat gebeurt er met de slip?',
          options: ['Die wordt kleiner, want de as komt dichter bij het magneetveld', 'Die blijft gelijk, want hij hangt van het aantal magneetpolen af', 'Die wordt groter, want voor meer kracht moet de as meer achterlopen', 'Die wordt nul, want de as gaat gelijk op met het magneetveld'],
          answer: 'Die wordt groter, want voor meer kracht moet de as meer achterlopen',
          why: 'Een zwaardere last remt de as af. Daardoor schuift het magneetveld sneller langs de as, en dat wekt daar meer stroom op. Die extra stroom geeft de extra kracht. De motor vindt zo vanzelf een iets lager toerental: van 1.480 naar 1.460 toeren bijvoorbeeld.',
        },
        {
          q: 'Een tandwielkast van 10 : 1 zit achter een motor die 11 kW aan de as levert. Wat gebeurt er aan de uitgaande as van de kast?',
          options: ['Het toerental daalt tot ongeveer een tiende en het koppel stijgt ongeveer tien keer', 'Het toerental daalt tot een tiende en het koppel blijft gelijk', 'Het toerental en het koppel dalen allebei tot ongeveer een tiende', 'Het toerental daalt tot een tiende en het vermogen stijgt ongeveer tien keer'],
          answer: 'Het toerental daalt tot ongeveer een tiende en het koppel stijgt ongeveer tien keer',
          why: 'Denk aan een fiets in de lichtste versnelling: je wiel draait langzamer, maar je komt wel de berg op. Een tandwielkast ruilt toerental voor koppel, de draaikracht. Extra vermogen maakt hij niet; er gaat zelfs een klein beetje verloren als warmte. Tien keer langzamer geeft dus bijna tien keer meer koppel.',
        },
        {
          q: 'Een motor draait continu 10 °C warmer dan zijn isolatieklasse toestaat. Wat gebeurt er volgens de gangbare vuistregel met de levensduur van de wikkelisolatie?',
          options: ['Geen effect', 'Die halveert ruwweg', 'Die verdubbelt ruwweg', 'Die daalt met zo’n 10%'],
          answer: 'Die halveert ruwweg',
          why: 'Warmte maakt de isolatie rond de koperdraden sneller oud en bros. De motor valt niet meteen uit, maar gaat wel veel eerder stuk. Is hij 20 °C te warm, dan blijft er nog maar een kwart over. Zoek dus de oorzaak: overbelasting, vuil op de koeling of een te warme ruimte.',
        },
        {
          q: 'Elektromotoren hebben een klasse van IE1 tot IE5, die zegt hoe zuinig ze zijn. Je helpt een fabriek nieuwe motoren kiezen. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['IE1 is het zuinigst en IE5 het minst zuinig', 'De klasse staat op het plaatje op de motor', 'Een motor met een hogere klasse draait sneller', 'Een hogere klasse loont vooral bij motoren die veel uren draaien', 'In de EU mag je de meeste nieuwe motoren nog in IE1 kopen'],
          answers: ['De klasse staat op het plaatje op de motor', 'Een hogere klasse loont vooral bij motoren die veel uren draaien'],
          why: 'Hoe hoger het getal na IE, hoe minder stroom er als warmte verdwijnt: IE5 is dus de zuinigste. Dat verschil telt per draaiuur, dus een motor die dag en nacht draait verdient een hogere klasse sneller terug. In de EU moeten de meeste nieuwe motoren minstens IE3 zijn. Over het toerental zegt de klasse niets.',
        },
      ],
      practice: [
        {
          q: 'Een monteur haalt een elektromotor uit elkaar en legt uit waarom die draait. Hij gebruikt vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Stator', 'Het vaste buitendeel met de wikkelingen'],
            ['Rotor', 'Het draaiende deel op de as'],
            ['Synchroon toerental', 'De snelheid van het draaiende magneetveld'],
            ['Slip', 'Hoeveel langzamer de rotor draait dan het magneetveld'],
          ],
          why: 'De stator staat stil en maakt een magneetveld dat ronddraait. De rotor wordt meegetrokken, maar kan het veld niet helemaal bijhouden: zou hij even snel draaien, dan loopt er geen stroom meer in en valt de trekkracht weg. Daarom staat op een motor 1.460 in plaats van 1.500 toeren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een distributiecentrum. Na het versnellen van de lijn branden de transportbandmotoren om de paar maanden door. Onderhoud koopt steeds dezelfde motoren opnieuw.',
        ask: 'Wat vraag je?',
        model: 'Hoe zwaar zijn de motoren nu belast ten opzichte van hun nominale waarde: gemeten stroom tegen het typeplaatje? Is door het versnellen de overbrenging of de belasting per motor veranderd? Hoe warm worden ze, en starten en stoppen ze nu veel vaker? Elke start verwarmt een motor flink. Dezelfde motor, meer belasting en meer starts geeft dezelfde storing, alleen sneller.',
        rubric: [
          'Vraagt om gemeten stroom of belasting tegen het typeplaatje',
          'Koppelt de versnelling aan belasting, overbrenging en starts per uur',
          'Noemt de motortemperatuur als oorzaak van het falen',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe het toerental van een asynchrone motor tot stand komt en waarom hij slipt.',
      terms: [
        { term: 'Asynchrone motor', def: 'De standaard driefasemotor; de rotor wordt meegesleept door een draaiend magnetisch veld.' },
        { term: 'Rotor', def: 'Het draaiende deel van een motor, op de as, binnen in de vaste stator.' },
        { term: 'Synchroon toerental', def: '120 × frequentie / aantal polen; 1.500 toeren bij 4 polen op 50 Hz.' },
        { term: 'Slip', def: 'Hoeveel langzamer de rotor draait dan het veld, meestal 1 tot 5%.' },
        { term: 'IE-klasse', def: 'Rendementsklasse van een motor van IE1 tot IE5; IE3 is in de EU het minimum voor de meeste nieuwe motoren.' },
        { term: 'Isolatieklasse', def: 'De hoogste temperatuur waarvoor de wikkelisolatie gemaakt is; klasse F is 155 °C.' },
      ],
    },
    {
      id: 'eng.power.sizing',
      gist: 'Meet de motorbelasting; onder zo\'n 40% belasting is een kleinere motor bij vervanging een kandidaat, en een hogere IE-klasse loont bij veel draaiuren.',
      title: 'Motorbelasting, dimensionering en wanneer een betere motor loont',
      pre: [
        {
          q: 'Een motor van 55 kW levert volgens de meting 22 kW aan de as. Hoeveel procent van zijn nominale vermogen is dat?',
          options: ['22%', '55%', '33%', '40%'],
          answer: '40%',
          why: 'Je vergelijkt wat hij doet met wat hij kan: 22 van de 55 is 40%. Hij gebruikt dus nog niet de helft van zijn kracht. Bij vervanging kun je dan vaak een kleinere kiezen. Kijk wel eerst of hij op andere momenten meer moet leveren, bijvoorbeeld bij het aanlopen.',
        },
      ],
      parts: [
        {
          id: 'load',
          title: 'De motorbelasting meten',
          teach: [
            'De motorbelasting (motor load) is het werkelijke asvermogen gedeeld door het nominaal vermogen op het typeplaatje. Een vermogensanalyser (power analyser) die kW meet, is het beste. Een stroomtang, de tangvormige meter die je om één kabel sluit, geeft snel de stroom, maar de stroom daalt niet gelijk op met de belasting: ook onbelast trekt een motor zijn magnetiseringsstroom.\n\nDe slip geeft een ruwe check: gemeten slip gedeeld door de slip op het typeplaatje is ruwweg de belasting.',
          ],
          why: [
            'Een motor trekt altijd zijn magnetiseringsstroom, ook als de as bijna niets doet. Daarom daalt de stroom veel minder dan de belasting, en zegt hij alleen bij hoge belasting iets bruikbaars. Alleen gemeten kW geeft de echte belasting.',
          ],
          simpler: [
            'Een roltrap draait en gebruikt stroom, ook als er niemand op staat. Kijk je alleen naar de stroom, dan lijkt hij zwaarder belast dan hij is. Pas als je meet wat er echt aan werk wordt gedaan, zie je de belasting.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oversize',
          title: 'Overdimensionering',
          teach: [
            'Overdimensionering (oversizing) komt veel voor. De ontwerper neemt marge, de machinebouwer rondt af naar het volgende bouwformaat, en inkoop koopt de maat die op de plank ligt. Veel motoren draaien op halve belasting of minder.\n\nHet rendement blijft bijna vlak van zo’n 50% tot 100% belasting en zakt onder zo’n 40%; de arbeidsfactor zakt sneller. Een motor onder zo’n 40% belasting is een kandidaat voor een kleinere bij vervanging, geen reden om een werkende motor eruit te slopen.',
          ],
          why: [
            'Elke betrokkene rondt naar boven af voor de zekerheid, en die marges stapelen zich op. Een motor is het zuinigst bij hoge belasting; bij lage belasting blijven de vaste verliezen even groot, dus rendement en arbeidsfactor zakken.',
          ],
          simpler: [
            'Wie een jas een maat te groot koopt voor de zekerheid, kan hem nog wel dragen, maar hij zit niet lekker. Zo draait een te grote motor: hij doet zijn werk, maar in een stand waar hij niet op zijn best is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ie',
          title: 'Een hogere IE-klasse',
          teach: [
            'De EU-regels uit de les over asynchrone motoren leggen de bodem: IE3 voor de meeste motoren, IE4 voor de meeste van 75 tot 200 kW. Eén klasse hoger dan de regel loont waar de uren hoog zijn.\n\nDe tabellen van IEC 60034-30-1 laten zien dat de winst kleiner wordt met de grootte: voor een 4-polige motor van 37 kW is IE2 92,7%, IE3 93,9% en IE4 95,2%. Een punt of twee klinkt weinig, maar bij een motor die 7.000 uur per jaar draait, zijn het duizenden kWh.',
          ],
          why: [
            'Het laatste verlies is het moeilijkst weg te halen, dus elke klasse levert een kleiner stapje rendement op dan de vorige. Een rendementspunt telt bij veel draaiuren zwaar, omdat het elk uur opnieuw kW scheelt.',
          ],
          simpler: [
            'Een dun laagje isolatie op een kale zolder bespaart veel stookkosten, een dikke laag er nog bovenop veel minder. Zo levert de stap van een oude naar een nieuwe motorklasse veel op en de stap daarboven minder. Alleen bij veel stookuren loont elke laag.',
          ],
          ask: ['r1'],
        },
        {
          id: 'payback',
          title: 'Terugverdientijd',
          teach: [
            'De terugverdientijd is de extra investering gedeeld door de jaarlijkse kasbesparing. Bespaarde kW = asvermogen × (1 / oud rendement − 1 / nieuw rendement).\n\nBij een storing telt alleen het prijsverschil tussen de klassen, en dan is de betere motor makkelijk te verantwoorden. Eén addertje: een premium motor slipt minder en draait dus iets sneller. Bij een ventilator of centrifugaalpomp verhoogt dat extra toerental het opgenomen vermogen, en dat kan de besparing opeten, tenzij de regelaar het toerental iets verlaagt of de pomp een kleinere waaier krijgt.',
          ],
          why: [
            'Een duurdere motor verdient zijn meerprijs terug uit de energie die hij elk uur minder opneemt. Hoe groter de bespaarde kW en hoe meer uren, hoe sneller dat gaat. Bij een kapotte motor telt alleen het verschil tussen twee klassen.',
          ],
          simpler: [
            'Je koopt een zuiniger koelkast die meer kost, en elk jaar bespaart hij op de stroomrekening. Na een aantal jaren heb je het extra bedrag terug. Moet je de koelkast sowieso vervangen omdat de oude kapot is, dan telt alleen het verschil in prijs.',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwaterpompmotor: 37 kW, 4-polig, gemeten op 30 kW asbelasting, 7.000 uur per jaar. Het is een oude IE2-motor met 92,7% en hij is net kapotgegaan.\n\nOpgenomen vermogen: IE2 zo’n 32,4 kW, IE3 zo’n 31,9 kW en IE4 zo’n 31,5 kW. IE4 tegenover IE3 scheelt zo’n 0,44 kW: ruim 3.000 kWh en ruwweg €460 per jaar bij €0,15.\n\nAls de IE4-motor €900 meer kost dan de IE3, is dat in zo’n 2 jaar terugverdiend. Bij een storing is dat een makkelijke keuze; bij een gezonde motor telt de hele prijs.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'system',
          title: 'Kijk naar het systeem',
          teach: [
            'Experts waarschuwen dat de motor vaak het kleinste deel van het verlies is. De machine die hij aandrijft, de smoorklep en de overbrenging tellen zwaarder: versleten V-snaren slippen, en tandriemen of een directe koppeling verliezen minder.\n\nDe gebruikelijke fout is een oefening motor voor motor die het systeem negeert. Een scherpe vraag: “Wat drijft deze motor aan, hoeveel uur draait hij, en op welke belasting?”',
          ],
          why: [
            'De motor zelf verliest maar een klein deel; wat een smoorklep of een slechte overbrenging verstookt, is vaak veel meer. Een zuiniger motor op een slecht systeem verandert dus weinig aan de rekening.',
          ],
          simpler: [
            'Een knik in een tuinslang bepaalt hoeveel water er komt, niet hoe sterk de pomp is. Zet je een zuinigere pomp aan een slang met een knik, dan win je weinig. Kijk dus eerst waar de energie blijft: in de klep, de riem of de pomp, niet alleen in de motor.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een vijfenvijftig op een klus van tweeëntwintig kilowatt. Als hij weer stukgaat, zetten we er een zevenendertig in, IE4.”',
      recall: [
        {
          q: 'Een te grote motor kun je bij vervanging kleiner kiezen. Welke van deze motoren is daarvoor de sterkste kandidaat?',
          options: ['Een motor van 30 kW die gemeten 9 kW aan de as levert', 'Een motor van 30 kW die gemeten 24 kW aan de as levert', 'Een motor van 30 kW die gemeten 30 kW aan de as levert', 'Een motor van 30 kW die 500 uur per jaar draait'],
          answer: 'Een motor van 30 kW die gemeten 9 kW aan de as levert',
          why: 'Hij gebruikt maar 30% van wat hij kan. Zo’n motor is duurder in aanschaf dan nodig, en onder ongeveer 40% belasting zakt het rendement. Een motor die weinig uren draait kan best te groot zijn, maar dat weet je pas als je de belasting meet, en de besparing is dan klein.',
        },
        {
          q: 'Een IE4-motor bespaart op papier ruim één kW tegenover een IE3-motor. Waar hangt de jaarlijkse besparing dan vooral nog van af?',
          options: ['Van het toerental op het typeplaatje en de netfrequentie', 'Van het aantal draaiuren en de belasting van de motor', 'Van de lengte van de kabel naar de motor', 'Van de spanning waarop de motor is aangesloten'],
          answer: 'Van het aantal draaiuren en de belasting van de motor',
          why: 'Eén kW minder scheelt elk uur dat hij draait één kWh. Bij 500 uur per jaar merk je dat nauwelijks, bij 8.000 uur is het zestien keer zoveel. Draait hij op lage last, dan is de winst in kW ook kleiner. Vraag dus eerst naar de uren en de belasting, dan pas naar de prijs.',
        },
        {
          q: 'Een nieuwe premium motor op een ventilator bespaarde minder dan de rendementswinst beloofde. Wat is de waarschijnlijkste reden?',
          options: ['Zijn hogere IE-klasse verlaagt de arbeidsfactor', 'Hij heeft een dikkere kabel en grotere zekering nodig', 'Hij draait sneller en moet daardoor meer vermogen leveren', 'Hij draait op een lagere voedingsspanning dan eerst'],
          answer: 'Hij draait sneller en moet daardoor meer vermogen leveren',
          why: 'Een zuiniger motor blijft minder achter bij zijn magneetveld en draait daardoor vaak een paar toeren sneller. Een ventilator is daar gevoelig voor: iets sneller draaien kost meteen veel meer vermogen. De motor is dus zuiniger, maar de ventilator vraagt meer. Een andere riemschijf of een regelaar brengt het toerental weer terug.',
        },
        {
          q: 'Een pomp levert te veel water, en een klep houdt een deel tegen. De afdeling wil de goed werkende motor vervangen door een zuinigere (IE4). Wat is de beste vraag?',
          options: ['Welk merk IE4-motor de laagste aanschafprijs heeft in deze maat bij deze dealer', 'Hoeveel jaar de oude motor nog meegaat zonder extra onderhoud', 'Of de motor bij die belasting een hogere isolatieklasse nodig heeft dan de oude', 'Hoeveel uur de pomp draait en hoeveel energie er in de klep verloren gaat'],
          answer: 'Hoeveel uur de pomp draait en hoeveel energie er in de klep verloren gaat',
          why: 'Een zuinigere motor scheelt een paar procent. Maar deze pomp maakt druk die de klep meteen weer wegneemt, en dat kost vaak veel meer. De pomp langzamer laten draaien kan dan meer opleveren dan een nieuwe motor. Het aantal draaiuren zegt hoe zwaar het verlies telt.',
        },
        {
          q: 'Je wilt weten hoe zwaar een motor belast is. Wat heb je aan elk van deze vier manieren?',
          kind: 'match',
          pairs: [
            ['Vermogensanalyser', 'Laat zien hoeveel kW hij nu echt opneemt'],
            ['Stroomtang', 'Gaat snel, maar bij weinig last blijft de waarde vrij hoog'],
            ['Toerental meten', 'Geeft een ruwe schatting: hoe zwaarder de last, hoe langzamer'],
            ['Typeplaatje', 'Zegt wat hij maximaal hoort te leveren, niet wat hij nu doet'],
          ],
          why: 'Een motor trekt altijd stroom voor zijn magneetveld, ook zonder last. Een stroomtang maakt een lichte last dus zwaarder dan hij is. Het toerental zakt maar een paar toeren, dus een kleine meetfout telt zwaar. Wil je een motor vervangen op basis van de uitkomst, meet dan kW.',
        },
      ],
      practice: [
        {
          q: 'Waterpompen kregen zuiniger motoren, die van zichzelf iets sneller draaien. Er stroomt nu meer water dan nodig, en dat vreet de besparing op. Sommige pompen hebben een toerenregelaar, andere niet. Wat helpt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Met regelaar: de pomp rustiger laten starten', 'Met regelaar: de pomp iets langzamer laten draaien', 'Met regelaar: een grotere regelaar plaatsen', 'Zonder regelaar: het pompwiel iets kleiner laten maken', 'Zonder regelaar: een groter pompwiel laten plaatsen'],
          answers: ['Met regelaar: de pomp iets langzamer laten draaien', 'Zonder regelaar: het pompwiel iets kleiner laten maken'],
          why: 'Je moet terug naar de oude hoeveelheid water. Dat kan met minder toeren, of met een kleiner wiel dat per toer minder verplaatst. Een klein beetje sneller kost al veel meer vermogen, dus dit loont. Rustig starten scheelt alleen seconden, en een groter wiel maakt het erger.',
        },
      ],
      situation: {
        scene: 'Bij een drankenfabriek stelt de energiecoördinator voor om alle 140 motoren boven 4 kW in één project te vervangen door IE4-motoren, “om 5% op motorenergie te besparen”.',
        ask: 'Wat vraag je?',
        model: 'Welke van die motoren draaien veel uren, en op welke gemeten belasting? Een motor op een pomp die 7.000 uur draait, is een ander verhaal dan een op een menger die 500 uur draait. Gezonde motoren verdienen zich zelden terug op rendement alleen, dus kunnen we een regel afspreken: bij een storing vervangen door IE4, en kleiner waar de belasting laag is? En waar zitten de grotere verliezen: smoorkleppen, snaren, pompen ver van hun beste punt?',
        rubric: [
          'Vraagt per motor naar uren en gemeten belasting voordat er besloten wordt',
          'Stelt een regel voor om bij storing te vervangen, inclusief kleiner kiezen',
          'Kijkt naar systeemverliezen buiten de motor zelf',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit hoe je ziet of een motor overgedimensioneerd is en wanneer een hogere IE-klasse loont.',
      terms: [
        { term: 'Motorbelasting', def: 'Het werkelijke asvermogen gedeeld door het nominaal vermogen op het typeplaatje.' },
        { term: 'Stroomtang', def: 'Een tangvormige meter die je om één kabel sluit en die de stroom laat zien zonder iets los te halen.' },
        { term: 'Overdimensionering', def: 'Een motor plaatsen die veel groter is dan de belasting vraagt, door opgestapelde veiligheidsmarges; hij draait op lage belasting.' },
        { term: 'Terugverdientijd', def: 'Investering gedeeld door de jaarlijkse kasbesparing.' },
      ],
    },
    {
      id: 'eng.power.protect',
      gist: 'Motorstoringen zitten vooral in lagers en wikkelingen; een thermisch relais beschermt tegen aanhoudende overstroom, en een kleine spanningsonbalans geeft een veel grotere stroomonbalans.',
      title: 'Motorbeveiliging en waarom motoren falen',
      pre: [
        {
          q: 'Het thermisch relais moet een motor uitschakelen als er te lang te veel stroom loopt. Het staat op 30 A, maar op het typeplaatje van de motor staat 22 A. Wat is het risico?',
          options: ['De motor valt bij het starten meteen uit', 'De contacten van het relais branden snel op', 'Oververhitting zonder dat het relais afschakelt', 'De motor draait duidelijk langzamer dan nominaal'],
          answer: 'Oververhitting zonder dat het relais afschakelt',
          why: 'Het relais bewaakt de stroom, zoals een oppas die pas ingrijpt bij 30 A. Maar de motor wordt al te heet als er lang meer dan 22 A loopt. Alles daartussen laat het relais gewoon doorgaan. De isolatie van de wikkeling verbrandt dan langzaam. Zet het relais dus op de stroom van het typeplaatje.',
        },
      ],
      parts: [
        {
          id: 'failures',
          title: 'Waar motoren op falen',
          teach: [
            'Onderzoeken van IEEE en EPRI leggen ruwweg 40% van de motorstoringen bij de lagers en ruwweg 30 tot 35% bij de statorwikkelingen; rotors en de rest delen het restant.\n\nDe oorzaken achter die cijfers: warmte, vuil en water, uitlijnfouten, slechte smering, een slechte voedingsspanning en te veel starts. Lagers bewaak je met trillingsanalyse, thermografie en ultrasoon, uitgelegd in Onderhoud; hoe isolatie veroudert staat in Betrouwbaarheid en assetstrategie. Deze les gaat over de elektrische kant.',
          ],
          why: [
            'Een motor bestaat uit bewegende delen op lagers en een wikkeling die tegen hitte moet kunnen. Wat daar het meest belast wordt, bezwijkt het eerst: lagers door smering en uitlijning, wikkelingen door warmte, vuil en water.',
          ],
          simpler: [
            'Bij een wasmachine gaan meestal het trommellager en de verwarming kapot, niet de kast. Daar zit het werk en de warmte. Bij een motor zijn dat de lagers en de wikkelingen: de ene draait, de andere wordt warm.',
          ],
          ask: ['r4'],
        },
        {
          id: 'relay',
          title: 'Het thermisch relais',
          teach: [
            'Het thermisch relais (overload relay) beschermt de motor tegen te veel stroom gedurende te lange tijd. Het staat ingesteld op de nominale stroom van het typeplaatje. De uitschakelklasse (trip class) zegt hoe snel het reageert: klasse 10 schakelt binnen 10 seconden af bij 7,2 keer de ingestelde stroom (IEC 60947-4-1). Zware starts, een grote ventilator of een breker, vragen klasse 20 of 30.\n\nEen motorbeveiligingsschakelaar combineert overbelasting- en kortsluitbeveiliging in één apparaat. Een afschakeling steeds weer resetten zonder de oorzaak te vinden, verstopt het probleem alleen.',
          ],
          why: [
            'Een motor mag kort veel stroom trekken, maar niet lang: de wikkeling warmt snel op en koelt langzaam af. Het relais telt dat op: bij een grote overstroom schakelt het snel af, bij een kleine pas na lange tijd.',
          ],
          simpler: [
            'Je mag een pan kort op hoog vuur zetten, maar laat je hem lang staan, dan brandt het aan. Het relais is de keukenwekker die dat onthoudt: bij een heel hoog vuur gaat hij snel af, bij een beetje te hoog pas na een lange tijd.',
          ],
          ask: ['r1'],
        },
        {
          id: 'unbalance',
          title: 'Spanningsonbalans',
          teach: [
            'Spanningsonbalans (voltage unbalance) is een verschil tussen de drie fasespanningen. Een kleine spanningsonbalans geeft een veel grotere stroomonbalans, vaak genoemd: 6 tot 10 keer, en extra opwarming van ruwweg 2 × (onbalans in %)² procent, een vuistregel van NEMA: 3% onbalans, zo’n 18% meer opwarming.\n\nBoven 1% adviseert NEMA de motor lager te belasten. Eén fase kwijtraken is erger: de motor kan op twee fasen doordraaien en oververhit raken. Elektronische relais en thermistors, temperatuursensoren in de wikkeling, vangen op wat een simpel relais mist.',
          ],
          why: [
            'Voor de tegendraaiende component van de spanning is een motor bijna een kortsluiting, dus een kleine onbalans geeft grote stromen die niet meedraaien. Die stromen leveren geen koppel maar wel warmte.',
          ],
          simpler: [
            'Een paar mensen dragen een bank en een van hen trekt scheef of tilt hoger. De anderen moeten tegenwerken, samen kost het meer kracht, en de spieren worden warm. Een kleine scheefstand in de spanning geeft zo’n grote tegenwerkende stroom.',
          ],
          ask: ['r0'],
        },
        {
          id: 'megger',
          title: 'De isolatieweerstand meten',
          teach: [
            'Bij de isolatieweerstandsmeting (insulation resistance test) meet je de weerstand van de wikkeling naar het motorhuis met een gelijkspanning, meestal 500 V voor motoren onder 1 kV (IEEE 43). De meter heet vaak gewoon een megger. IEEE 43 adviseert minstens 5 MΩ voor de meeste moderne laagspanningswikkelingen.\n\nDe polarisatie-index (polarization index), de waarde na 10 minuten gedeeld door die na 1 minuut, hoort bij moderne isolatie 2 of meer te zijn. Een dalende trend zegt meer dan één waarde; een vochtige motor na maanden in het magazijn meet laag.',
          ],
          why: [
            'Een droge, schone isolatie laat bijna geen stroom door; vocht, vuil en veroudering geven kleine paden naar het huis. De meter zet hoge gelijkspanning op de wikkeling en leest hoeveel stroom er lekt: hoe lager de weerstand, hoe meer paden.',
          ],
          simpler: [
            'Een dak dat droog is, houdt het water buiten. Wie wil weten of het dak lekt, spuit er water op en kijkt of het binnen druppelt. De megger zet spanning op de isolatie en kijkt hoeveel stroom er toch doorheen sijpelt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een transportbandmotor van 45 kW schakelt zo’n twee keer per week af. Het thermisch relais staat op 80 A; het typeplaatje zegt 81 A. Gemeten bij vollast: fasespanningen 400, 396 en 389 V, een spanningsonbalans van zo’n 1,5%; fasestromen 78, 84 en 71 A, een stroomonbalans van zo’n 8,6%. Isolatieweerstand 1.000 MΩ, polarisatie-index 2,6.',
            ask: 'Waar zoek je de oorzaak van de afschakelingen, en wat is in orde?',
            reveal: 'De stroomonbalans is bijna zes keer de spanningsonbalans. De fase van 84 A zit uur na uur 5% boven de instelling van 80 A, en onbalans verwarmt de wikkeling meer dan de stromen doen vermoeden; veel elektronische relais schakelen ook af op stroomonbalans zelf. Dat verklaart de afschakelingen.\n\nRelaisinstelling en isolatie zijn in orde; zoek een losse klem of een slecht contact op de lage fase, en kijk dan stroomopwaarts naar de voeding.',
          },
          ask: ['r2'],
        },
        {
          id: 'starts',
          title: 'Starts en afschakelingen',
          teach: [
            'Starts verwarmen een motor: bij direct inschakelen trekt hij 6 tot 8 keer de nominale stroom, dus elke start telt als minuten vollast. De fabrikant geeft een maximum aantal starts per uur.\n\nOp een frequentieregelaar bij laag toerental en vol koppel koelt de eigen ventilator van de motor, op de as, veel minder; niveau 4 van het onderwerp aandrijvingen laat de oplossing zien. Een scherpe vraag na elke afschakeling: wat schakelde af, hoe vaak, en is de oorzaak gevonden voor de reset?',
          ],
          why: [
            'Bij het starten loopt een veelvoud van de normale stroom, en de opwarming van de wikkeling groeit met de stroom in het kwadraat. Een start is dus een korte, zware hitteklap die de motor tussen twee starts moet wegkoelen.',
          ],
          simpler: [
            'Een gewichtheffer die een zware stoot tilt, doet dat gemakkelijk. Til je steeds opnieuw achter elkaar, zonder rust, dan raakt de heffer oververhit. Starten is zo’n stoot: zwaar en heet, en tussen de starts moet de motor afkoelen.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat elektriciens zeggen: “Meggeren is goed, het relais staat goed. Eén fase zit zes volt lager en de stroom is alle kanten op. Check de klemmen.”',
      recall: [
        {
          q: 'Een motor trekt in de drie fasen duidelijk verschillende stromen, terwijl het relais op de stroom van het typeplaatje staat. Wat is de eerste stap?',
          options: ['De motor een maat zwaarder kiezen zodat hij minder warm wordt', 'Het thermisch relais een uitschakelklasse hoger zetten, zodat het later afschakelt', 'De lagers smeren en de motor daarna opnieuw starten onder last', 'De fasespanningen meten: een kleine onbalans daar geeft veel stroomonbalans'],
          answer: 'De fasespanningen meten: een kleine onbalans daar geeft veel stroomonbalans',
          why: 'Een kleine spanningsonbalans geeft een veel grotere stroomonbalans en extra opwarming. Zoek eerst of de onbalans in de voeding zit voordat je aan het relais komt.',
        },
        {
          q: 'Een thermisch relais schakelt een motor uit als hij te lang te veel stroom trekt. Op het relais staat “klasse 10”. De motor loopt vast en trekt ruim zeven keer de ingestelde stroom. Wat zegt klasse 10 dan?',
          options: ['Dat het relais uitschakelt bij 10% te veel stroom', 'Dat de motor tien keer per uur mag starten', 'Dat het relais tien minuten wacht met uitschakelen', 'Dat het relais binnen tien seconden uitschakelt'],
          answer: 'Dat het relais binnen tien seconden uitschakelt',
          why: 'De klasse is de langste tijd in seconden bij 7,2 keer de ingestelde stroom. Zo krijgt een normale start net genoeg tijd, terwijl een vastgelopen motor op tijd stopt. Start een machine zwaar en langzaam, zoals een grote ventilator, dan is soms klasse 20 nodig. De motor moet dat wel aankunnen.',
        },
        {
          q: 'Een motor die maanden in een vochtig magazijn stond, gaat worden ingebouwd. Wat moet er eerst gebeuren?',
          options: ['Meten of de isolatie van de wikkeling nog goed is', 'Hem een uur op vollast laten draaien om te drogen', 'Zijn thermisch relais zo’n 20% hoger zetten', 'De lagers smeren en hem meteen starten'],
          answer: 'Meten of de isolatie van de wikkeling nog goed is',
          why: 'Vocht maakt de isolatie rond de koperdraden zwak. Zet je er dan spanning op, dan kan er kortsluiting ontstaan en brandt de motor door. Een vakman meet daarom eerst de isolatieweerstand, met een megger. Is de waarde te laag, dan wordt de wikkeling eerst gedroogd.',
        },
        {
          q: 'Een motor schakelt af bij zijn derde start binnen een uur. Een halfuur later loopt hij weer gewoon. De lijn stopt en start vandaag vaak. Wat doe je?',
          options: ['De beveiliging hoger zetten, zodat hij bij een start aanblijft', 'Opzoeken hoeveel starts per uur hij aankan, en daaronder blijven', 'Hem na een afschakeling resetten, want daarna loopt hij goed', 'De kabels laten nakijken, want drie starts mag geen punt zijn'],
          answer: 'Opzoeken hoeveel starts per uur hij aankan, en daaronder blijven',
          why: 'Bij een directe start trekt een motor even 6 tot 8 keer zijn gewone stroom. Die warmte moet weg zijn voor de volgende start. De beveiliging doet hier dus haar werk. Zet je haar hoger of reset je steeds, dan wordt de motor te heet en kan hij doorbranden.',
        },
        {
          q: 'Een motorbeheerder zoekt de oorzaak van terugkerende motorstoringen in de fabriek. Welke oorzaken zijn gangbaar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een te lage netfrequentie op de motor', 'Slechte smering van de lagers', 'Een te dikke voedingskabel naar de motor', 'Een slechte voedingsspanning', 'Te veel starts per uur'],
          answers: ['Slechte smering van de lagers', 'Een slechte voedingsspanning', 'Te veel starts per uur'],
          why: 'Storingen zitten vooral in lagers en wikkelingen. De oorzaken zijn warmte, vuil en water, uitlijnfouten, slechte smering, een slechte voeding en te veel starts.',
        },
      ],
      practice: [
        {
          q: 'De beveiliging heeft een motor afgeschakeld. In welke volgorde ga je te werk?',
          kind: 'order',
          items: ['Vaststellen welke beveiliging afschakelde en hoe vaak', 'Spanningen, stromen en isolatie meten op wat die melding aanwijst', 'Uit die metingen de oorzaak halen en die wegnemen', 'Het relais resetten en de motor weer starten'],
          why: 'Een afschakeling steeds resetten zonder de oorzaak te vinden, verstopt het probleem alleen. Meten doet een vakbekwaam persoon, en de isolatie meet je met de spanning eraf.',
        },
      ],
      situation: {
        scene: 'Bij een papierfabriek is een pompmotor van 132 kW deze maand vier keer afgeschakeld. Elke keer reset de nachtploeg het thermisch relais en start opnieuw. De onderhoudsmanager wil het relais nu 15% hoger zetten “om die onterechte afschakelingen te stoppen”.',
        ask: 'Wat vraag je?',
        model: 'Wat schakelde er precies elke keer af, overbelasting of iets anders, en bij welke stroom? De instelling verhogen haalt de beveiliging weg, niet de oorzaak. Kunnen we een week de drie fasestromen en -spanningen loggen, om onbalans en belasting te checken? Is de taak van de pomp veranderd, zodat de motor nu echt harder werkt? En wanneer is de isolatie voor het laatst gemeten? Tot we het weten, doet de afschakeling gewoon haar werk.',
        rubric: [
          'Verzet zich tegen een hogere instelling en vraagt wat afschakelde en bij welke stroom',
          'Stelt voor fasestromen en -spanningen te loggen voor onbalans en belasting',
          'Checkt procesveranderingen en de staat van de isolatie',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden uit waarom je een afgeschakelde motor niet steeds reset, en wat je in plaats daarvan checkt.',
      terms: [
        { term: 'Thermisch relais', def: 'Een apparaat, ingesteld op de nominale stroom van het typeplaatje, dat de motor afschakelt bij te veel stroom gedurende te lange tijd.' },
        { term: 'Uitschakelklasse', def: 'De langste tijd die een thermisch relais nodig heeft om af te schakelen bij 7,2 keer de ingestelde stroom: klasse 10 is 10 seconden.' },
        { term: 'Spanningsonbalans', def: 'De grootste afwijking van een fasespanning van het gemiddelde van de drie, als percentage van dat gemiddelde.' },
        { term: 'Isolatieweerstandsmeting', def: 'Een meting met gelijkspanning van de weerstand tussen een wikkeling en het motorhuis, meestal op 500 V bij laagspanningsmotoren.' },
        { term: 'Polarisatie-index', def: 'De isolatiewaarde na 10 minuten gedeeld door die na 1 minuut; 2 of meer bij moderne isolatie.' },
      ],
    },
    {
      id: 'eng.power.motorpolicy',
      gist: 'Bij een motor die veel draait domineert energie de levensduurkosten; beslis repareren of vervangen vooraf, op basis van een motorenbestand.',
      title: 'Een beleid voor repareren of vervangen',
      pre: [
        {
          lintOk: 'Bij een nieuwe motor valt de rekening voor aansluiten op; over 15 jaar is stroom veel meer.',
          q: 'Een motor draait 15 jaar lang het grootste deel van het jaar. Welke kostenpost is over zijn leven meestal het grootst?',
          options: ['Het stroomverbruik', 'Zijn aanschafprijs', 'Reparaties en herwikkelen', 'Installatie en bekabeling'],
          answer: 'Het stroomverbruik',
          why: 'Een motor koop je één keer, maar stroom betaal je elk uur dat hij draait. Over 15 jaar is dat bij veel draaiuren vaak 90% of meer van alles wat hij kost. Kijk bij aankoop dus niet alleen naar de prijs: een iets duurdere, zuiniger motor kan veel goedkoper uitpakken.',
        },
      ],
      parts: [
        {
          id: 'lcc',
          model: { id: 'eng.power.motorpolicy.lcc', after: 0 },
          title: 'Levensduurkosten',
          teach: [
            'Levensduurkosten (life-cycle cost) zijn alle kosten van een asset over zijn leven (Betrouwbaarheid en assetstrategie laat zien hoe je ze verdisconteert). Bij een motor die het grootste deel van het jaar draait, domineert energie: vaak genoemd 90% of meer.\n\nEen motor van 75 kW op vollast, 95% rendement, 6.000 uur per jaar neemt zo’n 474.000 kWh op, ruwweg €71.000 per jaar bij €0,15. De motor zelf kost een paar duizend euro.',
          ],
          why: [
            'Een motor verbruikt elk uur dat hij draait energie, en dat loopt over een lange levensduur op tot ver boven de aanschafprijs. Daardoor domineert het verbruik de kosten, en een paar procent rendement weegt zwaarder dan de prijs.',
          ],
          simpler: [
            'Een goedkope printer is vaak duur in gebruik: de inkt kost over de jaren veel meer dan het apparaat. Bij een motor is de stroom de inkt. De aanschaf is klein vergeleken met wat hij in zijn leven aan energie opneemt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inventory',
          title: 'Het motorenbestand',
          teach: [
            'Een motorenbestand (motor inventory) is de lijst van de motoren in de fabriek, zeg alle boven 7,5 kW: vermogen, IE-klasse, uren, gemeten belasting, kritikaliteit, leeftijd en reparatiegeschiedenis. Sorteer op kWh per jaar en de paar motoren die ertoe doen, springen eruit.\n\nZonder dat bestand wordt elke storing op vrijdagnacht in haast beslist, en het antwoord is wat op de plank ligt of het snelst te repareren is.',
          ],
          why: [
            'Het verbruik van een motor volgt uit zijn vermogen, uren en belasting. Zet je die gegevens voor alle motoren naast elkaar, dan bepalen een paar grote, veel draaiende motoren het grootste deel van de kWh.',
          ],
          simpler: [
            'Een supermarkt sorteert haar producten op omzet en ziet dat een handvol artikelen het grootste deel van de omzet geeft. Daar let ze extra op bij elke bestelling. Zo sorteer je motoren op kWh: de paar rijen bovenaan zijn waar je moet beginnen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'policy',
          title: 'Repareren of vervangen',
          teach: [
            'Een beleid voor repareren of vervangen (repair-or-replace policy) beslist vooraf. Een gangbaar voorbeeld: kleine motoren altijd vervangen, door IE3 of IE4; grotere herwikkelen als de reparatie ruim onder de prijs van een nieuwe motor blijft, een grens die vaak rond de helft ligt, en het energieverlies klein is; anders vervangen, door IE4 waar de uren hoog zijn.\n\nHet beleid legt ook vast wie beslist, en welke motoren eerst een energiecheck krijgen.',
          ],
          why: [
            'Op het moment van de storing is er haast en weinig tijd om te rekenen. Een regel die vooraf heeft gewogen wat reparatie kost, wat energie scheelt en hoeveel de motor draait, geeft meteen het antwoord dat het goedkoopst is.',
          ],
          simpler: [
            'Bij brand is er geen tijd om een uitgang te zoeken, daarom hangt er een vluchtplan. Zo is een beleid voor repareren of vervangen: je weegt de keuze vooraf, rustig, zodat je midden in de storing alleen de regel hoeft te volgen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een ventilatormotor van 90 kW is doorgebrand. Hij draait 7.000 uur per jaar op 75 kW asbelasting. Herwikkelen kost €4.500 en het bedrijf verwacht daarna 94,2% rendement: de motor neemt dan zo’n 79,6 kW op. Een nieuwe IE4-motor kost €9.000 en haalt 96,1%, het IE4-minimum voor zijn grootte: hij neemt zo’n 78,0 kW op. Dat scheelt zo’n 11.000 kWh en ruwweg €1.650 per jaar bij €0,15 per kWh.',
            ask: 'Is de terugverdientijd van de extra €4.500 aanvaardbaar, en wat doe je met de oude motor?',
            reveal: 'De extra €4.500 is in zo’n 2,7 jaar terugverdiend, voor een motor die 15 jaar of langer draait. Vervangen dus, en de oude motor herwikkeld als reserve houden als hij kritiek is.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'rewind',
          title: 'Herwikkelen',
          teach: [
            'Herwikkelen is de verbrande wikkeling van een motor vervangen door nieuw koper. Volgens goede praktijk gedaan, met IEC 60034-23 en de bevindingen van EASA/AEMT, blijft het rendement dicht bij het origineel. Slechte praktijk, zoals de oude wikkeling uitbranden op een ongecontroleerd hoge temperatuur, kan het blikpakket (core) beschadigen en een procentpunt rendement of meer kosten.\n\nKies dus een herwikkelbedrijf dat het blikpakket test en de verliezen voor en na rapporteert.',
          ],
          why: [
            'Bij het uitbranden van de oude wikkeling wordt het blikpakket zo heet dat de isolatie tussen de plaatjes kan verbranden. Dan kunnen er meer kleine stromen door het ijzer lopen, en die geven blijvend extra verlies.',
          ],
          simpler: [
            'Verf van een houten deur afbranden met een heteluchtpistool werkt, maar blijf je te lang op een plek, dan verkoolt het hout eronder. Zo kan het uitbranden van het oude koper het blikpakket aantasten, en de motor loopt daarna blijvend slechter.',
          ],
          ask: ['r2'],
        },
        {
          id: 'standard',
          title: 'Standaardiseren en reserves',
          teach: [
            'Standaardiseer maten en bevestigingen zodat één reservemotor er meerdere dekt, en houd reserves voor de kritieke; hoeveel is een voorraadvraag voor Betrouwbaarheid en assetstrategie. Grote motoren kunnen weken of maanden levertijd hebben.\n\nExperts waarschuwen dat inkoop vaak alleen op prijs koopt, en dat een goed beleid sterft zonder eigenaar. Een scherpe vraag: “Als vannacht een motor van 90 kW doorbrandt, wie beslist dan over herwikkelen of vervangen, en volgens welke regel?”',
          ],
          why: [
            'Een reservemotor kan alleen invallen als zijn maat, as en bevestiging passen. Hoe minder verschillende typen er zijn, hoe meer motoren één reserve dekt, en een kritieke motor met een lange levertijd moet er al liggen voordat hij kapotgaat.',
          ],
          simpler: [
            'Als alle apparaten in huis op hetzelfde soort batterij werken, volstaat een doosje voor de afstandsbediening, de klok en het speelgoed. Is elk apparaat anders, dan moet je van alles in huis halen. Zo dekt één reservemotor meer machines.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Herwikkelen is de halve prijs, maar het is een negentig die het hele jaar draait. De IE4 verdient het verschil in minder dan drie jaar terug. Vervangen, en schrijf de regel op zodat we er volgende keer niet over discussiëren.”',
      recall: [
        {
          q: 'Vier motoren zijn tegelijk kapotgegaan. Bij welke levert een IE4-motor, een extra zuinig type, het meeste op?',
          options: ['Een motor van 4 kW die 1.000 uur per jaar draait', 'Een motor van 110 kW die 6.500 uur per jaar draait', 'Een reservemotor van 90 kW die 200 uur per jaar draait', 'Een motor van 15 kW die 2.000 uur per jaar draait'],
          answer: 'Een motor van 110 kW die 6.500 uur per jaar draait',
          why: 'Een zuinige motor bespaart een paar procent van wat hij verbruikt. Dat is dus het meest bij de motor die het meest verbruikt: groot én bijna altijd aan. De reservemotor is ook groot, maar draait maar 200 uur. Bij de kleine van 4 kW valt er weinig te besparen.',
        },
        {
          q: 'Een fabriek bedenkt pas bij een motorstoring of ze repareert of vervangt. Waarom werkt een lijst van alle motoren met die keuze vooraf beter?',
          options: ['Omdat een doorgebrande motor in de meeste gevallen herwikkeld moet worden', 'Omdat de leverancier bij een storing korting geeft op een nieuwe motor', 'Omdat een herwikkelde motor een hoger rendement heeft dan een nieuwe', 'Omdat je anders in de haast neemt wat er toevallig klaarligt'],
          answer: 'Omdat je anders in de haast neemt wat er toevallig klaarligt',
          why: 'Staat de productie stil, dan wint wat er snel is. Dat kan een oude motor zijn die jarenlang te veel stroom gebruikt. Met een lijst weet je vooraf welke motoren veel draaien en dus een zuinige opvolger verdienen, en kun je die op tijd klaarleggen.',
        },
        {
          q: 'Een oude motor, al lang uit de garantie, moet nieuw koperdraad krijgen. Een goedkoop bedrijf brandt de oude wikkeling eruit op een hoge temperatuur die het niet bewaakt. De motor draait daarna gewoon. Waarom kan dit toch duur worden?',
          options: ['De nieuwe wikkeling is door het branden verzwakt', 'De motor vervalt voor de garantie van de fabrikant', 'De motor vraagt meer stroom, want het ijzer is beschadigd', 'De motor draait langzamer, want het koper is dunner'],
          answer: 'De motor vraagt meer stroom, want het ijzer is beschadigd',
          why: 'In een motor zitten dunne metalen plaatjes met een isolerend laagje ertussen. Wordt dat te heet, dan kan het laagje verdwijnen en lopen er extra stromen door het metaal. De motor gebruikt dan jarenlang meer. De nieuwe wikkeling komt er pas na het uitbranden in. Vraag of het bedrijf de temperatuur bewaakt en vastlegt.',
        },
        {
          q: 'Een grote ventilatormotor is doorgebrand. Hij draait bijna het hele jaar. Er hangt nu een reservemotor, dus er is geen haast. Herwikkelen kost bijna de helft van een nieuwe, zuinige motor. Wat weegt het zwaarst in de keuze?',
          options: ['Welke van de twee het snelst geleverd kan worden', 'Wat het verschil in stroom per jaar gaat kosten', 'Wat de oude motor bij aanschaf heeft gekost', 'Hoeveel lager de rekening voor het herwikkelen is'],
          answer: 'Wat het verschil in stroom per jaar gaat kosten',
          why: 'Bij een motor die zoveel uren draait, is stroom verreweg de grootste kostenpost. Een klein verschil in rendement telt dan elk jaar op, en kan groter worden dan wat je op de reparatie bespaart. Levertijd weegt het zwaarst als de lijn stilstaat. Wat de oude motor ooit kostte, verandert niets meer.',
        },
        {
          q: 'Een fabriek wil minder lang stilstaan bij een motorstoring. Welke maatregelen helpen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Maten en bevestigingen standaardiseren zodat één reservemotor er meerdere dekt', 'De reserves voor kritieke motoren verkopen om voorraadkosten te besparen', 'Reserves aanhouden voor de kritieke motoren', 'Bij inkoop vooral op de laagste prijs sturen', 'Rekening houden met levertijden van weken of maanden bij grote motoren'],
          answers: ['Maten en bevestigingen standaardiseren zodat één reservemotor er meerdere dekt', 'Reserves aanhouden voor de kritieke motoren', 'Rekening houden met levertijden van weken of maanden bij grote motoren'],
          why: 'Stilstand duurt vooral lang als de nieuwe motor nog moet komen, en bij grote motoren kan dat maanden zijn. Ligt er een reserve, dan is het een klus van uren. Hebben motoren dezelfde maat en bevestiging, dan is één reserve genoeg voor meerdere. Reserves verkopen spaart een beetje en kost bij een storing veel.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek legt vooraf vast wat ze doet als er een elektromotor doorbrandt. In dat plan staan vier begrippen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Levensduurkosten', 'Alle kosten over het leven; bij motoren domineert energie'],
            ['Motorenbestand', 'Lijst met vermogen, draaiuren, belasting en belang van elke motor'],
            ['Herwikkelen', 'De wikkeling vervangen door nieuw koper'],
            ['Beleid repareren of vervangen', 'Een beslisregel die vooraf is vastgelegd'],
          ],
          why: 'Gaat een motor stuk, dan is er haast. Staat hij op de lijst, dan weet je meteen hoeveel uur hij draait. De beslisregel zegt dan of herwikkelen nog loont. Die regel kijkt naar de levensduurkosten: bij veel draaiuren is een dure, zuinige motor vaak goedkoper dan een goedkope reparatie.',
        },
      ],
      situation: {
        scene: 'Bij een cementfabriek herwikkelt het onderhoudsteam elke kapotte motor, hoe groot ook, omdat “herwikkelen goedkoper is”. Sommige motoren zijn vier of vijf keer herwikkeld. Niemand weet hoeveel motoren de fabriek heeft.',
        ask: 'Wat stel je voor?',
        model: 'Eerst een motorenbestand van de grotere motoren: vermogen, uren, belasting, IE-klasse en herwikkelgeschiedenis, gesorteerd op kWh. Dan samen met inkoop een geschreven beleid: onder een bepaalde maat altijd vervangen door IE3 of IE4; daarboven herwikkelen vergelijken met een nieuwe IE4 op de energie over de komende jaren, niet alleen op de reparatieprijs. Alleen herwikkelen bij bedrijven die het blikpakket testen. En standaardreserves voor de kritieke motoren.',
        rubric: [
          'Begint met een motorenbestand gesorteerd op energieverbruik',
          'Stelt een geschreven regel voor die energiekosten vergelijkt, niet alleen de reparatieprijs',
          'Regelt de kwaliteit van herwikkelen en reserves voor kritieke motoren',
        ],
      },
      sayIt: 'Leg een inkoopmanager in 60 seconden uit waarom de goedkoopste reparatie vaak de duurste motor oplevert.',
      terms: [
        { term: 'Levensduurkosten', def: 'Alle kosten van een asset over zijn leven: aanschaf, energie, bediening, onderhoud, stilstand en afvoer. Kort: LCC.' },
        { term: 'Motorenbestand', def: 'De lijst van de motoren in een fabriek met vermogen, IE-klasse, uren, belasting, kritikaliteit en reparatiegeschiedenis.' },
        { term: 'Beleid voor repareren of vervangen', def: 'Een vooraf geschreven regel die bepaalt of een kapotte motor herwikkeld of vervangen wordt, en waardoor.' },
        { term: 'Herwikkelen', def: 'De verbrande wikkeling van een motor vervangen door nieuw koper; goed gedaan blijft het rendement dicht bij het origineel.' },
      ],
    },
    // Onderwerp: Aanlopen en aandrijvingen
    {
      id: 'eng.power.drives',
      gist: 'Kies de aandrijving naar de taak: direct inschakelen, softstarter, frequentieregelaar of servo; een softstarter beperkt de aanloopstroom maar geeft minder aanloopkoppel.',
      film: 'eng.power.drives',
      title: 'Motoren aanlopen en regelen',
      pre: [
        {
          q: 'Een motor wordt direct op het net geschakeld. Welke stroom trekt hij in de eerste momenten van het aanlopen?',
          options: ['Eerst ruim onder zijn nominale stroom', 'Vanaf het begin ongeveer zijn nominale stroom', 'Ongeveer 100 keer zijn nominale stroom', 'Ongeveer 6 tot 8 keer zijn nominale stroom'],
          answer: 'Ongeveer 6 tot 8 keer zijn nominale stroom',
          why: 'Zolang de motor stilstaat, remt weinig de stroom af. Pas als hij op toeren komt, zakt de stroom naar normaal. Dat duurt vaak maar een paar seconden, maar het net merkt het: lampen kunnen even dimmen. Met een softstarter loopt de spanning rustig op en is de piek kleiner.',
        },
      ],
      parts: [
        {
          id: 'dol',
          title: 'Direct inschakelen',
          teach: [
            'Direct inschakelen (DOL): een magneetschakelaar, een elektrisch bediende zware schakelaar, zet de motor meteen op het net. Simpel en goedkoop, maar de aanloopstroom is 6 tot 8 keer de nominale stroom, de stroom op het typeplaatje, en het volle koppel klapt als een ruk op de mechaniek.\n\nPrima voor kleine motoren. Bij grote kan het de spanning in de fabriek laten dippen en snaren, koppelingen en tandwielkasten slijten.',
          ],
          why: [
            'Een stilstaande rotor lijkt voor het net op een kortgesloten transformator, dus er loopt een enorme stroom tot de motor op toeren komt. Het koppel bouwt zich ook meteen volledig op, en dat geeft de ruk.',
          ],
          simpler: [
            'Een hond die plotseling uit stilstand wegrent met de riem strak, geeft een ruk aan je arm en schouder. Zo schiet de motor bij direct inschakelen weg: een grote stroom en een harde ruk op de machine, in een klap.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'soft',
          title: 'Softstarter en ster-driehoek',
          teach: [
            'Een softstarter laat de motorspanning in een paar seconden oplopen; dat beperkt de inschakelstroom (inrush current), de stroompiek bij het inschakelen, en de ruk. Het toerental tijdens bedrijf verandert er niet door, en hij geeft minder aanloopkoppel, dus een machine die zwaar belast moet starten kan blijven hangen.\n\nEen ster-driehoekschakeling is de oudere, goedkopere manier: de motor start met zijn wikkelingen in ster, met zo’n een derde van de stroom en het koppel van direct inschakelen, en schakelt dan om naar driehoek. Geschikt voor motoren die zonder veel belasting starten.',
          ],
          why: [
            'Een softstarter laat de spanning langzaam oplopen. Met minder spanning loopt er minder stroom, maar het koppel zakt met het kwadraat van de spanning, dus een zware machine komt slechter van zijn plaats.',
          ],
          simpler: [
            'Een zware draaimolen krijg je niet met een ruk rond; je duwt eerst zachtjes en loopt mee. Duw je te zacht terwijl hij vol kinderen zit, dan komt hij niet van zijn plaats. Zo is een softstarter: zacht voor het net, maar zwak voor een zware start.',
          ],
          ask: ['r3'],
        },
        {
          id: 'vfd',
          title: 'De frequentieregelaar',
          teach: [
            'Een frequentieregelaar (VFD, ook omvormer) verandert de frequentie en daarmee het toerental, traploos. Hij laat de motor ook rustig aanlopen, met vol koppel vanaf een laag toerental en de stroom rond nominaal.\n\nToepassingen: pomp- en ventilatortoerental afstemmen op de vraag, bandsnelheid, procesregeling. Bij een centrifugaalpomp (het gangbare type met een draaiende waaier) of ventilator daalt het vermogen met ruwweg de derde macht van het toerental (de affiniteitswetten, affinity laws): op 80% toerental zo’n half vermogen, al valt de echte besparing lager uit.',
          ],
          why: [
            'Het toerental van het draaiveld is evenredig met de frequentie, dus een regelaar die de frequentie verandert, verandert het toerental. Hij verlaagt de spanning mee, zodat het veld en dus het koppel op peil blijft.',
          ],
          simpler: [
            'De frequentieregelaar is de dirigent van een orkest: hij geeft de maat aan en de motor speelt mee. Dirigeert hij trager, dan draait de motor trager. Hij zorgt ook dat de motor niet schokkend inzet, en dat die vanaf een laag tempo toch kan duwen.',
          ],
          example: {
            kind: 'worked',
            text: 'De motor van 90 kW van een breker (crusher), een machine die steen of schroot vergruist, wordt direct ingeschakeld. Zijn nominale stroom is zo’n 160 A bij 400 V, dus bij de start trekt hij een paar seconden ruwweg 1.000 tot 1.300 A. Elke start laat de spanning in de fabriek dippen: lampen knipperen en twee frequentieregelaars elders vallen uit op onderspanning.\n\nEen softstarter zou de aanloopstroom terugbrengen naar zo’n 3 à 4 keer nominaal, maar de breker moet vaak vol materiaal starten, en met het lagere koppel van een softstarter kan hij blijven hangen. Een frequentieregelaar houdt de stroom rond nominaal en geeft vol koppel vanuit stilstand. Hier past het duurdere apparaat.',
          },
          ask: ['r1'],
        },
        {
          id: 'side',
          title: 'Bijwerkingen van regelaars',
          teach: [
            'Een frequentieregelaar heeft bijwerkingen. Zijn elektronica trekt stroom in pulsen, en dat zet harmonischen (harmonics), vervormde golven, op de voeding van de fabriek. Het snelle schakelen geeft elektrische storing en kan stroom door de motorlagers jagen, die er putjes van krijgen.\n\nAfgeschermde kabels, filters en goede aarding vangen dat op, als ze in het ontwerp zitten. Een veelgemaakte fout: een regelaar die het hele jaar op 50 Hz, vol toeren, staat, en dus alleen een paar procent verlies toevoegt.',
          ],
          why: [
            'Een regelaar zet de netspanning om in gelijkspanning en schakelt die in snelle pulsen weer terug. De ingang trekt stroom in stukken, en de steile spanningsflanken lekken via de motor weg als storing en lagerstroom.',
          ],
          simpler: [
            'Een boorhamer stoot in snelle pulsen: je voelt de trilling in de hele muur en de buren horen het mee. Zo schudt het snelle schakelen van een regelaar aan de voeding en aan de motor.',
          ],
          ask: ['r4'],
        },
        {
          id: 'servo',
          title: 'Servo en de juiste keuze',
          teach: [
            'Een servoregelaar stuurt positie en snelheid precies aan, met een encoder, een sensor op de motoras, die vele keren per seconde de werkelijke positie terugmeldt: robots, pick-and-place, op lengte knippen, verpakkingsmachines. Het gaat om nauwkeurige beweging, niet om energiebesparing.\n\nVraag wat de aandrijving moet doen: alleen aanlopen, op wisselende snelheid draaien, of tot op een tiende millimeter positioneren. Dat antwoord kiest tussen direct inschakelen, softstarter, frequentieregelaar of servo.',
          ],
          why: [
            'Een servo meet steeds waar de as is en vergelijkt dat met waar hij moet zijn. Het verschil stuurt de motor bij, vele keren per seconde, dus hij stopt precies op de plek; een gewone regelaar volgt alleen het toerental.',
          ],
          simpler: [
            'Een kok die de soep steeds proeft en bijkruidt, krijgt de smaak beter te pakken dan een kok die alleen aan het begin afmeet en wegloopt. Zo meet een servo steeds de plek van de as en stuurt bij, terwijl een gewone regelaar alleen de snelheid instelt.',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke keer dat die breker direct inschakelt, dipt de hele hal. Een softstarter trekt hem vol niet, daar moet een regelaar op.”',
      recall: [
        {
          q: 'De motor van een transportband wordt direct op het stroomnet ingeschakeld, zonder regeling ertussen. De band en de koppelingen slijten snel. Hoe kan de start dat verklaren?',
          options: ['De motor zet meteen al zijn kracht op de band', 'De motor draait langzamer dan het net, dus de band slipt', 'De motor heeft weinig kracht bij de start, dus de band schuurt', 'De motor draait eerst te snel, dus de band rekt uit'],
          answer: 'De motor zet meteen al zijn kracht op de band',
          hint: 'Denk aan wat de motor in de eerste seconde met de machine doet.',
          why: 'Zonder regeling krijgt de band het hele aanloopkoppel (de draaikracht bij de start) in één klap. De motor schiet daarbij niet door: hij blijft net onder zijn hoogste toerental. En de kracht bij de start is hoog, niet laag.',
        },
        {
          q: 'Een motor drijft een menger aan. Voor het ene recept moet hij urenlang langzaam draaien, voor het andere snel. Welk apparaat zet je tussen het stroomnet en de motor?',
          options: ['Een schakelaar die de motor uitzet als hij te heet wordt', 'Een softstarter, die de motor rustig op gang brengt', 'Een frequentieregelaar, die elk toerental kan instellen', 'Een ster-driehoekschakeling, die de stroom bij de start beperkt'],
          answer: 'Een frequentieregelaar, die elk toerental kan instellen',
          why: 'Een gewone motor volgt het stroomnet en draait dus altijd ongeveer even snel. Een frequentieregelaar maakt zelf een andere frequentie. Een softstarter en een ster-driehoekschakeling helpen alleen bij het starten; daarna draait de motor op volle snelheid.',
        },
        {
          q: 'Een verpakkingsmachine moet een product vele keren per minuut op een exacte positie stoppen, tot op een tiende millimeter. Welke aandrijving past?',
          options: ['Een direct ingeschakelde motor met rem', 'Een softstarter met een stopramp', 'Een servo met positieterugmelding', 'Een ster-driehoekschakeling met tijdrelais'],
          answer: 'Een servo met positieterugmelding',
          why: 'Een servo meet steeds waar de as staat en stuurt meteen bij als hij te ver of te kort zit. De andere drie weten niet waar het product is. Een rem laat de motor wel stoppen, maar bij een zwaarder product of een versleten rem telkens op een iets andere plek.',
        },
        {
          q: 'Een grote ventilator draait altijd op vol toerental. Als hij direct ingeschakeld wordt, dipt de spanning in de fabriek. Welk apparaat lost die dip het eenvoudigst en goedkoopst op?',
          options: ['Een softstarter', 'Een servoregelaar', 'Een grotere magneetschakelaar', 'Een grotere motor'],
          answer: 'Een softstarter',
          why: 'Een ventilator start met weinig belasting en heeft geen toerenregeling nodig, dus een softstarter beperkt de aanloopstroom tegen lage kosten.',
        },
        {
          q: 'Met een frequentieregelaar kun je het toerental van een motor kiezen. Welke bijwerkingen kan zo’n regelaar hebben? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij verhoogt de aanloopstroom tot 6 à 8 keer de nominale stroom', 'Hij trekt zijn stroom in stoten en vervuilt daarmee het stroomnet', 'Snel schakelen kan stroom door de motorlagers jagen, die er putjes van krijgen', 'Met een regelaar zijn afgeschermde kabels en filters niet meer nodig', 'Hij bespaart ook bij constant koppel evenveel als bij een ventilator'],
          answers: ['Hij trekt zijn stroom in stoten en vervuilt daarmee het stroomnet', 'Snel schakelen kan stroom door de motorlagers jagen, die er putjes van krijgen'],
          why: 'De stroomstoten geven harmonischen: extra golven die kabels en transformatoren verwarmen. Tegen lagerstromen helpt een aardring of een geïsoleerd lager. Afgeschermde kabels en soms filters horen er juist bij. Starten gaat rustig, zonder hoge aanloopstroom. En bij een transportband bespaar je veel minder dan bij een ventilator.',
        },
      ],
      practice: [
        {
          q: 'Een elektromotor kun je op vier manieren aansluiten, van simpel tot duur. Wat krijg je bij elke manier?',
          kind: 'match',
          pairs: [
            ['Direct op het stroomnet', 'Goedkoop, maar bij de start een klap van 6 tot 8 keer de normale stroom'],
            ['Met een softstarter', 'Een rustige start, daarna gewoon volle snelheid'],
            ['Met een frequentieregelaar', 'Elke snelheid die je wilt, ook uren achter elkaar'],
            ['Als servomotor', 'Stoppen op precies de goede plek, door een sensor op de as'],
          ],
          why: 'Kies niet zwaarder dan nodig. Een kleine pomp kan zo het net op. Geeft de start een klap of een spanningsdip, dan is een softstarter genoeg. Moet het toerental tijdens het werk veranderen, dan heb je een regelaar nodig. En alleen als de positie op de millimeter telt, loont een dure servo.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsklant. Een machinebouwer stelt voor frequentieregelaars te zetten op alle 25 transportbandmotoren van een nieuwe lijn, “voor de flexibiliteit”, voor €40.000 extra op de offerte.',
        ask: 'Wat vraag je?',
        model: 'Welke banden moeten tijdens bedrijf echt van snelheid veranderen, bijvoorbeeld om de lijn te balanceren of voor verschillende producten, en welke draaien op één vaste snelheid? Voor de vaste kan direct inschakelen of een softstarter volstaan. Wat doen de harmonischen van 25 regelaars met onze voeding, en wie onderhoudt ze? Kan de offerte de regelaars per band als optie laten zien?',
        rubric: [
          'Vraagt welke banden echt een variabele snelheid nodig hebben',
          'Stelt eenvoudiger aanlopen voor bij banden met vaste snelheid',
          'Noemt bijwerkingen en onderhoud, en vraagt om een uitgesplitste optie',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden het verschil uit tussen een softstarter, een frequentieregelaar en een servoregelaar.',
      terms: [
        { term: 'Direct inschakelen (DOL)', def: 'Een motor meteen op het net zetten; 6 tot 8 keer de nominale stroom bij de start.' },
        { term: 'Magneetschakelaar', def: 'Een elektrisch bediende zware schakelaar die een motor op de voeding zet.' },
        { term: 'Softstarter', def: 'Laat de spanning oplopen om aanloopstroom en ruk te beperken; verandert het toerental niet.' },
        { term: 'Ster-driehoekschakeling', def: 'Start een motor in ster met zo’n een derde van de stroom en het koppel van direct inschakelen, en schakelt dan naar driehoek.' },
        { term: 'Frequentieregelaar', def: 'Regelt het toerental van een motor door de frequentie van de voeding te veranderen; ook wel VFD of omvormer.' },
        { term: 'Servoregelaar', def: 'Een aandrijving met positieterugmelding via een encoder, die positie en snelheid precies regelt.' },
      ],
    },
    {
      id: 'eng.power.vfd',
      gist: 'Een frequentieregelaar bespaart bij een centrifugaalpomp of ventilator, waar het vermogen met ruwweg de derde macht van het toerental daalt, maar nauwelijks bij constant koppel.',
      title: 'Frequentieregelaars en energie: waar ze besparen',
      pre: [
        {
          q: 'Een pomp draait op de helft van zijn toerental, geregeld met een frequentieregelaar. Wat gebeurt er ongeveer met het debiet?',
          options: ['Het blijft gelijk', 'Het daalt tot ongeveer de helft', 'Het daalt tot ongeveer een kwart', 'Het daalt tot ongeveer een achtste'],
          answer: 'Het daalt tot ongeveer de helft',
          why: 'Per omwenteling verplaatst de waaier ongeveer evenveel water. Draait hij half zo snel, dan komt er dus ongeveer half zoveel. Een kwart en een achtste horen er ook bij, maar dan voor iets anders: de druk zakt naar een kwart en het vermogen naar een achtste. Daarom bespaart langzamer draaien zoveel.',
        },
      ],
      parts: [
        {
          id: 'loadtype',
          title: 'Kwadratisch of constant koppel',
          teach: [
            'Of een frequentieregelaar energie bespaart, hangt af van de belasting. Een belasting met kwadratisch koppel (variable torque load), een centrifugaalpomp of ventilator, vraagt bij laag toerental veel minder koppel, dus het vermogen daalt steil met het toerental.\n\nEen belasting met constant koppel (constant torque load), een transportband, een verdringerpomp, een menger of een schroefcompressor, vraagt bij elk toerental ongeveer hetzelfde koppel; het vermogen daalt alleen evenredig met het toerental. Langzamer draaien bespaart weinig, tenzij het werk zelf kleiner wordt.',
          ],
          why: [
            'Bij een pomp of ventilator neemt de weerstand toe met het kwadraat van de stroming, dus bij laag toerental is veel minder koppel nodig. Een band of menger moet bij elk toerental dezelfde wrijving of massa overwinnen.',
          ],
          simpler: [
            'Een volle kruiwagen duw je met ongeveer dezelfde kracht, hoe langzaam je ook loopt. Tegen de wind in lopen wordt veel zwaarder naarmate je sneller gaat. Een band of menger is de kruiwagen, een ventilator of pomp is de wind: bij langzaam lopen vraagt de wind veel minder.',
          ],
          ask: ['r1'],
        },
        {
          id: 'affinity',
          title: 'De affiniteitswetten',
          teach: [
            'Voor een centrifugaalpomp of ventilator zeggen de affiniteitswetten: het debiet schaalt met het toerental, de opvoerhoogte met het toerental in het kwadraat, en het vermogen met het toerental tot de derde. Op 80% toerental krijg je 80% debiet, 64% opvoerhoogte en zo’n 51% vermogen.\n\nOpvoerhoogte (head) is de druk die de pomp maakt, uitgedrukt in meters vloeistof. Pompen die vloeistof moeten optillen of tegen een vaste druk in moeten, besparen minder; Pompen, stroming en warmte legt die statische opvoerhoogte uit en laat de pompkrommen zien.',
          ],
          why: [
            'Het debiet volgt het toerental. De druk volgt het kwadraat, want hij komt uit de snelheid van de vloeistof aan de waaierrand. Het vermogen is debiet maal druk, dus de derde macht.',
          ],
          simpler: [
            'Een handwaaier op een warme dag: zwaai je langzaam, dan voel je weinig wind en kost het nauwelijks moeite. Zwaai je sneller, dan komt er meer lucht en moet je arm veel harder werken, veel meer dan het verschil in snelheid doet vermoeden.',
          ],
          ask: ['r0'],
        },
        {
          id: 'throttle',
          title: 'Smoren of regelen',
          teach: [
            'Het alternatief voor een frequentieregelaar is smoren: een afsluiter dichtknijpen, of een klep bij een ventilator, om het debiet te verlagen terwijl de motor op vol toerental blijft. De afsluiter verstookt de extra opvoerhoogte als verlies.\n\nVoor een besparingsschatting heb je een belastingprofiel nodig: hoeveel uur per jaar op welk debiet. Reken zo’n 3% verlies in de regelaar, en bedenk dat de derdemachtswet optimistisch is: bij laag toerental zakken ook de rendementen van motor en pomp.',
          ],
          why: [
            'Smoren houdt de pomp op volle snelheid en laat de klep de overtollige druk wegnemen, dus de klep verstookt die energie als warmte. Een regelaar laat de pomp zelf minder druk maken, dus er gaat minder energie in.',
          ],
          simpler: [
            'Wie met een voet op het gas en een voet op de rem langzamer wil rijden, werkt tegen zichzelf in en de remmen worden heet. Minder gas geven doet hetzelfde met veel minder energie. Smoren is de rem, een regelaar is minder gas geven.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ventilatieventilator trekt 45 kW bij vol debiet. Hij draait 3.000 uur per jaar op vol debiet en 3.000 uur op 70% debiet, ingesteld met een klep. Met de klep neemt hij op 70% nog zo’n 85% van het volle vermogen op: zo’n 38 kW. Met een frequentieregelaar zou hij daar zo’n 16 kW opnemen, inclusief regelaarverlies. Dat scheelt zo’n 67.000 kWh per jaar.\n\nOp vol debiet voegt de regelaar 3% verlies toe: zo’n 4.000 kWh. Netto is de besparing zo’n 63.000 kWh, ruwweg €9.450 per jaar bij €0,15. Een regelaar van €12.000 verdient zich terug in zo’n 1,3 jaar.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'constant',
          title: 'Constant koppel: andere winst',
          teach: [
            'Bij een belasting met constant koppel verdient een frequentieregelaar zijn plek op een andere manier: rustig aanlopen, snelheid afgestemd op de lijn, minder mechanische slijtage, minder vastlopers. Dat is echte winst, maar geen energie.\n\nBij perslucht volgt een toerengeregelde compressor de vraag in plaats van in nullast te draaien; niveau 3 van het onderwerp perslucht en hydrauliek behandelt dat. Experts discussiëren over het minimumtoerental: te hoog ingesteld bespaart de regelaar bijna niets; te laag kan een pomp ophouden met leveren.',
          ],
          why: [
            'Bij constant koppel moet de motor bij elk toerental dezelfde kracht leveren, dus het vermogen daalt alleen evenredig met het toerental. De winst zit dan in een zachtere start en een snelheid die bij de lijn past.',
          ],
          simpler: [
            'Deeg kneden kost bij elk tempo evenveel kracht per slag, dus langzamer kneden bespaart je weinig. Maar je kunt rustiger beginnen en je tempo afstemmen op de collega naast je. Dat scheelt schokken en slijtage, maar geen energie.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mistakes',
          title: 'De bekende fouten',
          teach: [
            'De bekende fouten: een regelaar die het hele jaar op 50 Hz staat; een bypass die bij een storing is ingeschakeld en nooit teruggezet; een drukinstelling die “voor de zekerheid” hoog staat; en de oude smoorklep die nog half dicht voor de pomp zit.\n\nDe terugverdientijd bij een ventilator of pomp met wisselend debiet wordt vaak op een paar jaar of minder geschat, maar alleen met een gemeten belastingprofiel. Een scherpe vraag: “Laat me de toerentrend van een normale week zien.”',
          ],
          why: [
            'Een regelaar bespaart alleen als hij het toerental ook echt verlaagt; staat hij op vol toerental of in bypass, dan draait alles als voor de aanschaf, plus zijn eigen verlies. Een halfdichte klep vreet de winst opnieuw op.',
          ],
          simpler: [
            'Een abonnement op een sportschool werkt alleen als je gaat. Een regelaar die het hele jaar op volle snelheid staat, is zo’n abonnement: het kost geld en je merkt er niets van. Controleer dus of hij ook echt gebruikt wordt.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Die ventilator hangt de halve dag op een klep. Zet er een regelaar op en haal die klep eruit. Op de transportband bespaar je er niks mee.”',
      recall: [
        {
          q: 'Een ventilator gaat van vol toerental naar 60% toerental. Wat gebeurt er volgens de vuistregels voor ventilatoren (de affiniteitswetten) ongeveer met zijn vermogen?',
          hint: 'Minder toerental betekent tegelijk minder debiet en minder druk. Wat doet dat met het vermogen, dat van beide afhangt?',
          options: ['Het daalt tot 60%, evenredig met het toerental', 'Het daalt tot ongeveer 36%, met het kwadraat van het toerental', 'Het daalt tot ongeveer 22%, met de derde macht van het toerental', 'Het blijft gelijk, het debiet daalt wel'],
          answer: 'Het daalt tot ongeveer 22%, met de derde macht van het toerental',
          why: 'Het vermogen van een ventilator daalt met de derde macht van het toerental: bij 60% toerental blijft ruim een vijfde over.',
        },
        {
          q: 'Een frequentieregelaar laat een motor langzamer draaien als er minder nodig is. Een fabriek kan er één kopen. Bij welke van deze machines bespaart hij meestal de meeste stroom?',
          options: ['Een transportband die dag en nacht vol ligt', 'Een pomp die doorlopend evenveel moet geven', 'Een ventilator die vaak minder lucht hoeft te geven', 'Een menger die op één vaste snelheid moet draaien'],
          answer: 'Een ventilator die vaak minder lucht hoeft te geven',
          why: 'Een ventilator vraagt bij een lagere snelheid veel minder: op 80% nog maar ongeveer de helft van het vermogen. De andere drie moeten steeds hetzelfde doen. Ze kunnen dus niet langzamer, en dan valt er met een regelaar weinig te winnen.',
        },
        {
          q: 'Een pomp kreeg twee jaar geleden een regelaar die hem langzamer kan laten draaien als er minder water nodig is. Toch is de stroomrekening niet gedaald. Wat controleer je het eerst?',
          options: ['Of de pomp nog de hele dag op volle snelheid draait', 'Of de motor van de pomp wel van een zuinige klasse is', 'Of de binnenkant van de pomp is versleten', 'Of de kabel naar de regelaar goed is afgeschermd'],
          answer: 'Of de pomp nog de hele dag op volle snelheid draait',
          why: 'Een regelaar bespaart alleen als hij de pomp langzamer laat draaien. Soms blijft hij na de inbouw op vol toerental staan en regelt de oude klep gewoon door. Dan gebruikt de pomp evenveel, en het verlies van de regelaar komt erbij. Kijk naar het toerental van de laatste weken.',
        },
        {
          q: 'Een ventilator hoeft het halve jaar maar 70% van zijn lucht te leveren. Dat kan met een klep in het kanaal of met een frequentieregelaar op de motor. Waarom kost de klep veel meer stroom?',
          hint: 'Beide geven dezelfde 70% debiet. Vraag je af hoe elk daar komt, en wat de motor intussen doet.',
          options: ['Met de klep draait de motor op volle snelheid door', 'De klep laat de motor zwaarder draaien dan normaal', 'De regelaar gebruikt zelf geen stroom, de klep wel', 'De klep laat minder lucht door dan de regelaar'],
          answer: 'Met de klep draait de motor op volle snelheid door',
          why: 'Met een klep draait de motor gewoon door op vol toerental, en de extra druk gaat in de klep verloren. Een regelaar maakt die druk niet eens: hij laat de ventilator langzamer draaien. Het vermogen zakt dan met de derde macht: bij 70% toerental blijft ongeveer een derde over.',
        },
        {
          q: 'Sommige machines vragen evenveel kracht van de motor, of ze nu langzaam of snel draaien (constant koppel). Andere draaien langzaam juist veel lichter. Welke horen bij de eerste groep? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een centrifugaalpomp, die water wegslingert', 'Een transportband, die dozen verplaatst', 'Een verdringerpomp, die vaste porties wegduwt', 'Een ventilator, die lucht wegblaast', 'Een menger, die dik deeg kneedt', 'Een schroefcompressor, die lucht samenperst'],
          answers: ['Een transportband, die dozen verplaatst', 'Een verdringerpomp, die vaste porties wegduwt', 'Een menger, die dik deeg kneedt', 'Een schroefcompressor, die lucht samenperst'],
          why: 'Een doos op een band is langzaam net zo zwaar als snel. Water en lucht die je wegslingert geven bij laag toerental veel minder weerstand. Daarom bespaart een toerenregelaar op een ventilator of centrifugaalpomp zo veel, en op een transportband veel minder.',
        },
      ],
      practice: [
        {
          q: 'Een ventilator draait altijd voluit, terwijl er vaak minder lucht nodig is. Je schat of een regelaar die hem langzamer laat draaien zich terugverdient. Zet de stappen op volgorde.',
          kind: 'order',
          items: ['Meet hoeveel uur per jaar er veel, gemiddeld en weinig lucht nodig is', 'Zoek voor die drie situaties het vermogen op, met en zonder regelaar', 'Trek van dat verschil af wat de regelaar zelf verbruikt, zo’n 3%', 'Deel de aanschafprijs door de besparing per jaar die overblijft'],
          why: 'Een regelaar bespaart alleen in de uren dat er minder water of lucht nodig is, dus die uren moet je eerst kennen. Daarna vergelijk je wat een klep en een regelaar op die momenten kosten. De regelaar verbruikt zelf ook iets; laat je dat weg, dan lijkt de terugverdientijd te mooi.',
        },
      ],
      situation: {
        scene: 'Bij een chemische fabriek wil het energieteam frequentieregelaars op 30 motoren. De lijst is een mix van koelwaterpompen, afzuigventilatoren, transportbanden en twee schroefcompressoren. Het budget is genoeg voor tien.',
        ask: 'Hoe help je ze de tien te kiezen?',
        model: 'Begin bij de belastingen met kwadratisch koppel, pompen en ventilatoren, waarvan het debiet wisselt of die nu gesmoord worden: vraag de stand van afsluiters of kleppen en de draaiuren. Transportbanden besparen weinig energie met een regelaar. Check bij de compressoren of er al een toerengeregeld is en hoe vaak ze in nullast draaien. Rangschik dan op gemeten kWh-besparing en terugverdientijd, en kijk bij pompen hoeveel van de opvoerhoogte statisch is.',
        rubric: [
          'Scheidt kwadratische belastingen van belastingen met constant koppel',
          'Vraagt naar klepstanden, uren en een belastingprofiel',
          'Rangschikt op gemeten besparing en noemt de statische opvoerhoogte bij pompen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een frequentieregelaar veel bespaart op een ventilator en bijna niets op een transportband.',
      terms: [
        { term: 'Belasting met kwadratisch koppel', def: 'Een belasting zoals een centrifugaalpomp of ventilator waarvan het koppel daalt met het toerental, zodat het vermogen steil daalt als hij langzamer draait.' },
        { term: 'Belasting met constant koppel', def: 'Een belasting zoals een transportband of verdringerpomp die bij elk toerental ongeveer hetzelfde koppel vraagt.' },
        { term: 'Affiniteitswetten', def: 'Debiet schaalt met het toerental, opvoerhoogte met het kwadraat, vermogen met de derde macht.' },
        { term: 'Smoren', def: 'Een afsluiter dichtknijpen om het debiet te verlagen; de pomp blijft op vol toerental en de afsluiter verstookt de extra opvoerhoogte.' },
      ],
    },
    {
      id: 'eng.power.harmonics',
      gist: 'Gewone frequentieregelaars trekken stroom in pulsen en zetten harmonischen op het net; meet de spannings-THD op de hoofdverdeler voordat je filters koopt.',
      title: 'Harmonischen en andere bijwerkingen van regelaars',
      pre: [
        {
          lintOk: 'Een echt verschijnsel met de netfrequentie dat vaak met harmonischen wordt verward.',
          q: 'De stroom uit het net gaat 50 keer per seconde heen en weer, als een nette golf. Apparaten zoals frequentieregelaars vervormen die golf. Dan zeggen elektriciens dat er harmonischen op het net zitten. Wat zijn dat?',
          hint: 'Het woord komt uit de muziek: denk aan de boventonen boven een grondtoon.',
          options: ['Korte dalingen van de spanning als er een grote motor start', 'Extra golven die bijvoorbeeld 5 of 7 keer zo snel gaan als 50 Hz', 'Een langzaam verloop van de 50 Hz naar iets meer of minder', 'Energie die een regelaar bij het remmen teruggeeft aan het net'],
          answer: 'Extra golven die bijvoorbeeld 5 of 7 keer zo snel gaan als 50 Hz',
          why: 'Een vervormde golf kun je zien als de nette golf met snellere golfjes erbovenop, bijvoorbeeld op 250 of 350 Hz. Ze doen geen nuttig werk, maar maken kabels en transformatoren wel warmer. De naam komt uit de muziek, waar boventonen boven een grondtoon meeklinken.',
        },
      ],
      parts: [
        {
          id: 'source',
          model: { id: 'eng.power.harmonics.source', after: 0 },
          title: 'Waar harmonischen vandaan komen',
          teach: [
            'Een gewone frequentieregelaar begint met een zespulsgelijkrichter met diodes, die wisselspanning omzet in gelijkspanning. Die trekt stroom in korte pulsen in plaats van een gladde golf. Die stroom bevat harmonischen: de 5e op 250 Hz, de 7e op 350 Hz, dan de 11e en 13e.\n\nTHD (totale harmonische vervorming) vat ze samen in één getal: het harmonische deel als percentage van het 50 Hz-deel. Een zespulsregelaar met smoorspoel trekt meestal stroom met ruwweg 30 tot 45% THD; zonder smoorspoel veel meer.',
          ],
          why: [
            'Een diodebrug geleidt alleen als de netspanning hoger is dan de spanning in de tussenkring, dus de stroom komt in korte stoten bij de toppen. Zo’n vervormde golf bestaat uit sinussen op veelvouden van 50 Hz: de harmonischen.',
          ],
          simpler: [
            'Een stemvork geeft één zuivere toon. Een scherpe klap in de handen klinkt rommelig, want er zitten veel tonen tegelijk in. Zo bevat een stroom in korte stoten naast het gewone ritme ook hogere tonen: de harmonischen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'effects',
          title: 'Wat ze op het net doen',
          teach: [
            'Harmonische stromen door de transformator vervormen de spanning voor iedereen die erop zit. Transformatoren en kabels worden warmer, gevoelige besturingen vallen uit, en condensatorbanken kunnen resoneren, zoals de les over de arbeidsfactor liet zien.\n\nSpanningsgrenzen: EN 61000-2-4 legt voor industriële netten (klasse 2) een compatibiliteitsniveau van 8% spannings-THD vast, en IEEE 519 staat bij 1 kV of lager ook 8% toe, met 5% voor één afzonderlijke harmonische.',
          ],
          why: [
            'Harmonische stromen hebben hogere frequenties, en over de impedantie van kabels en transformator geven ze spanningsvallen op die frequenties. Samen vervormen die de spanning voor iedereen op hetzelfde net, en hogere frequenties verwarmen meer door wervelstromen.',
          ],
          simpler: [
            'Iemand die midden op een plein trommelt, laat iedereen op het plein meeluisteren, ook wie er niets mee te maken heeft. Zo geeft een regelaar die de spanning vervormt, last aan alles wat op dezelfde transformator hangt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ieee',
          title: 'IEEE 519 en de oplossingen',
          teach: [
            'IEEE 519 beoordeelt de fabriek op het point of common coupling: waar de fabriek het net van de netbeheerder raakt, niet bij elke regelaar. De stroomgrenzen hangen af van hoe sterk het net daar is; een zwakke aansluiting krijgt de strengste: 5% van de maximale afnamestroom van de fabriek.\n\nOplossingen, oplopend in prijs: een netsmoorspoel (line reactor) of DC-smoorspoel, een spoel die de stroom gladder maakt; 12- of 18-pulsgelijkrichters; passieve of actieve filters; en een active front end (AFE), een ingang van transistors, meestal onder zo’n 5% stroom-THD.',
          ],
          why: [
            'Andere klanten zien alleen wat op het gemeenschappelijke aansluitpunt aankomt, niet wat in jouw fabriek gebeurt, dus daar wordt gemeten. Hoe zwakker het net, hoe meer spanningsvervorming dezelfde stroom geeft, en zwakke aansluitingen krijgen daarom de strengste grens.',
          ],
          simpler: [
            'Een fabriek die afvalwater loost, wordt gecontroleerd bij de buis waar het in de rivier komt, niet bij elke kraan in het gebouw. Zo meet de norm waar de fabriek het net raakt. Een klein riviertje raakt sneller vervuild dan een brede stroom, zoals een zwak net.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cable',
          title: 'Kabelpieken en lagerstromen',
          teach: [
            'Snel schakelen geeft nog twee problemen. Met lange motorkabels kunnen de spanningspieken op de motorklemmen bijna verdubbelen, en dat belast de wikkelisolatie.\n\nEn lagerstromen: stromen die via de motorlagers hun weg naar aarde vinden en over de smeerfilm vonken, tot de loopbanen een wasbordpatroon vertonen, fluting genoemd. Oplossingen: een geïsoleerd lager aan de niet-aandrijfzijde, een asaardingsring, symmetrische afgeschermde kabel en goede aarding, zoals IEC TS 60034-25 over motoren op regelaars beschrijft.',
          ],
          why: [
            'Kabel en motor passen elektrisch niet op elkaar, dus de snelle spanningspuls kaatst bij de motor terug en telt op: de piek verdubbelt bijna. De steile flanken jagen ook een kleine stroom door de lagers.',
          ],
          simpler: [
            'Golven die tegen een havenmuur slaan, spatten hoger op dan op open zee. Zo loopt de spanningspuls over een lange kabel tegen de motorklemmen aan, en de piek wordt daar hoger dan aan het begin van de kabel.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Meten voor je filters koopt',
          teach: [
            'Experts zeggen: meet voordat je filters koopt. Een netkwaliteitsanalyser (power quality analyser) een week op de hoofdverdeler laat de echte spannings-THD zien; harmonischen van veel regelaars doven elkaar deels uit, en filters op typeplaatjesvermogen zijn vaak te groot.\n\nDe gebruikelijke fout: project na project regelaars erbij, tot de spanningsvervorming over de grens gaat en iets ongerelateerds begint uit te vallen. Een scherpe vraag: “Wat is de spannings-THD op onze hoofdverdeler nu, en wat voegt de nieuwe lijn toe?”',
          ],
          why: [
            'Harmonischen van verschillende regelaars staan niet precies gelijk in fase, dus ze heffen elkaar deels op. Het totaal is vaak kleiner dan de som van de typeplaatjes, en alleen een meting laat zien hoeveel er echt overblijft.',
          ],
          simpler: [
            'Zangers in een koor zetten niet precies gelijk in: hun stemmen versterken en verzwakken elkaar. Het geluid is daardoor niet de som van alle stemmen apart. Pas als je in de zaal meet, weet je hoe luid het echt is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een fabriek heeft een transformator van 1.600 kVA die 900 kW aan zespulsregelaars voedt. Een week meten geeft 6,8% spannings-THD op de hoofdverdeler. Een nieuwe lijn voegt 600 kW aan regelaars toe; ruw geschat brengt dat de spannings-THD naar zo’n 11%, boven het compatibiliteitsniveau van 8%. De condensatorbank van 400 kvar is niet gesperd en heeft dit jaar twee keer doorgeslagen zekeringen gehad.',
            ask: 'Wat specificeer je voor de nieuwe lijn en voor de bank, en wat doe je na de start?',
            reveal: 'De echte vervorming hangt af van uitdoving en het net, dus dat vraagt een studie, maar de richting is duidelijk.\n\nSpecificeer regelaars met weinig harmonischen (AFE of een actief filter) voor de nieuwe lijn, vervang of sper de condensatorbank (smoorspoelen afgestemd onder de 5e harmonische), en meet opnieuw na de start.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat elektriciens zeggen: “We zitten nu al op zeven procent THD op de hoofdverdeler. Nog een lijn met zespulsregelaars en we gaan erover. Die moeten een active front end hebben.”',
      recall: [
        {
          q: 'Een frequentieregelaar trekt geen nette golf uit het net, maar stoten stroom. Hoe erg de golf vervormd is, druk je uit in een percentage: de THD. Een meter toont bij deze regelaar 40%. Wat betekent dat?',
          hint: 'Een THD vergelijkt een deel van de stroom met een ander deel. Welke twee, en wat zou een schone golf scoren?',
          options: ['De golf is bijna netjes, want 60% van de stroom is in orde', 'De vervorming is groot: ze is 40% van de nette 50 Hz-stroom', 'De regelaar verliest 40% van de stroom die hij opneemt als warmte', 'De regelaar gebruikt 40% van zijn stroom om de motor te laten draaien'],
          answer: 'De vervorming is groot: ze is 40% van de nette 50 Hz-stroom',
          why: 'Een zuivere golf heeft een THD van 0%. Bij 40% loopt er naast de nette stroom dus flink wat extra stroom mee, die niets oplevert maar kabels en transformator wel verwarmt. Het is geen rendement: een regelaar met zo’n THD kan nog altijd ongeveer 97% van de energie doorgeven.',
        },
        {
          q: 'De regelaars in een fabriek vervormen de stroom (harmonischen). Andere bedrijven op hetzelfde net kunnen daar last van krijgen. De norm IEEE 519 stelt daarom grenzen. Op welke plek kijk je of de fabriek daaraan voldoet?',
          options: ['Bij de ingang van de regelaar die de meeste stroom trekt', 'Waar de fabriek is aangesloten op het openbare net', 'Bij de motor die het verst van de schakelkast staat', 'Binnen in een regelaar, waar de stroom wordt omgezet'],
          answer: 'Waar de fabriek is aangesloten op het openbare net',
          why: 'Die plek heet het point of common coupling: vanaf daar deel je het net met anderen. Vlak bij één regelaar is de vervorming altijd groter, maar onderweg dempt ze door al het andere verbruik. Dat betekent niet dat binnen alles goed is; meet daar ook als er iets warm wordt.',
        },
        {
          q: 'Regelaars sturen extra stroomtrillingen het net in, vooral op 250 Hz: vijf keer de 50 Hz van het net. De condensatoren van een fabriek versterken toevallig juist trillingen van 250 Hz. Waarom is dat gevaarlijk?',
          options: ['De stroom door de condensatoren loopt dan veel te hoog op', 'De condensatoren trekken dan hun volle vermogen uit het net', 'De regelaars gaan dan meer blindstroom gebruiken dan normaal', 'De regelaars gaan dan sneller schakelen, wat de isolatie sloopt'],
          answer: 'De stroom door de condensatoren loopt dan veel te hoog op',
          why: 'Een kleine trilling groeit uit tot een grote stroom, net als een schommel die je in het juiste ritme duwt: resonantie. Zekeringen springen en condensatoren kunnen opzwellen. Laat een vakman spoelen vóór de condensatoren zetten; dan ligt hun ritme niet meer bij 250 Hz.',
        },
        {
          q: 'Een motor hangt aan een frequentieregelaar. In het lager zit een patroon van ribbels, als een wasbord. Dat komt doordat er kleine stroompjes van de as door het lager lopen. Wat neemt de oorzaak weg?',
          options: ['Het lager twee keer zo vaak smeren met hetzelfde vet', 'De regelaar sneller laten schakelen, zodat de motor stiller loopt', 'Een motor kiezen die één maat groter is, met grotere lagers', 'Een lager dat geen stroom doorlaat, of een ring die hem afvoert'],
          answer: 'Een lager dat geen stroom doorlaat, of een ring die hem afvoert',
          why: 'De stroompjes branden putjes in het metaal, en die groeien uit tot ribbels (fluting). Een geïsoleerd lager houdt de stroom grotendeels tegen; een aardingsring op de as geeft hem een makkelijker weg. Een nieuw gewoon lager gaat op dezelfde manier stuk. Sneller schakelen geeft juist vaker stroompjes.',
        },
        {
          q: 'De regelaars in een fabriek vervormen de stroom (harmonischen). Een leverancier wil daar dure filters voor verkopen. Wat doet de fabriek verstandig voordat ze koopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een week lang meten in de hoofdschakelkast', 'Vastleggen hoe vervormd de spanning daar nu is', 'Filters bestellen voor het vermogen van de regelaars samen', 'Navragen hoeveel vervorming een geplande nieuwe lijn toevoegt', 'Extra condensatoren plaatsen om de vervorming te verlagen'],
          answers: ['Een week lang meten in de hoofdschakelkast', 'Vastleggen hoe vervormd de spanning daar nu is', 'Navragen hoeveel vervorming een geplande nieuwe lijn toevoegt'],
          why: 'Misschien valt het mee: de vervorming van verschillende regelaars heft elkaar deels op, dus optellen geeft te grote filters. Met een meting vooraf kun je later ook bewijzen dat een filter helpt. Condensatoren maken de golf niet netter en kunnen de trillingen juist versterken.',
        },
      ],
      practice: [
        {
          q: 'In een rapport over de stroomkwaliteit van een fabriek staan vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['THD', 'Hoe sterk de golf vervormd is, in procenten'],
            ['Point of common coupling', 'De plek waar de fabriek op het openbare net zit'],
            ['Active front end', 'Een regelaar-ingang die een bijna nette golf trekt'],
            ['Fluting', 'Ribbels in een lager door kleine stroompjes'],
          ],
          why: 'Zo lees je zo’n rapport: is de THD op het point of common coupling te hoog, dan kunnen anderen er last van krijgen. Een active front end pakt dat bij de bron aan, maar is duurder dan een gewone regelaar. Fluting is een ander probleem: dat ontstaat tussen de regelaar en de motor.',
        },
      ],
      situation: {
        scene: 'Bij een vleesverwerker resetten PLC’s en weegschalen willekeurig sinds een nieuwe vrieslijn met twaalf regelaars draait. De machinebouwer zegt dat de regelaars aan hun CE-eisen voldoen en dat het probleem “het net van de fabriek” is.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we een week een netkwaliteitsanalyser op de hoofdverdeler en de voeding van de vrieslijn zetten, met en zonder draaiende lijn? Welke spannings-THD zien we tegenover het niveau van 8%, en welke harmonischen? Zijn de kabels van de regelaars afgeschermd en geaard zoals hun handleiding zegt, en is er een condensatorbank die kan resoneren? CE gaat over de regelaar alleen; de installatie delen we. Spreek dan de oplossing af, smoorspoel, filter of AFE, op basis van data.',
        rubric: [
          'Stelt voor spannings-THD en harmonischen te meten op de hoofdverdeler en de voeding',
          'Checkt de installatie: afgeschermde kabels, aarding, resonantie van een condensatorbank',
          'Scheidt de CE-conformiteit van de regelaar van de installatie en beslist op data',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat harmonischen zijn, waarom regelaars ze maken en waarom ze elders in de fabriek apparatuur kunnen verstoren.',
      terms: [
        { term: 'Harmonischen', def: 'Stromen of spanningen op hele veelvouden van 50 Hz, zoals 250 en 350 Hz, die de golf vervormen; regelaars zijn een hoofdbron.' },
        { term: 'THD', def: 'Totale harmonische vervorming: het harmonische deel van een stroom of spanning als percentage van het 50 Hz-deel.' },
        { term: 'Point of common coupling', def: 'Waar een fabriek op het net van de netbeheerder aansluit; IEEE 519 beoordeelt daar de vervorming. Kort: PCC.' },
        { term: 'Netsmoorspoel', def: 'Een spoel vóór een regelaar, of een DC-smoorspoel erin, die de stroom gladder maakt en harmonischen verlaagt.' },
        { term: 'Active front end', def: 'Een regelaaringang van transistors in plaats van diodes; trekt een bijna sinusvormige stroom en kan energie terugleveren. Kort: AFE.' },
        { term: 'Lagerstromen', def: 'Stromen van een regelaar die via de motorlagers naar aarde lopen en de loopbanen beschadigen.' },
      ],
    },
    {
      id: 'eng.power.drivesystem',
      gist: 'Specificeer een aandrijfsysteem op koppel en bedrijfsvorm, niet alleen op kW; denk ook aan terugstromende energie, STO (geen scheiding) en de EMC-categorie.',
      title: 'Een aandrijfsysteem specificeren',
      pre: [
        {
          q: 'Een transportbandmotor op een frequentieregelaar draait urenlang op 25% toerental en vol koppel. Hij raakt oververhit. Wat is de waarschijnlijkste oorzaak?',
          options: ['De regelaar geeft hem een te hoge spanning', 'Harmonischen verhitten de rotorstaven te veel', 'Zijn ventilator, op de as, koelt veel minder', 'Het thermisch relais staat veel te laag'],
          answer: 'Zijn ventilator, op de as, koelt veel minder',
          why: 'Een standaardmotor koelt zichzelf met een ventilator op zijn eigen as. Op een kwart van het toerental blaast die nog maar weinig. Vol koppel vraagt wel de volle stroom, dus de warmte blijft komen. Een losse ventilator met een eigen motortje lost dat op.',
        },
      ],
      parts: [
        {
          id: 'standard',
          title: 'Normen en regelaarrendement',
          teach: [
            'IEC 61800 is de normreeks voor toerenregelbare aandrijvingen. Deel 9-2 geeft rendementsklassen voor de regelaar alleen, IE0 tot IE2, en IES-klassen voor motor en regelaar samen, IES0 tot IES2.\n\nDe EU-motorenverordening (EU) 2019/1781 eist sinds juli 2021 dat regelaars van 0,12 tot 1.000 kW aan IE2 voldoen. Vraag leveranciers naar de verliezen op de werkpunten die de machine echt ziet, niet alleen bij vollast.',
          ],
          why: [
            'Een regelaar verliest een vast deel (schakelen, koeling) en een deel dat met de stroom meegroeit. Bij deellast weegt het vaste deel zwaarder, dus het rendement bij vollast zegt weinig over het echte gebruik.',
          ],
          simpler: [
            'De verwarming van een zwembad kost veel, ook als er maar weinig mensen zwemmen: per zwemmer is het dan veel duurder dan in een druk bad. Een regelaar is zo: zijn vaste verlies drukt zwaar als er weinig werk te doen is.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sizing',
          title: 'Regelaar kiezen op koppel',
          teach: [
            'Kies een regelaar op koppel en bedrijfsvorm, niet alleen op kW. Wat voor belasting is het, hoeveel overbelasting moet hij aankunnen, vaak zo’n 110% gedurende een minuut bij normal duty en 150% bij heavy duty, over welk toerenbereik, en hoe lang op laag toerental?\n\nEen motor die lang op laag toerental en vol koppel draait, heeft een apart gevoede koelventilator nodig. Bij lange kabels of hoge spanningen specificeer je motorisolatie die geschikt is voor regelaars (IEC TS 60034-25 geeft richtlijnen) of een filter bij de regelaar.',
          ],
          why: [
            'De regelaar moet de stroom van de motor kunnen leveren zonder te heet te worden. Een zware start of korte overbelasting vraagt veel meer stroom dan het nominale, dus kies je op de stroom die het werk eist.',
          ],
          simpler: [
            'Een brug met een toegestaan gewicht kies je op het zwaarste voertuig dat er langs gaat, niet op het gemiddelde. Zo kies je een regelaar op de zwaarste stroom die het werk vraagt, niet alleen op de kW op het plaatje.',
          ],
          ask: ['r2'],
        },
        {
          id: 'regen',
          title: 'Remmen en terugleveren',
          teach: [
            'Als de last de motor aandrijft, een takel die zakt of een zwaar vliegwiel dat afremt, stroomt de energie terug de regelaar in. Een remweerstand (braking resistor) maakt er warmte van. Een terugleverende regelaar (regenerative drive), meestal een active front end, voedt haar terug naar het fabrieksnet.\n\nTerugleveren loont waar vaak en veel wordt geremd: takels, kranen, testbanken, lange dalende transportbanden. Voor een ventilator die één keer per dag uitloopt, is een weerstand prima.',
          ],
          why: [
            'Een zakkende last of een afremmend vliegwiel drijft de motor aan, en die gedraagt zich dan als dynamo. De energie stroomt de tussenkring in, waar de spanning stijgt. Een weerstand verstookt haar, een terugleverende ingang stuurt haar het net in.',
          ],
          simpler: [
            'Een hijskraan laat een last zakken en de last trekt de kabel en de motor mee. In plaats van de rem warm te laten worden, kun je met de motor als dynamo stroom opwekken. Een weerstand is de rem die er warmte van maakt; terugleveren is de dynamo die de stroom terugstuurt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sto',
          title: 'STO is geen scheiding',
          teach: [
            'Safe torque off (STO, IEC 61800-5-2) schakelt het vermogen af dat koppel maakt, zodat de motor de machine niet kan aandrijven. Machinebouwers gebruiken het in veiligheidsfuncties volgens ISO 13849 of IEC 62061.\n\nSTO is geen scheiding: de regelaar blijft aangesloten en de condensatoren in zijn tussenkring blijven na het uitschakelen minutenlang geladen; het label geeft de wachttijd. Voor werk aan motor of regelaar vergrendel je nog steeds en stel je spanningsloosheid vast, zoals Veilig werken op de vloer en in het station onder NEN 3140 beschrijft.',
          ],
          why: [
            'De motor krijgt koppel van stroom in zijn wikkelingen, en schakelaars in de regelaar sturen die stroom. STO blokkeert hun stuursignalen veilig, dus er kan geen draaiveld ontstaan. De ingang en de tussenkring blijven wel onder spanning.',
          ],
          simpler: [
            'Als je een lamp uitzet met de schakelaar, geeft hij geen licht meer, maar de draden in de muur staan nog onder spanning. Wie de fitting wil vervangen, zet de groep uit. STO is die lichtschakelaar: de motor krijgt geen kracht meer, maar de regelaar staat nog onder spanning.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'emc',
          title: 'EMC-categorie en reserves',
          teach: [
            'De EMC-categorie in IEC 61800-3 zegt waar een regelaar mag worden gebruikt: C1 in woningen, C2 ook bij woningen en kantoren, als een vakman hem installeert, C3 op industriële netten, C4 voor grote speciale systemen. Een C3-regelaar op een voeding die met kantoren wordt gedeeld, kan problemen geven.\n\nVoor de fabriek: standaardiseer op een paar regelaartypes voor reserves en kennis, en bewaar parameterback-ups. Een scherpe vraag: “Als deze regelaar om drie uur ’s nachts stukgaat, wie heeft dan de parameters en een reserve?”',
          ],
          why: [
            'Een regelaar schakelt snel en zendt daardoor hoogfrequente storing uit via kabels en lucht. Een kantoor of woning met gevoelige apparatuur verdraagt daar minder van dan een fabriek, dus de toegestane storing hangt af van waar de regelaar staat.',
          ],
          simpler: [
            'Een discotheek mag in een industrieterrein harder muziek maken dan in een woonwijk, waar mensen willen slapen. Zo bepaalt de plek hoeveel storing een regelaar mag geven: het gaat om de buren die er last van kunnen hebben.',
          ],
          example: {
            kind: 'faded',
            text: 'Een machinebouwer biedt een nieuwe palletiseercel aan met 12 regelaars. Allemaal gekozen voor heavy duty op 150%, ook drie ventilatoren. Een takel van 15 kW laat zo’n 40% van zijn 4.000 draaiuren lasten zakken, met remweerstanden: dat verstookt hooguit zo’n 24.000 kWh per jaar, ruwweg €3.600. STO wordt niet genoemd. Eén motor staat 120 m van zijn regelaar.',
            ask: 'Waar vraag je naar in de offerte?',
            reveal: 'Genoeg voor een offerte voor een terugleverende regelaar op de takel; in de praktijk is het minder door verliezen en deellast.\n\nVraag ook: normal duty voor de ventilatoren; hoe de veiligheidsfuncties STO gebruiken en welk niveau volgens ISO 13849 ze halen; een filter of regelaarbestendige isolatie voor de kabel van 120 m; de regelaartypes, reserves en parameterback-ups.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Heavy duty op een ventilator? Dat is gewoon een grotere regelaar voor niks. Steek dat geld in terugleveren op de takel en een uitgangsfilter op die lange kabel.”',
      recall: [
        {
          q: 'STO (safe torque off) is een veiligheidsfunctie in een frequentieregelaar. Wat doet de regelaar als een machinebouwer STO aanspreekt?',
          hint: 'Vraag je af wat een regelaar met zijn eigen elektronica kan veranderen, zonder extra schakelaar of rem.',
          options: ['Hij scheidt de motor zodat het werk kan beginnen', 'Hij remt de motor af met vol koppel', 'Hij ontlaadt de condensatoren in de tussenkring', 'Hij schakelt het vermogen af dat koppel maakt'],
          answer: 'Hij schakelt het vermogen af dat koppel maakt',
          why: 'STO laat de regelaar geen koppel meer maken; het is geen scheiding, en de regelaar blijft onder spanning.',
        },
        {
          q: 'Een takel laat de hele dag zware lasten zakken. De zakkende last duwt de motor dan rond, en daarbij ontstaat steeds veel energie. Welke keuze past bij die energie?',
          options: ['Een remweerstand, die de energie omzet in warmte', 'Een regelaar die de energie teruglevert aan het net', 'Een softstarter, die de last rustiger laat zakken', 'Een zwaardere motor, die de energie zelf opneemt'],
          answer: 'Een regelaar die de energie teruglevert aan het net',
          why: 'Een motor die wordt rondgeduwd, levert stroom, zoals een fietsdynamo. Gebeurt dat de hele dag, dan is het zonde om die te verstoken: de regelaar stuurt hem naar het fabrieksnet. Remt een machine maar één keer per dag, dan is een weerstand goedkoper en goed genoeg. Een softstarter helpt alleen bij starten en stoppen.',
        },
        {
          q: 'Een machinebouwer kiest overal zware frequentieregelaars (heavy duty), die een tijdje 150% stroom aankunnen. Ook voor koelwaterpompen, die licht starten en zelden overbelast raken. Wat vraag je hem?',
          options: ['Of voor de pompen een lichtere, goedkopere uitvoering volstaat', 'Of de regelaars van de pompen ook op 60 Hz kunnen draaien', 'Of de pompen een nog zuiniger motor kunnen krijgen', 'Of de kabels naar de regelaars dik genoeg zijn'],
          answer: 'Of voor de pompen een lichtere, goedkopere uitvoering volstaat',
          why: 'De extra reserve is bedoeld voor machines die zwaar op gang komen, zoals een volle transportband of een menger. Een pomp gebruikt die reserve bijna nooit, dus je betaalt voor niets. De lichtere uitvoering heet normal duty. Controleer wel of de regelaar de volle stroom van de motor aankan.',
        },
        {
          q: 'Je koopt een frequentieregelaar voor een pomp die het grootste deel van het jaar rustig draait. De leverancier noemt één rendement: 97%, gemeten op vol vermogen. Waarom is dat te weinig informatie?',
          options: ['De pomp draait zelden op vol vermogen, en daaronder is het rendement anders', 'Verschillende merken halen op vol vermogen hetzelfde, dus vergelijken helpt niet', 'Op vol vermogen verliest een regelaar niets, dus 97% kan niet kloppen', 'Het rendement van een regelaar is niet los van de motor te meten'],
          answer: 'De pomp draait zelden op vol vermogen, en daaronder is het rendement anders',
          why: 'Een deel van het verlies in een regelaar blijft gelijk, hoe weinig hij ook doet. Bij een lage belasting telt dat zwaarder. Vraag dus de verliezen op de punten waar jouw pomp echt draait. De norm IEC 61800-9-2 legt vast hoe een fabrikant die opgeeft.',
        },
        {
          q: 'Een frequentieregelaar kan andere apparaten storen, zoals een radio of een sensor. Daarom zijn er vier categorieën, van C1 (stoort het minst) tot C4. Waar hoort elke categorie thuis?',
          kind: 'match',
          pairs: [
            ['C1', 'In woningen, waar iedereen hem mag aansluiten'],
            ['C2', 'In woonwijken en kantoren, als een vakman hem plaatst'],
            ['C3', 'In een fabriek met een eigen stroomnet'],
            ['C4', 'In heel grote of bijzondere installaties'],
          ],
          why: 'Hoe dichter bij gewone gebruikers, hoe strenger de eis. In een fabriek kunnen apparaten meer storing hebben en delen woningen de voeding niet. Hangt er toch een kantoor aan hetzelfde net als een C3-regelaar, dan kan de apparatuur daar last krijgen. Vraag dus wat er nog meer op de voeding zit.',
        },
      ],
      practice: [
        {
          q: 'Een machine is stilgezet met STO (safe torque off), zodat de regelaar geen koppel meer maakt. Nu moet een monteur aan de motor werken. Welke stappen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De regelaar vergrendelen en spanningsloosheid vaststellen', 'De STO-stop als scheiding beschouwen', 'Wachten tot de condensatoren in de regelaar leeg zijn, volgens het label', 'Beginnen zodra de motor stilstaat', 'Onthouden dat de regelaar zelf onder spanning blijft'],
          answers: ['De regelaar vergrendelen en spanningsloosheid vaststellen', 'Wachten tot de condensatoren in de regelaar leeg zijn, volgens het label', 'Onthouden dat de regelaar zelf onder spanning blijft'],
          why: 'STO neemt alleen het koppel weg. De regelaar blijft op het net aangesloten, en de condensatoren in de tussenkring houden nog minuten een gevaarlijke spanning vast. Een stilstaande motor zegt daar niets over. Vergrendel dus, wacht de tijd op het label af en meet of de spanning echt weg is.',
        },
      ],
      situation: {
        scene: 'Bij een staalservicecentrum staat het projectteam op het punt een order van €2 miljoen te tekenen voor een nieuwe knipdoorlooplijn. De specificatie van de aandrijvingen is één regel: “regelaars volgens fabrieksstandaard”.',
        ask: 'Wat wil je in de specificatie hebben voordat er getekend wordt?',
        model: 'Bedrijfsvorm en overbelasting per as, zodat niets te groot is; rendementsklasse IE2 zoals de wet eist, met verliezen op de echte werkpunten; remmen: weerstanden of terugleveren voor de afhaspel en de stapelaar, met de energie geschat; STO en de veiligheidsniveaus die het dient; EMC-categorie en kabellengtes met eventuele filters; en een korte lijst regelaartypes, reserves en parameterback-ups die bij de oplevering worden overgedragen.',
        rubric: [
          'Vraagt naar bedrijfsvorm, overbelasting en rendement op de echte werkpunten',
          'Behandelt remenergie en de keuze voor terugleveren',
          'Neemt STO en veiligheidsniveaus, EMC en kabels, reserves en parameterback-ups mee',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit wat er in een specificatie van aandrijvingen hoort, verder dan “fabrieksstandaard”.',
      terms: [
        { term: 'IES-klasse', def: 'Rendementsklasse van motor en regelaar samen (IES0 tot IES2), uit IEC 61800-9-2.' },
        { term: 'Remweerstand', def: 'Een weerstand die de energie die een last terugstuurt naar de regelaar omzet in warmte.' },
        { term: 'Terugleverende regelaar', def: 'Een regelaar die remenergie terugvoedt naar het fabrieksnet in plaats van haar te verstoken.' },
        { term: 'Safe torque off', def: 'Een functie in een motorregelaar waardoor de motor geen draaikracht meer kan maken. De spanning is er dan niet af: om veilig aan de motor te werken moet je hem nog van het net scheiden.' },
        { term: 'EMC-categorie', def: 'De klasse in IEC 61800-3, C1 tot C4, die zegt waar een regelaar mag worden gebruikt zonder andere apparatuur te storen.' },
      ],
    },
    // Onderwerp: Perslucht en hydrauliek
    {
      id: 'eng.power.air',
      gist: 'Perslucht is de duurste utility: zonder lekprogramma ontsnapt vaak 20 tot 30%, en elke bar extra kost ruwweg 7% energie.',
      film: 'eng.power.air',
      title: 'Perslucht: de dure utility',
      pre: [
        {
          q: 'Een compressor gebruikt voor 100 euro stroom. Hij maakt perslucht voor gereedschap en cilinders. Voor hoeveel euro nuttig werk komt daar ongeveer uit?',
          options: ['Zo’n 10 euro', 'Zo’n 40 euro', 'Zo’n 70 euro', 'Zo’n 90 euro'],
          answer: 'Zo’n 10 euro',
          why: 'Lucht wordt heet als je hem samenperst, net als in een fietspomp, en die warmte raak je meestal kwijt. Onderweg gaat nog meer verloren door lekken en drukverlies. Een lek of een open blaaspijpje is dus duur: je blaast lucht weg waarvoor je tien keer zoveel stroom betaalde.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Waarom perslucht duur is',
          teach: [
            'Perslucht (compressed air) is schoon en handig, en daarom zit het overal: cilinders, blaaspistolen, gereedschap, ventielen. Het is ook de duurste manier om energie in een fabriek rond te brengen.\n\nEen compressor perst buitenlucht samen tot zo’n 7 bar boven de atmosferische druk. Het grootste deel van zijn stroom wordt warmte; maar zo’n 10% doet nuttig werk bij de gebruiker. Warmteterugwinning, die warmte gebruiken voor warm water of ruimteverwarming, haalt daar een deel van terug. Blaas nooit perslucht op je huid of kleding.',
          ],
          why: [
            'Bij het samenpersen van lucht wordt bijna alle toegevoerde energie warmte, want samendrukken verwarmt lucht en die warmte raakt kwijt voordat de lucht wordt gebruikt. Wat overblijft is perslucht onder druk, en daarvan lekt en verliest onderweg ook een deel.',
          ],
          simpler: [
            'Pomp een fietsband op, en de pomp wordt warm van het samenpersen van de lucht. Die warmte is energie die je in de lucht stak en niet terugkrijgt. Een compressor doet hetzelfde, maar veel groter, en daarom is perslucht zo duur.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'leaks',
          title: 'Lekken vinden met de weekendtest',
          teach: [
            'Lekken zijn het grote verlies. In fabrieken zonder lekprogramma ontsnapt vaak 20 tot 30% van wat de compressor levert via koppelingen, slangen en ventielen.\n\nEen lektest laat het zien: kijk in het weekend, met de productie stil, hoeveel van de tijd de compressor nog in last draait, dus echt lucht samenperst. Dat deel van zijn levering is vooral lekkage. Ultrasone detectoren horen het sissen dat jij niet hoort; lekken labelen en repareren is een klassieke snelle winst.',
          ],
          why: [
            'Een lek laat lucht ontsnappen die al samengeperst is, en de compressor moet die blijven aanvullen om de druk op peil te houden. Zonder gebruik draait hij dus door; hoe meer lekken, hoe langer hij in last staat.',
          ],
          simpler: [
            'Een luchtbed met een lek moet je steeds bijblazen, en je merkt het pas als niemand erop ligt. Wil je weten of het lekt, laat er dan niemand op liggen en kijk of het zakt. Zo werkt de weekendtest met een compressor.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'pressure',
          title: 'Druk kost energie',
          teach: [
            'Druk kost energie. De netdruk is de druk die de compressoren in de leidingen houden. Elke bar extra kost ruwweg 7% meer compressorenergie (schattingen lopen van zo’n 6 tot 8%), en elk lek wordt er groter door.\n\nVeel fabrieken draaien op 7 of 8 bar omdat één machine dat nodig heeft. Los die machine lokaal op (een booster, een kleine extra compressor voor die machine; een dikkere aanvoerleiding; een lokaal buffervat) en verlaag het hele net.',
          ],
          why: [
            'Een compressor moet tegen een hogere druk in werken, en samendrukken kost meer energie naarmate de druk hoger is. Een hogere druk perst ook harder door elk lek, dus het verlies stijgt met de druk mee.',
          ],
          simpler: [
            'Een ballon opblazen gaat in het begin makkelijk, maar de laatste lucht kost de meeste moeite. En hoe strakker hij staat, hoe harder hij sist als je hem prikt. Zo kost een hogere netdruk meer energie en lekt het harder.',
          ],
          example: {
            kind: 'worked',
            text: 'Een weekendtest: bij stilstaande productie zou niets lucht moeten gebruiken. De compressor van 75 kW levert in last 10 m³ lucht per minuut en draait 40% van de tijd in last. De lekkage is dus zo’n 4 m³ per minuut, en de lekken lopen het hele jaar door, 8.760 uur: 75 kW × 40% × 8.760 uur is zo’n 263.000 kWh, ruwweg €39.000 per jaar bij €0,15 per kWh, nog zonder het nullastvermogen. Een ronde lekken zoeken en repareren kost meestal een paar duizend euro.\n\nDe lekken eerst. Ze kosten zo’n €39.000 per jaar en de reparatie een paar duizend euro, dus dat verdient zich snel terug.\n\nZet daarna de druk 1 bar lager en bespaar nog eens ruwweg 7%.',
          },
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'quality',
          title: 'Schone en droge lucht',
          teach: [
            'Lucht moet schoon en droog zijn: water en olie beschadigen ventielen en cilinders. Een droger na de compressor haalt het water eruit, anders verzamelt condenswater zich in de leidingen; filters halen olie en stof eruit.\n\nVóór elke machine zit een verzorgingseenheid (FRL: filter, regelaar, olienevelaar): die filtert nog eens, zet de druk die de machine nodig heeft, en voegt een olienevel toe waar componenten erom vragen. Veel moderne componenten draaien zonder olienevelaar.',
          ],
          why: [
            'Perslucht neemt vocht en olie op bij de compressor, en bij afkoelen in de leiding condenseert water. Een droger koelt de lucht eerst en scheidt het water af, zodat het niet meer in de leiding uit kan vallen.',
          ],
          simpler: [
            'Een koud glas in een warme kamer beslaat aan de buitenkant: de warme lucht koelt af en laat water los. Warme perslucht in een koude leiding doet hetzelfde. Haal het water daarom eerst weg, voordat het in de leiding komt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'misuse',
          title: 'Oneigenlijk gebruik',
          teach: [
            'Oneigenlijk gebruik is het derde verlies: open blaaspijpjes, koelen met lucht, vacuüm maken met perslucht, terwijl een elektrische ventilator, blower of vacuümpomp een fractie van de energie zou gebruiken. De juiste koppeling: een blower voor het blaaspijpje, een elektrische ventilator voor het koelen, een vacuümpomp voor het vacuüm.\n\nExperts discussiëren over de beste eerste stap: zuinigere compressoren met toerenregeling, of minder vraag. De vraag verlagen is meestal goedkoper. De scherpe vraag tijdens een rondgang: “Waarvoor is deze lucht, en wat kan dat zonder perslucht?”',
          ],
          why: [
            'Perslucht is duur gemaakt: een groot deel van de energie is als warmte verloren, dus een straal perslucht is de duurste soort wind. Een blower of ventilator verplaatst lucht rechtstreeks, en een vacuümpomp zuigt zelf.',
          ],
          simpler: [
            'Je kunt met een helikopter naar de supermarkt vliegen. Het werkt, maar een fiets doet het voor een fractie van de energie. Perslucht om te blazen, te koelen of vacuüm te maken is die helikopter: een zuiniger gereedschap doet hetzelfde werk.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Zaterdag, alles stil, en de compressor zit nog veertig procent van de tijd in last. Dat is onze lekrekening.”',
      recall: [
        {
          q: 'De productie ligt stil, maar de compressor draait nog regelmatig in last. Wat vertelt dat je?',
          options: ['De compressor staat op een te hoge druk afgesteld voor deze fabriek', 'De droger vraagt in het weekend extra lucht', 'Er ontsnapt lucht door lekken, want niemand gebruikt hem', 'De compressor is te klein voor de fabriek'],
          answer: 'Er ontsnapt lucht door lekken, want niemand gebruikt hem',
          why: 'Als niets lucht gebruikt, is wat de compressor nog levert gelijk aan wat weglekt. Hoe vaker hij in last draait, hoe groter de lekkage.',
        },
        {
          q: 'In het persluchtnet van een fabriek gaat de druk omlaag van 8 naar 6 bar. Wat gebeurt er ruwweg met het energieverbruik van de compressor?',
          hint: 'Bedenk welke kant het werk van de compressor op gaat, en wat een gaatje in de leiding doet bij lagere druk.',
          options: ['Het daalt met zo’n 14%, en de lekken worden ook kleiner', 'Het blijft gelijk, want de compressor levert hetzelfde volume', 'Het stijgt, want de compressor moet langer draaien', 'Het daalt een paar procent, maar de lekken blijven even groot'],
          answer: 'Het daalt met zo’n 14%, en de lekken worden ook kleiner',
          why: 'Elke bar kost ruwweg 7% compressorenergie; twee bar lager is dus zo’n 14% minder, en bij lagere druk lekt er ook minder weg.',
        },
        {
          lintOk: 'Een echt meetinstrument uit de persluchtwereld; het meet vocht, geen lekken.',
          q: 'Een fabriek wil de lekken in een hal opsporen. Welk hulpmiddel past het best?',
          options: ['Een stroomtang om de kabel van de compressor', 'Een ultrasone detector die het sissen hoort', 'Een dauwpuntmeter in de persluchtleiding', 'Een trillingsmeter op de lagers van de compressor'],
          answer: 'Een ultrasone detector die het sissen hoort',
          why: 'Een ultrasone detector hoort het sissen van lucht die uit een lek ontsnapt, ook in een lawaaiige hal. Daarna label je elk lek en repareer je het.',
        },
        {
          q: 'Een persluchtnet draait op 8 bar. Eén machine heeft 7,5 bar nodig, al het andere 6 bar. Wat is de beste aanpak?',
          options: ['Het hele net voor de zekerheid op 8 bar houden', 'Bij die machine de druk opvoeren, de rest verlagen', 'Het net op 7,5 bar zetten, wat die machine vraagt', 'Een tweede compressor zodat 8 bar blijft'],
          answer: 'Bij die machine de druk opvoeren, de rest verlagen',
          why: 'Hoe hoger de druk, hoe meer stroom de compressor nodig heeft, en hoe meer er door lekken wegblaast. Nu betaalt de hele fabriek dat voor één machine. Een kleine drukverhoger bij die machine, of een dikkere leiding ernaartoe, lost het ter plekke op. Dan kan de rest naar ongeveer 6 bar.',
        },
        {
          q: 'Perslucht is schoon en handig. Waarom kijkt een energiespecialist er toch kritisch naar?',
          options: ['De lucht is te vuil voor cilinders en gereedschap', 'Het vraagt veel meer ruimte dan elektrische aandrijving in dezelfde fabriek', 'Het is de duurste manier om energie in een fabriek rond te brengen', 'Cilinders slijten er sneller door dan door olie'],
          answer: 'Het is de duurste manier om energie in een fabriek rond te brengen',
          why: 'Een compressor maakt van de meeste stroom warmte, en onderweg lekt er ook nog lucht weg. Van tien euro stroom doet ongeveer één euro nuttig werk. Omdat er overal een aansluiting hangt, wordt perslucht ook gebruikt waar een ventilator of elektromotor het veel goedkoper kan.',
        },
        {
          q: 'Condenswater verzamelt zich in de leidingen en tast ventielen en cilinders aan. Wat helpt het meest?',
          options: ['Een grotere compressor die meer lucht levert', 'Een hogere netdruk zodat het water wegblaast', 'Een filter vóór de compressor op de aanzuigleiding', 'Een droger die het vocht uit de lucht haalt'],
          answer: 'Een droger die het vocht uit de lucht haalt',
          why: 'Lucht bevat altijd vocht. In de compressor wordt ze heet en houdt ze dat vast, maar in koele leidingen slaat het neer als water. Een droger haalt het eruit voordat de lucht het net in gaat. Een filter op de aanzuig houdt alleen stof tegen, en meer druk geeft juist eerder condens.',
        },
        {
          q: 'Koppel elk oneigenlijk gebruik van perslucht aan het zuinigere alternatief.',
          kind: 'match',
          pairs: [
            ['Koelen met perslucht', 'Een ventilator die omgevingslucht langs het hete deel blaast'],
            ['Een open blaaspijpje', 'Een blower: die levert veel lucht op lage druk'],
            ['Vacuüm maken met perslucht', 'Een vacuümpomp'],
          ],
          why: 'Perslucht wordt eerst met veel stroom samengeperst en daarna weer losgelaten. Voor koelen of blazen heb je die hoge druk niet nodig: een ventilator of blower verplaatst de lucht direct. En vacuüm maken met perslucht is een omweg; een vacuümpomp zuigt gewoon zelf.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil minder stroom kwijt zijn aan perslucht. In welke volgorde pak je dat aan?',
          kind: 'order',
          items: ['Doe een weekendtest om de lekkage te meten', 'Repareer de lekken die de test aan het licht bracht', 'Verlaag de netdruk een bar, nu de lekken dicht zijn'],
          why: 'Zonder meting weet je niet of lekken het grootste probleem zijn, en kun je achteraf niets bewijzen. Lekken laten de druk aan het eind van het net zakken. Verlaag je de druk al eerder, dan vallen machines daar stil. Zijn de lekken dicht, dan is er ruimte om een bar terug te gaan.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kunststoffabriek. Elke middag zakt de luchtdruk en vallen machines stil. De onderhoudsmanager wil een derde compressor kopen van €60.000.',
        ask: 'Wat vraag je?',
        model: 'Wat levert de compressorruimte in het weekend als de productie stilligt: hoeveel is lekkage? Wat gebruikt die extra lucht ’s middags: een ploeg met meer machines, blaaspistolen, schoonblazen met lucht? Zakt de druk al bij de compressoren of alleen aan het eind van het net? Dat laatste wijst op te dunne leidingen of verstopte filters. Een lekronde en een leidingcheck lossen het misschien op voor een fractie van €60.000.',
        rubric: [
          'Vraagt naar het lekniveau, bijvoorbeeld uit een weekendtest',
          'Vraagt wat de vraag ’s middags opdrijft en checkt oneigenlijk gebruik',
          'Scheidt een tekort aan aanbod van drukverlies in het net',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom perslucht zo duur is en waar je eerst kijkt.',
      terms: [
        { term: 'Warmteterugwinning', def: 'De restwarmte van de compressor gebruiken voor warm water of ruimteverwarming.' },
        { term: 'Lektest', def: 'De compressorbelasting meten terwijl de productie stilligt, om te schatten hoeveel lucht weglekt.' },
        { term: 'Netdruk', def: 'De druk die de compressoren in de leidingen houden; elke bar extra kost ruwweg 7% meer energie.' },
        { term: 'Droger', def: 'Haalt na de compressor het water uit de lucht, zodat er geen condenswater in de leidingen komt.' },
        { term: 'Verzorgingseenheid', def: 'Filter, regelaar en olienevelaar vóór een machine, voor schone lucht op de juiste druk.' },
        { term: 'Oneigenlijk gebruik', def: 'Perslucht gebruiken waar een goedkopere bron volstaat, zoals open blaaspijpjes of koelen met lucht.' },
      ],
    },
    {
      id: 'eng.power.hydraulics',
      gist: 'In hydrauliek is kracht druk × zuigeroppervlak en snelheid debiet / oppervlak; maak voor onderhoud ook de accumulator drukloos.',
      film: 'eng.power.hydraulics',
      title: 'Hydrauliek',
      pre: [
        {
          q: 'Een hydraulische cilinder heeft een zuigeroppervlak van 5.027 mm² (boring 80 mm) en werkt op 150 bar. 1 bar = 0,1 N/mm². Met welke kracht duwt hij ongeveer?',
          options: ['0,75 kN', '7,5 kN', '75 kN', '750 kN'],
          answer: '75 kN',
          why: '150 bar = 15 N/mm²; 15 × 5.027 = 75.405 N, ongeveer 75 kN.',
        },
      ],
      parts: [
        {
          id: 'force',
          title: 'De kracht van druk',
          teach: [
            'Hydrauliek gebruikt olie onder hoge druk, meestal 100 tot 350 bar, om grote krachten te maken in een kleine ruimte: persen, spuitgietmachines, graafmachines, heftafels.\n\nKracht = druk × zuigeroppervlak. 1 bar is 0,1 N/mm², dus 200 bar op een zuiger met een boring van 100 mm, de binnendiameter van de cilinder (oppervlak 7.854 mm²), geeft zo’n 157 kN, het gewicht van 16 ton.',
          ],
          why: [
            'De olie is nauwelijks samendrukbaar en drukt in alle richtingen even hard tegen elk oppervlak. Een groter zuigeroppervlak krijgt dus dezelfde druk op meer oppervlak, en de totale kracht is druk maal oppervlak.',
          ],
          simpler: [
            'Verbind een kleine en een grote spuit met elkaar en duw op de kleine: de grote duwt met veel meer kracht, omdat dezelfde druk op een groter oppervlak werkt. Zo maakt een cilinder met een groot zuigeroppervlak een grote kracht.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'pump',
          title: 'Pomp, ventielen en snelheid',
          teach: [
            'Een hydraulische pomp (tandwiel-, schoepen- of zuigerpomp) maakt het debiet (flow), de liters per minuut; de belasting maakt de druk. Ventielen sturen de olie. Een stuurventiel kiest waar de olie heen gaat: uit of terug. Een drukbegrenzingsventiel begrenst de druk door boven een ingestelde waarde naar de tank te openen. Smoorventielen bepalen de snelheid.\n\nCilindersnelheid = debiet / zuigeroppervlak. Een versleten pomp of een lekkend ventiel verliest debiet, en de cilinder wordt trager.',
          ],
          why: [
            'Een pomp verplaatst een vast volume olie per omwenteling en kan niet kiezen hoeveel druk daarvoor nodig is. De olie loopt tegen wat de last tegenhoudt, en pas daar bouwt de druk op, tot het drukbegrenzingsventiel opent.',
          ],
          simpler: [
            'Een menigte duwt tegen een deur. Iedereen duwt even hard door, maar de druk op de deur hangt af van hoe zwaar de deur is. Staat de deur open, dan stroomt iedereen gewoon door. De pomp is de menigte, de last is de deur.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'accumulator',
          title: 'De accumulator',
          teach: [
            'Een accumulator is een vat met een blaas of zuiger met gas erin, dat olie onder druk opslaat: voor snelle bewegingen, of om druk te houden bij een stroomstoring. Hij blijft onder druk als de pomp stilstaat.\n\nEen machine veilig stellen voor onderhoud betekent dus ook de accumulator drukloos maken, en opgeheven lasten ondersteunen of laten zakken. Check dat de manometer op nul staat voordat je iets opendraait.',
          ],
          why: [
            'Gas laat zich samendrukken en olie niet. Pompt de pomp olie in het vat, dan wordt het gas samengeperst als een veer, en blijft de druk staan. Zo houdt het vat energie vast, ook als de pomp stilstaat.',
          ],
          simpler: [
            'Een opwindbaar speelgoedaapje houdt zijn energie vast in de veer tot je loslaat. Een accumulator houdt zijn energie in samengedrukt gas. Ook als de kamer leeg is, staat de veer nog gespannen, dus je blijft van het mechaniek tot het is uitgelopen.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'dirt',
          title: 'Vervuiling in de olie',
          teach: [
            'Vervuiling is de grootste vijand: de meeste hydraulische storingen zijn terug te voeren op vuil, water of lucht in de olie. Reinheid wordt uitgedrukt volgens ISO 4406 met drie getallen, zoals 18/16/13: het aantal deeltjes per milliliter groter dan 4, 6 en 14 micrometer. Eén stap lager halveert dat aantal ruwweg, dus lager is schoner.\n\nGoede praktijk: filters gekozen op een streefcode, afgesloten ontluchters (breathers, de luchtopeningen op de tank), olieanalyse, en nooit bijvullen uit een open vat.',
          ],
          why: [
            'In een hydraulisch systeem zit tussen de glijdende delen een filmpje olie van maar enkele micrometers. Deeltjes van die grootte schuren daar als slijpmiddel, en water en lucht verdunnen of beschuimen de olie, zodat de film breekt.',
          ],
          simpler: [
            'Een zandkorrel in een deurslot: de sleutel draait nog wel, maar elke keer schuurt de korrel het slot een beetje verder weg. Zo schuurt een stofdeeltje tussen de bewegende delen van een pomp of ventiel, steeds opnieuw.',
          ],
          ask: ['r4'],
        },
        {
          id: 'heat',
          title: 'Warmte en olieleven',
          teach: [
            'Warmte is de tweede vijand. Elk drukverlies over een ventiel wordt warmte. Olie die steeds boven zo’n 60 °C draait, veroudert snel en afdichtingen verharden; een gangbare vuistregel zegt dat de levensduur van olie ruwweg halveert per 10 °C warmer.\n\nLekken zijn een veiligheidsrisico: een speldenprikstraal kan olie onder de huid spuiten, ook bij bescheiden druk. Zo’n injectieletsel lijkt een prikje, maar kan een vinger of hand kosten: altijd een medisch spoedgeval. Voel nooit met je hand naar lekken; gebruik een stuk karton.',
          ],
          why: [
            'Een ventiel dat druk afbouwt, laat de olie door een nauwe spleet schieten en dat wordt warmte; warme olie is dunner, lekt meer en veroudert sneller. Een dun straaltje onder hoge druk heeft genoeg snelheid om de huid te doorboren.',
          ],
          simpler: [
            'Wrijf je je handen snel tegen elkaar, dan worden ze warm. Zo wordt olie warm als ze door een nauw ventiel wordt geperst. Hoe heter de olie, hoe dunner ze wordt en hoe sneller de afdichtingen en de olie zelf verslijten.',
          ],
          example: {
            kind: 'worked',
            text: 'Een perscilinder met een boring van 125 mm moet snel uitschuiven, gevoed door een pomp van 60 liter per minuut. Dat zuigeroppervlak is zo’n 12.272 mm², oftewel 0,01227 m², en 60 liter per minuut is 0,001 m³ per seconde. De cilinder zou dus zo’n 81 mm/s moeten halen. Gemeten: 60 mm/s, en de olie is 70 °C.\n\nEen kwart van het debiet komt niet bij de cilinder aan. Waarschijnlijke oorzaken: een versleten pomp die inwendig lekt, of een drukbegrenzingsventiel dat te vroeg opent.\n\nAllebei maken ze van het verloren debiet warmte, en dat verklaart de hete olie.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De cilinder is traag en de olie is heet. Dat debiet gaat ergens heen: versleten pomp of een overdrukventiel dat doorlaat.”',
      recall: [
        {
          q: 'Een graafmachine tilt met cilinders waar olie in wordt geperst. De machine moet zwaardere stenen kunnen tillen. Wat maakt een cilinder sterker?',
          options: ['Een pomp die meer liters olie per minuut levert', 'Een grotere tank, zodat er meer olie beschikbaar is', 'Een langere cilinder, die verder kan uitschuiven', 'Meer druk in de olie, of een bredere zuiger'],
          answer: 'Meer druk in de olie, of een bredere zuiger',
          why: 'De olie duwt op elk stukje van de zuiger. Meer druk is harder duwen, een grotere zuiger is meer plek om op te duwen. Zo tilt een kleine krik een auto op. Hoeveel olie de pomp per minuut levert, bepaalt alleen hoe snel de cilinder beweegt, niet hoe sterk hij is.',
        },
        {
          q: 'Een pers wordt omlaag geduwd door een cilinder waar olie in stroomt. De pers beweegt te langzaam. Waarvan hangt die snelheid vooral af?',
          options: ['Hoeveel olie er per minuut in gaat, en hoe breed de cilinder is', 'Hoe hoog de druk van de olie in de cilinder hoogstens mag zijn', 'Hoe dik en stroperig de olie in de tank van de machine is', 'Hoe zwaar het deel is dat de cilinder moet bewegen'],
          answer: 'Hoeveel olie er per minuut in gaat, en hoe breed de cilinder is',
          why: 'Zie de cilinder als een emmer die je vult: hoe verder de kraan open, hoe sneller het peil stijgt, en in een brede emmer gaat het langzamer. Zo schuift de zuiger ook. Een zwaardere last vraagt meer druk, maar de olie heeft evenveel ruimte nodig, dus de snelheid blijft bijna gelijk.',
        },
        {
          q: 'De pomp van een hydraulische machine duwt olie naar een cilinder, die een last optilt. Waar hangt de druk van de olie van af?',
          options: ['Hoe groot de pomp is en hoe snel hij draait', 'Hoe zwaar de last is, tot een klep opengaat', 'Hoeveel olie er in de tank van de machine zit', 'Hoe dik de olie is die je hebt gekozen'],
          answer: 'Hoe zwaar de last is, tot een klep opengaat',
          why: 'De pomp levert alleen stroming. Druk ontstaat pas als iets de olie tegenhoudt: hoe zwaarder de last, hoe harder de pomp moet duwen. Wordt het te veel, dan gaat het drukbegrenzingsventiel open en loopt de olie terug naar de tank. Een grotere pomp maakt de cilinder sneller, niet sterker.',
        },
        {
          q: 'Een hydraulische machine heeft een accumulator: een vat dat olie onder druk bewaart. Voor onderhoud is de pomp uitgezet en vergrendeld. Wat moet er nog meer gebeuren?',
          hint: 'Met de pomp uit komt er geen nieuwe olie. Bedenk waarvoor het vat uit de vraag gemaakt is.',
          options: ['Dit is voldoende: het systeem is nu veilig', 'De druk uit de accumulator laten', 'Eerst de olie uit de tank aftappen', 'De filters van de accumulator vervangen'],
          answer: 'De druk uit de accumulator laten',
          why: 'Een accumulator houdt olie onder druk als de pomp stilstaat en kan delen laten bewegen of olie laten spuiten. Opgeheven lasten moet je ook ondersteunen of laten zakken.',
        },
        {
          q: 'Een lab meet hoe schoon de olie in een machine is. Het geeft een code, bijvoorbeeld 18/16/13. Wat moet je daarover weten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoe hoger de getallen, hoe schoner de olie', 'De drie getallen gaan over grove, middelgrote en fijne deeltjes', 'Eén punt lager betekent ongeveer half zoveel deeltjes', 'Aan de code zie je ook hoe dik en stroperig de olie is', 'Vuil in de olie is een van de grootste oorzaken van storingen'],
          answers: ['De drie getallen gaan over grove, middelgrote en fijne deeltjes', 'Eén punt lager betekent ongeveer half zoveel deeltjes', 'Vuil in de olie is een van de grootste oorzaken van storingen'],
          why: 'Vuile olie werkt als schuurpapier: de deeltjes slijten de pomp en laten kleppen haken. De code telt ze in drie groottes: groter dan 4, 6 en 14 micrometer. Lager is dus schoner. Hoe dik de olie is, staat er niet in.',
        },
        {
          q: 'De olie in een hydraulische machine wordt te warm: van 60 naar 80 °C. Een vuistregel zegt dat olie bij elke 10 °C erbij nog maar half zo lang meegaat. Wat blijft er ongeveer over van de levensduur?',
          options: ['Het dubbele, want warme olie is dunner en smeert beter', 'De hele levensduur, want 80 °C is voor olie nog niet warm', 'Een kwart, want de levensduur halveert twee keer', 'De helft, want de olie is warmer geworden'],
          answer: 'Een kwart, want de levensduur halveert twee keer',
          why: 'De olie is 20 °C warmer: van 60 naar 70 °C is de eerste halvering, van 70 naar 80 °C de tweede. Warme olie veroudert sneller, wordt zuur en laat aanslag achter in de ventielen. Zoek dus uit waar de warmte vandaan komt, bijvoorbeeld een vuile koeler, voordat je alleen vaker olie ververst.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen voor veilig onderhoud aan een hydraulische machine in de goede volgorde.',
          kind: 'order',
          items: ['Zet de pomp uit en vergrendel hem', 'Ondersteun verhoogde lasten en laat de accumulator leeglopen', 'Stel vast dat de manometer op nul staat', 'Begin met het werk'],
          why: 'Met de pomp uit is de machine nog niet veilig. Een opgetilde last kan zakken, dus die ondersteun je eerst. Daarna laat je de accumulator leeglopen, een vat met olie onder druk. Kijk dan naar de manometer: hij moet op nul staan voordat je een leiding losmaakt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in de metaalvervorming. De hydraulische persen hebben om de paar maanden nieuwe ventielen nodig, en onderhoud is een duurder ventielmerk gaan kopen.',
        ask: 'Wat vraag je?',
        model: 'Hoe schoon is de olie: is er een streefcode volgens ISO 4406 en een olieanalyse? Hoe wordt er bijgevuld, en zijn de ontluchters afgesloten? Op welke temperatuur draait de olie? De meeste ventielstoringen komen door vuile of hete olie, dus een beter ventiel in vuile olie gaat op dezelfde manier stuk. Kunnen we een oliemonster laten analyseren en de filters checken voordat we meer ventielen kopen?',
        rubric: [
          'Vraagt om gegevens over oliereinheid en een streefcode',
          'Vraagt naar routes voor vervuiling: bijvullen, ontluchters, filters',
          'Noemt olietemperatuur en stelt een olieanalyse voor voordat er van merk wordt gewisseld',
        ],
      },
      sayIt: 'Leg een operationeel manager in 60 seconden uit hoe hydrauliek kracht maakt, en waar een hydraulisch systeem meestal aan doodgaat.',
      terms: [
        { term: 'Stuurventiel', def: 'Een ventiel dat kiest waar de olie heen gaat, bijvoorbeeld om een cilinder uit of in te laten schuiven.' },
        { term: 'Drukbegrenzingsventiel', def: 'Een ventiel dat de systeemdruk begrenst door boven een ingestelde waarde naar de tank te openen.' },
        { term: 'Cilindersnelheid', def: 'Oliedebiet gedeeld door het zuigeroppervlak.' },
        { term: 'Accumulator', def: 'Een vat dat olie onder gasdruk opslaat; het blijft onder druk als de pomp stilstaat.' },
        { term: 'ISO 4406', def: 'De code voor oliereinheid, drie getallen zoals 18/16/13; lager is schoner.' },
        { term: 'Injectieletsel', def: 'Olie die door een fijne straal onder hoge druk onder de huid wordt gespoten; altijd een medisch spoedgeval.' },
      ],
    },
    {
      id: 'eng.power.airsystem',
      gist: 'Meet het specifiek vermogen (kW per m³/min) van een persluchtsysteem; nullast verspilt energie, en droger dan nodig drogen kost elk uur energie.',
      title: 'Perslucht: compressoren, regeling en luchtkwaliteit',
      pre: [
        {
          q: 'Een fabriek vraagt de hele dag de helft van de lucht die één compressor kan leveren. Welke opstelling verspilt meestal de meeste energie?',
          options: ['Eén compressor op vast toerental, die telkens leeg meedraait', 'Eén passende compressor die zijn toerental aan de vraag aanpast', 'Een kleine vaste compressor plus één die zijn toerental aanpast', 'Een compressor met regelbaar toerental en een centrale regeling'],
          answer: 'Eén compressor op vast toerental, die telkens leeg meedraait',
          why: 'Op vast toerental kan een compressor niet half werken. Hij perst dus een tijdje lucht en draait dan een tijdje leeg mee: nullast. Dan trekt hij nog zo’n kwart tot een derde van zijn vermogen, zonder lucht te leveren. Past het toerental zich aan, dan valt dat grotendeels weg.',
        },
      ],
      parts: [
        {
          id: 'specific',
          title: 'Specifiek vermogen',
          teach: [
            'Specifiek vermogen (specific power) is het elektrisch vermogen per hoeveelheid geleverde lucht: kW per m³/min vrije lucht bij een opgegeven druk. Een goede schroefcompressor op zo’n 7 bar heeft ruwweg 6 tot 7 kW per m³/min nodig (Amerikaans DOE-materiaal rekent vaak met zo’n 18 kW per 100 cfm, hetzelfde). Hele systemen zitten vaak flink hoger.\n\nBij 6,5 kW per m³/min kost één kubieke meter 6,5 / 60 = zo’n 0,11 kWh, minder dan €0,02 bij €0,15. Weinig per m³, maar fabrieken gebruiken er miljoenen.',
          ],
          why: [
            'Een compressor verbruikt een vast aantal kW om een bepaald volume lucht tot een bepaalde druk te brengen. Delen door de geleverde lucht geeft dus de energie per kuub, en dat getal maakt machines en hele systemen vergelijkbaar.',
          ],
          simpler: [
            'Wie weet hoeveel stroom een koffiemachine op een dag gebruikt, weet nog niet of hij zuinig is. Pas per kopje kun je machines vergelijken. Het specifiek vermogen is zo’n prijs per kopje, maar dan per kuub lucht.',
          ],
          ask: ['r3'],
        },
        {
          id: 'unloaded',
          title: 'Nullastbedrijf',
          teach: [
            'Nullastbedrijf (unloaded running) is een vasttoerige compressor die draait zonder samen te persen, wachtend tot de druk zakt. Hij trekt dan nog ruwweg 25 tot 35% van zijn vollastvermogen. Een compressor die de helft van zijn uren in nullast draait, verspilt veel.\n\nEen toerengeregelde compressor (VSD compressor), een met een frequentieregelaar, volgt in plaats daarvan de vraag. De gebruikelijke beste opstelling: vasttoerige compressoren vol belast voor de basis, één toerengeregelde compressor die daarbovenop bijregelt, en een masterregeling die ze aanstuurt.',
          ],
          why: [
            'Een vasttoerige compressor laat zijn motor doorlopen en opent alleen een klep om geen lucht te persen. De motor draait dan tegen wrijving, dus er blijft een flink deel van het vermogen staan terwijl er geen lucht komt.',
          ],
          simpler: [
            'In een kantoor waar niemand meer werkt maar de lampen en computers aan blijven, gaat nog een flink deel van het dagverbruik door. Een compressor in nullast is dat kantoor: er komt geen lucht uit, maar de motor loopt door. Een geregelde compressor doet de lampen uit als niemand er is.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'receiver',
          title: 'Het persluchtvat',
          teach: [
            'Een persluchtvat (air receiver) is een opslagtank na de compressoren. Het vangt korte pieken op, laat de compressoren langere, rustigere cycli draaien en houdt de druk stabiel.\n\nDrukverlies is het andere systeemverlies: drogers, filters en dunne leidingen nemen elk een deel. Volgens DOE-richtlijnen hoort het verlies van compressor tot gebruiker ruim onder 10% van de compressordruk te blijven. Meet tegelijk bij de compressor en aan het eind van het net.',
          ],
          why: [
            'Een vat met lucht onder druk werkt als buffer: pieken in de vraag komen uit het vat in plaats van direct van de compressor. Daardoor hoeft die minder vaak aan en uit, en blijft de druk in de leiding rustiger.',
          ],
          simpler: [
            'Een voorraadkast zorgt dat je niet bij elke maaltijd naar de winkel hoeft. Zo vangt een persluchtvat pieken op, zodat de compressor niet bij elke korte vraag hoeft aan en uit te schakelen en de druk in de leiding rustig blijft.',
          ],
          ask: ['r4'],
        },
        {
          id: 'quality',
          title: 'Luchtkwaliteit en drogers',
          teach: [
            'ISO 8573-1 deelt luchtkwaliteit in met drie getallen: vaste deeltjes, water en olie, geschreven als 1.4.1. Waterklasse 4 betekent een drukdauwpunt (pressure dew point) van +3 °C, typisch voor een koeldroger; klasse 2 betekent −40 °C, en daarvoor heb je een adsorptiedroger nodig die een deel van de lucht gebruikt om zichzelf te regenereren.\n\nSpecificeer wat elke gebruiker nodig heeft. De hele fabriek drogen tot −40 °C voor één gevoelige machine kost elk uur van het jaar energie.',
          ],
          why: [
            'Drogere lucht moet kouder worden gemaakt of aan een droogmiddel worden onttrokken, en hoe lager het dauwpunt, hoe meer werk dat kost. Bij een adsorptiedroger gaat bovendien lucht verloren om het droogmiddel weer te regenereren.',
          ],
          simpler: [
            'Een natte spons uitknijpen: het meeste water komt er makkelijk uit, de laatste restjes kosten steeds meer kracht. Zo kost lucht met een steeds lager dauwpunt steeds meer energie. Knijp dus niet alles kurkdroog als maar één machine dat nodig heeft.',
          ],
          ask: ['r2'],
        },
        {
          id: 'heat',
          title: 'Warmteterugwinning',
          teach: [
            'Het grootste deel van wat een compressor opneemt, wordt warmte. Verwarmt de warme lucht van een luchtgekoelde schroefcompressor een ruimte, dan noemt het DOE-factsheet terugwinning van 80 tot 90% van die warmte gangbaar; water verwarmen haalt meestal 50 tot 60%.\n\nISO 11011 beschrijft hoe je een persluchtsysteem beoordeelt. Experts zijn het eens over eerst meten: log vermogen, debiet en druk een of twee weken voor het vraagprofiel. Een scherpe vraag: “Wat is ons specifiek vermogen, en hoeveel uur draait elke compressor in nullast?”',
          ],
          why: [
            'De motor en het samenpersen maken vrijwel alle opgenomen energie weer warmte. Warme lucht kan zonder tussenstap een ruimte in; voor water moet er eerst een warmtewisselaar tussen, en die laat altijd wat achter.',
          ],
          simpler: [
            'Een bakker laat de warmte van zijn oven niet wegwaaien, maar verwarmt er de winkel mee. De compressor maakt zo’n warmte, en die kun je gebruiken om een ruimte of water voor te verwarmen, in plaats van haar de buitenlucht in te blazen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een compressorruimte heeft twee vasttoerige schroefcompressoren van 90 kW in last/nullast. Twee weken loggen: de vraag is gemiddeld 14 m³ per minuut, en samen trekken ze gemiddeld 140 kW. Dat is 10 kW per m³/min. Een goed geregeld systeem met een toerengeregelde bijregelaar haalt zo’n 7 kW per m³/min, dus 98 kW voor dezelfde lucht. Ze draaien zo’n 8.000 uur per jaar. Dat scheelt 42 kW: zo’n 336.000 kWh, ruwweg €50.000 per jaar bij €0,15 per kWh.',
            ask: 'Wat doe je eerst: de bijregelaar kiezen of de lekken aanpakken, en waarom?',
            reveal: 'Los eerst de lekken op. Dan krimpt die 14 m³/min, en de bijregelaar kies je op wat overblijft.\n\nAnders koop je een machine voor lucht die straks niet meer nodig is.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Tien kilowatt per kuub. De halve ruimte draait in nullast. Lekken eruit, dan één toerengeregelde als bijregelaar en een masterregeling.”',
      recall: [
        {
          q: 'Specifiek vermogen is de kW die nodig is om 1 m³ perslucht per minuut te maken. Een compressorruimte als geheel meet 12, een goede schroefcompressor op 7 bar haalt 6 tot 7. Wat is de waarschijnlijkste oorzaak van het gat?',
          options: ['Nullast, lekken en een slechte regeling kosten veel vermogen', 'Schroefcompressoren halen als hele ruimte nu eenmaal zo’n 12', 'De stroomprijs in de compressorruimte is hoog', 'De kW per m³/min van een ruimte is niet te vergelijken met die van een compressor'],
          answer: 'Nullast, lekken en een slechte regeling kosten veel vermogen',
          why: 'Een hele ruimte zit vaak flink boven de waarde van de compressor zelf. Het verschil zit in nullast, lekken, druk en regeling; de stroomprijs speelt geen rol in kW per m³/min.',
        },
        {
          q: '’s Nachts vraagt bijna niemand lucht. Een compressor met vast toerental draait toch door in nullast: de motor draait, maar er komt geen lucht uit. Wat trekt hij in die tijd?',
          options: ['Vrijwel niets, want de compressor perst geen lucht samen', 'Ongeveer zijn volle vollastvermogen', 'Zo’n kwart tot een derde van vollast', 'Zo’n 5% van zijn vollastvermogen'],
          answer: 'Zo’n kwart tot een derde van vollast',
          why: 'Ook zonder lucht te leveren moet de motor zichzelf en de schroeven ronddraaien. Dat kost ruwweg 25 tot 35% van het volle vermogen. Een nacht doordraaien kost dus echt geld. Vraag of hij vanzelf kan afslaan als er lang geen lucht nodig is.',
        },
        {
          q: 'De verpakkingslijn klaagt over vocht in de perslucht. Een engineer wil daarom een droger voor de hele fabriek die de lucht extreem droog maakt. Zo’n droger verbruikt zelf ook lucht. Wat vraag je eerst?',
          options: ['Hoeveel lucht de droger per uur zelf verbruikt', 'Wat het vocht de verpakkingslijn per jaar kost', 'Of er ook een zuiniger merk droger te koop is', 'Welke machines zulke droge lucht nodig hebben'],
          answer: 'Welke machines zulke droge lucht nodig hebben',
          why: 'Extreem droge lucht kost elk uur energie. Heeft één lijn die nodig, dan is een kleine droger bij die lijn genoeg, en krijgt de rest gewoon gedroogde lucht. Het verbruik en het merk doen er pas toe als je weet hoeveel lucht zo droog moet zijn.',
        },
        {
          q: 'Systeem A heeft 6 kW nodig om 1 m³ perslucht per minuut te maken, systeem B 9 kW. De stroomprijs is gelijk. Wat klopt?',
          options: ['Systeem B kost per m³ lucht ongeveer 9% meer', 'Systeem B kost per m³ lucht ongeveer de helft meer', 'Beide kosten evenveel, ze leveren dezelfde lucht', 'Systeem A kost meer, want het is zuiniger gebouwd'],
          answer: 'Systeem B kost per m³ lucht ongeveer de helft meer',
          why: 'Dit getal, kW per m³ lucht per minuut, is een soort verbruik per kilometer. Systeem B heeft 3 kW meer nodig boven op 6, en dat is de helft erbij. Bij dezelfde stroomprijs kost dezelfde lucht dus ook de helft meer. Daarom kun je systemen hiermee eerlijk vergelijken, ook als ze niet even groot zijn.',
        },
        {
          q: 'Een fabriek zet een groot vat achter haar compressoren, waarin perslucht wordt bewaard. Wat heeft ze daaraan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De lucht komt helemaal droog uit het vat', 'Vraagt een machine kort veel lucht, dan levert het vat die', 'Als de compressor uitvalt, kan de fabriek uren doordraaien', 'De compressoren hoeven minder vaak aan en uit te gaan', 'De druk in de leidingen schommelt minder'],
          answers: ['Vraagt een machine kort veel lucht, dan levert het vat die', 'De compressoren hoeven minder vaak aan en uit te gaan', 'De druk in de leidingen schommelt minder'],
          why: 'Zie het vat als een voorraadje. Vraagt een machine kort veel lucht, dan komt die uit het vat en hoeft er geen extra compressor te starten. De druk blijft rustiger. Maar het vat maakt zelf geen lucht: valt de compressor uit, dan is het snel leeg. En drogen doet de droger.',
        },
        {
          q: 'Een compressor maakt vooral warmte. Blaas je die warme lucht een hal in, dan gebruik je zo’n 80 tot 90% ervan. Een fabriek wil er liever water mee verwarmen, via een warmtewisselaar. Hoeveel is dan gewoonlijk bruikbaar?',
          options: ['Bijna niets, zo’n 10 tot 20%: lucht is te koud voor water', 'Minder, zo’n 50 tot 60%: de extra stap kost warmte', 'Evenveel, zo’n 80 tot 90%: de warmte komt uit dezelfde lucht', 'Meer, zo’n 100%: water neemt warmte beter op dan lucht'],
          answer: 'Minder, zo’n 50 tot 60%: de extra stap kost warmte',
          why: 'De warmte moet eerst van de lucht door een wand naar het water. Een deel blijft in de lucht zitten en waait weg. Toch kan water de betere keuze zijn: een hal hoef je in de zomer niet te verwarmen, terwijl spoelwater het hele jaar nodig kan zijn.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil haar compressorruimte vernieuwen en zuiniger maken. In welke volgorde pak je dat aan?',
          kind: 'order',
          items: ['Meet een paar weken luchtvraag en vermogen', 'Los de lekken op die uit die meting blijken', 'Kies een compressor met regelbaar toerental op de vraag die zonder die lekken overblijft', 'Reken met de draaiuren van die nieuwe opstelling uit of warmte terugwinnen loont'],
          why: 'Eerst meten wat je hebt, dan de vraag verkleinen, dan pas de machine kiezen. Hoeveel warmte er terug te winnen is, hangt af van de uren die de nieuwe opstelling draait.',
        },
      ],
      situation: {
        scene: 'Bij een automotive toeleverancier moet de compressorruimte worden vernieuwd. De leverancier stelt drie nieuwe toerengeregelde compressoren van 110 kW voor, “voor redundantie en besparing”, op basis van de typeplaatjes van de oude.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we eerst twee weken debiet, vermogen en druk loggen, om het echte vraagprofiel te zien, weekenden inbegrepen? Hoeveel van de vraag is lekkage die we kunnen oplossen voordat we iets dimensioneren? Drie toerengeregelde compressoren die tegen elkaar in regelen, besparen weinig; een basiscompressor plus één toerengeregelde bijregelaar met masterregeling past misschien beter. Welk specifiek vermogen garandeert de leverancier bij onze druk, en zit warmteterugwinning in de offerte?',
        rubric: [
          'Vraagt om een gemeten vraagprofiel voordat er gedimensioneerd wordt',
          'Verlaagt eerst lekken en vraag',
          'Bevraagt de regelopzet en vraagt om gegarandeerd specifiek vermogen en warmteterugwinning',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat specifiek vermogen is en waarom een compressor in nullast geld verspilt.',
      terms: [
        { term: 'Specifiek vermogen', def: 'Elektrisch vermogen per hoeveelheid geleverde lucht, in kW per m³/min vrije lucht bij een opgegeven druk.' },
        { term: 'Nullastbedrijf', def: 'Een vasttoerige compressor die draait zonder samen te persen; hij trekt nog ruwweg 25 tot 35% van zijn vollastvermogen.' },
        { term: 'Toerengeregelde compressor', def: 'Een compressor met een frequentieregelaar die zijn levering afstemt op de vraag.' },
        { term: 'Persluchtvat', def: 'Een opslagtank in het persluchtsysteem die pieken opvangt en de druk stabiel houdt.' },
        { term: 'ISO 8573-1', def: 'De norm die persluchtkwaliteit indeelt naar deeltjes, water en olie, geschreven als 1.4.1.' },
      ],
    },
    {
      id: 'eng.power.fluidsafety',
      gist: 'Bij hydrauliek en pneumatiek moet opgeslagen energie na het scheiden weg of geblokkeerd zijn: accumulatoren ontladen, lasten vasthouden, nul druk aantonen.',
      title: 'Perslucht en hydrauliek: veilig ontwerpen en de juiste actuator kiezen',
      pre: [
        {
          q: 'Een persluchtmachine staat uit: de stroom is eraf en de hoofdkraan voor de lucht is dicht. Toch houdt een cilinder zonder veer een klem nog stevig dicht. Hoe komt dat waarschijnlijk?',
          options: ['De besturing stuurt het ventiel van de klem nog aan', 'De compressor voert nog lucht aan naar de klem', 'De lucht in de cilinder zit opgesloten en blijft drukken', 'Een veer houdt de klem dicht zodra de luchtdruk wegvalt'],
          answer: 'De lucht in de cilinder zit opgesloten en blijft drukken',
          why: 'De kraan houdt nieuwe lucht tegen, maar de lucht in de cilinder kan er niet uit en blijft duwen, zoals in een opgepompte band. Maak je een slang los, dan kan de klem ineens bewegen en iemand verwonden. Zet dus eerst vast wat kan bewegen, ontlucht, en controleer dat de druk weg is.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Normen voor fluid power',
          teach: [
            'ISO 4413 (hydrauliek) en ISO 4414 (pneumatiek) geven de algemene regels en veiligheidseisen voor vloeistof- en luchtaandrijvingen (fluid power). Machinebouwers gebruiken ze om aan de EU-machineregels te voldoen: de Machinerichtlijn, die vanaf 20 januari 2027 wordt vervangen door de Machineverordening (EU) 2023/1230.\n\nDe kern: geen onverwachte beweging, een manier om elke drukbron te scheiden en af te laten, onderdelen die de hoogste druk aankunnen, en bescherming tegen falende slangen.',
          ],
          why: [
            'Een vloeistof- of luchtaandrijving houdt energie vast in olie of lucht onder druk, die kan bewegen als een slang knapt of een ventiel haperen. De regels dwingen af dat elke bron kan worden gescheiden en leeggemaakt.',
          ],
          simpler: [
            'Een trampoline heeft een net rondom omdat springen soms misgaat. Een vloeistofmachine heeft zulke regels omdat een slang kan knappen of een ventiel kan haperen. De bescherming moet er zijn voordat het misgaat, niet erna.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stored',
          title: 'Opgeslagen energie',
          teach: [
            'Opgeslagen energie (stored energy) is wat na het scheiden overblijft. Bij hydrauliek en pneumatiek: accumulatoren, die zich volgens ISO 4413 bij uitschakelen automatisch moeten ontladen of veilig worden afgesloten; druk ingesloten in cilinders achter terugslagkleppen of dichte ventielen; lasten die door druk omhoog worden gehouden; veren.\n\nEen lasthoudventiel (load-holding valve) op een cilinder voorkomt dat een opgeheven last valt als een slang knapt. Vergrendelen en nul aantonen gaat zoals in Veilig werken op de vloer en in het station: manometers op nul, lasten geblokkeerd, dan een startpoging.',
          ],
          why: [
            'Als de pomp of compressor stopt, blijft olie of lucht in cilinders, vaten en leidingen onder druk staan en kan een last omhoog blijven. Pas als de druk is afgelaten en elke last is opgevangen, kan er niets meer bewegen.',
          ],
          simpler: [
            'Een geschudde fles cola: de dop is dicht, maar de druk staat erop. Draai je de dop zonder na te denken los, dan spuit hij. Zo houdt een cilinder of vat druk vast na het uitzetten, tot iemand haar afvoert.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'dump',
          title: 'Afsluit- en ontluchtingsventiel',
          teach: [
            'Pneumatische machines hebben een afsluit- en ontluchtingsventiel (dump valve) nodig: een vergrendelbaar ventiel dat de toevoer afsluit en de lucht erachter laat ontsnappen. Na een stop bouwt een softstartventiel de druk langzaam op, zodat cilinders die tijdens de stop zijn verschoven bij het herstarten niet naar hun eindstand klappen.\n\nWat je ziet bij een goede machine: één vergrendelbaar ontluchtingsventiel per machine, duidelijk gemarkeerd, met een manometer erachter.',
          ],
          why: [
            'Een afsluitventiel scheidt de bron en een ontluchting laat de lucht erachter weglopen, dus er blijft geen druk in de machine. Een plotselinge toevoer bij herstarten duwt verschoven cilinders in één klap naar hun eindstand; langzaam opbouwen voorkomt dat.',
          ],
          simpler: [
            'Een springkussen laat je eerst leeglopen met de blazer uit en de opening open, dan zakt het rustig in elkaar. Pomp je het weer vol, doe dat dan langzaam, anders klapt het plotseling omhoog. Zo werken het ontluchtingsventiel en het softstartventiel.',
          ],
          ask: ['r5'],
        },
        {
          id: 'whip',
          title: 'Rondslaande slangen',
          teach: [
            'Een rondslaande slang (hose whip) is het heftige zwiepen van een slang onder druk die knapt of uit zijn koppeling schiet. Slangbreukbeveiligingen, afschermingen en een goede routing beschermen ertegen.\n\nSlangen verouderen ook als ze er goed uitzien. De Duitse DGUV-regel 113-020 adviseert hydraulische slangleidingen na hooguit zes jaar gebruik te vervangen, tenzij de fabrikant iets anders zegt. Controleer op schuren, knikken, bulten en lekken bij de geperste uiteinden; voel nooit met je hand naar lekken.',
          ],
          why: [
            'Snel uitstromende vloeistof duwt de slang de andere kant op, dus een los uiteinde zwiept rond. Afschermingen en een goede bevestiging houden hem op zijn plek. Veroudering maakt het rubber broos, ook als het er goed uitziet.',
          ],
          simpler: [
            'Een brandweerman houdt een brandslang stevig vast omdat de straal terugduwt. Laat de brandweerman los, dan zwiept de slang rond. Een geknapte hydraulische slang doet hetzelfde, daarom zit hij goed vast en soms achter een scherm.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'De juiste actuator kiezen',
          teach: [
            'De actuator kiezen: pneumatiek is goedkoop in aanschaf en simpel, maar draait op de duurste energie in de fabriek. Elektrische actuatoren kosten meer, maar gebruiken veel minder energie voor frequente, precieze bewegingen. Hydrauliek wint bij zeer grote krachten.\n\nHydraulische aggregaten met een vaste pomp draaien vaak de hele ploeg voor korte stukjes werk; toerengeregelde pompaandrijvingen besparen daar volgens veel praktijkverhalen een derde of meer. Een scherpe vraag: “Wat vraagt deze beweging: kracht, snelheid, posities of vasthouden?”',
          ],
          why: [
            'Lucht is samendrukbaar en moet eerst worden samengeperst, waarbij veel energie warmte wordt. Een elektrische actuator zet stroom direct om in beweging. Olie is niet samendrukbaar en haalt hoge druk, dus hydrauliek heeft de grootste krachtdichtheid.',
          ],
          simpler: [
            'Je kiest je gereedschap naar de klus. Voor een kleine schroef pak je een handig schroevendraaiertje, voor een muur een boormachine en voor een dikke boom een kettingzaag. Pneumatiek is het schroevendraaiertje: handig, maar duur als je het de hele dag gebruikt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een dubbelwerkende pneumatische cilinder, boring 50 mm en slag 200 mm, werkt op 6 bar overdruk, 20 cycli per minuut, 4.000 uur per jaar. Hij verbruikt zo’n 26.000 m³ vrije lucht per jaar. Bij 0,11 kWh per m³ en €0,15 per kWh is dat zo’n 2.900 kWh, ruwweg €430 per jaar, nog zonder lekken.',
            ask: 'Wat betekent dit voor een lijn met 40 van zulke cilinders?',
            reveal: 'Dat is zo’n €17.000 per jaar aan lucht, nog zonder lekken.\n\nEen elektrische actuator voor de drukste cilinders is het bekijken waard.',
          },
          ask: ['r1', 'r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Hoofdschakelaar uit is niet genoeg. Lucht eraf, de stempel blokkeren, checken dat de manometer op nul staat, dan pas proberen. En die slang is negen jaar oud.”',
      recall: [
        {
          q: 'De zware stempel van een hydraulische pers hangt omhoog op oliedruk. De pomp is uitgezet en vergrendeld. Een monteur moet onder de stempel werken. Wat moet er eerst nog gebeuren, en in welke volgorde?',
          options: ['De druk aflaten, nul aantonen en dan de stempel blokkeren', 'De stempel blokkeren, dan de druk aflaten en nul aantonen', 'Het stuurventiel van de pers sluiten, dan lekkage meten', 'De noodstop van de pers vastzetten, dan proberen te starten'],
          answer: 'De stempel blokkeren, dan de druk aflaten en nul aantonen',
          why: 'De stempel hangt op olie. Laat je eerst de druk af, dan zakt hij en kan hij iemand verpletteren: het blok komt te laat. Eerst dus een stevig blok of een pen, dan de druk eraf, nul controleren en een startpoging doen. Een ventiel kan lekken, en een noodstop houdt niets omhoog.',
        },
        {
          q: 'Een verpakkingslijn maakt duizenden snelle, precieze slagen per dag met pneumatische cilinders en kleine lasten. Wat is het meest de moeite van het bekijken waard?',
          options: ['Of elektrische actuatoren het met veel minder energie kunnen', 'Of hydrauliek op 200 bar goedkoper is in gebruik en onderhoud', 'Of de cilinders een grotere boring kunnen krijgen', 'Of de compressor een hogere druk kan leveren'],
          answer: 'Of elektrische actuatoren het met veel minder energie kunnen',
          why: 'Pneumatiek draait op de duurste energie in de fabriek. Voor frequente, precieze bewegingen gebruiken elektrische actuatoren veel minder energie; hydrauliek wint pas bij zeer grote krachten.',
        },
        {
          q: 'Een hydraulische cilinder houdt een last omhoog. De slang naar de cilinder knapt. Wat voorkomt dat de last valt?',
          options: ['Een klep in de slang, die de olie langzamer laat stromen', 'Een dikkere slang, die meer olie tegelijk kan doorlaten', 'Een drukmeter, die laat zien dat de druk is weggevallen', 'Een klep op de cilinder, die dicht blijft tot je hem stuurt'],
          answer: 'Een klep op de cilinder, die dicht blijft tot je hem stuurt',
          why: 'De klep zit op de cilinder zelf, dus vóór de slang die knapt. Zonder stuursignaal blijft hij dicht en kan de olie er niet uit. Dit heet een lasthoudventiel. Een klep in de slang vertraagt alleen. Ga ook met zo’n ventiel nooit onder een last die niet geblokkeerd is.',
        },
        {
          q: 'In een persluchtcilinder op 6 bar past 1 liter. Er zijn geen lekken. Toch moet de compressor voor elke vulling zo’n 7 liter buitenlucht aanzuigen. Hoe komt dat?',
          options: ['De cilinder wordt bij een slag aan twee kanten gevuld', 'De droger en de filters houden een groot deel tegen', 'De lucht in de cilinder is stevig samengeperst', 'De lucht zet door de warmte van de compressor uit'],
          answer: 'De lucht in de cilinder is stevig samengeperst',
          why: 'Op 6 bar zit er in dezelfde ruimte zo’n zeven keer zoveel lucht als buiten. Al die lucht moet de compressor eerst aanzuigen en samenpersen, en na de slag blaas je haar weg. Daarom is een kleine cilinder die vaak beweegt een grote verbruiker. Drogen kost ook iets, maar lang niet zoveel.',
        },
        {
          q: 'Een bouwer maakt een machine die beweegt met olie en met perslucht. Voor de veiligheid heeft hij drie documenten nodig. Waar gaat elk over?',
          kind: 'match',
          pairs: [
            ['ISO 4413', 'Veilig werken met olie onder druk'],
            ['ISO 4414', 'Veilig werken met perslucht'],
            ['Verordening (EU) 2023/1230', 'De wet voor hele machines, die vanaf 20 januari 2027 geldt'],
          ],
          why: 'Olie onder hoge druk kan door de huid spuiten. Perslucht zet uit en kan delen onverwacht laten schieten. Daarom hebben ze elk een eigen norm. De verordening is de wet; met de normen laat de bouwer zien dat hij eraan voldoet. Ze vervangt de oude Machinerichtlijn.',
        },
        {
          q: 'Aan een machine op perslucht moet je veilig kunnen werken en hem daarna veilig kunnen starten. Op de luchttoevoer zitten een afsluit- en ontluchtingsventiel en een softstartventiel. Wat doen die twee? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het softstartventiel zet meteen de volle druk op de machine', 'Het ontluchtingsventiel kun je met een slot vergrendelen', 'Het ontluchtingsventiel laat de lucht erachter ontsnappen', 'Het softstartventiel vervangt het slot bij onderhoud', 'Het softstartventiel voorkomt dat cilinders bij het herstarten naar hun eindstand klappen'],
          answers: ['Het ontluchtingsventiel kun je met een slot vergrendelen', 'Het ontluchtingsventiel laat de lucht erachter ontsnappen', 'Het softstartventiel voorkomt dat cilinders bij het herstarten naar hun eindstand klappen'],
          why: 'Het ontluchtingsventiel sluit de toevoer af en laat de lucht erachter ontsnappen. Na de stop bouwt het softstartventiel de druk langzaam op, zodat verschoven cilinders niet klappen. Vertrouw bij onderhoud niet op dat softstartventiel in plaats van een slot: dan kan er lucht op de machine komen terwijl je eraan werkt, en dat is gevaarlijk.',
        },
      ],
      practice: [
        {
          q: 'Een monteur heeft de stroom en de pomp van een hydraulische pers uitgeschakeld en vergrendeld. Hij wil eraan gaan werken. Welke energie kan er nu nog in zitten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het oliepeil in de tank van de pers', 'Een drukvat (accumulator) dat nog onder druk staat', 'Druk die in een cilinder is opgesloten', 'Een last die door druk omhoog blijft', 'Een veer die gespannen staat'],
          answers: ['Een drukvat (accumulator) dat nog onder druk staat', 'Druk die in een cilinder is opgesloten', 'Een last die door druk omhoog blijft', 'Een veer die gespannen staat'],
          why: 'Uitschakelen haalt opgeslagen energie niet weg. Een drukvat, opgesloten druk, een geheven last en een gespannen veer kunnen plotseling bewegen. Dat is gevaarlijk. Ondersteun daarom eerst de last, laat dan pas de druk af en controleer dat alles op nul staat voordat je begint. Het oliepeil is geen energie.',
        },
      ],
      situation: {
        scene: 'Bij een meubelfabriek werd een operator geraakt door een pneumatische klem die bewoog toen hij een storing verhielp. De machine was gestopt met de noodstop en de hoofdluchtkraan was dicht. Het management vraagt je mee te doen aan het onderzoek.',
        ask: 'Waar kijk je naar?',
        model: 'Waar kon lucht ingesloten blijven nadat de hoofdkraan dicht was: tussen ventielen en cilinders, in een lokaal vat? Is er een vergrendelbaar ontluchtingsventiel dat de machine leeg laat lopen, en een softstartventiel? Vroeg de procedure voor storingen verhelpen om vergrendelen en nul aantonen, zoals ISO 4414 en onze vergrendelregels verwachten, of leunde ze op de noodstop? Verbeter dan het ontwerp en de procedure, niet alleen de training van de operator.',
        rubric: [
          'Zoekt naar ingesloten lucht en opgeslagen energie nadat de toevoer dicht was',
          'Checkt een vergrendelbaar ontluchtingsventiel en softstart zoals ISO 4414 verwacht',
          'Bevraagt de procedure en het leunen op de noodstop, en verbetert het ontwerp voor de schuldvraag',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de lucht- of olietoevoer dichtdraaien een machine niet veilig maakt, en wat wel.',
      terms: [
        { term: 'ISO 4413', def: 'De norm met algemene regels en veiligheidseisen voor hydraulische systemen en hun onderdelen.' },
        { term: 'ISO 4414', def: 'De norm met algemene regels en veiligheidseisen voor pneumatische systemen en hun onderdelen.' },
        { term: 'Opgeslagen energie', def: 'Energie die na het scheiden achterblijft, zoals druk, veren, geladen elektronica of een opgeheven last.' },
        { term: 'Lasthoudventiel', def: 'Een ventiel op een cilinder dat een last op zijn plaats houdt als een slang faalt, en alleen opent op een stuursignaal.' },
        { term: 'Afsluit- en ontluchtingsventiel', def: 'Een vergrendelbaar ventiel dat de luchttoevoer naar een machine afsluit en de lucht erachter laat ontsnappen.' },
        { term: 'Rondslaande slang', def: 'Het heftige zwiepen van een slang onder druk die knapt of uit zijn koppeling schiet.' },
      ],
    },
  ],
};

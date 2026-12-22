// perf.data (Nederlands, concept): onderwerp D3 Wat één cijfer verbergt, vier niveaus: één cijfer voor veel gevallen, welke samenvatting past, als het totaal iets anders zegt dan de delen, wat de directie niet ziet.
// Alle bedrijven en getallen zijn verzonnen. Gemiddelden en mediaan worden getoond en gelezen, niet uitgerekend door de lezer.
export default {
  lessons: [
    {
      id: 'perf.data.average',
      gist: 'Een gemiddelde vervangt veel gevallen door één getal; bekijk daarom ook de gevallen zelf.',
      title: 'Eén cijfer voor veel gevallen',
      pre: [
        {
          q: 'Een teamleider zegt: “Een reparatie duurt bij ons gemiddeld 20 dagen.” Wat weet je dan over één reparatie?',
          options: [
            'Dat die ongeveer 20 dagen duurde, met een paar dagen verschil',
            'Weinig: die kan veel korter of veel langer hebben geduurd',
            'Dat die in de helft van de gevallen binnen 20 dagen klaar was',
            'Dat die het vaakst 20 dagen in beslag heeft genomen',
          ],
          answer: 'Weinig: die kan veel korter of veel langer hebben geduurd',
          why: 'Een gemiddelde zegt iets over de hele groep samen. Hoe de losse gevallen liggen, zie je er niet aan.',
        },
      ],
      parts: [
        {
          id: 'onenumber',
          title: 'Van stippen naar één cijfer',
          teach: [
            'Stel: acht reparaties duurden elk een aantal dagen. Je kunt ze als stippen op een lijn zetten, met de dagen eronder. Elke stip is één geval: één reparatie.',
            'Het gemiddelde is alle dagen bij elkaar opgeteld en gedeeld door het aantal gevallen. Zo vervangt één getal alle stippen. Handig voor een bord, maar je ziet niet meer waar de stippen lagen.',
          ],
          why: [
            'Als je eerst de losse gevallen voor je ziet, weet je wat er straks verdwijnt.',
            'Eén getal past op een bord en in een zin. Wat je ervoor inlevert, is de spreiding van de gevallen.',
          ],
          simpler: ['Denk aan de cijfers van een klas. Eén klassengemiddelde past op een briefje, maar je weet niet meer wie een onvoldoende had en wie een negen.', null],
          ask: ['r0'],
        },
        {
          id: 'shapes',
          title: 'Drie vormen, één gemiddelde',
          teach: [
            'Kijk naar drie ploegen met elk acht reparaties. Bij alle drie is het gemiddelde 20 dagen. Elke stip is één geval.\n\n• Dicht bijeen: 18 tot 22 dagen.\n• Lange staart: de meeste tussen 10 en 16, met uitschieters (ver van de rest) van 24 en 60.\n• Twee groepen: vier rond 10 en vier rond 30. Niet één duurde ongeveer 20.',
          ],
          why: ['Drie heel verschillende ploegen krijgen op het bord hetzelfde getal. Wie alleen dat getal ziet, behandelt ze gelijk.'],
          simpler: [
            'Denk aan drie wandelgroepen die gemiddeld even ver komen. Bij de eerste loopt iedereen samen, bij de tweede haakt één ver achter aan, de derde splitst in snelle en trage lopers.',
          ],
          pictures: [
            {
              id: 'perf.data.average.shapes',
              alt: 'Drie stippenrijen met hetzelfde gemiddelde van 20 dagen: dicht bijeen, met een lange staart tot 60, en in twee groepen rond 10 en 30.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'median',
          title: 'Gemiddelde en mediaan',
          teach: [
            'De mediaan is de middelste waarde als je alle gevallen op volgorde zet; bij een even aantal ligt hij midden tussen de twee middelste.\n\nUitschieters trekken het gemiddelde mee, de mediaan veel minder.',
            'Liggen gemiddelde en mediaan ver uit elkaar, kijk dan naar de gevallen. Liggen ze dicht bij elkaar, kijk dan ook: bij twee groepen zijn beide 20, en niemand zat daar.',
          ],
          why: [
            'Eén traag geval van 60 dagen verschuift het gemiddelde, terwijl de middelste reparatie dezelfde blijft.',
            'Twee getallen die gelijk zijn, bewijzen niet dat de gevallen dicht bij elkaar liggen.',
          ],
          simpler: ['Zet acht mensen op een rij van klein naar groot. De mediaan is de lengte midden in de rij. Komt er een reus bij de laatste, dan verandert het midden nauwelijks.', null],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. De ploeg met de lange staart: 10, 11, 12, 13, 14, 16, 24 en 60 dagen.\n\nHet gemiddelde is 20 dagen. De mediaan is 13,5: midden tussen de vierde en de vijfde waarde.\n\nZeg je “onze reparaties duren 20 dagen”, dan klinkt dat als normaal. Maar zes van de acht waren binnen 16 dagen klaar. De 60 verdient een eigen vraag: wat gebeurde daar?',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Gemiddeld doen we er 20 dagen over.”',
      recall: [
        {
          q: 'Op een bord staat alleen “gemiddelde doorlooptijd 12 dagen”. Wat kun je met zekerheid niet uit dat ene getal halen?',
          options: [
            'Dat de doorlooptijd in dagen is geteld en niet in uren',
            'Hoe lang de orders samen gemiddeld hebben geduurd',
            'Dat het getal over meer dan één order tegelijk gaat',
            'Of er orders bij zijn die veel langer hebben geduurd',
          ],
          answer: 'Of er orders bij zijn die veel langer hebben geduurd',
          why: 'Het gemiddelde vat de gevallen samen. Uitschieters kunnen erin verstopt zitten; je ziet ze alleen bij de losse gevallen.',
        },
        {
          q: 'Drie ploegen hebben elk een gemiddelde van 20 dagen. Bij welke ploeg is geen enkele reparatie rond de 20 dagen klaar?',
          options: [
            'Bij de ploeg met vier rond 10 dagen en vier rond 30',
            'Bij de ploeg waar de reparaties tussen 18 en 22 liggen',
            'Bij de ploeg met de meeste onder 16 en één van 60 dagen',
            'Bij geen van de drie, want het gemiddelde is 20',
          ],
          answer: 'Bij de ploeg met vier rond 10 dagen en vier rond 30',
          why: 'Bij twee groepen ligt het gemiddelde in een gat. Bij de lange staart zit er een reparatie van 24 dagen, en dicht bijeen ligt alles rond 20.',
        },
        {
          kind: 'all',
          q: 'Bij welke waarnemingen ga je naar de losse gevallen kijken? Kies alle juiste antwoorden uit de lijst.',
          options: [
            'Het gemiddelde is 20 en de mediaan 13,5 dagen',
            'Het bord is net opnieuw opgemaakt en oogt rustig',
            'Het gemiddelde en de mediaan zijn allebei 20 dagen',
            'Het getal staat op het bord in grote cijfers',
            'Het getal stuurt een afspraak met de klant',
          ],
          answers: ['Het gemiddelde is 20 en de mediaan 13,5 dagen', 'Het gemiddelde en de mediaan zijn allebei 20 dagen', 'Het getal stuurt een afspraak met de klant'],
          why: 'Een verschil wijst op uitschieters, gelijke getallen kunnen twee groepen verbergen, en bij een klantafspraak telt elk geval. Opmaak en lettergrootte zeggen niets over de gevallen.',
        },
        {
          q: 'Van zeven offertes is bij zes de doorlooptijd kort en bij één heel lang. Wat doet die ene met gemiddelde en mediaan?',
          options: [
            'Ze schuiven even ver op, want de offerte telt in beide mee',
            'De mediaan schuift flink op, het gemiddelde veel minder',
            'Het gemiddelde schuift flink op, de mediaan veel minder',
            'Geen van beide verandert, want één geval is te weinig',
          ],
          answer: 'Het gemiddelde schuift flink op, de mediaan veel minder',
          why: 'In het gemiddelde telt de waarde zelf mee, dus een lange offerte trekt. De mediaan kijkt alleen naar wie in het midden staat.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke beschrijving aan de vorm die erbij past.',
          pairs: [
            ['Vrijwel alle gevallen liggen vlak bij elkaar', 'Dicht bijeen'],
            ['De meeste zijn kort, een paar zijn heel lang', 'Lange staart'],
            ['Er zijn twee soorten werk met elk eigen duur', 'Twee groepen'],
          ],
          why: 'Dicht bijeen is voorspelbaar. Een lange staart vraagt om de uitschieters. Twee groepen vragen om de vraag wat hen onderscheidt.',
        },
        {
          kind: 'best',
          q: 'Een manager vraagt of jij het cijfer “gemiddeld 20 dagen” voor hem mag samenvatten voor de directie. Wat is het beste eerste antwoord?',
          options: [
            '“Zeker, ik zet er 20 dagen in, want dat is het gemiddelde.”',
            '“Mag ik de losse gevallen zien, dan weet ik wat ik vertel.”',
            '“Ik neem liever de mediaan, die is eerlijker.”',
            '“Liever niet, een gemiddelde geeft een vals beeld.”',
          ],
          answer: '“Mag ik de losse gevallen zien, dan weet ik wat ik vertel.”',
          close: '“Zeker, ik zet er 20 dagen in, want dat is het gemiddelde.”',
          why: 'De losse gevallen laten zien of het getal de lading dekt. Ongezien overnemen kan misleiden, en geen van beide samenvattingen is op zichzelf eerlijk of vals.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de teamleider: “We zeggen klanten dat een herstel gemiddeld 20 dagen duurt. Dat klopt precies.”',
        ask: 'Wat zeg je?',
        model: 'Het gemiddelde kan kloppen en toch zegt het een klant weinig. Kun je de acht laatste herstellingen laten zien? Als de meeste in twee weken klaar zijn en eentje zestig dagen duurde, klopt “20 dagen” voor bijna niemand. Dan vertellen we liever iets anders.',
        rubric: ['Geeft toe dat het gemiddelde kan kloppen', 'Vraagt naar de losse gevallen', 'Legt uit wat een klant mist aan één getal'],
        pushback: {
          lines: ['Klanten willen één getal, geen verhaal met stippen.', 'Gemiddeld is gemiddeld, meer kan ik er niet van maken.'],
          model: 'Dat snap ik, een klant wil één getal. Juist daarom wil ik weten of dat getal voor de meeste klanten waar is. Als ik de acht gevallen zie, kan ik zeggen welk getal je eerlijk kunt noemen.',
          rubric: ['Erkent de wens naar één getal', 'Koppelt de stap aan wat de klant ervaart', 'Vraagt concreet de losse gevallen'],
        },
      },
      sayIt: 'Vertel in 60 seconden waarom drie ploegen met hetzelfde gemiddelde toch heel verschillend kunnen zijn.',
      terms: [
        { term: 'Gemiddelde', def: 'Alle waarden opgeteld en gedeeld door het aantal gevallen.' },
        { term: 'Mediaan', def: 'De middelste waarde als je alle gevallen op volgorde zet.' },
        { term: 'Uitschieter', def: 'Een geval dat ver van de rest ligt.' },
        { term: 'Lange staart', def: 'Een paar gevallen die veel langer duren dan de meeste.' },
      ],
    },
    {
      id: 'perf.data.summary',
      gist: 'Kies de samenvatting bij de vraag, en kijk of openstaande gevallen zijn meegeteld voordat je rapporteert.',
      title: 'Welke samenvatting past bij de vraag?',
      pre: [
        {
          q: 'Een verkoopmanager vraagt: “Halen we onze beloofde levertijd?” Welk getal zet je neer?',
          options: [
            'Het aantal orders dat deze maand bij de klant is geleverd',
            'De gemiddelde levertijd van de orders van deze maand',
            'De langste levertijd die deze maand is voorgekomen',
            'Het deel van de orders dat binnen de belofte is geleverd',
          ],
          answer: 'Het deel van de orders dat binnen de belofte is geleverd',
          why: 'De vraag gaat over een belofte per order. Dan tel je hoeveel orders haar halen.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie vragen, drie cijfers',
          teach: [
            'Kies de samenvatting bij de vraag:\n• Wat is normaal? De mediaan, de middelste waarde op volgorde.\n• Houden we onze belofte? Het aandeel op tijd.\n• Hoe erg kan het worden? Een percentiel of de traagste gevallen.',
            'Een percentiel is de waarde waar een vast deel van de gevallen onder of op blijft. Bij het 90e percentiel is dat negen van de tien.',
          ],
          why: [
            'Elke vraag kijkt naar een ander stuk van de stippen: het midden, de grens van de belofte of het uiteinde.',
            'Met een percentiel zie je het uiterste zonder dat één vreemd geval alles bepaalt.',
          ],
          simpler: ['Denk aan je reis naar werk. Hoe lang duurt het meestal, hoe vaak kom je op tijd, en hoe erg is de ergste ochtend? Drie vragen, drie antwoorden.', null],
          ask: ['r0', 'c0'],
        },
        {
          id: 'open',
          title: 'Wat nog openstaat',
          teach: [
            'Kijk voor je rapporteert of openstaande gevallen ontbreken. Een order die al 38 dagen open staat, is te laat, ook al is hij niet geleverd.',
            'In het plaatje zie je 16 geleverde orders (dichte stippen) en 4 die nog open staan (open rondjes). Beloofd is 20 dagen en de mediaan van de geleverde orders is 12.\n\nVan de geleverde waren er 14 binnen 20 dagen. Drie open orders zijn al over de 20. De traagste geleverde order duurde 46 dagen.',
          ],
          why: ['Wie alleen klare orders telt, telt de langzaamste niet mee. Het beeld wordt vanzelf te mooi.', 'Zonder de open orders lijkt de belofte vaker gehaald dan de klant het beleeft.'],
          simpler: ['Stel dat je alleen de gasten telt die het restaurant tevreden verlieten. De mensen die nog aan tafel zitten te wachten, tel je niet, terwijl zij juist het probleem zijn.', null],
          pictures: [
            {
              id: 'perf.data.summary.orders',
              alt: 'Stippen van levertijden: 16 geleverde en 4 nog open orders, met de mediaan op 12 en beloofd op 20 dagen. De traagste is omcirkeld.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant rapporteert: “14 van de 16 geleverde orders op tijd.” Jij kijkt naar de open orders.\n\nDrie staan al langer dan 20 dagen open: 25, 31 en 38 dagen. Die zijn nu al te laat. Eén van 16 dagen kan nog op tijd zijn.\n\nJe zet erbij: “Daarnaast drie open orders die al over de belofte zijn.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'pair',
          title: 'Twee cijfers naast elkaar',
          teach: [
            'Eén cijfer beantwoordt één vraag. Zet er daarom twee naast elkaar, bijvoorbeeld het aandeel op tijd en de traagste gevallen.',
            'Zet bij een percentage altijd het aantal gevallen: “88 procent, 14 van 16”. Waarom kleine aantallen zo springen, hoort bij de module Spreiding en besluiten.\n\nHoe lang open werk al openstaat, kun je ook meten. Dat staat in Agile bij doorstroomcijfers.',
          ],
          why: [
            'Elk van beide kan er goed uitzien terwijl de ander iets mist. Samen vullen ze elkaar aan.',
            '88 procent van 16 orders en van 1600 orders weegt heel anders. Met het aantal erbij zie je dat.',
          ],
          simpler: ['Denk aan een schoolrapport met een cijfer en een opmerking. Het cijfer zegt hoe goed, de opmerking wat er nog scheef ging.', null],
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Onze gemiddelde levertijd is netjes onder de belofte.”',
      recall: [
        {
          kind: 'match',
          q: 'Koppel elke vraag van een manager aan de samenvatting die erbij past.',
          pairs: [
            ['Hoe lang duurt een normale order?', 'De mediaan'],
            ['Houden we onze belofte aan de klant?', 'Het aandeel op tijd'],
            ['Hoe lang wachten de pechvogels?', 'Een percentiel of de traagste gevallen'],
          ],
          why: 'Midden, belofte en uiteinde vragen elk een andere samenvatting.',
        },
        {
          q: 'Een rapport meldt dat 95 procent van de geleverde orders op tijd was. Wat vraag je als eerste na?',
          options: [
            'Of de mediaan van vorig jaar op dezelfde manier is berekend',
            'Of het percentage met één decimaal meer is af te ronden',
            'Of er orders openstaan die al over de beloofde tijd zijn',
            'Of het bord voortaan de gemiddelde levertijd moet tonen',
          ],
          answer: 'Of er orders openstaan die al over de beloofde tijd zijn',
          why: 'Alleen geleverde orders tellen kan de late open orders verbergen. Dat verandert het antwoord meteen; de andere vragen niet.',
        },
        {
          q: 'Een order staat al 31 dagen open en de belofte was 20 dagen. Hoe tel je die order mee?',
          options: [
            'Als te laat, want hij is de belofte al voorbij',
            'Niet: een order telt pas mee na de levering',
            'Als op tijd, tot de klant er zelf over klaagt',
            'Als onbekend, want niemand weet hoe lang hij duurt',
          ],
          answer: 'Als te laat, want hij is de belofte al voorbij',
          why: 'Wat de uiteindelijke duur wordt, weet niemand, maar de belofte is al gebroken. Weglaten maakt het cijfer te mooi.',
        },
        {
          kind: 'all',
          q: 'Je schrijft een weekregel over levertijden. Wat zet je erbij? Kies alle juiste antwoorden.',
          options: [
            'Hoeveel orders achter het percentage zitten',
            'Of open orders al over de beloofde tijd zijn',
            'Het percentage zonder iets erbij, dat leest snel',
            'Wat de traagste order deze week duurde',
            'Het gemiddelde, omdat dat de klant geruststelt',
          ],
          answers: ['Hoeveel orders achter het percentage zitten', 'Of open orders al over de beloofde tijd zijn', 'Wat de traagste order deze week duurde'],
          why: 'Aantal, open te late orders en het uiteinde laten zien wat het percentage verzwijgt. Geruststellen is geen reden om een getal te kiezen.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een klant vraagt: “Wat is een normale wachttijd bij ons?” Een paar wachttijden zijn extreem lang. Wat is het beste antwoord?',
          options: [
            '“Het aandeel op tijd, ook al is er nog niets beloofd.”',
            '“Het gemiddelde, want daarin telt de hele reeks mee.”',
            '“De langste wachttijd, zodat niemand later teleurgesteld is.”',
            '“De mediaan; en ik zet de traagste gevallen ernaast.”',
          ],
          answer: '“De mediaan; en ik zet de traagste gevallen ernaast.”',
          close: '“Het gemiddelde, want daarin telt de hele reeks mee.”',
          why: 'Bij uitschieters zegt de mediaan beter wat normaal is, en de traagste gevallen laten zien wat er ook gebeurt. Het gemiddelde wordt meegetrokken.',
        },
        {
          q: 'Een teamleider zegt: “Laat de open orders weg, die zijn nog niet klaar.” Wat antwoord je?',
          options: [
            '“Goed, tel ze pas mee zodra ze bij de klant zijn.”',
            '“Dan zet ik ze apart, met hoeveel al te laat zijn.”',
            '“Dan reken ik ze mee als geleverd op de dag van vandaag.”',
            '“Laten we ze weglaten en het percentage wat hoger houden.”',
          ],
          answer: '“Dan zet ik ze apart, met hoeveel al te laat zijn.”',
          why: 'Open te late orders horen in beeld, apart of erbij. Weglaten of verzonnen leverdata maken het cijfer onbetrouwbaar.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabrikant zegt de verkoopmanager: “Zet de gemiddelde levertijd op het weekbord, dat is altijd netjes.”',
        ask: 'Wat zeg je?',
        model: 'Welke vraag wil je met dat getal beantwoorden? Gaat het om de belofte van 20 dagen, dan zet ik het aandeel op tijd erop, met het aantal. En de open orders die al te laat zijn. Gemiddelden verbergen die.',
        rubric: ['Vraagt eerst welke vraag het bord moet beantwoorden', 'Noemt het aandeel op tijd met het aantal', 'Wil de open te late orders erbij'],
        pushback: {
          lines: ['Een percentage is lastig uit te leggen aan de vloer.', 'Die open orders maken het alleen maar slechter.'],
          model: '“14 van de 16 op tijd” begrijpt iedereen. En de open orders maken het niet slechter, ze staan er al. Zet je ze erbij, dan weet de vloer welke orders vandaag voorrang verdienen.',
          rubric: ['Maakt het percentage concreet met aantallen', 'Legt uit dat de late orders al bestaan', 'Koppelt het aan een actie op de vloer'],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke samenvatting je kiest voor normaal, voor de belofte en voor het ergste geval.',
      terms: [
        { term: 'Percentiel', def: 'De waarde waar een vast deel van de gevallen onder of op blijft.' },
        { term: 'Aandeel op tijd', def: 'Het deel van de gevallen dat de beloofde tijd haalde.' },
        { term: 'Openstaand geval', def: 'Werk dat nog niet klaar is, zoals een order die niet is geleverd.' },
      ],
    },
    {
      id: 'perf.data.mix',
      gist: 'Een totaal kan dalen terwijl elke groep beter wordt, als er meer van het moeilijke werk bij komt.',
      title: 'Als het totaal iets anders zegt dan de delen',
      pre: [
        {
          q: 'Kleine klussen gingen van 90 naar 95 procent op tijd, grote van 50 naar 55. Kan het totaal toch dalen?',
          options: [
            'Nee, tenzij er ergens een fout in de telling van de klussen is',
            'Nee, want een stijging in de groepen tilt het totaal mee omhoog',
            'Ja, als er veel meer van de moeilijke klussen bij zijn gekomen',
            'Nee, tenzij de klanten in die maand strengere eisen zijn gaan stellen',
          ],
          answer: 'Ja, als er veel meer van de moeilijke klussen bij zijn gekomen',
          why: 'Het totaal hangt ook af van hoeveel werk elke groep levert. Meer van het lastige werk trekt het naar beneden.',
        },
      ],
      parts: [
        {
          id: 'paradox',
          title: 'Elke groep beter, totaal slechter',
          teach: [
            'Een installatiebedrijf telt klussen op tijd. In maand 1 en maand 2 kijken we naar kleine en grote klussen en naar het totaal.',
            'Kleine klussen: van 90 naar 95 procent op tijd. Grote klussen: van 50 naar 55. Allebei beter. Toch ging het totaal van 82 naar 71 procent.',
          ],
          why: [
            'Dit voelt onmogelijk. Wie het een keer gezien heeft, herkent het de volgende keer in een vergadering.',
            'Het totaal alleen zou zeggen: het gaat slechter. De delen zeggen: elke soort werk ging beter.',
          ],
          simpler: [
            'Denk aan twee korfbalteams van een club. Allebei winnen vaker dan vorig jaar, maar het zwakke team speelt nu veel meer wedstrijden. Alle wedstrijden bij elkaar: minder winst.',
            null,
          ],
          pictures: [
            { id: 'perf.data.mix.total', alt: 'Staven voor maand 1 en maand 2: kleine klussen 90 en 95 procent, grote 50 en 55, totaal 82 en 71.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'mix',
          title: 'De mix',
          teach: [
            'De verklaring zit in de mix: hoeveel klussen van elke soort er waren. In maand 1 waren het 80 kleine klussen en 20 grote klussen. In maand 2 waren het er 40 en 60.',
            'Grote klussen halen veel minder vaak de tijd. Nu ze het grootste deel van het werk zijn, wegen ze zwaarder in het totaal.\n\nVraag daarom bij een daling: is het werk hetzelfde gebleven?',
          ],
          why: [
            'Het totaal is geen oordeel over één soort werk, maar een optelsom van alle soorten met hun aantallen.',
            'Met die vraag voorkom je dat een ploeg de schuld krijgt van een verschuiving in de vraag van klanten.',
          ],
          simpler: ['Stel dat een kok vooral snelle gerechten maakte en nu vooral stoofpotten. Elke soort gaat hem beter af, toch duurt het gemiddeld langer, omdat er meer stoofpotten zijn.', null],
          pictures: [
            { id: 'perf.data.mix.jobs', alt: 'Tabel met aantallen klussen per maand: kleine klussen 80 en 40, grote klussen 20 en 60.' },
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een servicedesk meldt: meldingen op tijd opgelost ging van 85 naar 78 procent. Eenvoudige meldingen (wachtwoord) gingen vooruit. Ingewikkelde meldingen (software) ook. In de tweede maand kwam er een nieuw systeem bij.',
            ask: 'Wat zoek je na, en wat vertel je de manager?',
            reveal: 'Zoek per soort het aantal en het percentage in beide maanden. Waarschijnlijk zijn er veel meer ingewikkelde meldingen door het nieuwe systeem. Vertel: beide soorten gingen beter, de verdeling verschoof. Laat het aantal per soort zien.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'average',
          title: 'Wat je niet mag middelen',
          teach: [
            'Middel percentages van groepen die niet even groot zijn niet zomaar. Tel de aantallen op tijd op en deel door alle klussen. In maand 1 is dat 82, terwijl het gemiddelde van 90 en 50 op 70 uitkomt.',
            'Percentielen van groepen kun je niet middelen: het 90e percentiel van alles volgt niet uit twee losse 90e percentielen. Een percentiel is de waarde waar een vast deel van de gevallen onder of op blijft. Reken het opnieuw uit op alle losse gevallen.',
          ],
          why: [
            'Een gemiddelde van percentages doet alsof beide groepen even zwaar wegen.',
            'Een percentiel hangt af van de volgorde van alle gevallen samen, en die zie je niet in twee getallen.',
          ],
          simpler: [null, 'Vraag twee scholen naar hun langste tien procent reistijd. Die twee getallen middelen zegt niets over alle leerlingen samen. Je hebt alle reistijden nodig.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'show',
          title: 'Totaal, groepen of allebei',
          teach: [
            'Kies wat je toont. Alleen het totaal past als de mix stabiel is. Alleen de groepen als ze verschillende besluiten vragen. Meestal is allebei het eerlijkst: het totaal, de groepen en de aantallen.',
            'Laat de aantallen per groep niet weg: zonder die kan de lezer de verschuiving niet zien.',
          ],
          why: ['Het totaal is wat de directie vraagt, de delen zijn wat de ploeg kan sturen.', 'De aantallen verklaren waarom het totaal en de delen verschillen.'],
          simpler: ['Denk aan een boodschappenbon. Het totaalbedrag onderaan zegt niet waarom het deze week hoger is. De regels met de aantallen wel.', null],
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Het percentage is gezakt, dus de ploeg doet het slechter.”',
      recall: [
        {
          q: 'Beide soorten werk verbeterden, maar het totaal daalde. Wat is de meest waarschijnlijke verklaring om na te kijken?',
          options: [
            'Het aandeel van het moeilijke werk is flink toegenomen',
            'De beide soorten zijn stiekem allebei slechter geworden',
            'De meting is met een andere definitie gedaan',
            'Het percentage van een van de groepen is afgerond',
          ],
          answer: 'Het aandeel van het moeilijke werk is flink toegenomen',
          why: 'Als meer van het werk uit de soort met de lage score komt, zakt het totaal, zonder dat een soort slechter is geworden. De rest kan spelen, maar de aantallen kijk je eerst na.',
        },
        {
          kind: 'all',
          q: 'Een manager wijst op een gedaald totaalpercentage. Wat vraag je op? Kies alle juiste antwoorden.',
          options: [
            'Het percentage per soort werk in beide periodes',
            'Het aantal gevallen per soort werk in beide periodes',
            'De naam van de ploegleider van de zwakste periode',
            'Of de soorten werk in beide periodes hetzelfde heten',
            'Een nieuw doel voor het totaal van volgende maand',
          ],
          answers: ['Het percentage per soort werk in beide periodes', 'Het aantal gevallen per soort werk in beide periodes', 'Of de soorten werk in beide periodes hetzelfde heten'],
          why: 'Zo zie je of de delen beter of slechter gingen en of de mix verschoof. Een naam of een nieuw doel verklaart de daling niet.',
        },
        {
          q: 'Ploeg A haalt 90 procent van 100 klussen op tijd, ploeg B 50 procent van 20. Wat is het totaal?',
          options: [
            'Dat valt niet te bepalen zonder de losse klussen te lezen',
            'Het is 70 procent, het midden van de twee percentages',
            'Dicht bij ploeg B, omdat de kleinste groep het zwaarst weegt',
            'Dat reken je uit de aantallen; het ligt dicht bij ploeg A',
          ],
          answer: 'Dat reken je uit de aantallen; het ligt dicht bij ploeg A',
          why: 'Ploeg A heeft vijf keer zoveel klussen en weegt dus zwaarder. Het gemiddelde van 90 en 50 doet alsof ze even groot zijn.',
        },
        {
          q: 'Een directie wil één overzicht met de doorlooptijd van twee ploegen samen. Welk getal mag je niet zomaar middelen?',
          options: [
            'Het aantal dagen dat elke ploeg deze maand werkte',
            'Het aantal klussen dat elke ploeg deze maand afrondde',
            'Het 90e percentiel van elk van de twee ploegen apart',
            'Het aantal klussen dat elke ploeg nog open heeft staan',
          ],
          answer: 'Het 90e percentiel van elk van de twee ploegen apart',
          why: 'Percentielen hangen af van alle gevallen samen. Aantallen kun je wel optellen.',
        },
        {
          kind: 'match',
          q: 'Koppel elke situatie aan wat je doet om het eerlijk te tonen.',
          pairs: [
            ['Het totaal daalt terwijl beide soorten stijgen', 'De mix per soort laten zien'],
            ['Twee percentages van ongelijk grote groepen', 'De aantallen optellen en dan delen'],
            ['Twee percentielen van twee ploegen', 'Opnieuw rekenen op de losse gevallen'],
          ],
          why: 'Bij een verschoven mix toon je de aantallen, percentages tel je niet zomaar op en een percentiel haal je uit alle gevallen samen.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'De directie vraagt één cijfer voor op tijd, maar de mix verschuift elke maand. Wat is het beste voorstel?',
          options: [
            'Het totaal los, omdat de directie daar om vraagt',
            'Het totaal met de groepen en de aantallen ernaast',
            'De beste groep, zodat de stemming goed blijft',
            'Een gemiddelde van de groepspercentages als totaal',
          ],
          answer: 'Het totaal met de groepen en de aantallen ernaast',
          close: 'Het totaal los, omdat de directie daar om vraagt',
          why: 'Het totaal beantwoordt de vraag, de groepen en aantallen laten zien waarom het beweegt. Een gemiddelde van percentages is een verkeerd totaal.',
        },
        {
          q: 'De teamleider zegt: “Mijn twee groepen verbeterden, dus ik lieg niet.” Het totaal zakte. Wat zeg je?',
          options: [
            '“Klopt, en de mix verklaart het totaal. Laat beide zien.”',
            '“Dan moet de telling fout zijn, we tellen opnieuw.”',
            '“Het totaal telt, dus je groepen zijn niet beter.”',
            '“Laat het totaal maar weg, dan hoef je er niets over uit te leggen.”',
          ],
          answer: '“Klopt, en de mix verklaart het totaal. Laat beide zien.”',
          why: 'Beide kloppen. Alleen de delen of alleen het totaal tonen laat de lezer met een half verhaal zitten.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de regiomanager: “Op tijd ging van 82 naar 71 procent. Die ploeg heeft het laten lopen.”',
        ask: 'Wat zeg je?',
        model: 'Voordat we dat zeggen: heb je de aantallen per soort klus? Kleine klussen gingen van 90 naar 95 procent en grote van 50 naar 55. Allebei beter. Er waren veel meer grote klussen. Dat trekt het totaal omlaag, niet de ploeg.',
        rubric: ['Vraagt of de aantallen per soort bekend zijn', 'Noemt dat beide soorten beter gingen', 'Legt de daling uit met meer grote klussen'],
        pushback: {
          lines: ['Voor mij telt het totaal, daar rekent de directie op.', 'Dat klinkt als een uitvlucht voor de ploeg.'],
          model: 'Het totaal blijft staan, daar verzet ik me niet tegen. Ik zet de twee soorten en de aantallen ernaast, dan kan de directie zien dat de vraag veranderde. Wie daar harder moet lopen, is dan een andere vraag.',
          rubric: ['Houdt het totaal in het overzicht', 'Voegt aantallen en soorten toe', 'Scheidt de verschuiving van de prestatie van de ploeg'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe elke groep beter kan worden terwijl het totaal daalt.',
      terms: [
        { term: 'Mix', def: 'Hoeveel van elke soort werk er in een periode was.' },
        { term: 'Totaal', def: 'Alle soorten werk samen in één getal.' },
        { term: 'Percentiel', def: 'De waarde waar een vast deel van de gevallen onder of op blijft.' },
      ],
    },
    {
      id: 'perf.data.blindspot',
      gist: 'Zet de ergste gevallen naast de samenvatting, en let op een samenvatting die halverwege het jaar verandert.',
      title: 'Wat de directie niet ziet',
      pre: [
        {
          q: 'Een storing wordt gemiddeld binnen twee uur hersteld. Wat mist de directie aan dit ene getal?',
          options: [
            'Hoeveel monteurs die maand in de ploeg hebben gewerkt',
            'Hoe de twee uur zijn opgebouwd uit de losse minuten per storing',
            'Of het getal dit jaar met een andere kleur is getoond',
            'Of een klant ooit veel langer zonder stroom heeft gezeten',
          ],
          answer: 'Of een klant ooit veel langer zonder stroom heeft gezeten',
          why: 'Een gemiddelde kan er goed uitzien terwijl één klant een heel slechte dag had. Dat zie je pas bij de losse gevallen.',
        },
      ],
      parts: [
        {
          id: 'rare',
          title: 'Zeldzaam maar ernstig',
          teach: [
            'Een samenvatting kan kloppen en toch iets belangrijks weglaten: een zeldzaam geval met grote gevolgen.',
            'Stel: een netbeheerder herstelt storingen gemiddeld in 2 uur. Eén keer zat een verzorgingshuis 14 uur zonder stroom. Het gemiddelde verschuift nauwelijks. Voor die bewoners was het een heel andere dag.\n\nEén ernstig geval zoek je altijd uit, of het cijfer nu rood is of niet.',
          ],
          why: [
            'Hoe meer gewone gevallen er zijn, hoe minder één zwaar geval in het gemiddelde te zien is.',
            'De directie beslist over geld en aandacht. Wie het ergste niet ziet, kan er niets aan doen.',
          ],
          simpler: ['Denk aan een school waar bijna niemand te laat is. Eén kind dat drie uur te voet onderweg was, verdwijnt in het percentage, maar is juist het gesprek waard.', null],
          ask: ['r0'],
        },
        {
          id: 'worst',
          title: 'De ergste gevallen ernaast',
          teach: [
            'Zoek voor elk rapport zelf de ergste gevallen op en zet ze naast de samenvatting: wat was het, hoe lang, en wat is er gedaan?',
            'Kijk naar de slechtste drie, niet alleen naar het percentage. Spreek af wie het doet, anders doet niemand het. Dit is een werkwijze uit de praktijk, geen uitkomst van onderzoek.\n\nWat een cijfer verbergt in één zin, hoort bij de module over KPI’s.',
          ],
          why: [
            'Een samenvatting is gemaakt om te vereenvoudigen. De ergste gevallen zet je er bewust weer in.',
            'Zonder naam en moment blijft het een goed voornemen dat bij drukte als eerste verdwijnt.',
          ],
          simpler: ['Denk aan een weerbericht. De gemiddelde temperatuur van de week is mild, maar de waarschuwing voor storm staat er apart bij.', null],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant meldt maandelijks: “97 procent van de orders op tijd, gemiddeld 1 dag te laat.” Deze maand stond een klant voor een medisch apparaat 23 dagen te wachten op een onderdeel.',
            ask: 'Wat zet je naast de samenvatting?',
            reveal: 'Een regel met de ergste drie: welke klant, hoeveel dagen te laat, wat de oorzaak was en wat er is gedaan. Voor het medisch apparaat ook: wie heeft met de klant gesproken. Het percentage mag blijven, met die regel eronder.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'swap',
          title: 'Halverwege een andere samenvatting',
          teach: [
            'Kijk hoe de doorlooptijd per maand er uitziet. Tot en met juni is het het gemiddelde, vanaf juli de mediaan. Op de grafiek staat de tekst: vanaf hier: mediaan, geen gemiddelde.',
            'Van juni op juli zakt de lijn van 14 naar 9 dagen. De definitie is dezelfde, maar vanaf juli wordt anders gerekend. De mediaan, de middelste waarde op volgorde, ligt vaak lager dan het gemiddelde. De sprong kan daar vandaan komen. Vraag waarom, en wie dat besloot.',
          ],
          why: ['Een beter getal door een andere rekenwijze is geen verbetering van het werk.', 'Niet elke wissel is oneerlijk. Je vraagt de reden voordat je een oordeel hebt.'],
          simpler: ['Stel dat je ineens je gewicht meet zonder schoenen in plaats van met. Je weegt minder, maar je bent niet afgevallen.', null],
          pictures: [
            {
              id: 'perf.data.blindspot.break',
              alt: 'Lijn van de doorlooptijd per maand, met een breuk na juni: vanaf hier mediaan, geen gemiddelde. De lijn zakt van 14 naar 9 dagen.',
            },
          ],
          ask: ['r2'],
        },
        {
          id: 'both',
          title: 'Oud en nieuw naast elkaar',
          teach: [
            'Laat een tijd lang beide samenvattingen zien, van dezelfde gevallen: het gemiddelde en de mediaan per maand. Zet bij de breuk wanneer en waarom er gewisseld is.',
            'Vraag het de maker rechtstreeks en rustig. Vermoed je dat het bewust mooier is gemaakt, ga dan naar je eigen projectleider. Hoe je iemands cijfer tegenspreekt, staat in de module Spreiding en besluiten.',
          ],
          why: ['Met beide naast elkaar ziet de lezer zelf hoeveel het verschil door de rekenwijze komt.', 'Een vermoeden van opzet is zwaar. Daar ga je niet alleen mee de vergadering in.'],
          simpler: ['Bij een nieuwe eenheid op een oude meter staan vaak een tijd lang beide getallen. Zo went iedereen en kan niemand denken dat er iets is weggemoffeld.', null],
          ask: ['r3', 'r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Sinds juli gebruiken we de mediaan, en kijk hoe goed het gaat.”',
      recall: [
        {
          q: 'Waarom kan een rapport dat klopt toch een zeldzaam ernstig geval volledig uit beeld houden?',
          options: [
            'Omdat zeldzame gevallen niet in het systeem worden vastgelegd',
            'Omdat één zwaar geval weinig doet met een samenvatting van velen',
            'Omdat een samenvatting de ernstige gevallen standaard verwijdert',
            'Omdat de directie de percentages wil zien en niet de dagen',
          ],
          answer: 'Omdat één zwaar geval weinig doet met een samenvatting van velen',
          why: 'Het zware geval telt wel mee, maar gaat onder in de massa. Daarom zoek je het apart op.',
        },
        {
          q: 'Een monteur noemt je een klant die vier keer in een maand zonder stroom zat. Het percentage op tijd is goed. Wat doe je?',
          options: [
            'Je neemt de klant op bij de ergste gevallen in het rapport',
            'Je wacht tot het percentage zakt en het vanzelf opvalt',
            'Je past het percentage aan zodat deze klant erin meetelt',
            'Je zegt dat een goed percentage deze klant ruimschoots dekt',
          ],
          answer: 'Je neemt de klant op bij de ergste gevallen in het rapport',
          why: 'Het geval hoort naast de samenvatting. Een percentage aanpassen verandert niet wat deze klant meemaakte, en wachten laat hem zitten.',
        },
        {
          q: 'In juli gaat het bord van gemiddelde naar mediaan en de doorlooptijd zakt van 14 naar 9 dagen. Wat zeg je?',
          options: [
            '“De mediaan is fout, ga direct terug naar het gemiddelde.”',
            '“Mooi, de ploeg is in juli een heel stuk sneller gaan werken.”',
            '“De daling kan door de rekenwijze komen; welke orders veranderden?”',
            '“Dit is duidelijk bedrog, dus ik meld het meteen aan de hele directie.”',
          ],
          answer: '“De daling kan door de rekenwijze komen; welke orders veranderden?”',
          why: 'Zeker is alleen dat er anders wordt gerekend, dus eerst vragen. Een oordeel over de ploeg of over opzet is nu nog niet te onderbouwen.',
        },
        {
          kind: 'all',
          q: 'Je wilt na een wissel van samenvatting een eerlijk bord. Wat zet je erop? Kies alle juiste antwoorden.',
          options: [
            'Het gemiddelde en de mediaan naast elkaar voor een tijd',
            'Een markering bij de maand waarin is gewisseld',
            'De mediaan als enige, omdat die nu de afspraak is',
            'De reden van de wissel en wie erover besloot',
            'De ergste gevallen van de periode, met actie',
          ],
          answers: [
            'Het gemiddelde en de mediaan naast elkaar voor een tijd',
            'Een markering bij de maand waarin is gewisseld',
            'De reden van de wissel en wie erover besloot',
            'De ergste gevallen van de periode, met actie',
          ],
          why: 'Beide samenvattingen, de breuk, de reden en de ergste gevallen maken het beeld eerlijk. De mediaan als enige verbergt de sprong.',
        },
        {
          q: 'Je denkt dat een manager de wissel bewust koos om beter te lijken. Met wie overleg je eerst?',
          options: [
            'Met niemand; je laat het bord zoals het nu is',
            'Met de ploeg van de manager, om steun te verzamelen',
            'Met de directie, in de eerstvolgende vergadering',
            'Met je eigen projectleider, voordat je iets beweert',
          ],
          answer: 'Met je eigen projectleider, voordat je iets beweert',
          why: 'Een vermoeden van opzet bespreek je eerst met je projectleider. Rondvertellen of direct naar boven stappen schaadt iemand zonder bewijs.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Je bereidt een rapport voor de directie voor. Zet de stappen in de goede volgorde.',
          items: ['Haal de losse gevallen van de periode op', 'Zoek daarin de ergste gevallen op', 'Ga per ergste geval na wat de oorzaak was', 'Zet ze met oorzaak en actie naast de samenvatting'],
          why: 'Zonder de losse gevallen vind je de ergste niet, en zonder de oorzaak kun je er niets over melden.',
        },
        {
          kind: 'best',
          q: 'De directeur wil alleen het nieuwe, mooiere getal tonen. Wat is het beste voorstel?',
          options: [
            '“Zet drie maanden het oude ernaast, met de reden erbij.”',
            '“Goed, het nieuwe getal is duidelijk genoeg, meer is niet nodig.”',
            '“Dan tonen we het oude weer, dat is eerlijker.”',
            '“Dan haal ik de maanden voor juli gewoon weg.”',
          ],
          answer: '“Zet drie maanden het oude ernaast, met de reden erbij.”',
          close: '“Goed, het nieuwe getal is duidelijk genoeg, meer is niet nodig.”',
          why: 'Een tijdlang beide laat zien wat de wissel deed en waarom. Alleen het ene of het andere laat de vraag liggen.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabrikant zegt de directeur: “Sinds juli staat de mediaan op het bord. Zet dat ook in de directierapportage, dat oogt goed.”',
        ask: 'Wat zeg je?',
        model: 'Dat kan, met één toevoeging. Een mediaan ligt vaak lager dan een gemiddelde, dus de sprong in juli hoeft niet door het werk te komen. Ik zet drie maanden beide neer, met de reden van de wissel. En de ergste drie orders eronder.',
        rubric: ['Zegt dat de sprong door de rekenwijze kan komen', 'Stelt voor beide een tijd lang te tonen', 'Noemt de ergste gevallen erbij'],
        pushback: {
          lines: ['De directie heeft geen tijd voor twee getallen.', 'Jij suggereert dat we iets verbergen.'],
          model: 'Ik suggereer niets; de mediaan is een nette keuze. Maar zonder uitleg denkt de directie dat we sneller zijn geworden. Twee getallen in één regel, met de reden, kost een minuut en voorkomt een lastige vraag later.',
          rubric: ['Beschuldigt niemand', 'Legt het risico van misverstand uit', 'Houdt het voorstel kort en haalbaar'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je naast een samenvatting zet en wat je doet als de samenvatting verandert.',
      terms: [
        { term: 'Samenvatting', def: 'Eén getal dat veel gevallen vervangt, zoals een gemiddelde of mediaan.' },
        { term: 'Breuk', def: 'Een punt in een reeks vanaf waar er anders wordt gemeten of gerekend.' },
        { term: 'Ergste gevallen', def: 'De paar gevallen met de grootste gevolgen of de langste duur.' },
      ],
    },
  ],
};

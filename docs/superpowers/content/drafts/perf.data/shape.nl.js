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
          why: 'Misschien duurde de ene reparatie 2 dagen en de andere 38: ook dan is het gemiddelde 20. Het getal vertelt je dus niet hoelang één reparatie duurt, en ook niet hoe vaak 20 dagen voorkomt.',
        },
      ],
      parts: [
        {
          id: 'onenumber',
          title: 'Van stippen naar één cijfer',
          teach: [
            'Stel: acht reparaties duurden elk een aantal dagen. Je kunt ze als stippen op een lijn zetten, met de dagen eronder. Elke stip is één geval: één reparatie. Verder naar rechts is langer. Passen stippen niet naast elkaar, dan staan ze boven elkaar; de hoogte zelf betekent niets.',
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
            'Kijk naar drie ploegen met elk acht reparaties. Bij alle drie is het gemiddelde 20 dagen: de streepjeslijn. Elke stip is één geval.\n\n• Dicht bijeen: 18 tot 22 dagen.\n• Lange staart: de meeste tussen 10 en 16, met uitschieters (ver van de rest) van 24 en 60.\n• Twee groepen: vier rond 10 en vier rond 30. Niet één duurde ongeveer 20.',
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
          simpler: ['Zet acht mensen op een rij van klein naar groot. De mediaan is de lengte midden in de rij. Vervang de langste door een reus: het midden blijft gelijk, het gemiddelde schiet omhoog.', null],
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
          q: 'Op een bord staat alleen “gemiddelde doorlooptijd 12 dagen”, gemeten van bestelling tot levering. Welk van deze dingen kun je niet uit dat ene getal halen?',
          options: [
            'Dat de doorlooptijd in dagen is geteld en niet in uren',
            'Hoe lang de orders samen gemiddeld hebben geduurd',
            'Dat het getal over meer dan één order tegelijk gaat',
            'Of er orders bij zijn die veel langer hebben geduurd',
          ],
          answer: 'Of er orders bij zijn die veel langer hebben geduurd',
          why: 'Het gemiddelde vat de gevallen samen. Uitschieters kunnen erin verstopt zitten; je ziet ze alleen bij de losse gevallen. Een gemiddelde kan zelfs niemand beschrijven: van 4.063 man vliegend personeel van de Amerikaanse luchtmacht (1952) zat niet één bij alle tien lichaamsmaten rond het gemiddelde.',
        },
        {
          q: 'Een ploeg deed acht reparaties. Ze duurden 9, 10, 10, 11, 29, 30, 30 en 31 dagen; gemiddeld is dat 20. Een nieuwe klant vraagt hoelang zijn reparatie gaat duren. Wat zeg je?',
          options: [
            'Ongeveer 10 of ongeveer 30 dagen; ik zoek uit welke van de twee',
            'Ongeveer 20 dagen, want dat is het gemiddelde van de reparaties',
            'Iets meer dan 20 dagen, dan zit ik aan de veilige kant',
            'Ongeveer 10 dagen, want dat lukt bij de helft van de reparaties',
          ],
          answer: 'Ongeveer 10 of ongeveer 30 dagen; ik zoek uit welke van de twee',
          why: 'Geen van de acht duurde ongeveer 20 dagen: het gemiddelde valt in het gat tussen twee groepen. Er zijn blijkbaar twee soorten reparaties. Zoek uit bij welke soort die van de klant hoort. Met 10 dagen zit je er bij de helft bijna drie weken naast, en iets meer dan 20 klopt bij niemand.',
        },
        {
          kind: 'all',
          q: 'Je vergelijkt hoelang reparaties duren bij twee ploegen. Ploeg A: gemiddelde 20 dagen, mediaan 13. Ploeg B: gemiddelde en mediaan allebei 20. Wat kun je hieruit halen? Kies alle juiste antwoorden.',
          options: [
            'Bij ploeg A trekken een paar lange reparaties het gemiddelde waarschijnlijk omhoog',
            'Bij ploeg B duurden de meeste reparaties ongeveer 20 dagen',
            'Bij ploeg B kunnen er toch twee groepen zijn: korte en lange',
            'Bij ploeg A komt een reparatie van 13 dagen het vaakst voor',
            'Bij ploeg B ligt 20 midden tussen de kortste en de langste reparatie',
          ],
          answers: ['Bij ploeg A trekken een paar lange reparaties het gemiddelde waarschijnlijk omhoog', 'Bij ploeg B kunnen er toch twee groepen zijn: korte en lange'],
          why: 'De mediaan is de middelste als je alles op volgorde zet. Een paar heel lange klussen trekken het gemiddelde omhoog, maar de mediaan nauwelijks. Zijn ze gelijk, dan weet je nog weinig: vier klussen van 10 dagen en vier van 30 geven voor allebei 20. Kijk dus naar de gevallen zelf.',
        },
        {
          q: 'Zes van je zeven offertes waren snel klaar, één duurde heel lang. Je rekent het gemiddelde uit, en de mediaan: de middelste als je ze op volgorde zet. Wat doet die ene lange offerte met die twee?',
          options: [
            'Ze schuiven even ver op, want de offerte telt in beide mee',
            'De mediaan schuift flink op, het gemiddelde veel minder',
            'Het gemiddelde schuift flink op, de mediaan veel minder',
            'Geen van beide verandert, want één offerte is te weinig',
          ],
          answer: 'Het gemiddelde schuift flink op, de mediaan veel minder',
          why: 'Voor het gemiddelde tel je alle dagen op, dus één heel lange offerte maakt de som veel groter. Voor de mediaan telt alleen de volgorde. Of de langste nu 30 of 300 dagen duurt, de middelste blijft dezelfde.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je zet voor een soort werk op een rij hoe lang elke klus duurde. Koppel elke beschrijving van die tijden aan de naam van de vorm.',
          pairs: [
            ['Vrijwel alle gevallen liggen vlak bij elkaar', 'Dicht bijeen'],
            ['De meeste zijn kort, een paar zijn heel lang', 'Lange staart'],
            ['Er zijn twee soorten werk, elk met een eigen duur', 'Twee groepen'],
          ],
          why: 'De vorm zegt of één getal genoeg vertelt. Liggen de tijden dicht bijeen, dan past het gemiddelde bij bijna elke klus. Bij een lange staart trekken een paar heel lange klussen het omhoog. Bij twee groepen valt het ertussen, waar bijna geen klus zit.',
        },
        {
          q: 'Een manager zegt: “Zet in het verslag voor de directie dat een reparatie gemiddeld 20 dagen duurt.” Meer dan dat ene getal heb je niet gezien. Wat is het beste eerste antwoord?',
          options: [
            '“Zeker, ik zet er 20 dagen in, want dat is het gemiddelde.”',
            '“Mag ik eerst zien hoe lang de losse reparaties duurden?”',
            '“Ik neem liever de middelste waarde, die is eerlijker.”',
            '“Liever niet, een gemiddelde geeft een vals beeld.”',
          ],
          answer: '“Mag ik eerst zien hoe lang de losse reparaties duurden?”',
          why: 'Achter gemiddeld 20 dagen kunnen reparaties van rond de 20 dagen zitten, maar ook van 10 en 30. Pas als je ze los ziet, weet je of het getal een eerlijk beeld geeft. Het gemiddelde is niet altijd misleidend, en de middelste waarde niet altijd eerlijk.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de teamleider: “We zeggen tegen klanten dat een reparatie gemiddeld 20 dagen duurt. Dat klopt precies.”',
        ask: 'Wat zeg je?',
        model: 'Het gemiddelde kan kloppen en een klant toch weinig zeggen. Kun je me de laatste acht reparaties laten zien? Als de meeste in twee weken klaar zijn en eentje zestig dagen duurde, klopt “20 dagen” voor bijna niemand. Dan vertellen we liever iets anders.',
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
            'Een percentiel is een grens waar een vast deel van de gevallen binnen blijft. Is het 90e percentiel 22 dagen, dan waren negen van de tien orders binnen 22 dagen klaar.',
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
            'Kijk voor je rapporteert of er geen openstaand geval ontbreekt. Een order die al 38 dagen openstaat, is te laat, ook al is hij niet geleverd.',
            'In het plaatje zie je 16 geleverde orders (dichte stippen) en 4 die nog openstaan (open rondjes). Een open rondje toont hoeveel dagen de order nu al openstaat; het schuift dus nog naar rechts. Beloofd is 20 dagen (de doorgetrokken lijn) en de mediaan van de geleverde orders is 12 (de streepjeslijn).\n\nVan de geleverde waren er 14 binnen 20 dagen. Drie open orders zijn al over de 20. De traagste geleverde order, omcirkeld, duurde 46 dagen.',
          ],
          why: ['Wie alleen geleverde orders telt, mist de orders die nu al te laat zijn. Het beeld wordt vanzelf te mooi.', 'Zonder de open orders lijkt de belofte vaker gehaald dan de klant het beleeft.'],
          simpler: ['Stel dat je alleen de gasten telt die het restaurant tevreden verlieten. De mensen die nog aan tafel zitten te wachten, tel je niet, terwijl zij juist het probleem zijn.', null],
          pictures: [
            {
              id: 'perf.data.summary.orders',
              alt: 'Stippen: 16 geleverde orders en 4 die nog openstaan, met de mediaan op 12 en beloofd op 20 dagen. De traagste geleverde order, 46 dagen, is omcirkeld.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant rapporteert: “14 van de 16 geleverde orders op tijd.” Jij kijkt naar de open orders.\n\nDrie staan al langer dan 20 dagen open: 25, 31 en 38 dagen. Die zijn nu al te laat. Eén van 16 dagen kan nog op tijd zijn.\n\nTel je die drie mee, dan is het niet 14 van 16 (88 procent), maar 14 van 19 (74 procent).\n\nJe zet erbij: “Drie open orders zijn ook al te laat.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'pair',
          title: 'Twee cijfers naast elkaar',
          teach: [
            'Eén cijfer beantwoordt één vraag. Zet er daarom twee naast elkaar, bijvoorbeeld het aandeel op tijd en de traagste gevallen.',
            'Zet bij een percentage altijd het aantal gevallen: “88 procent, 14 van 16”. Waarom kleine aantallen zo springen, lees je in de les Kleine aantallen en ranglijsten van de module Spreiding en besluiten.\n\nHoe lang open werk al openstaat, kun je ook volgen. Dat staat in Agile, in de les “Cycle time, throughput en de wet van Little”.',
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
          q: 'Een manager stelt drie vragen over hoe lang klanten op hun order wachten. Koppel elke vraag aan het cijfer dat er antwoord op geeft.',
          pairs: [
            ['Hoe lang duurt een normale order?', 'De mediaan: de middelste van alle wachttijden'],
            ['Houden we onze belofte aan de klant?', 'Het deel van de orders dat op tijd was'],
            ['Hoe lang wachten de klanten die het slechtst af zijn?', 'De wachttijd van de traagste orders'],
          ],
          why: 'De middelste wachttijd laat zien wat normaal is, ook als een paar orders heel lang duren. Een belofte haal je of niet, dus daar tel je welk deel op tijd was. Voor wie het slechtst af is, kijk je naar de traagste orders. Een grens waar 90 procent binnen blijft (een percentiel) kan ook.',
        },
        {
          q: 'Een rapport meldt dat 95 procent van de geleverde orders op tijd was. Wat vraag je als eerste na?',
          options: [
            'Of de mediaan van vorig jaar op dezelfde manier is berekend',
            'Of er deze maand meer orders waren dan de maand ervoor',
            'Of er orders openstaan die al over de beloofde tijd zijn',
            'Of het bord voortaan de gemiddelde levertijd moet tonen',
          ],
          answer: 'Of er orders openstaan die al over de beloofde tijd zijn',
          why: 'Alleen geleverde orders tellen kan de late open orders verbergen. Dat verandert het antwoord meteen; de andere vragen niet.',
        },
        {
          q: 'Aan het eind van de maand tel je hoeveel orders op tijd waren. Beloofd is 20 dagen. Eén order staat al 31 dagen open. De planner zegt: “Die is nog niet geleverd.” Wat doe je met die order?',
          options: [
            'Meetellen als te laat, want de 20 dagen zijn voorbij',
            'Weglaten, en meetellen in de maand van levering',
            'Weglaten, want de levertijd is nog niet bekend',
            'Apart zetten als onbekend, en het percentage zo laten',
          ],
          answer: 'Meetellen als te laat, want de 20 dagen zijn voorbij',
          why: 'Hoe lang hij uiteindelijk duurt, weet niemand, maar de belofte is al gebroken. Laat je hem weg tot de levering, dan ziet deze maand er te mooi uit, en juist de traagste orders verdwijnen dan het langst uit beeld.',
        },
        {
          kind: 'all',
          q: 'Je stuurt elke week één regel aan je manager: welk percentage van de orders op tijd is geleverd. Wat zet je erbij, zodat hij niet te snel tevreden is? Kies alle juiste antwoorden.',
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
          q: 'Een teamleider vraagt: “Hoe lang wacht een klant hier normaal?” Een paar klanten wachtten extreem lang. Wat is het beste antwoord?',
          options: [
            '“Het aandeel op tijd, want dat begrijpt iedereen.”',
            '“Het gemiddelde, want daarin telt de hele reeks mee.”',
            '“De traagste order, zodat niemand later teleurgesteld is.”',
            '“De middelste wachttijd, en ik zet de traagste orders ernaast.”',
          ],
          answer: '“De middelste wachttijd, en ik zet de traagste orders ernaast.”',
          close: '“Het gemiddelde, want daarin telt de hele reeks mee.”',
          why: 'Een paar klanten wachtten extreem lang, en die trekken het gemiddelde omhoog. De middelste wachttijd, de mediaan, zegt dan beter wat normaal is. De traagste orders ernaast laten zien dat het soms misgaat. Het gemiddelde is een goed antwoord als er geen uitschieters zijn.',
        },
        {
          q: 'Je rekent uit welk deel van de orders op tijd is. Een teamleider zegt: “Laat de open orders weg, die zijn nog niet klaar.” Wat antwoord je?',
          options: [
            '“Goed, tel ze pas mee zodra ze bij de klant zijn.”',
            '“Dan zet ik ze apart, met hoeveel al te laat zijn.”',
            '“Dan reken ik ze mee als geleverd op de dag van vandaag.”',
            '“Goed, dan noem ik het aantal geleverde orders, geen percentage.”',
          ],
          answer: '“Dan zet ik ze apart, met hoeveel al te laat zijn.”',
          why: 'Staat een order nog open terwijl de beloofde datum voorbij is, dan is hij nu al te laat. Laat je hem weg, dan lijkt het percentage beter dan het is. Een leverdatum verzinnen of alleen een aantal noemen verbergt die late orders ook.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een onderdelenfabrikant belooft levering binnen 20 dagen. Van de 16 geleverde orders waren er 14 op tijd; drie open orders zijn al te laat. De verkoopmanager zegt: “Zet de gemiddelde levertijd op het weekbord, die is altijd netjes.”',
        ask: 'Wat zeg je?',
        model: 'Welke vraag wil je met dat getal beantwoorden? Gaat het om de belofte van 20 dagen, dan zet ik het aandeel op tijd erop, met het aantal. De open orders die al te laat zijn, zet ik ernaast. In het gemiddelde zie je die niet.',
        rubric: ['Vraagt eerst welke vraag het bord moet beantwoorden', 'Noemt het aandeel op tijd met het aantal', 'Wil de open te late orders erbij'],
        pushback: {
          lines: ['Een percentage is lastig uit te leggen aan de vloer.', 'Die open orders maken het alleen maar slechter.'],
          model: '“14 van de 16 op tijd” begrijpt iedereen. En de open orders maken het niet slechter, ze staan er al. Zet je ze erbij, dan weet de vloer welke orders vandaag voorrang verdienen.',
          rubric: ['Maakt het percentage concreet met aantallen', 'Legt uit dat de late orders al bestaan', 'Koppelt het aan een actie op de vloer'],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke samenvatting je kiest voor normaal, voor de belofte en voor het ergste geval.',
      terms: [
        { term: 'Percentiel', def: 'Een grens waar een vast deel van de gevallen binnen blijft, zoals negen van de tien.' },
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
            'Nee, tenzij er klussen verkeerd geteld zijn',
            'Nee, want beide groepen trekken het totaal omhoog',
            'Ja, als er veel meer grote klussen bij zijn gekomen',
            'Ja, als er veel meer kleine klussen bij zijn gekomen',
          ],
          answer: 'Ja, als er veel meer grote klussen bij zijn gekomen',
          why: 'Het totaal hangt ook af van hoeveel werk elke groep levert. Meer grote klussen, met 55 procent op tijd, trekken het naar beneden. Meer kleine klussen trekken het juist omhoog.',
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
            'Denk aan twee korfbalteams van een club. Allebei winnen vaker dan vorig jaar, maar het zwakke team speelt nu veel meer wedstrijden. Van alle wedstrijden samen wint de club nu een kleiner deel.',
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
            'De verklaring zit in de mix: hoeveel klussen er van elke soort waren. In beide maanden waren het er samen 100.\n\n• Maand 1: 80 kleine en 20 grote. Op tijd: 72 van 80 en 10 van 20. Totaal: 82 van 100.\n• Maand 2: 40 kleine en 60 grote. Op tijd: 38 van 40 en 33 van 60. Totaal: 71 van 100.',
            'Er kwamen 40 grote klussen bij en er gingen 40 kleine af. Een grote klus is bijna de helft van de keren te laat, een kleine zelden. Daarom zakt het totaal, ook al gaat elke soort beter.\n\nVraag dus bij een daling: is het werk hetzelfde gebleven?',
          ],
          why: [
            'Het totaal is geen oordeel over één soort werk, maar een optelsom van alle soorten met hun aantallen.',
            'Met die vraag voorkom je dat een ploeg de schuld krijgt van een verschuiving in de vraag van klanten.',
          ],
          simpler: ['Stel dat een kok vooral snelle gerechten maakte en nu vooral stoofpotten. Elke soort gaat hem beter af, toch duurt het gemiddeld langer, omdat er meer stoofpotten zijn.', null],
          pictures: [
            { id: 'perf.data.mix.jobs', alt: 'Tabel met klussen op tijd. Klein: 72 van 80, daarna 38 van 40. Groot: 10 van 20, daarna 33 van 60. Totaal: 82, daarna 71 van 100.' },
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een servicedesk meldt: het aandeel meldingen dat op tijd is opgelost, ging van 85 naar 78 procent. Eenvoudige meldingen (wachtwoord) gingen vooruit. Ingewikkelde meldingen (software) ook. In de tweede maand kwam er een nieuw systeem bij.',
            ask: 'Wat zoek je na, en wat vertel je de manager?',
            reveal: 'Zoek per soort het aantal en het percentage in beide maanden. Waarschijnlijk zijn er veel meer ingewikkelde meldingen door het nieuwe systeem. Klopt dat, vertel dan: beide soorten gingen beter, maar er was meer moeilijk werk. Laat het aantal per soort zien.',
          },
          ask: ['r1', 'c1'],
        },
        {
          id: 'average',
          title: 'Wat je niet mag middelen',
          teach: [
            'Middel percentages van groepen die niet even groot zijn niet zomaar. Tel de aantallen op tijd op en deel door alle klussen. In maand 1 is dat 82, terwijl het gemiddelde van 90 en 50 op 70 uitkomt.',
            'Percentielen van groepen kun je niet middelen: het 90e percentiel van alles volgt niet uit twee losse 90e percentielen. Een percentiel is een grens waar een vast deel van de gevallen binnen blijft. Laat het opnieuw uitrekenen op alle losse gevallen.',
          ],
          why: [
            'Een gemiddelde van percentages doet alsof beide groepen even zwaar wegen.',
            'Een percentiel hangt af van de volgorde van alle gevallen samen, en die zie je niet in twee getallen.',
          ],
          simpler: [null, 'Vraag twee scholen binnen hoeveel minuten negen van de tien leerlingen er zijn. Het gemiddelde van die twee getallen klopt niet voor alle leerlingen samen. Daarvoor heb je alle reistijden nodig.'],
          ask: ['r2', 'r3'],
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
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Het percentage is gezakt, dus de ploeg doet het slechter.”',
      recall: [
        {
          q: 'Een ploeg doet makkelijke en moeilijke klussen. Bij allebei ging het percentage op tijd omhoog, maar het percentage over alle klussen samen ging omlaag. Wat is de meest waarschijnlijke verklaring om na te kijken?',
          options: [
            'Het aandeel van het moeilijke werk is flink toegenomen',
            'Er zijn in totaal minder klussen gedaan dan daarvoor',
            'De meting is met een andere definitie gedaan',
            'Het percentage van een van de groepen is afgerond',
          ],
          answer: 'Het aandeel van het moeilijke werk is flink toegenomen',
          why: 'Als meer van het werk uit de soort met de lage score komt, zakt het totaal, zonder dat een soort slechter is geworden. De rest kan spelen, maar de aantallen kijk je eerst na. Dit heet de paradox van Simpson, naar Edward Simpson, die hem in 1951 beschreef. Anderen zagen hem al eerder.',
        },
        {
          kind: 'all',
          q: 'Een manager zegt: “Van al onze klussen samen was een kleiner deel op tijd dan vorige maand.” Er zijn verschillende soorten werk. Wat vraag je op om dat te begrijpen? Kies alle juiste antwoorden.',
          options: [
            'Het percentage per soort werk in beide periodes',
            'Het aantal gevallen per soort werk in beide periodes',
            'Het totaalpercentage van dezelfde maand vorig jaar',
            'Of de soorten werk in beide periodes hetzelfde heten',
            'Een nieuw doel voor het totaal van volgende maand',
          ],
          answers: ['Het percentage per soort werk in beide periodes', 'Het aantal gevallen per soort werk in beide periodes', 'Of de soorten werk in beide periodes hetzelfde heten'],
          why: 'Zo zie je of de delen beter of slechter gingen, of de mix verschoof en of je dezelfde soorten vergelijkt. Nog een totaal of een nieuw doel verklaart de daling niet.',
        },
        {
          q: 'Ploeg A haalt 90 procent van 100 klussen op tijd, ploeg B 50 procent van 20. Waar ligt het totaal?',
          options: [
            'Dat valt zonder de lijst met klussen niet te zeggen',
            'Op 70 procent, midden tussen de twee percentages',
            'Dichter bij 50, want moeilijk werk trekt het totaal omlaag',
            'Dichter bij 90, want ploeg A deed de meeste klussen',
          ],
          answer: 'Dichter bij 90, want ploeg A deed de meeste klussen',
          why: 'Ploeg A heeft vijf keer zoveel klussen en weegt dus zwaarder. Het gemiddelde van 90 en 50 doet alsof ze even groot zijn.',
        },
        {
          q: 'Elke ploeg weet binnen hoeveel dagen 90 procent van haar klussen klaar is. Die grens heet het 90e percentiel. Hoe bereken je die grens voor twee ploegen samen?',
          options: [
            'Je neemt het gemiddelde van de twee percentielen',
            'Je telt de ploeg met de meeste klussen zwaarder mee',
            'Je rekent opnieuw met de losse klussen van beide',
            'Je neemt het hoogste percentiel, dat is het veiligst',
          ],
          answer: 'Je rekent opnieuw met de losse klussen van beide',
          why: 'Een percentiel hangt af van de volgorde van alle klussen samen. Die volgorde zit niet in twee losse getallen, ook niet als je ze weegt.',
        },
        {
          kind: 'match',
          q: 'Je wilt cijfers over twee soorten werk of twee ploegen eerlijk op het bord zetten. Koppel elk geval aan wat je dan doet.',
          pairs: [
            ['Het totaal daalt terwijl beide soorten stijgen', 'Laten zien hoeveel werk er van elke soort was'],
            ['Eén percentage voor twee ongelijk grote groepen', 'De aantallen optellen en dan delen'],
            ['Eén grens voor twee ploegen, waar 90 procent van de klussen binnen blijft', 'De losse klussen van beide ploegen samenvoegen en opnieuw rekenen'],
          ],
          why: 'Stijgen beide soorten en daalt het totaal, dan kwam er meer moeilijk werk bij: laat dat zien. Is de ene groep groter, dan moet die zwaarder tellen, dus reken je met aantallen. Een grens voor 90 procent (een percentiel) vind je door alle klussen samen op volgorde te zetten.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'De directie vraagt één cijfer: welk deel van alle klussen was op tijd. Het aandeel makkelijke en moeilijke klussen verschuift elke maand. Wat is het beste voorstel?',
          options: [
            'Het totaal los, omdat de directie daar om vraagt',
            'Het totaal met de groepen en de aantallen ernaast',
            'De beste groep, zodat de stemming goed blijft',
            'Een gemiddelde van de groepspercentages als totaal',
          ],
          answer: 'Het totaal met de groepen en de aantallen ernaast',
          close: 'Het totaal los, omdat de directie daar om vraagt',
          why: 'Het totaal beantwoordt de vraag, de groepen en aantallen laten zien waarom het beweegt. Het totaal alleen is genoeg als de mix gelijk blijft, maar die verschuift hier elke maand. Een gemiddelde van percentages is een verkeerd totaal.',
        },
        {
          q: 'Een teamleider doet twee typen klussen. Hij zegt: “Van beide kwam een groter deel op tijd klaar.” Toch zakte het percentage op tijd van al het werk samen. Wat zeg je?',
          options: [
            '“Dat kan allebei kloppen. Heb je de aantallen per soort?”',
            '“Dan moet de telling fout zijn, we tellen opnieuw.”',
            '“Het totaal telt, dus het gaat gewoon slechter.”',
            '“Dan laten we het totaal weg, want dat geeft een verkeerd beeld.”',
          ],
          answer: '“Dat kan allebei kloppen. Heb je de aantallen per soort?”',
          why: 'Het kan kloppen als er meer klussen bij kwamen van de soort die vaker te laat is. Die trekken het percentage van alles samen omlaag. De aantallen per soort laten zien of dat zo is. Laat je het totaal weg, dan weet niemand waarom het zakte.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een netbeheerder kijkt naar klussen op tijd. Kleine klussen gingen van 90 naar 95 procent, grote van 50 naar 55, het totaal van 82 naar 71. De regiomanager zegt: “71 procent. Die ploeg heeft het laten lopen.”',
        ask: 'Wat zeg je?',
        model: 'Het totaal is gezakt, dat zie ik ook. Maar klein en groot gingen allebei beter. Misschien waren er veel meer grote klussen; die zijn vaker te laat. Heb je de aantallen per soort? Dan weten we het, voordat we iets over de ploeg zeggen.',
        rubric: ['Vraagt naar de aantallen per soort klus', 'Noemt dat beide soorten beter gingen', 'Noemt meer grote klussen als mogelijke verklaring'],
        pushback: {
          lines: ['Voor mij telt het totaal, daar rekent de directie op.', 'Dat klinkt als een uitvlucht voor de ploeg.'],
          model: 'Het totaal blijft staan, daar verzet ik me niet tegen. Ik zet de twee soorten en de aantallen ernaast. Dan ziet de directie of er meer moeilijk werk was. Hoe de ploeg het doet, zie je aan de soorten, en die gingen allebei vooruit.',
          rubric: ['Houdt het totaal in het overzicht', 'Voegt aantallen en soorten toe', 'Scheidt de verschuiving van de prestatie van de ploeg'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe elke groep beter kan worden terwijl het totaal daalt.',
      terms: [
        { term: 'Mix', def: 'Hoeveel van elke soort werk er in een periode was.' },
        { term: 'Totaal', def: 'Alle gevallen of soorten werk samen in één getal.' },
      ],
    },
    {
      id: 'perf.data.blindspot',
      gist: 'Zet de ergste gevallen naast de samenvatting, en let op een samenvatting die halverwege het jaar verandert.',
      title: 'Wat de directie niet ziet',
      pre: [
        {
          q: 'Storingen worden gemiddeld binnen twee uur hersteld. Kan er toch een klant een hele dag zonder stroom hebben gezeten?',
          options: [
            'Nee, dan zou het gemiddelde ver boven twee uur liggen',
            'Ja, maar dan is het gemiddelde ergens verkeerd uitgerekend',
            'Nee, want zo’n storing telt als een apart soort',
            'Ja, één lange storing valt weg tussen veel korte',
          ],
          answer: 'Ja, één lange storing valt weg tussen veel korte',
          why: 'Een gemiddelde kan kloppen terwijl één klant een heel slechte dag had. Dat zie je pas bij de losse gevallen.',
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
            'Kijk naar de slechtste drie, niet alleen naar het percentage. Spreek af wie het doet, anders doet niemand het. Dit is een werkwijze uit de praktijk, geen uitkomst van onderzoek.\n\nHoe je in één zin zegt wat een cijfer verbergt, staat in de les Wie is eigenaar van de definitie? van de module Indicatoren die sturen.',
          ],
          why: [
            'Een samenvatting is gemaakt om te vereenvoudigen. De ergste gevallen zet je er bewust weer in.',
            'Zonder naam en moment blijft het een goed voornemen dat bij drukte als eerste verdwijnt.',
          ],
          simpler: ['Denk aan een weerbericht. De gemiddelde temperatuur van de week is mild, maar de waarschuwing voor storm staat er apart bij.', null],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant meldt maandelijks: “97 procent van de orders op tijd.” Deze maand kreeg een maker van medische apparaten een onderdeel 23 dagen te laat.',
            ask: 'Wat zet je naast de samenvatting?',
            reveal: 'Een regel met de ergste drie: welke klant, hoeveel dagen te laat, wat de oorzaak was en wat er is gedaan. Bij deze klant ook: wie heeft met hem gesproken? Het percentage mag blijven, met die regel eronder.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'swap',
          title: 'Halverwege een andere samenvatting',
          teach: [
            'Kijk naar de doorlooptijd per maand. Tot en met juni staat er het gemiddelde, vanaf juli de mediaan. Bij de streepjeslijn hoort de tekst “vanaf hier: mediaan, geen gemiddelde”. Op een echt bord kan zo’n tekst ontbreken.',
            'Van juni op juli springt het getal van 14 naar 9 dagen. Er zit een breuk in de reeks: de doorlooptijd wordt nog hetzelfde gemeten, maar vanaf juli anders samengevat. De mediaan, de middelste waarde op volgorde, ligt vaak lager dan het gemiddelde. De sprong kan daar vandaan komen. Vraag waarom, en wie dat besloot.',
          ],
          why: ['Een beter getal door een andere rekenwijze is geen verbetering van het werk.', 'Niet elke wissel is oneerlijk. Je vraagt de reden voordat je een oordeel hebt.'],
          simpler: ['Stel dat je ineens je gewicht meet zonder schoenen in plaats van met. Je weegt minder, maar je bent niet afgevallen.', null],
          pictures: [
            {
              id: 'perf.data.blindspot.break',
              alt: 'Lijn van de doorlooptijd per maand, met een breuk na juni: vanaf hier mediaan, geen gemiddelde. Voor de breuk rond 14 dagen, erna rond 9.',
            },
          ],
          ask: ['r2'],
        },
        {
          id: 'both',
          title: 'Oud en nieuw naast elkaar',
          teach: [
            'Laat een tijd lang beide samenvattingen zien, van dezelfde gevallen. In het plaatje is het hele jaar op twee manieren uitgerekend: het gemiddelde blijft rond 14 dagen, de mediaan rond 9. De sprong is weg. Het werk werd in juli dus niet sneller.\n\nZet erbij wanneer en waarom er is gewisseld.',
            'Vraag de maker rustig waarom er is gewisseld. Er kan een goede reden zijn. Hoe je iemands cijfer tegenspreekt, lees je in de les De vergelijking die de directie maakt van de module Spreiding en besluiten.\n\nDenk je dat het cijfer met opzet mooier is gemaakt? Vertel dan alleen je eigen projectleider wat je zag. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan.',
          ],
          why: ['Met beide naast elkaar ziet de lezer zelf hoeveel het verschil door de rekenwijze komt.', 'Een vermoeden van opzet is zwaar. Daar ga je niet alleen mee de vergadering in.'],
          simpler: ['Denk aan de overstap van de gulden naar de euro. Een tijd lang stonden beide prijzen op het kaartje. Zo zag je dat het brood niet ineens goedkoper was.', null],
          pictures: [
            {
              id: 'perf.data.blindspot.both',
              alt: 'Twee lijnen over twaalf maanden: het gemiddelde blijft rond 14 dagen, de mediaan rond 9. Geen van beide springt in juli.',
            },
          ],
          ask: ['r3', 'r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Sinds juli gebruiken we de mediaan, en kijk hoe goed het gaat.”',
      recall: [
        {
          q: 'Eén klant zat negen dagen zonder stroom. In het maandrapport staat: 97% van de storingen binnen een dag hersteld. Dat klopt. Waarom zie je die klant er niet in?',
          options: [
            'Omdat zeldzame gevallen niet in het systeem worden vastgelegd',
            'Omdat één zwaar geval weinig doet met een samenvatting van velen',
            'Omdat een samenvatting de ernstige gevallen standaard verwijdert',
            'Omdat de directie de percentages wil zien en niet de dagen',
          ],
          answer: 'Omdat één zwaar geval weinig doet met een samenvatting van velen',
          why: 'Een gemiddelde of percentage gaat over alle gevallen samen. Eén storing van een hele dag tussen duizend korte verandert dat getal bijna niet. Het rapport klopt dus, en toch lees je er niets over. Daarom zoek je de ergste gevallen apart op.',
        },
        {
          q: 'In je rapport voor de directie staat dat 96% van de stroomstoringen op tijd is verholpen. Een monteur vertelt je over een klant die in één maand vier keer zonder stroom zat. Wat doe je met je rapport?',
          options: [
            'Deze klant erin noemen, naast het percentage',
            'Niets, want de vier storingen zitten al in het percentage',
            'Het percentage voortaan per klant uitrekenen',
            'Niets, maar wel zelf de klant bellen met excuses',
          ],
          answer: 'Deze klant erin noemen, naast het percentage',
          why: 'Elke storing werd misschien netjes op tijd verholpen, en toch zat deze klant vier keer in het donker. Dat zie je aan geen enkel percentage, ook niet aan een ander. Zet daarom de ergste gevallen ernaast. Bellen is aardig, maar dan weet de directie het nog niet.',
        },
        {
          q: 'Op het bord stond steeds de gemiddelde doorlooptijd. Vanaf juli staat er de mediaan: de middelste als je alle klussen op volgorde zet. Het getal zakt van 14 naar 9 dagen. Wat zeg je?',
          options: [
            '“De mediaan is fout, ga direct terug naar het gemiddelde.”',
            '“Mooi, de ploeg is in juli een heel stuk sneller gaan werken.”',
            '“Dat kan door de rekenwijze komen. Wat was het gemiddelde in juli?”',
            '“Dit is duidelijk bedrog, dus ik meld het meteen aan de hele directie.”',
          ],
          answer: '“Dat kan door de rekenwijze komen. Wat was het gemiddelde in juli?”',
          why: 'In juli is er anders gerekend. Een paar heel lange klussen trekken een gemiddelde omhoog, een mediaan bijna niet. Met het gemiddelde van juli ernaast zie je of er ook echt sneller is gewerkt. Voor een compliment of een beschuldiging is het nog te vroeg.',
        },
        {
          kind: 'all',
          q: 'Op het bord stond steeds de gemiddelde levertijd. Vanaf deze maand staat er de mediaan, de middelste waarde. Wat zet je erbij, zodat het eerlijk blijft? Kies alle juiste antwoorden.',
          options: [
            'Het gemiddelde en de mediaan naast elkaar voor een tijd',
            'Een markering bij de maand waarin is gewisseld',
            'De mediaan als enige, omdat die nu de afspraak is',
            'De reden van de wissel en wie erover besloot',
            'Een lijn die pas begint in de maand van de wissel',
          ],
          answers: [
            'Het gemiddelde en de mediaan naast elkaar voor een tijd',
            'Een markering bij de maand waarin is gewisseld',
            'De reden van de wissel en wie erover besloot',
          ],
          why: 'Beide samenvattingen, de markering en de reden laten zien waar de sprong vandaan komt. Zonder de oude maanden, of met één samenvatting, ziet niemand dat.',
        },
        {
          q: 'Een manager van de klant liet op het bord het gemiddelde vervangen door de mediaan, waardoor zijn levertijd korter lijkt. Je vermoedt dat hij dat bewust deed. Met wie bespreek je dat?',
          options: [
            'Met niemand; je laat het bord zoals het nu is',
            'Met de ploeg van de manager, om steun te verzamelen',
            'Met de directie, in de eerstvolgende vergadering',
            'Met je eigen projectleider, die bepaalt wat er gebeurt',
          ],
          answer: 'Met je eigen projectleider, die bepaalt wat er gebeurt',
          why: 'Je hebt een vermoeden, geen bewijs. Vertel je het rond of stap je naar de directie, dan beschadig je misschien iemand die niets fout deed. Zwijg je, dan zoekt niemand het uit. Je projectleider kent de afspraken met de klant en kan het netjes laten nagaan.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'In het maandrapport voor de directie staat alleen welk deel van de orders op tijd was. Jij wilt ook laten zien waar het echt misging. Zet de stappen in de goede volgorde.',
          items: ['Haal alle losse orders van die maand op', 'Zoek daarin de ergste gevallen op', 'Ga per ergste geval na wat de oorzaak was', 'Zet ze met oorzaak en actie naast het percentage'],
          why: 'In een percentage zie je geen losse orders, dus haal je die eerst op. Daaruit kies je de ergste, en pas dan weet je van welke je de oorzaak moet uitzoeken. Zonder oorzaak kan de directie er niets mee. Daarom komt het rapport als laatste.',
        },
        {
          kind: 'best',
          q: 'Sinds juli wordt de levertijd anders berekend en daardoor lijkt die korter. De directeur wil voortaan alleen het nieuwe getal tonen. Wat is het beste voorstel?',
          options: [
            '“Zet drie maanden het oude ernaast, met de reden erbij.”',
            '“Goed, het nieuwe getal is duidelijk genoeg, meer is niet nodig.”',
            '“Dan tonen we het oude weer, dat is eerlijker.”',
            '“Dan haal ik de maanden voor juli gewoon weg.”',
          ],
          answer: '“Zet drie maanden het oude ernaast, met de reden erbij.”',
          close: '“Goed, het nieuwe getal is duidelijk genoeg, meer is niet nodig.”',
          why: 'Een tijdlang beide laat zien wat de wissel deed en waarom. Alleen het nieuwe getal is genoeg als iedereen de wissel kent. Tot die tijd lijkt het mooiere getal een verbetering, terwijl er alleen anders geteld is.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabrikant zakte de doorlooptijd op het bord in juli van 14 naar 9 dagen. De directeur zegt: “Sinds juli staat de mediaan op het bord. Zet dat ook in de directierapportage, dat oogt goed.”',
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

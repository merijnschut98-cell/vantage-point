// perf.kpis (Nederlands), onderwerp K1 De paar die tellen: drie nieuwe lessen (Werkkennis, Gevorderd, Expert). Concept, nog nergens geregistreerd.
export default {
  lessons: [
    {
      id: 'perf.kpis.choose',
      gist: 'Houd per team de cijfers over die het kan bewegen, die een beslissing veranderen en een eigenaar hebben.',
      title: 'Kiezen en schrappen',
      pre: [
        {
          q: 'Een team aan de pers in een fabriek heeft twaalf cijfers op het bord en de teamleider wil er vijf houden. Welke vraag helpt het meest om te kiezen?',
          options: ['Welk cijfer noemt de directie het vaakst in het overleg?', 'Welk cijfer is het makkelijkst uit het systeem te halen en te tonen?', 'Bij welk cijfer doet het team iets anders als het beweegt?', 'Welk cijfer staat al het langst op het bord van het team?'],
          answer: 'Bij welk cijfer doet het team iets anders als het beweegt?',
          why: 'Een cijfer stuurt pas als iemand er iets anders door doet. Hoe vaak de directie het noemt, hoe makkelijk het te meten is en hoe lang het er staat, zegt daar niets over.',
        },
      ],
      parts: [
        {
          id: 'tests',
          title: 'Drie toetsen per cijfer',
          teach: [
            'Op het Basis-niveau leerde je dat een cijfer waar niemand iets mee doet een rapportagecijfer is. Nu ga je kiezen. Een persteam van een onderdelenfabrikant heeft een lange lijst en jij haalt er de paar uit die sturen. Gebruik drie toetsen per cijfer. Eén: kan dit team het deze week bewegen? Twee: verandert er een beslissing als het stijgt of daalt? Drie: staat er een naam bij van iemand die ervoor antwoordt?',
            'Slaagt een cijfer voor alle drie, dan is het een stuurcijfer voor dit team. Zakt het op de eerste toets, dan stuurt iemand anders erop en gaat het naar het rapport. Zakt het op de tweede, dan mist niemand het en kan het weg. Heeft het geen eigenaar, zoek er dan eerst een. De tweede toets past bij het idee van Hubbard (2014): een meting doet ertoe omdat ze een beslissing kan veranderen.',
          ],
          why: [
            'Elke toets dekt een ander gat. Wat het team niet kan bewegen maakt machteloos, wat geen beslissing verandert is ruis, en wat geen eigenaar heeft blijft liggen.',
            'Zo krijgt elk cijfer een plek die past bij wie er iets mee kan. Er gaat geen informatie verloren, ze komt alleen terecht bij degene die ermee kan handelen.',
          ],
          simpler: [
            'Denk aan het dashboard van een auto. De bestuurder let op snelheid en brandstof, niet op de bandenspanning van drie jaar terug. Wat je nu kunt doen, wat een keuze verandert en wie erover gaat: dat zijn de drie vragen.',
            'Denk aan een brief in de verkeerde brievenbus. De informatie is er wel, maar bij de verkeerde buur. Je geeft hem aan degene die ermee aan de slag kan, en gooit hem weg als niemand hem wil.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twelve',
          title: 'Van twaalf naar vijf',
          teach: [
            'Sorteer een lange lijst in drie bakjes: sturen, rapporteren en schrappen. Loop elk cijfer langs de drie toetsen en leg het in het bakje dat past. Kijk daarna naar het bakje sturen. Zitten er tien cijfers in, dan was je te soepel: een vuistregel uit de praktijk zegt dat een team op ongeveer drie tot zeven cijfers stuurt. Toets die tien nog eens op de vraag welke echt een andere beslissing geeft.',
          ],
          why: [
            'Een grove sortering in drie bakjes gaat sneller dan elk cijfer apart bespreken en dwingt tot een keuze. Een groot stuurbakje laat zien dat de toetsen te soepel waren toegepast.',
          ],
          simpler: [
            'Denk aan het opruimen van een kast. Je maakt drie stapels: houden, naar zolder en weg. Zit nog bijna alles in de stapel houden, dan ben je niet streng genoeg geweest en begin je opnieuw.',
          ],
          example: {
            kind: 'worked',
            text: 'Het persteam van een onderdelenfabrikant heeft twaalf cijfers op het bord. Elke week gaat een kwartier overleg op aan het voorlezen ervan.\n\nSturen, vijf cijfers: ongeplande stilstand in minuten per dag, eerste-keer-goed in procenten, het aandeel opdrachten dat start met materiaal en gereedschap klaar, naleving van het persprogramma en de wisseltijd per gereedschapswissel. Het team kan ze deze week bewegen, ze veranderen een beslissing en een ploegleider is eigenaar.\n\nRapporteren, vier van de twaalf cijfers: leverbetrouwbaarheid naar de klant, energiegebruik, klachten per kwartaal en omzet. Planning, facilitair en verkoop sturen hierop. Het team ziet ze in het rapport.\n\nSchrappen, drie cijfers: totale draaiuren, aantal overleggen en gemiddelde hallentemperatuur. Niemand doet iets anders als ze bewegen.\n\nVijf stuurcijfers liggen binnen de vuistregel, en het weekoverleg gaat nu over wat er te doen valt.',
            split: 'Rapporteren, vier van',
          },
          ask: ['r1', 'r4', 'c1'],
        },
        {
          id: 'retire',
          title: 'Een cijfer met pensioen sturen',
          teach: [
            'Een cijfer van het bord halen kan op twee manieren. Het gaat naar het rapport als iemand anders het nodig heeft: de directie, een klant, een toezichthouder of de afdeling die het wel kan bewegen. Het gaat weg als niemand er iets mee doet. Stel bij elk cijfer twee vragen: wie leest dit, en wat doet diegene er anders door? Komt er geen antwoord, dan is het cijfer weg.',
            'Houd een korte lijst bij van wat er vertrekt, met de datum, de reden en de naam van de eigenaar. Dan kan iemand die het cijfer mist het terugvinden en weet hij waarom het weg is. Vertel het de eigenaar voordat het bord verandert, niet pas in het overleg. Zo hoort niemand het nieuws van een leeg vakje op de muur.',
          ],
          why: [
            'Zo verlies je geen informatie die iemand echt nodig heeft en haal je wel de ruis weg die niemand gebruikt. De twee vragen laten snel zien welk van de twee het is.',
            'Een lijst met datum en reden haalt de angst weg dat het cijfer voorgoed verdwijnt. Een eigenaar die het van jou hoort voelt zich meegenomen en niet gepasseerd.',
          ],
          simpler: [
            'Denk aan de la met oude kabels. Past een kabel bij een apparaat dat iemand gebruikt, dan gaat hij in de doos bij dat apparaat. Past hij nergens bij, dan gaat hij de prullenbak in.',
            'Denk aan een verhuizing. Je schrijft op in welke doos wat zit, zodat je later weet waar de schaar is. En je vertelt de buren vooraf dat de verhuiswagen komt, in plaats van ze te verrassen.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'no',
          title: 'Wie zegt nee, en waarom',
          teach: [
            'Stel je wilt een cijfer schrappen en de ploegleider zegt: “Dat hoort erbij.” Ga niet in discussie over de toetsen. Vraag: “Wat doe je anders als dit cijfer stijgt of daalt?” Meestal komt een van drie antwoorden. Het wordt van buiten gevraagd, dan gaat het naar het rapport. Het is voor de zekerheid, dan kan het van het bord met een weg terug. Of er komt geen antwoord: dan stuurt het niet, en gaat het naar het rapport als iemand anders het leest, of anders weg.',
            'Bij twijfel werkt een proef vaak goed, al is het niet de enige weg: bijvoorbeeld zes weken van het bord, nog wel in het rapport, en daarna kijken of iemand het mist. Zo is het besluit niet onomkeerbaar. Dit gaat over het bord van één team en één ploegleider. Hoe je een heel bord van een directeur opruimt, met eigenaars die zichtbaarheid verliezen, leer je op het Expert-niveau.',
          ],
          why: [
            'Een vraag naar wat iemand anders gaat doen haalt het gesprek weg van smaak en brengt het bij gedrag. Het antwoord laat zien of een cijfer stuurt, wordt gevraagd of niets doet.',
            'Een proef maakt het besluit klein en terug te draaien, en laat de ploegleider zelf zien of hij het cijfer mist. Zelf ervaren overtuigt meer dan een argument.',
          ],
          simpler: [
            'Denk aan een collega die zegt dat de oude printer moet blijven staan. Je vraagt niet of hij nodig is, maar wie hem vorige maand gebruikte. Een naam of een lege plek geeft het antwoord.',
            'Denk aan een proefabonnement. Je zegt niet voorgoed op, je probeert een tijd zonder en kijkt of je het mist. Mis je niets, dan zeg je op. Mis je iets, dan zet je het terug.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in de fabriek: “Elk cijfer op dat bord heeft ooit iemand gevraagd. Welk wil je dan weghalen?”',
      recall: [
        {
          q: 'Een team aan de pers in een fabriek krijgt het cijfer “leverbetrouwbaarheid naar de klant, % per maand”. De afdelingen planning en transport bepalen het grootste deel ervan. Wat doe je met dit cijfer voor het teambord?',
          options: ['Op het bord houden, want het raakt direct de klant', 'Naar het rapport, want het team beweegt het niet', 'Schrappen, want het team is er geen eigenaar van', 'Op het bord houden en planning als eigenaar noemen'],
          answer: 'Naar het rapport, want het team beweegt het niet',
          why: 'Het team kan dit cijfer niet bewegen: planning en transport sturen erop. In het rapport blijft het zichtbaar voor het team. Op het bord laten maakt het team verantwoordelijk voor iets waar het geen grip op heeft.',
        },
        {
          q: 'Uit twaalf cijfers van een teambord heb je er tien gekozen als cijfers om op te sturen. Dat is te veel om in een weekoverleg echt te volgen. Wat is de verstandigste vervolgstap?',
          options: ['De tien houden, want ze kwamen door je eerste selectie', 'Er nog twee bij zoeken die het team kan bewegen', 'Het bord in tweeën splitsen met vijf cijfers per bord', 'Strenger kiezen: welk cijfer geeft echt een andere beslissing?'],
          answer: 'Strenger kiezen: welk cijfer geeft echt een andere beslissing?',
          why: 'Tien cijfers om op te sturen is veel voor één team: je hebt waarschijnlijk te soepel gekozen. Strenger kijken bij welk cijfer iemand echt iets anders beslist, scherpt de keuze. Splitsen verbergt het probleem, en er nog bij zoeken maakt het erger.',
        },
        {
          q: 'Het cijfer “energiegebruik per maand” staat op het bord van het team aan de pers. De afdeling facilitair rapporteert het al aan de directie en het team kan het niet bewegen. Wat doe je ermee?',
          options: ['Van het bord naar het rapport, waar de directie het leest', 'Van het bord én uit het rapport schrappen, want het team mist het niet', 'Op het bord laten en facilitair als eigenaar van het cijfer noemen', 'Op het bord laten, met een streefwaarde en een eigenaar erbij'],
          answer: 'Van het bord naar het rapport, waar de directie het leest',
          why: 'Iemand anders heeft dit cijfer nodig, dus het gaat naar het rapport en niet weg. Een streefwaarde of andere eigenaar verandert niet dat het team het niet kan bewegen.',
        },
        {
          kind: 'best',
          q: 'De ploegleider wil het cijfer “aantal overleggen per maand” op het teambord houden: “Het hoort erbij.” Wat is de beste reactie?',
          options: ['Uitleggen dat het cijfer niet aan de eisen voor het bord voldoet', 'Vragen wat hij anders doet als het cijfer stijgt of daalt', 'Zes weken van het bord halen en kijken of iemand het mist', 'Het cijfer laten staan en een ander cijfer schrappen'],
          answer: 'Vragen wat hij anders doet als het cijfer stijgt of daalt',
          close: 'Zes weken van het bord halen en kijken of iemand het mist',
          why: 'De vraag laat hem zelf zien of er een beslissing aan dit cijfer hangt, zonder strijd over regels. De proef van zes weken is bijna even goed en wint als hij bij zijn standpunt blijft.',
        },
        {
          q: 'Een goed cijfer voor een team: het team kan het deze week bewegen, er hangt een beslissing aan en iemand is eigenaar. De ploegleider van het team aan de pers is eigenaar. Welk cijfer voldoet?',
          options: ['Ongeplande stilstand van de pers per dag', 'Klachten van klanten over de fabriek per kwartaal', 'Omzet van de fabriek in euro per maand', 'Totale draaiuren van de pers per maand'],
          answer: 'Ongeplande stilstand van de pers per dag',
          why: 'Het team kan stilstand deze week bewegen, er hangt een beslissing aan en de ploegleider is eigenaar. Klachten en omzet worden door anderen bestuurd, en draaiuren veranderen niets aan wat iemand doet.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je bekijkt per cijfer of het op het teambord hoort. Bij sommige cijfers ontbreekt iets. Wat doe je in elke situatie met het cijfer?',
          pairs: [
            ['Het team kan het niet bewegen, maar een andere afdeling stuurt erop', 'Naar het rapport'],
            ['Niemand, binnen of buiten het team, beslist erdoor iets anders', 'Schrappen'],
            ['Er staat geen naam bij', 'Eerst een eigenaar zoeken'],
            ['Geen van die drie dingen ontbreekt', 'Houden als stuurcijfer'],
          ],
          why: 'Kan het team het niet bewegen, dan stuurt iemand anders erop en gaat het naar het rapport. Verandert er geen beslissing, dan kan het weg. Zonder naam kijkt niemand ernaar, dus eerst een eigenaar. Is alles in orde, dan kan het team erop sturen.',
        },
        {
          kind: 'all',
          lintOk: 'select-all: elke optie wordt apart beoordeeld, de woorden verschillen met opzet',
          q: 'Het team aan de pers in een fabriek krijgt nog zes cijfers. Op welke ervan kan het team zelf sturen? Kies alle juiste antwoorden.',
          options: [
            'Aandeel opdrachten dat start met materiaal klaar',
            'Omzet per kwartaal',
            'Uitval van de pers in procenten per dienst',
            'Aantal klachten van klanten per jaar',
            'Gemiddelde temperatuur in de hal',
            'Energiegebruik van de fabriek per maand',
          ],
          answers: ['Aandeel opdrachten dat start met materiaal klaar', 'Uitval van de pers in procenten per dienst'],
          why: 'Het team kan het materiaal voor de start en de uitval deze week bewegen en er hangt een beslissing aan. Omzet, klachten en energie worden elders bestuurd, de hallentemperatuur verandert geen beslissing.',
        },
        {
          kind: 'order',
          q: 'Je haalt een cijfer van het bord. Zet de stappen in de juiste volgorde.',
          items: [
            'Vraag wie het leest en wat die er anders door doet',
            'Besluit: naar het rapport of weg',
            'Vertel het de eigenaar voordat het bord verandert',
            'Haal het van het bord en zet het op de lijst van wat vertrok',
          ],
          why: 'Eerst weet je wie het gebruikt, daarna kies je de bestemming, dan hoort de eigenaar het van jou en pas daarna verandert het bord, met een notitie zodat het terug te vinden is.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder en helpt het team dat nieuwe aansluitingen plant. Het bord heeft veertien cijfers, van aantal aanvragen tot klanttevredenheid per jaar. De teamleider zegt dat het weekoverleg half aan het voorlezen ervan opgaat.',
        ask: 'Hoe kom je met het team tot een korter bord?',
        model: 'Ik loop met de teamleider de veertien cijfers langs met drie vragen: kan het team het deze week bewegen, verandert er een beslissing en staat er een naam bij? Wat slaagt blijft op het bord, ik denk aan vijf of zes. Wat een ander bestuurt of wat verplicht is, gaat naar het rapport. De rest halen we weg, met een lijst van wat er vertrok en waarom. Eerst praat ik met de eigenaars, dan volgt het overleg.',
        rubric: [
          'Gebruikt de drie toetsen om te sorteren in sturen, rapporteren en schrappen',
          'Houdt een klein aantal stuurcijfers over, elk met een naam erbij',
          'Legt vast wat vertrekt en praat eerst met de eigenaars',
        ],
        pushback: {
          lines: [
            '“De regiomanager vraagt naar klanttevredenheid. Haal je die weg, dan krijg ik daar vragen over.”',
            '“Het materiaalcijfer is van de inkoop, niet van ons. Maar staat het niet op ons bord, dan let niemand er meer op.”',
          ],
          model: '“Klanttevredenheid verdwijnt niet. Hij gaat naar het rapport, omdat het team er deze week niets aan kan doen, en daar kun je hem aan de regiomanager laten zien. Voor het materiaalcijfer vraag ik bij de inkoop wie erop handelt; wij zien het in het rapport. Raakt een tekort jullie week, dan spreken we af dat die persoon het in het weekoverleg meldt.”',
          rubric: [
            'Zegt waar het cijfer heen gaat in plaats van dat het verdwijnt',
            'Koppelt de keuze aan wat het team deze week kan bewegen',
            'Zorgt voor een naam bij het cijfer dat een ander bestuurt',
          ],
        },
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit hoe je uit twaalf cijfers de paar kiest waar het team op stuurt.',
      terms: [
        { term: 'Stuurcijfer', def: 'Een cijfer dat slaagt voor de drie toetsen: het team kan het bewegen, het verandert een beslissing en het heeft een eigenaar.' },
        { term: 'Rapportagecijfer', def: 'Een cijfer dat iemand anders nodig heeft of bestuurt; het team ziet het in het rapport, maar stuurt er niet op.' },
        { term: 'Drie toetsen', def: 'Kan het team het deze week bewegen, verandert er een beslissing, en staat er een naam bij?' },
      ],
    },
    {
      id: 'perf.kpis.basket',
      gist: 'Beslis over de set, niet over één cijfer: geef elk duwcijfer een bewaker en laat de sets per niveau op elkaar aansluiten.',
      title: 'Een set die zichzelf bewaakt',
      pre: [
        {
          q: 'Een fabrieksdirecteur heeft tien teams die elk heel ander werk doen. Hij wil dat ze allemaal dezelfde set van vijf cijfers krijgen. Wat is het grootste risico van die keuze?',
          options: ['De teams zijn onderling moeilijker te vergelijken', 'De sets groeien snel weer uit tot een lang bord', 'Teams gaan een cijfer met dezelfde naam anders tellen', 'Teams sturen op cijfers die ze niet kunnen bewegen'],
          answer: 'Teams sturen op cijfers die ze niet kunnen bewegen',
          why: 'Een standaardset past niet bij elk team, dus een deel van de cijfers ligt buiten wat het team bewegen kan. Vergelijken wordt juist makkelijker, en uitgroeien en eigen telwijzen zijn de risico’s van lokale sets.',
        },
      ],
      parts: [
        {
          id: 'guard',
          title: 'Elk duwcijfer een bewaker',
          teach: [
            'Een cijfer waar een team op wordt gestuurd noem je een duwcijfer: het trekt het werk één kant op. Stel bij elk duwcijfer de vraag: hoe verbeter ik dit cijfer zonder het werk te verbeteren? Bij stuks per uur is dat sneller werken met meer uitval. Het cijfer dat dat laat zien is de bewaker. Vaste paren zijn output met kwaliteit, snelheid met veiligheid en kosten met service. Je kiest de bewaker dus bij het duwcijfer, niet andersom.',
            'Een bewaker is betrouwbaarder als iemand anders hem meet dan wie op het duwcijfer wordt beoordeeld: laat de volgende stap of de kwaliteitsdienst de uitval tellen. Spreek ook vooraf af wat rood bij de bewaker betekent: een groen duwcijfer met een rode bewaker telt niet als groen. In een project heet dit een tegenmaat (Projecten, Meten). Op een teambord blijft hij staan en heeft hij een eigenaar.',
          ],
          why: [
            'Een duwcijfer kan op twee manieren groen worden: door beter werk of door iets weg te duwen. De bewaker laat zien welke van de twee het is.',
            'Wie op het duwcijfer wordt beoordeeld heeft belang bij een mooie bewaker. En zonder afspraak over rood verliest de bewaker het van het duwcijfer zodra het druk wordt.',
          ],
          simpler: [
            'Denk aan een leerling die een toets zo snel mogelijk wil afmaken. Snel klaar zegt niets zolang niemand de fouten telt. Het aantal fouten bewaakt de snelheid.',
            'Denk aan een kok die zelf beoordeelt of zijn eten mooi genoeg is. Een gast aan tafel oordeelt eerlijker. En afspreken wat er gebeurt als de gast klaagt, voorkomt discussie achteraf.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'levels',
          title: 'Een set per niveau',
          teach: [
            'Een directeur, een regiomanager en een team hebben elk een eigen set. De directeur van een netbeheerder let op verloren klantminuten. De regiomanager let op het aandeel storingen dat binnen de afgesproken hersteltijd is opgelost. Het team let op wat het deze week kan bewegen. Elke set bevat dus andere cijfers, geen dezelfde cijfers in kleiner formaat.',
            'De sets sluiten toch op elkaar aan. Elk teamcijfer verklaart een deel van het cijfer erboven. De storingsploeg let op de tijd tot de eerste monteur ter plaatse, met herhaalstoringen binnen dertig dagen als bewaker. De planning let op afspraken uitgevoerd op de geplande dag en de onderhoudsploeg op preventief onderhoud op tijd. Zo loopt er een lijn van team naar directeur. Hoe doelen langs die lijn doorlopen, hoort bij Doelen en targets.',
          ],
          why: [
            'Een directeur beslist over de hele regio en een team over de komende week. Elk niveau heeft dus cijfers nodig die bij zijn eigen beslissingen passen.',
            'Een teamcijfer dat niets met het cijfer erboven te maken heeft kan groen zijn terwijl het doel niet beweegt. Aansluiting laat zien of het werk van het team meetelt.',
          ],
          simpler: [
            'Denk aan een bus met een chauffeur, een wegbeheerder en een reiziger. De reiziger kijkt naar de aankomsttijd, de chauffeur naar de weg voor zich. Ze hebben andere cijfers nodig en zitten toch in dezelfde reis.',
            'Denk aan een estafette. Elke loper rent een eigen stuk, maar de stukken tellen op tot de eindtijd. Een loper die ergens anders rent, helpt het team niet.',
          ],
          pictures: [
            {
              id: 'perf.kpis.basket.levels',
              alt: 'Boom met bovenaan verloren klantminuten en eronder drie teams, elk met hun eigen cijfers: storingsploeg, planning en onderhoudsploeg.',
            },
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'standard',
          title: 'Standaard of lokaal',
          teach: [
            'Een standaardset voor alle teams maakt vergelijken en optellen makkelijk, en je bouwt hem maar één keer. Het nadeel: een team kan sturen op cijfers die het niet kan bewegen en voelt ze niet als eigen. Een lokale set is eigen en beweegbaar, maar je legt de teams niet naast elkaar en de sets groeien weer uit tot een lang bord. Je kiest dus tussen vergelijkbaar en van het team zelf.',
            'Een gebruikelijke middenweg: een kleine gemeenschappelijke kern van twee of drie cijfers voor de vergelijking, en daarnaast een paar lokale cijfers met hun bewakers. Vraag eerst wat het bord erboven nodig heeft om op te tellen en wat het team zelf kan bewegen. Wat optelbaar moet zijn wordt kern. De rest mag lokaal.',
          ],
          why: [
            'De keuze is een ruil, geen goed of fout. Wie meer vergelijkbaarheid wil, geeft eigenaarschap op, en andersom.',
            'Een kleine kern geeft de directeur wat hij nodig heeft om te vergelijken en laat de teams ruimte voor wat zij echt bewegen. Je scheidt de twee wensen in plaats van er één te kiezen.',
          ],
          simpler: [
            'Denk aan een landelijke toets op school. Daarmee vergelijk je scholen, maar hij zegt weinig over wat een klas deze week moet leren. Een leraar heeft ook eigen opdrachten nodig.',
            'Denk aan een basisuitrusting voor wandelaars: kaart, water, jas. Daarbovenop pakt iedereen mee wat zijn eigen route nodig heeft. Zo zijn de groepen vergelijkbaar en toch voorbereid.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder heeft drie storingsteams in drie regio’s. Elke regio heeft een eigen set van acht tot twaalf cijfers. De regionale directeur wil één standaardset van vijf cijfers, zodat hij de teams kan vergelijken. De teams zeggen dat drie van de vijf door de netbouw en de klantmix worden bepaald en dat zij er niets aan kunnen doen.',
            ask: 'Welke set stel je voor, en wat doe je met de bewakers?',
            reveal: 'Stel een kern van twee voor die optelbaar is en die het team zelf kan beïnvloeden, bijvoorbeeld het aandeel storingen binnen de hersteltijd en de tijd tot de eerste monteur ter plaatse. Voeg per team twee of drie lokale cijfers toe die het team kan bewegen, elk met een bewaker zoals herhaalstoringen. De drie cijfers die de netbouw bepaalt gaan naar het rapport van de directeur. Spreek af wie de kern mag wijzigen en kijk na een kwartaal of de teams er iets mee doen.',
          },
          ask: ['r3', 'c2'],
        },
        {
          id: 'test',
          title: 'Hoe je een set toetst',
          teach: [
            'Neely, Gregory en Platts (1995) bekijken een meetsysteem op drie niveaus: de losse maat, de set als geheel en hoe die set past bij de omgeving waarin hij werkt. Een lijst goede losse cijfers is dus nog geen goede set. Toets de set zelf. Eén: kan het team alles groen krijgen terwijl het doel erboven niet beweegt? Dan mist er een cijfer. Twee: kan een duwcijfer verbeteren zonder dat een bewaker het merkt? Dan mist er een bewaker.',
            'Drie: wordt een beslissing slechter als je een cijfer weghaalt? Zo niet, dan kan het weg. Doe deze toetsen na een kwartaal opnieuw, want teams leren een set te bespelen. Hoe dat bespelen werkt, hoort bij Gedrag en prikkels. Een toets die je één keer doet, houdt niet lang stand.',
          ],
          why: [
            'Een set kan uit goede cijfers bestaan en toch het verkeerde laten zien. Alleen de set als geheel beantwoordt de vraag of het team het goede doet.',
            'Teams leren snel welke cijfers tellen en passen hun werk daarop aan. Een set die vandaag klopt kan over een kwartaal gaten hebben.',
          ],
          simpler: [
            'Denk aan een boodschappenlijst waar alles op staat wat je wilde kopen, maar waar geen avondeten uit komt. Elk product is goed, maar de lijst als geheel niet. Kijk dus naar de lijst, niet naar elk product apart.',
            'Denk aan een lesrooster dat vorig jaar klopte. Dit jaar zijn de lessen verschoven en zitten er ineens gaten in. Kijk er daarom elk seizoen opnieuw naar.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in het overleg: “Eén set voor alle teams, dan kan ik ze naast elkaar leggen.”',
      recall: [
        {
          q: 'Het planningsteam van een netbeheerder stuurt op “afspraken uitgevoerd per week” en de teamleider wil dat cijfer nog hoger. Je wilt zien of dat ten koste van iets gaat. Welk tweede cijfer zet je ernaast?',
          options: ['Het aantal afspraken dat voor volgende week is ingepland', 'De gemiddelde reistijd van de monteurs per afspraak', 'Het aantal herbezoeken omdat het werk niet af was', 'Het aantal monteurs dat in dienst is'],
          answer: 'Het aantal herbezoeken omdat het werk niet af was',
          why: 'Meer afspraken uitvoeren kan ten koste gaan van afgemaakt werk, en herbezoeken laten dat zien. Reistijd en aantal monteurs zeggen daar niets over. Zo’n tweede cijfer heet een bewaker.',
        },
        {
          q: 'Een team aan de pers wordt beoordeeld op stuks per uur. Als controlecijfer tegen slordig werk staat de uitval ernaast, de afgekeurde stuks in procenten. De operators tellen die uitval zelf. Wat is hier het probleem?', hint: 'Kijk wie wat telt, en wie daar belang bij heeft.',
          options: ['Wie op stuks per uur wordt beoordeeld, telt zelf het controlecijfer', 'Uitval is een te laat cijfer om er in dezelfde week mee te sturen', 'Een controlecijfer moet een gemiddelde zijn en geen percentage per dienst', 'Twee cijfers voor één team zijn te veel om in een weekoverleg te volgen'],
          answer: 'Wie op stuks per uur wordt beoordeeld, telt zelf het controlecijfer',
          why: 'Zolang de operators zelf de uitval tellen, kan die er mooier uitzien dan het werk is. Een andere teller, zoals de kwaliteitsdienst, lost dat op. Zo’n controlecijfer heet een bewaker, en dat is juist nodig.',
        },
        {
          kind: 'best',
          q: 'De regionale directeur stuurt op verloren klantminuten: de minuten dat klanten zonder stroom zitten. Het storingsteam wil precies dat ene cijfer overnemen, zodat iedereen dezelfde taal spreekt. Welk antwoord is het beste?',
          options: ['Hetzelfde cijfer nemen, zodat team en directeur dezelfde taal spreken', 'Een eigen teamcijfer kiezen dat klantminuten verklaart, met een controlecijfer', 'Het team een vrij cijfer laten kiezen dat het zelf prettig vindt', 'Klantminuten per ploeg uitsplitsen en de ploegleiders erop beoordelen'],
          answer: 'Een eigen teamcijfer kiezen dat klantminuten verklaart, met een controlecijfer',
          close: 'Hetzelfde cijfer nemen, zodat team en directeur dezelfde taal spreken',
          why: 'Klantminuten hangen af van weer, netbouw en andere ploegen. Een teamcijfer zoals de tijd tot de eerste monteur ter plaatse beweegt het team wel en verklaart een deel. Het gedeelde cijfer wint als het team klein is en de klantminuten grotendeels zelf bepaalt.',
        },
        {
          q: 'Vier regio’s van een netbeheerder willen een eigen set. De directeur wil kunnen vergelijken, maar de regio’s verschillen sterk in netaard en klantmix. Welke aanpak past het best?',
          options: ['Eén standaardset voor de regio’s, want vergelijken is het belangrijkste', 'Een eigen set per regio; de directeur vergelijkt zelf achteraf', 'Eerst een jaar dezelfde set voor de regio’s en dan pas eigen cijfers', 'Een kleine kern om te vergelijken en per regio een paar eigen cijfers'],
          answer: 'Een kleine kern om te vergelijken en per regio een paar eigen cijfers',
          why: 'De kern geeft de directeur zijn vergelijking en de eigen cijfers houden de regio’s eigenaar van wat ze kunnen bewegen. Een standaardset negeert de verschillen, een volledig eigen set maakt vergelijken onmogelijk.',
        },
        {
          q: 'Een team haalt vier weken op rij groen op al zijn cijfers, maar het doel van de regio komt geen stap dichterbij. Wat is je eerste conclusie over de cijfers van het team?',
          options: ['Het team werkt waarschijnlijk niet hard genoeg om het te halen', 'De regio moet voor dit jaar een lager doel krijgen', 'Er ontbreekt een cijfer dat het doel van de regio echt beweegt', 'De grenzen voor groen zijn te streng gekozen voor dit team'],
          answer: 'Er ontbreekt een cijfer dat het doel van de regio echt beweegt',
          why: 'Alles groen terwijl het doel van de regio stilstaat, betekent dat het team de verkeerde dingen meet. Meer inspanning, een lager doel of andere grenzen dichten dat gat niet.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een team duwt hard op één cijfer. Je kiest er een tweede cijfer bij dat laat zien of dat verkeerd uitpakt. Zet de stappen in de juiste volgorde.',
          items: [
            'Kies het cijfer waar het team op gaat duwen',
            'Vraag hoe dat cijfer kan verbeteren zonder beter werk',
            'Kies een tweede cijfer waaraan je dat kunt zien',
            'Laat iemand buiten het team dat tweede cijfer meten',
            'Spreek met die persoon af wanneer de uitkomst op rood staat',
          ],
          why: 'Eerst het cijfer waar je op duwt, dan de vraag hoe het verkeerd kan verbeteren, dan het tweede cijfer dat dat laat zien, de bewaker. Daarna de onafhankelijke teller en tot slot de regel voor rood.',
        },
        {
          kind: 'match',
          q: 'Koppel elk niveau aan een cijfer dat erbij past.',
          pairs: [
            ['Directeur van de netbeheerder', 'Verloren klantminuten per jaar'],
            ['Regiomanager', 'Aandeel storingen binnen de afgesproken hersteltijd'],
            ['Storingsploeg', 'Tijd tot de eerste monteur ter plaatse'],
          ],
          why: 'Elk niveau stuurt op het cijfer dat bij zijn beslissingen past, en elk cijfer verklaart een deel van het cijfer erboven.',
        },
        {
          kind: 'all',
          q: 'Je overweegt een gemeenschappelijke kern: een paar cijfers die elk team op dezelfde manier meet. Welke redenen pleiten daarvoor? Kies alle juiste antwoorden.',
          options: [
            'De directie wil teams naast elkaar kunnen leggen',
            'Een standaardcijfer voelt voor een team sterker als eigen',
            'Het cijfer moet naar het niveau erboven kunnen worden opgeteld',
            'Met een kern heeft een team geen eigen controlecijfer meer nodig',
            'Eén vaste definitie maakt discussie over wat telt kleiner',
          ],
          answers: [
            'De directie wil teams naast elkaar kunnen leggen',
            'Het cijfer moet naar het niveau erboven kunnen worden opgeteld',
            'Eén vaste definitie maakt discussie over wat telt kleiner',
          ],
          why: 'Vergelijken, optellen en een gedeelde definitie zijn redenen voor een kern. Eigenaarschap is juist een voordeel van lokale cijfers, en een controlecijfer blijft nodig zodra een team op een cijfer duwt.',
        },
      ],
      situation: {
        scene: 'Je bent adviseur bij een onderdelenfabrikant. De persen en de lakstraat hebben elk een eigen bord. De fabrieksdirecteur wil dat beide borden dezelfde zes cijfers tonen, zodat hij ze kan vergelijken. De ploegleiders zeggen dat drie van de zes niet door hen worden bewogen.',
        ask: 'Wat stel je voor?',
        model: 'Ik stel een kern van twee cijfers voor die beide teams kunnen bewegen en die de directeur kan optellen, zoals eerste-keer-goed en naleving van het productieprogramma. Daarnaast krijgt elk team twee of drie eigen cijfers, elk met een bewaker die iemand buiten het team meet. De drie cijfers die de teams niet bewegen gaan naar het rapport. Na een kwartaal toetsen we of de set nog klopt.',
        rubric: [
          'Kiest een kleine gemeenschappelijke kern voor de vergelijking',
          'Geeft elk duwcijfer een onafhankelijk gemeten bewaker',
          'Zet cijfers die het team niet beweegt in het rapport en plant na een kwartaal een toets',
        ],
        pushback: {
          lines: [
            '“Met eigen cijfers per team kan ik de persen en de lakstraat niet naast elkaar leggen.”',
            '“Iemand anders laten meten kost extra werk. Laat de ploeg gewoon zelf de uitval tellen.”',
          ],
          model: '“Vergelijken kan op de kern: die twee cijfers zijn voor beide teams gelijk. De eigen cijfers zijn om te sturen, niet voor een ranglijst. Wie op een cijfer wordt beoordeeld en zelf de bewaker telt, kan die mooier maken dan het werk is. Het tellen door een ander kan klein blijven, bijvoorbeeld wat de volgende stap afkeurt.”',
          rubric: [
            'Wijst de kern aan als plek om te vergelijken',
            'Legt uit waarom iemand anders de bewaker meet',
            'Houdt het extra werk klein met een telling die goed te doen is',
          ],
        },
      },
      sayIt: 'Leg een fabrieksdirecteur in 60 seconden uit waarom een team twee cijfers nodig heeft in plaats van één, en wie het tweede meet.',
      terms: [
        { term: 'Duwcijfer', def: 'Een cijfer waar een team op wordt gestuurd en dat het werk één kant op trekt.' },
        { term: 'Bewaker', def: 'Het cijfer dat laat zien of een duwcijfer is verbeterd ten koste van iets anders, gemeten door iemand anders dan wie op het duwcijfer wordt beoordeeld.' },
        { term: 'Gemeenschappelijke kern', def: 'Een paar cijfers die alle teams delen, zodat ze vergelijkbaar en optelbaar zijn; daarnaast mogen teams lokale cijfers kiezen.' },
      ],
    },
    {
      id: 'perf.kpis.prune',
      gist: 'Schrappen is politiek: elk cijfer heeft een eigenaar die zichtbaarheid verliest, dus begin met de vraag wat er gebeurde toen het rood werd.',
      title: 'Een geërfd bord van 46 cijfers',
      pre: [
        {
          q: 'Een nieuwe manager wil een bord van 46 cijfers terugbrengen tot negen. Waar loopt ze waarschijnlijk het meest tegenaan?',
          options: ['Mensen voelen dat hun eigen werk minder zichtbaar wordt', 'De cijfers zijn lastig uit het systeem te halen', 'Ze heeft te weinig data om de goede negen te kiezen', 'De directie wil een nieuw dashboard en geen kortere lijst'],
          answer: 'Mensen voelen dat hun eigen werk minder zichtbaar wordt',
          why: 'Een cijfer is ook een stukje status voor zijn eigenaar. Weerstand gaat daarom vaak over zichtbaarheid en erkenning, niet over techniek.',
        },
      ],
      parts: [
        {
          id: 'grow',
          title: 'Waarom borden groeien',
          teach: [
            'Borden groeien omdat toevoegen goedkoop is en weghalen riskant voelt. Na een incident komt er een cijfer bij, na een nieuwe manager nog een, een nieuw systeem levert er tientallen gratis op en een toezichthouder eist er een paar. Elk cijfer kreeg een goede reden op het moment dat het kwam. Niemand krijgt de taak het geheel kleiner te maken.',
            'Daarom is de eerste vraag van een senior bij een geërfd bord niet “wat kan weg?” maar “wie gaat over het bord als geheel?” Meestal is het antwoord: niemand. Spreek eerst af wie bordbeheerder is: één naam, die ook de grens op het aantal cijfers bewaakt. Zonder die afspraak groeit het bord na jouw schoonmaak weer aan.',
          ],
          why: [
            'Toevoegen kost niets en geeft het gevoel van controle, weghalen kan een gemiste waarschuwing worden. Dat verschil in risico duwt een bord steeds één kant op.',
            'Wie het geheel niet beheert kan niets wegnemen zonder dat iemand zich overvallen voelt. Een beheerder met een grens maakt een schoonmaak blijvend.',
          ],
          simpler: [
            'Denk aan een zolder. Iets erop zetten kost een minuut. Iets eraf halen kost een middag en de angst dat je het morgen nodig hebt. Daarom loopt hij vol.',
            'Denk aan een gedeelde koelkast op kantoor. Niemand ruimt hem op omdat niemand erover gaat. Pas als iemand die taak krijgt, blijft hij schoon.',
          ],
          ask: ['r0'],
        },
        {
          id: 'question',
          title: 'De vraag bij elk cijfer',
          teach: [
            'Stel bij elk cijfer de schrapvraag: “Toen dit cijfer de vorige keer rood werd, wat deed iemand toen?” Noemt de eigenaar een actie met een naam, dan stuurt het cijfer en blijft het. Zegt hij dat het besproken is, dan is het een rapportagecijfer: het houdt mensen op de hoogte maar stuurt niets. Weet niemand het, dan is het een kandidaat om te schrappen.',
            'Een tweede vraag helpt als het eerste antwoord vaag blijft: “Wie merkt het als dit cijfer morgen weg is?” Een naam betekent dat iemand het gebruikt en dat je die persoon vooraf spreekt. Geen naam betekent dat het kan gaan. Stel de vragen zonder oordeel: het gaat om het cijfer, niet om de eigenaar, en een eerlijk “dat weet ik niet” is een bruikbaar antwoord.',
          ],
          why: [
            'Een cijfer dat nooit tot een actie leidde heeft nog nooit gestuurd, hoe vaak het ook is bekeken. Het verleden is het bewijs dat je kunt controleren.',
            'De vraag wie het mist laat zien wie je moet spreken en wie niet. Zonder oordeel durven mensen te zeggen dat ze een cijfer zelf niet gebruiken.',
          ],
          simpler: [
            'Denk aan een rookmelder die vaak piept, maar waar niemand ooit op reageert. Dan beschermt hij niemand. Vraag wat er de laatste keer gebeurde toen hij afging.',
            'Denk aan een abonnement dat je opzegt. De vraag wie het gaat missen noemt de mensen die je even moet bellen. Blijft het stil, dan zeg je gewoon op.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'lose',
          title: 'Wie verliest wat',
          teach: [
            'Achter elk cijfer zit iemand die iets verliest als het weggaat. De eigenaar verliest zichtbaarheid: het cijfer van de kwaliteitsmanager is deels de reden dat kwaliteit aan tafel zit. Wie een cijfer eist, een toezichthouder of een klant, verliest zekerheid. De gebruiker verliest een signaal dat hij vertrouwt. Schrappen voelt voor sommigen daarom als een oordeel over hun functie, ook als jij dat niet bedoelt.',
            'Maak per cijfer een kort lijstje: wie is eigenaar, wie eist het, wie gebruikt het. Praat vooraf apart met elke eigenaar, voor het overleg en niet erin. Laat zien waar het cijfer heen gaat: naar het rapport of naar een ander bord, niet zomaar weg. Van het bord halen is iets anders dan stoppen met meten.',
          ],
          why: [
            'Een cijfer is ook een stukje status. Wie dat onderschat loopt tegen weerstand aan die over de functie gaat en niet over het cijfer.',
            'Een eigenaar die het nieuws in een volle zaal hoort, moet zijn gezicht redden. Apart horen geeft hem tijd om mee te denken en zich niet aangevallen te voelen.',
          ],
          simpler: [
            'Denk aan een prikbord met de uitslagen van een sportclub. Haal je een team eraf, dan voelt de trainer dat als een oordeel over zijn werk. Het gaat dan niet over het bord maar over erkenning.',
            'Denk aan een collega die je een slechte beoordeling geeft. Zeg je het apart, dan kan hij er een uur over nadenken. Zeg je het in de vergadering, dan zijn er alleen verdediging en schaamte.',
          ],
          ask: ['r2'],
        },
        {
          id: 'prune',
          title: 'Schrappen zonder ruzie',
          teach: [
            'Een werkbare volgorde. Sorteer elk cijfer met de vraag en de drie toetsen. Praat apart met elke eigenaar. Leg het voorstel voor aan degene die over het bord beslist. Zet verplaatste cijfers een tijd in het rapport, bijvoorbeeld een kwartaal: één verstandige aanpak, geen regel. Schrap daarna wat niemand heeft opgevraagd. Leg vast wat is vertrokken en waarom, zodat terugkomen kan met een reden.',
            'Zo verlies je niemand onderweg. Die periode is een kwartaalproef: vraagt niemand er in die tijd naar, dan was het een rapportagecijfer zonder lezer. Wat een toezichthouder eist blijft in het rapport, hoe klein het bord ook wordt. Zorg dat die cijfers de definitie en de bron houden die erbij horen.',
          ],
          why: [
            'Elke stap haalt een reden voor verzet weg: de vraag geeft een onderbouwing, het gesprek voorkomt de overval en het kwartaal verkleint het risico. Samen maken ze het voorstel moeilijk te weigeren.',
            'Het kwartaal geeft het gebruik een eerlijke kans zich te laten zien, zodat het besluit op gedrag rust en niet op meningen.',
          ],
          simpler: [
            'Denk aan een verhuizing. Je sorteert eerst, praat met de huisgenoten over wie wat meeneemt en zet twijfeldozen een tijd in de garage. Wat niemand in die tijd opent, gaat weg.',
            'Denk aan een proefperiode voor een nieuw systeem. Het oude draait nog even mee. Mist niemand het, dan gaat het uit. Mist iemand het, dan weet je waarom.',
          ],
          example: {
            kind: 'faded',
            text: 'Een nieuwe regiomanager erft het bord van een netbeheerder met 46 cijfers. Na sorteren met de vraag en de drie toetsen blijkt: negen cijfers sturen, veertien worden door een toezichthouder of contract geëist, vijftien zijn alleen informatie en acht kan niemand uitleggen. De kwaliteitsmanager is eigenaar van vijf cijfers en zegt dat haar vak uit beeld raakt. De directeur wil dat het bord er volgende maand anders uitziet.',
            ask: 'Hoe kom je van 46 naar ongeveer negen zonder ruzie?',
            reveal: 'De negen stuurcijfers blijven op het bord. De veertien verplichte cijfers gaan naar het rapport en blijven daar. De vijftien informatiecijfers gaan een kwartaal naar het rapport en verdwijnen als niemand erom vraagt. De acht die niemand kan uitleggen gaan weg, met een notitie. Eerst praat je apart met elke eigenaar, als eerste met de kwaliteitsmanager: twee van haar vijf blijven stuurcijfer, de rest staat in het rapport. Daarna leg je het voorstel voor aan wie over het bord beslist, met de afspraak dat die ook het aantal bewaakt.',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'back',
          title: 'Als de directie terug wil',
          teach: [
            'Na de schoonmaak zegt de directeur: “Ik wil alles weer kunnen zien.” Verdedig het besluit niet en ga niet op de cijfers in. Vraag welke beslissing hij met welk cijfer wil nemen. Vaak wil hij het zien, niet erop sturen, en dan staat het al in het rapport, een klik verder. Laat dat zien.',
            'Soms heeft hij gelijk en komt een cijfer terug. Stel daarvoor een regel voor: een cijfer komt op het bord met een eigenaar en een actie, en alleen als er een ander cijfer voor vertrekt, zodat het aantal binnen de grens blijft. Zo blijft het bord klein en de directeur serieus genomen. De vragen die je geloofwaardig maken blijven dezelfde: welke beslissing, wie is eigenaar, wat doet iemand als het rood is?',
          ],
          why: [
            'Wie een besluit verdedigt krijgt een tegenstander. Wie naar de beslissing vraagt maakt van de directeur een gesprekspartner die zelf aan de keuze meewerkt.',
            'Een regel waarbij elke terugkeer een vertrek kost houdt het bord klein, zonder dat iemand het gevoel heeft dat er nooit meer iets bij mag.',
          ],
          simpler: [
            'Denk aan een klant die zegt dat hij de oude menukaart terug wil. Je vraagt welk gerecht hij mist. Meestal staat het al op de kaart, alleen op een andere plek.',
            'Denk aan een kast met een vast aantal planken. Wil je er iets bij leggen, dan haal je er iets af. Zo blijft de kast bruikbaar en de regel eerlijk.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort bij de overdracht: “Dat bord is zo gegroeid. Elk cijfer heeft zijn eigen reden en ik durf er niet aan te komen.”',
      recall: [
        {
          q: 'De nieuwe regiomanager vraagt in het eerste overleg wie het bord van 46 cijfers als geheel beheert en niemand reageert. Wat zegt dat, en wat betekent het voor haar plan?',
          options: ['De cijfers zijn slecht gekozen, dus ze begint een nieuwe set', 'Niemand beheert het geheel, dus ze spreekt eerst een beheerder af', 'Het bord wordt niet gebruikt, dus ze kan het meeste direct schrappen', 'De eigenaars zijn onzeker, dus ze gaat eerst naar de directeur'],
          answer: 'Niemand beheert het geheel, dus ze spreekt eerst een beheerder af',
          why: 'Een bord groeit doordat niemand over het geheel gaat. Zonder beheerder en grens komt het na een schoonmaak terug. Direct schrappen of een nieuwe set slaat de eigenaars over en roept verzet op.',
        },
        {
          q: 'Bij het cijfer “aantal inspecties per maand” vraag je wat er gebeurde toen het de vorige keer rood werd. De eigenaar zegt: “Dan bespreken we het in het overleg.” Hoe lees je dat antwoord?',
          options: ['Het cijfer stuurt, want het wordt in het overleg besproken', 'Het cijfer moet direct weg, want er is geen actie', 'Het is een rapportagecijfer: het informeert maar stuurt geen actie', 'Het cijfer is bewezen nuttig, want de eigenaar kent het verhaal erachter'],
          answer: 'Het is een rapportagecijfer: het informeert maar stuurt geen actie',
          why: 'Bespreken is geen actie met een naam, dus het cijfer stuurt niet. Het houdt mensen wel op de hoogte, dus het gaat naar het rapport en niet meteen weg.',
        },
        {
          kind: 'best',
          q: 'Je stelt voor om een bord met 46 cijfers flink in te korten. De kwaliteitsmanager is eigenaar van vijf daarvan en zegt dat kwaliteit zo uit beeld raakt. Wat is de beste eerste stap?',
          options: ['De vijf laten staan en bij de andere eigenaars beginnen', 'Haar vragen welke van de vijf zij zelf zou schrappen', 'Het voorstel eerst in het overleg voorleggen zodat het team meedenkt', 'Apart met haar praten en laten zien waar elk van de vijf te zien blijft'],
          answer: 'Apart met haar praten en laten zien waar elk van de vijf te zien blijft',
          close: 'Haar vragen welke van de vijf zij zelf zou schrappen',
          why: 'Apart praten en laten zien dat kwaliteit zichtbaar blijft pakt haar angst direct aan. Haar zelf laten kiezen is bijna even goed en wint als ze al openstaat voor schrappen.',
        },
        {
          q: 'Je wilt vijftien cijfers die alleen ter informatie op een bord staan eraf halen, zonder dat iemand iets kwijtraakt. Welke afspraak helpt daar het meest bij?',
          options: ['Ze meteen niet meer meten, zodat het bord echt leeg is en blijft', 'Ze een vaste periode in het rapport zetten en kijken wie ernaar vraagt', 'Ze laten staan tot de volgende bestuurswissel en dan opnieuw kijken', 'Ze naar een tweede bord verplaatsen waar de eigenaars ze bijhouden'],
          answer: 'Ze een vaste periode in het rapport zetten en kijken wie ernaar vraagt',
          why: 'In het rapport verliest niemand iets en de periode, bijvoorbeeld een kwartaal, laat zien of iemand ze gebruikt. Meteen stoppen of verstoppen op een tweede bord roept verzet of een nieuw vuilnisbord op.',
        },
        {
          kind: 'best',
          q: 'De directeur ziet het nieuwe bord met negen cijfers en zegt: “Ik wil alles weer zien.” Wat is de beste reactie?',
          options: ['Vragen welke beslissing hij wil nemen en laten zien dat het rapport alles bevat', 'De negen cijfers verdedigen met de uitkomsten van de drie toetsen en de vraag', 'Een regel voorstellen waarbij een terugkerend cijfer een ander cijfer vervangt', 'Het hele bord terugzetten en na een kwartaal opnieuw beoordelen op gebruik'],
          answer: 'Vragen welke beslissing hij wil nemen en laten zien dat het rapport alles bevat',
          close: 'Een regel voorstellen waarbij een terugkerend cijfer een ander cijfer vervangt',
          why: 'Vragen naar de beslissing maakt hem tot gesprekspartner, en vaak wil hij alleen kunnen kijken. De ruilregel is bijna even goed en wint zodra hij echt een cijfer wil laten terugkeren.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je ruimt een teambord op. Van elk cijfer vraag je: wat gebeurde er toen het de vorige keer slecht was? Wat doe je met het cijfer bij elk antwoord?',
          pairs: [
            ['“Ik belde de ploegleider en we losten het dezelfde dag op”', 'Op het bord houden'],
            ['“We hebben het besproken, zodat iedereen het wist”', 'Een kwartaal in het rapport, dan opnieuw kijken'],
            ['“Een toezichthouder eist dit cijfer”', 'Blijft in het rapport, met definitie en bron'],
            ['“Dat weet niemand meer”', 'Kandidaat om te schrappen'],
          ],
          why: 'Een actie met een naam betekent dat het cijfer stuurt. Alleen bespreken wijst op een cijfer dat vooral informeert, en dat test je een kwartaal in het rapport. Een eis van buiten blijft in het rapport, en als niemand iets weet, kan het weg.',
        },
        {
          kind: 'order',
          q: 'Je erft een overvol teambord van je voorganger en ruimt het op. Zet de stappen in de juiste volgorde.',
          items: [
            'Beoordeel elk cijfer: stuurt iemand erop, hoort het in een rapport of kan het weg?',
            'Bespreek je oordeel apart met elke eigenaar',
            'Leg je voorstel, met wat de eigenaars zeiden, voor aan wie over het bord beslist',
            'Zet wat van het bord mag een kwartaal in het rapport',
            'Schrap wat daar niemand heeft opgevraagd',
          ],
          why: 'Eerst weet je welk cijfer wat doet, dan hoort elke eigenaar het apart, dan beslist wie over het bord gaat. Daarna volgt de proef van een kwartaal en pas dan het schrappen.',
        },
        {
          kind: 'all',
          lintOk: 'select-all: elke optie wordt apart beoordeeld, de woorden verschillen met opzet',
          q: 'Je hebt een cijfer van het bord gehaald en de directeur wil het terug. Wat maakt dat het terug mag? Kies alle juiste antwoorden.',
          options: [
            'Hij herinnert zich dat het ooit belangrijk was',
            'Er ligt nu een beslissing waarvoor het nodig is, met een eigenaar',
            'Een afdeling vindt dat ze anders te weinig zichtbaar is',
            'Een ander cijfer verlaat het bord ervoor in de plaats',
            'Het cijfer is makkelijk uit het systeem te halen',
          ],
          answers: [
            'Er ligt nu een beslissing waarvoor het nodig is, met een eigenaar',
            'Een ander cijfer verlaat het bord ervoor in de plaats',
          ],
          why: 'Een cijfer komt terug met een beslissing, een eigenaar en een ruil. Herinnering, zichtbaarheid en gemak zijn de redenen waarom borden groeien.',
        },
      ],
      situation: {
        scene: 'Je bent adviseur bij een afdeling van een netbeheerder die een bord van 38 cijfers heeft geërfd van twee voorgangers. De afdelingschef wil er maximaal tien houden en vraagt jou het voorstel voor het managementteam voor te bereiden.',
        ask: 'Hoe pak je dat aan?',
        model: 'Ik begin met de vraag wie over het bord gaat en spreek een grens af. Dan loop ik elk cijfer langs met: wat deed iemand de vorige keer dat het rood werd? Ik praat vooraf apart met elke eigenaar en maak per cijfer duidelijk waar het blijft: stuurcijfer, rapport of weg. Verplichte cijfers blijven in het rapport met bron en definitie, informatiecijfers gaan een kwartaal naar het rapport. Pas dan leg ik het voorstel voor het managementteam.',
        rubric: [
          'Spreekt eerst af wie over het bord gaat en een grens op het aantal',
          'Gebruikt de vraag naar de vorige keer rood en praat vooraf apart met de eigenaars',
          'Verplaatst cijfers met een kwartaalproef naar het rapport in plaats van ze meteen te schrappen',
        ],
        pushback: {
          lines: [
            '“Waarom eerst een kwartaal in het rapport? Ik wil die cijfers nu weg hebben.”',
            '“Niet eerst langs alle eigenaars. Dat kost weken en iedereen verdedigt zijn eigen cijfer.”',
          ],
          model: '“Van het bord halen kan meteen. Alleen met meten stoppen we later: in het rapport merkt u of iemand het cijfer mist. De gesprekken kunnen kort zijn. Een eigenaar die het pas in het overleg hoort, gaat daar vechten en dan duurt het langer. In die gesprekken hoor ik ook wat verplicht is.”',
          rubric: [
            'Scheidt van het bord halen en stoppen met meten',
            'Legt uit wat een apart gesprek vooraf voorkomt',
            'Houdt vast aan het doel van een klein bord',
          ],
        },
      },
      sayIt: 'Leg een afdelingschef in 60 seconden uit waarom je eerst apart met elke eigenaar praat voordat je cijfers van een bord haalt.',
      terms: [
        { term: 'Schrapvraag', def: 'De vraag “toen dit cijfer de vorige keer rood werd, wat deed iemand toen?”' },
        { term: 'Kwartaalproef', def: 'Een verplaatst cijfer staat een tijd in het rapport, bijvoorbeeld een kwartaal; vraagt niemand ernaar, dan stopt het meten.' },
        { term: 'Bordbeheerder', def: 'Eén persoon die over het bord als geheel gaat en de grens op het aantal cijfers bewaakt.' },
      ],
    },
  ],
};

// eng.quality (NL): Kwaliteit: de basis: toleranties en meten, spreiding en procesgeschiktheid, SPC en regelkaarten, risico en beheersing (4 onderwerpen × 4 niveaus).
export default {
  lessons: [
    {
      id: "eng.quality.tolerance",
      gist: "Een tolerantie begrenst een maat tussen LSL en USL; nauwer kost geld, en een fout kost grofweg tien keer meer bij elke stap verder.",
      title: "Nominale maat, tolerantie en specgrenzen",
      pre: [
        {
          q: "Een as staat op tekening als Ø20 ±0,05 mm: 20 mm dik, en 0,05 mm meer of minder mag. Hij meet 20,06 mm. Wat is je oordeel?",
          options: [
            "Goed: hij zit er maar 0,06 mm naast",
            "Fout: hij is 0,01 mm dikker dan mag",
            "Goed: de tolerantie is in totaal 0,1 mm",
            "Fout: een as van 20 mm moet 20 mm zijn",
          ],
          answer: "Fout: hij is 0,01 mm dikker dan mag",
          why: "De grootste maat die nog mag, is 20,05 mm. Deze as is dikker, hoe klein het verschil ook is. Je keurt hem af, of vraagt de klant om toestemming. De 0,1 mm is de ruimte tussen de kleinste en grootste maat, niet wat je er aan één kant bij mag doen.",
        },
      ],
      parts: [
        {
          id: "nominal",
          title: "Nominale maat en tolerantie",
          model: { id: 'eng.quality.tolerance.nominal', after: 0 },
          teach: [
            "De nominale maat (nominal) is de doelwaarde van een maat op de tekening. Ø betekent diameter, dus Ø20 is iets ronds van 20 mm doorsnee.\n\nDe tolerantie is hoeveel een onderdeel mag afwijken en nog steeds werkt. Ø20 ±0,05 betekent een ondergrens (LSL, lower spec limit) van 19,95 en een bovengrens (USL, upper spec limit) van 20,05: een tolerantieveld van 0,10 mm. Spec is kort voor specificatie. De twee specgrenzen zijn de randen van wat de klant accepteert.",
          ],
          why: [
            "Een onderdeel is nooit precies de doelmaat, dus de tekening moet zeggen hoe ver het mag afwijken. Die grenzen maken van ongeveer goed een duidelijk ja of nee.",
          ],
          simpler: [
            "Denk aan de voordeur van je huis en het kozijn eromheen. De deur hoeft niet op de millimeter de maat van de opening te hebben. Ze moet er wel in passen en niet te los zitten. De randen van dat kozijn vormen de specgrenzen.",
          ],
          ask: ["r0", "c0"],
        },
        {
          id: "unequal",
          title: "Ongelijke toleranties",
          teach: [
            "Toleranties kunnen ongelijk zijn. Ø12 +0,018/0 loopt van 12,000 tot 12,018: het gat mag iets groter, nooit kleiner. Verspaners praten in micron (duizendsten van een millimeter), dus ze zeggen “nul tot plus achttien”.\n\nTer vergelijking: een mensenhaar is zo’n 70 micron dik. Een tolerantie van ±0,01 mm is een zevende haar naar elke kant.",
          ],
          why: [
            "Een as moet in een gat kunnen: is het gat te klein, dan past niets, is het iets te groot, dan werkt het vaak nog. De toegestane afwijking volgt dus wat de functie aankan, soms maar naar één kant.",
          ],
          simpler: [
            "Denk aan je schoenen. Iets te ruim loopt nog prima, maar te krap knelt en kun je niet dragen. Daarom mag de maat naar de ruime kant afwijken en liever niet naar de krappe kant. Zo werkt ook het gat met tolerantie naar de ruime kant.",
          ],
          ask: ["r1"],
        },
        {
          id: "general",
          title: "De algemene tolerantie",
          teach: [
            "Elke maat die telt voor passing of functie heeft een tolerantie. Maten zonder eigen tolerantie vallen onder de algemene tolerantie in de stempel (title block: het kader rechtsonder op de tekening), vaak ISO 2768-m: ±0,2 mm voor maten boven 6 tot en met 30 mm.\n\n“Er stond geen tolerantie op” klopt dus bijna nooit. Scherpe vraag: “Welke algemene tolerantie gebruikt deze tekening?”",
          ],
          why: [
            "Een tekening kan niet bij elke maat een eigen tolerantie noemen. Een standaardregel in de hoek vangt de rest op, zodat geen maat vrij blijft.",
          ],
          simpler: [
            "Denk aan de huisregels op de camping. Bij elke plek hangt geen apart bordje, maar de regels bij de ingang gelden overal waar niets anders staat. De algemene tolerantie in de hoek van de tekening werkt zo voor alle maten zonder eigen bordje.",
          ],
          ask: ["r2"],
        },
        {
          id: "cost",
          title: "Nauwer kost geld",
          teach: [
            "Nauwer kost geld. Een tolerantie halveren kan betekenen: een betere machine, langzamer verspanen, een extra slijpstap en meer meten.\n\nEen lagerzitting (de diameter waar een kogellager op zit) heeft misschien ±0,01 mm nodig; een gat in een afdekplaat kan prima met ±0,2. Ontwerp en productie botsen hier vaak over: de ontwerper zet er “voor de zekerheid” een decimaal bij, de productie betaalt hem. Een goede engineer vraagt wat de functie nodig heeft.",
          ],
          why: [
            "Een kleinere tolerantie vraagt een stabielere machine, rustiger werken en meer controle. Elk daarvan kost tijd of apparatuur, dus de prijs loopt op met de nauwkeurigheid.",
          ],
          simpler: [
            "Denk aan schilderijen ophangen. Wat scheef hangen valt nauwelijks op en gaat snel. Wil je ze perfect recht, dan pak je de waterpas, meet je ruim en hang je ze regelmatig opnieuw. Meer nauwkeurigheid kost zo steeds meer moeite.",
          ],
          ask: ["r3"],
        },
        {
          id: "outspec",
          title: "Buiten spec: wat nu?",
          teach: [
            "Een onderdeel buiten de grenzen is afwijkend (nonconforming): afkeuren, nabewerken, of zo gebruiken (“use as is”) met een schriftelijke deviatie, ook wel concessie, van de klant.\n\nDe kosten worden grofweg tien keer zo hoog bij elke stap verder, de “1-10-100-regel”: €1 bij de machine, €10 bij de assemblage, €100 bij de klant, en een terugroepactie (recall) kost nog veel meer. Vraag dus: “Waar zouden we dit vinden, en hoe snel?”",
          ],
          why: [
            "Elke volgende stap bouwt voort op het foute deel, en bij de klant komen sorteren, klachten en schade erbij. Daarom loont vroeg vinden zo sterk.",
          ],
          simpler: [
            "Denk aan de scheur in het ei die je al bij het breken ziet: weggooien kost bijna niets. Merk je de scheur pas als het beslag klaar is, dan is al het werk eromheen weg. Hoe later je de fout ziet, hoe meer er al op is gebouwd.",
          ],
          pictures: [
            {
              id: "eng.quality.tolerance.cost",
              alt: "Drie stappen: dezelfde fout kost €1 bij de machine, €10 bij de assemblage en €100 bij de klant.",
            },
          ],
          ask: ["r4"],
        },
        {
          id: "batch",
          title: "Voorbeeld: de partij bussen",
          example: {
            kind: "worked",
            text: "Een bus (een kort metalen buisje) heeft een boring, een nauwkeurig gat, van Ø12 +0,018/0, dus tussen 12,000 en 12,018 mm. In een serie van 500 meten 15 boringen 12,021: 3% buiten spec. Bij de machine gevonden kost dat 15 afgekeurde bussen, zo’n €67,50 aan materiaal en werk.\n\nDezelfde 15 bij de klant gevonden: die blokkeert de hele partij, een sorteerbedrijf controleert alle 500 stuks (€400), de klant rekent €250 klachtkosten en jij schrijft een 8D (een formeel probleemrapport voor de klant). Samen ruim €700: ongeveer tien keer zoveel, plus een deuk in je leveranciersrating (de score die de klant bijhoudt van jouw kwaliteit en levering).",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Hij is 20,06 op twintig plus-min vijf honderdste, dus hij zit erbuiten. Of we keuren hem af, of kwaliteit vraagt een deviatie aan bij de klant.”",
      recall: [
        {
          q: "Een serie assen is getekend als Ø20 ±0,05 mm. Alle assen meten tussen 20,02 en 20,04 mm en geen enkele meet 20,00. Een nieuwe collega wil de serie afkeuren. Wat is de juiste beslissing?",
          options: [
            "Goedkeuren: delen moeten tussen de specgrenzen liggen; nominaal is het streven, niet de eis",
            "Afkeuren: delen moeten op nominaal gemaakt zijn en de ± is er voor meetfout",
            "Afkeuren: een serie aan één kant van nominaal heeft die kant van het tolerantieveld opgebruikt",
            "Goedkeuren, maar met een schriftelijke afwijking van de klant, want nominaal is niet gehaald",
          ],
          answer: "Goedkeuren: delen moeten tussen de specgrenzen liggen; nominaal is het streven, niet de eis",
          hint: "Wat bepaalt of een deel conform is: nominaal halen, of binnen de grenzen liggen?",
          why: "De nominale maat is de streefmaat op de tekening; de specgrenzen zijn de randen van wat de klant accepteert. Delen tussen 19,95 en 20,05 zijn conform, waar in het tolerantieveld ze ook zitten. Een afwijking is er voor delen buiten de grenzen. Een serie aan één kant is een reden om naar centrering te kijken, niet om af te keuren.",
        },
        {
          q: "Een maat is 25 +0,05/−0,02 mm. Wat is de ondergrens van die maat?",
          options: ["24,98 mm", "25,02 mm", "24,95 mm", "25,05 mm"],
          answer: "24,98 mm",
          why: "De min-kant is 0,02, dus de ondergrens is 25 − 0,02 = 24,98 mm. De 25,05 mm is juist de bovengrens.",
        },
        {
          q: "Bij een boorgat op de tekening staat geen eigen tolerantie. Welke grens geldt dan voor die maat?",
          options: [
            "Er geldt geen grens, de maat is vrij",
            "De algemene tolerantie uit de hoek van de tekening",
            "De nauwste tolerantie die elders op de tekening staat",
            "Wat de machine van de dag toevallig haalt",
          ],
          answer: "De algemene tolerantie uit de hoek van de tekening",
          why: "Een maat zonder eigen tolerantie is niet vrij. In de hoek van de tekening staat een algemene tolerantie, vaak als norm, zoals ISO 2768-m. Die geldt voor elke maat waar niets bij staat, dus ook voor dit gat.",
        },
        {
          q: "Een ontwerper wil voor de zekerheid alle toleranties twee keer zo nauw maken. Waarom is dat meestal geen goed plan?",
          options: [
            "De tekeningsoftware laat zulke grenzen niet toe",
            "Klanten kijken niet naar toleranties op tekeningen",
            "Een nauwere tolerantie laat de delen meer verschillen",
            "Nauwere maten vragen meer bewerking, tijd en meetwerk",
          ],
          answer: "Nauwere maten vragen meer bewerking, tijd en meetwerk",
          why: "Een tolerantie hoort te volgen uit wat het deel moet doen. Past en werkt het al, dan maakt nauwer het product niet beter, wel duurder: langzamer bewerken, vaker meten en meer afkeur. Zet dus alleen de maten nauw waar het echt op aankomt.",
        },
        {
          q: "Een deel meet net buiten de grenzen op de tekening. Wat kun je met dat deel doen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Het deel afkeuren en weggooien",
            "Zelf de grens op de tekening ruimer maken",
            "Het deel nabewerken tot het weer past",
            "Het deel toch leveren zonder iets te zeggen",
            "Het zo gebruiken, als de klant dat schriftelijk goedkeurt",
          ],
          answers: [
            "Het deel afkeuren en weggooien",
            "Het deel nabewerken tot het weer past",
            "Het zo gebruiken, als de klant dat schriftelijk goedkeurt",
          ],
          why: "De grenzen zijn een afspraak met de klant. Je zorgt dus dat het deel er weer aan voldoet, je gooit het weg, of je vraagt de klant om toestemming (een deviatie). Zelf de tekening aanpassen of zwijgen breekt die afspraak.",
        },
        {
          q: "Een as is te dik gedraaid. Wat het kost om dat te herstellen, hangt af van waar iemand het ontdekt. Zet de plekken op volgorde, van goedkoop naar duur.",
          kind: "order",
          items: ["Bij de machine, direct na het draaien", "Bij de assemblage, als de as niet in het lager past", "Bij de klant, als het product al in gebruik is"],
          why: "Bij de machine gooi je één as weg. Bij het monteren staat de lijn stil en moet er iets uit elkaar. Bij de klant komen daar vervoer, monteurs en verloren vertrouwen bij. Als vuistregel kost iedere stap tien keer zoveel: 1, 10, 100.",
        },
      ],
      practice: [
        {
          q: "Op een tekening staat een maat van 20 ±0,05 mm. Een engineer gebruikt daarbij vier woorden. Wat betekent elk woord?",
          kind: "match",
          pairs: [
            ["Nominale maat", "De maat waar je op mikt: 20 mm"],
            ["Ondergrens (LSL)", "De kleinste maat die nog goed is: 19,95 mm"],
            ["Bovengrens (USL)", "De grootste maat die nog goed is: 20,05 mm"],
            ["Tolerantieveld", "De ruimte tussen de kleinste en grootste maat: 0,1 mm"],
          ],
          why: "Geen machine maakt ieder deel precies 20 mm. Daarom staat er een doel op de tekening met een ruimte eromheen. Een deel van 20,03 is dus gewoon goed. Hoe kleiner die ruimte, hoe duurder het maken en het meten.",
        },
      ],
      situation: {
        scene: "Je bent bij een verspaningsbedrijf (een bedrijf dat metalen onderdelen maakt door materiaal weg te snijden op draai- en freesmachines) na een klacht van de klant: 40 behuizingen met een boring 0,01 mm boven de bovengrens. De kwaliteitsmanager wil de interne tolerantie op alle boringen halveren, “voor de zekerheid”.",
        ask: "Wat vraag je voordat iedereen akkoord gaat met dat plan?",
        model: "Hoeveel stuks zaten erbuiten, hoe ver, en van welke machine en welke ploeg: is dit één oorzaak of een algemeen spreidingsprobleem? Alle boringen halveren maakt alles duurder voor één maat. En is die boring met deze tolerantie echt functioneel, of kunnen we de klant vragen of die ruimer mag?",
        rubric: [
          "Vraagt naar de feiten: hoeveel, hoe ver buiten spec, waar en wanneer",
          "Zet vraagtekens bij overal nauwer maken vanwege de kosten",
          "Vraagt of de tolerantie past bij de functie (en met de klant te bespreken is)",
        ],
      },
      sayIt: "Leg een nieuwe planner in 60 seconden uit wat nominale maat, tolerantie en specgrenzen zijn, en waarom buiten spec snel duur wordt.",
      terms: [
        {
          term: "Nominale maat",
          def: "De doelwaarde van een maat op de tekening.",
        },
        {
          term: "Tolerantie",
          def: "De toegestane afwijking van de nominale maat; de breedte tussen de specgrenzen.",
        },
        {
          term: "Specgrenzen",
          def: "Boven- en ondergrens van de specificatie (USL, LSL): de randen van wat goed is.",
        },
        {
          term: "Algemene tolerantie",
          def: "De tolerantie in de stempel die geldt voor elke maat zonder eigen tolerantie.",
        },
        {
          term: "Afwijkend",
          def: "Buiten de specgrenzen: afkeuren, nabewerken of vrijgeven met een deviatie.",
        },
        {
          term: "Deviatie",
          def: "Schriftelijk akkoord van de klant om afwijkende delen toch te gebruiken; ook concessie genoemd.",
        },
      ],
    },
    {
      id: "eng.quality.gauges",
      gist: "Kies het meetmiddel bij de tolerantie: de resolutie is hoogstens een tiende van het tolerantieveld, en kalibratie en temperatuur (20 °C) tellen mee.",
      title: "Meetmiddelen: schuifmaat, micrometer en kalibratie",
      pre: [
        {
          q: "Een as moet Ø10 ±0,01 mm zijn: tussen de kleinste en de grootste maat zit 0,02 mm ruimte. Jouw digitale schuifmaat (een meetlat met een schuivende bek) toont stappen van 0,01 mm. Is die goed genoeg?",
          options: [
            "Ja, een stap past binnen die ruimte",
            "Nee, een stap is al de helft van die ruimte",
            "Ja, als je drie keer meet en het gemiddelde neemt",
            "Nee, een schuifmaat is niet voor ronde delen",
          ],
          answer: "Nee, een stap is al de helft van die ruimte",
          why: "Vuistregel van tien: de kleinste stap is hooguit een tiende van de ruimte, hier 0,002 mm. Een schuifmaat met stappen van 0,01 mm kan het verschil tussen goed en fout niet zien. Drie keer meten maakt de stappen niet kleiner. Ronde delen meet je er gewoon mee, als er meer ruimte is.",
        },
      ],
      parts: [
        {
          id: "tools",
          title: "Schuifmaat en micrometer",
          teach: [
            "Elke maat op de tekening moet iemand kunnen meten, en het meetmiddel (gauge) kies je bij de tolerantie. De schuifmaat (caliper) is het zakmes van de werkplaats: twee bekken en een schuivende lat, voor buitenmaten, binnenmaten en diepte. Digitaal leest hij af op 0,01 mm.\n\nDe micrometer, in de werkplaats ook schroefmaat genoemd, klemt het deel tussen twee vlakjes met een fijne schroef en leest af op 0,001 mm. Hij meet over een klein bereik, bijvoorbeeld 25 tot 50 mm.",
          ],
          why: [
            "Elk meetmiddel meet op een andere manier en over een ander bereik. De juiste keuze hangt af van wat je meet en hoe klein het verschil is dat telt.",
          ],
          simpler: [
            "Denk aan de gereedschapskist thuis, met duimstok en rolmaat. Voor de plank pak je de duimstok, voor de hele kamer de rolmaat. Zo past elk meetmiddel bij het bereik en de nauwkeurigheid, en kies je het bij de klus.",
          ],
          ask: ["r0"],
        },
        {
          id: "holes",
          title: "Gaten en vormen meten",
          teach: [
            "Voor gaten gebruik je een boringmeter (bore gauge) die je eerst op nul zet in een instelring, of een vaste kaliber: een pen of ring die er wel of niet in past (go/no-go). Een kaliber zegt alleen goed of fout, geen getal, maar is snel en moeilijk verkeerd te gebruiken.\n\nVoor vormen en de plaats van gaten ten opzichte van elkaar gaat het deel naar de meetkamer, op een coördinatenmeetmachine (CMM): een taster die punten aftast en de vorm in 3D uitrekent.",
          ],
          why: [
            "Een gat meet je niet met gewone bekken, en een kaliber beantwoordt maar één vraag. Goed of fout is snel en moeilijk fout te doen; een getal of een vorm kost meer tijd en apparatuur.",
          ],
          simpler: [
            "Denk aan de blokkendoos van de peuter. Het blok past door het gat of past niet. Je weet niet hoeveel speling er is, maar je ziet meteen dat het klopt. Het go/no-go-kaliber werkt als zo’n gat.",
          ],
          ask: ["r1"],
        },
        {
          id: "rule",
          title: "Resolutie en de vuistregel",
          teach: [
            "Resolutie (resolution) is de kleinste stap die het meetmiddel kan tonen. Nauwkeurigheid (accuracy) is hoe dicht de uitlezing bij de echte waarde ligt. Een goedkope digitale schuifmaat toont 0,01 mm, maar kan er makkelijk 0,02 naast zitten, zeker als je hard knijpt.\n\nVuistregel van tien (rule of ten): de resolutie is hoogstens een tiende van het tolerantieveld. Bij een veld van 0,04 mm wil je dus 0,004 mm of fijner. Meer cijfers op het scherm zijn geen garantie voor een betere meting.",
          ],
          why: [
            "Het meetmiddel ziet alleen verschillen die groter uitvallen dan de eigen afleesstap. Is die stap grof ten opzichte van de tolerantie, dan zie je goed en fout niet meer uit elkaar.",
          ],
          simpler: [
            "Denk aan de weegschaal in de badkamer die alleen in kilo’s afleest. Het slokje water dat je drinkt, zie je op die schaal niet. Voor kleine verschillen heb je fijnere weegschalen nodig, en schermen met veel cijfers lossen dat niet op.",
          ],
          ask: ["r2"],
        },
        {
          id: "calibrate",
          title: "Kalibratie",
          teach: [
            "Kalibratie (calibration) is het meetmiddel vergelijken met een referentie waarvan de maat bekend is, zoals een eindmaat (gauge block: een stalen blokje met een heel precieze dikte), in een keten die terug te voeren is tot een nationale of internationale standaard. Elk meetmiddel heeft een nummer en een volgende kalibratiedatum.\n\nISO 9001 (paragraaf 7.1.5.2) eist ook dat je bij een afgekeurd meetmiddel nagaat of je eerdere goedkeuringen nog kunt vertrouwen. Dat laatste vergeten fabrieken vaak.",
          ],
          why: [
            "Een meetmiddel verschuift langzaam door slijtage en stoten, zonder dat het scherm dat toont. Alleen vergelijken met een bekende referentie laat zien hoe ver het ernaast zit.",
          ],
          simpler: [
            "Denk aan de keukenklok die langzaam voorloopt. Dat zie je pas als je de klok naast het tijdsein van de radio zet. Kalibreren is zo vergelijken met de bron waarvan je de juiste waarde kent, en dan noteren hoe ver het ernaast zat.",
          ],
          ask: ["r3", "c0"],
        },
        {
          id: "warm",
          title: "Temperatuur telt mee",
          teach: [
            "Temperatuur telt. Maten op tekening gelden bij 20 °C (ISO 1). Staal zet zo’n 0,0115 mm uit per meter lengte per graad. Een as van 100 mm die 10 graden te warm uit de machine komt, meet daardoor ruim 0,01 mm te groot. Bij een tolerantie van ±0,01 mm is dat het hele verschil.\n\nScherpe vraag aan de machine: “Meet je hem direct, nog warm, of na het afkoelen, en weet de meetkamer dat?”",
          ],
          why: [
            "Metaal zet uit als het warmer wordt. Een deel dat warm uit de machine komt, is dus echt iets groter dan bedoeld, ook als de meter in orde is.",
          ],
          simpler: [
            "Denk aan het brugdek met uitzetvoegen. In de zomerzon wordt de brug langer, daarom zitten er spleten in het wegdek. Metaal in het warme deel doet hetzelfde, en dus meet je pas als het deel is afgekoeld tot de referentietemperatuur.",
          ],
          ask: ["r4"],
        },
        {
          id: "bushing",
          title: "Voorbeeld: de bus op Ø30",
          example: {
            kind: "worked",
            text: "Een bus (een kort metalen buisje) heeft een buitendiameter van Ø30 ±0,015 mm: een tolerantieveld van 0,030 mm. Vuistregel van tien: je hebt een resolutie van 0,003 mm of fijner nodig. De schuifmaat (0,01 mm) valt af; een micrometer van 25 tot 50 mm (0,001 mm) past.\n\nDe operator meet direct uit de machine, terwijl het deel zo’n 8 graden warmer is dan 20 °C. Het deel meet daardoor ongeveer 0,0028 mm te groot: bijna een tiende van het tolerantieveld. Afspraak: het deel eerst laten afkoelen tot werkplaatstemperatuur, bijvoorbeeld tien minuten op een stalen plaat in de meetkamer, en dan meten.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Met een schuifmaat ga je geen plus-min vijftien micron meten. Pak de micrometer, en laat hem eerst even afkoelen.”",
      recall: [
        {
          q: "In de werkplaats moet een buitenmaat worden afgelezen tot op een duizendste millimeter. Welk meetmiddel hoort daarbij?",
          options: ["Een digitale schuifmaat", "Een go/no-go-kaliber", "Een micrometer", "Een coördinatenmeetmachine"],
          answer: "Een micrometer",
          why: "Een micrometer leest af op 0,001 mm. De schuifmaat leest op 0,01 mm, het kaliber geeft geen getal en de CMM is voor vorm en plaats.",
        },
        {
          q: "In een werkplaats liggen vier meetmiddelen. Wat krijg je te zien als je met elk ervan een deel controleert?",
          kind: "match",
          pairs: [
            ["Schuifmaat", "Een maat, tot op een honderdste millimeter"],
            ["Micrometer", "Een maat, tot op een duizendste millimeter"],
            ["Go/no-go-kaliber", "Of het past of niet, zonder getal"],
            ["Coördinatenmeetmachine", "Een berekende vorm, uit punten die ze aantikt"],
          ],
          why: "Je kiest het middel bij de vraag. Voor een grove maat is een schuifmaat snel genoeg, voor een fijne maat heb je een micrometer nodig. Een kaliber is het snelst, maar je ziet niet of je langzaam wegdrijft. De meetmachine is voor vorm en plaats.",
        },
        {
          q: "Een digitale meter toont vier cijfers achter de komma. Toch zit elke uitkomst er 0,02 mm naast. Hoe noem je zo’n meter?",
          options: [
            "Fijne resolutie, maar slechte nauwkeurigheid",
            "Grove resolutie, maar goede nauwkeurigheid",
            "Goede kalibratie, maar slechte herhaalbaarheid",
            "Een meetfout van de vuistregel van tien",
          ],
          answer: "Fijne resolutie, maar slechte nauwkeurigheid",
          why: "Resolutie is hoe fijn je kunt aflezen, nauwkeurigheid hoe dicht je bij de echte waarde zit. Veel cijfers ogen betrouwbaar, maar de meter kan evengoed scheef staan. Dat merk je pas als je een blokje meet waarvan je de maat kent.",
        },
        {
          q: "Bij de jaarlijkse kalibratie blijkt een boringmeter 0,008 mm verkeerd te meten. Wat eist ISO 9001 dan, naast het afstellen?",
          options: [
            "Een nieuwe sticker met de volgende kalibratiedatum is genoeg",
            "Nagaan of eerder goedgekeurde delen nog te vertrouwen zijn",
            "De meter afschrijven en een nieuwe kopen",
            "Niets, want kalibratie is in ISO 9001 vrijblijvend",
          ],
          answer: "Nagaan of eerder goedgekeurde delen nog te vertrouwen zijn",
          why: "Paragraaf 7.1.5.2 vraagt dat je beoordeelt of eerdere meetuitkomsten nog geldig zijn, en zo nodig actie neemt op die delen. Kalibreren gebeurt vaak met eindmaten: geslepen blokjes van een precies bekende maat. De Zweed C.E. Johansson slijpte zijn eerste set rond 1896 deels thuis af, op de naaimachine van zijn vrouw met een slijpschijf erop.",
        },
        {
          q: "Een stalen deel komt warm uit de machine en wordt direct gemeten. Wat gebeurt er met de uitkomst?",
          options: [
            "Het deel meet te klein, want warm staal krimpt",
            "Het deel meet naar verhouding juist, want de meter corrigeert",
            "De uitkomst blijft gelijk, want staal reageert niet op warmte",
            "Het deel meet te groot, want warm staal zet uit",
          ],
          answer: "Het deel meet te groot, want warm staal zet uit",
          why: "Staal zet uit bij warmte, dus een warm deel meet groter dan bij 20 °C. Laat het eerst afkoelen.",
        },
        {
          q: "De kleinste en de grootste maat die een as mag hebben, liggen 0,06 mm uit elkaar. Vuistregel: een meetmiddel leest af in stappen van hoogstens een tiende daarvan. Welk meetmiddel is fijn genoeg?",
          options: [
            "Een schuifmaat met afleesstap 0,05 mm",
            "Een micrometer met afleesstap 0,001 mm",
            "Een digitale schuifmaat met afleesstap 0,01 mm",
            "Een schuifmaat met afleesstap 0,02 mm",
          ],
          answer: "Een micrometer met afleesstap 0,001 mm",
          why: "Een tiende van 0,06 is 0,006 mm, en de micrometer leest veel fijner dan dat. Met stappen van 0,01 mm heeft de schuifmaat maar zes stappen tussen klein en groot. Vlak bij een grens weet je dan niet of de as goed of fout is.",
        },
      ],
      practice: [
        {
          q: "Een schuifmaat wordt gekalibreerd: je gaat na of hij nog goed meet. Wat hoort daarbij? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Een blokje meten waarvan de maat zeker is",
            "De operator stelt hem bij tot het op gevoel klopt",
            "De controlemaat is te herleiden tot een landelijke of internationale standaard",
            "Meten bij de aankoop is genoeg, daarna hoeft het niet meer",
          ],
          answers: [
            "Een blokje meten waarvan de maat zeker is",
            "De controlemaat is te herleiden tot een landelijke of internationale standaard",
          ],
          why: "Je ziet pas hoeveel je meter ernaast zit als je iets meet waarvan je de maat zeker weet. Die zekerheid komt van een keten: het blokje is zelf vergeleken met een beter exemplaar, tot aan de landelijke standaard. Meetmiddelen slijten, dus je herhaalt het. Bijstellen op gevoel maakt het juist onzekerder.",
        },
      ],
      situation: {
        scene: "Je doet als junior Lean-consultant een project bij een verspaningsbedrijf om wachttijd te verkorten. Operators wachten gemiddeld 40 minuten op de meetkamer voordat ze een nieuwe order mogen starten. De kwaliteitsmanager wil een tweede coördinatenmeetmachine kopen, van zo’n €150.000.",
        ask: "Wat vraag je voordat die investering doorgaat?",
        model: "Welke kenmerken moeten echt op de CMM, en welke kunnen aan de machine met een micrometer of kaliber? Wordt elk eerste stuk volledig gemeten, of alleen de kritische maten? Zijn de meetmiddelen aan de machine gekalibreerd en fijn genoeg volgens de vuistregel van tien? Als de helft van de metingen naar de machine kan, is de wachtrij misschien weg zonder tweede CMM.",
        rubric: [
          "Vraagt welke kenmerken echt een CMM nodig hebben",
          "Vraagt of meten aan de machine kan, met geschikte en gekalibreerde meetmiddelen",
          "Koppelt het aan de wachttijd in plaats van meteen een investering te kiezen",
        ],
      },
      sayIt: "Leg een nieuwe operator in 60 seconden uit hoe hij kiest tussen schuifmaat en micrometer, en waarom de temperatuur van het deel ertoe doet.",
      terms: [
        {
          term: "Schuifmaat",
          def: "Meetlat met een schuivende bek voor buiten-, binnen- en dieptematen; digitaal meestal op 0,01 mm.",
        },
        {
          term: "Micrometer",
          def: "Schroefmaat: klemt het deel met een fijne schroef en leest af op 0,001 mm, over een klein bereik.",
        },
        {
          term: "Resolutie",
          def: "De kleinste stap die een meetmiddel kan tonen; hoogstens een tiende van het tolerantieveld.",
        },
        {
          term: "Nauwkeurigheid",
          def: "Hoe dicht de uitlezing bij de echte waarde ligt.",
        },
        {
          term: "Kalibratie",
          def: "Een meetmiddel vergelijken met een bekende referentie, herleidbaar tot een nationale of internationale standaard.",
        },
        {
          term: "Vuistregel van tien",
          def: "Rule of ten: de resolutie van het meetmiddel is hoogstens een tiende van het tolerantieveld.",
        },
      ],
    },
    {
      id: "eng.quality.gdt",
      gist: "Een ±-maat zegt niet alles: GD&T begrenst vorm, richting en plaats vanaf referenties, en een positietolerantie op MMC geeft bonustolerantie.",
      title: "Vorm- en plaatstoleranties (GD&T)",
      pre: [
        {
          q: "Bij een gat staat op tekening een kadertje met het positiesymbool, “Ø0,1” en de letters A, B en C. Wat betekent dat ruwweg?",
          hint: 'Het kleine vakje hoort bij het gat. Welke soort eis kan het woord positie zijn, en wat doet de letter Ø ervoor?',
          options: [
            "Het gat mag 0,1 mm groter zijn dan de tekening zegt",
            "Het gat mag in de diepte 0,1 mm afwijken van de tekening",
            "Het hart van het gat ligt binnen Ø0,1 van de ideale plek",
            "Het gat mag tot 0,1 mm van rond afwijken",
          ],
          answer: "Het hart van het gat ligt binnen Ø0,1 van de ideale plek",
          why: "Een positietolerantie gaat over de plaats van het hart van het gat, gemeten vanaf referentievlakken A, B en C. De maat van het gat zelf staat er los van.",
        },
      ],
      parts: [
        {
          id: "beyond",
          title: "Waarom ± niet genoeg is",
          teach: [
            "Een ±-maat zegt niet alles. Een as kan overal Ø20,00 meten en toch krom zijn; een gat kan de goede maat hebben en op de verkeerde plek zitten. Daarom is er GD&T (geometric dimensioning and tolerancing, vorm- en plaatstoleranties): symbolen voor vorm (vlakheid, rondheid), richting (haaksheid, evenwijdigheid) en plaats (positie).\n\nEr zijn twee normenfamilies: ASME Y14.5 (editie 2018) in Amerika, en ISO 1101 met de ISO GPS-normen in Europa. Ze lijken op elkaar, maar verschillen in details.",
          ],
          why: [
            "Een maat zegt alleen iets over de doorsnede of lengte, niet over de vorm of de plek. Een as kan overal even dik blijven en toch krom lopen, dus voor vorm en plaats heb je eigen regels nodig.",
          ],
          simpler: [
            "Denk aan de plank uit de bouwmarkt die overal gelijk dik is maar krom ligt. Met alleen de dikte keur je de plank niet af, terwijl ze als vloerplank onbruikbaar is. Daarom meet je ook of het hout recht ligt.",
          ],
          ask: ["r0"],
        },
        {
          id: "frame",
          title: "Tolerantiekader en referenties",
          teach: [
            "Elk geometrisch kenmerk staat in een tolerantiekader (feature control frame): een rijtje vakjes met het symbool, de tolerantiewaarde en de referenties. Een referentievlak (datum) is een vlak of as waar je vanaf meet, met een letter: A, B, C.\n\nDe volgorde telt: het deel ligt eerst met drie punten op A, dan met twee punten tegen B, dan met één tegen C. Zo leggen ontwerper, verspaner en meetkamer het deel op dezelfde manier neer. Andere volgorde, andere uitkomst.",
          ],
          why: [
            "Een deel heeft geen vaste plek om vanaf te meten, tenzij de tekening die aanwijst. Door de volgorde van de referenties vast te leggen, leggen alle partijen het deel hetzelfde neer en komen ze tot dezelfde uitslag.",
          ],
          simpler: [
            "Denk aan het leggen van de tegelvloer. Je schuift de tegels tegen de achterwand en daarna tegen de zijwand. Begin je bij de andere wand, dan komt elke tegel ergens anders te liggen. Referenties werken zo: de volgorde bepaalt hoe het deel ligt.",
          ],
          ask: ["r1", "c0"],
        },
        {
          id: "flatpos",
          title: "Vlakheid en positie",
          teach: [
            "Vlakheid (flatness) zegt hoeveel een vlak mag golven: alle punten liggen tussen twee evenwijdige vlakken op bijvoorbeeld 0,05 mm afstand. Er hoort geen referentie bij.\n\nPositietolerantie (position) is in de praktijk de belangrijkste: het hart van een gat ligt binnen een cilindertje rond de ideale plek. Met ±0,1 in X en Y krijg je een vierkant van 0,2 × 0,2 mm. Een rond veld van Ø0,28 past om dat vierkant en geeft zo’n 57% meer ruimte voor dezelfde functie.",
          ],
          why: [
            "Vlakheid beperkt hoe het oppervlak zelf golft, los van waar het staat. Positie beperkt waar het hart van een gat zit; een rond veld past beter bij hoe een bout of pen erin gaat dan een vierkant.",
          ],
          simpler: [
            "Denk aan de tafel waarop je het bord zet. De tafel moet vlak liggen, anders wiebelt het bord. Maar waar het gat voor de parasol zit, is weer iets anders: dat gat moet op de plek zitten waar de parasol past.",
          ],
          ask: ["r2", "c1"],
        },
        {
          id: "mmc",
          title: "MMC en bonustolerantie",
          teach: [
            "MMC (maximum material condition, maximale materiaalconditie) is de maat waarbij er het meeste materiaal is: het kleinste gat of de dikste as. Staat er een omcirkelde M achter de positietolerantie, dan krijg je bonustolerantie: hoe verder het gat van MMC af zit, hoe meer het mag verschuiven, want de bout past er dan nog steeds door.\n\nVoorbeeld: gat Ø10,0 tot 10,2 mm met positie Ø0,1 op MMC. Meet het gat 10,15 mm, dan mag de positie Ø0,25 afwijken.",
          ],
          why: [
            "Een gat dat groter is dan het kleinste toegestane gat geeft een bout meer ruimte om te schuiven. Die extra ruimte mag je daarom aan de positie geven zonder dat de bout vastloopt.",
          ],
          simpler: [
            "Denk aan de brievenbus die ruimer is dan de brief. Hoe groter de sleuf, hoe slordiger je de envelop erin kunt steken. Zo geeft het grotere gat meer ruimte voor de positie die wat afwijkt, en toch past de bout.",
          ],
          ask: ["r3"],
        },
        {
          id: "norms",
          title: "ASME of ISO: welke norm?",
          teach: [
            "Waar experts over discussiëren: ASME gaat standaard uit van de envelopregel (Rule #1): op MMC moet de vorm perfect zijn. ISO 8015 gaat uit van onafhankelijkheid: maat en vorm worden los gecontroleerd, tenzij de tekening de envelop expliciet vraagt. Een Europese tekening met Amerikaanse ogen lezen, of omgekeerd, geeft discussies over afkeur.\n\nScherpe vraag: “Volgens welke norm is deze tekening gemaakt, en meet de meetkamer daar ook naar?”",
          ],
          why: [
            "Beide normen willen hetzelfde bereiken, maar verschillen in de standaardaanname over maat en vorm. Wie niet weet welke norm geldt, meet hetzelfde deel op een andere manier en komt tot een andere uitslag.",
          ],
          simpler: [
            "Denk aan de datum met schuine strepen. In Amerika staat de maand voor de dag, in Europa andersom. Dezelfde schrijfwijze krijgt andere betekenis, dus je moet weten welke norm de schrijver gebruikte.",
          ],
          ask: ["r4"],
        },
        {
          id: "plate",
          title: "Voorbeeld: de afdekplaat",
          example: {
            kind: "faded",
            text: "Een afdekplaat heeft vier gaten van Ø8,0 tot 8,2 mm, met positie Ø0,2 op MMC ten opzichte van A, B en C. De CMM meet bij gat 3 een diameter van 8,15 mm en een positieafwijking van Ø0,30: het hart zit 0,09 mm te ver in X en 0,12 mm te ver in Y, en de CMM rekent die twee zelf om naar één getal.\n\nZonder bonus is dat afkeur, want 0,30 is meer dan 0,2.",
            ask: "Hoeveel positietolerantie heeft gat 3 met de bonus van MMC, en is het deel goed?",
            reveal: "MMC van het gat is het kleinste gat: 8,0 mm. Het gat meet 8,15 mm, dus 0,15 mm bonus. Toegestaan: Ø0,2 + 0,15 = Ø0,35. Gemeten 0,30: goed, met 0,05 mm marge.\n\nDe bonus is geen gratis geld: het gat zit flink verschoven, vooral in Y. Afspraak met de productie: goedkeuren, en de nulpunt-offset van het boorprogramma in Y corrigeren voordat het volgende gat kleiner uitvalt en de bonus verdwijnt.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Positie nul komma twee op MMC, en dat gat zit op 8,15: dan heb je vijftien honderdste bonus. Hij is goed, maar zet de offset in Y wel terug.”",
      recall: [
        {
          q: "Een gat heeft precies de goede diameter, maar het hart zit 0,3 mm naast de plek op de tekening. Welke tolerantie vangt zo’n fout op?",
          options: [
            "De ±-tolerantie op de diameter van het gat",
            "Een positietolerantie ten opzichte van de referenties",
            "De vlakheid van het oppervlak eromheen",
            "De algemene tolerantie in het titelblok van de tekening",
          ],
          answer: "Een positietolerantie ten opzichte van de referenties",
          why: "Een ±-maat zegt niets over de plek. Een positietolerantie begrenst waar het hart van het gat zit, gemeten vanaf de referenties.",
        },
        {
          q: "Op een tekening staat hoe ver een gat van zijn ideale plek mag zitten, gemeten vanaf drie vlakken: eerst A, dan B, dan C. Waarom staat die volgorde vast?",
          options: [
            "Het deel rust bij het meten eerst op A, dan op B en dan op C",
            "A is het duurste vlak om te maken en C het goedkoopste",
            "Het is alfabetisch, dus de volgorde maakt voor het meten niets uit",
            "De verspaner moet de vlakken in die volgorde frezen",
          ],
          answer: "Het deel rust bij het meten eerst op A, dan op B en dan op C",
          why: "De volgorde bepaalt hoe het deel bij het meten wordt uitgelijnd. Een andere volgorde kan een andere uitkomst geven.",
        },
        {
          q: "Op de tekening van een deksel staat dat het bovenvlak een vlakheid van 0,05 mm moet hebben. Wat betekent dat?",
          hint: 'Stel je het oppervlak sterk vergroot voor, met bulten en kuilen. Wat wil je daaraan begrenzen, zonder naar een ander vlak te kijken?',
          options: [
            "Het deksel mag daar 0,05 mm dunner zijn dan de opgegeven maat",
            "Het vlak mag 0,05 mm scheef staan ten opzichte van de zijkant",
            "Het vlak moet net zo glad aanvoelen als een vlak dat is geslepen",
            "Bulten en kuilen passen samen tussen twee platen, 0,05 mm uit elkaar",
          ],
          answer: "Bulten en kuilen passen samen tussen twee platen, 0,05 mm uit elkaar",
          why: "Zie die platen als recht glas, met het vlak ertussen. Het vlak mag als geheel best scheef staan: dat regel je met een andere eis, die een referentie nodig heeft, zoals de zijkant. Dikte en gladheid staan ook apart op de tekening.",
        },
        {
          q: "Een gat mag 12,0 tot 12,3 mm zijn. Op zijn kleinst mag het hart Ø0,1 afwijken. Is het gat groter, dan heeft de bout meer ruimte en komt dat verschil erbij. Dit gat is 12,2 mm. Hoeveel mag het hart afwijken?",
          options: [
            "Ø0,1, want de waarde op de tekening blijft gelden",
            "Ø0,2, want het verschil komt in plaats van de 0,1",
            "Ø0,3, want het gat is 0,2 mm groter dan het kleinste",
            "Ø0,4, want het grootste verschil van 0,3 komt erbij",
          ],
          answer: "Ø0,3, want het gat is 0,2 mm groter dan het kleinste",
          why: "Een gat van 12,2 is 0,2 groter dan het kleinste gat van 12,0. Die 0,2 komt boven op de 0,1. Zo keur je geen delen af die gewoon passen. Dat extra heet de bonus, en het kleinste gat heet MMC: daar zit het meeste materiaal omheen.",
        },
        {
          q: "Een Amerikaanse klant keurt assen af die jullie eigen meetkamer goedkeurt. De tekening is dezelfde en de dikte klopt overal. Wel zijn de assen een beetje krom. Hoe kan dat verschil ontstaan?",
          options: [
            "De Amerikaanse norm kent geen referentievlakken en de onze wel",
            "De Amerikaanse norm rekent de vorm mee bij de maat, de onze niet",
            "De Amerikaanse norm werkt zonder ±-maten en de onze met ±-maten",
            "De Amerikaanse norm heeft een ander symbool voor vlakheid dan de onze",
          ],
          answer: "De Amerikaanse norm rekent de vorm mee bij de maat, de onze niet",
          why: "Volgens ASME, de Amerikaanse norm, moet een as op zijn dikst ook recht zijn, zodat hij zeker past (de envelopregel). Volgens ISO 8015 zijn maat en vorm twee losse eisen. Spreek dus vooraf af welke norm geldt, dan krijg je deze ruzie niet.",
        },
        {
          q: "Het hart van een gat mag Ø0,2 afwijken als het gat op zijn kleinst is: 8,0 mm. Is het gat groter, dan mag dat verschil erbij. Dit gat meet 8,05 mm en het hart wijkt Ø0,22 af. Is het deel goed?",
          options: [
            "Goed: er mag 0,05 bij, dus Ø0,25 is toegestaan",
            "Afkeur: 0,22 is meer dan de 0,2 op de tekening",
            "Afkeur: het gat is groter dan 8,0 mm",
            "Goed: een afwijking telt pas vanaf Ø0,5",
          ],
          answer: "Goed: er mag 0,05 bij, dus Ø0,25 is toegestaan",
          why: "In een groter gat heeft de bout meer ruimte, dus het gat mag dan iets verder van zijn plek zitten. De extra ruimte heet de bonus. Op tekening zie je dat aan de letter M (MMC): de tolerantie geldt bij het gat met het meeste materiaal eromheen.",
        },
      ],
      practice: [
        {
          q: "Je gaat een blok meten. Het moet bij iedereen op dezelfde manier liggen, anders krijgt ieder een andere uitkomst. In welke volgorde leg je het blok neer?",
          kind: "order",
          items: [
            "Leg het blok op tafel, zodat het op drie punten rust",
            "Schuif het liggende blok met twee punten tegen een lat",
            "Schuif het langs die lat tot één punt een aanslag raakt",
          ],
          why: "Op drie punten wiebelt het blok niet meer. De lat zorgt dat het niet kan draaien, en de aanslag dat het niet meer kan schuiven. Andersom raakt het blok bij de volgende stap weer los. Op de tekening heten deze vlakken A, B en C.",
        },
        {
          q: "Op een technische tekening staan eisen aan vorm en plaats. Wat betekent elk van deze begrippen daarbij?",
          kind: "match",
          pairs: [
            ["Vlakheid", "Hoeveel een vlak mag golven"],
            ["Positietolerantie", "Waar het hart van een gat zit, binnen een cilindertje"],
            ["Referentievlak", "Het vlak of de as waar de meting vanaf start"],
            ["Tolerantiekader", "De vakjes met symbool, waarde en referenties"],
          ],
          why: "Vlakheid gaat over de vorm van één vlak: dat heeft geen startpunt nodig. Een plek wel, want “op de goede plek” is altijd ten opzichte van iets: het referentievlak. In het kader staat alles bij elkaar, zodat iedereen het deel op dezelfde manier meet.",
        },
      ],
      situation: {
        scene: "Je doet een Lean-project bij een plaatwerker die frames last en daarna freest. De meetkamer keurt 1 op de 8 frames af op de positie van de montagegaten; de productie zegt dat de bouten “gewoon passen” bij de klant. De tekening komt van een Amerikaanse klant.",
        ask: "Wat vraag je?",
        model: "Volgens welke norm is de tekening gemaakt, ASME Y14.5 of ISO, en staat er MMC achter de positietolerantie? Rekent de meetkamer die bonustolerantie mee? En hoe wordt het frame bij het meten uitgelijnd op A, B en C: is dat hetzelfde als in de opspanning bij het frezen? Als de bonus niet wordt meegerekend, keuren we misschien goede frames af.",
        rubric: [
          "Vraagt naar de norm (ASME of ISO) en of er MMC op staat",
          "Vraagt of de meetkamer de bonustolerantie meerekent",
          "Vraagt naar de uitlijning op de referentievlakken bij meten en maken",
        ],
      },
      sayIt: "Leg een inkoper in 60 seconden uit wat een positietolerantie op MMC is, en waarom die goedkoper kan zijn dan ±-maten.",
      terms: [
        {
          term: "GD&T",
          def: "Geometric dimensioning and tolerancing: symbolen voor vorm, richting en plaats op een tekening.",
        },
        {
          term: "Tolerantiekader",
          def: "Het rijtje vakjes met symbool, tolerantiewaarde en referenties van een geometrisch kenmerk.",
        },
        {
          term: "Referentievlak",
          def: "Datum: een vlak of as met een letter (A, B, C) waar je vanaf meet, in vaste volgorde.",
        },
        {
          term: "Vlakheid",
          def: "Alle punten van een vlak liggen tussen twee evenwijdige vlakken op de tolerantieafstand.",
        },
        {
          term: "Positietolerantie",
          def: "Het hart van een gat of pen ligt binnen een cilindertje rond de ideale plek.",
        },
        {
          term: "MMC",
          def: "Maximum material condition: kleinste gat of dikste as; op MMC geeft afwijking van die maat bonustolerantie.",
        },
      ],
    },
    {
      id: "eng.quality.stackup",
      gist: "Worst case telt toleranties op, RSS de wortel uit de som van de kwadraten; RSS past bij gecentreerde, stabiele processen met bewaakte Cpk.",
      title: "Tolerantiestapeling: worst case en RSS",
      pre: [
        {
          q: "Vier ringen van elk 10 ±0,1 mm dik liggen gestapeld op een as. Wat is in het slechtste geval de afwijking van de totale lengte van 40 mm?",
          options: ["±0,4 mm", "±0,1 mm", "±0,2 mm", "±0,04 mm"],
          answer: "±0,4 mm",
          why: "In het slechtste geval zitten alle vier tegelijk op dezelfde grens: 4 × 0,1 = ±0,4 mm.",
        },
      ],
      parts: [
        {
          id: "chain",
          title: "Maatketen en sluitmaat",
          teach: [
            "Een tolerantiestapeling (tolerance stack-up) rekent uit wat de toleranties van losse delen samen doen in een samenstelling. Je volgt een maatketen (dimension chain): een rij maten van het ene vlak naar het andere, rond de spleet of overlap die je wilt weten.\n\nDie spleet of overlap heet de sluitmaat (closing dimension): de speling tussen een lager en een borgring, de spleet tussen een deur en het frame. Die maat staat vaak op geen enkele tekening, maar daar merkt de klant het.",
          ],
          why: [
            "Losse delen hebben elk een eigen spreiding, maar de klant merkt de spleet die daaruit ontstaat. Die spleet is de optelling van maten uit verschillende tekeningen, dus je moet de hele keten volgen.",
          ],
          simpler: [
            "Denk aan de keukenkastjes onder het aanrecht. Elk kastje wijkt iets af in hoogte, en de ruimte tussen kastje en blad is de optelling van alle kleine afwijkingen onderweg. Wie die spleet wil voorspellen, telt alle maten in de rij mee.",
          ],
          ask: ["r0"],
        },
        {
          id: "worst",
          title: "Worst case: alles tegelijk slecht",
          teach: [
            "De worst case-methode telt alle toleranties gewoon op: elk deel tegelijk op zijn slechtste grens. Vier delen van ±0,1 mm geven ±0,4 mm. Dat is zeker: als elk deel binnen spec is, past de samenstelling altijd.\n\nHet nadeel: bij veel delen worden de toleranties per deel onbetaalbaar nauw, omdat je een kans van bijna nul afdekt. Dat alle delen tegelijk op hun bovengrens zitten, gebeurt bij gecentreerde processen vrijwel nooit.",
          ],
          why: [
            "Als alle delen tegelijk op hun slechtste grens zitten, is de uitkomst het slechtst mogelijke. Wie daarop rekent, weet zeker dat het past, maar betaalt voor een toeval dat bijna nooit gebeurt.",
          ],
          simpler: [
            "Denk aan de reistijd naar het vliegveld. Je rekent op alle files tegelijk, plus lange rijen bij de balie en de gemiste bus, en vertrekt veel vroeger. Je bent altijd op tijd, maar je betaalt met veel wachttijd. Worst case werkt zo.",
          ],
          ask: ["r1"],
        },
        {
          id: "rss",
          title: "RSS: de statistische methode",
          model: { id: 'eng.quality.stackup.rss', after: 0 },
          teach: [
            "De statistische methode, RSS (root sum of squares, de wortel uit de som van de kwadraten), telt spreidingen op zoals kansen dat doen: vier delen van ±0,1 mm geven samen ±0,2 mm. Half zo breed als worst case.\n\nDe aannames: elk deel komt uit een gecentreerd, stabiel proces met een normale verdeling, en elke tolerantie is ±3σ. Dan valt zo’n 99,7% van de samenstellingen binnen ±0,2. Met tien delen van ±0,1 wint RSS nog meer: ±0,32 tegen ±1,0.",
          ],
          why: [
            "Afwijkingen van losse delen heffen elkaar vaak deels op: het ene deel is te groot, het andere te klein. Daardoor valt de som van veel delen meestal smaller uit dan het optellen van de grenzen.",
          ],
          simpler: [
            "Denk aan het opstapelen van boeken op de plank. Sommige boeken meten wat meer in dikte, andere wat minder. Meestal compenseert dat, dus de hele stapel wijkt veel minder af dan wanneer alle boeken tegelijk te dik uitvallen.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "bender",
          title: "Correctiefactor 1,5",
          teach: [
            "Waar experts over discussiëren: echte processen zitten zelden precies in het midden. Daarom vermenigvuldigen veel engineers de RSS-uitkomst met een correctiefactor, vaak 1,5. Die wordt vaak toegeschreven aan Arthur Bender, in de jaren zestig, die zuivere RSS in de praktijk te optimistisch vond: een ervaringsfactor, niet afgeleid uit de theorie. Vier delen geven dan ±0,3: tussen RSS en worst case in.\n\nVuistregel, geen wet: worst case bij weinig delen of bij veiligheid; RSS alleen als je de procesgeschiktheid van de leveranciers kent en bewaakt.",
          ],
          why: [
            "De berekening veronderstelt dat elk proces precies in het midden zit, en dat is zelden zo. De factor is een ervaringsregel die dat verschil afdekt zonder het uit te rekenen.",
          ],
          simpler: [
            "Denk aan de weersverwachting die zonnig zegt, terwijl jij toch de extra jas meeneemt. De verwachting klopt meestal, maar ze gaat uit van gemiddelden. Die factor is de extra jas: de ruwe veiligheidsmarge omdat de werkelijkheid rommeliger is.",
          ],
          ask: ["r3"],
        },
        {
          id: "traps",
          title: "Valkuilen in een stapeling",
          teach: [
            "Typische fouten: een maat in de keten vergeten, zoals de dikte van een pakking (gasket) of de speling in een lager; met de verkeerde richting rekenen (een maat die de spleet groter maakt telt plus, eentje die hem kleiner maakt telt min); en RSS rekenen met delen van een leverancier die structureel tegen de bovengrens zit.\n\nScherpe vraag aan de ontwerper: “Is deze stapeling worst case of RSS, en met welke Cpk heb je gerekend?”",
          ],
          why: [
            "Een stapeling is zo goed als de lijst van maten die erin zit. Mist er een maat, staat een teken verkeerd of klopt de aanname over het proces niet, dan lijkt de uitkomst betrouwbaar terwijl dat niet zo is.",
          ],
          simpler: [
            "Denk aan het kasboek van het huishouden. Vergeet je de abonnementen, zet je de uitgave bij de inkomsten of schat je de boodschappen te laag, dan klopt het eindbedrag niet, hoe netjes je ook optelt.",
          ],
          ask: ["r4"],
        },
        {
          id: "motor",
          title: "Voorbeeld: het motorhuis",
          example: {
            kind: "faded",
            text: "Een elektromotor: in een huis van 60,0 ±0,10 mm diep zitten een lager van 20,0 ±0,05, een afstandsbus van 25,0 ±0,05 en een tweede lager van 14,5 ±0,05 mm. De sluitmaat is de axiale speling, 0,5 mm nominaal. De ontwerper eist minstens 0,2 mm speling, anders loopt het lager warm.\n\nMet deze toleranties geeft worst case een speling tussen 0,25 en 0,75 mm: altijd minstens 0,2, dus veilig.",
            ask: "De inkoper wil het huis ruimer maken, ±0,20 mm, want dat scheelt €1,10 per stuk. De ontwerper rekent: worst case geeft minimaal 0,15 mm speling, RSS zo’n 0,28 mm en RSS met factor 1,5 zo’n 0,17 mm. Welke methode haalt de eis van 0,2 mm, en wat vraag je dan?",
            reveal: "Alleen zuivere RSS haalt de 0,2 mm; worst case en RSS met factor 1,5 zijn te krap. Dat klopt alleen met een bewezen gecentreerd huis. Vraag de huisleverancier dus eerst om een Cpk van minstens 1,33 op die diepte, en weeg €1,10 af tegen het risico van warmlopers.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Worst case kom je op vijftien honderdste speling, dat is te krap. Met RSS gaat het, maar alleen als die huizen echt in het midden zitten. Laat de Cpk zien.”",
      recall: [
        {
          q: "Onderdelen zitten achter elkaar in een behuizing. Tussen een lager en een borgring blijft speling over die op geen tekening staat, maar die de klant wel merkt. Hoe heet die maat?",
          options: ["De nominale maat", "De algemene tolerantie", "De sluitmaat", "De referentiemaat"],
          answer: "De sluitmaat",
          why: "De sluitmaat is de spleet of overlap aan het eind van de maatketen. De losse maten staan op de tekeningen, de sluitmaat zelf meestal niet.",
        },
        {
          q: "Veel onderdelen zitten achter elkaar en samen bepalen hun maten de speling. De ontwerper rekent worst case: alsof elke maat tegelijk op de slechtste grens zit. Wat betekent dat voor de toleranties van de onderdelen?",
          options: [
            "Ze mogen ruimer, want worst case is statistisch gunstig",
            "Ze worden nauw en duur, om een zeldzaam geval af te dekken",
            "Ze veranderen niet, want de methode kijkt naar de sluitmaat",
            "Ze vervallen, want de sluitmaat wordt apart gekeurd",
          ],
          answer: "Ze worden nauw en duur, om een zeldzaam geval af te dekken",
          why: "Worst case telt alle toleranties op, dus bij veel delen moet elk deel nauw zijn. Dat dekt een kans af die bij gecentreerde processen bijna nul is. Tien keer “ach, een tiende” is ook gewoon een hele millimeter.",
        },
        {
          q: "Je stapelt tien delen van ±0,1 mm. Statistisch gerekend (RSS) komt de stapel op ±0,32 mm. De processen liggen in het midden, en elke tolerantie is ±3σ. Een collega zegt: “Dan valt geen enkele stapel daarbuiten.” Klopt dat?",
          options: [
            "Ja, want de delen liggen binnen hun eigen tolerantie",
            "Ja, want in stabiele processen heffen afwijkingen elkaar op",
            "Nee, een paar stapels op de duizend vallen er nog buiten",
            "Nee, ongeveer één op de drie stapels valt er nog buiten",
          ],
          answer: "Nee, een paar stapels op de duizend vallen er nog buiten",
          why: "RSS geeft een kans, geen garantie. Ook de uitkomst is drie standaardafwijkingen breed, dus zo’n 99,7% van de stapels valt erbinnen. Alleen worst case, hier ±1,0 mm, sluit alles uit zolang elk deel goed is. Spreek dus af of een paar op de duizend mag, zeker als het om veiligheid gaat.",
        },
        {
          q: "Je stapelt vier platen. In het slechtste geval wijkt de stapel 0,8 mm af. Reken je erop dat afwijkingen elkaar opheffen, dan is het 0,4 mm. Dat is wat te gunstig, dus je neemt die 0,4 keer 1,5. Waar kom je uit?",
          options: [
            "Tussen de 0,4 en de 0,8, als voorzichtige middenweg",
            "Onder de 0,4, omdat je de afwijkingen hebt verrekend",
            "Boven het slechtste geval van 0,8, voor extra zekerheid",
            "Op de 0,8, gelijk aan het slechtste geval",
          ],
          answer: "Tussen de 0,4 en de 0,8, als voorzichtige middenweg",
          why: "0,4 keer 1,5 is 0,6. Zo houd je er rekening mee dat platen vaak net iets te dik of te dun uitvallen. Je hoeft ze niet zo duur en nauw te maken als het slechtste geval vraagt. Rekenen met opheffen heet RSS, het slechtste geval heet worst case.",
        },
        {
          q: "Je telt de maten van onderdelen achter elkaar op om te zien hoeveel speling er overblijft. Welke van deze dingen zijn fouten? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Een maat vergeten, zoals de dikte van een pakking",
            "Van het slechtste geval uitgaan als het om veiligheid gaat",
            "Een maat optellen die je eraf had moeten halen",
            "De leverancier vragen hoeveel zijn maten spreiden",
            "Erop rekenen dat afwijkingen elkaar opheffen, terwijl de delen meestal te groot zijn",
            "De speling in een lager niet meetellen",
          ],
          answers: [
            "Een maat vergeten, zoals de dikte van een pakking",
            "Een maat optellen die je eraf had moeten halen",
            "Erop rekenen dat afwijkingen elkaar opheffen, terwijl de delen meestal te groot zijn",
            "De speling in een lager niet meetellen",
          ],
          why: "Eén vergeten of omgedraaide maat maakt de hele uitkomst fout. En zijn de delen meestal te groot, dan heffen de afwijkingen elkaar niet op, maar tellen ze op. Voorzichtig rekenen bij veiligheid en cijfers opvragen zijn juist goede gewoonten.",
        },
        {
          q: "In een motorbehuizing moet minstens 0,2 mm speling overblijven. In het slechtste geval blijft er 0,05 mm over. Reken je erop dat afwijkingen elkaar deels opheffen, dan is het 0,19 mm. Wat zeg je over dit ontwerp?",
          options: [
            "Goed: 0,19 mm speling ligt dicht genoeg bij de eis",
            "Goed: het slechtste geval komt in het echt niet voor",
            "Goed: met een veiligheidsfactor houd je wel genoeg speling over",
            "Niet goed: met geen van beide methodes haal je 0,2 mm",
          ],
          answer: "Niet goed: met geen van beide methodes haal je 0,2 mm",
          why: "Zelfs de gunstige manier van rekenen komt te laag uit. Een veiligheidsfactor maakt de afwijking groter, dus dan blijft er nog minder speling over. De behuizing moet nauwer worden gemaakt, of de eis moet met de klant worden besproken.",
        },
      ],
      practice: [
        {
          q: "Een paar onderdelen zitten achter elkaar in een behuizing. Je rekent uit hoeveel speling er overblijft. Wat betekent elk van deze begrippen?",
          kind: "match",
          pairs: [
            ["Maatketen", "De rij maten die samen de speling bepalen"],
            ["Sluitmaat", "De speling die aan het eind overblijft"],
            ["Worst case", "Rekenen alsof alle maten tegelijk op hun slechtst zijn"],
            ["RSS", "Rekenen met de kans dat afwijkingen elkaar opheffen"],
          ],
          why: "Je loopt eerst alle maten in de rij langs, anders mis je er een. De speling is wat er dan overblijft. Met het slechtste geval zit je zeker goed, maar het maakt onderdelen duur. RSS is goedkoper, maar klopt pas als de maten rond het midden liggen.",
        },
      ],
      situation: {
        scene: "Je zit bij een machinebouwer in een overleg over een kostenreductieproject. De inkoper stelt voor om bij tien gefreesde delen in één samenstelling de toleranties te verruimen van ±0,05 naar ±0,1 mm, “want de RSS zegt dat het past”. Een spleet in die samenstelling is bij de klant zichtbaar.",
        ask: "Wat vraag je voordat het project doorgaat?",
        model: "Wat is de eis aan die spleet, en hoe ziet de maatketen eruit: zitten er maten in zonder eigen tolerantie, zoals een pakking? Op welke Cpk is de RSS gebaseerd, en zitten de leveranciers nu echt gecentreerd? Is er met een correctiefactor zoals 1,5 gerekend? En kunnen we een proefserie meten voordat we de tekeningen wijzigen?",
        rubric: [
          "Vraagt naar de eis aan de sluitmaat en of de keten compleet is",
          "Vraagt op welke Cpk en aannames de RSS is gebaseerd",
          "Stelt een check voor (correctiefactor, proefserie) voordat tekeningen veranderen",
        ],
      },
      sayIt: "Leg een inkoper in 60 seconden uit wat het verschil is tussen worst case en RSS, en wanneer je RSS mag gebruiken.",
      terms: [
        {
          term: "Tolerantiestapeling",
          def: "Uitrekenen wat de toleranties van losse delen samen doen in een samenstelling.",
        },
        {
          term: "Maatketen",
          def: "De rij maten van vlak naar vlak rond de spleet of overlap die je wilt weten.",
        },
        {
          term: "Sluitmaat",
          def: "De spleet of overlap aan het eind van de maatketen, zoals een axiale speling.",
        },
        {
          term: "Worst case",
          def: "Alle toleranties optellen alsof elk deel tegelijk op zijn slechtste grens zit.",
        },
        {
          term: "RSS",
          def: "Root sum of squares: de wortel uit de som van de gekwadrateerde toleranties; neemt gecentreerde processen aan.",
        },
      ],
    },
    {
      id: "eng.quality.variation",
      gist: "Gewone oorzaken geven stabiele spreiding die je alleen met het systeem verandert; speciale oorzaken zoek je op, en bijsturen op ruis vergroot de spreiding.",
      film: "eng.quality.variation",
      title: "Spreiding: gewone en speciale oorzaken",
      pre: [
        {
          q: "Twee machines maken een onderdeel van 10 ±0,05 mm. Allebei zitten ze gemiddeld precies op 10,00 mm. Welke maakt meer afkeur?",
          options: [
            "Geen van beide, het gemiddelde zit op nominaal",
            "De nieuwste",
            "Die met de grootste spreiding",
            "De snelste",
          ],
          answer: "Die met de grootste spreiding",
          why: "Elk deel wijkt iets af van het gemiddelde. Hoe groter die spreiding, hoe vaker een deel buiten 9,95 tot 10,05 mm valt. Een goed gemiddelde zegt dus niet genoeg: je moet ook weten hoe ver de delen uit elkaar liggen.",
        },
      ],
      parts: [
        {
          id: "meansd",
          title: "Gemiddelde en standaardafwijking",
          teach: [
            "Geen twee onderdelen zijn gelijk, ook niet van dezelfde machine met een minuut ertussen. Engineers beschrijven die spreiding (variation) met twee getallen.\n\nHet gemiddelde (mean) zegt waar het proces zit. De standaardafwijking (σ, de Griekse letter sigma) is de typische afstand van een onderdeel tot het gemiddelde: hoe breed het proces spreidt. Kleine σ: de delen liggen dicht bij elkaar; grote σ: ze liggen alle kanten op.",
          ],
          why: [
            "Geen proces maakt twee identieke delen. Met het gemiddelde en de standaardafwijking beschrijf je waar het proces zit en hoe breed het uitwaaiert, zonder elk deel apart te noemen.",
          ],
          simpler: [
            "Denk aan de pijltjes die je op het dartbord gooit. Het midden van alle pijltjes laat zien waar je mikt, de breedte van de wolk laat zien hoe wild je gooit. Veel pijltjes samen zeggen meer dan elk pijltje apart.",
          ],
          ask: ["r0"],
        },
        {
          id: "bell",
          title: "De klokvorm",
          teach: [
            "Veel metingen volgen een normale verdeling: de klokvorm, met de meeste delen rond het gemiddelde en steeds minder verder weg. Dan valt zo’n 68% binnen ±1σ van het gemiddelde, 95% binnen ±2σ en 99,7% binnen ±3σ.\n\nGemiddeld 10,00 mm met een σ van 0,01 legt bijna alles tussen 9,97 en 10,03. Echte data is niet altijd een nette klok: slijtage van het gereedschap geeft een helling, twee machines door elkaar geven twee bulten.",
          ],
          why: [
            "Veel kleine invloeden die elkaar deels opheffen geven meestal een klokvorm: de meeste delen vallen midden in, weinig delen ver weg. Daardoor horen bij de afstanden in σ vaste percentages.",
          ],
          simpler: [
            "Denk aan de lengte van de mensen op de markt. De meesten zitten rond het gemiddelde, heel kleine en heel lange mensen zie je zelden. Zo valt ook de maat van onderdelen: veel in het midden, weinig aan de randen.",
          ],
          ask: ["r1", "c0"],
        },
        {
          id: "common",
          title: "Gewone oorzaken",
          teach: [
            "Spreiding met een gewone oorzaak (common cause) komt uit de vele kleine bronnen die er altijd zijn: materiaal, temperatuur, speling in de spil (een heel klein beetje ruimte in de draaiende as), hoe de operator het doet. Dat geeft een stabiele, voorspelbare spreiding.\n\nDie krijg je alleen omlaag door het systeem te veranderen: een betere machine, opspanning (fixture: wat het onderdeel vasthoudt) of methode. Dat is een beslissing van het management, niet iets wat de operator aan de machine oplost.",
          ],
          why: [
            "Gewone spreiding komt uit invloeden die bij het systeem horen: materiaal, temperatuur, speling. Zolang je die niet aanpakt, blijft de spreiding gelijk, hoe goed de operator ook werkt.",
          ],
          simpler: [
            "Denk aan de broodrooster, waar het brood soms wat donkerder of lichter uitkomt door kleine verschillen in het brood en de stand. Wil je die schommeling kleiner, dan heb je betere apparatuur nodig, niet meer aandacht bij elke snee.",
          ],
          ask: ["r4"],
        },
        {
          id: "special",
          title: "Speciale oorzaken",
          teach: [
            "Speciale oorzaken (special cause) komen van een concrete gebeurtenis: een gebroken beitel, een nieuwe rol staal, een koude machine op maandagochtend, een nieuwe operator. Je ziet een sprong, een trend of een uitschieter (één punt ver van de rest). Die zoek je op, los je op en voorkom je.\n\nW. Edwards Deming, de Amerikaanse kwaliteitspionier, stelde dat de meeste problemen in het systeem zitten, niet bij mensen; vaak wordt 85 tot 94% genoemd.",
          ],
          why: [
            "Een speciale oorzaak is een concrete gebeurtenis die het proces verplaatst. Omdat de oorzaak aanwijsbaar is, kun je die vinden en wegnemen, anders dan de achtergrondruis van gewone oorzaken.",
          ],
          simpler: [
            "Denk aan de waterkoker die ineens veel langer over het koken doet. Dat is geen toeval maar kalkaanslag. Zo’n duidelijke oorzaak geeft sprongen in het gedrag, en die kun je opsporen en verhelpen.",
          ],
          ask: ["r3"],
        },
        {
          id: "tamper",
          title: "Bijsturen op ruis",
          teach: [
            "Gewone spreiding behandelen als een speciale oorzaak maakt het erger. Een operator die na elk onderdeel de offset (de correctiewaarde in het machineprogramma) bijstelt en zo de ruis achternaloopt, vergroot de spreiding met zo’n 40%: dat heet tampering, of “bijsturen op ruis”.\n\nDe eerste vraag is dus altijd: is er iets veranderd, of is dit gewoon hoe breed het proces is?",
          ],
          why: [
            "Elke aanpassing op basis van de laatste meting voegt de ruis van die meting toe aan het proces. Zo komen de ruisbronnen op elkaar, en wordt de spreiding groter.",
          ],
          simpler: [
            "Denk aan de douchekraan die je telkens verstelt omdat het water even warmer of kouder voelt. Je jaagt de schommelingen na en het water wordt onrustiger. Laat de kraan staan, tenzij de temperatuur echt blijvend verandert.",
          ],
          film: true,
          ask: ["r2"],
        },
        {
          id: "monday",
          title: "Voorbeeld: de maandagochtend",
          example: {
            kind: "worked",
            text: "Een draaibank (een machine die het werkstuk laat draaien tegen een snijbeitel) maakt assen Ø20 ±0,05. Donderdag 25 stuks: gemiddeld 20,003, σ 0,008. Drie sigma is 0,024, dus bijna alles zit tussen 19,979 en 20,027: ruim binnen 19,95 tot 20,05. Gewone spreiding; blijf van de machine af.\n\nMaandag 06:00 zitten de eerste 10 stuks gemiddeld op 20,025, en om 07:00 weer op 20,005. Die sprong is een speciale oorzaak: de machine is koud na het weekend en de maten verschuiven tijdens het opwarmen. De oplossing is een opwarmprogramma van 20 minuten, niet elk uur aan de offsets draaien.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Dat is gewoon de normale spreiding, niet aankomen. Maar die sprong op maandagochtend, daar is iets. Wat is er veranderd?”",
      recall: [
        {
          q: "Een operator zegt dat zijn delen gemiddeld 10,00 mm zijn, met een standaardafwijking (σ, sigma) van 0,01 mm. Wat zegt die σ over het proces?",
          options: [
            "De typische afstand van een deel tot het gemiddelde",
            "Het aantal delen dat buiten de specgrenzen valt",
            "Hoe ver het gemiddelde van de nominale maat af zit",
            "Hoeveel delen het proces per minuut maakt",
          ],
          answer: "De typische afstand van een deel tot het gemiddelde",
          why: "σ zegt hoe breed het proces spreidt rond het gemiddelde. Het gemiddelde zelf zegt waar het proces zit; σ zegt niets over de grenzen op de tekening.",
        },
        {
          q: "De maten van een onderdeel vormen een klokvorm (een normale verdeling). Hoeveel van de delen liggen dan hooguit drie standaardafwijkingen (3σ) van het gemiddelde?",
          hint: 'Teken de klokvorm en zet streepjes op 1, 2 en 3 sigma. Hoeveel van de staarten zie je nog voorbij de buitenste streep?',
          options: ["Zo’n 68%", "Zo’n 95%", "Zo’n 99,7%", "Zo’n 50%"],
          answer: "Zo’n 99,7%",
          why: "Binnen 1σ ligt 68%, binnen 2σ 95% en binnen 3σ 99,7%. Er vallen dus maar drie van de duizend delen buiten. Zie je toch zo’n deel, dan is er waarschijnlijk iets veranderd.",
        },
        {
          q: "Een proces draait stabiel, met kleine verschillen tussen de delen. Een operator stelt na elk onderdeel de machine bij op basis van de laatste meting. Wat gebeurt er?",
          options: [
            "De spreiding wordt groter",
            "De spreiding wordt kleiner",
            "Het proces blijft gelijk",
            "Het gemiddelde verschuift, de spreiding niet",
          ],
          answer: "De spreiding wordt groter",
          why: "Die kleine verschillen zijn toeval. Stel je de machine daarop bij, dan verschuif je een proces dat goed stond, en het volgende toeval komt daar nog bovenop. Dat heet tampering. Stel pas bij als de metingen laten zien dat er echt iets veranderd is.",
        },
        {
          q: "Elke maat uit een proces varieert een beetje. Daarbij maak je onderscheid tussen gewone en speciale oorzaken. Welke hiervan is een speciale oorzaak?",
          options: [
            "Kleine temperatuurschommelingen over de dag",
            "Normale speling in de spillagers",
            "Een nieuwe staalrol van een andere leverancier",
            "Het gebruikelijke verschil tussen delen in één serie",
          ],
          answer: "Een nieuwe staalrol van een andere leverancier",
          why: "Een nieuwe rol is één gebeurtenis die je kunt aanwijzen en die het proces kan verschuiven. De andere drie zijn er elke dag en geven samen de gewone spreiding. Een speciale oorzaak zoek je op; voor minder gewone spreiding moet je het proces zelf verbeteren.",
        },
        {
          q: "Een as wordt nooit twee keer precies even dik. Gewone oorzaken daarvan zijn er iedere dag en horen bij het proces. Welke van deze zijn gewone oorzaken? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Kleine schommelingen in de temperatuur",
            "Een gebroken beitel",
            "Een nieuwe rol staal van een andere leverancier",
            "Een machine die na een storing nog koud is",
            "Speling in de spil",
          ],
          answers: ["Kleine schommelingen in de temperatuur", "Speling in de spil"],
          why: "Kleine schommelingen in temperatuur en wat speling zijn er altijd. Een gebroken beitel, een nieuwe leverancier en een koude start na een storing kun je met een datum aanwijzen: dat zijn speciale oorzaken. Die zoek je op. Gewone oorzaken maak je pas kleiner door het proces zelf te verbeteren.",
        },
        {
          q: "Dinsdag springt het gemiddelde van de assen plotseling omhoog, vlak nadat een nieuwe rol staal is binnengekomen. Wat is de beste reactie?",
          kind: "best",
          options: [
            "De machine bijstellen tot het gemiddelde weer klopt",
            "De sprong als gewone spreiding beschouwen en doorgaan",
            "Het nieuwe gemiddelde als normaal accepteren",
            "Zoeken wat er veranderd is, en dat oplossen of voorkomen",
          ],
          answer: "Zoeken wat er veranderd is, en dat oplossen of voorkomen",
          close: "De machine bijstellen tot het gemiddelde weer klopt",
          why: "De sprong kwam vlak na de nieuwe rol staal, dus er is een aanwijsbare oorzaak. Die zoek je op, anders komt hij terug. Bijstellen zonder te weten waarom kan de spreiding vergroten. Het is wel goed als je de oorzaak kent en die blijft, bijvoorbeeld omdat dit staal voortaan altijd komt.",
        },
      ],
      practice: [
        {
          q: "Een engineer legt je uit hoe de maten uit een machine verdeeld zijn. Wat bedoelt hij met elk van deze woorden?",
          kind: "match",
          pairs: [
            ["Gemiddelde", "Waar het proces zit"],
            ["Standaardafwijking", "Hoe breed het proces spreidt"],
            ["Normale verdeling", "De klokvorm met de meeste delen in het midden"],
            ["Tampering", "Bijsturen op ruis, waardoor de spreiding groeit"],
          ],
          why: "De plek en de breedte zijn twee losse dingen. Zit het midden verkeerd, dan stel je de machine bij. Is de spreiding te breed, dan helpt bijstellen niet en maakt het haar zelfs groter: je reageert dan op toeval. Dat heet tampering.",
        },
      ],
      situation: {
        scene: "Je bent bij een plaatbewerker. De afkeur op één kantbank (een machine die plaatstaal buigt) is in twee weken van 1% naar 4% gegaan. De operator zegt: “Dat is gewoon normale spreiding, het materiaal is nooit hetzelfde.”",
        ask: "Wat vraag je om een speciale oorzaak te onderscheiden van gewone spreiding?",
        model: "Is de afkeur op een bepaald moment gesprongen, of is het langzaam opgelopen? Wat is er rond dat moment veranderd: een nieuwe materiaalbatch, ander gereedschap, een andere operator, een ander programma? Als we de kanthoek per uur over de afgelopen twee weken plotten, zien we of het een verschuiving is of gewoon bredere spreiding, en dat bepaalt of we een gebeurtenis zoeken of het proces aanpakken.",
        rubric: [
          "Vraagt wanneer het veranderde: een sprong of een geleidelijk verloop",
          "Vraagt wat er veranderde aan materiaal, gereedschap, mensen of programma",
          "Stelt voor de data in de tijd te plotten om de twee te scheiden",
        ],
      },
      sayIt: "Leg een teamleider in 60 seconden het verschil uit tussen gewone en speciale oorzaken, en waarom na elk onderdeel bijstellen een slecht idee is.",
      terms: [
        {
          term: "Gemiddelde",
          def: "De gemiddelde waarde: waar het proces zit.",
        },
        {
          term: "Standaardafwijking",
          def: "σ (sigma): hoe breed het proces rond het gemiddelde spreidt.",
        },
        {
          term: "Normale verdeling",
          def: "De klokvorm: 68% binnen ±1σ, 95% binnen ±2σ, 99,7% binnen ±3σ.",
        },
        {
          term: "Gewone oorzaak",
          def: "Spreiding uit vele kleine, altijd aanwezige bronnen; verander het systeem om die te verkleinen.",
        },
        {
          term: "Speciale oorzaak",
          def: "Spreiding door een concrete gebeurtenis; opzoeken en wegnemen.",
        },
        {
          term: "Tampering",
          def: "Een stabiel proces na elk onderdeel bijstellen; de spreiding wordt er groter van.",
        },
      ],
    },
    {
      id: "eng.quality.capability",
      gist: "Cp vergelijkt spreiding met tolerantie, Cpk telt ook het centreren mee; 1,33 is een gangbaar minimum voor lopende productie.",
      film: "eng.quality.capability",
      figure: "eng.quality.capability",
      title: "Procesgeschiktheid: Cp en Cpk",
      pre: [
        {
          q: "Een proces zit precies in het midden van de tolerantie. De spreiding past er maar net in: 99,73% van de delen is goed. Dat heet een Cpk van 1,0. Hoeveel delen per miljoen zijn er dan fout?",
          options: ["Zo’n 3", "Zo’n 60", "Zo’n 27.000", "Zo’n 2.700"],
          answer: "Zo’n 2.700",
          why: "Fout is 0,27%, en dat is 2.700 van een miljoen. Het klinkt als weinig, maar bij grote aantallen levert het dagelijks afkeur op. Daarom vragen klanten meestal een hogere Cpk: dan is er meer ruimte tussen de spreiding en de grenzen.",
        },
      ],
      parts: [
        {
          id: "cp",
          title: "Cp: past de spreiding?",
          teach: [
            "Procesgeschiktheid (capability) zegt of een proces binnen de tolerantie kan blijven: je vergelijkt de spreiding van het proces met de breedte van de tolerantie.\n\nCp = tolerantiebreedte / 6σ, omdat ±3σ, zes sigma breed, 99,7% van de delen bevat. Met een tolerantie van 0,10 mm en een σ van 0,0125 mm is 6σ 0,075, dus Cp = 1,33: de spreiding gebruikt driekwart van de tolerantie. Cp zegt alleen of het proces zou passen als het precies in het midden zat.",
          ],
          why: [
            "Cp zet de breedte van het proces naast de breedte van de tolerantie. Past de brede spreiding ruim in het veld, dan kan het proces binnen de grenzen blijven, mits het gecentreerd zit.",
          ],
          simpler: [
            "Denk aan de auto en het parkeervak. Is de auto smaller dan het vak, dan past de auto er in principe in. Cp vergelijkt de breedte van de auto met die van het vak, en zegt nog niet of je in het midden staat.",
          ],
          ask: ["r0"],
        },
        {
          id: "cpk",
          title: "Cpk: ook het midden telt",
          teach: [
            "Cpk telt het centreren mee: de afstand van het gemiddelde tot de dichtstbijzijnde specgrens, gedeeld door 3σ.\n\nSchuif hetzelfde proces 0,025 mm richting de bovengrens, dan is er nog 0,025 mm over: Cpk = 0,025 / 0,0375 = 0,67. Cp is nog steeds 1,33, maar nu maak je afkeur. Cpk is nooit hoger dan Cp; ze zijn alleen gelijk als het proces precies in het midden zit.",
          ],
          why: [
            "Een proces dat tegen één grens schuurt, maakt daar afkeur, ook als de spreiding klein is. Cpk kijkt daarom naar de kleinste ruimte tot een grens, de plek waar het misgaat.",
          ],
          simpler: [
            "Denk aan de boot in de sluis. De boot is smaller dan de sluis, maar ligt tegen de wand aan de linkerkant. Dan schuurt de romp, hoeveel ruimte er rechts ook is. De ruimte aan de krappe kant telt.",
          ],
          film: true,
          ask: ["r1"],
        },
        {
          id: "targets",
          title: "Doelen: 1,33 en 1,67",
          teach: [
            "Doelen: 1,33 is een gangbaar minimum voor lopende productie (je klant kan een andere eis stellen). Gecentreerd liggen de grenzen dan op ±4σ: zo’n 63 ppm (parts per million, delen per miljoen) erbuiten. 1,67 (±5σ, minder dan 1 ppm) vragen klanten vaak voor nieuwe processen en veiligheidskenmerken.\n\nCpk 1,0 betekent zo’n 2.700 ppm. Onder de 1,0 maak je elke dag afkeur en heb je meestal 100% controle nodig.",
          ],
          why: [
            "Hoe meer sigma’s tussen het midden en de grens passen, hoe kleiner het stukje van de klokvorm dat erbuiten valt. Daarom hoort bij elke Cpk een vast aantal afgekeurde delen per miljoen.",
          ],
          simpler: [
            "Denk aan de dijk langs de rivier. Hoe hoger de dijk boven het gewone waterpeil, hoe zeldzamer de overstroming. Met hogere Cpk staat de dijk hoger: het gaat veel minder vaak mis.",
          ],
          ask: ["r3", "c0"],
        },
        {
          id: "ppk",
          title: "Ppk: over dagen",
          teach: [
            "Cp en Cpk gebruiken de korte-termijnspreiding: binnen kleine groepjes delen die direct na elkaar gemaakt zijn. Ppk gebruikt de totale spreiding van alle gemeten delen, inclusief verloop tussen uren en dagen. Klanten vragen hem bij een opstartstudie, vaak met een Ppk van minstens 1,67.\n\nLigt de Ppk veel lager dan de Cpk, dan zwerft het proces in de tijd. En geen van deze getallen zegt iets als het proces niet stabiel was tijdens de meting.",
          ],
          why: [
            "Binnen een klein groepje delen is de spreiding klein, omdat alles in dezelfde omstandigheden is gemaakt. Over dagen komen verloop, wisselingen en slijtage erbij, dus de totale spreiding is groter.",
          ],
          simpler: [
            "Denk aan de temperatuur in de woonkamer. Binnen het uur blijft die bijna gelijk. Over de hele winter loopt ze op en neer met het weer en de stookgewoonten. De korte en de lange spreiding verschillen dus.",
          ],
          ask: ["r4"],
        },
        {
          id: "reading",
          title: "Het verschil lezen",
          teach: [
            "Het verschil tussen Cp en Cpk vertelt je de oplossing. Cp hoog en Cpk laag: centreren, vaak één offset. Allebei laag: de spreiding moet omlaag, en dat betekent opspanning, machine of methode, en dat kost echt geld.\n\nStatistici waarschuwen dat een Cpk uit 30 delen een grote foutmarge heeft. Klanten willen meestal minstens 50 delen voor een machinestudie, en zo’n 100 of meer, in 25 steekproeven, voor een processtudie. Scherpe vraag: “Hoeveel stuks, over hoeveel dagen?”",
          ],
          why: [
            "Cp en Cpk samen laten zien welk probleem je hebt: te breed of te scheef. Een scheef proces corrigeer je met een offset, een te breed proces vraagt een andere machine, opspanning of methode.",
          ],
          simpler: [
            "Denk aan de kledingkast in de slaapkamernis. Is de kast te breed, dan moet je kleiner kopen. Staat de kast te scheef in de nis, dan schuif je de kast op en past ze wel. Te breed en te scheef vragen andere oplossingen.",
          ],
          ask: ["r2"],
        },
        {
          id: "bore",
          title: "Voorbeeld: de boring Ø30",
          example: {
            kind: "worked",
            text: "Een boring is Ø30 +0,04/0: grenzen 30,000 en 30,040, tolerantie 0,040. Vijftig delen geven gemiddeld 30,026 met een σ van 0,004, dus 3σ = 0,012 en 6σ = 0,024. Cp = 0,040 / 0,024 = 1,67: de spreiding is prima.\n\nCpk = (30,040 − 30,026) / 0,012 = 1,17: niet geschikt tegen een doel van 1,33, omdat het gemiddelde te dicht tegen de bovengrens zit. Een offset van −0,006 zet het gemiddelde op 30,020: Cpk = 0,020 / 0,012 = 1,67. Eén offset, geen investering.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Cp is 1,67 maar Cpk is 1,17, dus het is niet de spreiding, hij zit uit het midden. Offset verschuiven en we zijn er.”",
      recall: [
        {
          q: "De Cp vergelijkt de ruimte op de tekening (de tolerantie) met de spreiding van een proces. Bij 1,0 past de spreiding er net in. Jullie proces heeft een Cp van 0,8. Wat betekent dat?",
          options: [
            "Het proces past ruim, want de spreiding is smaller dan de tolerantie",
            "Er valt afkeur, ook als het gemiddelde precies in het midden zit",
            "De spreiding past wel, maar het gemiddelde zit te ver naast het midden",
            "Het proces is goed, zolang het gemiddelde in het midden zit",
          ],
          answer: "Er valt afkeur, ook als het gemiddelde precies in het midden zit",
          hint: "Cp zet de spreiding van het proces naast de breedte van de tolerantie. Wat zegt een waarde onder 1 over wat breder is?",
          why: "Onder 1,0 is de spreiding breder dan de tolerantie. Dan steekt er altijd iets buiten, waar je het gemiddelde ook legt. Bijstellen helpt dus niet genoeg: de spreiding moet kleiner. Of het gemiddelde goed ligt, zie je aan een andere score, de Cpk.",
        },
        {
          q: "De Cpk is een score voor hoe veilig een proces binnen de tolerantie blijft. Jullie gemiddelde ligt dicht bij de bovengrens. Welke afstand telt dan voor de Cpk?",
          options: [
            "Van het gemiddelde tot de dichtstbijzijnde grens",
            "Van de ondergrens tot de bovengrens",
            "Van het gemiddelde tot de nominale maat",
            "Van het gemiddelde tot de grens die het verst weg ligt",
          ],
          answer: "Van het gemiddelde tot de dichtstbijzijnde grens",
          why: "Aan de krappe kant valt de eerste afkeur, dus die kant bepaalt de score. Je deelt die afstand door drie standaardafwijkingen. De hele breedte van onder- tot bovengrens gebruik je voor een andere score, de Cp. Die ziet niet dat jullie te hoog zitten.",
        },
        {
          q: "De Cp zegt of de spreiding van een proces in de tolerantie zou passen. De Cpk zegt of dat ook lukt op de plek waar het gemiddelde nu ligt. Jullie Cp is 1,8, ruim genoeg. De Cpk is 0,9, te laag. Wat doe je eerst?",
          hint: 'Vergelijk de twee getallen: de spreiding zou ruim passen, maar de werkelijke uitkomst is laag. Waar ligt dat dan aan?',
          options: [
            "Een nauwkeuriger machine kopen",
            "Het gemiddelde naar het midden brengen",
            "De tolerantie op de tekening verruimen",
            "Honderd procent controle invoeren en het daarbij laten",
          ],
          answer: "Het gemiddelde naar het midden brengen",
          why: "De spreiding past er bijna twee keer in, dus de machine is nauwkeurig genoeg. De lage Cpk komt doordat het gemiddelde te dicht bij één grens ligt. Bijstellen kost weinig. Een nieuwe machine of alles controleren lost iets op wat niet het probleem is.",
        },
        {
          q: "De Cpk is een score voor hoeveel ruimte een proces overhoudt binnen de tolerantie. Bij 1,00 past de gewone spreiding er net in. Welke Cpk vraagt een klant meestal minimaal voor lopende productie?",
          options: ["0,67", "1,00", "1,33", "3,00"],
          answer: "1,33",
          why: "Bij 1,00 is er geen reserve: een kleine verschuiving geeft al afkeur. Met 1,33 is er een derde extra ruimte. Voor een nieuw proces of een veiligheidskenmerk vragen klanten vaak 1,67. Een eis van 3,00 zou onnodig duur zijn.",
        },
        {
          q: "Een proces krijgt twee scores voor hoe goed het binnen de tolerantie blijft. Van delen die kort na elkaar zijn gemaakt is de score 1,6: goed. Van alle delen van een maand is hij 1,0: slecht. Wat zegt dat verschil?",
          options: [
            "Het gemiddelde ligt naast de nominale maat",
            "Het proces verschuift in de loop van de tijd",
            "De tolerantie is te nauw getekend",
            "De spreiding is ook op korte termijn te groot",
          ],
          answer: "Het proces verschuift in de loop van de tijd",
          why: "Kort na elkaar lijken de delen op elkaar, dus de machine kan het. Over een maand lopen ze uiteen, bijvoorbeeld door slijtage of ander materiaal. Daar moet je zoeken. De score voor de korte termijn heet Cpk, die voor de lange Ppk.",
        },
        {
          q: "Een leverancier geeft twee scores voor hoe goed zijn maten binnen de tolerantie passen: Cp en Cpk. Wat klopt er over die scores? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Cpk is lager dan Cp of gelijk daaraan",
            "Cp telt het centreren van het proces mee",
            "Bij een gecentreerd proces zijn Cp en Cpk gelijk",
            "Cpk gebruikt de afstand tot de nominale maat",
            "Cp zegt of de spreiding in de tolerantie zou passen",
          ],
          answers: [
            "Cpk is lager dan Cp of gelijk daaraan",
            "Bij een gecentreerd proces zijn Cp en Cpk gelijk",
            "Cp zegt of de spreiding in de tolerantie zou passen",
          ],
          why: "Cp kijkt alleen naar breedte, Cpk telt ook het centreren, dus Cpk is nooit hoger en bij een gecentreerd proces gelijk. Cpk meet tot de dichtstbijzijnde specgrens, niet tot de nominale maat.",
        },
      ],
      practice: [
        {
          q: "Drie processen zitten precies in het midden van hun tolerantie. De Cpk zegt hoeveel ruimte er is tussen de spreiding en de grenzen. Zet ze op volgorde, van de meeste naar de minste afkeur.",
          kind: "order",
          items: ["Het proces met een Cpk van 1,0", "Het proces met een Cpk van 1,33", "Het proces met een Cpk van 1,67"],
          why: "Hoe meer ruimte tot de grens, hoe zeldzamer een deel dat erbuiten valt. Het gaat hard: bij 1,0 zijn het zo’n 2.700 delen per miljoen, bij 1,33 zo’n 63 en bij 1,67 minder dan één. Een klein verschil in Cpk scheelt dus veel afkeur.",
        },
      ],
      situation: {
        scene: "Je zit in een leveranciersoverleg bij een automotive klant. De leverancier laat een Cpk van 1,52 zien op een veiligheidskritische diameter en zegt: “Dus we zijn capabel, klaar.”",
        ask: "Wat vraag je voordat je dat getal accepteert?",
        model: "Over hoeveel stuks en hoeveel dagen is dat gemeten? Was het proces in die periode stabiel, en mogen we de regelkaart zien (de metingen uitgezet in de tijd)? Een Cpk van 30 stuks op één goede ochtend zegt weinig. En heeft iemand het meetmiddel zelf gecontroleerd (een gauge R&R-studie)? Want meetruis zit ook in die σ.",
        rubric: [
          "Vraagt naar het aantal stuks en de meetperiode",
          "Vraagt of het proces stabiel was (regelkaart) tijdens de studie",
          "Vraagt of het meetsysteem gecontroleerd is",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit wat Cp en Cpk betekenen, en waarom een hoge Cp met een lage Cpk goed nieuws is.",
      terms: [
        {
          term: "Procesgeschiktheid",
          def: "Of een proces binnen de tolerantie kan blijven; uitgedrukt in Cp, Cpk of Ppk.",
        },
        {
          term: "Cp",
          def: "Tolerantiebreedte gedeeld door 6σ: zou de spreiding passen als hij gecentreerd is?",
        },
        {
          term: "Cpk",
          def: "Afstand van gemiddelde tot de dichtstbijzijnde grens gedeeld door 3σ: past hij waar hij nu zit?",
        },
        {
          term: "Ppk",
          def: "Zoals Cpk, maar met de totale spreiding van alle gemeten delen; gevraagd bij een opstartstudie.",
        },
        {
          term: "ppm",
          def: "Parts per million: afwijkende delen per miljoen.",
        },
      ],
    },
    {
      id: "eng.quality.capstudy",
      gist: "Een machinestudie (Cmk) meet minstens 50 delen direct na elkaar, een processtudie over dagen; controleer eerst meetmiddel en stabiliteit.",
      title: "Een capability-studie opzetten en lezen",
      pre: [
        {
          q: "Een klant eist dat een proces minstens 1,33 scoort op de Cpk: genoeg ruimte binnen de tolerantie. Een leverancier meet op één ochtend 25 delen en komt op 1,40. Hoe sterk is dat bewijs?",
          options: [
            "Sterk: 1,40 ligt boven de eis van 1,33",
            "Zwak: met 25 delen kan de score er flink naast zitten",
            "Sterk, want de 25 delen zaten binnen spec",
            "Dat hangt af van hoe goed je de leverancier kent",
          ],
          answer: "Zwak: met 25 delen kan de score er flink naast zitten",
          why: "Met 25 andere delen had hij net zo goed 1,1 of 1,7 kunnen vinden. De echte waarde kan dus onder de eis liggen. En één ochtend laat niet zien wat er gebeurt met een andere ploeg of ander materiaal. Vraag om meer delen, over meerdere dagen.",
        },
      ],
      parts: [
        {
          id: "kinds",
          title: "Machinestudie en processtudie",
          teach: [
            "Een capability-studie is een kleine meetcampagne, in twee soorten. Een machinestudie (machine study) meet zo’n 50 delen direct na elkaar, met één operator, één batch materiaal en één gereedschap: wat kan de machine zelf? Daar komt de Cmk uit (machine capability index), waarvoor automotive klanten vaak 1,67 of hoger vragen.\n\nEen processtudie (process study) meet over dagen of weken, met alle normale wisselingen: ploegen, batches, gereedschapswissels. Daar komen Cpk en Ppk uit, met als gangbaar minimum 1,33.",
          ],
          why: [
            "Wie alles constant houdt, ziet wat de machine alleen kan. Wie de normale wisselingen toelaat, ziet wat de klant in de praktijk krijgt. Die twee uitkomsten horen niet door elkaar.",
          ],
          simpler: [
            "Denk aan de nieuwe fiets die je test op het rustige, vlakke pad. Zo zie je wat de fiets zelf kan. Pas als je maandenlang naar werk fietst, in regen en wind, merk je wat de dagelijkse praktijk ervan maakt.",
          ],
          ask: ["r0"],
        },
        {
          id: "order",
          title: "De volgorde van de studie",
          teach: [
            "De volgorde: eerst het meetmiddel controleren (een gauge R&R: een studie die laat zien hoeveel spreiding het meetmiddel zelf toevoegt), dan de delen meten en in volgorde vastleggen, dan een regelkaart: was het proces stabiel? Pas daarna een Cpk uitrekenen. Kijk ook naar het histogram, een staafdiagram van hoe vaak elke maat voorkomt: één nette bult, of twee?\n\nTwee bulten betekent vaak twee machines, twee matrijsholtes (cavities) of twee ploegen door elkaar. Eén Cpk over dat mengsel zegt weinig; splits de data.",
          ],
          why: [
            "Een Cpk is alleen zinvol als de meting klopt en het proces stabiel is. Daarom controleer je het meetmiddel en de stabiliteit voordat je een getal uitrekent dat alle andere gesprekken stuurt.",
          ],
          simpler: [
            "Denk aan het verven van de muur. Je plakt de randen af, controleert de kleur op de verfkaart en kijkt naar het weer. Pas daarna rol je. Draai je de volgorde om, dan zit de verf straks op de plint.",
          ],
          ask: ["r1"],
        },
        {
          id: "interval",
          title: "Hoe zeker is een Cpk?",
          teach: [
            "Een Cpk uit een steekproef is een schatting met een betrouwbaarheidsinterval (confidence interval): de band waarin de echte waarde waarschijnlijk ligt. Met een gangbare benaderingsformule (beschreven in het NIST e-Handbook of Statistical Methods) geeft een gemeten Cpk van 1,33 uit 30 delen een 95%-interval waarvan de onderkant rond de 1,0 ligt. Met 125 delen ligt die onderkant rond de 1,16.\n\nDaarom vragen klanten meer delen, of een hogere Cpk als er weinig delen zijn.",
          ],
          why: [
            "Een steekproef is maar een deel van het proces, dus de Cpk daaruit is een schatting. Met meer delen komt die schatting dichter bij de echte waarde en wordt de onzekere band smaller.",
          ],
          simpler: [
            "Denk aan de sterrenwaardering van het restaurant op de reisapp. Met weinig stemmen kan de score ver naast de werkelijkheid zitten. Met veel stemmen wordt de score betrouwbaarder, al blijft het schatten.",
          ],
          ask: ["r2"],
        },
        {
          id: "plan",
          title: "Plan voor splitsen en aantallen",
          teach: [
            "Plan de studie zo dat je de data later kunt splitsen. Leg elke meting vast in productievolgorde, met datum en tijd, machine, matrijsholte, ploeg, operator en materiaalbatch. Zonder die labels kom je er nooit achter waar een tweede bult vandaan komt.\n\nHoeveel: minstens 50 opeenvolgende delen voor een machinestudie. Voor een processtudie minstens 100 metingen in 25 of meer steekproeven (kleine groepjes delen direct na elkaar gemaakt), verspreid over een paar dagen, zoals het AIAG PPAP-handboek vraagt.",
          ],
          why: [
            "Labels bij elke meting leggen vast wat er veranderde. Zonder die labels kun je een mengsel van machines of ploegen achteraf niet meer uit elkaar halen, en moet je de studie herhalen.",
          ],
          simpler: [
            "Denk aan de vakantiefoto’s op de telefoon. Zonder datum en plaats weet je later niet meer welke foto van welke dag is. Met de labels erbij sorteer je alles alsnog, ook als je het album pas maanden later opent.",
          ],
          ask: ["r3"],
        },
        {
          id: "read",
          title: "De uitkomst lezen",
          teach: [
            "Lees de uitkomst als vergelijking. Cmk hoog, Ppk laag: de machine is in orde; de extra spreiding komt van wat er tussen uren en dagen verandert, zoals batches, gereedschapswissels en ploegen. Allebei laag: kijk naar de machine of de opspanning zelf.\n\nBij een eenzijdige specificatie (one-sided specification), zoals vlakheid maximaal 0,05 mm, reken je de Cpk alleen naar die ene grens. Zulke data zijn vaak scheef, en dan past de gewone normale verdeling slecht: laat een statisticus kiezen welke verdeling past. Scherpe vraag: “Over hoeveel dagen, en was het stabiel?”",
          ],
          why: [
            "Cmk en Ppk naast elkaar laten zien waar de oorzaak zit. Is de machine goed maar de langere studie slecht, dan komt de spreiding van wat er tussen uren en dagen verandert.",
          ],
          simpler: [
            "Denk aan de printer die in de testruimte prima werkt, maar op de drukke afdeling regelmatig vastloopt. Het apparaat is niet slecht, het papier en de drukte wisselen. Zoek wat er tussen testruimte en afdeling verandert.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "lathe",
          title: "Voorbeeld: de nieuwe draaibank",
          example: {
            kind: "faded",
            text: "Een nieuwe CNC-draaibank (een computergestuurde draaibank) draait een as op Ø25 ±0,020 mm. De machinestudie met 50 opeenvolgende delen geeft een Cmk van 1,78: boven de 1,67 die de klant vraagt.\n\nDrie weken later volgt de processtudie: 125 metingen in 25 steekproeven, over alle ploegen en vier materiaalbatches. Het gemiddelde ligt iets dichter bij de bovengrens en de totale spreiding is groter dan in de machinestudie. De Ppk komt uit op 0,93.",
            ask: "Wat zegt het verschil tussen Cmk en Ppk, en wat doe je?",
            reveal: "Een Ppk van 0,93 ligt ruim onder de 1,33.\n\nDe machine zelf kan het; de extra spreiding komt van wat er in die weken verandert. Splits de metingen per ploeg, batch en gereedschapswissel, en zoek op de regelkaart naar sprongen. Een nieuwe machine helpt niet; een opwarmroutine, een vaste offset na een gereedschapswissel of een afspraak over het materiaal misschien wel.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “De machinestudie geeft een Cmk van 1,78, maar over drie weken is de Ppk 0,93. Het is niet de machine, het is wat er tussen ploegen en batches verandert. Splits die data.”",
      recall: [
        {
          q: "Een leverancier meet 50 delen direct na elkaar, met één operator, één batch materiaal en één gereedschap. Wat laat die studie vooral zien?",
          options: [
            "Of het meetmiddel goed genoeg is voor de tolerantie",
            "Hoe het proces over weken verloopt, met de ploegen",
            "Wat de machine zelf kan bij weinig wisselingen",
            "Hoe goed de operator is opgeleid voor de machine",
          ],
          answer: "Wat de machine zelf kan bij weinig wisselingen",
          why: "Als mens, materiaal en gereedschap gelijk blijven, komt de spreiding die je nog ziet van de machine zelf. Zo weet je wat ze op haar best kan. Wat er over weken gebeurt, met andere ploegen, laat deze studie niet zien. Ze heet een machinestudie; de score is de Cmk.",
        },
        {
          q: "Je wilt met cijfers laten zien dat een proces goed binnen de tolerantie past. Zet de stappen op volgorde.",
          kind: "order",
          items: [
            "Ga na of het meetmiddel nauwkeurig genoeg is",
            "Meet er delen mee en schrijf op in welke volgorde ze zijn gemaakt",
            "Zet die metingen in een grafiek: is het proces stabiel?",
            "Reken voor het stabiele proces de score uit, de Cpk",
          ],
          why: "Met een slecht meetmiddel meet je vooral ruis, en dan is al het werk erna voor niets. De volgorde van maken heb je nodig om te zien of het proces verloopt. En een score voor een proces dat iedere dag anders is, zegt niets over morgen.",
        },
        {
          q: "Een leverancier meet 30 delen en geeft zijn proces een score van 1,33. Eromheen staat een band waarin de echte score waarschijnlijk ligt. Daarna meet hij er 300 en komt weer op 1,33. Wat gebeurt er met die band?",
          options: [
            "De band blijft gelijk, omdat de score gelijk blijft",
            "De band wordt breder, omdat er meer data in zit",
            "De band schuift omhoog, omdat het gemiddelde beter is",
            "De band wordt smaller, omdat je meer zeker weet",
          ],
          answer: "De band wordt smaller, omdat je meer zeker weet",
          why: "Met weinig delen kan toeval je makkelijk foppen, met veel delen minder. William Gosset van bierbrouwer Guinness werkte dat in 1908 uit. Hij mocht de brouwerij niet noemen en publiceerde daarom als “Student”. De band heet een betrouwbaarheidsinterval.",
        },
        {
          q: "Een klant wil weten of jullie een nieuw onderdeel ook over weken goed blijven maken, met andere ploegen en ander materiaal. Welke metingen laten dat het best zien?",
          hint: 'De klant wil meer weten dan wat de machine kan. Welke wisselingen moet de studie dus meemaken?',
          options: [
            "De delen van één ochtend, direct na elkaar gemeten",
            "Minstens 100 metingen in 25 groepjes, verspreid over dagen",
            "50 delen met één operator, één batch en één gereedschap",
            "Het gemiddelde van drie maanden van een ouder onderdeel",
          ],
          answer: "Minstens 100 metingen in 25 groepjes, verspreid over dagen",
          why: "In een paar dagen wisselen ploeg, materiaal en temperatuur vanzelf. Zo zie je of de maten dan nog goed blijven. Meet je alles achter elkaar, dan zie je alleen wat de machine op haar best kan. De eerste heet een processtudie, de tweede een machinestudie.",
        },
        {
          q: "Vijftig delen die direct na elkaar van een machine komen, verschillen al te veel van elkaar. Over een hele week gemeten is het verschil ook te groot. Waar zoek je de oorzaak eerst?",
          options: [
            "Bij de machine, of bij hoe het deel vastzit",
            "Bij de ploegen, die de machine anders instellen",
            "Bij het materiaal, dat per batch wat verschilt",
            "Bij het gereedschap, dat in een week flink slijt",
          ],
          answer: "Bij de machine, of bij hoe het deel vastzit",
          why: "In die vijftig delen wisselde er niets: zelfde ploeg, zelfde batch, en het gereedschap sleet nauwelijks. Toch was het verschil al te groot, dus zit het in de machine of de opspanning. Was alleen de week slecht geweest, dan zocht je bij de ploegen, de batches of de slijtage.",
        },
        {
          q: "Een leverancier meet 50 delen die direct na elkaar van een nieuwe pers komen. De Cmk, die zegt hoe ruim de pers zelf binnen de tolerantie past, is 1,9. Dat is goed. Wat laat deze machinestudie nog niet zien?",
          options: [
            "Wat de pers zelf kan als de omstandigheden gelijk blijven",
            "Hoe het proces over weken verloopt, met ploegen en batches",
            "Hoe dicht het gemiddelde bij de dichtstbijzijnde specgrens ligt",
            "Hoeveel standaardafwijkingen er tussen gemiddelde en grens passen",
          ],
          answer: "Hoe het proces over weken verloopt, met ploegen en batches",
          why: "Een machinestudie houdt de omstandigheden met opzet constant en laat dus de machine op zijn best zien. Wat er tussen ploegen, batches en gereedschapswissels verandert, zie je pas in een processtudie over dagen of weken.",
        },
      ],
      practice: [
        {
          q: "Een leverancier wil met cijfers laten zien dat zijn proces goed genoeg is. Wat betekent elk van deze begrippen?",
          kind: "match",
          pairs: [
            ["Cmk", "Score van de machine zelf, uit delen direct na elkaar"],
            ["Processtudie", "Meten over dagen of weken, met alle gewone wisselingen"],
            ["Betrouwbaarheidsinterval", "De band waarin de echte waarde waarschijnlijk ligt"],
            ["Eenzijdige specificatie", "Een eis met maar één grens, zoals “hoogstens 5 mm”"],
          ],
          why: "Een goede machine is nog geen goed proces: over weken wisselen ploegen, materiaal en gereedschap. Daarom vraagt een klant om allebei. Het interval laat zien hoe zeker een score is. Bij één grens kijk je maar naar één kant.",
        },
      ],
      situation: {
        scene: "Je ondersteunt een spuitgieter bij de opstart van een nieuw product voor een automotive klant. De matrijs heeft vier holtes: vier delen per schot. De quality engineer laat een Ppk van 1,45 zien over 125 delen, maar het histogram heeft een schouder aan de rechterkant.",
        ask: "Wat vraag je?",
        model: "Zijn de 125 delen gemengd over de vier holtes? Kunnen we de data per holte splitsen: misschien zit één holte apart, en is de echte vraag of die holte binnen spec blijft. Over hoeveel productiedagen liep de studie, was de regelkaart stabiel, en is het meetmiddel gecontroleerd met een gauge R&R?",
        rubric: [
          "Herkent de schouder als mogelijk mengsel van holtes",
          "Stelt voor de data per holte te splitsen",
          "Vraagt naar periode, stabiliteit en meetsysteem",
        ],
      },
      sayIt: "Leg een projectleider in 60 seconden uit waarom een Cpk uit 30 delen op één ochtend weinig zegt, en wat een goede studie nodig heeft.",
      terms: [
        {
          term: "Cmk",
          def: "Machine capability index: Cpk uit zo’n 50 opeenvolgende delen onder constante omstandigheden.",
        },
        {
          term: "Processtudie",
          def: "Process study: een capability-studie over dagen of weken, met alle normale wisselingen; geeft Cpk en Ppk.",
        },
        {
          term: "Betrouwbaarheidsinterval",
          def: "De band waarin de echte waarde waarschijnlijk ligt; smaller met meer delen.",
        },
        {
          term: "Eenzijdige specificatie",
          def: "Een kenmerk met maar één grens, zoals vlakheid maximaal 0,05 mm; je rekent alleen Cpk naar die grens.",
        },
      ],
    },
    {
      id: "eng.quality.sigma",
      gist: "Sigma-niveau is op korte termijn ruwweg 3 × Cpk; DPMO telt fouten per miljoen kansen; 6σ = 3,4 DPMO neemt een verschuiving van 1,5σ aan.",
      title: "Sigma-niveau, DPMO en ketenrendement",
      pre: [
        {
          q: "Een proces zit precies tussen de grenzen, met aan beide kanten zes sigma ruimte. Vaak hoor je: “Zes sigma is 3,4 fouten per miljoen.” Dat getal rekent erop dat het gemiddelde later verschuift. Klopt 3,4 voor dit proces, zoals het nu is?",
          options: [
            "Ja, het zijn er zo’n 3,4 per miljoen",
            "Nee, veel meer: zo’n 2.700 per miljoen",
            "Nee, meer: zo’n 63 per miljoen",
            "Nee, veel minder: bijna nul per miljoen",
          ],
          answer: "Nee, veel minder: bijna nul per miljoen",
          why: "Zes sigma is zes keer de standaardafwijking, en zo ver van het midden komt bijna geen deel: zo’n 0,002 per miljoen. Schuift het gemiddelde 1,5 sigma op, dan blijft er aan één kant 4,5 over. Daar hoort die 3,4 bij.",
        },
      ],
      parts: [
        {
          id: "level",
          title: "Het sigma-niveau",
          teach: [
            "Six Sigma ontstond rond 1986 bij Motorola, met engineer Bill Smith, en werd later groot bij GE. Het sigma-niveau (sigma level) zegt hoeveel standaardafwijkingen er passen tussen het procesgemiddelde en de dichtstbijzijnde specgrens. Op korte termijn is het ruwweg 3 × Cpk.\n\nIn de praktijk zegt iemand “we zitten op 4 sigma” en bedoelt een foutpercentage. Dan moet je weten hoe dat getal is berekend, want er zijn twee gebruiken.",
          ],
          why: [
            "Hoe meer standaardafwijkingen tussen het gemiddelde en de grens passen, hoe minder delen erbuiten vallen. Het sigma-niveau drukt die ruimte uit in één getal, dus alleen als je weet hoe het is berekend, kun je het vergelijken.",
          ],
          simpler: [
            "Denk aan de koffiebeker die je door de gang draagt. Hoe meer ruimte tussen het koffiepeil en de rand, hoe minder je morst. Het sigma-niveau telt zulke ruimte in stappen van de gebruikelijke schommeling.",
          ],
          ask: ["r0"],
        },
        {
          id: "dpmo",
          title: "DPMO: fouten per kans",
          teach: [
            "DPMO (defects per million opportunities, fouten per miljoen kansen) telt fouten per kans op een fout, niet per product. Een printplaat met 500 soldeerpunten heeft 500 kansen per stuk. 1.000 platen met samen 35 slechte soldeerpunten geven 70 DPMO.\n\nHandig om ongelijke producten te vergelijken, maar ook te bespelen: tel meer kansen per product en je DPMO daalt, terwijl er niets beter wordt.",
          ],
          why: [
            "Een product met veel kansen op een fout lijkt snel slechter dan een eenvoudig product. Door per kans te tellen vergelijk je ongelijke producten eerlijker, maar wie kansen bijtelt, maakt het cijfer mooier zonder beter proces.",
          ],
          simpler: [
            "Denk aan de typefouten in nieuwsbrieven. Lange brieven hebben meer woorden en dus meer kansen op fouten. Eerlijk vergelijken doe je per woord, niet per brief. Tel je extra woorden mee, dan lijkt het beter dan het is.",
          ],
          ask: ["r1"],
        },
        {
          id: "shift",
          title: "De 1,5σ-verschuiving",
          model: { id: 'eng.quality.sigma.shift', after: 0 },
          teach: [
            "De 1,5σ-verschuiving (1.5 sigma shift): Motorola nam aan dat het gemiddelde van een proces op lange termijn tot 1,5σ kan verlopen. Een “6 sigma”-proces wordt dan op lange termijn gerekend als 4,5σ van de grens: 3,4 DPMO. Zonder die aanname geeft een gecentreerd 6σ-proces zo’n 0,002 ppm.\n\nDe gebruikelijke tabel, met de verschuiving meegerekend: 3σ is 66.807 DPMO, 4σ is 6.210, 5σ is 233, 6σ is 3,4.",
          ],
          why: [
            "Op lange termijn verloopt het gemiddelde van een proces. Motorola rekende daarom met een grens die dichterbij komt, en daarom staat zes sigma in de tabel voor veel meer fouten dan een gecentreerd proces zou geven.",
          ],
          simpler: [
            "Denk aan de luchtballon die door de wind langzaam van de koers afdrijft. Wie verwacht dat de ballon ver afdrijft, kiest het ruimere landingsveld. De aanname over het afdrijven bepaalt hoeveel ruimte je rekent.",
          ],
          ask: ["r2"],
        },
        {
          id: "debate",
          title: "Wat experts betwisten",
          teach: [
            "Waar experts over discussiëren: de 1,5 is een ervaringsgetal, geen natuurwet. Statisticus Donald Wheeler bekritiseert dit: er is geen goede grond voor: niets garandeert dat een onvoorspelbaar proces niet meer dan 1,5σ verloopt. Een stabiel proces met een goede regelkaart verloopt mogelijk veel minder, een onbeheerst proces veel meer.\n\nPraktisch: vraag altijd of een sigma-niveau met of zonder verschuiving is gerekend, en kijk liever naar gemeten ppm en Ppk.",
          ],
          why: [
            "De 1,5 komt uit ervaring en niet uit een bewijs. Hoeveel een proces echt verloopt, hangt af van hoe goed het wordt bewaakt, dus een vast getal past niet bij elk proces.",
          ],
          simpler: [
            "Denk aan de vuistregel dat de spits aan het eind van de middag begint. Gemiddeld klopt dat, maar niet elke dag en niet op elke weg. Vuistregels helpen, tot je ze voor natuurwetten houdt.",
          ],
          ask: ["r3"],
        },
        {
          id: "rty",
          title: "Ketenrendement en verborgen fabriekje",
          model: { id: 'eng.quality.sigma.rty', after: 0 },
          teach: [
            "Voor een hele lijn kijk je naar rendement. Goed-in-één-keer (first pass yield, FPY) is het deel van de producten dat een stap doorloopt zonder herstel of afkeur. Het ketenrendement (rolled throughput yield, RTY) vermenigvuldigt de FPY van alle stappen: 95%, 98% en 97% geven samen zo’n 90%.\n\nHet verschil zit in het verborgen fabriekje (hidden factory): de herstelplek die in geen eindcijfer opduikt, omdat een hersteld product gewoon als goed telt.",
          ],
          why: [
            "Elke stap die een product eerst moet herstellen, haalt dat product uit de goed-in-één-keer. Samen laten alle stappen een lager ketenrendement zien dan het eindcijfer, omdat herstel daar als goed telt.",
          ],
          simpler: [
            "Denk aan de estafette waarin elke loper de stok meestal goed doorgeeft. Toch valt de stok onderweg regelmatig, en samen komt de ploeg lang niet altijd goed over de streep. Het eindresultaat verbergt de gemiste overdrachten.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "line",
          title: "Voorbeeld: de modulelijn",
          example: {
            kind: "faded",
            text: "Een lijn voor elektronicamodules heeft vier stappen. FPY per stap: solderen 96%, in-circuit testen 92%, behuizing monteren 99%, eindtest 97%. Het managementrapport toont alleen de eindtest: “97% goed”.\n\nHet ketenrendement van de hele lijn komt uit op zo’n 85%.",
            ask: "Wat zegt dat ketenrendement naast de 97% uit het rapport, en waar zou jij als consultant als eerste kijken?",
            reveal: "Het rapport laat 97% zien, maar van elke 1.000 modules gaan er zo’n 150 minstens één keer naar herstel of afkeur.\n\nDe grootste lekkage is het testen: 8 op de 100 modules vallen daar uit. Daar begin je, met een pareto-diagram van de foutcodes; vaak blijkt een deel daarvan een soldeerfout die pas bij het testen zichtbaar wordt.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Zeg je vier sigma met of zonder die anderhalve verschuiving? En wat is de RTY? Want 97% aan het eind zegt niks over wat er in de herstelhoek gebeurt.”",
      recall: [
        {
          q: "Een manager zegt trots: “Deze lijn zit op 4 sigma.” Die 4 telt iets. Wat?",
          hint: 'Hoger is beter, en het is geen telling van fouten. Waaraan in het histogram zie je dat een lijn ruimte over heeft?',
          options: [
            "In hoeveel stappen het proces op papier is verdeeld",
            "Hoeveel foute delen de lijn per miljoen maakt",
            "Hoe vaak de gewone spreiding past tussen midden en grens",
            "Hoe vaak er is gemeten om de spreiding te bepalen",
          ],
          answer: "Hoe vaak de gewone spreiding past tussen midden en grens",
          why: "De gewone spreiding van het proces heet de standaardafwijking, of sigma. Hoe vaker die past tussen het gemiddelde en de dichtstbijzijnde grens, hoe zeldzamer een fout deel. Sigma meet dus ruimte. Het aantal fouten per miljoen volgt daaruit, maar is een ander getal.",
        },
        {
          q: "Een afdeling vergelijkt een eenvoudig product met weinig kansen op fouten en een ingewikkeld product met veel kansen. Waarom is DPMO, een maat voor fouten, daarvoor handig?",
          hint: 'Het ingewikkelde product heeft per stuk veel meer plekken waar iets mis kan gaan. Wat maakt de vergelijking eerlijk?',
          options: [
            "DPMO laat zien welke machine de fouten maakt",
            "DPMO telt de fouten die de klant ziet",
            "DPMO deelt de fouten door het aantal medewerkers op de lijn",
            "Fouten worden per kans geteld, dus vergelijkbaar",
          ],
          answer: "Fouten worden per kans geteld, dus vergelijkbaar",
          why: "DPMO telt fouten per miljoen kansen op een fout. Zo wordt een product met honderd kritieke punten eerlijk vergeleken met een product met drie. Het zegt niets over wie of wat de fouten veroorzaakt.",
        },
        {
          q: "Een proces heeft op korte termijn vijf sigma (standaardafwijkingen) ruimte tot de dichtstbijzijnde specgrens. Je rekent met de aanname van Motorola over de lange termijn. Hoeveel ruimte houd je dan over?",
          options: [
            "3,5 sigma, want het gemiddelde schuift naar een grens toe",
            "4,5 sigma, want dat blijft er op lange termijn over",
            "5 sigma, want het gemiddelde blijft op lange termijn liggen",
            "2 sigma, want het gemiddelde schuift naar beide kanten op",
          ],
          answer: "3,5 sigma, want het gemiddelde schuift naar een grens toe",
          why: "Motorola nam aan dat een gemiddelde op den duur tot 1,5 sigma naar een grens schuift: gereedschap slijt en materiaal wisselt. Van 5 blijft dan 3,5 over. De bekende 4,5 hoort bij een proces dat met 6 begon. De 1,5 is een aanname uit ervaring: jouw proces kan meer of minder verlopen.",
        },
        {
          q: "Jullie proces is al jaren stabiel en wordt met een regelkaart bewaakt. Een trainer rekent toch 1,5 sigma verloop op de lange termijn mee, “want zo werkt het bij ieder proces”. Wat zeg je tegen hem?",
          options: [
            "Dat klopt: ook een stabiel proces verloopt ongeveer zoveel",
            "Dat is een aanname: dit proces verloopt waarschijnlijk minder",
            "Dat is te weinig: met een regelkaart zie je juist meer verloop",
            "Dat klopt niet: een stabiel proces verloopt niet",
          ],
          answer: "Dat is een aanname: dit proces verloopt waarschijnlijk minder",
          why: "De 1,5 is een ervaringsgetal van Motorola, geen natuurwet. Een proces dat goed wordt bewaakt, verloopt mogelijk veel minder, en een proces dat niemand in de gaten houdt juist meer. Geen enkel verloop is ook niet zeker. Kijk daarom liever naar wat je over langere tijd meet.",
        },
        {
          q: "Drie montagestappen voor een pomp halen elk 90% in één keer goed. Herstelde pompen tellen bij de eindkeuring als goed, en die meldt 99% goed. Wat klopt? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Het ketenrendement is ongeveer 73%, lager dan elke stap apart",
            "Een pomp die onderweg is hersteld, telt niet mee in die 73%",
            "Het ketenrendement is 90%, net als de laatste stap",
            "Het ketenrendement is 90%, het gemiddelde van de drie stappen",
            "De 99% verbergt herstelwerk: een verborgen fabriekje",
          ],
          answers: [
            "Het ketenrendement is ongeveer 73%, lager dan elke stap apart",
            "Een pomp die onderweg is hersteld, telt niet mee in die 73%",
            "De 99% verbergt herstelwerk: een verborgen fabriekje",
          ],
          why: "Je vermenigvuldigt de stappen: 0,9 × 0,9 × 0,9 is ongeveer 0,73, dus niet de laatste stap en niet het gemiddelde. Een herstelde pomp was niet in één keer goed. De 99% laat dat herstelwerk niet zien: dat is het verborgen fabriekje.",
        },
        {
          q: "Een fabriek meldt dat 98 procent van de producten goed is. Bij meerdere stappen worden producten gerepareerd, en die tellen gewoon als goed. Je wilt weten waar in de lijn de fouten ontstaan. Welk cijfer vraag je op?",
          options: [
            "Hoeveel producten er per dag gerepareerd worden",
            "Hoeveel klachten er per product binnenkomen",
            "Hoeveel er per stap in één keer goed gaat",
            "Hoeveel tijd een reparatie gemiddeld kost",
          ],
          answer: "Hoeveel er per stap in één keer goed gaat",
          why: "De 98 procent verbergt het repareren. Per stap zie je waar producten niet meteen goed zijn; dat heet goed-in-één-keer (first pass yield). Het aantal reparaties per dag laat zien hoe groot het probleem is, en dat helpt om aandacht te krijgen, maar niet bij welke stap je moet beginnen.",
        },
      ],
      practice: [
        {
          q: "Een kwaliteitsrapport over een productielijn gebruikt deze woorden. Wat betekent elk?",
          kind: "match",
          pairs: [
            ["Sigma-niveau", "Aantal standaardafwijkingen tussen gemiddelde en dichtstbijzijnde grens"],
            ["DPMO", "Fouten per miljoen kansen op een fout"],
            ["Goed-in-één-keer", "Deel van de producten dat een stap zonder herstel doorloopt"],
            ["Verborgen fabriekje", "Herstelwerk dat in geen eindcijfer zichtbaar is"],
          ],
          why: "Goed-in-één-keer kijkt naar één stap: wat er direct goed uitkomt. Wat hersteld moest worden, telt daar niet mee. Aan het eind van de lijn lijkt alles goed, maar dat herstel kostte wel uren. Daarom heet het een verborgen fabriekje.",
        },
      ],
      situation: {
        scene: "De directeur van een kunststofverwerker vertelt trots dat zijn fabriek “op 5 sigma” zit. Jij doet daar een Lean-scan en ziet bij de eindcontrole een herstelhoek waar drie mensen fulltime werken.",
        ask: "Wat vraag je om dat getal te begrijpen?",
        model: "Hoe is die 5 sigma berekend: als DPMO met de 1,5σ-verschuiving, of uit een Ppk? Wat telt als een kans? En komt het van de eindcontrole of van elke stap? Ik zou graag de FPY per stap zien, inclusief wat er in de herstelhoek gebeurt. Die drie mensen zijn een verborgen fabriekje dat in het eindcijfer niet zichtbaar is.",
        rubric: [
          "Vraagt hoe het sigma-niveau is berekend (verschuiving, wat telt als kans)",
          "Vraagt naar FPY per stap en het ketenrendement",
          "Benoemt de herstelhoek als verborgen fabriekje",
        ],
      },
      sayIt: "Leg een directeur in 60 seconden uit waarom 97% goed aan het eind van de lijn iets anders is dan het ketenrendement.",
      terms: [
        {
          term: "Sigma-niveau",
          def: "Aantal standaardafwijkingen tussen gemiddelde en dichtstbijzijnde grens; vaak met een 1,5σ-verschuiving vertaald naar DPMO.",
        },
        {
          term: "DPMO",
          def: "Defects per million opportunities: fouten per miljoen kansen op een fout.",
        },
        {
          term: "1,5σ-verschuiving",
          def: "Motorola’s aanname dat het gemiddelde op lange termijn 1,5σ verloopt; omstreden.",
        },
        {
          term: "Goed-in-één-keer",
          def: "First pass yield (FPY): deel van de producten dat een stap zonder herstel of afkeur doorloopt.",
        },
        {
          term: "Ketenrendement",
          def: "Rolled throughput yield (RTY): de FPY van alle stappen met elkaar vermenigvuldigd.",
        },
        {
          term: "Verborgen fabriekje",
          def: "Hidden factory: het herstel en nabewerken dat in geen eindcijfer zichtbaar is, omdat een hersteld product als goed telt.",
        },
      ],
    },
    {
      id: "eng.quality.datatools",
      gist: "Turflijst, histogram, pareto en verloopgrafiek tonen waar fouten zitten en wanneer; een maandgemiddelde verbergt alles, dus kijk per dag of ploeg.",
      title: "Data in beeld: turflijst, pareto en verloopgrafiek",
      pre: [
        {
          q: "Een lijn heeft deze maand 200 afgekeurde delen, verdeeld over tien foutsoorten. Waar begin je?",
          options: [
            "Bij de foutsoort die het laatst voorkwam",
            "Bij de tien foutsoorten tegelijk, dan is het snel klaar",
            "Bij de foutsoort die het makkelijkst op te lossen is",
            "Bij de paar foutsoorten met de meeste afkeur",
          ],
          answer: "Bij de paar foutsoorten met de meeste afkeur",
          why: "Meestal geven een paar foutsoorten het grootste deel van de afkeur. Daar levert je tijd het meeste op; een pareto-diagram laat zien welke dat zijn.",
        },
      ],
      parts: [
        {
          id: "tally",
          title: "Turflijst",
          teach: [
            "Kaoru Ishikawa, een Japanse kwaliteitspionier, noemde zeven eenvoudige hulpmiddelen waarmee volgens hem de meeste kwaliteitsproblemen op te lossen zijn. Drie ervan gebruik je bijna elke week: de turflijst, het histogram en het pareto-diagram.\n\nDe turflijst (check sheet) is de eenvoudigste: een formulier naast de machine waarop de operator met een streepje noteert welke fout er optreedt, en wanneer. Het werkt alleen als de foutsoorten vooraf duidelijk benoemd zijn, anders schrijft iedereen iets anders op.",
          ],
          why: [
            "Wat je niet telt, zie je niet. Een turflijst vangt de fouten op het moment dat ze optreden, met vaste namen, zodat de streepjes van verschillende mensen bij elkaar passen.",
          ],
          simpler: [
            "Denk aan de boodschappenlijst in de bijkeuken waar je met streepjes bijhoudt wat op is. Het werkt alleen als de woorden hetzelfde betekenen: staat bij de ene melk en bij de andere zuivel, dan kun je niets optellen.",
          ],
          ask: ["r0"],
        },
        {
          id: "histogram",
          title: "Histogram",
          model: { id: 'eng.quality.datatools.histogram', after: 0 },
          teach: [
            "Het histogram is een staafdiagram van hoe vaak elke waarde voorkomt: de gemeten maten in klassen van bijvoorbeeld 0,005 mm, met per klasse een staaf. Zo zie je in één blik de vorm van de spreiding: één nette klok, scheef, of twee bulten.\n\nTeken de specgrenzen erbij. Ligt de bult in het midden met ruimte aan beide kanten, of schuurt hij tegen een grens?",
          ],
          why: [
            "Een gemiddelde vat alle metingen in een getal samen en verbergt de vorm. Een histogram laat zien waar de metingen zich ophopen, en dus of ze bij elkaar zitten, scheef liggen of in twee groepen uiteenvallen.",
          ],
          simpler: [
            "Denk aan het potje kleingeld dat je per muntsoort in stapeltjes legt. De hoogte van de stapeltjes laat meteen zien waar de meeste munten zitten en of er verschillende hoopjes liggen.",
          ],
          ask: ["r1"],
        },
        {
          id: "pareto",
          title: "Pareto-diagram",
          teach: [
            "Het pareto-diagram (Pareto chart) zet de foutsoorten op volgorde van groot naar klein, met een lijn voor het opgetelde percentage. Vaak geeft een klein aantal oorzaken het grootste deel van de problemen: de bekende 80/20-regel, die kwaliteitsgoeroe Joseph Juran naar econoom Vilfredo Pareto noemde.\n\nLet op: 80/20 is een patroon, geen wet; het kan ook 60/40 zijn. En tel op kosten als dat kan: veel kleine krasjes kosten soms minder dan één klantklacht.",
          ],
          why: [
            "Problemen komen zelden gelijk verdeeld voor: weinig oorzaken veroorzaken meestal het grootste deel van de schade. Door te rangschikken van groot naar klein richt je de beperkte tijd op wat het meeste oplevert.",
          ],
          simpler: [
            "Denk aan de opruimdag in de garage. Komt bijna alle rommel uit maar weinig dozen, dan ruim je die dozen op en niet ieder spijkertje apart. Rangschikken laat zien waar de meeste winst zit.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "runchart",
          title: "Verloopgrafiek",
          teach: [
            "De verloopgrafiek (run chart) zet een meting uit in de tijd, met de mediaan (median) als middellijn: de middelste waarde, met evenveel punten erboven als eronder. Het is de voorloper van de regelkaart, een van Ishikawa’s zeven, maar zonder regelgrenzen.\n\nVeelgebruikte regels, onder meer van het Amerikaanse IHI (Institute for Healthcare Improvement): 6 of meer punten op rij aan één kant van de mediaan is een verschuiving; 5 of meer op rij omhoog of omlaag is een trend. Andere bronnen gebruiken iets andere aantallen.",
          ],
          why: [
            "Zodra metingen in tijdsvolgorde staan, zie je patronen die in een stapel getallen verdwijnen. De mediaan als middellijn maakt reeksen aan een kant zichtbaar, zonder dat je grenzen hoeft uit te rekenen.",
          ],
          simpler: [
            "Denk aan de stappenteller op de telefoon die elke dag je stappen laat zien. De lijn door de dagen laat zien of je langzaam minder gaat lopen, of dat er na de verhuizing sprongen in zitten.",
          ],
          ask: ["r3", "r4"],
        },
        {
          id: "month",
          title: "Waarom de tijd erbij moet",
          teach: [
            "Waarom de tijd erbij moet: een maandgemiddelde verbergt alles. Een afkeur van zo’n 3% per maand kan elke dag 3% zijn, of 27 dagen 1% en drie dagen 20%. Dat zijn twee heel verschillende problemen: het eerste zit in het systeem, het tweede in een gebeurtenis.\n\nScherpe vraag bij elk maandcijfer: “Mag ik dit per dag zien, of per ploeg?”",
          ],
          why: [
            "Een gemiddelde over de maand mengt rustige en onrustige dagen tot een getal. Dezelfde 3% kan uit het systeem komen of uit een gebeurtenis, en die vragen een andere aanpak.",
          ],
          simpler: [
            "Denk aan de gemiddelde maandtemperatuur van het zwembad. Die kan lauw uitvallen omdat het water elke dag lauw was, of omdat het meestal koud was en op sommige dagen heet. Het gemiddelde verbergt welke verklaring klopt.",
          ],
          ask: ["r5"],
        },
        {
          id: "stamping",
          title: "Voorbeeld: het stansbedrijf",
          example: {
            kind: "worked",
            text: "Bij een stansbedrijf (een bedrijf dat plaatdelen uit metaal ponst) turft de operator een week lang de afkeur: braam (een scherpe rand) 62, maat buiten spec 25, kras 14, verkeerd materiaal 6, overig 13. Samen 120.\n\nIn het pareto-diagram is braam 52% van alle afkeur, braam en maat samen 73%. Daar begint het team. De verloopgrafiek van braam per dag: maandag tot woensdag 7, 8 en 8, donderdag 18, vrijdag 21. Woensdagavond is de pons (het snijgereedschap in de pers, punch) niet geslepen, terwijl dat volgens plan wel moest. Geen machineprobleem, maar een onderhoudsafspraak.",
          },
          ask: ["r6"],
        },
      ],
      said: "Wat engineers zeggen: “Eerst turven, dan een pareto. Braam is de helft van alles, en het piekt aan het eind van de week: wanneer wordt die pons geslepen?”",
      recall: [
        {
          q: "Een operator turft bij de machine met streepjes de afkeur. Wat hoort er behalve de foutsoort ook op de turflijst?",
          hint: 'Stel dat je later wilt uitzoeken waardoor de afkeur kwam. Wat wil je dan naast de foutsoort weten?',
          options: [
            "Wanneer de fout optrad",
            "Wat de fout heeft gekost",
            "Hoe de fout het beste op te lossen is",
            "Wie de fout heeft veroorzaakt",
          ],
          answer: "Wanneer de fout optrad",
          why: "De turflijst telt welke fout en wanneer. Het tijdstip maakt later een verloopgrafiek mogelijk.",
        },
        {
          q: "Je maakt een histogram van het gewicht van 200 zakken meel. Je ziet één smalle klok, vlak bij de ondergrens. Een paar zakken zijn te licht. Tot de bovengrens is veel ruimte. Wat doe je het eerst?",
          hint: "Een klok zegt twee dingen: hoe breed hij is, en waar hij ligt. Welke van de twee geeft hier het probleem?",
          options: [
            "De gewichten splitsen, want er lopen twee vulmachines door elkaar",
            "De vulmachine iets zwaarder instellen, zodat de hele klok opschuift",
            "De verschillen tussen de zakken kleiner maken, want de spreiding is te groot",
            "Nog niets, want één nette klok betekent dat het proces goed is",
          ],
          answer: "De vulmachine iets zwaarder instellen, zodat de hele klok opschuift",
          why: "De klok is smal, dus de zakken verschillen weinig. Ze zitten alleen te dicht bij de ondergrens. Stel je de machine iets zwaarder in, dan is er aan beide kanten ruimte. Splitsen helpt bij twee bulten. En een nette vorm zegt nog niet dat de klok op een goede plek tussen de grenzen ligt.",
        },
        {
          q: "Zet deze foutsoorten in de volgorde van een pareto-diagram, van groot naar klein.",
          kind: "order",
          items: ["Kras (36)", "Deuk (20)", "Maat buiten spec (12)", "Verkeerd etiket (7)"],
          why: "Het pareto-diagram zet de foutsoorten van groot naar klein. Juran gaf later zelf toe dat hij de verkeerde naam had gekozen: Pareto had de verdeling van rijkdom bestudeerd, niet van kwaliteitsfouten. De naam is toch blijven plakken.",
        },
        {
          q: "Je zet de afkeur van iedere dag als punt in een grafiek. Een lijn geeft het midden aan: normaal ligt de helft van de punten erboven. Nu liggen er zeven op rij boven. Wat is er waarschijnlijk aan de hand?",
          options: [
            "De middellijn is verkeerd berekend",
            "De punten liggen daar gewoon door toeval",
            "Dat kun je niet zeggen zonder regelgrenzen",
            "Er is iets veranderd in het proces",
          ],
          answer: "Er is iets veranderd in het proces",
          why: "Zeven op rij aan één kant is als zeven keer achter elkaar kop gooien: het kan, maar je gelooft het niet. Vanaf zes punten zoek je daarom wat er is veranderd. Zo’n grafiek in de tijd heet een verloopgrafiek; de middellijn is de mediaan.",
        },
        {
          q: "Een lijn keurde vijf dagen lang stuks af: 4, 9, 2, 7 en 5. Je wilt weten wat een gewone dag is, zonder dat één slechte dag meetelt. Wat is de mediaan?",
          options: ["5,4", "7", "5", "9"],
          answer: "5",
          why: "Zet ze op volgorde: 2, 4, 5, 7, 9. De mediaan is de middelste. Was de slechtste dag 90 geweest in plaats van 9, dan bleef hij gelijk. Het gemiddelde is hier 5,4 en zou dan ver omhoogschieten.",
        },
        {
          q: "Een maandrapport toont 3% afkeur voor de hele fabriek. Wat is de beste reactie?",
          options: [
            "Vragen om de cijfers per dag of per ploeg",
            "Iedereen vragen beter op te letten",
            "De afkeur in het volgende rapport vergelijken met de maand ervoor",
            "Het doel voor de hele fabriek aanscherpen",
          ],
          answer: "Vragen om de cijfers per dag of per ploeg",
          why: "3% kan elke dag 3% zijn, of bijna niets met één heel slechte dag. Dat vraagt om een heel andere aanpak. Vergelijken met vorige maand is nuttig als je wilt weten of het beter gaat, maar het laat niet zien waar je moet zoeken.",
        },
        {
          q: "De afkeur per dag blijft dagenlang laag en springt halverwege de week omhoog en blijft daar. Waar zoek je de oorzaak?",
          options: [
            "In de turflijst, die verkeerd is ingevuld door de ploeg",
            "In het systeem, want het gemiddelde klopt",
            "In een gebeurtenis rond die sprong, zoals een wissel",
            "In de mediaan, die verkeerd is berekend in het systeem",
          ],
          answer: "In een gebeurtenis rond die sprong, zoals een wissel",
          why: "Gewone schommelingen gaan op en neer. Hier wordt het in één keer slechter en blijft het zo. Er is dus iets veranderd: een ander gereedschap, een nieuwe rol materiaal, een instelling. Vraag de ploeg wat er die dag gebeurde.",
        },
      ],
      practice: [
        {
          q: "Een ploeg wil haar afkeur beter begrijpen en krijgt vier hulpmiddelen. Hoe ziet elk hulpmiddel eruit?",
          kind: "match",
          pairs: [
            ["Turflijst", "Een formulier met een streepje per fout"],
            ["Histogram", "Staven die laten zien hoe vaak elke maat voorkomt"],
            ["Pareto-diagram", "Staven per foutsoort, van groot naar klein"],
            ["Verloopgrafiek", "Punten in de tijd, met een lijn door het midden"],
          ],
          why: "Je begint met turven, anders heb je geen cijfers. Het pareto-diagram laat zien welke fout je het eerst aanpakt. De verloopgrafiek laat zien wanneer er iets veranderde, het histogram hoe breed de maten uit elkaar liggen.",
        },
      ],
      situation: {
        scene: "Je eerste week als junior consultant bij een metaalbedrijf. De plantmanager laat een maandrapport zien: afkeur 2,8%, doel 2%. “Iedereen moet beter opletten,” zegt hij. Er is geen uitsplitsing naar foutsoort, dag of ploeg.",
        ask: "Wat stel je voor om te beginnen?",
        model: "Kunnen we twee weken een eenvoudige turflijst bij de grootste afkeurbronnen leggen, met vaste foutsoorten, per ploeg en per dag? Dan maken we een pareto-diagram om te zien welke twee of drie fouten het meeste uitmaken, en een verloopgrafiek per dag om te zien of het constant is of pieken heeft. Dan weten we of het om een gebeurtenis gaat of om het systeem, in plaats van iedereen beter te laten opletten.",
        rubric: [
          "Stelt voor eerst data te verzamelen met vaste foutsoorten (turflijst)",
          "Gebruikt een pareto-diagram om de grootste foutsoorten te kiezen",
          "Wil het verloop in de tijd zien om gebeurtenis en systeem te scheiden",
        ],
      },
      sayIt: "Leg een teamleider in 60 seconden uit hoe hij met een turflijst en een pareto-diagram kiest welk probleem hij eerst aanpakt.",
      terms: [
        {
          term: "Turflijst",
          def: "Check sheet: formulier waarop je met streepjes telt welke fout wanneer voorkomt.",
        },
        {
          term: "Histogram",
          def: "Staafdiagram van hoe vaak elke waarde voorkomt; toont de vorm van de spreiding.",
        },
        {
          term: "Pareto-diagram",
          def: "Foutsoorten van groot naar klein, met een lijn voor het opgetelde percentage.",
        },
        {
          term: "Verloopgrafiek",
          def: "Run chart: metingen in de tijd met de mediaan als middellijn, zonder regelgrenzen.",
        },
        {
          term: "Mediaan",
          def: "De middelste waarde als je alles op volgorde zet.",
        },
      ],
    },
    {
      id: "eng.quality.spc",
      gist: "Een regelkaart toont een meting in de tijd met regelgrenzen op ±3σ; regelgrenzen zijn geen specgrenzen, en een kaart zonder reactieplan is behang.",
      film: "eng.quality.spc",
      title: "Regelkaarten (SPC)",
      pre: [
        {
          q: "Een X-bar-kaart zet elk uur het gemiddelde van een paar gemeten delen uit, met twee regelgrenzen. Waar komen die regelgrenzen vandaan?",
          hint: 'Een regelgrens moet zeggen wanneer er iets veranderd is. Waarmee vergelijk je een nieuw punt dan?',
          options: [
            "Uit de regelgrenzen van een andere kaart",
            "Uit de eisen van de klant",
            "Uit de handleiding van de machine",
            "Uit de eigen meetdata van het proces",
          ],
          answer: "Uit de eigen meetdata van het proces",
          why: "Regelgrenzen liggen op ±3σ van wat het proces zelf doet: de stem van het proces, niet van de klant.",
        },
      ],
      parts: [
        {
          id: "chart",
          title: "De regelkaart",
          teach: [
            "SPC (statistical process control, statistische procesbeheersing) betekent een proces met eenvoudige statistiek in de gaten houden terwijl het draait, zodat je een verandering ziet voordat er slechte delen van komen. Het belangrijkste hulpmiddel is de regelkaart (control chart): een meting uitgezet in de tijd, met een middellijn en twee regelgrenzen.\n\nWalter Shewhart bedacht hem in de jaren twintig bij Bell Labs. Hij hangt nog steeds op borden naast machines.",
          ],
          why: [
            "Wie een proces tijdens het draaien volgt, ziet een verandering aankomen voordat er afkeur is. Een middellijn en grenzen maken van een rij metingen een beeld waarop je meteen ziet wat gewoon is en wat niet.",
          ],
          simpler: [
            "Denk aan de hartslagmeter op het horloge die je rondje bijhoudt. De lijn door de tijd en de gewone band laten zien dat je hartslag verandert voordat je buiten adem bent. Zo grijp je in voordat het misgaat.",
          ],
          ask: ["r7"],
        },
        {
          id: "xbar",
          title: "X-bar/R-kaart",
          teach: [
            "De klassieker is de X-bar/R-kaart. Elk uur meet je een steekproef (subgroup) van bijvoorbeeld 5 delen die direct na elkaar gemaakt zijn, en je zet het gemiddelde (X-bar) en de range (R, grootste min kleinste) uit. X-bar laat zien of het midden verschuift; R of de spreiding verandert.\n\nDe regelgrenzen liggen op ±3σ van wat je uitzet: bij X-bar ±3σ van de gemiddelden, berekend uit de eigen data van het proces.",
          ],
          why: [
            "Het gemiddelde van een steekproef laat zien of het midden verschuift, de range of de spreiding verandert. Twee kaarten naast elkaar vangen dus twee soorten verandering.",
          ],
          simpler: [
            "Denk aan de trajectcontrole langs de snelweg. De gemiddelde snelheid van de voorbijgekomen auto’s zegt of het verkeer opschuift, het verschil tussen snelste en langzaamste of het rustig of grillig rijdt.",
          ],
          ask: ["r0", "r4"],
        },
        {
          id: "limits",
          title: "Regelgrenzen en specgrenzen",
          teach: [
            "Regelgrenzen zijn geen specgrenzen. Specgrenzen zijn wat de klant nodig heeft; regelgrenzen zijn wat het proces normaal doet.\n\nEen punt kan binnen de regelgrenzen liggen en toch buiten spec (het proces is niet capabel), of buiten de regelgrenzen en nog binnen spec (er is iets veranderd: grijp in voordat het afkeur wordt). Specgrenzen horen niet op een X-bar-kaart, want gemiddelden spreiden minder dan losse delen.",
          ],
          why: [
            "Specgrenzen komen uit de behoefte van de klant, regelgrenzen uit het gedrag van het proces. Daardoor kan een punt binnen de regelgrenzen toch buiten spec liggen, en omgekeerd.",
          ],
          simpler: [
            "Denk aan de koelkast. De eis voor houdbaarheid staat op de verpakking, maar wat de koelkast normaal doet zie je alleen als je de temperatuur bijhoudt. De eis en het gewone gedrag hoeven niet samen te vallen.",
          ],
          ask: ["r1", "r3"],
        },
        {
          id: "rules",
          title: "Regels voor een signaal",
          teach: [
            "De regels die een speciale oorzaak signaleren: één punt buiten een regelgrens; 7 punten op rij aan één kant van de middellijn (sommige fabrieken gebruiken 8 of 9); 6 of meer punten op rij die steeds stijgen of dalen; 2 van de 3 punten voorbij 2σ aan dezelfde kant. Bij elk daarvan: stoppen en kijken.\n\nDe afweging: meer regels vangen meer veranderingen, maar geven ook meer loos alarm.",
          ],
          why: [
            "Bij toeval maken punten geen lange reeksen aan een kant of in dezelfde richting. Zo’n reeks wijst dus op een oorzaak, ook als geen punt buiten de grenzen valt.",
          ],
          simpler: [
            "Denk aan de bloemen in de vaas. Geen dag springt eruit, maar als ze dagen achter elkaar verder doorbuigen, weet je dat het water op raakt. Reeksen vertellen meer dan losse punten.",
          ],
          film: true,
          ask: ["r2"],
        },
        {
          id: "reaction",
          title: "Het reactieplan",
          teach: [
            "Het zwakke punt in de meeste fabrieken: de kaarten worden keurig ingevuld, maar niemand reageert. Elke kaart heeft een reactieplan nodig: wat doet de operator als een regel afgaat, wie wordt gebeld, en wat gebeurt er met de delen sinds de laatste goede meting.\n\nEen kaart zonder reactie is behang. Scherpe vraag bij het bord: “Wanneer heeft deze kaart voor het laatst iemand de machine laten stilzetten?”",
          ],
          why: [
            "Een signaal levert alleen iets op als iemand weet wat te doen. Zonder afspraak over actie en over de delen sinds de goede meting, blijft de kaart een invulritueel.",
          ],
          simpler: [
            "Denk aan de rookmelder die piept. Zonder afspraak over wat je dan doet, hangt het apparaat voor niets aan het plafond. Pas met afspraken over het alarm doet de melder wat nodig is.",
          ],
          ask: ["r5", "c0"],
        },
        {
          id: "shafts",
          title: "Voorbeeld: de assen",
          example: {
            kind: "worked",
            text: "Assen Ø20 ±0,05, elk uur een steekproef van 5. Totaalgemiddelde (het gemiddelde van alle steekproefgemiddelden) 20,000, gemiddelde range 0,020. Bij n = 5 is de tabelconstante A2 0,577, dus de grenzen zijn 20,000 ± 0,577 × 0,020: 19,9885 tot 20,0115.\n\nVan 10:00 tot 16:00 zijn de gemiddelden 20,002, 20,004, 20,005, 20,006, 20,008, 20,009, 20,011. Allemaal binnen de grenzen, ver binnen spec, maar zeven keer op rij omhoog: een trend.\n\nSlijtage van de wisselplaat (het verwisselbare snijpuntje). De operator wisselt hem om 16:10, voordat er één deel buiten spec is.",
          },
          ask: ["r6"],
        },
      ],
      said: "Wat engineers zeggen: “Hij zit nog binnen spec, maar dat is zeven keer op rij omhoog. Dat is de wisselplaat, nu wisselen en we maken geen enkel slecht deel.”",
      recall: [
        {
          q: "Op een regelkaart staan twee regelgrenzen, berekend uit de eigen data van het proces. Het proces wordt onrustiger: de metingen schommelen meer. Je berekent de grenzen opnieuw. Wat gebeurt ermee?",
          options: [
            "Ze blijven gelijk aan de specgrenzen",
            "Ze blijven waar de klant ze neerzet",
            "Ze komen verder uit elkaar",
            "Ze komen dichter bij elkaar",
          ],
          answer: "Ze komen verder uit elkaar",
          why: "Regelgrenzen liggen drie standaardafwijkingen (3σ) boven en onder het gemiddelde van het proces zelf. Schommelt het proces meer, dan worden ze dus ruimer. De specgrenzen, die van de klant komen, veranderen daar niet door.",
        },
        {
          q: "Op een regelkaart staan grenzen waarbinnen een proces normaal schommelt. Een punt valt erbuiten, maar het deel is nog goed volgens de tekening. Wat doe je?",
          options: [
            "Niets, het deel is goed genoeg",
            "Nu uitzoeken wat er veranderd is",
            "De grenzen op de kaart ruimer maken",
            "De delen uit die steekproef afkeuren",
          ],
          answer: "Nu uitzoeken wat er veranderd is",
          why: "Zo’n punt is zelden toeval: er is iets veranderd, en dat heet een speciale oorzaak. Vind je die nu, dan voorkom je slechte delen. Doe je niets omdat het deel nog goed is, dan begin je pas te zoeken als er al afkeur ligt.",
        },
        {
          q: "Op een regelkaart, een grafiek die een proces volgt, liggen negen punten op rij boven de middellijn. Geen van die punten komt buiten de alarmgrenzen. Wat betekent dat waarschijnlijk?",
          options: [
            "De regelkaart is verkeerd getekend",
            "Het is ruis, want de punten blijven binnen de grenzen",
            "Het proces voldoet goed aan de eisen van de klant",
            "Het gemiddelde van het proces is verschoven",
          ],
          answer: "Het gemiddelde van het proces is verschoven",
          why: "Normaal ligt een punt even vaak boven als onder de middellijn. Negen keer op rij erboven is bijna nooit toeval. Er is dus iets veranderd, ook al is nog geen punt over de grens. Zoek nu al wat, dan ben je op tijd.",
        },
        {
          q: "Een operator zet elk uur het gemiddelde van vijf gemeten delen op een kaart. Iemand wil er de grenzen bij tekenen die de klant aan een los deel stelt. Waarom is dat geen goed idee?",
          options: [
            "Gemiddelden spreiden minder dan losse delen",
            "Klanten staan niet toe dat hun grenzen op een kaart staan",
            "Die grenzen liggen op dezelfde plek als de regelgrenzen",
            "De grenzen van de klant zijn vertrouwelijk",
          ],
          answer: "Gemiddelden spreiden minder dan losse delen",
          why: "De grenzen van de klant gelden voor losse delen. Een gemiddelde kan er prima uitzien terwijl één van de vijf delen buiten die grenzen zit, en dat zie je op deze kaart niet.",
        },
        {
          q: "Met een X-bar/R-kaart zie je of een proces verschuift en of het onrustiger wordt. Elk uur meet je een paar delen direct na elkaar. Welke twee getallen zet je per steekproef op de kaart?",
          options: [
            "Het aantal delen en het percentage fout",
            "De hoogste en de laagste steekproef",
            "Het gemiddelde en de tolerantie",
            "Het gemiddelde en de spreiding (range)",
          ],
          answer: "Het gemiddelde en de spreiding (range)",
          why: "X-bar is het gemiddelde van de steekproef: daaraan zie je of het proces verschuift. R is de range, grootste min kleinste: daaraan zie je of de delen onderling meer gaan verschillen. De tolerantie komt van de klant en hoort niet op deze kaart.",
        },
        {
          q: "Een regelkaart geeft alarm: de maat loopt weg. In het reactieplan staat wat er dan moet gebeuren. Wat hoort daarin? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Wie de operator belt",
            "Wie de regelkaart heeft ontworpen",
            "Wat de operator zelf als eerste doet",
            "Welke operator de schuld krijgt",
            "Wat er gebeurt met de delen sinds de laatste goede meting",
          ],
          answers: [
            "Wie de operator belt",
            "Wat de operator zelf als eerste doet",
            "Wat er gebeurt met de delen sinds de laatste goede meting",
          ],
          why: "Als het alarm afgaat, is er geen tijd om te overleggen. Daarom staat het vooraf vast. De delen sinds de laatste goede meting kunnen al fout zijn, dus die horen erbij. Wie een schuldige zoekt, krijgt operators die alarmen verzwijgen.",
        },
        {
          q: "Op een regelkaart zet je elk uur het gemiddelde van een paar delen. Zeven gemiddelden stijgen op rij, alle binnen de regelgrenzen en ver binnen de tolerantie. Wat is een goede reactie?",
          options: [
            "Wachten tot een punt buiten de regelgrens valt en dan ingrijpen",
            "De regelgrenzen verbreden",
            "De oorzaak van de trend opzoeken voordat er afkeur is",
            "De steekproef kleiner maken",
          ],
          answer: "De oorzaak van de trend opzoeken voordat er afkeur is",
          why: "Door toeval gaan gemiddelden op en neer; zeven keer op rij omhoog wijst op iets dat doorgaat, zoals een slijtend gereedschap. Zoek je nu, dan is er nog geen slecht deel gemaakt. Wacht je op een punt buiten de grens, dan ben je later dan nodig.",
        },
        {
          q: "Op een regelkaart staan metingen op volgorde van tijd, met grenzen voor wat normaal is. Waarom bewaak je een proces daarmee, in plaats van de delen na afloop te keuren?",
          options: [
            "Keuren achteraf is wettelijk verboden",
            "Je ziet een verandering voor er slechte delen komen",
            "De kaart vervangt de tolerantie op de tekening van het deel",
            "Een kaart maakt de operator overbodig",
          ],
          answer: "Je ziet een verandering voor er slechte delen komen",
          why: "SPC volgt het proces terwijl het draait, zodat je ingrijpt voordat er afkeur ontstaat. De regelkaart begon bescheiden: een memo van 16 mei 1924, volgens zijn chef maar ongeveer een bladzijde lang, waarvan een derde een schets van de kaart was. Menig stuurgroepstuk is langer en levert minder op.",
        },
      ],
      practice: [
        {
          q: "Bij het bord waarop een operator zijn metingen in een grafiek zet, hoor je deze woorden. Wat betekent elk?",
          kind: "match",
          pairs: [
            ["Regelgrenzen", "Wat het proces normaal doet"],
            ["Specgrenzen", "Wat de klant nodig heeft"],
            ["Range (R)", "Grootste min kleinste in de steekproef"],
            ["Reactieplan", "Wat je doet en wie je belt bij een signaal"],
          ],
          why: "Haal de eerste twee niet door elkaar. Een proces kan rustig binnen zijn eigen grenzen draaien en toch delen maken die de klant niet wil. En andersom: een punt buiten de regelgrens kan nog een goed deel zijn, maar er is wel iets veranderd.",
        },
      ],
      situation: {
        scene: "Je loopt langs het SPC-bord bij een spuitgieterij (een fabriek die gesmolten kunststof in matrijzen perst). De kaarten zijn keurig ingevuld.\n\nOp twee ervan liggen deze week drie punten buiten de regelgrenzen. Er staat niets bij geschreven.",
        ask: "Wat vraag je de teamleider?",
        model: "Wat doet de operator als een punt buiten de grenzen valt, is er een reactieplan? Wie kijkt er naar deze kaarten, en wanneer heeft iemand voor het laatst ingegrepen op basis van een kaart? Als het antwoord “niemand” is, maken we het reactieplan echt, of stoppen we met invullen en besteden die tijd beter.",
        rubric: [
          "Vraagt naar het reactieplan",
          "Vraagt wie de kaarten bekijkt en wanneer er voor het laatst is ingegrepen",
          "Benoemt de keuze: laten werken of stoppen met het ritueel",
        ],
      },
      sayIt: "Leg een operator in 60 seconden uit waarom regelgrenzen niet hetzelfde zijn als specgrenzen, en wat hij doet als een punt erbuiten valt.",
      terms: [
        {
          term: "SPC",
          def: "Statistical process control: een lopend proces bewaken met regelkaarten.",
        },
        {
          term: "Regelkaart",
          def: "Een meting uitgezet in de tijd, met een middellijn en regelgrenzen.",
        },
        {
          term: "Regelgrenzen",
          def: "±3σ van wat je uitzet, uit de eigen data van het proces: wat het proces normaal doet.",
        },
        {
          term: "X-bar/R-kaart",
          def: "Kaart met gemiddelden en ranges van steekproeven in de tijd.",
        },
        {
          term: "Steekproef",
          def: "Een klein groepje, bijvoorbeeld 5 delen direct na elkaar gemaakt, dat je samen meet. Ook breder: een deel van het geheel dat je controleert.",
        },
        {
          term: "Reactieplan",
          def: "Wat je doet, en wie je belt, als een kaart een signaal geeft.",
        },
      ],
    },
    {
      id: "eng.quality.chartchoice",
      gist: "Kies de kaart naar je data: meetwaarden of tellingen, in steekproeven of los; meten ziet een verandering met veel minder stuks dan tellen.",
      title: "De juiste kaart: I-MR, p-kaart en c-kaart",
      pre: [
        {
          q: "Een lakstraat controleert elke dag alle panelen en schrijft op hoeveel er zijn afgekeurd. Wat voor data is dat?",
          options: [
            "Attributieve data: elk paneel is goed of fout",
            "Continue data, want de uitkomst is een getal",
            "Continue data, want het aantal is elke dag anders",
            "Attributieve data, want de panelen zijn allemaal gelijk",
          ],
          answer: "Attributieve data: elk paneel is goed of fout",
          why: "Goed of fout beoordelen en tellen geeft attributieve data. Continue data zijn meetwaarden op een schaal, zoals millimeters of graden; die zeggen meer per stuk.",
        },
      ],
      parts: [
        {
          id: "data",
          title: "Meten of tellen",
          teach: [
            "De X-bar/R-kaart past niet overal. De keuze hangt af van twee vragen: wat voor data heb je, en hoeveel metingen per moment?\n\nContinue data (variables data) zijn meetwaarden op een schaal: millimeters, graden, bar, seconden. Attributieve data (attribute data) zijn tellingen: goed of fout, aantal krassen, aantal fouten op een formulier. Continue data zeggen meer per meting; met attributieve data heb je veel meer stuks nodig om dezelfde verandering te zien.",
          ],
          why: [
            "Een meetwaarde zegt hoeveel, een telling alleen of iets goed of fout was. Daardoor laat een meetwaarde een kleine verandering met veel minder stuks zien dan een telling.",
          ],
          simpler: [
            "Denk aan het schoolexamen. Het cijfer op fijne schaal laat kleine verschillen tussen leerlingen meteen zien. Zeg je alleen geslaagd of gezakt, dan heb je veel meer leerlingen nodig voordat het verschil zichtbaar wordt.",
          ],
          ask: ["r0"],
        },
        {
          id: "imr",
          title: "De I-MR-kaart",
          teach: [
            "De I-MR-kaart (individuals and moving range) is voor losse metingen: één batch per dag, één temperatuur per uur, één dichtheid per tank. Je zet elke meting uit (I) en het verschil met de vorige meting (MR, moving range).\n\nDe grenzen komen uit het gemiddelde en de gemiddelde moving range, met een vaste tabelconstante. Een I-MR-kaart is gevoelig voor scheve data; kijk eerst naar het histogram.",
          ],
          why: [
            "Zonder steekproef is er geen spreiding binnen een groepje om grenzen op te baseren. De I-MR-kaart gebruikt daarom het verschil tussen opeenvolgende metingen als maat voor de gewone ruis.",
          ],
          simpler: [
            "Denk aan de maandelijkse meterstand van de gasmeter. Je hebt elke maand maar één waarde. Hoeveel de stand van maand tot maand verspringt, vertelt hoe onrustig het verbruik gewoonlijk is.",
          ],
          ask: ["r1"],
        },
        {
          id: "pc",
          title: "p-kaart en c-kaart",
          teach: [
            "De p-kaart volgt het percentage foute stuks per steekproef, bijvoorbeeld per dag: 6 fout op 300 is p = 2%. De grenzen liggen op drie standaardafwijkingen van het gemiddelde percentage en hangen af van n, het aantal stuks. Wisselt n per dag, dan bewegen de grenzen mee: dat hoort zo.\n\nDe c-kaart telt fouten per eenheid van vaste grootte: krassen per autodak, lekken per 100 meter las. De grenzen volgen uit het gemiddelde aantal fouten.",
          ],
          why: [
            "Bij tellingen hangt de ruis af van hoeveel stuks of hoeveel ruimte je bekijkt. Een p-kaart rekent daarom per steekproef met een percentage, een c-kaart met fouten per eenheid van gelijke grootte.",
          ],
          simpler: [
            "Denk aan de gaten in het wegdek. Je kunt het deel van de straten tellen dat gaten heeft, of het aantal gaten per kilometer. Wat je telt en hoeveel weg je bekijkt, bepaalt welke maat eerlijk is.",
          ],
          ask: ["r2"],
        },
        {
          id: "pitfalls",
          title: "Valkuilen",
          teach: [
            "Valkuilen: een p-kaart bij heel weinig fouten, zoals 0,1% bij 100 stuks per dag, geeft een kaart vol nullen; dan is de tijd tussen fouten bijhouden nuttiger. Een X-bar-kaart op losse metingen, met een verzonnen steekproef van vijf opeenvolgende batches, geeft verkeerde grenzen en dus loos alarm of gemiste signalen.\n\nEn attributieve kaarten zien een verandering pas laat. Kun je meten in plaats van tellen, doe dat.",
          ],
          why: [
            "Een kaart werkt alleen als de data bij de aannames passen. Bij heel weinig fouten of verzonnen steekproeven geven de grenzen een verkeerd beeld, en leren operators de kaart te negeren.",
          ],
          simpler: [
            "Denk aan de regenmeter in de tuin die je maar op sommige dagen leegt. Staat er vaak niets in, dan zeggen de standen weinig. Zet je losse buien bij elkaar alsof ze bij elkaar horen, dan klopt het gemiddelde ook niet.",
          ],
          ask: ["r3"],
        },
        {
          id: "tree",
          title: "De keuzeboom",
          model: { id: 'eng.quality.chartchoice.tree', after: 0 },
          teach: [
            "In goede fabrieken hangt de keuzeboom naast het SPC-bord. Meetwaarden in steekproeven van 2 tot 10: X-bar/R. Losse meetwaarden: I-MR. Percentage fout: p-kaart. Aantal fouten per eenheid: c-kaart, of de u-kaart als de eenheden verschillen in grootte.\n\nEr bestaan nog varianten: de np-kaart telt het aantal foute stuks in plaats van het percentage, en de X-bar/S-kaart gebruikt de standaardafwijking in plaats van de range bij grotere steekproeven. Scherpe vraag bij elke kaart: “Waarom deze kaart, en wat gebeurt er als hij alarm geeft?”",
          ],
          why: [
            "De juiste kaart volgt uit het soort data en uit hoe de metingen worden gegroepeerd. Met die twee vragen als boom hoeft niemand de keuze opnieuw uit te vinden bij elke nieuwe kaart.",
          ],
          simpler: [
            "Denk aan de wegwijzer bij de splitsing in het bos. Je loopt niet blind: elk bordje vraagt waar je heen wilt en wijst het pad. Zo wijst de keuzeboom van data en groepering naar de kaart die past.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "paint",
          title: "Voorbeeld: de lakstraat",
          example: {
            kind: "faded",
            text: "Een lakstraat bij een metaalwarenfabriek. Elke dag worden alle gelakte panelen gecontroleerd, zo’n 400 per dag. Over 20 dagen is het gemiddelde foutpercentage 3,0% (vlekken, druipers, te dunne laag). De p-kaart daarvoor heeft grenzen van ongeveer 0,4% en 5,6%.",
            ask: "Dinsdag zijn er 26 foute panelen op 400, vrijdag 1 op 400. Welke dagen geven een signaal, en wat doe je met elk?",
            reveal: "Dinsdag: 26 op 400 is 6,5%, boven de 5,6%: een speciale oorzaak. Zoek wat er die dag anders was: een nieuwe lakbatch, de luchtvochtigheid, een verstopt spuitpistool.\n\nVrijdag: 1 op 400 is 0,25%, onder de 0,4%: ook een signaal, maar de goede kant op. Of er ging echt iets beter (leer ervan), of er werd die dag minder streng gecontroleerd. Beide zijn het uitzoeken waard.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Je hebt één meting per batch, dus geen X-bar-kaart. Zet het op een I-MR. En die afkeurtelling per dag gaat op een p-kaart, met grenzen die meebewegen met het aantal.”",
      recall: [
        {
          q: "Je wilt een kleine verschuiving in een proces met zo weinig mogelijk stuks ontdekken. Welke soort data kies je bij voorkeur?",
          options: [
            "Meetwaarden op een schaal, geen tellingen",
            "Tellingen van afgekeurde stuks per dag",
            "Het percentage klachten per maand",
            "Het aantal krassen per paneel in de fabriek",
          ],
          answer: "Meetwaarden op een schaal, geen tellingen",
          why: "Een meetwaarde zegt hoeveel, een telling alleen goed of fout. Zo zie je met meten een verschuiving eerder.",
        },
        {
          q: "Een fabriek maakt één batch per dag en meet daarvan één keer de dichtheid. De operator zet die meting in een grafiek, en ook het verschil met gisteren. Welke regelkaart is dat?",
          options: ["X-bar/R: gemiddelden van groepjes delen", "I-MR: losse waarden en hun sprong", "p-kaart: het percentage dat fout is", "c-kaart: het aantal fouten per stuk"],
          answer: "I-MR: losse waarden en hun sprong",
          why: "Er is maar één meting per dag, dus er valt niets te middelen. Het verschil met de vorige meting laat dan zien hoeveel het proces gewoonlijk schommelt. De I staat voor individueel, MR voor moving range: het verschil dat steeds meeschuift.",
        },
        {
          q: "Een drukkerij keurt iedere dag een stapel vellen: een vel is goed of fout. Ook telt ze de vlekken op een papierrol van 100 meter. Wat zet ze op haar regelkaarten, de grafieken die een proces volgen?",
          options: [
            "Vellen: losse metingen (I-MR). Vlekken: een gemiddelde (X-bar/R)",
            "Vellen: een gemiddelde (X-bar/R). Vlekken: een percentage (p-kaart)",
            "Vellen: een percentage (p-kaart). Vlekken: een aantal (c-kaart)",
            "Vellen: een aantal (c-kaart). Vlekken: losse metingen (I-MR)",
          ],
          answer: "Vellen: een percentage (p-kaart). Vlekken: een aantal (c-kaart)",
          why: "Een vel is helemaal goed of helemaal fout, dus je volgt welk deel van de stapel fout is. Op een rol kunnen veel vlekken zitten, dus daar volg je het aantal. Dat kan zo omdat de rollen even lang zijn. Gemiddelden en losse metingen horen bij maten.",
        },
        {
          q: "Een fabriek volgt haar processen met grafieken. In welke gevallen geeft zo’n grafiek een verkeerd beeld? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Ze volgt het percentage fout, en dat is bijna elke dag nul",
            "Ze maakt de grenzen ruimer op dagen met minder stuks",
            "Ze telt krassen op autodaken die even groot zijn",
            "Ze volgt losse metingen die scheef verdeeld zijn, en niemand heeft dat bekeken",
            "Ze volgt het gemiddelde van groepjes van vijf delen",
          ],
          answers: [
            "Ze volgt het percentage fout, en dat is bijna elke dag nul",
            "Ze volgt losse metingen die scheef verdeeld zijn, en niemand heeft dat bekeken",
          ],
          why: "Een rij nullen laat pas iets zien als het al misgaat. Bij scheve data vallen gewone metingen buiten de grenzen, dus krijg je loos alarm; een histogram laat dat vooraf zien. Ruimere grenzen bij minder stuks kloppen juist: een percentage uit weinig stuks schommelt meer.",
        },
        {
          q: "Een webwinkel controleert elke dag alle verzonden dozen: beschadigd of niet beschadigd. Hoeveel deuken een doos heeft, noteert niemand. De ene dag zijn het 200 dozen, de andere dag 900. Welke regelkaart past?",
          options: [
            "Een u-kaart: het aantal deuken per doos, want de aantallen verschillen per dag",
            "Een c-kaart: het aantal beschadigde dozen per dag",
            "Een X-bar/R-kaart: het gemiddelde van een grote steekproef",
            "Een p-kaart: het percentage beschadigde dozen, met grenzen die meebewegen",
          ],
          answer: "Een p-kaart: het percentage beschadigde dozen, met grenzen die meebewegen",
          why: "Per doos is het goed of fout, dus je volgt welk deel van de dozen fout is. Op een dag met weinig dozen liggen de grenzen verder uit elkaar. Een c-kaart van het aantal kan niet eerlijk vergelijken: op 900 dozen zijn er vanzelf meer fout. Een u-kaart past pas als je de deuken zelf telt.",
        },
        {
          q: "Op een p-kaart zet je elke dag welk percentage van de gecontroleerde panelen fout is. Vandaag zijn er maar 100 gecontroleerd in plaats van 400. Wat gebeurt er met de grenzen op de kaart?",
          options: [
            "Ze blijven gelijk, want het gemiddelde is gelijk",
            "Ze liggen verder uit elkaar door de kleinere steekproef",
            "Ze liggen dichter bij elkaar, omdat er minder fouten zijn",
            "De kaart mag die dag niet worden ingevuld",
          ],
          answer: "Ze liggen verder uit elkaar door de kleinere steekproef",
          why: "Bij 100 panelen schuift één fout paneel het percentage een heel procent op, bij 400 maar een kwart. Een kleine steekproef schommelt dus meer door toeval. Daarom worden de grenzen ruimer, anders krijg je alarm zonder dat er iets aan de hand is.",
        },
      ],
      practice: [
        {
          q: "Een bakkerij volgt vier dingen, elk op een eigen regelkaart: een grafiek die laat zien wanneer een proces verandert. Wat zet je op welke kaart?",
          kind: "match",
          pairs: [
            ["X-bar/R-kaart", "Elk uur de lengte van vier baguettes op rij"],
            ["I-MR-kaart", "Elke ochtend één keer de temperatuur van het deeg"],
            ["p-kaart", "Elke dag het deel van de taarten dat is afgekeurd"],
            ["c-kaart", "Per bakplaat, steeds even groot, hoeveel plekken zijn aangebrand"],
          ],
          why: "Lengte en temperatuur meet je. Vier baguettes op rij zijn een steekproef: X-bar/R. Eén meting per dag hoort op een I-MR-kaart. Taarten en plekken tel je. Een taart is goed of fout, dus daar volg je het percentage. Op één plaat kunnen veel plekken zitten, dus daar volg je het aantal.",
        },
      ],
      situation: {
        scene: "Je helpt een voedingsmiddelenfabriek met een Lean-project rond vulgewichten. Er hangt een X-bar/R-kaart voor het gewicht van zakken chips: de operator weegt elk uur vijf zakken achter elkaar. Daarnaast hangt een kaart met “klachten per week”, een getal tussen 0 en 3, met de grenzen van een X-bar-kaart erop.",
        ask: "Wat vraag je over de keuze van de kaarten?",
        model: "De gewichtskaart klopt: meetwaarden in steekproeven van vijf. Maar de klachtenkaart telt gebeurtenissen; daar past een c-kaart, of bij zo weinig klachten de tijd tussen klachten. Wie heeft die grenzen berekend, en hoe? En kunnen we bij de klachten iets meten in plaats van tellen, bijvoorbeeld het gewicht van de teruggestuurde zakken?",
        rubric: [
          "Bevestigt dat de X-bar/R-kaart past bij meetwaarden in steekproeven",
          "Herkent de klachten als telling: c-kaart of tijd tussen klachten",
          "Zoekt een meetwaarde in plaats van een telling",
        ],
      },
      sayIt: "Leg een kwaliteitsmedewerker in 60 seconden uit hoe hij kiest tussen een X-bar/R-, I-MR-, p- en c-kaart.",
      terms: [
        {
          term: "Continue data",
          def: "Variables data: meetwaarden op een schaal, zoals mm, bar of seconden.",
        },
        {
          term: "Attributieve data",
          def: "Attribute data: tellingen, zoals goed of fout of het aantal krassen.",
        },
        {
          term: "I-MR-kaart",
          def: "Kaart voor losse metingen: elke meting en het verschil met de vorige; de grenzen komen uit het gemiddelde en de gemiddelde MR.",
        },
        {
          term: "p-kaart",
          def: "Kaart voor het percentage foute stuks per steekproef; de grenzen bewegen mee met het aantal stuks.",
        },
        {
          term: "c-kaart",
          def: "Kaart voor het aantal fouten per eenheid van vaste grootte; de grenzen volgen uit het gemiddelde aantal fouten.",
        },
      ],
    },
    {
      id: "eng.quality.spcpractice",
      gist: "Zet de grenzen vast uit een fase 1-studie; elke extra regel vangt kleine verschuivingen eerder, maar geeft meer loos alarm.",
      title: "SPC in de praktijk: steekproeven, grenzen en loos alarm",
      pre: [
        {
          q: "Een regelkaart geeft alarm als een punt buiten de grenzen valt. Bij een proces waarin niets verandert, valt 99,73% van de punten erbinnen. Hoe vaak krijg je dan gemiddeld toch een loos alarm?",
          options: [
            "Eens per 370 punten",
            "Eens per 20 punten",
            "Eens per 100 punten",
            "Niet, want er verandert niets",
          ],
          answer: "Eens per 370 punten",
          why: "Buiten de grenzen valt 0,27% van de punten: gemiddeld één op de 370. Dat is de prijs van een alarm. Met smallere grenzen krijg je vaker loos alarm, met ruimere mis je echte veranderingen. Vandaar deze keuze, op drie standaardafwijkingen van het gemiddelde.",
        },
      ],
      parts: [
        {
          id: "setup",
          title: "Steekproef en vaste grenzen",
          teach: [
            "Twee keuzes bij het opzetten maken of breken een kaart. Een rationele steekproef (rational subgroup) bevat delen die onder zo gelijk mogelijke omstandigheden zijn gemaakt, zoals vijf op rij uit één holte. De grenzen komen uit een fase 1-studie (Phase I study): 20 tot 25 steekproeven, punten met een bekende speciale oorzaak eruit, en dan vastzetten. In fase 2 bewaak je met die vaste grenzen.\n\nGrenzen die je elke week herberekent, schuiven mee met het probleem.",
          ],
          why: [
            "Een rationele steekproef bevat alleen korte-termijnruis, dus de range blijft klein en de grenzen blijven scherp. Vaste grenzen uit fase 1 laten een verschuiving zien in plaats van de verschuiving mee te nemen.",
          ],
          simpler: [
            "Denk aan de streepjes op de muur waarmee de lengte van kinderen wordt bijgehouden. Zet je het streepje bij elke meting op de nieuwste stand, dan zie je de groei nooit. Vaste referentiepunten maken verschil zichtbaar.",
          ],
          ask: ["r0"],
        },
        {
          id: "arl",
          title: "Loos alarm en ARL",
          teach: [
            "Elke regel geeft soms loos alarm (false alarm): een signaal terwijl er niets veranderd is. De ARL (average run length, gemiddelde runlengte) zegt na hoeveel punten dat gemiddeld gebeurt. Met alleen de regel “één punt buiten 3σ” is dat zo’n 370 punten.\n\nDe vier Western Electric-regels (1956) voegen patronen toe: 2 van 3 punten voorbij 2σ, 4 van 5 voorbij 1σ, 8 op rij aan één kant. Met alle vier aan daalt de ARL naar zo’n 92 punten (Champ en Woodall, 1987).",
          ],
          why: [
            "Elke regel is gevoelig voor toeval: soms lijkt een patroon op een signaal terwijl er niets veranderde. Meer regels vangen kleine verschuivingen eerder, maar tellen hun kansen op loos alarm bij elkaar op.",
          ],
          simpler: [
            "Denk aan de babyfoon. Zet je die gevoeliger, dan hoor je het kuchje eerder, maar ook de kat veroorzaakt dan alarm. Gevoeligheid en loos alarm gaan hand in hand.",
          ],
          ask: ["r1"],
        },
        {
          id: "falsealarm",
          title: "Loos alarm tegengaan",
          teach: [
            "Loze alarmen tellen op over de kaarten. Tien kaarten met elk 8 punten per dag en alle vier de regels aan geven bijna één loos alarm per dag, ergens in de fabriek. Operators leren dan snel de kaarten te negeren.\n\nDe andere kant: de extra regels zien een kleine verschuiving veel eerder dan de 3σ-regel alleen. Zet ze dus aan waar een kleine verschuiving telt, zoals bij een veiligheidskenmerk, en houd elders de ene regel.",
          ],
          why: [
            "Loze alarmen tellen op over alle kaarten en regels. Als operators merken dat de meeste alarmen niets opleveren, negeren ze ook het alarm dat echt is, dus het aantal regels en kaarten moet bij het belang passen.",
          ],
          simpler: [
            "Denk aan de herder die telkens wolf roept. Na veel valse meldingen komt niemand meer kijken, ook niet als de wolf er echt is. Alarmen die te vaak afgaan, verliezen hun waarde.",
          ],
          ask: ["r2"],
        },
        {
          id: "precontrol",
          title: "Pre-control",
          model: { id: 'eng.quality.spcpractice.precontrol', after: 0 },
          teach: [
            "Pre-control is een eenvoudig alternatief: groen is de middelste helft van de tolerantie, geel de buitenste kwarten, rood buiten spec. Twee keer geel op rij, of één keer rood: stoppen. Twee keer geel aan dezelfde kant: bijstellen. Aan elke kant één: te veel spreiding, en dan helpt bijstellen niet. Bedacht bij adviesbureau Rath & Strong (1954), later gepromoot door Dorian Shainin.\n\nCritici, onder anderen Ledolter en Swersey (1997), vinden het vooral bruikbaar bij heel capabele processen; bij een matige Cpk leidt het tot bijsturen op ruis.",
          ],
          why: [
            "Pre-control kijkt alleen naar de plek in de tolerantie, niet naar de spreiding van het proces. Dat werkt als het proces ruim binnen de tolerantie blijft; bij een krap proces reageert het op ruis en stuurt het onnodig bij.",
          ],
          simpler: [
            "Denk aan het verkeerslicht. Groen betekent doorrijden, oranje opletten, rood stoppen. Het licht kijkt alleen naar de stand van het verkeer, niet naar hoe druk de kruising normaal is.",
          ],
          ask: ["r3"],
        },
        {
          id: "rollout",
          title: "Uitrol en automatisch meten",
          teach: [
            "Bij een SPC-uitrol vraagt een expert eerst: welke kenmerken? Niet alles op een kaart, alleen kenmerken uit het control plan (het document dat per kenmerk vastlegt hoe het wordt bewaakt) die de klant raken of die een procesverandering het eerst laten zien, zoals een perskracht of een temperatuur.\n\nAutomatisch meten verandert het spel. Met een meting per seconde hangen opeenvolgende punten aan elkaar (autocorrelatie, autocorrelation), en geven gewone grenzen steeds alarm. Dan zijn andere methodes nodig, en een statisticus.",
          ],
          why: [
            "Niet elk kenmerk verdient een kaart, want elke kaart kost aandacht. Bij heel vaak meten lijken opeenvolgende waarden op elkaar, waardoor gewone grenzen te nauw worden en alarm geven zonder reden.",
          ],
          simpler: [
            "Denk aan de webcam in de tuin die elke seconde foto’s maakt. Opeenvolgende foto’s lijken sterk op elkaar. Behandel je ze als losse waarnemingen, dan lijkt de kleinste verandering telkens gewichtig.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "castings",
          title: "Voorbeeld: de gieterij",
          example: {
            kind: "faded",
            text: "Een aluminiumgieterij (een fabriek die gesmolten aluminium in stalen matrijzen giet) heeft 15 X-bar/R-kaarten, elk met 8 steekproeven per dag en alle vier de Western Electric-regels aan. Dat geeft zo’n 1,3 loze alarmen per dag bij een stabiel proces.\n\nDe teamleiders zeggen “die kaarten geven toch altijd loos alarm” en reageren niet meer.",
            ask: "Wat verandert er in het aantal loze alarmen als je alleen de 3σ-regel gebruikt, en wat adviseer je?",
            reveal: "Dan zijn het er zo’n 0,3 per dag: ongeveer eens per drie dagen. Weinig genoeg om elk alarm echt te bekijken.\n\nAdvies: alle vier de regels alleen op de twee of drie kenmerken waar een kleine verschuiving telt, zoals de wanddikte van een drukdicht huis; op de rest de ene 3σ-regel. Check met het control plan of alle 15 kaarten nodig zijn. En laat elk alarm eindigen in een notitie: wat gevonden, wat gedaan.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Vijftien kaarten met alle regels aan, dat is elke dag een loos alarm. Geen wonder dat niemand meer kijkt. Alle vier de regels alleen waar een kleine verschuiving pijn doet.”",
      recall: [
        {
          q: "Een operator volgt een machine op een grafiek met twee alarmgrenzen. De teamleider berekent die grenzen iedere maandag opnieuw, uit de metingen van vorige week. De machine slijt langzaam. Wat gebeurt er?",
          options: [
            "De grafiek wordt met de weken nauwkeuriger",
            "De slijtage valt niet op in de grafiek",
            "De grafiek geeft veel vaker loos alarm",
            "Niets bijzonders, zolang de formule goed is",
          ],
          answer: "De slijtage valt niet op in de grafiek",
          why: "De grenzen schuiven iedere week met de slijtage mee, dus er komt geen punt buiten. Reken de grenzen één keer uit in een rustige periode en laat ze staan. Dan zie je dat de metingen langzaam wegdrijven.",
        },
        {
          q: "Een regelkaart geeft alarm als een punt buiten de grenzen valt. Een fabriek zet daar alle extra regels bij aan, zoals “zeven punten op rij omhoog”. Het proces zelf verandert niet. Waarom komen er toch vaker loze alarmen?",
          options: [
            "Elke regel heeft een eigen kans op loos alarm",
            "De regels meten de spreiding van het proces opnieuw",
            "De grenzen worden smaller van de extra regels",
            "Operators letten door de regels beter op",
          ],
          answer: "Elke regel heeft een eigen kans op loos alarm",
          why: "Elke regel gaat soms af door puur toeval. Zet je er meer aan, dan tellen die kansen op. Mensen zoeken dan steeds naar niets en geloven de kaart niet meer. Kies daarom de regels die passen bij wat er in dit proces mis kan gaan.",
        },
        {
          q: "Operators krijgen op hun regelkaarten vaak loos alarm: een signaal terwijl er niets veranderd is. Wat vermindert dat zonder echte signalen te missen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Op de kaarten de strengste regels aanzetten",
            "Extra regels alleen gebruiken waar een kleine verschuiving telt",
            "De grenzen verruimen tot de specgrenzen",
            "Minder kaarten, voor kenmerken die de klant raken",
            "De grenzen wekelijks opnieuw berekenen",
          ],
          answers: [
            "Extra regels alleen gebruiken waar een kleine verschuiving telt",
            "Minder kaarten, voor kenmerken die de klant raken",
          ],
          why: "Elke extra regel gaat ook weleens af door toeval. Heb je er veel, op veel kaarten, dan hoort niemand het echte alarm nog. Ruime grenzen geven ook rust, maar dan mis je wat er echt verandert. Grenzen die wekelijks meeschuiven, verbergen een langzame verslechtering.",
        },
        {
          q: "Je bewaakt een maat van 50 ±0,4 mm met pre-control, een methode met de zones groen, geel en rood. Een deel meet 50,3 mm. Het volgende deel meet 50,1 mm. Wat doe je?",
          hint: "Bepaal eerst van elk deel de kleur. Groen is niet de hele tolerantie.",
          options: [
            "Stoppen, want 50,3 mm ligt buiten de groene zone",
            "Bijstellen, want beide delen zijn dikker dan 50 mm",
            "Doorgaan, want na geel kwam meteen weer groen",
            "Doorgaan, want beide delen vallen in de groene zone",
          ],
          answer: "Doorgaan, want na geel kwam meteen weer groen",
          why: "Groen is de middelste helft van de tolerantie: 49,8 tot 50,2 mm. De 50,3 is dus geel. Dan meet je meteen het volgende deel, en dat is groen, dus je gaat door. Je stopt pas bij twee keer geel op rij of één keer rood. Stel je eerder bij, dan reageer je op toeval.",
        },
        {
          q: "Een sensor meet elke seconde een temperatuur. De grenzen op de regelkaart zijn berekend zoals bij één steekproef per uur. De kaart geeft de hele dag alarm, terwijl het product in orde is. Wat is de waarschijnlijke reden?",
          options: [
            "De sensor moet gekalibreerd worden",
            "De grenzen zijn met de verkeerde constante berekend",
            "Het proces is instabiel en moet stoppen",
            "Opeenvolgende metingen hangen samen",
          ],
          answer: "Opeenvolgende metingen hangen samen",
          why: "Na één seconde is de temperatuur bijna gelijk aan de vorige; dat heet autocorrelatie. De grenzen komen uit die kleine verschillen en worden te smal, terwijl de temperatuur over de dag gewoon op en neer gaat. Meet minder vaak, of kies een methode die hiervoor gemaakt is.",
        },
        {
          q: "Op een lijn hangen regelkaarten: grafieken die alarm geven als een proces verandert. Ze geven vaak alarm terwijl er niets aan de hand is. De operators kijken er niet meer naar. Wat is daarvan het gevaar?",
          options: [
            "De grenzen op de kaart worden vanzelf ruimer",
            "Een echt signaal valt niemand meer op",
            "De kaart gaat zelf minder vaak alarm geven",
            "De regels op de kaart gaan vanzelf uit",
          ],
          answer: "Een echt signaal valt niemand meer op",
          why: "Het is als een autoalarm dat iedere nacht afgaat: niemand kijkt nog uit het raam. Verandert er echt iets, dan merk je het pas aan de afkeur. Zorg daarom voor minder kaarten en minder regels, zodat een alarm weer iets betekent.",
        },
      ],
      practice: [
        {
          q: "Je zet een regelkaart op: een grafiek die alarm geeft als een proces verandert. Wat betekent elk begrip dat je daarbij tegenkomt?",
          kind: "match",
          pairs: [
            ["Rationele steekproef", "Een groepje delen, gemaakt onder zo gelijk mogelijke omstandigheden"],
            ["Fase 1-studie", "Eerst een periode meten om de grenzen te bepalen en vast te zetten"],
            ["ARL (average run length)", "Hoeveel punten het gemiddeld duurt tot het alarm afgaat"],
            ["Autocorrelatie", "Metingen na elkaar die op elkaar lijken, zoals bij langzaam opwarmen"],
          ],
          why: "Een kaart geeft pas goed alarm als je weet wat normaal is. Daarom neem je delen die onder gelijke omstandigheden zijn gemaakt en zet je de grenzen vast in een rustige periode. De ARL zegt hoe snel je iets merkt. Lijken metingen sterk op de vorige, dan kloppen gewone grenzen niet.",
        },
      ],
      situation: {
        scene: "Een fabrikant van remonderdelen heeft net 40 nieuwe regelkaarten ingevoerd: op elk kenmerk van de tekening één. De operators klagen dat ze de helft van hun tijd kaarten invullen, en de kaarten geven samen meerdere keren per dienst alarm, meestal zonder dat er iets te vinden is.",
        ask: "Wat vraag je om dit werkbaar te maken?",
        model: "Welke kenmerken raken de klant of laten een procesverandering het eerst zien, volgens het control plan en de FMEA? Daar houden we kaarten; de rest gaat naar een lagere meetfrequentie. Hoeveel regels staan er aan per kaart? Met 40 kaarten en alle Western Electric-regels krijg je bijna zeker meerdere loze alarmen per dienst. En hoe zijn de steekproeven en grenzen bepaald?",
        rubric: [
          "Wil minder kaarten, gekozen via control plan en FMEA",
          "Legt het verband tussen aantal kaarten, regels en loos alarm",
          "Vraagt hoe steekproeven en grenzen zijn bepaald",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom 40 regelkaarten niet beter zijn dan 8, en wat loze alarmen kosten.",
      terms: [
        {
          term: "Rationele steekproef",
          def: "Rational subgroup: delen gemaakt onder zo gelijk mogelijke omstandigheden, zodat de range alleen korte-termijnruis bevat.",
        },
        {
          term: "Fase 1-studie",
          def: "Phase I study: 20 tot 25 steekproeven om de regelgrenzen te bepalen en vast te zetten.",
        },
        {
          term: "Loos alarm",
          def: "False alarm: een signaal op de kaart terwijl er niets veranderd is. Ook elk ander alarm zonder echte fout.",
        },
        {
          term: "ARL",
          def: "Average run length: na hoeveel punten een kaart gemiddeld een signaal geeft; bij één 3σ-regel zo’n 370.",
        },
        {
          term: "Pre-control",
          def: "Bijsturen met zones in de tolerantie: groen de middelste helft, geel de buitenste kwarten, rood buiten spec.",
        },
        {
          term: "Autocorrelatie",
          def: "Autocorrelation: opeenvolgende metingen die samenhangen, zoals bij heel vaak automatisch meten; gewone grenzen geven dan te veel alarm.",
        },
      ],
    },
    {
      id: "eng.quality.nonconform",
      gist: "Zet afwijkend product in quarantaine, ga bij inperking terug tot de laatste goede meting, en leg de beslissing vast in een afwijkingsrapport (NCR).",
      title: "Afwijkend product: quarantaine, inperking en NCR",
      pre: [
        {
          q: "Een operator ontdekt om 14:00 dat een maat buiten spec zit, sinds een onbekend moment. De laatste goede meting was om 10:00. Welke delen zet je apart?",
          options: [
            "Alleen het deel dat hij zelf net gemeten heeft",
            "Alle delen sinds de laatste goede meting",
            "Alle delen uit de ploegen van vandaag",
            "Nog niets: eerst moet de oorzaak gevonden zijn",
          ],
          answer: "Alle delen sinds de laatste goede meting",
          why: "Alles na 10:00 kan fout zijn. Eerst die delen veiligstellen, dan pas de oorzaak zoeken.",
        },
      ],
      parts: [
        {
          id: "quarantine",
          title: "Quarantaine",
          teach: [
            "Een afwijkend deel dat ontdekt is, moet eerst stoppen met bewegen. Quarantaine (quarantine) betekent: apart zetten en duidelijk markeren, meestal met een rood label, in een rode bak of in een afgesloten kooi, zodat niemand het per ongeluk verder stuurt.\n\nISO 9001, de internationale norm voor kwaliteitsmanagement, eist in paragraaf 8.7 dat afwijkend product wordt herkend en beheerst, zodat het niet onbedoeld wordt gebruikt of geleverd.",
          ],
          why: [
            "Een afwijkend deel dat blijft rondlopen, kan onbedoeld worden ingebouwd of geleverd. Door het meteen apart te zetten en zichtbaar te markeren, maak je verwarring met goede delen onmogelijk.",
          ],
          simpler: [
            "Denk aan de bedorven appel in de fruitschaal. Haal je de appel meteen eruit, dan blijft de rest goed. Blijft de appel liggen, dan wordt die meegegeten of tast die de andere appels aan.",
          ],
          ask: ["r0"],
        },
        {
          id: "containment",
          title: "Inperking",
          teach: [
            "Inperking (containment) is de snelle actie om de klant te beschermen zolang je de oorzaak nog niet kent. Je gaat terug tot de laatste goede meting en zet alles daarna in quarantaine: bij de machine, in het magazijn, onderweg en bij de klant.\n\nDaarna sorteer je: elk deel controleren, vaak met extra mensen of een extern sorteerbedrijf. De grootste vergissing is te kort teruggaan, “alleen de bak van vanochtend”, terwijl de fout gisteren al begon.",
          ],
          why: [
            "Zolang de oorzaak onbekend is, weet je niet wanneer de fout begon. Daarom ga je terug tot het laatste moment waarop het zeker goed was, en neem je alles daarna mee.",
          ],
          simpler: [
            "Denk aan de terugroepactie voor babyvoeding. Je haalt alle potjes terug vanaf de datum waarop de fout mogelijk begon, ook die al in de winkel en bij de klant staan. Te kort terughalen laat gevaarlijke potjes achter.",
          ],
          ask: ["r1"],
        },
        {
          id: "ncr",
          title: "Het afwijkingsrapport",
          teach: [
            "Alles komt in een afwijkingsrapport (nonconformance report, NCR): wat, hoeveel, welk ordernummer, wie het ontdekte, en welke beslissing. De mogelijke beslissingen: afkeuren (schroot), nabewerken (rework) tot het deel weer aan de tekening voldoet, repareren tot het bruikbaar is maar niet volgens tekening, of gebruiken zoals het is (“use as is”) met een deviatie van de klant.\n\nNabewerken en repareren lijken op elkaar, maar alleen nabewerken levert weer een deel volgens tekening op.",
          ],
          why: [
            "Een beslissing zonder vastlegging is later niet te herleiden. Het rapport legt vast wat er was en wat er met het deel gebeurde, zodat de klant en het team het kunnen terugvinden.",
          ],
          simpler: [
            "Denk aan het schadeformulier van de verzekering. Daarop staat wat er stuk is, hoeveel schade, wie het zag en wat er besloten wordt. Zonder formulier is er later gedoe over wat er echt gebeurde.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "mrb",
          title: "Wie beslist: de MRB",
          teach: [
            "Wie beslist? In veel fabrieken een MRB (material review board): kwaliteit, productie en engineering samen, soms met inkoop. Ze wegen functie, risico en kosten. Een veiligheidskenmerk geef je nooit zonder de klant vrij.\n\nBronnen die naar de Amerikaanse kwaliteitsvereniging ASQ verwijzen, noemen kosten van slechte kwaliteit (cost of poor quality) die bij veel bedrijven kunnen oplopen tot 15 à 20% van de omzet, bij sommige tot 40%. Dat zijn ruwe schattingen uit tweede hand, maar wel een reden om het te meten.",
          ],
          why: [
            "Een beslissing over afwijkend product raakt functie, risico en kosten tegelijk. Verschillende afdelingen aan tafel kijken vanuit elk hun hoek, en een veiligheidskenmerk blijft bij de klant.",
          ],
          simpler: [
            "Denk aan de vergadering van de flatbewoners over de kapotte lift. Techniek, bewoners en eigenaar wegen samen kosten en risico. Alleen de goedkoopste oplossing kiezen kan later veel duurder uitvallen.",
          ],
          ask: ["r3"],
        },
        {
          id: "waiting",
          title: "Wachten op een beslissing",
          teach: [
            "Een bekend beeld bij een Lean-scan: de rode kooi die vol staat met “even wachten op een beslissing”, wekenlang. Elk deel daarin is geld en ruimte, en informatie die veroudert: na drie weken weet niemand meer van welke machine het kwam.\n\nScherpe vragen: “Hoe oud is het oudste deel in quarantaine? Wie beslist, en binnen hoeveel dagen?”",
          ],
          why: [
            "Delen die wachten kosten ruimte en geld, en hun geschiedenis vervaagt. Een vaste termijn en een eigenaar dwingen een beslissing af voordat de informatie weg is.",
          ],
          simpler: [
            "Denk aan de rommella waarin de kapotte spullen liggen die je later wilt repareren. Elk ding neemt plaats in, en na jaren weet niemand meer waarvan het was. Zonder moment om te beslissen blijft de la vol.",
          ],
          ask: ["r4"],
        },
        {
          id: "turning",
          title: "Voorbeeld: de draaierij",
          example: {
            kind: "worked",
            text: "Bij een draaierij meet de operator om 14:00 een boring van 12,025 mm, terwijl de bovengrens 12,018 mm is. De laatste goede meting was om 10:00. De machine maakt 30 delen per uur, dus zo’n 120 delen zijn verdacht: 85 liggen nog bij de machine, 35 staan al in het magazijn.\n\nInperking: machine stoppen, alle 120 in quarantaine met een rood label, het magazijn blokkeert de partij in het systeem. Sorteren met een kaliber, 30 seconden per deel: een uur werk. Uitkomst: 22 delen buiten spec. NCR aangemaakt. MRB-besluit: nabewerken kan niet, want het gat is al te groot, dus 22 delen afkeur.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Laatste goede meting was om tien uur? Dan gaat alles van daarna in quarantaine, ook wat al in het magazijn staat. Eerst inperken, dan de oorzaak.”",
      recall: [
        {
          q: "Een operator vindt een deel dat buiten spec zit. Wat doe je direct met dat deel?",
          options: [
            "Het deel meteen als schroot afkeuren zonder rapport",
            "Doorsturen naar de volgende stap met een notitie op het deel",
            "Bij de machine laten liggen tot de ploegleider komt",
            "Apart zetten en duidelijk markeren",
          ],
          answer: "Apart zetten en duidelijk markeren",
          why: "Een fout deel ziet er vaak uit als een goed deel. Ligt het los bij de machine, dan pakt iemand het zo mee. Op een vaste plek met een label kan dat niet. Wat ermee gebeurt, beslis je daarna, met een rapport erbij.",
        },
        {
          q: "Een fout is ontdekt en niemand kent de oorzaak. Wat is het doel van de inperking die je meteen start?",
          hint: 'Inperken is niet oplossen. Wat kan er met de delen gebeuren terwijl het team nog zoekt?',
          options: [
            "De klant beschermen zolang de oorzaak onbekend is",
            "Zo snel mogelijk de oorzaak van de fout vinden",
            "De ploeg met de fout aanwijzen",
            "Het afwijkingsrapport netjes invullen",
          ],
          answer: "De klant beschermen zolang de oorzaak onbekend is",
          why: "Een oorzaak zoeken kan weken duren, en al die tijd kunnen er foute delen naar de klant. Daarom houd je verdachte delen eerst vast en sorteer je ze. Dat lost niets op, maar het geeft je de tijd om goed te zoeken.",
        },
        {
          q: "Je vindt een bak met delen die niet goed zijn en schrijft een afwijkingsrapport. Wat zet je erin? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Wat er mis is, en bij hoeveel delen",
            "De verkoopprijs van het deel",
            "Het ordernummer",
            "Wie de fout ontdekte",
            "Wie volgens jou de schuld heeft",
            "Wat er over de delen is besloten",
          ],
          answers: [
            "Wat er mis is, en bij hoeveel delen",
            "Het ordernummer",
            "Wie de fout ontdekte",
            "Wat er over de delen is besloten",
          ],
          why: "Iemand anders moet later kunnen zien om welke delen het gaat, wat eraan mankeert en wat er is besloten. De ontdekker staat erbij omdat je hem vragen kunt stellen. Een schuldige noemen is een gok, en daarna meldt niemand meer iets. De verkoopprijs helpt hier niet.",
        },
        {
          q: "Een partij delen wijkt af op een punt dat de veiligheid raakt. Kwaliteit, productie en engineering willen ze samen toch gebruiken. Wie moet dat eerst goedkeuren?",
          hint: 'De delen voldoen niet aan de eis. Van wie is die eis, en hoe leg je zijn antwoord vast?',
          options: [
            "De ploegleider die de delen heeft beoordeeld",
            "De inkoper die deze delen heeft besteld",
            "De klant, die de afwijking schriftelijk toestaat",
            "De operator die de fout heeft ontdekt",
          ],
          answer: "De klant, die de afwijking schriftelijk toestaat",
          why: "De klant heeft de eis gesteld en gebruikt het product. Alleen hij weet wat er met een afwijkend deel mis kan gaan. Het eigen team (de MRB) mag dus voorstellen om de delen te gebruiken, maar bij veiligheid niet zelf beslissen. De toestemming heet een deviatie.",
        },
        {
          q: "De rode kooi, de afgesloten plek voor verdachte delen, staat al weken vol. Met welke vraag aan de afdeling krijg je hem het snelst leeg?",
          options: [
            "“Door welke fout komen de meeste delen hier terecht?”",
            "“Wie beslist over het oudste deel, en op welke dag?”",
            "“Kan de kooi groter, zodat er weer plek is?”",
            "“Wie heeft deze delen hier neergezet, en waarom?”",
          ],
          answer: "“Wie beslist over het oudste deel, en op welke dag?”",
          why: "Delen blijven liggen omdat niemand een besluit neemt. Een naam en een datum dwingen dat af, voordat iedereen vergeten is van welke machine ze kwamen. Naar de oorzaak zoeken is goed voor later: er komen dan minder delen bij, maar deze liggen er nog.",
        },
        {
          q: "Een operator meet een deel dat niet goed is. Hij weet niet sinds wanneer het misgaat. In welke volgorde pakt hij het aan?",
          kind: "order",
          items: [
            "Het deel in quarantaine zetten",
            "Terug tot de laatste goede meting en alles daarna in quarantaine zetten",
            "De verdachte delen sorteren",
            "Een afwijkingsrapport maken met de beslissing",
          ],
          why: "Eerst zorg je dat dit deel niet verder gaat. Dan zoek je uit welke delen ook fout kunnen zijn: alles na de laatste goede meting. Pas als die apart staan, kun je sorteren. En pas na het sorteren weet je wat je in het rapport moet beslissen.",
        },
      ],
      practice: [
        {
          q: "Een operator vindt een fout deel en daarna vallen deze woorden. Wat betekent elk?",
          kind: "match",
          pairs: [
            ["Quarantaine", "Verdachte delen apart zetten en markeren"],
            ["Inperking", "De klant beschermen terwijl de oorzaak onbekend is"],
            ["Nabewerken", "Het deel weer aan de tekening laten voldoen"],
            ["MRB", "Kwaliteit, productie en engineering die samen beslissen"],
          ],
          why: "Eerst moet het deel stil blijven liggen, zodat het niet per ongeluk verder gaat. Dan kijk je breder: kan de klant er ook zulke hebben? Pas daarna beslis je over de delen zelf. Dat doet een groepje samen, omdat ieder iets anders ziet: kwaliteit, kosten, techniek.",
        },
      ],
      situation: {
        scene: "Je doet een Lean-scan bij een plaatbewerker. In de hoek staan drie rode kooien vol delen in quarantaine. Op sommige labels staat een datum van zeven weken geleden. Niemand weet precies wie erover beslist.",
        ask: "Wat vraag je, en wat stel je voor?",
        model: "Hoeveel delen en welke waarde staan hier, en hoe oud is het oudste? Wie beslist nu over vrijgeven, nabewerken of afkeuren? Ik zou een vaste MRB voorstellen, bijvoorbeeld twee keer per week een kwartier met kwaliteit, productie en engineering, met als regel dat niets langer dan vijf werkdagen in quarantaine staat. En elke NCR krijgt een eigenaar.",
        rubric: [
          "Vraagt naar hoeveelheid, waarde en ouderdom van de quarantaine",
          "Vraagt wie beslist",
          "Stelt een vast ritme (MRB) met een termijn en een eigenaar voor",
        ],
      },
      sayIt: "Leg een nieuwe teamleider in 60 seconden uit wat hij doet als een operator een afwijkend deel vindt, van quarantaine tot NCR.",
      terms: [
        {
          term: "Quarantaine",
          def: "Verdachte of afwijkende delen apart zetten en markeren, zodat niemand ze verder stuurt.",
        },
        {
          term: "Inperking",
          def: "Containment: snel alle verdachte delen veiligstellen en sorteren om de klant te beschermen.",
        },
        {
          term: "Afwijkingsrapport",
          def: "Nonconformance report (NCR): vastlegging van wat er afwijkt, hoeveel, en welke beslissing.",
        },
        {
          term: "Nabewerken",
          def: "Rework: een afwijkend deel bewerken tot het weer aan de tekening voldoet.",
        },
        {
          term: "MRB",
          def: "Material review board: kwaliteit, productie en engineering die samen over afwijkend product beslissen.",
        },
      ],
    },
    {
      id: "eng.quality.fmea",
      gist: "Een FMEA vindt risico's vóór de start met scores voor ernst, kans en detectie; alleen een ontwerpwijziging verlaagt de ernst.",
      title: "FMEA: risico’s vóór de start",
      pre: [
        {
          q: "In een risicoanalyse krijgt elke fout van 1 tot 10 een score voor ernst, kans en detectie. Fout 1 scoort 10, 4 en 3: vermenigvuldigd 120. Fout 2 scoort 4, 6 en 6: vermenigvuldigd 144. Welke pak je eerst aan?",
          options: [
            "Fout 1, want ernst 10 gaat voor",
            "Fout 2, want die heeft het hoogste getal",
            "Allebei even hard",
            "Geen van beide, ze zitten allebei onder de 200",
          ],
          answer: "Fout 1, want ernst 10 gaat voor",
          why: "Een ernst van 9 of 10 betekent een veiligheids- of wettelijk risico. Daar komt actie op, hoe laag het vermenigvuldigde getal (de RPN) ook is.",
        },
      ],
      parts: [
        {
          id: "scope",
          title: "Wat is een FMEA?",
          teach: [
            "Een FMEA (failure mode and effects analysis) is een gestructureerde teamsessie om risico’s vóór de start op papier te vinden, in plaats van bij de klant. Een PFMEA (proces-FMEA) kijkt naar elke processtap; een DFMEA (design-FMEA) naar elke ontwerpfunctie.\n\nPer regel vraagt het team: hoe kan het misgaan (de faalwijze), wat gebeurt er dan (het effect), waarom zou het gebeuren (de oorzaak), en wat doen we al om het te voorkomen of te ontdekken (de beheersmaatregelen, controls)?",
          ],
          why: [
            "Op papier kost een fout niets, bij de klant veel. Door per stap te vragen wat er mis kan gaan, wat het effect is en wat al gebeurt, vind je risico’s terwijl veranderen nog goedkoop is.",
          ],
          simpler: [
            "Denk aan het draaiboek van de bruiloft. Vooraf bedenk je wat kan misgaan, wat dan gebeurt en wat je er alvast aan doet. Op de dag zelf is regenen op de tafels veel lastiger op te lossen.",
          ],
          ask: ["r4"],
        },
        {
          id: "scores",
          title: "Ernst, kans en detectie",
          teach: [
            "Elke regel krijgt drie scores van 1 tot 10. Ernst (severity): hoe erg het effect is; 9 of 10 is veiligheid of wetgeving. Kans op optreden (occurrence): hoe waarschijnlijk de oorzaak is. Detectie (detection): hoe groot de kans is dat we het vinden voordat het de deur uitgaat.\n\nLet op: detectie is omgekeerd. 1 betekent vrijwel zeker gevonden, 10 geen kans. Het klassieke risicogetal is de RPN = S × O × D, van 1 tot 1.000.",
          ],
          why: [
            "Een risico heeft drie kanten: hoe erg, hoe vaak en hoe laat je het merkt. Door ze apart te scoren, zie je waar de zwakte zit, en de omgekeerde detectieschaal bewaakt dat een hoog getal altijd slecht betekent.",
          ],
          simpler: [
            "Denk aan het lek in het dak. Hoe erg is het water in huis, hoe vaak regent het zo hard, en hoe snel merk je de druppels op zolder? Elke vraag krijgt eigen score, en samen zeggen ze hoe gevaarlijk het lek is.",
          ],
          ask: ["r0", "r1"],
        },
        {
          id: "rpn",
          title: "RPN en Action Priority",
          teach: [
            "De RPN heeft nadelen: heel verschillende risico’s krijgen hetzelfde getal, en teams leren net onder de drempel voor actie te scoren.\n\nHet AIAG-VDA FMEA-handboek (2019, de gezamenlijke Amerikaanse en Duitse automotive-standaard) heeft hem vervangen door Action Priority (AP): hoog, midden of laag, uit een tabel die eerst naar ernst kijkt, dan kans op optreden, dan detectie. Veel fabrieken laten nog allebei zien.",
          ],
          why: [
            "Een product van drie scores verbergt welke score hoog is. Action Priority kijkt daarom eerst naar de ernst, zodat een ernstig risico niet verdwijnt achter een laag getal.",
          ],
          simpler: [
            "Denk aan de kleuren van het reisadvies: groen, oranje of rood. De kleur zegt meteen hoe ernstig het is, in plaats van dat je de reden uit rekenwerk moet halen.",
          ],
          ask: ["r5"],
        },
        {
          id: "levers",
          title: "Welke maatregel verlaagt welke score?",
          model: { id: 'eng.quality.fmea.levers', after: 0 },
          teach: [
            "Elke score heeft zijn eigen hefboom. Alleen een ontwerpwijziging verlaagt de ernst, want ernst gaat over het effect. Preventie verlaagt de kans op optreden: beter gereedschap, of een poka-yoke, een voorziening die de fout onmogelijk maakt. Betere controles verlagen de detectiescore.\n\nEen typische fout: het team beantwoordt een risico met ernst 9 met “operators trainen”. Training is een van de zwakste maatregelen; vraag wat er verandert aan de machine of het product.",
          ],
          why: [
            "Elke score hangt aan iets anders: het effect, de oorzaak of het vinden. Daarom helpt alleen een maatregel op de juiste plek, en training grijpt aan op niets in het product of de machine.",
          ],
          simpler: [
            "Denk aan de trap met de losse tegel. Zachte vloer eronder maakt vallen minder erg, de tegel vervangen voorkomt het vallen, en bordjes laten je de tegel sneller opmerken. Ze pakken verschillende kanten van het probleem aan.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "timing",
          title: "Timing en teamsamenstelling",
          teach: [
            "Timing is alles. Een FMEA vóór de design freeze (de datum waarna het ontwerp niet meer mag veranderen) kan product en proces nog veranderen. Eentje die na de start van productie wordt geschreven, alleen om het goedkeuringsdossier voor de klant te vullen (het dossier waarmee een leverancier bewijst dat het proces goede delen kan maken), is papierwerk.\n\nBij een goede FMEA zitten ontwerp, procesengineering, kwaliteit, onderhoud en een operator aan tafel, en hij wordt na elke klacht bijgewerkt.",
          ],
          why: [
            "Zolang het ontwerp nog kan veranderen, kost een bevinding weinig. Daarna wordt de FMEA papierwerk, en een team zonder de mensen van de werkvloer mist de risico’s die zij zien.",
          ],
          simpler: [
            "Denk aan het verhuisplan. Voordat de verhuiswagen komt, kun je de route nog aanpassen. Daarna sta je met de bank in het trapgat en helpt geen plan meer.",
          ],
          ask: ["r3"],
        },
        {
          id: "hub",
          title: "Voorbeeld: het wielnaafhuis",
          example: {
            kind: "worked",
            text: "Stap: een lager in een wielnaafhuis persen (het deel waarin het wiel draait). Faalwijze: lager niet volledig op zijn plek. Effect: lager loopt uit, geluid, mogelijk schade aan het wiel: S = 8.\n\nOorzaak: te lage perskracht door versleten gereedschap: O = 5. Huidige controle: de operator kijkt ernaar: D = 7. De RPN is dan 280.\n\nActie: kracht-wegbewaking op de pers (die meet de kracht tegen de verplaatsing) die elk deel afkeurt waarvan de curve buiten de toegestane band komt: D = 2. De nieuwe RPN is 80. De ernst blijft 8, want alleen een ontwerpwijziging maakt het effect minder erg.",
          },
          ask: ["r6"],
        },
      ],
      said: "Wat engineers zeggen: “Ernst negen en we vertrouwen op een visuele check? Dat is op z’n best een detectie van zeven. Daar moet vóór de start van productie een poka-yoke op.”",
      recall: [
        {
          q: "In een risicoanalyse (FMEA) krijgt elke fout een score van 1 tot 10 voor detectie. Een vergeten sluitring wordt nergens gecontroleerd; heel soms ziet een operator het toevallig. Welke score past?",
          options: [
            "Rond 2, want de kans dat iemand het ziet is klein",
            "Rond 1, want een vergeten ring heeft weinig gevolgen",
            "Rond 8, want de kans dat iemand het ziet is klein",
            "Rond 5, want soms ziet iemand het en soms niet",
          ],
          answer: "Rond 8, want de kans dat iemand het ziet is klein",
          hint: "Detectie scoort de controles die er nu zijn. Hoe betrouwbaar is een toevallige blik, en welke kant loopt de schaal op?",
          why: "Bij detectie loopt de schaal andersom dan je denkt: hoe kleiner de kans dat we de fout vinden, hoe hoger het getal. Zo telt een fout die je niet ziet aankomen zwaarder mee in het risico. Hoe erg de gevolgen zijn, hoort bij een andere score: de ernst.",
        },
        {
          q: "In een FMEA, een risicoanalyse, krijgt elke fout een detectiescore van 1 tot 10. Wat betekent een score van 1?",
          hint: 'Denk aan wat deze score bijdraagt aan het risico van de regel. Wanneer wil je dat die bijdrage klein is?',
          options: [
            "De fout wordt vrijwel zeker niet ontdekt",
            "De fout wordt vrijwel zeker ontdekt",
            "De fout komt zelden voor",
            "De fout is onschadelijk",
          ],
          answer: "De fout wordt vrijwel zeker ontdekt",
          why: "Bij een 1 vindt de controle de fout vrijwel zeker voordat hij bij de klant komt. Bij een 10 ziet niemand hem. Zo betekent een hoog cijfer steeds meer risico. Hoe vaak en hoe erg de fout is, staat in de twee andere scores.",
        },
        {
          q: "Het glas van een ovendeur kan breken, en de scherven kunnen iemand snijden. In de risicoanalyse (FMEA) krijgt de ernst een 9. Welke actie kan die 9 verlagen?",
          hint: "Ernst gaat over het effect als het glas breekt. Welke maatregel raakt dat effect, en niet de kans of de controle?",
          options: [
            "Het glas bij de eindkeuring met een camera controleren",
            "De monteurs trainen om de ruit voorzichtig te plaatsen",
            "Dikker glas kiezen dat minder snel breekt",
            "Glas kiezen dat in kleine botte korrels breekt",
          ],
          answer: "Glas kiezen dat in kleine botte korrels breekt",
          why: "Ernst is hoe erg het is als het glas toch breekt. Een camera verbetert de detectie, training verkleint de kans. Dikker glas is ook een ander ontwerp, maar breekt het toch, dan zijn de scherven even scherp. Glas dat in botte korrels breekt, maakt het gevolg zelf minder erg.",
        },
        {
          q: "Een FMEA is een teamsessie waarin je op een rij zet wat er mis kan gaan, hoe erg dat is en hoe je het merkt. Wanneer levert zo’n sessie het meeste op?",
          options: [
            "Voordat ontwerp en proces vastliggen",
            "Direct na de eerste klantklacht",
            "Als het goedkeuringsdossier wordt samengesteld",
            "Bij de start van de productie",
          ],
          answer: "Voordat ontwerp en proces vastliggen",
          why: "Op papier verander je een ontwerp of proces snel en goedkoop. Zijn de machines al gekocht, dan kost dezelfde verandering veel meer. En na een klacht is de schade er al. Een FMEA die je pas voor het goedkeuringsdossier invult, voorkomt weinig meer.",
        },
        {
          q: "Een team bedenkt per processtap hoe het misgaat, wat het effect is en wat al gebeurt om het te voorkomen. Welke sessie is dit?",
          options: [
            "Een gauge R&R-studie van de processtap",
            "Een capability-studie van de processtap",
            "Een proces-FMEA",
            "Een regelkaart-training",
          ],
          answer: "Een proces-FMEA",
          why: "De drie vragen “hoe gaat het mis, wat is het gevolg, wat doen we eraan” zijn de kern van een FMEA. Hier gaat het per processtap, dus het is een proces-FMEA. De andere drie werken met metingen; hier denkt een team vooruit, voordat er iets misgaat.",
        },
        {
          q: "Een team vermenigvuldigt ernst, kans en detectie tot een risicogetal (RPN). Een fout die iemand kan verwonden en een krasje krijgen allebei 40. Een collega wil Action Priority (AP) gebruiken. Wat klopt? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Zeldzaam letsel en een krasje dat vaak komt, kunnen gelijk scoren",
            "Met AP krijgen de twee fouten weer hetzelfde getal",
            "AP geeft hoog, midden of laag in plaats van een getal",
            "AP kijkt eerst naar de ernst, dus het letsel weegt zwaarder",
            "Een score van 40 is laag, dus beide fouten mogen blijven",
          ],
          answers: [
            "Zeldzaam letsel en een krasje dat vaak komt, kunnen gelijk scoren",
            "AP geeft hoog, midden of laag in plaats van een getal",
            "AP kijkt eerst naar de ernst, dus het letsel weegt zwaarder",
          ],
          why: "Een ernstige fout die zelden voorkomt, kan op hetzelfde getal uitkomen als een krasje dat vaak voorkomt. Laten liggen omdat het getal laag is, is gevaarlijk: er kan iemand gewond raken. AP leest de uitkomst uit een tabel die met de ernst begint. Zo verdwijnt zo’n risico niet onder aan de lijst.",
        },
        {
          q: "Een fout krijgt drie scores van 1 tot 10: ernst 9, kans 3 en detectie 8. Een hoge detectiescore betekent dat je de fout makkelijk mist. Nu kijkt alleen iemand met het oog. Wat is de beste volgende stap?",
          options: [
            "De fout zo laten, want de kans erop is klein",
            "De operators trainen om beter te kijken",
            "De score voor ernst lager zetten op het formulier",
            "Een sensor laten controleren in plaats van een mens",
          ],
          answer: "Een sensor laten controleren in plaats van een mens",
          why: "De gevolgen zijn ernstig en ogen missen weleens iets, ook na een training. Een sensor kijkt bij ieder deel even scherp. Nog beter is een voorziening waardoor de fout niet kan ontstaan: een poka-yoke. Een ander cijfer op papier verandert niets aan het risico.",
        },
      ],
      practice: [
        {
          q: "In een FMEA (risicoanalyse) krijgt een mogelijke fout drie scores. Je neemt drie maatregelen. Welke score gaat door elke maatregel omlaag?",
          kind: "match",
          pairs: [
            ["Het ontwerp aanpassen, zodat een deel dat losraakt blijft hangen en niet valt", "Ernst: hoe erg het gevolg is"],
            ["Een mal waarin het deel maar op één manier past", "Kans: hoe vaak de fout voorkomt"],
            ["Een camera die elk deel nakijkt", "Detectie: hoe goed je de fout ontdekt"],
          ],
          why: "Blijft het losse deel hangen, dan is de fout er nog wel, maar valt er niets op iemand. De mal zorgt dat de fout haast niet meer gemaakt kan worden. De camera voorkomt niets: hij vindt de fout alleen eerder.",
        },
      ],
      situation: {
        scene: "Je helpt een klant een nieuwe assemblagelijn op te starten, over zes weken. De PFMEA is door één kwaliteitsengineer gekopieerd van een oudere lijn. Elke RPN zit onder de 100.",
        ask: "Wat vraag je?",
        model: "Wie zaten er in de sessie, en wat is er anders aan deze lijn dan aan de oude: nieuwe machines, nieuwe productkenmerken, nieuwe leveranciers? Welke regels hebben een ernst van 9 of 10, en wat is daar de detectiemaatregel: als dat een visuele check is, wil ik dat vóór de start opgepakt zien. Kunnen we ontwerp, onderhoud en een operator twee halve dagen bij elkaar krijgen?",
        rubric: [
          "Vraagt wie hem gemaakt heeft en wat er nieuw is ten opzichte van de gekopieerde lijn",
          "Gaat direct naar de punten met hoge ernst en hun beheersmaatregelen",
          "Stelt een echte multidisciplinaire sessie vóór de start voor",
        ],
      },
      sayIt: "Leg een projectsponsor in 60 seconden uit wat een FMEA is en waarom hij na de start te laat is.",
      terms: [
        {
          term: "Faalwijze",
          def: "De manier waarop iets mis kan gaan in een stap of functie.",
        },
        {
          term: "Ernst",
          def: "Severity: score 1–10 voor hoe erg het effect is; 9–10 is veiligheid of wetgeving.",
        },
        {
          term: "Kans op optreden",
          def: "Occurrence: score 1–10 voor hoe waarschijnlijk de oorzaak is.",
        },
        {
          term: "Detectie",
          def: "Detection: score 1–10 voor de kans dat de fout ontsnapt; 1 = vrijwel zeker gevonden. Ook gewoon: het opmerken van een fout.",
        },
        {
          term: "RPN",
          def: "Risk priority number (risicoprioriteitsgetal): ernst × kans op optreden × detectie.",
        },
        {
          term: "Action Priority (AP)",
          def: "AIAG-VDA-beoordeling (hoog, midden, laag) die eerst naar de ernst kijkt.",
        },
      ],
    },
    {
      id: "eng.quality.controlplan",
      gist: "Het control plan legt per stap vast wat je controleert en wat bij afwijking gebeurt; een gauge R&R toetst het meetmiddel zelf.",
      title: "Control plan, meten en PPAP",
      pre: [
        {
          q: "Met een proef bepaal je hoeveel een meetmiddel zelf spreidt (gauge R&R). De uitkomst is 45% van de tolerantie. Een deel meet net binnen de grens. Wat weet je nu over dat deel?",
          hint: 'Hoe ver kan één meting ernaast zitten, vergeleken met de ruimte die het deel heeft?',
          options: [
            "Het is goed, want de gemeten maat ligt binnen de grens",
            "Het is goed, zodra een tweede operator het ook goedkeurt",
            "Het kan in werkelijkheid ook buiten de grens liggen",
            "Het is fout, want bij 45% moet je strenger keuren",
          ],
          answer: "Het kan in werkelijkheid ook buiten de grens liggen",
          why: "Meet je hetzelfde deel nog eens, dan kan de uitkomst flink anders zijn. Vlak bij een grens weet je dus niet of het goed of fout is. Een tweede operator meet met dezelfde spreiding. Boven de 30% geldt een meetmiddel als niet geschikt. Verbeter dus eerst de meting.",
        },
      ],
      parts: [
        {
          id: "plan",
          title: "Het control plan",
          model: { id: 'eng.quality.controlplan.plan', after: 0 },
          teach: [
            "Het control plan (beheersplan) is een tabel die per processtap zegt welke kenmerken je controleert: de spec, het meetmiddel (gauge), steekproefgrootte en frequentie, wie meet, hoe het wordt vastgelegd en het reactieplan. Het is de brug van de FMEA naar de werkvloer.\n\nVoorbeeldregel: “Boring Ø30 +0,021/0, luchtmeter (meet de boring met luchtdruk), 1 op de 20 stuks, operator, SPC-kaart; bij afwijking: stoppen, terug tot de laatste goede meting in quarantaine, teamleider bellen.”",
          ],
          why: [
            "Een risico dat de FMEA vindt, helpt pas als iemand op de werkvloer er iets mee doet. Het control plan zet per stap vast wat je controleert, hoe en wat er bij een afwijking gebeurt.",
          ],
          simpler: [
            "Denk aan het keuringsrapport van de APK. Per onderdeel staat wat wordt bekeken, hoe, hoe vaak en wat er gebeurt bij afkeur. Zo hoeft de monteur niet te raden wat er wordt verwacht.",
          ],
          ask: ["r2"],
        },
        {
          id: "msa",
          title: "Meten is ook een proces",
          teach: [
            "Meten is zelf ook een proces, met eigen spreiding. MSA (measurement system analysis, meetsysteemanalyse) controleert hoeveel.\n\nDe bekendste studie is de gauge R&R: bijvoorbeeld 10 delen, 3 operators, elk deel 3 keer gemeten, 90 metingen in totaal. Herhaalbaarheid (repeatability) is de spreiding als dezelfde persoon hetzelfde deel meet met hetzelfde meetmiddel. Reproduceerbaarheid (reproducibility) is het verschil tussen mensen. R&R staat voor die twee samen.",
          ],
          why: [
            "Elke meting bevat de spreiding van het meetmiddel en de mensen. Door dezelfde delen vaker en door verschillende mensen te laten meten, scheid je die meetruis van de echte spreiding.",
          ],
          simpler: [
            "Denk aan de juryleden bij de kunstschaatswedstrijd. Dezelfde sprong krijgt van verschillende juryleden andere scores, en zelfs hetzelfde jurylid scoort de herhaling anders. Het cijfer zegt dan deels iets over het beoordelen en niet alleen over de schaatser.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "pct",
          title: "Hoeveel meetruis is acceptabel?",
          teach: [
            "De uitkomst geef je als % van de tolerantie: de meetspreiding (6σ van het meetmiddel) gedeeld door de tolerantiebreedte. Onder de 10%: goed. 10 tot 30%: acceptabel, afhankelijk van toepassing en kosten. Boven de 30%: niet acceptabel.\n\nBij 30% kan een deel dicht bij de grens de ene keer goed en de volgende keer fout gemeten worden. Dan zijn ploegen het oneens, en krijgen mensen de schuld van het meetmiddel.",
          ],
          why: [
            "Als de meetspreiding een groot deel van de tolerantie opeet, valt een deel dicht bij de grens de ene keer goed en de volgende keer fout. Daarom beoordeel je het meetmiddel naar hoeveel van de tolerantie het gebruikt.",
          ],
          simpler: [
            "Denk aan de koortsthermometer die zelf flink schommelt. Dan zegt de uitslag meer over de thermometer dan over de patiënt, vooral dicht bij de grens van koorts. Hoe groter de schommeling, hoe minder je de uitslag kunt vertrouwen.",
          ],
          ask: ["r1"],
        },
        {
          id: "rule",
          title: "Resolutie: de vuistregel van tien",
          teach: [
            "Vuistregel van tien: de resolutie van het meetmiddel, de kleinste stap die het kan tonen, is hoogstens een tiende van de tolerantie. Een schuifmaat die op 0,01 mm afleest, is nutteloos bij een tolerantie van 0,02 mm; dan heb je een micrometer (schroefmaat) nodig die op 0,001 mm afleest.\n\nScherpe vraag vóór elke Cpk-discussie: “Heeft dit meetmiddel een R&R gehad, met de mensen die er echt mee meten?”",
          ],
          why: [
            "Meetmiddelen meten niet fijner dan hun kleinste afleesstap. Is die stap al groot ten opzichte van de tolerantie, dan kun je goede en foute delen niet meer onderscheiden.",
          ],
          simpler: [
            "Denk aan de stopwatch om sprinters te timen. Stopwatches die alleen hele minuten tonen, helpen niets bij sprints. Het apparaat moet fijnere stappen kunnen tonen dan het verschil dat je zoekt.",
          ],
          ask: ["r0"],
        },
        {
          id: "ppap",
          title: "PPAP",
          teach: [
            "PPAP (Production Part Approval Process) is het automotive-pakket dat een leverancier indient voordat hij seriedelen mag leveren: tekening en maatrapport, FMEA, control plan, MSA, capability-studies, monsterdelen en een getekende Part Submission Warrant (PSW), het samenvattingsblad.\n\nLevel 3, alles ingediend, is standaard. Onder al dat papier beantwoordt het één vraag: kan dit proces goede delen maken, op tempo?",
          ],
          why: [
            "Een klant wil vóór de serie zien dat een proces goede delen kan maken op tempo. Het pakket bundelt daarom het bewijs: tekening, risico’s, beheersplan, meetsysteem en capability.",
          ],
          simpler: [
            "Denk aan de generale repetitie voor de première. Je laat vooraf zien dat alles kan, op tempo, met de echte spelers. Wie de repetitie overslaat, laat het publiek de fouten ontdekken.",
          ],
          ask: ["r3"],
        },
        {
          id: "shaft",
          title: "Voorbeeld: de as van 20 mm",
          example: {
            kind: "faded",
            text: "Regel in het control plan voor een as met buitendiameter 20 ±0,02 mm (tolerantie 0,04 mm). Het voorstel is een digitale schuifmaat met 0,01 mm resolutie. Vuistregel van tien: je hebt 0,004 mm of beter nodig, dus de schuifmaat valt af.\n\nHet alternatief is een micrometer (0,001 mm). Een gauge R&R van 10 delen × 3 operators × 3 herhalingen geeft 90 metingen en een meetspreiding (6σ) van 0,006 mm.",
            ask: "Valt de micrometer in een acceptabele band van %GRR, en wat zet je in het control plan?",
            reveal: "De meetspreiding is 0,006 mm op een tolerantie van 0,04 mm: zo’n 15% van de tolerantie. Dat valt in de band van 10 tot 30%: acceptabel, afhankelijk van toepassing en kosten.\n\nIn het control plan: kenmerk Ø20 ±0,02, micrometer 0,001 mm, 5 delen per uur, operator, SPC-kaart, en een reactieplan bij een signaal. Vraag ook of de R&R is gedaan door de mensen die er echt mee meten.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Voordat we over de Cpk gaan discussiëren: heeft iemand een R&R op dat meetmiddel gedaan? Als die 40% van de tolerantie opeet, meten we ruis.”",
      recall: [
        {
          q: "Een leverancier maakt pennen van 8 ±0,015 mm en zegt dat ze bijna niet spreiden. Hij mat ze met een gekalibreerde schuifmaat die in stappen van 0,01 mm afleest. Bijna elke meting geeft 8,00. Geloof je hem?",
          options: [
            "Ja, want de schuifmaat is gekalibreerd, dus de metingen kloppen",
            "Ja, want de meeste pennen zitten op de nominale maat",
            "Nee, want een paar metingen wijken af, dus het proces is onrustig",
            "Nee, want kleine verschillen tussen pennen ziet deze schuifmaat niet",
          ],
          answer: "Nee, want kleine verschillen tussen pennen ziet deze schuifmaat niet",
          hint: "Wat laat deze schuifmaat zien bij twee pennen die drie duizendste millimeter verschillen?",
          why: "Een pen van 7,996 en een van 8,004 geven allebei 8,00. De spreiding lijkt dus kleiner dan ze is. Vuistregel: lees af in stappen van hoogstens een tiende van de tolerantie, hier 0,003 mm. Gekalibreerd betekent dat hij juist afleest, niet dat hij fijn genoeg is.",
        },
        {
          q: "Een test laat zien dat een meetmiddel zelf 20% van de tolerantie aan ruis geeft. Tot 10% is goed, boven 30% is onbruikbaar. Een beter meetmiddel is duur. Wat is de beste conclusie?",
          options: [
            "Het is onbruikbaar om goed en fout te scheiden",
            "Het is goed, want het zit onder de 30%",
            "Het kan niet, want het zit boven de 10%",
            "Het kan, als de maat niet te belangrijk is",
          ],
          answer: "Het kan, als de maat niet te belangrijk is",
          why: "Tussen 10 en 30% is het een afweging. Bij een maat waar weinig van afhangt, is een duur meetmiddel zonde. Bij een maat die de veiligheid raakt, betaal je het wel: dan wil je geen fout deel goedkeuren. De test heet een gauge R&R.",
        },
        {
          q: "Een control plan zegt wat je bij een processtap controleert. Eén regel luidt: de operator controleert elk uur een draad met een draadring. ’s Nachts past de ring niet, en iedereen doet iets anders. Wat ontbreekt er in die regel?",
          hint: "De operator heeft wel gemeten en iets fouts gevonden. Wat moet de regel hem dan vertellen?",
          options: [
            "Een fijner meetmiddel dan een draadring",
            "Een reactieplan: wat stoppen, wat apart zetten en wie bellen",
            "Een hogere frequentie, bijvoorbeeld om de tien minuten",
            "Een tweede operator die de draden nog eens nakijkt",
          ],
          answer: "Een reactieplan: wat stoppen, wat apart zetten en wie bellen",
          why: "Het reactieplan zegt wat er bij een afwijking gebeurt. Vaker of fijner meten helpt niet als niemand weet wat hij met een fout deel moet doen. Schrijf het daarom in dezelfde regel, zodat iemand er ook midden in de nacht mee verder kan.",
        },
        {
          q: "Voordat een leverancier in serie mag leveren, dient hij een PPAP in: tekening, risicoanalyse (FMEA), controleplan en capability-studies. Wat moet dat pakket vooral aantonen?",
          options: [
            "Dat de leverancier een geldig ISO-certificaat heeft",
            "Dat de tekening klopt",
            "Dat het proces goede delen kan maken op tempo",
            "Dat de prijs van het pakket is afgesproken",
          ],
          answer: "Dat het proces goede delen kan maken op tempo",
          why: "Eén goed proefdeel zegt weinig. De klant wil weten of het duizend keer lukt, op de echte machines en in het echte tempo. Daarom zitten er metingen, een risicoanalyse en een controleplan in. Prijs en certificaat regel je ergens anders.",
        },
        {
          q: "Een gauge R&R laat tien delen door drie operators meten, elk deel drie keer. Wat kun je daarmee beoordelen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Of het proces capabel is",
            "Hoe goed één persoon met hetzelfde meetmiddel hetzelfde deel herhaalt",
            "Hoe snel de operators meten",
            "Het verschil in uitkomst tussen de operators",
          ],
          answers: [
            "Hoe goed één persoon met hetzelfde meetmiddel hetzelfde deel herhaalt",
            "Het verschil in uitkomst tussen de operators",
          ],
          why: "De studie scheidt herhaalbaarheid (dezelfde persoon, hetzelfde meetmiddel) van reproduceerbaarheid (verschil tussen mensen). Capability en meettempo meet ze niet.",
        },
        {
          q: "Een kenmerk heeft een tolerantie van 0,10 mm. Het voorgestelde meetmiddel leest af op 0,05 mm. Wat is de beste reactie?",
          options: [
            "Een fijner meetmiddel kiezen: resolutie te grof",
            "De metingen herhalen en middelen",
            "De tolerantie ruimer maken",
            "Het meetmiddel accepteren, het leest immers fijn af",
          ],
          answer: "Een fijner meetmiddel kiezen: resolutie te grof",
          why: "De vuistregel: lees af op een tiende van de tolerantie, hier 0,01 mm. Met stappen van 0,05 mm zie je maar twee stapjes in het hele veld. Herhalen en middelen helpt als metingen toevallig schommelen, maar het maakt de stappen niet kleiner.",
        },
      ],
      practice: [
        {
          q: "Je bekijkt de kwaliteitspapieren van een leverancier voor een nieuw onderdeel. Wat betekent elk van deze begrippen?",
          kind: "match",
          pairs: [
            ["Herhaalbaarheid", "Hoeveel één persoon verschilt als hij hetzelfde deel opnieuw meet"],
            ["Reproduceerbaarheid", "Hoeveel personen van elkaar verschillen bij hetzelfde deel"],
            ["PSW", "Het blad waarop de leverancier tekent dat hij aan de eisen voldoet"],
            ["Control plan", "De tabel met wat je controleert en wat je doet bij een afwijking"],
          ],
          why: "Verschilt één persoon al met zichzelf, dan ligt het vaak aan het meetmiddel. Verschillen mensen van elkaar, dan meten ze niet op dezelfde manier. Pas als het meten klopt, zegt het control plan iets. Met de PSW staat de leverancier in voor het hele pakket.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek waar de dagdienst delen afkeurt die de nachtdienst goedkeurt. Ze gebruiken allebei dezelfde boringmeter. De productiemanager wijt het aan “de mentaliteit in de nacht”.",
        ask: "Wat vraag je voordat dit een discussie over mensen wordt?",
        model: "Is deze meter door een gauge R&R gegaan, met mensen uit beide ploegen? Meten ze op dezelfde plek en diepte, met dezelfde instelring (de referentiering waarop je de meter op nul zet)? Als de reproduceerbaarheid het probleem is, ligt het aan de methode of het meetmiddel, niet aan de mentaliteit, en lossen we het op met een duidelijke meetinstructie.",
        rubric: [
          "Vraagt om een gauge R&R met operators uit beide ploegen",
          "Vraagt naar de meetmethode (waar, hoe, instelring)",
          "Haalt de discussie weg van schuld en naar het meetsysteem",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit waarom je eerst het meetmiddel controleert voordat je een capability-getal vertrouwt.",
      terms: [
        {
          term: "Control plan",
          def: "Tabel met per stap wat je controleert, hoe, hoe vaak, door wie, en het reactieplan.",
        },
        {
          term: "Gauge R&R",
          def: "Studie naar meetspreiding: herhaalbaarheid en reproduceerbaarheid, als % van de tolerantie.",
        },
        {
          term: "Herhaalbaarheid",
          def: "Spreiding als één persoon hetzelfde deel een paar keer meet met hetzelfde meetmiddel.",
        },
        {
          term: "Reproduceerbaarheid",
          def: "Verschil in uitkomst tussen verschillende mensen die dezelfde delen meten.",
        },
        {
          term: "PPAP",
          def: "Production Part Approval Process: het bewijs van de leverancier vóór serielevering.",
        },
        {
          term: "PSW",
          def: "Part Submission Warrant: het getekende samenvattingsblad van een PPAP.",
        },
      ],
    },
    {
      id: "eng.quality.eightd",
      gist: "Een sterk 8D vindt twee oorzaken, waarom de fout ontstond en waarom hij ontsnapte, en bewijst ze door de fout aan en uit te zetten.",
      title: "8D: de echte oorzaak en het weglekpunt",
      pre: [
        {
          q: "Een klant kreeg een deel zonder bout. In het rapport staat als oorzaak: “operator vergat de bout”, en als maatregel: “operator opnieuw getraind”. De operator is ervaren en kende de instructie goed. Welke vraag stel je het team?",
          options: [
            "“Hoe weten we dat de training goed is begrepen?”",
            "“Krijgen de andere operators deze training ook?”",
            "“Hoe kon dit gebeuren, en waarom zag niets het?”",
            "“Staat de bout duidelijk genoeg in de instructie?”",
          ],
          answer: "“Hoe kon dit gebeuren, en waarom zag niets het?”",
          why: "Een ervaren operator die de instructie kent, kan toch iets vergeten. Training verandert dat niet, voor hem niet en voor de anderen niet. Zoek dus in het proces: waarom kon het, en waarom hield niets het deel tegen? De instructie nakijken past als mensen de stap niet kenden.",
        },
      ],
      parts: [
        {
          id: "steps",
          title: "De stappen van 8D",
          teach: [
            "8D (eight disciplines, acht stappen) is de standaardmethode om een klantklacht structureel op te lossen. Ford ontwikkelde de methode in de jaren tachtig; het handboek Team Oriented Problem Solving (1987) wordt vaak als bron genoemd; later kwam er een stap D0 bij, voorbereiden en noodmaatregelen.\n\nDe stappen: D1 team, D2 probleem beschrijven, D3 inperking, D4 oorzaak, D5 maatregel kiezen, D6 invoeren en controleren, D7 herhaling voorkomen, ook op andere producten, en D8 het team bedanken en afsluiten.",
          ],
          why: [
            "Een vaste reeks stappen voorkomt dat een team meteen naar een oplossing springt. Eerst het probleem en de klant beschermen, dan de oorzaak, dan de maatregel en tot slot herhaling voorkomen.",
          ],
          simpler: [
            "Denk aan de brand in de keuken. Je blust de vlammen en zet mensen in veiligheid, zoekt uit hoe het begon, haalt die oorzaak weg en kijkt of andere keukens in het gebouw dezelfde fout hebben. Die stappen horen in vaste volgorde.",
          ],
          ask: ["r0"],
        },
        {
          id: "isnot",
          title: "Probleembeschrijving en visgraat",
          teach: [
            "D2 wordt onderschat. Een goede probleembeschrijving zegt wat, waar, wanneer en hoeveel, én wat het niet is: “boring te groot, alleen op machine 4, alleen in de nachtdienst, niet op machine 5 met hetzelfde programma”. Dat “is / is niet” sluit al de helft van de oorzaken uit.\n\nVoor D4 gebruik je het Ishikawa-diagram (Ishikawa diagram), ook visgraat (fishbone) genoemd: de mogelijke oorzaken in groepen, de 6 M’s: mens, machine, methode, materiaal, meting en milieu (de omgeving).",
          ],
          why: [
            "Wat een probleem niet is, sluit oorzaken uit: wat anders is bij de foute machine dan bij de goede, wijst naar de oorzaak. Het visgraatdiagram zorgt dat je geen groep oorzaken vergeet.",
          ],
          simpler: [
            "Denk aan het uitzoeken waarom de lamp uitvalt. Alleen in de gang, niet in de keuken met dezelfde zekering. Wat niet kapot is, sluit oorzaken uit en laat zien waar je moet zoeken.",
          ],
          ask: ["r1"],
        },
        {
          id: "whys",
          title: "5 keer waarom en het weglekpunt",
          model: { id: 'eng.quality.eightd.whys', after: 0 },
          teach: [
            "Daarna graaf je door met 5 keer waarom (5 whys), een methode die Toyota groot maakte: blijf vragen waarom, tot je bij iets komt wat je in het proces kunt veranderen. Vijf is een richtgetal, geen regel.\n\nEen sterk 8D heeft twee oorzaken: waarom is de fout ontstaan, en waarom is hij ontsnapt? Het weglekpunt (escape point) is de eerste plek in het proces waar de fout gevonden had moeten worden en niet werd gevonden.",
          ],
          why: [
            "Een fout heeft twee oorzaken: waarom ontstond ze en waarom werd ze niet gevonden. Blijven vragen waarom brengt je bij iets in het proces dat je kunt veranderen, in plaats van bij een persoon.",
          ],
          simpler: [
            "Denk aan het kind dat telkens waarom vraagt. Elk antwoord roept nieuwe vragen op, tot je bij het echte antwoord komt dat je kunt aanpakken. Bij het weglekpunt vraag je waarom niemand het zag.",
          ],
          ask: ["r2"],
        },
        {
          id: "proof",
          title: "Een oorzaak bewijzen",
          teach: [
            "Een oorzaak is pas bewezen als je het probleem aan en uit kunt zetten: oorzaak terug, fout terug; oorzaak weg, fout weg. Zonder die test is het een vermoeden.\n\nDe corrigerende maatregel (corrective action) neemt de oorzaak blijvend weg. Dat is iets anders dan de inperking, die alleen de klant beschermt. Klantrichtlijnen verschillen, maar vaak moet de inperking binnen 24 uur staan en het volledige 8D binnen enkele weken.",
          ],
          why: [
            "Een vermoeden kan op toeval berusten. Als je het probleem aan en uit kunt zetten door de oorzaak terug te brengen en weg te halen, weet je dat de oorzaak echt bij de fout hoort.",
          ],
          simpler: [
            "Denk aan de wasmachine die lekt zodra het katoenprogramma draait. Zet je dat programma aan, dan lekt het. Zet je het uit, dan blijft het droog. Dan weet je dat het programma de oorzaak is, en niet de kat in de keuken.",
          ],
          ask: ["r3"],
        },
        {
          id: "critic",
          title: "Sterke en zwakke maatregelen",
          teach: [
            "Waar experts kritisch op zijn: 8D-rapporten die op papier kloppen, met “menselijke fout” als oorzaak en “training” als maatregel. Dat is een rode vlag: waarom kon een mens die fout maken, en waarom zag niets hem?\n\nSterke maatregelen staan hoog op de ladder: eerst het ontwerp aanpassen of een poka-yoke (een voorziening die de fout onmogelijk maakt), dan automatische detectie, en pas daarna instructie en training.",
          ],
          why: [
            "Training en een extra controle hangen af van aandacht, die op een drukke dag wegvalt. Een ontwerp of poka-yoke werkt ook zonder dat iemand eraan denkt, dus het staat bovenaan de ladder.",
          ],
          simpler: [
            "Denk aan de gemiste afspraak met “menselijke fout” als reden. Herinneringen in de agenda die zelf piepen, werken beter dan beloven dat je er voortaan aan denkt. Zo werken ingebouwde voorzieningen beter dan instructie.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "brackets",
          title: "Voorbeeld: de beugels",
          example: {
            kind: "faded",
            text: "Een klant vindt 18 beugels voor remleidingen zonder schroefdraad in het tweede gat, in een levering van 6.000 stuks. D2: alleen beugels uit de nachtdienst van 12 maart, alleen het tweede gat. D3: 24.000 beugels in voorraad en onderweg gesorteerd met een draadkaliber; 41 gevonden.\n\nWaarom geen draad? De tap (het gereedschap dat schroefdraad snijdt) was gebroken. Waarom liep de machine door? De breukdetectie stond uit. Waarom stond die uit? Hij gaf loos alarm na een programmawijziging, en is toen uitgezet.",
            ask: "Wat zijn de oorzaak van ontstaan, het weglekpunt en de corrigerende maatregelen?",
            reveal: "Ontstaan: de tap brak (verder graven: was hij over zijn standtijd heen?). De systeemoorzaak is dat de breukdetectie uit kon zonder dat iemand het wist.\n\nWeglekpunt: de machine zelf, want de detectie die het had moeten zien stond uit. De eindcontrole was maar een steekproef van 5 per 500.\n\nMaatregelen: detectie opnieuw ingesteld voor het nieuwe programma, uitzetten alleen met een code van de teamleider, en een gebroken tap aan en uit getest. D7: alle machines met breukdetectie nagelopen.",
          },
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Training is geen maatregel. Waarom kon die breukdetectie uit zonder dat iemand het merkte? Dat is je weglekpunt, en dat moet dicht.”",
      recall: [
        {
          q: "Een klant meldt een fout en jullie werken die uit met 8D, een aanpak in vaste stappen. In welke stap bescherm je de klant met een tijdelijke maatregel, nog voordat je de oorzaak kent?",
          options: ["D3, inperking", "D4, oorzaak zoeken", "D5, maatregel kiezen", "D7, herhaling voorkomen"],
          answer: "D3, inperking",
          why: "De oorzaak zoeken kan weken duren. In die tijd mag de klant geen foute delen meer krijgen. Daarom sorteer of blokkeer je eerst de voorraad: dat is stap D3. Het lost het probleem niet op, maar geeft je de tijd om goed te zoeken.",
        },
        {
          q: "Een klant klaagt over krassen. Voordat je team een oorzaak zoekt, beschrijft het eerst het probleem. Wat hoort er in die beschrijving? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Waar en wanneer de krassen ontstaan",
            "Wie er schuld heeft aan de krassen",
            "Waar geen krassen zitten, terwijl je ze er wel zou verwachten",
            "Welke maatregel jullie gaan nemen",
            "Hoeveel delen er krassen hebben",
          ],
          answers: [
            "Waar en wanneer de krassen ontstaan",
            "Waar geen krassen zitten, terwijl je ze er wel zou verwachten",
            "Hoeveel delen er krassen hebben",
          ],
          why: "Hebben de delen van machine 1 krassen en die van machine 2 niet, dan weet je al waar je moet zoeken. Daarom schrijf je ook op waar het probleem niet is. Een schuldige of een maatregel is nu te vroeg: je kent de oorzaak nog niet.",
        },
        {
          q: "In een fabriek wordt een gat te groot geboord. De operator meet elk gat direct na het boren. Daarna volgt nog een eindcontrole met een steekproef. Toch vindt pas de klant de fout. Welke plek is het weglekpunt?",
          hint: "Er zijn twee vragen: waar ontstond de fout, en waarom kwam hij toch bij de klant? Het weglekpunt hoort bij een van die twee.",
          options: [
            "De boormachine, die het gat te groot maakte",
            "De meting door de operator, direct na het boren",
            "De eindcontrole, die een steekproef neemt",
            "De controle bij de klant, die de fout ontdekte",
          ],
          answer: "De meting door de operator, direct na het boren",
          why: "De fout ontstond bij het boren, maar het weglekpunt is de eerste controle die hem had moeten vinden en hem doorliet. Dat is de meting direct na het boren. De eindcontrole miste hem ook, maar neemt maar een steekproef. Een goede 8D verbetert beide: waar de fout ontstond en waar hij wegglipte.",
        },
        {
          q: "Een tap is het gereedschap dat schroefdraad snijdt. Het team denkt dat een versleten tap de ontbrekende schroefdraad veroorzaakt. Wanneer is die oorzaak bewezen?",
          options: [
            "Als iedereen in het team het ermee eens is",
            "Als de leverancier van de tap de oorzaak erkent",
            "Als 5 keer waarom bij de operator eindigt",
            "Als je de fout aan en uit kunt zetten met de tap",
          ],
          answer: "Als je de fout aan en uit kunt zetten met de tap",
          why: "Met de versleten tap komt de fout terug, met een nieuwe tap blijft hij weg. Zo zie je dat de tap het echt doet. Is iedereen het eens, of geeft de leverancier het toe, dan heb je nog steeds een vermoeden.",
        },
        {
          q: "Bij handmatige montage komt een kapje soms ondersteboven op een pomp. Het ontwerp van het kapje mag nog worden aangepast. Het team wil dat de fout niet meer ontstaat. Welke maatregel is het sterkst?",
          options: [
            "Een training met foto’s van een goed en een fout kapje",
            "Een camera die een pomp met een fout kapje tegenhoudt",
            "Een nok waardoor het kapje maar op één manier past",
            "Een tweede operator die de kapjes na de montage nakijkt",
          ],
          answer: "Een nok waardoor het kapje maar op één manier past",
          why: "Met een nok kan het kapje niet verkeerd om, ook niet als iemand moe of nieuw is. Zo’n voorziening heet een poka-yoke. Een camera is de beste tweede keus, bijvoorbeeld als het ontwerp vastligt, maar die vindt de fout pas als hij al gemaakt is. Training en nakijken hangen af van aandacht.",
        },
        {
          q: "Een klant krijgt delen die niet passen. Je lost dat op in vaste stappen. Wat is de goede volgorde?",
          kind: "order",
          items: [
            "Beschrijf wat er mis is, en waar en hoe vaak",
            "Zorg dat de klant voorlopig geen delen met dit probleem krijgt",
            "Zoek, nu de klant beschermd is, naar de oorzaak",
            "Kies een maatregel die deze oorzaak wegneemt",
            "Voer die maatregel in en controleer of hij werkt",
          ],
          why: "Zonder beschrijving weet je niet welke delen je moet tegenhouden. Zoeken kost tijd, dus de klant bescherm je eerst. Een maatregel kiezen voordat je de oorzaak kent, is gokken. Deze aanpak heet 8D; dit zijn de stappen D2 tot en met D6.",
        },
      ],
      practice: [
        {
          q: "Na een klacht zoek je uit hoe een fout kon ontstaan en toch de deur uit ging. Wat betekent elk begrip?",
          kind: "match",
          pairs: [
            ["Weglekpunt", "De eerste plek waar de fout gevonden had moeten worden"],
            ["5 keer waarom", "Blijven vragen waarom tot je bij een oorzaak in het proces komt"],
            ["Poka-yoke", "Een voorziening die de fout onmogelijk maakt"],
            ["Corrigerende maatregel", "Neemt de oorzaak blijvend weg"],
          ],
          why: "Er zijn twee vragen: waarom ontstond de fout, en waarom hield niemand hem tegen? Met blijven doorvragen vind je de oorzaak, met het weglekpunt het gat in je controle. Daarna neem je de oorzaak weg. Een poka-yoke doet dat het sterkst, want die hangt niet af van opletten.",
        },
      ],
      situation: {
        scene: "Je zit als junior consultant bij een leverancier van stalen beugels in de review van een 8D voor een grote automotive klant. In D4 staat: “oorzaak: operator vergat de meting”. D5: “operator opnieuw geïnstrueerd, extra controle bij de eindcontrole”. De klant heeft het rapport afgekeurd.",
        ask: "Welke vragen stel je om het 8D sterker te maken?",
        model: "Waarom kon de meting vergeten worden: is hij verplicht in de werkinstructie, en houdt het systeem bij of hij gedaan is? Waarom zag niets daarna het foute deel: dat is het weglekpunt. Kunnen we de oorzaak aan en uit zetten om hem te bewijzen? En welke maatregel maakt de fout onmogelijk of automatisch zichtbaar, in plaats van een extra controle die net zo goed vergeten kan worden?",
        rubric: [
          "Vraagt door voorbij de persoon naar het proces (waarom kon het)",
          "Vraagt naar het weglekpunt en hoe de oorzaak bewezen is",
          "Zoekt een sterkere maatregel dan instructie of extra controle",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit waarom een 8D twee oorzaken nodig heeft, en waarom training zelden de oplossing is.",
      terms: [
        {
          term: "8D",
          def: "Eight disciplines: methode in acht stappen (plus D0) om een klantklacht structureel op te lossen.",
        },
        {
          term: "Ishikawa-diagram",
          def: "Visgraat: mogelijke oorzaken in groepen, zoals mens, machine, methode, materiaal, meting en milieu.",
        },
        {
          term: "5 keer waarom",
          def: "5 whys: blijven vragen waarom, tot je bij een oorzaak komt die je in het proces kunt veranderen.",
        },
        {
          term: "Weglekpunt",
          def: "Escape point: de eerste plek waar de fout gevonden had moeten worden en niet werd gevonden.",
        },
        {
          term: "Corrigerende maatregel",
          def: "Corrective action: neemt de oorzaak blijvend weg; anders dan inperking, die alleen de klant beschermt.",
        },
        {
          term: "Poka-yoke",
          def: "Een voorziening of ontwerp dat een fout onmogelijk maakt, of hem meteen zichtbaar maakt.",
        },
      ],
    },
  ],
};

// eng.cost (NL): Kostprijs en investeringen, als vier onderwerpen van vier niveaus: kostprijs en uurtarieven, relevante kosten en prijzen, investeringen beoordelen, en Lean accounting en besparingen. Microlessen.
export default {
  lessons: [
    {
      id: "eng.cost.costprice",
      gist: "Een kostprijs bouw je van onderop op: elke regel is een hoeveelheid maal een tarief, en omstelkosten verdeel je over de seriegrootte.",
      title: "De kostprijs van een onderdeel opbouwen",
      pre: [
        {
          q: "Een beugel weegt 1,0 kg, maar de fabriek koopt per beugel 1,4 kg plaat in, vanwege het snijverlies. Welk gewicht hoort in de materiaalregel van de kostprijs?",
          options: [
            "1,4 kg, want je betaalt ook voor het snijverlies",
            "1,0 kg, want dat gewicht komt in het onderdeel",
            "1,0 kg, met het snijverlies als overhead geboekt",
            "Beide kan, zolang de kostprijs consequent hetzelfde gewicht gebruikt",
          ],
          answer: "1,4 kg, want je betaalt ook voor het snijverlies",
          why: "Het snijverlies betaal je net als de rest van de plaat, dus de materiaalregel gebruikt het ingekochte gewicht.",
        },
      ],
      parts: [
        {
          id: "lines",
          title: "Elke regel is hoeveelheid maal tarief",
          teach: [
            "Een kostprijs per stuk bouw je van onderop op: materiaal (inclusief snijverlies, de restjes plaat of staaf, en uitval), machinetijd × machine-uurtarief, arbeidstijd × loontarief als dat niet in het machinetarief zit, omstelkosten gedeeld door de seriegrootte, uitbesteed werk (coaten, harden), verpakking en transport, en een opslag voor overhead.\n\nElke regel is een hoeveelheid × een tarief. Vraag naar allebei.",
          ],
          why: [
            "Een prijs is zo goed als de onderdelen waaruit de prijs bestaat. Door te splitsen in hoeveelheid en tarief zie je welk getal gemeten is en welk aangenomen.",
          ],
          simpler: [
            "Denk aan een offerte van een aannemer voor een tuinhuisje. Elke regel zegt hoeveel er nodig is, zoals planken of uren werk, en wat elke eenheid kost. Tel je de regels op, dan heb je de prijs, en kun je elke hoeveelheid en elk tarief ter discussie stellen.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "setup",
          title: "Omstellen over de serie verdeeld",
          teach: [
            "Een omstelling (setup of changeover) is het klaarmaken van een machine voor het volgende product: gereedschap, programma, eerste stuk controleren. De seriegrootte (batch size) is hoeveel stuks je daarna in één keer maakt.\n\nOmstelkosten per stuk zijn de kosten van één omstelling, verdeeld over de serie. Kleine series kunnen een kostprijs verdubbelen. Daarom bakkeleien verkoop en planning over minimale bestelhoeveelheden, en daarom verlaagt een kortere omstelling direct de kostprijs per stuk.",
          ],
          why: [
            "Een omstelling kost evenveel als je weinig of veel stuks maakt. Hoe meer stuks de kosten delen, hoe minder elk stuk draagt.",
          ],
          simpler: [
            "Denk aan het opstoken van een sauna voor vanavond. Het hout en het wachten kosten hetzelfde, of er nu weinig mensen komen of veel. Komt er een grote groep, dan draagt iedereen maar een klein deel van de moeite. Komt er bijna niemand, dan draagt de bezoeker die er is alles.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "scrap",
          title: "Uitval en materiaalrendement",
          teach: [
            "Uitval, stuks die afgekeurd en weggegooid worden, kost meer dan het percentage doet vermoeden. Met 5% uitval aan het eind van het proces moeten de goede stuks de kosten van de verloren stuks meedragen, en een stuk dat laat wordt afgekeurd draagt alle kosten die er al in zitten.\n\nMateriaal is vaak de grootste post, dus materiaalrendement, het deel van het ingekochte materiaal dat in goede stuks belandt, telt: nesting (onderdelen strak op de plaat schikken), staafeinden, aanspuitingen (kunststof in de aanvoerkanalen van de matrijs), maalgoed.",
          ],
          why: [
            "De kosten van een weggegooid stuk verdwijnen niet. Ze komen bij de goede stuks terecht, en hoe later het stuk wordt afgekeurd, hoe meer werk verspild is.",
          ],
          simpler: [
            "Denk aan een kraam met aardbeien op de markt. Een deel van het fruit gaat schimmelen voordat het verkocht is, maar de kraamhouder heeft alles betaald. De prijs van de goede aardbeien moet dus ook de verloren aardbeien dekken, en fruit dat laat bederft, heeft al meer gekost.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "overhead",
          title: "Overhead en de sleutel",
          teach: [
            "Overhead, de indirecte kosten (ondersteunend personeel, gebouw, IT, kwaliteit), wordt verdeeld met een sleutel: een overheadopslag op arbeids- of machine-uren, of op materiaal.\n\nDie sleutel bepaalt welke producten winstgevend lijken. Een product met veel machine-uren krijgt veel overhead mee, ook als het daar weinig van veroorzaakt. Activity-based costing (Kaplan en Cooper, eind jaren tachtig) verdeelt overhead naar wat die veroorzaakt: omstellingen, orders, inspecties. Pas als alle regels erin zitten, zet je de kostprijs naast de prijs die de klant wil betalen.",
          ],
          why: [
            "Overhead hoort bij geen enkele machine of product, dus een regel moet het verdelen. Wat de regel telt krijgt de rekening, ook als het de kosten niet veroorzaakte.",
          ],
          simpler: [
            "Denk aan een appartementengebouw waar de kosten van de lift per vierkante meter worden verdeeld. De bewoner op de begane grond die nooit met de lift gaat, betaalt evenveel als de bewoner van een even groot appartement die er de hele dag in zit. De regel telt vierkante meters en kijkt niet naar gebruik.",
          ],
          ask: [
            "r2",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: toets de tijden",
          model: { id: 'eng.cost.costprice.practice', after: 0 },
          teach: [
            "Wat je ziet: per offerte een calculatieblad, met normtijden uit de bewerkingsvolgorde (routing), de lijst van bewerkingsstappen met hun tijden. Valkuilen: normtijden die niemand ooit naast de echte tijden heeft gelegd; omstellen verdeeld over een aangenomen serie van 500 terwijl orders van 50 binnenkomen; de materiaalprijs van vorig jaar.\n\nDeskundigen verschillen over precisie. Volledige activity-based costing is nauwkeurig maar duur in onderhoud, dus de meeste kleinere bedrijven werken met één of twee opslagen. Scherpe vraag: “Wanneer heeft iemand voor het laatst de calculatietijden met de echte tijden vergeleken?”",
          ],
          why: [
            "Een gecalculeerde tijd is een gok die in de offertes blijft staan tot iemand die naast de echte tijd legt. Oude gokken kunnen jaren in het blad blijven staan.",
          ],
          simpler: [
            "Denk aan een weegschaal in de badkamer die al jaren niemand heeft nagekeken. Elke ochtend geeft ze een getal en je vertrouwt het, maar het is langzaam van de waarheid afgedreven. De normtijden in een calculatieblad doen hetzelfde als niemand ze naast de echte tijden legt.",
          ],
          example: {
            kind: "worked",
            text: "Een gezette stalen beugel: staal €2,40 per stuk inclusief snijverlies; lasersnijden 1,2 minuut en kanten (buigen op een kantbank, press brake) 1,8 minuut, beide tegen €80 per uur; omstellen 1 uur per serie tegen €80 per uur; serie 50; 3% afkeur bij de eindcontrole; overheadopslag 15% op het totaal. De klant wil €8,50 per stuk betalen, zegt verkoop.\n\nReken de stalen beugel regel voor regel door, bij een serie van 50. De machinetijd is €4,00 per stuk; het omstellen, verdeeld over 50 stuks, €1,60. Met het staal erbij is dat €8,00. Late afkeur tilt het naar ongeveer €8,25, de overhead naar €9,48.\n\nBij €8,50 verliest deze order geld bij een serie van 50. Bij een serie van 200 zakt het omstellen naar €0,40 en komt de beugel op ongeveer €8,06: dan verdien je eraan.\n\nDe echte vraag voor verkoop is dus: welke seriegrootte en welk jaarvolume zegt de klant toe, bijvoorbeeld als afroepen (call-offs), vaste orders van 200 tegelijk binnen een jaarafspraak?",
            split: "Reken de stalen beugel",
          },
          ask: [
            "r3",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Bij vijftig stuks vreet het omstellen de marge op. Regel een afroep van tweehonderd en dan kan €8,50 best.”",
      recall: [
        {
          q: "Een kantbank is voor elke order even lang aan het omstellen. Een klant vraagt 25 stuks, terwijl de fabriek normaal 250 draait. Hoe verhouden de omstelkosten per stuk zich?",
          options: [
            "Ongeveer gelijk per stuk, want het omstellen duurt even lang",
            "Ongeveer tien keer lager per stuk",
            "Ongeveer tien keer hoger per stuk",
            "Iets hoger, want kleine series lopen trager",
          ],
          answer: "Ongeveer tien keer hoger per stuk",
          why: "Dezelfde omstelling wordt gedeeld door een tiende van de stuks, dus elk stuk draagt tien keer zoveel.",
        },
        {
          q: "Bij de eindcontrole wordt 4% van de stuks afgekeurd, als al het werk erin zit. De directe kosten per gestart stuk zijn €12,00. Wat kost een goed stuk echt?",
          options: [
            "€12,00: uitval hoort bij kwaliteit, niet bij de kostprijs",
            "Minder dan €12,00: afgekeurde stuks brengen wat op",
            "Veel meer dan €12,00: uitval verdubbelt de kosten van de stuks",
            "Iets meer dan €12,00: de goede stuks dragen het verlies mee",
          ],
          answer: "Iets meer dan €12,00: de goede stuks dragen het verlies mee",
          why: "De kosten van de afgekeurde stuks moeten de goede stuks terugverdienen, dus een goed stuk kost iets meer dan een gestart stuk.",
        },
        {
          q: "Een fabriek verdeelt kosten als inkoop, planning en kantoor over haar producten. Wie veel machine-uren gebruikt, krijgt veel van die kosten. Waarom kan dat een verkeerd beeld geven?",
          options: [
            "Een product kan veel machine-uren vragen en toch weinig kantoorwerk",
            "Het materiaal van een product telt dan niet mee in de kostprijs",
            "De accountant keurt een verdeling op machine-uren niet goed",
            "Producten met veel handwerk lijken dan duurder dan ze zijn",
          ],
          answer: "Een product kan veel machine-uren vragen en toch weinig kantoorwerk",
          why: "Een groot, simpel stuk dat lang op de machine ligt, vraagt misschien één inkooporder. Een klein lastig stuk vraagt er tien. Toch krijgt het grote stuk de meeste kantoorkosten. Het lijkt dus duurder dan het is, en het lastige stuk te goedkoop.",
        },
        {
          q: "Een omstelling wordt door een slimmer opspansysteem veel korter. De seriegrootte blijft gelijk. Wat gebeurt er met de omstelkosten per stuk?",
          options: [
            "Ze dalen pas als de seriegrootte ook groter wordt",
            "Ze dalen met de omsteltijd, want tarief en serie blijven gelijk",
            "Ze blijven per stuk gelijk, want de machine staat toch stil",
            "Ze stijgen, want een snellere omstelling vraagt meer wisselingen",
          ],
          answer: "Ze dalen met de omsteltijd, want tarief en serie blijven gelijk",
          why: "Een kortere omstelling betekent minder omsteltijd tegen hetzelfde tarief, gedeeld over dezelfde serie, dus minder kosten per stuk.",
        },
        {
          q: "Je rekent uit wat het kost om een onderdeel te maken en te leveren. Je telt de kosten één voor één op. Welke posten horen in je berekening? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De prijs die de klant zegt te willen betalen",
            "Materiaal, inclusief het snijverlies",
            "De winst die je op het onderdeel wilt maken",
            "Machinetijd tegen het machine-uurtarief",
            "Coaten door een toeleverancier",
            "Verpakking en transport",
          ],
          answers: [
            "Materiaal, inclusief het snijverlies",
            "Machinetijd tegen het machine-uurtarief",
            "Coaten door een toeleverancier",
            "Verpakking en transport",
          ],
          why: "De kostprijs telt op wat het stuk echt gebruikt: materiaal met snijverlies, machinetijd, uitbesteed werk en ook verpakking en transport. Winst is geen kostenpost: die komt er pas bij als je van de kostprijs een verkoopprijs maakt. Wat de klant wil betalen, zegt niets over wat het stuk kost.",
        },
        {
          q: "Je rekent uit wat een onderdeel kost, om te zien of je de order wilt. Zet de stappen in de goede volgorde.",
          kind: "order",
          items: [
            "Tel materiaal, machinetijd, omstellen en uitbesteed werk op",
            "Verhoog die som, want goede stuks betalen ook de afgekeurde",
            "Tel daar een deel van huur en kantoor bij op (de overhead)",
            "Vergelijk die kostprijs met wat de klant wil betalen",
          ],
          why: "Een afgekeurd stuk heeft ook materiaal en machinetijd gekost, dus die som moet er eerst zijn. Vergelijk je de prijs al voordat de huur erbij zit, dan lijkt een order winst te geven terwijl niemand het gebouw betaalt.",
        },
      ],
      situation: {
        scene: "Je zit bij een plaatwerkklant. Verkoop klaagt dat de kostprijzen van engineering ze onverkoopbaar maken op kleine orders: “Elke offerte onder de 100 stuks verliezen we.”",
        ask: "Wat vraag je?",
        model: "Hoe zit omstellen in de kostprijs: verdeeld over de echte serie, of over een aangenomen serie? Hoe lang duren omstellingen echt, en wat zou een kortere omstelling doen met de prijs van kleine series? Belasten de overheadopslagen deze orders met kosten die ze niet veroorzaken? En leiden kleine orders tot herhaalvolume, zodat een lagere eerste prijs het waard is?",
        rubric: [
          "Vraagt hoe omstelkosten worden verdeeld en over welke seriegrootte",
          "Koppelt kortere omstellingen aan lagere kosten bij kleine series",
          "Zet vraagtekens bij de overheadsleutel en de commerciële waarde van kleine orders",
        ],
      },
      sayIt: "Leg een verkoper in 60 seconden uit waarom de kostprijs per stuk zo sterk afhangt van de seriegrootte.",
      terms: [
        {
          term: "Kostprijs",
          def: "Alle kosten per eenheid: materiaal, machine- en arbeidstijd, omstellen, uitbesteed werk en overhead.",
        },
        {
          term: "Omstelkosten per stuk",
          def: "Omsteltijd × tarief gedeeld door de seriegrootte.",
        },
        {
          term: "Overheadopslag",
          def: "Een percentage of uursleutel die indirecte kosten over producten verdeelt.",
        },
        {
          term: "Activity-based costing",
          def: "Overhead verdelen naar wat die veroorzaakt, zoals omstellingen, orders of inspecties.",
        },
        {
          term: "Uitval",
          def: "Stuks die bij controle worden afgekeurd en weggegooid (ook: afkeur); elk stuk draagt alle kosten die er al in zaten.",
        },
        {
          term: "Materiaalrendement",
          def: "Het deel van het ingekochte materiaal dat in goede stuks belandt, na snijverlies, staafeinden, aanspuitingen en uitval.",
        },
      ],
    },
    {
      id: "eng.cost.hourrate",
      gist: "Het machine-uurtarief is de jaarkosten gedeeld door de productieve uren; draait de machine minder uren dan begroot, dan is het tarief te laag.",
      title: "Het machine-uurtarief",
      pre: [
        {
          q: "Twee fabrieken offreren allebei €60 per uur voor hetzelfde type machine. Wat controleer je eerst, voordat je ze vergelijkt?",
          options: [
            "Welke van de twee fabrieken haar mensen het lagere loon betaalt",
            "Wat elk tarief omvat, zoals operator en gereedschap",
            "Welke fabriek in totaal het grotere machinepark heeft",
            "Of de machines in hetzelfde jaar zijn gekocht",
          ],
          answer: "Wat elk tarief omvat, zoals operator en gereedschap",
          why: "Zit bij de ene fabriek de operator in de €60 en bij de andere niet, dan is de tweede veel duurder dan het lijkt. Vraag dus eerst wat erin zit: mensen, gereedschap, energie, een deel van het kantoor. Pas daarna zegt het getal iets.",
        },
      ],
      parts: [
        {
          id: "rate",
          title: "Wat het tarief verdeelt",
          teach: [
            "Een machine-uurtarief verdeelt de jaarkosten van een machine over de productieve uren.\n\nJaarkosten: afschrijving (aanschafprijs min restwaarde, wat de machine aan het eind nog waard is, gedeeld door de levensduur in jaren), rente over het geïnvesteerde vermogen, vloeroppervlak, energie, onderhoud, gereedschap en verzekering. Sommige bedrijven rekenen de operator mee, andere rekenen arbeid apart. Vraag welke.",
          ],
          why: [
            "Elk uur dat de machine draait, moet meebetalen aan kosten die het hele jaar doorlopen. Het tarief is dus een jaarrekening, verdeeld over de uren dat de machine echt werkt.",
          ],
          simpler: [
            "Denk aan een jaarkaart voor het zwembad. De prijs voor het hele jaar staat vast, en elk bezoek maakt de prijs per bezoek lager. Zo wordt ook de jaarrekening van een machine verdeeld over de uren dat de machine werkt.",
          ],
          ask: [
            "r0",
            "r1",
          ],
        },
        {
          id: "hours",
          title: "Bij de uren gaat het mis",
          teach: [
            "Het aantal uren is waar tarieven ontsporen. Productieve uren zijn de uren dat de machine echt onderdelen maakt: kalendertijd min niet-werktijd, onderhoud, omstellen (tenzij apart gerekend) en storingen.\n\nBegroot 4.000 uur, draai er echt 2.500, en de vaste kosten per uur komen 60% hoger uit dan het tarief zegt: het bedrijf offreert te laag zonder het te merken.",
          ],
          why: [
            "De jaarkosten blijven gelijk, hoeveel de machine ook draait. Bij minder uren wordt dezelfde rekening over minder productie verdeeld, dus elk uur kost meer.",
          ],
          simpler: [
            "Denk aan een stoel die je huurt in een kapsalon. De huur per maand staat vast. In rustige weken moeten de klanten die je hebt de hele stoel betalen, dus elke knipbeurt moet meer opbrengen dan je had gepland.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "fixed",
          title: "Vaste en variabele delen",
          teach: [
            "Vaste en variabele delen: afschrijving, rente en ruimte liggen per jaar vast; energie en slijtage gaan mee met de draaiuren. Draai meer uren en het vaste deel per uur zakt.\n\nDat is een valkuil: tarieven op basis van optimistische uren laten een nieuwe machine goedkoop lijken, en niemand controleert het tarief daarna nog.",
          ],
          why: [
            "Afschrijving, rente en ruimte moet je betalen, of de machine nu draait of stilstaat. Alleen energie en slijtage groeien met de draaitijd, dus extra uren verdunnen het vaste deel.",
          ],
          simpler: [
            "Denk aan een bioscoopzaal. De huur en de projector betaal je, of er nu veel films draaien of bijna geen. Alleen de stroom en de slijtage van de stoelen groeien mee met het aantal voorstellingen, dus op drukke dagen wordt de huur over meer voorstellingen verdeeld.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "interest",
          title: "Calculatorische rente over de helft",
          teach: [
            "Calculatorische rente is wat het geld in de machine elders had kunnen opbrengen. Die wordt vaak berekend over de helft van de aanschafprijs: het gemiddeld vastgezette vermogen over de levensduur bij lineaire afschrijving, elk jaar hetzelfde bedrag. Gereedschap en opspanmiddelen zitten soms in het tarief, soms worden ze per order gerekend.\n\nVergelijk je tarieven, eigen productie tegen een toeleverancier of tussen fabrieken, check dan eerst wat er in elk tarief zit.",
          ],
          why: [
            "Geld dat in een machine zit, kan nergens anders iets opbrengen. Bij lineaire afschrijving krimpt het vastgezette bedrag van de volle prijs tot niets, dus gemiddeld zit er ongeveer de helft vast.",
          ],
          simpler: [
            "Denk aan een kaars die gelijkmatig opbrandt. Ze begint hoog en eindigt als niets, dus over de hele levensduur ligt de gemiddelde hoogte ergens in het midden. Het geld dat in een machine zit krimpt op dezelfde manier, en de rente reken je over het gemiddelde bedrag in het midden.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "practice",
          title: "Praktijk: aanloop en echte uren",
          teach: [
            "Wat je ziet: één tarief per machinegroep in het ERP, het plannings- en administratiesysteem, vastgesteld bij aanschaf en zelden herzien. Volle tarieven met operator en overhead voor CNC-machines liggen bij Nederlandse toeleveranciers vaak ruwweg tussen €60 en €120 per uur; het deel voor alleen de machine is veel lager.\n\nVeelgemaakte fout: een nieuwe machine tijdens de aanloop (ramp-up), de eerste maanden waarin die trager loopt en vaker stilstaat, al tegen het eindtarief offreren. Scherpe vraag: “Op hoeveel uur is dit tarief gebaseerd, en hoeveel draaiden we echt?”",
          ],
          why: [
            "Een tarief wordt eenmaal bij aanschaf vastgesteld en dan in offertes overgenomen. Niemand ziet de echte uren, dus een offerte tegen het eindtarief verbergt de trage start van een nieuwe machine.",
          ],
          simpler: [
            "Denk aan een boomgaard die net is aangeplant. In de beginjaren geven de bomen weinig fruit, dus elke appel kost veel meer dan in een volgroeide boomgaard. Rekenen met de opbrengst van volgroeide bomen vanaf het begin is te optimistisch.",
          ],
          example: {
            kind: "worked",
            text: "Een nieuw 5-assig bewerkingscentrum (een CNC-freesmachine die het werkstuk kantelt en draait, zodat die vijf kanten in één opspanning bereikt): €600.000, levensduur 8 jaar, restwaarde €40.000. Rente 6% over de helft van de aanschafprijs. Ruimte €8.000, onderhoud €15.000, energie €9.000 per jaar; reken die voor het gemak allemaal als vaste jaarkosten. Gepland: twee ploegen, 3.600 productieve uren per jaar. Het investeringsvoorstel toont een tarief van €45 per uur.\n\nReken het tarief van €45 voor het bewerkingscentrum na. De afschrijving komt op €70.000 per jaar, de rente over de halve prijs op €18.000 en de overige kosten op €32.000: samen €120.000 per jaar. Bij 3.600 uur is dat €33,33 per uur zonder operator, dus die €45 bevat misschien een deel operator of overhead: vraag het na.\n\nToets dan de uren: in het eerste jaar haalt een nieuwe machine vaak veel minder productieve uren. Bij 2.400 uur geven dezelfde kosten €50 per uur zonder operator. Offreer dus met een realistische aanloop, niet met de eindsituatie.",
            split: "Reken het tarief",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Dat tarief gaat uit van 3.600 uur. Vorig jaar draaiden we er 2.400 op de oude. Offreer daarop.”",
      recall: [
        {
          q: "Het machine-uurtarief in je fabriek bevat de operator al. De kostprijsberekening van een onderdeel heeft een regel voor machinetijd tegen dat tarief, plus een arbeidsregel voor de operator aan die machine. Wat vind je daarvan?",
          options: [
            "Goed, want het loon van de operator staat los van de machinekosten",
            "Fout, want zo wordt dezelfde operator twee keer doorberekend",
            "Goed, want de tijd van de operator hoort op een eigen regel",
            "Fout, want de operator hoort in de overheadopslag van de fabriek",
          ],
          answer: "Fout, want zo wordt dezelfde operator twee keer doorberekend",
          hint: "Volg één minuut loon van de operator door de hele berekening.",
          why: "Een tarief met operator rekent die tijd al door, dus een arbeidsregel voor hetzelfde werk telt hem dubbel. Zit de operator niet in het tarief, dan is de arbeidsregel juist nodig: vraag welke van de twee het is. Een goede operator is veel waard, maar niet twee keer op dezelfde offerte.",
        },
        {
          q: "Twee machines kosten evenveel in aanschaf en gaan even lang mee. Machine B is aan het eind van de levensduur naar verwachting veel meer waard dan machine A. Hoe verhouden hun afschrijvingen per jaar zich?",
          options: [
            "B schrijft per jaar meer af, want het is de waardevollere machine",
            "B schrijft per jaar minder af, want de restwaarde is hoger",
            "Ze zijn gelijk, want prijs en levensduur zijn gelijk",
            "B schrijft in de eerste jaren minder af en later meer",
          ],
          answer: "B schrijft per jaar minder af, want de restwaarde is hoger",
          why: "Afschrijving verdeelt de aanschafprijs min de restwaarde over de levensduur, dus een hogere restwaarde laat per jaar minder af te schrijven over.",
        },
        {
          q: "In een machine-uurtarief zit calculatorische rente: wat het geld in de machine elders had opgebracht. Waarom reken je die meestal over de helft van de aanschafprijs?",
          options: [
            "Banken financieren ongeveer de helft van de prijs van een machine",
            "De helft van de aanschafprijs geldt als restwaarde",
            "Het vastgezette vermogen krimpt, dus gemiddeld zit de helft vast",
            "De Belastingdienst staat rente toe over de helft van de prijs",
          ],
          answer: "Het vastgezette vermogen krimpt, dus gemiddeld zit de helft vast",
          why: "Bij lineaire afschrijving daalt het vastgezette vermogen van de volle prijs naar niets, dus het gemiddelde over de levensduur is ongeveer de helft.",
        },
        {
          q: "Het uurtarief van een machine is berekend op 4.000 productieve uren per jaar. In werkelijkheid draait ze er 2.500. Wat is het gevolg?",
          options: [
            "Geen effect: het tarief is een standaard, dus het blijft geldig voor offertes",
            "De echte kosten per uur zijn hoger, dus offertes op dit tarief zijn te laag",
            "De echte kosten per uur zijn lager, dus offertes op dit tarief zijn te hoog",
            "De energiekosten per uur veranderen; de rest van het tarief klopt",
          ],
          answer: "De echte kosten per uur zijn hoger, dus offertes op dit tarief zijn te laag",
          why: "De jaarkosten, zoals afschrijving, lopen door als de machine stilstaat. Verdeel je hetzelfde bedrag over 2.500 in plaats van 4.000 uur, dan kost elk uur meer. Wie blijft offreren met het oude tarief, legt op elk uur geld toe.",
        },
        {
          q: "Het tarief van een machine is bepaald op een begroting van productieve uren. Welke van deze dingen kunnen de echte kosten per uur boven het tarief brengen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De fabriek voegt een tweede ploeg op de machine toe",
            "Lange storingen verkorten de productieve uren",
            "Omstellen duurt langer dan begroot",
            "Energie blijkt goedkoper dan aangenomen",
            "Onderhoudsstops nemen meer uren in beslag dan gepland",
          ],
          answers: [
            "Lange storingen verkorten de productieve uren",
            "Omstellen duurt langer dan begroot",
            "Onderhoudsstops nemen meer uren in beslag dan gepland",
          ],
          why: "Storingen, langere omsteltijden en langere onderhoudsstops verkorten allemaal de productieve uren waarover de jaarkosten worden verdeeld. Een extra ploeg voegt uren toe en goedkopere energie verlaagt maar één klein variabel deel.",
        },
        {
          q: "Je rekent uit wat een uur op een nieuwe machine kost. Wat betekent elke term daarbij?",
          kind: "match",
          pairs: [
            [
              "Productieve uren",
              "Uren dat de machine echt onderdelen maakt",
            ],
            [
              "Restwaarde",
              "Wat de machine aan het eind van de levensduur nog waard is",
            ],
            [
              "Calculatorische rente",
              "Wat het geld in de machine elders had kunnen opbrengen",
            ],
            [
              "Aanloop",
              "De eerste maanden, waarin een nieuwe machine trager loopt en vaker stilstaat",
            ],
          ],
          why: "De prijs min de restwaarde is wat de machine echt kost. Daar komt rente bij, want dat geld kon ook iets anders doen. Het totaal deel je door de productieve uren. In de aanloop zijn dat er minder, dus is een uur dan duurder.",
        },
      ],
      situation: {
        scene: "Je zit bij een machinebouwer. De operationeel manager vergelijkt het eigen tarief van €55 per uur met de €75 van een toeleverancier en concludeert dat zelf verspanen altijd goedkoper is.",
        ask: "Wat vraag je?",
        model: "Wat zit er in elk tarief: operator, overhead, gereedschap, programmeren, omstellen, transport? Op hoeveel productieve uren is onze €55 gebaseerd, en hoeveel draaide de machine vorig jaar echt? Zitten omstellen en programmeren bij de toeleverancier in de €75 terwijl wij ze apart rekenen? En zit onze machine vol: dan kost het werk dat we wegduwen ook geld.",
        rubric: [
          "Vraagt wat elk tarief bevat voordat er vergeleken wordt",
          "Toetst de productieve uren achter het eigen tarief aan de werkelijkheid",
          "Brengt capaciteit in: is de eigen machine echt vrij",
        ],
      },
      sayIt: "Leg een operationeel manager in 60 seconden uit waarom een machine-uurtarief zo sterk afhangt van de uren die je aanneemt.",
      terms: [
        {
          term: "Machine-uurtarief",
          def: "De jaarkosten van een machine gedeeld door de productieve uren.",
        },
        {
          term: "Afschrijving",
          def: "Aanschafprijs min restwaarde, verdeeld over de levensduur in jaren.",
        },
        {
          term: "Productieve uren",
          def: "De uren dat de machine echt onderdelen maakt, na stilstand, onderhoud en leegloop.",
        },
        {
          term: "Restwaarde",
          def: "Wat de machine naar verwachting aan het eind van de levensduur nog waard is.",
        },
        {
          term: "Calculatorische rente",
          def: "Een kostenpost voor het vermogen dat in de machine vastzit, vaak een percentage over de helft van de aanschafprijs.",
        },
        {
          term: "Aanloop",
          def: "De eerste maanden van een nieuwe machine of lijn, waarin die trager loopt en vaker stilstaat dan gepland.",
        },
      ],
    },
    {
      id: "eng.cost.abc",
      gist: "ABC verdeelt overhead naar wat die veroorzaakt, per kostendrijver; time-driven ABC deelt door de praktische capaciteit, zodat onbenutte capaciteit zichtbaar blijft.",
      title: "Overhead naar activiteit: ABC en time-driven ABC",
      pre: [
        {
          q: "Een fabriek verdeelt al haar overhead over directe arbeidsuren. Ze automatiseert één lijn, en de directe arbeidsuren van de fabriek dalen met een kwart. De overhead blijft gelijk. Wat gebeurt er met het overheadtarief per arbeidsuur?",
          options: [
            "Dat stijgt, want dezelfde overhead gaat over minder uren",
            "Dat daalt met een kwart, net als de verdwenen arbeidsuren",
            "Dat blijft gelijk, want de overhead zelf is niet veranderd",
            "Dat daalt op de geautomatiseerde lijn en blijft elders gelijk",
          ],
          answer: "Dat stijgt, want dezelfde overhead gaat over minder uren",
          why: "Dezelfde overhead over driekwart van de uren: het tarief per uur stijgt met een derde. Producten met veel arbeidsuren dragen nu nog meer overhead.",
        },
      ],
      parts: [
        {
          id: "keys",
          title: "Eén sleutel vertekent de kostprijs",
          teach: [
            "Veel fabrieken verdelen overhead met één sleutel, zoals een opslag op arbeidsuren. Dat werkte toen directe arbeid de grootste kostenpost was. In geautomatiseerde fabrieken krimpt de arbeidsbasis terwijl de overhead groeit, dus opslagen van een paar honderd procent op arbeid zijn niet ongewoon.\n\nRobin Cooper en Robert Kaplan lieten eind jaren tachtig zien dat zulke sleutels kostprijzen vertekenen: producten die veel overhead veroorzaken lijken goedkoop, simpele hardlopers (high runners) lijken duur.",
          ],
          why: [
            "Een sleutel telt alleen wat die kan zien. Als automatisering de arbeidsuren laat krimpen, ligt dezelfde overhead op minder uren, dus het tarief zwelt op en de producten met de meeste uren betalen alles.",
          ],
          simpler: [
            "Denk aan een etentje met een grote groep, waarbij de rekening gelijk over alle gasten wordt verdeeld. De gast die alleen water dronk, betaalt evenveel als de gast met voorgerecht, biefstuk en dessert. Zo’n simpele verdeling verbergt wie echt wat gebruikte.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "steps",
          title: "Pools, drijvers en tarieven",
          teach: [
            "Activity-based costing gaat in drie stappen. Groepeer overhead in kostenpools (cost pools), één per activiteit: omstellen, inkoop, inspectie, engineeringwijzigingen. Kies per pool een kostendrijver (cost driver), de gebeurtenis die het werk veroorzaakt: het aantal omstellingen, orders of inspecties.\n\nHet tarief is de kosten van de pool gedeeld door het volume van de drijver. Een omstelpool van €240.000 met 1.200 omstellingen per jaar geeft €200 per omstelling. Een stuk uit series van 10 draagt dan €20 omsteloverhead; uit series van 500 €0,40. Per product: tarief maal gebruikte gebeurtenissen.",
          ],
          why: [
            "Activiteiten kosten per gebeurtenis verschillende bedragen. Met een eigen pool en drijver per activiteit komt elke kost terecht bij de producten die de gebeurtenissen veroorzaken.",
          ],
          simpler: [
            "Denk aan een wasserij die per stuk rekent in plaats van per kilo. Een overhemd kost weinig en een dekbed meer, dus elke soort wasgoed heeft een eigen prijs. Zwaar werk verdwijnt zo niet meer in een gemiddelde.",
          ],
          ask: [
            "r0",
            "r5",
          ],
        },
        {
          id: "tdabc",
          title: "Time-driven ABC",
          teach: [
            "Klassieke ABC draaide op interviews: “welk deel van je tijd gaat naar welke activiteit?” Mensen komen op 100% uit, dus leegloop verdwijnt in de tarieven, en het model was duur om bij te houden.\n\nKaplan en Steven Anderson stelden in 2004 time-driven ABC voor (Harvard Business Review). Dat vraagt twee schattingen per afdeling: het capaciteitskostentarief (capacity cost rate), de kosten gedeeld door de praktische capaciteit in minuten, en de minuten per handeling, zoals 20 minuten voor een standaard inkooporder.",
          ],
          why: [
            "Gevraagd waaraan ze hun tijd besteden, melden mensen nooit lege minuten, dus alle kosten belanden op producten. Delen door de minuten die echt gewerkt kunnen worden, laat het lege deel zichtbaar.",
          ],
          simpler: [
            "Denk aan een tennisbaan die de club per minuut verhuurt. De prijs per minuut is de jaarkosten gedeeld door de minuten dat de baan realistisch te gebruiken is, niet door de minuten die spelers opgeven. Een lege baan blijft dan gewoon zichtbaar als een lege baan.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "capacity",
          title: "Praktische en onbenutte capaciteit",
          teach: [
            "Praktische capaciteit (practical capacity) is de tijd die mensen of machines echt kunnen werken, na pauzes, training en overleg; Kaplan en Anderson noemen als startpunt ruwweg 80 tot 85% van de theoretische capaciteit.\n\nVoorbeeld: inkoop kost €360.000 per jaar en kan praktisch 300.000 minuten werken, dus een minuut kost €1,20. Gebruiken de orders 250.000 minuten, dan zijn de andere 50.000 minuten, €60.000, onbenutte capaciteit (unused capacity). Die rapporteer je apart, en die komt niet op de producten.",
          ],
          why: [
            "Niemand werkt alle betaalde minuten, want pauzes, training en overleg horen erbij. Met praktische capaciteit krijg je een eerlijke prijs per werkminuut en blijven de overgebleven minuten zichtbaar.",
          ],
          simpler: [
            "Denk aan een boekenplank. Je zet er nooit boeken tot aan de rand op, want je moet een boek er nog uit kunnen trekken. De bruikbare ruimte is dus kleiner dan de plank lang is, en de ruimte die overblijft verberg je niet tussen de boeken: die zie je gewoon als lege ruimte.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "practice",
          title: "Praktijk: wie betaalt voor wie",
          model: { id: 'eng.cost.abc.practice', after: 0 },
          teach: [
            "Wat je ziet: ABC-studies laten zien dat kleine specials, kleine orders en veeleisende klanten worden betaald door de hardlopers. Valkuilen: een ABC-model in het ERP dat niemand bijhoudt, en drijvers zo gedetailleerd dat de discussie over het model gaat, niet over de fabriek.\n\nDeskundigen verschillen: Lean-accountants zoals Brian Maskell geven de voorkeur aan simpele waardestroomkosten, die alle kosten van één productfamilie bij elkaar nemen, boven gedetailleerde productkostprijzen. Scherpe vraag: “Welke producten veroorzaken deze overhead, en laat onze sleutel dat zien?”",
          ],
          why: [
            "Een model dat niemand bijwerkt, drijft weg van de fabriek, en een model dat te gedetailleerd is, kost meer moeite dan het oplevert. Beide eindigen met discussie over het model in plaats van over het werk.",
          ],
          simpler: [
            "Denk aan een wegenatlas die elk karrenspoor laat zien. Zo’n atlas klopt, maar het plannen van een reis verdwijnt in de details en niemand houdt de atlas bij. Een grovere kaart die mensen echt gebruiken, is meer waard.",
          ],
          example: {
            kind: "faded",
            text: "Een maker van hydraulische cilinders heeft een omstelpool van €240.000 per jaar (instellers, eerste-stukcontroles) voor 1.200 omstellingen. Nu zit die omstelkost in de overhead, verdeeld tegen €6 per direct arbeidsuur. Een standaardcilinder vraagt 1,0 arbeidsuur en wordt gemaakt in series van 500; een special vraagt 1,5 uur en komt in series van 10. Verkoop zegt dat de specials de winstgevendste lijn zijn.",
            ask: "Welke omstelkosten draagt elke cilinder nu, en wat zou ABC geven?",
            reveal: "Nu: de standaard draagt €6 omstelkosten, de special €9.\n\nABC geeft €200 per omstelling. De standaard draagt dan €0,40 per stuk, de special €20.\n\nDe standaard krijgt dus €5,60 te veel en de special €11 te weinig. Specials kunnen nog steeds de moeite waard zijn, maar tegen een prijs die hun omstellingen dekt, of met minder, grotere afroepen. Check de studie met de controller voordat iemand prijzen aanpast.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "Wat engineers zeggen: “De specials zien er goed uit omdat de hardlopers hun omstellingen betalen. Leg de omstellingen waar ze gebeuren en het beeld draait om.”",
      recall: [
        {
          q: "Een fabriek deelt de kosten van omstellen door het aantal omstellingen. Volgend jaar blijven de kosten gelijk, maar er zijn twee keer zoveel omstellingen. Product A wordt elk jaar één keer omgesteld. Wat merkt product A?",
          options: [
            "Het krijgt half zoveel omstelkosten als dit jaar",
            "Het krijgt evenveel, want het wordt even vaak omgesteld",
            "Het krijgt het dubbele, want er zijn meer omstellingen",
            "Het krijgt niets meer, want de andere producten betalen",
          ],
          answer: "Het krijgt half zoveel omstelkosten als dit jaar",
          why: "Hetzelfde bedrag wordt over twee keer zoveel omstellingen verdeeld, dus één omstelling kost de helft. Product A verandert zelf niet, en krijgt toch een ander bedrag. Kijk dus bij een nieuwe kostprijs ook naar wat er elders in de fabriek veranderde. Deze manier van verdelen heet activity-based costing (ABC).",
        },
        {
          hint: 'Een tarief is een deling, en de naam zegt waarvan. Wat staat er boven de streep, en wat eronder?',
          q: "Je wilt voor een afdeling het capaciteitskostentarief weten: wat een minuut werk daar kost (time-driven ABC). Welke twee getallen vraag je op?",
          options: [
            "De jaarkosten en het aantal orders dat ze heeft behandeld",
            "Het aantal medewerkers en de gemiddelde kosten per persoon",
            "De uren die vorig jaar zijn gewerkt en de uren die volgend jaar zijn gepland",
            "De jaarkosten en de praktische capaciteit die ze heeft, in minuten",
          ],
          answer: "De jaarkosten en de praktische capaciteit die ze heeft, in minuten",
          why: "Time-driven ABC deelt de kosten van de afdeling door de praktische capaciteit in minuten. Een order kost dan de minuten die de order duurt maal dat tarief.",
        },
        {
          q: "Bij time-driven ABC deel je de kosten van een afdeling door haar praktische capaciteit: de tijd die ze echt kan werken. Waarom niet door de uren die mensen zeggen bezig te zijn?",
          options: [
            "Omdat praktische capaciteit de wettelijke norm is voor de kostprijs",
            "Omdat dan de kostprijs van de producten lager uitvalt",
            "Zodat de kosten van onbenutte capaciteit zichtbaar blijven",
            "Omdat de uren die mensen noteren niet in het ERP staan",
          ],
          answer: "Zodat de kosten van onbenutte capaciteit zichtbaar blijven",
          why: "Enquêtes naar bezette tijd komen op 100% uit, dus leegloop belandt op de producten. Praktische capaciteit laat zien wat onbenut is, en die kosten rapporteer je apart.",
        },
        {
          q: "Een fabriek verdeelt de kosten van kantoor, planning en omstellen (overhead) over haar producten. Een product met veel arbeidsuren krijgt veel overhead, een product met weinig uren weinig. Welke producten lijken dan meestal goedkoper dan ze echt zijn?",
          options: [
            "Standaardproducten met hoog volume die in heel grote series lopen",
            "Producten met de meeste directe arbeidsuren per stuk",
            "Producten met een lage verkoopprijs en een lage marge",
            "Kleine specials met veel omstellingen, orders en wijzigingen",
          ],
          answer: "Kleine specials met veel omstellingen, orders en wijzigingen",
          why: "Een kleine serie vraagt een eigen order, een eigen omstelling en vaak een aangepaste tekening. Dat werk is voor tien stuks even groot als voor tienduizend. Maar tien stuks hebben weinig arbeidsuren, dus betalen ze er bijna niets van. De grote series betalen de rest.",
        },
        {
          q: "Een fabriek verdeelt kosten van kantoor en omstellen over haar producten, naar het werk dat elk product vraagt. Dat heet activity-based costing (ABC). Aan welke signalen zie je dat het rekenmodel niet meer deugt? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De kosten zijn ingedeeld naar soort werk, zoals omstellen en keuren",
            "Het model zit in de computer en niemand werkt het nog bij",
            "Het is zo ingewikkeld dat de discussie over het model zelf gaat",
            "De controller loopt het model af en toe met de afdelingen na",
            "Van een product kun je uitleggen waar zijn kantoorkosten vandaan komen",
          ],
          answers: [
            "Het model zit in de computer en niemand werkt het nog bij",
            "Het is zo ingewikkeld dat de discussie over het model zelf gaat",
          ],
          why: "Een fabriek verandert, dus een model dat niemand bijwerkt geeft na een paar jaar oude antwoorden. En is het te ingewikkeld, dan praat men over de rekenmethode en niet over de kosten. De andere drie zie je juist bij een model dat werkt.",
        },
        {
          q: "Een fabriek wil algemene kosten, zoals inkoop en omstellen, eerlijk over haar producten verdelen. Een product dat veel omstellingen vraagt, moet er meer van dragen. Zet de stappen in de goede volgorde.",
          kind: "order",
          items: [
            "Verdeel de algemene kosten over soorten werk, zoals omstellen en inkoop",
            "Tel hoe vaak elk van die soorten werk gebeurt, zoals 1.200 omstellingen",
            "Deel de kosten van elke soort door dat aantal: zo weet je de prijs per keer",
            "Reken elk product die prijs, zo vaak als het dat werk vraagt",
          ],
          why: "Je kunt pas tellen als je weet welke soorten werk er zijn. Zonder telling is er geen prijs per keer, en zonder die prijs kun je een product niets rekenen. Dit heet activity-based costing (ABC).",
        },
      ],
      situation: {
        scene: "Je zit bij een maker van rvs-tanks. De controller, de financiële man of vrouw die de cijfers bewaakt, wil stoppen met offreren van kleine maatwerktanks: “op onze kostprijzen spelen ze nauwelijks quitte.” Engineering vindt juist dat het maatwerk de fabriek bijzonder maakt.",
        ask: "Wat stel je voor voordat iemand besluit?",
        model: "Laten we eerst kijken hoe de overhead in deze kostprijzen komt. Is het één opslag op arbeidsuren, dan dragen de maatwerktanks misschien te weinig van het ontwerp-, omstel- en inkoopwerk, of juist te veel van iets anders. Een korte time-driven ABC-studie van de drie grootste ondersteunende activiteiten, samen met de controller, laat zien wat elk type tank echt veroorzaakt, en hoeveel capaciteit onbenut is. Dan besluiten we op feiten: prijs aanpassen, ordergroottes veranderen, of stoppen.",
        rubric: [
          "Vraagt hoe de overhead in de kostprijzen wordt verdeeld",
          "Stelt een gerichte ABC- of time-driven ABC-studie met de controller voor",
          "Houdt het besluit open tot activiteitskosten en onbenutte capaciteit bekend zijn",
        ],
      },
      sayIt: "Leg een controller in 60 seconden uit wat time-driven ABC toevoegt aan een opslag op arbeidsuren, en wat het kost om bij te houden.",
      terms: [
        {
          term: "Kostenpool",
          def: "De overhead van één activiteit, zoals omstellen of inkoop, verzameld om via de drijver te verdelen.",
        },
        {
          term: "Kostendrijver",
          def: "De gebeurtenis die het werk van een activiteit veroorzaakt, zoals het aantal omstellingen, orders of inspecties.",
        },
        {
          term: "Time-driven ABC",
          def: "ABC met twee schattingen: de kosten van een afdeling per minuut praktische capaciteit, en de minuten per handeling.",
        },
        {
          term: "Capaciteitskostentarief",
          def: "De kosten van een afdeling gedeeld door de praktische capaciteit, meestal per minuut.",
        },
        {
          term: "Praktische capaciteit",
          def: "De tijd die mensen of machines echt kunnen werken, na pauzes, training en overleg.",
        },
        {
          term: "Onbenutte capaciteit",
          def: "Praktische capaciteit die geen product of klant gebruikte; de kosten worden apart gerapporteerd, niet op producten gelegd.",
        },
      ],
    },
    {
      id: "eng.cost.shouldcost",
      gist: "Schat zelf wat een onderdeel zou moeten kosten en lees de offerte per kostenpost: dan gaat het prijsgesprek over feiten, niet over afdingen.",
      title: "Should-cost en een offerte lezen",
      pre: [
        {
          q: "Staal wordt 10 procent duurder. Een leverancier die elke maand nieuw staal inkoopt, vraagt 10 procent meer voor het hele onderdeel. Welke vraag laat het best zien of dat terecht is?",
          options: [
            "Hoeveel staal hij nog tegen de oude prijs heeft liggen",
            "Hoeveel van de stukprijs staal is, en over welk gewicht",
            "Hoeveel winst hij op dit moment op het onderdeel maakt",
            "Hoeveel andere leveranciers hun prijs nu verhogen",
          ],
          answer: "Hoeveel van de stukprijs staal is, en over welk gewicht",
          why: "Is staal een derde van de prijs, dan hoort ook maar dat derde deel te stijgen. Let op het gewicht: het eindgewicht, of ook het afgesneden staal. Oude voorraad zou een goede vraag zijn als hij voor maanden had ingekocht, maar hij koopt elke maand. Winst en andere leveranciers zeggen niets over zijn staal.",
        },
      ],
      parts: [
        {
          id: "estimate",
          title: "De should-cost-schatting",
          teach: [
            "Een should-cost is je eigen schatting van wat een onderdeel zou moeten kosten bij een efficiënte leverancier, van onderop opgebouwd zoals een kostprijs: materiaal naar gewicht en prijs, procestijd per stap × een marktconform uurtarief, omstellen, uitval, overhead en een redelijke winstmarge.\n\nHet maakt van een prijsgesprek een gesprek over feiten in plaats van afdingen: “Jullie offerte gaat uit van 9 minuten verspanen; wij zien er 6. Wat missen we?”",
          ],
          why: [
            "Afdingen heeft geen feiten om over te praten. Een schatting van onderop geeft beide kanten getallen, zodat het gesprek over een bepaalde regel kan gaan in plaats van over het totaal.",
          ],
          simpler: [
            "Denk aan een offerte van een schilder voor een woonkamer. Als je ongeveer weet hoeveel liter verf en hoeveel uren werk de kamer vraagt, kun je vragen waar het bedrag van de schilder afwijkt van het jouwe, in plaats van alleen te zeggen dat het te hoog is.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "breakdown",
          title: "Een offerte per onderdeel lezen",
          teach: [
            "Lees een offerte per kostenpost. Vraag om een kostenopbouw: materiaal, bewerking, omstellen, gereedschap, verpakking, logistiek, marge.\n\nEenmalige kosten zoals matrijzen en opspanmiddelen horen los van de stukprijs, met duidelijk eigendom van het gereedschap. Jaarvolume en seriegrootte moeten erin staan, want de stukprijs hangt van allebei af.",
          ],
          why: [
            "Eén prijs verbergt waar het geld naartoe gaat. Gesplitst in regels zie je welke regel afwijkt, en worden eenmalige kosten niet steeds opnieuw in de stukprijs betaald.",
          ],
          simpler: [
            "Denk aan een gespecificeerde hotelrekening. De kamer, het ontbijt en de schoonmaakkosten staan elk op een eigen regel. Je ziet wat je elke nacht betaalt en wat alleen bij aankomst, in plaats van een totaalbedrag waar je geen vragen over kunt stellen.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "index",
          title: "Materiaalindexclausules",
          teach: [
            "Materiaal stuurt vaak de prijsbewegingen. Voor metalen en kunststoffen hebben veel contracten een materiaalindexclausule: het materiaaldeel van de prijs volgt een gepubliceerde prijsindex, bijvoorbeeld elk kwartaal bijgesteld. Dan hoeft de leverancier geen marge voor speculatie in te bouwen, en draag jij het marktrisico open en bloot.\n\nCheck op welk gewicht de index slaat: het eindgewicht of het brutogewicht inclusief snijverlies.",
          ],
          why: [
            "Een leverancier die de toekomst moet raden, rekent een veiligheidsmarge op de materiaalprijs. Een openbare index maakt het risico gedeeld en zichtbaar, en beide kanten kunnen het nalopen.",
          ],
          simpler: [
            "Denk aan een visboer die de dagprijs baseert op de openbare veilingprijs plus een vaste marge. Niemand hoeft de markt te raden: de prijs volgt een openbaar getal, en dat kan iedereen opzoeken, koper en verkoper.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "learning",
          title: "De leercurve",
          model: { id: 'eng.cost.shouldcost.learning', after: 0 },
          teach: [
            "De leercurve (learning curve): bij arbeidsintensief werk zakt de tijd per stuk bij elke verdubbeling van het cumulatieve volume (alle stuks tot nu toe) naar een vast percentage, vaak 80 tot 90%. Bij een curve van 85% kost stuk 200 85% van de tijd van stuk 100.\n\nWright (1936) beschreef het voor de vliegtuigbouw, met de gemiddelde tijd over alle stuks; de versie per stuk wordt meestal aan Crawford toegeschreven. Een prijs die jaren gelijk blijft terwijl het volume groeit, suggereert dat de besparing bij de leverancier blijft.",
          ],
          why: [
            "Mensen worden sneller in herhaald werk, dus de tijd per stuk daalt naarmate het totaal dat is gemaakt groeit.",
          ],
          simpler: [
            "Denk aan een legpuzzel die je steeds opnieuw maakt. In het begin word je snel beter, later gaat het in kleine stapjes, en de tijd per puzzel daalt met een vast percentage naarmate je totale ervaring groeit.",
          ],
          ask: [
            "r0",
            "r1",
          ],
        },
        {
          id: "practice",
          title: "Value engineering en open boeken",
          teach: [
            "Value engineering is samen met de leverancier de tekening doorlopen om kosten te schrappen zonder functie te verliezen: een ruimere tolerantie, een standaardmateriaal, een bewerking minder. Vraag om hun bewerkingsvolgorde (routing): de stappen met machines en tijden.\n\nValkuilen: een botte “min 5%” voor elke leverancier, of de marge uitknijpen tot de leverancier hoeken afsnijdt. Deskundigen verschillen over open boeken (open-book costing); veel leveranciers laten hun cijfers niet zien. Scherpe vraag: “Welke regel in jullie kostenopbouw wijkt het meest af van de onze, en waarom?”",
          ],
          why: [
            "Een botte korting negeert waar de kosten echt zitten, en margeknijpen verleidt een leverancier tot hoeken afsnijden. Kijken naar de eigen stappen van de leverancier laat zien waar een wijziging beide kanten helpt.",
          ],
          simpler: [
            "Denk aan een crashdieet dat van alle maaltijden hetzelfde deel afsnijdt, ook van de groenten die je nodig hebt. Het gewicht gaat omlaag, maar je verliest kracht. Een botte korting bij leveranciers werkt zo ook: ze kan eruit knijpen wat het onderdeel nodig heeft.",
          ],
          example: {
            kind: "faded",
            text: "Een leverancier offreert €17,50 per verspaand aluminium huis bij 5.000 per jaar. Jouw should-cost bouwt materiaal op tot €4,05 (0,9 kg bruto tegen €4,50 per kg), verspanen tot €7,00 (6 minuten tegen een markttarief van €70 per uur) en omstellen tot €0,40 per stuk, en telt daar 15% voor uitval en overhead en 8% marge bij. Het komt op zo’n €14,20.\n\nInkoop wil €14,20 eisen.",
            ask: "Wat zou jij nu doen?",
            reveal: "Eis niet zomaar je eigen getal. Vraag om hun kostenopbouw en vergelijk regel voor regel.\n\nGaan ze uit van 9 minuten verspanen, vraag dan waarom: een oudere machine, extra bewerkingen, een andere opspanning? Misschien zien ze een tolerantie of oppervlakte-eis op de tekening die tijd kost die jij niet hebt meegerekend, en is die versoepelen voor allebei goedkoper.\n\nIs hun materiaalgewicht hoger, check dan welke staafmaat ze gebruiken. Word het eerst eens over de feiten; de prijs volgt.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Onze should-cost zegt veertien. Voordat we gaan duwen: laat hun bewerkingsvolgorde eens zien. Als ze negen minuten nodig hebben, ligt het misschien aan onze tekening.”",
      recall: [
        {
          hint: 'Hoeveel beugels moeten er in totaal gemaakt zijn voordat het aantal is verdubbeld?',
          q: "Een leverancier heeft al 8.000 beugels gemaakt. Telkens als dat totaal verdubbelt, kost een beugel nog 80% van de tijd die hij daarvoor kostte. Volgend jaar maakt hij er 1.000 bij. Hoeveel sneller maakt hij een beugel aan het eind van dat jaar?",
          options: [
            "Zo’n 20% sneller, want er is een jaar ervaring bij gekomen",
            "Net zo snel als nu, want na 8.000 stuks is het team uitgeleerd",
            "Een paar procent sneller, want 1.000 erbij is geen verdubbeling",
            "Ruim 10% sneller, want 1.000 stuks is ruim 10% van 8.000",
          ],
          answer: "Een paar procent sneller, want 1.000 erbij is geen verdubbeling",
          why: "De tijd zakt pas naar 80% bij 16.000 beugels. Met 9.000 is hij daar nog ver vanaf: een beugel gaat dan zo’n 4% sneller. In het begin verdubbelt het aantal snel, na duizenden stuks duurt dat jaren. Reken bij een ervaren leverancier dus niet op een grote daling. Dit heet een leercurve.",
        },
        {
          hint: 'Kijk hoe je van stuk 100 naar stuk 200 ging. Is de stap van 200 naar 400 net zo’n stap of niet?',
          q: "Hoe vaker mensen iets maken, hoe sneller het gaat. Bij een onderdeel kost stuk 100 nog 40 minuten en stuk 200 nog 34 minuten: 85% daarvan. Dat gebeurt telkens als het aantal verdubbelt. Hoeveel tijd kost stuk 400?",
          options: [
            "Weer 34 minuten, want iedereen is nu ingewerkt",
            "28 minuten, want er gaan weer 6 minuten af",
            "34 minuten, want het is 85% van stuk 100",
            "Zo’n 29 minuten, want het is 85% van stuk 200",
          ],
          answer: "Zo’n 29 minuten, want het is 85% van stuk 200",
          why: "Van 200 naar 400 is weer een verdubbeling, dus neem je 85% van de laatste tijd: 34 minuten. De winst in minuten wordt elke keer kleiner. Dit heet een leercurve, en je gebruikt hem om een lagere prijs bij grote aantallen te bespreken.",
        },
        {
          q: "Een leverancier maakt voor jouw onderdeel een mal. Hij wil de kosten verdelen over de stukprijs. Over twee jaar wil je misschien naar een andere leverancier. Waarom vraag je de mal als aparte regel in de offerte?",
          options: [
            "Dan staat vast wat de mal kost en van wie hij is",
            "Dan betaal je de mal pas als het onderdeel goed is",
            "Dan blijft de stukprijs gelijk als je minder afneemt",
            "Dan betaalt de leverancier het onderhoud van de mal",
          ],
          answer: "Dan staat vast wat de mal kost en van wie hij is",
          why: "Zit de mal in de stukprijs, dan betaal je door als hij allang is afbetaald. En stap je over, dan krijg je ruzie over van wie hij is. Betalen na goedkeuring en wie de mal onderhoudt, kun je ook afspreken, maar dat volgt niet vanzelf uit een aparte regel.",
        },
        {
          hint: 'Een contract loopt jaren en de marktprijs van staal of aluminium niet stil. Waar moet de clausule dan voor zorgen?',
          q: "Een klant en een leverancier sluiten een contract van drie jaar voor aluminium onderdelen. Er staat een materiaalindexclausule in. Wat gebeurt er als aluminium op de markt duurder wordt?",
          options: [
            "De stukprijs blijft gelijk, en de leverancier draagt het verschil",
            "Het aluminiumdeel van de prijs stijgt mee met een gepubliceerde index",
            "De hele stukprijs stijgt mee met een gepubliceerde index",
            "De leverancier mag een nieuwe prijs voorstellen voor het contract",
          ],
          answer: "Het aluminiumdeel van de prijs stijgt mee met een gepubliceerde index",
          why: "De index is openbaar, dus niemand hoeft te gokken of te onderhandelen. Loon en machine-uren volgen het aluminium niet, dus die blijven zoals afgesproken. Zonder clausule moet de leverancier het risico dragen, en dan bouwt hij vooraf een marge in die jij betaalt, ook als de prijs daalt.",
        },
        {
          q: "Je gaat met een leverancier over de prijs van een onderdeel praten. Vooraf reken je zelf uit wat het zou moeten kosten: materiaal, machinetijd en marge. Wat kun je met die berekening doen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Vragen waarom hij meer machinetijd rekent dan jij verwacht",
            "Je eigen bedrag eisen en niet vertellen hoe je eraan komt",
            "Per post over feiten praten in plaats van over het totaal af te dingen",
            "Nagaan of zijn prijs past bij een leverancier die goed werkt",
            "De berekening opzij leggen en de prijs van vorig jaar vragen",
          ],
          answers: [
            "Vragen waarom hij meer machinetijd rekent dan jij verwacht",
            "Per post over feiten praten in plaats van over het totaal af te dingen",
            "Nagaan of zijn prijs past bij een leverancier die goed werkt",
          ],
          why: "De berekening heet een should-cost. Ze laat zien waar jullie verschillen, en daar kun je naar vragen. Misschien weet hij iets wat jij niet zag. Een bedrag eisen zonder uitleg geeft een ruzie over het totaal, en daar leert niemand van.",
        },
        {
          q: "Je gaat met een leverancier praten over de prijs van een onderdeel. Wat betekent elke term?",
          kind: "match",
          pairs: [
            [
              "Should-cost",
              "Je eigen schatting van wat een onderdeel hoort te kosten bij een efficiënte leverancier",
            ],
            [
              "Kostenopbouw",
              "Een offerte gesplitst in materiaal, bewerking, omstellen, gereedschap en marge",
            ],
            [
              "Bewerkingsvolgorde",
              "De stappen met machines en tijden waarmee het onderdeel wordt gemaakt",
            ],
            [
              "Value engineering",
              "De tekening met de leverancier doorlopen om kosten te schrappen zonder functie te verliezen",
            ],
          ],
          why: "Je eigen schatting maak je uit de stappen en tijden waarmee het onderdeel ontstaat. Leg je die naast de gesplitste offerte, dan zie je waar jullie verschillen. Bij value engineering verander je het ontwerp zelf, zodat het voor allebei goedkoper wordt.",
        },
      ],
      situation: {
        scene: "Je zit in een overleg bij een klant. Inkoop vraagt engineering om “10% eraf te halen” bij de verspaande onderdelen van een belangrijke leverancier, omdat dat de besparingsdoelstelling van dit jaar is.",
        ask: "Wat stel je voor of vraag je?",
        model: "Hebben we een should-cost voor de grootste onderdelen, zodat we weten of 10% realistisch is? Kunnen we de leverancier om een kostenopbouw vragen en de procestijden regel voor regel vergelijken? Zitten er eisen op de tekening, zoals toleranties, oppervlakte-eisen of materiaalsoorten, die kosten opdrijven zonder functie toe te voegen? Is het volume gegroeid sinds de prijs is vastgesteld, zodat er een leereffect zichtbaar zou moeten zijn? En is het materiaaldeel aan een index gekoppeld, zodat we niet over staalprijzen hoeven te ruziën?",
        rubric: [
          "Stelt een should-cost en een kostenopbouw voor in plaats van een botte procentuele eis",
          "Kijkt naar tekeningeisen die de kosten opdrijven",
          "Brengt volume en leereffect in, en materiaalindexatie",
        ],
      },
      sayIt: "Leg een inkoper in 60 seconden uit wat een should-cost is en hoe die een prijsonderhandeling verandert.",
      terms: [
        {
          term: "Should-cost",
          def: "Je eigen schatting van onderop van wat een onderdeel zou moeten kosten bij een efficiënte leverancier.",
        },
        {
          term: "Kostenopbouw",
          def: "Een offerte uitgesplitst in materiaal, bewerking, omstellen, gereedschap, logistiek en marge.",
        },
        {
          term: "Materiaalindexclausule",
          def: "Een contractbepaling die het materiaaldeel van de prijs laat meebewegen met een gepubliceerde index.",
        },
        {
          term: "Leercurve",
          def: "De tijd per stuk zakt bij elke verdubbeling van het cumulatieve volume naar een vast percentage.",
        },
        {
          term: "Bewerkingsvolgorde",
          def: "De lijst van bewerkingsstappen voor een onderdeel, met de machine en de tijd per stap (routing).",
        },
        {
          term: "Value engineering",
          def: "Een ontwerp doorlopen om kosten te schrappen zonder functie te verliezen, vaak samen met de leverancier.",
        },
      ],
    },
    {
      id: "eng.cost.contribution",
      gist: "Bij vrije capaciteit levert een eenmalige extra order winst op zolang de prijs boven de variabele kosten ligt, ook onder de integrale kostprijs.",
      title: "Vast, variabel en de extra order",
      pre: [
        {
          q: "De fabriek heeft capaciteit over. Een klant biedt een eenmalige order aan tegen een prijs onder de integrale kostprijs, maar boven het materiaal en de andere variabele kosten. Wat doet de order financieel?",
          options: [
            "Die kost geld, want de prijs ligt onder de kostprijs",
            "Geen effect op de winst; de order houdt de machines bezig",
            "Die verhoogt de kostprijs van de andere producten",
            "Die levert winst op, tenzij de order beter werk wegduwt",
          ],
          answer: "Die levert winst op, tenzij de order beter werk wegduwt",
          why: "Met vrije capaciteit zijn de vaste kosten er toch al; elke prijs boven de variabele kosten levert winst op, zolang de order geen beter werk wegduwt en andere prijzen niet omlaag trekt.",
        },
      ],
      parts: [
        {
          id: "fixedvar",
          title: "Vast, variabel en dekkingsbijdrage",
          teach: [
            "Vaste kosten blijven op korte termijn gelijk, wat je ook maakt: huur, vast personeel, afschrijving. Variabele kosten bewegen mee met elk stuk: materiaal, procesenergie, verpakking, stukloon of uitzendkrachten.\n\nDekkingsbijdrage = prijs − variabele kosten per stuk: wat elk stuk bijdraagt aan het dekken van de vaste kosten en aan de winst.",
          ],
          why: [
            "Vaste kosten moet je betalen, hoeveel je ook maakt, terwijl variabele kosten pas ontstaan als een stuk wordt gemaakt. Wat een stuk toevoegt is dus de prijs min alleen de kosten die het veroorzaakt.",
          ],
          simpler: [
            "Denk aan een limonadekraam op de kermis. De citroenen en bekers gaan op met elk glas, terwijl de huur van de standplaats moet worden betaald, wat je ook verkoopt. Elk glas levert de prijs min de citroenen en de beker die erin zaten.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "extra",
          title: "De extra order op vrije capaciteit",
          teach: [
            "De integrale kostprijs (full cost price), alle kosten per stuk inclusief een deel van de overhead, bevat een deel van de vaste kosten. Bij een eenmalig besluit met vrije capaciteit verandert dat deel niet: de vaste kosten zijn er toch. Een extra order boven de variabele kosten levert dus winst op, ook als de prijs onder de integrale kostprijs zit.\n\nDe risico’s: de order vult capaciteit die je later nodig hebt, en andere klanten willen dezelfde prijs.",
          ],
          why: [
            "Bij vrije capaciteit zijn de vaste kosten er, of je de order nu neemt of niet. Alleen de kosten die de order zelf veroorzaakt veranderen, dus elke prijs erboven voegt winst toe.",
          ],
          simpler: [
            "Denk aan een lege stoel in een vliegtuig dat bijna vertrekt. De vlucht kost bijna hetzelfde met of zonder die passagier, dus een ticket dat boven de extra kosten wordt verkocht, zelfs ver onder het normale tarief, levert nog geld op. Het risico is dat mensen gaan wachten op goedkope stoelen.",
          ],
          ask: [
            "r3",
            "r4",
          ],
        },
        {
          id: "bottleneck",
          title: "De volle bottleneck",
          teach: [
            "Een bottleneck is de stap met de minste capaciteit, die de output van de hele fabriek begrenst. Zit die vol, dan verandert de regel: rangschik producten op dekkingsbijdrage per bottleneckminuut, niet per stuk (het throughput-denken van Goldratt: wat de fabriek verdient wordt begrensd door de langzaamste stap, dus een minuut daar is meer waard dan een minuut elders).\n\nEen product dat €20 per stuk oplevert en 10 bottleneckminuten kost, levert €2 per minuut; een product van €12 dat 3 minuten kost, levert €4. Geef het tweede voorrang.",
          ],
          why: [
            "Als de bottleneck vol zit, kan extra output elders niet worden geleverd. Het schaarse is de bottleneckminuut, dus rangschik je producten op wat een minuut daar oplevert.",
          ],
          simpler: [
            "Denk aan een zandloper. De smalle hals bepaalt hoe snel het zand valt, hoeveel zand er ook boven zit. Een minuut bij de hals is meer waard dan een minuut ergens anders, dus besteed die minuut aan wat het best betaalt.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "breakeven",
          title: "Break-evenvolume",
          model: { id: 'eng.cost.contribution.breakeven', after: 0 },
          teach: [
            "Break-evenvolume is de vaste kosten gedeeld door de dekkingsbijdrage per stuk.\n\nHet laat zien hoeveel je moet verkopen voordat een lijn of product iets oplevert, en hoe gevoelig de winst is voor volume. Engineers komen dit tegen in investeringscases en als verkoop vraagt: “Hoe laag kunnen we gaan?”",
          ],
          why: [
            "Elk verkocht stuk dekt via de eigen dekkingsbijdrage een plak van de vaste kosten. Break-even is het punt waar de gedekte plakken samen de hele vaste kosten vormen.",
          ],
          simpler: [
            "Denk aan een koffiemachine die je voor het kantoor koopt. De prijs betaal je vooraf, en elke verkochte kop levert wat marge op. Het aantal koppen tot de machine zichzelf heeft terugverdiend, is het break-evenvolume.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: twee goede antwoorden",
          teach: [
            "Wat je ziet: verkoop vraagt de laagste prijs, financiën antwoordt met de integrale kostprijs, en allebei hebben ze gelijk, voor een andere vraag. Valkuilen: operators met een vast contract variabel noemen; zo vaak op dekkingsbijdrage prijzen dat de vaste kosten nooit gedekt worden; omstellingen en planningswerk van kleine extra orders vergeten.\n\nDeskundigen verschillen: denken in dekkingsbijdrage helpt bij korte-termijnbesluiten maar kan prijzen uithollen; integraal rekenen beschermt prijzen maar verbergt wat echt verdient. Scherpe vraag: “Welke van deze kosten verdwijnen als we het niet maken?”",
          ],
          why: [
            "De twee getallen beantwoorden verschillende vragen: wat één order toevoegt, en wat alle orders samen moeten dekken. Ze door elkaar halen leidt tot verkeerde prijzen, naar beide kanten.",
          ],
          simpler: [
            "Denk aan een thermometer en een regenmeter in de tuin. Elk meet iets anders en geeft een goed antwoord op een eigen vraag. Verkoop en financiën werken zo: de laagste prijs en de integrale kostprijs beantwoorden verschillende vragen.",
          ],
          example: {
            kind: "worked",
            text: "Een spuitgieterij (injection-moulding plant), die gesmolten kunststof in stalen matrijzen spuit, heeft de komende twee maanden ’s nachts twee persen vrij. Een klant biedt een eenmalige order van 200.000 doppen aan tegen €0,090 per stuk. De integrale kostprijs is €0,110: materiaal €0,045, energie en verpakking €0,015, uitzendkrachten in de nacht €0,010, en €0,040 vaste overhead. De commercieel directeur zegt nee: “Dat is onder de kostprijs.”\n\nScheid voor de order van 200.000 doppen à €0,090 variabel van vast. De variabele kosten, materiaal, energie, verpakking en nachtarbeid, zijn €0,070. Dat laat een dekkingsbijdrage van €0,020 per dop, €4.000 voor de order.\n\nDe €0,040 overhead blijft, of je de order nu neemt of niet. Dus aannemen, op voorwaarde dat de nachtcapaciteit echt vrij blijft zolang de order loopt, dat de prijs geen referentie wordt voor bestaande klanten, en dat €4.000 de extra omstellingen en aandacht waard is.",
            split: "Scheid voor de order van 200.000 doppen à €0,090 variabel van vast.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Onder de kostprijs is de vraag niet. Boven de variabele kosten, op capaciteit die anders stilstaat, is het gewoon geld verdienen.”",
      recall: [
        {
          q: "Een productmanager zegt: “Van elk stuk dat we verkopen houden we geld over na aftrek van het materiaal en de andere kosten per stuk. Dus deze productlijn maakt winst.” Wat is het beste antwoord?",
          options: [
            "Klopt, want een stuk brengt meer op dan het kost om te maken",
            "Klopt, want huur en salarissen betaal je ook zonder deze lijn",
            "Dat weet je nog niet: het totaal moet ook huur en salarissen dekken",
            "Dat weet je nog niet: het materiaal moet er eerst nog van af",
          ],
          answer: "Dat weet je nog niet: het totaal moet ook huur en salarissen dekken",
          hint: "Denk aan de hele maand: wat moet er betaald worden?",
          why: "Blijft er € 5 per stuk over en verkoop je 1.000 stuks, dan heb je € 5.000. Kosten de vaste mensen en machines van de lijn € 8.000, dan is er verlies. Wat er per stuk overblijft, heet de dekkingsbijdrage.",
        },
        {
          q: "Van elk verkocht stuk blijft na de kosten per stuk een bedrag over. Daarmee betaalt een fabriek haar vaste kosten, zoals de huur. Nu gaat alleen de prijs omhoog. Hoeveel stuks moet ze verkopen om quitte te spelen?",
          options: [
            "Meer, want bij een hogere prijs horen hogere vaste kosten",
            "Evenveel, want aan de vaste kosten is niets veranderd",
            "Minder, want er blijft van elk verkocht stuk meer over",
            "Minder, want de kosten per stuk dalen ook een beetje mee",
          ],
          answer: "Minder, want er blijft van elk verkocht stuk meer over",
          why: "De huur blijft even hoog, maar elk stuk betaalt er nu een groter deel van. Je bent dus eerder rond. Wat er per stuk overblijft, heet de dekkingsbijdrage, en het aantal waarbij je quitte speelt het break-evenvolume.",
        },
        {
          q: "Eén machine remt de hele fabriek en zit vol. Klanten willen meer van A en B dan hij kan maken. A levert veel op, maar duurt lang. B levert minder op en gaat snel. Waarnaar kijk je om te kiezen?",
          options: [
            "Wat er per stuk overblijft na de kosten per stuk",
            "Wat er per minuut op die machine overblijft",
            "Welk product de laagste kosten per stuk heeft",
            "Welk product de machine het kortst bezet",
          ],
          answer: "Wat er per minuut op die machine overblijft",
          why: "De tijd op die volle machine, de bottleneck, is schaars. Kijk dus wat elke minuut daar oplevert: de dekkingsbijdrage per bottleneckminuut. Een stuk dat veel oplevert maar lang duurt, kan dan verliezen. En het snelste product levert misschien per minuut maar weinig op.",
        },
        {
          hint: 'Stel dat de order niet doorgaat. Welke uitgaven blijven dan weg, en welke heb je toch?',
          q: "Een fabriek kan een extra order ’s nachts maken, als de machines toch stilstaan. Je wilt weten welke kosten er door die order bij komen. Welke zijn dat?",
          options: [
            "Het materiaal, de stroom en de verpakking voor de order",
            "Een deel van de huur van de fabriek voor de weken van de order",
            "De waarde die de machines in die nachten op papier verliezen",
            "Een deel van het vaste salaris van de fabrieksmanager",
          ],
          answer: "Het materiaal, de stroom en de verpakking voor de order",
          why: "Zonder de order koop je dat materiaal niet. De huur, het salaris en de afschrijving van de machines betaal of boek je toch, met of zonder order. Kosten die meebewegen met wat je maakt, heten variabele kosten. Zie een lege stoel in een busje dat toch rijdt: de extra passagier kost alleen wat hij zelf verbruikt.",
        },
        {
          q: "Een fabriek neemt een extra order aan voor een lage prijs. Die dekt het materiaal en de stroom voor de order, maar geen volledig deel van huur en salarissen. Welke risico’s loopt ze daarmee? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De machines zijn straks bezet als er een betere order komt",
            "Het materiaal voor de order wordt voortaan een vaste last",
            "De fabriek moet haar huur en salarissen dubbel betalen",
            "Andere klanten horen ervan en willen dezelfde lage prijs",
            "De verhuurder verhoogt de huur vanwege de extra order",
          ],
          answers: [
            "De machines zijn straks bezet als er een betere order komt",
            "Andere klanten horen ervan en willen dezelfde lage prijs",
          ],
          why: "Huur en salarissen betaal je toch, dus eenmalig kan zo’n order iets opleveren. Het gaat mis als hij plaats inneemt van werk dat meer opbrengt, of als de lage prijs de gewone prijs wordt. Dan betaalt straks niemand de huur meer.",
        },
        {
          q: "Je gaat na of een productlijn geld verdient. Wat betekent elke term daarbij?",
          kind: "match",
          pairs: [
            [
              "Vaste kosten",
              "Blijft op korte termijn gelijk, wat je ook maakt",
            ],
            [
              "Variabele kosten",
              "Beweegt mee met elk stuk dat je maakt",
            ],
            [
              "Dekkingsbijdrage",
              "Prijs min de variabele kosten per stuk",
            ],
            [
              "Break-evenvolume",
              "Vaste kosten gedeeld door de bijdrage per stuk",
            ],
          ],
          why: "De huur betaal je ook in een maand zonder productie, materiaal alleen als je iets maakt. Wat er van de prijs overblijft na het materiaal, betaalt eerst de huur. Heb je genoeg stuks verkocht om die te dekken, dan begint pas de winst.",
        },
      ],
      situation: {
        scene: "Je zit bij een voedingsklant. De financieel manager wil een productlijn schrappen omdat die op integrale kostprijs “€0,05 per verpakking verlies maakt”.",
        ask: "Wat vraag je voordat de lijn wordt geschrapt?",
        model: "Wat is de dekkingsbijdrage van deze lijn: prijs min de echt variabele kosten? Welke van de vaste kosten in de kostprijs verdwijnen echt als we stoppen, en welke schuiven gewoon door naar de andere producten? Gebruikt de lijn een bottleneck die betere producten zouden kunnen gebruiken? Heeft de lijn een positieve dekkingsbijdrage en gebruikt de lijn vrije capaciteit, dan wordt de fabriek minder winstgevend als je de lijn schrapt.",
        rubric: [
          "Vraagt naar de dekkingsbijdrage, niet naar het resultaat op integrale kostprijs",
          "Vraagt welke vaste kosten echt verdwijnen als de lijn stopt",
          "Checkt of de lijn bottleneckcapaciteit gebruikt",
        ],
      },
      sayIt: "Leg een commercieel directeur in 60 seconden uit waarom “onder de kostprijs” toch een goede order kan zijn.",
      terms: [
        {
          term: "Vaste kosten",
          def: "Kosten die op korte termijn gelijk blijven, wat het volume ook is.",
        },
        {
          term: "Variabele kosten",
          def: "Kosten die meebewegen met elk gemaakt stuk, zoals materiaal en procesenergie.",
        },
        {
          term: "Dekkingsbijdrage",
          def: "Prijs min variabele kosten per stuk.",
        },
        {
          term: "Break-evenvolume",
          def: "Vaste kosten gedeeld door de dekkingsbijdrage per stuk.",
        },
        {
          term: "Integrale kostprijs",
          def: "De kosten per stuk inclusief een deel van de vaste kosten en overhead; goed voor normale prijzen, fout voor eenmalige besluiten.",
        },
        {
          term: "Bottleneck",
          def: "De stap met de minste capaciteit, die de output van de hele fabriek begrenst.",
        },
      ],
    },
    {
      id: "eng.cost.makebuy",
      gist: "Zelf maken of kopen vergelijkt alleen de kosten die echt verschillen; toegerekende overhead blijft meestal, en bij volle capaciteit telt de gemiste dekkingsbijdrage mee.",
      title: "Zelf maken of kopen",
      pre: [
        {
          q: "Een onderdeel zelf maken kost op papier € 12, waarvan € 4 voor gebouw en kantoor. Een leverancier vraagt € 10. De machine en de mensen hebben verder geen ander werk. Wat adviseer je?",
          options: [
            "Kopen, want dat scheelt € 2 per onderdeel",
            "Kopen, want dan vervalt ook de € 4 voor het gebouw",
            "Zelf maken, want met kopen ben je € 2 duurder uit",
            "Zelf maken, maar dan moet het eerst onder de € 10",
          ],
          answer: "Zelf maken, want met kopen ben je € 2 duurder uit",
          why: "Het gebouw en het kantoor betaal je ook als je koopt. Zelf maken kost dus hooguit € 8 extra per stuk, tegen € 10 bij de leverancier. Vergelijk alleen kosten die echt verdwijnen. Had de machine wel ander werk, dan tel je ook mee wat dat werk zou opleveren.",
        },
      ],
      parts: [
        {
          id: "relevant",
          title: "Alleen relevante kosten",
          teach: [
            "Make-or-buy (zelf maken of kopen) vergelijkt de relevante kosten, de kosten die tussen de opties verschillen, niet twee kostprijzen.\n\nAls je koopt, welke kosten verdwijnen dan echt? Materiaal, variabele arbeid, energie, gereedschapsslijtage. Toegerekende overhead voor gebouw, management en IT blijft meestal: kopen schuift die alleen door naar de producten die overblijven.",
          ],
          why: [
            "Kosten die blijven, welke optie je ook kiest, kunnen de uitkomst niet veranderen. Alleen de kosten die tussen de opties verschillen bepalen welke goedkoper is.",
          ],
          simpler: [
            "Denk aan het opzeggen van een krantenabonnement. De abonnementskosten stoppen, maar de leesstoel en de huur blijven zoals ze zijn. Alleen de abonnementskosten zijn relevant voor het besluit, want alleen die veranderen.",
          ],
          ask: [
            "r0",
            "r2",
          ],
        },
        {
          id: "tco",
          title: "Kopen kost meer dan de prijs",
          teach: [
            "De koopkant is meer dan de prijs van de leverancier: transport en invoerrechten, ingangscontrole, extra voorraad en veiligheidsvoorraad (een buffer tegen late leveringen) voor een langere levertijd, de tijd van bestellen tot binnen, plus leveranciersmanagement, valuta- en kwaliteitsrisico, en gereedschap dat je misschien moet betalen.\n\nSamen kunnen die posten van de total cost of ownership flink wat bij de inkoopprijs optellen, zeker bij leveranciers ver weg.",
          ],
          why: [
            "De prijs op de offerte is pas het begin van wat een ingekocht onderdeel kost. Vervoeren, controleren en opslaan, en de risico’s van een verre leverancier, komen daarna.",
          ],
          simpler: [
            "Denk aan een printer die er goedkoop uitziet op het prijskaartje. De inktpatronen, het papier en de reparaties komen erbovenop, en na verloop van tijd is de goedkope printer niet meer goedkoop.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "capacity",
          title: "Capaciteit verandert het antwoord",
          teach: [
            "Capaciteit verandert het antwoord. Staat je eigen capaciteit stil, dan gebruikt zelf maken middelen die je toch al betaalt. Zit die vol, dan duwt zelf maken ander werk weg: dan is de gemiste dekkingsbijdrage van dat andere werk een kostenpost van zelf maken, de opportuniteitskosten.",
          ],
          why: [
            "Stilstaande capaciteit betaal je toch, dus gebruiken voegt geen kosten toe. Als de capaciteit vol zit, gaat elk uur dat hier wordt gebruikt af van ander werk dat geld had opgeleverd.",
          ],
          simpler: [
            "Denk aan een avond waarop je naar een concert kunt. Neem je die avond extra werk aan, dan is het loon niet het hele verhaal: het concert dat je mist, kost ook iets. Zo is het met een volle machine: wat die nu maakt, duwt ander werk weg.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "strategy",
          title: "Strategie komt bovenop kosten",
          teach: [
            "Strategie komt bovenop de kosten. Hou je kerncompetentie in huis (Prahalad en Hamel, 1990): technologie waarmee je je onderscheidt, kritieke kwaliteit, kennis die je niet terugkrijgt. Koop wat leveranciers beter doen of op een schaal die jij niet haalt.\n\nLet op verborgen afhankelijkheid: stop je ergens mee, dan zijn de vaardigheden, de machines en je onderhandelingspositie weg.",
          ],
          why: [
            "Een kostenvergelijking laat zien wat vandaag goedkoop is, niet wat je moet houden. Kennis en onderhandelingspositie zijn moeilijk terug te krijgen als het werk eenmaal weg is.",
          ],
          simpler: [
            "Denk aan een vioolbouwer die hout inkoopt maar het geheime recept voor de lak in de eigen werkplaats houdt. Hout is bij veel verkopers te krijgen, terwijl de lak de viool uniek maakt. Is het recept eenmaal kwijt, dan komt het niet meer terug.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: de doodsspiraal",
          model: { id: 'eng.cost.makebuy.practice', after: 0 },
          teach: [
            "Wat je ziet: uitbestedingsvoorstellen die stukprijzen van inkoop vergelijken met integrale kostprijzen van financiën. Een bekende valkuil is de doodsspiraal (death spiral): de machine blijft, de vaste kosten gaan over minder stuks, de overgebleven onderdelen lijken duurder, en dan gaat het volgende onderdeel ook de deur uit.\n\nDeskundigen verschillen over hoeveel je houdt: sommigen alleen de kern, anderen ook eigen capaciteit of een tweede leverancier voor flexibiliteit. Scherpe vraag: “Als we hiermee stoppen, wat gebeurt er dan met de machine en de mensen?”",
          ],
          why: [
            "Toegerekende kosten gaan niet weg met het onderdeel, dus de overgebleven onderdelen dragen meer en lijken duurder. Dat nodigt uit tot de volgende uitbesteding, en de spiraal gaat door.",
          ],
          simpler: [
            "Denk aan het onderhoud van een dorpshuis. Als verenigingen vertrekken, worden de kosten van het dak en de verwarming door minder verenigingen gedeeld. Dan betaalt elke vereniging meer en overweegt de volgende ook te vertrekken. Elk vertrek maakt het volgende waarschijnlijker.",
          ],
          example: {
            kind: "worked",
            text: "Een pompenbouwer verspaant zelf de waaierhuizen, de behuizingen rond het draaiende schoepenwiel dat de vloeistof verpompt. Eigen kostprijs €46: materiaal €18, machinetijd tegen vol uurtarief €20 (waarvan €12 vast: afschrijving, ruimte, rente) en toegerekende overhead €8. Een leverancier in Oost-Europa biedt €34. Daar komt bij: vracht en invoerrechten €2,50, ingangscontrole €1,00, extra veiligheidsvoorraad zo’n €0,50 per stuk. De machine is voor 60% bezet en niks anders heeft hem nodig.\n\nVergelijk voor die waaierhuizen alleen wat verandert. Zelf maken kost €18 materiaal plus €8 variabele machinekosten: €26 per huis, want de €12 vaste machinekosten en €8 overhead blijven hoe dan ook. Kopen kost €34 plus €4 bijkomende kosten: €38.\n\nZonder ander werk voor die uren is zelf maken €12 per huis goedkoper. Dat draait om als de machine verkocht kan worden, of de uren naar beter betalend werk zouden gaan. Vraag dat voordat iemand tekent.",
            split: "Vergelijk voor die",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Die offerte zit onder onze kostprijs, ja. Maar de helft van die kostprijs blijft als het onderdeel de deur uit gaat. Vergelijk wat echt verdwijnt.”",
      recall: [
        {
          q: "Of je een klephuis nu zelf maakt of koopt, je eigen mensen testen het vóór de montage op druk, op dezelfde testbank en even lang. Hoe telt die test mee in de make-or-buyvergelijking?",
          options: [
            "Bij zelf maken, want je eigen mensen doen dat werk",
            "Bij kopen, want het controleert een onderdeel dat van buiten komt",
            "Bij geen van beide, want testen voegt niets toe aan het onderdeel",
            "Bij geen van beide, want die maakt voor de keuze niets uit",
          ],
          answer: "Bij geen van beide, want die maakt voor de keuze niets uit",
          hint: "Zet beide opties naast elkaar en zoek wat er anders wordt.",
          why: "De test vraagt bij beide opties hetzelfde werk, dus hij kan de keuze niet omdraaien en valt uit de vergelijking. Een extra controle die alleen gekochte delen nodig hebben, telt wel bij kopen.",
        },
        {
          q: "Je eigen capaciteit zit vol. Een onderdeel zelf maken betekent ander werk wegduwen dat een dekkingsbijdrage oplevert. Hoe telt die gemiste dekkingsbijdrage mee?",
          options: [
            "Die wordt genegeerd, want die staat op geen factuur die je krijgt",
            "Die komt bij de kosten van zelf maken, als opportuniteitskosten",
            "Die komt bij de kosten van kopen, als risico-opslag voor de leverancier",
            "Die wordt als vaste last over de andere producten verdeeld",
          ],
          answer: "Die komt bij de kosten van zelf maken, als opportuniteitskosten",
          why: "Zelf maken kost je de dekkingsbijdrage die het weggeduwde werk had opgeleverd.",
        },
        {
          q: "Een fabriek maakt een onderdeel straks niet meer zelf, maar koopt het in. Welke kosten lopen waarschijnlijk gewoon door?",
          options: [
            "Het staal dat in het onderdeel gaat",
            "Het aandeel in de huur en het directiesalaris",
            "De stroom van de machines die het maken",
            "De frezen voor dit onderdeel, die verslijten",
          ],
          answer: "Het aandeel in de huur en het directiesalaris",
          why: "Het gebouw en de directeur worden niet goedkoper als er één onderdeel weggaat. Hun kosten worden alleen over minder producten verdeeld, die daardoor duurder lijken. Tel ze dus niet als besparing. Materiaal, energie en gereedschap gebruik je echt niet meer.",
        },
        {
          q: "Een bedrijf blijft een onderdeel zelf maken, ook al is kopen iets goedkoper. Welke reden is strategisch gezien goed?",
          options: [
            "Het onderdeel maakt het product beter dan dat van de concurrent",
            "Het bedrijf maakt het al twintig jaar zelf, en heeft er de mensen voor",
            "De leverancier zit in het buitenland, dus kopen is riskanter",
            "De machine ervoor is al betaald, dus zelf maken kost bijna niets",
          ],
          answer: "Het onderdeel maakt het product beter dan dat van de concurrent",
          why: "Laat je juist dit onderdeel door een ander maken, dan gaat de kennis de deur uit. Die krijg je moeilijk terug, en de leverancier kan ermee naar je concurrent. Dat weegt zwaarder dan een klein prijsverschil. Gewoonte en een betaalde machine zeggen iets over vroeger, niet over waar je straks mee wint.",
        },
        {
          q: "Welke kosten horen naast de prijs van de leverancier bij de koopkant van een make-or-buyvergelijking? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Afschrijving van de machine die toch in de fabriek blijft",
            "Vracht en invoerrechten",
            "Ingangscontrole van de geleverde onderdelen",
            "Het materiaal dat je niet meer hoeft in te kopen",
            "Extra veiligheidsvoorraad voor een langere levertijd",
            "Valuta- en kwaliteitsrisico",
          ],
          answers: [
            "Vracht en invoerrechten",
            "Ingangscontrole van de geleverde onderdelen",
            "Extra veiligheidsvoorraad voor een langere levertijd",
            "Valuta- en kwaliteitsrisico",
          ],
          why: "Transport en rechten, controle, veiligheidsvoorraad en leveranciersrisico’s horen bij kopen. De afschrijving van de machine blijft, wat je ook kiest, en het materiaal dat je niet meer koopt hoort bij de maakkant.",
        },
        {
          q: "Een fabriek twijfelt of ze een onderdeel zelf maakt of koopt. Wat betekent elke term daarbij?",
          kind: "match",
          pairs: [
            [
              "Relevante kosten",
              "Een kost die tussen de opties verschilt",
            ],
            [
              "Opportuniteitskosten",
              "De dekkingsbijdrage van ander werk dat wegvalt als de capaciteit vol zit",
            ],
            [
              "Veiligheidsvoorraad",
              "Een buffer tegen late leveringen",
            ],
            [
              "Kerncompetentie",
              "Kennis die het bedrijf onderscheidt en moeilijk terug te krijgen is",
            ],
          ],
          why: "Alleen wat verandert door je keuze telt mee, dus huur die blijft laat je weg. Werk dat je moet laten lopen telt wel mee, ook al krijg je er geen rekening voor. Kopen vraagt vaak extra voorraad, en kennis die je weggeeft is lastig terug te halen.",
        },
      ],
      situation: {
        scene: "Je zit bij een apparatenbouwer. Inkoop stelt voor al het verspanen naar Azië uit te besteden, op basis van stukprijzen die 30% onder de eigen kostprijzen liggen.",
        ask: "Wat vraag je?",
        model: "Welke eigen kosten verdwijnen echt als we stoppen met verspanen: materiaal en variabele kosten, of ook de machines, de ruimte en de mensen? Wat tellen vracht, invoerrechten, controle, extra voorraad voor 8 weken levertijd en leveranciersmanagement op bij de Aziatische prijzen? Wat gebeurt er met engineeringwijzigingen en spoedorders? En welke onderdelen bevatten kennis die we moeten houden? Laten we per onderdeel relevante kosten en total cost of ownership vergelijken, niet kostprijzen met stukprijzen.",
        rubric: [
          "Scheidt kosten die verdwijnen van toegerekende kosten die blijven",
          "Telt de total cost of ownership aan de koopkant op (logistiek, voorraad, controle, risico)",
          "Brengt strategie en flexibiliteit in, per onderdeel",
        ],
      },
      sayIt: "Leg een inkoopmanager in 60 seconden uit waarom een leveranciersprijs onder je eigen kostprijs niet bewijst dat kopen goedkoper is.",
      terms: [
        {
          term: "Relevante kosten",
          def: "Kosten die tussen de opties verschillen; alleen die tellen in het besluit.",
        },
        {
          term: "Total cost of ownership",
          def: "Inkoopprijs plus logistiek, voorraad, controle, management en risico.",
        },
        {
          term: "Opportuniteitskosten",
          def: "De dekkingsbijdrage die je misloopt van het werk dat je opgeeft door een keuze.",
        },
        {
          term: "Kerncompetentie",
          def: "Kennis of technologie waarmee een bedrijf zich onderscheidt en die moeilijk terug te halen is.",
        },
        {
          term: "Veiligheidsvoorraad",
          def: "Extra voorraad als buffer tegen late leveringen of pieken in de vraag; die legt geld vast.",
        },
        {
          term: "Levertijd",
          def: "De tijd van bestellen tot de onderdelen er zijn; een langere levertijd vraagt meer voorraad.",
        },
      ],
    },
    {
      id: "eng.cost.pricing",
      gist: "De prijsondergrens hangt af van de situatie, en target costing draait kostprijs-plus om: marktprijs min winstmarge is de toegestane kostprijs.",
      title: "Van kostprijs naar offerte: ondergrens en target costing",
      pre: [
        {
          q: "Een onderdeel kost je €40 om te maken. Voor iets dat erop lijkt, vragen anderen €60. Bij deze klant voorkomt het €5.000 aan stilstand per jaar. Je wilt €150 vragen. Met welke zin leg je die prijs het best uit?",
          options: [
            "“Het maken kost ons €40, en daar komt onze opslag bij.”",
            "“Onderdelen die erop lijken, kosten al gauw €60.”",
            "“Het bespaart u elk jaar €5.000 aan stilstand.”",
            "“Onder deze prijs verdienen we er niets meer aan.”",
          ],
          answer: "“Het bespaart u elk jaar €5.000 aan stilstand.”",
          why: "Naast €5.000 stilstand is €150 weinig. Dat heet rekenen vanuit waarde. Begin je bij je kosten (kostprijs-plus) of bij de prijs van anderen (markt), dan vraagt de klant meteen waarom jij zo duur bent. En boven €40 verdien je al iets, dus een ondergrens is €150 niet.",
        },
      ],
      parts: [
        {
          id: "words",
          title: "Vertrekpunten en twee percentages",
          teach: [
            "Drie vertrekpunten voor een prijs. Kostprijs-plus (cost-plus): de kostprijs plus een opslag, de standaard bij toeleveranciers. Markt: wat klanten voor vergelijkbare onderdelen betalen. Waarde: wat het onderdeel de klant waard is.\n\nLet op de woorden. Een winstopslag (mark-up) is een percentage bovenop de kosten; een winstmarge (profit margin) is de winst als deel van de prijs. 25% winstopslag op €100 geeft €125, een winstmarge van 20%. Die twee verwarren is een klassieke offertefout.",
          ],
          why: [
            "Winstopslag en winstmarge gebruiken andere grondslagen: de kosten voor de één en de prijs voor de ander. Dezelfde winst geeft daarom een groter percentage op de kosten dan op de prijs.",
          ],
          simpler: [
            "Denk aan een liniaal met inches langs de bovenkant en centimeters langs de onderkant. De lengte is dezelfde, maar het getal dat je afleest hangt af van de schaal die je kiest. Zo geeft dezelfde winst een ander percentage op de kosten dan op de prijs.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "floor",
          title: "De ondergrens verschilt per situatie",
          teach: [
            "De prijsondergrens (price floor), de laagste prijs die nog zin heeft, hangt af van de situatie. Een eenmalige order op vrije capaciteit: de variabele kosten, de kosten die met de extra stuks meebewegen. Bottleneck vol: variabele kosten plus de throughput die de order wegduwt, de opportuniteitskosten. Jarenlang herhaalwerk: integrale kostprijs plus marge, anders worden de vaste kosten nooit gedekt.\n\nDus “wat is onze laagste prijs?” vraagt altijd een tweede vraag: voor welke order, en op welke capaciteit?",
          ],
          why: [
            "De laagste verstandige prijs is die waarmee de fabriek nog beter af is dan zonder de order. Dat hangt af van wat de order echt veroorzaakt en van wat de capaciteit anders zou opleveren.",
          ],
          simpler: [
            "Denk aan het verhuren van ski’s. In een rustige week is een lage prijs beter dan stilstaande ski’s, in het hoogseizoen kunnen dezelfde ski’s veel meer opbrengen, en voor een vaste klant die het hele jaar komt moet je toch de vaste lasten dekken. De ondergrens hangt dus van de situatie af.",
          ],
          ask: [
            "r2",
            "r4",
          ],
        },
        {
          id: "target",
          title: "Target costing draait kostprijs-plus om",
          teach: [
            "Target costing draait kostprijs-plus om. Begin bij de prijs die de markt wil betalen, haal de winstmarge eraf die je nodig hebt, en wat overblijft is de toegestane kostprijs (allowable cost): het maximum dat het onderdeel mag kosten.\n\nJapanse bedrijven, Toyota voorop, worden er vaak om geprezen dat ze dit in hun productontwikkeling bouwden; Robin Cooper en Regine Slagmulder beschreven het in Target Costing and Value Engineering (1997). Brian Maskell en Bruce Baggaley rekenen het tot Lean accounting.",
          ],
          why: [
            "De klant bepaalt de prijs, niet de kosten. Beginnen bij wat de markt betaalt en de marge eraf halen maakt van kosten een doel in plaats van een uitkomst.",
          ],
          simpler: [
            "Denk aan het plannen van een vakantie. Je begint bij het budget dat je kunt uitgeven en kiest daar de reis bij, in plaats van een reis te kiezen en daarna te hopen dat de rekening betaalbaar is.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "gap",
          title: "Het gat vroeg dichten",
          model: { id: 'eng.cost.pricing.gap', after: 0 },
          teach: [
            "Voorbeeld: de markt betaalt €48 en het bedrijf wil 15% winstmarge op de prijs, dus de toegestane kostprijs is €40,80. De huidige schatting is €45, een gat van €4,20.\n\nDat gat wordt het doel voor ontwerp, proces en leveranciers, te dichten met value engineering (de tekening met de leverancier doorlopen om kosten te schrappen zonder functie te verliezen) en should-cost (je eigen schatting van onderop van wat het onderdeel hoort te kosten). Target costing werkt het best vroeg, zolang de tekening nog kan veranderen.",
          ],
          why: [
            "Een gat dat vroeg bekend is, kan in het ontwerp worden gedicht, voordat gereedschap en leveranciers vastliggen. Laat in het proces is hetzelfde gat duur of niet meer te dichten.",
          ],
          simpler: [
            "Denk aan een koffer die net te zwaar is voor de limiet van de luchtvaartmaatschappij. Thuis is het gat gemakkelijk te dichten: een boek en sandalen eruit. Bij de incheckbalie wordt hetzelfde gat een kostbaar probleem.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: offertes die misgaan",
          teach: [
            "Wat je ziet: offertes kostprijs-plus opgebouwd met de standaardopslag, en dan door verkoop afgeknepen tot ze winnen. Valkuilen: kostprijs-plus op opgeblazen kosten, waarmee je je verspilling bij de klant legt; elke order op dekkingsbijdrage prijzen tot de vaste kosten nooit meer gedekt worden; marge en opslag door elkaar in één spreadsheet.\n\nDeskundigen verschillen over hoe ver je de markt volgt als de kosten nee zeggen. Scherpe vraag: “Is dit de ondergrens voor deze order, of voor de fabriek?”",
          ],
          why: [
            "Een vaste opslag op kosten waar verspilling in zit, geeft de verspilling door in de prijs. Als verkoop de prijs dan afknijpt om te winnen, gaat de korting van de marge af.",
          ],
          simpler: [
            "Denk aan een garage die kosten plus een percentage rekent, waarbij in de kosten een onderdeel zit dat opnieuw besteld moest worden door een montagefout. De klant betaalt de fout, en de garage heeft geen reden om fouten te voorkomen.",
          ],
          example: {
            kind: "faded",
            text: "Een maker van gelaste stalen frames krijgt een offerteaanvraag: 2.000 frames per jaar, herhaalwerk. De inkoper laat doorschemeren dat €95 per frame wint. De schatting van engineering: staal €38; robotlassen €30 (0,4 uur tegen €75 per uur), waarvan €6 variabel (draad, gas, energie); uitbesteed lakken €9; plus 12% overhead op het totaal. De vaste regel is 20% winstopslag. De robotcel heeft uren over, en het bedrijf wil minstens 10% winstmarge op de prijs.",
            ask: "Welke prijs geeft kostprijs-plus, wat is de toegestane kostprijs, en waar ligt de ondergrens?",
            reveal: "De kostprijs is zo’n €86,24 (€77 plus 12% overhead). Kostprijs-plus met 20% geeft zo’n €103,49, ongeveer 9% boven de €95 die wint.\n\nDe toegestane kostprijs is €85,50, de €95 min 10% marge, dus het gat is maar €0,74 per frame: één kortere lasnaad of een goedkopere lakspecificatie kan het dichten.\n\nDe ondergrens voor een eenmalige order op vrije uren zou de variabele kosten zijn, zo’n €53. Maar dit is jarenlang herhaalwerk, dus de prijs moet de volle kosten dekken. Offreer €95 met een voorstel voor value engineering, niet €103.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Onze opslag zegt honderddrie. De markt zegt vijfennegentig. Zoek vierenzeventig cent voor me, geen nieuwe prijslijst.”",
      recall: [
        {
          q: "Verkoop zegt: “We willen 25% marge, dus we tellen 25% bij de kostprijs op.” Wat is daar mis mee?",
          options: [
            "Niets, want 25% marge is 25% van de kostprijs",
            "De marge op de prijs wordt dan minder dan 25%",
            "De offerte wordt te hoog, want marge gaat over de kosten",
            "De marge op de prijs wordt dan meer dan 25%",
          ],
          answer: "De marge op de prijs wordt dan minder dan 25%",
          why: "Neem een kostprijs van €100. Met 25% erbij vraag je €125, en de winst is €25. Dat is 25 van de 125, dus 20% van de prijs. Zeg daarom altijd waarover je een percentage rekent: over de kosten of over de prijs.",
        },
        {
          q: "Een nieuw product mag niet meer kosten dan de marktprijs min de gewenste marge. De schatting van de kosten ligt daarboven. Wat is dat verschil voor het team?",
          options: [
            "Een reden om de prijs met de grootte van het gat te verhogen",
            "De winstmarge die het product oplevert",
            "Extra overhead die over andere producten wordt verdeeld",
            "Het doel dat ontwerp, proces en leveranciers moeten dichten",
          ],
          answer: "Het doel dat ontwerp, proces en leveranciers moeten dichten",
          why: "De markt bepaalt de prijs, dus het gat moet aan de kostenkant worden gedicht, via ontwerp, proces en leveranciers.",
        },
        {
          q: "Een machine zit de hele week vol met orders die goed betalen. Er komt een nieuwe order bij, die op dezelfde machine moet. Wat moet de prijs van die order minstens dekken?",
          options: [
            "Zijn materiaal en andere extra kosten, plus wat het verdrongen werk opbrengt",
            "Zijn materiaal en andere extra kosten, want de huur betaal je toch al",
            "Wat andere fabrieken voor zo’n onderdeel vragen, wat het jou ook kost",
            "Zijn deel van de vaste kosten in de fabriek, plus de gewone winstopslag",
          ],
          answer: "Zijn materiaal en andere extra kosten, plus wat het verdrongen werk opbrengt",
          why: "Voor elke minuut aan de nieuwe order laat je een minuut goed betaald werk vallen. Dekt de prijs dat niet, dan verdien je minder dan zonder de order. Alleen de extra kosten dekken is genoeg als de machine tijd overheeft.",
        },
        {
          hint: 'In deze markt kun je niet meer vragen dan anderen. Wat betekent dat voor de volgorde waarin je prijs en kosten uitrekent?',
          q: "Een team ontwerpt een nieuw product voor een markt waarin de prijs al ongeveer vastligt. Het gebruikt target costing: ontwerpen naar een doelbedrag voor de kosten. Waar begint die berekening?",
          options: [
            "Bij de kostprijs, met de gebruikelijke opslag erbovenop",
            "Bij de laagste offerte die een concurrent heeft gegeven",
            "Bij de marktprijs, min de marge die je nodig hebt",
            "Bij de variabele kosten, want vaste kosten zijn er toch al",
          ],
          answer: "Bij de marktprijs, min de marge die je nodig hebt",
          why: "De klant bepaalt hier de prijs, dus de kosten moeten zich aanpassen. Wat na de marge overblijft, mag het product kosten. Daar ontwerpt het team naartoe. Begin je bij je eigen kosten, dan kom je misschien uit op een prijs die niemand betaalt.",
        },
        {
          q: "Een fabriek bepaalt per order de laagste prijs die nog zin heeft. Wat moet de prijs in elk van deze situaties minstens dekken?",
          kind: "match",
          pairs: [
            [
              "Een eenmalige order, terwijl machines stilstaan",
              "Het materiaal en de andere extra kosten van de order",
            ],
            [
              "Een order op een machine die al vol zit",
              "Die extra kosten, plus wat het verdrongen werk had opgeleverd",
            ],
            [
              "Werk dat jarenlang terugkomt",
              "Alle kosten, ook huur en salarissen, plus winst",
            ],
          ],
          why: "Staat de machine stil, dan is alles boven de extra kosten winst. Zit ze vol, dan verlies je ander werk en moet deze order dat goedmaken. Op lange termijn moet iemand de huur betalen, en dat is dan juist dit terugkerende werk.",
        },
        {
          q: "Je kijkt mee hoe een fabriek haar offertes maakt. Welke van deze dingen zijn klassieke fouten? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Kostprijs-plus gebruiken op kosten waar verspilling in zit",
            "Beginnen bij de marktprijs en de marge eraf halen",
            "Opslag en marge door elkaar halen in één spreadsheet",
            "Vragen voor welke order en welke capaciteit de laagste prijs geldt",
            "Zo vaak goedkope orders aannemen dat de vaste kosten niet gedekt zijn",
          ],
          answers: [
            "Kostprijs-plus gebruiken op kosten waar verspilling in zit",
            "Opslag en marge door elkaar halen in één spreadsheet",
            "Zo vaak goedkope orders aannemen dat de vaste kosten niet gedekt zijn",
          ],
          why: "Wie winst optelt bij verspilling, laat de klant betalen voor fouten van de fabriek, en die gaat naar een ander. Een goedkope order af en toe kan, maar iemand moet de huur opbrengen. Beginnen bij de markt en vragen waarvoor de laagste prijs (ondergrens) geldt, zijn juist goede gewoontes.",
        },
      ],
      situation: {
        scene: "Je zit bij een plaatwerkbedrijf. Verkoop heeft vijf grote offertes op rij verloren. De commercieel directeur wil de standaardopslag over de hele linie van 20% naar 12% verlagen; de controller vreest dat de vaste kosten dan niet meer gedekt worden.",
        ask: "Wat vraag je om het gesprek verder te helpen?",
        model: "Kennen we de marktprijzen van de verloren offertes, zodat we per onderdeel de toegestane kostprijs kunnen uitrekenen? Waar ligt onze kostenschatting daarboven, en hoeveel: materiaal, machinetijd, omstellen? Is ons uurtarief op realistische uren gebaseerd? Voor herhaalwerk moeten de volle kosten gedekt zijn; voor eenmalige orders op vrije capaciteit kan een lagere ondergrens kloppen. Laten we dus per onderdeel kijken in plaats van één nieuwe opslag voor alles.",
        rubric: [
          "Begint bij marktprijzen en de toegestane kostprijs",
          "Vraagt regel voor regel waar de kostenschatting daarboven ligt",
          "Scheidt herhaalwerk van eenmalige orders op vrije capaciteit",
        ],
      },
      sayIt: "Leg een commercieel directeur in 60 seconden het verschil uit tussen een opslag en een marge, en waarom de prijsondergrens van de order afhangt.",
      terms: [
        {
          term: "Winstopslag",
          def: "Een percentage bovenop de kostprijs om een prijs te bepalen (mark-up).",
        },
        {
          term: "Winstmarge",
          def: "De winst als deel van de verkoopprijs.",
        },
        {
          term: "Prijsondergrens",
          def: "De laagste prijs die nog zin heeft voor een bepaalde order en capaciteitssituatie.",
        },
        {
          term: "Target costing",
          def: "Uitgaan van de marktprijs min de vereiste marge om te bepalen wat een product mag kosten.",
        },
        {
          term: "Toegestane kostprijs",
          def: "Marktprijs min de vereiste winstmarge: het maximum dat een onderdeel mag kosten om te maken.",
        },
      ],
    },
    {
      id: "eng.cost.profitability",
      gist: "Rangschik klanten en producten op winst na de kosten die ze veroorzaken (cost-to-serve); schrappen bespaart alleen de vermijdbare kosten, niet de toegerekende overhead.",
      title: "Welke producten en klanten echt verdienen",
      pre: [
        {
          q: "Op papier maakt een product verlies, want het draagt ook een deel van huur en salarissen. Zonder dat deel blijft er per jaar € 40.000 van over. De huur en salarissen blijven als het product stopt, en er komt geen ander werk. Wat doet stoppen?",
          options: [
            "De winst stijgt, want het verlies op papier verdwijnt",
            "De winst blijft gelijk, want het is een verlies op papier",
            "De winst daalt met € 40.000, want die mis je en de huur blijft",
            "De winst stijgt, want de fabriek is daarna eenvoudiger te plannen",
          ],
          answer: "De winst daalt met € 40.000, want die mis je en de huur blijft",
          why: "Het product hielp mee de huur te betalen. Stopt het, dan komt zijn deel bij de andere producten terecht, die daardoor slechter lijken. Wat er na materiaal en andere kosten per stuk overblijft, heet de dekkingsbijdrage.",
        },
      ],
      parts: [
        {
          id: "whale",
          title: "De walviscurve van winst",
          teach: [
            "Rangschik klanten op winst na alle kosten die ze veroorzaken, zet de cumulatieve winst uit, en je krijgt vaak een walviscurve (whale curve): die klimt ruim boven 100% van de totale winst en zakt dan terug. Robert Kaplan en V.G. Narayanan (2001) melden dat de winstgevendste klanten ruim boven 100% van de totale winst kunnen verdienen, terwijl de minst winstgevende er weer veel van weggeven.\n\nDat zijn hun praktijkcijfers, geen wet, maar de vorm zie je in veel fabrieken.",
          ],
          why: [
            "Een walviscurve telt de winst op vanaf de beste klant naar beneden, dus de beste klanten duwen het totaal boven 100% en de verlieslatende trekken het terug naar het echte totaal.",
          ],
          simpler: [
            "Denk aan het bankafschrift van een maand. Het salaris tilt het saldo ver boven het beginbedrag, en daarna trekken de rekeningen het weer omlaag. Het hoogste punt ligt boven de eindstand, en dat is de vorm van de curve.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "cts",
          title: "Cost-to-serve achter de prijs",
          model: { id: 'eng.cost.profitability.cts', after: 0 },
          teach: [
            "Het verschil zit in de cost-to-serve: wat een klant kost naast het product zelf. Kleine orders en extra omstellingen, spoedorders, speciale verpakking, veel leveringen, engineeringwijzigingen, retouren, lange betaaltermijnen.\n\nTime-driven ABC prijst de minuten die een klant kost: minuten per order, per levering, per wijziging, maal de kosten per capaciteitsminuut. Twee klanten die hetzelfde onderdeel voor dezelfde prijs kopen, kunnen enorm verschillen in winst.",
          ],
          why: [
            "Klanten verschillen in wat ze je laten doen, niet alleen in wat ze kopen. Cost-to-serve maakt die extra inspanning zichtbaar, zodat gelijke prijzen heel verschillende winsten kunnen verbergen.",
          ],
          simpler: [
            "Denk aan een bloemist die boeketten bezorgt. De bloemen kosten voor elke klant evenveel, maar de klant die cadeauverpakking, een handgeschreven kaartje en bezorging in de avond wil, kost veel meer om te bedienen.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "avoid",
          title: "Wat echt verdwijnt als je stopt",
          teach: [
            "Vraag voor je een product of klant schrapt wat er echt verdwijnt. Vermijdbare kosten (avoidable costs) gaan weg: de variabele kosten, plus directe vaste kosten (direct fixed costs) die alleen voor dit product bestaan, zoals een eigen matrijs, een eigen planner of een geleasde machine.\n\nToegerekende overhead blijft en schuift door, net als wanneer je zelf maken tegen kopen afweegt. Dekkingsbijdrage min directe vaste kosten is wat je verliest door te stoppen. Een product dat op integrale kosten “verlies” maakt, kan dat nog steeds verdienen.",
          ],
          why: [
            "Alleen kosten die echt stoppen als het product stopt, zijn een besparing. Toegerekende overhead wordt met een sleutel verdeeld, dus die blijft en komt op de andere producten terecht.",
          ],
          simpler: [
            "Denk aan het verlaten van een gedeelde studentenflat. Jouw eten wordt niet meer gekocht, maar de huur blijft en de huisgenoten moeten jouw deel dragen. Alleen wat echt verdwijnt, telt als besparing.",
          ],
          ask: [
            "r1",
            "r5",
          ],
        },
        {
          id: "change",
          title: "Verander de manier van bedienen",
          teach: [
            "Vaak is het betere spoor de manier van bedienen veranderen: een minimale bestelhoeveelheid (minimum order quantity, MOQ), een toeslag op spoedorders, een prijs per levering, afroepen in plaats van veel kleine orders, of een standaardvariant.\n\nLean kan de cost-to-serve zelf verlagen: SMED, de methode om omstellingen te verkorten, maakt kleine series goedkoper. En onthoud dat ABC-tarieven capaciteitskosten zijn: minder omstellingen besparen alleen geld als insteluren, overwerk of uitzendkrachten echt verdwijnen.",
          ],
          why: [
            "Het bestelpatroon veranderen verlaagt de cost-to-serve en houdt de dekkingsbijdrage, terwijl de klant laten gaan die bijdrage opgeeft.",
          ],
          simpler: [
            "Denk aan een online bestelling met een drempelbedrag voor gratis bezorging. Mensen voegen kleine producten toe om die drempel te halen, dus de pakketten worden groter en het aantal bezorgingen daalt. De manier van bedienen veranderde, en niemand werd weggestuurd.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: klanten rangschikken",
          teach: [
            "Wat je ziet: verkoop verdedigt elke klant, financiën laat een ranglijst zien die niemand vertrouwt. Maak er een gezamenlijke studie van, een of twee keer per jaar, geen maandrapport.\n\nDeskundigen verschillen: Lean-accountants zoals Maskell waarschuwen dat toerekening aan producten en klanten tot slechte besluiten leidt en kijken liever naar waardestromen; ABC-mensen zeggen dat je niet kunt sturen op wat je niet ziet. Scherpe vraag: “Als deze klant morgen wegliep, welke kosten zouden we binnen een jaar niet meer betalen?”",
          ],
          why: [
            "Toerekeningen kunnen besluiten misleiden, dus een ranglijst helpt pas als verkoop en financiën samen naar die lijst kijken en vragen welke kosten echt verdwijnen.",
          ],
          simpler: [
            "Denk aan de penningmeester van een schaakclub die ziet dat sommige leden nooit op tijd betalen. Elk lid verdedigen in de vergadering helpt niet, en elke maand schuldigen aanwijzen ook niet. Een rustige terugblik per jaar op wat leden werkelijk kosten, werkt beter.",
          ],
          example: {
            kind: "faded",
            text: "Een spuitgieterij, een fabriek die kunststof onderdelen spuitgiet, rangschikt haar 40 klanten. Klant K: omzet €400.000 per jaar, variabele kosten €250.000. Op integrale kostprijs maakt K verlies. Een time-driven ABC-studie telt de cost-to-serve van K op: 260 kleine orders per jaar, elk met een omstelling van €180; 50 spoedleveringen van €120 per stuk; €12.000 per jaar voor het verwerken van speciale verpakking.",
            ask: "Wat verdient K na cost-to-serve, en wat stel je voor?",
            reveal: "De dekkingsbijdrage is €150.000, en de cost-to-serve komt samen op €64.800: €46.800 aan omstellingen, €6.000 aan spoedleveringen en €12.000 aan verpakking. Na cost-to-serve verdient K nog €85.200 per jaar.\n\nK is dus geen verliespost; schrappen kost de fabriek geld. Maar K is duur om te bedienen. Stel afroepen van grotere partijen en een spoedtoeslag voor. Halveren van de orders scheelt 130 omstellingen, €23.400 aan instelcapaciteit, en dat is alleen geld als het overwerk schrapt of ruimte geeft voor ander werk.",
          },
          ask: [
            "r3",
          ],
        },
      ],
      said: "Wat engineers zeggen: “K kost ons geen geld, K kost ons omstellingen. Repareer het bestelpatroon voordat iemand over afscheid nemen begint.”",
      recall: [
        {
          q: "Van een klant blijft per jaar € 90.000 over na materiaal en andere kosten per stuk. Hem bedienen kost € 54.000 aan extra werk: spoed, telefoontjes, kleine leveringen. Wat zegt dat over deze klant?",
          options: [
            "Dat bedienen telt niet mee, want die mensen betaal je toch al",
            "Hij levert bijna niets op, want zijn omzet gaat op aan extra werk",
            "Hij levert € 144.000 op, want extra werk is ook extra opbrengst",
            "Hij levert nog € 36.000 op, maar kost veel van wat hij opbrengt",
          ],
          answer: "Hij levert nog € 36.000 op, maar kost veel van wat hij opbrengt",
          why: "Je trekt de € 54.000 af van wat er overblijft, niet van de omzet. De klant loont dus, maar ruim de helft gaat op aan bedienen. Met grotere leveringen of een toeslag op spoed wordt hij beter. Die kosten heten de cost-to-serve.",
        },
        {
          q: "Een productlijn houdt per jaar € 120.000 over na materiaal. Een eigen planner en gereedschap kosten € 70.000; die stoppen met de lijn. De lijn draagt ook € 90.000 aan huur en kantoor. Wat zegt iemand die stoppen verkeerd uitrekent?",
          options: [
            "“We verliezen de € 120.000, maar sparen de planner en het gereedschap uit.”",
            "“De € 90.000 voor huur en kantoor komt bij de andere lijnen terecht.”",
            "“We verliezen minder dan € 120.000, want er vallen ook kosten weg.”",
            "“De € 90.000 voor huur en kantoor valt weg, dus de winst stijgt.”",
          ],
          answer: "“De € 90.000 voor huur en kantoor valt weg, dus de winst stijgt.”",
          why: "De huur betaal je ook zonder deze lijn. Stoppen kost € 120.000 en bespaart € 70.000, dus de winst daalt met € 50.000. Op papier maakte de lijn € 40.000 verlies, en daardoor lijkt stoppen aantrekkelijk.",
        },
        {
          hint: 'De curve telt de winst op, klant voor klant. Moet die lijn per se tot het eind blijven stijgen?',
          q: "Een verkoopmanager zegt dat al zijn klanten geld opleveren. Je zet ze op een rij, van meest naar minst winstgevend, en telt hun winst één voor één op. Hoe loopt de lijn in die grafiek meestal?",
          options: [
            "Hij stijgt gelijkmatig door, naar de omzet van de klanten",
            "Hij stijgt met gelijke stappen, tot en met de laatste klant",
            "Hij stijgt tot boven de eindwinst en zakt bij de laatste klanten",
            "Hij zakt eerst door de grote klanten en stijgt daarna weer",
          ],
          answer: "Hij stijgt tot boven de eindwinst en zakt bij de laatste klanten",
          why: "Aan de laatste klanten verliest de fabriek geld, bijvoorbeeld door veel spoed of kleine orders. Zonder hen zou de winst dus hoger zijn dan nu. De lijn lijkt op de rug van een walvis en heet daarom de walviscurve.",
        },
        {
          kind: "best",
          q: "Een klant koopt een goed product, maar in kleine partijen en met veel spoed. Na al dat extra werk verdien je nauwelijks aan hem. Hij heeft nooit gehoord wat zijn manier van bestellen kost. Wat is de beste eerste stap?",
          options: [
            "Grotere partijen of een toeslag op spoed afspreken",
            "Het contract met de klant niet verlengen als het afloopt",
            "De prijs voor deze klant met een vast percentage verhogen",
            "Een vaste medewerker aanwijzen voor de spoed van deze klant",
          ],
          answer: "Grotere partijen of een toeslag op spoed afspreken",
          close: "Het contract met de klant niet verlengen als het afloopt",
          why: "Het extra werk komt van de kleine partijen en de spoed, dus daar praat je over. Hij weet nog van niets, dus misschien past hij zich zo aan. Niet verlengen past als hij niets wil veranderen en je op hem verliest. Een algemene prijsverhoging raakt ook wat goed gaat.",
        },
        {
          q: "Sommige klanten kosten veel werk om te bedienen (cost-to-serve). Welke afspraak pakt welke oorzaak aan?",
          kind: "match",
          pairs: [
            [
              "Veel kleine orders",
              "Afroepen of een minimale bestelhoeveelheid",
            ],
            [
              "Spoedorders",
              "Een toeslag",
            ],
            [
              "Veel leveringen",
              "Een prijs per levering",
            ],
          ],
          why: "Zo betaalt de klant voor het werk dat hij veroorzaakt, of hij gaat anders bestellen. Allebei is goed. Met één grote order die hij in delen afroept, stel je maar één keer om. Een algemene prijsverhoging zou ook de makkelijke klanten treffen.",
        },
        {
          q: "Een fabriek stopt met een product dat verlies lijkt te maken. Welke kosten verdwijnen dan echt? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Het materiaal en de energie voor dit product",
            "Het deel van het directeurssalaris dat bij dit product is geteld",
            "De lease van een machine die speciaal voor dit product is",
            "De overhead die in de ranglijst bij dit product staat",
            "De kosten van afdelingen die voor meer producten werken",
            "De planner die voor dit product is aangesteld",
          ],
          answers: [
            "Het materiaal en de energie voor dit product",
            "De lease van een machine die speciaal voor dit product is",
            "De planner die voor dit product is aangesteld",
          ],
          why: "Vraag bij elke post: krijgt iemand straks een rekening minder? Bij materiaal, de lease en de planner wel. De directeur en de gedeelde afdelingen kosten nog evenveel. Hun kosten schuiven door naar de andere producten, die dan ook ineens verlies lijken te maken.",
        },
      ],
      situation: {
        scene: "Je zit bij een elektronica-assemblagebedrijf. Een directielid heeft een ABC-ranglijst gezien en wil de 15 “verlieslatende” klanten laten gaan, zo’n 12% van de omzet. De controller heeft de ranglijst gemaakt en twijfelt zelf.",
        ask: "Wat vraag je voordat iemand een brief stuurt?",
        model: "Wat verdient elk van deze klanten op dekkingsbijdrage, vóór toegerekende kosten? Welke kosten zouden echt verdwijnen als ze weggaan: directe vaste kosten, omstellingen die overwerk schrappen, of alleen toegerekende overhead die naar de anderen schuift? Wat drijft hun cost-to-serve, zoals kleine orders, spoed en wijzigingen, en kunnen we dat patroon eerst veranderen met ordergroottes of toeslagen? En welke groeien er, of zijn strategisch? Dan besluiten we per klant.",
        rubric: [
          "Vraagt naar de dekkingsbijdrage vóór toegerekende kosten",
          "Scheidt vermijdbare van toegerekende kosten",
          "Kijkt eerst naar het veranderen van de cost-to-serve, voor klanten te laten gaan",
        ],
      },
      sayIt: "Leg een directielid in 60 seconden uit waarom een klant onderaan een winstranglijst niet vanzelf een klant is om te laten gaan.",
      terms: [
        {
          term: "Walviscurve",
          def: "Cumulatieve winst per klant of product, de beste eerst: die stijgt boven 100% van de totale winst en zakt dan terug.",
        },
        {
          term: "Cost-to-serve",
          def: "Wat een klant kost naast het product: orders, omstellingen, spoed, leveringen, wijzigingen, retouren.",
        },
        {
          term: "Vermijdbare kosten",
          def: "Kosten die verdwijnen als je met een product of klant stopt.",
        },
        {
          term: "Directe vaste kosten",
          def: "Vaste kosten die alleen voor één product of klant bestaan, zoals een eigen matrijs of planner.",
        },
        {
          term: "Minimale bestelhoeveelheid",
          def: "De kleinste order die een leverancier aanneemt, om omstellen en handling per stuk binnen de perken te houden.",
        },
      ],
    },
    {
      id: "eng.cost.cashflow",
      gist: "Afschrijving is een kostenpost, geen kasgeld; een investeringscase telt alleen het geld dat echt de bank in en uit gaat.",
      title: "Kasgeld, winst en capex",
      pre: [
        {
          q: "Een fabriek koopt een machine van €500.000 met een levensduur van 10 jaar en betaalt bij levering. Hoeveel geld gaat er in het jaar van aankoop van de bank af?",
          options: [
            "€500.000, de hele prijs",
            "€50.000, één jaar afschrijving",
            "Niks tot de machine in gebruik is",
            "€250.000, de helft in het eerste jaar",
          ],
          answer: "€500.000, de hele prijs",
          why: "De hele prijs wordt in één keer betaald. Afschrijving verdeelt de kosten in de winst-en-verliesrekening over tien jaar, maar het geld is op dag één weg.",
        },
      ],
      parts: [
        {
          id: "plvscash",
          title: "Winst is niet kasgeld",
          teach: [
            "Winst en kasgeld zijn niet hetzelfde. De winst-en-verliesrekening (profit and loss account, P&L) laat omzet min kosten over een periode zien, zoals de boekhouding ze boekt. De kasstroom (cash flow) is het geld dat echt de bank in en uit gaat.\n\nHet verschil zit vooral in de timing. Een machine betaal je in één keer maar boek je over jaren als kosten; materiaal betaal je bij inkoop maar boek je als kosten als het product verkocht is.",
          ],
          why: [
            "De boekhouding boekt een kost in de periode waar die kost bij hoort, terwijl de bank beweegt als er betaald wordt. De twee lopen op verschillende klokken, dus winst en kasgeld verschillen in timing.",
          ],
          simpler: [
            "Denk aan een freelancer die in maart de factuur verstuurt en in mei betaald wordt. In de boeken staat het werk als het klaar is, maar het geld komt later. De boeken en de bankrekening vertellen hetzelfde verhaal op andere momenten.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "capexopex",
          title: "Capex en opex",
          teach: [
            "Capex (capital expenditure), investeringsuitgaven, is geld dat je één keer uitgeeft aan bezittingen die jaren meegaan: machines, gebouwen, een robotcel. Het komt op de balans (balance sheet), het overzicht van wat het bedrijf bezit en schuldig is, en wordt daarna afgeschreven (depreciation): jaar voor jaar als kosten geboekt, over de levensduur.\n\nOpex (operating expenditure) zijn lopende kosten die meteen in de P&L komen: lonen, energie, onderhoud, huur, software-abonnementen. Capex gaat langs gates, beslismomenten waarop een voorstel goedgekeurd moet zijn voordat er geld vrijkomt.",
          ],
          why: [
            "Uitgaven aan dingen die blijven worden als kosten over de jaren verdeeld, terwijl lopende kosten meteen in de P&L komen. Daarom worden capex en opex op verschillende manieren behandeld.",
          ],
          simpler: [
            "Denk aan een naaimachine en een klos garen. De machine betaal je meteen helemaal en gaat jaren mee, terwijl het garen opraakt en steeds weer vervangen wordt. De machine telt als bezit, het garen als lopende kosten.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "depr",
          title: "Afschrijving is kosten, geen kasgeld",
          teach: [
            "Afschrijving is een kostenpost, geen kasgeld: het geld ging weg op de dag dat je betaalde. Een machine van €500.000 met 10 jaar levensduur en geen restwaarde kost €50.000 per jaar in de P&L, en €500.000 aan kasgeld in jaar nul.\n\nEen investeringscase telt dus kasgeld: de aankoop als je betaalt, daarna de jaarlijkse kasbesparingen. Afschrijving telt voor het kasgeld alleen via de belasting, omdat ze de belastbare winst verlaagt.",
          ],
          why: [
            "Afschrijving verdeelt alleen een betaling die de bank al verlaten heeft, dus het is een kostenpost zonder nieuw geld. Een investeringscase volgt daarom het kasgeld, en afschrijving komt alleen via de belasting binnen.",
          ],
          simpler: [
            "Denk aan wandelschoenen. Je betaalt de volle prijs op de dag dat je ze koopt, maar ze slijten langzaam over veel tochten. De kosten per tocht beschrijven de slijtage, terwijl het geld allang uit je portemonnee is.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "sunk",
          title: "Verzonken kosten en boekwaarde",
          teach: [
            "Verzonken kosten (sunk cost) zijn geld dat al is uitgegeven en dat geen besluit terugbrengt: de studie van vorig jaar, een machine van drie jaar geleden. Ze tellen niet mee in een besluit over de toekomst.\n\nHetzelfde geldt voor de boekwaarde (book value), wat een oude machine nog waard is in de boeken. Sloop geeft een eenmalig verlies op papier, maar er gaat geen geld uit; hooguit verlaagt dat verlies de belastbare winst. Wat telt is het kasgeld vanaf nu, en wat de oude machine nog opbrengt.",
          ],
          why: [
            "Al uitgegeven geld is hetzelfde wat je nu ook besluit, dus het kan de keuze niet doen kantelen. Alleen het kasgeld vanaf nu verschilt tussen de opties.",
          ],
          simpler: [
            "Denk aan een roman die je hebt gekocht maar niet leuk vindt. Het geld is weg, of je nu doorleest of niet. Je kunt beter bepalen of de komende avonden het waard zijn om aan dit boek te besteden.",
          ],
          ask: [
            "r3",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: welk budget",
          teach: [
            "Wat je hoort: “het zit niet in het budget”, vaak met de bedoeling dat het capexbudget op is, terwijl een opex-route zoals leasen nog kan, of andersom. Vraag welk budget.\n\nValkuilen: de afschrijving van een machine die je niet meer gebruikt als besparing tellen; vinden dat al uitgegeven geld niet “weggegooid” mag worden. Scherpe vraag: “Gaat hier geld van de bank af, of is het een kostenpost in de P&L, en in welk jaar?”",
          ],
          why: [
            "Een budgetlabel bepaalt of geld mag worden uitgegeven, wat het project ook waard is. Vragen welk budget voorkomt dat de discussie op de verkeerde plek wordt gevoerd.",
          ],
          simpler: [
            "Denk aan enveloppen met contant geld voor het huishoudbudget. Is de envelop voor eten leeg, dan zeggen mensen dat er geen budget meer is, terwijl de envelop voor reparaties nog geld kan bevatten. De goede vraag is uit welke envelop het geld komt.",
          ],
          example: {
            kind: "worked",
            text: "Een voedingsfabriek vervangt een oude persluchtcompressor door een zuinige: €120.000, levensduur 10 jaar, geen restwaarde. De nieuwe bespaart €30.000 per jaar aan stroom.\n\nP&L, elk jaar: €30.000 lagere energiekosten en €12.000 afschrijving, dus de winst stijgt met €18.000 per jaar.\n\nKasgeld: −€120.000 in jaar nul, daarna +€30.000 per jaar. Na vier jaar is het geld terug.\n\nOver de hele 10 jaar komen beide op dezelfde €180.000 uit. Alleen de timing verschilt: het geld gaat eerst weg en komt in vier jaar terug, terwijl de winst vanaf jaar één gelijkmatig stijgt. De resterende boekwaarde van de oude compressor is verzonken kosten: die verandert het besluit niet.",
          },
          ask: [
            "r4",
            "r6",
          ],
        },
      ],
      said: "Wat een controller zegt: “Afschrijving is geen geld dat de deur uit gaat. Laat me het kasgeld zien, jaar voor jaar, en wanneer het begint.”",
      recall: [
        {
          q: "Een nieuwe machine wordt in tien jaar afgeschreven. Je rekent uit of ze haar geld waard is. Hoe ga je dan met die afschrijving om?",
          options: [
            "Als geld dat jaarlijks uitgaat gedurende de levensduur van de machine",
            "Als een besparing die de machine oplevert, naast de bespaarde energie",
            "Als uitgave in de latere jaren, want dan verliest de machine haar waarde",
            "Niet als kasgeld: het telt alleen mee via de belasting die het verlaagt",
          ],
          answer: "Niet als kasgeld: het telt alleen mee via de belasting die het verlaagt",
          why: "Je betaalt de machine één keer, bij aankoop. De boekhouder verdeelt dat bedrag over tien jaar, maar er gaat geen geld meer weg. Tel je de afschrijving ook als uitgave, dan betaal je dubbel. Wel wordt de winst op papier lager, en dus de belasting.",
        },
        {
          q: "Een fabriek koopt en betaalt in maart materiaal voor een product dat ze in juni verkoopt. Wat zie je in maart op de bank, en wat in het overzicht van winst en verlies?",
          options: [
            "Het geld is van de bank af, maar de kosten tellen pas mee in juni",
            "Het geld is van de bank af, en de kosten tellen ook in maart mee",
            "Het geld staat nog op de bank, maar de kosten tellen al mee",
            "Het geld staat nog op de bank, en de kosten tellen ook nog niet mee",
          ],
          answer: "Het geld is van de bank af, maar de kosten tellen pas mee in juni",
          why: "De boekhouder zet kosten in dezelfde maand als de opbrengst die erbij hoort. Tot juni is het materiaal een bezitting: het ligt op voorraad. Daarom kan een fabriek winst maken en toch te weinig geld op de bank hebben.",
        },
        {
          hint: 'Denk aan je eigen geld: welke uitgave is na het betalen op, en welke laat iets achter dat van jou is?',
          q: "Een fabriek heeft twee potjes: één voor lopende kosten (opex) en één voor dingen die ze koopt en jaren bezit (capex). Welke uitgave hoort in het tweede potje?",
          options: [
            "De stroom voor de lakstraat, € 300.000 per jaar",
            "Een abonnement op software, voor vijf jaar getekend",
            "Het loon van drie monteurs met een vast contract",
            "Een lasersnijder van € 40.000, in één keer betaald",
          ],
          answer: "Een lasersnijder van € 40.000, in één keer betaald",
          why: "De lasersnijder is daarna van de fabriek, en ze heeft er jaren wat aan. Stroom, loon en een abonnement zijn op zodra je ze hebt gebruikt, ook als het bedrag groot is of het contract lang loopt. Daarom vraagt een machine meestal een apart besluit van de directie.",
        },
        {
          q: "Vorig jaar is €150.000 uitgegeven aan een studie voor een nieuwe lijn. Nu besluit de directie of het doorgaat. Hoe telt die €150.000 mee?",
          options: [
            "Als deel van de investering, want de lijn heeft het nodig",
            "Als kosten die eerst terug moeten, voordat een besparing telt",
            "Helemaal niet: het is uitgegeven, wat je nu ook besluit",
            "Voor de helft, want de studie is nog deels bruikbaar",
          ],
          answer: "Helemaal niet: het is uitgegeven, wat je nu ook besluit",
          why: "Het zijn verzonken kosten: geen besluit brengt ze terug, dus alleen het toekomstige kasgeld telt.",
        },
        {
          q: "Een team bespreekt of het een oude machine door een nieuwe vervangt. Welke van deze dingen zijn denkfouten? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Vragen of een bedrag echt van de bank gaat of een kostenpost op papier is",
            "De afschrijving van de oude machine als besparing tellen",
            "De oude houden omdat er vorig jaar nog veel geld in is gestoken",
            "Kijken wat de oude machine nog zou kunnen opbrengen",
            "Een sloopverlies op papier zien als geld dat uitgaat",
            "“Er is geen budget” accepteren zonder te vragen welk budget",
          ],
          answers: [
            "De afschrijving van de oude machine als besparing tellen",
            "De oude houden omdat er vorig jaar nog veel geld in is gestoken",
            "Een sloopverlies op papier zien als geld dat uitgaat",
            "“Er is geen budget” accepteren zonder te vragen welk budget",
          ],
          why: "Afschrijving is geen geld dat je straks overhoudt, en het geld van vorig jaar krijg je met geen enkele keuze terug. Een verlies op papier kost ook niets extra. En vaak is maar één potje leeg. De andere twee vragen helpen juist.",
        },
        {
          q: "Een fabriek beslist of ze een machine koopt. Hoe tellen deze drie dingen mee?",
          kind: "match",
          pairs: [
            [
              "De prijs van de machine, te betalen bij levering",
              "Het geld gaat meteen van de bank af",
            ],
            [
              "De afschrijving van die machine in de jaren erna",
              "Elk jaar kosten op papier, maar er gaat geen geld meer uit",
            ],
            [
              "Een onderzoek naar de machine, vorig jaar betaald",
              "Telt niet mee, want dat geld komt met geen keuze terug",
            ],
          ],
          why: "Je betaalt de machine één keer. De boekhouder verdeelt dat bedrag daarna over de jaren, zodat elk jaar een deel draagt. Het onderzoek is al betaald, of je nu koopt of niet: dat heten verzonken kosten.",
        },
        {
          q: "Een fabriek heeft dit jaar geen geld meer voor investeringen. Een leverancier biedt een machine aan als lease: vijf jaar lang een vast bedrag per jaar. Wat verandert dat voor de fabriek?",
          options: [
            "Niets, want ze betaalt de machine gewoon in één keer",
            "De machine kost haar geen geld meer, want ze is geen eigenaar",
            "Ze betaalt de machine in stukken, maar zit er wel jaren aan vast",
            "Ze hoeft hem niet terug te verdienen, want hij is gehuurd",
          ],
          answer: "Ze betaalt de machine in stukken, maar zit er wel jaren aan vast",
          why: "Er gaat nu geen groot bedrag uit, maar de besparing moet elk jaar wel het leasebedrag opbrengen. Vraag de financiële afdeling uit welk budget dat komt. Volgens de internationale regels (IFRS 16) komen de meeste leases ook gewoon als schuld op de balans.",
        },
      ],
      situation: {
        scene: "Je zit bij een verpakkingsfabriek. Je Lean-team stelt voor een oude etiketteermachine te slopen en het werk te verplaatsen naar een nieuwere met capaciteit over. De plantmanager protesteert: “Die machine heeft nog €60.000 boekwaarde. Slopen kost ons €60.000.”",
        ask: "Wat antwoord je?",
        model: "Die €60.000 is jaren geleden betaald; dat zijn verzonken kosten. Slopen geeft een eenmalig verlies op papier, maar er gaat geen geld uit. Wat telt is het kasgeld vanaf nu: het onderhoud, de energie en de vloerruimte die we voor de oude machine niet meer betalen, wat we ervoor kunnen krijgen, en eventuele extra kosten op de nieuwere. Laten we dat in een kastabelletje zetten met de controller, zodat het besluit op toekomstig kasgeld rust en niet op boekwaarde.",
        rubric: [
          "Noemt de boekwaarde verzonken kosten: een verlies op papier, geen kasgeld",
          "Wijst op het toekomstige kasgeld: bespaarde lopende kosten, verkoopwaarde, extra kosten",
          "Stelt voor het kastabelletje met de controller te checken",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom afschrijving en boekwaarde geen kasgeld zijn, en wat dan wel telt.",
      terms: [
        {
          term: "Winst-en-verliesrekening",
          def: "Het overzicht van omzet min kosten over een periode, zoals de boekhouding ze boekt (P&L).",
        },
        {
          term: "Kasstroom",
          def: "Het geld dat in een periode echt de bank in en uit gaat.",
        },
        {
          term: "Capex",
          def: "Investeringsuitgaven: geld voor bezittingen die jaren meegaan, zoals machines en gebouwen.",
        },
        {
          term: "Balans",
          def: "Het overzicht van wat een bedrijf op één moment bezit en schuldig is, inclusief machines en voorraad.",
        },
        {
          term: "Opex",
          def: "Lopende kosten van de dagelijkse bedrijfsvoering, geboekt in het jaar waarin ze vallen.",
        },
        {
          term: "Verzonken kosten",
          def: "Geld dat al is uitgegeven en dat geen besluit terugbrengt; het telt niet mee in toekomstige besluiten.",
        },
      ],
    },
    {
      id: "eng.cost.capex",
      gist: "Terugverdientijd is investering gedeeld door jaarlijkse kasbesparing; NCW rekent toekomstig geld terug naar vandaag, en boven nul haalt het project het vereiste rendement.",
      title: "Terugverdientijd, NCW en de investeringscase",
      pre: [
        {
          q: "Twee projecten kosten evenveel en verdienen zich allebei in drie jaar terug. “Dan maakt het niet uit welke we kiezen”, zegt de directeur. Wat zoek je eerst uit?",
          options: [
            "Hoeveel elk project per jaar bespaart in die drie jaar",
            "Hoelang elk project daarna nog geld blijft besparen",
            "Welk project volgend jaar het snelst kan beginnen",
            "Welk project op de werkvloer de meeste steun heeft",
          ],
          answer: "Hoelang elk project daarna nog geld blijft besparen",
          why: "De terugverdientijd stopt met tellen zodra het geld terug is. Bespaart het ene project nog zeven jaar en het andere niets meer, dan is het eerste veel beter, terwijl het getal gelijk is. In de eerste drie jaar besparen ze samen evenveel; dat weet je al.",
        },
      ],
      parts: [
        {
          id: "payback",
          title: "Terugverdientijd en de blinde vlek",
          model: { id: 'eng.cost.capex.payback', after: 0 },
          teach: [
            "Terugverdientijd = investering / jaarlijkse kasbesparing.\n\nSimpel en veel gebruikt: fabrieken willen vaak dat verbeterprojecten zich binnen ruwweg 2 tot 3 jaar terugverdienen. Het negeert wat er na de terugverdientijd gebeurt en wanneer het geld binnenkomt, dus het bevoordeelt snelle winst boven bezittingen die lang meegaan.",
          ],
          why: [
            "Terugverdientijd deelt de investering door de jaarlijkse besparing, dus het zegt alleen hoe snel het geld terugkomt. Wat daarna komt wordt genegeerd, dus snelle winst wint het van bezittingen die lang meegaan.",
          ],
          simpler: [
            "Denk aan het kopen van een grasmaaier in plaats van het inhuren van een tuinman. De maaier heeft zich terugverdiend zodra het geld dat je niet aan de tuinman betaalt, de prijs van de maaier heeft ingehaald. Hoe lang de maaier daarna nog draait, zegt die maat niet.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "npv",
          title: "Netto contante waarde en IRR",
          model: { id: 'eng.cost.capex.npv', after: 0 },
          teach: [
            "De netto contante waarde (NCW, NPV) rekent elke toekomstige kasstroom terug naar vandaag met een discontovoet r, het vereiste rendement van het bedrijf (vaak ergens tussen 6 en 12% per jaar), en trekt de investering eraf. Geld dat over twee jaar binnenkomt is bij 10% vandaag zo’n 83% van de nominale waarde waard. Een NCW boven nul betekent dat het project meer oplevert dan het vereiste rendement.\n\nDe interne rentevoet (IRR) is het percentage waarbij de NCW precies nul is.",
          ],
          why: [
            "Geld later is minder waard dan geld nu, omdat geld nu rendement kan opleveren. Disconteren tegen het vereiste rendement maakt kasgeld uit verschillende jaren vergelijkbaar.",
          ],
          simpler: [
            "Denk aan een spaarrekening die rente geeft. Geld dat je volgend jaar krijgt, is minder waard dan geld in je hand nu, omdat het geld in je hand al rente kan opleveren. Disconteren maakt van toekomstig geld het bedrag van vandaag.",
          ],
          ask: [
            "r1",
            "r3",
          ],
        },
        {
          id: "cash",
          title: "Tel kasgeld, geen boekhoudkosten",
          teach: [
            "Tel kasgeld, geen boekhoudkosten: afschrijving verdeelt alleen een betaling die al gedaan is. Een besparing telt alleen als er echt minder geld uitgaat of meer binnenkomt: minder uitzendkrachten, minder overwerk, minder materiaal of energie, extra omzet. “We maken een halve fte vrij” bespaart niks, tenzij iemand vertrekt, een vacature vult of stopt met overwerken.\n\nTel ook nieuwe kosten mee: onderhoud, softwarelicenties, training, energie van de nieuwe installatie.",
          ],
          why: [
            "Een besparing is pas echt als er minder geld uitgaat of nieuw geld binnenkomt. Vrijgespeelde tijd waarvoor niemand minder wordt betaald, verandert niets bij de bank.",
          ],
          simpler: [
            "Denk aan een vaatwasser die thuis tijd bespaart. Niemand betaalt je voor die tijd, dus de rekeningen thuis blijven gelijk. Een besparing bestaat pas als de rekeningen echt kleiner worden.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "test",
          title: "Testvragen en gevoeligheid",
          teach: [
            "Vragen die een case toetsen: waar komt elke besparing in de boeken terecht? Op welk volume is die gebaseerd? Wat als de besparing op 70% uitkomt, of een half jaar later? Wat is de levensduur, en is er een restwaarde?\n\nEen gevoeligheidsanalyse, een tabelletje dat de case doorrekent als de twee of drie grootste aannames veranderen, zegt meer dan één precieze NCW.",
          ],
          why: [
            "Een case rust op enkele onzekere aannames. Doorrekenen met die aannames veranderd laat zien welke de uitkomst bepalen.",
          ],
          simpler: [
            "Denk aan de weersverwachting voor een picknick. Je vertrouwt niet alleen op de zonnigste voorspelling; je kijkt wat er gebeurt bij regen, of als gasten later komen. Zo’n tabel met uitkomsten zegt meer dan een zekere voorspelling.",
          ],
          ask: [
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: de terugverdienslide",
          teach: [
            "Wat je ziet: een investeringsaanvraag (capex request), een verzoek om eenmalig geld voor een installatie, met bovenaan een slide met de terugverdientijd. Valkuilen: vrijgespeelde uren als kasgeld tellen, geen aanloop, het volume van het beste jaar, nieuwe lopende kosten vergeten.\n\nDeskundigen verschillen: financiën rekent liever met NCW; terugverdientijd is grof maar robuust als prognoses wankel zijn; de IRR kan misleiden als projecten sterk verschillen in omvang of timing. Scherpe vraag: “Welke regel, als die op de helft uitkomt, maakt deze case kapot?”",
          ],
          why: [
            "Optimistische aanvragen laten kosten en aanloop weg, dus enkele directe vragen leggen de zwakste regel bloot voordat het geld is uitgegeven.",
          ],
          simpler: [
            "Denk aan een ondernemingsplan voor een nieuw restaurant, gebouwd op de drukste zomer ooit. De investeerder vraagt wat er in een gewoon seizoen gebeurt en welke kosten ontbreken. Dezelfde eerlijke vragen beschermen een investeringsaanvraag.",
          ],
          example: {
            kind: "worked",
            text: "Een camera-inspectiesysteem kost €240.000 inclusief installatie. De case claimt dat het 2 visuele inspecteurs per ploeg vervangt op 2 ploegen: 4 mensen à €55.000 = €220.000 per jaar, min €20.000 per jaar voor onderhoud en software, dus een terugverdientijd van 1,2 jaar. Levensduur 8 jaar, vereist rendement 8%.\n\nToets eerst de besparing. Vertrekken die vier mensen echt of vullen ze vacatures, of worden ze “herplaatst” en blijven ze op de loonlijst?\n\nStel dat bij het camerasysteem van €240.000 maar twee van de vier inspecteurs weggaan. Dan is de besparing €90.000 per jaar na onderhoud en software: terugverdientijd 2,7 jaar. Bij 8% over 8 jaar is dat vandaag zo’n €517.000 waard, tegen €240.000 betaald, dus de NCW is zo’n €277.000: nog steeds duidelijk positief.\n\nTel de aanloop mee: camerasystemen vangen in de eerste maanden zelden elk defecttype, dus inspecteurs blijven langer. Presenteer de case op beide niveaus, zodat het besluit niet aan één optimistische regel hangt.",
            split: "Stel dat bij het camerasysteem van €240.000 maar twee van de vier inspecteurs weggaan.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Het verdient zich in één komma twee jaar terug als er vier mensen vertrekken. Wie gaan er weg? Noem ze, of we halveren de besparing.”",
      recall: [
        {
          q: "Een voorstel voor een nieuw type afdichting toont één cijfer, de terugverdientijd. De leverancier zegt dat de afdichting al vóór die tijd versleten zal zijn. Wat vind je van het voorstel?",
          options: [
            "Zwak, want de besparing stopt voordat het geld is terugverdiend",
            "Goed, want de terugverdientijd rekent de levensduur al mee",
            "Goed, want via de afschrijving komt het uitgegeven geld toch terug",
            "Zwak, want de terugverdientijd telt de latere jaren niet mee",
          ],
          answer: "Zwak, want de besparing stopt voordat het geld is terugverdiend",
          hint: "Volg de besparing vanaf de montage tot de afdichting versleten is.",
          why: "De terugverdientijd zegt wanneer het geld terug zou zijn als de besparing doorloopt. Een versleten afdichting bespaart niets meer, dus de rest van het uitgegeven geld komt niet terug. Leg de levensduur altijd naast de terugverdientijd.",
        },
        {
          q: "Je ontvangt over twee jaar €10.000. Het vereiste rendement is 10% per jaar. Wat is dat vandaag waard?",
          options: [
            "Meer dan €10.000, want het groeit 10% per jaar terwijl je wacht",
            "Zo’n 80% van het bedrag, want 10% per jaar wordt gewoon twee keer afgetrokken",
            "Zo’n 83% van het bedrag, want je deelt door 1,10 voor elk jaar wachten",
            "Het volle bedrag, want je weet zeker dat het komt",
          ],
          answer: "Zo’n 83% van het bedrag, want je deelt door 1,10 voor elk jaar wachten",
          why: "Reken het na: €8.300 die nu 10% per jaar opbrengt, is over twee jaar ongeveer €10.000. Twee keer 10% van het hele bedrag aftrekken is iets te streng, want het tweede jaar gaat over een kleiner bedrag.",
        },
        {
          hint: 'Volg het geld: wat betaalt de fabriek volgende maand minder dan nu?',
          q: "Een investeringsvoorstel zegt: “Per ploeg komt er een halve baan aan werk vrij.” Wanneer houdt de fabriek daar echt geld aan over?",
          options: [
            "Altijd: vrijgespeelde tijd is het uurtarief in geld waard",
            "Alleen als betaalde uren dalen: iemand vertrekt of overwerk stopt",
            "Alleen als het iemand in productie is, niet iemand met een kantoorbaan",
            "Pas als het project door de directie is goedgekeurd",
          ],
          answer: "Alleen als betaalde uren dalen: iemand vertrekt of overwerk stopt",
          why: "Heeft iemand het rustiger, dan krijgt hij aan het eind van de maand hetzelfde loon. Pas als er minder uren betaald worden, blijft er geld over. Dat kan ook als hij een vacature vult, want dan hoef je niemand aan te nemen.",
        },
        {
          q: "Een bedrijf wil 8% rendement per jaar. Het rekent alle besparingen van een project met die 8% terug naar vandaag en trekt de investering eraf. De uitkomst is hoger dan nul. Wat weet het bedrijf nu?",
          options: [
            "Het project heeft zich binnen acht jaar terugverdiend",
            "Het project levert meer op dan het rendement dat het wil",
            "Het project kan bij dit rendement niet meer tegenvallen",
            "Het project bespaart vanaf het eerste jaar het volle bedrag",
          ],
          answer: "Het project levert meer op dan het rendement dat het wil",
          why: "De eis van 8% zit al in het terugrekenen. Wat dan nog overblijft, is extra. De uitkomst heet de netto contante waarde (NCW). Ze rust wel op schattingen: valt de besparing tegen, dan kan ze alsnog onder nul zakken.",
        },
        {
          q: "Een team vraagt geld voor een nieuwe machine en rekent voor wat die oplevert. Welke van deze dingen maken het voorstel mooier dan het is? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Vrijgespeelde uren als kasbesparing tellen",
            "Onderhoud en licenties van de nieuwe installatie opnemen",
            "Het volume van het beste jaar voor de hele levensduur gebruiken",
            "Meteen starten op volle besparing, zonder aanloop",
            "Een tabel laten zien met wat er gebeurt als het tegenvalt",
            "Nieuwe lopende kosten uit de case laten",
          ],
          answers: [
            "Vrijgespeelde uren als kasbesparing tellen",
            "Het volume van het beste jaar voor de hele levensduur gebruiken",
            "Meteen starten op volle besparing, zonder aanloop",
            "Nieuwe lopende kosten uit de case laten",
          ],
          why: "Een nieuwe machine draait de eerste maanden zelden goed, en een topjaar komt niet elk jaar terug. Vrije uren zijn pas geld als er minder loon betaald wordt. Onderhoud opnemen en laten zien wat er bij tegenvallers gebeurt, maakt een voorstel juist eerlijker.",
        },
        {
          q: "In het voorstel voor een nieuwe machine staan drie cijfers. Wat zegt elk cijfer?",
          kind: "match",
          pairs: [
            [
              "Terugverdientijd",
              "Na hoeveel jaar het geld terug is; wat daarna komt telt niet mee",
            ],
            [
              "NCW (netto contante waarde)",
              "Wat de machine oplevert in geld van vandaag, min de aankoop",
            ],
            [
              "IRR (intern rendement)",
              "Het rendement per jaar waarbij de NCW op nul uitkomt",
            ],
          ],
          why: "De terugverdientijd zegt hoe snel, de NCW hoeveel, de IRR welk percentage. Een snel project kan dus weinig opleveren, en een hoog percentage kan over een klein bedrag gaan. Kijk daarom nooit naar maar één van de drie.",
        },
      ],
      situation: {
        scene: "Je zit bij een productieklant. Engineering presenteert een investeringsaanvraag van €1,8 miljoen voor een nieuwe lijn met een terugverdientijd van 1,5 jaar. De CFO, de financieel directeur, is sceptisch en vraagt jou de case te bekijken voor de directievergadering.",
        ask: "Wat vraag je het engineeringteam?",
        model: "Welke besparingen zijn kasgeld, en waar komen ze in de boeken terecht: wie vertrekt er, welk overwerk stopt, welke materiaal- of energierekening daalt? Op welk volume is de case gebaseerd, en wat als dat 20% lager uitvalt? Hoe lang duurt de aanloop, en wat zijn de nieuwe lopende kosten? Kunnen we terugverdientijd en NCW laten zien bij 70% van de besparing en met een half jaar vertraging, zodat de directie de bandbreedte ziet?",
        rubric: [
          "Scheidt kasbesparingen van zachte claims of vrijgespeelde capaciteit",
          "Vraagt naar het volume, de aanloop en de nieuwe lopende kosten",
          "Stelt een gevoeligheidsanalyse voor in plaats van één puntschatting",
        ],
      },
      sayIt: "Leg een engineer in 60 seconden het verschil uit tussen terugverdientijd en NCW, en wanneer elk van de twee misleidt.",
      terms: [
        {
          term: "Terugverdientijd",
          def: "Investering gedeeld door de jaarlijkse kasbesparing.",
        },
        {
          term: "NCW",
          def: "Netto contante waarde: alle toekomstige kasstromen teruggerekend naar vandaag, min de investering.",
        },
        {
          term: "IRR",
          def: "Interne rentevoet: het percentage waarbij de NCW nul is.",
        },
        {
          term: "Kasbesparing",
          def: "Een besparing die echt minder geld laat uitgaan of meer laat binnenkomen.",
        },
        {
          term: "Discontovoet",
          def: "Het jaarlijkse percentage waarmee je toekomstig geld terugrekent naar vandaag; meestal het vereiste rendement van het bedrijf.",
        },
        {
          term: "Gevoeligheidsanalyse",
          def: "De case opnieuw doorrekenen met de grootste aannames anders, om de bandbreedte van uitkomsten te laten zien.",
        },
      ],
    },
    {
      id: "eng.cost.appraisal",
      gist: "Bereken de NCW met de annuïteitsfactor of per jaar; kies bij projecten die elkaar uitsluiten de hoogste NCW, niet de hoogste IRR.",
      title: "NCW en IRR verdiept",
      pre: [
        {
          q: "Een project geeft een rendement van 14% per jaar (de IRR). Het bedrijf eist 10%. Het rekent alle opbrengsten met die 10% terug naar vandaag en trekt de investering eraf. Wat komt daar uit?",
          options: [
            "Nul, want met de eis van het bedrijf speel je quitte",
            "Minder dan nul, want het project haalt meer dan de eis",
            "Dat kun je niet zeggen zonder de levensduur",
            "Meer dan nul, want het project haalt meer dan 10%",
          ],
          answer: "Meer dan nul, want het project haalt meer dan 10%",
          why: "Bij 14% zou de uitkomst net nul zijn: dat is wat de IRR betekent. Je rekent met een lagere eis, dus later geld verliest minder waarde en er blijft iets over. De uitkomst heet de netto contante waarde (NCW).",
        },
      ],
      parts: [
        {
          id: "discount",
          title: "Disconteren bij gelijke en ongelijke besparingen",
          teach: [
            "De NCW (netto contante waarde) brengt toekomstig kasgeld terug naar vandaag tegen het vereiste rendement. Bij gelijke jaarlijkse besparingen vermenigvuldig je de besparing met de annuïteitsfactor (annuity factor): de som van de disconteringsfactoren over de levensduur. Bij 8% is die 3,993 voor 5 jaar en 5,747 voor 8 jaar.\n\nBij ongelijke kasstromen disconteer je elk jaar apart: een aanloopjaar op de helft, een restwaarde aan het eind. Een spreadsheet doet het met NHW(), maar check dat de investering in jaar nul niet ook wordt gedisconteerd.",
          ],
          why: [
            "Gelijke jaarlijkse besparingen kun je in één stap optellen met een factor uit een tabel. Ongelijke stromen moet je jaar voor jaar disconteren, omdat elk jaar de eigen wachttijd heeft.",
          ],
          simpler: [
            "Denk aan een loterijprijs die in jaarlijkse termijnen wordt uitgekeerd. Elk bedrag dat pas over vele jaren komt, is vandaag minder waard dan hetzelfde bedrag direct. Met een tabel of rekenmachine zet je de hele reeks om in het bedrag van vandaag.",
          ],
          ask: [
            "r0",
            "r1",
          ],
        },
        {
          id: "irr",
          title: "IRR, drempelrendement en kiezen",
          teach: [
            "De IRR is het percentage waarbij de NCW precies nul is; een spreadsheet vindt dat met IR(). Neem aan als de IRR boven het drempelrendement (hurdle rate) ligt, het minimale rendement dat het bedrijf vraagt.\n\nHet drempelrendement begint bij de WACC, de gewogen gemiddelde vermogenskostenvoet: wat geldschieters en aandeelhouders samen verwachten. Veel bedrijven tellen er een marge voor risico en optimisme bij, dus drempels van 10 tot 15% zijn gewoon, ook als de WACC lager is. Vraag financiën om het getal.",
            "De IRR misleidt als je kiest tussen projecten die elkaar uitsluiten. Een klein project met 40% IRR kan minder waarde toevoegen dan een groot met 20%. Is het geld er, neem dan de hoogste NCW.\n\nDe IRR loopt ook vast als kasstromen meer dan één keer van teken wisselen, zoals bij een grote revisie halverwege: dan kunnen er twee IRR’s zijn. Standaard financieringsboeken, zoals die van Brealey, Myers en Allen, waarschuwen voor allebei.",
          ],
          why: [
            "Een project wordt aangenomen als het meer oplevert dan het minimale rendement, het drempelrendement. Dat minimum begint bij wat kapitaal kost en wordt verhoogd voor risico en optimisme.",
            "De IRR is een percentage en negeert omvang, dus een klein project kan een groot verslaan op percentage en toch minder euro’s waarde toevoegen.",
          ],
          simpler: [
            "Denk aan het slaagcijfer voor een examen. Dat cijfer ligt boven de kale ondergrens aan kennis, om ruimte te laten voor een slechte dag. Het drempelrendement is het slaagcijfer voor projecten.",
            "Denk aan een zakgeldbaantje en een zomerbaan. Het zakgeldbaantje betaalt het best per uur, maar de zomerbaan laat je aan het eind met veel meer geld achter.",
          ],
          ask: [
            "r2",
            "r5",
          ],
        },
        {
          id: "flows",
          title: "Wat in de kasstromen hoort",
          teach: [
            "Wat er in de kasstromen hoort: de investering inclusief installatie, training en aanloopverliezen; extra voorraad of reservedelen die je moet aanhouden; de restwaarde aan het eind; en belasting, want afschrijving verlaagt de belastbare winst, een belastingschild (tax shield): afschrijving × belastingtarief. Bij een tarief van 25% scheelt €50.000 afschrijving €12.500 belasting per jaar.\n\nWat eruit blijft: verzonken kosten, toegerekende overhead en rente. Het machine-uurtarief rekende calculatorische rente; in een NCW zit de prijs van geld al in de discontovoet, dus rente erbij tellen telt die dubbel.",
          ],
          why: [
            "Alleen kasgeld dat door het besluit ontstaat hoort in de kasstromen. Verzonken kosten en toegerekende overhead veranderen niet met het besluit, en rente zit al in de discontovoet.",
          ],
          simpler: [
            "Denk aan het uitzoeken van een kledingkast in stapels om te houden en stapels om weg te geven. Alleen wat je echt gaat gebruiken gaat mee naar het nieuwe huis; de oude bonnetjes en het pluis blijven buiten.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: het sjabloon",
          teach: [
            "Wat je ziet: een sjabloon van financiën met vaste regels, ingevuld door engineering. Valkuilen: rente dubbel geteld, de volle besparing vanaf maand één, een restwaarde die niemand heeft gecheckt, reële besparingen gedisconteerd met een nominaal percentage inclusief inflatie.\n\nDeskundigen verschillen over drempels ver boven de WACC: ze beschermen tegen optimisme maar doden projecten die lang meegaan. Een enquête onder CFO’s (Graham en Harvey, 2001) vond dat de meesten NCW en IRR gebruiken, en ook nog steeds terugverdientijd. Scherpe vraag: “Welk percentage gebruikt financiën, en zit de rente er al in?”",
          ],
          why: [
            "Sjablonen met vaste regels nodigen uit om elke regel in te vullen, of die nu past of niet. Dubbel getelde rente en te vroeg beginnende besparingen komen vaak voor, dus vraag wat het percentage al bevat.",
          ],
          simpler: [
            "Denk aan een belastingformulier met vaste regels. Mensen vullen elke regel in, ook als die niet past, en hetzelfde bedrag komt zo op verschillende plekken terecht. Vraag dus wat een regel al bevat.",
          ],
          example: {
            kind: "faded",
            text: "De lascel is de bottleneck bij een aanhangwagenbouwer. Optie A: een tweede lasmal plus een SMED-workshop voor snellere omstellingen, €60.000, besparing €30.000 per jaar gedurende 5 jaar. Optie B: een nieuwe robotlascel, €400.000, besparing €110.000 per jaar gedurende 8 jaar. De fabriek heeft ruimte en mensen voor maar één van de twee. Financiën rekent met 8%; annuïteitsfactoren 3,993 (5 jaar) en 5,747 (8 jaar). IRR’s: A zo’n 41%, B zo’n 22%.",
            ask: "Vergelijk de NCW’s van beide opties. Wat adviseer je, en wat check je eerst?",
            reveal: "De NCW van A is zo’n €59.800 en die van B zo’n €232.200.\n\nA heeft de hoogste IRR, maar B voegt ongeveer vier keer zoveel waarde toe: sluiten ze elkaar echt uit, dan wint B op NCW. De case van B rust op een grotere, langere besparing, dus toets die eerst: houdt €110.000 per jaar stand bij het volume dat de aanhangwagenmarkt brengt, en hoe lang duurt de aanloop?\n\nKan B later volgen, dan is A nog steeds een snelle eerste stap: goedkoop, snel, en het laat zien of de bottleneck de verkoop echt begrenst.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Eenenveertig procent staat mooi op een slide, maar de robotcel voegt vier keer zoveel waarde toe. Kies op NCW, en toets dan de besparing van de robot keihard.”",
      recall: [
        {
          q: "Een machine kost € 400.000 en bespaart 8 jaar lang € 100.000 per jaar. Geld van later telt minder: 8 jaar lang € 1 is vandaag samen € 5,75 waard. Hoe reken je uit wat de machine het bedrijf vandaag oplevert?",
          options: [
            "€ 100.000 maal 8 jaar, en daar € 400.000 van aftrekken",
            "€ 400.000 gedeeld door € 100.000 per jaar",
            "€ 100.000 maal 5,75, en daar € 400.000 bij optellen",
            "€ 100.000 maal 5,75, en daar € 400.000 van aftrekken",
          ],
          answer: "€ 100.000 maal 5,75, en daar € 400.000 van aftrekken",
          why: "Dat geeft € 575.000 min € 400.000, dus € 175.000. Reken je met 8, dan doe je alsof geld over acht jaar evenveel waard is als nu. De uitkomst heet de netto contante waarde (NCW), en de 5,75 de annuïteitsfactor.",
        },
        {
          q: "Een project brengt over één jaar € 40.000 op en over twee jaar € 60.000. Het bedrijf wil 10% rendement per jaar. Een collega telt de bedragen op en zegt: “Vandaag is dat € 100.000 waard.” Wat klopt er niet?",
          options: [
            "Niets, want de twee bedragen zijn zeker en dus even veel waard",
            "Het geld van jaar 1 telt minder mee, maar dat van jaar 2 telt vol",
            "Geld van later is vandaag minder waard, dus het is minder dan € 100.000",
            "Het moet meer zijn dan € 100.000, want geld groeit met de jaren",
          ],
          answer: "Geld van later is vandaag minder waard, dus het is minder dan € 100.000",
          why: "Met geld dat je nu hebt, kun je twee jaar lang iets verdienen. Op geld van later moet je wachten. Bij 10% per jaar zijn de twee bedragen samen vandaag zo’n € 86.000 waard. Dat terugrekenen heet verdisconteren.",
        },
        {
          q: "Je kunt één project kiezen. A geeft 35% rendement en levert in geld van vandaag €80.000 extra op. B geeft 18% en levert €250.000 op. Het bedrijf eist 8% en heeft het geld. Welk project is het beste?",
          options: [
            "B, want dat levert het bedrijf meer geld op",
            "A, want dat geeft per euro meer rendement",
            "Geen van beide, want de percentages liggen te ver uiteen",
            "Ze zijn even goed, want allebei halen ze de eis van 8%",
          ],
          answer: "B, want dat levert het bedrijf meer geld op",
          why: "Een hoog percentage over een klein bedrag levert minder op dan een lager percentage over een groot bedrag. Je kunt er maar één doen, dus de euro’s tellen. Het percentage heet de IRR, het bedrag de netto contante waarde (NCW).",
        },
        {
          q: "Je rekent uit of een nieuwe machine loont. Geld van later telt per jaar 8% minder mee, omdat het bedrijf rente en rendement moet betalen over het geld in de machine. In het uurtarief van de machine zit óók rente. Wat doe je daarmee?",
          options: [
            "Laat haar staan, want rente hoort bij de kosten per jaar",
            "Tel haar in één keer op bij de aankoopprijs",
            "Gebruik haar in plaats van de 8% van het bedrijf",
            "Haal haar eruit, want de 8% rekent haar al mee",
          ],
          answer: "Haal haar eruit, want de 8% rekent haar al mee",
          why: "De 8% is de prijs van het geld. Laat je de rente ook bij de kosten staan, dan betaalt de machine twee keer voor hetzelfde geld, en lijkt een goed plan slecht. In een gewone kostprijs per uur hoort de rente er wel bij.",
        },
        {
          q: "Je rekent uit of een investering loont. Geld dat later binnenkomt telt daarbij minder mee, volgens een percentage per jaar. Welke van deze dingen maken de uitkomst fout of te mooi? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Vragen welk percentage financiën gebruikt en wat erin zit",
            "De rente als kosten tellen, terwijl die al in het percentage zit",
            "Uitproberen wat er gebeurt als de besparing tegenvalt",
            "Vanaf de eerste maand rekenen met de volle besparing",
            "Een verkoopwaarde aan het eind invullen die niemand heeft gecheckt",
            "Inflatie wel in het percentage stoppen, maar niet in de besparing",
          ],
          answers: [
            "De rente als kosten tellen, terwijl die al in het percentage zit",
            "Vanaf de eerste maand rekenen met de volle besparing",
            "Een verkoopwaarde aan het eind invullen die niemand heeft gecheckt",
            "Inflatie wel in het percentage stoppen, maar niet in de besparing",
          ],
          why: "Rente dubbel tellen maakt een plan te slecht, en inflatie aan één kant ook. Een volle besparing vanaf dag één en een gegokte verkoopwaarde maken het te mooi. Vragen naar het percentage en tegenvallers uitproberen zijn juist goede controles.",
        },
        {
          q: "Een bedrijf beoordeelt of een investering genoeg rendement oplevert. Wat betekent elke term?",
          kind: "match",
          pairs: [
            [
              "WACC",
              "Wat geldschieters en aandeelhouders samen verwachten",
            ],
            [
              "Drempelrendement",
              "Het minimale rendement dat het bedrijf vraagt, vaak de WACC plus een marge",
            ],
            [
              "IRR",
              "Het percentage waarbij de NCW nul is",
            ],
          ],
          why: "De WACC is wat kapitaal kost, het drempelrendement voegt een marge voor risico en optimisme toe, en de IRR is het percentage waarbij de NCW van een project nul is.",
        },
      ],
      situation: {
        scene: "Je zit bij een zuivelfabriek. De case van engineering voor een nieuwe vullijn toont een IRR van 24% en een NCW van €1,1 miljoen. De controller ziet dat de kasstromen €90.000 per jaar aan “rente over de investering” bevatten, en dat de volle besparing in maand één begint.",
        ask: "Wat stel je het engineeringteam voor?",
        model: "Haal de rente uit de kasstromen: de discontovoet rekent al voor het geld, dus nu telt de rente dubbel, en dat maakt de case slechter dan die is. Tel daarna een realistische aanloop mee, bijvoorbeeld de halve besparing in jaar één, check de restwaarde en de belasting met de controller, en gebruik het percentage van financiën. Reken NCW en IRR opnieuw uit met die wijzigingen, en laat open zien wat er veranderde en waarom.",
        rubric: [
          "Ziet de dubbel getelde rente en legt uit waarom",
          "Telt een aanloop mee en checkt restwaarde en belasting met de controller",
          "Rekent opnieuw met het percentage van financiën en laat de wijzigingen open zien",
        ],
      },
      sayIt: "Leg een engineer in 60 seconden uit waarom een hogere IRR niet altijd het betere project betekent.",
      terms: [
        {
          term: "Annuïteitsfactor",
          def: "De som van de jaarlijkse disconteringsfactoren over een levensduur; maal een gelijke jaarlijkse besparing geeft die de contante waarde.",
        },
        {
          term: "Drempelrendement",
          def: "Het minimale rendement dat een bedrijf van een investering vraagt; de IRR moet erboven liggen.",
        },
        {
          term: "WACC",
          def: "Weighted average cost of capital, de gewogen gemiddelde vermogenskostenvoet: wat geldschieters en aandeelhouders samen als rendement verwachten.",
        },
        {
          term: "Belastingschild",
          def: "De belasting die je bespaart doordat afschrijving de belastbare winst verlaagt.",
        },
      ],
    },
    {
      id: "eng.cost.capexboard",
      gist: "Laat de commissie zien of de case het drempelrendement haalt en wat er gebeurt als je ernaast zit, met scenario-analyse en break-evenbesparing.",
      title: "Een case verdedigen bij de investeringscommissie",
      pre: [
        {
          q: "Engineering vraagt geld voor een investering. Hun laatste vijf aanvragen leverden gemiddeld 65% van de beloofde besparing op. Ze zeggen: “Deze keer hebben we beter gerekend.” Wat doe je als controller?",
          options: [
            "Goedkeuren, als ze uitleggen hoe ze nu beter rekenen",
            "Afwijzen, tot een eerdere aanvraag alsnog zijn doel haalt",
            "Narekenen of het ook uitkomt als twee derde wordt gehaald",
            "35% bij de gevraagde investering optellen, als buffer",
          ],
          answer: "Narekenen of het ook uitkomt als twee derde wordt gehaald",
          why: "Een betere berekening is nog steeds hun eigen schatting. Wat vijf keer echt gebeurde, is het sterkste bewijs. Is de investering met twee derde van de besparing nog goed genoeg, dan durf je ja te zeggen. Een buffer op het bedrag helpt niet: niet de kosten vielen tegen, maar de besparing.",
        },
      ],
      parts: [
        {
          id: "board",
          title: "Wat de commissie vraagt",
          teach: [
            "Bij de commissie concurreert je case met andere om hetzelfde geld, onder gates en goedkeuringsgrenzen: beslismomenten waarop een grotere uitgave een hogere handtekening nodig heeft. Deze les gaat over de getallen achter je slide.\n\nDe commissie vraagt drie dingen: haalt de case het drempelrendement, wat gebeurt er als we ernaast zitten, en geloven we dit team? Bereid ze alle drie voor, niet alleen de eerste.",
          ],
          why: [
            "Een commissie vergelijkt cases voor hetzelfde geld, dus ze vraagt of de case de drempel haalt, wat er gebeurt als die ernaast zit en of het team geloofwaardig is. Een slide die alleen de eerste beantwoordt, laat de andere open.",
          ],
          simpler: [
            "Denk aan de ouderraad van een school die dit jaar geld te besteden heeft. Ouders met verschillende wensen vragen om hetzelfde geld, en de raad wil de getallen zien, de risico’s en of ze de aanvragers kan vertrouwen.",
          ],
          ask: [
            "r6",
          ],
        },
        {
          id: "scenarios",
          title: "Scenario’s en de break-evenbesparing",
          teach: [
            "Een gevoeligheidsanalyse verandert één aanname tegelijk. Een scenarioanalyse (scenario analysis) verandert er meerdere samen, zoals ze in een slecht of goed jaar zouden bewegen: een laag scenario met 20% minder volume, besparing op 70% en een half jaar vertraging; een hoog scenario de andere kant op.\n\nGeef ook de break-evenbesparing (break-even saving): de jaarlijkse besparing waarbij de NCW nul is, de investering gedeeld door de annuïteitsfactor. Voor €400.000 over 8 jaar tegen 8% is dat zo’n €69.600 per jaar.",
          ],
          why: [
            "In een slecht jaar gaan meerdere aannames vaak samen mis, dus een scenario beweegt ze tegelijk. De break-evenbesparing laat zien hoeveel van de belofte de case kan verliezen.",
          ],
          simpler: [
            "Denk aan een boer die plant voor een goed jaar en voor een slecht jaar. In een slecht jaar komen droogte en lage prijzen tegelijk, niet los van elkaar. De planning wordt dus getoetst aan het hele slechte beeld, plus de oogst die nodig is om quitte te spelen.",
          ],
          ask: [
            "r0",
            "r3",
          ],
        },
        {
          id: "bias",
          title: "Optimisme-bias en trackrecords",
          teach: [
            "Optimisme-bias (optimism bias) is de neiging baten te hoog en kosten en tijd te laag te schatten. Kahneman en Lovallo (1993) zagen de oorzaak in het binnenperspectief (inside view): redeneren vanuit je eigen plan. Bent Flyvbjerg pleitte voor reference class forecasting: vergelijk met hoe vergelijkbare projecten echt uitpakten.\n\nVoor een fabriek zijn de eigen eerdere cases de referentieklasse. Daarvoor is een investeringsevaluatie (post-investment review) nodig: 12 maanden na de start, zijn de besparingen er gekomen? In projectwerk heet dezelfde check een batenreview.",
          ],
          why: [
            "Mensen plannen van binnenuit en zien het beste pad. Vergelijken met hoe vergelijkbare eerdere cases afliepen, en achteraf nacontroleren, corrigeert dat optimisme.",
          ],
          simpler: [
            "Denk aan een bruiloftsbudget dat altijd wordt overschreden. Het plan gaat uit van de perfecte dag en vergeet wat eerdere bruiloften echt kostten. Kijken naar wat vergelijkbare bruiloften werkelijk kostten, geeft het eerlijkste bedrag.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "delay",
          title: "De prijs van wachten en faseren",
          teach: [
            "Wachten heeft ook een prijs: is de levensduur van een product vast, dan haalt een half jaar vertraging gewoon een half jaar besparing weg (de kosten van vertraging).\n\nFaseren verlaagt het risico: een pilotcel, een lease of een eerste fase koopt informatie voor de grote uitgave. Financiën noemt het recht om later te stoppen of uit te breiden een reële optie (real option); die heeft waarde, ook al rekenen weinig fabrieken die uit.",
          ],
          why: [
            "Als de levensduur van een product op een vaste datum eindigt, haalt elke maand vertraging een maand besparing weg. Faseren koopt informatie voor de grote uitgave, dus een misser is kleiner.",
          ],
          simpler: [
            "Denk aan een ijsverkoper met een vast seizoen. Later openen kost verkopen die nooit terugkomen, en met een klein karretje beginnen leert je over het publiek voordat je een grote bus koopt.",
          ],
          ask: [
            "r1",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: de commissiepagina",
          teach: [
            "Wat je ziet: een slide met de terugverdientijd, één NCW en een team dat elk getal verdedigt. Wat beter werkt: het basisscenario, een laag scenario, de break-evenbesparing en het trackrecord op één pagina.\n\nDeskundigen verschillen: sommige commissies verhogen gewoon de drempel voor elke case om optimisme af te dekken; andere willen eerlijke scenario’s en investeringsevaluaties. Scherpe vraag om te stellen voordat de commissie het doet: “Hoe deden onze laatste drie capexcases het tegenover hun beloofde besparing?”",
          ],
          why: [
            "Eén NCW op een terugverdienslide verbergt de risico’s. Basisscenario, laag scenario, break-evenbesparing en trackrecord samen laten zien hoeveel ruimte de case heeft.",
          ],
          simpler: [
            "Denk aan een loodgieter die altijd belooft dat de klus voor de lunch klaar is. Het logboek van eerdere klussen laat zien dat ze meestal veel later klaar zijn, dus een eerlijk plan rekent op de echte tijden, niet op de gehoopte.",
          ],
          example: {
            kind: "faded",
            text: "Een aanhangwagenbouwer vraagt €400.000 voor een robotlascel: besparing €110.000 per jaar gedurende 8 jaar, discontovoet 8%, annuïteitsfactor 5,747, NCW in het basisscenario zo’n €232.000. De controller voegt twee feiten toe: de laatste twee automatiseringscases leverden 60% en 75% van hun beloofde besparing, en het aanhangwagenmodel waarvoor de cel bedoeld is, stopt over 8 jaar, wanneer de cel ook start.",
            ask: "Wat leg je de commissie voor: de break-evenbesparing, een laag scenario op 70% van de besparing, en wat nog meer?",
            reveal: "De break-evenbesparing is zo’n €69.600 per jaar, 63% van de beloofde €110.000. Het lage scenario op 70% van de besparing geeft een NCW van zo’n €42.500: nog positief, maar krap.\n\nHet trackrecord van 60% en 75% ligt precies rond break-even, dus dit is een echt risico, geen formaliteit. Zet basis, laag en break-even op één pagina, noem de twee eerdere cases open, en stel een investeringsevaluatie 12 maanden na de start voor. Omdat het model op een vaste datum stopt, kost elke maand vertraging ook zo’n €9.200 besparing.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Onze break-even ligt op drieënzestig procent en onze laatste twee cases kwamen uit op zestig en vijfenzeventig. Laten we dat laten zien voordat financiën het doet.”",
      recall: [
        {
          q: "Een machine kost € 575.000 en gaat 8 jaar mee. Geld van later telt minder mee: € 1 per jaar, 8 jaar lang, is vandaag samen € 5,75 waard. Hoe vind je de besparing per jaar waarbij het bedrijf quitte speelt?",
          options: [
            "€ 575.000 gedeeld door 5,75",
            "€ 575.000 gedeeld door 8 jaar",
            "€ 575.000 maal 5,75",
            "€ 575.000 min de restwaarde, gedeeld door 8",
          ],
          answer: "€ 575.000 gedeeld door 5,75",
          why: "Elke € 1 besparing per jaar is vandaag € 5,75 waard, dus je hebt er 100.000 nodig: € 100.000 per jaar. Delen door 8 geeft een te lage grens, omdat je dan doet alsof later geld evenveel waard is als nu.",
        },
        {
          q: "Een productiecel wordt gebouwd voor een product dat op een vaste datum stopt. De cel levert elk jaar een besparing op. Door vertraging start hij een half jaar later. Wat doet dat met de totale besparing?",
          options: [
            "De besparing schuift een half jaar op, maar blijft even groot",
            "De besparing daalt met wat de bouw extra kost",
            "De besparing stijgt iets, want de uitgave komt ook later",
            "De besparing wordt kleiner, want een half jaar valt weg",
          ],
          answer: "De besparing wordt kleiner, want een half jaar valt weg",
          why: "Het product stopt op dezelfde datum, dus de cel draait een half jaar korter. Kon het product een half jaar langer doorlopen, dan schoof de besparing wel gewoon op. Later uitgeven scheelt wat rente, en een duurdere bouw komt er nog bij, maar dat is iets anders dan de besparing.",
        },
        {
          q: "Een directie keurt elk jaar tientallen investeringen goed. Ze wil weten hoe zwaar ze de beloftes in nieuwe aanvragen kan laten wegen. Waar moet een evaluatie, een jaar na de start van een machine, dan vooral naar kijken?",
          options: [
            "Of de machine haalt wat de leverancier in de folder beloofde",
            "Of er nog extra geld nodig is om het project af te ronden",
            "Of de besparing uit de aanvraag er echt is gekomen",
            "Of de directie de aanvraag volgens de regels goedkeurde",
          ],
          answer: "Of de besparing uit de aanvraag er echt is gekomen",
          why: "Leverden vorige plannen steeds twee derde van de beloofde besparing, dan weet de directie hoe ze een nieuwe belofte moet lezen. Een machine kan precies doen wat in de folder staat en toch niets besparen, bijvoorbeeld omdat er te weinig werk voor is. Die controle hoort bij de oplevering.",
        },
        {
          q: "Een plan voor een nieuwe machine ziet er goed uit. De controller rekent door wat er gebeurt in een slecht jaar: minder verkoop, minder besparing én een te late start, allemaal tegelijk. Hoe heet dat?",
          options: [
            "Een scenarioanalyse: meer aannames samen veranderen",
            "Een gevoeligheidsanalyse: één aanname per keer veranderen",
            "Een investeringsevaluatie: kijken hoe een eerder plan uitpakte",
            "Een break-evenanalyse: zoeken bij welke besparing je quitte speelt",
          ],
          answer: "Een scenarioanalyse: meer aannames samen veranderen",
          why: "Tegenvallers komen vaak samen: in een slecht jaar daalt de verkoop en loopt ook de rest achter. Dan wil je weten of het plan dat overleeft. Verander je maar één ding, dan zie je welke aanname het zwaarst telt, maar niet hoe erg een slecht jaar wordt.",
        },
        {
          q: "Een bedrijf twijfelt over een groot plan en wil meer weten voordat het veel geld uitgeeft. Welke stappen helpen daarbij? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De drempel voor het hele pakket verhogen",
            "Het volledige plan in één keer goedkeuren",
            "Eerst één cel als pilot",
            "Een opzegbare lease in plaats van kopen",
            "De case opnieuw indienen met een langere levensduur",
            "Een eerste fase van een groter plan",
          ],
          answers: [
            "Eerst één cel als pilot",
            "Een opzegbare lease in plaats van kopen",
            "Een eerste fase van een groter plan",
          ],
          why: "Een pilotcel, een lease en een eerste fase laten je leren voordat je je vastlegt. Een hogere drempel, goedkeuring in één keer of een langere levensduur voegen geen informatie toe.",
        },
        {
          q: "Een directie beslist over een grote investering. Wat betekent elke term die daarbij valt?",
          kind: "match",
          pairs: [
            [
              "Optimisme-bias",
              "Baten te hoog en kosten en tijd te laag schatten",
            ],
            [
              "Reference class forecasting",
              "Vergelijken met hoe vergelijkbare eerdere projecten uitpakten",
            ],
            [
              "Reële optie",
              "Het recht om later te stoppen of uit te breiden",
            ],
          ],
          why: "Mensen zien hun eigen plan te rooskleurig. Kijk je naar wat vergelijkbare projecten echt kostten, dan corrigeer je dat. En een plan dat je later mag stoppen of uitbreiden, is meer waard dan een plan waar je aan vastzit.",
        },
        {
          q: "Je vraagt de directie geld voor een machine. Het plan haalt het vereiste rendement. Je vorige twee plannen brachten 60 en 75 procent van de beloofde besparing op. Op welke vraag bereid je je het eerst voor?",
          options: [
            "“Loont het ook als we een jaar later beginnen?”",
            "“Loont het ook als de rente volgend jaar stijgt?”",
            "“Loont het ook als de besparing tegenvalt?”",
            "“Loont het ook als de machine duurder wordt?”",
          ],
          answer: "“Loont het ook als de besparing tegenvalt?”",
          why: "De directie kent je vorige plannen, dus ze twijfelt aan de besparing. Laat zien vanaf welke besparing het plan nog net uit kan, reken een slecht scenario door en noem de vorige uitkomsten zelf. Een hogere prijs of rente kan ook ter sprake komen, maar daar ging het de vorige keren niet mis.",
        },
      ],
      situation: {
        scene: "Je ondersteunt een plantmanager die volgende week een case van €2,4 miljoen voor een lakstraat aan de groepsdirectie presenteert. De slide toont één NCW en een terugverdientijd van 2,1 jaar. Vorig jaar wees de directie een case van deze fabriek af nadat de besparingen ter discussie stonden.",
        ask: "Wat help je de plantmanager voorbereiden?",
        model: "Eén pagina met het basisscenario, een laag scenario met minder volume, besparing op 70% en een half jaar vertraging, en de break-evenbesparing, zodat de directie ziet hoeveel ruimte er is. Dan het trackrecord: hoe deden de laatste cases van de fabriek het, en wat leerden we van de afgewezen case? En een voorstel voor een nacalculatie 12 maanden na de start, met de controller als eigenaar. Is het lage scenario krap, overweeg dan een gefaseerde start die eerst informatie koopt.",
        rubric: [
          "Bereidt basis, laag en break-even voor in plaats van één getal",
          "Gebruikt het trackrecord van de fabriek open",
          "Stelt een investeringsevaluatie voor en, zo nodig, faseren",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom een laag scenario en de break-evenbesparing een capexcase sterker maken, niet zwakker.",
      terms: [
        {
          term: "Scenarioanalyse",
          def: "Een case doorrekenen met meerdere aannames tegelijk anders, zoals in één slecht of goed jaar.",
        },
        {
          term: "Break-evenbesparing",
          def: "De jaarlijkse besparing waarbij de NCW precies nul is: investering gedeeld door de annuïteitsfactor.",
        },
        {
          term: "Optimisme-bias",
          def: "De neiging baten te hoog en kosten en tijd te laag te schatten.",
        },
        {
          term: "Reference class forecasting",
          def: "Een project schatten op basis van hoe vergelijkbare eerdere projecten echt uitpakten.",
        },
        {
          term: "Investeringsevaluatie",
          def: "Een check, vaak 12 maanden na de start, of een investering opleverde wat de case beloofde (post-investment review).",
        },
        {
          term: "Reële optie",
          def: "Het recht, niet de plicht, om een investering later uit te breiden, uit te stellen of te stoppen; dat heeft waarde.",
        },
      ],
    },
    {
      id: "eng.cost.inventory",
      gist: "Voorraad verlagen maakt één keer kasgeld vrij; de jaarlijkse besparing zit alleen in voorraadkosten die echt uit de boeken verdwijnen.",
      title: "Wat voorraad kost",
      pre: [
        {
          q: "Een fabriek heeft grondstof, onderhanden werk en gereed product op voorraad. Waar komt die voorraad in de boekhouding terug?",
          options: [
            "Als kosten in de winst-en-verliesrekening, in het jaar van inkoop",
            "Op de balans, als bezitting van het bedrijf",
            "Op de balans, als schuld aan de leveranciers",
            "Nergens, totdat de goederen aan klanten zijn verkocht",
          ],
          answer: "Op de balans, als bezitting van het bedrijf",
          why: "Voorraad is gekocht en betaald, en wordt dan aangehouden. Het blijft op de balans staan als bezitting tot het wordt gebruikt of verkocht.",
        },
      ],
      parts: [
        {
          id: "stock",
          title: "Voorraad is geld op de plank",
          teach: [
            "Voorraad is geld op de plank: grondstof, onderhanden werk (work in progress: producten die gestart maar nog niet af zijn) en gereed product. Het staat op de balans als bezitting, dus verlagen geeft geen lagere kosten: het maakt geld vrij.\n\nWerkkapitaal (working capital) is het geld dat vastzit in het draaien van het bedrijf: voorraad, plus wat klanten nog moeten betalen, min wat je leveranciers nog moet betalen. Controllers en banken houden het scherp in de gaten.",
          ],
          why: [
            "Voorraad is een bezitting op de balans, gekocht en al betaald. Verlagen zet het terug in kasgeld in plaats van een kostenpost te verlagen.",
          ],
          simpler: [
            "Denk aan een vriezer vol eten. Het eten in de laden is geld dat al is uitgegeven. Eet je een tijd uit de vriezer en koop je minder, dan blijft dat geld over voor iets anders, terwijl het eten zelf niet goedkoper werd.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "holding",
          title: "Wat voorraad per jaar kost",
          teach: [
            "Voorraadkosten (holding cost) zijn wat een stuk op voorraad per jaar kost: vastgezet geld, ruimte, handling, verzekering, schade en incourantheid (obsolescence), voorraad die onverkoopbaar wordt omdat een model of tekening verandert. Cijfers van 20 tot 30% van de voorraadwaarde per jaar worden vaak genoemd, maar vraag de controller om jullie eigen getal.\n\nHet grootste deel zijn meestal de vermogenskosten (cost of capital): het percentage van het bedrijf, zoals 8%, over het geld dat vastzit.",
          ],
          why: [
            "Voorraad aanhouden kost elk jaar geld: vastgezet geld, ruimte, handling, schade en incourantheid. De vermogenskosten zijn meestal het grootste deel, omdat het vastgezette geld rendement had kunnen opleveren.",
          ],
          simpler: [
            "Denk aan een opslagbox die je huurt voor oude meubels. Je betaalt huur, de bank kan beschadigd raken of uit de mode raken, en het geld dat je eraan uitgaf levert niets op. Spullen bewaren kost jaarlijks geld.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "effects",
          title: "Eenmalig geld en jaarlijkse besparing",
          teach: [
            "Voorraad verlagen heeft twee effecten, en controllers houden ze uit elkaar. Een eenmalige vrijval van kasgeld: de daling van de voorraadwaarde, één keer. En een jaarlijkse besparing op voorraadkosten, maar alleen op de delen die echt uit de boeken gaan, de harde besparingen: de vermogenskosten, een gehuurd overloopmagazijn dat je opzegt, minder afboekingen.\n\nVloerruimte die je toch al bezit, bespaart niks tenzij je die voor iets anders gebruikt; zulke zachte besparingen betalen pas als de capaciteit wordt gebruikt of geschrapt.",
          ],
          why: [
            "Een voorraadverlaging zet een bezitting eenmalig om in kasgeld, en bespaart jaarlijks alleen de voorraadkosten die echt stoppen. Lege ruimte die je bezit kost hetzelfde tot je die gebruikt.",
          ],
          simpler: [
            "Denk aan het verkopen van een oude piano. Je krijgt eenmalig geld in handen en je betaalt niet meer voor het jaarlijkse stemmen. De lege hoek van de kamer is nog geen geld, tot je die verhuurt.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "days",
          title: "Voorraaddagen en doorlooptijd",
          teach: [
            "Voorraaddagen (days of inventory) zeggen hoe lang de voorraad mee zou gaan: voorraadwaarde / kostprijs van de omzet (cost of goods sold) per dag. €2,0 miljoen voorraad bij €40.000 kostprijs van de omzet per dag is 50 dagen.\n\nVoorraad en doorlooptijd hangen samen via de wet van Little: het onderhanden werk is gelijk aan de output per dag maal de doorlooptijd. Minder onderhanden werk betekent dus een kortere doorlooptijd bij dezelfde output. Daarom verlagen Lean-projecten eerst de voorraad, en volgt het geld.",
          ],
          why: [
            "Voorraaddagen leggen voorraad naast het verkooptempo, dus dezelfde voorraad kan weinig of veel dagen betekenen. Minder onderhanden werk verkort ook de doorlooptijd bij dezelfde output.",
          ],
          simpler: [
            "Denk aan een stapel brandhout voor de winter. Hoeveel dagen die meegaat, hangt af van de grootte van de stapel en van hoeveel je per dag stookt. Meer stoken of minder hout maakt de tijd korter.",
          ],
          ask: [
            "r1",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: voorraaddoelen",
          teach: [
            "Wat je ziet: voorraaddoelen in dagen, een eindejaarsactie om te leveren en niet te kopen, en een lijst langzaamlopers (slow movers) waar niemand iets mee doet. Valkuilen: de volle 25% voorraadkosten als harde besparing tellen; vergeten dat incourante voorraad moet worden afgeboekt, en dat bij integrale kostprijsberekening, waar overhead in de voorraadwaarde zit, een grote voorraaddaling de winst eenmalig drukt.\n\nDeskundigen verschillen over het percentage voorraadkosten; gepubliceerde cijfers lopen ver uiteen. Scherpe vraag: “Welk deel van onze voorraadkosten zou echt uit de P&L verdwijnen als de voorraad halveerde?”",
          ],
          why: [
            "Doelen in dagen nodigen uit om voorraad aan het jaareinde weg te duwen, en een volledig percentage als bespaard tellen overdrijft de winst. Vragen welke kosten uit de P&L verdwijnen houdt de claim eerlijk.",
          ],
          simpler: [
            "Denk aan het opruimen van een zolder. De planken worden leeg, terwijl de stapel ongewenste spullen op de lijst blijft staan en de vrijgekomen ruimte nergens voor wordt gebruikt. Echte winst vraagt dat je weet waar de ruimte voor dient.",
          ],
          example: {
            kind: "worked",
            text: "Een fabriek van pomphuizen heeft €3,0 miljoen voorraad: grondstof €0,8 miljoen, onderhanden werk €1,4 miljoen, gereed product €0,8 miljoen. De kostprijs van de omzet is €18,25 miljoen per jaar, €50.000 per dag, dus 60 voorraaddagen.\n\nEen Lean-project halveert het onderhanden werk: €0,7 miljoen minder. Dat is een eenmalige vrijval van €700.000 kasgeld, en de voorraaddagen zakken naar 46.\n\nDe projectslide zegt “€175.000 per jaar bespaard” (25% voorraadkosten over €700.000). De controller telt alleen de vermogenskosten, 8% van €700.000, zo’n €56.000 per jaar, als jaarlijkse besparing. De vloerruimte is eigendom en staat nu leeg, dus die bespaart nog niks.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "Wat een controller zegt: “Zevenhonderdduizend kasgeld, één keer. Zesenvijftigduizend per jaar. Zet geen honderdvijfenzeventig op de slide.”",
      recall: [
        {
          q: "Een fabriek brengt haar voorraad terug van €1,2 miljoen naar €0,9 miljoen. Wat beschrijft het effect het best?",
          options: [
            "€300.000 minder kosten in de winst-en-verliesrekening, vanaf nu",
            "Een besparing van €300.000 in de winst, in de komende jaren",
            "Het kasgeld daalt met €300.000, want de voorraad was een bezitting",
            "€300.000 kasgeld komt eenmalig vrij, doordat voorraad weer geld wordt",
          ],
          answer: "€300.000 kasgeld komt eenmalig vrij, doordat voorraad weer geld wordt",
          why: "Je koopt een tijd minder in dan je gebruikt, en dat geld houd je over. Volgend jaar kun je dezelfde voorraad niet nog eens verkleinen, dus het komt één keer. Winst is het niet: je hebt bezit geruild voor geld.",
        },
        {
          q: "Een fabriek heeft voor € 1 miljoen op voorraad liggen, genoeg voor 50 dagen verkoop. Dan verkoopt ze twee keer zoveel, en de voorraad blijft € 1 miljoen. Voor hoeveel dagen is die voorraad nu genoeg?",
          options: [
            "Voor 25 dagen, want er gaat per dag twee keer zoveel uit",
            "Voor 100 dagen, want de verkoop is twee keer zo hoog",
            "Nog voor 50 dagen, want er ligt evenveel voorraad",
            "Voor 0 dagen, want bij zoveel verkoop raakt de voorraad op",
          ],
          answer: "Voor 25 dagen, want er gaat per dag twee keer zoveel uit",
          why: "Zelfde stapel, dubbel tempo, dus de helft van de tijd. Voorraaddagen zeggen daarom meer dan het bedrag: € 1 miljoen kan veel of weinig zijn. Je deelt de voorraad door wat er per dag tegen kostprijs uitgaat.",
        },
        {
          hint: 'Bedenk wat er met een onderdeel kan gebeuren terwijl het jaar na jaar op de plank ligt.',
          q: "Een onderdeel ligt lang op de plank. Dat laten liggen kost elk jaar geld: de voorraadkosten. Welke van deze kosten hoort daarbij?",
          options: [
            "De inkoopprijs die aan de leverancier voor het stuk is betaald",
            "Incourantheid, als het stuk onverkoopbaar wordt",
            "De lonen van de operators die het stuk maken",
            "De winstmarge op de verkoop van het stuk",
          ],
          answer: "Incourantheid, als het stuk onverkoopbaar wordt",
          why: "Vraag je af welke kosten er komen doordat het stuk blijft liggen. Dat is ruimte, geld dat vastzit, schade, en het risico dat niemand het nog wil. De inkoopprijs en de lonen had je ook betaald als het meteen verkocht was.",
        },
        {
          q: "Een fabriek halveert haar voorraad. Bij welke van deze kosten gaat er daardoor het eerst echt minder geld de deur uit?",
          options: [
            "Vloerruimte in de eigen hal, die nu leeg staat",
            "De loonkosten van het magazijnpersoneel, dat nu minder voorraad hoeft te tellen",
            "De verzekeringspremie voor de voorraad, die voor de hele locatie vastligt",
            "De huur van een overloopmagazijn dat je opzegt",
          ],
          answer: "De huur van een overloopmagazijn dat je opzegt",
          why: "Zeg je de huur op, dan komt er een rekening minder. Lege ruimte in je eigen hal en minder telwerk zijn fijn, maar je betaalt hal en mensen evengoed. Die leveren pas iets op als je er iets anders mee doet.",
        },
        {
          q: "Een team heeft de voorraad verlaagd en rekent uit wat dat oplevert. Welke van deze dingen maken het bedrag te mooi? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Alle kosten van voorraad als besparing tellen, ook de huur die blijft",
            "Het geld dat één keer vrijkomt apart zetten van de besparing per jaar",
            "De lege plek in het eigen magazijn als besparing tellen",
            "De voorraad meten in dagen verkoop in plaats van in euro’s",
            "Vergeten dat onverkoopbare voorraad als verlies geboekt moet worden",
            "Nagaan welke kosten volgend jaar echt van de rekening verdwijnen",
          ],
          answers: [
            "Alle kosten van voorraad als besparing tellen, ook de huur die blijft",
            "De lege plek in het eigen magazijn als besparing tellen",
            "Vergeten dat onverkoopbare voorraad als verlies geboekt moet worden",
          ],
          why: "Een lege plek in je eigen gebouw levert pas iets op als je haar gebruikt of verhuurt. En oude voorraad die niemand koopt, is bij opruimen geen geld maar verlies. Tel dus alleen kosten die echt stoppen, en noem het vrijgekomen geld apart.",
        },
        {
          q: "Een controller wil dat de voorraad in de fabriek omlaag gaat. Wat betekenen de woorden die hij gebruikt?",
          kind: "match",
          pairs: [
            [
              "Werkkapitaal",
              "Voorraad plus wat klanten nog moeten betalen, min wat je leveranciers moet betalen",
            ],
            [
              "Voorraadkosten",
              "Wat een stuk op voorraad per jaar kost",
            ],
            [
              "Voorraaddagen",
              "Voorraadwaarde gedeeld door de kostprijs van de omzet per dag",
            ],
          ],
          why: "Alle drie zeggen iets anders over dezelfde stapel. Werkkapitaal: hoeveel geld zit er vast? Voorraadkosten: wat kost het om die stapel te laten liggen? Voorraaddagen: hoe lang kun je er nog uit verkopen als er niets bij komt?",
        },
      ],
      situation: {
        scene: "Je zit bij een maker van onderdelen voor landbouwmachines. Je team heeft de voorraad in een jaar verlaagd van €6 miljoen naar €4,5 miljoen. De operationeel directeur wil “€375.000 per jaar bespaard” rapporteren (25% voorraadkosten over €1,5 miljoen). De controller heeft het nog niet gezien.",
        ask: "Wat stel je voor om te rapporteren?",
        model: "Twee regels, uit elkaar gehouden. Eenmalig €1,5 miljoen vrij kasgeld, en dat is groot en echt. En een jaarlijkse besparing op voorraadkosten, maar alleen de delen die uit de boeken gaan: de vermogenskosten tegen het percentage van het bedrijf, zeg 8%, dus €120.000, plus magazijnhuur of afboekingen die echt stoppen. Laten we het percentage en de posten met de controller checken voordat het in het rapport komt.",
        rubric: [
          "Scheidt het eenmalig vrije kasgeld van de jaarlijkse besparing",
          "Telt alleen de voorraadkosten die echt uit de boeken gaan",
          "Checkt het percentage en de posten met de controller",
        ],
      },
      sayIt: "Leg een operationeel directeur in 60 seconden uit waarom minder voorraad geld vrijmaakt maar geen besparing is in de winst van dit jaar.",
      terms: [
        {
          term: "Onderhanden werk",
          def: "Work in progress: producten die gestart maar nog niet af zijn.",
        },
        {
          term: "Werkkapitaal",
          def: "Het geld dat vastzit in het draaien van het bedrijf: voorraad plus wat klanten nog moeten betalen, min wat je leveranciers nog moet betalen.",
        },
        {
          term: "Voorraadkosten",
          def: "Wat een stuk op voorraad per jaar kost: vastgezet geld, ruimte, verzekering en veroudering.",
        },
        {
          term: "Incourantheid",
          def: "Voorraad die onverkoopbaar of onbruikbaar wordt, bijvoorbeeld na een model- of tekeningwijziging.",
        },
        {
          term: "Vermogenskosten",
          def: "Wat het vastgezette geld het bedrijf per jaar kost, als percentage zoals 8%.",
        },
        {
          term: "Voorraaddagen",
          def: "Voorraadwaarde gedeeld door de kostprijs van de omzet per dag: hoeveel dagen de voorraad mee zou gaan.",
        },
      ],
    },
    {
      id: "eng.cost.waste",
      gist: "Prijs uitval en herbewerking tegen wat echt verloren gaat: variabele kosten bij vrije capaciteit, en herbewerkingstijd alleen als die overwerk of uitzendkrachten kost.",
      title: "Verspilling in euro’s",
      pre: [
        {
          q: "Een fabriek keurde dit jaar 1.000 bouten van € 0,05 af en twee kasten van € 400. Het team wil de meeste fouten het eerst aanpakken: de bouten. Wat zeg je?",
          options: [
            "“Goed, want duizend fouten kosten samen het meest.”",
            "“Begin bij de kasten, want daar gaat meer geld verloren.”",
            "“Goed, want aan bouten is snel iets te verbeteren.”",
            "“Pak ze allebei aan, want iedere fout telt even zwaar.”",
          ],
          answer: "“Begin bij de kasten, want daar gaat meer geld verloren.”",
          why: "Duizend bouten van 5 cent kosten € 50, twee kasten van € 400 kosten € 800. Wie alleen aantallen telt, werkt aan de bouten terwijl het geld bij de kasten weglekt. Snel resultaat is prettig, maar levert hier hooguit € 50 op. Maak zo’n lijst van groot naar klein, een pareto, dus ook in euro’s.",
        },
      ],
      parts: [
        {
          id: "quality",
          title: "Kwaliteitskosten: de klassieke indeling",
          teach: [
            "Kwaliteitskosten (cost of quality) zijn wat kwaliteit in totaal kost. De klassieke indeling, verbonden aan Feigenbaum en Juran: preventie (training, foutvrij maken) en keuringskosten (inspectie en testen), de kosten van goede kwaliteit; interne faalkosten (internal failure: uitval, herbewerking, sorteren voor verzending) en externe faalkosten (external failure: retouren, claims, garantie, extra vracht), samen de faalkosten (cost of poor quality).\n\nCijfers die vaak aan de American Society for Quality worden toegeschreven, noemen 15 tot 20% van de omzet bij sommige bedrijven; veel fabrieken zitten lager, maar weinig meten het volledig.",
          ],
          why: [
            "Kwaliteit kost aan twee kanten: wat je uitgeeft om fouten te voorkomen en te controleren, en wat fouten kosten als ze gebeuren. Het totaal zien laat zien waar een beetje uitgeven veel bespaart.",
          ],
          simpler: [
            "Denk aan de zorg voor je gebit. Poetsen en controles kosten jaarlijks wat, en voorkomen de grote rekeningen voor vullingen en spoedbezoeken. Kwaliteit kost dus vooraf en achteraf geld: wat je betaalt om problemen te voorkomen, en wat je betaalt als ze zich voordoen.",
          ],
          ask: [
            "r2",
            "r5",
          ],
        },
        {
          id: "scrap",
          title: "Uitval prijzen op wat verloren gaat",
          teach: [
            "Prijs uitval tegen de kosten die echt verloren zijn. Bij een stap met vrije capaciteit zijn dat de variabele kosten die er al in zitten: materiaal, energie, uitbesteed werk. De vaste kosten betaal je toch.\n\nUitval aan het eind van het proces draagt alles wat er al in zat, doordat de kostprijs stap voor stap opbouwt. Op de bottleneck kost uitval ook de throughput van het stuk dat in die tijd gemaakt had kunnen worden: die stap bepaalt de output, dus elke minuut die daar verloren gaat, is output kwijt.",
          ],
          why: [
            "Een afgekeurd stuk verliest wat er echt aan is uitgegeven, de variabele kosten die er al in zitten. Vaste kosten worden toch betaald, dus ze meetellen overdrijft het geldverlies.",
          ],
          simpler: [
            "Denk aan een drukkerij die uitnodigingen drukt met tikfouten. Het papier en de inkt zijn verloren, maar de huur van de drukkerij moet toch betaald worden. Komen de fouten pas aan het eind van het proces aan het licht, dan is ook al het eerdere werk verloren.",
          ],
          ask: [
            "r0",
            "r6",
          ],
        },
        {
          id: "rework",
          title: "Herbewerking: geld of capaciteit",
          teach: [
            "Herbewerking (rework) is een deel van het werk opnieuw doen om een stuk te repareren. Het kost het extra materiaal plus de tijd, maar tijd is alleen geld als die overwerk, uitzendkrachten of een extra ploeg veroorzaakt.\n\nOverwerk wordt betaald met een overwerktoeslag (overtime premium), een extra percentage op het uurloon dat in de cao staat; vraag het HR of de controller. Gebeurt de herbewerking in normale uren door mensen die anders zouden wachten, dan maakt stoppen capaciteit vrij, geen geld.",
          ],
          why: [
            "Herbewerkingstijd is alleen geld als die overwerk, uitzendkrachten of een extra ploeg veroorzaakt. Anders maakt stoppen capaciteit vrij, geen geld.",
          ],
          simpler: [
            "Denk aan het opnieuw schuren van een tafel na een mislukte vernislaag. De extra vernis is echt geld, maar je eigen uren zijn alleen geld als je anders hulp had ingehuurd of had moeten doorwerken.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "cashwaste",
          title: "Geld- en capaciteitsverspilling",
          teach: [
            "Loop de Lean-verspillingen door met dezelfde vraag: gaat er geld uit, of alleen tijd? Geldverspilling: materiaaluitval, energie, overwerk, spoedvracht, claims, magazijnhuur. Capaciteitsverspilling: wachten, lopen, zoeken, extra handling, het meeste interne transport.\n\nAllebei telt, maar op een besparingsslide horen ze op verschillende regels: geldverspilling als harde besparing, capaciteitsverspilling als zachte besparing die pas betaalt als de vrijgekomen tijd wordt gebruikt. Een pareto van verspilling in euro’s ziet er vaak heel anders uit dan een in stuks.",
          ],
          why: [
            "Sommige verspilling laat geld uitgaan, andere verspilling verspilt alleen tijd. Op een besparingsslide horen ze op andere regels, want alleen geldverspilling verandert een rekening.",
          ],
          simpler: [
            "Denk aan het licht laten branden en teruglopen voor je sleutels. Het licht zie je terug op de energierekening, terwijl het extra lopen alleen tijd kost. Elk van de twee is verspilling, maar alleen het licht verandert de rekening.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: uitvalrapporten",
          model: { id: 'eng.cost.waste.practice', after: 0 },
          teach: [
            "Wat je ziet: een uitvalrapport in stuks, een faalkostencijfer van “uitval × kostprijs”, en een overwerkbudget dat niemand aan herbewerking koppelt. Valkuilen: alle uitval tegen integrale kostprijs prijzen, zodat de besparing nooit in de boeken te vinden is; de bottleneck vergeten, zodat het grootste verlies gemist wordt.\n\nDeskundigen verschillen over of integrale kosten de “echte” kosten van verspilling tonen; controllers willen voor besparingen meestal variabele kosten. Scherpe vraag: “Welke factuur wordt kleiner als deze verspilling stopt?”",
          ],
          why: [
            "Een faalkostencijfer van uitval maal kostprijs is niet in de boeken terug te vinden. Vragen welke factuur kleiner wordt wijst naar de besparingen die echt bestaan.",
          ],
          simpler: [
            "Denk aan een stapel facturen op je bureau. Je wilt weten welke factuur kleiner wordt als je iets verandert, niet hoe groot de hele stapel eruitziet.",
          ],
          example: {
            kind: "worked",
            text: "Een aluminiumgieterij die onder druk giet (die casting: gesmolten aluminium in een stalen matrijs geperst) keurt bij de röntgencontrole 4% van 250.000 gietstukken per jaar af: 10.000 stuks. De integrale kostprijs is €12. De variabele kosten vóór de röntgen: aluminium €4,00 na de vergoeding voor het omsmelten van de uitval, energie €1,50, matrijsslijtage en lossingsmiddel €1,00, dus €6,50. De gietcel heeft capaciteit over.\n\nDe projectslide zegt dat uitval zo’n €120.000 per jaar kost, alle 10.000 tegen de kostprijs van €12. Het geldverlies is zo’n €65.000, de 10.000 gietstukken tegen €6,50: dat getal kan de controller in de boeken vinden.\n\nWas de cel de bottleneck, dan kostte elk afgekeurd gietstuk ook de gemiste throughput, en lag het bedrag hoger.",
          },
          ask: [
            "r3",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Uitval tegen kostprijs is een mooi groot getal. Uitval tegen variabele kosten is het getal dat financiën tekent.”",
      recall: [
        {
          q: "Een machine heeft tijd over. Een onderdeel kost € 8,50 aan materiaal en stroom, plus € 4 voor gebouw en machine. Het wordt verkocht voor € 20. Eén stuk wordt afgekeurd en opnieuw gemaakt. Wat kost dat?",
          options: [
            "€ 12,50, want dat is de hele kostprijs",
            "€ 20, want dat had de klant ervoor betaald",
            "€ 8,50, want de rest betaal je toch al",
            "€ 11,50, want dat houd je over aan één onderdeel",
          ],
          answer: "€ 8,50, want de rest betaal je toch al",
          why: "Er is tijd over, dus je maakt gewoon een nieuw stuk en de klant betaalt nog steeds. Alleen het materiaal en de stroom ben je echt kwijt. Gebouw en machine kosten evenveel, met of zonder afkeur. Heeft de machine geen tijd over, dan mis je ook een verkoop en wordt het veel duurder.",
        },
        {
          q: "Herwerk kost 6 uur per week, helemaal in overwerk, tegen een loon van €38 per uur. De engineer rekent het door tegen €38 per uur. Wat klopt er niet?",
          options: [
            "Niets: lonen worden toch betaald, dus het herwerk kost niets extra",
            "Het moet tegen de volledige kostprijs van de stuks, niet per uur",
            "Het moet onder €38 liggen, omdat herwerk eenvoudiger werk is",
            "Overwerkuren hebben een toeslag, dus elk uur kost meer dan €38",
          ],
          answer: "Overwerkuren hebben een toeslag, dus elk uur kost meer dan €38",
          why: "Omdat het herwerk in overwerk gebeurt, kost elk uur het loon plus de toeslag: bij 50% toeslag wordt €38 zo’n €57 per uur. Rekenen tegen €38 onderschat de kosten.",
        },
        {
          hint: 'Ga de vier langs: is dit geld om een fout te voorkomen, te vinden, of omdat hij er is? En wie merkt hem?',
          q: "Fouten kosten het meest als het product al de deur uit is. Die kosten heten externe faalkosten. Welke hiervan hoort daarbij?",
          options: [
            "Pompen die bij de klant lekken, ruil je gratis om",
            "Pompen voor een vaste klant kijk je extra goed na",
            "Een pomp die op je eigen test lekt, wordt hersteld",
            "Operators leren waar klanten vaak over klagen",
          ],
          answer: "Pompen die bij de klant lekken, ruil je gratis om",
          why: "De pompen waren al weg. Dan betaal je ook vervoer, onderzoek en verloren vertrouwen. Een pomp die op jullie eigen test lekt, is goedkoper: dat zijn interne faalkosten. Extra nakijken hoort bij de kosten van controle, en met een training voorkom je fouten.",
        },
        {
          q: "Herbewerking gebeurt in normale uren door operators die anders op materiaal zouden wachten. Welke geldbesparing levert stoppen met de herbewerking op?",
          options: [
            "Direct geen: het maakt capaciteit vrij, geen geld",
            "De uren maal het volle uurtarief van de lijn",
            "De uren maal het loon van de operators, per week",
            "Het halve loon, want de tijd is deels productief",
          ],
          answer: "Direct geen: het maakt capaciteit vrij, geen geld",
          why: "Het loon wordt hoe dan ook betaald. Het wordt geld als de vrije tijd overwerk of uitzendkrachten vervangt, of extra verkochte output maakt.",
        },
        {
          q: "Lean noemt veel dingen verspilling. Bij welke hiervan gaat er ook echt geld de deur uit? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Spoedvracht om een leverdatum te halen",
            "Overwerk om bij te komen",
            "Wachten op materiaal",
            "Lopen tussen werkplekken",
            "Afgekeurd materiaal",
            "Zoeken naar gereedschap",
          ],
          answers: [
            "Spoedvracht om een leverdatum te halen",
            "Overwerk om bij te komen",
            "Afgekeurd materiaal",
          ],
          why: "Spoedvracht, overwerk en afgekeurd materiaal laten geld uitgaan. Wachten, lopen en zoeken verspillen vooral tijd, en dat is capaciteit tot die wordt gebruikt of geschrapt.",
        },
        {
          q: "Een fabriek zet op een rij wat ze uitgeeft aan kwaliteit: fouten voorkomen, controleren en fouten herstellen. Welk voorbeeld hoort bij elke soort kosten?",
          kind: "match",
          pairs: [
            [
              "Preventie",
              "Training en foutvrij maken",
            ],
            [
              "Keuring",
              "Inspectie en testen",
            ],
            [
              "Interne faalkosten",
              "Uitval, herbewerking en sorteren voor verzending",
            ],
          ],
          why: "De eerste twee betaal je om fouten vóór te zijn of te vinden, de derde omdat het al misging. Intern betekent dat de klant er niets van merkt. Een euro meer voor training scheelt vaak meer dan een euro aan uitval.",
        },
        {
          q: "Eén machine bepaalt hoeveel de hele fabriek kan maken, en ze staat geen minuut stil. Daar wordt een stuk afgekeurd. Het materiaal en de stroom zijn weg. Wat kost deze afkeur nog meer?",
          options: [
            "Een deel van de huur, want die zat in de kostprijs",
            "Niets, want de machine draait daarna gewoon door",
            "De opbrengst van een goed stuk dat er nu niet komt",
            "Het loon van de operator, want dat betaal je nog een keer",
          ],
          answer: "De opbrengst van een goed stuk dat er nu niet komt",
          why: "De minuten aan het afgekeurde stuk haal je hier niet meer in. De fabriek verkoopt dus één stuk minder. Bij een machine die tijd overheeft maak je gewoon een nieuw stuk. De machine die alles bepaalt, heet de bottleneck.",
        },
      ],
      situation: {
        scene: "Je zit bij een fabriek van aluminium velgen. Het rapport van de kwaliteitsmanager zegt dat uitval vorig jaar €1,1 miljoen kostte, geprijsd tegen integrale kostprijs. Je Lean-project wil dat halveren, en de plantmanager heeft de groep al “€550.000” beloofd. De controller zegt dat dat geld niet in de boeken te vinden is.",
        ask: "Wat doe je?",
        model: "Prijs de uitval opnieuw, samen met de controller: de variabele kosten tot de stap waar een velg wordt afgekeurd, plus de gemiste throughput waar uitval de bottleneck raakt, plus het overwerk dat ze echt veroorzaakt. Dat geeft het geldbedrag, waarschijnlijk ruim onder €1,1 miljoen. Zet daarna het projectdoel in dat geld, en vertel het de plantmanager vroeg, met de reden, voordat de groep een getal hoort dat niet standhoudt.",
        rubric: [
          "Prijst uitval opnieuw tegen variabele kosten, met bottleneck- en overwerkeffecten",
          "Spreekt de methode af met de controller",
          "Corrigeert het beloofde getal vroeg en legt uit waarom",
        ],
      },
      sayIt: "Leg een kwaliteitsmanager in 60 seconden uit waarom uitval tegen integrale kostprijs een besparing oplevert die niemand kan vinden.",
      terms: [
        {
          term: "Kwaliteitskosten",
          def: "Wat kwaliteit in totaal kost: preventie en keuring (de kosten van goede kwaliteit) plus interne en externe faalkosten.",
        },
        {
          term: "Faalkosten",
          def: "Het faaldeel van de kwaliteitskosten: interne en externe faalkosten, zoals uitval, herbewerking, claims en garantie.",
        },
        {
          term: "Interne faalkosten",
          def: "Faalkosten die vóór levering ontstaan: uitval, herbewerking en sorteren.",
        },
        {
          term: "Externe faalkosten",
          def: "Faalkosten die na levering ontstaan: retouren, claims, garantie en extra vracht.",
        },
        {
          term: "Herbewerking",
          def: "Een deel van het werk opnieuw doen om een fout stuk te repareren.",
        },
        {
          term: "Overwerktoeslag",
          def: "Het extra percentage op het uurloon voor overwerk, vastgelegd in de cao.",
        },
      ],
    },
    {
      id: "eng.cost.vsc",
      gist: "Meer maken dan je verkoopt laat de winst beter lijken, omdat overhead in voorraad gaat; waardestroomkosten delen de kosten door de verzonden eenheden.",
      title: "Waardestroomkosten en de absorptieval",
      pre: [
        {
          q: "Een fabriek plant vooraf wat een product gaat kosten: € 20. Achteraf was het € 23. Hoe zoekt de controller uit waar die € 3 vandaan komt?",
          options: [
            "Hij splitst het verschil: duurder ingekocht, meer verbruikt of minder gemaakt",
            "Hij stelt de algemene kosten opnieuw vast en telt ze bij de € 20 op",
            "Hij kijkt hoeveel stuks het team per week heeft verzonden en te laat was",
            "Hij kijkt hoeveel de machines dit jaar minder waard zijn geworden",
          ],
          answer: "Hij splitst het verschil: duurder ingekocht, meer verbruikt of minder gemaakt",
          why: "Elk deel heeft een andere oorzaak en een andere eigenaar. Dure plaat is een vraag voor inkoop, extra verbruik voor de vloer, en bij minder stuks draagt elk stuk meer huur. Die delen heten afwijkingen, en de € 20 de standaardkostprijs.",
        },
      ],
      parts: [
        {
          id: "abs",
          title: "Standaardkosten en overheadabsorptie",
          teach: [
            "De meeste fabrieken werken met standaardkostprijzen (standard costing): elk product heeft een standaardkostprijs (standaard materiaal, standaarduren × tarief, overhead), en afwijkingen verklaren het verschil met de werkelijke kosten. Voor de jaarrekening gaat vaste productieoverhead in de voorraadwaarde, op basis van de normale bezetting: IFRS eist het (IAS 2), en ook onder de Nederlandse regels rekenen fabrieken het meestal zo. Dat is overheadabsorptie (overhead absorption).\n\nBrian Maskell en Bruce Baggaley (Practical Lean Accounting) vinden dat dit de verkeerde dingen beloont: grote series, hoge bezetting en voorraad.",
          ],
          why: [
            "Vaste overhead gaat in de voorraadwaarde, dus overhead van de periode staat met de goederen op de plank tot ze verkocht zijn. De winst hangt dan af van hoeveel je produceert, niet alleen van hoeveel je verkoopt.",
          ],
          simpler: [
            "Denk aan een voorraadkast met potten zelfgemaakte jam. Het gas om de jam te koken wordt in de prijs van elke pot gerekend, dus potten op de plank nemen een stuk van de gasrekening mee. Hoe meer potten onverkocht blijven staan, hoe meer van die rekening nog niet in de kosten van dit jaar zit.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "why",
          title: "Waarom winst de voorraad volgt",
          teach: [
            "Waarom? Maak meer dan je verkoopt, en een deel van de overhead van dit jaar staat in voorraad op de balans: de winst ziet er beter uit. Verlaag de voorraad, en overhead uit eerdere perioden stroomt de P&L van dit jaar in: de winst zakt één keer, terwijl het kasgeld verbetert.\n\nDe klassieke kostprijscalculatie toont het verschil tussen werkelijke en normale bezetting als bezettingsresultaat (volume variance): het verschil tussen werkelijk en normaal productievolume, maal de vaste kosten per stuk. Maak je minder dan normaal, dan is het negatief.",
          ],
          why: [
            "Overhead die voorraad meedraagt komt eruit als de voorraad wordt verkocht, dus gerapporteerde winst volgt voorraadveranderingen. Daardoor ziet voorraad afbouwen er slecht uit, terwijl het kasgeld verbetert.",
          ],
          simpler: [
            "Denk aan een meubelmaker die dit jaar meer stoelen maakt dan er worden verkocht. Een deel van de werkplaatshuur zit in de waarde van elke stoel in het magazijn, dus die huur telt pas als kosten mee in het jaar waarin de stoel wordt verkocht. Dit jaar ziet de winst er mooi uit, een later jaar krijgt de rekening.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "vsc",
          title: "Value stream costing",
          teach: [
            "Value stream costing behandelt een waardestroom, alle stappen voor een productfamilie van order tot verzending, als één kostenplaats. De kosten worden per week of maand verzameld: mensen, machines, materiaal, ruimte en de ondersteuners die erin werken, met zo min mogelijk toerekening.\n\nGemiddelde kosten per eenheid = kosten van de waardestroom / verzonden eenheden. Verzend meer met dezelfde kosten en ze dalen. Dat beloont flow, geen voorraad.",
          ],
          why: [
            "De eigen kosten van de waardestroom delen door de verzonden eenheden vraagt weinig toerekening, en het daalt als er meer wordt verzonden tegen dezelfde kosten. Dat beloont flow in plaats van voorraad.",
          ],
          simpler: [
            "Denk aan het budget voor een theaterproductie. Alles voor die voorstelling staat op hetzelfde blad: de acteurs, het podium, de lampen. De kosten per verkocht kaartje dalen als er meer mensen komen, bij dezelfde kosten.",
          ],
          ask: [
            "r1",
            "r4",
          ],
        },
        {
          id: "box",
          title: "De box score",
          model: { id: 'eng.cost.vsc.box', after: 0 },
          teach: [
            "De box score van Maskell toont een waardestroom elke week op één pagina: operationele maten (leverbetrouwbaarheid, doorlooptijd van dock tot dock, first-time-through), capaciteit (productieve, niet-productieve en beschikbare tijd) en financiële maten (omzet, materiaalkosten, conversiekosten, winst van de waardestroom).\n\nVrijgekomen capaciteit staat er als “beschikbaar”, met een plan ervoor, zodat een Lean-winst zichtbaar is zonder te doen alsof het al geld is.",
          ],
          why: [
            "Een pagina met flow, capaciteit en geld laat een team elke week een Lean-winst zien zonder te doen alsof de vrijgekomen capaciteit al geld is.",
          ],
          simpler: [
            "Denk aan het dashboard van een auto. Snelheid, brandstof en temperatuur staan naast elkaar, dus je leest de hele rit in een oogopslag af. Zo’n box score doet dat voor een waardestroom.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: de directie inlichten",
          teach: [
            "Value stream costing werkt het best als mensen en machines grotendeels één waardestroom bedienen; een gedeelde harderijoven vraagt een simpele sleutel. Controllers hebben standaardkostprijzen nog nodig om voorraad te waarderen, dus veel fabrieken draaien allebei.\n\nDeskundigen verschillen: time-driven ABC van Kaplan en value stream costing van Maskell beantwoorden verschillende vragen, productkosten tegenover flow. Scherpe vraag: “Als we de voorraad dit jaar halveren, wat doet dat met de gerapporteerde winst, en heeft iemand de directie ingelicht?”",
          ],
          why: [
            "Controllers hebben standaardkosten nodig om voorraad te waarderen, dus beide beelden lopen naast elkaar. De directie vroeg waarschuwen voorkomt een verrassing als de gerapporteerde winst na een goed Lean-project zakt.",
          ],
          simpler: [
            "Denk aan het waarderen van een wijnkelder. De flessen in het rek nemen een stuk van het onderhoud van de kelder mee in hun waarde, dus flessen verkopen schuift dat onderhoud naar de boeken van dit jaar. Waarschuw de eigenaar voordat de cijfers zakken.",
          ],
          example: {
            kind: "faded",
            text: "Een fabriek van afsluiters heeft €2,4 miljoen vaste productieoverhead per jaar en een normaal volume van 120.000 afsluiters, dus elke afsluiter neemt €20 overhead mee in de voorraadwaarde. Dit jaar verlaagt een Lean-project het gereed product en onderhanden werk met het equivalent van 15.000 afsluiters: de fabriek maakt er 105.000 en verkoopt er 120.000. Het kasgeld verbetert met de vrijgekomen voorraad, maar de plantmanager is verbaasd dat de gerapporteerde winst daalde.",
            ask: "Hoeveel overhead raakt de P&L van dit jaar bovenop wat er is uitgegeven, en wat zou een waardestroomblik laten zien?",
            reveal: "De kostprijs van de omzet draagt €2,4 miljoen overhead: 120.000 afsluiters × €20. Daarvan is €300.000 oude overhead uit voorraad; van de €2,4 miljoen van dit jaar ging maar €2,1 miljoen in de 105.000 afsluiters, en de overige €300.000 komt ten laste als negatief bezettingsresultaat.\n\nDe P&L draagt dus €2,7 miljoen tegenover €2,4 miljoen uitgegeven: €300.000 meer, precies de oude overhead uit voorraad. Bij de controller staat dit als bezettingsresultaat (hier gelijk, omdat de verkoop het normale volume is). De uitgaven stegen niet; de boekhouding schoof oude overhead naar dit jaar. Een waardestroom-P&L rekent de werkelijke kosten van dit jaar en toont het echte beeld: dezelfde kosten en verkoop, minder voorraad. Waarschuw de directie vóór de cijfers uitkomen, niet erna.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "Wat controllers zeggen: “Je voorraaddaling is echt geld. Ze haalt ook driehonderdduizend uit de winst van dit jaar. Laten we de directie nu inlichten.”",
      recall: [
        {
          q: "Een fabriek rekent €30 huur mee in elk stuk. Bij voorraad telt die €30 pas als kosten in het jaar van verkoop. Dit jaar maakt ze 4.000 stuks meer dan ze verkoopt. Wat gebeurt er met de winst?",
          options: [
            "Die lijkt hoger, want een deel van de huur schuift door naar later",
            "Die lijkt lager, want de extra stuks staan in de boeken als verlies",
            "Die blijft gelijk, want de huur is dit jaar niet veranderd",
            "Die lijkt lager, want de voorraad kost ruimte en werk",
          ],
          answer: "Die lijkt hoger, want een deel van de huur schuift door naar later",
          why: "Er zit 4.000 keer € 30, dus € 120.000 huur, in de voorraad in plaats van in de kosten van dit jaar. De winst ziet er beter uit, terwijl er geen euro extra binnenkwam. Zo rekenen heet integrale kostprijsberekening.",
        },
        {
          q: "Een productielijn kost € 180.000 per week en verstuurt 4.500 stuks: € 40 per stuk. Nu kunnen dezelfde mensen er 5.000 maken, maar klanten bestellen er nog steeds 4.500. Wat gebeurt er met de gemiddelde kosten per verstuurd stuk?",
          options: [
            "Ze dalen naar €36, want de lijn kan nu meer maken",
            "Ze stijgen, want de extra capaciteit kost ook geld",
            "Ze dalen, zolang de extra stuks op voorraad gaan",
            "Ze blijven €40, want er wordt niet meer verzonden",
          ],
          answer: "Ze blijven €40, want er wordt niet meer verzonden",
          why: "De gemiddelde kosten zijn de kosten van de lijn (de waardestroom) gedeeld door de verzonden stuks. Beide blijven gelijk, dus het blijft €40. Pas als er 5.000 worden verzonden, daalt het naar €36. Maken voor de voorraad helpt niet: die stuks zijn niet verzonden.",
        },
        {
          q: "In veel fabrieken telt een deel van de huur mee in de waarde van de voorraad. Die huur drukt de winst pas als de stuks worden verkocht. Waarom heeft een Lean-accountant daar kritiek op?",
          options: [
            "Het materiaal telt dan niet meer mee in de waarde van een stuk",
            "De huur mag volgens de regels niet in de voorraad worden meegeteld",
            "Wie meer maakt dan hij verkoopt, laat zo een hogere winst zien",
            "Wie meer op voorraad legt, ziet zijn winst dit jaar kleiner worden",
          ],
          answer: "Wie meer maakt dan hij verkoopt, laat zo een hogere winst zien",
          why: "Een manager die op winst wordt afgerekend, kan zijn cijfers dus mooier maken met stuks die niemand heeft besteld. Lean wil juist minder voorraad, omdat er geld in vastzit. De regels voor de jaarrekening schrijven deze methode overigens wel voor.",
        },
        {
          hint: 'Gaat er nu minder geld uit? En wordt er al iets gemaakt in die uren?',
          q: "Een team maakt elke week een box score: één blad met cijfers over levering, capaciteit en geld. Door sneller omstellen heeft een machine nu 20 uur per week over. Voor die uren is er nog geen werk. Hoe zet het team dat op het blad?",
          options: [
            "Als besparing bij het geld: 20 uur maal het uurtarief",
            "Als beschikbare tijd bij de capaciteit, met een plan erbij",
            "Als productieve tijd bij de capaciteit, want de machine kan draaien",
            "Als extra omzet bij het geld, want er kan meer gemaakt worden",
          ],
          answer: "Als beschikbare tijd bij de capaciteit, met een plan erbij",
          why: "Er gaat nog geen euro minder uit en er wordt nog niets extra verkocht, dus het hoort niet bij het geld. Productief is de tijd pas als de machine iets maakt. Laat het team de uren weg, dan ziet niemand dat er iets is verbeterd. Daarom staan ze als beschikbaar op het blad, met een plan om ze te gebruiken.",
        },
        {
          q: "Een fabriek wil per productfamilie simpel zien wat het werk kost. Ze volgt alle stappen van grondstof tot verzending als één geheel. Dat heet value stream costing. Wat hoort daarbij? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Voor elk artikel vooraf een geplande kostprijs uitrekenen",
            "Huur en andere vaste kosten meetellen in de waarde van de voorraad",
            "Bijhouden hoeveel de productie afwijkt van een normaal jaar",
            "Elke week de kosten van alle stappen samen optellen",
            "Zo weinig mogelijk kosten van buiten met een sleutel verdelen",
            "De kosten van de week delen door het aantal verzonden stuks",
          ],
          answers: [
            "Elke week de kosten van alle stappen samen optellen",
            "Zo weinig mogelijk kosten van buiten met een sleutel verdelen",
            "De kosten van de week delen door het aantal verzonden stuks",
          ],
          why: "De mensen en machines werken voor deze familie, dus hun kosten tel je gewoon op. Dat begrijpt iedereen op de vloer. Geplande kostprijzen en vaste kosten in de voorraad horen bij de klassieke methode, en die beloont voorraad maken.",
        },
        {
          q: "Een fabriek maakte vorige maand minder dan gepland. Een Lean-accountant legt de cijfers uit. Wat betekent elk woord dat hij gebruikt?",
          kind: "match",
          pairs: [
            [
              "Overheadabsorptie",
              "Een stukje huur en andere vaste kosten zit in de waarde van elk product op voorraad",
            ],
            [
              "Bezettingsresultaat",
              "De vaste kosten die overblijven omdat je minder maakte dan normaal",
            ],
            [
              "Box score",
              "Eén blad per week met cijfers over de vloer, de capaciteit en het geld",
            ],
          ],
          why: "De eerste twee horen bij elkaar: gaat er huur in elk stuk en maak je minder stuks dan gepland, dan blijft er huur over die nergens in zit. Dat gat is het bezettingsresultaat. De box score laat zien wat er op de vloer gebeurt, naast het geld.",
        },
      ],
      situation: {
        scene: "Je zit bij een maker van bureaustoelen. Je Lean-programma heeft de voorraad dit jaar met €2 miljoen verlaagd. De CFO, de financieel directeur, heeft net gewaarschuwd dat de gerapporteerde winst €450.000 onder budget uitkomt, “door jullie voorraadverlaging”. De plantmanager is woedend op je team.",
        ask: "Hoe leg je het uit, en wat stel je voor?",
        model: "De CFO heeft gelijk over de boeken: vaste overhead uit eerdere jaren zat in die voorraad en stroomt nu de P&L van dit jaar in. Het is een eenmalig boekeffect; de uitgaven stegen niet en het kasgeld verbeterde met €2 miljoen. Ik zou de controller vragen het als aparte regel te tonen, zodat de directie het operationele resultaat los van het absorptie-effect ziet, en een simpele waardestroom-P&L naast de standaardkostprijzen te beginnen.",
        rubric: [
          "Bevestigt het absorptie-effect in plaats van het te ontkennen",
          "Scheidt het eenmalige boekeffect van het kasgeld en het operationele resultaat",
          "Stelt een aparte regel en een waardestroomblik met de controller voor",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom voorraad verlagen de gerapporteerde winst van dit jaar kan drukken, en waarom dat geen reden is om te stoppen.",
      terms: [
        {
          term: "Standaardkostprijs",
          def: "De geplande kosten van een product: standaard materiaal, standaarduren × tarief, en overhead.",
        },
        {
          term: "Overheadabsorptie",
          def: "Vaste productieoverhead in de voorraadwaarde opnemen, zoals IFRS eist (IAS 2).",
        },
        {
          term: "Bezettingsresultaat",
          def: "Het verschil tussen werkelijk en normaal volume, maal de vaste kosten per stuk.",
        },
        {
          term: "Value stream costing",
          def: "Alle kosten van een waardestroom per periode verzamelen, met weinig toerekening, en delen door de verzonden eenheden.",
        },
        {
          term: "Box score",
          def: "Een wekelijks overzicht van een waardestroom op één pagina: operationele, capaciteits- en financiële maten.",
        },
      ],
    },
    {
      id: "eng.cost.savings",
      gist: "Vertaal een verbetering met een besparingsbrug naar de tarieven en volumes van de controller, en scheid het effect van prijs en volume.",
      title: "Besparingen die de controller tekent",
      pre: [
        {
          q: "Door jouw project is er minder overwerk nodig. Je wilt opschrijven hoeveel geld dat scheelt. Welk bedrag per uur gebruik je?",
          options: [
            "Je eigen schatting van wat een uur werk echt kost",
            "Het uurtarief van de controller, met de overwerktoeslag",
            "Het gemiddelde uurloon dat andere fabrieken betalen",
            "Het laagste uurloon dat in de fabriek wordt betaald",
          ],
          answer: "Het uurtarief van de controller, met de overwerktoeslag",
          why: "De controller bewaakt de cijfers van de fabriek en moet jouw bedrag kunnen terugvinden in zijn boeken. Met een eigen schatting praat je over het tarief in plaats van over de besparing. Een te laag bedrag klopt net zo min als een te hoog.",
        },
      ],
      parts: [
        {
          id: "bridge",
          title: "De besparingsbrug en de tarieven",
          teach: [
            "Besparingen zijn hard (geld verdwijnt uit de boeken) of zacht (vrijgekomen tijd), en een nulmeting en omrekenen naar een jaar maken er een jaarlijks nettogetal van. Deze les voegt het deel van de kostprijsdeskundige toe: een operationele verandering vertalen naar de eigen rekeningen, tarieven en volumes van de controller, zodat die kan tekenen.\n\nHet gereedschap is een besparingsbrug (savings bridge): KPI-verandering → fysieke verandering → kostenregel → tarief → euro’s. Elke schakel moet door een ander te controleren zijn.",
            "Voorbeeld van een besparingsbrug: uitval van 4% naar 2,5% van 280.000 gietstukken → 4.200 gietstukken minder afgekeurd → aluminium, energie en matrijsslijtage → €6,10 variabele kosten per stuk → €25.620 per jaar.\n\nGebruik de tarieven van de controller, niet die van jezelf: de standaardkostprijzen, de splitsing tussen vast en variabel en het uurloon met toeslagen, zoals de controller ze gebruikt. Ben je het niet eens met een tarief, zeg het dan, maar gebruik niet stilletjes een gunstiger.",
          ],
          why: [
            "Een besparing overtuigt pas als elke schakel van de KPI tot de euro’s door een ander te controleren is. De brug maakt de keten zichtbaar, dus niets hoeft op vertrouwen.",
            "De boekhouding gebruikt de tarieven en splitsingen van de controller, dus een besparing in andere tarieven is er niet in terug te vinden. Een stilletjes gebruikt gunstiger tarief maakt de hele claim verdacht.",
          ],
          simpler: [
            "Denk aan een estafette waarbij lopers het stokje doorgeven. Een besparing telt pas als het stokje schoon langs alle lopers gaat, van de verandering op de werkvloer tot de euro’s in de boeken.",
            "Denk aan geld wisselen in het buitenland. Je moet de koers van de bank van die dag gebruiken, niet de koers waarop je hoopte, anders klopt het overzicht niet.",
          ],
          ask: [
            "r5",
          ],
        },
        {
          id: "price",
          title: "Scheid je effect van prijs",
          teach: [
            "Scheid je effect van prijs en volume. Werkelijke kosten bewegen om veel redenen: meer orders, een hogere energieprijs, een goedkoper staalcontract. Meet de besparing als de verandering van het tarief maal het werkelijke volume maal de huidige prijs.\n\nEen daling van de materiaalprijs is een prijsverschil (price variance) dat bij inkoop hoort; een volumestijging hoort bij verkoop. Ze claimen maakt het hele besparingsregister (savings register) verdacht: de lijst met besparingen van alle projecten die financiën bijhoudt.",
          ],
          why: [
            "Kosten bewegen om veel redenen, dus alleen het deel dat door je verandering komt telt. De tariefverandering waarderen tegen werkelijk volume en de prijs van nu laat prijs- en volume-effecten aan inkoop en verkoop.",
          ],
          simpler: [
            "Denk aan een bakker die een zuinigere oven koopt, terwijl de bloemprijs in dezelfde maand daalt. De totale rekening wordt lager, maar alleen een deel komt door de oven. Alleen dat deel telt als jouw besparing.",
          ],
          ask: [
            "r0",
            "r2",
          ],
        },
        {
          id: "proof",
          title: "Bewijs: de budgetverlaging",
          model: { id: 'eng.cost.savings.proof', after: 0 },
          teach: [
            "Het sterkste bewijs is een budgetverlaging (budget take-down): de controller verlaagt het budget van volgend jaar voor die kostenregel, of het aantal fte, met de besparing, en de plantmanager tekent. Een besparing die niemand uit het budget wil halen, wordt niet geloofd.\n\nHou voorraad buiten de P&L-besparingen: vrijgekomen kasgeld hoort in het werkkapitaalrapport. En let op dubbeltelling (double counting): twee projecten die hetzelfde overwerk of dezelfde uitval claimen.",
          ],
          why: [
            "Een besparing die uit het budget wordt gehaald komt terug in de cijfers waarop de fabriek wordt afgerekend. Voorraadkasgeld of gedeeld overwerk dubbel tellen blaast het totaal alleen op.",
          ],
          simpler: [
            "Denk aan een collega die zegt te gaan besparen op reiskosten. Dat wordt pas geloofd als de maandelijkse reisvergoeding echt wordt verlaagd. Een mooi plan op papier overtuigt niemand.",
          ],
          ask: [
            "r1",
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In de praktijk: het besparingsregister",
          teach: [
            "Wat je ziet: een besparingsregister met een status per regel, zoals idee, gevalideerd door financiën, in het budget, gerealiseerd, en elk kwartaal een check.\n\nDeskundigen verschillen over of besparingen tellen tegenover de werkelijke cijfers van vorig jaar of tegenover het budget; spreek het per bedrijf af en hou je eraan. Consultants houden van bruto getallen, controllers van netto, na de kosten om de besparing te halen. Scherpe vraag: “Welke rekening, welk tarief, welk volume, en haal je het uit het budget van volgend jaar?”",
          ],
          why: [
            "Een register met statussen laat zien hoe ver elke besparing van de boekhouding af staat. De nulmeting en het netto beeld vroeg afspreken voorkomt ruzie over wat telt.",
          ],
          simpler: [
            "Denk aan het scorebord van een wedstrijd waarop elk punt is gemarkeerd als gescoord, gecontroleerd door de scheidsrechter of alleen geclaimd. Alleen gecontroleerde punten tellen mee in de einduitslag.",
          ],
          example: {
            kind: "faded",
            text: "Terug bij de gieterij, een jaar later. De uitval zakte van 4% naar 2,5%. Intussen steeg het volume van 250.000 naar 280.000 gietstukken, en de aluminiumprijs daalde, zodat het aluminium per gietstuk zakte van €4,00 naar €3,60; energie en matrijsslijtage bleven €1,50 en €1,00. De plantmanager wil de daling van de totale uitvalkosten rapporteren; de inkoopmanager zegt dat een deel van elke daling het goedkopere aluminium is.",
            ask: "Welke besparing kan de controller tekenen, en hoe verhoudt die zich tot de daling van de totale uitvalkosten?",
            reveal: "Bij het werkelijke volume had het oude percentage 11.200 gietstukken afgekeurd; het nieuwe keurt er 7.000 af: 4.200 minder. Tegen de variabele kosten van nu, €6,10 per gietstuk (aluminium €3,60, energie €1,50, matrijsslijtage €1,00), is dat €25.620 per jaar.\n\nDe totale uitvalkosten daalden minder, van €65.000 naar €42.700, een daling van €22.300, omdat het volume groeide. Het goedkopere aluminium is het prijsverschil van inkoop; waarderen tegen de prijs van nu houdt het buiten jouw getal. De projectbesparing is dus €25.620. Zet de brug op één pagina en laat de controller elke schakel checken.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "Wat engineers zeggen: “Uitvalpercentage maal werkelijk volume maal de prijs van nu. Inkoop houdt de aluminiumprijs, verkoop houdt het volume, wij houden het percentage.”",
      recall: [
        {
          q: "Het energieverbruik zakte van 0,80 naar 0,65 kWh per stuk. Vorig jaar maakte de fabriek 500.000 stuks en betaalde ze €0,25 per kWh. Dit jaar zijn het 400.000 stuks en €0,20. Hoe reken je de jaarlijkse besparing uit?",
          options: [
            "0,15 kWh, maal het aantal en de stroomprijs van vorig jaar",
            "De energierekening van vorig jaar min die van dit jaar",
            "0,15 kWh, maal het gemiddelde aantal van de twee jaren",
            "0,15 kWh, maal de stuks en de prijs van dit jaar",
          ],
          answer: "0,15 kWh, maal de stuks en de prijs van dit jaar",
          why: "0,15 kWh per stuk, maal 400.000 stuks en €0,20, geeft zo’n €12.000 per jaar. Het verschil tussen de twee rekeningen is veel groter, maar dat komt ook doordat er minder is gemaakt en de stroom goedkoper werd.",
        },
        {
          q: "Project A meldt een besparing van €40.000 per jaar, waarvan €15.000 aan zaterdags overwerk dat is gestopt. Project B meldt €25.000, met datzelfde overwerk erin. Jij telt de besparingen van de fabriek op. Wat doe je met die €15.000?",
          options: [
            "Eén keer tellen, want de fabriek bespaart hem één keer",
            "Twee keer tellen, want beide projecten werkten eraan mee",
            "Niet tellen, want het is onduidelijk wie hem haalde",
            "Eén keer tellen, en de rest van project B schrappen",
          ],
          answer: "Eén keer tellen, want de fabriek bespaart hem één keer",
          why: "Er vervalt €15.000 op de loonrekening, niet €30.000. Dat beide projecten eraan meewerkten, maakt het bedrag niet groter. De rest van project B is wel echt en blijft staan. Wie de besparing op zijn naam krijgt, spreken de projecten samen af; voor het totaal maakt dat niet uit.",
        },
        {
          q: "Door jouw project worden er minder stuks afgekeurd, dus gooi je minder materiaal weg. Intussen wordt dat materiaal 8% goedkoper. Wat doe je met die prijsdaling in je besparing?",
          options: [
            "Tel het bij je besparing op, want de totale kosten daalden",
            "Laat het weg: het is een prijsverschil van inkoop",
            "Trek het voor de zekerheid van je besparing af",
            "Verdeel het tussen je project en inkoop",
          ],
          answer: "Laat het weg: het is een prijsverschil van inkoop",
          why: "Jouw project zorgt voor minder kilo’s, niet voor een lagere prijs per kilo. Reken de bespaarde kilo’s dus tegen de prijs van nu. Tel je de daling ook mee, dan staat ze twee keer in de boeken: bij jou en bij inkoop.",
        },
        {
          q: "Een project claimt een besparing op de kosten van de fabriek. Wat overtuigt een controller het meest dat zo’n besparing echt is?",
          options: [
            "Een gedetailleerde slide, getekend door het projectteam en de consultant",
            "Een besparing berekend met de beste week als jaarbedrag",
            "De plantmanager haalt de besparing uit het budget van volgend jaar",
            "Een benchmark die laat zien dat andere fabrieken hetzelfde haalden",
          ],
          answer: "De plantmanager haalt de besparing uit het budget van volgend jaar",
          why: "Wie zijn eigen budget verlaagt, komt volgend jaar geld tekort als de besparing niet echt is. Dat doe je dus alleen als je erin gelooft. Een handtekening op een slide kost niemand iets, en wat andere fabrieken haalden, bewijst niets over deze.",
        },
        {
          q: "Een projectleider schrijft op hoeveel geld zijn project per jaar bespaart. Welke van deze dingen maken dat bedrag te hoog? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Hij rekent met het uurtarief dat de controller ook gebruikt",
            "Hij telt mee dat het materiaal op de markt goedkoper werd",
            "Hij laat de fabrieksmanager het budget met dat bedrag verlagen",
            "Hij telt overwerk mee dat een ander project ook al claimt",
            "Hij telt geld uit verkochte voorraad mee alsof het elk jaar terugkomt",
            "Hij kijkt elk kwartaal of de besparing er nog steeds is",
          ],
          answers: [
            "Hij telt mee dat het materiaal op de markt goedkoper werd",
            "Hij telt overwerk mee dat een ander project ook al claimt",
            "Hij telt geld uit verkochte voorraad mee alsof het elk jaar terugkomt",
          ],
          why: "Een lagere marktprijs is niet zijn werk, en hetzelfde overwerk verdwijnt maar één keer. Minder voorraad geeft eenmalig geld, geen besparing per jaar. De andere drie maken het bedrag juist geloofwaardig.",
        },
        {
          q: "Een team heeft minder herwerk en wil weten wat dat in geld scheelt. Zet de stappen in de goede volgorde.",
          kind: "order",
          items: [
            "Vaststellen hoeveel procent van de stuks minder herwerk vraagt",
            "Dat percentage omrekenen naar uren herwerk per week",
            "Opzoeken op welke kostenregel die uren staan, zoals overwerk",
            "Voor die kostenregel het uurtarief van de controller opvragen",
            "De uren maal dat tarief doen, voor een heel jaar",
          ],
          why: "Een percentage kun je niet betalen, uren wel. Pas als je weet op welke regel ze staan, weet je welk tarief geldt: een uur overwerk kost meer dan een gewoon uur. Zo kan de controller elke stap natrekken.",
        },
      ],
      situation: {
        scene: "Je zit drie maanden in een Lean-programma bij een fabriek van vrachtwagenassen. De stuurgroep wil een besparingscijfer voor de groep. De spreadsheet van je team zegt €1,4 miljoen; de controller zegt dat zo’n €600.000 te tekenen is en de rest niet te vertrouwen.",
        ask: "Hoe kom je tot een getal dat beide kanten kunnen verdedigen?",
        model: "Ga regel voor regel met de controller zitten. Per besparing een besparingsbrug: welke KPI, welke fysieke verandering, welke kostenregel, het tarief van de controller en het werkelijke volume. Haal prijs- en volume-effecten eruit, dubbeltellingen en het voorraadgeld, dat naar het werkkapitaalrapport gaat. Wat hard overblijft, gaat als gevalideerd in het register; vrijgekomen capaciteit komt op een aparte regel met een plan. Vraag dan de plantmanager welke regels de plantmanager uit het budget van volgend jaar haalt.",
        rubric: [
          "Werkt regel voor regel met de controller, met de tarieven en werkelijke volumes van de controller",
          "Haalt prijs, volume, dubbeltellingen en voorraadgeld uit de P&L-besparingen",
          "Vraagt om een budgetverlaging op de gevalideerde regels",
        ],
      },
      sayIt: "Leg een projectteam in 60 seconden uit hoe een besparingsbrug een KPI-verbetering vertaalt naar een getal dat de controller tekent.",
      terms: [
        {
          term: "Besparingsbrug",
          def: "De keten van KPI-verandering naar fysieke verandering, kostenregel, tarief en euro’s, elke schakel te controleren.",
        },
        {
          term: "Prijsverschil",
          def: "Het deel van een kostenverandering dat door een prijsverandering komt, zoals goedkoper materiaal; dat hoort bij inkoop.",
        },
        {
          term: "Besparingsregister",
          def: "De lijst van financiën met de besparingen van alle projecten, elk met een status van idee tot gerealiseerd.",
        },
        {
          term: "Budgetverlaging",
          def: "Het budget van volgend jaar verlagen met een besparing, getekend door de manager die het budget heeft.",
        },
        {
          term: "Dubbeltelling",
          def: "Twee projecten die dezelfde besparing claimen.",
        },
      ],
    },
  ],
};

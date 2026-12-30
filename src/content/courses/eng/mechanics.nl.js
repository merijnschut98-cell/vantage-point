// eng.mechanics (NL): Materialen en sterkte, 4 onderwerpen × 4 niveaus: krachten, momenten en spanning; materiaalsterkte en beproeving; vermoeiing en breuk; warmtebehandeling en materiaalkeuze.
export default {
  lessons: [
    // Onderwerp: Krachten, momenten en spanning
    {
      id: 'eng.mechanics.forces',
      gist: 'Gewicht is massa × 9,81 m/s² en een moment is kracht × arm; dynamische en stootbelastingen kunnen een veelvoud van het statische gewicht zijn.',
      title: 'Kracht, gewicht en moment',
      pre: [
        {
          q: 'Een kist met een massa van 100 kg hangt stil aan een haak. Hoe groot is de kracht op de haak ongeveer?',
          options: [
            'Ongeveer 10.000 N',
            'Ongeveer 10 N',
            'Ongeveer 100 N (0,1 kN)',
            'Ongeveer 1.000 N (1 kN)',
          ],
          answer: 'Ongeveer 1.000 N (1 kN)',
          why: 'Gewicht = massa × 9,81 m/s²: 100 × 9,81 = 981 N, ongeveer 1 kN.',
        },
      ],
      parts: [
        {
          id: 'weight',
          title: 'Massa, gewicht en newton',
          teach: [
            'Kracht is duwen of trekken, en meet je in newton (N). Massa is hoeveel materiaal er is, in kilogram. Gewicht is de kracht die de zwaartekracht op een massa uitoefent: massa × 9,81 m/s². Een kist van 100 kg trekt dus met zo’n 981 N aan zijn haak; engineers ronden af naar “1 kN per 100 kg” (een kilonewton, kN, is 1.000 N).\n\nTekeningen en datasheets geven belastingen (loads), de krachten die een onderdeel moet dragen, in N of kN.',
          ],
          why: [
            'De aarde trekt aan elke kilogram met dezelfde kracht, zo’n 9,81 N. Dubbele massa geeft dus een dubbele trek. Gewicht is daarom een kracht die met de massa meegroeit, geen eigenschap van het materiaal.',
          ],
          simpler: [
            'Denk aan een boodschappentas. Wat erin zit, is de hoeveelheid spullen: de massa. Hoe hard de tas aan je hand trekt, is het gewicht. Op de maan zit er evenveel in, maar hij trekt veel minder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'moment',
          title: 'Moment: kracht maal arm',
          teach: [
            'Een moment is een draaiende kracht: kracht × arm, de afstand van het draaipunt tot waar de kracht aangrijpt. Bij motoren heet het meestal koppel. Met 200 N duwen aan een sleutel van 0,25 m geeft 50 Nm (newtonmeter).\n\nVerdubbel de arm en je hebt de helft van de kracht nodig voor hetzelfde moment. Bouten worden aangehaald op een voorgeschreven moment, motoren leveren koppel aan hun as, en een tandwielkast (gearbox) ruilt toerental in voor koppel: langzamer eruit, meer koppel.',
          ],
          why: [
            'Een hefboom vergroot je kracht. Aan het eind van een lange arm duw je minder hard voor hetzelfde draaieffect. Het draaieffect hangt dus af van hoe ver je van het draaipunt duwt, niet alleen van hoe hard.',
          ],
          simpler: [
            'Denk aan een deur. Duw je vlak bij de scharnieren, dan kost het veel kracht. Duw je aan de rand, bij de klink, dan gaat hij makkelijk open. Hoe verder van het draaipunt, hoe minder kracht je nodig hebt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'balance',
          title: 'Evenwicht: wat draagt elke steun?',
          teach: [
            'Een onderdeel dat niet beweegt, is in evenwicht: al zijn krachten en momenten heffen elkaar op. Met die simpele regel rekenen engineers uit wat elke steun, bout of lager (bearing) draagt.\n\nEen last precies in het midden van een balk op twee steunpunten zet de helft van zijn gewicht op elke steun. Schuif hem dicht naar één steun en die draagt bijna alles. Het totaal blijft gelijk; de verdeling verandert.',
          ],
          why: [
            'Beweegt iets niet, dan duwen en trekken alle krachten precies tegen elkaar in. Wat de last naar beneden duwt, moeten de steunen samen omhoog duwen. Hoe dat over de steunen verdeeld is, volgt uit waar de last ligt.',
          ],
          simpler: [
            'Denk aan een plank die je met een vriend draagt, met een zware emmer erop. Staat de emmer in het midden, dan voel je allebei hetzelfde. Staat hij vlak bij jou, dan voel jij bijna alles en je vriend bijna niets.',
          ],
          ask: ['r2'],
        },
        {
          id: 'kinds',
          title: 'Statisch, dynamisch en stoot',
          teach: [
            'Belastingen zijn er in soorten, en elke soort heeft een bekend voorbeeld. Een statische belasting is constant, zoals een tank op zijn poten. Een dynamische belasting verandert in de tijd, zoals een persslag of een trillende motor. Een stootbelasting (impact load) is een plotselinge klap: een vallende last, een noodstop.\n\nDynamische en stootbelastingen kunnen een veelvoud van het statische gewicht zijn. Ontwerpers vermenigvuldigen het gewicht met een dynamische factor, vaak tussen 1,1 en 2. Zegt iemand “het weegt maar 200 kg”, vraag dan hoe het belast wordt.',
          ],
          why: [
            'Een last die plotseling komt, krijgt geen tijd om rustig op te bouwen: het onderdeel moet hem in één keer opvangen. Een wisselende last duwt het onderdeel steeds opnieuw. Dezelfde massa kan zo veel harder belasten dan wanneer hij stilstaat.',
          ],
          simpler: [
            'Denk aan een rugzak. Sta je stil, dan drukt hij rustig op je schouders. Loop je, dan stuitert hij bij elke stap mee en voel je steeds extra trek. Spring je van een trede af, dan voel je een klap die veel groter is dan zijn gewicht.',
          ],
          pictures: [
            {
              id: 'eng.mechanics.forces.loads',
              alt: 'Tabel met drie soorten belasting en een voorbeeld van elk: statisch, dynamisch en stoot.',
            },
          ],
          ask: ['r3'],
        },
        {
          id: 'lift',
          title: 'Hijsmiddelen en de werklast',
          model: { id: 'eng.mechanics.forces.lift', after: 0 },
          teach: [
            'Hijsmiddelen zoals stroppen (slings), sluitingen (shackles: U-beugels met een bout) en takels hebben een werklast (WLL): de maximale last die ze bij normaal gebruik mogen heffen, op een label of ingeslagen in het onderdeel. De breuklast ligt een paar keer hoger, meestal 4 à 7 keer, maar die marge is niet voor jou.\n\nEen veelgemaakte fout: de hoek van de stroppen vergeten: met twee poten die 120° uit elkaar staan, draagt elke poot de volle last. Vraag op de vloer: waar zit het WLL-label, en wie heeft de hoek gecheckt?',
          ],
          why: [
            'Een schuine poot van een strop moet naast omhoog ook zijwaarts trekken. Hoe schuiner de poot staat, hoe harder hij moet trekken om de last te dragen. Daarom draagt elke poot meer dan zijn eigen deel van het gewicht.',
          ],
          simpler: [
            'Denk aan een hangmat tussen bomen. Hang je hem strak, dan trekken de touwen veel harder aan de bomen dan wanneer hij ver doorzakt. Stroppen die wijd uit elkaar staan, worden zo ook zwaarder belast dan de last zelf doet vermoeden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'motor',
          title: 'Een motor aan de muur',
          pictures: [
            {
              id: 'eng.mechanics.forces.moment',
              alt: 'Stroomschema van het voorbeeld: gewicht 490 N, moment bij de muur 196 Nm, en bij 0,8 m uit de muur 392 Nm.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Een motor van 50 kg hangt aan een wandconsole, met zijn zwaartepunt 0,4 m van de muur. Gewicht: 50 × 9,81 = 490 N. Het moment bij de muur: 490 N × 0,4 m = 196 Nm, en de bovenste bouten vangen dat op als trek.\n\nIn een nieuw ontwerp schuift de motor naar 0,8 m: het moment verdubbelt naar 392 Nm, met dezelfde motor. Omdat de motor trilt, rekent de engineer er ook nog een factor voor de dynamische belasting bovenop. Het gewicht veranderde niet; de arm en de manier van belasten wel.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is maar vijftig kilo, maar hij hangt tachtig centimeter uit de muur en hij trilt. Reken die bouten na.”',
      recall: [
        {
          q: 'Een datasheet geeft in kilonewton de maximale trekkracht die een bout van een beugel mag dragen. De takel die eraan moet hangen is gelabeld in kilogram, en een collega vergelijkt de twee getallen rechtstreeks. Wat klopt daar niet aan?',
          options: [
            'Een kilogramgetal is geen kracht: reken het eerst om naar newton',
            'Niets: kilogram en kilonewton zijn dezelfde eenheid, in twee maten',
            'Het label is al een gewicht, dus je moet het eerst door 9,81 delen',
            'Niets bij een takel in rust: krachten tellen pas mee zodra de last beweegt',
          ],
          answer: 'Een kilogramgetal is geen kracht: reken het eerst om naar newton',
          hint: 'Wat geeft de datasheet, en wat geeft het label?',
          why: 'Belastingen zijn krachten in N of kN; een label in kg geeft een massa, de hoeveelheid materiaal. Die wordt via de zwaartekracht een kracht (ongeveer 1 kN per 100 kg) voordat je hem naast een krachtwaarde kunt leggen. En 1 N? Ongeveer een appel van 100 gram in je hand. Toepasselijk fruit.',
        },
        {
          q: 'Een bout moet met 60 Nm worden aangedraaid. De monteur pakt een sleutel die twee keer zo lang is. Wat klopt?',
          options: [
            'Het moment op de bout wordt twee keer zo groot',
            'Hij heeft twee keer zoveel kracht nodig',
            'Er verandert niets, want het moment hangt niet van de sleutel af',
            'Hij haalt hetzelfde moment met ongeveer de helft van de kracht',
          ],
          answer: 'Hij haalt hetzelfde moment met ongeveer de helft van de kracht',
          why: 'Moment is kracht maal arm. Met een arm die twee keer zo lang is, is voor hetzelfde moment de helft van de kracht genoeg.',
        },
        {
          q: 'Een balk ligt op twee steunpunten. Een zware last ligt vlak bij het linker steunpunt. Wat gebeurt er met de krachten op de steunpunten?',
          options: [
            'Het linker steunpunt draagt bijna de hele last, het rechter bijna niets',
            'Beide steunpunten blijven de helft van de last dragen',
            'Het rechter steunpunt draagt het meest, want het is verder weg',
            'Samen dragen ze minder dan de last, want de balk draagt zelf mee',
          ],
          answer: 'Het linker steunpunt draagt bijna de hele last, het rechter bijna niets',
          why: 'Samen moeten de steunen de hele last dragen. Ligt de last vlak bij één steun, dan draagt die bijna alles; het totaal blijft gelijk.',
        },
        {
          q: 'Een pers slaat de hele dag één keer per seconde op een onderdeel. Wat voor belasting is dat voor het persframe?',
          options: ['Statisch', 'Dynamisch', 'Geen belasting', 'Een gewichtsbelasting'],
          answer: 'Dynamisch',
          why: 'Dynamisch betekent dat de last steeds verandert. Dat maakt uit: een last die een frame in rust makkelijk draagt, kan het na miljoenen slagen toch laten scheuren. Een machine die stilstaat, geeft een statische last.',
        },
        {
          q: 'Een ploeg hijst een machinedeel met een strop met twee poten. Welke vragen horen bij een goede controle vooraf? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat is de werklast (WLL) op het label?',
            'Hoeveel kWh gebruikt de takel per jaar?',
            'Welke hoek maken de twee poten met elkaar?',
            'Hoe oud is de verf op de haak?',
            'Wie heeft het label en de hoek gecontroleerd?',
            'Hoe zwaar is de last die eraan hangt?',
          ],
          answers: [
            'Wat is de werklast (WLL) op het label?',
            'Welke hoek maken de twee poten met elkaar?',
            'Wie heeft het label en de hoek gecontroleerd?',
            'Hoe zwaar is de last die eraan hangt?',
          ],
          why: 'De werklast op het label en de hoek van de poten bepalen wat de stroppen dragen, en iemand moet dat gecontroleerd hebben. Energiegebruik en verf zeggen niets over de draagkracht.',
        },
        {
          q: 'Een motor van een ventilator komt op een steun aan de muur. Hij trilt als hij draait. Je wilt weten of de bouten hem houden. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Bereken het gewicht van de motor',
            'Vermenigvuldig dat gewicht met de afstand tot de muur',
            'Tel bij die uitkomst iets extra’s op voor het trillen',
            'Vergelijk dat totaal met wat de bouten aankunnen',
          ],
          why: 'Een zware motor dicht bij de muur trekt minder hard aan de bouten dan een lichte ver weg, dus gewicht en afstand horen samen: dat is het moment. Trillen maakt de belasting af en toe hoger. Vergelijk je zonder die toeslag, dan lijkt de steun sterker dan hij is.',
        },
      ],
      practice: [
        {
          q: 'Op tekeningen en datasheets in een fabriek staan getallen met kg, N, Nm of kN erachter. Welke eenheid hoort bij wat je meet?',
          kind: 'match',
          pairs: [
            ['Massa: hoeveel materiaal er in een kist zit', 'Kilogram (kg)'],
            ['Gewicht: de kracht waarmee die kist naar beneden trekt', 'Newton (N)'],
            ['Moment: hoe hard je met een sleutel draait', 'Newtonmeter (Nm)'],
            ['Een grote kracht, geteld per duizend newton', 'Kilonewton (kN)'],
          ],
          why: 'Een kist van 10 kg heeft ook op de maan een massa van 10 kg, maar weegt daar minder: gewicht is de kracht waarmee hij naar beneden trekt. Een moment is kracht maal afstand, en daarom staan er twee letters in de eenheid.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabriek waar onderhoud een nieuwe elektrische takel van 400 kg aan een bestaande dakligger wil hangen, “want de oude was 300 kg en dat ging ook goed”.',
        ask: 'Wat vraag je voordat hij wordt opgehangen?',
        model: 'Voor welke belasting is de ligger ontworpen, en wie heeft dat nagerekend? De takel weegt 400 kg, maar wat gaat hij daarbovenop tillen, en hoe hard kan een last afremmen of slingeren: de dynamische belasting kan flink boven het statische gewicht liggen. Waar op de ligger hangt hij: bij een steunpunt of midden in de overspanning, de afstand tussen de steunpunten? En wat is de werklast (WLL) van ligger en takel? Iemand die daarvoor bevoegd is moet de berekening aftekenen.',
        rubric: [
          'Vraagt naar de toelaatbare belasting van de ligger en een berekening, niet naar een vergelijking met de oude takel',
          'Telt de gehesen last en dynamische effecten mee, niet alleen het gewicht van de takel',
          'Vraagt waar in de overspanning de last hangt',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden het verschil uit tussen massa, gewicht en moment.',
      terms: [
        {
          term: 'Newton',
          def: 'Eenheid van kracht (N); 100 kg weegt ongeveer 1.000 N, oftewel 1 kN.',
        },
        {
          term: 'Moment',
          def: 'Draaiende kracht: kracht × arm, in Nm. Bij motoren heet het koppel. Iets anders is het traagheidsmoment (second moment of area): dat is geen kracht maar een maat voor de vorm van een doorsnede.',
        },
        {
          term: 'Evenwicht',
          def: 'Alle krachten en momenten op een onderdeel dat niet beweegt heffen elkaar op; zo reken je uit wat elke steun draagt.',
        },
        {
          term: 'Statische belasting',
          def: 'Een belasting die constant blijft, zoals een tank op zijn poten.',
        },
        {
          term: 'Dynamische belasting',
          def: 'Een belasting die in de tijd verandert; kan een veelvoud van het statische gewicht zijn.',
        },
        {
          term: 'Werklast (WLL)',
          def: 'De maximale last die een hijsmiddel bij normaal gebruik mag dragen, aangegeven op het hijsmiddel.',
        },
      ],
    },
    {
      id: 'eng.mechanics.stress',
      gist: 'Spanning (F / A, in MPa) bepaalt of een onderdeel bezwijkt; stijfheid is iets anders dan sterkte, want sterker staal heeft bijna dezelfde E.',
      film: 'eng.mechanics.stress',
      title: 'Spanning, rek en stijfheid',
      pre: [
        {
          q: 'Twee staven met dezelfde diameter, één van staal en één van aluminium, dragen dezelfde trekkracht. Allebei blijven ze elastisch. Welke rekt het meest uit?',
          hint: 'Bij dezelfde maat en kracht is de spanning gelijk. Welke eigenschap van het materiaal bepaalt dan hoeveel het rekt?',
          options: [
            'De aluminium staaf',
            'De stalen staaf',
            'Allebei evenveel',
            'Geen van beide: geen rek',
          ],
          answer: 'De aluminium staaf',
          why: 'Aluminium is ongeveer een derde zo stijf als staal (E zo’n 70.000 tegen 210.000 MPa).',
        },
      ],
      parts: [
        {
          id: 'sigma',
          title: 'Spanning: kracht per oppervlak',
          teach: [
            'Spanning is kracht per oppervlak: σ = F / A. Het oppervlak is de doorsnede: het vlak dat je ziet als je het onderdeel recht doorzaagt. Spanning meet je in N/mm², en dat is hetzelfde als MPa (megapascal). Let op: hier gaat het om mechanische spanning, niet om elektrische (voltage). 10 kN trek op een staaf met een doorsnede van 100 mm² geeft 100 MPa.\n\nSpanning, niet kracht, bepaalt of een onderdeel bezwijkt: dezelfde kracht is onschuldig voor een dikke staaf en fataal voor een dunne.',
          ],
          why: [
            'Dezelfde kracht verdeelt zich over het oppervlak van de doorsnede. Is dat oppervlak klein, dan draagt elk stukje materiaal veel en bezwijkt het daar. Daarom beslist de kracht per oppervlak, en niet de kracht alleen.',
          ],
          simpler: [
            'Denk aan naaldhakken. Iemand op naaldhakken zakt door een zachte vloer, terwijl een olifant er met brede voeten niet doorheen zakt, hoewel de olifant veel zwaarder is. Dezelfde kracht op een klein vlak is voor het materiaal veel zwaarder dan verdeeld over een groot vlak.',
          ],
          ask: ['r0'],
        },
        {
          id: 'strain',
          title: 'Rek en het elastische gebied',
          teach: [
            'Rek is hoeveel een onderdeel uitrekt ten opzichte van zijn lengte: ε = ΔL / L, de lengteverandering gedeeld door de oorspronkelijke lengte. Een staaf van 1.000 mm die 0,5 mm langer wordt, heeft een rek van 0,0005.\n\nTot een grens gedragen metalen zich als een veer: trek harder en ze rekken verder uit, laat los en ze veren terug. Dat is het elastische gebied (elastic range).',
          ],
          why: [
            'Metaal bestaat uit atomen die door krachten aan elkaar vastzitten, als bolletjes met veertjes ertussen. Trek je een beetje, dan rekken de veertjes en trekken ze terug als je loslaat. Pas bij te veel gaan de atomen over elkaar schuiven.',
          ],
          simpler: [
            'Denk aan een elastiekje. Trek je er voorzichtig aan, dan veert het terug als je loslaat. Trek je veel te ver, dan blijft het slap of knapt het. Metaal doet hetzelfde, alleen heb je een veel grotere kracht nodig.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modulus',
          title: 'E: de stijfheid van het materiaal',
          teach: [
            'In het elastische gebied geldt: spanning = E × rek. E, de elasticiteitsmodulus, is de stijfheid van het materiaal zelf: zo’n 210.000 MPa (210 GPa) voor staal, 70.000 voor aluminium, 2.000 tot 3.000 voor veel kunststoffen.\n\nBij dezelfde spanning rekt aluminium dus drie keer zoveel uit als staal, en kunststof zo’n honderd keer zoveel. E verandert nauwelijks tussen staalsoorten: goedkoop en duur staal hebben bijna dezelfde E.',
          ],
          why: [
            'E hangt af van hoe stevig de atomen aan elkaar vastzitten: hoe stijver die binding, hoe minder je ze uit elkaar trekt. Staalsoorten zijn grotendeels ijzer, dus blijft E bijna gelijk, ook als het staal sterker wordt.',
          ],
          simpler: [
            'Denk aan een stalen draad en een rubberen draad van dezelfde dikte. Hang je er hetzelfde gewicht aan, dan rekt de rubberen draad veel verder uit. Het materiaal zelf is slapper. Dat zegt E: hoe stug het materiaal is, los van de vorm.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stiff',
          title: 'Stijfheid is niet sterkte',
          teach: [
            'Stijfheid en sterkte zijn twee verschillende dingen. Stijfheid is hoe weinig een onderdeel doorbuigt of uitrekt onder belasting; sterkte is hoeveel belasting het aankan voordat het blijvend vervormt of breekt.\n\nHogesterktestaal is veel sterker dan gewoon constructiestaal (mild steel), maar precies even stijf: dezelfde E. Buigt een frame te veel door, dan helpt een sterkere kwaliteit niet; meer materiaal of een betere vorm wel.',
          ],
          why: [
            'Stijfheid gaat over het elastische gebied: hoeveel een onderdeel meebuigt voordat er iets blijvends gebeurt. Sterkte gaat over de grens van dat gebied. Een sterkere kwaliteit schuift die grens op, maar niet de helling, en dus niet de stijfheid.',
          ],
          simpler: [
            'Denk aan een liniaal die over de rand van de tafel steekt. Hij breekt niet, maar buigt wel door onder een gummetje. Een liniaal van sterker materiaal buigt net zo ver door. Zet je hem op zijn kant, dan buigt hij nauwelijks.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'shape',
          title: 'Vorm telt net zo zwaar',
          teach: [
            'Vorm doet er net zoveel toe als materiaal. De buigstijfheid van een balk groeit met de hoogte tot de derde macht: een balk die twee keer zo hoog is, is acht keer zo stijf. Daarom zijn liggers I-vormig, en wint een buis het van een massieve staaf met hetzelfde gewicht.\n\nIn de praktijk zie je het als een frame dat schudt als de machine draait, of een meetklok (dial gauge) waarvan de naald beweegt als iemand op de tafel leunt. De scherpe vraag: gaat dit over breken, of over bewegen?',
          ],
          why: [
            'Bij buigen worden de buitenste lagen het meest uitgerekt of ingedrukt, de middelste nauwelijks. Materiaal ver van het midden doet dus het meeste werk. Daarom is een hoog profiel stijver dan een plat profiel met evenveel staal.',
          ],
          simpler: [
            'Denk aan een stapel papier. Als losse vellen buigen ze vrijwel zonder kracht. Lijm je ze tot een dikke stapel op elkaar, dan voelt hij stug. Dezelfde hoeveelheid materiaal, maar hoger: daar komt de stijfheid vandaan.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rod',
          title: 'De trekstang in staal en aluminium',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een stalen trekstang, een stang die alleen op trek wordt belast, van Ø20 mm (20 mm diameter) heeft een doorsnede van 314 mm². Hij draagt 31,4 kN: spanning = 31.400 / 314 = 100 MPa. Rek = 100 / 210.000 = 0,000476. Over zijn lengte van 2.000 mm is dat 0,95 mm uitrekking.\n\nDezelfde stang in aluminium: 100 / 70.000 × 2.000 = 2,86 mm. Allebei zitten ze ruim onder hun vloeigrens, de spanning waarbij ze blijvend zouden gaan verbuigen (uitgaande van constructiestaal en een constructieve aluminiumlegering als 6082), dus allebei zijn ze sterk genoeg.\n\nMaar als de stang een machine uitgelijnd moet houden, beweegt de aluminium versie drie keer zoveel. De vraag was nooit alleen “breekt hij?”, maar ook “hoeveel beweegt hij?”',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Sterkte is het probleem niet, stijfheid wel. Hogesterktestaal helpt niks; we hebben een hoger profiel nodig.”',
      recall: [
        {
          q: 'Een ronde staaf draagt een trekkracht. Hij is dik aan beide uiteinden en heeft in het midden een dunne gedraaide hals. Waar is de spanning het hoogst, en dus waar bezwijkt de staaf het eerst?',
          options: [
            'Bij de dikke uiteinden, want daar zit het meeste materiaal dat getrokken wordt',
            'Overal gelijk, want één kracht trekt door de hele staaf heen',
            'Bij de hals, want daar wordt de trek verdeeld over het minste materiaal',
            'Bij het uiteinde het dichtst bij de last, want daar komt de trek de staaf in',
          ],
          answer: 'Bij de hals, want daar wordt de trek verdeeld over het minste materiaal',
          hint: 'Volg de trek langs de staaf: wat verandert er van plek tot plek?',
          why: 'De kracht is overal in de staaf gelijk, maar spanning is kracht per oppervlak. De hals heeft de kleinste doorsnede, dus daar draagt elk stukje materiaal het meest.',
        },
        {
          q: 'Een machine trekt een stalen staaf een heel klein stukje langer. Als de machine loslaat, is de staaf weer net zo lang als eerst. Wat zegt dat over de spanning in de staaf?',
          options: [
            'De spanning bleef onder de vloeigrens van het staal',
            'De spanning kwam boven de vloeigrens, en het staal herstelde',
            'Er was geen spanning, want staal kan niet uitrekken',
            'De spanning bleef in de staaf zitten en maakte hem stijver',
          ],
          answer: 'De spanning bleef onder de vloeigrens van het staal',
          why: 'Tot de vloeigrens gedraagt staal zich als een veer: alles gaat terug. Daarboven verschuift het metaal inwendig, en dan blijft een deel van de verlenging zitten. Staal herstelt daar niet van.',
        },
        {
          q: 'Een stalen machineframe buigt onder belasting te veel door, maar er breekt niks. Wat helpt?',
          options: [
            'Overstappen op hogesterktestaal met dezelfde afmetingen',
            'Het profiel hoger maken of verstijvingen toevoegen',
            'Het frame op een lagere temperatuur bedrijven',
            'De framebouten een stuk harder aandraaien dan eerst',
          ],
          answer: 'Het profiel hoger maken of verstijvingen toevoegen',
          why: 'Doorbuigen gaat over stijfheid, en die is voor elke staalsoort ongeveer gelijk. Sterker staal breekt later, maar buigt net zo ver. Een hoger profiel helpt wel: dan ligt er materiaal ver van het midden, waar het de buiging het best tegenhoudt.',
        },
        {
          q: 'Een balk wordt twee keer zo hoog gemaakt, met dezelfde breedte en hetzelfde materiaal. Hoeveel stijver wordt hij daardoor bij buigen?',
          options: [
            'Hij wordt twee keer zo stijf',
            'Hij wordt vier keer zo stijf',
            'Hij wordt acht keer zo stijf',
            'Hij blijft even stijf, want de breedte telt',
          ],
          answer: 'Hij wordt acht keer zo stijf',
          why: 'De hoogte telt tot de derde macht: 2 × 2 × 2 = 8. Je voelt het aan een liniaal: plat buigt hij makkelijk, op zijn kant bijna niet. Twee keer zo breed maken geeft maar twee keer zoveel stijfheid.',
        },
        {
          q: 'Een beugel buigt te veel door. Een ontwerper zoekt een ander materiaal en kijkt in de tabel naar het getal E, de elasticiteitsmodulus. Welke uitspraken over E kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Staal heeft een hogere E dan aluminium',
            'Een sterkere staalsoort heeft een veel hogere E',
            'Kunststof heeft een veel lagere E dan staal, dus het rekt verder uit',
            'E zegt hoe stijf het materiaal zelf is',
            'E is de kracht waarbij een onderdeel breekt',
          ],
          answers: [
            'Staal heeft een hogere E dan aluminium',
            'Kunststof heeft een veel lagere E dan staal, dus het rekt verder uit',
            'E zegt hoe stijf het materiaal zelf is',
          ],
          why: 'E is de stijfheid van het materiaal: staal is stijver dan aluminium en veel stijver dan kunststof. E verandert nauwelijks tussen staalsoorten, en de draagkracht is een andere eigenschap.',
        },
        {
          q: 'Een stang houdt een machine precies recht. Iemand wil de stalen stang vervangen door een even dikke van aluminium. Sterk genoeg is die: dat is al nagerekend. Wat is de beste volgende vraag?',
          hint: 'De sterktecheck is al gehaald. Wat verandert er nog meer als staal aluminium wordt, en wat daarvan raakt deze machine?',
          kind: 'best',
          options: [
            'Of het aluminium wel sterk genoeg is voor deze belasting',
            'Of de stang nog dikker kan, zodat hij meer belasting aankan',
            'Hoeveel verder de stang uitrekt, nu aluminium slapper is',
            'Of aluminium na jaren van trillen eerder scheurt dan staal',
          ],
          answer: 'Hoeveel verder de stang uitrekt, nu aluminium slapper is',
          close: 'Of de stang nog dikker kan, zodat hij meer belasting aankan',
          why: 'De stang is er om de machine recht te houden. Aluminium rekt bij dezelfde kracht ongeveer drie keer zo ver uit, dus de machine kan scheef gaan staan. De vraag over scheuren is de beste zodra je weet dat de belasting de hele tijd wisselt; daar staat hier niets over.',
        },
      ],
      practice: [
        {
          q: 'Een engineer beoordeelt of een beugel het houdt en niet te ver meegeeft. Wat bedoelt hij met elk van deze vier woorden?',
          kind: 'match',
          pairs: [
            ['Sterkte', 'Hoeveel belasting een onderdeel aankan voordat het blijvend vervormt of breekt'],
            ['Stijfheid', 'Hoe weinig een onderdeel doorbuigt of uitrekt onder belasting'],
            ['Spanning', 'De kracht per oppervlak van de doorsnede'],
            ['Rek', 'De uitrekking ten opzichte van de oorspronkelijke lengte'],
          ],
          why: 'Een elastiek is slap maar niet per se zwak: sterkte en stijfheid zijn twee verschillende dingen. Spanning zegt hoe zwaar het materiaal het heeft, rek hoeveel het daardoor langer wordt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een machinebouwer. Om gewicht te besparen stelt een engineer voor een stalen console waar een camera aan hangt te vervangen door een aluminium console met precies dezelfde afmetingen. De lijn heeft al last van trillingen.',
        ask: 'Wat vraag je?',
        model: 'Aluminium is ongeveer een derde zo stijf als staal: met dezelfde afmetingen buigt en trilt de console ongeveer drie keer zoveel. Zit die console er voor de sterkte of voor de stijfheid? Voor een camera tellen stijfheid en trillingen het zwaarst. Kan de aluminium versie een hoger of kokervormig profiel krijgen om dezelfde stijfheid te halen, en scheelt het dan nog gewicht?',
        rubric: [
          'Weet dat aluminium ongeveer een derde zo stijf is als staal',
          'Scheidt de sterktevraag van de stijfheids- en trillingsvraag',
          'Stelt een andere vorm voor om de stijfheid terug te winnen en checkt de gewichtswinst opnieuw',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden het verschil uit tussen stijfheid en sterkte.',
      terms: [
        {
          term: 'Spanning',
          def: 'Mechanische spanning: kracht per oppervlak, in N/mm² of MPa.',
        },
        {
          term: 'Doorsnede',
          def: 'Het vlak dat je ziet als je een onderdeel recht doorzaagt; dat oppervlak draagt de belasting.',
        },
        {
          term: 'Rek',
          def: 'Uitrekking ten opzichte van de oorspronkelijke lengte: ΔL / L.',
        },
        {
          term: 'Elasticiteitsmodulus',
          def: 'E: de stijfheid van een materiaal, spanning gedeeld door rek in het elastische gebied; zo’n 210.000 MPa voor staal.',
        },
        {
          term: 'Stijfheid',
          def: 'Hoe weinig een onderdeel doorbuigt onder belasting; bepaald door de E van het materiaal en de vorm.',
        },
        {
          term: 'Sterkte',
          def: 'Hoeveel belasting een onderdeel aankan voordat het blijvend vervormt of breekt.',
        },
      ],
    },
    {
      id: 'eng.mechanics.bending',
      gist: 'Buigspanning is moment gedeeld door weerstandsmoment (M / W); bij een last op de punt groeit de doorbuiging met de lengte tot de derde.',
      title: 'Buiging en torsie in balken en assen',
      pre: [
        {
          q: 'Een platte stalen strip, 60 mm breed en 20 mm dik, buigt makkelijk als je hem op de platte kant belast, maar nauwelijks als je hem op zijn kant zet. Waarom?',
          options: [
            'Op zijn kant is de strip hoger in de lastrichting',
            'Op zijn kant is het staal harder omdat het zo gewalst is',
            'Op zijn kant verdeelt de last zich over meer steunpunten',
            'Het is dezelfde strip, hij voelt gewoon stijver',
          ],
          answer: 'Op zijn kant is de strip hoger in de lastrichting',
          why: 'Buigsterkte groeit met de hoogte in het kwadraat en stijfheid met de hoogte tot de derde; op zijn kant is de hoogte in de lastrichting 60 mm in plaats van 20 mm.',
        },
      ],
      parts: [
        {
          id: 'moment',
          title: 'Buigend moment bij de inklemming',
          teach: [
            'De meeste machinedelen worden niet gewoon uitgetrokken; ze buigen of wringen. Een buigend moment (bending moment) is het draaiende effect dat een balk buigt: kracht × afstand. Een uitkragende ligger (cantilever, op de vloer vaak console), een balk die aan één kant vastzit en aan de andere kant vrij is, zoals een wandbeugel, heeft het grootste buigend moment bij de wand: 2 kN op 0,5 m geeft 1 kNm.\n\nDaarom scheuren beugels bij de wand of bij de eerste las, niet bij de punt.',
          ],
          why: [
            'Een last aan het vrije eind trekt met een lange arm aan de plek waar de balk vastzit. Die plek vangt al het draaieffect op. Daar is het moment het grootst en daar scheurt hij.',
          ],
          simpler: [
            'Denk aan een wandplank met boeken. Het gewicht hangt aan het uiteinde, maar het zwaarst wordt de plank belast waar hij aan de muur zit. Raakt hij overbelast, dan breekt hij bij de muur, niet bij de boeken.',
          ],
          ask: ['r0'],
        },
        {
          id: 'section',
          title: 'Buigspanning en weerstandsmoment',
          model: { id: 'eng.mechanics.bending.section', after: 0 },
          teach: [
            'Buigspanning is σ = M / W: het buigend moment gedeeld door het weerstandsmoment W (section modulus), een getal dat zegt hoe goed een doorsnede weerstand biedt tegen buigen. Voor een rechthoek W = b × h² / 6 (b de breedte, h de hoogte in de lastrichting); voor een massieve ronde as W ≈ 0,1 × d³.\n\nWerk in N en mm: een moment in Nm × 1.000 geeft Nmm, en Nmm / mm³ geeft MPa. De meeste rekenfouten zijn eenheidsfouten.',
          ],
          why: [
            'Bij buigen doen de buitenste vezels het zwaarste werk, de middelste nauwelijks. Een hoge doorsnede brengt materiaal ver van het midden, waar het het meest meedraagt. Daarom telt de hoogte in het kwadraat mee in het weerstandsmoment.',
          ],
          simpler: [
            'Denk aan een stuk karton. Leg je het als open vel over een gat tussen bakstenen, dan zakt het door. Vouw je de randen omhoog tot een soort dak, dan houdt het veel meer vast. Materiaal ver van het midden maakt de doorsnede sterker tegen buigen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'torsion',
          title: 'Torsie: een as die wringt',
          teach: [
            'Torsie is wringing: een as die een pomp aandrijft, draagt het koppel van de motor. De schuifspanning (shear stress), de spanning die lagen materiaal langs elkaar probeert te schuiven, is τ = T / Wp, met Wp ≈ 0,2 × d³ voor een massieve as.\n\nOmdat d tot de derde gaat, helpt een iets dikkere as veel: van 40 naar 50 mm halveert de spanning ongeveer. Een vermoeiingsscheur door torsie loopt vaak onder 45° om de as, als een spiraal.',
          ],
          why: [
            'Bij wringing draait de ene laag van de as ten opzichte van de andere, het meest aan de buitenkant. Een dikkere as heeft meer materiaal verder van het midden, en die effecten vermenigvuldigen. Daarom telt de diameter tot de derde.',
          ],
          simpler: [
            'Denk aan een washandje dat je uitwringt. De stof aan de buitenkant draait het verst mee, die in het midden nauwelijks. Bij een as is dat net zo: de buitenste laag krijgt de meeste spanning, dus een iets dikkere as helpt veel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'deflect',
          title: 'Doorbuiging: de lengte telt het zwaarst',
          teach: [
            'Doorbuiging (deflection) is hoe ver een balk onder last beweegt. Voor een uitkragende ligger met een last op de punt is δ = F × L³ / (3 × E × I). I is het traagheidsmoment, preciezer het oppervlaktetraagheidsmoment (second moment of area): de weerstand van de doorsnede tegen doorbuigen, b × h³ / 12 voor een rechthoek.\n\nOok de lengte gaat tot de derde: een twee keer zo lange beugel buigt acht keer zo ver door. Een camera-arm of sensorhouder faalt meestal op doorbuiging lang voordat de spanning telt.',
          ],
          why: [
            'Een langere balk heeft een langere hefboom, dus een groter moment. Dat moment buigt elk stukje iets door, en die kleine hoekjes tellen over de hele lengte op. Beide effecten groeien met de lengte, samen tot de derde macht.',
          ],
          simpler: [
            'Denk aan een lange hengel. Houd je hem uitgestoken met een gewicht aan het eind, dan zakt de punt veel verder door dan bij een korte hengel. Een langere uitkraging geeft een veel groter effect dan je zou denken.',
          ],
          ask: ['r3'],
        },
        {
          id: 'check',
          title: 'Wat controleert een engineer?',
          teach: [
            'In de praktijk controleert een engineer drie dingen: spanning tegen de vloeigrens met een veiligheidsfactor, doorbuiging tegen wat de functie toelaat (voor uitlijning vaak een fractie van een millimeter), en vermoeiing als de last wisselt.\n\nWat je kunt vragen zonder te rekenen: waar zit het grootste moment, hoe is het profiel gedraaid, en is het onderdeel door de wijziging langer of dunner geworden? Die drie vragen vangen de meeste verrassingen.',
          ],
          why: [
            'Een onderdeel kan op drie manieren falen: de spanning komt boven de grens, het buigt te veel door, of een wisselende last laat een scheur groeien. Elke controle vangt één van die manieren, en geen enkele dekt alle andere.',
          ],
          simpler: [
            'Een inspecteur vraagt niet alleen of een brug instort. Hij kijkt ook of de brug niet te veel doorzakt en of er na jaren scheurtjes zijn. Elke vraag past bij een eigen soort falen, en alleen samen geven ze het hele beeld.',
          ],
          example: {
            kind: 'faded',
            text: 'Een stalen beugel van S235, een platte strip van 20 mm breed en 60 mm hoog, steekt 500 mm uit een kolom en draagt 2 kN op de punt. Het moment bij de kolom is 1.000.000 Nmm. Met een weerstandsmoment van 12.000 mm³ is de buigspanning 83 MPa. S235 garandeert bij 20 mm dikte maar 225 MPa vloeigrens: een veiligheidsfactor van 2,7.\n\nBij een ombouw zet een monteur dezelfde strip plat, 60 mm breed en 20 mm hoog, omdat dat beter past. Het weerstandsmoment is dan een derde: 4.000 mm³. De buigspanning komt zo op 250 MPa en de doorbuiging wordt negen keer zo groot.',
            ask: 'Mag de strip zo blijven zitten, en wat vraag je de monteur?',
            reveal: 'Nee. Met 250 MPa zit de spanning boven de vloeigrens van 225 MPa: de strip buigt blijvend door. De veiligheidsfactor van 2,7 is nu onder 1 gezakt.\n\nZelfde strip, zelfde last, 90° gedraaid: alleen de hoogte in de lastrichting veranderde. Vraag waarom de strip is gedraaid, wie die wijziging heeft beoordeeld en of hij terug op zijn kant kan. Past dat niet, kies dan een ander profiel met dezelfde hoogte.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is dezelfde strip, maar je hebt hem op zijn slappe as gezet. Zet hem op zijn kant, anders vouwt hij.”',
      recall: [
        {
          q: 'Een beugel zit aan één kant vast aan de muur. Aan het vrije eind hangt een last. Waar is het buigend moment, het effect dat de beugel wil buigen, het grootst?',
          hint: 'Een moment is kracht keer arm. Loop van de last naar de muur en kijk wat de arm doet.',
          options: [
            'Op de helft van de beugel',
            'Bij het vrije eind, waar de last hangt',
            'Overal even groot langs de beugel',
            'Bij de muur, waar de beugel vastzit',
          ],
          answer: 'Bij de muur, waar de beugel vastzit',
          why: 'Het moment is kracht maal afstand tot de last. Bij de last zelf is die afstand nul, bij de muur het grootst. Daarom breekt zo’n beugel meestal bij de muur, en maak je hem daar het sterkst.',
        },
        {
          q: 'Een balk buigt onder een last. Je neemt een balk die twee keer zo hoog is, met dezelfde breedte en dezelfde last. Wat gebeurt er ongeveer met de spanning in de balk door het buigen?',
          options: [
            'De buigspanning wordt de helft',
            'De buigspanning blijft gelijk',
            'De buigspanning wordt een kwart',
            'De buigspanning wordt een achtste',
          ],
          answer: 'De buigspanning wordt een kwart',
          why: 'Hoogte helpt op twee manieren: er is twee keer zoveel materiaal, en de boven- en onderkant liggen twee keer zo ver uit elkaar. Twee keer twee is vier. Daarom staan balken op hun smalle kant.',
        },
        {
          q: 'Een as brengt draaiing over en wordt een kwart dikker gemaakt. Hij moet nog net zo hard draaien. Bij een twee keer zo dikke as zou de spanning door het wringen acht keer zo klein worden. Wat doet dit kwart extra?',
          options: [
            'De spanning daalt met zo’n 20%, want de as is een kwart dikker',
            'De spanning daalt tot een achtste, want de as is dikker geworden',
            'De spanning blijft gelijk, want de as draait nog net zo hard',
            'De spanning daalt tot ongeveer de helft, want dikte telt zwaar mee',
          ],
          answer: 'De spanning daalt tot ongeveer de helft, want dikte telt zwaar mee',
          why: 'Een dikkere as heeft meer materiaal, en dat zit verder van het midden, waar het meer uitricht. Daarom helpt een beetje dikker al veel. Bij wringen is 25% dikker goed voor ongeveer de helft van de spanning. Dat is vaak goedkoper dan een sterkere staalsoort.',
        },
        {
          q: 'Een sensorarm wordt twee keer zo lang gemaakt, met hetzelfde profiel en dezelfde last op de punt. Wat gebeurt er met de doorbuiging aan de punt?',
          hint: 'Kijk in de formule voor de doorbuiging welke macht bij de lengte staat.',
          options: [
            'Ongeveer acht keer zo groot als eerst',
            'Die verdubbelt, net als de lengte',
            'Die wordt vier keer zo groot',
            'Die blijft gelijk, want de last is gelijk',
          ],
          answer: 'Ongeveer acht keer zo groot als eerst',
          why: 'De last heeft een langere arm, en over die grotere lengte kan de arm ook verder doorbuigen. Samen telt de lengte drie keer mee: 2 × 2 × 2 = 8. Moet de sensor stil hangen, houd de arm dan zo kort als kan.',
        },
        {
          q: 'Een leverancier wil de stalen beugel onder een motor langer maken. Jij kunt dat niet narekenen. Welke vragen helpen om te horen of hij sterk genoeg blijft? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Hoeveel van deze beugels heeft u al verkocht?”',
            '“Waar wordt hij het zwaarst belast?”',
            '“Komt de motor nog op dezelfde hoogte?”',
            '“Hoe is het profiel gedraaid?”',
          ],
          answers: ['“Waar wordt hij het zwaarst belast?”', '“Hoe is het profiel gedraaid?”'],
          why: 'Een beugel krijgt het zwaarst waar het buigend moment het grootst is, meestal waar hij vastzit. Maak je hem langer, dan wordt dat moment groter. De stand van het profiel zegt hoe goed hij daartegen kan: op zijn hoge kant veel beter dan plat. Dat er al veel verkocht zijn, zegt niets over deze lengte en deze motor.',
        },
      ],
      practice: [
        {
          q: 'Een engineer legt uit wat er gebeurt met een balk onder een zware last. Wat bedoelt hij met elk begrip?',
          kind: 'match',
          pairs: [
            ['Buigend moment', 'Het draaiende effect dat een balk buigt'],
            ['Weerstandsmoment', 'Hoe goed een doorsnede buigspanning weerstaat'],
            ['Schuifspanning', 'Lagen materiaal die langs elkaar proberen te schuiven'],
            ['Doorbuiging', 'Hoe ver een balk onder last beweegt'],
          ],
          why: 'Een last ver van het steunpunt geeft een groot moment. Een hoog profiel kan daar beter tegen: het heeft een groot weerstandsmoment. Schuifspanning voel je als je een stapel papier buigt en de vellen langs elkaar glijden.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba walk bij een bottelarij. Om operators meer ruimte te geven, wil het team een visiecamera 300 mm verder naar buiten zetten op de bestaande aluminium arm. Niemand heeft het over een berekening.',
        ask: 'Wat vraag je de engineer?',
        model: 'Een langere arm verhoogt het buigend moment bij de klem evenredig met de lengte, en de doorbuiging met de lengte tot de derde: van bijvoorbeeld 400 naar 700 mm is dat (700 / 400)³, ruim vijf keer zoveel doorbuiging. Kan de camera dat hebben, met een trillende transportband eronder? Staat de arm op zijn sterke kant, en is de klem nog sterk genoeg? Kunnen we hem verstijven met een hoger profiel of een schoor?',
        rubric: [
          'Koppelt een langere arm aan een groter moment en een veel grotere doorbuiging',
          'Vraagt of de camerafunctie de extra beweging en trilling verdraagt',
          'Stelt een stijver profiel of een schoor voor en een snelle check van de klem',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom een beugel die langer wordt of plat gedraaid wordt ineens kan buigen of trillen.',
      terms: [
        {
          term: 'Buigend moment',
          def: 'Het draaiende effect dat een balk buigt: kracht × afstand, het grootst bij de inklemming van een uitkragende ligger.',
        },
        {
          term: 'Uitkragende ligger',
          def: 'Een balk die aan één kant vastzit en aan de andere kant vrij is, zoals een wandbeugel of sensorarm.',
        },
        {
          term: 'Weerstandsmoment',
          def: 'W: hoe goed een doorsnede weerstand biedt tegen buigspanning; b × h² / 6 voor een rechthoek. Buigspanning = M / W.',
        },
        {
          term: 'Torsie',
          def: 'Wringing van een as door een koppel; geeft schuifspanning τ = T / Wp.',
        },
        {
          term: 'Doorbuiging',
          def: 'Hoe ver een balk onder last beweegt; bij een uitkragende ligger groeit die met de lengte tot de derde.',
        },
        {
          term: 'Traagheidsmoment',
          def: 'I, het oppervlaktetraagheidsmoment: de weerstand van een doorsnede tegen doorbuigen; b × h³ / 12 voor een rechthoek.',
        },
      ],
    },
    {
      id: 'eng.mechanics.calccheck',
      gist: 'Een FEM-plot is zo goed als zijn invoer: vraag naar lasten en opleggingen, controleer met een handberekening, en wantrouw pieken die bij verfijnen blijven klimmen.',
      title: 'Een sterkteberekening en een FEM-plot lezen',
      pre: [
        {
          q: 'Een engineer laat een gekleurd plaatje zien uit een computermodel van een frame. Eén plek is rood: daar is de spanning het hoogst. Je weet niet welk getal bij rood hoort en welke belasting erin zit. Wat weet je nu over die plek?',
          options: [
            'Dat het frame daar gaat scheuren als het in gebruik is',
            'Dat het staal daar blijvend vervormt en dikker moet worden',
            'Dat je nog niet kunt zeggen of het er te zwaar belast is',
            'Dat het model daar te grof is en opnieuw gemaakt moet worden',
          ],
          answer: 'Dat je nog niet kunt zeggen of het er te zwaar belast is',
          why: 'Het programma kleurt de hoogste plek rood, ook als die spanning heel laag is. Vraag dus welk getal bij rood hoort, waarmee is gerekend en hoeveel het staal aankan. Pas dan weet je of er iets aan de hand is.',
        },
      ],
      parts: [
        {
          id: 'fem',
          title: 'Wat een FEM-plot is',
          teach: [
            'Een FEM-berekening (FEA, finite element analysis) knipt een 3D-model van een onderdeel in duizenden kleine stukjes en berekent in elk de spanning. Het resultaat is een kleurenplot: blauw laag, rood hoog.\n\nDe stukjes samen vormen het mesh. Een grof mesh, met grote elementen, strijkt pieken glad; een fijn mesh op de juiste plekken vangt ze. Een plot is zo goed als zijn invoer: de geometrie, het materiaal, de belastingen en hoe het onderdeel vastzit.',
          ],
          why: [
            'Een computer kan een ingewikkelde vorm niet in één keer doorrekenen. Daarom knipt hij die in blokjes en rekent per blokje, met de vorm, het materiaal en de lasten die jij invoert. Een fout in de invoer zit overal.',
          ],
          simpler: [
            'Denk aan een rekenmachine waar je een som in toetst. Toets je een verkeerd getal in, dan geeft hij toch met grote overtuiging een antwoord. Een FEM-plot is zo: kleurig en overtuigend, maar de uitkomst is alleen zo goed als wat erin is gestopt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mises',
          title: 'De von Mises-spanning',
          teach: [
            'De plot toont meestal de von Mises-spanning: één getal dat trek, buiging en afschuiving combineert tot een vergelijkingsspanning die je met de vloeigrens kunt vergelijken. Voor buiging plus torsie in een as is σv = √(σ² + 3τ²).\n\n80 MPa buiging plus 40 MPa schuifspanning door torsie geeft dus zo’n 106 MPa, geen 120. Ook de eenheid op de kleurbalk telt: MPa, Pa of psi.',
          ],
          why: [
            'Een stuk materiaal kan tegelijk worden getrokken, gebogen en geschoven. Die spanningen werken in verschillende richtingen en tellen niet gewoon op. Von Mises combineert ze tot één getal dat zegt hoe zwaar het materiaal het in totaal heeft.',
          ],
          simpler: [
            'Denk aan een koffer die tegelijk wordt getrokken, gedraaid en ingedrukt. Elke kracht geeft zijn eigen belasting, maar de koffer voelt ze samen. Von Mises is het ene cijfer dat zegt hoe zwaar de koffer het in totaal heeft.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bc',
          title: 'Randvoorwaarden',
          teach: [
            'De randvoorwaarden zijn hoe het model vastgezet en belast is: welke vlakken vastzitten, waar de krachten aangrijpen en hoe groot ze zijn. Een frame dat in het model star aan zijn voeten vastzit, terwijl het in het echt op rubberen dempers staat, geeft een ander antwoord.\n\nDe meeste foute FEM-resultaten komen van de randvoorwaarden, niet van de software. Vraag ernaar, en naar de belastinggevallen (load cases), de combinaties van belastingen die zijn doorgerekend.',
          ],
          why: [
            'Hoe een onderdeel zich gedraagt, hangt af van hoe het vastzit. Een stijve oplegging laat niets bewegen, een rubberen blok wel. Het model weet dat alleen als jij het zegt, dus een andere oplegging geeft een ander antwoord.',
          ],
          simpler: [
            'Denk aan een schommelbank. Zit hij vast aan een stevige balk, dan zwiept hij niet, hangt hij aan een elastiek, dan wel. Rekent de computer alsof hij stevig vastzit terwijl hij in het echt aan een elastiek hangt, dan klopt de uitkomst niet.',
          ],
          ask: ['r3'],
        },
        {
          id: 'singular',
          title: 'Singulariteit: een valse piek',
          model: { id: 'eng.mechanics.calccheck.singular', after: 0 },
          teach: [
            'Een singulariteit is een plek waar het model een spanning toont die niet echt is: meestal een volmaakt scherpe binnenhoek of een puntlast. Maak het mesh fijner en de piek blijft klimmen, 300, 450, 700 MPa, zonder te stabiliseren.\n\nEngineers lossen het op door de echte afronding te modelleren, of de spanning op kleine afstand af te lezen. Een piek die stabiliseert bij een fijner mesh is echt; een die blijft klimmen, zit in het model.',
          ],
          why: [
            'In een volmaakt scherpe hoek is de straal nul, en daar loopt de spanning in theorie op naar oneindig. Een fijner mesh komt dichter bij dat punt, dus de waarde blijft stijgen. Echte hoeken hebben altijd een kleine afronding.',
          ],
          simpler: [
            'Denk aan het puntje van een punaise. Hoe scherper het puntje, hoe groter de druk onder de punt. Bij een volmaakt scherpe punt rekent de computer naar oneindig. Een echt hoekje is altijd een beetje rond, dus de echte druk blijft eindig.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'hand',
          title: 'De handberekening als controle',
          teach: [
            'Een goede engineer controleert FEM met een handberekening: een snelle som met σ = F / A of M / W die de juiste orde van grootte moet geven. Zegt de FEM 500 MPa en de handberekening 120, dan klopt er één niet, vaak een eenheid of een last die 1.000 keer te groot is ingevoerd.\n\nAls consultant beoordeel je het mesh niet. Je vraagt: welke belastingen en opleggingen, welke spanning vergeleken met wat, en klopt een handcontrole?',
          ],
          why: [
            'Een handsom met grove formules trapt niet in een verkeerde eenheid of een instelfout in het model. Komen beide in dezelfde orde van grootte uit, dan is dat goed. Wijken ze ver af, dan klopt er één niet.',
          ],
          simpler: [
            'Denk aan een wandelaar die de afstand tot het volgende dorp eerst schat voordat hij het bordje leest. Komt het bordje in de buurt van zijn schatting, dan vertrouwt hij het. Is het ver ernaast, dan klopt er iets niet.',
          ],
          example: {
            kind: 'faded',
            text: 'Een uitgaande as van een tandwielkast (gearbox), van 42CrMo4 veredeld, heeft een diameter van 60 mm. Op de zwaarst belaste doorsnede is de buigspanning 80 MPa en de schuifspanning door torsie 40 MPa. Samen met von Mises geeft dat zo’n 106 MPa. De materiaalnorm geeft voor deze diameter een minimale vloeigrens van 650 MPa: een statische veiligheidsfactor van ruim 6.\n\nDe FEM-plot toont een rode piek van 410 MPa in de scherpe hoek van een asovergang (shoulder), de stap waar de diameter verandert. In het model is die hoek volmaakt scherp, zonder afronding.',
            ask: 'Is de as veilig, en hoe lees je de piek van 410 MPa?',
            reveal: 'Statisch bezwijken is onwaarschijnlijk: 106 MPa tegen een vloeigrens van 650 MPa. De piek zit in een volmaakt scherpe hoek en is waarschijnlijk een singulariteit. Vraag om een berekening met de echte afronding van de tekening.\n\nOmdat de as draait, blijft de echte vraag vermoeiing bij die asovergang, niet vloeien. Vraag dus naar de afronding op de tekening, het aantal lastwisselingen en een handcontrole van de spanning in die hoek.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die rode vlek is een singulariteit, het is een scherpe hoek in het model. Zet de echte radius erin en reken opnieuw.”',
      recall: [
        {
          q: 'Een as wordt tegelijk gebogen en verdraaid. Dat geeft spanningen in verschillende richtingen. Het computerprogramma toont één getal: de von Mises-spanning. Waar gebruikt de engineer dat voor?',
          options: [
            'Om de buigspanning en de schuifspanning op te tellen',
            'Om te zien of het staal blijvend zal vervormen',
            'Om de spanning te vinden waarbij de as vermoeit',
            'Om de gemiddelde spanning in de as te bepalen',
          ],
          answer: 'Om te zien of het staal blijvend zal vervormen',
          why: 'De vloeigrens is gemeten door aan een staafje te trekken, in één richting. Von Mises vertaalt spanningen uit alle richtingen naar zo’n enkele trek. Dan kun je ze met de vloeigrens vergelijken. Gewoon optellen klopt niet, want ze werken niet dezelfde kant op.',
        },
        {
          q: 'Een computermodel geeft midden in een rechte balk een spanning van 520 MPa, ook met een fijner rekenrooster. Jij rekent dezelfde plek met de hand na en komt op 120 MPa. Wat doe je eerst?',
          options: [
            'Ik reken voor de zekerheid verder met 520 MPa',
            'Ik laat een ander programma het model narekenen',
            'Ik laat de scherpe hoek in het model afronden',
            'Ik loop in allebei de lasten en eenheden na',
          ],
          answer: 'Ik loop in allebei de lasten en eenheden na',
          why: 'Ruim vier keer zoveel komt niet door afronden: in een van de twee zit een fout. Vaak is een last te groot ingevoerd of een eenheid verwisseld. Een ander programma neemt die fout gewoon over. Een ronding tekenen helpt als de spanning in een scherpe hoek blijft stijgen, maar deze plek heeft geen hoek.',
        },
        {
          q: 'Een computermodel berekent de spanning in een scherpe binnenhoek. Met een fijner rekenrooster stijgt de uitkomst telkens verder: 280, 410, 590 MPa. Op andere plekken klopt het model met een handberekening. Wat is er aan de hand?',
          options: [
            'De hoek is te scherp getekend: neem de echte ronding op',
            'De spanning is echt zo hoog: kies een sterkere staalsoort',
            'Het rooster is nog te grof: verfijn door tot het getal stopt',
            'De last is te groot ingevoerd: controleer de eenheid',
          ],
          answer: 'De hoek is te scherp getekend: neem de echte ronding op',
          why: 'In een hoek zonder ronding is de spanning op papier oneindig, dus het getal stopt niet, hoe fijn je ook rekent. Teken je de kleine ronding die een echt onderdeel heeft, dan blijft het staan. Verfijnen is wel goed als de uitkomst steeds minder verandert. Dit heet een singulariteit.',
        },
        {
          lintOk: 'Asking for the software and version is a real review habit; the why says it tells little on its own.', q: 'Een engineer rekende met een computermodel uit dat een nieuwe beugel het houdt. Je mag hem in de vergadering één vraag stellen. Met welke vraag is de kans het grootst dat je een fout vindt?',
          options: [
            'Of de spanning gelijk blijft met een fijner rekenrooster',
            'Of een collega hetzelfde model nog eens heeft gedraaid',
            'Of de spanning overal ruim onder de grens is gebleven',
            'Of de last en de steunen zitten waar ze in het echt zitten',
          ],
          answer: 'Of de last en de steunen zitten waar ze in het echt zitten',
          why: 'De meeste fouten zitten in wat iemand invoert. Zit de last of een steun op de verkeerde plek, dan klopt het hele resultaat niet, ook de marge niet. Een collega die hetzelfde model draait, herhaalt de fout. Het rooster is een goede tweede vraag, vooral bij scherpe hoeken.',
        },
        {
          q: 'Een engineer laat een gekleurd plaatje zien uit een computermodel. Het toont hoe hoog de spanning in een onderdeel is. Je wilt nagaan of het klopt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Vragen welke belastingen en steunen in het model zitten',
            'Vragen met welke grens de spanning vergeleken is',
            'Waar het boven die grens komt, fijner laten rekenen',
            'Wat dan overblijft met een handberekening nagaan',
          ],
          why: 'Is de belasting al fout, dan heeft de rest geen zin. Zonder grens weet je niet welke plekken te hoog zijn. Door daar fijner te rekenen zie je welke pieken echt zijn, en alleen die hoef je nog met de hand na te rekenen.',
        },
      ],
      practice: [
        {
          q: 'Een engineer rekent met een computermodel (FEM) uit hoe sterk een frame is. Welke dingen kunnen de uitkomst fout maken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De kleuren waarmee het programma de spanning toont',
            'Een last die 1.000 keer te groot is ingevoerd',
            'Een steun die in het model star is, maar in het echt van rubber',
            'De naam van het bestand waarin het model zit',
            'Een binnenhoek die in het model geen ronding heeft',
          ],
          answers: [
            'Een last die 1.000 keer te groot is ingevoerd',
            'Een steun die in het model star is, maar in het echt van rubber',
            'Een binnenhoek die in het model geen ronding heeft',
          ],
          why: 'Het programma rekent netjes door met wat je invoert, ook als dat niet klopt met het echte frame. Een verkeerde eenheid is zo gemaakt: kN in plaats van N scheelt een factor 1.000. In een hoek zonder ronding wordt de spanning veel te hoog.',
        },
      ],
      situation: {
        scene: 'Bij een machinebouwer loopt een ontwerpreview voor een lichter frame vast. De engineer zegt dat de FEM “alles groen, max 140 MPa” laat zien. De productiemanager wil het vandaag vrijgeven.',
        ask: 'Wat vraag je vóór de vrijgave?',
        model: 'Welke belastinggevallen zijn doorgerekend: alleen het eigen gewicht, of ook de dynamische belastingen als de machine start, stopt en trilt? Hoe zit het frame in het model vast vergeleken met de echte voeten of dempers? Waarmee wordt de 140 MPa vergeleken: de vloeigrens met een veiligheidsfactor, of een vermoeiingsgrens voor de lassen? En is er een handcontrole die in dezelfde orde uitkomt? Zijn die antwoorden goed, dan kan het vrij; zo niet, dan is het een dag extra werk.',
        rubric: [
          'Vraagt welke belastinggevallen, ook dynamische, zijn doorgerekend',
          'Vraagt hoe de opleggingen in het model kloppen met de werkelijkheid',
          'Vraagt waarmee de spanning vergeleken wordt en of een handcontrole klopt',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom “de FEM is groen” nog geen reden is om een ontwerp vrij te geven.',
      terms: [
        {
          term: 'FEM',
          def: 'Eindige-elementenmethode: een computermodel dat een onderdeel in kleine elementen opdeelt en in elk de spanning berekent.',
        },
        {
          term: 'Mesh',
          def: 'Het netwerk van kleine elementen in een FEM-model; fijner waar spanningen snel veranderen.',
        },
        {
          term: 'Von Mises-spanning',
          def: 'Eén vergelijkingsspanning die trek, buiging en afschuiving combineert, om met de vloeigrens te vergelijken.',
        },
        {
          term: 'Randvoorwaarden',
          def: 'Hoe een FEM-model vastgezet en belast is: vaste vlakken, krachten en waar ze aangrijpen.',
        },
        {
          term: 'Singulariteit',
          def: 'Een valse spanningspiek in een model, in een volmaakt scherpe hoek of bij een puntlast, die blijft stijgen als het mesh fijner wordt.',
        },
        {
          term: 'Handberekening',
          def: 'Een snelle som met basisformules, om te controleren of een FEM-resultaat de juiste orde van grootte heeft.',
        },
      ],
    },
    // Onderwerp: Materiaalsterkte en beproeving
    {
      id: 'eng.mechanics.strength',
      gist: 'De veiligheidsfactor is de vloeigrens gedeeld door de werkspanning; vraag altijd: veiligheidsfactor tegen wat, en op welke belasting?',
      film: 'eng.mechanics.strength',
      title: 'Vloeigrens, treksterkte en veiligheidsfactor',
      pre: [
        {
          lintOk: 'Carbon content in hundredths of a percent is how names such as C45 work, a real mix-up with S355.', q: 'Voor een frame bestelt een fabriek staal met de naam S355. Een collega zegt dat S235 goedkoper is, maar minder aankan. Wat vertelt het getal 355?',
          options: [
            'Hoeveel koolstof er in het staal zit, in honderdsten van een procent',
            'Tot welke temperatuur in °C je het staal mag gebruiken',
            'Hoe zwaar een plaat van het staal is, in kilo per vierkante meter',
            'Hoeveel spanning het staal aankan voordat het krom blijft, in MPa',
          ],
          answer: 'Hoeveel spanning het staal aankan voordat het krom blijft, in MPa',
          why: 'Dat punt heet de vloeigrens. Tot die spanning veert het staal terug; daarboven blijft het krom. Omdat het getal in de naam staat, weet je meteen dat S355 meer aankan dan S235. Bij dikke plaat is de echte waarde iets lager.',
        },
      ],
      parts: [
        {
          id: 'curve',
          title: 'De trekproef: de curve',
          teach: [
            'Bij een trekproef trek je een proefstaaf tot hij breekt en zet je spanning uit tegen rek. Eerst loopt de lijn recht: elastisch, de staaf veert terug als je loslaat.\n\nBij de vloeigrens begint het materiaal blijvend te vervormen. Trek je door, dan stijgt de spanning nog tot het hoogste punt: de treksterkte (UTS). Daarna snoert de staaf in, hij wordt op één plek zichtbaar dunner, en breekt.',
          ],
          why: [
            'Eerst rekken de atoomverbindingen elastisch. Boven de vloeigrens schuiven lagen atomen over elkaar en blijft de vervorming. Pas na het hoogste punt snoert de staaf in op één plek, en daar breekt hij.',
          ],
          simpler: [
            'Denk aan het hengsel van een plastic tas dat je uitrekt. Eerst veert het terug als je loslaat. Trek je harder, dan blijft het langer en wordt het op één plek dunner, tot het knapt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'names',
          title: 'Het getal in de naam',
          teach: [
            'Ontwerpers houden de spanning onder de vloeigrens, want een onderdeel dat blijvend verbuigt, is meestal al kapot. Europese constructiestaalsoorten dragen hun minimale vloeigrens in de naam: S235 vloeit bij 235 MPa of meer, S355 bij 355 MPa, voor plaat tot 16 mm dik; dikkere plaat zit iets lager.\n\nBouten hebben een sterkteklasse (property class, ISO 898-1). Bij 8.8 is het eerste getal × 100 de treksterkte in MPa (800); het tweede getal × 10 de vloeigrens als percentage daarvan (80%), dus 640 MPa: de nominale waarden waarmee je rekent.',
          ],
          why: [
            'De staalfabriek test haar staal en garandeert dat elke plaat minstens een bepaalde vloeigrens haalt. Dat gegarandeerde minimum staat in de naam of klasse, zodat je de grens van een label leest. Het is een ondergrens, geen gemeten waarde.',
          ],
          simpler: [
            'Denk aan het wasvoorschrift in een trui. Het getal staat erin zodat je niet hoeft na te vragen hoe heet je hem mag wassen. De staalnaam geeft op dezelfde manier de grens waar het materiaal tegen kan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ductile',
          title: 'Taai of bros',
          teach: [
            'Een taai materiaal rekt flink uit voordat het breekt, en dat geeft een waarschuwing: het buigt, snoert in, zakt door. De meeste staalsoorten, aluminium en koper zijn taai. Een bros materiaal breekt bijna zonder waarschuwing: gietijzer, glas, keramiek, heel hard staal.\n\nKou maakt sommige staalsoorten bros. Daarom staat op materiaalcertificaten een kerfslagproef (impact test): een staafje met een kerf wordt met een slingerhamer stukgeslagen en je meet hoeveel energie het opneemt, bijvoorbeeld minstens 27 J bij −20 °C.',
          ],
          why: [
            'Een taai metaal laat lagen atomen langs elkaar schuiven en neemt zo veel energie op voordat het breekt. Een bros materiaal kan dat niet en scheurt in één keer. Kou maakt dat schuiven in sommige staalsoorten moeilijker.',
          ],
          simpler: [
            'Denk aan een koekje en een stuk kauwgom. Het koekje breekt zonder waarschuwing; de kauwgom rek je eerst flink uit voordat hij scheurt. Het koekje is bros, de kauwgom taai. Een taai materiaal waarschuwt voordat het faalt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'safety',
          title: 'De veiligheidsfactor',
          teach: [
            'De veiligheidsfactor is de marge tussen sterkte en de verwachte spanning: vloeigrens gedeeld door de werkspanning, de spanning die het onderdeel bij normaal gebruik krijgt. Gangbare waarden lopen van zo’n 1,5 bij goed bekende statische belastingen tot 3 of meer bij onzekere of dynamische belastingen. Hijsmiddelen gebruiken 4 à 7 tegen breuk, afhankelijk van het type.\n\nEen veiligheidsfactor dekt het onbekende af: spreiding in het materiaal, een belasting die niemand voorzag, een slordige las. Het is geen reservecapaciteit voor extra belasting.',
          ],
          why: [
            'Niemand kent de echte spanning precies. De belasting kan hoger uitvallen, het materiaal kan zwakker zijn en een las kan slordig zijn. De veiligheidsfactor is de marge die zulke onzekerheden opvangt, geen reserve voor extra last.',
          ],
          simpler: [
            'Denk aan een lift met een bord voor het maximale gewicht. De kabel kan veel meer dan dat bord zegt. Dat verschil is de marge voor onverwachte dingen, zoals een stel zware passagiers of een slechte plek in de kabel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cert',
          title: 'Het materiaalcertificaat',
          teach: [
            'Bij elke partij staal hoort een materiaalcertificaat, vaak een 3.1-certificaat (EN 10204): de gemeten vloeigrens, treksterkte, rek bij breuk (hoeveel het uitrekt voor het breekt) en, als die test gevraagd is, de kerfslagwaarde van die partij. Vraag erom bij veiligheidskritische onderdelen.\n\nEen veelgemaakte fout: iemand noemt een veiligheidsfactor van 2, maar tegen breuk in plaats van vloeien, of op het statische gewicht terwijl de belasting dynamisch is. Experts discussiëren minder over het getal dan over waar het tegen afgezet is. De scherpe vraag: “Veiligheidsfactor tegen wat, en op welke belasting?”',
          ],
          why: [
            'Staal uit één smelt heeft dezelfde samenstelling en eigenschappen, maar een andere smelt kan afwijken. Het certificaat geldt dus voor die ene charge. Wie weet wat zijn onderdeel kan, moet de eigenschappen van díe charge kennen.',
          ],
          simpler: [
            'Denk aan het etiket op een fles wijn: het zegt van welke oogst en welke wijngaard hij komt. Een certificaat zegt hetzelfde over staal: van welke partij het komt en wat die partij kan. Zonder etiket weet je dat niet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'console',
          title: 'Een console die dubbel belast wordt',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een console van S235 heeft een werkspanning van 120 MPa. Veiligheidsfactor: 235 / 120 = 1,96, prima bij een rustige belasting. Na een proceswijziging verdubbelt de belasting: 240 MPa, boven de vloeigrens. De console gaat blijvend verbuigen.\n\nOverstappen op S355 geeft 355 / 240 = 1,48: hij houdt het, maar de marge is krap als de belasting trilt, en dan wordt vermoeiing, scheuren door herhaalde belasting, misschien het volgende probleem. Een dikkere console in S235, die de spanning terugbrengt naar 120 MPa, herstelt de oorspronkelijke marge. De vraag is altijd: wat is de spanning nu, en welke marge hebben we nodig voor dit soort belasting?',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het gaat er niet om of hij breekt. Bij die belasting gaat hij vloeien, en dan is hij hoe dan ook afgekeurd.”',
      recall: [
        {
          q: 'Een leverancier schrijft: “Ons hijsframe heeft een veiligheidsfactor van 2 en is dus veilig.” Het frame is twee keer zo sterk als nodig, bedoelt hij. Welke vraag stel je als eerste?',
          options: [
            'Van welke staalsoort is het frame gemaakt?',
            'Geldt die 2 tot buigen of tot breken, en bij welke last?',
            'Hoe dik is de plaat, en zijn de lassen glad geslepen?',
            'Welke factor gebruiken andere leveranciers voor zo’n frame?',
          ],
          answer: 'Geldt die 2 tot buigen of tot breken, en bij welke last?',
          hint: 'Een getal zegt weinig: wat moet erbij?',
          why: 'Een factor zegt weinig zolang je niet weet waartegen hij gemeten is: het begin van blijvend buigen, of het breken. Ook de last telt: een last die schokt, trekt harder dan een last die stilhangt. De staalsoort en de plaatdikte zitten al in de berekening.',
        },
        {
          q: 'Een monteur vervangt een bout van klasse 10.9 door een bout van klasse 8.8, “want die lag in de la”. Wat gaat daarmee omlaag?',
          options: [
            'De afmeting van de bout',
            'De treksterkte, maar niet de vloeigrens',
            'De vloeigrens, maar niet de treksterkte',
            'De treksterkte en de vloeigrens',
          ],
          answer: 'De treksterkte en de vloeigrens',
          why: 'Het eerste getal staat voor de treksterkte, het tweede voor hoe dicht de vloeigrens daarbij ligt. Bij 8.8 zijn beide lager. De bout is even groot en past gewoon, dus niemand ziet de fout. Kijk daarom naar de cijfers op de kop.',
        },
        {
          q: 'In een proef worden vier haken steeds zwaarder belast. Drie buigen eerst zichtbaar door. Eén breekt ineens, zonder dat je iets zag aankomen. Van welk materiaal is die waarschijnlijk?',
          options: ['Constructiestaal', 'Aluminium', 'Gietijzer', 'Koper'],
          answer: 'Gietijzer',
          why: 'Gewoon (grijs) gietijzer rekt bijna niet uit: het is heel, en dan ineens kapot. Dat heet bros. De andere drie zijn taai: ze buigen of rekken eerst. Dat geeft tijd om de last weg te halen, en daarom hijs je niet aan gietijzer.',
        },
        {
          q: 'Een stalen haak wordt steeds zwaarder belast. Bij een bepaalde spanning bereikt hij zijn vloeigrens. Wat gebeurt er vanaf dat punt?',
          options: [
            'De haak breekt in tweeën',
            'De haak veert niet meer helemaal terug',
            'De haak buigt voor het eerst een beetje door',
            'De haak wordt stijver en buigt minder door',
          ],
          answer: 'De haak veert niet meer helemaal terug',
          why: 'Tot de vloeigrens veert staal terug zodra de last eraf is. Ga je eroverheen, dan blijft het krom of langer. Breken doet het dan nog niet: dat gebeurt pas bij een hogere spanning.',
        },
        {
          q: 'Je koopt een partij staal en krijgt er een 3.1-certificaat bij: een verklaring van de staalfabriek met testresultaten. Wat kun je daarop vinden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De verkoopprijs van de geleverde partij',
            'De gemeten vloeigrens van die partij',
            'De rek bij breuk',
            'De gemeten treksterkte van die partij',
            'De kerfslagwaarde, als die test gevraagd was',
          ],
          answers: [
            'De gemeten vloeigrens van die partij',
            'De rek bij breuk',
            'De gemeten treksterkte van die partij',
            'De kerfslagwaarde, als die test gevraagd was',
          ],
          why: 'De fabriek meldt wat ze aan jouw partij gemeten heeft. De trekproef geeft drie getallen: vloeigrens, treksterkte en rek. De kerfslagwaarde staat er alleen op als de norm of je bestelling die test vraagt. Vraag er dus om als het staal in de kou tegen klappen moet kunnen. De prijs staat op de factuur.',
        },
        {
          q: 'Een beugel van gewoon staal (S235) krijgt straks twee keer zoveel last. Een snelle schatting zegt dat hij dan blijvend krom gaat. Een collega wil meteen het sterkere S355 bestellen. Wat is de beste reactie?',
          kind: 'best',
          options: [
            '“Goed idee, want S355 kan meer spanning aan dan S235.”',
            '“Reken eerst precies uit hoeveel we nodig hebben, met marge.”',
            '“Laat maar zitten, want hij heeft het tot nu toe gehouden.”',
            '“Draai de bouten van de beugel harder aan, dan houdt hij het.”',
          ],
          answer: '“Reken eerst precies uit hoeveel we nodig hebben, met marge.”',
          close: '“Goed idee, want S355 kan meer spanning aan dan S235.”',
          why: 'Je weet dat S235 tekortschiet, maar niet hoeveel. Misschien is ook S355 nog te zwak, of moet de beugel dikker. S355 bestellen is goed zodra de precieze spanning met genoeg marge onder de grens van dat staal blijft.',
        },
      ],
      practice: [
        {
          q: 'Je leest een rapport over een staal waarvan een staafje tot breuk is uitgerekt. Wat betekent elk woord dat erin staat?',
          kind: 'match',
          pairs: [
            ['Vloeigrens', 'De spanning waarbij blijvende vervorming begint'],
            ['Treksterkte', 'De hoogste spanning voordat de staaf insnoert en breekt'],
            ['Taai', 'Rekt flink uit voordat het breekt'],
            ['Bros', 'Breekt bijna zonder waarschuwing'],
          ],
          why: 'Rek je een staafje uit, dan kom je ze in deze volgorde tegen. Eerst de vloeigrens: daarna blijft het langer. Dan de treksterkte, de hoogste spanning. Taai staal waarschuwt je, want je ziet het uitrekken. Bros staal doet dat niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. Een bout in de aandrijving van een menger is gebroken. Onderhoud heeft hem vervangen door “wat er in de la lag” en de lijn weer opgestart.',
        ask: 'Wat vraag je?',
        model: 'Welke klasse had de oorspronkelijke bout, bijvoorbeeld 8.8 of 10.9, en welke klasse zit er nu in? Een lagere klasse heeft een lagere vloeigrens en kan bij hetzelfde aanhaalmoment uitrekken of breken. Is hij aangehaald op het voorgeschreven moment? En waarom brak de eerste: overbelasting, vermoeiing door trillingen, of corrosie? Hem één op één vervangen zonder dat te weten, herhaalt misschien gewoon de breuk. (De module Lassen en verbinden behandelt boutklassen, voorspanning en aanhalen uitgebreid.)',
        rubric: [
          'Vraagt naar de boutklasse van de oude en de nieuwe bout',
          'Brengt het aanhaalmoment in',
          'Vraagt waarom de eerste bout bezweek voordat het issue wordt gesloten',
        ],
      },
      sayIt: 'Leg een onderhoudsmonteur in 60 seconden uit wat de vloeigrens en een veiligheidsfactor zijn.',
      terms: [
        {
          term: 'Trekproef',
          def: 'Een proefstaaf uittrekken tot hij breekt en daarbij spanning uitzetten tegen rek.',
        },
        {
          term: 'Vloeigrens',
          def: 'De spanning waarbij blijvende vervorming begint.',
        },
        {
          term: 'Treksterkte',
          def: 'UTS: de hoogste spanning die een materiaal haalt voordat het insnoert en breekt.',
        },
        {
          term: 'Taai',
          def: 'Rekt flink uit voordat het breekt, en geeft zo een waarschuwing; de meeste staalsoorten, aluminium, koper.',
        },
        {
          term: 'Bros',
          def: 'Breekt bijna zonder waarschuwing; gietijzer, glas, heel hard staal.',
        },
        {
          term: 'Veiligheidsfactor',
          def: 'Sterkte gedeeld door de werkspanning: de marge voor het onbekende.',
        },
      ],
    },
    {
      id: 'eng.mechanics.testing',
      gist: 'De trekproef geeft treksterkte, vloeigrens en rek van een partij; hardheid is een goedkope screening en een omgerekende sterkte blijft een benadering.',
      title: 'De trekproef en hardheidsmetingen in de praktijk',
      pre: [
        {
          q: 'Een lab trekt aan een staafje. Gewoon staal geeft een duidelijk punt waarop het blijvend gaat uitrekken. Bij aluminium gaat dat heel geleidelijk. Welke spanning noemt het lab dan als grens?',
          options: [
            'De hoogste spanning die het staafje aankan',
            'De spanning die uit de hardheid volgt',
            'De spanning op het moment dat het breekt',
            'De spanning die 0,2% blijvende rek geeft',
          ],
          answer: 'De spanning die 0,2% blijvende rek geeft',
          why: 'Er moet ergens een grens liggen, en iedereen gebruikt dezelfde afspraak. 0,2% is zo weinig dat een onderdeel nog bruikbaar is, maar genoeg om te meten. In het rapport heet deze waarde Rp0,2.',
        },
      ],
      parts: [
        {
          id: 'setup',
          title: 'Hoe een trekproef werkt',
          teach: [
            'De trekproef gaat volgens EN ISO 6892-1. Een proefstaaf, een bewerkte ronde of platte staaf uit het materiaal, wordt in een trekbank geklemd en met een geregelde snelheid uitgetrokken, terwijl kracht en rek worden vastgelegd.\n\nDe meetlengte is de gemarkeerde lengte waarover de rek wordt gemeten. Bij ronde staven is die meestal proportioneel: 5,65 × √(doorsnede), dus 50 mm voor een proefstaaf van 10 mm diameter.',
          ],
          why: [
            'Een staaf die langzaam en gelijkmatig wordt uitgetrokken, laat zien wat het materiaal zelf doet. De norm schrijft vorm en snelheid daarom voor, zodat twee labs dezelfde uitkomst krijgen en jouw partij met een andere vergeleken kan worden.',
          ],
          simpler: [
            'Denk aan een zwemwedstrijd: altijd hetzelfde bad en dezelfde start, zodat de tijden vergelijkbaar zijn. Een trekproef doet dat met staal: een genormeerde staaf, op een genormeerde manier uitgetrokken, zodat elk lab hetzelfde meet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'report',
          title: 'Wat het rapport zegt',
          teach: [
            'Het rapport geeft een paar waarden. Rm, de treksterkte: maximale kracht / oorspronkelijke doorsnede. ReH, de bovenste vloeigrens, voor staal met een duidelijk vloeipunt; anders Rp0,2, de rekgrens: de spanning die 0,2% blijvende rek achterlaat.\n\nA, de rek bij breuk: hoeveel langer de meetlengte na de breuk is, in %. Z, de insnoering (reduction of area) bij de hals. A en Z laten zien hoe vervormbaar (ductiel) de partij is.',
          ],
          why: [
            'Uit één curve volgt meer dan één getal. De hoogste kracht geeft de treksterkte, het punt waar het blijvend vervormt geeft de vloeigrens, en hoeveel langer de staaf wordt, zegt hoe vervormbaar hij is.',
          ],
          simpler: [
            'Denk aan een rapportcijfer met meerdere vakken. Een curve geeft meer cijfers: de hoogste kracht, het punt waar het blijvend vervormt en hoeveel de staaf rekt. Elk getal zegt iets anders over dezelfde staaf.',
          ],
          example: {
            kind: 'worked',
            text: 'Een partij S355-plaat wordt beproefd. De ronde proefstaaf heeft een diameter van 10 mm: een doorsnede van 78,5 mm² en een meetlengte van 50 mm. De kracht bij vloeien is 29,0 kN: 29.000 / 78,5 = 369 MPa, boven het minimum van 355 MPa. De maximale kracht is 41,6 kN: 41.600 / 78,5 = 530 MPa, binnen het bereik van 470 tot 630 MPa voor deze plaat.\n\nNa de breuk liggen de meetstreepjes 61 mm uit elkaar: (61 − 50) / 50 = 22% rek, net genoeg voor het minimum van 22%. Op het certificaat komt deze partij erdoor, zonder veel marge op de rek.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hardness',
          title: 'Hardheid meten met een indruk',
          teach: [
            'Hardheidsmetingen drukken een indringer in het oppervlak. Brinell (ISO 6506): een hardmetalen kogel van 10 mm, vaak met 3.000 kgf, en je meet de diameter van de indruk; geschreven als HBW. Vickers (ISO 6507): een diamanten piramide, je meet de diagonalen, elke last van piepklein tot groot, geschreven als HV10 voor 10 kgf.\n\nRockwell (ISO 6508): een diamanten kegel voor HRC, de diepte wordt automatisch gemeten. Snel, dus geschikt voor de werkvloer.',
          ],
          why: [
            'Hard materiaal laat zich moeilijk indrukken. De indringer laat dus een kleinere indruk achter, of zakt minder diep. Zo meet je hardheid zonder een staaf te breken, in seconden.',
          ],
          simpler: [
            'Denk aan je voetafdruk in nat zand en op een aangestampt pad. In het natte zand laat je een diepe afdruk achter, op het pad maar een vage. Hardheidsmeters doen dat met een indringer en meten de indruk.',
          ],
          ask: ['r5'],
        },
        {
          id: 'place',
          title: 'Welke meting waar',
          teach: [
            'Elke meting heeft zijn plek. Brinell middelt over een grote indruk: goed voor gietstukken en grof materiaal. Vickers met een kleine last meet dunne lagen en de hardingsdiepte (case depth) op een doorgezaagde doorsnede. Rockwell is snel, maar het deel moet dik genoeg zijn, heel grof tien keer de indrukdiepte, met een schone, vlakke plek.\n\nEen ontkoolde huid (decarburised skin), waar het oppervlak in de oven koolstof verloor, meet zacht. Slijp die eerst weg, anders liegt de meting.',
          ],
          why: [
            'Een indruk moet passen bij wat je meet. Een grote kogel middelt over een gietstuk, een kleine piramide past in een dunne laag. Een zachte huid geeft een lage waarde die niets over de kern zegt.',
          ],
          simpler: [
            'Denk aan een kaart. Een kaart van het hele land laat grote lijnen zien, een stadsplattegrond één straat. De goede schaal hangt af van wat je wilt zien. Zo past een grote indruk bij grof materiaal en een kleine bij een dunne laag.',
          ],
          ask: ['r2'],
        },
        {
          id: 'convert',
          title: 'Hardheid omrekenen naar sterkte',
          teach: [
            'Een hardheidsomrekening vertaalt de ene schaal naar een andere, of naar een geschatte treksterkte, met tabellen uit ISO 18265; voor staal heel grof Rm ≈ 3,4 × HB (in MPa). De norm waarschuwt zelf dat die omrekeningen benaderingen zijn en het minst betrouwbaar voor sterkte.\n\nEen hardheidsmeting is dus een goedkope screening: prima om een zachte partij te vinden, geen vervanging van een trekproef als de sterkte ertoe doet. Een scherpe vraag: “Omgerekend of gemeten?”',
          ],
          why: [
            'Hardheid en sterkte hangen samen, maar niet met één vaste formule. Een omrekening is een gemiddelde over veel proeven, en jouw partij kan daar flink van afwijken. Daarom blijft een omgerekende waarde een schatting.',
          ],
          simpler: [
            'Denk aan een schoenmaat die je schat uit iemands lengte. Meestal klopt het ongeveer, maar sommige mensen hebben grotere of kleinere voeten dan gemiddeld. Een omgerekende sterkte is zo’n schatting: voor jouw partij kan hij ernaast zitten.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Is die 260 HB gemeten, of omgerekend uit HRC? Omgerekend is een gok; ik wil een echte trekproef op deze charge.”',
      recall: [
        {
          q: 'Een lab trekt aan een stalen staafje tot het breekt. In het rapport staat: “Rm = 520 MPa”. Wat vertelt dat getal?',
          options: [
            'Bij welke spanning het staafje krom of langer blijft',
            'Hoeveel spanning het staafje op zijn hoogst aankon',
            'Hoeveel langer het staafje was toen het brak',
            'Hoe moeilijk je een deuk in het staafje drukt',
          ],
          answer: 'Hoeveel spanning het staafje op zijn hoogst aankon',
          why: 'Rm is de treksterkte. De m staat voor maximaal: het hoogste punt van de proef. Ga je daar voorbij, dan breekt de staaf. Blijvend vervormen doet staal al eerder, bij de vloeigrens. Die staat in het rapport als ReH of Rp0,2.',
        },
        {
          q: 'Je zoekt staal dat je ziet vervormen lang voordat het breekt. Een lab trok van twee soorten staal een staafje kapot. Welk getal in de rapporten vergelijk je?',
          options: [
            'Rm, de treksterkte: 510 MPa of 540 MPa',
            'ReH, de vloeigrens: 355 MPa of 420 MPa',
            'A, de rek van het staafje: 26% of 14%',
            'Rp0,2, de rekgrens: 360 MPa of 430 MPa',
          ],
          answer: 'A, de rek van het staafje: 26% of 14%',
          why: 'Bij een rek van 26% is 100 mm na de breuk 126 mm geworden. Hoe hoger, hoe eerder je ziet dat het misgaat. Beginnen de letters met een R, dan gaat het om een spanning in MPa: hoe hard je kunt trekken. Ook de rekgrens is zo’n spanning, ondanks de naam.',
        },
        {
          lintOk: 'A file test is a real quick hardness check on the shop floor, too crude for a thin layer.', q: 'Een tandwiel is alleen aan de buitenkant gehard, tot 0,5 mm diep. Je zaagt het door en wilt in dat dunne randje meten hoe hard het is. Welke hardheidsmeting past daarbij?',
          options: [
            'Brinell, met een kogel van 10 mm',
            'Rockwell C, op de buitenkant van de tand',
            'Vickers, met een kleine last',
            'Een vijl, om te voelen of die pakt',
          ],
          answer: 'Vickers, met een kleine last',
          why: 'Vickers met een kleine last maakt een putje dat ruim in het randje past. Je kunt er een rij naast elkaar zetten en zien waar het harde deel ophoudt. Een kogel van 10 mm drukt dwars door de laag heen in het zachte staal eronder.',
        },
        {
          q: 'Een ingangscontrole meet 200 HB op een stalen staaf, en een tabel rekent dat om naar zo’n 675 MPa treksterkte. Hoe behandel je die 675 MPa?',
          options: [
            'Een schatting: bevestig met een trekproef als het moet',
            'Als een gemeten waarde, even goed als een trekproef',
            'Als de vloeigrens, voor de sterkteberekening',
            'Als zinloos: hardheid zegt helemaal niets over sterkte',
          ],
          answer: 'Een schatting: bevestig met een trekproef als het moet',
          why: 'Met een hardheidsmeter druk je een klein putje in de staaf. Dat hangt samen met de sterkte, maar niet precies: de tabel geeft een gemiddelde van veel soorten staal. Voor een eerste controle is dat genoeg. Hangt de veiligheid ervan af, trek dan een staafje kapot.',
        },
        {
          q: 'Een lab wil weten hoeveel trek een staalsoort aankan en doet een trekproef. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een slingerhamer breekt de staaf',
            'Een computer legt vast hoe hard er getrokken wordt en hoeveel het rekt',
            'De machine trekt met een vaste, rustige snelheid',
            'Het staafje wordt eerst roodgloeiend gemaakt',
            'Een staafje met vaste maten wordt ingeklemd',
          ],
          answers: [
            'Een computer legt vast hoe hard er getrokken wordt en hoeveel het rekt',
            'De machine trekt met een vaste, rustige snelheid',
            'Een staafje met vaste maten wordt ingeklemd',
          ],
          why: 'De snelheid moet vast zijn, want staal lijkt sterker als je er sneller aan trekt. Met dezelfde maten en snelheid kun je twee partijen eerlijk vergelijken. De slinger hoort bij een andere proef, die meet hoe goed staal tegen een klap kan.',
        },
        {
          q: 'Hoe hard staal is, meet je door er iets in te drukken en de deuk te bekijken. Drie methoden doen dat elk anders. Hoe werkt elke methode?',
          kind: 'match',
          pairs: [
            ['Brinell (HBW)', 'Een grote hardmetalen kogel; je meet de diameter van de indruk'],
            ['Vickers (HV)', 'Een diamanten piramide; je meet de diagonalen, bij lichte en zware druk'],
            ['Rockwell (HRC)', 'Een diamanten kegel; de diepte wordt automatisch gemeten'],
          ],
          why: 'Een grote kogel geeft een groot putje, dus Brinell is goed voor grof materiaal zoals gietijzer. Vickers kan ook in een dun laagje. Rockwell leest de diepte zelf af en is daardoor snel: handig in de werkplaats.',
        },
      ],
      practice: [
        {
          q: 'Een leverancier geeft een treksterkte die uit een hardheidsmeting is omgerekend. Wat is de beste reactie als de sterkte ertoe doet?',
          options: [
            'Het getal accepteren, want hardheid en sterkte zijn hetzelfde',
            'Vragen of de omrekening is bevestigd met een trekproef op deze partij',
            'Het getal accepteren, want hardheid is nauwkeuriger dan een trekproef',
            'Vragen welke hardheidsmeter gebruikt is',
          ],
          answer: 'Vragen of de omrekening is bevestigd met een trekproef op deze partij',
          why: 'Een omrekening is een schatting. Als de sterkte ertoe doet, vraag je een gemeten trekproef. Het merk van de meter zegt daar weinig over.',
        },
      ],
      situation: {
        scene: 'Bij een leveranciersaudit voor gesmede flenzen laat de kwaliteitsmanager trots zien dat elk smeedstuk een Rockwell-meting krijgt, en dat de uitkomst wordt omgerekend naar een treksterkte voor het certificaat. Trekproeven worden niet gedaan.',
        ask: 'Wat vraag je?',
        model: 'Wat eist de order of de materiaalnorm: een gemeten trekproef per charge, of is hardheid toegestaan? Omgerekende sterkte is een schatting, dus als de klantspecificatie om Rm, Rp0,2 en rek vraagt, voldoet een omrekening niet. Waar op het smeedstuk wordt de hardheid gemeten, en gaat de huid er eerst af? Hardheid is een goede 100%-screening; vraag of er per charge of per partij een trekproef bij kan.',
        rubric: [
          'Onderscheidt gemeten trekwaarden van omgerekende schattingen',
          'Controleert de eis in de order of de norm',
          'Houdt hardheid als screening en vraagt naar de voorbereiding van het oppervlak',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat een trekproefrapport je vertelt en waarom een omgerekende hardheid niet hetzelfde is.',
      terms: [
        {
          term: 'Proefstaaf',
          def: 'Een bewerkte staaf uit het materiaal, die bij de trekproef wordt uitgetrokken.',
        },
        {
          term: 'Meetlengte',
          def: 'De gemarkeerde lengte waarover bij de trekproef de rek wordt gemeten; meestal 5,65 × √(doorsnede).',
        },
        {
          term: 'Rekgrens',
          def: 'Rp0,2: de spanning die 0,2% blijvende rek achterlaat; gebruikt als er geen duidelijk vloeipunt is.',
        },
        {
          term: 'Rek bij breuk',
          def: 'A: hoeveel langer de meetlengte na de breuk is, in %; een maat voor vervormbaarheid (ductility).',
        },
        {
          term: 'Vickers',
          def: 'Hardheidsmeting met een diamanten piramide (HV); kleine lasten kunnen dunne lagen meten.',
        },
        {
          term: 'Hardheidsomrekening',
          def: 'De ene hardheidsschaal vertalen naar een andere, of naar een geschatte treksterkte, met tabellen uit ISO 18265; een benadering.',
        },
      ],
    },
    {
      id: 'eng.mechanics.toughness',
      gist: 'Taaiheid is de energie (J) die een materiaal opneemt voor het breekt (kerfslagproef); koolstofstaal wordt bros onder een bepaalde temperatuur, austenitisch rvs niet.',
      title: 'Taaiheid, brosse breuk en de kerfslagproef',
      pre: [
        {
          lintOk: 'Reading J2 as a stronger grade than JR is the central misconception of this pre-question.', q: 'Twee staalsoorten heten S355JR en S355J2. De 355 is de sterkte, en die is bij allebei gelijk. Wat zegt het verschil tussen JR en J2?',
          options: [
            'J2 moet een klap doorstaan bij −20 °C, JR bij +20 °C',
            'J2 mag je 10% zwaarder belasten dan JR',
            'J2 bevat meer chroom en roest dus minder dan JR',
            'J2 is om te bouten en JR is om te lassen',
          ],
          answer: 'J2 moet een klap doorstaan bij −20 °C, JR bij +20 °C',
          why: 'Staal kan in de kou bros worden en dan bij een klap ineens breken. Daarom test de fabriek J2 bij −20 °C. Voor een frame binnen is JR genoeg; voor een kraan buiten in de winter kies je J2.',
        },
      ],
      parts: [
        {
          id: 'charpy',
          title: 'Taaiheid en de kerfslagproef',
          teach: [
            'Taaiheid is de energie die een materiaal opneemt voordat het breekt, en zijn weerstand tegen een scheur die erdoorheen loopt. Sterkte en taaiheid zijn verschillend: heel hard staal is sterk maar vaak niet taai.\n\nDe kerfslagproef (Charpy test, EN ISO 148-1) meet het. Een staafje van 10 × 10 × 55 mm met een V-kerf van 2 mm wordt door een slingerende hamer gebroken; de opgenomen energie, in joule (J), is de kerfslagwaarde.',
          ],
          why: [
            'Een scheur loopt door als er genoeg energie is om steeds nieuw materiaal te scheuren. Taai materiaal verbruikt veel energie aan vervorming rond de scheurpunt, bros materiaal nauwelijks. De kerfslagproef meet dat verschil met één klap.',
          ],
          simpler: [
            'Denk aan een glas en een plastic beker die je laat vallen. Het glas breekt meteen in stukken; de beker deukt en blijft heel. Taaiheid is hoeveel klap een materiaal opvangt voordat het breekt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'grades',
          title: 'JR, J0, J2 en K2',
          teach: [
            'Constructiestaal heeft na het vloeigrensgetal een kwaliteitsklasse: JR betekent minstens 27 J bij +20 °C, J0 bij 0 °C, J2 bij −20 °C, en K2 betekent 40 J bij −20 °C (EN 10025-2).\n\nHet certificaat toont drie staafjes per proef. EN 10025 legt het gemiddelde naast het minimum, en staat toe dat één waarde eronder zakt, maar niet onder 70% van het minimum.',
          ],
          why: [
            'Staal wordt brosser in de kou, dus de proef gebeurt bij een vaste temperatuur om klassen te vergelijken. Elke klasse legt een temperatuur en een minimum vast. De letters zeggen dus iets over kou en klappen, niet over sterkte.',
          ],
          simpler: [
            'Denk aan een jas voor een koude winter: je kiest hem op de laagste temperatuur waarin je buiten loopt. De letters achter de staalnaam zijn zo’n jaslabel: het staal is getest bij een bepaalde kou.',
          ],
          example: {
            kind: 'faded',
            text: 'Een staalleverancier levert S355J2-plaat voor een transportbrug buiten. Het 3.1-certificaat toont drie kerfslagwaarden (Charpy V) bij −20 °C: 31, 24 en 35 J. Het gemiddelde is 30 J, boven de 27 J die J2 vraagt. De laagste losse waarde is 24 J. De ondergrens voor een losse waarde is 70% van 27 J, ongeveer 19 J.',
            ask: 'Voldoet de partij aan J2, en is dat genoeg voor deze brug?',
            reveal: 'Ja, de partij voldoet: het gemiddelde zit boven het minimum en geen losse waarde zakt onder de ondergrens. De marge is wel klein, 3 J op het gemiddelde.\n\nVoor een brug buiten in een Nederlandse winter is J2 prima. Krijgt een onderdeel in de kou klappen, vraag dan om K2 (40 J) en vraag wie de laagste gebruikstemperatuur heeft vastgelegd.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'transition',
          title: 'De taai-brosovergang',
          model: { id: 'eng.mechanics.toughness.transition', after: 0 },
          teach: [
            'Gewoon koolstofstaal heeft een taai-brosovergang (ductile-to-brittle transition): boven een bepaalde temperatuur breekt het taai en vezelig, eronder breekt het als glas met weinig energie. De Liberty-schepen uit de Tweede Wereldoorlog, waarvan sommige in koude zeeën scheurden, maakten dit beroemd.\n\nAustenitisch rvs zoals 304 en 316, en aluminium, hebben zo’n overgang niet: ze blijven taai in de kou. Daarom gebruiken cryogene tanks die.',
          ],
          why: [
            'In koolstofstaal schuiven lagen atomen in de kou minder makkelijk langs elkaar. Bij warmte schuiven ze en vervormt het staal taai; bij kou breekt het in plaats van te schuiven. Austenitisch rvs en aluminium blijven schuiven.',
          ],
          simpler: [
            'Denk aan chocolade. Uit de koelkast breekt het in scherpe stukken, op kamertemperatuur buigt het eerst nog. Koolstofstaal gedraagt zich zo: in de kou breekt het plotseling. Rvs blijft in de kou taai.',
          ],
          ask: ['r2'],
        },
        {
          id: 'risk',
          title: 'Wanneer brosse breuk dreigt',
          teach: [
            'Brosse breuk wordt waarschijnlijker bij lage temperatuur, dikke doorsneden, snelle belasting zoals een klap, en een scherpe kerf of scheur. Een kraan op een kade buiten in de winter, of een dik gelast frame met een scheur bij een las, heeft ze allemaal.\n\nBreuktaaiheid (fracture toughness), een materiaaleigenschap die vaak als KIc wordt geschreven, zegt hoe grote scheur een onderdeel bij een gegeven spanning verdraagt. Dat telt voor zware, hoog belaste delen; de meeste fabrieksengineers zien het alleen in schaderapporten.',
          ],
          why: [
            'Brosse breuk heeft een scherpe plek nodig waar de spanning zich verzamelt, en een snelle klap waarbij het materiaal geen tijd heeft om te vervormen. In dik materiaal kan het midden niet opzij uitwijken. Kou maakt het erger.',
          ],
          simpler: [
            'Denk aan een ijsplaat op een sloot. Een rustige voet houdt hem, maar een harde klap op één plek laat hem splijten, zeker als er al een barst in zit.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hydrogen',
          title: 'Waterstofbrosheid',
          teach: [
            'Waterstofbrosheid (hydrogen embrittlement) is een aparte valkuil. Hogesterktestaal, grofweg boven 1.000 MPa treksterkte zoals bouten 10.9 en 12.9, kan bij beitsen of galvaniseren (electroplating) waterstof opnemen en uren of dagen na het aanhalen scheuren, zonder enige overbelasting.\n\nISO 4042 beschrijft uitstoken (baking) na het galvaniseren; dat verkleint het risico maar haalt het niet weg. Thermisch verzinkte bouten stoppen bij klasse 10.9 (ISO 10684). Waterstofscheuren in lassen behandelt Lassen en verbinden. De scherpe vraag bij gebroken verzinkte bouten: “Welke klasse, welke coating, en is er uitgestookt?”',
          ],
          why: [
            'Waterstof is zo klein dat het tussen de atomen van het staal kruipt. Bij spanning verzamelt het zich op zwakke plekken en maakt het staal bros, soms pas na uren. Sterker staal staat onder meer spanning.',
          ],
          simpler: [
            'Denk aan een houten hek dat regen heeft opgezogen en pas na dagen kromtrekt en scheurt. Waterstof sluipt zo in hard staal bij het galvaniseren. Pas later, onder de spanning van de bout, begint een scheur.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Het staat buiten en de heftrucks rammen ertegen. Ik wil minstens J2, en geen verzinkte 12.9-bouten op die beugel.”',
      recall: [
        {
          q: 'Een staalplaat moet in de kou tegen een klap kunnen. De norm vraagt gemiddeld minstens 27 joule. Drie proefstaafjes geven 41, 38 en 11 joule: gemiddeld 30. Wat doe je met de plaat?',
          options: [
            'Goedkeuren, want het gemiddelde haalt de eis',
            'Afkeuren, want één staafje zit veel te laag',
            'Goedkeuren, want twee van de drie halen de eis',
            'Goedkeuren, want de laagste waarde telt niet mee',
          ],
          answer: 'Afkeuren, want één staafje zit veel te laag',
          why: 'Een klap treft één plek, en daar helpt het gemiddelde je niet. Daarom eist de norm ook dat geen staafje onder 70% van het minimum komt, dus onder zo’n 19 joule. Met 11 joule breekt deze plaat ergens te makkelijk.',
        },
        {
          q: 'Voor een brug in de kou kun je staalplaat kopen in klasse J2 of K2. Beide zijn bij −20 °C getest met een klap. Wat is het verschil?',
          options: [
            'K2 moet bij de klap meer energie opnemen dan J2',
            'K2 is bedoeld voor een hogere temperatuur dan J2',
            'K2 kan een zwaardere last dragen, maar is even taai',
            'K2 en J2 nemen bij de klap dezelfde energie op',
          ],
          answer: 'K2 moet bij de klap meer energie opnemen dan J2',
          why: 'De 2 staat voor −20 °C, de letter voor de energie: J is 27 joule, K is 40 joule. K2 is dus taaier. Hoe zwaar de brug belast mag worden, lees je aan het getal vooraan in de naam, zoals 355.',
        },
        {
          q: 'Een onderdeel krijgt klappen in een vriestunnel van −60 °C. Veel metalen worden in zulke kou bros en breken dan ineens. Welk materiaal blijft taai?',
          options: [
            'Constructiestaal (S235JR)',
            'Grijs gietijzer, zoals voor machinebedden',
            'Roestvast staal 304',
            'Gereedschapsstaal van 60 HRC',
          ],
          answer: 'Roestvast staal 304',
          why: 'Roestvast staal 304 heeft een andere inwendige bouw dan gewoon staal, en die blijft ook in de kou vervormbaar. Aluminium heeft dat ook. Gewoon staal verliest zijn taaiheid als het kouder wordt; gietijzer en gehard staal zijn al bros bij kamertemperatuur.',
        },
        {
          lintOk: 'A low tightening torque is a real cause of bolt failures, through fatigue, but not of cracks after two days at rest.', q: 'Heel sterke stalen bouten hebben in een zuurbad een laagje zink gekregen. Ze worden gemonteerd en staan strak. Twee dagen later breken er een paar, zonder dat er iets zwaars op kwam. Wat is de waarschijnlijkste oorzaak?',
          options: [
            'Trillingen, die in twee dagen een scheur lieten groeien',
            'Te los aandraaien, waardoor de bouten konden bewegen',
            'Kruip: het staal rekte in twee dagen langzaam uit',
            'Waterstof, die bij het verzinken in het staal kwam',
          ],
          answer: 'Waterstof, die bij het verzinken in het staal kwam',
          why: 'Bij zo’n bad kan waterstof in het staal trekken. Heel sterk staal wordt daar bros van en scheurt dan uren of dagen later, alleen al omdat de bout strakstaat. Na het bad de bouten een tijd warm houden, verkleint het risico. Zachtere bouten hebben er weinig last van.',
        },
        {
          q: 'Een kraanhaak mag bij een klap niet plotseling breken. De leverancier zegt: “Ons staal is heel hard, dus dat zit goed.” Jij vraagt om een kerfslagproef. Wat leg je hem uit? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een harde haak buigt eerst zichtbaar door voordat hij breekt',
            'Een slinger slaat bij die proef een staafje met een inkeping stuk',
            'De proef laat zien hoe hard het staal is',
            'Heel hard staal is vaak sterk, maar niet taai',
            'De proef meet hoeveel energie het breken kost',
          ],
          answers: [
            'Een slinger slaat bij die proef een staafje met een inkeping stuk',
            'Heel hard staal is vaak sterk, maar niet taai',
            'De proef meet hoeveel energie het breken kost',
          ],
          why: 'De slinger verliest energie als hij het staafje breekt. Hoe minder hoog hij daarna doorzwaait, hoe taaier het staal. Glas is een goed voorbeeld van hard maar niet taai. Zo kan ook een te harde haak ineens breken, zonder eerst te buigen. Dat is gevaarlijk: de last valt zonder waarschuwing.',
        },
        {
          q: 'Metaal kan zonder te buigen ineens doormidden knappen: een brosse breuk. Vier onderdelen hebben elk hun eigen omstandigheden. Bij welk onderdeel is de kans daarop het grootst?',
          options: [
            'Dik, gewoon staal met een scherpe scheur, dat bij vorst een klap krijgt',
            'Dun roestvast staal (rvs) dat bij vorst een rustige last draagt',
            'Dun, gewoon staal dat in de zomer een rustige last draagt',
            'Dik aluminium met een scherpe scheur, dat bij vorst een klap krijgt',
          ],
          answer: 'Dik, gewoon staal met een scherpe scheur, dat bij vorst een klap krijgt',
          why: 'Gewoon staal kan zich in de kou niet meer uitrekken. In dik materiaal gaat dat ook moeilijker, en bij een klap is er geen tijd voor. De scherpe scheur is het begin. Haal je er één weg, dan daalt het risico al. Aluminium en de meeste soorten rvs blijven ook bij vorst taai.',
        },
      ],
      practice: [
        {
          q: 'Een code zegt hoe goed constructiestaal tegen een klap kan. De J staat voor 27 joule, de K voor 40. Het tweede teken zegt bij welke temperatuur. Wat vraagt elke code?',
          kind: 'match',
          pairs: [
            ['JR', 'Minstens 27 J bij +20 °C'],
            ['J0', 'Minstens 27 J bij 0 °C'],
            ['J2', 'Minstens 27 J bij −20 °C'],
            ['K2', 'Minstens 40 J bij −20 °C'],
          ],
          why: 'De R is van room: kamertemperatuur. De 0 is nul graden, en de 2 is min twintig. Hoe kouder het gebruik, hoe hoger de klasse die je nodig hebt, want staal wordt in de kou bros. JR past dus niet bij een brug in de vorst.',
        },
      ],
      situation: {
        scene: 'Bij een staalbouwer wil inkoop het staal voor de frames van laadbruggen buiten omzetten van S355J2 naar S355JR, dat goedkoper is en op voorraad ligt. De bruggen worden de hele winter gebruikt en krijgen klappen van heftrucks.',
        ask: 'Wat vraag je?',
        model: 'JR wordt alleen kerfslaggetest bij +20 °C; J2 bij −20 °C. De bruggen staan buiten in de winter en krijgen klappen, precies waar het risico op brosse breuk zit. Vraagt de ontwerpnorm of de klant om J2? Wat zegt de constructeur over de laagste gebruikstemperatuur? Als de besparing per brug klein is, is het dat risico waard? Elke wijziging moet door engineering worden goedgekeurd, niet door inkoop alleen.',
        rubric: [
          'Legt uit dat JR en J2 verschillen in proeftemperatuur, niet in sterkte',
          'Koppelt winterse buitenomstandigheden en klappen aan het risico op brosse breuk',
          'Vraagt om goedkeuring door engineering en de eis in de ontwerpnorm',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom S355JR en S355J2 even sterk zijn maar niet uitwisselbaar.',
      terms: [
        {
          term: 'Taaiheid',
          def: 'De energie die een materiaal opneemt voordat het breekt; zijn weerstand tegen een doorlopende scheur.',
        },
        {
          term: 'Kerfslagproef',
          def: 'Slagproef (EN ISO 148-1): een gekerfd staafje wordt door een slinger gebroken en de opgenomen energie, in J, wordt gemeten.',
        },
        {
          term: 'Kerfslagwaarde',
          def: 'De energie in joule die een kerfslagstaafje opneemt als het breekt.',
        },
        {
          term: 'Taai-brosovergang',
          def: 'Het temperatuurgebied waarin koolstofstaal overgaat van taaie naar brosse breuk.',
        },
        {
          term: 'Breuktaaiheid',
          def: 'KIc: hoe grote scheur een materiaal bij een gegeven spanning verdraagt voordat hij doorloopt.',
        },
        {
          term: 'Waterstofbrosheid',
          def: 'Vertraagde scheurvorming in hogesterktestaal dat waterstof heeft opgenomen, bijvoorbeeld bij galvaniseren.',
        },
      ],
    },
    {
      id: 'eng.mechanics.traceability',
      gist: 'Een materiaalcertificaat bewijst alleen iets zolang het chargenummer met het onderdeel meegaat; PMI vangt veel verwisselingen, maar XRF ziet koolstof slecht.',
      title: 'Materiaalcertificaten, traceerbaarheid en verwisselingen',
      pre: [
        {
          lintOk: 'A customer order number is often painted or tagged on stock, a believable reading of a code on a bar.', q: 'Op het eind van een stalen staaf staat een geverfde code: H 4417852. De staaf ernaast is even dik en van dezelfde staalsoort, maar heeft een andere code. Wat betekent zo’n code?',
          options: [
            'Het maatnummer: de dikte en de lengte van de staaf',
            'Het soortnummer: de staalsoort volgens de norm',
            'Het chargenummer: de partij waaruit de staaf komt',
            'Het artikelnummer: de plek van de staaf in het magazijn',
          ],
          answer: 'Het chargenummer: de partij waaruit de staaf komt',
          why: 'Elke pan gesmolten staal is net iets anders en krijgt een eigen nummer: de charge. De fabriek test staal uit die pan en zet de uitkomst op een certificaat met hetzelfde nummer. Maat en soort zijn bij deze staven gelijk, dus daar kan het verschil niet in zitten.',
        },
      ],
      parts: [
        {
          id: 'docs',
          title: 'Soorten certificaten',
          model: { id: 'eng.mechanics.traceability.docs', after: 0 },
          teach: [
            'EN 10204 bepaalt de soorten keuringsdocumenten. Een 2.1 is alleen een verklaring dat het product aan de order voldoet. Een 2.2-testrapport geeft uitslagen van de routinecontroles van de maker, niet per se van jouw partij. Een inspectiecertificaat 3.1 geeft uitslagen van de geleverde partij zelf, getekend door de keurder van de maker, onafhankelijk van de productie. Een 3.2 is ook getekend door een keurder van de koper of een derde partij.\n\nVeiligheidskritische delen vragen meestal 3.1; drukapparatuur en offshore vaak 3.2.',
          ],
          why: [
            'Hoe meer een document bewijst, hoe meer partijen ervoor tekenen. Een 2.1 is een belofte van de maker, een 3.1 toont uitslagen van jouw partij, getekend door de keurder van de maker, en een 3.2 voegt een onafhankelijke keurder toe.',
          ],
          simpler: [
            'Denk aan een garantiebewijs bij een fiets. Een stempel van de winkel zegt weinig, een rapport van de monteur over jouw fiets zegt meer. Zo gaat het met certificaten: hoe meer handtekeningen over jouw partij, hoe meer bewijs.',
          ],
          ask: ['r1'],
        },
        {
          id: 'heat',
          title: 'Het chargenummer',
          teach: [
            'Het chargenummer (heat number) is de identiteit van de smelt, de partij staal die in de staalfabriek is gegoten. Het staat gestempeld of geverfd op de staaf en gedrukt op het certificaat.\n\nTraceerbaarheid betekent dat je dat nummer kunt volgen van certificaat via zagen, verspanen en montage tot het eindproduct. Elke keer dat een staaf gezaagd wordt, moet het nummer mee naar de stukken; is het weg, dan bewijst het certificaat niets meer over het onderdeel.',
          ],
          why: [
            'Elke smelt heeft haar eigen samenstelling en eigenschappen. Het nummer is de enige schakel tussen het metaal in je hand en de beproeving op papier. Valt het weg bij het zagen, dan bewijst het certificaat niets meer over dat stuk.',
          ],
          simpler: [
            'Denk aan het volglabel op een pakket: het nummer verbindt het pakket met zijn gegevens. Haal je het label eraf, dan weet niemand meer bij welke gegevens het pakket hoort. Zo hoort het nummer op elk stuk te blijven.',
          ],
          ask: ['r4'],
        },
        {
          id: 'read',
          title: 'Een certificaat lezen',
          teach: [
            'Een certificaat lezen: noemt het de juiste soort, maat en leveringstoestand, bijvoorbeeld 42CrMo4 veredeld, Ø50? Liggen de gemeten vloeigrens, treksterkte, rek en kerfslagwaarden boven de minima van de norm voor die maat? Klopt de chemische samenstelling?\n\nEen certificaat kan ook fout zijn of zelfs vervalst. Lijken getallen te rond, of zijn ze gelijk over verschillende charges, stel dan vragen.',
          ],
          why: [
            'Een certificaat is alleen zinvol als het klopt met wat je bestelde. Je vergelijkt soort, maat en toestand met de bestelling, en de gemeten waarden met de minima. Te ronde of gelijke getallen wijzen op een kopie of fout.',
          ],
          simpler: [
            'Denk aan een kassabon die je naloopt voor je de winkel verlaat. Staat alles erop wat je kocht, kloppen de bedragen? Zo loop je een certificaat na: staat er wat je bestelde, en halen de getallen de eisen?',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixup',
          title: 'Verwisseling en PMI',
          teach: [
            'Een materiaalverwisseling (mix-up) komt vaak voor en is onzichtbaar: C45 en 42CrMo4 zien er hetzelfde uit, net als 304 en 316. PMI (positive material identification) controleert de legering ter plekke, vaak met een handheld XRF-analyser, een pistool dat in seconden de elementen leest.\n\nXRF ziet chroom, nikkel en molybdeen goed, maar lichte elementen zoals koolstof slecht; vonkspectrometrie (OES) kan koolstof meten. XRF onderscheidt dus 304 van 316, maar geen laag- van middelkoolstofstaal.',
          ],
          why: [
            'Sommige staalsoorten lijken op het oog identiek maar verschillen in legering. Een XRF-pistool meet de elementen door ze met röntgen aan te slaan. Zware elementen geeft het goed, maar koolstof is zo licht dat het signaal ontbreekt.',
          ],
          simpler: [
            'Denk aan suiker en zout in gelijke potten. Je ziet het verschil niet, tot je proeft. Een PMI-meting is die proefhap voor staal: ze leest de legering ter plekke, maar proeft niet alle ingrediënten even goed.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'action',
          title: 'Wat doe je bij een verwisseling',
          teach: [
            'Wordt er een verwisseling gevonden, dan volgt de aanpak het chargenummer: elke staaf van die charge in quarantaine, nagaan welke onderdelen er al van gemaakt zijn, en de leverancier om de oorzaak vragen.\n\nExperts discussiëren over de kosten: 100% PMI op binnenkomende staven kost tijd; overslaan kost een terugroepactie. Veel fabrieken doen 100% PMI op rvs en gelegeerd staal voor kritische delen, en steekproeven elders. Een scherpe vraag: “Kun je me het chargenummer op dit onderdeel laten zien, en het certificaat erachter?”',
          ],
          why: [
            'Eén verwisseling betekent dat meer staven kunnen kloppen met het certificaat, maar niet met de charge. Daarom volg je het chargenummer: je zet de charge vast, zoekt wat er al van gemaakt is en laat de leverancier de oorzaak uitzoeken.',
          ],
          simpler: [
            'Denk aan een terugroepactie van voedsel: één verkeerde partij en alles met hetzelfde batchnummer gaat van de plank. Bij staal doe je hetzelfde: de hele charge vast, en nagaan wat er al van gemaakt is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verspaner ontvangt 40 staven 42CrMo4 veredeld, Ø60, voor aandrijfassen. Het 3.1-certificaat toont Rp0,2 760 MPa en Rm 980 MPa; de norm vraagt bij deze maat minstens 650 MPa en 900 tot 1.100 MPa, dus de waarden kloppen. Een PMI-controle met een handheld XRF op alle 40 staven vindt 3 staven met bijna geen chroom en geen molybdeen. Dat is 7,5% van de staven.',
            ask: 'Wat zijn die drie staven waarschijnlijk, en wat doe je met de levering?',
            reveal: 'Zonder chroom en molybdeen is het waarschijnlijk gewoon koolstofstaal zoals C45. XRF laat het ontbrekende chroom en molybdeen goed zien, maar kan niet zeggen hoeveel koolstof erin zit.\n\nZet de hele levering in quarantaine, markeer de drie staven, kijk of er al assen uit deze levering gezaagd zijn en test die, en vraag de staalhandel hoe de staven verwisseld zijn. Het certificaat klopte voor de charge; de staven waren niet allemaal van die charge.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het certificaat is goed, maar drie staven hebben geen chroom. Iemand heeft de stellingen door elkaar gehaald.”',
      recall: [
        {
          q: 'Je krijgt drie certificaten van een staalfabriek, voor drie partijen die elk apart gesmolten en getest zijn. De gemeten sterkte is op alle drie hetzelfde, tot op het laatste cijfer. Wat denk je?',
          options: [
            'Dat klopt wel, want de drie partijen komen uit dezelfde oven',
            'Waarschijnlijk is er gekopieerd, dus ik vraag de meting van het lab op',
            'De testmachine wijst verkeerd, dus de sterkte moet opnieuw getest worden',
            'Dat is gewoon, want zulke getallen worden op papier afgerond',
          ],
          answer: 'Waarschijnlijk is er gekopieerd, dus ik vraag de meting van het lab op',
          hint: 'Verwacht je dat gemeten waarden tot op het laatste cijfer gelijk zijn?',
          why: 'Elke meting valt net iets anders uit, zelfs bij twee staafjes uit dezelfde partij. Een machine die verkeerd wijst, maakt alle getallen te hoog of te laag, maar niet gelijk. Drie keer precies hetzelfde lijkt dus overgeschreven.',
        },
        {
          q: 'Een klant wil meetwaarden van zijn eigen partij staal. De keurder van de staalfabriek mag tekenen, als hij losstaat van de productie; een keurder van buiten hoeft niet. Welk document uit de norm EN 10204 vraagt hij?',
          options: [
            'Een certificaat 3.1',
            'Een testrapport 2.2',
            'Een verklaring 2.1',
            'Een certificaat 3.2',
          ],
          answer: 'Een certificaat 3.1',
          why: 'Een 2.1 zegt zonder cijfers dat het staal voldoet. Een 2.2 geeft cijfers, maar niet per se van jouw partij. Een 3.1 gaat over de geleverde partij zelf. Bij een 3.2 tekent ook een keurder van de koper of een derde partij; dat vraag je bijvoorbeeld bij drukapparatuur.',
        },
        {
          q: 'Een handapparaat (XRF) laat zien uit welke metalen een staaf bestaat. Chroom, nikkel en molybdeen ziet het goed, koolstof ziet het niet. Welke verwisseling ontdek je er dus niet mee?',
          options: [
            'Rvs 304 in plaats van 316, waar molybdeen in zit',
            'Messing geleverd in plaats van brons, met zink en tin',
            'Aluminium in plaats van rvs, met chroom en nikkel',
            'Zacht staal in plaats van C45, met 0,45% koolstof',
          ],
          answer: 'Zacht staal in plaats van C45, met 0,45% koolstof',
          why: 'Zacht staal en C45 zijn allebei bijna helemaal ijzer. Alleen de koolstof verschilt, en die bepaalt of je het kunt harden. Voor dit verschil heb je een ander meetapparaat nodig, of een hardheidsproef na het harden.',
        },
        {
          lintOk: '"Close enough" is the real temptation with a value just under the standard.', q: 'Een 3.1-certificaat voor 42CrMo4 veredeld, Ø60, toont Rp0,2 = 620 MPa, terwijl de norm bij deze maat minstens 650 MPa vraagt. Wat doe je?',
          options: [
            'Accepteren: 620 ligt dicht genoeg bij 650 voor het meeste gebruik',
            'Accepteren, maar de bouten iets minder aanhalen',
            'De partij blokkeren: hij haalt de vereiste waarde niet',
            'De hardheid opnieuw meten en die gebruiken',
          ],
          answer: 'De partij blokkeren: hij haalt de vereiste waarde niet',
          why: 'De norm is hier de ondergrens, en 620 ligt eronder. “Bijna genoeg” bestaat dan niet: het ontwerp rekent op 650. Leg de partij apart, zodat niemand haar gebruikt. Daarna beslissen de engineer en de leverancier of ze terug moet.',
        },
        {
          q: 'Een klant wil van elk stalen onderdeel kunnen nagaan uit welke partij staal het komt. Elke partij heeft een nummer en een certificaat. Wat is daarvoor nodig? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Op het certificaat staat het ordernummer in plaats van het partijnummer',
            'Het partijnummer staat gestempeld of geverfd op het onderdeel',
            'Na het zagen mag het nummer weg, want het certificaat blijft geldig',
            'Het certificaat ligt met het partijnummer in het orderdossier',
            'Het nummer is te volgen van certificaat tot eindproduct',
          ],
          answers: [
            'Het partijnummer staat gestempeld of geverfd op het onderdeel',
            'Het certificaat ligt met het partijnummer in het orderdossier',
            'Het nummer is te volgen van certificaat tot eindproduct',
          ],
          why: 'Alleen het nummer verbindt het onderdeel met het certificaat. Valt het weg bij het zagen, dan kan het stuk van elke partij zijn en bewijst het papier niets meer. Vaklui noemen het partijnummer het chargenummer.',
        },
        {
          q: 'Er komen stalen staven binnen, met een map vol certificaten van de staalfabriek. Zet de controles in de goede volgorde.',
          kind: 'order',
          items: [
            'Met het nummer op de staaf het juiste certificaat zoeken',
            'Op dat certificaat lezen of het de bestelde staalsoort is',
            'De meetwaarden vergelijken met de eisen voor die soort',
            'Klopt het papier, dan met een apparaat de staaf zelf meten',
          ],
          why: 'Zonder nummer weet je niet welk papier bij de staaf hoort. En pas als je de soort weet, weet je welke eisen gelden. Het papier zegt wat de staaf hoort te zijn; de meting laat zien of er niet per ongeluk een andere staaf ligt.',
        },
      ],
      practice: [
        {
          q: 'Een kraanhaak is gebroken. Van de staalfabriek kwam ooit een certificaat mee, maar niemand kan nog vinden uit welke partij (charge) het staal van deze haak kwam. Wat is de beste verbetering van het proces?',
          options: [
            'Een extra keurder bij de proefbelasting inzetten',
            'De haken vaker laten proefbelasten',
            'Het chargenummer bij het zagen op de stukken zetten',
            'Het certificaat bij de leverancier laten bewaren',
          ],
          answer: 'Het chargenummer bij het zagen op de stukken zetten',
          why: 'Bij het zagen raakt een stuk het nummer kwijt dat op de staaf stond. Neem je het mee naar elk stuk, dan blijft de haak te volgen. Vaker proefbelasten is zinvol als je zwakke haken zoekt, maar het vertelt je niet welke andere haken van hetzelfde staal zijn.',
        },
      ],
      situation: {
        scene: 'Bij een maker van hijsmiddelen faalde een haakblok bij een proefbelasting. Tijdens het onderzoek kan niemand vinden uit welke charge staal de haak gemaakt is: de staafeinden zijn afgezaagd en weggegooid.',
        ask: 'Wat stel je voor het proces voor?',
        model: 'De traceerbaarheid brak bij de zaag. Kunnen we het overzetten van het chargenummer een vaste stap maken bij elke zaagsnede, met een eenvoudige controle, bijvoorbeeld het nummer op elk stuk slaan of op de routekaart houden? Veiligheidskritische delen moeten het nummer tot het eind dragen, en het certificaat hoort gekoppeld in het orderdossier. PMI op binnenkomend gelegeerd staal is goedkoop vergeleken met dit onderzoek. Daarna kunnen we terugzoeken naar andere delen uit dezelfde stelling.',
        rubric: [
          'Vindt het punt waar de traceerbaarheid verloren ging',
          'Stelt een standaardstap voor om het chargenummer bij elke snede over te zetten',
          'Stelt PMI of certificaatcontrole bij de goederenontvangst voor op kritisch materiaal',
        ],
      },
      sayIt: 'Leg een magazijnchef in 60 seconden uit waarom het geverfde nummer op het eind van een staaf ertoe doet.',
      terms: [
        {
          term: 'EN 10204',
          def: 'De norm voor soorten keuringsdocumenten voor metalen producten: 2.1, 2.2, 3.1 en 3.2.',
        },
        {
          term: 'Inspectiecertificaat 3.1',
          def: 'Document met uitslagen van de geleverde partij, getekend door de keurder van de maker, onafhankelijk van de productie.',
        },
        {
          term: 'Chargenummer',
          def: 'De identiteit van de smelt waar het staal uit kwam; koppelt een staaf aan zijn certificaat.',
        },
        {
          term: 'Traceerbaarheid',
          def: 'Materiaal kunnen volgen van zijn certificaat via elke stap tot het eindproduct.',
        },
        {
          term: 'PMI',
          def: 'Positive material identification: de legering ter plekke controleren, vaak met een handheld XRF-analyser.',
        },
        {
          term: 'Materiaalverwisseling',
          def: 'Een verkeerde staalsoort geleverd of gebruikt, vaak onzichtbaar omdat de soorten op elkaar lijken.',
        },
      ],
    },
    // Onderwerp: Vermoeiing en breuk
    {
      id: 'eng.mechanics.fatigue',
      gist: 'Vermoeiing breekt een onderdeel door herhaalde spanning onder de vloeigrens, meestal bij een kerf; sterker materiaal helpt weinig, de kerf wegnemen wel.',
      film: 'eng.mechanics.fatigue',
      title: 'Vermoeiing en kerfwerking',
      pre: [
        {
          q: 'Een as breekt na twee jaar in bedrijf. De berekende spanning lag altijd ruim onder de vloeigrens. Wat is het meest waarschijnlijke mechanisme?',
          options: [
            'Vermoeiing: miljoenen lastwisselingen lieten een scheur groeien',
            'Eén overbelasting die boven de vloeigrens uitkwam',
            'Het staal is zacht geworden door de warmte uit het lager ernaast',
            'Corrosie van de verflaag',
          ],
          answer: 'Vermoeiing: miljoenen lastwisselingen lieten een scheur groeien',
          why: 'De vloeigrens gaat over één keer belasten. Bij elke draai buigt de as een heel klein beetje heen en weer, en een krasje kan dan telkens iets verder scheuren. Na twee jaar zijn dat miljoenen keren. Eén te zware last had de as krom gemaakt of meteen gebroken.',
        },
      ],
      parts: [
        {
          id: 'cycles',
          title: 'Miljoenen kleine wisselingen',
          teach: [
            'Vermoeiing is volgens veel schattingen de meest voorkomende reden dat machineonderdelen breken: een belasting die miljoenen keren terugkomt, laat een kleine scheur groeien tot het onderdeel knapt, ook al blijft de spanning ruim onder de vloeigrens.\n\nElke herhaling is één lastwisseling: bij een draaiende as die doorbuigt, is één omwenteling één wisseling. Een as op 1.500 toeren per minuut krijgt meer dan 2 miljoen lastwisselingen per dag.',
          ],
          why: [
            'Bij elke wisseling schuift het metaal op microscopisch niveau een heel klein stukje, ook ruim onder de vloeigrens. Eén keer is onschuldig, maar de schade telt op tot een scheur. Een doorbuigende, draaiende as haalt zo miljoenen wisselingen per dag.',
          ],
          simpler: [
            'Denk aan een paperclip die je heen en weer buigt. Buig je hem even, dan gebeurt er niets, maar na genoeg keren breekt hij, ook al buig je nooit hard. Vermoeiing werkt zo: kleine buigingen tellen op tot een breuk.',
          ],
          ask: ['r0'],
        },
        {
          id: 'marks',
          title: 'Rustlijnen in het breukvlak',
          teach: [
            'Een vermoeiingsbreuk heeft een typisch uiterlijk. Rustlijnen, gebogen ringen zoals de lijnen die een golf op het strand achterlaat, waaieren uit vanaf het startpunt van de scheur. De scheur groeit in elke periode van draaien een stukje, en elke stop of lastverandering laat een ring achter.\n\nAan het eind is het overgebleven metaal te klein en breekt het in één keer: een ruwe, korrelige restbreuk. Een kleine restbreuk betekent dat de spanning laag was; de scheur had de tijd om te groeien.',
          ],
          why: [
            'De scheur groeit alleen terwijl de last er is. Elke periode van draaien duwt de scheurpunt een stukje verder en laat een ring achter. Wordt de rest te dun, dan geeft hij in één klap mee: de ruwe restbreuk.',
          ],
          simpler: [
            'Denk aan de ringen in een boomstam: elke ring is een periode van groei, en samen vertellen ze het verhaal vanaf het midden. Een vermoeiingsbreuk laat zo ringen zien, uitgewaaierd vanaf het punt waar de scheur begon.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curve',
          title: 'De Wöhlerkromme',
          teach: [
            'De Wöhlerkromme zet spanning uit tegen het aantal wisselingen tot breuk: hoe lager de spanning, hoe meer wisselingen een onderdeel overleeft. Veel staalsoorten hebben een vermoeiingsgrens: onder ruwweg de helft van de treksterkte halen gepolijste proefstaven 10 miljoen wisselingen, en rekent men met een oneindige levensduur.\n\nAluminium heeft geen echte grens: het bezwijkt uiteindelijk bij elke herhaalde spanning, dus ontwerpen geven een levensduur in wisselingen. Onderzoekers zien ook staal ver na 10 miljoen wisselingen nog breken; “oneindige levensduur” is een handige benadering, geen natuurwet.',
          ],
          why: [
            'Hoe lager de spanning, hoe kleiner de schade per wisseling, dus hoe meer wisselingen tot breuk. Bij staal blijft onder een drempel de schade zo klein dat er geen scheur start. Aluminium heeft zo’n drempel niet.',
          ],
          simpler: [
            'Denk aan traplopen: een trap merk je niet, maar talloze trappen maken je benen moe. En in een rustig tempo houd je het veel langer vol dan rennend. Zo hangt de levensduur van een onderdeel af van de spanning.',
          ],
          ask: ['r4'],
        },
        {
          id: 'notch',
          title: 'Kerfwerking',
          teach: [
            'Scheuren beginnen waar kerfwerking (spanningsconcentratie) optreedt: de vorm laat de spanning daar plaatselijk oplopen. Denk aan scherpe hoeken, gaten, spiebanen (keyways: de sleuf in een as voor een spie, een stalen blokje dat een tandwiel vastzet), schroefdraad, lasovergangen (waar lasmetaal en plaat elkaar raken), krassen en putcorrosie.\n\nEen klein rond gat in een brede plaat verdrievoudigt plaatselijk de spanning. Een ruime afronding waar een as dunner wordt, een glad oppervlak en kogelstralen (shot peening: stralen met staalkogeltjes, wat de huid samendrukt) kunnen de levensduur flink verlengen.',
          ],
          why: [
            'Een kerf dwingt de kracht om een bocht te maken, en bij de punt van de kerf stapelt hij zich op. Daar loopt de spanning plaatselijk veel hoger op dan in de rest, dus daar start de scheur.',
          ],
          simpler: [
            'Denk aan een chipszakje dat je opent bij het inkepinkje. Het scheurt precies daar, met weinig kracht, omdat de spanning zich bij de inkeping verzamelt. Een kerf in staal werkt zo.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'real',
          title: 'Waarom echte delen eerder breken',
          teach: [
            'De echte vermoeiingssterkte ligt veel lager dan de waarde van een gepolijste proefstaaf: ruwe oppervlakken, grotere afmetingen, corrosie en lassen halen er allemaal wat af. Een statische berekening die zegt “sterk genoeg” bewijst dus niks voor een trillend onderdeel.\n\nOp locatie vind je scheuren met penetrant (dye penetrant): een rode vloeistof die in scheuren trekt en ze laat zien op een witte laag. Breekt een onderdeel opnieuw na vervanging door een sterker exemplaar, denk dan aan vermoeiing en vraag naar de wisselingen, de trillingen en de afrondingsstraal.',
          ],
          why: [
            'Een gepolijste proefstaaf heeft geen kerven en geen ruwheid. Een echt onderdeel heeft een ruwe huid, een grote afmeting, corrosie en lassen: elk geeft een zwakke plek waar een scheur start. Zo ligt de echte grens veel lager.',
          ],
          simpler: [
            'Denk aan een touw dat langs een ruwe rand schuurt. Op papier is het even sterk, maar de schuurplek is de zwakke plek waar het gaat rafelen. Zo brengt ruwheid de vermoeiingssterkte omlaag.',
          ],
          ask: ['r3'],
        },
        {
          id: 'shaft',
          title: 'Een roerwerkas die twee keer brak',
          film: true,
          example: {
            kind: 'worked',
            text: 'De as van een roerwerk (agitator), een menger in een tank, brak in 18 maanden twee keer aan het eind van de spiebaan. Na de eerste breuk kwam er een sterkere staalsoort in; hij brak opnieuw op dezelfde plek. Het breukvlak laat rustlijnen zien die beginnen bij de scherpe hoek van de spiebaan.\n\nTwee dingen komen samen: de vloeistof duwt de roerder, de mengschoepen op de as, steeds naar één kant, dus de as buigt door en elke omwenteling wisselt trek en druk; en de scherpe hoek van de spiebaan concentreert die spanning. Een roerder uit balans laat de as bovendien trillen. De oplossing: een afgeronde spiebaan, een uitlijncontrole en een gebalanceerde roerder. Alleen sterker staal hielp weinig, want hogesterktestaal is vaak juist gevoeliger voor kerven. Hoe vaak zulke storingen terugkomen en wat dat over de installatie zegt, staat in de module Betrouwbaarheid en assetstrategie.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Kijk die rustlijnen. Hij is begonnen in de hoek van de spiebaan. Sterker staal lost geen scherpe hoek op.”',
      recall: [
        {
          q: 'Een as draagt een zware last en buigt daardoor een beetje door. Hij draait 1.500 rondjes per minuut. De last verandert nooit. Toch wordt het staal per dag miljoenen keren wisselend belast. Hoe kan dat?',
          hint: 'Zet een stip op de buitenkant van de as en draai hem langzaam rond. Wat voelt die stip onderweg?',
          options: [
            'Door het vele starten en stoppen van de draaiende as',
            'Elk rondje wordt hetzelfde stukje staal gerekt en weer ingedrukt',
            'De last wordt zwaarder naarmate de as langer draait',
            'Door de snelheid wordt de as warm, en dan zet hij steeds uit',
          ],
          answer: 'Elk rondje wordt hetzelfde stukje staal gerekt en weer ingedrukt',
          why: 'De last blijft naar beneden trekken, terwijl de as eronder doordraait. Hetzelfde stukje staal zit dus steeds even boven en even onder, en wordt gedrukt en getrokken. Elke omwenteling telt één keer. Dat zijn er ruim twee miljoen per dag, ook als de last nooit verandert.',
        },
        {
          q: 'Een draaiende as is in de loop van maanden langzaam doorgescheurd. Hoe ziet het breukvlak er dan meestal uit?',
          options: [
            'Uitgerekt en dunner geworden, met een dof, vezelig oppervlak',
            'Boogvormige lijnen vanaf één punt, en een klein ruw stuk',
            'Vlak en glanzend, met V-vormige lijnen over het hele vlak',
            'Glad en gesmolten langs de rand, met een blauwe kleur',
          ],
          answer: 'Boogvormige lijnen vanaf één punt, en een klein ruw stuk',
          why: 'De scheur groeit stap voor stap, en elke pauze laat een lijn achter, net als het water op een strand. Het ruwe stuk brak als laatste, in één keer. Uitgerekt metaal wijst op één te zware last, V-vormige lijnen op een brosse breuk.',
        },
        {
          q: 'Een draaiende as wordt miljoenen keren belast. Na maanden kan er dan een scheur ontstaan. Op welke plek van de as begint die het waarschijnlijkst?',
          options: [
            'Midden in een glad, gepolijst stuk',
            'In de scherpe hoek van een ingefreesde gleuf',
            'Diep binnenin, in het hart van het staal',
            'Op een recht, geverfd stuk van het oppervlak',
          ],
          answer: 'In de scherpe hoek van een ingefreesde gleuf',
          why: 'De kracht moet om de hoek heen en propt zich daar samen, zoals water bij een scherpe bocht. De spanning is er een paar keer zo hoog als in een glad stuk. Een ronding in die hoek maakt de as daarom veel sterker tegen trillen.',
        },
        {
          q: 'Een draaiende as scheurt steeds op de plek waar hij van dik naar dun gaat. Er kwam al een as van sterker staal in, en die scheurde na een paar maanden weer. Wat is de beste volgende stap?',
          options: [
            'Nog sterker staal kiezen en de vorm van de as zo laten',
            'De overgang ronder maken en trillingen verminderen',
            'De as vaker smeren, zodat het staal minder slijt',
            'De vorm zo laten en de as twee keer zo vaak vervangen',
          ],
          answer: 'De overgang ronder maken en trillingen verminderen',
          why: 'In een scherpe overgang hoopt de spanning zich op, en bij draaien wisselt die de hele tijd. Zo groeit een scheur, ook in sterk staal. Een ronding en minder trillen halen die twee weg. Vaker vervangen houdt de machine hooguit even op gang: de oorzaak blijft, en de volgende as kan eerder scheuren dan je denkt.',
        },
        {
          q: 'Een lab laat staafjes trillen tot ze breken, en maakt daar een grafiek van: de Wöhlerkromme. Wat leer je daarvan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Hoe kleiner de spanning, hoe langer een staafje het volhoudt',
            'Aluminium houdt een kleine spanning eindeloos vol',
            'Glad gepolijst staal lijkt een kleine spanning eindeloos vol te houden',
            'Hoe groter de spanning, hoe langer een staafje het volhoudt',
            'Eindeloos volhouden is een benadering, geen natuurwet',
          ],
          answers: [
            'Hoe kleiner de spanning, hoe langer een staafje het volhoudt',
            'Glad gepolijst staal lijkt een kleine spanning eindeloos vol te houden',
            'Eindeloos volhouden is een benadering, geen natuurwet',
          ],
          why: 'Bij veel staal loopt de lijn op het eind vlak: de vermoeiingsgrens. Bij aluminium blijft hij dalen. Reken je niet rijk: een echt onderdeel heeft krassen en roest, en krijgt soms een klap. Dan kan het onder die grens toch scheuren.',
        },
        {
          q: 'Een beugel trilt mee met een motor. De leverancier laat een berekening zien voor een last die stilhangt: de beugel is sterk genoeg. Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Akkoord gaan, want de spanning blijft onder de vloeigrens',
            'Een sterkere staalsoort kiezen en de vorm zo laten',
            'De beugel dikker maken, zodat de spanning daalt',
            'Vragen hoe vaak en hoe ver de spanning schommelt',
          ],
          answer: 'Vragen hoe vaak en hoe ver de spanning schommelt',
          close: 'De beugel dikker maken, zodat de spanning daalt',
          why: 'Trillen kan een beugel laten scheuren bij een spanning die in rust geen kwaad kan. Dikker maken is goed als blijkt dat de spanning te ver schommelt. Maar dat weet je nog niet, en bij een scherpe hoek of las helpt een zachtere overgang vaak meer.',
        },
      ],
      practice: [
        {
          q: 'Een as is na jaren draaien langzaam doorgescheurd. Je bekijkt het breukvlak, en ook een proef die een lab met hetzelfde staal deed. Wat zegt elk van deze drie?',
          kind: 'match',
          pairs: [
            ['Een deel van het breukvlak is ruw en korrelig', 'Hier brak het laatste metaal in één klap'],
            ['Dat ruwe deel is maar klein', 'De last was licht en de scheur groeide lang'],
            ['Het lab gebruikte een glad gepolijst staafje', 'De echte as houdt minder vol dan de proef'],
          ],
          why: 'De scheur groeit langzaam en laat een glad vlak achter; de rest breekt ruw af. Is die rest klein, dan kon weinig metaal de last nog dragen. Een echte as heeft krassen en hoeken waar een scheur kan beginnen, een gepolijst staafje niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsklant. De lassen in het frame van een transportband scheuren om de paar maanden. Elke keer slijpt een lasser de scheur uit en last hem opnieuw.',
        ask: 'Wat vraag je?',
        model: 'Waar beginnen de scheuren precies: bij de overgang van de las, en steeds op dezelfde plek? Wat laat dat frame steeds weer trillen of belast het herhaaldelijk: een aandrijving, een rol uit balans, een start-stopcyclus? Hoeveel wisselingen per dag zijn dat? Opnieuw lassen zet de scheur terug op nul, maar niet de oorzaak; kunnen we de trilling verminderen, de las weghalen uit de spanningspiek, of een knieplaat (gusset), een verstijvingsplaat, met vloeiende overgangen toevoegen?',
        rubric: [
          'Herkent steeds terugkerende scheuren bij lassen als waarschijnlijke vermoeiing',
          'Vraagt naar de bron en de frequentie van de herhaalde belasting',
          'Stelt een ontwerp- of trillingsoplossing voor in plaats van alleen opnieuw lassen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat vermoeiing is, en waarom een sterker onderdeel niet altijd helpt.',
      terms: [
        {
          term: 'Vermoeiing',
          def: 'Bezwijken door een scheur die groeit onder herhaalde belasting, onder de vloeigrens.',
        },
        {
          term: 'Lastwisseling',
          def: 'Eén herhaling van een wisselende belasting; bij een doorbuigende, draaiende as één omwenteling.',
        },
        {
          term: 'Rustlijnen',
          def: 'Gebogen ringen op een vermoeiingsbreuk, die uitwaaieren vanaf het startpunt van de scheur.',
        },
        {
          term: 'Wöhlerkromme',
          def: 'Spanning uitgezet tegen het aantal wisselingen tot breuk (S-N-curve).',
        },
        {
          term: 'Vermoeiingsgrens',
          def: 'De spanning waaronder veel staalsoorten 10 miljoen wisselingen halen, en men met een oneindige levensduur rekent; aluminium heeft er geen.',
        },
        {
          term: 'Kerfwerking',
          def: 'Een plaatselijke spanningspiek bij een gat, hoek, spiebaan of lasovergang.',
        },
      ],
    },
    {
      id: 'eng.mechanics.fracture',
      gist: 'Het breukvlak vertelt hoe een onderdeel bezweek: insnoering wijst op taaie overbelasting, rustlijnen op vermoeiing; houd de helften droog en apart voor het lab.',
      title: 'Een gebroken onderdeel lezen',
      pre: [
        {
          lintOk: 'Hydrogen embrittlement is a neighbouring failure mode of bolts from the same module.', q: 'Een stalen bout is gebroken. Het breukvlak is dof grijs en vezelig, en de bout is vlak naast de breuk zichtbaar dunner. Wat is er waarschijnlijk gebeurd?',
          options: [
            'Vermoeiing over vele maanden van trilling en last',
            'Brosse breuk in de kou, zonder enige waarschuwing',
            'Waterstofbrosheid na het galvaniseren',
            'Taaie overbelasting: één keer te zwaar',
          ],
          answer: 'Taaie overbelasting: één keer te zwaar',
          why: 'Voordat taai staal breekt, rekt het uit als kauwgom en wordt het dunner. Dat kan alleen bij één veel te zware last. Een bout die door trillen langzaam scheurt of in de kou ineens breekt, houdt bijna zijn eigen dikte.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Het breukvlak vertelt',
          teach: [
            'Het breukvlak, het vlak van de breuk, vertelt hoe een onderdeel bezweek. Fractografie is de studie ervan, van het blote oog en de loep tot een elektronenmicroscoop in een lab.\n\nDrie basistypen: een overbelastingsbreuk, één last die te hoog was voor het deel; een vermoeiingsbreuk, een scheur die groeide onder herhaalde lasten; en breuk geholpen door de omgeving, zoals corrosie of waterstof. Elk laat zijn eigen sporen achter.',
          ],
          why: [
            'Een breuk is het einde van een proces, en dat proces laat sporen na op het vlak. Een eenmalige overbelasting, een scheur die groeit en een aantasting door de omgeving breken het metaal elk op een eigen manier.',
          ],
          simpler: [
            'Denk aan een röntgenfoto bij de dokter. De arts ziet aan de breuklijn of het bot door een klap brak of door een stressbreuk van lang lopen. Een breukvlak in metaal vertelt zo hoe het onderdeel bezweek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ductile',
          title: 'Taai of bros overbelast',
          teach: [
            'Een taaie overbelastingsbreuk toont insnoering, het deel werd dunner voordat het brak, en een dof, grijs, vezelig vlak. Een ronde staaf breekt vaak als kom en kegel (cup and cone): de ene helft hol, de andere puntig.\n\nEen brosse overbelastingsbreuk is vlak, vaak glanzend of korrelig, met nauwelijks vervorming. Chevronlijnen, V-vormige richels op het vlak, wijzen terug naar waar de scheur begon, als pijlen.',
          ],
          why: [
            'Taai metaal rekt eerst en wordt dunner voor het scheurt, dus ontstaat insnoering en een vezelig vlak. Bros metaal rekt niet, en de scheur snelt met een vlak vlak door. De V-richels wijzen terug naar het startpunt.',
          ],
          simpler: [
            'Denk aan natte klei en een droge kleiklomp. Trek je aan de natte klei, dan wordt hij dun en rekt hij uit. De droge klomp breekt plat zonder te rekken. Taai en bros staal gedragen zich zo.',
          ],
          ask: ['r3'],
        },
        {
          id: 'fatigue',
          title: 'Vermoeiing lezen',
          model: { id: 'eng.mechanics.fracture.fatigue', after: 0 },
          teach: [
            'Een vermoeiingsbreuk toont rustlijnen die uitwaaieren vanaf het begin, en een ruwe restbreuk waar de rest in één keer brak. De grootte van die restbreuk toont de last: klein betekent een lage nominale spanning en een lange levensduur; groot betekent een hoge spanning.\n\nRatchetlijnen (ratchet marks), kleine trapjes aan de rand tussen meerdere scheurstarts, wijzen op meerdere startpunten: een hoge spanning of een scherpe kerfwerking rondom, zoals een scherpe asovergang.',
          ],
          why: [
            'Een grote last laat de scheur snel groeien tot een grote rest breekt, een kleine last laat hem lang groeien. De restbreuk is dus een maat voor de spanning. Meerdere startpunten wijzen op een hoge spanning of scherpe kerf rondom.',
          ],
          simpler: [
            'Denk aan een ruit waar een steentje tegenaan vloog. Raakt een steentje de ruit, dan ontstaat een ster van scheuren. Zie je meerdere sterren, dan raakten meerdere steentjes de ruit. Zo wijzen ratchetlijnen op meerdere startpunten.',
          ],
          example: {
            kind: 'worked',
            text: 'De aandrijfas van een transportband brak na 14 maanden. Achter de tandwielkast draait de as zo’n 58 tpm, 24 uur per dag: in 14 maanden zijn dat ongeveer 35 miljoen lastwisselingen.\n\nHet breukvlak toont rustlijnen vanaf één startpunt aan het eind van een spiebaan en een kleine restbreuk, zo’n 15% van de doorsnede. Lezing: één scheurstart, een lage nominale spanning, lang gegroeid. Dat wijst naar de hoek van de spiebaan en een buigbelasting, misschien een slecht uitgelijnde koppeling, niet naar te zwak materiaal.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'aid',
          title: 'Eerste hulp bij een breuk',
          teach: [
            'Eerste hulp bij een gebroken onderdeel telt meer dan de analyse. Houd beide helften droog en zet ze niet tegen elkaar: dan beschadigen de vlakken. Niet staalborstelen, schoonmaken of oliën. Fotografeer het deel ter plekke voordat het eruit gaat.\n\nNoteer de draaiuren, de last en alles wat ongewoon was voor de breuk, en bewaar een zusterdeel (sister part), een heel onderdeel uit dezelfde partij, om te vergelijken. Een lab kan alleen lezen wat er over is.',
          ],
          why: [
            'De fijne sporen op het vlak zijn dun en breekbaar. Aanraking, borstel of olie wist ze. De breuk laat zich niet opnieuw lezen, dus je bewaart hem zoals hij is en legt vast wat er voor de breuk gebeurde.',
          ],
          simpler: [
            'Denk aan een vaas die in stukken is gevallen en die je wilt lijmen. Je zet de scherven niet tegen elkaar, want dan schuren de randen. Zo bewaar je ook een gebroken as: droog, apart en met foto’s.',
          ],
          ask: ['r2'],
        },
        {
          id: 'lab',
          title: 'Het lab en de scherpe vraag',
          teach: [
            'Een schadeonderzoek in een lab voegt meestal een hardheidsmeting toe, een blik door de microscoop op de structuur van het staal, en een chemische analyse, om te zien of materiaal en warmtebehandeling klopten. Houd rekening met dagen tot weken, en kosten vaak in de lage duizenden euro’s.\n\nDe module Betrouwbaarheid en assetstrategie laat zien of storingen toevallig zijn of door slijtage komen. Hier leer je één gebroken deel lezen. De scherpe vraag: “Waar begon de scheur, en waarom daar?”',
          ],
          why: [
            'Een lab leest wat de breuk zelf niet toont: de hardheid, de structuur en de samenstelling. Het kost tijd en geld, maar zonder weet je niet of het materiaal, de warmtebehandeling of het ontwerp de oorzaak was.',
          ],
          simpler: [
            'Denk aan een tuinman met een zieke plant. De bladeren vertellen iets, maar een grondmonster laat zien wat de bladeren niet tonen. Het duurt langer, maar het wijst naar de echte oorzaak. Een lab doet dat voor een gebroken onderdeel.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Niet aan het breukvlak komen. Beide helften in een zak, foto’s maken, en zoek een zusteras uit dezelfde partij.”',
      recall: [
        {
          q: 'Een as is langzaam doorgescheurd. Pas toen er nog maar een klein stukje heel was, brak dat in één keer. Wat zegt dat over de belasting?',
          options: [
            'De last was zwaar, en de scheur groeide snel',
            'De last was licht, en de scheur groeide lang door',
            'De last kwam in één harde klap op de as',
            'De last was te licht om de as te laten scheuren',
          ],
          answer: 'De last was licht, en de scheur groeide lang door',
          why: 'Een klein stukje staal kon de last nog dragen, dus zo zwaar was die niet. Bij een zware last breekt de as al als er nog veel heel is. Je ziet dat aan het ruwe deel van het breukvlak: de restbreuk.',
        },
        {
          q: 'Een as is langzaam doorgescheurd op de plek waar hij dunner wordt. Rondom de rand van het breukvlak zie je veel kleine treden: op al die plekken begon een scheur. Wat zegt dat over de oorzaak?',
          hint: 'Hoe zou het breukvlak eruitzien bij elk van deze oorzaken?',
          options: [
            'De spanning was daar hoog, zoals bij een scherpe hoek',
            'De spanning was laag, maar werkte heel lang door',
            'Er zat een foutje in het staal, waar het begon',
            'De as kreeg een harde klap en brak toen meteen',
          ],
          answer: 'De spanning was daar hoog, zoals bij een scherpe hoek',
          why: 'Bij lage spanning of een foutje in het staal wint één zwakke plek en krijg je één scheur. Beginnen er veel tegelijk, dan was de hele rand te zwaar belast. Een ruimere ronding op die overgang haalt de spanning omlaag. De treden heten ratchetlijnen.',
        },
        {
          q: 'Een as in een tandwielkast is net gebroken. Wat moeten de monteurs eerst met de twee helften doen?',
          options: [
            'Ze tegen elkaar zetten om te zien of ze passen',
            'Ze eerst schoonborstelen',
            'Droog en apart houden, en ze fotograferen',
            'Ze oliën tegen roest, tot het lab ze ziet',
          ],
          answer: 'Droog en apart houden, en ze fotograferen',
          why: 'Op het breukvlak staan fijne lijntjes die laten zien waar en hoe de breuk begon. Tegen elkaar duwen of borstelen wrijft ze weg, en olie bedekt ze. Roest ook, dus houd de stukken droog. Een foto kan altijd, en die heb je maar vast.',
        },
        {
          lintOk: 'Ripples on a weld bead do show the direction of welding, so this is a real mix-up with chevron marks.', q: 'Een stalen onderdeel is in de kou in één klap gebroken. Op het breukvlak zie je een rij V-vormige lijnen. Wat laten die zien?',
          options: [
            'Hoe vaak het onderdeel belast is',
            'Hoe hard het staal aan de buitenkant is',
            'In welke richting er gelast is',
            'Op welke plek de breuk begon',
          ],
          answer: 'Op welke plek de breuk begon',
          why: 'De punten van de V’s wijzen terug naar het startpunt, als pijltjes. Daar zoek je de oorzaak: een kras, een lasfout of een scherpe hoek. Deze lijnen heten chevronlijnen en horen bij bros staal.',
        },
        {
          q: 'Een as is gebroken. Je kijkt met een monteur naar het breukvlak om te begrijpen wat er gebeurd is. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De as kan zijn gebroken door één veel te zware belasting',
            'Vermoeiing betekent dat één klap in de kou de as brak',
            'Vermoeiing betekent dat een scheur groeide door steeds herhaalde belasting',
            'Roest kan hebben meegeholpen',
            'Zonder lab valt er aan het breukvlak niets te zien',
          ],
          answers: [
            'De as kan zijn gebroken door één veel te zware belasting',
            'Vermoeiing betekent dat een scheur groeide door steeds herhaalde belasting',
            'Roest kan hebben meegeholpen',
          ],
          why: 'De drie basistypen zijn overbelasting door één te hoge last, vermoeiing door herhaalde lasten, en breuk geholpen door de omgeving. Het breukvlak vertelt al veel voordat een lab eraan te pas komt.',
        },
        {
          q: 'Een leverancier zegt: “Dat labonderzoek kost duizenden euro’s, we vervangen de as gewoon.” Wat is de beste reactie?',
          options: [
            'Akkoord, een nieuwe as is goedkoper dan het onderzoek van het breukvlak',
            'Eerst vragen waar de scheur begon en waarom daar, anders breekt de volgende as ook',
            'Een sterkere as bestellen en het ontwerp laten zoals het is',
            'De gebroken as vooral netjes schoonmaken en bewaren',
          ],
          answer: 'Eerst vragen waar de scheur begon en waarom daar, anders breekt de volgende as ook',
          why: 'De as brak door iets: een scherpe hoek, een krasje, een te zware last. Weet je dat niet, dan zet je een nieuwe as in dezelfde situatie. Gewoon vervangen is verdedigbaar als de as al jaren over zijn levensduur was en een breuk weinig kwaad doet.',
        },
      ],
      practice: [
        {
          q: 'Drie stalen onderdelen zijn gebroken. Je kijkt naar het breukvlak van elk. Wat is er waarschijnlijk gebeurd?',
          kind: 'match',
          pairs: [
            ['Dunner geworden bij de breuk, dof en vezelig', 'Eén keer veel te zwaar belast'],
            ['V-vormige lijnen op een vlak breukvlak', 'In één klap gebroken; de V’s wijzen naar het begin'],
            ['Kleine treden rondom de rand', 'Scheuren begonnen op meerdere plekken'],
          ],
          why: 'Taai staal rekt uit voor het breekt en wordt dus dunner. Bros staal krijgt daar geen tijd voor, en de breuk schiet vanaf één punt weg. Bij treden groeiden meerdere scheuren naar elkaar toe, en waar ze samenkomen zie je een randje.',
        },
      ],
      situation: {
        scene: 'Bij een mengvoerfabriek brak ’s nachts de as van een jakobsladder (bucket elevator). De ochtendploeg heeft de stukken al schoongemaakt, in de schrootbak gegooid en een nieuwe as gemonteerd. De fabrieksmanager vraagt je waarom het steeds gebeurt.',
        ask: 'Wat vraag en stel je voor?',
        model: 'Kunnen we de stukken terughalen uit de schrootbak, ook al zijn ze schoongemaakt? Waar begon de scheur: bij een spiebaan, een asovergang, een las? Waren er rustlijnen en een kleine restbreuk, of was het één overbelasting? Hoeveel uur draaide de as, en wat veranderde er vooraf? Spreek voor de volgende keer een eenvoudige regel af: een gebroken deel gaat in een zak met label en foto’s, niet in de bak, en iemand die er verstand van heeft kijkt ernaar voordat het weg mag.',
        rubric: [
          'Probeert het bewijs terug te halen en leest het startpunt en het breuktype',
          'Vraagt naar draaiuren en wijzigingen voor de breuk',
          'Stelt een standaard voor om gebroken delen te bewaren',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit waarom je een gebroken onderdeel nooit schoonmaakt of in elkaar past voordat iemand ernaar gekeken heeft.',
      terms: [
        {
          term: 'Breukvlak',
          def: 'Het vlak van een breuk; de sporen erop laten zien hoe en waar het deel bezweek.',
        },
        {
          term: 'Fractografie',
          def: 'De studie van breukvlakken, van het blote oog tot de elektronenmicroscoop.',
        },
        {
          term: 'Overbelastingsbreuk',
          def: 'Een breuk door één last die te hoog was voor het deel; taai met insnoering, of bros en vlak.',
        },
        {
          term: 'Chevronlijnen',
          def: 'V-vormige richels op een brosse breuk die terugwijzen naar waar de scheur begon.',
        },
        {
          term: 'Ratchetlijnen',
          def: 'Kleine trapjes aan de rand van een vermoeiingsbreuk tussen meerdere scheurstarts.',
        },
        {
          term: 'Zusterdeel',
          def: 'Een heel onderdeel uit dezelfde partij, bewaard om met het gebroken deel te vergelijken.',
        },
      ],
    },
    {
      id: 'eng.mechanics.snlife',
      gist: 'Bij gelaste staaldetails (helling 3) geeft 20% minder spanningswijdte ongeveer twee keer de levensduur; Miner telt schade op tot D = 1.',
      title: 'Vermoeiingslevensduur berekenen',
      pre: [
        {
          q: 'Een onderdeel trilt met dezelfde spanningsslag als eerst, maar nu komt er een constante trekspanning bovenop. Wat gebeurt er met de vermoeiingslevensduur?',
          options: [
            'Die wordt korter, want trek maakt scheuren open',
            'Die blijft gelijk, want de slag telt',
            'Die wordt langer, want het deel staat strak',
            'Die wordt onbeperkt, want de last is rustiger',
          ],
          answer: 'Die wordt korter, want trek maakt scheuren open',
          why: 'Bij niet-gelaste delen verlaagt een trekkende middenspanning de spanningsslag die een deel overleeft (Goodman en vergelijkbare regels).',
        },
      ],
      parts: [
        {
          id: 'range',
          title: 'Wijdte, amplitude en midden',
          model: { id: 'eng.mechanics.snlife.range', after: 0 },
          teach: [
            'Een vermoeiingsberekening begint bij de spanningscyclus. De spanningswijdte (stress range) Δσ is het verschil tussen de hoogste en laagste spanning: σmax − σmin. De spanningsamplitude is de helft daarvan, en de middenspanning (mean stress) is het midden: (σmax + σmin) / 2.\n\nEen as die van −100 naar +100 MPa slingert, heeft een wijdte van 200, een amplitude van 100 en een middenspanning van 0. Een bout die van 400 naar 460 gaat, heeft een wijdte van maar 60 maar een hoge middenspanning.',
          ],
          why: [
            'Een spanningscyclus heeft een hoogste en een laagste punt. Het verschil is de wijdte, de helft daarvan de amplitude, en het midden de middenspanning. Dezelfde wijdte kan bij een ander midden horen, met andere schade.',
          ],
          simpler: [
            'Denk aan eb en vloed. Het verschil tussen laagste en hoogste waterstand is de wijdte, het midden is het gemiddelde peil. Havens kunnen dezelfde wijdte hebben maar een heel ander midden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mean',
          title: 'Middenspanning en lassen',
          teach: [
            'Bij niet-gelaste delen verlaagt een trekkende middenspanning de amplitude die een deel overleeft; de Goodman-lijn is de klassieke correctie. Een drukkende middenspanning helpt, daarom gaan kogelgestraalde delen en gerolde schroefdraad langer mee.\n\nLassen gedragen zich anders: ze bevatten trekkende restspanningen (residual stresses) tot rond de vloeigrens, dus normen voor lassen gebruiken alleen de spanningswijdte en negeren de middenspanning.',
          ],
          why: [
            'Een trekkende middenspanning houdt scheurtjes open, dus ze groeien sneller. Drukspanning sluit ze. Lassen hebben van het afkoelen al trekspanning tot de vloeigrens, dus de middenspanning doet er niet meer toe.',
          ],
          simpler: [
            'Denk aan een tentdoek dat al strak staat: kleine windstoten doen daar meer schade dan op een slap doek. Zo maakt een trekkende middenspanning de wisselingen schadelijker. Drukspanning werkt als een slap doek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'slope',
          title: 'De S-N-curve en de helling',
          teach: [
            'Op een dubbellogaritmische grafiek is de S-N-curve bijna een rechte lijn: N = Nref × (Sref / S)^m. De helling m zegt hoe gevoelig de levensduur is voor spanning. Voor gelaste staaldetails is m = 3: 20% minder spanning geeft ongeveer twee keer de levensduur. Gladde, verspaande delen hebben een vlakkere curve, een grotere m, dus nog gevoeliger.\n\nDe vermoeiingslevensduur is het aantal lastwisselingen dat een deel bij een spanningsniveau overleeft, afgelezen van die curve.',
          ],
          why: [
            'Op een dubbellogaritmische grafiek is de curve een rechte lijn. De helling zegt hoe sterk de levensduur met de spanning verandert. Bij helling 3 geeft een kleine daling van de spanning een flinke winst in wisselingen.',
          ],
          simpler: [
            'Denk aan een gloeilamp op iets minder spanning: hij gaat veel langer mee. Een kleine verlaging geeft een grote winst in levensduur. Een S-N-curve zegt hoe groot die winst is bij een onderdeel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'miner',
          title: 'Schade optellen volgens Miner',
          model: { id: 'eng.mechanics.snlife.miner', after: 0 },
          teach: [
            'Echte delen krijgen een mix van lasten: veel kleine wisselingen en een paar grote. De regel van Miner (Palmgren-Miner) telt de schade op: per niveau aantal wisselingen / wisselingen tot breuk, opgeteld tot D. Bij D = 1 wordt breuk voorspeld.\n\nHet is een grove regel: proeven laten breuken zien ergens tussen ongeveer D = 0,3 en 3, en de volgorde van de lasten telt. Sommige ontwerpers gebruiken D = 0,5 voor de zekerheid; normen gebruiken D = 1 met veiligheidsfactoren op de spanning.',
          ],
          why: [
            'Elke wisseling gebruikt een stukje van de levensduur van dat spanningsniveau. Wisselingen gedeeld door wisselingen tot breuk geeft dat stukje, en de stukjes tellen op. Bij het totaal D = 1 is het deel op, bij benadering.',
          ],
          simpler: [
            'Denk aan een bidon die je telkens met slokjes leegdrinkt: kleine slokken en soms een grote. Elke slok maakt hem een stukje leger. Zo verbruikt elk lastniveau een deel van de levensduur, tot de bidon leeg is.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'marin',
          title: 'Waarom het slechts een schatting is',
          teach: [
            'De vermoeiingsgrens van gepolijste proefstaven gaat voor echte delen omlaag: de Marin-factoren uit Shigley verlagen hem voor oppervlakteruwheid, grootte, belastingsoort, temperatuur en betrouwbaarheid. Een verspaand oppervlak verliest meestal 10 tot 30%, meer bij sterker staal; een ruw gesmeed oppervlak soms meer dan de helft.\n\nEen vermoeiingsberekening heeft dus grote onzekerheid: een factor twee in levensduur is normaal. Engineers discussiëren minder over de formule dan over het lastspectrum (load spectrum). De scherpe vraag: “Waar komen de lastgegevens vandaan: gemeten of aangenomen?”',
          ],
          why: [
            'Een proefstaaf is glad, klein en bij kamertemperatuur gemaakt. Een echt deel heeft een ruwe huid, een grote afmeting, een andere temperatuur en een minder zeker lastspectrum. Elke afwijking verlaagt de grens, dus de onzekerheid blijft groot.',
          ],
          simpler: [
            'Denk aan het verbruik van een auto volgens de fabriek. Op de weg met een dakkoffer en regen ligt het hoger. Zo is een levensduur uit de berekening een schatting die in het echt kan afwijken.',
          ],
          example: {
            kind: 'faded',
            text: 'Een gelast machinedeel volgt de S-N-lijn N = 2.000.000 × (80 / Δσ)³. Per jaar krijgt het 200.000 wisselingen van 120 MPa (starts en stops) en 1.000.000 wisselingen van 80 MPa (normaal draaien). Bij 120 MPa overleeft het 592.593 wisselingen, dus de starts en stops geven 0,34 schade per jaar. Normaal draaien geeft 0,50. Samen is dat 0,84 schade per jaar.',
            ask: 'Hoe lang gaat het deel ongeveer mee, en wat levert meer levensduur op: een sterkere staalsoort of minder starts en stops?',
            reveal: 'Bij D = 0,84 per jaar is de levensduur ongeveer 1 / 0,84 = 1,2 jaar. De starts en stops doen 40% van de schade, hoewel ze maar een zesde van de wisselingen zijn.\n\nMinder stops of een zachtere start levert meer levensduur op dan een sterker materiaal, want de S-N-lijn hangt vooral af van de spanningswijdte.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De normale last is onschuldig. Het zijn de starts en stops: vijftig per dag op vol koppel vreten het grootste deel van de levensduur op.”',
      recall: [
        {
          q: 'Bij een las telt de schommeling van de spanning zwaar: half zo groot geeft een acht keer zo lang leven. Door een nieuw ontwerp schommelt de spanning 20% minder. Wat doet dat ongeveer met de levensduur?',
          options: [
            'Die wordt 20% langer',
            'Die wordt ongeveer twee keer zo lang',
            'Die wordt ook acht keer zo lang',
            'Die levensduur blijft gelijk',
          ],
          answer: 'Die wordt ongeveer twee keer zo lang',
          why: 'Elke wisseling doet nu 0,8 × 0,8 × 0,8, dus ongeveer de helft, van de schade. Een kleine verbetering in het ontwerp levert dus veel op. Andersom ook: 20% meer schommeling kost je meer dan een derde van de levensduur.',
        },
        {
          q: 'Een onderdeel kan 1 miljoen kleine wisselingen in belasting aan, maar slechts 10.000 grote. Dit jaar kreeg het er 200.000 kleine en 5.000 grote. Welke van de twee soorten heeft het meest van de levensduur opgemaakt?',
          hint: 'Kijk per soort welk deel al gebruikt is van wat het onderdeel volhoudt.',
          options: [
            'De kleine, want daarvan waren er veertig keer zoveel',
            'Allebei evenveel, want veel kleine wegen op tegen weinig grote',
            'De grote, want kleine wisselingen maken niets op',
            'De grote, want die maakten de helft op en de kleine een vijfde',
          ],
          answer: 'De grote, want die maakten de helft op en de kleine een vijfde',
          why: '5.000 van de 10.000 grote is de helft. 200.000 van de 1 miljoen kleine is een vijfde. Samen is dat 70%, en bij 100% verwacht je een breuk. Dit heet de regel van Miner. Kleine wisselingen tellen dus wel mee, maar het gaat om hun deel, niet om hun aantal.',
        },
        {
          q: 'De spanning in een as gaat steeds op en neer tussen 50 en 150 MPa. Je beschrijft dat met het gemiddelde en met de amplitude: hoe ver de spanning van dat gemiddelde afwijkt. Welke twee getallen zijn dat?',
          options: [
            'Gemiddeld 50 MPa, amplitude 100 MPa',
            'Gemiddeld 100 MPa, amplitude 150 MPa',
            'Gemiddeld 100 MPa, amplitude 50 MPa',
            'Gemiddeld 100 MPa, amplitude 100 MPa',
          ],
          answer: 'Gemiddeld 100 MPa, amplitude 50 MPa',
          why: 'Het midden tussen 50 en 150 is 100, en vandaar gaat het 50 omhoog en 50 omlaag. Het hele verschil van 100 heet de spanningswijdte. Vraag dus altijd welke van de twee iemand bedoelt, anders zit je er een factor twee naast.',
        },
        {
          q: 'Een engineer telt met de regel van Miner op hoeveel van de levensduur alle trillingen samen opmaken. Aan het eind van de geplande tijd komt hij op 90% uit. Hij zegt: “Onder de 100, dus het houdt.” Wat is het beste antwoord?',
          options: [
            '“Dat is krap, want deze som kan er flink naast zitten.”',
            '“Dat klopt, want er is nog 10% van de levensduur over.”',
            '“Dat klopt, want onder de 100% is er geen schade.”',
            '“Dat klopt niet, want de zwaarste last bepaalt de levensduur.”',
          ],
          answer: '“Dat is krap, want deze som kan er flink naast zitten.”',
          why: 'De regel is grof. In proeven braken delen soms al bij een som van 30%, en andere pas bij 300%. De volgorde van de lasten telt ook, en die zit niet in de som. De laatste 10% is dus geen echte marge. Daarom plannen sommige ontwerpers tot 50%, of rekenen ze met extra veiligheid op de spanning.',
        },
        {
          q: 'Een deel van een trillende machine brak te vroeg. Behalve het trillen trok er ook steeds een vaste kracht aan. Het team bespreekt hoe het volgende deel langer meegaat. Wie heeft gelijk? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“In een las blijft na het lassen geen spanning achter”',
            '“Vaste trek verkort het leven van een deel zonder lassen”',
            '“Vast samendrukken is even slecht als vaste trek”',
            '“Kogelstralen helpt: dat drukt het oppervlak samen”',
            '“Bij een las rekent de norm met hoeveel de kracht schommelt”',
          ],
          answers: [
            '“Vaste trek verkort het leven van een deel zonder lassen”',
            '“Kogelstralen helpt: dat drukt het oppervlak samen”',
            '“Bij een las rekent de norm met hoeveel de kracht schommelt”',
          ],
          why: 'Trek houdt een scheur open, druk houdt hem dicht. In een las zit na het afkoelen al veel trek. Wat er van buiten bij komt, maakt dan weinig meer uit, en daarom laten de normen dat bij lassen weg.',
        },
        {
          q: 'Een collega geeft een vermoeiingslevensduur voor een as, zonder te zeggen waar de belastingen vandaan komen. Wat is de beste vervolgvraag?',
          options: [
            'Hoeveel decimalen geeft de S-N-curve in de berekening?',
            'Welke staalsoort heb je gekozen voor de lastwisselingen?',
            'Zijn de lastgegevens gemeten of geschat?',
            'Welke rekenmachine heb je gebruikt voor de wisselingen?',
          ],
          answer: 'Zijn de lastgegevens gemeten of geschat?',
          why: 'De grootste onzekerheid zit in het lastspectrum, niet in de formule. Vraag dus waar de lastgegevens vandaan komen: gemeten of geschat.',
        },
      ],
      practice: [
        {
          q: 'Een onderdeel krijgt herhaalde lasten van verschillende grootte. Je wilt weten hoeveel van zijn levensduur dat opmaakt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Per lastniveau bepalen hoe ver de spanning schommelt',
            'Bij elke schommeling aflezen na hoeveel wisselingen het breekt',
            'De wisselingen die het krijgt delen door dat aantal tot breuk',
            'Die delen van alle lastniveaus bij elkaar optellen',
          ],
          why: 'Eerst de spanningswijdte per niveau, dan de wisselingen tot breuk uit de S-N-curve, dan de verhouding met het werkelijke aantal, en tot slot optellen. De som heet D.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsfabriek zegt een vermoeiingsberekening van de machinebouwer dat de nieuwe grijperarm van de robot “22 jaar” meegaat. De fabriek wil de robotsnelheid verdubbelen voor meer output.',
        ask: 'Wat vraag je?',
        model: 'Dubbele snelheid geeft dubbel zoveel wisselingen per jaar, dus bij dezelfde spanning halveert de levensduur ongeveer, naar 11 jaar. Maar sneller bewegen betekent ook hogere versnellingen en dus hogere spanningen: met m = 3 halveert 26% meer spanning de levensduur nog een keer. Welk lastspectrum zat in de berekening: gemeten of aangenomen? Kan de bouwer opnieuw rekenen met de nieuwe snelheid en versnellingen? En hoe controleren we: een inspectie op scheuren bij de las of klem na de eerste maanden?',
        rubric: [
          'Ziet dat meer wisselingen per jaar de levensduur in jaren verkort',
          'Merkt op dat hogere versnellingen de spanning verhogen, wat de levensduur sterk verkort',
          'Vraagt om een herberekening met echte lasten en een inspectieplan',
        ],
      },
      sayIt: 'Leg een operations manager in 60 seconden uit waarom een vermoeiingslevensduur van “22 jaar” geen belofte is.',
      terms: [
        {
          term: 'Spanningswijdte',
          def: 'Δσ: het verschil tussen de hoogste en laagste spanning in een lastwisseling.',
        },
        {
          term: 'Spanningsamplitude',
          def: 'De helft van de spanningswijdte: hoe ver de spanning vanuit het midden uitslaat.',
        },
        {
          term: 'Middenspanning',
          def: 'Het midden van de spanningscyclus; een trekkende middenspanning verlaagt de vermoeiingssterkte van niet-gelaste delen.',
        },
        {
          term: 'Vermoeiingslevensduur',
          def: 'Het aantal lastwisselingen dat een deel bij een gegeven spanningsniveau overleeft.',
        },
        {
          term: 'Regel van Miner',
          def: 'Telt vermoeiingsschade op over lastniveaus: de som van wisselingen / wisselingen tot breuk; breuk voorspeld bij D = 1.',
        },
      ],
    },
    {
      id: 'eng.mechanics.weldfatigue',
      gist: 'Bij gelaste details tellen de detailcategorie en de spanningswijdte, niet de staalsoort; met helling 3 is de levensduur 2 miljoen × (FAT / Δσ)³.',
      title: 'Vermoeiing van gelaste constructies',
      pre: [
        {
          q: 'Een gelast frame trilt jarenlang en krijgt een scheur bij een las. Het frame staat droog binnen en het lasmetaal is even sterk als de plaat. Wat is de belangrijkste reden dat het juist daar begint?',
          options: [
            'De las is zachter, en rekt daardoor bij trillen telkens uit',
            'De verf hecht minder op de las, en daar begint roest',
            'De plaat is naast de las dunner, en draagt daar minder',
            'De rand van de las is scherp, en daar loopt spanning op',
          ],
          answer: 'De rand van de las is scherp, en daar loopt spanning op',
          why: 'De overgang van las naar plaat is scherp, dus daar loopt de spanning plaatselijk op. Ook blijft er na het afkoelen trekspanning achter, en er zitten vaak kleine foutjes. Roest maakt het buiten nog erger, maar dit frame staat droog.',
        },
      ],
      parts: [
        {
          id: 'weak',
          title: 'Waarom lassen zwak zijn',
          model: { id: 'eng.mechanics.weldfatigue.weak', after: 0 },
          teach: [
            'Lassen zijn de zwakke plekken van een constructie bij vermoeiing. De lasteen (weld toe), waar lasmetaal en plaat elkaar raken, is een kerf; lassen laat restspanning achter, spanning die bij het afkoelen is ingevroren, vaak tot rond de vloeigrens; en kleine fouten werken als kant-en-klare scheuren.\n\nGelaste details worden dus alleen op spanningswijdte ontworpen, met S-N-curves uit normen zoals EN 1993-1-9 (Eurocode 3) of de IIW-aanbevelingen van het International Institute of Welding.',
          ],
          why: [
            'Bij de lasteen loopt de vorm scherp van plaat naar las: een kerf. Het lassen laat bovendien trekspanning achter tot rond de vloeigrens, en kleine fouten zijn al scheurtjes. Zo start een scheur er zonder tijd te verliezen.',
          ],
          simpler: [
            'Denk aan de naad van een broek: de plek waar stukken stof aan elkaar zitten scheurt het snelst. Een las is zo’n naad in staal, met een scherpe overgang en spanning die erin is gebleven.',
          ],
          ask: ['r4'],
        },
        {
          id: 'fat',
          title: 'De detailcategorie FAT',
          teach: [
            'Elk type las krijgt een detailcategorie, ook geschreven als FAT: de spanningswijdte in MPa die hij 2 miljoen wisselingen overleeft. Een vlak geslepen stompe las is misschien FAT 100 of meer, een met hoeklassen opgelast hulpstuk 71 of 80, een slecht detail 36.\n\nMet helling 3 is de levensduur = 2 miljoen × (FAT / Δσ)³. Een beter detail wint van sterker staal: gelaste details hebben in S235 ongeveer dezelfde vermoeiingssterkte als in S690.',
          ],
          why: [
            'Een lasdetail heeft een eigen S-N-curve, vastgelegd in een getal: de spanningswijdte waarbij hij 2 miljoen wisselingen haalt. Een betere vorm heeft een hoger getal. De staalsoort doet er nauwelijks toe, want de kerf en de restspanning bepalen het.',
          ],
          simpler: [
            'Denk aan de sterren van een hotel. Het getal zegt hoe goed het hotel presteert, onafhankelijk van wat het kostte om te bouwen. Een FAT-waarde zegt zo hoe goed een lasdetail tegen vermoeiing kan.',
          ],
          example: {
            kind: 'faded',
            text: 'Het frame van een trilzeef heeft een met hoeklassen bevestigde beugel, detailcategorie 71. Rekstrookjes meten een spanningswijdte van 60 MPa en de zeef maakt zo’n 3 miljoen wisselingen per jaar. Volgens de formule is de levensduur 3,3 miljoen wisselingen, ongeveer 1,1 jaar. De leverancier stelt voor het frame in S690 te maken. De engineer stelt een herontwerp voor met een gladde, geslepen overgang, detailcategorie 90, en een verstijving die de spanningswijdte naar 45 MPa brengt. Dat is goed voor 16 miljoen wisselingen, ongeveer 5,3 jaar.',
            ask: 'Welk voorstel verlengt de levensduur, en wat doet S690 ervoor?',
            reveal: 'Het herontwerp verlengt de levensduur van 1,1 naar 5,3 jaar: een beter detail en een lagere spanningswijdte vermenigvuldigen de levensduur.\n\nS690 verandert bijna niets: de vermoeiingssterkte van een gelast detail hangt nauwelijks af van de staalsoort, dus de levensduur blijft zo’n 1,1 jaar.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hotspot',
          title: 'De hot-spotspanning',
          teach: [
            'Echte normen voegen meer toe: een vlakkere helling of een afkapgrens bij lage spanningswijdtes, partiële veiligheidsfactoren, en een diktecorrectie voor dikke plaat. De constante helling van 3 is een vereenvoudiging voor een eerste blik.\n\nVoor ingewikkelde vormen waar geen categorie past, gebruiken engineers de hot-spotspanning (hot-spot stress): de spanning bij de lasteen, op een vaste manier afgelezen uit FEM of rekstrookjes (strain gauges), vergeleken met een hot-spot-S-N-curve.',
          ],
          why: [
            'Bij een ingewikkelde vorm past geen categorie. Dan lees je de spanning vlak bij de lasteen af op een vaste manier, uit FEM of rekstrookjes, en vergelijk je die met een curve die voor die manier van lezen is gemaakt.',
          ],
          simpler: [
            'Denk aan koorts meten: altijd op dezelfde plek, bijvoorbeeld onder de tong. Meet je op een andere plek, dan kun je de getallen niet vergelijken. Een hot-spotspanning werkt zo: een vaste leesplek bij de lasteen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'treat',
          title: 'Nabehandeling van de las',
          teach: [
            'Een nabehandeling van de las (post-weld treatment) kan de vermoeiingssterkte van een bestaande lasteen verhogen: gladslijpen, TIG-nasmelten (TIG dressing: de teen opnieuw omsmelten), of hameren en HFMI (high-frequency mechanical impact), die drukspanning achterlaten. Het IIW staat daarvoor onder voorwaarden een hogere FAT-waarde toe; het vraagt een procedure en inspectie.\n\nGoedkoper is meestal het ontwerp: houd lassen uit zones met hoge spanning, laat opgelaste hulpstukken niet eindigen op een flens die op trek staat, en geef overgangen een geleidelijke vorm.',
          ],
          why: [
            'Gladslijpen haalt de scherpe kerf weg, nasmelten maakt de overgang zachter en hameren met HFMI duwt de huid samen tot drukspanning. Zo wordt de startplek van de scheur sterker.',
          ],
          simpler: [
            'Denk aan een tegel met een scherpe rand die je afvijlt. Door de rand af te ronden blijft er geen punt over waar hij kan afsplinteren. Gladslijpen van een lasteen werkt zo.',
          ],
          ask: ['r2'],
        },
        {
          id: 'plan',
          title: 'Inspectie en terugkerende scheuren',
          teach: [
            'Gelaste frames die trillen hebben een inspectieplan nodig: waar scheuren het eerst komen, hoe vaak je kijkt, en met welke methode. Visueel en penetrant vinden oppervlaktescheuren; de module Lassen en verbinden legt de NDO-methoden (NDT) uit.\n\nEen scheur die wordt uitgeslepen en dichtgelast zonder het detail of de spanning te veranderen, komt meestal terug, vaak sneller. De scherpe vraag: “Welke detailcategorie is dit, wat is de spanningswijdte, en wie controleert het?”',
          ],
          why: [
            'Een uitgeslepen en dichtgelaste scheur heeft dezelfde kerf, dezelfde restspanning en dezelfde last, dus hij komt terug. Zonder inspectieplan weet je niet waar je moet kijken en hoe vaak.',
          ],
          simpler: [
            'Denk aan een controle bij de tandarts. Hij kijkt op vaste tijden naar dezelfde plekken, zodat hij kleine problemen vindt voordat ze pijn doen. Een trillend frame heeft zo’n plan nodig.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “S690 helpt een hoeklas niet bij vermoeiing. Verander het detail of breng de spanningswijdte omlaag.”',
      recall: [
        {
          q: 'Een las houdt 2 miljoen wisselingen vol als de spanning telkens 80 MPa schommelt. In jouw frame zit dezelfde las, maar daar schommelt de spanning 100 MPa. Hoelang gaat hij mee?',
          options: [
            'Langer dan 2 miljoen wisselingen, want 100 is meer dan 80',
            'Korter dan 2 miljoen wisselingen, want elke doet meer schade',
            'Ook 2 miljoen wisselingen, want het is dezelfde soort las',
            'Dat hangt van de staalsoort af, niet van de spanning',
          ],
          answer: 'Korter dan 2 miljoen wisselingen, want elke doet meer schade',
          why: 'De 80 MPa is een meetpunt voor deze soort las: FAT 80. Kom je erboven, dan gaat het hard: hier blijft ongeveer de helft over, 1 miljoen wisselingen. Een sterkere staalsoort helpt bij lassen nauwelijks.',
        },
        {
          q: 'Een gelast frame trilt en scheurt bij de lassen. De leverancier stelt hetzelfde ontwerp voor, maar in staal dat bijna drie keer zo sterk is. Helpt dat tegen het scheuren?',
          options: [
            'Nauwelijks, want de rand van de las blijft net zo scherp',
            'Nauwelijks, want sterk staal wordt zacht bij het lassen',
            'Ja, want de trilling blijft verder onder de grens van het staal',
            'Ja, want in sterk staal groeit een scheur een stuk langzamer',
          ],
          answer: 'Nauwelijks, want de rand van de las blijft net zo scherp',
          why: 'De scheur begint aan de rand van de las, en die is in sterk staal net zo scherp. Normen geven daarom één waarde per soort las, welk constructiestaal je ook kiest. Sterker staal helpt wel tegen één zware last. Tegen trillen helpt minder schommeling, of de rand gladslijpen.',
        },
        {
          lintOk: 'Cleaning is real upkeep of a weld and the one easy option here; it leaves the notch.', q: 'Een gelast stalen frame trilt al jaren. Langs de rand van één las zit nu een scheur. Je wilt de andere lassen, die nog heel zijn, langer laten meegaan. Wat helpt?',
          options: [
            'De lassen schoonmaken met een staalborstel en ontvetten',
            'Over de lassen een extra laag las leggen',
            'De rand van de lassen gladslijpen of hameren',
            'De lassen gloeiend maken en in water afkoelen',
          ],
          answer: 'De rand van de lassen gladslijpen of hameren',
          why: 'Scheuren beginnen aan de scherpe rand van de las. Slijpen maakt die overgang glad. Hameren met een speciaal apparaat (HFMI) drukt het oppervlak samen, zodat een scheur moeilijker opengaat. Een extra laag geeft weer een scherpe rand. De las met de scheur is hier niet mee gered: die moet beoordeeld en hersteld worden.',
        },
        {
          q: 'Een gelaste beugel moet 5 miljoen belastingwisselingen overleven. Volgens de berekening houdt de las er 5,7 miljoen vol. Wat is je oordeel?',
          options: [
            'Ruim genoeg, dus nakijken is niet meer nodig',
            'Net genoeg, dus kijk de spanning nog eens na',
            'Niet genoeg, want hij breekt voor de 5 miljoen',
            'Niet te zeggen zonder de staalsoort te kennen',
          ],
          answer: 'Net genoeg, dus kijk de spanning nog eens na',
          why: 'Een kleine fout telt hier zwaar. Is de echte spanning maar 5% hoger dan berekend, dan is de marge al weg. Meet hem dus na op de beugel. De staalsoort maakt bij een las bijna niets uit.',
        },
        {
          q: 'Een gelast frame trilt. De lassen gaan eerder scheuren dan de plaat ernaast. Waardoor komt dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het lasmetaal is te zacht voor herhaalde belasting',
            'De rand van de las is een scherpe overgang',
            'Na het afkoelen blijft er trekspanning in de las zitten',
            'Door het lassen wordt de plaat dikker en dus stijver',
            'Kleine lasfouten zijn al het begin van een scheur',
          ],
          answers: [
            'De rand van de las is een scherpe overgang',
            'Na het afkoelen blijft er trekspanning in de las zitten',
            'Kleine lasfouten zijn al het begin van een scheur',
          ],
          why: 'Een scheur moet ergens beginnen, en een las geeft hem drie voordelen: een scherpe rand, foutjes in het metaal en trek die de scheur openhoudt. Die trek ontstaat doordat de hete las bij het afkoelen krimpt.',
        },
        {
          q: 'Een las in een trillend frame heeft een vorm die in geen enkele norm staat. Een engineer schat met een computermodel hoe lang die las meegaat. Op welke plek moet hij de spanning aflezen?',
          options: [
            'Op de plek waar het model de hoogste spanning geeft',
            'Midden in de las, waar het lasmetaal het dikst is',
            'Midden in de plaat, ver genoeg van de las vandaan',
            'Vlak naast de las, op een vast afgesproken manier',
          ],
          answer: 'Vlak naast de las, op een vast afgesproken manier',
          why: 'Naast de las begint de scheur. Lees je daar steeds op dezelfde manier af, dan kun je de uitkomst vergelijken met proeven op andere lassen: de hot-spotmethode. De hoogste waarde lijkt veilig, maar klopt in een scherpe hoek niet. De spanning in de plaat gebruik je als de las wel op een type uit de norm lijkt.',
        },
      ],
      practice: [
        {
          q: 'Een gelast frame trilt. Je wilt dat de lassen langer meegaan. Wat bereik je met elke maatregel?',
          kind: 'match',
          pairs: [
            ['De rand van de las gladslijpen', 'De scherpe overgang en kleine foutjes verdwijnen'],
            ['Op de rand van de las hameren (HFMI)', 'Het oppervlak wordt samengedrukt'],
            ['Het ontwerp stijver maken', 'De spanning bij de las schommelt minder'],
          ],
          why: 'Aan een glad oppervlak kan een scheur moeilijk beginnen, en een samengedrukt oppervlak houdt hem dicht. Een stijver ontwerp pakt de oorzaak aan. Dat kost vaak het minst, zolang het frame nog op papier staat.',
        },
      ],
      situation: {
        scene: 'Bij een recyclingbedrijf scheuren de lassen van een schudtafel elke drie à vier maanden. Onderhoud slijpt ze uit en last ze dicht. De fabrieksmanager wil een nieuwe tafel kopen in hogesterktestaal.',
        ask: 'Wat stel je voor voordat er gekocht wordt?',
        model: 'Sterker staal verhoogt de vermoeiingssterkte van de lassen niet. Waar beginnen de scheuren precies, en welk detail is dat? Kunnen we de spanningswijdte meten met rekstrookjes, of de maker ernaar vragen? De oplossing zit meestal in het detail en de spanning: een gladdere overgang, de las uit de piek, een verstijving, en misschien de teen slijpen. Daarna een inspectieplan met penetrant op de bekende plekken, zodat scheuren vroeg gevonden worden.',
        rubric: [
          'Legt uit dat hogesterktestaal niet helpt bij vermoeiing van lassen',
          'Vraagt naar de plek van de scheur, het detail en de spanningswijdte',
          'Stelt een herontwerp van het detail voor, eventueel een teenbehandeling, en een inspectieplan',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden uit waarom een vermoeiingsscheur dichtlassen, of sterker staal kopen, hem niet tegenhoudt.',
      terms: [
        {
          term: 'Restspanning',
          def: 'Spanning die door lassen of andere processen in een deel is ingevroren, zonder belasting van buiten.',
        },
        {
          term: 'Detailcategorie',
          def: 'FAT: de spanningswijdte in MPa die een lasdetail 2 miljoen wisselingen overleeft in een vermoeiingsnorm.',
        },
        {
          term: 'EN 1993-1-9',
          def: 'Het Eurocode-deel voor vermoeiing van staalconstructies, met detailcategorieën en S-N-curves.',
        },
        {
          term: 'Hot-spotspanning',
          def: 'De spanning bij een lasteen, op een vaste manier afgelezen uit FEM of rekstrookjes, voor ingewikkelde vormen.',
        },
        {
          term: 'Nabehandeling van de las',
          def: 'Een lasteen slijpen, TIG-overgloeien of hameren om de vermoeiingssterkte te verhogen.',
        },
      ],
    },
    // Onderwerp: Warmtebehandeling en materiaalkeuze
    {
      id: 'eng.mechanics.materials',
      gist: 'Kies het materiaal naar de omgeving: rvs 316 weerstaat chloriden beter dan 304, en twee verschillende metalen in nat contact geven galvanische corrosie.',
      title: 'Veelgebruikte constructiematerialen',
      pre: [
        {
          q: 'Een stalen onderdeel weegt 3 kg. Hoeveel weegt een aluminium onderdeel met precies dezelfde vorm ongeveer?',
          hint: 'Dezelfde vorm is hetzelfde volume. Bedenk hoe zwaar de twee materialen per liter zijn.',
          options: ['3 kg, want de vorm is gelijk', 'Ongeveer 2 kg', 'Ongeveer 1 kg', 'Ongeveer 0,3 kg'],
          answer: 'Ongeveer 1 kg',
          why: 'Dezelfde vorm is evenveel materiaal. Per liter weegt staal bijna 8 kg en aluminium 2,7 kg, dus ongeveer een derde. Van 3 kg blijft dan ongeveer 1 kg over.',
        },
      ],
      parts: [
        {
          id: 'steel',
          title: 'Koolstofstaal, het werkpaard',
          teach: [
            'Koolstofstaal is het werkpaard: ijzer met een beetje koolstof, sterk, stijf, goedkoop en lasbaar, met een dichtheid (density, massa per volume) van zo’n 7.850 kg/m³. Meer koolstof betekent harder en sterker, maar lastiger te lassen.\n\nHet roest, dus het wordt geverfd, verzinkt (met een zinklaag) of geolied. Constructiestaal zoals S235 en S355 gaat in frames; middelkoolstof- en gelegeerd staal zoals C45 of 42CrMo4 in assen en tandwielen.',
          ],
          why: [
            'Een beetje koolstof in ijzer maakt het sterk en stijf, en meer koolstof maakt het harder maar lastiger te lassen. IJzer verbindt zich met zuurstof en vocht tot roest, dus staal heeft altijd een beschermlaag nodig.',
          ],
          simpler: [
            'Denk aan een tuinhek van ijzer: sterk en goedkoop, maar zonder verf wordt het snel bruin. Koolstofstaal is zo’n hek: het draagt veel, maar je moet het beschermen met verf, zink of olie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'stainless',
          title: 'Roestvast staal',
          teach: [
            'Roestvast staal (rvs) bevat minstens zo’n 10,5% chroom, dat een dun, onzichtbaar oxidelaagje vormt dat het beschermt. 304 (1.4301 in de Europese nummering) is de gangbare soort; 316 (1.4401) bevat ook molybdeen en kan beter tegen chloriden: zout en veel reinigings- en desinfectiemiddelen. Daarom schrijven voedings- en farmafabrieken vaak 316 voor.\n\nRvs is duurder, lastiger te verspanen en kan toch corroderen: als putcorrosie (pitting, kleine diepe gaatjes) of in spleten, smalle kieren waar het oxidelaagje zich niet herstelt.',
          ],
          why: [
            'Het chroom in rvs vormt een dun oxidelaagje dat het staal afsluit. Beschadigt het laagje, dan herstelt het zichzelf zolang er zuurstof bij kan. Chloriden doorbreken het laagje, en in smalle kieren komt geen zuurstof bij.',
          ],
          simpler: [
            'Denk aan een schaafwond die zelf dichtgroeit. Rvs herstelt zijn beschermlaagje als er lucht bij kan. Zit de plek afgesloten, in een smalle kier, dan kan het niet herstellen en tast het staal toch aan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium',
          teach: [
            'Aluminium weegt ongeveer een derde van staal (2.700 kg/m³) en is ongeveer een derde zo stijf. Legeringen als 6082 of 7075 kunnen in sterkte tippen aan gewoon constructiestaal. Het verspaant snel en roest niet.\n\nMaar het heeft geen vermoeiingsgrens, verliest sterkte naast lassen, en wordt aangetast door sterk alkalische reinigers zoals natronloog (caustic soda). Het oxidelaagje beschermt in neutrale omstandigheden, niet in sterke loog.',
          ],
          why: [
            'Aluminium heeft een lage dichtheid en dus weinig gewicht, maar ook weinig stijfheid. Het oxidelaagje houdt vocht tegen, behalve in sterke loog. Zonder vermoeiingsgrens en met sterkteverlies naast lassen is het niet voor elke last geschikt.',
          ],
          simpler: [
            'Denk aan een doos piepschuimballetjes en een doos zand van dezelfde maat: het zand weegt veel meer. Aluminium is de doos ballen naast staal: licht, maar ook minder stijf en met zijn eigen zwakke plekken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cast',
          title: 'Gietijzer en kunststof',
          teach: [
            'Gietijzer is ijzer met veel koolstof, in een vorm gegoten. Het is goedkoop, laat zich in complexe vormen gieten en dempt trillingen goed, dus het zit in machinebedden en pomphuizen, maar grijs gietijzer is bros.\n\nKunststoffen als PA (nylon), POM (acetaal) en PE-UHMW (polyetheen met ultrahoog moleculegewicht) worden gebruikt voor slijtstrips en geleidingen: licht en stil, maar veel minder stijf dan metaal. Onder een constante belasting vertonen ze kruip: ze blijven weken of maanden langzaam vervormen. Warmte versnelt dat.',
          ],
          why: [
            'Gietijzer bevat veel koolstof in plaatjes die trillingen opvangen, maar die plaatjes laten het ook breken zonder te rekken. Kunststofketens glijden onder constante last langzaam langs elkaar, en warmte versnelt dat: kruip.',
          ],
          simpler: [
            'Denk aan een tafel op een dik tapijt: het tapijt dempt het trillen. Gietijzer doet dat in een machine. Denk ook aan een waslijn die onder nat wasgoed langzaam doorzakt: kunststof zakt zo onder een vaste last.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'galvanic',
          title: 'Galvanische corrosie',
          model: { id: 'eng.mechanics.materials.galvanic', after: 0 },
          teach: [
            'Galvanische corrosie: zet twee verschillende metalen in een natte omgeving tegen elkaar en ze vormen een batterij. Het minder edele metaal, dat makkelijker elektronen afstaat, corrodeert snel: aluminium of zink tegen rvs bijvoorbeeld.\n\nOp locatie zie je wit poeder rond rvs-bouten in een aluminium frame. De oplossing is de stroomkring onderbreken: isolerende ringen en bussen, kit, of het droog houden. De scherpe vraag: welke metalen raken elkaar hier, en wordt het nat?',
          ],
          why: [
            'Twee verschillende metalen met vocht ertussen vormen een batterij. Het minder edele metaal staat elektronen af en lost op, het edele metaal blijft heel. Haal je het vocht of het contact weg, dan stopt de stroom.',
          ],
          simpler: [
            'Denk aan een aardappelbatterij: verschillende metalen spijkers in een natte aardappel geven stroom. Bij een alu-frame met rvs-bouten gebeurt hetzelfde, en het aluminium lost op in plaats van de aardappel.',
          ],
          example: {
            kind: 'worked',
            text: 'Een voedingsklant kiest het framemateriaal voor een nieuwe machine die dagelijks nat wordt gereinigd met gechloreerd schuim en soms met natronloog. Geverfd koolstofstaal: verfschilfers kunnen in het product komen, niet acceptabel in de productzone. Aluminium: licht, maar loog tast het aan.\n\nRvs 304: gangbaar, maar chloriden in het schuim kunnen op den duur putcorrosie geven. Rvs 316: beter tegen chloriden, maar merkbaar duurder dan 304 (het verschil beweegt mee met de nikkel- en molybdeenprijs). De engineer kiest 316 in de spatzone en 304 voor de delen die ver van het product zitten. Voor de kunststof geleiders en slijtstrips legt de module Spuitgieten uit hoe kunststoffen zich gedragen.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Met elke dag gechloreerd schuim krijg je putjes in 304 in de spatzone. Daar 316 voorschrijven, eronder is 304 prima.”',
      recall: [
        {
          q: 'Waarom weegt een aluminium onderdeel met dezelfde vorm als een stalen onderdeel een stuk minder?',
          hint: 'Denk aan twee even grote blokjes in je hand, van elk metaal één. Waar komt het verschil dat je voelt vandaan?',
          options: [
            'Aluminium is zachter, dus er zit minder materiaal in',
            'De dichtheid van aluminium is ongeveer een derde van die van staal',
            'Aluminium onderdelen krijgen een dunnere wand',
            'Aluminium bevat veel lucht-insluitingen',
          ],
          answer: 'De dichtheid van aluminium is ongeveer een derde van die van staal',
          why: 'Dichtheid is hoeveel een materiaal weegt per liter: 2,7 kg voor aluminium, bijna 8 kg voor staal. De vorm is gelijk, dus er zit evenveel materiaal in en de wand is even dik. Zacht of hard heeft met gewicht niets te maken.',
        },
        {
          lintOk: 'Detectability of fragments is a real demand in food plants, attached to a wrong property of 316.', q: 'Een voedingsfabriek kiest roestvast staal voor tanks die met zout en schoonmaakmiddel in aanraking komen. Er zijn twee soorten: 304 en 316. Waarom kiest ze vaak 316?',
          hint: 'Denk aan wat er in een voedingsfabriek op het staal komt, ook tijdens het schoonmaken.',
          options: [
            '316 is goedkoper en in meer maten te koop dan 304',
            'In 316 zit een metaal dat putjes door zout en reiniger tegengaat',
            '316 is magnetisch, dus een metaaldetector vindt de deeltjes',
            '316 is makkelijker te lassen dan 304, dus een tank is sneller klaar',
          ],
          answer: 'In 316 zit een metaal dat putjes door zout en reiniger tegengaat',
          why: 'Zout en sommige schoonmaakmiddelen bevatten chloride. Dat prikt kleine gaatjes in 304. In die putjes blijft vuil zitten, en dat wil je niet bij voedsel. Het metaal molybdeen maakt 316 daar beter tegen bestand. Goedkoper is 316 juist niet.',
        },
        {
          q: 'Een kunststof console met een constante belasting zakt in een paar maanden langzaam door. Hoe heet dat?',
          options: ['Vermoeiing', 'Kruip', 'Corrosie', 'Vloeien'],
          answer: 'Kruip',
          why: 'Kunststof blijft onder een vaste last langzaam verder rekken, ook als die last op dag één geen probleem was. Hoe warmer, hoe sneller. Bij vloeien gebeurt het meteen, en vermoeiing hoort bij een last die steeds wisselt. Vraag dus altijd hoe het onderdeel er na een jaar bij hangt.',
        },
        {
          q: 'Rvs-bouten houden buiten een aluminium frame bij elkaar. Na een jaar is het aluminium rond de bouten flink gecorrodeerd. Waarom?',
          options: [
            'De bouten zaten te strak en hebben het aluminium eromheen geplet',
            'Galvanische corrosie: nat contact met rvs tast het aluminium aan',
            'Aluminium corrodeert buiten toch al zo snel, met of zonder bouten',
            'De rvs-bouten zijn gaan roesten en de roest vrat in het frame',
          ],
          answer: 'Galvanische corrosie: nat contact met rvs tast het aluminium aan',
          why: 'Twee verschillende metalen met water ertussen werken als een batterijtje. Het metaal dat het makkelijkst reageert, hier aluminium, lost dan langzaam op. Een kunststof ring tussen bout en frame helpt: dan raken de metalen elkaar niet.',
        },
        {
          q: 'Een ontwerper wil een stalen machineframe in aluminium maken, omdat dat lichter is. Wat moet hij over aluminium weten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het kan goed tegen natronloog, een sterk schoonmaakmiddel',
            'Het weegt ongeveer een derde van staal, maar is ook maar een derde zo stijf',
            'Het roest net als staal',
            'Ook door kleine belastingen kan het ooit scheuren, als ze vaak genoeg terugkomen',
            'Naast een las verliest het een deel van zijn sterkte',
          ],
          answers: [
            'Het weegt ongeveer een derde van staal, maar is ook maar een derde zo stijf',
            'Ook door kleine belastingen kan het ooit scheuren, als ze vaak genoeg terugkomen',
            'Naast een las verliest het een deel van zijn sterkte',
          ],
          why: 'Licht is niet vanzelf beter: een aluminium frame buigt bij dezelfde vorm drie keer zo ver door. Staal kent een grens waaronder trillen geen kwaad kan, aluminium niet echt. Roesten doet het niet, maar natronloog lost het op.',
        },
        {
          q: 'Een pomp op een nieuw machinebed schudt de hele werkplaats. Het bed moet dat opvangen en niet te duur zijn. Wat is het beste materiaal?',
          options: [
            'PE-UHMW, want het is licht en stil',
            'Aluminium, want het is licht',
            'Gehard gereedschapsstaal, want het is hard en sterk',
            'Grijs gietijzer, want het dempt trillingen',
          ],
          answer: 'Grijs gietijzer, want het dempt trillingen',
          why: 'Grijs gietijzer is goedkoop, laat zich in complexe vormen gieten en dempt trillingen goed, vandaar de machinebedden. Aluminium is licht maar dempt minder.',
        },
      ],
      practice: [
        {
          q: 'Een ontwerper kiest een materiaal voor een onderdeel in een fabriek. Elk materiaal heeft een zwak punt. Waar moet hij bij elk op letten?',
          kind: 'match',
          pairs: [
            ['Gewoon staal', 'Het roest als je het niet verft of verzinkt'],
            ['Roestvast staal 304', 'Zout prikt er kleine putjes in'],
            ['Aluminium', 'Het sterke schoonmaakmiddel natronloog lost het op'],
            ['De kunststof PE', 'Het zakt langzaam door als er altijd een last op staat'],
          ],
          why: 'Kies je materiaal dus naar de plek. Zout water vraagt een beter rvs dan 304. Waar met loog wordt schoongemaakt, hoort geen aluminium. Een kunststof deel dat altijd dezelfde last draagt, zakt langzaam door. En koolstofstaal moet je verven of verzinken.',
        },
      ],
      situation: {
        scene: 'Je zit bij een machinebouwer. Om gewicht en kosten te besparen wil het team het stalen frame van een nat te reinigen vulmachine in aluminium uitvoeren.',
        ask: 'Wat vraag je?',
        model: 'Welke reinigingsmiddelen gebruikt de klant? Loog tast aluminium aan, en gechloreerde middelen zijn er ook niet goed voor. Het frame wordt met hetzelfde profiel ongeveer een derde zo stijf: maakt dat uit voor trillingen en de uitlijning van de vuller? Hoe verbinden we het met rvs-delen zonder galvanische corrosie? En verzwakt het lassen de legering op de plekken waar het frame belast wordt?',
        rubric: [
          'Vraagt naar de reinigingsmiddelen en corrosie',
          'Noemt de daling in stijfheid',
          'Noemt galvanische corrosie en de sterkte bij lassen',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom “neem gewoon aluminium, dat is lichter” geen simpele wissel is.',
      terms: [
        {
          term: 'Koolstofstaal',
          def: 'IJzer met een beetje koolstof: sterk, stijf, goedkoop en lasbaar, maar het roest.',
        },
        {
          term: 'Roestvast staal (rvs)',
          def: 'Staal met minstens zo’n 10,5% chroom; 316 bevat molybdeen voor bestendigheid tegen chloriden.',
        },
        {
          term: 'Aluminium',
          def: 'Een derde van het gewicht en een derde van de stijfheid van staal; geen vermoeiingsgrens, aangetast door loog.',
        },
        {
          term: 'Gietijzer',
          def: 'IJzer met veel koolstof, in vorm gegoten; dempt trillingen goed, maar grijs gietijzer is bros.',
        },
        {
          term: 'Kruip',
          def: 'Langzame vervorming onder een constante belasting, vooral bij kunststoffen en hoge temperaturen.',
        },
        {
          term: 'Galvanische corrosie',
          def: 'Snelle corrosie van het minst edele metaal als twee verschillende metalen elkaar in een natte omgeving raken.',
        },
      ],
    },
    {
      id: 'eng.mechanics.heattreat',
      gist: 'Harden maakt staal met genoeg koolstof hard maar bros, ontlaten ruilt hardheid in voor taaiheid; spanningsarmgloeien na lassen helpt krom trekken achteraf voorkomen.',
      film: 'eng.mechanics.heattreat',
      title: 'Hardheid en warmtebehandeling',
      pre: [
        {
          q: 'Een as van koolstofstaal met een middelhoog koolstofgehalte wordt roodgloeiend verhit en dan in water afgeschrikt. Wat gebeurt er?',
          options: [
            'Hij wordt zacht en makkelijk te verspanen',
            'Er verandert niks; langzaam afkoelen telt',
            'Hij wordt roestvast aan het oppervlak',
            'Hij wordt heel hard en bros',
          ],
          answer: 'Hij wordt heel hard en bros',
          why: 'Staal met genoeg koolstof kan bij snel afkoelen niet terug naar zijn zachte vorm: het blijft hard, maar breekt ook makkelijk. Laat je het langzaam afkoelen, dan wordt het juist zacht. Na het afschrikken verwarm je het daarom nog een keer matig, zodat het weer taaier wordt.',
        },
      ],
      parts: [
        {
          id: 'hardness',
          title: 'Hardheid meten',
          teach: [
            'Hardheid is de weerstand van een materiaal tegen indrukken. Een hardheidsmeter drukt een harde kogel, diamant of kegel in het oppervlak en meet de indruk. Drie gangbare schalen: Brinell (HB) voor zachter staal en gietwerk, Vickers (HV) voor elk materiaal en dunne lagen, Rockwell C (HRC) voor gehard staal.\n\nGewoon constructiestaal zit rond 120 HB; gehard gereedschapsstaal op 60 HRC of meer. Hardheid loopt op met sterkte en slijtvastheid, en de meting is snel en goedkoop, dus een veelgebruikte ingangscontrole.',
          ],
          why: [
            'Een harde indringer drukt een kuiltje in het oppervlak. Hoe harder het materiaal, hoe kleiner het kuiltje. De schaal hangt af van de indringer: een grote kogel voor zacht staal, een diamanten kegel voor gehard staal.',
          ],
          simpler: [
            'Denk aan een knikker die je in boter en in harde kaas drukt. In de boter zakt hij diep weg, in de kaas maakt hij een klein kuiltje. Een hardheidsmeter doet dat met staal en meet de afmeting.',
          ],
          ask: ['r0'],
        },
        {
          id: 'quench',
          title: 'Harden door afschrikken',
          teach: [
            'Staal met genoeg koolstof, ruwweg 0,3% of meer, kun je harden. Verhit het tot grofweg 800 à 900 °C, tot de inwendige structuur verandert, en koel het dan heel snel af. Dat snelle afkoelen heet afschrikken: het onderdeel in water, olie of een polymeeroplossing dompelen. Het staal wordt heel hard, maar ook bros.\n\nAfschrikken geeft ook vervorming (distortion) en soms hardingsscheuren, vooral bij scherpe hoeken en plotselinge diktesprongen.',
          ],
          why: [
            'Verhit staal verandert van structuur. Koel je langzaam af, dan keert die zacht terug, koel je snel af, dan bevriest een harde, brosse vorm. Het snelle krimpen geeft vervorming en soms scheuren.',
          ],
          simpler: [
            'Denk aan karamel: warm is hij vloeibaar, maar koel je hem snel af, dan wordt hij hard en breekbaar. Afschrikken maakt staal hard op dezelfde manier, en ook breekbaar.',
          ],
          ask: ['r4'],
        },
        {
          id: 'temper',
          title: 'Ontlaten',
          teach: [
            'Daarna volgt ontlaten: opnieuw verwarmen tot meestal 150 à 650 °C, waarmee je wat hardheid inlevert voor taaiheid (toughness), het vermogen een klap op te vangen zonder te scheuren. Laag ontlaten houdt het hard (gereedschap); hoog ontlaten maakt het taai (assen).\n\nHarden en ontlaten samen geven assen, tandwielen en gereedschappen hun eigenschappen; harden met hoog ontlaten heet veredelen. Een afgeschrikt onderdeel dat nooit ontlaten wordt, kan vanzelf scheuren, soms dagen later.',
          ],
          why: [
            'Afgeschrikt staal zit vol spanning en is te bros. Opnieuw verwarmen laat die spanning deels los en maakt de structuur wat zachter. Je ruilt zo wat hardheid in voor taaiheid, en hoe hoger je ontlaat, hoe taaier het wordt.',
          ],
          simpler: [
            'Denk aan een smid die een mes na het harden weer wat verwarmt. Het mes blijft scherp maar breekt niet meer af bij het minste klapje. Ontlaten maakt gehard staal bruikbaar.',
          ],
          ask: ['r1'],
        },
        {
          id: 'anneal',
          title: 'Gloeien en spanningsarmgloeien',
          teach: [
            'Gloeien doet het omgekeerde: verhitten en dan langzaam afkoelen maakt staal zacht en makkelijk te verspanen of te vervormen. Spanningsarmgloeien is een mildere behandeling, voor staal meestal rond 550 à 650 °C, die inwendige spanningen weghaalt na lassen of voorbewerken, zodat onderdelen later niet trekken (krom gaan). De module Lassen en verbinden legt uit wat lashitte met het staal doet.\n\nJe ziet dat het nodig was als een gelast frame na het verspanen beweegt: de spanningen die het lassen erin heeft gezet, komen vrij als er materiaal weggaat.',
          ],
          why: [
            'Langzaam afkoelen geeft de atomen tijd om hun zachte rustvorm te vinden. Spanningsarmgloeien laat de ingevroren spanning van lassen los. Verspaan je zonder, dan komt de spanning vrij en trekt het deel krom.',
          ],
          simpler: [
            'Denk aan een betonplaat die langzaam droogt onder een natte doek. Droogt hij snel in de zon, dan scheurt hij van de spanning. Staal na het lassen krijgt zo een rustige afkoeling, zodat de spanning verdwijnt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'surface',
          title: 'Oppervlakteharden',
          teach: [
            'Oppervlakteharden geeft een harde huid op een taaie kern: inzetharden (koolstof in het oppervlak brengen bij zo’n 900 °C, dan afschrikken), nitreren (stikstof in het oppervlak bij zo’n 500 °C, weinig vervorming) en inductieharden (alleen het oppervlak verhitten met een elektrische spoel, dan afschrikken). Tandwielen en lagerzittingen worden zo behandeld.\n\nEen tekeningnotitie als “58–62 HRC, hardingsdiepte 0,8–1,2 mm” is een eis om te controleren, geen versiering. De scherpe vraag aan een leverancier: “Laat me het hardheidsverloop en de ovenregistratie van deze partij zien.”',
          ],
          why: [
            'Slijtage en vermoeiing starten aan het oppervlak, maar een klap moet de kern opvangen. Daarom maak je alleen de buitenlaag hard en laat je de kern taai. Een tandwiel krijgt zo een harde huid en een taai midden.',
          ],
          simpler: [
            'Denk aan een brood met een harde korst en een zachte kruim. De korst weerstaat het krassen, de kruim vangt een knijp op. Oppervlakteharden geeft staal zo’n korst op een taaie kern.',
          ],
          ask: ['r3'],
        },
        {
          id: 'gears',
          title: 'Tandwielen die te snel slijten',
          film: true,
          example: {
            kind: 'worked',
            text: 'Tandwielen van een nieuwe leverancier slijten binnen een paar weken. Op de tekening staat “ingezet en gehard, 58–62 HRC, hardingsdiepte 0,8–1,2 mm”. De ingangscontrole meet 48 HRC aan het oppervlak.\n\nMogelijke oorzaken: het inzetten is overgeslagen of te kort geweest, het oppervlak heeft in de oven koolstof verloren, of het afschrikken ging te langzaam. Acties: de voorraad blokkeren, één tandwiel doorzagen en het hardheidsverloop in HV van het oppervlak naar binnen meten om de echte hardingsdiepte te zien, en de leverancier om de ovenregistratie en het warmtebehandelingscertificaat van die partij vragen.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Op tekening 58 tot 62 HRC, wij meten 48. Met 48 is dat tandwiel gewoon zacht; dat gaat nooit lang mee. Zaag er eentje door en check de hardingsdiepte.”',
      recall: [
        { q: 'Een stalen as wordt gehard. Op de tekening moet komen te staan hoe hard hij moet zijn. In welke schaal schrijf je dat meestal op?',
          options: ['Brinell (HB)', 'Rockwell (HRC)', 'Charpy (J)', 'Vickers (HV)'],
          answer: 'Rockwell (HRC)',
          why: 'Rockwell C drukt een diamanten kegel in het staal, en die kan tegen gehard staal. Brinell gebruikt een kogel en past bij zachter staal en gietijzer. Vickers kies je vooral voor dunne lagen. Charpy meet hoe taai staal is, niet hoe hard.',
        },
        {
          q: 'Staal wordt gloeiend heet gemaakt en in één keer afgekoeld in water of olie (afschrikken). Daarna wordt het nog eens verwarmd, maar minder heet: dat heet ontlaten. Waarom doet de fabriek die tweede stap?',
          hint: 'Bedenk hoe staal zich gedraagt als het net uit het water komt. Zou je er zo een as van monteren?',
          options: [
            'Om het nog harder te maken, want na het afkoelen is het zacht',
            'Om het taaier te maken, want na het afkoelen breekt het te snel',
            'Om de zwarte laag eraf te halen, zodat de verf goed hecht',
            'Om het roestvast te maken, zodat het buiten kan blijven',
          ],
          answer: 'Om het taaier te maken, want na het afkoelen breekt het te snel',
          why: 'Door het snelle afkoelen is het staal zo hard als glas, en net zo breekbaar. Met een tweede, zachtere verwarming lever je wat hardheid in en krijg je taaiheid terug. Zonder die stap kan een as bij de eerste klap breken.',
        },
        {
          q: 'Een stalen frame is gelast. Daarna wordt er op een freesmachine een laag afgehaald, en dan trekt het krom. Het lassen liet spanning achter in het staal. Wat had je vóór het frezen moeten doen?',
          options: [
            'Het frame verven, zodat het staal niet uitzet',
            'Het frame rustig verwarmen en langzaam laten afkoelen',
            'Het frame gloeiend maken en afkoelen in koud water',
            'De lassen nameten om te zien of ze hard genoeg zijn',
          ],
          answer: 'Het frame rustig verwarmen en langzaam laten afkoelen',
          why: 'De spanningen hielden elkaar in evenwicht. Haal je er een laag af, dan verdwijnt dat evenwicht en trekt het frame krom. Bij rustig verwarmen, spanningsarmgloeien, ontspant het staal. Snel afkoelen in water brengt er juist nieuwe spanning in.',
        },
        {
          q: 'De tanden van een stalen tandwiel mogen niet snel slijten. Maar het tandwiel krijgt ook klappen, en dan mag het niet breken. Welke behandeling past het best?',
          options: [
            'Het hele tandwiel verhitten en heel langzaam laten afkoelen',
            'De buitenste laag hard maken en de binnenkant taai houden',
            'Het tandwiel rustig verwarmen om spanning van het lassen kwijt te raken',
            'Het tandwiel in een bad met gesmolten zink dompelen tegen roest',
          ],
          answer: 'De buitenste laag hard maken en de binnenkant taai houden',
          why: 'Hard staal slijt langzaam maar is bros, taai staal vangt klappen op maar slijt. Met oppervlakteharden krijg je allebei: hard waar de tanden langs elkaar schuiven, taai in de kern. Langzaam afkoelen maakt het hele tandwiel zacht.',
        },
        {
          q: 'Een gereedschap moet harder worden. De werkplaats maakt het staal gloeiend heet en koelt het snel af: harden. Welke uitspraken kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Meteen na het afkoelen is het staal taai: het buigt eerder dan dat het breekt',
            'Er moet genoeg koolstof in het staal zitten',
            'Het onderdeel kan krom trekken of scheuren',
            'Staal zonder koolstof wordt het hardst',
            'Zonder een tweede, rustige verwarming kan het later vanzelf scheuren',
          ],
          answers: [
            'Er moet genoeg koolstof in het staal zitten',
            'Het onderdeel kan krom trekken of scheuren',
            'Zonder een tweede, rustige verwarming kan het later vanzelf scheuren',
          ],
          why: 'De koolstof maakt het staal hard, maar meteen ook bros als glas, en er zit veel spanning in. Daarom volgt ontlaten: matig verwarmen, zodat het weer taai wordt. Vaklui noemen het snelle afkoelen afschrikken.',
        },
        {
          q: 'Een as moet volgens de tekening gehard zijn. De ingangscontrole meet 120 HB, ongeveer evenveel als bij gewoon constructiestaal. Wat doe je?',
          options: [
            'Blokkeren en navragen, want de as lijkt niet gehard',
            'Goedkeuren, want de meter wijst bij gehard staal te laag aan',
            'Goedkeuren, want gehard staal hoort rond deze waarde te zitten',
            'Terugsturen om te ontlaten, want de as is te hard',
          ],
          answer: 'Blokkeren en navragen, want de as lijkt niet gehard',
          why: 'Harden maakt staal een paar keer zo hard, en daar is hier niets van te zien. Waarschijnlijk is de stap overgeslagen of is het de verkeerde as. Monteer je hem toch, dan slijt hij snel of buigt hij.',
        },
      ],
      practice: [
        {
          q: 'Veredelen maakt staal eerst hard en daarna weer taai. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Het staal verhitten tot grofweg 800 à 900 °C',
            'Snel afschrikken in water of olie',
            'Ontlaten op een lagere temperatuur',
            'De hardheid controleren',
          ],
          why: 'Alleen heet staal wordt hard van snel afkoelen, dus verhitten komt eerst. Daarna is het zo bros dat het kan scheuren; ontlaten maakt het weer taai. Dat verlaagt ook de hardheid, dus meten heeft pas op het eind zin.',
        },
      ],
      situation: {
        scene: 'Je zit bij een machinebouwer. Een leverancier stelt voor de nitreerstap op een set geleidingsassen te schrappen, “om kosten en twee weken levertijd te besparen”.',
        ask: 'Wat vraag je?',
        model: 'Waarom is nitreren voorgeschreven: voor slijtvastheid, voor vermoeiingssterkte, of allebei? Welke oppervlaktehardheid en diepte vraagt de tekening, en wat hebben de assen zonder? Heeft iemand de levensduur van onbehandelde assen in deze toepassing getest? Als ze sneller slijten, wat kost een vervanging bij de klant vergeleken met de besparing? Een wijziging in de warmtebehandeling moet engineering schriftelijk goedkeuren.',
        rubric: [
          'Vraagt welke functie het nitreren heeft',
          'Vraagt naar de eis en het effect op hardheid, slijtage en levensduur',
          'Zet de besparing af tegen de kosten van eerder falen en vraagt om formele goedkeuring',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat harden en ontlaten doen, en waarom een warmtebehandeling op een tekening ertoe doet.',
      terms: [
        {
          term: 'Hardheid',
          def: 'Weerstand tegen indrukken, gemeten op de schaal van Brinell (HB), Vickers (HV) of Rockwell C (HRC).',
        },
        {
          term: 'Afschrikken',
          def: 'Heet staal heel snel afkoelen in water, olie of polymeer om het te harden; daarna is het hard maar bros.',
        },
        {
          term: 'Ontlaten',
          def: 'Afgeschrikt staal opnieuw verwarmen tot 150–650 °C om wat hardheid in te ruilen voor taaiheid.',
        },
        {
          term: 'Gloeien',
          def: 'Staal verhitten en langzaam laten afkoelen om het zacht en makkelijk bewerkbaar te maken.',
        },
        {
          term: 'Spanningsarmgloeien',
          def: 'Een milde warmtebehandeling die inwendige spanningen weghaalt na lassen of voorbewerken.',
        },
        {
          term: 'Oppervlakteharden',
          def: 'Alleen de buitenlaag harden: inzetharden, nitreren of inductieharden.',
        },
      ],
    },
    {
      id: 'eng.mechanics.designation',
      gist: 'Een staalnaam geeft de soort en de samenstelling of vloeigrens; soort, toestand en maat horen alle drie op de order.',
      title: 'Staalnamen lezen: EN 10027 en materiaalnummers',
      pre: [
        {
          q: 'Op een tekening staat het staal S355J2+N. Achter de plus lees je hoe de plaat uit de staalfabriek komt. Wat betekent de N?',
          options: [
            'Met stikstof behandeld, zodat het oppervlak hard is',
            'Vernikkeld, zodat de plaat niet gaat roesten',
            'Normaalgegloeid: verhit en rustig afgekoeld',
            'Nieuwe soort, volgens een norm van na 2019',
          ],
          answer: 'Normaalgegloeid: verhit en rustig afgekoeld',
          why: 'Door het verhitten en rustig afkoelen wordt de structuur van het staal fijn en overal gelijk. De plaat gedraagt zich dan voorspelbaar bij lassen en in de kou. Zonder de +N kun je een plaat krijgen die anders is gewalst.',
        },
      ],
      parts: [
        {
          id: 'usage',
          title: 'Namen naar gebruik',
          model: { id: 'eng.mechanics.designation.usage', after: 0 },
          teach: [
            'EN 10027-1 legt vast hoe Europese staalnamen zijn opgebouwd. Staal dat naar gebruik heet, begint met een letter: S constructiestaal, E machinestaal, P voor drukapparatuur. Het getal is de minimale vloeigrens in MPa voor de dunste producten: S355, P265.\n\nDaarna volgt de kwaliteitsklasse (quality grade): JR, J0, J2 of K2 voor de kerfslagproef. Na een plusteken komt de leveringstoestand (delivery condition), hoe het staal geleverd wordt: +N normaalgegloeid, +AR walsruw, +QT veredeld (gehard en ontlaten).',
          ],
          why: [
            'Een naam naar gebruik zegt wat je met het staal doet en welke vloeigrens je minimaal krijgt. De letter geeft het doel, het getal de minimale vloeigrens, en de klasse en toestand zeggen hoe het geleverd wordt.',
          ],
          simpler: [
            'Denk aan een postcode: letters en cijfers samen wijzen een plek aan. Een staalnaam werkt zo: elke letter en elk cijfer zegt iets over het doel, de sterkte of de levering.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'composition',
          title: 'Namen naar samenstelling',
          teach: [
            'Staal dat naar samenstelling heet, vertelt wat erin zit. Ongelegeerd: C45 is koolstofstaal met 0,45% koolstof. Laaggelegeerd: 42CrMo4 heeft 0,42% koolstof; de 4 hoort bij chroom, gedeeld door een factor 4: zo’n 1% chroom, plus wat molybdeen. De factor is 4 voor Cr, Ni, Mn en Si, 10 voor Mo, V en Cu, 100 voor P, S en N.\n\nHooggelegeerd begint met X: X5CrNi18-10 heeft 0,05% koolstof, 18% chroom, 10% nikkel, gewoon in procenten.',
          ],
          why: [
            'Hier vertelt de naam wat er in het staal zit. Het getal voor de letters is de koolstof in honderdsten procent. Het getal na de elementen deel je door een factor per element: het is niet het percentage zelf.',
          ],
          simpler: [
            'Denk aan de ingrediëntenlijst op een pak. Je leest wat erin zit, en vaak in welke volgorde van meeste naar minste. Een staalnaam naar samenstelling is zo’n lijst, in letters en cijfers.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'number',
          title: 'Het materiaalnummer',
          teach: [
            'EN 10027-2 geeft elk staal een materiaalnummer: 1.0577 voor S355J2, 1.7225 voor 42CrMo4, 1.4301 voor X5CrNi18-10, dat de Amerikanen 304 noemen. Het nummer is kort, eenduidig en makkelijk te zoeken in een voorraadsysteem.\n\nAmerikaanse namen zoals AISI 4140 of 316L hoor je veel op de vloer. 4140 ligt dicht bij 42CrMo4, maar dichtbij is niet gelijk: samenstellingsgrenzen en beproevingseisen verschillen.',
          ],
          why: [
            'Elke staalsoort krijgt een kort, eenduidig nummer. Dat nummer is makkelijk te zoeken in een voorraadsysteem, terwijl namen verschillen per norm of leverancier. Een Amerikaanse naam ligt dichtbij maar is niet identiek.',
          ],
          simpler: [
            'Denk aan een ISBN van een boek: een nummer dat overal ter wereld hetzelfde boek aanwijst, ook als de titel verschilt. Een materiaalnummer wijst zo één staalsoort aan.',
          ],
          ask: ['r5'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium: legering en toestand',
          teach: [
            'Aluminium heeft een eigen systeem: EN AW-6082 is een kneedlegering (AW) uit de 6000-serie, aluminium met magnesium en silicium. De toestandsaanduiding erachter zegt hoe het behandeld is: O gegloeid en zacht, T6 oplosgegloeid en kunstmatig verouderd, de sterke toestand.\n\nLassen maakt T6 plaatselijk kapot: naast de las kan de legering een groot deel van haar sterkte verliezen. De module Lassen en verbinden legt de warmte-beïnvloede zone (HAZ) uit.',
          ],
          why: [
            'De serie zegt welk element de legering sterk maakt, de toestand hoe het is behandeld. T6 is oplosgegloeid en kunstmatig verouderd en daarmee sterk. De hitte van het lassen breekt die toestand plaatselijk af.',
          ],
          simpler: [
            'Denk aan een ei: rauw of hardgekookt, hetzelfde ei in een andere toestand. Zo is dezelfde legering zacht na gegloeid en sterk na verouderen. Hitte van lassen maakt de sterke toestand rond de las weer zwakker.',
          ],
          ask: ['r4'],
        },
        {
          id: 'order',
          title: 'Soort, toestand en maat',
          teach: [
            'Naam, nummer en toestand horen bij elkaar. 42CrMo4 gegloeid en 42CrMo4+QT zijn hetzelfde staal, maar het eerste is zacht om te verspanen en het tweede heeft grofweg anderhalf keer de vloeigrens, of meer.\n\nEen veelgemaakte fout: op de order staat alleen “42CrMo4”, en de staalhandel levert wat er in de stelling ligt. En S355 haalt 355 MPa alleen tot 16 mm dik; bij 16 tot 40 mm is het minimum 345. De scherpe vraag: “Soort, toestand en maat: staan ze alle drie op de order?”',
          ],
          why: [
            'Eenzelfde naam kan een zacht of een sterk materiaal zijn, en de minimale vloeigrens daalt bij dikkere plaat. Daarom zijn soort, toestand en maat samen de bestelling. Ontbreekt er één, dan levert de handel wat er toevallig ligt.',
          ],
          simpler: [
            'Denk aan gordijnen bestellen: breedte, lengte en stof horen allemaal in de bestelling. Zonder breedte krijg je wat de winkel heeft liggen. Bij staal horen soort, toestand en maat samen op de order.',
          ],
          example: {
            kind: 'faded',
            text: 'Op een tekening voor een aandrijfas staat: “42CrMo4+QT (1.7225), Ø80”. Dat is 0,42% koolstof, zo’n 1% chroom, wat molybdeen en toestand veredeld. De norm geeft hiervoor een treksterkte van 900 tot 1.100 MPa. Een staalhandel biedt “AISI 4140, gegloeid, Ø80” uit voorraad aan, om kosten en levertijd te besparen. Gegloeid staal is zacht, ruim onder 900 MPa.',
            ask: 'Is dit aanbod een gelijkwaardige vervanging, en wat vraag je aan de staalhandel?',
            reveal: 'Nee. De samenstelling komt dichtbij, maar gegloeid is zacht en de as is ontworpen voor minstens 900 MPa. Zo’n as zou doorbuigen of snel slijten.\n\nVraag 4140 in toestand +QT met een certificaat, of 42CrMo4+QT zelf. Of laat de werkplaats het harden en ontlaten met een certificaat. Engineering keurt elke vervanging schriftelijk goed.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “4140 gegloeid is geen 42CrMo4 veredeld. Zelfde familie, een stuk slapper. Naar de harderij ermee, of niet gebruiken.”',
      recall: [
        {
          q: 'In de staalnaam 34CrNiMo6 hoort de 6 bij het chroom (Cr). Om kommagetallen te vermijden, is het percentage chroom daarvoor met 4 vermenigvuldigd. Hoeveel chroom zit er dus ongeveer in?',
          options: ['Ongeveer 6%', 'Ongeveer 1,5%', 'Ongeveer 0,6%', 'Ongeveer 24%'],
          answer: 'Ongeveer 1,5%',
          why: '6 gedeeld door 4 is 1,5. Lees je de 6 als procenten, dan denk je aan een heel ander en veel duurder staal. Rvs heeft meer dan 10% chroom; dit staal heeft er dus veel te weinig voor en kan gewoon roesten.',
        },
        {
          q: 'Je controleert of een beugel van S355-staal sterk genoeg is. De plaat is 30 mm dik. Daarvoor heb je de vloeigrens nodig: de spanning waarboven het staal krom blijft. Welke waarde neem je?',
          options: [
            '355 MPa, want dat getal staat in de naam',
            'Ruim boven 355 MPa, want dikkere plaat is sterker',
            '345 MPa, uit de tabel voor 16 tot 40 mm dik',
            '235 MPa, want met het zwakste staal zit je veilig',
          ],
          answer: '345 MPa, uit de tabel voor 16 tot 40 mm dik',
          why: 'Het getal in de naam geldt voor de dunste producten. Bij 16 tot 40 mm dikte geeft de norm een minimum van 345 MPa. Dat gebruik je voor de beugel.',
        },
        {
          lintOk: 'Reading QT as "quality tested" is a natural guess from the letters.', q: 'Op het certificaat van een as staat 42CrMo4+QT. Achter de plus lees je wat er met het staal is gedaan. Wat betekent QT?',
          options: [
            'Gehard, en daarna ontlaten',
            'Getest door een ander bedrijf',
            'Geschikt om snel te draaien',
            'Voor een kwart gehard',
          ],
          answer: 'Gehard, en daarna ontlaten',
          why: 'De letters komen van quenched en tempered: snel afgekoeld en daarna weer matig verwarmd. Door het eerste wordt staal hard maar bros, door het tweede weer taai. Zo kan een as zwaar belast worden zonder ineens te breken. In het Nederlands heet dit veredeld.',
        },
        {
          q: 'Een tekening van een pomp schrijft X2CrNiMo17-12-2 voor. Wat vertelt die staalnaam je?',
          options: [
            'Een laaggelegeerd staal met 2% koolstof, 17% nikkel en wat chroom',
            'Een gereedschapsstaal om mee te snijden, gehard tot 17 HRC',
            'Een aluminiumlegering uit de 2000-serie',
            'Een roestvast staal: 17% chroom, 12% nikkel, 2% molybdeen',
          ],
          answer: 'Een roestvast staal: 17% chroom, 12% nikkel, 2% molybdeen',
          why: 'X staat voor hooggelegeerd staal met gewone procenten; de 2 vooraan is 0,02% koolstof. Het is 1.4404, bekend als 316L. Op roestvaste bouten zie je de familie terug: A4 is de 316-kant, met molybdeen, A2 de 304-kant.',
        },
        {
          q: 'Een gelast frame van aluminium EN AW-6082-T6 is doorgebogen, vlak naast een las. De naam zegt welk aluminium het is en hoe het is behandeld. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'T6 is de zachte uitvoering, dus buigen was te verwachten',
            'De eerste 6 zegt dat er magnesium en silicium in zit',
            'AW betekent gegoten, en gegoten aluminium buigt snel',
            'T6 is de sterke uitvoering, door een warmtebehandeling',
            'De hitte van het lassen maakte het aluminium daar zwakker',
          ],
          answers: [
            'De eerste 6 zegt dat er magnesium en silicium in zit',
            'T6 is de sterke uitvoering, door een warmtebehandeling',
            'De hitte van het lassen maakte het aluminium daar zwakker',
          ],
          why: 'T6 krijgt zijn sterkte van een zorgvuldige warmtebehandeling. Lassen maakt die naast de las ongedaan. Leg een las dus niet waar de spanning het hoogst is. De zachte uitvoering heet O. De W is van wrought: gewalst of geperst, niet gegoten.',
        },
        {
          q: 'Een inkoper zoekt staal 42CrMo4 in het voorraadsysteem en vindt niets. Een leverancier gebruikt er een andere naam voor. Waarom vindt hij het met materiaalnummer 1.7225 misschien wel?',
          options: [
            'Dat nummer is bij elke leverancier hetzelfde',
            'Het nummer geeft bij dit staal ook de levertoestand en de maat',
            'Het nummer is een prijscode van de staalhandel',
            'Het nummer noemt de sterkte in plaats van de naam',
          ],
          answer: 'Dat nummer is bij elke leverancier hetzelfde',
          why: 'EN 10027-2 geeft elk staal één kort nummer, terwijl namen per norm of leverancier verschillen. De levertoestand, de maat en de sterkte staan er niet in. Die moet hij er dus apart bij vragen.',
        },
      ],
      practice: [
        {
          q: 'De naam van een staalsoort begint vaak met een letter. Die komt van een Engels woord: structural, engineering of pressure. Waar gebruik je elk staal voor?',
          kind: 'match',
          pairs: [
            ['S, zoals S355', 'Hallen, frames en bruggen'],
            ['E, zoals E335', 'Assen en andere machinedelen'],
            ['P, zoals P355', 'Ketels en drukvaten'],
          ],
          why: 'Het getal is de sterkte: de laagste vloeigrens in MPa. Die is hier ongeveer gelijk, maar de letter vertelt waarop het staal verder getest is. Voor een drukvat neem je dus geen S-staal, ook al is het even sterk.',
        },
      ],
      situation: {
        scene: 'Bij de goederenontvangst van een machinebouwer zie je staven met alleen “42CrMo4” erop die voor aandrijfassen in voorraad worden geboekt. Op de tekening staat 42CrMo4+QT. De ontvangstmedewerker zegt: “Het is het goede staal.”',
        ask: 'Wat vraag je?',
        model: 'Welke leveringstoestand hebben we ontvangen: veredeld of gegloeid? De naam is gelijk, maar de veredelde staaf heeft grofweg anderhalf keer de vloeigrens of meer. Staan de toestand en de trekwaarden voor deze maat op het certificaat? Staan soort, toestand en maat op de inkooporder, en controleert de ontvangst alle drie? Ontbreekt de toestand, dan horen deze staven op hold tot het duidelijk is, voordat ze assen worden.',
        rubric: [
          'Merkt op dat de leveringstoestand ontbreekt',
          'Legt uit dat de toestand de sterkte flink verandert',
          'Vraagt om controles op order en ontvangst van soort, toestand en maat',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit hoe je een staalnaam als S355J2+N of 42CrMo4+QT leest.',
      terms: [
        {
          term: 'EN 10027',
          def: 'De Europese norm voor staalnamen (deel 1) en materiaalnummers (deel 2).',
        },
        {
          term: 'Kwaliteitsklasse',
          def: 'De letters na het vloeigrensgetal van constructiestaal, zoals JR of J2, die de kerfslagproef vastleggen.',
        },
        {
          term: 'Leveringstoestand',
          def: 'Hoe het staal geleverd wordt, na een plusteken: +N normaalgegloeid, +AR walsruw, +QT veredeld.',
        },
        {
          term: 'Materiaalnummer',
          def: 'Het EN 10027-2-nummer van een staal, zoals 1.7225 voor 42CrMo4.',
        },
        {
          term: 'Toestandsaanduiding',
          def: 'De letters na een aluminiumlegering, zoals O of T6, die zeggen hoe ze behandeld is.',
        },
      ],
    },
    {
      id: 'eng.mechanics.selection',
      gist: 'Materiaalkeuze weegt functie, proces, levering en kosten per stuk; een vervanging is een ontwerpwijziging, want equivalent uit een andere norm is zelden gelijk.',
      title: 'Materialen kiezen en vervangen',
      pre: [
        {
          lintOk: '"The price per kg decides" is exactly the reasoning the question puts to the test.', q: 'Aluminium kost per kilo een paar keer zoveel als gewoon staal. Een onderdeel moet uit een blok gefreesd worden. Kan het in aluminium toch goedkoper uitvallen?',
          options: [
            'Ja, want je hebt minder kilo’s nodig en het freest sneller',
            'Nee, want de prijs per kilo bepaalt wat een onderdeel kost',
            'Nee, want het wordt dikker en daardoor nog zwaarder dan staal',
            'Ja, maar alleen als je de brandstof meetelt die je bespaart',
          ],
          answer: 'Ja, want je hebt minder kilo’s nodig en het freest sneller',
          why: 'Je betaalt voor het onderdeel, niet voor een kilo. Aluminium weegt een derde van staal, dus er gaan minder kilo’s in. Het laat zich ook veel sneller frezen, en machinetijd is vaak de grootste kostenpost. Ook iets dikker kan het dus goedkoper zijn.',
        },
      ],
      parts: [
        {
          id: 'function',
          title: 'Kiezen op functie en kosten',
          model: { id: 'eng.mechanics.selection.function', after: 0 },
          teach: [
            'Materiaalkeuze begint bij de functie: sterkte, stijfheid, slijtage, corrosie, temperatuur, gewicht. Dan het proces: kan het in jouw werkplaats verspaand, gelast, omgevormd en warmtebehandeld worden? Dan de levering: standaardmaten, levertijd, meer dan één bron. Dan de kosten per stuk, niet per kg.\n\nDe methode van Michael Ashby, uit zijn boek over materiaalkeuze, rangschikt materialen op zulke combinaties, bijvoorbeeld sterkte per kg of stijfheid per euro.',
          ],
          why: [
            'De prijs per kilo zegt weinig over de prijs per onderdeel. Een lichter of sneller te verspanen materiaal kan het stuk goedkoper maken, ook bij een duurdere kilo. Functie en proces gaan voor de prijs.',
          ],
          simpler: [
            'Denk aan een pizza halen: de pizza zelf is goedkoop, maar de bezorger telt mee. Je kijkt naar de totale prijs per pizza, niet naar de prijs van het deeg. Bij materiaal kijk je zo naar de prijs per stuk.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verspaande beugel is gemaakt van S355: 2,4 kg, staal à € 1,50 per kg, verspanen 12 minuten tegen een machine-uurtarief van € 80. Dat is € 3,60 materiaal plus € 16,00 verspanen: € 19,60 per stuk. Het voorstel: dezelfde vorm in aluminium EN AW-6082-T6. Die weegt 0,83 kg à € 5,00 per kg, € 4,15, en verspaant in 6 minuten voor € 8,00. Samen € 12,15 per stuk.',
            ask: 'Is de overstap een goed idee, en wat moet je controleren voor je hem maakt?',
            reveal: 'Aluminium is € 7,45 per stuk goedkoper. Maar bij dezelfde vorm is het een derde zo stijf, heeft het geen vermoeiingsgrens en moet het geïsoleerd worden van rvs-bouten.\n\nControleer doorbuiging, de lastwisselingen en corrosie, en keur het goed als ontwerpwijziging. Pas dan is de besparing echt.',
          },
          ask: ['r0'],
        },
        {
          id: 'stiffness',
          title: 'Stijfheid per kilo',
          teach: [
            'Specifieke stijfheid (specific stiffness), E gedeeld door dichtheid, is bijna gelijk voor staal, aluminium en titaan: zo’n 26 GPa per 1.000 kg/m³. Voor een trekstaaf geeft aluminium dus geen gewichtswinst bij gelijke stijfheid.\n\nBij buigen wel: stijfheid groeit met de dikte tot de derde, dus een aluminium plaat die zo’n 44% dikker is, evenaart staal bij ongeveer de helft van het gewicht. Vorm en belastingsgeval beslissen, niet het materiaal alleen.',
          ],
          why: [
            'Staal, aluminium en titaan hebben bijna dezelfde stijfheid per kilo. Bij trek levert aluminium dus geen winst op. Bij buigen telt de dikte tot de derde: een iets dikkere aluminium plaat is al even stijf en toch lichter.',
          ],
          simpler: [
            'Denk aan een bamboestok: hol, licht en toch stevig. De vorm doet het werk. Zo maakt een iets dikkere aluminium plaat staal bij buigen evenaren, terwijl een trekstaaf geen winst oplevert.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'machining',
          title: 'Verspaanbaarheid en lasbaarheid',
          teach: [
            'Verspaanbaarheid is hoe makkelijk een materiaal snijdt: standtijd (tool life), snelheid, spanen. Automatenstaal (free-cutting steel) met toegevoegd zwavel, zoals 11SMnPb30, snijdt snel maar last slecht. Rvs 303 verspaant beter dan 304, maar is minder corrosiebestendig en niet bedoeld om te lassen.\n\nLasbaarheid is hoe makkelijk een staal zonder scheuren last; die daalt met koolstof- en legeringsgehalte. De module Lassen en verbinden legt het koolstofequivalent uit dat engineers daarvoor gebruiken.',
          ],
          why: [
            'Toevoegingen die het snijden makkelijker maken, zoals zwavel, maken het materiaal ook zwakker bij lassen en corrosie. Meer koolstof en legering maken staal harder en gevoeliger voor scheuren bij het lassen.',
          ],
          simpler: [
            'Denk aan een grasmaaier in kort droog gras en in dik nat gras. In het droge gras glijdt hij door, in het natte gras sputtert hij. Wat het snijden helpt, kan het materiaal zwakker maken: zwavel in staal snijdt prettig maar last slecht.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'swap',
          title: 'Materiaal vervangen',
          teach: [
            'Materiaalvervanging (substitution), het ene materiaal ruilen voor een ander in een bestaand onderdeel, is geliefd in kostenbesparingsprojecten. Controleer alle functies, niet alleen sterkte: stijfheid, vermoeiing, corrosie, temperatuur, slijtage, en de processen erna zoals warmtebehandeling, lasmethode en coating.\n\nEen equivalente soort uit een andere norm, zoals AISI 4140 voor 42CrMo4, ligt dichtbij maar is zelden gelijk. Behandel elke vervanging als een ontwerpwijziging.',
          ],
          why: [
            'Een ander materiaal verandert meer dan de sterkte. Het gedrag bij stijfheid, vermoeiing, corrosie, temperatuur en slijtage verandert mee, net als de processen erna. Een tabel die zegt dat twee soorten equivalent zijn, controleert dat niet.',
          ],
          simpler: [
            'Denk aan room vervangen door melk in een kookboek: het lijkt hetzelfde, maar de saus wordt dunner en de smaak verandert. Bij staal vervang je zo meer dan alleen de naam.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'Goedkeuring en vastleggen',
          teach: [
            'In de automotive en andere gereguleerde sectoren moet de klant een materiaalwijziging goedkeuren, vaak via een nieuwe PPAP-indiening (production part approval process); de module Kwaliteit: de basis legt PPAP uit. Elders gaat het via engineering change control, met een proef waar een eigenschap kritisch is.\n\nExperts discussiëren over hoeveel testen genoeg is. Een degelijk minimum: vergelijk de datasheets per functie, doe de kritische proef, en leg de beslissing vast. De scherpe vraag: “Welke functies hebben we gecontroleerd, en wie heeft getekend?”',
          ],
          why: [
            'Een wijziging moet worden gecontroleerd door wie de gevolgen draagt. Bij een gereguleerde klant gaat dat via goedkeuring, elders via engineering change control. De beslissing leg je vast, zodat de redenering later te volgen is.',
          ],
          simpler: [
            'Denk aan een verbouwing waarvoor je de gemeente om toestemming vraagt. De tekening gaat erbij, dan de handtekening. Zo laat je bij een materiaalwijziging eerst de klant of engineering akkoord geven voordat je begint.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Goedkoper per stuk, prima. Laat me nu de doorbuiging en de vermoeiingscheck zien voordat het op de machine gaat.”',
      recall: [
        {
          q: 'Een kunststof geleidestrip kost € 2,50 per stuk, de rvs strip van nu € 9,00. De strip draagt de hele dag een constante last in een warme spoelzone. Wat zoek je het eerst uit over de kunststof strip?',
          options: [
            'Of de besparing de proef en het wisselen terugverdient',
            'Of hij zijn vorm houdt onder die last en die warmte',
            'Of hij bij kamertemperatuur net zo sterk is als de rvs strip',
            'Of hij bij een tweede leverancier te krijgen is',
          ],
          answer: 'Of hij zijn vorm houdt onder die last en die warmte',
          why: 'Kunststof kan onder een constante last langzaam vervormen, en warmte versterkt dat. Kan de strip zijn taak niet aan, dan is de lage prijs een dure fout. Besparing en levering tellen pas daarna. Een sterktecijfer bij kamertemperatuur zegt te weinig over een warme zone.',
        },
        {
          q: 'Een stalen plaat wordt van aluminium gemaakt: drie keer zo licht, maar ook drie keer zo slap. Hij mag niet verder doorbuigen dan nu. Twee keer zo dik maakt een plaat acht keer zo stijf. Wat krijg je?',
          options: [
            'Een plaat die iets dikker is, en ongeveer half zo zwaar',
            'Een plaat die drie keer zo dik is, en ongeveer even zwaar',
            'Een plaat die even dik is, en ongeveer drie keer zo licht',
            'Een plaat die ruim twee keer zo dik is, en iets lichter',
          ],
          answer: 'Een plaat die iets dikker is, en ongeveer half zo zwaar',
          why: 'De plaat moet drie keer zo stijf worden. Twee keer zo dik is al ruim te veel, dus ongeveer anderhalf keer volstaat. Aluminium is even dik drie keer zo licht, dus de plaat weegt dan ongeveer de helft. Bij een staaf waaraan je trekt helpt dikte minder: die wordt wel even zwaar.',
        },
        {
          q: 'Voor een machine die elke dag nat wordt schoongespoten, maak je delen van roestvast staal 316. Ze worden aan het frame gelast. Iemand stelt soort 303 voor, want die is sneller te verspanen (in vorm te snijden). Wat antwoord je?',
          options: [
            'Ja, als de lasser ervaring heeft met roestvast staal',
            'Ja, want ook 303 is roestvast, en je bent sneller klaar',
            'Nee, want 303 is te zacht voor een frame',
            'Nee, want 303 roest eerder en is slecht te lassen',
          ],
          answer: 'Nee, want 303 roest eerder en is slecht te lassen',
          why: 'In 303 zit extra zwavel. Daardoor laat het zich makkelijk snijden, maar het roest ook eerder en is slecht te lassen, ook voor een ervaren lasser. De winst bij het verspanen ben je zo weer kwijt. Voor een droog deel dat niet gelast wordt, kan 303 wel een goede keuze zijn.',
        },
        {
          lintOk: 'Matching hardness as proof of equivalence is a real shortcut in material substitution.', q: 'Een as draait dag en nacht en mag niet breken. Inkoop vindt in een tabel een goedkopere staalsoort uit een ander land, die “gelijkwaardig” heet. Wat moet er gebeuren voordat de as van dat staal gemaakt wordt?',
          options: [
            'De leverancier levert een certificaat, en een engineer legt dat vast',
            'De productie maakt een proefserie van de as en meet de maten na',
            'Een engineer vergelijkt de eigenschappen, laat testen en tekent af',
            'De keuring meet de hardheid van beide soorten en geeft de as vrij',
          ],
          answer: 'Een engineer vergelijkt de eigenschappen, laat testen en tekent af',
          why: 'Gelijkwaardig betekent dat het erop lijkt. Taaiheid, samenstelling of de dikte waarvoor de sterkte geldt, kan verschillen, en dat merk je misschien pas als de as na een jaar breekt. Een certificaat, goede maten en de juiste hardheid zijn nodig, maar bewijzen niet dat de soort past bij deze as.',
        },
        {
          q: 'Je maakt onderdelen voor een klant in de luchtvaart. Je wilt een onderdeel van een andere staalsoort gaan maken. Welke stappen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De tabel met gelijkwaardige soorten volgen zonder controle',
            'De eigenschappen vergelijken die het onderdeel nodig heeft',
            'De klant een bericht sturen als de eerste partij al weg is',
            'De belangrijkste eigenschap in een proef laten testen',
            'Vastleggen wat er besloten is en wie ervoor tekent',
          ],
          answers: [
            'De eigenschappen vergelijken die het onderdeel nodig heeft',
            'De belangrijkste eigenschap in een proef laten testen',
            'Vastleggen wat er besloten is en wie ervoor tekent',
          ],
          why: 'Een tabel zegt dat twee soorten op elkaar lijken, niet dat ze in jouw onderdeel hetzelfde doen. Daarom vergelijk je en test je. De klant moet vooraf akkoord geven: hoort hij het pas later, dan kan hij de hele partij weigeren.',
        },
        {
          q: 'Een stalen trekstaaf moet lichter. Aluminium is drie keer zo licht, maar ook drie keer zo slap. De staaf mag niet verder uitrekken dan nu. Wat levert aluminium hier op?',
          options: [
            'Hij wordt drie keer zo licht, want de maat blijft gelijk',
            'Hij wordt nog lichter, want aluminium mag dunner',
            'Hij wordt de helft lichter, want iets dikker is genoeg',
            'Weinig, want hij heeft drie keer zoveel materiaal nodig',
          ],
          answer: 'Weinig, want hij heeft drie keer zoveel materiaal nodig',
          why: 'Bij trek telt alleen hoeveel materiaal er is. Drie keer zo slap vraagt dus drie keer zoveel, en dan weegt hij weer evenveel. Bij een plaat of balk die buigt is dat anders: daar helpt extra dikte veel sterker.',
        },
      ],
      practice: [
        {
          q: 'Je helpt kiezen waar een onderdeel van gemaakt wordt, dat verspaand en misschien gelast moet worden. Wat hoort bij elk?',
          kind: 'match',
          pairs: [
            ['Automatenstaal 11SMnPb30', 'Snijdt snel, last slecht'],
            ['Rvs 303', 'Verspaant beter dan 304, minder corrosiebestendig'],
            ['Staal met veel koolstof', 'Lastiger te lassen'],
          ],
          why: 'Zwavel en lood laten de spaan makkelijk breken, dus je kunt sneller verspanen. Zwavel maakt een las juist gevoelig voor scheuren, en rvs roest er eerder door. Veel koolstof maakt het staal naast een las hard en bros.',
        },
      ],
      situation: {
        scene: 'In een kostenbesparingsworkshop bij een automotive toeleverancier stelt het team voor een as van 42CrMo4 te vervangen door C45, “want de spanningen zijn toch laag”. De besparing is € 0,80 per stuk op 200.000 stuks per jaar.',
        ask: 'Wat vraag je voordat het in het plan komt?',
        model: 'De besparing is € 160.000 per jaar, de moeite waard om te bekijken. Welke functies heeft de as: statische sterkte, vermoeiing bij de asovergang, slijtage bij de lagerzitting, en hoe reageert hij op harden? C45 hardt minder diep door dan 42CrMo4, dus een dikkere as kan van binnen zachter uitvallen. Wie heeft de vermoeiing gecontroleerd, en op welke lasten? En omdat het automotive is, moet de klant een materiaalwijziging goedkeuren, vaak met een nieuwe PPAP; hoe lang duurt dat, en eet dat de besparing op?',
        rubric: [
          'Rekent de besparing uit en neemt die serieus',
          'Vraagt naar alle functies, ook vermoeiing en hardbaarheid',
          'Brengt klantgoedkeuring in, met doorlooptijd en kosten',
        ],
      },
      sayIt: 'Leg een kostenbesparingsteam in 60 seconden uit wat je moet controleren voordat je een materiaal vervangt.',
      terms: [
        {
          term: 'Specifieke stijfheid',
          def: 'E gedeeld door dichtheid; ongeveer gelijk voor staal, aluminium en titaan.',
        },
        {
          term: 'Verspaanbaarheid',
          def: 'Hoe makkelijk een materiaal snijdt: standtijd, snelheid en spaanvorm.',
        },
        {
          term: 'Lasbaarheid',
          def: 'Hoe makkelijk een materiaal zonder scheuren last; die daalt met koolstof- en legeringsgehalte.',
        },
        {
          term: 'Materiaalvervanging',
          def: 'Het ene materiaal ruilen voor een ander in een bestaand onderdeel; behandeld als ontwerpwijziging.',
        },
        {
          term: 'Equivalente soort',
          def: 'Een soort uit een andere norm met vergelijkbare eigenschappen, zoals AISI 4140 voor 42CrMo4; dichtbij maar zelden gelijk.',
        },
        {
          term: 'PPAP',
          def: 'Production part approval process: de automotive-procedure om klantgoedkeuring te krijgen voor een nieuw of gewijzigd onderdeel.',
        },
      ],
    },
  ],
};
